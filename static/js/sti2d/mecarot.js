/*
 * Présentation « Forces et rotation » (Terminale STI2D) : animations (voir kit.js).
 *   levier   moment d'une force : distance à l'axe et direction
 *   balance  planche sur un pivot, deux charges déplaçables à la souris
 *   echelle  Bob monte : l'échelle tient-elle ?
 *   camion   caisse dans un camion qui accélère : poids apparent
 *   virage   voiture dans un virage : dérapage exclu, basculement
 *   moteur   caractéristiques moteur et charge, point de fonctionnement
 */
(function () {
  'use strict';
  var fr = D.fr, PI = Math.PI;
  Sim('levier', {
    vue: [940, 330], l: 980, alt: 'Moment d\'une force sur une clé',
    reglages: { L: ['Distance à l\'axe', 5, 30, 1, 20, 'cm'], a: ['Angle entre la force et la clé', 10, 170, 5, 90, '°'], F: ['Force', 20, 100, 10, 50, 'N'] },
    dessin: function (s) {
      var x0 = 160, y0 = 190, k = 16, x = x0 + s.L * k, a = s.a * PI / 180, l = s.F * 1.2, d = s.L * Math.sin(a), fx = Math.cos(a), fy = -Math.sin(a), M = s.F * d / 100;
      /* pied de la perpendiculaire abaissée de l'axe sur la droite d'action */
      var h = s.L * k * Math.sin(a), hx = x0 + h * Math.sin(a), hy = y0 + h * Math.cos(a) * 1; hy = y0 + (hx - x) / fx * fy; if (Math.abs(fx) < .01) { hx = x; hy = y0; }
      var A = Math.min(330, 180 / Math.max(.01, Math.abs(fy))), B = Math.min(330, 130 / Math.max(.01, Math.abs(fy)));
      return D.l(x - fx * B, y0 - fy * B, x + fx * A, y0 + fy * A, D.R, 1.8, '9 7') + D.r(x0 - 10, y0 - 17, 30 * k + 40, 34, D.G, D.E, 3, 14) + D.p('M' + [0, 1, 2, 3, 4, 5].map(function (i) { return D.n(x0 + 36 * Math.cos(i * PI / 3)) + ' ' + D.n(y0 + 36 * Math.sin(i * PI / 3)); }).join('L') + 'Z', D.O, D.E, 3) + D.c(x0, y0, 6, D.E, 0) + D.l(x0, y0, hx, hy, D.V, 7) + D.f(x, y0, x + fx * l, y0 + fy * l, D.R, 8) + D.t((x0 + hx) / 2 + (hy > y0 + 5 ? -16 : 0), (y0 + hy) / 2 + (Math.abs(hy - y0) < 20 ? 52 : hy > y0 ? 30 : -14), '~d~ = ' + fr(d, 0) + ' cm', { z: 25, c: D.V, w: 700 }) + D.r(740, 290 - M * 7.6, 60, M * 7.6, D.V, 0) + D.l(720, 290, 820, 290, D.E, 3) + D.t(830, 280, fr(M, 1) + ' N·m', { z: 28, w: 700, a: 'start', c: D.V }) + D.t(770, 318, 'moment', { z: 22 });
    },
    bilan: function (s) { return s.a === 90 ? 'Force perpendiculaire : bras de levier maximal' : 'Force inclinée : le bras de levier est la distance entre l\'axe et la <b>droite</b> portant la force'; }
  });

  Sim('balance', {
    vue: [940, 330], l: 980, alt: 'Équilibre d\'une planche sur un pivot',
    reglages: { m: ['Masse orange', 1, 10, 1, 6, 'kg'], n: ['Masse bleue', 1, 10, 1, 3, 'kg'], x: ['Distance orange', 0.2, 2, 0.1, 1, 'm', 1], y: ['Distance bleue', 0.2, 2, 0.1, 1, 'm', 1] },
    debut: function (s) { s.i = 0; }, prise: function (s, x) { var d = (x - 470) / 190; if (d < 0) { s.regle('x', Math.round(Math.max(.2, Math.min(2, -d)) * 10) / 10); } else { s.regle('y', Math.round(Math.max(.2, Math.min(2, d)) * 10) / 10); } },
    pas: function (s, dt) { var e = s.n * s.y - s.m * s.x, c = Math.abs(e) < .05 ? 0 : (e > 0 ? 1 : -1) * 13; if (Math.abs(s.i - c) < .05) { s.i = c; return false; } s.i += (c - s.i) * Math.min(1, dt * 4); },
    dessin: function (s) {
      var b = function (x, m, c) { var w = 34 + m * 5; return D.r(470 + x * 190 - w / 2, 180 - w, w, w, c, D.E, 3) + D.t(470 + x * 190, 180 - w / 2 + 8, m + ' kg', { z: 22, c: '#fff', w: 700 }); };
      return D.sol(60, 300, 820) + D.p('M470 196L420 298H520Z', D.V, D.E, 3) + D.g('rotate(' + D.n(s.i) + ' 470 190)', D.r(65, 180, 810, 18, D.L, D.E, 3) + b(-s.x, s.m, D.O) + b(s.y, s.n, D.B)) + D.t(20, 40, 'moment : ' + fr(s.m * 9.8 * s.x, 1) + ' N·m', { z: 24, a: 'start', c: D.O, w: 700 }) + D.t(920, 40, 'moment : ' + fr(s.n * 9.8 * s.y, 1) + ' N·m', { z: 24, a: 'end', c: D.B, w: 700 });
    },
    bilan: function (s) { var e = s.n * s.y - s.m * s.x; return Math.abs(e) < .05 ? '<b class="vt">Équilibre</b> : les deux moments sont égaux' : 'La planche bascule du côté du plus grand <b>moment</b>'; }
  });

  Sim('echelle', {
    vue: [900, 370], l: 940, alt: 'Bob monte à l\'échelle',
    reglages: { k: ['Hauteur de Bob', 0, 100, 1, 21, '% de l\'échelle'], u: ['Frottement au sol μ', 0.2, 1, 0.05, 0.6, '', 2] },
    debut: function (s) { s.g = 0; }, change: function (s) { s.g = 0; },
    pas: function (s, dt) { var th = 50 * PI / 180, T = (80 * s.k / 100 + 5) / Math.tan(th); if (T <= s.u * 90 || s.g >= 1) { return false; } s.g = Math.min(1, s.g + dt * 1.4); },
    dessin: function (s) {
      var th0 = 50 * PI / 180, L = 360, th = th0 * (1 - .82 * s.g * s.g), xm = 560, tx = xm, ty = 330 - L * Math.sin(th), fx = xm - L * Math.cos(th), T = (80 * s.k / 100 + 5) / Math.tan(th0) * 9.8, N = 90 * 9.8, P = function (k) { return [fx + (tx - fx) * k, 330 + (ty - 330) * k]; }, b = P(s.k / 100), g = '';
      [.09, .21, .33, .45, .57, .69, .81].forEach(function (k) { var q = P(k); g += D.c(q[0], q[1], 7, D.O, D.E, 2); });
      return D.sol(120, 330, 480) + D.r(xm + 5, 10, 30, 320, D.L, D.E, 2.5) + D.l(fx, 330, tx, ty, D.E, 15) + D.l(fx, 330, tx, ty, D.R, 9) + g + D.homme(b[0], b[1], 110, D.B) + D.f(fx, 330, fx + T / 6, 330, D.O, 7) + D.t(640, 90, 'force horizontale au pied', { z: 22, a: 'start', c: D.O, w: 700 }) + D.r(640, 102, T / 4.4, 26, D.O, D.E, 2) + D.t(640, 170, 'maximum : ~μ~ × ~F~_{N}', { z: 22, a: 'start', c: D.V, w: 700 }) + D.r(640, 182, s.u * N / 4.4, 26, D.V, D.E, 2);
    },
    bilan: function (s) { var T = (80 * s.k / 100 + 5) / Math.tan(50 * PI / 180) * 9.8, m = s.u * 90 * 9.8; return fr(T, 0) + ' N nécessaires, ' + fr(m, 0) + ' N possibles : ' + (T > m ? '<b class="rg">l\'échelle glisse !</b>' : '<b class="vt">elle tient</b>'); }
  });

  Sim('camion', {
    vue: [940, 380], l: 960, alt: 'Caisse dans un camion qui accélère',
    reglages: { a: ['Accélération', 0, 10, 0.5, 2, 'm/s²', 1], D: ['Largeur', 0.5, 2, 0.1, 1, 'm', 1], H: ['Hauteur', 0.5, 2.4, 0.1, 2, 'm', 1] },
    debut: function (s) { s.i = 0; },
    pas: function (s, dt) { var b = s.a > 9.8 * s.D / s.H, c = b ? 62 : 0; if (Math.abs(s.i - c) < .3) { s.i = c; } else { s.i += (c - s.i) * Math.min(1, dt * 4); } s.o = ((s.o || 0) + s.a * dt * 30) % 60; },
    dessin: function (s) {
      var k = 92, x = 380, y = 292, w = s.D * k, h = s.H * k, g = '', i, L = 130, gx = x + w / 2, gy = y - h / 2, an = s.i ? 1 : 0;
      for (i = -1; i < 17; i++) { g += D.l(i * 60 - (s.o || 0) + 20, 352, i * 60 - (s.o || 0) + 50, 352, D.G, 5); }
      return D.l(0, 340, 940, 340, D.E, 3) + g + D.r(190, 40, 470, 262, D.B, D.E, 3, 0, ' fill-opacity=".25"') + D.p('M664 302V120H740L800 200V302Z', D.B, D.E, 3) + D.p('M690 142H732L772 200H690Z', D.W, D.E, 2.4) + [270, 560, 730].map(function (c) { return D.c(c, 312, 27, '#222c36', D.E, 3) + D.c(c, 312, 10, '#fff', 0); }).join('') + D.r(190, 292, 474, 10, D.E, 0) + D.g('rotate(' + D.n(-s.i) + ' ' + x + ' ' + y + ')', D.r(x, y - h, w, h, D.O, D.E, 3)) + (an ? '' : D.c(gx, gy, 7, D.E, 0) + D.f(gx, gy, gx - s.a / 9.8 * L, gy + L, D.R, 7) + D.l(gx, gy, gx, gy + L, D.G, 2, '7 6') + D.l(gx, gy + L, gx - s.a / 9.8 * L, gy + L, D.G, 2, '7 6')) + (s.a ? D.f(830, 160, 830 + s.a * 10, 160, D.A, 8) + D.t(834, 140, '~a~', { z: 30, a: 'start', c: D.A, w: 700 }) : '');
    },
    bilan: function (s) { var m = 9.8 * s.D / s.H; return s.a > m ? 'Le poids apparent sort de la base : <b class="rg">la caisse bascule</b>' : 'Poids apparent (flèche rouge) encore dans la base. Limite : ' + fr(m, 1) + ' m/s²'; }
  });

  Sim('virage', {
    vue: [960, 330], l: 1000, alt: 'Voiture dans un virage vue de derrière',
    reglages: { v: ['Vitesse', 0, 150, 5, 40, 'km/h'], r: ['Rayon du virage', 20, 150, 5, 50, 'm'], h: ['Hauteur de G', 0.4, 1.4, 0.1, 0.6, 'm', 1] },
    debut: function (s) { s.i = 0; },
    pas: function (s, dt) { var a = Math.pow(s.v / 3.6, 2) / s.r, m = 9.8 * 1.5 / 2 / s.h, c = a > m ? -70 : 0; if (Math.abs(s.i - c) < .3) { s.i = c; } else { s.i += (c - s.i) * Math.min(1, dt * 3); } },
    dessin: function (s) {
      var k = 118, x = 330, y = 290, a = Math.pow(s.v / 3.6, 2) / s.r, gy = y - s.h * k, w = 1.5 * k / 2, L = 95, e = Math.min(a / 9.8 * L, 260), t = Math.max(110, s.h * k * 1.5);
      return D.sol(20, y, 640) + D.g('rotate(' + D.n(-s.i) + ' ' + (x + w) + ' ' + y + ')', D.p('M' + (x - w - 8) + ' ' + (y - 22) + 'V' + (y - t * .55) + 'L' + (x - w + 22) + ' ' + (y - t) + 'H' + (x + w - 22) + 'L' + (x + w + 8) + ' ' + (y - t * .55) + 'V' + (y - 22) + 'Z', D.B, D.E, 3) + D.p('M' + (x - w + 14) + ' ' + (y - t * .58) + 'L' + (x - w + 32) + ' ' + (y - t * .93) + 'H' + (x + w - 32) + 'L' + (x + w - 14) + ' ' + (y - t * .58) + 'Z', D.W, D.E, 2) + D.r(x - w - 10, y - 40, 24, 40, '#222c36', D.E, 2, 5) + D.r(x + w - 14, y - 40, 24, 40, '#222c36', D.E, 2, 5)) + (s.i > -1 ? D.c(x, gy, 7, D.R, 0) + D.f(x, gy, x + e, gy + L, D.R, 7) + D.l(x, gy, x + (y - gy) / L * e, y, D.R, 2, '7 6') : '') + D.t(40, 46, 'centre du virage', { z: 21, a: 'start' }) + D.f(200, 60, 60, 60, D.E, 3) + D.t(700, 90, '~v~^{2} ÷ ~r~ = ' + fr(a, 1) + ' m·s^{−2}', { z: 26, a: 'start', w: 700, c: D.A }) + D.t(700, 140, 'limite : ' + fr(9.8 * 1.5 / 2 / s.h, 1) + ' m·s^{−2}', { z: 24, a: 'start' }) + D.t(700, 190, 'soit ' + fr(3.6 * Math.sqrt(9.8 * .75 / s.h * s.r), 0) + ' km/h', { z: 24, a: 'start' });
    },
    bilan: function (s) { var a = Math.pow(s.v / 3.6, 2) / s.r, m = 9.8 * .75 / s.h; return a > m ? 'Le poids apparent passe à l\'extérieur des roues : <b class="rg">tonneau</b>' : a > 8 ? 'En pratique, les pneus dérapent déjà : la voiture glisse avant de basculer' : 'Le poids apparent pointe entre les roues : la voiture reste posée'; }
  });

  Sim('moteur', {
    vue: [960, 340], l: 1000, alt: 'Point de fonctionnement d\'un moteur et de sa charge',
    reglages: { m: ['treuil', 'ventilateur'], c: ['Charge', 1, 9, 0.5, 4, '', 1, function (v) { return D.fr(v * 10, 0) + ' %'; }] },
    dessin: function (s) {
      var A = D.axes(90, 290, 560, 250, { x: [0, 160], y: [0, 12], tx: [0, 40, 80, 120, 160], ty: [0, 4, 8, 12], lx: '~ω~ (rad·s^{−1})', ly: '~C~ (N·m)', z: 19 }), M = function (w) { return 11 * (1 - w / 150); }, R = function (w) { return s.m ? s.c * 1.1 * w * w / 12000 : s.c; }, w = 0; while (M(w) > R(w) && w < 150) { w += .1; } s.w = w; s.C = M(w);
      return A.s + A.courbe(M, 0, 150, D.B, 5) + A.courbe(R, 0, 160, D.O, 5) + A.rap(w, M(w), D.R) + A.pt(w, M(w), D.R, 10) + D.t(110, A.Y(M(0)) + 4, '', {}) + D.t(720, 80, 'moteur', { z: 25, a: 'start', c: D.B, w: 700 }) + D.t(720, 116, 'charge', { z: 25, a: 'start', c: D.O, w: 700 }) + D.t(720, 176, '~ω~ = ' + fr(w, 0) + ' rad·s^{−1}', { z: 25, a: 'start', c: D.R, w: 700 }) + D.t(720, 210, 'soit ' + fr(w * 30 / PI, 0) + ' tr/min', { z: 23, a: 'start' }) + D.t(720, 250, '~P~ = ~C~ × ~ω~ = ' + fr(w * M(w), 0) + ' W', { z: 25, a: 'start', w: 700 });
    },
    bilan: function (s) { return 'Au croisement, le couple moteur compense le couple résistant : la vitesse de rotation ne change plus'; }
  });
})();
