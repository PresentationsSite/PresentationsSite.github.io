/*
 * Présentation « Titrage » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "titrage" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   compte    ajouter des ions permanganate un par un pour compter des ions fer invisibles
 *   burette   titrage à la burette, à une goutte près ; deux réactions (apparition ou disparition d'une couleur)
 *   oeil      lire une burette sans ou avec bande bleue, selon la position de l'œil (images calculées, titrage/menisques.webp)
 *   courbes   quantités de matière dans le bécher en fonction du volume versé
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/titrage.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== titrage : noyau commun aux animations =================== */
  /* formules : 'MnO4^-' → indices et exposants (fh : HTML ; fu : Unicode, pour les dessins) */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function fu(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return m[1].replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }) + (m[2] || '').replace(/[\d+-]/g, function (d) { return { '2': '²', '3': '³', '+': '⁺', '-': '⁻' }[d]; }); }
  /* les deux réactions : a A + b B → produits ; A est titré, B est titrant */
  var REAC = [
    { A: 'Fe^2+', B: 'MnO4^-', a: 5, b: 1, P: [['Fe^3+', 5], ['Mn^2+', 1]], nA: 0.5, cB: 5e-3, avant: 'incolore', apres: 'rose' },
    { A: 'I2', B: 'S2O3^2-', a: 1, b: 2, P: [['I^-', 2], ['S4O6^2-', 1]], nA: 0.1, cB: 1e-2, avant: 'colorée', apres: 'incolore' }];
  var EAU = [228, 241, 247];
  function melange(P, u) { var i = 0, f; while (i < P.length - 2 && u > P[i + 1][0]) { i++; } f = Math.max(0, Math.min(1, (u - P[i][0]) / (P[i + 1][0] - P[i][0]))); return 'rgb(' + [1, 2, 3].map(function (j) { return Math.round(P[i][j] + f * (P[i + 1][j] - P[i][j])); }).join(',') + ')'; }
  /* couleur du mélange : v versé, ve à l'équivalence (mL) */
  function teinte(r, v, ve, thio) {
    var e = v - ve, f;
    if (r === 0) { return e < 1e-6 ? melange([[0].concat(EAU), [1].concat(EAU)], 0) : melange([[0, 246, 205, 230], [.3, 240, 160, 210], [1.5, 214, 78, 165], [5, 160, 30, 125], [10, 128, 16, 104]], e); }
    f = Math.max(0, 1 - v / ve); if (f < 1e-6) { return melange([[0].concat(EAU), [1].concat(EAU)], 0); }
    if (thio) { return melange([[0, 120, 128, 205], [.03, 62, 68, 165], [.12, 26, 31, 122], [1, 18, 20, 84]], f); }
    return melange([[0, 249, 246, 222], [.05, 250, 240, 186], [.2, 248, 212, 110], [.5, 232, 146, 44], [1, 158, 66, 20]], f);
  }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  function sci(x) { x *= 1 + 1e-9; var e = Math.floor(Math.log(x) / Math.LN10 + 1e-9), m = x / Math.pow(10, e); if (m >= 9.995) { m = 1; e++; } return dec(m, 2) + '&nbsp;×&nbsp;10<sup>' + String(e).replace('-', '\u2212') + '</sup>'; }
  var Ti = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function anime(duree, f, fin) {   /* f(p), p de 0 à 1 ; renvoie de quoi interrompre */
    var t0 = 0, id = 0, stop = false; if (CALME) { f(1); if (fin) { fin(); } return function () {}; }
    function pas(t) { if (stop) { return; } t0 = t0 || t; var p = Math.min(1, (t - t0) / duree); f(p); if (p < 1) { id = requestAnimationFrame(pas); } else if (fin) { fin(); } }
    id = requestAnimationFrame(pas); return function () { stop = true; cancelAnimationFrame(id); };
  }
  function ion(T, x, y, r, e, k, o) { return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"' + (o !== undefined ? ' opacity="' + o + '"' : '') + '><circle r="' + r + '" fill="' + T.fond[k] + '" stroke="' + T.col[k] + '" stroke-width="' + T.ep + '"/><text y="' + (r * .27).toFixed(1) + '" font-size="' + (r * (e.length > 5 ? .54 : .68)).toFixed(1) + '" text-anchor="middle" fill="' + T.enc[k] + '" font-weight="' + T.gras + '">' + fu(e) + '</text></g>'; }
  function texte(T, x, y, s, z, c, a) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + z + '" fill="' + (c || T.txt) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + T.gras + '">' + s + '</text>'; }
  function bouton(c, d, t) { return '<button type="button" class="' + c + '" ' + d + '>' + t + '</button>'; }

  /* ------------------------------------------------------------------ compter des ions invisibles */
  Ti.compte = function (el, T) {
    var k, v, vu = false, fini, occupe = null, p = 0, ORDRE = [];
    el.innerHTML = '<svg class="ti-svg" role="img" aria-label="Un bécher contenant un nombre inconnu d’ions fer ; on ajoute les ions permanganate un par un"></svg><div class="' + T.rang + '">' + bouton(T.go, 'data-go', 'Ajouter un ion ' + fh('MnO4^-')) + bouton(T.bt, 'data-raz', 'Autre bécher') + '</div><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + ' ti-rep" hidden></div>';
    var svg = $(el, 'svg'), go = $(el, '[data-go]'), msg = $(el, '.ti-m'), rep = $(el, '.ti-rep');
    function dessin() {
      var W = T.W(el), u = T.u(W), H = 268 * u, bw = Math.min(W - 24 * u, 470 * u), x0 = (W - bw) / 2, yb = H - 8 * u, hl = 182 * u, yt = yb - hl, b = '', i, n = 5 * k, r = 14.5 * u, dep = v > k;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var tombe = p > 0 && p < 1, flash = tombe && p > .55 && v < k ? Math.sin(Math.PI * (p - .55) / .45) : 0, rose = dep || (tombe && p > .55 && v === k);
      function pos(j) { var s = ORDRE[j], c = s % 8, l = Math.floor(s / 8); return [x0 + bw * (.075 + .85 * (c + .5 + ((s * 7) % 5 - 2) * .06) / 8), yt + hl * (.06 + .88 * (l + .5 + ((s * 3) % 5 - 2) * .05) / 4)]; }
      b += '<rect x="' + x0 + '" y="' + yt + '" width="' + bw + '" height="' + hl + '" rx="' + 10 * u + '" fill="' + (rose ? teinte(0, 1, 0) : melange([[0].concat(EAU), [1, 240, 160, 210]], flash)) + '" fill-opacity="' + (rose || flash ? .92 : T.eau) + '"/>';
      b += '<path d="M' + (x0 - 7 * u) + ' ' + (yt - 34 * u) + 'H' + x0 + 'V' + (yb - 10 * u) + 'Q' + x0 + ' ' + yb + ' ' + (x0 + 10 * u) + ' ' + yb + 'H' + (x0 + bw - 10 * u) + 'Q' + (x0 + bw) + ' ' + yb + ' ' + (x0 + bw) + ' ' + (yb - 10 * u) + 'V' + (yt - 34 * u) + 'H' + (x0 + bw + 7 * u) + '" fill="none" stroke="' + T.verre + '" stroke-width="' + T.epv + '" stroke-linejoin="round" stroke-linecap="round"/>';
      if (vu) {
        for (i = 0; i < n; i++) { var q = pos(i), c = i < 5 * Math.min(k, v); b += ion(T, q[0], q[1], r, c ? 'Fe^3+' : 'Fe^2+', c ? 'P' : 'A'); }
        for (i = 0; i < v; i++) { var w = pos(n + i); b += ion(T, w[0], w[1], r, i < k ? 'Mn^2+' : 'MnO4^-', i < k ? 'P' : 'B'); }
      } else { b += texte(T, W / 2, yt + hl / 2 + 8 * u, dep ? '' : 'des ions ' + fu('Fe^2+') + ', mais combien ?', 17 * u, T.sombre); }
      if (!v && !tombe) { b += ion(T, W / 2, 28 * u, 20 * u, 'MnO4^-', 'B', .55); }
      if (tombe && p < .6) { b += ion(T, W / 2, 28 * u + (yt + 10 * u) * Math.pow(p / .6, 2), 20 * u, 'MnO4^-', 'B'); }
      b += texte(T, x0 + bw, 22 * u, 'ajoutés : ' + v, 17 * u, T.col.B, 'end');
      svg.innerHTML = b;
    }
    function maj() {
      go.disabled = v > k; go.style.opacity = v > k ? .4 : '';
      msg.innerHTML = !v ? 'On ne voit pas les ions ' + fh('Fe^2+') + '. Chaque ion ' + fh('MnO4^-') + ' réagit avec cinq d\u2019entre eux.'
        : v <= k ? 'Le violet disparaît&nbsp;: ' + (v > 1 ? 'chacun des ' + v + ' ions' : 'l\u2019ion') + ' ' + fh('MnO4^-') + ' a trouvé 5&nbsp;ions ' + fh('Fe^2+') + '.'
        : fini ? '<b class="nb">' + k + '&nbsp;×&nbsp;5 = ' + 5 * k + '&nbsp;ions.</b> Le ' + (k + 1) + '<sup>e</sup> ion ' + fh('MnO4^-') + ' n\u2019a trouvé personne&nbsp;: c\u2019est lui qui colore.'
        : 'Le violet reste&nbsp;! Combien y avait-il d\u2019ions ' + fh('Fe^2+') + '&nbsp;?';
      rep.hidden = !(v > k && !fini);
      if (!rep.hidden) { rep.innerHTML = [k, 5 * k, 5 * k + 5].map(function (n) { return bouton(T.bt, 'data-n="' + n + '"', n); }).join(''); }
      if (T.suite) { T.suite(); }
    }
    function raz() { if (occupe) { occupe(); occupe = null; } var a = k; do { k = 2 + Math.floor(Math.random() * 4); } while (k === a); v = 0; p = 0; vu = fini = false; ORDRE = []; for (var i = 0; i < 32; i++) { ORDRE.push(i); } for (i = 31; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); a = ORDRE[i]; ORDRE[i] = ORDRE[j]; ORDRE[j] = a; } dessin(); maj(); }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'), n; if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.hasAttribute('data-raz')) { raz(); }
      if (b.hasAttribute('data-go') && !occupe && v <= k) { occupe = anime(1000, function (q) { p = q; dessin(); }, function () { occupe = null; p = 0; v++; dessin(); maj(); }); }
      if (b.dataset.n) {
        n = +b.dataset.n; fini = vu = true; dessin(); maj();
        if (n !== 5 * k) { msg.innerHTML = (n === k ? 'Ce serait le cas si chaque ion ' + fh('MnO4^-') + ' ne réagissait qu\u2019avec un seul ion ' + fh('Fe^2+') + '. ' : 'Le dernier ion ajouté n\u2019a pas réagi&nbsp;: il ne compte pas. ') + msg.innerHTML; }
      }
    });
    if (T.redim) { window.addEventListener('resize', dessin); }
    raz(); return { raz: raz };
  };

  /* ------------------------------------------------------------------ titrer à la burette */
  Ti.burette = function (el, T) {
    var r = 0, ve, v, thio = false, ouvert = false, trouve, tps = 0, VA = 20, essai = 0;
    el.innerHTML = '<div class="' + T.seg + '">' + REAC.map(function (x, i) { return '<button type="button" data-r="' + i + '">' + fh(x.A) + ' titré par ' + fh(x.B) + '</button>'; }).join('') + '</div><div class="ti-deux"><svg class="ti-svg" viewBox="0 0 340 424" role="img" aria-label="Une burette graduée au-dessus d’un erlenmeyer posé sur un agitateur magnétique"></svg><div class="ti-pan"><p class="ti-lu"></p><div class="' + T.rang + '">' +
      bouton(T.go, 'data-robinet', '') + bouton(T.bt, 'data-v="1"', '+ 1 mL') + bouton(T.bt, 'data-v=".05"', '+ 1 goutte') + '</div><div class="' + T.rang + '">' + bouton(T.bt, 'data-thio', '') + bouton(T.bt, 'data-eq', 'C\u2019est l\u2019équivalence&nbsp;!') + '</div><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.bt, 'data-raz', 'Recommencer') + bouton(T.bt, 'data-neuf', 'Autre échantillon') + '</div></div></div>';
    var svg = $(el, 'svg'), msg = $(el, '.ti-m'), rob = $(el, '[data-robinet]');
    function dessin(goutte) {
      var b = '', i, Y = function (x) { return 22 + 224 * x / 25; }, c = teinte(r, v, ve, thio && r === 1), cb = r ? EAU : [140, 24, 112], y = Y(v), g;
      /* burette */
      b += '<rect x="93" y="' + y.toFixed(1) + '" width="24" height="' + (252 - y).toFixed(1) + '" fill="rgb(' + cb + ')" fill-opacity="' + (r ? T.eau : .9) + '"/><path d="M101 252h8v34h-8z" fill="rgb(' + cb + ')" fill-opacity="' + (r ? T.eau : .9) + '"/>';
      b += '<path d="M93 8V250Q93 256 101 258V286L105 296L109 286V258Q117 256 117 250V8" fill="none" stroke="' + T.verre + '" stroke-width="' + T.epv + '" stroke-linejoin="round" stroke-linecap="round"/>';
      for (i = 0; i <= 25; i++) { b += '<path d="M93 ' + Y(i).toFixed(1) + 'h' + (i % 5 ? 7 : 12) + '" stroke="' + T.trait + '" stroke-width="' + (i % 5 ? T.ep * .6 : T.ep) + '"/>' + (i % 5 ? '' : texte(T, 86, Y(i) + 5, i, 14, T.gris, 'end')); }
      b += '<g transform="rotate(' + (ouvert ? 90 : 0) + ' 105 270)"><rect x="88" y="265" width="34" height="10" rx="4" fill="' + T.col.B + '"/></g>';
      if (goutte) { b += '<circle cx="105" cy="' + (300 + goutte * 44).toFixed(1) + '" r="3.4" fill="rgb(' + (r ? [150, 175, 190] : cb) + ')"/>'; }
      /* erlenmeyer et agitateur */
      b += '<path d="M72 358H138L150 383Q153 392 143 392H67Q57 392 60 383Z" fill="' + c + '" fill-opacity="' + (c === 'rgb(' + EAU + ')' ? T.eau : .95) + '"/><path d="M91 308V328L60 383Q56 392 67 392H143Q154 392 150 383L119 328V308M86 308H96M114 308H124" fill="none" stroke="' + T.verre + '" stroke-width="' + T.epv + '" stroke-linejoin="round" stroke-linecap="round"/>';
      b += '<rect x="' + (105 - 13 * Math.abs(Math.cos(tps * 5))).toFixed(1) + '" y="383" width="' + (26 * Math.abs(Math.cos(tps * 5)) + .1).toFixed(1) + '" height="6" rx="3" fill="' + T.barreau + '"/><rect x="42" y="395" width="126" height="26" rx="6" fill="' + T.metal + '" stroke="' + T.trait + '" stroke-width="' + T.ep * .6 + '"/><circle cx="105" cy="408" r="6" fill="' + T.barreau + '"/>';
      /* loupe sur le niveau du liquide */
      g = function (x) { return 116 + (x - v) * 58; };
      b += '<path d="M118 ' + y.toFixed(1) + 'L196 92" stroke="' + T.gris + '" stroke-width="1.4" stroke-dasharray="3 4"/><clipPath id="' + T.id + 'lp"><circle cx="248" cy="116" r="64"/></clipPath><circle cx="248" cy="116" r="64" fill="' + T.loupe + '"/><g clip-path="url(#' + T.id + 'lp)"><rect x="222" y="116" width="110" height="80" fill="rgb(' + cb + ')" fill-opacity="' + (r ? T.eau : .85) + '"/><path d="M222 40V200" stroke="' + T.verre + '" stroke-width="' + T.epv + '"/>';
      for (i = Math.max(0, Math.floor((v - 1.2) * 10)); i <= Math.min(250, (v + 1.2) * 10); i++) { b += '<path d="M222 ' + g(i / 10).toFixed(1) + 'h' + (i % 10 ? (i % 5 ? 12 : 20) : 28) + '" stroke="' + (i / 10 > v && !r ? '#fff' : T.trait) + '" stroke-width="' + (i % 10 ? 1.2 : 2) + '"/>' + (i % 10 ? '' : texte(T, 216, g(i / 10) + 6, i / 10, 17, T.txt, 'end')); }
      b += '</g><circle cx="248" cy="116" r="64" fill="none" stroke="' + T.gris + '" stroke-width="' + (T.epv + 1) + '"/>';
      b += texte(T, 172, 350, fu(REAC[r].A), 17, T.col.A, 'start') + texte(T, 172, 370, 'V = 20,0 mL', 14, T.gris, 'start') + texte(T, 130, 236, fu(REAC[r].B), 17, T.col.B, 'start') + texte(T, 130, 256, dec(REAC[r].cB * 1000, r ? 1 : 2) + ' mmol/L', 14, T.gris, 'start');
      svg.innerHTML = b;
      $(el, '.ti-lu').innerHTML = 'volume versé&nbsp;: <b>' + dec(v, 2) + '&nbsp;mL</b>';
    }
    function maj(m) {
      var x = REAC[r], th = $(el, '[data-thio]');
      rob.innerHTML = ouvert ? 'Fermer le robinet' : 'Ouvrir le robinet'; th.hidden = r !== 1; th.innerHTML = thio ? 'Avec thiodène ✓' : 'Ajouter du thiodène';
      $$(el, '[data-r]').forEach(function (b) { b.classList.toggle('on', +b.dataset.r === r); });
      if (m) { msg.innerHTML = m; } dessin();
    }
    function intro() { return r ? 'Versez jusqu\u2019à la décoloration complète, à une goutte près.' : 'Versez jusqu\u2019à ce qu\u2019une teinte rose persiste, à une goutte près.'; }
    function raz() { v = 0; ouvert = false; trouve = false; maj(intro()); }
    function neuf() { ve = .05 * Math.round(160 + Math.random() * 180); essai = 0; raz(); }
    function verse(d) { if (v >= 25) { ouvert = false; maj('La burette est vide.'); return; } v = Math.min(25, Math.round((v + d) * 1000) / 1000); }
    function bilan() {
      var x = REAC[r], e = v - ve, nb, na; ouvert = false;
      if (e < -.026) { maj(r ? 'Pas encore&nbsp;: il reste du diiode dans l\u2019erlenmeyer.' : 'Pas encore&nbsp;: les ions ' + fh('MnO4^-') + ' versés ont tous réagi, il reste donc des ions ' + fh('Fe^2+') + '.'); return; }
      if (e > .076) { essai++; maj('L\u2019équivalence est dépassée. Recommencez&nbsp;: versez vite jusqu\u2019à ' + Math.max(1, Math.floor(ve - .6)) + '&nbsp;mL, puis goutte à goutte.'); return; }
      nb = x.cB * v * 1e-3; na = nb * x.a / x.b; trouve = true;
      maj('<span class="ti-cal"><b><i>V</i><sub>E</sub> = ' + dec(v, 2) + '&nbsp;mL</b><br><i>n</i>(' + fh(x.B) + ') = <i>C</i><sub>B</sub> × <i>V</i><sub>E</sub> = ' + sci(nb) + '&nbsp;mol<br><i>n</i>(' + fh(x.A) + ') = ' + (x.a > 1 ? x.a + ' × <i>n</i>(' + fh(x.B) + ')' : '<i>n</i>(' + fh(x.B) + ') / 2') + ' = ' + sci(na) + '&nbsp;mol<br><i>C</i>(' + fh(x.A) + ') = <span class="nb">' + sci(na / .02) + '&nbsp;mol/L</span></span>');
      if (T.suite) { T.suite(); }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.dataset.r) { r = +b.dataset.r; thio = false; neuf(); }
      if (b.dataset.v) { ouvert = false; verse(+b.dataset.v); if (v < 25) { maj(trouve ? intro() : ''); trouve = false; } if (!CALME) { var a = anime(260, function (q) { if (!ouvert) { dessin(q < 1 ? q : 0); } }); } }
      if (b.hasAttribute('data-robinet')) { ouvert = !ouvert; trouve = false; if (!ouvert) { v = Math.round(v * 20) / 20; } maj(ouvert ? intro() : ''); }
      if (b.hasAttribute('data-thio')) { thio = !thio; maj(thio ? 'Avec le thiodène, la moindre trace de diiode donne un bleu intense.' : intro()); }
      if (b.hasAttribute('data-eq')) { bilan(); }
      if (b.hasAttribute('data-raz')) { raz(); }
      if (b.hasAttribute('data-neuf')) { neuf(); }
    });
    neuf();
    return { raz: raz, pas: function (dt) { tps += dt; if (ouvert) { verse(.8 * dt); if (ouvert) { dessin((tps * 6) % 1); } } else if (!CALME) { var a = $(svg, 'rect[y="383"]'), w = 26 * Math.abs(Math.cos(tps * 5)) + .1; if (a) { a.setAttribute('width', w.toFixed(1)); a.setAttribute('x', (105 - w / 2).toFixed(1)); } } } };
  };

  /* ------------------------------------------------------------------ quantités dans le bécher en fonction du volume versé */
  Ti.courbes = function (el, T) {
    var r = 0, v = 0, VE = 10, VM = 20, occupe = null;
    el.innerHTML = '<div class="' + T.seg + '">' + REAC.map(function (x, i) { return '<button type="button" data-r="' + i + '">' + fh(x.A) + ' titré par ' + fh(x.B) + '</button>'; }).join('') + '</div><p class="ti-leg"></p><svg class="ti-svg" role="img" aria-label="Quantités de matière dans le bécher en fonction du volume versé"></svg><div class="' + T.rang + '">' + bouton(T.go, 'data-go', 'Verser') + '<label class="ti-cur"><span><i>V</i> = <b class="ti-v"></b></span><input type="range" min="0" max="200" step="1" value="0" aria-label="Volume versé"></label></div><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), cur = $(el, 'input'), go = $(el, '[data-go]');
    function esp() { var x = REAC[r], n0 = x.nA, nb = n0 * x.b / x.a, xe = n0 / x.a; return [[x.A, 'A', function (q) { return n0 * Math.max(0, 1 - q / VE); }], [x.B, 'B', function (q) { return nb * Math.max(0, q / VE - 1); }]].concat(x.P.map(function (p, i) { return [p[0], i ? 'Q' : 'P', function (q) { return p[1] * xe * Math.min(1, q / VE); }]; })); }
    function dessin() {
      var W = T.W(el), et = W < 560, u = T.u(W), H = (et ? 300 : T.hc || 330) * u, E = esp(), M = Math.max(E[0][2](0), E[1][2](VM), E[2][2](VM)) * 1.12, bw = (et ? 0 : 120) * u, x0 = bw + (et ? 26 : 74) * u, x1 = W - 22 * u, y0 = H - 40 * u, y1 = 26 * u, b = '', X = function (q) { return x0 + (x1 - x0) * q / (VM * 1.03); }, Y = function (n) { return y0 - (y0 - y1) * n / M; }, i, c = teinte(r, v, VE), z = 15 * u;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      if (!et) { var h = (62 + 34 * v / VM) * u, yb = y0, xb = 8 * u; b += '<path d="M' + xb + ' ' + (yb - h) + 'h' + bw + 'v' + (h - 10 * u) + 'q0 ' + 10 * u + ' ' + -10 * u + ' ' + 10 * u + 'h' + (20 * u - bw) + 'q' + -10 * u + ' 0 ' + -10 * u + ' ' + -10 * u + 'z" fill="' + c + '" fill-opacity="' + (c === 'rgb(' + EAU + ')' ? T.eau : .95) + '"/><path d="M' + (xb - 5 * u) + ' ' + (yb - 128 * u) + 'H' + xb + 'V' + (yb - 10 * u) + 'q0 ' + 10 * u + ' ' + 10 * u + ' ' + 10 * u + 'h' + (bw - 20 * u) + 'q' + 10 * u + ' 0 ' + 10 * u + ' ' + -10 * u + 'V' + (yb - 128 * u) + 'h' + 5 * u + '" fill="none" stroke="' + T.verre + '" stroke-width="' + T.epv + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
      if (v >= VE) { b += '<path d="M' + X(VE) + ' ' + y0 + 'V' + y1 + '" stroke="' + T.eq + '" stroke-width="' + T.epv + '" stroke-dasharray="6 6"/>' + texte(T, X(VE), y0 + 28 * u, 'V<tspan font-size="' + z * .75 + '" dy="4">E</tspan>', z * 1.15, T.eq); }
      b += '<path d="M' + x0 + ' ' + (y1 - 8 * u) + 'V' + y0 + 'H' + (x1 + 6 * u) + '" fill="none" stroke="' + T.trait + '" stroke-width="' + T.epv + '"/><path d="M' + (x0 - 5 * u) + ' ' + (y1 - 4 * u) + 'L' + x0 + ' ' + (y1 - 16 * u) + 'L' + (x0 + 5 * u) + ' ' + (y1 - 4 * u) + 'ZM' + (x1 + 4 * u) + ' ' + (y0 - 5 * u) + 'L' + (x1 + 16 * u) + ' ' + y0 + 'L' + (x1 + 4 * u) + ' ' + (y0 + 5 * u) + 'Z" fill="' + T.trait + '"/>' + texte(T, x0 + 12 * u, y1 - 5 * u, 'quantité dans le mélange', z, T.gris, 'start') + texte(T, x1 + 10 * u, y0 + 27 * u, 'volume versé', z, T.gris, 'end');
      E.forEach(function (e, i) {
        var P = [[0, e[2](0)]]; if (v > VE) { P.push([VE, e[2](VE)]); } P.push([v, e[2](v)]); if (!v) { P = [P[0], P[0]]; }
        var o = e[1] === 'B' ? -T.epv * .5 : 0;
        b += '<path d="M' + P.map(function (q) { return X(q[0]).toFixed(1) + ' ' + (Y(q[1]) + o).toFixed(1); }).join('L') + '" fill="none" stroke="' + T.col[e[1]] + '" stroke-width="' + T.tr + '" stroke-linejoin="round" stroke-linecap="round"' + (e[1] === 'Q' ? ' stroke-dasharray="' + T.tr * 2.4 + ' ' + T.tr * 1.9 + '"' : '') + '/>';
      });
      E.forEach(function (e) { b += '<circle cx="' + X(v).toFixed(1) + '" cy="' + Y(e[2](v)).toFixed(1) + '" r="' + T.pt * u + '" fill="' + T.col[e[1]] + '" stroke="' + T.bord + '" stroke-width="' + T.ep + '"/>'; });
      svg.innerHTML = b;
      $(el, '.ti-leg').innerHTML = E.map(function (e, i) { return '<span class="nb" style="color:' + T.enct[e[1]] + '"><i style="background:' + T.col[e[1]] + '"></i>' + fh(e[0]) + (i ? (i > 1 ? '' : ' (titrant)') : ' (titré)') + '</span>'; }).join('');
      $(el, '.ti-v').textContent = dec(v, 1) + ' mL';
    }
    function maj() {
      var x = REAC[r], m; dessin(); cur.value = Math.round(v * 10);
      $$(el, '[data-r]').forEach(function (b) { b.classList.toggle('on', +b.dataset.r === r); });
      if (v < .05) { m = 'Rien n\u2019est encore versé.'; }
      else if (v < VE - .05) { m = '<b>Avant l\u2019équivalence.</b> ' + fh(x.B) + ' est limitant&nbsp;: sitôt versé, il disparaît.'; }
      else if (v < VE + .05) { m = '<b>À l\u2019équivalence.</b> Les deux réactifs sont épuisés en même temps.'; }
      else { m = '<b>Après l\u2019équivalence.</b> ' + fh(x.A) + ' est épuisé&nbsp;: ' + fh(x.B) + ' ne réagit plus et s\u2019accumule.'; }
      $(el, '.ti-m').innerHTML = m; go.innerHTML = occupe ? 'Pause' : (v >= VM ? 'Recommencer' : 'Verser');
      if (T.suite) { T.suite(v); }
    }
    function arret() { if (occupe) { occupe(); occupe = null; } }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'), d; if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.dataset.r) { arret(); r = +b.dataset.r; v = 0; maj(); }
      if (b.hasAttribute('data-go')) {
        if (occupe) { arret(); maj(); return; } if (v >= VM) { v = 0; } d = v;
        occupe = anime((VM - d) * 400, function (q) { var w = d + (VM - d) * q; v = w; if (q < 1) { maj(); } }, function () { occupe = null; v = VM; maj(); }); if (CALME) { occupe = null; maj(); }
      }
    });
    cur.addEventListener('input', function () { arret(); v = +cur.value / 10; maj(); });
    if (T.redim) { window.addEventListener('resize', dessin); }
    maj(); return { raz: function () { arret(); v = 0; maj(); } };
  };

  /* habillage : aplats, traits épais. Titré en jaune, titrant en rose, produits en bleu et en vert */
  var T = { W: function () { return 1000; }, u: function () { return 1.32; }, id: 'd', col: { A: '#ffd84d', B: '#ff95ca', P: '#62baff', Q: '#9be86a' }, fond: { A: '#ffd84d', B: '#c2378f', P: '#62baff' }, enc: { A: '#17242b', B: '#fff', P: '#17242b' }, enct: { A: '#ffe27a', B: '#ffb0d8', P: '#9ad6ff', Q: '#b9f09a' },
    ep: 2.4, epv: 5, hc: 290, tr: 7, pt: 7, gras: 800, eau: .4, txt: '#fff8e8', sombre: '#fff8e8', gris: '#c9d3d8', trait: '#dff1fa', verre: '#dff1fa', bord: '#fff8e8', metal: '#5c6e73', barreau: '#fff8e8', loupe: 'var(--fond2)', eq: '#9be86a',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan ti-m', blur: true };
  SonW.def('compte', { build: function (el, inst) { el.classList.add('ti-w'); inst.s.a = Ti.compte(el, T); } });
  SonW.def('burette', { build: function (el, inst) { el.classList.add('ti-w'); inst.s.a = Ti.burette(el, T); }, tick: function (el, inst, t, dt) { inst.s.a.pas(dt); } });
  /* ------------------------------------------------------------------ où placer l'œil ? (même animation que js/burette-bande.js du site de cours)
     Planche de 8 × 6 vues (18 px/mm) : 21 sans bande, 21 avec bande (œil de -10 à +10 cm), puis 5 avec bande pour un œil décalé de 2 à 10 cm vers la droite. */
  var BAS = [-0.86, -0.75, -0.58, -0.47, -0.31, -0.19, -0.08, 0.08, 0.19, 0.31, 0.42, 0.53, 0.64, 0.75, 0.86, 0.97, 1.08, 1.19, 1.31, 1.36, 1.47];
  var PIN = [-0.14, 0, 0.13, 0.30, 0.44, 0.57, 0.69, 0.82, 0.94, 1.06, 1.17, 1.28, 1.39, 1.5, 1.6, 1.69, 1.78, 1.86, 1.95, 2.05, 2.14];
  Ti.oeil = function (el, T) {
    var cote = false, d = 0, MM = 12.73;
    el.innerHTML = '<div class="' + T.seg + '"><button type="button" data-c="0" class="on">l\u2019œil monte ou descend</button><button type="button" data-c="1">l\u2019œil se décale sur le côté</button></div><div class="bu-trio"></div>' +
      '<div class="' + T.rang + '"><label class="ti-cur"><span></span><input type="range" min="-10" max="10" step="1" value="0" aria-label="Position de l\u2019œil, en centimètres"></label></div><p class="' + T.msg + '" aria-live="polite"></p>';
    var z = $(el, '.bu-trio'), cur = $(el, 'input'), et = $(el, '.ti-cur > span'), msg = $(el, '.ti-m');
    function y(h) { return (8 - h) * 18; }
    function lu(h) { return 12.4 - (h - BAS[10]) / MM; }
    function vue(n, miroir, h, nom) {
      var b = '<svg viewBox="0 0 240 288" role="img" aria-label="' + nom + '"><g' + (miroir ? ' transform="translate(240 0) scale(-1 1)"' : '') + '><svg width="240" height="288" preserveAspectRatio="none" viewBox="' + (240 * (n % 8) + 1) + ' ' + (288 * Math.floor(n / 8) + 2) + ' 238 284"><image href="/titrage/menisques.webp" width="1920" height="1728"/></svg></g>';
      for (var k = 118; k <= 130; k++) {
        var g = y(BAS[10] - (k / 10 - 12.4) * MM); if (g < 3 || g > 285) { continue; }
        b += '<path d="M12 ' + g.toFixed(1) + 'h' + (k % 10 ? (k % 5 ? 40 : 56) : 74) + '" stroke="#1E293B" stroke-width="' + (k % 10 ? 1.7 : 2.6) + '"/>';
        if (k % 10 === 0 && g > 16 && g < 276) { b += '<text x="176" y="' + (g + 9).toFixed(1) + '" font-size="27" font-weight="800" fill="#1E293B">' + k / 10 + '</text>'; }
      }
      return '<figure>' + b + '<path d="M0 ' + y(h).toFixed(1) + 'H240" stroke="#E11D48" stroke-width="3.2"/></svg><figcaption>' + nom + '&nbsp;: <b>' + dec(lu(h), 2) + '&nbsp;mL</b></figcaption></figure>';
    }
    function oeil(x, yy, a) { return '<g transform="translate(' + x + ' ' + yy + ') rotate(' + a.toFixed(1) + ')"><path d="M-22 0Q0 -21 22 0Q0 21 -22 0Z" fill="#fff" stroke="#17242b" stroke-width="2"/><circle cx="8" r="9" fill="#2A6BC4"/><circle cx="10" r="4" fill="#0B1530"/></g>'; }
    function schema() {
      var e, f, x;
      if (!cote) {
        e = 150 - 9 * d; f = 150 + (e - 150) * 32 / 152;
        return '<path d="M158 20V274H222V20" fill="#fff8e8" stroke="' + T.verre + '" stroke-width="4"/><path d="M160 130Q165 150 190 150T220 130V272H160Z" fill="#f29ac9"/><path d="M223 20V275" stroke="#62a0ff" stroke-width="7"/><path d="M6 150H156" stroke="' + T.gris + '" stroke-width="2" stroke-dasharray="4 6"/><path d="M42 ' + e + 'L190 150" stroke="#E11D48" stroke-width="3"/><circle cx="158" cy="' + f.toFixed(1) + '" r="6.5" fill="#E11D48"/>' + oeil(26, e, Math.atan2(150 - e, 152) * 57.3) + texte(T, 92, 22, 'vue de côté', 18, T.gris);
      }
      x = 120 + 8 * d;
      return '<circle cx="120" cy="104" r="46" fill="#f29ac9" stroke="' + T.verre + '" stroke-width="8"/><path d="M102 56.5A50 50 0 0 1 138 56.5" fill="none" stroke="#62a0ff" stroke-width="9"/><path d="M120 250V60" stroke="' + T.gris + '" stroke-width="2" stroke-dasharray="4 6"/><path d="M' + x + ' 236L' + (120 - (x - 120) * 46 / 150).toFixed(1) + ' 58" stroke="#E11D48" stroke-width="3"/>' + oeil(x, 254, -90 - Math.atan2(x - 120, 150) * 57.3) + texte(T, 120, 22, 'vue de dessus', 18, T.gris);
    }
    function maj() {
      var i = cote ? 10 : d + 10, n = cote && d ? 41 + Math.round(Math.abs(d) / 2) : 21 + i, e = Math.abs(lu(PIN[i]) - lu(PIN[10]));
      z.innerHTML = '<figure><svg viewBox="0 0 240 288" role="img" aria-label="Position de l\u2019œil">' + schema() + '</svg><figcaption>&nbsp;</figcaption></figure>' + vue(i, false, BAS[i], 'bas du ménisque') + vue(n, cote && d < 0, PIN[i], 'pincement');
      et.textContent = d ? Math.abs(d) + ' cm ' + (cote ? (d < 0 ? 'à gauche' : 'à droite') : (d < 0 ? 'trop bas' : 'trop haut')) : 'bien en face';
      msg.innerHTML = d === 0 ? (cote ? 'Les deux pointes sont l\u2019une au-dessus de l\u2019autre.' : 'L\u2019œil est à la bonne hauteur.') : cote ? 'Le «&nbsp;x&nbsp;» <b>se déforme</b>&nbsp;: se replacer en face.' : 'On lit <b>' + dec(e, 2) + '&nbsp;mL de ' + (d > 0 ? 'moins' : 'plus') + '</b>, et le «&nbsp;x&nbsp;» reste net.';
    }
    function choix(c) { cote = c; d = 0; cur.step = c ? 2 : 1; cur.value = 0; $$(el, '[data-c]').forEach(function (b) { b.classList.toggle('on', (b.getAttribute('data-c') === '1') === c); }); maj(); }
    $$(el, '[data-c]').forEach(function (b) { b.addEventListener('click', function () { choix(b.getAttribute('data-c') === '1'); }); });
    cur.addEventListener('input', function () { d = +cur.value; maj(); });
    maj(); return { raz: function () { choix(false); } };
  };
  SonW.def('oeil', { build: function (el, inst) { el.classList.add('ti-w'); inst.s.a = Ti.oeil(el, T); }, leave: function (el, inst) { inst.s.a.raz(); } });
  SonW.def('courbes', { build: function (el, inst) { el.classList.add('ti-w'); inst.s.a = Ti.courbes(el, T); }, leave: function (el, inst) { inst.s.a.raz(); } });
})();
