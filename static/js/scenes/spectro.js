/* Méthodes physiques d'analyse : cercle chromatique, spectres de colorants, chlorophylle, vibrations de CO₂ */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, bille, lueur, graphe, phase, glisse, becher, rvb, spectre as teinte, borne } from './outils.js';
import { couleurT } from './chimie.js';
import { COLORANTS, CHLOROPHYLLES } from './spectres-donnees.js';
import { VIBRATIONS } from './vibrations-donnees.js';

const interp = (L, pas) => (l) => { const u = borne((l - 380) / pas, 0, L.length - 1), i = Math.min(L.length - 2, Math.floor(u)); return L[i] + (L[i + 1] - L[i]) * (u - i); };
/** Fond arc-en-ciel d'un graphe gradué en longueurs d'onde */
function arc(S, G, a, b, al) { const c = S.ctx, g = c.createLinearGradient(G.x0, 0, G.x1, 0); for (let i = 0; i <= 40; i++) g.addColorStop(i / 40, rvb(teinte(a + (b - a) * i / 40), al)); S.rect(G.x0, G.y1, G.x1 - G.x0, G.y0 - G.y1, g); }

/* Cercle chromatique : on choisit la couleur absorbée, la couleur perçue est en face */
const CERCLE = [['jaune', '#FBE04A', '560-590 nm'], ['orange', '#F09A33', '590-625 nm'], ['rouge-orange', '#E2483A', '625-650 nm'], ['rouge', '#C22F4C', '650-800 nm'], ['magenta', '#E0308A', 'bleu + rouge'], ['violet', '#8142A6', '380-420 nm'], ['indigo', '#4F3BA6', '420-465 nm'], ['bleu', '#3575D0', '465-485 nm'], ['cyan', '#47A9EE', '485-510 nm'], ['bleu-vert', '#4DB9B4', '510-520 nm'], ['vert', '#74BE45', '520-550 nm'], ['jaune-vert', '#D3DE48', '550-560 nm']];
function disque() {
  let O = null, n = 7, A = 7, ta = 0; const DA = Math.PI / 6;
  return {
    alt: 'Cercle chromatique : on touche la couleur absorbée par la solution ; la couleur perçue est diamétralement opposée', vivant: 1, haut: 10, monde: { w: 10, h: 5 },
    glisser: { prise(S, x, y) { return !!O && Math.hypot(x - O[0], y - O[1]) < O[2] * 1.45 && Math.hypot(x - O[0], y - O[1]) > O[2] * 0.3; }, deplacer(S, x, y) { n = ((Math.round((Math.atan2(y - O[1], x - O[0]) + Math.PI / 2) / DA) % 12) + 12) % 12; } },
    construire(S) { S.bascule(S.groupe(), 'p', 'Couleur perçue', true); },
    dessiner(S, t) {
      const z = pleine(S, 6), k = S.k, c = S.ctx, lg = large(S), R = lg ? Math.min(z.h * 0.385, z.w * 0.27) : Math.min(z.w * 0.272, z.h * 0.34), r = R * 0.66, x = S.W / 2, y = z.y + z.h / 2, m = (n + 6) % 12, v = S.v.p; O = [x, y, R]; const d = ((n - A) % 12 + 18) % 12 - 6; A += d * (1 - Math.exp(-11 * borne(t - ta, 0, 0.5))); ta = t; const aA = -Math.PI / 2 + A * DA, fini = Math.abs(d) < 0.3;
      CERCLE.forEach((q, i) => { const e = i === n ? 1 : i === m && v ? 1 : 0, a = -Math.PI / 2 + i * DA, dr = e * R * 0.045, X = x + dr * Math.cos(a), Y = y + dr * Math.sin(a); c.save(); c.globalAlpha = e ? 1 : 0.5; if (e) { c.shadowColor = q[1]; c.shadowBlur = 26 * k; } c.fillStyle = q[1]; c.beginPath(); c.arc(X, Y, R, a - DA / 2 + 0.012, a + DA / 2 - 0.012); c.arc(X, Y, r, a + DA / 2 - 0.018, a - DA / 2 + 0.018, true); c.closePath(); c.fill(); if (e) { c.shadowBlur = 0; c.strokeStyle = '#fff'; c.lineWidth = 3 * k; c.stroke(); } c.restore();
        const ca = Math.cos(a), sa = Math.sin(a), t1 = lg ? 25 : 19, t2 = lg ? 19 : 14.5, al = e ? 1 : 0.62, an = Math.abs(ca) < 0.1 ? 'center' : ca > 0 ? 'left' : 'right', rx = R * 1.05 + (lg ? 22 : 11) * k, ry = R * 1.05 + (lg ? 34 : 30) * k; S.texte(q[0], x + rx * ca, y + ry * sa - t1 * 0.42 * k, e ? t1 * 1.12 : t1, encre(al), an, false); S.texte(q[2], x + rx * ca, y + ry * sa + t2 * 0.72 * k, t2, encre(al * 0.85), an, false); });
      /* la solution, au centre : elle retient une couleur, on voit celle d'en face */
      const h = r * 0.62, w = h * 0.92, col = CERCLE[m][1], ex = Math.cos(aA), ey = Math.sin(aA), p0 = r * 0.93, p1 = r * 0.56; if (v && fini) S.fleche(x - ex * p1, y - ey * p1, x - ex * p0, y - ey * p0, col, 8); const u = (t * 0.7) % 1; for (let i = 0; i < 2; i++) { const s = (u + i / 2) % 1, q = p0 - (p0 - p1 * 0.9) * s; S.disque(x + ex * q, y + ey * q, 9 * k * (1 - 0.5 * s), CERCLE[n][1], '#fff', (1 - s) * 0.95, 1.6); }
      becher(S, x, y + h * 0.52, w, h, 0.74, v ? col : 'rgba(255,255,255,.12)'); if (!v) S.texte('?', x, y + h * 0.16, h * 0.55 / k, ENCRE, 'center', false);
      const lx = lg ? z.x + 6 * k : z.x + 4 * k, ly = lg ? z.y + 30 * k : z.y + 22 * k, tt = lg ? 32 : 25; S.disque(lx + 15 * k, ly, 14 * k, CERCLE[n][1], '#fff', 1, 2); S.texte('absorbée', lx + 40 * k, ly, tt, ENCRE, 'left', false); const xr = lg ? z.x + z.w - 6 * k : z.x + z.w - 4 * k; S.disque(xr - 15 * k, ly, 14 * k, v ? col : 'rgba(0,0,0,.25)', '#fff', 1, 2); S.texte('perçue', xr - 40 * k, ly, tt, ENCRE, 'right', false);
    }
  };
}

