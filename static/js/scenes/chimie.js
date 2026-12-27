/* Chapitres « Piles », « Électrolyse », « Équilibre chimique », « Méthodes physiques d'analyse », « Synthèse organique » */
import { C, ENCRE, encre, CLAIR, doux, part, large, deux, pleine, trace, bille, lueur, vecteur, graphe, phase, glisse, becher, rvb, spectre as teinte, fmt, borne, sci } from './outils.js';

const CU = '#E8834A', ZN = '#A9B7C6', EL = '#56C1FF';
/** point à la fraction u (0 à 1) d'une ligne brisée */
function sur(P, u) { let L = 0; const d = P.slice(1).map((p, i) => { const q = Math.hypot(p[0] - P[i][0], p[1] - P[i][1]); L += q; return q; }); let s = ((u % 1) + 1) % 1 * L; for (let i = 0; i < d.length; i++) { if (s <= d[i]) { const f = s / d[i]; return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]; } s -= d[i]; } return P[P.length - 1]; }
function ion(S, x, y, r, nom, col, al) { const c = S.ctx; c.save(); c.globalAlpha = al === undefined ? 1 : al; S.disque(x, y, r, col, null, c.globalAlpha); S.texte(nom, x, y, r * 0.98 / S.k, '#10151a', 'center', false); c.restore(); }
/** Cellule cuivre-zinc. i > 0 : elle débite (Zn oxydé) ; i < 0 : sens forcé. dip : dessin du dipôle au milieu du fil. */
function cellule(S, z, i, ph, t, dip, v) {
  { const H = Math.min(z.h, z.w * 1.02); z = { x: z.x, w: z.w, y: z.y + (z.h - H) / 2, h: H }; }
  const k = S.k, c = S.ctx, W = Math.min(z.w, z.h * 1.75), cx = z.x + z.w / 2, w = W * 0.31, h = z.h * 0.47, y = z.y + z.h - 44 * k, xg = cx - W * 0.33, xd = cx + W * 0.33, yf = z.y + Math.max(46 * k, z.h * 0.105), eg = xg - w * 0.27, ed = xd + w * 0.27, le = w * 0.13, a = Math.abs(i), s = Math.sign(i), q = ph(t, 0.16 * (a ? 0.35 + a : 0));
  /* pont salin */
  const by = y - h * 1.12, gx = xg + w * 0.22, dx = xd - w * 0.22, bp = [[gx, y - h * 0.3], [gx, by], [dx, by], [dx, y - h * 0.3]]; c.save(); c.lineJoin = 'round'; c.lineCap = 'butt'; c.strokeStyle = 'rgba(200,170,255,.30)'; c.lineWidth = w * 0.17; c.beginPath(); bp.forEach((p, n) => (n ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.restore(); S.texte('pont salin', cx, by - w * 0.15, 21, C.violet, 'center', false);
  [[eg, CU, 'Cu'], [ed, ZN, 'Zn']].forEach((e) => { const g = c.createLinearGradient(e[0] - le / 2, 0, e[0] + le / 2, 0); g.addColorStop(0, e[1]); g.addColorStop(0.5, '#fff'); g.addColorStop(1, e[1]); c.save(); S.rect(e[0] - le / 2, y - h * 1.22, le, h * 1.08, e[1], null, 3 * k); c.globalAlpha = 0.25; S.rect(e[0] - le / 2, y - h * 1.22, le, h * 1.08, g, null, 3 * k); c.restore(); });
  becher(S, xg, y, w, h, 0.78, 'rgba(70,150,255,.34)'); becher(S, xd, y, w, h, 0.78, 'rgba(190,215,235,.20)'); S.texte('Cu', eg - le * 1.1, y - h * 1.12, 27, CU, 'right', false); S.texte('Zn', ed + le * 1.1, y - h * 1.12, 27, ZN, 'left', false);
  const F = [[ed, y - h * 1.2], [ed, yf], [eg, yf], [eg, y - h * 1.2]]; trace(S, F, encre(0.85), 4, { lueur: 0 }); if (dip) dip(cx, yf, z.h * 0.075);
  if (a) { for (let n = 0; n < 16; n++) { const p = sur(F, n / 16 + s * q); if (Math.abs(p[0] - cx) < z.h * 0.08 && Math.abs(p[1] - yf) < 3) continue; if (v.e) { S.disque(p[0], p[1], 9.5 * k, EL); S.texte('−', p[0], p[1] - 1 * k, 19, '#10151a', 'center', false); } }
    if (v.I) { const x = cx - W * 0.2; S.fleche(x - s * 26 * k, yf, x + s * 26 * k, yf, C.vit, 6); S.texte('I', x, yf - 26 * k, 28, C.vit); }
    /* ions du pont, ions des solutions */
    for (let n = 0; n < 7; n++) { const p = sur(bp, 1 - (n / 7 + s * q * 0.8)), m = sur(bp, n / 7 + 0.07 + s * q * 0.8); ion(S, p[0], p[1] - w * 0.036, 11 * k, 'K⁺', C.orange, 0.95); ion(S, m[0], m[1] + w * 0.036, 11 * k, 'Cl⁻', C.vert, 0.95); }
    for (let n = 0; n < 3; n++) { const u = ((q * 2.2 * 1 + n / 3) % 1 + 1) % 1, r = 15 * k; [[xg, eg, s > 0, 'Cu²⁺', '#7FB8FF', le], [xd, ed, s < 0, 'Zn²⁺', '#C9D6E2', -le]].forEach((e, m) => { const u2 = e[2] ? u : 1 - u, x0 = e[0] + (m ? -1 : 1) * w * 0.16, x1 = e[1] + e[5] * 0.7, yy = y - h * (0.14 + 0.2 * n); ion(S, x0 + (x1 - x0) * u2, yy, r, e[3], e[4], Math.min(1, 6 * u * (1 - u) * 1.4)); }); } }
  const dt = (x, red, m) => { S.texte(red ? 'réduction : cathode' : 'oxydation : anode', x, y + 20 * k, 24, red ? C.rouge : C.bleu, 'center', false); void m; }; if (a) { dt(xg, s > 0); dt(xd, s < 0); }
}
function pile() {
  const ph = phase();
  return {
    alt: 'Pile cuivre-zinc : les électrons vont du zinc au cuivre par le fil, les ions circulent dans le pont salin', vivant: 1, haut: 10, monde: { w: 10, h: 5 },
    construire(S) { S.choix(S.groupe('Circuit'), 'c', [{ cle: '1', html: 'fermé' }, { cle: '0', html: 'ouvert' }], '1'); const g = S.groupe(); S.bascule(g, 'e', 'Électrons', true); S.bascule(g, 'I', 'Courant I', false); },
    dessiner(S, t) { const on = S.v.c === '1'; cellule(S, pleine(S, 20), on ? 1 : 0, ph, t, (x, y, r) => { if (on) { lueur(S, x, y, r * 3.4, 'rgba(255,225,90,.75)', 1); S.disque(x, y, r, 'rgba(255,240,150,.95)', ENCRE, 1, 3.4); S.ligne(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, '#5b4b10', 3.4); S.ligne(x - r * 0.7, y + r * 0.7, x + r * 0.7, y - r * 0.7, '#5b4b10', 3.4); } else { S.rect(x - r * 1.3, y - 4 * S.k, r * 2.6, 8 * S.k, '#2b3035'); S.ligne(x - r * 1.2, y, x + r * 0.9, y - r * 0.9, ENCRE, 4.5); S.disque(x - r * 1.2, y, 6 * S.k, ENCRE); S.disque(x + r * 1.2, y, 6 * S.k, ENCRE); } }, S.v); }
  };
}
/* Un générateur branché en opposition : au-delà de 1,10 V, tout s'inverse */
function forcer() {
  const ph = phase(), g = glisse(6);
  return {
    alt: 'On augmente la tension d\'un générateur branché contre la pile : le courant diminue, s\'annule à 1,10 V, puis change de sens', vivant: 1, haut: 10, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'U', label: 'Tension du générateur', min: 0, max: 2.2, pas: 0.05, val: 0.3, fmt: (x) => fmt(x, 2) + ' V' }); S.bascule(S.groupe(), 'I', 'Courant I', true); S.v.e = true; this.s = S.sortie(S.groupe(), '<b>sens forcé : électrolyse</b>'); },
    dessiner(S, t) { const U = g(S.v.U, t), i = Math.abs(1.1 - U) < 0.02 ? 0 : (1.1 - U) / 1.1; cellule(S, pleine(S, 20), i, ph, t, (x, y, r) => { S.rect(x - r * 0.5, y - r * 1.2, r, r * 2.4, '#2b3035'); S.ligne(x - r * 0.35, y - r * 1.15, x - r * 0.35, y + r * 1.15, ENCRE, 4); S.ligne(x + r * 0.35, y - r * 0.6, x + r * 0.35, y + r * 0.6, ENCRE, 9); S.texte('+', x - r * 0.9, y - r * 0.8, 26, C.rouge, 'center', false); S.texte('−', x + r * 0.9, y - r * 0.8, 28, C.bleu, 'center', false); S.texte(fmt(U, 2) + ' V', x, y + r * 1.75, 28, C.vit, 'center', false); }, S.v); this.s.innerHTML = '<b>' + (i > 0 ? 'la pile débite' : i < 0 ? 'sens forcé : électrolyse' : 'aucun courant') + '</b>'; }
  };
}

