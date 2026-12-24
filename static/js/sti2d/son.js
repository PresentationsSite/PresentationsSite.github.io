/*
 * Présentation « Ondes sonores » (Terminale STI2D) : animations (voir kit.js).
 *   timbre   harmoniques réglables, son joué par le navigateur
 *   niveau   nombre de sources identiques : intensité acoustique et niveau sonore
 *   distance éloignement de la source : intensité et niveau
 */
(function () {
  'use strict';
  var fr = D.fr, PI = Math.PI, ctx, osc, vol;
  var N = [['do', 261.6], ['mi', 329.6], ['la', 440], ['do aigu', 523.3]], T = [[1, 0, 0, 0, 0, 0], [1, .25, .1, .03, 0, 0], [.6, .8, 1, .7, .5, .3], [1, 0, .5, 0, .3, .1]];
  function onde(s) { var re = new Float32Array(7), im = new Float32Array(7), n; for (n = 1; n < 7; n++) { im[n] = s['h' + n]; } return ctx.createPeriodicWave(re, im); }
  function taire(s) { if (osc) { try { vol.gain.linearRampToValueAtTime(0, ctx.currentTime + .05); osc.stop(ctx.currentTime + .08); } catch (e) { } osc = null; } if (s.nomme) { s.nomme('go', 'Écouter'); } }
  Sim('timbre', {
    vue: [980, 260], l: 1040, alt: 'Harmoniques et timbre',
    reglages: { n: N.map(function (q) { return q[0]; }), i: ['pur', 'flûte', 'trompette', 'clarinette'], h1: ['Rang 1', 0, 1, 0.05, 1, '', 2], h2: ['Rang 2', 0, 1, 0.05, 0, '', 2], h3: ['Rang 3', 0, 1, 0.05, 0, '', 2], h4: ['Rang 4', 0, 1, 0.05, 0, '', 2], h5: ['Rang 5', 0, 1, 0.05, 0, '', 2], h6: ['Rang 6', 0, 1, 0.05, 0, '', 2], go: 'Écouter' },
    debut: function (s) { s.regle('n', 2); },
    change: function (s, k) { if (k === 'i') { T[s.i].forEach(function (v, j) { s.regle('h' + (j + 1), v); }); } if (osc) { osc.setPeriodicWave(onde(s)); osc.frequency.value = N[s.n][1]; } },
    clic: function (s) { if (osc) { taire(s); return; } ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); osc = ctx.createOscillator(); vol = ctx.createGain(); vol.gain.value = 0; vol.gain.linearRampToValueAtTime(.2, ctx.currentTime + .08); osc.setPeriodicWave(onde(s)); osc.frequency.value = N[s.n][1]; osc.connect(vol); vol.connect(ctx.destination); osc.start(); s.nomme('go', 'Couper'); },
    quitte: function (s) { taire(s); },
    dessin: function (s) {
      var f = N[s.n][1], A = D.axes(40, 215, 470, 180, { x: [0, 10], y: [-1.1, 1.1], lx: '~t~', z: 17 }), B = [0, 1, 2, 3, 4, 5, 6].map(function (n) { return n ? s['h' + n] : 0; }), m = 0, i, g = '', v = function (t) { var y = 0, n; for (n = 1; n < 7; n++) { y += B[n] * Math.sin(2 * PI * n * f * t / 1000); } return y; };
      for (i = 0; i < 200; i++) { m = Math.max(m, Math.abs(v(i * 1000 / f / 200))); }
      for (i = 1; i < 7; i++) { if (B[i]) { g += D.l(590 + i * f / 3300 * 340, 215, 590 + i * f / 3300 * 340, 215 - B[i] * 165, i === 1 ? D.R : D.V, 8); } }
      return A.s + A.courbe(function (t) { return m ? v(t) / m : 0; }, 0, 10, D.A, 4, '', 400) + D.f(590, 215, 950, 215, D.E, 2.4) + D.f(590, 215, 590, 24, D.E, 2.4) + g + [0, 1, 2, 3].map(function (k) { return D.t(590 + k * 1000 / 3300 * 340, 238, k + ' kHz', { z: 16, c: D.MU }); }).join('');
    },
    bilan: function (s) { return '<b class="rg">Hauteur</b> : fréquence du fondamental, ' + fr(N[s.n][1]) + ' Hz. &nbsp; <b class="vt">Timbre</b> : dosage des harmoniques.'; }
  });

  function trompette(x, y, k) { return D.g('translate(' + x + ' ' + y + ') scale(' + k + ')', D.p('M0 0H44Q58 0 70 -14V22Q58 8 44 8H0Z', '#e8b93a', '#12263a', 2.4) + D.r(12, 8, 22, 14, 'none', '#12263a', 2.4, 6) + D.l(14, 0, 14, -10, '#12263a', 3) + D.l(22, 0, 22, -10, '#12263a', 3) + D.l(30, 0, 30, -10, '#12263a', 3)); }
  Sim('niveau', {
    vue: [960, 330], l: 1000, alt: 'Plusieurs sources identiques',
    reglages: { n: ['Trompettes', 1, 100, 1, 1, ''] },
    dessin: function (s) {
      var g = '', i, k = s.n > 40 ? .42 : s.n > 12 ? .6 : .95, c = s.n > 40 ? 12 : s.n > 12 ? 8 : 4, L = 80 + 10 * Math.log10(s.n), r = Math.ceil(s.n / c);
      for (i = 0; i < s.n; i++) { g += trompette(20 + (i % c) * 82 * k, 150 + (Math.floor(i / c) - (r - 1) / 2) * 50 * k, k); }
      return g + D.r(480, 40, 60, 240, D.W, D.E, 3) + D.r(480, 280 - 2.4 * s.n, 60, 2.4 * s.n, D.O, 0) + D.r(740, 40, 60, 240, D.W, D.E, 3) + D.r(740, 280 - (L - 0) / 120 * 240, 60, L / 120 * 240, D.A, 0) + D.t(510, 312, 'intensité ~I~', { z: 22 }) + D.t(770, 312, 'niveau ~L~', { z: 22 }) + D.t(556, 170, D.fr(s.n) + ' × 10^{−4}', { z: 28, w: 700, a: 'start', c: D.O }) + D.t(556, 200, 'W·m^{−2}', { z: 20, a: 'start' }) + D.t(816, 180, fr(L, L % 1 > .05 ? 1 : 0) + ' dB', { z: 32, w: 700, a: 'start', c: D.A });
    },
    bilan: function (s) { return s.n === 1 ? 'Doubler, puis décupler le nombre de trompettes' : s.n === 2 ? 'Deux fois plus d\'intensité : <b>+ 3 dB</b>' : s.n === 10 ? 'Dix fois plus d\'intensité : <b>+ 10 dB</b>' : s.n === 100 ? 'Cent fois plus d\'intensité : <b>+ 20 dB</b>' : 'L\'intensité est multipliée par ' + s.n + ', le niveau augmente de ' + fr(10 * Math.log10(s.n), 1) + ' dB'; }
  });

  Sim('distance', {
    vue: [960, 320], l: 1000, alt: 'Niveau sonore et distance',
    reglages: { d: ['Distance', 1, 40, 1, 1, 'm'] },
    dessin: function (s) {
      var x = 130 + s.d * 15.5, L = 90 - 20 * Math.log10(s.d), g = '', i, r; for (i = 0; i < 9; i++) { r = ((s.t * 40 + i * 80) % 720); g += D.op(Math.max(0, 1 - r / 720) * .8, D.p('M' + D.n(110 + r * .9) + ' ' + D.n(190 - r * .3) + 'A' + D.n(r + 5) + ' ' + D.n(r + 5) + ' 0 0 1 ' + D.n(110 + r * .9) + ' ' + D.n(190 + r * .16), 'none', D.A, 4)); }
      return g + D.sol(30, 290, 880) + D.p('M60 176H84L112 150V226L84 200H60Z', D.G, D.E, 3) + D.l(88, 226, 88, 290, D.E, 4) + D.cote(110, 262, x, 262, fr(s.d) + ' m', { b: 1, z: 20 }) + D.r(x - 30, 90, 60, 116, D.O, D.E, 3, 8) + D.c(x, 78, 12, '#12263a', D.E, 2) + D.r(x - 24, 104, 48, 34, '#d9e8d4', '#12263a', 2) + D.t(x, 129, fr(L, 0), { z: 24, w: 700, c: '#12263a' }) + D.t(x, 172, 'dB', { z: 20, c: '#fff', w: 700 }) + D.l(x, 206, x, 290, D.E, 4);
    }, pas: function () { },
    bilan: function (s) { var L = 90 - 20 * Math.log10(s.d); return s.d === 1 ? 'À 1 m : 90 dB. Combien à 2 m ? à 4 m ? à 10 m ?' : 'Intensité divisée par ' + fr(s.d) + '² = ' + fr(s.d * s.d) + ' : le niveau baisse de <b>' + fr(90 - L, 0) + ' dB</b>'; }
  });
})();
