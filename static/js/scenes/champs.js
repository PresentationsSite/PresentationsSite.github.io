/* Chapitre « Mouvement dans un champ uniforme » */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, lueur, vecteur, graphe, phase, fmt, borne, sci } from './outils.js';

/* Viser la balle qui tombe : les deux balles tombent de la même hauteur pendant la même durée */
function tours() {
  const G = 9.8, D = 10, H1 = 5.5, HM = [3, 7.5]; let R = null, prec = 0;   /* tour de gauche fixe ; celle de droite (S.v.h) se règle, même hauteur au départ */
  const fin = (S) => { const a = S.v.a * Math.PI / 180, v = S.v.v, tc = D / (v * Math.cos(a)), y = H1 + v * Math.sin(a) * tc - G * tc * tc / 2, yr = S.v.h - G * tc * tc / 2; return { tc, touche: Math.abs(y - yr) < 0.33 && y > 0.1, tmax: Math.sqrt(2 * S.v.h / G) }; };
  return {
    alt: 'Une balle rouge est lâchée à l\'instant où l\'on tire la bleue : en visant la balle rouge, on la touche toujours', get duree() { return 1.35 * 2.2; }, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    glisser: { prise(S, x, y, survol) { if (!R || Math.abs(x - R.x) > 70 * S.k || Math.abs(y - R.y) > 60 * S.k) return false; if (!survol) prec = y - R.y; return true; }, deplacer(S, x, y) { S.t = 0; S.regler('h', borne(Math.round((R.sol - y + prec) / R.s * 10) / 10, HM[0], HM[1])); } },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'Direction du tir', min: -20, max: 45, pas: 0.5, val: 15, fmt: (x) => fmt(x) + '°' }); S.curseur(S.groupe(), { cle: 'v', label: 'Vitesse', min: 9, max: 25, pas: 0.5, val: 14, fmt: (x) => fmt(x) + ' m·s⁻¹' }); S.curseur(S.groupe(), { cle: 'h', label: 'Tour de droite', min: HM[0], max: HM[1], pas: 0.1, val: H1, fmt: (x) => fmt(x) + ' m' }); S.bouton(S.groupe(), 'Viser la balle', () => { S.regler('a', Math.round(Math.atan2(S.v.h - H1, D) * 360 / Math.PI) / 2); S.relancer(); }); },
    dessiner(S, t) {
      const H = S.v.h, z = S.zone, k = S.k, c = S.ctx, s = Math.min(z.w / 13.5, z.h / 8.2), sol = z.y + z.h * 0.97, x0 = S.W / 2 - 5 * s, X = (x) => x0 + x * s, Y = (y) => sol - y * s, q = fin(S); R = { x: X(D), y: Y(H), sol, s }; const u0 = t / 2.2, u = q.touche ? Math.min(u0, q.tc) : u0, a = S.v.a * Math.PI / 180, v = S.v.v; const g = c.createLinearGradient(0, sol, 0, S.H); g.addColorStop(0, 'rgba(110,180,110,.5)'); g.addColorStop(1, 'rgba(110,180,110,.05)'); S.rect(0, sol, S.W, S.H - sol, g);
      [[0, H1], [D, H]].forEach((p, i) => { const w = 1.1 * s, h = p[1] * s - 0.35 * s, x = X(p[0]) - (i ? 0.1 : 0.95) * s, G2 = c.createLinearGradient(x, 0, x + w, 0); G2.addColorStop(0, '#76859A'); G2.addColorStop(1, '#48556A'); S.rect(x, sol - h, w, h, G2, null, 3 * k); for (let j = 0; j < 4; j++) S.rect(x - 0.05 * s + j * 0.31 * s, sol - h - 0.18 * s, 0.2 * s, 0.2 * s, '#76859A'); });
      S.ligne(X(0), Y(H1), X(D + 1.6), Y(H1 + (D + 1.6) * Math.tan(a)), ENCRE, 1.8, 0.45, 8); const f = (w) => [X(v * Math.cos(a) * w), Math.min(sol, Y(H1 + v * Math.sin(a) * w - G * w * w / 2))], r = (w) => Math.min(sol, Y(H - G * w * w / 2)), P = []; const uf = Math.min(u, 3); for (let i = 0; i <= 60; i++) P.push(f(uf * i / 60)); if (u > 0) { trace(S, P, C.pos, 4.5); S.ligne(X(D), Y(H), X(D), r(u), C.rouge, 4, 0.75); for (let i = 1; i <= 4; i++) { const w = i * 0.25 * Math.min(1.1, q.tc); if (w <= u) { const m = f(w), d = H1 + v * Math.sin(a) * w; S.ligne(m[0], Y(d), m[0], m[1], C.orange, 2, 0.8, 5); S.ligne(X(D) + 12 * k, Y(H), X(D) + 12 * k, r(w), C.orange, 0, 0); S.disque(X(D), r(w), 4 * k, C.rouge); S.disque(m[0], m[1], 4 * k, C.pos); } } }
      const m = f(u); c.save(); c.translate(X(0), Y(H1)); c.rotate(-a); S.rect(-0.55 * s, -0.17 * s, 0.95 * s, 0.34 * s, '#2F3B4A', ENCRE, 6 * k); c.restore(); if (u > 0) bille(S, m[0], m[1], 0.2 * s, C.pos); if (u === 0) [1, -1].forEach((n) => S.fleche(X(D) + 1.5 * s, Y(H), X(D) + 1.5 * s, Y(H + 0.62 * n), C.vit, 4)); bille(S, X(D), r(u), 0.24 * s, C.rouge); if (q.touche && u0 >= q.tc) { const e = part(u0, q.tc, q.tc + 0.25); for (let i = 0; i < 12; i++) { const w = i * Math.PI / 6; S.ligne(X(D) + (0.3 + e * 0.5) * s * Math.cos(w), r(u) + (0.3 + e * 0.5) * s * Math.sin(w), X(D) + (0.4 + e * 0.9) * s * Math.cos(w), r(u) + (0.4 + e * 0.9) * s * Math.sin(w), C.vit, 4, 1 - e * 0.6); } }
    }
  };
}

