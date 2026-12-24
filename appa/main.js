/* The words live in content.json. Nothing here inserts them as HTML. */
const $ = (s, r = document) => r.querySelector(s), calm = CALM;
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const ICON = {
  appa: '<ellipse cx="24" cy="26" rx="14" ry="5"/><path d="M10 26v11c0 3 6 5 14 5s14-2 14-5V26M14 30l5 11 5-11 5 11 5-11M8 10l13 13M40 10 27 23"/>',
  amma: '<circle cx="12" cy="35" r="8"/><path d="m18 29 21-20M16 25l20-19 4 4M7 30l9 10"/><circle cx="33" cy="22" r="5"/>',
  diyaan: '<path d="M14 16h20c7 0 10 20 6 22-4 1-6-6-9-6H17c-3 0-5 7-9 6-4-2-1-22 6-22z"/><path d="M16 21v7M12.5 24.5h7"/><circle cx="32" cy="22" r="1.5"/><circle cx="35" cy="26" r="1.5"/>',
  sushant: '<path d="M5 38 40 7l3 4L8 42z"/><path d="m18 29 .1.1M23 25l.1.1M28 20l.1.1M33 16l.1.1"/>'
};
const buzz = ms => { try { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ms); } catch (e) {} };
/* keep the phone from going to sleep in the middle of the show */
let lock; async function awake() { try { lock = await navigator.wakeLock?.request('screen'); } catch (e) {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden && lock) awake(); });
let T, done = false, letter = false, bandAll = false;

fetch('appa/content.json').then(r => r.json()).then(t => { T = t; build(); });

function seats(box, list) { for (const [a, b] of list) { const d = el('div'); d.append(el('small', a), el('b', b)); box.append(d); } }
/* put a photo on a screen; if it fails to load, the painted sunburst underneath stays */
function shine(pic, p) {
  const old = pic.querySelectorAll(':scope>img,:scope>.wall'), clear = () => old.forEach(o => { o.classList.remove('on'); if (o.classList.contains('wall')) o.style.opacity = 0; setTimeout(() => o.remove(), 1400); });
  if (!p?.src) return clear();
  const i = new Image(); i.alt = p.alt || ''; i.onload = () => { requestAnimationFrame(() => i.classList.add('on')); clear(); }; i.onerror = () => { i.remove(); clear(); }; i.src = p.src; pic.append(i);
}
function cap(box, b, s, cb, cs) { box.replaceChildren(...[b && el('b', b, cb), s && el('span', s, cs)].filter(Boolean)); }

