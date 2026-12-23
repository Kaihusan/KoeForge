"""Google Gemini TTS (AI Studio free tier) + Pronunciation Dictionary + Edge fallback."""

from __future__ import annotations

import base64
import re
import wave
from pathlib import Path
from typing import Any

import httpx

from ..config import load_settings
from .edge_engine import synthesize_edge_tts
from .local_tts_engine import is_local_tts_available, synthesize_local_tts

GEMINI_VOICES: list[dict[str, str]] = [
    {"short_name": "Aoede", "gender": "Female", "label": "Aoede (Warm & Natural · Female)"},
    {"short_name": "Leda", "gender": "Female", "label": "Leda (Youthful & Lively · Female)"},
    {"short_name": "Kore", "gender": "Female", "label": "Kore (Clear & Firm · Female)"},
    {"short_name": "Zephyr", "gender": "Female", "label": "Zephyr (Bright & Cheerful · Female)"},
    {"short_name": "Callirrhoe", "gender": "Female", "label": "Callirrhoe (Relaxed & Soft · Female)"},
    {"short_name": "Autonoe", "gender": "Female", "label": "Autonoe (Crisp & Expressive · Female)"},
    {"short_name": "Puck", "gender": "Male", "label": "Puck (Upbeat & Friendly · Male)"},
    {"short_name": "Charon", "gender": "Male", "label": "Charon (Calm & Informative · Male)"},
    {"short_name": "Fenrir", "gender": "Male", "label": "Fenrir (Energetic · Male)"},
    {"short_name": "Orus", "gender": "Male", "label": "Orus (Deep & Firm · Male)"},
]


def apply_pronunciation_dict(text: str, pron_dict: dict[str, str] | None) -> str:
    """Replace custom terms (e.g. KoeForge -> Koeforj) case-insensitively on word boundaries."""
    if not text or not pron_dict:
        return text
    cleaned_items = [
        (str(k).strip(), str(v).strip())
        for k, v in pron_dict.items()
        if str(k).strip() and str(v).strip()
    ]
    if not cleaned_items:
        return text

    # Longest terms first so multi-word phrases win over substrings
    cleaned_items.sort(key=lambda kv: len(kv[0]), reverse=True)
    result = text
    for src, dst in cleaned_items:
        pattern = re.compile(rf"(?<!\w){re.escape(src)}(?!\w)", flags=re.IGNORECASE)
        result = pattern.sub(dst, result)
    return result


def _restore_cues_display_text(cues: list[dict[str, Any]], pron_dict: dict[str, str] | None) -> list[dict[str, Any]]:
    """Restore original display spelling (e.g. Koeforj -> KoeForge) in SRT timing cues."""
    if not cues or not pron_dict:
        return cues
    reverse_map = {str(v).strip(): str(k).strip() for k, v in pron_dict.items() if str(k).strip() and str(v).strip()}
    if not reverse_map:
        return cues
    restored = []
    for cue in cues:
        item = dict(cue)
        item["text"] = apply_pronunciation_dict(item.get("text", ""), reverse_map)
        restored.append(item)
    return restored


def _parse_pcm_sample_rate(mime_type: str | None) -> int:
    if not mime_type:
        return 24000
    m = re.search(r"rate=(\d+)", mime_type)
    return int(m.group(1)) if m else 24000


def _write_pcm_wav(pcm_bytes: bytes, output_wav: Path, sample_rate: int = 24000) -> Path:
    output_wav.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(output_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)  # 16-bit signed linear PCM
        wf.setframerate(sample_rate)
        wf.writeframes(pcm_bytes)
    return output_wav


async def synthesize_gemini_tts(
    text: str,
    voice: str,
    output_wav: Path,
    api_key: str,
    model: str = "gemini-2.5-flash-preview-tts",
    style_prompt: str = "",
) -> Path:
    """Synthesize expressive multilingual speech via Google Gemini TTS REST API."""
    clean_text = text.strip()
    if not clean_text:
        raise ValueError("Script text cannot be empty.")
    if not api_key.strip():
        raise ValueError("Gemini API key is empty.")

    prompt_text = f"{style_prompt.strip()}:\n{clean_text}" if style_prompt and style_prompt.strip() else clean_text
    model_id = (model or "gemini-2.5-flash-preview-tts").strip()
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_id}:generateContent"

    payload = {
        "contents": [{"parts": [{"text": prompt_text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": (voice or "Aoede").strip(),
                    }
                }
            },
        },
    }

    async with httpx.AsyncClient(timeout=60.0) as client:
        resp = await client.post(
            url,
            json=payload,
            headers={
                "Content-Type": "application/json",
                "x-goog-api-key": api_key.strip(),
            },
        )

    if resp.status_code != 200:
        detail = resp.text[:220]
        raise RuntimeError(f"Gemini TTS HTTP {resp.status_code}: {detail}")

    body = resp.json()
    candidates = body.get("candidates") or []
    parts = (candidates[0].get("content") or {}).get("parts") or [] if candidates else []
    inline = next((p.get("inlineData") for p in parts if isinstance(p, dict) and p.get("inlineData")), None)
    if not inline or not inline.get("data"):
        raise RuntimeError("Gemini TTS response contained no audio inlineData.")

    pcm_bytes = base64.b64decode(inline["data"])
    sr = _parse_pcm_sample_rate(inline.get("mimeType"))
    return _write_pcm_wav(pcm_bytes, output_wav, sample_rate=sr)


