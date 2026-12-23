# KoeForge

**Studio suara karakter AI 100% gratis (alternatif ElevenLabs) dengan tampilan Bahasa Indonesia · English · 日本語.**

[![Latih Karakter di Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Character_Trainer.ipynb)
[![Colab GPU Worker](https://img.shields.io/badge/Colab-GPU%20Worker-F9AB00?logo=googlecolab&logoColor=white)](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Remote_GPU_Worker.ipynb)
[![License: MIT](https://img.shields.io/badge/License-MIT-46B88D.svg)](LICENSE)

> **Bahasa / Languages:** Panduan singkat tersedia dalam **Bahasa Indonesia**, **English**, dan **日本語** di bawah. Di dalam aplikasinya juga sudah ada tombol ganti bahasa **`ID` | `EN` | `日本語`** di pojok kanan atas!

---

## Panduan Pemula (Bahasa Indonesia)

### Langkah 1 — Jalankan KoeForge (1 Menit)
1. Download / clone folder ini ke PC kamu (pastikan **Python 3.10+** sudah terpasang).
2. Klik dua kali **`START-KOEFORGE.bat`**.
3. Browser akan otomatis terbuka ke **`http://127.0.0.1:7860`**.
4. Pilih karakter di sebelah kiri → ketik kalimat → klik **`Buat suara`** → klik **`Unduh Audio`** (atau **`Unduh SRT`** untuk subtitle).

> **Bisa ganti bahasa tampilan?** Klik **`ID`**, **`EN`**, atau **`日本語`** di pojok kanan atas aplikasi.
> **Ingin pelafalan lebih ekspresif & natural daripada Edge-TTS?** Di tab **`Panduan & API`** → kotak **`3. Gemini TTS & Kamus Ejaan Kustom`**, tempel API key gratis dari `aistudio.google.com/apikey` lalu ganti **Provider pembaca** di panel kanan ke **`Gemini TTS`** (otomatis fallback ke Edge-TTS jika limit harian habis). Kamu juga bisa menambahkan **Kamus Ejaan Kustom** (`KoeForge = Koeforj`) agar kata asing tidak pernah salah baca!

---

### Langkah 2 — Bikin Suara Karakter Sendiri (Gratis di Google Colab)
Ingin suara karakter anime, game, atau karakter buatanmu sendiri? Tidak perlu GPU mahal:
1. Klik tombol **[Open in Colab (Trainer)](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Character_Trainer.ipynb)**.
2. Di Google Colab, klik menu **Runtime → Change runtime type → T4 GPU**.
3. Jalankan **Cell 1**, lalu di **Cell 2** isi nama karakter, atur **`EPOCHS = 150–250`**, dan upload **3–10 menit suara bersih karakter** *(tanpa musik latar/BGM)*.
4. Jalankan **Cell 3** (tunggu ±15–30 menit) → jalankan **Cell 4** → otomatis terunduh file **`<nama>.koeforge.zip`**.
5. Kembali ke KoeForge → klik **`Import ZIP`** di pojok kiri atas. Selesai!

*(Sudah punya file `.pth` & `.index` dari tempat lain? Klik **`+ Baru`** di panel kiri lalu upload file `.pth` dan `.index`-nya.)*

---

### Langkah 3 — Aktifkan Mesin Suara Karakter (RVC)
Agar file `.pth` mengubah warna suara, pilih **salah satu**:
- **Cara Paling Cepat (Tanpa GPU NVIDIA, tanpa install berat):**
  1. Buka **[Colab GPU Worker](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Remote_GPU_Worker.ipynb)** (pilih **T4 GPU**) dan jalankan 2 cell.
  2. Salin **`REMOTE_WORKER_URL`** dan **`WORKER_TOKEN`** yang muncul.
  3. Di KoeForge, buka tab **`Panduan & API`** → tempel di kotak **`2. Pilih mesin suara RVC`** → klik **`Simpan pengaturan`**.
- **Cara Offline di PC Sendiri:**
  Klik dua kali **`INSTALL-LOCAL-RVC.bat`** → pilih **`1`** (CPU) atau **`2`** (NVIDIA GPU) → buka ulang **`START-KOEFORGE.bat`**.

**Tips Pitch (Panel Kanan):**
- Suara dasar wanita → karakter wanita: **`0 st`**
- Suara dasar pria → karakter wanita: **`+12 st`**
- Suara dasar wanita → karakter pria: **`-12 st`**

---

### Langkah 4 — Pakai Suara KoeForge di AI / Bot / Luar PC (Public API)
- **Untuk AI / Bot di PC yang sama:**
  - **Base URL:** `http://127.0.0.1:7860/v1`
  - **API Key:** `local` *(bebas)*
  - **Model:** `koeforge-v1` · **Voice:** nama/ID karakter kamu.
- **Untuk diakses dari HP / Web / Bot di luar PC:**
  1. Buka tab **`Panduan & API`** → klik **`Nyalakan Tunnel Publik`** *(atau klik dua kali **`START-PUBLIC-API.bat`**)*.
  2. Salin **`Alamat API Publik`** (`https://xxxx.trycloudflare.com/v1`) dan **`Secret API Key`** (`kf_...`).
  3. **Aman:** orang luar hanya bisa memanggil TTS jika punya API Key. Menu Studio & upload `.pth` otomatis diblokir (`403`) dari internet.

---

## Quick Start (English)

1. **Launch:** Double-click `START-KOEFORGE.bat` (or run `pip install -r requirements.txt && python run.py`) and open `http://127.0.0.1:7860`. Switch UI language anytime with **`ID` | `EN` | `日本語`** in the top-right bar.
2. **Train a Custom Character (Free):** Open [KoeForge_Character_Trainer.ipynb](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Character_Trainer.ipynb) on Colab **T4 GPU**, upload 3–10 min of clean vocals, download `.koeforge.zip`, and click **`Import ZIP`** in KoeForge.
3. **Run RVC:** Either paste a free [Colab GPU Worker](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Remote_GPU_Worker.ipynb) URL in **Guide & API**, or run `INSTALL-LOCAL-RVC.bat` for offline CPU/CUDA.
4. **OpenAI-Compatible API (Local & Public):**
   - Local: `http://127.0.0.1:7860/v1` (`api_key="local"`)
   - External: Click **`Start Public Tunnel`** (or run `START-PUBLIC-API.bat`) to get a free HTTPS URL protected by your `kf_...` Bearer API Key (Studio UI & uploads remain locked to localhost).

---

## かんたん使い方 (日本語)

1. **起動:** `START-KOEFORGE.bat` をダブルクリックして `http://127.0.0.1:7860` を開きます。右上の **`ID` | `EN` | `日本語`** からUI言語を日本語に切り替えられます。
2. **無料でキャラ音声を学習:** [Colab学習ノート](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Character_Trainer.ipynb) を **T4 GPU** で実行し、BGMなしの音声（3〜10分）から `.koeforge.zip` を作成 → KoeForge左上の **`ZIP読込`** で登録します。
3. **RVC有効化:** NVIDIA GPUがないPCでは [Colab GPUワーカー](https://colab.research.google.com/github/Kaihusan/KoeForge/blob/main/colab/KoeForge_Remote_GPU_Worker.ipynb) のURLとトークンを「ガイド＆API」に貼るだけで高速変換できます（オフライン実行は `INSTALL-LOCAL-RVC.bat`）。
4. **AI・外部アプリ連携:** 「ガイド＆API」で **`公開トンネル開始`**（または `START-PUBLIC-API.bat`）を実行すると、APIキー保護付きの OpenAI互換エンドポイント（`/v1/audio/speech`）がすぐ使えます。

---

## Security & License

- Only load `.pth` models you trained yourself or trust.
- Use responsibly with voices you own, fictional characters, or explicit consent.
- **MIT License** — see [LICENSE](LICENSE).
