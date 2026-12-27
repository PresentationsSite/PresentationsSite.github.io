/* Chapitres « Son » et « Effet Doppler » */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, lueur, vecteur, graphe, phase, glisse, spectre as teinte, rvb, fmt, borne, sci } from './outils.js';

function hautParleur(S, x, y, h, d) { const c = S.ctx; S.rect(x - h * 0.42, y - h * 0.22, h * 0.24, h * 0.44, '#5B6B7E', ENCRE, 4 * S.k); c.save(); c.translate(x + d, y); c.beginPath(); c.moveTo(-h * 0.2, -h * 0.18); c.lineTo(0, -h * 0.5); c.lineTo(0, h * 0.5); c.lineTo(-h * 0.2, h * 0.18); c.closePath(); const g = c.createLinearGradient(-h * 0.2, 0, 0, 0); g.addColorStop(0, '#3C4A5A'); g.addColorStop(1, '#9FB0C2'); c.fillStyle = g; c.fill(); c.strokeStyle = ENCRE; c.lineWidth = 2 * S.k; c.stroke(); c.restore(); }

/* Onde sonore : les couches d'air oscillent sur place, la perturbation avance */
function onde() {
  const P = [], ph = phase(); for (let i = 0; i < 620; i++) P.push([(i * 0.6180339887 + 0.02 * Math.sin(i * 12.9)) % 1, (i * 0.7548776662 + 0.03 * Math.sin(i * 78.2)) % 1].map((v) => (v + 1) % 1));
  return {
    alt: 'Des particules d\'air oscillent autour de leur position tandis que l\'onde sonore se propage ; en dessous, la surpression', auto: 1, duree: 3600, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'A', label: 'Amplitude', min: 0, max: 1, pas: 0.05, val: 0.65, fmt: () => '' }); S.curseur(S.groupe(), { cle: 'f', label: 'Fréquence', min: 0.6, max: 2, pas: 0.05, val: 1, fmt: () => '' }); },
    dessiner(S, t) {
      const z = pleine(S, 20), k = S.k, f = S.v.f, x0 = z.x + 100 * k, w = z.w - 104 * k, h = z.h * 0.62, w0 = 2 * Math.PI, q = ph(t, 2.6 * f), n = 2.6 * f, dep = (u) => S.v.A * w * 0.021 / Math.sqrt(f) * Math.sin(q - w0 * n * u), yc = z.y + h / 2; hautParleur(S, x0 - 26 * k, yc, Math.min(h * 0.7, 165 * k), dep(0));
      P.forEach((p) => { S.disque(x0 + p[0] * w + dep(p[0]), z.y + p[1] * h, 3.4 * k, C.pos, null, 0.8); }); const u = 0.5, x = x0 + u * w; S.ligne(x, z.y, x, z.y + h, C.traj, 2, 0.6, 7); lueur(S, x + dep(u), yc, 34 * k, 'rgba(255,122,184,.6)', 1); bille(S, x + dep(u), yc, 11 * k, C.traj);
      const yg = z.y + h + (z.h - h) * 0.56, a = (z.h - h) * 0.34 * S.v.A, L = []; for (let i = 0; i <= 240; i++) L.push([x0 + w * i / 240, yg - a * Math.cos(q - w0 * n * i / 240)]); S.ligne(x0, yg, x0 + w, yg, ENCRE, 1.8, 0.6); trace(S, L, C.vit, 4.5); S.texte('surpression', x0 - 8 * k, yg, 20, C.vit, 'right');
    }
  };
}

