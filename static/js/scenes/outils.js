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
export function lueur(S, x, y, r, col, alpha) { const c = S.ctx, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = alpha; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore(); }
/** Vecteur (dx, dy) posé en (x, y), dy vers le haut ; étiquette au bout. */
export function vecteur(S, x, y, dx, dy, col, L, o) {
  o = o || {}; const n = Math.hypot(dx, dy); if (n < 3 * S.k) return;
  S.fleche(x, y, x + dx, y - dy, col, o.ep || 5);
  if (L) { const q = (o.ecart || 24) * S.k, c = o.cote || 0; S.place(L, x + dx * (o.a || 1) + (dx / n) * (c ? 0 : q) + (dy / n) * c * q, y - dy * (o.a || 1) - (dy / n) * (c ? 0 : q) + (dx / n) * c * q, 'c'); }
}
const suite = (a, b, p) => { if (Array.isArray(p)) return p; const L = []; for (let x = Math.ceil(a / p - 1e-9) * p; x <= b + 1e-9 * Math.abs(p); x += p) L.push(Math.abs(x) < 1e-12 ? 0 : x); return L; };
const dec = (p) => (Array.isArray(p) ? 1 : Math.max(0, -Math.floor(Math.log10(p) + 1e-9)));
/** Graphe : z zone extérieure ; o = { xm, xM, ym, yM, px, py (pas ou liste), nx, ny (noms), fx, fy (écriture des graduations), cy } */
export function graphe(S, z, o) {
  const k = S.k, ml = (o.ml === undefined ? 50 : o.ml) * k, mb = (o.mb === undefined ? 34 : o.mb) * k, mt = (o.mt === undefined ? 32 : o.mt) * k, mr = (o.mr === undefined ? 14 : o.mr) * k;
  const x0 = z.x + ml, x1 = z.x + z.w - mr, y1 = z.y + mt, y0 = z.y + z.h - mb, X = (v) => x0 + (v - o.xm) / (o.xM - o.xm) * (x1 - x0), Y = (v) => y0 - (v - o.ym) / (o.yM - o.ym) * (y0 - y1);
  const fx = o.fx || ((v) => fmt(v, dec(o.px))), fy = o.fy || ((v) => fmt(v, dec(o.py))), t = o.taille || 17;
  if (o.px) suite(o.xm, o.xM, o.px).forEach((v) => { S.ligne(X(v), y0, X(v), y1, ENCRE, 1, 0.12); S.texte(fx(v), X(v), y0 + 17 * k, t, encre(0.78), 'center', false); });
  if (o.py) suite(o.ym, o.yM, o.py).forEach((v) => { S.ligne(x0, Y(v), x1, Y(v), ENCRE, 1, 0.12); S.texte(fy(v), x0 - 9 * k, Y(v), t, encre(0.78), 'right', false); });
  const ya = o.axe0 && o.ym < 0 ? Y(0) : y0; S.ligne(x0, ya, x1, ya, ENCRE, 2, 0.85); S.ligne(x0, y0, x0, y1 - 6 * k, ENCRE, 2, 0.85);
  if (o.nx) S.texte(o.nx, x1, y0 - 14 * k, 19, encre(0.9), 'right'); if (o.ny) S.texte(o.ny, x0 + 4 * k, y1 - 18 * k, 19, o.cy || encre(0.9), 'left');
  return { X, Y, x0, x1, y0, y1,
    courbe(f, col, ep, a, b, q) { a = a === undefined ? o.xm : a; b = b === undefined ? o.xM : b; const p = [], n = 160; for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n; p.push([X(u), borne(Y(f(u)), y1 - 4 * k, y0 + 4 * k)]); } if (b > a) trace(S, p, col, ep, q); },
    point(x, y, col, r) { S.disque(X(x), Y(y), (r || 7) * k, col, CLAIR ? '#fff' : '#fff', 1, 2); },
    reperes(x, y, col) { S.ligne(X(x), y0, X(x), Y(y), col, 2, 0.8, 7); S.ligne(x0, Y(y), X(x), Y(y), col, 2, 0.8, 7); } };
}
/** Phase qui avance avec le temps à une vitesse réglable, sans saut quand on change le réglage. */
export function phase() { let t0 = 0, p = 0; return (t, w) => { let d = t - t0; if (d < 0 || d > 0.3) d = 0; t0 = t; p += d * w; return p; }; }
