/* Chapitre « Mouvement » : référentiels, vecteurs vitesse et accélération, base de Frenet */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, vecteur, graphe, phase, fmt, borne } from './outils.js';

/* Une balle lâchée dans un train : ligne droite pour le voyageur, parabole pour la personne restée sur le quai */
function ref() {
  const H = 1.9, V = 2.6, G = 9.8, TC = Math.sqrt(2 * H / G), RAL = 5;                       // chute au ralenti ×5
  return {
    alt: 'Une balle tombe dans un train qui roule : trajectoire rectiligne vue du train, parabolique vue du quai', duree: TC * RAL + 1.2, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 },
    lectureT: (t) => 't = ' + fmt(Math.min(t / RAL, TC), 2) + ' s',
    construire(S) { S.choix(S.groupe('Vu depuis'), 'ref', [{ cle: 'quai', html: 'le quai' }, { cle: 'train', html: 'le train' }], 'quai'); },
    dessiner(S, t) {
      const c = S.ctx, k = S.k, z = S.zone, u = Math.min(t / RAL, TC), quai = S.v.ref === 'quai', s = Math.min(z.h / 3.9, z.w / 7.4), sol = z.y + z.h * 0.9, xt = S.W / 2 - 2.75 * s + (quai ? (V * u - V * TC / 2) * s : 0), dec = quai ? 0 : -V * u * s;
      /* paysage */
      c.save(); for (let i = -2; i < 9; i++) { const x = ((i * 2.3 * s + dec) % (11 * 2.3 * s) + 11 * 2.3 * s) % (11 * 2.3 * s) - 2.3 * s, h = (1.5 + (i & 1) * 0.5) * s; c.globalAlpha = 0.3; c.fillStyle = '#6FA97A'; c.beginPath(); c.arc(x, sol - h, 0.62 * s, 0, 7); c.arc(x + 0.42 * s, sol - h * 0.78, 0.45 * s, 0, 7); c.arc(x - 0.4 * s, sol - h * 0.8, 0.42 * s, 0, 7); c.fill(); c.fillStyle = '#8A6B52'; c.fillRect(x - 0.06 * s, sol - h * 0.7, 0.12 * s, h * 0.7); } c.restore();
      S.rect(0, sol, S.W, 5 * k, encre(0.5)); for (let i = 0; i < 40; i++) { const x = ((i * 0.55 * s + dec) % (22 * s) + 22 * s) % (22 * s); S.rect(x, sol + 6 * k, 0.24 * s, 7 * k, encre(0.22)); }
      /* wagon */
      const wT = 5.5 * s, hT = 2.75 * s, y = sol - 0.42 * s; const g = c.createLinearGradient(0, y - hT, 0, y); g.addColorStop(0, 'rgba(86,193,255,.30)'); g.addColorStop(1, 'rgba(86,193,255,.10)');
      S.rect(xt, y - hT, wT, hT, g, C.pos, 16 * k); S.rect(xt, y - 0.18 * s, wT, 0.18 * s, C.pos, null, 4 * k, 0.75);
      for (let i = 0; i < 4; i++) { const x = xt + (0.75 + i * 1.33 + (i > 1 ? 0 : 0)) * s; c.save(); c.translate(x, y + 0.2 * s); S.disque(0, 0, 0.23 * s, '#33414F', ENCRE, 1, 2.5); c.rotate((quai ? V * u : V * u) / 0.23); S.ligne(-0.2 * s, 0, 0.2 * s, 0, ENCRE, 2, 0.8); S.ligne(0, -0.2 * s, 0, 0.2 * s, ENCRE, 2, 0.8); c.restore(); }
      /* voyageur */
      const px = xt + 2.15 * s, py = y - 0.18 * s; S.disque(px, py - 1.95 * s, 0.17 * s, ENCRE); trace(S, [[px, py - 1.76 * s], [px, py - 0.85 * s]], ENCRE, 6, { lueur: 0 }); trace(S, [[px - 0.18 * s, py], [px, py - 0.85 * s], [px + 0.18 * s, py]], ENCRE, 6, { lueur: 0 }); trace(S, [[px, py - 1.6 * s], [px + 0.55 * s, py - 1.72 * s]], ENCRE, 5, { lueur: 0 });
      /* balle et trajectoire dans le référentiel choisi */
      const bx = (v) => xt + 2.85 * s - (quai ? V * (u - v) * s : 0), by = (v) => py - (H - 0.5 * G * v * v) * s, P = []; for (let i = 0; i <= 50; i++) P.push([bx(u * i / 50), by(u * i / 50)]);
      trace(S, P, C.traj, 5); for (let i = 0; i <= 8; i++) { const v = i * TC / 8; if (v <= u) S.disque(bx(v), by(v), 0.055 * s, C.traj, null, 0.75); } bille(S, bx(u), by(u), 0.12 * s, '#FF9F43');
      if (quai) { const f = xt + wT + 14 * k; S.fleche(f, y - hT * 0.55, f + 60 * k, y - hT * 0.55, C.vit, 5); }
    }
  };
}

