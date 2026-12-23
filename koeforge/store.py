"""Character Bank and Take History persistence for KoeForge."""

from __future__ import annotations

import json
import re
import shutil
import uuid
import zipfile
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from .config import (
    CHARACTERS_DIR,
    CHARACTERS_FILE,
    OUTPUTS_DIR,
    TAKES_FILE,
    ensure_directories,
    load_settings,
)

STARTER_CHARACTERS: list[dict[str, Any]] = [
    {
        "id": "sora-id",
        "name": "Sora",
        "tagline": "Narator & Karakter Santai (Indonesia)",
        "language": "id",
        "base_voice": "id-ID-GadisNeural",
        "accent_color": "#E5A23C",
        "avatar_url": "",
        "engine": "edge",
        "pth_path": "",
        "index_path": "",
        "rate": "+0%",
        "edge_pitch": "+0Hz",
        "rvc_pitch": 0,
        "index_rate": 0.65,
        "protect": 0.33,
        "rms_mix_rate": 0.25,
        "f0_method": "yin",
        "notes": "Siap langsung dipakai untuk VO konten, dialog game, atau dipasangkan dengan model .pth hasil latihan Colab.",
        "created_at": "2026-01-01T00:00:00Z",
    },
    {
        "id": "akane-jp",
        "name": "Akane",
        "tagline": "Anime Heroine Tone (日本語)",
        "language": "ja",
        "base_voice": "ja-JP-NanamiNeural",
        "accent_color": "#E06C75",
        "avatar_url": "",
        "engine": "edge",
        "pth_path": "",
        "index_path": "",
        "rate": "+2%",
        "edge_pitch": "+4Hz",
        "rvc_pitch": 0,
        "index_rate": 0.7,
        "protect": 0.33,
        "rms_mix_rate": 0.25,
        "f0_method": "yin",
        "notes": "Cocok untuk dialog anime/gacha Jepang. Import file .pth karakter anime dari Colab untuk voice conversion.",
        "created_at": "2026-01-01T00:00:00Z",
    },
    {
        "id": "ren-id",
        "name": "Ren",
        "tagline": "Host & Storyteller Pria (Indonesia)",
        "language": "id",
        "base_voice": "id-ID-ArdiNeural",
        "accent_color": "#46B88D",
        "avatar_url": "",
        "engine": "edge",
        "pth_path": "",
        "index_path": "",
        "rate": "+0%",
        "edge_pitch": "-2Hz",
        "rvc_pitch": 0,
        "index_rate": 0.65,
        "protect": 0.33,
        "rms_mix_rate": 0.25,
        "f0_method": "yin",
        "notes": "Suara pria tegas dan bersih untuk cerita pendek, trailer game, atau narasi tutorial.",
        "created_at": "2026-01-01T00:00:00Z",
    },
    {
        "id": "lyra-en",
        "name": "Lyra",
        "tagline": "Cinematic Guide & AI Companion (English)",
        "language": "en",
        "base_voice": "en-US-AvaNeural",
        "accent_color": "#61AFEF",
        "avatar_url": "",
        "engine": "edge",
        "pth_path": "",
        "index_path": "",
        "rate": "+0%",
        "edge_pitch": "+0Hz",
        "rvc_pitch": 0,
        "index_rate": 0.65,
        "protect": 0.33,
        "rms_mix_rate": 0.25,
        "f0_method": "yin",
        "notes": "Natural English voice for global videos, Roblox narration, or OpenAI-compatible AI agents.",
        "created_at": "2026-01-01T00:00:00Z",
    },
]


def slugify(text: str) -> str:
    cleaned = re.sub(r"[^a-zA-Z0-9]+", "-", text.strip().lower()).strip("-")
    return cleaned[:40] or f"char-{uuid.uuid4().hex[:6]}"


def now_iso() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _load_json(path: Path, default: Any) -> Any:
    ensure_directories()
    if not path.exists():
        return default
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return default


def _save_json(path: Path, payload: Any) -> None:
    ensure_directories()
    path.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")