/* Électrolyse : masse de cuivre déposée */
function cuivre() {
  const ph = phase(), gI = glisse(8), gt = glisse(8), Fa = 96500, M = 63.5;
  return {
    alt: 'La masse de cuivre déposée est proportionnelle à l\'intensité du courant et à la durée', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'I', label: 'Intensité I', min: 0.1, max: 2, pas: 0.1, val: 0.5, fmt: (x) => fmt(x) + ' A' }); S.curseur(S.groupe(), { cle: 'd', label: 'Durée Δt', min: 5, max: 120, pas: 5, val: 30, fmt: (x) => x + ' min' }); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.44, 30), k = S.k, I = gI(S.v.I, t), d = gt(S.v.d, t), Q = I * d * 60, n = Q / Fa, m = n / 2 * M, w = Math.min(A.w * 0.86, A.h * 0.9), h = A.h * 0.62, x = A.x + A.w / 2, y = A.y + A.h - 12 * k, q = ph(t, 0.3 + I * 0.5), xa = x + w * 0.27, xc = x - w * 0.27, ep = w * 0.06, yf = A.y + 34 * k; const e = Math.min(1, m / 3) * w * 0.12;
      const F = [[xa, y - h * 1.1], [xa, yf], [xc, yf], [xc, y - h * 1.1]]; trace(S, F, encre(0.85), 4, { lueur: 0 }); S.rect(xc - ep / 2 - e, y - h * 0.68, ep + 2 * e, h * 0.56, CU, null, 6 * k); S.rect(xc - ep / 2, y - h * 1.14, ep, h * 1.0, '#C9CFD6', null, 3 * k); S.ctx.save(); S.ctx.globalAlpha = Math.min(1, e / (3 * k)); S.rect(xc - ep / 2 - e, y - h * 0.68, ep + 2 * e, h * 0.56, CU, null, 6 * k); S.ctx.restore(); S.rect(xa - ep / 2, y - h * 1.14, ep, h * 1.0, '#6B7683', null, 3 * k); becher(S, x, y, w, h, 0.78, 'rgba(70,150,255,.32)');
      S.rect(x - 26 * k, yf - 30 * k, 52 * k, 60 * k, '#2b3035'); S.ligne(x + 13 * k, yf - 28 * k, x + 13 * k, yf + 28 * k, ENCRE, 4); S.ligne(x - 13 * k, yf - 15 * k, x - 13 * k, yf + 15 * k, ENCRE, 9); S.texte('+', x + 34 * k, yf - 20 * k, 26, C.rouge, 'center', false); S.texte('−', x - 34 * k, yf - 20 * k, 28, C.bleu, 'center', false); for (let i = 0; i < 12; i++) { const p = sur(F, i / 12 + q * 0.35); if (Math.abs(p[0] - x) < 40 * k && Math.abs(p[1] - yf) < 3) continue; S.disque(p[0], p[1], 9 * k, EL); S.texte('−', p[0], p[1] - 1 * k, 18, '#10151a', 'center', false); } for (let i = 0; i < 5; i++) { const u = ((q * 0.6 + i / 5) % 1), yy = y - h * (0.2 + 0.1 * i); ion(S, xa - w * 0.12 + (xc + ep / 2 + e + 10 * k - xa + w * 0.12) * u, yy, 15 * k, 'Cu²⁺', '#7FB8FF', Math.min(1, 8 * u * (1 - u))); }
      const L = [['I × Δt', 'charge Q', fmt(Q, 0).replace(/\B(?=(\d{3})+$)/g, ' ') + ' C', C.vit], ['Q ÷ F', 'électrons', sci(n, 2) + ' mol', EL], ['÷ 2', 'cuivre', sci(n / 2, 2) + ' mol', CU], ['× M', 'masse déposée', fmt(m, 2) + ' g', C.orange]], hh = B.h / 4; L.forEach((l, i) => { const y0 = B.y + i * hh + hh * 0.12, H = hh * 0.66; S.rect(B.x + B.w * 0.2, y0, B.w * 0.8, H, l[3], null, 10 * k, 0.18); S.texte(l[0], B.x + B.w * 0.17, y0 + H / 2, 25, encre(0.8), 'right'); S.texte(l[1], B.x + B.w * 0.24, y0 + H / 2, 24, encre(0.9), 'left', false); S.texte(l[2], B.x + B.w * 0.97, y0 + H / 2, i === 3 ? 36 : 29, l[3], 'right', false); if (i < 3) S.fleche(B.x + B.w * 0.6, y0 + H + 3 * k, B.x + B.w * 0.6, y0 + hh - 3 * k, encre(0.7), 3); });
    }
  };
}