/* Onde sonore circulaire : une sphère qui pulse, chaque particule oscille le long de son rayon */
function rond() {
  let pt = null; const N = 5400, P = [], ph = phase(); for (let i = 0; i < 100; i++) for (let j = 0; j < 54; j++) P.push([((i + Math.random()) / 100 - 0.5) * 1.12, ((j + Math.random()) / 54 - 0.5) * 1.12]); for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [P[i], P[j]] = [P[j], P[i]]; }
  return {
    alt: 'Une sphère pulse : des couches d\'air comprimées et dilatées s\'éloignent en cercles, tandis que chaque particule, comme celles en rouge, oscille autour de sa position', auto: 1, duree: 3600, garder: 1, sansTemps: 1, haut: 0, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'A', label: 'Amplitude', min: 0, max: 1, pas: 0.05, val: 0.65, fmt: () => '' }); S.curseur(S.groupe(), { cle: 'f', label: 'Fréquence', min: 0.6, max: 2, pas: 0.05, val: 1, fmt: () => '' }); },
    dessiner(S, t) {
      const c = S.ctx, k = S.k, D = Math.max(S.W, S.H), u = Math.min(D / 1280, S.W / 560), x0 = S.W / 2, y0 = S.zone.y + S.zone.h / 2 + 6 * k, f = S.v.f, l = 170 * u / f, R0 = 62 * u, A = S.v.A * 0.215 * l, q = ph(t, 3.1 * f), dep = (r) => A * Math.pow(R0 / r, 0.12) * Math.sin(q - 2 * Math.PI * (r - R0) / l), rp = 2.3 * Math.max(1, u * 0.95) * Math.min(k, 1.35);
      const L = Math.max(x0, S.W - x0) * 2, H = Math.max(y0, S.H - y0) * 2, n = Math.min(N, Math.round(N * (S.W * S.H) / (1280 * 720 * u * u))), pose = (i) => { const x = P[i][0] * L, y = P[i][1] * H, r = Math.hypot(x, y); if (r < R0 + 1) return null; const m = 1 + dep(r) / r; return [x0 + x * m, y0 + y * m]; };
      const g = Math.max(2, Math.round(rp * 4)); if (!pt || pt.width !== g) { pt = document.createElement('canvas'); pt.width = pt.height = g; const d = pt.getContext('2d'); d.fillStyle = C.pos; d.beginPath(); d.arc(g / 2, g / 2, g / 2 - 0.5, 0, 6.2832); d.fill(); }   /* une pastille dessinée une fois, puis recopiée */
      c.save(); c.globalAlpha = 0.85; for (let i = 50; i < n; i++) { const p = pose(i); if (!p || p[0] < -5 || p[0] > S.W + 5 || p[1] < -5 || p[1] > S.H + 5) continue; c.drawImage(pt, p[0] - rp, p[1] - rp, 2 * rp, 2 * rp); } c.globalAlpha = 1; c.fillStyle = C.rouge; c.shadowColor = C.rouge; c.shadowBlur = 9 * k; c.beginPath(); for (let i = 0; i < 50; i++) { const p = pose(i); if (!p) continue; c.moveTo(p[0] + rp * 1.7, p[1]); c.arc(p[0], p[1], rp * 1.7, 0, 6.2832); } c.fill(); c.restore();
      bille(S, x0, y0, R0 + dep(R0), '#8E9AA6');
    }
  };
}

/* N sources identiques : l'intensité est multipliée, le niveau augmente à peine */
function src() {
  let N = 1, sortie; const gI = glisse(6), gL = glisse(6), put = (S, n) => { N = borne(n, 1, 100); S.redessiner(); };
  return {
    alt: 'Des trompettes identiques : l\'intensité sonore est proportionnelle à leur nombre, le niveau en décibels augmente de 3 dB à chaque doublement', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { const g = S.groupe('Trompettes'); [['÷ 2', () => Math.max(1, Math.round(N / 2))], ['+ 1', () => N + 1], ['× 2', () => N * 2], ['× 10', () => N * 10], ['une seule', () => 1]].forEach((b) => S.bouton(g, b[0], () => put(S, b[1]()))); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.5, 50), k = S.k, i = gI(N, t), L = gL(60 + 10 * Math.log10(N), t), col = N <= 4 ? 2 : N <= 20 ? 5 : 10, lig = Math.ceil(N / col), d = Math.min(A.w / col, (A.h - 40 * k) / Math.max(lig, 2)), x0 = A.x + (A.w - d * Math.min(col, N)) / 2, y0 = A.y + (A.h - d * lig) / 2;
      for (let n = 0; n < N; n++) trompette(x0 + (n % col + 0.5) * d, y0 + (Math.floor(n / col) + 0.5) * d, d * 0.8, t + n * 0.37);
      const w = Math.min(120 * k, B.w * 0.28), h = B.h - 84 * k, yb = B.y + 44 * k + h; [[B.x + B.w * 0.27, i / 100, C.orange, 'Intensité', '× ' + (N < 10 && i % 1 > 0.05 ? fmt(i, 1) : Math.round(i))], [B.x + B.w * 0.75, L / 100, C.pos, 'Niveau', fmt(L, L % 1 > 0.04 ? 1 : 0) + ' dB']].forEach((q) => { S.rect(q[0] - w / 2, yb - h, w, h, encre(0.06), encre(0.3), 10 * k); const g = S.ctx.createLinearGradient(0, yb - h, 0, yb); g.addColorStop(0, q[2]); g.addColorStop(1, 'rgba(120,130,150,.6)'); S.rect(q[0] - w / 2, yb - h * q[1], w, h * q[1], g, null, 10 * k); S.texte(q[4], q[0], yb - h - 24 * k, 32, q[2], 'center', false); S.texte(q[3], q[0], yb + 24 * k, 23, encre(0.9), 'center', false); });
      function trompette(x, y, s, u) { const c = S.ctx; c.save(); c.translate(x, y); c.lineCap = 'round'; c.strokeStyle = '#FFC93C'; c.fillStyle = '#FFC93C'; c.lineWidth = s * 0.055; c.beginPath(); c.moveTo(-s * 0.42, 0); c.lineTo(s * 0.2, 0); c.stroke(); c.beginPath(); c.moveTo(s * 0.14, -s * 0.035); c.quadraticCurveTo(s * 0.32, -s * 0.05, s * 0.38, -s * 0.2); c.lineTo(s * 0.38, s * 0.2); c.quadraticCurveTo(s * 0.32, s * 0.05, s * 0.14, s * 0.035); c.fill(); c.beginPath(); c.roundRect(-s * 0.22, 0, s * 0.34, s * 0.16, s * 0.07); c.stroke(); for (let j = 0; j < 3; j++) c.fillRect(-s * 0.18 + j * s * 0.1, -s * 0.13, s * 0.045, s * 0.13); if (N <= 20) for (let j = 0; j < 2; j++) { const p = (u * 0.9 + j / 2) % 1; c.globalAlpha = 0.6 * (1 - p); c.lineWidth = 2 * S.k; c.beginPath(); c.arc(s * 0.3, 0, s * (0.16 + 0.22 * p), -0.7, 0.7); c.stroke(); } c.restore(); }
    }
  };
}