/* De la vitesse moyenne à la vitesse : Δt diminue pendant la lecture */
function vmoy() {
  const L = {}, D0 = 1.3, D1 = 0.02, f = (x) => [x, 1.15 * Math.sin(0.95 * x) + 0.32 * Math.sin(2.1 * x + 0.6)], X = (t) => 0.4 + 2.55 * t;
  return {
    alt: 'Quand la durée Δt diminue, la corde M(t)M(t+Δt) se rapproche de la tangente : le vecteur vitesse moyenne devient le vecteur vitesse', duree: 6, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 },
    lectureT(t) { return 'Δt = ' + fmt(D0 + (D1 - D0) * doux(t / 5.4), 2) + ' s'; },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'Date t', min: 0.2, max: 1.3, pas: 0.02, val: 0.62, fmt: () => '' }); L.m1 = S.etiquette('\\mathrm{M}(t)', C.traj, 30, 'M(t)'); L.m2 = S.etiquette('\\mathrm{M}(t+\\Delta t)', C.traj, 28, 'M(t+Δt)'); L.v = S.etiquette('\\vec{v}', C.vit, 38, 'v'); L.vm = S.etiquette('\\vec{v}_m=\\dfrac{\\overrightarrow{\\mathrm{M}(t)\\mathrm{M}(t+\\Delta t)}}{\\Delta t}', C.pos, 30, 'vm'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, u = doux(t / 5.4), d = D0 + (D1 - D0) * u, s = Math.min(z.w / 7.2, z.h / 3.9), ox = S.W / 2 - 3.5 * s, oy = z.y + z.h * 0.56, W = (p) => [ox + p[0] * s, oy - p[1] * s], P = []; for (let i = 0; i <= 160; i++) P.push(W(f(0.15 + 6.8 * i / 160)));
      trace(S, P, C.traj, 5.5); const a = X(S.v.a), A = f(a), B = f(X(S.v.a + d)), pA = W(A), pB = W(B), e = 1e-3, T = f(a + e), tv = [(T[0] - A[0]) / e * 2.55, (T[1] - A[1]) / e * 2.55], q = 0.72 * s, vm = [(B[0] - A[0]) / d, (B[1] - A[1]) / d], n = Math.hypot(tv[0], tv[1]);
      S.ligne(pA[0] - tv[0] / n * 1.9 * s, pA[1] + tv[1] / n * 1.9 * s, pA[0] + tv[0] / n * 3.4 * s, pA[1] - tv[1] / n * 3.4 * s, C.vit, 2, 0.45, 9);
      trace(S, [pA, pB], ENCRE, 2, { dash: 7, alpha: 0.7 }); vecteur(S, pA[0], pA[1], vm[0] * q, vm[1] * q, C.pos, null, { ep: 6 }); S.place(L.vm, large(S) ? S.W / 2 - 3.3 * s : 24 * k, z.y + z.h * 0.84, 'l');
      if (u > 0.96) { vecteur(S, pA[0], pA[1], tv[0] * q, tv[1] * q, C.vit, L.v, { ep: 6 }); }
      S.disque(pB[0], pB[1], 8 * k, C.traj, '#fff', 1, 2.4); S.disque(pA[0], pA[1], 9 * k, C.traj, '#fff', 1, 2.4); S.place(L.m1, pA[0] - 16 * k, pA[1] - 26 * k, 'r'); if (u < 0.85) S.place(L.m2, pB[0] + 4 * k, pB[1] - 34 * k, 'l');
    }
  };
}

