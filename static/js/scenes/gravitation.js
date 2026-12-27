/* Chapitre « Mouvement dans un champ de gravitation » */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, lueur, vecteur, graphe, phase, fmt, borne, sci } from './outils.js';

/** Anomalie excentrique (équation de Kepler). */
function exc(M, e) { let E = M; for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; }
const ASTRES = [['Terre', 0.017], ['Mars', 0.093], ['Mercure', 0.206], ['Pluton', 0.249], ['Halley', 0.967]];
function soleil(S, x, y, r) { lueur(S, x, y, r * 3.4, 'rgba(255,190,60,.55)', 1); bille(S, x, y, r, '#FFC93C'); }
function boutonsAstres(S) { const g = S.groupe(); ASTRES.forEach((a) => S.bouton(g, a[0], () => S.regler('e', a[1]))); }

/* Loi des orbites : la planète décrit une ellipse, le Soleil occupe l'un des deux foyers, l'autre est vide */
function orbite() {
  const e = 0.52, L = {}, ph = phase(), alea = (n) => { const x = Math.sin(n * 78.233 + 4.7) * 43758.5453; return x - Math.floor(x); };
  return {
    alt: 'Une planète parcourt une ellipse autour du Soleil, qui occupe l\'un des deux foyers ; l\'autre foyer est vide. La planète va plus vite quand elle est près du Soleil', vivant: 1, haut: 14, monde: { w: 10, h: 6 },
    construire(S) { L.P = S.etiquette('\\mathrm{P}(t)', C.pos, 34, 'P(t)'); },
    dessiner(S, t) {
      const k = S.k, c = S.ctx, lg = large(S), z = pleine(S, 26), q = Math.sqrt(1 - e * e), a = Math.min(z.w * 0.47, z.h * 0.47 / q), b = a * q, cx = S.W / 2, cy = z.y + z.h / 2, f = e * a, T = 2 * Math.PI, m = ph(t, 0.78), Q = (M) => { const E = exc(M, e); return [cx + a * Math.cos(E), cy - b * Math.sin(E)]; };
      for (let i = 0; i < 130; i++) S.disque(alea(i) * S.W, alea(i + 200) * S.H, (0.7 + 1.3 * alea(i + 400)) * k, '#fff', null, 0.12 + 0.3 * alea(i + 600) * (0.7 + 0.3 * Math.sin(t * (0.6 + alea(i + 800)) + i)));
      /* orbite en tirets, puis sillage lumineux derrière la planète */
      const O = []; for (let i = 0; i <= 200; i++) { const E = i * T / 200; O.push([cx + a * Math.cos(E), cy - b * Math.sin(E)]); } trace(S, O, C.traj, 3.4, { dash: 10, alpha: 0.75 });
      const lon = Math.min(m, 1.5), n = 40; c.save(); c.lineCap = 'round'; c.strokeStyle = C.traj; for (let i = 0; i < n; i++) { const p0 = Q(m - lon * (1 - i / n)), p1 = Q(m - lon * (1 - (i + 1) / n)); c.globalAlpha = 0.9 * Math.pow((i + 1) / n, 1.6); c.lineWidth = (2 + 5 * i / n) * k; c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke(); } c.restore();
      /* sens du mouvement */
      const E1 = 1.75, xs = cx + a * Math.cos(E1), ys = cy - b * Math.sin(E1), dx = -a * Math.sin(E1), dy = -b * Math.cos(E1), dn = Math.hypot(dx, dy); S.fleche(xs - dx / dn * 26 * k, ys - dy / dn * 26 * k, xs + dx / dn * 8 * k, ys + dy / dn * 8 * k, C.traj, 4);
      /* foyers */
      const r = (lg ? 30 : 24) * k, X = cx + f, tx = lg ? 27 : 20; lueur(S, X, cy, r * (4.4 + 0.25 * Math.sin(t * 1.3)), 'rgba(255,180,50,.34)', 1); soleil(S, X, cy, r); S.texte('Soleil', X, cy + r + 24 * k, tx, '#FFC93C', 'center', false); S.texte('à un foyer', X, cy + r + (lg ? 54 : 46) * k, tx * 0.8, encre(0.85), 'center', false);
      c.save(); c.setLineDash([5 * k, 4 * k]); c.strokeStyle = encre(0.8); c.lineWidth = 2 * k; c.beginPath(); c.arc(cx - f, cy, 10 * k, 0, 7); c.stroke(); c.restore(); S.disque(cx - f, cy, 3 * k, encre(0.9)); S.texte('l\'autre foyer', cx - f, cy + r + 24 * k, tx, encre(0.95), 'center', false); S.texte('est vide', cx - f, cy + r + (lg ? 54 : 46) * k, tx * 0.8, encre(0.85), 'center', false);
      /* planète : le côté tourné vers le Soleil est éclairé */
      const M = Q(m), rp = (lg ? 19 : 15) * k, d = Math.hypot(X - M[0], cy - M[1]), ux = (X - M[0]) / d, uy = (cy - M[1]) / d; lueur(S, M[0], M[1], rp * 2, 'rgba(86,193,255,.4)', 1); terre(S, M[0], M[1], rp); const g = c.createLinearGradient(M[0] + ux * rp * 0.5, M[1] + uy * rp * 0.5, M[0] - ux * rp, M[1] - uy * rp); g.addColorStop(0, 'rgba(4,10,24,0)'); g.addColorStop(0.55, 'rgba(4,10,24,.72)'); g.addColorStop(1, 'rgba(4,10,24,.88)'); S.disque(M[0], M[1], rp * 1.01, g);
      const ex = (M[0] - cx) / a, ey = (M[1] - cy) / b, en = Math.hypot(ex, ey) || 1; S.place(L.P, M[0] - ex / en * 58 * k, M[1] - ey / en * 44 * k, 'c');
    }
  };
}

