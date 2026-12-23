/* KoeForge Studio v2.0 Controller (Minimalist + Honest Status + ID / EN / JA) */
const I18N = {
  id: {
    tab_studio: "Studio Suara",
    tab_dialog: "Dialog",
    tab_v2v: "Ubah Suara",
    tab_colab: "Pengaturan & API",
    characters_title: "Karakter",
    btn_import_zip: "Import ZIP",
    btn_new_char: "+ Baru",
    filter_all: "Semua",
    btn_edit_char: "Edit & .pth",
    composer_hint: "Ketik teks (ID / JP / EN)",
    sample_id: "Contoh ID",
    sample_jp: "Contoh JP",
    sample_en: "Contoh EN",
    script_placeholder: "Ketik dialog di sini… (Ctrl+Enter)",
    btn_forge: "Buat suara",
    btn_forging: "Memproses…",
    monitor_title: "Hasil audio",
    monitor_ready: "Siap",
    btn_preview_srt: "SRT",
    btn_dl_srt: "Unduh SRT",
    btn_dl_audio: "Unduh Audio",
    waveform_empty: "Audio waveform",
    dialog_title: "Dialog multi-karakter",
    dialog_desc: "Gabungkan beberapa karakter ke 1 audio + SRT.",
    btn_add_line: "+ Baris",
    btn_render_scene: "Gabungkan",
    btn_rendering: "Memproses…",
    dialog_include_speaker: "Sertakan nama karakter di SRT",
    v2v_title: "Ubah suara jadi karakter",
    v2v_desc: "Rekam mic atau upload audio untuk dikonversi ke model .pth.",
    v2v_rec_title: "1. Rekam mikrofon",
    btn_start_rec: "Mulai rekam",
    btn_stop_rec: "Berhenti",
    v2v_file_title: "2. Atau pilih file audio",
    v2v_target_label: "Target:",
    btn_run_v2v: "Konversi suara",
    btn_converting: "Memproses…",
    settings_title: "Pengaturan & API",
    btn_refresh_status: "↻ Cek status",
    st_local_rvc: "RVC Lokal (CPU)",
    st_local_mms: "Local Indo (MMS)",
    st_colab: "Colab Cloud",
    st_gemini: "Gemini TTS",
    st_installed: "Terinstall",
    st_not_installed: "Belum install",
    st_online: "Online",
    st_offline: "Mati / Offline",
    st_empty: "Kosong",
    st_active: "Aktif",
    sub_engine: "Mesin & Colab",
    sub_public: "API Publik",
    sub_gemini: "Gemini & Kamus",
    pick_compute_label: "Pilih tempat proses suara karakter (.pth)",
    mode_cpu_title: "CPU Lokal",
    mode_cpu_sub: "Offline di PC sendiri",
    mode_cloud_title: "Colab Cloud",
    mode_cloud_sub: "GPU T4 gratis via URL",
    mode_edge_title: "Edge Cepat",
    mode_edge_sub: "Tanpa RVC (.pth)",
    label_worker_url: "URL Colab Worker",
    label_worker_token: "Token Worker",
    btn_save_colab: "Simpan URL Colab",
    colab_shortcuts_title: "Google Colab (Gratis GPU T4)",
    colab_shortcuts_sub: "Upload 3–10 menit audio → unduh .koeforge.zip → Import ZIP di kiri.",
    btn_open_trainer: "Latih Karakter",
    btn_open_worker: "GPU Worker",
    public_title: "API untuk luar PC (Discord / HP / Bot)",
    btn_start_tunnel: "Nyalakan Tunnel Publik",
    btn_stop_tunnel: "Matikan Tunnel",
    btn_starting_tunnel: "Menyalakan…",
    btn_stopping_tunnel: "Mematikan…",
    badge_tunnel_live: "Publik Aktif",
    badge_tunnel_off: "Offline",
    label_public_url: "Base URL (OpenAI-Compatible)",
    placeholder_public_url: "Klik Nyalakan Tunnel…",
    label_api_key: "Secret API Key",
    btn_copy: "Salin",
    btn_rotate: "Ganti",
    snippet_title: "Contoh Python (OpenAI SDK)",
    btn_copy_snippet: "Salin kode",
    gemini_card_title: "Gemini TTS & Kamus Ejaan",
    btn_get_gemini_key: "Ambil API Key Gratis",
    label_gemini_key: "Google AI Studio Key",
    label_gemini_model: "Model",
    label_pron_dict: "Kamus Ejaan (kata = cara baca)",
    btn_save_gemini: "Simpan",
    tuning_title: "Pengaturan suara",
    btn_save_tuning: "Simpan",
    pipe_step1: "1. Pembaca",
    pipe_step2: "2. Suara",
    label_tts_provider: "Provider pembaca",
    opt_prov_edge: "Edge-TTS (Cepat · Online)",
    opt_prov_local: "Local Offline (MMS · ID/EN)",
    opt_prov_gemini: "Gemini TTS (Ekspresif)",
    label_base_voice: "Suara pembaca",
    label_local_voice: "Model offline",
    label_gemini_voice: "Suara Gemini",
    label_tts_style: "Gaya bicara",
    placeholder_tts_style: "mis. Santai & ceria",
    label_rvc_pitch: "Pitch karakter",
    label_engine: "Mode output",
    opt_eng_auto: "Pakai Epoch (.pth)",
    opt_eng_edge: "Pembaca saja (tanpa .pth)",
    adv_summary: "Pengaturan lanjutan",
    label_speed: "Kecepatan",
    label_edge_pitch: "Nada dasar (Edge)",
    label_index_rate: "Kemiripan (.index)",
    label_protect: "Kejelasan",
    label_format: "Format",
    pipe_rvc_off: "Tanpa .pth",
    out_rvc_colab: "Epoch RVC · Colab Cloud",
    out_rvc_local: "Epoch RVC · CPU Lokal",
    out_local_mms_only: "Local MMS (Offline)",
    out_gemini_only: "Gemini TTS",
    out_edge_only: "Edge-TTS",
    top_cpu: "RVC · CPU Lokal",
    top_cuda: "RVC · GPU Lokal",
    top_cloud: "RVC · Colab Cloud",
    top_cloud_off: "Colab Cloud · Mati",
    top_off: "Mode Edge Cepat",
    top_missing: "RVC Belum Siap",
    modal_new_char: "Karakter baru",
    modal_edit_char: "Edit karakter",
    label_char_name: "Nama karakter",
    label_char_lang: "Bahasa utama",
    label_char_desc: "Deskripsi singkat",
    label_char_voice: "Suara pembaca default",
    label_char_color: "Warna ikon",
    modal_assets_title: "Model RVC (.pth) & Avatar (opsional)",
    btn_delete_char: "Hapus",
    btn_cancel: "Batal",
    btn_save_char: "Simpan",
    pause_label: "Jeda (ms)",
    line_placeholder: "Dialog",
    toast_empty_script: "Tulis teks dulu.",
    toast_copied: "Disalin!",
    toast_saved: "Tersimpan!",
  },
  en: {
    tab_studio: "Voice Studio",
    tab_dialog: "Dialog",
    tab_v2v: "Voice-to-Voice",
    tab_colab: "Settings & API",
    characters_title: "Characters",
    btn_import_zip: "Import ZIP",
    btn_new_char: "+ New",
    filter_all: "All",
    btn_edit_char: "Edit & .pth",
    composer_hint: "Write text (ID / JP / EN)",
    sample_id: "Sample ID",
    sample_jp: "Sample JP",
    sample_en: "Sample EN",
    script_placeholder: "Type script here… (Ctrl+Enter)",
    btn_forge: "Generate",
    btn_forging: "Working…",
    monitor_title: "Audio output",
    monitor_ready: "Ready",
    btn_preview_srt: "SRT",
    btn_dl_srt: "Download SRT",
    btn_dl_audio: "Download Audio",
    waveform_empty: "Audio waveform",
    dialog_title: "Multi-character dialog",
    dialog_desc: "Stitch multiple characters into one audio + SRT.",
    btn_add_line: "+ Line",
    btn_render_scene: "Render",
    btn_rendering: "Rendering…",
    dialog_include_speaker: "Include character names in SRT",
    v2v_title: "Voice-to-Voice",
    v2v_desc: "Record mic or upload audio to convert with your .pth model.",
    v2v_rec_title: "1. Microphone",
    btn_start_rec: "Record",
    btn_stop_rec: "Stop",
    v2v_file_title: "2. Or audio file",
    v2v_target_label: "Target:",
    btn_run_v2v: "Convert voice",
    btn_converting: "Converting…",
    settings_title: "Settings & API",
    btn_refresh_status: "↻ Check status",
    st_local_rvc: "Local RVC (CPU)",
    st_local_mms: "Local ID (MMS)",
    st_colab: "Colab Cloud",
    st_gemini: "Gemini TTS",
    st_installed: "Installed",
    st_not_installed: "Not installed",
    st_online: "Online",
    st_offline: "Offline",
    st_empty: "Not set",
    st_active: "Active",
    sub_engine: "Engine & Colab",
    sub_public: "Public API",
    sub_gemini: "Gemini & Dict",
    pick_compute_label: "Choose where .pth character voices run",
    mode_cpu_title: "Local CPU",
    mode_cpu_sub: "Offline on your PC",
    mode_cloud_title: "Colab Cloud",
    mode_cloud_sub: "Free T4 GPU via URL",
    mode_edge_title: "Fast Edge",
    mode_edge_sub: "Skip RVC (.pth)",
    label_worker_url: "Colab Worker URL",
    label_worker_token: "Worker Token",
    btn_save_colab: "Save Colab URL",
    colab_shortcuts_title: "Google Colab (Free T4 GPU)",
    colab_shortcuts_sub: "Upload 3–10 min audio → download .koeforge.zip → Import ZIP on the left.",
    btn_open_trainer: "Train Character",
    btn_open_worker: "GPU Worker",
    public_title: "Public API (Discord / Mobile / Bot)",
    btn_start_tunnel: "Start Public Tunnel",
    btn_stop_tunnel: "Stop Tunnel",
    btn_starting_tunnel: "Starting…",
    btn_stopping_tunnel: "Stopping…",
    badge_tunnel_live: "Public Live",
    badge_tunnel_off: "Offline",
    label_public_url: "Base URL (OpenAI-Compatible)",
    placeholder_public_url: "Click Start Public Tunnel…",
    label_api_key: "Secret API Key",
    btn_copy: "Copy",
    btn_rotate: "Rotate",
    snippet_title: "Python Example (OpenAI SDK)",
    btn_copy_snippet: "Copy code",
    gemini_card_title: "Gemini TTS & Pronunciation",
    btn_get_gemini_key: "Get Free API Key",
    label_gemini_key: "Google AI Studio Key",
    label_gemini_model: "Model",
    label_pron_dict: "Pronunciation (word = spoken)",
    btn_save_gemini: "Save",
    tuning_title: "Voice tuning",
    btn_save_tuning: "Save",
    pipe_step1: "1. Reader",
    pipe_step2: "2. Voice",
    label_tts_provider: "Speech provider",
    opt_prov_edge: "Edge-TTS (Fast · Online)",
    opt_prov_local: "Local Offline (MMS · ID/EN)",
    opt_prov_gemini: "Gemini TTS (Expressive)",
    label_base_voice: "Reader voice",
    label_local_voice: "Offline model",
    label_gemini_voice: "Gemini voice",
    label_tts_style: "Speaking style",
    placeholder_tts_style: "e.g. Cheerful & casual",
    label_rvc_pitch: "Character pitch",
    label_engine: "Output mode",
    opt_eng_auto: "Use Epoch (.pth)",
    opt_eng_edge: "Reader only (no .pth)",
    adv_summary: "Advanced",
    label_speed: "Speed",
    label_edge_pitch: "Base pitch (Edge)",
    label_index_rate: "Similarity (.index)",
    label_protect: "Clarity",
    label_format: "Format",
    pipe_rvc_off: "No .pth",
    out_rvc_colab: "Epoch RVC · Colab Cloud",
    out_rvc_local: "Epoch RVC · Local CPU",
    out_local_mms_only: "Local MMS (Offline)",
    out_gemini_only: "Gemini TTS",
    out_edge_only: "Edge-TTS",
    top_cpu: "RVC · Local CPU",
    top_cuda: "RVC · Local GPU",
    top_cloud: "RVC · Colab Cloud",
    top_cloud_off: "Colab Cloud · Offline",
    top_off: "Fast Edge Mode",
    top_missing: "RVC Not Ready",
    modal_new_char: "New character",
    modal_edit_char: "Edit character",
    label_char_name: "Character name",
    label_char_lang: "Language",
    label_char_desc: "Short description",
    label_char_voice: "Default reader",
    label_char_color: "Accent color",
    modal_assets_title: "RVC Model (.pth) & Avatar (optional)",
    btn_delete_char: "Delete",
    btn_cancel: "Cancel",
    btn_save_char: "Save",
    pause_label: "Pause (ms)",
    line_placeholder: "Line",
    toast_empty_script: "Enter text first.",
    toast_copied: "Copied!",
    toast_saved: "Saved!",
  },
  ja: {
    tab_studio: "音声スタジオ",
    tab_dialog: "会話",
    tab_v2v: "声質変換",
    tab_colab: "設定＆API",
    characters_title: "キャラクター",
    btn_import_zip: "ZIP読込",
    btn_new_char: "+ 新規",
    filter_all: "すべて",
    btn_edit_char: "編集 / .pth",
    composer_hint: "セリフを入力 (ID / JP / EN)",
    sample_id: "例文 ID",
    sample_jp: "例文 JP",
    sample_en: "例文 EN",
    script_placeholder: "セリフを入力… (Ctrl+Enter)",
    btn_forge: "音声を生成",
    btn_forging: "生成中…",
    monitor_title: "再生プレイヤー",
    monitor_ready: "準備完了",
    btn_preview_srt: "SRT",
    btn_dl_srt: "SRT保存",
    btn_dl_audio: "音声保存",
    waveform_empty: "音声波形",
    dialog_title: "複数キャラ会話",
    dialog_desc: "複数キャラを1本の音声＋SRTに結合します。",
    btn_add_line: "+ 追加",
    btn_render_scene: "書き出す",
    btn_rendering: "処理中…",
    dialog_include_speaker: "SRTにキャラ名を入れる",
    v2v_title: "声質変換",
    v2v_desc: "録音または音声ファイルを .pth キャラ声に変換します。",
    v2v_rec_title: "1. マイク録音",
    btn_start_rec: "録音",
    btn_stop_rec: "停止",
    v2v_file_title: "2. または音声ファイル",
    v2v_target_label: "変換先:",
    btn_run_v2v: "変換する",
    btn_converting: "変換中…",
    settings_title: "設定＆API",
    btn_refresh_status: "↻ 状態確認",
    st_local_rvc: "ローカルRVC (CPU)",
    st_local_mms: "ローカルID (MMS)",
    st_colab: "Colabクラウド",
    st_gemini: "Gemini TTS",
    st_installed: "導入済み",
    st_not_installed: "未導入",
    st_online: "オンライン",
    st_offline: "停止中",
    st_empty: "未設定",
    st_active: "有効",
    sub_engine: "エンジン＆Colab",
    sub_public: "公開API",
    sub_gemini: "Gemini＆辞書",
    pick_compute_label: ".pth 音声変換の実行場所を選択",
    mode_cpu_title: "ローカルCPU",
    mode_cpu_sub: "PC内で完全オフライン",
    mode_cloud_title: "Colabクラウド",
    mode_cloud_sub: "無料T4 GPU (URL経由)",
    mode_edge_title: "Edge高速",
    mode_edge_sub: "RVC (.pth) なし",
    label_worker_url: "ColabワーカーURL",
    label_worker_token: "認証トークン",
    btn_save_colab: "Colab URLを保存",
    colab_shortcuts_title: "Google Colab (無料T4 GPU)",
    colab_shortcuts_sub: "3〜10分の音声で学習 → .koeforge.zip を左のZIP読込へ。",
    btn_open_trainer: "キャラ学習",
    btn_open_worker: "GPUワーカー",
    public_title: "外部公開API (Discord / スマホ / Bot)",
    btn_start_tunnel: "公開トンネル開始",
    btn_stop_tunnel: "停止",
    btn_starting_tunnel: "開始中…",
    btn_stopping_tunnel: "停止中…",
    badge_tunnel_live: "公開中",
    badge_tunnel_off: "停止中",
    label_public_url: "ベースURL (OpenAI互換)",
    placeholder_public_url: "公開トンネル開始を押す…",
    label_api_key: "シークレットAPIキー",
    btn_copy: "コピー",
    btn_rotate: "再発行",
    snippet_title: "Python例 (OpenAI SDK)",
    btn_copy_snippet: "コピー",
    gemini_card_title: "Gemini TTS ＆ 読み辞書",
    btn_get_gemini_key: "無料APIキー取得",
    label_gemini_key: "Google AI Studioキー",
    label_gemini_model: "モデル",
    label_pron_dict: "読み辞書 (単語 = 読み方)",
    btn_save_gemini: "保存",
    tuning_title: "音声調整",
    btn_save_tuning: "保存",
    pipe_step1: "1. 読み上げ",
    pipe_step2: "2. 声質",
    label_tts_provider: "読み上げエンジン",
    opt_prov_edge: "Edge-TTS (高速)",
    opt_prov_local: "ローカル (MMS · ID/EN)",
    opt_prov_gemini: "Gemini TTS (表現豊か)",
    label_base_voice: "読み上げ音声",
    label_local_voice: "ローカルモデル",
    label_gemini_voice: "Gemini音声",
    label_tts_style: "話し方指示",
    placeholder_tts_style: "例：明るく親しみやすく",
    label_rvc_pitch: "キャラ音程",
    label_engine: "出力モード",
    opt_eng_auto: "学習モデル(.pth)",
    opt_eng_edge: "読み上げのみ",
    adv_summary: "詳細設定",
    label_speed: "速度",
    label_edge_pitch: "下地音程 (Edge)",
    label_index_rate: "似せ具合 (.index)",
    label_protect: "発音保護",
    label_format: "形式",
    pipe_rvc_off: ".pthなし",
    out_rvc_colab: "学習RVC · Colabクラウド",
    out_rvc_local: "学習RVC · ローカルCPU",
    out_local_mms_only: "ローカルMMS (オフライン)",
    out_gemini_only: "Gemini TTS",
    out_edge_only: "Edge-TTS",
    top_cpu: "RVC · ローカルCPU",
    top_cuda: "RVC · ローカルGPU",
    top_cloud: "RVC · Colabクラウド",
    top_cloud_off: "Colabクラウド · 停止中",
    top_off: "Edge高速モード",
    top_missing: "RVC未準備",
    modal_new_char: "新規キャラ",
    modal_edit_char: "キャラ編集",
    label_char_name: "キャラ名",
    label_char_lang: "言語",
    label_char_desc: "説明",
    label_char_voice: "標準読み上げ",
    label_char_color: "アイコン色",
    modal_assets_title: "RVCモデル (.pth) ＆ アイコン",
    btn_delete_char: "削除",
    btn_cancel: "キャンセル",
    btn_save_char: "保存",
    pause_label: "間 (ms)",
    line_placeholder: "セリフ",
    toast_empty_script: "セリフを入力してください。",
    toast_copied: "コピーしました！",
    toast_saved: "保存しました！",
  },
};