/* Condensateur plan : E = U/d ; une charge d'essai accélère d'autant plus */
function condo() {
  const L = {}, ph = phase(); let sortie;
  return {
    alt: 'Entre deux plaques chargées, le champ électrique est uniforme ; il augmente avec la tension et diminue avec la distance', duree: 3600, auto: 1, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'U', label: 'Tension U', min: 100, max: 1000, pas: 50, val: 400, fmt: (x) => x + ' V' }); S.curseur(S.groupe(), { cle: 'd', label: 'Distance d', min: 2, max: 10, pas: 0.5, val: 6, fmt: (x) => fmt(x) + ' cm' }); sortie = S.sortie(S.groupe()); sortie.style.minWidth = '20ch'; L.E = S.etiquette('\\vec{E}', C.vert, 44, 'E'); L.d = S.etiquette('d', ENCRE, 32, 'd'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, c = S.ctx, E = S.v.U / S.v.d * 100, s = Math.min(z.w * 0.86 / 10, z.h * 1.25 / 10), w = S.v.d * s, x0 = S.W / 2 - w / 2, x1 = x0 + w, y0 = z.y + 8 * k, y1 = z.y + z.h - 66 * k, ep = 20 * k, g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(255,107,107,.20)'); g.addColorStop(1, 'rgba(86,193,255,.20)'); S.rect(x0, y0, w, y1 - y0, g); S.rect(x0 - ep, y0, ep, y1 - y0, C.rouge, null, 5 * k); S.rect(x1, y0, ep, y1 - y0, C.pos, null, 5 * k);
      const n = Math.max(3, Math.round(3 + S.v.U / 110)); for (let i = 0; i < n; i++) { const y = y0 + (i + 0.5) * (y1 - y0) / n; S.texte('+', x0 - ep / 2, y, 20, '#fff', 'center', false); S.texte('−', x1 + ep / 2, y, 20, '#fff', 'center', false); }
      const lg = borne(E / 6667 * 80 * k, 16 * k, w * 0.8), q = ph(t, 0.00022 * Math.sqrt(E * 6667)) , nx = Math.max(1, Math.floor(w / (lg + 34 * k))), ny = 6; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const y = y0 + (j + 0.5) * (y1 - y0) / ny, x = x0 + (i + 0.5) * w / nx - lg / 2; S.fleche(x, y, x + lg, y, C.vert, 4 + borne(E / 8000, 0, 3)); } S.place(L.E, (x0 + x1) / 2, y0 + (y1 - y0) / 12 * 2, 'c');
      for (let j = 0; j < 3; j++) { const u = (q + j / 3) % 1, y = y0 + (j * 2 + 2) * (y1 - y0) / ny, x = x0 + w * u * u; bille(S, x, y, 11 * k, C.orange, u > 0.94 ? (1 - u) / 0.06 : 1); S.texte('+', x, y, 18, '#10151a', 'center', false); }
      const yd = y1 + 26 * k; S.fleche((x0 + x1) / 2, yd, x0, yd, encre(0.85), 2); S.fleche((x0 + x1) / 2, yd, x1, yd, encre(0.85), 2); S.place(L.d, (x0 + x1) / 2, yd + 22 * k, 'c'); sortie.innerHTML = '<b>E = U/d = ' + Math.round(E).toLocaleString('fr-FR') + ' V·m⁻¹</b>';
    }
  };
}

