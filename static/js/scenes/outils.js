/* Outils communs aux scènes. Toutes les longueurs sont en px de diapositive ; S.k agrandit textes et traits sur un petit écran. */
import { COUL, CLAIR, fmt, borne } from '../anim-newton.js';

export { fmt, borne, CLAIR };
export const ENCRE = CLAIR ? '#12305A' : '#FFFFFF';
export const C = CLAIR
  ? { pos: '#0076BA', vit: '#B45309', acc: '#1D8A2E', force: '#D92B4B', traj: '#C2257A', violet: '#6B46C1', orange: '#C2570C', rouge: '#D92B2B', bleu: '#0076BA', vert: '#1D8A2E', cyan: '#0E7490', rose: '#C2257A' }
  : { pos: '#56C1FF', vit: '#FFF056', acc: '#61D836', force: '#FF968D', traj: '#EB53A0', violet: '#B9A2FF', orange: '#FFB43F', rouge: '#FF6B6B', bleu: '#56C1FF', vert: '#7FE36A', cyan: '#5CE6E0', rose: '#FF7AB8' };
export const encre = (a) => (CLAIR ? 'rgba(18,48,90,' : 'rgba(255,255,255,') + a + ')';
export const doux = (x) => { x = borne(x, 0, 1); return x * x * (3 - 2 * x); };
export const part = (t, a, b) => borne((t - a) / (b - a), 0, 1);
export const large = (S) => S.W / S.H > 1.1;
export const sci = (x, n) => { if (!x) return '0'; const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / Math.pow(10, e); return fmt(m, n === undefined ? 1 : n) + ' × 10' + String(e).replace(/[-0-9]/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || '⁻'); };

/** Partage la zone libre en deux : côte à côte en paysage, l'une sous l'autre en portrait. r : part de la première. */
export function deux(S, r, ecart) {
  const z = S.zone, e = (ecart === undefined ? 30 : ecart) * S.k, m = 34 * S.k;
  if (large(S)) { const w = z.w - 2 * m - e; return [{ x: m, y: z.y, w: w * r, h: z.h }, { x: m + w * r + e, y: z.y, w: w * (1 - r), h: z.h }]; }
  const h = z.h - e; return [{ x: m / 2, y: z.y, w: z.w - m, h: h * r }, { x: m / 2, y: z.y + h * r + e, w: z.w - m, h: h * (1 - r) }];
}
/** Toute la zone libre, avec une marge. */
export const pleine = (S, m) => { const q = (m === undefined ? 34 : m) * S.k; return { x: q, y: S.zone.y, w: S.zone.w - 2 * q, h: S.zone.h }; };

