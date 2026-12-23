// The lesson engine: shows one question at a time, gives hints, praises effort, and brings missed questions back.
import { art, face, pic, el, icon, text, MITTU, C, shape, coin, tens } from './art.js';
import { say, hush, sfx, warm, wake } from './audio.js';
import { reward, burst } from './fx.js';
import { PRAISE, RETRY, SHOW } from './phrases.js';
import { words } from './util.js';
import { mark } from './store.js';
import { GAMES } from './games.js';
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const rnd = (a) => a[Math.floor(Math.random() * a.length)];
export const voice = (o) => (o.sayT ? [o.sayT] : o.say ? [['en', cap(o.say)]] : []);
// Scales content to fill its box, so one design fits every phone and tablet.
export function fit(box, max = 2.2) { const n = box.firstElementChild; if (!n || !n.classList.contains('fit')) return; n.style.transform = 'none'; const w = n.offsetWidth, h = n.offsetHeight; if (!w || !h) return; const z = Math.min(max, (box.clientWidth - 6) / w, (box.clientHeight - 6) / h); n.style.transform = `translate(-50%,-50%) scale(${z})`; }
const btn = (cls, html, fn, label) => { const b = el('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', (e) => { wake(); fn(e, b); }); return b; };
export { btn };

export function play(root, { items, tone, lang, onExit, onDone }) {
  const S = { queue: items.slice(), total: items.length, n: 0, first: 0, graded: 0, streak: 0, dead: false };
  root.innerHTML = ''; root.className = `screen play tone-${tone}`;
  const bar = el('div', 'bar'), beads = el('div', 'beads'), bubble = el('div', 'bubble'), mit = btn('mit', MITTU, () => ask(), 'Hear it again'), stage = el('div', 'stage'), artBox = el('div', 'box artbox'), ansBox = el('div', 'box ansbox');
  const prog = el('i'); beads.append(prog); beads.setAttribute('role', 'progressbar');
  bar.append(btn('round', icon('back'), () => { stop(); onExit(); }, 'Go back'), beads);
  const ear = btn('ear', icon('ear'), () => ask(), 'Hear it again'), txt = el('span'); bubble.append(txt, ear);
  const top = el('div', 'top'); top.append(mit, bubble); stage.append(artBox, ansBox); root.append(bar, top, stage);
  let it, ui, busy = false; const refit = () => { fit(artBox); fit(ansBox); if (ui && ui.resize) ui.resize(); };
  addEventListener('resize', refit); const ro = window.ResizeObserver ? new ResizeObserver(refit) : null; if (ro) ro.observe(stage);
  const stop = () => { S.dead = true; hush(); removeEventListener('resize', refit); if (ro) ro.disconnect(); if (ui && ui.end) ui.end(); };
  const putArt = (h) => { artBox.innerHTML = ''; const n = el('div', 'fit'); if (typeof h === 'string') n.innerHTML = h; else n.append(h); artBox.append(n); const has = !!(typeof h === 'string' ? h : 1); stage.classList.toggle('noart', !has); return n; };
  const putAns = (n) => { ansBox.innerHTML = ''; const w = el('div', 'fit'); w.append(n); ansBox.append(w); };
  async function ask() {
    if (!it || busy) return; const me = it; const ok = await say(it.say);
    if (ok && me === it && it.readopts && ui.opts) { for (let i = 0; i < ui.opts.length; i++) { const v = voice(it.opts[i]); if (!v.length) continue; ui.opts.forEach((b, k) => b.classList.toggle('lit', k === i)); const go = await say(v); ui.opts.forEach((b) => b.classList.remove('lit')); if (!go || me !== it) return; } }
  }
  const slot = (v) => { artBox.querySelectorAll('[data-slot]').forEach((s) => { s.textContent = s.dataset.fill || v; s.classList.add('filled'); }); fit(artBox); };
  async function right(node, value) {
    if (busy) return; busy = true; hush(); const first = !it.wrongs, k = it; stage.classList.add('done');
    if (!it.again && it.t !== 'card' && it.t !== 'tale') { S.graded++; if (first) S.first++; if (it.g) mark(it, first); }
    S.streak = first ? S.streak + 1 : 0; if (value !== undefined) slot(value); if (node) node.classList.add('yes');
    const r = (node || ansBox).getBoundingClientRect(); if (it.t !== 'card') { sfx.right(S.streak % 5); reward(first ? S.streak : 0, r.left + r.width / 2, r.top + r.height / 2); mit.classList.add('happy'); }
    const L = it.lang || 'en', praise = it.t !== 'card' && (S.streak % 4 === 3 || (!first && Math.random() < 0.5)); const lines = [...(it.after || (it.t === 'pick' && it.t !== 'card' ? voice(it.opts[it.a]) : [])), ...(praise ? [[L, rnd(PRAISE[L])]] : [])];
    if (it.t !== 'card') { await new Promise((q) => setTimeout(q, 380)); if (S.dead) return; await say(lines); await new Promise((q) => setTimeout(q, lines.length ? 260 : 620)); }
    if (S.dead || k !== it) return; S.n++; next();
  }
  function wrong(node, show) {
    if (busy) return; it.wrongs = (it.wrongs || 0) + 1; S.streak = 0; sfx.oops(); if (node) { node.classList.remove('no'); void node.offsetWidth; node.classList.add('no'); }
    if (it.wrongs === 1 && !it.again) { S.queue.push({ ...it, again: 1, wrongs: 0 }); S.total++; }
    const L = it.lang || 'en', me = it; if (it.wrongs >= 2) { if (show) show(); say([[L, SHOW[L]]]); } else say([[L, rnd(RETRY[L])]]).then((ok) => { if (ok && me === it && !busy) ask(); });
  }
  function next() {
    if (S.dead) return; if (ui && ui.end) ui.end(); prog.style.width = `${(S.n / S.total) * 100}%`; beads.setAttribute('aria-valuenow', Math.round((S.n / S.total) * 100));
    it = S.queue.shift(); if (!it) { stop(); return onDone({ rate: S.graded ? S.first / S.graded : 1 }); }
    if (it.again) it = { ...it, wrongs: 0 }; busy = false; stage.className = `stage t-${it.t}`; mit.classList.remove('happy');
    const L = it.lang || 'en'; txt.textContent = it.q || ''; txt.lang = L; bubble.classList.toggle('empty', !it.q);
    putArt(it.long ? `<div class="longq"><div class="mini">${art(it.art)}</div><p class="${[...it.long].length > 34 ? 'sm' : ''}" lang="${it.longlang || 'en'}">${text(it.long, it.fill)}</p></div>` : it.ear && !it.art ? `<div class="listen">${icon('ear')}</div>` : it.lead ? `<div class="lead">👉</div>` : art(it.art));
    if (it.lead) artBox.firstElementChild.innerHTML = ''; if (it.lead) stage.classList.add('noart');
    const big = artBox.querySelector('.listen'); if (big) big.addEventListener('click', ask);
    ui = {}; (T[it.t] || GAMES[it.t])(it, { putArt, putAns, right, wrong, ui, slot, stage, artBox, ansBox, ask, busy: () => busy, dead: () => S.dead }); refit();
    ask(); const nx = S.queue[0]; if (nx) setTimeout(() => { if (!S.dead) { warm(nx.say); warm(nx.after); } }, 700); warm(it.after);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
  next(); return { stop, state: S, peek: () => it, refit, auto: () => ui.auto && ui.auto() };
}

const T = {
  pick(it, p) {
    const long = Math.max(...it.opts.map((o) => (o.s ? [...o.s].length : 0))), n = it.opts.length, anyPic = it.opts.some((o) => o.e || o.art);
    const g = el('div', `opts n${n} ${it.stack || (!anyPic && long > 9) ? 'stackd' : ''} ${it.row ? 'row' : ''} ${anyPic ? 'pics' : ''}`);
    p.ui.opts = it.opts.map((o, i) => { const b = btn(`opt c${i}`, face(o), () => { if (p.busy() || b.disabled) return; if (i === it.a) p.right(b, o.s !== undefined ? o.s : undefined); else { b.disabled = true; p.wrong(b, () => p.ui.opts[it.a].classList.add('hint')); } }); if (!o.s) b.setAttribute('aria-label', `Choice ${i + 1}`); g.append(b); return b; });
    if (it.row) { const w = el('div', 'line'); w.append(el('span', 'start', icon('next')), g); p.putAns(w); } else p.putAns(g);
  },
  card(it, p) {
    const line = it.line2 ? `<p class="l2 ${it.hi ? 'read' : ''}">${it.hi ? it.line2.replace(new RegExp(`\\b${it.hi}\\b`, 'i'), (m) => `<mark>${m}</mark>`) : it.line2}</p>` : '';
    p.stage.classList.add('noart'); const L = it.lang || 'en', bl = [...(it.big || '')].length;
    const c = el('div', 'card', `${it.art ? `<div class="cart">${art(it.art)}</div>` : ''}<div class="ct">${it.big ? `<b class="big ${it.font || ''} ${bl > 12 ? 'xl' : bl > 6 ? 'lg' : bl > 3 ? 'md' : ''}" lang="${L}">${it.big}</b>` : ''}${it.line ? `<p class="sentence" lang="${L}">${it.line}</p>` : ''}${it.sub ? `<span class="sub" lang="${it.sublang || L}">${it.sub}</span>` : ''}${it.gloss ? `<span class="gloss">${it.gloss}</span>` : ''}${line}</div>`);
    c.addEventListener('click', () => { sfx.tap(); p.ask(); c.classList.remove('jig'); void c.offsetWidth; c.classList.add('jig'); });
    const w = el('div', 'cardw'); w.append(c, btn('go', icon('next'), () => p.right(), 'Next')); p.putAns(w);
  },
  count(it, p) {
    let k = 0; const per = it.n <= 4 ? 2 : it.n <= 9 ? 3 : it.n <= 12 ? 4 : 5, w = el('div', 'tapcount'); w.style.setProperty('--per', per);
    for (let i = 0; i < it.n; i++) { const b = btn('ct1', pic(it.e), () => { if (b.classList.contains('on')) return; k++; b.classList.add('on'); b.append(el('em', '', String(k))); say([['en', cap(words(k)) + '.']]); sfx.pop(); if (k === it.n) setTimeout(opts, 700); }, `Count ${i + 1}`); w.append(b); }
    p.putArt(w); const hold = el('div', 'opts n3 waiting'); it.opts.forEach(() => hold.append(el('span', 'opt ghost', '<span class="lab l1">?</span>'))); p.putAns(hold);
    const opts = () => { if (p.busy() || p.dead()) return; T.pick({ ...it, a: it.opts.findIndex((o) => +o.s === it.n) }, p); fit(p.ansBox); };
  },
  type(it, p) {
    let v = ''; const s = () => p.artBox.querySelector('[data-slot]'); const show = () => { const n = s(); if (n) { n.textContent = v || '?'; n.classList.toggle('typing', !!v); } };
    const g = el('div', 'pad'); const ok = btn('key ok', icon('ok'), () => { if (!v || p.busy()) return; if (+v === it.ans) p.right(ok, it.ans); else { v = ''; p.wrong(s(), () => { const n = s(); if (n) n.textContent = it.ans; g.querySelectorAll('.key').forEach((b) => b.classList.toggle('hint', String(it.ans).includes(b.dataset.k))); }); setTimeout(() => { if (it.wrongs < 2) show(); }, 500); } }, 'Check');
    [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach((n) => { const b = btn('key', String(n), () => add(n)); b.dataset.k = n; g.append(b); }); const add = (n) => { if (p.busy() || v.length >= 3) return; v = v === '0' ? String(n) : v + n; sfx.tap(); show(); };
    const z = btn('key', '0', () => add(0)); z.dataset.k = 0; g.append(btn('key del', icon('undo'), () => { v = v.slice(0, -1); sfx.tap(); show(); }, 'Rub out'), z, ok); p.putAns(g);
  },
  order(it, p) {
    const w = el('div', `order ${it.wide ? 'wide' : ''} ${it.rows ? 'rows' : ''}`), sl = el('div', 'slots'), tl = el('div', 'tiles'); const put = Array(it.ans.length).fill(null), key = (t) => t.s ?? t.e;
    const slots = it.ans.map((_, i) => { const b = btn('sl', '', () => { if (put[i] === null || p.busy()) return; tiles[put[i]].classList.remove('used'); put[i] = null; sfx.tap(); draw(); }, `Place ${i + 1}`); sl.append(b); return b; });
    const tiles = it.tiles.map((t, i) => { const b = btn('tile', face(t), () => { if (p.busy() || b.classList.contains('used')) return; const at = put.indexOf(null); if (at < 0) return; put[at] = i; b.classList.add('used'); sfx.snap(); if (t.sayT || t.say) say(voice(t)); draw(); if (!put.includes(null)) setTimeout(check, 260); }); tl.append(b); return b; });
    const draw = () => slots.forEach((s, i) => { s.innerHTML = put[i] === null ? '' : face(it.tiles[put[i]]); s.classList.toggle('full', put[i] !== null); });
    const check = () => { if (p.busy() || put.includes(null)) return; const bad = put.findIndex((t, i) => key(it.tiles[t]) !== it.ans[i]); if (bad < 0) return p.right(sl); for (let i = bad; i < put.length; i++) { tiles[put[i]].classList.remove('used'); put[i] = null; } draw(); p.wrong(sl, () => { const n = tiles.findIndex((b, i) => !b.classList.contains('used') && key(it.tiles[i]) === it.ans[bad]); if (n >= 0) { tiles.forEach((b) => b.classList.remove('hint')); tiles[n].classList.add('hint'); } }); };
    tl.addEventListener('click', () => tiles.forEach((b) => b.classList.contains('used') && b.classList.remove('hint'))); w.append(sl, tl); p.putAns(w);
  },
  match(it, p) {
    p.stage.classList.add('noart'); const w = el('div', 'match'), A = el('div'), B = el('div'), order = it.pairs.map((_, i) => i); for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } if (order.every((v, i) => v === i)) order.push(order.shift());
    let sel = null, left = it.pairs.length, miss = 0; const mk = (o, i, side) => { const b = btn(`mt ${o.e ? 'hasp' : ''}`, face(o), () => { if (b.classList.contains('ok') || p.busy()) return; sfx.tap(); const v = voice(o); if (v.length) say(v); if (!sel || sel.side === side) { if (sel) sel.b.classList.remove('sel'); sel = { b, i, side }; b.classList.add('sel'); return; } if (sel.i === i) { const c = `ok k${it.pairs.length - left}`; [b, sel.b].forEach((x) => { x.classList.remove('sel', 'hint'); x.className += ' ' + c; }); sel = null; sfx.right(it.pairs.length - left); const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 10, 5); if (!--left) { it.wrongs = miss > 1 ? miss : 0; p.right(); } } else { miss++; sfx.oops(); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); if (miss > 1) { const want = sel.i, tgt = (side === 1 ? bs : as)[want]; tgt.classList.add('hint'); } } }, o.s ? undefined : `Picture ${i + 1}`); return b; };
    const as = [], bs = []; it.pairs.forEach(([a], i) => { as[i] = mk(a, i, 0); A.append(as[i]); }); order.forEach((i) => { bs[i] = mk(it.pairs[i][1], i, 1); B.append(bs[i]); }); w.append(A, B); p.putAns(w);
  },
  sort(it, p) {
    let i = 0, miss = 0; const hold = el('div', 'sorting'), bins = el('div', 'bins'); const now = () => { hold.innerHTML = `<div class="tosort">${face(it.items[i])}</div>`; fit(p.artBox); };
    const bs = it.bins.map((b, k) => { const n = btn(`bin b${k}`, `<b>${face(b)}</b><div class="in"></div>`, () => { if (p.busy() || i >= it.items.length) return; const x = it.items[i]; if (x.bin === k) { sfx.right(i % 5); n.querySelector('.in').insertAdjacentHTML('beforeend', `<span>${x.e ? pic(x.e) : `<em>${x.s}</em>`}</span>`); bs.forEach((q) => q.classList.remove('hint')); const v = voice(x); i++; const r = n.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 20, 8, 5); if (i === it.items.length) { it.wrongs = miss > 1 ? miss : 0; hold.innerHTML = ''; p.right(n); } else { now(); if (v.length) say(v); } } else { miss++; sfx.oops(); n.classList.remove('no'); void n.offsetWidth; n.classList.add('no'); bs[x.bin].classList.add('hint'); } }); bins.append(n); return n; });
    p.putArt(hold); now(); p.putAns(bins);
  },
  trace(it, p) {
    p.stage.classList.add('noart'); const N = 420, w = el('div', 'trace'), cv = el('canvas'), gx = cv.getContext('2d'), m = document.createElement('canvas'); cv.width = cv.height = m.width = m.height = N; const mx = m.getContext('2d', { willReadFrequently: true });
    const F = it.lang === 'te' ? '"Baloo Tammudu 2"' : it.lang === 'hi' ? '"Baloo 2"' : 'Andika'; let ink = [], seen, mask, total, out, hue = 0, last = null, fails = 0; const R = 21;
    const setup = () => { let z = 330; mx.textAlign = 'center'; mx.textBaseline = 'alphabetic'; const f = () => { mx.font = `400 ${z}px ${F}, "Baloo 2", "Baloo Tammudu 2", sans-serif`; return mx.measureText(it.s); }; let q = f(); const k = Math.min(1, 340 / (q.actualBoundingBoxLeft + q.actualBoundingBoxRight), 330 / (q.actualBoundingBoxAscent + q.actualBoundingBoxDescent)); z *= k; q = f(); const x = N / 2 + (q.actualBoundingBoxLeft - q.actualBoundingBoxRight) / 2, y = N / 2 + (q.actualBoundingBoxAscent - q.actualBoundingBoxDescent) / 2; mx.clearRect(0, 0, N, N); mx.fillStyle = '#000'; mx.fillText(it.s, x, y); const d = mx.getImageData(0, 0, N, N).data; mask = new Uint8Array((N / 4) * (N / 4)); total = 0; for (let j = 0; j < N / 4; j++) for (let i = 0; i < N / 4; i++) if (d[((j * 4 + 2) * N + i * 4 + 2) * 4 + 3] > 100) { mask[j * (N / 4) + i] = 1; total++; } clear(); };
    const clear = () => { ink = []; seen = new Uint8Array(mask.length); out = 0; last = null; paint(); };
    const paint = () => { gx.clearRect(0, 0, N, N); gx.globalAlpha = 0.2; gx.drawImage(m, 0, 0); gx.globalAlpha = 1; gx.lineCap = 'round'; gx.lineWidth = 30; ink.forEach(([x1, y1, x2, y2, h]) => { gx.strokeStyle = `hsl(${h} 85% 50%)`; gx.beginPath(); gx.moveTo(x1, y1); gx.lineTo(x2, y2); gx.stroke(); }); };
    const dab = (x, y) => { const s = N / 4; let near = 0; for (let j = Math.max(0, ((y - R) / 4) | 0); j <= Math.min(s - 1, (y + R) / 4); j++) for (let i = Math.max(0, ((x - R) / 4) | 0); i <= Math.min(s - 1, (x + R) / 4); i++) if ((i * 4 - x) ** 2 + (j * 4 - y) ** 2 <= R * R && mask[j * s + i]) { near = 1; seen[j * s + i] = 1; } if (!near) out++; return near; };
    const at = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * N, ((e.clientY - r.top) / r.height) * N]; }; let dabs = 0;
    const move = (x, y) => { if (!last) last = [x, y]; const d = Math.hypot(x - last[0], y - last[1]), n = Math.max(1, Math.ceil(d / 8)); for (let i = 1; i <= n; i++) { dab(last[0] + ((x - last[0]) * i) / n, last[1] + ((y - last[1]) * i) / n); dabs++; } hue += d * 0.6; const g = [last[0], last[1], x, y, hue % 360]; ink.push(g); gx.lineCap = 'round'; gx.lineWidth = 30; gx.strokeStyle = `hsl(${g[4]} 85% 50%)`; gx.beginPath(); gx.moveTo(g[0], g[1]); gx.lineTo(x + 0.1, y); gx.stroke(); last = [x, y]; };
    const judge = () => { last = null; let s = 0; for (let i = 0; i < seen.length; i++) if (seen[i]) s++; const cov = s / total; if (cov > 0.86) { if (out / dabs > 0.45 && fails < 2) { fails++; dabs = 0; clear(); p.wrong(cv); } else p.right(cv); } };
    cv.addEventListener('pointerdown', (e) => { if (p.busy()) return; wake(); e.preventDefault(); cv.setPointerCapture(e.pointerId); last = null; move(...at(e)); }); cv.addEventListener('pointermove', (e) => { if (last && !p.busy()) move(...at(e)); }); ['pointerup', 'pointercancel'].forEach((n) => cv.addEventListener(n, () => { if (last && !p.busy()) judge(); }));
    const side = el('div', 'tside'); if (it.e) side.append(el('div', '', pic(it.e))); side.append(btn('round', icon('again'), () => { dabs = 0; clear(); }, 'Start again')); w.append(cv, side); p.putAns(w);
    p.ui.auto = () => { for (let j = 0; j < N / 4; j += 2) for (let i = 0; i < N / 4; i += 2) if (mask[j * (N / 4) + i]) { dab(i * 4, j * 4); dabs++; } judge(); };
    setup(); if (document.fonts && document.fonts.load) document.fonts.load(`400 100px ${F}`, it.s).then(() => { if (!ink.length) setup(); }).catch(() => {});
  },
  jump(it, p) {
    p.stage.classList.add('noart'); const cols = it.max <= 5 ? 3 : it.max <= 10 ? 4 : 6, w = el('div', 'pond'); w.style.setProperty('--c', cols); const frog = el('span', 'frog', pic('🐸'));
    const pads = Array.from({ length: it.max + 1 }, (_, n) => { const b = btn('lily', `<b>${n}</b>`, async () => { if (p.busy() || p.ui.hopping) return; if (n !== it.ans) return p.wrong(b, () => pads[it.ans].classList.add('hint')); p.ui.hopping = 1; const d = it.op === '+' ? 1 : -1; for (let k = 1; k <= it.by; k++) { pads[it.from + k * d].append(frog); sfx.hop(); await new Promise((r) => setTimeout(r, 330)); if (p.dead()) return; } p.right(b); }); w.append(b); return b; }); pads[it.from].append(frog); pads[it.from].classList.add('from');
    const o = el('div', 'pondw'); o.append(el('div', 'eq', `<span>${it.from}</span><span>${it.op === '+' ? '+' : '−'}</span><span>${it.by}</span><span>=</span><span class="slot">?</span>`), w); p.putAns(o);
  },
  build(it, p) {
    let t = 0, o = 0; const show = el('div', 'built'); const draw = () => { show.innerHTML = `${tens(t, o)}<b>${t * 10 + o}</b>`; fit(p.artBox); }; p.putArt(show); draw(); const g = el('div', 'makers'); const add = (dt, d1) => { if (p.busy()) return; t = Math.max(0, Math.min(9, t + dt)); o = Math.max(0, Math.min(9, o + d1)); sfx.snap(); draw(); };
    const ok = btn('go wide', icon('ok'), () => { if (t * 10 + o === it.n) p.right(ok); else p.wrong(show, () => { plus[t < Math.floor(it.n / 10) ? 0 : 1].classList.add('hint'); }); }, 'Check'); const plus = [btn('mk', `<span>+10</span>`, () => add(1, 0)), btn('mk g', `<span>+1</span>`, () => add(0, 1))]; g.append(...plus, btn('mk s', '<span>−10</span>', () => add(-1, 0)), btn('mk g s', '<span>−1</span>', () => add(0, -1)), ok); p.putAns(g); p.ui.auto = () => { t = Math.floor(it.n / 10); o = it.n % 10; draw(); ok.click(); };
  },
  pay(it, p) {
    const got = []; const show = el('div', 'shop'); const sum = () => got.reduce((a, b) => a + b, 0); const draw = () => { show.innerHTML = `<div class="want">${pic(it.e)}<b>₹${it.n}</b></div><div class="tray">${got.map((v, i) => `<button type="button" data-i="${i}" aria-label="Take back ${v}">${coin(v)}</button>`).join('') || '<i></i>'}</div><b class="tot">₹${sum()}</b>`; show.querySelectorAll('[data-i]').forEach((b) => b.addEventListener('click', () => { if (p.busy()) return; got.splice(+b.dataset.i, 1); sfx.tap(); draw(); })); fit(p.artBox); }; p.putArt(show); draw();
    const g = el('div', 'purse'); const cs = [1, 2, 5, 10].map((v) => btn('coinb', coin(v), (e, b) => { if (p.busy()) return; if (sum() + v > it.n) { sfx.oops(); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); return; } got.push(v); sfx.snap(); draw(); if (sum() === it.n) p.right(); }, `${v} rupees`)); g.append(...cs); p.putAns(g);
  },
  setclock(it, p) {
    let h = it.h === 12 ? 6 : 12, m = 0; const c = el('div', 'bigclock'); const draw = () => { c.innerHTML = art({ k: 'clock', h, m }); fit(p.artBox); }; p.putArt(c); draw(); const g = el('div', 'makers clockm');
    const mv = (d) => { if (p.busy()) return; h = ((h - 1 + d + 12) % 12) + 1; sfx.tap(); draw(); }; const ok = btn('go wide', icon('ok'), () => { if (h === it.h && m === it.m) p.right(ok); else p.wrong(c, () => { (m !== it.m && half ? half : fwd).classList.add('hint'); }); }, 'Check'); const fwd = btn('mk', icon('next'), () => mv(1), 'Next hour'); const half = it.half ? btn('mk g', '<span>½</span>', () => { if (p.busy()) return; m = m ? 0 : 30; sfx.tap(); draw(); }, 'Half past') : null; g.append(btn('mk', icon('back'), () => mv(-1), 'Hour before'), ...(half ? [half] : []), fwd, ok); p.putAns(g); p.ui.auto = () => { h = it.h; m = it.m; draw(); ok.click(); };
  },
  tale(it, p) {
    p.stage.classList.add('noart'); let i = -1; const w = el('div', 'tale'), pg = el('div', 'page'), nav = el('div', 'tnav'); const show = () => { pg.innerHTML = `<div class="tp">${pic(it.e)}</div>${i < 0 ? `<h2 lang="${it.lang}">${it.title}</h2>` : `<p lang="${it.lang}">${it.lines[i].split(' ').map((x) => `<span>${x}</span>`).join(' ')}</p>`}`; if (i >= 0) read(); fit(p.ansBox); dots.textContent = i < 0 ? '' : `${i + 1} / ${it.lines.length}`; };
    const read = () => { const sp = [...pg.querySelectorAll('p span')], per = 420, me = i; sp.forEach((s, k) => setTimeout(() => { if (me === i) { sp.forEach((q) => q.classList.remove('lit')); s.classList.add('lit'); } }, k * per)); setTimeout(() => { if (me === i) sp.forEach((q) => q.classList.remove('lit')); }, sp.length * per); say([[it.lang, it.lines[i]]]); };
    const dots = el('span', 'pageno'); pg.addEventListener('click', () => { if (i >= 0) read(); }); nav.append(btn('round', icon('back'), () => { if (i >= 0) { i--; show(); } }, 'Page before'), dots, btn('go', icon('next'), () => { if (p.busy()) return; if (i === it.lines.length - 1) return p.right(); i++; sfx.tap(); show(); }, 'Next page')); w.append(pg, nav); p.putAns(w); show();
  },
  memory(it, p) {
    p.stage.classList.add('noart'); const cards = it.pairs.flatMap(([a, b], i) => [{ o: a, i }, { o: b, i }]); for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
    const n = cards.length, tall = innerHeight > innerWidth, cols = n <= 6 ? (tall ? 2 : 3) : n <= 8 ? (tall ? 2 : 4) : n <= 12 ? (tall ? 3 : 4) : 4; const w = el('div', 'memory'); w.style.setProperty('--c', n === 10 ? (tall ? 3 : 5) : cols); let open = [], left = it.pairs.length, lock = false;
    cards.forEach((c) => { const b = btn('mem', `<span class="bk">${shape('star', C.yellow)}</span><span class="ft">${face(c.o)}</span>`, () => { if (lock || b.classList.contains('up') || p.busy()) return; b.classList.add('up'); sfx.tap(); const v = voice(c.o); if (v.length) say(v); open.push({ b, c }); if (open.length < 2) return; const [x, y] = open; open = []; if (x.c.i === y.c.i) { setTimeout(() => { sfx.right(it.pairs.length - left); [x, y].forEach((q) => { q.b.classList.add('ok'); const r = q.b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 9, 5); }); if (!--left) p.right(); }, 420); } else { lock = true; setTimeout(() => { x.b.classList.remove('up'); y.b.classList.remove('up'); lock = false; }, 1150); } }, 'Card'); b.dataset.i = c.i; w.append(b); }); p.putAns(w);
  },
};
export const TYPES = T;
