"""Local 100% offline CPU/GPU TTS using Meta MMS VITS (Indonesian & English) via transformers."""

from __future__ import annotations

import gc
import importlib.util
import re
import threading
from pathlib import Path
from typing import Any

import numpy as np
import soundfile as sf

from ..config import ensure_directories, load_settings

LOCAL_VOICES: list[dict[str, str]] = [
    {
        "short_name": "mms-ind",
        "model_id": "facebook/mms-tts-ind",
        "language": "id",
        "label": "Indonesia (Meta MMS VITS · 100% Offline)",
    },
    {
        "short_name": "mms-eng",
        "model_id": "facebook/mms-tts-eng",
        "language": "en",
        "label": "English (Meta MMS VITS · 100% Offline)",
    },
]

_VOICE_MAP = {v["short_name"]: v for v in LOCAL_VOICES}
_LOCK = threading.Lock()
_CACHE: dict[str, tuple[Any, Any]] = {}
_IDLE_TIMER: threading.Timer | None = None


def is_local_tts_available() -> bool:
    return (
        importlib.util.find_spec("torch") is not None
        and importlib.util.find_spec("transformers") is not None
    )


def unload_local_tts_models() -> int:
    global _IDLE_TIMER
    with _LOCK:
        if _IDLE_TIMER is not None:
            _IDLE_TIMER.cancel()
            _IDLE_TIMER = None
        count = len(_CACHE)
        _CACHE.clear()
    if count:
        gc.collect()
    return count


def _schedule_idle_unload() -> None:
    global _IDLE_TIMER
    try:
        idle_sec = int(load_settings().get("rvc_idle_unload_seconds", 180))
    except Exception:
        idle_sec = 180
    if idle_sec <= 0:
        return
    with _LOCK:
        if _IDLE_TIMER is not None:
            _IDLE_TIMER.cancel()
        t = threading.Timer(float(idle_sec), unload_local_tts_models)
        t.daemon = True
        t.start()
        _IDLE_TIMER = t


def _load_vits(model_id: str, device: str):
    ensure_directories()
    key = f"{model_id}::{device}"
    with _LOCK:
        if key in _CACHE:
            return _CACHE[key]

    from transformers import AutoTokenizer, VitsModel

    tokenizer = AutoTokenizer.from_pretrained(model_id)
    model = VitsModel.from_pretrained(model_id)
    model.eval().to(device)
    with _LOCK:
        _CACHE[key] = (tokenizer, model)
    return tokenizer, model


def _rate_to_speaking_rate(rate: str | float | int | None) -> float:
    """Convert Edge-style rate ('+10%', '-20%', 1.1) into VITS speaking_rate multiplier."""
    if rate is None:
        return 1.0
    if isinstance(rate, (int, float)):
        return max(0.6, min(1.6, float(rate)))
    s = str(rate).strip()
    m = re.fullmatch(r"([+-]?\d+)%", s)
    if m:
        return max(0.6, min(1.6, 1.0 + int(m.group(1)) / 100.0))
    try:
        return max(0.6, min(1.6, float(s)))
    except ValueError:
        return 1.0


def _split_sentences(text: str) -> list[str]:
    parts = [p.strip() for p in re.split(r"(?<=[.!?\n])\s+", text.strip()) if p.strip()]
    return parts if parts else [text.strip()]


def synthesize_local_tts(
    text: str,
    voice: str,
    output_wav: Path,
    rate: str | float | None = "+0%",
) -> Path:
    """Generate 16 kHz offline WAV speech using Meta MMS VITS on CPU or CUDA."""
    if not is_local_tts_available():
        raise RuntimeError(
            "Local Offline TTS requires PyTorch & Transformers. Run INSTALL-LOCAL-RVC.bat first."
        )

    clean_text = text.strip()
    if not clean_text:
        raise ValueError("Script text cannot be empty.")

    import torch

    entry = _VOICE_MAP.get((voice or "mms-ind").strip().lower(), LOCAL_VOICES[0])
    device = "cuda" if torch.cuda.is_available() else "cpu"
    tokenizer, model = _load_vits(entry["model_id"], device)

    speaking_rate = _rate_to_speaking_rate(rate)
    if hasattr(model, "speaking_rate"):
        model.speaking_rate = speaking_rate

    sr = int(getattr(model.config, "sampling_rate", 16000))
    chunks: list[np.ndarray] = []
    pause = np.zeros(int(sr * 0.16), dtype=np.float32)

    torch.manual_seed(42)
    sentences = _split_sentences(clean_text)
    with torch.no_grad():
        for idx, sent in enumerate(sentences):
            # Clean unsupported symbols while keeping letters/spaces/basic punctuation
            sanitized = re.sub(r"[^0-9A-Za-zÀ-ÿ\s,.'?!-]", " ", sent)
            sanitized = re.sub(r"\s+", " ", sanitized).strip()
            if not sanitized:
                continue
            inputs = tokenizer(sanitized, return_tensors="pt").to(device)
            if inputs["input_ids"].shape[-1] == 0:
                continue
            wav = model(**inputs).waveform[0].detach().cpu().numpy().astype(np.float32)
            chunks.append(wav)
            if idx < len(sentences) - 1:
                chunks.append(pause)

    if not chunks:
        raise RuntimeError("Local MMS TTS received no speakable characters.")

    audio = np.concatenate(chunks)
    peak = float(np.max(np.abs(audio)))
    if peak > 1e-6:
        audio = audio * (0.89 / peak)

    output_wav.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(output_wav), audio, sr, subtype="PCM_16")
    _schedule_idle_unload()
    return output_wav
