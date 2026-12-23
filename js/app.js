import { WORLDS, LEVELS, TOTAL } from './curriculum.js';
import { makeLevel } from './gen.js';
import * as DB from './store.js';
import { el, icon, tower, toy, pic, MITTU, C } from './art.js';
import { play, btn, fit } from './play.js';
import { say, hush, sfx, wake } from './audio.js';
import { party, burst } from './fx.js';
const root = document.getElementById('app'); let game = null, back = null, sess = 0, seenHello = false;
const TONE = { red: C.red, blue: C.blue, orange: C.orange, green: C.green, purple: C.purple, yellow: C.yellow };
const TOP = { m: '🐘', e: '🐢', h: '🐯', t: '🦚', g: '🐒', f: '🎈' };
const en = (...t) => t.map((x) => ['en', x]);
const leave = () => { hush(); if (game) { game.stop(); game = null; } };
function screen(cls, onBack) { leave(); root.innerHTML = ''; root.className = `screen ${cls}`; back = onBack; root.scrollTop = 0; return root; }
const head = (title, sub, onBack, lang) => { const h = el('header', 'head'); h.append(btn('round', icon('back'), () => { sfx.tap(); onBack(); }, 'Go back')); const t = el('div', 'ht', `<h1 lang="${lang || 'en'}">${title}</h1>${sub ? `<p>${sub}</p>` : ''}`); h.append(t); return h; };
const allIn = (w) => w.units.flatMap((u) => u.levels);
const starRow = (n) => `<span class="stars">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}">${icon('star')}</i>`).join('')}</span>`;

// ── who is playing ──
function who() {
  const s = screen('who', null), k = DB.kids(); const box = el('div', 'whobox', `<div class="hero">${MITTU}<h1>KKMCS-kids</h1></div>`); const row = el('div', 'faces');
  k.forEach((x) => { const b = btn('face', '', () => { DB.choose(x.id); sfx.right(1); home(); }); b.innerHTML = `${toy(x.av, C.red)}<b></b>`; b.querySelector('b').textContent = x.name; row.append(b); });
  if (k.length < 8) row.append(btn('face new', `<span class="add">${icon('plus')}</span><b>New player</b>`, () => { sfx.tap(); create(); })); box.append(row); s.append(box);
}
function create() {
  const s = screen('create', DB.kids().length ? who : null); let av = '🐘', cls = 'UKG'; const f = el('div', 'form'); const inp = el('input'); inp.type = 'text'; inp.maxLength = 14; inp.placeholder = 'Name'; inp.setAttribute('aria-label', 'Your name'); inp.autocomplete = 'off'; inp.spellcheck = false;
  const pets = el('div', 'pets'), pb = ['🐘', '🐯', '🦚', '🐰', '🐵', '🐢', '🦁', '🐥'].map((e) => { const b = btn('pet', toy(e, C.red), () => { av = e; pb.forEach((q) => q.setAttribute('aria-pressed', q === b)); sfx.tap(); }, 'Toy friend'); b.setAttribute('aria-pressed', e === av); pets.append(b); return b; });
  const cl = el('div', 'classes'), cb = [['UKG', 'UKG', '5 to 6 years'], ['C1', 'Class 1', '6 to 7 years']].map(([id, t, d]) => { const b = btn('cls', `<b>${t}</b><span>${d}</span>`, () => { cls = id; cb.forEach((q) => q.setAttribute('aria-pressed', q === b)); sfx.tap(); }); b.setAttribute('aria-pressed', id === cls); cl.append(b); return b; });
  const go = btn('go start', `Start playing ${icon('next')}`, () => { DB.addKid(inp.value || 'Player', av, cls); sfx.win(); party(); home(true); });
  f.append(el('div', 'mt', MITTU), el('h2', '', 'What is your name?'), inp, el('h2', '', 'Pick your toy friend'), pets, el('h2', '', 'Which class are you in?'), cl, go); if (DB.kids().length) s.append(head('New player', '', who)); s.append(f); say(en('Hello! I am Mittu the parrot. Let us play and learn!', 'What is your name?'));
}
// ── home: toys stand on Bommala Koluvu steps ──
function home(first) {
  const k = DB.kid(); if (!k) return DB.kids().length ? who() : create(); const s = screen('home', who); const n = Object.keys(k.done).length, toys = WORLDS.flatMap((w) => w.units).filter(DB.won).length;
  const top = el('div', 'htop'); const me = btn('me', '', () => { sfx.tap(); who(); }, 'Change player'); me.innerHTML = `${pic(k.av)}<b></b>`; me.querySelector('b').textContent = k.name; top.append(me, el('span', 'count', `${icon('star')}<b>${DB.totalStars()}</b>`), btn('round grown', icon('grown'), () => gate(grown), 'For grown-ups'));
  const nl = DB.nextLevel(), go = btn('playnow', `<span class="pm">${MITTU}</span><span class="pt"><b>${n ? 'Keep playing' : 'Start here'}</b><span lang="${nl.unit.world.lang || 'en'}">${nl.unit.title}</span></span>${icon('next')}`, () => start(nl));
  const steps = el('div', 'koluvu'); for (let r = 0; r < 3; r++) { const st = el('div', 'step'); WORLDS.slice(r * 2, r * 2 + 2).forEach((w) => { const L = allIn(w), d = DB.doneIn(L); const b = btn('wcard', `<span class="stand">${pic(TOP[w.id])}${tower(d ? Math.max(d, L.length / 10) : 0, L.length)}</span><span class="wt"><b lang="${w.lang || 'en'}">${w.title}</b><span>${d} of ${L.length}</span></span>`, () => { sfx.tap(); world(w); }); b.style.setProperty('--w', TONE[w.colour]); st.append(b); }); steps.append(st); }
  const more = el('div', 'hmore'); more.append(btn('chip', `${icon('again')}<span>Daily mix</span>${DB.due().length ? `<em>${DB.due().length}</em>` : ''}`, daily), btn('chip', `${pic('🎁')}<span>My toys</span><em>${toys}</em>`, () => { sfx.tap(); shelf(); }));
  s.append(top, go, steps, more); if (first === true) say(en('Pick a toy to play with.')); else if (!seenHello) say(en('Welcome back!')); seenHello = true;
}
function world(w, at) {
  const s = screen(`worldp tone-${w.colour}`, home); const L = allIn(w); s.append(head(w.title, `${DB.doneIn(L)} of ${L.length} done`, home, w.lang)); const list = el('div', 'units'); let target = null;
  [['UKG', 'UKG'], ['C1', 'Class 1']].forEach(([st, name]) => { const us = w.units.filter((u) => u.stage === st); if (!us.length) return; list.append(el('h2', 'sect', name)); const g = el('div', 'ugrid'); us.forEach((u) => { const d = DB.doneIn(u.levels); const b = btn(`unit ${d === u.levels.length ? 'full' : ''}`, `${toy(u.toy, TONE[w.colour], DB.won(u))}<b lang="${w.lang || 'en'}">${u.title}</b><span class="mini">${u.levels.map((l) => `<i class="${DB.isDone(l) ? 'on' : ''}"></i>`).join('')}</span>`, () => { sfx.tap(); unit(u); }); g.append(b); if (u === at || (!at && !target && st === DB.kid().cls && d < u.levels.length)) target = b; }); list.append(g); }); s.append(list);
  if (target && (at || DB.kid().cls === 'C1' || DB.doneIn(L) > 6)) target.scrollIntoView({ block: 'center' });
}
function unit(u) {
  const w = u.world, s = screen(`unitp tone-${w.colour}`, () => world(w, u)); const d = DB.doneIn(u.levels), nl = u.levels.find((l) => !DB.isDone(l)); s.append(head(u.title, `${d} of ${u.levels.length} done`, () => world(w, u), w.lang));
  const b = el('div', 'ubody'), t = el('div', 'utower', `<div class="crown">${toy(u.toy, TONE[w.colour], DB.won(u))}</div>${tower(d, u.levels.length, 1)}`); const g = el('div', 'levels');
  u.levels.forEach((l, i) => { const o = DB.isOpen(l); const x = btn(`lvl ${l === nl ? 'nextup' : ''} ${o ? '' : 'shut'}`, `<span class="num">${l.treasure ? pic('🎁') : l.remember ? icon('again') : i + 1}</span><span class="lt"><b>${l.title}</b>${o ? starRow(DB.stars(l)) : ''}</span>${o ? '' : `<span class="lk">${icon('lock')}</span>`}`, () => { if (!DB.isOpen(l)) { sfx.oops(); x.classList.remove('no'); void x.offsetWidth; x.classList.add('no'); return; } start(l); }); g.append(x); }); b.append(t, g); s.append(b);
}
function start(l) {
  sfx.tap(); leave(); const v = DB.plays(l), w = l.unit.world; const items = makeLevel(l, v); back = () => unit(l.unit); DB.kid().last = l.id;
  game = play(root, { items, tone: w.colour, onExit: () => { game = null; DB.save(); unit(l.unit); }, onDone: ({ rate }) => { game = null; finish(l, rate); } });
}
function finish(l, rate) {
  const st = rate >= 0.88 ? 3 : rate >= 0.6 ? 2 : 1, u = l.unit, before = DB.won(u); DB.finish(l, st); const won = DB.won(u) && !before; const s = screen(`donep tone-${u.world.colour}`, () => unit(u));
  const d = DB.doneIn(u.levels), i = u.levels.indexOf(l), nx = u.levels[i + 1] && DB.isOpen(u.levels[i + 1]) ? u.levels[i + 1] : u.levels.find((q) => !DB.isDone(q)) || DB.nextLevel();
  const c = el('div', 'dbox', `<div class="bigstars s${st}">${[0, 1, 2].map((k) => `<i class="${k < st ? 'on' : ''}" style="--d:${0.25 + k * 0.35}s">${icon('star')}</i>`).join('')}</div>${won ? `<div class="gift">${toy(u.toy, TONE[u.world.colour])}<p>You won a new toy!</p></div>` : `<div class="utower grow">${tower(d, u.levels.length)}</div><p>Your tower is growing</p>`}`);
  const a = el('div', 'dbtn'); a.append(btn('round', icon('again'), () => start(l), 'Play again'), btn('go big', icon('next'), () => rest(() => start(nx)), 'Next'), btn('round', icon('back'), () => rest(() => unit(u)), 'All levels')); c.append(a); s.append(c); sfx.win(); party(); if (won) setTimeout(() => sfx.gift(), 1100); setTimeout(() => { if (root.classList.contains('donep')) say(en(won ? 'You won a new toy!' : st === 3 ? 'You finished! Look at your stars.' : 'Your tower is growing!')); }, 1200);
}
// ── daily mix: missed questions return after a gap, plus a little of what was learnt before ──
function daily() {
  sfx.tap(); leave(); const k = DB.kid(); const its = DB.due().slice(0, 12).map((it) => ({ ...it, wrongs: 0 })); const doneL = Object.keys(k.done).map((id) => LEVELS[id]).filter((l) => l && l.unit.world.id !== 'f'); const src = doneL.length ? doneL : [LEVELS['m1.2'], LEVELS['g1.1'], LEVELS['e1.1']]; let g = 0;
  while (its.length < 12 && g++ < 60) { const l = src[Math.floor(Math.random() * src.length)], p = makeLevel(l, Math.floor(Math.random() * 3)).filter((i) => ['pick', 'order', 'count', 'type'].includes(i.t) && i.g !== 'taleq'); if (p.length) its.push(p[Math.floor(Math.random() * p.length)]); }
  back = home; game = play(root, { items: its, tone: 'purple', onExit: () => { game = null; home(); }, onDone: () => { game = null; DB.save(); const s = screen('donep tone-purple', home); const c = el('div', 'dbox', `<div class="mt">${MITTU}</div><h2>You remembered so much!</h2>`); const a = el('div', 'dbtn'); a.append(btn('go big', icon('ok'), () => rest(home), 'Home')); c.append(a); s.append(c); sfx.win(); party(); } });
}
function shelf() {
  const s = screen('shelf', home), us = WORLDS.flatMap((w) => w.units), got = us.filter(DB.won); s.append(head('My toys', `${got.length} of ${us.length} won`, home)); const g = el('div', 'toys'); [...got, ...us.filter((u) => !DB.won(u))].forEach((u) => { const y = DB.won(u); const b = btn(`tb ${y ? '' : 'un'}`, toy(u.toy, TONE[u.world.colour], y), () => { if (!y) { sfx.tap(); return unit(u); } sfx.key(us.indexOf(u) % 6); b.classList.remove('jig'); void b.offsetWidth; b.classList.add('jig'); const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 14, 7); }, u.title); g.append(b); }); s.append(g); if (got.length) say(en('These are all the toys you have won.'));
}
// ── gentle break after a while ──
function rest(then) {
  if (!DB.set.breakMin || sess < DB.set.breakMin * 60) return then(); sess = 0; const s = screen('donep restp', home); let n = 40; const c = el('div', 'dbox', `<div class="mt">${MITTU}</div><h2>Time for a little break</h2><p>Drink some water and stretch!</p><div class="resty">${pic('💧')}${pic('🙆')}${pic('👀')}</div>`); const a = el('div', 'dbtn'); const b = btn('go start', `<span>${n}</span>`, () => { clearInterval(t); then(); }, 'Carry on'); b.disabled = true; a.append(b); c.append(a); s.append(c); say(en('Time for a little break. Drink some water and stretch!')); const t = setInterval(() => { n--; if (!b.isConnected) return clearInterval(t); b.firstElementChild.textContent = n > 0 ? n : 'Carry on'; if (n <= 0) { b.disabled = false; clearInterval(t); } }, 1000);
}
setInterval(() => { if (document.visibilityState === 'visible' && game && Date.now() - touched < 90000) { sess += 5; DB.tick(5); if (sess % 30 === 0) DB.save(); } }, 5000); let touched = Date.now(); addEventListener('pointerdown', () => { touched = Date.now(); wake(); }, true);
// ── grown-ups ──
function gate(then) {
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4); const m = el('div', 'modal'); const c = el('div', 'sheet', `<h2>For grown-ups</h2><p>What is ${a} × ${b}?</p>`); const i = el('input'); i.type = 'tel'; i.inputMode = 'numeric'; i.maxLength = 3; i.setAttribute('aria-label', 'Answer'); const ok = () => { if (+i.value === a * b) { m.remove(); then(); } else { i.value = ''; c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); } }; i.addEventListener('keydown', (e) => { if (e.key === 'Enter') ok(); }); const r = el('div', 'dbtn'); r.append(btn('plain', 'Close', () => m.remove()), btn('go start', 'Open', ok)); c.append(i, r); m.append(c); document.body.append(m); i.focus();
}
const SK = [['Counting', 'count howmany whichgroup hearnum tracenum'], ['Number order', 'train neighbour arrange orderlist biggest'], ['Comparing', 'more signs compare heavy'], ['Adding', 'addpic missadd jump family'], ['Adding and taking away', 'sum story whichop subpic'], ['Tens and ones', 'tens placeq build expand'], ['Times tables and groups', 'table tablematch groups repadd share half'], ['Money and time', 'coin money pay clock setclock daily nextin'], ['Shapes and patterns', 'shape shapeobj sides solid rollslide pattern position'], ['Letters', 'letterhear letterpic lettertrace lettermatch nextletter vowel firstsound'], ['Reading words', 'readpic picword hearpic wordmatch wordmemory sighthear sightfill rhyme'], ['Spelling', 'spell missing sightspell spellnum'], ['Sentences and stories', 'sent sentpic taleq taleorder fill lfill caps pronoun adj verb prep article plural opposite oppmatch nounsort'], ['General knowledge', 'topicpic topicfact topicname topicmatch quiz gksort steps odd shadow colour mixcol']];
function grown() {
  const s = screen('grown', home); s.append(head('For grown-ups', '', home)); const w = el('div', 'gbody'); const dur = (t) => (t < 3600 ? `${Math.round(t / 60)} min` : `${(t / 3600).toFixed(1)} hours`);
  DB.kids().forEach((k) => { const n = Object.keys(k.done).length, c = el('section', 'gcard'); const sk = SK.map(([t, gs]) => { let a = 0, b = 0; gs.split(' ').forEach((g) => { const q = k.skill[g]; if (q) { a += q[0]; b += q[1]; } }); return { t, p: b ? a / b : null, b }; }).filter((x) => x.b >= 4); c.innerHTML = `<h2>${pic(k.av)}<span></span><small>${k.cls === 'C1' ? 'Class 1' : 'UKG'}</small></h2><div class="gstats"><div><b>${dur(DB.totalSecs(k))}</b>played in all</div><div><b>${dur(k.days[DB.today()] || 0)}</b>today</div><div><b>${n} of ${TOTAL}</b>levels done</div><div><b>${DB.totalStars(k)}</b>stars</div></div><h3>By subject</h3>${WORLDS.map((q) => { const L = allIn(q), d = L.filter((l) => k.done[l.id]).length; return `<div class="gb"><span lang="${q.lang || 'en'}">${q.title}</span><u><i style="width:${(100 * d) / L.length}%;background:${TONE[q.colour]}"></i></u><em>${d}/${L.length}</em></div>`; }).join('')}${sk.length ? `<h3>Right at the first try</h3>${sk.sort((a, b) => a.p - b.p).map((x) => `<div class="gb"><span>${x.t}</span><u><i style="width:${x.p * 100}%;background:${x.p < 0.6 ? C.orange : C.green}"></i></u><em>${Math.round(x.p * 100)}%</em></div>`).join('')}<p class="tip">Skills in orange need a little more practice. Playing those levels again gives new questions.</p>` : ''}`; c.querySelector('h2 span').textContent = k.name; c.append(btn('plain danger', `Remove this player`, () => ask2(`Remove ${k.name}? All of their stars, toys and progress will be deleted from this device. This cannot be undone.`, 'Remove', () => { DB.removeKid(k.id); DB.kids().length ? (DB.kid() || DB.choose(DB.kids()[0].id), grown()) : create(); }))); w.append(c); });
  const c = el('section', 'gcard', '<h2><span>Settings</span></h2>'); const row = (t, opts, get, put) => { const r = el('div', 'grow', `<span>${t}</span>`), g = el('div', 'seg'); opts.forEach(([v, l]) => { const b = btn('', l, () => { put(v); DB.save(); [...g.children].forEach((q) => q.setAttribute('aria-pressed', q === b)); }); b.setAttribute('aria-pressed', get() === v); g.append(b); }); r.append(g); c.append(r); };
  row('Remind to take a break', [[0, 'Never'], [15, '15 min'], [20, '20 min'], [30, '30 min']], () => DB.set.breakMin, (v) => { DB.set.breakMin = v; }); row('Sound', [[true, 'On'], [false, 'Off']], () => DB.set.sound, (v) => { DB.set.sound = v; }); row('Open every level', [[false, 'No'], [true, 'Yes']], () => DB.set.open, (v) => { DB.set.open = v; });
  w.append(c, el('section', 'gcard', `<h2><span>About this app</span></h2><p>KKMCS-kids has ${TOTAL} levels for UKG and Class 1. The learning goals follow NCERT's learning outcomes for the Foundational Stage. For ages 5 to 10, the Indian Academy of Pediatrics advises less than two hours of screen time a day, counting study and play together.</p><h3>Privacy</h3><p>Names and progress are saved only on this device. The app has no ads, no accounts, no purchases and no tracking, and it sends nothing to anyone.</p><h3>Credits</h3><p>Pictures: Noto Emoji by Google (SIL Open Font License 1.1). Fonts: Baloo 2 and Baloo Tammudu 2 by Ek Type, Andika by SIL (SIL Open Font License 1.1). English and Hindi voices: Kokoro-82M (Apache License 2.0). Telugu voice: Piper voice "padmavathi", made from IndicVoices-R by AI4Bharat (CC BY 4.0).</p>`)); s.append(w);
}
function ask2(q, yes, fn) { const m = el('div', 'modal'), c = el('div', 'sheet', '<p></p>'); c.firstElementChild.textContent = q; const r = el('div', 'dbtn'); r.append(btn('plain', 'Keep', () => m.remove()), btn('plain danger', yes, () => { m.remove(); fn(); })); c.append(r); m.append(c); document.body.append(m); }
// Android's back button calls this. Returns false when the app may close.
window.kkBack = () => { const m = document.querySelector('.modal'); if (m) { m.remove(); return true; } if (!back) return false; const b = back; b(); return true; };
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { hush(); DB.save(); } });
addEventListener('contextmenu', (e) => e.preventDefault());
window.kk = { WORLDS, LEVELS, makeLevel, DB, start, home, world, unit, shelf, grown, who, create, finish, game: () => game, play, root, fit };
if (location.host === 'appassets.androidplatform.net') wake(); // the Android app may speak before the first touch
if (DB.kids().length) who(); else create();
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/appassets/.test(location.host)) navigator.serviceWorker.register('sw.js').catch(() => {});
