/* Personnages de profil, dessinés en mètres (taille 1,75 m) : personne(S, x, sol, s, options) ; s : pixels par mètre */
const joint = (a, b, l1, l2, dir) => { const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 0.01, d = Math.min(n, l1 + l2 - 0.004), h = (l1 * l1 - l2 * l2 + d * d) / (2 * d), e = Math.sqrt(Math.max(0, l1 * l1 - h * h)); return [a[0] + dx / n * h - dy / n * e * dir, a[1] + dy / n * h + dx / n * e * dir]; };
export const TENUES = {
  corail: { haut: '#F0776C', haut1: '#FFB0A6', haut2: '#B84F49', pant: '#3A4660', pant2: '#2A344A', chau: '#F4F7FA', peau: '#E9B48E', peau1: '#FFD9BC', chev: '#5A3B2A' },
  vert: { haut: '#46B98A', haut1: '#8FE3BE', haut2: '#2A7F5D', pant: '#4C4660', pant2: '#383348', chau: '#E9D7B8', peau: '#A9714A', peau1: '#CF9468', chev: '#241A17' }
};
/** sens : 1 s'il regarde à droite ; mains : [[u, v], [u, v]] (arrière, avant) en mètres depuis l'aplomb du corps ; regard : angle de la tête (rad, > 0 vers le bas) ; long : cheveux longs. */
export function personne(S, x, sol, s, o) {
  const c = S.ctx, P = o.tenue, H = [0, 0.86], N = [0.01, 1.42], E = [-0.005, 1.36], T = [0.045, 1.585], r = 0.118;
  const membre = (Q, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); Q.forEach((q, n) => (n ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.stroke(); };
  const jambe = (u, fonce) => { const a = [u, 0.1], k = joint(H, a, 0.387, 0.387, 1); membre([H, k], 0.165, fonce ? P.pant2 : P.pant); membre([k, a], 0.125, fonce ? P.pant2 : P.pant); c.fillStyle = fonce ? '#AEB8C2' : P.chau; c.beginPath(); c.moveTo(u - 0.07, 0.095); c.lineTo(u + 0.05, 0.095); c.quadraticCurveTo(u + 0.17, 0.075, u + 0.175, 0.005); c.lineTo(u - 0.075, 0.005); c.closePath(); c.fill(); };
  const bras = (m, fonce) => { const k = joint(E, m, 0.3, 0.29, -1), n = Math.hypot(m[0] - E[0], m[1] - E[1]), b = n > 0.585 ? [E[0] + (m[0] - E[0]) * 0.585 / n, E[1] + (m[1] - E[1]) * 0.585 / n] : m; membre([E, k, b], 0.098, fonce ? P.haut2 : P.haut); c.fillStyle = fonce ? P.peau : P.peau1; c.beginPath(); c.arc(m[0], m[1], 0.05, 0, 7); c.fill(); };
  c.save(); c.translate(x, sol); c.scale((o.sens || 1) * s, -s); if (o.alpha !== undefined) c.globalAlpha = o.alpha;
  bras(o.mains[0], true); jambe(-0.075, true); jambe(0.075, false);
  const w = 0.125, g = c.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, P.haut2); g.addColorStop(0.55, P.haut); g.addColorStop(1, P.haut1); c.fillStyle = g; c.beginPath(); c.moveTo(-w * 0.95, 0.78); c.bezierCurveTo(-w * 1.1, 1.0, -w * 1.2, 1.25, -w * 0.6, 1.41); c.quadraticCurveTo(0, 1.46, w * 0.65, 1.4); c.bezierCurveTo(w * 1.2, 1.25, w * 1.05, 1.0, w * 0.98, 0.78); c.quadraticCurveTo(0, 0.75, -w * 0.95, 0.78); c.fill();
  membre([[N[0], N[1] - 0.02], [T[0] - 0.02, T[1] - 0.06]], 0.085, P.peau);
  c.save(); c.translate(T[0], T[1]); c.rotate(-(o.regard || 0)); if (o.long) { c.fillStyle = P.chev; c.beginPath(); c.moveTo(-0.02, 0.11); c.bezierCurveTo(-0.2, 0.1, -0.17, -0.12, -0.15, -0.25); c.quadraticCurveTo(-0.06, -0.23, -0.02, -0.06); c.closePath(); c.fill(); }
  const pe = c.createRadialGradient(0.03, 0.03, 0.02, 0, 0, r); pe.addColorStop(0, P.peau1); pe.addColorStop(1, P.peau); c.fillStyle = pe; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.beginPath(); c.ellipse(r * 0.97, -0.012, 0.025, 0.019, 0, 0, 7); c.fill();
  c.fillStyle = P.chev; c.beginPath(); c.arc(-0.004, 0.012, r * 1.07, 0.32, Math.PI * 1.13); c.quadraticCurveTo(-0.045, 0.0, -0.03, 0.045); c.quadraticCurveTo(0.03, 0.075, 0.104, 0.05); c.closePath(); c.fill();
  c.fillStyle = '#26313D'; c.beginPath(); c.arc(0.064, 0.012, 0.0135, 0, 7); c.fill(); c.strokeStyle = '#8A4B3A'; c.lineWidth = 0.012; c.lineCap = 'round'; c.beginPath(); c.arc(0.06, -0.032, 0.033, Math.PI * 1.15, Math.PI * 1.8); c.stroke(); c.restore();
  bras(o.mains[1], false); c.restore();
}
