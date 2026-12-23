/*
 * Présentation « Entités organiques » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "orga" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   atelier    construire une molécule atome par atome : formules, modèle 3D orientable, nom calculé, défis
 *   dessiner   dessiner une molécule d'après son nom
 *   nommer     nommer une molécule en quatre étapes
 *   vibre      liaison-ressort éclairée par un rayonnement infrarouge : résonance et spectre
 *   spectre    cinq spectres simulés, dont chaque bande renvoie à une liaison de la molécule
 *
 * Une molécule est un objet { a: [{ e: 'C', x, y }…], b: [[i, j, ordre]…] } ; droit(4, 'alcool', 2, [[3, 1]]) construit le 3-méthylbutan-2-ol.
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/orga.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Entités organiques : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Or = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function bouton(c, d, t) { return '<button type="button" class="' + c + '" ' + d + '>' + t + '</button>'; }
  function f1(x) { return x.toFixed(1); }
  function txt(T, x, y, s, z, c, a, o) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + z + '" fill="' + (c || T.txt) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + T.gras + '"' + (o || '') + '>' + s + '</text>'; }
  function trait(x1, y1, x2, y2, c, w, o) { return '<path d="M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (o || '') + '/>'; }
  function fleche(x1, y1, x2, y2, c, w) { var d = Math.hypot(x2 - x1, y2 - y1), u, v, L = 4 + w * 2.6; if (d < L) { return ''; } u = (x2 - x1) / d; v = (y2 - y1) / d; return trait(x1, y1, x2 - u * L * .8, y2 - v * L * .8, c, w) + '<path d="M' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 - u * L - v * L * .5) + ' ' + f1(y2 - v * L + u * L * .5) + 'L' + f1(x2 - u * L + v * L * .5) + ' ' + f1(y2 - v * L - u * L * .5) + 'Z" fill="' + c + '"/>'; }

  function borne(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = borne(x); return x * x * (3 - 2 * x); }
  function normale() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.28318 * Math.random()); }
  function actif(el, a, v) { $$(el, '[data-' + a + ']').forEach(function (x) { var on = x.getAttribute('data-' + a) === String(v); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); }
  function choixDe(T, a, L) { return '<div class="' + T.seg + '">' + L.map(function (x, i) { return bouton('', 'data-' + a + '="' + i + '"', x); }).join('') + '</div>'; }

  /* ------------------------------------------------------------------ molécules : atomes autres que H sur une grille ; les H se déduisent
     m = { a: [{ e, x, y }], b: [[i, j, ordre]] } */
  var RAD = ['', 'méthan', 'éthan', 'propan', 'butan', 'pentan', 'hexan', 'heptan', 'octan', 'nonan'], ALK = ['', 'méthyl', 'éthyl', 'propyl', 'butyl'], MUL = ['', '', 'di', 'tri', 'tétra'], VAL = { C: 4, O: 2, R: 1, _: 1 }, ORD = [0, 3, 2, 4, 1];   /* ORD : ordre alphabétique butyl, éthyl, méthyl, propyl */
  var FAM = { alcane: 'alcane', alcool: 'alcool', ald: 'aldéhyde', cet: 'cétone', acide: 'acide carboxylique' }, DIR = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  function copie(m) { return { a: m.a.map(function (p) { return { e: p.e, x: p.x, y: p.y }; }), b: m.b.map(function (l) { return l.slice(); }) }; }
  function vois(m, i) { var r = []; m.b.forEach(function (l) { if (l[0] === i) { r.push([l[1], l[2]]); } else if (l[1] === i) { r.push([l[0], l[2]]); } }); return r; }
  function nH(m, i) { return VAL[m.a[i].e] - vois(m, i).reduce(function (s, v) { return s + v[1]; }, 0); }
  function brute(m) { var n = { C: 0, H: 0, O: 0 }; m.a.forEach(function (p, i) { n[p.e]++; n.H += nH(m, i); }); return ['C', 'H', 'O'].map(function (e) { return n[e] ? e + (n[e] > 1 ? n[e] : '') : ''; }).join(''); }
  function groupes(m) {   /* un groupe par carbone porteur d'oxygène */
    var L = []; m.a.forEach(function (p, i) {
      if (p.e !== 'C') { return; } var oh = [], ox = []; vois(m, i).forEach(function (v) { if (m.a[v[0]].e === 'O') { (v[1] === 2 ? ox : oh).push(v[0]); } }); if (!oh.length && !ox.length) { return; }
      var f = ox.length > 1 || oh.length > 1 ? 'autre' : ox.length ? (oh.length ? 'acide' : nH(m, i) ? 'ald' : 'cet') : 'alcool'; L.push({ f: f, c: i, o: ox.concat(oh) });
    }); return L;
  }
  function canon(m) {   /* écriture indépendante du dessin : deux molécules identiques ont la même */
    function ec(i, p) { return m.a[i].e + '(' + vois(m, i).filter(function (v) { return v[0] !== p; }).map(function (v) { return v[1] + ec(v[0], i); }).sort().join('') + ')'; }
    return m.a.map(function (_, i) { return ec(i, -1); }).sort()[0];
  }
  function comparer(a, b) { for (var i = 0; i < Math.max(a.length, b.length); i++) { if (a[i] !== b[i]) { return (a[i] || 0) - (b[i] || 0); } } return 0; }
  function nommer(m) {
    var G = groupes(m), g = G[0], C = [], best = null; if (G.length > 1 || (g && g.f === 'autre')) { return { poly: true, G: G }; }
    m.a.forEach(function (p, i) { if (p.e === 'C') { C.push(i); } });
    function carb(i) { return vois(m, i).map(function (v) { return v[0]; }).filter(function (j) { return m.a[j].e === 'C'; }); }
    function branche(i, p) { var ids = [i], q = p, n; for (;;) { n = carb(i).filter(function (j) { return j !== q; }); if (!n.length) { return ids; } if (n.length > 1) { return null; } q = i; i = n[0]; ids.push(i); } }
    function essai(ch) {
      var k = g ? ch.indexOf(g.c) : -1, S = [], tordu = 0; if (g && k < 0) { return; } if (g && (g.f === 'ald' || g.f === 'acide') && k > 0) { return; }
      ch.forEach(function (i, r) { carb(i).forEach(function (j) { if (ch.indexOf(j) < 0) { var b = branche(j, i); if (!b || b.length > 4) { tordu = 1; S.push({ p: r + 1, n: 9, ids: b || [j] }); } else { S.push({ p: r + 1, n: b.length, ids: b }); } } }); });
      var c = { ch: ch, S: S, k: k + 1, tordu: tordu, cle: [-ch.length, -S.length, k + 1].concat(S.map(function (s) { return s.p; })), alpha: S.slice().sort(function (u, v) { return ORD[u.n] - ORD[v.n] || u.p - v.p; }).map(function (s) { return s.p; }) };
      if (!best || comparer(c.cle, best.cle) < 0 || (comparer(c.cle, best.cle) === 0 && comparer(c.alpha, best.alpha) < 0)) { best = c; }
    }
    function suivre(ch, p) { essai(ch); carb(ch[ch.length - 1]).forEach(function (j) { if (j !== p) { suivre(ch.concat(j), ch[ch.length - 1]); } }); }
    C.forEach(function (i) { suivre([i], -1); });
    var n = best.ch.length, f = g ? g.f : 'alcane', D = {}, pre;
    best.S.forEach(function (s) { (D[s.n] = D[s.n] || []).push(s.p); });
    pre = Object.keys(D).sort(function (u, v) { return ORD[u] - ORD[v]; }).map(function (k) { return D[k].join(',') + '-' + MUL[D[k].length] + ALK[k]; }).join('-');
    var suf = { alcane: 'e', alcool: n < 3 ? 'ol' : '-' + best.k + '-ol', ald: 'al', cet: n < 4 ? 'one' : '-' + best.k + '-one', acide: 'oïque' }[f];
    return { f: f, g: g, ch: best.ch, S: best.S, k: best.k, pre: pre, rad: RAD[n], suf: suf, tordu: best.tordu, nom: best.tordu || n > 9 ? null : (f === 'acide' ? 'acide ' : '') + pre + RAD[n] + suf };
  }
  function nomH(N) { return '<span class="nb">' + (N.f === 'acide' ? '<b class="or-s">acide</b> ' : '') + (N.pre ? '<b class="or-p">' + N.pre + '</b>' : '') + '<b class="or-r">' + N.rad + '</b><b class="or-s">' + N.suf + '</b></span>'; }
  function droit(n, f, k, S) {   /* chaîne horizontale de n carbones ; groupe f sur le carbone k ; ramifications S = [[position, longueur]] */
    var m = { a: [], b: [] }, i, pris = {}; function at(e, x, y) { pris[x + ',' + y] = 1; return m.a.push({ e: e, x: x, y: y }) - 1; }
    for (i = 0; i < n; i++) { at('C', i, 0); if (i) { m.b.push([i - 1, i, 1]); } }
    if (f === 'alcool') { m.b.push([k - 1, k === 1 ? at('O', -1, 0) : k === n ? at('O', n, 0) : at('O', k - 1, -1), 1]); }
    if (f === 'cet') { m.b.push([k - 1, at('O', k - 1, -1), 2]); }
    if (f === 'ald' || f === 'acide') { m.b.push([0, at('O', 0, -1), 2]); } if (f === 'acide') { m.b.push([0, at('O', -1, 0), 1]); }
    (S || []).forEach(function (s) { var x = s[0] - 1, d = pris[x + ',1'] ? -1 : 1, p = x, j, q; for (j = 1; j <= s[1]; j++) { q = at('C', x, d * j); m.b.push([p, q, 1]); p = q; } });
    return m;
  }
  function miroir(m) { m.a.forEach(function (p) { p.x = -p.x; }); return m; }
  function cadre(m) { var x = m.a.map(function (p) { return p.x; }), y = m.a.map(function (p) { return p.y; }), r = [Math.min.apply(0, x), Math.max.apply(0, x), Math.min.apply(0, y), Math.max.apply(0, y)]; return { x: (r[0] + r[1]) / 2, y: (r[2] + r[3]) / 2, l: r[1] - r[0], h: r[3] - r[2] }; }
  function tordre(m, L, H) {   /* autre dessin de la même molécule, au hasard, sans superposition */
    var best = null, k, r; function essai() {
      var o = copie(m), pris = {}, vu = {}, file = [0], ok = true, gene = 0, i; o.a[0].x = o.a[0].y = 0; pris['0,0'] = vu[0] = 1;
      while (file.length && ok) { i = file.shift(); vois(o, i).forEach(function (v) { var j = v[0], D; if (vu[j] || !ok) { return; } D = DIR.map(function (d) { return [o.a[i].x + d[0], o.a[i].y + d[1]]; }).filter(function (c) { return !pris[c]; }); if (!D.length) { ok = false; return; } D = D[Math.floor(Math.random() * D.length)]; o.a[j].x = D[0]; o.a[j].y = D[1]; pris[D] = vu[j] = 1; file.push(j); }); }
      if (!ok) { return; } r = cadre(o); if (r.l > L || r.h > H) { return; }
      o.a.forEach(function (p, u) { o.a.forEach(function (q, v) { if (u < v && Math.abs(p.x - q.x) + Math.abs(p.y - q.y) === 1) { gene++; } }); }); gene -= o.b.length; if (!best || gene < best.g) { best = { g: gene, m: o }; }
    }
    for (k = 0; k < 160 && !(best && best.g === 0 && k > 12); k++) { essai(); } return best ? best.m : m;
  }
  /* --- dessin plan. o : { x, y } centre, u, v pas de la grille, z corps, dev : formule développée, ha : [[indices, couleur]], col : fonction(i), pos : positions imposées, no : { i: numéro } */
  function lgH(n, z) { return n ? z * .74 + (n > 1 ? z * .42 : 0) : 0; }
  function regulier(m, o, u, z) {   /* abscisses des colonnes, pour que les liaisons aient à peu près la même longueur */
    var d = {}, g = {}, X = {}, x = 0, c = cadre(m), i, M, l0 = u - lgH(3, z) - (o.serre || 0); m.a.forEach(function (p, i) { var h = o.dev || (o.nu && p.e === 'C') ? 0 : nH(m, i), l = lgH(h, z), q = p.e === 'O' && h && vois(m, i).some(function (w) { return m.a[w[0]].x > p.x; }); d[p.x] = Math.max(d[p.x] || 0, q ? 0 : l); g[p.x] = Math.max(g[p.x] || 0, q ? l : 0); });
    for (i = c.x - c.l / 2; i <= c.x + c.l / 2; i++) { X[i] = x; x += (d[i] || 0) + (g[i + 1] || 0) + l0; } M = [X[c.x - c.l / 2] - (g[c.x - c.l / 2] || 0), X[c.x + c.l / 2] + (d[c.x + c.l / 2] || 0)]; return { X: X, m: (M[0] + M[1]) / 2, l: M[1] - M[0] };
  }
  function plan(T, m, o) {
    var u = o.u || 76, v = o.v || 62, z = o.z || 21, c = o.fixe ? { x: 0, y: 0 } : cadre(o.pos ? { a: o.pos } : m), R = o.reg && !o.dev && m.a.every(function (p) { return p.x === Math.round(p.x); }) ? regulier(m, o, u, z) : null, P = (o.pos || m.a).map(function (p) { return [R ? o.x + R.X[p.x] - R.m : o.x + (p.x - c.x) * u, o.y + (p.y - c.y) * v]; }), b = '', r = z * .52, W = [];
    m.a.forEach(function (p, i) { var h = o.dev || (o.nu && p.e === 'C') ? 0 : nH(m, i), g = p.e === 'O' && h && vois(m, i).some(function (w) { return P[w[0]][0] > P[i][0] + 5; }), l = lgH(h, z); W[i] = { h: h, g: g ? l : 0, d: g ? 0 : l }; });
    (o.ha || []).forEach(function (h) { var q = ''; h[0].forEach(function (i) { q += 'M' + f1(P[i][0] - W[i].g) + ' ' + f1(P[i][1]) + 'h' + f1(W[i].g + W[i].d + .01); }); m.b.forEach(function (l) { if (h[0].indexOf(l[0]) >= 0 && h[0].indexOf(l[1]) >= 0) { q += 'M' + f1(P[l[0]][0]) + ' ' + f1(P[l[0]][1]) + 'L' + f1(P[l[1]][0]) + ' ' + f1(P[l[1]][1]); } }); b += '<path d="' + q + '" stroke="' + h[1] + '" stroke-width="' + f1(h[2] || z * 1.75) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; });
    m.b.forEach(function (l) {
      var A = P[l[0]], B = P[l[1]], d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, x = (B[0] - A[0]) / d, y = (B[1] - A[1]) / d, k, e;
      function marge(i, s) { var t = x * s; return Math.abs(y) > .6 ? r * 1.2 : r * 1.15 + (t > 0 ? W[i].d : W[i].g); }
      var a0 = marge(l[0], 1), b0 = marge(l[1], -1); if (a0 + b0 > d - 5) { k = (d - 5) / (a0 + b0); a0 *= k; b0 *= k; }
      for (k = 0; k < l[2]; k++) { e = (k - (l[2] - 1) / 2) * T.dbl; b += trait(A[0] + x * a0 - y * e, A[1] + y * a0 + x * e, B[0] - x * b0 - y * e, B[1] - y * b0 + x * e, T.lien, T.elien); }
    });
    m.a.forEach(function (p, i) {
      var x = P[i][0], y = P[i][1] + z * .35, c = (o.col && o.col(i)) || T.cat[p.e], h = W[i].h, t = '';
      if (o.dev) { var k = nH(m, i), pr = vois(m, i).map(function (w) { return [P[w[0]][0] - P[i][0], P[w[0]][1] - P[i][1]]; });
        DIR.forEach(function (d) { if (k && !pr.some(function (q) { return (q[0] * d[0] + q[1] * d[1]) / (Math.hypot(q[0], q[1]) || 1) > .7; })) { k--; var L = z * 1.3; b += trait(P[i][0] + d[0] * r * 1.1, P[i][1] + d[1] * r * 1.1, P[i][0] + d[0] * (L - z * .38), P[i][1] + d[1] * (L - z * .38), T.lien, T.elien) + txt(T, P[i][0] + d[0] * L, P[i][1] + d[1] * L + z * .27, 'H', z * .76, T.cat.H); } }); }
      if (h) { t = W[i].g ? txt(T, x - z * .37 - W[i].g, y, 'H', z, c, 'start') : txt(T, x + z * .37, y, 'H', z, c, 'start') + (h > 1 ? txt(T, x + z * 1.1, y + z * .22, h, z * .7, c, 'start') : ''); }
      b += (p.e === '_' ? '' : txt(T, x, y, p.e, z, c)) + t; if (o.no && o.no[i]) { b += numero(T, x + (o.nd ? o.nd[0] : -z * .8), y - z * .35 + (o.nd ? o.nd[1] : z * 1.15), o.no[i], o.nc); }
    });
    return b;
  }
  function numero(T, x, y, n, c) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + T.rno + '" fill="' + (c || T.rad) + '"/>' + txt(T, x, y + T.rno * .38, n, T.rno * 1.25, T.surno); }
  function svgMol(T, m, o) {   /* molécule seule, dans une image à sa taille */
    o = o || {}; var c = cadre(m), u = o.u || 66, v = o.v || 54, z = o.z || 19, L = regulier(m, o, u, z).l + z * 2.6, H = c.h * v + z * 2.6; o.x = L / 2; o.reg = 1; o.y = H / 2; o.u = u; o.v = v; o.z = z;
    return '<svg class="or-mol" viewBox="0 0 ' + f1(L) + ' ' + f1(H) + '" width="' + Math.round(L) + '" height="' + Math.round(H) + '" role="img" aria-label="' + (o.alt || 'Formule semi-développée') + '">' + plan(T, m, o) + '</svg>';
  }
  /* --- modèle dans l'espace : tétraèdres autour des atomes à quatre directions, triangles autour des C=O, conformation décalée */
  function espace(m) {   /* on essaie quelques conformations, et on garde la moins encombrée */
    var best, k, M; for (k = 0; k < 80 && !(best && best.d > 1.7); k++) { M = conformation(m, k); if (!best || M.d > best.d) { best = M; } } return best;
  }
  function conformation(m, essai) {
    var A = [], B = [], D = 9, LG = { CC1: 1.53, CO1: 1.42, OC1: 1.42, CO2: 1.22, OC2: 1.22, CH1: 1.09, OH1: .96 };
    function add(p, s, q) { return [p[0] + q[0] * s, p[1] + q[1] * s, p[2] + q[2] * s]; } function dot(p, q) { return p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; }
    function un(p) { var n = Math.sqrt(dot(p, p)) || 1; return [p[0] / n, p[1] / n, p[2] / n]; } function vec(p, q) { return [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; }
    function taille(i, p) { return 1 + vois(m, i).reduce(function (s, v) { return s + (v[0] === p ? 0 : taille(v[0], i)); }, 0); }
    function enfants(i, p) { var L = vois(m, i).filter(function (v) { return v[0] !== p; }).sort(function (a, b) { return taille(b[0], i) - taille(a[0], i); }), k; for (k = nH(m, i); k > 0; k--) { L.push(['H', 1]); } return L; }
    function pose(i, pos, d, pre, p) {   /* d : direction d'arrivée ; pre : direction de la liaison précédente */
      var plat = vois(m, i).some(function (v) { return v[1] === 2; }) && m.a[i].e === 'C', u = un(add(pre, -dot(pre, d), d)), w = vec(d, u), id = A.push([m.a[i].e].concat(pos)) - 1, E = enfants(i, p), tour = essai ? Math.floor(Math.random() * (plat ? 2 : 3)) : 0;
      E.forEach(function (v, k) { var f = plat ? [0, 180][k] + 180 * tour : 120 * (k + tour), cb = plat ? .5 : 1 / 3, s = Math.sqrt(1 - cb * cb), a = f * Math.PI / 180, q = [0, 1, 2].map(function (n) { return cb * d[n] + s * (Math.cos(a) * u[n] + Math.sin(a) * w[n]); }); suite(i, id, pos, q, d, v); });
    }
    function suite(i, id, pos, q, d, v) {
      var e = v[0] === 'H' ? 'H' : m.a[v[0]].e, P = add(pos, LG[m.a[i].e + e + v[1]], q), n; if (e === 'H') { n = A.push(['H'].concat(P)) - 1; } else { n = A.length; pose(v[0], P, q, d, i); } B.push([id, n, v[1]]);
    }
    var r = 0, E, d0 = [-1, 0, 0], u0 = [0, 1, 0], w0 = [0, 0, -1], id, plat; m.a.forEach(function (p, i) { if (p.e === 'C' && vois(m, i).length === 1 && m.a[r] && vois(m, r).length !== 1) { r = i; } });
    E = enfants(r, -1); plat = vois(m, r).some(function (v) { return v[1] === 2; }); id = A.push([m.a[r].e, 0, 0, 0]) - 1; suite(r, id, [0, 0, 0], [1, 0, 0], [0, -1, 0], E[0]);
    E.slice(1).forEach(function (v, k) { var a = (plat ? [0, 180][k] : [0, 120, 240][k]) * Math.PI / 180, cb = plat ? .5 : 1 / 3, s = Math.sqrt(1 - cb * cb), q = [0, 1, 2].map(function (n) { return cb * d0[n] + s * (Math.cos(a) * u0[n] + Math.sin(a) * w0[n]); }); suite(r, id, [0, 0, 0], q, d0, v); });
    var g = [0, 0, 0]; A.forEach(function (p) { g[0] += p[1] / A.length; g[1] += p[2] / A.length; g[2] += p[3] / A.length; }); A.forEach(function (p) { p[1] -= g[0]; p[2] -= g[1]; p[3] -= g[2]; });
    A.forEach(function (p, i) { A.forEach(function (q, j) { if (i < j && !B.some(function (l) { return (l[0] === i && l[1] === j) || (l[0] === j && l[1] === i); })) { D = Math.min(D, Math.hypot(p[1] - q[1], p[2] - q[2], p[3] - q[3])); } }); });
    return { d: D, a: A, b: B, r: Math.max.apply(0, A.map(function (p) { return Math.hypot(p[1], p[2], p[3]); })) };
  }
  function rendu(T, M, x, y, R, rx, ry) {
    var s = R / (M.r + .5), cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), I = [], RA = { C: .38, O: .37, H: .26 };
    var P = M.a.map(function (p) { var X = p[1] * cy + p[3] * sy, Z = -p[1] * sy + p[3] * cy, Y = p[2] * cx - Z * sx; Z = p[2] * sx + Z * cx; var f = 1 + Z * .035; return [x + X * s * f, y - Y * s * f, Z, f]; });
    M.b.forEach(function (l) { var A = P[l[0]], B = P[l[1]], p = M.a[l[0]], w = M.a[l[1]], D = Math.hypot(p[1] - w[1], p[2] - w[2], p[3] - w[3]), ta = RA[p[0]] * .93 / D, tb = RA[w[0]] * .93 / D; A = [A[0] + (B[0] - A[0]) * ta, A[1] + (B[1] - A[1]) * ta, A[2]]; B = [B[0] + (P[l[0]][0] - B[0]) * tb / 1, B[1] + (P[l[0]][1] - B[1]) * tb, B[2]]; var n = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, k, e, q = ''; for (k = 0; k < l[2]; k++) { e = (k - (l[2] - 1) / 2) * s * .2; q += trait(A[0] - (B[1] - A[1]) / n * e, A[1] + (B[0] - A[0]) / n * e, B[0] - (B[1] - A[1]) / n * e, B[1] + (B[0] - A[0]) / n * e, T.tige, s * .1); } I.push([(A[2] + B[2]) / 2 - .05, q]); });
    M.a.forEach(function (p, i) { var a = T.at[p[0]], r = RA[p[0]] * s * P[i][3]; I.push([P[i][2], '<circle cx="' + f1(P[i][0]) + '" cy="' + f1(P[i][1]) + '" r="' + f1(r) + '" fill="' + a[0] + '" stroke="' + a[1] + '" stroke-width="' + T.ep + '"/>' + (r > 11 ? txt(T, P[i][0], P[i][1] + r * .36, p[0], f1(r), a[2]) : '')]); });
    return I.sort(function (p, q) { return p[0] - q[0]; }).map(function (p) { return p[1]; }).join('');
  }

  /* ------------------------------------------------------------------ l'atelier : construire une molécule atome par atome ; o.cibles : molécules à dessiner d'après leur nom */
  Or.atelier = function (el, T, o) {
    o = o || {}; var W = 600, H = 300, U = 78, V = 62, m, vue = 0, outil = 0, defi = 0, trouves = {}, ry = .5, rx = .25, M3 = null, tire = null, org = null, but = null, cib = -1, score = 0, fini = false, der = '', K = o.cibles;
    var DEFIS = [null, ['C5H12', 3, 'isomères'], ['C4H10O', 4, 'alcools'], ['C3H6O', 2, 'molécules']];
    el.innerHTML = (K ? '<p class="or-cible"></p>' : '<div class="le-deuxch">' + choixDe(T, 'v', ['semi-développée', 'développée', 'dans l\u2019espace']) + '</div>')
      + '<svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Zone de construction de la molécule"></svg><p class="' + T.msg + '" aria-live="polite"></p>'
      + '<div class="' + T.rang + ' or-out"><div class="' + T.seg + '">' + ['ajouter C', 'ajouter OH', 'ajouter =O', 'gommer'].map(function (x, i) { return bouton('', 'data-u="' + i + '"', x); }).join('') + '</div>' + (K ? bouton(T.go, 'data-ok', 'Vérifier') : '') + bouton(T.bt, 'data-raz', 'Recommencer') + '</div>'
      + (K ? '' : '<div class="' + T.rang + '"><span>défi&nbsp;:</span>' + choixDe(T, 'd', ['aucun'].concat(DEFIS.slice(1).map(function (d) { return d[1] + ' ' + d[2] + ' ' + fh(d[0]); }))) + '</div><p class="le-cpt or-tr"></p>');
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), tr = $(el, '.or-tr');
    function debut() { m = { a: [{ e: 'C', x: 0, y: 0 }], b: [] }; org = null; maj(); }
    function libres(i) { return DIR.map(function (d) { return [m.a[i].x + d[0], m.a[i].y + d[1]]; }).filter(function (c) { if (m.a.some(function (p) { return p.x === c[0] && p.y === c[1]; })) { return false; } var k = cadre({ a: m.a.concat([{ x: c[0], y: c[1] }]) }); return k.l <= 6 && k.h <= 3; }); }
    function maj() {
      var c = cadre(m); but = [c.x, c.y]; if (!org || CALME) { org = but.slice(); } M3 = vue === 2 ? espace(m) : null;
      actif(el, 'u', outil); actif(el, 'v', vue); actif(el, 'd', defi); dessin(); if (K) { return; }
      var N = nommer(m), B = brute(m), D = DEFIS[defi], s = '<b>' + fh(B) + '</b>&ensp;';
      if (N.poly) { s += 'plusieurs groupes caractéristiques&nbsp;: molécule polyfonctionnelle'; } else { s += '<span class="or-fam">' + FAM[N.f] + '</span>&ensp;' + (N.nom ? nomH(N) : 'nom trop compliqué pour la première'); }
      msg.innerHTML = s;
      if (D) { var k = canon(m), n; if (B === D[0] && !trouves[k] && !(defi === 2 && N.f !== 'alcool')) { trouves[k] = nomH(N); if (T.suite) { T.suite(); } } n = Object.keys(trouves).length;
        tr.innerHTML = '<b class="' + (n >= D[1] ? 'ok' : '') + '">' + n + '&nbsp;/&nbsp;' + D[1] + '</b>' + (n ? '&ensp;' + Object.keys(trouves).map(function (x) { return trouves[x]; }).join(', ') : '&ensp;' + fh(D[0]) + '&nbsp;: à vous de jouer.') + (n >= D[1] ? '&ensp;<b class="ok">Tout est trouvé&nbsp;!</b>' : ''); } else { tr.innerHTML = '&nbsp;'; }
    }
    function dessin() {
      if (vue === 2) { svg.innerHTML = rendu(T, M3, W / 2, H / 2, 142, rx, ry); return; }
      var X = W / 2 - (vue ? 0 : 8), Y = H / 2, b = '', P = m.a.map(function (p) { return { x: p.x - org[0], y: p.y - org[1] }; }), S = [];
      b = plan(T, { a: m.a.map(function (p, i) { return { e: p.e, x: P[i].x, y: P[i].y }; }), b: m.b }, { x: X, y: Y, u: U, v: V, z: vue ? 20 : 22, dev: vue === 1, fixe: 1 });
      if (outil < 3) { m.a.forEach(function (p, i) { if (p.e !== 'C' || nH(m, i) < (outil === 2 ? 2 : 1) || (outil === 0 && m.a.filter(function (q) { return q.e === 'C'; }).length >= 8)) { return; } libres(i).forEach(function (c) { if (S.indexOf(c.join()) < 0) { S.push(c.join()); b += '<g class="or-plus" tabindex="0" role="button" aria-label="Ajouter ici" data-i="' + i + '" data-c="' + c.join() + '"><circle cx="' + f1(X + (c[0] - org[0]) * U) + '" cy="' + f1(Y + (c[1] - org[1]) * V) + '" r="20"/>' + txt(T, X + (c[0] - org[0]) * U, Y + (c[1] - org[1]) * V + 6.5, '+', 20, T.gris) + '</g>'; } }); }); }
      else { m.a.forEach(function (p, i) { if (m.a.length > 1 && vois(m, i).length === 1) { b += '<g class="or-plus or-moins" tabindex="0" role="button" aria-label="Retirer cet atome" data-g="' + i + '"><circle cx="' + f1(X + P[i].x * U + (vue ? 0 : 8)) + '" cy="' + f1(Y + P[i].y * V) + '" r="25"/></g>'; } }); }
      svg.innerHTML = b;
    }
    function agir(g) {
      if (!g || fini) { return; } var c, i, k;
      if (g.hasAttribute('data-g')) { k = +g.getAttribute('data-g'); m.a.splice(k, 1); m.b = m.b.filter(function (l) { return l[0] !== k && l[1] !== k; }).map(function (l) { return [l[0] - (l[0] > k), l[1] - (l[1] > k), l[2]]; }); }
      else { c = g.getAttribute('data-c').split(','); i = +g.getAttribute('data-i'); k = m.a.push({ e: outil ? 'O' : 'C', x: +c[0], y: +c[1] }) - 1; m.b.push([i, k, outil === 2 ? 2 : 1]); }
      if (K) { msg.innerHTML = '&nbsp;'; } maj(); if (T.reveil) { T.reveil(); }
    }
    svg.addEventListener('click', function (e) { agir(e.target.closest('.or-plus')); });
    svg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); agir(e.target.closest('.or-plus')); } });
    svg.addEventListener('pointerdown', function (e) { if (vue === 2) { tire = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); } });
    svg.addEventListener('pointermove', function (e) { if (!tire) { return; } ry += (e.clientX - tire[0]) * .01; rx += (e.clientY - tire[1]) * .01; tire = [e.clientX, e.clientY]; dessin(); });
    ['pointerup', 'pointercancel'].forEach(function (n) { svg.addEventListener(n, function () { tire = null; }); });
    function cible() { cib++; if (cib >= K.length) { fini = true; $(el, '.or-cible').innerHTML = 'Score&nbsp;: <b>' + score + '&nbsp;/&nbsp;' + K.length + '</b>'; msg.innerHTML = 'Terminé&nbsp;!'; $(el, '[data-ok]').hidden = true; $(el, '[data-raz]').textContent = 'Rejouer'; return; } $(el, '.or-cible').innerHTML = '<span class="or-n">' + (cib + 1) + '&nbsp;/&nbsp;' + K.length + '</span> Dessinez&nbsp;: <b>' + nommer(K[cib]).nom + '</b>'; msg.innerHTML = '&nbsp;'; $(el, '[data-ok]').textContent = 'Vérifier'; aide = 0; outil = 0; debut(); }
    var aide = 0; if (K) { $(el, '[data-ok]').addEventListener('click', function () {
      if (this.textContent === 'Suivante') { cible(); return; } var N = nommer(m);
      if (canon(m) === canon(K[cib])) { if (!aide) { score++; } msg.innerHTML = '<b class="ok">Exact&nbsp;!</b> ' + nomH(N); this.textContent = 'Suivante'; if (T.suite) { T.suite(); } }
      else { aide++; msg.innerHTML = '<b class="ko">Pas encore.</b> ' + (N.nom ? 'Vous avez dessiné&nbsp;: ' + nomH(N) + '.' : N.poly ? 'Il ne doit y avoir qu\u2019un seul groupe caractéristique.' : ''); }
    }); }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'), d; if (!b) { return; }
      if (b.hasAttribute('data-u')) { outil = +b.getAttribute('data-u'); if (vue === 2) { vue = 0; } maj(); }
      if (b.hasAttribute('data-v')) { vue = +b.getAttribute('data-v'); maj(); if (T.reveil) { T.reveil(); } }
      if (b.hasAttribute('data-d')) { d = +b.getAttribute('data-d'); if (d !== defi) { defi = d; trouves = {}; } maj(); }
      if (b.hasAttribute('data-raz')) { if (fini) { fini = false; cib = -1; score = 0; $(el, '[data-ok]').hidden = false; b.textContent = 'Recommencer'; if (o.neuves) { K = o.neuves(); } cible(); } else { debut(); } }
    });
    if (K) { cible(); } else { debut(); }
    return { pas: function (dt) { if (vue === 2) { if (!tire && !CALME) { ry += dt * .5; dessin(); } return true; } var dx = but[0] - org[0], dy = but[1] - org[1]; if (Math.abs(dx) + Math.abs(dy) > .002) { var k = Math.min(1, dt * 9); org[0] += dx * k; org[1] += dy * k; if (Math.abs(dx) + Math.abs(dy) < .01) { org = but.slice(); } dessin(); } return true; }, etat: function () { return m; } };
  };

  /* ------------------------------------------------------------------ nommer pas à pas : le groupe, la chaîne principale (qui se redresse), la numérotation, les ramifications */
  Or.nommer = function (el, T) {
    function M(at, li) { return { a: at.map(function (p) { return { e: p[0], x: p[1], y: p[2] }; }), b: li }; }
    var L = [
      M([['C', 0, 0], ['C', 1, 0], ['C', 2, 0], ['C', 3, 0], ['C', 2, 1], ['C', 2, 2], ['O', 1, -1]], [[0, 1, 1], [1, 2, 1], [2, 3, 1], [2, 4, 1], [4, 5, 1], [1, 6, 1]]),
      M([['C', 2, -1], ['O', 1, -1], ['O', 3, -1], ['C', 2, 0], ['C', 2, 1], ['C', 1, 1], ['C', 3, 1], ['C', 4, 1]], [[0, 1, 2], [0, 2, 1], [0, 3, 1], [3, 4, 1], [4, 5, 1], [4, 6, 1], [6, 7, 1]]),
      M([['C', 0, 0], ['C', 1, 0], ['C', 2, 0], ['C', 3, 0], ['C', 1, 1], ['C', 2, 1], ['C', 2, 2], ['C', 3, 2]], [[0, 1, 1], [1, 2, 1], [2, 3, 1], [1, 4, 1], [2, 5, 1], [5, 6, 1], [6, 7, 1]]),
      M([['C', 0, 1], ['C', 1, 1], ['C', 2, 1], ['O', 2, 0], ['C', 3, 1], ['C', 3, 0], ['C', 3, 2], ['C', 4, 2]], [[0, 1, 1], [1, 2, 1], [2, 3, 2], [2, 4, 1], [4, 5, 1], [4, 6, 1], [6, 7, 1]])
    ], W = 620, H = 270, q = 0, e = 0, m, N, dr, f = 0, vise = 0;
    el.innerHTML = choixDe(T, 'q', ['molécule 1', 'molécule 2', 'molécule 3', 'molécule 4']) + '<svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Molécule dont on construit le nom"></svg><p class="or-nom" aria-live="polite"></p><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-suiv', 'Étape suivante') + bouton(T.bt, 'data-raz', 'Recommencer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), nom = $(el, '.or-nom'), bs = $(el, '[data-suiv]');
    function charge(i) {   /* positions redressées : la chaîne principale à l'horizontale */
      q = i; m = L[i]; N = nommer(m); e = f = vise = 0; var sens = m.a[N.ch[0]].x <= m.a[N.ch[N.ch.length - 1]].x ? 1 : -1, pris = {}; dr = m.a.map(function (p) { return { x: p.x, y: p.y }; });
      N.ch.forEach(function (j, k) { dr[j] = { x: k * sens, y: 0 }; });
      if (N.g) { N.g.o.forEach(function (j, k) { var c = N.g.c, x = dr[c].x, bout = N.ch.indexOf(c) === 0; dr[j] = N.g.f === 'acide' && k === 1 ? { x: -sens, y: 0 } : { x: x, y: -1 }; pris[x + ',' + dr[j].y] = 1; void bout; }); }
      N.S.forEach(function (s) { var x = (s.p - 1) * sens, d = pris[x + ',1'] ? -1 : 1; pris[x + ',' + d] = 1; s.ids.forEach(function (j, k) { dr[j] = { x: x, y: d * (k + 1) }; }); }); maj();
    }
    function maj() {
      actif(el, 'q', q); var fin = e === 4, n = N.ch.length, F = { alcool: 'un groupe hydroxyle&nbsp;: c\u2019est un <b>alcool</b>', ald: 'un <b>aldéhyde</b>', cet: 'un groupe carbonyle au milieu de la chaîne&nbsp;: c\u2019est une <b>cétone</b>', acide: 'un groupe carboxyle&nbsp;: c\u2019est un <b>acide carboxylique</b>', alcane: 'aucun groupe caractéristique&nbsp;: c\u2019est un <b>alcane</b>' }[N.f];
      var suf = { alcool: 'ol', ald: 'al', cet: 'one', acide: 'oïque', alcane: 'e' }[N.f], ac = N.f === 'acide' ? '<b class="or-s">acide</b> ' : '', v = function (t) { return '<span class="or-v">' + t + '</span>'; };
      nom.innerHTML = e === 0 ? v('préfixe') + v('radical') + v('suffixe') : fin ? nomH(N) : ac + v('préfixe') + (e > 1 ? '<b class="or-r">' + N.rad + '</b>' : v('radical')) + '<b class="or-s">' + (e > 2 ? N.suf : (/^-/.test(N.suf) ? '-?-' : '') + suf) + '</b>';
      msg.innerHTML = e === 0 ? 'Quelle est la chaîne principale&nbsp;? Ce n\u2019est pas toujours la ligne la plus droite du dessin.' : e === 1 ? '<b>1. Le groupe.</b> La molécule porte ' + F + '. Le nom ' + (N.f === 'acide' ? 'commence par «&nbsp;acide&nbsp;» et ' : '') + 'finit en <b class="or-s">-' + suf + '</b>.' : e === 2 ? '<b>2. La chaîne.</b> La plus longue chaîne ' + (N.g ? 'qui porte le groupe ' : '') + 'compte ' + n + '&nbsp;carbones&nbsp;: <b class="or-r">' + N.rad + '</b>. Une fois redressée, elle saute aux yeux.' : e === 3 ? '<b>3. Les numéros.</b> ' + (N.f === 'acide' || N.f === 'ald' ? 'Le carbone du groupe est au bout&nbsp;: il porte le numéro&nbsp;1, qu\u2019on n\u2019écrit pas.' : N.g ? 'On part du bout le plus proche du groupe&nbsp;: il est sur le carbone <b class="or-s">' + N.k + '</b>, et non sur le ' + (n + 1 - N.k) + '.' : 'Sans groupe caractéristique, on part du bout le plus proche d\u2019une ramification.') : '<b>4. Les branches.</b> ' + N.S.map(function (s) { return 'Sur le carbone ' + s.p + ', ' + (s.n === 1 ? 'un carbone&nbsp;: méthyl' : 'deux carbones&nbsp;: éthyl'); }).join('. ') + '.' + (N.S.length > 1 ? ' Deux branches identiques&nbsp;: on écrit «&nbsp;di&nbsp;».' : '');
      bs.disabled = fin; bs.textContent = fin ? 'Nom complet' : 'Étape suivante'; dessin(); if (fin && T.suite) { T.suite(); }
    }
    function dessin() {
      var g = doux(f), pos = m.a.map(function (p, i) { return { x: p.x + (dr[i].x - p.x) * g, y: p.y + (dr[i].y - p.y) * g }; }), ha = [], no = {}, gr = N.g ? (N.g.f === 'alcool' ? N.g.o : [N.g.c].concat(N.g.o)) : [];
      if (e > 1) { ha.push([N.ch, T.hrad]); } if (e > 0 && gr.length) { ha.push([gr, T.hsuf]); } if (e > 3) { N.S.forEach(function (s) { ha.push([s.ids, T.hpre]); }); } if (e > 2) { N.ch.forEach(function (j, k) { no[j] = k + 1; }); }
      svg.innerHTML = plan(T, m, { x: W / 2 - 8, y: H / 2, u: 84, v: 76, z: 22, pos: pos, ha: ha, no: no, nd: [-19, 23] });
    }
    bs.addEventListener('click', function () { if (e < 4) { e++; if (e === 2) { vise = 1; if (CALME) { f = 1; } if (T.reveil) { T.reveil(); } } maj(); } });
    el.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) { return; } if (b.hasAttribute('data-q')) { charge(+b.getAttribute('data-q')); } if (b.hasAttribute('data-raz')) { charge(q); } });
    charge(0); return { pas: function (dt) { if (f < vise) { f = Math.min(1, f + dt * .85); dessin(); } return true; } };
  };

  /* ------------------------------------------------------------------ une liaison-ressort éclairée par un rayonnement infrarouge : résonance, et spectre tracé au passage */
  Or.vibre = function (el, T) {
    var B = [{ n: 'O–H', a: 'O', b: 'H', s: 3620, k: 1, c: 0 }, { n: 'C–H', a: 'C', b: 'H', s: 2950, k: 1, c: 1 }, { n: 'C=O', a: 'C', b: 'O', s: 1715, k: 2, c: 2 }, { n: 'C–O', a: 'C', b: 'O', s: 1110, k: 1, c: 3 }], MA = { C: 12, O: 16, H: 1 };
    var W = 640, H = 350, X0 = 62, X1 = 612, Y0 = 196, Y1 = 306, q = 0, s = 2300, vu = [{}, {}, {}, {}], ph = 0, amp = 0, auto = false, der = '', PAS = 10, dern = null;
    el.innerHTML = choixDe(T, 'q', B.map(function (x) { return x.n; })) + '<svg class="le-svg or-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Liaison représentée par un ressort, traversée par un rayonnement infrarouge, et spectre de transmittance"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span></span><input type="range" min="500" max="4000" step="10" value="2300"></label>' + bouton(T.go, 'data-bal', 'Balayer') + '</div>';
    var svg = $(el, 'svg'), inp = $(el, 'input'), et = $(el, '.le-cur span'), msg = $(el, '.le-m');
    function X(z) { return X1 - (z - 500) / 3500 * (X1 - X0); }   /* axe orienté vers la gauche */
    function tr(b, z) { var d = (z - b.s) / 55; return 1 - .93 / (1 + d * d); }
    function visite(z) { var a = dern === null ? z : dern, i, u = Math.min(a, z), v = Math.max(a, z); for (i = Math.ceil(u / PAS) * PAS; i <= v; i += PAS) { vu[q][i] = 1; } dern = z; }
    inp.min = -4000; inp.max = -500; inp.value = -s;   /* vers la droite, le nombre d'onde diminue, comme sur l'axe */
    function dessin() {
      var b = B[q], tt = tr(b, s), o = '', yc = 82, xm = 320, i, x, y, d, z, c = T.bandes[b.c], ma = MA[b.a], mb = MA[b.b], M = Math.max(1 / ma, 1 / mb), dep = 21 * amp * Math.sin(ph), ra = b.a === 'H' ? 15 : 24, rb = b.b === 'H' ? 15 : 24, xa = xm - 52 - dep * (1 / ma) / M, xb = xm + 52 + dep * (1 / mb) / M;
      function onde(x0, x1, A) { var p = '', lam = 22 * 4000 / s * .8 + 6; for (x = x0; x <= x1; x += 2) { p += (p ? 'L' : 'M') + f1(x) + ' ' + f1(yc + A * Math.sin(6.28318 * (x - 30) / lam - ph)); } return '<path d="' + p + '" fill="none" stroke="' + T.ir + '" stroke-width="' + T.epd + '" stroke-linejoin="round"/>'; }
      o += onde(24, 218, 17) + onde(422, 616, 17 * Math.sqrt(tt)) + txt(T, 121, 34, 'rayonnement infrarouge', 14, T.ir) + txt(T, 519, 34, 'transmis : ' + Math.round(100 * tt) + ' %', 14, T.ir);
      function ressort(y0) { var n = 9, L = xb - rb - xa - ra, p = 'M' + f1(xa + ra) + ' ' + y0, k; for (k = 0; k <= n * 2; k++) { p += 'L' + f1(xa + ra + 6 + (L - 12) * (k + .5) / (n * 2 + 1)) + ' ' + (y0 + (k % 2 ? 6.5 : -6.5)); } return '<path d="' + p + 'L' + f1(xb - rb) + ' ' + y0 + '" fill="none" stroke="' + T.lien + '" stroke-width="' + T.eps + '" stroke-linejoin="round"/>'; }
      o += b.k === 2 ? ressort(yc - 10) + ressort(yc + 10) : ressort(yc);
      [[xa, ra, b.a], [xb, rb, b.b]].forEach(function (p) { var a = T.at[p[2]]; o += '<circle cx="' + f1(p[0]) + '" cy="' + yc + '" r="' + p[1] + '" fill="' + a[0] + '" stroke="' + a[1] + '" stroke-width="' + T.ep + '"/>' + txt(T, p[0], yc + p[1] * .35, p[2], p[1] * .95, a[2]); });
      /* spectre */
      for (i = 1000; i <= 4000; i += 500) { o += trait(X(i), Y0 - 6, X(i), Y1, T.bord === 'none' ? T.creux : T.bord, 1) + (i % 1000 ? '' : txt(T, X(i), Y1 + 18, i, 13, T.gris)); }
      o += trait(X0, Y0 - 12, X0, Y1, T.trait, T.ep) + trait(X1, Y1, X0, Y1, T.trait, T.ep) + txt(T, X0 - 8, Y0 + 5, '100 %', 12.5, T.gris, 'end') + txt(T, X0 - 8, Y1 + 4, '0', 12.5, T.gris, 'end') + txt(T, X0 + 4, Y0 - 20, 'transmittance', 13, T.gris, 'start') + txt(T, X1, Y1 + 37, 'nombre d\u2019onde (cm⁻¹)', 13, T.gris, 'end');
      for (d = 0; d < 4; d++) { y = ''; for (i = 4000; i >= 500; i -= PAS) { y += vu[d][i] ? (vu[d][i + PAS] ? 'L' : 'M') + f1(X(i)) + ' ' + f1(Y0 + (1 - tr(B[d], i)) * (Y1 - Y0)) : ''; } if (y) { o += '<path d="' + y + '" fill="none" stroke="' + T.bandes[B[d].c] + '" stroke-width="' + T.epd + '" stroke-linejoin="round" opacity="' + (d === q ? 1 : .45) + '"/>'; } }
      z = Y0 + (1 - tt) * (Y1 - Y0); o += trait(X(s), Y0 - 8, X(s), Y1, c, T.ep, ' stroke-dasharray="4 5"') + '<circle cx="' + f1(X(s)) + '" cy="' + f1(z) + '" r="' + (3 + T.epd) + '" fill="' + c + '"/>';
      svg.innerHTML = o; et.innerHTML = s + '&nbsp;cm<sup>\u22121</sup>';
      var r = s / b.s, t = Math.abs(s - b.s) < 60 ? '<b class="ok">Résonance.</b> La liaison ' + b.n + ' vibre fortement&nbsp;: elle absorbe le rayonnement, et la transmittance s\u2019effondre.' : r > 1 ? 'Le rayonnement oscille <b>trop vite</b> pour le ressort&nbsp;: la liaison bouge à peine, et tout est transmis.' : 'Le rayonnement oscille <b>trop lentement</b>&nbsp;: la liaison le laisse passer.';
      if (t !== der) { der = t; msg.innerHTML = t; if (Math.abs(s - b.s) < 60 && T.suite) { T.suite(); } }
    }
    function regle(z) { s = z; visite(z); }
    inp.addEventListener('input', function () { auto = false; regle(-inp.value); if (CALME) { dessin(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); actif(el, 'q', q); dern = null; der = ''; visite(s); } if (b.hasAttribute('data-bal')) { dern = null; vu[q] = {}; auto = true; regle(4000); if (CALME) { regle(500); auto = false; } } dessin(); });
    actif(el, 'q', 0); visite(s); dessin();
    return { pas: function (dt) { dt = Math.min(dt, .05); var b = B[q], r = s / b.s, A = Math.min(1, .055 / Math.sqrt(Math.pow(1 - r * r, 2) + .003)), v; if (auto) { v = Math.abs(s - b.s) < 170 ? 190 : 760; regle(Math.max(500, Math.round((s - v * dt) / 1) )); inp.value = -s; if (s <= 500) { auto = false; } } amp += (A - amp) * Math.min(1, dt * 7); ph += dt * (3 + s / 330); dessin(); return true; } };
  };

  /* ------------------------------------------------------------------ spectres infrarouges simulés : [nombre d'onde, demi-largeur, profondeur, nature] */
  var SP = {
    hexane: { t: 'hexane', m: [6, 0, 0], b: [[2958, 14, 1.9, 1], [2926, 17, 2.2, 1], [2872, 13, 1.4, 1], [1467, 10, .9, 9], [1379, 8, .5, 9], [1140, 14, .06, 9], [890, 10, .07, 9], [725, 8, .3, 9]] },
    propanol: { t: 'propan-2-ol', m: [3, 'alcool', 2], b: [[3350, 115, 1.7, 0], [2972, 17, 1.9, 1], [2932, 20, .9, 1], [2884, 16, .8, 1], [1467, 14, .7, 9], [1380, 12, 1.1, 9], [1310, 22, .5, 9], [1161, 11, 1.1, 4], [1129, 10, 1, 4], [1108, 9, .6, 4], [952, 9, 1.2, 9], [817, 9, .6, 9], [650, 60, .4, 9]] },
    propanone: { t: 'propanone', m: [3, 'cet', 2], b: [[3414, 12, .06, 9], [3004, 11, .3, 1], [2965, 11, .2, 1], [2924, 13, .22, 1], [1715, 13, 3.2, 2], [1420, 14, .7, 9], [1363, 9, 1.8, 9], [1222, 9, 1.9, 9], [1093, 9, .3, 9], [902, 8, .2, 9], [530, 8, .9, 9]] },
    butanal: { t: 'butanal', m: [4, 'ald', 1], b: [[3435, 14, .07, 9], [2966, 15, 1.5, 1], [2938, 15, .8, 1], [2878, 14, .9, 1], [2824, 13, .75, 3], [2722, 13, .85, 3], [1727, 13, 3, 2], [1464, 12, .5, 9], [1411, 10, .35, 9], [1391, 9, .5, 9], [1147, 11, .5, 9], [1108, 11, .5, 9], [963, 11, .4, 9], [745, 10, .25, 9]] },
    acide: { t: 'acide éthanoïque', m: [2, 'acide', 1], b: [[3060, 210, 1.05, 5], [2935, 22, .22, 1], [2690, 60, .28, 5], [2570, 45, .22, 5], [1712, 19, 3, 2], [1413, 24, 1.1, 9], [1360, 10, .35, 9], [1294, 22, 1.8, 4], [1050, 12, .3, 9], [1014, 11, .4, 9], [935, 38, .7, 9], [628, 18, .9, 9], [482, 14, .5, 9]] }
  };
  var NAT = { 0: ['O–H', 3100, 3500, 'large et forte'], 1: ['C–H', 2800, 3000, 'juste sous 3000'], 2: ['C=O', 1650, 1760, 'forte et fine'], 3: ['C–H de –CHO', 2650, 2850, 'souvent deux bandes'], 4: ['C–O', 1050, 1450, 'dans l\u2019empreinte'], 5: ['O–H d\u2019acide', 2500, 3300, 'très large'] };
  function transm(b, s) { return Math.exp(-b.reduce(function (z, p) { var d = (s - p[0]) / p[1]; return z + p[2] * (p[1] > 50 ? Math.exp(-d * d / 1.6) : 1 / (1 + d * d)); }, 0)); }
  function courbe(b, X, Y, d) { var p = '', s; for (s = 4000; s >= 500; s -= d || 6) { p += (p ? 'L' : 'M') + f1(X(s)) + ' ' + f1(Y(transm(b, s))); } return p; }
  function axes(T, X, Y, L) {
    var o = '', i, g = T.bord === 'none' ? T.creux : T.bord; for (i = 500; i <= 4000; i += 500) { o += trait(X(i), Y(1), X(i), Y(0), g, 1) + (i % 1000 && L ? '' : txt(T, X(i), Y(0) + 18, i, 13, T.gris)); } for (i = 0; i <= 1; i += .25) { o += trait(X(4000), Y(i), X(500), Y(i), g, 1); }
    return o + txt(T, X(4000) - 8, Y(1) + 5, '100', 12.5, T.gris, 'end') + txt(T, X(4000) - 8, Y(.5) + 5, '50', 12.5, T.gris, 'end') + txt(T, X(4000) - 8, Y(0) + 4, '0', 12.5, T.gris, 'end') + txt(T, X(4000) + 2, Y(1) - 9, 'transmittance (%)', 13, T.gris, 'start') + txt(T, X(500), Y(0) + 36, 'nombre d\u2019onde (cm⁻¹)', 13, T.gris, 'end') + trait(X(4000), Y(0), X(500), Y(0), T.trait, T.ep) + trait(X(4000), Y(1), X(4000), Y(0), T.trait, T.ep);
  }
  function spectreSVG(T, b, W, H) { function X(s) { return W - 14 - (s - 500) / 3500 * (W - 62); } function Y(t) { return H - 44 - t * (H - 70); } return '<svg class="or-spec" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Spectre infrarouge">' + axes(T, X, Y, W < 500) + '<path d="' + courbe(b, X, Y) + '" fill="none" stroke="' + T.courbe + '" stroke-width="' + T.eps + '" stroke-linejoin="round"/></svg>'; }

  Or.spectre = function (el, T) {
    var K = Object.keys(SP), W = 640, H = 400, q = 1, prec = null, ban = -1, f = 1;
    el.innerHTML = choixDe(T, 'q', K.map(function (k) { return SP[k].t; })) + '<svg class="le-svg or-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Formule d\u2019une molécule et son spectre infrarouge"></svg><div class="' + T.rang + '"><span>bandes&nbsp;:</span><div class="' + T.seg + ' or-ban"></div></div><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), bx = $(el, '.or-ban'), msg = $(el, '.le-m');
    function X(s) { return W - 14 - (s - 500) / 3500 * (W - 66); } function Y(t) { return H - 46 - t * 205; }
    function liste(s) { var L = []; s.b.forEach(function (p) { if (p[3] !== 9 && L.indexOf(p[3]) < 0) { L.push(p[3]); } }); return L; }
    function charge(i, j) { prec = i === q ? prec : K[q]; if (j) { prec = null; } q = i; ban = -1; f = CALME ? 1 : 0; actif(el, 'q', q); bx.innerHTML = liste(SP[K[q]]).map(function (n) { return bouton('', 'data-b="' + n + '"', NAT[n][0]); }).join(''); maj(); }
    function maj() { var n = NAT[ban], t = SP[K[q]].t; actif(el, 'b', ban); msg.innerHTML = n ? '<b style="color:' + T.bandes[ban] + '">' + n[0] + '</b>&nbsp;: ' + { 0: 'bande <b>large et forte</b>, entre 3100 et 3500&nbsp;cm<sup>\u22121</sup>. Les ponts hydrogène l\u2019élargissent.', 1: 'bande <b>juste sous 3000&nbsp;cm<sup>\u22121</sup></b>. Presque toutes les molécules organiques la possèdent&nbsp;: elle renseigne peu.', 2: 'bande <b>fine et très forte</b> vers 1700&nbsp;cm<sup>\u22121</sup>. Impossible à manquer.', 3: 'le C–H de l\u2019aldéhyde donne souvent <b>deux petites bandes</b>, entre 2650 et 2850&nbsp;cm<sup>\u22121</sup>. La cétone ne les a pas.', 4: 'bande dans la zone 1050 à 1450&nbsp;cm<sup>\u22121</sup>, au milieu de beaucoup d\u2019autres&nbsp;: on ne s\u2019y fie pas seule.', 5: 'bande <b>très large</b>, de 2500 à 3300&nbsp;cm<sup>\u22121</sup>, qui recouvre celle des C–H.' }[ban] : 'Chaque bande vient d\u2019une liaison de la molécule. Laquelle&nbsp;?' + (prec ? ' En pointillés&nbsp;: le spectre précédent (' + SP[prec].t + ').' : ''); dessin(); if (ban === 5 && T.suite) { T.suite(); } }
    function dessin() {
      var S = SP[K[q]], P = prec && SP[prec], m = droit.apply(null, S.m), g = groupes(m)[0], ha = [], n = NAT[ban], o, B = S.b, c = T.bandes[ban];
      if (n) { if (g && (ban === 0 || ban === 5)) { ha.push([[g.o[g.o.length - 1]], T.hban[ban]]); } if (g && ban === 2) { ha.push([[g.c, g.o[0]], T.hban[2]]); } if (g && ban === 4) { ha.push([[g.c, g.o[g.o.length - 1]], T.hban[4]]); } if (ban === 3) { ha.push([[g.c], T.hban[3]]); } if (ban === 1) { ha = m.a.map(function (p, i) { return p.e === 'C' && nH(m, i) && !(g && g.f === 'ald' && i === g.c) ? [[i], T.hban[1]] : null; }).filter(Boolean); } }
      o = plan(T, m, { x: W / 2, y: 58, u: 82, v: 54, z: 21, ha: ha, reg: 1 });
      if (n) { o += '<rect x="' + f1(X(n[2])) + '" y="' + Y(1) + '" width="' + f1(X(n[1]) - X(n[2])) + '" height="205" fill="' + T.hban[ban] + '"/>'; }
      o += axes(T, X, Y); if (P) { o += '<path d="' + courbe(P.b, X, Y) + '" fill="none" stroke="' + T.gris + '" stroke-width="' + T.ep + '" stroke-dasharray="3 5" opacity=".75"/>'; if (f < 1) { B = P.b.map(function (p) { return [p[0], p[1], p[2] * (1 - f), 9]; }).concat(S.b.map(function (p) { return [p[0], p[1], p[2] * f, 9]; })); } }
      o += '<path d="' + courbe(B, X, Y) + '" fill="none" stroke="' + T.courbe + '" stroke-width="' + T.epd + '" stroke-linejoin="round"/>';
      if (n) { o += '<path d="' + (function () { var p = '', s; for (s = n[2]; s >= n[1]; s -= 6) { p += (p ? 'L' : 'M') + f1(X(s)) + ' ' + f1(Y(transm(B, s))); } return p; })() + '" fill="none" stroke="' + c + '" stroke-width="' + (T.epd * 1.7) + '" stroke-linejoin="round"/>'; }
      svg.innerHTML = o;
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (b.hasAttribute('data-q')) { charge(+b.getAttribute('data-q')); if (T.reveil) { T.reveil(); } } if (b.hasAttribute('data-b')) { ban = ban === +b.getAttribute('data-b') ? -1 : +b.getAttribute('data-b'); maj(); } });
    charge(1, 1); f = 1; dessin(); return { pas: function (dt) { if (f < 1) { f = Math.min(1, f + dt * 1.3); dessin(); } return true; } };
  };

  /* habillage : aplats, traits épais */
  var T = { W: function () { return 620; }, txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', tige: '#dff1fa', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.8, eps: 3, epd: 3.6, gras: 800, police: 'Nunito, sans-serif', dbl: 8, lien: '#dff1fa', elien: 3, cat: { C: '#fff8e8', O: '#ff9d8c', H: '#dff1fa', R: '#d3b8ff', _: '#fff' }, rno: 10.5, rad: '#8fcdff', surno: '#17242b',
    hrad: '#2f7fc0', hsuf: '#b8443a', hpre: '#3f8a45', courbe: '#fff8e8', ir: '#ffb86b',
    bandes: { 0: '#8fcdff', 1: '#dfe6ea', 2: '#ff8f7d', 3: '#a8e67a', 4: '#d3b8ff', 5: '#6fe0dc' }, hban: { 0: '#62baff66', 1: '#dfe6ea44', 2: '#ff7a6677', 3: '#9be86a66', 4: '#c9a6ff66', 5: '#46cfca66' },
    at: { C: ['#5c6e73', '#17242b', '#fff8e8'], H: ['#fff8e8', '#17242b', '#17242b'], O: ['#ff7a66', '#17242b', '#17242b'] },
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true }, A = {
    dessiner: function (el) { return Or.atelier(el, T, { cibles: [[3, 'cet', 2], [4, 'ald', 1, [[2, 1]]], [4, 'alcool', 2, [[3, 1]]], [5, 'acide', 1, [[3, 1]]]].map(function (x) { return droit.apply(null, x); }) }); }
  };
  ['atelier', 'dessiner', 'nommer', 'vibre', 'spectre'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'or-' + nom); inst.s.a = A[nom] ? A[nom](el) : Or[nom](el, T); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