const SAMPLES = {
  id: "Halo semuanya! Selamat datang di KoeForge. Sekarang karakter AI kamu bisa ngomong Bahasa Indonesia dengan natural, gratis tanpa langganan.",
  ja: "こんにちは！コエフォージへようこそ。無料で自分だけのAIキャラクターボイスを作って、自由に話させることができますよ。",
  en: "Welcome to KoeForge, your free local character voice studio. Train once in Colab, then forge expressive lines anytime.",
};

const state = {
  uiLang: localStorage.getItem("koeforge_ui_lang") || "id",
  sysStatus: null,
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
  publicStatus: { running: false, api_base_url: "", public_api_key: "" },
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
  toast._t = setTimeout(() => (el.hidden = true), 3000);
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
  if (!res.ok) throw new Error(data.detail || `HTTP ${res.status}`);
  return data;
}

/* ---------------- Language ---------------- */
function applyLanguage(lang, persist = false) {
  state.uiLang = I18N[lang] ? lang : "id";
  localStorage.setItem("koeforge_ui_lang", state.uiLang);
  document.documentElement.lang = state.uiLang;

  $("uiLangSwitch")
    .querySelectorAll(".lang-btn")
    .forEach((btn) => btn.classList.toggle("is-active", btn.dataset.uiLang === state.uiLang));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && I18N[state.uiLang][key]) el.textContent = t(key);
  });

  $("scriptInput").placeholder = t("script_placeholder");
  $("publicBaseUrl").placeholder = t("placeholder_public_url");
  if ($("tuneTtsStyle")) $("tuneTtsStyle").placeholder = t("placeholder_tts_style");

  if (state.sysStatus) renderSystemStatus(state.sysStatus);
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

