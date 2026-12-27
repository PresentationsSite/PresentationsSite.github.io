/* Chapitre « Mouvement dans un champ de gravitation » */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, lueur, vecteur, graphe, phase, fmt, borne, sci, glisse } from './outils.js';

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

/* Deuxième loi, en deux endroits de l'orbite : pendant la même durée, loin puis près du Soleil, les deux jauges reçoivent la même aire */
function aires2() {
  const e = 0.52, L = {}, D = 11, TM = 12, lim = (S) => { const d = Math.PI * S.v.d / TM; return [Math.PI - d, Math.PI + d, 2 * Math.PI - d, 2 * Math.PI + d]; }, an = (S, t) => { const q = lim(S), a = q[0] - 0.4, b = q[3] + 0.35; return a + (b - a) * part(t, 0.3, D - 0.6); };
  return {
    alt: 'Une planète sur une orbite elliptique : loin du Soleil, le segment Soleil-planète balaie un secteur long et étroit ; près du Soleil, pendant la même durée, un secteur court et large. Les deux aires sont égales', duree: D, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 6 },
    lectureT(t) { return this.S ? 't = ' + fmt((an(this.S, t) - an(this.S, 0)) / (2 * Math.PI) * TM, 1) + ' mois' : ''; },
    construire(S) { this.S = S; S.curseur(S.groupe(), { cle: 'd', label: 'Durée Δt', min: 0.5, max: 2.5, pas: 0.1, val: 1.4, fmt: (x) => fmt(x, 1) + ' mois' }); const D4 = [['t_1', 't₁'], ['t_1+\\Delta t', 't₁+Δt'], ['t_2', 't₂'], ['t_2+\\Delta t', 't₂+Δt']]; L.p = D4.map((q, i) => S.etiquette('\\mathrm{P}(' + q[0] + ')', i < 2 ? C.pos : C.orange, 27, 'P(' + q[1] + ')')); L.c = D4.map((q, i) => S.etiquette(q[0], i < 2 ? C.pos : C.orange, 27, q[1]));   /* L.c : version courte pour les écrans étroits */ },
    dessiner(S, t) {
      const k = S.k, c = S.ctx, lg = large(S), z = pleine(S), q = Math.sqrt(1 - e * e), zw = lg ? z.w - 300 * k : z.w, zh = lg ? z.h : z.h - 190 * k, a = Math.min((zw - (lg ? 250 : 196) * k) / 2, (zh - 24 * k) / 2 / q), b = a * q, cx = z.x + (lg ? 125 * k + a + Math.max(0, zw - 250 * k - 2 * a) * 0.6 : z.w / 2), cy = z.y + zh / 2, f = e * a, m = an(S, t), l = lim(S), Q = (M) => { const E = exc(M, e); return [cx + a * Math.cos(E), cy - b * Math.sin(E)]; }, col = [C.pos, C.orange];
      const O = []; for (let i = 0; i <= 200; i++) { const E = i * Math.PI / 100; O.push([cx + a * Math.cos(E), cy - b * Math.sin(E)]); }
      /* secteurs balayés */
      [0, 1].forEach((n) => { const m0 = l[2 * n], m1 = Math.min(m, l[2 * n + 1]); if (m1 <= m0) return; c.save(); c.globalAlpha = 0.6; c.fillStyle = col[n]; c.beginPath(); c.moveTo(cx + f, cy); for (let i = 0; i <= 50; i++) { const p = Q(m0 + (m1 - m0) * i / 50); c.lineTo(p[0], p[1]); } c.closePath(); c.fill(); c.restore(); const A = []; for (let i = 0; i <= 50; i++) A.push(Q(m0 + (m1 - m0) * i / 50)); trace(S, [A[0], [cx + f, cy], A[50]], col[n], 2.4); trace(S, A, col[n], 7); });
      trace(S, O, C.traj, 3, { dash: 10, alpha: 0.8 }); const P = Q(m); S.ligne(cx + f, cy, P[0], P[1], '#fff', 2, 0.55);
      soleil(S, cx + f, cy, (lg ? 19 : 15) * k); S.disque(cx - f, cy, 4.5 * k, encre(0.7));
      l.forEach((M, i) => { const vu = m >= M - 1e-6, p = Q(M), nx = (p[0] - cx) / a / a, ny = (p[1] - cy) / b / b, nn = Math.hypot(nx, ny), et = (lg ? L.p : L.c)[i], autre = (lg ? L.c : L.p)[i]; (autre.el || autre).style.visibility = 'hidden'; (et.el || et).style.visibility = vu ? 'visible' : 'hidden'; if (!vu) return; S.disque(p[0], p[1], 6.5 * k, col[i >> 1], '#fff', 1, 1.6); const demi = (lg ? (i % 2 ? 62 : 36) : i % 2 ? 40 : 12) * k; S.place(et, p[0] + borne(nx / nn * 2.2, -1, 1) * (demi + 13 * k), p[1] + ny / nn * 24 * k, 'c'); });
      const rp = (lg ? 15 : 12) * k; terre(S, P[0], P[1], rp);
      /* jauges : même graduation pour les deux aires */
      const jw = (lg ? 92 : 80) * k, jh = lg ? Math.min(z.h - 150 * k, 330 * k) : 104 * k, ec = 34 * k, gx = lg ? z.x + z.w - 2 * jw - ec - 26 * k : z.x + z.w / 2 - jw - ec / 2, gy = lg ? z.y + (z.h - jh) / 2 + 8 * k : z.y + z.h - jh - 34 * k, fr = [0, 1].map((n) => borne((m - l[2 * n]) / (l[2 * n + 1] - l[2 * n]), 0, 1)), niv = 0.12 + 0.8 * S.v.d / 2.5 - 0.12;
      S.texte('aire balayée', gx + jw + ec / 2, gy - 24 * k, lg ? 26 : 21, encre(0.95), 'center', false); [0, 1].forEach((n) => { const x = gx + n * (jw + ec), hh = jh * niv * fr[n]; S.rect(x, gy, jw, jh, encre(0.05), null, 8 * k); if (hh > 1) S.rect(x, gy + jh - hh, jw, hh, col[n], null, Math.min(8 * k, hh / 2), 0.85); S.rect(x, gy, jw, jh, null, encre(0.7), 8 * k); S.texte(n ? 'près' : 'loin', x + jw / 2, gy + jh + 19 * k, lg ? 24 : 20, col[n], 'center', false); });
      const egal = part(m, l[3], l[3] + 0.2); if (egal > 0) { const y = gy + jh - jh * niv; S.ligne(gx - 12 * k, y, gx + 2 * jw + ec + 12 * k, y, '#fff', 3, egal, 8); c.save(); c.globalAlpha = egal; S.texte('=', gx + jw + ec / 2, y + (lg ? 26 : 20) * k, lg ? 42 : 34, '#fff', 'center', false); c.restore(); }
    }
  };
}

