/* Chapitre « Transformations nucléaires » */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, lueur, graphe, phase, glisse, image, rvb, fmt, borne, sci } from './outils.js';

const SY = 'n H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am'.split(' ');
const STABLES = '1,2|3,4|6,7|9|10,11|12,13|14,15|16,17,18|19|20,21,22|23|24,25,26|27|28,29,30|31|32,33,34,36|35,37|36,38,40|39,41|40,42,43,44,46,48|45|46,47,48,49,50|51|50,52,53,54|55|54,56,57,58|59|58,60,61,62,64|63,65|64,66,67,68,70|69,71|70,72,73,74|75|74,76,77,78,80|79,81|78,80,82,83,84,86|85|84,86,87,88|89|90,91,92,94|93|92,94,95,96,97,98||96,98,99,100,101,102,104|103|102,104,105,106,108,110|107,109|106,108,110,111,112,114|113|112,114,115,116,117,118,119,120,122,124|121,123|120,122,123,124,125,126|127|124,126,128,129,130,131,132,134,136|133|130,132,134,135,136,137,138|139|136,138,140,142|141|142,143,145,146,148||144,149,150,152,154|151,153|154,155,156,157,158,160|159|156,158,160,161,162,163,164|165|162,164,166,167,168,170|169|168,170,171,172,173,174,176|175|176,177,178,179,180|181|180,182,183,184,186|185|184,187,188,189,190,192|191,193|192,194,195,196,198|197|196,198,199,200,201,202,204|203,205|204,206,207,208|209'.split('|').map((s) => (s ? s.split(',').map(Number) : []));
const ex = (a) => String(a).replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
/* Noyaux lourds : mode de désintégration principal connu. Z : [β⁻ à partir de ce A, autres A en β⁻, A en β⁺ ou capture électronique] ; le reste est α */
const LOURDS = { 84: [219, [], []], 85: [220, [], []], 86: [223, [221], []], 87: [222, [], []], 88: [227, [225], []], 89: [226, [], [224]], 90: [233, [231], []], 91: [232, [], [228, 229, 230]], 92: [239, [237], [229, 231]], 93: [238, [], [234, 235, 236]], 94: [245, [241, 243], [237]], 95: [246, [242, 244], [238, 239, 240]] };
const type = (Z, N) => { const A = Z + N; if (STABLES[Z - 1] && STABLES[Z - 1].includes(A)) return 's'; if (Z === 83 && A === 211) return 'a'; if (Z > 83) { const q = LOURDS[Z] || [999, [], []]; return A >= q[0] || q[1].includes(A) ? '-' : q[2].includes(A) || A - 2.51 * Z - 5 < -8 ? '+' : 'a'; } return Z < A / (1.98 + 0.0155 * Math.pow(A, 2 / 3)) ? '-' : '+'; };
const COU = { s: '#FFFFFF', '-': '#56C1FF', '+': '#FF7AB8', a: '#FFD84A' }, NOM = { '-': 'β⁻', '+': 'β⁺', a: 'α' };
/* Carte des noyaux : chaque désintégration est un pas vers les noyaux stables */
function nz() {
  const D = { c14: ['Carbone 14', 6, 8, '-'], f18: ['Fluor 18', 9, 9, '+'], co60: ['Cobalt 60', 27, 33, '-'], i131: ['Iode 131', 53, 78, '-'], ra226: ['Radium 226', 88, 138, 'aaa--a--a'], u238: ['Uranium 238', 92, 146, 'a--aaaaa--a--a'] }; const mem = {}, Tz = 1.6, L = {};
  return {
    alt: 'Carte des noyaux : une désintégration bêta moins transforme un neutron en proton, une désintégration alpha retire deux protons et deux neutrons, jusqu\'à un noyau stable', get duree() { return 1.4 + this.pas() * 1.15 + 0.6; }, pas() { return (D[this.S ? this.S.v.n : 'c14'] || D.c14)[3].length; }, auto: 1, haut: 10, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { this.S = S; S.v.n = 'c14'; S.choix(S.groupe(), 'n', Object.keys(D).map((n) => ({ cle: n, html: D[n][0] })), 'c14'); },
    dessiner(S, t) {
      const z = pleine(S, 20), k = S.k, d = D[S.v.n], c = S.ctx, ch = [[d[1], d[2]]]; for (const p of d[3]) { const q = ch[ch.length - 1]; ch.push(p === 'a' ? [q[0] - 2, q[1] - 2] : p === '-' ? [q[0] + 1, q[1] - 1] : [q[0] - 1, q[1] + 1]); } const zs = ch.map((q) => q[0]), ns = ch.map((q) => q[1]), mZ = (Math.min(...zs) + Math.max(...zs)) / 2, mN = (Math.min(...ns) + Math.max(...ns)) / 2, eN = Math.max(...ns) - Math.min(...ns) + 5, eZ = Math.max(...zs) - Math.min(...zs) + 5, x0 = z.x + 52 * k, w = z.w - 60 * k, h = z.h - 40 * k, u = doux(part(t, 0.3, 1.4)), s0 = Math.min(w / 100, h / 152), s1 = Math.min(w / eZ, h / eN, 92 * k), s = s0 * Math.pow(s1 / s0, u), cZ = 48 + (mZ - 48) * (1 - (s1 / s - 1) / (s1 / s0 - 1)), cN = 74 + (mN - 74) * (1 - (s1 / s - 1) / (s1 / s0 - 1)), X = (Z) => x0 + w / 2 + (Z - cZ) * s, Y = (N) => z.y + h / 2 - (N - cN) * s;
      c.save(); c.beginPath(); c.rect(x0, z.y, w, h); c.clip(); for (let Z = 1; Z <= 95; Z++) { if (X(Z) < x0 - s || X(Z) > x0 + w + s) continue; const Ac = Z / 0.45, larg = 3 + Z * 0.13; void Ac; const st = STABLES[Z - 1] && STABLES[Z - 1].length ? STABLES[Z - 1].reduce((a, b) => a + b) / STABLES[Z - 1].length - Z : Z > 83 ? 1.58 * Z + 1 - 0 : 1.36 * Z; for (let N = Math.max(0, Math.round(st - larg)); N <= st + larg; N++) { const y = Y(N); if (y < z.y - s || y > z.y + h + s) continue; const ty = type(Z, N); c.globalAlpha = ty === 's' ? 0.95 : 0.42; c.fillStyle = COU[ty]; c.fillRect(X(Z) - s * 0.46, y - s * 0.46, s * 0.92, s * 0.92); if (s > 34 * k) { c.globalAlpha = 1; const co = ty === 's' ? '#10151a' : '#fff', T0 = Math.min(28, s / k * 0.34); S.texte(String(Z + N), X(Z) - s * 0.02, y - s * 0.09, T0 * 0.6, co, 'right', false); S.texte(SY[Z], X(Z) + s * 0.01, y, T0, co, 'left', false); } } } c.restore();
      const v = (t - 1.6) / 1.15, i = Math.min(ch.length - 1, Math.max(0, Math.floor(v))), f = doux(borne((v - i) * 1.6, 0, 1)), a = ch[i], b = ch[Math.min(i + 1, ch.length - 1)], p = [X(a[0] + (b[0] - a[0]) * f), Y(a[1] + (b[1] - a[1]) * f)]; for (let j = 0; j < i; j++) S.fleche(X(ch[j][0]), Y(ch[j][1]), X(ch[j + 1][0]), Y(ch[j + 1][1]), C.orange, 4); if (f > 0 && i < ch.length - 1) S.fleche(X(a[0]), Y(a[1]), p[0], p[1], C.orange, 4); lueur(S, p[0], p[1], s * 0.9 + 12 * k, 'rgba(255,180,63,.55)', 1); S.disque(p[0], p[1], Math.max(9 * k, s * 0.36), null, C.orange, 1, 4.5);
      if (i < ch.length - 1 && v > 0 && u > 0.9) S.texte(NOM[d[3][i]], p[0] + (d[3][i] === '-' ? 1 : 1) * (s * 0.62 + 18 * k), p[1] - s * 0.5, 34, C.orange, 'center', false); S.fleche(x0, z.y + h, x0 + 120 * k, z.y + h, encre(0.85), 3); S.texte('protons Z', x0 + 130 * k, z.y + h + 16 * k, 22, encre(0.85), 'left', false); S.fleche(x0, z.y + h, x0, z.y + h - 120 * k, encre(0.85), 3); c.save(); c.translate(x0 - 20 * k, z.y + h - 128 * k); c.rotate(-Math.PI / 2); S.texte('neutrons N', 0, 0, 22, encre(0.85), 'left', false); c.restore();
      const lx = z.x + z.w - 96 * k, ly = large(S) ? z.y : z.y + h - 142 * k; S.rect(lx - 14 * k, ly, 118 * k, 134 * k, 'rgba(24,28,32,.82)', null, 10 * k); [['s', 'stable'], ['-', 'β⁻'], ['+', 'β⁺'], ['a', 'α']].forEach((q, j) => { S.rect(lx, ly + 6 * k + j * 32 * k, 20 * k, 20 * k, COU[q[0]], null, 4 * k); S.texte(q[1], lx + 28 * k, ly + 17 * k + j * 32 * k, 23, encre(0.95), 'left', false); });
    }
  };
}