/* ---------------- Honest System Status ---------------- */
async function refreshSystemStatus(showToast = false) {
  try {
    const st = await api("/api/system/status");
    renderSystemStatus(st);
    if (showToast) toast(t("toast_saved").replace("Tersimpan", "Status diperbarui"));
  } catch {
    // Fallback if older server
  }
}

function renderSystemStatus(st) {
  state.sysStatus = st;

  // 4 Status Cards
  const localOk = Boolean(st.local_rvc?.installed);
  $("dotLocalRvc").className = `st-dot ${localOk ? "is-ok" : ""}`;
  $("valLocalRvc").textContent = localOk
    ? `${t("st_installed")} (${(st.local_rvc.pitch || "fcpe").toUpperCase()})`
    : t("st_not_installed");

  const mmsOk = Boolean(st.local_mms?.installed);
  $("dotLocalMms").className = `st-dot ${mmsOk ? "is-ok" : ""}`;
  $("valLocalMms").textContent = mmsOk ? t("st_installed") : t("st_not_installed");

  const colabCfg = Boolean(st.colab_cloud?.configured);
  const colabOn = Boolean(st.colab_cloud?.online);
  $("dotColab").className = `st-dot ${colabOn ? "is-ok" : colabCfg ? "is-warn" : ""}`;
  $("valColab").textContent = colabOn ? t("st_online") : colabCfg ? t("st_offline") : t("st_empty");

  const gemOn = Boolean(st.gemini_tts?.configured);
  $("dotGemini").className = `st-dot ${gemOn ? "is-ok" : ""}`;
  $("valGemini").textContent = gemOn ? t("st_active") : t("st_empty");

  const gemBadge = $("geminiStatusBadge");
  gemBadge.textContent = gemOn ? t("st_active") : t("st_empty");
  gemBadge.classList.toggle("is-rvc", gemOn);

  // Top-right honest pill
  const dot = $("signalDot");
  const txt = $("runtimeText");
  dot.classList.remove("is-ready", "is-error");
  switch (st.active_compute) {
    case "cpu":
      dot.classList.add("is-ready");
      txt.textContent = t("top_cpu");
      break;
    case "cuda":
      dot.classList.add("is-ready");
      txt.textContent = t("top_cuda");
      break;
    case "cloud":
      dot.classList.add("is-ready");
      txt.textContent = t("top_cloud");
      break;
    case "cloud-offline":
      dot.classList.add("is-error");
      txt.textContent = t("top_cloud_off");
      break;
    case "off":
      dot.classList.add("is-ready");
      txt.textContent = t("top_off");
      break;
    default:
      txt.textContent = t("top_missing");
  }

  // Highlight active compute button in Settings
  const visualMode =
    st.rvc_mode === "local" || (st.rvc_mode === "auto" && (st.active_compute === "cpu" || st.active_compute === "cuda"))
      ? "local"
      : st.rvc_mode === "off"
        ? "off"
        : "remote";

  $("computePicker")
    .querySelectorAll(".compute-opt")
    .forEach((b) => b.classList.toggle("is-selected", b.dataset.mode === visualMode));
  $("colabFieldsWrap").classList.toggle("is-dimmed", visualMode !== "remote");

  updatePipelineIndicator();
}

