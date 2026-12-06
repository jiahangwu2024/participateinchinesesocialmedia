"""Serve the existing course from the repository root and relay voice requests."""
import argparse
import base64
from datetime import datetime, timedelta, timezone
from functools import partial
from hmac import compare_digest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from collections import OrderedDict, defaultdict, deque
from pathlib import Path
import re
import threading
import time
from urllib.error import HTTPError, URLError
from urllib.parse import unquote, urlsplit
from urllib.request import Request, urlopen
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent
GITHUB_PAGES_ORIGIN = "https://jiahangwu2024.github.io"
PUBLIC = {
    "index.html", "app.css", "app.js", "data.js", "sw.js", "manifest.json", "content.json",
    "dict-v1.txt", "apple-touch-icon.png", "icon-192.png", "icon-512.png",
    "icon-maskable-512.png",
}
# folder → file types that may be served from it
PUBLIC_DIRS = {"audio": {".mp3"}, "dog-variants": {".webp", ".png"}, "img": {".webp", ".jpg", ".png"}}
TOPICS = {
    "comment": "Help the student write a natural Xiaohongshu comment.",
    "recap": "Help the student recap a challenge video: challenge, attempt, and outcome.",
    "roleplay": "Play a friendly short-video creator and ask the student about their reaction.",
}
VOICES = {"f": "zh-CN-XiaoxiaoNeural", "m": "zh-CN-YunyangNeural"}

# ── Abuse limits ──────────────────────────────────────────────
# The Origin header is easy to fake outside a browser, so every paid endpoint is also
# rate-limited per client and capped per day. Override with environment variables.
LIMITS = {
    # endpoint: (requests per client per window, window seconds, env var for the daily cap, default daily cap)
    "/api/pronounce": (40, 60, "PRONOUNCE_DAILY_CAP", 3000),
    "/api/voice": (6, 3600, "VOICE_DAILY_CAP", 200),
    "/api/assess": (20, 60, "ASSESS_DAILY_CAP", 1500),
}
CORS_PATHS = {"/api/voice": {"content-type"}, "/api/assess": {"content-type", "x-ref-text"}}
MAX_WAV = 16000 * 2 * 30 + 44   # 30 s of 16 kHz 16-bit mono


class Limiter:
    """In-memory sliding-window limit per client plus a global daily cap per endpoint."""

    def __init__(self):
        self.lock = threading.Lock()
        self.hits = defaultdict(deque)
        self.day = None
        self.daily = defaultdict(int)

    def allow(self, endpoint, client):
        per_client, window, cap_env, cap_default = LIMITS[endpoint]
        try:
            cap = int(os.environ.get(cap_env, cap_default))
        except ValueError:
            cap = cap_default
        now = time.time()
        today = time.strftime("%Y-%m-%d", time.gmtime(now))
        with self.lock:
            if today != self.day:
                self.day, self.daily = today, defaultdict(int)
            if self.daily[endpoint] >= cap:
                return "daily"
            queue = self.hits[(endpoint, client)]
            while queue and queue[0] <= now - window:
                queue.popleft()
            if len(queue) >= per_client:
                return "client"
            queue.append(now)
            self.daily[endpoint] += 1
            if len(self.hits) > 20000:   # forget idle clients so memory stays bounded
                for key in [k for k, q in self.hits.items() if not q or q[-1] <= now - 3600]:
                    del self.hits[key]
            return None


LIMITER = Limiter()


class AudioCache:
    """Small LRU cache so the same word is only paid for once per server run."""

    def __init__(self, size=500):
        self.size, self.lock, self.items = size, threading.Lock(), OrderedDict()

    def get(self, key):
        with self.lock:
            if key in self.items:
                self.items.move_to_end(key)
                return self.items[key]
        return None

    def put(self, key, value):
        with self.lock:
            self.items[key] = value
            self.items.move_to_end(key)
            while len(self.items) > self.size:
                self.items.popitem(last=False)


AUDIO_CACHE = AudioCache()