/* Chronophotographie : construire Δv, puis a, étape par étape */
function chrono() {
  const L = {}, TAU = 0.4, M = {
    virage: { n: 9, f: (t) => { const a = Math.PI * 0.93 - t * 0.72; return [2.35 * Math.cos(a), 2.35 * Math.sin(a) - 1.15]; }, q: 0.95 },
    chute: { n: 9, f: (t) => [-3.1 + 1.95 * t, 0.2 + 2.75 * t - 0.95 * t * t - 1.3], q: 0.75 },
    freinage: { n: 9, f: (t) => [-3.6 + 3.9 * t - 0.56 * t * t, 0.35 * (-3.6 + 3.9 * t - 0.56 * t * t) - 0.2], q: 0.62 }
  };
  return {
    alt: 'Construction du vecteur variation de vitesse sur une chronophotographie : il donne la direction et le sens de l\'accélération', duree: 9, auto: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) {
      S.choix(S.groupe(), 'm', [{ cle: 'virage', html: 'Virage à vitesse constante' }, { cle: 'chute', html: 'Lancer' }, { cle: 'freinage', html: 'Freinage' }], 'virage');
      L.a = S.etiquette('\\vec{v}_{i-1}', C.vit, 34, 'v(i−1)'); L.b = S.etiquette('\\vec{v}_{i+1}', C.vit, 34, 'v(i+1)'); L.o = S.etiquette('-\\vec{v}_{i-1}', C.vit, 30, '−v'); L.d = S.etiquette('\\Delta\\vec{v}', C.orange, 38, 'Δv'); L.acc = S.etiquette('\\vec{a}\\approx\\dfrac{\\Delta\\vec{v}}{2\\tau}', C.acc, 36, 'a'); L.m = S.etiquette('\\mathrm{M}_i', C.traj, 30, 'Mi');
    },
    dessiner(S, t) {
      const m = M[S.v.m], z = pleine(S), k = S.k, s = Math.min(z.w / 8.6, z.h / 4.3), W = (p) => [S.W / 2 + p[0] * s, z.y + z.h * 0.54 - p[1] * s], i0 = 4, V = (i) => { const a = m.f((i - 1) * TAU), b = m.f((i + 1) * TAU); return [(b[0] - a[0]) / (2 * TAU), (b[1] - a[1]) / (2 * TAU)]; }, q = m.q * s;
      const P = []; for (let i = 0; i <= 100; i++) P.push(W(m.f((m.n - 1) * TAU * i / 100))); trace(S, P, C.traj, 2, { alpha: 0.35, lueur: 0 });
      for (let i = 0; i < m.n; i++) { const p = W(m.f(i * TAU)), u = part(t, i * 0.16, i * 0.16 + 0.25); if (u) S.disque(p[0], p[1], (i === i0 ? 9 : 7) * k * u, C.traj, i === i0 ? '#fff' : null, 1, 2.4); }
      const pi = W(m.f(i0 * TAU)), va = V(i0 - 1), vb = V(i0 + 1), pa = W(m.f((i0 - 1) * TAU)), pb = W(m.f((i0 + 1) * TAU)), ext = S.v.m === 'virage' ? 1 : 1; if (t > 1.6) S.place(L.m, pi[0] - 4 * k, pi[1] - 30 * k, 'b');
      let u = doux(part(t, 1.9, 2.5)); vecteur(S, pa[0], pa[1], va[0] * q * u, va[1] * q * u, C.vit, u > 0.9 ? L.a : null); u = doux(part(t, 2.5, 3.1)); vecteur(S, pb[0], pb[1], vb[0] * q * u, vb[1] * q * u, C.vit, u > 0.9 ? L.b : null);
      /* les deux vecteurs glissent jusqu'en Mi ; on retourne le premier */
      const g = doux(part(t, 3.5, 4.6)), ro = doux(part(t, 4.7, 5.5)), fin = part(t, 7.4, 8);
      if (g > 0) { const al = 1 - 0.75 * fin; S.ctx.save(); S.ctx.globalAlpha = al; const x = pb[0] + (pi[0] - pb[0]) * g, y = pb[1] + (pi[1] - pb[1]) * g; S.fleche(x, y, x + vb[0] * q, y - vb[1] * q, C.vit, 4);
        const ex = pi[0] + vb[0] * q, ey = pi[1] - vb[1] * q, x2 = pa[0] + (ex - pa[0]) * g, y2 = pa[1] + (ey - pa[1]) * g, an = Math.atan2(va[1], va[0]) + Math.PI * ro, n = Math.hypot(va[0], va[1]) * q; S.fleche(x2, y2, x2 + n * Math.cos(an), y2 - n * Math.sin(an), C.vit, 4); S.ctx.restore(); if (ro > 0.9 && fin < 0.3) S.place(L.o, x2 + n * Math.cos(an) * 0.5 + 30 * k, y2 - n * Math.sin(an) * 0.5 + 24 * k, 'c'); }
      const dv = [vb[0] - va[0], vb[1] - va[1]]; u = doux(part(t, 5.7, 6.5)); if (u) vecteur(S, pi[0], pi[1], dv[0] * q * u, dv[1] * q * u, C.orange, u > 0.9 && fin < 0.2 ? L.d : null, { ep: 6, ecart: 32 });
      u = doux(part(t, 7.4, 8.3)); if (u) vecteur(S, pi[0], pi[1], dv[0] * q * (1 + 0.35 * u), dv[1] * q * (1 + 0.35 * u), C.acc, u > 0.6 ? L.acc : null, { ep: 7, ecart: 62 });
    }
  };
}