/* Deux sources de niveaux différents : on additionne les intensités, pas les décibels */
function niveaux() {
  const ga = glisse(), gb = glisse();
  return {
    alt: 'Deux sources sonores : leurs intensités s\'additionnent, leurs niveaux non', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'Machine A', min: 60, max: 100, pas: 1, val: 83, fmt: (x) => x + ' dB' }); S.curseur(S.groupe(), { cle: 'b', label: 'Machine B', min: 60, max: 100, pas: 1, val: 80, fmt: (x) => x + ' dB' }); },
    dessiner(S, t) {
      const z = pleine(S, 60), k = S.k, a = ga(S.v.a, t), b = gb(S.v.b, t), Ia = Math.pow(10, a / 10), Ib = Math.pow(10, b / 10), L = 10 * Math.log10(Ia + Ib), h = Math.min(78 * k, z.h * 0.16), x = z.x, w = z.w, y = z.y + z.h * 0.1, pa = Ia / (Ia + Ib) * w;
      S.texte('Les intensités s\'additionnent', x, y - 22 * k, 25, encre(0.9), 'left', false); S.rect(x, y, pa, h, C.pos, null, 8 * k); S.rect(x + pa, y, w - pa, h, C.orange, null, 8 * k); if (pa > 44 * k) S.texte('A', x + pa / 2, y + h / 2, 30, '#10151a', 'center', false); if (w - pa > 44 * k) S.texte('B', x + pa + (w - pa) / 2, y + h / 2, 30, '#10151a', 'center', false);
      const y2 = y + h + z.h * 0.17, e = (z.y + z.h - y2) / 3, hb = e * 0.68, X = (l) => x + 150 * k * (large(S) ? 1 : 0.6) + (l - 50) / 55 * (w - 150 * k * (large(S) ? 1.5 : 1.3)); S.texte('… pas les niveaux', x, y2 - 22 * k, 25, encre(0.9), 'left', false); [[a, C.pos, 'A'], [b, C.orange, 'B'], [L, C.traj, 'A et B']].forEach((q, i) => { const yy = y2 + i * e; S.texte(q[2], X(50) - 16 * k, yy + hb / 2, 26, q[1], 'right', false); S.rect(X(50), yy, X(q[0]) - X(50), hb, q[1], null, 7 * k); S.texte(fmt(q[0], i === 2 ? 1 : 0) + ' dB', X(q[0]) - 14 * k, yy + hb / 2, 27, '#10151a', 'right', false); }); S.ligne(X(L), y2 - 4 * k, X(L), z.y + z.h, C.traj, 2, 0.8, 7);
    }
  };
}