/* Capacité d'une pile aluminium-cuivre : le réactif limitant s'épuise */
function capa() {
  const Fa = 96500, T = 7;
  return {
    alt: 'Une pile aluminium-cuivre s\'arrête quand le réactif limitant est épuisé', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { S.curseur(S.groupe(), { cle: 'm', label: 'Aluminium', min: 0.2, max: 5, pas: 0.1, val: 3, fmt: (x) => fmt(x) + ' g' }); S.curseur(S.groupe(), { cle: 'c', label: 'Cu²⁺ (200 mL)', min: 0.1, max: 1, pas: 0.05, val: 0.5, fmt: (x) => fmt(x, 2) + ' mol·L⁻¹' }); S.curseur(S.groupe(), { cle: 'I', label: 'Intensité I', min: 50, max: 500, pas: 10, val: 100, fmt: (x) => x + ' mA' }); this.s = S.sortie(S.groupe()); this.s.style.minWidth = '26ch'; },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.48, 44), k = S.k, na = S.v.m / 27, nc = S.v.c * 0.2, xm = Math.min(na / 2, nc / 3), Q = 6 * xm * Fa, d = Q / (S.v.I / 1000), u = part(t, 0.4, T - 0.6), x = xm * u, M = Math.max(na, nc) * 1.12, h = A.h - 78 * k, yb = A.y + A.h - 40 * k, w = Math.min(A.w * 0.26, 130 * k);
      [[A.x + A.w * 0.28, na, 2, '#C9D3DE', 'Al'], [A.x + A.w * 0.74, nc, 3, '#6FB1FF', 'Cu²⁺']].forEach((q) => { const lim = Math.abs(xm - q[1] / q[2]) < 1e-9, r = q[1] - q[2] * x; S.rect(q[0] - w / 2, yb - h * q[1] / M, w, h * q[1] / M, null, encre(0.45), 8 * k, 1, 7); S.rect(q[0] - w / 2, yb - h * r / M, w, h * r / M, q[3], null, 8 * k); S.texte(q[4], q[0], yb + 24 * k, 30, q[3], 'center', false); S.texte(fmt(r * 1000, 0) + ' mmol', q[0], yb - h * q[1] / M - 22 * k, 24, encre(0.95), 'center', false); if (lim && u > 0.02) S.texte('limitant', q[0], yb - h * 0.06 - 8 * k, 25, u > 0.94 ? C.rouge : '#10151a', 'center', false); });
      const g = graphe(S, B, { xm: 0, xM: 1.15, ym: 0, yM: 1.35, nx: 'durée', ny: 'intensité débitée', cy: C.vit, ml: 20, mb: 40 }), X = Math.min(1, u); trace(S, [[g.X(0), g.y0], [g.X(0), g.Y(1)], [g.X(X), g.Y(1)], [g.X(X), g.y0]], C.vit, 5, { fond: C.vit, fondAlpha: 0.22 }); if (X > 0.3) S.texte('Q = I × Δt', g.X(X / 2), g.Y(0.55), 32, C.vit, 'center'); if (u >= 1) { const j = d / 3600; S.texte(j > 48 ? fmt(j / 24) + ' jours' : fmt(j) + ' h', g.X(1), g.y0 + 22 * k, 26, C.vit, 'center', false); } this.s.innerHTML = 'capacité <b>Q = ' + sci(Q, 2) + ' C = ' + fmt(Q / 3600, 2) + ' A·h</b>';
    }
  };
}

