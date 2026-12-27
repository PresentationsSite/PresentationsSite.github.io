/* Chapitre « Mouvement » : référentiels, vecteurs vitesse et accélération, base de Frenet */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, lueur, vecteur, graphe, phase, fmt, borne } from './outils.js';
import { personne, TENUES } from './personnages.js';

/* Une balle lâchée dans un train : ligne droite pour le voyageur, parabole pour la personne restée sur le quai */
function ref() {
  const H = 1.9, V = 2.6, G = 9.8, TC = Math.sqrt(2 * H / G), RAL = 5, RB = 0.11, LW = 5.5, HW = 2.62;                       // chute au ralenti ×5 ; RB : rayon de la balle ; LW, HW : wagon (m)
  const alea = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  return {
    alt: 'Une balle tombe dans un train qui roule : trajectoire rectiligne vue du train, parabolique vue du quai', duree: TC * RAL + 1.2, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 },
    lectureT: (t) => 't = ' + fmt(Math.min(t / RAL, TC), 2) + ' s',
    construire(S) { S.choix(S.groupe('Vu depuis'), 'ref', [{ cle: 'quai', html: 'le quai' }, { cle: 'train', html: 'le train' }], 'quai'); },
    dessiner(S, t) {
      const c = S.ctx, k = S.k, z = S.zone, u = Math.min(t / RAL, TC), quai = S.v.ref === 'quai', s = Math.min(z.h / 4.05, S.W / 8.5), sol = z.y + z.h * (large(S) ? 0.9 : 0.8), xq = S.W / 2 - (LW / 2 + V * TC / 2) * s, xt = quai ? xq + V * u * s : S.W / 2 - LW / 2 * s, dec = xt - (xq + V * u * s);   /* dec : décalage du décor dans le référentiel choisi */
      const tour = (x, p) => ((x % p) + p) % p;
      /* --- paysage : collines lointaines, puis arbres --- */
      c.save(); [[0.3, 1.5, 0.42, 2.9, '#3E6472', 0.5], [0.55, 0.95, 0.32, 2.1, '#3F6F62', 0.62]].forEach((q, n) => { const g = c.createLinearGradient(0, sol - 2.3 * s, 0, sol); g.addColorStop(0, q[4]); g.addColorStop(1, 'rgba(40,60,66,.15)'); c.fillStyle = g; c.globalAlpha = q[5]; c.beginPath(); c.moveTo(0, sol); for (let x = 0; x <= S.W + 8; x += 8) { const v = (x - dec * q[0]) / s; c.lineTo(x, sol - s * (q[1] + q[2] * Math.sin(v / q[3] * 2.4 + n * 2) + q[2] * 0.45 * Math.sin(v / q[3] * 5.3 + n))); } c.lineTo(S.W, sol); c.closePath(); c.fill(); }); c.restore();
      const PER = 14; for (let i = 0; i < 9; i++) { const x = tour((i * 1.55 + alea(i) * 0.7 + 0.4) * s + dec, PER * s) - 1.6 * s, h = (1.25 + 0.75 * alea(i + 20)) * s, sapin = alea(i + 5) > 0.55; if (x < -s || x > S.W + s) continue; c.save(); c.globalAlpha = 0.75; c.fillStyle = '#5E4A3E'; c.fillRect(x - 0.05 * s, sol - h * 0.45, 0.1 * s, h * 0.45);
        const f = c.createLinearGradient(x - 0.5 * s, 0, x + 0.5 * s, 0); f.addColorStop(0, sapin ? '#3F7A63' : '#5C9A6B'); f.addColorStop(1, sapin ? '#284F43' : '#35694C'); c.fillStyle = f; c.beginPath(); if (sapin) for (let a = 0; a < 3; a++) { const yb = sol - h * (0.28 + a * 0.24), l = (0.46 - a * 0.1) * s; c.moveTo(x - l, yb); c.lineTo(x, yb - h * 0.42); c.lineTo(x + l, yb); c.closePath(); } else { c.arc(x, sol - h * 0.95, 0.42 * s, 0, 7); c.moveTo(x + 0.7 * s, sol - h * 0.72); c.arc(x + 0.34 * s, sol - h * 0.72, 0.34 * s, 0, 7); c.moveTo(x, sol - h * 0.7); c.arc(x - 0.34 * s, sol - h * 0.7, 0.35 * s, 0, 7); } c.fill(); c.restore(); }
      /* --- voie --- */
      const gb = c.createLinearGradient(0, sol, 0, S.H); gb.addColorStop(0, 'rgba(92,100,110,.75)'); gb.addColorStop(0.35, 'rgba(60,66,74,.45)'); gb.addColorStop(1, 'rgba(40,44,50,0)'); S.rect(0, sol, S.W, S.H - sol, gb); for (let i = 0; i < 34; i++) { const x = tour(i * 0.5 * s + dec, 17 * s) - 0.5 * s; S.rect(x, sol + 0.055 * s, 0.26 * s, 0.075 * s, '#6B5646', null, 2 * k); } S.rect(0, sol, S.W, 0.055 * s, '#AEB9C4'); S.rect(0, sol, S.W, 0.016 * s, '#EEF4F8');
      /* --- wagon en coupe --- */
      const pl = sol - 0.52 * s, X = (m) => xt + m * s, Y = (m) => pl - m * s, w = LW * s;   /* pl : plancher */
      c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 26 * k; S.rect(X(0.25), sol - 0.02 * s, w - 0.5 * s, 0.05 * s, 'rgba(0,0,0,.4)', null, 10 * k); c.restore();
      [1.05, 4.45].forEach((b) => { S.rect(X(b - 0.62), Y(-0.24), 1.24 * s, 0.13 * s, '#2B343F', null, 5 * k); [-0.38, 0.38].forEach((e) => { const x = X(b + e), yr = sol - 0.23 * s, g = c.createRadialGradient(x, yr, 0.03 * s, x, yr, 0.23 * s); g.addColorStop(0, '#8D9AA8'); g.addColorStop(0.72, '#5A6675'); g.addColorStop(0.78, '#C4D0DB'); g.addColorStop(1, '#76828F'); c.save(); c.translate(x, yr); c.fillStyle = 'rgba(0,0,0,0)'; c.translate(-x, -yr); c.beginPath(); c.arc(x, yr, 0.23 * s, 0, 7); c.fillStyle = g; c.fill(); c.translate(x, yr); c.rotate(V * u / 0.23); for (let a = 0; a < 3; a++) { c.rotate(Math.PI / 3); S.ligne(-0.155 * s, 0, 0.155 * s, 0, '#39434F', 3.4, 0.9); } S.disque(0, 0, 0.05 * s, '#D5DEE6'); c.restore(); }); });
      const caisse = (e) => { const x0 = X(e), x1 = X(LW - e), h = Y(HW - e), b = Y(-0.16), r = 0.34 * s; c.moveTo(x0, b - 0.06 * s); c.lineTo(x0, h + r); c.quadraticCurveTo(x0, h, x0 + r, h); c.lineTo(x1 - r, h); c.quadraticCurveTo(x1, h, x1, h + r); c.lineTo(x1, b - 0.06 * s); c.quadraticCurveTo(x1, b, x1 - 0.06 * s, b); c.lineTo(x0 + 0.06 * s, b); c.quadraticCurveTo(x0, b, x0, b - 0.06 * s); c.closePath(); };
      const FEN = [[0.32, 1.42], [1.98, 1.54], [3.76, 1.42]], fen = (f) => { const a = X(f[0]), b = X(f[0] + f[1]), h = Y(2.12), d = Y(1.02), r = 0.13 * s; c.moveTo(a + r, h); c.lineTo(b - r, h); c.quadraticCurveTo(b, h, b, h + r); c.lineTo(b, d - r); c.quadraticCurveTo(b, d, b - r, d); c.lineTo(a + r, d); c.quadraticCurveTo(a, d, a, d - r); c.lineTo(a, h + r); c.quadraticCurveTo(a, h, a + r, h); c.closePath(); };
      /* paroi du fond, percée de fenêtres */
      const gi = c.createLinearGradient(0, Y(HW), 0, pl); gi.addColorStop(0, '#53697C'); gi.addColorStop(0.45, '#3B4E60'); gi.addColorStop(1, '#2C3B4A'); c.fillStyle = gi; c.beginPath(); caisse(0.06); FEN.forEach(fen); c.fill('evenodd'); c.fillStyle = 'rgba(150,205,240,.13)'; c.beginPath(); FEN.forEach(fen); c.fill(); c.strokeStyle = 'rgba(220,235,248,.55)'; c.lineWidth = 3 * k; c.beginPath(); FEN.forEach(fen); c.stroke();
      c.save(); c.beginPath(); FEN.forEach(fen); c.clip(); c.fillStyle = 'rgba(255,255,255,.07)'; FEN.forEach((f) => { [0.25, 0.62].forEach((q, n) => { const a = X(f[0] + f[1] * q), l = (n ? 0.1 : 0.24) * s; c.beginPath(); c.moveTo(a, Y(1)); c.lineTo(a + l, Y(1)); c.lineTo(a + l + 0.5 * s, Y(2.15)); c.lineTo(a + 0.5 * s, Y(2.15)); c.fill(); }); }); c.restore();
      const gl = c.createLinearGradient(0, Y(HW - 0.2), 0, Y(1.1)); gl.addColorStop(0, 'rgba(255,240,205,.24)'); gl.addColorStop(1, 'rgba(255,240,205,0)'); c.save(); c.beginPath(); caisse(0.06); c.clip(); S.rect(X(0), Y(HW - 0.18), w, 1.5 * s, gl); c.restore(); c.save(); c.shadowColor = '#FFEFC4'; c.shadowBlur = 16 * k; S.rect(X(1.1), Y(HW - 0.15), w - 2.2 * s, 0.05 * s, '#FFF6DF', null, 3 * k); c.restore();
      /* sièges */
      const siege = (m, d) => { const x = X(m); c.save(); c.translate(x, pl); c.scale(d * s, -s); c.fillStyle = '#26323E'; c.fillRect(0.1, 0, 0.3, 0.3); const g = c.createLinearGradient(0, 0, 0.5, 0); g.addColorStop(0, '#2F6E9E'); g.addColorStop(1, '#4A97CB'); c.fillStyle = g; c.beginPath(); c.moveTo(-0.02, 1.02); c.quadraticCurveTo(0.03, 1.12, 0.12, 1.06); c.lineTo(0.17, 0.5); c.lineTo(0.5, 0.48); c.quadraticCurveTo(0.58, 0.4, 0.5, 0.3); c.lineTo(0.08, 0.3); c.quadraticCurveTo(0.02, 0.32, 0.03, 0.42); c.closePath(); c.fill(); c.fillStyle = '#F2F6FA'; c.globalAlpha = 0.75; c.beginPath(); c.moveTo(0, 1.04); c.quadraticCurveTo(0.04, 1.11, 0.115, 1.06); c.lineTo(0.13, 0.93); c.lineTo(0, 0.92); c.closePath(); c.fill(); c.restore(); }; siege(0.42, 1); siege(1.2, 1); siege(4.98, -1); siege(4.2, -1);
      /* carrosserie : bas de caisse, liseré, toit */
      const gc = c.createLinearGradient(0, pl, 0, Y(-0.16)); gc.addColorStop(0, '#5CB8F0'); gc.addColorStop(1, '#2B6FA6'); S.rect(X(0.02), pl, w - 0.04 * s, 0.16 * s, gc, null, 5 * k); S.rect(X(0.06), pl - 0.012 * s, w - 0.12 * s, 0.024 * s, '#DDF1FF', null, 0, 0.9); c.strokeStyle = '#56B4EC'; c.lineWidth = 0.075 * s; c.beginPath(); caisse(0.035); c.stroke(); c.strokeStyle = 'rgba(225,244,255,.75)'; c.lineWidth = 0.016 * s; c.beginPath(); caisse(0.012); c.stroke(); S.rect(X(1.7), Y(HW + 0.1), 2.1 * s, 0.1 * s, '#3C7FB4', null, 5 * k); [[-0.17, 0.19], [LW - 0.02, 0.19]].forEach((q) => S.rect(X(q[0]), Y(-0.03), q[1] * s, 0.07 * s, '#39434F', null, 3 * k));
      /* --- voyageur, qui vient de lâcher la balle --- */
      const y0 = pl - RB * s, bx0 = 2.86, l = doux(part(u, 0.02, 0.2)), ob = xq + (-0.36 - 0.02) * s + dec, by = (v) => y0 - (H - 0.5 * G * v * v) * s, bx = (v) => X(bx0) - (quai ? V * (u - v) * s : 0);
      const halo = (x, y) => lueur(S, x, y, 0.85 * s, 'rgba(255,240,86,.13)', 1); if (quai) halo(ob, sol - 1.2 * s); else halo(X(2.49), pl - 1.2 * s);
      personne(S, X(2.49), pl, 1.06 * s, { sens: 1, tenue: TENUES.corail, regard: -0.35 + 0.8 * (u / TC), mains: [[-0.09, 0.8], [0.205 - 0.045 * l, 1.895 + 0.01 * l]] });
      /* --- personne restée sur le quai --- */
      if (ob > -0.6 * s && ob < S.W + 0.6 * s) { S.rect(ob - 0.42 * s, sol - 0.1 * s, 0.84 * s, 0.17 * s, '#8E98A3', null, 5 * k); S.rect(ob - 0.42 * s, sol - 0.1 * s, 0.84 * s, 0.035 * s, '#FFE066', null, 3 * k); personne(S, ob, sol - 0.1 * s, s, { sens: 1, tenue: TENUES.vert, long: 1, regard: -0.2, mains: [[-0.09, 0.8], [0.1, 0.8]] }); }
      /* --- balle et trajectoire dans le référentiel choisi --- */
      const P = []; for (let i = 0; i <= 60; i++) P.push([bx(u * i / 60), by(u * i / 60)]); trace(S, P, C.traj, 5.5); for (let i = 0; i <= 7; i++) { const v = i * TC / 7.6; if (v < u - 0.02) { S.disque(bx(v), by(v), RB * s * 0.92, '#FF9F43', '#FFE2C2', 0.34, 1.6); S.disque(bx(v), by(v), 0.03 * s, C.traj); } } lueur(S, bx(u), by(u), 0.3 * s, 'rgba(255,170,80,.45)', 1); bille(S, bx(u), by(u), RB * s, '#FF9F43');
      if (quai) S.fleche(X(LW / 2) - 0.42 * s, Y(HW + 0.27), X(LW / 2) + 0.5 * s, Y(HW + 0.27), C.vit, 6);
    }
  };
}

