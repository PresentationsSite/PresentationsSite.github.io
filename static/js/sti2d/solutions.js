/*
 * Présentation « Solutions » (Terminale STI2D) : animations (voir kit.js).
 *   mole     une quantité de matière choisie, posée sur la balance
 *   conc     masse de soluté et volume de solution : couleur et concentration
 *   dilution pipette et fiole au choix : les grains prélevés se retrouvent dans la fille
 */
(function () {
  'use strict';
  var fr = D.fr, al = D.alea(11), P = [], i;
  for (i = 0; i < 260; i++) { P.push([al(), al(), al() * 6.28]); }

  var ESP = [['eau', 18, 1, '#8ecbf2'], ['carbone', 12, 2.2, '#3a4650'], ['fer', 56, 7.9, '#a9b4bd'], ['sel', 58.5, 2.2, '#ffffff']];
  Sim('mole', {
    vue: [860, 360], l: 960, alt: 'Masse et volume d\'un échantillon',
    reglages: { e: ['eau', 'carbone', 'fer', 'sel NaCl'], n: ['Quantité de matière ~n~'.replace(/~/g, ''), 0.5, 10, 0.5, 1, 'mol', 1] },
    dessin: function (s) {
      var e = ESP[s.e], m = s.n * e[1], V = m / e[2], a = Math.cbrt(V) * 34, g = a * .3;
      return D.balance(250, 345, 380, fr(m, m < 100 ? 1 : 0) + ' g') + D.p('M' + D.n(250 - a / 2 - g / 2) + ' ' + 226 + 'h' + D.n(a) + 'v' + D.n(-a) + 'h' + D.n(-a) + 'Z', e[3], D.E, 2.5) + D.p('M' + D.n(250 - a / 2 - g / 2) + ' ' + D.n(226 - a) + 'l' + D.n(g) + ' ' + D.n(-g) + 'h' + D.n(a) + 'l' + D.n(-g) + ' ' + D.n(g) + 'M' + D.n(250 + a / 2 - g / 2) + ' 226l' + D.n(g) + ' ' + D.n(-g) + 'v' + D.n(-a), 'none', D.E, 2.5) +
        D.t(500, 110, 'nombre d\'atomes ou de molécules', { a: 'start', z: 19, c: D.MU }) + D.t(500, 146, fr(s.n * 6.02, 1) + ' × 10^{23}', { a: 'start', z: 30, w: 700 }) + D.t(500, 206, 'masse d\'une mole', { a: 'start', z: 19, c: D.MU }) + D.t(500, 242, '~M~ = ' + fr(e[1], s.e === 3 ? 1 : 0) + ' g·mol^{−1}', { a: 'start', z: 30, w: 700 }) + D.t(500, 302, 'volume occupé', { a: 'start', z: 19, c: D.MU }) + D.t(500, 338, '~V~ = ' + fr(V, 0) + ' cm^{3}', { a: 'start', z: 30, w: 700 });
    },
    bilan: function (s) { var e = ESP[s.e]; return '<i>m</i> = <i>n</i> × <i>M</i> = ' + fr(s.n, 1) + ' × ' + fr(e[1], s.e === 3 ? 1 : 0) + ' = <b>' + fr(s.n * e[1], 1) + ' g</b>'; }
  });

  Sim('conc', {
    vue: [760, 330], l: 860, alt: 'Bécher : la teinte dépend de la concentration',
    reglages: { m: ['Masse de soluté', 1, 20, 1, 5, 'g'], V: ['Volume de solution', 100, 500, 50, 200, 'mL'] },
    pas: function () {},
    dessin: function (s) {
      var h = s.V / 500 * 240, n = s.m * 6, g = '', i, c = s.m / s.V * 1000, y0 = 306;
      for (i = 0; i < n; i++) { g += D.c(196 + P[i][0] * 268 + 5 * Math.sin(s.t * .9 + P[i][2]), y0 - 10 - P[i][1] * (h - 22) + 5 * Math.cos(s.t * .8 + P[i][2] * 2), 4.6, D.B, 0); }
      return D.r(183, y0 - h, 294, h, 'rgba(31,111,201,' + D.n(.06 + Math.min(.6, c / 200 * .75)) + ')', 0) + g + D.l(183, y0 - h, 477, y0 - h, D.E, 1.5) + D.becher(180, 310, 300, 270, 0) + D.cote(560, 306, 560, y0 - h, fr(s.V) + ' mL', { d: 14, z: 24 });
    },
    bilan: function (s) { return '<i>C</i><sub>m</sub> = ' + fr(s.m) + ' ÷ ' + fr(s.V / 1000, s.V % 100 ? 2 : 1) + ' = <b>' + fr(s.m / s.V * 1000, 0) + ' g·L<sup>−1</sup></b>'; }
  });

  var VP = [5, 10, 20], VF = [50, 100, 200];
  Sim('dilution', {
    vue: [900, 350], l: 980, alt: 'De la solution mère à la solution fille',
    reglages: { p: ['pipette 5 mL', '10 mL', '20 mL'], f: ['fiole 50 mL', '100 mL', '200 mL'] },
    debut: function (s) { s.p = 1; s.f = 1; },
    pas: function () {},
    dessin: function (s) {
      var vp = VP[s.p], vf = VF[s.f], X = vf / vp, n = vp * 2, g = '', i, h = [190, 235, 290][s.f], R = h * .26, T = '#c2456f';
      var col = function (c) { return 'rgba(194,69,111,' + D.n(.75 * Math.pow(c, .6)) + ')'; }, m = '', q = '';
      for (i = 0; i < 90; i++) { m += D.c(66 + P[i][0] * 128 + 4 * Math.sin(s.t + P[i][2]), 208 + P[i][1] * 106 + 4 * Math.cos(s.t + P[i][2]), 4, T, 0); }
      for (i = 0; i < n; i++) { var a = P[i][2] + .15 * s.t, r = Math.sqrt(P[i][0]) * R * .8; g += D.c(660 + r * Math.cos(a), 326 - R * .93 + r * .82 * Math.sin(a), 4, T, 0); q += D.c(388 + (P[i][0] - .5) * 16, 178 + (P[i][1] - .5) * 44, 3.2, T, 0); }
      return D.r(63, 196, 134, 128, col(1), 0) + m + D.becher(60, 328, 140, 170, 0) + D.t(130, 128, 'mère', { z: 24, w: 700 }) + D.f(228, 230, 320, 230, D.A, 5) +
        D.pipette(388, 328, 290, 1, col(1)) + q + D.t(422, 190, vp + ' mL', { z: 24, w: 700, a: 'start' }) + D.f(470, 270, 556, 270, D.A, 5) + D.fiole(660, 328, h, 1, col(1 / X), { dedans: g }) + D.t(780, 260, vf + ' mL', { z: 24, w: 700, a: 'start' }) + D.t(780, 296, 'fille', { z: 24, w: 700, a: 'start' });
    },
    bilan: function (s) { var X = VF[s.f] / VP[s.p]; return 'Même soluté, volume ' + X + ' fois plus grand : concentration <b>' + X + ' fois plus petite</b>'; }
  });
})();
