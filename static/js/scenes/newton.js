/* Chapitre « Lois de Newton » */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, lueur, vecteur, graphe, fmt, borne } from './outils.js';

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
  const T = 5.2, W0 = 0.75, alea = (n) => { const x = Math.sin(n * 91.7 + 3.1) * 43758.5453; return x - Math.floor(x); };
  /* décor vu de dessus, en rayons du manège : arbres [angle, distance, taille], touffes d'herbe et fleurs */
  const ARBRES = [], HERBE = []; for (let i = 0; i < 10; i++) ARBRES.push([i * 2 * Math.PI / 10 + 0.16 + 0.22 * (alea(i) - 0.5), 1.3 + 0.1 * alea(i + 30), 0.15 + 0.045 * alea(i + 60)]); for (let i = 0; i < 13; i++) ARBRES.push([i * 2 * Math.PI / 13 + 0.5 + 0.2 * alea(i + 90), 1.74 + 0.16 * alea(i + 120), 0.16 + 0.05 * alea(i + 150)]); for (let i = 0; i < 150; i++) HERBE.push([alea(i + 200) * 2 * Math.PI, 1.06 + 1.15 * Math.sqrt(alea(i + 400)), i % 9]);
  const arbre = (c, x, y, r, n) => { c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.arc(x + r * 0.22, y + r * 0.26, r * 1.02, 0, 7); c.fill(); [['#2F6B45', 1, 7], ['#43905C', 0.72, 6], ['#62B27A', 0.4, 5]].forEach((q, e) => { c.fillStyle = q[0]; c.beginPath(); for (let i = 0; i < q[2]; i++) { const a = i * 2 * Math.PI / q[2] + n + e, d = r * q[1] * 0.52; c.moveTo(x - r * 0.07 * e + d * Math.cos(a) + r * q[1] * 0.5, y - r * 0.09 * e + d * Math.sin(a)); c.arc(x - r * 0.07 * e + d * Math.cos(a), y - r * 0.09 * e + d * Math.sin(a), r * q[1] * 0.5, 0, 7); } c.fill(); }); };
  /* personne vue de dessus, tournée vers l'angle a */
  const passant = (c, x, y, r, a, haut, haut2) => { c.save(); c.translate(x, y); c.rotate(-a); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(r * 0.18, r * 0.2, r * 0.62, r * 1.08, 0, 0, 7); c.fill(); c.fillStyle = haut2; c.beginPath(); c.ellipse(0, 0, r * 0.56, r * 1.05, 0, 0, 7); c.fill(); c.fillStyle = haut; c.beginPath(); c.ellipse(-r * 0.05, 0, r * 0.45, r * 0.92, 0, 0, 7); c.fill(); c.fillStyle = '#EDBB97'; c.beginPath(); c.arc(r * 0.16, 0, r * 0.42, 0, 7); c.fill(); c.fillStyle = '#4A3226'; c.beginPath(); c.arc(-r * 0.02, 0, r * 0.45, 0, 7); c.fill(); c.restore(); };
  return {
    alt: 'Un palet glisse sans frottement sur un manège, vu d\'avion dans deux cadres. Dans le référentiel du sol, les arbres sont immobiles, le manège tourne et le palet va en ligne droite. Dans le référentiel du manège, ce sont les arbres qui tournent et le palet décrit une spirale', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'w', label: 'Rotation du manège', min: 0, max: 1.6, pas: 0.1, val: 0.8, fmt: (x) => (x ? '× ' + fmt(x, 1) : 'arrêt') }); },
    dessiner(S, t) {
      const Z = deux(S, 0.5, large(S) ? 30 : 16), k = S.k, c = S.ctx, w = S.v.w * W0; Z.forEach((z, n) => {
        const col = n ? C.orange : C.pos, R = Math.min(z.w, z.h) * 0.365, cx = z.x + z.w / 2, cy = z.y + z.h / 2 + (large(S) ? 14 : 8) * k, am = n ? 0 : w * t, as = n ? -w * t : 0, ray = 16 * k;   /* am, as : angles du manège et du sol dans ce référentiel */
        const cadre = () => { c.beginPath(); c.moveTo(z.x + ray, z.y); c.arcTo(z.x + z.w, z.y, z.x + z.w, z.y + z.h, ray); c.arcTo(z.x + z.w, z.y + z.h, z.x, z.y + z.h, ray); c.arcTo(z.x, z.y + z.h, z.x, z.y, ray); c.arcTo(z.x, z.y, z.x + z.w, z.y, ray); c.closePath(); }; c.save(); cadre(); c.clip();
        const gs = c.createRadialGradient(cx, cy, R, cx, cy, Math.hypot(z.w, z.h) / 2); gs.addColorStop(0, '#3E5F4B'); gs.addColorStop(1, '#263B32'); c.fillStyle = gs; c.fillRect(z.x, z.y, z.w, z.h);
        const au = (a, d) => [cx + d * R * Math.cos(a + as), cy - d * R * Math.sin(a + as)]; HERBE.forEach((q) => { const p = au(q[0], q[1]); if (q[2] === 0) S.disque(p[0], p[1], 0.016 * R, '#F6E7A6', null, 0.8); else { c.strokeStyle = 'rgba(150,205,150,.32)'; c.lineWidth = 0.011 * R; c.lineCap = 'round'; c.beginPath(); c.moveTo(p[0] - 0.02 * R, p[1] - 0.026 * R); c.lineTo(p[0], p[1]); c.lineTo(p[0] + 0.02 * R, p[1] - 0.026 * R); c.stroke(); } });
        S.disque(cx, cy, 1.1 * R, '#8B7F6C', null, 0.5); ARBRES.forEach((q, e) => { const p = au(q[0], q[1]); arbre(c, p[0], p[1], q[2] * R, q[0] * 3 + as + e); }); { const p = au(3.61, 1.19); if (!n) lueur(S, p[0], p[1], 0.29 * R, 'rgba(86,193,255,.55)', 1); passant(c, p[0], p[1], 0.098 * R, 3.61 + as + Math.PI, '#56C1FF', '#2B78AE'); }
        /* manège */
        c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 20 * k; S.disque(cx, cy, R, '#3A4F64'); c.restore(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + am; c.fillStyle = i % 2 ? '#3D556C' : '#4C6881'; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R * 0.97, -a - Math.PI / 6, -a); c.closePath(); c.fill(); } const go = c.createRadialGradient(cx - 0.3 * R, cy - 0.35 * R, 0, cx, cy, R); go.addColorStop(0, 'rgba(255,255,255,.12)'); go.addColorStop(1, 'rgba(0,0,0,.16)'); S.disque(cx, cy, 0.97 * R, go); c.strokeStyle = '#E8D9B8'; c.lineWidth = 0.035 * R; c.beginPath(); c.arc(cx, cy, R * 0.985, 0, 7); c.stroke(); for (let i = 0; i < 12; i++) { const a = (i + 0.5) * Math.PI / 6 + am; S.disque(cx + 0.985 * R * Math.cos(a), cy - 0.985 * R * Math.sin(a), 0.018 * R, i ? '#8A6A3C' : '#FF6B6B'); } S.disque(cx, cy, 0.045 * R, '#E8D9B8', '#8A6A3C', 1, 2);
        { const a = 0.75 + am, x = cx + 0.8 * R * Math.cos(a), y = cy - 0.8 * R * Math.sin(a); if (n) lueur(S, x, y, 0.29 * R, 'rgba(255,180,63,.55)', 1); passant(c, x, y, 0.098 * R, a + Math.PI, '#FFB43F', '#B9771C'); }
        /* palet */
        const f = (v) => { const x = -0.86 + 1.72 * v / T, y = 0.16, q = n ? -w * v : 0; return [cx + R * (x * Math.cos(q) - y * Math.sin(q)), cy - R * (x * Math.sin(q) + y * Math.cos(q))]; }, P = []; for (let i = 0; i <= 90; i++) P.push(f(t * i / 90)); trace(S, P, C.traj, 6); for (let i = 0; i * 0.5 <= t; i++) { const p = f(i * 0.5); S.disque(p[0], p[1], 5 * k, C.traj, '#fff', 1, 1.5); } const p = f(t); bille(S, p[0], p[1], Math.max(9 * k, 0.062 * R), C.traj);
        c.restore(); c.save(); cadre(); c.strokeStyle = col; c.lineWidth = 3.4 * k; c.stroke(); c.restore();
        /* titre, par-dessus les arbres */
        const txt = n ? 'vu depuis le manège' : 'vu depuis le sol', tt = large(S) ? 29 : 23; c.save(); c.font = tt * k + 'px "Times New Roman", serif'; const lt = c.measureText(txt).width + 34 * k; c.restore(); S.rect(cx - lt / 2, z.y + 10 * k, lt, tt * 1.5 * k, 'rgba(18,24,32,.82)', col, tt * 0.75 * k); S.texte(txt, cx, z.y + 10 * k + tt * 0.76 * k, tt, col, 'center', false);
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

/** Patineur de profil. x : aplomb des hanches ; sens : 1 s'il regarde à droite ; m : masse ; main : [avancée, hauteur] de la paume (unités de scène) ; q : flexion ; b : buste penché ; gl : glisse. */
function patineur(S, x, sol, s, o) {
  const c = S.ctx, g = Math.sqrt(o.m / 70), f = 0.7 + 0.3 * Math.cbrt(o.m / 70), U = s * f, P = o.pal;
  const joint = (a, b, l1, l2, dir) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy) || 0.01, l1 + l2 - 0.004), n = Math.hypot(dx, dy) || 0.01, h = (l1 * l1 - l2 * l2 + d * d) / (2 * d), e = Math.sqrt(Math.max(0, l1 * l1 - h * h)); return [a[0] + dx / n * h - dy / n * e * dir, a[1] + dy / n * h + dx / n * e * dir]; };
  const membre = (Q, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); Q.forEach((q, n) => (n ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.stroke(); };
  const hy = 0.93 - 0.065 * o.q, H = [-0.05 * o.q, hy], N = [H[0] + 0.52 * Math.sin(o.b), hy + 0.52 * Math.cos(o.b)], E = [N[0] - 0.03, N[1] - 0.07], M = [o.main[0] / f, o.main[1] / f], pieds = [[-0.085 - 0.1 * o.gl, 0.115 + 0.03 * o.gl], [0.155, 0.115]];
/* jambe : la chaussure d'abord, puis le tibia, qui descend au milieu de la tige ; l'ourlet du pantalon recouvre le haut du patin */
  const jambe = (a, fonce) => {
    const e = 0.92 + 0.2 * (Math.sqrt(g) - 0.87), ch = [a[0] - 0.012, a[1] + 0.1], k = joint(H, ch, 0.39, 0.355, 1), t = Math.atan2(k[0] - ch[0], k[1] - ch[1]), coul = fonce ? P.pant2 : P.pant, lb = 0.076 * (0.55 + 0.45 * g);
    c.save(); c.translate(a[0], a[1]); c.scale(e, 1); c.strokeStyle = '#DCE6EE'; c.lineWidth = 0.02; c.lineCap = 'round'; c.beginPath(); c.moveTo(-0.095, -0.105); c.lineTo(0.15, -0.105); c.quadraticCurveTo(0.185, -0.1, 0.19, -0.07); c.moveTo(-0.055, -0.05); c.lineTo(-0.055, -0.105); c.moveTo(0.09, -0.05); c.lineTo(0.09, -0.105); c.stroke();
    /* tige inclinée comme le tibia, pied à plat */
    const T = Math.tan(borne(t, -0.5, 0.5)) * 0.14, f = c.createLinearGradient(-0.09, 0, 0.15, 0); f.addColorStop(0, fonce ? '#A9B4BF' : '#D3DCE4'); f.addColorStop(0.5, fonce ? '#C9D2DB' : '#FFFFFF'); f.addColorStop(1, fonce ? '#B7C1CB' : '#E6EDF3'); c.fillStyle = f; c.beginPath(); c.moveTo(-0.082 + T, 0.14); c.lineTo(0.058 + T, 0.14); c.quadraticCurveTo(0.062 + T * 0.4, 0.045, 0.125, 0.022); c.quadraticCurveTo(0.172, 0.005, 0.162, -0.055); c.lineTo(-0.085, -0.055); c.quadraticCurveTo(-0.1, 0.02, -0.082 + T, 0.14); c.closePath(); c.fill(); c.fillStyle = fonce ? '#7E8A97' : '#9FB0BF'; c.fillRect(-0.088, -0.062, 0.252, 0.018); c.strokeStyle = fonce ? '#8E9AA6' : '#A9B9C6'; c.lineWidth = 0.011; c.beginPath(); [0.045, 0.075, 0.105].forEach((y) => { const x = 0.05 + T * y / 0.14 + (0.105 - y) * 0.35; c.moveTo(x, y); c.lineTo(x - 0.04, y + 0.006); }); c.stroke(); c.restore();
    membre([H, k], 0.185 * g, coul);
    /* du genou à l'ourlet */
    const u = [(ch[0] - k[0]), (ch[1] - k[1])], n = Math.hypot(u[0], u[1]), d = [u[0] / n, u[1] / n], o1 = [-d[1], d[0]], lh = 0.0925 * g, dT = Math.tan(borne(t, -0.5, 0.5)) * 0.1 * e, b = [ch[0] + dT, ch[1] - 0.004], no = Math.hypot(d[0], d[1] - 1.1), o2 = [-(d[1] - 1.1) / no, d[0] / no]; c.fillStyle = coul;   /* o2 : ourlet, à mi-chemin entre l'horizontale et la perpendiculaire au tibia */ c.beginPath(); c.moveTo(k[0] + o1[0] * lh, k[1] + o1[1] * lh); c.quadraticCurveTo((k[0] + b[0]) / 2 + o1[0] * (lh * 0.95), (k[1] + b[1]) / 2 + o1[1] * (lh * 0.95), b[0] + o1[0] * (lb + 0.012), b[1] + o1[1] * (lb + 0.012)); c.lineTo(b[0] - o1[0] * (lb + 0.012), b[1] - o1[1] * (lb + 0.012)); c.quadraticCurveTo((k[0] + b[0]) / 2 - o1[0] * (lh * 0.95), (k[1] + b[1]) / 2 - o1[1] * (lh * 0.95), k[0] - o1[0] * lh, k[1] - o1[1] * lh); c.closePath(); c.fill(); c.strokeStyle = fonce ? 'rgba(0,0,0,.28)' : 'rgba(0,0,0,.2)'; c.lineWidth = 0.014; c.beginPath(); c.moveTo(b[0] + o1[0] * (lb + 0.008) - d[0] * 0.03, b[1] + o1[1] * (lb + 0.008) - d[1] * 0.03); c.lineTo(b[0] - o1[0] * (lb + 0.008) - d[0] * 0.03, b[1] - o1[1] * (lb + 0.008) - d[1] * 0.03); c.stroke();
  };
  const bras = (dx, dy, fonce) => { const m = [M[0] + dx, M[1] + dy], k = joint(E, m, 0.33, 0.32, -1), n = Math.hypot(m[0] - E[0], m[1] - E[1]); membre([E, k, n > 0.64 ? [E[0] + (m[0] - E[0]) * 0.64 / n, E[1] + (m[1] - E[1]) * 0.64 / n] : m], 0.115 * Math.sqrt(g), fonce ? P.veste2 : P.veste); c.fillStyle = fonce ? '#C9D2DB' : '#F4F7FA'; c.beginPath(); c.ellipse(m[0] - (o.contact ? 0.025 : 0), m[1], 0.045, 0.07, o.contact ? 0 : 0.5, 0, 7); c.fill(); };
  const dessin = () => {
    bras(0, 0.035, true); jambe(pieds[0], true); jambe(pieds[1], false);
    /* buste */
    c.save(); c.translate(H[0], H[1]); c.rotate(-o.b); const w = 0.135 * g, v = c.createLinearGradient(-w, 0, w, 0); v.addColorStop(0, P.veste2); v.addColorStop(0.55, P.veste); v.addColorStop(1, P.veste1); c.fillStyle = v; c.beginPath(); c.moveTo(-w * 0.95, -0.1); c.bezierCurveTo(-w * 1.15, 0.15, -w * 1.25, 0.4, -w * 0.62, 0.52); c.quadraticCurveTo(0, 0.58, w * 0.62, 0.5); c.bezierCurveTo(w * 1.15, 0.38, w * (1.05 + 0.5 * Math.max(0, g - 1)), 0.12, w * 1.02, -0.1); c.quadraticCurveTo(0, -0.145, -w * 0.95, -0.1); c.fill(); c.strokeStyle = P.trait; c.lineWidth = 0.028; c.beginPath(); c.moveTo(-w * 0.98, -0.055); c.quadraticCurveTo(0, -0.1, w * 1.03, -0.055); c.stroke(); c.restore();
    /* tête : écharpe, visage, bonnet */
    const T = [N[0] + 0.035, N[1] + 0.185], r = 0.128; membre([[N[0] - 0.05, N[1] + 0.03], [N[0] + 0.085, N[1] + 0.03]], 0.085, P.trait); const pe = c.createRadialGradient(T[0] + 0.03, T[1] + 0.03, 0.02, T[0], T[1], r); pe.addColorStop(0, P.peau1); pe.addColorStop(1, P.peau); c.fillStyle = pe; c.beginPath(); c.arc(T[0], T[1], r, 0, 7); c.fill(); c.beginPath(); c.ellipse(T[0] + r * 0.98, T[1] - 0.012, 0.026, 0.02, 0, 0, 7); c.fill();
    c.fillStyle = '#26313D'; c.beginPath(); c.arc(T[0] + 0.068, T[1] + 0.012, 0.0145, 0, 7); c.fill(); c.strokeStyle = '#8A4B3A'; c.lineWidth = 0.013; c.beginPath(); c.arc(T[0] + 0.062, T[1] - 0.035, 0.036, Math.PI * 1.12, Math.PI * 1.8); c.stroke();
    c.fillStyle = P.trait; c.beginPath(); c.arc(T[0], T[1] + 0.028, r * 1.05, -0.02, Math.PI + 0.02); c.closePath(); c.fill(); c.strokeStyle = P.veste1; c.lineWidth = 0.044; c.lineCap = 'round'; c.beginPath(); c.moveTo(T[0] - r * 1.02, T[1] + 0.03); c.quadraticCurveTo(T[0], T[1] + 0.05, T[0] + r * 1.02, T[1] + 0.03); c.stroke(); c.fillStyle = P.veste1; c.beginPath(); c.arc(T[0] - 0.01, T[1] + 0.028 + r * 1.12, 0.036, 0, 7); c.fill();
    bras(0, -0.01, false);
  };
  /* reflet dans la glace, puis le patineur */
  c.save(); c.globalAlpha = 0.16; c.translate(x, sol); c.scale(o.sens * U, U * 0.42); dessin(); c.restore();
  c.save(); c.translate(x, sol); c.scale(o.sens * U, -U); dessin(); c.restore();
  return sol - (N[1] + 0.185 + 0.128 * 1.12 + 0.08) * U;   /* sommet du bonnet */
}
/* Action et réaction : deux patineurs se repoussent, paume contre paume */
function react() {
  const L = {}, TP = 1.4, F = 120, U0 = 0.8, E = 0.12, HM = 1.27;   /* F : valeur moyenne de la force pendant la poussée */
  /* la force naît au début de la poussée, culmine aux deux tiers, puis s'annule quand les mains se quittent ; f, v, x : force, vitesse et avancée réduites */
  const N = 240, forme = (u) => Math.pow(u, 1.6) * Math.pow(1 - u, 0.9), TF = [0], TV = [0], TX = [0]; { let som = 0; for (let n = 0; n < N; n++) som += forme((n + 0.5) / N) / N; for (let n = 1; n <= N; n++) { TF.push(forme(n / N) / som); TV.push(TV[n - 1] + forme((n - 0.5) / N) / som / N); TX.push(TX[n - 1] + (TV[n - 1] + TV[n]) / 2 / N); } }
  const lire = (T, u) => { const q = borne(u, 0, 1) * N, n = Math.min(N - 1, Math.floor(q)); return T[n] + (T[n + 1] - T[n]) * (q - n); }, FMAX = Math.max(...TF);
  const PA = { veste: '#3FA9EA', veste1: '#8AD5FF', veste2: '#2376B0', trait: '#1B4F7D', pant: '#34435E', pant2: '#253149', peau: '#E9B48E', peau1: '#FFD9BC' }, PB = { veste: '#F39A2B', veste1: '#FFCF7A', veste2: '#B96A12', trait: '#8A3F1C', pant: '#4A4458', pant2: '#352F42', peau: '#A9714A', peau1: '#CF9468' };
  return {
    alt: 'Deux patineurs se repoussent, paume contre paume : ils exercent l\'un sur l\'autre des forces de même norme ; le plus léger part plus vite', duree: 5.6, auto: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'À gauche', min: 40, max: 120, pas: 5, val: 80, fmt: (x) => x + ' kg' }); S.curseur(S.groupe(), { cle: 'b', label: 'À droite', min: 40, max: 120, pas: 5, val: 40, fmt: (x) => x + ' kg' }); L.fa = S.etiquette('\\vec{F}_{\\mathrm{B/A}}', C.force, 38, 'F B/A'); L.fb = S.etiquette('\\vec{F}_{\\mathrm{A/B}}', C.force, 38, 'F A/B'); L.va = S.etiquette('\\vec{v}_\\mathrm{A}', C.vit, 36, 'vA'); L.vb = S.etiquette('\\vec{v}_\\mathrm{B}', C.vit, 36, 'vB'); },
    dessiner(S, t) {
      const z = S.zone, k = S.k, c = S.ctx, sol = z.y + z.h * 0.865, cx = S.W / 2, w = borne(t - U0, 0, TP), libre = Math.max(0, t - U0 - TP), u1 = w / TP, d = (m) => [(F / m) * E * TP * (TP * lire(TX, u1) + libre), (F / m) * TP * lire(TV, u1)], da = d(S.v.a), db = d(S.v.b), pousse = t > U0 && t < U0 + TP, bout = 0.43 + Math.max(da[0] + da[1] * 0.2, db[0] + db[1] * 0.2) + 88 * k / (z.w / 5), s = Math.min(z.h / 2.52, z.w / 2 / Math.max(1.98, bout));   /* la vue recule quand les patineurs s'éloignent */
      /* décor fixe, à la même échelle que les patineurs (un poteau et une ligne par mètre) : quand la vue recule, tout rapetisse et se resserre ensemble */
      const X = (m) => cx + m * s, demi = Math.ceil(S.W / 2 / s) + 1, hbal = 0.92 * s; c.save(); for (let m = -demi - 2; m <= demi + 2; m++) { const q = Math.sin(m * 57.3 + 2) * 0.5 + 0.5, x = X(m * 1.15 + 0.5 * q), h = (1.75 + 0.95 * q) * s; c.globalAlpha = 0.4; c.fillStyle = '#4B3D34'; c.fillRect(x - 0.05 * s, sol - 0.9 * s, 0.1 * s, 0.9 * s); const f = c.createLinearGradient(x - 0.5 * s, 0, x + 0.5 * s, 0); f.addColorStop(0, '#3C6E62'); f.addColorStop(1, '#244640'); c.fillStyle = f; c.beginPath(); for (let e = 0; e < 3; e++) { const yb = sol - h * (0.3 + e * 0.23), l = (0.5 - e * 0.11) * s; c.moveTo(x - l, yb); c.lineTo(x, yb - h * 0.4); c.lineTo(x + l, yb); c.closePath(); } c.fill(); c.globalAlpha = 0.13; c.fillStyle = '#E9F4FB'; c.beginPath(); for (let e = 0; e < 3; e++) { const yb = sol - h * (0.3 + e * 0.23), l = (0.5 - e * 0.11) * s; c.moveTo(x - l * 0.36, yb - h * 0.256); c.lineTo(x, yb - h * 0.4); c.lineTo(x + l * 0.36, yb - h * 0.256); c.closePath(); } c.fill(); } c.restore();
      const gp = c.createLinearGradient(0, sol - hbal, 0, sol); gp.addColorStop(0, '#7E90A1'); gp.addColorStop(1, '#5A6B7B'); S.rect(0, sol - hbal, S.W, hbal, gp); S.rect(0, sol - 0.2 * s, S.W, 0.2 * s, '#C9A94A', null, 0, 0.55); S.rect(0, sol - hbal - 0.06 * s, S.W, 0.09 * s, '#B9C8D5', null, 3 * k); for (let m = -demi; m <= demi; m++) { S.rect(X(m) - 0.035 * s, sol - hbal, 0.07 * s, hbal, m ? '#46566A' : '#C75B55', null, 0, 0.9); S.ligne(X(m) + 0.055 * s, sol - hbal + 3 * k, X(m) + 0.055 * s, sol, '#fff', 1.6, 0.22); }
      /* glace */
      const g = c.createLinearGradient(0, sol, 0, S.H); g.addColorStop(0, 'rgba(176,222,248,.46)'); g.addColorStop(0.5, 'rgba(120,175,210,.20)'); g.addColorStop(1, 'rgba(110,160,200,.05)'); S.rect(0, sol, S.W, S.H - sol, g); for (let m = -2 * demi; m <= 2 * demi; m++) { const b = S.H - sol; S.ligne(X(m), sol, X(m) + m * b * 0.55, S.H, m ? '#EAF6FF' : '#FF8A80', m ? 2 : 4, m ? 0.2 : 0.55); } S.ligne(0, sol, S.W, sol, '#D8F0FF', 3.4, 0.85);
      const xa = cx - (0.43 + da[0]) * s, xb = cx + (0.43 + db[0]) * s; [[cx - 0.43 * s, xa], [cx + 0.43 * s, xb]].forEach((q) => { if (Math.abs(q[1] - q[0]) > 4) S.ligne(q[0], sol + 5 * k, q[1], sol + 5 * k, '#FFFFFF', 2.4, 0.5); });
      const e = lire(TX, u1) / TX[N], l = doux(part(libre, 0, 0.7)), perso = (x, sens, m, dep, pal) => { const main = [0.43 + dep, HM], repos = [0.24, 0.98]; return patineur(S, x, sol, s, { sens, m, pal, contact: l === 0, main: [main[0] + (repos[0] - main[0]) * l, main[1] + (repos[1] - main[1]) * l], q: (1 - 0.75 * e) * (1 - l) + 0.3 * l, b: (0.13 + 0.2 * e) * (1 - l) + 0.03 * l, gl: l }); };
      const da0 = (F / S.v.a) * E * TP * TP * lire(TX, u1), db0 = (F / S.v.b) * E * TP * TP * lire(TX, u1), ha = perso(xa, 1, S.v.a, da0, PA), hb = perso(xb, -1, S.v.b, db0, PB);
      const tm = large(S) ? 36 : 30; c.save(); c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 9 * k; S.texte(S.v.a + ' kg', xa, ha - 26 * k, tm, '#FFFFFF', 'center', false); S.texte(S.v.b + ' kg', xb, hb - 26 * k, tm, '#FFFFFF', 'center', false); c.restore();
      if (pousse) { const y = sol - HM * s, i = lire(TF, u1) / FMAX, A = Math.min(1.45 * s, z.w / 2 - 106 * k) * i; lueur(S, cx, y, (16 + 24 * i) * k, 'rgba(255,150,141,.7)', Math.min(1, 1.4 * i)); vecteur(S, cx - 5 * k, y, -A, 0, C.force, null, { ep: 8 }); vecteur(S, cx + 5 * k, y, A, 0, C.force, null, { ep: 8 }); if (i > 0.03) { const el = Math.max(A, (0.43 + 0.36) * s + Math.max(da0, db0) * s) + 54 * k; S.place(L.fa, cx - el, y, 'c'); S.place(L.fb, cx + el, y, 'c'); } }
      if (Math.max(da[1], db[1]) > 0.7) { vecteur(S, xa, sol + 38 * k, -da[1] * 0.2 * s, 0, C.vit, L.va, { ep: 6 }); vecteur(S, xb, sol + 38 * k, db[1] * 0.2 * s, 0, C.vit, L.vb, { ep: 6 }); }
    }
  };
}
export const SCENES = { cdm, gal, force, visco, react };
