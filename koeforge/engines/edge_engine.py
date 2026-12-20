"""Edge-TTS engine with ID/JP/EN presets, dynamic voice catalog, and word-level timing."""

from __future__ import annotations

import asyncio
import re
from pathlib import Path
from typing import Any

import edge_tts

CURATED_VOICES: list[dict[str, str]] = [
    # Indonesian
    {"short_name": "id-ID-GadisNeural", "locale": "id-ID", "language": "id", "gender": "Female", "label": "Gadis (Indonesia · Female)"},
    {"short_name": "id-ID-ArdiNeural", "locale": "id-ID", "language": "id", "gender": "Male", "label": "Ardi (Indonesia · Male)"},
    # Japanese
    {"short_name": "ja-JP-NanamiNeural", "locale": "ja-JP", "language": "ja", "gender": "Female", "label": "Nanami (日本語 · Female)"},
    {"short_name": "ja-JP-KeitaNeural", "locale": "ja-JP", "language": "ja", "gender": "Male", "label": "Keita (日本語 · Male)"},
    # English
    {"short_name": "en-US-AvaNeural", "locale": "en-US", "language": "en", "gender": "Female", "label": "Ava (English US · Female)"},
    {"short_name": "en-US-AriaNeural", "locale": "en-US", "language": "en", "gender": "Female", "label": "Aria (English US · Female)"},
    {"short_name": "en-US-AndrewNeural", "locale": "en-US", "language": "en", "gender": "Male", "label": "Andrew (English US · Male)"},
    {"short_name": "en-US-GuyNeural", "locale": "en-US", "language": "en", "gender": "Male", "label": "Guy (English US · Male)"},
    {"short_name": "en-GB-SoniaNeural", "locale": "en-GB", "language": "en", "gender": "Female", "label": "Sonia (English UK · Female)"},
    {"short_name": "en-GB-RyanNeural", "locale": "en-GB", "language": "en", "gender": "Male", "label": "Ryan (English UK · Male)"},
]

_VOICE_CACHE: list[dict[str, str]] | None = None
_CACHE_LOCK = asyncio.Lock()


def normalize_rate(rate: str | float | int | None) -> str:
    """Normalize rate input (e.g. 1.0, '+10%', '-15%') into Edge-TTS format."""
    if rate is None:
        return "+0%"
    if isinstance(rate, (int, float)):
        pct = int(round((float(rate) - 1.0) * 100))
        pct = max(-50, min(100, pct))
        return f"{pct:+d}%"
    cleaned = str(rate).strip()
    if re.fullmatch(r"[+-]?\d+%", cleaned):
        val = int(cleaned[:-1])
        val = max(-50, min(100, val))
        return f"{val:+d}%"
    try:
        val = float(cleaned)
        pct = max(-50, min(100, int(round((val - 1.0) * 100))))
        return f"{pct:+d}%"
    except ValueError:
        return "+0%"


def normalize_pitch(pitch: str | int | None) -> str:
    """Normalize pitch input (e.g. '+4Hz', '-6Hz', 0) into Edge-TTS format."""
    if pitch is None:
        return "+0Hz"
    if isinstance(pitch, (int, float)):
        val = max(-50, min(50, int(round(pitch))))
        return f"{val:+d}Hz"
    cleaned = str(pitch).strip()
    m = re.fullmatch(r"([+-]?\d+)\s*hz", cleaned, flags=re.IGNORECASE)
    if m:
        val = max(-50, min(50, int(m.group(1))))
        return f"{val:+d}Hz"
    try:
        val = max(-50, min(50, int(round(float(cleaned)))))
        return f"{val:+d}Hz"
    except ValueError:
        return "+0Hz"


async def list_edge_voices(language_filter: str | None = None) -> list[dict[str, str]]:
    """Fetch and cache Edge-TTS voices, prioritizing ID / JP / EN."""
    global _VOICE_CACHE
    async with _CACHE_LOCK:
        if _VOICE_CACHE is None:
            try:
                raw_voices = await edge_tts.list_voices()
                parsed: list[dict[str, str]] = []
                for v in raw_voices:
                    locale = v.get("Locale", "")
                    lang = locale.split("-")[0].lower() if locale else "other"
                    short = v.get("ShortName", "")
                    friendly = short.split("-")[-1].replace("Neural", "") if short else short
                    gender = v.get("Gender", "")
                    parsed.append(
                        {
                            "short_name": short,
                            "locale": locale,
                            "language": lang,
                            "gender": gender,
                            "label": f"{friendly} ({locale} · {gender})",
                        }
                    )
                # Put Indonesian, Japanese, and English first
                priority = {"id": 0, "ja": 1, "en": 2}
                parsed.sort(key=lambda x: (priority.get(x["language"], 9), x["locale"], x["short_name"]))
                _VOICE_CACHE = parsed if parsed else list(CURATED_VOICES)
            except Exception:
                _VOICE_CACHE = list(CURATED_VOICES)

    voices = list(_VOICE_CACHE)
    if language_filter and language_filter.lower() not in ("all", "*"):
        lf = language_filter.lower()
        voices = [v for v in voices if v["language"] == lf or v["locale"].lower().startswith(lf)]
    return voices


async def synthesize_edge_tts(
    text: str,
    voice: str,
    output_mp3: Path,
    rate: str | float = "+0%",
    pitch: str | int = "+0Hz",
) -> list[dict[str, Any]]:
    """Generate MP3 speech via Edge-TTS and return word/sentence timing cues."""
    clean_text = text.strip()
    if not clean_text:
        raise ValueError("Script text cannot be empty.")

    norm_rate = normalize_rate(rate)
    norm_pitch = normalize_pitch(pitch)
    output_mp3.parent.mkdir(parents=True, exist_ok=True)

    communicate = edge_tts.Communicate(
        text=clean_text,
        voice=voice,
        rate=norm_rate,
        pitch=norm_pitch,
    )

    cues: list[dict[str, Any]] = []
    audio_bytes = bytearray()

    async for chunk in communicate.stream():
        chunk_type = chunk.get("type")
        if chunk_type == "audio":
            audio_bytes.extend(chunk["data"])
        elif chunk_type in ("WordBoundary", "SentenceBoundary"):
            offset_sec = chunk.get("offset", 0) / 10_000_000.0
            dur_sec = chunk.get("duration", 0) / 10_000_000.0
            token = chunk.get("text", "").strip()
            if token:
                cues.append(
                    {
                        "type": chunk_type,
                        "start": offset_sec,
                        "end": offset_sec + max(dur_sec, 0.08),
                        "text": token,
                    }
                )

    if not audio_bytes:
        raise RuntimeError(f"Edge-TTS returned empty audio for voice '{voice}'.")

    output_mp3.write_bytes(bytes(audio_bytes))
    return cues
