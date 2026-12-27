/* Chapitre « Lois de Newton » */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, vecteur, graphe, fmt, borne } from './outils.js';

/* Marteau lancé en tournoyant : seul le centre de masse décrit une parabole */
function cdm() {
  const T = 1.62, RAL = 3.4, L = {};
  return {
    alt: 'Un marteau lancé tournoie ; son centre de masse suit une parabole, les autres points des courbes compliquées', duree: T * RAL, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { const g = S.groupe('Trajectoire'); S.bascule(g, 'm', 'du manche', true); S.bascule(g, 'g', 'du centre de masse', false); L.g = S.etiquette('\\mathrm{G}', C.traj, 36, 'G'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, c = S.ctx, s = Math.min(z.w / 7.6, z.h / 4.7), u = t / RAL, X = (v) => S.W / 2 + (-3.05 + 3.75 * v) * s, Y = (v) => z.y + z.h * 0.95 - (0.35 + 7.7 * v - 4.75 * v * v) * s, A = (v) => 0.5 - 8.6 * v, lg = 1.02 * s, bout = (v, d) => [X(v) - Math.cos(A(v)) * d, Y(v) + Math.sin(A(v)) * d], P = [], Q = [];
      for (let i = 0; i <= 120; i++) { const v = u * i / 120; P.push([X(v), Y(v)]); Q.push(bout(v, lg)); }
      if (S.v.m) trace(S, Q, C.pos, 3, { alpha: 0.75 }); if (S.v.g) trace(S, P, C.traj, 5);
      for (let i = 0; i <= 9; i++) { const v = i * T / 9; if (v < u - 0.02) marteau(v, 0.16); } marteau(u, 1); S.disque(X(u), Y(u), 7 * k, C.traj, '#fff', 1, 2.4); S.place(L.g, X(u) + 4 * k, Y(u) - 46 * k, 'c');
      function marteau(v, al) { c.save(); c.globalAlpha = al; c.translate(X(v), Y(v)); c.rotate(-A(v)); const g = c.createLinearGradient(0, -0.06 * s, 0, 0.06 * s); g.addColorStop(0, '#E0B07A'); g.addColorStop(1, '#9A6B3C'); c.fillStyle = g; c.beginPath(); c.roundRect(-lg, -0.055 * s, lg + 0.16 * s, 0.11 * s, 0.05 * s); c.fill(); const h = c.createLinearGradient(0, -0.36 * s, 0, 0.36 * s); h.addColorStop(0, '#DCE3EA'); h.addColorStop(1, '#7C8794'); c.fillStyle = h; c.beginPath(); c.roundRect(0.02 * s, -0.36 * s, 0.28 * s, 0.72 * s, 0.06 * s); c.fill(); c.restore(); }
    }
  };
}

/* Le même palet, vu du sol et vu du manège */
function gal() {
  const T = 5.2, W0 = 0.75, L = {};
  return {
    alt: 'Un palet glisse sans frottement sur un manège : ligne droite vue du sol, spirale vue du manège', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'w', label: 'Rotation du manège', min: 0, max: 1.6, pas: 0.1, val: 0.8, fmt: (x) => (x ? '× ' + fmt(x, 1) : 'arrêt') }); },
    dessiner(S, t) {
      const Z = deux(S, 0.5), k = S.k, c = S.ctx, w = S.v.w * W0; Z.forEach((z, n) => {
        const h = 30 * k, R = Math.min(z.w * 0.48, (z.h - h) * 0.42), cx = z.x + z.w / 2, cy = z.y + h + (z.h - h) / 2, a = n ? 0 : w * t, sol = n ? -w * t : 0; S.texte(n ? 'vu depuis le manège' : 'vu depuis le sol', cx, z.y + 14 * k, 24, n ? C.orange : C.pos, 'center', false);
        for (let i = 0; i < 7; i++) { const q = i * 2 * Math.PI / 7 + 0.3 - sol; if (Math.sin(q) > 0.72) continue; const d = R * 1.22, x = cx + d * Math.cos(q), y = cy - d * Math.sin(q); c.save(); c.globalAlpha = 0.75; [[0, 0, 0.13], [0.08, 0.05, 0.09], [-0.08, 0.04, 0.09], [0, -0.09, 0.09]].forEach((p) => { c.fillStyle = '#4F9E63'; c.beginPath(); c.arc(x + p[0] * R, y + p[1] * R, p[2] * R, 0, 7); c.fill(); }); c.restore(); }
        const g = c.createRadialGradient(cx, cy, 0, cx, cy, R); g.addColorStop(0, '#4A6178'); g.addColorStop(1, '#2B3B4C'); S.disque(cx, cy, R, g, ENCRE, 1, 3);
        for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4 + a; S.ligne(cx, cy, cx + R * Math.cos(q), cy - R * Math.sin(q), '#fff', 1.6, 0.22); S.disque(cx + 0.93 * R * Math.cos(q), cy - 0.93 * R * Math.sin(q), 4 * k, i ? 'rgba(255,255,255,.45)' : C.orange); }
        const f = (v) => { const x = -0.86 + 1.72 * v / T, y = 0.16, q = n ? -w * v : 0; return [cx + R * (x * Math.cos(q) - y * Math.sin(q)), cy - R * (x * Math.sin(q) + y * Math.cos(q))]; }, P = []; for (let i = 0; i <= 90; i++) P.push(f(t * i / 90)); trace(S, P, C.traj, 5.5); for (let i = 0; i * 0.5 <= t; i++) { const p = f(i * 0.5); S.disque(p[0], p[1], 4.5 * k, C.traj, '#fff', 0.9, 1.2); }
        const p = f(t); bille(S, p[0], p[1], 12 * k, C.traj);
      });
    }
  };
}

