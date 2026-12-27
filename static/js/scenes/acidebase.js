/* Chapitres « Transformations acide-base », « Force des acides » et « Titrages » */
import { C, ENCRE, encre, CLAIR, doux, part, large, deux, pleine, trace, bille, lueur, graphe, phase, glisse, becher, titrage as verrerie, rvb, mel, fmt, borne, sci } from './outils.js';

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
      const g = graphe(S, B, { xm: 0, xM: 20, ym: 0, yM: 14, px: 5, py: 2, fx: (v) => String(v), fy: (v) => String(v), nx: 'V versé (mL)', ny: 'pH' }), j = c[0] + (c[1] === 'F' ? 'f' : 'F'); g.courbe(f(j), ENCRE, 3, 0, 20, { alpha: 0.4, dash: 8 }); S.texte(Q[j][0], g.X(0.4), g.Y(f(j)(0.4)) + (Q[j][0][0] === 'A' ? -1 : 1) * (c[1] === 'F' ? 1 : -1) * 24 * k, 21, encre(0.65), 'left', false); g.courbe(f(c), C.traj, 2.5, 0, 20, { alpha: 0.4 }); if (V > 0.05) g.courbe(f(c), C.traj, 6, 0, V); if (V > 10.4) { g.reperes(10, f(c)(10), C.vit); g.point(10, f(c)(10), C.vit, 8); S.texte('E', g.X(10) + 16 * k, g.Y(f(c)(10)) + 18 * k, 32, C.vit, 'left'); } g.point(V, p, C.traj, 10);
    }
  };
}

/* Méthode des tangentes, pas à pas */
function tang() {
  const D = 1.8, f = (v) => pHt(v, 'af', 4.8);
  return {
    alt: 'Méthode des tangentes : deux tangentes parallèles de part et d\'autre du saut, une droite équidistante, et le volume à l\'équivalence', duree: 5 * D, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire() {},
    dessiner(S, t) {
      const z = pleine(S), k = S.k, g = graphe(S, z, { xm: 0, xM: 20, ym: 0, yM: 14, px: 5, py: 2, fx: (v) => String(v), fy: (v) => String(v), nx: 'V versé (mL)', ny: 'pH' }), e = (n) => doux(part(t, n * D, n * D + 1.1)), d = (v) => (f(v + 0.01) - f(v - 0.01)) / 0.02, m = 0.62; let v1 = 5, v2 = 10.1; { let a = 5, b = 9.99; for (let i = 0; i < 50; i++) { const q = (a + b) / 2; if (d(q) < m) a = q; else b = q; } v1 = a; a = 10.02; b = 16; for (let i = 0; i < 50; i++) { const q = (a + b) / 2; if (d(q) > m) a = q; else b = q; } v2 = a; }
      g.courbe(f, C.traj, 5.5, 0, 20 * Math.max(0.001, e(0))); const dr = (x0, y0, u, col, l) => { const L = l || 8.4, a = [x0 - L / 2, y0 - m * L / 2], n = [a[0] + L * u, a[1] + m * L * u]; trace(S, [[g.X(a[0]), g.Y(a[1])], [g.X(n[0]), g.Y(n[1])]], col, 4.5); }; let u = e(1); if (u) { dr(v1, f(v1), u, C.pos); g.point(v1, f(v1), C.pos, 7); } u = e(2); if (u) { dr(v2, f(v2), u, C.pos); g.point(v2, f(v2), C.pos, 7); S.texte('parallèle', g.X(v2 + 3), g.Y(f(v2) + m * 3) - 26 * k, 25, C.pos, 'center', false); }
      const i1 = f(v1) - m * v1, i2 = f(v2) - m * v2, im = (i1 + i2) / 2, ve = 10, ym = m * ve + im; u = e(3); if (u) { dr(ve, ym, u, C.orange); const xa = 13.2, a = [xa, m * xa + i1], b = [xa, m * xa + i2]; if (u > 0.7) { [[a, 1], [b, -1]].forEach((q) => { const y = m * xa + im; S.fleche(g.X(xa), g.Y(y), g.X(xa), g.Y(q[0][1]), encre(0.8), 2); }); S.texte('même distance', g.X(xa) + 14 * k, g.Y(m * xa + im - 1.4), 23, encre(0.85), 'left', false); } } u = e(4); if (u) { const y = f(ve); S.ligne(g.X(ve), g.Y(y), g.X(ve), g.Y(y) + (g.y0 - g.Y(y)) * u, C.vit, 4, 1, 9); g.point(ve, y, C.vit, 10); S.texte('E', g.X(ve) - 18 * k, g.Y(y) - 12 * k, 34, C.vit, 'right'); if (u > 0.8) S.texte('Vᴇ', g.X(ve) + 14 * k, g.y0 - 24 * k, 34, C.vit, 'left'); }
    }
  };
}

