# KoeForge

**Free, open-source AI character voice studio & OpenAI-compatible local TTS API — built for Indonesian, Japanese, and English creators.**

Train a custom character voice once on **Google Colab's free T4 GPU** (3–10 minutes of clean audio, no transcripts needed), import the `.koeforge.zip` bundle into KoeForge, and generate unlimited character voice-overs, multi-character dialogue scenes, synchronized `.srt` subtitles, and voice-to-voice conversions directly from your PC — with zero subscription fees.

---

## Features

- **ElevenLabs-Inspired Local Studio UI:** Clean dark hardware-console workstation with a **Character Bank**, live **Web Audio API waveform & VU monitor**, tuning rack, and take history.
- **Native Indonesian, Japanese & English Speech:** Uses free neural Edge-TTS voices for clean native pronunciation (`id-ID`, `ja-JP`, `en-US`, `en-GB`, plus 300+ global voices) — even letting a Japanese anime RVC voice speak natural Indonesian.
- **Trained Character Voices (RVC v1/v2):** Drag-and-drop `.koeforge.zip` or `.pth` + `.index` models per character. Runs **locally on CPU or CUDA** (zero `fairseq` compilation headaches) or routes to an optional **free Colab Remote GPU Worker** for sub-second conversion on low-end laptops.
- **Multi-Character Dialog Scene + Auto SRT:** Script back-and-forth conversations with per-line pause intervals, render into one mastered `.wav`/`.mp3`, and export synchronized `.srt` subtitles for Remotion, Premiere, CapCut, or Roblox videos.
- **Voice-to-Voice (V2V):** Record expressive delivery with your own mic in the browser or drop an audio clip to convert it into your character's voice.
- **OpenAI-Compatible Local API:** Drop-in `/v1/audio/speech` endpoint so AI agents, Discord bots, VTuber rigs, and scripts work immediately with the official OpenAI SDK.

---

## Quick Start (Windows)

1. Clone this repository:
   ```bash
   git clone https://github.com/Kaihusan/KoeForge.git
   cd KoeForge
   ```
2. Double-click **`START-KOEFORGE.bat`** (or run manually):
   ```bash
   python -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt
   python run.py
   ```
3. Open **http://127.0.0.1:7860** in your browser.

### Optional: Enable Local RVC Conversion (CPU or NVIDIA GPU)
- Double-click **`INSTALL-LOCAL-RVC.bat`** and choose **CPU-only (~250 MB)** or **NVIDIA CUDA 12.4**.
- Or skip local PyTorch completely and use `colab/KoeForge_Remote_GPU_Worker.ipynb` on a free Google Colab T4 GPU.

---

## Train Your Own AI Character (Free on Google Colab)

1. Open [`colab/KoeForge_Character_Trainer.ipynb`](colab/KoeForge_Character_Trainer.ipynb) in Google Colab and select **Runtime → Change runtime type → T4 GPU**.
2. Upload **3–10 minutes** of clean character speech (`.wav` / `.mp3` / `.flac`).
3. Run all cells (~15–30 min) → download **`<character>.koeforge.zip`**.
4. In KoeForge Studio, click **Import ZIP** in the Character Bank. Your character is immediately ready for ID / JP / EN TTS and Voice-to-Voice.

---

## OpenAI-Compatible Local API

Point any OpenAI TTS client to `http://127.0.0.1:7860/v1`:

```python
from openai import OpenAI

client = OpenAI(base_url="http://127.0.0.1:7860/v1", api_key="local")
response = client.audio.speech.create(
    model="koeforge-v1",
    voice="sora-id",  # Character ID or any Edge-TTS voice name
    input="Halo! Ini suara lokal gratis dari KoeForge.",
    response_format="wav",
)
response.stream_to_file("output.wav")
```

---

## Security & Responsible Use

- **Checkpoint Safety:** PyTorch `.pth` files use pickle serialization. Only load `.pth` models you trained yourself or obtained from sources you trust.
- **Consent & Ethics:** Use KoeForge responsibly — only clone or train voices you own, original characters, or voices with explicit permission.

## License

MIT License — see [LICENSE](LICENSE).