def list_characters() -> list[dict[str, Any]]:
    ensure_directories()
    if not CHARACTERS_FILE.exists():
        _save_json(CHARACTERS_FILE, STARTER_CHARACTERS)
        return [dict(c) for c in STARTER_CHARACTERS]
    data = _load_json(CHARACTERS_FILE, [])
    if not isinstance(data, list) or not data:
        _save_json(CHARACTERS_FILE, STARTER_CHARACTERS)
        return [dict(c) for c in STARTER_CHARACTERS]
    enriched = []
    for item in data:
        c = dict(item)
        c.setdefault("tts_provider", "edge")
        c.setdefault("gemini_voice", "Aoede")
        c.setdefault("local_voice", "mms-ind")
        c.setdefault("tts_style", "")
        c["has_rvc_model"] = bool(c.get("pth_path") and Path(c["pth_path"]).exists())
        c["has_index"] = bool(c.get("index_path") and Path(c["index_path"]).exists())
        enriched.append(c)
    return enriched


def get_character(char_id: str) -> dict[str, Any] | None:
    needle = char_id.strip().lower()
    for char in list_characters():
        if char["id"].lower() == needle or char["name"].lower() == needle:
            return char
    return None


def upsert_character(payload: dict[str, Any], char_id: str | None = None) -> dict[str, Any]:
    chars = _load_json(CHARACTERS_FILE, [dict(c) for c in STARTER_CHARACTERS])
    if not isinstance(chars, list):
        chars = []

    target_id = char_id or payload.get("id")
    existing_idx = next((i for i, c in enumerate(chars) if c["id"] == target_id), None)

    if existing_idx is not None:
        record = dict(chars[existing_idx])
        record.update({k: v for k, v in payload.items() if v is not None})
        chars[existing_idx] = record
    else:
        base_id = slugify(payload.get("name", "character"))
        unique_id = base_id
        existing_ids = {c["id"] for c in chars}
        counter = 2
        while unique_id in existing_ids:
            unique_id = f"{base_id}-{counter}"
            counter += 1
        record = {
            "id": unique_id,
            "name": payload.get("name", "New Character").strip() or "New Character",
            "tagline": payload.get("tagline", "Custom Character Voice"),
            "language": payload.get("language", "id"),
            "tts_provider": payload.get("tts_provider", "edge"),
            "base_voice": payload.get("base_voice", "id-ID-GadisNeural"),
            "gemini_voice": payload.get("gemini_voice", "Aoede"),
            "local_voice": payload.get("local_voice", "mms-ind"),
            "tts_style": payload.get("tts_style", ""),
            "accent_color": payload.get("accent_color", "#E5A23C"),
            "avatar_url": payload.get("avatar_url", ""),
            "engine": payload.get("engine", "edge"),
            "pth_path": payload.get("pth_path", ""),
            "index_path": payload.get("index_path", ""),
            "rate": payload.get("rate", "+0%"),
            "edge_pitch": payload.get("edge_pitch", "+0Hz"),
            "rvc_pitch": int(payload.get("rvc_pitch", 0)),
            "index_rate": float(payload.get("index_rate", 0.65)),
            "protect": float(payload.get("protect", 0.33)),
            "rms_mix_rate": float(payload.get("rms_mix_rate", 0.25)),
            "f0_method": payload.get("f0_method", "yin"),
            "notes": payload.get("notes", ""),
            "created_at": now_iso(),
        }
        chars.insert(0, record)

    _save_json(CHARACTERS_FILE, chars)
    record["has_rvc_model"] = bool(record.get("pth_path") and Path(record["pth_path"]).exists())
    record["has_index"] = bool(record.get("index_path") and Path(record["index_path"]).exists())
    return record


def delete_character(char_id: str) -> bool:
    chars = _load_json(CHARACTERS_FILE, [])
    remaining = [c for c in chars if c["id"] != char_id]
    if len(remaining) == len(chars):
        return False
    _save_json(CHARACTERS_FILE, remaining)
    char_dir = CHARACTERS_DIR / char_id
    if char_dir.exists() and char_dir.is_dir():
        shutil.rmtree(char_dir, ignore_errors=True)
    return True