/* Équilibre dynamique : les transformations continuent, les proportions ne changent plus */
function dyn() {
  const N = 72; let P = [], H = [], t0 = 0, tr = 0; const init = () => { P = []; for (let i = 0; i < N; i++) P.push({ s: 0, f: 9, a: Math.random() * 7 }); H = [[0, N]]; tr = 0; };
  return {
    alt: 'Des entités A et B se transforment sans cesse l\'une en l\'autre ; à l\'équilibre, leurs proportions ne changent plus', auto: 1, duree: 3600, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'A → B', min: 0.05, max: 1, pas: 0.05, val: 0.6, fmt: () => '' }); S.curseur(S.groupe(), { cle: 'b', label: 'B → A', min: 0, max: 1, pas: 0.05, val: 0.3, fmt: () => '' }); S.bouton(S.groupe(), 'Recommencer', init); init(); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.44, 34), k = S.k, dt = borne(t - t0, 0, 0.06); t0 = t; if (dt) { tr += dt; P.forEach((p) => { p.f += dt; if (Math.random() < (p.s ? S.v.b : S.v.a) * 0.6 * dt) { p.s = 1 - p.s; p.f = 0; } }); if (tr - H[H.length - 1][0] > 0.1) { H.push([tr, P.filter((p) => !p.s).length]); if (H.length > 400) H.shift(); } }
      const col = large(S) ? 9 : 12, lig = N / col, d = Math.min(A.w / col, A.h / lig), x0 = A.x + (A.w - d * col) / 2, y0 = A.y + (A.h - d * lig) / 2; P.forEach((p, i) => { const x = x0 + (i % col + 0.5) * d + d * 0.1 * Math.sin(t * 1.6 + p.a), y = y0 + (Math.floor(i / col) + 0.5) * d + d * 0.1 * Math.cos(t * 1.3 + p.a * 2); if (p.f < 0.7) lueur(S, x, y, d * (0.45 + p.f * 0.6), 'rgba(255,240,86,.9)', 1 - p.f / 0.7); bille(S, x, y, d * 0.33, p.s ? C.orange : C.pos); });
      const T1 = Math.max(16, tr), g = graphe(S, B, { xm: T1 - 16, xM: T1, ym: 0, yM: N, py: 18, fy: (v) => String(v), nx: 'temps', ny: 'population' }); const V = H.filter((h) => h[0] >= T1 - 16); [[0, C.pos, 'A'], [1, C.orange, 'B']].forEach((q) => { const F = (n) => (q[0] ? N - n : n); trace(S, V.map((h) => [g.X(h[0]), g.Y(F(h[1]))]), q[1], 5); const e = V[V.length - 1]; if (e) { g.point(e[0], F(e[1]), q[1], 8); S.texte(q[2], g.X(e[0]) - 24 * k, g.Y(F(e[1])) - 24 * k, 32, q[1], 'center', false); } });
    }
  };
}

