/*
 * Présentation « Changements d'état » (Terminale STI2D) : animations (voir kit.js).
 *   agite    molécules d'eau dont l'agitation suit la température
 *   chauffe  1 kg de glace dans un four à micro-ondes : tracé de la température
 *   diag     diagramme (P, T) de l'eau ou du CO2 : on y déplace un point
 */
(function () {
  'use strict';
  var fr = D.fr, al = D.alea(3), P = [], i;
  for (i = 0; i < 36; i++) { P.push([al(), al(), al() * 6.28, al() * 6.28]); }

  Sim('agite', {
    vue: [900, 330], l: 940, alt: 'Agitation des molécules selon la température',
    reglages: { T: ['Température', -40, 160, 5, 20, '°C'] },
    debut: function (s) { s.b = P.map(function (p) { return [p[0], p[1], Math.cos(p[2]), Math.sin(p[2])]; }); },
    pas: function (s, dt) { var v = .32 * Math.sqrt((s.T + 273) / 300); s.b.forEach(function (b) { b[0] += b[2] * v * dt; b[1] += b[3] * v * dt; if (b[0] < 0 || b[0] > 1) { b[2] *= -1; b[0] = D.borne(b[0], 0, 1); } if (b[1] < 0 || b[1] > 1) { b[3] *= -1; b[1] = D.borne(b[1], 0, 1); } }); },
    dessin: function (s) {
      var g = '', T = s.T, k = (T + 273) / 300, e = T < 0 ? 0 : T < 100 ? 1 : 2, h = 285 - (T + 40) * 1.1;
      P.forEach(function (p, i) { var x, y, f = s.t * 9 * Math.sqrt(k), a = (e ? 7 : 3 + (T + 40) * .05); if (e === 0) { x = 305 + (i % 9) * 42; y = 292 - Math.floor(i / 9) * 42; } else if (e === 1) { x = 285 + (i % 10) * 40 + (Math.floor(i / 10) % 2) * 16; y = 296 - Math.floor(i / 10) * 36; a = 9 + T * .05; } if (e < 2) { x += a * Math.sin(f + p[2]); y += a * Math.cos(f * .83 + p[3]) - (e ? 6 : 3); } else { var b = s.b[i]; x = 278 + b[0] * 400; y = 32 + b[1] * 272; } g += D.c(x, y, 14, D.B, D.E, 1.8); });
      return D.r(258, 12, 440, 310, D.W, D.E, 3) + g + D.r(120, 30, 26, 250, D.W, D.E, 3, 13) + D.r(127, h, 12, 285 - h, D.R, 0) + D.c(133, 294, 24, D.R, D.E, 3) + [0, 50, 100, 150].map(function (t) { var y = 285 - (t + 40) * 1.1; return D.l(148, y, 162, y, D.E, 2) + D.t(170, y + 6, t + ' °C', { z: 18, a: 'start' }); }).join('') + D.t(800, 170, ['solide', 'liquide', 'gaz'][e], { z: 34, w: 700, c: D.A });
    },
    bilan: function (s) { return fr(s.T) + ' °C = <b>' + fr(s.T + 273) + ' K</b>'; }
  });

  /* 1,0 kg de glace sortie du congélateur, 800 W */
  var E = [0, 37.8, 371.8, 789.8, 3049.8], TT = [-18, 0, 0, 100, 100];
  function temp(e) { for (var i = 0; i < 4; i++) { if (e <= E[i + 1]) { return D.mel(TT[i], TT[i + 1], (e - E[i]) / (E[i + 1] - E[i])); } } return 100 + (e - E[4]) / 2; }
  Sim('chauffe', {
    vue: [980, 400], l: 1040, alt: 'Température de l\'eau chauffée en fonction du temps',
    reglages: { go: 'Chauffer', raz: 'Recommencer', v: ['× 200', '× 500'] },
    debut: function (s) { s.e = 0; s.on = 0; },
    clic: function (s, b) { if (b === 'raz') { s.e = 0; s.on = 0; } else { s.on = !s.on; } s.nomme('go', s.on ? 'Pause' : 'Chauffer'); },
    pas: function (s, dt) { if (!s.on) { return false; } s.e += .8 * dt * (s.v ? 500 : 200); if (s.e >= 3090) { s.e = 3090; s.on = 0; s.nomme('go', 'Chauffer'); } },
    dessin: function (s) {
      var A = D.axes(90, 350, 640, 280, { x: [0, 65], y: [-20, 125], tx: [0, 10, 20, 30, 40, 50, 60], ty: [0, 50, 100], lx: '~t~ (min)', ly: '~T~ (°C)' }), e = s.e, T = temp(e), i, g = '', p = '', w = 0, c, h, gl, liq;
      for (i = 0; i <= 200; i++) { var q = e * i / 200; p += (i ? 'L' : 'M') + D.n(A.X(q / 48)) + ' ' + D.n(A.Y(temp(q))); }
      c = D.borne((e - 37.8) / 334, 0, 1); gl = 1 - c; w = D.borne((e - 789.8) / 2260, 0, 1); liq = c * (1 - w);
      h = 110 * liq; g = D.r(790, 60, 160, 210, D.W, D.E, 3, 8) + D.becher(815, 250, 110, 120, 0) + D.r(818, 247 - h, 104, h, D.EAU, 0) + (gl > 0 ? D.r(870 - 36 * Math.sqrt(gl), 246 - 72 * Math.sqrt(gl), 72 * Math.sqrt(gl), 72 * Math.sqrt(gl), D.W, D.E, 2.4, 6) : '');
      if (w > 0 && w < 1) { for (i = 0; i < 5; i++) { var y = (s.t * 60 + i * 30) % 90; g += D.op(1 - y / 90, D.c(832 + i * 19, 118 - y * .5, 6, D.G, 0)); } }
      return A.s + D.p(p, 'none', D.A, 5) + A.pt(e / 48, T, D.R, 8) + g + D.t(870, 310, fr(T, 0) + ' °C', { z: 32, w: 700 }) + D.t(870, 344, e < 37.8 ? 'solide' : e < 371.8 ? 'solide + liquide' : e < 789.8 ? 'liquide' : e < 3049.8 ? 'liquide + gaz' : 'gaz', { z: 22, c: D.A });
    },
    bilan: function (s) { return 'Énergie reçue : <b>' + fr(s.e, 0) + ' kJ</b> en ' + fr(s.e / 48, 1) + ' min'; }
  });

  /* ------- diagramme (P, T) */
  function lag(x, X, Y) { return Y[0] * (x - X[1]) * (x - X[2]) / (X[0] - X[1]) / (X[0] - X[2]) + Y[1] * (x - X[0]) * (x - X[2]) / (X[1] - X[0]) / (X[1] - X[2]) + Y[2] * (x - X[0]) * (x - X[1]) / (X[2] - X[0]) / (X[2] - X[1]); }
  var CX = [1 / 273.16, 1 / 373.15, 1 / 647], CY = [Math.log(.00612), Math.log(1.013), Math.log(221)];
  var COR = [
    { nom: 'H_{2}O', T: [-100, 400], tx: [-100, 0, 100, 200, 300, 400], P: [-3, 3], t3: [.01, .00612], tc: [374, 221], vap: function (T) { return Math.exp(lag(1 / (T + 273.15), CX, CY)); }, sub: function (T) { return .00612 * Math.exp(6135 * (1 / 273.16 - 1 / (T + 273.15))); }, fus: function (p) { return .01 - .0075 * p; } },
    { nom: 'CO_{2}', T: [-120, 60], tx: [-120, -80, -40, 0, 40], P: [-2, 3], t3: [-56.6, 5.18], tc: [31, 73.8], vap: function (T) { return 5.18 * Math.exp((1 / 216.55 - 1 / (T + 273.15)) * 1998); }, sub: function (T) { return 5.18 * Math.exp((1 / 216.55 - 1 / (T + 273.15)) * 3137); }, fus: function (p) { return -56.6 + .02 * p; } }
  ];
  function etat(c, T, p) {
    if (T > c.tc[0] && p > c.tc[1]) { return 'fluide supercritique'; }
    if (p > c.t3[1] && T < c.fus(p)) { return 'solide'; } if (T >= c.t3[0]) { return p > (T >= c.tc[0] ? 1e9 : c.vap(T)) ? 'liquide' : 'gaz'; } return p > c.sub(T) ? 'solide' : 'gaz';
  }
  function dicho(f, a, b) { for (var i = 0; i < 50; i++) { var m = (a + b) / 2; if (f(m) > 0) { b = m; } else { a = m; } } return (a + b) / 2; }
  var LX = 100, LY = 372, LW = 660, LH = 330, PR = [[20, 1.013], [20, .33], [115, 1.8], [-20, .00603]];
  Sim('diag', {
    vue: [1000, 430], l: 1040, alt: 'Diagramme pression, température',
    reglages: { c: ['eau', 'CO<sub>2</sub>'], u: ['niveau de la mer', 'Everest', 'autocuiseur', 'Mars'], T: ['Température', -120, 400, 1, 20, '°C'] },
    debut: function (s) { s.p = 1.013; },
    change: function (s, k) { if (k === 'u') { s.p = PR[s.u][1]; s.regle('T', PR[s.u][0]); } if (k === 'c') { s.p = s.c ? 1.013 : PR[s.u][1]; s.regle('T', 20); } var c = COR[s.c]; if (s.T < c.T[0] || s.T > c.T[1]) { s.regle('T', D.borne(s.T, c.T[0], c.T[1])); } },
    prise: function (s, x, y) { var c = COR[s.c]; s.regle('T', Math.round(D.borne(c.T[0] + (x - LX) / LW * (c.T[1] - c.T[0]), c.T[0], c.T[1]))); s.p = Math.pow(10, D.borne(c.P[0] + (LY - y) / LH * (c.P[1] - c.P[0]), c.P[0], c.P[1])); },
    dessin: function (s) {
      var c = COR[s.c], lg = Math.log10, ty = [], i, A, q = { vap: '', sub: '', fus: '' }, T, X, Y, top, z; for (i = c.P[0]; i <= c.P[1]; i++) { ty.push(i); }
      A = D.axes(LX, LY, LW, LH, { bas: true, x: c.T, y: c.P, tx: c.tx, ty: ty, fy: function (v) { return v < 0 ? fr(Math.pow(10, v), -v) : fr(Math.pow(10, v)); }, lx: '~T~ (°C)', ly: '~P~ (bar)' }); X = A.X; Y = A.Y; top = LY - LH;
      for (i = 0; i <= 60; i++) { T = D.mel(c.t3[0], c.tc[0], i / 60); q.vap += (i ? 'L' : '') + D.n(X(T)) + ' ' + D.n(Y(lg(c.vap(T)))); T = D.mel(c.T[0], c.t3[0], i / 60); z = lg(c.sub(T)); if (z >= c.P[0]) { q.sub += (q.sub ? 'L' : '') + D.n(X(T)) + ' ' + D.n(Y(z)); } z = D.mel(lg(c.t3[1]), c.P[1], i / 60); q.fus += (i ? 'L' : '') + D.n(X(c.fus(Math.pow(10, z)))) + ' ' + D.n(Y(z)); }
      var X3 = X(c.t3[0]), xt = X(c.fus(Math.pow(10, c.P[1]))), xs = +q.sub.split(' ')[0];
      return D.p('M' + LX + ' ' + LY + 'L' + D.n(xs) + ' ' + LY + 'L' + q.sub + 'L' + q.fus + 'L' + D.n(xt) + ' ' + top + 'H' + LX + 'Z', '#7fae9a55', 0) + D.p('M' + q.fus + 'L' + D.n(X(c.tc[0])) + ' ' + top + 'V' + D.n(Y(lg(c.tc[1]))) + 'L' + q.vap.split('L').reverse().join('L') + 'Z', '#5aa9e655', 0) + D.p('M' + D.n(xs) + ' ' + LY + 'L' + q.sub + 'L' + q.vap + 'H' + (LX + LW) + 'V' + LY + 'Z', '#f2c14e44', 0) + A.s +
        D.p('M' + q.vap, 'none', D.E, 3) + D.p('M' + q.sub, 'none', D.E, 3) + D.p('M' + q.fus, 'none', D.E, 3) + A.pt(c.t3[0], lg(c.t3[1]), D.V, 8) + D.t(X3 + 12, Y(lg(c.t3[1])) + 24, 'point triple', { z: 19, a: 'start', c: D.V }) + A.pt(c.tc[0], lg(c.tc[1]), D.M, 8) + D.t(X(c.tc[0]) + 10, Y(lg(c.tc[1])) + 26, 'point critique', { z: 19, a: s.c ? 'start' : 'middle', c: D.M }) +
        D.t((LX + X3) / 2, Y(1.6), 'solide', { z: 27, w: 700 }) + D.t((X3 + X(c.tc[0])) / 2 - 10, Y(2.1), 'liquide', { z: 27, w: 700 }) + D.t(X(D.mel(c.t3[0], c.T[1], .6)), Y(D.mel(c.P[0], c.P[1], .16)), 'gaz', { z: 27, w: 700 }) +
        D.l(LX, Y(lg(s.p)), LX + LW, Y(lg(s.p)), D.R, 2, '8 6') + D.l(X(s.T), LY, X(s.T), top, D.R, 2, '8 6') + D.c(X(s.T), Y(lg(s.p)), 12, D.R, D.P, 3) + D.t(800, 120, c.nom, { z: 40, w: 700, a: 'start' }) + D.t(800, 176, fr(s.T) + ' °C', { z: 27, a: 'start' }) + D.t(800, 212, fr(s.p, s.p < .1 ? 4 : s.p < 10 ? 2 : 0) + ' bar', { z: 27, a: 'start' }) + D.t(800, 268, etat(c, s.T, s.p), { z: s.T > c.tc[0] && s.p > c.tc[1] ? 21 : 32, w: 700, a: 'start', c: D.A });
    },
    bilan: function (s) {
      var c = COR[s.c], p = s.p; if (p > c.tc[1]) { return 'Au-delà du point critique, liquide et gaz ne se distinguent plus'; }
      if (p < c.t3[1]) { return 'Sous cette pression, le solide se sublime à <b>' + fr(dicho(function (T) { return c.sub(T) - p; }, -200, c.t3[0]), 0) + ' °C</b>, sans passer par l\'état liquide'; }
      return 'Sous cette pression, le liquide bout à <b>' + fr(dicho(function (T) { return c.vap(T) - p; }, c.t3[0], c.tc[0]), 0) + ' °C</b>';
    }
  });
})();
