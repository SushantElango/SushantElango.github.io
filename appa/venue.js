/* One canvas for the whole night. Scene A: our two seats, facing the stage. Scene B: on stage, facing the crowd. */
const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const Venue = (() => {
  const cv = document.getElementById('venue'), g = cv.getContext('2d');
  const now = { z: 0, turn: 0, house: 0, lift: 0, lights: .06, dim: 0, spot: 0, beam: 1, petals: 0, cheer: 0 }, to = { ...now };
  /* older phones have no roundRect */
  if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) { r = Math.min(Array.isArray(r) ? r[0] : r || 0, w / 2, h / 2); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };
  let lite = false, slow = 0, seen = 0;   // drops to a lighter crowd if the phone can't keep up
  let W = 0, H = 0, rows = [], pts = [], petals = [], glow, sky, last = 0, dt = 1;
  const rnd = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(1223);
  const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  function crowdRow(r, col, rim) {
    const c = document.createElement('canvas'), w = W + 80, h = r * 7; c.width = w; c.height = h; const x = c.getContext('2d');
    for (let px = -r; px < w + r; px += r * (1.75 + rnd() * .5)) {
      const y = r * (2.6 + rnd() * 1.1), hr = r * (.72 + rnd() * .2);
      x.fillStyle = rim; x.beginPath(); x.arc(px, y - 1.5, hr, 0, 7); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(px, y, hr, 0, 7); x.fill();
      x.beginPath(); x.ellipse(px, y + r * 2.5, r * 1.18, r * 1.75, 0, 0, 7); x.fill();
      if (rnd() < .16) { x.strokeStyle = col; x.lineWidth = r * .42; x.lineCap = 'round'; x.beginPath(); x.moveTo(px + r * .8, y + r * 1.6); x.lineTo(px + r * (1 + rnd() * .5), y - r * 1.5); x.stroke(); }
    }
    x.fillStyle = col; x.fillRect(0, r * 5.5, w, h); return c;
  }
  function size() {
    const nw = cv.clientWidth, nh = cv.clientHeight; if (!nw || (nw === W && Math.abs(nh - H) < 2)) return;
    W = nw; H = nh; const d = lite ? 1 : Math.min(1.5, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const u = clamp(W / 26, 13, 30);
    rows = [[.55, '#0e3640', '#2c6470'], [.8, '#0a2932', '#235661'], [1.15, '#061c23', '#1b4650']].map(([k, a, b], i) => ({ c: crowdRow(u * k, a, b), col: a, r: u * k, y: H * [.77, .82, .885][i] }));
    const n = Math.round(clamp(W * H / 1500, 170, 420) * (lite ? .55 : 1));
    pts = Array.from({ length: n }, () => { const q = rnd(); return { x: rnd() * (W + 60) - 30, y: H * lerp(.715, .97, q), s: lerp(3, 10, q) * (.7 + rnd() * .6), k: .8 + q, ph: rnd() * 7, o: rnd(), a: 0 }; });
    petals = Array.from({ length: 70 }, () => ({ x: rnd() * W, y: rnd() * H, s: 3 + rnd() * 5, v: .4 + rnd() * .7, ph: rnd() * 7, c: ['#f5a623', '#ffc857', '#e2701c'][rnd() * 3 | 0] }));
    glow = document.createElement('canvas'); glow.width = glow.height = 64; const x = glow.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, '#fffdf2'); q.addColorStop(.12, '#ffeebf'); q.addColorStop(.3, '#ffcf7855'); q.addColorStop(1, '#ffb84000'); x.fillStyle = q; x.fillRect(0, 0, 64, 64);
    sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#051419'); sky.addColorStop(.5, '#0a2c35'); sky.addColorStop(.78, '#1a4a4c'); sky.addColorStop(1, '#0a242b');
  }
  function beam(x, y, ang, len, wid, a, col = '255,205,120') {
    g.save(); g.translate(x, y); g.rotate(ang); const q = g.createLinearGradient(0, 0, 0, len); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = q; for (const k of [1, .62]) { g.beginPath(); g.moveTo(-3, 0); g.lineTo(3, 0); g.lineTo(wid * k, len); g.lineTo(-wid * k, len); g.fill(); } g.restore();
  }
  function seat(cx, y, w, n) {
    const h = w * 1.25 + H * .1, q = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); q.addColorStop(0, '#5e150f'); q.addColorStop(.35, '#a82a1e'); q.addColorStop(1, '#4b0f0b');
    g.fillStyle = '#0a1a1e'; g.beginPath(); g.roundRect(cx - w * .62, y + h * .5, w * .16, h, 8); g.roundRect(cx + w * .46, y + h * .5, w * .16, h, 8); g.fill();
    g.fillStyle = q; g.beginPath(); g.roundRect(cx - w / 2, y, w, Math.max(h * 1.4, H - y + 20), [w * .26, w * .26, 6, 6]); g.fill();
    g.strokeStyle = '#ffce8a66'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - w * .47, y + w * .24); g.arcTo(cx - w * .47, y + 2, cx, y + 2, w * .24); g.arcTo(cx + w * .47, y + 2, cx + w * .47, y + w * .24, w * .24); g.stroke();
    g.fillStyle = '#e8c27a'; g.beginPath(); g.roundRect(cx - w * .14, y + w * .2, w * .28, w * .24, 4); g.fill();
    g.fillStyle = '#2a1608'; g.font = `800 ${w * .2}px Anek,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, cx, y + w * .335);
  }
  function sceneA(t) {
    const z = now.z, e = z * z, cx = W / 2, sy = H * .47, k = 1 + e * 9, sw = Math.min(W * .3, 260) * k, sh = sw * .52;
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    g.save(); g.globalCompositeOperation = 'lighter'; const gl = g.createRadialGradient(cx, sy, 0, cx, sy, sw * 2.6); gl.addColorStop(0, 'rgba(245,166,35,.55)'); gl.addColorStop(.4, 'rgba(200,90,30,.2)'); gl.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
    for (let i = -2; i <= 2; i++) beam(cx + i * sw * .42, sy - sh, i * -.22 + Math.sin(t * .35 + i) * .16 + Math.PI, H * .5 * k, sw * .3, .16); g.restore();
    g.fillStyle = '#04181d'; g.fillRect(cx - sw * 1.12, sy - sh * 1.18, sw * 2.24, sh * .1); g.fillRect(cx - sw * 1.12, sy - sh * 1.18, sw * .07, sh * 1.3); g.fillRect(cx + sw * 1.05, sy - sh * 1.18, sw * .07, sh * 1.3);
    const st = g.createLinearGradient(0, sy - sh, 0, sy); st.addColorStop(0, '#c8641f'); st.addColorStop(1, '#ffd98f'); g.fillStyle = st; g.fillRect(cx - sw, sy - sh, sw * 2, sh);
    g.fillStyle = '#7a2a17'; g.fillRect(cx - sw * 1.12, sy, sw * 2.24, sh * .12);
    g.fillStyle = '#5c2110'; for (const [dx, hh] of [[-.55, .42], [-.15, .5], [.2, .44], [.58, .48]]) { g.beginPath(); g.arc(cx + dx * sw, sy - hh * sh, sh * .075, 0, 7); g.fill(); g.beginPath(); g.roundRect(cx + dx * sw - sh * .08, sy - hh * sh + sh * .07, sh * .16, hh * sh, 3); g.fill(); }
    rows.forEach((r, i) => { const f = 1 + e * (1.5 + i * 1.6), y = H * (.505 + i * .075) + e * H * (.35 + i * .4); g.save(); g.translate(cx, y); g.scale(f, f); g.drawImage(r.c, -r.c.width / 2 + Math.sin(t * .8 + i) * 2, 0); g.restore(); g.fillStyle = r.col; g.fillRect(0, y + r.r * 6.4 * f, W, H); });
    const w = Math.min(W * .34, 210) * (1 + z * 2.2), y = lerp(H * lerp(.76, .52, now.lift), H * 1.5, clamp(z * 2.2));
    if (z < .5) { seat(cx - w * .64, y, w, '1'); seat(cx + w * .64, y, w, '2'); }
    if (now.house > .01) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(120,78,30,${now.house * .38})`; g.fillRect(0, 0, W, H); g.restore(); }
  }
  function sceneB(t) {
    const en = Sound.energy(), sway = CALM ? 0 : Math.sin(t * 1.5) * (7 + en * 16), b = now.beam * (.75 + en * .5);
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    g.save(); g.globalCompositeOperation = 'lighter';
    if (b > .02) for (let i = 0; i < 4; i++) beam(W * (.04 + i * .307), -12, (1.5 - i) * -.2 + (CALM ? 0 : Math.sin(t * .4 + i * 1.7) * .14), H * .95, W * .13 + 30, .17 * b, i % 3 ? '255,205,120' : '255,140,90');
    const hz = g.createLinearGradient(0, H * .55, 0, H * .85); hz.addColorStop(0, 'rgba(245,166,35,0)'); hz.addColorStop(1, `rgba(245,150,50,${.1 + now.lights * .2})`); g.fillStyle = hz; g.fillRect(0, H * .55, W, H * .3); g.restore();
    rows.forEach((r, i) => { const hop = CALM ? 0 : Math.abs(Math.sin(t * 5 + i * 1.3)) * now.cheer * r.r * .5; g.drawImage(r.c, -40 + sway * (.4 + i * .3), r.y - hop - r.r * 2); g.fillStyle = r.col; g.fillRect(0, r.y - hop + r.r * 4.4, W, H); });
    g.save(); g.globalCompositeOperation = 'lighter';
    for (const p of pts) { p.a += ((p.o < now.lights ? 1 : 0) - p.a) * (1 - .93 ** dt); if (p.a < .02) continue; const s = p.s * 4 * (.9 + en * .5), dx = CALM ? 0 : Math.sin(t * 1.5 + p.ph * .22) * (9 + en * 18) * p.k; g.globalAlpha = p.a * (.75 + .25 * Math.sin(t * .9 + p.ph)); g.drawImage(glow, p.x + dx - s / 2, p.y - s / 2 - Math.abs(dx) * .12, s, s); }
    g.restore();
    if (now.dim > .01) { g.fillStyle = `rgba(3,12,15,${now.dim})`; g.fillRect(0, 0, W, H); }
    if (now.spot > .01) { g.save(); g.globalCompositeOperation = 'lighter'; beam(W / 2, -20, 0, H * 1.05, Math.min(W * .55, 420), .3 * now.spot); g.restore(); }
    if (now.petals > .01) for (const p of petals) { if (!CALM) { const m = Math.min(dt, 4); p.y += p.v * 1.5 * m; p.x += Math.sin(t + p.ph) * .6 * m; if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; } } g.save(); g.globalAlpha = now.petals; g.translate(p.x, p.y); g.rotate(t * p.v + p.ph); g.fillStyle = p.c; g.beginPath(); g.ellipse(0, 0, p.s, p.s * .55 * Math.abs(Math.cos(t * p.v * 1.4 + p.ph)) + .6, 0, 0, 7); g.fill(); g.restore(); }
  }
  function draw(ms) {
    requestAnimationFrame(draw); size(); if (!W) return; const t = ms / 1000; dt = clamp((ms - last) / 16.7, .2, 30); if (!lite && ms - last < 200 && seen++ > 60) { slow += ((ms - last) - slow) * .02; if (seen > 200 && slow > 29) { lite = true; W = 0; } } last = ms; const ease = k => 1 - (1 - k) ** dt;
    for (const k in now) now[k] += (to[k] - now[k]) * (CALM ? 1 : ease(k === 'z' ? .14 : k === 'cheer' ? .08 : .05)); to.cheer *= .975 ** dt;
    if (now.turn < .995) sceneA(t);
    if (now.turn > .005) { g.save(); if (now.turn < .995) g.globalAlpha = now.turn; sceneB(t); g.restore(); }
  }
  requestAnimationFrame(draw);
  return { set(o) { Object.assign(to, o); }, now, to, get lite() { return lite; }, cheer(v = 1) { to.cheer = Math.max(to.cheer, v); } };
})();
