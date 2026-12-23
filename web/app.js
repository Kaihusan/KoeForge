/* KoeForge Studio Frontend Controller (ID / EN / JA) */
const I18N = {
  id: {
    tab_studio: "Studio Suara",
    tab_dialog: "Dialog",
    tab_v2v: "Ubah Suara",
    tab_colab: "Panduan & API",
    characters_title: "Karakter",
    btn_import_zip: "Import ZIP",
    btn_new_char: "+ Baru",
    filter_all: "Semua",
    btn_edit_char: "Edit & Muat .pth",
    composer_hint: "Ketik naskah bahasa Indonesia, Jepang, atau Inggris",
    sample_id: "Contoh ID",
    sample_jp: "Contoh JP",
    sample_en: "Contoh EN",
    script_placeholder: "Ketik dialog atau narasi karakter di sini... (Ctrl+Enter untuk langsung buat suara)",
    btn_clear: "Hapus",
    btn_forge: "Buat suara",
    btn_forging: "Memproses…",
    monitor_title: "Pemutar hasil audio",
    monitor_ready: "Siap — klik Buat suara untuk mendengar hasilnya",
    btn_preview_srt: "Lihat SRT",
    btn_dl_srt: "Unduh SRT",
    btn_dl_audio: "Unduh Audio",
    waveform_empty: "Gelombang audio akan muncul di sini",
    dialog_title: "Percakapan multi-karakter",
    dialog_desc: "Susun dialog 2 karakter atau lebih dengan jeda otomatis, lalu gabungkan jadi 1 file audio + subtitle SRT.",
    btn_add_line: "+ Tambah baris",
    btn_render_scene: "Gabungkan audio",
    btn_rendering: "Menggabungkan…",
    dialog_include_speaker: "Tampilkan nama karakter di subtitle SRT",
    v2v_title: "Ubah suara sendiri jadi karakter",
    v2v_desc: "Rekam suaramu lewat mic atau pilih file audio, lalu ubah warna suaranya menjadi karakter RVC yang sedang dipilih.",
    v2v_rec_title: "1. Rekam dari mikrofon",
    v2v_rec_desc: "Gaya bicara dan ekspresimu akan diikuti oleh suara karakter.",
    btn_start_rec: "Mulai rekam",
    btn_stop_rec: "Berhenti rekam",
    v2v_file_title: "2. Atau pilih file audio",
    v2v_file_desc: "Bisa WAV, MP3, OGG, WEBM, atau M4A.",
    v2v_target_label: "Karakter tujuan:",
    btn_run_v2v: "Ubah ke suara karakter",
    btn_converting: "Mengonversi…",
    v2v_note: "Tips: Fitur ini butuh karakter yang sudah memiliki model .pth hasil latihan Colab.",
    guide_title: "Panduan cepat & akses API",
    guide_desc: "Langkah simpel untuk pemula: latih karakter gratis di Colab, pilih mesin suara, atau buka API agar bisa dipakai dari luar PC.",
    guide_step1_title: "1. Latih suara karakter gratis (Colab)",
    guide_steps: [
      "Klik tombol Buka Colab Trainer di bawah, lalu di Colab pilih menu Runtime → Change runtime type → T4 GPU.",
      "Upload 3–10 menit suara bersih karakter (tanpa musik latar), lalu jalankan semua sel.",
      "Selesai latihan, otomatis terunduh file .koeforge.zip.",
      "Klik Import ZIP di pojok kiri atas KoeForge — karakter langsung siap dipakai!"
    ],
    btn_open_trainer: "Buka Colab Trainer",
    btn_open_worker: "Buka Colab GPU Worker",
    guide_step2_title: "2. Pilih mesin suara RVC",
    guide_step2_desc: "Jika PC tidak punya GPU NVIDIA: buka Colab GPU Worker, lalu tempel URL & Token-nya di sini agar suara cepat (< 1 detik).",
    label_rvc_mode: "Mode mesin RVC",
    opt_rvc_auto: "Otomatis (Colab GPU jika diisi, lalu Lokal)",
    opt_rvc_local: "Lokal saja (CPU / NVIDIA GPU)",
    opt_rvc_remote: "Colab GPU Worker saja",
    opt_rvc_off: "Edge-TTS saja (paling cepat)",
    label_worker_url: "URL Colab GPU Worker (opsional)",
    label_worker_token: "Token Colab Worker (opsional)",
    btn_save_settings: "Simpan pengaturan",
    gemini_card_title: "3. Gemini TTS & Kamus Ejaan Kustom",
    btn_get_gemini_key: "Ambil API Key Gratis",
    gemini_card_desc: "Gemini TTS jauh lebih natural & ekspresif untuk ID/JP/EN (otomatis kembali ke Edge-TTS jika limit harian habis). Kamus ejaan berlaku untuk semua provider.",
    label_gemini_key: "Google AI Studio API Key (opsional)",
    label_gemini_model: "Model Gemini TTS",
    label_pron_dict: "Kamus Ejaan Kustom (1 baris: kata = cara baca)",
    btn_save_gemini: "Simpan Gemini & Kamus",
    gemini_ready: "Key Terpasang",
    gemini_empty: "Belum diisi",
    public_title: "4. API untuk luar PC (HP / Bot / AI Cloud)",
    public_desc: "Klik tombol di kanan untuk mendapat URL publik gratis. Aman: pihak luar hanya bisa panggil TTS jika punya API Key, tidak bisa membuka menu Studio.",
    btn_start_tunnel: "Nyalakan Tunnel Publik",
    btn_stop_tunnel: "Matikan Tunnel",
    btn_starting_tunnel: "Menyalakan…",
    btn_stopping_tunnel: "Mematikan…",
    badge_tunnel_live: "Publik Aktif",
    badge_tunnel_off: "Offline",
    label_public_url: "Alamat API Publik (Base URL)",
    placeholder_public_url: "Klik Nyalakan Tunnel Publik untuk dapat URL…",
    label_api_key: "Secret API Key (Wajib untuk akses luar)",
    btn_copy: "Salin",
    btn_rotate: "Ganti",
    snippet_title: "4. Contoh kode sambung ke AI (OpenAI SDK)",
    snippet_desc: "Otomatis menyesuaikan karakter aktif serta URL Lokal atau Publik yang sedang menyala.",
    btn_copy_snippet: "Salin kode Python",
    tuning_title: "Pengaturan suara",
    btn_save_tuning: "Simpan",
    pipe_step1: "1. Pembaca Teks",
    pipe_step2: "2. Suara Epoch",
    sec_reader_title: "1. Pembaca Teks (Edge / Lokal / Gemini)",
    sec_rvc_title: "2. Suara Karakter (Epoch .pth)",
    label_tts_provider: "Provider pembaca",
    opt_prov_edge: "Edge-TTS (Gratis tanpa key)",
    opt_prov_local: "Local Offline (MMS · Indonesia & EN)",
    opt_prov_gemini: "Gemini TTS (Ekspresif · ID/JP/EN)",
    label_local_voice: "Model lokal offline",
    tip_local_voice: "100% offline di CPU (Meta MMS VITS ~145 MB, unduh sekali ke Drive D).",
    label_gemini_voice: "Suara pembaca Gemini",
    tip_gemini_voice: "Mendukung ID/JP/EN natural. Auto-fallback ke Edge jika key kosong atau limit.",
    label_tts_style: "Gaya bicara / ekspresi (opsional)",
    placeholder_tts_style: "mis. Bicara santai, ceria, dan ekspresif",
    out_gemini_only: "Suara Gemini TTS (Tanpa .pth)",
    out_local_mms_only: "Suara Local MMS Offline (Tanpa .pth)",
    label_base_voice: "Bahasa & aktor pembaca",
    tip_base_voice: "Menentukan bahasa & pelafalan (bukan suara akhir jika model .pth aktif).",
    label_speed: "Kecepatan bicara",
    label_edge_pitch: "Nada pembaca dasar",
    label_rvc_pitch: "Tinggi suara karakter (Pitch)",
    tip_rvc_pitch: "0 = gender sama · +12 = pria ke wanita · -12 = wanita ke pria",
    label_index_rate: "Kemiripan epoch (.index)",
    label_protect: "Kejelasan pengucapan",
    label_format: "Format",
    label_engine: "Mode output",
    opt_eng_auto: "Pakai Epoch (.pth)",
    opt_eng_edge: "Edge saja (tanpa .pth)",
    rvc_badge_on: "Aktif (.pth)",
    rvc_badge_bypass: "Dinonaktifkan (Edge)",
    rvc_badge_none: "Belum ada .pth",
    pipe_rvc_off: "Edge saja",
    out_rvc_colab: "Suara Epoch RVC (Colab GPU)",
    out_rvc_local: "Suara Epoch RVC (Lokal)",
    out_edge_only: "Suara Edge Biasa (Tanpa .pth)",
    modal_new_char: "Karakter baru",
    modal_edit_char: "Edit karakter",
    label_char_name: "Nama karakter",
    label_char_lang: "Bahasa utama",
    label_char_desc: "Deskripsi singkat",
    label_char_voice: "Suara dasar default",
    label_char_color: "Warna ikon",
    modal_assets_title: "Model RVC (.pth) & Avatar (opsional)",
    modal_assets_desc: "Upload file .pth dan .index hasil latihan Google Colab. Hanya gunakan file .pth dari latihanmu sendiri atau sumber tepercaya.",
    btn_delete_char: "Hapus karakter",
    btn_cancel: "Batal",
    btn_save_char: "Simpan karakter",
    pause_label: "Jeda (ms)",
    line_placeholder: "Tulis baris dialog",
    toast_empty_script: "Tulis naskah terlebih dahulu.",
    toast_copied: "Berhasil disalin!",
    toast_saved: "Tersimpan!",
    status_edge_only: "Edge Siap · RVC Opsional",
    status_colab: "Edge + Colab GPU",
    status_local: "Edge + RVC Lokal",
  },
  en: {
    tab_studio: "Voice Studio",
    tab_dialog: "Dialog Scene",
    tab_v2v: "Voice-to-Voice",
    tab_colab: "Guide & API",
    characters_title: "Characters",
    btn_import_zip: "Import ZIP",
    btn_new_char: "+ New",
    filter_all: "All",
    btn_edit_char: "Edit & Load .pth",
    composer_hint: "Write your script in Indonesian, Japanese, or English",
    sample_id: "Sample ID",
    sample_jp: "Sample JP",
    sample_en: "Sample EN",
    script_placeholder: "Type character dialogue or narration here... (Ctrl+Enter to generate)",
    btn_clear: "Clear",
    btn_forge: "Generate voice",
    btn_forging: "Generating…",
    monitor_title: "Audio player",
    monitor_ready: "Ready — click Generate voice to hear the result",
    btn_preview_srt: "Preview SRT",
    btn_dl_srt: "Download SRT",
    btn_dl_audio: "Download Audio",
    waveform_empty: "Audio waveform will appear here",
    dialog_title: "Multi-character dialog",
    dialog_desc: "Build a conversation between characters with automatic pauses, then export one master audio + SRT subtitles.",
    btn_add_line: "+ Add line",
    btn_render_scene: "Render scene",
    btn_rendering: "Rendering…",
    dialog_include_speaker: "Include character names in SRT subtitles",
    v2v_title: "Voice-to-Voice conversion",
    v2v_desc: "Record your own voice or upload a clip, then transform it into your selected RVC character.",
    v2v_rec_title: "1. Record from microphone",
    v2v_rec_desc: "Your pacing and emotion will be carried into the character voice.",
    btn_start_rec: "Start recording",
    btn_stop_rec: "Stop recording",
    v2v_file_title: "2. Or pick an audio file",
    v2v_file_desc: "Supports WAV, MP3, OGG, WEBM, or M4A.",
    v2v_target_label: "Target character:",
    btn_run_v2v: "Convert voice",
    btn_converting: "Converting…",
    v2v_note: "Tip: Requires a character with a trained .pth model from Colab.",
    guide_title: "Quick guide & API access",
    guide_desc: "Simple beginner steps to train a free character voice in Colab or connect KoeForge to external apps & AI bots.",
    guide_step1_title: "1. Train a character for free (Colab)",
    guide_steps: [
      "Click Open Colab Trainer below, then in Colab select Runtime → Change runtime type → T4 GPU.",
      "Upload 3–10 minutes of clean dry voice audio (no background music), then run all cells.",
      "When finished, Colab automatically downloads a .koeforge.zip file.",
      "Click Import ZIP in the top-left of KoeForge — your character is ready to speak!"
    ],
    btn_open_trainer: "Open Colab Trainer",
    btn_open_worker: "Open Colab GPU Worker",
    guide_step2_title: "2. Choose RVC voice engine",
    guide_step2_desc: "No NVIDIA GPU? Open Colab GPU Worker and paste its URL & Token below for fast (< 1s) conversion, or install local CPU RVC via INSTALL-LOCAL-RVC.bat.",
    label_rvc_mode: "RVC routing mode",
    opt_rvc_auto: "Auto (Colab GPU if set, else Local)",
    opt_rvc_local: "Local only (CPU / NVIDIA GPU)",
    opt_rvc_remote: "Colab GPU Worker only",
    opt_rvc_off: "Edge-TTS only (fastest draft)",
    label_worker_url: "Colab GPU Worker URL (optional)",
    label_worker_token: "Colab Worker Token (optional)",
    btn_save_settings: "Save settings",
    gemini_card_title: "3. Gemini TTS & Custom Pronunciation",
    btn_get_gemini_key: "Get Free API Key",
    gemini_card_desc: "Gemini TTS sounds much more natural & expressive for ID/JP/EN (auto-falls back to Edge-TTS if free quota runs out). Pronunciation dictionary works across all providers.",
    label_gemini_key: "Google AI Studio API Key (optional)",
    label_gemini_model: "Gemini TTS model",
    label_pron_dict: "Custom Pronunciation Dictionary (1 per line: word = spoken)",
    btn_save_gemini: "Save Gemini & Dictionary",
    gemini_ready: "Key Set",
    gemini_empty: "Not set",
    public_title: "4. Public API (Phone / Cloud Bot / External AI)",
    public_desc: "Click Start Public Tunnel for a free HTTPS endpoint. Safe: external callers can only access /v1/* TTS with your API Key; Studio UI and uploads stay localhost-only.",
    btn_start_tunnel: "Start Public Tunnel",
    btn_stop_tunnel: "Stop Tunnel",
    btn_starting_tunnel: "Starting…",
    btn_stopping_tunnel: "Stopping…",
    badge_tunnel_live: "Public Live",
    badge_tunnel_off: "Offline",
    label_public_url: "Public Base URL (OpenAI-Compatible)",
    placeholder_public_url: "Click Start Public Tunnel to get a public URL…",
    label_api_key: "Secret API Key (Required for external access)",
    btn_copy: "Copy",
    btn_rotate: "Rotate",
    snippet_title: "4. Connect to AI (OpenAI SDK snippet)",
    snippet_desc: "Automatically uses your active character and switches between Local and live Public URL.",
    btn_copy_snippet: "Copy Python code",
    tuning_title: "Voice tuning",
    btn_save_tuning: "Save",
    pipe_step1: "1. Speech Reader",
    pipe_step2: "2. Epoch Voice",
    sec_reader_title: "1. Speech Reader (Edge / Local / Gemini)",
    sec_rvc_title: "2. Character Voice (.pth RVC)",
    label_tts_provider: "Speech provider",
    opt_prov_edge: "Edge-TTS (Free, no key)",
    opt_prov_local: "Local Offline (MMS · Indonesian & EN)",
    opt_prov_gemini: "Gemini TTS (Expressive · ID/JP/EN)",
    label_local_voice: "Offline local model",
    tip_local_voice: "100% offline on CPU (Meta MMS VITS ~145 MB, cached locally).",
    label_gemini_voice: "Gemini reader voice",
    tip_gemini_voice: "Natural ID/JP/EN delivery. Auto-falls back to Edge if key missing or rate-limited.",
    label_tts_style: "Speaking style / emotion (optional)",
    placeholder_tts_style: "e.g. Speak cheerfully and casually like an anime character",
    out_gemini_only: "Gemini TTS Voice (No .pth)",
    out_local_mms_only: "Local MMS Offline Voice (No .pth)",
    label_base_voice: "Language & base reader",
    tip_base_voice: "Sets language & pronunciation only (replaced by your .pth voice when active).",
    label_speed: "Speaking speed",
    label_edge_pitch: "Base reader pitch",
    label_rvc_pitch: "Character pitch shift",
    tip_rvc_pitch: "0 = same gender · +12 = male to female · -12 = female to male",
    label_index_rate: "Epoch similarity (.index)",
    label_protect: "Pronunciation clarity",
    label_format: "Format",
    label_engine: "Output mode",
    opt_eng_auto: "Use Epoch (.pth)",
    opt_eng_edge: "Edge only (no .pth)",
    rvc_badge_on: "Active (.pth)",
    rvc_badge_bypass: "Bypassed (Edge)",
    rvc_badge_none: "No .pth loaded",
    pipe_rvc_off: "Edge only",
    out_rvc_colab: "Epoch RVC Voice (Colab GPU)",
    out_rvc_local: "Epoch RVC Voice (Local)",
    out_edge_only: "Raw Edge Voice (No .pth)",
    modal_new_char: "New character",
    modal_edit_char: "Edit character",
    label_char_name: "Character name",
    label_char_lang: "Primary language",
    label_char_desc: "Short description",
    label_char_voice: "Default base voice",
    label_char_color: "Icon color",
    modal_assets_title: "RVC Model (.pth) & Avatar (optional)",
    modal_assets_desc: "Upload .pth and .index files trained in Google Colab. Only use .pth files you trained yourself or trust.",
    btn_delete_char: "Delete character",
    btn_cancel: "Cancel",
    btn_save_char: "Save character",
    pause_label: "Pause (ms)",
    line_placeholder: "Write dialogue line",
    toast_empty_script: "Please enter a script first.",
    toast_copied: "Copied to clipboard!",
    toast_saved: "Saved!",
    status_edge_only: "Edge Ready · RVC Optional",
    status_colab: "Edge + Colab GPU",
    status_local: "Edge + Local RVC",
  },
  ja: {
    tab_studio: "音声スタジオ",
    tab_dialog: "会話シーン",
    tab_v2v: "声質変換",
    tab_colab: "ガイド＆API",
    characters_title: "キャラクター",
    btn_import_zip: "ZIP読込",
    btn_new_char: "+ 新規",
    filter_all: "すべて",
    btn_edit_char: "編集 / .pth読込",
    composer_hint: "日本語・インドネシア語・英語でセリフを入力してください",
    sample_id: "例文 ID",
    sample_jp: "例文 JP",
    sample_en: "例文 EN",
    script_placeholder: "ここにセリフやナレーションを入力…（Ctrl+Enter で音声生成）",
    btn_clear: "クリア",
    btn_forge: "音声を生成",
    btn_forging: "生成中…",
    monitor_title: "音声プレイヤー",
    monitor_ready: "準備完了 —「音声を生成」を押して再生できます",
    btn_preview_srt: "SRT表示",
    btn_dl_srt: "SRT保存",
    btn_dl_audio: "音声保存",
    waveform_empty: "音声波形がここに表示されます",
    dialog_title: "複数キャラクターの会話",
    dialog_desc: "キャラクターごとのセリフと間（ポーズ）を設定し、1本の音声とSRT字幕をまとめて書き出します。",
    btn_add_line: "+ 行を追加",
    btn_render_scene: "会話を書き出す",
    btn_rendering: "書き出し中…",
    dialog_include_speaker: "SRT字幕にキャラクター名を含める",
    v2v_title: "声質変換 (Voice-to-Voice)",
    v2v_desc: "マイクで録音または音声ファイルを選び、選択中のRVCキャラクターの声に変換します。",
    v2v_rec_title: "1. マイクで録音",
    v2v_rec_desc: "抑揚や感情をそのままキャラクターの声に反映できます。",
    btn_start_rec: "録音開始",
    btn_stop_rec: "録音停止",
    v2v_file_title: "2. または音声ファイルを選択",
    v2v_file_desc: "WAV / MP3 / OGG / WEBM / M4A に対応。",
    v2v_target_label: "変換先キャラ:",
    btn_run_v2v: "キャラの声に変換",
    btn_converting: "変換中…",
    v2v_note: "ヒント：Colabで学習した .pth モデルが設定されているキャラクターが必要です。",
    guide_title: "かんたんガイド＆API接続",
    guide_desc: "初心者向け手順：Google Colabで無料学習する方法と、外部アプリ・AIボットからAPIを使う設定です。",
    guide_step1_title: "1. 無料でキャラ音声を学習 (Colab)",
    guide_steps: [
      "下の「Colab学習ノートを開く」を押し、Colab上部で ランタイム → ランタイムのタイプを変更 → T4 GPU を選択。",
      "BGMなしのクリアな音声（3〜10分）をアップロードして全セルを実行。",
      "完了すると .koeforge.zip が自動ダウンロードされます。",
      "KoeForge左上の「ZIP読込」を押すだけで登録完了！"
    ],
    btn_open_trainer: "Colab学習ノートを開く",
    btn_open_worker: "Colab GPUワーカーを開く",
    guide_step2_title: "2. RVC音声エンジンの選択",
    guide_step2_desc: "NVIDIA GPUがないPCでは、Colab GPUワーカーのURLとトークンを貼るだけで高速（1秒未満）に変換できます。",
    label_rvc_mode: "RVC動作モード",
    opt_rvc_auto: "自動（Colab GPU優先、未設定ならローカル）",
    opt_rvc_local: "ローカルのみ（CPU / NVIDIA GPU）",
    opt_rvc_remote: "Colab GPUワーカーのみ",
    opt_rvc_off: "Edge-TTSのみ（最速）",
    label_worker_url: "Colab GPUワーカーURL（任意）",
    label_worker_token: "ワーカー認証トークン（任意）",
    btn_save_settings: "設定を保存",
    gemini_card_title: "3. Gemini TTS ＆ カスタム読み辞書",
    btn_get_gemini_key: "無料APIキーを取得",
    gemini_card_desc: "Gemini TTSは日本語・インドネシア語・英語をより自然で感情豊かに読み上げます（枠超過時は自動でEdge-TTSへ切替）。読み辞書は全プロバイダ共通です。",
    label_gemini_key: "Google AI Studio APIキー（任意）",
    label_gemini_model: "Gemini TTS モデル",
    label_pron_dict: "カスタム読み辞書（1行に 単語 = 読み方）",
    btn_save_gemini: "Geminiと辞書を保存",
    gemini_ready: "設定済み",
    gemini_empty: "未設定",
    public_title: "4. 外部公開API（スマホ・外部AI・ボット向け）",
    public_desc: "右のボタンで無料の公開URLを発行します。安全設計：外部からはAPIキー付きの /v1/* のみ許可され、スタジオ画面や設定は開けません。",
    btn_start_tunnel: "公開トンネル開始",
    btn_stop_tunnel: "トンネル停止",
    btn_starting_tunnel: "開始中…",
    btn_stopping_tunnel: "停止中…",
    badge_tunnel_live: "公開中",
    badge_tunnel_off: "停止中",
    label_public_url: "公開ベースURL (OpenAI互換)",
    placeholder_public_url: "「公開トンネル開始」を押すとURLが表示されます…",
    label_api_key: "シークレットAPIキー（外部アクセス必須）",
    btn_copy: "コピー",
    btn_rotate: "再発行",
    snippet_title: "4. AI連携コード例 (OpenAI SDK)",
    snippet_desc: "選択中のキャラクターと、ローカル／公開URLに自動で切り替わります。",
    btn_copy_snippet: "Pythonコードをコピー",
    tuning_title: "音声調整",
    btn_save_tuning: "保存",
    pipe_step1: "1. 読み上げ",
    pipe_step2: "2. 学習声質",
    sec_reader_title: "1. 読み上げ音声 (Edge / ローカル / Gemini)",
    sec_rvc_title: "2. キャラ声質変換 (.pth RVC)",
    label_tts_provider: "読み上げプロバイダ",
    opt_prov_edge: "Edge-TTS (無料・キー不要)",
    opt_prov_local: "ローカルオフライン (MMS · ID/EN)",
    opt_prov_gemini: "Gemini TTS (感情豊か・ID/JP/EN)",
    label_local_voice: "ローカルモデル",
    tip_local_voice: "CPUで完全オフライン動作 (Meta MMS VITS 約145MB)。",
    label_gemini_voice: "Gemini 読み上げ声",
    tip_gemini_voice: "自然なID/JP/EN発音。キー未設定や上限時は自動でEdgeへ切替。",
    label_tts_style: "話し方・感情指示（任意）",
    placeholder_tts_style: "例：明るく親しみやすいアニメ調で話す",
    out_gemini_only: "Gemini TTS音声 (.pthなし)",
    out_local_mms_only: "ローカルMMS音声 (.pthなし)",
    label_base_voice: "言語と読み上げ役",
    tip_base_voice: "言語と発音を決める下地音声です（.pth有効時はキャラ声に変換されます）。",
    label_speed: "話すスピード",
    label_edge_pitch: "下地音声の音程",
    label_rvc_pitch: "キャラ音程 (Pitch)",
    tip_rvc_pitch: "0 = 同性 · +12 = 男性→女性 · -12 = 女性→男性",
    label_index_rate: "学習声質の似せ具合 (.index)",
    label_protect: "発音のクリアさ",
    label_format: "形式",
    label_engine: "出力モード",
    opt_eng_auto: "学習モデル(.pth)を使用",
    opt_eng_edge: "Edgeのみ (.pthなし)",
    rvc_badge_on: "有効 (.pth)",
    rvc_badge_bypass: "一時オフ (Edge)",
    rvc_badge_none: ".pth未登録",
    pipe_rvc_off: "Edgeのみ",
    out_rvc_colab: "学習RVC音声 (Colab GPU)",
    out_rvc_local: "学習RVC音声 (ローカル)",
    out_edge_only: "Edge音声のみ (.pthなし)",
    modal_new_char: "新規キャラクター",
    modal_edit_char: "キャラクター編集",
    label_char_name: "キャラクター名",
    label_char_lang: "主な言語",
    label_char_desc: "ひとこと説明",
    label_char_voice: "標準ベース音声",
    label_char_color: "アイコン色",
    modal_assets_title: "RVCモデル (.pth) ＆ アイコン（任意）",
    modal_assets_desc: "Colabで学習した .pth と .index を選択してください。自分で学習したものなど信頼できるファイルのみ使用してください。",
    btn_delete_char: "削除",
    btn_cancel: "キャンセル",
    btn_save_char: "保存する",
    pause_label: "間 (ms)",
    line_placeholder: "セリフを入力",
    toast_empty_script: "先にセリフを入力してください。",
    toast_copied: "コピーしました！",
    toast_saved: "保存しました！",
    status_edge_only: "Edge準備完了・RVC任意",
    status_colab: "Edge + Colab GPU",
    status_local: "Edge + ローカルRVC",
  },
};

