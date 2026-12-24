/*
 * Présentation « Pression » (Terminale STI2D) : animations (voir kit.js).
 *   chocs    molécules dans une enceinte : la pression naît des chocs
 *   appui    force, surface et pression
 *   plongee  pression en fonction de la profondeur
 */
(function () {
  'use strict';
  var fr = D.fr;
  Sim('chocs', {
    vue: [900, 330], l: 940, alt: 'Molécules frappant une paroi',
    reglages: { n: ['Nombre de molécules', 10, 120, 10, 40, ''], v: ['Agitation', 1, 3, 0.5, 1.5, '', 1], x: ['Volume', 30, 100, 5, 100, '%'] },
    debut: function (s) { var r = D.alea(5), i; s.m = []; for (i = 0; i < 120; i++) { var a = r() * 6.283, u = .6 + r() * .8; s.m.push([r(), r(), Math.cos(a) * u, Math.sin(a) * u]); } s.p = 0; s.f = []; },
    pas: function (s, dt) { var L = 5.2 * s.x, i, c = 0, m; for (i = 0; i < s.n; i++) { m = s.m[i]; m[0] += m[2] * s.v * 110 * dt / L; m[1] += m[3] * s.v * 110 * dt / 270; if (m[0] > 1) { m[0] = 1; m[2] = -Math.abs(m[2]); c += Math.abs(m[2]) * s.v; s.f.push([m[1], .25]); } if (m[0] < 0) { m[0] = 0; m[2] = Math.abs(m[2]); } if (m[1] > 1) { m[1] = 1; m[3] = -Math.abs(m[3]); } if (m[1] < 0) { m[1] = 0; m[3] = Math.abs(m[3]); } } s.p += (c / dt - s.p) * dt * .9; s.f = s.f.filter(function (q) { q[1] -= dt; return q[1] > 0; }); },
    dessin: function (s) {
      var L = 5.2 * s.x, g = D.r(30, 25, L + 20, 290, D.EAU, D.E, 4, 0, ' fill-opacity=".4"'), i, th = s.n * s.v * s.v * 100 / s.x; for (i = 0; i < s.n; i++) { g += D.c(40 + s.m[i][0] * L, 35 + s.m[i][1] * 270, 7, D.B, D.E, 1.4); }
      s.f.forEach(function (q) { g += D.f(54 + L, 35 + q[0] * 270, 84 + L, 35 + q[0] * 270, D.R, 4); });
      return g + D.r(44 + L + 6, 20, 14, 300, D.G, D.E, 3) + D.r(760, 40, 60, 260, D.W, D.E, 3) + D.r(760, 300 - Math.min(260, th * .62), 60, Math.min(260, th * .62), D.R, 0) + D.t(790, 326, 'pression', { z: 22, w: 700 });
    },
    bilan: function () { return 'Plus de molécules, plus rapides ou plus serrées : davantage de chocs, donc plus de pression'; }
  });

  Sim('appui', {
    vue: [920, 320], l: 960, alt: 'Pression exercée au sol',
    reglages: { i: ['raquettes', 'baskets', 'talons aiguilles', 'pointe de punaise'], F: ['Force', 10, 1000, 10, 600, 'N'] },
    dessin: function (s) {
      var S = [2500, 300, 2, .002][s.i], p = s.F / S * 1e4, w = [300, 130, 16, 3][s.i], e = Math.min(74, Math.max(1, Math.log10(p) * 14 - 44)); s.P = p;
      return D.r(20, 200, 540, 110, D.L, D.E, 3) + D.r(290 - w / 2, 196, w, e, D.W, 0) + D.r(290 - w / 2, 178, w, 20 + e, D.O, D.E, 2.4) + D.f(290, 40, 290, 170, D.R, 9) + D.t(312, 70, s.F + ' N', { z: 28, w: 700, a: 'start', c: D.R }) + D.t(610, 90, '~S~ = ' + (S < 1 ? '0,2 mm^{2}' : fr(S) + ' cm^{2}'), { z: 28, a: 'start' }) + D.t(610, 140, '~P~ = ~F~ ÷ ~S~', { z: 28, a: 'start' }) + D.t(610, 200, fr(p / 1e5, p < 1e5 ? 2 : p < 1e6 ? 1 : 0) + ' bar', { z: 46, a: 'start', w: 700, c: D.A });
    },
    bilan: function (s) { return s.P > 1e8 ? 'Assez pour percer du bois, voire du métal' : s.P > 1e6 ? 'Le parquet se marque' : 'Le sol résiste facilement'; }
  });

  Sim('plongee', {
    vue: [940, 380], l: 960, alt: 'Pression en plongée',
    reglages: { h: ['Profondeur', 0, 50, 1, 10, 'm'], r: ['eau douce', 'eau de mer', 'mercure'] },
    dessin: function (s) {
      var R = [1000, 1025, 13600][s.r], c = [D.EAU, '#5fa8c9', '#a9b2ba'][s.r], p = 1.013 + R * 9.81 * s.h / 1e5, y = 60 + s.h * 6, pm = s.r === 2 ? 70 : 7, f = Math.min(70, 14 + (p / pm) * 50), A = D.axes(560, 60, 320, 0, { x: [0, pm], y: [0, 1], tx: s.r === 2 ? [0, 20, 40, 60] : [0, 2, 4, 6], z: 18, bas: true }), X = function (v) { return 560 + v / pm * 320; };
      return D.r(30, 60, 440, 300, c, 0, 0, 0, ' fill-opacity=".75"') + D.l(30, 60, 470, 60, D.B, 4) + [0, 10, 20, 30, 40, 50].map(function (v) { return D.l(30, 60 + v * 6, 42, 60 + v * 6, D.E, 2) + D.t(50, 66 + v * 6, v + ' m', { z: 18, a: 'start', c: '#12263a' }); }).join('') + D.c(270, y, 16, D.O, D.E, 3) + D.f(270, y - 20 - f, 270, y - 20, D.R, 5) + D.f(270, y + 20 + f, 270, y + 20, D.R, 5) + D.f(250 - f, y, 250, y, D.R, 5) + D.f(290 + f, y, 290, y, D.R, 5) + D.f(560, 60, 900, 60, D.E, 2.4) + D.f(560, 60, 560, 372, D.E, 2.4) + (s.r === 2 ? [20, 40, 60] : [1, 2, 3, 4, 5, 6]).map(function (v) { return D.l(X(v), 56, X(v), 65, D.E, 2) + D.t(X(v), 48, String(v), { z: 18, c: D.MU }); }).join('') + D.t(900, 26, '~P~ (bar)', { z: 20, a: 'end' }) + D.t(576, 368, '~h~', { z: 22, a: 'start' }) + D.l(X(1.013), 60, X(1.013 + R * 9.81 * 50 / 1e5), 360, D.A, 5) + D.l(560, y, X(p), y, D.R, 2.4, '7 5') + D.l(X(p), 60, X(p), y, D.R, 2.4, '7 5') + D.c(X(p), y, 9, D.R, D.E, 2);
    },
    bilan: function (s) { var R = [1000, 1025, 13600][s.r], d = R * 9.81 * s.h / 1e5; return 'P = 1,0 + ' + fr(d, 1) + ' = <b>' + fr(1.013 + d, 1) + ' bar</b>' + (s.r < 2 ? ' : environ 1 bar de plus tous les 10 m' : ' : 13,6 fois plus dense, 13,6 fois plus vite'); }
  });
})();
