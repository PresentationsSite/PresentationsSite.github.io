/* Conditions initiales d'un lancer (shortcode conditions-initiales).
   T : 0→1 le repère, puis le point de départ à la hauteur h ; 1→2 la vitesse initiale se relève jusqu'à l'angle α ; 2→3 ses deux composantes ; 3→4 α varie, puis revient. */
(function () {
  'use strict';
  var ecrit = grapheAnime.ecrire, pointe = grapheAnime.pointe;
  var W = '#fff', B = '#56C1FF', J = '#FFC20E', A = '#F59AC4', C = '#FF9436', D = '#7FE36A', O = [210, 420], M = [210, 212], R = 205, AL = 32 * Math.PI / 180;
  var doux = function (x) { return x * x * (3 - 2 * x); }, part = function (p, a, b) { return Math.max(0, Math.min(1, (p - a) / (b - a))); }, ps = function (p, a, b) { return doux(part(p, a, b)); };
  var V0 = ['v', 0.46, 1, 1, 0, 0, 0.62], v0 = ['v', 0.46, 1], Z0 = ['0', 0.36, 0, 0, 0.66, 0.2], al = ['α', 0.52, 1, 0, 0, 0, 0, A], esp = ['', 0.16];
  var I = ['ı', 0.28, 1, 1, 0, 0, 0.66, B], K = ['k', 0.44, 1, 1, 0, 0, 0.84, B];
  function dessiner(el, n) {
    var trait = function (e, c, l, m, d) { return '<path data-e="' + e + '" fill="none" stroke="' + c + '" stroke-width="' + l + '"' + (m ? ' marker-end="url(#ci' + m + n + ')"' : '') + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }, nom = function (e, h, x, y) { return '<g data-e="' + e + '"' + (x === undefined ? '' : ' transform="translate(' + x + ' ' + y + ')"') + '>' + h + '</g>'; };
    el.innerHTML = '<svg viewBox="0 0 800 505" role="img" aria-label="Dans le repère (O ; i, k), le point M part de la hauteur h avec une vitesse initiale inclinée d\'un angle α, de composantes v₀ cos α et v₀ sin α"><defs>' + pointe('cia' + n, W, 6) + pointe('cib' + n, B) + pointe('cij' + n, J) + pointe('cic' + n, C) + pointe('cid' + n, D) + '</defs>' +
      trait('ax', W, 2, 'a') + trait('az', W, 2, 'a') + nom('nx', ecrit([['x', 0.44, 1]], 32, W), 752, 452) + nom('nz', ecrit([['z', 0.4, 1]], 32, W), 184, 24) + nom('no', ecrit([['O', 0.72]], 32, B), 190, 450) +
      trait('i', B, 5, 'b') + trait('k', B, 5, 'b') + nom('ni', ecrit([I], 36, B), 255, 456) + nom('nk', ecrit([K], 36, B), 184, 388) +
      '<path data-e="sect" fill="' + A + '" fill-opacity=".38" stroke="' + A + '" stroke-width="2"/>' + trait('hor', W, 1.8, '', '4 5') + trait('rap', W, 1.8, '', '4 5') + trait('vx', C, 5, 'c') + trait('vz', D, 5, 'd') + trait('v', J, 6.5, 'j') +
      '<circle data-e="onde" cx="' + M[0] + '" cy="' + M[1] + '" fill="none" stroke="' + W + '" stroke-width="2.5"/><circle data-e="m" cx="' + M[0] + '" cy="' + M[1] + '" fill="' + W + '"/>' +
      nom('nh', ecrit([['h', 0.5, 1]], 36, W), 182, M[1] + 11) + nom('nm', ecrit([['M', 0.89], Z0], 32, W, 'd'), 160, M[1] + 10) + nom('na', ecrit([['α', 0.52, 1]], 34, A)) + nom('nv', ecrit([V0, Z0], 40, J)) +
      nom('nvx', ecrit([v0, Z0, esp, ['cos', 1.33], esp, al, esp, I], 34, C)) + nom('nvz', ecrit([v0, Z0, esp, ['sin', 1.17], esp, al, esp, K], 34, D, 'g')) + '</svg>';
    var E = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-e]'), function (x) { E[x.dataset.e] = x; });
    var at = function (e, o) { for (var q in o) { E[e].setAttribute(q, o[q]); } }, op = function (e, v) { at(e, { opacity: v }); }, pos = function (e, x, y) { at(e, { transform: 'translate(' + x + ' ' + y + ')' }); };
    var seg = function (e, x, y, X, Y, u) { at(e, { d: 'M' + x + ' ' + y + 'L' + (x + (X - x) * u) + ' ' + (y + (Y - y) * u) }); op(e, u > 0.04 ? 1 : 0); };
    return function (T) {
      var a = Math.min(1, T), b = Math.max(0, Math.min(1, T - 1)), c = Math.max(0, Math.min(1, T - 2)), d = Math.max(0, T - 3), u, x, y, f;
      seg('ax', 60, O[1], 768, O[1], ps(a, 0, 0.3)); seg('az', O[0], 495, O[0], 12, ps(a, 0, 0.3)); u = ps(a, 0.25, 0.35); op('nx', u); op('nz', u); op('no', u);
      seg('i', O[0], O[1], O[0] + 92, O[1], ps(a, 0.35, 0.5)); seg('k', O[0], O[1], O[0], O[1] - 92, ps(a, 0.42, 0.57)); op('ni', ps(a, 0.45, 0.55)); op('nk', ps(a, 0.52, 0.62));
      /* le point monte de O jusqu'à la hauteur h */
      u = ps(a, 0.62, 0.86); at('m', { cy: O[1] + (M[1] - O[1]) * u, r: 7.5 * ps(a, 0.6, 0.64) }); op('nh', ps(a, 0.86, 0.96)); op('nm', ps(a, 0.86, 0.96)); u = part(a, 0.86, 1); at('onde', { r: 8 + 30 * u }); op('onde', u > 0 && u < 1 ? 1 - u : 0);
      /* inclinaison : de 0 à α, puis balayage au dernier clic (jusqu'à 78°, puis 8°, puis retour) */
      f = AL * ps(b, 0.42, 0.85); if (d > 0) { f = (d < 0.36 ? 32 + 46 * ps(d, 0, 0.36) : d < 0.78 ? 78 - 70 * ps(d, 0.36, 0.78) : 8 + 24 * ps(d, 0.78, 1)) * Math.PI / 180; }
      x = M[0] + R * Math.cos(f); y = M[1] - R * Math.sin(f); seg('v', M[0], M[1], x, y, ps(b, 0, 0.3)); op('nv', ps(b, 0.15, 0.35)); pos('nv', M[0] + (x - M[0]) * 0.56 - Math.sin(f) * (18 + 34 * Math.sin(f)), M[1] + (y - M[1]) * 0.56 - Math.cos(f) * 20);
      u = f > 0.03 ? 1 : 0; seg('hor', M[0], M[1], M[0] + R + 26, M[1], ps(b, 0.34, 0.44)); at('sect', { d: 'M' + M[0] + ' ' + M[1] + 'h100A100 100 0 0 0 ' + (M[0] + 100 * Math.cos(f)) + ' ' + (M[1] - 100 * Math.sin(f)) + 'Z' }); op('sect', u);
      op('na', ps(b, 0.72, 0.9) * part(f, 0.2, 0.36) * (1 - part(f, 1.05, 1.2))); pos('na', M[0] + 68 * Math.cos(f / 2), M[1] - 68 * Math.sin(f / 2) + 9);
      /* projections : le pointillé tombe de la pointe de v0, puis les composantes se tracent */
      seg('rap', x, y, x, M[1], ps(c, 0, 0.2)); u = ps(c, 0.2, 0.42); seg('vx', M[0], M[1], x, M[1], u); op('nvx', ps(c, 0.36, 0.5)); pos('nvx', Math.max(M[0] + 78, (M[0] + x) / 2 + 6), M[1] + 40);
      u = ps(c, 0.58, 0.8); seg('vz', x, M[1], x, y, u); op('nvz', ps(c, 0.74, 0.88)); pos('nvz', x + 16, (M[1] + y) / 2 + 12);
    };
  }
  /* Repère d'espace (shortcode repere-espace). T : 0→1 les axes x et z, puis y qui s'enfonce dans la feuille, puis i, j, k ; 1→2 le champ g et le point M */
  function repere(el, n) {
    var Q = [215, 300], Y1 = [452, 172], Y0 = [96, 364], uy = Math.hypot(Y1[0] - Q[0], Y1[1] - Q[1]), J1 = [Q[0] + (Y1[0] - Q[0]) / uy * 86, Q[1] + (Y1[1] - Q[1]) / uy * 86], Mo = [348, 62], G = '#7FE36A';
    var trait = function (e, c, l, m, d) { return '<path data-e="' + e + '" fill="none" stroke="' + c + '" stroke-width="' + l + '"' + (m ? ' marker-end="url(#re' + m + n + ')"' : '') + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }, nom = function (e, h, x, y) { return '<g data-e="' + e + '" transform="translate(' + x + ' ' + y + ')">' + h + '</g>'; };
    el.innerHTML = '<svg viewBox="0 0 640 405" role="img" aria-label="Repère d\'espace d\'origine O et de vecteurs unitaires i, j et k, avec le champ de pesanteur g vertical, vers le bas"><defs>' + pointe('rea' + n, W, 6) + pointe('reb' + n, B) + pointe('reg' + n, G) + '</defs>' +
      trait('ym', W, 2) + trait('ax', W, 2, 'a') + trait('az', W, 2, 'a') + trait('ay', W, 2, 'a', '3 5') + nom('nx', ecrit([['x', 0.44, 1]], 30, W), 612, 330) + nom('ny', ecrit([['y', 0.44, 1]], 30, W), 470, 200) + nom('nz', ecrit([['z', 0.4, 1]], 30, W), 190, 26) + nom('no', ecrit([['O', 0.72]], 30, W), 194, 334) +
      trait('i', B, 5, 'b') + trait('j', B, 5, 'b') + trait('k', B, 5, 'b') + nom('ni', ecrit([I], 34, B), 270, 338) + nom('nj', ecrit([['j', 0.28, 1, 1, 0, 0, 0.9, B]], 34, B), 246, 244) + nom('nk', ecrit([K], 34, B), 190, 256) +
      trait('g', G, 6, 'g') + nom('ng', ecrit([['g', 0.5, 1, 1, 0, 0, 0.66]], 38, G), Mo[0] + 34, Mo[1] + 66) + '<circle data-e="onde" cx="' + Mo[0] + '" cy="' + Mo[1] + '" fill="none" stroke="#fff" stroke-width="2.5"/><circle data-e="m" cx="' + Mo[0] + '" cy="' + Mo[1] + '" fill="#fff"/>' + nom('nm', ecrit([['M', 0.89]], 32, W), Mo[0] - 28, Mo[1] + 2) + '</svg>';
    var E = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-e]'), function (x) { E[x.dataset.e] = x; });
    var at = function (e, o) { for (var q in o) { E[e].setAttribute(q, o[q]); } }, op = function (e, v) { at(e, { opacity: v }); }, seg = function (e, x, y, X, Y, u) { at(e, { d: 'M' + x + ' ' + y + 'L' + (x + (X - x) * u) + ' ' + (y + (Y - y) * u) }); op(e, u > 0.04 ? 1 : 0); };
    return function (T) {
      var a = Math.min(1, T), b = Math.max(0, T - 1), u; seg('ax', 40, Q[1], 622, Q[1], ps(a, 0, 0.26)); seg('az', Q[0], 395, Q[0], 12, ps(a, 0.08, 0.34)); seg('ym', Y0[0], Y0[1], Q[0], Q[1], ps(a, 0.3, 0.42)); seg('ay', Q[0], Q[1], Y1[0], Y1[1], ps(a, 0.42, 0.6));
      op('nx', ps(a, 0.2, 0.3)); op('nz', ps(a, 0.28, 0.38)); op('ny', ps(a, 0.55, 0.65)); op('no', ps(a, 0.3, 0.4)); seg('i', Q[0], Q[1], Q[0] + 92, Q[1], ps(a, 0.62, 0.74)); op('ni', ps(a, 0.68, 0.78)); seg('j', Q[0], Q[1], J1[0], J1[1], ps(a, 0.74, 0.86)); op('nj', ps(a, 0.8, 0.9)); seg('k', Q[0], Q[1], Q[0], Q[1] - 92, ps(a, 0.86, 0.96)); op('nk', ps(a, 0.92, 1));
      u = ps(b, 0, 0.18); at('m', { r: 8 * u }); op('nm', u); u = part(b, 0.1, 0.45); at('onde', { r: 8 + 30 * u }); op('onde', u > 0 && u < 1 ? 1 - u : 0); seg('g', Mo[0], Mo[1] + 14, Mo[0], Mo[1] + 104, ps(b, 0.4, 0.85)); op('ng', ps(b, 0.7, 0.95));
    };
  }
  grapheAnime('.cig', dessiner, [3600, 2800, 3600, 6500]); grapheAnime('.rhg', repere, [4200, 2200]);
})();
