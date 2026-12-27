/* Chapitre « Cinétique chimique » */
import { C, ENCRE, pointeAxe, encre, doux, part, large, deux, pleine, trace, bille, lueur, vecteur, graphe, nomAxe, glisse, becher, rvb, mel, fmt, borne, sci } from './outils.js';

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
  /* A + B → C, sans retour : si le choc est assez énergique, les deux entités fusionnent. Seuil EA et températures en unités réduites (× 200 K) ; FROID : 20 K, plus aucun choc n'atteint le seuil */
  const EA = 10, FROID = 0.1, COL = [C.pos, C.orange, C.vert]; let P = [], F = [], H = [], anc = [], n = 0, t0 = 0, tr = 0, neuf = true, audio = null;   /* P : entités {x, y : position ; u, v : vitesse ; g : 0 A, 1 B, 2 produit ; m : masse ; a : âge} ; n : produits formés ; H : [date, n] */
  let Tc = null, trempes = [], Tav = 1.5, gy = glisse(5);   /* Tc : température des entités, qui suit le curseur ; trempes : leurs dates */
  const entite = (g, a) => { const q = Math.random() * 6.283, v = Math.sqrt(-Math.log(1 - Math.random())) * 1.05; return { x: Math.random(), y: Math.random(), u: v * Math.cos(q), v: v * Math.sin(q), g, m: 1, a, X: 0, Y: 0, fin: false }; };
  const thermostat = () => { const e = Math.sqrt(1.1025 * P.length / Math.max(1e-9, P.reduce((a, p) => a + p.m * (p.u * p.u + p.v * p.v), 0))); P.forEach((p) => { p.u *= e; p.v *= e; }); };   /* même énergie moyenne par entité : à température égale, tous les tirages vont au même rythme */
  /* les curseurs fixent les quantités introduites : on ajoute ou on retire des entités sans interrompre la réaction */
  const doser = (S, age) => { let ch = false; [S.v.a, S.v.b].forEach((q, g) => { let d = Math.max(0, q - n) - P.filter((p) => p.g === g).length; if (d) ch = true; for (; d > 0; d--) P.push(entite(g, age)); for (let i = P.length - 1; d < 0 && i >= 0; i--) if (P[i].g === g) { P.splice(i, 1); d++; } }); if (ch) thermostat(); };
  const init = (S) => { if (H.length > 20) anc = H; H = [[0, 0]]; P = []; F = []; n = 0; tr = 0; trempes = []; Tc = S.v.T; gy = glisse(5); doser(S, 1); };
  const sprites = {}, boule = (c, x, y, r, col) => { const e = Math.max(1, c.getTransform().a), cle = col + Math.round(r * e * 4); let m = sprites[cle]; if (!m) { const R = Math.ceil(r * e) + 2; m = document.createElement('canvas'); m.width = m.height = 2 * R; bille({ ctx: m.getContext('2d') }, R, R, r * e, col); m.R = R / e; sprites[cle] = m; } c.drawImage(m, x - m.R, y - m.R, 2 * m.R, 2 * m.R); };
  /* une note par choc efficace, et rien pour les autres : ils sont si nombreux que leurs sons se fondraient en grésillement. Attaque et fin progressives, huit notes à la fois au plus, volume contenu par un compresseur */
  let sortie = null, voix = []; const GAMME = [523.25, 587.33, 659.26, 783.99, 880];
  const note = (ac, vers, f, t) => { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.13, t + 0.012); g.gain.setTargetAtTime(0, t + 0.012, 0.11); g.connect(vers); [[1, 1], [2, 0.18]].forEach((h) => { const o = ac.createOscillator(), q = ac.createGain(); o.frequency.value = f * h[0]; q.gain.value = h[1]; o.connect(q); q.connect(g); o.start(t); o.stop(t + 0.95); }); };
  const clic = () => { try { if (!audio) { audio = new (window.AudioContext || window.webkitAudioContext)(); sortie = audio.createDynamicsCompressor(); sortie.connect(audio.destination); } if (audio.state === 'suspended') audio.resume(); const t = audio.currentTime + 0.01; voix = voix.filter((v) => v > t); if (voix.length >= 8) return; voix.push(t + 0.45); note(audio, sortie, GAMME[n % 5], t); } catch (e) { /* pas de son */ } };
  return {
    alt: 'Des entités A, bleues, et B, orange, se heurtent dans une enceinte ; lorsqu\'un choc est assez énergique, elles forment une entité verte, sans retour. La courbe donne le nombre d\'entités formées au cours du temps', auto: 1, duree: 3600, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'A introduits', min: 20, max: 300, pas: 10, val: 150, fmt: (x) => String(x) }); S.curseur(S.groupe(), { cle: 'b', label: 'B introduits', min: 20, max: 300, pas: 10, val: 150, fmt: (x) => String(x) }); S.curseur(S.groupe(), { cle: 'T', label: 'Température', min: FROID, max: 3, pas: 0.05, val: 1.5, fmt: (x) => Math.round(200 * x) + ' K' }); const q = S.groupe(); S.bouton(q, 'Trempe', () => { if (S.v.T <= FROID) return; Tav = S.v.T; trempes.push(tr); S.regler('T', FROID); }, 'Refroidissement brutal'); S.bouton(q, 'Recommencer', () => { if (trempes.length && S.v.T <= FROID) S.regler('T', Tav); neuf = true; }); S.bascule(q, 'son', 'Son', false); },
    dessiner(S, t) {
      if (neuf) { neuf = false; init(S); } else doser(S, 0);
      const [A, B] = deux(S, 0.64, 26), k = S.k, c = S.ctx, h = Math.min(A.h, A.w * 1.5), w = A.w, x0 = A.x, y0 = A.y + (A.h - h) / 2, G = Math.sqrt(w * h), rb = 0.0088 * G, dt = borne(t - t0, 0, 0.05); t0 = t; tr += dt; Tc += (S.v.T - Tc) * (1 - Math.exp(-dt * 9)); if (Math.abs(S.v.T - Tc) < 0.002) Tc = S.v.T; const vq = 0.22 * G * Math.sqrt(Tc);
      P.forEach((p) => { p.X = rb + p.x * (w - 2 * rb); p.Y = rb + p.y * (h - 2 * rb); p.a = Math.min(1, p.a + dt * 3); });
      if (dt) {
        const pas = Math.ceil(dt * 100), dp = dt / pas; for (let e = 0; e < pas; e++) {   /* petits pas : aucun choc manqué si l'affichage ralentit */
          P.forEach((p) => { p.X += p.u * vq * dp; p.Y += p.v * vq * dp; if (p.X < rb) p.u = Math.abs(p.u); else if (p.X > w - rb) p.u = -Math.abs(p.u); if (p.Y < rb) p.v = Math.abs(p.v); else if (p.Y > h - rb) p.v = -Math.abs(p.v); });
          P.sort((a, b) => a.X - b.X); let fusion = false;
          for (let i = 0; i < P.length; i++) { const a = P[i]; if (a.fin) continue; for (let j = i + 1; j < P.length; j++) { const b = P[j], dx = b.X - a.X; if (dx > 2 * rb) break; if (b.fin) continue; const dy = b.Y - a.Y, d2 = dx * dx + dy * dy; if (d2 > 4 * rb * rb || !d2) continue; const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, r = (a.u - b.u) * nx + (a.v - b.v) * ny; if (r <= 0) continue;
            if (a.g + b.g === 1 && r * r * Tc > EA) { n++; fusion = true; a.u = (a.u + b.u) / 2; a.v = (a.v + b.v) / 2; a.X += dx / 2; a.Y += dy / 2; a.g = 2; a.m = 2; b.fin = true; F.push([a.X, a.Y, 0]); if (S.v.son) clic(); break; }
            const q = 2 * r / (1 / a.m + 1 / b.m); a.u -= q / a.m * nx; a.v -= q / a.m * ny; b.u += q / b.m * nx; b.v += q / b.m * ny; } }
          if (fusion) { P = P.filter((p) => !p.fin); thermostat(); }
        }
        P.forEach((p) => { p.x = borne((p.X - rb) / (w - 2 * rb), 0, 1); p.y = borne((p.Y - rb) / (h - 2 * rb), 0, 1); }); if (tr - H[H.length - 1][0] > 0.12) { H.push([tr, n]); if (H.length > 9000) H.shift(); }
      }
      S.rect(x0, y0, w, h, encre(0.04), encre(0.5), 10 * k);
      /* fond qui rougit au-dessus de 300 K, derrière les entités */
      const chaud = part(Tc, 1.5, 3); if (chaud) { const gr = c.createRadialGradient(x0 + w / 2, y0 + h / 2, 0, x0 + w / 2, y0 + h / 2, Math.hypot(w, h) / 2); gr.addColorStop(0, 'rgba(190,40,30,.26)'); gr.addColorStop(0.6, 'rgba(200,38,26,.40)'); gr.addColorStop(1, 'rgba(225,45,25,.66)'); S.rect(x0, y0, w, h, gr, 'rgba(255,120,95,.95)', 10 * k, chaud); }
      F = F.filter((f) => (f[2] += dt) < 0.5); F.forEach((f) => { const u = f[2] / 0.5; lueur(S, x0 + f[0], y0 + f[1], rb * (2.2 + 4.2 * u), 'rgba(200,255,170,.9)', 1 - u); });
      [0, 1, 2].forEach((g) => P.forEach((p) => { if (p.g !== g) return; const r = rb * (g === 2 ? 1.28 : 1); if (p.a < 1) bille(S, x0 + p.X, y0 + p.Y, r * (1 + 1.2 * (1 - p.a)), COL[g], p.a); else boule(c, x0 + p.X, y0 + p.Y, r, COL[g]); }));
      /* voile de givre : il se forme sous 200 K et fond quand on réchauffe */
      const gel = doux(part(1 - Tc, 0.1, 0.85)); if (gel) { const gv = c.createRadialGradient(x0 + w / 2, y0 + h / 2, Math.min(w, h) * 0.22, x0 + w / 2, y0 + h / 2, Math.hypot(w, h) / 2); gv.addColorStop(0, 'rgba(205,232,250,.05)'); gv.addColorStop(0.6, 'rgba(210,235,250,.15)'); gv.addColorStop(1, 'rgba(232,246,255,.5)'); S.rect(x0, y0, w, h, gv, 'rgba(226,244,255,.9)', 10 * k, gel); }
      /* graphique : l'axe du temps glisse et garde les 30 dernières secondes ; en haut, le maximum possible, fixé par le réactif limitant */
      const xm = Math.max(0, tr - 30), av = (L, x) => { let u = 0, v = L.length - 1; while (u < v) { const m = (u + v + 1) >> 1; if (L[m][0] <= x) u = m; else v = m - 1; } return u; }, mx = Math.max(n, Math.min(S.v.a, S.v.b)), yM = gy(Math.max(mx, xm < (anc.length ? anc[anc.length - 1][0] : 0) ? anc[anc.length - 1][1] : 0) * 1.1, t);
      const g = graphe(S, B, { xm, xM: xm + 30, ym: 0, yM, px: 10, py: yM > 220 ? 100 : yM > 90 ? 50 : 10, fx: (v) => String(v), fy: (v) => String(v), nx: 't (s)', ny: 'entités formées', cy: C.vert }), vue = (L) => L.slice(Math.max(0, av(L, xm)), av(L, xm + 30) + 1).map((v) => [g.X(v[0]), g.Y(v[1])]);
      c.save(); c.beginPath(); c.rect(g.x0, g.y1 - 6 * k, g.x1 - g.x0 + 4 * k, g.y0 - g.y1 + 8 * k); c.clip(); S.ligne(g.x0, g.Y(mx), g.x1, g.Y(mx), C.vert, 2, 0.6, 8); trempes.forEach((d) => { if (d >= xm) S.ligne(g.X(d), g.y1, g.X(d), g.y0, '#A9DCFF', 3, 0.95, 8); });
      if (anc.length && anc[anc.length - 1][0] > xm) trace(S, vue(anc), ENCRE, 3, { alpha: 0.4, dash: 7 }); trace(S, vue(H).concat([[g.X(tr), g.Y(n)]]), C.vert, 5.5); c.restore(); trempes.forEach((d, e) => { if (d >= xm + 0.5 && (!e || d - trempes[e - 1] > 6)) S.texte('trempe', borne(g.X(d), g.x0 + 34 * k, g.x1 - 34 * k), g.y0 - 40 * k, 22, '#CDEEFF', 'center', false); }); g.point(tr, n, C.vert, 8);
    }
  };
}

