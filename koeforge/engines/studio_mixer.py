"""FFmpeg audio transcoding, loudness normalization, dialog stitching, and SRT export."""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path
from typing import Any

import numpy as np
import soundfile as sf


def get_ffmpeg_exe() -> str:
    """Locate bundled imageio-ffmpeg or system ffmpeg executable."""
    try:
        import imageio_ffmpeg

        exe = imageio_ffmpeg.get_ffmpeg_exe()
        if exe and Path(exe).exists():
            return exe
    except Exception:
        pass
    system = shutil.which("ffmpeg")
    if system:
        return system
    raise RuntimeError("FFmpeg not found. Reinstall `imageio-ffmpeg` or install system FFmpeg.")


def decode_to_wav(input_path: Path, output_wav: Path, sample_rate: int = 40000, mono: bool = True) -> Path:
    """Convert any audio file (MP3/WAV/WEBM/OGG/M4A) to clean PCM WAV."""
    ffmpeg = get_ffmpeg_exe()
    output_wav.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        ffmpeg,
        "-y",
        "-i",
        str(input_path),
        "-ar",
        str(sample_rate),
        "-ac",
        "1" if mono else "2",
        "-c:a",
        "pcm_s16le",
        str(output_wav),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"FFmpeg decode failed: {proc.stderr[-300:]}")
    return output_wav


def encode_output_audio(
    input_wav: Path,
    output_path: Path,
    fmt: str = "wav",
    normalize: bool = True,
) -> tuple[Path, float]:
    """Normalize (optional) and encode final audio as WAV or MP3, returning (path, duration_sec)."""
    audio, sr = sf.read(str(input_wav), dtype="float32")
    if audio.ndim > 1:
        audio = np.mean(audio, axis=1)

    if normalize and audio.size > 0:
        peak = float(np.max(np.abs(audio)))
        if peak > 1e-6:
            target_peak = 0.89  # ~ -1 dBFS headroom
            audio = audio * (target_peak / peak)

    duration = float(len(audio) / sr) if sr > 0 else 0.0
    output_path.parent.mkdir(parents=True, exist_ok=True)
    fmt_clean = fmt.lower().strip(".")

    if fmt_clean == "wav":
        sf.write(str(output_path), audio, sr, subtype="PCM_16")
        return output_path, duration

    # Write temp wav then encode to MP3 via FFmpeg
    temp_wav = output_path.with_suffix(".tmp.wav")
    sf.write(str(temp_wav), audio, sr, subtype="PCM_16")
    try:
        ffmpeg = get_ffmpeg_exe()
        cmd = [
            ffmpeg,
            "-y",
            "-i",
            str(temp_wav),
            "-codec:a",
            "libmp3lame",
            "-b:a",
            "192k",
            str(output_path),
        ]
        proc = subprocess.run(cmd, capture_output=True, text=True)
        if proc.returncode != 0:
            raise RuntimeError(f"FFmpeg MP3 encode failed: {proc.stderr[-300:]}")
    finally:
        temp_wav.unlink(missing_ok=True)

    return output_path, duration


def audio_duration_seconds(audio_path: Path) -> float:
    """Measure audio duration accurately."""
    try:
        info = sf.info(str(audio_path))
        return float(info.duration)
    except Exception:
        temp = audio_path.with_suffix(".probe.wav")
        try:
            decode_to_wav(audio_path, temp, sample_rate=24000, mono=True)
            info = sf.info(str(temp))
            return float(info.duration)
        finally:
            temp.unlink(missing_ok=True)


