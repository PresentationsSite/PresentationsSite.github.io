/* Chapitres « Transformations acide-base », « Force des acides » et « Titrages » */
import { C, ENCRE, encre, CLAIR, doux, part, large, deux, pleine, trace, bille, lueur, graphe, nomAxe, phase, glisse, becher, titrage as verrerie, rvb, mel, fmt, borne, sci } from './outils.js';

const AC = CLAIR ? C.rouge : C.force, BA = C.bleu, H = CLAIR ? '#D946EF' : '#FFF056', formule = (s) => s;
function espece(S, x, y, r, nom, col, al) { const k = S.k, c = S.ctx, w = Math.max(r * 1.5, nom.length * r * 0.36); c.save(); c.globalAlpha = al === undefined ? 1 : al; S.rect(x - w, y - r, 2 * w, 2 * r, col, null, r, 0.2 * c.globalAlpha); S.rect(x - w, y - r, 2 * w, 2 * r, null, col, r, c.globalAlpha); S.texte(nom, x, y, r * 0.86 / k, ENCRE, 'center', false); c.restore(); return w; }
function proton(S, x, y, r) { lueur(S, x, y, r * 2, 'rgba(255,240,86,.45)', 1); bille(S, x, y, r, H); S.texte('H⁺', x, y, r * 1.05 / S.k, '#10151a', 'center', false); }

/* Acide, base ou les deux */
function couples() {
  const L = [['CH₃COOH', null, 'CH₃COO⁻'], ['NH₄⁺', null, 'NH₃'], ['HCO₃⁻', 'H₂CO₃', 'CO₃²⁻'], ['H₂O', 'H₃O⁺', 'HO⁻'], ['CO₃²⁻', 'HCO₃⁻', null], ['NH₃', 'NH₄⁺', null]], ph = phase();
  return {
    alt: 'Une espèce peut céder un ion H⁺, en capter un, ou faire les deux', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.choix(S.groupe(), 'e', L.map((q, i) => ({ cle: String(i), html: q[0] })), '0'); },
    dessiner(S, t) {
      const z = pleine(S, 30), k = S.k, q = L[+S.v.e], lg = large(S), D0 = q[1] && q[2] ? 0 : q[2] ? -0.5 : 0.5, cx = S.W / 2 + (lg ? D0 * z.w * 0.36 : 0), cy = z.y + z.h * 0.46 + (lg ? 0 : D0 * z.h * 0.33), r = Math.min(z.w * (lg ? 0.055 : 0.1), z.h * 0.14, 62 * k), D = lg ? z.w * 0.36 : z.h * 0.33, P = (n) => (lg ? [cx + n * D, cy] : [cx, cy + n * D]), u = (ph(t, 0.42)) % 1;
      const lien = (n, col, txt, nom) => { const p = P(n), a = P(n * 0.36), b = P(n * 0.66); S.fleche(a[0], a[1], b[0], b[1], col, 6); espece(S, p[0], p[1], r * 0.86, nom, n < 0 ? AC : BA, 0.95); const m = P(n * 0.5); S.texte(txt, m[0] + (lg ? 0 : 150 * k), m[1] + (lg ? -96 * k : 0), 28, col, 'center', false); const e = doux(u * 1.3), sens = n > 0 ? e : 1 - e, x = m[0] + (lg ? 0 : -110 * k), y = m[1] + (lg ? (30 + 90 * sens) * k : 0), al = Math.min(1, (1 - Math.abs(2 * u - 1)) * 5); S.ctx.save(); S.ctx.globalAlpha = al; proton(S, x + (lg ? 0 : -60 * sens * k), y, r * 0.42); S.ctx.restore(); };
      if (q[2]) lien(1, AC, 'cède H⁺ : acide', q[2]); if (q[1]) lien(-1, BA, 'capte H⁺ : base', q[1]); espece(S, cx, cy, r, q[0], q[1] && q[2] ? C.violet : q[2] ? AC : BA); if (q[1] && q[2]) S.texte('les deux : espèce amphotère', S.W / 2, lg ? cy + r + 90 * k + 60 * k : z.y + z.h - 14 * k, 30, C.violet, 'center', false);
    }
  };
}

/* L'acide d'un couple réagit avec la base de l'autre : le tableau des couples, la flèche, puis la rencontre */
function echange() {
  const T = 9.2, V = C.acc, cr = (P, n) => { const L = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const u = j / n, f = (m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * u + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * u * u + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * u * u * u); L.push([f(0), f(1)]); } } L.push(P[P.length - 1]); return L; };
  return {
    alt: 'Deux couples AH/A⁻ et BH/B⁻ : l\'acide AH rencontre la base B⁻ et lui cède un ion H⁺ ; il reste A⁻ et BH', duree: T, auto: 1, boucle: 1, haut: 10, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire() {},
    dessiner(S, t) {
      const z = S.zone, k = S.k, c = S.ctx, lg = large(S), cx = S.W / 2, dx = Math.min(z.w * 0.13, 118 * k) * (lg ? 1 : 1.35), ty = Math.min(z.h * 0.17, 92 * k), y1 = z.y + ty * 0.72, y2 = y1 + ty * 1.18, f = 58, H1 = '#FFF056';
      /* tableau des couples */
      const sigle = (x, y, a, h) => { c.save(); c.font = f * k + 'px "Times New Roman", serif'; const wa = c.measureText(a).width, wh = h ? c.measureText('H').width : 0; c.restore(); S.texte(a, x - (wa + wh) / 2, y, f, ENCRE, 'left', false); if (h) S.texte('H', x - (wa + wh) / 2 + wa, y, f, H1, 'left', false); };
      sigle(cx - dx, y1, 'A', 1); sigle(cx + dx, y1, 'A⁻'); sigle(cx - dx, y2, 'B', 1); sigle(cx + dx, y2, 'B⁻');
      /* les cercles se resserrent sur l'acide et sur la base qui réagissent */
      [[cx - dx, y1, AC, 0.15], [cx + dx, y2, BA, 0.75]].forEach((q) => { const u = doux(part(t, q[3], q[3] + 0.85)); if (!u) return; const r = 54 * k * (1 + 5.5 * Math.pow(1 - u, 2)), P = []; for (let i = 0; i <= 70; i++) { const a = -0.55 - i / 70 * 6.45, e = 1 + 0.035 * (i / 70 - 0.5); P.push([q[0] + r * e * 1.04 * Math.cos(a), q[1] + r * e * Math.sin(a)]); } trace(S, P, q[2], 4.5 + 9 * (1 - u), { alpha: 0.15 + 0.85 * u }); });
      /* flèche : AH et B⁻ donnent BH et A⁻ */
      const L = cr([[cx - dx + 56 * k, y1 + 30 * k], [cx + dx * 0.24, y1 + ty * 0.66], [cx + dx - 66 * k, y2 - 2 * k], [cx, y2 + 30 * k], [cx - dx + 62 * k, y2 + 2 * k], [cx - dx * 0.16, y1 + ty * 0.66], [cx + dx - 52 * k, y1 + 14 * k]], 22), u = doux(part(t, 1.75, 3.35)), n = Math.floor(u * (L.length - 1)); if (n > 2) { trace(S, L.slice(0, n + 1), V, 4.2); const a = L[n - 3 < 0 ? 0 : n - 3], b = L[n], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; S.fleche(b[0] - (b[0] - a[0]) / d * 3 * k, b[1] - (b[1] - a[1]) / d * 3 * k, b[0] + (b[0] - a[0]) / d * 13 * k, b[1] + (b[1] - a[1]) / d * 13 * k, V, 4.2); }
      /* rencontre */
      const R = Math.min(z.h * 0.135, z.w * 0.12, 74 * k), M = [cx - (lg ? R * 0.4 : 0), z.y + z.h * (lg ? 0.72 : 0.68)], tc = 5.6, av = Math.min(1, part(t, 3.6, tc)), ap = part(t, tc + 0.35, T), cA = [M[0] - R * 0.72, M[1] - R * 0.86], cB = [M[0] + R * 0.6, M[1] + R * 0.8]; let A, B, h; const choc = t >= tc;
      if (!choc) { A = [cA[0] - (1 - av) * (cA[0] + R * 2), cA[1] - (1 - av) * z.h * 0.24]; B = [cB[0] - (1 - av) * R * 2.2, cB[1] + (1 - av) * (S.H - cB[1] + R * 1.5)]; h = [A[0] + R * 0.98, A[1] + R * (0.1 + 0.7 * doux(part(t, tc - 0.9, tc)))]; }
      else { const e = ap * ap * 0.35 + ap * 0.65; A = [cA[0] + e * (S.W * 0.62), cA[1] - Math.pow(e, 1.7) * (cA[1] - z.y + R * 1.2)]; B = [cB[0] + e * (S.W * 0.44), cB[1] + e * (S.H - cB[1] + R * 2)]; const s = doux(part(t, tc, tc + 0.4)); h = [cA[0] + R * 0.98 + (B[0] - cB[0]) + (cB[0] - R * 0.06 - cA[0] - R * 0.98) * s, cA[1] + R * 0.8 + (B[1] - cB[1]) + (cB[1] - R * 1.06 - cA[1] - R * 0.8) * s]; }
      if (t > 3.6) { bille(S, A[0], A[1], R, AC); bille(S, B[0], B[1], R, BA); const e = part(t, tc - 0.05, tc + 0.5); if (e > 0 && e < 1) { const m = [M[0], M[1]], r = R * (0.9 + 0.9 * Math.sin(Math.PI * Math.min(1, e * 1.1))); c.save(); c.globalAlpha = 1 - e * e; c.shadowColor = '#FFF056'; c.shadowBlur = 40 * k; c.fillStyle = '#FFF7A8'; c.beginPath(); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10 + 0.2, q = i % 2 ? r * 0.55 : r; i ? c.lineTo(m[0] + q * Math.cos(a), m[1] + q * Math.sin(a)) : c.moveTo(m[0] + q * Math.cos(a), m[1] + q * Math.sin(a)); } c.closePath(); c.fill(); c.restore(); } bille(S, h[0], h[1], R * 0.5, H1); const T1 = R * 0.72 / k; S.texte(choc ? 'A⁻' : 'A', A[0], A[1], T1, '#10151a', 'center', false); S.texte(choc ? 'B' : 'B⁻', B[0], B[1], T1, '#10151a', 'center', false); S.texte('H', h[0], h[1], T1 * 0.6, '#10151a', 'center', false); }
    }
  };
}

