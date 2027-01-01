import asyncio
import hmac
import os
import tempfile
from contextlib import asynccontextmanager

import av
from fastapi import Depends, FastAPI, File, Form, Header, HTTPException, UploadFile
from faster_whisper import WhisperModel

APP_ENV = os.getenv("APP_ENV", "development").lower()
SERVICE_SECRET = os.getenv("SPEECH_SERVICE_SECRET", "")
WHISPER_MODEL_SIZE = os.getenv("WHISPER_MODEL_SIZE", "small")
WHISPER_DEVICE = os.getenv("WHISPER_DEVICE", "cpu")
WHISPER_COMPUTE_TYPE = os.getenv("WHISPER_COMPUTE_TYPE", "int8")
MAX_AUDIO_BYTES = int(os.getenv("MAX_AUDIO_BYTES", str(20 * 1024 * 1024)))
MAX_AUDIO_DURATION_SECONDS = float(os.getenv("MAX_AUDIO_DURATION_SECONDS", "180"))
MAX_CONCURRENT_REQUESTS = int(os.getenv("MAX_CONCURRENT_REQUESTS", "2"))
TRANSCRIBE_TIMEOUT_SECONDS = float(os.getenv("TRANSCRIBE_TIMEOUT_SECONDS", "60"))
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


app = FastAPI(title="InterviewPilot STT Service", lifespan=lifespan)


def verify_internal_secret(x_internal_secret: str | None = Header(default=None)) -> None:
    if not SERVICE_SECRET:
        return
    if not x_internal_secret or not hmac.compare_digest(x_internal_secret, SERVICE_SECRET):
        raise HTTPException(status_code=401, detail="Unauthorized")


def _probe_audio_duration(path: str) -> float | None:
    try:
        with av.open(path) as container:
            if container.duration is not None:
                return float(container.duration) / float(av.time_base)
    except Exception:
        return None
    return None


def _run_transcription(path: str, language: str | None = None) -> tuple[str, str]:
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
    segments, info = model.transcribe(path, **kwargs)
    text = " ".join(segment.text.strip() for segment in segments if segment.text.strip())
    return text, info.language


@app.post("/transcribe", dependencies=[Depends(verify_internal_secret)])
async def transcribe(
    file: UploadFile = File(...),
    language: str | None = Form(default=None),
):
    if model is None:
        raise HTTPException(status_code=503, detail="STT model is not ready.")

    tmp_path = ""
    total_bytes = 0
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".audio") as tmp:
            tmp_path = tmp.name
            while True:
                chunk = await file.read(CHUNK_SIZE)
                if not chunk:
                    break
                total_bytes += len(chunk)
                if total_bytes > MAX_AUDIO_BYTES:
                    raise HTTPException(
                        status_code=413,
                        detail=f"Audio file exceeds maximum size of {MAX_AUDIO_BYTES} bytes.",
                    )
                tmp.write(chunk)

        if total_bytes == 0:
            raise HTTPException(status_code=422, detail="Audio file is empty.")

        duration = await asyncio.to_thread(_probe_audio_duration, tmp_path)
        if duration is not None and duration > MAX_AUDIO_DURATION_SECONDS:
            raise HTTPException(
                status_code=413,
                detail=f"Audio duration exceeds maximum of {int(MAX_AUDIO_DURATION_SECONDS)} seconds.",
            )

        async with semaphore:
            try:
                text, detected_language = await asyncio.wait_for(
                    asyncio.to_thread(_run_transcription, tmp_path, language),
                    timeout=TRANSCRIBE_TIMEOUT_SECONDS,
                )
            except asyncio.TimeoutError as exc:
                raise HTTPException(status_code=504, detail="Transcription timed out.") from exc
            except av.error.FFmpegError as exc:
                raise HTTPException(
                    status_code=422,
                    detail="Audio file could not be decoded. Please record a little longer and try again.",
                ) from exc

        return {
            "text": text,
            "language": detected_language,
        }
    finally:
        await file.close()
        if tmp_path and os.path.exists(tmp_path):
            os.remove(tmp_path)


@app.get("/health")
async def health():
    return {"status": "ok", "ready": model is not None}