def character_dir(char_id: str) -> Path:
    safe_id = slugify(char_id)
    path = CHARACTERS_DIR / safe_id
    path.mkdir(parents=True, exist_ok=True)
    return path


def import_character_zip(zip_path: Path, name_override: str | None = None) -> dict[str, Any]:
    """Safely extract a .koeforge.zip or standard RVC zip containing .pth / .index / character.json."""
    ensure_directories()
    meta: dict[str, Any] = {}
    extracted_pth: Path | None = None
    extracted_index: Path | None = None
    extracted_avatar: str = ""

    with zipfile.ZipFile(zip_path, "r") as zf:
        # Guard against zip-slip path traversal
        members = zf.infolist()
        for m in members:
            if m.is_dir():
                continue
            filename = Path(m.filename).name
            if filename.lower() == "character.json":
                try:
                    meta = json.loads(zf.read(m).decode("utf-8"))
                except Exception:
                    meta = {}

        char_name = (name_override or meta.get("name") or zip_path.stem.replace(".koeforge", "")).strip()
        created = upsert_character(
            {
                "name": char_name,
                "tagline": meta.get("tagline", "Trained RVC Character (Colab)"),
                "language": meta.get("language", "id"),
                "base_voice": meta.get("base_voice", "id-ID-GadisNeural"),
                "accent_color": meta.get("accent_color", "#E5A23C"),
                "engine": "rvc",
                "rvc_pitch": int(meta.get("rvc_pitch", 0)),
                "index_rate": float(meta.get("index_rate", 0.7)),
                "protect": float(meta.get("protect", 0.33)),
                "notes": meta.get("notes", "Imported from Colab bundle."),
            }
        )
        dest_dir = character_dir(created["id"])

        for m in members:
            if m.is_dir():
                continue
            fname = Path(m.filename).name
            lower = fname.lower()
            if lower.endswith(".pth") and extracted_pth is None:
                target = dest_dir / "model.pth"
                target.write_bytes(zf.read(m))
                extracted_pth = target
            elif lower.endswith(".index") and extracted_index is None:
                target = dest_dir / "model.index"
                target.write_bytes(zf.read(m))
                extracted_index = target
            elif lower.endswith((".png", ".jpg", ".jpeg", ".webp")) and not extracted_avatar:
                ext = Path(lower).suffix
                target = dest_dir / f"avatar{ext}"
                target.write_bytes(zf.read(m))
                extracted_avatar = f"/media/characters/{created['id']}/avatar{ext}"

    return upsert_character(
        {
            "pth_path": str(extracted_pth) if extracted_pth else "",
            "index_path": str(extracted_index) if extracted_index else "",
            "avatar_url": extracted_avatar,
            "engine": "rvc" if extracted_pth else "edge",
        },
        char_id=created["id"],
    )


def list_takes() -> list[dict[str, Any]]:
    data = _load_json(TAKES_FILE, [])
    if not isinstance(data, list):
        return []
    valid = []
    for item in data:
        audio_file = OUTPUTS_DIR / item.get("filename", "")
        if audio_file.exists():
            valid.append(item)
    return valid


def record_take(take: dict[str, Any]) -> dict[str, Any]:
    takes = list_takes()
    takes.insert(0, take)
    max_items = int(load_settings().get("max_takes_history", 40))
    overflow = takes[max_items:]
    takes = takes[:max_items]
    for old in overflow:
        for key in ("filename", "srt_filename"):
            fname = old.get(key)
            if fname:
                f = OUTPUTS_DIR / fname
                if f.exists():
                    f.unlink(missing_ok=True)
    _save_json(TAKES_FILE, takes)
    return take


def delete_take(take_id: str) -> bool:
    takes = list_takes()
    target = next((t for t in takes if t["id"] == take_id), None)
    if not target:
        return False
    remaining = [t for t in takes if t["id"] != take_id]
    for key in ("filename", "srt_filename"):
        fname = target.get(key)
        if fname:
            (OUTPUTS_DIR / fname).unlink(missing_ok=True)
    _save_json(TAKES_FILE, remaining)
    return True
