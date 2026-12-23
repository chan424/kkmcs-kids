// Colourful rewards: petals, beads, stars, rainbows and a flying Mittu.
import { MITTU, el } from './art.js';
const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const COL = ['#D7263D', '#FFB400', '#1E9E5A', '#2B5BD7', '#FF7A1A', '#8A3FC4', '#FF7DB3', '#19A7B8'];
let cv, g, bits = [], run = false;
function size() { cv.width = innerWidth * Math.min(devicePixelRatio || 1, 2); cv.height = innerHeight * Math.min(devicePixelRatio || 1, 2); }
function init() { if (cv) return; cv = el('canvas', 'fx'); document.body.append(cv); g = cv.getContext('2d'); size(); addEventListener('resize', size); }
function draw(b) {
  g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.scale(b.z, b.z * (0.4 + 0.6 * Math.abs(Math.cos(b.f)))); g.globalAlpha = Math.min(1, b.life / 25); g.fillStyle = b.c;
  if (b.k === 0) { g.beginPath(); for (let i = 0; i < 5; i++) { const a = i * 1.2566; g.ellipse(Math.cos(a) * 6, Math.sin(a) * 6, 5, 4, a, 0, 7); } g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 3, 0, 7); g.fill(); }
  else if (b.k === 1) { g.lineWidth = 5; g.strokeStyle = b.c; g.beginPath(); g.arc(0, 0, 7, 0, 7); g.stroke(); }
  else if (b.k === 2) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * 0.6283 - 1.57, r = i % 2 ? 4.5 : 11; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); }
  else g.fillRect(-8, -4, 16, 8);
  g.restore();
}
function loop() { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); const d = Math.min(devicePixelRatio || 1, 2); g.scale(d, d); bits = bits.filter((b) => b.life > 0 && b.y < innerHeight + 40); bits.forEach((b) => { b.vy += 0.16; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.r += b.w; b.f += 0.12; b.life--; draw(b); }); if (bits.length) requestAnimationFrame(loop); else run = false; }
export function burst(x = innerWidth / 2, y = innerHeight / 2, n = 26, power = 9) {
  init(); if (calm()) n = Math.min(n, 8);
  for (let i = 0; i < n && bits.length < 260; i++) { const a = Math.random() * 6.283, p = power * (0.4 + Math.random() * 0.8); bits.push({ x, y, vx: Math.cos(a) * p, vy: Math.sin(a) * p - power * 0.55, r: a, w: (Math.random() - 0.5) * 0.25, f: a, z: 0.8 + Math.random() * 0.8, c: COL[i % COL.length], k: i % 4, life: 80 + Math.random() * 40 }); }
  if (!run) { run = true; requestAnimationFrame(loop); }
}
function stage(cls, html, ms) { const n = el('div', cls, html); n.setAttribute('aria-hidden', 'true'); document.body.append(n); setTimeout(() => n.remove(), ms); }
export function rainbow() { if (calm()) return burst(); stage('rainbow', `<svg viewBox="0 0 200 104">${['#D7263D', '#FF7A1A', '#FFB400', '#1E9E5A', '#2B5BD7', '#8A3FC4'].map((c, i) => `<path pathLength="1" d="M${8 + i * 8} 104A${92 - i * 8} ${92 - i * 8} 0 0 1 ${192 - i * 8} 104" fill="none" stroke="${c}" stroke-width="8.4"/>`).join('')}</svg>`, 1900); }
export function flyby() { if (calm()) return burst(); stage('flyby', MITTU, 2300); let i = 0; const t = setInterval(() => { burst(innerWidth * (0.1 + i * 0.2), innerHeight * 0.4, 14, 6); if (++i > 4) clearInterval(t); }, 300); }
export function reward(streak, x, y) { if (streak && streak % 7 === 0) flyby(); else if (streak && streak % 4 === 0) { rainbow(); burst(x, y, 20); } else burst(x, y, 16 + Math.min(streak, 6) * 4, 7 + Math.min(streak, 5)); }
export function party() { let i = 0; const t = setInterval(() => { burst(innerWidth * Math.random(), innerHeight * (0.2 + Math.random() * 0.4), 24, 9); if (++i > 6) clearInterval(t); }, 260); }