/* Première loi : le Soleil est à un foyer ; la somme MF + MF' ne change pas */
function ellipse() {
  const L = {}, ph = phase();
  return {
    alt: 'Une planète décrit une ellipse dont le Soleil occupe un foyer ; la somme de ses distances aux deux foyers reste constante', duree: 3600, auto: 1, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 6 },
    construire(S) { S.curseur(S.groupe(), { cle: 'e', label: 'Excentricité', min: 0, max: 0.967, pas: 0.001, val: 0.5, fmt: (x) => fmt(x, 3) }); boutonsAstres(S); S.bascule(S.groupe(), 'f', 'MF + MF′', true); L.F = S.etiquette("\\mathrm{F}'", encre(0.9), 30, 'F′'); L.G = S.etiquette('\\mathrm{F}', C.orange, 30, 'F'); L.a = S.etiquette('2a', C.violet, 32, '2a'); L.M = S.etiquette('\\mathrm{M}', C.pos, 32, 'M'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, e = S.v.e, barre = S.v.f ? 46 * k : 0, a = Math.min(z.w * 0.47, (z.h - barre) * 0.62, (z.h - barre) * 0.435 / Math.max(0.3, Math.sqrt(1 - e * e))), b = a * Math.sqrt(1 - e * e), cx = S.W / 2, cy = z.y + (z.h - barre) / 2, E = exc(ph(t, 1.05), e), f = e * a, M = [cx + a * Math.cos(E), cy - b * Math.sin(E)], P = []; for (let i = 0; i < 180; i++) P.push([cx + a * Math.cos(i * Math.PI / 90), cy - b * Math.sin(i * Math.PI / 90)]);
      S.ligne(cx - a, cy, cx + a, cy, C.violet, 2, 0.6, 8); S.place(L.a, cx - a * 0.72, cy + 22 * k, 'c'); trace(S, P, C.traj, 5, { ferme: 1 });
      if (S.v.f) { const d1 = Math.hypot(M[0] - cx - f, M[1] - cy), d2 = Math.hypot(M[0] - cx + f, M[1] - cy), x0 = cx - a, y = z.y + z.h - 16 * k; S.ligne(cx + f, cy, M[0], M[1], C.orange, 4); S.ligne(cx - f, cy, M[0], M[1], C.cyan, 4); S.rect(x0, y - 9 * k, d1, 18 * k, C.orange, null, 5 * k); S.rect(x0 + d1, y - 9 * k, d2, 18 * k, C.cyan, null, 5 * k); S.texte('MF', x0 + d1 / 2, y, 16, '#10151a', 'center'); S.texte('MF′', x0 + d1 + d2 / 2, y, 16, '#10151a', 'center'); }
      soleil(S, cx + f, cy, 17 * k); S.disque(cx - f, cy, 5.5 * k, C.cyan, '#fff', 1, 1.6); if (e > 0.06) S.place(L.F, cx - f, cy + 28 * k, 'c'); S.place(L.G, cx + f, cy + 40 * k, 'c'); bille(S, M[0], M[1], 12 * k, C.pos); const nx = Math.cos(E) / a, ny = Math.sin(E) / Math.max(b, 0.12 * a), nn = Math.hypot(nx, ny); S.place(L.M, M[0] + 31 * k * nx / nn, M[1] - 28 * k * ny / nn, 'c');   /* étiquette perpendiculaire à l'orbite, vers l'extérieur : elle tourne sans à-coup */
    }
  };
}

