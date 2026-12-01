"""Serve the existing course from the repository root and relay voice requests."""
import argparse
from datetime import datetime, timedelta, timezone
from functools import partial
from hmac import compare_digest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent
GITHUB_PAGES_ORIGIN = "https://jiahangwu2024.github.io"
PUBLIC = {
    "index.html", "sw.js", "manifest.json", "content.json", "covered.json",
    "dict-v1.txt", "apple-touch-icon.png", "icon-192.png", "icon-512.png",
    "icon-maskable-512.png",
}
TOPICS = {
    "comment": "Help the student write a natural Xiaohongshu comment.",
    "recap": "Help the student recap a challenge video: challenge, attempt, and outcome.",
    "roleplay": "Play a friendly short-video creator and ask the student about their reaction.",
}
VOICES = {"f": "zh-CN-XiaoxiaoNeural", "m": "zh-CN-YunyangNeural"}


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


class CourseHandler(SimpleHTTPRequestHandler):
    def public_path(self):
        path = Path(self.translate_path(self.path)).resolve()
        if path == ROOT:
            path = (ROOT / "index.html").resolve()
        if path.parent == ROOT and (
            path.name in PUBLIC or re.fullmatch(r"audio-[a-z0-9-]+\.bin", path.name)
        ):
            return path
        if path.parent.parent == ROOT and (
            (path.parent.name == "audio" and path.suffix == ".mp3")
            or (path.parent.name == "dog-variants" and path.suffix == ".png")
        ):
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
        match = re.fullmatch(r"bytes=(\d{1,16})-(\d{1,16})", requested)
        if not match or not (0 <= int(match[1]) <= int(match[2]) < size):
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.end_headers()
            return
        start, end = map(int, match.groups())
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

    def end_headers(self):
        if self.path == "/api/voice":
            self.send_header("Vary", "Origin")
            if self.headers.get("Origin") == GITHUB_PAGES_ORIGIN:
                self.send_header("Access-Control-Allow-Origin", GITHUB_PAGES_ORIGIN)
                if self.command == "OPTIONS":
                    self.send_header("Vary", "Access-Control-Request-Method, Access-Control-Request-Headers")
                    self.send_header("Access-Control-Allow-Methods", "POST")
                    self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        if self.path != "/api/voice" or self.headers.get("Origin") != GITHUB_PAGES_ORIGIN:
            return self.problem(403, "Origin not allowed.")
        method = self.headers.get("Access-Control-Request-Method")
        headers = {
            name.strip().lower()
            for name in self.headers.get("Access-Control-Request-Headers", "").split(",")
            if name.strip()
        }
        if method != "POST" or not headers <= {"content-type"}:
            return self.problem(403, "Request not allowed.")
        self.send_response(204)
        self.end_headers()

    def do_POST(self):
        routes = {"/api/voice": self.voice, "/api/pronounce": self.pronounce}
        if self.path not in routes:
            return self.problem(404, "Endpoint unavailable.")
        supplied_origin = self.headers.get("Origin", "")
        from_github = self.path == "/api/voice" and supplied_origin == GITHUB_PAGES_ORIGIN
        try:
            origin = urlsplit(supplied_origin)
            same_site = origin.scheme in {"http", "https"} and origin.netloc == self.headers.get("Host")
        except ValueError:
            same_site = False
        if not from_github and not same_site:
            return self.problem(403, "Open the feature from the course site.")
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
        audio = azure_audio(text, voice, region, key)
        if not audio:
            return self.problem(502, "Online pronunciation returned no audio.")
        self.reply(200, audio, "audio/mpeg")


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