/* Qr se dirige toujours vers K */
function sens() {
  const T = 5, L = {};
  return {
    alt: 'Le quotient de réaction évolue vers la constante d\'équilibre : sens direct si Qr est plus petit, sens inverse s\'il est plus grand', duree: T, auto: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { S.curseur(S.groupe(), { cle: 'r', label: 'Réactifs', min: 0.1, max: 6, pas: 0.1, val: 5, fmt: (x) => fmt(x) + ' mmol' }); S.curseur(S.groupe(), { cle: 'p', label: 'Produits', min: 0.1, max: 6, pas: 0.1, val: 1, fmt: (x) => fmt(x) + ' mmol' }); S.curseur(S.groupe(), { cle: 'K', label: 'K', min: -2, max: 2, pas: 0.1, val: 0.6, fmt: (x) => sci(Math.pow(10, x), 1).replace(' × 10⁰', '') }); L.Q = S.etiquette('Q_r', C.vit, 40, 'Qr'); L.K = S.etiquette('K', C.vert, 40, 'K'); },
    dessiner(S, t) {
      const z = pleine(S, 60), k = S.k, r = Math.sqrt(Math.pow(10, S.v.K)), n = S.v.r + S.v.p, pf = n * r / (1 + r), u = 1 - Math.pow(1 - part(t, 0.7, T - 0.3), 2.4), p = S.v.p + (pf - S.v.p) * u, a = n - p, lq = 2 * Math.log10(p / a), X = (v) => z.x + (borne(v, -4, 4) + 4) / 8 * z.w, y = z.y + z.h * 0.24; S.fleche(z.x, y, z.x + z.w + 20 * k, y, encre(0.85), 3); for (let i = -4; i <= 4; i += 2) { S.ligne(X(i), y - 8 * k, X(i), y + 8 * k, ENCRE, 2); S.texte(i ? '10' + String(i).replace(/[-0-9]/g, (q) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[q] || '⁻') : '1', X(i), y + 28 * k, 23, encre(0.8), 'center', false); }
      const d = Math.sign(S.v.K - lq), col = d > 0 ? C.pos : C.force; S.ligne(X(S.v.K), y - 34 * k, X(S.v.K), y + 12 * k, C.vert, 5); S.place(L.K, X(S.v.K), y - 58 * k, 'c'); if (Math.abs(S.v.K - lq) > 0.12) S.fleche(X(lq), y, X(S.v.K), y, col, 9); S.disque(X(lq), y, 12 * k, C.vit, '#fff', 1, 2.6); S.place(L.Q, X(lq), y + 66 * k, 'c'); S.texte(Math.abs(S.v.K - lq) < 0.03 ? 'équilibre' : d > 0 ? 'sens direct  →' : '←  sens inverse', S.W / 2, z.y + z.h * 0.98 - 6 * k, 32, Math.abs(S.v.K - lq) < 0.03 ? C.vert : col, 'center', false);
      const y1 = z.y + z.h * 0.86, H = z.h * 0.33, w = Math.min(z.w * 0.2, 190 * k); [[a, C.pos, 'réactifs', -1, S.v.r], [p, C.orange, 'produits', 1, S.v.p]].forEach((q) => { const x = S.W / 2 + q[3] * w * 0.72, h = H * q[0] / Math.max(6, n); S.rect(x - w / 2, y1 - h, w, h, q[1], null, 8 * k); S.ligne(x - w / 2 - 8 * k, y1 - H * q[4] / Math.max(6, n), x + w / 2 + 8 * k, y1 - H * q[4] / Math.max(6, n), ENCRE, 2, 0.7, 7); S.texte(q[2], x + q[3] * (w / 2 + 16 * k), y1 - 18 * k, 25, q[1], q[3] < 0 ? 'right' : 'left', false); });
    }
  };
}

