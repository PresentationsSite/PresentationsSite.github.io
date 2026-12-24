/*
 * « Désintégration de la classe » (Terminale STI2D) : animations (voir kit.js), utilisées aussi par tirage-sort.
 *   sort     deux pièces : pile-pile, on s'assoit (1 chance sur 4)
 *   classe   la classe entière, tour après tour
 *   tailles  trois populations de tailles différentes, en pourcentage
 *   moitie   durée nécessaire pour diviser la population par 2, à partir de n'importe quel tour
 */
(function () {
  'use strict';
  var fr = D.fr;
  Sim('sort', {
    vue: [900, 380], l: 940, alt: 'Tirage de deux pièces',
    reglages: { go: 'Jouer son sort' },
    debut: function (s) { s.e = 0; }, clic: function (s) { s.e = 1; s.t = 0; s.a = Math.random() < .5; s.b = Math.random() < .5; }, prise: function (s) { if (s.e !== 1) { s.e = 1; s.t = 0; s.a = Math.random() < .5; s.b = Math.random() < .5; } },
    pas: function (s) { if (s.e !== 1) { return false; } if (s.t > 1) { s.e = 2; } },
    dessin: function (s) {
      var pc = function (x, pile) { var k = s.e === 1 ? Math.abs(Math.cos(s.t * 16 + x)) : 1, y = s.e === 1 ? 190 - 110 * Math.sin(Math.PI * Math.min(1, s.t)) : 190; return D.g('translate(' + x + ' ' + D.n(y) + ') scale(' + D.n(Math.max(.08, k) * 100) / 100 + ' 1)', D.c(0, 0, 92, '#c9ced3', D.E, 4) + D.c(0, 0, 64, '#e9c456', D.E, 3) + D.t(0, 13, s.e === 0 ? '?' : s.e === 1 ? '' : pile ? 'pile' : 'face', { z: 38, w: 700, c: '#12263a' })); }, m = s.a && s.b;
      return pc(170, s.a) + pc(400, s.b) + D.c(710, 190, 130, s.e < 2 ? D.L : m ? '#d9352b' : '#2f9e5b', D.E, 5) + D.t(710, 205, s.e < 2 ? '' : m ? 'assis' : 'debout', { z: 52, w: 700, c: '#fff' });
    },
    bilan: function (s) { return s.e < 2 ? 'Deux fois pile : on s\'assoit' : s.a && s.b ? 'Pile et pile : 1 chance sur 4, c\'est fini' : 'Encore debout. La chance de tomber au prochain tour reste de 1 sur 4'; }
  });

  Sim('classe', {
    vue: [980, 350], l: 1020, alt: 'Une classe qui se désintègre',
    reglages: { n: ['Élèves', 10, 200, 5, 30, ''], go: 'Tour suivant', raz: 'Recommencer' },
    debut: function (s) { s.v = []; for (var i = 0; i < 200; i++) { s.v.push(true); } s.h = [s.n]; }, change: function (s) { s.v = s.v.map(function () { return true; }); s.h = [s.n]; },
    clic: function (s, k) { if (k === 'raz') { s.v = s.v.map(function () { return true; }); s.h = [s.n]; return; } if (s.h.length > 16) { return; } var c = 0, i; for (i = 0; i < s.n; i++) { if (s.v[i] && Math.random() < .25) { s.v[i] = false; } if (s.v[i]) { c++; } } s.h.push(c); },
    dessin: function (s) {
      var g = '', c = s.n <= 40 ? 8 : s.n <= 100 ? 13 : 18, k = 400 / c, i, A = D.axes(500, 300, 440, 260, { x: [0, 16], y: [0, s.n * 1.06], tx: [0, 4, 8, 12, 16], ty: [s.n / 4, s.n / 2, s.n], fy: function (v) { return fr(v, v % 1 ? 1 : 0); }, lx: 'tours', ly: 'debout', z: 18 }), hh = Math.min(k * 1.5, 320 / Math.ceil(s.n / c));
      for (i = 0; i < s.n; i++) { g += D.op(s.v[i] ? 1 : .22, D.homme(20 + (i % c + .5) * k, 25 + (Math.floor(i / c) + 1) * hh, hh * (s.v[i] ? .86 : .5), s.v[i] ? D.A : D.E)); }
      return g + A.s + s.h.map(function (v, j) { return (j ? D.l(A.X(j - 1), A.Y(s.h[j - 1]), A.X(j), A.Y(v), D.A, 3) : '') + A.pt(j, v, D.R, 7); }).join('');
    },
    bilan: function (s) { return 'Tour ' + (s.h.length - 1) + ' : <b>' + s.h[s.h.length - 1] + '</b> élèves debout sur ' + s.n; }
  });

  Sim('tailles', {
    vue: [900, 360], l: 940, alt: 'Populations de tailles différentes',
    reglages: { go: 'Refaire les tirages' }, debut: function (s) { s.g = 3; }, clic: function (s) { s.g += 11; },
    dessin: function (s) {
      var A = D.axes(80, 310, 560, 270, { x: [0, 14], y: [0, 106], tx: [0, 2, 4, 6, 8, 10, 12, 14], ty: [25, 50, 75, 100], lx: 'tours', ly: '% debout', z: 19 }), r = D.alea(s.g), out = A.s;
      [[30, D.O, 'une classe : 30'], [500, D.B, 'les terminales : 500'], [80000, D.R, 'La Rochelle : 80 000']].forEach(function (q, k) { var n = q[0], p = 'M' + A.X(0) + ' ' + A.Y(100), t, i, c; for (t = 1; t <= 14; t++) { if (n > 2000) { n = Math.round(n * .75); } else { c = 0; for (i = 0; i < n; i++) { if (r() >= .25) { c++; } } n = c; } p += 'L' + D.n(A.X(t)) + ' ' + D.n(A.Y(n / q[0] * 100)); } out += D.p(p, 'none', q[1], k === 2 ? 5 : 4) + D.t(665, 90 + k * 46, q[2], { z: 23, w: 700, a: 'start', c: q[1] }); });
      return out;
    },
    bilan: function () { return 'Plus la population est grande, plus la courbe est régulière. En proportion, <b>c\'est la même</b>'; }
  });

  Sim('moitie', {
    vue: [900, 350], l: 940, alt: 'Durée de division par deux',
    reglages: { t: ['Partir du tour', 0, 8, 0.5, 0, '', 1] },
    dessin: function (s) {
      var A = D.axes(90, 300, 740, 265, { x: [0, 14], y: [0, 106], tx: [0, 2, 4, 6, 8, 10, 12, 14], ty: [50, 100], lx: 'tours', ly: '% debout', z: 19 }), f = function (t) { return 100 * Math.pow(.75, t); }, T = Math.log(2) / Math.log(4 / 3), a = f(s.t);
      return A.s + A.courbe(f, 0, 14, D.A, 5) + A.pt(s.t, a, D.R, 9) + A.pt(s.t + T, a / 2, D.R, 9) + D.l(90, A.Y(a), A.X(s.t), A.Y(a), D.R, 2.2, '7 5') + D.l(90, A.Y(a / 2), A.X(s.t + T), A.Y(a / 2), D.R, 2.2, '7 5') + D.l(A.X(s.t), A.Y(a), A.X(s.t), 300, D.R, 2.2, '7 5') + D.l(A.X(s.t + T), A.Y(a / 2), A.X(s.t + T), 300, D.R, 2.2, '7 5') + D.r(A.X(s.t), 292, A.X(T) - A.X(0), 14, D.R, 0) + D.t(A.X(s.t + T) + 14, A.Y(a / 2) - 14, fr(a, 0) + ' % → ' + fr(a / 2, 0) + ' %', { z: 25, w: 700, a: 'start', c: D.R });
    },
    bilan: function () { return 'Quel que soit le tour de départ, il faut toujours <b>2,4 tours</b> pour diviser la population par 2'; }
  });
})();