/* Deuxième loi : aires égales en des durées égales */
function aires() {
  const L = {}, ph = phase(), N = 12; let sortie;
  return {
    alt: 'Le segment Soleil-planète balaie des aires égales pendant des durées égales : la planète va plus vite près du Soleil', duree: 3600, auto: 1, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 6 },
    construire(S) { S.curseur(S.groupe(), { cle: 'e', label: 'Excentricité', min: 0, max: 0.85, pas: 0.01, val: 0.55, fmt: (x) => fmt(x, 2) }); L.v = S.etiquette('\\vec{v}', C.vit, 40, 'v'); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, c = S.ctx, e = S.v.e, a = Math.min(z.w * 0.46, z.h * 0.47 / Math.sqrt(1 - e * e) * 0.98, z.h * 0.66), b = a * Math.sqrt(1 - e * e), cx = S.W / 2, cy = z.y + z.h / 2, f = e * a, Q = (M) => { const E = exc(M, e); return [cx + a * Math.cos(E), cy - b * Math.sin(E)]; }, m = ph(t, 0.95) % (2 * Math.PI), i0 = Math.floor(m / (2 * Math.PI / N));
      const sect = (m0, m1, col, al) => { c.save(); c.globalAlpha = al; c.fillStyle = col; c.beginPath(); c.moveTo(cx + f, cy); for (let i = 0; i <= 30; i++) { const p = Q(m0 + (m1 - m0) * i / 30); c.lineTo(p[0], p[1]); } c.closePath(); c.fill(); c.restore(); }, q = 2 * Math.PI / N; for (let i = 0; i < N; i++) if (i !== i0) sect(i * q, (i + 1) * q, i % 2 ? C.pos : C.violet, 0.2); sect(i0 * q, m, C.orange, 0.75);
      const P = []; for (let i = 0; i < 180; i++) P.push([cx + a * Math.cos(i * Math.PI / 90), cy - b * Math.sin(i * Math.PI / 90)]); trace(S, P, C.traj, 5, { ferme: 1 }); const M = Q(m), M2 = Q(m + 0.01), v = [(M2[0] - M[0]) / 0.01, (M[1] - M2[1]) / 0.01]; S.ligne(cx + f, cy, M[0], M[1], C.orange, 3); soleil(S, cx + f, cy, 18 * k); vecteur(S, M[0], M[1], v[0] * 0.34, v[1] * 0.34, C.vit, L.v, { ep: 6 }); bille(S, M[0], M[1], 12 * k, C.pos);
    }
  };
}

