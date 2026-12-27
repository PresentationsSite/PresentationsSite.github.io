/* Chapitre « Thermodynamique » */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, lueur, vecteur, graphe, phase, glisse, becher, rvb, mel, fmt, borne, sci } from './outils.js';

const chaud = (u) => rvb(mel([70, 140, 255], u < 0.5 ? [190, 120, 200] : [255, 90, 50], u < 0.5 ? u * 2 : 1).map((v, i) => (u < 0.5 ? v : mel([190, 120, 200], [255, 90, 50], u * 2 - 1)[i])).map(Math.round));
/* Gaz enfermé : la pression vient des chocs sur les parois */
function gaz() {
  const P = []; let t0 = 0, nb = 0, moy = 0, F = [];
  return {
    alt: 'Des entités s\'agitent dans un cylindre fermé par un piston : leurs chocs sur les parois créent la pression', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'T', label: 'Température', min: 150, max: 600, pas: 10, val: 300, fmt: (x) => x + ' K' }); S.curseur(S.groupe(), { cle: 'V', label: 'Volume', min: 0.4, max: 1.6, pas: 0.05, val: 1, fmt: (x) => fmt(x, 2) + ' L' }); S.curseur(S.groupe(), { cle: 'n', label: 'Quantité', min: 10, max: 80, pas: 5, val: 40, fmt: (x) => x + ' mmol' }); },
    dessiner(S, t) {
      const z = pleine(S, 30), k = S.k, lg = large(S), R = Math.min(lg ? z.h * 0.36 : z.h * 0.19, z.w * (lg ? 0.2 : 0.4)), wM = lg ? z.w - 2 * R - 130 * k : z.w - 20 * k, hC = lg ? z.h * 0.86 : z.h * 0.5, y0 = lg ? z.y + z.h * 0.07 : z.y + z.h * 0.45, x0 = z.x + 10 * k, w = wM * S.v.V / 1.6 * 0.86, dt = borne(t - t0, 0, 0.05), N = S.v.n * 2, c = S.ctx; t0 = t; while (P.length < N) { const a = Math.random() * 6.283, s = 0.6 + Math.random() * 0.8; P.push({ x: Math.random(), y: Math.random(), u: s * Math.cos(a), v: s * Math.sin(a) }); } P.length = N; const vq = Math.sqrt(S.v.T / 300) * 260 * k, p = S.v.n * 1e-3 * 8.314 * S.v.T / S.v.V; let choc = 0;
      P.forEach((q) => { q.x += q.u * vq * dt / w; q.y += q.v * vq * dt / hC; if (q.x < 0 || q.x > 1) { if (q.x > 1) { choc++; if (F.length < 40) F.push([y0 + q.y * hC, 0]); } q.u = Math.abs(q.u) * (q.x < 0 ? 1 : -1); q.x = borne(q.x, 0, 1); } if (q.y < 0 || q.y > 1) { q.v = Math.abs(q.v) * (q.y < 0 ? 1 : -1); q.y = borne(q.y, 0, 1); } }); void choc; void nb; void moy;
      const g = c.createLinearGradient(0, y0 + hC, 0, y0); g.addColorStop(0, chaud(part(S.v.T, 150, 600)).replace(',1)', ',.35)')); g.addColorStop(1, 'rgba(120,160,220,.08)'); S.rect(x0, y0, w, hC, g); S.ligne(x0, y0, x0 + wM * 0.97, y0, ENCRE, 6); S.ligne(x0, y0 + hC, x0 + wM * 0.97, y0 + hC, ENCRE, 6); S.ligne(x0, y0 - 3 * k, x0, y0 + hC + 3 * k, ENCRE, 6); const G = c.createLinearGradient(x0 + w, 0, x0 + w + 26 * k, 0); G.addColorStop(0, '#E3E9EF'); G.addColorStop(1, '#75828F'); S.rect(x0 + w, y0 + 3 * k, 26 * k, hC - 6 * k, G, null, 4 * k); S.rect(x0 + w + 26 * k, y0 + hC / 2 - 9 * k, 70 * k, 18 * k, '#9AA7B4', null, 4 * k); S.rect(x0 + w + 92 * k, y0 + hC / 2 - 34 * k, 14 * k, 68 * k, '#C9D2DB', null, 5 * k);
      F = F.filter((f) => (f[1] += dt) < 0.35); F.forEach((f) => { S.ctx.save(); S.ctx.globalAlpha = 1 - f[1] / 0.35; S.fleche(x0 + w - 26 * k, f[0], x0 + w + 6 * k, f[0], C.vit, 4); S.ctx.restore(); }); const col = chaud(part(S.v.T, 150, 600)); P.forEach((q) => bille(S, x0 + 8 * k + q.x * (w - 16 * k), y0 + 9 * k + q.y * (hC - 18 * k), 6.5 * k, col));
      const mx = lg ? z.x + z.w - R - 6 * k : S.W / 2, my = lg ? z.y + z.h * 0.45 : z.y + R + 8 * k, an = (v) => Math.PI * (0.75 + 1.5 * borne(v, 0, 400) / 400); S.disque(mx, my, R, 'rgba(16,20,25,.75)', ENCRE, 1, 6); [[0, 200, C.vert], [200, 300, C.vit], [300, 400, C.rouge]].forEach((q) => { c.save(); c.strokeStyle = q[2]; c.lineWidth = R * 0.09; c.beginPath(); c.arc(mx, my, R * 0.83, an(q[0]), an(q[1])); c.stroke(); c.restore(); }); for (let v = 0; v <= 400; v += 100) S.texte(String(v), mx + R * 0.62 * Math.cos(an(v)), my + R * 0.62 * Math.sin(an(v)), 20, encre(0.9), 'center', false); const a = an(p / 1000 * 1000) + 0.012 * Math.sin(t * 37) * Math.sin(t * 11); S.ligne(mx - R * 0.15 * Math.cos(a), my - R * 0.15 * Math.sin(a), mx + R * 0.72 * Math.cos(a), my + R * 0.72 * Math.sin(a), C.force, 6); S.disque(mx, my, R * 0.07, ENCRE); S.texte(Math.round(p) + ' kPa', mx, my + R * 0.62, 30, ENCRE, 'center', false);
    }
  };
}