const SAMPLES = {
  id: "Halo semuanya! Selamat datang di KoeForge. Sekarang karakter AI kamu bisa ngomong Bahasa Indonesia dengan natural, gratis tanpa langganan.",
  ja: "こんにちは！コエフォージへようこそ。無料で自分だけのAIキャラクターボイスを作って、自由に話させることができますよ。",
  en: "Welcome to KoeForge, your free local character voice studio. Train once in Colab, then forge expressive lines in Indonesian, Japanese, or English anytime.",
};

const state = {
  uiLang: localStorage.getItem("koeforge_ui_lang") || "id",
  rvcStatus: null,
  characters: [],
  edgeVoices: [],
  geminiVoices: [],
  localVoices: [],
  activeCharId: null,
  charLangFilter: "all",
  currentTake: null,
  currentSrt: "",
  dialogLines: [],
  mediaRecorder: null,
  recordedBlob: null,
  recordTimerId: null,
  recordStartMs: 0,
  publicStatus: {
    running: false,
    api_base_url: "",
    public_api_key: "",
    cloudflared_installed: false,
  },
  audioCtx: null,
  analyser: null,
  sourceNode: null,
  rafId: null,
};

const $ = (id) => document.getElementById(id);
const t = (key) => (I18N[state.uiLang] || I18N.id)[key] || I18N.en[key] || key;