async function selectComputeMode(mode) {
  $("settingRvcMode").value = mode;
  try {
    await api("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rvc_mode: mode }),
    });
    await refreshSystemStatus(false);
    toast(t("toast_saved"));
  } catch (err) {
    toast(err.message);
  }
}

/* ---------------- Initialization ---------------- */
async function init() {
  bindEvents();
  applyLanguage(state.uiLang, false);

  const FALLBACK_GEMINI = [
    { short_name: "Aoede", label: "Aoede (Warm · Female)" },
    { short_name: "Leda", label: "Leda (Youthful · Female)" },
    { short_name: "Kore", label: "Kore (Clear · Female)" },
    { short_name: "Puck", label: "Puck (Friendly · Male)" },
  ];
  const FALLBACK_LOCAL = [
    { short_name: "mms-ind", label: "Indonesia (Meta MMS · Offline)" },
    { short_name: "mms-eng", label: "English (Meta MMS · Offline)" },
  ];

  try {
    const [health, charsRes, voicesRes, geminiRes, localRes, settingsRes, publicRes] = await Promise.all([
      api("/api/health"),
      api("/api/characters"),
      api("/api/voices/edge"),
      api("/api/voices/gemini").catch(() => ({ voices: FALLBACK_GEMINI })),
      api("/api/voices/local").catch(() => ({ voices: FALLBACK_LOCAL })),
      api("/api/settings"),
      api("/api/public/status").catch(() => ({ running: false })),
    ]);

    $("appVersion").textContent = `v${health.version}`;
    if (!localStorage.getItem("koeforge_ui_lang") && settingsRes.settings?.ui_language) {
      applyLanguage(settingsRes.settings.ui_language, false);
    }

    state.edgeVoices = voicesRes.voices || [];
    state.geminiVoices = geminiRes.voices || FALLBACK_GEMINI;
    state.localVoices = localRes.voices || FALLBACK_LOCAL;
    populateVoiceSelect($("tuneBaseVoice"));
    populateVoiceSelect($("charBaseVoice"));
    populateSimpleSelect($("tuneGeminiVoice"), state.geminiVoices);
    populateSimpleSelect($("tuneLocalVoice"), state.localVoices);

    state.characters = charsRes.characters || [];
    if (state.characters.length) state.activeCharId = state.characters[0].id;
    renderCharacterList();
    syncActiveCharacterUI();

    applySettingsToForm(settingsRes.settings);
    applyPublicStatus(publicRes);
    seedDefaultDialog();
    updateCharCounter();
    drawIdleWaveform();

    // Probe live status asynchronously so boot feels instant
    refreshSystemStatus(false);
  } catch (err) {
    $("runtimeText").textContent = "Server offline";
    toast(`Error: ${err.message}`);
  }
}