/* Même énergie reçue, températures différentes */
function cap() {
  const L = [['eau', 4185, '#56C1FF'], ['huile', 2000, '#FFD84A'], ['aluminium', 897, '#C9D3DE'], ['brique', 840, '#E8784A'], ['acier', 475, '#8FA3B8']], T = 7;
  return {
    alt: 'Un kilogramme de cinq matériaux reçoit la même énergie : plus la capacité thermique massique est grande, moins la température augmente', duree: T, auto: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => 'Q = ' + Math.round(48 * t / T) + ' kJ',
    construire() {},
    dessiner(S, t) {
      const z = pleine(S, 40), k = S.k, Q = 48e3 * t / T, d = z.w / L.length, yb = z.y + z.h - 74 * k, h = z.h - 128 * k, Y = (T0) => yb - (T0 - 20) / 105 * h; for (let v = 20; v <= 120; v += 20) { S.ligne(z.x, Y(v), z.x + z.w, Y(v), ENCRE, 1, 0.13); S.texte(v + ' °C', z.x - 4 * k, Y(v) - 11 * k, 18, encre(0.7), 'left', false); }
      L.forEach((q, i) => { const x = z.x + (i + 0.5) * d, T1 = 20 + Q / q[1], w = Math.min(d * 0.24, 50 * k), g = S.ctx.createLinearGradient(0, yb, 0, yb - h); g.addColorStop(0, '#5B8CFF'); g.addColorStop(1, '#FF4B3A'); S.rect(x - w / 2, yb - h, w, h, encre(0.06), encre(0.4), w / 2); S.rect(x - w * 0.3, Y(T1), w * 0.6, yb - Y(T1) + 6 * k, g, null, w * 0.3); S.disque(x, yb + w * 0.32, w * 0.62, '#5B8CFF', encre(0.4), 1, 2); if (large(S)) S.texte(fmt(T1, 0) + ' °C', x + w * 0.8, Y(T1), 27, ENCRE, 'left', false); else S.texte(fmt(T1, 0) + '°', x, yb - h - 20 * k, 25, ENCRE, 'center', false); S.texte(q[0], x, z.y + z.h - 14 * k, large(S) ? 27 : 19, q[2], 'center', false); for (let j = 0; j < 3; j++) { const u = (t * 1.4 + j / 3) % 1; if (t < T) S.disque(x + (j - 1) * w * 0.35, yb + w * 1.15 - u * w * 0.5, 3.5 * k * (1 - u), C.orange); } });
    }
  };
}