/* Désintégrations au hasard, loi exponentielle ; demi=1 : on repère les demi-vies */
function decay(o) {
  let P = [], tri = [], cle = '', up = 0; const T = 8, TM = 4.4;   /* P : date de désintégration de chaque noyau, en demi-vies ; tri : les mêmes, dans l'ordre */
  /* clic de compteur Geiger, posé à l'instant exact de chaque désintégration ; deux clics sont séparés d'au moins 5 ms */
  let ac = null, tic = null, sortie = null, der = 0;
  const clics = (dates, n) => { try {
    if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); const f = ac.sampleRate, L = Math.round(0.012 * f); tic = ac.createBuffer(1, L, f); const x = tic.getChannelData(0); for (let i = 0; i < L; i++) { const q = i / f; x[i] = (1 - Math.exp(-q / 0.00012)) * Math.exp(-q / 0.0013) * (0.75 * Math.sin(2 * Math.PI * 2300 * q) + 0.35 * (Math.random() * 2 - 1)) * Math.min(1, (L - 1 - i) / (0.15 * L)); } sortie = ac.createDynamicsCompressor(); sortie.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume(); const t0 = ac.currentTime + 0.03; dates.forEach((d) => { const q = t0 + d; if (q < der + 0.005) return; der = q; const b = ac.createBufferSource(), g = ac.createGain(); b.buffer = tic; g.gain.value = (n > 400 ? 0.35 : 0.7) * (0.8 + 0.4 * Math.random()); b.connect(g); g.connect(sortie); b.start(q); });
  } catch (e) { /* pas de son */ } };
  return {
    alt: 'Des noyaux se désintègrent au hasard ; leur nombre suit une exponentielle décroissante', duree: T, auto: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => (o.demi ? fmt(TM * t / T) + ' demi-vies' : ''),
    construire(S) { S.choix(S.groupe('Noyaux'), 'n', [{ cle: '36', html: '36' }, { cle: '144', html: '144' }, { cle: '900', html: '900' }], o.demi ? '900' : '144'); const q = S.groupe(); S.bouton(q, 'Nouveau tirage', () => { cle = ''; S.relancer(); }); S.bascule(q, 'son', 'Son', false); },
    dessiner(S, t) {
      const n = +S.v.n, u = TM * t / T; if (cle !== S.v.n) { cle = S.v.n; P = []; for (let i = 0; i < n; i++) P.push(-Math.log(1 - Math.random()) / Math.LN2); tri = P.slice().sort((a, b) => a - b); up = u; } const [A, B] = deux(S, 0.42, 36), k = S.k, m = Math.sqrt(n), d = Math.min(A.w, A.h) / m, x0 = A.x + (A.w - d * m) / 2, y0 = A.y + (A.h - d * m) / 2, reste = P.filter((v) => v > u).length; if (S.v.son && u > up && u - up < 0.12 * TM / T) { const N = tri.filter((v) => v > up && v <= u); if (N.length) clics(N.map((v) => (v - up) * T / TM), n); } up = u;
      P.forEach((v, i) => { const x = x0 + (i % m + 0.5) * d, y = y0 + (Math.floor(i / m) + 0.5) * d, f = (u - v) / 0.09; if (f < 0) { if (n > 400) S.disque(x, y, d * 0.4, C.vit); else bille(S, x, y, d * 0.41, '#FFD84A'); } else { S.disque(x, y, d * 0.33, encre(0.1)); if (f < 1) lueur(S, x, y, d * (0.6 + f), 'rgba(255,140,80,.95)', 1 - f); } });
      const g = graphe(S, B, { xm: 0, xM: TM, ym: 0, yM: n * 1.04, px: o.demi ? 1 : null, py: n / 4, fx: (v) => (v ? (v > 1 ? v + ' ' : '') + 't₁/₂' : '0'), fy: (v) => String(Math.round(v)), nx: 't', ny: 'noyaux restants N(t)', cy: C.vit, ml: 60 }), F = (v) => n * Math.pow(2, -v); g.courbe(F, ENCRE, 3, 0, TM, { dash: 9, alpha: 0.55 }); if (o.demi) for (let i = 1; i <= 4; i++) if (u >= i) { g.reperes(i, F(i), C.orange); S.texte(['', '½', '¼', '⅛', '¹⁄₁₆'][i], g.X(i) + 12 * k, g.Y(F(i)) - 24 * k, 34, C.orange, 'left', false); } const L = [[g.X(0), g.Y(n)]]; for (let i = 0; i < n && tri[i] <= u; i++) { const x = g.X(tri[i]); L.push([x, g.Y(n - i)], [x, g.Y(n - i - 1)]); } L.push([g.X(u), g.Y(reste)]); trace(S, L, C.vit, 5.5);   /* une marche par désintégration, à sa date exacte : le tracé déjà fait ne bouge plus */ g.point(u, reste, C.vit, 10); S.texte(String(reste), g.X(u) + (u > 3.4 ? -12 : 16) * k, g.Y(reste) - 28 * k, 32, C.vit, u > 3.4 ? 'right' : 'left', false);
    }
  };
}

