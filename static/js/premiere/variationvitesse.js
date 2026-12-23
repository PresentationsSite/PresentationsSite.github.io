/*
 * Présentation « Variation de vitesse » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "variationvitesse" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   tangente    déplacement MM' divisé par une durée que l'on réduit
 *   dv          deux vecteurs vitesse à déplacer et leur différence
 *   chrono      construction de la variation de vitesse, point par point : lancer, virage, freinage
 *   palet       palet sans frottement : force et masse au choix, ou tiré par le doigt
 *   pas         trajectoire construite pas à pas à partir des forces
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/variationvitesse.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Variation de vitesse : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Vv = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  function rond(x, y, r, f, s, e) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + e + '"' : '') + '/>'; }
  function estLarge(el) { return !el.clientWidth || el.clientWidth > 480; }
  function vect(T, x, y, l, i, c, z) { z = (z || 18) * (T.zt || 1); return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z) + '" fill="' + c + '" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + l + (i ? '<tspan font-size="' + f1(z * .68) + '" dy="' + f1(z * .22) + '">' + i + '</tspan>' : '') + '</text>' + fleche(x - z * (i ? .28 + i.length * .17 : .38), y - z * .92, x + z * (i ? .3 - i.length * .05 : .42), y - z * .92, c, T.ep * .9); }
  function bornes(x, a, b) { return Math.max(a, Math.min(b, x)); }
  /* glisser un point du dessin */
  function glisser(svg, prend, bouge, fin) {
    var k = null; function pt(e) { var m = svg.getScreenCTM(), p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; p = p.matrixTransform(m.inverse()); return [p.x, p.y]; }
    svg.addEventListener('pointerdown', function (e) { var p = pt(e); k = prend(p[0], p[1]); if (k !== null) { e.preventDefault(); svg.setPointerCapture(e.pointerId); bouge(k, p[0], p[1]); } });
    svg.addEventListener('pointermove', function (e) { if (k === null) { return; } var p = pt(e); bouge(k, p[0], p[1]); });
    ['pointerup', 'pointercancel'].forEach(function (n) { svg.addEventListener(n, function () { if (k !== null) { k = null; if (fin) { fin(); } } }); });
  }
  /* nom de vecteur, flèche à la bonne largeur */
  function vn(T, x, y, l, i, c, z, a) {
    z = (z || 18) * (T.zt || 1); var w = z * (.52 * l.replace(/\u2032/g, '').length + (/\u2032/.test(l) ? .12 : 0) + (/\u0394/.test(l) ? .14 : 0)), k = i ? z * .42 * String(i).length : 0;
    if (a === 'start') { x += (w + k) / 2; } if (a === 'end') { x -= (w + k) / 2; }
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z) + '" fill="' + c + '" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + l + (i ? '<tspan font-size="' + f1(z * .66) + '" dy="' + f1(z * .22) + '">' + i + '</tspan>' : '') + '</text>' + fleche(x - (w + k) / 2 - z * .04, y - z * .9, x + (w - k) / 2 + z * .22, y - z * .9, c, T.ep * .9);
  }
  function lerp(a, b, k) { return a + (b - a) * k; }

  /* ---------- le vecteur vitesse, limite de MM'/Δt ---------- */
  Vv.tangente = function (el, T) {
    var LD = [1.2, .9, .6, .4, .2, .1, .05], k = 0, d = 1.2, t0 = .75, der = '', L, W, H, u, ox, oy, vu = 0;
    el.innerHTML = '<svg class="le-svg vv-large vv-gl" data-prevent-swipe role="img" aria-label="Trajectoire, déplacement MM\u2032 et vecteur vitesse"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + ' vv-curs"><label class="le-cur"><span>réduire \u0394<i>t</i></span><input type="range" min="0" max="6" step="1" value="0"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input');
    function X(t) { return ox + u * (1.75 * t + .5 * Math.sin(1.9 * t)); } function Y(t) { return oy - u * 1.35 * Math.sin(1.35 * t + .1); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 410 : 420; u = L ? 102 : 60; ox = L ? 40 : 24; oy = L ? 196 : 190; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', q = '', t, x = X(t0), y = Y(t0), x2 = X(t0 + d), y2 = Y(t0 + d), vx = (x2 - x) / d, vy = (y2 - y) / d, e = .52, n = 1e-4, tx = (X(t0 + n) - x) / n, ty = (Y(t0 + n) - y) / n, m = Math.hypot(tx, ty), l = L ? 190 : 104, z = L ? 18 : 17;
      for (t = 0; t <= 3.25; t += .05) { q += (q ? 'L' : 'M') + f1(X(t)) + ' ' + f1(Y(t)); } b += chem(q, 'none', T.cour2, T.eps);
      b += trait(x - tx / m * l * .55, y - ty / m * l * .55, x + tx / m * l, y + ty / m * l, T.gris, T.ep, ' stroke-dasharray="5 6"');
      b += fleche(x, y, x2, y2, T.a, T.epd) + fleche(x, y, x + vx * e, y + vy * e, T.b, T.epd * 1.35) + rond(x2, y2, L ? 6 : 5, T.a, T.cT, T.ep) + rond(x, y, L ? 8 : 7, T.a, T.cT, T.ep);
      b += txt(T, x - 14, y - 12, 'M', 17, T.a, 'end') + (d > .15 ? txt(T, x2 + 13, y2 + (d > .5 ? 20 : 24), 'M\u2032', 17, T.a, 'start') : '') + vn(T, x + vx * e + (L ? 6 : 2), y + vy * e - 14, 'v', '', T.b, z + 3, 'start');
      var D = Math.hypot(x2 - x, y2 - y) / u, by = L ? 362 : 352, bx = L ? [150, 350, 550] : [66, 200, 334];
      [['\u0394t', dec(d, 2) + ' s', T.txt], ['MM\u2032', dec(D, 2) + ' m', T.a], ['MM\u2032 / \u0394t', dec(D / d, 2) + ' m/s', T.b]].forEach(function (a, i) { b += txt(T, bx[i], by, a[0], 14, T.gris) + txt(T, bx[i], by + 28, a[1], L ? 21 : 18, a[2]); });
      svg.innerHTML = b;
      var g = k === 0 ? 'M\u2032 est la position de M une durée \u0394<i>t</i> plus tard. Entre les deux, la bille a tourné&nbsp;: la flèche coupe le virage.' : d > .3 ? 'M\u2032 se rapproche de M. La flèche orange pivote et change de longueur.' : d > .07 ? 'Le rapport ne change presque plus.' : 'Le déplacement est minuscule, la durée aussi, mais leur rapport reste&nbsp;: un vecteur vitesse <b>tangent</b> à la trajectoire.'; if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { var c = LD[k]; if (d !== c) { d += (c - d) * (1 - Math.exp(-7 * dt)); if (CALME || Math.abs(c - d) < .002) { d = c; } } dessin(); return true; }
    r.addEventListener('input', function () { k = +r.value; if (k > 3 && !vu) { vu = 1; if (T.suite) { T.suite(); } } if (T.reveil) { T.reveil(); } });
    glisser(svg, function (x, y) { return y < (L ? 330 : 330) ? 0 : null; }, function (_, x) { var b = 9e9, t; for (t = .1; t <= 1.95; t += .02) { if (Math.abs(X(t) - x) < b) { b = Math.abs(X(t) - x); t0 = t; } } dessin(); });
    dessin(); return { pas: pas, etat: function () { return 'dt' + d.toFixed(2) + ' t0 ' + t0.toFixed(2); } };
  };

  /* ---------- soustraire deux vitesses : pointes à déplacer ---------- */
  Vv.dv = function (el, T) {
    var A = [4, 0], B = [6, 0], C = [[[4, 0], [6, 0]], [[6, 0], [2, 0]], [[4, 3], [4, -3]], [[5, 0], [-4, 0]]], but = null, der = '', L, W, H, u, ox, oy;
    el.innerHTML = choixDe(T, 'c', ['accélérer', 'freiner', 'tourner', 'rebondir']) + '<svg class="le-svg vv-large vv-gl" data-prevent-swipe role="img" aria-label="Deux vecteurs vitesse de même origine et leur différence"></svg><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function n(p) { return Math.hypot(p[0], p[1]); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 356 : 400; u = L ? 36 : 23; ox = L ? 236 : 172; oy = L ? 180 : 146; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', i, m = L ? 6 : 7, k = L ? 4 : 5, p = function (q) { return [ox + q[0] * u, oy - q[1] * u]; }, a = p(A), c = p(B), D = [B[0] - A[0], B[1] - A[1]], co = Math.abs(A[1]) < .3 && Math.abs(B[1]) < .3, e = co ? 7 : 0;
      for (i = -m; i <= (L ? 7 : 9); i++) { b += trait(ox + i * u, oy - k * u, ox + i * u, oy + k * u, T.bord === 'none' ? '#ffffff26' : T.bord, 1); } for (i = -k; i <= k; i++) { b += trait(ox - m * u, oy + i * u, ox + (L ? 7 : 9) * u, oy + i * u, T.bord === 'none' ? '#ffffff26' : T.bord, 1); }
      b += fleche(ox, oy - e, a[0], a[1] - e, T.b, T.epd * 1.3) + fleche(ox, oy + e, c[0], c[1] + e, T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A', T.epd * 1.3) + fleche(a[0], a[1] + (co ? 30 : 0), c[0], c[1] + (co ? 30 : 0), T.u, T.epd * 1.5) + rond(ox, oy, 5, T.txt);
      if (co) { b += trait(a[0], a[1], a[0], a[1] + 34, T.gris, T.ep, ' stroke-dasharray="3 4"') + trait(c[0], c[1] + e, c[0], c[1] + 34, T.gris, T.ep, ' stroke-dasharray="3 4"'); }
      b += rond(a[0], a[1] - e, 11, 'transparent', T.b, T.ep) + rond(c[0], c[1] + e, 11, 'transparent', T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A', T.ep);
      function hors(p, q, o, l, col, z) { var dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1, X = -dy / d, Y = dx / d, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, g = X * (o[0] - mx) + Y * (o[1] - my) > 0 ? -1 : 1, e = z > 19 ? 1.25 : 1; return vn(T, mx + X * g * 21 * e, my + Y * g * 21 + 9, l, '', col, z); }
      var O = [ox, oy]; b += co ? vn(T, lerp(ox, a[0], .5), oy - 20, 'v', '', T.b, 19) + vn(T, B[0] * A[0] > 0 ? c[0] + (B[0] > A[0] ? 24 : 0) : lerp(ox, c[0], .5), B[0] * A[0] > 0 ? (B[0] > A[0] ? oy + 14 : oy - 999) : oy - 12, 'v\u2032', '', T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A', 19) : hors(O, a, c, 'v', T.b, 19) + hors(O, c, a, 'v\u2032', T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A', 19);
      if (co && B[0] * A[0] > 0 && B[0] <= A[0]) { b += vn(T, lerp(ox, c[0], .5), oy + 34, 'v\u2032', '', T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A', 19); }
      if (n(D) > .4) { var mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2; b += co ? vn(T, mx, oy + 64, '\u0394v', '', T.u, 20) : hors(a, c, O, '\u0394v', T.u, 20); }
      var S = [['valeur de v', dec(n(A), 1) + ' m/s', T.b], ['valeur de v\u2032', dec(n(B), 1) + ' m/s', T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A'], ['valeur de \u0394v', dec(n(D), 1) + ' m/s', T.u]];
      S.forEach(function (z, i) { if (L) { b += txt(T, 528, 80 + i * 78, z[0], 15, T.gris, 'start') + txt(T, 528, 108 + i * 78, z[1], 22, z[2], 'start'); } else { b += txt(T, [68, 200, 332][i], 340, z[0].replace('valeur de ', ''), 15, T.gris) + txt(T, [68, 200, 332][i], 366, z[1], 18, z[2]); } });
      if (!L) { b += txt(T, 200, 312, 'valeurs', 13, T.gris); }
      svg.innerHTML = b;
      var dn = n(B) - n(A), g; if (but) { g = der; } else if (n(D) < .4) { g = 'Même valeur, même direction, même sens&nbsp;: la vitesse n\u2019a <b>pas varié</b>.'; } else if (co) { g = A[0] * B[0] < 0 ? 'Demi-tour&nbsp;: les valeurs <b>s\u2019ajoutent</b>. Il faut annuler ' + dec(n(A), 1) + '&nbsp;m/s, puis en donner ' + dec(n(B), 1) + ' dans l\u2019autre sens.' : dn > 0 ? 'Ligne droite, plus vite&nbsp;: \u0394<i>v</i> est dans le <b>sens du mouvement</b>.' : 'Ligne droite, moins vite&nbsp;: \u0394<i>v</i> est dans le <b>sens opposé</b> au mouvement.'; } else if (Math.abs(dn) < .15) { g = 'La valeur est la même, et pourtant \u0394<i>v</i> n\u2019est <b>pas nul</b>&nbsp;: la direction a changé.'; } else { g = 'La valeur a changé de ' + dec(Math.abs(dn), 1) + '&nbsp;m/s, mais \u0394<i>v</i> vaut ' + dec(n(D), 1) + '&nbsp;m/s&nbsp;: on <b>ne soustrait pas les valeurs</b>.'; } if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (but) { var k = CALME ? 1 : 1 - Math.exp(-7 * dt), f = 0; [A, B].forEach(function (p, i) { [0, 1].forEach(function (j) { p[j] = lerp(p[j], but[i][j], k); f = Math.max(f, Math.abs(p[j] - but[i][j])); }); }); if (f < .03) { A = but[0].slice(); B = but[1].slice(); but = null; } dessin(); } else if (estLarge(el) !== L) { dessin(); } return true; }
    glisser(svg, function (x, y) { var a = Math.hypot(x - ox - A[0] * u, y - oy + A[1] * u), c = Math.hypot(x - ox - B[0] * u, y - oy + B[1] * u); return Math.min(a, c) > 34 ? null : a < c ? 0 : 1; }, function (k, x, y) { but = null; var q = [bornes(Math.round((x - ox) / u * 2) / 2, L ? -6 : -7, L ? 7 : 9), bornes(Math.round((oy - y) / u * 2) / 2, L ? -4.5 : -5, L ? 4.5 : 5)]; if (Math.hypot(q[0], q[1]) < .9) { return; } if (k) { B = q; } else { A = q; } actif(el, 'c', -1); if (T.suite) { T.suite(); } dessin(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || !b.hasAttribute('data-c')) { return; } if (T.blur) { b.blur(); } var i = +b.getAttribute('data-c'); but = [C[i][0], C[i][1]]; actif(el, 'c', i); if (i > 1 && T.suite) { T.suite(); } if (T.reveil) { T.reveil(); } });
    actif(el, 'c', 0); dessin(); return { pas: pas, etat: function () { return 'v ' + A.map(function (x) { return x.toFixed(1); }) + ' v\u2032 ' + B.map(function (x) { return x.toFixed(1); }); } };
  };

  /* ---------- construire Δv sur une chronophotographie ---------- */
  Vv.chrono = function (el, T) {
    var S = [], k = 0, i = 0, e = 0, a = 1, fini = {}, der = '', L, W, H, tout = 0, j;
    S[0] = []; for (j = 0; j < 8; j++) { S[0].push([j * 56, -(j * 7 - j * j) * 14.5]); }
    S[1] = []; for (j = 0; j < 8; j++) { var g = Math.PI * (.98 - .137 * j); S[1].push([200 + 196 * Math.cos(g), -186 * Math.sin(g) * 1.054]); }
    S[2] = []; for (j = 0; j < 7; j++) { S[2].push([j * (100 - 8.4 * (j - 1)), -80]); }
    el.innerHTML = choixDe(T, 's', ['un lancer', 'un virage', 'un freinage']) + '<svg class="le-svg vv-large" role="img" aria-label="Positions successives et construction du vecteur variation de vitesse"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Étape suivante') + bouton(T.bt, 'data-n="2"', 'Tous les points') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), Pr = '#C2257A'; if (T.zt || T.blur) { Pr = '#ff95ca'; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 340 : 470; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var P = S[k], b = '', N = P.length - 2, s = L ? 1 : .86, ox = L ? 26 : 26, oy = L ? 284 : 216, p = function (q) { return [ox + P[q][0] * s, oy + P[q][1] * s]; }, v = function (q) { return [(P[q + 1][0] - P[q][0]) * s, (P[q + 1][1] - P[q][1]) * s]; }, f = .82, z = k === 2 ? 1.5 : 1.75, cx, cy, q, m;
      var bx = L ? 462 : 10, by = L ? 26 : 246, bw = L ? 230 : 380, bh = L ? 288 : 218, vi = v(i), v2 = v(i + 1), o = f * z / s, mx = Math.max(0, vi[0], v2[0]) * o, nx = Math.min(0, vi[0], v2[0]) * o, my = Math.max(0, vi[1], v2[1]) * o, ny = Math.min(0, vi[1], v2[1]) * o; cx = bx + bw / 2 - (mx + nx) / 2; cy = by + bh / 2 + 12 - (my + ny) / 2;
      b += boite(bx, by, bw, bh, T.creux === '#EEF2F7' ? '#F8FAFC' : '#ffffff14', T.bord, T.ep, 12) + txt(T, bx + bw / 2, by + 24, 'même origine', 14, T.gris);
      for (q = 0; q < N; q++) { if (fini[k + '-' + q]) { var D = [v(q + 1)[0] - v(q)[0], v(q + 1)[1] - v(q)[1]]; b += fleche(p(q)[0], p(q)[1], p(q)[0] + D[0] * o, p(q)[1] + D[1] * o, T.u, T.epd * 1.2); } }
      function vol(q, col, d, h) { var u = v(q), k2 = doux(d), sc = lerp(f, o, k2), x = lerp(p(q)[0], cx, k2), y = lerp(p(q)[1] - (h || 0), cy - (h || 0), k2); return fleche(x, y, x + u[0] * sc, y + u[1] * sc, col, T.epd * 1.2); }
      var h = k === 2 ? 5 : 0; if (e > 0) { b += vol(i, T.b, 0, h); } if (e > 1) { b += vol(i + 1, Pr, 0, -h); }
      P.forEach(function (_, q) { b += rond(p(q)[0], p(q)[1], q === i && e > 0 ? 7 : 5.5, T.a, T.cT, T.ep); });
      if (e > 0) { b += vol(i, T.b, e === 1 ? a : 1, h); if (e > 1 || a > .9) { b += vn(T, cx + vi[0] * o * .5 + (k === 2 ? 0 : -(vi[1] < 0 ? 16 : -14)), cy + vi[1] * o * .5 + (k === 2 ? -16 : -4), 'v', i + 1, T.b, 18); } }
      if (e > 1) { b += vol(i + 1, Pr, e === 2 ? a : 1, -h); if (e > 2 || a > .9) { b += vn(T, cx + v2[0] * o * .5 + (k === 2 ? 0 : v2[1] < 0 ? 18 : -18), cy + v2[1] * o * .5 + (k === 2 ? 34 : 24), 'v', i + 2, Pr, 18); } }
      if (e > 2) { m = [(v2[0] - vi[0]) * o, (v2[1] - vi[1]) * o]; var et = function (x, y) { var a = x - cx, b = y - cy, d = Math.hypot(a, b) || 1; return k === 2 ? vn(T, x, y + 34, '\u0394v', i + 1, T.u, 18) : vn(T, x + a / d * 27 * (T.zt ? 1.4 : 1), y + b / d * 20 + 7, '\u0394v', i + 1, T.u, 18); }, kk = e === 3 ? doux(a) : 1, x0 = cx + vi[0] * o, y0 = cy + vi[1] * o + (k === 2 ? 48 : 0); if (k === 2) { b += trait(x0, cy, x0, y0 + 5, T.gris, T.ep, ' stroke-dasharray="3 4"') + trait(x0 + m[0], cy, x0 + m[0], y0 + 5, T.gris, T.ep, ' stroke-dasharray="3 4"'); } b += fleche(x0, y0, x0 + m[0] * kk, y0 + m[1] * kk, T.u, T.epd * 1.5) + (kk > .8 ? et(x0 + m[0] * .5, y0 + m[1] * .5) : ''); if (e === 4) { kk = doux(a); b += fleche(lerp(x0, p(i)[0], kk), lerp(y0, p(i)[1], kk), lerp(x0, p(i)[0], kk) + m[0], lerp(y0, p(i)[1], kk) + m[1], T.u, T.epd * 1.2); } }
      P.forEach(function (_, q) { if (L || q === i || q === i + 1 || q === P.length - 1) { var mil = k === 0 ? (q < 4 ? -16 : 15) : k === 1 ? (q < 4 ? -15 : 15) : 0; b += txt(T, p(q)[0] + mil, p(q)[1] + (k === 2 ? -16 : -8), q + 1, 14, T.gris); } });
      svg.innerHTML = b; $(el, '[data-n="1"]').disabled = i >= N && e === 0; $(el, '[data-n="1"]').textContent = e === 4 && a >= 1 && i < N - 1 ? 'Point suivant' : 'Étape suivante'; $(el, '[data-n="2"]').disabled = !!tout;
      var F = Object.keys(fini).filter(function (x) { return x[0] === String(k); }).length === N, t = F && e === 0 ? ['Tous les \u0394<i>v</i> sont <b>verticaux, vers le bas, et égaux</b>, à la montée comme à la descente. Une seule force agit ici&nbsp;: le poids.', 'La valeur de la vitesse ne change pas, mais tous les \u0394<i>v</i> pointent vers <b>l\u2019intérieur du virage</b>, là où les pneus poussent.', 'Tous les \u0394<i>v</i> sont <b>opposés au mouvement</b>, comme la force de freinage.'][k] : e === 0 ? 'Une photo à intervalles réguliers. Construisons \u0394<i>v</i> au point ' + (i + 1) + '.' : e === 1 ? 'Vitesse au point ' + (i + 1) + '&nbsp;: elle joint ce point au suivant. On la reporte à part, agrandie.' : e === 2 ? 'Vitesse au point ' + (i + 2) + ', reportée avec la <b>même origine</b> et la même échelle.' : e === 3 ? 'De la pointe de la <b>première</b> à la pointe de la <b>seconde</b>&nbsp;: c\u2019est \u0394<i>v</i>, ce qu\u2019il a fallu ajouter.' : 'On reporte \u0394<i>v</i> au point ' + (i + 1) + '.'; if (t !== der) { der = t; msg.innerHTML = t; }
    }
    function pas(dt) { if (a < 1) { a = CALME ? 1 : Math.min(1, a + dt / (e === 3 ? .6 : .9)); if (a >= 1 && e === 4) { fini[k + '-' + i] = 1; } } if (tout) { tout -= dt; if (tout <= 0) { fini[k + '-' + i] = 1; i++; if (i < S[k].length - 2) { tout = .16; } else { i = 0; tout = 0; e = 0; a = 1; } } } dessin(); return true; }
    function raz() { i = 0; e = 0; a = 1; tout = 0; Object.keys(fini).forEach(function (x) { if (x[0] === String(k)) { delete fini[x]; } }); }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'), n; if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.hasAttribute('data-s')) { k = +b.getAttribute('data-s'); actif(el, 's', k); raz(); }
      else { n = b.getAttribute('data-n'); if (n === '2') { raz(); tout = .16; if (k > 0 && T.suite) { T.suite(); } } else if (e === 4) { fini[k + '-' + i] = 1; if (i < S[k].length - 3) { i++; e = 1; a = 0; } else { e = 0; i = 0; } } else { if (e === 0) { raz(); } e++; a = 0; } }
      dessin(); if (T.reveil) { T.reveil(); }
    });
    actif(el, 's', 0); dessin(); return { pas: pas, etat: function () { return 's' + k + ' i' + i + ' e' + e + ' n' + Object.keys(fini).length; } };
  };

  /* ---------- pousser un palet sans frottement ---------- */
  Vv.palet = function (el, T) {
    var M = [1, 2, 4], mi = 0, mode = 0, F = [0, 0], dir = [1, 0], x, y, v, vm, tr, trs, t, main = null, der = '', L = null, W, H, u, tot = 0;
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'f', ['aucune force', 'en avant', 'en arrière', 'de côté']) + choixDe(T, 'm', ['1 kg', '2 kg', '4 kg']) + '</div><svg class="le-svg vv-large vv-gl" data-prevent-swipe role="img" aria-label="Palet qui glisse sur la glace et marque sa position toutes les demi-secondes"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.bt, 'data-r="1"', 'Relancer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function cote() { L = estLarge(el); W = L ? 700 : 400; H = L ? 380 : 440; u = L ? 62 : 46; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); }
    function lance() { cote(); var ce = mode === 3 && !mi; x = ce ? W / u / 2 : .7; y = (H - 60) / u * (mode === 3 ? (mi ? .85 : .5) : .5) + (ce ? 2 : 0); v = [2, 0]; dir = [1, 0]; vm = v.slice(); tr = [[x, y, null, 0]]; trs = ''; t = 0; }
    function force() { if (main) { var a = main[0] / u - x, b = main[1] / u - y, d = Math.hypot(a, b); if (d < .3) { return [0, 0]; } var f = Math.min(2.5, d); return [a / d * f, b / d * f]; } var n = Math.hypot(v[0], v[1]) || 1; return mode === 1 ? [dir[0] * 1.2, dir[1] * 1.2] : mode === 2 ? [-dir[0] * 1.6, -dir[1] * 1.6] : mode === 3 ? [v[1] / n * 2, -v[0] / n * 2] : [0, 0]; }
    function dessin() {
      var b = boite(1, 1, W - 2, H - 62, T.creux === '#EEF2F7' ? '#F3F9FE' : '#ffffff14', T.bord, T.ep, 14), k = 44, r = L ? [17, 21, 26][mi] : [15, 18, 23][mi], n;
      tr.forEach(function (p) { if (p[2] && Math.hypot(p[2][0], p[2][1]) > .04) { b += fleche(p[0] * u, p[1] * u, p[0] * u + p[2][0] * k, p[1] * u + p[2][1] * k, T.u, T.epd); } b += rond(p[0] * u, p[1] * u, 4, T.a, T.cT, T.ep * .6); });
      b += rond(x * u, y * u, r, T.sombre === '#1E293B' ? '#475569' : '#fff8e8', T.cT, T.ep) + rond(x * u, y * u, r * .55, 'none', T.gris, T.ep);
      b += fleche(x * u, y * u, x * u + v[0] * k, y * u + v[1] * k, T.b, T.epd * 1.4); n = Math.hypot(F[0], F[1]); if (n > .05) { b += fleche(x * u, y * u, x * u + F[0] * 40, y * u + F[1] * 40, T.imp, T.epd * 1.4); }
      var by = H - 34, bx = L ? [70, 212, 354, 520] : [44, 130, 226, 336], D = tr.length > 1 ? tr[tr.length - 2][2] : null, dv = D ? Math.hypot(D[0], D[1]) : 0;
      [['force', dec(n, 1) + ' N', T.imp], ['masse', M[mi] + ' kg', T.txt], ['vitesse', dec(Math.hypot(v[0], v[1]), 1) + ' m/s', T.b], [L ? '\u0394v en 0,5 s' : '\u0394v', dec(dv, 1) + ' m/s', T.u]].forEach(function (a, i) { b += txt(T, bx[i], by, a[0], 14, T.gris) + txt(T, bx[i], by + 24, a[1], L ? 19 : 17, a[2]); });
      svg.innerHTML = b;
      var g = main ? 'La force tire le palet vers votre doigt. Regardez \u0394<i>v</i>&nbsp;: il la suit, mais la vitesse, elle, tarde à tourner.' : ['Sans force, le palet ne s\u2019arrête pas&nbsp;: <b>ligne droite, vitesse constante</b>. Posez le doigt sur la glace pour le tirer.', 'Force et \u0394<i>v</i> dans le sens du mouvement&nbsp;: les marques s\u2019écartent.', 'Force et \u0394<i>v</i> vers l\u2019arrière&nbsp;: le palet ralentit, s\u2019arrête, puis <b>repart en arrière</b>.', 'Force toujours de côté&nbsp;: le palet <b>tourne</b>, et la valeur de sa vitesse ne change pas.'][mode] + (mi && mode ? ' Avec ' + M[mi] + '&nbsp;kg, \u0394<i>v</i> est <b>' + M[mi] + ' fois plus petit</b>.' : ''); if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) {
      if (estLarge(el) !== L) { lance(); } dt = Math.min(dt, .05); var n = 4, i, h = dt / n; for (i = 0; i < n; i++) { F = force(); var a = 1 / M[mi]; if (mode === 3 && !main) { var s = Math.hypot(v[0], v[1]), w = -2 * a / (s || 1) * h, c = Math.cos(w), z = Math.sin(w); v = [v[0] * c - v[1] * z, v[0] * z + v[1] * c]; } else { v = [v[0] + F[0] * a * h, v[1] + F[1] * a * h]; } x += v[0] * h; y += v[1] * h; t += h; if (t >= .5) { t -= .5; tr[tr.length - 1][2] = [v[0] - vm[0], v[1] - vm[1]]; tr.push([x, y, null]); vm = v.slice(); if (tr.length > 26) { tr.shift(); } } }
      var hx = W / u, hy = (H - 60) / u, o = .5; if (x < -o || x > hx + o || y < -o || y > hy + o) { if (main || (mode === 0)) { x = x < -o ? hx + o * .9 : x > hx + o ? -o * .9 : x; y = y < -o ? hy + o * .9 : y > hy + o ? -o * .9 : y; tr = [[x, y, null]]; t = 0; vm = v.slice(); if (Math.hypot(v[0], v[1]) > 6) { lance(); } } else { lance(); } }
      dessin(); return true;
    }
    glisser(svg, function (a, b) { return b < H - 62 ? 0 : null; }, function (_, a, b) { main = [a, b]; if (T.suite) { T.suite(); } }, function () { main = null; mode = 0; actif(el, 'f', 0); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-f')) { mode = +b.getAttribute('data-f'); actif(el, 'f', mode); lance(); if (mode === 3 && T.suite) { T.suite(); } } else if (b.hasAttribute('data-m')) { mi = +b.getAttribute('data-m'); actif(el, 'm', mi); lance(); } else { lance(); } F = force(); dessin(); if (T.reveil) { T.reveil(); } });
    actif(el, 'f', 0); actif(el, 'm', 0); lance(); dessin(); return { pas: pas, etat: function () { return 'f' + mode + ' m' + M[mi] + ' v' + v.map(function (q) { return q.toFixed(2); }) + ' x' + x.toFixed(1) + ' y' + y.toFixed(1) + ' dv ' + (tr.length > 1 ? tr[tr.length - 2][2].map(function (q) { return q.toFixed(2); }) : ''); } };
  };

  /* ---------- prévoir une trajectoire pas à pas ---------- */
  Vv.pas = function (el, T) {
    var LD = [.4, .3, .2, .1, .05, .02], kd = 0, f = 1, A = [[0, 0], [0, -9.81], [-2.5, -9.81]], pts, vs, n = 0, ac = 0, der = '', L, W, H, vu = 0;
    el.innerHTML = choixDe(T, 'f', ['aucune force', 'le poids', 'poids et vent']) + '<svg class="le-svg vv-large" role="img" aria-label="Trajectoire construite pas à pas comparée à la trajectoire réelle"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + ' vv-curs"><label class="le-cur"><span>réduire \u0394<i>t</i></span><input type="range" min="0" max="5" step="1" value="0"></label>' + bouton(T.go, 'data-n="1"', 'Un pas') + bouton(T.bt, 'data-n="2"', 'Jusqu\u2019au sol') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input'), auto = 0;
    function raz() { pts = [[0, 0]]; vs = [[3.6, 5.5]]; n = 0; auto = 0; }
    function fin() { var p = pts[pts.length - 1]; return pts.length > 1 && (p[1] < 0 || p[0] > 6.4 || p[1] > 3.4); }
    function un() { if (fin()) { return; } var p = pts[n], v = vs[n], d = LD[kd]; pts.push([p[0] + v[0] * d, p[1] + v[1] * d]); vs.push([v[0] + A[f][0] * d, v[1] + A[f][1] * d]); n++; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 372 : 330; var u = L ? 100 : 60, ox = L ? 44 : 26, oy = L ? 326 : 226, X = function (q) { return ox + q * u; }, Y = function (q) { return oy - q * u; }, b = '', q = '', t, i, d = LD[kd], e = L ? .1 : .12, z; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      b += trait(ox - 20, oy, W - 12, oy, T.trait, T.eps); for (t = 0; t < 2; t += .02) { var a = 3.6 * t + A[f][0] * t * t / 2, c = 5.5 * t + A[f][1] * t * t / 2; if (c < 0 || a > 6.4 || c > 3.4) { break; } q += (q ? 'L' : 'M') + f1(X(a)) + ' ' + f1(Y(c)); } b += chem(q, 'none', T.cour2, T.eps, ' stroke-dasharray="7 6"');
      q = ''; pts.forEach(function (p, i) { q += (i ? 'L' : 'M') + f1(X(p[0])) + ' ' + f1(Y(p[1])); }); b += chem(q, 'none', T.a, T.epd);
      if (kd < 3) { pts.forEach(function (p, i) { if (i < n) { z = [A[f][0] * d, A[f][1] * d]; b += fleche(X(p[0]), Y(p[1]), X(p[0] + z[0] * e), Y(p[1] + z[1] * e), T.u, T.epd); } }); }
      pts.forEach(function (p) { b += rond(X(p[0]), Y(p[1]), kd < 3 ? 6 : kd < 4 ? 4 : 2.6, T.a, T.cT, T.ep * .7); }); var p = pts[n], v = vs[n]; if (!fin()) { b += fleche(X(p[0]), Y(p[1]), X(p[0] + v[0] * e), Y(p[1] + v[1] * e), T.b, T.epd * 1.4) + rond(X(p[0]), Y(p[1]), 7, T.a, T.cT, T.ep); }
      var lx = L ? 500 : 16, ly = L ? 34 : 268; [[T.cour2, 'mouvement réel', ' stroke-dasharray="7 6"'], [T.a, 'construction pas à pas', '']].forEach(function (a, i) { var x1 = L ? lx : [16, 182][i], y1 = L ? ly + i * 26 : ly; b += trait(x1, y1 - 5, x1 + 26, y1 - 5, a[0], T.epd, a[2]) + txt(T, x1 + 34, y1, a[1].replace(L ? '~' : 'construction ', ''), 14, T.gris, 'start'); });
      b += txt(T, L ? lx : 16, L ? ly + 58 : ly + 36, '\u0394t = ' + dec(d, 2) + ' s', 18, T.txt, 'start') + txt(T, L ? lx : 182, L ? ly + 84 : ly + 36, n + (n > 1 ? ' pas' : ' pas'), 18, T.a, 'start'); svg.innerHTML = b;
      var g = f === 0 ? (n ? 'Aucune force, aucun \u0394<i>v</i>&nbsp;: les pas sont tous <b>identiques</b>, en ligne droite.' : 'On connaît la position et la vitesse de départ. Rien d\u2019autre n\u2019agit.') : !n ? 'On connaît la position, la vitesse de départ et ' + (f === 1 ? 'le poids' : 'les forces') + '. Construisons la suite.' : !fin() ? 'À chaque pas&nbsp;: avancer de <i>v</i>\u202f×\u202f\u0394<i>t</i>, puis ajouter \u0394<i>v</i> à la vitesse.' : kd < 2 ? 'L\u2019allure est bonne, mais on a fait comme si la vitesse restait constante pendant chaque pas. <b>Réduire \u0394<i>t</i>.</b>' : kd < 4 ? 'Pas plus courts, écart plus petit.' : 'Avec des pas très courts, la construction <b>rejoint le mouvement réel</b>.'; if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (auto) { ac += dt; var h = Math.max(.012, LD[kd] * .8); while (ac > h && !fin()) { ac -= h; un(); } if (fin()) { auto = 0; } dessin(); } else if (estLarge(el) !== L) { dessin(); } return true; }
    r.addEventListener('input', function () { kd = +r.value; raz(); auto = 1; ac = 0; if (kd > 2 && !vu) { vu = 1; if (T.suite) { T.suite(); } } dessin(); if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-f')) { f = +b.getAttribute('data-f'); actif(el, 'f', f); raz(); } else if (b.getAttribute('data-n') === '1') { if (fin()) { raz(); } else { un(); } } else { raz(); auto = 1; ac = 0; } dessin(); if (T.reveil) { T.reveil(); } });
    raz(); actif(el, 'f', 1); dessin(); return { pas: pas, etat: function () { var p = pts[n]; return 'f' + f + ' dt' + LD[kd] + ' n' + n + ' fin ' + p.map(function (q) { return q.toFixed(2); }); } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', cp: '#ff6a5c', cm: '#5fb4ff', ch: '#dcc0ff', fch: '#8a5fd0', u: '#9be86a', mas: '#ffd84d', tmas: '#17242b', gaz: '#8fd0ff', gz2: '#ff9a8c', eau: '#4aa6f0', huile: '#e9c95a', miel: '#e08a2c', merc: '#b8c4cc', air: '#ffffff14', joi: '#17242b', mer: '#5fb4ff', ter2: '#8fd36a', cC: '#2f3d45', cH: '#fff8e8', cO: '#ff6a5c', cT: '#17242b', fl1: '#ffd84d', fl2: '#ff8a3c', fl3: '#5fb4ff', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['tangente', 'dv', 'chrono', 'palet', 'pas'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'vv-' + nom); T.zt = 1.1; inst.s.a = Vv[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