def gemini_session(topic, key):
    model = "models/gemini-3.8-live"
    setup = {
        "model": model,
        "generationConfig": {"responseModalities": ["AUDIO"]},
        "inputAudioTranscription": {},
        "outputAudioTranscription": {},
        "systemInstruction": {"parts": [{"text": (
            "You are 奥莉 (Ollie), the playful, warm AI puppy of the course 玩转中国社媒, "
            "chatting with a learner of Chinese like a friendly Xiaohongshu user. Greet the student briefly. "
            "Keep every reply short (one or two sentences) because it is shown in a chat bubble. "
            "Use simple, natural Mandarin and ask one question each turn. "
            "When the student says something unnatural, gently offer one more natural way to say it. "
            "Explain in English briefly only if the student asks or is clearly stuck. "
            "Do not ask for personal information. "
            + TOPICS[topic]
        )}]},
    }
    now = datetime.now(timezone.utc)
    request = Request("https://generativelanguage.googleapis.com/v1beta/auth_tokens", headers={
        "x-goog-api-key": key,
        "Content-Type": "application/json",
    }, data=json.dumps({
        "uses": 1,
        "newSessionExpireTime": (now + timedelta(minutes=1)).isoformat(timespec="seconds"),
        "expireTime": (now + timedelta(minutes=6)).isoformat(timespec="seconds"),
        "bidiGenerateContentSetup": setup,
    }).encode())
    with urlopen(request, timeout=20) as response:
        token = json.load(response).get("name")
    if not isinstance(token, str) or not token.startswith("auth_tokens/"):
        raise ValueError("Invalid token response")
    return {"token": token, "setup": setup}


def azure_audio(text, voice, region, key):
    rate = "-12%" if len(text) <= 4 else "-5%"
    ssml = (
        '<speak version="1.0" xml:lang="zh-CN">'
        f'<voice name="{VOICES[voice]}"><prosody rate="{rate}">'
        f'{escape(text)}</prosody></voice></speak>'
    )
    request = Request(f"https://{region}.tts.speech.microsoft.com/cognitiveservices/v1",
                      data=ssml.encode(), headers={
        "Content-Type": "application/ssml+xml",
        "Ocp-Apim-Subscription-Key": key,
        "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
        "User-Agent": "ChineseSocialMediaCourse",
    })
    with urlopen(request, timeout=12) as response:
        return response.read()


def azure_assess(wav, reference, region, key):
    """Azure Speech pronunciation assessment (REST, short audio). Returns a compact score dict."""
    config = base64.b64encode(json.dumps({
        "ReferenceText": reference, "GradingSystem": "HundredMark",
        "Granularity": "Phoneme", "Dimension": "Comprehensive", "EnableMiscue": True,
    }, ensure_ascii=False).encode()).decode()
    request = Request(
        f"https://{region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1"
        "?language=zh-CN&format=detailed",
        data=wav, headers={
            "Ocp-Apim-Subscription-Key": key,
            "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000",
            "Accept": "application/json",
            "Pronunciation-Assessment": config,
        })
    with urlopen(request, timeout=20) as response:
        result = json.load(response)
    return compact_assessment(result)


def compact_assessment(result):
    best = (result.get("NBest") or [{}])[0]
    pa = best.get("PronunciationAssessment") or best   # field layout differs between API versions

    def score(obj, name):
        value = (obj.get("PronunciationAssessment") or obj).get(name)
        return round(value) if isinstance(value, (int, float)) else None

    def secs(obj, name):   # Azure times are in 100-ns ticks from the start of the recording
        value = obj.get(name)
        return round(value / 1e7, 3) if isinstance(value, (int, float)) else None

    words = []
    for word in best.get("Words") or []:
        wpa = word.get("PronunciationAssessment") or word
        words.append({
            "w": word.get("Word", ""),
            "s": score(word, "AccuracyScore"),
            "e": wpa.get("ErrorType", "None"),
            "o": secs(word, "Offset"), "d": secs(word, "Duration"),   # start and length in seconds (for the tone check)
            "p": [{"p": ph.get("Phoneme", ""), "s": score(ph, "AccuracyScore"),
                   "o": secs(ph, "Offset"), "d": secs(ph, "Duration")} for ph in word.get("Phonemes") or []],
        })
    return {
        "ok": result.get("RecognitionStatus") == "Success",
        "heard": best.get("Display") or result.get("DisplayText", ""),
        "pron": score(pa, "PronScore"), "accuracy": score(pa, "AccuracyScore"),
        "fluency": score(pa, "FluencyScore"), "completeness": score(pa, "CompletenessScore"),
        "words": words,
    }