/* Spectres d'absorption de quelques colorants */
const COUR = COLORANTS.map((q) => interp(q[3], 5)), LM = COUR.map((f) => { let m = 400; for (let l = 400; l <= 740; l += 2) if (f(l) > f(m)) m = l; return m; });
function eprouvette(S, x, y, w, h, col, sel) {
  const c = S.ctx, k = S.k, r = w / 2, f = (y1) => { c.beginPath(); c.moveTo(x - r, y1); c.lineTo(x - r, y + h - r); c.arc(x, y + h - r, r, Math.PI, 0, true); c.lineTo(x + r, y1); }; c.save(); if (sel) { c.shadowColor = rvb(col); c.shadowBlur = 24 * k; } f(y + h * 0.24); c.closePath(); c.fillStyle = rvb(col, 0.95); c.fill(); c.shadowBlur = 0; f(y); c.strokeStyle = encre(sel ? 1 : 0.6); c.lineWidth = (sel ? 3.6 : 2.4) * k; c.lineCap = 'round'; c.stroke(); S.ligne(x - r * 0.5, y + h * 0.32, x - r * 0.5, y + h * 0.78, '#fff', 3, 0.4); c.restore();
}
function colorants() {
  let n = 0, tn = 0, Z = null, der = 0; const g = glisse(8);
  return {
    alt: 'Spectres d\'absorption mesurés de sept colorants : on touche une éprouvette pour voir ce qu\'elle absorbe et sa couleur', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    glisser: { prise(S, x, y) { return !!Z && y > Z.y - 12 * S.k && y < Z.y + Z.h + 12 * S.k && x > Z.x && x < Z.x + Z.w; }, deplacer(S, x) { const i = borne(Math.floor((x - Z.x) / (Z.w / 7)), 0, 6); if (i !== n) { n = i; tn = der; } } },
    construire(S) { S.bascule(S.groupe(), 'tous', 'Tous les spectres', false); S.curseur(S.groupe(), { cle: 'c', label: 'Concentration', min: 0, max: 2, pas: 0.05, val: 1, fmt: (x) => '× ' + x.toFixed(1).replace('.', ',') }); },
    dessiner(S, t) {
      der = t; if (t < tn) tn = t; const z = pleine(S), k = S.k, lg = large(S), q = COLORANTS[n], cc = g(S.v.c, t), ht = lg ? Math.min(z.h * 0.27, 150 * k) : Math.min(z.h * 0.17, 130 * k), col = COUR.map((f) => couleurT((l) => Math.pow(10, -3.4 * cc * f(l)))); Z = { x: z.x + (lg ? 40 * k : 0), y: z.y + 6 * k, w: lg ? z.w * 0.5 : z.w, h: ht }; const e = Z.w / 7, w = Math.min(e * 0.5, ht * 0.32);
      COUR.forEach((f, i) => eprouvette(S, Z.x + (i + 0.5) * e, Z.y + (i === n ? 0 : 6 * k), w * (i === n ? 1.12 : 1), ht - 6 * k, col[i], i === n));
      const u = doux(part(t, tn, tn + 0.9)), x0 = lg ? Z.x + Z.w + 30 * k : z.x, xm = lg ? (x0 + z.x + z.w) / 2 : S.W / 2, y1 = lg ? Z.y + ht * 0.3 : Z.y + ht + 34 * k, y2 = lg ? Z.y + ht * 0.72 : y1 + 44 * k; S.texte(q[0], xm, y1, lg ? 36 : 31, ENCRE, 'center', false);
      { const c = S.ctx, tx = lg ? 27 : 24; c.save(); c.font = tx * k + 'px "Times New Roman", serif'; const a = (/^[aeiou]/.test(q[1]) ? 'absorbe l\'' : 'absorbe le ') + q[1], b = 'perçu ' + q[2], wa = c.measureText(a).width, wb = c.measureText(b).width; c.restore(); const L = 34 * k + wa + 26 * k + 34 * k + wb; let x = xm - L / 2; S.disque(x + 12 * k, y2, 12 * k, CERCLE.find((v) => v[0] === q[1])[1], '#fff', 1, 1.8); S.texte(a, x + 32 * k, y2, tx, encre(0.95), 'left', false); x += 34 * k + wa + 26 * k; S.disque(x + 12 * k, y2, 12 * k, rvb(col[n]), '#fff', 1, 1.8); S.texte(b, x + 32 * k, y2, tx, encre(0.95), 'left', false); }
      const yg = lg ? Z.y + ht + 8 * k : y2 + 24 * k, G = graphe(S, { x: z.x, y: yg, w: z.w, h: z.y + z.h - yg }, { xm: 380, xM: 750, ym: 0, yM: 1.7, px: 50, py: 0.5, fx: (v) => (lg || v % 100 === 0 ? String(v) : ''), nx: 'λ (nm)', ny: 'absorbance' }); arc(S, G, 380, 750, 0.42);
      if (S.v.tous) COUR.forEach((f, i) => { if (i !== n) G.courbe((l) => cc * f(l), rvb(col[i]), 3.4, 380, 750, { lueur: 0, alpha: 0.8 }); });
      const f = COUR[n], lm = LM[n]; { const P = [], m = 380 + 370 * u; for (let l = 380; l <= m; l += 2) P.push([G.X(l), G.Y(Math.min(1.7, cc * f(l)))]); if (P.length > 1) { const c = S.ctx; c.save(); c.beginPath(); c.moveTo(P[0][0], G.y0); P.forEach((p) => c.lineTo(p[0], p[1])); c.lineTo(P[P.length - 1][0], G.y0); c.closePath(); c.fillStyle = 'rgba(0,0,0,.42)'; c.fill(); c.restore(); trace(S, P, '#FFFFFF', 6); } }
      if (u > 0.95 && cc > 0.08 && n < 6) { const Y = G.Y(cc * f(lm)); S.ligne(G.X(lm), Y, G.X(lm), G.y0, '#fff', 2.6, 0.9, 8); G.point(lm, cc * f(lm), rvb(teinte(lm)), 9); S.texte(lm + ' nm', G.X(lm), Math.max(G.y1 + 14 * k, Y - 26 * k), 27, '#fff', 'center', false); }
    }
  };
}

