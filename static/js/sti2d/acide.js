/*
 * Présentation « Acide-base » (Terminale STI2D) : animations (voir kit.js).
 *   proton   un acide cède un proton à une base ; couples au choix
 *   ph       pH réglable : ions oxonium et hydroxyde, teinte du chou rouge
 *   dilue    dilutions successives d'une solution acide ou basique
 */
(function () {
  'use strict';
  var fr = D.fr, sci = D.sci, PH = ['#c8102e', '#d61f4b', '#dd4f80', '#e07fae', '#bd84c0', '#9470c2', '#7564bb', '#5254ab', '#2f5ea6', '#1f7d95', '#2b8f68', '#66a651', '#bfc03d', '#e3c52b', '#ecb21c'];
  function teinte(p) { var i = D.borne(Math.floor(p), 0, 13), h = function (c) { return [1, 3, 5].map(function (k) { return parseInt(c.substr(k, 2), 16); }); }; return D.rgb(h(PH[i]), h(PH[i + 1]), p - i); }

  var AC = [['CH_{3}COOH', 'CH_{3}COO^{−}', 'acide éthanoïque'], ['H_{3}O^{+}', 'H_{2}O', 'ion oxonium'], ['H_{2}O', 'HO^{−}', 'eau']], BA = [['NH_{3}', 'NH_{4}^{+}', 'ammoniac'], ['H_{2}O', 'H_{3}O^{+}', 'eau'], ['HO^{−}', 'H_{2}O', 'ion hydroxyde']];
  Sim('proton', {
    vue: [900, 330], l: 960, alt: 'Un proton passe de l\'acide à la base',
    reglages: { a: ['CH<sub>3</sub>COOH', 'H<sub>3</sub>O<sup>+</sup>', 'H<sub>2</sub>O'], b: ['+ NH<sub>3</sub>', '+ H<sub>2</sub>O', '+ HO<sup>−</sup>'], go: 'Réagir' },
    debut: function (s) { s.p = 0; s.v = 0; },
    change: function (s) { s.p = 0; s.v = 0; s.nomme('go', 'Réagir'); },
    clic: function (s) { s.v = s.p > .5 ? -1 : 1; s.nomme('go', s.v > 0 ? 'Recommencer' : 'Réagir'); },
    pas: function (s, dt) { if (!s.v) { return false; } s.p = D.borne(s.p + s.v * dt * .8, 0, 1); if (s.p === 0 || s.p === 1) { s.v = 0; } },
    dessin: function (s) {
      var a = AC[s.a], b = BA[s.b], p = s.p, e = p * p * (3 - 2 * p), x = 250 + 400 * e - (1 - e) * 0, y = 150 - 110 * Math.sin(Math.PI * e) - 30, f = p >= 1;
      var B = function (X, t, n, c, r) { return D.c(X, 150, 92, 'var(--acc2)', c, 4) + D.t(X, 162, t, { z: 32, w: 700, c: c }) + D.t(X, 278, n, { z: 22 }) + D.t(X, 308, r, { z: 20, c: c }); };
      return B(190, p > .5 ? a[1] : a[0], p > .5 ? '' : a[2], p > .5 ? D.B : D.R, p > .5 ? 'base conjuguée' : 'acide') + B(710, p > .5 ? b[1] : b[0], p > .5 ? '' : b[2], p > .5 ? D.R : D.B, p > .5 ? 'acide conjugué' : 'base') +
        D.p('M262 92C330 10 570 10 638 92', 'none', D.G, 2, ' stroke-dasharray="6 8"') + D.c(D.mel(262, 638, e), 92 - 246 * e * (1 - e), 25, D.A, D.P, 3) + D.t(D.mel(262, 638, e), 100 - 246 * e * (1 - e), 'H^{+}', { z: 23, w: 700, c: D.P });
    },
    bilan: function (s) { var h = function (t) { return t.replace(/_\{(.*?)\}/g, '<sub>$1</sub>').replace(/\^\{(.*?)\}/g, '<sup>$1</sup>'); }, a = AC[s.a], b = BA[s.b]; return '<b>' + h(a[0]) + ' + ' + h(b[0]) + ' ⟶ ' + (s.p >= 1 ? h(a[1]) + ' + ' + h(b[1]) : '?') + '</b>'; }
  });

  Sim('ph', {
    vue: [900, 330], l: 960, alt: 'pH et concentrations',
    reglages: { p: ['pH', 0, 14, 0.5, 3, '', 1] },
    dessin: function (s) {
      var p = s.p, i, g = '', X = function (e) { return 330 + (14 + e) * 38; };
      for (i = -14; i <= 0; i += 1) { g += D.l(X(i), 70, X(i), 262, 'var(--quad2)', 1.4) + (i % 2 ? '' : D.t(X(i), 290, '10^{' + String(i).replace('-', '−') + '}', { z: 17, c: D.MU })); }
      return D.becher(50, 290, 190, 230, 0) + D.r(53, 118, 184, 169, teinte(p), 0) + D.becher(50, 290, 190, 230, 0) + D.t(145, 215, 'pH ' + fr(p, 1), { z: 38, w: 700, c: '#fff' }) + g +
        D.r(X(-14), 88, X(-p) - X(-14), 62, D.R, 0) + D.t(X(-14) + 8, 80, '[H_{3}O^{+}]', { z: 22, a: 'start', c: D.R }) + D.r(X(-14), 186, X(p - 14) - X(-14), 62, D.B, 0) + D.t(X(-14) + 8, 178, '[HO^{−}]', { z: 22, a: 'start', c: D.B }) + D.t(X(0) + 6, 322, 'mol·L^{−1}', { z: 18, c: D.MU, a: 'end' }) + D.l(X(-7), 62, X(-7), 268, D.V, 3, '8 6');
    },
    bilan: function (s) { var p = s.p, k = function (e) { return sci(Math.pow(10, e), 1); }; return '[H<sub>3</sub>O<sup>+</sup>] = ' + k(-p) + ' mol·L<sup>−1</sup> &nbsp; [HO<sup>−</sup>] = ' + k(p - 14) + ' mol·L<sup>−1</sup> &nbsp; <b>' + (p < 7 ? 'acide' : p > 7 ? 'basique' : 'neutre') + '</b>'; }
  });

  /* pH d'un acide ou d'une base forte de concentration c, eau comprise */
  function phDe(c, base) { var h = (c + Math.sqrt(c * c + 4e-14)) / 2, p = -Math.log10(h); return base ? 14 - p : p; }
  Sim('dilue', {
    vue: [960, 300], l: 1000, alt: 'Dilutions par dix successives',
    reglages: { b: ['solution acide', 'solution basique'], go: 'Diluer 10 fois', raz: 'Recommencer' },
    debut: function (s) { s.n = 1; }, change: function (s) { s.n = 1; }, clic: function (s, b) { s.n = b === 'go' ? Math.min(9, s.n + 1) : 1; },
    dessin: function (s) {
      var g = '', i; for (i = 0; i < 9; i++) { var x = 14 + i * 106, p = phDe(Math.pow(10, -1 - i), s.b); g += i < s.n ? D.r(x + 3, 92, 76, 145, teinte(p), 0) + D.becher(x, 240, 82, 180, 0) + D.t(x + 41, 178, fr(p, 1), { z: 28, w: 700, c: '#fff' }) : D.op(.25, D.becher(x, 240, 82, 180, 0)); g += D.t(x + 41, 276, i ? '÷ 10^{' + i + '}' : 'départ', { z: 20, c: D.MU }); }
      return g + D.t(14, 34, 'pH', { z: 24, a: 'start', w: 700 });
    },
    bilan: function (s) { return s.n < 7 ? 'À chaque dilution par 10, le pH ' + (s.b ? 'baisse' : 'augmente') + ' de <b>1</b>' : 'Le pH tend vers <b>7</b> : il ne reste bientôt que de l\'eau'; }
  });
})();
