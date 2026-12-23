/* Modèles démographiques (terminale enseignement scientifique) : animations interactives et quiz.
   Socle : static/js/soleil/core.js. Données : static/js/tes/demographie-data.js (window.DEMO). Style : static/css/demographie.css.
   Une animation se place avec <div class="sw" data-w="nom" data-prevent-swipe></div>. */
(function () {
  'use strict';
  const S = window.Soleil, U = S.util, UI = S.ui, D = window.DEMO, TAU = U.TAU, fr = (v, d) => U.fr(Math.abs(v) < .5 * 10 ** -(d || 0) ? 0 : v, d || 0);
  const INK = '#eef1ff', MUT = '#a9b2d6', GOLD = '#ffd166', BLUE = '#5cc8ff', ROSE = '#ff6fb5', MINT = '#38f0c4', VIOL = '#a794ff', ORG = '#ffb36b', RED = '#ff7f8f', VERT = '#6fe3a0';

  /* ------------------------------------------------------------------ dessin */
  const txt = (g, s, x, y, c, t, al, w, halo) => U.rich(g, s, x, y, c || INK, t || 16, al || 'left', w || 400, halo);
  const ligne = (g, a, b, c, d, col, ep, tir) => { g.save(); g.strokeStyle = col; g.lineWidth = ep || 1; if (tir) g.setLineDash(tir); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); g.restore(); };
  const disque = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
  const boite = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const carte = (g, x, y, w, h, c, t, v, o) => { o = o || {}; boite(g, x, y, w, h, 12, 'rgba(255,255,255,.05)'); boite(g, x, y + 6, 4, h - 12, 2, c); txt(g, t, x + 18, y + 25, MUT, 15); txt(g, v, x + 18, y + 25 + (o.s || 28) + 8, c, o.s || 28, 'left', 800); if (o.n) txt(g, o.n, x + 18, y + h - 12, o.nc || MUT, 14); };
  const trace = (g, P, c, ep, tir) => { g.save(); if (tir) g.setLineDash(tir); g.strokeStyle = c; g.lineWidth = ep || 3; g.lineJoin = 'round'; g.beginPath(); P.forEach((p, i) => { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); g.restore(); };
  const aire = (g, P, y, c) => { if (!P.length) return; g.fillStyle = c; g.beginPath(); g.moveTo(P[0][0], y); P.forEach(p => g.lineTo(p[0], p[1])); g.lineTo(P[P.length - 1][0], y); g.fill(); };
  const serie = (a, b, p, f) => { const r = []; for (let x = a; x <= b + 1e-9; x += p) r.push(f(x)); return r; };
  const paragraphe = (g, s, x, y, larg, c, t, w, al) => { g.font = (w || 400) + ' ' + t + 'px Outfit, sans-serif'; U.couper(g, s, larg).forEach((l, i) => txt(g, l, x, y + i * t * 1.3, c, t, al, w)); };
  /** bonhomme : tête et buste, taille h, pied en (x, y) */
  const bonhomme = (g, x, y, h, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y - h * .8, h * .19, 0, TAU); g.fill(); g.beginPath(); g.roundRect(x - h * .23, y - h * .56, h * .46, h * .56, [h * .2, h * .2, h * .05, h * .05]); g.fill(); };
  const vers = (v, c, dt, k) => v + (c - v) * (1 - Math.exp(-dt * (k || 6)));
  const hasard = n => { let s = n; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  const mill = v => v >= 1000 ? fr(v / 1000, 2) + ' Md' : fr(v, v < 100 ? 1 : 0) + ' M'; // v en millions
  const enLettres = v => v >= 1000 ? fr(v / 1000, 1) + ' milliards' : fr(v) + ' millions';

  /** facteur annuel pour un taux en % : 2 -> « 1,02 », 0,86 -> « 1,0086 » */
  const fac = p => { let d = 2; while (d < 4 && Math.abs(p * 10 ** (d - 2) - Math.round(p * 10 ** (d - 2))) > 1e-6) d++; return fr(1 + p / 100, d); };

  /** repère : B = [x, y, largeur, hauteur], axes de x0 à x1 et de y0 à y1 */
  function repere(g, B, x0, x1, y0, y1, o) {
    o = o || {}; const X = v => B[0] + (v - x0) / (x1 - x0) * B[2], Y = v => B[1] + B[3] - (v - y0) / (y1 - y0) * B[3];
    boite(g, B[0] - (o.mg || 62), B[1] - 24, B[2] + (o.mg || 62) + 20, B[3] + 60, 18, 'rgba(6,10,36,.6)');
    for (let v = Math.ceil(y0 / o.py) * o.py; v <= y1 + 1e-9; v += o.py) { ligne(g, B[0], Y(v), B[0] + B[2], Y(v), 'rgba(255,255,255,.09)'); txt(g, o.fy ? o.fy(v) : fr(v), B[0] - 8, Y(v) + 4, MUT, 13, 'right'); }
    for (let v = Math.ceil(x0 / o.px) * o.px; v <= x1 + 1e-9; v += o.px) { ligne(g, X(v), B[1] + B[3], X(v), B[1] + B[3] + 5, MUT); txt(g, o.fx ? o.fx(v) : String(v), X(v), B[1] + B[3] + 20, MUT, 13, 'center'); }
    ligne(g, B[0], B[1] + B[3], B[0] + B[2] + 8, B[1] + B[3], 'rgba(255,255,255,.5)', 1.5); ligne(g, B[0], B[1] - 8, B[0], B[1] + B[3], 'rgba(255,255,255,.5)', 1.5);
    if (o.ty) txt(g, o.ty, B[0] + 8, B[1] - 6, MUT, 13); if (o.tx) txt(g, o.tx, B[0] + B[2] + 12, B[1] + B[3] - 8, MUT, 13, 'right');
    return { X, Y, inv: x => U.clamp(x0 + (x - B[0]) / B[2] * (x1 - x0), x0, x1) };
  }
  const coupe = (g, B, f) => { g.save(); g.beginPath(); g.rect(B[0] - 2, B[1] - 10, B[2] + 14, B[3] + 11); g.clip(); f(); g.restore(); };
  function curseur(g, B, x, t, c) { ligne(g, x, B[1] - 8, x, B[1] + B[3], c || GOLD, 2, [6, 4]); boite(g, x - 42, B[1] + B[3] + 6, 84, 20, 6, 'rgb(5,9,33)'); boite(g, x - 25, B[1] + B[3] + 5, 50, 22, 8, c || GOLD); txt(g, t, x, B[1] + B[3] + 21, '#0a0c20', 14, 'center', 800); }
  /** bouton lecture / pause */
  function lecture(row, t, avant) {
    const L = { on: false }, b = UI.btn(row, t, () => { if (L.on) L.stop(); else { if (avant) avant(); L.on = true; b.innerHTML = '❚❚ Pause'; } }, 'main'); L.stop = () => { L.on = false; b.innerHTML = t; }; return L;
  }

  /* ------------------------------------------------------------------ population mondiale continue, 1700-2100 (millions) */
  const AV = []; for (let i = 0; i < D.avant.length; i += 2) AV.push([D.avant[i], D.avant[i + 1]]); AV.push([1950, D.pop.monde[0]]);
  function monde(y) { if (y >= 1950) return an(D.pop.monde, y); let i = 0; while (AV[i + 1][0] < y) i++; const a = AV[i], b = AV[i + 1]; return a[1] * Math.pow(b[1] / a[1], (y - a[0]) / (b[0] - a[0])); }
  /** valeur interpolée d'une série annuelle qui commence en 1950 (ou en y0) */
  function an(s, y, y0) { const x = U.clamp(y - (y0 == null ? 1950 : y0), 0, s.length - 1), i = Math.min(s.length - 2, Math.floor(x)); return U.lerp(s[i], s[i + 1], x - i); }
  const taux = y => { const p = y < 1950 ? 8 : 1; return (Math.pow(monde(Math.min(2100, y + p / 2)) / monde(Math.max(1700, y - p / 2)), 1 / (Math.min(2100, y + p / 2) - Math.max(1700, y - p / 2))) - 1) * 100; };

  /* ====================================================== page de titre : la foule sous la courbe */
  S.register('hero-demo', root => {
    const st = S.stage(root, 900, 500), g = st.g, r = hasard(11), P = []; let tt = 0, acc = 1;
    while (P.length < 620) { const y = 1700 + r() * 400, p = r() * 10500; if (p < monde(y) - 90) P.push([y, p, 1.4 + 2 * r(), r() * 9]); }
    const X = y => (y - 1700) / 400 * 900, Y = p => 488 - p / 10500 * 440;
    return { frame(t, dt) {
      if (!st.fit()) return; tt += dt; acc += dt; if (acc < .033) return; acc = 0; const c = tt % 17, av = 1700 + 400 * U.ease(U.clamp(c / 9, 0, 1)); g.clearRect(0, 0, 900, 500); g.globalAlpha = U.smooth(17, 15.4, c);
      P.forEach(p => { const k = U.smooth(p[0], p[0] + 12, av); if (k) disque(g, X(p[0]), Y(p[1]) + 2 * Math.sin(tt * 1.4 + p[3]), p[2] * k, p[0] < 1950 ? 'rgba(92,200,255,.55)' : p[0] < 2025 ? 'rgba(56,240,196,.5)' : 'rgba(167,148,255,.5)'); });
      g.shadowColor = BLUE; g.shadowBlur = 14; if (av > 1702) trace(g, serie(1700, av, 2, y => [X(y), Y(monde(y))]), 'rgba(190,235,255,.8)', 3); g.shadowBlur = 0; disque(g, X(av), Y(monde(av)), 5, '#fff'); g.globalAlpha = 1;
    } };
  });

  /* ====================================================== compteur : la population mondiale en ce moment */
  S.register('compteur', root => {
    const st = S.stage(root, 900, 360), g = st.g, naiss = 132.4e6 / 31557600, deces = 63.1e6 / 31557600; let t0 = null, nn = 0, nd = 0, an_ = 0, ad = 0, B = [], r = Math.random;
    const now = () => { const d = new Date(), y = d.getUTCFullYear(), a = Date.UTC(y, 0, 1), f = (d - a) / (Date.UTC(y + 1, 0, 1) - a); return an(D.fin, y - 1 + f, 1949) * 1e6; };
    return { show() { t0 = null; }, frame(t, dt) {
      if (!st.fit()) return; if (t0 === null) { t0 = t; nn = nd = 0; B = []; } g.clearRect(0, 0, 900, 360); an_ += dt * naiss; ad += dt * deces;
      while (an_ > 1) { an_--; nn++; B.push({ x: 60 + r() * 780, y: 300, k: 0, n: 1 }); } while (ad > 1) { ad--; nd++; B.push({ x: 60 + r() * 780, y: 185, k: 0, n: 0 }); }
      B = B.filter(b => (b.k += dt / 2.6) < 1); B.forEach(b => { g.globalAlpha = Math.sin(Math.PI * b.k); disque(g, b.x, b.n ? 330 - 150 * b.k : 190 + 150 * b.k, 7, b.n ? MINT : ROSE); }); g.globalAlpha = 1;
      txt(g, 'Nous sommes environ', 450, 42, MUT, 20, 'center'); g.shadowColor = BLUE; g.shadowBlur = 26; txt(g, fr(Math.floor(now())), 450, 126, '#fff', 78, 'center', 800); g.shadowBlur = 0; txt(g, 'êtres humains sur Terre', 450, 164, MUT, 20, 'center');
      const s = Math.floor(t - t0); [[60, MINT, 'naissances', nn, '4 par seconde'], [560, ROSE, 'décès', nd, '2 par seconde']].forEach(c => { boite(g, c[0], 226, 280, 112, 16, 'rgba(10,14,44,.86)'); boite(g, c[0], 234, 4, 96, 2, c[1]); txt(g, fr(c[3]), c[0] + 24, 290, c[1], 50, 'left', 800); txt(g, c[2], c[0] + 128, 272, INK, 20, 'left', 600); txt(g, c[4], c[0] + 128, 298, MUT, 15); txt(g, 'depuis ' + s + ' s', c[0] + 24, 322, MUT, 14); });
      txt(g, '+ ' + fr(nn - nd), 450, 292, GOLD, 34, 'center', 800); txt(g, 'en ' + s + ' s', 450, 318, MUT, 15, 'center');
    } };
  });

  /* ====================================================== 01 · suite arithmétique, suite géométrique */
  S.register('duo', root => {
    const st = S.stage(root, 900, 380), g = st.g; let n = 0, v = 0; const row = UI.row(root);
    const br = UI.btn(row, '◂ Reculer', () => { n = Math.max(0, n - 1); }), b = UI.btn(row, 'Étape suivante ▸', () => { n = Math.min(5, n + 1); }, 'main'); UI.btn(row, '↺', () => { n = 0; }); const rd = UI.readout(root); let prec = -1;
    const F = [{ u: k => 3 * k + 2, c: BLUE, t: 'Suite arithmétique', f: 'u(n) = 2 + 3 × n', e: k => '+ 3' }, { u: k => .5 * Math.pow(2, k), c: RED, t: 'Suite géométrique', f: 'v(n) = 0,5 × 2^{n}', e: k => '× 2' }];
    return { frame(t, dt) {
      if (!st.fit()) return; v = vers(v, n, dt, 7); g.clearRect(0, 0, 900, 380); b.disabled = n === 5; br.disabled = !n;
      F.forEach((f, i) => {
        const B = [52 + i * 452, 74, 370, 260], R = repere(g, B, 0, 5.3, 0, 18, { mg: 42, px: 1, py: 2, tx: 'n' }); txt(g, f.t, B[0] - 34, 26, f.c, 21, 'left', 800); txt(g, f.f, B[0] + 382, 26, INK, 19, 'right', 600);
        if (i) trace(g, serie(0, v, .05, x => [R.X(x), R.Y(f.u(x))]), f.c + '66', 2, [5, 5]); else if (v > .02) ligne(g, R.X(0), R.Y(2), R.X(v), R.Y(f.u(v)), f.c + '66', 2, [5, 5]);
        for (let k = 0; k < n; k++) { const a = U.clamp(v - k, 0, 1), y = f.u(k), z = f.u(k + 1); if (a < .3) continue; g.globalAlpha = U.smooth(.3, 1, a); ligne(g, R.X(k), R.Y(y), R.X(k + 1), R.Y(y), MUT, 1.5, [4, 4]); ligne(g, R.X(k + 1), R.Y(y), R.X(k + 1), R.Y(z), GOLD, 3); if (z - y > 1.5) txt(g, f.e(k), R.X(k + 1) + 6, Math.min(R.Y((y + z) / 2) + 5, R.Y(0) - 5), GOLD, 15, 'left', 800, 'rgba(6,10,36,.9)'); g.globalAlpha = 1; }
        for (let k = 0; k <= n; k++) { disque(g, R.X(k), R.Y(f.u(k)), 6.5 * U.clamp(v - k + 1, 0, 1), f.c); if (k === n) txt(g, fr(f.u(k), f.u(k) % 1 ? 1 : 0), R.X(k) - 10, R.Y(f.u(k)) - 11, '#fff', 17, 'right', 800, 'rgba(6,10,36,.9)'); }
      });
      if (prec !== n) { prec = n; const w = F.map(f => [f.u(n - 1), f.u(n)]); rd.innerHTML = n ? `De l’étape ${n - 1} à l’étape ${n} : à gauche, on passe de ${fr(w[0][0])} à ${fr(w[0][1])} <b>(+ ${fr((w[0][1] / w[0][0] - 1) * 100)} %)</b> ; à droite, on gagne ${fr(w[1][1] - w[1][0], w[1][0] % 1 ? 1 : 0)} <b>(+ 100 %)</b>.` : 'À gauche, on ajoute 3 à chaque étape. À droite, on multiplie par 2.'; }
    } };
  });

  /* ====================================================== 01 · Jacquard : 2 % par an */
  S.register('jacquard', root => {
    const st = S.stage(root, 900, 390), g = st.g, B = [80, 34, 540, 296]; let n0 = 100, p = 2, a = 0, ym = 1000, tx = 0; const row = UI.row(root);
    UI.slider(row, { label: 'effectif initial', min: 50, max: 400, step: 10, value: 100, color: MINT, oninput: v => { n0 = v; } }); UI.slider(row, { label: 'taux', min: .5, max: 5, step: .1, value: 2, color: ROSE, fmt: v => fr(v, 1) + ' %', oninput: v => { p = v; } });
    const r2 = UI.row(root); [35, 70, 99].forEach(q => UI.btn(r2, 'après ' + q + ' ans', () => { tx = q; }));
    let R; const mv = x => { if (R && x < 650) tx = a = Math.round(R.inv(x)); }; S.pointer(st, { down: mv, drag: mv }); const rd = UI.readout(root); rd.innerHTML = 'Glisser sur la courbe, ou choisir une durée. Les marches dorées doublent la population.';
    return { frame(t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 390); a = vers(a, tx, dt, 5); if (Math.abs(a - tx) < .02) a = tx; const f = x => n0 * Math.pow(1 + p / 100, x), M = f(100) * 1.06; ym = Math.exp(vers(Math.log(ym), Math.log(M), dt, 8));
      let py = Math.pow(10, Math.floor(Math.log10(ym))); if (ym / py < 2) py /= 4; else if (ym / py < 5) py /= 2; R = repere(g, B, 0, 100, 0, ym, { px: 10, py, mg: 72, tx: 'années' }); const T = Math.log(2) / Math.log(1 + p / 100);
      coupe(g, B, () => {
        for (let k = 0; k * T < 100 && k < 9; k++) { const x = R.X(k * T), x2 = R.X((k + 1) * T), y = R.Y(n0 * 2 ** k), y2 = R.Y(n0 * 2 ** (k + 1)); ligne(g, x, y, x2, y, 'rgba(255,209,102,.6)', 2, [5, 5]); ligne(g, x2, y, x2, y2, 'rgba(255,209,102,.6)', 2, [5, 5]); if ((k + 1) * T < 100 && y - y2 > 16) txt(g, '× 2', x2 - 8, (y + y2) / 2 + 5, GOLD, 15, 'right', 800); }
        aire(g, serie(0, a, .5, x => [R.X(x), R.Y(f(x))]), R.Y(0), 'rgba(255,127,143,.16)'); trace(g, serie(0, 100, .5, x => [R.X(x), R.Y(f(x))]), RED, 3.5);
      }); curseur(g, B, R.X(a), String(Math.round(a))); disque(g, R.X(a), R.Y(f(a)), 7, '#fff');
      carte(g, 660, 12, 232, 108, RED, 'Après ' + Math.round(a) + ' ans', fr(f(a)), { n: 'individus' }); carte(g, 660, 132, 232, 108, MINT, 'L’effectif initial est multiplié', '× ' + fr(f(a) / n0, 2), { n: fac(p) + '^{' + Math.round(a) + '}', nc: INK }); carte(g, 660, 252, 232, 108, GOLD, 'Temps de doublement', fr(T, 1) + ' ans', { n: '70 ÷ ' + fr(p, 1) + ' ≈ ' + fr(70 / p) });
    } };
  });

  /* ====================================================== 01 · et en 2050 ? */
  S.register('an2050', root => {
    const st = S.stage(root, 900, 390), g = st.g, B = [76, 34, 540, 296]; let p = 2, a = 2050, on = false; const row = UI.row(root);
    const sl = UI.slider(row, { label: 'taux constant', min: 0, max: 2.5, step: .01, value: 2, color: RED, fmt: v => fr(v, 2) + ' %', oninput: v => { p = v; } }); UI.chips(row, [{ id: 'o', label: 'prévision de l’ONU', color: VIOL }], { multi: true, onchange: (i, v) => { on = v.length > 0; } }); UI.btn(row, 'taux de 2023', () => { sl.set(.88); p = .88; });
    let R; const mv = x => { if (R && x < 640) a = Math.max(2023, Math.round(R.inv(x))); }; S.pointer(st, { down: mv, drag: mv });
    return { frame() {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 390); R = repere(g, B, 1950, 2100, 0, 40, { px: 25, py: 10, mg: 66, ty: 'milliards d’habitants' }); const f = x => 8.092 * Math.pow(1 + p / 100, x - 2023);
      aire(g, serie(1950, 2023, 1, y => [R.X(y), R.Y(monde(y) / 1000)]), R.Y(0), 'rgba(92,200,255,.18)'); trace(g, serie(1950, 2023, 1, y => [R.X(y), R.Y(monde(y) / 1000)]), BLUE, 3.5); coupe(g, B, () => { trace(g, serie(2023, 2100, 1, y => [R.X(y), R.Y(f(y))]), RED, 3.5); if (on) trace(g, serie(2023, 2100, 1, y => [R.X(y), R.Y(monde(y) / 1000)]), VIOL, 3.5, [8, 5]); });
      txt(g, 'population réelle', R.X(1953), R.Y(7.5), BLUE, 15, 'left', 600); curseur(g, B, R.X(a), String(a)); disque(g, R.X(a), R.Y(Math.min(40, f(a))), 7, '#fff'); if (on) disque(g, R.X(a), R.Y(monde(a) / 1000), 6, VIOL);
      carte(g, 656, 12, 236, 108, RED, 'À ' + fr(p, 2) + ' % par an, en ' + a, fr(f(a), 1) + ' Md', { s: 32, n: '8,09 × ' + fac(p) + '^{' + (a - 2023) + '}', nc: INK });
      if (on) carte(g, 656, 132, 236, 108, VIOL, 'Prévision de l’ONU en ' + a, fr(monde(a) / 1000, 1) + ' Md', { s: 32, n: 'scénario médian' }); carte(g, 656, 252, 236, 108, GOLD, 'Taux de croissance réel', fr(taux(on ? a : 2023), 2) + ' %', { s: 32, n: on && a > 2023 ? 'prévu en ' + a : 'en 2023' });
    } };
  });

  /* ====================================================== 02 · Malthus : 25 ans par 25 ans */
  S.register('malthus', root => {
    const st = S.stage(root, 900, 400), g = st.g, B = [560, 44, 320, 200]; let k = 0, v = 0; const row = UI.row(root), br = UI.btn(row, '◂ 25 ans', () => { k = Math.max(0, k - 1); }), b = UI.btn(row, '25 ans plus tard ▸', () => { k = Math.min(5, k + 1); }, 'main'); const rd = UI.readout(root); let prec = -1;
    return { frame(t, dt) {
      if (!st.fit()) return; v = vers(v, k, dt, 7); if (Math.abs(v - k) < .003) v = k; g.clearRect(0, 0, 900, 400); b.disabled = k === 5; br.disabled = !k; const n = 2 ** k, s = k + 1;
      txt(g, String(1798 + 25 * k), 4, 42, GOLD, 42, 'left', 800); disque(g, 146, 24, 7, VERT); txt(g, 'nourris', 160, 30, INK, 16); disque(g, 240, 24, 7, RED); txt(g, 'sans subsistance', 254, 30, INK, 16); txt(g, 'une silhouette = 11 millions d’habitants', 146, 54, MUT, 14);
      const col = 8, h = n <= 8 ? 96 : n <= 16 ? 88 : 62, px = 58, nl = Math.ceil(n / col), y0 = 80 + h + Math.max(0, (270 - nl * (h + 8)) / 2);
      for (let i = 0; i < n; i++) { const neuf = k && i >= n / 2 ? U.smooth(0, 1, v - k + 1) : 1; g.globalAlpha = neuf; bonhomme(g, 34 + (i % col) * px, y0 + Math.floor(i / col) * (h + 8), h * (.6 + .4 * neuf), i < s ? VERT : RED); } g.globalAlpha = 1;
      const R = repere(g, B, 1798, 1923, 0, 360, { px: 25, py: 100, mg: 48, ty: 'millions' }), X = i => R.X(1798 + 25 * i);
      const P = serie(0, v, .04, i => [X(i), R.Y(11 * 2 ** i)]), Q = serie(0, v, .04, i => [X(i), R.Y(11 * (i + 1))]); if (v > .05) { g.fillStyle = 'rgba(255,127,143,.2)'; g.beginPath(); P.concat(Q.slice().reverse()).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.fill(); trace(g, P, RED, 3); trace(g, Q, VERT, 3); }
      for (let i = 0; i <= k; i++) { disque(g, X(i), R.Y(11 * 2 ** i), 5, RED); disque(g, X(i), R.Y(11 * (i + 1)), 5, VERT); } if (k > 3) { txt(g, 'population', X(k) - 14, R.Y(11 * n) + 4, RED, 15, 'right', 600); txt(g, 'subsistances', X(k) - 2, R.Y(11 * s) - 12, VERT, 15, 'right', 600, 'rgba(6,10,36,.9)'); }
      const pc = s / n * 100; boite(g, 512, 296, 388, 100, 12, 'rgba(255,255,255,.05)'); txt(g, 'Population', 528, 322, MUT, 15); txt(g, fr(11 * n) + ' M', 528, 352, RED, 25, 'left', 800); txt(g, 'Nourris', 658, 322, MUT, 15); txt(g, fr(11 * s) + ' M', 658, 352, VERT, 25, 'left', 800); txt(g, 'Part nourrie', 776, 322, MUT, 15); txt(g, fr(pc, pc % 1 ? 1 : 0) + ' %', 776, 352, GOLD, 25, 'left', 800);
      boite(g, 528, 370, 356, 12, 6, RED); boite(g, 528, 370, 356 * vers(1, pc / 100, 1, 9), 12, 6, VERT);
      if (prec !== k) { prec = k; rd.innerHTML = k ? `Population : ${fr(11 * n / 2)} <b>× 2</b> = ${fr(11 * n)} millions. Subsistances : ${fr(11 * k)} <b>+ 11</b> = ${fr(11 * s)} millions.` : 'En 1798, la Grande-Bretagne nourrit tout juste ses 11 millions d’habitants.'; }
    } };
  });

  /* ====================================================== 02 · ce qui s'est vraiment passé */
  S.register('anglais', root => {
    const GB = [10.5, 12, 14.1, 16.3, 18.5, 20.8, 23.1, 26.1, 29.7, 33, 37, 40.8, 42.8], st = S.stage(root, 900, 380), g = st.g, B = [76, 34, 560, 286]; let z = 0, zc = 0, n = 0; const row = UI.row(root);
    const L = lecture(row, '▶ Dérouler les recensements', () => { n = 0; }); UI.chips(row, [{ id: 'z', label: 'agrandir le bas' }], { multi: true, onchange: (i, v) => { zc = v.length; } });
    return { hide() { L.stop(); }, frame(t, dt) {
      if (!st.fit()) return; if (L.on) { n = Math.min(13, n + dt * 3); if (n >= 13) L.stop(); } z = vers(z, zc, dt, 6); g.clearRect(0, 0, 900, 380); const ym = U.lerp(380, 80, z), R = repere(g, B, 1795, 1925, 0, ym, { px: 25, py: z > .5 ? 20 : 100, mg: 66, ty: 'millions d’habitants' }), m = Math.floor(n);
      coupe(g, B, () => { trace(g, serie(1798, 1925, 1, y => [R.X(y), R.Y(11 * 2 ** ((y - 1798) / 25))]), RED, 3); trace(g, serie(1798, 1925, 1, y => [R.X(y), R.Y(11 + 11 * (y - 1798) / 25)]), VERT, 3); GB.forEach((p, i) => { if (i < n) disque(g, R.X(1801 + 10 * i), R.Y(p), 6.5 * U.clamp(n - i, 0, 1), GOLD); }); });
      carte(g, 664, 12, 228, 104, RED, 'Malthus pour 1923', '352 millions', { n: 'population si rien ne l’arrête' }); carte(g, 664, 128, 228, 104, VERT, 'Subsistances selon Malthus', '66 millions', { n: 'habitants nourris' }); if (m) carte(g, 664, 244, 228, 104, GOLD, 'Recensement de ' + (1791 + 10 * m), fr(GB[m - 1], 1) + ' millions', { n: 'Grande-Bretagne' });
    } };
  });

  /* ====================================================== 02 · la malnutrition a reculé */
  S.register('faim', root => {
    const A = { 1960: [3000, 2000], 2000: [6000, 800], 2024: [8160, 673] }, st = S.stage(root, 900, 370), g = st.g; let q = '1960', n = 60, m = 40; const row = UI.row(root); UI.chips(row, Object.keys(A).map(k => ({ id: k, label: k })), { value: q, onchange: i => { q = i; } });
    return { frame(t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 370); const a = A[q]; n = vers(n, a[0] / 50, dt, 5); m = vers(m, a[1] / 50, dt, 5); txt(g, 'une silhouette = 50 millions d’humains', 4, 20, MUT, 15);
      for (let i = 0; i < 164; i++) { const k = U.clamp(n - i, 0, 1); if (k <= 0) continue; const c = i % 21, l = Math.floor(i / 21), e = U.clamp(m - i, 0, 1); g.globalAlpha = k; bonhomme(g, 16 + c * 28.6, 70 + l * 42, 36, U.rgb([U.lerp(92, 255, e), U.lerp(200, 127, e), U.lerp(255, 143, e)])); } g.globalAlpha = 1;
      carte(g, 640, 12, 252, 104, BLUE, 'Population mondiale', enLettres(a[0]), { s: 26, n: 'en ' + q }); carte(g, 640, 128, 252, 104, RED, 'Souffrent de malnutrition', enLettres(a[1]), { s: 26 }); carte(g, 640, 244, 252, 104, GOLD, 'Soit une part de', fr(a[1] / a[0] * 100, q === '1960' ? 0 : 1) + ' %', { s: 34 });
    } };
  });

  /* ====================================================== 03 · Japon : le nuage de points, puis l'ajustement */
  const JAP = [44.8, 47, 50.7, 53.4, 55.9, 59.7, 64.5, 69.3, 73.1, 72.4, 83.6, 87.9, 92.5, 98.8, 104.7, 111.9, 116.8, 120.8, 123.5, 125.6, 126.9, 127.4, 128.6];
  S.register('japon', root => {
    const st = S.stage(root, 900, 390), g = st.g, B = [70, 34, 800, 300]; let n = 0, s = -1; const row = UI.row(root), L = lecture(row, '▶ Placer les points', () => { if (n >= 23) n = 0; }); UI.btn(row, 'Tous les points', () => { n = 23; L.stop(); }); const rd = UI.readout(root); let R;
    const mv = x => { if (R) s = U.clamp(Math.round((R.inv(x) - 1900) / 5), 0, 22); }; S.pointer(st, { down: mv, drag: mv, move: mv, leave: () => { s = -1; } });
    return { hide() { L.stop(); }, frame(t, dt) {
      if (!st.fit()) return; if (L.on) { n = Math.min(23, n + dt * 4); if (n >= 23) L.stop(); } g.clearRect(0, 0, 900, 390); R = repere(g, B, 1897, 2013, 0, 140, { px: 10, py: 20, mg: 56, ty: 'millions d’habitants' });
      const i = s >= 0 && s < n ? s : L.on ? Math.floor(n) - 1 : -1; if (i >= 0) { const x = R.X(1900 + 5 * i), y = R.Y(JAP[i]); ligne(g, B[0], y, x, y, GOLD, 1.5, [5, 5]); ligne(g, x, y, x, R.Y(0), GOLD, 1.5, [5, 5]); txt(g, fr(JAP[i], 1), x - 12, y - 14, GOLD, 22, 'right', 800, 'rgba(6,10,36,.9)'); }
      JAP.forEach((p, k) => { if (k < n) disque(g, R.X(1900 + 5 * k), R.Y(p), 6.5 * U.clamp((n - k) * 2, 0, 1), k === i ? GOLD : ROSE); }); rd.innerHTML = i > 0 ? `De ${1895 + 5 * i} à ${1900 + 5 * i} : ${JAP[i] >= JAP[i - 1] ? '+' : '−'} ${fr(Math.abs(JAP[i] - JAP[i - 1]), 1)} millions, soit un taux annuel de <b>${fr((Math.pow(JAP[i] / JAP[i - 1], .2) - 1) * 100, 1)} %</b>.` : 'Un recensement tous les cinq ans, de 1900 à 2010.';
    } };
  });
  S.register('ajuste', root => {
    const st = S.stage(root, 900, 390), g = st.g, B = [70, 34, 560, 296], q0 = Math.pow(116.8 / 83.6, 1 / 30); let q = 1.005, a = 1973, f = 0, fc = 0; const row = UI.row(root);
    const sl = UI.slider(row, { label: 'raison q', min: 1, max: 1.025, step: .0002, value: 1.005, color: MINT, dec: 4, w: 4, oninput: v => { q = v; } }); UI.btn(row, 'faire passer par 1980', () => { q = q0; sl.set(q0); }); UI.chips(row, [{ id: 'f', label: 'jusqu’en 2010', color: ROSE }], { multi: true, onchange: (i, v) => { fc = v.length; } });
    let R; const mv = x => { if (R && x < 650) a = Math.round(U.clamp(R.inv(x), 1950, fc ? 2010 : 1980)); }; S.pointer(st, { down: mv, drag: mv }); const rd = UI.readout(root);
    return { frame(t, dt) {
      if (!st.fit()) return; f = vers(f, fc, dt, 5); if (!fc) a = Math.min(a, 1980); g.clearRect(0, 0, 900, 390); const x1 = U.lerp(1982, 2012, f), y1 = U.lerp(130, 175, f); R = repere(g, B, 1948, x1, U.lerp(70, 60, f), y1, { px: f > .5 ? 10 : 5, py: f > .5 ? 20 : 10, mg: 56, ty: 'millions d’habitants' }); const m = x => 83.6 * Math.pow(q, x - 1950), i = (a - 1900) / 5, reel = U.lerp(JAP[Math.floor(i)], JAP[Math.min(22, Math.floor(i) + 1)], i % 1);
      coupe(g, B, () => { trace(g, serie(1950, 1980, .5, x => [R.X(x), R.Y(m(x))]), MINT, 3.5); if (f > .05) trace(g, serie(1980, 2010, .5, x => [R.X(x), R.Y(m(x))]), MINT, 3, [8, 5]); JAP.forEach((p, k) => { const y = 1900 + 5 * k; if (k < 10 || y > x1) return; if (Math.abs(m(y) - p) > .8) ligne(g, R.X(y), R.Y(p), R.X(y), R.Y(m(y)), 'rgba(255,127,143,.7)', 2); disque(g, R.X(y), R.Y(p), 6.5, ROSE); }); });
      curseur(g, B, R.X(a), String(a)); disque(g, R.X(a), R.Y(U.clamp(m(a), 60, y1)), 7, '#fff'); let e = 0, nb = 0; JAP.forEach((p, k) => { const y = 1900 + 5 * k; if (y >= 1950 && y <= (fc ? 2010 : 1980)) { e += Math.abs(m(y) - p); nb++; } });
      carte(g, 652, 12, 240, 108, MINT, 'Modèle en ' + a, fr(m(a), 1) + ' M', { n: '83,6 × ' + fr(q, 4) + '^{' + (a - 1950) + '}', nc: INK }); carte(g, 652, 132, 240, 108, ROSE, a % 5 ? 'Réalité (entre 2 points)' : 'Réalité', (a % 5 ? '≈ ' : '') + fr(reel, a % 5 ? 0 : 1) + ' M', { n: 'recensements' }); carte(g, 652, 252, 240, 108, e / nb < 1.7 ? VERT : RED, 'Écart moyen aux points', fr(e / nb, 1) + ' M', { n: e / nb < 1.7 ? 'le modèle colle bien' : fc ? 'le modèle décroche' : 'à améliorer' });
      rd.innerHTML = fc ? 'Le taux du Japon n’est pas resté constant après 1980 : l’exponentielle s’envole <b>sans lui</b>.' : 'Régler la raison q pour que la courbe passe au plus près des points.';
    } };
  });

  /* ====================================================== quiz en rafale */
  function rafale(root, items, choix) {
    let i = 0, rep = []; const box = S.el('div', 'raf'); root.appendChild(box); const T = U.typo;
    const points = () => items.map((_, k) => `<i class="${rep[k] === undefined ? '' : rep[k] ? 'ok' : 'ko'}${k === i ? ' cur' : ''}"></i>`).join('');
    const bouton = (p, h, c, f) => { const b = S.el('button', c, h); b.type = 'button'; b.addEventListener('click', e => { e.stopPropagation(); f(b); }); ['keydown', 'keyup'].forEach(k => b.addEventListener(k, e => e.stopPropagation())); p.appendChild(b); return b; };
    function question() {
      const it = items[i]; box.innerHTML = ''; box.append(S.el('div', 'raf-n', (i + 1) + ' / ' + items.length), S.el('div', 'raf-q', '<div>' + T(it.q) + '</div>')); const r = S.el('div', 'raf-b'), ex = S.el('div', 'raf-e', T(it.e)), f = S.el('div', 'raf-f'), pts = S.el('div', 'raf-pts', points()), bs = {}; let nx;
      choix.forEach(c => { bs[c.id] = bouton(r, c.label, 'raf-c', b => { if (!nx.hidden) return; rep[i] = c.id === it.r; b.classList.add(rep[i] ? 'ok' : 'ko'); bs[it.r].classList.add('ok'); Object.values(bs).forEach(x => { x.disabled = true; }); ex.classList.add('vu'); nx.hidden = false; pts.innerHTML = points(); }); bs[c.id].style.setProperty('--c', c.color); });
      f.append(pts); nx = bouton(f, i === items.length - 1 ? 'Bilan ▸' : 'Suivant ▸', 'raf-s', () => { if (i === items.length - 1) bilan(); else { i++; question(); } }); nx.hidden = true; box.append(r, ex, f);
    }
    function bilan() { const s = rep.filter(Boolean).length; i = -1; box.innerHTML = ''; box.append(S.el('div', 'raf-score', `<b>${s}</b> / ${items.length}`), S.el('div', 'raf-pts', points()), S.el('div', 'raf-q', s === items.length ? 'Sans faute !' : s >= items.length * .7 ? 'Bien vu.' : 'À rejouer ?')); const f = S.el('div', 'raf-f milieu'); bouton(f, '↺ Recommencer', 'raf-s', () => { i = 0; rep = []; question(); }); box.append(f); }
    question(); return {};
  }
  S.register('obstacles', root => rafale(root, [
    { q: 'Une famine.', r: 'd', e: 'Elle supprime des vies déjà commencées : l’obstacle est <b>destructif</b>.' },
    { q: 'Se marier plus tard.', r: 'p', e: 'Moins d’années fécondes en couple, donc moins de naissances. C’était, aux yeux de Malthus, le remède par excellence.' },
    { q: 'La contraception.', r: 'p', e: 'Elle évite des naissances : l’obstacle est <b>privatif</b>.' },
    { q: 'La peste noire de 1347-1352.', r: 'd', e: 'Elle emporta sans doute entre un tiers et la moitié des Européens.' },
    { q: 'Des études plus longues pour les filles.', r: 'p', e: 'Partout où les filles étudient plus longtemps, elles ont moins d’enfants, et plus tard.' },
    { q: 'La Seconde Guerre mondiale au Japon.', r: 'd', e: 'Environ 3 millions de morts : c’est le creux de 1945. Mais la guerre a <b>aussi</b> évité des naissances, en séparant les couples.' },
    { q: 'La baisse de la mortalité des enfants.', r: 'p', e: 'Surprenant, mais vrai : quand les enfants survivent, les parents en ont moins. Au départ, pourtant, la population augmente.' }
  ], [{ id: 'p', label: 'Obstacle privatif', color: BLUE }, { id: 'd', label: 'Obstacle destructif', color: RED }]));

  /* ====================================================== 03 · Verhulst : le taux diminue quand la population augmente */
  S.register('verhulst', root => {
    const st = S.stage(root, 900, 390), g = st.g; let u0 = 100, r = .02, a = 1e-4, b = 300, n = 60, H = 200; const row = UI.row(root), L = lecture(row, '▶ Faire grandir', () => { if (n >= H) n = 0; });
    UI.slider(row, { label: 'u(0)', min: 10, max: 900, step: 10, value: 100, color: GOLD, oninput: v => { u0 = v; } }); UI.slider(row, { label: 'r', min: 0, max: .05, step: .005, value: .02, color: ROSE, fmt: v => fr(v * 100, 1) + ' %', oninput: v => { r = v; } });
    const r2 = UI.row(root); UI.slider(r2, { label: 'a (freinage)', min: .00005, max: .0003, step: .00005, value: .0001, color: RED, dec: 5, w: 4.4, oninput: v => { a = v; } }); UI.slider(r2, { label: 'b (décrochage)', min: 0, max: 600, step: 50, value: 300, color: VIOL, oninput: v => { b = v; } }); UI.btn(r2, '↺ énoncé', () => { root.dispatchEvent(new Event('raz')); }); let sls = r2; root.addEventListener('raz', () => { const I = root.querySelectorAll('input'); [[0, 100], [1, .02], [2, .0001], [3, 300]].forEach(c => { I[c[0]].value = c[1]; I[c[0]].dispatchEvent(new Event('input')); }); });
    return { hide() { L.stop(); }, frame(t, dt) {
      if (!st.fit()) return; if (L.on) { n = Math.min(H, n + dt * 28); if (n >= H) L.stop(); } g.clearRect(0, 0, 900, 390); const u = [u0], tx = v => r - a * (v - b), K = b + r / a; for (let i = 0; i < H; i++) u.push(Math.max(0, u[i] * (1 + tx(u[i])))); const M = 1000, v = an(u, n, 0);
      const B = [64, 34, 470, 296], R = repere(g, B, 0, H, 0, M, { px: 25, py: 200, mg: 54, ty: 'u(n)', tx: 'n' }), Q = [612, 34, 268, 296], T = repere(g, Q, 0, M, -.04, .08, { px: 250, py: .02, mg: 48, fy: w => fr(w * 100) + ' %', ty: 'taux de croissance', tx: 'u' });
      coupe(g, B, () => { if (tx(u0) > 0) trace(g, serie(0, n, 1, i => [R.X(i), R.Y(u0 * Math.pow(1 + tx(u0), i))]), RED, 2, [6, 5]); if (K < M) ligne(g, B[0], R.Y(K), B[0] + B[2], R.Y(K), MINT, 2, [8, 5]); trace(g, serie(0, Math.floor(n), 1, i => [R.X(i), R.Y(u[i])]).concat([[R.X(n), R.Y(v)]]), GOLD, 4); }); disque(g, R.X(n), R.Y(Math.min(M, v)), 8, '#fff'); if (K < M) txt(g, 'limite : ' + fr(K), B[0] + B[2] - 4, R.Y(K) - 9, MINT, 16, 'right', 800, 'rgba(6,10,36,.9)');
      coupe(g, Q, () => { ligne(g, T.X(0), T.Y(0), T.X(M), T.Y(0), 'rgba(255,255,255,.55)', 1.5); ligne(g, T.X(0), T.Y(tx(0)), T.X(M), T.Y(tx(M)), ROSE, 3.5); ligne(g, T.X(v), T.Y(0), T.X(v), T.Y(tx(v)), tx(v) >= 0 ? GOLD : RED, 5); disque(g, T.X(K), T.Y(0), 7, MINT); }); disque(g, T.X(Math.min(M, v)), T.Y(U.clamp(tx(v), -.04, .08)), 8, '#fff');
      txt(g, 'u = ' + fr(v), B[0] + 14, 58, GOLD, 22, 'left', 800, 'rgba(6,10,36,.9)'); txt(g, 'n = ' + fr(n), B[0] + 14, 82, MUT, 16, 'left', 600, 'rgba(6,10,36,.9)'); txt(g, fr(tx(v) * 100, 1) + ' %', Q[0] + Q[2] - 4, 64, tx(v) >= 0 ? GOLD : RED, 24, 'right', 800); txt(g, 'on grandit', Q[0] + Q[2] - 4, T.Y(.006), VERT, 14, 'right', 600); txt(g, 'on diminue', Q[0] + 10, T.Y(-.0105), RED, 14, 'left', 600);
    } };
  });

  /* ====================================================== 03 · le Japon, suite et suite */
  S.register('japon2', root => {
    const st = S.stage(root, 900, 390), g = st.g, B = [70, 34, 560, 300]; let a = 2024, R; const row = UI.row(root), L = lecture(row, '▶ 1900 → 2100', () => { a = 1900; }); const mv = x => { if (R && x < 650) { a = Math.round(R.inv(x)); L.stop(); } }; S.pointer(st, { down: mv, drag: mv }); const rd = UI.readout(root); rd.innerHTML = 'Glisser sur la courbe pour changer d’année.';
    const pj = y => y >= 1950 ? an(D.pop.japon, y) : U.lerp(JAP[Math.floor((y - 1900) / 5)], y >= 1945 ? U.lerp(JAP[9], D.pop.japon[0], 1) : JAP[Math.floor((y - 1900) / 5) + 1], ((y - 1900) / 5) % 1);
    return { hide() { L.stop(); }, frame(t, dt) {
      if (!st.fit()) return; if (L.on) { a = Math.min(2100, a + dt * 26); if (a >= 2100) L.stop(); } g.clearRect(0, 0, 900, 390); R = repere(g, B, 1900, 2100, 0, 140, { px: 25, py: 20, mg: 56, ty: 'millions d’habitants' }); const y = Math.round(a);
      aire(g, serie(1900, Math.min(a, 2024), 1, x => [R.X(x), R.Y(pj(x))]), R.Y(0), 'rgba(255,111,181,.16)'); trace(g, serie(1900, 2024, 1, x => [R.X(x), R.Y(pj(x))]), ROSE, 3.5); trace(g, serie(2024, 2100, 1, x => [R.X(x), R.Y(pj(x))]), ROSE, 3, [7, 5]); curseur(g, B, R.X(a), String(y)); disque(g, R.X(a), R.Y(pj(a)), 7, '#fff');
      carte(g, 652, 12, 240, 104, ROSE, 'Population du Japon', fr(pj(y), 1) + ' M', { n: y > 2023 ? 'projection de l’ONU' : 'en ' + y }); if (y >= 1950) { const f = an(D.tfr.japon, y), n = an(D.cbr.japon, y) - an(D.cdr.japon, y); carte(g, 652, 126, 240, 104, f < 2.1 ? RED : VERT, 'Enfants par femme', fr(f, 2), { n: 'seuil de renouvellement : 2,1' }); carte(g, 652, 240, 240, 104, n < 0 ? RED : VERT, 'Naissances − décès', (n > 0 ? '+ ' : '− ') + fr(Math.abs(n), 1) + ' ‰', { n: 'pour 1 000 habitants par an' }); }
    } };
  });

  /* ====================================================== 04 · population et taux de croissance du monde */
  S.register('taux', root => {
    const st = S.stage(root, 900, 400), g = st.g, B = [70, 30, 560, 180], Q = [70, 262, 560, 100]; let a = 1700, tx = 1963, R; const row = UI.row(root), L = lecture(row, '▶ 1700 → 2100', () => { a = 1700; }); [1850, 1963, 2024, 2084].forEach(y => UI.btn(row, String(y), () => { L.stop(); tx = y; }));
    a = 1963; const mv = x => { if (R && x < 650) { L.stop(); tx = a = Math.round(R.inv(x)); } }; S.pointer(st, { down: mv, drag: mv });
    return { hide() { L.stop(); }, frame(t, dt) {
      if (!st.fit()) return; if (L.on) { a = tx = Math.min(2100, a + dt * 40); if (a >= 2100) L.stop(); } else { a = vers(a, tx, dt, 6); if (Math.abs(a - tx) < .1) a = tx; } g.clearRect(0, 0, 900, 400); R = repere(g, B, 1700, 2100, 0, 11, { px: 50, py: 2, mg: 56, ty: 'milliards d’habitants', fx: () => '' }); const T = repere(g, Q, 1700, 2100, -.3, 2.5, { px: 50, py: 1, mg: 56, fy: v => fr(v) + ' %', ty: 'taux de croissance annuel' });
      const P = (s, e) => serie(s, e, 1, y => [R.X(y), R.Y(monde(y) / 1000)]), W = (s, e) => serie(s, e, 1, y => [T.X(y), T.Y(taux(y))]); aire(g, P(1700, Math.min(a, 2100)), R.Y(0), 'rgba(92,200,255,.2)'); trace(g, P(1700, 2024), BLUE, 3.5); trace(g, P(2024, 2100), VIOL, 3, [7, 5]); trace(g, W(1700, 2024), ROSE, 3); trace(g, W(2024, 2100), ROSE, 2.5, [6, 5]);
      ligne(g, R.X(a), 24, R.X(a), 362, GOLD, 2, [6, 4]); boite(g, R.X(a) - 25, 222, 50, 22, 8, GOLD); txt(g, String(Math.round(a)), R.X(a), 238, '#0a0c20', 14, 'center', 800); disque(g, R.X(a), R.Y(monde(a) / 1000), 7, '#fff'); disque(g, T.X(a), T.Y(taux(a)), 6, '#fff'); const k = taux(a);
      carte(g, 652, 12, 240, 112, BLUE, 'Population', fr(monde(a) / 1000, 2) + ' Md', { n: a > 2024 ? 'projection de l’ONU' : a < 1950 ? 'estimation' : '' }); carte(g, 652, 136, 240, 112, ROSE, 'Taux de croissance', fr(k, 2) + ' %', { n: Math.abs(monde(a) * k) < 50 ? 'autant de décès que de naissances' : 'soit ' + (k < 0 ? '− ' : '+ ') + fr(Math.abs(monde(a) * k / 100)) + ' millions par an' }); carte(g, 652, 260, 240, 112, GOLD, 'À ce taux, on double en', k > .05 ? fr(70 / k) + ' ans' : 'plus jamais', { s: 27, n: k > .05 ? '70 ÷ ' + fr(k, 2) : '' });
    } };
  });

  /* ====================================================== 04 · la transition démographique */
  S.register('transition', root => {
    const st = S.stage(root, 900, 390), g = st.g, B = [64, 34, 560, 296], NOM = { schema: 'Le schéma', france: 'France', japon: 'Japon', inde: 'Inde', chine: 'Chine', niger: 'Niger' }; let q = 'schema', a = 30, R; const row = UI.row(root), L = lecture(row, '▶ Dérouler', () => { a = q === 'schema' ? 0 : 1950; }); UI.chips(row, Object.keys(NOM).map(k => ({ id: k, label: NOM[k] })), { value: q, onchange: i => { q = i; a = i === 'schema' ? 30 : 2000; } });
    const mv = x => { if (R && x < 640) { L.stop(); a = R.inv(x); } }; S.pointer(st, { down: mv, drag: mv }); const rd = UI.readout(root); let dit = '';
    const N = x => 40 - 28 * U.smooth(42, 84, x), M = x => 38 + 2.5 * Math.sin(x * 1.3) * U.smooth(22, 12, x) - 27 * U.smooth(16, 60, x);
    const PH = ['Avant : on naît beaucoup, on meurt beaucoup. La population <b>stagne</b>.', 'La mort recule (eau, vaccins, nourriture), les naissances non : la population <b>explose</b>.', 'Les familles ont de moins en moins d’enfants : la croissance <b>ralentit</b>.', 'Après : on naît peu, on meurt peu. La population <b>se stabilise</b>, plus nombreuse.'];
    return { hide() { L.stop(); }, frame(t, dt) {
      if (!st.fit()) return; const sc = q === 'schema', x0 = sc ? 0 : 1950, x1 = sc ? 100 : 2100; if (L.on) { a = Math.min(x1, a + dt * (sc ? 9 : 14)); if (a >= x1) L.stop(); } g.clearRect(0, 0, 900, 390); R = repere(g, B, x0, x1, 0, sc ? 50 : 60, { px: sc ? 200 : 25, py: 10, mg: 50, ty: 'pour 1 000 habitants et par an', fx: sc ? () => '' : null }); const n = sc ? N : y => an(D.cbr[q], y), m = sc ? M : y => an(D.cdr[q], y);
      const PN = serie(x0, x1, sc ? .5 : 1, x => [R.X(x), R.Y(n(x))]), PM = serie(x0, x1, sc ? .5 : 1, x => [R.X(x), R.Y(m(x))]);
      for (let i = 0; i < PN.length - 1; i++) { const d = PM[i][1] - PN[i][1]; g.fillStyle = d > 0 ? 'rgba(56,240,196,.2)' : 'rgba(255,127,143,.32)'; g.beginPath(); g.moveTo(PN[i][0], PN[i][1]); g.lineTo(PN[i + 1][0] + .5, PN[i + 1][1]); g.lineTo(PM[i + 1][0] + .5, PM[i + 1][1]); g.lineTo(PM[i][0], PM[i][1]); g.fill(); }
      if (sc) { let p = 12; const PP = PN.map((c, i) => { p *= 1 + (n(i / 2) - m(i / 2)) / 1000 * 1.35; return [c[0], p]; }), px = PP[PP.length - 1][1]; PP.forEach(c => { c[1] = R.Y(c[1] / px * 46); }); trace(g, PP, GOLD, 2.5, [7, 5]); txt(g, 'population', PP[186][0], PP[186][1] + 24, GOLD, 16, 'center', 600); [16, 42, 84].forEach(x => ligne(g, R.X(x), B[1], R.X(x), B[1] + B[3], 'rgba(255,255,255,.22)', 1, [3, 5])); [8, 29, 63, 92].forEach((x, i) => txt(g, String(i + 1), R.X(x), B[1] + B[3] + 22, i === (a < 16 ? 0 : a < 42 ? 1 : a < 84 ? 2 : 3) ? '#fff' : MUT, 18, 'center', 800)); }
      trace(g, PN, MINT, 3.5); trace(g, PM, ROSE, 3.5); if (sc) { txt(g, 'natalité', R.X(30), R.Y(n(30)) - 12, MINT, 16, 'left', 600); txt(g, 'mortalité', R.X(27), R.Y(m(27)) + 24, ROSE, 16, 'right', 600); ligne(g, R.X(a), B[1] - 6, R.X(a), B[1] + B[3], GOLD, 2, [6, 4]); } else curseur(g, B, R.X(a), String(Math.round(a)));
      const d = n(a) - m(a); disque(g, R.X(a), R.Y(n(a)), 6, '#fff'); disque(g, R.X(a), R.Y(m(a)), 6, '#fff'); carte(g, 652, 12, 240, 104, MINT, 'Natalité', fr(n(a), 1) + ' ‰', { n: 'naissances pour 1 000 habitants' }); carte(g, 652, 126, 240, 104, ROSE, 'Mortalité', fr(m(a), 1) + ' ‰', { n: 'décès pour 1 000 habitants' }); carte(g, 652, 240, 240, 104, d < 0 ? RED : GOLD, 'Accroissement naturel', (d < 0 ? '− ' : '+ ') + fr(Math.abs(d) / 10, 1) + ' %', { n: 'par an' });
      const T = sc ? PH[a < 16 ? 0 : a < 42 ? 1 : a < 84 ? 2 : 3] : a > 2024 ? NOM[q] + ' : projections de l’ONU après 2023.' : NOM[q] + ' : données de l’ONU depuis 1950.'; if (T !== dit) { dit = T; rd.innerHTML = U.typo(T); }
    } };
  });

  /* ====================================================== 04 · fécondité : d'une génération à l'autre */
  S.register('fecondite', root => {
    const P = [['Corée du Sud', 'coree'], ['Chine', 'chine'], ['Japon', 'japon'], ['France', 'france'], ['Inde', 'inde'], ['Monde', 'monde'], ['Nigeria', 'nigeria'], ['Niger', 'niger']], st = S.stage(root, 900, 360), g = st.g; let f = 1.64, v = 1.64, nom = 'France'; const row = UI.row(root);
    const sl = UI.slider(row, { label: 'enfants par femme', min: .5, max: 7, step: .01, value: 1.64, color: MINT, dec: 2, oninput: x => { f = x; nom = ''; } }); const r2 = UI.row(root); P.forEach(p => UI.btn(r2, p[0], () => { f = an(D.tfr[p[1]], 2024); sl.set(f); nom = p[0]; }));
    return { frame(t, dt) {
      if (!st.fit()) return; v = vers(v, f, dt, 7); g.clearRect(0, 0, 900, 360); const q = v / 2.1, N = [100, 100 * q, 100 * q * q, 100 * q ** 3], M = 240, L = ['Génération actuelle', 'ses enfants', 'ses petits-enfants', 'ses arrière-petits-enfants'], C = [BLUE, MINT, GOLD, ORG];
      N.forEach((n, i) => { const y = 14 + i * 84, k = Math.min(n, M); boite(g, 0, y, 900, 76, 14, 'rgba(255,255,255,.04)'); txt(g, L[i], 16, y + 30, INK, 16, 'left', 600); txt(g, fr(n) + (n < 1.5 ? ' personne' : ' personnes'), 16, y + 57, C[i], 21, 'left', 800); for (let j = 0; j < Math.ceil(k / 4); j++) { g.globalAlpha = U.clamp((k - j * 4) / 4, 0, 1); bonhomme(g, 232 + (j % 30) * 21.6, y + 34 + Math.floor(j / 30) * 34, 28, C[i]); } g.globalAlpha = 1; if (n > M) { boite(g, 762, y + 8, 124, 26, 8, C[i]); txt(g, '× ' + fr(n / 100, 1) + ' au total', 824, y + 26, '#0a0c20', 14, 'center', 800); } });
      txt(g, 'une silhouette = 4 personnes', 884, 356, MUT, 13, 'right'); txt(g, (nom ? nom + ' (2024) : ' : '') + fr(f, 2) + ' enfant' + (f >= 2 ? 's' : '') + ' par femme, ' + (Math.abs(f - 2.1) < .06 ? 'chaque génération remplace la précédente' : 'population multipliée par ' + fr(f / 2.1, 2) + ' à chaque génération'), 4, 356, Math.abs(f - 2.1) < .06 ? GOLD : f > 2.1 ? VERT : RED, 16, 'left', 600);
    } };
  });

  /* ====================================================== 04 · pyramides des âges */
  S.register('pyramide', root => {
    const NOM = { monde: 'Monde', niger: 'Niger', chine: 'Chine', france: 'France', japon: 'Japon' }, st = S.stage(root, 900, 400), g = st.g; let q = 'monde', a = 2025, cur = null; const row = UI.row(root), L = lecture(row, '▶ Lecture', () => { if (a >= 2100) a = 1950; }); UI.chips(row, Object.keys(NOM).map(k => ({ id: k, label: NOM[k] })), { value: q, onchange: i => { q = i; cur = null; } }); const sl = UI.slider(row, { label: '', min: 1950, max: 2100, step: 1, value: 2025, color: GOLD, fmt: v => String(Math.round(v)), oninput: v => { a = v; L.stop(); } });
    return { hide() { L.stop(); }, frame(t, dt) {
      if (!st.fit()) return; if (L.on) { a = Math.min(2100, a + dt * 12); sl.set(a); if (a >= 2100) L.stop(); } g.clearRect(0, 0, 900, 400); const k = Math.min(29, Math.floor((a - 1950) / 5)), u = (a - 1950) / 5 - k, d = D.pyr[q], v = [0, 1].map(s => d[k][s].map((x, i) => U.lerp(x, d[k + 1][s][i], u))), un = q === 'monde' ? 100 : 1000; // -> millions
      const max = Math.max(...d.flat(2)) / un, X = 320, W = 258, tot = v.flat().reduce((s, x) => s + x, 0) / un, part = (i, j) => (v[0].slice(i, j).concat(v[1].slice(i, j))).reduce((s, x) => s + x, 0) / un / tot * 100; boite(g, 0, 4, 640, 392, 18, 'rgba(6,10,36,.6)');
      for (let i = 0; i < 21; i++) { const y = 356 - i * 16.6, c = i < 4 ? [56, 240, 196] : i < 13 ? [92, 200, 255] : [255, 179, 107]; [0, 1].forEach(s => { const w = v[s][i] / un / max * W; g.fillStyle = U.rgb(c, s ? .92 : .68); g.beginPath(); g.roundRect(s ? X + 20 : X - 20 - w, y, w, 14.6, s ? [0, 4, 4, 0] : [4, 0, 0, 4]); g.fill(); }); if (i % 2 === 0) txt(g, String(i * 5), X, y + 12, MUT, 13, 'center'); }
      txt(g, 'hommes', 24, 34, MUT, 16, 'left', 600); txt(g, 'femmes', 616, 34, MUT, 16, 'right', 600); txt(g, 'âge', X, 390, MUT, 13, 'center'); txt(g, String(Math.round(a)), 616, 74, GOLD, 36, 'right', 800); if (a > 2024) txt(g, 'projection', 616, 94, MUT, 14, 'right'); const m = Math.round(max * 10) / 10; txt(g, 'barre la plus longue : ' + (m >= 1 ? fr(m, m < 10 ? 1 : 0) + ' millions' : fr(max * 1000) + ' 000'), 24, 390, MUT, 13);
      carte(g, 660, 6, 232, 88, GOLD, NOM[q] + ' : population', mill(tot), { s: 26 }); [['moins de 20 ans', MINT, 0, 4], ['de 20 à 64 ans', BLUE, 4, 13], ['65 ans et plus', ORG, 13, 21]].forEach((c, i) => carte(g, 660, 104 + i * 74, 232, 66, c[1], c[0], fr(part(c[2], c[3])) + ' %', { s: 22 })); carte(g, 660, 326, 232, 70, ROSE, 'enfants par femme', fr(an(D.tfr[q], a), 2), { s: 22 });
    } };
  });

  /* ====================================================== 05 · trois avenirs */
  S.register('avenir', root => {
    const st = S.stage(root, 900, 390), g = st.g, B = [70, 34, 570, 300]; let a = 2100, on = [], R; const row = UI.row(root); UI.chips(row, [{ id: 'h', label: '½ enfant de plus', color: ORG }, { id: 'b', label: '½ enfant de moins', color: MINT }, { id: 'i', label: 'fourchette à 95 %', color: VIOL }], { multi: true, onchange: (i, v) => { on = v; } }); const mv = x => { if (R && x < 660) a = Math.max(2025, Math.round(R.inv(x))); }; S.pointer(st, { down: mv, drag: mv }); const rd = UI.readout(root); rd.innerHTML = 'Glisser sur la courbe pour changer d’année.';
    const V = (s, y) => an(s, y, 2025);
    return { frame() {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 390); R = repere(g, B, 1950, 2100, 0, 15, { px: 25, py: 5, mg: 56, ty: 'milliards d’habitants' }); if (on.includes('i')) { g.fillStyle = 'rgba(167,148,255,.35)'; g.beginPath(); serie(2025, 2100, 1, y => [R.X(y), R.Y(V(D.bande[0], y) / 1000)]).concat(serie(-2100, -2025, 1, y => [R.X(-y), R.Y(V(D.bande[1], -y) / 1000)])).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.fill(); }
      aire(g, serie(1950, 2024, 1, y => [R.X(y), R.Y(monde(y) / 1000)]), R.Y(0), 'rgba(92,200,255,.2)'); trace(g, serie(1950, 2024, 1, y => [R.X(y), R.Y(monde(y) / 1000)]), BLUE, 3.5); trace(g, serie(2024, 2100, 1, y => [R.X(y), R.Y(monde(y) / 1000)]), VIOL, 3.5, [8, 5]);
      const L = [['h', 1, ORG], ['b', 0, MINT]].filter(c => on.includes(c[0])); L.forEach(c => { trace(g, serie(2025, 2100, 1, y => [R.X(y), R.Y(V(D.variantes[c[1]], y) / 1000)]), c[2], 3.5); disque(g, R.X(a), R.Y(V(D.variantes[c[1]], a) / 1000), 6, c[2]); }); curseur(g, B, R.X(a), String(a)); disque(g, R.X(a), R.Y(monde(a) / 1000), 7, '#fff');
      carte(g, 668, 12, 224, 100, VIOL, 'Scénario médian, ' + a, fr(monde(a) / 1000, 1) + ' Md', { n: on.includes('i') ? 'entre ' + fr(V(D.bande[0], a) / 1000, 1) + ' et ' + fr(V(D.bande[1], a) / 1000, 1) + ' Md' : '' }); L.forEach((c, i) => carte(g, 668, 124 + 112 * i, 224, 100, c[2], c[1] ? '½ enfant de plus' : '½ enfant de moins', fr(V(D.variantes[c[1]], a) / 1000, 1) + ' Md', { n: 'par femme, dans tous les pays' }));
    } };
  });

  /* ====================================================== 05 · où vivrons-nous ? */
  S.register('continents', root => {
    const C = [['asie', 'Asie', VIOL], ['afrique', 'Afrique', BLUE], ['europe', 'Europe', MINT], ['latine', 'Amérique latine', GOLD], ['nord', 'Amérique du Nord', ROSE], ['oceanie', 'Océanie', ORG]], st = S.stage(root, 900, 380), g = st.g; let a = 1950, Y = C.map((_, i) => i); const row = UI.row(root), L = lecture(row, '▶ 1950 → 2100', () => { if (a >= 2100) a = 1950; }), sl = UI.slider(row, { label: '', min: 1950, max: 2100, step: 1, value: 1950, color: GOLD, fmt: v => String(Math.round(v)), oninput: v => { a = v; L.stop(); } });
    return { hide() { L.stop(); }, frame(t, dt) {
      if (!st.fit()) return; if (L.on) { a = Math.min(2100, a + dt * 13); sl.set(a); if (a >= 2100) L.stop(); } g.clearRect(0, 0, 900, 380); const v = C.map(c => an(D.pop[c[0]], a)), tot = v.reduce((s, x) => s + x, 0), rg = v.map((x, i) => v.filter((z, j) => z > x || (z === x && j < i)).length); boite(g, 0, 0, 900, 380, 18, 'rgba(6,10,36,.6)');
      C.forEach((c, i) => { Y[i] = vers(Y[i], rg[i], dt, 5); const y = 18 + Y[i] * 60, w = v[i] / 5400 * 560; txt(g, c[1], 158, y + 30, INK, 17, 'right', 600); boite(g, 170, y + 4, Math.max(4, w), 42, 8, c[2]); txt(g, mill(v[i]), 180 + w, y + 24, c[2], 18, 'left', 800); txt(g, fr(v[i] / tot * 100, v[i] / tot < .1 ? 1 : 0) + ' %', 180 + w, y + 43, MUT, 14); });
      txt(g, String(Math.round(a)), 876, 300, GOLD, 58, 'right', 800); txt(g, a > 2024 ? 'projection' : ' ', 876, 326, MUT, 15, 'right'); txt(g, fr(tot / 1000, 1) + ' milliards en tout', 876, 354, INK, 18, 'right', 600);
    } };
  });

  /* ====================================================== 05 · le sablier de l'humanité */
  S.register('sablier', root => {
    const st = S.stage(root, 900, 440), g = st.g, r = hasard(5), CX = 250, V = [], M = []; const demi = y => { const u = Math.abs(y - 220) / 200; return 7 + 150 * Math.pow(U.smooth(0, .8, u), .9); }; // demi-largeur du verre à la hauteur y
    let y = 415; while (M.length < 1090) { const w = demi(y) - 5, n = Math.floor(2 * w / 5.8); for (let i = 0; i < n && M.length < 1090; i++) M.push([CX - w + 3 + i * 5.8 + r() * 1.4, y + r() * 1.6 - .8]); y -= 5.1; } y = 202; while (V.length < 82) { const w = demi(y) - 5, n = Math.max(1, Math.floor(2 * w / 5.8)); for (let i = 0; i < n && V.length < 82; i++) V.push([CX - (n - 1) * 2.9 + i * 5.8 + r(), y]); y -= 5.1; } let tt = 0;
    return { show() { tt = 0; }, frame(t, dt) {
      if (!st.fit()) return; tt += dt; g.clearRect(0, 0, 900, 440); const verre = s => serie(20, 420, 4, q => [CX + s * demi(q), q]); g.fillStyle = 'rgba(255,255,255,.05)'; g.beginPath(); verre(1).concat(verre(-1).reverse()).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.fill(); trace(g, verre(1), 'rgba(255,255,255,.5)', 2.5); trace(g, verre(-1), 'rgba(255,255,255,.5)', 2.5); boite(g, 84, 10, 332, 10, 5, 'rgba(255,255,255,.45)'); boite(g, 84, 420, 332, 10, 5, 'rgba(255,255,255,.45)');
      const k = U.ease(tt / 2.6) * 1090; for (let i = 0; i < k; i++) disque(g, M[i][0], M[i][1], 2.5, 'rgba(255,111,181,.8)'); if (tt > 1.4) { g.globalAlpha = U.smooth(1.4, 2.4, tt); V.forEach(p => disque(g, p[0], p[1], 2.6, MINT)); g.globalAlpha = 1; const c = (tt * .45) % 1; disque(g, CX, 206 + 60 * c * c, 2.5, ROSE); disque(g, CX - 30 + 60 * ((Math.floor(tt * .8) * .37) % 1), 30 + 130 * ((tt * .8) % 1), 2.6, MINT); }
      txt(g, 'un grain = 100 millions d’humains', 470, 42, MUT, 16); carte(g, 470, 62, 410, 104, MINT, 'Vivants aujourd’hui', '8,2 milliards', { s: 32, n: 'environ 82 grains' }); carte(g, 470, 180, 410, 104, ROSE, 'Ont vécu avant nous', '109 milliards', { s: 32, n: 'depuis environ 200 000 ans' }); carte(g, 470, 298, 410, 104, GOLD, 'Part des humains encore en vie', '7 %', { s: 32, n: '8,2 ÷ (109 + 8,2)' });
    } };
  });

  /* ====================================================== quiz final */
  S.register('vraifaux-demo', root => rafale(root, [
    { q: 'À 2 % par an, une population double en 50 ans, puisque 50 × 2 = 100.', r: 'f', e: 'Les 2 % s’appliquent à une population de plus en plus grande : 35 ans suffisent (70 ÷ 2).' },
    { q: 'La population mondiale croît de plus en plus vite.', r: 'f', e: 'Son taux de croissance baisse depuis 1963. Même le nombre d’habitants gagnés chaque année a culminé vers 1990.' },
    { q: 'Dans le modèle de Verhulst, la limite dépend de la population de départ.', r: 'f', e: 'La limite b + r/a ne contient pas u(0). Parti de trop haut, on redescend vers la même valeur.' },
    { q: 'Une population peut augmenter alors que les femmes ont moins de 2,1 enfants.', r: 'v', e: 'C’est l’inertie : les générations en âge d’avoir des enfants sont encore très nombreuses. L’Inde en est là.' },
    { q: 'Malthus s’est trompé parce que ses calculs étaient faux.', r: 'f', e: 'Ses calculs sont justes. Ce sont ses <b>hypothèses</b> (taux constant, récoltes arithmétiques) qui n’ont pas tenu.' },
    { q: 'La moitié des humains nés depuis l’origine sont vivants aujourd’hui.', r: 'f', e: 'Environ 7 % seulement : 8,2 milliards sur 117.' }
  ], [{ id: 'v', label: 'Vrai', color: VERT }, { id: 'f', label: 'Faux', color: RED }]));
})();