/* Datation au carbone 14 */
function datation() {
  const A0 = 0.226, TD = 5730, g = glisse(7), B0 = [['Ötzi', 0.119], ['Lascaux', 0.0289], ['Chauvet', 0.0029]];
  return {
    alt: 'On mesure l\'activité d\'un échantillon et on lit son âge sur la courbe de décroissance du carbone 14', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'p', label: 'Carbone 14 restant', min: 1, max: 100, pas: 0.5, val: 25, fmt: (x) => fmt(x) + ' %' }); const q = S.groupe(); B0.forEach((b) => S.bouton(q, b[0], () => S.regler('p', b[1] / A0 * 100))); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, p = g(S.v.p, t) / 100, a = -TD * Math.log2(p), xM = 40000, G = graphe(S, z, { xm: 0, xM, ym: 0, yM: 1.06, px: TD, py: 0.25, fx: (v) => { const n = Math.round(v / TD); return n % (large(S) ? 1 : 2) ? '' : (n * 5730).toLocaleString('fr-FR'); }, fy: (v) => Math.round(v * 100) + ' %', nx: 'âge (années)', ny: 'carbone 14 restant', cy: C.pos, ml: 68 }), F = (u) => Math.pow(2, -u / TD); G.courbe(F, C.pos, 6); for (let i = 1; i <= 3; i++) G.point(i * TD, F(i * TD), ENCRE, 5); S.ligne(G.x0, G.Y(p), G.X(a), G.Y(p), C.vit, 4, 1, 9); S.fleche(G.X(a), G.Y(p), G.X(a), G.y0, C.vit, 4); G.point(a, p, C.vit, 11); S.texte((Math.round(a / 100) * 100).toLocaleString('fr-FR') + ' ans', G.X(a) + (a > 27000 ? -18 : 20) * k, G.Y(p) - 38 * k, 46, C.vit, a > 27000 ? 'right' : 'left', false);
    }
  };
}

