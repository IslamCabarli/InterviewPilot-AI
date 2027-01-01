import asyncio
import hmac
import logging
import os
import re
import subprocess
import tempfile
import time

import edge_tts
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.responses import Response
from pydantic import BaseModel, Field

from pronunciation import normalize_for_tts

logger = logging.getLogger("interviewpilot.tts")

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
EDGE_TTS_TIMEOUT_SECONDS = float(os.getenv("EDGE_TTS_TIMEOUT_SECONDS", "15"))
MAX_CONCURRENT_REQUESTS = int(os.getenv("MAX_CONCURRENT_REQUESTS", "4"))
PIPER_LENGTH_SCALE = os.getenv("PIPER_LENGTH_SCALE", "0.85")
EDGE_TTS_RATE = os.getenv("EDGE_TTS_RATE", "+12%")
EDGE_TTS_RATES: dict[str, str] = {
    "az": os.getenv("EDGE_TTS_RATE_AZ", EDGE_TTS_RATE),
    "en": os.getenv("EDGE_TTS_RATE_EN", EDGE_TTS_RATE),
    "ru": os.getenv("EDGE_TTS_RATE_RU", "-5%"),
}

EDGE_VOICES: dict[tuple[str, str], str] = {
    ("az", "female"): "az-AZ-BanuNeural",
    ("az", "male"): "az-AZ-BabekNeural",
    ("ru", "female"): "en-US-AvaMultilingualNeural",
    ("ru", "male"): "en-US-AndrewMultilingualNeural",
    ("en", "female"): "en-US-AriaNeural",
    ("en", "male"): "en-US-GuyNeural",
}

if APP_ENV == "production" and not SERVICE_SECRET:
    raise RuntimeError("SPEECH_SERVICE_SECRET must be set in production.")

docs_kwargs = (
    {"docs_url": None, "redoc_url": None, "openapi_url": None}
    if APP_ENV == "production"
    else {}
)
app = FastAPI(title="InterviewPilot TTS Service", **docs_kwargs)
semaphore = asyncio.Semaphore(MAX_CONCURRENT_REQUESTS)


def verify_internal_secret(x_internal_secret: str | None = Header(default=None)) -> None:
    if not SERVICE_SECRET:
        return
    if not x_internal_secret or not hmac.compare_digest(x_internal_secret, SERVICE_SECRET):
        raise HTTPException(status_code=401, detail="Unauthorized")


class SynthesizeRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=MAX_TEXT_LENGTH)
    language: str = Field(default="en", pattern="^(az|en|ru)$")
    voice: str = Field(default="female", pattern="^(female|male)$")


def _clean_for_speech(text: str) -> str:
    # Remove fenced code blocks and markdown formatting while preserving C# / F#
    cleaned = re.sub(r"```[\s\S]*?```", " ", text)
    cleaned = re.sub(r"`([^`]+)`", r"\1", cleaned)
    cleaned = re.sub(r"(?m)^#+\s+", "", cleaned)
    cleaned = re.sub(r"[*_~]+", "", cleaned)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned


async def _run_edge_tts(text: str, language: str, voice: str) -> bytes:
    voice_name = EDGE_VOICES.get((language, voice), EDGE_VOICES[("en", "female")])
    rate = EDGE_TTS_RATES.get(language, EDGE_TTS_RATE)
    communicate = edge_tts.Communicate(text, voice=voice_name, rate=rate)
    chunks: list[bytes] = []
    async for chunk in communicate.stream():
        if chunk.get("type") == "audio" and chunk.get("data"):
            chunks.append(chunk["data"])
    audio = b"".join(chunks)
    if not audio:
        raise RuntimeError("edge-tts returned empty audio stream.")
    return audio


def _run_piper(text: str, output_path: str, timeout: float) -> bytes:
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
        timeout=max(1.0, timeout),
    )

    if process.returncode != 0:
        err = process.stderr.decode("utf-8", errors="ignore").strip()
        raise RuntimeError(err or f"Piper exited with code {process.returncode}")

    with open(output_path, "rb") as f:
        return f.read()


@app.post("/synthesize", dependencies=[Depends(verify_internal_secret)])
async def synthesize(req: SynthesizeRequest):
    stripped = _clean_for_speech(req.text)
    if not stripped:
        raise HTTPException(status_code=422, detail="Text contains no speakable content.")

    cleaned = normalize_for_tts(stripped, req.language)
    deadline = time.monotonic() + TTS_TIMEOUT_SECONDS

    async with semaphore:
        # 1. Primary: Microsoft Edge Neural TTS (natural AZ / RU / EN male & female voices)
        edge_budget = min(EDGE_TTS_TIMEOUT_SECONDS, max(1.0, deadline - time.monotonic()))
        try:
            audio_bytes = await asyncio.wait_for(
                _run_edge_tts(cleaned, req.language, req.voice),
                timeout=edge_budget,
            )
            return Response(content=audio_bytes, media_type="audio/mpeg")
        except Exception as exc:
            logger.warning("edge-tts failed (%s): %s", type(exc).__name__, exc)

        # 2. Fallback: Local offline Piper TTS (English model only — avoid garbled AZ/RU output)
        if req.language != "en" or not os.path.isfile(PIPER_EXE) or not os.path.isfile(VOICE_MODEL):
            raise HTTPException(status_code=503, detail="TTS service unavailable.")

        remaining = deadline - time.monotonic()
        if remaining <= 1.0:
            raise HTTPException(status_code=504, detail="Speech synthesis timed out.")

        tmp_path = ""
        try:
            with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as tmp:
                tmp_path = tmp.name

            audio_bytes = await asyncio.to_thread(_run_piper, cleaned, tmp_path, remaining)
            return Response(content=audio_bytes, media_type="audio/wav")
        except subprocess.TimeoutExpired as exc:
            raise HTTPException(status_code=504, detail="Speech synthesis timed out.") from exc
        except RuntimeError:
            logger.exception("Piper TTS synthesis failed")
            raise HTTPException(status_code=500, detail="Speech synthesis failed.")
        finally:
            if tmp_path and os.path.exists(tmp_path):
                try:
                    os.remove(tmp_path)
                except OSError:
                    pass


@app.get("/health")
async def health():
    piper_ready = os.path.isfile(PIPER_EXE) and os.path.isfile(VOICE_MODEL)
    return {"status": "ok", "ready": True, "piper_fallback_ready": piper_ready}