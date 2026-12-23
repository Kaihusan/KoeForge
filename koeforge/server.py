"""KoeForge FastAPI Server — Studio Web UI, REST API, and OpenAI-Compatible TTS API."""

from __future__ import annotations

import asyncio
import os
import secrets
import shutil
import tempfile
import uuid
from pathlib import Path
from typing import Any

from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from . import __version__
from .config import (
    CHARACTERS_DIR,
    OUTPUTS_DIR,
    WEB_DIR,
    ensure_directories,
    generate_api_key,
    load_settings,
    save_settings,
)
from .tunnel import tunnel_manager
from .engines.edge_engine import list_edge_voices, normalize_pitch, normalize_rate, synthesize_edge_tts
from .engines.gemini_engine import GEMINI_VOICES, synthesize_stage1_speech
from .engines.local_tts_engine import LOCAL_VOICES, is_local_tts_available, unload_local_tts_models
from .engines.rvc_engine import (
    apply_character_rvc_if_available,
    get_rvc_runtime_status,
    unload_local_rvc_models,
)
from .engines.studio_mixer import (
    build_srt_from_cues,
    build_srt_from_dialog,
    decode_to_wav,
    encode_output_audio,
    stitch_dialog_segments,
)
from .store import (
    character_dir,
    delete_character,
    delete_take,
    get_character,
    import_character_zip,
    list_characters,
    list_takes,
    now_iso,
    record_take,
    upsert_character,
)

ensure_directories()