function toast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (el.hidden = true), 3200);
}

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00.0";
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(1).padStart(4, "0");
  return `${String(m).padStart(2, "0")}:${s}`;
}

async function api(path, options = {}) {
  const res = await fetch(path, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || `Request failed (${res.status})`);
  }
  return data;
}

/* ---------------- Internationalization (ID / EN / JA) ---------------- */
function applyLanguage(lang, persist = false) {
  state.uiLang = I18N[lang] ? lang : "id";
  localStorage.setItem("koeforge_ui_lang", state.uiLang);
  document.documentElement.lang = state.uiLang;

  $("uiLangSwitch")
    .querySelectorAll(".lang-btn")
    .forEach((btn) => btn.classList.toggle("is-active", btn.dataset.uiLang === state.uiLang));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && I18N[state.uiLang][key]) {
      el.textContent = t(key);
    }
  });

  $("scriptInput").placeholder = t("script_placeholder");
  $("publicBaseUrl").placeholder = t("placeholder_public_url");
  if ($("tuneTtsStyle")) $("tuneTtsStyle").placeholder = t("placeholder_tts_style");

  // Beginner Colab steps list
  const stepsEl = $("guideColabSteps");
  if (stepsEl) {
    stepsEl.innerHTML = (t("guide_steps") || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("");
  }

  if (state.rvcStatus) updateRuntimeBadge(state.rvcStatus);
  applyPublicStatus(state.publicStatus);
  updatePipelineIndicator();
  renderDialogLines();

  if (persist) {
    api("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ui_language: state.uiLang }),
    }).catch(() => {});
  }
}

