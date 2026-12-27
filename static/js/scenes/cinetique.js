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
const calme = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
function chocs() {
  let P = [], F = [], H = [], anc = [], n = 0, t0 = 0, tr = 0, cle = '', audio = null, trempe = false; const EA = 5.2, FROID = 0.4;   /* température réduite (× 200 K) ; FROID : 80 K, l'azote liquide */
  let gel = null, tT = 0, Tav = 1.5, givre = null, gy = glisse(5), gm = glisse(3);   /* gel : date de la trempe, sur l'horloge de la scène ; tT : la même, sur l'axe du graphique */
  const init = (S) => { P = []; const m = S.v.a + S.v.b; for (let i = 0; i < m; i++) { const a = Math.random() * 6.283, v = Math.sqrt(-Math.log(1 - Math.random())) * 1.05; P.push({ x: Math.random(), y: Math.random(), u: v * Math.cos(a), v: v * Math.sin(a), g: i < S.v.a ? 0 : 1, r: 0 }); } if (H.length > 20) anc = H; H = [[0, 0]]; F = []; n = 0; tr = 0; gel = null; gy = glisse(5); gm = glisse(3); };
  /* une note par choc efficace, et rien pour les autres : ils sont si nombreux que leurs sons se fondraient en grésillement. Attaque et fin progressives, huit notes à la fois au plus, volume contenu par un compresseur */
  let sortie = null, voix = []; const GAMME = [523.25, 587.33, 659.26, 783.99, 880];
  const note = (ac, vers, f, t) => { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.13, t + 0.012); g.gain.setTargetAtTime(0, t + 0.012, 0.11); g.connect(vers); [[1, 1], [2, 0.18]].forEach((h) => { const o = ac.createOscillator(), q = ac.createGain(); o.frequency.value = f * h[0]; q.gain.value = h[1]; o.connect(q); q.connect(g); o.start(t); o.stop(t + 0.95); }); };
  /* souffle froid : bruit filtré qui s'assourdit, montée et descente lentes */
  const souffle = () => { try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); const d = 2, b = audio.createBuffer(1, audio.sampleRate * d, audio.sampleRate), x = b.getChannelData(0), q = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain(), u = audio.currentTime + 0.02; for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; q.buffer = b; f.type = 'lowpass'; f.frequency.setValueAtTime(3200, u); f.frequency.exponentialRampToValueAtTime(260, u + 1.7); g.gain.setValueAtTime(0, u); g.gain.linearRampToValueAtTime(0.1, u + 0.18); g.gain.linearRampToValueAtTime(0, u + 1.9); q.connect(f); f.connect(g); g.connect(audio.destination); q.start(u); } catch (e) { /* pas de son */ } };
  /* cristaux de givre : tiges et rameaux à 60°, poussant des parois vers l'intérieur ; segments [x1, y1, x2, y2, début, fin de pousse, épaisseur] */
  const cristaux = (w, h, k) => {
    let g = 4711; const al = () => (g = (g * 48271) % 2147483647) / 2147483647, L = [], tige = (x, y, a, l, d, e, n) => { const N = 4; let px = x, py = y; for (let i = 1; i <= N; i++) { const q = a + (al() - 0.5) * 0.16, nx = px + l / N * Math.cos(q), ny = py + l / N * Math.sin(q), d0 = d + (i - 1) / N * 0.45, d1 = d + i / N * 0.45; L.push([px, py, nx, ny, Math.min(0.95, d0), Math.min(1, d1), e * (1.15 - i / N * 0.7)]); if (n && i < N) [-1, 1].forEach((c) => { if (al() < 0.85) tige(nx, ny, q + c * Math.PI / 3, l * (0.42 - 0.07 * i) * (0.7 + 0.6 * al()), d1, e * 0.62, n - 1); }); px = nx; py = ny; } };
    const pas = 34 * k, bord = [[0, 0, 1, 0, Math.PI / 2, w], [0, h, 1, 0, -Math.PI / 2, w], [0, 0, 0, 1, 0, h], [w, 0, 0, 1, Math.PI, h]]; bord.forEach((b) => { for (let u = pas * 0.4; u < b[5]; u += pas * (0.6 + 0.8 * al())) { const coin = 1 + 1.1 * Math.pow(Math.abs(2 * u / b[5] - 1), 3); tige(b[0] + b[2] * u, b[1] + b[3] * u, b[4] + (al() - 0.5) * 0.9, (24 + 50 * al() * al()) * k * coin, 0.25 * al(), 2.5, 2); } }); return L;
  };
  const clic = () => { try { if (!audio) { audio = new (window.AudioContext || window.webkitAudioContext)(); sortie = audio.createDynamicsCompressor(); sortie.connect(audio.destination); } if (audio.state === 'suspended') audio.resume(); const t = audio.currentTime + 0.01; voix = voix.filter((v) => v > t); if (voix.length >= 8) return; voix.push(t + 0.45); note(audio, sortie, GAMME[n % 5], t); } catch (e) { /* pas de son */ } };
  return {
    alt: 'Des entités A et B se heurtent dans une enceinte ; seuls les chocs assez énergiques sont efficaces', auto: 1, duree: 3600, garder: 1, sansTemps: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'A', min: 10, max: 80, pas: 5, val: 40, fmt: (x) => String(x) }); S.curseur(S.groupe(), { cle: 'b', label: 'B', min: 10, max: 80, pas: 5, val: 40, fmt: (x) => String(x) }); S.curseur(S.groupe(), { cle: 'T', label: 'Température', min: FROID, max: 3, pas: 0.05, val: 1.5, fmt: (x) => Math.round(200 * x) + ' K' }); const q = S.groupe(); S.bouton(q, 'Trempe', () => { if (gel !== null || S.v.T <= FROID) return; Tav = S.v.T; trempe = true; S.regler('T', FROID); if (S.v.son) souffle(); }, 'Refroidissement brutal'); S.bouton(q, 'Recommencer', () => { if (gel !== null) S.regler('T', Tav); cle = ''; }); S.bascule(q, 'son', 'Son', false); },
    dessiner(S, t) {
      const [A, B] = deux(S, 0.64, 26), k = S.k, q = [S.v.a, S.v.b, S.v.T].join(); if (q !== cle) { cle = q; if (trempe) { trempe = false; gel = t; tT = tr; } else init(S); } const h = Math.min(A.h, A.w * 1.5), w = A.w, x0 = A.x, y0 = A.y + (A.h - h) / 2, rb = 9 * k, dt = borne(t - t0, 0, 0.05), vb = 0.19 * Math.max(w, h), g0 = gel === null ? 0 : t - gel, front = gel === null ? -1 : 1.12 * doux(part(g0, 0.05, 1.25)) - 0.06, frais = gel === null ? 0 : part(g0, 0.05, 1.3); t0 = t; tr += dt;
      /* chaque entité ralentit quand le front de froid, qui descend, l'atteint */
      P.forEach((p) => { p.T = gel === null ? S.v.T : Math.max(FROID, (p.T || Tav) - (p.y < front ? 5.5 * dt : 0)); });
      P.forEach((p) => { p.X = x0 + rb + p.x * (w - 2 * rb); p.Y = y0 + rb + p.y * (h - 2 * rb); }); if (dt) { P.forEach((p) => { const vq = vb * Math.sqrt(p.T); p.X += p.u * vq * dt; p.Y += p.v * vq * dt; if (p.X < x0 + rb || p.X > x0 + w - rb) { p.u = Math.abs(p.u) * (p.X < x0 + rb ? 1 : -1); p.X = borne(p.X, x0 + rb, x0 + w - rb); } if (p.Y < y0 + rb || p.Y > y0 + h - rb) { p.v = Math.abs(p.v) * (p.Y < y0 + rb ? 1 : -1); p.Y = borne(p.Y, y0 + rb, y0 + h - rb); } p.r = Math.max(0, p.r - dt); });
        for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], dx = b.X - a.X, dy = b.Y - a.Y, d2 = dx * dx + dy * dy; if (d2 > 4 * rb * rb || !d2) continue; const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, r = (a.u - b.u) * nx + (a.v - b.v) * ny; if (r <= 0) continue; a.u -= r * nx; a.v -= r * ny; b.u += r * nx; b.v += r * ny; if (a.g !== b.g && !a.r && !b.r && r * r * (a.T + b.T) / 2 > EA) { n++; a.r = b.r = 0.9; F.push([(a.X + b.X) / 2, (a.Y + b.Y) / 2, 0]); if (S.v.son) clic(); } } P.forEach((p) => { p.x = (p.X - x0 - rb) / (w - 2 * rb); p.y = (p.Y - y0 - rb) / (h - 2 * rb); }); if (tr - H[H.length - 1][0] > 0.12) { H.push([tr, n]); if (H.length > 9000) H.shift(); } }
      const c = S.ctx, choc = gel === null ? 0 : Math.max(0, 1 - g0 / 0.45); c.save(); if (choc && !calme) c.translate(Math.sin(t * 95) * 5 * k * choc, Math.cos(t * 81) * 4 * k * choc);
      S.rect(x0, y0, w, h, encre(0.04), encre(0.5), 10 * k);
      /* froid : l'enceinte bleuit derrière le front, le givre pousse sur les parois */
      if (gel !== null) {
        const yf = y0 + h * borne(front, 0, 1), gb = c.createLinearGradient(0, y0, 0, y0 + h); gb.addColorStop(0, 'rgba(120,200,255,.34)'); gb.addColorStop(1, 'rgba(60,130,220,.24)'); c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip(); c.fillStyle = gb; c.fillRect(x0, y0, w, yf - y0);
        const cg = [Math.round(w), Math.round(h)].join(); if (!givre || givre.cle !== cg) { givre = { cle: cg, L: cristaux(w, h, k), im: null }; } const pousse = part(g0, 0.35, 2.9), tr1 = (x, u) => { x.strokeStyle = '#E8F7FF'; x.lineCap = 'round'; [2.9, 2, 1.2].forEach((e, m) => { x.lineWidth = e * 0.8 * k; x.beginPath(); givre.L.forEach((q) => { if ((q[6] > 1.7 ? 0 : q[6] > 0.95 ? 1 : 2) !== m) return; const v = part(u, q[4], q[5]); if (v) { x.moveTo(q[0], q[1]); x.lineTo(q[0] + (q[2] - q[0]) * v, q[1] + (q[3] - q[1]) * v); } }); x.stroke(); }); };
        c.globalAlpha = 0.82; if (pousse < 1) { c.translate(x0, y0); tr1(c, pousse); c.translate(-x0, -y0); } else { if (!givre.im) { const m = document.createElement('canvas'), e = c.getTransform().a || 1; m.width = Math.ceil(w * e); m.height = Math.ceil(h * e); const x = m.getContext('2d'); x.scale(e, e); tr1(x, 1); givre.im = m; } c.drawImage(givre.im, x0, y0, w, h); } c.globalAlpha = 1;
        c.restore();
      }
      F = F.filter((f) => (f[2] += dt) < 0.6); F.forEach((f) => { const u = f[2] / 0.6; lueur(S, f[0], f[1], (20 + 46 * u) * k, 'rgba(255,240,86,.9)', 1 - u); });
      P.forEach((p) => { bille(S, p.X, p.Y, rb * (p.r ? 1.15 : 1), p.r ? C.vit : p.g ? C.orange : C.pos); if (gel !== null && p.T < Tav - 0.2) { const u = part(Tav - p.T, 0.2, Tav - FROID); S.disque(p.X, p.Y, rb * 1.02, 'rgba(226,245,255,.42)', '#EAF8FF', u, 2.2); } });
      if (gel !== null) {
        const yf = y0 + h * front; c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip();
        /* front : nappe de vapeur qui roule vers le bas, puis se dissipe au sol */
        const v = 1 - part(g0, 1.5, 3.2); if (v > 0) { for (let i = 0; i < 26; i++) { const a = i * 2.399, u = (i + 0.5) / 26, der = (i % 4) * 0.055, y = Math.min(y0 + h * 0.985, yf - der * h + 14 * k * Math.sin(t * 3 + a)); if (yf < y0 - 10 * k) break; lueur(S, x0 + w * u + 24 * k * Math.sin(t * 1.6 + a * 2), y, (52 + 30 * ((i * 7) % 5) / 4) * k, 'rgba(235,248,255,.62)', v * (0.75 - der * 6 * 0.28)); } const e = 1 - part(front, 0.94, 1.05); if (e > 0 && front > 0) { const gf = c.createLinearGradient(0, yf - 46 * k, 0, yf + 10 * k); gf.addColorStop(0, 'rgba(190,232,255,0)'); gf.addColorStop(0.8, 'rgba(235,250,255,.85)'); gf.addColorStop(1, 'rgba(255,255,255,0)'); c.globalAlpha = e; c.fillStyle = gf; c.fillRect(x0, yf - 46 * k, w, 56 * k); c.globalAlpha = 1; } }
        /* paillettes de glace */
        for (let i = 0; i < 34; i++) { const a = (i * 0.618) % 1, y = y0 + ((i * 0.377 + g0 * (0.03 + 0.02 * (i % 3))) % 1) * h; if (y > yf) continue; const s = Math.pow(Math.max(0, Math.sin(t * 2.2 + i * 1.9)), 6); if (s > 0.05) { const l = (5 + 4 * (i % 3)) * k * s, x = x0 + a * w; S.ligne(x - l, y, x + l, y, '#fff', 1.6, s); S.ligne(x, y - l, x, y + l, '#fff', 1.6, s); } }
        c.restore();
        /* la température s'effondre */
        const u = part(g0, 0.1, 1.25), fin = 1 - part(g0, 3.4, 4.2); if (fin > 0) { c.save(); c.globalAlpha = Math.min(1, g0 * 6) * fin; c.shadowColor = '#0B2A48'; c.shadowBlur = 22 * k; S.texte(Math.round(200 * (Tav + (FROID - Tav) * doux(u))) + ' K', x0 + w / 2, y0 + h / 2, large(S) ? 96 : 74, '#FFFFFF', 'center', false); c.restore(); }
        const ecl = Math.max(0, 1 - g0 / 0.3); if (ecl) S.rect(x0, y0, w, h, 'rgba(235,250,255,.9)', null, 10 * k, 0.75 * ecl * ecl);
        S.rect(x0, y0, w, h, null, '#CDEEFF', 10 * k, frais);
      }
      c.restore();
      /* graphique : l'axe du temps glisse et garde les 30 dernières secondes ; l'axe vertical suit la courbe */
      const xm = Math.max(0, tr - 30), av = (L, x) => { let u = 0, v = L.length - 1; while (u < v) { const m = (u + v + 1) >> 1; if (L[m][0] <= x) u = m; else v = m - 1; } return u; }, i0 = av(H, xm), bas = gy(xm > 0 ? H[i0][1] : 0, t), haut = anc.length ? anc[av(anc, xm + 30)][1] : 0, m = gm(Math.max(20, (Math.max(n, xm < anc.length * 0.12 ? haut : 0) - bas) * 1.15), t), pas = m > 400 ? 200 : m > 160 ? 100 : m > 80 ? 50 : m > 35 ? 20 : 10;
      const g = graphe(S, B, { xm, xM: xm + 30, ym: bas, yM: bas + m, px: 10, py: pas, fx: (v) => String(v), fy: (v) => String(v), nx: 't (s)', ny: 'chocs efficaces', cy: C.vit }), vue = (L) => L.slice(Math.max(0, av(L, xm)), av(L, xm + 30) + 1).map((v) => [g.X(v[0]), g.Y(v[1])]);
      c.save(); c.beginPath(); c.rect(g.x0, g.y1 - 6 * k, g.x1 - g.x0 + 4 * k, g.y0 - g.y1 + 8 * k); c.clip(); if (gel !== null && tr > tT) { const xg = g.X(Math.max(tT, xm)), xn = g.X(tr); S.rect(xg, g.y1, Math.max(0, xn - xg), g.y0 - g.y1, 'rgba(120,200,255,.16)'); if (tT >= xm) S.ligne(g.X(tT), g.y1, g.X(tT), g.y0, '#A9DCFF', 3, 0.95, 8); }
      trace(S, vue(anc), ENCRE, 3, { alpha: 0.35, dash: 7 }); trace(S, vue(H).concat([[g.X(tr), g.Y(n)]]), C.vit, 5.5); c.restore(); if (gel !== null && tT >= xm + 0.5) S.texte('trempe', borne(g.X(tT), g.x0 + 34 * k, g.x1 - 34 * k), g.y0 - 40 * k, 22, '#CDEEFF', 'center', false); g.point(tr, n, C.vit, 8);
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