/* Coordonnées d'un point dans l'espace ; la vue tourne au doigt */
function espace() {
  const L = {}; let az = 0.62, el = 0.42, pris = null;
  const f = (t) => { const w = 0.9; return [1.75 * Math.cos(w * t), 1.75 * Math.sin(w * t), 1.35 + 0.75 * Math.sin(2 * w * t)]; }, der = (g, t) => { const a = g(t - 0.01), b = g(t + 0.01); return [0, 1, 2].map((i) => (b[i] - a[i]) / 0.02); };
  return {
    alt: 'Trajectoire d\'un point dans l\'espace, avec ses trois coordonnées, son vecteur vitesse et son vecteur accélération', duree: 2 * Math.PI / 0.9, auto: 1, boucle: 1, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 6 },
    glisser: { prise(S, x, y, survol) { if (!survol) pris = [x, y, az, el]; return true; }, deplacer(S, x, y) { az = pris[2] + (x - pris[0]) / 220; el = borne(pris[3] + (y - pris[1]) / 260, 0.08, 1.2); } },
    construire(S) { const g = S.groupe(); S.bascule(g, 'v', 'Vitesse', false); S.bascule(g, 'a', 'Accélération', false); [['x', C.rouge], ['y', C.vert], ['z', C.pos]].forEach((q) => { L[q[0]] = S.etiquette(q[0] + '(t)', q[1], 32, q[0] + '(t)'); L['a' + q[0]] = S.etiquette(q[0], encre(0.9), 28, q[0]); }); L.M = S.etiquette('\\mathrm{M}(t)', C.traj, 32, 'M(t)'); L.O = S.etiquette('\\mathrm{O}', encre(0.9), 28, 'O'); L.v = S.etiquette('\\vec{v}', C.vit, 38, 'v'); L.ac = S.etiquette('\\vec{a}', C.acc, 38, 'a'); L.om = S.etiquette('\\overrightarrow{\\mathrm{OM}}', ENCRE, 32, 'OM'); },
    dessiner(S, t) {
      const z = S.zone, s = Math.min(z.w / 6.6, z.h / 4.9), k = S.k, ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el), W = (p) => [S.W / 2 + (p[1] * ca - p[0] * sa) * s, z.y + z.h * 0.66 - (p[2] * ce - (p[0] * ca + p[1] * sa) * se) * s], seg = (a, b, c, e, al, d) => { const p = W(a), q = W(b); S.ligne(p[0], p[1], q[0], q[1], c, e, al, d); };
      for (let i = -3; i <= 3; i++) { seg([i, -3, 0], [i, 3, 0], ENCRE, 1, 0.13); seg([-3, i, 0], [3, i, 0], ENCRE, 1, 0.13); }
      const o = W([0, 0, 0]); [['x', [3.3, 0, 0]], ['y', [0, 3.3, 0]], ['z', [0, 0, 3]]].forEach((q) => { const e = W(q[1]); S.fleche(o[0], o[1], e[0], e[1], encre(0.85), 1.8); S.place(L['a' + q[0]], e[0] + (e[0] - o[0]) * 0.07, e[1] + (e[1] - o[1]) * 0.07 - 4 * k, 'c'); });
      const P = [], Q = []; for (let i = 0; i <= 140; i++) { const m = f(7 * i / 140); P.push(W(m)); Q.push(W([m[0], m[1], 0])); } trace(S, Q, C.traj, 2, { dash: 6, alpha: 0.4 }); trace(S, P, C.traj, 5);
      const m = f(t), pm = W(m); seg(m, [m[0], m[1], 0], ENCRE, 1.8, 0.6, 6); seg([m[0], m[1], 0], [m[0], 0, 0], ENCRE, 1.8, 0.6, 6); seg([m[0], m[1], 0], [0, m[1], 0], ENCRE, 1.8, 0.6, 6); seg(m, [0, 0, m[2]], ENCRE, 1.8, 0.4, 6);
      [['x', [m[0], 0, 0], C.rouge, [0, 26]], ['y', [0, m[1], 0], C.vert, [0, 26]], ['z', [0, 0, m[2]], C.pos, [-42, 0]]].forEach((q) => { const e = W(q[1]); trace(S, [o, e], q[2], 6); S.disque(e[0], e[1], 5 * k, q[2], '#fff', 1, 1.6); S.place(L[q[0]], e[0] + q[3][0] * k, e[1] + q[3][1] * k, 'c'); });
      S.fleche(o[0], o[1], pm[0], pm[1], ENCRE, 3.5); const d = (g, c, l, r) => { const e = W([0, 1, 2].map((i) => m[i] + g[i] * r)); vecteur(S, pm[0], pm[1], e[0] - pm[0], pm[1] - e[1], c, l); }; if (S.v.v) d(der(f, t), C.vit, L.v, 0.75); if (S.v.a) d(der((u) => der(f, u), t), C.acc, L.ac, 0.5);
      S.disque(pm[0], pm[1], 9 * k, C.traj, '#fff', 1, 2.4); S.place(L.M, pm[0] + 18 * k, pm[1] - 24 * k, 'l');
    }
  };
}

