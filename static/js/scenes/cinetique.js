/* Chapitre « Cinétique chimique » */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, bille, lueur, vecteur, graphe, nomAxe, glisse, becher, rvb, mel, fmt, borne, sci } from './outils.js';

/* La vitesse est la pente de la tangente : elle diminue au fil de la réaction */
function tangente() {
  const T = 300, f = { form: (t) => 2.85 * (1 - Math.exp(-t / 95)), disp: (t) => 3 * Math.exp(-t / 95) }, d = { form: (t) => 0.03 * Math.exp(-t / 95), disp: (t) => -3 / 95 * Math.exp(-t / 95) };
  return {
    alt: 'La tangente glisse le long de la courbe de concentration : sa pente, donc la vitesse, diminue au cours du temps', duree: 8, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => 't = ' + Math.round(t / 8 * T) + ' s',
    construire(S) { S.choix(S.groupe('Espèce'), 'e', [{ cle: 'form', html: 'produit' }, { cle: 'disp', html: 'réactif' }], 'form'); this.s = S.sortie(S.groupe()); this.s.style.minWidth = '26ch'; },
    dessiner(S, tt) {
      const [A, B] = deux(S, 0.72, 30), k = S.k, t = tt / 8 * T, F = f[S.v.e], D = d[S.v.e], g = graphe(S, A, { xm: 0, xM: T, ym: 0, yM: 3.2, px: 60, py: 1, fy: (v) => String(v), nx: 't (s)', ny: 'concentration (10⁻² mol·L⁻¹)' }); g.courbe(F, C.traj, 5.5);
      const p = D(t), L = 78, x0 = Math.max(0, t - L), x1 = Math.min(T, t + L), y = (x) => F(t) + p * (x - t); S.ctx.save(); S.ctx.beginPath(); S.ctx.rect(g.x0, g.y1 - 6 * k, g.x1 - g.x0, g.y0 - g.y1 + 6 * k); S.ctx.clip(); trace(S, [[g.X(x0), g.Y(y(x0))], [g.X(x1), g.Y(y(x1))]], C.vit, 5); S.ctx.restore(); g.point(t, F(t), C.vit, 9);
      const X = B.x + B.w / 2, w = Math.min(B.w * 0.5, 90 * k), h = B.h * 0.78, yb = B.y + B.h - 24 * k, v = Math.abs(p) / 0.0316; S.rect(X - w / 2, yb - h, w, h, encre(0.06), encre(0.3), 10 * k); S.rect(X - w / 2, yb - h * v, w, h * v, C.vit, null, 10 * k); S.texte('vitesse', X, yb - h - 24 * k, 26, C.vit, 'center', false); this.s.innerHTML = (S.v.e === 'form' ? 'apparition' : 'disparition') + ' : <b>' + sci(Math.abs(p) * 0.01, 1) + ' mol·L⁻¹·s⁻¹</b>';
    }
  };
}

/* Loi d'ordre 1 : une exponentielle, une droite ; sans=tdemi : sans les demi-vies */
function ordre1(o) {
  const gc = glisse(7), gk = glisse(7), dt = o.sans !== 'tdemi';
  return {
    alt: 'Réaction d\'ordre 1 : la concentration décroît exponentiellement, son logarithme décroît selon une droite de pente −k', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'c', label: '[A]₀', min: 1, max: 5, pas: 0.1, val: dt ? 4 : 2, fmt: (x) => fmt(x) + ' × 10⁻² mol·L⁻¹' }); S.curseur(S.groupe(), { cle: 'k', label: 'k', min: 0.4, max: 2.5, pas: 0.05, val: 1, fmt: (x) => fmt(x, 2) + ' × 10⁻² s⁻¹' }); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.5, 44), c = gc(S.v.c, t), kk = gk(S.v.k, t) / 100, k = S.k, h = Math.LN2 / kk, g = graphe(S, A, { xm: 0, xM: 300, ym: 0, yM: 5.4, px: 100, py: 1, fy: (v) => String(v), nx: 't (s)', ny: '[A] (10⁻² mol·L⁻¹)', cy: C.pos }), f = (u) => c * Math.exp(-kk * u);
      if (dt) for (let i = 1; i <= 3; i++) { if (h * i < 300) { g.reperes(h * i, f(h * i), C.vit); if (i === 1 || h > 40) S.texte(i === 1 ? 't₁/₂' : i + ' t₁/₂', g.X(h * i), g.y0 - 14 * k - (i % 2 ? 0 : 0), 21, C.vit, 'left'); } } g.courbe(f, C.pos, 5.5); if (dt) for (let i = 1; i <= 3; i++) if (h * i < 300) g.point(h * i, f(h * i), C.vit, 8);
      const q = graphe(S, B, { xm: 0, xM: 300, ym: -11.5, yM: -2.4, px: 100, py: 2, fy: (v) => String(v).replace('-', '−'), nx: '', ny: 'ln [A]', cy: C.vit, ml: 50 }); q.courbe((u) => Math.log(c / 100) - kk * u, C.vit, 5.5); q.point(0, Math.log(c / 100), C.pos, 8); const x1 = 60, x2 = 150, y1 = Math.log(c / 100) - kk * x1, y2 = Math.log(c / 100) - kk * x2; S.fleche(q.X(x1), q.Y(y2), q.X(x2), q.Y(y2), C.orange, 3); S.fleche(q.X(x1), q.Y(y1), q.X(x1), q.Y(y2), C.vert, 3); S.texte('pente = −k', q.X(x1) - 4 * k, q.Y(y2) + 26 * k, 26, C.vit, 'left');
    }
  };
}