function build() {
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = e.dataset.t.split('.').reduce((o, k) => o[k], T));
  seats($('#ticket .tk-seats'), T.ticket.seats); seats($('#stub .tk-seats'), T.stub.seats);

  const L = $('.lines'); T.first.lines.forEach((s, i, a) => { const p = el('p', s); if (!i && T.first.place) p.prepend(el('small', T.first.place)); if (i === 3 && T.first.photo) { const im = new Image(); im.src = T.first.photo.src; im.alt = T.first.photo.alt || ''; im.onerror = () => im.remove(); p.append(im); } if (i === a.length - 1) p.append(el('strong', T.first.last)); L.append(p); const s2 = el('i', '', 'stop'); s2.style.top = !i ? '0' : `calc((100% - 100svh) * ${(i + .5) * .78 / a.length + (i === a.length - 1 ? .06 : 0)})`; $('#first').append(s2); });

  for (const p of T.band.players) {
    const b = el('button', '', 'spot'); b.dataset.id = p.id; b.setAttribute('aria-pressed', 'false'); b.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${ICON[p.id]}</svg><i></i>`;
    b.append(el('b', p.name), el('small', p.part)); b.onclick = () => spot(p, b); $('#spots').append(b);
  }
  buildPads(); buildTour(); buildSongs(); buildLetter(); Farce.init($('#farce')); gagLabel();
  addEventListener('scroll', where, { passive: true }); addEventListener('resize', where);
}

/* ---------- 1. ticket ---------- */
(() => {
  const t = $('#ticket'), s = $('.tk-stub'), gate = $('#gate'); let y0 = null, x0 = 0, torn = false;
  function tear() {
    if (torn || !T) return; torn = true; buzz(25); awake(); Sound.wake(); Sound.fx('tear'); s.style.transform = ''; gate.classList.add('torn');
    $('main').hidden = false; document.body.classList.remove('shut'); scrollTo(0, 0); $('#mute').hidden = false; Sound.mode = 'first'; Sound.mix(1.2); Sound.load();
    for (const p of [...T.band.players, T.band.all]) new Image().src = p.src;
    Venue.now.house = 1; Venue.set({ house: 0 }); setTimeout(() => gate.remove(), calm ? 50 : 1800); where();
  }
  t.onpointerdown = e => { y0 = e.clientY; x0 = e.clientX; gate.classList.add('held'); t.setPointerCapture(e.pointerId); };
  t.onpointermove = e => { if (y0 === null || torn) return; const d = Math.hypot(e.clientX - x0, e.clientY - y0); s.style.transform = `translate(${(e.clientX - x0) * .5}px,${Math.max(0, e.clientY - y0) * .7}px) rotate(${Math.min(20, d * .16)}deg)`; };
  t.onpointerup = () => { if (y0 !== null) { y0 = null; tear(); } };
  t.onpointercancel = () => { y0 = null; s.style.transform = ''; gate.classList.remove('held'); };
  gate.onclick = tear; t.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tear(); } };
})();

/* ---------- where are we in the show ---------- */
let place = '';
function where() {
  const vh = innerHeight, f = $('#first').getBoundingClientRect(), p = Math.min(1, Math.max(0, -f.top / (f.height - vh)));
  const L = [...document.querySelectorAll('.lines p')], n = L.length, step = .78 / n, i = Math.min(n - 1, Math.floor(p / step));
  L.forEach((e, k) => { e.classList.toggle('on', k === i && p < .985); e.classList.toggle('turn', k === n - 1 && p > .72); });
  $('.scroll').style.opacity = p > .7 ? 0 : 1;
  let id = 'first'; for (const s of document.querySelectorAll('main section')) if (s.offsetParent !== null && s.getBoundingClientRect().top < vh * .5) id = s.id;
  const z = Math.min(1, Math.max(0, (p - .82) / .17)), atEnd = id === 'stub';
  Venue.set({ z: atEnd ? 0 : z, turn: atEnd ? 0 : (calm ? z > .5 : z > .72) ? 1 : 0, house: atEnd ? 1 : 0, lift: atEnd ? 1 : 0 });
  if (id === 'encore' && $('#encore').getBoundingClientRect().top > vh * .35 && place !== 'encore') id = place || id;
  document.documentElement.classList.toggle('snap', id === 'first' && p < .8);
  if (id !== place) { place = id; enter(id); }
}
function enter(id) {
  if (id === 'solo' && Sound.ctx) PADS.forEach((p, i) => setTimeout(() => Sound.guitar(p[1]), 60 * i));   // tune up before the first tap
  const k = Sound.on.size, scene = {
    first: { lights: .06, dim: 0, spot: 0, beam: 1 }, band: { lights: done && k === 4 ? 1 : .06 + k * .17, dim: 0, spot: 0, beam: .4 + k * .15 },
    solo: { lights: .3, dim: .55, spot: 1, beam: .15 }, interval: { lights: .35, dim: .35, spot: 0, beam: .5 }, tour: { lights: .45, dim: .25, spot: 0, beam: .8 },
    setlist: { lights: .4, dim: .45, spot: 0, beam: .5 }, encore: letter ? { lights: 0, dim: .93, spot: .5, beam: 0 } : { lights: .55, dim: .55, spot: 0, beam: 0 }, stub: { lights: .4, dim: 0, spot: 0, beam: 1 }
  }[id];
  Venue.set({ ...scene, petals: id === 'band' && done && k === 4 ? 1 : 0 });
  Sound.setMode(id === 'encore' ? (letter ? 'letter' : 'call') : id);
  document.body.classList.toggle('reading', id === 'encore' && letter); if (id === 'stub') { $('#stub').classList.add('landed'); Sound.cheer(.5, 3); }
}

/* ---------- 3. band ---------- */
let finT = [];
function spot(p, b) {
  Sound.wake(); Sound.load(); Sound.toggle(p.id); const up = Sound.on.has(p.id), k = Sound.on.size, box = $('#screenA .cap'), pic = $('#screenA .pic'), B = T.band;
  b.classList.toggle('on', up); b.setAttribute('aria-pressed', up); finT.forEach(clearTimeout); $('#band').classList.remove('group', 'full');
  if (up) { shine(pic, p); cap(box, p.intro, Sound.loaded ? '' : B.loading); Sound.cheer(.3 + k * .1, 1.8); Venue.cheer(.6); if (!Sound.loaded) Sound.load().then(() => { const s = $('#screenA .cap span'); if (s?.textContent === B.loading) s.remove(); }); }
  else { const last = B.players.filter(x => Sound.on.has(x.id)).at(-1); shine(pic, last); cap(box, k ? last.intro : B.title, k ? B.out : B.help); }
  if (up && k === 3 && !done) finT.push(setTimeout(() => cap(box, p.intro, B.almost), 2800));
  enter('band'); if (k === 4) finT.push(setTimeout(finale, calm ? 300 : 2200));
}
function finale() {
  const B = T.band, pic = $('#screenA .pic'), wall = el('div', '', 'wall'); done = true;
  B.players.forEach((p, i) => { const d = el('div'), im = new Image(); d.style.animationDelay = i * .28 + 's'; im.src = p.src; im.alt = p.alt; im.className = 'on'; im.onerror = () => im.remove(); d.append(im); wall.append(d); });
  pic.querySelectorAll('img').forEach(i => i.remove()); pic.append(wall); $('#band').classList.add('full');
  const h = el('b', B.tamil, 'ta'); h.lang = 'ta'; $('#screenA .cap').replaceChildren(h, el('span', B.wish, 'wish'));
  Sound.cheer(1, 5); Venue.cheer(1); enter('band'); $('#screenA').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: innerWidth < 800 ? 'start' : 'center' });
  finT.push(setTimeout(() => { $('#band').classList.add('group'); shine(pic, B.all); Sound.cheer(.8, 4); Venue.cheer(1); }, 5200));
  setTimeout(() => { $('.next').hidden = false; $('#rest').hidden = false; }, 7500);
}

/* ---------- 4. solo ---------- */
/* guitar chords in the song's key, D major: the name, then each string's note, low to high */
const PADS = [['D', [50, 57, 62, 66]], ['G', [43, 47, 50, 55, 59, 67]], ['A', [45, 52, 57, 61, 64]], ['Bm', [47, 54, 59, 62, 66]], ['Em', [40, 47, 52, 55, 59, 64]], ['F#m', [42, 49, 54, 57, 61, 66]], ['A7', [45, 52, 55, 61, 64]], ['Dsus4', [50, 57, 62, 67]]];
const COL = ['#f5a623', '#ee8a3c', '#e5694a', '#ecc08f', '#f7ead0', '#a9cfae', '#69b2a6', '#c2c96a'];
let take = [], rec = 0, recT, playT = [], recent = [], lastCheer = 0;
function hit(i, live = true) {
  Sound.wake(); const e = $('#pads').children[i], t = performance.now(); e.classList.add('hit'); setTimeout(() => e.classList.remove('hit'), 130);
  Sound.strum(PADS[i][1]); if (live) buzz(8); if (live && rec) take.push([t - rec, i]);
  recent = recent.filter(x => t - x < 2600); recent.push(t); if (recent.length >= 4 && t - lastCheer > 3800) { lastCheer = t; Sound.cheer(.75, 2.2); Venue.cheer(1); Venue.set({ lights: .8 }); setTimeout(() => place === 'solo' && Venue.set({ lights: .3 }), 2600); }
}
function buildPads() {
  const S = T.solo, say = s => $('#takemsg').textContent = s, R = $('#rec'), P = $('#playtake');
  PADS.forEach((p, i) => { const b = el('button', '', 'pad'), s = el('span', p[0]); b.style.setProperty('--c', COL[i]); b.append(s); b.onpointerdown = () => hit(i); b.onclick = e => { if (e.detail === 0) hit(i); }; $('#pads').append(b); });
  addEventListener('keydown', e => { if (place === 'solo' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && e.key >= '1' && e.key <= '8') hit(e.key - 1); });
  const stop = () => { if (!rec) return; clearTimeout(recT); rec = 0; R.classList.remove('live'); $('span', R).textContent = S.again; P.disabled = !take.length; say(take.length ? S.got : S.silent); };
  R.onclick = () => { if (rec) return stop(); playT.forEach(clearTimeout); take = []; rec = performance.now(); R.classList.add('live'); $('span', R).textContent = S.stop; P.disabled = true; say(S.recording); recT = setTimeout(stop, 45000); };
  P.onclick = () => { playT.forEach(clearTimeout); const t0 = take[0][0]; playT = take.map(([t, i]) => setTimeout(hit, t - t0, i, false)); };
}

/* ---------- 5. interval ---------- */
function gagLabel() { const n = Farce.step, I = T.interval; $('#gag').textContent = n < 5 ? I.buttons[n] : n === 5 ? I.blow : I.done; }
async function gag() { if (Farce.busy) return; Sound.wake(); const b = $('#gag'); b.disabled = true; if (Farce.step < 5) b.textContent = T.interval.busy; await Farce.next(); b.disabled = false; gagLabel(); }
$('#gag').onclick = gag; $('#farce').onclick = gag;

/* ---------- 6. tour ---------- */
function buildTour() {
  const o = $('#dates'), D = T.tour;
  for (const d of D.dates) {
    const li = el('li'), b = el('button', '', 'date'); b.setAttribute('aria-pressed', 'false'); b.append(el('b', d.place + (d.year ? ', ' + d.year : '')), el('span', d.food), el('em', D.stamp));
    if (d.src) { const i = new Image(); i.loading = 'lazy'; i.src = d.src; i.alt = d.alt || ''; i.onerror = () => i.remove(); b.append(i); }
    b.onclick = () => { const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on); if (on) { Sound.wake(); Sound.fx('stamp'); buzz(20); if (o.querySelectorAll('.on').length === D.dates.length) { Sound.cheer(.8, 3); Venue.cheer(1); } } }; li.append(b); o.append(li);
  }
  const li = el('li'), v = el('div', '', 'date last'); v.append(el('b', D.last.place), el('span', D.last.food), el('span', D.last.when)); li.append(v); o.append(li);
}

/* ---------- 7. setlist ---------- */
let song = 0;
function pick(i, quiet) {
  const S = T.setlist.songs, n = S.length; song = (i + n) % n; const s = S[song]; shine($('#screenB .pic'), s); cap($('#screenB .cap'), s.title + (s.year ? ', ' + s.year : ''), s.line);
  document.querySelectorAll('.song').forEach(b => { const on = +b.dataset.i === song; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  if (!quiet && $('#screenB').getBoundingClientRect().top < 0) $('#screenB').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
}
function buildSongs() {
  T.setlist.songs.forEach((s, i) => { const li = el('li'), b = el('button', s.title + (s.year ? ', ' + s.year : ''), 'song'); b.dataset.i = i; b.onclick = () => pick(i); li.append(b); $(s.bonus ? '#bonus' : '#songs').append(li); });
  if (!T.setlist.songs.some(s => s.bonus)) $('.list h3').remove();
  $('#prev').onclick = () => pick(song - 1); $('#nextsong').onclick = () => pick(song + 1); let x = null; const b = $('#screenB');
  b.addEventListener('touchstart', e => x = e.touches[0].clientX, { passive: true }); b.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 45) pick(song + (d < 0 ? 1 : -1)); }, { passive: true });
  addEventListener('keydown', e => { if (place === 'setlist' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); pick(song + (e.key === 'ArrowRight' ? 1 : -1)); } });
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { pick(0, true); o.disconnect(); } }, { rootMargin: '600px' }).observe(b);
}

/* ---------- 8. encore ---------- */
function buildLetter() {
  const a = $('.letter'), f = $('.letterwrap figure'), P = T.encore.photo; T.encore.letter.forEach(s => a.append(el('p', s))); a.append(el('p', T.encore.sign, 'sig'));
  const i = new Image(); i.loading = 'lazy'; i.alt = P.alt; i.onerror = () => f.remove(); i.src = P.src; f.append(i);
  $('#onemore').onclick = () => { Sound.wake(); letter = true; $('.call').hidden = true; $('.letterwrap').hidden = false; $('#stub').hidden = false; Sound.start(); place = 'encore'; enter('encore'); $('#encore').scrollIntoView(); a.focus({ preventScroll: true }); };
}

/* ---------- 9. stub ---------- */
function drawTicket() {
  const S = T.stub, W = 1080, H = 1350, c = el('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#0b2f38'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#f7ead0'; g.beginPath(); g.roundRect(90, 90, W - 180, H - 180, 26); g.fill(); g.save(); g.clip(); g.fillStyle = '#cb2f22'; g.fillRect(90, 90, W - 180, 46); g.restore(); g.textAlign = 'center';
  const t = (s, y, px, w, col = '#1d2322', st = 'normal', x = W / 2, max = W - 260) => { g.fillStyle = col; do { g.font = `${st === 'normal' ? '' : st + ' '}${w} ${px}px Anek, sans-serif`; px -= 4; } while (g.measureText(s).width > max && px > 20); g.fillText(s, x, y); };
  t(S.date, 260, 58, 600, '#cb2f22'); const [a, ...b] = S.title.split(' '); t(a, 460, 210, 800, '#1d2322', 'condensed'); t(b.join(' '), 650, 210, 800, '#1d2322', 'condensed');
  g.strokeStyle = '#1d2322'; g.lineWidth = 5; g.strokeRect(150, 740, W - 300, 230); g.beginPath(); g.moveTo(W / 2, 740); g.lineTo(W / 2, 970); g.stroke();
  S.seats.forEach(([p, q], i) => { const x = i ? 735 : 345; t(p, 815, 46, 400, '#1d2322', 'normal', x, 340); t(q, 915, 84, 800, '#1d2322', 'normal', x, 340); }); t(S.just, 1100, 76, 700);
  g.fillStyle = '#1d2322'; for (let x = 340, i = 0; x < 740; i++) { const w = [4, 10, 6, 14][i % 4]; g.fillRect(x, 1150, w, 60); x += w + 7; } return c.toDataURL('image/png');
}
$('#save').onclick = async () => { await document.fonts.ready; const u = drawTicket(), d = $('#saver'); $('img', d).src = u; $('img', d).alt = `${T.stub.title}. ${T.stub.date}`; $('a', d).href = u; d.showModal(); };
$('#saver .ghost').onclick = () => $('#saver').close();
$('#again').onclick = () => { try { history.scrollRestoration = 'manual'; } catch (e) {} location.reload(); };
try { history.scrollRestoration = 'manual'; } catch (e) {}
$('#mute').onclick = () => { Sound.wake(); Sound.muted = !Sound.muted; $('#mute').setAttribute('aria-pressed', Sound.muted); Sound.mix(); };