async def synthesize_stage1_speech(
    text: str,
    tmp_dir: Path,
    provider: str = "edge",
    edge_voice: str = "id-ID-GadisNeural",
    edge_rate: str | float = "+0%",
    edge_pitch: str | int = "+0Hz",
    gemini_voice: str = "Aoede",
    local_voice: str = "mms-ind",
    style_prompt: str = "",
) -> tuple[Path, list[dict[str, Any]], str, str | None]:
    """
    Unified Stage-1 Speech Reader (Edge-TTS, Gemini TTS, or Local Offline MMS VITS).
    Applies the user's custom Pronunciation Dictionary to spoken text while keeping SRT clean.
    Returns: (audio_path, cues, reader_used, notice_or_none).
    """
    import asyncio

    settings = load_settings()
    spoken_text = apply_pronunciation_dict(text, settings.get("pronunciation_dict"))
    chosen = (provider or "edge").strip().lower()

    if chosen == "local":
        if is_local_tts_available():
            try:
                out_wav = tmp_dir / "local_mms_raw.wav"
                await asyncio.to_thread(
                    synthesize_local_tts,
                    spoken_text,
                    local_voice or "mms-ind",
                    out_wav,
                    edge_rate,
                )
                return out_wav, [], "local-mms", None
            except Exception as exc:
                fallback_notice = f"Local MMS TTS gagal ({str(exc)[:110]}); otomatis dialihkan ke Edge-TTS."
        else:
            fallback_notice = "Local MMS TTS butuh PyTorch & Transformers (INSTALL-LOCAL-RVC.bat); dialihkan ke Edge-TTS."

        out_mp3 = tmp_dir / "edge_fallback.mp3"
        cues = await synthesize_edge_tts(
            text=spoken_text,
            voice=edge_voice,
            output_mp3=out_mp3,
            rate=edge_rate,
            pitch=edge_pitch,
        )
        return out_mp3, _restore_cues_display_text(cues, settings.get("pronunciation_dict")), "edge-fallback", fallback_notice

    if chosen == "gemini":
        api_key = (settings.get("gemini_api_key") or "").strip()
        model = settings.get("gemini_tts_model", "gemini-2.5-flash-preview-tts")
        if api_key:
            try:
                out_wav = tmp_dir / "gemini_raw.wav"
                await synthesize_gemini_tts(
                    text=spoken_text,
                    voice=gemini_voice or "Aoede",
                    output_wav=out_wav,
                    api_key=api_key,
                    model=model,
                    style_prompt=style_prompt,
                )
                return out_wav, [], "gemini", None
            except Exception as exc:
                fallback_notice = f"Gemini TTS gagal/limit ({str(exc)[:110]}); otomatis dialihkan ke Edge-TTS."
        else:
            fallback_notice = "Gemini API key belum diisi di tab Panduan & API; otomatis memakai Edge-TTS."

        out_mp3 = tmp_dir / "edge_fallback.mp3"
        cues = await synthesize_edge_tts(
            text=spoken_text,
            voice=edge_voice,
            output_mp3=out_mp3,
            rate=edge_rate,
            pitch=edge_pitch,
        )
        return out_mp3, _restore_cues_display_text(cues, settings.get("pronunciation_dict")), "edge-fallback", fallback_notice

    out_mp3 = tmp_dir / "edge_raw.mp3"
    cues = await synthesize_edge_tts(
        text=spoken_text,
        voice=edge_voice,
        output_mp3=out_mp3,
        rate=edge_rate,
        pitch=edge_pitch,
    )
    return out_mp3, _restore_cues_display_text(cues, settings.get("pronunciation_dict")), "edge", None
