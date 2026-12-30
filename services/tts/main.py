import asyncio
import hmac
import os
import subprocess
import tempfile

from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.responses import Response
from pydantic import BaseModel, Field

APP_ENV = os.getenv("APP_ENV", "development").lower()
SERVICE_SECRET = os.getenv("SPEECH_SERVICE_SECRET", "")
PIPER_EXE = os.getenv(
    "PIPER_EXE",
    os.path.join("piper", "piper.exe" if os.name == "nt" else "piper"),
)
VOICE_MODEL = os.getenv(
    "PIPER_VOICE_MODEL",
    os.path.join("piper", "voices", "en_US-amy-medium.onnx"),
)
MAX_TEXT_LENGTH = int(os.getenv("TTS_MAX_TEXT_LENGTH", "2000"))
TTS_TIMEOUT_SECONDS = float(os.getenv("TTS_TIMEOUT_SECONDS", "25"))
MAX_CONCURRENT_REQUESTS = int(os.getenv("MAX_CONCURRENT_REQUESTS", "4"))
PIPER_LENGTH_SCALE = os.getenv("PIPER_LENGTH_SCALE", "0.85")

if APP_ENV == "production" and not SERVICE_SECRET:
    raise RuntimeError("SPEECH_SERVICE_SECRET must be set in production.")

app = FastAPI(title="InterviewPilot TTS Service")
semaphore = asyncio.Semaphore(MAX_CONCURRENT_REQUESTS)


def verify_internal_secret(x_internal_secret: str | None = Header(default=None)) -> None:
    if not SERVICE_SECRET:
        return
    if not x_internal_secret or not hmac.compare_digest(x_internal_secret, SERVICE_SECRET):
        raise HTTPException(status_code=401, detail="Unauthorized")


class SynthesizeRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=MAX_TEXT_LENGTH)


def _run_piper(text: str, output_path: str) -> bytes:
    process = subprocess.run(
        [
            PIPER_EXE,
            "--model",
            VOICE_MODEL,
            "--length_scale",
            PIPER_LENGTH_SCALE,
            "--output_file",
            output_path,
        ],
        input=text.encode("utf-8"),
        capture_output=True,
        check=False,
        timeout=TTS_TIMEOUT_SECONDS,
    )

    if process.returncode != 0:
        err = process.stderr.decode("utf-8", errors="ignore").strip()
        raise RuntimeError(err or f"Piper exited with code {process.returncode}")

    with open(output_path, "rb") as f:
        return f.read()


@app.post("/synthesize", dependencies=[Depends(verify_internal_secret)])
async def synthesize(req: SynthesizeRequest):
    if not os.path.isfile(PIPER_EXE) or not os.path.isfile(VOICE_MODEL):
        raise HTTPException(status_code=503, detail="TTS binary or voice model is not installed.")

    tmp_path = ""
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as tmp:
            tmp_path = tmp.name

        async with semaphore:
            try:
                audio_bytes = await asyncio.to_thread(_run_piper, req.text, tmp_path)
            except subprocess.TimeoutExpired as exc:
                raise HTTPException(status_code=504, detail="Speech synthesis timed out.") from exc
            except RuntimeError as exc:
                raise HTTPException(status_code=500, detail=str(exc)) from exc

        return Response(
            content=audio_bytes,
            media_type="audio/wav",
        )
    finally:
        if tmp_path and os.path.exists(tmp_path):
            os.remove(tmp_path)


@app.get("/health")
async def health():
    ready = os.path.isfile(PIPER_EXE) and os.path.isfile(VOICE_MODEL)
    return {"status": "ok", "ready": ready}