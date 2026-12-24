/*
 * Présentation « Transport de l'électricité » (Terminale STI2D) : animations (voir kit.js).
 *   ligne   puissance à transporter, tension : intensité et pertes par effet Joule
 *   transfo nombres de spires : tensions et intensités
 */
(function () {
  'use strict';
  var fr = D.fr, U = [230, 1000, 20000, 90000, 400000];
  function P(p) { return p >= 1e6 ? fr(p / 1e6, 1) + ' MW' : p >= 1000 ? fr(p / 1000, 1) + ' kW' : p >= 1 ? fr(p, 0) + ' W' : fr(p * 1000, 0) + ' mW'; }
  Sim('ligne', {
    vue: [960, 330], l: 1000, alt: 'Pertes dans une ligne selon la tension',
    reglages: { u: ['1 kV', '5 kV', '20 kV', '90 kV', '400 kV'], P: ['À transporter', 0.1, 5, 0.1, 1, 'MW', 1], d: ['Distance', 1, 100, 1, 10, 'km'] },
    debut: function (s) { s.regle('u', 2); },
    dessin: function (s) {
      var u = [1000, 5000, 20000, 90000, 400000][s.u], I = s.P * 1e6 / u, R = .1 * s.d, p = R * I * I, k = p / (s.P * 1e6), c = Math.min(1, k * 4), g = D.r(20, 80, 150, 110, D.W, D.E, 3, 8) + D.t(95, 132, 'centrale', { z: 24, w: 700 }) + D.t(95, 164, fr(s.P, 1) + ' MW', { z: 22, c: D.A, w: 700 }), i;
      g += D.l(170, 135, 760, 135, D.rgb([90, 105, 118], [240, 70, 30], c), 5 + 9 * c) + D.r(760, 80, 180, 110, D.W, D.E, 3, 8) + D.t(850, 132, 'ville', { z: 24, w: 700 }) + D.t(850, 164, k >= 1 ? 'rien' : 'reçoit ' + P(s.P * 1e6 - p), { z: 20, w: 700, c: D.A });
      for (i = 0; i < 9; i++) { var x = 215 + i * 62, h = 60 * Math.sqrt(c); if (h > 3) { g += D.op(.85, D.p('M' + x + ' ' + (122 - h * .1) + 'q-9 ' + (-h / 4) + ' 0 ' + (-h / 2) + 't0 ' + (-h / 2), 'none', D.R, 3.5)); } }
      s.k = k; return g + D.t(240, 210, '~I~ = ~P~ ÷ ~U~ = ' + (I >= 10 ? fr(I, 0) : fr(I, 1)) + ' A', { z: 27, a: 'start' }) + D.t(240, 250, '~R~ = ' + fr(R, 1) + ' Ω', { z: 27, a: 'start' }) + D.t(240, 290, '~P_{J}~ = ~R~ ~I~^{2} = ' + P(p), { z: 27, a: 'start', c: D.R, w: 700 });
    },
    bilan: function (s) { return s.k >= 1 ? 'La ligne dissiperait plus que la centrale ne fournit : <b>transport impossible</b>' : 'Pertes : <b>' + (s.k > .001 ? fr(100 * s.k, s.k > .1 ? 0 : 1) + ' %' : 'moins de 0,1 %') + '</b> de la puissance transportée'; }
  });

  Sim('transfo', {
    vue: [960, 330], l: 1000, alt: 'Transformateur',
    reglages: { a: ['N<sub>1</sub>', 50, 1000, 50, 1000, 'spires'], b: ['N<sub>2</sub>', 50, 1000, 50, 100, 'spires'], U: ['U<sub>1</sub>', 10, 400, 10, 230, 'V'] },
    dessin: function (s) {
      var m = s.b / s.a, n1 = 2 + Math.round(s.a / 80), n2 = 2 + Math.round(s.b / 80), i, g = D.r(330, 30, 300, 230, D.G, D.E, 4, 8) + D.r(392, 88, 176, 114, D.P, D.E, 4), f = Math.sin(s.t * 3), I2 = 2, I1 = 2 * m;
      for (i = 0; i < n1; i++) { g += D.l(320, 100 + i * 90 / (n1 - 1), 402, 94 + i * 90 / (n1 - 1), D.R, 4); } for (i = 0; i < n2; i++) { g += D.l(558, 100 + i * 90 / (n2 - 1), 640, 94 + i * 90 / (n2 - 1), D.B, 4); }
      g += D.op(Math.abs(f), D.p('M362 59H598V231H362Z', 'none', D.V, 6)) + (Math.abs(f) > .2 ? D.f(470, 59, 470 + 34 * Math.sign(f), 59, D.V, 6) : '') + D.p('M320 100H230M320 190H230', 'none', D.R, 4) + D.p('M640 94H760V110M640 184H760V168', 'none', D.B, 4) + D.r(742, 110, 36, 58, D.W, D.E, 3);
      return g + D.t(205, 130, '~U_{1}~ = ' + fr(s.U) + ' V', { z: 28, w: 700, a: 'end', c: D.R }) + D.t(205, 172, '~I_{1}~ = ' + fr(I1, I1 < 1 ? 2 : 1) + ' A', { z: 28, a: 'end', c: D.R }) + D.t(800, 130, '~U_{2}~ = ' + fr(s.U * m, s.U * m < 100 ? 1 : 0) + ' V', { z: 28, w: 700, a: 'start', c: D.B }) + D.t(800, 172, '~I_{2}~ = 2,0 A', { z: 28, a: 'start', c: D.B }) + D.t(480, 300, '~m~ = ~N_{2}~ ÷ ~N_{1}~ = ' + fr(m, 2), { z: 28, w: 700, c: D.A });
    }, pas: function () { },
    bilan: function (s) { var m = s.b / s.a; return (m > 1 ? 'Élévateur' : m < 1 ? 'Abaisseur' : 'Transformateur d\'isolement') + ' : la puissance <i>U</i> × <i>I</i> est la même des deux côtés, <b>' + fr(2 * s.U * m, 0) + ' W</b>'; }
  });
})();
