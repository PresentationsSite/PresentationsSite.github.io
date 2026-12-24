/*
 * Présentation « Combustions » (Terminale STI2D) : animations (voir kit.js).
 *   ajuster  équation de combustion complète à équilibrer : on compte les atomes de part et d'autre
 *   bilan    masse de combustible brûlée : dioxygène consommé, CO2 et eau produits, énergie
 */
(function () {
  'use strict';
  var fr = D.fr, F = [['méthane', 'CH_{4}', 1, 4, 0, 50], ['octane', 'C_{8}H_{18}', 8, 18, 0, 44.4], ['pent-1-ène', 'C_{5}H_{10}', 5, 10, 0, 45], ['éthanol', 'C_{2}H_{6}O', 2, 6, 1, 26.8]];
  function h(t) { return t.replace(/_\{(.*?)\}/g, '<sub>$1</sub>'); }
  function co(k) { return k === 1 ? '' : k + ' '; }
  Sim('ajuster', {
    vue: [900, 330], l: 960, alt: 'Compter les atomes avant et après',
    reglages: { f: F.map(function (q) { return q[0]; }), a: ['Combustible', 1, 4, 1, 1, ''], o: ['O<sub>2</sub>', 1, 26, 1, 1, ''], c: ['CO<sub>2</sub>', 1, 18, 1, 1, ''], e: ['H<sub>2</sub>O', 1, 20, 1, 1, ''] },
    change: function (s, k) { if (k === 'f') { ['a', 'o', 'c', 'e'].forEach(function (x) { s.regle(x, 1); }); } },
    dessin: function (s) {
      var f = F[s.f], A = [f[2] * s.a, f[3] * s.a, f[4] * s.a + 2 * s.o], B = [s.c, 2 * s.e, 2 * s.c + s.e], n = ['C', 'H', 'O'], z = Math.min(8, 330 / Math.max.apply(null, A.concat(B, 10)));
      return D.t(450, 46, co(s.a) + f[1] + '  +  ' + co(s.o) + 'O_{2}   ⟶   ' + co(s.c) + 'CO_{2}  +  ' + co(s.e) + 'H_{2}O', { z: 38, w: 700 }) + n.map(function (q, i) {
        var y = 90 + i * 78, ok = A[i] === B[i], c = D.CPK[q]; return D.c(450, y + 26, 28, c[0], '#12263a', 2.5) + D.t(450, y + 35, q, { z: 26, w: 700, c: c[1] }) + D.r(410 - A[i] * z, y, A[i] * z, 52, ok ? D.V : D.G, D.E, 2) + D.r(490, y, B[i] * z, 52, ok ? D.V : D.G, D.E, 2) + D.t(400 - A[i] * z, y + 35, A[i], { z: 26, w: 700, a: 'end' }) + D.t(500 + B[i] * z, y + 35, B[i], { z: 26, w: 700, a: 'start' });
      }).join('');
    },
    bilan: function (s) { var f = F[s.f], c = f[2] * s.a === s.c, H = f[3] * s.a === 2 * s.e, o = f[4] * s.a + 2 * s.o === 2 * s.c + s.e; return c && H && o ? '<b>Équation équilibrée</b>' : !c ? 'Commencer par le carbone' : !H ? 'Puis l\'hydrogène' : 'Et finir par l\'oxygène'; }
  });

  Sim('bilan', {
    vue: [960, 330], l: 1000, alt: 'Masses consommées et produites',
    reglages: { f: F.map(function (q) { return q[0]; }), m: ['Masse brûlée', 0.1, 5, 0.1, 1, 'kg', 1] },
    dessin: function (s) {
      var f = F[s.f], M = 12 * f[2] + f[3] + 16 * f[4], n = s.m * 1000 / M, x = f[2] + f[3] / 4 - f[4] / 2, V = [[f[0], s.m, D.O], ['O_{2}', n * x * 32 / 1000, D.C], ['CO_{2}', n * f[2] * 44 / 1000, D.G], ['H_{2}O', n * f[3] / 2 * 18 / 1000, D.B]], X = [60, 240, 530, 710];
      return V.map(function (v, i) { var H = v[1] * 11; return D.r(X[i], 262 - H, 130, H, v[2], D.E, 2.5) + D.t(X[i] + 65, 250 - H, fr(v[1], 1) + ' kg', { z: 26, w: 700 }) + D.t(X[i] + 65, 298, v[0], { z: 26 }); }).join('') + D.l(40, 262, 860, 262, D.E, 3) + D.f(400, 170, 500, 170, D.A, 6) + D.t(215, 230, '+', { z: 40 }) + D.t(685, 230, '+', { z: 40 });
    },
    bilan: function (s) { var f = F[s.f]; return 'Énergie dégagée : <i>Q</i> = <i>m</i> × <i>PCI</i> = ' + fr(s.m, 1) + ' × ' + fr(f[5], f[5] % 1 ? 1 : 0) + ' = <b>' + fr(s.m * f[5]) + ' MJ</b>'; }
  });
})();
