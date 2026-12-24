/*
 * Présentation « Puissance en régime sinusoïdal » (Terminale STI2D) : animations (voir kit.js).
 *   efficace  u(t) et u²(t) : la moyenne de u² vaut Umax²/2
 *   phase     deux sinusoïdes déphasées, aiguilles tournantes
 *   puiss     u, i et p = u × i : puissance reçue, rendue, moyenne
 *   comp      moteur et condensateurs : intensité en ligne et facteur de puissance
 */
(function () {
  'use strict';
  var fr = D.fr, W = 2 * Math.PI / 20;
  Sim('efficace', {
    vue: [960, 400], l: 960, alt: 'Valeur efficace d\'une tension sinusoïdale',
    reglages: { U: ['U<sub>max</sub>', 50, 350, 5, 325, 'V'], k: ['tension', 'tension au carré'] },
    dessin: function (s) {
      var c = s.k, U = s.U, A = D.axes(110, 360, 760, 310, { x: [0, 40], y: c ? [0, 1.3] : [-370, 370], tx: [0, 10, 20, 30, 40], ty: c ? [0, .25, .5, .75, 1, 1.25] : [-300, -200, -100, 0, 100, 200, 300], fy: c ? function (v) { return v ? fr(v * 100000) : '0'; } : null, lx: '~t~ (ms)', ly: c ? '~u~² (V²)' : '~u~ (V)', z: 18 }), m = U * U / 2 / 1e5;
      if (!c) { return A.s + A.courbe(function (t) { return U * Math.sin(W * t); }, 0, 40, D.R, 5) + D.l(110, A.Y(U / Math.SQRT2), 870, A.Y(U / Math.SQRT2), D.B, 3.5, '10 7') + D.t(880, A.Y(U / Math.SQRT2) + 8, '~U~', { z: 28, c: D.B, w: 700, a: 'start' }); }
      var g = D.r(110, A.Y(m), 760, 360 - A.Y(m), D.B, 0, 0, 0, ' fill-opacity=".18"'); return A.s + g + A.courbe(function (t) { return Math.pow(U * Math.sin(W * t), 2) / 1e5; }, 0, 40, D.R, 5, '', 240) + D.l(110, A.Y(m), 870, A.Y(m), D.B, 3.5, '10 7') + D.t(880, A.Y(m) + 8, 'moyenne', { z: 19, c: D.B, w: 700, a: 'start' });
    },
    bilan: function (s) { var U = s.U; return s.k ? 'Les bosses remplissent les creux : <b>moyenne = <i>U</i><sub>max</sub>² ÷ 2</b> = ' + fr(U * U / 2, 0) + ' V²' : 'Une tension continue de <b>' + fr(U / Math.SQRT2, 0) + ' V</b> chaufferait autant'; }
  });

  Sim('phase', {
    vue: [980, 360], l: 1060, alt: 'Déphasage entre deux sinusoïdes',
    reglages: { f: ['Déphasage φ', -180, 180, 5, 60, '°'], go: 'Tourner' }, debut: function (s) { s.on = 0; s.a = 0.6; },
    clic: function (s) { s.on = !s.on; s.nomme('go', s.on ? 'Arrêter' : 'Tourner'); }, pas: function (s, dt) { if (!s.on) { return false; } s.a += dt * 1.2; },
    dessin: function (s) {
      var f = s.f * Math.PI / 180, x0 = 380, L = 560, T = 280, R1 = 120, R2 = 85, a = s.a, P = function (r, q) { return [170 + r * Math.cos(q), 180 - r * Math.sin(q)]; }, A = P(R1, a), B = P(R2, a + f), g, d = -s.f / 360 * T, x1 = x0 + 90, y;
      g = D.c(170, 180, R1, 'none', D.G, 1.6, ' stroke-dasharray="5 5"') + D.c(170, 180, R2, 'none', D.G, 1.6, ' stroke-dasharray="5 5"') + D.l(x0, 180, x0 + L, 180, D.E, 2);
      function c(r, q, col) { var p = '', x; for (x = 0; x <= L; x += 4) { p += (p ? 'L' : 'M') + (x0 + x) + ' ' + D.n(180 - r * Math.sin(q - 2 * Math.PI * x / T)); } return D.p(p, 'none', col, 4.5); }
      return g + c(R1, a, D.R) + c(R2, a + f, D.B) + D.l(A[0], A[1], x0, A[1], D.R, 1.6, '4 5') + D.l(B[0], B[1], x0, B[1], D.B, 1.6, '4 5') + D.f(170, 180, A[0], A[1], D.R, 5) + D.f(170, 180, B[0], B[1], D.B, 5) + D.c(170, 180, 6, D.E, 0) + D.t(960, 40, '1', { z: 30, w: 700, c: D.R }) + D.t(960, 330, '2', { z: 30, w: 700, c: D.B });
    },
    bilan: function (s) { var a = Math.abs(s.f); return !s.f ? 'Les deux signaux sont <b>en phase</b>' : a === 180 ? 'Les deux signaux sont <b>en opposition de phase</b>' : 'Le signal 2 est <b>en ' + (s.f > 0 ? 'avance' : 'retard') + '</b> sur le signal 1' + (a === 90 ? ', <b>en quadrature</b>' : ' de ' + fr(a / 360 * 20, 1) + ' ms à 50 Hz'); }
  });

  Sim('puiss', {
    vue: [980, 390], l: 1060, alt: 'Puissance instantanée et puissance moyenne',
    reglages: { d: ['résistance', 'bobine', 'condensateur', 'moteur'], f: ['Déphasage φ', -90, 90, 1, 0, '°'] },
    change: function (s, k) { if (k === 'd') { s.regle('f', [0, 90, -90, 40][s.d]); } },
    dessin: function (s) {
      var f = s.f * Math.PI / 180, A = D.axes(70, 360, 620, 310, { x: [0, 40], y: [-1.15, 2.15], tx: [0, 10, 20, 30, 40], lx: '~t~ (ms)', z: 18 }), k = Math.cos(f), p = function (t) { return 2 * Math.sin(W * t) * Math.sin(W * t - f); }, pos = '', neg = '', i, t, v, y0 = A.Y(0);
      for (i = 0; i <= 320; i++) { t = i / 8; v = p(t); pos += 'L' + D.n(A.X(t)) + ' ' + D.n(A.Y(Math.max(0, v))); neg += 'L' + D.n(A.X(t)) + ' ' + D.n(A.Y(Math.min(0, v))); }
      return D.p('M70 ' + y0 + pos + 'V' + y0 + 'Z', '#e08a0077', 0) + D.p('M70 ' + y0 + neg + 'V' + y0 + 'Z', '#1f6fc988', 0) + A.s + A.courbe(function (t) { return .9 * Math.sin(W * t); }, 0, 40, D.R, 2.6) + A.courbe(function (t) { return .6 * Math.sin(W * t - f); }, 0, 40, D.B, 2.6) + A.courbe(p, 0, 40, D.O, 5, '', 240) + D.l(70, A.Y(k), 690, A.Y(k), D.V, 4, '12 8') +
        D.t(705, A.Y(k) + 9, '~P~', { z: 32, w: 700, c: D.V, a: 'start' }) + D.t(775, 90, '~u~', { z: 30, c: D.R, w: 700, a: 'start' }) + D.t(815, 90, '~i~', { z: 30, c: D.B, w: 700, a: 'start' }) + D.t(855, 90, '~p~ = ~u~ × ~i~', { z: 28, c: D.O, w: 700, a: 'start' }) + D.r(775, 130, 26, 26, '#e08a0077', D.E, 1.5) + D.t(812, 151, 'reçue', { z: 22, a: 'start' }) + D.r(775, 168, 26, 26, '#1f6fc988', D.E, 1.5) + D.t(812, 189, 'rendue', { z: 22, a: 'start' }) + D.t(775, 262, '~P~ = ' + fr(230 * k, 0) + ' W', { z: 32, w: 700, a: 'start', c: D.V }) + D.t(775, 296, 'pour 230 V et 1 A', { z: 20, a: 'start', c: D.MU });
    },
    bilan: function (s) { var k = Math.cos(s.f * Math.PI / 180); return Math.abs(s.f) === 90 ? 'Autant d\'énergie rendue que reçue : <b>puissance moyenne nulle</b>' : s.f ? 'Une partie de l\'énergie fait l\'aller-retour. Facteur de puissance : <b>' + fr(k, 2) + '</b>' : '<i>u</i> et <i>i</i> en phase : <b>toute la puissance est consommée</b>'; }
  });

  Sim('comp', {
    vue: [960, 330], l: 1000, alt: 'Compensation du facteur de puissance',
    reglages: { c: ['Condensateurs', 0, 8, 1, 0, ''] },
    dessin: function (s) {
      var P = 10, Q = 10.2 - s.c * 1.7, S = Math.sqrt(P * P + Q * Q), k = P / S, I = S * 1000 / 230, g = D.r(20, 110, 130, 100, D.W, D.E, 3, 8) + D.t(85, 168, 'réseau', { z: 25, w: 700 }) + D.l(150, 160, 760, 160, D.O, 2 + I / 5) + D.r(760, 100, 170, 120, D.W, D.E, 3, 8) + D.t(845, 150, 'moteur', { z: 25, w: 700 }) + D.t(845, 182, '10 kW', { z: 24, c: D.A, w: 700 }), i;
      for (i = 0; i < s.c; i++) { var x = 380 + i * 44; g += D.l(x, 160, x, 216, D.E, 3) + D.l(x - 14, 216, x + 14, 216, D.E, 4) + D.l(x - 14, 226, x + 14, 226, D.E, 4) + D.l(x, 226, x, 256, D.E, 3); } if (s.c) { g += D.l(366, 256, 380 + (s.c - 1) * 44 + 14, 256, D.E, 3); }
      s.k = k; s.I = I; s.q = Q; return g + D.f(210, 122, 300, 122, D.B, 4) + D.t(255, 104, fr(I, 0) + ' A', { z: 34, w: 700, c: D.B }) + D.t(560, 90, '~k~ = ' + fr(k, 2), { z: 40, w: 700, c: k >= .93 ? D.V : D.R });
    },
    bilan: function (s) { return s.q < -.5 ? 'Trop de condensateurs : le courant prend de l\'avance et l\'intensité remonte' : 'Pertes en ligne : <b>' + fr(100 * Math.pow(s.I / 62.1, 2), 0) + ' %</b> de leur valeur de départ' + (s.k >= .93 ? '. L\'usine n\'est plus pénalisée.' : ''); }
  });
})();
