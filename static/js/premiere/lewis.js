/*
 * Présentation « De la structure à la polarité » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "lewis" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   schema    construire un schéma de Lewis : liaisons, doublets non liants, décompte des électrons, charges formelles
 *   nuages    doublets qui se repoussent autour d'un atome (simulation à trois dimensions)
 *   formes    les cinq géométries, en trois dimensions (canevas placés dans la page)
 *   corde     nuage d'électrons d'une liaison selon les électronégativités, coloré du rouge (+) au bleu (−)
 *   plier     molécule à trois atomes que l'on plie, et son comportement dans un champ électrique alternatif
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/lewis.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Lewis : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  /* électrons de valence, électronégativité (échelle de Pauling), nom avec article */
  var AT = { H: [1, 2.20, 'l\u2019hydrogène'], B: [3, 2.04, 'le bore'], C: [4, 2.55, 'le carbone'], N: [5, 3.04, 'l\u2019azote'], O: [6, 3.44, 'l\u2019oxygène'], F: [7, 3.98, 'le fluor'], Na: [1, 0.93, 'le sodium'], Cl: [7, 3.16, 'le chlore'] };
  var Le = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function bouton(c, d, t) { return '<button type="button" class="' + c + '" ' + d + '>' + t + '</button>'; }
  function f1(x) { return x.toFixed(1); }
  function txt(T, x, y, s, z, c, a, o) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + z + '" fill="' + (c || T.txt) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + T.gras + '"' + (o || '') + '>' + s + '</text>'; }
  function trait(x1, y1, x2, y2, c, w, o) { return '<path d="M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (o || '') + '/>'; }
  function fleche(x1, y1, x2, y2, c, w) { var d = Math.hypot(x2 - x1, y2 - y1), u, v, L = 4 + w * 2.6; if (d < L) { return ''; } u = (x2 - x1) / d; v = (y2 - y1) / d; return trait(x1, y1, x2 - u * L * .8, y2 - v * L * .8, c, w) + '<path d="M' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 - u * L - v * L * .5) + ' ' + f1(y2 - v * L + u * L * .5) + 'L' + f1(x2 - u * L + v * L * .5) + ' ' + f1(y2 - v * L - u * L * .5) + 'Z" fill="' + c + '"/>'; }
  function signe(T, x, y, r, p, n) { var c = p ? T.plus : T.moins; return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + T.fond + '" stroke="' + c + '" stroke-width="' + T.ep + '"/>' + trait(x - r * .5, y, x + r * .5, y, c, T.ep) + (p ? trait(x, y - r * .5, x, y + r * .5, c, T.ep) : '') + (n > 1 ? txt(T, x - r - 7, y + 5, n, 15, c) : ''); }
  function boule(T, x, y, r, e, k) { var a = T.at[e]; return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + a[0] + '" stroke="' + a[1] + '" stroke-width="' + T.ep + '"/>' + (k === 0 ? '' : txt(T, x, y + r * .34, (e), f1(r * .95), a[2])); }

  /* ------------------------------------------------------------------ construire un schéma de Lewis
     entité : formule, charge, atomes [symbole, x, y], liaisons [i, j], ordres de la solution, lacune éventuelle */
  var MOL = [
    ['H2O', 0, [['H', -1, 0], ['O', 0, 0], ['H', 1, 0]], [[0, 1], [1, 2]], [1, 1]],
    ['HCl', 0, [['H', -.5, 0], ['Cl', .5, 0]], [[0, 1]], [1]],
    ['NH3', 0, [['H', -1, 0], ['N', 0, 0], ['H', 1, 0], ['H', 0, 1]], [[0, 1], [1, 2], [1, 3]], [1, 1, 1]],
    ['CH4', 0, [['H', -1, 0], ['C', 0, 0], ['H', 1, 0], ['H', 0, 1], ['H', 0, -1]], [[0, 1], [1, 2], [1, 3], [1, 4]], [1, 1, 1, 1]],
    ['O2', 0, [['O', -.5, 0], ['O', .5, 0]], [[0, 1]], [2]],
    ['N2', 0, [['N', -.5, 0], ['N', .5, 0]], [[0, 1]], [3]],
    ['CO2', 0, [['O', -1, 0], ['C', 0, 0], ['O', 1, 0]], [[0, 1], [1, 2]], [2, 2]],
    ['CH2O', 0, [['H', -1, .5], ['C', 0, .5], ['H', 1, .5], ['O', 0, -.5]], [[0, 1], [1, 2], [1, 3]], [1, 1, 2]],
    ['HO^-', -1, [['H', -.5, 0], ['O', .5, 0]], [[0, 1]], [1]],
    ['H3O^+', 1, [['H', -1, 0], ['O', 0, 0], ['H', 1, 0], ['H', 0, 1]], [[0, 1], [1, 2], [1, 3]], [1, 1, 1]],
    ['NH4^+', 1, [['H', -1, 0], ['N', 0, 0], ['H', 1, 0], ['H', 0, 1], ['H', 0, -1]], [[0, 1], [1, 2], [1, 3], [1, 4]], [1, 1, 1, 1]],
    ['BH3', 0, [['H', -1, 0], ['B', 0, 0], ['H', 1, 0], ['H', 0, 1]], [[0, 1], [1, 2], [1, 3]], [1, 1, 1], 1]];
  var DIR = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  Le.schema = function (el, T, debut) {
    var m = debut || 0, M, ord, lib, W, PL, pose = false;
    el.innerHTML = '<div class="' + T.seg + ' le-mol">' + MOL.map(function (x, i) { return bouton('', 'data-m="' + i + '"', fh(x[0])); }).join('') + '</div><p class="le-cpt"></p><svg class="le-svg" role="group" aria-label="Schéma de Lewis à compléter : cliquer sur une liaison pour la doubler, autour d’un atome pour placer un doublet non liant"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.bt, 'data-raz', 'Recommencer') + bouton(T.bt, 'data-sol', 'Solution') + '</div>';
    var svg = $(el, 'svg'), cpt = $(el, '.le-cpt'), msg = $(el, '.le-m');
    function libres(i) { return DIR.map(function (d, k) { return k; }).filter(function (k) { return !M[3].some(function (l) { if (l.indexOf(i) < 0) { return false; } var j = l[0] === i ? l[1] : l[0]; return Math.abs(M[2][j][1] - M[2][i][1] - DIR[k][0]) < .1 && Math.abs(M[2][j][2] - M[2][i][2] - DIR[k][1]) < .1; }); }); }
    function liants(i) { return M[3].reduce(function (s, l, k) { return s + (l.indexOf(i) >= 0 ? ord[k] : 0); }, 0); }
    function nonl(i) { return [0, 1, 2, 3].filter(function (k) { return lib[i + ':' + k]; }).length; }
    function total() { return M[2].reduce(function (s, a) { return s + AT[a[0]][0]; }, 0) - M[1]; }
    function bilan() {
      var D = total() / 2, P = ord.reduce(function (a, b) { return a + b; }, 0) + Object.keys(lib).filter(function (k) { return lib[k]; }).length, r = { D: D, R: D - P, trop: null, manque: [], q: [] };
      M[2].forEach(function (a, i) { var e = 2 * liants(i) + 2 * nonl(i), b = a[0] === 'H' ? 2 : 8; if (e > b) { r.trop = r.trop || [a[0], e, b]; } if (e < b) { r.manque.push(i); } r.q.push(AT[a[0]][0] - liants(i) - 2 * nonl(i)); });
      r.lac = M[5] !== undefined && r.manque.length === 1 && r.manque[0] === M[5]; r.pur = r.q.reduce(function (s, q) { return s + Math.abs(q); }, 0) === Math.abs(M[1]);
      r.ok = !r.R && !r.trop && (!r.manque.length || r.lac) && r.pur; return r;
    }
    function dessin() {
      var B = bilan(), u = 82, xs = M[2].map(function (a) { return a[1]; }), ys = M[2].map(function (a) { return a[2]; }), y0 = Math.min.apply(null, ys), h = Math.max.apply(null, ys) - y0, H = Math.max(180, h * u + 128), cx = W / 2, cy = H / 2 - (y0 + h / 2) * u, b = '', h2 = '';
      function X(i) { return cx + M[2][i][1] * u; } function Y(i) { return cy + M[2][i][2] * u; }
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      M[3].forEach(function (l, k) {
        var x1 = X(l[0]), y1 = Y(l[0]), x2 = X(l[1]), y2 = Y(l[1]), ux = (x2 - x1) / u, uy = (y2 - y1) / u, n = ord[k], i, e;
        for (i = 0; i < n; i++) { e = (i - (n - 1) / 2) * 9; b += trait(x1 + ux * 23 - uy * e, y1 + uy * 23 + ux * e, x2 - ux * 23 - uy * e, y2 - uy * 23 + ux * e, T.L, T.epd); }
        h2 += '<rect class="le-clic" tabindex="0" role="button" aria-label="Liaison ' + (M[2][l[0]][0]) + (M[2][l[1]][0]) + ', ordre ' + n + '" data-l="' + k + '" x="' + f1((x1 + x2) / 2 - (ux ? 21 : 19)) + '" y="' + f1((y1 + y2) / 2 - (ux ? 19 : 21)) + '" width="' + (ux ? 42 : 38) + '" height="' + (ux ? 38 : 42) + '" rx="8"/>';
      });
      M[2].forEach(function (a, i) {
        var x = X(i), y = Y(i), e = 2 * liants(i) + 2 * nonl(i), bes = a[0] === 'H' ? 2 : 8, c = e === bes ? T.ok : e > bes ? T.V : 'none', lac = false;
        b += '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="19" fill="' + c + '" fill-opacity=".2"/>' + txt(T, x, y + 9, (a[0]), 27);
        if (a[0] === 'H') { return; }
        libres(i).forEach(function (k) {
          var d = DIR[k], mx = x + d[0] * 27, my = y + d[1] * 27, on = lib[i + ':' + k], lx = Math.abs(d[1]) * 12, ly = Math.abs(d[0]) * 12;
          if (B.ok && B.lac && i === M[5] && !on && !lac) { lac = true; b += '<rect x="' + f1(mx - (lx || 4.5)) + '" y="' + f1(my - (ly || 4.5)) + '" width="' + 2 * (lx || 4.5) + '" height="' + 2 * (ly || 4.5) + '" fill="none" stroke="' + T.V + '" stroke-width="' + T.ep * 1.5 + '"/>'; }
          else if (on) { b += trait(mx - lx, my - ly, mx + lx, my + ly, T.N, T.epd); }
          else if (!B.ok) { b += trait(mx - lx, my - ly, mx + lx, my + ly, T.fantome, T.epd * .7, ' stroke-dasharray="1 6"'); }
          h2 += '<rect class="le-clic" tabindex="0" role="button" aria-label="' + (on ? 'Retirer un' : 'Placer un') + ' doublet non liant près de ' + (a[0]) + '" data-s="' + i + ':' + k + '" x="' + f1(mx + d[0] * 5 - 18) + '" y="' + f1(my + d[1] * 5 - 18) + '" width="36" height="36" rx="8"/>';
        });
        if (B.R === 0 && !B.trop && (!B.manque.length || B.lac) && B.q[i]) { b += signe(T, x + 30, y - 30, 9, B.q[i] > 0, Math.abs(B.q[i])); }
      });
      svg.innerHTML = b + h2;
      var par = {}; M[2].forEach(function (a) { par[a[0]] = (par[a[0]] || 0) + 1; });
      cpt.innerHTML = '<span class="nb">' + Object.keys(par).map(function (s) { return (par[s] > 1 ? par[s] + '&nbsp;×&nbsp;' : '') + AT[s][0]; }).join(' + ') + (M[1] ? (M[1] > 0 ? ' \u2212 ' : ' + ') + '1' : '') + ' = ' + total() + '&nbsp;électrons,</span> <span class="nb">soit <b>' + B.D + '&nbsp;doublets</b></span>';
      var s, z = B.manque.map(function (i) { return (M[2][i][0]); });
      if (B.ok) {
        s = '<b class="ok">C\u2019est le schéma de Lewis de ' + fh(M[0]) + '.</b> ' + (B.lac ? 'Il n\u2019y a plus de doublet à placer&nbsp;: il manque deux électrons au bore, qui porte une <b>lacune</b>.' : M[1] ? 'La charge de l\u2019ion est portée par ' + AT[M[2][B.q.findIndex(function (q) { return q; })][0]][2] + '.' : 'Les ' + B.D + (B.D > 1 ? ' doublets suffisent' : '') + ' à entourer chaque atome.');
      } else if (B.trop) { s = 'Trop d\u2019électrons autour de ' + (B.trop[0]) + '&nbsp;: ' + B.trop[1] + ' au lieu de ' + B.trop[2] + '.'; }
      else if (B.R > 0) { s = 'Encore <b>' + B.R + '&nbsp;doublet' + (B.R > 1 ? 's' : '') + '</b> à placer.' + (pose ? '' : ' Cliquez autour d\u2019un atome, ou sur une liaison.'); }
      else if (B.R < 0) { s = (-B.R) + '&nbsp;doublet' + (B.R < -1 ? 's' : '') + ' de trop&nbsp;: ces électrons n\u2019existent pas. Retirez un doublet non liant.'; }
      else if (B.manque.length) { s = 'Tout est placé, mais ' + z[0] + ' n\u2019a que ' + (2 * liants(B.manque[0]) + 2 * nonl(B.manque[0])) + '&nbsp;électrons autour de lui. Il faut <b>partager</b> davantage&nbsp;: retirez un doublet non liant voisin et renforcez une liaison.'; }
      else { s = 'Chaque atome est bien entouré, mais des charges apparaissent. Un autre partage les évite&nbsp;: cherchez-le.'; }
      msg.innerHTML = s;
      $$(el, '[data-m]').forEach(function (x) { x.classList.toggle('on', +x.dataset.m === m); x.setAttribute('aria-pressed', +x.dataset.m === m); });
    }
    function raz() { M = MOL[m]; ord = M[3].map(function () { return 1; }); lib = {}; W = T.W(el); dessin(); }
    function agir(c) {
      pose = true;
      if (c.dataset.l !== undefined) { ord[+c.dataset.l] = ord[+c.dataset.l] % 3 + 1; } else { lib[c.dataset.s] = !lib[c.dataset.s]; }
      var q = c.dataset.l !== undefined ? '[data-l="' + c.dataset.l + '"]' : '[data-s="' + c.dataset.s + '"]', f = document.activeElement === c; dessin(); if (f && !T.blur) { $(svg, q).focus({ preventScroll: true }); }
    }
    el.addEventListener('click', function (e) {
      var c = e.target.closest('.le-clic'), b = e.target.closest('button'); if (c) { agir(c); return; } if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.dataset.m) { m = +b.dataset.m; raz(); } if (b.hasAttribute('data-raz')) { raz(); }
      if (b.hasAttribute('data-sol')) { ord = M[4].slice(); lib = {}; M[2].forEach(function (a, i) { if (a[0] === 'H' || a[0] === 'B') { return; } libres(i).slice(0, 4 - liants(i)).forEach(function (k) { lib[i + ':' + k] = true; }); }); dessin(); }
    });
    svg.addEventListener('keydown', function (e) { var c = e.target.closest('.le-clic'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); agir(c); } });
    if (T.redim) { window.addEventListener('resize', function () { W = T.W(el); dessin(); }); }
    raz(); return { raz: raz };
  };

  /* ------------------------------------------------------------------ des doublets qui se repoussent (sphère, forces en 1/d²) */
  var GEO = [['CO2', 'C', [['O', 2], ['O', 2]], 0, 'linéaire'], ['CH2O', 'C', [['O', 2], ['H', 1], ['H', 1]], 0, 'triangulaire'], ['CH4', 'C', [['H', 1], ['H', 1], ['H', 1], ['H', 1]], 0, 'tétraédrique'], ['NH3', 'N', [['H', 1], ['H', 1], ['H', 1]], 1, 'pyramidale à base triangulaire'], ['H2O', 'O', [['H', 1], ['H', 1]], 2, 'coudée']];
  function produit(A, B) { return A.map(function (l) { return [0, 1, 2].map(function (j) { return l[0] * B[0][j] + l[1] * B[1][j] + l[2] * B[2][j]; }); }); }
  function rot(ax, ay) { var c = Math.cos(ax), s = Math.sin(ax), C = Math.cos(ay), S = Math.sin(ay); return produit([[1, 0, 0], [0, c, -s], [0, s, c]], [[C, 0, S], [0, 1, 0], [-S, 0, C]]); }
  function app(M, p) { return M.map(function (l) { return l[0] * p[0] + l[1] * p[1] + l[2] * p[2]; }); }
  /* une entité en trois dimensions, à peindre avec /js/mol3d.js. D : directions des doublets (les liants d'abord) ; e : échelle ; vus : 0 sans nuage, 1 nuages non liants, 2 tous */
  function entite(T, G, D, W, H, e, vus) {
    var S = [], L = [], N = [], nl = G[2].length;
    function pt(d, l) { var k = 1 + d[2] * .16 * l / 104; l *= e; return [W / 2 + d[0] * l * k, H / 2 + d[1] * l * k, d[2] * l]; }   /* légère perspective */
    function atome(p, r, s) { var a = T.at[s]; S.push({ p: p, r: r * e, c: a[0], bord: a[1], ep: T.ep, t: s, ct: a[2] }); }
    atome(pt([0, 0, 0], 0), 21, G[1]);
    D.forEach(function (d, i) {
      var k = 1 + d[2] * .16, li = i < nl, s = Math.hypot(d[0], d[1]) || 1, x = -d[1] / s, y = d[0] / s, n, j, q, a, b;
      if (vus > (li ? 1 : 0)) {
        a = pt(d, 12); b = pt(d, 98); q = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; n = Math.hypot(q[0], q[1], q[2]);
        N.push({ p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], u: [q[0] / n, q[1] / n, q[2] / n], a: n / 2, b: (li ? 25 : 30) * e * (1 + d[2] * .08), c: li ? T.L : T.N, o: T.nua3 });
        if (!li) { b = pt(d, 62); [-6, 6].forEach(function (t) { S.push({ p: [b[0] + x * t * e, b[1] + y * t * e, b[2]], r: 3.6 * e, c: T.txt }); }); }
      }
      if (!li) { return; }
      n = G[2][i][1]; b = pt(d, 104); atome(b, (G[2][i][0] === 'H' ? 14 : 19) * k, G[2][i][0]);
      for (j = 0; j < n; j++) { q = (j - (n - 1) / 2) * 11 * e; L.push({ a: [W / 2 + x * q, H / 2 + y * q, 0], b: [b[0] + x * q, b[1] + y * q, b[2]], r: (n > 1 ? 2.7 : 3.6) * e, c: T.tige }); }
    });
    return { l: W, h: H, spheres: S, tiges: L, nuages: N };
  }
  Le.nuages = function (el, T, debut) {
    var g = debut === undefined ? 2 : debut, P = [], R, vus = true, vit = 0, W = 330, H = 300, der = '', prise = null, auto = 0;
    el.innerHTML = '<div class="' + T.seg + '">' + GEO.map(function (x, i) { return bouton('', 'data-g="' + i + '"', fh(x[0])); }).join('') + '</div><canvas class="le-svg le-3d" role="img" aria-label="Doublets d’électrons qui se repoussent autour d’un atome ; faire glisser pour tourner"></canvas><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-choc', 'Bousculer') + bouton(T.bt, 'data-vus', 'Cacher les nuages') + '</div>';
    var cv = $(el, 'canvas'), msg = $(el, '.le-m');
    function unite(a) { var r = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / r, a[1] / r, a[2] / r]; }
    function choc() { var n = GEO[g][2].length + GEO[g][3], i, a = unite([Math.random() - .5, Math.random() - .5, Math.random() - .5]); P = []; for (i = 0; i < n; i++) { P.push(unite([a[0] + (Math.random() - .5) * .9, a[1] + (Math.random() - .5) * .9, a[2] + (Math.random() - .5) * .9])); } vit = 1; der = ''; }
    function relax(h) {
      var nl = GEO[g][2].length, F = P.map(function (a, i) { var s = [0, 0, 0]; P.forEach(function (b, j) { if (i === j) { return; } var d = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], r = Math.max(.35, Math.hypot(d[0], d[1], d[2])), q = (i < nl ? 1 : 1.24) * (j < nl ? 1 : 1.24) / (r * r * r); s[0] += q * d[0]; s[1] += q * d[1]; s[2] += q * d[2]; }); return s; });
      vit = 0; P = P.map(function (a, i) { var k = F[i][0] * a[0] + F[i][1] * a[1] + F[i][2] * a[2], t = [F[i][0] - k * a[0], F[i][1] - k * a[1], F[i][2] - k * a[2]]; vit = Math.max(vit, Math.hypot(t[0], t[1], t[2])); return unite([a[0] + h * t[0], a[1] + h * t[1], a[2] + h * t[2]]); });
    }
    function dessin() {
      var G = GEO[g], nl = G[2].length;
      Mol3D.peindre(cv, entite(T, G, P.map(function (p) { return app(R, p); }), W, H, 1, vus ? 2 : 0));
      var i1 = g === 1 ? 1 : 0, a = Math.acos(Math.max(-1, Math.min(1, P[i1][0] * P[i1 + 1][0] + P[i1][1] * P[i1 + 1][1] + P[i1][2] * P[i1 + 1][2]))) * 180 / Math.PI, cal = vit < .012, n = P.length, m = n + (n > nl ? '&nbsp;doublets, dont ' + G[3] + '&nbsp;non liant' + (G[3] > 1 ? 's' : '') : g < 2 ? '&nbsp;groupes d\u2019électrons' : '&nbsp;doublets liants') + '. Angle ' + G[2][i1][0] + '\u2013' + G[1] + '\u2013' + G[2][i1 + 1][0] + '&nbsp;: <b class="nb">' + (cal ? dec(Math.round(a * 2) / 2, 1).replace(',0', '') : Math.round(a)) + '°</b>.' + (cal ? ' ' + fh(G[0]) + ' est <b>' + G[4] + '</b>.' : ' Les électrons se repoussent…');
      if (m !== der) { der = m; msg.innerHTML = m; }
    }
    function choix() { $$(el, '[data-g]').forEach(function (x) { x.classList.toggle('on', +x.dataset.g === g); x.setAttribute('aria-pressed', +x.dataset.g === g); }); }
    function pas(dt) { var i; dt = Math.min(dt, .05); for (i = 0; i < 4; i++) { relax(dt * (vit < .3 ? 1.8 : .55)); } if (!prise && !CALME) { auto += dt; R = produit(rot(0, dt * .35), R); } dessin(); }
    Mol3D.tourner(cv, function (x, y) { R = produit(rot(-y * .01, x * .01), R); dessin(); }, function (p) { prise = p; });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.dataset.g) { g = +b.dataset.g; choix(); choc(); } if (b.hasAttribute('data-choc')) { choc(); }
      if (b.hasAttribute('data-vus')) { vus = !vus; b.innerHTML = vus ? 'Cacher les nuages' : 'Montrer les nuages'; } if (T.suite) { T.suite(g); } dessin();
    });
    R = rot(.45, .5); choix(); choc(); for (var i = 0; i < 4000; i++) { relax(.02); } dessin(); return { pas: pas };
  };

  /* ------------------------------------------------------------------ les cinq formes, qui se balancent doucement */
  Le.formes = function (el, T) {
    var W = 210, H = 190, D2 = Math.PI / 180, cv = $$(el, 'canvas');
    function cone(n, a, y) { var L = [], i, s = Math.sin(a), c = Math.cos(a); for (i = 0; i < n; i++) { L.push([s * Math.cos(i * 2 * Math.PI / n + y), c, s * Math.sin(i * 2 * Math.PI / n + y)]); } return L; }   /* n directions régulières autour de la verticale, à l'angle a du bas */
    var t = 109.47 * D2, b = 107 * D2, p = Math.asin(2 / Math.sqrt(3) * Math.sin(b / 2)), h = 104.5 / 2 * D2, l = 57 * D2;
    var F = [   /* directions (y vers le bas), inclinaison et orientation de départ */
      [[[-1, 0, 0], [1, 0, 0]], .12, .35],
      [[[0, -1, 0], [-Math.sin(Math.PI / 3), .5, 0], [Math.sin(Math.PI / 3), .5, 0]], -.3, .4],
      [[[0, -1, 0]].concat(cone(3, Math.PI - t, 1.15)), -.3, 0],
      [cone(3, p, 1.15).concat([[0, -1, 0]]), -.3, 0],
      [[[-Math.sin(h), Math.cos(h), 0], [Math.sin(h), Math.cos(h), 0], [0, -Math.cos(l), Math.sin(l)], [0, -Math.cos(l), -Math.sin(l)]], -.2, .75]];
    var E = F.map(function (f, i) { var o = { x: f[1], y: f[2], t: i * .8, p: false }; Mol3D.tourner(cv[i], function (x, y) { o.y += x * .01; o.x -= y * .01; un(i); }, function (p) { o.p = p; }); return o; });
    function un(i) { var o = E[i], M = produit(rot(o.x, 0), rot(0, o.y + .35 * Math.sin(o.t))); var e = entite(T, GEO[i], F[i][0].map(function (d) { return app(M, d); }), W, H + [0, 34, 30, 16, 0][i], .78, 1); e.h = H; Mol3D.peindre(cv[i], e); }   /* molécule un peu descendue si elle pointe vers le haut */
    function tous() { E.forEach(function (o, i) { un(i); }); }
    tous(); window.addEventListener('resize', tous);
    return { tous: tous, pas: function (dt) { if (CALME) { return false; } E.forEach(function (o, i) { if (!o.p) { o.t += dt * .7; un(i); } }); return true; } };
  };

  /* ------------------------------------------------------------------ tirer sur un doublet liant */
  /* carte de charge d'une liaison : contour du nuage, rouge où la charge positive l'emporte, bleu où ce sont les électrons, blanc où elles se compensent.
     p : place du doublet, de 0 (sur A) à 1 (sur B) ; u : échelle ; id : nom du dégradé */
  function carte(xa, xb, y, p, u, id) {
    var q = 2 * p - 1, RA = 42 * u * (1 - (q > 0 ? .42 : .14) * q), RB = 42 * u * (1 + (q > 0 ? .14 : .42) * q), c = 1.1 * Math.min(1, 4.6 * p * (1 - p)), xm = (xa + xb) / 2 + q * 12 * u, t = Math.sqrt(Math.abs(q)), x, h, m, k, D = [], S = '', a = xa - RA * 1.3, b = xb + RB * 1.3;
    function n(v) { return v.toFixed(1); }
    function f(X, Y) { return Math.exp(-((X - xa) * (X - xa) + Y * Y) / RA / RA) + Math.exp(-((X - xb) * (X - xb) + Y * Y) / RB / RB) + c * Math.exp(-(X - xm) * (X - xm) / 1500 / u / u - Y * Y / 1300 / u / u); }
    function fin() { if (D.length > 2) { S += 'M' + D.concat(D.slice().reverse().map(function (o) { return [o[0], -o[1]]; })).map(function (o) { return n(o[0]) + ' ' + n(y - o[1]); }).join('L') + 'Z'; } D = []; }
    function bord(X, Z) { for (k = 0; k < 14; k++) { m = (X + Z) / 2; if (f(m, 0) > .25) { Z = m; } else { X = m; } } return Z; }   /* abscisse où le contour coupe l'axe */
    for (x = a; x <= b + 2; x += 1.5 * u) {
      if (f(x, 0) <= .25) { if (D.length) { D.push([bord(x, D[D.length - 1][0]), 0]); fin(); } continue; }
      if (!D.length) { D.push([bord(x - 1.5 * u, x), 0]); }
      for (h = 0, m = 80 * u, k = 0; k < 12; k++) { if (f(x, (h + m) / 2) > .25) { h = (h + m) / 2; } else { m = (h + m) / 2; } }
      D.push([x, h]);
    }
    fin();
    function teinte(v) { var z = v > 0 ? [226, 74, 74] : [74, 144, 217]; v = Math.abs(v); return 'rgb(' + z.map(function (o) { return Math.round(255 + (o - 255) * v); }).join(',') + ')'; }
    var g = q < 0 ? -1 : 1, z = Math.max(0, Math.abs(q) - .55) * 1.04;   /* ions séparés : chacun d'une seule couleur */
    return '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + n(xa) + '" y1="0" x2="' + n(xb) + '" y2="0"><stop offset="' + z.toFixed(3) + '" stop-color="' + teinte(g * t) + '"/><stop offset=".5" stop-color="#fff"/><stop offset="' + (1 - z).toFixed(3) + '" stop-color="' + teinte(-g * t) + '"/></linearGradient><path d="' + S + '" fill="url(#' + id + ')" fill-opacity="1" stroke="#94A3B8" stroke-width="1.1"/>';
  }
  function echelle(x, y, w, z, gris, id) {   /* légende : du rouge au bleu */
    return '<linearGradient id="' + id + '"><stop offset="0" stop-color="#E24A4A"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#4A90D9"/></linearGradient><rect x="' + (x - w / 2) + '" y="' + (y - 5) + '" width="' + w + '" height="10" rx="5" fill="url(#' + id + ')" fill-opacity="1" stroke="#94A3B8" stroke-width=".8"/>'
      + [[x - w / 2 - 9, 'end', 'charge positive'], [x + w / 2 + 9, 'start', 'charge négative']].map(function (o) { return '<text x="' + o[0] + '" y="' + (y + z * .35) + '" font-size="' + z + '" fill="' + gris + '" text-anchor="' + o[1] + '">' + o[2] + '</text>'; }).join('');
  }
  Le.corde = function (el, T) {
    var L = ['H', 'C', 'N', 'O', 'Cl', 'F'], A = 'H', B = 'H', p = .5, W, PT = [], i;
    for (i = 0; i < 190; i++) { PT.push([Math.random(), Math.sqrt(-2 * Math.log(1 - Math.random() * .97)) * .5, Math.random() * 6.283, Math.random()]); }
    function rang(n, c) { return '<div class="' + T.seg + ' le-ch">' + (n === 'a' ? L.concat('Na') : L).map(function (s) { return bouton('', 'data-' + n + '="' + s + '"', (s)); }).join('') + '</div>'; }
    el.innerHTML = '<div class="le-deuxch">' + rang('a') + rang('b') + '</div><svg class="le-svg" role="img" aria-label="Nuage d’électrons d’une liaison entre deux atomes, coloré du rouge (charge positive) au bleu (charge négative)"></svg><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function cible() { var d = AT[B][1] - AT[A][1]; if (A === 'Na') { return 1; } return .5 + (d < 0 ? -.5 : .5) * (1 - Math.exp(-d * d / 4)); }
    function dessin() {
      var H = 304, cx = W / 2, y = 122, e = 66, xa = cx - e, xb = cx + e, d = AT[B][1] - AT[A][1], ad = Math.abs(d), b = '', q = p - .5, k, x0 = 26, w = W - 52, zt = W < 420 ? 13 : 14.5, yj = 260;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      b += echelle(cx, 16, W < 420 ? 64 : 110, zt, T.gris, 'le-ech') + carte(xa, xb, y, p, 1, 'le-carte');
      PT.forEach(function (o) {   /* chaque point : une position possible d'un électron du doublet */
        var vb = Math.max(0, Math.min(1, (p + q * .12 - o[0]) * 9 + .5)), m = Math.max(0, Math.min(1, o[3] < .4 ? .5 + q * (1.1 + ad) * .8 : vb)), v = o[1] * (1 - .42 * Math.abs(q) * 2 * (q > 0 ? 1 - m : m)), x = xa + (xb - xa) * m + Math.cos(o[2]) * v * 34, yy = y + Math.sin(o[2]) * v * 38;
        b += '<circle cx="' + f1(x) + '" cy="' + f1(yy) + '" r="' + T.pt + '" fill="' + T.e + '" fill-opacity="' + T.pto + '"/>';
      });
      b += boule(T, xa, y, 21, A) + boule(T, xb, y, 21, B);
      if (A === 'Na') { b += signe(T, d > 0 ? xa - 34 : xb + 34, y - 42, 11, true) + signe(T, d > 0 ? xb + 50 : xa - 50, y - 50, 11, false); }
      else if (ad >= .5) { b += txt(T, d > 0 ? xa - 44 : xb + 44, y - 46, '\u03b4+', 23, T.plus) + txt(T, d > 0 ? xb + 50 : xa - 50, y - 46, '\u03b4\u2212', 23, T.moins); }
      b += txt(T, xa, y + 74, dec(AT[A][1], 2), 17, T.gris) + txt(T, xb, y + 74, dec(AT[B][1], 2), 17, T.gris);
      function X(v) { return x0 + w * v / 3.2; }
      [[0, .5, T.zone[0], 'apolaire'], [.5, 1.7, T.zone[1], 'polarisée'], [1.7, 3.2, T.zone[2], 'ionique']].forEach(function (z) { b += '<rect x="' + f1(X(z[0])) + '" y="' + (yj - 7) + '" width="' + f1(X(z[1]) - X(z[0]) - 2) + '" height="14" rx="4" fill="' + z[2] + '"/>' + txt(T, z[0] ? (X(z[0]) + X(z[1])) / 2 : X(0) - (W < 420 ? 18 : 2), yj + 27, z[3], zt, T.txt, z[0] ? 'middle' : 'start'); });
      [.5, 1.7].forEach(function (v) { b += txt(T, X(v) - 1, yj - 13, dec(v, 1), 14, T.gris); });
      k = X(Math.min(3.15, ad)); b += '<path d="M' + f1(k) + ' ' + (yj - 5) + 'l-8 -14h16Z" fill="' + T.txt + '"/>';
      svg.innerHTML = b;
    }
    function maj() {
      var d = AT[B][1] - AT[A][1], ad = Math.abs(d), f = d > 0 ? B : A, g = d > 0 ? A : B, s = '<span class="nb">Écart d\u2019électronégativité&nbsp;: <b>' + dec(ad, 2) + '</b>.</span> ';
      s += A === B ? 'Deux atomes identiques tirent aussi fort l\u2019un que l\u2019autre&nbsp;: le partage est équitable.'
        : A === 'Na' ? B + ' garde le doublet pour lui&nbsp;: il n\u2019y a plus de partage, mais deux <b>ions</b>.'
        : ad >= 1.7 ? 'L\u2019écart dépasse 1,7, et pourtant HF est une molécule&nbsp;: les seuils sont des repères, pas des frontières. La liaison est <b>très polarisée</b>.'
        : ad < .5 ? 'Le partage est presque équitable&nbsp;: la liaison est considérée comme <b>apolaire</b>' + (ad > .4 ? ', mais on est tout près du seuil.' : '.')
        : f + ' tire plus fort que ' + g + '&nbsp;: les électrons sont plus souvent de son côté. La liaison est <b>polarisée</b>.';
      msg.innerHTML = s;
      [['a', A], ['b', B]].forEach(function (z) { $$(el, '[data-' + z[0] + ']').forEach(function (x) { x.classList.toggle('on', x.dataset[z[0]] === z[1]); x.setAttribute('aria-pressed', x.dataset[z[0]] === z[1]); x.disabled = z[0] === 'b' && A === 'Na' && 'HCN'.indexOf(x.dataset.b) >= 0; }); });
    }
    function pas(dt) { var c = cible(), a = Math.abs(c - p) < .002; if (p !== c) { p = a ? c : p + (c - p) * (CALME ? 1 : Math.min(1, dt * 5)); dessin(); } return !a; }
    function raz(a, b) { A = a || 'H'; B = b || 'H'; W = T.W(el); p = CALME ? cible() : p; dessin(); maj(); if (T.reveil) { T.reveil(); } }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } var a = b.dataset.a || A; raz(a, b.dataset.b || (a === 'Na' && 'HCN'.indexOf(B) >= 0 ? 'Cl' : B)); });
    if (T.redim) { window.addEventListener('resize', function () { W = T.W(el); dessin(); }); }
    raz('H', 'H'); return { pas: pas, raz: raz };
  };

  /* ------------------------------------------------------------------ plier une molécule à trois atomes, dans un champ qui change de sens */
  Le.plier = function (el, T) {
    var S = [['H2O', 'O', 'H', 104.5, -1], ['CO2', 'C', 'O', 180, 1]], m = 0, ang = 104.5, t = 0, champ = 1, Q = [], i, W = 320, H = 268;
    for (i = 0; i < 6; i++) { Q.push([58 + 102 * (i % 3), 74 + 118 * Math.floor(i / 3), Math.random() * 6.28, 0]); }
    el.innerHTML = '<div class="' + T.seg + '">' + S.map(function (x, k) { return bouton('', 'data-m="' + k + '"', fh(x[0])); }).join('') + '</div><div class="le-deux"><svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Molécule à trois atomes : charges partielles et leurs centres"></svg><svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Six de ces molécules dans un champ électrique qui change sans cesse de sens"></svg></div><div class="' + T.rang + '"><label class="le-cur"><span>angle&nbsp;: <b></b></span><input type="range" min="90" max="180" step=".5"></label>' + bouton(T.bt, 'data-reel', 'Angle réel') + '</div><p class="' + T.msg + '" aria-live="polite"></p>';
    var sv = $$(el, 'svg'), inp = $(el, 'input'), lu = $(el, '.le-cur b'), msg = $(el, '.le-m');
    function geo() { var a = ang * Math.PI / 360; return [Math.sin(a), Math.cos(a)]; }   /* bras de part et d'autre de l'axe vertical, vers le haut */
    function dessin() {
      var M = S[m], g = geo(), l = 96, cx = W / 2, h = l * g[1], cy = 142 + h / 2, x = l * g[0], b = '', pc = M[4] > 0, cs = pc ? T.plus : T.moins, ct = pc ? T.moins : T.plus, n = m ? 2 : 1, e = h > 8;
      [-1, 1].forEach(function (s) { var j, k; for (j = 0; j < n; j++) { k = (j - (n - 1) / 2) * 10; b += trait(cx + g[1] * k * s, cy + g[0] * k, cx + s * x + g[1] * k * s, cy - h + g[0] * k, T.tige, T.epd); } });
      b += boule(T, cx, cy, 25, M[1]) + boule(T, cx - x, cy - h, 20, M[2]) + boule(T, cx + x, cy - h, 20, M[2]);
      b += txt(T, cx, cy + 50, pc ? '2\u03b4+' : '2\u03b4\u2212', 21, cs) + [-1, 1].map(function (s) { return txt(T, cx + s * x, cy - h - 30, pc ? '\u03b4\u2212' : '\u03b4+', 21, ct); }).join('');
      if (e) { b += trait(cx - x + 22, cy - h, cx + x - 22, cy - h, ct, T.ep, ' stroke-dasharray="2 6"') + signe(T, cx, cy - h, 12, !pc) + signe(T, cx + 44, cy, 12, pc) + trait(cx + 25, cy, cx + 31, cy, cs, T.ep); }
      else { b += signe(T, cx - 13, cy - 44, 12, true) + signe(T, cx + 13, cy - 44, 12, false); }
      sv[0].innerHTML = b; lu.textContent = dec(ang, ang % 1 ? 1 : 0) + '°'; inp.value = ang;
    }
    function dessinChamp() {
      var g = geo(), M = S[m], b = '', s = Math.sin(t * 2.6), k;
      for (k = 0; k < 3; k++) { b += fleche(W / 2 - s * 50 + (k - 1) * 104, 134, W / 2 + s * 50 + (k - 1) * 104, 134, T.champ, T.ep * 1.8); }
      Q.forEach(function (q) { var l = 30, x = l * g[0], h = l * g[1]; b += '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + f1(q[2] * 180 / Math.PI) + ')">' + trait(0, h / 2, -x, -h / 2, T.tige, T.epd * .8) + trait(0, h / 2, x, -h / 2, T.tige, T.epd * .8) + boule(T, 0, h / 2, 12, M[1], 0) + boule(T, -x, -h / 2, 9, M[2], 0) + boule(T, x, -h / 2, 9, M[2], 0) + '</g>'; });
      sv[1].innerHTML = b;
    }
    function maj() {
      var r = Math.abs(ang - 180) < .3, reel = Math.abs(ang - S[m][3]) < .3;
      msg.innerHTML = (r ? 'Le centre des charges positives et celui des charges négatives sont <b>confondus</b>&nbsp;: la molécule est <b>apolaire</b>, et le champ ne la fait pas tourner.' : 'Les deux centres sont <b>séparés</b>&nbsp;: la molécule est <b>polaire</b>, et le champ la fait tourner sans cesse.') + ' <span class="nb">' + (reel ? 'C\u2019est la forme réelle de ' + fh(S[m][0]) + '.' : 'Cette forme est imaginaire.') + '</span>';
      $$(el, '[data-m]').forEach(function (x) { x.classList.toggle('on', +x.dataset.m === m); x.setAttribute('aria-pressed', +x.dataset.m === m); }); dessin(); if (T.suite) { T.suite(m); }
    }
    function pas(dt) {
      dt = Math.min(dt, .05); t += dt; var g = geo(), E = Math.sin(t * 2.6), d = -S[m][4] * g[1];   /* moment dipolaire, orienté du - vers le + */
      Q.forEach(function (q, k) { var ax = q[2] - Math.PI / 2, c = d * E * -Math.sin(ax) * 60 + (Math.random() - .5) * 14 + Math.sin(t * .7 + k * 2) * .6; q[3] += (c - 2.4 * q[3]) * dt; q[2] += q[3] * dt; }); dessinChamp(); return true;
    }
    inp.addEventListener('input', function () { ang = +inp.value; if (ang > 177) { ang = 180; } maj(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.dataset.m) { m = +b.dataset.m; } ang = S[m][3]; maj(); });
    maj(); dessinChamp(); return { pas: pas };
  };

  /* habillage : aplats, traits épais. Doublets liants en jaune, non liants en bleu, lacunes en rose ; e : électrons des cartes de charge */
  var T = { W: function () { return 620; }, txt: '#fff8e8', gris: '#c9d3d8', fantome: '#c9d3d8', L: '#ffd84d', N: '#62baff', e: '#124a86', V: '#ff95ca', ok: '#9be86a', plus: '#ff8f7d', moins: '#8fcdff', champ: '#ffd84d', fond: '#17242b', tige: '#dff1fa', nua3: .6, pto: .8, pt: 1.9, ep: 1.8, epd: 4.4, gras: 800,
    zone: ['#5c6e73', '#c98a2b', '#b9457f'],
    at: { H: ['#fff8e8', '#17242b', '#17242b'], C: ['#5c6e73', '#17242b', '#fff8e8'], N: ['#62baff', '#17242b', '#17242b'], O: ['#ff7a66', '#17242b', '#17242b'], B: ['#ffba73', '#17242b', '#17242b'], Cl: ['#7fd38a', '#17242b', '#17242b'], F: ['#c6ef8a', '#17242b', '#17242b'], Na: ['#d3b8ff', '#17242b', '#17242b'] },
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  function def(nom, anime, debut) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'le-' + nom); inst.s.a = Le[nom](el, T, debut); }, enter: function (el, inst) { if (inst.s.a.tous) { inst.s.a.tous(); } }, tick: anime ? function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } : undefined }); }
  def('schema'); def('nuages', true, 0); def('formes', true); def('corde', true); def('plier', true);
})();