/* ---------------- Initialization ---------------- */
async function init() {
  bindEvents();
  applyLanguage(state.uiLang, false);
  const FALLBACK_GEMINI = [
    { short_name: "Aoede", label: "Aoede (Warm & Natural · Female)" },
    { short_name: "Leda", label: "Leda (Youthful & Lively · Female)" },
    { short_name: "Kore", label: "Kore (Clear & Firm · Female)" },
    { short_name: "Puck", label: "Puck (Upbeat & Friendly · Male)" },
  ];
  const FALLBACK_LOCAL = [
    { short_name: "mms-ind", label: "Indonesia (Meta MMS VITS · 100% Offline)" },
    { short_name: "mms-eng", label: "English (Meta MMS VITS · 100% Offline)" },
  ];

  try {
    let outdatedServer = false;
    const [health, charsRes, voicesRes, geminiRes, localRes, settingsRes, publicRes] = await Promise.all([
      api("/api/health"),
      api("/api/characters"),
      api("/api/voices/edge"),
      api("/api/voices/gemini").catch(() => {
        outdatedServer = true;
        return { voices: FALLBACK_GEMINI };
      }),
      api("/api/voices/local").catch(() => {
        outdatedServer = true;
        return { voices: FALLBACK_LOCAL };
      }),
      api("/api/settings"),
      api("/api/public/status").catch(() => ({ running: false })),
    ]);

    $("appVersion").textContent = `v${health.version}`;
    state.rvcStatus = health.rvc;

    if (!localStorage.getItem("koeforge_ui_lang") && settingsRes.settings?.ui_language) {
      applyLanguage(settingsRes.settings.ui_language, false);
    } else {
      updateRuntimeBadge(health.rvc);
    }

    state.edgeVoices = voicesRes.voices || [];
    state.geminiVoices = geminiRes.voices || FALLBACK_GEMINI;
    state.localVoices = localRes.voices || FALLBACK_LOCAL;
    populateVoiceSelect($("tuneBaseVoice"));
    populateVoiceSelect($("charBaseVoice"));
    populateSimpleSelect($("tuneGeminiVoice"), state.geminiVoices);
    populateSimpleSelect($("tuneLocalVoice"), state.localVoices);

    if (outdatedServer) {
      toast("Server lama masih aktif — restart START-KOEFORGE.bat untuk fitur Gemini & Local MMS.");
    }

    state.characters = charsRes.characters || [];
    if (state.characters.length) {
      state.activeCharId = state.characters[0].id;
    }
    renderCharacterList();
    syncActiveCharacterUI();

    applySettingsToForm(settingsRes.settings);
    applyPublicStatus(publicRes);
    seedDefaultDialog();
    updateCharCounter();
    drawIdleWaveform();
  } catch (err) {
    $("runtimeText").textContent = "Server offline";
    toast(`Startup error: ${err.message}`);
  }
}

function updateRuntimeBadge(rvc) {
  state.rvcStatus = rvc;
  const dot = $("signalDot");
  const txt = $("runtimeText");
  dot.classList.add("is-ready");
  if (rvc?.remote_configured) {
    txt.textContent = t("status_colab");
  } else if (rvc?.local_ready) {
    txt.textContent = `${t("status_local")} (${rvc.device.toUpperCase()})`;
  } else {
    txt.textContent = t("status_edge_only");
  }
}

function populateVoiceSelect(selectEl) {
  selectEl.innerHTML = "";
  const groups = {
    id: { label: "Indonesian (ID)", items: [] },
    ja: { label: "Japanese (JP)", items: [] },
    en: { label: "English (EN)", items: [] },
    other: { label: "Other Languages", items: [] },
  };
  for (const v of state.edgeVoices) {
    (groups[v.language] || groups.other).items.push(v);
  }
  for (const key of ["id", "ja", "en", "other"]) {
    const g = groups[key];
    if (!g.items.length) continue;
    const og = document.createElement("optgroup");
    og.label = g.label;
    for (const v of g.items) {
      const opt = document.createElement("option");
      opt.value = v.short_name;
      opt.textContent = v.label;
      og.appendChild(opt);
    }
    selectEl.appendChild(og);
  }
}

function populateSimpleSelect(selectEl, items) {
  if (!selectEl) return;
  selectEl.innerHTML = "";
  for (const v of items || []) {
    const opt = document.createElement("option");
    opt.value = v.short_name;
    opt.textContent = v.label;
    selectEl.appendChild(opt);
  }
}

/* ---------------- Character Bank ---------------- */
function getActiveChar() {
  return state.characters.find((c) => c.id === state.activeCharId) || state.characters[0] || null;
}

