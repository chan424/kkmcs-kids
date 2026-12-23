// Answers the question on screen by pressing the real buttons.
const key = (t) => t.s ?? t.e;
export async function step(w, g, wrong) { const d = w.document, it = g.peek(), $ = (s) => [...d.querySelectorAll(s)]; if (!it) return; const c = (n) => n && n.click();
  if (wrong && it.t === 'pick') { const i = it.opts.findIndex((_, k) => k !== it.a && !$('.opt')[k]?.disabled); if (i >= 0) return c($('.opt')[i]); }
  switch (it.t) {
    case 'pick': return c($('.opt')[it.a]); case 'card': case 'tale': return c(d.querySelector('.go')); case 'count': if ($('.ct1:not(.on)').length) return $('.ct1:not(.on)').forEach(c); return c($('.opt').find((b) => b.textContent.trim() === String(it.n)));
    case 'type': [...String(it.ans)].forEach((k) => c(d.querySelector(`.key[data-k="${k}"]`))); return c(d.querySelector('.key.ok'));
    case 'order': { const full = $('.sl.full').length; const t = $('.tile'), i = it.tiles.findIndex((x, k) => !t[k].classList.contains('used') && key(x) === it.ans[full]); return c(t[i]); }
    case 'match': { const [A, B] = d.querySelectorAll('.match>div'); const face = [...A.children].findIndex((b) => !b.classList.contains('ok')); if (face < 0) return; for (const b of B.children) { if (b.classList.contains('ok')) continue; if (!A.children[face].classList.contains('sel') && !A.children[face].classList.contains('ok')) c(A.children[face]); if (A.children[face].classList.contains('ok')) break; c(b); if (b.classList.contains('ok')) break; } return; }
    case 'sort': { const k = $('.in span').length; return it.items[k] && c($('.bin')[it.items[k].bin]); } case 'jump': return c($('.lily')[it.ans]); case 'pay': { const left = it.n - +d.querySelector('.tot').textContent.slice(1), v = [10, 5, 2, 1].find((x) => x <= left); return v && c($('.coinb')[[1, 2, 5, 10].indexOf(v)]); }
    case 'memory': { const m = $('.mem:not(.up)'); if (!m.length) return; c(m[0]); return c(m.slice(1).find((b) => b.dataset.i === m[0].dataset.i)); }
    case 'dots': return c($('.dot:not(.on)')[0]); default: return g.auto(); } }