/* Chocs entre entités : seuls les plus violents sont efficaces */
function chocs() {
  let P = [], F = [], H = [], anc = [], n = 0, t0 = 0, tr = 0, cle = '', audio = null, trempe = false; const EA = 5.2;
  const init = (S) => { P = []; const m = S.v.a + S.v.b; for (let i = 0; i < m; i++) { const a = Math.random() * 6.283, v = Math.sqrt(-Math.log(1 - Math.random())) * 1.05; P.push({ x: Math.random(), y: Math.random(), u: v * Math.cos(a), v: v * Math.sin(a), g: i < S.v.a ? 0 : 1, r: 0 }); } if (H.length > 20) anc = H; H = [[0, 0]]; F = []; n = 0; tr = 0; };
  /* une note par choc efficace, et rien pour les autres : ils sont si nombreux que leurs sons se fondraient en grésillement. Attaque et fin progressives, huit notes à la fois au plus, volume contenu par un compresseur */
  let sortie = null, voix = []; const GAMME = [523.25, 587.33, 659.26, 783.99, 880];
  const note = (ac, vers, f, t) => { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.13, t + 0.012); g.gain.setTargetAtTime(0, t + 0.012, 0.11); g.connect(vers); [[1, 1], [2, 0.18]].forEach((h) => { const o = ac.createOscillator(), q = ac.createGain(); o.frequency.value = f * h[0]; q.gain.value = h[1]; o.connect(q); q.connect(g); o.start(t); o.stop(t + 0.95); }); };
  const clic = () => { try { if (!audio) { audio = new (window.AudioContext || window.webkitAudioContext)(); sortie = audio.createDynamicsCompressor(); sortie.connect(audio.destination); } if (audio.state === 'suspended') audio.resume(); const t = audio.currentTime + 0.01; voix = voix.filter((v) => v > t); if (voix.length >= 8) return; voix.push(t + 0.45); note(audio, sortie, GAMME[n % 5], t); } catch (e) { /* pas de son */ } };
  return {
    alt: 'Des entités A et B se heurtent dans une enceinte ; seuls les chocs assez énergiques sont efficaces', auto: 1, duree: 3600, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'A', min: 10, max: 80, pas: 5, val: 40, fmt: (x) => String(x) }); S.curseur(S.groupe(), { cle: 'b', label: 'B', min: 10, max: 80, pas: 5, val: 40, fmt: (x) => String(x) }); S.curseur(S.groupe(), { cle: 'T', label: 'Température', min: 1, max: 3, pas: 0.05, val: 1.5, fmt: (x) => Math.round(200 * x) + ' K' }); const q = S.groupe(); S.bouton(q, 'Trempe', () => { trempe = true; S.regler('T', 1); }, 'Refroidissement brutal'); S.bouton(q, 'Recommencer', () => { cle = ''; }); S.bascule(q, 'son', 'Son', false); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.64, 26), k = S.k, q = [S.v.a, S.v.b, S.v.T].join(); if (q !== cle) { cle = q; if (trempe) trempe = false; else init(S); } const h = Math.min(A.h, A.w * 1.5), w = A.w, x0 = A.x, y0 = A.y + (A.h - h) / 2, rb = 9 * k, dt = borne(t - t0, 0, 0.05), vq = Math.sqrt(S.v.T) * 0.19 * Math.max(w, h); t0 = t; tr += dt;
      P.forEach((p) => { p.X = x0 + rb + p.x * (w - 2 * rb); p.Y = y0 + rb + p.y * (h - 2 * rb); }); if (dt) { P.forEach((p) => { p.X += p.u * vq * dt; p.Y += p.v * vq * dt; if (p.X < x0 + rb || p.X > x0 + w - rb) { p.u = Math.abs(p.u) * (p.X < x0 + rb ? 1 : -1); p.X = borne(p.X, x0 + rb, x0 + w - rb); } if (p.Y < y0 + rb || p.Y > y0 + h - rb) { p.v = Math.abs(p.v) * (p.Y < y0 + rb ? 1 : -1); p.Y = borne(p.Y, y0 + rb, y0 + h - rb); } p.r = Math.max(0, p.r - dt); });
        for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], dx = b.X - a.X, dy = b.Y - a.Y, d2 = dx * dx + dy * dy; if (d2 > 4 * rb * rb || !d2) continue; const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, r = (a.u - b.u) * nx + (a.v - b.v) * ny; if (r <= 0) continue; a.u -= r * nx; a.v -= r * ny; b.u += r * nx; b.v += r * ny; if (a.g !== b.g && !a.r && !b.r && r * r * S.v.T > EA) { n++; a.r = b.r = 0.9; F.push([(a.X + b.X) / 2, (a.Y + b.Y) / 2, 0]); if (S.v.son) clic(); } } P.forEach((p) => { p.x = (p.X - x0 - rb) / (w - 2 * rb); p.y = (p.Y - y0 - rb) / (h - 2 * rb); }); if (tr - H[H.length - 1][0] > 0.12 && tr < 30) H.push([tr, n]); }
      S.rect(x0, y0, w, h, encre(0.04), encre(0.5), 10 * k); F = F.filter((f) => (f[2] += dt) < 0.6); F.forEach((f) => { const u = f[2] / 0.6; lueur(S, f[0], f[1], (20 + 46 * u) * k, 'rgba(255,240,86,.9)', 1 - u); }); P.forEach((p) => bille(S, p.X, p.Y, rb * (p.r ? 1.15 : 1), p.r ? C.vit : p.g ? C.orange : C.pos));
      const m = Math.max(20, n * 1.15, ...anc.map((v) => v[1]).slice(-1)), pas = m > 160 ? 100 : m > 80 ? 50 : m > 35 ? 20 : 10, g = graphe(S, B, { xm: 0, xM: 30, ym: 0, yM: m, px: 10, py: pas, fx: (v) => String(v), fy: (v) => String(v), nx: 't (s)', ny: 'chocs efficaces', cy: C.vit }); trace(S, anc.map((v) => [g.X(v[0]), g.Y(v[1])]), ENCRE, 3, { alpha: 0.35, dash: 7 }); trace(S, H.map((v) => [g.X(v[0]), g.Y(v[1])]), C.vit, 5.5); const e = H[H.length - 1]; g.point(e[0], e[1], C.vit, 8);
    }
  };
}