/* Troisième loi : T² proportionnel à a³ ; sans=masse : sans la masse de l'astre central */
function kepler3(o) {
  const G = 6.674e-11, A = { sol: { n: 'le Soleil', c: '#FFC93C', L: [['Mercure', 57.9e9, 88], ['Vénus', 108.2e9, 224.7], ['Terre', 149.6e9, 365.25], ['Mars', 227.9e9, 687], ['Jupiter', 778.5e9, 4333], ['Saturne', 1432e9, 10759]] }, jup: { n: 'Jupiter', c: '#E8B27A', L: [['Io', 421.7e6, 1.769], ['Europe', 671e6, 3.551], ['Ganymède', 1070e6, 7.155], ['Callisto', 1883e6, 16.69]] } }; let sortie; const col = ['#B9A2FF', '#FFB43F', '#56C1FF', '#FF6B6B', '#FFD9A0', '#7FE36A'];
  return {
    alt: 'Des planètes tournent autour d\'un astre ; dans le graphe de T² en fonction de a³, tous les points sont alignés avec l\'origine', duree: 3600, auto: 1, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 6 },
    construire(S) { S.choix(S.groupe('Autour de'), 'a', [{ cle: 'sol', html: 'Soleil' }, { cle: 'jup', html: 'Jupiter' }], 'sol'); sortie = S.sortie(S.groupe()); sortie.style.minWidth = '24ch'; },
    dessiner(S, t) {
      const d = A[S.v.a], [P, Q] = deux(S, 0.46), k = S.k, n = d.L.length, R = Math.min(P.w, P.h) * 0.48, cx = P.x + P.w / 2, cy = P.y + P.h / 2, am = d.L[n - 1][1], T1 = d.L[Math.min(2, n - 1)][2], ra = (a) => R * Math.pow(a / am, 0.55);
      d.L.forEach((q, i) => { const r = ra(q[1]), th = 2 * Math.PI * t / 5 * T1 / q[2] + i * 1.3; cercle(S, cx, cy, r, col[i], 1.6, { alpha: 0.45 }); bille(S, cx + r * Math.cos(th), cy - r * Math.sin(th), (i > 3 ? 11 : 8) * k, col[i]); }); if (S.v.a === 'sol') soleil(S, cx, cy, 13 * k); else bille(S, cx, cy, 17 * k, d.c);
      const J = 86400, x = d.L.map((q) => Math.pow(q[1], 3)), y = d.L.map((q) => Math.pow(q[2] * J, 2)), kk = y[n - 1] / x[n - 1], lx = (v) => Math.log10(v), g = graphe(S, Q, { xm: Math.floor(lx(x[0])), xM: Math.ceil(lx(x[n - 1])), ym: Math.floor(lx(y[0])), yM: Math.ceil(lx(y[n - 1])), px: 1, py: 1, fx: (v) => (v % 2 ? '' : '10' + sup(v)), fy: (v) => (v % 2 ? '' : '10' + sup(v)), nx: 'a³ (m³)', ny: 'T² (s²)', ml: 62 });
      g.courbe((u) => u + lx(kk), ENCRE, 3, Math.max(Math.floor(lx(x[0])), Math.floor(lx(y[0])) - lx(kk)), Math.min(Math.ceil(lx(x[n - 1])), Math.ceil(lx(y[n - 1])) - lx(kk)), { alpha: 0.6, lueur: 0 }); d.L.forEach((q, i) => { g.point(lx(x[i]), lx(y[i]), col[i], 8); S.texte(q[0], g.X(lx(x[i])) - 14 * k, g.Y(lx(y[i])) - 8 * k, 19, col[i], 'right', false); });
      sortie.innerHTML = 'T²/a³ = ' + sci(kk, 2) + ' s²·m⁻³' + (o.sans === 'masse' ? '' : ' &nbsp;→&nbsp; <b>M = ' + sci(4 * Math.PI * Math.PI / G / kk, 2) + ' kg</b>');
    }
  };
}
const sup = (e) => String(e).replace(/[-0-9]/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || '⁻');

function terre(S, x, y, r) { const c = S.ctx; lueur(S, x, y, r * 1.22, 'rgba(90,170,255,.55)', 1); const g = c.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, '#8FD0FF'); g.addColorStop(0.5, '#2E7FD0'); g.addColorStop(1, '#123B78'); S.disque(x, y, r, g); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.fillStyle = 'rgba(110,190,120,.75)'; [[-0.35, -0.35, 0.42, 0.3], [0.3, -0.15, 0.3, 0.42], [-0.1, 0.45, 0.28, 0.34], [0.55, 0.5, 0.3, 0.2]].forEach((q) => { c.beginPath(); c.ellipse(x + q[0] * r, y + q[1] * r, q[2] * r, q[3] * r, q[0] * 2, 0, 7); c.fill(); }); const o = c.createLinearGradient(x - r, y - r, x + r, y + r); o.addColorStop(0.45, 'rgba(0,0,0,0)'); o.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = o; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
const RT = 6371, GM = 398600;

/* Satellite : plus il est haut, plus il est lent */
function circ() {
  const L = {}, ph = phase(); let sortie; const B = [['ISS', 420], ['GPS', 20200], ['géostationnaire', 35786]];
  return {
    alt: 'Un satellite en orbite circulaire : sa vitesse diminue et sa période augmente quand son altitude augmente', duree: 3600, auto: 1, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 6 },
    construire(S) { S.curseur(S.groupe(), { cle: 'h', label: 'Altitude', min: 400, max: 40000, pas: 100, val: 420, fmt: (x) => x.toLocaleString('fr-FR') + ' km' }); const g = S.groupe(); B.forEach((b) => S.bouton(g, b[0], () => S.regler('h', b[1]))); sortie = S.sortie(S.groupe()); sortie.style.minWidth = '26ch'; L.v = S.etiquette('\\vec{v}', C.vit, 40, 'v'); L.a = S.etiquette('\\vec{a}', C.acc, 40, 'a'); },
    dessiner(S, t) {
      const z = pleine(S, 60), k = S.k, r = RT + S.v.h, s = Math.min(z.w, z.h) / 2 / 46500 * 1.02, cx = S.W / 2, cy = z.y + z.h / 2, v = Math.sqrt(GM / r), T = 2 * Math.PI * r / v, th = ph(t, 2 * Math.PI / (T / 5600)) * 0.5; for (let i = 0; i < 70; i++) S.disque((i * 0.618034 % 1) * S.W, (i * 0.754878 % 1) * S.H * 0.86, (0.8 + (i % 3) * 0.5) * k, '#fff', null, 0.18 + (i % 4) * 0.08);
      terre(S, cx, cy, RT * s); B.slice(1).forEach((b) => { const q = (RT + b[1]) * s; cercle(S, cx, cy, q, ENCRE, 1.4, { alpha: 0.3, dash: 7 }); S.texte(b[0], cx + q * 0.72, cy - q * 0.72, 17, encre(0.6), 'left', false); }); cercle(S, cx, cy, r * s, C.traj, 4, { lueur: 8 });
      const M = [cx + r * s * Math.cos(th), cy - r * s * Math.sin(th)], q = Math.min(z.w, z.h) * 0.036; vecteur(S, M[0], M[1], -Math.sin(th) * v * q, Math.cos(th) * v * q, C.vit, L.v, { ep: 6 }); if (r * s > RT * s * 1.4) vecteur(S, M[0], M[1], -Math.cos(th) * 0.42 * (r - RT) * s, -Math.sin(th) * 0.42 * (r - RT) * s, C.acc, L.a, { ep: 5, cote: 1, a: 0.6 }); S.disque(M[0], M[1], 8 * k, '#fff', C.traj, 1, 3);
      sortie.innerHTML = '<b>v = ' + fmt(v, 2) + ' km·s⁻¹</b> &nbsp; T = ' + (T < 7200 ? Math.round(T / 60) + ' min' : fmt(T / 3600, 1) + ' h');
    }
  };
}