const IND = [[1, [225, 40, 70]], [3, [235, 80, 100]], [5, [215, 110, 180]], [7, [120, 90, 200]], [8.5, [60, 110, 220]], [10, [40, 160, 150]], [12, [80, 180, 80]], [14, [225, 200, 50]]];   /* jus de chou rouge */
const chou = (p) => { for (let i = 1; i < IND.length; i++) if (p <= IND[i][0]) return mel(IND[i - 1][1], IND[i][1], (p - IND[i - 1][0]) / (IND[i][0] - IND[i - 1][0])).map(Math.round); return IND[7][1]; };
/* Une unité de pH : dix fois plus d'ions oxonium */
function ph() {
  const g = glisse(8), PT = []; for (let i = 0; i < 300; i++) PT.push([(i * 0.6180339 + 0.02 * Math.sin(i * 7)) % 1, (i * 0.7548777) % 1]);
  return {
    alt: 'Quand le pH baisse d\'une unité, la concentration en ions oxonium est multipliée par dix', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'p', label: 'pH', min: 1, max: 13, pas: 0.1, val: 7, fmt: (x) => fmt(x) }); const q = S.groupe(); S.bouton(q, '− 1', () => S.regler('p', Math.max(1, S.v.p - 1))); S.bouton(q, '+ 1', () => S.regler('p', Math.min(13, S.v.p + 1))); this.s = S.sortie(S.groupe()); this.s.style.minWidth = '24ch'; },
    dessiner(S, t) {
      const z = pleine(S, large(S) ? 74 : 44), k = S.k, p = g(S.v.p, t), c = S.ctx, X = (v) => z.x + v / 14 * z.w, y = z.y + z.h * 0.17, h = z.h * 0.1, G = c.createLinearGradient(z.x, 0, z.x + z.w, 0); for (let i = 0; i <= 28; i++) G.addColorStop(i / 28, rvb(chou(Math.max(1, i / 2)))); S.rect(z.x, y, z.w, h, G, null, h / 2);
      for (let i = 0; i <= 14; i += large(S) ? 1 : 2) { S.texte(String(i), X(i), y - 20 * k, 25, encre(0.95), 'center', false); S.texte('10' + String(-i).replace(/[-0-9]/g, (q) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[q] || '⁻'), X(i), y + h + 22 * k, 21, AC, 'center', false); } S.texte('pH', z.x - 16 * k, y - 20 * k, 25, encre(0.95), 'right'); S.disque(X(p), y + h / 2, h * 0.72, null, ENCRE, 1, 5);
      const w = Math.min(z.w * 0.36, z.h * 0.5), hb = z.h * 0.52, yb = z.y + z.h - 6 * k, m = (q) => Math.round(borne(Math.pow(10, 7 - q) * 3 % 1e9, 0, 1e9)); void m; [[S.W / 2 - w * 0.75, p, 3], [S.W / 2 + w * 0.75, p - 1, 30]].forEach((q) => { becher(S, q[0], yb, w, hb, 0.72, rvb(chou(borne(q[1], 1, 14)), 0.5)); for (let i = 0; i < q[2]; i++) { const a = (i * 0.6180339 + 0.21) % 1, b = (i * 0.7548777 + 0.35) % 1, x = q[0] + (a - 0.5) * w * 0.82 + 5 * k * Math.sin(t * 1.7 + i * 2), yy = yb - 14 * k - b * hb * 0.6 + 5 * k * Math.cos(t * 1.3 + i * 3); bille(S, x, yy, 8.5 * k, AC); } S.texte('pH = ' + fmt(q[1]), q[0], yb - hb - 24 * k, 30, ENCRE, 'center', false); }); S.texte('× 10', S.W / 2, yb - hb * 0.42, 34, AC, 'center', false); this.s.innerHTML = '<b>[H₃O⁺] = ' + sci(Math.pow(10, -S.v.p), 1) + ' mol·L⁻¹</b>';
    }
  };
}