function renderAvatarHtml(char, cls) {
  if (char.avatar_url) {
    return `<div class="${cls}" style="--char-accent:${char.accent_color || "#E5A23C"}"><img src="${char.avatar_url}" alt="${escapeHtml(char.name)}" /></div>`;
  }
  const initial = (char.name || "?").trim().charAt(0).toUpperCase();
  return `<div class="${cls}" style="--char-accent:${char.accent_color || "#E5A23C"}">${initial}</div>`;
}

function renderCharacterList() {
  const list = $("characterList");
  list.innerHTML = "";
  const filtered = state.characters.filter(
    (c) => state.charLangFilter === "all" || c.language === state.charLangFilter
  );

  for (const char of filtered) {
    const btn = document.createElement("button");
    btn.className = `char-item${char.id === state.activeCharId ? " is-selected" : ""}`;
    btn.style.setProperty("--char-accent", char.accent_color || "#E5A23C");
    const isRvc = Boolean(char.has_rvc_model);
    btn.innerHTML = `
      ${renderAvatarHtml(char, "avatar-sm")}
      <div class="char-info">
        <div class="char-name-row">
          <span class="char-name">${escapeHtml(char.name)}</span>
          <span class="tag-mini ${isRvc ? "is-rvc" : ""}">${isRvc ? "RVC" : (char.language || "id").toUpperCase()}</span>
        </div>
        <div class="char-sub">${escapeHtml(char.tagline || char.base_voice)}</div>
      </div>
    `;
    btn.addEventListener("click", () => {
      state.activeCharId = char.id;
      renderCharacterList();
      syncActiveCharacterUI();
    });
    list.appendChild(btn);
  }
}

function syncActiveCharacterUI() {
  const char = getActiveChar();
  if (!char) return;

  $("activeCharName").textContent = char.name;
  $("activeCharTagline").textContent = char.tagline || char.base_voice;
  $("activeCharLang").textContent = (char.language || "id").toUpperCase();

  const eng = $("activeCharEngine");
  if (char.has_rvc_model) {
    eng.textContent = char.has_index ? "RVC + Index" : "RVC Loaded";
    eng.classList.add("is-rvc");
  } else {
    eng.textContent = "Edge TTS";
    eng.classList.remove("is-rvc");
  }

  const av = $("activeAvatar");
  av.style.setProperty("--char-accent", char.accent_color || "#E5A23C");
  if (char.avatar_url) {
    av.innerHTML = `<img src="${char.avatar_url}" alt="${escapeHtml(char.name)}" />`;
  } else {
    av.textContent = char.name.charAt(0).toUpperCase();
  }

  $("v2vCharName").textContent = char.name;

  $("tuneTtsProvider").value = ["edge", "local", "gemini"].includes(char.tts_provider) ? char.tts_provider : "edge";
  $("tuneBaseVoice").value = char.base_voice || "id-ID-GadisNeural";
  $("tuneGeminiVoice").value = char.gemini_voice || "Aoede";
  $("tuneLocalVoice").value = char.local_voice || "mms-ind";
  $("tuneTtsStyle").value = char.tts_style || "";
  toggleReaderProviderControls();

  const speedNum = parseInt(String(char.rate || "+0%").replace("%", ""), 10) || 0;
  $("tuneSpeed").value = speedNum;
  $("valSpeed").textContent = `${speedNum >= 0 ? "+" : ""}${speedNum}%`;

  const edgePitchNum = parseInt(String(char.edge_pitch || "+0Hz").replace(/hz/i, ""), 10) || 0;
  $("tuneEdgePitch").value = edgePitchNum;
  $("valEdgePitch").textContent = `${edgePitchNum >= 0 ? "+" : ""}${edgePitchNum}Hz`;

  const rvcPitch = Number(char.rvc_pitch || 0);
  $("tuneRvcPitch").value = rvcPitch;
  $("valRvcPitch").textContent = `${rvcPitch >= 0 ? "+" : ""}${rvcPitch} st`;

  const idxRate = Number(char.index_rate ?? 0.65);
  $("tuneIndexRate").value = idxRate;
  $("valIndexRate").textContent = idxRate.toFixed(2);

  const prot = Number(char.protect ?? 0.33);
  $("tuneProtect").value = prot;
  $("valProtect").textContent = prot.toFixed(2);
  $("tuneEngine").value = char.engine === "edge" ? "edge" : "auto";
  updatePipelineIndicator();
  refreshApiSnippet();
}

function toggleReaderProviderControls() {
  const prov = $("tuneTtsProvider").value;
  $("edgeVoiceControls").hidden = prov !== "edge";
  $("localVoiceControls").hidden = prov !== "local";
  $("geminiVoiceControls").hidden = prov !== "gemini";
  if ($("speedControlGroup")) $("speedControlGroup").hidden = prov === "gemini";
  updatePipelineIndicator();
}

function updatePipelineIndicator() {
  const char = getActiveChar();
  const prov = $("tuneTtsProvider").value;
  if (prov === "gemini") {
    const gv = $("tuneGeminiVoice").value || (char ? char.gemini_voice : "Aoede") || "Aoede";
    $("pipeReaderName").textContent = `${gv} (Gemini)`;
  } else if (prov === "local") {
    const lv = $("tuneLocalVoice").value || (char ? char.local_voice : "mms-ind") || "mms-ind";
    $("pipeReaderName").textContent = lv === "mms-eng" ? "MMS EN (Offline)" : "MMS ID (Offline)";
  } else {
    const voiceVal = $("tuneBaseVoice").value || (char ? char.base_voice : "");
    const shortReader = voiceVal ? voiceVal.split("-").pop().replace("Neural", "") : "Edge";
    const langCode = voiceVal ? voiceVal.split("-")[0].toUpperCase() : "";
    $("pipeReaderName").textContent = `${shortReader}${langCode ? ` (${langCode})` : ""}`;
  }

  const engineMode = $("tuneEngine").value;
  const globalMode = $("settingRvcMode")?.value || "auto";
  const hasModel = Boolean(char && char.has_rvc_model);
  const rvcActive = hasModel && engineMode !== "edge" && globalMode !== "off";

  const node = $("pipeRvcNode");
  const stateEl = $("pipeRvcState");
  const secBadge = $("rvcSectionBadge");

  node.classList.toggle("is-rvc-on", rvcActive);
  secBadge.classList.toggle("is-rvc", rvcActive);

  if (rvcActive) {
    stateEl.textContent = `${char.name} (.pth)`;
    secBadge.textContent = t("rvc_badge_on");
  } else if (hasModel) {
    stateEl.textContent = t("pipe_rvc_off");
    secBadge.textContent = t("rvc_badge_bypass");
  } else {
    stateEl.textContent = t("pipe_rvc_off");
    secBadge.textContent = t("rvc_badge_none");
  }
}

function formatEngineLabel(engineUsed) {
  const e = String(engineUsed || "").toLowerCase();
  if (e.includes("colab")) return { text: t("out_rvc_colab"), isRvc: true };
  if (e.includes("local-rvc")) return { text: t("out_rvc_local"), isRvc: true };
  if (e.includes("local-mms")) return { text: t("out_local_mms_only"), isRvc: false };
  if (e.includes("gemini")) return { text: t("out_gemini_only"), isRvc: false };
  return { text: t("out_edge_only"), isRvc: false };
}

