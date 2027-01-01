import asyncio
import hmac
import os
import tempfile
import time
from contextlib import asynccontextmanager

import av
import numpy as np
from fastapi import Depends, FastAPI, File, Form, Header, HTTPException, UploadFile
from fastapi.responses import JSONResponse
from faster_whisper import WhisperModel

APP_ENV = os.getenv("APP_ENV", "development").lower()
SERVICE_SECRET = os.getenv("SPEECH_SERVICE_SECRET", "")
WHISPER_MODEL_SIZE = os.getenv("WHISPER_MODEL_SIZE", "small")
WHISPER_DEVICE = os.getenv("WHISPER_DEVICE", "cpu")
WHISPER_COMPUTE_TYPE = os.getenv("WHISPER_COMPUTE_TYPE", "int8")
MAX_AUDIO_BYTES = int(os.getenv("MAX_AUDIO_BYTES", str(20 * 1024 * 1024)))
MAX_AUDIO_DURATION_SECONDS = float(os.getenv("MAX_AUDIO_DURATION_SECONDS", "180"))
MAX_CONCURRENT_REQUESTS = int(os.getenv("MAX_CONCURRENT_REQUESTS", "2"))
SEMAPHORE_WAIT_SECONDS = float(os.getenv("SEMAPHORE_WAIT_SECONDS", "10"))
TRANSCRIBE_TIMEOUT_SECONDS = float(os.getenv("TRANSCRIBE_TIMEOUT_SECONDS", "55"))
TARGET_SAMPLE_RATE = 16000
CHUNK_SIZE = 64 * 1024
ALLOWED_LANGUAGES = {"az", "en", "ru"}
INITIAL_PROMPTS: dict[str, str] = {
    "az": (
        "Texniki proqramlaşdırma müsahibəsi: backend, frontend, REST API, HTTP, GET, POST, PUT, PATCH, "
        "DELETE, cache, rollback, database, SQL, PostgreSQL, Redis, Docker, microservice, request, response, JWT."
    ),
    "ru": (
        "Техническое собеседование: backend, frontend, REST API, HTTP, GET, POST, PUT, PATCH, DELETE, "
        "cache, rollback, database, SQL, PostgreSQL, Redis, Docker, microservice, request, response, JWT."
    ),
    "en": (
        "Technical software engineering interview: backend, frontend, REST API, HTTP, GET, POST, PUT, PATCH, "
        "DELETE, cache, rollback, database, SQL, PostgreSQL, Redis, Docker, microservice, request, response, JWT."
    ),
}

if APP_ENV == "production" and not SERVICE_SECRET:
    raise RuntimeError("SPEECH_SERVICE_SECRET must be set in production.")

model: WhisperModel | None = None
semaphore = asyncio.Semaphore(MAX_CONCURRENT_REQUESTS)


@asynccontextmanager
async def lifespan(_: FastAPI):
    global model
    model = WhisperModel(
        WHISPER_MODEL_SIZE,
        device=WHISPER_DEVICE,
        compute_type=WHISPER_COMPUTE_TYPE,
    )
    yield


docs_kwargs = (
    {"docs_url": None, "redoc_url": None, "openapi_url": None}
    if APP_ENV == "production"
    else {}
)
app = FastAPI(title="InterviewPilot STT Service", lifespan=lifespan, **docs_kwargs)


def verify_internal_secret(x_internal_secret: str | None = Header(default=None)) -> None:
    if not SERVICE_SECRET:
        return
    if not x_internal_secret or not hmac.compare_digest(x_internal_secret, SERVICE_SECRET):
        raise HTTPException(status_code=401, detail="Unauthorized")


class AudioTooLongError(Exception):
    pass


class TranscriptionTimeoutError(Exception):
    pass