/* Énergie des chocs : 10 °C de plus suffisent à doubler la part de chocs efficaces */
function boltz() {
  /* chaque choc est un point qui saute à la hauteur de son énergie (loi exponentielle de moyenne RT) ; part au-delà du seuil : exp(−Ea/RT), soit 5 sur 10 milliards à 25 °C */
  const R = 8.314e-3, EA = 53, T0 = 298, gT = glisse(5), part10 = (T) => 1e10 * Math.exp(-EA / R / T), alea = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const cols = [{ P: [], der: 0 }, { P: [], der: 0 }]; let tp = 0;
  return {
    alt: 'Deux foules de chocs, à 25 °C et à une température plus élevée : leur énergie moyenne est presque la même, mais les très rares chocs qui dépassent le seuil Ea sont deux fois plus nombreux pour 10 °C de plus', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'T', label: 'Température à droite', min: 278, max: 338, pas: 1, val: 308, fmt: (x) => (x - 273) + ' °C' }); S.bouton(S.groupe(), '+ 10 °C', () => S.regler('T', Math.min(338, S.v.T + 10))); },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, c = S.ctx, lg = large(S), T = gT(S.v.T, t), ml = (lg ? 60 : 44) * k, ec = (lg ? 190 : 84) * k, w = (z.w - ml - ec) / 2, tt = lg ? 1 : 0.8, haut = z.y + 44 * k * tt, bas = z.y + z.h - 8 * k, Y = (E) => bas - (bas - haut) * E / (EA * borne(1.42 + 0.3 * (560 - (bas - haut) / k) / 200, 1.42, 1.75)), ys = Y(EA); if (t < tp) cols.forEach((q) => { q.P = []; q.der = 0; }); tp = t;
      [[T0, C.pos], [T, C.orange]].forEach(([Tq, col], n) => {
        const x0 = z.x + ml + n * (w + ec), cx = x0 + w / 2, q = cols[n], N = Math.max(1, Math.round(part10(n ? S.v.T : T0)));
        const gf = c.createLinearGradient(0, haut, 0, ys); gf.addColorStop(0, 'rgba(255,240,86,.05)'); gf.addColorStop(1, 'rgba(255,240,86,.17)'); S.rect(x0, haut, w, ys - haut, gf); S.rect(x0, ys, w, bas - ys, encre(0.045));
        S.texte(Math.round(Tq - 273) + ' °C', cx, z.y + 18 * k * tt, 34 * tt, col, 'center', false);
        /* la foule : mêmes tirages des deux côtés, seule la température change */
        c.save(); c.beginPath(); c.rect(x0, haut, w, bas - haut); c.clip(); c.fillStyle = col; c.globalAlpha = 0.8; c.beginPath(); for (let i = 0; i < 300; i++) { const d = 0.9 + 0.7 * alea(i), v = t / d + alea(i + 500), m = Math.floor(v), u = v - m, E = -R * Tq * Math.log(1 - 0.9995 * alea(i * 3.7 + m * 17.3)), x = x0 + 5 * k + (w - 10 * k) * alea(i + 900 + m * 5.1), y = Y(E * 4 * u * (1 - u)) - 3.5 * k; c.moveTo(x + 3.5 * k, y); c.arc(x, y, 3.5 * k, 0, 7); } c.fill(); c.restore();
        /* énergie moyenne */
        const ym = Y(R * Tq); S.ligne(x0, ym, x0 + w, ym, '#fff', 2.4, 0.95);
        /* les chocs efficaces : lancés l'un après l'autre par-dessus le seuil */
        while (q.P.length > N) q.P.pop(); const att = N > 24 ? 0.03 : 0.14; if (q.P.length < N && t > (n ? 1.6 : 0.5) && t - q.der > att) { q.der = t; q.P.push(t); }
        const h0 = ys - 16 * k, h1 = haut + (lg ? 88 : 70) * k, r = (N > 30 ? 5.5 : 8) * k * (lg ? 1 : 0.85); q.P.forEach((ta, i) => { const u = part(t - ta, 0, 0.9), e = doux(u), x = x0 + w * (0.08 + 0.84 * ((0.5 + i * 0.618034) % 1)), yc = h0 + (h1 - h0) * (i < 12 ? (0.35 + i * 0.754878) % 1 : alea(i * 5.3 + 2)) + 3 * k * Math.sin(t * 2 + i * 1.7), y = bas + (yc - bas) * e; if (u < 1) { const g = c.createLinearGradient(0, y, 0, y + 120 * k); g.addColorStop(0, 'rgba(255,240,86,.8)'); g.addColorStop(1, 'rgba(255,240,86,0)'); c.fillStyle = g; c.fillRect(x - r * 0.45, y, r * 0.9, Math.min(120 * k, bas - y)); } lueur(S, x, y, r * 3.2, 'rgba(255,240,86,.55)', 1); S.disque(x, y, r, C.vit, '#fff', 1, 1.4); });
        const nb = q.P.filter((ta) => t - ta > 0.6).length; c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 8 * k; if (lg) S.morceaux([[String(nb), false, 0], [nb > 1 ? ' chocs efficaces' : ' choc efficace', false, 0]], cx, haut + 28 * k, 35, C.vit, 'center'); else S.texte(String(nb), cx, haut + 24 * k, 38, C.vit, 'center', false); S.texte('sur 10 milliards', cx, haut + (lg ? 62 : 53) * k, lg ? 22 : 17, encre(0.92), 'center', false); c.restore();
      });
      /* seuil et axe des énergies */
      const xa = z.x + ml - 12 * k, xf = z.x + z.w; S.ligne(xa, ys, xf, ys, '#fff', 3.4, 1, 11); S.ligne(xa, bas, xa, z.y + 34 * k, ENCRE, 2, 0.85); pointeAxe(S, xa, z.y + 34 * k, 0, -1); S.ligne(xa, bas, xf, bas, ENCRE, 2, 0.5); nomAxe(S, lg ? 'énergie du choc' : 'énergie', z.x, z.y + 12 * k, lg ? 21 : 17, encre(0.95), 'left'); S.morceaux([['E', true, 0], ['a', true, -1]], xa - 9 * k, ys, lg ? 34 : 28, '#fff', 'right');
      /* entre les deux foules : presque rien en bas, beaucoup en haut */
      const xm = z.x + ml + w + ec / 2, rap = part10(S.v.T) / part10(T0), dE = (T / T0 - 1) * 100, fin = part(t, 3.9, 4.5), cote = (y, txt, col, taille, leg) => { c.save(); c.globalAlpha = fin; c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 8 * k; S.texte(txt, xm, y, taille, col, 'center', false); if (leg) S.texte(leg, xm, y + taille * 0.95 * k, lg ? 21 : 14, encre(0.92), 'center', false); c.restore(); }, fl = (y, col) => S.fleche(xm - ec * 0.4, y, xm + ec * 0.4, y, col, 3.4);
      cote((haut + ys) / 2 - 26 * k, '× ' + (rap > 9.5 || Math.abs(rap - Math.round(rap)) < 0.06 ? fmt(rap, 0) : fmt(rap, 1)), C.vit, lg ? 62 : 36); if (fin) { c.save(); c.globalAlpha = fin; fl((haut + ys) / 2 + 22 * k, C.vit); fl(Y(R * T0) - 4 * k, '#fff'); c.restore(); } cote(Y(R * T0) - (lg ? 74 : 58) * k, (dE >= 0 ? '+ ' : '− ') + fmt(Math.abs(dE), 0) + ' %', '#fff', lg ? 36 : 25, 'en moyenne');
    }
  };
}
export const SCENES = { tangente, ordre1, chocs, boltz };
