/* The song (four synced tracks), the pads, and a crowd made in code. */
const IDS = ['appa', 'amma', 'diyaan', 'sushant'];
const TRIM = { appa: 1, amma: 1, diyaan: 1.8, sushant: 1 };   // Diyaan's file is quieter than the rest
const LOOP = 1924364 / 44100, PAD = 0.25;   // each file is: tail + loop + head, so it repeats with no gap
const Sound = {
  ctx: null, on: new Set(), mode: 'band', muted: false, buf: {}, src: {}, ch: {}, ready: null, level: 0,
  wake() {
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume(); return; }
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';   // iPhone: play even on silent
      const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      const lim = c.createDynamicsCompressor(); lim.threshold.value = -4; lim.ratio.value = 12;
      this.master = c.createGain(); this.meter = c.createAnalyser(); this.meter.fftSize = 512; this.bins = new Uint8Array(256);
      this.master.connect(lim); lim.connect(this.meter); this.meter.connect(c.destination);
      for (const id of IDS) { const g = this.ch[id] = c.createGain(); g.gain.value = 0; g.connect(this.master); }
      this.crowd = c.createGain(); this.crowd.gain.value = 0; this.crowd.connect(this.master);
      this.noise = c.createBuffer(1, c.sampleRate * 4, c.sampleRate);
      const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.murmur(); c.resume();
    } catch (e) { this.ctx = null; }
  },
  load() {
    return this.ready ||= Promise.all([...IDS, 'pluck'].map(async id => {
      try {
        const r = await fetch(`appa/${id}.mp3`); if (!r.ok) throw r.status;
        const data = await r.arrayBuffer(); if (!this.ctx) return;
        this.buf[id] = await new Promise((ok, no) => this.ctx.decodeAudioData(data, ok, no));
      } catch (e) { this.missing = true; }
    })).then(() => { this.loaded = true; if (this.on.size) this.start(); });
  },
  start() {   // all four always run together, silent or not, so they can never drift apart
    if (!this.ctx || !this.loaded || this.playing) return; this.playing = true;
    const when = this.ctx.currentTime + .08; this.startedAt = when;
    for (const id of IDS) if (this.buf[id]) {
      const s = this.ctx.createBufferSource(); s.buffer = this.buf[id]; s.loop = true; s.loopStart = PAD; s.loopEnd = PAD + LOOP;
      s.connect(this.ch[id]); s.start(when, PAD); this.src[id] = s;
    }
    this.mix();
  },
  stop() { for (const id in this.src) try { this.src[id].stop(); } catch (e) {} this.src = {}; this.playing = false; },
  toggle(id) { this.on.has(id) ? this.on.delete(id) : this.on.add(id); if (!this.playing) this.start(); this.mix(.2); },
  want(id) {
    const on = this.on.has(id) ? 1 : 0;
    return { band: on, solo: on * .8, interval: on * .3, call: 0, letter: id === 'sushant' ? .85 : 0, stub: 1, first: 0 }[this.mode] ?? on;
  },
  mix(sec = .5) {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    for (const id of IDS) this.ch[id].gain.setTargetAtTime(this.want(id) * TRIM[id], t, sec);
    this.crowd.gain.setTargetAtTime({ first: .5, band: .16, solo: .1, interval: .12, call: .3, letter: 0, stub: .22 }[this.mode] ?? .1, t, sec);
    this.master.gain.setTargetAtTime(this.muted ? 0 : 1, t, .05);
  },
  setMode(m) { if (m === this.mode) return; this.mode = m; if (m === 'stub') this.start(); this.mix(m === 'letter' ? .35 : .7); clearInterval(this.clapT); if (m === 'call') { this.applause(1.6); this.clapT = setInterval(() => this.clap(), 560); } },
  nz(type, f, q, to = this.master) {
    const s = this.ctx.createBufferSource(), b = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    s.buffer = this.noise; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0;
    s.connect(b); b.connect(g); g.connect(to); return { s, b, g: g.gain };
  },
  murmur() {   // a few "voices" of filtered noise, each rising and falling on its own
    for (const [f, r] of [[260, .31], [430, .47], [620, .23], [880, .61], [1300, .39]]) {
      const n = this.nz('bandpass', f, 3.5, this.crowd), o = this.ctx.createOscillator(), a = this.ctx.createGain();
      n.g.value = .12; o.frequency.value = r; a.gain.value = .07; o.connect(a); a.connect(n.g); o.start(); n.s.start(0, r * 3);
    }
  },
  ok() { return this.ctx && this.mode !== 'letter'; },
  cheer(v = .5, len = 2.6) {
    if (!this.ok()) return; const t = this.ctx.currentTime;
    for (const [f, k] of [[750, 1], [1250, .8], [2100, .4]]) {
      const n = this.nz('bandpass', f, 1.4); n.g.setValueAtTime(0, t); n.g.linearRampToValueAtTime(.13 * v * k, t + .35); n.g.setTargetAtTime(0, t + len * .45, len * .2);
      n.b.frequency.linearRampToValueAtTime(f * 1.15, t + .5); n.s.start(t, Math.random() * 3); n.s.stop(t + len * 1.8);
    }
    this.applause(len, v);
  },
  applause(len, v = .5) {
    if (!this.ok()) return; const c = this.ctx, t = c.currentTime, N = Math.round(len * 45);
    for (let i = 0; i < N; i++) { const at = t + Math.random() ** 1.3 * len; this.hitNoise(at, 900 + Math.random() * 1500, .05 * v * (1 - (at - t) / len * .8), .025); }
  },
  hitNoise(at, f, vol, dec, type = 'bandpass') { const n = this.nz(type, f, 1.2); n.g.setValueAtTime(vol, at); n.g.exponentialRampToValueAtTime(.0004, at + dec * 3); n.s.start(at, Math.random() * 3.5); n.s.stop(at + dec * 3 + .02); },
  clap() { if (!this.ok()) return; const t = this.ctx.currentTime; for (let i = 0; i < 16; i++) this.hitNoise(t + Math.random() * .05, 1000 + Math.random() * 900, .035, .03); },
  pluck(semi) {
    if (!this.ctx || !this.buf.pluck) return;
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = this.buf.pluck; s.playbackRate.value = 2 ** (semi / 12); g.gain.value = .75; s.connect(g); g.connect(this.master); s.start();
  },
  tone(f0, f1, len, vol = .12, type = 'triangle') {
    if (!this.ctx) return; const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(vol, t); g.gain.setTargetAtTime(0, t + len * .7, len * .12); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + len * 1.6);
  },
  fx(n) {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    ({ tear: () => { for (let i = 0; i < 26; i++) this.hitNoise(t + i * .013, 2600 + Math.random() * 2500, .09, .012); },
      whump: () => { this.tone(120, 38, .35, .4, 'sine'); this.hitNoise(t, 300, .3, .09, 'lowpass'); },
      up: () => this.tone(260, 900, .5, .06), down: () => this.tone(1100, 180, .75, .07),
      click: () => this.hitNoise(t, 2400, .3, .012), pop: () => this.tone(500, 1200, .07, .15),
      boing: () => { this.tone(190, 420, .12, .14); setTimeout(() => this.tone(420, 210, .3, .1), 110); },
      splat: () => { this.hitNoise(t, 700, .35, .07, 'lowpass'); this.tone(240, 90, .16, .18); },
      munch: () => { this.hitNoise(t, 1500, .14, .02); this.hitNoise(t + .09, 1100, .1, .02); },
      run: () => { for (let i = 0; i < 9; i++) this.hitNoise(t + i * .085, 420, .14, .018, 'lowpass'); },
      puff: () => this.hitNoise(t, 900, .16, .12), stamp: () => { this.hitNoise(t, 220, .4, .05, 'lowpass'); this.tone(150, 60, .1, .25, 'sine'); }
    })[n]?.();
  },
  energy() { if (!this.ctx) return 0; this.meter.getByteFrequencyData(this.bins); let s = 0; for (let i = 1; i < 24; i++) s += this.bins[i]; return this.level += (s / 23 / 255 - this.level) * .25; }
};
document.addEventListener('visibilitychange', () => { const c = Sound.ctx; if (c) document.hidden ? c.suspend() : c.resume(); });
