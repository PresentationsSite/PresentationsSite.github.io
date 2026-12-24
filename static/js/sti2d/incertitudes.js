/*
 * Présentation « Incertitudes » (Terminale STI2D) : animations (voir kit.js).
 *   reflexe  mesure de son temps de réaction, série de mesures, moyenne et incertitude-type
 *   serie    tirage de séries de mesures simulées : la dispersion reste, l'incertitude sur la moyenne diminue
 *   ref      comparaison d'une mesure à une valeur de référence
 */
(function () {
  'use strict';
  var fr = D.fr;
  function stat(v) { var n = v.length, m = v.reduce(function (a, b) { return a + b; }, 0) / (n || 1), q = n > 1 ? Math.sqrt(v.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / (n - 1)) : 0; return { n: n, m: m, s: q, u: n > 1 ? q / Math.sqrt(n) : 0 }; }
  Sim('reflexe', {
    vue: [980, 360], l: 1020, alt: 'Mesure du temps de réaction',
    reglages: { go: 'Nouvelle mesure', raz: 'Tout effacer' },
    debut: function (s) { s.v = []; s.e = 0; },
    clic: function (s, k) { if (k === 'raz') { s.v = []; s.e = 0; s.d = null; return; } s.e = 1; s.a = performance.now() + 1500 + 3000 * Math.random(); },
    prise: function (s, x, y) { var t = performance.now(); if (Math.hypot(x - 230, y - 180) > 150) { return; } if (s.e === 2) { s.d = Math.round(t - s.a) / 1000; if (s.d < 1.5) { s.v.push(s.d); if (s.v.length > 20) { s.v.shift(); } } s.e = 3; } else if (s.e === 1) { s.e = 4; } },
    pas: function (s) { if (s.e === 1 && performance.now() >= s.a) { s.a = performance.now(); s.e = 2; } else { return false; } },
    dessin: function (s) {
      var q = stat(s.v), g = '', i, X = function (t) { return 480 + Math.min(t, .8) * 575; }, txt = ['Prêt ?', 'Attendre le rouge…', 'STOP', s.d != null ? fr(s.d, 3) + ' s' : '', 'Trop tôt !'][s.e];
      g += D.c(230, 180, 145, s.e === 2 ? '#e0261c' : s.e === 1 ? D.G : D.W, D.E, 5) + D.t(230, 196, txt, { z: s.e === 2 ? 74 : s.e === 1 ? 27 : 46, w: 700, c: s.e === 2 || s.e === 1 ? '#fff' : D.E });
      g += D.f(480, 230, 965, 230, D.E, 2.4) + [0, .2, .4, .6, .8].map(function (t) { return D.l(X(t), 225, X(t), 236, D.E, 2) + D.t(X(t), 260, fr(t, 1), { z: 19, c: D.MU }); }).join('') + D.t(960, 290, 'temps (s)', { z: 19, a: 'end' });
      if (q.n > 1) { g += D.r(X(q.m - q.u), 60, Math.max(2, X(q.m + q.u) - X(q.m - q.u)), 170, D.A, 0, 0, 0, ' fill-opacity=".3"') + D.l(X(q.m), 60, X(q.m), 230, D.R, 3.5); }
      s.v.forEach(function (t, j) { g += D.c(X(t), 216 - (j % 6) * 24, 9, D.A, D.W, 2); });
      return g + D.t(480, 34, q.n + ' mesure' + (q.n > 1 ? 's' : ''), { z: 24, w: 700, a: 'start' });
    },
    bilan: function (s) { var q = stat(s.v); return q.n < 2 ? 'Cliquer sur le disque dès qu\'il devient rouge' : 'Moyenne : <b>' + fr(q.m, 3) + ' s</b> &nbsp;·&nbsp; écart-type : ' + fr(q.s, 3) + ' s &nbsp;·&nbsp; incertitude-type sur la moyenne : <b>' + fr(q.u, 3) + ' s</b>'; }
  });

  Sim('serie', {
    vue: [960, 340], l: 1000, alt: 'Séries de mesures simulées',
    reglages: { n: ['Nombre de mesures', 2, 200, 1, 5, ''], go: 'Refaire la série' },
    debut: function (s) { s.g = 4; }, clic: function (s) { s.g += 7; },
    dessin: function (s) {
      var r = D.alea(s.g), v = [], i, B = {}, g = '', X = function (t) { return 60 + (t - .1) * 2100; }, k; for (i = 0; i < s.n; i++) { v.push(.3 + .045 * Math.sqrt(-2 * Math.log(r() * .999 + .001)) * Math.cos(6.2832 * r())); }
      s.q = stat(v); var h = s.n > 80 ? 5.6 : s.n > 30 ? 11 : 20;
      v.forEach(function (t) { k = Math.round(t / .01); B[k] = (B[k] || 0) + 1; g += D.r(X(k * .01) - 9.5, 250 - B[k] * h, 19, h - 1.5, D.A, 0); });
      return D.f(60, 250, 930, 250, D.E, 2.4) + [.1, .2, .3, .4, .5].map(function (t) { return D.l(X(t), 245, X(t), 256, D.E, 2) + D.t(X(t), 280, fr(t, 1) + ' s', { z: 20, c: D.MU }); }).join('') + g + D.l(X(s.q.m), 30, X(s.q.m), 250, D.R, 3) + D.r(X(s.q.m - s.q.u), 300, 2 * 2100 * s.q.u, 20, D.R, 0, 0, 0, ' fill-opacity=".55"') + D.c(X(s.q.m), 310, 6, D.R, 0) + D.t(X(s.q.m - s.q.u) - 12, 317, 'moyenne ± u', { z: 21, a: 'end', c: D.R, w: 700 }) + D.r(X(s.q.m - s.q.s), 36, 4200 * s.q.s, 8, D.O, 0) + D.t(X(s.q.m + s.q.s) + 12, 46, '± s', { z: 24, a: 'start', c: D.O, w: 700 });
    },
    bilan: function (s) { return 'Écart-type s = ' + fr(s.q.s, 3) + ' s &nbsp;·&nbsp; incertitude sur la moyenne u = s ÷ √' + s.n + ' = <b>' + fr(s.q.u, 3) + ' s</b>'; }
  });

  Sim('ref', {
    vue: [940, 260], l: 980, alt: 'Comparer à une valeur de référence',
    reglages: { m: ['Mesure', 9.4, 10.2, 0.01, 9.72, '', 2], u: ['Incertitude-type', 0.01, 0.2, 0.01, 0.05, '', 2] },
    dessin: function (s) {
      var X = function (v) { return 60 + (v - 9.3) * 820; }, g = '', i, z = Math.abs(s.m - 9.81) / s.u, n = Math.min(Math.floor(z), 30), sg = s.m < 9.81 ? 1 : -1, w = s.u * 820;
      for (i = 0; i < n; i++) { g += D.r(X(s.m) + (sg > 0 ? i * w : -(i + 1) * w), 178, w, 18, i < 2 ? D.V : D.O, D.E, 1.4); }
      return D.f(60, 160, 900, 160, D.E, 2.4) + [9.4, 9.6, 9.8, 10, 10.2].map(function (v) { return D.l(X(v), 155, X(v), 166, D.E, 2) + D.t(X(v), 236, fr(v, 1), { z: 20, c: D.MU }); }).join('') + D.r(X(s.m - 2 * s.u), 80, 4 * w, 80, D.A, 0, 0, 0, ' fill-opacity=".16"') + D.r(X(s.m - s.u), 80, 2 * w, 80, D.A, 0, 0, 0, ' fill-opacity=".34"') + D.c(X(s.m), 160, 10, D.A, D.E, 2) + D.l(X(9.81), 40, X(9.81), 176, D.R, 4.5) + D.t(X(9.81), 28, 'référence : 9,81', { z: 23, c: D.R, w: 700 }) + g;
    },
    bilan: function (s) { var z = Math.abs(s.m - 9.81) / s.u; return 'z = |' + fr(s.m, 2) + ' − 9,81| ÷ ' + fr(s.u, 2) + ' = <b>' + fr(z, 1) + '</b> : ' + (z <= 2 ? 'mesure <b class="vt">compatible</b> avec la référence' : '<b class="rg">désaccord</b> entre la mesure et la référence'); }
  });
})();