/* S'éloigner d'une source : l'énergie se répartit sur une sphère de plus en plus grande */
function dist() {
  let sortie; const g = glisse(8), P0 = 0.01;
  return {
    alt: 'Une source sonore émet des ondes sphériques ; à une distance deux fois plus grande, l\'intensité est quatre fois plus faible et le niveau baisse de 6 dB', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    glisser: { prise(S, x, y) { return Math.abs(x - S.ear) < 60 * S.k; }, deplacer(S, x) { S.regler('d', borne((x - S.sx) / S.me, 1, 16)); } },
    construire(S) { S.curseur(S.groupe(), { cle: 'd', label: 'Distance d', min: 1, max: 16, pas: 0.1, val: 2, fmt: (x) => fmt(x) + ' m' }); const q = S.groupe(); S.bouton(q, 'd ÷ 2', () => S.regler('d', Math.max(1, S.v.d / 2))); S.bouton(q, 'd × 2', () => S.regler('d', Math.min(16, S.v.d * 2))); },
    dessiner(S, t) {
      const z = pleine(S, 40), k = S.k, d = g(S.v.d, t), m = (z.w - 130 * k) / 16.5, sx = z.x + 50 * k, cy = z.y + z.h * 0.6, I = P0 / (4 * Math.PI * d * d), L = 10 * Math.log10(I / 1e-12); S.sx = sx; S.me = m;
      S.ctx.save(); S.ctx.beginPath(); S.ctx.rect(0, 0, S.W, z.y + z.h); S.ctx.clip(); for (let i = 0; i < 9; i++) { const r = ((t * 1.9 + i * 2) % 18); cercle(S, sx, cy, r * m, C.pos, 4.5, { alpha: borne(1.5 / (r + 0.4), 0.05, 0.9) }); } cercle(S, sx, cy, d * m, C.vit, 2.5, { alpha: 0.8, dash: 9 }); S.ctx.restore();
      lueur(S, sx, cy, 60 * k, 'rgba(255,122,184,.6)', 1); bille(S, sx, cy, 17 * k, C.traj); const x = sx + d * m; S.ear = x; S.ligne(sx + 20 * k, cy, x - 26 * k, cy, C.vit, 2.5, 0.9); S.texte('d = ' + fmt(d, 1) + ' m', (sx + x) / 2 + 4 * k, cy + (d > 3 ? 22 : 62) * k, 25, C.vit, 'center', false); oreille(x, cy, 46 * k);
      const X = x > S.W * 0.62 ? x - 150 * k : x + 70 * k; S.texte(fmt(L, 0) + ' dB', borne(X, 60 * k, S.W - 190 * k), z.y + z.h * 0.17, 54, C.pos, 'left', false); S.texte('I = ' + sci(I, 1) + ' W·m⁻²', borne(X, 60 * k, S.W - 250 * k), z.y + z.h * 0.17 + 48 * k, 24, encre(0.85), 'left', false);
      function oreille(x, y, h) { const c = S.ctx; c.save(); c.translate(x, y); c.scale(h / 40, h / 40); c.lineWidth = 3.4; c.lineCap = 'round'; c.strokeStyle = '#8A5A3C'; c.fillStyle = '#F2C9A5'; c.beginPath(); c.moveTo(-3, 38); c.bezierCurveTo(-14, 34, -10, 20, -14, 8); c.bezierCurveTo(-26, -22, -4, -42, 14, -34); c.bezierCurveTo(32, -26, 26, 0, 14, 10); c.bezierCurveTo(8, 16, 10, 34, -3, 38); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-6, 4); c.bezierCurveTo(-14, -16, 0, -28, 10, -22); c.bezierCurveTo(20, -14, 12, 0, 4, 2); c.bezierCurveTo(-2, 6, 2, 14, -4, 22); c.stroke(); c.restore(); }
    }
  };
}