/* Base de Frenet ; sans=acc : la base et la vitesse seulement ; m=uniforme : départ sur le mouvement uniforme */
function frenet(o) {
  const L = {}, AT = { uni: 0, acc: 0.34, frein: -0.24 }, V0 = { uni: 1.5, acc: 0.7, frein: 2.05 }, acc = o.sans !== 'acc';
  return {
    alt: 'Base de Frenet liée à un point en mouvement circulaire, avec ses vecteurs vitesse et accélération', duree: 7.5, auto: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) {
      S.choix(S.groupe(), 'm', [{ cle: 'uni', html: 'Uniforme' }, { cle: 'acc', html: 'Accéléré' }, { cle: 'frein', html: 'Freiné' }], o.m || (acc ? 'acc' : 'uni')); if (acc) S.bascule(S.groupe(), 'comp', 'Composantes', true);
      L.v = S.etiquette('\\vec{v}', C.vit, 40, 'v'); L.a = S.etiquette('\\vec{a}', C.acc, 40, 'a'); L.t = S.etiquette('\\vec{u}_T', ENCRE, 32, 'uT'); L.n = S.etiquette('\\vec{u}_N', ENCRE, 32, 'uN'); L.at = S.etiquette('a_T', C.orange, 30, 'aT'); L.an = S.etiquette('a_N', C.cyan, 30, 'aN');
      L.f = S.etiquette('{\\color{' + C.acc + '}\\vec{a}}={\\color{' + C.orange + '}\\dfrac{\\mathrm{d}v}{\\mathrm{d}t}}\\,\\vec{u}_T+{\\color{' + C.cyan + '}\\dfrac{v^2}{R}}\\,\\vec{u}_N', ENCRE, 34, 'a = dv/dt uT + v²/R uN');
    },
    dessiner(S, t) {
      const k = S.k, z = S.zone, lg = large(S), R = Math.min(z.h * 0.42, z.w * 0.34), cx = lg && acc ? S.W * 0.62 : S.W / 2, cy = z.y + z.h * (lg ? 0.52 : 0.46), at = AT[S.v.m], v = V0[S.v.m] + at * t, th = -2.3 + (V0[S.v.m] * t + at * t * t / 2) / 1.75, w = [cx + R * Math.cos(th), cy - R * Math.sin(th)], T = [-Math.sin(th), Math.cos(th)], N = [-Math.cos(th), -Math.sin(th)];
      cercle(S, cx, cy, R, C.traj, 3, { alpha: 0.35 }); const P = []; for (let i = 0; i <= 90; i++) { const q = -2.3 + Math.max(-6.2, (th + 2.3 > 6.2 ? th + 2.3 - 6.2 : 0)) * 0 + (Math.min(6.28, th + 2.3)) * i / 90 + Math.max(0, th + 2.3 - 6.28); P.push([cx + R * Math.cos(q), cy - R * Math.sin(q)]); } trace(S, P, C.traj, 5.5);
      S.ligne(cx, cy, w[0], w[1], ENCRE, 1.6, 0.35, 6); S.disque(cx, cy, 4 * k, ENCRE);
      if (acc) { const an = v * v / 1.75, q = R * 0.36; if (S.v.comp) { S.ctx.save(); S.ctx.setLineDash([7 * k, 5 * k]); vecteur(S, w[0], w[1], T[0] * at * q * 2.2, T[1] * at * q * 2.2, C.orange, L.at, { ep: 4 }); vecteur(S, w[0], w[1], N[0] * an * q, N[1] * an * q, C.cyan, L.an, { ep: 4, cote: 1, ecart: 22, a: 0.8 }); S.ctx.restore(); }
        vecteur(S, w[0], w[1], (N[0] * an + T[0] * at * 2.2) * q, (N[1] * an + T[1] * at * 2.2) * q, C.acc, L.a, { ep: 6.5, cote: S.v.m === 'frein' ? 1 : -1, a: 0.92 }); S.place(L.f, lg ? 46 * k : S.W / 2, lg ? cy : z.y + z.h - 34 * k, lg ? 'l' : 'c', true); }
      else { vecteur(S, w[0], w[1], T[0] * R * 0.3, T[1] * R * 0.3, ENCRE, L.t, { ep: 4.5, cote: -1, ecart: 26, a: 0.7 }); vecteur(S, w[0], w[1], N[0] * R * 0.3, N[1] * R * 0.3, ENCRE, L.n, { ep: 4.5, cote: 1, ecart: 30, a: 0.8 }); }
      vecteur(S, w[0], w[1], T[0] * v * R * 0.36, T[1] * v * R * 0.36, C.vit, L.v, { ep: acc ? 5.5 : 3.8 }); S.disque(w[0], w[1], 10 * k, C.traj, '#fff', 1, 2.5);
    }
  };
}

