/*
 * Présentation « Conduction thermique » (Terminale STI2D) : animations (voir kit.js).
 *   paroi    flux à travers une paroi homogène : températures, épaisseur, matériau, surface
 *   couches  mur, isolant, finition : les résistances s'ajoutent, la température chute surtout dans l'isolant
 */
(function () {
  'use strict';
  var fr = D.fr, M = [['verre', 1.2, '#8fd0ee'], ['bois', .15, '#c89a62'], ['laine de verre', .038, '#f0d27a']];
  function coul(T) { return D.rgb([70, 145, 225], [235, 85, 55], (T + 5) / 32); }
  Sim('paroi', {
    vue: [960, 380], l: 1000, alt: 'Flux thermique à travers une paroi',
    reglages: { m: M.map(function (q) { return q[0]; }), a: ['Gauche', -10, 35, 1, 20, '°C'], b: ['Droite', -10, 35, 1, 0, '°C'], e: ['Épaisseur', 1, 30, 1, 10, 'cm'], S: ['Surface', 1, 20, 1, 10, 'm²'] },
    dessin: function (s) {
      var w = 30 + s.e * 8, x = 480 - w / 2, m = M[s.m], R = s.e / 100 / m[1], P = s.S * (s.a - s.b) / R, h = P ? D.borne(8 + 9 * Math.log10(1 + Math.abs(P)), 10, 46) : 0, Y = function (T) { return 300 - (T + 10) * 5; }, g = '';
      g = D.r(60, 40, x - 60, 290, coul(s.a), 0, 0, 0, ' fill-opacity=".28"') + D.r(x + w, 40, 900 - x - w, 290, coul(s.b), 0, 0, 0, ' fill-opacity=".28"') + D.r(x, 30, w, 310, m[2], D.E, 3.5);
      if (P) { var u = P > 0 ? 1 : -1, X1 = 480 - u * (w / 2 + 70), X2 = 480 + u * (w / 2 + 84); g += D.op(.92, D.p('M' + X1 + ' ' + (185 - h) + 'H' + (X2 - u * 40) + 'v' + (-h * .7) + 'L' + X2 + ' 185L' + (X2 - u * 40) + ' ' + (185 + h * 1.7) + 'v' + (-h * .7) + 'H' + X1 + 'Z', D.O, D.E, 2.5)); }
      return g + D.p('M60 ' + Y(s.a) + 'H' + x + 'L' + (x + w) + ' ' + Y(s.b) + 'H900', 'none', D.R, 4) + D.t(80, 76, fr(s.a) + ' °C', { z: 34, w: 700, a: 'start' }) + D.t(880, 76, fr(s.b) + ' °C', { z: 34, w: 700, a: 'end' }) + D.t(480, 366, '~R_{th}~ = ' + fr(R, R < 1 ? 2 : 1) + ' m²·K·W^{−1}', { z: 23 });
    },
    bilan: function (s) { var R = s.e / 100 / M[s.m][1], P = s.S * (s.a - s.b) / R, a = Math.abs(P); return P ? 'Flux de la ' + (P > 0 ? 'gauche vers la droite' : 'droite vers la gauche') + ' : <b>Φ = ' + (a >= 1000 ? fr(a / 1000, 1) + ' kW' : fr(a, 0) + ' W') + '</b>' : 'Même température des deux côtés : <b>aucun flux</b>'; }
  });

  Sim('couches', {
    vue: [960, 380], l: 1000, alt: 'Paroi composée de plusieurs couches',
    reglages: { i: ['Isolant', 0, 30, 1, 10, 'cm'], b: ['Extérieur', -10, 15, 1, 0, '°C'] },
    dessin: function (s) {
      var L = [['parpaing', 100, .21, '#c7ccd1'], ['isolant', s.i * 11, s.i / 100 / .035, '#f0d27a'], ['plâtre', 34, .05, '#f5efe6']], R = .26 + s.i / 100 / .035, T = s.b, Y = function (t) { return 250 - (t + 10) * 6; }, x = 200, g = D.r(40, 30, 160, 230, coul(s.b), 0, 0, 0, ' fill-opacity=".28"'), c = 'M40 ' + Y(T) + 'H200', px = 200, r = '';
      L.forEach(function (q) { if (q[1]) { g += D.r(x, 24, q[1], 240, q[3], D.E, 2.6); x += q[1]; T += (20 - s.b) * q[2] / R; c += 'L' + D.n(x) + ' ' + D.n(Y(T)); var w = q[2] * 58; r += D.r(px, 316, w, 34, q[3], D.E, 2); px += w; } });
      g += D.r(x, 30, 900 - x, 230, coul(20), 0, 0, 0, ' fill-opacity=".28"') + D.p(c + 'H900', 'none', D.R, 4.5);
      return g + D.t(56, 62, fr(s.b) + ' °C', { z: 30, w: 700, a: 'start' }) + D.t(884, 62, '20 °C', { z: 30, w: 700, a: 'end' }) + D.t(200, 304, 'résistances bout à bout', { z: 19, a: 'start', c: D.MU }) + r + D.t(px + 14, 342, fr(R, 2) + ' m²·K·W^{−1}', { z: 24, w: 700, a: 'start' });
    },
    bilan: function (s) { var R = .26 + s.i / 100 / .035; return 'Chaque mètre carré laisse passer <b>' + fr((20 - s.b) / R, 1) + ' W</b>'; }
  });
})();
