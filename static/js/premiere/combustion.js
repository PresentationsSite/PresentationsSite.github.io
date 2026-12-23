/*
 * Présentation « Combustions » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "combustion" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   ajuster    ajuster l'équation d'une combustion en comptant les atomes des deux côtés
 *   air        dix molécules de méthane et de moins en moins de dioxygène : CO2, puis CO, puis suie
 *   canette    pouvoir calorifique mesuré avec une canette nue, avec un écran, dans un calorimètre
 *   energie    liaisons rompues puis formées une à une, et niveau d'énergie du système
 *
 * Énergies de liaison dans EL ; molécules dans MO.
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/combustion.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Combustions : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Cb = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function bouton(c, d, t) { return '<button type="button" class="' + c + '" ' + d + '>' + t + '</button>'; }
  function f1(x) { return x.toFixed(1); }
  function txt(T, x, y, s, z, c, a, o) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (T.zt ? f1(z * T.zt) : z) + '" fill="' + (c || T.txt) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + T.gras + '"' + (o || '') + '>' + s + '</text>'; }
  function trait(x1, y1, x2, y2, c, w, o) { return '<path d="M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (o || '') + '/>'; }
  function fleche(x1, y1, x2, y2, c, w) { var d = Math.hypot(x2 - x1, y2 - y1), u, v, L = 4 + w * 2.6; if (d < L) { return ''; } u = (x2 - x1) / d; v = (y2 - y1) / d; return trait(x1, y1, x2 - u * L * .8, y2 - v * L * .8, c, w) + '<path d="M' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 - u * L - v * L * .5) + ' ' + f1(y2 - v * L + u * L * .5) + 'L' + f1(x2 - u * L + v * L * .5) + ' ' + f1(y2 - v * L - u * L * .5) + 'Z" fill="' + c + '"/>'; }

  function borne(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = borne(x); return x * x * (3 - 2 * x); }
  function normale() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.28318 * Math.random()); }
  function actif(el, a, v) { $$(el, '[data-' + a + ']').forEach(function (x) { var on = x.getAttribute('data-' + a) === String(v); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); }
  function choixDe(T, a, L) { return '<div class="' + T.seg + '">' + L.map(function (x, i) { return bouton('', 'data-' + a + '="' + i + '"', x); }).join('') + '</div>'; }

  function chem(d, f, s, w, o) { return '<path d="' + d + '" fill="' + f + '" stroke="' + s + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"' + (o || '') + '/>'; }
  function boite(x, y, w, h, f, s, e, r) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(Math.max(0, w)) + '" height="' + f1(Math.max(0, h)) + '" rx="' + (r || 0) + '" fill="' + f + '" stroke="' + (s || 'none') + '" stroke-width="' + (e || 0) + '"/>'; }
  function rond(x, y, r, f, s, e) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + e + '"' : '') + '/>'; }
  /* flamme de base (x, y), de hauteur h ; c : couleurs, de l'extérieur vers l'intérieur */
  function flamme(x, y, h, c, v) { v = v || 0; return c.map(function (k, i) { var H = h * [1, .68, .36][i], l = H * [.27, .29, .33][i], p = v * H * .12; return '<path d="M' + f1(x) + ' ' + f1(y) + 'C' + f1(x - l * 1.5) + ' ' + f1(y) + ' ' + f1(x - l * 1.2) + ' ' + f1(y - H * .42) + ' ' + f1(x + p) + ' ' + f1(y - H) + 'C' + f1(x + l * 1.2) + ' ' + f1(y - H * .42) + ' ' + f1(x + l * 1.5) + ' ' + f1(y) + ' ' + f1(x) + ' ' + f1(y) + 'Z" fill="' + k + '"/>'; }).join(''); }

  /* écran étroit : la moitié droite du dessin passe sous la gauche */
  function pose2(svg, large, g, d, W, H, dx, dy, w, h) { svg.setAttribute('viewBox', '0 0 ' + (large ? W + ' ' + H : w + ' ' + h)); svg.innerHTML = g + (large ? d : '<g transform="translate(' + dx + ' ' + dy + ')">' + d + '</g>'); }
  function estLarge(el) { return !el.clientWidth || el.clientWidth > 480; }

  /* ------------------------------------------------------------------ molécules : atomes [élément, x, y], liaisons [i, j, ordre, type] ; unité ≈ rayon d'un atome d'hydrogène */
  var MO = {
    H2: { a: [['H', -9, 0], ['H', 9, 0]], b: [[0, 1, 1, 'H–H']] },
    O2: { a: [['O', -14, 0], ['O', 14, 0]], b: [[0, 1, 2, 'O=O']] },
    H2O: { a: [['O', 0, -4], ['H', -18, 9], ['H', 18, 9]], b: [[0, 1, 1, 'O–H'], [0, 2, 1, 'O–H']] },
    CO2: { a: [['C', 0, 0], ['O', -29, 0], ['O', 29, 0]], b: [[0, 1, 2, 'C=O'], [0, 2, 2, 'C=O']] },
    CO: { a: [['C', -14, 0], ['O', 14, 0]], b: [[0, 1, 3, 'C≡O']] },
    C: { a: [['C', 0, 0]], b: [] },
    CH4: { a: [['C', 0, 0], ['H', -25, 0], ['H', 25, 0], ['H', 0, -25], ['H', 0, 25]], b: [[0, 1, 1, 'C–H'], [0, 2, 1, 'C–H'], [0, 3, 1, 'C–H'], [0, 4, 1, 'C–H']] },
    CH4O: chaine(1, 1), C2H6O: chaine(2, 1), C3H8: chaine(3, 0), C4H10: chaine(4, 0), C8H18: chaine(8, 0)
  };
  function chaine(n, ol) {   /* alcane linéaire, ou alcool en bout de chaîne */
    var m = { a: [], b: [] }, i, L = 30, x0 = -(n - 1 + (ol ? 1.5 : 0)) * L / 2, h; function H(j, x, y, t) { m.a.push(['H', x, y]); m.b.push([j, m.a.length - 1, 1, t]); }
    for (i = 0; i < n; i++) { m.a.push(['C', x0 + i * L, 0]); if (i) { m.b.push([i - 1, i, 1, 'C–C']); } } if (ol) { m.a.push(['O', x0 + n * L, 0]); m.b.push([n - 1, n, 1, 'C–O']); }
    for (i = 0; i < n; i++) { h = x0 + i * L; H(i, h, -25, 'C–H'); H(i, h, 25, 'C–H'); } H(0, x0 - 25, 0, 'C–H'); if (ol) { H(n, x0 + n * L + 23, -9, 'O–H'); } else { H(n - 1, x0 + (n - 1) * L + 25, 0, 'C–H'); } return m;
  }
  var RA = { H: 8.5, C: 12.5, O: 12 };
  function atome(T, e, x, y, k, o) { k = k || 1; var r = RA[e] * k; return '<g' + (o === undefined ? '' : ' opacity="' + o + '"') + '>' + rond(x, y, f1(r), T['c' + e], T.cT, T.ep) + (k > .75 ? '<text x="' + f1(x) + '" y="' + f1(y + r * .42) + '" font-size="' + f1(r * 1.15) + '" font-weight="700" text-anchor="middle" fill="' + (e === 'H' ? T.cT : '#fff') + '">' + e + '</text>' : '') + '</g>'; }
  function lien(T, x1, y1, x2, y2, n, k) { var d = Math.hypot(x2 - x1, y2 - y1) || 1, u = -(y2 - y1) / d, v = (x2 - x1) / d, i, s = '', e; for (i = 0; i < n; i++) { e = (i - (n - 1) / 2) * 5.5 * k; s += trait(x1 + u * e, y1 + v * e, x2 + u * e, y2 + v * e, T.txt, f1(T.eps * 1.5 * k)); } return s; }
  function molecule(T, n, x, y, k) { k = k || 1; var m = MO[n]; return m.b.map(function (l) { var p = m.a[l[0]], q = m.a[l[1]]; return lien(T, x + p[1] * k, y + p[2] * k, x + q[1] * k, y + q[2] * k, l[2], k); }).join('') + m.a.map(function (a) { return atome(T, a[0], x + a[1] * k, y + a[2] * k, k); }).join(''); }

  /* énergies de liaison, en kJ/mol */
  var EL = { 'H–H': 436, 'C–H': 412, 'C–C': 346, 'C–O': 351, 'O–H': 464, 'O=O': 502, 'C=O': 795 };
  function somme(L) { var s = 0; L.forEach(function (z) { MO[z[0]].b.forEach(function (l) { s += z[1] * EL[l[3]]; }); }); return s; }
  function bilan(r, p) { return somme(r) - somme(p); }

  /* ------------------------------------------------------------------ rompre, former : chaque liaison rompue fait monter l'énergie, chaque liaison formée la fait descendre */
  var RX = [
    { n: 'méthane', r: [['CH4', 70, 110], ['O2', 205, 80], ['O2', 205, 150]], p: [['CO2', 95, 95], ['H2O', 215, 70], ['H2O', 215, 150]], e: 'CH<sub>4</sub> + 2 O<sub>2</sub> \u2192 CO<sub>2</sub> + 2 H<sub>2</sub>O' },
    { n: 'dihydrogène', r: [['H2', 80, 75], ['H2', 80, 145], ['O2', 205, 110]], p: [['H2O', 95, 110], ['H2O', 215, 110]], e: '2 H<sub>2</sub> + O<sub>2</sub> \u2192 2 H<sub>2</sub>O' },
    { n: 'éthanol', r: [['C2H6O', 95, 110], ['O2', 250, 55], ['O2', 250, 110], ['O2', 250, 165]], p: [['CO2', 75, 65], ['CO2', 75, 150], ['H2O', 185, 45], ['H2O', 240, 110], ['H2O', 185, 175]], e: 'C<sub>2</sub>H<sub>6</sub>O + 3 O<sub>2</sub> \u2192 2 CO<sub>2</sub> + 3 H<sub>2</sub>O' }];
  function deploie(L) { var a = [], b = []; L.forEach(function (z) { var o = a.length; MO[z[0]].a.forEach(function (t) { a.push([t[0], z[1] + t[1], z[2] + t[2], z[1] + t[1] * (z[0] === 'C2H6O' ? 1.2 : 1.7), z[2] + t[2] * (z[0] === 'C2H6O' ? 1.5 : 1.7)]); }); MO[z[0]].b.forEach(function (l) { b.push([l[0] + o, l[1] + o, l[2], l[3]]); }); }); return { a: a, b: b }; }
  Cb.energie = function (el, T) {
    var W = 700, H = 400, q = 0, R, P, map, A, k, va, att, E, Ea, Em, der;
    el.innerHTML = choixDe(T, 'q', RX.map(function (r) { return r.n; })) + '<p class="cb-eq"></p><svg class="le-svg cb-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Molécules dont les liaisons sont rompues puis reformées, et axe des énergies"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-pas', 'Rompre une liaison') + bouton(T.bt, 'data-auto', 'Tout dérouler') + bouton(T.bt, 'data-raz', 'Recommencer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), eq = $(el, '.cb-eq'), bp = $(el, '[data-pas]'), ba = $(el, '[data-auto]');
    function raz() {
      R = deploie(RX[q].r); P = deploie(RX[q].p); map = {}; var pris = {}; k = 0; va = false; att = 0; der = '';
      A = R.a.map(function (a) { var j; for (j = 0; j < P.a.length; j++) { if (!pris[j] && P.a[j][0] === a[0]) { pris[j] = 1; break; } } return { e: a[0], x: a[1], y: a[2], r: [a[1], a[2]], s: [a[3], a[4]], p: [P.a[j][1], P.a[j][2]], j: j }; });
      A.forEach(function (a, i) { map[a.j] = i; }); P.b = P.b.map(function (l) { return [map[l[0]], map[l[1]], l[2], l[3]]; });
      Em = [0]; R.b.forEach(function (l) { Em.push(Em[Em.length - 1] + EL[l[3]]); }); P.b.forEach(function (l) { Em.push(Em[Em.length - 1] - EL[l[3]]); }); Ea = 0; actif(el, 'q', q); eq.innerHTML = RX[q].e; dessin();
    }
    function avance() { if (k < Em.length - 1) { k++; if (k === Em.length - 1) { va = false; if (T.suite) { T.suite(); } } } }
    function pas(dt) {
      if (va) { att += dt; if (att > .42) { att = 0; avance(); } } var nR = R.b.length;
      A.forEach(function (a, i) { var lie = R.b.some(function (l, z) { return z >= k && (l[0] === i || l[1] === i); }), fo = P.b.some(function (l, z) { return z < k - nR && (l[0] === i || l[1] === i); }), c = fo ? a.p : lie ? a.r : a.s, f = 1 - Math.exp(-7 * dt); a.x += (c[0] - a.x) * f; a.y += (c[1] - a.y) * f; });
      Ea += (Em[k] - Ea) * (1 - Math.exp(-7 * dt)); dessin(); return true;
    }
    function dessin() {
      var nR = R.b.length, nT = Em.length - 1, b = '', mx = Em[nR], mn = Em[nT], Y = function (e) { return 40 + (mx - e) / (mx - mn) * 316; }, i, x0 = 372;
      b += boite(6, 14, 296, 226, T.creux, 'none', 0, 16);
      R.b.forEach(function (l, z) { if (z >= k) { b += lien(T, A[l[0]].x, A[l[0]].y + 14, A[l[1]].x, A[l[1]].y + 14, l[2], 1); } }); P.b.forEach(function (l, z) { if (z < k - nR) { b += lien(T, A[l[0]].x, A[l[0]].y + 14, A[l[1]].x, A[l[1]].y + 14, l[2], 1); } }); A.forEach(function (a) { b += atome(T, a.e, a.x, a.y + 14, 1); });
      var dep = Em[Math.min(k, nR)], rec = k > nR ? Em[nR] - Em[k] : 0; b += txt(T, 14, 282, 'pour rompre', 15, T.a, 'start') + txt(T, 300, 282, dep + ' kJ', 17, T.a, 'end') + boite(14, 291, 286 * dep / (mx - mn), 13, T.fa, 'none', 0, 4) + txt(T, 14, 336, 'en formant', 15, T.rouge, 'start') + txt(T, 300, 336, rec + ' kJ', 17, T.rouge, 'end') + boite(14, 345, 286 * rec / (mx - mn), 13, T.rouge, 'none', 0, 4);
      var g0 = b; b = ''; b += fleche(x0 - 20, 376, x0 - 20, 14, T.trait, T.eps) + txt(T, x0 - 10, 20, 'énergie', 14, T.gris, 'start');
      b += trait(x0, Y(0), 690, Y(0), T.trait, T.ep, ' stroke-dasharray="4 5"') + trait(x0, Y(0), x0 + 78, Y(0), T.txt, T.epd * 1.3) + txt(T, x0 + 39, Y(0) + 21, 'réactifs', 14, T.txt);
      if (k >= nR) { b += trait(x0 + 96, Y(mx), x0 + 196, Y(mx), T.txt, T.epd * 1.3) + txt(T, x0 + 146, Y(mx) - 10, 'atomes séparés', 14, T.txt); }
      if (k === nT) { b += trait(x0 + 214, Y(mn), x0 + 318, Y(mn), T.txt, T.epd * 1.3) + txt(T, x0 + 266, Y(mn) + 20, 'produits', 14, T.txt); if (Math.abs(Ea - mn) < 60) { b += fleche(x0 + 312, Y(0), x0 + 312, Y(mn) - 2, T.b, T.epd) + txt(T, x0 + 304, (Y(0) + Y(mn)) / 2 + 6, (mn > 0 ? '+' : '\u2212') + Math.abs(mn) + ' kJ', 17, T.b, 'end'); } }
      for (i = 1; i <= Math.min(k, nR); i++) { b += boite(x0 + 78, Y(Em[i]) + 1, 14, Y(Em[i - 1]) - Y(Em[i]) - 2, T.a, 'none', 0, 3); } for (i = nR + 1; i <= k; i++) { b += boite(x0 + 199, Y(Em[i - 1]) + 1, 14, Y(Em[i]) - Y(Em[i - 1]) - 2, T.rouge, 'none', 0, 3); }
      b += rond(k <= nR ? x0 + 85 : x0 + 206, Y(Ea), 8, T.vif, T.txt, T.ep); pose2(svg, estLarge(el), g0, b, W, H, -340, 372, 362, 764);
      var l = k && k <= nR ? R.b[k - 1] : k ? P.b[k - nR - 1] : null, s = !k ? 'Trois sortes d\u2019atomes, des liaisons à rompre&nbsp;: les réactifs sont intacts.' : k < nR ? 'Rompre une liaison ' + l[3] + ' <b style="color:' + T.a + '">coûte</b> de l\u2019énergie&nbsp;: + ' + EL[l[3]] + '&nbsp;kJ par mole.' : k === nR ? 'Toutes les liaisons sont rompues. On a dépensé <b style="color:' + T.a + '">' + mx + '&nbsp;kJ</b>, et rien gagné.' : k < nT ? 'Former une liaison ' + l[3] + ' <b style="color:' + T.rouge + '">libère</b> de l\u2019énergie&nbsp;: \u2212 ' + EL[l[3]] + '&nbsp;kJ par mole.' : 'Bilan&nbsp;: ' + mx + ' \u2212 ' + (mx - mn) + ' = <b style="color:' + T.b + '">\u2212' + -mn + '&nbsp;kJ</b>. Les liaisons formées sont plus solides que les liaisons rompues.';
      if (q === 1 && !k) { s = 'Deux sortes d\u2019atomes, des liaisons à rompre&nbsp;: les réactifs sont intacts.'; }
      if (s !== der) { der = s; msg.innerHTML = s; bp.textContent = k < nR ? 'Rompre une liaison' : 'Former une liaison'; bp.disabled = ba.disabled = k === nT; }
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); raz(); } if (b.hasAttribute('data-pas')) { va = false; avance(); } if (b.hasAttribute('data-auto')) { va = true; att = 1; } if (b.hasAttribute('data-raz')) { raz(); } if (T.reveil) { T.reveil(); } });
    raz(); return { pas: pas, etat: function () { return RX[q].n + ' ' + Em[Em.length - 1] + ' k=' + k; } };
  };

  /* ------------------------------------------------------------------ ajuster une équation : autant d'atomes de chaque sorte des deux côtés */
  var EQ = [['CH4', 'méthane', 1, 2, 1, 2], ['C3H8', 'propane', 1, 5, 3, 4], ['C2H6O', 'éthanol', 1, 3, 2, 3], ['CH4O', 'méthanol', 2, 3, 2, 4], ['C4H10', 'butane', 2, 13, 8, 10]];
  function compte(n) { var c = { C: 0, H: 0, O: 0 }; MO[n].a.forEach(function (a) { c[a[0]]++; }); return c; }
  Cb.ajuster = function (el, T) {
    var W = 700, H = 330, q = 0, c, der, X = [95, 262, 440, 610], ok;
    el.innerHTML = choixDe(T, 'q', EQ.map(function (e) { return e[1]; })) + '<div class="cb-coefs">' + [0, 1, 2, 3].map(function (i) { return '<span class="cb-c">' + bouton('', 'data-m="' + i + '" aria-label="diminuer"', '\u2212') + '<b data-v="' + i + '">1</b>' + bouton('', 'data-p="' + i + '" aria-label="augmenter"', '+') + '<span data-f="' + i + '"></span></span>' + ['<span class="cb-op">+</span>', '<span class="cb-op">\u2192</span>', '<span class="cb-op">+</span>', ''][i]; }).join('') + '</div><svg class="le-svg cb-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Molécules et décompte des atomes de part et d\u2019autre de la flèche"></svg><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function raz() { c = [1, 1, 1, 1]; der = ''; ok = false; actif(el, 'q', q); [EQ[q][0], 'O2', 'CO2', 'H2O'].forEach(function (n, i) { $(el, '[data-f="' + i + '"]').innerHTML = fh(n); }); dessin(); }
    function dessin() {
      var N = [EQ[q][0], 'O2', 'CO2', 'H2O'], b = '', D = N.map(compte), G = {}, bon = true, L = estLarge(el), m0 = L ? 350 : 195, lg = L ? 276 : 136, w = L ? 700 : 390; svg.setAttribute('viewBox', '0 0 ' + w + ' ' + H); N.forEach(function (n, i) { $(el, '[data-v="' + i + '"]').textContent = c[i]; b += L ? molecule(T, n, n === 'C4H10' ? 80 : X[i], 62, n === 'C4H10' ? .95 : 1.1) : molecule(T, n, [58, 154, 256, 350][i], 62, MO[n].a.length > 8 ? .66 : .78); });
      b += txt(T, L ? 178 : 121, 68, '+', L ? 24 : 18, T.gris) + fleche(L ? 330 : 184, 62, L ? 366 : 212, 62, T.txt, T.epd) + txt(T, L ? 536 : 310, 68, '+', L ? 24 : 18, T.gris);
      ['C', 'H', 'O'].forEach(function (e, i) {
        var g = c[0] * D[0][e] + c[1] * D[1][e], d = c[2] * D[2][e] + c[3] * D[3][e], y = 158 + 62 * i, m = g === d, j, p = Math.min(11.4, lg / Math.max(g, d)); G[e] = [g, d]; bon = bon && m;
        b += boite(4, y - 25, w - 8, 50, m ? (T.surno === '#fff' ? '#ECFDF5' : '#9be86a33') : T.creux, 'none', 0, 12) + atome(T, e, m0, y, 1.15) + txt(T, m0 - 30, y + 6, g, 19, m ? T.ok : T.txt) + txt(T, m0 + 30, y + 6, d, 19, m ? T.ok : T.txt);
        for (j = 0; j < g; j++) { b += rond(m0 - 54 - j * p, y, f1(Math.min(5, p * .44)), T['c' + e], T.cT, T.ep * .7); } for (j = 0; j < d; j++) { b += rond(m0 + 54 + j * p, y, f1(Math.min(5, p * .44)), T['c' + e], T.cT, T.ep * .7); }
      });
      svg.innerHTML = b; var r = EQ[q].slice(2), s = c.join() === r.join(), l = ['C', 'H', 'O'].filter(function (e) { return G[e][0] !== G[e][1]; })[0], t = s ? '<b class="ok">Équation ajustée&nbsp;!</b> Chaque atome de départ se retrouve à l\u2019arrivée.' : bon ? 'Les atomes se conservent, mais on peut diviser tous les coefficients.' : l === 'C' ? 'Commencer par le <b>carbone</b>&nbsp;: chaque atome C donne une molécule ' + fh('CO2') + '.' : l === 'H' ? 'Au tour de l\u2019<b>hydrogène</b>&nbsp;: deux atomes H donnent une molécule ' + fh('H2O') + '.' : 'Finir par l\u2019<b>oxygène</b>&nbsp;: on ajuste avec ' + fh('O2') + ', qui ne contient rien d\u2019autre.' + (q > 2 && c[0] === 1 ? ' Un nombre impair&nbsp;? Doubler toute l\u2019équation.' : '');
      if (s && !ok && T.suite) { T.suite(); } ok = s; if (t !== der) { der = t; msg.innerHTML = t; }
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'), i; if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); raz(); return; } if (b.hasAttribute('data-m')) { i = +b.getAttribute('data-m'); c[i] = Math.max(1, c[i] - 1); } if (b.hasAttribute('data-p')) { i = +b.getAttribute('data-p'); c[i] = Math.min(16, c[i] + 1); } dessin(); });
    raz(); return { pas: function () { return true; }, etat: function () { return c.join(); } };
  };

  /* ------------------------------------------------------------------ manque d'air : devenir de dix molécules de méthane selon le nombre de molécules de dioxygène */
  function devenir(n) { return n >= 20 ? { CO2: 10, CO: 0, C: 0, O2: n - 20 } : n >= 15 ? { CO2: 2 * n - 30, CO: 40 - 2 * n, C: 0, O2: 0 } : { CO2: 0, CO: 2 * n - 20, C: 30 - 2 * n, O2: 0 }; }
  Cb.air = function (el, T) {
    var W = 680, H = 380, n = 20, t = 0, der = '', S = [], vu = {};
    el.innerHTML = '<svg class="le-svg cb-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Bec de gaz dont l\u2019arrivée d\u2019air est réglable, et produits de la combustion"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span></span><input type="range" min="10" max="24" step="1" value="20"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input'), et = $(el, '.le-cur span');
    function pas(dt) { t += dt; var d = devenir(n); if (d.C && Math.random() < dt * d.C * 1.2) { S.push({ x: 130 + normale() * 8, y: 60, r: 2 + Math.random() * 3 }); } S.forEach(function (s) { s.y -= 32 * dt; s.x += Math.sin(t * 3 + s.r * 9) * 14 * dt; s.r += dt * .8; }); S = S.filter(function (s) { return s.y > 6; }); dessin(d); return true; }
    function dessin(d) {
      var b = '', j = borne((20 - n) / 6), v = Math.sin(t * 9) * (.2 + j) * .5 + Math.sin(t * 23) * .2 * j, h = 130 + 62 * j, o = borne((n - 10) / 14);
      b += flamme(130, 246, h, [T.fl3, T.eaufl, T.fa], v) + (j ? flamme(130, 246, h * (.4 + .62 * j), [T.fl2, T.fl1, T.fl1], v) : ''); S.forEach(function (s) { b += rond(s.x, s.y, f1(s.r), T.cC); });
      b += boite(117, 246, 26, 92, T.metal, T.vtr, T.ep, 3) + boite(111, 300, 38, 26, T.metal, T.vtr, T.ep, 3) + boite(119, 306, 22 * o + 1, 14, T.sombre, 'none', 0, 2) + chem('M70 352Q74 338 104 338H156Q186 338 190 352Z', T.metal, T.vtr, T.ep) + chem('M186 345H232', 'none', T.tuyau, T.epd * 4);
      b += fleche(62, 313, 106, 313, T.a, f1(1 + o * 4)) + txt(T, 58, 318, 'air', 15, T.a, 'end') + txt(T, 218, 332, 'méthane', 14, T.gris);
      var g0 = b; b = '';
      [['CO2', d.CO2], ['H2O', 20], ['CO', d.CO], ['C', d.C]].forEach(function (z, i) {
        var y = 58 + 84 * i, k, g = T.surno === '#fff' ? ['#F1F5F9', '#F1F5F9', '#FEE2E2', '#E2E8F0'] : ['#ffffff1c', '#ffffff1c', '#ff5a4a44', '#0000003a']; b += boite(300, y - 36, 372, 72, z[1] ? g[i] : 'none', T.bord === 'none' ? '#ffffff2b' : T.bord, T.ep, 12) + '<g opacity="' + (z[1] ? 1 : .35) + '">' + txt(T, 330, y + 7, z[1], 20, i > 1 && z[1] ? T.ko : T.txt) + '</g>';
        for (k = 0; k < z[1]; k++) { b += molecule(T, z[0], 376 + (k % 10) * 29.5, y + (z[1] > 10 ? (k < 10 ? -15 : 15) : 0), z[0] === 'C' ? .8 : .36); } if (!z[1]) { b += txt(T, 380, y + 6, ['dioxyde de carbone', '', 'monoxyde de carbone', 'carbone (suie)'][i] + '\u00a0: aucun', 14, T.gris, 'start'); }
      });
      pose2(svg, estLarge(el), g0, b, W, H, -294, 356, 384, 730); et.innerHTML = 'air&nbsp;: ' + n + ' ' + fh('O2');
      var s = n >= 20 ? '<b class="ok">Combustion complète.</b> Dix ' + fh('CH4') + ' et vingt ' + fh('O2') + '&nbsp;: une flamme <b style="color:' + T.a + '">bleue</b>, du ' + fh('CO2') + ' et de l\u2019eau.' : n >= 15 ? '<b class="ko">Combustion incomplète.</b> Certains atomes de carbone n\u2019ont trouvé qu\u2019un atome d\u2019oxygène&nbsp;: c\u2019est le monoxyde de carbone CO, invisible, inodore et mortel.' : '<b class="ko">Presque pas d\u2019air.</b> Des atomes de carbone restent seuls&nbsp;: la suie. Chauffée, elle rend la flamme <b style="color:' + T.b + '">jaune</b>, et noircit les murs.';
      if (s !== der) { der = s; msg.innerHTML = s; }
    }
    r.addEventListener('input', function () { n = +r.value; vu[n > 19 ? 2 : n > 14 ? 1 : 0] = 1; if (vu[1] && T.suite) { T.suite(); } if (T.reveil) { T.reveil(); } });
    pas(0); return { pas: pas, etat: function () { return n + ' ' + JSON.stringify(devenir(n)); } };
  };

  /* ------------------------------------------------------------------ mesurer un pouvoir calorifique : chauffer 200 g d'eau, peser ce qui a brûlé */
  Cb.canette = function (el, T) {
    var FU = [['éthanol', 27, 1.1], ['paraffine (bougie)', 43, .8], ['noix', 29, .7]], MT = [['canette nue', .34], ['avec un écran', .58], ['calorimètre', .96]], W = 700, H = 400, q = 0, m = 0, v = false, dm, th, t = 0, C = [], D = [], der, M = 200, L = {};
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'q', FU.map(function (f) { return f[0]; })) + choixDe(T, 'm', MT.map(function (f) { return f[0]; })) + '</div><svg class="le-svg cb-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Combustible brûlant sous une canette d\u2019eau, thermomètre, balance et pouvoir calorifique obtenu"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-go', 'Allumer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), go = $(el, '[data-go]');
    function raz() { dm = 0; th = 20; v = false; C = []; der = ''; actif(el, 'q', q); actif(el, 'm', m); dessin(); }
    function Qu() { return M * 4.18 * (th - 20) / 1000; }
    function pas(dt) {
      t += dt; if (v) { var P = 7 * FU[q][2]; dm += P * dt / FU[q][1]; th += P * dt * MT[m][1] * 1000 / (M * 4.18); if (th >= 50) { th = 50; v = false; L[q + '-' + m] = Qu() / dm; if (T.suite) { T.suite(); } }
        if (Math.random() < dt * 26) { var p = Math.random() < MT[m][1]; C.push({ x: 150 + normale() * 9, y: 292, u: p ? normale() * 10 : (Math.random() < .5 ? -1 : 1) * (40 + Math.random() * 40), p: p }); } }
      C.forEach(function (c) { if (!c.p && m === 1 && Math.abs(c.x - 150) > 78) { c.u *= -.2; } if (!c.p && m === 2 && Math.abs(c.x - 150) > 60) { c.u *= -.5; } c.x += c.u * dt; c.y -= (c.p ? 62 : 56) * dt; }); C = C.filter(function (c) { return c.y > (c.p ? 150 + 40 * Math.abs(c.u) / 10 : 30) && c.x > 8 && c.x < 296; }); dessin(); return true;
    }
    function dessin() {
      var b = '', x = 150, PC = dm ? Qu() / dm : 0, i, Y = function (z) { return 340 - z * 5.6; };
      if (m === 1) { b += chem('M62 330V120M238 330V120', 'none', T.metal, T.epd * 3) + txt(T, 62, 108, 'écran', 14, T.gris); } if (m === 2) { b += chem('M50 336V98H250V336Z', T.creux, T.vtr, T.epd * 1.4) + txt(T, 50, 90, 'isolant', 14, T.gris, 'start'); }
      b += boite(x - 38, 142 + 24, 76, 74, T.liq, 'none', 0, 4) + chem('M' + (x - 38) + ' 104V232Q' + (x - 38) + ' 240 ' + (x - 30) + ' 240H' + (x + 30) + 'Q' + (x + 38) + ' 240 ' + (x + 38) + ' 232V104', 'none', T.vtr, T.epd * 1.2);
      b += boite(x + 8, 60, 8, 160, T.fond, T.vtr, T.ep, 4) + boite(x + 10.2, 216 - (th - 20) * 3.3 - 40, 3.6, (th - 20) * 3.3 + 40, T.rouge, 'none', 0, 1.5) + rond(x + 12, 216, 6, T.rouge) + txt(T, x + 24, 78, dec(th, 1) + ' °C', 17, T.rouge, 'start');
      C.forEach(function (c) { b += rond(c.x, c.y, 3, c.p ? T.fl2 : T.fl1); }); if (v) { b += flamme(x, 300, 52, [T.fl2, T.fl1, T.fl3], Math.sin(t * 11) * .5); }
      b += q === 0 ? chem('M' + (x - 26) + ' 330L' + (x - 22) + ' 312H' + (x + 22) + 'L' + (x + 26) + ' 330Z', T.liq, T.vtr, T.ep) + boite(x - 6, 302, 12, 11, T.papier, T.vtr, T.ep, 2) : q === 1 ? boite(x - 20, 306, 40, 24, T.papier, T.vtr, T.ep, 3) + trait(x, 306, x, 298, T.cT, T.eps) : '<ellipse cx="' + x + '" cy="315" rx="21" ry="14" fill="#B4764A" stroke="' + T.cT + '" stroke-width="' + T.ep + '"/>' + chem('M' + (x - 12) + ' 311Q' + (x - 4) + ' 320 ' + x + ' 311T' + (x + 13) + ' 312', 'none', T.cT, T.ep);
      b += boite(x - 62, 336, 124, 34, T.metal, T.vtr, T.ep, 7) + boite(x - 40, 342, 80, 22, T.cT, 'none', 0, 4) + txt(T, x, 359, '\u2212' + dec(dm, 2) + ' g', 16, '#9be86a');
      var g0 = b; b = ''; b += txt(T, 322, 44, 'énergie reçue par l\u2019eau', 15, T.gris, 'start') + txt(T, 322, 68, dec(Qu(), 1) + ' kJ', 21, T.a, 'start') + txt(T, 322, 116, 'masse brûlée', 15, T.gris, 'start') + txt(T, 322, 140, dec(dm, 2) + ' g', 21, T.txt, 'start') + txt(T, 322, 188, 'rapport des deux', 15, T.gris, 'start') + txt(T, 322, 214, dm ? dec(PC, 0) + ' kJ/g' : '\u2014', 23, T.b, 'start') + (dm ? txt(T, 322, 238, '= ' + dec(PC, 0) + ' MJ/kg', 15, T.b, 'start') : '');
      b += trait(520, Y(0), 694, Y(0), T.trait, T.eps) + txt(T, 607, 372, 'pouvoir calorifique', 14, T.gris) + txt(T, 607, 390, '(MJ/kg)', 14, T.gris); b += boite(616, Y(FU[q][1]), 62, FU[q][1] * 5.6, T.fb, T.b, T.ep, 5) + txt(T, 647, Y(FU[q][1]) - 9, FU[q][1], 17, T.txt) + txt(T, 647, 334, 'réel', 14, T.surno === '#fff' ? T.txt : T.surno);
      b += boite(536, Y(PC), 62, PC * 5.6, T.b, 'none', 0, 5) + (dm ? txt(T, 567, Y(PC) - 9, dec(PC, 0), 17, T.b) + txt(T, 567, 334, 'mesuré', 14, T.surno === '#fff' ? '#fff' : T.surno) : '');
      pose2(svg, estLarge(el), g0, b, W, H, -308, 378, 392, 780); go.disabled = v; go.textContent = v ? 'Combustion\u2026' : dm ? 'Recommencer' : 'Allumer';
      var s = !dm ? '200&nbsp;g d\u2019eau à 20&nbsp;°C. On arrête la combustion quand l\u2019eau atteint 50&nbsp;°C, et on pèse ce qui a brûlé.' : v ? 'Une partie de la chaleur entre dans l\u2019eau, l\u2019autre s\u2019échappe.' : m === 0 ? '<b class="ko">Bien trop peu&nbsp;!</b> Les deux tiers de la chaleur ont chauffé la pièce, pas l\u2019eau.' : m === 1 ? '<b>Mieux.</b> L\u2019écran rabat l\u2019air chaud vers la canette, mais elle reste ouverte.' : '<b class="ok">Presque juste.</b> Dans une enceinte isolante, la chaleur n\u2019a nulle part où aller.';
      if (s !== der) { der = s; msg.innerHTML = s; }
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); raz(); } if (b.hasAttribute('data-m')) { m = +b.getAttribute('data-m'); raz(); } if (b.hasAttribute('data-go')) { raz(); v = true; if (CALME) { while (v) { pas(.05); } C = []; } } if (T.reveil) { T.reveil(); } });
    raz(); return { pas: pas, etat: function () { return FU[q][0] + ' ' + MT[m][0] + ' PC=' + (dm ? (Qu() / dm).toFixed(1) : '-'); } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', cC: '#2f3d45', cH: '#fff8e8', cO: '#ff6a5c', cT: '#17242b', fl1: '#ffd84d', fl2: '#ff8a3c', fl3: '#5fb4ff', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['ajuster', 'air', 'canette', 'energie'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'cb-' + nom); T.zt = 1.1; inst.s.a = Cb[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