/* Diluer un acide faible : il réagit davantage */
function dilution() {
  const gc = glisse(7), gp = glisse(7), tau = (C0, K) => { const q = K / C0; return (-q + Math.sqrt(q * q + 4 * q)) / 2; };
  return {
    alt: 'Plus la solution d\'acide faible est diluée, plus la proportion de molécules qui ont réagi avec l\'eau est grande', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'c', label: 'Concentration C', min: -5.5, max: -1, pas: 0.05, val: -2, fmt: (x) => sci(Math.pow(10, x), 1) + ' mol·L⁻¹' }); S.curseur(S.groupe(), { cle: 'p', label: 'pKₐ', min: 3, max: 6, pas: 0.1, val: 4.8, fmt: (x) => fmt(x) }); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.4, 40), k = S.k, lc = gc(S.v.c, t), K = Math.pow(10, -gp(S.v.p, t)), T = tau(Math.pow(10, lc), K), N = 40, w = Math.min(A.w * 0.92, A.h * 0.95), h = A.h * (large(S) ? 0.86 : 0.9), yb = A.y + A.h - 34 * k, cx = A.x + A.w / 2; becher(S, cx, yb, w, h, 0.86, 'rgba(120,190,255,.16)');
      for (let i = 0; i < N; i++) { const col = i % 7, l = Math.floor(i / 7), x = cx + (col - 3) * w * 0.128 + (l % 2 - 0.5) * w * 0.05 + 4 * k * Math.sin(t * 1.3 + i), y = yb - h * 0.09 - l * h * 0.13 + 4 * k * Math.cos(t + i * 2), r = Math.min(w * 0.045, h * 0.05), v = T * N - ((i * 17) % N); if (v > 0) { const e = Math.min(1, v * 2); bille(S, x - r * 0.9 * e, y, r, BA); bille(S, x + r * 1.0 * e, y - r * 0.8 * e, r * 0.62, H); } else { bille(S, x, y, r, AC); S.disque(x + r * 0.55, y - r * 0.55, r * 0.42, H); } } S.texte('AH', cx - w * 0.25, yb + 22 * k, 25, AC, 'center', false); S.texte('A⁻ et H₃O⁺', cx + w * 0.15, yb + 22 * k, 25, BA, 'center', false);
      const g = graphe(S, B, { xm: -5.5, xM: -1, ym: 0, yM: 1, px: 1, py: 0.25, fx: (v) => '10' + String(v).replace(/[-0-9]/g, (q) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[q] || '⁻'), fy: (v) => Math.round(v * 100) + ' %', nx: 'C (mol·L⁻¹)', ny: 'proportion qui a réagi : τ', cy: C.vit, ml: 66 }); g.courbe((x) => tau(Math.pow(10, x), K), C.vit, 5.5); g.reperes(lc, T, C.vit); g.point(lc, T, C.vit, 10); S.texte(T < 0.1 ? fmt(T * 100) + ' %' : Math.round(T * 100) + ' %', g.X(lc) + (lc > -2.2 ? -16 : 18) * k, g.Y(T) - 26 * k, 34, C.vit, lc > -2.2 ? 'right' : 'left', false);
    }
  };
}

/* Diagramme de distribution (une ou deux acidités) ; le pH se règle au doigt */
function distribution(cas, options) {
  const g = glisse(12); let G = null;
  return {
    alt: 'Proportions des formes acide et basique en fonction du pH ; elles sont égales quand pH = pKa', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    glisser: { prise(S, x, y) { return G && x > G.x0 - 20 * S.k && x < G.x1 + 20 * S.k && y < S.zone.y + S.zone.h; }, deplacer(S, x) { S.regler('p', borne((x - G.x0) / (G.x1 - G.x0) * 14, 0, 14)); } },
    construire(S) { S.choix(S.groupe(), 'e', cas.map((q, i) => ({ cle: String(i), html: q.n })), '0'); S.curseur(S.groupe(), { cle: 'p', label: 'pH', min: 0, max: 14, pas: 0.05, val: 3, fmt: (x) => fmt(x) }); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, q = cas[+S.v.e], p = g(S.v.p, t), hb = Math.min(58 * k, z.h * 0.13), F = (x) => { const v = [1]; q.pk.forEach((a) => v.push(v[v.length - 1] * Math.pow(10, x - a))); const s = v.reduce((a, b) => a + b); return v.map((b) => b / s); }, col = q.pk.length > 1 ? [AC, C.violet, BA] : [AC, BA]; G = graphe(S, { x: z.x, y: z.y, w: z.w, h: z.h - hb - 14 * k }, { xm: 0, xM: 14, ym: 0, yM: 1, px: 2, py: 0.5, fx: (v) => String(v), fy: (v) => Math.round(v * 100) + ' %', nx: 'pH', mt: 14, ml: 64 });
      q.pk.forEach((a, i) => { S.ligne(G.X(a), G.y1, G.X(a), z.y + z.h, C.vit, 2, 0.75, 8); S.texte('pKₐ' + (q.pk.length > 1 ? (i ? '₂' : '₁') : '') + ' = ' + fmt(a), G.X(a) + 10 * k, G.y1 + 20 * k, 24, C.vit, 'left', false); }); q.f.forEach((n, i) => G.courbe((x) => F(x)[i], col[i], 5.5)); const b = [0].concat(q.pk, [14]), y = z.y + z.h - hb;
      q.f.forEach((n, i) => { S.rect(G.X(b[i]) + 2 * k, y, G.X(b[i + 1]) - G.X(b[i]) - 4 * k, hb, col[i], null, 6 * k, 0.32); S.texte(n, (G.X(b[i]) + G.X(b[i + 1])) / 2, y + hb / 2, large(S) ? 27 : 20, ENCRE, 'center', false); }); S.ligne(G.X(p), G.y1, G.X(p), z.y + z.h, ENCRE, 3.5, 0.9); F(p).forEach((v, i) => { G.point(p, v, col[i], 9); if (v > 0.06) S.texte(Math.round(v * 100) + ' %', G.X(p) + (p > 12 ? -16 : 16) * k, G.Y(v) + (v > 0.9 ? 24 : -22) * k, 25, col[i], p > 12 ? 'right' : 'left', false); });
    }
  };
}
const distrib = () => distribution([{ n: 'acide éthanoïque', f: ['CH₃COOH', 'CH₃COO⁻'], pk: [4.8] }, { n: 'ion ammonium', f: ['NH₄⁺', 'NH₃'], pk: [9.2] }, { n: 'acide méthanoïque', f: ['HCOOH', 'HCOO⁻'], pk: [3.8] }]);
const diacide = () => distribution([{ n: 'acide carbonique', f: ['CO₂,H₂O', 'HCO₃⁻', 'CO₃²⁻'], pk: [6.4, 10.3] }, { n: 'acide sulfureux', f: ['SO₂,H₂O', 'HSO₃⁻', 'SO₃²⁻'], pk: [1.8, 7.2] }, { n: 'acide tartrique', f: ['TH₂', 'TH⁻', 'T²⁻'], pk: [3, 4.4] }]);