function flamme(S, x, y, h, t) { const c = S.ctx; lueur(S, x, y - h * 0.4, h * 1.1, 'rgba(255,150,50,.5)', 1); [['#FF7A2B', 1], ['#FFC93C', 0.66], ['#FFF3B0', 0.34]].forEach((q, i) => { const H = h * q[1] * (1 + 0.06 * Math.sin(t * 11 + i)), w = h * 0.3 * q[1], d = h * 0.05 * Math.sin(t * 7 + i); c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x - w * 1.5, y - H * 0.25, x - w * 0.6, y - H * 0.6, x + d, y - H); c.bezierCurveTo(x + w * 0.6, y - H * 0.6, x + w * 1.5, y - H * 0.25, x, y); c.fillStyle = q[0]; c.fill(); }); }
/* Conduction : l'agitation se transmet de proche en proche */
function conduction() {
  const NX = 22, NY = 6; let T = [], t0 = 0; const init = () => { T = new Array(NX).fill(0); }; init();
  return {
    alt: 'La flamme agite les atomes d\'un bout de barre ; l\'agitation se transmet de proche en proche', auto: 1, duree: 3600, sansTemps: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.bouton(S.groupe(), 'Recommencer', init); },
    dessiner(S, t) {
      const zz = pleine(S, large(S) ? 40 : 14), k = S.k, dt = borne(t - t0, 0, 0.05), HH = Math.min(zz.h, zz.w * 1.15), z = { x: zz.x, w: zz.w, y: zz.y + (zz.h - HH) / 2, h: HH }; t0 = t; for (let n = 0; n < 4; n++) { const U = T.slice(); for (let i = 0; i < NX; i++) { const a = i ? T[i - 1] : 1, b = i < NX - 1 ? T[i + 1] : T[i]; U[i] += (a + b - 2 * T[i]) * dt * 1.9 - T[i] * dt * 0.006; } T = U; } const w = z.w, h = Math.min(z.h * 0.46, w * 0.34), y = z.y + z.h * 0.12, d = w / NX, e = h / NY, g = S.ctx.createLinearGradient(z.x, 0, z.x + w, 0); for (let i = 0; i < NX; i++) g.addColorStop((i + 0.5) / NX, chaud(T[i]).replace(',1)', ',.30)')); S.rect(z.x, y, w, h, g, encre(0.55), 14 * k);
      for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const a = T[i] * d * 0.24 + d * 0.02, f = 9 + 9 * T[i], q = i * 2.4 + j * 1.7; bille(S, z.x + (i + 0.5) * d + a * Math.sin(t * f + q), y + (j + 0.5) * e + a * Math.cos(t * f * 1.1 + q * 1.3), Math.min(d, e) * 0.27, chaud(T[i])); } const yf = z.y + z.h - 6 * k, hf = (yf - y - h) * 0.72; flamme(S, z.x + d * 1.4, y + h + hf + 6 * k, hf, t); S.rect(z.x + d * 1.4 - 8 * k, y + h + hf + 4 * k, 16 * k, Math.max(8 * k, yf - y - h - hf - 10 * k), '#8A96A4', null, 3 * k);
    }
  };
}
/* Convection : le fluide chaud monte, le froid descend */
function convection() {
  const P = []; for (let i = 0; i < 90; i++) P.push([i % 2 ? 1 : -1, 0.16 + 0.8 * ((i * 0.6180339) % 1), Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1]);
  return {
    alt: 'Dans une casserole chauffée par en dessous, l\'eau chaude monte au centre, se refroidit en surface et redescend sur les bords', vivant: 1, haut: 14, monde: { w: 10, h: 5 }, construire() {},
    dessiner(S, t) {
      const z = pleine(S, 30), k = S.k, w = Math.min(z.w * 0.8, z.h * 1.25), h = Math.min(z.h * 0.66, w * 0.7), cx = S.W / 2, y1 = large(S) ? z.y + z.h * 0.76 : z.y + z.h * 0.5 + h * 0.42, y0 = y1 - h, c = S.ctx, g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(80,150,255,.35)'); g.addColorStop(1, 'rgba(255,110,70,.40)'); S.rect(cx - w / 2, y0 + h * 0.08, w, h * 0.92, g, null, 12 * k); trace(S, [[cx - w / 2 - 12 * k, y0 - 8 * k], [cx - w / 2, y0], [cx - w / 2, y1], [cx + w / 2, y1], [cx + w / 2, y0], [cx + w / 2 + 12 * k, y0 - 8 * k]], '#C9D2DB', 7, { lueur: 0 }); [1, -1].forEach((s) => S.rect(cx + s * w / 2 - (s < 0 ? w * 0.13 : 0), y0 + h * 0.1, w * 0.13, 14 * k, '#5B6775', null, 7 * k));
      const L = w * 0.235, H = h * 0.42, ym = y0 + h * 0.54; P.forEach((p) => { const a = 2 * Math.PI * (p[2] + t * 0.11 / (0.55 + 0.45 * p[1])), r = p[1], X = Math.cos(a), Y = Math.sin(a), sx = Math.sign(X) * Math.pow(Math.abs(X), 0.7), sy = Math.sign(Y) * Math.pow(Math.abs(Y), 0.7), x = cx + p[0] * (L - sx * L * r), y = ym - sy * H * r, u = borne(0.5 + 0.32 * sx - 0.28 * sy + 0.1, 0, 1); bille(S, x, y, 8 * k, chaud(u)); }); [[0, -1, C.rouge], [-0.44, 1, C.bleu], [0.44, 1, C.bleu]].forEach((q) => S.fleche(cx + q[0] * w, ym - q[1] * h * 0.2, cx + q[0] * w, ym + q[1] * h * 0.2, q[2], 9)); for (let i = -1; i <= 1; i++) flamme(S, cx + i * w * 0.24, y1 + Math.min((z.y + z.h - y1) * 0.98, w * 0.3), Math.min((z.y + z.h - y1) * 0.8, w * 0.24), t + i);
    }
  };
}
/* Rayonnement : l'énergie traverse le vide sous forme de lumière et d'infrarouge */
function rayonnement() {
  return {
    alt: 'Le Soleil envoie de l\'énergie à la Terre par rayonnement, à travers le vide', vivant: 1, haut: 10, monde: { w: 10, h: 5 }, construire() {},
    dessiner(S, t) {
      const z = S.zone, k = S.k, lg = large(S), R = lg ? Math.min(z.h * 0.42, z.w * 0.2) : z.w * 0.34, r = R * 0.3, a = lg ? [z.w * 0.13, z.y + z.h / 2] : [S.W / 2, z.y + z.h * 0.2], b = lg ? [z.w * 0.87, z.y + z.h / 2] : [S.W / 2, z.y + z.h * 0.86], c = S.ctx; for (let i = 0; i < 80; i++) S.disque((i * 0.618034 % 1) * S.W, (i * 0.754878 % 1) * S.H * 0.96, (0.8 + (i % 3) * 0.5) * k, '#fff', null, 0.16 + (i % 4) * 0.08);
      const D = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]); c.save(); c.translate(a[0], a[1]); c.rotate(an); [['#FFF6C8', 26, -0.8, 9], ['#FFC93C', 34, 0, 11], ['#FF6B4A', 52, 0.8, 12]].forEach((q, i) => { for (let j = 0; j < 4; j++) { const u = ((t * 0.2 + j / 4 + i * 0.09) % 1), x0 = R + (D - R - r) * u, P = [], y = q[2] * r * 0.85 * (1 - 0.0 * u); for (let s = -46; s <= 46; s += 2) { const e = Math.exp(-s * s / 640); P.push([x0 + s * k, y + q[3] * k * e * Math.sin(s * 2 * Math.PI / q[1] - t * 6)]); } const al = Math.min(1, 9 * u, 9 * (1 - u)); trace(S, P.filter((p) => p[0] > R * 0.9 && p[0] < D - r * 0.8), q[0], 4.5, { alpha: 0.95 * al }); } }); c.restore();
      lueur(S, a[0], a[1], R * 1.55, 'rgba(255,190,60,.75)', 1); bille(S, a[0], a[1], R * (1 + 0.006 * Math.sin(t * 3)), '#FFB92E'); const g = c.createRadialGradient(b[0] - r * 0.4 * Math.cos(an), b[1] - r * 0.4 * Math.sin(an), r * 0.1, b[0], b[1], r); g.addColorStop(0, '#A8DCFF'); g.addColorStop(0.5, '#2E7FD0'); g.addColorStop(1, '#0C2A58'); lueur(S, b[0], b[1], r * 1.4, 'rgba(90,170,255,.5)', 1); S.disque(b[0], b[1], r, g);
    }
  };
}