/* ---------------- Synthesis (Single VO) ---------------- */
async function forgeVoice() {
  const char = getActiveChar();
  const text = $("scriptInput").value.trim();
  if (!text) {
    toast(t("toast_empty_script"));
    return;
  }

  const btn = $("btnForgeVoice");
  btn.disabled = true;
  btn.querySelector(".btn-label").textContent = t("btn_forging");
  $("noticeBanner").hidden = true;

  try {
    const speedVal = Number($("tuneSpeed").value);
    const edgePitchVal = Number($("tuneEdgePitch").value);
    const res = await api("/api/synthesize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        character_id: char ? char.id : null,
        text,
        tts_provider: $("tuneTtsProvider").value,
        base_voice: $("tuneBaseVoice").value,
        gemini_voice: $("tuneGeminiVoice").value,
        local_voice: $("tuneLocalVoice").value,
        tts_style: $("tuneTtsStyle").value.trim(),
        rate: `${speedVal >= 0 ? "+" : ""}${speedVal}%`,
        edge_pitch: `${edgePitchVal >= 0 ? "+" : ""}${edgePitchVal}Hz`,
        rvc_pitch: Number($("tuneRvcPitch").value),
        index_rate: Number($("tuneIndexRate").value),
        protect: Number($("tuneProtect").value),
        engine_mode: $("tuneEngine").value,
        output_format: $("tuneFormat").value,
      }),
    });

    if (res.notice) {
      $("noticeBanner").textContent = res.notice;
      $("noticeBanner").hidden = false;
    }

    loadTakeIntoMonitor(res.take, res.srt_preview || "", true);
    toast(`${res.take.character_name} (${res.take.duration}s · ${res.take.engine_used})`);
  } catch (err) {
    toast(`Error: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.querySelector(".btn-label").textContent = t("btn_forge");
  }
}

/* ---------------- Master Monitor & Live Waveform ---------------- */
function loadTakeIntoMonitor(take, srtText = "", autoPlay = false) {
  state.currentTake = take;
  state.currentSrt = srtText;

  const engInfo = formatEngineLabel(take.engine_used);
  $("monitorTitle").textContent = `${take.character_name} · ${take.format.toUpperCase()}`;
  const metaEl = $("monitorMeta");
  metaEl.textContent = `${take.duration}s · ${engInfo.text}`;
  metaEl.classList.toggle("is-rvc-meta", engInfo.isRvc);
  $("waveformEmpty").hidden = true;

  const dlAudio = $("btnDownloadAudio");
  dlAudio.href = take.audio_url;
  dlAudio.download = take.filename;
  dlAudio.classList.remove("is-disabled");

  const dlSrt = $("btnDownloadSrt");
  const toggleSrt = $("btnToggleSrt");
  if (take.srt_url) {
    dlSrt.href = take.srt_url;
    dlSrt.download = take.srt_filename;
    dlSrt.classList.remove("is-disabled");
    toggleSrt.disabled = false;
  } else {
    dlSrt.removeAttribute("href");
    dlSrt.classList.add("is-disabled");
    toggleSrt.disabled = true;
    $("srtDrawer").hidden = true;
  }

  if (srtText) {
    $("srtDrawer").textContent = srtText;
  } else if (take.srt_url) {
    fetch(take.srt_url)
      .then((r) => (r.ok ? r.text() : ""))
      .then((txt) => {
        state.currentSrt = txt;
        $("srtDrawer").textContent = txt;
      })
      .catch(() => {});
  }

  const audio = $("masterAudio");
  audio.src = `${take.audio_url}?t=${Date.now()}`;
  $("btnPlayPause").disabled = false;
  $("seekBar").disabled = false;
  $("seekBar").value = 0;
  $("timecode").textContent = `00:00.0 / ${fmtTime(take.duration)}`;

  if (autoPlay) {
    ensureAudioVisualizer();
    audio.play().catch(() => {});
  }
}

function ensureAudioVisualizer() {
  if (state.audioCtx) {
    if (state.audioCtx.state === "suspended") state.audioCtx.resume();
    return;
  }
  const AudioContextCls = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextCls) return;
  const ctx = new AudioContextCls();
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 256;
  const source = ctx.createMediaElementSource($("masterAudio"));
  source.connect(analyser);
  analyser.connect(ctx.destination);
  state.audioCtx = ctx;
  state.analyser = analyser;
  state.sourceNode = source;
}

function drawIdleWaveform() {
  const canvas = $("waveformCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = canvas.clientWidth || 720;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#262c38";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, canvas.height / 2);
  ctx.lineTo(canvas.width, canvas.height / 2);
  ctx.stroke();
}

function startWaveformLoop() {
  cancelAnimationFrame(state.rafId);
  const canvas = $("waveformCanvas");
  const ctx = canvas.getContext("2d");

  const draw = () => {
    const audio = $("masterAudio");
    canvas.width = canvas.clientWidth || 720;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = "#1c222d";
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    if (state.analyser && !audio.paused) {
      const bins = new Uint8Array(state.analyser.frequencyBinCount);
      state.analyser.getByteFrequencyData(bins);
      const barCount = 64;
      const step = Math.max(1, Math.floor(bins.length / barCount));
      const barW = w / barCount;

      for (let i = 0; i < barCount; i++) {
        const val = bins[i * step] / 255;
        const barH = Math.max(4, val * (h - 18));
        const x = i * barW + 2;
        const y = (h - barH) / 2;
        ctx.fillStyle = val > 0.78 ? "#46b88d" : "#e5a23c";
        ctx.fillRect(x, y, Math.max(2, barW - 4), barH);
      }
      state.rafId = requestAnimationFrame(draw);
    } else {
      const barCount = 64;
      const barW = w / barCount;
      for (let i = 0; i < barCount; i++) {
        const amp = 0.14 + 0.28 * Math.abs(Math.sin(i * 0.42));
        const barH = amp * (h - 24);
        ctx.fillStyle = "#343d4d";
        ctx.fillRect(i * barW + 2, (h - barH) / 2, Math.max(2, barW - 4), barH);
      }
    }
  };
  draw();
}

/* ---------------- Multi-Character Dialog Scene ---------------- */
function seedDefaultDialog() {
  if (state.dialogLines.length || !state.characters.length) return;
  const c1 = state.characters[0]?.id || "sora-id";
  const c2 = state.characters[2]?.id || state.characters[1]?.id || c1;
  state.dialogLines = [
    { character_id: c1, text: "Kamu yakin suara ini dibuat 100% gratis di PC sendiri?", pause_ms: 350 },
    { character_id: c2, text: "Iya dong! Tinggal latih model karakter di Colab gratis, terus pakai lokal selamanya.", pause_ms: 350 },
  ];
  renderDialogLines();
}

function renderDialogLines() {
  const container = $("dialogLines");
  if (!container) return;
  container.innerHTML = "";
  const optionsHtml = state.characters
    .map((c) => `<option value="${c.id}">${escapeHtml(c.name)} (${(c.language || "id").toUpperCase()})</option>`)
    .join("");

  state.dialogLines.forEach((line, idx) => {
    const row = document.createElement("div");
    row.className = "dialog-row";
    row.innerHTML = `
      <select class="dl-char">${optionsHtml}</select>
      <textarea class="dl-text" placeholder="${escapeHtml(t("line_placeholder"))} ${idx + 1}…">${escapeHtml(line.text)}</textarea>
      <div>
        <label class="small muted">${escapeHtml(t("pause_label"))}</label>
        <input type="number" class="dl-pause" min="0" max="5000" step="50" value="${line.pause_ms}" />
      </div>
      <button class="btn-icon dl-remove" title="Remove">✕</button>
    `;
    const sel = row.querySelector(".dl-char");
    sel.value = line.character_id;
    sel.addEventListener("change", () => (line.character_id = sel.value));
    row.querySelector(".dl-text").addEventListener("input", (e) => (line.text = e.target.value));
    row.querySelector(".dl-pause").addEventListener("input", (e) => (line.pause_ms = Number(e.target.value) || 0));
    row.querySelector(".dl-remove").addEventListener("click", () => {
      state.dialogLines.splice(idx, 1);
      renderDialogLines();
    });
    container.appendChild(row);
  });
}

async function renderDialogScene() {
  const cleanLines = state.dialogLines.filter((l) => l.text.trim());
  if (!cleanLines.length) {
    toast(t("toast_empty_script"));
    return;
  }
  const btn = $("btnRenderScene");
  btn.disabled = true;
  btn.textContent = t("btn_rendering");
  $("dialogStatus").textContent = `${cleanLines.length} lines…`;
  try {
    const res = await api("/api/dialog/render", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: $("sceneTitle").value.trim() || "Dialog Scene",
        lines: cleanLines,
        output_format: $("tuneFormat").value,
        include_speaker_in_srt: $("dialogIncludeSpeaker").checked,
      }),
    });
    switchTab("studio");
    loadTakeIntoMonitor(res.take, res.srt_preview || "", true);
    if (res.notice) {
      $("noticeBanner").textContent = res.notice;
      $("noticeBanner").hidden = false;
    }
    toast(`${res.take.duration}s + SRT`);
  } catch (err) {
    toast(`Error: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = t("btn_render_scene");
    $("dialogStatus").textContent = "";
  }
}

