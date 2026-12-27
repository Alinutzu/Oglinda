/* Oglinda — sunet.
   Mostre reale (Sonniss #GameAudioGDC 2026), prelucrate cu WebAudio:
   variante, ton ușor schimbat la fiecare redare, ecou și stereo după poziție. */

(function () {
  "use strict";

  const BASE = "assets/audio/";

  // fiecare sunet are una sau mai multe variante; gain = volumul de bază
  const LIB = {
    swing:  { files: ["swing_1.wav", "swing_2.wav", "swing_3.wav", "swing_4.wav"], gain: 0.50 },
    hit:    { files: ["hit_1.wav", "hit_2.wav", "hit_3.wav"], gain: 0.90 },
    shield: { files: ["shield_1.wav", "shield_2.wav"], gain: 0.45 },
    hurt:   { files: ["hurt_1.wav", "hurt_2.wav"], gain: 0.95 },
    wake:   { files: ["wake.wav"], gain: 0.62 },
    reform: { files: ["reform.wav"], gain: 0.38 },
    start:  { files: ["start.wav"], gain: 0.55 },
    tick:   { files: ["tick.wav"], gain: 0.45 },
    ui:     { files: ["ui.wav"], gain: 0.50 },
    win:    { files: ["win.wav"], gain: 0.72 },
    lose:   { files: ["lose.wav"], gain: 0.72 }
  };
  const MUSIC = { file: "music.mp3", gain: 0.42 };
  const MASTER = 0.9;

  const S = {
    ctx: null, master: null, sfxBus: null, musicBus: null, revIn: null,
    buffers: {},
    musicBuf: null, musicSrc: null, musicGain: null, wantMusic: false,
    last: {},
    muted: false,
    loading: null, ready: false
  };

  // ------------------------------------------------------------ pornire
  function init() {
    try { S.muted = localStorage.getItem("oglinda_sound") === "0"; } catch (e) {}
    const btn = document.getElementById("btn-sound");
    if (btn) btn.addEventListener("click", () => { unlock(); toggleMute(); });
    window.addEventListener("keydown", (e) => {
      if (e.code === "KeyM" && !e.repeat) { unlock(); toggleMute(); }
    });
    updateBtn();
    // Sunetul (2,2 MB) se încarcă abia la primul gest al jucătorului (unlock).
  }

  function updateBtn() {
    const btn = document.getElementById("btn-sound");
    if (btn) btn.classList.toggle("muted", S.muted);
    if (typeof window.updateSoundLabel === "function") window.updateSoundLabel();
  }

  // ------------------------------------------------------------ WebAudio
  function createCtx() {
    if (S.ctx) return S.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { S.ctx = new AC(); } catch (e) { return null; }

    S.master = S.ctx.createGain();
    S.master.gain.value = S.muted ? 0 : MASTER;
    if (S.ctx.createDynamicsCompressor) {
      const comp = S.ctx.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.knee.value = 18;
      comp.ratio.value = 3;
      comp.attack.value = 0.003;
      comp.release.value = 0.22;
      S.master.connect(comp);
      comp.connect(S.ctx.destination);
    } else {
      S.master.connect(S.ctx.destination);
    }

    S.sfxBus = S.ctx.createGain();
    S.sfxBus.gain.value = 0.9;
    S.sfxBus.connect(S.master);

    S.musicBus = S.ctx.createGain();
    S.musicBus.gain.value = 1;
    S.musicBus.connect(S.master);

    // ecou: convoluție cu un impuls creat din zgomot care se stinge
    if (S.ctx.createConvolver) {
      const conv = S.ctx.createConvolver();
      conv.buffer = makeImpulse(S.ctx, 2.4, 2.4);
      S.revIn = S.ctx.createGain();
      S.revIn.gain.value = 1;
      const revOut = S.ctx.createGain();
      revOut.gain.value = 0.55;
      S.revIn.connect(conv);
      conv.connect(revOut);
      revOut.connect(S.master);
    }
    return S.ctx;
  }

  function makeImpulse(ctx, seconds, decay) {
    const rate = ctx.sampleRate;
    const n = Math.max(1, Math.floor(rate * seconds));
    const buf = ctx.createBuffer(2, n, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < n; i++) {
        const t = i / n;
        const env = Math.pow(1 - t, decay);
        const w = Math.random() * 2 - 1;
        lp += (w - lp) * (0.35 - 0.25 * t); // se închide treptat (mai întunecat spre coadă)
        d[i] = lp * env * (0.6 + 0.4 * Math.random());
      }
      const k = Math.min(n, Math.floor(rate * 0.008));
      for (let i = 0; i < k; i++) d[i] *= i / k;
    }
    return buf;
  }

  // ------------------------------------------------------------ încărcare
  function fetchBuf(url) {
    return fetch(url).then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.arrayBuffer();
    }).then((ab) => new Promise((res, rej) => {
      const p = S.ctx.decodeAudioData(ab, res, rej);
      if (p && p.then) p.then(res, rej);
    }));
  }

  function loadAll() {
    if (S.loading) return S.loading;
    const jobs = [];
    Object.keys(LIB).forEach((name) => {
      const def = LIB[name];
      S.buffers[name] = new Array(def.files.length);
      def.files.forEach((file, i) => {
        jobs.push(fetchBuf(BASE + file).then((b) => { S.buffers[name][i] = b; }).catch(() => {}));
      });
    });
    jobs.push(fetchBuf(BASE + MUSIC.file).then((b) => { S.musicBuf = b; }).catch(() => {}));
    S.loading = Promise.all(jobs).then(() => {
      S.ready = true;
      if (S.wantMusic && !S.musicSrc) startMusic();
    });
    return S.loading;
  }

  function unlock() {
    const ctx = createCtx();
    if (!ctx) return;
    if (ctx.state === "suspended" && ctx.resume) ctx.resume().catch(() => {});
    if (!S.loading) loadAll();
  }

  // Pauză: oprește tot sunetul (muzica și ecourile) și continuă exact de unde a rămas.
  function pause() {
    if (S.ctx && S.ctx.state === "running" && S.ctx.suspend) S.ctx.suspend().catch(() => {});
  }

  function resume() {
    if (S.ctx && S.ctx.state === "suspended" && S.ctx.resume) S.ctx.resume().catch(() => {});
  }

  // ------------------------------------------------------------ redare
  function play(name, opts) {
    const ctx = S.ctx || createCtx();
    if (!ctx || S.muted) return;
    const def = LIB[name];
    if (!def) return;
    const bufs = (S.buffers[name] || []).filter(Boolean);
    if (!bufs.length) return;
    opts = opts || {};

    let idx = Math.floor(Math.random() * bufs.length);
    if (bufs.length > 1 && S.last[name] === idx) idx = (idx + 1) % bufs.length;
    S.last[name] = idx;

    const src = ctx.createBufferSource();
    src.buffer = bufs[idx];
    const baseRate = opts.rate || 1;
    const jitter = 1 + (Math.random() - 0.5) * (opts.jitter !== undefined ? opts.jitter : 0.06);
    src.playbackRate.value = Math.max(0.25, baseRate * jitter);

    let node = src;
    if (opts.lowpass) {
      const f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = opts.lowpass;
      f.Q.value = 0.7;
      node.connect(f);
      node = f;
    }
    if (opts.pan !== undefined && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, opts.pan));
      node.connect(p);
      node = p;
    }
    const g = ctx.createGain();
    g.gain.value = (def.gain || 1) * (opts.gain !== undefined ? opts.gain : 1);
    node.connect(g);
    g.connect(S.sfxBus);

    const rev = opts.reverb !== undefined ? opts.reverb : 0.22;
    if (rev > 0 && S.revIn) {
      const send = ctx.createGain();
      send.gain.value = rev;
      g.connect(send);
      send.connect(S.revIn);
    }
    src.start(0);
  }

  // ------------------------------------------------------------ muzică
  function startMusic() {
    const ctx = createCtx();
    if (!ctx) return;
    if (ctx.state === "suspended" && ctx.resume) ctx.resume().catch(() => {});
    if (S.musicSrc) stopMusic(0.05);
    S.wantMusic = true;
    if (!S.musicBuf) return; // pornește după ce se termină încărcarea

    const src = ctx.createBufferSource();
    src.buffer = S.musicBuf;
    src.loop = false;
    const g = ctx.createGain();
    const now = ctx.currentTime;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(MUSIC.gain, now + 0.7);
    src.connect(g);
    g.connect(S.musicBus);
    src.start(0);
    S.musicSrc = src;
    S.musicGain = g;
  }

  function stopMusic(fade) {
    S.wantMusic = false;
    if (!S.ctx || !S.musicSrc) return;
    const f = fade === undefined ? 0.8 : fade;
    const now = S.ctx.currentTime;
    const src = S.musicSrc;
    const g = S.musicGain;
    S.musicSrc = null;
    S.musicGain = null;
    try {
      if (g) {
        const cur = Math.max(0.0001, g.gain.value);
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(cur, now);
        g.gain.linearRampToValueAtTime(0, now + f);
      }
      setTimeout(() => { try { src.stop(); } catch (e) {} }, f * 1000 + 80);
    } catch (e) {}
  }

  // ------------------------------------------------------------ oprit / pornit
  function setMuted(m) {
    S.muted = !!m;
    try { localStorage.setItem("oglinda_sound", S.muted ? "0" : "1"); } catch (e) {}
    if (S.ctx && S.master) {
      const now = S.ctx.currentTime;
      S.master.gain.cancelScheduledValues(now);
      S.master.gain.setTargetAtTime(S.muted ? 0 : MASTER, now, 0.03);
    }
    updateBtn();
  }

  function toggleMute() {
    setMuted(!S.muted);
  }

  window.Sound = {
    unlock: unlock,
    play: play,
    startMusic: startMusic,
    stopMusic: stopMusic,
    pause: pause,
    resume: resume,
    setMuted: setMuted,
    toggleMute: toggleMute,
    isMuted: () => S.muted,
    get ready() { return S.ready; },
    _state: S
  };

  init();
})();