function populateVoiceSelect(selectEl) {
  selectEl.innerHTML = "";
  const groups = {
    id: { label: "Indonesian (ID)", items: [] },
    ja: { label: "Japanese (JP)", items: [] },
    en: { label: "English (EN)", items: [] },
    other: { label: "Other", items: [] },
  };
  for (const v of state.edgeVoices) (groups[v.language] || groups.other).items.push(v);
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

/* ---------------- Characters ---------------- */
function getActiveChar() {
  return state.characters.find((c) => c.id === state.activeCharId) || state.characters[0] || null;
}

function renderAvatarHtml(char, cls) {
  if (char.avatar_url) {
    return `<div class="${cls}" style="--char-accent:${char.accent_color || "#E5A23C"}"><img src="${char.avatar_url}" alt="${escapeHtml(char.name)}" /></div>`;
  }
  return `<div class="${cls}" style="--char-accent:${char.accent_color || "#E5A23C"}">${(char.name || "?").charAt(0).toUpperCase()}</div>`;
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
    eng.textContent = "RVC (.pth)";
    eng.classList.add("is-rvc");
  } else {
    eng.textContent = "Edge";
    eng.classList.remove("is-rvc");
  }

  const av = $("activeAvatar");
  av.style.setProperty("--char-accent", char.accent_color || "#E5A23C");
  av.innerHTML = char.avatar_url
    ? `<img src="${char.avatar_url}" alt="${escapeHtml(char.name)}" />`
    : char.name.charAt(0).toUpperCase();

  $("v2vCharName").textContent = char.name;

  $("tuneTtsProvider").value = ["edge", "local", "gemini"].includes(char.tts_provider) ? char.tts_provider : "edge";
  $("tuneBaseVoice").value = char.base_voice || "id-ID-GadisNeural";
  $("tuneGeminiVoice").value = char.gemini_voice || "Aoede";
  $("tuneLocalVoice").value = char.local_voice || "mms-ind";
  $("tuneTtsStyle").value = char.tts_style || "";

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
  toggleReaderProviderControls();
  refreshApiSnippet();
}

