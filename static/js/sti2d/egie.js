/*
 * Présentation « Énergie et puissance » (Terminale STI2D) : animations (voir kit.js).
 *   pente   E(t) : corde puis tangente ; la pente donne un point de p(t)
 *   aire    p(t) : l'aire balayée donne un point de E(t)
 *   mesures relevé ponctuel de E : puissance par la corde entre points voisins
 *   rect    aire sous p(t) approchée par n trapèzes
 */
(function () {
  'use strict';
  var fr = D.fr;
  function E(t) { return 80 / (1 + Math.exp(-(t - 10) / 1.9)); }
  function p(t) { var e = E(t) / 80; return 80 * e * (1 - e) / 1.9; }
  function RE(o) { return D.axes(70, 330, 370, 270, Object.assign({ x: [0, 20], y: [0, 90], tx: [0, 5, 10, 15, 20], ty: [0, 20, 40, 60, 80], lx: '~t~ (s)', ly: '~E~ (J)', z: 18 }, o)); }
  function RP(x) { return D.axes(x || 560, 330, 370, 270, { x: [0, 20], y: [0, 12], tx: [0, 5, 10, 15, 20], ty: [0, 2, 4, 6, 8, 10], lx: '~t~ (s)', ly: '~p~ (W)', z: 18 }); }
  Sim('pente', {
    vue: [980, 370], l: 1060, alt: 'La puissance est la pente de la courbe d\'énergie',
    reglages: { t: ['Instant', 0, 19, 0.1, 9, 's', 1], d: ['Δt', 0, 8, 0.1, 6, 's', 1] },
    dessin: function (s) {
      var A = RE(), B = RP(), d = Math.max(s.d, .001), P = (E(s.t + d) - E(s.t)) / d, a = E(s.t), u = Math.max(0, s.t - 5), v = Math.min(20, s.t + 9), y = function (t) { return a + P * (t - s.t); }, c = function (t) { return Math.max(0, Math.min(95, y(t))); }, inv = function (t) { return P > .01 ? s.t + (c(t) - a) / P : t; };
      return A.s + B.s + A.courbe(E, 0, 20, D.R, 4.5) + D.l(A.X(inv(u)), A.Y(c(u)), A.X(inv(v)), A.Y(c(v)), D.O, 3.5) + (s.d > .3 ? D.p('M' + A.X(s.t) + ' ' + A.Y(a) + 'H' + A.X(s.t + d) + 'V' + A.Y(E(s.t + d)), 'none', D.E, 2, ' stroke-dasharray="6 4"') + A.pt(s.t + d, E(s.t + d), D.O) : '') + A.pt(s.t, a, D.O, 9) +
        B.courbe(p, 0, 20, D.B, 3, '3 8') + B.courbe(p, 0, Math.max(.01, s.t), D.B, 5) + B.rap(s.t, P, D.O) + B.pt(s.t, P, D.O, 10);
    },
    bilan: function (s) { var d = Math.max(s.d, .001), P = (E(s.t + d) - E(s.t)) / d; return s.d > .05 ? 'Δ<i>E</i> ÷ Δ<i>t</i> = ' + fr(E(s.t + d) - E(s.t), 1) + ' J ÷ ' + fr(s.d, 1) + ' s = <b>' + fr(P, 1) + ' W</b>, puissance moyenne' : 'Δ<i>t</i> → 0 : la corde devient tangente, sa pente est la puissance instantanée, <b>' + fr(P, 1) + ' W</b>'; }
  });

  var F = [function () { return 6; }, function (t) { return t % 10 < 5 ? 8 : 2; }, p], G = [function (t) { return 6 * t; }, function (t) { var k = Math.floor(t / 10), r = t - 10 * k; return 50 * k + (r < 5 ? 8 * r : 40 + 2 * (r - 5)); }, function (t) { return E(t) - E(0); }];
  Sim('aire', {
    vue: [980, 370], l: 1060, alt: 'L\'énergie est l\'aire sous la courbe de puissance',
    reglages: { f: ['constante', 'par paliers', 'variable'], t: ['Instant', 0, 20, 0.1, 12, 's', 1] },
    dessin: function (s) {
      var B = RP(70), A = D.axes(560, 330, 370, 270, { x: [0, 20], y: [0, 120], tx: [0, 5, 10, 15, 20], ty: [0, 20, 40, 60, 80, 100, 120], lx: '~t~ (s)', ly: '~E~ (J)', z: 18 }), f = F[s.f], g = G[s.f], d = 'M' + B.X(0) + ' ' + B.Y(0), i, t;
      for (i = 0; i <= 200; i++) { t = s.t * i / 200; d += 'L' + D.n(B.X(t)) + ' ' + D.n(B.Y(f(t))); }
      return B.s + D.p(d + 'L' + B.X(s.t) + ' ' + B.Y(0) + 'Z', '#e08a0077', 0) + B.courbe(f, 0, 20, D.B, 4.5, '', 400) + D.l(B.X(s.t), B.Y(0), B.X(s.t), B.Y(f(s.t)), D.O, 4) + A.s + A.courbe(g, 0, 20, D.R, 3, '3 8') + A.courbe(g, 0, Math.max(.01, s.t), D.R, 5) + A.rap(s.t, g(s.t), D.O) + A.pt(s.t, g(s.t), D.O, 10);
    },
    bilan: function (s) { return (s.f ? '' : 'Un rectangle : 6 W × ' + fr(s.t, 1) + ' s = ' + fr(6 * s.t, 0) + ' J. &nbsp; ') + 'Énergie échangée depuis <i>t</i> = 0 : <b>' + fr(G[s.f](s.t), 0) + ' J</b>'; }
  });

  Sim('mesures', {
    vue: [980, 370], l: 1060, alt: 'Puissance à partir d\'un relevé d\'énergies',
    reglages: { i: ['Mesure n°', 1, 19, 1, 9, ''] },
    dessin: function (s) {
      var A = RE(), B = RP(), i, g = '', a = E(s.i - 1), b = E(s.i + 1); for (i = 0; i <= 20; i++) { g += D.c(A.X(i), A.Y(E(i)), 5, D.R, 0); if (i && i < 20) { g += D.c(B.X(i), B.Y((E(i + 1) - E(i - 1)) / 2), i === s.i ? 10 : 4.5, i === s.i ? D.O : i < s.i ? D.B : 'var(--quad2)', i === s.i ? D.P : 0, 2); } }
      return A.s + B.s + D.l(A.X(s.i - 1), A.Y(a), A.X(s.i + 1), A.Y(b), D.O, 4) + g + A.pt(s.i - 1, a, D.O, 8) + A.pt(s.i + 1, b, D.O, 8) + D.t(A.X(s.i - 1) - 12, A.Y(a) - 10, 'E_{i−1}', { z: 19, a: 'end' }) + D.t(A.X(s.i + 1) + 12, A.Y(b) + 20, 'E_{i+1}', { z: 19, a: 'start' });
    },
    bilan: function (s) { return '<i>p<sub>i</sub></i> = (<i>E</i><sub>i+1</sub> − <i>E</i><sub>i−1</sub>) ÷ (2 Δ<i>t</i>) = <b>' + fr((E(s.i + 1) - E(s.i - 1)) / 2, 1) + ' W</b>'; }
  });

  Sim('rect', {
    vue: [760, 370], l: 860, alt: 'Aire approchée par des trapèzes',
    reglages: { n: ['Nombre de tranches', 2, 40, 1, 5, ''] },
    dessin: function (s) {
      var B = D.axes(70, 330, 620, 270, { x: [0, 20], y: [0, 12], tx: [0, 5, 10, 15, 20], ty: [0, 2, 4, 6, 8, 10], lx: '~t~ (s)', ly: '~p~ (W)', z: 18 }), g = '', i, h = 20 / s.n, a; s.S = 0;
      for (i = 0; i < s.n; i++) { a = i * h; s.S += (p(a) + p(a + h)) / 2 * h; g += D.p('M' + D.n(B.X(a)) + ' ' + B.Y(0) + 'V' + D.n(B.Y(p(a))) + 'L' + D.n(B.X(a + h)) + ' ' + D.n(B.Y(p(a + h))) + 'V' + B.Y(0) + 'Z', '#e08a0066', D.O, 1.6); }
      return B.s + g + B.courbe(p, 0, 20, D.B, 4); 
    },
    bilan: function (s) { return 'Somme des trapèzes : <b>' + fr(s.S, 1) + ' J</b> &nbsp; Aire exacte : ' + fr(E(20) - E(0), 1) + ' J'; }
  });
})();
