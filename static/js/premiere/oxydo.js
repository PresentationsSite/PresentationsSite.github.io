/*
 * Présentation « Oxydo-réduction » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "oxydo" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   arbre     cuivre et ions argent : la réaction, atome par atome
 *   tubes     quatre lames métalliques, quatre solutions : seize expériences
 *   demi      ajuster une demi-équation (éléments, puis charge)
 *   combine   multiplier deux demi-équations pour échanger autant d'électrons
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/oxydo.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== oxydo-réduction : outils communs aux animations =================== */
  /* formules : 'Cr2O7^2-' → indices et exposants (fh : HTML ; fu : Unicode, pour les dessins) */
  function fh(s) { var m = /^(.*?)(\^\d+[+-]|[+-])?$/.exec(s), c = (m[2] || '').replace('^', '').replace('-', '\u2212'); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (c ? '<sup>' + c + '</sup>' : '') + '</span>'; }
  function fu(s) { var m = /^(.*?)(\^\d+[+-]|[+-])?$/.exec(s); return m[1].replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }) + (m[2] || '').replace('^', '').replace(/[\d+-]/g, function (d) { return { '2': '²', '3': '³', '+': '⁺', '-': '⁻' }[d]; }); }
  function terme(n, e, k) { return '<span class="nb">' + (n > 1 ? n + '&nbsp;' : '') + (k ? '<b class="ox-' + k + '">' + fh(e) + '</b>' : fh(e)) + '</span>'; }
  /* demi-équations, dans le sens de la réduction : o Ox + h H⁺ + n e⁻ = r Red + w H₂O */
  var DEMI = {};
  [['Ag+', 'Ag', 1, 1, 0, 0, 1], ['Cu^2+', 'Cu', 1, 1, 0, 0, 2], ['Zn^2+', 'Zn', 1, 1, 0, 0, 2], ['Al^3+', 'Al', 1, 1, 0, 0, 3], ['Fe^2+', 'Fe', 1, 1, 0, 0, 2], ['Fe^3+', 'Fe^2+', 1, 1, 0, 0, 1], ['Cl2', 'Cl-', 1, 2, 0, 0, 2], ['I2', 'I-', 1, 2, 0, 0, 2],
    ['O2', 'H2O', 1, 2, 4, 0, 4], ['MnO4-', 'Mn^2+', 1, 1, 8, 4, 5], ['NO3-', 'NO', 1, 1, 4, 2, 3], ['SO4^2-', 'SO2', 1, 1, 4, 2, 2], ['ClO-', 'Cl-', 1, 1, 2, 1, 2], ['Cr2O7^2-', 'Cr^3+', 1, 2, 14, 7, 6], ['C2H4O2', 'C2H6O', 1, 1, 4, 1, 4]
  ].forEach(function (d) { DEMI[d[0] + '/' + d[1]] = { ox: d[0], red: d[1], o: d[2], r: d[3], h: d[4], w: d[5], n: d[6] }; });
  function pgcd(a, b) { return b ? pgcd(b, a % b) : a; }
  function reduction(d, k) { k = k || 1; return terme(k * d.o, d.ox, 'ox') + (d.h ? ' + ' + terme(k * d.h, 'H+') : '') + ' + ' + terme(k * d.n, 'e-', 'el') + ' = ' + terme(k * d.r, d.red, 'red') + (d.w ? ' + ' + terme(k * d.w, 'H2O') : ''); }
  function oxydation(d, k) { k = k || 1; return terme(k * d.r, d.red, 'red') + (d.w ? ' + ' + terme(k * d.w, 'H2O') : '') + ' = ' + terme(k * d.o, d.ox, 'ox') + (d.h ? ' + ' + terme(k * d.h, 'H+') : '') + ' + ' + terme(k * d.n, 'e-', 'el'); }
  /* a : couple dont l'oxydant réagit (× p) ; b : couple dont le réducteur réagit (× q) */
  function bilan(a, b, p, q) {
    var L = [], R = [], simp = [];
    function add(M, e, n, k) { var t = M.filter(function (x) { return x.e === e; })[0]; if (!n) { return; } if (t) { t.n += n; } else { M.push({ e: e, n: n, k: k }); } }
    add(L, a.ox, p * a.o, 'ox'); add(L, b.red, q * b.r, 'red'); add(L, 'H+', p * a.h); add(L, 'H2O', q * b.w);
    add(R, a.red, p * a.r, 'red'); add(R, b.ox, q * b.o, 'ox'); add(R, 'H2O', p * a.w); add(R, 'H+', q * b.h);
    L.forEach(function (x) { R.forEach(function (y) { if (x.e === y.e) { var m = Math.min(x.n, y.n); if (m > 0) { x.n -= m; y.n -= m; simp.push([m, x.e]); } } }); });
    function cote(M) { return M.filter(function (x) { return x.n > 0; }).map(function (x) { return terme(x.n, x.e, x.k); }).join(' + '); }
    return { g: L, d: R, html: cote(L) + ' ⟶ ' + cote(R), simp: simp };
  }
  var Ox = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function anime(duree, f, fin) {   /* f(p), p de 0 à 1 ; renvoie de quoi interrompre */
    var t0 = 0, id = 0, stop = false; if (CALME) { f(1); if (fin) { fin(); } return function () {}; }
    function pas(t) { if (stop) { return; } t0 = t0 || t; var p = Math.min(1, (t - t0) / duree); f(p); if (p < 1) { id = requestAnimationFrame(pas); } else if (fin) { fin(); } }
    id = requestAnimationFrame(pas); return function () { stop = true; cancelAnimationFrame(id); };
  }
  function lisse(p) { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }
  function mot(n, m) { return n + '&nbsp;' + m + (n > 1 ? 's' : ''); }

  /* ------------------------------------------------------------------ cuivre et ions argent : la réaction, atome par atome */
  Ox.arbre = function (el, T) {
    var IONS = [[.1, .16], [.42, .1], [.88, .2], [.6, .36], [.2, .6], [.82, .62], [.44, .84], [.94, .9]], fois = 0, p = 0, occupe = null;
    el.innerHTML = '<svg class="ox-svg" role="img" aria-label="Des ions argent captent des électrons à la surface du cuivre"></svg><div class="ox-rang"><button type="button" class="' + T.go + '" data-go>La réaction a lieu une fois</button><button type="button" class="' + T.bt + '" data-raz>Recommencer</button></div><p class="ox-cpt"></p><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), go = $(el, '[data-go]'), W, H, u;
    function boule(x, y, r, e, k) { return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"><circle r="' + r + '" fill="' + T.fond[k] + '" stroke="' + T.col[k] + '" stroke-width="' + T.ep + '"/><text y="' + (r * .3).toFixed(1) + '" font-size="' + (r * (e.length > 1 ? .74 : 1)).toFixed(1) + '" text-anchor="middle" fill="' + T.enc[k] + '" font-weight="' + T.gras + '">' + fu(e) + '</text></g>'; }
    function dessin() {
      W = T.W(el); u = T.u(W); H = 262 * u; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var xs = 80 * u, xg = 172 * u, lg = W - xg - 24 * u, b = '', i, n = fois + (p > .65 ? 1 : 0), eau = Math.min(1, (fois + p) / 4), dessus = '';
      function ion(j) { return [xg + lg * IONS[j][0], 24 * u + (H - 48 * u) * IONS[j][1]]; }
      function yl(i) { return 36 * u + 63 * u * i; }
      b += '<rect x="' + 104 * u + '" y="1" width="' + (W - 105 * u) + '" height="' + (H - 2) + '" rx="' + 12 * u + '" fill="' + T.eau + '"/><rect x="' + 104 * u + '" y="1" width="' + (W - 105 * u) + '" height="' + (H - 2) + '" rx="' + 12 * u + '" fill="#4aa3f0" fill-opacity="' + (T.bleu * eau).toFixed(3) + '"/>';
      b += '<rect x="' + 6 * u + '" y="1" width="' + 98 * u + '" height="' + (H - 2) + '" rx="' + 12 * u + '" fill="' + T.metal + '"/>';
      for (i = 0; i < 4; i++) { b += boule(32 * u, yl(i), 21 * u, 'Cu', 'red'); }
      for (i = 0; i < 4; i++) {
        var fini = i < fois, act = i === fois && p > 0, y = yl(i), d = ion(2 * i), k;
        if (fini) { b += boule(d[0], d[1], 21 * u, 'Cu^2+', 'ox'); }
        else if (act && p > .65) { var c = lisse((p - .65) / .35); dessus += boule(xs + (d[0] - xs) * c, y + (d[1] - y) * c, 21 * u, 'Cu^2+', 'ox'); }
        else { b += boule(xs, y, 21 * u, 'Cu', 'red'); }
        for (k = 0; k < 2; k++) {
          var s = ion(2 * i + k), fx = 121 * u, fy = y + (k ? 16 : -16) * u, a = fini ? 1 : (act ? lisse(p / .4) : 0);
          dessus += boule(s[0] + (fx - s[0]) * a, s[1] + (fy - s[1]) * a, 15 * u, fini || (act && p > .65) ? 'Ag' : 'Ag+', fini || (act && p > .65) ? 'red' : 'ox');
          if (act && p > .36 && p <= .65) { var q = lisse((p - .36) / .29); dessus += boule(xs + (fx - xs) * q, y + (fy - y) * q - Math.sin(Math.PI * q) * 12 * u * (k ? -1 : 1), 9 * u, 'e-', 'el'); }
        }
      }
      svg.innerHTML = b + dessus;
      $(el, '.ox-cpt').innerHTML = '<span>électrons cédés par le cuivre&nbsp;: <b class="ox-el">' + 2 * n + '</b></span><span>électrons captés par les ions argent&nbsp;: <b class="ox-el">' + 2 * n + '</b></span>';
    }
    function maj() {
      go.disabled = fois >= 4;
      $(el, '.ox-m').innerHTML = !fois ? 'Le cuivre est à gauche, la solution d\u2019ions argent à droite.' : mot(fois, 'atome') + ' de cuivre ' + (fois > 1 ? 'ont' : 'a') + ' cédé ' + 2 * fois + '&nbsp;électrons à ' + 2 * fois + '&nbsp;ions argent' + (fois >= 4 ? '. Tous les ions argent ont été captés.' : '.');
      if (T.suite) { T.suite(fois); }
    }
    function arret() { if (occupe) { occupe(); occupe = null; } p = 0; }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.hasAttribute('data-raz')) { arret(); fois = 0; dessin(); maj(); }
      if (b.hasAttribute('data-go') && !occupe && fois < 4) { occupe = anime(2600, function (q) { p = q; dessin(); }, function () { occupe = null; p = 0; fois++; dessin(); maj(); }); if (CALME) { occupe = null; } }
    });
    if (T.redim) { window.addEventListener('resize', dessin); }
    dessin(); maj(); return { raz: function () { arret(); dessin(); } };
  };

  /* ------------------------------------------------------------------ quatre métaux, quatre solutions */
  Ox.tubes = function (el, T) {
    var M = ['Zn', 'Fe', 'Cu', 'Ag'], I = ['Zn^2+', 'Fe^2+', 'Cu^2+', 'Ag+'], NM = ['zinc', 'fer', 'cuivre', 'argent'], NI = ['zinc', 'fer\u00A0II', 'cuivre\u00A0II', 'argent'],
      LAME = ['#a3b4c1', '#6f7a86', '#cd7640', '#d5dee4'], DEP = ['#7f8e9a', '#4a525b', '#b4502a', '#8996a3'], SOL = [[232, 243, 249], [178, 222, 166], [84, 164, 240], [232, 243, 249]], R = {}, m = 0, s = 2, p = 0, occupe = null;
    el.innerHTML = '<div class="ox-tubes"><svg class="ox-svg" viewBox="0 0 250 268" role="img" aria-label="Une lame métallique plongée dans une solution"></svg><table class="ox-tab"><thead><tr><th></th>' + I.map(function (i) { return '<th>' + fh(i) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      M.map(function (x, a) { return '<tr><th>lame de ' + x + '</th>' + I.map(function (y, b) { return '<td><button type="button" data-t="' + a + ',' + b + '" aria-label="Plonger la lame de ' + NM[a] + ' dans la solution d\u2019ions ' + NI[b] + '">?</button></td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.ox-m');
    function reagit(a, b) { return a < b; }
    function dessin() {
      var r = reagit(m, s) ? lisse(p) : 0, c = SOL[s].map(function (v, i) { return Math.round(v + (SOL[m][i] - v) * r); }), b = '', i, y;
      b += '<path d="M62 92H188V206Q188 252 125 252Q62 252 62 206Z" fill="rgb(' + c.join(',') + ')"/>';
      b += '<rect x="107" y="14" width="36" height="206" rx="4" fill="' + LAME[m] + '"/>';
      if (r > 0) { for (i = 0; i < 14; i++) { y = 104 + 8.6 * i; var q = r * (5 + 4 * Math.abs(Math.sin(i * 2.3))); b += '<circle cx="107" cy="' + y + '" r="' + q.toFixed(1) + '" fill="' + DEP[s] + '"/><circle cx="143" cy="' + (y + 3) + '" r="' + (q * .92).toFixed(1) + '" fill="' + DEP[s] + '"/>'; } b += '<rect x="107" y="98" width="36" height="124" rx="6" fill="' + DEP[s] + '" fill-opacity="' + (.85 * r).toFixed(2) + '"/>'; }
      b += '<path d="M54 34Q62 36 62 46V206Q62 252 125 252Q188 252 188 206V46Q188 36 196 34" fill="none" stroke="' + T.verre + '" stroke-width="' + T.epv + '" stroke-linecap="round"/>';
      b += '<text x="125" y="58" font-size="17" font-weight="700" text-anchor="middle" fill="#17242b">' + M[m] + '</text><text x="' + 200 + '" y="160" font-size="17" font-weight="' + T.gras + '" fill="' + T.txt + '">' + fu(I[s]) + '</text>';
      svg.innerHTML = b;
    }
    function maj() {
      var n = Object.keys(R).length, cle = m + ',' + s, k = I[s] === 'Ag+' ? 2 : 1, t;
      $$(el, '[data-t]').forEach(function (b) { var v = R[b.dataset.t]; b.textContent = v === undefined ? '?' : (v ? '✓' : '–'); b.className = (v === undefined ? '' : (v ? 'oui' : 'non')) + (b.dataset.t === cle && n ? ' cur' : ''); });
      if (!n) { t = 'Choisissez une case&nbsp;: la lame de la ligne plonge dans la solution de la colonne.'; }
      else if (n === 16) { t = 'Le tableau dessine un <b>escalier</b>. Le zinc cède ses électrons aux trois autres ions, l\u2019argent à aucun.'; }
      else if (m === s) { t = 'Rien de visible&nbsp;: la lame et les ions appartiennent au même couple.'; }
      else if (reagit(m, s)) { t = 'Du ' + NM[s] + ' se dépose&nbsp;: ' + '<b class="nb">' + terme(1, M[m], 'red') + ' + ' + terme(k, I[s], 'ox') + ' ⟶ ' + terme(1, I[m], 'ox') + ' + ' + terme(k, M[s], 'red') + '</b>'; t = t.replace('Du argent', 'De l\u2019argent'); }
      else { t = 'Rien ne se passe&nbsp;: ' + (NM[m] === 'argent' ? 'l\u2019argent' : 'le ' + NM[m]) + ' ne cède pas ses électrons aux ions ' + NI[s] + '.'; }
      msg.innerHTML = t; if (T.suite) { T.suite(m, s, n); }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]'); if (!b) { return; } if (T.blur) { b.blur(); } if (occupe) { occupe(); }
      var c = b.dataset.t.split(','); m = +c[0]; s = +c[1]; msg.innerHTML = '&nbsp;';
      occupe = anime(1300, function (q) { p = q; dessin(); }, function () { occupe = null; R[m + ',' + s] = reagit(m, s); maj(); });
    });
    dessin(); maj();
  };

  function pasAPas(id, v, nom) { return '<span class="ox-pas"><button type="button" data-p="' + id + ',-1" aria-label="Diminuer ' + nom + '">−</button><b>' + v + '</b><button type="button" data-p="' + id + ',1" aria-label="Augmenter ' + nom + '">+</button></span>'; }

  /* ------------------------------------------------------------------ ajuster une demi-équation */
  Ox.demi = function (el, T) {
    var L = ['Fe^3+/Fe^2+', 'Cl2/Cl-', 'MnO4-/Mn^2+', 'NO3-/NO', 'ClO-/Cl-', 'Cr2O7^2-/Cr^3+'], X = { 'Fe^3+/Fe^2+': ['Fe', 1, 0, 3, 1, 0, 2], 'Cl2/Cl-': ['Cl', 2, 0, 0, 1, 0, -1], 'MnO4-/Mn^2+': ['Mn', 1, 4, -1, 1, 0, 2], 'NO3-/NO': ['N', 1, 3, -1, 1, 1, 0], 'ClO-/Cl-': ['Cl', 1, 1, -1, 1, 0, -1], 'Cr2O7^2-/Cr^3+': ['Cr', 2, 7, -2, 1, 0, 3] }, cle = T.debut || L[2], v;
    el.innerHTML = '<div class="ox-seg">' + L.map(function (c) { return '<button type="button" data-c="' + c + '">' + c.split('/').map(fh).join('&nbsp;/&nbsp;') + '</button>'; }).join('') + '</div><div class="ox-eq"></div><table class="ox-bal"></table><p class="' + T.msg + '" aria-live="polite"></p>';
    function raz() { v = { o: 1, h: 0, n: 0, r: 1, w: 0 }; }
    function sg(x) { return x > 0 ? '+' + x : (x < 0 ? '\u2212' + -x : '0'); }
    function maj() {
      var d = DEMI[cle], x = X[cle], P = ['o', 'h', 'n', 'r', 'w'], N = { o: d.ox, h: 'H+', n: 'e-', r: d.red, w: 'H2O' }, K = { o: 'ox', n: 'el', r: 'red' };
      function t(k) { return '<span class="ox-t' + (v[k] ? '' : ' zero') + '">' + pasAPas(k, v[k], 'le coefficient de ' + N[k]) + ' <b class="' + (K[k] ? 'ox-' + K[k] : '') + '">' + fh(N[k]) + '</b></span>'; }
      $(el, '.ox-eq').innerHTML = '<span class="ox-cote">' + t('o') + '<i>+</i>' + t('h') + '<i>+</i>' + t('n') + '</span><span class="ox-dr"><i>=</i><span class="ox-cote">' + t('r') + '<i>+</i>' + t('w') + '</span></span>';
      var C = [[x[0], v.o * x[1], v.r * x[4]], ['O', v.o * x[2], v.r * x[5] + v.w], ['H', v.h, 2 * v.w], ['charge', v.o * x[3] + v.h - v.n, v.r * x[6]]], ok = C.map(function (c) { return c[1] === c[2]; });
      $(el, '.ox-bal').innerHTML = '<tr><th></th>' + C.map(function (c) { return '<th>' + c[0] + '</th>'; }).join('') + '</tr>' + [1, 2].map(function (i) { return '<tr><th>à ' + (i === 1 ? 'gauche' : 'droite') + '</th>' + C.map(function (c, j) { return '<td class="' + (ok[j] ? 'ok' : 'ko') + '">' + (j === 3 ? sg(c[i]) : c[i]) + '</td>'; }).join('') + '</tr>'; }).join('');
      var j = ok.indexOf(false), g = P.reduce(function (a, k) { return pgcd(a, v[k]); }, 0), m;
      if (j === 0) { m = 'L\u2019élément <b>' + x[0] + '</b> n\u2019est pas conservé. Changez les coefficients de ' + fh(d.ox) + ' et de ' + fh(d.red) + '.'; }
      else if (j === 1) { m = 'Il manque des <b>O</b> ' + (C[1][1] > C[1][2] ? 'à droite&nbsp;: ajoutez des molécules d\u2019eau.' : 'à gauche&nbsp;: retirez des molécules d\u2019eau.'); }
      else if (j === 2) { m = 'Il manque des <b>H</b> ' + (C[2][1] < C[2][2] ? 'à gauche&nbsp;: ajoutez des ions ' : 'à droite&nbsp;: retirez des ions ') + fh('H+') + '.'; }
      else if (j === 3) { m = 'Les éléments sont conservés, mais pas la <b>charge</b>. ' + (C[3][1] > C[3][2] ? 'Ajoutez des électrons&nbsp;: chacun apporte une charge négative.' : 'Il y a trop d\u2019électrons.'); }
      else if (!v.o || g > 1) { m = v.o ? 'Tout est conservé, mais les coefficients peuvent être divisés par ' + g + '.' : 'Il faut au moins un oxydant&nbsp;!'; }
      else { m = '<b>Demi-équation ajustée.</b> ' + fh(d.ox) + ' capte ' + mot(v.n, 'électron') + '.'; }
      $(el, '.ox-m').innerHTML = m; el.classList.toggle('juste', j < 0 && v.o > 0 && g === 1);
      $$(el, '[data-c]').forEach(function (b) { b.classList.toggle('on', b.dataset.c === cle); b.setAttribute('aria-pressed', String(b.dataset.c === cle)); });
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'), id; if (!b) { return; }
      if (b.dataset.c) { cle = b.dataset.c; raz(); maj(); if (T.blur) { b.blur(); } }
      if (b.dataset.p) { id = b.dataset.p; var q = id.split(','); v[q[0]] = Math.max(0, Math.min(20, v[q[0]] + +q[1])); maj(); if (!T.blur) { $(el, '[data-p="' + id + '"]').focus({ preventScroll: true }); } }
    });
    raz(); maj();
  };

  /* ------------------------------------------------------------------ autant d'électrons cédés que captés */
  Ox.combine = function (el, T) {
    var L = [['Ag+/Ag', 'Cu^2+/Cu'], ['I2/I-', 'Al^3+/Al'], ['MnO4-/Mn^2+', 'Fe^3+/Fe^2+'], ['MnO4-/Mn^2+', 'SO4^2-/SO2'], ['O2/H2O', 'Zn^2+/Zn'], ['Cr2O7^2-/Cr^3+', 'C2H4O2/C2H6O']], c = 1, p = 1, q = 1;
    el.innerHTML = '<div class="ox-seg">' + L.map(function (x, i) { return '<button type="button" data-c="' + i + '">' + fh(DEMI[x[0]].ox) + ' et ' + fh(DEMI[x[1]].red) + '</button>'; }).join('') + '</div><div class="ox-deux"></div><div class="ox-res"></div><p class="' + T.msg + '" aria-live="polite"></p>';
    function bande(n, k, M) { var h = '', i, j; for (i = 0; i < k; i++) { h += '<span class="ox-grp" style="width:' + 100 * n / M + '%">'; for (j = 0; j < n; j++) { h += '<i></i>'; } h += '</span>'; } return '<div class="ox-bande">' + h + '</div>'; }
    function maj() {
      var a = DEMI[L[c][0]], b = DEMI[L[c][1]], na = p * a.n, nb = q * b.n, M = Math.max(12, na, nb), g = pgcd(p, q), B, m;
      $(el, '.ox-deux').innerHTML = [['réduction', reduction(a), 'p', p, a.n, 'électrons captés', na], ['oxydation', oxydation(b), 'q', q, b.n, 'électrons cédés', nb]].map(function (r) {
        return '<div class="ox-l"><div class="ox-d">' + r[1] + '</div><span class="ox-fois">×&nbsp;' + pasAPas(r[2], r[3], 'le multiplicateur de la ' + r[0]) + '</span><div class="ox-ne"><span>' + r[5] + '&nbsp;: <b class="ox-el">' + r[6] + '</b></span>' + bande(r[4], r[3], M) + '</div></div>';
      }).join('');
      if (na !== nb) { m = 'Il y a plus d\u2019électrons ' + (na > nb ? 'captés que cédés' : 'cédés que captés') + '&nbsp;: ce n\u2019est pas possible.'; $(el, '.ox-res').innerHTML = '<span class="ox-vide">?</span>'; }
      else {
        B = bilan(a, b, p, q); $(el, '.ox-res').innerHTML = B.html;
        m = g > 1 ? 'Le compte est bon, mais les multiplicateurs peuvent être divisés par ' + g + '.' : '<b>Autant d\u2019électrons cédés que captés&nbsp;: ' + na + '.</b>' + (B.simp.length ? ' On a simplifié ' + B.simp.map(function (x) { return x[0] + '&nbsp;' + fh(x[1]); }).join(' et ') + ', présents des deux côtés.' : '');
      }
      el.classList.toggle('juste', na === nb && g === 1); $(el, '.ox-m').innerHTML = m;
      $$(el, '[data-c]').forEach(function (x) { x.classList.toggle('on', +x.dataset.c === c); x.setAttribute('aria-pressed', String(+x.dataset.c === c)); });
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'), id; if (!b) { return; }
      if (b.dataset.c) { c = +b.dataset.c; p = q = 1; maj(); if (T.blur) { b.blur(); } }
      if (b.dataset.p) { id = b.dataset.p; if (id.charAt(0) === 'p') { p = Math.max(1, Math.min(6, p + +id.split(',')[1])); } else { q = Math.max(1, Math.min(6, q + +id.split(',')[1])); } maj(); if (!T.blur) { $(el, '[data-p="' + id + '"]').focus({ preventScroll: true }); } }
    });
    maj();
  };

  /* ------------------------------------------------------------------ habillage : aplats, fond coloré */
  var T = { W: function () { return 1060; }, u: function () { return 1.5; }, col: { ox: 'none', red: 'none', el: 'none' }, fond: { ox: '#ff7a66', red: '#62baff', el: '#ffd84d' }, enc: { ox: '#17242b', red: '#17242b', el: '#17242b' },
    ep: 0, epv: 6, gras: 800, eau: 'var(--fond2)', bleu: .45, metal: '#c98b4b', verre: '#dff1fa', txt: '#fff8e8', go: 'w-go', bt: 'w-ann', msg: 'ox-m', blur: true };
  ['tubes', 'demi', 'combine'].forEach(function (n) { SonW.def(n, { build: function (el) { el.classList.add('ox-w'); Ox[n](el, T); } }); });
  SonW.def('arbre', { build: function (el, inst) { el.classList.add('ox-w'); inst.s.a = Ox.arbre(el, T); }, leave: function (el, inst) { inst.s.a.raz(); } });
})();