/* Isochrone rubidium-strontium : la droite pivote avec l'âge */
function isochrone() {
  const T = 8, LR = 1.42e-11, X0 = [0.12, 0.3, 0.52, 0.74, 0.98, 1.2], Y0 = 0.699, co = ['#FF8FA3', '#FFB43F', '#FFF056', '#7FE36A', '#5CE6E0', '#B9A2FF'];
  return {
    alt: 'Six minéraux d\'une même roche : au cours du temps les points restent alignés, et la pente de la droite donne l\'âge', duree: T, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => fmt(4.6 * t / T, 2) + ' milliards d\'années', construire() {},
    dessiner(S, t) {
      const z = pleine(S), k = S.k, a = 4.6e9 * t / T, d = Math.exp(-LR * a), p = Math.exp(LR * a) - 1, g = graphe(S, z, { xm: 0, xM: 1.3, ym: 0.69, yM: 0.79, px: 0.2, py: 0.02, fy: (v) => fmt(v, 2), nx: '⁸⁷Rb / ⁸⁶Sr', ny: '⁸⁷Sr / ⁸⁶Sr', ml: 62 }); S.ligne(g.x0, g.Y(Y0), g.x1, g.Y(Y0), ENCRE, 2.4, 0.5, 9); S.texte('à la formation de la roche', g.X(0.3), g.Y(Y0) + 22 * k, 23, encre(0.75), 'left', false); g.courbe((x) => Y0 + p * x, C.vit, 5.5);
      X0.forEach((x, i) => { const X = x * d, Y = Y0 + x * (1 - d); S.disque(g.X(x), g.Y(Y0), 6 * k, null, co[i], 0.6, 2); if (p > 0.004) S.fleche(g.X(x), g.Y(Y0), g.X(X), g.Y(Y) + 13 * k, encre(0.5), 2.2); bille(S, g.X(X), g.Y(Y), 12 * k, co[i]); }); if (p > 0.012) { const x = 0.62, an = Math.atan2(g.Y(Y0 + p * x) - g.Y(Y0 + p * (x + 0.1)), g.X(x + 0.1) - g.X(x)); S.ctx.save(); S.ctx.translate(g.X(0.36), g.Y(Y0 + p * 0.36) - 34 * k); S.ctx.rotate(-an); S.texte('pente → âge', 0, 0, 32, C.vit, 'center', false); S.ctx.restore(); }
    }
  };
}