const cg = (x, m, a, b) => Math.exp(-0.5 * Math.pow((x - m) / (x < m ? a : b), 2)), cmf = (l) => [1.056 * cg(l, 599.8, 37.9, 31) + 0.362 * cg(l, 442, 16, 26.7) - 0.065 * cg(l, 501.1, 20.4, 26.2), 0.821 * cg(l, 568.8, 46.9, 40.5) + 0.286 * cg(l, 530.9, 16.3, 31.1), 1.217 * cg(l, 437, 11.8, 36) + 0.681 * cg(l, 459, 26, 13.8)];
/** Couleur perçue d'une lumière blanche filtrée par T(λ) ; ref : normalisation sur la plus forte composante. */
export function couleurT(T, sature) { const s = [0, 0, 0], b = [0, 0, 0]; for (let l = 390; l <= 730; l += 5) { const c = cmf(l), t = T(l); for (let i = 0; i < 3; i++) { s[i] += c[i] * t; b[i] += c[i]; } } const X = s[0] / b[0] * 0.95, Y = s[1] / b[1], Z = s[2] / b[2] * 1.089; let r = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z].map((v) => Math.max(0, v)); if (sature) { const m = Math.max(...r, 1e-6); r = r.map((v) => v / m); } return r.map((v) => Math.round(255 * Math.pow(borne(v, 0, 1), 1 / 2.2))); }
/* Couleur d'une solution : la couleur complémentaire de celle qu'elle absorbe */
function couleur() {
  const g = glisse(9), gl = glisse(9);
  return {
    alt: 'Une solution absorbe une partie de la lumière blanche ; elle a la couleur complémentaire de la lumière absorbée', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'l', label: 'Bande absorbée', min: 410, max: 700, pas: 5, val: 460, fmt: (x) => x + ' nm' }); S.curseur(S.groupe(), { cle: 'w', label: 'Largeur', min: 40, max: 160, pas: 5, val: 90, fmt: (x) => x + ' nm' }); S.curseur(S.groupe(), { cle: 'A', label: 'Concentration', min: 0, max: 2, pas: 0.05, val: 1.4, fmt: () => '' }); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.5, 40), k = S.k, c = S.ctx, l0 = gl(S.v.l, t), am = g(S.v.A, t), Ab = (l) => am * Math.exp(-Math.pow((l - l0) / (S.v.w / 1.665), 2)), col = couleurT((l) => Math.pow(10, -Ab(l))), abs = couleurT((l) => 1 - Math.pow(10, -Ab(l)), true), y = A.y + A.h * 0.42, w = Math.min(A.w * 0.26, 150 * k), h = Math.min(A.h * 0.62, 300 * k), x = A.x + A.w * 0.5, e = 74 * k;
      const f = c.createLinearGradient(A.x, 0, x, 0); f.addColorStop(0, 'rgba(255,255,255,.1)'); f.addColorStop(1, 'rgba(255,255,255,.85)'); S.rect(A.x, y - e / 2, x - A.x, e, f); const q = c.createLinearGradient(x, 0, A.x + A.w, 0); q.addColorStop(0, rvb(col, 0.95)); q.addColorStop(1, rvb(col, 0.15)); S.rect(x, y - e / 2, A.x + A.w - x, e, q); S.rect(x - w / 2, y - h / 2, w, h, rvb(col, 0.82), encre(0.9), 8 * k); S.rect(x - w / 2 + 12 * k, y - h / 2 + 14 * k, 9 * k, h - 28 * k, 'rgba(255,255,255,.35)', null, 5 * k); S.texte('lumière blanche', A.x + 4 * k, y - e / 2 - 20 * k, 22, encre(0.9), 'left', false); const yb = A.y + A.h - 26 * k; [[A.x + A.w * 0.27, abs, 'absorbée'], [A.x + A.w * 0.73, col, 'perçue']].forEach((v) => { S.disque(v[0] - 62 * k, yb, 23 * k, am < 0.05 && v[1] === abs ? 'rgba(0,0,0,.2)' : rvb(v[1]), ENCRE, 1, 2); S.texte(v[2], v[0] - 28 * k, yb, 27, encre(0.95), 'left', false); });
      const G = graphe(S, B, { xm: 390, xM: 730, ym: 0, yM: 2.1, px: 100, py: 0.5, fx: (v) => String(v), nx: 'λ (nm)', ny: 'absorbance' }), gr = c.createLinearGradient(G.x0, 0, G.x1, 0); for (let i = 0; i <= 30; i++) gr.addColorStop(i / 30, rvb(teinte(390 + 340 * i / 30), 0.55)); S.rect(G.x0, G.y1, G.x1 - G.x0, G.y0 - G.y1, gr); G.courbe(Ab, '#FFFFFF', 6);
    }
  };
}

