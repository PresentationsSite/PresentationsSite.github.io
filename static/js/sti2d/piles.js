/*
 * Présentation « Piles » (Terminale STI2D) : animations (voir kit.js).
 *   bilan   deux demi-équations à multiplier : autant d'électrons cédés que captés
 *   pile    pile Daniell : décharge et charge, électrodes, sens des électrons et des ions
 *   assoc   accumulateurs en série et en dérivation : tension, capacité, énergie
 *   duree   capacité et intensité : durée de décharge
 */
(function () {
  'use strict';
  var fr = D.fr;
  var C = [['Fe', 'Fe^{2+}', 2, 'Ag^{+}', 'Ag', 1, 1, 2], ['Al', 'Al^{3+}', 3, 'Cu^{2+}', 'Cu', 2, 2, 3], ['Fe^{2+}', 'Fe^{3+}', 1, 'Cu^{2+}', 'Cu', 2, 2, 1]];
  function co(k) { return k > 1 ? k + ' ' : ''; }
  function h(t) { return t.replace(/_\{(.*?)\}/g, '<sub>$1</sub>').replace(/\^\{(.*?)\}/g, '<sup>$1</sup>'); }
  Sim('bilan', {
    vue: [900, 340], l: 960, alt: 'Compter les électrons échangés',
    reglages: { c: ['Fe et Ag<sup>+</sup>', 'Al et Cu<sup>2+</sup>', 'Fe<sup>2+</sup> et Cu<sup>2+</sup>'], a: ['Oxydation ×', 1, 4, 1, 1, ''], b: ['Réduction ×', 1, 4, 1, 1, ''] },
    change: function (s, k) { if (k === 'c') { s.regle('a', 1); s.regle('b', 1); } },
    dessin: function (s) {
      var c = C[s.c], A = s.a * c[2], B = s.b * c[5], g = '', i, ok = A === B, e = function (x, y, on) { return D.c(x, y, 17, on ? D.O : 'none', on ? D.E : D.O, 2, on ? '' : ' stroke-dasharray="4 4"') + D.t(x, y + 6, 'e^{−}', { z: 17, w: 700 }); };
      for (i = 0; i < 12; i++) { if (i < A) { g += e(80 + i * 46, 160, i < B); } if (i < B) { g += e(80 + i * 46, 218, i < A); } }
      return D.t(60, 60, (s.a > 1 ? s.a + ' × ( ' : '') + c[0] + '  =  ' + c[1] + '  +  ' + co(c[2]) + 'e^{−}' + (s.a > 1 ? ' )' : ''), { z: 34, a: 'start', w: 700, c: D.B }) + D.t(60, 316, (s.b > 1 ? s.b + ' × ( ' : '') + c[3] + '  +  ' + co(c[5]) + 'e^{−}  =  ' + c[4] + (s.b > 1 ? ' )' : ''), { z: 34, a: 'start', w: 700, c: D.R }) + g +
        D.t(60, 118, A + ' cédé' + (A > 1 ? 's' : ''), { z: 20, a: 'start', c: D.MU }) + D.t(60, 268, B + ' capté' + (B > 1 ? 's' : ''), { z: 20, a: 'start', c: D.MU }) + D.t(790, 205, ok ? '=' : '≠', { z: 90, w: 700, c: ok ? D.V : D.R });
    },
    bilan: function (s) { var c = C[s.c]; return s.a * c[2] === s.b * c[5] ? '<b>' + h(co(s.a) + c[0] + ' + ' + co(s.b) + c[3] + ' ⟶ ' + co(s.a) + c[1] + ' + ' + co(s.b) + c[4]) + '</b>' : 'Il faut autant d\'électrons cédés que d\'électrons captés'; }
  });

  Sim('pile', {
    vue: [960, 440], l: 1000, alt: 'Pile Daniell en décharge ou en charge',
    reglages: { m: ['décharge', 'charge'], k: ['circuit fermé', 'circuit ouvert'] },
    debut: function (s) { s.x = 0; },
    change: function (s, k) { if (k === 'm') { s.x = 0; } },
    pas: function (s, dt) { if (s.k) { return false; } s.x = Math.min(1, s.x + dt / 25); },
    dessin: function (s) {
      var q = s.m, u = s.k ? 0 : 1, i, g = '', w = q ? 14 + 10 * s.x : 24 - 10 * s.x, cu = q ? 34 - 10 * s.x : 24 + 10 * s.x, d = q ? -1 : 1;
      g += D.p('M260 110V50H440M520 50H700V110', 'none', D.E, 4) + (q ? D.c(480, 50, 40, D.W, D.E, 4) + D.t(480, 60, 'G', { z: 34, w: 700 }) + D.t(424, 34, '−', { z: 32, w: 700, c: D.B }) + D.t(536, 34, '+', { z: 32, w: 700, c: D.R }) : D.lampe(480, 50, 38, u));
      if (s.k) { g += D.r(600, 34, 50, 32, D.P, 0) + D.l(600, 50, 642, 24, D.E, 4) + D.c(600, 50, 5, D.E, 0) + D.c(650, 50, 5, D.E, 0); }
      g += D.becher(140, 420, 240, 260, .72, '#b9c7d055') + D.becher(580, 420, 240, 260, .72, '#5aa9e688');
      g += D.p('M340 340V200Q340 180 360 180H600Q620 180 620 200V340', 'none', D.E, 34) + D.p('M340 338V200Q340 180 360 180H600Q620 180 620 200V338', 'none', D.W, 28) + D.t(480, 187, 'pont salin', { z: 20 });
      g += D.r(260 - w / 2, 110, w, 260, '#9aa7b1', D.E, 2.6) + D.r(700 - cu / 2, 110, cu, 260, '#c8713a', D.E, 2.6) + D.t(260, 408, 'Zn', { z: 24, w: 700 }) + D.t(700, 408, 'Cu', { z: 24, w: 700 }) + D.t(178, 390, 'Zn^{2+}', { z: 20 }) + D.t(782, 390, 'Cu^{2+}', { z: 20 });
      var L = [[260, 110], [260, 50], [700, 50], [700, 110]], tot = 560;
      function pos(t) { var a = t * tot; if (a < 60) { return [260, 110 - a]; } if (a < 500) { return [200 + a, 50]; } return [700, a - 450]; }
      for (i = 0; i < 9; i++) { var t = ((i / 9 + d * s.t * .09 * u) % 1 + 1) % 1, p = pos(t); if (Math.abs(p[0] - 480) > 46 && !(s.k && p[0] > 596 && p[0] < 654)) { g += D.c(p[0], p[1], 11, D.O, D.E, 1.8) + D.t(p[0], p[1] + 6, '−', { z: 18, w: 700 }); } }
      for (i = 0; i < 4 && u; i++) { t = (i / 4 + s.t * .16) % 1; var a1 = q ? 1 - t : t; g += D.op(1 - Math.abs(2 * t - 1) * .6, D.c(244 - w / 2 - a1 * 62, 270 + i * 26, 9, '#9aa7b1', D.E, 1.6) + D.t(244 - w / 2 - a1 * 62, 275 + i * 26, '+', { z: 14, w: 700 }) + D.c(716 + cu / 2 + (1 - a1) * 62, 270 + i * 26, 9, '#c8713a', D.E, 1.6) + D.t(716 + cu / 2 + (1 - a1) * 62, 275 + i * 26, '+', { z: 14, w: 700 })); }
      g += D.t(12, 150, q ? 'cathode' : 'anode', { z: 28, w: 700, a: 'start', c: q ? D.R : D.B }) + D.t(12, 180, q ? 'réduction' : 'oxydation', { z: 22, a: 'start' }) + D.t(12, 230, 'borne −', { z: 24, a: 'start', c: D.B, w: 700 }) + D.t(948, 150, q ? 'anode' : 'cathode', { z: 28, w: 700, a: 'end', c: q ? D.B : D.R }) + D.t(948, 180, q ? 'oxydation' : 'réduction', { z: 22, a: 'end' }) + D.t(948, 230, 'borne +', { z: 24, a: 'end', c: D.R, w: 700 });
      return g;
    },
    bilan: function (s) { return s.m ? 'Le générateur force la réaction inverse : <b>Zn²⁺ + Cu ⟶ Zn + Cu²⁺</b>' : 'Réaction spontanée : <b>Zn + Cu²⁺ ⟶ Zn²⁺ + Cu</b>'; }
  });

  Sim('assoc', {
    vue: [920, 330], l: 980, alt: 'Association d\'accumulateurs',
    reglages: { n: ['En série', 1, 6, 1, 3, ''], m: ['En dérivation', 1, 4, 1, 2, ''] },
    dessin: function (s) {
      var g = '', i, j, X = 100, L = 460, y0 = 165 - (s.m - 1) * 37;
      for (j = 0; j < s.m; j++) { var y = y0 + j * 74, p = L / s.n; g += D.l(X, y, X + L, y, D.E, 3); for (i = 0; i < s.n; i++) { var c = X + p * (i + .5); g += D.r(c - 30, y - 22, 56, 44, D.W, D.E, 2.6) + D.r(c + 12, y - 22, 14, 44, D.A, D.E, 2.6) + D.r(c + 26, y - 9, 8, 18, D.E, 0) + D.t(c - 14, y + 8, '−', { z: 24, w: 700 }); } }
      g += D.l(X, y0, X, y0 + (s.m - 1) * 74, D.E, 3) + D.l(X + L, y0, X + L, y0 + (s.m - 1) * 74, D.E, 3) + D.l(40, 165, X, 165, D.E, 3) + D.l(X + L, 165, 620, 165, D.E, 3) + D.t(30, 150, '−', { z: 36, w: 700, c: D.B }) + D.t(626, 150, '+', { z: 36, w: 700, c: D.R });
      return g + D.t(680, 92, '~U~ = ' + fr(3.6 * s.n, 1) + ' V', { z: 34, w: 700, a: 'start', c: D.R }) + D.t(680, 165, '~Q~ = ' + fr(2.5 * s.m, 1) + ' A·h', { z: 34, w: 700, a: 'start', c: D.B }) + D.t(680, 238, '~E~ = ' + fr(9 * s.n * s.m) + ' W·h', { z: 34, w: 700, a: 'start', c: D.A });
    },
    bilan: function (s) { return s.n * s.m + ' accumulateur' + (s.n * s.m > 1 ? 's' : '') + ' de 3,6 V et 2,5 A·h' + (s.n * s.m > 1 ? ' : ' : '') + (s.n > 1 ? 'en série les <b>tensions</b> s\'ajoutent' : '') + (s.n > 1 && s.m > 1 ? ', ' : '') + (s.m > 1 ? 'en dérivation les <b>capacités</b> s\'ajoutent' : ''); }
  });

  var CL = [500, 1000, 2000, 3000, 5000];
  Sim('duree', {
    vue: [900, 300], l: 940, alt: 'Durée de décharge',
    reglages: { Q: ['Capacité', 500, 5000, 100, 3000, 'mA·h'], I: ['Intensité', 0.1, 5, 0.1, 1, 'A', 1], go: 'Décharger' },
    debut: function (s) { s.r = 1; s.on = 0; }, change: function (s) { s.r = 1; s.on = 0; s.nomme('go', 'Décharger'); },
    clic: function (s) { if (s.r <= 0) { s.r = 1; } s.on = !s.on; s.nomme('go', s.on ? 'Pause' : 'Décharger'); },
    pas: function (s, dt) { if (!s.on) { return false; } s.r -= dt * s.I / (s.Q / 1000) * .5; if (s.r <= 0) { s.r = 0; s.on = 0; s.nomme('go', 'Recharger'); } },
    dessin: function (s) {
      var L = 120 + s.Q / 5000 * 340, g = D.r(60, 60, L, 130, D.W, D.E, 4) + D.r(60 + L, 98, 18, 54, D.E, 0) + D.r(66, 66, (L - 12) * s.r, 118, s.r < .2 ? D.R : D.A, 0) + D.t(60 + L / 2, 140, fr(100 * s.r) + ' %', { z: 42, w: 700 }), T = s.Q / 1000 / s.I;
      return g + D.p('M' + (78 + L) + ' 125H640', 'none', D.E, 3) + D.lampe(678, 125, 38, s.on) + D.t(60, 240, fr(s.Q) + ' mA·h = ' + fr(s.Q * 3.6) + ' C', { z: 24, a: 'start' }) + D.t(740, 108, 'durée écoulée', { z: 19, a: 'start', c: D.MU }) + D.t(740, 146, fr(T * (1 - s.r), 1) + ' h', { z: 34, w: 700, a: 'start' });
    },
    bilan: function (s) { return '<i>t</i> = <i>Q</i> ÷ <i>I</i> = ' + fr(s.Q / 1000, 1) + ' ÷ ' + fr(s.I, 1) + ' = <b>' + fr(s.Q / 1000 / s.I, 1) + ' h</b>'; }
  });
})();