/* ---------------- Voice-to-Voice ---------------- */
async function toggleMicRecording() {
  const btn = $("btnRecordMic");
  if (state.mediaRecorder && state.mediaRecorder.state === "recording") {
    state.mediaRecorder.stop();
    btn.textContent = t("btn_start_rec");
    clearInterval(state.recordTimerId);
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [];
    const mr = new MediaRecorder(stream);
    mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    mr.onstop = () => {
      stream.getTracks().forEach((tr) => tr.stop());
      state.recordedBlob = new Blob(chunks, { type: "audio/webm" });
      const preview = $("v2vPreviewAudio");
      preview.src = URL.createObjectURL(state.recordedBlob);
      preview.hidden = false;
      toast(t("toast_saved"));
    };
    mr.start();
    state.mediaRecorder = mr;
    state.recordStartMs = Date.now();
    btn.textContent = t("btn_stop_rec");
    state.recordTimerId = setInterval(() => {
      const sec = Math.floor((Date.now() - state.recordStartMs) / 1000);
      $("micTimer").textContent = `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
    }, 250);
  } catch (err) {
    toast(`Mic error: ${err.message}`);
  }
}

async function runVoiceToVoice() {
  const char = getActiveChar();
  if (!char) return;
  const fileInput = $("v2vFileInput");
  const audioFile = fileInput.files[0] || (state.recordedBlob ? new File([state.recordedBlob], "mic_take.webm") : null);
  if (!audioFile) {
    toast(t("toast_empty_script"));
    return;
  }
  const btn = $("btnRunV2V");
  btn.disabled = true;
  btn.textContent = t("btn_converting");
  try {
    const fd = new FormData();
    fd.append("character_id", char.id);
    fd.append("audio", audioFile);
    fd.append("rvc_pitch", $("tuneRvcPitch").value);
    fd.append("index_rate", $("tuneIndexRate").value);
    fd.append("protect", $("tuneProtect").value);
    fd.append("output_format", $("tuneFormat").value);

    const res = await api("/api/v2v", { method: "POST", body: fd });
    switchTab("studio");
    loadTakeIntoMonitor(res.take, "", true);
    if (res.notice) {
      $("noticeBanner").textContent = res.notice;
      $("noticeBanner").hidden = false;
    }
    toast(`${res.take.character_name} (${res.take.engine_used})`);
  } catch (err) {
    toast(`Error: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = t("btn_run_v2v");
  }
}

/* ---------------- Character Modal & Settings ---------------- */
function openCharacterModal(char = null) {
  $("charForm").reset();
  if (char) {
    $("modalTitle").textContent = `${t("modal_edit_char")}: ${char.name}`;
    $("editCharId").value = char.id;
    $("charName").value = char.name;
    $("charLang").value = char.language || "id";
    $("charTagline").value = char.tagline || "";
    $("charBaseVoice").value = char.base_voice || "id-ID-GadisNeural";
    $("charAccent").value = char.accent_color || "#E5A23C";
    $("btnDeleteChar").hidden = false;
  } else {
    $("modalTitle").textContent = t("modal_new_char");
    $("editCharId").value = "";
    $("charLang").value = "id";
    $("charBaseVoice").value = "id-ID-GadisNeural";
    $("charAccent").value = "#E5A23C";
    $("btnDeleteChar").hidden = true;
  }
  $("charModal").hidden = false;
}

async function saveCharacterForm(e) {
  e.preventDefault();
  const editId = $("editCharId").value;
  const payload = {
    name: $("charName").value.trim(),
    language: $("charLang").value,
    tagline: $("charTagline").value.trim() || "Custom Character Voice",
    base_voice: $("charBaseVoice").value,
    accent_color: $("charAccent").value,
  };

  try {
    const res = editId
      ? await api(`/api/characters/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      : await api("/api/characters", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

    let char = res.character;
    const pth = $("filePth").files[0];
    const idx = $("fileIndex").files[0];
    const av = $("fileAvatar").files[0];
    if (pth || idx || av) {
      const fd = new FormData();
      if (pth) fd.append("model_pth", pth);
      if (idx) fd.append("model_index", idx);
      if (av) fd.append("avatar", av);
      const up = await api(`/api/characters/${char.id}/assets`, { method: "POST", body: fd });
      char = up.character;
    }

    const charsRes = await api("/api/characters");
    state.characters = charsRes.characters;
    state.activeCharId = char.id;
    renderCharacterList();
    syncActiveCharacterUI();
    renderDialogLines();
    $("charModal").hidden = true;
    toast(`${t("toast_saved")} (${char.name})`);
  } catch (err) {
    toast(err.message);
  }
}

async function saveTuningToCharacter() {
  const char = getActiveChar();
  if (!char) return;
  const speedVal = Number($("tuneSpeed").value);
  const edgePitchVal = Number($("tuneEdgePitch").value);
  const selectedEngine = $("tuneEngine").value === "edge" ? "edge" : (char.has_rvc_model ? "rvc" : "edge");
  try {
    await api(`/api/characters/${char.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: char.name,
        tagline: char.tagline,
        language: char.language,
        tts_provider: $("tuneTtsProvider").value,
        base_voice: $("tuneBaseVoice").value,
        gemini_voice: $("tuneGeminiVoice").value,
        local_voice: $("tuneLocalVoice").value,
        tts_style: $("tuneTtsStyle").value.trim(),
        accent_color: char.accent_color,
        engine: selectedEngine,
        rate: `${speedVal >= 0 ? "+" : ""}${speedVal}%`,
        edge_pitch: `${edgePitchVal >= 0 ? "+" : ""}${edgePitchVal}Hz`,
        rvc_pitch: Number($("tuneRvcPitch").value),
        index_rate: Number($("tuneIndexRate").value),
        protect: Number($("tuneProtect").value),
      }),
    });
    const charsRes = await api("/api/characters");
    state.characters = charsRes.characters;
    renderCharacterList();
    syncActiveCharacterUI();
    toast(t("toast_saved"));
  } catch (err) {
    toast(err.message);
  }
}

function applySettingsToForm(s) {
  if (!s) return;
  $("settingRvcMode").value = s.rvc_mode || "auto";
  $("settingWorkerUrl").value = s.remote_worker_url || "";
  $("settingWorkerToken").value = s.remote_worker_token || "";
  $("settingGeminiKey").value = s.gemini_api_key || "";
  $("settingGeminiModel").value = s.gemini_tts_model || "gemini-2.5-flash-preview-tts";

  const dict = s.pronunciation_dict || {};
  $("settingPronDict").value = Object.entries(dict)
    .map(([k, v]) => `${k} = ${v}`)
    .join("\n");

  const badge = $("geminiStatusBadge");
  const hasKey = Boolean((s.gemini_api_key || "").trim());
  badge.textContent = hasKey ? t("gemini_ready") : t("gemini_empty");
  badge.classList.toggle("is-rvc", hasKey);
}

function parsePronDictText(raw) {
  const out = {};
  for (const line of String(raw || "").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const sep = trimmed.includes("=") ? "=" : trimmed.includes("->") ? "->" : null;
    if (!sep) continue;
    const [left, ...rest] = trimmed.split(sep);
    const k = left.trim();
    const v = rest.join(sep).trim();
    if (k && v) out[k] = v;
  }
  return out;
}

async function saveGeminiAndPronDict() {
  try {
    const pronDict = parsePronDictText($("settingPronDict").value);
    const res = await api("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        gemini_api_key: $("settingGeminiKey").value.trim(),
        gemini_tts_model: $("settingGeminiModel").value,
        pronunciation_dict: pronDict,
      }),
    });
    applySettingsToForm(res.settings);
    $("geminiFeedback").textContent = t("toast_saved");
    setTimeout(() => ($("geminiFeedback").textContent = ""), 2200);
  } catch (err) {
    toast(err.message);
  }
}

function applyPublicStatus(pub) {
  if (!pub) return;
  state.publicStatus = pub;
  const badge = $("publicTunnelBadge");
  const btn = $("btnToggleTunnel");
  const urlInput = $("publicBaseUrl");
  const copyUrlBtn = $("btnCopyPublicUrl");
  const keyInput = $("publicApiKey");

  keyInput.value = pub.public_api_key || "";
  if (pub.running && pub.api_base_url) {
    badge.textContent = t("badge_tunnel_live");
    badge.classList.add("is-rvc");
    btn.textContent = t("btn_stop_tunnel");
    btn.classList.remove("btn-primary");
    btn.classList.add("btn-danger");
    urlInput.value = pub.api_base_url;
    copyUrlBtn.disabled = false;
  } else {
    badge.textContent = t("badge_tunnel_off");
    badge.classList.remove("is-rvc");
    btn.textContent = t("btn_start_tunnel");
    btn.classList.remove("btn-danger");
    btn.classList.add("btn-primary");
    urlInput.value = "";
    copyUrlBtn.disabled = true;
  }
  refreshApiSnippet();
}

function refreshApiSnippet() {
  const snippetEl = $("apiSnippet");
  if (!snippetEl) return;
  const char = getActiveChar();
  const voiceId = char ? char.id : "sora-id";
  const isPublic = Boolean(state.publicStatus?.running && state.publicStatus?.api_base_url);
  const baseUrl = isPublic ? state.publicStatus.api_base_url : `${window.location.origin}/v1`;
  const apiKey = isPublic ? state.publicStatus.public_api_key || "YOUR_KOEFORGE_KEY" : "local";

  snippetEl.textContent = `from openai import OpenAI

client = OpenAI(base_url="${baseUrl}", api_key="${apiKey}")
response = client.audio.speech.create(
    model="koeforge-v1",
    voice="${voiceId}",
    input="Halo! Ini suara karakter AI gratis dari KoeForge.",
    response_format="wav",
)
response.stream_to_file("vo_output.wav")`;
}