/** pH d'un titrage : type (af, aF, bf, bF : acide faible ou fort, base faible ou forte), V en mL, équivalence à 10 mL. */
function pHt(V, type, pk) {
  const V0 = 20, c0 = 0.05, cb = 0.1, a = c0 * V0, dil = V0 + V, x = V * cb, base = type[0] === 'b', K = Math.pow(10, -(base ? 14 - pk : pk)), fort = type[1] === 'F'; let lo = -1, hi = 15;   /* on résout l'électroneutralité par dichotomie, du point de vue d'un acide */
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, h = Math.pow(10, -m), oh = 1e-14 / h, A = fort ? a / dil : a / dil * K / (K + h); if (h + x / dil - oh - A > 0) lo = m; else hi = m; } return base ? 14 - lo : lo;
}
const COLORANTS = { heli: { n: 'Hélianthine', z: [3.1, 4.4], c: [[235, 60, 60], [250, 200, 60]] }, rm: { n: 'Rouge de méthyle', z: [4.2, 6.2], c: [[235, 60, 70], [250, 215, 80]] }, bbt: { n: 'Bleu de bromothymol', z: [6, 7.6], c: [[250, 215, 70], [50, 120, 230]] }, phph: { n: 'Phénolphtaléine', z: [8.2, 10], c: [[225, 235, 245], [235, 60, 150]] } };
/* Choisir un indicateur : la zone de virage doit contenir le pH à l'équivalence */
function indic() {
  const T = 9;
  return {
    alt: 'Titrage d\'un acide faible par la soude : la couleur du bécher change quand le pH traverse la zone de virage de l\'indicateur', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => 'V = ' + fmt(20 * t / T) + ' mL',
    construire(S) { S.choix(S.groupe(), 'i', Object.keys(COLORANTS).map((n) => ({ cle: n, html: COLORANTS[n].n })), 'heli'); },
    dessiner(S, t) {
      const [A, B] = deux(S, large(S) ? 0.26 : 0.42, 26), k = S.k, V = 20 * t / T, q = COLORANTS[S.v.i], p = pHt(V, 'af', 4.8), u = (p - q.z[0]) / (q.z[1] - q.z[0]), col = mel(q.c[0], q.c[1], u).map(Math.round); verrerie(S, A, V / 20, rvb(col, 0.8), 'rgba(170,205,235,.55)', t, V < 20 && t > 0.05);
      const g = graphe(S, B, { xm: 0, xM: 20, ym: 0, yM: 14, px: 5, py: 2, fx: (v) => String(v), fy: (v) => String(v), nx: 'V (mL)', ny: 'pH' }), G = S.ctx.createLinearGradient(0, g.Y(q.z[0]), 0, g.Y(q.z[1])); G.addColorStop(0, rvb(q.c[0], 0.6)); G.addColorStop(1, rvb(q.c[1], 0.6)); S.rect(g.x0, g.Y(q.z[0]), g.x1 - g.x0, g.y0 - g.Y(q.z[0]), rvb(q.c[0], 0.13)); S.rect(g.x0, g.y1, g.x1 - g.x0, g.Y(q.z[1]) - g.y1, rvb(q.c[1], 0.13)); S.rect(g.x0, g.Y(q.z[1]), g.x1 - g.x0, g.Y(q.z[0]) - g.Y(q.z[1]), G); S.texte('zone de virage', g.x1 - 10 * k, (g.Y(q.z[0]) + g.Y(q.z[1])) / 2, 22, '#10151a', 'right', false);
      const f = (v) => pHt(v, 'af', 4.8); g.courbe(f, C.traj, 2.5, 0, 20, { alpha: 0.4 }); if (V > 0.05) g.courbe(f, C.traj, 6, 0, V); S.disque(g.X(10), g.Y(f(10)), 8 * k, null, C.vit, 1, 3.5); S.texte('E', g.X(10) - 18 * k, g.Y(f(10)) - 14 * k, 30, C.vit, 'right'); S.disque(g.X(V), g.Y(p), 10 * k, rvb(col), '#fff', 1, 2.6);
    }
  };
}

/* Solution tampon et eau pure : les mêmes gouttes, deux réponses */
function tampon() {
  let n = 0, d = 1; const ge = glisse(5), gt = glisse(5), pe = () => (n === 0 ? 7 : n > 0 ? 14 + Math.log10(n * 1e-3 / 0.1 / d) : -Math.log10(-n * 1e-3 / 0.1 / d)), pt = () => { const a = 5 - n, b = 5 + n; return b <= 0 ? -Math.log10(-b * 1e-3 / 0.1 / d + 1e-3) : a <= 0 ? 14 + Math.log10(-a * 1e-3 / 0.1 / d + 1e-3) : 4.8 + Math.log10(b / a); }, gouttes = [];
  return {
    alt: 'On ajoute la même quantité d\'acide ou de base dans l\'eau pure et dans une solution tampon : seul le pH de l\'eau pure change beaucoup', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { const g = S.groupe(), aj = (v) => () => { n = borne(n + v, -4, 4); gouttes.push([S.t, v < 0 ? AC : BA]); }; S.bouton(g, '+ goutte d\'acide', aj(-0.5)); S.bouton(g, '+ goutte de base', aj(0.5)); S.bouton(g, 'Recommencer', () => { n = 0; d = 1; }); },
    dessiner(S, t) {
      const Z = deux(S, 0.5, 40), k = S.k, P = [ge(pe(), t), gt(pt(), t)]; Z.forEach((z, i) => {
        const w = Math.min(z.w * 0.44, z.h * 0.6), h = z.h * 0.56, x = z.x + z.w * 0.3, y = z.y + z.h - 10 * k, p = P[i]; becher(S, x, y, w, h, 0.72, rvb(chou(borne(p, 1, 14)), 0.62)); S.texte(i ? 'solution tampon' : 'eau pure', x, z.y + 18 * k, 28, encre(0.95), 'center', false); gouttes.forEach((g) => { const u = (t - g[0]) / 0.45; if (u >= 0 && u < 1) S.disque(x, z.y + 48 * k + (y - h * 0.72 - z.y - 48 * k) * u * u, 9 * k, g[1]); });
        const X = z.x + z.w * 0.86, y0 = z.y + z.h - 14 * k, H2 = z.h * 0.88, Y = (v) => y0 - v / 14 * H2, G = S.ctx.createLinearGradient(0, y0, 0, y0 - H2); for (let j = 0; j <= 14; j++) G.addColorStop(j / 14, rvb(chou(Math.max(1, j)))); S.rect(X - 12 * k, y0 - H2, 24 * k, H2, G, null, 12 * k); [0, 7, 14].forEach((v) => S.texte(String(v), X + 24 * k, Y(v), 20, encre(0.8), 'left', false)); S.fleche(X - 74 * k, Y(p), X - 16 * k, Y(p), ENCRE, 5); S.texte(fmt(p), X - 84 * k, Y(p), 38, ENCRE, 'right', false); });
      while (gouttes.length && t - gouttes[0][0] > 1) gouttes.shift();
    }
  };
}

/* Titrage : évolution des quantités de matière */
function evol() {
  const T = 8, E = 12, R = { '11': [1, 1, 'A + B → P'], '12': [1, 2, 'A + 2 B → P'], '21': [2, 1, '2 A + B → P'] };
  return {
    alt: 'Au cours d\'un titrage, le réactif titré disparaît jusqu\'à l\'équivalence ; ensuite le réactif titrant s\'accumule', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => 'V = ' + fmt(24 * t / T) + ' mL',
    construire(S) { S.choix(S.groupe(), 'r', Object.keys(R).map((n) => ({ cle: n, html: R[n][2] })), '11'); },
    dessiner(S, t) {
      const [A, B] = deux(S, large(S) ? 0.26 : 0.42, 26), k = S.k, V = 24 * t / T, q = R[S.v.r], n0 = 1.2, nb = n0 * q[1] / q[0], a = (v) => Math.max(0, n0 * (1 - v / E)), b = (v) => Math.max(0, nb * (v / E - 1)), p = (v) => n0 / q[0] * Math.min(1, v / E), L = verrerie(S, A, V / 24, 'rgba(120,190,255,.14)', 'rgba(255,180,63,.6)', t, t > 0.05 && V < 24), N = [[a(V), C.pos], [b(V), C.orange], [p(V), C.vert]]; let i = 0; N.forEach((v) => { for (let j = 0; j < Math.round(v[0] * 12); j++, i++) bille(S, L.x + L.w * (0.1 + 0.8 * ((i * 0.618 + 0.1) % 1)) + 3 * k * Math.sin(t * 2 + i), L.y + L.h * (0.14 + 0.76 * ((i * 0.7549 + 0.2) % 1)) + 3 * k * Math.cos(t * 2 + i), 6 * k, v[1]); });
      const yM = Math.max(1.35, nb * 1.05), g = graphe(S, B, { xm: 0, xM: 24, ym: 0, yM, px: 6, py: yM > 2 ? 1 : 0.5, fx: (v) => String(v), nx: 'V (mL)', ny: 'quantités (mmol)' }); S.ligne(g.X(E), g.y0, g.X(E), g.y1, C.vit, 3, 0.9, 9); S.texte('équivalence', g.X(E) + 10 * k, g.y1 + 14 * k, 25, C.vit, 'left', false); [[a, C.pos, 'A (titré)', 2.4, -1], [b, C.orange, 'B (titrant)', 21, -1], [p, C.vert, 'P', 19, -1]].forEach((f) => { g.courbe(f[0], f[1], 2, 0, 24, { alpha: 0.25 }); if (V > 0.05) g.courbe(f[0], f[1], 6, 0, V); g.point(V, f[0](V), f[1], 8); }); S.texte('A, titré', g.X(3.4) + 12 * k, g.Y(a(3.4)) - 16 * k, 25, C.pos, 'left', false); S.texte('B, titrant', g.X(19) - 14 * k, g.Y(b(19)) - 14 * k, 25, C.orange, 'right', false); S.texte('P', g.X(5), g.Y(p(5)) + 28 * k, 27, C.vert, 'left', false);
    }
  };
}