/* Force constante sur un palet lancé : a suit F, pas v */
function force() {
  const L = {}, T = 6;
  return {
    alt: 'Un palet lancé vers la droite subit une force constante : l\'accélération garde la direction de la force, la vitesse tourne peu à peu', duree: T, auto: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'Direction de la force', min: -180, max: 180, pas: 5, val: 90, fmt: (x) => x + '°' }); S.curseur(S.groupe(), { cle: 'F', label: 'Force F', min: 0, max: 2, pas: 0.1, val: 1, fmt: (x) => fmt(x) + ' N' }); S.curseur(S.groupe(), { cle: 'm', label: 'Masse m', min: 1, max: 4, pas: 0.5, val: 2, fmt: (x) => fmt(x) + ' kg' }); L.F = S.etiquette('\\vec{F}', C.force, 40, 'F'); L.v = S.etiquette('\\vec{v}', C.vit, 40, 'v'); L.a = S.etiquette('\\vec{a}', C.acc, 40, 'a'); },
    dessiner(S, t) {
      const z = S.zone, k = S.k, q = S.v.a * Math.PI / 180, f = S.v.F, a = [f * Math.cos(q) / S.v.m * 0.32, f * Math.sin(q) / S.v.m * 0.32], v0 = 1.05, pos = (u) => [v0 * u + a[0] * u * u / 2, a[1] * u * u / 2]; let x0 = 0, x1 = 0, y0 = 0, y1 = 0; for (let i = 0; i <= 20; i++) { const p = pos(T * i / 20); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
      const s = Math.min(z.w * 0.8 / Math.max(6, x1 - x0), z.h * 0.68 / Math.max(3, y1 - y0)), X = (x) => S.W / 2 + (x - (x0 + x1) / 2) * s, Y = (y) => z.y + z.h * 0.52 - (y - (y0 + y1) / 2) * s, pas = 1; for (let i = -14; i <= 14; i++) { S.ligne(X(i * pas), 0, X(i * pas), S.H, ENCRE, 1, 0.06); S.ligne(0, Y(i * pas), S.W, Y(i * pas), ENCRE, 1, 0.06); }
      const P = []; for (let i = 0; i <= 80; i++) { const p = pos(t * i / 80); P.push([X(p[0]), Y(p[1])]); } trace(S, P, C.traj, 5); for (let i = 0; i * 0.6 <= t; i++) { const p = pos(i * 0.6); S.disque(X(p[0]), Y(p[1]), 5 * k, C.traj, '#fff', 0.9, 1.2); }
      const p = pos(t), x = X(p[0]), y = Y(p[1]), u = 78 * k; vecteur(S, x, y, (v0 + a[0] * t) * u, a[1] * t * u, C.vit, L.v, { ep: 6 }); vecteur(S, x, y, Math.cos(q) * f * u * 1.35, Math.sin(q) * f * u * 1.35, C.force, L.F, { ep: 9 }); vecteur(S, x, y, a[0] * u * 4.6, a[1] * u * 4.6, C.acc, L.a, { ep: 4.5, cote: 1, a: 0.6 }); bille(S, x, y, 15 * k, C.pos);
    }
  };
}

