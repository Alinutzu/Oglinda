/* Oglinda — Prototip 1.1
   Te bați cu o fantomă care repetă exact ce ai făcut cu 3 secunde înainte.
   Totul se desenează din cod (Canvas 2D), fără imagini.
   Merge cu tastatură + mouse (PC) și cu degetele (telefon). */

(function () {
  "use strict";

  // ---------------------------------------------------------------- canvas
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const SFX = window.Sound || null;  // sunetul (js/sound.js); lipsește în testele din Node
  // Lumea se întinde pe forma ecranului: latura mică rămâne 600 de unități.
  const BASE_H = 600;
  let W = 960, H = 600;
  let CX = W / 2, CY = H / 2;
  let DPR = 1;
  let PX = 1;                     // pixeli de pe ecran pentru o unitate din lume
  let UI = 1;                     // mărește HUD-ul și butoanele de atingere pe ecrane mici
  let INS = { l: 0, r: 0, t: 0, b: 0 }; // zone sigure (notch) în unități din lume

  // ---------------------------------------------------------------- reguli
  const ARENA_R = 260;
  const PLAYER_R = 14;
  const PILLAR_OFFSETS = [
    { dx: -140, dy: -95, r: 24 },
    { dx: 140, dy: -95, r: 24 },
    { dx: 0, dy: 145, r: 24 }
  ];
  let PILLARS = [];
  // așezări de stâlpi (capitolul 1)
  const PILLAR_LAYOUTS = {
    three: PILLAR_OFFSETS,
    none: [],
    one: [{ dx: 0, dy: -90, r: 40 }],
    two: [{ dx: -115, dy: 20, r: 28 }, { dx: 115, dy: 20, r: 28 }]
  };
  // Capitolul 1: 8 camere. Fiecare are o regulă sucită a oglinzii.
  // par = timpul (secunde) sub care iei a treia stea.
  const CH1 = [
    { layout: "three", delay: 3, hp: 3, par: 20 },
    { layout: "none", delay: 3, hp: 3, par: 20 },
    { layout: "three", delay: 5, hp: 3, par: 24 },
    { layout: "three", delay: 3, hp: 3, par: 22, flip: true },
    { layout: "three", delay: 1.5, hp: 3, par: 22 },
    { layout: "one", delay: 3, hp: 3, par: 20 },
    { layout: "two", delay: 3, hp: 4, par: 24 },
    { layout: "three", rival: true, hp: 4, par: 30 }
  ];
  for (let i = 0; i < CH1.length; i++) {
    CH1[i].nameKey = "ch1_r" + (i + 1) + "_name";
    CH1[i].hintKey = "ch1_r" + (i + 1) + "_hint";
  }
  const CH1_SAVE = "oglinda_ch1";
  const SPEED = 225;              // pixeli / secundă
  const RANGE = 78;               // de la centrul tău la centrul țintei
  const ARC = Math.PI * 0.62;     // unghiul loviturii
  const ATTACK_ACTIVE = 0.11;     // cât ține lovitura
  const ATTACK_CD = 0.44;         // pauză între lovituri
  const ATTACK_BUFFER = 0.15;     // cât ținem minte un click
  const DELAY = 3.0;              // cât de veche e fantoma
  const DELAY_TICKS = Math.round(DELAY * 60);
  const MAX_DELAY = 5.0;          // cea mai lungă întârziere a oglinzii (capitolul 1)
  const HLEN = Math.round(MAX_DELAY * 60) + 2;
  const HP_MAX = 3;               // viața ta
  const MIRROR_HP = 4;            // viața oglinzii
  const ROUND_TIME = 45;          // secunde
  const REFORM = 3.0;             // cât e oglinda neatinsă după o lovitură
  const CONTACT_R = 26;           // cât de aproape poți ajunge de oglindă
  const PLAYER_INV = 1.0;         // cât ești protejat după o lovitură
  // fantoma prietenului (v0.10): te vede și ridică sabia înainte să lovească
  const FOE_WINDUP = 0.45;        // semnalul dinaintea loviturii
  const FOE_RECOVER = 0.42;       // pauza de după lovitură (când poate fi lovită)
  const FOE_SEES = 200;           // de la ce distanță se uită la tine
  // rivalul (v0.10): adversar adevărat, cu reacții
  const RIVAL_SPEED = 205;        // picioare ceva mai lente decât ale tale (225)
  const RIVAL_SPRINT = 1.24;      // când intră la atac
  const RIVAL_WINDUP = 0.45;      // cât ridică sabia înainte de lovitură
  const RIVAL_RECOVER = 0.36;     // cât e descoperit după lovitură
  const RIVAL_GAP = 0.85;         // pauză între două lovituri
  const RIVAL_REACH = 74;         // distanța la care ridică sabia
  const RIVAL_KEEP = 96;          // distanța la care se învârte
  const RIVAL_BREAK = 135;        // până aici se învârte; mai departe se apropie
  const STEP = 1 / 60;
  const HITSTOP = 0.06;
  const TAU = Math.PI * 2;
  const REPLAY_SEC = 3.4;             // cât de lungă e reluarea de la final (secunde)
  const REPLAY_N = Math.round(REPLAY_SEC * 60);
  const REPLAY_DELAY = 0.8;           // pauză până pornește reluarea
  const RPL_W = 640, RPL_H = 400;     // rezoluția de bază a reluării
  const MQ_REDUCE = (typeof window.matchMedia === "function")
    ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  const reducedMotion = () => !!(MQ_REDUCE && MQ_REDUCE.matches);

  const COL = {
    player: {
      core: "#fff6dd", body: "#f7d387", glow: "255,185,80", blade: "#ffe9a8",
      crest: "#e0a33a", armor: "#eebf66", armorHi: "#fff2c8", armorLo: "#7d4f1c",
      slit: "rgba(64,32,0,0.55)", guard: "#a26a26",
      capeA: "rgba(255,218,145,0.88)", capeMid: "rgba(255,168,78,0.5)", capeB: "rgba(255,120,40,0.05)"
    },
    mirror: {
      core: "#eefcff", body: "#bfe9ff", glow: "80,200,255", blade: "#bdf1ff",
      crest: "#8fdcf7", armor: "#8fd3f2", armorHi: "#f2fdff", armorLo: "#2c6f9c",
      slit: "rgba(8,44,74,0.55)", guard: "#3b86b4",
      capeA: "rgba(198,243,255,0.82)", capeMid: "rgba(110,200,255,0.42)", capeB: "rgba(60,150,255,0.04)",
      ribbon: "rgba(180,238,255,0.5)"
    }
  };

  // ---------------------------------------------------------------- stare
  const G = {
    state: "menu",              // menu | playing | ended
    tick: 0,
    timer: ROUND_TIME,
    wake: DELAY,
    endAge: 0,
    player: null,
    mirror: null,
    history: [],
    playerHp: HP_MAX, mirrorHp: MIRROR_HP,
    playerInv: 0,
    reform: 0,
    playerHitIds: new Set(),
    mirrorHitIds: new Set(),
    result: null,
    paused: false,
    mode: "mirror",           // mirror = oglinda ta | friend = fantoma prietenului | rival = duel | chapter = capitolul 1
    nextMode: "mirror",       // cu ce mod pornește următoarea rundă din meniu
    layout: "three",          // așezarea stâlpilor din camera curentă
    roomIdx: 0,               // camera din capitolul 1
    mirrorMax: MIRROR_HP,     // câte puncte are adversarul în camera curentă
    foe: null,                // fantoma prietenului (eșantioane decodate din link)
    foeState: null,           // starea fantomei în timpul rundei
    rival: null,              // starea rivalului (modul rival)
    ghostRec: [],             // ce ai jucat acum, pentru provocarea trimisă
    particles: [],
    trailP: [], trailM: [],
    shake: 0, flash: 0, flashColor: "255,255,255",
    hitstop: 0,
    mirrorAtkSig: 0, lastSec: ROUND_TIME,
    rec: [], sndLog: [],
    replay: { frames: [], t: 0, mark: null, timeUp: false, ev: [], nextEv: 0, done: false },
    input: { up: false, down: false, left: false, right: false, buffer: 0, space: false },
    mouse: { x: CX, y: CY, active: false },
    touch: { move: null, aim: null, held: false }
  };

  // ---------------------------------------------------------------- DOM
  const elStart = document.getElementById("screen-start");
  const elEnd = document.getElementById("screen-end");
  const elEndTitle = document.getElementById("end-title");
  const elEndSub = document.getElementById("end-sub");
  const btnStart = document.getElementById("btn-start");
  const btnRetry = document.getElementById("btn-retry");
  const btnPause = document.getElementById("btn-pause");
  const elReplay = document.getElementById("replay");
  const rctx = elReplay && elReplay.getContext ? elReplay.getContext("2d") : null;
  const btnNormal = document.getElementById("btn-normal");
  const challengeBox = document.getElementById("challenge-box");
  const btnShare = document.getElementById("btn-share");
  const shareBox = document.getElementById("share-box");
  const shareMsg = document.getElementById("share-msg");
  const shareLink = document.getElementById("share-link");
  const btnRival = document.getElementById("btn-rival");
  const btnMenu = document.getElementById("btn-menu");
  const btnChapter = document.getElementById("btn-chapter");
  const btnNext = document.getElementById("btn-next");
  const elEndStars = document.getElementById("end-stars");

  // orice sunet din timpul rundei e notat, ca să poată fi redat la reluare
  const snd = (name, opts) => {
    if (G.state === "playing" && G.sndLog) G.sndLog.push({ tick: G.tick, name: name, opts: opts || null });
    if (SFX) SFX.play(name, opts);
  };
  const panFor = (x) => Math.max(-0.7, Math.min(0.7, ((x - CX) / ARENA_R) * 0.55));

  // ---------------------------------------------------------------- pornire
  function init() {
    LANG = detectLang();
    applyLang();
    resize();
    window.addEventListener("resize", resize);
    bindInput();
    const unlock = () => { if (SFX) SFX.unlock(); };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    btnStart.addEventListener("click", () => startRound(G.nextMode));
    btnRetry.addEventListener("click", () => startRound(G.mode));
    if (btnNormal) {
      btnNormal.addEventListener("click", () => {
        unlock();
        snd("ui", { reverb: 0.12 });
        G.nextMode = "mirror";
        updateStartUI();
      });
    }
    if (btnRival) {
      btnRival.addEventListener("click", () => {
        unlock();
        snd("ui", { reverb: 0.12 });
        startRound("rival");
      });
    }
    if (btnChapter) {
      btnChapter.addEventListener("click", () => {
        unlock();
        snd("ui", { reverb: 0.12 });
        startChapter();
      });
    }
    if (btnNext) {
      btnNext.addEventListener("click", () => {
        if (G.state !== "ended" || G.mode !== "chapter") return;
        unlock();
        startRound("chapter", G.roomIdx + 1);
      });
    }
    if (btnMenu) {
      btnMenu.addEventListener("click", () => {
        if (G.state !== "ended") return;
        snd("ui", { reverb: 0.1 });
        showMenu();
      });
    }
    if (btnShare) btnShare.addEventListener("click", shareChallenge);
    if (shareLink) shareLink.addEventListener("focus", () => shareLink.select());
    loadChallenge();
    if (btnPause) {
      btnPause.addEventListener("click", () => {
        if (G.state !== "playing") return;
        setPaused(!G.paused);
      });
    }
    document.querySelectorAll("[data-lang]").forEach((el) => {
      el.addEventListener("click", () => {
        unlock();
        snd("ui", { reverb: 0.12 });
        setLang(el.dataset.lang);
      });
    });
    requestAnimationFrame(frame);
  }

  // Mută tot ce e în lume cu (dx, dy): când arena își schimbă forma (rotire,
  // redimensionare), centrul se mută, dar pozițiile relative rămân exact aceleași.
  function shiftWorld(dx, dy) {
    if (!dx && !dy) return;
    if (G.player) { G.player.x += dx; G.player.y += dy; }
    if (G.rival) { G.rival.x += dx; G.rival.y += dy; G.rival.px += dx; G.rival.py += dy; }
    for (let i = 0; i < G.history.length; i++) {
      const h = G.history[i];
      if (h) { h.x += dx; h.y += dy; }
    }
    const seen = new Set();
    const moveFrame = (f) => {
      if (!f || seen.has(f)) return;
      seen.add(f);
      f.px += dx; f.py += dy;
      if (f.mx !== null) { f.mx += dx; f.my += dy; }
    };
    for (let i = 0; i < G.rec.length; i++) moveFrame(G.rec[i]);
    for (let i = 0; i < G.replay.frames.length; i++) moveFrame(G.replay.frames[i]);
    const movePts = (arr) => {
      for (let i = 0; i < arr.length; i++) { arr[i].x += dx; arr[i].y += dy; }
    };
    movePts(G.trailP); movePts(G.trailM); movePts(G.particles);
    G.mouse.x += dx; G.mouse.y += dy;
    if (G.touch.move) {
      G.touch.move.ox += dx; G.touch.move.oy += dy;
      G.touch.move.x += dx; G.touch.move.y += dy;
    }
    if (G.touch.aim) { G.touch.aim.x += dx; G.touch.aim.y += dy; }
  }

  // așezarea stâlpilor pentru camera curentă (sau cea normală: trei stâlpi)
  function setLayout(name) {
    G.layout = PILLAR_LAYOUTS[name] ? name : "three";
    PILLARS = PILLAR_LAYOUTS[G.layout].map((p) => ({ x: CX + p.dx, y: CY + p.dy, r: p.r }));
  }

  // capitolul 1: camera curentă și stelele salvate în browser
  function curRoom() {
    return G.mode === "chapter" ? (CH1[G.roomIdx] || CH1[0]) : null;
  }
  function loadChapterStars() {
    try {
      if (typeof localStorage === "undefined") return [];
      const raw = localStorage.getItem(CH1_SAVE);
      const a = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(a)) return [];
      return a.map((v) => Math.max(0, Math.min(3, Math.floor(+v) || 0)));
    } catch (e) { return []; }
  }
  function saveChapterStars(stars) {
    try { if (typeof localStorage !== "undefined") localStorage.setItem(CH1_SAVE, JSON.stringify(stars)); } catch (e) {}
  }
  function chapterTotalStars() {
    const s = loadChapterStars();
    let n = 0;
    for (let i = 0; i < CH1.length; i++) n += s[i] || 0;
    return n;
  }
  function firstUnclearedRoom() {
    const s = loadChapterStars();
    for (let i = 0; i < CH1.length; i++) if (!(s[i] > 0)) return i;
    return 0;
  }
  function startChapter(idx) {
    G.roomIdx = idx !== undefined ? idx : firstUnclearedRoom();
    if (G.roomIdx < 0 || G.roomIdx >= CH1.length) G.roomIdx = 0;
    startRound("chapter");
  }

  function resize() {
    const oldCX = CX, oldCY = CY;
    DPR = Math.min(2, window.devicePixelRatio || 1);
    const r = canvas.getBoundingClientRect();
    const cw = r.width > 0 ? r.width : 960;
    const ch = r.height > 0 ? r.height : 600;
    const aspect = cw / ch;
    // latura mică a lumii rămâne 600; cealaltă se lunguiește după ecran
    if (aspect >= 1) {
      H = BASE_H;
      W = BASE_H * aspect;
    } else {
      W = BASE_H;
      H = BASE_H / aspect;
    }
    CX = W / 2;
    CY = H / 2;
    setLayout(G.layout);
    if (G.player) shiftWorld(CX - oldCX, CY - oldCY);
    PX = Math.min(cw / W, ch / H);
    UI = Math.max(1, Math.min(1.6, 1 / PX));
    // zonele sigure (notch) citite din CSS, trecute în unități din lume
    let il = 0, ir = 0, it = 0, ib = 0;
    const probe = document.getElementById("safe-probe");
    if (probe && typeof window.getComputedStyle === "function") {
      const cs = window.getComputedStyle(probe);
      il = parseFloat(cs.paddingLeft) || 0; ir = parseFloat(cs.paddingRight) || 0;
      it = parseFloat(cs.paddingTop) || 0; ib = parseFloat(cs.paddingBottom) || 0;
    }
    INS = { l: il / PX, r: ir / PX, t: it / PX, b: ib / PX };
    canvas.width = Math.round(cw * DPR);
    canvas.height = Math.round(ch * DPR);
    if (elReplay) {
      elReplay.width = Math.round(RPL_W * DPR);
      elReplay.height = Math.round(RPL_H * DPR);
    }
  }

  // ---------------------------------------------------------------- intrări
  function bindInput() {
    const keyMap = {
      KeyW: "up", ArrowUp: "up",
      KeyS: "down", ArrowDown: "down",
      KeyA: "left", ArrowLeft: "left",
      KeyD: "right", ArrowRight: "right"
    };

    window.addEventListener("keydown", (e) => {
      if (G.state === "playing" && G.paused) {
        // în pauză: orice tastă continuă runda
        if (e.code === "Space" || e.code === "Enter" || e.code === "KeyP" || e.code === "Escape") e.preventDefault();
        if (!e.repeat) setPaused(false);
        return;
      }
      if (G.state === "playing" && (e.code === "KeyP" || e.code === "Escape")) {
        e.preventDefault();
        if (!e.repeat) setPaused(true);
        return;
      }
      if (keyMap[e.code]) {
        G.input[keyMap[e.code]] = true;
        e.preventDefault();
        return;
      }
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        if (G.state === "playing") {
          if (e.code === "Space") G.input.space = true; // ținut apăsat = lovituri repetate
          if (!e.repeat) G.input.buffer = ATTACK_BUFFER;
          return;
        }
        if (e.repeat) return;
        if (G.state === "menu") {
          startRound(G.nextMode);
        } else if (G.state === "ended" && G.endAge > 0.4) {
          if (G.mode === "chapter") {
            // Enter: camera următoare dacă ai câștigat, altfel reiei camera
            if (G.result && G.result.outcome === "win" && !G.result.chapterDone) startRound("chapter", G.roomIdx + 1);
            else startRound("chapter");
          } else {
            startRound(G.mode);
          }
        }
      }
    });

    window.addEventListener("keyup", (e) => {
      if (e.code === "Space") G.input.space = false;
      if (keyMap[e.code]) {
        G.input[keyMap[e.code]] = false;
        e.preventDefault();
      }
    });

    window.addEventListener("blur", () => {
      G.input.up = G.input.down = G.input.left = G.input.right = false;
      G.input.space = false;
      G.touch.held = false;
      G.touch.move = null;
      G.touch.aim = null;
      if (G.state === "playing") setPaused(true);
    });
    if (document.addEventListener) {
      document.addEventListener("visibilitychange", () => {
        if (document.hidden && G.state === "playing") setPaused(true);
      });
    }

    const toWorld = (clientX, clientY) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((clientX - r.left) / r.width) * W,
        y: ((clientY - r.top) / r.height) * H
      };
    };

    // ---- mouse ----
    canvas.addEventListener("mousemove", (e) => {
      const p = toWorld(e.clientX, e.clientY);
      G.mouse.x = p.x; G.mouse.y = p.y; G.mouse.active = true;
    });

    canvas.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      if (G.state === "playing" && G.paused) { setPaused(false); return; }
      const p = toWorld(e.clientX, e.clientY);
      G.mouse.x = p.x; G.mouse.y = p.y; G.mouse.active = true;
      if (G.state === "playing") {
        G.input.buffer = ATTACK_BUFFER;
        G.touch.held = true;
      }
    });

    window.addEventListener("mouseup", () => { G.touch.held = false; });
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());

    // ---- degete (telefon, tabletă) ----
    canvas.addEventListener("touchstart", (e) => {
      e.preventDefault();
      if (G.state === "playing" && G.paused) { setPaused(false); return; }
      const r = canvas.getBoundingClientRect();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        const p = toWorld(t.clientX, t.clientY);
        const leftHalf = t.clientX < r.left + r.width * 0.5;
        if (!G.touch.move && leftHalf) {
          // joystick de mișcare
          G.touch.move = { id: t.identifier, ox: p.x, oy: p.y, x: p.x, y: p.y };
        } else if (!G.touch.aim) {
          // țintește și lovește
          G.touch.aim = { id: t.identifier, x: p.x, y: p.y };
          G.mouse.x = p.x; G.mouse.y = p.y; G.mouse.active = true;
          if (G.state === "playing") {
            G.input.buffer = ATTACK_BUFFER;
            G.touch.held = true;
          }
        }
      }
    }, { passive: false });

    canvas.addEventListener("touchmove", (e) => {
      e.preventDefault();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        const p = toWorld(t.clientX, t.clientY);
        if (G.touch.move && G.touch.move.id === t.identifier) {
          G.touch.move.x = p.x; G.touch.move.y = p.y;
        } else if (G.touch.aim && G.touch.aim.id === t.identifier) {
          G.touch.aim.x = p.x; G.touch.aim.y = p.y;
          G.mouse.x = p.x; G.mouse.y = p.y; G.mouse.active = true;
        }
      }
    }, { passive: false });

    const endTouch = (e) => {
      e.preventDefault();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (G.touch.move && G.touch.move.id === t.identifier) {
          G.touch.move = null;
        } else if (G.touch.aim && G.touch.aim.id === t.identifier) {
          G.touch.aim = null;
          G.touch.held = false;
        }
      }
    };
    canvas.addEventListener("touchend", endTouch, { passive: false });
    canvas.addEventListener("touchcancel", endTouch, { passive: false });
  }

  // ---------------------------------------------------------------- runda
  function startRound(mode, roomArg) {
    mode = mode === "friend" && G.foe && G.foe.length ? "friend" : (mode === "rival" ? "rival" : mode === "chapter" ? "chapter" : "mirror");
    if (mode === "chapter") G.roomIdx = roomArg !== undefined ? roomArg : (G.roomIdx || 0);
    if (G.roomIdx < 0 || G.roomIdx >= CH1.length) G.roomIdx = 0;
    const room = mode === "chapter" ? CH1[G.roomIdx] : null;
    const rivalRoom = !!(room && room.rival);
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    if (SFX) SFX.unlock();
    G.mode = mode;
    if (mode !== "rival" && mode !== "chapter") G.nextMode = mode;
    G.state = "playing";
    G.tick = 0;
    G.timer = ROUND_TIME;
    const delay = room && !rivalRoom ? room.delay : DELAY;
    G.wake = (mode === "mirror" || (room && !rivalRoom)) ? delay : 0;
    G.mirrorAtkSig = 0;
    G.lastSec = ROUND_TIME;
    G.endAge = 0;
    setLayout(room ? room.layout : "three");
    // modul rival (și examenul): tu jos, rivalul sus. Modul prieten: tu sus, fantoma din locul ei (jos).
    const py = mode === "friend" ? -40 : (mode === "rival" || rivalRoom) ? 80 : 40;
    G.player = { x: CX, y: CY + py, aim: (mode === "rival" || rivalRoom) ? -Math.PI / 2 : 0, atkId: 0, atkTimer: 0, cd: 0 };
    G.mirror = null;
    G.ghostRec = [];
    G.foeState = mode === "friend"
      ? { x: CX, y: CY + 40, aim: 0, atk: false, atkTimer: 0, atkId: 0, attackAim: 0, prevAtk: false,
          wind: 0, windMax: FOE_WINDUP, cd: 0 }
      : null;
    G.rival = (mode === "rival" || rivalRoom) ? newRival() : null;
    G.history = new Array(HLEN);
    G.playerHp = HP_MAX;
    G.mirrorMax = room && room.hp ? room.hp : MIRROR_HP;
    G.mirrorHp = G.mirrorMax;
    G.playerInv = 0;
    G.reform = 0;
    G.playerHitIds = new Set();
    G.mirrorHitIds = new Set();
    G.result = null;
    G.particles = [];
    G.trailP = [];
    G.trailM = [];
    G.rec = [];
    G.sndLog = [];
    G.replay = { frames: [], t: 0, mark: null, timeUp: false, ev: [], nextEv: 0, done: false };
    G.shake = 0;
    G.flash = 0;
    G.hitstop = 0;
    G.paused = false;
    G.input.buffer = 0;
    G.input.up = G.input.down = G.input.left = G.input.right = false;
    G.input.space = false;
    G.mouse.active = false;
    G.touch.move = null;
    G.touch.aim = null;
    G.touch.held = false;
    elStart.classList.add("hidden");
    elEnd.classList.add("hidden");
    elEnd.classList.remove("win", "lose", "sharing");
    if (btnShare) btnShare.hidden = true;
    if (shareBox) shareBox.classList.add("hidden");
    if (shareMsg) delete shareMsg.dataset.key;
    if (btnNext) btnNext.classList.add("hidden");
    if (elEndStars) { elEndStars.classList.add("hidden"); elEndStars.textContent = ""; }
    if (btnRetry) { btnRetry.classList.remove("btn-link"); btnRetry.textContent = t("retry"); }
    updatePauseBtn();
    updateStartUI();
    if (SFX) {
      SFX.startMusic();
      snd("start", { reverb: 0.35 });
    }
  }

  function endRound(outcome, reason) {
    if (G.player && G.tick % 3 !== 0) recordGhostSample(G.player, G.player.atkTimer > 0);
    G.state = "ended";
    G.result = { outcome, reason };
    G.endAge = 0;
    G.paused = false;
    const room = curRoom();
    if (room) {
      // stele: 1 = ai câștigat, 2 = fără să fii lovit, 3 = sub par (timpul camerei)
      const win = outcome === "win";
      let stars = 0;
      if (win) {
        stars = 1;
        if (G.playerHp >= HP_MAX) stars++;
        if (ROUND_TIME - G.timer <= room.par) stars++;
        const all = loadChapterStars();
        while (all.length < CH1.length) all.push(0);
        if ((all[G.roomIdx] || 0) < stars) { all[G.roomIdx] = stars; saveChapterStars(all); }
      }
      G.result.stars = stars;
      G.result.chapterDone = win && G.roomIdx >= CH1.length - 1;
    }
    updateEndTexts();
    updatePauseBtn();
    if (btnShare) btnShare.hidden = !(G.mode !== "chapter" && G.ghostRec && G.ghostRec.length >= 21);
    elEnd.classList.remove("hidden");
    if (SFX) {
      SFX.stopMusic(0.9);
      snd(outcome === "win" ? "win" : "lose", { reverb: 0.45 });
    }
    beginReplay(outcome, reason);
  }

  // ---------------------------------------------------------------- reluare
  function beginReplay(outcome, reason) {
    const n = Math.min(REPLAY_N, G.rec.length);
    const frames = n > 0 ? G.rec.slice(G.rec.length - n) : [];
    const startTick = frames.length ? frames[0].tk : 0;
    const last = frames.length ? frames[frames.length - 1] : null;
    const R = G.replay;
    R.frames = frames;
    R.t = -REPLAY_DELAY;
    R.done = false;
    R.nextEv = 0;
    R.timeUp = outcome === "lose" && reason === "time";
    R.mark = null;
    if (last && outcome === "win" && last.mx !== null) {
      R.mark = { x: last.mx - CX, y: last.my - CY, color: "140,235,255" };
    } else if (last && outcome === "lose" && reason === "hp") {
      R.mark = { x: last.px - CX, y: last.py - CY, color: "255,110,135" };
    }
    // sunetele din fereastra reluării, cu timpul lor față de primul cadru
    R.ev = (G.sndLog || [])
      .filter((e) => e.tick >= startTick)
      .map((e) => ({ off: (e.tick - startTick) / 60, name: e.name, opts: e.opts }))
      .sort((a, b) => a.off - b.off);
  }

  function updateEndTexts() {
    if (!G.result) return;
    const win = G.result.outcome === "win";
    elEnd.classList.toggle("win", win);
    elEnd.classList.toggle("lose", !win);
    if (G.mode === "chapter") {
      const room = curRoom();
      const done = !!G.result.chapterDone;
      const sfx = room && room.rival ? "_rival" : "";
      elEndTitle.textContent = done ? t("ch_done_title") : win ? t("win_title") : t("lose_title" + sfx);
      elEndSub.textContent = done ? t("ch_done_sub") : win
        ? t("win_sub" + sfx)
        : (G.result.reason === "time" ? t("lose_time_sub" + sfx) : t("lose_hp_sub" + sfx));
      if (elEndStars) {
        elEndStars.classList.toggle("hidden", !win);
        if (done) elEndStars.textContent = "★ " + chapterTotalStars() + " / " + (CH1.length * 3);
        else if (win) {
          const s = G.result.stars || 0;
          elEndStars.textContent = "★".repeat(s) + "☆".repeat(3 - s);
        } else elEndStars.textContent = "";
      }
      const hasNext = win && !done;
      if (btnNext) { btnNext.classList.toggle("hidden", !hasNext); btnNext.textContent = t("next_room"); }
      if (btnRetry) btnRetry.classList.toggle("btn-link", hasNext);
      return;
    }
    if (btnNext) btnNext.classList.add("hidden");
    if (elEndStars) { elEndStars.classList.add("hidden"); elEndStars.textContent = ""; }
    if (btnRetry) { btnRetry.classList.remove("btn-link"); btnRetry.textContent = t("retry"); }
    const sfx = G.mode === "friend" ? "_friend" : G.mode === "rival" ? "_rival" : "";
    elEndTitle.textContent = win ? t("win_title") : t("lose_title" + sfx);
    elEndSub.textContent = win
      ? t("win_sub" + sfx)
      : (G.result.reason === "time" ? t("lose_time_sub" + sfx) : t("lose_hp_sub" + sfx));
  }

  window.onLangChange = function () {
    if (G.state === "ended") updateEndTexts();
    updatePauseBtn();
    updateStartUI();
    updateShareText();
  };

  function updateStartUI() {
    const challenge = !!(G.foe && G.nextMode === "friend");
    if (btnStart) btnStart.textContent = t(challenge ? "start_challenge" : "start");
    if (btnNormal) btnNormal.classList.toggle("hidden", !challenge);
    if (btnRival) btnRival.classList.toggle("hidden", challenge);
    if (btnChapter) {
      btnChapter.classList.toggle("hidden", challenge);
      btnChapter.textContent = t("chapter1") + " · ★ " + chapterTotalStars() + "/" + (CH1.length * 3);
    }
    if (challengeBox) challengeBox.classList.toggle("hidden", !challenge);
  }

  // întoarcerea în meniul principal (după o rundă)
  function showMenu() {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    G.state = "menu";
    G.paused = false;
    G.nextMode = G.foe && G.foe.length ? "friend" : "mirror";
    elEnd.classList.add("hidden");
    elEnd.classList.remove("win", "lose", "sharing");
    elStart.classList.remove("hidden");
    if (btnShare) btnShare.hidden = true;
    if (shareBox) shareBox.classList.add("hidden");
    updatePauseBtn();
    updateStartUI();
  }

  function updatePauseBtn() {
    if (!btnPause) return;
    btnPause.hidden = G.state !== "playing";
    btnPause.classList.toggle("paused", !!G.paused);
    const label = t(G.paused ? "pause_off" : "pause_on");
    btnPause.setAttribute("aria-label", label);
    btnPause.title = label;
    btnPause.setAttribute("aria-pressed", G.paused ? "true" : "false");
  }

  function setPaused(on) {
    on = !!on && G.state === "playing";
    if (G.paused === on) return;
    G.paused = on;
    if (on) {
      G.input.up = G.input.down = G.input.left = G.input.right = false;
      G.input.buffer = 0;
      G.input.space = false;
      G.touch.held = false;
      G.touch.move = null;
      G.touch.aim = null;
      acc = 0;
      if (SFX) SFX.pause();
    } else {
      if (SFX) SFX.resume();
    }
    updatePauseBtn();
  }

  // ---------------------------------------------------------------- fantoma prietenului
  function aimToQ(a) { let q = Math.round((a / TAU) * 64); q %= 64; if (q < 0) q += 64; return q; }
  function qToAim(q) { return (q / 64) * TAU; }

  function recordGhostSample(p, attacking) {
    if (!p || G.ghostRec.length >= 1200) return;
    G.ghostRec.push({ x: Math.round(p.x - CX), y: Math.round(p.y - CY), aim: p.aim, atk: !!attacking });
  }

  // sunetul de avertizare: sabia ridicată (mai subțire și mai înalt decât lovitura)
  function warnSnd(x) {
    snd("swing", { rate: 1.5, lowpass: 2600, gain: 0.4, reverb: 0.3, pan: panFor(x) });
  }

  // fantoma prietenului (v0.10): merge pe unde a jucat prietenul, dar te vede.
  // Când înregistrarea spune „atac", ridică sabia întâi (semnal), apoi lovește spre tine.
  function updateFriendFoe(p) {
    const F = G.foeState, foe = G.foe, n = foe.length;
    const k = Math.min(n - 1, Math.floor(G.tick / 3));
    const a = foe[k];
    const b = foe[Math.min(n - 1, k + 1)];
    const frac = k >= n - 1 ? 0 : (G.tick - k * 3) / 3;
    F.x = CX + a.x + (b.x - a.x) * frac;
    F.y = CY + a.y + (b.y - a.y) * frac;

    const dxp = p.x - F.x, dyp = p.y - F.y;
    const dist = Math.hypot(dxp, dyp);
    const sees = dist <= FOE_SEES;

    if (F.cd > 0) F.cd = Math.max(0, F.cd - STEP);

    // se uită la tine când ești aproape; altfel privește cum privea prietenul
    if (F.wind <= 0 && F.atkTimer <= 0) {
      const wantAim = sees ? Math.atan2(dyp, dxp) : a.aim;
      F.aim += normAngle(wantAim - F.aim) * Math.min(1, 9 * STEP);
    } else {
      F.aim = F.attackAim;
    }

    // semnalul: prima mostră de atac a prietenului pornește ridicarea sabiei
    if (a.atk && !F.prevAtk && F.wind <= 0 && F.atkTimer <= 0 && F.cd <= 0) {
      F.wind = FOE_WINDUP;
      F.windMax = FOE_WINDUP;
      F.attackAim = sees ? Math.atan2(dyp, dxp) : a.aim;
      warnSnd(F.x);
    }
    F.prevAtk = a.atk;

    if (F.wind > 0) {
      F.wind = Math.max(0, F.wind - STEP);
      if (F.wind <= 0) {
        F.atkId++;
        F.atkTimer = ATTACK_ACTIVE;
        snd("swing", { rate: 0.80, lowpass: 1800, gain: 0.62, reverb: 0.55, pan: panFor(F.x) });
      }
    } else if (F.atkTimer > 0) {
      F.atkTimer = Math.max(0, F.atkTimer - STEP);
      if (F.atkTimer <= 0) F.cd = FOE_RECOVER;
    }
    F.atk = F.atkTimer > 0;
    G.mirror = F;

    if (F.atk && !G.playerHitIds.has(F.atkId) && G.playerInv <= 0 &&
        inArc(F.x, F.y, F.attackAim, p.x, p.y)) {
      G.playerHitIds.add(F.atkId);
      hurtPlayer();
    }
    if (G.playerInv <= 0) {
      const dx = p.x - F.x, dy = p.y - F.y;
      if (dx * dx + dy * dy < CONTACT_R * CONTACT_R) hurtPlayer();
    }
  }

  // ---------------------------------------------------------------- rivalul (v0.10)
  function newRival() {
    return {
      x: CX, y: CY - 80, px: CX, py: CY - 80, aim: Math.PI / 2, atk: false, atkId: 0, atkTimer: 0,
      attackAim: Math.PI / 2, wind: 0, windMax: RIVAL_WINDUP, cd: 1.4,
      recover: 0, state: "orbit", st: 0, orbit: Math.random() < 0.5 ? -1 : 1,
      orbitT: 1.2 + Math.random() * 1.4, alert: 0, react: 0.26,
      want: 0.5 + Math.random() * 0.6, dvx: 0, dvy: 0
    };
  }

  // ține o figură (raza PLAYER_R) în arenă și în afara stâlpilor
  function clipPos(x, y) {
    const dx = x - CX, dy = y - CY, d = Math.hypot(dx, dy), maxD = ARENA_R - PLAYER_R;
    if (d > maxD) { x = CX + (dx / d) * maxD; y = CY + (dy / d) * maxD; }
    for (let i = 0; i < PILLARS.length; i++) {
      const pl = PILLARS[i];
      const px = x - pl.x, py = y - pl.y, pd = Math.hypot(px, py), minD = pl.r + PLAYER_R;
      if (pd < minD) {
        if (pd < 0.0001) { x = pl.x + minD; y = pl.y; }
        else { x = pl.x + (px / pd) * minD; y = pl.y + (py / pd) * minD; }
      }
    }
    return { x: x, y: y };
  }

  function rivalWind(R, toP) {
    R.wind = RIVAL_WINDUP;
    R.windMax = RIVAL_WINDUP;
    R.attackAim = toP;
    R.state = "orbit";
    R.want = 0.45 + Math.random() * 1.0;
    warnSnd(R.x);
  }

  function updateRival(p) {
    const R = G.rival;
    const dx = p.x - R.x, dy = p.y - R.y;
    const dist = Math.hypot(dx, dy) || 0.0001;
    const toP = Math.atan2(dy, dx);
    const ux = dx / dist, uy = dy / dist;          // dinspre rival spre tine
    const tx = -uy * R.orbit, ty = ux * R.orbit;   // tangenta (se învârte în jurul tău)
    // cât de repede te apropii de el acum
    const vTo = ((p.x - R.px) * ux + (p.y - R.py) * uy) / STEP;
    R.px = p.x; R.py = p.y;

    if (R.cd > 0) R.cd = Math.max(0, R.cd - STEP);
    if (R.recover > 0) R.recover = Math.max(0, R.recover - STEP);
    if (R.want > 0) R.want = Math.max(0, R.want - STEP);
    R.orbitT -= STEP;
    if (R.orbitT <= 0) { R.orbit *= -1; R.orbitT = 1.3 + Math.random() * 1.8; }

    let mvx = 0, mvy = 0, sp = 0;

    if (R.wind > 0) {
      // ridică sabia: stă pe loc și ținta rămâne blocată (semnalul de avertizare)
      R.wind = Math.max(0, R.wind - STEP);
      R.aim = R.attackAim;
      if (R.wind <= 0) {
        R.atkId++;
        R.atkTimer = ATTACK_ACTIVE;
        snd("swing", { rate: 0.86, gain: 0.8, reverb: 0.3, pan: panFor(R.x) });
      }
    } else if (R.atkTimer > 0) {
      R.atkTimer = Math.max(0, R.atkTimer - STEP);
      R.aim = R.attackAim;
      if (R.atkTimer <= 0) {
        R.cd = Math.max(R.cd, RIVAL_GAP);
        R.recover = RIVAL_RECOVER;
      }
    } else {
      // se uită la tine
      R.aim += normAngle(toP - R.aim) * Math.min(1, 10 * STEP);

      if (R.recover > 0) {
        // după ce a lovit e descoperit: se trage încet înapoi
        mvx = -ux; mvy = -uy; sp = RIVAL_SPEED * 0.42;
      } else if (R.state === "dodge") {
        R.st = Math.max(0, R.st - STEP);
        mvx = R.dvx; mvy = R.dvy; sp = RIVAL_SPEED * 1.3;
        if (R.st <= 0) R.state = "orbit";
      } else if (R.state === "approach") {
        // intră la atac
        mvx = ux; mvy = uy; sp = RIVAL_SPEED * RIVAL_SPRINT;
        if (dist <= RIVAL_REACH) {
          mvx = 0; mvy = 0; sp = 0;
          rivalWind(R, toP);
        } else if (dist > 150) {
          R.state = "orbit";
        }
      } else {
        // se învârte în jurul tău; dacă ești departe, se apropie
        if (dist > RIVAL_BREAK) {
          mvx = ux; mvy = uy; sp = RIVAL_SPEED;
        } else {
          const radial = Math.max(-1, Math.min(1, (dist - RIVAL_KEEP) * 0.03));
          const ax = tx + ux * radial, ay = ty + uy * radial;
          const al = Math.hypot(ax, ay) || 1;
          mvx = ax / al; mvy = ay / al; sp = RIVAL_SPEED * 0.82;
        }

        if (R.cd <= 0) {
          if (dist <= RIVAL_REACH || (vTo > 110 && dist <= 112)) {
            // ridică sabia acum (sau când te arunci la el, ca să nu te strecori)
            mvx = 0; mvy = 0; sp = 0;
            rivalWind(R, toP);
          } else if ((p.cd > ATTACK_ACTIVE && dist <= 140) || (R.want <= 0 && dist <= 126)) {
            // fereastra de atac: te prinde după ce ai lovit în gol sau din proprie inițiativă
            R.state = "approach";
          }
        }

        // dacă stai prea mult cu sabia îndreptată spre el, se dă la o parte
        if (R.state === "orbit" && R.wind <= 0) {
          const aimed = Math.abs(normAngle(p.aim - (toP + Math.PI)));
          if (dist < 88 && aimed < 0.5) R.alert += STEP;
          else R.alert = Math.max(0, R.alert - 2 * STEP);
          if (R.alert >= R.react) {
            R.alert = 0;
            R.react = 0.18 + Math.random() * 0.26;
            const ax = -ux * 0.75 + tx * 0.65, ay = -uy * 0.75 + ty * 0.65;
            const al = Math.hypot(ax, ay) || 1;
            R.dvx = ax / al; R.dvy = ay / al;
            R.state = "dodge"; R.st = 0.28;
            mvx = 0; mvy = 0; sp = 0;
          }
        }
      }
    }

    if (sp > 0) {
      const np = clipPos(R.x + mvx * sp * STEP, R.y + mvy * sp * STEP);
      R.x = np.x; R.y = np.y;
    }

    R.atk = R.atkTimer > 0;
    G.mirror = R;

    if (R.atk && !G.playerHitIds.has(R.atkId) && G.playerInv <= 0 &&
        inArc(R.x, R.y, R.attackAim, p.x, p.y)) {
      G.playerHitIds.add(R.atkId);
      hurtPlayer();
    }
    if (G.playerInv <= 0) {
      const px = p.x - R.x, py = p.y - R.y;
      if (px * px + py * py < CONTACT_R * CONTACT_R) hurtPlayer();
    }
  }

  // codul fantomei: date -> text scurt (base64url), cu compresie dacă browserul știe
  function b64urlEncode(u8) {
    let s = "";
    for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function b64urlDecode(str) {
    if (typeof atob !== "function") return null;
    const b = String(str).replace(/-/g, "+").replace(/_/g, "/");
    const s = atob(b + "=".repeat((4 - (b.length % 4)) % 4));
    const u8 = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i);
    return u8;
  }
  async function deflateBytes(u8) {
    if (typeof CompressionStream !== "function" || typeof Blob !== "function" || typeof Response !== "function") return null;
    try {
      const st = new Blob([u8]).stream().pipeThrough(new CompressionStream("deflate-raw"));
      return new Uint8Array(await new Response(st).arrayBuffer());
    } catch (e) { return null; }
  }
  async function inflateBytes(u8) {
    if (typeof DecompressionStream !== "function" || typeof Blob !== "function" || typeof Response !== "function") return null;
    try {
      const st = new Blob([u8]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      return new Uint8Array(await new Response(st).arrayBuffer());
    } catch (e) { return null; }
  }
  function ghostToBytes(samples) {
    const n = Math.min(samples.length, 1200);
    if (n < 1) return null;
    const out = new Uint8Array(9 + 3 * (n - 1));
    const cl = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    let o = 0;
    out[o++] = 0x4F; out[o++] = 0x31; // "O1"
    out[o++] = n & 255; out[o++] = (n >> 8) & 255;
    let px = cl(Math.round(samples[0].x), -300, 300), py = cl(Math.round(samples[0].y), -300, 300);
    out[o++] = px & 255; out[o++] = (px >> 8) & 255;
    out[o++] = py & 255; out[o++] = (py >> 8) & 255;
    out[o++] = (aimToQ(samples[0].aim) << 1) | (samples[0].atk ? 1 : 0);
    for (let i = 1; i < n; i++) {
      const nx = cl(Math.round(samples[i].x), -300, 300), ny = cl(Math.round(samples[i].y), -300, 300);
      out[o++] = cl(nx - px, -127, 127) & 255;
      out[o++] = cl(ny - py, -127, 127) & 255;
      out[o++] = (aimToQ(samples[i].aim) << 1) | (samples[i].atk ? 1 : 0);
      px = nx; py = ny;
    }
    return out;
  }
  function ghostFromBytes(u8) {
    if (!u8 || u8.length < 9) return null;
    if (u8[0] !== 0x4F || u8[1] !== 0x31) return null;
    const n = u8[2] | (u8[3] << 8);
    if (n < 1 || n > 1200 || u8.length < 9 + 3 * (n - 1)) return null;
    let o = 4;
    const rd16 = () => { const v = u8[o] | (u8[o + 1] << 8); o += 2; return v > 32767 ? v - 65536 : v; };
    const rd8 = () => { const v = u8[o++]; return v > 127 ? v - 256 : v; };
    const okPos = (x, y) => Math.abs(x) <= 280 && Math.abs(y) <= 280 && Math.hypot(x, y) <= ARENA_R + 10;
    let x = rd16(), y = rd16(), ab = u8[o++];
    if (!okPos(x, y)) return null;
    const list = [{ x: x, y: y, aim: qToAim(ab >> 1), atk: !!(ab & 1) }];
    for (let i = 1; i < n; i++) {
      x += rd8(); y += rd8(); ab = u8[o++];
      if (!okPos(x, y)) return null;
      list.push({ x: x, y: y, aim: qToAim(ab >> 1), atk: !!(ab & 1) });
    }
    return list;
  }
  async function encodeGhost(samples) {
    const raw = ghostToBytes(samples);
    if (!raw || typeof btoa !== "function") return null;
    const packed = await deflateBytes(raw);
    if (packed && packed.length > 2 && packed.length < raw.length) {
      const out = new Uint8Array(packed.length + 1); out[0] = 1; out.set(packed, 1);
      return b64urlEncode(out);
    }
    const out = new Uint8Array(raw.length + 1); out[0] = 0; out.set(raw, 1);
    return b64urlEncode(out);
  }
  async function decodeGhost(code) {
    const bytes = b64urlDecode(code);
    if (!bytes || bytes.length < 2) return null;
    if (bytes[0] === 1) return ghostFromBytes(await inflateBytes(bytes.subarray(1)));
    if (bytes[0] === 0) return ghostFromBytes(bytes.subarray(1));
    return null;
  }

  async function loadChallenge() {
    try {
      if (typeof location === "undefined" || !location.hash) return;
      const h = location.hash, i = h.indexOf("g=");
      if (i < 0) return;
      let code = h.slice(i + 2).split("&")[0];
      try { code = decodeURIComponent(code); } catch (e) {}
      if (!code || code.length > 8000) return;
      const samples = await decodeGhost(code);
      if (samples && samples.length >= 21) {
        G.foe = samples;
        G.nextMode = "friend";
        updateStartUI();
      }
    } catch (e) {}
  }

  async function shareChallenge() {
    if (!G.ghostRec || G.ghostRec.length < 21) return;
    const code = await encodeGhost(G.ghostRec);
    if (!code) return;
    const base = (typeof location !== "undefined" && location.origin && location.origin !== "null")
      ? location.origin + location.pathname : "";
    const link = base + "#g=" + code;
    if (shareLink) shareLink.value = link;
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(link); ok = true; }
    } catch (e) {}
    if (!ok && shareLink) {
      try { shareLink.focus(); shareLink.select(); ok = !!(document.execCommand && document.execCommand("copy")); } catch (e) {}
    }
    if (shareMsg) { shareMsg.dataset.key = ok ? "share_copied" : "share_manual"; shareMsg.textContent = t(shareMsg.dataset.key); }
    elEnd.classList.add("sharing");
    if (shareBox) shareBox.classList.remove("hidden");
    snd("ui", { reverb: 0.1 });
  }

  function updateShareText() {
    if (shareMsg && shareMsg.dataset.key) shareMsg.textContent = t(shareMsg.dataset.key);
  }

  // ---------------------------------------------------------------- simulare
  function normAngle(a) {
    while (a > Math.PI) a -= TAU;
    while (a < -Math.PI) a += TAU;
    return a;
  }

  function inArc(ax, ay, aim, tx, ty) {
    const dx = tx - ax, dy = ty - ay;
    const d2 = dx * dx + dy * dy;
    if (d2 > RANGE * RANGE) return false;
    if (d2 < 1) return true;
    return Math.abs(normAngle(Math.atan2(dy, dx) - aim)) <= ARC / 2;
  }

  function onHit(who) {
    const calm = reducedMotion();
    G.hitstop = HITSTOP;
    G.shake = calm ? 0 : 12;
    G.flash = calm ? 0 : 0.26;
    if (who === "player") {
      G.flashColor = "255,80,110";
      spawnSparks(G.player.x, G.player.y, 22, "255,140,165", 240);
    } else {
      G.flashColor = "120,230,255";
      spawnSparks(G.mirror.x, G.mirror.y, 22, "143,233,255", 240);
    }
  }

  function hurtPlayer() {
    G.playerHp--;
    G.playerInv = PLAYER_INV;
    onHit("player");
    snd("hurt", { pan: panFor(G.player.x), reverb: 0.25 });
  }

  function step() {
    const p = G.player;

    if (p.cd > 0) p.cd = Math.max(0, p.cd - STEP);
    if (p.atkTimer > 0) p.atkTimer = Math.max(0, p.atkTimer - STEP);
    const reformWas = G.reform;
    if (G.reform > 0) G.reform = Math.max(0, G.reform - STEP);
    if (reformWas > 0 && G.reform <= 0 && G.state === "playing") snd("reform", { reverb: 0.4 });
    if (G.playerInv > 0) G.playerInv = Math.max(0, G.playerInv - STEP);
    if (G.input.buffer > 0) G.input.buffer = Math.max(0, G.input.buffer - STEP);
    G.timer = Math.max(0, G.timer - STEP);
    const secLeft = Math.ceil(G.timer);
    if (secLeft !== G.lastSec) {
      G.lastSec = secLeft;
      if (secLeft > 0 && secLeft <= 10) snd("tick", { reverb: 0.1 });
    }
    const wakeWas = G.wake;
    G.wake = Math.max(0, G.wake - STEP);
    if (wakeWas > 0 && G.wake <= 0) snd("wake", { reverb: 0.5 });

    // mișcare: taste WASD/săgeți sau joystick
    let dirX = 0, dirY = 0, mult = 0;
    const kx = (G.input.right ? 1 : 0) - (G.input.left ? 1 : 0);
    const ky = (G.input.down ? 1 : 0) - (G.input.up ? 1 : 0);
    if (kx || ky) {
      const kl = Math.hypot(kx, ky);
      dirX = kx / kl; dirY = ky / kl; mult = 1;
    } else if (G.touch.move) {
      const jx = G.touch.move.x - G.touch.move.ox;
      const jy = G.touch.move.y - G.touch.move.oy;
      const jl = Math.hypot(jx, jy);
      if (jl > 6) {
        mult = Math.min(1, jl / 46);
        dirX = jx / jl; dirY = jy / jl;
      }
    }
    if (mult > 0) {
      let nx = p.x + dirX * SPEED * mult * STEP;
      let ny = p.y + dirY * SPEED * mult * STEP;

      // peretele arenei
      const dx = nx - CX, dy = ny - CY, d = Math.hypot(dx, dy);
      const maxD = ARENA_R - PLAYER_R;
      if (d > maxD) { nx = CX + (dx / d) * maxD; ny = CY + (dy / d) * maxD; }

      // stâlpii
      for (let i = 0; i < PILLARS.length; i++) {
        const pl = PILLARS[i];
        const px = nx - pl.x, py = ny - pl.y, pd = Math.hypot(px, py);
        const minD = pl.r + PLAYER_R;
        if (pd < minD) {
          if (pd < 0.0001) { nx = pl.x + minD; ny = pl.y; }
          else { nx = pl.x + (px / pd) * minD; ny = pl.y + (py / pd) * minD; }
        }
      }
      p.x = nx; p.y = ny;
    }

    // țintire: cu mouse-ul / degetul; fără mouse, după direcția de mers
    if (G.mouse.active) {
      const ax = G.mouse.x - p.x, ay = G.mouse.y - p.y;
      if (ax * ax + ay * ay > 4) p.aim = Math.atan2(ay, ax);
    } else if (mult > 0) {
      p.aim = Math.atan2(dirY, dirX);
    }

    // atac: click / Space / deget ținut apăsat
    if (G.touch.held || G.input.space) G.input.buffer = ATTACK_BUFFER;
    if (G.input.buffer > 0 && p.cd <= 0) {
      // doar cu tastatura: lovitura se îndreaptă spre oglindă dacă e aproape
      if (!G.mouse.active && G.mirror) {
        const sx = G.mirror.x - p.x, sy = G.mirror.y - p.y;
        if (sx * sx + sy * sy <= (RANGE + 30) * (RANGE + 30)) p.aim = Math.atan2(sy, sx);
      }
      p.atkId++;
      p.atkTimer = ATTACK_ACTIVE;
      p.cd = ATTACK_CD;
      G.input.buffer = 0;
      snd("swing", { pan: panFor(p.x), gain: 0.95, reverb: 0.18 });
    }
    const attacking = p.atkTimer > 0;

    // înregistrare: ce faci acum se repetă peste 3 secunde
    G.history[G.tick % HLEN] = {
      x: p.x, y: p.y, aim: p.aim, atk: attacking, atkId: attacking ? p.atkId : 0
    };
    if (G.tick % 3 === 0) recordGhostSample(p, attacking);

    if (G.state !== "playing") { G.tick++; return; }

    // adversarul: oglinda ta (3 s întârziere), fantoma prietenului, rivalul sau oglinda din capitol
    const room = curRoom();
    const rivalRoom = !!(room && room.rival);
    const delayTicks = room && !rivalRoom ? Math.round(room.delay * 60) : DELAY_TICKS;
    if (G.mode === "friend" && G.foe && G.foeState) {
      updateFriendFoe(p);
    } else if ((G.mode === "rival" || rivalRoom) && G.rival) {
      updateRival(p);
    } else if (G.tick >= delayTicks) {
      const s = G.history[(G.tick - delayTicks) % HLEN];
      if (s) {
        // oglinda oglindită: stânga devine dreapta (față de centrul arenei)
        const flip = !!(room && room.flip);
        const m = flip
          ? { x: 2 * CX - s.x, y: s.y, aim: Math.PI - s.aim, atk: s.atk, atkId: s.atkId }
          : s;
        G.mirror = m;

        // sunetul loviturii oglinzii: aceeași lovitură, dar rece și cu ecou
        const sig = m.atk ? m.atkId : 0;
        if (sig && sig !== G.mirrorAtkSig) {
          snd("swing", { rate: 0.80, lowpass: 1800, gain: 0.62, reverb: 0.55, pan: panFor(m.x) });
        }
        G.mirrorAtkSig = sig;

        // lovitura oglinzii = lovitura ta de acum 3 secunde (sau oglindită)
        if (m.atk && !G.playerHitIds.has(m.atkId) && G.playerInv <= 0 &&
            inArc(m.x, m.y, m.aim, p.x, p.y)) {
          G.playerHitIds.add(m.atkId);
          hurtPlayer();
        }

        // nu o atinge
        if (G.playerInv <= 0) {
          const cdx = p.x - m.x, cdy = p.y - m.y;
          if (cdx * cdx + cdy * cdy < CONTACT_R * CONTACT_R) hurtPlayer();
        }
      }
    }

    // lovitura ta asupra oglinzii
    if (attacking && G.mirror && !G.mirrorHitIds.has(p.atkId) &&
        inArc(p.x, p.y, p.aim, G.mirror.x, G.mirror.y)) {
      G.mirrorHitIds.add(p.atkId);
      if (G.reform > 0) {
        // se reface: lovitura nu prinde
        spawnSparks(G.mirror.x, G.mirror.y, 7, "159,232,255", 120);
        G.shake = Math.max(G.shake, 3);
        snd("shield", { pan: panFor(G.mirror.x), gain: 0.9, reverb: 0.25 });
      } else {
        G.mirrorHp--;
        G.reform = REFORM;
        onHit("mirror");
        snd("hit", { pan: panFor(G.mirror.x), reverb: 0.3 });
      }
    }

    // instantaneu pentru reluarea de la final
    const mWind = G.mirror && G.mirror.wind > 0 ? 1 - G.mirror.wind / (G.mirror.windMax || 0.3) : 0;
    G.rec.push({
      tk: G.tick,
      px: p.x, py: p.y, pa: p.aim, pk: p.atkTimer > 0 ? p.atkTimer / ATTACK_ACTIVE : 0,
      mx: G.mirror ? G.mirror.x : null, my: G.mirror ? G.mirror.y : null,
      ma: G.mirror ? G.mirror.aim : 0, mk: G.mirror && G.mirror.atk ? 1 : 0, mw: mWind,
      rf: G.reform, php: G.playerHp, mhp: G.mirrorHp, tm: G.timer
    });
    if (G.rec.length > REPLAY_N + 1) G.rec.shift();

    // final
    if (G.mirrorHp <= 0) endRound("win", "hp");
    else if (G.playerHp <= 0) endRound("lose", "hp");
    else if (G.timer <= 0) endRound("lose", "time");

    G.tick++;
  }

  // ---------------------------------------------------------------- efecte
  function spawnSparks(x, y, n, color, speed) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU;
      const sp = (0.25 + Math.random() * 0.75) * (speed || 200);
      const life = 0.35 + Math.random() * 0.35;
      G.particles.push({
        x, y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life, max: life,
        size: 1.2 + Math.random() * 2.2,
        color
      });
    }
  }

  function updateFx(dt) {
    if (G.shake > 0) G.shake = Math.max(0, G.shake - 60 * dt);
    if (G.flash > 0) G.flash = Math.max(0, G.flash - 2.4 * dt);

    for (let i = G.particles.length - 1; i >= 0; i--) {
      const p = G.particles[i];
      p.life -= dt;
      if (p.life <= 0) { G.particles.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const damp = Math.exp(-(p.ember ? 0.4 : 3.2) * dt);
      p.vx *= damp; p.vy *= damp;
    }

    // scântei ambientale
    if (Math.random() < dt * 9) {
      const a = Math.random() * TAU;
      const r = Math.sqrt(Math.random()) * (ARENA_R - 20);
      const life = 2.2 + Math.random() * 2.5;
      G.particles.push({
        x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r,
        vx: (Math.random() - 0.5) * 10, vy: -8 - Math.random() * 16,
        life, max: life,
        size: 0.8 + Math.random() * 1.6,
        color: Math.random() < 0.6 ? "255,190,110" : "120,200,255",
        ember: true
      });
    }
  }

  // ---------------------------------------------------------------- bucla
  let lastNow = 0, acc = 0;

  function frame(nowMs) {
    if (!lastNow) lastNow = nowMs;
    const dt = Math.min(0.05, (nowMs - lastNow) / 1000);
    lastNow = nowMs;

    if (G.state === "playing" && !G.paused) {
      if (G.hitstop > 0) {
        G.hitstop = Math.max(0, G.hitstop - dt);
        acc = 0;
      } else {
        acc += dt;
        let guard = 0;
        while (acc >= STEP && guard++ < 8 && G.hitstop <= 0 && G.state === "playing") {
          step();
          acc -= STEP;
        }
        if (G.hitstop > 0) acc = 0;
      }
    } else {
      acc = 0;
      if (G.hitstop > 0 && G.state !== "playing") G.hitstop = Math.max(0, G.hitstop - dt);
    }

    if (G.state === "ended") G.endAge += dt;

    updateFx(dt);
    render(nowMs / 1000);
    if (G.state === "ended" && G.replay.frames.length) {
      updateReplay(dt);
      drawReplay(nowMs / 1000);
    }
    requestAnimationFrame(frame);
  }

  // ---------------------------------------------------------------- reluare (redare)
  function updateReplay(dt) {
    const R = G.replay;
    const dur = R.frames.length / 60;
    R.t += dt;
    if (R.t < 0) return;
    while (R.nextEv < R.ev.length && R.ev[R.nextEv].off <= R.t) {
      const ev = R.ev[R.nextEv++];
      if (SFX) {
        const o = ev.opts ? Object.assign({}, ev.opts) : {};
        o.gain = (o.gain !== undefined ? o.gain : 1) * 0.8;
        SFX.play(ev.name, o);
      }
    }
    if (R.t >= dur) R.done = true;
  }

  function drawReplay(tNow) {
    const R = G.replay;
    const frames = R.frames;
    if (!rctx || !frames.length) return;
    const RW = RPL_W, RH = RPL_H;
    const fi = R.t > 0 ? Math.min(frames.length - 1, Math.floor(R.t * 60)) : 0;
    const f = frames[fi];

    rctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const bg = rctx.createLinearGradient(0, 0, 0, RH);
    bg.addColorStop(0, "#0d0a24");
    bg.addColorStop(1, "#070614");
    rctx.fillStyle = bg;
    rctx.fillRect(0, 0, RW, RH);

    const K = Math.min(RW, RH) / (ARENA_R * 2 + 110);
    rctx.save();
    rctx.translate(RW / 2, RH / 2);
    rctx.scale(K, K);

    // podeaua și inelele arenei
    rctx.beginPath();
    rctx.arc(0, 0, ARENA_R, 0, TAU);
    const floor = rctx.createRadialGradient(0, -50, 20, 0, 0, ARENA_R);
    floor.addColorStop(0, "#1c1642");
    floor.addColorStop(1, "#0f0b28");
    rctx.fillStyle = floor;
    rctx.fill();
    rctx.strokeStyle = "rgba(170,150,255,0.07)";
    rctx.lineWidth = 2;
    for (let r = 65; r < ARENA_R; r += 65) {
      rctx.beginPath();
      rctx.arc(0, 0, r, 0, TAU);
      rctx.stroke();
    }
    rctx.save();
    rctx.beginPath();
    rctx.arc(0, 0, ARENA_R, 0, TAU);
    rctx.strokeStyle = "rgba(165,140,255,0.5)";
    rctx.lineWidth = 3;
    rctx.shadowColor = "rgba(140,110,255,0.85)";
    rctx.shadowBlur = 18;
    rctx.stroke();
    rctx.restore();

    // stâlpii
    const poffs = PILLAR_LAYOUTS[G.layout] || PILLAR_OFFSETS;
    for (let i = 0; i < poffs.length; i++) {
      const po = poffs[i];
      rctx.beginPath();
      rctx.arc(po.dx + 4, po.dy + 6, po.r, 0, TAU);
      rctx.fillStyle = "rgba(0,0,0,0.35)";
      rctx.fill();
      const g = rctx.createRadialGradient(po.dx - po.r * 0.35, po.dy - po.r * 0.4, 2, po.dx, po.dy, po.r);
      g.addColorStop(0, "#3b3274");
      g.addColorStop(1, "#171238");
      rctx.beginPath();
      rctx.arc(po.dx, po.dy, po.r, 0, TAU);
      rctx.fillStyle = g;
      rctx.fill();
      rctx.strokeStyle = "rgba(180,160,255,0.32)";
      rctx.lineWidth = 2;
      rctx.stroke();
    }

    // urme palide din cadrele anterioare
    const j0 = Math.max(0, fi - 10);
    for (let j = j0; j < fi; j++) {
      const q = frames[j];
      const a = (j - j0 + 1) / 11;
      rctx.beginPath();
      rctx.arc(q.px - CX, q.py - CY, 10 * a + 2, 0, TAU);
      rctx.fillStyle = `rgba(255,190,110,${0.13 * a})`;
      rctx.fill();
      if (q.mx !== null) {
        rctx.beginPath();
        rctx.arc(q.mx - CX, q.my - CY, 12 * a + 2, 0, TAU);
        rctx.fillStyle = `rgba(110,215,255,${0.11 * a})`;
        rctx.fill();
      }
    }

    const calm = reducedMotion();
    const vt = calm ? 0 : tNow;

    // oglinda
    if (f.mx !== null) {
      const reforming = f.rf > 0;
      const mAlpha = reforming ? 0.6 + 0.22 * Math.sin(tNow * 26) : 0.92;
      if (f.mw > 0) drawTelegraph(rctx, f.mx - CX, f.my - CY, f.ma, f.mw, vt);
      drawFighter(rctx, f.mx - CX, f.my - CY, f.ma, "mirror", f.mk ? 1 : 0, mAlpha, vt, f.mw || 0);
      if (reforming) drawShield(rctx, f.mx - CX, f.my - CY, f.rf / REFORM);
    }
    // tu
    drawFighter(rctx, f.px - CX, f.py - CY, f.pa, "player", f.pk, 1, vt);

    // marcajul momentului final (pulsează după ce se termină reluarea)
    if (R.done && R.mark) {
      const ph = calm ? 0 : (tNow * 1.5) % 1;
      rctx.beginPath();
      rctx.arc(R.mark.x, R.mark.y, 38 + ph * 30, 0, TAU);
      rctx.strokeStyle = `rgba(${R.mark.color},${(1 - ph) * 0.95})`;
      rctx.lineWidth = 7;
      rctx.stroke();
      rctx.beginPath();
      rctx.arc(R.mark.x, R.mark.y, 34, 0, TAU);
      rctx.strokeStyle = `rgba(${R.mark.color},0.55)`;
      rctx.lineWidth = 3;
      rctx.stroke();
    }
    rctx.restore();

    // text: eticheta + timpul rămas
    rctx.save();
    rctx.textBaseline = "middle";
    rctx.font = "700 20px system-ui, -apple-system, 'Segoe UI', sans-serif";
    rctx.fillStyle = "rgba(200,190,245,0.72)";
    rctx.textAlign = "left";
    rctx.fillText(String(t("replay")).toUpperCase(), 16, 24);
    rctx.textAlign = "center";
    rctx.font = "700 30px Georgia, 'Times New Roman', serif";
    const timeUp = R.done && R.timeUp;
    rctx.fillStyle = timeUp
      ? (calm ? "rgba(255,140,150,0.95)" : `rgba(255,140,150,${0.7 + 0.3 * Math.sin(tNow * 8)})`)
      : "rgba(235,228,255,0.85)";
    rctx.fillText(String(Math.max(0, Math.ceil(f.tm))), RW / 2, 25);
    rctx.restore();
  }

  // ---------------------------------------------------------------- desen
  function render(t) {
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    let sx = 0, sy = 0;
    if (G.shake > 0.2 && !reducedMotion()) {
      sx = (Math.random() * 2 - 1) * G.shake;
      sy = (Math.random() * 2 - 1) * G.shake;
    }
    ctx.save();
    ctx.translate(sx, sy);

    drawBackground();
    drawArena();
    drawPillars();

    if (G.state === "playing") {
      updateTrails();
      drawTrails();
      if (G.mirror) drawMirror(t);
      drawPlayer(t);
    } else if (G.state === "menu") {
      drawMenuScene(t);
    } else {
      drawEndScene(t);
    }

    drawParticles();
    ctx.restore();

    drawVignette();
    if (G.state === "playing") {
      drawTouchUi();
      drawHud();
      if (G.paused) drawPauseOverlay();
    }

    // fulger la lovitură: doar marginile se aprind, centrul rămâne curat
    if (G.flash > 0 && !reducedMotion()) {
      const a = Math.min(0.45, G.flash * 2.2);
      const fg = ctx.createRadialGradient(CX, CY, ARENA_R * 0.45, CX, CY, ARENA_R * 1.4);
      fg.addColorStop(0, `rgba(${G.flashColor},${a * 0.06})`);
      fg.addColorStop(1, `rgba(${G.flashColor},${a * 0.5})`);
      ctx.fillStyle = fg;
      ctx.fillRect(0, 0, W, H);
    }
  }

  function drawBackground() {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#0d0a24");
    bg.addColorStop(1, "#070614");
    ctx.fillStyle = bg;
    ctx.fillRect(-30, -30, W + 60, H + 60);
  }

  function drawArena() {
    // lumină difuză în jurul arenei
    const halo = ctx.createRadialGradient(CX, CY, ARENA_R * 0.5, CX, CY, ARENA_R * 1.6);
    halo.addColorStop(0, "rgba(96,74,214,0.20)");
    halo.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, W, H);

    // podeaua
    ctx.beginPath();
    ctx.arc(CX, CY, ARENA_R, 0, TAU);
    const floor = ctx.createRadialGradient(CX, CY - 50, 20, CX, CY, ARENA_R);
    floor.addColorStop(0, "#1c1642");
    floor.addColorStop(1, "#0f0b28");
    ctx.fillStyle = floor;
    ctx.fill();

    // inele
    ctx.strokeStyle = "rgba(170,150,255,0.07)";
    ctx.lineWidth = 1;
    for (let r = 65; r < ARENA_R; r += 65) {
      ctx.beginPath();
      ctx.arc(CX, CY, r, 0, TAU);
      ctx.stroke();
    }

    // bordura luminoasă
    ctx.save();
    ctx.beginPath();
    ctx.arc(CX, CY, ARENA_R, 0, TAU);
    ctx.strokeStyle = "rgba(165,140,255,0.5)";
    ctx.lineWidth = 2.5;
    ctx.shadowColor = "rgba(140,110,255,0.85)";
    ctx.shadowBlur = 18;
    ctx.stroke();
    ctx.restore();
  }

  function drawPillars() {
    for (let i = 0; i < PILLARS.length; i++) {
      const pl = PILLARS[i];
      // umbră
      ctx.beginPath();
      ctx.arc(pl.x + 4, pl.y + 6, pl.r, 0, TAU);
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.fill();
      // corp
      const g = ctx.createRadialGradient(pl.x - pl.r * 0.35, pl.y - pl.r * 0.4, 2, pl.x, pl.y, pl.r);
      g.addColorStop(0, "#3b3274");
      g.addColorStop(1, "#171238");
      ctx.beginPath();
      ctx.arc(pl.x, pl.y, pl.r, 0, TAU);
      ctx.fillStyle = g;
      ctx.fill();
      // muchie
      ctx.strokeStyle = "rgba(180,160,255,0.32)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  function updateTrails() {
    const p = G.player;
    G.trailP.push({ x: p.x, y: p.y });
    if (G.trailP.length > 14) G.trailP.shift();
    if (G.mirror) {
      G.trailM.push({ x: G.mirror.x, y: G.mirror.y });
      if (G.trailM.length > 18) G.trailM.shift();
    } else {
      G.trailM.length = 0;
    }
  }

  function drawTrails() {
    for (let i = 0; i < G.trailP.length; i++) {
      const a = (i + 1) / G.trailP.length;
      ctx.beginPath();
      ctx.arc(G.trailP[i].x, G.trailP[i].y, 9 * a + 2, 0, TAU);
      ctx.fillStyle = `rgba(255,190,110,${0.13 * a})`;
      ctx.fill();
    }
    for (let i = 0; i < G.trailM.length; i++) {
      const a = (i + 1) / G.trailM.length;
      ctx.beginPath();
      ctx.arc(G.trailM[i].x, G.trailM[i].y, 11 * a + 2, 0, TAU);
      ctx.fillStyle = `rgba(110,215,255,${0.11 * a})`;
      ctx.fill();
    }
  }

  // lama curbă: o spinare din două curbe, îngustată spre vârf
  function bladePath(c, tipX) {
    const rx = 10.2, ry = 4.8, tx = tipX, ty = -0.6;
    const mx = rx + (tx - rx) * 0.55, my = ry - 1.8;
    const N = 12, A = [], B = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = 1 - t;
      const px = u * u * rx + 2 * u * t * mx + t * t * tx;
      const py = u * u * ry + 2 * u * t * my + t * t * ty;
      const dx = 2 * u * (mx - rx) + 2 * t * (tx - mx);
      const dy = 2 * u * (my - ry) + 2 * t * (ty - my);
      const l = Math.hypot(dx, dy) || 1;
      const nx = -dy / l, ny = dx / l;
      const hw = 0.5 + 2.7 * Math.pow(1 - t, 0.75);
      A.push([px + nx * hw, py + ny * hw]);
      B.push([px - nx * hw, py - ny * hw]);
    }
    c.beginPath();
    c.moveTo(A[0][0], A[0][1]);
    for (let i = 1; i <= N; i++) c.lineTo(A[i][0], A[i][1]);
    for (let i = N; i >= 0; i--) c.lineTo(B[i][0], B[i][1]);
    c.closePath();
    return A;
  }

  function drawFighter(c, x, y, aim, kind, prog, alpha, wave, wind) {
    const col = COL[kind];
    const wt = wave || 0;
    const wf = wind > 0 ? Math.min(1, wind) : 0; // sabia ridicată (semnalul dinaintea loviturii)
    const sw = Math.sin(wt * 4.2) * 2.2;
    const sw2 = Math.sin(wt * 3.1 + 1.1) * 2.6;
    const cl = kind === "mirror" ? 1.28 : 1; // oglinzii îi flutură mai lung pelerina

    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y);

    // umbră
    c.beginPath();
    c.ellipse(0, 9, 19, 7, 0, 0, TAU);
    c.fillStyle = "rgba(0,0,0,0.35)";
    c.fill();

    // aură
    const aura = c.createRadialGradient(0, 0, 2, 0, 0, 52);
    aura.addColorStop(0, `rgba(${col.glow},0.42)`);
    aura.addColorStop(1, `rgba(${col.glow},0)`);
    c.fillStyle = aura;
    c.beginPath();
    c.arc(0, 0, 52, 0, TAU);
    c.fill();

    c.rotate(aim);

    // panglici spectrale (doar la oglindă)
    if (col.ribbon) {
      c.save();
      c.lineCap = "round";
      c.strokeStyle = col.ribbon;
      c.shadowColor = `rgba(${col.glow},0.85)`;
      c.shadowBlur = 8;
      for (let s = -1; s <= 1; s += 2) {
        c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(-8, 7 * s);
        c.bezierCurveTo(-24, (12 + sw * 0.4) * s, -40, (15 + sw2) * s, -56 * cl, (9 + sw) * s);
        c.stroke();
      }
      c.restore();
    }

    // pelerina (două cozi, se leagănă ușor)
    c.beginPath();
    c.moveTo(-4, -8);
    c.bezierCurveTo(-16, -13 - sw * 0.4, -26 * cl, -12 - sw2, -40 * cl, -6 - sw);
    c.quadraticCurveTo(-30 * cl, -2.5, -25 * cl, -0.5);
    c.quadraticCurveTo(-32 * cl, 1.5 + sw2, -41 * cl, 5 + sw * 0.6);
    c.bezierCurveTo(-28 * cl, 9 + sw2, -16, 12, -4, 8);
    c.closePath();
    const cg = c.createLinearGradient(-41 * cl, 0, 0, 0);
    cg.addColorStop(0, col.capeB);
    cg.addColorStop(0.6, col.capeMid);
    cg.addColorStop(1, col.capeA);
    c.fillStyle = cg;
    c.fill();

    // umeri (două plăci rotunde)
    for (let s = -1; s <= 1; s += 2) {
      const px = -2.4, py = 10.8 * s;
      const pg = c.createRadialGradient(px - 2, py - 2 * s, 1, px, py, 8);
      pg.addColorStop(0, col.armorHi);
      pg.addColorStop(0.55, col.armor);
      pg.addColorStop(1, col.armorLo);
      c.beginPath();
      c.arc(px, py, 7.3, 0, TAU);
      c.fillStyle = pg;
      c.fill();
      c.lineWidth = 1.4;
      c.strokeStyle = col.armorLo;
      c.stroke();
      c.beginPath();
      c.arc(px - 1.8, py - 1.8 * s, 2.2, 0, TAU);
      c.fillStyle = "rgba(255,255,255,0.3)";
      c.fill();
    }

    // bustul
    c.beginPath();
    c.ellipse(-0.5, 0, 11.0, 9.4, 0, 0, TAU);
    const tg = c.createRadialGradient(1, -2, 1, -1, 0, 14);
    tg.addColorStop(0, col.armorHi);
    tg.addColorStop(0.5, col.armor);
    tg.addColorStop(1, col.body);
    c.fillStyle = tg;
    c.fill();
    c.lineWidth = 1.6;
    c.strokeStyle = col.armorLo;
    c.stroke();

    // coiful, cu vizor în T
    const hx = 5.2;
    const hg = c.createRadialGradient(hx - 2.5, -2.5, 1, hx, 0, 8);
    hg.addColorStop(0, col.armorHi);
    hg.addColorStop(0.55, col.armor);
    hg.addColorStop(1, col.body);
    c.beginPath();
    c.arc(hx, 0, 7.4, 0, TAU);
    c.fillStyle = hg;
    c.fill();
    c.lineWidth = 1.6;
    c.strokeStyle = col.armorLo;
    c.stroke();
    c.lineCap = "round";
    c.strokeStyle = col.slit;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(hx + 6.4, 0);
    c.lineTo(hx + 1.2, 0);
    c.stroke();
    c.beginPath();
    c.moveTo(hx + 3.6, -3.4);
    c.lineTo(hx + 3.6, 3.4);
    c.stroke();

    // creasta (ca o coadă de cal, peste coif)
    c.beginPath();
    c.moveTo(11.2, 0);
    c.quadraticCurveTo(4.2, -3.3, -13 - sw * 0.9, -0.3);
    c.quadraticCurveTo(4.2, 3.3, 11.2, 0);
    c.closePath();
    c.fillStyle = col.crest;
    c.shadowColor = `rgba(${col.glow},0.75)`;
    c.shadowBlur = 8;
    c.fill();
    c.shadowBlur = 0;

    // sabia curbă: mâner, gardă, lamă
    const tipX = prog > 0 ? RANGE : 40 - 22 * wf;
    c.lineCap = "round";
    c.strokeStyle = col.guard;
    c.lineWidth = 4.2;
    c.beginPath();
    c.moveTo(3.0, 6.0);
    c.lineTo(9.4, 5.2);
    c.stroke();
    c.strokeStyle = col.crest;
    c.lineWidth = 2.8;
    c.beginPath();
    c.moveTo(10.0, 0.9);
    c.lineTo(10.6, 9.6);
    c.stroke();

    c.save();
    c.shadowColor = `rgba(${col.glow},0.95)`;
    c.shadowBlur = prog > 0 ? 20 : 12 + 16 * wf;
    const A = bladePath(c, tipX);
    const bg = c.createLinearGradient(10, 5, tipX, -5);
    bg.addColorStop(0, col.core);
    bg.addColorStop(0.4, col.blade);
    bg.addColorStop(1, col.core);
    c.fillStyle = bg;
    c.fill();
    c.shadowBlur = 0;
    c.beginPath();
    c.moveTo(A[0][0], A[0][1]);
    for (let i = 1; i < A.length; i++) c.lineTo(A[i][0], A[i][1]);
    c.strokeStyle = "rgba(255,255,255,0.75)";
    c.lineWidth = 1.3;
    c.stroke();
    c.restore();
    c.restore();

    // semiluna loviturii (arată exact zona care lovește)
    if (prog > 0) {
      c.save();
      c.translate(x, y);
      c.globalAlpha = alpha * Math.min(1, prog * 1.7);
      c.beginPath();
      c.arc(0, 0, RANGE, aim - ARC / 2, aim + ARC / 2);
      c.arc(0, 0, 24, aim + ARC / 2, aim - ARC / 2, true);
      c.closePath();
      const g = c.createRadialGradient(0, 0, 20, 0, 0, RANGE);
      g.addColorStop(0, `rgba(${col.glow},0.05)`);
      g.addColorStop(0.55, `rgba(${col.glow},0.5)`);
      g.addColorStop(1, `rgba(${col.glow},0.08)`);
      c.fillStyle = g;
      c.fill();
      c.beginPath();
      c.arc(0, 0, RANGE, aim - ARC / 2, aim + ARC / 2);
      c.strokeStyle = `rgba(255,255,255,${0.55 * prog})`;
      c.lineWidth = 3;
      c.stroke();
      c.restore();
    }
  }

  function drawPlayer(t) {
    const p = G.player;
    const prog = p.atkTimer > 0 ? p.atkTimer / ATTACK_ACTIVE : 0;
    const alpha = G.playerInv > 0 ? 0.55 + 0.35 * Math.sin(t * 34) : 1;
    drawFighter(ctx, p.x, p.y, p.aim, "player", prog, alpha, reducedMotion() ? 0 : t);
  }

  function drawMirror(t) {
    const m = G.mirror;
    if (!m) return;
    const reforming = G.reform > 0;
    const prog = m.atk ? 1 : 0;
    const wind = m.wind > 0 ? 1 - m.wind / (m.windMax || 0.3) : 0;
    const alpha = reforming ? 0.6 + 0.22 * Math.sin(t * 26) : 0.92;
    if (wind > 0) drawTelegraph(ctx, m.x, m.y, m.attackAim, wind, t);
    drawFighter(ctx, m.x, m.y, m.aim, "mirror", prog, alpha, reducedMotion() ? 0 : t, wind);
    if (reforming) drawShield(ctx, m.x, m.y, G.reform / REFORM);
  }

  // semnalul dinaintea loviturii: arcul în care va lovi adversarul + inelul care se strânge
  function drawTelegraph(c, x, y, aim, frac, tNow) {
    const calm = reducedMotion();
    const pulse = calm ? 0.5 : 0.5 + 0.5 * Math.sin(tNow * 28);
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, RANGE, aim - ARC / 2, aim + ARC / 2);
    c.closePath();
    c.fillStyle = `rgba(255,120,96,${0.08 + 0.16 * frac + 0.05 * pulse})`;
    c.fill();
    c.beginPath();
    c.arc(0, 0, RANGE, aim - ARC / 2, aim + ARC / 2);
    c.strokeStyle = `rgba(255,170,140,${0.3 + 0.5 * frac})`;
    c.lineWidth = 2.5;
    c.stroke();
    c.beginPath();
    c.arc(0, 0, 48 - 18 * frac, -Math.PI / 2, -Math.PI / 2 + frac * TAU);
    c.strokeStyle = `rgba(255,200,160,${0.45 + 0.45 * frac})`;
    c.lineWidth = 3;
    c.lineCap = "round";
    c.stroke();
    c.restore();
  }

  function drawShield(c, x, y, frac) {
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.arc(0, 0, 26, 0, TAU);
    c.strokeStyle = "rgba(120,220,255,0.22)";
    c.lineWidth = 2;
    c.stroke();
    c.beginPath();
    c.arc(0, 0, 26, -Math.PI / 2, -Math.PI / 2 + frac * TAU);
    c.strokeStyle = "rgba(160,240,255,0.95)";
    c.lineWidth = 3;
    c.lineCap = "round";
    c.shadowColor = "rgba(90,200,255,0.9)";
    c.shadowBlur = 12;
    c.stroke();
    c.restore();
  }

  function drawMenuScene(t) {
    const calm = reducedMotion();
    const tt = calm ? 0 : t;
    const bob = calm ? 0 : Math.sin(t * 1.6) * 3;
    drawFighter(ctx, CX - 115, CY + 165 + bob, -0.1, "player", 0, 1, tt);
    drawFighter(ctx, CX + 115, CY + 165 - bob, Math.PI + 0.1, "mirror", 0, 0.8, tt);
  }

  function drawEndScene(t) {
    if (G.player) drawTrails();
    if (G.mirror) drawMirror(t);
    drawPlayer(t);
  }

  function drawParticles() {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < G.particles.length; i++) {
      const p = G.particles[i];
      const a = Math.max(0, p.life / p.max);
      ctx.globalAlpha = a;
      ctx.fillStyle = `rgba(${p.color},1)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawVignette() {
    const v = ctx.createRadialGradient(CX, CY, ARENA_R * 0.55, CX, CY, ARENA_R * 1.6);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(2,1,8,0.72)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);
  }

  // ---------------------------------------------------------------- atingeri
  function drawTouchUi() {
    const m = G.touch.move;
    if (m) {
      const dx = m.x - m.ox, dy = m.y - m.oy;
      const l = Math.hypot(dx, dy);
      const R = 46 * UI;
      const k = l > R ? R / l : 1;
      ctx.save();
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.arc(m.ox, m.oy, R, 0, TAU);
      ctx.strokeStyle = "rgba(200,190,255,0.55)";
      ctx.lineWidth = 2 * UI;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(m.ox + dx * k, m.oy + dy * k, 18 * UI, 0, TAU);
      ctx.fillStyle = "rgba(255,220,150,0.55)";
      ctx.fill();
      ctx.restore();
    }
    const a = G.touch.aim;
    if (a) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(a.x, a.y, 14 * UI, 0, TAU);
      ctx.strokeStyle = "rgba(160,225,255,0.6)";
      ctx.lineWidth = 2 * UI;
      ctx.stroke();
      ctx.restore();
    }
  }

  // ---------------------------------------------------------------- HUD
  function drawPips(x0, y, hp, max, kind, right) {
    const warm = kind === "player";
    const gap = 24 * UI;
    for (let i = 0; i < max; i++) {
      const cx = right ? x0 - i * gap : x0 + i * gap;
      const filled = i < hp;
      ctx.save();
      ctx.translate(cx, y);
      ctx.rotate(Math.PI / 4);
      const s = 9 * UI;
      if (filled) {
        ctx.fillStyle = warm ? "#ffd88a" : "#a9ecff";
        ctx.shadowColor = warm ? "rgba(255,180,80,0.9)" : "rgba(90,200,255,0.9)";
        ctx.shadowBlur = 12;
        ctx.fillRect(-s / 2, -s / 2, s, s);
      } else {
        ctx.strokeStyle = warm ? "rgba(255,210,140,0.35)" : "rgba(150,225,255,0.35)";
        ctx.lineWidth = 1.5 * UI;
        ctx.strokeRect(-s / 2, -s / 2, s, s);
      }
      ctx.restore();
    }
  }

  function drawHud() {
    const M = 34 * UI + INS.l;
    const MR = W - 34 * UI - INS.r;
    const MT = 34 * UI + INS.t;
    drawPips(M, MT, G.playerHp, HP_MAX, "player", false);
    drawPips(MR, MT, G.mirrorHp, G.mirrorMax || MIRROR_HP, "mirror", true);

    ctx.save();
    ctx.font = `700 ${11 * UI}px system-ui, -apple-system, 'Segoe UI', sans-serif`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(255,220,160,0.75)";
    ctx.fillText(t("you"), M, 64 * UI + INS.t);
    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(160,225,255,0.75)";
    ctx.fillText(t(G.mode === "friend" ? "friend" : (G.mode === "rival" || (G.mode === "chapter" && G.rival)) ? "rival" : "mirror"), MR, 64 * UI + INS.t);
    ctx.restore();

    // timpul
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${30 * UI}px Georgia, 'Times New Roman', serif`;
    ctx.fillStyle = G.timer <= 10 ? "rgba(255,140,150,0.95)" : "rgba(235,228,255,0.9)";
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 8;
    ctx.fillText(String(Math.ceil(G.timer)), CX, 40 * UI + INS.t);
    ctx.restore();

    // numele camerei (capitolul 1)
    const room = curRoom();
    if (room) {
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `italic ${14 * UI}px Georgia, 'Times New Roman', serif`;
      ctx.fillStyle = "rgba(190,210,255,0.85)";
      ctx.fillText((G.roomIdx + 1) + "/" + CH1.length + " · " + t(room.nameKey), CX, 74 * UI + INS.t);
      ctx.restore();
    }

    // trezirea oglinzii
    if (G.wake > 0) {
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `italic ${15 * UI}px Georgia, 'Times New Roman', serif`;
      ctx.fillStyle = "rgba(170,230,255,0.85)";
      ctx.fillText(t("waking") + " " + Math.ceil(G.wake), CX, (74 + (room ? 20 : 0)) * UI + INS.t);
      ctx.restore();
    }

    // indiciu în primele 5 secunde
    const elapsed = ROUND_TIME - G.timer;
    if (elapsed < 5) {
      const a = Math.min(1, (5 - elapsed) / 1.2) * 0.85;
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const hintText = room ? t(room.hintKey) : t(G.mode === "friend" ? "hint_friend" : G.mode === "rival" ? "hint_rival" : "hint");
      let hs = 15 * UI;                      // dacă nu încape pe lățime, textul se micșorează
      ctx.font = `${hs}px system-ui, -apple-system, 'Segoe UI', sans-serif`;
      const hm = ctx.measureText(hintText);
      const hw = (hm && hm.width) || 0;
      if (hw > W - 40) {
        hs = hs * (W - 40) / hw;
        ctx.font = `${hs}px system-ui, -apple-system, 'Segoe UI', sans-serif`;
      }
      ctx.fillStyle = `rgba(230,222,255,${a})`;
      ctx.fillText(hintText, CX, H - 34 * UI - INS.b);
      ctx.restore();
    }
  }

  function drawPauseOverlay() {
    ctx.save();
    ctx.fillStyle = "rgba(5,4,14,0.62)";
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffe3a3";
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 12;
    ctx.font = `700 ${34 * UI}px Georgia, 'Times New Roman', serif`;
    ctx.fillText(t("pause_title"), CX, CY - 14 * UI);
    ctx.shadowBlur = 8;
    ctx.fillStyle = "rgba(230,222,255,0.88)";
    ctx.font = `${15 * UI}px system-ui, -apple-system, 'Segoe UI', sans-serif`;
    ctx.fillText(t("pause_hint"), CX, CY + 26 * UI);
    ctx.restore();
  }

  // ---------------------------------------------------------------- start
  window.Oglinda = G; // pentru teste și depanare
  init();
})();