/* Schéma : évolution des quantités de matière au cours d'un titrage (couleurs de la scène précédente) */
function evolution() {
  const L = {};
  return {
    alt: 'Quantités de matière en fonction du volume versé : le réactif titré diminue et s\'annule à l\'équivalence, les produits augmentent puis restent constants, le réactif titrant n\'apparaît qu\'après l\'équivalence', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { const e = large(S) ? 44 : 36; L.n = S.etiquette('n_\\mathrm{A}', C.pos, e, 'nA'); L.v = S.etiquette('V_\\mathrm{E}', C.vit, e, 'VE'); },
    dessiner(S, t) {
      const z = pleine(S, 10), k = S.k, lg = large(S), c = S.ctx, x0 = z.x + (lg ? 92 : 58) * k, x1 = z.x + z.w - (lg ? 30 : 8) * k, y0 = z.y + z.h - 66 * k, y1 = z.y + (lg ? 34 : 78) * k, xE = x0 + (x1 - x0) * 0.62, X = x1 - 26 * k, yA = y0 - (y0 - y1) * 0.88, yP = y0 - (y0 - y1) * 0.62, yB = y0 - (y0 - y1) * 0.62 * (X - xE) / (xE - x0) * 1.25, u = 1.2 * part(t, 0.15, 1.7), a = Math.min(1, u / 0.72), b = part(u, 0.72, 1.2), tx = lg ? 32 : 24;
      S.fleche(x0, y0, x1 + 12 * k, y0, encre(0.85), 2.6); S.fleche(x0, y0, x0, y1 - 14 * k, encre(0.85), 2.6); S.texte('0', x0 - 16 * k, y0, 26, encre(0.85), 'right', false);
      const T1 = lg ? ['quantités de matière dans le bécher'] : ['quantités de matière', 'dans le bécher']; T1.forEach((s, i) => S.texte(s, x0 + 18 * k, y1 + (lg ? 0 : -48 + 28 * i) * k, lg ? 25 : 22, encre(0.9), 'left', false)); S.texte(lg && x1 - xE > 400 * k ? 'volume de solution titrante versé' : 'volume versé', x1 - (lg ? 26 : 0) * k, y0 + 40 * k, lg ? 25 : 22, encre(0.9), 'right', false);
      S.ligne(xE, y0, xE, y1 + 34 * k, C.vit, 3.4, 0.9, 10);
      const seg = (q, col) => { const P = [q[0], [q[0][0] + (q[1][0] - q[0][0]) * a, q[0][1] + (q[1][1] - q[0][1]) * a]]; if (b) P.push([q[1][0] + (q[2][0] - q[1][0]) * b, q[1][1] + (q[2][1] - q[1][1]) * b]); if (a) trace(S, P, col, 6.5); }, d = 3.4 * k;
      seg([[x0, y0 - d], [xE, y0 - d], [X, yB]], C.orange); seg([[x0, y0], [xE, yP], [X, yP]], C.vert); seg([[x0, yA], [xE, y0 + d], [X, y0 + d]], C.pos);
      const lib = (txt, P, Q, f, e, col, v) => { if (!v) return; c.save(); c.globalAlpha = v; c.translate(P[0] + (Q[0] - P[0]) * f, P[1] + (Q[1] - P[1]) * f); c.rotate(Math.atan2(Q[1] - P[1], Q[0] - P[0])); S.texte(txt, 0, e * k, tx, col, 'center', false); c.restore(); }, v = part(t, 1.1, 1.7), ec = lg ? -26 : -20;
      lib('réactif titré', [x0, yA], [xE, y0], 0.28, ec, C.pos, v); lib('produits', [x0, y0], [xE, yP], 0.8, ec, C.vert, v); lib('réactif titrant', [x0, y0], [xE, y0], 0.45, ec, C.orange, v); if (lg) lib('réactif titrant', [xE, y0], [X, yB], 0.56, ec, C.orange, v);
      S.disque(x0, yA, 10 * k, C.pos, '#fff', 1, 2.4); S.disque(xE, y0, 11 * k, C.vit, '#fff', 1, 2.4); S.place(L.n, x0 - (lg ? 48 : 34) * k, yA, 'c'); S.place(L.v, xE, y0 + 40 * k, 'c'); S.texte('équivalence', xE, y1 + 14 * k, lg ? 29 : 24, C.vit, 'center', false);
    }
  };
}

/* Courbes pH = f(V) selon l'espèce titrée */
function titrage() {
  const T = 8, Q = { aF: ['Acide fort', 0], af: ['Acide faible', 4.8], bF: ['Base forte', 0], bf: ['Base faible', 9.2] };
  return {
    alt: 'Courbes de titrage pH-métrique : le saut de pH marque l\'équivalence', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => 'V = ' + fmt(20 * t / T) + ' mL',
    construire(S) { S.choix(S.groupe(), 'c', Object.keys(Q).map((n) => ({ cle: n, html: Q[n][0] })), 'aF'); },
    dessiner(S, t) {
      const [A, B] = deux(S, large(S) ? 0.26 : 0.42, 26), k = S.k, V = 20 * t / T, c = S.v.c, f = (q) => (v) => pHt(v, q, Q[q][1]), p = f(c)(V), L = verrerie(S, A, V / 20, rvb(chou(borne(p, 1, 14)), 0.6), 'rgba(170,205,235,.55)', t, t > 0.05 && V < 20); S.texte('pH ' + fmt(p), L.x + L.w / 2, L.y + L.h * 0.55, 32, '#fff', 'center', false);
      const g = graphe(S, B, { xm: 0, xM: 20, ym: 0, yM: 14, px: 5, py: 2, fx: (v) => String(v), fy: (v) => String(v), nx: 'V versé (mL)', ny: 'pH' }), j = c[0] + (c[1] === 'F' ? 'f' : 'F'); g.courbe(f(j), ENCRE, 3, 0, 20, { alpha: 0.4, dash: 8 }); S.texte(Q[j][0], g.X(0.4), g.Y(f(j)(j[1] === 'f' ? (large(S) ? 3.2 : 9) : 0.4)) + (Q[j][0][0] === 'A' ? -1 : 1) * (c[1] === 'F' ? 1 : -1) * 24 * k, 21, encre(0.65), 'left', false); g.courbe(f(c), C.traj, 2.5, 0, 20, { alpha: 0.4 }); if (V > 0.05) g.courbe(f(c), C.traj, 6, 0, V); if (V > 10.4) { g.reperes(10, f(c)(10), C.vit); g.point(10, f(c)(10), C.vit, 8); S.texte('E', g.X(10) + 16 * k, g.Y(f(c)(10)) + 18 * k, 32, C.vit, 'left'); } g.point(V, p, C.traj, 10);
    }
  };
}