/* Titrage conductimétrique : les ions se remplacent */
function cond() {
  const T = 9, Q = { hcl: { n: 'HCl par la soude', a: [['H₃O⁺', 35, AC, 1, 0], ['Cl⁻', 7.6, C.vert, 1, 1]], b: [['Na⁺', 5, C.orange], ['HO⁻', 19.8, BA]] }, ag: { n: 'Cl⁻ par Ag⁺', a: [['Cl⁻', 7.6, C.vert, 1, 0], ['Na⁺', 5, C.orange, 1, 1]], b: [['NO₃⁻', 7.1, C.violet], ['Ag⁺', 6.2, C.cyan]] } };
  return {
    alt: 'Titrage conductimétrique : la conductivité change de pente à l\'équivalence', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => 'V = ' + fmt(20 * t / T) + ' mL',
    construire(S) { S.choix(S.groupe(), 'c', Object.keys(Q).map((n) => ({ cle: n, html: Q[n].n })), 'hcl'); },
    dessiner(S, t) {
      const [A, B] = deux(S, large(S) ? 0.3 : 0.44, 26), k = S.k, V = 20 * t / T, q = Q[S.v.c], n = (v) => [Math.max(0, 1 - v / 10), 1, v / 10, Math.max(0, v / 10 - 1)], sg = (v) => { const m = n(v); return m[0] * q.a[0][1] + m[1] * q.a[1][1] + m[2] * q.b[0][1] + m[3] * q.b[1][1]; }, L = verrerie(S, A, V / 20, 'rgba(120,190,255,.14)', 'rgba(170,205,235,.55)', t, t > 0.05 && V < 20), m = n(V), I = [q.a[0], q.a[1], q.b[0], q.b[1]]; let i = 0; I.forEach((e, j) => { for (let c = 0; c < Math.round(m[j] * 7); c++, i++) { const x = L.x + L.w * (0.13 + 0.74 * ((i * 0.618 + 0.05) % 1)) + 4 * k * Math.sin(t * 2 + i), y = L.y + L.h * (0.15 + 0.72 * ((i * 0.7549 + 0.13) % 1)) + 4 * k * Math.cos(t * 1.7 + i); S.disque(x, y, 14 * k, e[2], null, 0.9); S.texte(e[0], x, y, 14, '#10151a', 'center', false); } });
      const M = Math.max(sg(0), sg(20)) * 1.12, g = graphe(S, B, { xm: 0, xM: 20, ym: 0, yM: M, px: 5, fx: (v) => String(v), nx: 'V versé (mL)', ny: 'conductivité σ', ml: 20 }); g.courbe(sg, C.traj, 2, 0, 20, { alpha: 0.3 }); for (let v = 0; v <= V + 1e-9; v++) { S.ligne(g.X(v) - 7 * k, g.Y(sg(v)) - 7 * k, g.X(v) + 7 * k, g.Y(sg(v)) + 7 * k, C.traj, 3.6); S.ligne(g.X(v) - 7 * k, g.Y(sg(v)) + 7 * k, g.X(v) + 7 * k, g.Y(sg(v)) - 7 * k, C.traj, 3.6); } const u = doux(part(t, 8, 8.8)); if (u) { const l = (a, b, x0, x1) => trace(S, [[g.X(x0), g.Y(a + b * x0)], [g.X(x0 + (x1 - x0) * u), g.Y(a + b * (x0 + (x1 - x0) * u))]], C.pos, 4); const b1 = (sg(9) - sg(0)) / 9, b2 = (sg(20) - sg(11)) / 9; l(sg(0), b1, 0, 12.5); l(sg(11) - 11 * b2, b2, 20, 7.5); if (u > 0.9) { S.ligne(g.X(10), g.Y(sg(10)), g.X(10), g.y0, C.vit, 4, 1, 9); S.texte('Vᴇ', g.X(10) + 14 * k, g.y0 - 24 * k, 34, C.vit, 'left'); } } else if (V < 20) g.point(V, sg(V), C.vit, 8);
    }
  };
}
export const SCENES = { couples, echange, ph, dilution, distrib, diacide, indic, tampon, evol, evolution, titrage, tang, cond };