def stitch_dialog_segments(
    segments: list[dict[str, Any]],
    output_path: Path,
    fmt: str = "wav",
    sample_rate: int = 40000,
    normalize: bool = True,
) -> tuple[Path, float, list[dict[str, Any]]]:
    """
    Stitch multiple WAV clips with pause intervals and return:
    (output_audio_path, total_duration_sec, timed_subtitle_entries).
    Each segment dict requires: wav_path, speaker, text, pause_ms.
    """
    chunks: list[np.ndarray] = []
    timed_entries: list[dict[str, Any]] = []
    cursor_sec = 0.0

    for idx, seg in enumerate(segments):
        wav_path = Path(seg["wav_path"])
        audio, sr = sf.read(str(wav_path), dtype="float32")
        if audio.ndim > 1:
            audio = np.mean(audio, axis=1)
        if sr != sample_rate:
            # Resample through FFmpeg for clean fidelity
            resampled = wav_path.with_suffix(".rs.wav")
            decode_to_wav(wav_path, resampled, sample_rate=sample_rate, mono=True)
            audio, _ = sf.read(str(resampled), dtype="float32")
            resampled.unlink(missing_ok=True)

        # Gentle per-clip peak leveling so characters match volume
        peak = float(np.max(np.abs(audio))) if audio.size else 0.0
        if normalize and peak > 1e-6:
            audio = audio * (0.86 / peak)

        dur = float(len(audio) / sample_rate)
        start_sec = cursor_sec
        end_sec = cursor_sec + dur
        timed_entries.append(
            {
                "index": idx + 1,
                "speaker": seg.get("speaker", ""),
                "text": seg.get("text", "").strip(),
                "start": start_sec,
                "end": end_sec,
            }
        )
        chunks.append(audio)
        cursor_sec = end_sec

        pause_ms = max(0, int(seg.get("pause_ms", 350)))
        if pause_ms > 0 and idx < len(segments) - 1:
            silence_samples = int(sample_rate * (pause_ms / 1000.0))
            chunks.append(np.zeros(silence_samples, dtype="float32"))
            cursor_sec += pause_ms / 1000.0

    combined = np.concatenate(chunks) if chunks else np.zeros(sample_rate // 2, dtype="float32")
    stitched_wav = output_path.with_suffix(".stitched.wav")
    sf.write(str(stitched_wav), combined, sample_rate, subtype="PCM_16")
    try:
        final_path, total_dur = encode_output_audio(stitched_wav, output_path, fmt=fmt, normalize=normalize)
    finally:
        stitched_wav.unlink(missing_ok=True)

    return final_path, total_dur, timed_entries


def _fmt_srt_time(seconds: float) -> str:
    ms_total = max(0, int(round(seconds * 1000)))
    hours, rem = divmod(ms_total, 3_600_000)
    minutes, rem = divmod(rem, 60_000)
    secs, ms = divmod(rem, 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d},{ms:03d}"


def build_srt_from_cues(
    text: str,
    cues: list[dict[str, Any]],
    total_duration: float,
    speaker: str = "",
    max_words_per_line: int = 8,
) -> str:
    """Create readable SRT subtitles from Edge-TTS word/sentence cues or fallback full span."""
    prefix = f"{speaker}: " if speaker else ""
    if not cues:
        return f"1\n{_fmt_srt_time(0.0)} --> {_fmt_srt_time(max(total_duration, 0.5))}\n{prefix}{text.strip()}\n"

    # Prefer SentenceBoundary if present, otherwise group WordBoundary chunks
    sentence_cues = [c for c in cues if c.get("type") == "SentenceBoundary"]
    if sentence_cues:
        blocks = []
        for idx, cue in enumerate(sentence_cues, start=1):
            start = cue["start"]
            end = cue["end"]
            if idx < len(sentence_cues):
                end = min(end, max(start + 0.05, sentence_cues[idx]["start"]))
            blocks.append(
                f"{idx}\n{_fmt_srt_time(start)} --> {_fmt_srt_time(end)}\n{prefix}{cue['text']}"
            )
        return "\n\n".join(blocks) + "\n"

    word_cues = [c for c in cues if c.get("type") == "WordBoundary"]
    if not word_cues:
        return f"1\n{_fmt_srt_time(0.0)} --> {_fmt_srt_time(max(total_duration, 0.5))}\n{prefix}{text.strip()}\n"

    grouped: list[dict[str, Any]] = []
    bucket: list[dict[str, Any]] = []
    for cue in word_cues:
        bucket.append(cue)
        ends_punct = cue["text"][-1:] in (".", "!", "?", "。", "！", "？", ",", "、")
        if len(bucket) >= max_words_per_line or (ends_punct and len(bucket) >= 3):
            grouped.append(
                {
                    "start": bucket[0]["start"],
                    "end": bucket[-1]["end"],
                    "text": " ".join(x["text"] for x in bucket),
                }
            )
            bucket = []
    if bucket:
        grouped.append(
            {
                "start": bucket[0]["start"],
                "end": bucket[-1]["end"],
                "text": " ".join(x["text"] for x in bucket),
            }
        )

    blocks = []
    for idx, g in enumerate(grouped, start=1):
        blocks.append(f"{idx}\n{_fmt_srt_time(g['start'])} --> {_fmt_srt_time(g['end'])}\n{prefix}{g['text']}")
    return "\n\n".join(blocks) + "\n"


def build_srt_from_dialog(entries: list[dict[str, Any]], include_speaker: bool = True) -> str:
    """Create SRT subtitles from stitched multi-character dialog entries."""
    blocks = []
    for idx, item in enumerate(entries, start=1):
        label = f"{item['speaker']}: " if (include_speaker and item.get("speaker")) else ""
        blocks.append(
            f"{idx}\n{_fmt_srt_time(item['start'])} --> {_fmt_srt_time(item['end'])}\n{label}{item['text']}"
        )
    return "\n\n".join(blocks) + "\n"
