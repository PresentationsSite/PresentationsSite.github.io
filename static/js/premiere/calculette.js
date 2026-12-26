/*
 * Présentation « Calculette » (1re spé) : animation.
 * Chargée par {{< premiere-scripts "calculette" >}}, placée par <div class="sw" data-w="releve"></div> (voir js/son/core.js).
 *
 *   releve   des mesures simulées s'empilent sur un axe ; moyenne et écart-type expérimental se mettent à jour
 *            data-m="u" : affiche l'incertitude-type s/√n à la place de la bande d'écart-type
 *   film     vidéo et étapes cliquables : data-t = instant (s) où l'étape commence ; celle en cours est mise en valeur
 */
(function () {
  'use strict';
  var SonW = window.SonW, MU = 100, SD = 1.1, MAX = 100, A = 96, Z = 104, PAS = .2;
  function X(v) { return 60 + (v - A) / (Z - A) * 880; }
  function dec(x, d) { return x.toFixed(d).replace('.', ','); }
  function tirage() { var v; do { v = MU + SD * Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()); } while (v < A + .3 || v > Z - .3); return Math.round(v * 10) / 10; }
  function texte(x, y, s, c, a, z) { return '<text x="' + x.toFixed(1) + '" y="' + y + '" fill="' + c + '" text-anchor="' + (a || 'middle') + '" font-size="' + (z || 22) + '" font-weight="800">' + s + '</text>'; }
  function bilan(L) {
    var n = L.length, m = 0, q = 0;
    L.forEach(function (v) { m += v / n; });
    L.forEach(function (v) { q += (v - m) * (v - m); });
    return { n: n, m: m, s: n > 1 ? Math.sqrt(q / (n - 1)) : NaN };
  }
  function dessin(L, r, u) {
    var b = '', v, tas = {}, d = u ? r.s / Math.sqrt(r.n) : r.s, c = u ? '#ffb86b' : '#9be86a';
    if (r.n > 1) { b += '<rect x="' + X(r.m - d).toFixed(1) + '" y="34" width="' + (X(r.m + d) - X(r.m - d)).toFixed(1) + '" height="266" rx="6" fill="' + c + '" opacity=".34"/>'; }
    b += '<path d="M40 300H960" stroke="#fff8e8" stroke-width="4" stroke-linecap="round"/>';
    for (v = A; v <= Z; v++) { b += '<path d="M' + X(v) + ' 300v9" stroke="#fff8e8" stroke-width="3" stroke-linecap="round"/>' + texte(X(v), 334, v, '#c9d3d8'); }
    b += texte(978, 334, 'g', '#c9d3d8');
    L.forEach(function (w) {
      var k = Math.round((w - MU) / PAS), h = tas[k] = (tas[k] || 0) + 1;
      b += '<circle cx="' + X(MU + k * PAS).toFixed(1) + '" cy="' + (289 - (h - 1) * 22).toFixed(1) + '" r="10" fill="#8fcdff" stroke="#17242b" stroke-width="2"/>';
    });
    if (r.n) { b += '<path d="M' + X(r.m).toFixed(1) + ' 30V300" stroke="#ffd84d" stroke-width="4"/>' + texte(X(r.m), 22, 'moyenne', '#ffd84d'); }
    return b;
  }
  SonW.def('releve', {
    build: function (el) {
      var u = el.getAttribute('data-m') === 'u', L = [];
      el.classList.add('ca-releve');
      el.innerHTML = '<svg viewBox="0 0 1000 345" font-family="Nunito, sans-serif" role="img" aria-label="Mesures d’une même masse, rangées sur un axe gradué en grammes"></svg><div class="ca-val" aria-live="polite"></div><p class="ca-m"></p><div class="w-rang"><button type="button" class="w-go" data-p="1">1 mesure</button><button type="button" class="w-go" data-p="10">10 mesures</button><button type="button" data-p="0">Effacer</button></div>';
      var g = el.querySelector('svg'), val = el.querySelector('.ca-val'), m = el.querySelector('.ca-m');
      function maj() {
        var r = bilan(L), t;
        g.innerHTML = dessin(L, r, u);
        val.innerHTML = '<span><i>n</i> = ' + r.n + '</span><span style="color:#ffd84d">moyenne&nbsp;: ' + (r.n ? dec(r.m, 2) + '&nbsp;g' : '…') + '</span><span style="color:#9be86a"><i>s</i> = ' + (r.n > 1 ? dec(r.s, 2) + '&nbsp;g' : '…') + '</span>' + (u ? '<span style="color:#ffb86b"><i>s</i>/√<i>n</i> = ' + (r.n > 1 ? dec(r.s / Math.sqrt(r.n), 2) + '&nbsp;g' : '…') + '</span>' : '');
        if (!r.n) { t = 'On pèse plusieurs fois la même quantité d’eau.'; }
        else if (r.n === 1) { t = 'Une seule mesure ne dit rien de la dispersion.'; }
        else if (r.n < 20) { t = u ? 'La moyenne bouge encore à chaque nouvelle mesure.' : '<i>s</i> change beaucoup d’une mesure à l’autre.'; }
        else { t = u ? 'La moyenne se stabilise&nbsp;: son incertitude diminue.' : '<i>s</i> se stabilise, sans tendre vers zéro.'; }
        m.innerHTML = t;
        el.querySelectorAll('.w-go').forEach(function (b) { b.disabled = r.n >= MAX; });
      }
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-p]'), p, i;
        if (!b) { return; }
        p = +b.getAttribute('data-p');
        if (!p) { L = []; }
        for (i = 0; i < p && L.length < MAX; i++) { L.push(tirage()); }
        maj();
      });
      maj();
    }
  });

  SonW.def('film', {
    build: function (el) {
      var v = el.querySelector('video'), play = el.querySelector('.cf-play'), E = [].slice.call(el.querySelectorAll('[data-t]'));
      function lire() { var p = v.play(); if (p && p.catch) { p.catch(function () {}); } }
      function maj() {
        var k = -1;
        if (el.classList.contains('vu')) { E.forEach(function (b, i) { if (v.currentTime >= +b.getAttribute('data-t') - .05) { k = i; } }); }
        E.forEach(function (b, i) { b.classList.toggle('on', i === k); });
      }
      v.controls = false; // les commandes n'apparaissent qu'une fois la lecture lancée
      play.addEventListener('click', lire);
      E.forEach(function (b) { b.addEventListener('click', function () { v.currentTime = +b.getAttribute('data-t'); lire(); }); });
      v.addEventListener('play', function () { el.classList.add('vu'); v.controls = true; maj(); });
      v.addEventListener('timeupdate', maj);
      v.addEventListener('seeked', maj);
    }
  });
})();