/* Imprimante à jet continu dévié : seules les gouttes chargées sont déviées */
function jet() {
  const L = {}, ph = phase(), LG = 2, D = 3, M = 1e-11 / 1; let sortie;
  const dev = (S) => { const a = 4e-13 * S.v.q / 4 * S.v.E * 1e5, m = 2e-10, v = S.v.v; return (x) => { const X = x / 100, l = LG / 100; return (X <= l ? a * X * X / (2 * m * v * v) : a * l * l / (2 * m * v * v) + a * l / (m * v * v) * (X - l)) * 1000; }; };   // en mm
  return {
    alt: 'Des gouttes d\'encre traversent un champ électrique : les gouttes chargées sont déviées vers le support, les autres vont dans la gouttière', duree: 3600, auto: 1, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'q', label: 'Charge q', min: 0, max: 6, pas: 0.5, val: 4, fmt: (x) => (x ? '−' + fmt(x) + ' × 10⁻¹³ C' : '0') }); S.curseur(S.groupe(), { cle: 'E', label: 'Champ E', min: 0, max: 12, pas: 0.5, val: 9, fmt: (x) => fmt(x) + ' × 10⁵ V·m⁻¹' }); S.curseur(S.groupe(), { cle: 'v', label: 'Vitesse v₀', min: 15, max: 40, pas: 1, val: 20, fmt: (x) => x + ' m·s⁻¹' }); sortie = S.sortie(S.groupe()); sortie.style.minWidth = '13ch'; L.E = S.etiquette('\\vec{E}', C.vert, 40, 'E'); L.F = S.etiquette('\\vec{F}', C.force, 38, 'F'); L.v = S.etiquette('\\vec{v}_0', C.vit, 36, 'v0'); L.I = S.etiquette('\\mathrm{I}', ENCRE, 34, 'I'); L.H = S.etiquette("\\mathrm{H'}", encre(0.8), 30, "H'"); },
    dessiner(S, t) {
      const z = pleine(S, 24), k = S.k, f = dev(S), s = z.w / 6.35, sy = z.h * 0.43 / 4.4, xb = z.x + 0.85 * s, X = (x) => xb + x * s, y0 = z.y + z.h * 0.6, Y = (y) => y0 - y * sy, xi = X(LG + D), pl = 2.1 * sy;
      S.ligne(z.x + 0.45 * s, y0, xi + 0.3 * s, y0, ENCRE, 1.6, 0.35, 8); S.rect(xb, y0 - pl - 13 * k, LG * s, 13 * k, C.rouge, null, 4 * k); S.rect(xb, y0 + pl, LG * s, 13 * k, C.pos, null, 4 * k); for (let i = 0; i < 8; i++) { S.texte('+', xb + (i + 0.5) * LG * s / 8, y0 - pl - 7 * k, 17, '#fff', 'center', false); S.texte('−', xb + (i + 0.5) * LG * s / 8, y0 + pl + 6 * k, 17, '#fff', 'center', false); } const h = pl * 0.8 * S.v.E / 9; if (S.v.E) for (let i = 1; i < 6; i++) { const x = xb + i * LG * s / 6; S.ctx.save(); S.ctx.globalAlpha = 0.42; S.fleche(x, y0 - h, x, y0 + h, C.vert, 3); S.ctx.restore(); } if (S.v.E) S.place(L.E, xb + 5 * LG * s / 6 + 25 * k, y0 + h * 0.5, 'c');
      S.rect(z.x, y0 - 16 * k, 0.45 * s, 32 * k, '#4B5A6C', ENCRE, 6 * k); S.rect(xi, z.y, 10 * k, z.h, '#F4F6F8', null, 3 * k); S.rect(xi - 36 * k, y0 - 13 * k, 38 * k, 26 * k, '#4B5A6C', ENCRE, 6 * k); S.rect(xi - 38 * k, y0 - 8 * k, 8 * k, 16 * k, '#1d2226');
      const P = []; for (let i = 0; i <= 80; i++) { const x = (LG + D) * i / 80; P.push([X(x), Math.max(z.y, Y(f(x)))]); } trace(S, P, C.traj, 3, { alpha: 0.45 }); const n = 9, u = ph(t, S.v.v / 20 * 0.85); for (let i = 0; i < n; i++) { const w = ((i / n + u / n * 1.6) % 1), x = -0.4 + (LG + D + 0.4) * w, ch = Math.floor(i + 1e-6) % 3 !== 2, y = ch && x > 0 ? f(x) : 0; if (Y(y) > z.y) { S.ctx.save(); lueur(S, X(x), Y(y), 18 * k, ch ? 'rgba(235,83,160,.5)' : 'rgba(200,215,235,.35)', 1); S.ctx.restore(); bille(S, X(x), Y(y), 8.5 * k, ch ? C.traj : '#B8C4D2'); if (ch) S.texte('−', X(x), Y(y), 15, '#fff', 'center', false); } }
      const yf = f(1); if (S.v.q && S.v.E) vecteur(S, X(1), Y(yf), 0, S.v.q * S.v.E / 36 * 1.3 * sy, C.force, L.F, { ep: 6, cote: -1, a: 0.75 }); vecteur(S, z.x + 0.45 * s, y0 - 34 * k, 0.45 * s, 0, C.vit, L.v, { ep: 5, cote: -1, a: 0.5, ecart: 26 }); const yi = f(LG + D); if (Y(yi) > z.y) { S.disque(xi + 5 * k, Y(yi), 9 * k, C.traj, '#fff', 1, 2.4); S.place(L.I, xi + 30 * k, Y(yi), 'c'); S.ligne(xi + 5 * k, y0, xi + 5 * k, Y(yi), C.orange, 4); } S.place(L.H, xi + 32 * k, y0, 'c'); sortie.innerHTML = "<b>H'I = " + fmt(yi, 1) + ' mm</b>';
    }
  };
}

