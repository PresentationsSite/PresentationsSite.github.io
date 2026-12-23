/*
 * Présentation « Énergie mécanique » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "egiemeca" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   frein       distances de freinage de deux voitures
 *   travail     travail d'une force constante selon son orientation
 *   chemins     travaux du poids et du frottement sur trois chemins
 *   pendule     oscillations et énergies, avec ou sans frottement
 *   piste       course de deux billes parties de la même hauteur
 *   rebond      énergie mécanique d'une balle qui rebondit
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/egiemeca.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Énergie mécanique : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Em = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  function lerp(a, b, k) { return a + (b - a) * k; }
  /* couleurs : énergie cinétique rouge, potentielle bleue, mécanique verte, chaleur orange, force violette */
  function it(T, x, y, s, z, c, a) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z * (T.zt || 1)) + '" fill="' + c + '" text-anchor="' + (a || 'middle') + '" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + s + '</text>'; }
  function ei(T, x, y, i, z, c, a) { return it(T, x, y, 'E<tspan font-size="68%" dy="' + f1(z * .24) + '">' + i + '</tspan>', z, c, a); }
  function vn(T, x, y, l, i, c, z, a) {
    z = (z || 18) * (T.zt || 1); var w = z * .52 * l.length, k = i ? z * .42 * String(i).length : 0;
    if (a === 'start') { x += (w + k) / 2; } if (a === 'end') { x -= (w + k) / 2; }
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z) + '" fill="' + c + '" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + l + (i ? '<tspan font-size="' + f1(z * .66) + '" dy="' + f1(z * .22) + '">' + i + '</tspan>' : '') + '</text>' + fleche(x - (w + k) / 2 - z * .04, y - z * .9, x + (w - k) / 2 + z * .16, y - z * .9, c, T.ep * .9);
  }
  function auto(T, x, y, k, c) { var o = T.blur ? T.surno : '#475569'; return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')"><path d="M-62 6Q-64 -10 -46 -13L-28 -17Q-14 -38 8 -38H24Q42 -38 52 -16Q66 -12 64 6Z" fill="' + c + '" stroke="' + o + '" stroke-width="2"/><path d="M-18 -18Q-8 -31 6 -31V-18ZM12 -31H24Q34 -30 41 -18H12Z" fill="' + (T.blur ? '#8fcdff' : '#fff') + '"/>' + [-36, 38].map(function (q) { return '<circle cx="' + q + '" cy="7" r="11" fill="' + o + '" stroke="' + (T.blur ? '#fff8e8' : '#fff') + '" stroke-width="2"/>'; }).join('') + '</g>'; }
  function joul(x) { return x >= 9950 ? dec(x / 1000, 0) + ' kJ' : x >= 995 ? dec(x / 1000, 1) + ' kJ' : dec(x, x < 10 ? 1 : 0) + ' J'; }
  function tiret(T) { return ' stroke-dasharray="4 5"'; }

  /* ---------- freiner : la distance suit le carré de la vitesse ---------- */
  Em.frein = function (el, T) {
    var v = 100, mode = 0, x = [0, 0], w = [0, 0], go = 0, t = 0, L, W, H, der = '';
    el.innerHTML = choixDe(T, 'm', ['route sèche', 'route mouillée']) + '<svg class="le-svg em-large" role="img" aria-label="Deux voitures freinent jusqu\u2019à l\u2019arrêt"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>voiture du bas</span><input type="range" min="30" max="150" value="100" step="10" data-prevent-swipe aria-label="vitesse de la voiture du bas"></label>' + bouton(T.go, 'data-n="1"', 'Freiner') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function a() { return mode ? 4 : 8; } function D(q) { return Math.pow(q / 3.6, 2) / 2 / a(); }
    function init() { x = [0, 0]; w = [50 / 3.6, v / 3.6]; go = 0; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 316 : 380; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', x0 = L ? 74 : 40, k = (W - x0 - (L ? 60 : 34)) / (mode ? 218 : 109), d = D(50) * k, i;
      [[50, L ? 104 : 116, T.fa], [v, L ? 236 : 282, T.fb]].forEach(function (r, j) {
        var y = r[1], X = x0 + x[j] * k, fini = w[j] === 0, n = D(r[0]) / D(50), e = .5 * 1200 * w[j] * w[j];
        b += boite(8, y + 6, W - 16, L ? 26 : 28, T.blur ? '#ffffff14' : '#F1F5F9', 'none', 0, 5);
        for (i = 0; i * d < x[j] * k - .5; i++) { b += boite(x0 + i * d, y + 9, Math.min(d, x[j] * k - i * d) - 1.5, L ? 20 : 22, i % 2 ? T.fl2 : T.fl1, 'none', 0, 3); }
        b += auto(T, X - (L ? 30 : 17), y - (L ? 3 : 0), L ? .5 : .42, r[2]);
        b += txt(T, L ? 14 : 12, y - (L ? 50 : 62), r[0] + ' km/h', 17, j ? T.b : T.a, 'start') + ei(T, L ? 128 : 124, y - (L ? 50 : 62), 'c', 18, T.imp) + txt(T, L ? 142 : 138, y - (L ? 50 : 62), '= ' + dec(e / 1000, 0) + ' kJ', 16, T.imp, 'start');
        if (fini) { b += txt(T, W - 14, y - (L ? 50 : 62), dec(x[j], 0) + ' m' + (j ? '  (× ' + dec(n, n < 9.95 && Math.abs(n - Math.round(n)) > .04 ? 1 : 0) + ')' : ''), 17, T.txt, 'end'); }
      });
      svg.innerHTML = b;
      var f = !go && x[1] === 0 ? 'Les deux voitures ont la même masse et freinent avec la même force.' : w[0] || w[1] ? 'La force de freinage reprend l\u2019énergie cinétique, mètre après mètre.' : v === 50 ? 'Même vitesse, même distance.' : 'Vitesse × ' + dec(v / 50, v % 50 ? 1 : 0) + ', énergie cinétique × ' + dec(v * v / 2500, v % 50 ? 1 : 0) + ', distance de freinage <b>× ' + dec(v * v / 2500, v % 50 ? 1 : 0) + '</b>.';
      if (f !== der) { der = f; msg.innerHTML = f; }
    }
    function pas(dt) {
      if (estLarge(el) !== L) { dessin(); } if (!go) { return false; }
      var q = CALME ? 9 : dt * 1.25, i; for (i = 0; i < 2; i++) { if (w[i] > 0) { var z = Math.min(q, w[i] / a()); x[i] += w[i] * z - .5 * a() * z * z; w[i] -= a() * z; if (w[i] < 1e-6) { w[i] = 0; x[i] = D(i ? v : 50); } } }
      if (!w[0] && !w[1]) { go = 0; if (v >= 100 && T.suite) { T.suite(); } } dessin(); return !!go;
    }
    $(el, 'input').addEventListener('input', function (e) { v = +e.target.value; init(); dessin(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-m')) { mode = +b.getAttribute('data-m'); actif(el, 'm', mode); init(); } if (b.hasAttribute('data-n')) { init(); go = 1; } dessin(); if (T.reveil) { T.reveil(); } });
    init(); actif(el, 'm', 0); dessin(); return { pas: pas, etat: function () { return x.map(function (q) { return q.toFixed(1); }).join(' '); } };
  };

  /* ---------- travail d'une force constante ---------- */
  Em.travail = function (el, T) {
    var al = 40, s = 0, F = 100, D = 5, L, W, H, der = '', vu = 0, pau = 0;
    el.innerHTML = '<svg class="le-svg em-large" role="img" aria-label="Un wagonnet se déplace de A à B sous l\u2019action d\u2019une force dont on règle la direction"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>angle <i>\u03b1</i></span><input type="range" min="0" max="180" value="40" step="5" data-prevent-swipe aria-label="angle entre la force et le déplacement"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 330 : 390; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', xA = L ? 150 : 104, xB = L ? 550 : 296, y = L ? 176 : 170, u = al * Math.PI / 180, c = Math.cos(u), X = lerp(xA, xB, s), l = L ? 112 : 84, yc = y - 34, px = X + l * c, py = yc - l * Math.sin(u), w = F * D * Math.round(c * 1000) / 1000 * s, coul = Math.abs(c) < .01 ? T.gris : c > 0 ? T.ok : T.ko;
      b += trait(14, y + 9, W - 14, y + 9, T.trait, T.epd) + trait(xA, y + 20, xA, y + 40, T.gris, T.ep) + trait(xB, y + 20, xB, y + 40, T.gris, T.ep) + fleche(xA, y + 30, xB, y + 30, T.txt, T.epd) + txt(T, xA - 12, y + 36, 'A', 17, T.txt, 'end') + txt(T, xB + 12, y + 36, 'B', 17, T.txt, 'start') + txt(T, (xA + xB) / 2, y + 52, 'AB = 5,0 m', 15, T.gris);
      b += boite(X - 36, yc - 18, 72, 40, T.creux, T.courbe, T.eps, 5) + rond(X - 22, y, 9, T.blur ? T.surno : '#fff', T.courbe, T.eps) + rond(X + 22, y, 9, T.blur ? T.surno : '#fff', T.courbe, T.eps);
      if (Math.abs(c) > .01) { b += trait(px, py, px, yc, T.gris, T.ep, tiret(T)) + '<path d="M' + f1(X) + ' ' + f1(yc) + 'H' + f1(px) + '" stroke="' + coul + '" stroke-width="' + T.epd * 3.4 + '" opacity=".75" fill="none"/>'; }
      if (al > 4) { var r = 30; b += '<path d="M' + f1(X + r) + ' ' + f1(yc) + 'A' + r + ' ' + r + ' 0 0 0 ' + f1(X + r * c) + ' ' + f1(yc - r * Math.sin(u)) + '" fill="none" stroke="' + T.gris + '" stroke-width="' + T.ep + '"/>' + it(T, X + 45 * Math.cos(u / 2), yc - 45 * Math.sin(u / 2) + 5, '\u03b1', 17, T.gris); }
      b += fleche(X, yc, px, py, T.ch, T.epd * 1.5) + rond(X, yc, 4, T.ch) + vn(T, px + (al < 12 || al > 168 ? 0 : c >= 0 ? 16 : -16), py - (al < 12 || al > 168 ? 14 : 4), 'F', '', T.ch, 20);
      var by = L ? 274 : 278, bw = L ? 210 : 150, m = W / 2, q = w / (F * D) * bw; b += boite(m - bw, by, 2 * bw, 20, T.creux, 'none', 0, 4) + boite(q < 0 ? m + q : m, by, Math.abs(q), 20, coul, 'none', 0, 3) + trait(m, by - 6, m, by + 26, T.txt, T.eps);
      b += txt(T, m - bw - 8, by + 16, L ? '\u2212500 J' : '', 14, T.gris, 'end') + txt(T, m + bw + 8, by + 16, L ? '+500 J' : '', 14, T.gris, 'start') + txt(T, m, by + 46, 'W = 100 × 5,0 × cos ' + al + '\u00b0 = ' + (Math.abs(c) < .01 ? '0' : dec(F * D * c, 0)) + ' J', L ? 18 : 17, coul === T.gris ? T.txt : coul);
      svg.innerHTML = b;
      var g = al === 90 ? 'La force est perpendiculaire au déplacement&nbsp;: elle <b>ne travaille pas</b>.' : al < 90 ? (al === 0 ? 'Toute la force sert&nbsp;: le travail est maximal.' : 'Seule la part de la force couchée sur le déplacement compte. Elle <b>donne</b> de l\u2019énergie&nbsp;: travail moteur.') : al === 180 ? 'La force s\u2019oppose de front au déplacement, comme un frottement.' : 'La force tire en arrière. Elle <b>prend</b> de l\u2019énergie&nbsp;: travail résistant.';
      if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (CALME) { if (s !== 1) { s = 1; dessin(); } return false; } if (s >= 1) { pau += dt; if (pau > 1.2) { s = 0; pau = 0; } } else { s = Math.min(1, s + dt / 3); } dessin(); return true; }
    $(el, 'input').addEventListener('input', function (e) { al = +e.target.value; if (al === 90 && !vu) { vu = 1; if (T.suite) { T.suite(); } } dessin(); if (T.reveil) { T.reveil(); } });
    dessin(); return { pas: pas, etat: function () { return al + ' ' + (F * D * Math.cos(al * Math.PI / 180)).toFixed(0); } };
  };

  /* ---------- trois chemins de A à B ---------- */
  Em.chemins = function (el, T) {
    var n = 0, s = 0, go = 0, R = [null, null, null], L, W, H, der = '', P = [], cum = [], vu = 0;
    /* mètres : A(0,4) B(9,1) ; caisse de 2 kg, frottement de 3 N */
    function trace() { P = [[], [], []]; var i, u; for (i = 0; i <= 120; i++) { u = i / 120; P[0].push([9 * u, 4 - 3 * u]); P[1].push([9 * u + .9 * Math.sin(2 * Math.PI * u), 4 - 3 * u + 1.45 * Math.sin(2 * Math.PI * u)]); } [[0, 4], [1.6, 4], [1.6, .2], [4.4, .2], [4.4, 5.4], [7, 5.4], [7, 1], [9, 1]].forEach(function (p, j, A) { if (!j) { P[2].push(p); return; } for (i = 1; i <= 20; i++) { P[2].push([lerp(A[j - 1][0], p[0], i / 20), lerp(A[j - 1][1], p[1], i / 20)]); } }); cum = P.map(function (Q) { var c = [0], i; for (i = 1; i < Q.length; i++) { c.push(c[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); } return c; }); }
    trace();
    el.innerHTML = choixDe(T, 'c', ['chemin 1', 'chemin 2', 'chemin 3']) + '<svg class="le-svg em-large" role="img" aria-label="Trois chemins entre les mêmes points A et B, et les travaux du poids et du frottement"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Aller de A à B') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 340 : 520; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', k = L ? 40 : 34, ox = L ? 30 : 36, oy = L ? 276 : 236, X = function (p) { return ox + p[0] * k; }, Y = function (p) { return oy - p[1] * k; }, i, C = [T.txt, T.u, T.ch], l = cum[n][cum[n].length - 1], a = s * l, p = P[n][0];
      for (i = 1; i < P[n].length; i++) { if (cum[n][i] >= a) { var q = (a - cum[n][i - 1]) / (cum[n][i] - cum[n][i - 1] || 1); p = [lerp(P[n][i - 1][0], P[n][i][0], q), lerp(P[n][i - 1][1], P[n][i][1], q)]; break; } }
      b += trait(ox - 16, oy, ox + 9.6 * k, oy, T.trait, T.eps); [[0, 4], [9, 1]].forEach(function (z) { b += trait(ox - 16, Y(z), ox + 9.6 * k, Y(z), T.gris, T.ep, ' stroke-dasharray="3 6" opacity=".7"'); });
      P.forEach(function (Q, j) { if (j !== n) { b += chem('M' + Q.map(function (z) { return f1(X(z)) + ' ' + f1(Y(z)); }).join('L'), 'none', T.cour2, T.ep, ' opacity=".55"'); } });
      b += chem('M' + P[n].map(function (z) { return f1(X(z)) + ' ' + f1(Y(z)); }).join('L'), 'none', C[n], T.epd * 1.2);
      b += boite(X(p) - 12, Y(p) - 12, 24, 24, T.fl1, T.surno === '#fff' ? T.courbe : T.surno, T.eps, 4) + fleche(X(p), Y(p), X(p), Y(p) + 42, T.a, T.epd * 1.2) + vn(T, X(p) + 17, Y(p) + 40, 'P', '', T.a, 17);
      b += txt(T, X([0, 4]) - 16, Y([0, 4]) + 6, 'A', 18, T.txt) + txt(T, X([9, 1]) + 18, Y([9, 1]) - 16, 'B', 18, T.txt);
      var by = L ? [66, 212] : [306, 420], bx = L ? 466 : 40, bw = L ? 160 : 270, V = R.slice(); if (go || s > 0) { V[n] = [2 * 9.8 * (4 - p[1]), -3 * a]; }
      [['travail du poids', T.a, 0, 60], ['travail du frottement', T.b, 1, 72]].forEach(function (z, r) {
        b += txt(T, bx, by[r] - 10, z[0], 16, z[1], 'start'); var x0 = r ? bx + 24 + bw - 50 : bx + 24 + (L ? 34 : 60);
        for (i = 0; i < 3; i++) { var y = by[r] + 4 + i * 28, val = V[i] ? V[i][z[2]] : null, h; b += txt(T, bx + 8, y + 16, i + 1, 15, i === n ? T.txt : T.gris); if (val === null) { b += trait(bx + 24, y + 11, bx + 34, y + 11, T.gris, T.ep); continue; } h = Math.abs(val) / z[3] * (bw - 90); b += (r ? boite(bx + 24, y, h, 20, z[1], 'none', 0, 3) : boite(val < 0 ? x0 - h : x0, y, h, 20, z[1], 'none', 0, 3) + trait(x0, y - 3, x0, y + 23, T.gris, T.ep)) + txt(T, (r ? bx + 24 + h : x0 + Math.max(0, val < 0 ? 0 : h)) + 7, y + 16, dec(val, Math.abs(val) < 9.95 ? 1 : 0) + ' J', 15, T.txt, 'start'); }
      });
      svg.innerHTML = b;
      var f = R.every(Boolean) && !go ? 'Le travail du poids est <b>le même</b> sur les trois chemins. Celui du frottement grandit avec la longueur du trajet.' : go ? 'Quand la caisse monte, le poids travaille en négatif&nbsp;; quand elle descend, en positif. Le frottement, lui, retire toujours.' : R[n] ? 'Essayez un autre chemin.' : 'Une caisse de 2,0&nbsp;kg est guidée à la main de A vers B. Le frottement vaut 3,0&nbsp;N.';
      if (f !== der) { der = f; msg.innerHTML = f; }
    }
    function pas(dt) { if (estLarge(el) !== L) { dessin(); } if (!go) { return false; } s = Math.min(1, s + (CALME ? 1 : dt / (n === 2 ? 5 : 3.4))); if (s >= 1) { go = 0; R[n] = [2 * 9.8 * 3, -3 * cum[n][cum[n].length - 1]]; if (!vu && R.filter(Boolean).length > 1) { vu = 1; if (T.suite) { T.suite(); } } } dessin(); return !!go; }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-c')) { n = +b.getAttribute('data-c'); s = 0; go = 0; actif(el, 'c', n); } if (b.hasAttribute('data-n')) { s = 0; go = 1; } dessin(); if (T.reveil) { T.reveil(); } });
    actif(el, 'c', 0); dessin(); return { pas: pas, etat: function () { return R.map(function (r) { return r ? r.map(function (x) { return x.toFixed(1); }).join('/') : '-'; }).join(' ') + ' lg ' + cum.map(function (c) { return c[c.length - 1].toFixed(1); }); } };
  };

  /* ---------- courbes d'énergie, communes au pendule et au rebond ---------- */
  function courbes(T, G, x, y, w, h, t0, d, E, chaleur) {
    var b = '', X = function (t) { return x + (t - t0) / d * w; }, Y = function (e) { return y - e / E * h; }, C = [T.imp, T.a, T.u], N = ['c', 'pp', 'm'], j;
    b += fleche(x, y, x, y - h - 24, T.trait, T.ep) + fleche(x, y, x + w + 14, y, T.trait, T.ep) + it(T, x + w + 8, y + 18, 't', 16, T.gris);
    if (chaleur && G.length > 1) { b += '<path d="M' + G.map(function (g) { return f1(X(g[0])) + ' ' + f1(Y(g[1] + g[2])); }).join('L') + 'L' + f1(X(G[G.length - 1][0])) + ' ' + f1(Y(E)) + 'L' + f1(X(G[0][0])) + ' ' + f1(Y(E)) + 'Z" fill="' + T.fb + '" opacity=".45"/>' + trait(x, Y(E), x + w, Y(E), T.gris, T.ep, tiret(T)); }
    for (j = 0; j < 3; j++) { if (G.length > 1) { b += chem('M' + G.map(function (g) { return f1(X(g[0])) + ' ' + f1(Y(j < 2 ? g[j + 1] : g[1] + g[2])); }).join('L'), 'none', C[j], T.epd * (j === 2 ? 1.25 : 1)); } b += ei(T, x + 26 + j * 46, y - h - 24, N[j], 17, C[j]); }
    if (chaleur) { b += txt(T, x + 156, y - h - 24, 'chaleur', 14, T.b, 'start'); } return b;
  }
  function pile(T, x, y, w, h, A) { var b = boite(x, y - h, w, h, 'none', T.gris, T.ep, 3), q = y; A.forEach(function (a) { var k = Math.max(0, Math.min(1, a[0])) * h; q -= k; if (k > .3) { b += boite(x, q, w, k, a[1], 'none', 0, 0); } }); return b; }

  /* ---------- pendule ---------- */
  Em.pendule = function (el, T) {
    var fr = 0, a0 = 50, th, om, t, G, L, W, H, der = '', vu = 0, go = 0, ret = 0, l = 2, g = 9.8;
    el.innerHTML = choixDe(T, 'f', ['sans frottement', 'avec frottement']) + '<svg class="le-svg em-large" role="img" aria-label="Un pendule oscille, ses énergies sont tracées au cours du temps"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>angle de départ</span><input type="range" min="20" max="70" value="50" step="5" data-prevent-swipe aria-label="angle de départ"></label>' + bouton(T.go, 'data-n="1"', 'Lâcher') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function init() { th = -a0 * Math.PI / 180; om = 0; t = 0; ret = 0; G = [[0, 0, l * g * (1 - Math.cos(th))]]; }
    function E0() { return l * g * (1 - Math.cos(a0 * Math.PI / 180)); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 306 : 480; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', px = L ? 180 : 170, py = 34, r = L ? 176 : 150, x = px + r * Math.sin(th), y = py + r * Math.cos(th), e = E0(), ec = .5 * l * l * om * om, ep = l * g * (1 - Math.cos(th)), xs = px - r * Math.sin(a0 * Math.PI / 180), ys = py + r * Math.cos(a0 * Math.PI / 180);
      b += boite(px - 44, py - 14, 88, 10, T.metal, 'none', 0, 2) + trait(px, py - 4, px, py + r + 16, T.gris, T.ep, tiret(T)) + '<path d="M' + f1(xs) + ' ' + f1(ys) + 'A' + r + ' ' + r + ' 0 0 0 ' + f1(2 * px - xs) + ' ' + f1(ys) + '" fill="none" stroke="' + T.cour2 + '" stroke-width="' + T.ep + '"' + tiret(T) + '/>' + trait(xs - 26, ys, 2 * px - xs + 26, ys, T.gris, T.ep, ' stroke-dasharray="2 6"');
      b += trait(px, py - 4, x, y, T.courbe, T.eps) + rond(px, py - 4, 4, T.courbe) + rond(x, y, 14, T.fl1, T.blur ? T.surno : T.courbe, T.eps) + rond(xs, ys, 14, 'none', T.gris, T.ep);
      var bx = L ? 350 : 340, bh = L ? 170 : 150; b += pile(T, bx, L ? 240 : 200, 30, bh, [[ec / e, T.imp], [ep / e, T.a], fr ? [1 - (ec + ep) / e, T.fb] : [0, 'none']]);
      var d = 6, t0 = Math.max(0, t - d), Q = G.filter(function (q) { return q[0] >= t0; }); b += L ? courbes(T, Q, 420, 240, 250, 170, t0, d, e, fr) : courbes(T, Q, 30, 440, 340, 150, t0, d, e, fr);
      svg.innerHTML = b;
      var f = !go ? 'La boule est retenue par la main. Toute son énergie est potentielle.' : fr ? 'La boule remonte de moins en moins haut. La somme des deux énergies diminue&nbsp;: le reste a <b>chauffé</b> l\u2019air.' : ret ? 'La boule revient à son point de départ, <b>jamais plus loin</b>. La somme des deux énergies n\u2019a pas bougé.' : 'En descendant, l\u2019énergie potentielle devient cinétique. En remontant, c\u2019est l\u2019inverse.';
      if (f !== der) { der = f; msg.innerHTML = f; }
    }
    function pas(dt) {
      if (estLarge(el) !== L) { dessin(); } if (!go) { return false; }
      var n = 8, i, h = Math.min(dt, .05) / n; function A(q, o) { return -g / l * Math.sin(q) - (fr ? .17 * o : 0); }
      for (i = 0; i < n; i++) { var k1 = om, m1 = A(th, om), k2 = om + h / 2 * m1, m2 = A(th + h / 2 * k1, k2), k3 = om + h / 2 * m2, m3 = A(th + h / 2 * k2, k3), k4 = om + h * m3, m4 = A(th + h * k3, k4), o = om; th += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); om += h / 6 * (m1 + 2 * m2 + 2 * m3 + m4); if (o < 0 && om >= 0) { ret++; if (!vu && !fr) { vu = 1; if (T.suite) { T.suite(); } } } }
      t += h * n; G.push([t, .5 * l * l * om * om, l * g * (1 - Math.cos(th))]); if (G.length > 900) { G.shift(); } if (fr && t > 30) { go = 0; } dessin(); return !!go;
    }
    $(el, 'input').addEventListener('input', function (e) { a0 = +e.target.value; go = 0; init(); dessin(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-f')) { fr = +b.getAttribute('data-f'); actif(el, 'f', fr); go = 0; init(); } if (b.hasAttribute('data-n')) { init(); go = 1; } dessin(); if (T.reveil) { T.reveil(); } });
    init(); actif(el, 'f', 0); dessin(); return { pas: pas, etat: function () { return 't' + t.toFixed(1) + ' Em/E0 ' + ((.5 * l * l * om * om + l * g * (1 - Math.cos(th))) / E0()).toFixed(3); } };
  };

  /* ---------- deux pistes, même départ, même arrivée ---------- */
  Em.piste = function (el, T) {
    var P = [[[0, 6], [4, 0], [16, 0], [17, 1.5], [18, 3]], [[0, 6], [17, 1.5], [18, 3]]], s = [0, 0], go = 0, t = 0, tf = [0, 0], L, W, H, der = '', vu = 0;
    var C = P.map(function (Q) { var c = [0], i; for (i = 1; i < Q.length; i++) { c.push(c[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); } return c; });
    function pos(j, a) { var i, Q = P[j], c = C[j]; for (i = 1; i < Q.length - 1; i++) { if (a <= c[i]) { break; } } var q = (a - c[i - 1]) / (c[i] - c[i - 1]); return [lerp(Q[i - 1][0], Q[i][0], q), lerp(Q[i - 1][1], Q[i][1], q)]; }
    function vit(j) { return Math.sqrt(2 * 9.8 * Math.max(0, 6 - pos(j, s[j])[1])); }
    el.innerHTML = '<svg class="le-svg em-large" role="img" aria-label="Deux billes lâchées de la même hauteur sur deux pistes différentes"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Lâcher les billes') + bouton(T.bt, 'data-n="0"', 'Replacer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 330 : 310; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', k = L ? 33 : 19.4, ox = L ? 50 : 24, oy = L ? 246 : 176, X = function (p) { return ox + p[0] * k; }, Y = function (p) { return oy - p[1] * k; }, co = [T.imp, T.a], fi = [];
      [1, 0].forEach(function (j) { b += chem('M' + P[j].map(function (p) { return f1(X(p)) + ' ' + f1(Y(p)); }).join('L') + 'V' + (oy + 14) + 'H' + ox + 'Z', j ? (T.blur ? '#62baff33' : '#E3F0FB') : (T.blur ? '#ff6a5c2e' : '#FCE9E7'), 'none', 0) + chem('M' + P[j].map(function (p) { return f1(X(p)) + ' ' + f1(Y(p)); }).join('L'), 'none', co[j], T.epd); });
      b += trait(ox - 14, Y([0, 6]), ox + 18.6 * k, Y([0, 6]), T.gris, T.ep, ' stroke-dasharray="3 6"') + txt(T, ox + 18.4 * k, Y([0, 6]) - 8, 'hauteur de départ', 14, T.gris, 'end');
      [1, 0].forEach(function (j) { var p = pos(j, s[j]), v = vit(j), dp = Math.abs(s[j]) < .01, r = L ? 11 : 8, x = X(p) + (dp ? (j ? r * .9 : -r * .9) : 0), y = Y(p) - r - 1; b += rond(x, y, r, j ? T.a : T.imp, T.blur ? T.surno : T.courbe, T.eps); });
      [0, 1].forEach(function (j) { var fx = L ? (j ? 390 : 60) : 14, fy = L ? 296 : (j ? 270 : 222), a = s[j] >= C[j][C[j].length - 1] - 1e-6; b += rond(fx + 8, fy - 5, 7, co[j]) + txt(T, fx + 24, fy, (j ? 'pente douce' : 'creux') + '&#160;: ' + dec(vit(j), 1) + ' m/s' + (a ? ', en ' + dec(tf[j], 1) + ' s' : ''), 16, co[j], 'start'); });
      svg.innerHTML = b;
      var f1a = s[0] >= C[0][C[0].length - 1] - 1e-6, f2a = s[1] >= C[1][C[1].length - 1] - 1e-6, f = !go && !f1a ? 'Même départ, même arrivée, pas de frottement.' : f1a && f2a ? 'La bille du creux arrive la première, car elle est allée plus vite en bas. Mais à l\u2019arrivée, les deux ont <b>la même vitesse</b>&nbsp;: même dénivelé, même énergie cinétique.' : 'Plus une bille est bas, plus elle va vite.';
      if (f !== der) { der = f; msg.innerHTML = f; }
    }
    function pas(dt) {
      if (estLarge(el) !== L) { dessin(); } if (!go) { return false; }
      var n = 20, i, j, h = (CALME ? .2 : Math.min(dt, .05) * .8) / n; for (i = 0; i < n; i++) { t += h; for (j = 0; j < 2; j++) { var m = C[j][C[j].length - 1]; if (s[j] < m) { s[j] = Math.min(m, s[j] + Math.max(vit(j), 0) * h + (s[j] < .02 ? 1e-4 : 0)); if (s[j] >= m) { tf[j] = t; } } } }
      if (tf[0] && tf[1]) { go = 0; if (!vu) { vu = 1; if (T.suite) { T.suite(); } } } dessin(); return !!go;
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } s = [0, 0]; t = 0; tf = [0, 0]; go = +b.getAttribute('data-n'); dessin(); if (T.reveil) { T.reveil(); } });
    dessin(); return { pas: pas, etat: function () { return 't ' + tf.map(function (x) { return x.toFixed(2); }) + ' v ' + vit(0).toFixed(2) + ' ' + vit(1).toFixed(2); } };
  };

  /* ---------- rebonds ---------- */
  Em.rebond = function (el, T) {
    var n = 1, K = [.85, .55, 0], z, v, t, G, go = 0, nb = 0, L, W, H, der = '', h0 = 1, g = 9.8, m = .1, q = 0, vu = 0;
    el.innerHTML = choixDe(T, 'b', ['balle magique', 'balle de tennis', 'pâte à modeler']) + '<svg class="le-svg em-large" role="img" aria-label="Une balle rebondit, ses énergies sont tracées au cours du temps"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Lâcher') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function init() { z = h0; v = 0; t = 0; nb = 0; q = 0; G = [[0, 0, m * g * h0]]; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 306 : 470; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', y0 = L ? 258 : 214, h = L ? 190 : 150, x = L ? 118 : 120, r = 15, E = m * g * h0, i, co = [T.ch, T.blur ? '#d7f04a' : '#CFE36A', T.b][n], y = y0 - r - z * h, sq = q > 0 ? 1 - .35 * q : 1;
      b += boite(40, y0, L ? 170 : 170, 8, T.metal, 'none', 0, 2); for (i = 0; i <= 4; i++) { b += trait(46, y0 - r - i * h / 4, 54, y0 - r - i * h / 4, T.gris, T.ep) + (i % 2 ? '' : txt(T, 40, y0 - r - i * h / 4 + 5, dec(i / 4, 1) + ' m', 13, T.gris, 'end').replace('x="40.0"', 'x="42.0"')); }
      b += '<ellipse cx="' + x + '" cy="' + f1(y + r * (1 - sq)) + '" rx="' + f1(r / Math.sqrt(sq)) + '" ry="' + f1(r * sq) + '" fill="' + co + '" stroke="' + (T.blur ? T.surno : T.courbe) + '" stroke-width="' + T.eps + '"/>';
      b += pile(T, L ? 260 : 280, y0, 30, h - 10, [[.5 * m * v * v / E, T.imp], [m * g * z / E, T.a], [1 - (.5 * m * v * v + m * g * z) / E, T.fb]]);
      b += L ? courbes(T, G, 350, y0, 310, h - 10, 0, 3.4, E, 1) : courbes(T, G, 30, 436, 340, 150, 0, 3.4, E, 1);
      svg.innerHTML = b;
      var f = !go && !nb ? 'La balle, de masse 100&nbsp;g, est lâchée de 1,0&nbsp;m.' : n === 2 ? (nb ? 'Aucun rebond&nbsp;: toute l\u2019énergie mécanique a déformé et chauffé la pâte.' : 'En l\u2019air, l\u2019énergie mécanique reste constante.') : nb ? 'Entre deux rebonds, l\u2019énergie mécanique est constante. À chaque choc, elle perd ' + Math.round(100 - 100 * K[n]) + '&nbsp;%&nbsp;: une <b>marche d\u2019escalier</b>.' : 'En l\u2019air, l\u2019énergie mécanique reste constante.';
      if (f !== der) { der = f; msg.innerHTML = f; }
    }
    function pas(dt) {
      if (estLarge(el) !== L) { dessin(); } if (!go) { return false; }
      var N = 10, i, h = (CALME ? .05 : Math.min(dt, .04) * .6) / N; q = Math.max(0, q - dt * 9);
      for (i = 0; i < N; i++) { if (z <= 0 && v === 0) { z = 0; } else { var z1 = z + v * h - g * h * h / 2, v1 = v - g * h; if (z1 <= 0 && v1 < 0) { var e = .5 * m * v1 * v1 + m * g * z1; G.push([t, e, 0]); e *= K[n]; nb++; q = 1; if (e < 1.5e-3) { e = 0; } v = Math.sqrt(2 * e / m); z = 0; G.push([t, e, 0]); if (nb > 1 - (n === 2) && !vu) { vu = 1; if (T.suite) { T.suite(); } } } else { z = z1; v = v1; } } t += h; }
      G.push([t, .5 * m * v * v, m * g * z]); if (t > 3.35) { go = 0; q = 0; } dessin(); return !!go;
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-b')) { n = +b.getAttribute('data-b'); actif(el, 'b', n); go = 0; init(); } if (b.hasAttribute('data-n')) { init(); go = 1; } dessin(); if (T.reveil) { T.reveil(); } });
    init(); actif(el, 'b', 1); dessin(); return { pas: pas, etat: function () { return 'nb' + nb + ' E ' + (.5 * m * v * v + m * g * z).toFixed(3); } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', cp: '#ff6a5c', cm: '#5fb4ff', ch: '#dcc0ff', fch: '#8a5fd0', u: '#9be86a', mas: '#ffd84d', tmas: '#17242b', gaz: '#8fd0ff', gz2: '#ff9a8c', eau: '#4aa6f0', huile: '#e9c95a', miel: '#e08a2c', merc: '#b8c4cc', air: '#ffffff14', joi: '#17242b', mer: '#5fb4ff', ter2: '#8fd36a', cC: '#2f3d45', cH: '#fff8e8', cO: '#ff6a5c', cT: '#17242b', fl1: '#ffd84d', fl2: '#ff8a3c', fl3: '#5fb4ff', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['frein', 'travail', 'chemins', 'pendule', 'piste', 'rebond'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'em-' + nom); T.zt = 1.1; inst.s.a = Em[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