function toggleReaderProviderControls() {
  const prov = $("tuneTtsProvider").value;
  $("edgeVoiceControls").hidden = prov !== "edge";
  $("localVoiceControls").hidden = prov !== "local";
  $("geminiVoiceControls").hidden = prov !== "gemini";
  if ($("speedControlGroup")) $("speedControlGroup").hidden = prov === "gemini";
  if ($("edgePitchGroup")) $("edgePitchGroup").hidden = prov !== "edge";
  updatePipelineIndicator();
}

function updatePipelineIndicator() {
  const char = getActiveChar();
  const prov = $("tuneTtsProvider").value;
  if (prov === "gemini") {
    const gv = $("tuneGeminiVoice").value || "Aoede";
    $("pipeReaderName").textContent = `${gv} (Gemini)`;
  } else if (prov === "local") {
    const lv = $("tuneLocalVoice").value || "mms-ind";
    $("pipeReaderName").textContent = lv === "mms-eng" ? "MMS EN" : "MMS ID";
  } else {
    const voiceVal = $("tuneBaseVoice").value || (char ? char.base_voice : "");
    const shortReader = voiceVal ? voiceVal.split("-").pop().replace("Neural", "") : "Edge";
    const langCode = voiceVal ? voiceVal.split("-")[0].toUpperCase() : "";
    $("pipeReaderName").textContent = `${shortReader}${langCode ? ` (${langCode})` : ""}`;
  }

  const engineMode = $("tuneEngine").value;
  const globalMode = state.sysStatus?.rvc_mode || $("settingRvcMode")?.value || "auto";
  const hasModel = Boolean(char && char.has_rvc_model);
  const rvcActive = hasModel && engineMode !== "edge" && globalMode !== "off";

  const node = $("pipeRvcNode");
  const stateEl = $("pipeRvcState");
  node.classList.toggle("is-rvc-on", rvcActive);

  if (rvcActive) {
    const where =
      state.sysStatus?.active_compute === "cloud"
        ? "Colab"
        : state.sysStatus?.active_compute === "cuda"
          ? "GPU"
          : "CPU";
    stateEl.textContent = `${char.name} · ${where}`;
  } else {
    stateEl.textContent = t("pipe_rvc_off");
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

/* ---------------- Synthesis ---------------- */
async function forgeVoice() {
  const char = getActiveChar();
  const text = $("scriptInput").value.trim();
  if (!text) return toast(t("toast_empty_script"));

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
    toast(`${res.take.character_name} · ${res.take.duration}s`);
  } catch (err) {
    toast(`Error: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.querySelector(".btn-label").textContent = t("btn_forge");
  }
}

/* ---------------- Master Monitor ---------------- */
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

  if (srtText) $("srtDrawer").textContent = srtText;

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
        const barH = Math.max(4, val * (h - 16));
        ctx.fillStyle = val > 0.78 ? "#46b88d" : "#e5a23c";
        ctx.fillRect(i * barW + 2, (h - barH) / 2, Math.max(2, barW - 4), barH);
      }
      state.rafId = requestAnimationFrame(draw);
    } else {
      const barCount = 64;
      const barW = w / barCount;
      for (let i = 0; i < barCount; i++) {
        const amp = 0.14 + 0.28 * Math.abs(Math.sin(i * 0.42));
        const barH = amp * (h - 22);
        ctx.fillStyle = "#343d4d";
        ctx.fillRect(i * barW + 2, (h - barH) / 2, Math.max(2, barW - 4), barH);
      }
    }
  };
  draw();
}

/* ---------------- Dialog Scene ---------------- */
function seedDefaultDialog() {
  if (state.dialogLines.length || !state.characters.length) return;
  const c1 = state.characters[0]?.id || "sora-id";
  const c2 = state.characters[2]?.id || state.characters[1]?.id || c1;
  state.dialogLines = [
    { character_id: c1, text: "Kamu yakin suara ini dibuat 100% gratis di PC sendiri?", pause_ms: 350 },
    { character_id: c2, text: "Iya dong! Langsung jalan di KoeForge.", pause_ms: 350 },
  ];
  renderDialogLines();
}

function renderDialogLines() {
  const container = $("dialogLines");
  if (!container) return;
  container.innerHTML = "";
  const optionsHtml = state.characters
    .map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`)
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
  if (!cleanLines.length) return toast(t("toast_empty_script"));
  const btn = $("btnRenderScene");
  btn.disabled = true;
  btn.textContent = t("btn_rendering");
  try {
    const res = await api("/api/dialog/render", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: $("sceneTitle").value.trim() || "Dialog",
        lines: cleanLines,
        output_format: $("tuneFormat").value,
        include_speaker_in_srt: $("dialogIncludeSpeaker").checked,
      }),
    });
    switchTab("studio");
    loadTakeIntoMonitor(res.take, res.srt_preview || "", true);
    toast(`${res.take.duration}s + SRT`);
  } catch (err) {
    toast(`Error: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = t("btn_render_scene");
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
  const audioFile = $("v2vFileInput").files[0] || (state.recordedBlob ? new File([state.recordedBlob], "mic.webm") : null);
  if (!audioFile) return toast(t("toast_empty_script"));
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
    toast(`${res.take.character_name} · ${res.take.duration}s`);
  } catch (err) {
    toast(`Error: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = t("btn_run_v2v");
  }
}

