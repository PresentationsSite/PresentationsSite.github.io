/* Croissances exponentielles (terminale enseignement scientifique) : animations interactives et quiz.
   Socle : static/js/soleil/core.js. Style : static/css/exponentielle.css (qui complète terre.css).
   Une animation se place avec <div class="sw" data-w="nom" data-prevent-swipe></div>. */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, TAU = U.TAU;
  var INK = '#eef1ff', MUT = '#a9b2d6', GOLD = '#ffd166', BLUE = '#5cc8ff', ROSE = '#ff6fb5', MINT = '#38f0c4', VIOL = '#a794ff', ORG = '#ffb36b', RED = '#ff7f8f', VERT = '#6fe3a0';

  /* ------------------------------------------------------------------ outils de dessin */
  function txt(g, s, x, y, col, size, al, w, halo) { return U.rich(g, s, x, y, col || INK, size || 16, al || 'left', w || 400, halo); }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r == null ? 16 : r); }
  function fond(g, x, y, w, h) { g.fillStyle = 'rgba(6,10,36,.6)'; rr(g, x, y, w, h, 18); g.fill(); }
  function card(g, x, y, w, h, col) { g.fillStyle = 'rgba(255,255,255,.05)'; rr(g, x, y, w, h, 12); g.fill(); g.fillStyle = col; rr(g, x, y + 6, 4, h - 12, 2); g.fill(); }
  function line(g, x1, y1, x2, y2, col, lw, dash) { g.save(); g.strokeStyle = col; g.lineWidth = lw || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
  function disc(g, x, y, r, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); }
  function poly(g, pts, col) { g.fillStyle = col; g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); g.fill(); }
  function trace(g, x0, x1, pas, f, col, lw, dash) { g.save(); if (dash) g.setLineDash(dash); g.beginPath(); g.lineWidth = lw; g.strokeStyle = col; g.lineJoin = 'round'; for (var x = x0; x <= x1 + 1e-6; x += pas) { var y = f(x); if (x > x0) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); g.restore(); }
  function mix(a, b, t) { return U.rgb([U.lerp(a[0], b[0], t), U.lerp(a[1], b[1], t), U.lerp(a[2], b[2], t)]); }
  function hasard(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

  /* ------------------------------------------------------------------ nombres */
  function fr(v, d) { return U.fr(v, d == null ? 0 : d); }
  function sig3(v) { var a = Math.abs(v); return fr(v, a >= 100 || Math.abs(v - Math.round(v)) < 1e-9 ? 0 : a >= 10 ? 1 : 2); }
  /** grand nombre en toutes lettres : 1,34 million · 687 milliards · 184 millions de milliards */
  function mots(v) {
    function pl(x, s) { return sig3(x) + ' ' + s + (x >= 2 ? 's' : ''); }
    if (v < 1e6) return v < 100 && v % 1 ? fr(v, 2) : fr(v);
    if (v < 1e9) return pl(v / 1e6, 'million');
    if (v < 1e15) return pl(v / 1e9, 'milliard');
    if (v < 1e18) return pl(v / 1e15, 'million') + ' de milliards';
    return pl(v / 1e18, 'milliard') + ' de milliards';
  }
  /** nombre suivi d'un nom : « 32 pièces », mais « 268 millions de pièces » */
  function combien(v, nom) { return mots(v) + (v >= 1e6 ? ' de ' : ' ') + nom + (v >= 2 ? 's' : ''); }
  function long(m) { // longueur en mètres -> texte
    if (m < .01) return fr(m * 1000, 1) + ' mm'; if (m < 1) return fr(m * 100, m < .1 ? 1 : 0) + ' cm'; if (m < 1000) return fr(m, m < 10 ? 1 : 0) + ' m';
    if (m < 9.46e14) return m < 1e9 ? fr(m / 1000, m < 1e4 ? 1 : 0) + ' km' : mots(m / 1000) + ' de km'; return fr(m / 9.461e15, 2) + ' année-lumière';
  }
  function pas(max) { var p = Math.pow(10, Math.floor(Math.log10(max))), r = max / p; return r < 1.5 ? p / 4 : r < 3 ? p / 2 : r < 7 ? p : 2 * p; }
  function plus(v, cible, dt, k) { return v + (cible - v) * (1 - Math.exp(-dt * (k || 6))); }

  /** bouton lecture / pause ; api.on dit si l'animation tourne */
  function lecture(row, o) {
    var L = { on: false }, b = UI.btn(row, o.txt || '▶ Lecture', function () { if (L.on) L.stop(); else { if (o.avant) o.avant(); L.on = true; maj(); } }, 'main');
    function maj() { b.innerHTML = L.on ? '❚❚ Pause' : (o.txt || '▶ Lecture'); }
    L.stop = function () { L.on = false; maj(); };
    return L;
  }
  /** repère : axes, graduations horizontales, fonctions X et Y */
  function repere(g, B, xmax, ymax, o) {
    o = o || {}; var x0 = o.x0 || 0, R = { X: function (x) { return B[0] + (x - x0) / (xmax - x0) * B[2]; }, Y: function (y) { return B[1] + B[3] - y / ymax * B[3]; } };
    fond(g, B[0] - (o.mg || 74), B[1] - 22, B[2] + (o.mg || 74) + 22, B[3] + 58);
    var p = pas(ymax); for (var y = 0; y <= ymax * 1.0001; y += p) { line(g, B[0], R.Y(y), B[0] + B[2], R.Y(y), 'rgba(255,255,255,.09)', 1); txt(g, o.fy ? o.fy(y) : mots(y), B[0] - 8, R.Y(y) + 4, MUT, 12, 'right'); }
    var q = o.px || Math.max(1, pas(xmax - x0)); for (var x = Math.ceil(x0 / q) * q; x <= xmax * 1.0001; x += q) { line(g, R.X(x), B[1] + B[3], R.X(x), B[1] + B[3] + 5, MUT, 1); txt(g, o.fx ? o.fx(x) : fr(x), R.X(x), B[1] + B[3] + 19, MUT, 12, 'center'); }
    line(g, B[0], B[1] + B[3], B[0] + B[2] + 10, B[1] + B[3], 'rgba(255,255,255,.5)', 1.5); line(g, B[0], B[1] - 8, B[0], B[1] + B[3], 'rgba(255,255,255,.5)', 1.5);
    if (o.nx) txt(g, o.nx, B[0] + B[2] + 14, B[1] + B[3] + 33, MUT, 13, 'right');
    return R;
  }

  /* ====================================================== Page de titre : des points qui doublent sous la courbe */
  S.register('hero-expo', function (root) {
    var st = S.stage(root, 900, 500), g = st.g, tt = 0, acc = 1, rnd = hasard(7), P = [];
    for (var k = 0; k < 9; k++) for (var i = 0; i < Math.pow(2, k); i++) P.push([k, rnd(), rnd(), rnd()]);
    return { frame: function (t, dt) {
      if (!st.fit()) return; tt += dt; acc += dt; if (acc < .033) return; acc = 0; g.clearRect(0, 0, 900, 500);
      var c = tt % 14, av = U.clamp(c * 1.05, 0, 9.2), al = U.smooth(14, 12.4, c), Y = function (u) { return 470 - 1.62 * Math.pow(2, u * .9); };
      g.globalAlpha = al;
      P.forEach(function (p) {
        var v = U.smooth(p[0], p[0] + .8, av); if (!v) return;
        var u = p[0] + p[1], x = 20 + u * 95, h = 470 - Y(u), y = 470 - p[2] * h + 4 * Math.sin(tt + p[3] * 9);
        disc(g, x, y, (1.6 + 2 * p[3]) * v, p[3] < .5 ? 'rgba(92,200,255,.55)' : 'rgba(56,240,196,.5)');
      });
      g.shadowColor = '#5cc8ff'; g.shadowBlur = 16; trace(g, 20, 20 + av * 95, 5, function (x) { return Y((x - 20) / 95); }, 'rgba(180,230,255,.8)', 3); g.shadowBlur = 0;
      disc(g, 20 + av * 95, Y(av), 6, '#fff'); g.globalAlpha = 1;
    } };
  });

  /* ====================================================== 01 · L'échiquier : 1 centime, doublé à chaque case */
  S.register('echiquier', function (root) {
    var st = S.stage(root, 900, 410), g = st.g, n = 1, tr = 0, C = 46, X0 = 24, Y0 = 20;
    var JAL = [[17, 'un ordinateur portable', '1 311 €'], [27, 'millionnaire', '1,34 million €'], [36, 'plus de pièces qu’il n’en circule', '≈ 40 milliards de pièces de 1 ct'], [37, 'milliardaire', '1,37 milliard €'], [54, 'plus que le PIB mondial', '≈ 100 000 milliards € par an']];
    var row = UI.row(root);
    UI.btn(row, 'Case suivante', function () { L.stop(); va(n + 1); });
    var L = lecture(row, { txt: '▶ Remplir', avant: function () { if (n >= 64) va(1); tr = 0; } });
    var sl = UI.slider(row, { label: 'case', min: 1, max: 64, step: 1, value: 1, oninput: function (v) { L.stop(); va(v); } });
    UI.btn(row, '↺', function () { L.stop(); va(1); });
    function va(k) { n = U.clamp(Math.round(k), 1, 64); sl.set(n); }
    function pos(k) { return [X0 + ((k - 1) % 8) * C, Y0 + (7 - Math.floor((k - 1) / 8)) * C]; }
    S.pointer(st, { down: function (x, y) { var i = Math.floor((x - X0) / C), j = 7 - Math.floor((y - Y0) / C); if (i >= 0 && i < 8 && j >= 0 && j < 8) { L.stop(); va(j * 8 + i + 1); } } });
    return { hide: function () { L.stop(); }, frame: function (t, dt) {
      if (!st.fit()) return; if (L.on) { tr += dt; if (tr > (n < 12 ? .45 : .24)) { tr = 0; va(n + 1); if (n >= 64) L.stop(); } }
      g.clearRect(0, 0, 900, 410); fond(g, X0 - 14, Y0 - 14, 8 * C + 28, 8 * C + 28);
      for (var k = 1; k <= 64; k++) {
        var p = pos(k), noir = ((k - 1) % 8 + Math.floor((k - 1) / 8)) % 2 === 0, on = k <= n;
        g.fillStyle = on ? mix([70, 120, 255], [255, 140, 60], (k - 1) / 63) : noir ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.17)'; g.globalAlpha = on ? (noir ? .72 : .95) : 1; g.fillRect(p[0], p[1], C, C); g.globalAlpha = 1;
        if (on) txt(g, '2^{' + (k - 1) + '}', p[0] + C / 2, p[1] + C / 2 + 6, '#fff', 17, 'center', 600);
      }
      var q = pos(n); g.strokeStyle = '#fff'; g.lineWidth = 3; g.shadowColor = GOLD; g.shadowBlur = 18; g.strokeRect(q[0] + 1.5, q[1] + 1.5, C - 3, C - 3); g.shadowBlur = 0;
      var x = 430, np = Math.pow(2, n - 1), tot = (Math.pow(2, n) - 1) / 100;
      card(g, x, 8, 456, 64, BLUE); txt(g, 'Pièces sur la case ' + n, x + 18, 31, MUT, 15); txt(g, mots(np), x + 18, 59, BLUE, 24, 'left', 800);
      card(g, x, 80, 456, 64, GOLD); txt(g, 'Gain total depuis la case 1', x + 18, 103, MUT, 15); txt(g, (tot < 100 ? fr(tot, 2) : mots(Math.floor(tot))) + ' €', x + 18, 131, GOLD, 24, 'left', 800);
      JAL.forEach(function (j, i) {
        var y = 154 + i * 48, ok = n >= j[0]; g.globalAlpha = ok ? 1 : .32; card(g, x, y, 456, 42, ok ? VERT : MUT);
        disc(g, x + 27, y + 21, 13, ok ? VERT : 'rgba(255,255,255,.2)'); txt(g, ok ? '✓' : '?', x + 27, y + 27, '#0a0c20', 16, 'center', 800);
        if (ok) { txt(g, j[1], x + 50, y + 19, INK, 16, 'left', 600); txt(g, j[2], x + 50, y + 35, MUT, 13); txt(g, 'case ' + j[0], x + 440, y + 27, VERT, 17, 'right', 800); }
        else txt(g, 'jalon ' + (i + 1), x + 50, y + 26, MUT, 15); g.globalAlpha = 1;
      });
    } };
  });

  /* ====================================================== 01 · La tour de pièces : on recule à mesure qu'elle grandit */
  S.register('tour', function (root) {
    var st = S.stage(root, 900, 410), g = st.g, n = 1, cible = 1, SOL = 372, EP = 1.67e-3;
    var row = UI.row(root), L = lecture(row, { txt: '▶ Empiler', avant: function () { if (cible >= 64) { cible = n = 1; } } });
    var sl = UI.slider(row, { label: 'case', min: 1, max: 64, step: 1, value: 1, oninput: function (v) { L.stop(); cible = v; } }), rd = UI.readout(root);
    [[19, 'case 19'], [39, 'case 39'], [64, 'case 64']].forEach(function (c) { UI.btn(row, c[1], function () { L.stop(); cible = c[0]; sl.set(cible); }); });
    var O = [
      [.004, 'une fourmi', 0], [.08, 'une pomme', 1], [1.7, 'une personne', 2], [30, 'un immeuble de 10 étages', 3], [330, 'la tour Eiffel', 4], [8849, 'l’Everest', 5],
      [4e5, 'la station spatiale', 6], [1.2742e7, 'le diamètre de la Terre', 7], [3.844e8, 'la Lune', 8], [1.496e11, 'le Soleil', 9], [4.5e12, 'Neptune', 10], [9.461e15, 'une année-lumière', 11]
    ];
    function dessin(k, x, h) { // objet de hauteur h posé sur le sol, ou situé à la hauteur h
      var y = SOL - h, i;
      if (k === 0) { [-.6, 0, .6].forEach(function (d) { disc(g, x + d * h, SOL - h * .5, h * .38, '#c98a5a'); }); }
      else if (k === 1) { disc(g, x, SOL - h * .45, h * .45, '#ff6b6b'); line(g, x, SOL - h * .85, x + h * .1, y, '#9a6a3a', Math.max(1, h * .05)); }
      else if (k === 2) { disc(g, x, y + h * .1, h * .1, ORG); g.fillStyle = BLUE; rr(g, x - h * .13, y + h * .22, h * .26, h * .4, h * .08); g.fill(); g.fillStyle = VIOL; g.fillRect(x - h * .11, y + h * .58, h * .09, h * .42); g.fillRect(x + h * .02, y + h * .58, h * .09, h * .42); }
      else if (k === 3) { g.fillStyle = '#6a7bc8'; g.fillRect(x - h * .22, y, h * .44, h); g.fillStyle = 'rgba(255,230,150,.85)'; for (i = 0; i < 30; i++) g.fillRect(x - h * .17 + (i % 3) * h * .13, y + h * (.04 + .095 * Math.floor(i / 3)), h * .07, h * .045); }
      else if (k === 4) { g.fillStyle = '#d9a066'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - h * .03, SOL - h * .35, x - h * .2, SOL); g.lineTo(x - h * .11, SOL); g.quadraticCurveTo(x, SOL - h * .2, x + h * .11, SOL); g.lineTo(x + h * .2, SOL); g.quadraticCurveTo(x + h * .03, SOL - h * .35, x, y); g.fill(); g.fillRect(x - h * .1, SOL - h * .22, h * .2, h * .025); g.fillRect(x - h * .055, SOL - h * .4, h * .11, h * .02); }
      else if (k === 5) { poly(g, [[x, y], [x - h * .8, SOL], [x + h * .8, SOL]], '#5b6796'); poly(g, [[x, y], [x - h * .2, y + h * .25], [x - h * .05, y + h * .2], [x + h * .06, y + h * .27], [x + h * .2, y + h * .25]], '#fff'); }
      else if (k === 6) { line(g, x - 60, y, x + 60, y, 'rgba(255,255,255,.3)', 1, [5, 5]); g.fillStyle = '#7fb2ff'; g.fillRect(x - 24, y - 6, 15, 12); g.fillRect(x + 9, y - 6, 15, 12); g.fillStyle = '#fff'; g.fillRect(x - 9, y - 3, 18, 6); }
      else if (k === 7) { disc(g, x, SOL - h / 2, h / 2, '#2f86e0'); g.save(); g.beginPath(); g.arc(x, SOL - h / 2, h / 2, 0, TAU); g.clip(); disc(g, x - h * .15, SOL - h * .65, h * .17, '#4fbf7a'); disc(g, x + h * .2, SOL - h * .35, h * .2, '#4fbf7a'); g.restore(); }
      else if (k === 8) { line(g, x - 70, y, x + 70, y, 'rgba(255,255,255,.3)', 1, [5, 5]); disc(g, x, y, 13, '#dfe3f2'); disc(g, x - 4, y - 3, 3, '#b9bfd6'); disc(g, x + 5, y + 4, 2.5, '#b9bfd6'); }
      else if (k === 9) { line(g, x - 70, y, x + 70, y, 'rgba(255,255,255,.3)', 1, [5, 5]); g.shadowColor = '#ffb938'; g.shadowBlur = 26; disc(g, x, y, 16, '#ffd166'); g.shadowBlur = 0; }
      else if (k === 10) { line(g, x - 70, y, x + 70, y, 'rgba(255,255,255,.3)', 1, [5, 5]); disc(g, x, y, 11, '#5b8cff'); }
      else { line(g, x - 90, y, x + 90, y, GOLD, 2, [8, 5]); }
    }
    return { hide: function () { L.stop(); }, frame: function (t, dt) {
      if (!st.fit()) return; if (L.on) { cible = Math.min(64, cible + dt * 2.2); sl.set(Math.round(cible)); if (cible >= 64) L.stop(); }
      var d = cible - n; n += U.clamp(d, -dt * 22, dt * 22); var h = EP * Math.pow(2, n - 1), HP = Math.min(270, 24.7 * Math.pow(2, n - 1)), e = HP / h; // au début, HP limité : la pièce garde ses proportions (16,25 mm × 1,67 mm)
      g.clearRect(0, 0, 900, 410); fond(g, 6, 6, 888, 398); g.save(); rr(g, 6, 6, 888, 398, 18); g.clip();
      g.fillStyle = 'rgba(111,227,160,.16)'; g.fillRect(6, SOL, 888, 40); line(g, 6, SOL, 894, SOL, 'rgba(111,227,160,.7)', 2);
      O.forEach(function (o, i) {
        var hp = o[0] * e; if (hp < 3 || hp > 1500) return; var x = 385 + (i % 3) * 185; if (i === 5 || i === 7) x += 20;
        g.globalAlpha = Math.min(U.smooth(3, 14, hp), U.smooth(1500, 500, hp)); dessin(o[2], x, hp);
        var ly = i < 6 || i === 7 ? Math.max(32, SOL - hp - 12) : SOL - hp - 24; if (ly > 14) txt(g, o[1], x, ly, INK, 15, 'center', 600, 'rgba(5,8,30,.85)');
        g.globalAlpha = 1;
      });
      // la tour : pièces dessinées tant qu'elles se distinguent
      var nb = Math.pow(2, n - 1), ep = HP / nb, w = U.clamp(ep * 9.7, 9, 240), y0 = SOL - HP;
      if (ep > 5) { for (var i = 0; i < Math.round(nb); i++) { g.fillStyle = i % 2 ? '#c9713c' : '#e08a4f'; rr(g, 165 - w / 2, SOL - (i + 1) * ep + 1, w, ep - 1.5, Math.min(6, ep / 3)); g.fill(); } }
      else { var gr = g.createLinearGradient(165 - w / 2, 0, 165 + w / 2, 0); gr.addColorStop(0, '#8d4a22'); gr.addColorStop(.4, '#ffb37c'); gr.addColorStop(1, '#8d4a22'); g.fillStyle = gr; g.fillRect(165 - w / 2, y0, w, HP); }
      line(g, 30, y0, 300, y0, 'rgba(255,209,102,.5)', 1, [4, 4]); g.restore();
      txt(g, long(h), 165, y0 - 38, GOLD, 26, 'center', 800); txt(g, 'case ' + Math.round(n) + ' : ' + combien(Math.round(nb), 'pièce'), 165, y0 - 16, MUT, 14, 'center');
      rd.innerHTML = 'Une pièce de 1 ct mesure 1,67 mm d’épaisseur. Le dessin est toujours à l’échelle : c’est <b>le reste du monde qui rétrécit</b>.';
    } };
  });

  /* ====================================================== 01 · Une case vaut toutes les précédentes, plus une */
  S.register('somme', function (root) {
    var st = S.stage(root, 900, 400), g = st.g, n = 5, c = -1, COL = [MINT, BLUE, VIOL, ROSE, ORG, GOLD, VERT];
    var row = UI.row(root), sl = UI.slider(row, { label: 'nombre de cases ajoutées', min: 2, max: 7, step: 1, value: 5, oninput: function (v) { n = v; c = -1; } });
    UI.btn(row, '+ 1 pièce', function () { c = 0; }, 'main'); UI.btn(row, '↺', function () { c = -1; });
    var rd = UI.readout(root);
    return { frame: function (t, dt) {
      if (!st.fit()) return; if (c >= 0 && c < n + 1) c = Math.min(n + 1, c + dt * .9);
      var N = Math.pow(2, n), W = 700, u = W / N, X = 170, k, x = X, j = c < 0 ? 0 : Math.min(n, Math.floor(c)), fini = c >= n;
      g.clearRect(0, 0, 900, 400); fond(g, 6, 4, 888, 152);
      txt(g, 'cases 1 à ' + n, 152, 53, INK, 16, 'right', 600); txt(g, 'case ' + (n + 1), 152, 113, INK, 16, 'right', 600);
      // segments ; les j premiers ont fusionné avec la pièce ajoutée
      if (c >= 0) { var wj = Math.pow(2, j) * u; g.fillStyle = GOLD; g.shadowColor = GOLD; g.shadowBlur = 18; rr(g, X, 26, wj - 2, 44, 7); g.fill(); g.shadowBlur = 0; if (wj > 22) txt(g, fr(Math.pow(2, j)), X + wj / 2, 54, '#0a0c20', 18, 'center', 800); x = X + wj; }
      for (k = j; k < n; k++) { var w = Math.pow(2, k) * u; g.fillStyle = COL[k]; rr(g, x, 26, w - 2, 44, Math.min(7, w / 3)); g.fill(); if (w > 14) txt(g, fr(Math.pow(2, k)), x + w / 2, 54, '#0a0c20', w > 30 ? 18 : 12, 'center', 800); x += w; }
      if (c < 0) { g.save(); g.strokeStyle = GOLD; g.lineWidth = 2; g.setLineDash([4, 3]); rr(g, x, 26, u - 2, 44, 4); g.stroke(); g.restore(); txt(g, 'il manque 1', X + W, 20, GOLD, 13, 'right', 600); }
      g.fillStyle = COL[n % 7]; rr(g, X, 86, W - 2, 44, 7); g.fill(); txt(g, fr(N), X + W / 2, 115, '#0a0c20', 20, 'center', 800);
      // écriture binaire
      fond(g, 6, 166, 560, 230); var dh = Math.min(26, 176 / (n + 1)), y = 184, dx = n > 6 ? 40 : 44, xr = 540, b;
      txt(g, 'En base 2', 24, 194, MUT, 14, 'left', 600);
      for (k = 0; k < n; k++) { txt(g, 'case ' + (k + 1), 205, y + 8, MUT, 13, 'right'); for (b = 0; b <= n; b++) txt(g, b === k ? '1' : '0', xr - b * dx - 20, y + 9, b === k ? COL[k] : 'rgba(255,255,255,.28)', 20, 'center', b === k ? 800 : 400); y += dh; }
      if (c >= 0) { txt(g, '+ 1 pièce', 205, y + 8, GOLD, 13, 'right', 600); txt(g, '1', xr - 20, y + 9, GOLD, 20, 'center', 800); } y += dh * .55;
      line(g, 215, y + 3, xr, y + 3, 'rgba(255,255,255,.5)', 1.5);
      for (b = 0; b <= n; b++) { var v = c < 0 ? (b < n ? 1 : 0) : b < j ? 0 : b === j ? 1 : b < n ? 1 : 0; txt(g, String(v), xr - b * dx - 20, y + 27, c >= 0 && b === j ? GOLD : v ? '#fff' : 'rgba(255,255,255,.35)', 24, 'center', 800); }
      txt(g, 'somme', 205, y + 25, INK, 14, 'right', 600);
      card(g, 580, 170, 312, 106, BLUE); txt(g, 'Somme des ' + n + ' premières cases', 600, 196, MUT, 14); txt(g, '2^0 + 2^1 + … + 2^{' + (n - 1) + '}', 600, 228, BLUE, 22, 'left', 600); txt(g, '= 2^{' + n + '} − 1 = ' + fr(N - 1), 600, 260, BLUE, 22, 'left', 800);
      card(g, 580, 286, 312, 106, GOLD);
      if (c < 0) { txt(g, 'Et si on ajoute une seule pièce ?', 600, 316, GOLD, 16, 'left', 600); txt(g, '1 + 1 = 2, puis 2 + 2 = …', 600, 346, INK, 16); }
      else if (!fini) { txt(g, 'Fusion en cascade', 600, 316, GOLD, 16, 'left', 600); txt(g, fr(Math.pow(2, j)) + ' + ' + fr(Math.pow(2, j)) + ' = ' + fr(Math.pow(2, j + 1)), 600, 352, INK, 26, 'left', 800); }
      else { txt(g, 'Exactement la case suivante', 600, 316, GOLD, 16, 'left', 600); txt(g, fr(N - 1) + ' + 1 = ' + fr(N) + ' = 2^{' + n + '}', 600, 352, INK, 24, 'left', 800); }
      rd.innerHTML = 'Chaque case contient <b>plus que toutes les précédentes réunies</b> : exactement une pièce de plus.';
    } };
  });

  /* ====================================================== 02 · Deux offres d'embauche */
  S.register('offres', function (root) {
    var st = S.stage(root, 900, 400), g = st.g, n = 1, ym = 2000, tr = 0, A = function (d) { return 1000 * d; }, B = function (d) { return (Math.pow(2, d) - 1) / 100; };
    var row = UI.row(root); UI.btn(row, 'Jour suivant', function () { L.stop(); va(n + 1); });
    var L = lecture(row, { txt: '▶ 30 jours', avant: function () { if (n >= 30) va(1); } }), sl = UI.slider(row, { label: 'jour', min: 1, max: 30, step: 1, value: 1, oninput: function (v) { L.stop(); va(v); } });
    function va(k) { n = U.clamp(k, 1, 30); sl.set(n); }
    return { hide: function () { L.stop(); }, frame: function (t, dt) {
      if (!st.fit()) return; if (L.on) { tr += dt; if (tr > .42) { tr = 0; va(n + 1); if (n >= 30) L.stop(); } }
      g.clearRect(0, 0, 900, 400); var a = A(n), b = B(n), m = Math.max(a, b) * 1.12; ym = Math.exp(plus(Math.log(ym), Math.log(m), dt, 7));
      var R = repere(g, [100, 32, 480, 300], 30, ym, { mg: 92, px: 5, nx: 'jour', fy: function (v) { return mots(v) + ' €'; } }), w = 6, d;
      for (d = 1; d <= n; d++) { var x = R.X(d), ha = R.Y(0) - R.Y(A(d)), hb = Math.min(330, R.Y(0) - R.Y(B(d))); g.fillStyle = BLUE; g.fillRect(x - w, R.Y(0) - ha, w, ha); g.fillStyle = ROSE; g.fillRect(x, R.Y(0) - hb, w, hb); }
      [[a, 'Offre A', '1 000 € chaque jour', BLUE], [b, 'Offre B', '1 centime, puis le double chaque jour', ROSE]].forEach(function (o, i) {
        var y = 10 + i * 124, gagne = o[0] === Math.max(a, b); card(g, 615, y, 275, 114, o[3]); if (gagne) { g.strokeStyle = o[3]; g.lineWidth = 2; g.shadowColor = o[3]; g.shadowBlur = 16; rr(g, 616, y + 1, 273, 112, 12); g.stroke(); g.shadowBlur = 0; txt(g, 'en tête', 876, y + 28, o[3], 14, 'right', 800); }
        txt(g, o[1], 636, y + 28, o[3], 19, 'left', 800); txt(g, o[2], 636, y + 50, MUT, 14); txt(g, (o[0] < 1000 ? fr(o[0], 2) : mots(Math.round(o[0]))) + ' €', 636, y + 92, INK, 25, 'left', 800);
      });
      card(g, 615, 258, 275, 134, GOLD); txt(g, 'Payé aujourd’hui (jour ' + n + ')', 636, 284, MUT, 14); txt(g, 'A : 1 000 €', 636, 314, BLUE, 18, 'left', 600); var p = Math.pow(2, n - 1) / 100; txt(g, 'B : ' + (p < 1000 ? fr(p, 2) : mots(Math.round(p))) + ' €', 636, 342, ROSE, 18, 'left', 600);
      txt(g, n < 15 ? 'B a l’air ridicule…' : n < 22 ? 'B se rapproche…' : n === 22 ? 'B vient de passer devant !' : 'B a gagné ' + fr(b / a, b / a < 10 ? 1 : 0) + ' fois plus que A', 636, 375, GOLD, 15, 'left', 600);
    } };
  });

  /* ====================================================== 02 · Épidémie : chaque maillon multiplie par R0 */
  S.register('epidemie', function (root) {
    var st = S.stage(root, 900, 400), g = st.g, NX = 30, NY = 20, N = NX * NY, P, G, liens, gen, an, R0 = 2;
    var row = UI.row(root); UI.btn(row, 'Maillon suivant', function () { L.stop(); suivant(); }, 'main');
    var L = lecture(row, { txt: '▶ Laisser courir', avant: function () { if (!malades().length) raz(); } }), sl = UI.slider(row, { label: 'R₀', min: .5, max: 4, step: .1, value: 2, dec: 1, color: ORG, oninput: function (v) { R0 = v; raz(); } }); UI.btn(row, '↺', function () { L.stop(); raz(); });
    var rd = UI.readout(root);
    function raz() { P = []; for (var i = 0; i < N; i++) P.push(0); P[Math.floor(NY / 2) * NX + 15] = 1; G = [1]; liens = []; gen = 0; an = 1; }
    function malades() { var m = []; P.forEach(function (p, i) { if (p === 1) m.push(i); }); return m; }
    function suivant() {
      var m = malades(); if (!m.length || G.length > 14) return; liens = []; var nv = 0, tot = m.length * R0, parts = m.map(function () { return Math.floor(R0); }), reste = Math.round(tot) - m.length * Math.floor(R0);
      for (var r = 0; r < reste; r++) parts[r % parts.length]++;
      m.forEach(function (i, k) { for (var c = 0; c < parts[k]; c++) { var j; do { j = Math.floor(Math.random() * N); } while (j === i); if (P[j] === 0) { P[j] = 3; nv++; liens.push([i, j, 1]); } else if (liens.length < 500) liens.push([i, j, 0]); } });
      m.forEach(function (i) { P[i] = 2; }); P.forEach(function (p, i) { if (p === 3) P[i] = 1; }); G.push(nv); gen++; an = 0;
    }
    function xy(i) { return [30 + (i % NX) * 17, 26 + Math.floor(i / NX) * 18]; }
    raz();
    return { hide: function () { L.stop(); }, frame: function (t, dt) {
      if (!st.fit()) return; an = Math.min(1, an + dt * 1.6); if (L.on && an >= 1) { if (malades().length && G.length < 14) suivant(); else L.stop(); }
      g.clearRect(0, 0, 900, 400); fond(g, 6, 4, 538, 392);
      liens.forEach(function (l) { var a = xy(l[0]), b = xy(l[1]); g.globalAlpha = (1 - U.smooth(.7, 1, an)) * (l[2] ? .9 : .25); line(g, a[0], a[1], U.lerp(a[0], b[0], U.ease(an * 1.6)), U.lerp(a[1], b[1], U.ease(an * 1.6)), l[2] ? ORG : MUT, 1.3); }); g.globalAlpha = 1;
      for (var i = 0; i < N; i++) { var p = xy(i), s = P[i], nouv = s === 1 && an < .55; if (s === 1 && !nouv) { g.shadowColor = '#ff5a3c'; g.shadowBlur = 12; } disc(g, p[0], p[1], s === 1 && !nouv ? 6.2 : 4.6, nouv || s === 0 ? 'rgba(150,170,230,.38)' : s === 1 ? '#ff6a45' : 'rgba(56,240,196,.75)'); g.shadowBlur = 0; }
      [['#ff6a45', 'malade'], ['rgba(56,240,196,.75)', 'guéri, immunisé'], ['rgba(150,170,230,.5)', 'jamais contaminé']].forEach(function (q, k) { disc(g, 34 + k * 160, 387, 5, q[0]); txt(g, q[1], 46 + k * 160, 392, MUT, 13); });
      // nouveaux cas à chaque maillon, comparés à R0^n
      fond(g, 556, 4, 338, 260); txt(g, 'Nouveaux cas à chaque maillon', 574, 28, INK, 15, 'left', 600);
      var mx = Math.max.apply(null, G.concat([8])) * 1.15, w = Math.min(30, 300 / Math.max(8, G.length)), H = 178;
      G.forEach(function (v, k) { var x = 574 + k * w, h = v / mx * H, e = Math.pow(R0, k), he = Math.min(H + 12, e / mx * H); g.fillStyle = '#ff6a45'; rr(g, x + 3, 236 - h, w - 6, h, 3); g.fill(); g.save(); g.setLineDash([3, 3]); g.strokeStyle = GOLD; g.lineWidth = 1.5; g.strokeRect(x + 3, 236 - he, w - 6, he); g.restore(); if (w > 20 || v > 99) txt(g, fr(v), x + w / 2, 230 - Math.min(h, H), INK, 12, 'center', 600, 'rgba(6,10,36,.9)'); txt(g, String(k), x + w / 2, 252, MUT, 12, 'center'); });
      txt(g, 'pointillés : R_0^n', 880, 28, GOLD, 13, 'right');
      var av = G[G.length - 2], re = av ? G[G.length - 1] / av : R0, tot = P.filter(function (q) { return q > 0; }).length;
      card(g, 556, 274, 164, 122, ORG); txt(g, 'Cas ÷ cas précédents', 574, 300, MUT, 13); txt(g, gen ? '× ' + fr(re, 1) : '—', 574, 342, ORG, 32, 'left', 800); txt(g, 'au dernier maillon', 574, 374, MUT, 13);
      card(g, 730, 274, 164, 122, MINT); txt(g, 'Déjà touchés', 748, 300, MUT, 13); txt(g, fr(tot / N * 100, tot / N < .1 ? 1 : 0) + ' %', 748, 342, MINT, 32, 'left', 800); txt(g, fr(tot) + ' sur ' + N, 748, 374, MUT, 13);
      rd.innerHTML = R0 <= 1 ? 'Avec R₀ ≤ 1, chaque malade en contamine <b>au plus un</b> : l’épidémie ne décolle pas.' : tot / N < .25 ? 'Au début, chaque maillon <b>multiplie</b> le nombre de cas par R₀ : la croissance est exponentielle.' : 'Les contacts tombent de plus en plus sur des personnes <b>déjà immunisées</b> : le facteur multiplicatif diminue, puis passe sous 1.';
    } };
  });

  /* ====================================================== 02 · Deux tunnels : avancer en ajoutant, avancer en multipliant */
  S.register('course', function (root) {
    var st = S.stage(root, 900, 400), g = st.g, tt = 0, PER = 2, TF = 20, W = 436, H = 246;
    var row = UI.row(root), L = lecture(row, { txt: '▶ Départ', avant: function () { if (tt >= TF) tt = 0; } }); UI.btn(row, '↺', function () { L.stop(); tt = 0; });
    var F = [{ n: 'Évolution linéaire', c: BLUE, d: function (t) { return 10 + 10 * t / PER; }, v: function () { return 10 / PER; }, op: '+ 10' }, { n: 'Évolution exponentielle', c: RED, d: function (t) { return 10 * Math.pow(2, t / PER); }, v: function (t) { return 10 * Math.pow(2, t / PER) * Math.LN2 / PER; }, op: '× 2' }];
    return { hide: function () { L.stop(); }, frame: function (t, dt) {
      if (!st.fit()) return; if (L.on) { tt = Math.min(TF, tt + dt); if (tt >= TF) L.stop(); } g.clearRect(0, 0, 900, 400);
      F.forEach(function (f, k) {
        var x0 = 8 + k * (W + 12), cx = x0 + W / 2, cy = 4 + H / 2, d = f.d(tt), v = f.v(tt), flou = U.smooth(40, 400, v), i, s;
        g.save(); rr(g, x0, 4, W, H, 16); g.clip(); g.fillStyle = '#050a24'; g.fillRect(x0, 4, W, H);
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { line(g, cx, cy, cx + q[0] * W, cy + q[1] * W * .7, f.c, 1.2); });
        for (i = -3; i <= 3; i++) { g.globalAlpha = .35; line(g, cx, cy, cx + i / 4 * W * 1.4, cy + W * .98, f.c, 1); line(g, cx, cy, cx + i / 4 * W * 1.4, cy - W * .98, f.c, 1); line(g, cx, cy, cx + W * 1.4, cy + i / 4 * W, f.c, 1); line(g, cx, cy, cx - W * 1.4, cy + i / 4 * W, f.c, 1); } g.globalAlpha = 1;
        var E = 6, r = d % E; g.strokeStyle = f.c;
        for (i = 1; i < 34; i++) { var z = i * E - r; if (z < .8) continue; s = 5.4 / z; g.globalAlpha = U.clamp(1.5 / Math.sqrt(z) - .1, 0, 1) * (1 - .8 * flou); g.lineWidth = Math.min(5, 1 + 4 * s); g.strokeRect(cx - s * W / 2 * 1.4, cy - s * W / 2, s * W * 1.4, s * W); }
        if (flou > 0 && L.on) { var rn = hasard(1 + Math.floor(t * 30)); for (i = 0; i < 70; i++) { var a = rn() * TAU, r1 = 20 + rn() * 180, lg = 20 + 110 * flou * rn(); g.globalAlpha = flou * .55; line(g, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, cx + Math.cos(a) * (r1 + lg), cy + Math.sin(a) * (r1 + lg), '#ffd9d4', 1.6); } }
        g.globalAlpha = 1; disc(g, cx, cy, 5, '#050a24'); g.restore();
        txt(g, f.n, x0 + 16, 30, '#fff', 17, 'left', 800, 'rgba(5,8,30,.9)'); txt(g, fr(v, v < 10 ? 1 : 0) + ' m/s', x0 + W - 14, 30, '#fff', 16, 'right', 600, 'rgba(5,8,30,.9)');
        txt(g, fr(d) + ' m', cx, 236, '#fff', 30, 'center', 800, 'rgba(5,8,30,.9)');
        // relevé toutes les PER secondes
        card(g, x0, 260, W, 136, f.c); txt(g, 'Distance relevée toutes les ' + PER + ' secondes (en m)', x0 + 18, 284, MUT, 13.5); var nb = Math.floor(tt / PER + 1e-6), deb = Math.max(0, nb - 5);
        for (i = deb; i <= nb; i++) { var xx = x0 + 44 + (i - deb) * 70, der = i === nb; txt(g, fr(f.d(i * PER)), xx, 326, der ? f.c : INK, der ? 19 : 16, 'center', der ? 800 : 400); if (i < nb) { g.strokeStyle = GOLD; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xx, 338); g.quadraticCurveTo(xx + 35, 362, xx + 70, 338); g.stroke(); txt(g, f.op, xx + 35, 376, GOLD, 15, 'center', 800); } }
      });
    } };
  });

  /* ====================================================== 02 · Suites arithmétique et géométrique avec le même nombre a */
  S.register('suites', function (root) {
    var st = S.stage(root, 900, 390), g = st.g, a = 1.2, N = 12, ym = 10, mode = 'discret';
    var row = UI.row(root); UI.slider(row, { label: 'a', min: 1.05, max: 2, step: .05, value: 1.2, dec: 2, color: GOLD, oninput: function (v) { a = v; } }); UI.slider(row, { label: 'nombre de termes', min: 5, max: 40, step: 1, value: 12, oninput: function (v) { N = v; } });
    UI.chips(row, [{ id: 'discret', label: 'suite (points)' }, { id: 'continu', label: 'fonction (courbe)' }], { value: 'discret', onchange: function (i) { mode = i; } });
    return { frame: function (t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 390); var m = Math.max(1 + a * N, Math.pow(a, N)) * 1.08; ym = Math.exp(plus(Math.log(ym), Math.log(m), dt, 7));
      var R = repere(g, [90, 28, 500, 300], N, ym, { mg: 82, nx: 'n', px: N > 20 ? 5 : N > 10 ? 2 : 1 }), k, lin = function (x) { return 1 + a * x; }, ex = function (x) { return Math.pow(a, x); };
      g.save(); g.beginPath(); g.rect(80, 4, 530, 340); g.clip(); [[lin, BLUE], [ex, RED]].forEach(function (f) {
        if (mode === 'continu') trace(g, 90, 590, 3, function (x) { return R.Y(f[0]((x - 90) / 500 * N)); }, f[1], 3.5);
        else for (k = 0; k <= N; k++) { if (k < N) line(g, R.X(k), R.Y(f[0](k)), R.X(k + 1), R.Y(f[0](k + 1)), f[1] + '55', 1, [3, 4]); disc(g, R.X(k), R.Y(f[0](k)), 5, f[1]); }
      }); g.restore();
      [[BLUE, 'On ajoute a', 'u_{n+1} = u_n + ' + fr(a, 2), mode === 'continu' ? 'y = 1 + ' + fr(a, 2) + ' x' : 'suite arithmétique, de raison ' + fr(a, 2), lin(N)], [RED, 'On multiplie par a', 'u_{n+1} = u_n × ' + fr(a, 2), mode === 'continu' ? 'y = ' + fr(a, 2) + '^x' : 'suite géométrique, de raison ' + fr(a, 2), ex(N)]].forEach(function (c, i) {
        var y = 6 + i * 193; card(g, 626, y, 266, 184, c[0]); txt(g, c[1], 646, y + 32, c[0], 20, 'left', 800); if (mode === 'discret') txt(g, c[2], 646, y + 68, INK, 21, 'left', 600); else txt(g, c[3], 646, y + 70, INK, 24, 'left', 600);
        txt(g, mode === 'discret' ? c[3] : i ? 'fonction exponentielle' : 'fonction affine', 646, y + 98, MUT, 14); txt(g, mode === 'discret' ? 'après ' + N + ' étapes' : 'pour x = ' + N, 646, y + 132, MUT, 14); txt(g, c[4] < 1000 ? fr(c[4], 1) : mots(Math.round(c[4])), 646, y + 164, c[0], 28, 'left', 800);
      });
    } };
  });

  /* ====================================================== Quiz en rafale (boutons + correction + score) */
  function rafale(root, items, choix) {
    var i = 0, rep = [], box = S.el('div', 'raf'); root.appendChild(box);
    function points() { return items.map(function (_, k) { return '<i class="' + (rep[k] === undefined ? '' : rep[k] ? 'ok' : 'ko') + (k === i ? ' cur' : '') + '"></i>'; }).join(''); }
    function bouton(p, html, cls, fn) { var b = S.el('button', cls, html); b.type = 'button'; b.addEventListener('click', function (e) { e.stopPropagation(); fn(b); }); ['keydown', 'keyup'].forEach(function (k) { b.addEventListener(k, function (e) { e.stopPropagation(); }); }); p.appendChild(b); return b; }
    function question() {
      var it = items[i]; box.innerHTML = ''; box.appendChild(S.el('div', 'raf-n', (i + 1) + ' / ' + items.length)); box.appendChild(S.el('div', 'raf-q', it.q));
      var r = S.el('div', 'raf-b'), ex = S.el('div', 'raf-e'), f = S.el('div', 'raf-f'), pts = S.el('div', 'raf-pts', points()), nx, bs = {};
      choix.forEach(function (c) { bs[c.id] = bouton(r, c.label, 'raf-c', function (b) { if (!nx.hidden) return; rep[i] = c.id === it.r; b.classList.add(rep[i] ? 'ok' : 'ko'); bs[it.r].classList.add('ok'); Object.keys(bs).forEach(function (k) { bs[k].disabled = true; }); ex.innerHTML = it.e; ex.classList.add('vu'); nx.hidden = false; pts.innerHTML = points(); }); bs[c.id].style.setProperty('--c', c.color); });
      box.appendChild(r); box.appendChild(ex); f.appendChild(pts); nx = bouton(f, i === items.length - 1 ? 'Bilan ▸' : 'Suivant ▸', 'raf-s', function () { if (i === items.length - 1) bilan(); else { i++; question(); } }); nx.hidden = true; box.appendChild(f);
    }
    function bilan() {
      var s = rep.filter(Boolean).length; box.innerHTML = ''; box.appendChild(S.el('div', 'raf-score', '<b>' + s + '</b> / ' + items.length)); box.appendChild(S.el('div', 'raf-pts', points()));
      box.appendChild(S.el('div', 'raf-q', s === items.length ? 'Sans faute !' : s >= items.length * .7 ? 'Bien vu.' : 'L’intuition résiste encore…')); var f = S.el('div', 'raf-f milieu'); bouton(f, '↺ Recommencer', 'raf-s', function () { i = 0; rep = []; question(); }); box.appendChild(f);
    }
    question(); return {};
  }
  S.register('detective', function (root) {
    return rafale(root, [
      { q: '<span class="nb">5 &nbsp; 10 &nbsp; 15 &nbsp; 20 &nbsp; 25</span>', r: 'l', e: 'On ajoute toujours <b>5</b>. Les rapports, eux, changent : 2 ; 1,5 ; 1,33…' },
      { q: '<span class="nb">3 &nbsp; 6 &nbsp; 12 &nbsp; 24 &nbsp; 48</span>', r: 'e', e: 'On multiplie toujours par <b>2</b>. Les écarts, eux, grandissent : 3 ; 6 ; 12 ; 24.' },
      { q: '<span class="nb">1 &nbsp; 4 &nbsp; 9 &nbsp; 16 &nbsp; 25</span>', r: 'n', e: 'Ni écart constant (3 ; 5 ; 7 ; 9), ni rapport constant (4 ; 2,25 ; 1,78…). Ce sont les <b>carrés</b> : la croissance accélère sans être exponentielle.' },
      { q: 'Un loyer augmente de <b>10 € par an</b>.', r: 'l', e: 'Chaque année on <b>ajoute</b> la même somme : évolution linéaire.' },
      { q: 'Un loyer augmente de <b>2 % par an</b>.', r: 'e', e: 'Chaque année on <b>multiplie</b> par 1,02. Un pourcentage constant, c’est un facteur constant.' },
      { q: '<span class="nb">200 &nbsp; 202 &nbsp; 204,02 &nbsp; 206,06 &nbsp; 208,12</span>', r: 'e', e: 'On dirait que l’on ajoute 2… mais 202 ÷ 200 = 204,02 ÷ 202 = <b>1,01</b>. Une exponentielle lente ressemble à une droite, au début.' },
      { q: '<span class="nb">1 000 &nbsp; 900 &nbsp; 810 &nbsp; 729</span>', r: 'e', e: 'On multiplie toujours par <b>0,9</b>. Un facteur inférieur à 1 donne une <b>décroissance</b> exponentielle.' },
      { q: 'Une bougie perd <b>2 cm par heure</b>.', r: 'l', e: 'On <b>retire</b> la même longueur chaque heure : évolution linéaire, décroissante.' }
    ], [{ id: 'l', label: '＋ Linéaire', color: BLUE }, { id: 'e', label: '× Exponentielle', color: RED }, { id: 'n', label: 'Ni l’un ni l’autre', color: VIOL }]);
  });
  S.register('vraifaux', function (root) {
    return rafale(root, [
      { q: 'Une croissance exponentielle est toujours rapide.', r: 'f', e: 'À 0,1 % par an, il faut environ <b>700 ans</b> pour doubler. « Exponentielle » décrit la <b>façon</b> de croître, pas la vitesse.' },
      { q: 'Un taux de croissance constant donne une croissance exponentielle.', r: 'v', e: 'Δn/n constant : à chaque période, on multiplie par le même nombre 1 + Δn/n.' },
      { q: 'À 5 % par an, une grandeur double en 20 ans.', r: 'f', e: '70 ÷ 5 = <b>14 ans</b>. Le « 100 ÷ 5 = 20 ans » oublie que les 5 % s’appliquent aussi à ce qui a déjà été gagné.' },
      { q: 'Un prix augmente de 50 %, puis baisse de 50 % : il retrouve sa valeur.', r: 'f', e: '1,5 × 0,5 = <b>0,75</b> : il a perdu un quart de sa valeur. Les pourcentages se multiplient, ils ne s’ajoutent pas.' },
      { q: 'Si une quantité double chaque jour et remplit un lac en 30 jours, il est à moitié plein le 29<sup>e</sup> jour.', r: 'v', e: 'Un jour avant la fin, il y en avait deux fois moins.' },
      { q: 'Doubler les réserves d’une ressource double la durée pendant laquelle on peut l’exploiter.', r: 'f', e: 'C’est vrai si la consommation est constante. Si elle croît de 7 % par an, on ne gagne que <b>10 ans</b> environ : un temps de doublement.' },
      { q: 'En 10 doublements, on multiplie à peu près par 1 000.', r: 'v', e: '2<sup>10</sup> = <b>1 024</b>. Et donc par un million en 20 doublements, un milliard en 30.' },
      { q: 'La population mondiale croît aujourd’hui de façon exponentielle.', r: 'f', e: 'Son taux de croissance n’est pas constant : il est passé d’environ 2 % par an dans les années 1960 à <b>moins de 1 %</b>.' }
    ], [{ id: 'v', label: 'Vrai', color: VERT }, { id: 'f', label: 'Faux', color: RED }]);
  });

  /* ====================================================== 03 · Δn proportionnel à n */
  S.register('proportion', function (root) {
    var st = S.stage(root, 900, 390), g = st.g, tx = .25, mode = 'exp', Hh, an = 1, ech = 1;
    var row = UI.row(root); UI.btn(row, 'Période suivante', function () { if (an < 1 || Hh.length > 7) return; Hh.push(Hh[Hh.length - 1] + D(Hh.length - 1)); an = 0; }, 'main');
    UI.btn(row, '↺', function () { raz(); }); UI.slider(row, { label: 'Δn/n', min: .1, max: 1, step: .05, value: .25, color: ROSE, fmt: function (v) { return fr(v * 100) + ' %'; }, oninput: function (v) { tx = v; raz(); } });
    UI.chips(row, [{ id: 'exp', label: 'Δn proportionnel à n' }, { id: 'lin', label: 'Δn constant' }], { value: 'exp', onchange: function (i) { mode = i; raz(); } }); var rd = UI.readout(root); function raz() { Hh = [100]; an = 1; } function D(k) { return mode === 'exp' ? Hh[k] * tx : 100 * tx; } raz();
    return { frame: function (t, dt) {
      if (!st.fit()) return; an = Math.min(1, an + dt * 1.4); g.clearRect(0, 0, 900, 390); fond(g, 6, 4, 500, 382);
      var k = Hh.length - 1, n = Hh[k], d = D(k), e = U.ease(an), cib = Math.min(1, 440 / ((n + d) * 1.45)); ech = plus(ech, cib, dt, 5);
      var u = 1.45 * ech, h = 120, x = 36, y = 120, wn = n * u, wd = d * u;
      if (an < 1 && k > 0) { var np = Hh[k - 1]; g.fillStyle = BLUE; rr(g, x, y, wn, h, 8); g.fill(); g.globalAlpha = 1 - e; g.fillStyle = ROSE; g.fillRect(x + np * u, y, (n - np) * u, h); g.globalAlpha = 1; }
      else { g.fillStyle = BLUE; rr(g, x, y, wn, h, 8); g.fill(); }
      g.globalAlpha = k ? U.smooth(.5, 1, an) : 1; g.fillStyle = ROSE; g.shadowColor = ROSE; g.shadowBlur = 16; rr(g, x + wn + 2, y, wd * (k ? U.smooth(.4, 1, an) : 1), h, 6); g.fill(); g.shadowBlur = 0; txt(g, 'Δn', x + wn + wd / 2 + 2, y - 12, ROSE, 20, 'center', 800); g.globalAlpha = 1;
      txt(g, 'n = ' + fr(n), x + wn / 2, y + h / 2 + 8, '#06122e', Math.min(26, wn / 4), 'center', 800);
      txt(g, 'période ' + k, 36, 38, MUT, 15); txt(g, 'population n et son augmentation Δn', 36, 62, INK, 16, 'left', 600);
      txt(g, 'Δn', 150, 296, ROSE, 26, 'center', 800); line(g, 126, 308, 174, 308, INK, 2); txt(g, 'n', 150, 336, BLUE, 26, 'center', 800); txt(g, '=', 200, 318, INK, 26, 'center'); txt(g, fr(d), 250, 296, ROSE, 24, 'center', 600); line(g, 216, 308, 284, 308, INK, 2); txt(g, fr(n), 250, 336, BLUE, 24, 'center', 600); txt(g, '=', 312, 318, INK, 26, 'center'); txt(g, fr(d / n * 100, d / n < .1 ? 1 : 0) + ' %', 385, 320, GOLD, 34, 'center', 800);
      fond(g, 518, 4, 376, 382); ['période', 'n', 'Δn', 'Δn/n'].forEach(function (s, i) { txt(g, s, 565 + i * 92, 34, i === 1 ? BLUE : i === 2 ? ROSE : i === 3 ? GOLD : MUT, 16, 'center', 600); }); line(g, 536, 46, 876, 46, 'rgba(255,255,255,.25)', 1);
      Hh.forEach(function (v, i) { var yy = 76 + i * 39; if (i === k) { g.fillStyle = 'rgba(255,255,255,.07)'; rr(g, 530, yy - 24, 352, 34, 8); g.fill(); } [String(i), fr(v), '+ ' + fr(D(i)), fr(D(i) / v * 100, D(i) / v < .1 ? 1 : 0) + ' %'].forEach(function (s, j) { txt(g, s, 565 + j * 92, yy, j === 1 ? BLUE : j === 2 ? ROSE : j === 3 ? GOLD : MUT, 18, 'center', j === 3 ? 800 : 400); }); });
      rd.innerHTML = mode === 'exp' ? 'Plus la population est grande, plus elle augmente. Le <b>taux de croissance Δn/n reste constant</b> : la croissance est exponentielle.' : 'L’augmentation est toujours la même, donc elle pèse <b>de moins en moins</b> : le taux Δn/n diminue. La croissance est linéaire.';
    } };
  });

  /* ====================================================== 03 · Mille ans de sommeil et 2,25 % d'intérêts */
  S.register('capsule', function (root) {
    var st = S.stage(root, 900, 390), g = st.g, an = 0, tx = 2.25, ym = 4;
    var row = UI.row(root), L = lecture(row, { txt: '▶ Dormir 1 000 ans', avant: function () { if (an >= 1000) an = 0; } }), sa = UI.slider(row, { label: 'année', min: 0, max: 1000, step: 1, value: 0, oninput: function (v) { L.stop(); an = v; } });
    UI.slider(row, { label: 'taux', min: 0, max: 5, step: .25, value: 2.25, color: GOLD, fmt: function (v) { return fr(v, 2) + ' %'; }, oninput: function (v) { tx = v; } });
    function C(t) { return Math.pow(1 + tx / 100, t); }
    return { hide: function () { L.stop(); }, frame: function (t, dt) {
      if (!st.fit()) return; if (L.on) { an = Math.min(1000, an + dt * 95); sa.set(an); if (an >= 1000) L.stop(); } g.clearRect(0, 0, 900, 390); fond(g, 6, 4, 290, 382);
      // capsule de sommeil : une dormeuse, du givre, un voyant
      g.fillStyle = '#26356f'; rr(g, 76, 26, 150, 250, 75); g.fill(); g.fillStyle = '#0c1740'; rr(g, 90, 40, 122, 222, 61); g.fill();
      g.fillStyle = '#5a3b8f'; rr(g, 112, 142, 78, 112, 30); g.fill(); g.fillStyle = '#e9b48c'; disc(g, 151, 108, 29, '#e9b48c'); g.fillStyle = '#3a2258'; g.beginPath(); g.arc(151, 104, 31, Math.PI, TAU); g.quadraticCurveTo(170, 92, 151, 90); g.quadraticCurveTo(132, 92, 120, 104); g.fill(); g.fillRect(119, 102, 8, 34); g.fillRect(175, 102, 8, 34);
      [[141, 111], [161, 111]].forEach(function (p) { g.strokeStyle = '#3a2258'; g.lineWidth = 2; g.beginPath(); g.arc(p[0], p[1], 5, .2, Math.PI - .2); g.stroke(); }); g.beginPath(); g.arc(151, 122, 4, .2, Math.PI - .2); g.stroke();
      var gl = g.createLinearGradient(90, 40, 212, 262); gl.addColorStop(0, 'rgba(160,230,255,.42)'); gl.addColorStop(.45, 'rgba(120,200,255,.08)'); gl.addColorStop(1, 'rgba(160,230,255,.34)'); g.fillStyle = gl; rr(g, 90, 40, 122, 222, 61); g.fill();
      var rn = hasard(5); for (var i = 0; i < 26; i++) { var fx = 96 + rn() * 110, fy = 50 + ((rn() * 200 + t * 9) % 200); disc(g, fx, fy, 1 + rn() * 1.6, 'rgba(230,248,255,.6)'); }
      for (i = 0; i < 3; i++) { var ph = (t * .35 + i / 3) % 1; g.globalAlpha = Math.sin(Math.PI * ph) * .9; txt(g, 'z', 200 + 34 * ph + 8 * Math.sin(ph * 6), 84 - 52 * ph, INK, 14 + 12 * ph, 'center', 800); } g.globalAlpha = 1;
      disc(g, 151, 270, 4, Math.sin(t * 4) > 0 ? VERT : '#1e5a3a'); txt(g, 'année ' + fr(an), 151, 316, INK, 28, 'center', 800); txt(g, 'dépôt : 1 € à ' + fr(tx, 2) + ' % par an', 151, 346, MUT, 15, 'center');
      var c = C(an), s = 1 + tx / 100 * an; ym = Math.exp(plus(Math.log(ym), Math.log(Math.max(4, c * 1.12)), dt, 9));
      var R = repere(g, [396, 116, 474, 230], 1000, ym, { mg: 84, px: 250, nx: 'années', fy: function (v) { return mots(v) + ' €'; } });
      g.save(); g.beginPath(); g.rect(390, 90, 500, 262); g.clip(); trace(g, 396, R.X(an), 3, function (x) { return R.Y(1 + tx / 100 * (x - 396) / 474 * 1000); }, BLUE, 3); trace(g, 396, R.X(an), 3, function (x) { return R.Y(C((x - 396) / 474 * 1000)); }, GOLD, 3.5); g.restore(); disc(g, R.X(an), R.Y(c), 6, GOLD);
      card(g, 312, 4, 286, 78, GOLD); txt(g, 'Intérêts sur les intérêts', 330, 28, MUT, 14); txt(g, (c < 1e6 ? fr(c, 2) : mots(c)) + ' €', 330, 62, GOLD, 26, 'left', 800);
      card(g, 608, 4, 286, 78, BLUE); txt(g, 'Intérêts sur le dépôt seul', 626, 28, MUT, 14); txt(g, fr(s, 2) + ' €', 626, 62, BLUE, 26, 'left', 800);
    } };
  });

  /* ====================================================== 03 · Temps de doublement */
  S.register('doublement', function (root) {
    var st = S.stage(root, 900, 390), g = st.g, p = 7, saut = 0;
    var row = UI.row(root); var ch, sp = UI.slider(row, { label: 'taux de croissance p', min: 1, max: 14, step: .5, value: 7, color: GOLD, fmt: function (v) { return fr(v, v % 1 ? 1 : 0) + ' % par an'; }, w: 6.5, oninput: function (v) { p = v; ch.set(String(v)); } });
    ch = UI.chips(row, [{ id: '1', label: '1 %' }, { id: '2', label: '2 %' }, { id: '7', label: '7 %' }, { id: '10', label: '10 %' }], { value: '7', onchange: function (i) { p = +i; sp.set(p); } });
    var rd = UI.readout(root);
    return { frame: function (t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 390); saut = (saut + dt * .55) % 6; var TD = Math.LN2 / Math.log(1 + p / 100), xm = 5.15 * TD, f = function (x) { return Math.pow(2, x / TD); };
      var R = repere(g, [80, 30, 540, 296], xm, 35, { mg: 70, nx: 'années', px: [1, 2, 5, 10, 20, 50, 100].filter(function (q) { return xm / q <= 9; })[0], fy: function (v) { return '× ' + fr(v); } }), k, C = [MINT, BLUE, VIOL, ROSE, ORG];
      for (k = 0; k < 5; k++) { var x = R.X(k * TD), w = R.X(TD) - R.X(0), h = R.Y(0) - R.Y(Math.pow(2, k + 1)); g.globalAlpha = .28; g.fillStyle = C[k]; g.fillRect(x, R.Y(0) - h, w, h); g.globalAlpha = 1; line(g, x + w, R.Y(0), x + w, R.Y(0) - h, C[k], 2, [5, 4]); txt(g, 'T_D', x + w / 2, R.Y(0) - 8, C[k], 16, 'center', 800); disc(g, x + w, R.Y(0) - h, 5, C[k]); txt(g, '× ' + Math.pow(2, k + 1), x + w - 9, R.Y(0) - h - 8, C[k], 16, 'right', 800, 'rgba(6,10,36,.8)'); }
      trace(g, 80, 620, 3, function (q) { return R.Y(f((q - 80) / 540 * xm)); }, '#fff', 3); var s = Math.min(5, saut); g.shadowColor = '#fff'; g.shadowBlur = 14; disc(g, R.X(s * TD), R.Y(Math.pow(2, s)), 7, '#fff'); g.shadowBlur = 0;
      card(g, 652, 8, 240, 118, GOLD); txt(g, 'Règle des 70', 672, 34, MUT, 15); txt(g, 'T_D ≈ 70 ÷ ' + fr(p, p % 1 ? 1 : 0), 672, 68, INK, 22, 'left', 600); txt(g, '≈ ' + fr(70 / p, 70 / p < 20 ? 1 : 0) + ' ans', 672, 106, GOLD, 30, 'left', 800);
      card(g, 652, 136, 240, 104, MINT); txt(g, 'Valeur exacte', 672, 162, MUT, 15); txt(g, fr(TD, 1) + ' ans', 672, 200, MINT, 28, 'left', 800); txt(g, '(1 + ' + fr(p / 100, 3).replace(/0+$/, '') + ')^{' + fr(TD, 1) + '} = 2', 672, 226, INK, 15);
      card(g, 652, 250, 240, 132, ROSE); txt(g, 'En un siècle', 672, 276, MUT, 15); txt(g, fr(100 / TD, 1) + ' doublements', 672, 306, INK, 19, 'left', 600); txt(g, '× ' + (Math.pow(1 + p / 100, 100) < 100 ? fr(Math.pow(1 + p / 100, 100), 1) : mots(Math.round(Math.pow(1 + p / 100, 100)))), 672, 348, ROSE, 28, 'left', 800);
      rd.innerHTML = 'Où que l’on se place sur la courbe, il faut <b>toujours la même durée</b> T<sub>D</sub> pour doubler.';
    } };
  });

  /* ====================================================== 03 · Population mondiale réelle, taux et vérification du doublement */
  var POP = [[1400, 442], [1500, 503], [1600, 516], [1700, 592], [1750, 746], [1800, 985], [1810, 1023], [1820, 1093], [1830, 1184], [1840, 1240], [1850, 1287], [1860, 1314], [1870, 1376], [1880, 1444], [1890, 1546], [1900, 1647], [1910, 1777], [1920, 1909], [1930, 2084], [1940, 2327], [1945, 2435]];
  [2499, 2543, 2590, 2640, 2692, 2746, 2801, 2858, 2916, 2970, 3019, 3068, 3127, 3196, 3267, 3337, 3406, 3475, 3547, 3621, 3695, 3770, 3845, 3920, 3996, 4069, 4143, 4216, 4290, 4366, 4444, 4525, 4608, 4692, 4776, 4862, 4950, 5041, 5132, 5224, 5316, 5406, 5493, 5577, 5661, 5743, 5825, 5906, 5987, 6068, 6149, 6231, 6312, 6394, 6476, 6558, 6641, 6726, 6812, 6898, 6986, 7073, 7162, 7251, 7339, 7427, 7513, 7600, 7684, 7765, 7841, 7909, 7980, 8045, 8142].forEach(function (v, i) { POP.push([1950 + i, v]); });
  function pop(a) { if (a <= POP[0][0]) return POP[0][1]; for (var i = 1; i < POP.length; i++) if (a <= POP[i][0]) { var p = POP[i - 1], q = POP[i]; return p[1] * Math.pow(q[1] / p[1], (a - p[0]) / (q[0] - p[0])); } return POP[POP.length - 1][1]; }
  function taux(a) { var d = a > 1955 ? 2 : a > 1800 ? 8 : 40, b = Math.max(1400, a - d), c = Math.min(2024, a + d); return (Math.pow(pop(c) / pop(b), 1 / (c - b)) - 1) * 100; }
  S.register('population', function (root) {
    var st = S.stage(root, 900, 390), g = st.g, a = 1951, b = 1988, x0 = 1800, tx = true, pr = null, B = [84, 28, 540, 300];
    var row = UI.row(root), ch = UI.chips(row, [{ id: '1400', label: 'depuis 1400' }, { id: '1800', label: 'depuis 1800' }, { id: '1940', label: 'depuis 1940' }], { value: '1800', onchange: function (i) { x0 = +i; a = Math.max(a, x0); } });
    UI.chips(row, [{ id: 't', label: 'taux de croissance', color: ROSE }], { multi: true, value: ['t'], onchange: function (i, v) { tx = v.length > 0; } }); UI.btn(row, '1951 – 1988', function () { a = 1951; b = 1988; }); UI.btn(row, '1987 – 2024', function () { a = 1987; b = 2024; });
    var rd = UI.readout(root); rd.innerHTML = 'Déplacer les deux curseurs dorés pour choisir une période.';
    function A(x) { return Math.round(U.clamp(x0 + (x - B[0]) / B[2] * (2024 - x0), x0, 2024)); } function X(v) { return B[0] + (v - x0) / (2024 - x0) * B[2]; }
    S.pointer(st, { down: function (x) { pr = Math.abs(x - X(a)) < Math.abs(x - X(b)) ? 'a' : 'b'; mv(x); }, drag: mv, up: function () { pr = null; } });
    function mv(x) { if (pr === 'a') a = Math.min(A(x), b - 1); else if (pr === 'b') b = Math.max(A(x), a + 1); }
    return { frame: function () {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 390); var R = repere(g, B, 2024, 8500, { x0: x0, mg: 74, px: x0 < 1700 ? 100 : x0 < 1900 ? 50 : 20, fx: function (v) { return String(v); }, fy: function (v) { return v ? fr(v / 1000) + ' Md' : '0'; } });
      g.beginPath(); g.moveTo(B[0], R.Y(0)); for (var x = B[0]; x <= B[0] + B[2]; x += 2) g.lineTo(x, R.Y(pop(x0 + (x - B[0]) / B[2] * (2024 - x0)))); g.lineTo(B[0] + B[2], R.Y(0)); g.fillStyle = 'rgba(92,200,255,.2)'; g.fill(); trace(g, B[0], B[0] + B[2], 2, function (x) { return R.Y(pop(x0 + (x - B[0]) / B[2] * (2024 - x0))); }, BLUE, 3);
      if (tx) { trace(g, B[0], B[0] + B[2], 2, function (x) { return B[1] + B[3] - U.clamp(taux(x0 + (x - B[0]) / B[2] * (2024 - x0)), 0, 2.6) / 2.6 * B[3]; }, ROSE, 2.5, [7, 4]); [1, 2].forEach(function (q) { txt(g, q + ' %', B[0] + B[2] + 4, B[1] + B[3] - q / 2.6 * B[3] + 4, ROSE, 12); }); }
      [[a, 'a'], [b, 'b']].forEach(function (c) { var xx = X(c[0]), y = R.Y(pop(c[0])); var ye = c[1] === 'b' && X(b) - X(a) < 48 ? 26 : 0; line(g, xx, B[1] - 6, xx, R.Y(0), GOLD, 2, [6, 4]); disc(g, xx, y, 6, GOLD); g.fillStyle = GOLD; rr(g, xx - 22, R.Y(0) - 30 - ye, 44, 22, 8); g.fill(); txt(g, String(c[0]), xx, R.Y(0) - 14 - ye, '#0a0c20', 14, 'center', 800); });
      var na = pop(a), nb = pop(b), p = (Math.pow(nb / na, 1 / (b - a)) - 1) * 100;
      card(g, 662, 8, 230, 116, BLUE); txt(g, 'De ' + a + ' à ' + b + ' : ' + (b - a) + ' ans', 682, 34, MUT, 15); txt(g, fr(na / 1000, 2) + ' → ' + fr(nb / 1000, 2) + ' Md', 682, 66, INK, 20, 'left', 600); txt(g, '× ' + fr(nb / na, 2), 682, 104, BLUE, 28, 'left', 800);
      card(g, 662, 134, 230, 94, ROSE); txt(g, 'Taux annuel moyen', 682, 160, MUT, 15); txt(g, fr(p, 2) + ' %', 682, 202, ROSE, 28, 'left', 800);
      card(g, 662, 238, 230, 144, GOLD); txt(g, 'À ce taux, doublement en', 682, 264, MUT, 15); txt(g, '70 ÷ ' + fr(p, 2) + ' ≈ ' + (p > .02 ? fr(70 / p) : '∞') + ' ans', 682, 298, GOLD, 21, 'left', 800); txt(g, Math.abs(nb / na - 2) < .07 ? '✓ la population a doublé' : 'durée choisie : ' + (b - a) + ' ans', 682, 330, Math.abs(nb / na - 2) < .07 ? VERT : MUT, 15, 'left', 600);
      txt(g, '— population', 682, 366, BLUE, 13, 'left', 600); if (tx) txt(g, '- - taux', 790, 366, ROSE, 13, 'left', 600);
    } };
  });

  /* ====================================================== 04 · Bactéries : une boîte pleine en une heure */
  function pct(f) { var v = f * 100; return v > 99 && v < 100 ? fr(Math.min(99.9, v), 1) + ' %' : v >= 10 || v === 0 ? fr(v, v % 1 && v < 99.5 && v > 0 ? 1 : 0) + ' %' : v >= .095 ? fr(v, 1) + ' %' : v >= .001 ? fr(v, 3) + ' %' : '≈ 0 %'; }
  S.register('bacteries', function (root) {
    var st = S.stage(root, 900, 400), g = st.g, m = 50, NC = 32, ord = [], rnd = hasard(11), i;
    for (i = 0; i < NC * NC; i++) ord.push(i); for (i = ord.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), q = ord[i]; ord[i] = ord[j]; ord[j] = q; }
    var row = UI.row(root), L = lecture(row, { txt: '▶ Laisser pousser', avant: function () { if (m >= 60) m = 48; } }), sl = UI.slider(row, { label: 'minute', min: 45, max: 60, step: 1, value: 50, color: ROSE, oninput: function (v) { L.stop(); m = v; } }); UI.btn(row, '− 1 minute', function () { L.stop(); m = Math.max(45, Math.round(m) - 1); sl.set(m); });
    return { hide: function () { L.stop(); }, frame: function (t, dt) {
      if (!st.fit()) return; if (L.on) { m = Math.min(60, m + dt * .9); sl.set(Math.floor(m)); if (m >= 60) L.stop(); }
      g.clearRect(0, 0, 900, 400); var mn = Math.floor(m + 1e-9), f = Math.pow(2, m - 60), nb = Math.round(f * NC * NC), X = 26, Y = 12, c = 11.7;
      g.fillStyle = '#0a1436'; rr(g, X - 8, Y - 6, NC * c + 16, NC * c + 14, 16); g.fill(); g.strokeStyle = 'rgba(200,225,255,.55)'; g.lineWidth = 3; g.stroke();
      for (i = 0; i < nb; i++) { var o = ord[i], x = X + (o % NC) * c + c / 2, y = Y + Math.floor(o / NC) * c + c / 2, a = o * 1.7 + .25 * Math.sin(t * 2 + o); g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = o % 3 ? '#ff7fc0' : '#ff9ccf'; rr(g, -5.6, -3.4, 11.2, 6.8, 3.4); g.fill(); g.restore(); }
      // horloge
      var hx = 520, hy = 88; disc(g, hx, hy, 66, 'rgba(255,255,255,.08)'); g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(hx, hy, 66, 0, TAU); g.stroke(); for (i = 0; i < 12; i++) { var an = i * TAU / 12; line(g, hx + 56 * Math.cos(an), hy + 56 * Math.sin(an), hx + 62 * Math.cos(an), hy + 62 * Math.sin(an), MUT, 2); }
      g.fillStyle = 'rgba(255,111,181,.35)'; g.beginPath(); g.moveTo(hx, hy); g.arc(hx, hy, 54, -TAU / 4, -TAU / 4 + m / 60 * TAU); g.fill(); line(g, hx, hy, hx + 50 * Math.cos(-TAU / 4 + m / 60 * TAU), hy + 50 * Math.sin(-TAU / 4 + m / 60 * TAU), GOLD, 4); disc(g, hx, hy, 5, GOLD);
      card(g, 436, 170, 200, 92, ROSE); txt(g, 'Minute ' + mn, 454, 195, MUT, 15); txt(g, 'occupé : ' + pct(Math.pow(2, mn - 60)), 454, 238, ROSE, 22, 'left', 800);
      card(g, 436, 272, 200, 116, MINT); txt(g, 'Place libre', 454, 298, MUT, 15); txt(g, pct(1 - Math.pow(2, mn - 60)), 454, 338, MINT, 28, 'left', 800); txt(g, mn < 57 ? '« Il reste de la place ! »' : mn < 60 ? '« On se serre un peu… »' : 'Plus rien.', 454, 370, INK, 14);
      fond(g, 650, 4, 242, 388); txt(g, 'minute', 700, 30, MUT, 15, 'center', 600); txt(g, 'recouvert', 820, 30, MUT, 15, 'center', 600);
      for (i = 0; i < 11; i++) { var mi = 50 + i, yy = 60 + i * 31.5, vu = mi <= mn; if (mi === mn) { g.fillStyle = 'rgba(255,111,181,.25)'; rr(g, 662, yy - 20, 218, 28, 8); g.fill(); } txt(g, String(mi), 700, yy, vu ? INK : 'rgba(255,255,255,.25)', 18, 'center', vu ? 600 : 400); txt(g, vu ? pct(Math.pow(2, mi - 60)) : '?', 820, yy, vu ? ROSE : 'rgba(255,255,255,.25)', 18, 'center', 800); }
    } };
  });

  /* ====================================================== 04 · Des boîtes en plus : combien de minutes gagnées ? */
  S.register('boites', function (root) {
    var st = S.stage(root, 900, 330), g = st.g, k = 0, an = 1, row = UI.row(root); UI.btn(row, 'Une minute de plus', function () { if (an >= 1 && k < 7) { k++; an = 0; } }, 'main'); UI.btn(row, '↺', function () { k = 0; an = 1; }); var rd = UI.readout(root);
    return { frame: function (t, dt) {
      if (!st.fit()) return; an = Math.min(1, an + dt * .7); g.clearRect(0, 0, 900, 330); fond(g, 6, 4, 600, 322); var N = Math.pow(2, k), nc = Math.pow(2, Math.ceil(k / 2)), nl = N / nc, c = Math.min(560 / nc, 290 / nl, 190), w = c * .88, h = w * .82, x0 = 306 - nc * c / 2, y0 = 165 - nl * c * .9 / 2;
      for (var i = 0; i < N; i++) { var li = Math.floor(i / nc), co = i % nc, neuf = k > 0 && (k % 2 ? co >= nc / 2 : li >= nl / 2), x = x0 + co * c + (c - w) / 2, y = y0 + li * c * .9, r = Math.min(8, w / 6), f = neuf ? U.ease((an - .35) / .65) : 1; g.globalAlpha = neuf ? U.smooth(0, .3, an) : 1; g.fillStyle = 'rgba(255,255,255,.06)'; rr(g, x, y, w, h, r); g.fill(); g.save(); rr(g, x, y, w, h, r); g.clip(); g.fillStyle = neuf ? '#ffa3d2' : '#ff6fb5'; g.fillRect(x, y + h * (1 - f), w, h * f); g.restore(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = Math.max(1, Math.min(3, w / 30)); rr(g, x, y, w, h, r); g.stroke(); g.globalAlpha = 1; }
      card(g, 620, 8, 272, 96, GOLD); txt(g, 'Minute', 640, 36, MUT, 15); txt(g, String(60 + k), 640, 84, GOLD, 40, 'left', 800); card(g, 620, 114, 272, 96, ROSE); txt(g, 'Boîtes pleines', 640, 142, MUT, 15); txt(g, fr(N), 640, 190, ROSE, 40, 'left', 800); card(g, 620, 220, 272, 104, MINT); txt(g, 'Pour la minute suivante, il faut', 640, 248, MUT, 15); txt(g, N === 1 ? '1 nouvelle boîte' : fr(N) + ' nouvelles boîtes', 640, 294, MINT, 24, 'left', 800);
      rd.innerHTML = 'Il faut trouver <b>autant d’espace nouveau que tout l’espace déjà occupé</b>… pour gagner une seule minute.';
    } };
  });

  /* ====================================================== 04 · Vampires : à chaque repas, un humain de moins et un vampire de plus */
  function chauve(g, x, y, s, a, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; var w = Math.sin(a) * 7; g.beginPath(); g.moveTo(0, -4); g.quadraticCurveTo(-10, -12 - w, -26, -6 - w); g.quadraticCurveTo(-20, 0, -18, 6 - w * .4); g.quadraticCurveTo(-10, 0, 0, 9); g.quadraticCurveTo(10, 0, 18, 6 - w * .4); g.quadraticCurveTo(20, 0, 26, -6 - w); g.quadraticCurveTo(10, -12 - w, 0, -4); g.fill(); g.beginPath(); g.moveTo(-4, -4); g.lineTo(-4, -11); g.lineTo(0, -6); g.lineTo(4, -11); g.lineTo(4, -4); g.fill(); g.restore(); }
  S.register('vampires', function (root) {
    var PER = { j: [1 / 365.25, 'un repas par jour'], s: [7 / 365.25, 'un repas par semaine'], m: [1 / 12, 'un repas par mois'], a: [1, 'un repas par an'], d: [11, 'un repas tous les 11 ans'] };
    var st = S.stage(root, 900, 390), g = st.g, id = 'j', cr = 0, D, av = 0, row = UI.row(root);
    var L = lecture(row, { txt: '▶ Lancer', avant: function () { if (av >= 1) av = 0; } });
    UI.chips(row, [{ id: 'j', label: 'jour' }, { id: 's', label: 'semaine' }, { id: 'm', label: 'mois' }, { id: 'a', label: 'an' }, { id: 'd', label: '11 ans' }], { value: 'j', onchange: function (i) { id = i; calc(); } });
    UI.slider(row, { label: 'natalité humaine', min: 0, max: 2, step: .5, value: 0, color: BLUE, fmt: function (v) { return fr(v, 1) + ' % / an'; }, w: 5.5, oninput: function (v) { cr = v; calc(); } }); var rd = UI.readout(root);
    function calc() { var T = PER[id][0], H = 5e8, V = 1, t = 0, k = 0; D = [[0, H, V]]; while (H > 0 && k < 200) { H *= Math.pow(1 + cr / 100, T); t += T; k++; var mange = Math.min(V, H); H -= V; V += mange; D.push([t, Math.max(0, H), V]); } av = 1; L.stop(); }
    function duree(a) { var j = a * 365.25; return j < 60 ? fr(j) + ' jours' : a < 1.5 ? fr(j / 7) + ' semaines' : a < 5 ? fr(a * 12) + ' mois' : fr(a) + ' ans'; }
    calc(); av = 0;
    return { hide: function () { L.stop(); }, frame: function (t, dt) {
      if (!st.fit()) return; if (L.on) { av = Math.min(1, av + dt / 7); if (av >= 1) L.stop(); } g.clearRect(0, 0, 900, 390); var K = D.length - 1, TT = D[K][0], ym = Math.max.apply(null, D.map(function (d) { return Math.max(d[1], d[2]); })) * 1.06, k = av * K, i = Math.floor(k), f = k - i, c = D[i], d = D[Math.min(K, i + 1)];
      var R = repere(g, [92, 30, 520, 300], K, ym, { mg: 86, px: 5, nx: 'nombre de repas' }); [[1, BLUE], [2, RED]].forEach(function (s) { g.beginPath(); g.moveTo(R.X(0), R.Y(0)); for (var q = 0; q <= i; q++) g.lineTo(R.X(q), R.Y(D[q][s[0]])); g.lineTo(R.X(k), R.Y(U.lerp(c[s[0]], d[s[0]], f))); g.lineTo(R.X(k), R.Y(0)); g.fillStyle = s[1] + '30'; g.fill(); g.beginPath(); for (q = 0; q <= i; q++) g.lineTo(R.X(q), R.Y(D[q][s[0]])); g.lineTo(R.X(k), R.Y(U.lerp(c[s[0]], d[s[0]], f))); g.strokeStyle = s[1]; g.lineWidth = 3.5; g.stroke(); });
      var nv = Math.min(16, 1 + Math.floor(Math.log2(Math.max(1, c[2])) / 2)); for (q = 0; q < nv; q++) { var bx = 120 + ((q * 97 + t * (18 + q * 3)) % 480), by = 60 + (q * 53) % 120 + 12 * Math.sin(t * 1.4 + q * 2); chauve(g, bx, by, .55 + (q % 3) * .16, t * 11 + q, 'rgba(255,127,143,.5)'); } var q;
      card(g, 640, 6, 252, 84, BLUE); txt(g, 'Humains', 660, 32, MUT, 15); txt(g, mots(Math.round(c[1])), 660, 70, BLUE, 25, 'left', 800); card(g, 640, 98, 252, 84, RED); txt(g, 'Vampires', 660, 124, MUT, 15); txt(g, mots(Math.round(c[2])), 660, 162, RED, 25, 'left', 800);
      card(g, 640, 190, 252, 84, GOLD); txt(g, 'Repas n° ' + i, 660, 216, MUT, 15); txt(g, i ? duree(c[0]) : 'jour 0', 660, 254, GOLD, 25, 'left', 800);
      var fin = av >= 1; card(g, 640, 282, 252, 102, fin ? VERT : MUT); if (fin) { var an = 1600 + TT; txt(g, 'Plus un seul humain', 660, 310, INK, 16, 'left', 600); txt(g, 'après ' + duree(TT), 660, 340, VERT, 21, 'left', 800); txt(g, 'en l’an ' + Math.floor(an + .001) + (an > 2026 ? ' : on serait encore là !' : ''), 660, 368, MUT, 14); } else { txt(g, 'Départ : 1er janvier 1600', 660, 314, INK, 15, 'left', 600); txt(g, '500 millions d’humains', 660, 340, MUT, 14); txt(g, '1 vampire', 660, 364, MUT, 14); }
      rd.innerHTML = 'Rythme : <b>' + PER[id][1] + '</b>. ' + (fin ? 'L’extinction arrive au bout de <b>' + K + ' repas</b>.' : 'Chaque repas <b>double</b> le nombre de vampires.');
    } };
  });

  /* ====================================================== 04 · Votre arbre généalogique contre l'histoire */
  var ANC = [[1000, 310], [1100, 360], [1200, 400], [1300, 420]]; // population mondiale (millions), ordres de grandeur avant 1400
  function pop2(a) { if (a >= 1400) return pop(a); for (var i = 1; i < 4; i++) if (a <= ANC[i][0]) return U.lerp(ANC[i - 1][1], ANC[i][1], (a - ANC[i - 1][0]) / 100); return U.lerp(420, 442, (a - 1300) / 100); }
  S.register('arbre', function (root) {
    var st = S.stage(root, 900, 390), g = st.g, n = 0, cib = 3, row = UI.row(root), L = lecture(row, { txt: '▶ Remonter le temps', avant: function () { if (cib >= 40) cib = 0; } }), sl = UI.slider(row, { label: 'générations', min: 0, max: 40, step: 1, value: 3, color: VIOL, oninput: function (v) { L.stop(); cib = v; } }), rd = UI.readout(root);
    var NOM = ['vous', 'parents', 'grands-parents', 'arrière-grands-parents', 'arrière-arrière-grands-parents'];
    function br(x, y, w, k) { var al = U.clamp(n - k, 0, 1); if (al <= 0 || k > 8) return; var h = 40 - k * 2.2; [-1, 1].forEach(function (s) { var x2 = x + s * w / 2, y2 = y - h; line(g, x, y, U.lerp(x, x2, al), U.lerp(y, y2, al), mix([255, 179, 107], [92, 200, 255], k / 8), Math.max(.8, 4 - k * .45)); br(x2, y2, w / 2, k + 1); if (al >= 1) disc(g, x2, y2, Math.max(1.4, 7 - k * .85), mix([255, 179, 107], [92, 200, 255], (k + 1) / 8)); }); }
    return { hide: function () { L.stop(); }, frame: function (t, dt) {
      if (!st.fit()) return; if (L.on) { cib = Math.min(40, cib + dt * (cib < 8 ? 1.3 : 3.5)); sl.set(Math.round(cib)); if (cib >= 40) L.stop(); } n = Math.abs(cib - n) < .02 ? cib : plus(n, cib, dt, 5);
      g.clearRect(0, 0, 900, 390); fond(g, 6, 4, 460, 382); g.save(); rr(g, 6, 4, 460, 382, 18); g.clip(); br(236, 358, 222, 0); disc(g, 236, 358, 9, GOLD); if (n > 8) { var gr = g.createLinearGradient(0, 4, 0, 105); gr.addColorStop(0, 'rgba(92,200,255,' + U.clamp((n - 8) / 20, 0, .75) + ')'); gr.addColorStop(1, 'rgba(92,200,255,0)'); g.fillStyle = gr; g.fillRect(6, 4, 460, 101); } g.restore(); txt(g, 'vous', 254, 366, GOLD, 15, 'left', 600);
      var k = Math.round(n), an = 2000 - 25 * k, N = Math.pow(2, k), P = pop2(an) * 1e6;
      fond(g, 478, 4, 416, 216); var X = function (q) { return 540 + q / 40 * 330; }, Y = function (v) { return 186 - Math.log10(Math.max(1, v)) / 12.5 * 158; }; [0, 3, 6, 9, 12].forEach(function (e) { line(g, 540, Y(Math.pow(10, e)), 870, Y(Math.pow(10, e)), 'rgba(255,255,255,.09)', 1); txt(g, e ? '10^{' + e + '}' : '1', 532, Y(Math.pow(10, e)) + 4, MUT, 12, 'right'); });
      [0, 10, 20, 30, 40].forEach(function (q) { txt(g, String(2000 - 25 * q), X(q), 208, MUT, 12, 'center'); }); trace(g, 540, 870, 3, function (x) { return Y(pop2(2000 - 25 * (x - 540) / 330 * 40) * 1e6); }, BLUE, 3); line(g, X(0), Y(1), X(n), Y(Math.pow(2, n)), VIOL, 3.5); disc(g, X(n), Y(Math.pow(2, n)), 6, '#fff'); txt(g, 'population mondiale', 640, Y(3e9) - 6, BLUE, 13, 'left', 600);
      card(g, 478, 230, 416, 74, VIOL); txt(g, k < 5 ? NOM[k] : 'vers l’an ' + an + ', ' + k + ' générations plus tôt', 496, 256, MUT, 14.5); txt(g, '2^{' + k + '} = ' + combien(N, 'place'), 496, 290, VIOL, 23, 'left', 800);
      card(g, 478, 312, 416, 74, BLUE); txt(g, 'Humains sur Terre vers ' + an, 496, 338, MUT, 14.5); txt(g, '≈ ' + mots(P), 496, 372, BLUE, 23, 'left', 800);
      rd.innerHTML = N > P ? 'Il y a <b>plus de places dans l’arbre que d’humains sur Terre</b> : la même personne en occupe donc plusieurs.' : 'Chaque génération double le nombre de places. On compte 25 ans par génération.';
    } };
  });
  S.register('cousins', function (root) {
    var st = S.stage(root, 900, 330), g = st.g, m = 'c', e = 1, row = UI.row(root), rd = UI.readout(root); UI.chips(row, [{ id: 'n', label: 'parents sans lien' }, { id: 'c', label: 'parents cousins germains' }], { value: 'n', onchange: function (i) { m = i; } }); m = 'n'; e = 0;
    return { frame: function (t, dt) {
      if (!st.fit()) return; e = plus(e, m === 'c' ? 1 : 0, dt, 4); g.clearRect(0, 0, 900, 330); fond(g, 6, 4, 888, 322); var YY = [292, 212, 132, 50], g3 = [], i, u = U.ease(e);
      for (i = 0; i < 8; i++) g3.push(160 + i * 98); // les arrière-grands-parents 3-4 et 5-6 deviennent les mêmes personnes
      var a = 160 + 3.5 * 98; g3[2] = U.lerp(g3[2], a - 49, u); g3[3] = U.lerp(g3[3], a + 49, u); g3[4] = U.lerp(g3[4], a - 49, u); g3[5] = U.lerp(g3[5], a + 49, u); var g2 = [209, 405, 601, 797], g1 = [307, 699];
      g2.forEach(function (x, k) { [0, 1].forEach(function (q) { var com = k === 1 || k === 2; line(g, x, YY[2], g3[2 * k + q], YY[3], com ? ROSE : 'rgba(255,255,255,.4)', com ? 3 : 2); }); }); g1.forEach(function (x, k) { line(g, x, YY[1], g2[2 * k], YY[2], 'rgba(255,255,255,.4)', 2); line(g, x, YY[1], g2[2 * k + 1], YY[2], ROSE, 3); line(g, 503, YY[0], x, YY[1], 'rgba(255,255,255,.4)', 2); });
      g3.forEach(function (x, k) { disc(g, x, YY[3], 17, k > 1 && k < 6 ? ROSE : BLUE); }); g2.forEach(function (x, k) { disc(g, x, YY[2], 17, k === 1 || k === 2 ? ORG : BLUE); }); g1.forEach(function (x) { disc(g, x, YY[1], 17, VIOL); }); disc(g, 503, YY[0], 17, GOLD); ['vous', 'parents', 'grands-parents', 'arrière-grands-parents'].forEach(function (s, k) { txt(g, s, 22, YY[k] - 22, MUT, 13); });
      if (e > .5) { g.globalAlpha = (e - .5) * 2; txt(g, 'frère et sœur', 503, YY[2] + 6, ORG, 15, 'center', 600); txt(g, 'cousins germains', 503, YY[1] + 6, VIOL, 15, 'center', 600); g.globalAlpha = 1; } txt(g, 'vous', 530, YY[0] + 6, GOLD, 16, 'left', 600);
      rd.innerHTML = m === 'c' ? '8 places, mais seulement <b>6 personnes</b> : deux arrière-grands-parents apparaissent deux fois. L’arbre fait une <b>boucle</b>.' : '8 places, <b>8 personnes</b> différentes.';
    } };
  });

  /* ====================================================== 05 · Combien de temps durent les réserves ? */
  function epuise(tx, res) { if (tx < 1e-6) return res / 2; var c = 2, s = 0, a = 0; while (true) { c *= 1 + tx; if (s + c > res) return a; s += c; a++; } }
  S.register('reserves', function (root) {
    var st = S.stage(root, 900, 390), g = st.g, tx = 0, res = 2000, ym = 3, xm = 1000, f = 1, row = UI.row(root);
    var s1 = UI.slider(row, { label: 'croissance de la consommation', min: 0, max: 10, step: .5, value: 0, color: ROSE, fmt: function (v) { return fr(v, 1) + ' % / an'; }, w: 5.6, oninput: function (v) { tx = v / 100; f = .3; } }), s2 = UI.slider(row, { label: 'réserves', min: 1000, max: 16000, step: 1000, value: 2000, color: GOLD, fmt: function (v) { return fr(v) + ' Gbarils'; }, w: 6.6, oninput: function (v) { res = v; f = .3; } });
    var row2 = UI.row(root); [['0 %', 0, 2000], ['7 %', 7, 2000], ['7 %, réserves × 2', 7, 4000], ['7 %, réserves × 4', 7, 8000]].forEach(function (c) { UI.btn(row2, c[0], function () { s1.set(c[1]); s2.set(c[2]); tx = c[1] / 100; res = c[2]; f = .3; }); });
    return { frame: function (t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 390); var A = epuise(tx, res), c = function (a) { return 2 * Math.pow(1 + tx, a); }; f = Math.min(1, f + dt * .7); xm = Math.exp(plus(Math.log(xm), Math.log(A * 1.08), dt, 7)); ym = Math.exp(plus(Math.log(ym), Math.log(Math.max(3, c(A) * 1.1)), dt, 7));
      var R = repere(g, [84, 34, 500, 294], xm, ym, { mg: 72, nx: 'années' }); txt(g, 'consommation annuelle (Gbarils)', 96, 32, MUT, 13); var am = A * f, px = R.X(am); g.save(); g.beginPath(); g.rect(84, 10, 512, 320); g.clip(); g.beginPath(); g.moveTo(84, R.Y(0)); for (var x = 84; x <= px; x += 2) g.lineTo(x, R.Y(c((x - 84) / 500 * xm))); g.lineTo(px, R.Y(c(am))); g.lineTo(px, R.Y(0)); g.fillStyle = 'rgba(255,111,181,.3)'; g.fill(); trace(g, 84, px, 2, function (x) { return R.Y(c((x - 84) / 500 * xm)); }, ROSE, 3.5); g.restore(); line(g, px, R.Y(0), px, 40, GOLD, 2, [6, 4]);
      if (f >= 1) txt(g, 'réserves épuisées', px - 8, 58, GOLD, 14, 'right', 600, 'rgba(6,10,36,.85)');
      // baril qui se vide
      var pris = tx ? 2 * (1 + tx) * (Math.pow(1 + tx, am) - 1) / tx : 2 * am, r = U.clamp(1 - pris / res, 0, 1), bx = 632, by = 26, bw = 96, bh = 150; if (f >= 1) r = 0; g.fillStyle = '#161d3f'; rr(g, bx, by, bw, bh, 14); g.fill(); g.save(); rr(g, bx, by, bw, bh, 14); g.clip(); g.fillStyle = '#d08a2e'; g.fillRect(bx, by + bh * (1 - r) + 3 * Math.sin(t * 3), bw, bh); g.restore(); g.strokeStyle = '#8c96c4'; g.lineWidth = 4; rr(g, bx, by, bw, bh, 14); g.stroke(); [.33, .66].forEach(function (q) { line(g, bx - 3, by + bh * q, bx + bw + 3, by + bh * q, '#8c96c4', 4); }); txt(g, fr(r * 100) + ' %', bx + bw / 2, by + bh / 2 + 7, '#fff', 20, 'center', 800, 'rgba(10,12,32,.8)');
      txt(g, 'Réserves', 748, 60, MUT, 15); txt(g, fr(res), 748, 92, GOLD, 26, 'left', 800); txt(g, 'milliards de barils', 748, 114, MUT, 13); txt(g, '2 consommés l’an dernier', 748, 150, MUT, 13);
      card(g, 616, 200, 276, 100, VERT); txt(g, 'Les réserves durent', 636, 228, MUT, 15); txt(g, fr(A) + ' ans', 636, 280, VERT, 42, 'left', 800); card(g, 616, 310, 276, 72, VIOL); txt(g, 'Temps de doublement', 636, 336, MUT, 14); txt(g, tx ? '70 ÷ ' + fr(tx * 100, Math.abs(tx * 100 - Math.round(tx * 100)) > .01 ? 1 : 0) + ' ≈ ' + fr(70 / (tx * 100)) + ' ans' : 'aucun : consommation constante', 636, 366, VIOL, tx ? 20 : 16, 'left', 800);
    } };
  });

  /* ====================================================== 05 · Pétrole : à 7 % par an, chaque décennie égale tout le passé */
  S.register('petrole', function (root) {
    var st = S.stage(root, 900, 400), g = st.g, k = 0, an = 1, z = 1, V0 = 55, row = UI.row(root), rd = UI.readout(root); UI.btn(row, 'Décennie suivante', function () { if (an >= 1 && k < 8) { k++; an = 0; } }, 'main'); UI.btn(row, '↺', function () { k = 0; an = 1; });
    var C = ['#1fb6ff', '#14c9b0', '#ffc61a', '#ff86bd', '#b985ff', '#ff9a7a', '#f6ec62', '#ff5f8f', '#ff5f8f'];
    function rect(i) { if (!i) return [0, 0, 2, 1]; var w = 2, h = 1, j; for (j = 1; j < i; j++) if (j % 2) h *= 2; else w *= 2; return i % 2 ? [0, h, w, h] : [w, 0, w, h]; }
    return { frame: function (t, dt) {
      if (!st.fit()) return; an = Math.min(1, an + dt * 1.1); g.clearRect(0, 0, 900, 400); fond(g, 6, 4, 590, 392); var i, W = 0, H = 0; for (i = 0; i <= k; i++) { var q = rect(i); W = Math.max(W, q[0] + q[2]); H = Math.max(H, q[1] + q[3]); } var zc = Math.min(556 / W, 360 / H, 150); z = Math.exp(plus(Math.log(z), Math.log(zc), dt, 6));
      g.save(); rr(g, 6, 4, 590, 392, 18); g.clip();
      for (i = 0; i <= k; i++) { var r = rect(i), trop = i >= 7, x = 22 + r[0] * z, y = 20 + r[1] * z, w = r[2] * z - 3, h = r[3] * z - 3; g.globalAlpha = i === k ? U.smooth(.1, .8, an) : 1; if (trop) { g.fillStyle = 'rgba(255,95,143,.12)'; g.fillRect(x, y, w, h); g.save(); g.setLineDash([8, 6]); g.strokeStyle = C[i]; g.lineWidth = 3; g.strokeRect(x + 2, y + 2, w - 4, h - 4); g.restore(); } else { g.fillStyle = C[i]; rr(g, x, y, w, h, Math.min(8, w / 8)); g.fill(); }
        var nom = i ? (1940 + 10 * i) + ' – ' + (1950 + 10 * i) : 'avant 1950', s = Math.min(24, w / 7); if (s > 7) { txt(g, nom, x + w / 2, y + h / 2 + (h > 60 ? -2 : s * .35), trop ? '#ffb3c8' : '#0a0c20', s, 'center', 800); if (h > 60) txt(g, fr(V0 * (i ? Math.pow(2, i - 1) : 1)) + ' Gbarils', x + w / 2, y + h / 2 + s, trop ? '#ffb3c8' : 'rgba(10,12,32,.75)', s * .7, 'center', 600); } g.globalAlpha = 1; } g.restore();
      var tot = V0 * Math.pow(2, k), an0 = 1950 + 10 * k; card(g, 610, 8, 282, 108, GOLD); txt(g, 'Consommé en tout jusqu’en ' + an0, 630, 36, MUT, 14.5); txt(g, '≈ ' + fr(tot), 630, 80, GOLD, 34, 'left', 800); txt(g, 'milliards de barils', 630, 104, MUT, 14);
      fond(g, 610, 126, 282, 162); txt(g, 'Pétrole présent au départ', 630, 152, INK, 14.5, 'left', 600); txt(g, '3 000 à 4 000 milliards de barils', 630, 173, MUT, 13); var gx = 630, gw = 240, gy = 190; g.fillStyle = 'rgba(255,255,255,.1)'; rr(g, gx, gy, gw, 26, 8); g.fill(); g.save(); rr(g, gx, gy, gw, 26, 8); g.clip(); g.fillStyle = tot > 4000 ? '#ff5f8f' : GOLD; g.fillRect(gx, gy, Math.min(1, tot / 4000) * gw, 26); g.restore(); line(g, gx + gw * .75, gy - 4, gx + gw * .75, gy + 30, '#fff', 2, [4, 3]); txt(g, '3 000', gx + gw * .75, gy + 46, MUT, 12, 'center'); txt(g, '4 000', gx + gw, gy + 46, MUT, 12, 'center');
      txt(g, tot < 3000 ? 'il en reste' : tot < 4000 ? 'tout est consommé' : 'il en faudrait ' + fr(tot / 3500, 0) + ' fois plus', 630, 272, tot < 3000 ? VERT : RED, 16, 'left', 800);
      card(g, 610, 298, 282, 96, VIOL); if (k) { txt(g, 'Cette seule décennie : ' + fr(tot / 2), 630, 328, INK, 16, 'left', 600); txt(g, 'Tout ce qui précède : ' + fr(tot / 2), 630, 354, INK, 16, 'left', 600); txt(g, 'égalité, à chaque fois', 630, 380, VIOL, 14, 'left', 600); } else { txt(g, 'Hypothèse : + 7 % par an,', 630, 334, INK, 16, 'left', 600); txt(g, 'soit un doublement tous les 10 ans', 630, 360, INK, 15); }
      rd.innerHTML = an0 <= 1970 ? 'Jusqu’en 1970, c’est à peu près ce qui s’est <b>réellement</b> passé.' : an0 < 2010 ? 'Scénario fictif : en réalité, les chocs pétroliers des années 1970 ont cassé la croissance.' : an0 === 2010 ? 'À 7 % par an, <b>tout le pétrole de la Terre</b> aurait été consommé vers 2010.' : 'Pour une décennie de plus, il faudrait trouver <b>autant de pétrole que la Terre en a jamais contenu</b>.';
    } };
  });

  /* ====================================================== 05 · Quand la place manque : la croissance ralentit */
  S.register('logistique', function (root) {
    var st = S.stage(root, 900, 390), g = st.g, r = .5, K = 1000, tm = 0, F = 24, row = UI.row(root), L = lecture(row, { txt: '▶ Faire grandir', avant: function () { if (tm >= F) tm = 0; } });
    UI.slider(row, { label: 'taux au départ', min: 30, max: 90, step: 5, value: 50, color: GOLD, fmt: function (v) { return fr(v) + ' %'; }, oninput: function (v) { r = v / 100; } }); UI.slider(row, { label: 'place disponible', min: 400, max: 1400, step: 100, value: 1000, color: MINT, oninput: function (v) { K = v; } }); var rd = UI.readout(root); tm = 9;
    var suite = function () { var a = [5]; for (var i = 0; i < F; i++) { var n = a[i]; a.push(n + r * n * (1 - n / K)); } return a; };
    return { hide: function () { L.stop(); }, frame: function (t, dt) {
      if (!st.fit()) return; if (L.on) { tm = Math.min(F, tm + dt * 2.6); if (tm >= F) L.stop(); } g.clearRect(0, 0, 900, 390); var a = suite(), R = repere(g, [80, 28, 520, 300], F, 1500, { mg: 70, nx: 'périodes', px: 4 }), v = function (x) { var i = Math.floor(x); return i >= F ? a[F] : U.lerp(a[i], a[i + 1], x - i); }, n = v(tm);
      line(g, 80, R.Y(K), 600, R.Y(K), MINT, 2, [8, 5]); txt(g, 'place disponible', 596, R.Y(K) - 8, MINT, 14, 'right', 600); g.save(); g.beginPath(); g.rect(80, 14, 530, 316); g.clip(); trace(g, 80, R.X(tm), 2, function (x) { return R.Y(5 * Math.pow(1 + r, (x - 80) / 520 * F)); }, RED, 2.5, [7, 5]); trace(g, 80, R.X(tm), 2, function (x) { return R.Y(v((x - 80) / 520 * F)); }, GOLD, 4); g.restore(); disc(g, R.X(tm), R.Y(n), 7, GOLD);
      card(g, 632, 8, 260, 92, GOLD); txt(g, 'Population', 652, 34, MUT, 15); txt(g, fr(n), 652, 78, GOLD, 32, 'left', 800); card(g, 632, 110, 260, 92, MINT); txt(g, 'Place encore libre', 652, 136, MUT, 15); txt(g, fr((1 - n / K) * 100) + ' %', 652, 180, MINT, 32, 'left', 800); card(g, 632, 212, 260, 92, ROSE); txt(g, 'Taux de croissance Δn/n', 652, 238, MUT, 15); txt(g, fr(r * (1 - n / K) * 100, 1) + ' %', 652, 282, ROSE, 32, 'left', 800);
      txt(g, '- -  exponentielle', 652, 336, RED, 15, 'left', 600); txt(g, '—  avec une place limitée', 652, 362, GOLD, 15, 'left', 600);
      rd.innerHTML = 'Au début, les deux courbes se confondent. Puis le taux diminue <b>avec la place libre</b> : la courbe s’incurve et se stabilise.';
    } };
  });
})();