/* Bille dans un liquide visqueux : le frottement grandit jusqu'à compenser */
function visco(o) {
  const L = {}, G = 9.8, LQ = { gly: { r: 1260, e: 1.0, n: 'Glycérol', c: 'rgba(120,190,255,' }, huile: { r: 920, e: 0.35, n: 'Huile', c: 'rgba(255,205,90,' } }; let tau, vl;
  const calc = (S) => { const q = LQ[S.v.l], rb = 7800, r = S.v.r * 1e-3, V = 4 / 3 * Math.PI * r * r * r, m = rb * V; vl = 2 * r * r * (rb - q.r) * G / (9 * q.e); tau = m / (6 * Math.PI * q.e * r); return q; };
  return {
    alt: 'Une bille tombe dans un liquide : le frottement augmente avec la vitesse jusqu\'à compenser le poids et la poussée ; la vitesse devient constante', duree: 7, auto: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => 'très ralenti',
    construire(S) { S.choix(S.groupe(), 'l', [{ cle: 'gly', html: 'Glycérol' }, { cle: 'huile', html: 'Huile' }], 'gly'); S.curseur(S.groupe(), { cle: 'r', label: 'Rayon', min: 1, max: 2.5, pas: 0.1, val: 1.5, fmt: (x) => fmt(x) + ' mm' }); L.P = S.etiquette('\\vec{P}', C.force, 38, 'P'); L.A = S.etiquette('\\vec{\\Pi}', C.pos, 36, 'Π'); L.f = S.etiquette('\\vec{f}', C.orange, 38, 'f'); L.vl = S.etiquette('v_\\mathrm{lim}', C.vit, 30, 'vlim'); L.t = S.etiquette('\\tau', C.violet, 30, 'τ'); },
    dessiner(S, t) {
      const q = calc(S), [A, B] = deux(S, 0.36, 40), k = S.k, c = S.ctx, u = t / 1.15, vu = 1 - Math.exp(-u), w = Math.min(A.w * 0.8, 230 * k), x = A.x + (A.w - w) / 2, y = A.y + 6 * k, h = A.h - 14 * k, g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, q.c + '.38)'); g.addColorStop(0.5, q.c + '.16)'); g.addColorStop(1, q.c + '.38)'); S.rect(x, y, w, h, g, ENCRE, 14 * k);
      const cx = x + w * 0.42, F = h * 0.2, r = (9 + 5 * S.v.r) * k, yb = y + h * 0.24 + Math.min((u - 1 + Math.exp(-u)) / 5.1, 1) * h * 0.4, pi = q.r / 7800; bille(S, cx, yb, r, '#AEBBC8');
      vecteur(S, cx, yb, 0, -F, C.force, L.P, { ep: 6, cote: -1, a: 0.8 }); vecteur(S, cx, yb, 0, F * pi, C.pos, L.A, { ep: 6, cote: 1, a: 0.5, ecart: 34 }); vecteur(S, cx, yb - F * pi, 0, F * (1 - pi) * vu, C.orange, L.f, { ep: 6, cote: 1, a: 0.6, ecart: -26 });
      const o1 = o.sans !== 'tau', gr = graphe(S, B, { xm: 0, xM: 6, ym: 0, yM: vl * 1000 * 1.2, px: o1 ? [1, 5] : null, fx: (v) => (v === 1 ? 'τ' : '5τ'), py: vl > 0.05 ? 20 : vl > 0.02 ? 10 : 5, fy: (v) => String(Math.round(v)), nx: 't', ny: 'v (mm·s⁻¹)', cy: C.vit, ml: 58 }), V = (s) => vl * 1000 * (1 - Math.exp(-s));
      S.ligne(gr.x0, gr.Y(vl * 1000), gr.x1, gr.Y(vl * 1000), C.vit, 2, 0.6, 8); S.place(L.vl, gr.x1 - 4 * k, gr.Y(vl * 1000) - 20 * k, 'r'); if (o1) gr.courbe((s) => s * vl * 1000, C.violet, 2, 0, 1.12, { dash: 7, alpha: 0.7 }); gr.courbe(V, C.vit, 2.5, 0, 6, { alpha: 0.25 }); gr.courbe(V, C.vit, 5.5, 0, Math.min(6, u)); gr.point(Math.min(6, u), V(Math.min(6, u)), C.vit, 9);
    }
  };
}