async function togglePublicTunnel() {
  const btn = $("btnToggleTunnel");
  const isRunning = Boolean(state.publicStatus?.running);
  btn.disabled = true;
  btn.textContent = isRunning ? t("btn_stopping_tunnel") : t("btn_starting_tunnel");
  try {
    const res = await api(isRunning ? "/api/public/tunnel/stop" : "/api/public/tunnel/start", {
      method: "POST",
    });
    applyPublicStatus(res);
    toast(isRunning ? t("badge_tunnel_off") : `OK: ${res.api_base_url}`);
  } catch (err) {
    toast(`Tunnel error: ${err.message}`);
    applyPublicStatus(state.publicStatus);
  } finally {
    btn.disabled = false;
  }
}

async function rotatePublicApiKey() {
  try {
    const res = await api("/api/public/rotate-key", { method: "POST" });
    state.publicStatus.public_api_key = res.public_api_key;
    applyPublicStatus(state.publicStatus);
    toast(t("toast_saved"));
  } catch (err) {
    toast(err.message);
  }
}

async function saveSettings() {
  try {
    const res = await api("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rvc_mode: $("settingRvcMode").value,
        remote_worker_url: $("settingWorkerUrl").value.trim(),
        remote_worker_token: $("settingWorkerToken").value.trim(),
      }),
    });
    updateRuntimeBadge(res.rvc);
    $("settingsFeedback").textContent = t("toast_saved");
    setTimeout(() => ($("settingsFeedback").textContent = ""), 2200);
  } catch (err) {
    toast(err.message);
  }
}

/* ---------------- Navigation & Event Bindings ---------------- */
function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((b) => {
    const active = b.dataset.tab === tabName;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".workspace-panel").forEach((p) => {
    p.classList.toggle("is-active", p.id === `panel-${tabName}`);
  });
}

function updateCharCounter() {
  const len = $("scriptInput").value.length;
  $("charCounter").textContent = `${len} chars`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function bindEvents() {
  $("uiLangSwitch").addEventListener("click", (e) => {
    const btn = e.target.closest(".lang-btn");
    if (!btn) return;
    applyLanguage(btn.dataset.uiLang, true);
  });

  document.querySelectorAll(".tab-btn").forEach((btn) =>
    btn.addEventListener("click", () => switchTab(btn.dataset.tab))
  );

  $("charLangFilter").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.charLangFilter = chip.dataset.lang;
    $("charLangFilter").querySelectorAll(".chip").forEach((c) => c.classList.toggle("is-active", c === chip));
    renderCharacterList();
  });

  document.querySelectorAll(".pill-btn").forEach((b) =>
    b.addEventListener("click", () => {
      $("scriptInput").value = SAMPLES[b.dataset.sample] || "";
      updateCharCounter();
    })
  );

  $("scriptInput").addEventListener("input", updateCharCounter);
  $("scriptInput").addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      forgeVoice();
    }
  });
  $("btnForgeVoice").addEventListener("click", forgeVoice);

  const audio = $("masterAudio");
  $("btnPlayPause").addEventListener("click", () => {
    ensureAudioVisualizer();
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  });
  audio.addEventListener("play", () => {
    $("btnPlayPause").textContent = "❚❚";
    startWaveformLoop();
  });
  audio.addEventListener("pause", () => {
    $("btnPlayPause").textContent = "▶";
    startWaveformLoop();
  });
  audio.addEventListener("ended", () => {
    $("btnPlayPause").textContent = "▶";
    $("seekBar").value = 1000;
  });
  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    $("seekBar").value = Math.round((audio.currentTime / audio.duration) * 1000);
    $("timecode").textContent = `${fmtTime(audio.currentTime)} / ${fmtTime(audio.duration)}`;
  });
  $("seekBar").addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (Number($("seekBar").value) / 1000) * audio.duration;
  });

  $("btnToggleSrt").addEventListener("click", () => {
    const drawer = $("srtDrawer");
    drawer.hidden = !drawer.hidden;
    if (!drawer.hidden && state.currentSrt) {
      drawer.textContent = state.currentSrt;
    }
  });

  $("tuneSpeed").addEventListener("input", (e) => {
    const v = Number(e.target.value);
    $("valSpeed").textContent = `${v >= 0 ? "+" : ""}${v}%`;
  });
  $("tuneEdgePitch").addEventListener("input", (e) => {
    const v = Number(e.target.value);
    $("valEdgePitch").textContent = `${v >= 0 ? "+" : ""}${v}Hz`;
  });
  $("tuneRvcPitch").addEventListener("input", (e) => {
    const v = Number(e.target.value);
    $("valRvcPitch").textContent = `${v >= 0 ? "+" : ""}${v} st`;
  });
  $("tuneIndexRate").addEventListener("input", (e) => {
    $("valIndexRate").textContent = Number(e.target.value).toFixed(2);
  });
  $("tuneProtect").addEventListener("input", (e) => {
    $("valProtect").textContent = Number(e.target.value).toFixed(2);
  });
  $("tuneTtsProvider").addEventListener("change", toggleReaderProviderControls);
  $("tuneBaseVoice").addEventListener("change", updatePipelineIndicator);
  $("tuneGeminiVoice").addEventListener("change", updatePipelineIndicator);
  $("tuneLocalVoice").addEventListener("change", updatePipelineIndicator);
  $("tuneEngine").addEventListener("change", updatePipelineIndicator);
  $("settingRvcMode").addEventListener("change", updatePipelineIndicator);
  $("btnSaveTuning").addEventListener("click", saveTuningToCharacter);
  $("btnSaveGeminiPron").addEventListener("click", saveGeminiAndPronDict);

  $("btnNewChar").addEventListener("click", () => openCharacterModal(null));
  $("btnEditActiveChar").addEventListener("click", () => openCharacterModal(getActiveChar()));
  $("btnCloseModal").addEventListener("click", () => ($("charModal").hidden = true));
  $("btnCancelModal").addEventListener("click", () => ($("charModal").hidden = true));
  $("charForm").addEventListener("submit", saveCharacterForm);
  $("btnDeleteChar").addEventListener("click", async () => {
    const id = $("editCharId").value;
    if (!id) return;
    try {
      await api(`/api/characters/${id}`, { method: "DELETE" });
      const charsRes = await api("/api/characters");
      state.characters = charsRes.characters;
      state.activeCharId = state.characters[0]?.id || null;
      renderCharacterList();
      syncActiveCharacterUI();
      $("charModal").hidden = true;
      toast(t("toast_saved"));
    } catch (err) {
      toast(err.message);
    }
  });

  $("btnImportZip").addEventListener("click", () => $("zipFileInput").click());
  $("zipFileInput").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("bundle", file);
    try {
      const res = await api("/api/characters/import-zip", { method: "POST", body: fd });
      const charsRes = await api("/api/characters");
      state.characters = charsRes.characters;
      state.activeCharId = res.character.id;
      renderCharacterList();
      syncActiveCharacterUI();
      toast(`${t("toast_saved")} (${res.character.name})`);
    } catch (err) {
      toast(`Import error: ${err.message}`);
    } finally {
      e.target.value = "";
    }
  });

  $("btnAddDialogLine").addEventListener("click", () => {
    const fallbackId = state.characters[0]?.id || "sora-id";
    state.dialogLines.push({ character_id: fallbackId, text: "", pause_ms: 350 });
    renderDialogLines();
  });
  $("btnRenderScene").addEventListener("click", renderDialogScene);

  $("btnRecordMic").addEventListener("click", toggleMicRecording);
  $("btnRunV2V").addEventListener("click", runVoiceToVoice);

  $("btnSaveSettings").addEventListener("click", saveSettings);
  $("btnToggleTunnel").addEventListener("click", togglePublicTunnel);
  $("btnRotateApiKey").addEventListener("click", rotatePublicApiKey);
  $("btnCopyPublicUrl").addEventListener("click", () => {
    const val = $("publicBaseUrl").value;
    if (val) navigator.clipboard.writeText(val).then(() => toast(t("toast_copied")));
  });
  $("btnCopyApiKey").addEventListener("click", () => {
    const val = $("publicApiKey").value;
    if (val) navigator.clipboard.writeText(val).then(() => toast(t("toast_copied")));
  });
  $("btnCopyApi").addEventListener("click", () => {
    navigator.clipboard.writeText($("apiSnippet").textContent).then(() => toast(t("toast_copied")));
  });
}

init();
