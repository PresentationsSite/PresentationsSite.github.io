/*
 * Présentation « Pression » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "pression" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   gaz         molécules dans une boîte : température, nombre, volume ; le manomètre compte les chocs
 *   mariotte    seringue bouchée, manomètre, courbes P(V) et P(1/V)
 *   plonge      sonde que l'on déplace dans une cuve : liquide et forme au choix
 *   paille      pompe en haut d'un tube : eau ou mercure, au bord de la mer, à l'Everest ou sur la Lune
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/pression.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Pression : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Pn = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  function pn_eau(T, x, y, g) { return trait(x, y, x + g * 11, y + 8, T.vtr, 3) + trait(x, y, x - g * 4, y + 13, T.vtr, 3) + rond(x + g * 11, y + 8, 5, T.cH, T.cT, .8) + rond(x - g * 4, y + 13, 5, T.cH, T.cT, .8) + rond(x, y, 8, T.cO, T.cT, .8); }
  function pn_cheval(T, x, y, g) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + (g * .62) + ' .62)">' + chem('M-46 -16Q-30 -26 4 -22Q24 -24 34 -46L40 -58L46 -50Q60 -40 66 -26Q60 -20 50 -26Q46 -8 38 2L44 26L40 50H33L34 28L22 8Q0 14 -18 8L-26 26L-22 50H-29L-36 28L-38 6Q-50 -2 -46 -16Z', T.organ, T.cT, 2.4) + chem('M-46 -14Q-62 -4 -56 22', 'none', T.cT, 4) + chem('M34 -46Q22 -34 18 -22', 'none', T.cT, 4) + '</g>'; }
  function pn_plongeur(T, x, y) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') rotate(12)">' + chem('M-70 6Q-104 -4 -128 14L-150 6L-146 22L-152 34Q-128 34 -104 26L-70 26Z', T.sombre, 'none', 0) + chem('M-150 4L-186 -8Q-180 14 -152 22Z', T.chauffe, T.cT, 1.5) + chem('M-74 -8Q-20 -22 44 -14Q58 -6 52 14Q0 34 -74 26Z', T.sombre, 'none', 0) + chem('M-54 -34H22Q32 -34 32 -24Q32 -14 22 -14H-54Q-60 -14 -60 -24Q-60 -34 -54 -34Z', T.organ, T.cT, 1.8) + boite(32, -28, 10, 8, T.metal, T.cT, 1.2, 1) + rond(74, -4, 23, '#F2C9A2', T.cT, 1.6) + chem('M54 -18Q72 -34 94 -14L88 -12Q72 -18 56 -4Z', T.sombre, 'none', 0) + chem('M78 -14H97V3H80Z', T.eau, T.cT, 2) + boite(86, 7, 13, 8, T.metal, T.cT, 1.2, 2) + chem('M40 -24Q70 34 88 15', 'none', T.cT, 3) + chem('M30 8Q56 34 84 40', 'none', T.sombre, 13) + rond(88, 41, 7, '#F2C9A2', T.cT, 1.2) + '</g>'; }
  function etat3(T, L, y, z) { var W = L ? 700 : 400, c = L ? [118, 350, 582] : [68, 200, 332], b = ''; z.forEach(function (q, i) { b += txt(T, c[i], y, q[0], 14, T.gris) + txt(T, c[i], y + 26, q[1], L ? 21 : 18, q[2] || T.txt); }); return b; }
  function boule(T, x, y, r) { return rond(x, y, r, T.gaz, T.cT, T.ep * .6); }
  /* manomètre à aiguille : v de 0 à m */
  function mano(T, x, y, r, v, m, u, n) {
    var b = rond(x, y, r, T.papier, T.vtr, T.eps), k, a, c = T.cT, A = function (q) { return (-210 + 240 * q / m) * Math.PI / 180; };
    for (k = 0; k <= n; k++) { a = A(m * k / n); b += trait(x + r * .82 * Math.cos(a), y + r * .82 * Math.sin(a), x + r * .93 * Math.cos(a), y + r * .93 * Math.sin(a), c, 1.3); if (k % 2 === 0) { b += '<text x="' + f1(x + r * .62 * Math.cos(a)) + '" y="' + f1(y + r * .62 * Math.sin(a) + r * .1) + '" font-size="' + f1(r * .27) + '" fill="' + c + '" text-anchor="middle" font-weight="' + T.gras + '">' + (m * k / n) + '</text>'; } }
    a = A(bornes(v, 0, m * 1.04)); return b + '<text x="' + f1(x) + '" y="' + f1(y + r * .72) + '" font-size="' + f1(r * .27) + '" fill="' + c + '" text-anchor="middle" font-weight="' + T.gras + '">' + u + '</text>' + trait(x - r * .16 * Math.cos(a), y - r * .16 * Math.sin(a), x + r * .78 * Math.cos(a), y + r * .78 * Math.sin(a), T.rouge, 2.6) + rond(x, y, r * .1, c);
  }

  /* ------------------------------------------------------------------ un gaz dans une boîte : billes sans interaction, pression mesurée par les chocs contre les parois */
  Pn.gaz = function (el, T) {
    var TT = [150, 300, 600], NN = [40, 80], ti = 1, ni = 0, vol = 100, v = 100, B = [], F = [], L = null, W, H, bx, by, bw, bh, I = 0, tI = 0, P = 1, aff = 1, tA = 0, der = '', msgT = 'Chaque trait orangé est un choc contre une paroi. L\u2019aiguille du manomètre en fait la moyenne.', vit = 118, i;
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 't', ['froid', 'tiède', 'chaud']) + choixDe(T, 'n', ['40 molécules', '80 molécules']) + '</div><svg class="le-svg pn-large" role="img" aria-label="Molécules d\u2019un gaz en mouvement dans une boîte fermée par un piston, et manomètre"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>volume</span><input type="range" min="50" max="100" value="100"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input');
    function larg() { return bw * v / 100; }
    function nouv(n) { while (B.length > n) { B.pop(); } while (B.length < n) { var j = B.length, a = 6.28318 * ((j * .618034 + .11) % 1), s = vit * Math.sqrt(TT[ti] / 300) * Math.sqrt(-Math.log(1 - ((j * 7) % 40 + .5) / 40)); B.push([Math.random(), Math.random(), s * Math.cos(a), s * Math.sin(a)]); } }
    function cadre() { var l = estLarge(el); if (l === L) { return; } var ow = bw, oh = bh; L = l; W = L ? 700 : 400; H = L ? 316 : 400; bx = 16; by = 14; bw = L ? 470 : 366; bh = L ? 226 : 190; B.forEach(function (b) { b[0] *= bw / ow; b[1] *= bh / oh; }); if (!B.length) { nouv(NN[ni]); B.forEach(function (b) { b[0] *= bw; b[1] *= bh; }); } svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); }
    function theo() { return NN[ni] / 40 * TT[ti] / 300 * 100 / v; }
    /* une surface élémentaire reçoit 2 m v par choc ; on ramène à 1 bar pour 40 molécules, 300 K, volume 100 */
    function avance(dt) {
      var w = larg(), R = 4.6, s = 0; B.forEach(function (b) {
        b[0] += b[2] * dt; b[1] += b[3] * dt; if (b[0] < R) { b[0] = R; if (b[2] < 0) { s -= b[2]; F.push([0, b[1], -1, 0, .3]); } b[2] = Math.abs(b[2]); } if (b[0] > w - R) { b[0] = w - R; if (b[2] > 0) { s += b[2]; F.push([w, b[1], 1, 0, .3]); } b[2] = -Math.abs(b[2]); }
        if (b[1] < R) { b[1] = R; if (b[3] < 0) { s -= b[3]; F.push([b[0], 0, 0, -1, .3]); } b[3] = Math.abs(b[3]); } if (b[1] > bh - R) { b[1] = bh - R; if (b[3] > 0) { s += b[3]; F.push([b[0], bh, 0, 1, .3]); } b[3] = -Math.abs(b[3]); }
      });
      I += s; tI += dt; if (tI > .1) { var p = I * 2 / (tI * 2 * (w - 9.2 + bh - 9.2)), e2 = vit * vit * .98; p = p / (40 * e2 / 2 / ((bw - 9.2) * (bh - 9.2))); P += (p - P) * (1 - Math.exp(-tI / 1.6)); I = 0; tI = 0; } F = F.filter(function (f) { f[4] -= dt; return f[4] > 0; });
    }
    function dessin() {
      cadre(); var w = larg(), b = boite(bx, by, bw + 6, bh, T.creux, 'none', 0, 6), mx = L ? 610 : 62, my = L ? 104 : 330, k;
      b += boite(bx, by, w, bh, T.fond, T.vtr, T.eps, 3) + boite(bx + w, by + 2, 13, bh - 4, T.metal, T.cT, T.ep, 2) + trait(bx + w + 13, by + bh / 2, bx + bw + 24, by + bh / 2, T.metal, 9);
      F.forEach(function (f) { k = 5 + 9 * f[4] / .3; b += trait(bx + f[0], by + f[1], bx + f[0] + f[2] * k, by + f[1] + f[3] * k, T.b, T.epd * 1.3); });
      b += B.map(function (z) { return boule(T, bx + z[0], by + z[1], 4.6); }).join('');
      if (L) { b += mano(T, mx, my, 68, P, 8, 'bar', 8); } else { b += mano(T, mx, my - 32, 54, P, 8, 'bar', 8); }
      var ro = 1.2 * NN[ni] / 40 * 100 / v, q = [['température', ['\u2212123', '27', '327'][ti] + '\u00a0°C', T.rouge], ['masse volumique', dec(ro, 1) + '\u00a0kg/m³', T.a], ['pression', dec(aff, 1) + '\u00a0bar', T.b]];
      if (L) { b += etat3(T, L, 274, q); } else { q.forEach(function (z, i) { b += txt(T, 146, 246 + i * 50, z[0], 14, T.gris, 'start') + txt(T, 146, 268 + i * 50, z[1], 19, z[2], 'start'); }); }
      svg.innerHTML = b; if (msgT !== der) { der = msgT; msg.innerHTML = msgT; }
    }
    function pas(dt) { var o = v; v += (vol - v) * (1 - Math.exp(-7 * dt)); if (Math.abs(vol - v) < .05) { v = vol; } avance(CALME ? 0 : dt); if (CALME) { P = theo(); } tA += dt; if (tA > .45) { aff = P; tA = 0; } dessin(); return !CALME || Math.abs(o - v) > .01; }
    r.addEventListener('input', function () { var a = vol; vol = +r.value; msgT = vol < a ? 'Moins de place&nbsp;: les molécules atteignent les parois <b>plus souvent</b>. La pression augmente.' : 'Plus de place&nbsp;: les chocs contre les parois s\u2019espacent. La pression diminue.'; if (CALME) { v = vol; pas(1); } if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'), q, a; if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.hasAttribute('data-t')) { a = ti; ti = +b.getAttribute('data-t'); q = Math.sqrt(TT[ti] / TT[a]); B.forEach(function (z) { z[2] *= q; z[3] *= q; }); if (ti !== a) { msgT = ti > a ? 'Plus chaud&nbsp;: les molécules vont <b>plus vite</b>. Elles frappent plus fort et plus souvent&nbsp;: la pression augmente.' : 'Plus froid&nbsp;: les molécules ralentissent. Les chocs sont plus faibles et plus rares&nbsp;: la pression diminue.'; if (ti > a && T.suite) { T.suite(); } } actif(el, 't', ti); }
      if (b.hasAttribute('data-n')) { a = ni; ni = +b.getAttribute('data-n'); if (ni > a) { var k = B.length; nouv(NN[ni]); for (; k < B.length; k++) { B[k][0] *= larg(); B[k][1] *= bh; } } else { nouv(NN[ni]); } if (ni !== a) { msgT = ni > a ? 'Deux fois plus de molécules, deux fois plus de chocs&nbsp;: la masse volumique et la pression doublent.' : 'Deux fois moins de molécules, deux fois moins de chocs.'; } actif(el, 'n', ni); }
      if (CALME) { pas(1); } if (T.reveil) { T.reveil(); }
    });
    actif(el, 't', 1); actif(el, 'n', 0); dessin(); return { pas: pas, etat: function () { return TT[ti] + 'K N' + NN[ni] + ' V' + vol + ' P=' + P.toFixed(2) + ' th=' + theo().toFixed(2); } };
  };

  /* ------------------------------------------------------------------ loi de Mariotte : une seringue bouchée, reliée à un manomètre ; volumes en mL, pressions en hPa */
  Pn.mariotte = function (el, T) {
    var V = 60, v = 60, inv = 0, vus = { 60: 1 }, B = [], i, der = '', L = null, W, H, t = 0;
    for (i = 0; i < 36; i++) { var a = 6.28318 * ((i * .618) % 1); B.push([(i * .377 + .05) % 1, (i * .618 + .1) % 1, 60 * Math.cos(a) + 8, 60 * Math.sin(a) + 6]); }
    el.innerHTML = '<svg class="le-svg pn-large" role="img" aria-label="Seringue bouchée reliée à un manomètre, et graphique de la pression"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + ' pn-curs"><label class="le-cur"><span>pousser le piston</span><input type="range" min="0" max="40" step="5" value="0"></label>' + choixDe(T, 'g', ['<i>P</i> selon <i>V</i>', '<i>P</i> selon 1/<i>V</i>']) + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input');
    function P(x) { return 60000 / x; }
    function mil(x) { x = Math.round(x) + ''; return x.length > 4 ? x.slice(0, -3) + '\u202f' + x.slice(-3) : x; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 408 : 470; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var u = L ? 6 : 3.5, x0 = L ? 200 : 116, y0 = L ? 30 : 34, h = L ? 74 : 62, xp = x0 + v * u, ym = y0 + h / 2, b = '', k, g = L ? 1 : .8, p = P(v);
      /* manomètre, tuyau, seringue */
      b += trait(L ? 116 : 70, ym, x0, ym, T.vtr, 8) + trait(L ? 116 : 70, ym, x0, ym, T.fond, 4) + mano(T, L ? 66 : 52, ym, L ? 56 : 46, p / 1000, 4, 'bar', 8);
      b += boite(x0, y0, 66 * u, h, T.verre, T.vtr, T.eps, 4) + boite(x0 + 1, y0 + 1, v * u, h - 2, T.air, 'none', 0, 3);
      B.forEach(function (z) { b += boule(T, x0 + 6 + z[0] * (v * u - 12), y0 + 7 + z[1] * (h - 14), L ? 4 : 3.4); });
      b += trait(xp + 10, ym, x0 + 66 * u + 40 * g + (v - 60) * u * .4 + 14, ym, T.metal, 11 * g) + boite(x0 + 66 * u + 40 * g + (v - 60) * u * .4 + 12, ym - 28 * g, 9, 56 * g, T.metal, T.cT, T.ep, 3) + boite(xp, y0 + 3, 14, h - 6, T.joi, T.cT, T.ep, 2);
      for (k = 0; k <= 60; k += 10) { b += trait(x0 + k * u, y0 + h, x0 + k * u, y0 + h + 6, T.vtr, T.ep) + txt(T, x0 + k * u, y0 + h + 22, k, 13, T.gris); } b += txt(T, x0 + 66 * u + 4, y0 + h + 22, 'mL', 13, T.gris, 'start');
      /* graphique : V de 0 à 60 mL, ou 1/V de 0 à 50 L⁻¹ ; P de 0 à 3 000 hPa */
      var gx = L ? 72 : 58, gw = L ? 340 : 310, gy = L ? 372 : 336, gh = L ? 206 : 160, X = function (q) { return gx + (inv ? 1000 / q / 50 : q / 60) * gw; }, Y = function (q) { return gy - q / 3000 * gh; }, d = '';
      b += fleche(gx, gy, gx + gw + 26, gy, T.trait, T.ep * 1.2) + fleche(gx, gy, gx, gy - gh - 20, T.trait, T.ep * 1.2) + txt(T, gx + 8, gy - gh - 8, 'P (hPa)', 14, T.gris, 'start') + txt(T, L ? gx + gw + 34 : gx + gw + 26, L ? gy + 5 : gy + 38, inv ? '1/V (L\u207b\u00b9)' : 'V (mL)', 14, T.gris, L ? 'start' : 'end');
      [1000, 2000, 3000].forEach(function (q) { b += trait(gx - 5, Y(q), gx, Y(q), T.trait, T.ep) + txt(T, gx - 8, Y(q) + 5, mil(q), 13, T.gris, 'end'); }); (inv ? [10, 20, 30, 40, 50] : [10, 20, 30, 40, 50, 60]).forEach(function (q) { var z = gx + q / (inv ? 50 : 60) * gw; b += trait(z, gy, z, gy + 5, T.trait, T.ep) + txt(T, z, gy + 20, q, 13, T.gris); });
      var n = Object.keys(vus).length; if (n > 3) { if (inv) { d = 'M' + f1(gx) + ' ' + f1(gy) + 'L' + f1(X(20)) + ' ' + f1(Y(3000)); } else { for (k = 20; k <= 60; k++) { d += (d ? 'L' : 'M') + f1(X(k)) + ' ' + f1(Y(P(k))); } } b += chem(d, 'none', T.a, T.eps, ' stroke-dasharray="6 5"'); }
      Object.keys(vus).forEach(function (q) { b += rond(X(q), Y(P(q)), 4.6, T.a, T.cT, T.ep * .7); }); b += trait(X(v), gy, X(v), Y(p), T.b, T.ep, ' stroke-dasharray="3 4"') + rond(X(v), Y(p), 7, T.b, T.cT, T.ep);
      var c = [['V', dec(v, 0) + ' mL', T.txt], ['P', mil(p) + ' hPa', T.b], ['P × V', mil(60000) + ' hPa·mL', T.a]]; c.forEach(function (z, i) { if (L) { b += txt(T, 482, 196 + i * 62, z[0], 15, T.gris, 'start') + txt(T, 482, 224 + i * 62, z[1], 22, z[2], 'start'); } else { b += txt(T, [52, 172, 312][i], 398, z[0], 14, T.gris) + txt(T, [52, 172, 312][i], 424, z[1], 17, z[2]); } });
      svg.innerHTML = b;
      var m = V === 60 ? 'La seringue est bouchée. Pousser le piston&nbsp;: les mêmes molécules ont de moins en moins de place.' : inv ? 'Les points s\u2019alignent avec l\u2019origine&nbsp;: <i>P</i> est <b>proportionnelle à 1/<i>V</i></b>.' : V === 30 ? 'Volume divisé par 2, pression <b>multipliée par 2</b>.' : V === 20 ? 'Volume divisé par 3, pression <b>multipliée par 3</b>.' : 'Le volume et la pression ont changé. Leur <b>produit</b>, non.'; if (m !== der) { der = m; msg.innerHTML = m; }
    }
    function pas(dt) { v += (V - v) * (1 - Math.exp(-8 * dt)); if (Math.abs(V - v) < .03) { v = V; } if (!CALME) { var l = v * 6, h = 60; B.forEach(function (z) { z[0] += z[2] * dt / l; z[1] += z[3] * dt / h; if (z[0] < 0) { z[0] = -z[0]; z[2] = Math.abs(z[2]); } if (z[0] > 1) { z[0] = Math.max(0, 2 - z[0]); z[2] = -Math.abs(z[2]); } if (z[1] < 0) { z[1] = -z[1]; z[3] = Math.abs(z[3]); } if (z[1] > 1) { z[1] = Math.max(0, 2 - z[1]); z[3] = -Math.abs(z[3]); } }); } dessin(); return true; }
    r.addEventListener('input', function () { V = 60 - r.value; vus[V] = 1; if (V <= 30 && T.suite) { T.suite(); } if (CALME) { v = V; dessin(); } if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || !b.hasAttribute('data-g')) { return; } if (T.blur) { b.blur(); } inv = +b.getAttribute('data-g'); actif(el, 'g', inv); dessin(); });
    actif(el, 'g', 0); dessin(); return { pas: pas, etat: function () { return 'V' + V + ' P' + P(V).toFixed(0) + ' n' + Object.keys(vus).length + ' inv' + inv; } };
  };

  /* ------------------------------------------------------------------ une sonde dans une cuve de 10 m : la pression ne dépend que de la profondeur et du liquide */
  Pn.plonge = function (el, T) {
    var RO = [920, 1000, 1400], NOM = ['huile', 'eau', 'miel'], q = 1, f = 0, h = 4, px = .5, vus = { 1: 1 }, der = '', L, W, H, X0, Y0, LH, mode = '';
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'q', ['huile', 'eau', 'miel']) + choixDe(T, 'f', ['cuve large', 'cuve étroite', 'cuve évasée']) + '</div><svg class="le-svg pn-large pn-gl" data-prevent-swipe role="img" aria-label="Sonde plongée dans une cuve, et graphique de la pression en fonction de la profondeur"></svg><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function P(x) { return 1013 + RO[q] * 9.81 * x / 100; }
    function demi(y) { var w = L ? 118 : 84; return f === 0 ? w : f === 1 ? w * .32 : w * (1.12 - .82 * y / 10); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 372 : 356; X0 = L ? 176 : 114; Y0 = 50; LH = L ? 28 : 25; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var Y = function (x) { return Y0 + x * LH; }, a = demi(0), z = demi(10), b, col = [T.huile, T.eau, T.miel][q], k, x = X0 + (px * 2 - 1) * Math.max(0, demi(h) - 14), l = P(h) / 1000 * (L ? 17 : 14);
      b = chem('M' + f1(X0 - a) + ' ' + Y0 + 'L' + f1(X0 + a) + ' ' + Y0 + 'L' + f1(X0 + z) + ' ' + f1(Y(10)) + 'L' + f1(X0 - z) + ' ' + f1(Y(10)) + 'Z', col, 'none', 0) + chem('M' + f1(X0 - demi(-.8)) + ' ' + f1(Y0 - 22) + 'L' + f1(X0 - z) + ' ' + f1(Y(10)) + 'L' + f1(X0 + z) + ' ' + f1(Y(10)) + 'L' + f1(X0 + demi(-.8)) + ' ' + f1(Y0 - 22), 'none', T.vtr, T.eps * 1.5);
      b += trait(X0 - a, Y0, X0 + a, Y0, T.eaufl, T.eps) + txt(T, X0, Y0 - 31, 'air\u00a0: 1013 hPa', 13, T.gris);
      var ax = L ? 34 : 14; b += fleche(ax, Y(10) + 8, ax, Y0 - 34, T.trait, T.ep * 1.2) + txt(T, ax + 10, Y0 - 24, 'z (m)', 13, T.gris, 'start'); [0, 2, 4, 6, 8, 10].forEach(function (n) { if (L || f !== 0 || n % 5 === 0) { b += trait(ax - 4, Y(n), ax + 4, Y(n), T.trait, T.ep) + (L ? txt(T, ax - 7, Y(n) + 5, n ? '\u2212' + n : 0, 13, T.gris, 'end') : ''); } });
      for (k = 0; k < 8; k++) { var c = Math.cos(k * Math.PI / 4), s = Math.sin(k * Math.PI / 4); b += fleche(x + c * (9 + l), Y(h) + s * (9 + l), x + c * 9, Y(h) + s * 9, T.b, T.epd * .9); } b += rond(x, Y(h), 7.5, T.papier, T.cT, T.eps);
      /* graphique : profondeur vers le bas, comme dans la cuve */
      var gx = L ? 400 : 240, gw = L ? 262 : 134, G = function (p) { return gx + (p - 1000) / 1400 * gw; };
      b += fleche(gx, Y0, gx + gw + 24, Y0, T.trait, T.ep * 1.2) + fleche(gx, Y0, gx, Y(10) + 16, T.trait, T.ep * 1.2) + txt(T, gx + gw + 24, Y0 - 26, 'P (hPa)', 14, T.gris, 'end') + txt(T, gx + 8, Y(10) + 16, L ? 'profondeur (m)' : 'prof. (m)', 14, T.gris, 'start');
      [1000, 1500, 2000].forEach(function (p) { if (L || p !== 1500) { b += trait(G(p), Y0 - 5, G(p), Y0, T.trait, T.ep) + txt(T, G(p), Y0 - 10, p, 13, T.gris); } }); [2, 4, 6, 8, 10].forEach(function (n) { b += trait(gx - 5, Y(n), gx, Y(n), T.trait, T.ep) + txt(T, gx - 8, Y(n) + 5, n, 13, T.gris, 'end'); });
      [0, 1, 2].forEach(function (i) { if (vus[i]) { var o = q; q = i; b += trait(G(P(0)), Y0, G(P(10)), Y(10), [T.miel, T.a, T.b][i === 0 ? 0 : i], i === o ? T.epd : T.ep, i === o ? '' : ' stroke-dasharray="5 5"') + (L || i === o ? txt(T, G(P(8.6)) + 9, Y(8.6) - 2, NOM[i], 14, i === o ? T.txt : T.gris, 'start') : ''); q = o; } });
      b += trait(gx, Y(h), G(P(h)), Y(h), T.gris, T.ep, ' stroke-dasharray="3 4"') + rond(G(P(h)), Y(h), 7, T.b, T.cT, T.ep) + txt(T, gx + (L ? gw + 20 : gw + 22), Y(1.2), Math.round(P(h)) + ' hPa', L ? 21 : 17, T.b, 'end') + txt(T, gx + (L ? gw + 20 : gw + 22), Y(1.2) + 20, 'à ' + dec(h, 1) + ' m', 14, T.gris, 'end');
      svg.innerHTML = b; actif(el, 'q', q); actif(el, 'f', f);
      var m = mode === 'f' ? 'La forme de la cuve a changé, la pression non&nbsp;: seule compte la <b>profondeur</b>.' : mode === 'q' ? (q === 1 ? 'Dans l\u2019eau, 10&nbsp;m ajoutent presque exactement 1&nbsp;bar.' : q === 2 ? 'Le miel est plus dense&nbsp;: à la même profondeur, il pèse davantage.' : 'L\u2019huile est un peu moins dense que l\u2019eau&nbsp;: la pression y monte moins vite.') : mode === 'h' ? 'À gauche, à droite, vers le haut&nbsp;: la sonde est pressée <b>également de tous les côtés</b>.' : 'Déplacer la sonde dans la cuve. Les flèches montrent les forces pressantes qu\u2019elle subit.';
      if (m !== der) { der = m; msg.innerHTML = m; }
    }
    glisser(svg, function (x, y) { return x < (L ? 360 : 214) ? 0 : null; }, function (k, x, y) { h = bornes(Math.round((y - Y0) / LH * 10) / 10, .4, 9.6); var d = Math.max(1, demi(h) - 14); px = bornes((x - X0) / d / 2 + .5, 0, 1); mode = 'h'; dessin(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); vus[q] = 1; mode = 'q'; } if (b.hasAttribute('data-f')) { f = +b.getAttribute('data-f'); mode = 'f'; if (T.suite) { T.suite(); } } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return true; }, etat: function () { return NOM[q] + ' f' + f + ' h' + h + ' P' + P(h).toFixed(0); } };
  };

  /* ------------------------------------------------------------------ une paille géante : la pression de l'air pousse le liquide ; hauteurs en m, pressions en hPa */
  Pn.paille = function (el, T) {
    var LI = 0, A = 0, s = 0, S = 0, a = 1013.25, der = '', PA = [1013.25, 330, 0], RO = [1000, 13595], L, W, H;
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'l', ['eau', 'mercure']) + choixDe(T, 'a', ['bord de mer', 'Everest', 'Lune']) + '</div><svg class="le-svg pn-large" role="img" aria-label="Tube vertical plongé dans un bac ; une pompe retire l\u2019air du haut du tube"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>pomper l\u2019air</span><input type="range" min="0" max="100" value="0"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = 396; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var pi = a * (1 - S / 100), h = (a - pi) * 100 / (RO[LI] * 9.81), hm = LI ? 1 : 12, y0 = 336, hh = 270, Y = function (x) { return y0 - x / hm * hh; }, x = L ? 250 : 140, col = LI ? T.merc : T.eau, b = '', k, f = a / 1013 * 40, bw = L ? 110 : 82;
      /* bac, tube, pompe */
      b += boite(x - bw, y0, 2 * bw, 44, col, 'none', 0, 3) + chem('M' + (x - bw) + ' ' + (y0 - 18) + 'V' + (y0 + 45) + 'H' + (x + bw) + 'V' + (y0 - 18), 'none', T.vtr, T.eps * 1.4) + boite(x - 13, 34, 26, y0 - 14, T.fond, 'none', 0, 0) + boite(x - 12, Y(h), 24, y0 + 24 - Y(h), col, 'none', 0, 0);
      b += trait(x - 13, 34, x - 13, y0 + 24, T.vtr, T.eps * 1.2) + trait(x + 13, 34, x + 13, y0 + 24, T.vtr, T.eps * 1.2) + boite(x - 34, 6, 68, 30, T.metal, T.cT, T.ep, 6) + '<text x="' + x + '" y="26" font-size="14" text-anchor="middle" fill="' + T.cT + '" font-weight="' + T.gras + '">pompe</text>';
      if (h > .002 * hm) { b += trait(x - 12, Y(h), x + 12, Y(h), T.eaufl, T.eps); } b += trait(x - bw, y0, x - 13, y0, T.eaufl, T.eps) + trait(x + 13, y0, x + bw, y0, T.eaufl, T.eps);
      /* molécules d'air restantes dans le tube ; poussée de l'air sur le bac et dans le tube */
      var n = Math.round(14 * pi / 1013 * (Y(h) - 40) / 290 + .3); if (pi < 1) { n = 0; } for (k = 0; k < n; k++) { b += rond(x - 7 + (k * 5.3) % 14, 44 + (k + .5) * Math.max(4, Y(h) - 52) / n, 2.6, T.gaz); }
      if (f > 6) { [-.78, -.42, .42, .78].forEach(function (q) { b += fleche(x + q * bw, y0 - f - 3, x + q * bw, y0 - 3, T.b, T.epd * 1.3); }); b += txt(T, x - bw - 4, y0 - f - 12, L ? 'l\u2019air pousse' : 'air', 15, T.b, 'start'); }
      /* échelle */
      var ax = x + bw + (L ? 44 : 26); b += fleche(ax, y0, ax, 34, T.trait, T.ep * 1.2); (LI ? [0, .2, .4, .6, .8, 1] : [0, 2, 4, 6, 8, 10, 12]).forEach(function (q) { b += trait(ax - 5, Y(q), ax + 5, Y(q), T.trait, T.ep) + txt(T, ax + 10, Y(q) + 5, LI ? Math.round(q * 1000) : q, 13, T.gris, 'start'); }); b += txt(T, ax + 10, 42, LI ? 'mm' : 'm', 14, T.gris, 'start') + trait(x + 13, Y(h), ax, Y(h), T.gris, T.ep, ' stroke-dasharray="3 4"');
      if (!LI && L) { var ix = ax + 62; for (k = 0; k < 4; k++) { b += boite(ix, Y(3 * k + 2.9), 62, Y(3 * k) - Y(3 * k + 2.9), T.organ, T.cT, T.ep, 1) + boite(ix + 9, Y(3 * k + 2.2), 15, 22, T.papier, T.cT, T.ep * .7, 1) + boite(ix + 38, Y(3 * k + 2.2), 15, 22, T.papier, T.cT, T.ep * .7, 1); } }
      var tx = L ? 566 : 304, ty = L ? 118 : 92; b += txt(T, tx, ty, 'air extérieur', L ? 14 : 13, T.gris, 'start') + txt(T, tx, ty + 25, Math.round(a) + ' hPa', L ? 21 : 16, T.b, 'start') + txt(T, tx, ty + 62, L ? 'air dans le tube' : 'dans le tube', L ? 14 : 13, T.gris, 'start') + txt(T, tx, ty + 87, Math.round(pi) + ' hPa', L ? 21 : 16, T.gaz, 'start') + txt(T, tx, ty + 124, 'hauteur', 14, T.gris, 'start') + txt(T, tx, ty + 149, LI ? Math.round(h * 1000) + ' mm' : dec(h, 1) + ' m', L ? 21 : 16, T.txt, 'start');
      svg.innerHTML = b;
      var m = A === 2 ? 'Pas d\u2019atmosphère&nbsp;: rien ne pousse le liquide. La meilleure pompe n\u2019y peut rien.' : s < 3 ? 'Même pression dedans et dehors&nbsp;: même niveau.' : s < 97 ? 'La pompe n\u2019attire pas le liquide&nbsp;: elle retire l\u2019air qui l\u2019empêchait de monter. C\u2019est l\u2019air du dehors qui pousse.' : A === 1 ? 'L\u2019air de l\u2019Everest pousse trois fois moins&nbsp;: la colonne est trois fois plus courte.' : LI ? 'Le vide au-dessus, <b>760&nbsp;mm</b> de mercure dessous&nbsp;: c\u2019est un baromètre.' : 'Plus d\u2019air à retirer. L\u2019eau s\u2019arrête à <b>10,3&nbsp;m</b>, quelle que soit la pompe.'; if (m !== der) { der = m; msg.innerHTML = m; }
    }
    function pas(dt) { var k = 1 - Math.exp(-6 * dt); S += (s - S) * k; a += (PA[A] - a) * k; if (Math.abs(s - S) + Math.abs(PA[A] - a) > .05) { dessin(); } else if (S !== s || a !== PA[A]) { S = s; a = PA[A]; dessin(); } else if (estLarge(el) !== L) { dessin(); } return true; }
    function saut() { if (CALME) { S = s; a = PA[A]; dessin(); } if (T.reveil) { T.reveil(); } }
    r.addEventListener('input', function () { s = +r.value; if (s > 96 && !A && !LI && T.suite) { T.suite(); } dessin(); saut(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-l')) { LI = +b.getAttribute('data-l'); actif(el, 'l', LI); } if (b.hasAttribute('data-a')) { A = +b.getAttribute('data-a'); actif(el, 'a', A); } dessin(); saut(); });
    actif(el, 'l', 0); actif(el, 'a', 0); dessin(); return { pas: pas, etat: function () { return 'L' + LI + ' A' + A + ' s' + s + ' a' + a.toFixed(0); } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', cp: '#ff6a5c', cm: '#5fb4ff', ch: '#dcc0ff', fch: '#8a5fd0', u: '#9be86a', mas: '#ffd84d', tmas: '#17242b', gaz: '#8fd0ff', gz2: '#ff9a8c', eau: '#4aa6f0', huile: '#e9c95a', miel: '#e08a2c', merc: '#b8c4cc', air: '#ffffff14', joi: '#17242b', mer: '#5fb4ff', ter2: '#8fd36a', cC: '#2f3d45', cH: '#fff8e8', cO: '#ff6a5c', cT: '#17242b', fl1: '#ffd84d', fl2: '#ff8a3c', fl3: '#5fb4ff', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['gaz', 'mariotte', 'plonge', 'paille'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'pn-' + nom); T.zt = 1.1; inst.s.a = Pn[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
