"""Serve the existing course from the repository root and relay voice requests."""
import argparse
from functools import partial
from hmac import compare_digest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import secrets
from urllib.error import URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent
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


def openai_answer(offer, topic, key):
    boundary = secrets.token_hex(20)
    session = {
        "type": "realtime",
        "model": os.environ.get("OPENAI_REALTIME_MODEL", "gpt-realtime-2.1"),
        "instructions": (
            "You are the Mandarin coach for 玩转中国社媒. Greet the student briefly. "
            "Use short, natural Mandarin, one question each turn. Offer one concrete phrasing improvement "
            "after each answer. Explain in English briefly if asked. Do not ask for personal information. "
            + TOPICS[topic]
        ),
        "audio": {"output": {"voice": "marin"}},
    }
    parts = []
    for name, mime, value in (
        ("sdp", "application/sdp", offer),
        ("session", "application/json", json.dumps(session)),
    ):
        parts.append(
            f'--{boundary}\r\nContent-Disposition: form-data; name="{name}"\r\n'
            f'Content-Type: {mime}\r\n\r\n{value}\r\n'
        )
    request = Request("https://api.openai.com/v1/realtime/calls", headers={
        "Authorization": f"Bearer {key}",
        "Content-Type": f"multipart/form-data; boundary={boundary}",
    }, data=("".join(parts) + f"--{boundary}--\r\n").encode())
    with urlopen(request, timeout=25) as response:
        return response.read()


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

    def do_POST(self):
        routes = {"/api/voice": self.voice, "/api/pronounce": self.pronounce}
        if self.path not in routes:
            return self.problem(404, "Endpoint unavailable.")
        try:
            origin = urlsplit(self.headers.get("Origin", ""))
        except ValueError:
            return self.problem(403, "Invalid origin.")
        if origin.scheme not in {"http", "https"} or origin.netloc != self.headers.get("Host"):
            return self.problem(403, "Open the feature from the course site.")
        if self.headers.get_content_type() != "application/json":
            return self.problem(415, "Expected JSON.")
        try:
            size = int(self.headers.get("Content-Length", "0"))
            limit = 32768 if self.path == "/api/voice" else 4096
            if not 0 < size <= limit:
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
        offer, topic, code = (data.get(name) for name in ("sdp", "topic", "code"))
        if not all(isinstance(v, str) for v in (offer, topic, code)):
            return self.problem(400, "Invalid voice request.")
        if not offer.startswith("v=0") or topic not in TOPICS:
            return self.problem(400, "Invalid voice request.")
        required = os.environ.get("VOICE_ACCESS_CODE", "")
        if required and not compare_digest(required.encode(), code.encode(errors="surrogatepass")):
            return self.problem(401, "访问码不正确。 · Incorrect access code.")
        key = os.environ.get("OPENAI_API_KEY")
        if not key:
            return self.problem(503, "语音服务尚未配置 API 密钥。 · Voice API key is not configured.")
        self.reply(200, openai_answer(offer, topic, key), "application/sdp")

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
