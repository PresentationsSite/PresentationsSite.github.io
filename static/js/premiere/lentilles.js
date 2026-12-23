/*
 * Présentation « Image » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "lentilles" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   pli         un point lumineux, ses rayons et le pli constant de la lentille
 *   image       construction de l'image, réelle ou virtuelle
 *   nettete     mise au point d'un appareil photo ou d'un œil
 *   banc        objet et écran fixes, lentille mobile
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/lentilles.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Images et lentilles : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Li = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  /* couleurs : objet bleu (T.a), image orange (T.b), lentille et distance focale vertes (vert), lumière ambre */
  function vert(T) { return T.blur ? '#9be86a' : '#3F8F2F'; }
  function lum(T) { return T.blur ? '#ffd84d' : '#D98A00'; }
  function rayon(T, i) { return (T.blur ? ['#ff9a8c', '#73fdea', '#dcc0ff'] : ['#D63B3B', '#0E8F86', '#7C5AC2'])[i]; }
  function it(T, x, y, s, z, c, a) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z * (T.zt || 1)) + '" fill="' + c + '" text-anchor="' + (a || 'middle') + '" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + s + '</text>'; }
  function tiret(T) { return ' stroke-dasharray="6 6"'; }
  function deuxf(x1, x2, y, c, w) { var m = (x1 + x2) / 2; return fleche(m, y, x1, y, c, w) + fleche(m, y, x2, y, c, w); }
  function ligne(P) { return 'M' + P.map(function (p) { return f1(p[0]) + ' ' + f1(p[1]); }).join('L'); }
  function clic(el, T, f) { el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } f(b); if (T.reveil) { T.reveil(); } }); }
  function montage(el, T, haut, alt, bas) { el.innerHTML = haut + '<svg class="le-svg li-large" role="img" aria-label="' + alt + '"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bas + '</div>'; }
  function curseur(nom, cle, a, b, v, p, dit) { return '<label class="le-cur"><span>' + nom + '</span><input type="range" min="' + a + '" max="' + b + '" value="' + v + '" step="' + p + '" data-c="' + cle + '" data-prevent-swipe aria-label="' + dit + '"></label>'; }
  function regle(el, T, f) { $$(el, 'input').forEach(function (x) { x.addEventListener('input', function (e) { f(e.target.getAttribute('data-c'), +e.target.value); if (T.reveil) { T.reveil(); } }); }); }
  function ov(s) { return '<span class="li-ov">' + s + '</span>'; }
  function sg(x, d) { return (x > 0 ? '+' : '') + dec(x, d); }
  function lent(T, x, y, h) { var c = vert(T), w = T.epd; return trait(x, y - h + 3, x, y + h - 3, c, w) + chem('M' + f1(x - 8) + ' ' + f1(y - h + 10) + 'L' + f1(x) + ' ' + f1(y - h) + 'L' + f1(x + 8) + ' ' + f1(y - h + 10) + 'M' + f1(x - 8) + ' ' + f1(y + h - 10) + 'L' + f1(x) + ' ' + f1(y + h) + 'L' + f1(x + 8) + ' ' + f1(y + h - 10), 'none', c, w); }
  function coupe(T, id, L, x, y, w, h, b) { var n = 'li' + id + (L ? 'l' : 'e') + (T.blur ? 'p' : 'q'); return '<clipPath id="' + n + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + n + ')">' + b + '</g>'; }
  function courte(x, y0, y, c, w) { return Math.abs(y - y0) > 4 + w * 2.6 ? fleche(x, y0, x, y, c, w) : trait(x, y0, x, y, c, w) + rond(x, y, w * .9, c); }
  function oeil(T, x, y, k) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')">' + chem('M-26 0Q-4 -22 24 -20M-26 0Q-4 22 24 20', 'none', T.txt, T.eps) + rond(-8, 0, 9, T.a, T.txt, T.ep) + rond(-11, 0, 4, T.txt) + '</g>'; }

  /* ---------- la lentille plie toujours autant ---------- */
  Li.pli = function (el, T) {
    var d = 40, m = 0, L, W, H, der = '', vu = 0, F = 10;
    montage(el, T, choixDe(T, 'm', ['un rayon', 'plusieurs rayons']), 'Un rayon issu d\u2019un point de l\u2019axe est plié par la lentille ; en dessous, sa pente avant et après', curseur('position du point A', 'd', -60, -5, -40, 1, 'position du point lumineux, en centimètres'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 330 : 336; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var k = L ? 5.4 : 3, xl = W / 2, y0 = 104, h = 62, b = '', g = '', inf = d === F, D = inf ? 1e6 : 1 / (1 / F - 1 / d), xa = xl - d * k, xi = xl + D * k, c = lum(T), hs = m ? [1, .5, 0, -.5, -1] : [1];
      hs.forEach(function (q) {
        var yh = y0 - q * h, xe = W + 4, ye = y0 - q * h * (1 - (xe - xl) / (D * k));
        if (D < 0) { g += trait(xl, yh, Math.max(-9, xi), Math.max(-9, xi) === xi ? y0 : y0 - q * h * (1 - (-9 - xl) / (D * k)), c, T.ep, tiret(T) + ' opacity=".75"'); }
        g += trait(xa, y0, xl, yh, c, T.epd) + trait(xl, yh, xe, ye, c, T.epd);
        if (q) { g += fleche(xa + (xl - xa) * .3, y0 + (yh - y0) * .3, xa + (xl - xa) * .62, y0 + (yh - y0) * .62, c, T.epd) + fleche(xl + 30, yh + (ye - yh) * 30 / (xe - xl), xl + 62, yh + (ye - yh) * 62 / (xe - xl), c, T.epd); }
      });
      b += fleche(6, y0, W - 6, y0, T.trait, T.ep) + coupe(T, 'pl', L, 0, 0, W, 2 * y0 - 4, g) + lent(T, xl, y0, 88);
      if (!m) { b += trait(xl + 12, y0 - 4, xl + 12, y0 - h + 2, T.txt, T.ep) + it(T, xl + 24, y0 - h / 2 + (D > 0 && D < 14 ? 14 : 8), 'h', 18, T.txt); }
      [[xa, d, 'A', T.a, 1], [xi, Math.abs(D), 'A\u2032', T.b, !inf && xi > 8 && xi < W - 8]].forEach(function (p, i) { if (!p[4]) { return; } var bas = i && D < 0 ? (m ? 64 : 40) : 0; b += rond(p[0], y0, 6.5, p[3], T.blur ? T.surno : '#fff', T.eps) + txt(T, p[0], y0 + 25, p[2], 16, p[3]); if (m && !bas) { bas = 40; } if (p[1] * k > 30) { b += deuxf(p[0] + 1, xl, y0 + 46 + bas, p[3], T.eps) + txt(T, (p[0] + xl) / 2, y0 + 66 + bas, dec(p[1], i && D < 100 ? 1 : 0) + ' cm', 14, p[3]); } });
      /* l'échelle des pentes : la flèche verte a toujours la même longueur */
      var u = L ? 88 : 50, x0 = L ? 262 : 138, yy = L ? 288 : 290, p = 20 / d, i, X = function (v) { return x0 + v * u; };
      b += trait(X(-2.1), yy, X(4.1), yy, T.trait, T.ep) + txt(T, X(-1.1), yy + 36, 'descend', 14, T.gris) + txt(T, X(2.2), yy + 36, 'monte (mm par cm)', 14, T.gris);
      for (i = -2; i <= 4; i++) { b += trait(X(i), yy - 4, X(i), yy + 4, T.trait, T.ep) + txt(T, X(i), yy + 20, dec(i, 0), 13, T.gris); }
      b += trait(X(p), yy, X(p), yy - 18, T.a, T.ep) + trait(X(p - 2), yy, X(p - 2), yy - 18, T.b, T.ep) + fleche(X(p), yy - 18, X(p - 2) + 2, yy - 18, vert(T), T.epd * 1.2) + rond(X(p), yy, 5.5, T.a) + rond(X(p - 2), yy, 5.5, T.b) + txt(T, X(p - 1), yy - 27, 'pli', 15, vert(T));
      svg.innerHTML = b;
      var t = function (v) { return (Math.abs(v) < .005 ? 'reste horizontal' : (v > 0 ? 'monte de ' : 'descend de ') + dec(Math.abs(v), 2) + '&nbsp;mm par cm'); };
      var s = 'Avant, le rayon ' + t(p) + '. Après, il ' + t(p - 2) + '. ' + (inf ? 'A est au foyer F.' : D < 0 ? 'Le pli ne suffit plus à le ramener vers l\u2019axe.' : m ? 'Tous les rayons se croisent en <b>A\u2032</b>.' : 'Le pli vaut toujours <b>2&nbsp;mm par cm</b>.');
      if (s !== der) { der = s; msg.innerHTML = s; }
    }
    clic(el, T, function (b) { m = +b.getAttribute('data-m'); actif(el, 'm', m); dessin(); });
    regle(el, T, function (c, v) { d = -v; if (d <= 20 && !vu) { vu = 1; if (T.suite) { T.suite(); } } dessin(); });
    actif(el, 'm', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return d + ''; } };
  };

  /* ---------- position, taille et nature de l'image ---------- */
  Li.image = function (el, T) {
    var d = 35, F = 10, m = 0, L, W, H, der = '', vu = 0, AB = 4;
    montage(el, T, choixDe(T, 'm', ['trois rayons', 'tout un faisceau']), 'Un objet AB, une lentille convergente, ses foyers, et l\u2019image A\u2032B\u2032 construite avec les rayons issus de B', curseur('objet', 'd', -45, -3, -35, .5, 'position de l\u2019objet, en centimètres') + curseur('distance focale', 'f', 6, 14, 10, .5, 'distance focale, en centimètres'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 330 : 300; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var k = L ? 7 : 4, xl = L ? 340 : 200, y0 = H / 2, b = '', g = '', inf = Math.abs(d - F) < .01, D = inf ? 1e7 : 1 / (1 / F - 1 / d), G = -D / d, xo = xl - d * k, yo = y0 - AB * k * (L ? 1 : 1.3), a = y0 - yo, xi = xl + D * k, yi = y0 - G * a, vir = D < 0, i, y, R = H / 2 - 10, xe = W + 6;
      function sort(yh, c, w) { var p = inf ? a / (d * k) : (yi - yh) / (xi - xl); return trait(xl, yh, xe, yh + p * (xe - xl), c, w); }
      if (m) { [-1, -.6, -.2, .2, .6, 1].forEach(function (q) { y = y0 + q * R * .8; g += trait(xo, yo, xl, y, lum(T), T.eps) + sort(y, lum(T), T.eps) + (vir ? trait(xl, y, xi, yi, lum(T), T.ep, tiret(T) + ' opacity=".7"') : ''); }); }
      else {
        [y0, yo, inf ? 1e6 : yi].forEach(function (yh, j) { var c = rayon(T, j); if (j === 2 && Math.abs(yh - y0) > 1500) { return; }
          g += trait(xo, yo, xl, yh, c, T.epd) + sort(yh, c, T.epd) + (vir ? trait(xl, yh, xi, yi, c, T.ep, tiret(T) + ' opacity=".8"') : '') + (j === 2 && vir ? trait(xo, yo, xl - F * k, y0, c, T.ep, tiret(T)) : '');
          if (xl - xo > 60) { g += fleche(xo + (xl - xo) * .3, yo + (yh - yo) * .3, xo + (xl - xo) * .55, yo + (yh - yo) * .55, c, T.epd); } });
      }
      b += fleche(6, y0, W - 6, y0, T.trait, T.ep) + trait(xl, 6, xl, H - 6, vert(T), T.ep, tiret(T) + ' opacity=".6"') + lent(T, xl, y0, R * .84);
      [[-2 * F, '2F'], [-F, 'F'], [F, 'F\u2032'], [2 * F, '2F\u2032']].forEach(function (p, j) { var x = xl + p[0] * k, f = j === 1 || j === 2; b += trait(x, y0 - 5, x, y0 + 5, f ? T.txt : T.gris, T.eps) + txt(T, x, y0 + (j > 1 && !vir ? -11 : 21), p[1], f ? 15 : 12, f ? T.txt : T.gris); });
      b += coupe(T, 'im', L, 0, 2, W, H - 4, g + (vir ? '' : inf || xi > W ? '' : courte(xi, y0, yi, T.b, T.epd * 1.4)) + (vir ? '<g opacity=".85">' + trait(xi, y0, xi, yi, T.b, T.epd * 1.3, tiret(T)) + chem('M' + f1(xi - 7) + ' ' + f1(yi + 12) + 'L' + f1(xi) + ' ' + f1(yi) + 'L' + f1(xi + 7) + ' ' + f1(yi + 12), 'none', T.b, T.epd * 1.2) + '</g>' : '') + fleche(xo, y0, xo, yo, T.a, T.epd * 1.4));
      b += txt(T, xo, y0 + (Math.abs(xo - xl + F * k) < 16 || Math.abs(xo - xl + 2 * F * k) < 16 ? 38 : 21), 'A', 15, T.a) + txt(T, xo - 9, yo - 6, 'B', 15, T.a);
      if (!inf && xi > 14 && xi < W - 14) { b += txt(T, xi, y0 + (vir ? 21 : -11 - (Math.abs(xi - xl - 2 * F * k) < 18 || Math.abs(xi - xl - F * k) < 18 ? 17 : 0)), 'A\u2032', 15, T.b); if (yi > 20 && yi < H - 18) { b += txt(T, xi + (vir ? -12 : -3), yi + (vir ? 0 : 21), 'B\u2032', 15, T.b); } }
      if (vir) { b += oeil(T, W - (L ? 44 : 30), y0 - 34, L ? 1.1 : .9); }
      svg.innerHTML = b;
      var s = '<span class="nb">' + ov('OA') + ' = ' + dec(-d, 1) + '&nbsp;cm</span> &ensp; <span class="nb">' + ov('OA\u2032') + ' = ' + (inf ? 'infini' : sg(D, 1) + '&nbsp;cm') + '</span>' + (inf ? '' : ' &ensp; <span class="nb"><i>\u03b3</i> = ' + sg(G, 2) + '</span>') + '<br>' + (inf ? 'Objet au foyer F&nbsp;: les rayons ressortent <b>parallèles</b>. L\u2019image est à l\u2019infini.' : 'Image <b>' + (vir ? 'virtuelle' : 'réelle') + '</b>, <b>' + (vir ? 'droite' : 'renversée') + '</b>, <b>' + (Math.abs(Math.abs(G) - 1) < .01 ? 'de même taille' : Math.abs(G) > 1 ? 'agrandie' : 'réduite') + '</b>.' + (vir ? ' L\u2019œil la voit à travers la lentille.' : ''));
      if (s !== der) { der = s; msg.innerHTML = s; }
    }
    clic(el, T, function (b) { m = +b.getAttribute('data-m'); actif(el, 'm', m); dessin(); });
    regle(el, T, function (c, v) { if (c === 'd') { d = -v; if (d < 1.7 * F && !vu) { vu = 1; if (T.suite) { T.suite(); } } } else { F = v; } dessin(); });
    actif(el, 'm', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return d + ' ' + F; } };
  };

  /* ---------- mettre au point : déplacer la lentille ou changer sa distance focale ---------- */
  Li.nettete = function (el, T) {
    var m = 0, o = 0, S = [50, 17], L, W, H, der = '', vu = 0, OB = [1e9, 1000, 300];
    montage(el, T, choixDe(T, 'm', ['appareil photo', 'œil']) + choixDe(T, 'o', ['fleur très loin', 'à 1 m', 'à 30 cm']), 'La lumière d\u2019un point de la fleur traverse la lentille et atteint le capteur ; à droite, la photographie obtenue', '<span class="li-reg"></span>');
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), reg = $(el, '.li-reg');
    function pose() { reg.innerHTML = m ? curseur('distance focale', 's', 15.9, 17.2, S[1], .02, 'distance focale de l\u2019œil, en millimètres') : curseur('distance objectif-capteur', 's', 48, 62, S[0], .2, 'distance entre l\u2019objectif et le capteur, en millimètres'); $(reg, 'input').addEventListener('input', function (e) { S[m] = +e.target.value; dessin(); if (T.reveil) { T.reveil(); } }); }
    function fleur(x, y, k) { var b = '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')">' + trait(0, 6, 0, 40, T.blur ? '#6fbf4a' : '#4C8A1F', 4) + chem('M0 30Q14 14 20 22Q14 34 0 34Z', T.blur ? '#6fbf4a' : '#8CC46B', 'none', 0), i; for (i = 0; i < 6; i++) { b += rond(11 * Math.cos(i * Math.PI / 3), -6 + 11 * Math.sin(i * Math.PI / 3), 8, T.blur ? '#ff95ca' : '#F0A3C8', T.blur ? '#17242b' : '#B45A8A', 1); } return b + rond(0, -6, 7, '#ffd84d', T.blur ? '#17242b' : '#B98A1C', 1) + '</g>'; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 250 : 380; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', y0 = L ? 128 : 112, xc = L ? 492 : 378, k = m ? (L ? 12 : 9.4) : (L ? 4 : 3.1), F = m ? S[1] : 50, dc = m ? 17 : S[0], D = 1 / (1 / F - 1 / OB[o]), xl = xc - dc * k, R = 58, c = lum(T), xo = o === 0 ? -900 : o === 1 ? (L ? 40 : 14) : (L ? 130 : 60), ecart = (dc - D) / D, r = R * ecart, g = '', q, net = Math.abs(ecart) < (m ? .0035 : .0055);
      [-1, -.5, 0, .5, 1].forEach(function (j) { q = y0 - j * R; g += (o ? trait(xo, y0, xl, q, c, T.eps) : trait(8, q, xl, q, c, T.eps)) + trait(xl, q, xc, y0 + j * r, c, T.eps); });
      b += trait(6, y0, xc + 10, y0, T.trait, T.ep) + g;
      if (o) { b += fleur(xo, y0, L ? .9 : .7) + (o === 1 ? txt(T, xo + 34, y0 + 58, '// 1 m //', 13, T.gris) : ''); } else { b += txt(T, L ? 70 : 52, y0 + 84, 'vers la fleur', 14, T.gris); }
      if (m) { b += '<circle cx="' + f1(xc - 8.5 * k) + '" cy="' + y0 + '" r="' + f1(8.5 * k) + '" fill="none" stroke="' + T.gris + '" stroke-width="' + T.eps + '"/>' + chem('M' + xc + ' ' + (y0 - 34) + 'Q' + (xc + 9) + ' ' + y0 + ' ' + xc + ' ' + (y0 + 34), 'none', T.imp, T.epd * 1.6) + txt(T, xc + 4, y0 + (L ? 122 : 98), 'rétine', 14, T.imp, L ? 'middle' : 'end'); }
      else { b += chem('M' + (xl - 0) + ' ' + (y0 - 76) + 'H' + (xc + 12) + 'V' + (y0 + 76) + 'H' + xl, 'none', T.gris, T.eps) + trait(xc, y0 - 44, xc, y0 + 44, T.imp, T.epd * 1.8) + txt(T, xc + 8, y0 + 96, 'capteur', 14, T.imp, 'end'); }
      if (m) { var e = 8 + (17.2 - F) * 9; b += chem('M' + f1(xl) + ' ' + (y0 - 62) + 'Q' + f1(xl + e * 1.6) + ' ' + y0 + ' ' + f1(xl) + ' ' + (y0 + 62) + 'Q' + f1(xl - e * 1.6) + ' ' + y0 + ' ' + f1(xl) + ' ' + (y0 - 62) + 'Z', T.blur ? '#9be86a66' : '#D8F0D2AA', vert(T), T.epd); } else { b += lent(T, xl, y0, 70); }
      if (Math.abs(r) > 1.2) { b += trait(xc, y0 - Math.abs(r), xc, y0 + Math.abs(r), c, T.epd * 3); } else { b += rond(xc, y0, 4.5, c); }
      /* ce qui est enregistré, remis à l'endroit */
      var px = L ? 540 : 118, py = L ? 52 : 226, pw = L ? 146 : 164, ph = 138, sd = Math.min(16, Math.abs(ecart) * (m ? 210 : 105)), id = 'liflou' + (T.blur ? 'p' : 'q') + (L ? 'l' : 'e'), z = o === 0 ? 1.1 : o === 1 ? 1.35 : 2.1;
      if (net) { sd = 0; }
      b += '<defs><filter id="' + id + '" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="' + sd.toFixed(1) + '"/></filter></defs>' + boite(px, py, pw, ph, T.blur ? '#bfe3f7' : '#E3F1FB', net ? T.ok : T.gris, net ? T.epd * 1.6 : T.eps, 8) + coupe(T, 'nt', L, px + 3, py + 3, pw - 6, ph - 6, '<g' + (sd ? ' filter="url(#' + id + ')"' : '') + '>' + chem('M' + (px - 40) + ' ' + (py + ph * .72) + 'h' + (pw + 80) + 'v90h-' + (pw + 80) + 'Z', T.blur ? '#9ccf86' : '#CFE6BF', 'none', 0) + fleur(px + pw / 2, py + ph / 2 - 10, z) + '</g>') + txt(T, px + pw / 2, py - 9, m ? 'image perçue' : 'photographie', 14, T.gris);
      svg.innerHTML = b;
      var s = (m ? '<span class="nb"><i>f</i>\u2032 = ' + dec(S[1], 1) + '&nbsp;mm</span>' : 'Capteur à <span class="nb">' + dec(S[0], 1) + '&nbsp;mm</span> de l\u2019objectif') + '&nbsp;: ' + (net ? '<b>image nette</b>. L\u2019image se forme sur ' + (m ? 'la rétine' : 'le capteur') + '.' : 'image floue. L\u2019image se forme <b>' + (ecart < 0 ? 'derrière' : 'devant') + '</b> ' + (m ? 'la rétine' : 'le capteur') + '&nbsp;: chaque point devient une tache.');
      if (s !== der) { der = s; msg.innerHTML = s; }
      if (net && o && !m && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-m')) { m = +b.getAttribute('data-m'); actif(el, 'm', m); pose(); } else { o = +b.getAttribute('data-o'); actif(el, 'o', o); } dessin(); });
    actif(el, 'm', 0); actif(el, 'o', 0); pose(); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return m + ' ' + o + ' ' + S; } };
  };

  /* ---------- le banc d'optique : objet et écran fixes, lentille mobile ---------- */
  Li.banc = function (el, T) {
    var DD = [50, 40, 35], n = 0, x = 8, F = 10, L, W, H, der = '', vu = 0, tr = {};
    montage(el, T, choixDe(T, 'n', ['<i>D</i> = 50 cm', '<i>D</i> = 40 cm', '<i>D</i> = 35 cm']), 'Un banc d\u2019optique : une lettre lumineuse, une lentille mobile et un écran ; en dessous, ce que montre l\u2019écran', curseur('position de la lentille', 'x', 6, 44, 8, .1, 'position de la lentille, en centimètres'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function lettre(cx, cy, k, c) { return '<g transform="translate(' + f1(cx) + ' ' + f1(cy) + ') scale(' + k.toFixed(3) + ')"><path d="M-10 -16H11V-9H-2V-3H8V4H-2V16H-10Z" fill="' + c + '"/></g>'; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 322 : 330; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var D = DD[n], x0 = L ? 44 : 26, k = (W - 2 * x0) / 50, y0 = 74, b = '', c = lum(T), X = function (v) { return x0 + v * k; }, xx = Math.min(x, D - 5), OI = xx === F ? 1e6 : 1 / (1 / F - 1 / xx), s = D - xx, R = 40, e = 1 - s / OI, G = s / xx, net = Math.abs(e) < .025, i, yb = 132;
      b += boite(X(0) - 14, yb, 50 * k + 28, 12, T.blur ? '#ffffff2b' : '#E8EDF3', T.gris, T.ep, 3); for (i = 0; i <= 50; i += 5) { b += trait(X(i), yb, X(i), yb + (i % 10 ? 5 : 9), T.txt, T.ep) + (i % 10 ? '' : txt(T, X(i), yb + 28, i, 13, T.gris)); }
      i = '';
      [-1, -.5, 0, .5, 1].forEach(function (q) { i += trait(X(0), y0, X(xx), y0 - q * R, c, T.eps) + trait(X(xx), y0 - q * R, X(D), y0 - q * R * e, c, T.eps); });
      b += coupe(T, 'bn', L, 0, 0, W, yb - 1, i);
      b += trait(X(0), y0 + 26, X(0), yb, T.gris, T.eps) + boite(X(0) - 5, y0 - 28, 10, 56, T.blur ? '#17242b' : T.txt, T.blur ? T.txt : 'none', T.blur ? 1.6 : 0, 2) + rond(X(0), y0, 5, c) + trait(X(xx), y0 + R, X(xx), yb, T.gris, T.eps) + lent(T, X(xx), y0, R + 14) + trait(X(D), y0 + 40, X(D), yb, T.gris, T.eps) + boite(X(D) - 3, y0 - 44, 6, 88, T.papier, T.txt, T.eps, 1) + txt(T, X(0) - 14, 18, 'objet', 14, T.gris, 'start') + txt(T, X(D) + 8, 18, 'écran', 14, T.gris, 'end');
      ((tr[n]) || []).forEach(function (v) { b += '<path d="M' + f1(X(v)) + ' ' + (yb + 14) + 'l6 11h-12Z" fill="' + vert(T) + '"/>'; });
      var pw = L ? 200 : 180, ph = 138, px = L ? 390 : 206, py = L ? 172 : 180, ox = L ? 190 : 100, oy = py + ph / 2, sd = net ? 0 : Math.min(18, Math.abs(e) * R * .42), id = 'libf' + (T.blur ? 'p' : 'q') + (L ? 'l' : 'e');
      b += txt(T, ox, py + 14, 'l\u2019objet', 14, T.gris) + boite(ox - 34, oy - 32, 68, 72, T.blur ? '#26343b' : T.txt, 'none', 0, 5) + lettre(ox, oy + 4, 1.15, T.blur ? '#ffd84d' : '#FFD84D');
      b += '<defs><filter id="' + id + '" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="' + sd.toFixed(1) + '"/></filter></defs>' + boite(px, py, pw, ph, T.blur ? '#26343b' : '#33404F', net ? T.ok : T.gris, net ? T.epd * 1.6 : T.eps, 6) + coupe(T, 'bc', L, px + 3, py + 3, pw - 6, ph - 6, '<g' + (sd ? ' filter="url(#' + id + ')"' : '') + ' opacity="' + (sd ? Math.max(.35, 1 - sd / 26).toFixed(2) : 1) + '">' + '<g transform="rotate(180 ' + (px + pw / 2) + ' ' + oy + ')">' + lettre(px + pw / 2, oy, 1.15 * Math.min(G, 6), '#FFD84D') + '</g></g>') + txt(T, L ? px - 10 : px + 6, L ? py + 20 : py - 7, 'sur l\u2019écran', 14, T.gris, L ? 'end' : 'start');
      svg.innerHTML = b;
      if (net && n < 2) { var t = tr[n] = tr[n] || [], v = n ? 20 : xx < 25 ? 13.8 : 36.2; if (t.indexOf(v) < 0) { t.push(v); } if (n === 0 && t.length === 2 && !vu) { vu = 1; if (T.suite) { T.suite(); } } }
      var deux = tr[0] && tr[0].length === 2, g = n === 2 ? 'Aucune position ne donne d\u2019image nette&nbsp;: 35&nbsp;cm, c\u2019est moins que 4&nbsp;<i>f</i>\u2032.' : net && n === 1 ? '<b>Image nette</b>, de la même taille que l\u2019objet, quand la lentille est au milieu. C\u2019est la seule position.' : net ? '<b>Image nette</b>, ' + (xx < 25 ? 'agrandie' : 'réduite') + (deux ? '. Deux positions, distantes de <i>d</i> = 22,4&nbsp;cm.' : '. Et s\u2019il y en avait une autre&nbsp;?') : 'Lentille à ' + dec(xx, 1) + '&nbsp;cm de l\u2019objet&nbsp;: image floue.';
      if (g !== der) { der = g; msg.innerHTML = g; }
    }
    clic(el, T, function (b) { n = +b.getAttribute('data-n'); actif(el, 'n', n); dessin(); });
    regle(el, T, function (c, v) { x = v; dessin(); });
    actif(el, 'n', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return x + ' ' + n; } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', cp: '#ff6a5c', cm: '#5fb4ff', ch: '#dcc0ff', fch: '#8a5fd0', u: '#9be86a', mas: '#ffd84d', tmas: '#17242b', gaz: '#8fd0ff', gz2: '#ff9a8c', eau: '#4aa6f0', huile: '#e9c95a', miel: '#e08a2c', merc: '#b8c4cc', air: '#ffffff14', joi: '#17242b', mer: '#5fb4ff', ter2: '#8fd36a', cC: '#2f3d45', cH: '#fff8e8', cO: '#ff6a5c', cT: '#17242b', fl1: '#ffd84d', fl2: '#ff8a3c', fl3: '#5fb4ff', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['pli', 'image', 'nettete', 'banc'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'li-' + nom); T.zt = 1.1; inst.s.a = Li[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
