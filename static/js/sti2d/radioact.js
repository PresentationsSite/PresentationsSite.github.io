/*
 * Présentation « Radioactivité » (Terminale STI2D) : animations (voir kit.js).
 *   noyau   choisir protons et neutrons : isotope, stabilité
 *   decr    population de noyaux, décroissance et demi-vie
 *   deux    comparaison de deux espèces de demi-vies différentes
 *   chaine  réaction en chaîne, nombre de neutrons utiles par fission
 */
(function () {
  'use strict';
  var fr = D.fr, P = '#d9352b', N = '#8b98a3';
  function place(i) { var d = Math.sqrt(i + .5) * 1.02, t = i * 2.39996; return [d * Math.cos(t), d * Math.sin(t)]; }
  var EL = [, ['H', 'hydrogène', [1, 2], { 3: '12 ans' }], ['He', 'hélium', [3, 4], { 6: '0,8 s' }], ['Li', 'lithium', [6, 7], { 8: '0,8 s' }], ['Be', 'béryllium', [9], { 7: '53 jours', 10: '1,4 million d\'années' }], ['B', 'bore', [10, 11], { 12: '20 ms' }], ['C', 'carbone', [12, 13], { 11: '20 min', 14: '5 700 ans' }], ['N', 'azote', [14, 15], { 13: '10 min', 16: '7 s' }], ['O', 'oxygène', [16, 17, 18], { 15: '2 min' }], ['F', 'fluor', [19], { 18: '110 min' }]];
  Sim('noyau', {
    vue: [900, 300], l: 940, alt: 'Composer un noyau',
    reglages: { z: ['Protons', 1, 9, 1, 6, ''], n: ['Neutrons', 0, 11, 1, 8, ''] },
    dessin: function (s) {
      var A = s.z + s.n, r = A > 9 ? 27 : 34, L = [], q = D.alea(A * 13 + s.z), i, j, t, g = '', e = EL[s.z]; for (i = 0; i < A; i++) { L.push(i < s.z ? P : N); } for (i = A - 1; i > 0; i--) { j = Math.floor(q() * (i + 1)); t = L[i]; L[i] = L[j]; L[j] = t; }
      for (i = A - 1; i >= 0; i--) { t = A === 1 ? [0, 0] : place(i); g += D.c(210 + t[0] * r, 150 + t[1] * r, r, L[i], '#12263a', 3); }
      return g + D.t(545, 175, e[0], { z: 150, w: 700, a: 'start' }) + D.t(535, 105, String(A), { z: 66, w: 700, a: 'end', c: D.B }) + D.t(535, 200, String(s.z), { z: 66, w: 700, a: 'end', c: D.R }) + D.t(545, 255, e[1] + ' ' + A, { z: 32, w: 700, a: 'start' });
    },
    bilan: function (s) { var A = s.z + s.n, e = EL[s.z]; return e[2].indexOf(A) >= 0 ? '<b class="vt">Noyau stable</b>' : e[3][A] ? '<b class="rg">Instable</b> : demi-vie de ' + e[3][A] : '<b class="rg">Très instable</b>, ou incapable de tenir ensemble'; }
  });

  var ISO = [['technétium 99m', 6, 'h', 0], ['iode 131', 8, 'jours', 0], ['césium 137', 30, 'ans', 0], ['carbone 14', 5700, 'ans', 0]];
  Sim('decr', {
    vue: [980, 350], l: 1020, alt: 'Décroissance d\'une population de noyaux',
    reglages: { i: ISO.map(function (q) { return q[0]; }), go: 'Laisser passer le temps' },
    debut: function (s) { var r = D.alea(31), k; s.d = []; for (k = 0; k < 400; k++) { s.d.push(-Math.log(1 - r() * .9999) / Math.LN2); } s.x = 0; s.run = false; },
    change: function (s) { s.x = 0; s.run = false; }, clic: function (s) { if (s.x >= 6) { s.x = 0; } s.run = !s.run; s.nomme('go', s.run ? 'Arrêter le temps' : 'Laisser passer le temps'); },
    pas: function (s, dt) { if (!s.run) { return false; } s.x = Math.min(6, s.x + dt * .55); if (s.x >= 6) { s.run = false; s.nomme('go', 'Recommencer'); } },
    dessin: function (s) {
      var g = '', n = 0, q = ISO[s.i], A = D.axes(490, 300, 440, 260, { x: [0, 6], y: [0, 420], tx: [0, 1, 2, 3, 4, 5, 6], ty: [50, 100, 200, 400], fx: function (v) { return fr(v * q[1]); }, fy: function (v) { return fr(v); }, lx: '~t~ (' + q[2] + ')', ly: '~N~', z: 18 }), p = '', t, c; s.d.forEach(function (d, k) { var v = d > s.x; if (v) { n++; } g += D.c(30 + (k % 20) * 19.5, 30 + Math.floor(k / 20) * 14.6, 6, v ? D.A : D.L, 0); });
      for (t = 0; t <= s.x + .001; t += .03) { c = 0; s.d.forEach(function (d) { if (d > t) { c++; } }); p += (t ? 'L' : 'M') + D.n(A.X(t)) + ' ' + D.n(A.Y(c)); } s.n = n;
      return g + A.s + A.courbe(function (t) { return 400 * Math.pow(.5, t); }, 0, 6, D.G, 2, '7 6') + D.p(p, 'none', D.A, 4.5) + A.pt(s.x, n, D.R, 8);
    },
    bilan: function (s) { var q = ISO[s.i]; return 'Après ' + fr(s.x * q[1], q[1] < 40 ? 1 : 0) + ' ' + q[2] + ' : <b>' + s.n + ' noyaux</b> sur 400' + (s.x ? '' : '. Combien dans ' + fr(q[1]) + ' ' + q[2] + ' ? et dans ' + fr(2 * q[1]) + ' ?'); }
  });

  Sim('deux', {
    vue: [940, 340], l: 980, alt: 'Deux espèces radioactives',
    reglages: { a: ['Demi-vie de A', 1, 20, 1, 4, 'jours'], b: ['Demi-vie de B', 1, 20, 1, 12, 'jours'], t: ['Temps écoulé', 0, 30, 1, 12, 'jours'] },
    dessin: function (s) {
      var A = D.axes(80, 290, 560, 250, { x: [0, 30], y: [0, 105], tx: [0, 10, 20, 30], ty: [25, 50, 100], lx: '~t~ (jours)', ly: '% restant', z: 19 }), f = function (T) { return function (t) { return 100 * Math.pow(.5, t / T); }; }, u = f(s.a)(s.t), v = f(s.b)(s.t);
      return A.s + D.l(80, A.Y(50), 640, A.Y(50), D.G, 1.6, '7 6') + A.courbe(f(s.a), 0, 30, D.R, 5) + A.courbe(f(s.b), 0, 30, D.B, 5) + A.pt(s.a, 50, D.R, 7) + A.pt(s.b, 50, D.B, 7) + D.l(A.X(s.t), 40, A.X(s.t), 290, D.E, 2.4) + [[u, 'A', D.R, 730], [v, 'B', D.B, 850]].map(function (q) { return D.r(q[3] - 32, 60, 64, 230, D.W, D.E, 2.6) + D.r(q[3] - 32, 290 - 2.3 * q[0], 64, 2.3 * q[0], q[2], 0) + D.t(q[3], 322, q[1], { z: 26, w: 700, c: q[2] }) + D.t(q[3], 46, fr(q[0], q[0] < 10 ? 1 : 0) + ' %', { z: 24, w: 700, c: q[2] }); }).join('');
    },
    bilan: function (s) { return s.a === s.b ? 'Même demi-vie, même décroissance' : 'L\'espèce de demi-vie la plus courte (' + (s.a < s.b ? 'A' : 'B') + ') disparaît le plus vite, donc c\'est aussi la plus <b>active</b> au départ'; }
  });

  Sim('chaine', {
    vue: [960, 350], l: 1000, alt: 'Réaction en chaîne',
    reglages: { k: ['Neutrons qui déclenchent une nouvelle fission', 1, 3, 1, 2, ''], go: 'Recommencer' },
    debut: function (s) { s.x = 5; }, change: function (s) { s.x = 0; }, clic: function (s) { s.x = 0; },
    pas: function (s, dt) { if (s.x >= 5) { return false; } s.x = Math.min(5, s.x + dt * 1.3); },
    dessin: function (s) {
      var g = '', gen, i, n, X = function (e) { return 60 + e * 190; }, Y = function (e, j) { var m = Math.pow(s.k, e); return 160 + (j - (m - 1) / 2) * Math.min(100, 300 / m); }, last = Math.floor(s.x);
      for (gen = 0; gen < 5; gen++) { n = Math.pow(s.k, gen); if (gen > last) { break; } for (i = 0; i < n; i++) { if (gen) { g += D.l(X(gen - 1), Y(gen - 1, Math.floor(i / s.k)), X(gen), Y(gen, i), D.G, n > 20 ? 1 : 2); } } }
      for (gen = 0; gen < 5; gen++) { n = Math.pow(s.k, gen); if (gen > last) { break; } for (i = 0; i < n; i++) { g += D.c(X(gen), Y(gen, i), n > 60 ? 2.4 : n > 20 ? 5 : n > 8 ? 8 : 15, D.O, D.E, n > 20 ? .6 : 2.4); } g += D.t(X(gen), 344, n + (n > 1 ? ' fissions' : ' fission'), { z: 22, w: 700, c: gen === last ? D.R : D.E }); }
      return g;
    },
    bilan: function (s) { return s.k === 1 ? 'Nombre de fissions constant : c\'est le régime d\'une <b class="vt">centrale</b>' : 'À la 80<sup>e</sup> génération, en une microseconde : ' + D.sci(Math.pow(s.k, 80), 1) + ' fissions. C\'est une <b class="rg">bombe</b>'; }
  });
})();