/* De la vitesse moyenne à la vitesse : Δt diminue pendant la lecture */
function vmoy() {
  /* trajectoire : spline cubique passant par PTS à intervalles de temps égaux (PAS), donc vitesse et courbure continues */
  const PTS = [[0, -0.2], [0.42, 0.78], [1.4, 1.22], [2.42, 0.72], [3.2, -0.36], [4.25, -1.02], [5.48, -0.68], [6.34, 0.28], [6.16, 1.32], [5.16, 1.6]], PAS = 0.52, N = PTS.length, TF = PAS * (N - 1), D0 = 1.3, D1 = 0.05, D2 = 0.001, L = {};
  const M = [0, 1].map((c) => { const a = [], b = [], m = Array(N).fill(0); a[0] = b[0] = 0; for (let i = 1; i < N - 1; i++) { const w = 4 - (i > 1 ? a[i - 1] : 0); a[i] = 1 / w; b[i] = (6 * (PTS[i + 1][c] - 2 * PTS[i][c] + PTS[i - 1][c]) - (i > 1 ? b[i - 1] : 0)) / w; } for (let i = N - 2; i > 0; i--) m[i] = b[i] - a[i] * m[i + 1]; return m; });
  const lire = (t, der) => { const x = borne(t, 0, TF) / PAS, i = Math.min(N - 2, Math.floor(x)), v = x - i, u = 1 - v; return [0, 1].map((c) => { const p = PTS[i][c], q = PTS[i + 1][c], a = M[c][i], b = M[c][i + 1]; return der ? (q - p + (-(3 * u * u - 1) * a + (3 * v * v - 1) * b) / 6) / PAS : u * p + v * q + ((u * u * u - u) * a + (v * v * v - v) * b) / 6; }); };
  /* Δt : diminue régulièrement jusqu'à 0,05 s, puis de plus en plus finement jusqu'à 0,001 s */
  const ecart = (t) => (t < 5 ? D0 + (D1 - D0) * doux(t / 5) : D1 * Math.pow(D2 / D1, part(t, 5, 6.6))); let S0 = null; const delta = (t) => Math.min(ecart(t), TF - (S0 ? S0.v.a : 0));
  return {
    alt: 'Quand la durée Δt diminue, la corde M(t)M(t+Δt) se rapproche de la tangente : le vecteur vitesse moyenne devient le vecteur vitesse', duree: 7.4, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 },
    lectureT(t) { const d = delta(t); return 'Δt = ' + fmt(d, d < 0.0995 ? 3 : 2) + ' s'; },
    construire(S) { S0 = S; S.curseur(S.groupe(), { cle: 'a', label: 'Date t', min: 0.1, max: TF - 0.18, pas: 0.02, val: 0.7, fmt: (x) => fmt(x, 2) + ' s' }); L.m1 = S.etiquette('\\mathrm{M}(t)', C.traj, 30, 'M(t)'); L.m2 = S.etiquette('\\mathrm{M}(t+\\Delta t)', C.traj, 28, 'M(t+Δt)'); L.v = S.etiquette('\\vec{v}(t)', C.vit, 38, 'v(t)'); L.vm = S.etiquette('\\vec{v}_m=\\dfrac{\\overrightarrow{\\mathrm{M}(t)\\mathrm{M}(t+\\Delta t)}}{\\Delta t}', C.pos, 30, 'vm'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, lg = large(S), d = delta(t), a = S.v.a, s = Math.min(z.w / 7.1, z.h / 3.55), ox = S.W / 2 - 3.2 * s, oy = z.y + z.h * (lg ? 0.56 : 0.45), W = (p) => [ox + p[0] * s, oy - p[1] * s], P = []; for (let i = 0; i <= 260; i++) P.push(W(lire(TF * i / 260))); trace(S, P, C.traj, 5.5);
      const A = lire(a), B = lire(a + d), pA = W(A), pB = W(B), tv = lire(a, 1), q = 0.62 * s, vm = d < 0.004 ? tv : [(B[0] - A[0]) / d, (B[1] - A[1]) / d], n = Math.hypot(tv[0], tv[1]), fin = part(t, 5.6, 6.4);
      /* les noms des points se placent du côté opposé à la corde */
      const cote = (tv[0] * (B[1] - A[1]) - tv[1] * (B[0] - A[0])) > 0 ? -1 : 1, nom = (e, p, g, r) => { const m = Math.hypot(g[0], g[1]) || 1, nx = -g[1] / m * cote, ny = g[0] / m * cote; S.place(e, p[0] + nx * r * k * (1 + 0.55 * Math.abs(nx)), p[1] - ny * r * k, 'c'); };
      S.ligne(pA[0] - tv[0] / n * 1.7 * s, pA[1] + tv[1] / n * 1.7 * s, pA[0] + tv[0] / n * 2.9 * s, pA[1] - tv[1] / n * 2.9 * s, C.vit, 2, 0.45, 9);
      trace(S, [pA, pB], ENCRE, 2, { dash: 7, alpha: 0.7 }); vecteur(S, pA[0], pA[1], vm[0] * q, vm[1] * q, C.pos, null, { ep: 6 }); S.place(L.vm, lg ? S.W / 2 - 3.2 * s : 24 * k, lg ? z.y + z.h * 0.86 : z.y + z.h * 0.8, 'l');
      if (fin) { S.ctx.save(); S.ctx.globalAlpha = fin; vecteur(S, pA[0], pA[1], tv[0] * q, tv[1] * q, C.vit, null, { ep: 6 }); S.ctx.restore(); } const vu = fin > 0.5, ev = L.v.el || L.v; if (ev.style) ev.style.visibility = vu ? 'visible' : 'hidden'; if (vu) { const nx = tv[1] / n * cote, ny = -tv[0] / n * cote; S.place(L.v, pA[0] + tv[0] * q * 0.92 + nx * 34 * k, pA[1] - tv[1] * q * 0.92 - ny * 34 * k, 'c'); }
      S.disque(pB[0], pB[1], 8 * k, C.traj, '#fff', 1, 2.4); S.disque(pA[0], pA[1], 9 * k, C.traj, '#fff', 1, 2.4); nom(L.m1, pA, tv, 38); const loin = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]) > 95 * k, e2 = L.m2.el || L.m2; if (e2.style) e2.style.visibility = loin ? 'visible' : 'hidden'; if (loin) nom(L.m2, pB, lire(a + d, 1), 46);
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