class CourseHandler(SimpleHTTPRequestHandler):
    def public_path(self):
        path = Path(self.translate_path(self.path)).resolve()
        if path == ROOT:
            path = (ROOT / "index.html").resolve()
        if path.parent == ROOT and (
            path.name in PUBLIC or re.fullmatch(r"audio-[a-z0-9-]+\.bin", path.name)
        ):
            return path
        if path.parent.parent == ROOT and path.suffix in PUBLIC_DIRS.get(path.parent.name, ()):
            return path
        return None

    def send_head(self):
        path = self.public_path()
        if path is None or not path.is_file():
            self.send_error(404)
            return None
        return super().send_head()

    def do_GET(self):
        path = self.public_path()
        requested = self.headers.get("Range")
        if path is None or path.suffix != ".bin" or not requested or not path.is_file():
            return super().do_GET()
        size = path.stat().st_size
        match = re.fullmatch(r"bytes=(\d{1,16})-(\d{0,16})", requested)
        start = int(match[1]) if match else -1
        end = (min(int(match[2]), size - 1) if match[2] else size - 1) if match else -1
        if not match or not (0 <= start <= end < size):
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.end_headers()
            return
        with path.open("rb") as media:
            media.seek(start)
            self.send_response(206)
            self.send_header("Content-Type", "application/octet-stream")
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
            self.send_header("Content-Length", str(end - start + 1))
            self.end_headers()
            self.wfile.write(media.read(end - start + 1))

    def reply(self, status, body, mime):
        self.send_response(status)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def problem(self, status, message):
        self.reply(status, json.dumps({"message": message}).encode(), "application/json")

    def client_id(self):
        # Behind a hosting proxy (Render etc.) set TRUST_PROXY=1: the proxy appends the real
        # address as the LAST X-Forwarded-For entry; earlier entries can be forged by the client.
        if os.environ.get("TRUST_PROXY") == "1":
            forwarded = self.headers.get("X-Forwarded-For", "")
            if forwarded.strip():
                return forwarded.split(",")[-1].strip()
        return self.client_address[0]

    def limited(self, endpoint):
        """Return True (and send 429) when this request is over a limit."""
        reason = LIMITER.allow(endpoint, self.client_id())
        if reason is None:
            return False
        if reason == "daily":
            self.log_error("Daily cap reached for %s", endpoint)
            self.problem(429, "今天的使用次数已经用完，明天再试。 · Daily limit reached, try again tomorrow.")
        else:
            self.problem(429, "请求太频繁，请稍后再试。 · Too many requests, please wait a moment.")
        return True

    def end_headers(self):
        if self.path in CORS_PATHS:
            self.send_header("Vary", "Origin")
            if self.headers.get("Origin") == GITHUB_PAGES_ORIGIN:
                self.send_header("Access-Control-Allow-Origin", GITHUB_PAGES_ORIGIN)
                if self.command == "OPTIONS":
                    self.send_header("Vary", "Access-Control-Request-Method, Access-Control-Request-Headers")
                    self.send_header("Access-Control-Allow-Methods", "POST")
                    self.send_header("Access-Control-Allow-Headers", ", ".join(sorted(CORS_PATHS[self.path])))
        super().end_headers()

    def do_OPTIONS(self):
        if self.path not in CORS_PATHS or self.headers.get("Origin") != GITHUB_PAGES_ORIGIN:
            return self.problem(403, "Origin not allowed.")
        method = self.headers.get("Access-Control-Request-Method")
        headers = {
            name.strip().lower()
            for name in self.headers.get("Access-Control-Request-Headers", "").split(",")
            if name.strip()
        }
        if method != "POST" or not headers <= CORS_PATHS[self.path]:
            return self.problem(403, "Request not allowed.")
        self.send_response(204)
        self.end_headers()

    def do_POST(self):
        routes = {"/api/voice": self.voice, "/api/pronounce": self.pronounce, "/api/assess": None}
        if self.path not in routes:
            return self.problem(404, "Endpoint unavailable.")
        supplied_origin = self.headers.get("Origin", "")
        from_github = self.path in CORS_PATHS and supplied_origin == GITHUB_PAGES_ORIGIN
        try:
            origin = urlsplit(supplied_origin)
            same_site = origin.scheme in {"http", "https"} and origin.netloc == self.headers.get("Host")
        except ValueError:
            same_site = False
        if not from_github and not same_site:
            return self.problem(403, "Open the feature from the course site.")
        if self.path == "/api/assess":
            try:
                return self.assess()
            except (URLError, TimeoutError) as error:
                self.log_error("Assessment provider failed (%s)", getattr(error, "code", type(error).__name__))
                return self.problem(502, "打分服务暂时不可用。 · Scoring is unavailable right now.")
        if self.headers.get_content_type() != "application/json":
            return self.problem(415, "Expected JSON.")
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 4096:
                raise ValueError()
            data = json.loads(self.rfile.read(size))
            if not isinstance(data, dict):
                raise ValueError()
        except ValueError:
            return self.problem(400, "Invalid request.")
        try:
            return routes[self.path](data)
        except (URLError, TimeoutError) as error:
            self.log_error("Voice provider failed (%s)", getattr(error, "code", type(error).__name__))
            return self.problem(502, "语音服务暂时不可用。 · Voice provider unavailable.")

    def voice(self, data):
        topic, code = data.get("topic"), data.get("code")
        if not isinstance(topic, str) or topic not in TOPICS or not isinstance(code, str):
            return self.problem(400, "Invalid voice request.")
        required = os.environ.get("VOICE_ACCESS_CODE", "")
        if required and not compare_digest(required.encode(), code.encode(errors="surrogatepass")):
            return self.problem(401, "访问码不正确。 · Incorrect access code.")
        if self.limited("/api/voice"):
            return None
        key = os.environ.get("GEMINI_API_KEY")
        if not key:
            return self.problem(503, "尚未配置 Gemini API 密钥。 · Gemini API key is not configured.")
        try:
            session = gemini_session(topic, key)
        except HTTPError as error:
            if error.code == 429:
                return self.problem(429, "Gemini 使用额度暂时用完了。 · Gemini quota reached.")
            if error.code in {400, 401, 403}:
                self.log_error("Gemini token request rejected (%s)", error.code)
                return self.problem(502, "请管理员检查 Gemini 密钥和 Live API 权限。 · Check Gemini credentials and Live API access.")
            raise
        except ValueError:
            return self.problem(502, "Gemini 未返回有效会话。 · Gemini did not return a valid session.")
        self.reply(200, json.dumps(session).encode(), "application/json")

    def assess(self):
        """Body: 16 kHz mono 16-bit WAV. Header X-Ref-Text: the sentence, URI-encoded."""
        if self.headers.get_content_type() != "audio/wav":
            return self.problem(415, "Expected audio/wav.")
        try:
            reference = unquote(self.headers.get("X-Ref-Text", ""), errors="strict").strip()
        except UnicodeDecodeError:
            reference = ""
        if (not 0 < len(reference) <= 120 or not re.search(r"[\u3400-\u9fff]", reference)
                or re.search(r"[\x00-\x1f\ud800-\udfff]", reference)):
            return self.problem(400, "Invalid reference text.")
        try:
            size = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            size = 0
        if not 1000 < size <= MAX_WAV:
            return self.problem(413, "录音太长或太短。 · Recording is too long or too short.")
        wav = self.rfile.read(size)
        if len(wav) != size or wav[:4] != b"RIFF" or wav[8:12] != b"WAVE":
            return self.problem(400, "Invalid audio.")
        key = os.environ.get("SPEECH_KEY", "")
        region = os.environ.get("SPEECH_REGION", "")
        if not key or not re.fullmatch(r"[a-z0-9]+", region):
            return self.problem(503, "Pronunciation scoring is not configured.")
        if self.limited("/api/assess"):
            return None
        self.reply(200, json.dumps(azure_assess(wav, reference, region, key), ensure_ascii=False).encode(),
                   "application/json")

    def pronounce(self, data):
        text, voice = data.get("text"), data.get("voice")
        if not isinstance(text, str) or not isinstance(voice, str) or voice not in VOICES:
            return self.problem(400, "Invalid pronunciation request.")
        text = text.strip()
        if (not 0 < len(text) <= 180 or not re.search(r"[\u3400-\u9fff]", text)
                or re.search(r"[\x00-\x08\x0b\x0c\x0e-\x1f\ud800-\udfff\ufffe\uffff]", text)):
            return self.problem(400, "Invalid pronunciation request.")
        key = os.environ.get("SPEECH_KEY", "")
        region = os.environ.get("SPEECH_REGION", "")
        if not key or not re.fullmatch(r"[a-z0-9]+", region):
            return self.problem(503, "Online pronunciation is not configured.")
        cached = AUDIO_CACHE.get((voice, text))
        if cached is None:
            if self.limited("/api/pronounce"):
                return None
            cached = azure_audio(text, voice, region, key)
            if not cached:
                return self.problem(502, "Online pronunciation returned no audio.")
            AUDIO_CACHE.put((voice, text), cached)
        self.reply(200, cached, "audio/mpeg")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "8000")))
    args = parser.parse_args()
    if args.host != "127.0.0.1" and not os.environ.get("VOICE_ACCESS_CODE"):
        parser.error("Set VOICE_ACCESS_CODE before starting on a public address.")
    handler = partial(CourseHandler, directory=str(ROOT))
    with ThreadingHTTPServer((args.host, args.port), handler) as server:
        print(f"Course listening on port {args.port}", flush=True)
        server.serve_forever()


if __name__ == "__main__":
    main()
