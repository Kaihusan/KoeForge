# KoeForge

**Free, open-source AI character voice studio & OpenAI-compatible local TTS API — built for Indonesian, Japanese, and English creators.**

[![Open Trainer in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Character_Trainer.ipynb)
[![Open Remote GPU Worker in Colab](https://img.shields.io/badge/Colab-Remote%20GPU%20Worker-F9AB00?logo=googlecolab&logoColor=white)](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Remote_GPU_Worker.ipynb)
[![License: MIT](https://img.shields.io/badge/License-MIT-46B88D.svg)](LICENSE)

Train a custom AI character voice once on **Google Colab's free T4 GPU** (3–10 minutes of clean audio, no transcripts needed), import the `.koeforge.zip` or `.pth` + `.index` model into KoeForge, and generate unlimited character voice-overs, multi-character dialogue scenes, synchronized `.srt` subtitles, and voice-to-voice conversions locally — **100% free, no ElevenLabs subscription required.**

---

## Features

- **ElevenLabs-Inspired Local Studio UI:** Tactile dark audio-console workstation with a **Character Bank**, live **Web Audio API waveform & VU monitor**, voice tuning rack, and take history.
- **Native Indonesian, Japanese & English Speech:** Uses free neural Edge-TTS voices (`id-ID`, `ja-JP`, `en-US`, `en-GB`, plus 300+ global voices) — even letting a Japanese anime RVC voice speak natural Indonesian.
- **Trained Character Voices (RVC v1/v2):** Drag-and-drop `.koeforge.zip` or `.pth` + `.index` models per character. Runs **locally on CPU or CUDA** (zero `fairseq` compilation headaches) or routes to an optional **free Colab Remote GPU Worker** for sub-second conversion on low-end PCs.
- **Multi-Character Dialog Scene + Auto SRT:** Script back-and-forth conversations with per-line pause intervals, render into one mastered `.wav`/`.mp3`, and export synchronized `.srt` subtitles for Remotion, CapCut, Premiere, or Roblox videos.
- **Voice-to-Voice (V2V):** Record expressive delivery with your own mic in the browser or upload an audio clip to convert into your character's voice.
- **OpenAI-Compatible Local API:** Drop-in `/v1/audio/speech` endpoint for AI agents, Open WebUI, SillyTavern, Discord bots, VTuber setups, and Python scripts.

---

## 1. Quick Start (Install & Run Locally)

### Windows (1-Click)
1. Clone this repository:
   ```bash
   git clone https://github.com/Kaihusan/KoeForge.git
   cd KoeForge
   ```
2. Double-click **`START-KOEFORGE.bat`** — it automatically creates a local `.venv`, installs lightweight core dependencies (~80 MB + bundled FFmpeg), and opens **http://127.0.0.1:7860**.

### Manual / Linux / macOS
```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python run.py
```

---

## 2. Tutorial: Train (Epoch) Your Own Character Voice for Free

No NVIDIA GPU? Train on Google Colab's free **T4 GPU** in ~15–30 minutes:

1. Open the trainer notebook in Google Colab:
   [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Character_Trainer.ipynb)
2. In Colab, switch to GPU: **Runtime → Change runtime type → T4 GPU**.
3. Run **Cell 1** to set up the RVC v2 trainer.
4. In **Cell 2**:
   - Set `CHARACTER_NAME`, `PRIMARY_LANGUAGE` (`id`, `ja`, or `en`), and `DEFAULT_BASE_VOICE`.
   - Set `EPOCHS` to **`150–250`** *(ideal for 3–10 minutes of clean dry vocals without background music; training too high can cause metallic overfitting)*.
   - Upload your clean character audio clips (`.wav`, `.mp3`, or `.flac`). No text transcripts are needed.
5. Run **Cell 3** (auto-slice, 40 kHz resample, RMVPE pitch + ContentVec extraction, training, and FAISS `.index` build).
6. Run **Cell 4** to automatically download **`<character>.koeforge.zip`**.
7. In KoeForge Studio (`http://127.0.0.1:7860`), click **`Import ZIP`** in the top-left Character Bank. Your character appears immediately with an **`RVC`** badge.

---

## 3. Tutorial: Import an Already-Trained (Pre-Epoch) RVC Model

Already have a trained RVC v1/v2 character model (`.pth` and optional `.index`)?

- **Option A — `.zip` bundle (`.pth` + `.index` inside):**
  Click **`Import ZIP`** in the **Characters** panel on the left.
- **Option B — Separate `.pth` & `.index` files:**
  1. Click **`+ New`** in the **Characters** panel (or **`Edit & Load .pth`** on an existing character).
  2. Fill in the character name, primary language (`ID` / `JP` / `EN`), and base TTS voice.
  3. Upload your **`.pth`** file, optional **`.index`** file, and optional avatar image.
  4. Click **`Save character`**.

### Pitch Shift Quick Reference (Right Panel → `RVC pitch shift`)

| Base TTS Voice | Target Character Voice | Recommended `RVC pitch shift` |
| --- | --- | --- |
| Female (`Gadis` / `Nanami` / `Ava`) | Female / Anime Girl | **`0 st`** (fine-tune `-2` to `+2 st`) |
| Male (`Ardi` / `Keita` / `Andrew`) | Male | **`0 st`** |
| Male base voice | Female character | **`+10` to `+12 st`** |
| Female base voice | Male character | **`-10` to `-12 st`** |

---

## 4. Enable the RVC Engine (CPU, NVIDIA GPU, or Free Colab GPU)

By default, KoeForge starts in lightweight mode (**`Edge Ready · RVC Optional`**) so you can generate ID/JP/EN voice-overs immediately with tiny disk usage. To activate `.pth` character voice conversion, pick **one** of these two methods:

### Option A — Local Offline RVC (CPU or NVIDIA GPU)
1. Double-click **`INSTALL-LOCAL-RVC.bat`** (or install `torch` + `requirements-rvc.txt` manually).
2. Choose:
   - **`1` (CPU-only, ~250 MB):** Works on any Ryzen/Intel PC without an NVIDIA GPU (~5–15s per short line).
   - **`2` (NVIDIA CUDA 12.4):** Sub-second inference if you have an RTX/GTX GPU.
3. Restart **`START-KOEFORGE.bat`**. The top-right badge updates to **`Edge + Local RVC (CPU/CUDA)`**.

### Option B — Free Remote Colab GPU Worker (< 1s, Zero Local PyTorch)
Best for laptops/PCs without an NVIDIA GPU when you want fast batch rendering without installing PyTorch locally:
1. Open the worker notebook in Colab (select **T4 GPU**):
   [![Open Remote GPU Worker](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Remote_GPU_Worker.ipynb)
2. Run **Cell 1** & **Cell 2** to obtain your temporary `REMOTE_WORKER_URL` (`https://xxxx.trycloudflare.com`) and `WORKER_TOKEN`.
3. In KoeForge Studio, open the **`Colab & API`** tab, paste the URL & token, set routing mode to **`Auto`** (or **`Remote Colab GPU only`**), and click **`Save settings`**.
4. The top-right badge updates to **`Edge + Colab GPU`**.

---

## 5. Tutorial: Connect Your Character to AI Agents, Chatbots & Apps

KoeForge exposes a drop-in **OpenAI-Compatible TTS API** at `http://127.0.0.1:7860/v1`. Any AI app, chatbot, SillyTavern, Open WebUI, Discord bot, or Python script that supports OpenAI TTS can speak using your trained character voice automatically!

### Connection Settings (Open WebUI / SillyTavern / AI Tools)
| Setting | Value |
| --- | --- |
| **Base URL / Endpoint** | `http://127.0.0.1:7860/v1` *(or full path `http://127.0.0.1:7860/v1/audio/speech`)* |
| **API Key** | `local` *(any non-empty string)* |
| **Model** | `koeforge-v1` *(also accepts `tts-1` / `tts-1-hd`)* |
| **Voice** | Your character ID or name (e.g. `sora-id`, `akane-jp`, or your imported character name) |

### Python (Official OpenAI SDK)
```python
from openai import OpenAI

client = OpenAI(base_url="http://127.0.0.1:7860/v1", api_key="local")

response = client.audio.speech.create(
    model="koeforge-v1",
    voice="sora-id",  # Character ID/name from Character Bank or Edge voice name
    input="Halo! Ini suara karakter AI lokal gratis dari KoeForge.",
    response_format="wav",
)
response.stream_to_file("vo_output.wav")
```

### cURL Test (Local)
```bash
curl -X POST http://127.0.0.1:7860/v1/audio/speech \
  -H "Content-Type: application/json" \
  -d '{"model":"koeforge-v1","voice":"sora-id","input":"Halo dari KoeForge!","response_format":"mp3"}' \
  --output test.mp3
```

### Public API Access (From Phone, Cloud Bot, or External Server)
Need to call your KoeForge character voice from **outside your PC**?
1. Open the **`Colab & API`** tab in KoeForge Studio and click **`Start Public Tunnel`** *(or double-click **`START-PUBLIC-API.bat`**)*.
2. Copy the generated **`Public Base URL`** (`https://xxxx.trycloudflare.com/v1`) and your **`Secret API Key`** (`kf_...`).
3. Pass the key in `Authorization: Bearer kf_...` (or `api_key="kf_..."` in the OpenAI SDK).

**Built-in Public Security Guard:**
- External requests are **strictly restricted to `/v1/*` and `/api/health`** — the Studio UI (`/`), settings, and `.pth` upload endpoints automatically return **`403 Forbidden`** from outside `localhost`.
- External `/v1/*` requests **require** your secret `kf_...` API Key (`401 Unauthorized` without it). You can rotate the key anytime with one click (`Rotate`).

---

## 6. Multi-Character Dialog Scenes & Voice-to-Voice

- **Dialog Scene (`Dialog Scene` tab):** Click **`+ Add line`** to assign different characters per line, set natural pause gaps in milliseconds (`Pause (ms)`), and click **`Render scene`** to export one unified `.wav`/`.mp3` master track + synchronized multi-speaker **`.srt`** subtitle file.
- **Voice-to-Voice (`Voice-to-Voice` tab):** Select a character with a loaded `.pth` model, record expressive pacing/emotion using your mic (or upload an audio file), and click **`Convert to character voice`**.

---

## Security & Responsible Use

- **Checkpoint Safety:** PyTorch `.pth` files use pickle serialization. Only import `.pth` checkpoints you trained yourself or obtained from sources you trust.
- **Consent & Ethics:** Use KoeForge responsibly — only train or clone voices you own, original fictional characters, or voices with explicit permission.

## License

MIT License — see [LICENSE](LICENSE).