/** Phrase q = [début, fin, lignes] : les lettres arrivent une à une, puis se dispersent. */
const phrase = (S, q, x, y, tx, t) => { if (t < q[0] || t > q[1] + 0.9) return; const c = S.ctx, k = S.k, h = tx * 1.24 * k; c.save(); c.font = tx * k + 'px "Times New Roman", serif'; c.fillStyle = ENCRE; c.textAlign = 'left'; c.textBaseline = 'middle'; let n = 0; q[2].forEach((l, i) => { let X = x - c.measureText(l).width / 2; const Y = y + (i - (q[2].length - 1) / 2) * h; for (let j = 0; j < l.length; j++, n++) { const e = doux(part(t, q[0] + n * 0.022, q[0] + n * 0.022 + 0.55)), s = part(t, q[1] + (n % 7) * 0.03, q[1] + 0.8), a = Math.min(e, 1 - s); const px = X + c.measureText(l.slice(0, j)).width; if (a <= 0 || l[j] === ' ') continue; const r = n * 2.399, D = (1 - e) * 120 * k + s * s * 150 * k; c.save(); c.globalAlpha = a; c.translate(px + D * Math.cos(r), Y + D * Math.sin(r) * 0.8); c.rotate((1 - e + s) * Math.sin(r * 3) * 1.6); c.fillText(l[j], 0, 0); c.restore(); } }); c.restore(); };

