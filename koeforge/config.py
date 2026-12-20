"""Configuration, directory layout, and persistent settings for KoeForge."""

from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
WEB_DIR = ROOT_DIR / "web"
DATA_DIR = ROOT_DIR / "data"
CHARACTERS_DIR = DATA_DIR / "characters"
OUTPUTS_DIR = DATA_DIR / "outputs"
MODELS_DIR = DATA_DIR / "models"
CACHE_DIR = ROOT_DIR / ".cache"
HF_CACHE_DIR = CACHE_DIR / "hf"
TORCH_CACHE_DIR = CACHE_DIR / "torch"

SETTINGS_FILE = DATA_DIR / "settings.json"
CHARACTERS_FILE = DATA_DIR / "characters.json"
TAKES_FILE = DATA_DIR / "takes.json"

DEFAULT_SETTINGS: dict[str, Any] = {
    "default_output_format": "wav",
    "normalize_audio": True,
    "rvc_mode": "auto",  # auto | local | remote | off
    "remote_worker_url": "",
    "remote_worker_token": "",
    "contentvec_model": "lengyue233/content-vec-best",
    "max_takes_history": 40,
}


def ensure_directories() -> None:
    """Create all local directories and pin ML caches inside the project folder."""
    for directory in (
        DATA_DIR,
        CHARACTERS_DIR,
        OUTPUTS_DIR,
        MODELS_DIR,
        CACHE_DIR,
        HF_CACHE_DIR,
        TORCH_CACHE_DIR,
    ):
        directory.mkdir(parents=True, exist_ok=True)

    # Keep HuggingFace and Torch caches inside project root (protects OS drive C:).
    os.environ.setdefault("HF_HOME", str(HF_CACHE_DIR))
    os.environ.setdefault("HUGGINGFACE_HUB_CACHE", str(HF_CACHE_DIR))
    os.environ.setdefault("TORCH_HOME", str(TORCH_CACHE_DIR))


def load_settings() -> dict[str, Any]:
    ensure_directories()
    if not SETTINGS_FILE.exists():
        save_settings(DEFAULT_SETTINGS)
        return dict(DEFAULT_SETTINGS)
    try:
        loaded = json.loads(SETTINGS_FILE.read_text(encoding="utf-8"))
        merged = dict(DEFAULT_SETTINGS)
        if isinstance(loaded, dict):
            merged.update(loaded)
        return merged
    except Exception:
        return dict(DEFAULT_SETTINGS)


def save_settings(new_settings: dict[str, Any]) -> dict[str, Any]:
    ensure_directories()
    merged = dict(DEFAULT_SETTINGS)
    merged.update(new_settings)
    SETTINGS_FILE.write_text(
        json.dumps(merged, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    return merged