/* Mur : la chute de température la plus forte est dans la couche la plus résistante */
function mur() {
  const g = glisse(8), gT = glisse(8), M = { laine: ['Laine de verre', 0.035, '#FFD66B'], poly: ['Polystyrène', 0.03, '#E6EEF5'], liege: ['Liège', 0.045, '#C98F55'] };
  return {
    alt: 'Profil de température dans un mur isolé : la température chute surtout dans l\'isolant', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.choix(S.groupe(), 'm', Object.keys(M).map((n) => ({ cle: n, html: M[n][0] })), 'laine'); S.curseur(S.groupe(), { cle: 'e', label: 'Épaisseur', min: 0, max: 300, pas: 10, val: 100, fmt: (x) => x + ' mm' }); S.curseur(S.groupe(), { cle: 'T', label: 'Dehors', min: -15, max: 15, pas: 1, val: 0, fmt: (x) => x + ' °C' }); this.s = S.sortie(S.groupe()); this.s.style.minWidth = '14ch'; },
    dessiner(S, t) {
      const z = pleine(S, 10), k = S.k, e = g(S.v.e, t), Te = gT(S.v.T, t), m = M[S.v.m], L = [['air intérieur', 0.013, 80, 'rgba(255,120,90,.16)'], ['plâtre', 0.0052, 24, 'rgba(240,240,245,.62)'], [m[0].toLowerCase(), e / 1000 / m[1] / 10, 22 + e * 0.95, null], ['parpaing', 0.018, 180, 'rgba(150,160,172,.60)'], ['air extérieur', 0.004, 70, 'rgba(90,160,255,.18)']], R = L.reduce((s, q) => s + q[1], 0), W = L.reduce((s, q) => s + q[2], 0), Ti = 19, f = (z.w) / Math.max(W, 420), y0 = z.y + 6 * k, h = z.h - 52 * k, Y = (T) => y0 + h * 0.08 + (22 - T) / 40 * h * 0.88; let x = z.x + (z.w - W * f) / 2, T = Ti; S.rect(0, y0, x, h, L[0][3]); const xf = x + W * f; S.rect(xf, y0, S.W - xf, h, L[4][3]); const P = [[0, Y(Ti)], [x, Y(Ti)]];
      L.forEach((q, i) => { const w = q[2] * f, T2 = T - (Ti - Te) * q[1] / R; if (i === 2) { S.rect(x, y0, w, h, m[2], null, 0, 0.62); S.ctx.save(); S.ctx.beginPath(); S.ctx.rect(x, y0, w, h); S.ctx.clip(); for (let j = 0; j < 26; j++) { const yy = y0 + j / 26 * h, B = []; for (let u = 0; u <= 24; u++) B.push([x + w * u / 24, yy + 7 * k * Math.sin(u * 0.9 + j * 1.7)]); trace(S, B, '#fff', 1.6, { alpha: 0.35, lueur: 0 }); } S.ctx.restore(); } else S.rect(x, y0, w, h, q[3], i === 1 || i === 3 ? 'rgba(255,255,255,.35)' : null, 0); if (i === 3) for (let j = 0; j < 4; j++) S.rect(x + w * 0.24, y0 + h * (0.04 + j * 0.245), w * 0.52, h * 0.19, 'rgba(40,46,54,.55)', null, 5 * k); P.push([x + w, Y(T2)]); if (w > 60 * k && large(S)) S.texte(q[0], x + w / 2, y0 + h + 26 * k, 22, i === 2 ? m[2] : encre(0.9), 'center', false); x += w; T = T2; });
      P.push([S.W, Y(Te)]); trace(S, P, C.rouge, 7); S.texte(Ti + ' °C', 14 * k, Y(Ti) - 26 * k, 32, '#FF9A8A', 'left', false); S.texte(Math.round(Te) + ' °C', S.W - 14 * k, Y(Te) - 26 * k, 32, C.bleu, 'right', false); const ph = (Ti - Te) / R, l = borne(ph / 160, 0.05, 1) * z.w * 0.32; S.fleche(S.W / 2 - l / 2, y0 + h * 0.93, S.W / 2 + l / 2, y0 + h * 0.93, C.orange, 10); this.s.innerHTML = '<b>flux Φ = ' + Math.round(ph) + ' W</b>';
    }
  };
}