/* Méthode des tangentes, pas à pas ; la construction se fait à l'écran, où la perpendiculaire est vraiment à angle droit */
function tang() {
  const T = 27.2, VE = 12, f = (v) => { const c = 1.2 * (1 - v / VE) / (12 + v); return -Math.log10((c + Math.sqrt(c * c + 4e-14)) / 2 > 1e-13 ? (c + Math.sqrt(c * c + 4e-14)) / 2 : 1e-14 / ((-c + Math.sqrt(c * c + 4e-14)) / 2)); }, d = (v) => (f(v + 0.004) - f(v - 0.004)) / 0.008, L = {};
  const TX = [[0.5, 4.9, ['On trace deux tangentes', 'parallèles de part', 'et d\'autre du saut.']], [5.1, 9.0, ['On trace une', 'perpendiculaire à ces', 'deux tangentes.']], [9.3, 14.3, ['On détermine le milieu', 'entre les deux points', 'd\'intersection.']], [14.6, 18.9, ['On fait passer une', '3ᵉ parallèle par ce point.']], [19.2, 99, ['Les coordonnées de son', 'point d\'intersection avec', 'la courbe nous donnent le', 'volume équivalent et le', 'pH à l\'équivalence !']]];
  return {
    alt: 'Méthode des tangentes : deux tangentes parallèles de part et d\'autre du saut, une perpendiculaire, le milieu des deux points d\'intersection, une troisième parallèle par ce milieu ; elle coupe la courbe à l\'équivalence', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { const e = large(S) ? 42 : 34; L.v = S.etiquette('V_\\mathrm{E}', C.vit, e, 'VE'); L.p = S.etiquette('\\mathrm{pH_E}', C.vit, e, 'pHE'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, lg = large(S), c = S.ctx, hp = lg ? 0 : 170 * k, G = graphe(S, { x: z.x, y: z.y + hp, w: z.w, h: z.h - hp - 14 * k }, { xm: 0, xM: 25, ym: 0, yM: 13.2, px: 5, py: 2, fx: (v) => String(v), fy: (v) => String(v), nx: lg ? '' : 'V ajouté (mL)', ny: 'pH', cy: C.pos, ml: lg ? 84 : 62, mb: 46 }), ex = (G.x1 - G.x0) / 25, ey = (G.y0 - G.y1) / 13.2, m = borne(0.92 * ex / ey, 0.3, 1.05);
      let a = 6, b = VE - 0.01; for (let i = 0; i < 50; i++) { const q = (a + b) / 2; if (d(q) < m) a = q; else b = q; } const v1 = a; a = VE + 0.01; b = 20; for (let i = 0; i < 50; i++) { const q = (a + b) / 2; if (d(q) > m) a = q; else b = q; } const v2 = a;
      /* direction des tangentes et de la perpendiculaire, à l'écran */
      const n = Math.hypot(ex, m * ey), D = [ex / n, -m * ey / n], P1 = [G.X(v1), G.Y(f(v1))], P2 = [G.X(v2), G.Y(f(v2))], E = [G.X(VE), G.Y(7)], au = (p, s) => [p[0] + D[0] * s, p[1] + D[1] * s], xv = (p, x) => au(p, (x - p[0]) / D[0]), M0 = xv(E, G.X(VE - (lg ? 0.9 : 2.6))), I1 = au(P1, (M0[0] - P1[0]) * D[0] + (M0[1] - P1[1]) * D[1]), w = (I1[0] - P2[0]) * D[0] + (I1[1] - P2[1]) * D[1], I2 = au(P2, w), M = [(I1[0] + I2[0]) / 2, (I1[1] + I2[1]) / 2], N = [(I2[0] - I1[0]), (I2[1] - I1[1])];
      const dr = (p, q, u, col, ep, al) => { if (u > 0) trace(S, [p, [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]], col, ep, { dash: col === C.force ? 11 : 4, lueur: 0, alpha: al || 1 }); }, los = (p, u, col) => { if (!u) return; const r = 10 * k * (2.2 - 1.2 * u); c.save(); c.globalAlpha = u; c.shadowColor = col; c.shadowBlur = 16 * k; c.fillStyle = col; c.translate(p[0], p[1]); c.rotate(Math.PI / 4); c.fillRect(-r * 0.75, -r * 0.75, r * 1.5, r * 1.5); c.restore(); }, e = (s, r) => doux(part(t, s, r));
      c.save(); c.beginPath(); c.rect(G.x0 - 2 * k, G.y1 - 12 * k, G.x1 - G.x0 + 14 * k, G.y0 - G.y1 + 12 * k); c.clip();
      dr(xv(P2, G.X(v2 - 5.6 / m)), xv(P2, G.X(v2 + 2.4 / m)), e(2.2, 3.4), C.force, 3.6); dr(xv(P1, G.X(v1 - 3 / m)), xv(P1, G.X(v1 + 6.6 / m)), e(3.6, 4.9), C.force, 3.6); dr([I1[0] - N[0] * 0.42, I1[1] - N[1] * 0.42], [I2[0] + N[0] * 0.42, I2[1] + N[1] * 0.42], e(7, 8.2), '#D9E2E8', 3, 0.9); dr(xv(E, G.X(VE - 5 / m)), xv(E, G.X(VE + 4.2 / m)), e(16.8, 18.1), C.force, 3.6); c.restore();
      { const Q = []; for (let i = 0; i <= 260; i++) { const x = i / 260; Q.push(i < 100 ? 11.4 * i / 100 : i < 200 ? 11.4 + 1.2 * (i - 100) / 100 : 12.6 + 12.4 * (i - 200) / 60); } trace(S, Q.map((v) => [G.X(v), G.Y(f(v))]), C.pos, 6); }
      const lt = 13 * k; if (t > 7) { const u = e(8, 8.4); if (u) { const q = 15 * k, h = [-N[0] / Math.hypot(...N) * -q, N[1] / Math.hypot(...N) * q]; trace(S, [[I1[0] + D[0] * q, I1[1] + D[1] * q], [I1[0] + D[0] * q + h[0], I1[1] + D[1] * q + h[1]], [I1[0] + h[0], I1[1] + h[1]]], '#D9E2E8', 2.4, { lueur: 0, alpha: u }); } } los(I1, e(7.3, 7.8), C.vit); los(I2, e(7.9, 8.4), C.vit);
      /* codage des deux longueurs égales, puis le milieu */
      [[I1, 12.3], [I2, 12.7]].forEach((q) => { const u = e(q[1], q[1] + 0.5); if (!u) return; const x = (q[0][0] + M[0]) / 2, y = (q[0][1] + M[1]) / 2, nn = Math.hypot(...N); [-1, 1].forEach((s) => { const X = x + s * 4.5 * k * N[0] / nn, Y = y + s * 4.5 * k * N[1] / nn, g = 1 + 5 * (1 - u); trace(S, [[X - D[0] * lt * g, Y - D[1] * lt * g], [X + D[0] * lt * g, Y + D[1] * lt * g]], C.vert, 4, { alpha: u }); }); }); los(M, e(13.1, 13.6), C.orange);
      /* équivalence */
      const u = e(23.8, 24.3), r = e(24.3, 25.5); if (r) { S.fleche(E[0], E[1], E[0] + (G.x0 - E[0]) * r, E[1], C.vit, 4); S.fleche(E[0], E[1], E[0], E[1] + (G.y0 - E[1]) * r, C.vit, 4); } if (u) { lueur(S, E[0], E[1], (30 + 70 * Math.sin(Math.PI * part(t, 23.8, 25))) * k, 'rgba(255,107,107,.75)', u); S.disque(E[0], E[1], 11 * k, C.rouge, '#fff', u, 2.6); }
      const vu = t > 25.4; [L.v, L.p].forEach((q) => { const o = q.el || q; if (o.style) o.style.visibility = vu ? 'visible' : 'hidden'; }); S.place(L.v, E[0], vu ? G.y0 + 26 * k : -500 * k, 'c'); S.place(L.p, G.x0 - (lg ? 46 : 36) * k, vu ? E[1] : -500 * k, 'c');
      if (lg) nomAxe(S, 'volume de base ajouté (mL)', G.x1, G.y0 + 40 * k, 20, encre(0.95), 'right');
      TX.forEach((q) => { const l = q[2].length, tx = lg ? Math.min(35, 5.9 * ey / k / 1.24 / Math.max(l, 4)) : 28; phrase(S, q, lg ? G.X(20.6) : S.W / 2, lg ? G.Y(0.5) - Math.max(l, 4) * tx * 0.62 * k : z.y + 82 * k, tx, t); });
    }
  };
}

/* Titrage conductimétrique : les deux droites, en écartant les points proches de la rupture */
function droites() {
  const T = 16.5, Y = [2.72, 2.58, 2.45, 2.32, 2.2, 2.07, 1.95, 1.83, 1.71, 1.59, 1.47, 1.36, 1.34, 1.58, 1.92, 2.24, 2.56, 2.88, 3.19, 3.5, 3.8, 4.1, 4.38, 4.67, 4.95, 5.23], L = {}, reg = (i0, i1) => { let n = 0, x = 0, y = 0, xx = 0, xy = 0; for (let i = i0; i <= i1; i++) { n++; x += i; y += Y[i]; xx += i * i; xy += i * Y[i]; } const b = (n * xy - x * y) / (n * xx - x * x); return [(y - b * x) / n, b]; }, D1 = reg(0, 9), D2 = reg(15, 25), VE = (D1[0] - D2[0]) / (D2[1] - D1[1]), SE = D1[0] + D1[1] * VE;
  const TX = [[2.4, 5.6, ['On écarte les points', 'trop proches de la rupture.']], [6, 10.2, ['On trace les deux droites.']], [10.6, 99, ['Leur intersection donne', 'le volume équivalent et', 'la conductivité à l\'équivalence.']]];
  return {
    alt: 'Courbe de titrage conductimétrique : on écarte les points proches de la rupture de pente, on trace deux droites, et leur intersection donne le volume équivalent et la conductivité à l\'équivalence', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { const e = large(S) ? 42 : 34; L.v = S.etiquette('V_\\mathrm{E}', C.force, e, 'VE'); L.s = S.etiquette('\\sigma_\\mathrm{E}', C.force, e, 'σE'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, lg = large(S), hp = lg ? 0 : 116 * k, G = graphe(S, { x: z.x, y: z.y + hp, w: z.w, h: z.h - hp - 14 * k }, { xm: 0, xM: 25.6, ym: 0, yM: 5.5, px: 5, py: 1, fx: (v) => String(v), fy: (v) => String(v), nx: lg ? '' : 'V versé (mL)', ny: 'σ (10⁻⁴ mS·cm⁻¹)', ml: lg ? 76 : 54, mb: 46 }), e = (a, b) => doux(part(t, a, b)); if (lg) nomAxe(S, 'volume versé (mL)', G.x1, G.y0 + 40 * k, 20, encre(0.95), 'right');
      const dr = (D, x0, x1, u, col) => { if (u) trace(S, [[G.X(x0), G.Y(D[0] + D[1] * x0)], [G.X(x0 + (x1 - x0) * u), G.Y(D[0] + D[1] * (x0 + (x1 - x0) * u))]], col, 4.2, { lueur: 6 }); }; dr(D1, 0, 14.8, e(6.4, 7.8), C.vit); dr(D2, 25.3, 10.6, e(8.2, 9.6), C.vert);
      const gris = e(3.2, 4), q = 7.5 * k; Y.forEach((y, i) => { const u = e(0.1 + i * 0.07, 0.4 + i * 0.07); if (!u) return; const pr = i > 9 && i < 15, X = G.X(i), Yy = G.Y(y), r = q * u, tr = (col, al) => { S.ligne(X - r, Yy - r, X + r, Yy + r, col, 4.4, al); S.ligne(X - r, Yy + r, X + r, Yy - r, col, 4.4, al); }; if (pr) { tr(C.pos, 1 - gris); if (gris) tr('#AEB6BC', gris * 0.8); } else tr(C.pos, 1); }); const h = e(2.6, 3.3) * (1 - e(5.6, 6.3)); if (h) { const c = S.ctx; c.save(); c.globalAlpha = h; c.strokeStyle = encre(0.8); c.lineWidth = 2.6 * k; c.setLineDash([8 * k, 7 * k]); c.beginPath(); c.ellipse(G.X(12), G.Y(1.58), (G.X(3) - G.X(0)), Math.max(34 * k, (G.Y(0) - G.Y(0.72))), 0, 0, 7); c.stroke(); c.restore(); }
      const X = G.X(VE), Yy = G.Y(SE), u = e(11, 11.5), r = e(12.8, 14.2); if (r) { S.fleche(X, Yy, X + (G.x0 - X) * r, Yy, C.force, 4); S.fleche(X, Yy, X, Yy + (G.y0 - Yy) * r, C.force, 4); } if (u) { lueur(S, X, Yy, (26 + 60 * Math.sin(Math.PI * part(t, 11, 12.2))) * k, 'rgba(255,150,141,.7)', u); S.disque(X, Yy, 11 * k, C.force, '#fff', u, 2.6); }
      const vu = t > 14.2; [L.v, L.s].forEach((o) => { const el = o.el || o; if (el.style) el.style.visibility = vu ? 'visible' : 'hidden'; }); S.place(L.v, X, vu ? G.y0 + 26 * k : -500 * k, 'c'); S.place(L.s, G.x0 - (lg ? 48 : 32) * k, vu ? Yy : -500 * k, 'c');
      TX.forEach((p) => phrase(S, p, lg ? G.X(7.4) : S.W / 2, lg ? G.Y(4.45) : z.y + 54 * k, lg ? 35 : 28, t));
    }
  };
}

/* Deux titrages conductimétriques : les ions présents dans le bécher expliquent les deux pentes */
function cond() {
  /* places des ions dans le bécher (fractions de la largeur et de la hauteur) : l'ion qui en remplace un autre prend sa place */
  const P5 = (i) => { const n = (i * 7 + 3) % 25, l = Math.floor(n / 5); return [0.1 + 0.19 * (n % 5) + (l % 2 ? 0.045 : 0), 0.13 + 0.175 * l]; }, P3 = (i) => { const n = (i * 4 + 1) % 15, l = Math.floor(n / 5); return [0.1 + 0.19 * (n % 5) + (l % 2 ? 0.045 : 0), [0.31, 0.67, 0.85][l]]; }, PA = [[0.24, 0.13], [0.74, 0.13], [0.3, 0.49], [0.8, 0.49]], n4 = (x) => Math.round(4 * Math.max(0, x));
  const T = 10, VE = 10, Na = ['Na⁺', 5], Q = {
    ag: { n: 'NaCl par AgNO₃', ions: [[...Na, C.vert, () => 1, P5], ['Cl⁻', 7.6, C.vit, (x) => Math.max(0, 1 - x), (j) => P5(4 + j)], ['NO₃⁻', 7.1, C.pos, (x) => x, (j) => P5(j < 4 ? 7 - j : 4 + j)], ['Ag⁺', 6.2, C.force, (x) => Math.max(0, x - 1), (j) => P5(12 + j)]], tx: [['Cl⁻ remplacé par NO₃⁻', 'σ diminue légèrement'], ['Ag⁺ et NO₃⁻ s\'ajoutent', 'σ augmente']], y: [0.265, 0.2] },
    ac: { n: 'CH₃COOH par la soude', ions: [['CH₃COOH', 0, '#AEB6BC', (x) => Math.max(0, 1 - x), (j) => PA[j]], ['CH₃COO⁻', 4.1, C.vit, (x) => Math.min(1, x), (j) => PA[3 - j]], [...Na, C.force, (x) => x, P3], ['HO⁻', 19.9, C.pos, (x) => Math.max(0, x - 1), (j) => P3(8 + j)]], tx: [['CH₃COO⁻ et Na⁺ apparaissent', 'σ augmente'], ['HO⁻ et Na⁺ s\'ajoutent', 'σ augmente plus vite']], y: [0.5, 0.155] } };
  return {
    alt: 'Titrages conductimétriques du chlorure de sodium par le nitrate d\'argent et de l\'acide éthanoïque par la soude : les ions présents expliquent la pente de la courbe avant et après l\'équivalence', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => 'V = ' + fmt(20 * part(t, 0.4, T - 0.6)) + ' mL',
    construire(S) { S.choix(S.groupe(), 'c', Object.keys(Q).map((n) => ({ cle: n, html: Q[n].n })), 'ag'); },
    dessiner(S, t) {
      const lg = large(S), [A, B] = deux(S, lg ? 0.3 : 0.4, 26), k = S.k, V = 20 * part(t, 0.4, T - 0.6), q = Q[S.v.c], sg = (v) => q.ions.reduce((a, i) => a + i[1] * i[3](v / VE), 0), L = verrerie(S, A, V / 20, 'rgba(120,190,255,.14)', 'rgba(170,205,235,.55)', t, V > 0.05 && V < 20);
      if (S.v.c === 'ag') { const p = Math.min(1, V / VE); if (p > 0.02) for (let i = 0; i < 46 * p; i++) S.disque(L.x + L.w * (0.06 + 0.88 * ((i * 0.618 + 0.3) % 1)), L.y + L.h - (5 + 5 * (Math.floor(i / 16))) * k, 4.6 * k, '#F2F4F6', null, 0.95); }
      const ro = Math.min(14.5 * k, L.w * 0.066, L.h * 0.105); q.ions.forEach((e, m) => { const x4 = V / VE, disp = m === (S.v.c === 'ag' ? 1 : 0), n = disp ? 4 - Math.min(4, n4(x4)) : n4(e[3](x4)), gd = e[0].length > 5; for (let u = 0; u < n; u++) { const pl = e[4](u), x = L.x + L.w * pl[0] + 2.4 * k * Math.sin(t * 2 + u * 2 + m), y = L.y + L.h * pl[1] + 2.4 * k * Math.cos(t * 1.7 + u * 3 + m), f = ro / k; if (gd) { S.rect(x - 2.35 * ro, y - 0.78 * ro, 4.7 * ro, 1.56 * ro, e[2], null, 0.78 * ro, 0.95); S.texte(e[0], x, y, f, '#10151a', 'center', false); } else { S.disque(x, y, ro, e[2], null, 0.95); S.texte(e[0], x, y, e[0].length > 3 ? f * 0.88 : f, '#10151a', 'center', false); } } });
      const M = sg(20) * 1.12, G = graphe(S, B, { xm: 0, xM: 20, ym: 0, yM: M, px: 5, fx: (v) => (v === VE ? '' : String(v)), nx: '', ny: 'conductivité σ', ml: 20, mb: 44 }), un = part(V, 9.6, 10.6); nomAxe(S, 'V versé (mL)', G.x1, G.y0 + 38 * k, 20, encre(0.95), 'right'); G.courbe(sg, C.traj, 2.4, 0, 20, { alpha: 0.28 }); if (V > 0.05) { G.courbe(sg, C.traj, 6, 0, Math.min(V, VE)); if (V > VE) G.courbe(sg, C.traj, 6, VE, V); }
      if (un) { S.ctx.save(); S.ctx.globalAlpha = un; S.ligne(G.X(VE), G.y0, G.X(VE), G.y1, C.vit, 3.4, 0.9, 9); S.texte('Vᴇ', G.X(VE), G.y0 + 20 * k, 30, C.vit, 'center'); S.ctx.restore(); } if (V < 20) G.point(V, sg(V), C.vit, 9);
      q.tx.forEach((l, n) => { if (!lg) l = [l[0].replace(' apparaissent', ''), l[1]]; const a = n ? part(V, 11.5, 13) : part(V, 1, 2.5); if (!a) return; const x = G.X(n ? 15 : 5), y = G.y0 - (G.y0 - G.y1) * q.y[n], w = (G.X(VE) - G.X(0)) * 0.95, c = S.ctx; let tx = lg ? 27 : 21; c.save(); c.globalAlpha = a; c.font = tx * k + 'px "Times New Roman", serif'; tx *= Math.min(1, w / c.measureText(l[0]).width); S.texte(l[0], x, y - tx * 0.62 * k, tx, encre(0.95), 'center', false); S.texte(l[1], x, y + tx * 0.68 * k, tx, C.traj, 'center', false); c.restore(); });
    }
  };
}
export const SCENES = { couples, echange, ph, dilution, distrib, diacide, indic, tampon, evol, evolution, titrage, tang, droites, cond };