/* Lancer de plus en plus fort : chute, orbite, évasion */
function canon() {
  const V = [['5', 5], ['7,9', 7.9], ['9,5', 9.5], ['11,2', 11.2]]; let memo = '', P = [], R = 1;
  const calc = (v0) => { if (memo === v0) return; memo = v0; P = []; let x = 0, y = RT * 1.03, vx = v0, vy = 0, dt = 6; for (let i = 0; i < 26000; i++) { const r = Math.hypot(x, y); if (r < RT && i > 5) { R = 1; P.fin = 1; break; } P.fin = 0; const a = -GM / (r * r * r); vx += a * x * dt; vy += a * y * dt; x += vx * dt; y += vy * dt; if (i % 6 === 0) P.push([x, y]); if (r > RT * 9 || (i > 300 && Math.abs(x) < 200 && y > 0 && vx > 0 && i * dt > 4000)) break; } };
  return {
    alt: 'Un javelot lancé horizontalement de plus en plus vite : il retombe, se met en orbite, puis s\'échappe', duree: 7, auto: 1, haut: 14, monde: { w: 10, h: 6 }, lectureT: () => '',
    construire(S) { S.curseur(S.groupe(), { cle: 'v', label: 'Vitesse de lancement', min: 3, max: 12, pas: 0.1, val: 5, fmt: (x) => fmt(x) + ' km·s⁻¹' }); const g = S.groupe(); V.forEach((b) => S.bouton(g, b[0], () => { S.regler('v', b[1]); S.relancer(); })); },
    dessiner(S, t) {
      calc(S.v.v); const z = S.zone, k = S.k; let m = 1.35 * RT; P.forEach((p) => { m = Math.max(m, Math.min(5.2 * RT, Math.hypot(p[0], p[1]))); }); const s = Math.min(z.w, z.h) / 2 / m * 0.97, bas = P.reduce((q, p) => Math.min(q, p[1]), 0), cy = z.y + z.h / 2 + (m > 1.6 * RT && z.h <= z.w ? -(z.h * 0.5 - RT * s * 1.25) * 0.8 : 0), cx = S.W / 2;
      for (let i = 0; i < 80; i++) S.disque((i * 0.618034 % 1) * S.W, (i * 0.754878 % 1) * S.H * 0.88, (0.8 + (i % 3) * 0.5) * k, '#fff', null, 0.2 + (i % 4) * 0.08); terre(S, cx, cy, RT * s); const n = Math.max(1, Math.floor(part(t, 0, 6.6) * (P.length - 1))), W = (p) => [cx + p[0] * s, cy - p[1] * s]; trace(S, P.slice(0, n + 1).map(W), C.traj, 5);
      const p = W(P[n] || P[P.length - 1]), q = W(P[Math.max(0, n - 1)]), an = Math.atan2(p[1] - q[1], p[0] - q[0]); trace(S, [[p[0] - 13 * k * Math.cos(an), p[1] - 13 * k * Math.sin(an)], [p[0] + 13 * k * Math.cos(an), p[1] + 13 * k * Math.sin(an)]], C.vit, 6);
    }
  };
}
export const SCENES = { orbite, ellipse, aires, kepler3, circ, canon };