/* Refroidissement d'une tasse */
function refroid() {
  const T = 8;
  return {
    alt: 'La température d\'une tasse de thé rejoint celle de la pièce : l\'écart diminue exponentiellement', duree: T, auto: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => Math.round(240 * t / T) + ' min',
    construire(S) { S.curseur(S.groupe(), { cle: 'T', label: 'Départ', min: 2, max: 95, pas: 1, val: 85, fmt: (x) => x + ' °C' }); S.curseur(S.groupe(), { cle: 'm', label: 'Masse', min: 100, max: 500, pas: 50, val: 250, fmt: (x) => x + ' g' }); S.curseur(S.groupe(), { cle: 'h', label: 'Échange h', min: 5, max: 30, pas: 1, val: 12, fmt: (x) => x + ' W·m⁻²·K⁻¹' }); },
    dessiner(S, t) {
      const [A, B] = deux(S, large(S) ? 0.3 : 0.34, 30), k = S.k, Te = 20, tau = S.v.m / 1000 * 4185 / (S.v.h * 0.03) / 60, tt = 240 * t / T, f = (u) => Te + (S.v.T - Te) * Math.exp(-u / tau), Ti = f(tt), w = Math.min(A.w * 0.56, A.h * 0.5), h = w * 0.95, x = A.x + A.w * 0.45, y = A.y + A.h * 0.86, c = S.ctx, u = part(Ti, 5, 90); lueur(S, x, y - h / 2, w * 1.2, chaud(u).replace(',1)', ',.35)'), Math.abs(Ti - Te) / 65); if (Ti > Te + 6) for (let i = -1; i <= 1; i++) { const P = []; for (let j = 0; j <= 24; j++) P.push([x + i * w * 0.24 + 9 * k * Math.sin(j * 0.5 - t * 4 + i), y - h - 14 * k - j / 24 * h * 0.62]); trace(S, P, '#DCE6F0', 4, { alpha: 0.5 * Math.min(1, (Ti - Te) / 50), lueur: 0 }); }
      c.save(); c.strokeStyle = '#E9EEF3'; c.lineWidth = w * 0.1; c.beginPath(); c.ellipse(x + w * 0.55, y - h * 0.52, w * 0.2, h * 0.26, 0, -1.7, 1.7); c.stroke(); c.restore(); S.rect(x - w / 2, y - h, w, h, chaud(u), '#E9EEF3', w * 0.1); S.texte(fmt(Ti, 0) + ' °C', x, y - h * 0.48, 40, '#fff', 'center', false);
      const g = graphe(S, B, { xm: 0, xM: 240, ym: 0, yM: 100, px: 60, py: 20, fx: (v) => String(v), fy: (v) => String(v), nx: 't (min)', ny: 'température (°C)' }); S.ligne(g.x0, g.Y(Te), g.x1, g.Y(Te), C.bleu, 3, 0.85, 9); S.texte('air : 20 °C', g.x1 - 6 * k, g.Y(Te) + 20 * k, 24, C.bleu, 'right', false); g.courbe(f, C.rouge, 2.5, 0, 240, { alpha: 0.3 }); if (tt > 0) g.courbe(f, C.rouge, 6, 0, tt); if (tau < 220) { const q = part(tt, tau, tau + 10); if (q) { S.ctx.save(); S.ctx.globalAlpha = q; g.reperes(tau, f(tau), C.vit); g.point(tau, f(tau), C.vit, 8); S.texte('τ', g.X(tau) + 10 * k, g.y0 - 22 * k, 32, C.vit, 'left'); S.ctx.restore(); } } g.point(tt, Ti, C.rouge, 10);
    }
  };
}