/* ---------------- Modal, Settings & Tunnel ---------------- */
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
    tagline: $("charTagline").value.trim() || "Custom Character",
    base_voice: $("charBaseVoice").value,
    accent_color: $("charAccent").value,
  };
  try {
    const res = editId
      ? await api(`/api/characters/${editId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      : await api("/api/characters", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    let char = res.character;
    const pth = $("filePth").files[0];
    const idx = $("fileIndex").files[0];
    const av = $("fileAvatar").files[0];
    if (pth || idx || av) {
      const fd = new FormData();
      if (pth) fd.append("model_pth", pth);
      if (idx) fd.append("model_index", idx);
      if (av) fd.append("avatar", av);
      char = (await api(`/api/characters/${char.id}/assets`, { method: "POST", body: fd })).character;
    }
    state.characters = (await api("/api/characters")).characters;
    state.activeCharId = char.id;
    renderCharacterList();
    syncActiveCharacterUI();
    renderDialogLines();
    $("charModal").hidden = true;
    toast(t("toast_saved"));
  } catch (err) {
    toast(err.message);
  }
}

async function saveTuningToCharacter() {
  const char = getActiveChar();
  if (!char) return;
  const speedVal = Number($("tuneSpeed").value);
  const edgePitchVal = Number($("tuneEdgePitch").value);
  const selectedEngine = $("tuneEngine").value === "edge" ? "edge" : char.has_rvc_model ? "rvc" : "edge";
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
    state.characters = (await api("/api/characters")).characters;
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
  $("settingPronDict").value = Object.entries(s.pronunciation_dict || {})
    .map(([k, v]) => `${k} = ${v}`)
    .join("\n");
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

async function saveColabSettings() {
  try {
    await api("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        remote_worker_url: $("settingWorkerUrl").value.trim(),
        remote_worker_token: $("settingWorkerToken").value.trim(),
      }),
    });
    await refreshSystemStatus(false);
    $("settingsFeedback").textContent = t("toast_saved");
    setTimeout(() => ($("settingsFeedback").textContent = ""), 2000);
  } catch (err) {
    toast(err.message);
  }
}

async function saveGeminiAndPronDict() {
  try {
    const res = await api("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        gemini_api_key: $("settingGeminiKey").value.trim(),
        gemini_tts_model: $("settingGeminiModel").value,
        pronunciation_dict: parsePronDictText($("settingPronDict").value),
      }),
    });
    applySettingsToForm(res.settings);
    await refreshSystemStatus(false);
    $("geminiFeedback").textContent = t("toast_saved");
    setTimeout(() => ($("geminiFeedback").textContent = ""), 2000);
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
  $("publicApiKey").value = pub.public_api_key || "";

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
  const apiKey = isPublic ? state.publicStatus.public_api_key || "YOUR_KEY" : "local";
  snippetEl.textContent = `from openai import OpenAI

client = OpenAI(base_url="${baseUrl}", api_key="${apiKey}")
res = client.audio.speech.create(
    model="koeforge-v1",
    voice="${voiceId}",
    input="Halo dari KoeForge!",
    response_format="wav",
)
res.stream_to_file("output.wav")`;
}

async function togglePublicTunnel() {
  const btn = $("btnToggleTunnel");
  const isRunning = Boolean(state.publicStatus?.running);
  btn.disabled = true;
  btn.textContent = isRunning ? t("btn_stopping_tunnel") : t("btn_starting_tunnel");
  try {
    const res = await api(isRunning ? "/api/public/tunnel/stop" : "/api/public/tunnel/start", { method: "POST" });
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

/* ---------------- Navigation & Events ---------------- */
function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((b) => {
    const active = b.dataset.tab === tabName;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".workspace-panel").forEach((p) => {
    p.classList.toggle("is-active", p.id === `panel-${tabName}`);
  });
  $("workstation").classList.toggle("is-settings-mode", tabName === "colab");
  if (tabName === "colab") refreshSystemStatus(false);
}

function switchSubTab(subName) {
  $("settingsSubTabs")
    .querySelectorAll(".sub-tab")
    .forEach((b) => b.classList.toggle("is-active", b.dataset.subtab === subName));
  document.querySelectorAll(".sub-panel").forEach((p) => {
    p.classList.toggle("is-active", p.id === `sub-${subName}`);
  });
}

function updateCharCounter() {
  $("charCounter").textContent = `${$("scriptInput").value.length} chars`;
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
    if (btn) applyLanguage(btn.dataset.uiLang, true);
  });

  document.querySelectorAll(".tab-btn").forEach((btn) =>
    btn.addEventListener("click", () => switchTab(btn.dataset.tab))
  );

  $("runtimeStatus").addEventListener("click", () => {
    switchTab("colab");
    switchSubTab("engine");
  });

  $("settingsSubTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".sub-tab");
    if (btn) switchSubTab(btn.dataset.subtab);
  });

  $("computePicker").addEventListener("click", (e) => {
    const btn = e.target.closest(".compute-opt");
    if (btn) selectComputeMode(btn.dataset.mode);
  });

  $("btnRefreshStatus").addEventListener("click", () => refreshSystemStatus(true));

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
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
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
    if (audio.duration) audio.currentTime = (Number($("seekBar").value) / 1000) * audio.duration;
  });

  $("btnToggleSrt").addEventListener("click", () => {
    const drawer = $("srtDrawer");
    drawer.hidden = !drawer.hidden;
    if (!drawer.hidden && state.currentSrt) drawer.textContent = state.currentSrt;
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
  $("btnSaveTuning").addEventListener("click", saveTuningToCharacter);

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
      state.characters = (await api("/api/characters")).characters;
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
      state.characters = (await api("/api/characters")).characters;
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
    state.dialogLines.push({ character_id: state.characters[0]?.id || "sora-id", text: "", pause_ms: 350 });
    renderDialogLines();
  });
  $("btnRenderScene").addEventListener("click", renderDialogScene);

  $("btnRecordMic").addEventListener("click", toggleMicRecording);
  $("btnRunV2V").addEventListener("click", runVoiceToVoice);

  $("btnSaveSettings").addEventListener("click", saveColabSettings);
  $("btnSaveGeminiPron").addEventListener("click", saveGeminiAndPronDict);
  $("btnToggleTunnel").addEventListener("click", togglePublicTunnel);
  $("btnRotateApiKey").addEventListener("click", rotatePublicApiKey);
  $("btnCopyPublicUrl").addEventListener("click", () => {
    if ($("publicBaseUrl").value) navigator.clipboard.writeText($("publicBaseUrl").value).then(() => toast(t("toast_copied")));
  });
  $("btnCopyApiKey").addEventListener("click", () => {
    if ($("publicApiKey").value) navigator.clipboard.writeText($("publicApiKey").value).then(() => toast(t("toast_copied")));
  });
  $("btnCopyApi").addEventListener("click", () => {
    navigator.clipboard.writeText($("apiSnippet").textContent).then(() => toast(t("toast_copied")));
  });
}

init();
