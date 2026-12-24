/* The interval: two original cartoon stagehands, one cake, no dialogue. */
const Farce = (() => {
  const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const leg = (x, c) => `<g class="${c}"><rect x="${x - 4}" y="-20" width="8" height="18" rx="3" fill="#1b2a2e"/><path d="M${x - 5} 0q0-7 8-7t8 7z" fill="#0c1518"/></g>`;
  const eyes = (y, d, r) => `<g class="eyes"><circle cx="${-d}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${d}" cy="${y}" r="${r}" fill="#fff"/><g class="pup"><circle cx="${-d}" cy="${y}" r="${r * .48}"/><circle cx="${d}" cy="${y}" r="${r * .48}"/></g></g>`;
  const svg = `<svg viewBox="0 0 400 300" aria-hidden="true"><clipPath id="floorclip"><path d="M0-200H400V262H0z"/></clipPath>
  <rect width="400" height="300" fill="#124650"/><g fill="#0f3d47">${[0, 80, 160, 240, 320].map(x => `<rect x="${x}" width="40" height="244"/>`).join('')}</g>
  <path d="M0 26q100 34 200 0t200 0" fill="none" stroke="#071d23" stroke-width="2"/><g fill="#ffd98a">${[30, 75, 120, 165, 235, 280, 325, 370].map((x, i) => `<circle cx="${x}" cy="${[37, 45, 43, 34, 22, 13, 15, 25][i] + 5}" r="5"/>`).join('')}</g>
  <rect y="244" width="400" height="56" fill="#8a4b26"/><path d="M0 262h400M0 282h400" stroke="#6d3819" stroke-width="2"/><rect y="244" width="400" height="4" fill="#b8703c"/>
  <g id="rope"><path d="M42-20V150" stroke="#d9b777" stroke-width="5"/><path d="M36 150h12l3 22H33z" fill="#cb2f22"/></g>
  <g><rect x="112" y="150" width="44" height="30" rx="4" fill="#071d23"/><circle cx="124" cy="165" r="6" fill="#f7ead0"/><circle cx="144" cy="165" r="6" fill="#cb2f22"/><path d="M144 171q4 60 40 74" stroke="#071d23" stroke-width="4" fill="none"/></g>
  <g id="lever"><rect x="232" y="222" width="22" height="22" rx="3" fill="#071d23"/><g id="stick"><path d="M243 226V192" stroke="#c9d0ce" stroke-width="5"/><circle cx="243" cy="190" r="7" fill="#cb2f22"/></g></g>
  <g id="table"><path d="M340 206h52M348 206v40M384 206v40" stroke="#071d23" stroke-width="5"/><path d="M344 204q22 10 44 0z" fill="#f7ead0"/><circle cx="356" cy="196" r="8" fill="#cb2f22"/><circle cx="378" cy="196" r="8" fill="#e2701c"/><circle cx="367" cy="189" r="8" fill="#7da33c"/><path id="nana" d="M352 184q14 9 30-4-2 15-16 14-10 0-14-10z" fill="#ffd23e" stroke="#a87608"/></g>
  <ellipse id="hole" cx="300" cy="262" rx="0" ry="9" fill="#050d10"/>
  <g id="stand" opacity="0"><path d="M168 226h64M178 226v36M222 226v36" stroke="#071d23" stroke-width="6"/></g>
  <g id="peel" opacity="0"><path d="M-12 0q4-12 12-12t12 12q-6-6-8 0-4-7-8 0-4-6-8 0z" fill="#ffd23e" stroke="#a87608"/></g>
  <g id="B"><g class="in">${leg(-17, 'legL')}${leg(17, 'legR')}<path d="M-40-20q-6-108 40-112 46 4 40 112 0 10-14 10h-52q-14 0-14-10z" fill="#2f8c92"/><path d="M-39-42h78l1 24q0 8-14 8h-52q-14 0-14-8z" fill="#1d5a60"/><path d="M-24-96v54M24-96v54" stroke="#1d5a60" stroke-width="7"/>
    <path d="M-33-118q33-32 66 0" fill="none" stroke="#071d23" stroke-width="6"/><rect x="-41" y="-120" width="13" height="22" rx="5" fill="#071d23"/><path d="M-34-99q2 16 17 16" fill="none" stroke="#071d23" stroke-width="3"/><circle cx="-16" cy="-83" r="3.5" fill="#cb2f22"/>
    ${eyes(-106, 11, 9)}<g class="brow" stroke="#071d23" stroke-width="6" stroke-linecap="round"><path class="bl" d="M-22-120-4-117"/><path class="br" d="M22-120 4-117"/></g><path class="mouth" d="M-8-84h16" stroke="#071d23" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g class="arm" stroke="#2f8c92" stroke-width="12" stroke-linecap="round" fill="none"><path class="aL" d="M-34-66q-14 6-22 14"/><path class="aR" d="M34-66q14 6 18 22"/></g></g></g>
  <g id="S"><g class="in">${leg(-9, 'legL')}${leg(9, 'legR')}<path d="M-20-16q-4-50 20-54 24 4 20 54 0 6-8 6h-24q-8 0-8-6z" fill="#f5a623"/><path d="M-20-28h40v12q0 6-8 6h-24q-8 0-8-6z" fill="#cb2f22"/>
    ${eyes(-50, 7, 6.5)}<path class="mouth" d="M-4-35h8" stroke="#3a2003" stroke-width="3" fill="none" stroke-linecap="round"/><g class="hat"><path d="M-26-58q2-28 26-28t26 28z" fill="#f7ead0"/><path d="M-32-58h64" stroke="#d9c79a" stroke-width="6" stroke-linecap="round"/><path d="M-5-86h10v26H-5z" fill="#d9c79a"/></g>
    <g class="cream" opacity="0"><path d="M-21-56q21 12 42 0 5 26-8 28-6 12-13 2-7 10-12-2-12-4-9-28z" fill="#fffaf0"/><circle cx="4" cy="-38" r="4" fill="#cb2f22"/></g>
    <g class="arm" stroke="#f5a623" stroke-width="8" stroke-linecap="round" fill="none"><path class="aL" d="M-17-36q-8 4-10 12"/><path class="aR" d="M17-36q10 0 16-6"/></g><g id="bite" opacity="0"><path d="M26-52q8 14 0 26 13-4 12-15 0-9-12-11z" fill="#ffd23e" stroke="#a87608"/></g></g></g>
  <g id="C"><g class="in"><ellipse cx="0" cy="0" rx="40" ry="5" fill="#c9d0ce"/><path d="M-31-24h62v24h-62z" fill="#fffaf0"/><path d="M-31-14h62v5h-62z" fill="#cb2f22"/><path d="M-22-43h44v19h-44z" fill="#ffd9c9"/><path d="M-22-43q5 11 9 0t9 0 9 0 9 0 8 0v-3h-44z" fill="#fffaf0"/>
    <g id="candles">${[-13, 0, 13].map(x => `<rect x="${x - 2}" y="-60" width="4" height="15" fill="#2f8c92"/><path class="flame" opacity="0" d="M${x}-74q7 8 0 14-7-6 0-14z" fill="#ffb52e"/><path class="smoke" opacity="0" d="M${x}-62q-5-7 0-13t0-13" fill="none" stroke="#f7ead0" stroke-width="2"/>`).join('')}</g></g></g>
  <g id="bang" opacity="0"><path d="M0-22v14" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cy="1" r="3.5" fill="#fff"/></g>
  <g id="curtain"><path d="M0 0h400v282q-20 14-40 0t-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0z" fill="#b3271c"/><path d="${[40, 80, 120, 160, 200, 240, 280, 320, 360].map(x => `M${x} 0v280`).join('')}" stroke="#861a12" stroke-width="7"/><path d="M0 262h400" stroke="#f5a623" stroke-width="6"/><ellipse id="b1" cx="0" cy="190" rx="46" ry="80" fill="#cf4033" opacity="0"/><ellipse id="b2" cx="0" cy="226" rx="26" ry="44" fill="#d95545" opacity="0"/></g>
  <rect id="dark" width="400" height="300" fill="#02080a" opacity="0"/><g id="glare" opacity="0"><g id="eB">${eyes(0, 11, 9)}<path id="lid" d="M-22-13h44v0h-44z" fill="#02080a"/></g><g id="eS">${eyes(0, 7, 6.5)}</g></g></svg>`;
  let box, el, P, step = 0, busy = false, started = false;
  const $ = s => box.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms));
  const E = { io: t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, in: t => t * t * t, out: t => 1 - (1 - t) ** 3, lin: t => t, back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2, bounce: t => { const n = 7.56, d = 2.75; return t < 1 / d ? n * t * t : t < 2 / d ? n * (t -= 1.5 / d) * t + .75 : t < 2.5 / d ? n * (t -= 2.25 / d) * t + .9375 : n * (t -= 2.625 / d) * t + .984; } };
  const put = o => o.el.setAttribute('transform', `translate(${o.x} ${o.y}) rotate(${o.r}) scale(${o.f * o.sx} ${o.sy})`);
  function go(o, d, ms, e = 'io') {   // tween one puppet
    if (CALM) { Object.assign(o, d); put(o); return wait(ms); }   // stills, at the same pace
    const a = {}; for (const k in d) a[k] = o[k];
    return new Promise(done => { const t0 = performance.now(); (function f() { const t = Math.min(1, (performance.now() - t0) / ms), v = E[e](t); for (const k in d) o[k] = a[k] + (d[k] - a[k]) * v; put(o); t < 1 ? requestAnimationFrame(f) : done(); })(); });
  }
  const walk = async (os, dx, ms, e = 'lin') => { os.forEach(o => o.el.classList.add('walk')); await Promise.all(os.map(o => go(o, { x: o.x + dx }, ms, e))); os.forEach(o => o.el.classList.remove('walk')); };
  const look = (o, x, y) => o.el.querySelector('.pup').setAttribute('transform', `translate(${x} ${y})`);
  const M = { B: { flat: 'M-8-84h16', oh: 'M-6-84a6 7 0 1 0 12 0a6 7 0 1 0-12 0', grr: 'M-11-80l5-5 5 5 5-5 5 5', smile: 'M-10-87q10 11 20 0' }, S: { flat: 'M-4-35h8', oh: 'M-3-35a3 4 0 1 0 6 0a3 4 0 1 0-6 0', smile: 'M-7-38q7 9 14 0', side: 'M0-35h7' } };
  const face = (n, m, brow = 0) => { P[n].el.querySelector('.mouth').setAttribute('d', M[n][m]); if (n === 'B') { $('#B .bl').setAttribute('transform', `rotate(${brow} -13 -118)`); $('#B .br').setAttribute('transform', `rotate(${-brow} 13 -118)`); } };
  const show = (id, v) => $(id).setAttribute('opacity', v);
  const at = (id, x, y, r = 0) => $(id).setAttribute('transform', `translate(${x} ${y}) rotate(${r})`);
  const fade = (id, a, b, ms) => CALM ? (show(id, b), wait(ms)) : new Promise(d => { const t0 = performance.now(); (function f() { const t = Math.min(1, (performance.now() - t0) / ms); show(id, a + (b - a) * t); t < 1 ? requestAnimationFrame(f) : d(); })(); });
  const squash = async o => { await go(o, { sy: .72, sx: 1.22 }, 80); await go(o, { sy: 1, sx: 1 }, 260, 'back'); };
  const hop = async (o, h = 16) => { const y = o.y; await go(o, { y: y - h }, 110, 'out'); await go(o, { y }, 110, 'in'); };
  const bang = async (x, y) => { at('#bang', x, y); show('#bang', 1); Sound.fx('pop'); await wait(420); show('#bang', 0); };
  const curtain = async (to, ms, e) => { const c = P.K; await go(c, { y: to }, ms, e); };
  const G = 262, UP = 204;
  async function carry(x, ms) {   // pick up, walk, stay holding
    const { B, S, C } = P; B.f = 1; S.f = 1; put(B); put(S); look(B, 3, 0); look(S, 3, 0);
    Sound.fx('run'); await walk([B, S, C], x - C.x, ms);
  }
  async function regroup(x) {   // settle around the cake at x
    const { B, S, C } = P; [B, S].forEach(o => { o.r = 0; o.y = G; o.sx = o.sy = 1; }); face('B', 'flat'); face('S', 'flat'); look(B, 0, 0); look(S, 0, 0); S.x = x - 58; B.x = x + 78; C.x = x; C.r = 0; await go(C, { y: UP }, 160); put(B); put(S);
  }
  async function chase(x) {   // once around the theatre, then back to work
    const { B, S } = P; face('B', 'grr', 24); face('S', 'oh'); S.f = B.f = 1; look(S, -3, 0); look(B, 3, 1); S.el.classList.add('walk'); B.el.classList.add('walk'); Sound.fx('run');
    await Promise.all([go(S, { x: 470 }, 620, 'in'), wait(170).then(() => go(B, { x: 500 }, 700, 'in'))]);
    await wait(260); S.x = -40; B.x = -150; S.y = B.y = G; Sound.fx('run');
    await Promise.all([go(S, { x: x - 58 }, 520, 'out'), go(B, { x: x - 118 }, 700, 'out')]); S.el.classList.remove('walk'); B.el.classList.remove('walk'); await wait(180);
    B.el.classList.add('walk'); await go(B, { x: x + 78 }, 420); B.el.classList.remove('walk'); await regroup(x);
  }
  const gags = [
    async function rope() {
      const { B, S, C } = P; await carry(112, 900); look(S, -4, -3); await bang(S.x, 162); look(B, 4, 0);
      await go(C, { y: G }, 160); S.f = -1; put(S); await go(S, { x: 46 }, 160); face('S', 'smile'); await go(S, { y: G - 34 }, 160, 'out'); Sound.fx('up');
      $('#rope').setAttribute('transform', 'translate(0 26)'); await go(S, { y: G }, 130, 'in'); $('#rope').setAttribute('transform', ''); face('S', 'oh'); look(S, 0, -4); await wait(380);
      Sound.fx('down'); await curtain(0, 520, 'bounce'); Sound.fx('whump'); await wait(620);
      show('#b2', 1); show('#b1', 1); const a = { v: 60 }, mv = (id, x) => $(id).setAttribute('transform', `translate(${x} 0)`); mv('#b1', 190); mv('#b2', 46); Sound.fx('run');
      const t0 = performance.now(), T = CALM ? 1 : 1900; await new Promise(d => (function f() { const t = Math.min(1, (performance.now() - t0) / T), p = q => 200 + 140 * Math.sin(q * 9 - 1.4); mv('#b2', p(t)); mv('#b1', p(Math.max(0, t - .07))); t < 1 ? requestAnimationFrame(f) : d(); })());
      show('#b1', 0); show('#b2', 0); Sound.fx('splat'); await wait(480);
      B.x = 200; S.x = 254; S.y = G - 128; S.r = 180; S.f = 1; B.f = 1; put(S); put(B); face('B', 'grr', 24); face('S', 'smile'); look(B, 5, 0); look(S, 3, 0); $('#B .aR').setAttribute('d', 'M34-66q20-14 20-52');
      await curtain(-300, 620, 'in'); await wait(950); $('#B .aR').setAttribute('d', 'M34-66q14 6 18 22'); Sound.fx('boing'); await go(S, { y: G - 22 }, 200, 'in'); S.r = 0; S.y = G; await squash(S); await wait(250); await regroup(112);
    },
    async function cable() {
      const { B, S, C } = P; await carry(192, 850); look(S, 0, -4); await bang(S.x, 162); await go(C, { y: G }, 160); look(B, 4, 0); face('S', 'smile'); $('#S .aR').setAttribute('d', 'M17-36q6-20 0-38'); await hop(S, 20); Sound.fx('click');
      await fade('#dark', 0, 1, 130); $('#S .aR').setAttribute('d', 'M17-36q10 0 16-6'); at('#eB', B.x, B.y - 106); at('#eS', S.x, S.y - 50); const pb = (x, y) => $('#eB .pup').setAttribute('transform', `translate(${x} ${y})`), ps = (x, y) => $('#eS .pup').setAttribute('transform', `translate(${x} ${y})`), lid = h => $('#lid').setAttribute('d', `M-22-13h44v${h}h-44z`);
      lid(0); pb(0, 0); ps(0, 0); await wait(750); show('#glare', 1); Sound.fx('pop'); await wait(650); pb(-5, 0); await wait(500); pb(-5, 4); await wait(420); lid(10); await wait(520); ps(4, -3); await wait(650); ps(-3, 0);
      const X = { x: S.x, y: S.y - 50, r: 0, f: 1, sx: 1, sy: 1, el: $('#eS') }; await go(X, { x: S.x - 62 }, 1500, 'lin'); await wait(300); ps(3, 0); await wait(350);
      const Y = { x: B.x, y: B.y - 106, r: 0, f: 1, sx: 1, sy: 1, el: $('#eB') }; pb(-3, 3); await go(Y, { x: S.x - 8 }, 170, 'in'); ps(4, -4); await wait(550);
      B.x = S.x + 6; S.x -= 62; B.f = 1; S.f = 1; put(B); put(S); face('B', 'grr', 24); face('S', 'oh'); look(B, -5, 3); look(S, 4, -3); show('#glare', 0); Sound.fx('click'); await fade('#dark', 1, 0, 350); await wait(650); await chase(192);
    },
    async function banana() {
      const { B, S, C } = P; await carry(214, 450); look(S, 4, -1); await bang(S.x, 162); look(B, 4, 0); S.el.classList.add('walk'); face('S', 'smile'); await go(S, { x: 338 }, 700); S.el.classList.remove('walk');
      face('B', 'oh', -14); const wob = (async () => { for (const r of [7, -8, 9, -7, 4, 0]) await go(C, { r }, 190); })(); show('#nana', 0); show('#bite', 1);
      for (let i = 0; i < 3; i++) { Sound.fx('munch'); await go(S, { sy: .93 }, 90); await go(S, { sy: 1 }, 90); await wait(150); } await wob; face('B', 'grr', 22); look(B, 4, 0); await wait(420);
      show('#bite', 0); S.f = -1; put(S); show('#peel', 1); const p = { x: 330, y: 214, r: 0, f: 1, sx: 1, sy: 1, el: $('#peel') }; put(p); Sound.fx('up'); await go(p, { x: 322, y: 180, r: -160 }, 200, 'out'); await go(p, { x: 316, y: G + 2, r: -360 }, 220, 'in'); Sound.fx('click'); S.f = 1; put(S); look(S, 3, -3); await wait(350);
      B.el.classList.add('walk'); await Promise.all([go(B, { x: 314 }, 420, 'lin'), go(C, { x: 236 }, 420, 'lin')]); B.el.classList.remove('walk'); Sound.fx('down'); face('B', 'oh', -18);
      go(p, { x: 430, y: 200, r: 200 }, 500, 'out').then(() => show('#peel', 0)); const up = go(C, { x: 338, y: 58, r: 360 }, 780, 'out'); await go(B, { r: -88, x: 286, y: 190 }, 260, 'out'); await go(B, { y: G - 36 }, 200, 'in'); Sound.fx('whump'); await up; look(S, 0, -5); await wait(480);
      look(S, 0, 0); await wait(260); look(S, 0, -5); C.r = 0; await go(S, { x: 344 }, 160); await go(C, { x: 344, y: G - 80 }, 420, 'in'); Sound.fx('splat'); C.sy = .84; C.sx = 1.08; put(C); await Promise.all([squash(S), (async () => { await go(C, { y: G - 62 }, 80); await go(C, { y: G - 82 }, 240, 'back'); })()]); look(S, 0, 0); face('S', 'smile'); await wait(300); look(B, 0, -5); await wait(900);
      S.f = -1; S.el.classList.add('walk'); await Promise.all([go(S, { x: 214 }, 800, 'lin'), go(C, { x: 214 }, 800, 'lin')]); S.el.classList.remove('walk'); face('B', 'grr', 24); await Promise.all([go(B, { r: 0, y: G, x: 292 }, 380, 'back'), go(C, { y: G }, 200)]); S.x = 156; await regroup(214); show('#nana', 1);
    },
    async function trapdoor() {
      const { B, S, C } = P; await regroup(222); await carry(222, 200); await go(C, { y: G }, 160); look(S, 0, 2); S.f = 1; await wait(200); S.el.classList.add('walk'); C.el.style.opacity = 1; await go(S, { x: 226 }, 380); S.el.classList.remove('walk'); await go(C, { x: 176 }, 120); face('S', 'smile'); look(B, 4, 0);
      await go(S, { r: 16 }, 260); $('#stick').setAttribute('transform', 'rotate(42 243 226)'); Sound.fx('click'); await wait(260); $('#hole').setAttribute('rx', 48); $('#hole').setAttribute('cx', B.x); look(B, 0, 0); await wait(600); look(B, 0, 5); await wait(550); face('B', 'oh', -16); look(B, 0, 0); await wait(650);
      Sound.fx('down'); clip(true); await go(B, { y: G + 170 }, 380, 'in'); await wait(300); Sound.fx('whump'); S.r = 0; put(S); await hop(S, 8); look(S, 4, 3); await go(S, { x: 246 }, 220); await go(S, { r: 22 }, 200); await wait(700);
      B.x = B.x; face('B', 'grr', 26); look(B, -5, 3); Sound.fx('up'); await go(B, { y: G }, 1300, 'lin'); clip(false); $('#hole').setAttribute('rx', 0); await wait(450); S.r = 0; look(S, 4, 0); put(S); await wait(250); look(S, 4, -5); face('S', 'oh'); await wait(600); $('#stick').setAttribute('transform', ''); await chase(222); await carry(200, 250);
    },
    async function arrive() {
      const { B, S, C } = P; await regroup(200); show('#stand', 1); Sound.fx('pop'); await wait(300); look(B, -3, 2); look(S, 3, -2);
      for (let i = 0; i < 3; i++) { await go(C, { r: 2 }, 180); await go(C, { r: -2 }, 180); } await go(C, { y: 224, r: 0 }, 420); Sound.fx('click'); await wait(300);
      for (const f of box.querySelectorAll('.flame')) { f.setAttribute('opacity', 1); Sound.fx('pop'); await wait(240); } face('B', 'smile', -12); face('S', 'smile'); await wait(500);
      face('S', 'oh'); await go(S, { sx: 1.35, sy: 1.12 }, 750); await wait(120); $('#B').parentNode.appendChild($('#B')); $('#B .aL').setAttribute('d', 'M-34-66q-40-10-94 27'); face('B', 'grr', 20); Sound.fx('splat'); await wait(750); await go(S, { sx: 1, sy: 1 }, 500); Sound.fx('puff'); look(S, 3, -2); await wait(300); $('#B .aL').setAttribute('d', 'M-34-66q-14 6-22 14'); face('B', 'smile', -12); face('S', 'smile'); look(B, 0, 0); look(S, 0, 0);
    }
  ];
  function clip(on) { const b = $('#B'); if (on) { if (!$('#clipw')) { const w = document.createElementNS('http://www.w3.org/2000/svg', 'g'); w.id = 'clipw'; w.setAttribute('clip-path', 'url(#floorclip)'); b.replaceWith(w); w.append(b); } } else { const w = $('#clipw'); if (w) w.replaceWith(b); } }
  async function blow() {
    const { S, C, B } = P; Sound.fx('puff'); const fl = box.querySelectorAll('.flame'), sm = box.querySelectorAll('.smoke');
    for (let i = 0; i < 3; i++) { fl[i].setAttribute('opacity', 0); sm[i].setAttribute('opacity', .8); await wait(130); } Sound.cheer(1, 3.5); Venue.cheer(1); Venue.set({ petals: 1, lights: .95 }); hop(B, 14); await hop(S, 20); await hop(S, 20); sm.forEach(s => s.setAttribute('opacity', 0)); await wait(700);
    look(S, 4, 0); await wait(350); S.el.parentNode.appendChild(S.el); await go(S, { x: 166, y: G - 14, r: 62 }, 190, 'in'); Sound.fx('splat'); show('#S .cream', 1); await go(C, { sy: .62, sx: 1.15 }, 90); await wait(650); await go(S, { x: 138, y: G, r: 0 }, 260, 'back'); face('S', 'smile'); look(B, -5, 2); face('B', 'flat', 0); await wait(900); face('B', 'smile', -12); Venue.set({ petals: 0 });
  }
  function reset() {
    box.innerHTML = svg; const mk = (id, x, y) => ({ el: $(id), x, y, r: 0, f: 1, sx: 1, sy: 1 }); P = { B: mk('#B', -40, G), S: mk('#S', -176, G), C: mk('#C', -118, UP), K: mk('#curtain', 0, -300) }; Object.values(P).forEach(put); step = 0;
  }
  return {
    init(node) { box = node; reset(); }, get busy() { return busy; }, get step() { return step; },
    async next() {
      if (busy) return step; busy = true;
      try { if (step > 5) reset(); if (step < 5) await gags[step](); else await blow(); step++; } catch (e) { console.warn('gag', e); step++; }
      busy = false; return step;
    }
  };
})();
