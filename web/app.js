/* KoeForge Studio Frontend Controller */
const state = {
  characters: [],
  edgeVoices: [],
  takes: [],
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

const SAMPLES = {
  id: "Halo semuanya! Selamat datang di KoeForge. Sekarang karakter AI kamu bisa ngomong Bahasa Indonesia dengan natural, gratis tanpa langganan.",
  ja: "こんにちは！コエフォージへようこそ。無料で自分だけのAIキャラクターボイスを作って、自由に話させることができますよ。",
  en: "Welcome to KoeForge, your free local character voice studio. Train once in Colab, then forge expressive lines in Indonesian, Japanese, or English anytime.",
};

const $ = (id) => document.getElementById(id);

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

/* ---------------- Initialization ---------------- */
async function init() {
  bindEvents();
  try {
    const [health, charsRes, voicesRes, takesRes, settingsRes, publicRes] = await Promise.all([
      api("/api/health"),
      api("/api/characters"),
      api("/api/voices/edge"),
      api("/api/takes"),
      api("/api/settings"),
      api("/api/public/status"),
    ]);

    $("appVersion").textContent = `v${health.version}`;
    updateRuntimeBadge(health.rvc);

    state.edgeVoices = voicesRes.voices || [];
    populateVoiceSelect($("tuneBaseVoice"));
    populateVoiceSelect($("charBaseVoice"));

    state.characters = charsRes.characters || [];
    if (state.characters.length) {
      state.activeCharId = state.characters[0].id;
    }
    renderCharacterList();
    syncActiveCharacterUI();

    state.takes = takesRes.takes || [];
    renderTakes();
    if (state.takes.length) {
      loadTakeIntoMonitor(state.takes[0], "", false);
    }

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
  const dot = $("signalDot");
  const txt = $("runtimeText");
  dot.classList.add("is-ready");
  if (rvc?.remote_configured) {
    txt.textContent = "Edge + Colab GPU";
  } else if (rvc?.local_ready) {
    txt.textContent = `Edge + Local RVC (${rvc.device.toUpperCase()})`;
  } else {
    txt.textContent = "Edge Ready · RVC Optional";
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

/* ---------------- Character Bank ---------------- */
function getActiveChar() {
  return state.characters.find((c) => c.id === state.activeCharId) || state.characters[0] || null;
}

function renderAvatarHtml(char, cls) {
  if (char.avatar_url) {
    return `<div class="${cls}" style="--char-accent:${char.accent_color || "#E5A23C"}"><img src="${char.avatar_url}" alt="${char.name}" /></div>`;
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

  // Sync right-rail tuning sliders
  $("tuneBaseVoice").value = char.base_voice || "id-ID-GadisNeural";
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
  refreshApiSnippet();
}

/* ---------------- Synthesis (Single VO) ---------------- */
async function forgeVoice() {
  const char = getActiveChar();
  const text = $("scriptInput").value.trim();
  if (!text) {
    toast("Tulis naskah terlebih dahulu.");
    return;
  }

  const btn = $("btnForgeVoice");
  btn.disabled = true;
  btn.querySelector(".btn-label").textContent = "Forging…";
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
        base_voice: $("tuneBaseVoice").value,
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

    state.takes.unshift(res.take);
    renderTakes();
    loadTakeIntoMonitor(res.take, res.srt_preview || "", true);
    toast(`Take forged (${res.take.duration}s · ${res.take.engine_used})`);
  } catch (err) {
    toast(`Forge failed: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.querySelector(".btn-label").textContent = "Forge voice";
  }
}

/* ---------------- Master Monitor & Live Waveform ---------------- */
function loadTakeIntoMonitor(take, srtText = "", autoPlay = false) {
  state.currentTake = take;
  state.currentSrt = srtText;

  $("monitorTitle").textContent = `${take.character_name} · ${take.format.toUpperCase()}`;
  $("monitorMeta").textContent = `${take.duration}s · ${take.engine_used}`;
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
      .then((t) => {
        state.currentSrt = t;
        $("srtDrawer").textContent = t;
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

    // Subtle console grid line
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
      // Static resting bars when paused with a loaded take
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

/* ---------------- Takes History ---------------- */
function renderTakes() {
  const list = $("takesList");
  $("takesCount").textContent = String(state.takes.length);
  list.innerHTML = "";

  if (!state.takes.length) {
    list.innerHTML = `<div class="muted small" style="padding:8px">No takes yet. Press Forge voice to create your first take.</div>`;
    return;
  }

  for (const take of state.takes) {
    const div = document.createElement("div");
    div.className = "take-item";
    div.innerHTML = `
      <div class="take-top">
        <span class="take-char">${escapeHtml(take.character_name)}</span>
        <span class="mono">${take.duration}s</span>
      </div>
      <div class="take-text">${escapeHtml(take.text)}</div>
      <div class="take-foot">
        <span class="mono">${escapeHtml(take.engine_used)}</span>
        <button class="take-del" title="Delete take">✕</button>
      </div>
    `;
    div.addEventListener("click", (e) => {
      if (e.target.classList.contains("take-del")) return;
      switchTab("studio");
      loadTakeIntoMonitor(take, "", true);
    });
    div.querySelector(".take-del").addEventListener("click", async (e) => {
      e.stopPropagation();
      try {
        await api(`/api/takes/${take.id}`, { method: "DELETE" });
        state.takes = state.takes.filter((t) => t.id !== take.id);
        renderTakes();
      } catch (err) {
        toast(err.message);
      }
    });
    list.appendChild(div);
  }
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
  container.innerHTML = "";
  const optionsHtml = state.characters
    .map((c) => `<option value="${c.id}">${escapeHtml(c.name)} (${(c.language || "id").toUpperCase()})</option>`)
    .join("");

  state.dialogLines.forEach((line, idx) => {
    const row = document.createElement("div");
    row.className = "dialog-row";
    row.innerHTML = `
      <select class="dl-char">${optionsHtml}</select>
      <textarea class="dl-text" placeholder="Dialogue line ${idx + 1}…">${escapeHtml(line.text)}</textarea>
      <div>
        <label class="small muted">Pause (ms)</label>
        <input type="number" class="dl-pause" min="0" max="5000" step="50" value="${line.pause_ms}" />
      </div>
      <button class="btn-icon dl-remove" title="Remove line">✕</button>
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
    toast("Tambahkan minimal 1 baris dialog.");
    return;
  }
  const btn = $("btnRenderScene");
  btn.disabled = true;
  btn.textContent = "Rendering…";
  $("dialogStatus").textContent = `Synthesizing ${cleanLines.length} lines…`;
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
    state.takes.unshift(res.take);
    renderTakes();
    switchTab("studio");
    loadTakeIntoMonitor(res.take, res.srt_preview || "", true);
    if (res.notice) {
      $("noticeBanner").textContent = res.notice;
      $("noticeBanner").hidden = false;
    }
    toast(`Scene rendered (${res.take.duration}s + SRT)`);
  } catch (err) {
    toast(`Render failed: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = "Render scene";
    $("dialogStatus").textContent = "";
  }
}

/* ---------------- Voice-to-Voice ---------------- */
async function toggleMicRecording() {
  const btn = $("btnRecordMic");
  if (state.mediaRecorder && state.mediaRecorder.state === "recording") {
    state.mediaRecorder.stop();
    btn.textContent = "Start recording";
    clearInterval(state.recordTimerId);
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [];
    const mr = new MediaRecorder(stream);
    mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    mr.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      state.recordedBlob = new Blob(chunks, { type: "audio/webm" });
      const preview = $("v2vPreviewAudio");
      preview.src = URL.createObjectURL(state.recordedBlob);
      preview.hidden = false;
      toast("Mic clip captured. Click Convert to character voice.");
    };
    mr.start();
    state.mediaRecorder = mr;
    state.recordStartMs = Date.now();
    btn.textContent = "Stop recording";
    state.recordTimerId = setInterval(() => {
      const sec = Math.floor((Date.now() - state.recordStartMs) / 1000);
      $("micTimer").textContent = `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
    }, 250);
  } catch (err) {
    toast(`Mic access denied: ${err.message}`);
  }
}

async function runVoiceToVoice() {
  const char = getActiveChar();
  if (!char) return;
  const fileInput = $("v2vFileInput");
  const audioFile = fileInput.files[0] || (state.recordedBlob ? new File([state.recordedBlob], "mic_take.webm") : null);
  if (!audioFile) {
    toast("Rekam mic atau pilih file audio dulu.");
    return;
  }
  const btn = $("btnRunV2V");
  btn.disabled = true;
  btn.textContent = "Converting…";
  try {
    const fd = new FormData();
    fd.append("character_id", char.id);
    fd.append("audio", audioFile);
    fd.append("rvc_pitch", $("tuneRvcPitch").value);
    fd.append("index_rate", $("tuneIndexRate").value);
    fd.append("protect", $("tuneProtect").value);
    fd.append("output_format", $("tuneFormat").value);

    const res = await api("/api/v2v", { method: "POST", body: fd });
    state.takes.unshift(res.take);
    renderTakes();
    switchTab("studio");
    loadTakeIntoMonitor(res.take, "", true);
    if (res.notice) {
      $("noticeBanner").textContent = res.notice;
      $("noticeBanner").hidden = false;
    }
    toast(`Converted (${res.take.engine_used})`);
  } catch (err) {
    toast(`Conversion failed: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = "Convert to character voice";
  }
}

/* ---------------- Character Modal & Settings ---------------- */
function openCharacterModal(char = null) {
  $("charForm").reset();
  if (char) {
    $("modalTitle").textContent = `Edit ${char.name}`;
    $("editCharId").value = char.id;
    $("charName").value = char.name;
    $("charLang").value = char.language || "id";
    $("charTagline").value = char.tagline || "";
    $("charBaseVoice").value = char.base_voice || "id-ID-GadisNeural";
    $("charAccent").value = char.accent_color || "#E5A23C";
    $("btnDeleteChar").hidden = false;
  } else {
    $("modalTitle").textContent = "New character";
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
    toast(`Saved character "${char.name}"`);
  } catch (err) {
    toast(err.message);
  }
}

async function saveTuningToCharacter() {
  const char = getActiveChar();
  if (!char) return;
  const speedVal = Number($("tuneSpeed").value);
  const edgePitchVal = Number($("tuneEdgePitch").value);
  try {
    await api(`/api/characters/${char.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: char.name,
        tagline: char.tagline,
        language: char.language,
        base_voice: $("tuneBaseVoice").value,
        accent_color: char.accent_color,
        engine: char.engine,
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
    toast(`Tuning saved to ${char.name}`);
  } catch (err) {
    toast(err.message);
  }
}

function applySettingsToForm(s) {
  if (!s) return;
  $("settingRvcMode").value = s.rvc_mode || "auto";
  $("settingWorkerUrl").value = s.remote_worker_url || "";
  $("settingWorkerToken").value = s.remote_worker_token || "";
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
    badge.textContent = "Public Live";
    badge.classList.add("is-rvc");
    btn.textContent = "Stop Tunnel";
    btn.classList.remove("btn-primary");
    btn.classList.add("btn-danger");
    urlInput.value = pub.api_base_url;
    copyUrlBtn.disabled = false;
  } else {
    badge.textContent = pub.cloudflared_installed ? "Tunnel Offline" : "cloudflared Missing";
    badge.classList.remove("is-rvc");
    btn.textContent = "Start Public Tunnel";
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
  btn.textContent = isRunning ? "Stopping…" : "Starting tunnel…";
  try {
    const res = await api(isRunning ? "/api/public/tunnel/stop" : "/api/public/tunnel/start", {
      method: "POST",
    });
    applyPublicStatus(res);
    toast(isRunning ? "Public tunnel stopped." : `Public API live: ${res.api_base_url}`);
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
    toast("New secret API key generated.");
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
    $("settingsFeedback").textContent = "Saved";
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
  $("btnClearScript").addEventListener("click", () => {
    $("scriptInput").value = "";
    updateCharCounter();
  });
  $("btnForgeVoice").addEventListener("click", forgeVoice);

  // Audio monitor controls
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

  // Tuning sliders live readout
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
  $("btnSaveTuning").addEventListener("click", saveTuningToCharacter);

  // Character modal & ZIP import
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
      toast("Character deleted.");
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
      toast(`Imported "${res.character.name}" from ZIP!`);
    } catch (err) {
      toast(`Import failed: ${err.message}`);
    } finally {
      e.target.value = "";
    }
  });

  // Dialog scene
  $("btnAddDialogLine").addEventListener("click", () => {
    const fallbackId = state.characters[0]?.id || "sora-id";
    state.dialogLines.push({ character_id: fallbackId, text: "", pause_ms: 350 });
    renderDialogLines();
  });
  $("btnRenderScene").addEventListener("click", renderDialogScene);

  // Voice-to-Voice
  $("btnRecordMic").addEventListener("click", toggleMicRecording);
  $("btnRunV2V").addEventListener("click", runVoiceToVoice);

  // Settings, Public Tunnel & API copy
  $("btnSaveSettings").addEventListener("click", saveSettings);
  $("btnToggleTunnel").addEventListener("click", togglePublicTunnel);
  $("btnRotateApiKey").addEventListener("click", rotatePublicApiKey);
  $("btnCopyPublicUrl").addEventListener("click", () => {
    const val = $("publicBaseUrl").value;
    if (val) navigator.clipboard.writeText(val).then(() => toast("Public Base URL copied!"));
  });
  $("btnCopyApiKey").addEventListener("click", () => {
    const val = $("publicApiKey").value;
    if (val) navigator.clipboard.writeText(val).then(() => toast("Secret API key copied!"));
  });
  $("btnCopyApi").addEventListener("click", () => {
    navigator.clipboard.writeText($("apiSnippet").textContent).then(() => toast("Python snippet copied!"));
  });
}

init();