const MOL = { ethanol: ['éthanol', [[3340, 300, 72, 'O–H'], [2975, 60, 50, 'C–H'], [2890, 40, 30], [1450, 35, 25], [1380, 25, 20], [1050, 45, 70, 'C–O'], [880, 25, 30]]], acide: ['acide éthanoïque', [[3000, 600, 55, 'O–H acide'], [1715, 50, 85, 'C=O'], [1410, 30, 30], [1290, 40, 60, 'C–O'], [940, 50, 35]]], propanone: ['propanone', [[3005, 50, 15, 'C–H'], [1715, 40, 88, 'C=O'], [1360, 30, 50], [1220, 30, 55], [530, 30, 30]]], amine: ['butan-1-amine', [[3370, 60, 30, 'N–H'], [3290, 60, 25], [2930, 70, 70, 'C–H'], [2860, 40, 50], [1600, 50, 25], [1460, 30, 30], [1070, 40, 25], [780, 60, 40]]], hexane: ['hexane', [[2960, 40, 70, 'C–H'], [2930, 40, 72], [2860, 40, 60], [1465, 30, 40], [1380, 25, 25], [725, 25, 20]]] };
/* Spectre infrarouge : le balayage révèle les liaisons */
function ir() {
  const T = 6;
  return {
    alt: 'Spectre infrarouge d\'une molécule : chaque bande signale un type de liaison', duree: T, auto: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { S.choix(S.groupe(), 'm', Object.keys(MOL).map((n) => ({ cle: n, html: MOL[n][0] })), 'ethanol'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, b = MOL[S.v.m][1], F = (s) => { let v = 100; b.forEach((q) => { v -= q[2] * Math.exp(-0.5 * Math.pow((s - q[0]) / (q[1] / 2.355), 2)); }); return Math.max(3, v); }, g = graphe(S, z, { xm: 4000, xM: 400, ym: 0, yM: 108, px: [4000, 3500, 3000, 2500, 2000, 1500, 1000, 500], py: 50, fx: (v) => (large(S) || v % 1000 === 0 ? String(v) : ''), fy: (v) => String(v), nx: 'nombre d\'onde (cm⁻¹)', ny: 'transmittance (%)', ml: 60 }), s = 4000 - 3600 * part(t, 0.1, T - 0.4); S.rect(g.X(1500), g.y1, g.x1 - g.X(1500), g.y0 - g.y1, encre(0.05)); const P = []; for (let i = 0; i <= 500; i++) { const v = 4000 - (4000 - s) * i / 500; P.push([g.X(v), g.Y(F(v))]); } trace(S, P, C.pos, 5);
      b.forEach((q) => { if (!q[3]) return; const u = doux(part(s, q[0] - 20, q[0] - 220)); if (!u) return; const y = g.Y(F(q[0])); S.rect(g.X(q[0] + q[1] * 0.75), g.y1, g.X(q[0] - q[1] * 0.75) - g.X(q[0] + q[1] * 0.75), g.y0 - g.y1, C.vit, null, 0, 0.1 * u); S.ctx.save(); S.ctx.globalAlpha = u; S.texte(q[3], g.X(q[0]), Math.min(g.y0 - 54 * k, y + 34 * k), 34, C.vit, 'center', false); S.ctx.restore(); }); if (s > 401) { S.ligne(g.X(s), g.y0, g.X(s), g.y1, C.force, 3, 0.8); S.disque(g.X(s), g.Y(F(s)), 8 * k, C.force, '#fff', 1, 2); }
    }
  };
}

/* Dosage par étalonnage */
function etal() {
  const T = 8, CS = [0, 0.02, 0.04, 0.06, 0.08, 0.1], K = 14; let dil = 1; const bleu = (c) => 'rgba(40,120,255,' + borne(0.06 + c * 6.5, 0, 0.9) + ')';
  return {
    alt: 'Dosage par étalonnage : on mesure l\'absorbance d\'une gamme de solutions, on trace la droite, puis on lit la concentration inconnue', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { S.curseur(S.groupe(), { cle: 'x', label: 'Solution inconnue', min: 0.01, max: 0.2, pas: 0.005, val: 0.15, fmt: () => '' }); const g = S.groupe(); S.bouton(g, 'Diluer 2 fois', () => { dil = Math.min(8, dil * 2); }); S.bouton(g, 'Sans dilution', () => { dil = 1; }); this.s = S.sortie(S.groupe()); this.s.style.minWidth = '25ch'; },
    dessiner(S, t) {
      const lg = large(S), [A, B] = deux(S, lg ? 0.36 : 0.3, 34), k = S.k, cx = S.v.x / dil, Ax = K * cx, hors = cx > 0.1, n = 7, w = A.w / n, h = Math.min(A.h * 0.62, w * 4.6), y0 = A.y + (A.h - h) / 2; const tube = (i, c, txt, al) => { const x = A.x + (i + 0.5) * w, r = w * 0.3, q = S.ctx; q.save(); q.globalAlpha = al; q.beginPath(); q.moveTo(x - r, y0 + h * 0.2); q.lineTo(x - r, y0 + h - r); q.arc(x, y0 + h - r, r, Math.PI, 0, true); q.lineTo(x + r, y0 + h * 0.2); q.closePath(); q.fillStyle = bleu(c); q.fill(); q.strokeStyle = encre(0.85); q.lineWidth = 2.6 * k; q.beginPath(); q.moveTo(x - r, y0); q.lineTo(x - r, y0 + h - r); q.arc(x, y0 + h - r, r, Math.PI, 0, true); q.lineTo(x + r, y0); q.stroke(); q.restore(); if (txt) S.texte(txt, x, y0 + h + 24 * k, 28, C.orange, 'center', false); };
      const g = graphe(S, B, { xm: 0, xM: 0.17, ym: 0, yM: 2.4, px: 0.05, py: 0.5, fx: (v) => fmt(v, 2), nx: 'c (mol·L⁻¹)', ny: 'absorbance A' }); CS.forEach((c, i) => { const u = part(t, 0.4 + i * 0.5, 0.8 + i * 0.5); tube(i, c, '', 0.35 + 0.65 * u); if (u) g.point(c, K * c + [0, 0.014, -0.012, 0.01, -0.008, 0.006][i], C.pos, 9 * u); }); tube(6, cx, '?', 1); const v = doux(part(t, 3.9, 5)); if (v) { g.courbe((c) => K * c, C.pos, 4.5, 0, 0.1 * v); if (hors) g.courbe((c) => K * c, C.pos, 2.4, 0.1, 0.1 + 0.07 * v, { dash: 8, alpha: 0.5 }); }
      const u = doux(part(t, 5.3, 6.2)), w2 = doux(part(t, 6.3, 7.2)), Y = g.Y(Math.min(2.35, Ax)); if (u) S.ligne(g.x0, Y, g.x0 + ((hors ? g.x1 : g.X(cx)) - g.x0) * u, Y, C.orange, 4, 1, 9); if (!hors && w2) { S.ligne(g.X(cx), Y, g.X(cx), Y + (g.y0 - Y) * w2, C.orange, 4, 1, 9); g.point(cx, Ax, C.orange, 10); } if (hors && u > 0.9) { S.rect(g.X(0.1), g.y1, g.x1 - g.X(0.1), g.y0 - g.y1, 'rgba(255,107,107,.10)'); S.texte('hors de la gamme', (g.X(0.1) + g.x1) / 2, g.Y(0.5), 28, C.rouge, 'center', false); } this.s.innerHTML = hors ? '<b>il faut diluer</b>' : '<b>c = ' + (dil > 1 ? dil + ' × ' : '') + fmt(cx, 3) + ' mol·L⁻¹</b>';
    }
  };
}

/* Loi de Kohlrausch : chaque ion apporte sa part de conductivité */
function kohl() {
  const LS = { nacl: ['NaCl', [['Na⁺', 5.0, 1, '#FFB43F'], ['Cl⁻', 7.6, 1, '#7FE36A']]], kcl: ['KCl', [['K⁺', 7.4, 1, '#B9A2FF'], ['Cl⁻', 7.6, 1, '#7FE36A']]], cacl2: ['CaCl₂', [['Ca²⁺', 11.9, 1, '#5CE6E0'], ['Cl⁻', 7.6, 2, '#7FE36A']]], hcl: ['HCl', [['H₃O⁺', 35, 1, '#FF6B6B'], ['Cl⁻', 7.6, 1, '#7FE36A']]], naoh: ['NaOH', [['Na⁺', 5.0, 1, '#FFB43F'], ['HO⁻', 19.8, 1, '#56C1FF']]] }, g = glisse(8);
  return {
    alt: 'La conductivité d\'une solution est la somme des contributions de ses ions', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.choix(S.groupe(), 's', Object.keys(LS).map((n) => ({ cle: n, html: LS[n][0] })), 'nacl'); S.curseur(S.groupe(), { cle: 'c', label: 'Concentration', min: 1, max: 5, pas: 0.5, val: 3, fmt: (x) => fmt(x) + ' mmol·L⁻¹' }); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.42, 44), k = S.k, L = LS[S.v.s][1], c = g(S.v.c, t), w = Math.min(A.w * 0.9, A.h), h = A.h * 0.86, x = A.x + A.w / 2, y = A.y + A.h - 10 * k; becher(S, x, y, w, h, 0.86, 'rgba(120,190,255,.14)'); [-1, 1].forEach((q) => S.rect(x + q * w * 0.38 - 7 * k, y - h * 0.98, 14 * k, h * 0.86, '#AEB9C6', null, 3 * k)); const E = Math.sin(t * 2.2); let i = 0; L.forEach((q) => { for (let n = 0; n < Math.round(S.v.c * 3 * q[2]); n++, i++) { const s = /⁺/.test(q[0]) ? 1 : -1, X = x + ((i * 0.618034 + 0.11) % 1 - 0.5) * w * 0.52 + s * E * q[1] * 1.15 * k, Y = y - h * (0.08 + 0.7 * ((i * 0.754878 + 0.2) % 1)); ion(S, X, Y, 15.5 * k, q[0], q[3], 0.95); } });
      const M = 270, hb = B.h - 60 * k, yb = B.y + B.h - 14 * k, wb = Math.min(B.w * 0.34, 170 * k), xb = B.x + B.w * 0.28; S.rect(xb - wb / 2, yb - hb, wb, hb, encre(0.05), encre(0.3), 10 * k); let y0 = yb, som = 0; L.forEach((q) => { const v = q[1] * q[2] * c, H2 = Math.min(hb, v / 220 * hb); som += v; S.rect(xb - wb / 2, y0 - H2, wb, H2, q[3], null, 6 * k); S.texte('λ(' + q[0] + ') × [' + q[0] + ']', xb + wb / 2 + 20 * k, y0 - H2 / 2, 26, q[3], 'left', false); y0 -= H2; }); void M; S.texte('σ = ' + fmt(som, 0) + ' mS·m⁻¹', xb, yb - hb - 26 * k, 34, C.vit, 'center', false);
    }
  };
}