/* Deux patineurs : forces opposées, vitesses différentes */
function react() {
  const L = {}, TP = 1.5, F = 120;
  return {
    alt: 'Deux patineurs se repoussent : ils exercent l\'un sur l\'autre des forces de même norme ; le plus léger part plus vite', duree: 5, auto: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'À gauche', min: 40, max: 120, pas: 5, val: 80, fmt: (x) => x + ' kg' }); S.curseur(S.groupe(), { cle: 'b', label: 'À droite', min: 40, max: 120, pas: 5, val: 40, fmt: (x) => x + ' kg' }); L.fa = S.etiquette('\\vec{F}_{\\mathrm{B/A}}', C.force, 36, 'F B/A'); L.fb = S.etiquette('\\vec{F}_{\\mathrm{A/B}}', C.force, 36, 'F A/B'); L.va = S.etiquette('\\vec{v}_\\mathrm{A}', C.vit, 36, 'vA'); L.vb = S.etiquette('\\vec{v}_\\mathrm{B}', C.vit, 36, 'vB'); },
    dessiner(S, t) {
      const z = S.zone, k = S.k, c = S.ctx, s = Math.min(z.w / 7, z.h / 2.7), sol = z.y + z.h * 0.86, u0 = 0.6, p = part(t, u0, u0 + TP), d = (m) => { const a = F / m, w = borne(t - u0, 0, TP); return [0.5 * a * w * w * 0.17 + a * TP * Math.max(0, t - u0 - TP) * 0.17, a * w]; }, da = d(S.v.a), db = d(S.v.b), g = c.createLinearGradient(0, sol, 0, S.H); g.addColorStop(0, 'rgba(150,205,240,.35)'); g.addColorStop(1, 'rgba(150,205,240,.05)'); S.rect(0, sol, S.W, S.H - sol, g); S.ligne(0, sol, S.W, sol, '#BFE4FA', 3, 0.8);
      const xa = S.W / 2 - (0.42 + da[0]) * s, xb = S.W / 2 + (0.42 + db[0]) * s; perso(xa, 1, C.pos, S.v.a, p < 1 ? 1 : 0.4, 'A'); perso(xb, -1, C.orange, S.v.b, p < 1 ? 1 : 0.4, 'B'); const y = sol - 1.32 * s;
      if (p > 0 && p < 1) { vecteur(S, xa, y, -1.15 * s, 0, C.force, L.fa, { ep: 8, cote: -1, ecart: 34, a: 0.85 }); vecteur(S, xb, y, 1.15 * s, 0, C.force, L.fb, { ep: 8, cote: 1, ecart: 34, a: 0.85 }); }
      if (t > u0 + 0.15) { vecteur(S, xa, sol + 34 * k, -da[1] * 0.27 * s, 0, C.vit, L.va, { ep: 6 }); vecteur(S, xb, sol + 34 * k, db[1] * 0.27 * s, 0, C.vit, L.vb, { ep: 6 }); }
      function perso(x, sens, col, m, bras, n) { const f = 0.8 + 0.2 * Math.cbrt(m / 60), e = 0.13 * s * Math.cbrt(m / 60), tr = (P, w) => trace(S, P.map((q) => [x + sens * q[0] * s, sol - q[1] * s * f]), col, w / k, { lueur: 0 }); S.ligne(x - 0.24 * s, sol - 3 * k, x - 0.02 * s, sol - 3 * k, '#fff', 4); S.ligne(x + 0.04 * s, sol - 3 * k, x + 0.26 * s, sol - 3 * k, '#fff', 4); tr([[-0.13, 0.04], [-0.05, 0.45], [0, 0.86]], e); tr([[0.13, 0.04], [0.09, 0.45], [0, 0.86]], e); tr([[0, 0.86], [0.03, 1.42]], e * 1.75); tr([[0.03, 1.36], [0.22 + 0.1 * bras, 1.3 - 0.1 * (1 - bras)], [0.18 + 0.24 * bras, 1.32 - 0.28 * (1 - bras)]], e * 0.75); bille(S, x + sens * 0.05 * s, sol - 1.72 * s * f, 0.17 * s, '#F2C9A5'); S.texte(m + ' kg', x + sens * 0.02 * s, sol - 1.14 * s * f, 19, '#10151a', 'center', false); }
    }
  };
}
export const SCENES = { cdm, gal, force, visco, react };
