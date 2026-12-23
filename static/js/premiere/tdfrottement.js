/*
 * Présentation « Frottements fluides » (1re spé) : animation synchronisée avec la vidéo.
 * Chargée par {{< premiere-scripts "tdfrottement" >}}, placée par <div class="sw" data-w="goutte" data-m="x|e"></div> (voir js/son/core.js).
 *   data-m="x"  distance parcourue, relevée toutes les 2 s sur la vidéo
 *   data-m="e"  énergies entre A et B
 */
(function () {
  'use strict';
  var SonW = window.SonW, D = [0.0, 1.6, 3.3, 4.9, 6.6, 8.2, 10.0, 11.7, 13.4, 15.0, 16.6, 18.1, 19.6, 21.1], T0 = 6, TA = 12.35, TB = 23;
  var W = '#fff8e8', G = '#c9d3d8', BL = '#8fcdff', FB = '#62baff', VE = '#9be86a', RO = '#ff8f7d', OR = '#ff9a4a', JA = '#ffd84d';
  function tx(x, y, m, z, c, a) { return '<text x="' + x + '" y="' + y + '" font-size="' + z + '" fill="' + (c || W) + '" text-anchor="' + (a || 'middle') + '" font-weight="800">' + m + '</text>'; }
  function li(x1, y1, x2, y2, c, w, o) { return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (o || '') + '/>'; }
  function axes(X, Y, xm, ym) { return li(X(0), Y(0), X(xm) + 26, Y(0), W, 3) + li(X(0), Y(0), X(0), Y(ym) - 22, W, 3) + '<path d="M' + (X(xm) + 38) + ' ' + Y(0) + 'l-14 -7v14ZM' + X(0) + ' ' + (Y(ym) - 34) + 'l-7 14h14Z" fill="' + W + '"/>'; }
  function ei(m, i) { return '<tspan font-family="Georgia, serif" font-style="italic">' + m + '</tspan><tspan font-size="70%" dy="5">' + i + '</tspan><tspan dy="-5">&#8203;</tspan>'; }

  function dist(t) {
    var X = function (s) { return 74 + (s - T0) * 18; }, Y = function (d) { return 372 - d * 14.4; }, k, b = '', n = Math.floor((t - T0) / 2 + 1e-6);
    for (k = 0; k <= 20; k += 5) { b += li(74, Y(k), X(32), Y(k), '#ffffff2e', 1.6) + tx(62, Y(k) + 7, k, 20, G, 'end'); }
    for (k = 6; k <= 32; k += 4) { b += tx(X(k), 398, k, 20, G); }
    b += '<g>' + axes(function (s) { return X(s + T0); }, Y, 26, 21) + '</g>' + tx(88, 46, 'distance (cm)', 21, W, 'start') + tx(X(32) + 34, 424, 'temps (s)', 21, W, 'end');
    if (n >= 13) { b += li(X(6), Y(0), X(32), Y(D[13]), JA, 3, ' stroke-dasharray="2 9"'); }
    for (k = 0; k <= Math.min(n, 13); k++) { b += '<circle cx="' + X(T0 + 2 * k) + '" cy="' + Y(D[k]) + '" r="7.5" fill="' + JA + '" stroke="#17242b" stroke-width="2"/>'; }
    return b;
  }
  function ener(t) {
    var s = Math.max(0, Math.min(1, (t - TA) / (TB - TA))), X = function (d) { return 74 + d * 36; }, Y = function (e) { return 372 - e * 92; }, x = X(9 * s), k, b = '';
    for (k = 1; k <= 3; k++) { b += li(74, Y(k), X(9), Y(k), '#ffffff2e', 1.6) + tx(62, Y(k) + 7, k, 20, G, 'end'); }
    b += tx(62, Y(0) + 7, 0, 20, G, 'end') + tx(X(0), 402, 'A', 22) + tx(X(9), 402, 'B', 22) + tx(X(4.5), 402, '9,0 cm', 20, G);
    b += '<path d="M' + X(0) + ' ' + Y(2.96) + 'H' + x + 'V' + Y(2.96 * (1 - s)) + 'Z" fill="' + OR + '" opacity=".55"/>' + axes(X, Y, 9, 3);
    b += li(X(0), Y(2.96), x, Y(2.96 * (1 - s)), VE, 9) + li(X(0), Y(2.96), x, Y(2.96 * (1 - s)), FB, 3.4, ' stroke-dasharray="9 11"') + li(X(0), Y(0) - 2, x, Y(0) - 2, RO, 5);
    b += tx(88, 46, 'énergie (µJ)', 21, W, 'start');
    var h = 276, y = Y(0), e = h * (1 - s); b += '<rect x="482" y="' + (y - h) + '" width="56" height="' + (h - e) + '" fill="' + OR + '"/><rect x="482" y="' + (y - e) + '" width="56" height="' + e + '" fill="' + FB + '"/><rect x="482" y="' + (y - h) + '" width="56" height="' + h + '" fill="none" stroke="' + W + '" stroke-width="3" rx="4"/>';
    b += tx(290, 46, ei('E', 'm'), 23, VE) + tx(350, 46, ei('E', 'pp') + '′', 23, BL) + tx(410, 46, ei('E', 'c'), 23, RO) + tx(510, 82, 'chaleur', 21, OR);
    return b;
  }
  SonW.def('goutte', {
    build: function (el, inst) {
      var e = el.getAttribute('data-m') === 'e', a = e ? TA : 0, z = e ? TB : 33, s = inst.s;
      el.classList.add('fr-w');
      el.innerHTML = '<video src="/tdfrottement/goutte.mp4#t=' + a + '" muted playsinline preload="auto" aria-label="Chute de la goutte dans l’huile"></video><div><svg viewBox="0 0 600 432" font-family="Nunito, sans-serif" role="img" aria-label="' + (e ? 'Énergies de la goutte entre A et B' : 'Distance parcourue par la goutte au cours du temps') + '"></svg><p class="w-bilan"></p><div class="w-rang"><button type="button" class="w-go">Lancer</button><input type="range" min="' + a + '" max="' + z + '" step="0.05" value="' + a + '" aria-label="Temps de la vidéo"></div></div>';
      var v = el.querySelector('video'), g = el.querySelector('svg'), m = el.querySelector('.w-bilan'), b = el.querySelector('.w-go'), r = el.querySelector('input'), der = -1, txt = '', lib = '';
      v.muted = true; s.v = v;
      function pose(t) { try { v.currentTime = t; } catch (x) { /* vidéo pas encore chargée */ } }
      b.addEventListener('click', function () {
        if (!v.paused) { v.pause(); return; }
        if (v.currentTime >= z - .06 || v.currentTime < a) { pose(a); }
        var p = v.play(); if (p && p.catch) { p.catch(function () {}); }
      });
      r.addEventListener('input', function () { v.pause(); pose(+r.value); });
      s.maj = function () {
        var t = Math.max(a, v.currentTime), n, l;
        if (t >= z && !v.paused) { v.pause(); }
        t = Math.min(t, z); l = v.paused ? (t >= z - .06 ? 'Revoir' : 'Lancer') : 'Pause';
        if (l !== lib) { b.textContent = lib = l; }
        if (Math.abs(t - der) < .02) { return; }
        der = t; g.innerHTML = e ? ener(t) : dist(t); if (document.activeElement !== r || !v.paused) { r.value = t; }
        n = e ? (t >= z - .06 ? 'La goutte ne prend pas de vitesse&nbsp;: tout ce que la réserve perd devient <b>chaleur</b>.' : 'L’énergie cinétique est si petite qu’elle se confond avec l’axe.')
          : (t >= 32 ? 'Les points sont <b>alignés</b>&nbsp;: la vitesse est constante, environ 0,8&nbsp;cm/s.' : 'Un point toutes les 2 secondes.');
        if (n !== txt) { m.innerHTML = txt = n; }
      };
      s.maj();
    },
    tick: function (el, inst) { inst.s.maj(); },
    leave: function (el, inst) { inst.s.v.pause(); }
  });
})();