/* La même énergie sur 1, 4 puis 9 carreaux */
function cone() {
  /* 72 points au hasard, deux par case d'une grille 6 × 6 : 18 dans chaque quart et 8 dans chaque neuvième du carreau, sans se toucher */
  const PT = [], L = {}; { let g = 20261; const al = () => (g = (g * 48271) % 2147483647) / 2147483647; for (let n = 0; n < 72; n++) { const c = n % 36; let m = null, dm = -1; for (let e = 0; e < 7; e++) { const p = [((c % 6) + 0.08 + 0.84 * al()) / 6 - 0.5, (Math.floor(c / 6) + 0.08 + 0.84 * al()) / 6 - 0.5], d = PT.length ? Math.min(...PT.map((q) => Math.hypot(q[0] - p[0], q[1] - p[1]))) : 1; if (d > 0.05 || d > dm) { m = p; dm = d; if (d > 0.05) break; } } PT.push(m); } }
  return {
    alt: 'La même énergie se répartit sur un carreau à la distance d, quatre à 2d, neuf à 3d', duree: 6.5, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT(t) { return 'd = ' + fmt(this.d(t), 1) + ' d₀'; }, d: (t) => 1 + doux(part(t, 0.8, 2.6)) + doux(part(t, 3.6, 5.6)),
    construire(S) { [1, 2, 3].forEach((n) => { L[n] = S.etiquette(n > 1 ? 'I_0/' + n * n : 'I_0', C.vit, large(S) ? 46 : 36, n > 1 ? 'I₀/' + n * n : 'I₀'); }); },
    dessiner(S, t) {
      const z = pleine(S, 40), k = S.k, D = this.d(t), H = Math.min((z.h - 120 * k) / 3.72, (z.w - 60 * k) / 4.3), dx = Math.min((z.w - 60 * k - 0.9 * H) / 3, H * 2.55), ox = z.x + 24 * k + Math.max(0, z.w - 60 * k - 0.9 * H - 3 * dx) / 2, oy = z.y + 62 * k + 1.86 * H + Math.max(0, z.h - 120 * k - 3.72 * H) * 0.4, W = (d, a, b) => [ox + d * dx + a * d * H * 0.6, oy - b * d * H + a * d * H * 0.24], quad = (d) => [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map((q) => W(d, q[0], q[1]));
      quad(3).forEach((p) => S.ligne(ox, oy, p[0], p[1], ENCRE, 1.8, 0.4, 7)); [1, 2, 3].forEach((n) => { trace(S, quad(n), ENCRE, 1.8, { ferme: 1, alpha: 0.35, lueur: 0 }); const p = W(n, 0, -0.5); S.texte(n > 1 ? n + ' d₀' : 'd₀', p[0], p[1] + 34 * k, 25, encre(0.85), 'center', false); });
      trace(S, quad(D), C.pos, 3.5, { ferme: 1, fond: C.pos, fondAlpha: 0.2 }); const n = Math.round(D); for (let i = 1; i < n; i++) { const a = -0.5 + i / n, al = 1 - Math.min(1, Math.abs(D - n) * 6); if (al > 0) { const p = W(D, a, -0.5), q = W(D, a, 0.5), r = W(D, -0.5, a), s = W(D, 0.5, a); S.ligne(p[0], p[1], q[0], q[1], C.pos, 2.5, al); S.ligne(r[0], r[1], s[0], s[1], C.pos, 2.5, al); } }
      PT.forEach((p) => { const q = W(D, p[0], p[1]); S.disque(q[0], q[1], Math.min(4.2 * k, H * 0.036), C.vit); }); lueur(S, ox, oy, 60 * k, 'rgba(255,240,86,.6)', 1); bille(S, ox, oy, 15 * k, C.vit); [1, 2, 3].forEach((m) => { const vu = D > m - 0.03, p = W(m, 0, 0.5), h = W(m, -0.5, 0.5), o = L[m].el || L[m]; if (o.style) o.style.visibility = vu ? 'visible' : 'hidden'; S.place(L[m], p[0] - (m === 3 ? 0 : 0.12 * m * H), vu ? h[1] - (large(S) ? 34 : 28) * k - (m < 3 ? 0.075 * m * H : 0) : -500 * k, 'c'); });
    }
  };
}

/* Effet Doppler : les crêtes se resserrent devant la source */
function fronts() {
  const T0 = 0.62, N = 17; let sortie;
  return {
    alt: 'Une source en mouvement émet des crêtes circulaires ; elles se resserrent devant elle et s\'écartent derrière', duree: 8, auto: 1, boucle: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { S.curseur(S.groupe(), { cle: 'v', label: 'Vitesse de la source', min: 0, max: 0.8, pas: 0.02, val: 0.44, fmt: (x) => (x ? fmt(x, 2) + ' c' : 'immobile') }); sortie = S.sortie(S.groupe()); sortie.style.minWidth = '24ch'; },
    dessiner(S, t) {
      const z = pleine(S, 24), k = S.k, v = S.v.v, cc = z.w / 5.6, cy = z.y + z.h / 2, L = z.w - 190 * k, x0 = S.W / 2 - (v ? Math.min(L / 2, v * cc * 4) : 0), pos = (u) => x0 + v * cc * u, c = S.ctx; c.save(); c.beginPath(); c.rect(0, 0, S.W, z.y + z.h + 6 * k); c.clip();
      for (let i = 0; i < 30; i++) { const te = i * T0 * 0.8 - 6; if (te > t) break; const r = cc * (t - te); if (r > S.W * 1.1) continue; const x = te < 0 ? x0 + v * cc * te : pos(te); cercle(S, x, cy, r, C.pos, 3.2, { alpha: borne(1.05 - r / (S.W * 0.8), 0.12, 0.95) }); } c.restore();
      const x = pos(t), xa = S.W - 46 * k, xb = 46 * k; [[xa, 'A', C.orange], [xb, 'B', C.violet]].forEach((q) => { S.disque(q[0], cy, 21 * k, q[2], '#fff', 1, 2.4); S.texte(q[1], q[0], cy + 1 * k, 26, '#10151a', 'center', false); }); if (v) vecteur(S, x, cy, 60 * k + v * 90 * k, 0, C.vit, null, { ep: 6 }); lueur(S, x, cy, 44 * k, 'rgba(255,122,184,.6)', 1); bille(S, x, cy, 15 * k, C.traj);
      sortie.innerHTML = 'reçu en A : <b>' + fmt(1 / (1 - v), 2) + ' f</b> &nbsp; en B : <b>' + fmt(1 / (1 + v), 2) + ' f</b>';
    }
  };
}

/* Effet Doppler à l'oreille : un bip à chaque crête qui atteint le récepteur ; la frise compare les crêtes émises et reçues */
function bips() {
  const CE = 340, P = 0.5; let ac = null, F = [], recus = [], emis = [], x = 0, prochain = 0, tp = null, eclat = -9, df = 0, sortie;
  const bip = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.value = 880; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.7, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + 0.1); o.start(t); o.stop(t + 0.11); } catch (e) { /* pas de son sur cet appareil */ } };
  const ecart = (f, xr) => { const v = f.v * Math.sign(xr - f.x || 1); return v < CE ? v / (CE - v) : Infinity; };
  return {
    alt: 'Un émetteur en mouvement envoie des crêtes à intervalles réguliers ; un bip retentit à chaque crête reçue. Les bips se resserrent quand il s\'approche du récepteur et s\'espacent quand il s\'éloigne', duree: 3600, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'v', label: 'Vitesse de l\'émetteur', min: -50, max: 500, pas: 5, val: 100, fmt: (u) => fmt(u, 0) + ' m/s' }); S.bascule(S.groupe(), 'son', '♪ Son', true); sortie = S.sortie(S.groupe(), '<b>Δf = −0,00 f</b>'); },
    dessiner(S, t) {
      const z = pleine(S, 16), k = S.k, c = S.ctx, lg = large(S), W = lg ? 2560 : 1500, e = S.W / W, xr = W * 0.75, v = S.v.v, hf = (lg ? 118 : 128) * k, y = z.y + (z.h - hf) * 0.5;
      if (tp === null || t < tp) { x = W * 0.25; F = []; recus = []; emis = []; for (let n = 14; n > 0; n--) { const te = t - n * P, f = { x: x + v * (te - t), t: te, v }; f.recu = te + Math.abs(xr - f.x) / CE <= t; F.push(f); emis.push(te); if (f.recu) { recus.push(te + Math.abs(xr - f.x) / CE); df = ecart(f, xr); } } prochain = t; tp = t; }
      const dt = Math.min(t - tp, 0.25); if (dt > 0) { x += v * dt; const m = W / 5; if (x > W + m) x = -m; else if (x < -m) x = W + m; while (prochain <= t) { F.push({ x: x - v * (t - prochain), t: prochain, v, recu: false }); emis.push(prochain); prochain += P; } F = F.filter((f) => CE * (t - f.t) < W * 1.5); F.forEach((f) => { const tr = f.t + Math.abs(xr - f.x) / CE; if (!f.recu && tr <= t) { f.recu = true; recus.push(tr); eclat = t; df = ecart(f, xr); if (S.v.son) bip(); } }); emis = emis.filter((u) => u > t - 12); recus = recus.filter((u) => u > t - 12); } tp = t;
      c.save(); c.beginPath(); c.rect(0, 0, S.W, z.y + z.h - hf); c.clip(); F.forEach((f) => { const r = CE * (t - f.t) * e; if (r > 0) cercle(S, f.x * e, y, r, C.vit, 3.4, { alpha: borne(1.05 - r / (S.W * 0.8), 0.13, 0.9) }); });
      const X = x * e, XR = xr * e, h = Math.max(0, 1 - (t - eclat) / 0.28); if (h) lueur(S, XR, y, (40 + 46 * h) * k, 'rgba(86,193,255,.85)', h); S.disque(XR, y, (17 + 6 * h) * k, C.pos, '#fff', 1, 2.6); S.texte('récepteur', XR, y + 44 * k, 27, C.pos, 'center', false);
      if (v) vecteur(S, X, y, Math.sign(v) * (40 + 90 * Math.abs(v) / 340) * k, 0, C.force, null, { ep: 6 }); lueur(S, X, y, 42 * k, 'rgba(255,150,141,.55)', 1); bille(S, X, y, 16 * k, C.force); S.texte('émetteur', X, y - 42 * k, 27, C.force, 'center', false); c.restore();
      /* frise : une barre par crête, les plus récentes à droite */
      const y1 = z.y + z.h - hf + 40 * k, x0 = z.x + 92 * k, x1 = z.x + z.w - 6 * k, D = lg ? 9 : 6; [[emis, 'émis', C.force, y1], [recus, 'reçus', C.pos, y1 + 48 * k]].forEach((q) => { S.ligne(x0, q[3], x1, q[3], ENCRE, 1.6, 0.35); S.texte(q[1], x0 - 14 * k, q[3], 25, q[2], 'right', false); q[0].forEach((u) => { const a = (t - u) / D; if (a < 0 || a > 1) return; const xx = x1 - a * (x1 - x0); S.ligne(xx, q[3] - 14 * k, xx, q[3] + 14 * k, q[2], 6, Math.min(1, (1 - a) * 8)); }); });
      sortie.innerHTML = '<b>Δf ' + (df === Infinity ? ': v > c' : '= ' + (Math.abs(df) < 0.005 ? '0' : (df > 0 ? '+' : '−') + fmt(Math.abs(df), 2) + ' f')) + '</b>';
    }
  };
}