/* La pointe du vecteur vitesse décrit elle aussi un cercle : a = v²/R */
function hodo() {
  const L = {}, ph = phase(); let sortie;
  return {
    alt: 'À gauche, un point tourne ; à droite, son vecteur vitesse, ramené à une origine fixe, tourne aussi : sa pointe avance à la « vitesse » a', duree: 3600, auto: 1, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'v', label: 'Vitesse', min: 0.6, max: 2, pas: 0.05, val: 1, fmt: (x) => '× ' + fmt(x, 2) }); sortie = S.sortie(S.groupe()); sortie.style.minWidth = '15ch'; ['v', 'w'].forEach((n) => { L[n] = S.etiquette('\\vec{v}', C.vit, 40, 'v'); }); ['a', 'b'].forEach((n) => { L[n] = S.etiquette('\\vec{a}', C.acc, 40, 'a'); }); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.52), k = S.k, v = S.v.v, th = ph(t, 1.15 * v), R = Math.min(A.w, A.h) * 0.36, ca = [A.x + A.w / 2, A.y + A.h / 2], cb = [B.x + B.w / 2, B.y + B.h / 2], M = [ca[0] + R * Math.cos(th), ca[1] - R * Math.sin(th)], T = [-Math.sin(th), Math.cos(th)], N = [-Math.cos(th), -Math.sin(th)], q = Math.min(B.w, B.h) * 0.2, qa = Math.min(A.w, A.h) * 0.085;
      cercle(S, ca[0], ca[1], R, C.traj, 5, { lueur: 8 }); S.disque(ca[0], ca[1], 4 * k, ENCRE); vecteur(S, M[0], M[1], T[0] * v * q, T[1] * v * q, C.vit, L.v, { ep: 6 }); vecteur(S, M[0], M[1], N[0] * v * v * qa, N[1] * v * v * qa, C.acc, L.a, { ep: 6, cote: 1 }); S.disque(M[0], M[1], 10 * k, C.traj, '#fff', 1, 2.5);
      cercle(S, cb[0], cb[1], v * q, C.vit, 2.5, { alpha: 0.55 }); const e = [cb[0] + T[0] * v * q, cb[1] - T[1] * v * q]; S.fleche(cb[0], cb[1], e[0], e[1], C.vit, 6); S.place(L.w, cb[0] + T[0] * v * q * 0.5 + T[1] * 26 * k, cb[1] - T[1] * v * q * 0.5 + T[0] * 26 * k, 'c'); vecteur(S, e[0], e[1], N[0] * v * v * qa, N[1] * v * v * qa, C.acc, L.b, { ep: 6 }); S.disque(cb[0], cb[1], 5 * k, ENCRE);
      sortie.innerHTML = 'v × ' + fmt(v, 2) + ' &nbsp;→&nbsp; a × ' + fmt(v * v, 2);
    }
  };
}
export const SCENES = { ref, vmoy, chrono, espace, frenet, hodo };