/* Une seule équation, six phénomènes */
function equadiff() {
  const L = { rc: ['Condensateur', 'tension u_C', 0.02, 1, C.traj], noy: ['Noyaux radioactifs', 'population N', 1, 0, C.vert], the: ['Thé qui refroidit', 'température T', 1, 0.25, C.rouge], bil: ['Bille dans un fluide', 'vitesse v', 0.0, 0.85, C.vit] }, T = 7;
  return {
    alt: 'Condensateur, noyaux radioactifs, refroidissement et chute dans un fluide suivent la même loi : l\'écart à la valeur finale est divisé par e à chaque durée τ', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { S.choix(S.groupe(), 'e', [{ cle: 'tous', html: 'Tous' }].concat(Object.keys(L).map((n) => ({ cle: n, html: L[n][0] }))), 'tous'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, N = S.v.e === 'tous' ? Object.keys(L) : [S.v.e], g = graphe(S, z, { xm: 0, xM: 5.2, ym: 0, yM: 1.08, px: [1, 2, 3, 4, 5], fx: (v) => (v > 1 ? v : '') + 'τ', nx: 't', ml: 20 }), s = 5.2 * part(t, 0.2, T - 0.4), f = (q) => (u) => q[3] + (q[2] - q[3]) * Math.exp(-u); N.forEach((n) => { const q = L[n], F = f(q); S.ligne(g.x0, g.Y(q[3]), g.x1, g.Y(q[3]), q[4], 2, 0.5, 8); if (N.length === 1) for (let i = 0; i <= 5; i++) if (i <= s) { S.ligne(g.X(i), g.Y(q[3]), g.X(i), g.Y(F(i)), C.orange, 9, 0.85); if (i < 4) S.texte(['écart', '÷ e', '÷ e²', '÷ e³'][i], g.X(i) + 14 * k, (g.Y(q[3]) + g.Y(F(i))) / 2, 28, C.orange, 'left', false); } g.courbe(F, q[4], 2, 0, 5.2, { alpha: 0.25 }); if (s > 0) g.courbe(F, q[4], 6, 0, s); g.point(s, F(s), q[4], 9); });
      const noms = { rc: [2.3, 1], noy: [1.55, 1], the: [2.05, 1], bil: [2.0, -1] }; if (s > 2.2 && N.length > 1) N.forEach((n) => { const q = L[n], a = noms[n]; S.texte(q[0], g.X(a[0]) + (n === 'rc' ? -14 : 14) * k, g.Y(f(q)(a[0])) + (n === 'rc' ? -18 : n === 'bil' ? 30 : n === 'noy' ? 30 : -22) * k, 25, q[4], n === 'rc' || n === 'noy' ? 'right' : 'left', false); });
    }
  };
}

const PS = 340.4, SIG = 5.67e-8, Teq = (A, a) => Math.pow(2 * (1 - A) * PS / (SIG * (2 - a)), 0.25);
/* Bilan radiatif de la Terre : flux et effet de serre */
function serre() {
  const gA = glisse(6), ga = glisse(6), ph = phase();
  return {
    alt: 'Le Soleil chauffe la surface ; l\'atmosphère absorbe une partie de l\'infrarouge émis par la surface et lui en renvoie : c\'est l\'effet de serre', vivant: 1, haut: 8, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'Infrarouge absorbé α', min: 0, max: 1, pas: 0.01, val: 0.8, fmt: (x) => Math.round(x * 100) + ' %' }); S.curseur(S.groupe(), { cle: 'A', label: 'Albédo A', min: 0, max: 0.8, pas: 0.01, val: 0.3, fmt: (x) => fmt(x, 2) }); S.bouton(S.groupe(), 'Sans effet de serre', () => S.regler('a', 0)); },
    dessiner(S, t) {
      const z = S.zone, k = S.k, c = S.ctx, A = gA(S.v.A, t), a = ga(S.v.a, t), T = Teq(A, a), E = SIG * Math.pow(T, 4), ys = z.y + z.h * 0.86, ya = z.y + z.h * 0.42, W = S.W, q = ph(t, 1), g = c.createLinearGradient(0, z.y, 0, ys); g.addColorStop(0, 'rgba(8,14,34,.0)'); g.addColorStop(0.45, 'rgba(30,70,140,.35)'); g.addColorStop(1, 'rgba(90,150,220,.55)'); S.rect(0, z.y, W, ys - z.y, g); S.rect(0, ya - 30 * k, W, 60 * k, 'rgba(255,150,90,' + (0.05 + 0.34 * a) + ')', null, 0); S.texte('atmosphère', W - 16 * k, ya, 22, encre(0.85), 'right', false); const G = c.createLinearGradient(0, ys - 10 * k, 0, z.y + z.h + 30 * k); const fr = part(T, 255, 235); G.addColorStop(0, rvb(mel([90, 150, 80], [235, 243, 250], fr).map(Math.round))); G.addColorStop(1, rvb(mel([40, 70, 45], [150, 180, 205], fr).map(Math.round))); c.fillStyle = G; c.beginPath(); c.moveTo(0, z.y + z.h + 40 * k); c.lineTo(0, ys + 18 * k); c.quadraticCurveTo(W / 2, ys - 34 * k, W, ys + 18 * k); c.lineTo(W, z.y + z.h + 40 * k); c.fill();
      lueur(S, 0, z.y, 190 * k, 'rgba(255,205,80,.9)', 1); S.disque(0, z.y, 74 * k, '#FFD84A'); const fl = (x0, y0, x1, y1, f, col, n) => { const w = f / 400 * 58 * k; if (w < 1.5 * k) return; const an = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), te = Math.min(L * 0.4, w * 0.9 + 12 * k); c.save(); c.translate(x0, y0); c.rotate(an); c.fillStyle = col; c.globalAlpha = 0.88; c.beginPath(); c.moveTo(0, -w / 2); c.lineTo(L - te, -w / 2); c.lineTo(L - te, -w / 2 - 9 * k); c.lineTo(L, 0); c.lineTo(L - te, w / 2 + 9 * k); c.lineTo(L - te, w / 2); c.lineTo(0, w / 2); c.fill(); c.globalAlpha = 0.35; c.fillStyle = '#fff'; c.beginPath(); c.rect(0, -w / 2, L - te, w); c.clip(); for (let i = 0; i < 9; i++) c.fillRect(((i / 9 + q * 0.28) % 1) * L, -w / 2, L * 0.035, w); c.restore(); if (n) S.texte(String(Math.round(f)), (x0 + x1) / 2 + (n === 2 ? 0 : w / 2 + 14 * k + 0), (y0 + y1) / 2, 26, '#fff', n === 2 ? 'center' : 'left', false); };
      const lg = large(S), xs = lg ? 0.24 : 0.26; fl(W * (xs - 0.13), z.y + 30 * k, W * xs, ys - 14 * k, PS, '#FFD84A', 1); fl(W * (xs + 0.03), ys - 14 * k, W * (xs + 0.13), z.y + 20 * k, A * PS, '#FFF1B0', 1); const xe = W * 0.56; fl(xe, ys - 18 * k, xe, ya + 34 * k, E, '#FF6B4A', 1); fl(xe, ya - 34 * k, xe, z.y + 12 * k, (1 - a) * E, '#FF6B4A', 1); const xr = W * 0.76; fl(xr, ya + 34 * k, xr, ys - 14 * k, a * E / 2, '#FF9A4A', 1); fl(xr, ya - 34 * k, xr, z.y + 12 * k, a * E / 2, '#FF9A4A', 1); S.texte(fmt(T - 273.15, 0) + ' °C', W / 2, z.y + z.h - 12 * k, 46, '#fff', 'center', false);
    }
  };
}
/* Température d'équilibre selon α (ou selon l'albédo : x=A) */
function influence(o) {
  const g = glisse(8), al = o.x === 'A';
  return {
    alt: 'Température moyenne de la Terre en fonction de ' + (al ? 'l\'albédo' : 'la part d\'infrarouge absorbée par l\'atmosphère'), vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), al ? { cle: 'x', label: 'Albédo A', min: 0, max: 0.9, pas: 0.01, val: 0.3, fmt: (x) => fmt(x, 2) } : { cle: 'x', label: 'Infrarouge absorbé α', min: 0, max: 1, pas: 0.01, val: 0.8, fmt: (x) => Math.round(100 * x) + ' %' }); S.bouton(S.groupe(), 'Terre actuelle', () => S.regler('x', al ? 0.3 : 0.8)); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, x = g(S.v.x, t), F = (u) => (al ? Teq(u, 0.8) : Teq(0.3, u)) - 273.15, T = F(x), G = graphe(S, z, { xm: 0, xM: al ? 0.9 : 1, ym: al ? -110 : -30, yM: al ? 50 : 40, px: 0.2, py: al ? 40 : 20, fx: (v) => (al ? fmt(v, 1) : Math.round(v * 100) + ' %'), fy: (v) => String(v).replace('-', '−') + ' °C', nx: al ? 'albédo A' : 'part de l\'infrarouge absorbée α', ny: 'température moyenne', cy: C.vit, ml: 78 }), gr = S.ctx.createLinearGradient(0, G.y1, 0, G.y0); gr.addColorStop(0, 'rgba(255,100,60,.28)'); gr.addColorStop(borne((G.Y(0) - G.y1) / (G.y0 - G.y1), 0, 1), 'rgba(255,255,255,.04)'); gr.addColorStop(1, 'rgba(70,150,255,.34)'); S.rect(G.x0, G.y1, G.x1 - G.x0, G.y0 - G.y1, gr); S.ligne(G.x0, G.Y(0), G.x1, G.Y(0), C.bleu, 2.6, 0.9, 9); S.texte('l\'eau gèle', G.x1 - 8 * k, G.Y(0) + 20 * k, 23, C.bleu, 'right', false); G.courbe(F, C.rouge, 6.5); G.reperes(x, T, C.vit); G.point(x, T, C.vit, 12); S.texte(fmt(T, 0) + ' °C', G.X(x) + (x > (al ? 0.55 : 0.7) ? -18 : 18) * k, G.Y(T) + (al ? (x > 0.55 ? 36 : -34) : -36) * k, 46, C.vit, x > (al ? 0.55 : 0.7) ? 'right' : 'left', false);
    }
  };
}
export const SCENES = { gaz, cap, conduction, convection, rayonnement, mur, refroid, equadiff, serre, influence };
