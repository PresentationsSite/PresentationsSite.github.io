/*
 * Présentation « Couleurs » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "couleurs" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   imite       imiter une lumière avec trois lampes, réponses des trois cônes
 *   spots       trois faisceaux superposés, ou les pixels d'un écran
 *   ombres      trois lampes, un crayon et un mur
 *   objet       une nature morte sous sept lumières
 *   filtres     une lumière blanche et deux filtres
 *   fatigue     image rémanente
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/couleurs.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Couleurs : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Co = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  /* boutons, montage et curseurs */
  function clic(el, T, f) { el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.closest('.nt-predi')) { return; } if (T.blur) { b.blur(); } f(b); if (T.reveil) { T.reveil(); } }); }
  function montage(el, T, haut, alt, bas) { el.innerHTML = haut + '<svg class="le-svg co-large" role="img" aria-label="' + alt + '"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bas + '</div>'; }
  function curseur(nom, cle, a, b, v, p, dit) { return '<label class="le-cur"><span>' + nom + '</span><input type="range" min="' + a + '" max="' + b + '" value="' + v + '" step="' + p + '" data-c="' + cle + '" data-prevent-swipe aria-label="' + dit + '"></label>'; }
  function regle(el, T, f) { $$(el, 'input').forEach(function (x) { x.addEventListener('input', function (e) { f(e.target.getAttribute('data-c'), +e.target.value); if (T.reveil) { T.reveil(); } }); }); }
  function coupe(T, id, L, x, y, w, h, b, r) { var n = 'co' + id + (L ? 'l' : 'e') + (T.blur ? 'p' : 'q'); return '<clipPath id="' + n + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '"/></clipPath><g clip-path="url(#' + n + ')">' + b + '</g>'; }
  function oeil(T, x, y, k) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')">' + chem('M-26 0Q-4 -22 24 -20M-26 0Q-4 22 24 20', 'none', T.txt, T.eps) + rond(-8, 0, 9, T.a, T.txt, T.ep) + rond(-11, 0, 4, T.txt) + '</g>'; }

  /* ---------- couleurs ---------- */
  var RVB = ['#FF2A1F', '#19D22B', '#2B4BFF'], NRVB = ['rouge', 'vert', 'bleu'];
  function rvb(a) { return 'rgb(' + a.map(function (v) { return Math.round(255 * Math.max(0, Math.min(1, v))); }).join(',') + ')'; }
  /* couleur affichée pour trois lumières allumées (1) ou éteintes (0) */
  function cou(a) { var s = a[0] + a[1] * 2 + a[2] * 4; return ['#0B0F14', '#FF2A1F', '#19D22B', '#FFE600', '#2B4BFF', '#FF3DF2', '#22E6F2', '#FFFFFF'][s]; }
  function nom8(a) { return ['noir', 'rouge', 'vert', 'jaune', 'bleu', 'magenta', 'cyan', 'blanc'][a[0] + a[1] * 2 + a[2] * 4]; }
  function nomC(a) {
    var M = Math.max(a[0], a[1], a[2]), m = Math.min(a[0], a[1], a[2]), h; if (M < .1) { return 'noir'; } if (M - m < .13) { return M > .85 ? 'blanc' : M > .5 ? 'gris clair' : 'gris'; }
    h = M === a[0] ? ((a[1] - a[2]) / (M - m) + 6) % 6 : M === a[1] ? (a[2] - a[0]) / (M - m) + 2 : (a[0] - a[1]) / (M - m) + 4; h *= 60;
    if (h > 16 && h < 46 && M < .65) { return 'marron'; } if ((h > 330 || h < 12) && m > .5) { return 'rose'; }
    var n = h < 14 ? 'rouge' : h < 46 ? 'orange' : h < 68 ? 'jaune' : h < 88 ? 'vert-jaune' : h < 160 ? 'vert' : h < 198 ? 'cyan' : h < 254 ? 'bleu' : h < 284 ? 'violet' : h < 324 ? 'magenta' : h < 346 ? 'rose vif' : 'rouge';
    return n + (M < .5 ? ' sombre' : m > .5 ? ' pâle' : '');
  }
  function bosse(l, m, a, b) { var t = (l - m) / (l < m ? a : b); return Math.exp(-t * t / 2); }
  /* fonctions colorimétriques CIE 1931 (approximation de Wyman, Sloan et Shirley, 2013), puis réponses des cônes */
  function xyz(l) { return [1.056 * bosse(l, 599.8, 37.9, 31) + .362 * bosse(l, 442, 16, 26.7) - .065 * bosse(l, 501.1, 20.4, 26.2), .821 * bosse(l, 568.8, 46.9, 40.5) + .286 * bosse(l, 530.9, 16.3, 31.1), 1.217 * bosse(l, 437, 11.8, 36) + .681 * bosse(l, 459, 26, 13.8)]; }
  function cones(c) { return [Math.max(0, .38971 * c[0] + .68898 * c[1] - .07868 * c[2]) / .963, Math.max(0, -.22981 * c[0] + 1.1834 * c[1] + .04641 * c[2]) / 1.08, c[2] / 1.784]; }
  function ecran(c, k) { var v = [3.2406 * c[0] - 1.5372 * c[1] - .4986 * c[2], -.9689 * c[0] + 1.8758 * c[1] + .0415 * c[2], .0557 * c[0] - .204 * c[1] + 1.057 * c[2]].map(function (x) { return Math.max(0, x * (k || 1)); }), M = Math.max(1, v[0], v[1], v[2]); return rvb(v.map(function (x) { x /= M; return x < .0031 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - .055; })); }
  function mono(l) { var c = xyz(l), s = Math.max(.12, c[0] * .5 + c[1] * .6 + c[2] * .35), f = Math.min(1, Math.min((l - 385) / 45, (705 - l) / 55)); return ecran(c, Math.max(0, f) / s * .75); }
  function degrade(id, a, b) { var i, s = ''; for (i = 0; i <= 24; i++) { s += '<stop offset="' + (i / 24).toFixed(3) + '" stop-color="' + mono(a + (b - a) * i / 24) + '"/>'; } return '<defs><linearGradient id="' + id + '">' + s + '</linearGradient></defs>'; }
  function croix(x, y, r, c, w) { return trait(x - r, y - r, x + r, y + r, c, w) + trait(x - r, y + r, x + r, y - r, c, w); }

  /* ---------- trois lumières imitent n'importe quelle couleur ---------- */
  Co.imite = function (el, T) {
    var n = 0, v = [20, 20, 0], L, W, H, der = '', vu = 0, KM = [1.7, 1.2, .9], LL = [630, 540, 450], P = LL.map(xyz), C = [xyz(575), xyz(600), [.9505, 1, 1.089]], NM = ['jaune (575 nm)', 'orange (600 nm)', 'blanche (Soleil)'];
    montage(el, T, choixDe(T, 'n', NM), 'En haut, la lumière à imiter et votre mélange, avec leurs spectres ; en bas, les réponses des trois sortes de cônes', curseur('rouge', 'r', 0, 100, 20, 1, 'intensité de la lumière rouge, 630 nanomètres') + curseur('vert', 'v', 0, 100, 20, 1, 'intensité de la lumière verte, 540 nanomètres') + curseur('bleu', 'b', 0, 100, 0, 1, 'intensité de la lumière bleue, 450 nanomètres'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 300 : 316; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', q = v.map(function (x, i) { return x / 100 * KM[i]; }), mel = [0, 1, 2].map(function (j) { return q[0] * P[0][j] + q[1] * P[1][j] + q[2] * P[2][j]; }), A = cones(C[n]), B = cones(mel), ok = A.every(function (a, i) { return Math.abs(a - B[i]) < .035; }), g = L ? 340 : 186, i, id = 'cosp' + (T.blur ? 'p' : 'q');
      b += degrade(id, 400, 700);
      [[8, C[n], 'à imiter', n < 2 ? [[n ? 600 : 575, 1]] : 0], [W - 8 - g, mel, 'votre mélange', LL.map(function (l, j) { return [l, v[j] / 100]; })]].forEach(function (s, k) {
        var x = s[0], X = function (l) { return x + 10 + (l - 400) / 300 * (g - 20); };
        b += txt(T, x + g / 2, 16, s[2], 15, T.txt) + boite(x, 24, g, 74, ecran(s[1], 1), ok ? T.ok : T.gris, ok ? T.epd * 1.5 : T.ep, 10);
        b += boite(x + 10, 134, g - 20, 7, 'url(#' + id + ')', 'none', 0, 2);
        if (!s[3]) { b += chem('M' + f1(X(400)) + ' 131V116' + 'Q' + f1(X(500)) + ' 106 ' + f1(X(700)) + ' 112V131Z', 'url(#' + id + ')', 'none', 0); }
        else { s[3].forEach(function (l) { if (l[1] > .01) { b += trait(X(l[0]), 131, X(l[0]), 131 - 24 * l[1], mono(l[0]), L ? 7 : 5, ' stroke-linecap="butt"'); } }); }
        if (!k) { b += txt(T, x + 10, 158, '400 nm', 12, T.gris, 'start') + txt(T, x + g - 10, 158, '700 nm', 12, T.gris, 'end'); } else { b += txt(T, x + 10, 158, '400 nm', 12, T.gris, 'start') + txt(T, x + g - 10, 158, '700 nm', 12, T.gris, 'end'); }
      });
      var xb = L ? 190 : 104, lb = W - xb - (L ? 90 : 30), CC = ['#E4483B', '#2FA84A', '#3B63E8'], NO = ['L (rouge)', 'M (vert)', 'S (bleu)'];
      b += txt(T, xb, 186, 'réponses des trois cônes', 14, T.gris, 'start');
      for (i = 0; i < 3; i++) {
        var y = 198 + i * 34, ex = lb / 1.35, okk = Math.abs(A[i] - B[i]) < .035;
        b += txt(T, xb - 10, y + 17, NO[i], 15, T.txt, 'end') + boite(xb, y, lb, 24, T.creux, 'none', 0, 4) + boite(xb, y + 4, Math.min(1.35, B[i]) * ex, 16, T.blur ? ['#ff7a66', '#9be86a', '#7fa8ff'][i] : CC[i], 'none', 0, 3);
        b += trait(xb + A[i] * ex, y - 2, xb + A[i] * ex, y + 26, okk ? T.ok : T.txt, T.epd * 1.3);
      }
      svg.innerHTML = b;
      var s = ok ? '<b>Les trois cônes répondent pareil</b>&nbsp;: l\u2019œil ne voit aucune différence. Les deux spectres n\u2019ont pourtant rien de commun.' : 'Amenez chaque barre jusqu\u2019au trait&nbsp;: c\u2019est la réponse à la lumière à imiter.';
      if (s !== der) { der = s; msg.innerHTML = s; }
      if (ok && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { n = +b.getAttribute('data-n'); actif(el, 'n', n); dessin(); });
    regle(el, T, function (c, x) { v['rvb'.indexOf(c)] = x; dessin(); });
    actif(el, 'n', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return n + ' ' + v; } };
  };

  /* ---------- trois projecteurs, ou un pixel ---------- */
  Co.spots = function (el, T) {
    var m = 0, v = [100, 0, 0], L, W, H, der = '', vu = 0;
    montage(el, T, choixDe(T, 'm', ['trois projecteurs', 'un écran à la loupe']), 'Trois lumières colorées dont on règle l\u2019intensité, et la couleur perçue', curseur('rouge', 'r', 0, 100, 100, 5, 'intensité du rouge, en pour cent') + curseur('vert', 'v', 0, 100, 0, 5, 'intensité du vert, en pour cent') + curseur('bleu', 'b', 0, 100, 0, 5, 'intensité du bleu, en pour cent'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = 290; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var a = v.map(function (x) { return x / 100; }), b = '', cx = W / 2, i, j;
      if (!m) {
        var r = 84, d = 54, g = ''; [[0, -d], [d * .87, d * .5], [-d * .87, d * .5]].forEach(function (p, k) { var q = [0, 0, 0]; q[k] = a[k]; g += '<circle cx="' + f1(cx + p[0]) + '" cy="' + f1(152 + p[1]) + '" r="' + r + '" fill="' + rvb(q) + '" style="mix-blend-mode:screen"/>'; });
        b += boite(cx - 180, 4, 360, 282, '#07090C', T.blur ? '#ffffff55' : 'none', T.ep, 14) + '<g style="isolation:isolate"><rect x="' + (cx - 176) + '" y="8" width="352" height="274" fill="#07090C"/>' + g + '</g>';
      } else {
        var x0 = L ? 60 : 12, cw = L ? 26 : 17, ch = L ? 64 : 58, nx = 4, ny = 3, w = nx * (cw * 3 + 8), yy = 30;
        b += boite(x0 - 8, yy - 8, w + 8, ny * (ch + 8) + 8, '#07090C', T.blur ? '#ffffff55' : 'none', T.ep, 10);
        for (j = 0; j < ny; j++) { for (i = 0; i < nx * 3; i++) { var q = [0, 0, 0]; q[i % 3] = a[i % 3]; b += boite(x0 + i * cw + Math.floor(i / 3) * 8, yy + j * (ch + 8), cw - 3, ch, a[i % 3] > 0 ? rvb(q) : '#1B2027', 'none', 0, 4); } }
        b += txt(T, x0 + w / 2 - 4, yy + ny * (ch + 8) + 26, '12 pixels, à la loupe', 14, T.gris);
        var xr = x0 + w + (L ? 90 : 14), wr = W - xr - (L ? 60 : 8); b += (L ? fleche(x0 + w + 16, yy + 104, xr - 16, yy + 104, T.gris, T.eps) : '') + boite(xr, yy - 8, wr, ny * (ch + 8) + 8, rvb(a), T.gris, T.ep, 10) + txt(T, xr + wr / 2, yy + ny * (ch + 8) + 26, L ? 'les mêmes, de loin' : 'de loin', 14, T.gris);
      }
      svg.innerHTML = b;
      var s = '<span class="nb">rouge ' + v[0] + '&nbsp;%</span>, <span class="nb">vert ' + v[1] + '&nbsp;%</span>, <span class="nb">bleu ' + v[2] + '&nbsp;%</span> ' + (m ? '' : 'au centre') + '&nbsp;: <b>' + nomC(a) + '</b>.' + (nomC(a) === 'marron' ? ' Le marron est un orange peu lumineux.' : '');
      if (s !== der) { der = s; msg.innerHTML = s; }
      if (v[0] > 85 && v[1] > 85 && v[2] < 15 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { m = +b.getAttribute('data-m'); actif(el, 'm', m); dessin(); });
    regle(el, T, function (c, x) { v['rvb'.indexOf(c)] = x; dessin(); });
    actif(el, 'm', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return m + ' ' + v; } };
  };

  /* ---------- ombres colorées ---------- */
  Co.ombres = function (el, T) {
    var on = [1, 1, 1], s = 45, L, W, H, der = '', vu = 0;
    montage(el, T, '<div class="' + T.seg + '">' + ['lampe rouge', 'lampe verte', 'lampe bleue'].map(function (t, i) { return bouton('on', 'data-l="' + i + '" aria-pressed="true"', t); }).join('') + '</div>', 'Vue de dessus : trois lampes éclairent un mur blanc, un crayon arrête une partie de leur lumière ; au-dessus, le mur vu de face', curseur('le crayon s\u2019approche du mur', 's', 25, 97, 45, 1, 'position du crayon entre les lampes et le mur'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 356 : 340; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var c = W / 2, yw = 104, yl = H - 30, e = L ? 92 : 62, hw = L ? 9 : 7, x0 = L ? 40 : 8, x1 = W - x0, ys = yl - (yl - yw) * s / 100, k = 100 / s, b = '', g = '', S = [], E = [x0, x1], i;
      for (i = 0; i < 3; i++) { var xl = c + (i - 1) * e, a = xl + (c - hw - xl) * k, z = xl + (c + hw - xl) * k; S.push([a, z]); if (on[i]) { E.push(a, z); g += '<path d="M' + f1(xl) + ' ' + yl + 'L' + x0 + ' ' + yw + 'H' + f1(a) + 'L' + f1(c - hw) + ' ' + f1(ys) + 'H' + f1(c + hw) + 'L' + f1(z) + ' ' + yw + 'H' + x1 + 'Z" fill="' + RVB[i] + '" fill-opacity=".62" style="mix-blend-mode:screen"/>'; } }
      E = E.map(function (x) { return bornes(x, x0, x1); }).sort(function (p, q) { return p - q; });
      b += boite(x0, 20, x1 - x0, 66, '#07090C', 'none', 0, 4); var vus = [], tot = [];
      for (i = 0; i < E.length - 1; i++) { if (E[i + 1] - E[i] < .5) { continue; } var mi = (E[i] + E[i + 1]) / 2, q = on.map(function (o, j) { return o && !(mi > S[j][0] && mi < S[j][1]) ? 1 : 0; }); b += '<rect x="' + f1(E[i]) + '" y="20" width="' + f1(E[i + 1] - E[i] + .4) + '" height="66" fill="' + cou(q) + '"/>'; if (tot.indexOf(nom8(q)) < 0) { tot.push(nom8(q)); } if (q.join() !== on.join() && vus.indexOf(nom8(q)) < 0) { vus.push(nom8(q)); } }
      b += boite(x0, 20, x1 - x0, 66, 'none', T.gris, T.ep, 0) + txt(T, x0, 14, 'le mur, vu de face', 14, T.gris, 'start');
      b += coupe(T, 'om', L, x0, yw, x1 - x0, H - yw, '<g style="isolation:isolate"><rect x="' + x0 + '" y="' + yw + '" width="' + (x1 - x0) + '" height="' + (H - yw) + '" fill="#07090C"/>' + g + '</g>', 0);
      b += boite(x0, yw - 6, x1 - x0, 8, '#E8EDF3', '#94A3B8', 1) + rond(c, ys, hw, '#F2C46B', '#17242b', 1.5) + '<text x="' + (x0 + 10) + '" y="' + (H - 12) + '" font-size="14" fill="#E8EDF3" font-family="' + T.police + '">vue de dessus</text>';
      for (i = 0; i < 3; i++) { b += rond(c + (i - 1) * e, yl, 11, on[i] ? RVB[i] : '#2B333D', '#E8EDF3', 1.6); }
      svg.innerHTML = b;
      var nb = on[0] + on[1] + on[2], M = !nb ? 'Tout est éteint&nbsp;: noir.' : 'Mur ' + nom8(on) + '. Dans l\u2019ombre, on voit&nbsp;: <b>' + vus.join(', ') + '</b>.' + (vus.length > 3 ? ' Là où les ombres se chevauchent, il manque plusieurs lumières.' : nb === 3 && vus.length === 3 ? ' Une seule lumière manque dans chaque ombre.' : '');
      if (M !== der) { der = M; msg.innerHTML = M; }
    }
    function fait() { if (!vu) { vu = 1; if (T.suite) { T.suite(); } } }
    clic(el, T, function (b) { var i = +b.getAttribute('data-l'); on[i] = 1 - on[i]; b.classList.toggle('on', !!on[i]); b.setAttribute('aria-pressed', on[i] ? 'true' : 'false'); dessin(); fait(); });
    regle(el, T, function (c, x) { s = x; dessin(); fait(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return on + ' ' + s; } };
  };

  /* ---------- la couleur d'un objet ---------- */
  var OBJ = [['citron', [1, 1, 0], [1, .87, .06]], ['tomate', [1, 0, 0], [.92, .13, .08]], ['feuille', [0, 1, 0], [.13, .66, .16]], ['myrtilles', [0, 0, 1], [.16, .24, .86]], ['nappe', [1, 1, 1], [.97, .97, .97]]];
  /* nature morte ; F(c) : couleur vue pour une couleur propre c */
  function nature(F) {
    var o = F([.05, .05, .05]), c = OBJ.map(function (x) { return F(x[2]); }), b = '';
    b += chem('M-160 34H160V100H-160Z', c[4], 'none', 0) + chem('M-160 34H160', 'none', F([.7, .7, .7]), 1.5);
    b += chem('M20 32Q26 -52 92 -66Q104 -6 40 40Z', c[2], o, 1.6) + chem('M30 34Q58 -4 88 -58M46 12L74 6M56 -6L82 -14M44 14L42 -10M56 -4L58 -30', 'none', o, 1.4);
    b += rond(-6, 26, 38, c[1], o, 1.6) + chem('M-6 -8L-20 -18M-6 -8L8 -18M-6 -8L-24 -6M-6 -8L12 -4M-6 -8V-24', 'none', c[2], 5);
    b += '<g transform="rotate(-14 -88 40)">' + chem('M-138 40Q-132 6 -92 8Q-52 6 -46 32L-36 40L-46 48Q-52 72 -92 72Q-132 74 -138 40Z', c[0], o, 1.6) + '</g>';
    [[66, 62], [92, 62], [118, 62], [79, 42], [105, 42]].forEach(function (p) { b += rond(p[0], p[1], 14, c[3], o, 1.4) + rond(p[0] - 2, p[1] - 4, 3.6, 'none', o, 1.2); });
    return b;
  }
  Co.objet = function (el, T) {
    var l = 0, o = 0, L, W, H, der = '', vu = 0, LU = [['blanche', [1, 1, 1]], ['rouge', [1, 0, 0]], ['verte', [0, 1, 0]], ['bleue', [0, 0, 1]], ['jaune', [1, 1, 0]], ['cyan', [0, 1, 1]], ['magenta', [1, 0, 1]]], AR = ['un citron', 'une tomate', 'une feuille', 'des myrtilles', 'la nappe blanche'], CI = [[-90, -8], [-6, -40], [92, -84], [92, 14], [-128, 84]];
    montage(el, T, choixDe(T, 'l', LU.map(function (x) { return x[0]; })) + choixDe(T, 'o', OBJ.map(function (x) { return x[0]; })), 'À gauche, une nature morte sous la lumière choisie ; à droite, ce que l\u2019objet choisi fait des lumières rouge, verte et bleue', '');
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 250 : 470; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var li = LU[l][1], ob = OBJ[o][1], b = '', F = function (c) { return rvb(c.map(function (x, i) { return x * li[i]; })); }, fond = rvb(li.map(function (x) { return .13 + .16 * x; })), pw = L ? 344 : 384, i;
      b += coupe(T, 'na', L, 8, 4, pw, 226, '<rect x="8" y="4" width="' + pw + '" height="226" fill="' + fond + '"/><g transform="translate(' + (8 + pw / 2) + ' 124) scale(' + (pw / 312).toFixed(3) + ')">' + nature(F) + '</g>', 12);
      b += '<g transform="translate(' + f1(8 + pw / 2 + CI[o][0] * pw / 312) + ' ' + f1(124 + CI[o][1] * pw / 312) + ')">' + chem('M0 0L-9 -16H9Z', '#fff', '#17242b', 1.5) + '</g>';
      var x0 = L ? 372 : 20, y0 = L ? 0 : 236, w = L ? 320 : 360, ys = y0 + 152, r = li.map(function (x, k) { return x && ob[k] ? 1 : 0; }), nt = L ? 1 : 1;
      b += boite(x0, y0 + 4, w, 226, '#10161D', T.blur ? '#ffffff55' : 'none', T.ep, 12) + boite(x0 + 14, ys, w - 28, 46, cou(r), '#E8EDF3', 1.4, 8);
      var tx = function (x, y, s, a) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (14 * (T.zt || 1)).toFixed(1) + '" fill="#E8EDF3" text-anchor="' + (a || 'middle') + '" font-family="' + T.police + '" font-weight="' + T.gras + '">' + s + '</text>'; };
      b += tx(x0 + 16, y0 + 26, 'reçue', 'start') + tx(x0 + w - 16, y0 + 26, 'diffusée', 'end') + tx(x0 + w / 2, ys + 66, AR[o] + ' ' + (o === 3 ? 'paraissent ' : 'paraît ') + nom8(r).replace('noir', o === 3 ? 'noires' : o === 1 || o === 2 || o === 4 ? 'noire' : 'noir').replace('blanc', o === 4 ? 'blanche' : 'blanc').replace('vert', o === 1 || o === 2 || o === 4 ? 'verte' : o === 3 ? 'vertes' : 'vert').replace('bleu', o === 3 ? 'bleues' : o === 4 || o < 3 && o > 0 ? 'bleue' : 'bleu').replace(/rouge|jaune|cyan|magenta/, function (z) { return z; }));
      for (i = 0; i < 3; i++) {
        if (!li[i]) { continue; } var xi = x0 + w / 2 - 34 + i * 24; b += fleche(xi - 92, y0 + 42, xi, ys - 3, RVB[i], 5);
        if (r[i]) { [0, 1].forEach(function (d) { var an = (24 + i * 12 + d * 36) * Math.PI / 180, x1 = xi + 16, le = d ? 96 : 112; b += fleche(x1, ys - 4, x1 + le * Math.cos(an), ys - 4 - le * Math.sin(an), RVB[i], 3); }); } else { b += croix(xi, ys + 14, 7, cou(r) === '#0B0F14' ? RVB[i] : '#17242b', 3.4); }
      }
      svg.innerHTML = b;
      var ls = function (q) { var z = NRVB.filter(function (_, k) { return q[k]; }); return z.length ? z.join(' et ').replace(' et ', z.length > 2 ? ', ' : ' et ') : 'rien'; }, ab = li.map(function (x, k) { return x && !ob[k] ? 1 : 0; });
      var s = 'Lumière reçue&nbsp;: ' + ls(li) + '. Absorbée&nbsp;: ' + ls(ab) + '. Diffusée vers l\u2019œil&nbsp;: <b>' + ls(r) + '</b>.';
      if (s !== der) { der = s; msg.innerHTML = s; }
      if (l === 3 && o === 0 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-l')) { l = +b.getAttribute('data-l'); actif(el, 'l', l); } else { o = +b.getAttribute('data-o'); actif(el, 'o', o); } dessin(); });
    actif(el, 'l', 0); actif(el, 'o', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return l + ' ' + o; } };
  };

  /* ---------- filtres superposés ---------- */
  Co.filtres = function (el, T) {
    var f = [6, 0], L, W, H, der = '', vu = 0, FI = [['aucun', [1, 1, 1]], ['rouge', [1, 0, 0]], ['vert', [0, 1, 0]], ['bleu', [0, 0, 1]], ['jaune', [1, 1, 0]], ['magenta', [1, 0, 1]], ['cyan', [0, 1, 1]]];
    montage(el, T, ['a', 'b'].map(function (k, i) { return '<div class="co-l"><span>filtre ' + (i + 1) + '</span>' + choixDe(T, k, FI.map(function (x) { return x[0]; })) + '</div>'; }).join(''), 'Une lumière blanche, dessinée comme trois faisceaux rouge, vert et bleu, traverse deux filtres', '');
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = 216; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = boite(4, 4, W - 8, 208, '#10161D', T.blur ? '#ffffff55' : 'none', T.ep, 12), X = L ? [70, 260, 430, 560] : [44, 142, 236, 306], A = [[1, 1, 1]], i, j, y; for (i = 0; i < 2; i++) { A.push(A[i].map(function (v, k) { return v * FI[f[i]][1][k]; })); }
      for (i = 0; i < 3; i++) { y = 66 + i * 42; for (j = 0; j < 3; j++) { if (A[j][i]) { b += '<rect x="' + X[j] + '" y="' + (y - 13) + '" width="' + (X[j + 1] - X[j] + (j < 2 && !A[j + 1][i] ? 0 : .5)) + '" height="26" fill="' + RVB[i] + '"/>'; } } }
      b += chem('M' + (X[0] + 2) + ' 40V176L' + (X[0] - 34) + ' 138V78Z', '#E8EDF3', '#94A3B8', 1.5) + '<path d="M' + (X[0] + 2) + ' 42V174" stroke="#fff" stroke-width="5"/>';
      for (i = 0; i < 2; i++) { if (f[i]) { b += '<path d="M' + (X[i + 1] - 9) + ' 40L' + (X[i + 1] + 9) + ' 28V176L' + (X[i + 1] - 9) + ' 188Z" fill="' + cou(FI[f[i]][1]) + '" fill-opacity=".72" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>'; } }
      b += boite(X[3], 40, L ? 110 : 82, 136, cou(A[2]), '#E8EDF3', 1.6, 10);
      svg.innerHTML = b;
      var no = function (q) { return NRVB.filter(function (_, k) { return !q[k]; }); }, s = '', dit = function (k) { return f[k] ? 'Le filtre ' + FI[f[k]][0] + ' absorbe ' + no(FI[f[k]][1]).map(function (z) { return 'le ' + z; }).join(' et ') + '. ' : ''; };
      s = (dit(0) + dit(1) || 'Aucun filtre. ') + 'Il sort&nbsp;: <b>' + nom8(A[2]) + '</b>.' + (nom8(A[2]) === 'noir' ? ' Plus rien ne passe.' : '');
      if (s !== der) { der = s; msg.innerHTML = s; }
      if (f[0] + f[1] === 10 && f[0] !== f[1] && f[0] && f[1] && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-a')) { f[0] = +b.getAttribute('data-a'); actif(el, 'a', f[0]); } else { f[1] = +b.getAttribute('data-b'); actif(el, 'b', f[1]); } dessin(); });
    actif(el, 'a', 6); actif(el, 'b', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return f + ''; } };
  };

  /* ---------- l'image qui reste ---------- */
  Co.fatigue = function (el, T) {
    var n = 0, ph = 0, t = 0, DU = 20, L, W, H, der = '', cle = '';
    montage(el, T, choixDe(T, 'n', ['drapeau', 'paysage']), 'Une image en négatif, à fixer vingt secondes, puis une page blanche ou une image grise', bouton(T.go, 'data-g="1"', 'Commencer'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), go = $(el, '[data-g]');
    function scene(F) {
      var b = '', r = function (x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + F(c) + '"/>'; };
      if (!n) { return r(0, 0, 100.5, 200, [.1, .2, .75]) + r(100, 0, 100.5, 200, [1, 1, 1]) + r(200, 0, 100, 200, [.9, .12, .16]); }
      b += r(0, 0, 300, 200, [.45, .75, 1]) + '<circle cx="246" cy="40" r="22" fill="' + F([1, .85, .2]) + '"/>' + '<path d="M0 130Q80 84 170 126T300 112V200H0Z" fill="' + F([.4, .75, .3]) + '"/>';
      b += r(62, 92, 72, 58, [1, .93, .78]) + '<path d="M52 94L98 58L144 94Z" fill="' + F([.88, .25, .2]) + '"/>' + r(88, 116, 20, 34, [.55, .33, .2]);
      b += '<rect x="196" y="112" width="12" height="46" fill="' + F([.5, .33, .2]) + '"/><circle cx="202" cy="96" r="28" fill="' + F([.15, .52, .2]) + '"/>'; return b;
    }
    function dessin(force) {
      var l2 = estLarge(el), c2 = [l2, n, ph, ph === 1 ? Math.ceil(t) : 0].join(); if (!force && c2 === cle) { return; } cle = c2; L = l2; W = L ? 700 : 400; H = L ? 330 : 290; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var k = L ? 1.5 : 1.22, x = W / 2 - 150 * k, y = H / 2 - 100 * k, b = '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="12" fill="' + (ph === 2 ? '#fff' : '#8a9097') + '"/>', neg = function (c) { return rvb(c.map(function (v) { return 1 - v * .96; })); }, gri = function (c) { var v = .3 * c[0] + .59 * c[1] + .11 * c[2]; v = .35 + .6 * v; return rvb([v, v, v]); };
      if (ph < 2) { b += '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + scene(neg) + '</g>'; } else if (n) { b += '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + scene(gri) + '</g>'; }
      b += rond(W / 2, H / 2, 6, '#17242b', '#fff', 2.4); if (ph === 1) { b += '<text x="' + (W - 16) + '" y="32" text-anchor="end" font-size="24" font-weight="700" fill="#17242b" font-family="' + T.police + '">' + Math.ceil(t) + '</text>'; }
      svg.innerHTML = b;
      var s = ph === 1 ? 'Ne quittez pas le point des yeux.' : ph === 2 ? 'Gardez les yeux sur le point&nbsp;: ' + (n ? '<b>l\u2019image affichée est grise</b>.' : '<b>la page est blanche</b>.') : ph === 3 ? 'Les couleurs vues étaient les <b>complémentaires</b> de celles que vous fixiez.' : 'Lancez, puis fixez le point noir sans bouger les yeux, pendant 20&nbsp;secondes.';
      if (s !== der) { der = s; msg.innerHTML = s; } go.textContent = ph === 1 || ph === 2 ? 'Arrêter' : ph === 3 ? 'Recommencer' : 'Commencer';
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-n')) { n = +b.getAttribute('data-n'); actif(el, 'n', n); ph = 0; } else if (ph === 1 || ph === 2) { ph = 0; } else { ph = 1; t = DU; } dessin(true); });
    actif(el, 'n', 0); dessin(true); return { pas: function (dt) { if (ph === 1 || ph === 2) { t -= dt; if (t <= 0) { if (ph === 1) { ph = 2; t = 9; } else { ph = 3; } } } dessin(); return ph === 1 || ph === 2; }, etat: function () { return ph + ' ' + t; }, saute: function () { t = .05; } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', cp: '#ff6a5c', cm: '#5fb4ff', ch: '#dcc0ff', fch: '#8a5fd0', u: '#9be86a', mas: '#ffd84d', tmas: '#17242b', gaz: '#8fd0ff', gz2: '#ff9a8c', eau: '#4aa6f0', huile: '#e9c95a', miel: '#e08a2c', merc: '#b8c4cc', air: '#ffffff14', joi: '#17242b', mer: '#5fb4ff', ter2: '#8fd36a', cC: '#2f3d45', cH: '#fff8e8', cO: '#ff6a5c', cT: '#17242b', fl1: '#ffd84d', fl2: '#ff8a3c', fl3: '#5fb4ff', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['imite', 'spots', 'ombres', 'objet', 'filtres', 'fatigue'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'co-' + nom); T.zt = 1.1; inst.s.a = Co[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