/** Ligne brisée ou courbe, avec un halo de sa couleur. pts : [[x, y], …] */
export function trace(S, pts, col, ep, o) {
  o = o || {}; if (pts.length < 2) return; const c = S.ctx;
  c.save(); c.strokeStyle = col; c.lineWidth = ep * S.k; c.lineJoin = c.lineCap = 'round'; c.globalAlpha = o.alpha === undefined ? 1 : o.alpha;
  if (o.dash) { c.setLineDash([o.dash * S.k, o.dash * 0.8 * S.k]); c.lineCap = 'butt'; }
  if (o.lueur !== 0 && !o.dash && !CLAIR && c.globalAlpha > 0.5) { c.shadowColor = col; c.shadowBlur = (o.lueur || 8) * S.k; }
  c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (o.ferme) c.closePath();
  if (o.fond) { c.save(); c.shadowBlur = 0; c.globalAlpha = o.fondAlpha || 0.25; c.fillStyle = o.fond; c.fill(); c.restore(); } if (ep) c.stroke(); c.restore();
}
export function cercle(S, x, y, r, col, ep, o) { const p = []; for (let i = 0; i < 96; i++) p.push([x + r * Math.cos(i * Math.PI / 48), y + r * Math.sin(i * Math.PI / 48)]); trace(S, p, col, ep, Object.assign({ ferme: 1, lueur: 0 }, o)); }
/** Bille en relief. */
export function bille(S, x, y, r, col, alpha) {
  const c = S.ctx; c.save(); c.globalAlpha = alpha === undefined ? 1 : alpha; const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, '#fff'); g.addColorStop(0.28, col); g.addColorStop(1, col);
  c.beginPath(); c.arc(x, y, Math.max(0.5, r), 0, 7); c.fillStyle = g; c.fill(); c.globalAlpha *= 0.28; const h = c.createRadialGradient(x, y, r * 0.55, x, y, r); h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(1, '#000'); c.fillStyle = h; c.fill(); c.restore();
}
/** Halo lumineux. */
export function lueur(S, x, y, r, col, alpha) { const c = S.ctx, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, /^rgba/.test(col) ? col.replace(/[\d.]+\)$/, '0)') : 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = alpha; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore(); }
/** Vecteur (dx, dy) posé en (x, y), dy vers le haut ; étiquette au bout. */
export function vecteur(S, x, y, dx, dy, col, L, o) {
  o = o || {}; const n = Math.hypot(dx, dy); if (n < 3 * S.k) return;
  S.fleche(x, y, x + dx, y - dy, col, o.ep || 5);
  if (L) { const q = (o.ecart || 24) * S.k, c = o.cote || 0; S.place(L, x + dx * (o.a || 1) + (dx / n) * (c ? 0 : q) + (dy / n) * c * q, y - dy * (o.a || 1) - (dy / n) * (c ? 0 : q) + (dx / n) * c * q, 'c'); }
}
const suite = (a, b, p) => { if (Array.isArray(p)) return p; const L = []; for (let x = Math.ceil(a / p - 1e-9) * p; x <= b + 1e-9 * Math.abs(p); x += p) L.push(Math.abs(x) < 1e-12 ? 0 : x); return L; };
const dec = (p) => (Array.isArray(p) ? 1 : Math.max(0, -Math.floor(Math.log10(p) + 1e-9)));
/** Graphe : z zone extérieure ; o = { xm, xM, ym, yM, px, py (pas ou liste), nx, ny (noms), fx, fy (écriture des graduations), cy } */
/** Nom d'un axe : les symboles de grandeurs en italique, les mots et les unités en romain ; uC, E_c : la suite passe en indice ; ² ⁻¹ : en exposant. */
export function nomAxe(S, txt, x, y, taille, col, ancre) {
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', L = [], pose = (t, it) => t.split(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)/).forEach((q, i) => { if (q) L.push(i % 2 ? [q.replace(/./g, (c) => '0123456789+−'[SUP.indexOf(c)]), false, 1] : [q, it, 0]); });
  const m = /^(.*?)(\s*\([^)]*\))?$/.exec(txt), mots = m[1].split(/( +)/);
  mots.forEach((g) => { const u = /^u([A-Z])$/.exec(g), e = /^([A-Za-z])_(\w)$/.exec(g); if (u) L.push(['u', true, 0], [u[1], false, -1]); else if (e) L.push([e[1], true, 0], [e[2], false, -1]); else pose(g, /^[A-Za-zλσθτδρνα][⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]*$/.test(g) && !(g === 'a' && mots.length > 1)); });
  if (m[2]) { if (/\(t\)/.test(m[2])) L.push(['(', false, 0], ['t', true, 0], [')', false, 0]); else pose(m[2], false); } S.morceaux(L, x, y, taille, col, ancre);
}
/** Pointe d'axe en (x, y), dirigée vers (ux, uy). */
export function pointeAxe(S, x, y, ux, uy, col) { const c = S.ctx, l = 13 * S.k, e = 4.8 * S.k; c.save(); c.fillStyle = col || encre(0.9); c.beginPath(); c.moveTo(x + ux * l * 0.45, y + uy * l * 0.45); c.lineTo(x - ux * l * 0.55 - uy * e, y - uy * l * 0.55 + ux * e); c.lineTo(x - ux * l * 0.3, y - uy * l * 0.3); c.lineTo(x - ux * l * 0.55 + uy * e, y - uy * l * 0.55 - ux * e); c.closePath(); c.fill(); c.restore(); }
export function graphe(S, z, o) {
  const k = S.k, ml = (o.ml === undefined ? 50 : o.ml) * k, mb = (o.mb === undefined ? 34 : o.mb) * k, mt = (o.mt === undefined ? 32 : o.mt) * k, mr = (o.mr === undefined ? 14 : o.mr) * k;
  const x0 = z.x + ml, x1 = z.x + z.w - mr, y1 = z.y + mt, y0 = z.y + z.h - mb, X = (v) => x0 + (v - o.xm) / (o.xM - o.xm) * (x1 - x0), Y = (v) => y0 - (v - o.ym) / (o.yM - o.ym) * (y0 - y1);
  const fx = o.fx || ((v) => fmt(v, dec(o.px))), fy = o.fy || ((v) => fmt(v, dec(o.py))), t = o.taille || 17;
  if (o.px) suite(o.xm, o.xM, o.px).forEach((v) => { S.ligne(X(v), y0, X(v), y1, ENCRE, 1, 0.12); S.texte(fx(v), X(v), y0 + 17 * k, t, encre(0.78), 'center', false); });
  if (o.py) suite(o.ym, o.yM, o.py).forEach((v) => { S.ligne(x0, Y(v), x1, Y(v), ENCRE, 1, 0.12); S.texte(fy(v), x0 - 9 * k, Y(v), t, encre(0.78), 'right', false); });
  const ya = o.axe0 && o.ym < 0 ? Y(0) : y0; const xb = x1 + Math.min(14 * k, Math.max(4 * k, mr - 5 * k)), yh = y1 - 15 * k; S.ligne(x0, ya, xb, ya, ENCRE, 2, 0.85); S.ligne(x0, y0, x0, yh, ENCRE, 2, 0.85); pointeAxe(S, xb, ya, 1, 0); pointeAxe(S, x0, yh, 0, -1);
  if (o.nx) nomAxe(S, o.nx, x1, y0 - 15 * k, 20, encre(0.95), 'right'); if (o.ny) nomAxe(S, o.ny, x0 + 13 * k, y1 - 17 * k, 20, o.cy || encre(0.95), 'left');
  return { X, Y, x0, x1, y0, y1,
    courbe(f, col, ep, a, b, q) { a = a === undefined ? o.xm : a; b = b === undefined ? o.xM : b; const p = [], n = 160; for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n; p.push([X(u), borne(Y(f(u)), y1 - 4 * k, y0 + 4 * k)]); } if (b > a) trace(S, p, col, ep, q); },
    point(x, y, col, r) { S.disque(X(x), Y(y), (r || 7) * k, col, CLAIR ? '#fff' : '#fff', 1, 2); },
    reperes(x, y, col) { S.ligne(X(x), y0, X(x), Y(y), col, 2, 0.8, 7); S.ligne(x0, Y(y), X(x), Y(y), col, 2, 0.8, 7); } };
}
/** Phase qui avance avec le temps à une vitesse réglable, sans saut quand on change le réglage. */
export function phase() { let t0 = 0, p = 0; return (t, w) => { let d = t - t0; if (d < 0 || d > 0.3) d = 0; t0 = t; p += d * w; return p; }; }
/** Valeur affichée qui rejoint en douceur la valeur demandée. */
export function glisse(vit) { let v = null, t0 = 0; return (but, t) => { const d = borne(t - t0, 0, 0.1); t0 = t; if (v === null) v = but; v += (but - v) * (1 - Math.exp(-d * (vit || 7))); if (Math.abs(but - v) < 1e-4 * (1 + Math.abs(but))) v = but; return v; }; }
/** Couleur d'une radiation (longueur d'onde en nm) → [r, v, b] de 0 à 255. */
export function spectre(l) {
  let r = 0, v = 0, b = 0; if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { v = (l - 440) / 50; b = 1; } else if (l < 510) { v = 1; b = (510 - l) / 20; } else if (l < 580) { r = (l - 510) / 70; v = 1; } else if (l < 645) { r = 1; v = (645 - l) / 65; } else r = 1;
  const f = l < 380 || l > 780 ? 0 : l < 420 ? 0.35 + 0.65 * (l - 380) / 40 : l > 700 ? 0.35 + 0.65 * (780 - l) / 80 : 1; return [r, v, b].map((x) => Math.round(255 * Math.pow(borne(x, 0, 1) * f, 0.8)));
}
export const rvb = (c, a) => 'rgba(' + c.join(',') + ',' + (a === undefined ? 1 : a) + ')';
/** Image calculée point par point : f(i, j, pixel) remplit pixel[0..3] ; w × h petits, agrandie dans la zone (x, y, W, H). */
export function image(S, mem, w, h, x, y, W, H, f) {
  if (!mem.c || mem.c.width !== w || mem.c.height !== h) { mem.c = document.createElement('canvas'); mem.c.width = w; mem.c.height = h; mem.x = mem.c.getContext('2d'); mem.d = mem.x.createImageData(w, h); }
  const D = mem.d.data; for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) f(i, j, D, k); mem.x.putImageData(mem.d, 0, 0); S.ctx.save(); S.ctx.imageSmoothingEnabled = true; S.ctx.imageSmoothingQuality = 'high'; S.ctx.drawImage(mem.c, x, y, W, H); S.ctx.restore();
}
/** Bécher rempli jusqu'à la fraction n (0 à 1), couleur de la solution ; (x, y) : milieu du fond. */
export function becher(S, x, y, w, h, n, col) {
  const c = S.ctx, k = S.k, e = w * 0.08; c.save(); c.beginPath(); c.moveTo(x - w / 2, y - h * n); c.lineTo(x - w / 2, y - e); c.quadraticCurveTo(x - w / 2, y, x - w / 2 + e, y); c.lineTo(x + w / 2 - e, y); c.quadraticCurveTo(x + w / 2, y, x + w / 2, y - e); c.lineTo(x + w / 2, y - h * n); c.closePath(); c.fillStyle = col; c.fill(); c.beginPath(); c.ellipse(x, y - h * n, w / 2, w * 0.045, 0, 0, 7); c.fillStyle = 'rgba(255,255,255,.28)'; c.fill();
  c.strokeStyle = encre(0.85); c.lineWidth = 3 * k; c.lineJoin = c.lineCap = 'round'; c.beginPath(); c.moveTo(x - w / 2 - e, y - h - e * 0.6); c.lineTo(x - w / 2, y - h); c.lineTo(x - w / 2, y - e); c.quadraticCurveTo(x - w / 2, y, x - w / 2 + e, y); c.lineTo(x + w / 2 - e, y); c.quadraticCurveTo(x + w / 2, y, x + w / 2, y - e); c.lineTo(x + w / 2, y - h); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 4 * k; c.beginPath(); c.moveTo(x - w / 2 + e * 1.3, y - h * 0.85); c.lineTo(x - w / 2 + e * 1.3, y - h * 0.2); c.stroke(); c.restore();
}
/** Burette au-dessus d'un bécher : z zone, v fraction versée, coule : goutte en cours ; renvoie la zone du liquide. */
export function titrage(S, z, v, colB, colT, t, coule) {
  const c = S.ctx, k = S.k, x = z.x + z.w / 2, w = Math.min(z.w * 0.72, z.h * 0.42), h = z.h * 0.32, y = z.y + z.h - 8 * k, L = z.h * 0.46, lb = Math.max(12 * k, z.h * 0.034), y0 = z.y + 4 * k; const n = 0.52 + 0.2 * v;
  S.rect(x - lb / 2, y0 + L * (0.04 + 0.86 * v), lb, L * (0.96 - 0.86 * v), colT); c.save(); c.strokeStyle = encre(0.85); c.lineWidth = 2.4 * k; c.beginPath(); c.moveTo(x - lb / 2, y0); c.lineTo(x - lb / 2, y0 + L); c.lineTo(x - lb * 0.16, y0 + L + lb * 0.9); c.lineTo(x - lb * 0.16, y0 + L + lb * 2.2); c.moveTo(x + lb / 2, y0); c.lineTo(x + lb / 2, y0 + L); c.lineTo(x + lb * 0.16, y0 + L + lb * 0.9); c.lineTo(x + lb * 0.16, y0 + L + lb * 2.2); c.stroke(); c.restore();
  for (let i = 0; i <= 20; i++) S.ligne(x + lb / 2, y0 + L * (0.04 + 0.86 * i / 20), x + lb / 2 - lb * (i % 5 ? 0.35 : 0.6), y0 + L * (0.04 + 0.86 * i / 20), ENCRE, 1.3, 0.7); S.rect(x - lb * 0.75, y0 + L + lb * 0.75, lb * 1.5, lb * 0.5, '#FF7A85', null, 3 * k);
  becher(S, x, y, w, h, n, colB); if (coule) { const q = (t * 2.4) % 1, a = y0 + L + lb * 2.4, b = y - h * n; S.disque(x, a + (b - a) * q * q, lb * 0.26, colT); } return { x: x - w / 2, y: y - h * n, w, h: h * n };
}
export const mel = (a, b, u) => { u = borne(u, 0, 1); return a.map((v, i) => v + (b[i] - v) * u); };
/** Phrase en bloc compact, centrée : lignes équilibrées, jamais coupées après un petit mot. y : milieu du bloc ; renvoie sa hauteur. */
export function bloc(S, txt, x, y, taille, col, lmax) {
  const c = S.ctx, k = S.k, M = txt.replace(/(^|[ \u00a0(])(le|la|les|un|une|des|du|de|à|au|aux|en|et|ou|par|sur|est|sont|se|ne|il|elle|deux|qui|que|son|sa|liaisons?) (?=\S)/gi, '$1$2\u00a0').replace(/(^|[ \u00a0(])(le|la|les|un|une|des|du|de|à|au|aux|en|et|ou|par|sur|est) (?=\S)/gi, '$1$2\u00a0').split(' '), h = taille * 1.3 * k;
  c.save(); c.font = taille * k + 'px "Times New Roman", serif'; const larg = (s) => c.measureText(s).width, couper = (w) => { const L = []; let l = ''; M.forEach((m) => { const e = l ? l + ' ' + m : m; if (l && larg(e) > w) { L.push(l); l = m; } else l = e; }); L.push(l); return L; }; const n = couper(lmax).length; let a = lmax / 3, b = lmax; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; if (couper(m).length > n) a = m; else b = m; } const L = couper(b); c.restore();
  L.forEach((l, i) => S.texte(l, x, y + (i - (L.length - 1) / 2) * h, taille, col, 'center', false)); return L.length * h;
}