/* Électron accéléré : la mécanique de Newton, puis celle d'Einstein */
function accel() {
  const E0 = 511, L = {}; let sortie; const vn = (U) => Math.sqrt(2 * U / E0), vr = (U) => Math.sqrt(1 - 1 / Math.pow(1 + U / E0, 2)), UM = 500, U = (t) => UM * part(t, 0, 6.5) * part(t, 0, 6.5);
  return {
    alt: 'Vitesse d\'un électron en fonction de la tension accélératrice : la formule de Newton dépasse la vitesse de la lumière, celle d\'Einstein jamais', duree: 6.5, auto: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => 'U = ' + Math.round(U(t)) + ' kV',
    construire(S) { sortie = S.sortie(S.groupe()); sortie.style.minWidth = '26ch'; L.c = S.etiquette('c=\\pu{3,00E8 m*s-1}'.replace(/\\pu\{.*\}/, '3{,}00\\times10^8\\ \\mathrm{m\\cdot s^{-1}}'), ENCRE, 26, 'c'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, u = U(t), g = graphe(S, z, { xm: 0, xM: UM, ym: 0, yM: 1.5, px: 100, py: 0.5, fy: (v) => (v === 1 ? 'c' : v ? fmt(v) + ' c' : '0'), nx: 'tension U (kV)', ny: 'vitesse de l\'électron', ml: 62 }); S.rect(g.x0, g.y1, g.x1 - g.x0, g.Y(1) - g.y1, 'rgba(255,107,107,.10)'); S.ligne(g.x0, g.Y(1), g.x1, g.Y(1), C.rouge, 3, 0.9, 9); S.place(L.c, g.x1 - 6 * k, g.Y(1) + 22 * k, 'r');
      [[vn, C.orange, 'Newton'], [vr, C.pos, 'Einstein']].forEach((q) => { g.courbe(q[0], q[1], 2, 0, UM, { alpha: 0.2 }); g.courbe(q[0], q[1], 6, 0, u); g.point(u, q[0](u), q[1], 9); if (u > 90) S.texte(q[2], g.X(u) - 16 * k, g.Y(q[0](u)) - 22 * k, 26, q[1], 'right', false); }); sortie.innerHTML = 'Newton : ' + fmt(vn(u), 2) + ' c &nbsp;·&nbsp; Einstein : <b>' + fmt(vr(u), 2) + ' c</b>';
    }
  };
}

/* Cyclotron : accéléré à chaque passage dans l'intervalle, puis extrait au bord */
function cyclo() {
  const L = {}; let memo = '', P = [], sortie, sommets = [];
  /* trajectoire : demi-cercles de rayon croissant, reliés par la traversée de l'intervalle ; à la fin, sortie tangentielle */
  function calc(U, B) {
    const cle = U + '/' + B; if (cle === memo) return; memo = cle; P = []; const g = 0.045, k = 0.235 * Math.sqrt(U / 50) * 1.2 / B; let x = -g, y = 0.03, sens = 1, n = 0, v = 0, t = 0; const add = (a, b, dt, ch) => { t += dt; P.push([a, b, t, ch]); }; add(x, y, 0, 1);
    while (n < 400) { n++; const r = k * Math.sqrt(n); v = r; for (let i = 1; i <= 6; i++) add(-sens * g + 2 * sens * g * i / 6, y, 0.012, 1); const yc = y - sens * r, xc = sens * g; let sorti = 0; for (let i = 1; i <= 36; i++) { const a = Math.PI / 2 * sens - sens * 0 - Math.PI * i / 36, px = xc + r * Math.cos(sens > 0 ? Math.PI / 2 - Math.PI * i / 36 : -Math.PI / 2 - Math.PI * i / 36), py = yc + r * Math.sin(sens > 0 ? Math.PI / 2 - Math.PI * i / 36 : -Math.PI / 2 - Math.PI * i / 36); add(px, py, 0.5 / 36, 0); if (Math.hypot(px, py) > 0.985) { sorti = 1; break; } } if (sorti) break; y = P[P.length - 1][1]; sens = -sens; }
    const a = P[P.length - 2], b = P[P.length - 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let i = 1; i <= 24; i++) add(b[0] + (b[0] - a[0]) / d * i * 0.075, b[1] + (b[1] - a[1]) / d * i * 0.075, 0.022, 2); P.forEach((p) => { p[1] = -p[1]; }); P.n = n; P.T = t;   /* B vers l'arrière : le proton tourne dans le sens direct */
  }
  return {
    alt: 'Un proton tourne dans un cyclotron : à chaque traversée de l\'intervalle, le champ électrique l\'accélère et le rayon de sa trajectoire augmente, jusqu\'à sa sortie', duree: 10, auto: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { S.curseur(S.groupe(), { cle: 'U', label: 'Tension U', min: 20, max: 100, pas: 5, val: 60, fmt: (x) => x + ' kV' }); S.curseur(S.groupe(), { cle: 'B', label: 'Champ B', min: 0.8, max: 1.8, pas: 0.1, val: 1.2, fmt: (x) => fmt(x) + ' T' }); sortie = S.sortie(S.groupe()); sortie.style.minWidth = '16ch'; L.E = S.etiquette('\\vec{E}', C.vert, 38, 'E'); L.B = S.etiquette('\\otimes\\ \\vec{B}', C.violet, 34, 'B'); L.v = S.etiquette('\\vec{v}', C.vit, 36, 'v'); },
    dessiner(S, t) {
      calc(S.v.U, S.v.B); const z = S.zone, k = S.k, c = S.ctx, R = Math.min(z.h * 0.455, z.w * 0.4), cx = S.W / 2 - (large(S) ? 40 * k : 0), cy = z.y + z.h / 2, W = (p) => [cx + p[0] * R, cy - p[1] * R], g = 0.045 * R, u = part(t, 0.2, 9.6) * P.T; let i = 1; while (i < P.length - 1 && P[i][2] < u) i++; const f = part(u, P[i - 1][2], P[i][2]), pt = [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f], dir = P[i][0] - P[i - 1][0], ch = P[i][3];
      [-1, 1].forEach((q) => { c.save(); c.beginPath(); c.arc(cx + q * g, cy, R * 1.02, -Math.PI / 2, Math.PI / 2, q < 0); c.closePath(); const G = c.createRadialGradient(cx, cy, R * 0.1, cx, cy, R); G.addColorStop(0, 'rgba(185,162,255,.10)'); G.addColorStop(1, 'rgba(185,162,255,.26)'); c.fillStyle = G; c.fill(); c.strokeStyle = encre(0.8); c.lineWidth = 3 * k; c.stroke(); c.restore(); for (let a = 0; a < 5; a++) for (let b = -3; b <= 3; b++) { const x = q * (g + (a + 0.6) * R * 0.2), y = b * R * 0.27; if (Math.hypot(x, y) < R * 0.94) S.texte('×', cx + x, cy + y, 20, C.violet, 'center', false); } });
      if (ch === 1 && u < P.T) { const q = dir > 0 ? 1 : -1; for (let j = -3; j <= 3; j++) S.fleche(cx - q * g * 0.95, cy + j * R * 0.27, cx + q * g * 0.95, cy + j * R * 0.27, C.vert, 4); S.place(L.E, cx, cy - R - 0 * k + 8 * k, 'c'); }
      trace(S, P.slice(0, i).map(W).concat([W(pt)]), C.traj, 3.5); const w = W(pt); if (P[i][3] === 2) { const n = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); vecteur(S, w[0], w[1], (P[i][0] - P[i - 1][0]) / n * 70 * k, (P[i][1] - P[i - 1][1]) / n * 70 * k, C.vit, L.v, { ep: 6 }); } lueur(S, w[0], w[1], 26 * k, 'rgba(255,107,107,.7)', 1); bille(S, w[0], w[1], 9 * k, C.rouge); S.place(L.B, cx + R * 1.12, cy + R * 0.8, 'l');
      let nb = 1; for (let j = 1; j < i; j++) if (P[j][3] === 0 && P[j - 1][3] === 1) nb++; const r = Math.min(1, 0.235 * Math.sqrt(S.v.U / 50) * 1.2 / S.v.B * Math.sqrt(nb)); sortie.innerHTML = '<b>E<sub>c</sub> ≈ ' + fmt(17.2 * Math.pow(S.v.B / 1.2 * r, 2), 1) + ' MeV</b>';   /* rayon 50 cm ; tours en nombre réduit */
    }
  };
}
export const SCENES = { tours, condo, jet, accel, cyclo };