const RAIES = [410.2, 434.0, 486.1, 656.3];
function bande(S, x, y, w, h, l0, l1, f) { const c = S.ctx, g = c.createLinearGradient(x, 0, x + w, 0); for (let i = 0; i <= 40; i++) g.addColorStop(i / 40, rvb(teinte(l0 + (l1 - l0) * i / 40))); S.rect(x, y, w, h, g, null, 6 * S.k); RAIES.forEach((r) => { const l = r * f; if (l > l0 && l < l1) S.rect(x + (l - l0) / (l1 - l0) * w - 2.5 * S.k, y, 5 * S.k, h, '#05070a'); }); }
/* Décalage des raies d'une étoile */
function spectre() {
  const L0 = 385, L1 = 760, g = glisse(5);
  return {
    alt: 'Spectre d\'une étoile : ses raies se décalent vers le rouge quand elle s\'éloigne, vers le bleu quand elle s\'approche', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'v', label: 'Vitesse de l\'étoile', min: -30, max: 30, pas: 1, val: 24, fmt: (x) => (x > 0 ? 's\'éloigne' : x < 0 ? 's\'approche' : 'immobile') + (x ? ', ' + Math.abs(x) + ' 000 km·s⁻¹' : '') }); },
    dessiner(S, t) {
      const z = pleine(S, 50), k = S.k, v = g(S.v.v, t), f = 1 + v / 299.8, X = (l) => z.x + (l - L0) / (L1 - L0) * z.w, h = z.h * 0.2, y1 = z.y + z.h * 0.36, y2 = z.y + z.h * 0.76, xe = S.W / 2 + v / 30 * z.w * 0.2, ye = z.y + z.h * 0.14, q = Math.abs(v) / 30, col = v > 0 ? [255, 210 - 120 * q, 150 - 100 * q] : [220 - 110 * q, 215 - 30 * q, 255]; for (let i = 0; i < 5; i++) S.disque(xe - v / 30 * (i + 1) * 26 * k, ye, (15 - 2.4 * i) * k, rvb(col.map(Math.round), 0.18));
      lueur(S, xe, ye, 62 * k, rvb(col.map(Math.round), 0.75), 1); S.disque(xe, ye, 17 * k, '#fff'); if (Math.abs(v) > 1) vecteur(S, xe, ye, v * 3.4 * k, 0, C.vit, null, { ep: 5.5 }); S.texte('au laboratoire', z.x, y1 - 18 * k, 23, encre(0.9), 'left', false); S.texte('étoile', z.x, y2 - 18 * k, 23, encre(0.9), 'left', false); bande(S, z.x, y1, z.w, h, L0, L1, 1); bande(S, z.x, y2, z.w, h, L0, L1, f);
      RAIES.forEach((r) => { if (r * f < L1 && r * f > L0) S.ligne(X(r), y1 + h + 3 * k, X(r * f), y2 - 3 * k, ENCRE, 2.2, 0.7, 6); });
    }
  };
}

