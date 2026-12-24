/*
 * Présentation « Mécanique » (Terminale STI2D) : animations (voir kit.js).
 *   pousser  force réglable sur un chariot sans frottement : la force change la vitesse
 *   chute    boule et plume, avec ou sans air
 *   lancer   ballon en chute libre : vitesse et accélération
 *   travail  force oblique sur un déplacement : signe et valeur du travail
 *   frein    distance de freinage et vitesse
 */
(function () {
  'use strict';
  var fr = D.fr, PI = Math.PI;
  function auto(x, y, k, c) { return D.g('translate(' + D.n(x) + ' ' + D.n(y) + ') scale(' + k + ')', D.p('M0 -18V-38Q2 -46 14 -48L34 -52L52 -74Q56 -78 64 -78H104Q112 -78 118 -72L138 -50L160 -45Q168 -42 168 -34V-18Z', c, D.E, 3) + D.p('M46 -52L58 -69H78V-52ZM86 -69H104L122 -52H86Z', D.W, D.E, 2) + D.c(38, -16, 16, '#222c36', D.E, 2) + D.c(38, -16, 6, '#fff', 0) + D.c(132, -16, 16, '#222c36', D.E, 2) + D.c(132, -16, 6, '#fff', 0)); }

  Sim('pousser', {
    vue: [980, 330], l: 1040, alt: 'Chariot poussé par une force réglable',
    reglages: { F: ['Force', -40, 40, 5, 20, 'N'], m: ['Masse', 5, 40, 5, 10, 'kg'], go: 'Repartir de zéro' },
    debut: function (s) { s.x = 100; s.v = 0; s.h = [0]; s.c = 0; s.T = 0; }, clic: function (s) { s.x = 100; s.v = 0; s.h = [0]; s.T = 0; },
    pas: function (s, dt) { s.v = Math.max(-9, Math.min(9, s.v + s.F / s.m * dt)); s.x += s.v * 60 * dt; if (s.x > 1060) { s.x = -160; } if (s.x < -160) { s.x = 1060; } s.c += dt; if (s.c > .1) { s.c = 0; s.h.push(s.v); if (s.h.length > 100) { s.h.shift(); } } },
    dessin: function (s) {
      var w = 60 + s.m * 1.6, h = 40 + s.m * 1.1, y = 130, g = '', i, p = ''; for (i = 0; i < 11; i++) { g += D.l(i * 98, 138, i * 98, 148, D.G, 2); }
      g += D.l(0, 138, 980, 138, D.E, 3) + D.r(s.x, y - 14 - h, w, h, D.O, D.E, 3) + D.t(s.x + w / 2, y - 6 - h / 2, s.m + ' kg', { z: 21, w: 700, c: '#fff' }) + D.c(s.x + 18, y - 4, 10, '#222c36', D.E, 2) + D.c(s.x + w - 18, y - 4, 10, '#222c36', D.E, 2);
      if (s.F) { g += D.f(s.F > 0 ? s.x + w : s.x, 95, s.F > 0 ? s.x + w + s.F * 3 : s.x + s.F * 3, 95, D.R, 7); }
      if (Math.abs(s.v) > .15) { g += D.f(s.x + w / 2, 22, s.x + w / 2 + s.v * 22, 22, D.V, 6); }
      s.h.forEach(function (v, j) { p += (j ? 'L' : 'M') + D.n(80 + j * 8.4) + ' ' + D.n(245 - v * 7.6); });
      return g + D.f(80, 245, 950, 245, D.E, 2.2) + D.f(80, 322, 80, 168, D.E, 2.2) + D.t(70, 182, '~v~', { z: 22, a: 'end', c: D.V, w: 700 }) + D.t(950, 268, '~t~', { z: 22, a: 'end' }) + D.p(p, 'none', D.V, 4.5);
    },
    bilan: function (s) { var a = s.F / s.m; return s.F === 0 ? (Math.abs(s.v) > .1 ? 'Aucune force : la vitesse <b>ne change plus</b>' : 'Aucune force : le chariot reste immobile') : Math.abs(s.v) >= 8.99 ? 'Vitesse maximale de l\'animation atteinte : inverser la force' : 'a = F ÷ m = ' + s.F + ' ÷ ' + s.m + ' = <b>' + fr(a, 1) + ' m/s²</b> : la vitesse ' + (a * s.v < 0 ? 'diminue' : 'augmente') + ' de ' + fr(Math.abs(a), 1) + ' m/s chaque seconde'; }
  });

  Sim('chute', {
    vue: [860, 370], l: 900, alt: 'Chute d\'une boule et d\'une plume',
    reglages: { air: ['sans air', 'avec air'], go: 'Lâcher' },
    debut: function (s) { s.y = [0, 0]; s.v = [0, 0]; s.run = false; }, change: function (s) { s.y = [0, 0]; s.v = [0, 0]; s.run = false; }, clic: function (s) { s.y = [0, 0]; s.v = [0, 0]; s.run = true; },
    pas: function (s, dt) { if (!s.run) { return false; } [40, 1.2].forEach(function (L, i) { if (s.y[i] < 3) { s.v[i] += (9.8 - (s.air ? 9.8 * s.v[i] * s.v[i] / (L * L) : 0)) * dt * .55; s.y[i] = Math.min(3, s.y[i] + s.v[i] * dt * .55); } }); if (s.y[0] >= 3 && s.y[1] >= 3) { s.run = false; } },
    dessin: function (s) {
      var Y = function (m) { return 50 + m * 92; }, y0 = Y(s.y[0]), y1 = Y(s.y[1]);
      return D.r(170, 14, 520, 334, s.air ? D.EAU : D.W, D.E, 4, 14, s.air ? ' fill-opacity=".35"' : '') + D.t(430, 200, s.air ? 'air' : 'vide', { z: 60, w: 700, c: D.L }) + D.c(300, y0, 24, '#4a5560', D.E, 3) + D.g('translate(560 ' + D.n(y1) + ')', D.p('M-40 8Q-10 -22 42 -12Q20 20 -40 8Z', D.W, D.E, 2.6) + D.l(-52, 12, 36, -10, D.E, 2.4) + D.l(-10, 2, 4, 9, D.E, 1.6) + D.l(8, -3, 20, 4, D.E, 1.6)) + D.f(300, y0 + 26, 300, Math.min(y0 + 86, 356), D.R, 6) + (s.air && s.v[1] > .1 && s.y[1] < 3 ? D.f(560, y1 - 18, 560, y1 - 18 - 30 * Math.min(1, s.v[1] * s.v[1] / 1.44), D.B, 5) : '') + D.f(560, y1 + 14, 560, y1 + 46, D.R, 4);
    },
    bilan: function (s) { return s.air ? 'Le frottement de l\'air (en bleu) compense vite le poids de la plume' : 'Seul le poids agit : boule et plume tombent <b>ensemble</b>'; }
  });

  Sim('lancer', {
    vue: [960, 350], l: 1000, alt: 'Ballon lancé, vitesse et accélération',
    reglages: { a: ['Angle', 20, 90, 5, 60, '°'], v: ['Vitesse', 5, 11, 0.5, 10, 'm/s', 1], go: 'Lancer' },
    debut: function (s) { s.T = .5; s.run = false; }, change: function (s) { s.T = .5; s.run = false; }, clic: function (s) { s.T = 0; s.run = true; },
    pas: function (s, dt) { if (!s.run) { return false; } s.T += dt * .6; var f = 2 * s.v * Math.sin(s.a * PI / 180) / 9.81; if (s.T >= f) { s.T = f; s.run = false; } },
    dessin: function (s) {
      var a = s.a * PI / 180, vx = s.v * Math.cos(a), vy = s.v * Math.sin(a), f = 2 * vy / 9.81, k = 46, X = function (t) { return 90 + vx * t * k * (vx * f > 9 ? 1 : 1); }, Y = function (t) { return 310 - (vy * t - 4.905 * t * t) * k; }, g = D.sol(20, 322, 920), p = '', t, T = Math.min(s.T, f), w = vy - 9.81 * T;
      for (t = 0; t <= f + .001; t += f / 60) { p += (t ? 'L' : 'M') + D.n(X(t)) + ' ' + D.n(Y(t)); } for (t = 0; t < T; t += .12) { g += D.op(.35, D.c(X(t), Y(t), 9, D.O, 0)); }
      return g + D.p(p, 'none', D.G, 2, ' stroke-dasharray="7 7"') + D.f(X(T), Y(T), X(T) + vx * 11, Y(T) - w * 11, D.V, 6) + D.f(X(T), Y(T), X(T), Y(T) + 78, D.R, 6) + D.c(X(T), Y(T), 14, D.O, D.E, 3) + D.t(700, 40, 'vitesse', { z: 25, c: D.V, w: 700, a: 'start' }) + D.f(810, 32, 880, 32, D.V, 6) + D.t(700, 76, 'accélération', { z: 25, c: D.R, w: 700, a: 'start' }) + D.f(860, 52, 860, 88, D.R, 6);
    },
    bilan: function () { return 'La vitesse change sans cesse ; l\'accélération reste la même, <b>y compris au sommet</b> : 9,8 m/s² vers le bas'; }
  });

  Sim('travail', {
    vue: [940, 300], l: 980, alt: 'Travail d\'une force oblique',
    reglages: { a: ['Angle α', 0, 180, 5, 30, '°'], F: ['Force', 20, 100, 10, 80, 'N'] },
    pas: function (s) { s.q = (s.t * .18) % 1; },
    dessin: function (s) {
      var a = s.a * PI / 180, x = 90 + (s.q || 0) * 560, L = s.F * 1.35, W = s.F * 5 * Math.cos(a), c = W > .5 ? D.V : W < -.5 ? D.R : D.MU, H = Math.abs(W) / 500 * 125;
      return D.sol(40, 230, 680) + D.r(x - 42, 160, 84, 70, D.O, D.E, 3) + D.f(90, 262, 650, 262, D.B, 4) + D.t(370, 288, 'AB = 5 m', { z: 22, c: D.B, w: 700 }) + D.l(x, 172, x + L * Math.cos(a), 172, c, 11) + D.l(x + L * Math.cos(a), 172, x + L * Math.cos(a), 172 - L * Math.sin(a), D.G, 2, '6 5') + D.f(x, 172, x + L * Math.cos(a), 172 - L * Math.sin(a), D.E, 6) + D.l(790, 150, 900, 150, D.E, 3) + D.r(815, W > 0 ? 150 - H : 150, 60, H, c, 0) + D.t(845, W > 0 ? 180 : 135, '~W~ = ' + fr(W, 0) + ' J', { z: 25, w: 700, c: c });
    },
    bilan: function (s) { return 'W = ' + s.F + ' × 5 × cos ' + s.a + '° : ' + (s.a < 90 ? 'travail <b class="vt">moteur</b>, la force aide au déplacement' : s.a > 90 ? 'travail <b class="rg">résistant</b>, la force s\'oppose au déplacement' : 'force perpendiculaire au déplacement, <b>travail nul</b>'); }
  });

  Sim('frein', {
    vue: [980, 300], l: 1040, alt: 'Distance de freinage de deux voitures',
    reglages: { v: ['Vitesse de la voiture bleue', 30, 130, 10, 60, 'km/h'], go: 'Freiner' },
    debut: function (s) { s.T = 9; }, change: function (s) { s.T = 9; }, clic: function (s) { s.T = 0; s.run = true; },
    pas: function (s, dt) { if (s.T >= 9) { return false; } s.T += dt * 1.3; },
    dessin: function (s) {
      var k = 7.6, g = '', V = [30, s.v].map(function (v) { return v / 3.6; }), A = 7; g += D.l(120, 40, 120, 270, D.R, 3, '8 6') + D.t(120, 28, 'début du freinage', { z: 20, c: D.R });
      V.forEach(function (v, i) { var y = 140 + i * 120, t = Math.min(s.T, v / A), d = v * t - A * t * t / 2, dm = v * v / 2 / A; g += D.l(20, y, 970, y, D.E, 2.6) + D.l(120, y - 4, 120 + dm * k, y - 4, i ? D.B : D.O, 7) + auto(120 + d * k - 126, y - 5, .75, i ? D.B : D.O) + D.t(Math.min(120 + dm * k + 14, 890), y - 20, fr(dm, 0) + ' m', { z: 26, w: 700, a: 'start', c: i ? D.B : D.O }) + D.t(20, y + 24, fr(v * 3.6, 0) + ' km/h', { z: 19, a: 'start' }); });
      return g;
    },
    bilan: function (s) { var n = s.v / 30; return 'Vitesse × ' + fr(n, n % 1 ? 1 : 0) + ' : énergie cinétique et distance de freinage × <b>' + fr(n * n, (n * n) % 1 > .05 ? 1 : 0) + '</b>'; }
  });
})();
