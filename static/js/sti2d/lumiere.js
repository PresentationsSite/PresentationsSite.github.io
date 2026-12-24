/*
 * Présentation « Énergie transportée par la lumière » (Terminale STI2D) : animations (voir kit.js).
 *   onde     longueur d'onde, fréquence, énergie du photon
 *   photo    effet photoélectrique : couleur, intensité, métal
 *   niveaux  atome d'hydrogène : transitions entre niveaux et raies du visible
 *   pv       caractéristique d'un panneau, droite de charge, point de fonctionnement et puissance
 */
(function () {
  'use strict';
  var fr = D.fr;
  function paquet(x1, L, y, A, T, c, w) { var p = '', x; for (x = 0; x <= L; x += 2) { p += (p ? 'L' : 'M') + D.n(x1 + x) + ' ' + D.n(y - A * Math.pow(Math.sin(Math.PI * x / L), 2) * Math.sin(2 * Math.PI * x / T)); } return D.p(p, 'none', c, w || 3); }
  Sim('onde', {
    vue: [960, 300], l: 1020, alt: 'Longueur d\'onde, fréquence et énergie',
    reglages: { l: ['Longueur d\'onde', 300, 900, 5, 550, 'nm'] },
    dessin: function (s) {
      var c = D.onde(s.l), T = s.l * .4, v = 14; return D.l(30, 130, 930, 130, D.E, 1.6) + D.sinus(30, 930, 130, 80, T, -s.t * v * 2 * Math.PI / T, c, 7) + D.cote(200, 248, 200 + T, 248, '~λ~', { b: 1, z: 28 }) + D.t(930, 282, s.l < 380 ? 'ultraviolet' : s.l > 750 ? 'infrarouge' : 'visible', { z: 26, w: 700, a: 'end' });
    }, pas: function () { },
    bilan: function (s) { var f = 3e8 / (s.l * 1e-9); return '<i>f</i> = <i>c</i> ÷ <i>λ</i> = <b>' + D.sci(f, 1) + ' Hz</b>'; }
  });

  var M = [['césium', 2.1], ['sodium', 2.4], ['zinc', 4.3]];
  Sim('photo', {
    vue: [960, 350], l: 1000, alt: 'Effet photoélectrique',
    reglages: { m: M.map(function (q) { return q[0]; }), l: ['Longueur d\'onde', 200, 750, 5, 650, 'nm'], n: ['Intensité lumineuse', 1, 6, 1, 3, ''] },
    pas: function () { },
    dessin: function (s) {
      var E = 1240 / s.l, W = M[s.m][1], K = E - W, c = s.l < 380 ? '#a35be8' : D.onde(s.l), g = D.r(560, 20, 60, 270, D.G, D.E, 3) + D.t(590, 322, M[s.m][0], { z: 26, w: 700 }), i, q, y, x, T = Math.max(9, s.l / 26);
      for (i = 0; i < s.n * 2; i++) { q = (s.t * .35 + i * .618) % 1; y = 45 + ((i * 97) % 220); x = 20 + q * 460; g += D.op(q > .93 ? (1 - q) / .07 : 1, paquet(x, 84, y, 14, T, c, 3.4)); if (K > 0) { x = 640 + q * 300 * Math.min(1, .35 + Math.sqrt(K) * .45); g += D.c(x, y - q * 16, 11, D.O, D.E, 1.8) + D.t(x, y + 5 - q * 16, '−', { z: 18, w: 700 }); } }
      return g + (K > 0 ? '' : D.t(790, 165, 'aucun électron', { z: 30, w: 700, c: D.R }));
    },
    bilan: function (s) { var E = 1240 / s.l, W = M[s.m][1], K = E - W; return 'Photon : ' + fr(E, 1) + ' eV. &nbsp; Pour arracher un électron : ' + fr(W, 1) + ' eV. &nbsp; ' + (K > 0 ? '<b>Il reste ' + fr(K, 1) + ' eV</b>' : '<b>Trop peu</b>'); }
  });

  function En(n) { return -13.6 / n / n; }
  Sim('niveaux', {
    vue: [960, 390], l: 1000, alt: 'Niveaux d\'énergie de l\'atome d\'hydrogène',
    reglages: { a: ['Niveau de départ', 2, 6, 1, 3, ''], b: ['Niveau d\'arrivée', 1, 5, 1, 2, ''] },
    change: function (s, k) { if (s.b >= s.a) { if (k === 'a') { s.regle('b', s.a - 1); } else { s.regle('a', s.b + 1); } } s.vu = s.vu || {}; },
    dessin: function (s) {
      var Y = function (n) { return n === 1 ? 262 : 40 + (-En(n)) * 46; }, g = '', n, E = En(s.a) - En(s.b), l = 1240 / E, c = l < 380 ? '#8a5cc7' : l > 750 ? '#b0504a' : D.onde(l), i;
      for (n = 1; n <= 6; n++) { var y = n > 3 ? 40 + [0, 0, 0, 0, 42, 22, 6][n] : Y(n); g += D.l(150, y, 520, y, D.E, 3.5) + D.t(530, y + 7, 'n = ' + n, { z: n > 3 ? 16 : 20, a: 'start' }) + D.t(140, y + 7, fr(En(n), 2), { z: n > 3 ? 16 : 20, a: 'end' }); if (n === s.a) { s.ya = y; } if (n === s.b) { s.yb = y; } }
      g += D.t(140, 14, 'énergie (eV)', { z: 17, a: 'end', c: D.MU }) + D.f(330, s.ya + 4, 330, s.yb - 3, c, 5) + D.c(330, s.ya, 11, D.O, D.E, 2) + paquet(620, 130, 120, 28, Math.max(12, Math.min(44, l / 22)), c, 5) + D.f(752, 120, 810, 120, c, 5) + D.t(830, 116, 'λ = ' + fr(l, 0) + ' nm', { z: 25, w: 700, a: 'start' }) + D.t(830, 146, l < 380 ? 'ultraviolet' : l > 750 ? 'infrarouge' : 'visible', { z: 22, a: 'start' });
      g += D.r(150, 318, 660, 50, '#0c1722', D.E, 2); [[3, 656], [4, 486], [5, 434], [6, 410]].forEach(function (q) { var on = s.b === 2 && s.a === q[0]; g += D.r(150 + (750 - q[1]) * 660 / 370 - (on ? 4 : 2), 318, on ? 8 : 4, 50, D.onde(q[1]), on ? '#fff' : 0, 1.5); });
      return g + D.t(820, 350, 'spectre visible', { z: 18, a: 'start', c: D.MU });
    },
    bilan: function (s) { var E = En(s.a) - En(s.b); return '<i>hf</i> = Δ<i>E</i> = ' + fr(En(s.a), 2) + ' − (' + fr(En(s.b), 2) + ') = <b>' + fr(E, 2) + ' eV</b>'; }
  });

  Sim('pv', {
    vue: [980, 400], l: 1040, alt: 'Caractéristique d\'un panneau photovoltaïque',
    reglages: { E: ['Irradiance', 200, 1000, 50, 1000, 'W/m²'], R: ['Résistance de charge', 0.5, 20, 0.1, 2, 'Ω', 1] },
    dessin: function (s) {
      var Icc = 8 * s.E / 1000, a = 1.6, V0 = 22, n = 9e-6 * 0 + 8 / (Math.exp(V0 / a) - 1), I = function (U) { return Icc - n * (Math.exp(U / a) - 1); }, Uco = a * Math.log(Icc / n + 1), A = D.axes(80, 350, 520, 300, { x: [0, 24], y: [0, 9], tx: [0, 4, 8, 12, 16, 20, 24], ty: [0, 2, 4, 6, 8], lx: '~U~ (V)', ly: '~I~ (A)', z: 18 }), lo = 0, hi = Uco, m, i, U, best = [0, 0], g = '', P, Q = '';
      for (i = 0; i < 40; i++) { m = (lo + hi) / 2; if (I(m) > m / s.R) { lo = m; } else { hi = m; } } U = lo; for (i = 0; i <= 200; i++) { m = Uco * i / 200; P = m * I(m); if (P > best[1]) { best = [m, P]; } Q += (i ? 'L' : 'M') + D.n(A.X(m)) + ' ' + D.n(350 - P / 160 * 300); }
      s.U = U; s.I = U / s.R; s.P = s.U * s.I; s.b = best; var xR = Math.min(24, 9 * s.R);
      return A.s + D.r(80, A.Y(s.I), A.X(U) - 80, 350 - A.Y(s.I), '#e08a0044', 0) + D.p(Q, 'none', D.R, 3.5, ' stroke-dasharray="9 6"') + A.courbe(I, 0, Uco, D.B, 5) + D.l(80, 350, A.X(xR), A.Y(xR / s.R), D.G, 2.5) + A.rap(U, s.I, D.O) + A.pt(U, s.I, D.O, 11) + D.c(A.X(best[0]), 350 - best[1] / 160 * 300, 6, D.R, 0) +
        D.t(660, 90, 'courant du panneau', { z: 21, a: 'start', c: D.B, w: 700 }) + D.t(660, 122, 'puissance délivrée', { z: 21, a: 'start', c: D.R, w: 700 }) + D.t(660, 154, 'résistance branchée', { z: 21, a: 'start', c: D.MU, w: 700 }) + D.t(660, 224, '~P~ = ~U~ × ~I~', { z: 27, a: 'start' }) + D.t(660, 262, '= ' + fr(U, 1) + ' × ' + fr(s.I, 1), { z: 27, a: 'start' }) + D.t(660, 306, '= ' + fr(s.P, 0) + ' W', { z: 38, a: 'start', w: 700, c: D.O });
    },
    bilan: function (s) { return s.P > .985 * s.b[1] ? '<b>Point de fonctionnement optimal</b> : le panneau donne le maximum' : 'Le panneau pourrait donner <b>' + fr(s.b[1], 0) + ' W</b> avec une résistance de ' + fr(s.b[0] * s.b[0] / s.b[1], 1) + ' Ω'; }
  });
})();
