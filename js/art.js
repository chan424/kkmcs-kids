// Draws everything a question shows. Pictures are Noto Emoji; toys, coins, clocks and shapes are drawn here.
import { emojiFile } from './util.js';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const C = { red: '#D7263D', yellow: '#FFB400', green: '#1E9E5A', blue: '#2B5BD7', purple: '#8A3FC4', orange: '#FF7A1A', ink: '#27225B', wood: '#C98A4B' };
export const el = (tag, cls = '', html = '') => { const n = document.createElement(tag); if (cls) n.className = cls; if (html) n.innerHTML = html; return n; };
const svg = (vb, body, cls = '') => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
const poly = (n, r, rot = -90) => Array.from({ length: n }, (_, i) => { const a = (rot + (i * 360) / n) * Math.PI / 180; return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
const starPts = Array.from({ length: 10 }, (_, i) => { const a = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? 19 : 45; return `${(50 + r * Math.cos(a)).toFixed(1)},${(52 + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
export function shape(s, c = C.red) {
  const b = { circle: `<circle cx="50" cy="50" r="42"/>`, square: `<rect x="12" y="12" width="76" height="76"/>`, triangle: `<polygon points="50,10 92,86 8,86"/>`, rectangle: `<rect x="4" y="25" width="92" height="50"/>`, star: `<polygon points="${starPts}"/>`, oval: `<ellipse cx="50" cy="50" rx="45" ry="29"/>`, heart: `<path d="M50 88C10 60 6 40 10 28 16 10 40 8 50 28 60 8 84 10 90 28 94 40 90 60 50 88Z"/>`, diamond: `<polygon points="50,5 86,50 50,95 14,50"/>`, hexagon: `<polygon points="${poly(6, 45, 0)}"/>`, pentagon: `<polygon points="${poly(5, 45)}"/>` }[s];
  return svg('0 0 100 100', `<g fill="${c}" stroke="rgba(39,34,91,.28)" stroke-width="3" stroke-linejoin="round">${b}</g>`, 'shape');
}
function solid(s) {
  const k = `stroke="rgba(39,34,91,.3)" stroke-width="2" stroke-linejoin="round"`;
  return svg('0 0 100 100', { sphere: `<circle cx="50" cy="50" r="42" fill="${C.red}" ${k}/><ellipse cx="36" cy="32" rx="14" ry="9" fill="#fff" opacity=".45" transform="rotate(-30 36 32)"/>`, cube: `<g ${k}><polygon points="50,8 90,28 50,48 10,28" fill="#7FA0F5"/><polygon points="10,28 50,48 50,94 10,72" fill="${C.blue}"/><polygon points="90,28 50,48 50,94 90,72" fill="#1E429F"/></g>`, cuboid: `<g ${k}><polygon points="30,28 98,28 76,44 4,44" fill="#7FD6A6"/><rect x="4" y="44" width="72" height="34" fill="${C.green}"/><polygon points="76,44 98,28 98,60 76,78" fill="#13703F"/></g>`, cylinder: `<g ${k}><path d="M16 22V78A34 13 0 0 0 84 78V22Z" fill="${C.yellow}"/><ellipse cx="50" cy="22" rx="34" ry="13" fill="#FFDB80"/></g>`, cone: `<g ${k}><path d="M50 6L14 80A36 12 0 0 0 86 80Z" fill="${C.orange}"/></g>` }[s], 'shape');
}
export const FLAG = svg('0 0 90 60', `<rect width="90" height="20" fill="#FF9933"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#138808"/><g fill="none" stroke="#000080"><circle cx="45" cy="30" r="8.4" stroke-width="1.3"/>${Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12; return `<path d="M45 30L${(45 + 8.2 * Math.cos(a)).toFixed(2)} ${(30 + 8.2 * Math.sin(a)).toFixed(2)}" stroke-width=".5"/>`; }).join('')}</g><rect x=".5" y=".5" width="89" height="59" fill="none" stroke="rgba(39,34,91,.25)"/>`, 'flag');
export function pic(e, cls = '') {
  if (e === '#flag') return FLAG;
  if (e[0] === '#') return shape(e.slice(1), C.purple);
  return `<img class="pic ${cls}" src="img/e/${emojiFile(e)}.svg" alt="" draggable="false">`;
}
const many = (e, n, x = 0, start = 0) => Array.from({ length: n }, (_, i) => `<span class="one${i >= n - x ? ' gone' : ''}">${pic(e)}</span>`).join('');
const crowd = (e, n, x) => { const per = n <= 3 ? n || 1 : n <= 4 ? 2 : n <= 6 ? 3 : n <= 8 ? 4 : 5; return `<div class="crowd" style="--per:${per};--rows:${Math.max(1, Math.ceil(n / per))}">${n ? many(e, n, x) : '<span class="none"></span>'}</div>`; };
const box = (v, cls = '') => (v === null ? `<span class="slot" data-slot>?</span>` : `<span class="${cls}">${esc(v)}</span>`);
function clock(h, m, live) {
  const ha = (h % 12) * 30 + m / 2, ma = m * 6;
  return svg('0 0 100 100', `<circle cx="50" cy="50" r="47" fill="${C.blue}"/><circle cx="50" cy="50" r="40" fill="#fff"/>${Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6 - Math.PI / 2; return `<text x="${(50 + 31.5 * Math.cos(a)).toFixed(1)}" y="${(54 + 31.5 * Math.sin(a)).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${C.ink}">${i + 1}</text>`; }).join('')}<g data-h transform="rotate(${ha} 50 50)"><path d="M50 54V30" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/></g><g data-m transform="rotate(${ma} 50 50)"><path d="M50 56V20" stroke="${C.ink}" stroke-width="3.4" stroke-linecap="round"/></g><circle cx="50" cy="50" r="4" fill="${C.ink}"/>`, 'clock');
}
export function coin(v) {
  if (v <= 10) { const c = { 1: ['#C9CED6', '#9AA1AD'], 2: ['#D9DDE3', '#A7ADB8'], 5: ['#F2C64B', '#C08B12'], 10: ['#D9DDE3', '#C08B12'] }[v]; const z = { 1: 38, 2: 41, 5: 43, 10: 46 }[v]; return svg('0 0 100 100', `<circle cx="50" cy="50" r="${z}" fill="${c[1]}"/><circle cx="50" cy="50" r="${z - 7}" fill="${c[0]}"/><text x="50" y="63" text-anchor="middle" font-size="34" font-weight="800" fill="${C.ink}">₹${v}</text>`, 'coin'); }
  const c = { 20: ['#D9E27A', '#7E8B1C'], 50: ['#7FD0EA', '#1F7FA3'], 100: ['#C7B2E8', '#6C4BA6'] }[v];
  return svg('0 0 160 80', `<rect x="2" y="2" width="156" height="76" rx="6" fill="${c[0]}" stroke="${c[1]}" stroke-width="4"/><circle cx="118" cy="40" r="22" fill="none" stroke="${c[1]}" stroke-width="3"/><text x="52" y="52" text-anchor="middle" font-size="38" font-weight="800" fill="${C.ink}">₹${v}</text>`, 'note');
}
// Tens are lacquered rods of ten beads; ones are single beads.
const rod = () => svg('0 0 16 100', `<rect x="6.5" y="0" width="3" height="100" fill="${C.wood}"/>${Array.from({ length: 10 }, (_, i) => `<ellipse cx="8" cy="${5 + i * 10}" rx="7.4" ry="4.7" fill="${i < 5 ? C.red : C.yellow}"/>`).join('')}`, 'rod');
const bead = () => svg('0 0 16 10', `<ellipse cx="8" cy="5" rx="7.4" ry="4.7" fill="${C.green}"/>`, 'bead');
export const tens = (t, o, lab) => `<div class="tens"><div class="rods">${rod().repeat(t)}${lab ? '<b>tens</b>' : ''}</div><div class="beads">${bead().repeat(o)}${lab ? '<b>ones</b>' : ''}</div></div>`;
function frame(n, a) { const two = n > 10; const one = (from) => `<div class="frame">${Array.from({ length: 10 }, (_, i) => { const k = from + i; return `<i class="${k < n ? (a !== undefined && k >= a ? 'b' : 'a') : ''}"></i>`; }).join('')}</div>`; return `<div class="frames">${one(0)}${two ? one(10) : ''}</div>`; }
function pos(e, rel) {
  const boxS = `<rect x="34" y="52" width="38" height="34" rx="3" fill="${C.wood}" stroke="#8a5a33" stroke-width="2"/><path d="M34 62H72" stroke="#8a5a33" stroke-width="2"/>`, table = `<path d="M14 44H90V52H14Z" fill="${C.wood}" stroke="#8a5a33" stroke-width="2"/><path d="M22 52V90M82 52V90" stroke="#8a5a33" stroke-width="6"/>`;
  const im = (x, y, z = 34) => `<image href="img/e/${emojiFile(e)}.svg" x="${x}" y="${y}" width="${z}" height="${z}"/>`, tree = `<image href="img/e/1f333.svg" x="2" y="10" width="54" height="78"/>`, mid = `<path d="M50 6V94" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>`;
  const b = { on: boxS + im(36, 19), under: table + im(34, 55, 36), in: `<path d="M34 52L26 42M72 52L80 42" stroke="#8a5a33" stroke-width="4"/>` + im(36, 30) + boxS, beside: `<g transform="translate(-24 0)">${boxS}</g>` + im(56, 53), left: mid + im(6, 34), right: mid + im(60, 34), near: tree + im(44, 54), far: `<g transform="scale(.62) translate(0 44)">${tree}</g>` + im(72, 60, 26) }[rel];
  return svg('0 0 100 100', `<rect width="100" height="100" rx="10" fill="#CDEFFF"/><path d="M0 88H100V90Q100 100 90 100H10Q0 100 0 90Z" fill="#8FD19E"/>${b}`, 'scene');
}
export function art(a) {
  if (!a) return '';
  switch (a.k) {
    case 'e': return a.cap ? `<div class="capd">${crowd(a.e, a.n)}<span lang="${a.lang || 'en'}">${esc(a.cap)}</span></div>` : crowd(a.e, a.n, a.x);
    case 't': return `<div class="bigt ${a.font || ''} l${Math.min(5, Math.ceil([...a.s].length / 3))}" lang="${a.lang || 'en'}">${esc(a.s)}</div>`;
    case 'frame': return frame(a.n);
    case 'frames': return `<div class="col">${frame(a.a + a.b, a.a)}<div class="eq">${[a.a, '+', a.b, '=', null].map((v) => box(v)).join('')}</div></div>`;
    case 'sum': return `<div class="sum">${crowd(a.a.e, a.a.n)}<b>${a.op}</b>${crowd(a.b.e, a.b.n)}</div>`;
    case 'eq': return `<div class="eq n${a.xs.length}">${a.xs.map((v) => box(v)).join('')}</div>`;
    case 'eq2': return `<div class="col"><div class="eq dim">${esc(a.top)}</div><div class="eq">${a.xs.map((v) => box(v)).join('')}</div></div>`;
    case 'column': return `<div class="column"><span class="h">T</span><span class="h">O</span><i></i>${[a.a, a.b].map((n, i) => `<i>${i ? (a.op === '+' ? '+' : '−') : ''}</i><span>${n >= 10 ? Math.floor(n / 10) : ''}</span><span>${n % 10}</span>`).join('')}<hr><span class="slot wide" data-slot>?</span></div>`;
    case 'seq': return `<div class="train">${a.xs.map((v) => (v === null ? '<span class="car hole" data-slot>?</span>' : `<span class="car">${esc(v)}</span>`)).join('')}</div>`;
    case 'tens': return tens(Math.floor(a.n / 10), a.n % 10, a.label);
    case 'shape': return shape(a.s, a.c); case 'solid': return solid(a.s);
    case 'groups': return `<div class="groups">${Array.from({ length: a.g }, () => `<div class="plate">${crowd(a.e, a.n)}</div>`).join('')}</div>`;
    case 'array': return `<div class="col">${a.cap ? `<div class="eq">${a.cap}</div>` : ''}<div class="array" style="--b:${a.b};--a:${a.a}">${Array.from({ length: a.a * a.b }, (_, i) => `<i style="background:${Math.floor(i / a.b) % 2 ? C.yellow : C.red}"></i>`).join('')}</div></div>`;
    case 'share': return `<div class="col">${crowd(a.e, a.n)}<div class="kids">${['👧', '👦', '🧒'].slice(0, a.g).map((e) => `<span>${pic(e)}<u></u></span>`).join('')}</div></div>`;
    case 'pairs': return `<div class="pairs">${Array.from({ length: Math.ceil(a.n / 2) }, (_, i) => `<span>${pic(a.e)}${i * 2 + 1 < a.n ? pic(a.e) : '<s></s>'}</span>`).join('')}</div>`;
    case 'pattern': return `<div class="pattern">${a.xs.map((x) => `<span>${x.e ? pic(x.e) : art(x.art)}</span>`).join('')}<span class="slot" data-slot>?</span></div>`;
    case 'pole': return svg('0 0 60 100', `<rect x="20" y="${96 - 88 * a.h}" width="20" height="${88 * a.h}" rx="8" fill="${a.c}"/><path d="M4 97H56" stroke="${C.ink}" stroke-width="3"/>`, 'shape');
    case 'stick': return svg('0 0 100 40', `<rect x="4" y="12" width="${92 * a.w}" height="16" rx="8" fill="${a.c}"/>`, 'wide');
    case 'size': return `<div class="size" style="--z:${a.z}">${pic(a.e)}</div>`;
    case 'pos': return pos(a.e, a.rel);
    case 'measure': return `<div class="measure" style="--n:${a.n}"><div class="ribbon" style="background:${a.c}"></div><div class="units">${Array.from({ length: a.n }, () => `<span>${pic(a.u)}</span>`).join('')}</div></div>`;
    case 'coins': return `<div class="coins">${a.xs.map(coin).join('')}</div>`;
    case 'clock': return clock(a.h, a.m);
    case 'graph': return `<div class="graph">${a.rows.map((r) => `<div><b>${pic(r.e)}</b>${Array.from({ length: r.n }, () => `<span>${pic(r.e)}</span>`).join('')}</div>`).join('')}</div>`;
    case 'col': return svg('0 0 100 100', `<path d="M50 6C74 4 95 22 94 48 93 78 70 95 46 94 20 92 5 72 6 48 7 24 26 8 50 6Z" fill="${a.c}" stroke="rgba(39,34,91,.35)" stroke-width="2.5"/>`, 'shape');
    case 'mix': return `<div class="sum">${art({ k: 'col', c: a.a })}<b>+</b>${art({ k: 'col', c: a.b })}</div>`;
    case 'gap': return `<div class="col">${crowd(a.e, 1)}<div class="gap read" lang="${a.lang}">${a.ps.map((p, i) => (i === a.b ? '<span class="slot" data-slot>?</span>' : `<span>${esc(p)}</span>`)).join('')}</div></div>`;
  }
  return '';
}
export function face(o) { // what an answer button shows
  let h = '';
  if (o.e) h += pic(o.e, o.dark ? 'dark' : ''); if (o.art) h += art(o.art);
  if (o.s !== undefined && o.s !== '') h += `<span class="lab ${o.font || ''} l${Math.min(6, Math.ceil([...String(o.s)].length / 4))}" lang="${o.lang || 'en'}">${esc(o.s)}</span>`;
  return h;
}
export const text = (s, fill) => esc(s).replace('___', `<span class="slot" data-slot data-fill="${esc(fill || '')}">?</span>`);
// Mittu the parrot, turned from wood and lacquered like an Etikoppaka toy.
export const MITTU = svg('0 0 120 140', `<ellipse cx="60" cy="132" rx="34" ry="6" fill="rgba(39,34,91,.15)"/><path d="M42 96L28 128 50 118Z" fill="${C.blue}"/><path d="M50 100L46 132 62 120Z" fill="${C.red}"/><path d="M60 14C88 14 98 40 96 66 94 98 82 122 60 122 38 122 26 98 24 66 22 40 32 14 60 14Z" fill="${C.green}"/><path d="M25 74Q60 88 95 74L93 84Q60 98 27 84Z" fill="${C.yellow}"/><path d="M29 92Q60 106 91 92L88 101Q60 114 32 101Z" fill="${C.red}"/><g class="wing"><path d="M88 56C108 66 108 92 92 104 84 92 82 70 88 56Z" fill="#13703F"/><path d="M92 74C99 80 99 90 94 96" fill="none" stroke="${C.yellow}" stroke-width="3" stroke-linecap="round"/></g><path d="M34 52Q60 64 86 52 86 62 60 68 34 62 34 52Z" fill="${C.red}"/><circle cx="45" cy="38" r="11" fill="#fff"/><circle cx="75" cy="38" r="11" fill="#fff"/><g class="eyes"><circle cx="47" cy="39" r="5.4" fill="${C.ink}"/><circle cx="73" cy="39" r="5.4" fill="${C.ink}"/><circle cx="49" cy="37" r="1.8" fill="#fff"/><circle cx="75" cy="37" r="1.8" fill="#fff"/></g><g class="beak"><path d="M50 46Q60 36 70 46 69 60 60 64 51 60 50 46Z" fill="${C.red}"/><path d="M52 50Q60 54 68 50" stroke="#8F1526" stroke-width="2" fill="none"/></g><path d="M60 15C56 4 48 4 46 8M60 15C62 2 72 2 73 7" fill="none" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/><path d="M34 40C34 26 42 20 50 19" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35" fill="none"/>`, 'mittu');
// Stacking-ring tower: one ring is added as a unit's levels are finished.
const RC = ['#D7263D', '#FFB400', '#1E9E5A', '#2B5BD7', '#FF7A1A', '#8A3FC4', '#FF7DB3', '#19A7B8', '#D7263D', '#FFB400'];
export function tower(done, total, top) {
  const n = Math.min(total, 10), k = Math.round((done / total) * n), h = 78 / n; let b = `<rect x="6" y="92" width="88" height="10" rx="5" fill="${C.wood}"/><rect x="47" y="${top ? 14 : 8}" width="6" height="84" rx="3" fill="#E3B37C"/>`;
  for (let i = 0; i < n; i++) { const w = 80 - (i * 46) / n, y = 92 - (i + 1) * h; b += i < k ? `<rect x="${50 - w / 2}" y="${y}" width="${w}" height="${h - .6}" rx="${Math.min(h / 2, 8)}" fill="${RC[i]}"/><rect x="${50 - w / 2 + 5}" y="${y + h * .18}" width="${w * .4}" height="${h * .2}" rx="${h * .1}" fill="#fff" opacity=".45"/>` : `<rect x="${50 - w / 2 + 1}" y="${y}" width="${w - 2}" height="${h - .6}" rx="${Math.min(h / 2, 8)}" fill="rgba(255,255,255,.35)" stroke="rgba(39,34,91,.16)" stroke-dasharray="3 3"/>`; }
  return svg('0 0 100 104', b, 'tower');
}
export const toy = (e, c, won = true) => `<span class="toy${won ? '' : ' un'}">${pic(e)}${svg('0 0 100 26', `<ellipse cx="50" cy="8" rx="38" ry="7" fill="${won ? '#E3B37C' : '#cfd3e6'}"/><path d="M12 8V14Q50 28 88 14V8Q50 22 12 8Z" fill="${won ? c : '#b9bed8'}"/><path d="M6 17Q50 32 94 17V20Q50 34 6 20Z" fill="${won ? C.wood : '#a7adcb'}"/>`, 'base')}</span>`;
const I = { back: '<path d="M62 18L30 50 62 82" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>', ear: '<path d="M16 38H34L56 18V82L34 62H16Z" fill="currentColor"/><path d="M68 34Q80 50 68 66M78 22Q98 50 78 78" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>', star: `<polygon points="${starPts}" fill="currentColor" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>`, next: '<path d="M38 18L70 50 38 82" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>', ok: '<path d="M18 54L42 76 82 26" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>', undo: '<path d="M22 40H60A20 20 0 0 1 60 80H40M38 22L20 40 38 58" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>', lock: '<rect x="20" y="44" width="60" height="44" rx="8" fill="currentColor"/><path d="M32 44V32A18 18 0 0 1 68 32V44" fill="none" stroke="currentColor" stroke-width="10"/>', again: '<path d="M78 34A34 34 0 1 0 84 54" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round"/><path d="M82 12V38H56Z" fill="currentColor"/>', grown: '<circle cx="36" cy="28" r="15" fill="currentColor"/><path d="M10 88Q10 50 36 50 62 50 62 88Z" fill="currentColor"/><circle cx="76" cy="48" r="10" fill="currentColor"/><path d="M66 88Q62 64 76 62 94 62 94 88Z" fill="currentColor"/>', plus: '<path d="M50 18V82M18 50H82" stroke="currentColor" stroke-width="14" stroke-linecap="round"/>', bin: '<path d="M22 30H78L72 88H28ZM40 30V18H60V30M14 30H86" fill="none" stroke="currentColor" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>' };
export const icon = (n) => svg('0 0 100 100', I[n], 'ic');