/* Énergie des chocs : 10 °C de plus suffisent à doubler la part de chocs efficaces */
function boltz() {
  const R = 8.314e-3, gT = glisse(5), f = (E, T) => 2 * Math.sqrt(E / Math.PI) * Math.pow(R * T, -1.5) * Math.exp(-E / R / T);
  return {
    alt: 'Répartition de l\'énergie des chocs : la petite part au-delà de l\'énergie d\'activation double quand la température augmente de 10 °C', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'T', label: 'Température', min: 273, max: 373, pas: 1, val: 298, fmt: (x) => (x - 273) + ' °C' }); S.bouton(S.groupe(), '+ 10 °C', () => S.regler('T', Math.min(373, S.v.T + 10))); S.curseur(S.groupe(), { cle: 'E', label: 'Seuil Eₐ', min: 25, max: 70, pas: 1, val: 53, fmt: (x) => x + ' kJ·mol⁻¹' }); this.s = S.sortie(S.groupe()); this.s.style.minWidth = '20ch'; },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, T = gT(S.v.T, t), Ea = S.v.E, xM = Ea + 14, M = f(1.24, 298) * 0.5 / f(Ea, 298), g = graphe(S, z, { xm: 0, xM, ym: 0, yM: f(1.24, 298) * 1.15, px: 10, fx: (v) => String(v), ny: 'proportion de chocs', ml: 16 }); nomAxe(S, 'énergie du choc (kJ·mol⁻¹)', g.X(Ea * 0.55), g.y0 - 20 * k, 21, encre(0.95), 'center'); g.courbe((E) => f(E, 298), ENCRE, 3, 0.001, xM, { dash: 8, alpha: 0.6 }); g.courbe((E) => f(E, T), C.pos, 5.5, 0.001, Ea - 3);
      S.rect(g.X(Ea) , g.y1, g.x1 - g.X(Ea), g.y0 - g.y1, 'rgba(255,180,63,.10)'); S.ligne(g.X(Ea), g.y0, g.X(Ea), g.y1, C.orange, 4); S.texte('Eₐ', g.X(Ea) - 14 * k, g.y1 + 16 * k, 32, C.orange, 'right'); const aire = (q, col, a) => { const P = [[g.X(Ea), g.y0]]; for (let i = 0; i <= 60; i++) { const E = Ea + (xM - Ea) * i / 60; P.push([g.X(E), Math.max(g.y1, g.Y(M * f(E, q)))]); } P.push([g.x1, g.y0]); trace(S, P, col, 3.5, { fond: col, fondAlpha: a }); }; aire(T, C.vit, 0.5); aire(298, ENCRE, 0.12);
      const e = Math.floor(Math.log10(M)); S.texte('partie agrandie ' + sci(Math.pow(10, e), 0).replace('1 × ', '') + ' fois', g.x1 - 6 * k, g.y1 + 46 * k, 21, encre(0.8), 'right', false); this.s.innerHTML = 'chocs efficaces : <b>× ' + fmt(Math.exp(-Ea / R * (1 / T - 1 / 298)), 1) + '</b>';
    }
  };
}
export const SCENES = { tangente, ordre1, chocs, boltz };