def _decode_and_validate_audio(path: str) -> np.ndarray:
    """Decode audio into 16kHz mono float32 PCM while strictly enforcing MAX_AUDIO_DURATION_SECONDS
    even for headerless streams (e.g., browser MediaRecorder WebM/Opus)."""
    max_samples = int(MAX_AUDIO_DURATION_SECONDS * TARGET_SAMPLE_RATE)
    chunks: list[np.ndarray] = []
    total_samples = 0

    with av.open(path) as container:
        if container.duration is not None:
            container_seconds = float(container.duration) / float(av.time_base)
            if container_seconds > MAX_AUDIO_DURATION_SECONDS:
                raise AudioTooLongError()

        audio_streams = [s for s in container.streams if s.type == "audio"]
        if not audio_streams:
            raise av.error.InvalidDataError(0, "No audio stream found")

        resampler = av.audio.resampler.AudioResampler(
            format="fltp",
            layout="mono",
            rate=TARGET_SAMPLE_RATE,
        )

        for frame in container.decode(audio_streams[0]):
            for resampled in resampler.resample(frame):
                arr = resampled.to_ndarray()
                if arr.ndim > 1:
                    arr = arr[0]
                arr = arr.astype(np.float32, copy=False)
                total_samples += arr.shape[0]
                if total_samples > max_samples:
                    raise AudioTooLongError()
                chunks.append(arr)

        for resampled in resampler.resample(None):
            arr = resampled.to_ndarray()
            if arr.ndim > 1:
                arr = arr[0]
            arr = arr.astype(np.float32, copy=False)
            total_samples += arr.shape[0]
            if total_samples > max_samples:
                raise AudioTooLongError()
            chunks.append(arr)

    if not chunks or total_samples == 0:
        raise av.error.InvalidDataError(0, "Decoded audio is empty")

    return np.concatenate(chunks)


def _run_transcription(audio: np.ndarray, language: str | None, deadline: float) -> tuple[str, str]:
    assert model is not None
    lang = language if language in ALLOWED_LANGUAGES else None
    kwargs: dict = {
        "beam_size": 5,
        "vad_filter": True,
        "condition_on_previous_text": False,
    }
    if lang:
        kwargs["language"] = lang
        kwargs["initial_prompt"] = INITIAL_PROMPTS[lang]

    segments, info = model.transcribe(audio, **kwargs)
    collected: list[str] = []
    for segment in segments:
        if time.monotonic() > deadline:
            raise TranscriptionTimeoutError()
        piece = segment.text.strip()
        if piece:
            collected.append(piece)

    return " ".join(collected), info.language


def _write_temp_audio(data: bytes) -> str:
    with tempfile.NamedTemporaryFile(delete=False, suffix=".audio") as tmp:
        tmp.write(data)
        return tmp.name


def _remove_file_silent(path: str) -> None:
    if path and os.path.exists(path):
        try:
            os.remove(path)
        except OSError:
            pass


@app.post("/transcribe", dependencies=[Depends(verify_internal_secret)])
async def transcribe(
    file: UploadFile = File(...),
    language: str | None = Form(default=None),
):
    if model is None:
        raise HTTPException(status_code=503, detail="STT model is not ready.")

    acquired = False
    tmp_path = ""
    try:
        try:
            await asyncio.wait_for(semaphore.acquire(), timeout=SEMAPHORE_WAIT_SECONDS)
            acquired = True
        except asyncio.TimeoutError as exc:
            raise HTTPException(
                status_code=503,
                detail="STT service is busy. Please retry in a few seconds.",
            ) from exc

        buf = bytearray()
        while True:
            chunk = await file.read(CHUNK_SIZE)
            if not chunk:
                break
            buf.extend(chunk)
            if len(buf) > MAX_AUDIO_BYTES:
                raise HTTPException(
                    status_code=413,
                    detail=f"Audio file exceeds maximum size of {MAX_AUDIO_BYTES} bytes.",
                )

        if len(buf) == 0:
            raise HTTPException(status_code=422, detail="Audio file is empty.")

        tmp_path = await asyncio.to_thread(_write_temp_audio, bytes(buf))
        del buf

        try:
            audio_pcm = await asyncio.to_thread(_decode_and_validate_audio, tmp_path)
        except AudioTooLongError as exc:
            raise HTTPException(
                status_code=413,
                detail=f"Audio duration exceeds maximum of {int(MAX_AUDIO_DURATION_SECONDS)} seconds.",
            ) from exc
        except av.error.FFmpegError as exc:
            raise HTTPException(
                status_code=422,
                detail="Audio file could not be decoded. Please record a little longer and try again.",
            ) from exc
        finally:
            await asyncio.to_thread(_remove_file_silent, tmp_path)
            tmp_path = ""

        deadline = time.monotonic() + TRANSCRIBE_TIMEOUT_SECONDS
        try:
            text, detected_language = await asyncio.to_thread(
                _run_transcription,
                audio_pcm,
                language,
                deadline,
            )
        except TranscriptionTimeoutError as exc:
            raise HTTPException(status_code=504, detail="Transcription timed out.") from exc

        return {
            "text": text,
            "language": detected_language,
        }
    finally:
        await file.close()
        if tmp_path:
            await asyncio.to_thread(_remove_file_silent, tmp_path)
        if acquired:
            semaphore.release()


@app.get("/health")
async def health():
    ready = model is not None
    status_code = 200 if ready else 503
    return JSONResponse(status_code=status_code, content={"status": "ok" if ready else "starting", "ready": ready})