app = FastAPI(
    title="KoeForge Studio API",
    version=__version__,
    description="Open-source multi-language (ID/JP/EN) AI character voice studio & OpenAI-compatible local TTS API.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def _is_external_request(request: Request) -> bool:
    """Detect requests arriving via Cloudflare Tunnel / reverse proxy / non-localhost host."""
    headers = request.headers
    if headers.get("cf-connecting-ip") or headers.get("x-forwarded-for") or headers.get("x-forwarded-host"):
        return True
    host = (headers.get("host") or "").lower().split(":")[0]
    if host and host not in ("127.0.0.1", "localhost", "::1", "[::1]", "testserver"):
        return True
    return False


def _extract_api_key(request: Request) -> str:
    auth = (request.headers.get("authorization") or "").strip()
    if auth.lower().startswith("bearer "):
        return auth[7:].strip()
    return (request.headers.get("x-api-key") or "").strip()


@app.middleware("http")
async def public_api_security_guard(request: Request, call_next):
    """
    Security boundary for public/tunneled access:
    - External requests can ONLY hit /v1/* and /api/health (Studio UI, settings, and .pth uploads stay localhost-only).
    - External /v1/* requests MUST present the secret KoeForge API key (Bearer or X-API-Key).
    """
    if request.method == "OPTIONS":
        return await call_next(request)

    path = request.url.path
    external = _is_external_request(request)
    settings = load_settings()

    if external and settings.get("public_only_v1", True):
        if not (path.startswith("/v1/") or path == "/api/health"):
            return JSONResponse(
                status_code=403,
                content={"detail": "External access is restricted to /v1/* TTS API endpoints."},
            )

    if path.startswith("/v1/") and (external or settings.get("require_api_key_local", False)):
        expected_key = (settings.get("public_api_key") or "").strip()
        provided_key = _extract_api_key(request)
        if not expected_key or not provided_key or not secrets.compare_digest(provided_key, expected_key):
            return JSONResponse(
                status_code=401,
                content={"detail": "Invalid or missing API key. Pass Authorization: Bearer <your_koeforge_key>."},
            )

    return await call_next(request)


@app.on_event("shutdown")
async def _shutdown_tunnel() -> None:
    tunnel_manager.stop()


# ---------------------------------------------------------------------------
# Pydantic Request Schemas
# ---------------------------------------------------------------------------
class CharacterPayload(BaseModel):
    name: str
    tagline: str = "Custom Character Voice"
    language: str = "id"
    tts_provider: str | None = None  # edge | gemini | local
    base_voice: str = "id-ID-GadisNeural"
    gemini_voice: str | None = None
    local_voice: str | None = None
    tts_style: str | None = None
    accent_color: str = "#E5A23C"
    engine: str | None = None
    rate: str = "+0%"
    edge_pitch: str = "+0Hz"
    rvc_pitch: int = 0
    index_rate: float = 0.65
    protect: float = 0.33
    rms_mix_rate: float = 0.25
    notes: str = ""


class SynthesizeRequest(BaseModel):
    character_id: str | None = None
    text: str = Field(..., min_length=1, max_length=5000)
    tts_provider: str | None = None  # edge | gemini | local
    base_voice: str | None = None
    gemini_voice: str | None = None
    local_voice: str | None = None
    tts_style: str | None = None
    rate: str | float | None = None
    edge_pitch: str | int | None = None
    rvc_pitch: int | None = None
    index_rate: float | None = None
    protect: float | None = None
    engine_mode: str | None = None  # auto | edge | local | remote
    output_format: str = "wav"  # wav | mp3
    normalize: bool = True


class DialogLine(BaseModel):
    character_id: str
    text: str = Field(..., min_length=1, max_length=2000)
    pause_ms: int = Field(default=350, ge=0, le=5000)
    rate: str | None = None
    rvc_pitch: int | None = None


class DialogRenderRequest(BaseModel):
    title: str = "Dialog Scene"
    lines: list[DialogLine] = Field(..., min_length=1, max_length=60)
    output_format: str = "wav"
    include_speaker_in_srt: bool = True
    normalize: bool = True


class OpenAISpeechRequest(BaseModel):
    model: str = "koeforge-v1"
    input: str = Field(..., min_length=1, max_length=5000)
    voice: str = "sora-id"
    response_format: str = "mp3"
    speed: float = 1.0


class SettingsPayload(BaseModel):
    default_output_format: str | None = None
    normalize_audio: bool | None = None
    rvc_mode: str | None = None
    remote_worker_url: str | None = None
    remote_worker_token: str | None = None
    contentvec_model: str | None = None
    public_only_v1: bool | None = None
    require_api_key_local: bool | None = None
    ui_language: str | None = None
    rvc_idle_unload_seconds: int | None = None
    gemini_api_key: str | None = None
    gemini_tts_model: str | None = None
    pronunciation_dict: dict[str, str] | None = None


# ---------------------------------------------------------------------------
# Health, Settings & Public API Tunnel
# ---------------------------------------------------------------------------
@app.get("/api/health")
async def health() -> dict[str, Any]:
    settings = load_settings()
    return {
        "status": "ok",
        "version": __version__,
        "rvc": get_rvc_runtime_status(),
        "local_mms_ready": is_local_tts_available(),
        "gemini_configured": bool((settings.get("gemini_api_key") or "").strip()),
        "characters_count": len(list_characters()),
        "takes_count": len(list_takes()),
    }


@app.get("/api/system/status")
async def api_system_status() -> dict[str, Any]:
    """Live honest status of all local & cloud components for the UI status strip."""
    import httpx

    settings = load_settings()
    rvc = get_rvc_runtime_status()
    colab_url = (settings.get("remote_worker_url") or "").strip().rstrip("/")
    colab_online = False
    if colab_url:
        try:
            async with httpx.AsyncClient(timeout=2.5) as client:
                resp = await client.get(f"{colab_url}/health")
                colab_online = resp.status_code == 200
        except Exception:
            colab_online = False

    mode = (settings.get("rvc_mode") or "auto").lower()
    if mode == "off":
        active_compute = "off"
    elif mode == "local":
        active_compute = rvc["device"] if rvc["local_ready"] else "missing"
    elif mode == "remote":
        active_compute = "cloud" if colab_url else "missing"
    else:  # auto
        if colab_url and colab_online:
            active_compute = "cloud"
        elif rvc["local_ready"]:
            active_compute = rvc["device"]
        elif colab_url:
            active_compute = "cloud-offline"
        else:
            active_compute = "missing"

    return {
        "rvc_mode": mode,
        "active_compute": active_compute,
        "local_rvc": {
            "installed": rvc["local_ready"],
            "device": rvc["device"],
            "pitch": rvc["pitch_engine"],
        },
        "local_mms": {
            "installed": is_local_tts_available(),
        },
        "colab_cloud": {
            "configured": bool(colab_url),
            "online": colab_online,
            "url": colab_url,
        },
        "gemini_tts": {
            "configured": bool((settings.get("gemini_api_key") or "").strip()),
        },
    }


@app.get("/api/public/status")
async def api_public_status() -> dict[str, Any]:
    settings = load_settings()
    st = tunnel_manager.status()
    return {
        **st,
        "public_api_key": settings.get("public_api_key", ""),
        "public_only_v1": bool(settings.get("public_only_v1", True)),
        "require_api_key_local": bool(settings.get("require_api_key_local", False)),
    }


@app.post("/api/public/rotate-key")
async def api_public_rotate_key() -> dict[str, Any]:
    settings = load_settings()
    settings["public_api_key"] = generate_api_key()
    saved = save_settings(settings)
    return {"public_api_key": saved["public_api_key"]}


@app.post("/api/public/tunnel/start")
async def api_public_tunnel_start(request: Request) -> dict[str, Any]:
    settings = load_settings()
    if not settings.get("public_api_key"):
        settings["public_api_key"] = generate_api_key()
        save_settings(settings)

    port = int(os.environ.get("KOEFORGE_PORT") or request.url.port or 7860)
    try:
        st = await asyncio.to_thread(tunnel_manager.start, port)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc
    return {**st, "public_api_key": settings["public_api_key"]}


@app.post("/api/public/tunnel/stop")
async def api_public_tunnel_stop() -> dict[str, Any]:
    settings = load_settings()
    st = await asyncio.to_thread(tunnel_manager.stop)
    return {**st, "public_api_key": settings.get("public_api_key", "")}


@app.post("/api/rvc/unload")
async def api_rvc_unload() -> dict[str, Any]:
    """Manually free cached local RVC / ContentVec / FCPE / MMS models from RAM."""
    res = unload_local_rvc_models()
    tts_cleared = unload_local_tts_models()
    res["unloaded_items"] = int(res.get("unloaded_items", 0)) + tts_cleared
    return {**res, "rvc": get_rvc_runtime_status()}


@app.get("/api/settings")
async def api_get_settings() -> dict[str, Any]:
    return {"settings": load_settings(), "rvc": get_rvc_runtime_status()}


@app.put("/api/settings")
async def api_update_settings(payload: SettingsPayload) -> dict[str, Any]:
    current = load_settings()
    updates = {k: v for k, v in payload.model_dump().items() if v is not None}
    current.update(updates)
    saved = save_settings(current)
    return {"settings": saved, "rvc": get_rvc_runtime_status()}


# ---------------------------------------------------------------------------
# Voices & Characters
# ---------------------------------------------------------------------------
@app.get("/api/voices/edge")
async def api_edge_voices(lang: str | None = None) -> dict[str, Any]:
    voices = await list_edge_voices(language_filter=lang)
    return {"voices": voices, "count": len(voices)}


@app.get("/api/voices/gemini")
async def api_gemini_voices() -> dict[str, Any]:
    return {"voices": GEMINI_VOICES, "count": len(GEMINI_VOICES)}


@app.get("/api/voices/local")
async def api_local_voices() -> dict[str, Any]:
    return {"voices": LOCAL_VOICES, "count": len(LOCAL_VOICES), "available": is_local_tts_available()}


@app.get("/api/characters")
async def api_list_characters() -> dict[str, Any]:
    return {"characters": list_characters()}


@app.post("/api/characters")
async def api_create_character(payload: CharacterPayload) -> dict[str, Any]:
    data = payload.model_dump()
    if not data.get("engine"):
        data["engine"] = "edge"
    char = upsert_character(data)
    return {"character": char}


@app.put("/api/characters/{char_id}")
async def api_update_character(char_id: str, payload: CharacterPayload) -> dict[str, Any]:
    existing = get_character(char_id)
    if not existing:
        raise HTTPException(status_code=404, detail="Character not found.")
    data = payload.model_dump(exclude_none=True)
    if "engine" not in data:
        data["engine"] = existing.get("engine") or ("rvc" if existing.get("has_rvc_model") else "edge")
    char = upsert_character(data, char_id=char_id)
    return {"character": char}


@app.delete("/api/characters/{char_id}")
async def api_delete_character(char_id: str) -> dict[str, Any]:
    if not delete_character(char_id):
        raise HTTPException(status_code=404, detail="Character not found.")
    return {"deleted": char_id}


@app.post("/api/characters/{char_id}/assets")
async def api_upload_character_assets(
    char_id: str,
    model_pth: UploadFile | None = File(default=None),
    model_index: UploadFile | None = File(default=None),
    avatar: UploadFile | None = File(default=None),
) -> dict[str, Any]:
    char = get_character(char_id)
    if not char:
        raise HTTPException(status_code=404, detail="Character not found.")

    dest = character_dir(char["id"])
    updates: dict[str, Any] = {}

    if model_pth and model_pth.filename:
        if not model_pth.filename.lower().endswith(".pth"):
            raise HTTPException(status_code=400, detail="Model file must have a .pth extension.")
        target = dest / "model.pth"
        target.write_bytes(await model_pth.read())
        updates["pth_path"] = str(target)
        updates["engine"] = "rvc"

    if model_index and model_index.filename:
        if not model_index.filename.lower().endswith(".index"):
            raise HTTPException(status_code=400, detail="Index file must have a .index extension.")
        target = dest / "model.index"
        target.write_bytes(await model_index.read())
        updates["index_path"] = str(target)

    if avatar and avatar.filename:
        ext = Path(avatar.filename).suffix.lower()
        if ext not in (".png", ".jpg", ".jpeg", ".webp"):
            raise HTTPException(status_code=400, detail="Avatar must be PNG, JPG, or WEBP.")
        target = dest / f"avatar{ext}"
        target.write_bytes(await avatar.read())
        updates["avatar_url"] = f"/media/characters/{char['id']}/avatar{ext}"

    updated = upsert_character(updates, char_id=char["id"])
    return {"character": updated}


@app.post("/api/characters/import-zip")
async def api_import_character_zip(
    bundle: UploadFile = File(...),
    name: str | None = Form(default=None),
) -> dict[str, Any]:
    if not bundle.filename or not bundle.filename.lower().endswith(".zip"):
        raise HTTPException(status_code=400, detail="Please upload a .zip or .koeforge.zip bundle.")
    with tempfile.TemporaryDirectory() as tmp:
        tmp_zip = Path(tmp) / Path(bundle.filename).name
        tmp_zip.write_bytes(await bundle.read())
        char = import_character_zip(tmp_zip, name_override=name)
    return {"character": char}


# ---------------------------------------------------------------------------
# Synthesis: Single VO, Multi-Character Dialog, Voice-to-Voice
# ---------------------------------------------------------------------------
@app.post("/api/synthesize")
async def api_synthesize(req: SynthesizeRequest) -> dict[str, Any]:
    char = get_character(req.character_id) if req.character_id else None
    if req.character_id and not char:
        raise HTTPException(status_code=404, detail=f"Character '{req.character_id}' not found.")

    tts_provider = (req.tts_provider or (char.get("tts_provider", "edge") if char else "edge")).lower()
    voice = req.base_voice or (char["base_voice"] if char else "id-ID-GadisNeural")
    gemini_voice = req.gemini_voice or (char.get("gemini_voice", "Aoede") if char else "Aoede")
    local_voice = req.local_voice or (char.get("local_voice", "mms-ind") if char else "mms-ind")
    tts_style = req.tts_style if req.tts_style is not None else (char.get("tts_style", "") if char else "")
    rate = req.rate if req.rate is not None else (char.get("rate", "+0%") if char else "+0%")
    edge_pitch = req.edge_pitch if req.edge_pitch is not None else (char.get("edge_pitch", "+0Hz") if char else "+0Hz")
    fmt = "mp3" if req.output_format.lower() == "mp3" else "wav"

    take_id = uuid.uuid4().hex[:10]
    slug = char["id"] if char else "voice"
    audio_filename = f"{slug}_{take_id}.{fmt}"
    srt_filename = f"{slug}_{take_id}.srt"
    final_audio_path = OUTPUTS_DIR / audio_filename
    srt_path = OUTPUTS_DIR / srt_filename

    notices: list[str] = []
    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        converted_wav = tmp_dir / "converted.wav"

        stage1_audio, cues, reader_used, reader_notice = await synthesize_stage1_speech(
            text=req.text,
            tmp_dir=tmp_dir,
            provider=tts_provider,
            edge_voice=voice,
            edge_rate=rate,
            edge_pitch=edge_pitch,
            gemini_voice=gemini_voice,
            local_voice=local_voice,
            style_prompt=tts_style,
        )
        if reader_notice:
            notices.append(reader_notice)

        force_engine = None
        if req.engine_mode == "edge":
            force_engine = "off"
        elif req.engine_mode in ("local", "remote", "auto"):
            force_engine = req.engine_mode

        if char:
            _, engine_used, rvc_notice = await apply_character_rvc_if_available(
                base_audio_path=stage1_audio,
                output_wav_path=converted_wav,
                character=char,
                pitch_shift=req.rvc_pitch,
                index_rate=req.index_rate,
                protect=req.protect,
                force_engine=force_engine,
            )
            if rvc_notice:
                notices.append(rvc_notice)
        else:
            decode_to_wav(stage1_audio, converted_wav, sample_rate=40000, mono=True)
            engine_used = "edge-tts"

        if engine_used == "edge-tts" and reader_used in ("gemini", "local-mms"):
            engine_used = "gemini-tts" if reader_used == "gemini" else "local-mms-tts"
        elif reader_used in ("gemini", "local-mms") and engine_used != "edge-tts":
            engine_used = f"{reader_used}+{engine_used}"

        _, duration = encode_output_audio(
            converted_wav,
            final_audio_path,
            fmt=fmt,
            normalize=req.normalize,
        )

    srt_content = build_srt_from_cues(
        text=req.text,
        cues=cues,
        total_duration=duration,
        speaker="",
    )
    srt_path.write_text(srt_content, encoding="utf-8")

    take = record_take(
        {
            "id": take_id,
            "kind": "single",
            "character_id": char["id"] if char else "direct",
            "character_name": char["name"] if char else voice,
            "text": req.text.strip(),
            "voice": gemini_voice if reader_used == "gemini" else voice,
            "engine_used": engine_used,
            "format": fmt,
            "duration": round(duration, 2),
            "filename": audio_filename,
            "srt_filename": srt_filename,
            "audio_url": f"/media/outputs/{audio_filename}",
            "srt_url": f"/media/outputs/{srt_filename}",
            "created_at": now_iso(),
        }
    )

    return {"take": take, "srt_preview": srt_content, "notice": " | ".join(notices) if notices else None}


@app.post("/api/dialog/render")
async def api_render_dialog(req: DialogRenderRequest) -> dict[str, Any]:
    fmt = "mp3" if req.output_format.lower() == "mp3" else "wav"
    take_id = uuid.uuid4().hex[:10]
    audio_filename = f"scene_{take_id}.{fmt}"
    srt_filename = f"scene_{take_id}.srt"
    final_audio_path = OUTPUTS_DIR / audio_filename
    srt_path = OUTPUTS_DIR / srt_filename

    notices: list[str] = []
    engines_used: set[str] = set()

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        segments: list[dict[str, Any]] = []

        for idx, line in enumerate(req.lines):
            char = get_character(line.character_id)
            if not char:
                raise HTTPException(status_code=404, detail=f"Line {idx + 1}: character '{line.character_id}' not found.")

            line_dir = tmp_dir / f"line_{idx:03d}"
            line_dir.mkdir(parents=True, exist_ok=True)
            seg_wav = tmp_dir / f"line_{idx:03d}.wav"

            stage1_audio, _, reader_used, r_notice = await synthesize_stage1_speech(
                text=line.text,
                tmp_dir=line_dir,
                provider=char.get("tts_provider", "edge"),
                edge_voice=char["base_voice"],
                edge_rate=line.rate or char.get("rate", "+0%"),
                edge_pitch=char.get("edge_pitch", "+0Hz"),
                gemini_voice=char.get("gemini_voice", "Aoede"),
                local_voice=char.get("local_voice", "mms-ind"),
                style_prompt=char.get("tts_style", ""),
            )
            if r_notice and r_notice not in notices:
                notices.append(r_notice)

            _, engine_used, notice = await apply_character_rvc_if_available(
                base_audio_path=stage1_audio,
                output_wav_path=seg_wav,
                character=char,
                pitch_shift=line.rvc_pitch,
            )
            if engine_used == "edge-tts" and reader_used == "gemini":
                engine_used = "gemini-tts"
            engines_used.add(engine_used)
            if notice and notice not in notices:
                notices.append(notice)

            segments.append(
                {
                    "wav_path": seg_wav,
                    "speaker": char["name"],
                    "text": line.text,
                    "pause_ms": line.pause_ms,
                }
            )

        _, total_dur, timed_entries = stitch_dialog_segments(
            segments=segments,
            output_path=final_audio_path,
            fmt=fmt,
            normalize=req.normalize,
        )

    srt_content = build_srt_from_dialog(timed_entries, include_speaker=req.include_speaker_in_srt)
    srt_path.write_text(srt_content, encoding="utf-8")

    take = record_take(
        {
            "id": take_id,
            "kind": "dialog",
            "character_id": "multi",
            "character_name": req.title.strip() or "Dialog Scene",
            "text": f"{len(req.lines)} lines · " + " / ".join(dict.fromkeys(e["speaker"] for e in timed_entries)),
            "voice": "multi",
            "engine_used": ", ".join(sorted(engines_used)),
            "format": fmt,
            "duration": round(total_dur, 2),
            "filename": audio_filename,
            "srt_filename": srt_filename,
            "audio_url": f"/media/outputs/{audio_filename}",
            "srt_url": f"/media/outputs/{srt_filename}",
            "created_at": now_iso(),
        }
    )
    return {
        "take": take,
        "srt_preview": srt_content,
        "segments": timed_entries,
        "notice": " | ".join(notices) if notices else None,
    }


@app.post("/api/v2v")
async def api_voice_to_voice(
    character_id: str = Form(...),
    audio: UploadFile = File(...),
    rvc_pitch: int = Form(default=0),
    index_rate: float = Form(default=0.65),
    protect: float = Form(default=0.33),
    output_format: str = Form(default="wav"),
) -> dict[str, Any]:
    char = get_character(character_id)
    if not char:
        raise HTTPException(status_code=404, detail="Character not found.")

    fmt = "mp3" if output_format.lower() == "mp3" else "wav"
    take_id = uuid.uuid4().hex[:10]
    audio_filename = f"v2v_{char['id']}_{take_id}.{fmt}"
    final_audio_path = OUTPUTS_DIR / audio_filename

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        ext = Path(audio.filename or "input.wav").suffix or ".wav"
        src_path = tmp_dir / f"source{ext}"
        src_path.write_bytes(await audio.read())
        out_wav = tmp_dir / "converted.wav"

        _, engine_used, notice = await apply_character_rvc_if_available(
            base_audio_path=src_path,
            output_wav_path=out_wav,
            character=char,
            pitch_shift=rvc_pitch,
            index_rate=index_rate,
            protect=protect,
        )
        _, duration = encode_output_audio(out_wav, final_audio_path, fmt=fmt, normalize=True)

    take = record_take(
        {
            "id": take_id,
            "kind": "v2v",
            "character_id": char["id"],
            "character_name": f"{char['name']} (V2V)",
            "text": f"Voice conversion from {audio.filename or 'mic recording'}",
            "voice": char["base_voice"],
            "engine_used": engine_used,
            "format": fmt,
            "duration": round(duration, 2),
            "filename": audio_filename,
            "srt_filename": "",
            "audio_url": f"/media/outputs/{audio_filename}",
            "srt_url": "",
            "created_at": now_iso(),
        }
    )
    return {"take": take, "notice": notice}


# ---------------------------------------------------------------------------
# Takes History
# ---------------------------------------------------------------------------
@app.get("/api/takes")
async def api_list_takes() -> dict[str, Any]:
    return {"takes": list_takes()}


@app.delete("/api/takes/{take_id}")
async def api_delete_take(take_id: str) -> dict[str, Any]:
    if not delete_take(take_id):
        raise HTTPException(status_code=404, detail="Take not found.")
    return {"deleted": take_id}


# ---------------------------------------------------------------------------
# OpenAI-Compatible Local TTS API (/v1/audio/speech)
# ---------------------------------------------------------------------------
@app.get("/v1/models")
async def openai_models() -> dict[str, Any]:
    return {
        "object": "list",
        "data": [
            {"id": "koeforge-v1", "object": "model", "owned_by": "koeforge"},
            {"id": "tts-1", "object": "model", "owned_by": "koeforge"},
            {"id": "tts-1-hd", "object": "model", "owned_by": "koeforge"},
        ],
    }


@app.get("/v1/voices")
async def openai_voices() -> dict[str, Any]:
    chars = list_characters()
    return {
        "voices": [
            {
                "id": c["id"],
                "name": c["name"],
                "language": c["language"],
                "engine": "rvc" if c.get("has_rvc_model") else "edge",
            }
            for c in chars
        ]
    }


@app.post("/v1/audio/speech")
async def openai_audio_speech(req: OpenAISpeechRequest) -> Response:
    """Drop-in OpenAI-compatible TTS endpoint for AI agents, bots, and apps."""
    char = get_character(req.voice)
    voice = char["base_voice"] if char else req.voice
    rate = normalize_rate(req.speed)
    fmt = "wav" if req.response_format.lower() == "wav" else "mp3"
    media_type = "audio/wav" if fmt == "wav" else "audio/mpeg"

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        conv_wav = tmp_dir / "conv.wav"
        out_path = tmp_dir / f"speech.{fmt}"

        stage1_audio, _, _, _ = await synthesize_stage1_speech(
            text=req.input,
            tmp_dir=tmp_dir,
            provider=char.get("tts_provider", "edge") if char else "edge",
            edge_voice=voice,
            edge_rate=rate,
            edge_pitch=char.get("edge_pitch", "+0Hz") if char else "+0Hz",
            gemini_voice=char.get("gemini_voice", "Aoede") if char else "Aoede",
            local_voice=char.get("local_voice", "mms-ind") if char else "mms-ind",
            style_prompt=char.get("tts_style", "") if char else "",
        )

        if char:
            await apply_character_rvc_if_available(stage1_audio, conv_wav, char)
        else:
            decode_to_wav(stage1_audio, conv_wav, sample_rate=40000, mono=True)

        encode_output_audio(conv_wav, out_path, fmt=fmt, normalize=True)
        payload = out_path.read_bytes()

    return Response(content=payload, media_type=media_type)


# ---------------------------------------------------------------------------
# Static Media & Web Studio Frontend
# ---------------------------------------------------------------------------
app.mount("/media/outputs", StaticFiles(directory=str(OUTPUTS_DIR)), name="outputs")
app.mount("/media/characters", StaticFiles(directory=str(CHARACTERS_DIR)), name="characters")
app.mount("/static", StaticFiles(directory=str(WEB_DIR)), name="static")


@app.get("/")
async def serve_studio_index() -> FileResponse:
    index_file = WEB_DIR / "index.html"
    if not index_file.exists():
        raise HTTPException(status_code=500, detail="Studio UI files not found.")
    return FileResponse(str(index_file))