/* Rendement d'une estérification */
function rdt() {
  const gr = glisse(8), gw = glisse(6), x = (r, w) => { let a = 0, b = Math.min(1, r); for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (m * m * (1 - w) < 4 * (1 - m) * (r - m)) a = m; else b = m; } return a; };
  return {
    alt: 'Le rendement d\'une estérification augmente quand un réactif est en excès ou quand on retire l\'eau formée', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'r', label: 'n(alcool) / n(acide)', min: 1, max: 10, pas: 0.1, val: 1, fmt: (v) => fmt(v) }); S.curseur(S.groupe(), { cle: 'w', label: 'Eau retirée', min: 0, max: 0.99, pas: 0.01, val: 0, fmt: (v) => Math.round(v * 100) + ' %' }); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.66, 40), k = S.k, r = gr(S.v.r, t), w = gw(S.v.w, t), e = x(r, w), g = graphe(S, A, { xm: 1, xM: 10, ym: 0, yM: 1, px: [1, 2, 4, 6, 8, 10], py: 0.25, fx: (v) => String(v), fy: (v) => Math.round(v * 100) + ' %', nx: 'alcool pour 1 d\'acide', ny: 'rendement', cy: C.vit, ml: 66 }); g.courbe((v) => x(v, 0), ENCRE, 3, 1, 10, { dash: 8, alpha: 0.5 }); g.courbe((v) => x(v, w), C.vit, 6); g.reperes(r, e, C.vit); g.point(r, e, C.vit, 11);
      const X = B.x + B.w / 2, W = Math.min(B.w * 0.42, 130 * k), h = B.h - 60 * k, yb = B.y + B.h - 12 * k; S.rect(X - W / 2, yb - h, W, h, encre(0.06), encre(0.35), 12 * k); const G = S.ctx.createLinearGradient(0, yb - h, 0, yb); G.addColorStop(0, '#FFF056'); G.addColorStop(1, '#C98B2B'); S.rect(X - W / 2, yb - h * e, W, h * e, G, null, 12 * k); S.texte(Math.round(e * 100) + ' %', X, yb - h - 28 * k, 44, C.vit, 'center', false); S.texte('ester', X, yb - 24 * k, 25, '#10151a', 'center', false);
    }
  };
}
export const SCENES = { pile, forcer, cuivre, capa, dyn, sens, couleur, ir, etal, kohl, rdt };