/* Exoplanète : l'étoile oscille, ses raies aussi */
function exo() {
  const L = {}; let sortie;
  return {
    alt: 'Une planète invisible fait osciller son étoile ; les raies de l\'étoile se décalent périodiquement vers le bleu et vers le rouge', duree: 12, auto: 1, boucle: 1, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'm', label: 'Masse de la planète', min: 0.3, max: 10, pas: 0.1, val: 3, fmt: (x) => fmt(x) + ' × Jupiter' }); S.bascule(S.groupe(), 'p', 'Montrer la planète', false); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.44, 40), k = S.k, th = 2 * Math.PI * t / 6, R = Math.min(A.w, A.h) * 0.4, cx = A.x + A.w / 2, cy = A.y + A.h * 0.47, r = R * (0.06 + 0.026 * S.v.m), v = Math.sin(th), a = S.v.m / 10, sx = cx - r * Math.sin(th), sy = cy + r * Math.cos(th), col = v > 0 ? [255, 205 - 110 * v, 150 - 80 * v] : [205 + 80 * v, 215 + 20 * v, 255];
      cercle(S, cx, cy, r, C.vit, 2, { alpha: 0.6, dash: 5 }); if (S.v.p) { cercle(S, cx, cy, R, ENCRE, 1.6, { alpha: 0.35, dash: 8 }); bille(S, cx + R * Math.sin(th), cy - R * Math.cos(th), 11 * k, C.pos); } lueur(S, sx, sy, R * 0.52, rvb(col.map(Math.round), 0.7), 1); S.disque(sx, sy, R * 0.15, '#fff'); S.disque(cx, cy, 3 * k, C.vit); S.fleche(cx, A.y + A.h - 40 * k, cx, A.y + A.h - 4 * k, encre(0.8), 3); S.texte('vers la Terre', cx + 16 * k, A.y + A.h - 22 * k, 20, encre(0.8), 'left', false);
      const h = B.h * 0.17, x = B.x, w = B.w, g = S.ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#FFB020'); g.addColorStop(0.5, '#FF5A20'); g.addColorStop(1, '#C01818'); S.rect(x, B.y + 6 * k, w, h, g, null, 6 * k); const xr = x + w / 2 + v * w * (0.05 + 0.4 * a); S.ligne(x + w / 2, B.y + 6 * k, x + w / 2, B.y + 6 * k + h, '#fff', 2, 0.7, 6); S.rect(xr - 5 * k, B.y + 6 * k, 10 * k, h, '#05070a');
      const G = graphe(S, { x, y: B.y + h + 14 * k, w, h: B.h - h - 14 * k }, { xm: 0, xM: 12, ym: -1.15, yM: 1.15, axe0: 1, ny: 'vitesse de l\'étoile', cy: C.vit, nx: '', ml: 14, mb: 10 }), F = (u) => (0.1 + 0.9 * a) * Math.sin(2 * Math.PI * u / 6); G.courbe(F, C.vit, 2, 0, 12, { alpha: 0.25 }); G.courbe(F, C.vit, 5.5, 0, t); G.point(t, F(t), C.vit, 9); S.texte('s\'éloigne', G.x1, G.y1 + 10 * k, 19, '#FF8A6B', 'right', false); S.texte('s\'approche', G.x1, G.y0 - 10 * k, 19, '#8FC4FF', 'right', false);
    }
  };
}
export const SCENES = { onde, rond, src, niveaux, dist, cone, fronts, bips, spectre, exo };
