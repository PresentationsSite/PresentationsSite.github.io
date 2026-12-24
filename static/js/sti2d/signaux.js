/*
 * Présentation « Signaux » (Terminale STI2D) : animations (voir kit.js).
 *   synth  amplitudes de la composante continue et des harmoniques : signal obtenu et spectre
 *   bande  signal carré transmis par un canal de bande passante réglable
 *   modul  onde porteuse modulée en amplitude ou en fréquence
 *   ant    fréquence d'émission, longueur d'onde et taille d'antenne
 *   fibre  réflexion totale à la limite cœur/gaine
 */
(function () {
  'use strict';
  var fr = D.fr, PI = Math.PI, F = [[0, 3, 0, 0, 0, 0], [0, 3, 0, 1, 0, .6], [0, 3, 0, -1 / 3, 0, .12], [0, 2.4, 1.2, .8, .6, .5], [1, 2, 0, 1, 0, 0]];
  function spectre(x, y, w, h, B, n, max, on) { var g = D.f(x, y, x + w + 16, y, D.E, 2.4) + D.f(x, y, x, y - h - 16, D.E, 2.4), p = w / n, i; for (i = 0; i < B.length; i++) { if (i) { g += D.l(x + i * p, y - 4, x + i * p, y + 4, D.E, 2); } if (Math.abs(B[i]) > .004) { g += D.op(on && !on(i) ? .2 : 1, D.l(x + i * p, y, x + i * p, y - Math.abs(B[i]) / max * h, i === 0 ? D.B : i === 1 ? D.R : D.V, 9)); } } return g; }
  Sim('synth', {
    vue: [980, 320], l: 1060, alt: 'Construire un signal à partir de ses harmoniques',
    reglages: { m: ['pur', 'carré', 'triangle', 'dents de scie', 'décalé'], a0: ['Continu', 0, 3, 0.1, 0, 'V', 1], a1: ['100 Hz', 0, 3, 0.1, 3, 'V', 1], a2: ['200 Hz', 0, 3, 0.1, 0, 'V', 1], a3: ['300 Hz', 0, 3, 0.1, 0, 'V', 1], a4: ['400 Hz', 0, 3, 0.1, 0, 'V', 1], a5: ['500 Hz', 0, 3, 0.1, 0, 'V', 1] },
    change: function (s, k) { if (k === 'm') { F[s.m].forEach(function (v, i) { s.regle('a' + i, Math.round(Math.abs(v) * 10) / 10); }); s.sg = F[s.m].map(function (v) { return v < 0 ? -1 : 1; }); } },
    dessin: function (s) {
      var B = [s.a0, s.a1, s.a2, s.a3, s.a4, s.a5], q = s.sg || [1, 1, 1, 1, 1, 1], A = D.axes(60, 290, 470, 250, { x: [0, 20], y: [-6, 6], tx: [0, 5, 10, 15, 20], ty: [-4, -2, 0, 2, 4], lx: '~t~ (ms)', ly: '~u~ (V)', z: 17 }), f = function (t) { var v = B[0], n; for (n = 1; n < 6; n++) { v += q[n] * B[n] * Math.sin(2 * PI * n * t / 10); } return Math.max(-6.4, Math.min(6.4, v)); }, g = '', i;
      for (i = 0; i < 6; i++) { g += D.t(620 + i * 50, 314, i * 100, { z: 16, c: D.MU }); }
      return A.s + (B[0] ? D.l(60, A.Y(B[0]), 530, A.Y(B[0]), D.B, 2.5, '9 6') : '') + A.courbe(f, 0, 20, D.A, 4.5, '', 260) + spectre(620, 290, 310, 230, B, 6.2, 3) + g + D.t(632, 48, 'amplitude', { z: 18, a: 'start' }) + D.t(950, 280, '~f~ (Hz)', { z: 18, a: 'end' });
    },
    bilan: function (s) { var B = [s.a1, s.a2, s.a3, s.a4, s.a5], n = B.filter(function (x) { return x > 0; }).length; return n > 1 ? n + ' sinusoïdes additionnées' + (s.a0 ? ', plus un décalage de ' + fr(s.a0, 1) + ' V' : '') + (s.a1 ? '. Le motif se répète toujours toutes les <b>10 ms</b>.' : '') : n ? 'Une seule sinusoïde : un seul pic' + (s.a0 ? ', plus la composante continue' : '') : 'Pas d\'oscillation'; }
  });

  Sim('bande', {
    vue: [980, 320], l: 1060, alt: 'Effet de la bande passante sur un signal carré',
    reglages: { a: ['f<sub>min</sub>', 0, 1500, 50, 0, 'Hz'], b: ['f<sub>max</sub>', 200, 3000, 50, 700, 'Hz'] },
    change: function (s) { if (s.b < s.a + 100) { s.regle('b', s.a + 100); } },
    dessin: function (s) {
      var B = [], i, on = function (n) { return n * 100 >= s.a && n * 100 <= s.b; }, x0 = 590, w = 340, X = function (f) { return x0 + f / 3000 * w; }, A = D.axes(40, 290, 480, 250, { x: [0, 20], y: [-1.5, 1.5], lx: '~t~', z: 17 }), g = '', carre = function (t) { return (t % 10) < 5 ? 1 : -1; };
      for (i = 0; i <= 29; i++) { B.push(i % 2 ? 4 / PI / i : 0); }
      for (i = 1; i < 30; i += 2) { g += D.op(on(i) ? 1 : .22, D.l(X(i * 100), 290, X(i * 100), 290 - B[i] / 1.3 * 210, i === 1 ? D.R : D.V, 6)); }
      return A.s + A.courbe(carre, 0, 20, D.G, 2.5, '7 6', 800) + A.courbe(function (t) { var v = 0, n; for (n = 1; n < 30; n += 2) { if (on(n)) { v += B[n] * Math.sin(2 * PI * n * t / 10); } } return v; }, 0, 20, D.A, 4.5, '', 500) + D.r(X(s.a), 60, X(s.b) - X(s.a), 230, D.V, 0, 0, 0, ' fill-opacity=".18"') + D.l(X(s.a), 60, X(s.a), 290, D.V, 3) + D.l(X(s.b), 60, X(s.b), 290, D.V, 3) + D.f(x0, 290, x0 + w + 20, 290, D.E, 2.4) + D.f(x0, 290, x0, 40, D.E, 2.4) + g + [0, 1000, 2000, 3000].map(function (f) { return D.t(X(f), 314, fr(f), { z: 16, c: D.MU }); }).join('') + D.t(948, 34, '~f~ (Hz)', { z: 18, a: 'end' }) + D.t(300, 26, 'en gris : signal émis', { z: 18, a: 'start', c: D.MU });
    },
    bilan: function (s) { var n = 0, i; for (i = 1; i < 30; i += 2) { if (i * 100 >= s.a && i * 100 <= s.b) { n++; } } return s.a > 100 ? 'Le <b>fondamental</b> est coupé : le signal reçu n\'a plus rien à voir' : n < 3 ? 'Presque tous les harmoniques sont coupés : le carré devient une sinusoïde' : n + ' harmoniques transmis : ' + (n > 9 ? 'le signal passe <b>presque intact</b>' : 'les fronts sont adoucis'); }
  });

  Sim('modul', {
    vue: [960, 360], l: 1000, alt: 'Modulation d\'une porteuse',
    reglages: { m: ['en amplitude', 'en fréquence'], f: ['Signal', 1, 4, 0.5, 2, 'kHz', 1], p: ['Porteuse', 20, 60, 5, 40, 'kHz'] },
    dessin: function (s) {
      var x0 = 190, L = 740, i, a = '', b = '', c = '', e1 = '', e2 = ''; for (i = 0; i <= 1480; i++) { var t = i / 1480, x = x0 + t * L, m = Math.sin(2 * PI * s.f * t), ph = 2 * PI * s.p * t; a += (i ? 'L' : 'M') + D.n(x) + ' ' + D.n(55 - 32 * m); b += (i ? 'L' : 'M') + D.n(x) + ' ' + D.n(155 - 30 * Math.sin(ph)); c += (i ? 'L' : 'M') + D.n(x) + ' ' + D.n(290 - (s.m ? 42 * Math.sin(ph - s.p * .45 / s.f * Math.cos(2 * PI * s.f * t)) : 32 * (1 + .65 * m) * Math.sin(ph))); e1 += (i ? 'L' : 'M') + D.n(x) + ' ' + D.n(290 - 32 * (1 + .65 * m)); }
      return D.t(170, 62, 'signal', { z: 24, w: 700, a: 'end', c: D.R }) + D.t(170, 162, 'porteuse', { z: 24, w: 700, a: 'end', c: D.MU }) + D.t(170, 298, 'émis', { z: 24, w: 700, a: 'end', c: D.A }) + D.p(a, 'none', D.R, 4.5) + D.p(b, 'none', D.G, 2.2) + D.p(c, 'none', D.A, 2.4) + (s.m ? '' : D.p(e1, 'none', D.R, 2.5, ' stroke-dasharray="8 6"'));
    },
    bilan: function (s) { return s.m ? 'La porteuse accélère quand le signal monte, ralentit quand il descend' : 'La hauteur de la porteuse suit le signal'; }
  });

  Sim('ant', {
    vue: [900, 300], l: 940, alt: 'Longueur d\'onde et taille d\'antenne',
    reglages: { k: ['radio FM', '4G', 'wifi', 'marine', 'grandes ondes'], f: ['Fréquence (log)', 5, 10, 0.01, 8, '', 2, function () { return ''; }] },
    change: function (s, k) { if (k === 'k') { s.regle('f', [8, 8.9, 9.38, 6.6, 5.21][s.k]); } },
    dessin: function (s) {
      var f = Math.pow(10, s.f), l = 3e8 / f, a = l / 4, u = [[1000, 'tour Eiffel', 330], [40, 'immeuble', 30], [3, 'homme', 1.75], [.25, 'main', .19], [0, 'pièce de 1 €', .023]], i = 0, r, ec, d = function (x) { return x >= 1000 ? fr(x / 1000, 1) + ' km' : x >= 1 ? fr(x, x < 10 ? 1 : 0) + ' m' : x >= .01 ? fr(x * 100, x < .1 ? 1 : 0) + ' cm' : fr(x * 1000, 0) + ' mm'; };
      while (a < u[i][0] * .35 && i < 4) { i++; } r = u[i]; ec = 210 / Math.max(a, r[2]);
      return D.sol(120, 260, 560) + D.r(296, 260 - a * ec, 12, a * ec, D.A, D.E, 2.4) + D.cote(262, 260, 262, 260 - a * ec, '', { z: 24 }) + D.t(246, 268 - a * ec / 2, 'λ/4 = ' + d(a), { z: 24, a: 'end' }) + (i === 2 ? D.homme(500, 260, r[2] * ec, D.E) : D.r(470, 260 - r[2] * ec, i === 0 ? 40 : i === 4 ? r[2] * ec : 60, r[2] * ec, D.L, D.E, 2.4, i === 4 ? 100 : 0)) + D.t(500, 290, r[1] + ', ' + d(r[2]), { z: 21 }) + D.t(700, 90, '~f~ = ' + (f >= 1e9 ? fr(f / 1e9, 1) + ' GHz' : f >= 1e6 ? fr(f / 1e6, f < 1e7 ? 1 : 0) + ' MHz' : fr(f / 1e3, 0) + ' kHz'), { z: 28, a: 'start' }) + D.t(700, 134, '~λ~ = ~c~ ÷ ~f~ = ' + d(l), { z: 28, a: 'start', w: 700, c: D.A });
    }
  });

  Sim('fibre', {
    vue: [960, 300], l: 1000, alt: 'Réflexion totale dans une fibre optique',
    reglages: { i: ['Angle d\'incidence', 40, 85, 1, 70, '°'] },
    dessin: function (s) {
      var y1 = 90, y2 = 210, a = s.i * PI / 180, dx = 120 * Math.tan(a), ic = Math.asin(1.3 / 1.5), ok = a > ic, g = D.r(40, 20, 880, 260, D.C, D.E, 2.5, 0, ' fill-opacity=".2"') + D.r(40, y1, 880, 120, '#ffd45c', D.E, 3, 0, ' fill-opacity=".55"') + D.t(900, 58, 'gaine', { z: 23, a: 'end' }) + D.t(900, 158, 'cœur', { z: 23, a: 'end', w: 700, c: '#12263a' }), x = 60, y = y2, p = 'M60 ' + (y2 - 4), n = 0, X1 = 60 + dx;
      if (X1 > 900) { X1 = 900; }
      if (ok) { while (x < 900 && n++ < 12) { var nx = x + dx, ny = y === y2 ? y1 : y2; if (nx > 900) { ny = y + (ny - y) * (900 - x) / dx; nx = 900; } p += 'L' + D.n(nx) + ' ' + D.n(ny); x = nx; y = ny; } g += D.p(p, 'none', D.R, 5); }
      else { var r = Math.asin(Math.min(1, 1.5 * Math.sin(a) / 1.3)), ex = X1 + 70 * Math.tan(r); g += D.p('M60 ' + (y2 - 4) + 'L' + X1 + ' ' + y1, 'none', D.R, 5) + D.f(X1, y1, Math.min(ex, 910), ex > 910 ? 90 - 70 * (910 - X1) / (ex - X1) : 22, D.R, 5) + D.op(.35, D.l(X1, y1, X1 + dx, y2, D.R, 3)); }
      return g + D.l(X1, 30, X1, 150, D.E, 2, '7 5') + D.t(X1 - 14, 140, 'i', { z: 24, a: 'end', w: 700, c: '#12263a' });
    },
    bilan: function (s) { return s.i > 60 ? '<b>Réflexion totale</b> : la lumière reste prisonnière du cœur' : 'La lumière s\'échappe dans la gaine'; }
  });
})();