/* Repère de Frenet sur une orbite circulaire : il accompagne M ; uT suit le mouvement, uN pointe toujours vers le centre */
function frenet() {
  const L = {}, ph = phase();
  return {
    alt: 'Un point M décrit un cercle de centre O. Le repère de Frenet se déplace avec lui : le vecteur unitaire tangent est dirigé dans le sens du mouvement, le vecteur unitaire normal vers le centre. Le champ de gravitation est porté par le vecteur normal', duree: 3600, auto: 1, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 6 },
    construire(S) { S.bascule(S.groupe(), 'g', 'Champ de gravitation', false); L.T = S.etiquette('\\vec{u}_T', C.orange, 40, 'uT'); L.N = S.etiquette('\\vec{u}_N', C.vert, 40, 'uN'); L.G = S.etiquette('\\vec{\\mathcal{G}}', C.force, 42, 'G'); L.M = S.etiquette('\\mathrm{M}', C.pos, 34, 'M'); L.O = S.etiquette('\\mathrm{O}', '#fff', 32, 'O'); },
    dessiner(S, t) {
      const k = S.k, c = S.ctx, lg = large(S), z = pleine(S), hT = lg ? 0 : 70 * k, H = Math.min((z.h - hT) / 2, lg ? 1e9 : z.w / 2) - 6 * k; let R = H; const long = (R) => Math.min(118 * k, R * 0.46); while (Math.hypot(R, long(R) + 54 * k) > H && R > 40) R *= 0.99;   /* le bout de uT et son étiquette restent dans l'écran tout au long de l'orbite */
      const u = long(R), cx = S.W / 2 + (lg ? Math.min(90 * k, (z.w / 2 - R) * 0.4) : 0), cy = z.y + hT + (z.h - hT) / 2, an = 0.75 + ph(t, 0.42), M = [cx + R * Math.cos(an), cy - R * Math.sin(an)], N = [-Math.cos(an), Math.sin(an)], T = [-Math.sin(an), -Math.cos(an)], pt = (d, n) => [M[0] + T[0] * d + N[0] * n, M[1] + T[1] * d + N[1] * n];
      cercle(S, cx, cy, R, C.pos, 3, 9); S.ligne(cx, cy, M[0], M[1], '#fff', 2, 0.45, 7); { const p = pt(-u * 0.9, 0), q = pt(u * 1.75, 0); S.ligne(p[0], p[1], q[0], q[1], C.orange, 1.8, 0.4, 6); }
      terre(S, cx, cy, Math.min(46 * k, R * 0.18)); S.place(L.O, cx, cy, 'c');
      /* angle droit */
      const d = 17 * k, a1 = pt(d, 0), a2 = pt(d, d), a3 = pt(0, d); trace(S, [a1, a2, a3], '#fff', 2, { lueur: 0, alpha: 0.75 });
      (L.G.el || L.G).style.visibility = S.v.g ? 'visible' : 'hidden'; if (S.v.g) { const g = pt(0, u * 1.5), lg2 = pt(30 * k, u * 1.5); S.fleche(M[0], M[1], g[0], g[1], C.force, 9); S.place(L.G, lg2[0], lg2[1], 'c'); }
      const pT = pt(u, 0), pN = pt(0, u), eT = pt(u + 32 * k, 0), eN = pt(-34 * k, u * 0.86), eM = pt(-10 * k, -30 * k); S.fleche(M[0], M[1], pT[0], pT[1], C.orange, 5); S.fleche(M[0], M[1], pN[0], pN[1], C.vert, 5); S.place(L.T, eT[0], eT[1], 'c'); S.place(L.N, eN[0], eN[1], 'c'); bille(S, M[0], M[1], 13 * k, C.pos); S.place(L.M, eM[0], eM[1], 'c');
      if (lg) ['On décompose', 'sur le repère', 'de Frenet :'].forEach((x, i) => S.texte(x, z.x + 8 * k, z.y + (34 + 42 * i) * k, 33, encre(0.95), 'left', false)); else ['On décompose', 'sur le repère de Frenet :'].forEach((x, i) => S.texte(x, S.W / 2, z.y + (16 + 32 * i) * k, 26, encre(0.95), 'center', false));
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

/* Globe terrestre : la carte /textures/terre.jpg enroulée une fois pour toutes sur une sphère vue de face (Afrique et Europe), éclairée en haut à gauche ; un dessin simple la remplace tant qu'elle n'est pas chargée */
let globe = null, globeEn = false;
function chargerGlobe() {
  if (globeEn) return; globeEn = true; const im = new Image(); im.onload = () => { try {
    const w = 2048, h = 1024, n = 900, R = n / 2 - 1, src = document.createElement('canvas'); src.width = w; src.height = h; const sx = src.getContext('2d', { willReadFrequently: true }); sx.drawImage(im, 0, 0, w, h); const T = sx.getImageData(0, 0, w, h).data, m = document.createElement('canvas'); m.width = m.height = n; const x = m.getContext('2d'), I = x.createImageData(n, n), D = I.data, la = 0.38, lo = 0.2, ca = Math.cos(la), sa = Math.sin(la), Lx = -0.48, Ly = 0.5, Lz = 0.72;
    for (let v = 0, q = 0; v < n; v++) for (let u = 0; u < n; u++, q += 4) { const X = (u - n / 2 + 0.5) / R, Y = -(v - n / 2 + 0.5) / R, d = X * X + Y * Y; if (d >= 1) continue; const Z = Math.sqrt(1 - d), y2 = Y * ca + Z * sa, z2 = Z * ca - Y * sa, lat = Math.asin(borne(y2, -1, 1)), lon = lo + Math.atan2(X, z2), a = Math.floor(((lon / (2 * Math.PI) + 1.5) % 1) * w), b = Math.min(h - 1, Math.floor((0.5 - lat / Math.PI) * h)), s = (b * w + a) * 4, ec = Math.max(0, X * Lx + Y * Ly + Z * Lz), f = 0.2 + 1.12 * Math.pow(ec, 0.8), br = Math.pow(1 - Z, 3) * (0.25 + ec), sp = T[s + 2] > T[s + 1] ? 70 * Math.pow(Math.max(0, 2 * ec * Z - Lz), 14) : 0; D[q] = T[s] * f + 110 * br + sp; D[q + 1] = T[s + 1] * f + 170 * br + sp; D[q + 2] = T[s + 2] * f + 255 * br + sp; D[q + 3] = 255 * Math.min(1, (1 - Math.sqrt(d)) * R); }
    x.putImageData(I, 0, 0); globe = m; } catch (e) { /* on garde le dessin simple */ } }; im.src = '/textures/terre.jpg';
}
function terre(S, x, y, r) { chargerGlobe(); if (!globe) return terreSimple(S, x, y, r); const c = S.ctx, g = c.createRadialGradient(x, y, r * 0.97, x, y, r * 1.13); g.addColorStop(0, 'rgba(120,195,255,.75)'); g.addColorStop(0.35, 'rgba(90,170,255,.26)'); g.addColorStop(1, 'rgba(90,170,255,0)'); c.save(); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 1.13, 0, 7); c.fill(); c.imageSmoothingQuality = 'high'; c.drawImage(globe, x - r, y - r, 2 * r, 2 * r); c.restore(); }
function terreSimple(S, x, y, r) { const c = S.ctx; lueur(S, x, y, r * 1.22, 'rgba(90,170,255,.55)', 1); const g = c.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, '#8FD0FF'); g.addColorStop(0.5, '#2E7FD0'); g.addColorStop(1, '#123B78'); S.disque(x, y, r, g); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.fillStyle = 'rgba(110,190,120,.75)'; [[-0.35, -0.35, 0.42, 0.3], [0.3, -0.15, 0.3, 0.42], [-0.1, 0.45, 0.28, 0.34], [0.55, 0.5, 0.3, 0.2]].forEach((q) => { c.beginPath(); c.ellipse(x + q[0] * r, y + q[1] * r, q[2] * r, q[3] * r, q[0] * 2, 0, 7); c.fill(); }); const o = c.createLinearGradient(x - r, y - r, x + r, y + r); o.addColorStop(0.45, 'rgba(0,0,0,0)'); o.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = o; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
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
  /* Unités : rayon de lancement r0 = 1, vitesse circulaire à r0 = 1. La montagne est exagérée (0,16 rayon terrestre) pour que l'on distingue les trajectoires ; les vitesses affichées sont celles au ras du sol : 7,9 km/s pour l'orbite circulaire, 11,2 km/s pour la libération */
  const H0 = 1.16, RS = 1 / H0, VC = 7.9, V = [3, 5, 6.5, 7.9, 9.5, 11.2], mem = {}; let t0 = 0, dep = 0, tir = null, anciens = [], vu = null, chg = 0, gs = glisse(3), gx = glisse(3), gy = glisse(3), T = 0;
  /* trajectoire : points à intervalles de temps égaux ; fin : 'sol' (retombe), 'orbite' ou 'libre' */
  const calc = (v) => {
    if (mem[v]) return mem[v]; const u = v / VC, h = 0.004, saut = 5, P = [[0, 1]]; let x = 0, y = 1, vx = u, vy = 0, fin = u * u >= 2 - 0.012 ? 'libre' : 'orbite', a = 1 / Math.max(1e-6, 2 - u * u), per = fin === 'orbite' ? 2 * Math.PI * Math.pow(a, 1.5) : 0; const f = () => { const q = -1 / Math.pow(x * x + y * y, 1.5); return [q * x, q * y]; }; let A = f();
    for (let i = 1; i < 60000; i++) { vx += A[0] * h / 2; vy += A[1] * h / 2; x += vx * h; y += vy * h; A = f(); vx += A[0] * h / 2; vy += A[1] * h / 2; const r = Math.hypot(x, y); if (r <= RS) { P.push([x * RS / r, y * RS / r]); fin = 'sol'; break; } if (i % saut === 0) P.push([x, y]); if (fin === 'orbite' ? i * h > per : r > 14) break; }
    const pas = h * saut, D = (P.length - 1) * pas, vit = fin === 'sol' ? Math.min(0.62, D / 2.4) : fin === 'libre' ? 0.62 : 0.62 * Math.max(1, Math.pow(per / 6.283, 0.55)); let b = [-RS, RS, -RS, 1.13]; P.forEach((p) => { if (Math.hypot(p[0], p[1]) < 5.2) b = [Math.min(b[0], p[0]), Math.max(b[1], p[0]), Math.min(b[2], p[1]), Math.max(b[3], p[1])]; });
    return (mem[v] = { v, P, pas, D, fin, vit, b, circ: Math.abs(v - VC) < 0.06 });
  };
  const COUL = { sol: C.orange, orbite: C.vert, libre: C.violet }, en = (q, tau) => { let i = q.fin === 'orbite' ? (tau % q.D) / q.pas : Math.min(tau, q.D) / q.pas; const n = Math.min(q.P.length - 2, Math.floor(i)), f = Math.min(1, i - n), a = q.P[n], b = q.P[n + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[1] - a[1], b[0] - a[0]), n]; };
  const lancer = () => { if (tir) { anciens = anciens.filter((q) => q.v !== tir.v); anciens.push(tir); if (anciens.length > 6) anciens.shift(); } tir = null; dep = -1; };
  return {
    alt: 'Du haut d\'une montagne, on lance un javelot horizontalement de plus en plus vite : il retombe de plus en plus loin, puis se met en orbite circulaire à 7,9 km/s, en orbite elliptique au-delà, et s\'échappe à partir de 11,2 km/s', duree: 3600, auto: 1, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 6 },
    construire(S) { S.curseur(S.groupe(), { cle: 'v', label: 'Vitesse', min: 2, max: 12, pas: 0.1, val: 3, fmt: (x) => fmt(x) + ' km·s⁻¹' }); const g = S.groupe(); V.forEach((v) => S.bouton(g, fmt(v, v % 1 ? 1 : 0), () => { S.regler('v', v); vu = v; lancer(); })); S.bouton(S.groupe(), 'Effacer', () => { anciens = []; tir = null; dep = -1; }); },
    dessiner(S, t) {
      const k = S.k, c = S.ctx, lg = large(S), v = Math.round(S.v.v * 10) / 10; T = t; if (vu === null) vu = v; if (v !== vu) { vu = v; chg = t; if (tir) lancer(); tir = null; dep = t + 0.45; }   /* curseur : on prévisualise, puis on lance dès qu'il s'arrête */
      if (dep < 0) dep = t + 0.25; const q = calc(v); if (!tir && t >= dep) { tir = q; t0 = t; } const z = pleine(S), hT = lg ? 0 : 74 * k, zw = z.w - (lg ? 2 * 200 * k : 10 * k), zh = z.h - hT, b = q.b, s = gs(Math.min(zw / (b[1] - b[0] + 0.12), zh / (b[3] - b[2] + 0.1), zh / (RS * 2 + 0.36)), t), cx = S.W / 2 - gx((b[0] + b[1]) / 2, t) * s, cy = z.y + hT + zh / 2 + gy((b[2] + b[3]) / 2, t) * s, W = (p) => [cx + p[0] * s, cy - p[1] * s];
      for (let i = 0; i < 120; i++) S.disque((i * 0.618034 % 1) * S.W, (i * 0.754878 % 1) * S.H, (0.7 + (i % 3) * 0.5) * k, '#fff', null, 0.16 + (i % 4) * 0.08);
      terre(S, cx, cy, RS * s);
      /* montagne */
      const yb = cy - RS * s * 0.985, yh = cy - s + 1 * k, lm = (yb - yh) * 0.62, gm = c.createLinearGradient(cx - lm, 0, cx + lm, 0); gm.addColorStop(0, '#B9A58C'); gm.addColorStop(0.5, '#8C765E'); gm.addColorStop(0.52, '#6B5846'); gm.addColorStop(1, '#4A3C30'); c.fillStyle = gm; c.beginPath(); c.moveTo(cx - lm, yb + 0.02 * s); c.lineTo(cx - lm * 0.5, yh + (yb - yh) * 0.42); c.lineTo(cx - lm * 0.16, yh); c.lineTo(cx + lm * 0.16, yh); c.lineTo(cx + lm * 0.42, yh + (yb - yh) * 0.34); c.lineTo(cx + lm, yb + 0.02 * s); c.closePath(); c.fill(); c.fillStyle = '#F2F7FB'; c.beginPath(); c.moveTo(cx - lm * 0.16, yh); c.lineTo(cx + lm * 0.16, yh); c.lineTo(cx + lm * 0.33, yh + (yb - yh) * 0.25); c.lineTo(cx + lm * 0.1, yh + (yb - yh) * 0.17); c.lineTo(cx - lm * 0.05, yh + (yb - yh) * 0.29); c.lineTo(cx - lm * 0.36, yh + (yb - yh) * 0.27); c.closePath(); c.fill();
      /* essais précédents */
      const nom = (e, al) => { if (e.fin !== 'sol') return; const p = e.P[e.P.length - 1], n = Math.hypot(p[0], p[1]), r = RS - 25 * k / s, w = W([p[0] / n * r, p[1] / n * r]); c.save(); c.globalAlpha = al; c.shadowColor = '#000'; c.shadowBlur = 7 * k; S.texte(fmt(e.v, e.v % 1 ? 1 : 0), w[0], w[1], lg ? 25 : 21, '#fff', 'center', false); c.restore(); };
      anciens.forEach((e) => { if (tir && e.v === tir.v) return; trace(S, e.P.map(W), COUL[e.fin], 3, { alpha: 0.42 }); nom(e, 0.75); });
      /* essai en cours */
      const col = COUL[q.fin]; if (!tir) trace(S, q.P.map(W), col, 2.6, { dash: 8, alpha: 0.55 }); let p = [0, 1, 0, 0], fini = false;
      if (tir) { const tau = (t - t0) * q.vit; fini = tau >= q.D; p = en(q, tau); const L = (fini ? q.P : q.P.slice(0, p[3] + 1).concat([p])).map(W); trace(S, L, col, 5.5); if (q.fin === 'sol' && fini) { const w = W(q.P[q.P.length - 1]), u = part(t, t0 + q.D / q.vit, t0 + q.D / q.vit + 0.7); if (u < 1) lueur(S, w[0], w[1], (16 + 46 * u) * k, 'rgba(255,225,170,.95)', 1 - u); nom(q, 1); } }
      /* javelot : hampe, pointe d'acier */
      if (!(q.fin === 'libre' && fini)) { const w = W(p), an = -p[2], l = (lg ? 30 : 24) * k; c.save(); c.translate(w[0], w[1]); c.rotate(an); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 5 * k; c.lineCap = 'round'; c.strokeStyle = '#F3C969'; c.lineWidth = 5 * k; c.beginPath(); c.moveTo(-l, 0); c.lineTo(l * 0.55, 0); c.stroke(); c.strokeStyle = '#C0392B'; c.beginPath(); c.moveTo(-l * 0.25, 0); c.lineTo(l * 0.05, 0); c.stroke(); c.fillStyle = '#F4F8FB'; c.beginPath(); c.moveTo(l * 1.05, 0); c.lineTo(l * 0.5, -5.5 * k); c.lineTo(l * 0.5, 5.5 * k); c.closePath(); c.fill(); c.restore(); }
      /* bilan */
      const B = { sol: ['il retombe'], orbite: q.circ ? ['orbite', 'circulaire'] : v < VC ? ['orbite basse', 'elliptique'] : ['orbite', 'elliptique'], libre: ['il s\'échappe', 'pour toujours'] }[q.fin]; if (lg) { S.texte(fmt(v, 1) + ' km·s⁻¹', z.x + 10 * k, z.y + 34 * k, 42, '#fff', 'left', false); B.forEach((x, i) => S.texte(x, z.x + 10 * k, z.y + (84 + 38 * i) * k, 33, col, 'left', false)); } else { S.texte(fmt(v, 1) + ' km·s⁻¹', S.W / 2, z.y + 16 * k, 32, '#fff', 'center', false); S.texte(B.join(' '), S.W / 2, z.y + 50 * k, 27, col, 'center', false); }
    }
  };
}
export const SCENES = { orbite, ellipse, aires, aires2, frenet, kepler3, circ, canon };