/* Tomographie : deux photons dos à dos désignent une droite ; les droites se croisent sur la tumeur */
function tep() {
  let L = [], prochain = 0, D = null; const N = 40, W = 150; const raz = () => { L = []; D = new Float32Array(W * W); prochain = 0; }; raz(); const mem = {};
  return {
    alt: 'Dans un tomographe, des annihilations émettent deux photons en sens opposés ; en accumulant les droites, la tumeur apparaît', auto: 1, duree: 3600, sansTemps: 1, garder: 1, haut: 8, monde: { w: 10, h: 5 },
    construire(S) { S.v.v = 1; const g = S.groupe(); S.bascule(g, 'i', 'Image reconstruite', true); S.bouton(g, 'Recommencer', raz); this.s = S.sortie(S.groupe()); this.s.style.minWidth = '15ch'; },
    dessiner(S, t) {
      const z = S.zone, k = S.k, R = Math.min(z.h * 0.48, z.w * 0.46), cx = S.W / 2, cy = z.y + z.h / 2, r = R * 0.86, gap = 0.62; if (t < prochain - 2) prochain = t; if (t >= prochain) { prochain = t + (L.length < 6 ? 0.9 : L.length < 30 ? 0.22 : 0.05); const tum = Math.random() < 0.6, a = Math.random() * 6.283, q = Math.sqrt(Math.random()), x = tum ? 0.24 + 0.075 * q * Math.cos(a) : 0.5 * q * Math.cos(a), y = tum ? -0.16 + 0.075 * q * Math.sin(a) : 0.62 * q * Math.sin(a), an = Math.random() * Math.PI, u = [Math.cos(an), Math.sin(an)], b = x * u[0] + y * u[1], c0 = x * x + y * y - 1, s = Math.sqrt(b * b - c0); L.push({ x, y, u, p: -b + s, m: -b - s, t }); if (L.length > 1500) L.shift(); for (let i = -200; i <= 200; i++) { const d = i / 200, X = x + u[0] * d * 1.4, Y = y + u[1] * d * 1.4, I = Math.floor((X + 1) / 2 * W), J = Math.floor((Y + 1) / 2 * W); if (I >= 0 && I < W && J >= 0 && J < W) D[J * W + I] += 1; } }
      const act = {}; L.slice(-8).forEach((l) => { const f = (t - l.t) / gap; if (f > 0.8 && f < 1.6) [l.p, l.m].forEach((d) => { act[(Math.round(Math.atan2(l.y + l.u[1] * d, l.x + l.u[0] * d) / 2 / Math.PI * N) + N) % N] = 1; }); }); for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI; S.ctx.save(); S.ctx.translate(cx + R * 0.945 * Math.cos(a), cy + R * 0.945 * Math.sin(a)); S.ctx.rotate(a); if (act[i]) { S.ctx.shadowColor = C.vit; S.ctx.shadowBlur = 16 * k; } S.rect(-R * 0.048, -R * 0.064, R * 0.096, R * 0.128, act[i] ? C.vit : '#4B5D74', 'rgba(255,255,255,.35)', 3 * k); S.ctx.restore(); }
      S.ctx.save(); S.ctx.beginPath(); S.ctx.ellipse(cx, cy, r * 0.6, r * 0.76, 0, 0, 7); S.ctx.fillStyle = 'rgba(200,175,215,.16)'; S.ctx.fill(); S.ctx.strokeStyle = encre(0.45); S.ctx.lineWidth = 3 * k; S.ctx.stroke(); if (S.v.i && L.length > 25) { let M = 0; for (let i = 0; i < W * W; i++) if (D[i] > M) M = D[i]; S.ctx.clip(); const fo = L.length * 0.018; image(S, mem, W, W, cx - r, cy - r, 2 * r, 2 * r, (i, j, P, q) => { const v = borne((D[j * W + i] - fo) / Math.max(4, M * 0.62 - fo), 0, 1); P[q] = 255 * borne(v * 2.2, 0, 1); P[q + 1] = 255 * borne(v * 1.9 - 0.75, 0, 1); P[q + 2] = 255 * borne(v * 3 - 2.2, 0, 1); P[q + 3] = 235 * borne(v * 1.5, 0, 1) * part(L.length, 25, 80); }); } S.ctx.restore();
      L.slice(-26).forEach((l, i, V) => { const f = (t - l.t) / gap, X = (d) => cx + (l.x + l.u[0] * d) * r, Y = (d) => cy + (l.y + l.u[1] * d) * r, al = 0.2 + 0.6 * (i / V.length); if (f >= 1) S.ligne(X(l.p), Y(l.p), X(l.m), Y(l.m), C.vit, 1.8, al * 0.55); else { [l.p, l.m].forEach((d) => { const a = d * f, b = d * Math.max(0, f - 0.22), P = []; const px = -l.u[1], py = l.u[0]; for (let s = 0; s <= 24; s++) { const e = b + (a - b) * s / 24, w = 6 * k * Math.sin(s * 1.3) * Math.sin(Math.PI * s / 24); P.push([X(e) + px * w, Y(e) + py * w]); } trace(S, P, C.vit, 3); }); lueur(S, X(0), Y(0), 26 * k * (1 - f) + 6 * k, 'rgba(255,122,184,.95)', 1 - f); } }); this.s.innerHTML = '<b>' + L.length + ' annihilations</b>';
    }
  };
}
/* Demi-vie : pendant chaque durée t1/2, le niveau de la colonne descend jusqu'à sa moitié ; la colonne suivante repart de cette moitié */
function demivie() {
  const N0 = 1000, XM = 40, D = 10.5, nb = (S) => Math.min(6, Math.floor((XM - S.v.d) / S.v.h + 1e-6)), av = (S, t) => nb(S) * part(t, 0.9, D - 0.4);
  return {
    alt: 'La courbe du nombre de noyaux restants : à chaque demi-vie, une colonne se vide de moitié ; les demi-vies ont toutes la même durée, d\'où que l\'on parte', duree: D, auto: 1, haut: 14, monde: { w: 10, h: 5 }, garder: 1,
    lectureT(t) { return this.S ? 't = ' + fmt(this.S.v.d + av(this.S, t) * this.S.v.h, 0) + ' s' : ''; },
    construire(S) { this.S = S; S.curseur(S.groupe(), { cle: 'h', label: 'Demi-vie', min: 3, max: 10, pas: 0.5, val: 5, fmt: (x) => fmt(x, 1) + ' s' }); S.curseur(S.groupe(), { cle: 'd', label: 'Départ', min: 0, max: 10, pas: 0.5, val: 0, fmt: (x) => fmt(x, 1) + ' s' }); },
    dessiner(S, t) {
      const k = S.k, c = S.ctx, lg = large(S), h = S.v.h, d = S.v.d, n = nb(S), u = av(S, t), N = (x) => N0 * Math.pow(2, -x / h), deb = part(t, 0.1, 0.8), tc = d + u * h;
      const z = pleine(S), g = graphe(S, z, { xm: 0, xM: XM, ym: 0, yM: N0 * (1 + 50 / Math.max(180, z.h / k - 116)), px: 5, nx: 't (s)', ny: 'noyaux restants', cy: C.vit, ml: lg ? 74 : 62 });
      /* colonnes */
      for (let i = 0; i < n; i++) {
        if (u < i || (i && u <= i)) break; const f = borne(u - i, 0, 1), a = d + i * h, x0 = g.X(a), x1 = g.X(a + h), hi = N(a), y = g.Y(hi), ym = g.Y(hi / 2), yn = g.Y(N(a + f * h)), al = i ? 1 : deb, fini = part(u - i, 0.96, 1.1 > n - i ? 1 : 1.1);
        c.save(); c.globalAlpha = al; const gb = c.createLinearGradient(0, ym, 0, g.y0); gb.addColorStop(0, 'rgba(255,150,141,.62)'); gb.addColorStop(1, 'rgba(255,150,141,.26)'); c.fillStyle = gb; c.fillRect(x0, ym, x1 - x0, g.y0 - ym); c.fillStyle = 'rgba(255,240,86,.30)'; c.fillRect(x0, yn, x1 - x0, Math.max(0, ym - yn)); c.restore();
        S.ligne(x0, y, x1, y, '#fff', 2, 0.55 * al, 7); S.ligne(x0, ym, x1, ym, C.force, 3, al); S.ligne(x0, y, x0, g.y0, '#fff', 1.5, 0.35 * al); S.ligne(x1, y, x1, g.y0, '#fff', 1.5, 0.35 * al); if (f < 1) S.ligne(x0, yn, x1, yn, C.vit, 3, al);
        /* la durée, toujours la même */
        const yd = y - 13 * k, xm = (x0 + x1) / 2; c.save(); c.globalAlpha = al; S.fleche(xm, yd, x0 + 3 * k, yd, C.pos, lg ? 3 : 2.2); S.fleche(xm, yd, x1 - 3 * k, yd, C.pos, lg ? 3 : 2.2); S.morceaux([['t', true, 0], ['1/2', false, -1]], xm, yd - 21 * k, lg ? 28 : 21, C.pos, 'center'); c.restore();
        /* la quantité, divisée par deux */
        const saut = ym - y; if (fini > 0 && saut > 46 * k) { c.save(); c.globalAlpha = fini; S.fleche(x1, y, x1, ym, C.orange, 3.4); if (saut > 80 * k && (lg || i < 1)) S.texte('÷ 2', x1 + 13 * k, y + Math.min(saut * 0.42, 60 * k), lg ? 34 : 26, C.orange, 'left', false); c.restore(); }
      }
      /* niveaux atteints, sur l'axe */
      let der = -1e9; for (let i = 0; i <= Math.min(n, Math.floor(u + 1e-6)); i++) { const v = N(d + i * h), y = g.Y(v); if (y - der < 22 * k) break; der = y; S.ligne(g.x0, y, g.X(d + Math.max(0, i - 1) * h), y, i ? C.force : '#fff', 1.6, 0.5 * deb, 5); S.texte(fmt(v, v % 1 && Math.abs(v * 2 - Math.round(v * 2)) < 1e-6 ? 1 : 0), g.x0 - 9 * k, y, lg ? 24 : 19, i ? C.force : encre(0.95), 'right', false); }
      /* courbe : pâle avant le départ, vive ensuite */
      if (d > 0) g.courbe(N, C.vit, 3, 0, d, { alpha: 0.4 }); if (u > 0) g.courbe(N, C.vit, 5.5, d, tc); g.point(tc, N(tc), C.vit, 10);
    }
  };
}

export const SCENES = { nz, decay, demivie, datation, isochrone, tep };