/* La chlorophylle : deux bandes, dans le bleu et dans le rouge */
function chlorophylle() {
  const F = { a: interp(CHLOROPHYLLES.a, 2), b: interp(CHLOROPHYLLES.b, 2) }, T = 6, V = { a: '#8CFF7A', b: '#FFD84A' }, P = { a: [430, 662], b: [452, 642] }, feu = couleurT((l) => Math.pow(10, -1.3 * (F.a(l) + 0.5 * F.b(l))), true);
  return {
    alt: 'Spectre d\'absorption des chlorophylles a et b : elles absorbent le bleu et le rouge, et laissent passer le vert', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { S.choix(S.groupe(), 'm', [{ cle: 'a', html: 'chlorophylle a' }, { cle: 'b', html: 'chlorophylle b' }, { cle: 'ab', html: 'les deux' }], 'ab'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, lg = large(S), c = S.ctx, hf = lg ? 96 * k : 130 * k, G = graphe(S, { x: z.x, y: z.y + hf, w: z.w, h: z.h - hf }, { xm: 380, xM: 750, ym: 0, yM: 1.12, px: 50, py: 0.25, fx: (v) => (lg || v % 100 === 0 ? String(v) : ''), fy: () => '', nx: 'λ (nm)', ny: 'absorbance', ml: 22 }), M = S.v.m, u = part(t, 0.2, 2.8), bande = doux(part(t, 3, 3.8)), vert = doux(part(t, 4, 5)); arc(S, G, 380, 750, 0.42);
      Object.keys(F).forEach((m) => { if (M.indexOf(m) < 0) return; const L = []; for (let l = 380; l <= 380 + 370 * u; l += 1.5) L.push([G.X(l), G.Y(F[m](l))]); if (L.length < 2) return; c.save(); c.beginPath(); c.moveTo(L[0][0], G.y0); L.forEach((p) => c.lineTo(p[0], p[1])); c.lineTo(L[L.length - 1][0], G.y0); c.closePath(); c.fillStyle = 'rgba(0,0,0,.38)'; c.fill(); c.restore(); trace(S, L, V[m], 5.5); P[m].forEach((l, i) => { const w = part(380 + 370 * u, l + 8, l + 40); if (!w) return; c.save(); c.globalAlpha = w; const autre = m === 'a' ? 'b' : 'a', gauche = (i ? m === 'b' : m === 'a'); S.texte(m, G.X(l) + (gauche ? -20 : 20) * k, G.Y(F[m](l)) - 6 * k, 34, V[m], 'center', true); c.restore(); }); });
      /* ce qui est retenu, ce qui reste */
      const y = z.y + hf - 16 * k, et = (l1, l2, txt, col, a, dy) => { if (!a) return; const x1 = G.X(l1), x2 = G.X(l2), m = (x1 + x2) / 2; c.save(); c.globalAlpha = a; S.ligne(m - (m - x1) * a, y + 6 * k, m + (x2 - m) * a, y + 6 * k, col, 7); S.texte(txt, m, y - (dy || 24) * k, lg ? 31 : 25, ENCRE, 'center', false); c.restore(); }; et(385, 482, lg ? 'bleu absorbé' : 'bleu', '#4C8DFF', bande); et(612, 690, lg ? 'rouge absorbé' : 'rouge', '#FF5A5A', bande); et(500, 590, lg ? 'vert transmis' : 'vert', '#5BE35B', vert);
      if (vert) { const x = G.X(545), yf = lg ? z.y + z.h * 0.52 : z.y + hf + (z.h - hf) * 0.4, L = Math.min(z.h * 0.17, (G.X(600) - G.X(490)) * 0.62) * (0.6 + 0.4 * vert), a = -0.55; c.save(); c.globalAlpha = vert; c.translate(x, yf); c.rotate(a); c.shadowColor = 'rgba(120,255,110,.5)'; c.shadowBlur = 24 * k; c.fillStyle = '#4FB83F'; c.beginPath(); c.moveTo(-L, 0); c.bezierCurveTo(-L * 0.5, -L * 0.75, L * 0.45, -L * 0.6, L, 0); c.bezierCurveTo(L * 0.45, L * 0.6, -L * 0.5, L * 0.75, -L, 0); c.fill(); c.shadowBlur = 0; c.strokeStyle = 'rgba(225,255,205,.75)'; c.lineCap = 'round'; c.lineWidth = 3.4 * k; c.beginPath(); c.moveTo(-L * 1.35, 0); c.lineTo(L * 0.86, 0); c.stroke(); c.lineWidth = 2 * k; [-0.55, -0.2, 0.15, 0.48].forEach((p) => { [-1, 1].forEach((s) => { c.beginPath(); c.moveTo(L * p, 0); c.quadraticCurveTo(L * (p + 0.14), s * L * 0.16, L * (p + 0.3), s * L * (0.34 - Math.abs(p) * 0.18)); c.stroke(); }); }); c.restore(); }
    }
  };
}

/* Les quatre modes de vibration de CO₂ ; les fréquences respectent les rapports réels, les amplitudes celui des masses (16 pour O, 12 pour C) */
function co2() {
  const M = { s: ['élongation symétrique', 1388, 0, (s) => [[-s, 0, 0], [0, 0, 0], [s, 0, 0]]], as: ['élongation antisymétrique', 2349, 1, (s) => [[s * 0.55, 0, 0], [-s * 1.47, 0, 0], [s * 0.55, 0, 0]]], d1: ['déformation dans le plan', 667, 1, (s) => [[0, s * 0.55, 0], [0, -s * 1.47, 0], [0, s * 0.55, 0]]], d2: ['déformation hors du plan', 667, 1, (s) => [[0, 0, s * 0.55], [0, 0, -s * 1.47], [0, 0, s * 0.55]]] }, ph = {}; Object.keys(M).forEach((m) => { ph[m] = phase(); }); const ya = 0.5, ta = 0.3;
  const proj = (p) => { const x = p[0] * Math.cos(ya) - p[2] * Math.sin(ya), z = p[0] * Math.sin(ya) + p[2] * Math.cos(ya), y = p[1] * Math.cos(ta) - z * Math.sin(ta), d = p[1] * Math.sin(ta) + z * Math.cos(ta), f = 1 / (1 - d * 0.13); return [x * f, y * f, d, f]; };
  const mol = (S, m, x, y, e, a) => {
    const q = M[m], k = S.k, at = q[3](a * 0.27).map((d, i) => proj([(i - 1) * 1.16 + d[0], d[1], d[2]])).map((p, i) => ({ x: x + p[0] * e, y: y - p[1] * e, d: p[2], r: e * (i === 1 ? 0.36 : 0.4) * p[3], n: i === 1 ? 'C' : 'O' })), lien = (A, B) => { const dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L * e * 0.1, ny = dx / L * e * 0.1; [-1, 1].forEach((s) => trace(S, [[A.x + s * nx, A.y + s * ny], [B.x + s * nx, B.y + s * ny]], '#C9D1D8', e * 0.085 / k, { lueur: 0 })); };
    lien(at[0], at[1]); lien(at[1], at[2]); at.slice().sort((A, B) => A.d - B.d).forEach((A) => { bille(S, A.x, A.y, A.r, A.n === 'C' ? '#5E6770' : '#F0443C'); S.texte(A.n, A.x, A.y, A.r * 0.95 / k, '#fff', 'center', false); });
    /* direction du mouvement de chaque atome */
    const ext = [1, -1].map((s) => q[3](s * 0.27).map((d, i) => proj([(i - 1) * 1.16 + d[0], d[1], d[2]]))); at.forEach((A, i) => { const P = ext[0][i], Q = ext[1][i], L = Math.hypot(P[0] - Q[0], P[1] - Q[1]) * e; if (L < 4 * k) return; const ux = (P[0] - Q[0]) * e / L, uy = -(P[1] - Q[1]) * e / L, X = x + (P[0] + Q[0]) / 2 * e, Y = y - (P[1] + Q[1]) / 2 * e, dec = e * (m === 'd1' ? 0.86 : 0.68), l = Math.max(L * 0.5, e * 0.28); [1, -1].forEach((s) => S.fleche(X, Y + dec, X + s * ux * l, Y + dec + s * uy * l, C.vit, 3)); });
  };
  return {
    alt: 'Les quatre modes de vibration de la molécule de dioxyde de carbone et les bandes d\'absorption infrarouge correspondantes', vivant: 1, haut: 10, monde: { w: 10, h: 5 },
    construire(S) { S.choix(S.groupe(), 'm', [{ cle: 'tous', html: 'Les 4 modes' }, { cle: 's', html: 'symétrique' }, { cle: 'as', html: 'antisymétrique' }, { cle: 'd1', html: 'dans le plan' }, { cle: 'd2', html: 'hors du plan' }], 'tous'); },
    dessiner(S, t) {
      const z = pleine(S, 14), k = S.k, lg = large(S), ks = Object.keys(M), a = {}; ks.forEach((m) => { a[m] = Math.sin(ph[m](t, 2 * Math.PI * 0.62 * M[m][1] / 667)); });
      if (S.v.m === 'tous') { const nc = lg ? 2 : 1, nl = lg ? 2 : 4, w = z.w / nc, h = z.h / nl, e = Math.min(w * 0.22, h * (lg ? 0.3 : 0.28)); ks.forEach((m, i) => { const x = z.x + (i % nc + 0.5) * w, y = z.y + Math.floor(i / nc) * h; mol(S, m, x, y + h * 0.4 - (m === 'd1' ? e * 0.36 : 0), e, a[m]); S.texte(M[m][0], x, y + h - (lg ? 44 : 42) * k, lg ? 28 : 25, ENCRE, 'center', false); S.texte(String(M[m][1]).replace(/^(\d)(\d{3})$/, '$1\u202f$2') + ' cm⁻¹', x, y + h - 14 * k, lg ? 24 : 21, C.orange, 'center', false); }); return; }
      const m = S.v.m, q = M[m], h1 = z.h * (lg ? 0.52 : 0.46); mol(S, m, S.W / 2, z.y + h1 * 0.44, Math.min(z.w * 0.2, h1 * 0.33), a[m]); S.texte(q[0], S.W / 2, z.y + h1 - 12 * k, 33, ENCRE, 'center', false);
      const T = (s) => { let v = 96; [[2349, 70, 84], [667, 60, 74]].forEach((b) => { v -= b[2] * Math.exp(-0.5 * Math.pow((s - b[0]) / (b[1] / 2.355), 2)); }); return v; }, G = graphe(S, { x: z.x, y: z.y + h1 + 14 * k, w: z.w, h: z.h - h1 - 14 * k }, { xm: 3000, xM: 400, ym: 0, yM: 108, px: [3000, 2500, 2000, 1500, 1000, 500], py: 50, fx: (v) => (lg || v % 1000 === 0 ? String(v) : ''), fy: String, nx: 'nombre d\'onde (cm⁻¹)', ny: 'transmittance (%)', ml: 60 }), P = []; for (let s = 3000; s >= 400; s -= 6) P.push([G.X(s), G.Y(T(s))]); trace(S, P, C.pos, 5);
      const X = G.X(q[1]), v = 0.5 + 0.5 * a[m]; S.ligne(X, q[2] ? G.Y(T(q[1])) : G.y0, X, G.y1, C.vit, 3, 0.55 + 0.45 * v, 9); if (q[2]) S.disque(X, G.Y(T(q[1])), 10 * k, C.vit, '#fff', 1, 2.4); S.texte(String(q[1]).replace(/^(\d)(\d{3})$/, '$1\u202f$2') + ' cm⁻¹', X + (q[2] ? 44 : 14) * k * (q[1] < 1000 ? -1 : 1), G.Y(q[2] ? 44 : 66), 27, C.vit, q[1] < 1000 ? 'right' : 'left', false); if (!q[2]) S.texte('pas d\'absorption', X + 14 * k, G.Y(38), 27, encre(0.95), 'left', false);
    }
  };
}
/* Résonance : on promène le nombre d'onde sur le spectre ; la molécule ne vibre, et n'absorbe, que face à une bande */
function resonance() {
  const ya = -0.42, ta = 0.24, COL = { C: '#5E6770', H: '#EEF2F5', O: '#F0443C', N: '#4C7DF0' }, RAY = { C: 0.36, H: 0.24, O: 0.35, N: 0.36 }, ph = phase(), ech = glisse(9), eg = {}; let s = 3340, G = null, A = null, mol = null, reg = false;
  const V = (S) => VIBRATIONS.find((q) => q.cle === S.v.m), rep = (m, x) => Math.exp(-0.5 * Math.pow((x - m[0]) / (m[1] / 2.355), 2)), T = (q, x) => { let v = 97; q.m.forEach((m) => { v -= m[2] * rep(m, x); }); return Math.max(3, v); };
  const proj = (p) => { const x = p[0] * Math.cos(ya) + p[2] * Math.sin(ya), z = -p[0] * Math.sin(ya) + p[2] * Math.cos(ya), y = p[1] * Math.cos(ta) - z * Math.sin(ta), d = p[1] * Math.sin(ta) + z * Math.cos(ta), f = 1 / (1 - d * 0.07); return [x * f, y * f, d, f]; }, sep = (x) => String(Math.round(x)).replace(/^(\d)(\d{3})$/, '$1\u202f$2');
  const suivant = (S, d) => { const L = V(S).m.map((m) => m[0]), i = L.reduce((a, x, j) => (Math.abs(x - s) < Math.abs(L[a] - s) ? j : a), 0), sur = Math.abs(L[i] - s) < 4; s = sur ? L[(i + d + L.length) % L.length] : d > 0 ? (L.find((x) => x < s) || L[0]) : (L.slice().reverse().find((x) => x > s) || L[L.length - 1]); };
  return {
    alt: 'Une molécule reçoit un rayonnement infrarouge dont on règle le nombre d\'onde : quand il correspond à une de ses vibrations, elle vibre et absorbe, d\'où une bande dans le spectre', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    glisser: {
      prise(S, x, y, survol) { if (!G) return false; if (y > G.y1 - 26 * S.k && y < G.y0 + 30 * S.k && x > G.x0 - 20 * S.k && x < G.x1 + 20 * S.k) { if (!survol) reg = true; return true; } if (!A) return false; const q = V(S), p = q.b.map((b) => Math.hypot(x - (A[b[0]].x + A[b[1]].x) / 2, y - (A[b[0]].y + A[b[1]].y) / 2)), i = p.indexOf(Math.min(...p)); if (p[i] > 42 * S.k) return false; if (survol) return true; reg = false; const L = q.m.filter((m) => m[4].some((b) => b[0] === q.b[i][0] && b[1] === q.b[i][1])); if (L.length) { const j = L.findIndex((m) => Math.abs(m[0] - s) < 4); s = L[(j + 1) % L.length][0]; } return true; },
      deplacer(S, x) { if (!reg) return; s = borne(4000 - (x - G.x0) / (G.x1 - G.x0) * 3600, 400, 4000); const m = V(S).m.find((q) => Math.abs(q[0] - s) < 14); if (m) s = m[0]; }
    },
    construire(S) { S.choix(S.groupe(), 'm', VIBRATIONS.map((q) => ({ cle: q.cle, html: q.nom })), 'ethanol'); const g = S.groupe(); S.bouton(g, '‹', () => suivant(S, -1)).setAttribute('aria-label', 'Bande précédente'); S.bouton(g, 'Bande suivante ›', () => suivant(S, 1)); },
    dessiner(S, t) {
      const z = pleine(S, 10), k = S.k, lg = large(S), q = V(S); if (mol !== q) { if (mol) s = q.m[0][0]; mol = q; } const x = ech(s, t), a = q.m.map((m) => rep(m, x)), i = a.indexOf(Math.max(...a)), on = a[i] > 0.25, w = ph(t, 2 * Math.PI * x / 1250), tr = T(q, x) / 100, h1 = z.h * (lg ? 0.56 : 0.5), P = q.p.map(proj), X0 = Math.min(...P.map((p) => p[0])), X1 = Math.max(...P.map((p) => p[0])), Y0 = Math.min(...P.map((p) => p[1])), Y1 = Math.max(...P.map((p) => p[1])), hm = h1 - 60 * k, e = Math.min((z.w * (lg ? 0.34 : 0.62)) / (X1 - X0 + 0.9), hm / (Y1 - Y0 + 1.35)), cx = S.W / 2, cy = z.y + hm / 2 + 8 * k;
      /* le rayonnement arrive par la gauche ; ce qui n'est pas absorbé ressort à droite */
      const dm = (X1 - X0 + 0.9) / 2 * e + 6 * k, onde = (xa, xb, am, al) => { if (xb - xa < 20 * k) return; const L = 62 * k * Math.pow(1500 / x, 0.7), Q = []; for (let u = xa; u <= xb; u += 2 * k) { const f = Math.min(1, (u - xa) / (26 * k), (xb - u) / (26 * k)); Q.push([u, cy - am * f * Math.sin((u - xa) / L * 2 * Math.PI - w)]); } trace(S, Q, C.orange, 4.5, { alpha: al }); }, am = Math.min(34 * k, hm * 0.16); onde(z.x, cx - dm, am, 1); onde(cx + dm, z.x + z.w, am * Math.sqrt(tr), 0.25 + 0.75 * tr);
      if (lg) { S.texte('infrarouge', z.x + (cx - dm - z.x) / 2, cy - am - 26 * k, 25, C.orange, 'center', false); S.texte(Math.round(tr * 100) + ' % transmis', (cx + dm + z.x + z.w) / 2, cy - am - 26 * k, 25, C.orange, 'center', false); }
      /* la molécule */
      const mx = (X0 + X1) / 2, my = (Y0 + Y1) / 2, osc = Math.sin(w), pos = (c) => q.p.map((p, n) => { const d = [0, 0, 0]; q.m.forEach((m, j) => { if (a[j] > 0.02) for (let r = 0; r < 3; r++) d[r] += m[5][n][r] * a[j] * c; }); const o = proj([p[0] + d[0], p[1] + d[1], p[2] + d[2]]); return { x: cx + (o[0] - mx) * e, y: cy - (o[1] - my) * e, d: o[2], r: RAY[q.a[n]] * e * o[3] }; }); A = pos(osc); const actif = on ? q.m[i][4] : [], est = (b) => actif.some((c) => c[0] === b[0] && c[1] === b[1]);
      const D = q.b.map((b) => ({ d: (A[b[0]].d + A[b[1]].d) / 2 - 0.05, f: () => { const U = A[b[0]], W = A[b[1]], L = Math.hypot(W.x - U.x, W.y - U.y) || 1, nx = -(W.y - U.y) / L * e * 0.095, ny = (W.x - U.x) / L * e * 0.095, v = est(b), vx = (W.x - U.x) / L, vy = (W.y - U.y) / L, r1 = Math.min(U.r * 0.86, L * 0.45), r2 = Math.min(W.r * 0.86, L * 0.45); (b[2] === 2 ? [-1, 1] : [0]).forEach((c) => trace(S, [[U.x + vx * r1 + c * nx, U.y + vy * r1 + c * ny], [W.x - vx * r2 + c * nx, W.y - vy * r2 + c * ny]], v ? C.vit : '#B9C2CA', e * (b[2] === 2 ? 0.09 : 0.13) / k, { lueur: v ? 14 : 0 })); } })).concat(A.map((o, n) => ({ d: o.d, f: () => { bille(S, o.x, o.y, o.r, COL[q.a[n]]); S.texte(q.a[n], o.x, o.y, o.r * 1.05 / k, q.a[n] === 'H' ? '#10151a' : '#fff', 'center', false); } }))); D.sort((u, v) => u.d - v.d).forEach((o) => o.f());
      if (on) { const U = pos(1), W = pos(-1), pl = Math.max(...U.map((o, n) => Math.hypot(o.x - W[n].x, o.y - W[n].y))); U.forEach((o, n) => { const L = Math.hypot(o.x - W[n].x, o.y - W[n].y); if (L < pl * 0.3 || L < 5 * k) return; const ux = (o.x - W[n].x) / L, uy = (o.y - W[n].y) / L, X = (o.x + W[n].x) / 2, Y = (o.y + W[n].y) / 2, r = A[n].r, b = q.b.filter((c) => c[0] === n || c[1] === n).map((c) => A[c[0] === n ? c[1] : c[0]]); [1, -1].forEach((sg) => { if (b.some((c) => { const l = Math.hypot(c.x - X, c.y - Y) || 1; return ((c.x - X) * ux + (c.y - Y) * uy) * sg / l > 0.75; })) return; const d0 = r + L / 2 + 3 * k, d1 = d0 + e * 0.34; S.fleche(X + sg * ux * d0, Y + sg * uy * d0, X + sg * ux * d1, Y + sg * uy * d1, C.vit, 3.6); }); }); }
      S.texte(on ? q.m[i][3] : 'aucune vibration, pas d\'absorption', S.W / 2, z.y + h1 - 20 * k, on ? (lg ? 36 : 30) : lg ? 30 : 26, on ? C.vit : encre(0.75), 'center', false);
      /* le spectre */
      G = graphe(S, { x: z.x, y: z.y + h1 + 4 * k, w: z.w, h: z.h - h1 - 4 * k }, { xm: 4000, xM: 400, ym: 0, yM: 108, px: [4000, 3500, 3000, 2500, 2000, 1500, 1000, 500], py: 50, fx: (v) => (lg || v % 1000 === 0 ? String(v) : ''), fy: String, nx: '', ny: 'transmittance (%)', ml: lg ? 56 : 44 }); const Q = []; for (let v = 4000; v >= 400; v -= 5) Q.push([G.X(v), G.Y(T(q, v))]); if (on) { const m = q.m[i], xa = G.X(Math.min(4000, m[0] + m[1])), xb = G.X(Math.max(400, m[0] - m[1])); S.rect(xa, G.y1, xb - xa, G.y0 - G.y1, C.vit, null, 0, 0.14 * a[i]); } trace(S, Q, C.pos, 5);
      const X = G.X(x), Y = G.Y(T(q, x)); S.ligne(X, G.y0, X, G.y1 - 4 * k, C.vit, 3.4, 1); S.disque(X, Y, (15 + 4 * Math.sin(t * 3)) * k, null, C.vit, 0.45, 3); S.disque(X, Y, 10 * k, C.vit, '#fff', 1, 2.6); const dr = X > G.x1 - 170 * k; S.texte(sep(s) + ' cm⁻¹', X + (dr ? -1 : 1) * 12 * k, G.y0 - 18 * k, lg ? 25 : 22, C.vit, dr ? 'right' : 'left', false);
    }
  };
}
export const SCENES = { disque, colorants, chlorophylle, co2, resonance };
