"""RVC character voice conversion engine: Local CPU/CUDA (FCPE/YIN) + Remote Colab GPU Worker."""

from __future__ import annotations

import gc
import importlib.util
import json
import threading
from pathlib import Path
from typing import Any

import httpx
import numpy as np
import soundfile as sf

from ..config import CACHE_DIR, ensure_directories, load_settings
from .rvc_arch import build_rvc_synthesizer, estimate_f0_yin
from .studio_mixer import decode_to_wav

_CACHE_LOCK = threading.Lock()
_HUBERT_CACHE: dict[str, Any] = {"model": None, "name": None, "device": None}
_FCPE_CACHE: dict[str, Any] = {"model": None, "device": None}
_MODEL_CACHE: dict[str, tuple[Any, int, str, bool]] = {}
_IDLE_TIMER: threading.Timer | None = None
_REMOTE_CACHE_FILE = CACHE_DIR / "remote_worker_models.json"


def _load_remote_upload_cache() -> dict[str, list[float]]:
    try:
        if _REMOTE_CACHE_FILE.exists():
            data = json.loads(_REMOTE_CACHE_FILE.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                return data
    except Exception:
        pass
    return {}


def _save_remote_upload_cache(cache: dict[str, list[float]]) -> None:
    try:
        ensure_directories()
        _REMOTE_CACHE_FILE.write_text(json.dumps(cache, indent=2), encoding="utf-8")
    except Exception:
        pass


def unload_local_rvc_models() -> dict[str, Any]:
    """Release cached local RVC, ContentVec, and FCPE weights from RAM/VRAM."""
    global _IDLE_TIMER
    with _CACHE_LOCK:
        if _IDLE_TIMER is not None:
            _IDLE_TIMER.cancel()
            _IDLE_TIMER = None
        cleared = len(_MODEL_CACHE) + (1 if _HUBERT_CACHE["model"] is not None else 0) + (
            1 if _FCPE_CACHE["model"] is not None else 0
        )
        _MODEL_CACHE.clear()
        _HUBERT_CACHE["model"] = None
        _HUBERT_CACHE["name"] = None
        _HUBERT_CACHE["device"] = None
        _FCPE_CACHE["model"] = None
        _FCPE_CACHE["device"] = None

    gc.collect()
    try:
        import torch

        if torch.cuda.is_available():
            torch.cuda.empty_cache()
    except Exception:
        pass
    return {"unloaded_items": cleared}


def _schedule_idle_unload() -> None:
    """Reset the idle timer that frees local RVC RAM after N seconds of inactivity."""
    global _IDLE_TIMER
    try:
        idle_sec = int(load_settings().get("rvc_idle_unload_seconds", 180))
    except Exception:
        idle_sec = 180
    if idle_sec <= 0:
        return
    with _CACHE_LOCK:
        if _IDLE_TIMER is not None:
            _IDLE_TIMER.cancel()
        timer = threading.Timer(float(idle_sec), unload_local_rvc_models)
        timer.daemon = True
        timer.start()
        _IDLE_TIMER = timer


def get_rvc_runtime_status() -> dict[str, Any]:
    """Check whether local PyTorch/Transformers/FCPE RVC or remote Colab worker is ready."""
    settings = load_settings()
    has_torch = importlib.util.find_spec("torch") is not None
    has_transformers = importlib.util.find_spec("transformers") is not None
    has_faiss = importlib.util.find_spec("faiss") is not None
    has_fcpe = importlib.util.find_spec("torchfcpe") is not None
    cuda_available = False
    device = "cpu"

    if has_torch:
        try:
            import torch

            cuda_available = bool(torch.cuda.is_available())
            device = "cuda" if cuda_available else "cpu"
        except Exception:
            has_torch = False

    remote_url = (settings.get("remote_worker_url") or "").strip().rstrip("/")
    return {
        "local_ready": has_torch and has_transformers,
        "has_torch": has_torch,
        "has_transformers": has_transformers,
        "has_faiss": has_faiss,
        "has_fcpe": has_fcpe,
        "pitch_engine": "fcpe" if has_fcpe else "yin",
        "cuda_available": cuda_available,
        "device": device,
        "remote_configured": bool(remote_url),
        "remote_worker_url": remote_url,
        "rvc_mode": settings.get("rvc_mode", "auto"),
        "idle_unload_seconds": int(settings.get("rvc_idle_unload_seconds", 180)),
        "models_loaded_in_ram": len(_MODEL_CACHE) + (1 if _HUBERT_CACHE["model"] is not None else 0),
    }


def _load_contentvec(model_name: str, device: str):
    """Load ContentVec/HuBERT via HuggingFace transformers (zero fairseq dependency)."""
    ensure_directories()
    with _CACHE_LOCK:
        if (
            _HUBERT_CACHE["model"] is not None
            and _HUBERT_CACHE["name"] == model_name
            and _HUBERT_CACHE["device"] == device
        ):
            return _HUBERT_CACHE["model"]

    from transformers import HubertModel

    try:
        hubert = HubertModel.from_pretrained(model_name)
    except Exception:
        hubert = HubertModel.from_pretrained("facebook/hubert-base-ls960")
    hubert.eval().to(device)
    with _CACHE_LOCK:
        _HUBERT_CACHE["model"] = hubert
        _HUBERT_CACHE["name"] = model_name
        _HUBERT_CACHE["device"] = device
    return hubert


def _load_fcpe(device: str):
    """Load bundled TorchFCPE neural pitch estimator (MIT, ~40 MB, CPU & CUDA friendly)."""
    ensure_directories()
    with _CACHE_LOCK:
        if _FCPE_CACHE["model"] is not None and _FCPE_CACHE["device"] == device:
            return _FCPE_CACHE["model"]

    from torchfcpe import spawn_bundled_infer_model

    model = spawn_bundled_infer_model(device=device)
    with _CACHE_LOCK:
        _FCPE_CACHE["model"] = model
        _FCPE_CACHE["device"] = device
    return model


def _extract_f0(audio_16k: np.ndarray, device: str) -> tuple[np.ndarray, str]:
    """Extract smooth pitch curve with neural FCPE if installed, else pure-NumPy YIN fallback."""
    if importlib.util.find_spec("torchfcpe") is not None:
        try:
            import torch

            fcpe = _load_fcpe(device)
            target_len = (len(audio_16k) // 160) + 1
            audio_t = torch.from_numpy(audio_16k).float().unsqueeze(0).unsqueeze(-1).to(device)
            with torch.no_grad():
                f0_t = fcpe.infer(
                    audio_t,
                    sr=16000,
                    decoder_mode="local_argmax",
                    threshold=0.006,
                    f0_min=50,
                    f0_max=1100,
                    interp_uv=False,
                    output_interp_target_length=target_len,
                )
            f0 = f0_t.squeeze(0).squeeze(-1).detach().cpu().numpy().astype(np.float32)
            return f0, "fcpe"
        except Exception:
            pass

    return estimate_f0_yin(audio_16k, sr=16000, hop_length=160), "yin"


def _load_rvc_checkpoint(pth_path: Path, device: str):
    """Load an RVC `.pth` checkpoint, automatically reloading if the file mtime changed."""
    resolved = str(pth_path.resolve())
    mtime_ns = pth_path.stat().st_mtime_ns
    key = f"{resolved}::{device}::{mtime_ns}"
    with _CACHE_LOCK:
        if key in _MODEL_CACHE:
            return _MODEL_CACHE[key]

    import torch

    # Note: RVC .pth checkpoints store config lists alongside tensors.
    # Users should only import .pth checkpoints trained by themselves or trusted sources.
    ckpt = torch.load(resolved, map_location="cpu", weights_only=False)
    if not isinstance(ckpt, dict) or "weight" not in ckpt or "config" not in ckpt:
        raise ValueError("Invalid RVC checkpoint: missing 'weight' or 'config' keys.")

    loaded = build_rvc_synthesizer(ckpt, device=device)
    prefix = f"{resolved}::{device}::"
    with _CACHE_LOCK:
        for stale_key in [k for k in _MODEL_CACHE if k.startswith(prefix)]:
            _MODEL_CACHE.pop(stale_key, None)
        _MODEL_CACHE[key] = loaded
    return loaded


def convert_voice_local_rvc(
    input_audio_path: Path,
    output_wav_path: Path,
    pth_path: Path,
    index_path: Path | None = None,
    pitch_shift: int = 0,
    index_rate: float = 0.65,
    protect: float = 0.33,
    rms_mix_rate: float = 0.25,
) -> tuple[Path, dict[str, Any]]:
    """Run local CPU or CUDA RVC voice conversion on an input audio file."""
    status = get_rvc_runtime_status()
    if not status["local_ready"]:
        raise RuntimeError(
            "Local RVC runtime is not installed yet. Run INSTALL-LOCAL-RVC.bat or configure a free Colab Remote GPU Worker in Settings."
        )

    import torch
    import torch.nn.functional as F

    device = status["device"]
    settings = load_settings()

    # 1. Decode input to 16 kHz mono WAV for ContentVec + FCPE/YIN pitch extraction
    wav16_path = output_wav_path.with_suffix(".16k.wav")
    decode_to_wav(input_audio_path, wav16_path, sample_rate=16000, mono=True)
    try:
        audio_16k, _ = sf.read(str(wav16_path), dtype="float32")
    finally:
        wav16_path.unlink(missing_ok=True)

    if audio_16k.ndim > 1:
        audio_16k = np.mean(audio_16k, axis=1)

    # 2. Extract F0 (pitch) with neural FCPE (if installed) or YIN fallback + semitone shift
    f0_raw, f0_engine = _extract_f0(audio_16k, device)
    f0_shifted = f0_raw * (2.0 ** (float(pitch_shift) / 12.0))

    f0_min, f0_max = 50.0, 1100.0
    f0_mel_min = 1127.0 * np.log(1.0 + f0_min / 700.0)
    f0_mel_max = 1127.0 * np.log(1.0 + f0_max / 700.0)
    f0_mel = 1127.0 * np.log(1.0 + np.maximum(f0_shifted, 0.0) / 700.0)
    f0_mel[f0_mel > 0] = (f0_mel[f0_mel > 0] - f0_mel_min) * 254.0 / (f0_mel_max - f0_mel_min) + 1.0
    f0_mel[f0_mel <= 1.0] = 1.0
    f0_mel[f0_mel > 255.0] = 255.0
    f0_coarse = np.rint(f0_mel).astype(np.int64)
    f0_coarse[f0_shifted <= 0.0] = 0

    # 3. Load synthesizer & ContentVec feature extractor
    net_g, target_sr, version, has_f0 = _load_rvc_checkpoint(pth_path, device)
    hubert = _load_contentvec(settings.get("contentvec_model", "lengyue233/content-vec-best"), device)

    with torch.no_grad():
        wav_tensor = torch.from_numpy(audio_16k).float().unsqueeze(0).to(device)
        out = hubert(wav_tensor, output_hidden_states=True)
        # RVC v2 uses final layer (768-dim); v1 uses layer 9 projected/truncated to 256-dim
        if version == "v2":
            feats = out.last_hidden_state
        else:
            feats = out.hidden_states[9][:, :, :256]

        # Optional FAISS feature retrieval (.index)
        if index_path and index_path.exists() and index_rate > 0 and status["has_faiss"]:
            try:
                import faiss

                index = faiss.read_index(str(index_path))
                npy = feats[0].cpu().numpy().astype("float32")
                if npy.shape[1] == index.d:
                    k = min(8, index.ntotal)
                    if k > 0:
                        scores, ix = index.search(npy, k=k)
                        weights = 1.0 / np.maximum(scores, 1e-6)
                        weights /= np.sum(weights, axis=1, keepdims=True)
                        reconstructed = np.sum(
                            np.stack([np.array([index.reconstruct(int(j)) for j in row]) for row in ix])
                            * weights[:, :, None],
                            axis=1,
                        )
                        blended = (1.0 - index_rate) * npy + index_rate * reconstructed
                        if protect < 0.5:
                            # Protect unvoiced consonants
                            unvoiced = (f0_shifted[: len(npy)] <= 0.0)[:, None]
                            blended = np.where(unvoiced, npy * (1.0 - protect) + blended * protect, blended)
                        feats = torch.from_numpy(blended).unsqueeze(0).to(device)
            except Exception:
                pass

        # Upsample 50Hz HuBERT features -> 100Hz to align with 10ms F0 hop
        feats = F.interpolate(feats.permute(0, 2, 1), scale_factor=2.0, mode="nearest").permute(0, 2, 1)
        p_len = min(feats.shape[1], len(f0_coarse))
        feats = feats[:, :p_len, :]
        pitch_t = torch.from_numpy(f0_coarse[:p_len]).unsqueeze(0).long().to(device) if has_f0 else None
        pitchf_t = torch.from_numpy(f0_shifted[:p_len]).unsqueeze(0).float().to(device)
        p_len_t = torch.tensor([p_len], dtype=torch.long, device=device)
        sid_t = torch.tensor([0], dtype=torch.long, device=device)

        audio_out = net_g.infer(feats, p_len_t, pitch_t, pitchf_t, sid_t)[0, 0].cpu().numpy()

    # 4. Gentle peak ceiling if requested
    if rms_mix_rate < 1.0 and audio_out.size > 0:
        peak = float(np.max(np.abs(audio_out)))
        if peak > 1e-6:
            audio_out = audio_out / max(peak, 1.0)

    output_wav_path.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(output_wav_path), audio_out.astype(np.float32), target_sr, subtype="PCM_16")

    # Arm automatic RAM release timer after idle period
    _schedule_idle_unload()

    return output_wav_path, {
        "backend": f"local-rvc-{device}",
        "f0_engine": f0_engine,
        "version": version,
        "sample_rate": target_sr,
        "pitch_shift": pitch_shift,
    }


async def convert_voice_remote_worker(
    input_audio_path: Path,
    output_wav_path: Path,
    character_id: str,
    pth_path: Path | None,
    index_path: Path | None,
    pitch_shift: int = 0,
    index_rate: float = 0.65,
    protect: float = 0.33,
) -> tuple[Path, dict[str, Any]]:
    """Relay voice conversion to user's free Google Colab T4 GPU Worker.

    Smart caching avoids re-uploading 50-150 MB `.pth`/`.index` files on every
    utterance: tries lightweight audio-only first when the worker already has
    the same model version, and automatically uploads once on a cache miss
    (HTTP 400 'Missing model.pth') or when local `.pth`/`.index` changed.
    """
    settings = load_settings()
    base_url = (settings.get("remote_worker_url") or "").strip().rstrip("/")
    if not base_url:
        raise RuntimeError("Remote Colab Worker URL is not configured in Settings.")

    headers = {}
    token = (settings.get("remote_worker_token") or "").strip()
    if token:
        headers["Authorization"] = f"Bearer {token}"

    pth_mtime = pth_path.stat().st_mtime if (pth_path and pth_path.exists()) else 0.0
    idx_mtime = index_path.stat().st_mtime if (index_path and index_path.exists()) else 0.0
    sig = [pth_mtime, idx_mtime]
    cache_key = f"{base_url}::{character_id}"
    upload_cache = _load_remote_upload_cache()
    local_changed = cache_key in upload_cache and upload_cache[cache_key] != sig

    audio_bytes = input_audio_path.read_bytes()
    data = {
        "character_id": character_id,
        "pitch_shift": str(pitch_shift),
        "index_rate": str(index_rate),
        "protect": str(protect),
    }

    async def _post(include_models: bool) -> httpx.Response:
        files: dict[str, Any] = {
            "audio": (input_audio_path.name, audio_bytes, "audio/mpeg"),
        }
        if include_models:
            if pth_path and pth_path.exists():
                files["model_pth"] = (pth_path.name, pth_path.read_bytes(), "application/octet-stream")
            if index_path and index_path.exists() and index_rate > 0:
                files["model_index"] = (index_path.name, index_path.read_bytes(), "application/octet-stream")
        async with httpx.AsyncClient(timeout=240.0) as client:
            return await client.post(f"{base_url}/convert", data=data, files=files, headers=headers)

    uploaded_now = False
    if not local_changed:
        resp = await _post(include_models=False)
        if resp.status_code == 400 and "missing model.pth" in resp.text.lower():
            resp = await _post(include_models=True)
            uploaded_now = True
    else:
        resp = await _post(include_models=True)
        uploaded_now = True

    if resp.status_code != 200:
        raise RuntimeError(f"Colab Worker error ({resp.status_code}): {resp.text[:240]}")

    upload_cache[cache_key] = sig
    _save_remote_upload_cache(upload_cache)

    output_wav_path.parent.mkdir(parents=True, exist_ok=True)
    output_wav_path.write_bytes(resp.content)

    return output_wav_path, {
        "backend": "remote-colab-gpu",
        "pitch_shift": pitch_shift,
        "model_uploaded": uploaded_now,
    }


async def apply_character_rvc_if_available(
    base_audio_path: Path,
    output_wav_path: Path,
    character: dict[str, Any],
    pitch_shift: int | None = None,
    index_rate: float | None = None,
    protect: float | None = None,
    force_engine: str | None = None,
) -> tuple[Path, str, str | None]:
    """
    Attempt RVC conversion when character has a `.pth` model and engine is enabled.
    Returns: (result_wav_path, engine_used, notice_or_none).
    """
    settings = load_settings()
    mode = (force_engine or settings.get("rvc_mode", "auto")).lower()
    pth_str = character.get("pth_path") or ""
    pth = Path(pth_str) if pth_str else None
    idx_str = character.get("index_path") or ""
    idx = Path(idx_str) if idx_str else None

    if mode == "off" or (force_engine is None and character.get("engine") == "edge") or not pth or not pth.exists():
        decode_to_wav(base_audio_path, output_wav_path, sample_rate=40000, mono=True)
        return output_wav_path, "edge-tts", None

    p_shift = int(character.get("rvc_pitch", 0) if pitch_shift is None else pitch_shift)
    i_rate = float(character.get("index_rate", 0.65) if index_rate is None else index_rate)
    prot = float(character.get("protect", 0.33) if protect is None else protect)

    status = get_rvc_runtime_status()

    if mode == "remote" or (mode == "auto" and status["remote_configured"]):
        try:
            out, meta = await convert_voice_remote_worker(
                base_audio_path, output_wav_path, character["id"], pth, idx, p_shift, i_rate, prot
            )
            return out, meta["backend"], None
        except Exception as exc:
            if mode == "remote":
                raise
            notice = f"Colab GPU worker unreachable ({exc}); fell back."
    else:
        notice = None

    if status["local_ready"]:
        out, meta = convert_voice_local_rvc(
            base_audio_path, output_wav_path, pth, idx, p_shift, i_rate, prot
        )
        return out, f"{meta['backend']}-{meta['f0_engine']}", notice

    decode_to_wav(base_audio_path, output_wav_path, sample_rate=40000, mono=True)
    return (
        output_wav_path,
        "edge-tts-fallback",
        "Model .pth terdeteksi, tapi Local RVC belum terpasang & Colab Worker belum diisi. Jalankan INSTALL-LOCAL-RVC.bat atau isi Colab Worker URL di tab Panduan & API.",
    )
