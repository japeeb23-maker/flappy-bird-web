(() => {
  "use strict";

  const W = 480;
  const H = 720;
  const GROUND_H = 112;
  const PIPE_W = 78;
  const CAP_W = 92;
  const CAP_H = 28;
  const BIRD_X = 142;
  const BIRD_R = 15;
  const GRAVITY = 1550;
  const FLAP_V = -430;
  const TERMINAL_V = 620;
  const CYCLE = 56;
  const SLOW_FACTOR = 0.58;

  const THEMES = {
    classic: {
      label: "Classic",
      day: ["#4ec0ca", "#8fe0d4", "#d8f0c0"],
      dawn: ["#ffb07c", "#ffd7a8", "#9fd6ea"],
      dusk: ["#ff7a45", "#ffb36a", "#6e8ec4"],
      night: ["#0c1c3f", "#1d3d72", "#3a5f8a"],
      pipe: { dark: "#2c6e1c", mid: "#5fae32", light: "#b6ef6a", hi: "#e7ffb0", edge: "#1e4d12" },
      hillFar: "#b7e39a",
      hillNear: "#7fc46b",
      hillNightFar: "#1c3a56",
      hillNightNear: "#142c42",
      ground: "#e4d48a",
      groundDark: "#c9b56e",
      grass: "#6fbe45",
      grassDark: "#4c9830",
      birdTop: "#ffe56a",
      birdBot: "#ffb01f",
      belly: "#fff6d4",
      wing: "#fffdf6",
      beak: "#ff6a2a",
      tail: "#f0a020",
      sun: "#ffe38a"
    },
    sunset: {
      label: "Sunset",
      day: ["#ffb067", "#ffd29a", "#ffe7c2"],
      dawn: ["#ff8f6b", "#ffc48a", "#ffd7b0"],
      dusk: ["#e23d5c", "#ff7a45", "#ffb067"],
      night: ["#2a1038", "#6a2a55", "#c45a4a"],
      pipe: { dark: "#7a3018", mid: "#d4652f", light: "#ffb067", hi: "#ffe0b0", edge: "#5c2412" },
      hillFar: "#e08a62",
      hillNear: "#c45a3a",
      hillNightFar: "#4a2040",
      hillNightNear: "#3a1830",
      ground: "#e7b07a",
      groundDark: "#c48a58",
      grass: "#d4783a",
      grassDark: "#a85228",
      birdTop: "#ffd36a",
      birdBot: "#ff8a3d",
      belly: "#fff1d8",
      wing: "#ffe8c8",
      beak: "#ff4d3a",
      tail: "#e07030",
      sun: "#ffd0a0"
    },
    midnight: {
      label: "Midnight",
      day: ["#6ec8ff", "#9ad7ff", "#d4f0ff"],
      dawn: ["#7aa0ff", "#b7c8ff", "#e4e0ff"],
      dusk: ["#3a4a9a", "#6a6ad0", "#c090e0"],
      night: ["#070b1e", "#121a40", "#24305e"],
      pipe: { dark: "#0e3058", mid: "#1f6fbf", light: "#5ec8ff", hi: "#d4f6ff", edge: "#0c2748" },
      hillFar: "#3a6a9a",
      hillNear: "#245080",
      hillNightFar: "#152848",
      hillNightNear: "#0e1c34",
      ground: "#8aa4c0",
      groundDark: "#6a849e",
      grass: "#2f8fbf",
      grassDark: "#1d6a90",
      birdTop: "#7ee0ff",
      birdBot: "#3aa0e0",
      belly: "#e8fbff",
      wing: "#d4f4ff",
      beak: "#ffd15a",
      tail: "#4aa8d8",
      sun: "#d7ecff"
    },
    candy: {
      label: "Candy",
      day: ["#ffb3d9", "#ffd6ec", "#fff0c8"],
      dawn: ["#ff9ec8", "#ffd0a8", "#fff3c4"],
      dusk: ["#c46bff", "#ff7eb3", "#ffd0a8"],
      night: ["#2a1848", "#5a3080", "#a060b0"],
      pipe: { dark: "#a02870", mid: "#ff6eae", light: "#ffb3d9", hi: "#fff0f8", edge: "#8a2060" },
      hillFar: "#ffb3d0",
      hillNear: "#f07ab0",
      hillNightFar: "#4a2868",
      hillNightNear: "#3a1c52",
      ground: "#f3c9a0",
      groundDark: "#e0a878",
      grass: "#7dce6a",
      grassDark: "#4fa84a",
      birdTop: "#ffe14a",
      birdBot: "#ff8fd0",
      belly: "#fff8f0",
      wing: "#fff",
      beak: "#ff5a8a",
      tail: "#ff9a4a",
      sun: "#ffe0f0"
    }
  };

  const POWER = {
    shield: { color: "#1f8fd4", glow: "rgba(94, 200, 255, 0.7)", label: "SHIELD" },
    slow: { color: "#7a4fd0", glow: "rgba(190, 150, 255, 0.7)", label: "SLOW-MO" },
    bonus: { color: "#e0a000", glow: "rgba(255, 210, 70, 0.75)", label: "+3" }
  };

  const CYCLE_ICON = { Dawn: "🌅", Day: "☀", Dusk: "🌇", Night: "🌙" };
  const BUILDINGS = [28, 46, 22, 64, 36, 52, 18, 70, 40, 26, 58, 32];

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const shell = document.getElementById("gameShell");
  const overlay = document.getElementById("overlay");
  const startCard = document.getElementById("startCard");
  const overCard = document.getElementById("gameOverCard");
  const startBtn = document.getElementById("startBtn");
  const restartBtn = document.getElementById("restartBtn");
  const finalScoreEl = document.getElementById("finalScore");
  const bestScoreEl = document.getElementById("bestScore");
  const newBestEl = document.getElementById("newBest");
  const medalEl = document.getElementById("medal");
  const soundBtn = document.getElementById("soundBtn");
  const leaderboardBtn = document.getElementById("leaderboardBtn");
  const leaderboardBtn2 = document.getElementById("leaderboardBtn2");
  const leaderboardOverlay = document.getElementById("leaderboardOverlay");
  const boardList = document.getElementById("boardList");
  const closeBoardBtn = document.getElementById("closeBoardBtn");
  const playerNameInput = document.getElementById("playerName");
  const playerNameStart = document.getElementById("playerNameStart");
  const rankNote = document.getElementById("rankNote");
  const boardStatus = document.getElementById("boardStatus");
  const boardYou = document.getElementById("boardYou");
  const topStrip = document.getElementById("topStrip");
  const inputHint = document.getElementById("inputHint");
  const playHint = document.getElementById("playHint");
  const controlsHint = document.getElementById("controlsHint");
  const flash = document.getElementById("flash");
  const hud = document.getElementById("hud");
  const hudBest = document.getElementById("hudBest");
  const hudCycle = document.getElementById("hudCycle");
  const hudFx = document.getElementById("hudFx");
  const pauseBtn = document.getElementById("pauseBtn");
  const pauseOverlay = document.getElementById("pauseOverlay");
  const resumeBtn = document.getElementById("resumeBtn");
  const pauseRestartBtn = document.getElementById("pauseRestartBtn");
  const pauseBoardBtn = document.getElementById("pauseBoardBtn");
  const announcer = document.getElementById("announcer");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("orientationchange", resizeCanvas);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", resizeCanvas);

  if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) {
    inputHint.textContent = "Tap anywhere to flap";
    playHint.textContent = "Tap to flap · grab the orbs";
    controlsHint.innerHTML = "Tap ⏸ to pause · 🔊 for sound";
  }

  function onPress(element, handler) {
    if (window.PointerEvent) {
      element.addEventListener("pointerdown", handler);
      return;
    }
    element.addEventListener("touchstart", (e) => {
      if (e.target.closest && e.target.closest("button, input, a")) return;
      e.preventDefault();
      handler({ target: e.target });
    }, { passive: false });
    element.addEventListener("mousedown", handler);
  }

  let audioCtx = null;
  let muted = false;

  function ensureAudio() {
    if (muted) return;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
      const pending = audioCtx.resume();
      if (pending && typeof pending.then === "function") pending.then(syncMusic);
    }
    if (!audioCtx.__unlocked) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      gain.gain.value = 0.0001;
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(0);
      osc.stop(audioCtx.currentTime + 0.01);
      audioCtx.__unlocked = true;
    }
  }

  function tone(freq, duration, type, volume, slideTo, delay) {
    if (muted || !audioCtx) return;
    const t0 = audioCtx.currentTime + (delay || 0);
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  const sfx = {
    flap: () => tone(620, 0.09, "triangle", 0.05, 900),
    score: () => { tone(880, 0.09, "sine", 0.07); tone(1320, 0.12, "sine", 0.06, null, 0.09); },
    hit: () => tone(180, 0.16, "sawtooth", 0.07, 90),
    die: () => { tone(400, 0.22, "triangle", 0.06, 180); tone(260, 0.3, "sine", 0.05, 90, 0.12); },
    start: () => { tone(520, 0.08, "square", 0.04); tone(780, 0.1, "square", 0.04, null, 0.08); },
    tick: () => tone(700, 0.05, "sine", 0.03, 980),
    shield: () => tone(620, 0.1, "sine", 0.05, 1040),
    slow: () => tone(360, 0.18, "triangle", 0.045, 220),
    bonus: () => {
      tone(880, 0.07, "square", 0.035);
      tone(1175, 0.08, "square", 0.03, null, 0.07);
      tone(1568, 0.1, "sine", 0.04, null, 0.14);
    },
    saved: () => tone(480, 0.12, "triangle", 0.05, 920)
  };

  const MUSIC_BPM = 108;
  const MELODY = [
    659, 523, 392, 523,
    587, 523, 440, 523,
    659, 784, 880, 784,
    659, 587, 523, 392,
    659, 523, 392, 330,
    587, 440, 392, 330,
    523, 587, 659, 784,
    880, 659, 523, 392
  ];
  const BASS = [
    131, null, 196, null,
    110, null, 165, null,
    98, null, 147, null,
    131, null, 98, null,
    131, null, 196, null,
    110, null, 87, null,
    98, null, 147, null,
    131, null, 165, 98
  ];

  let musicGain = null;
  let musicTimer = 0;
  let musicStep = 0;
  let musicNext = 0;
  let musicOn = false;
  let musicLevel = 0;

  function musicStepDuration() {
    const eighth = 60 / MUSIC_BPM / 2;
    if (state === "playing" && slowTimer > 0) return eighth / SLOW_FACTOR;
    return eighth;
  }

  function leadWave() {
    if (themeId === "midnight") return "sine";
    if (themeId === "sunset") return "triangle";
    if (themeId === "candy") return "square";
    return sampleCycle(currentTheme(), cyclePhase()).night > 0.55 ? "sine" : "square";
  }

  function ensureMusicBus() {
    if (musicGain || !audioCtx) return;
    musicGain = audioCtx.createGain();
    musicGain.gain.value = 0.0001;
    musicGain.connect(audioCtx.destination);
  }

  function musicNote(freq, t0, type, volume, duration) {
    if (!freq || !musicGain || !audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.985), t0 + duration);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain).connect(musicGain);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function musicHat(t0) {
    if (!musicGain || !audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(1600, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.011, t0 + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.035);
    osc.connect(gain).connect(musicGain);
    osc.start(t0);
    osc.stop(t0 + 0.05);
  }

  function scheduleMusic() {
    if (!musicOn || muted || !audioCtx) return;
    const horizon = audioCtx.currentTime + 0.2;
    while (musicNext < horizon) {
      const dur = musicStepDuration() * 0.9;
      musicNote(MELODY[musicStep % MELODY.length], musicNext, leadWave(), 0.05, dur);
      musicNote(BASS[musicStep % BASS.length], musicNext, "triangle", 0.038, dur * 1.3);
      if (musicStep % 2 === 1) musicHat(musicNext);
      musicNext += musicStepDuration();
      musicStep++;
    }
    musicTimer = window.setTimeout(scheduleMusic, 50);
  }

  function musicTarget() {
    if (state === "playing") return 0.92;
    if (state === "dying") return 0.38;
    return 0.64;
  }

  function setMusicLevel(level) {
    if (!musicGain || !audioCtx) return;
    if (Math.abs(level - musicLevel) < 0.02) return;
    musicLevel = level;
    const now = audioCtx.currentTime;
    musicGain.gain.cancelScheduledValues(now);
    musicGain.gain.setValueAtTime(Math.max(0.0001, musicGain.gain.value), now);
    musicGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, level), now + 0.16);
  }

  function stopMusic() {
    musicOn = false;
    if (musicTimer) {
      window.clearTimeout(musicTimer);
      musicTimer = 0;
    }
    setMusicLevel(0.0001);
  }

  function startMusic() {
    if (musicOn || muted || !audioCtx) return;
    ensureMusicBus();
    musicOn = true;
    if (musicNext < audioCtx.currentTime + 0.02) musicNext = audioCtx.currentTime + 0.05;
    scheduleMusic();
    setMusicLevel(musicTarget());
  }

  function syncMusic() {
    if (muted || state === "paused" || !audioCtx || audioCtx.state === "suspended") {
      stopMusic();
      return;
    }
    startMusic();
    setMusicLevel(musicTarget());
  }

  soundBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    e.currentTarget.blur();
    muted = !muted;
    soundBtn.textContent = muted ? "🔇" : "🔊";
    soundBtn.setAttribute("aria-label", muted ? "Unmute sound and music" : "Mute sound and music");
    if (muted) syncMusic();
    else { ensureAudio(); syncMusic(); sfx.start(); }
  });

  let best = 0;
  try { best = parseInt(localStorage.getItem("flappy-best") || "0", 10) || 0; } catch (_) {}
  bestScoreEl.textContent = best;

  const NAME_KEY = "flappy-pilot-name";
  const PLAYER_KEY = "flappy-player-id";
  const BOARD_CACHE_KEY = "flappy-remote-board";
  const THEME_KEY = "flappy-theme";
  const MAX_ENTRIES = 10;
  let themeId = "classic";
  let remoteBoard = [];
  let ownRank = null;
  let boardMessage = "Loading top pilots…";
  let activeRun = null;
  let saveTimer = 0;
  let runSeq = 0;
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme && THEMES[savedTheme]) themeId = savedTheme;
  } catch (_) {}

  function currentTheme() { return THEMES[themeId]; }

  let lastChrome = "";
  function applyTheme(id) {
    if (!THEMES[id]) return;
    themeId = id;
    document.documentElement.dataset.theme = id;
    document.querySelectorAll(".theme-chip").forEach((btn) => {
      const on = btn.dataset.theme === id;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    try { localStorage.setItem(THEME_KEY, id); } catch (_) {}
    lastChrome = "";
  }

  function cleanName(value) {
    return String(value || "").toUpperCase().replace(/[^A-Z0-9 ]/g, "").trim().slice(0, 12);
  }

  function getPilotName() {
    const typed = cleanName(playerNameInput.value || playerNameStart.value);
    return typed || "PILOT";
  }

  function playerId() {
    try {
      let id = localStorage.getItem(PLAYER_KEY) || "";
      if (!/^[A-Za-z0-9-]{8,64}$/.test(id)) {
        id = (window.crypto && crypto.randomUUID ? crypto.randomUUID() : "pilot-" + Date.now().toString(36) + Math.random().toString(36).slice(2));
        id = id.replace(/[^A-Za-z0-9-]/g, "").slice(0, 64);
        localStorage.setItem(PLAYER_KEY, id);
      }
      return id;
    } catch (_) {
      return "pilot-guest-device";
    }
  }

  function supabaseConfig() {
    const cfg = window.SUPABASE_CONFIG || {};
    const url = String(cfg.url || "").replace(/\/$/, "");
    const key = String(cfg.anonKey || "");
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) || key.length < 20) return null;
    return { url, key };
  }

  function cacheBoard(entries) {
    try { localStorage.setItem(BOARD_CACHE_KEY, JSON.stringify(entries)); } catch (_) {}
  }

  function readCachedBoard() {
    try {
      const data = JSON.parse(localStorage.getItem(BOARD_CACHE_KEY) || "[]");
      if (!Array.isArray(data)) return [];
      return data.filter((e) => e && e.id && Number.isFinite(e.score)).slice(0, MAX_ENTRIES);
    } catch (_) {
      return [];
    }
  }

  async function supabaseFetch(path, options) {
    const cfg = supabaseConfig();
    if (!cfg) throw new Error("Supabase is not configured.");
    const headers = {
      apikey: cfg.key,
      Authorization: "Bearer " + cfg.key,
      Accept: "application/json"
    };
    const body = options && options.body;
    if (body) {
      headers["Content-Type"] = "application/json";
      headers.Prefer = "return=minimal";
    }
    const res = await fetch(cfg.url + "/rest/v1/" + path, {
      method: (options && options.method) || "GET",
      headers,
      body: body ? JSON.stringify(body) : undefined,
      keepalive: !!(options && options.keepalive)
    });
    if (!res.ok) {
      let message = res.statusText;
      try {
        const payload = await res.json();
        message = payload.message || payload.error || message;
        if (payload.code === "PGRST205") message = "Run supabase-setup.sql once in the Supabase SQL editor.";
      } catch (_) {}
      const error = new Error(message);
      error.status = res.status;
      throw error;
    }
    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  function mapRemote(row) {
    return {
      id: String(row.player_id),
      name: cleanName(row.player_name) || "PILOT",
      score: Math.max(0, Math.floor(Number(row.score) || 0)),
      date: Date.parse(row.created_at) || Date.now()
    };
  }

  function paintTopStrip() {
    if (!remoteBoard.length) {
      topStrip.textContent = boardMessage || "No pilots on the board yet.";
      return;
    }
    topStrip.textContent = remoteBoard.slice(0, 3).map((entry, i) => {
      return (i + 1) + ". " + entry.name + " " + entry.score;
    }).join("   ·   ");
  }

  function renderBoard() {
    boardStatus.textContent = boardMessage;
    boardList.replaceChildren();
    paintTopStrip();

    if (!remoteBoard.length) {
      const empty = document.createElement("div");
      empty.className = "board-empty";
      empty.textContent = boardMessage || "No scores yet — be the first pilot!";
      boardList.appendChild(empty);
    } else {
      const me = playerId();
      remoteBoard.forEach((entry, i) => {
        const mine = entry.id === me;
        const row = document.createElement("div");
        row.className = "board-row" + (mine ? " is-latest" : "");

        const rank = document.createElement("span");
        rank.className = "board-rank";
        rank.textContent = i === 0 ? "♛" : String(i + 1);

        const name = document.createElement("span");
        name.className = "board-name";
        name.textContent = entry.name;
        if (mine) {
          const badge = document.createElement("span");
          badge.className = "you-badge";
          badge.textContent = "YOU";
          name.appendChild(badge);
        }

        const scoreEl = document.createElement("span");
        scoreEl.className = "board-score";
        scoreEl.textContent = String(entry.score);

        const date = document.createElement("span");
        date.className = "board-date";
        date.textContent = new Date(entry.date).toLocaleDateString(undefined, { month: "short", day: "numeric" });

        row.append(rank, name, scoreEl, date);
        boardList.appendChild(row);
      });
    }

    const me = playerId();
    const onBoard = remoteBoard.some((entry) => entry.id === me);
    if (!onBoard && ownRank && ownRank.rank) {
      boardYou.hidden = false;
      boardYou.textContent = "You are #" + ownRank.rank + " with " + ownRank.best_score + " as " + getPilotName();
    } else {
      boardYou.hidden = true;
      boardYou.textContent = "";
    }
  }

  async function refreshBoard() {
    try {
      const rows = await supabaseFetch(
        "flappy_leaderboard?select=player_id,player_name,score,created_at&order=score.desc,created_at.asc&limit=" + MAX_ENTRIES
      );
      remoteBoard = (rows || []).map(mapRemote);
      cacheBoard(remoteBoard);
      boardMessage = remoteBoard.length ? "Updated just now" : "No scores yet — be the first pilot!";
      try {
        const rankRows = await supabaseFetch("rpc/flappy_player_rank", {
          method: "POST",
          body: { pid: playerId() }
        });
        ownRank = rankRows && rankRows[0] ? rankRows[0] : null;
        if (ownRank && ownRank.best_score > best) {
          best = ownRank.best_score;
          bestScoreEl.textContent = best;
          try { localStorage.setItem("flappy-best", String(best)); } catch (_) {}
        }
      } catch (_) {
        ownRank = null;
      }
    } catch (error) {
      if (!remoteBoard.length) remoteBoard = readCachedBoard();
      const offline = /failed to fetch|networkerror|load failed/i.test(error.message);
      const message = offline ? "Live leaderboard is unreachable right now." : error.message;
      boardMessage = remoteBoard.length ? "Showing the last live board. " + message : message;
    }
    renderBoard();
  }

  function showRankNote(text) {
    rankNote.hidden = !text;
    rankNote.textContent = text || "";
  }

  function queueScore(value) {
    const points = Math.floor(value);
    if (points <= 0) {
      showRankNote("");
      return;
    }
    activeRun = { id: ++runSeq, score: points, saved: false, inflight: false, name: "" };
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushScore, 900);
    showRankNote("Saving score…");
  }

  async function insertScore(name, points) {
    await supabaseFetch("flappy_scores", {
      method: "POST",
      body: { player_id: playerId(), player_name: name, score: points },
      keepalive: true
    });
  }

  async function flushScore() {
    const run = activeRun;
    if (!run || run.saved || run.inflight || run.score <= 0) return;
    const name = getPilotName();
    run.inflight = true;
    try {
      await insertScore(name, run.score);
      run.saved = true;
      run.name = name;
      await refreshBoard();
      const place = ownRank && ownRank.rank ? " · global rank #" + ownRank.rank : "";
      showRankNote("Score saved" + place);
      announce("Score saved for " + name + place + ".");
    } catch (error) {
      showRankNote("Could not save online. " + error.message);
    } finally {
      run.inflight = false;
    }
  }

  function syncNameInputs(source) {
    const name = cleanName(source ? source.value : (playerNameStart.value || playerNameInput.value));
    playerNameInput.value = name;
    playerNameStart.value = name;
    try {
      if (name) localStorage.setItem(NAME_KEY, name);
      else localStorage.removeItem(NAME_KEY);
    } catch (_) {}
    if (activeRun && !activeRun.saved) {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(flushScore, 700);
    }
  }

  async function commitName() {
    syncNameInputs(playerNameInput.value ? playerNameInput : playerNameStart);
    const run = activeRun;
    if (run && run.saved && run.name && run.name !== getPilotName() && !run.inflight) {
      run.inflight = true;
      try {
        await insertScore(getPilotName(), run.score);
        run.name = getPilotName();
        await refreshBoard();
      } catch (_) {}
      run.inflight = false;
    } else {
      flushScore();
    }
  }

  function bindNameInputs() {
    let saved = "";
    try { saved = cleanName(localStorage.getItem(NAME_KEY) || ""); } catch (_) {}
    playerNameInput.value = saved;
    playerNameStart.value = saved;
    [playerNameInput, playerNameStart].forEach((input) => {
      input.addEventListener("input", () => syncNameInputs(input));
      input.addEventListener("change", commitName);
      input.addEventListener("blur", commitName);
    });
  }

  function openBoard() {
    flushScore();
    leaderboardOverlay.classList.remove("hidden");
    boardMessage = remoteBoard.length ? boardMessage : "Loading top pilots…";
    renderBoard();
    refreshBoard();
  }

  function closeBoard() {
    leaderboardOverlay.classList.add("hidden");
  }

  let state = "ready";
  let prevState = "playing";
  let score = 0;
  let groundOffset = 0;
  let time = 0;
  let cycleTime = 12;
  let lastTs = 0;
  let spawnTimer = 0;
  let deathTimer = 0;
  let shield = 0;
  let slowTimer = 0;
  let invuln = 0;
  let pipesSpawned = 0;
  let lastPower = false;
  let announcedCycle = "";

  const bird = { x: BIRD_X, y: 300, vy: 0, rot: 0, wing: 0 };
  let pipes = [];
  let particles = [];
  let floaters = [];
  const reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clouds = [
    { x: 30, y: 78, s: 1.05, v: 13, layer: 1 },
    { x: 210, y: 54, s: 0.72, v: 8, layer: 0 },
    { x: 360, y: 150, s: 1.15, v: 16, layer: 1 },
    { x: 120, y: 200, s: 0.55, v: 7, layer: 0 },
    { x: 460, y: 96, s: 0.88, v: 11, layer: 1 }
  ];

  const stars = Array.from({ length: 42 }, () => ({
    x: Math.random() * W,
    y: Math.random() * 340,
    r: Math.random() * 1.3 + 0.4,
    p: Math.random() * Math.PI * 2
  }));

  const rand = (a, b) => a + Math.random() * (b - a);
  const groundY = () => H - GROUND_H;
  const pipeSpeed = () => {
    const base = 150 + Math.min(score * 3.2, 62);
    return slowTimer > 0 ? base * SLOW_FACTOR : base;
  };
  const gapSize = () => 194 - Math.min(score * 2.6, 46);
  const pipeSpacing = () => 228;

  function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function lerpHex(a, b, t) {
    const pa = hexToRgb(a);
    const pb = hexToRgb(b);
    const u = Math.max(0, Math.min(1, t));
    return "rgb(" + pa.map((v, i) => Math.round(v + (pb[i] - v) * u)).join(", ") + ")";
  }

  function cyclePhase() {
    return ((cycleTime % CYCLE) + CYCLE) % CYCLE / CYCLE;
  }

  function sampleCycle(theme, phase) {
    const keys = [
      { t: 0.00, sky: theme.dawn, night: 0.22, name: "Dawn" },
      { t: 0.12, sky: theme.dawn, night: 0.05, name: "Dawn" },
      { t: 0.22, sky: theme.day, night: 0, name: "Day" },
      { t: 0.46, sky: theme.day, night: 0, name: "Day" },
      { t: 0.58, sky: theme.dusk, night: 0.42, name: "Dusk" },
      { t: 0.70, sky: theme.night, night: 1, name: "Night" },
      { t: 0.86, sky: theme.night, night: 0.88, name: "Night" },
      { t: 1.00, sky: theme.dawn, night: 0.22, name: "Dawn" }
    ];
    let i = 0;
    for (let k = 0; k < keys.length - 1; k++) {
      if (phase >= keys[k].t && phase <= keys[k + 1].t) { i = k; break; }
    }
    const a = keys[i];
    const b = keys[i + 1];
    const u = (phase - a.t) / ((b.t - a.t) || 1);
    const smooth = u * u * (3 - 2 * u);
    return {
      sky: a.sky.map((color, idx) => lerpHex(color, b.sky[idx], smooth)),
      night: a.night + (b.night - a.night) * smooth,
      name: smooth < 0.5 ? a.name : b.name
    };
  }

  function arcPoint(t) {
    const u = Math.max(0, Math.min(1, t));
    return { x: 36 + u * (W - 72), y: 168 - Math.sin(u * Math.PI) * 118 };
  }

  function bodiesFor(phase) {
    let sun = null;
    let moon = null;
    if (phase >= 0.02 && phase <= 0.62) sun = arcPoint((phase - 0.02) / 0.60);
    if (phase >= 0.58) moon = arcPoint((phase - 0.58) / 0.42);
    else if (phase <= 0.08) moon = arcPoint((phase + 0.42) / 0.50);
    return { sun, moon };
  }

  function haptic(pattern) {
    if (navigator.vibrate) navigator.vibrate(pattern);
  }

  function announce(text) {
    announcer.textContent = text;
  }

  function shadeRgb(color, amount) {
    const nums = String(color).match(/\d+/g);
    if (!nums) return color;
    const c = nums.map((n) => Math.max(0, Math.round(Number(n) * (1 - amount))));
    return "rgb(" + c[0] + ", " + c[1] + ", " + c[2] + ")";
  }

  function quantizeColor(color) {
    const nums = String(color).match(/\d+/g);
    if (!nums) return color;
    return "rgb(" + nums.map((n) => Math.round(Number(n) / 10) * 10).join(", ") + ")";
  }

  function syncPageSky(top, deep) {
    const qTop = quantizeColor(top);
    const qDeep = quantizeColor(deep);
    const key = qTop + "|" + qDeep;
    if (key === lastChrome) return;
    lastChrome = key;
    document.documentElement.style.setProperty("--page-sky", qTop);
    document.documentElement.style.setProperty("--page-deep", qDeep);
    if (themeMeta) themeMeta.setAttribute("content", qTop);
  }

  function refreshHud(cycleName) {
    if (!hudCycle || hud.hidden) return;
    const cycleText = (CYCLE_ICON[cycleName] || "☀") + " " + cycleName;
    if (hudCycle.textContent !== cycleText) hudCycle.textContent = cycleText;
    const bits = [];
    if (shield) bits.push("🛡 Shield");
    if (slowTimer > 0) bits.push("⏱ " + slowTimer.toFixed(1));
    const fx = bits.join("  ");
    if (hudFx.dataset.v !== fx) {
      hudFx.dataset.v = fx;
      hudFx.hidden = fx.length === 0;
      hudFx.textContent = fx;
    }
  }

  function maybeAnnounceCycle(name) {
    if (state !== "playing" || name === announcedCycle) return;
    if (name !== "Night" && name !== "Dawn") {
      announcedCycle = name;
      return;
    }
    announcedCycle = name;
    announce(name + ".");
  }

  function addFloater(text, x, y, size, color) {
    floaters.push({
      text, x, y,
      size: size || 22,
      color: color || "#fff8dc",
      life: 0.9,
      maxLife: 0.9
    });
  }

  function flashScreen(color) {
    if (reduceMotion) return;
    flash.style.background = color || "#fff";
    flash.classList.remove("active");
    void flash.offsetWidth;
    flash.classList.add("active");
  }

  function shakeScreen() {
    if (reduceMotion) return;
    shell.classList.remove("shake");
    void shell.offsetWidth;
    shell.classList.add("shake");
  }

  function reset() {
    score = 0;
    pipes = [];
    particles = [];
    floaters = [];
    bird.y = 300;
    bird.vy = 0;
    bird.rot = 0;
    bird.wing = 0;
    spawnTimer = 1.05;
    deathTimer = 0;
    shield = 0;
    slowTimer = 0;
    invuln = 0;
    pipesSpawned = 0;
    lastPower = false;
    announcedCycle = "";
    for (const c of clouds) c.x = rand(-40, W + 40);
  }

  function pickPowerup() {
    const bag = ["bonus", "bonus"];
    if (!shield) bag.push("shield", "shield");
    if (slowTimer <= 0) bag.push("slow");
    return bag[Math.floor(Math.random() * bag.length)];
  }

  function addPipe() {
    const gap = gapSize();
    const minTop = 70;
    const maxTop = groundY() - gap - 70;
    const top = rand(minTop, Math.max(minTop + 10, maxTop));
    const pipe = { x: W + 40, top, gap, passed: false, powerup: null };
    pipesSpawned += 1;
    if (pipesSpawned > 2 && !lastPower && Math.random() < 0.32) {
      pipe.powerup = { kind: pickPowerup(), taken: false, bob: rand(0, Math.PI * 2) };
      lastPower = true;
    } else {
      lastPower = false;
    }
    pipes.push(pipe);
  }

  function spawnParticles(x, y, count, color, power) {
    const scale = power || 1;
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const sp = rand(40, 190) * scale;
      particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 30,
        life: rand(0.25, 0.6),
        maxLife: 0.6,
        r: rand(2, 5),
        color
      });
    }
  }

  function addPoints(n, x, y) {
    const before = score;
    score += n;
    hudBest.textContent = String(Math.max(best, score));
    if (n === 1) addFloater("+1", x, y, 22, "#fff8dc");
    else addFloater("+" + n, x, y, 26, "#ffe58a");
    for (let s = before + 1; s <= score; s++) {
      if (s % 5 === 0) {
        addFloater(s % 10 === 0 ? s + " POINTS!" : "NICE FLYING!", W / 2, 148, 26, "#fff3a8");
        announce(s + " points!");
        break;
      }
    }
  }

  function showPauseChrome() {
    pauseOverlay.classList.remove("hidden");
    pauseBtn.textContent = "▶";
    pauseBtn.setAttribute("aria-label", "Resume game");
  }

  function showStart() {
    state = "ready";
    hud.hidden = true;
    pauseOverlay.classList.add("hidden");
    overlay.classList.remove("hidden");
    startCard.classList.remove("hidden");
    overCard.classList.add("hidden");
    announce("Flappy Bird ready. Tap or press Space to start.");
  }

  function startGame() {
    flushScore();
    ensureAudio();
    reset();
    state = "playing";
    overlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    leaderboardOverlay.classList.add("hidden");
    hud.hidden = false;
    pauseBtn.textContent = "⏸";
    pauseBtn.setAttribute("aria-label", "Pause game");
    hudBest.textContent = String(best);
    announce("Game started. Fly through the pipes.");
    syncMusic();
    sfx.start();
    flap();
  }

  function gameOver() {
    if (state !== "playing") return;
    state = "dying";
    sfx.hit();
    haptic([35, 45, 30]);
    shakeScreen();
    flashScreen("#fff");
    spawnParticles(bird.x, bird.y, 16, "#fff3c4", 1.2);

    const isBest = score > best;
    if (isBest) {
      best = score;
      try { localStorage.setItem("flappy-best", String(best)); } catch (_) {}
    }
    finalScoreEl.textContent = score;
    bestScoreEl.textContent = best;
    hudBest.textContent = String(best);
    newBestEl.hidden = !isBest || score === 0;
    announce("Game over. Score " + score + ". Best " + best + ".");
    syncMusic();

    let rank = "none";
    let icon = "★";
    if (score >= 40) { rank = "platinum"; icon = "♛"; }
    else if (score >= 25) { rank = "gold"; icon = "★"; }
    else if (score >= 12) { rank = "silver"; icon = "★"; }
    else if (score >= 5) { rank = "bronze"; icon = "★"; }
    medalEl.dataset.rank = rank;
    medalEl.textContent = icon;

    queueScore(score);
  }

  function finishDeath() {
    if (state !== "dying") return;
    state = "over";
    sfx.die();
    hud.hidden = true;
    overlay.classList.remove("hidden");
    overCard.classList.remove("hidden");
    startCard.classList.add("hidden");
    syncMusic();
  }

  function flap() {
    if (state !== "playing") return;
    bird.vy = FLAP_V;
    bird.wing = 1;
    spawnParticles(bird.x - 14, bird.y + 6, 5, "#ffffff", 0.45);
    sfx.flap();
    haptic(8);
  }

  function useShield(pipe) {
    shield = 0;
    invuln = 1.15;
    if (pipe) bird.y = pipe.top + pipe.gap / 2;
    bird.vy = -220;
    sfx.saved();
    haptic([18, 24, 16]);
    flashScreen("#bfe9ff");
    addFloater("SAVED!", bird.x + 18, bird.y - 28, 22, "#d7f3ff");
    spawnParticles(bird.x, bird.y, 14, "#9adfff", 1);
    announce("Shield saved you.");
  }

  function grantPower(kind, pos) {
    if (kind === "shield") {
      shield = 1;
      sfx.shield();
      addFloater("SHIELD", pos.x, pos.y - 22, 18, "#e7f7ff");
      announce("Shield collected.");
    } else if (kind === "slow") {
      slowTimer = 4.6;
      sfx.slow();
      addFloater("SLOW-MO", pos.x, pos.y - 22, 18, "#f3eaff");
      announce("Slow motion.");
    } else {
      addPoints(3, pos.x, pos.y - 10);
      sfx.bonus();
      announce("Bonus plus 3.");
    }
    spawnParticles(pos.x, pos.y, 12, POWER[kind].color, 0.8);
    haptic(12);
  }

  function powerupCenter(p) {
    return {
      x: p.x + PIPE_W / 2,
      y: p.top + p.gap * 0.5 + Math.sin(time * 3 + p.powerup.bob) * 7
    };
  }

  function tryCollect(p) {
    if (!p.powerup || p.powerup.taken) return;
    const pos = powerupCenter(p);
    const dx = bird.x - pos.x;
    const dy = bird.y - pos.y;
    if (dx * dx + dy * dy > 31 * 31) return;
    p.powerup.taken = true;
    grantPower(p.powerup.kind, pos);
  }

  function togglePause() {
    if (state === "paused") {
      state = prevState;
      pauseOverlay.classList.add("hidden");
      pauseBtn.textContent = "⏸";
      pauseBtn.setAttribute("aria-label", "Pause game");
      announce("Game resumed.");
    } else if (state === "playing" || state === "dying") {
      prevState = state;
      state = "paused";
      showPauseChrome();
      announce("Game paused.");
    }
    syncMusic();
  }

  function handleFlapInput(e) {
    if (e && e.target && e.target.closest && e.target.closest("button, input, a")) return;
    if (!leaderboardOverlay.classList.contains("hidden")) return;
    if (state === "ready" || state === "over") startGame();
    else if (state === "playing") flap();
    else if (state === "paused") togglePause();
  }

  startBtn.addEventListener("click", (e) => { e.stopPropagation(); e.currentTarget.blur(); startGame(); });
  restartBtn.addEventListener("click", (e) => { e.stopPropagation(); e.currentTarget.blur(); startGame(); });
  pauseBtn.addEventListener("click", (e) => { e.stopPropagation(); e.currentTarget.blur(); togglePause(); });
  resumeBtn.addEventListener("click", (e) => { e.stopPropagation(); e.currentTarget.blur(); togglePause(); });
  pauseRestartBtn.addEventListener("click", (e) => { e.stopPropagation(); e.currentTarget.blur(); startGame(); });
  pauseBoardBtn.addEventListener("click", (e) => { e.stopPropagation(); e.currentTarget.blur(); openBoard(); });
  onPress(pauseOverlay, (e) => { if (e.target === pauseOverlay) togglePause(); });
  for (const btn of [leaderboardBtn, leaderboardBtn2]) {
    btn.addEventListener("click", (e) => { e.stopPropagation(); e.currentTarget.blur(); openBoard(); });
  }
  closeBoardBtn.addEventListener("click", (e) => { e.stopPropagation(); e.currentTarget.blur(); closeBoard(); });
  onPress(leaderboardOverlay, (e) => { if (e.target === leaderboardOverlay) closeBoard(); });

  document.querySelectorAll(".theme-chip").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      btn.blur();
      applyTheme(btn.dataset.theme);
      if (!muted) { ensureAudio(); sfx.tick(); }
    });
  });

  bindNameInputs();

  onPress(overlay, handleFlapInput);
  onPress(canvas, (e) => { if (e.preventDefault) e.preventDefault(); handleFlapInput(e); });
  shell.addEventListener("contextmenu", (e) => e.preventDefault());
  document.addEventListener("contextmenu", (e) => {
    if (e.target === canvas || shell.contains(e.target)) e.preventDefault();
  });

  const unlockOnce = () => { ensureAudio(); syncMusic(); window.removeEventListener("keydown", unlockOnce); };
  window.addEventListener("keydown", unlockOnce, { once: true });

  window.addEventListener("keydown", (e) => {
    if (document.activeElement === playerNameInput || document.activeElement === playerNameStart) return;
    if (!leaderboardOverlay.classList.contains("hidden")) {
      if (e.code === "Escape" || e.code === "Enter" || e.code === "Space") {
        e.preventDefault();
        closeBoard();
      }
      return;
    }
    if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW" || e.code === "Enter") {
      e.preventDefault();
      if (e.repeat) return;
      handleFlapInput();
    } else if (e.code === "KeyP" || e.code === "Escape") {
      e.preventDefault();
      togglePause();
    }
  });

  function pauseWhenAway() {
    if (state === "playing" || state === "dying") {
      prevState = state;
      state = "paused";
      showPauseChrome();
      syncMusic();
    }
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseWhenAway();
  });
  window.addEventListener("pagehide", pauseWhenAway);

  function update(dt) {
    time += dt;
    cycleTime += dt;
    if (slowTimer > 0) slowTimer = Math.max(0, slowTimer - dt);
    if (invuln > 0) invuln = Math.max(0, invuln - dt);

    const speedNow = pipeSpeed();
    groundOffset = (groundOffset + speedNow * dt) % 10080;
    const cloudScale = slowTimer > 0 ? SLOW_FACTOR : 1;
    for (const c of clouds) {
      c.x -= c.v * dt * cloudScale;
      if (c.x < -160) { c.x = W + rand(24, 160); c.y = rand(46, 220); }
    }

    if (state === "playing") {
      bird.vy = Math.min(bird.vy + GRAVITY * dt, TERMINAL_V);
      bird.y += bird.vy * dt;
      bird.wing = Math.max(0, bird.wing - dt * 5);
      const target = Math.max(-0.5, Math.min(1.25, bird.vy / 520));
      bird.rot += (target - bird.rot) * Math.min(1, dt * 10);
      if (bird.y - BIRD_R < 0) { bird.y = BIRD_R; bird.vy = 0; }

      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        addPipe();
        spawnTimer = pipeSpacing() / pipeSpeed();
      }

      const speed = pipeSpeed();
      for (const p of pipes) {
        p.x -= speed * dt;
        if (!p.passed && p.x + PIPE_W < bird.x - BIRD_R) {
          p.passed = true;
          addPoints(1, bird.x + 26, bird.y - 20);
          sfx.score();
          haptic(15);
          spawnParticles(bird.x + 20, bird.y, 8, "#fff8b0", 0.55);
        }
      }
      pipes = pipes.filter((p) => p.x > -CAP_W - 20);
      for (const p of pipes) tryCollect(p);

      if (bird.y + BIRD_R >= groundY()) {
        if (invuln > 0) {
          bird.y = groundY() - BIRD_R;
          bird.vy = Math.min(bird.vy, -120);
        } else if (shield > 0) {
          useShield(null);
          bird.y = groundY() - BIRD_R - 10;
          bird.vy = FLAP_V * 0.72;
        } else {
          bird.y = groundY() - BIRD_R;
          gameOver();
        }
      } else if (invuln <= 0) {
        const capOverhang = (CAP_W - PIPE_W) / 2;
        for (const p of pipes) {
          const bodyX = bird.x + BIRD_R > p.x && bird.x - BIRD_R < p.x + PIPE_W;
          const capX = bird.x + BIRD_R > p.x - capOverhang &&
                       bird.x - BIRD_R < p.x + PIPE_W + capOverhang;
          const gapBottom = p.top + p.gap;
          const topBody = bodyX && bird.y - BIRD_R < p.top - CAP_H;
          const topCap = capX && bird.y - BIRD_R < p.top && bird.y + BIRD_R > p.top - CAP_H;
          const bottomCap = capX && bird.y + BIRD_R > gapBottom && bird.y - BIRD_R < gapBottom + CAP_H;
          const bottomBody = bodyX && bird.y + BIRD_R > gapBottom + CAP_H;
          if (topBody || topCap || bottomCap || bottomBody) {
            if (shield > 0) useShield(p);
            else gameOver();
            break;
          }
        }
      }
    } else if (state === "dying") {
      deathTimer += dt;
      bird.vy = Math.min(bird.vy + GRAVITY * dt, TERMINAL_V);
      bird.y = Math.min(bird.y + bird.vy * dt, groundY() - BIRD_R);
      bird.rot = Math.min(1.55, bird.rot + dt * 6);
      if (bird.y >= groundY() - BIRD_R && deathTimer > 0.55) finishDeath();
      if (deathTimer > 1.2) finishDeath();
    }

    for (const p of particles) {
      p.life -= dt;
      p.vy += 420 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    particles = particles.filter((p) => p.life > 0);
    for (const f of floaters) {
      f.life -= dt;
      f.y -= dt * 34;
    }
    floaters = floaters.filter((f) => f.life > 0);
  }

  function roundedRect(x, y, w, h, r) {
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawBackground(theme, cycle, phase) {
    const sky = ctx.createLinearGradient(0, 0, 0, groundY());
    sky.addColorStop(0, cycle.sky[0]);
    sky.addColorStop(0.58, cycle.sky[1]);
    sky.addColorStop(1, cycle.sky[2]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, groundY());

    const bodies = bodiesFor(phase);
    if (bodies.sun) drawSun(bodies.sun.x, bodies.sun.y, Math.max(0, 1 - cycle.night * 1.2), theme.sun);
    if (bodies.moon) drawMoon(bodies.moon.x, bodies.moon.y, Math.min(1, cycle.night * 1.25));
    drawStars(cycle.night);
    for (const c of clouds) if (c.layer === 0) drawCloud(c, cycle.night);
    drawHills(lerpHex(theme.hillFar, theme.hillNightFar, cycle.night), groundY() - 78, 58, 230, 0.16);
    for (const c of clouds) if (c.layer === 1) drawCloud(c, cycle.night);
    drawHills(lerpHex(theme.hillNear, theme.hillNightNear, cycle.night), groundY() - 26, 22, 156, 0.38);
    drawSkyline(lerpHex(theme.hillNightNear, "#070b12", 0.4), Math.max(0, cycle.night - 0.15));
  }

  function drawSun(x, y, alpha, color) {
    if (alpha <= 0.02) return;
    ctx.save();
    ctx.translate(x, y);
    if (!reduceMotion) {
      ctx.save();
      ctx.rotate(time * 0.12);
      ctx.globalAlpha = 0.28 * alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      for (let i = 0; i < 10; i++) {
        ctx.rotate(Math.PI / 5);
        ctx.beginPath();
        ctx.moveTo(26, 0);
        ctx.lineTo(44, 0);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.globalAlpha = alpha;
    const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 72);
    glow.addColorStop(0, "#fffef2");
    glow.addColorStop(0.32, color);
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 72, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff8dc";
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMoon(x, y, alpha) {
    if (alpha <= 0.02) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    const glow = ctx.createRadialGradient(x, y, 4, x, y, 46);
    glow.addColorStop(0, "rgba(255,248,220,0.5)");
    glow.addColorStop(1, "rgba(255,248,220,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f7f3dc";
    ctx.beginPath();
    ctx.arc(x, y, 15, 0.6, Math.PI * 2 - 0.35, false);
    ctx.arc(x + 7, y - 2, 12, Math.PI * 2 - 0.75, 0.9, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawStars(night) {
    if (night < 0.08) return;
    ctx.save();
    ctx.fillStyle = "#fff";
    for (const s of stars) {
      const tw = reduceMotion ? 0.75 : 0.45 + Math.sin(time * 2.2 + s.p) * 0.55;
      ctx.globalAlpha = Math.max(0, night * tw);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCloud(c, night) {
    ctx.save();
    ctx.globalAlpha = 0.88 - night * 0.32;
    ctx.translate(c.x, c.y);
    ctx.scale(c.s, c.s);
    ctx.fillStyle = lerpHex("#ffffff", "#93a6c2", Math.min(1, night * 0.9));
    ctx.beginPath();
    ctx.arc(0, 8, 16, 0, Math.PI * 2);
    ctx.arc(18, 2, 22, 0, Math.PI * 2);
    ctx.arc(40, 8, 15, 0, Math.PI * 2);
    ctx.arc(24, -10, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = lerpHex("#e7eef3", "#6d809c", Math.min(1, night * 0.9));
    ctx.beginPath();
    ctx.ellipse(20, 16, 26, 7, 0, 0, Math.PI);
    ctx.fill();
    ctx.restore();
  }

  function drawHills(color, baseline, amp, len, factor) {
    ctx.fillStyle = color;
    ctx.beginPath();
    const shift = (groundOffset * factor) % len;
    let started = false;
    for (let x = -len * 2; x <= W + len * 2; x += len) {
      const cx = x - shift;
      if (!started) {
        ctx.moveTo(cx, groundY());
        started = true;
      }
      ctx.quadraticCurveTo(cx + len * 0.28, baseline - amp, cx + len * 0.5, baseline);
      ctx.quadraticCurveTo(cx + len * 0.76, baseline - amp * 0.62, cx + len, baseline);
    }
    ctx.lineTo(W + 30, groundY());
    ctx.lineTo(-30, groundY());
    ctx.closePath();
    ctx.fill();
  }

  function drawSkyline(color, alpha) {
    if (alpha < 0.04) return;
    ctx.save();
    const unit = 36;
    const shift = (groundOffset * 0.22) % unit;
    const base = groundY();
    let i = 0;
    for (let x = -shift - unit; x < W + unit; x += unit) {
      const h = BUILDINGS[i % BUILDINGS.length];
      ctx.globalAlpha = Math.min(0.5, alpha);
      ctx.fillStyle = color;
      ctx.fillRect(x, base - h, 26, h);
      ctx.globalAlpha = Math.min(0.35, alpha * 0.7);
      ctx.fillStyle = "rgba(255, 214, 140, 0.85)";
      for (let wy = base - h + 7; wy < base - 8; wy += 11) {
        ctx.fillRect(x + 5, wy, 4, 3);
        ctx.fillRect(x + 15, wy, 4, 3);
      }
      i += 1;
    }
    ctx.restore();
  }

  function drawPipeBody(x, y, h, theme) {
    if (h <= 1) return;
    const grad = ctx.createLinearGradient(x, 0, x + PIPE_W, 0);
    grad.addColorStop(0, theme.pipe.dark);
    grad.addColorStop(0.2, theme.pipe.mid);
    grad.addColorStop(0.46, theme.pipe.light);
    grad.addColorStop(0.78, theme.pipe.mid);
    grad.addColorStop(1, theme.pipe.dark);
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, PIPE_W, h);
    ctx.strokeStyle = theme.pipe.edge;
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 1.5, y, PIPE_W - 3, h);
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.fillRect(x + 9, y, 6, h);
    ctx.fillStyle = "rgba(0,0,0,0.14)";
    ctx.fillRect(x + PIPE_W - 11, y, 7, h);
    ctx.fillStyle = "rgba(0,0,0,0.08)";
    for (let yy = y + 16; yy < y + h - 6; yy += 24) ctx.fillRect(x + 4, yy, PIPE_W - 8, 2);
  }

  function drawCap(x, y, theme) {
    const capX = x - (CAP_W - PIPE_W) / 2;
    const grad = ctx.createLinearGradient(capX, y, capX, y + CAP_H);
    grad.addColorStop(0, theme.pipe.hi);
    grad.addColorStop(0.42, theme.pipe.light);
    grad.addColorStop(1, theme.pipe.mid);
    ctx.fillStyle = grad;
    roundedRect(capX, y, CAP_W, CAP_H, 7);
    ctx.fill();
    ctx.strokeStyle = theme.pipe.edge;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.32)";
    roundedRect(capX + 7, y + 4, CAP_W - 14, 5, 3);
    ctx.fill();
    for (const rx of [capX + 14, capX + CAP_W - 14]) {
      ctx.fillStyle = theme.pipe.edge;
      ctx.beginPath();
      ctx.arc(rx, y + CAP_H * 0.58, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath();
      ctx.arc(rx - 0.8, y + CAP_H * 0.58 - 0.8, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawPipe(p, theme) {
    ctx.save();
    drawPipeBody(p.x, 0, p.top - CAP_H, theme);
    drawCap(p.x, p.top - CAP_H, theme);
    const bottomY = p.top + p.gap;
    drawPipeBody(p.x, bottomY + CAP_H, groundY() - bottomY - CAP_H, theme);
    drawCap(p.x, bottomY, theme);
    ctx.restore();
  }

  function fillStar(x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const outer = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      const inner = outer + Math.PI / 5;
      const ox = x + Math.cos(outer) * r;
      const oy = y + Math.sin(outer) * r;
      if (i === 0) ctx.moveTo(ox, oy);
      else ctx.lineTo(ox, oy);
      ctx.lineTo(x + Math.cos(inner) * r * 0.42, y + Math.sin(inner) * r * 0.42);
    }
    ctx.closePath();
  }

  function drawPowerup(p) {
    if (!p.powerup || p.powerup.taken) return;
    const spec = POWER[p.powerup.kind];
    const pos = powerupCenter(p);
    const pulse = 1 + Math.sin(time * 5 + p.powerup.bob) * 0.06;
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.scale(pulse, pulse);
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 26);
    glow.addColorStop(0, spec.glow);
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fffef8";
    ctx.strokeStyle = spec.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = spec.color;
    if (p.powerup.kind === "bonus") {
      fillStar(0, 0.5, 7.2);
      ctx.fill();
    } else if (p.powerup.kind === "shield") {
      ctx.beginPath();
      ctx.moveTo(0, -7.2);
      ctx.lineTo(6.4, -4.2);
      ctx.lineTo(5.4, 2.6);
      ctx.quadraticCurveTo(0, 8, -5.4, 2.6);
      ctx.lineTo(-6.4, -4.2);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.lineWidth = 2.3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 0.4, 5.6, 0.4, Math.PI * 1.65);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(3.6, -4.8);
      ctx.lineTo(6.8, -3.1);
      ctx.lineTo(3.8, -1.4);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawGround(theme, night) {
    const y = groundY();
    const dirt = lerpHex(theme.ground, "#3a3428", night * 0.45);
    const dirtDark = lerpHex(theme.groundDark, "#2a261e", night * 0.5);
    const grass = lerpHex(theme.grass, "#1c4a32", night * 0.55);
    const grassDark = lerpHex(theme.grassDark, "#143624", night * 0.55);
    const grad = ctx.createLinearGradient(0, y, 0, H);
    grad.addColorStop(0, dirt);
    grad.addColorStop(1, dirtDark);
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, W, GROUND_H);

    const tile = 48;
    const off = groundOffset % tile;
    ctx.fillStyle = dirtDark;
    for (let x = -off; x < W + tile; x += tile) {
      ctx.beginPath();
      ctx.moveTo(x, y + 28);
      ctx.lineTo(x + 22, y + 28);
      ctx.lineTo(x + 8, y + 42);
      ctx.lineTo(x - 14, y + 42);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    for (let x = -off; x < W + tile; x += tile) {
      ctx.beginPath();
      ctx.arc(x + 30, y + 62, 2.1, 0, Math.PI * 2);
      ctx.arc(x + 10, y + 80, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = grass;
    ctx.fillRect(0, y, W, 14);
    ctx.fillStyle = grassDark;
    const blade = 16;
    const boff = groundOffset % blade;
    for (let x = -boff; x < W + blade; x += blade) {
      ctx.beginPath();
      ctx.moveTo(x, y + 14);
      ctx.lineTo(x + 5, y + 2);
      ctx.lineTo(x + 10, y + 14);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = lerpHex(grassDark, "#0e2418", night * 0.35);
    ctx.fillRect(0, y + 14, W, 3);
  }

  function drawBirdShadow() {
    const dist = groundY() - bird.y;
    if (dist > 180) return;
    ctx.save();
    ctx.translate(bird.x, groundY() - 2);
    ctx.scale(1, 0.32);
    ctx.fillStyle = "rgba(0,0,0," + ((1 - dist / 180) * 0.22) + ")";
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBird(theme) {
    ctx.save();
    ctx.translate(bird.x, bird.y);
    ctx.rotate(bird.rot);
    const flapping = bird.wing > 0;
    const wingAngle = state === "dying"
      ? 0.85
      : flapping
        ? -1.15 * bird.wing
        : (reduceMotion ? -0.15 : Math.sin(time * 14) * 0.38);

    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = "#2a2118";
    ctx.lineWidth = 2.3;

    ctx.fillStyle = theme.tail;
    ctx.beginPath();
    ctx.moveTo(-10, -1);
    ctx.lineTo(-26, -10);
    ctx.lineTo(-18, 1);
    ctx.lineTo(-28, 5);
    ctx.lineTo(-16, 5);
    ctx.lineTo(-24, 12);
    ctx.lineTo(-8, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const body = ctx.createLinearGradient(0, -15, 2, 15);
    body.addColorStop(0, theme.birdTop);
    body.addColorStop(0.62, theme.birdTop);
    body.addColorStop(1, theme.birdBot);
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.ellipse(2, 1, 18, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = theme.belly;
    ctx.beginPath();
    ctx.ellipse(2, 7, 9, 5.5, 0, 0, Math.PI);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.beginPath();
    ctx.ellipse(-1, -5, 5, 2.2, -0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(-2, 3);
    ctx.rotate(wingAngle);
    ctx.fillStyle = theme.wing;
    ctx.beginPath();
    ctx.moveTo(3, -1);
    ctx.quadraticCurveTo(-8, -12, -20, -1);
    ctx.quadraticCurveTo(-12, 8, 5, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-1, 1);
    ctx.quadraticCurveTo(-10, -1, -15, 3);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = theme.birdTop;
    ctx.beginPath();
    ctx.moveTo(1, -11);
    ctx.lineTo(5, -19);
    ctx.lineTo(9, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(8.5, -4.5, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.lineWidth = 2.3;
    const look = Math.max(-1.3, Math.min(1.4, bird.vy / 420));
    ctx.fillStyle = "#24180f";
    ctx.beginPath();
    ctx.arc(9.8, -4.3 + look, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(10.5, -5.1 + look, 0.85, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = theme.beak;
    ctx.beginPath();
    ctx.moveTo(12, -0.5);
    ctx.lineTo(28, 2.2);
    ctx.lineTo(12, 5.4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(13, 2.6);
    ctx.lineTo(23, 3.5);
    ctx.stroke();
    ctx.restore();
  }

  function drawShield() {
    if (shield <= 0 && invuln <= 0) return;
    ctx.save();
    ctx.translate(bird.x, bird.y);
    ctx.globalAlpha = shield > 0 ? 0.9 : Math.max(0.15, invuln);
    ctx.strokeStyle = "#7fd4ff";
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 5]);
    ctx.rotate(reduceMotion ? 0 : time * 1.5);
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 1.65);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "rgba(210, 242, 255, 0.8)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawScore() {
    if (state === "ready" || state === "over") return;
    const text = String(score);
    ctx.save();
    ctx.font = "900 48px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    const x = W / 2;
    const y = 74;
    const width = Math.max(72, ctx.measureText(text).width + 34);
    ctx.fillStyle = "rgba(255, 248, 220, 0.88)";
    roundedRect(x - width / 2, y - 26, width, 50, 16);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(42, 33, 24, 0.55)";
    ctx.stroke();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "rgba(32, 24, 18, 0.72)";
    ctx.strokeText(text, x, y + 2);
    ctx.fillStyle = "#fff8dc";
    ctx.fillText(text, x, y + 2);
    ctx.restore();
  }

  function drawParticles() {
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawFloaters() {
    ctx.save();
    ctx.textAlign = "center";
    ctx.lineJoin = "round";
    for (const f of floaters) {
      ctx.globalAlpha = Math.min(1, (f.life / f.maxLife) * 1.6);
      ctx.font = "900 " + f.size + "px 'Trebuchet MS', sans-serif";
      ctx.lineWidth = 6;
      ctx.strokeStyle = "rgba(42, 33, 24, 0.62)";
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.restore();
  }

  function drawSlowTint() {
    ctx.save();
    ctx.fillStyle = "rgba(124, 92, 210, 0.08)";
    ctx.fillRect(0, 0, W, H);
    if (!reduceMotion) {
      ctx.globalAlpha = 0.2;
      ctx.strokeStyle = "#f4eeff";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      const drift = (time * 80) % 90;
      for (let i = 0; i < 5; i++) {
        const x = ((i * 84 - drift) % (W + 70)) - 30;
        ctx.beginPath();
        ctx.moveTo(x, 90 + i * 100);
        ctx.lineTo(x + 34, 90 + i * 100);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawVignette(night) {
    const g = ctx.createRadialGradient(W / 2, H * 0.42, H * 0.28, W / 2, H * 0.45, H * 0.72);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(0,0,0," + (0.08 + night * 0.2) + ")");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  function render() {
    const theme = currentTheme();
    const phase = cyclePhase();
    const cycle = sampleCycle(theme, phase);
    syncPageSky(cycle.sky[0], shadeRgb(cycle.sky[0], 0.22 + cycle.night * 0.28));
    refreshHud(cycle.name);
    maybeAnnounceCycle(cycle.name);

    ctx.clearRect(0, 0, W, H);
    drawBackground(theme, cycle, phase);
    for (const p of pipes) drawPipe(p, theme);
    for (const p of pipes) drawPowerup(p);
    drawGround(theme, cycle.night);
    if (state !== "ready") {
      drawBirdShadow();
      drawBird(theme);
      drawShield();
    }
    drawParticles();
    if (slowTimer > 0 && state !== "ready") drawSlowTint();
    drawVignette(cycle.night);
    drawScore();
    drawFloaters();
  }

  function frame(ts) {
    if (!lastTs) lastTs = ts;
    let dt = (ts - lastTs) / 1000;
    lastTs = ts;
    if (dt > 0.05) dt = 0.05;
    if (state !== "paused") update(dt);
    render();
    requestAnimationFrame(frame);
  }

  applyTheme(themeId);
  reset();
  showStart();
  remoteBoard = readCachedBoard();
  boardMessage = remoteBoard.length ? "Loading live leaderboard…" : "Loading top pilots…";
  renderBoard();
  refreshBoard();
  setInterval(() => { if (!document.hidden) refreshBoard(); }, 10000);
  window.addEventListener("pagehide", () => { flushScore(); });
  requestAnimationFrame(frame);
})();
