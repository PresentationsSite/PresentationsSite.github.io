/*
 * Présentation « Photons » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "photon" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   echelle     le spectre électromagnétique, de la radio aux rayons gamma
 *   plaque      des photons arrachent, ou non, des électrons à une plaque de zinc
 *   niveaux     absorption et émission par l'atome d'hydrogène
 *   mercure     retrouver la transition qui produit une raie
 *   grains      une ou deux fentes, photon par photon
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/photon.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Photon : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Ph = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  function montage(el, T, haut, alt, bas) { el.innerHTML = haut + '<svg class="le-svg ph-large" role="img" aria-label="' + alt + '"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bas + '</div>'; }
  function curseur(nom, cle, a, b, v, p, dit) { return '<label class="le-cur"><span>' + nom + '</span><input type="range" min="' + a + '" max="' + b + '" value="' + v + '" step="' + p + '" data-c="' + cle + '" data-prevent-swipe aria-label="' + dit + '"></label>'; }
  function regle(el, T, f) { $$(el, 'input').forEach(function (x) { x.addEventListener('input', function (e) { f(e.target.getAttribute('data-c'), +e.target.value); if (T.reveil) { T.reveil(); } }); }); }
  function coupe(T, id, L, x, y, w, h, b, r) { var n = 'ph' + id + (L ? 'l' : 'e') + (T.blur ? 'p' : 'q'); return '<clipPath id="' + n + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '"/></clipPath><g clip-path="url(#' + n + ')">' + b + '</g>'; }
  function oeil(T, x, y, k) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')">' + chem('M-26 0Q-4 -22 24 -20M-26 0Q-4 22 24 20', 'none', T.txt, T.eps) + rond(-8, 0, 9, T.a, T.txt, T.ep) + rond(-11, 0, 4, T.txt) + '</g>'; }

  /* ---------- couleurs ---------- */
  function rvb(a) { return 'rgb(' + a.map(function (v) { return Math.round(255 * Math.max(0, Math.min(1, v))); }).join(',') + ')'; }
  function bosse(l, m, a, b) { var t = (l - m) / (l < m ? a : b); return Math.exp(-t * t / 2); }
  /* fonctions colorimétriques CIE 1931 (approximation de Wyman, Sloan et Shirley, 2013) */
  function xyz(l) { return [1.056 * bosse(l, 599.8, 37.9, 31) + .362 * bosse(l, 442, 16, 26.7) - .065 * bosse(l, 501.1, 20.4, 26.2), .821 * bosse(l, 568.8, 46.9, 40.5) + .286 * bosse(l, 530.9, 16.3, 31.1), 1.217 * bosse(l, 437, 11.8, 36) + .681 * bosse(l, 459, 26, 13.8)]; }
  function ecran(c, k) { var v = [3.2406 * c[0] - 1.5372 * c[1] - .4986 * c[2], -.9689 * c[0] + 1.8758 * c[1] + .0415 * c[2], .0557 * c[0] - .204 * c[1] + 1.057 * c[2]].map(function (x) { return Math.max(0, x * (k || 1)); }), M = Math.max(1, v[0], v[1], v[2]); return rvb(v.map(function (x) { x /= M; return x < .0031 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - .055; })); }
  function mono(l) { var c = xyz(l), s = Math.max(.12, c[0] * .5 + c[1] * .6 + c[2] * .35), f = Math.min(1, Math.min((l - 385) / 45, (705 - l) / 55)); return ecran(c, Math.max(0, f) / s * .75); }
  function degrade(id, a, b) { var i, s = ''; for (i = 0; i <= 24; i++) { s += '<stop offset="' + (i / 24).toFixed(3) + '" stop-color="' + mono(a + (b - a) * i / 24) + '"/>'; } return '<defs><linearGradient id="' + id + '">' + s + '</linearGradient></defs>'; }
  function croix(x, y, r, c, w) { return trait(x - r, y - r, x + r, y + r, c, w) + trait(x - r, y + r, x + r, y - r, c, w); }

  function nb(x, n) { return x.toFixed(n).replace('.', ','); }
  function hc(l) { return 1239.84 / l; }   /* énergie en eV pour une longueur d'onde en nm */
  /* petit paquet d'onde : photon qui avance de (x1,y1) vers (x2,y2) */
  function paquet(x, y, a, L, n, c, w, k) { var i, d = '', N = 40, h = (k || 6); for (i = 0; i <= N; i++) { var u = i / N, e = Math.sin(Math.PI * u); d += (i ? 'L' : 'M') + f1(-L + L * u) + ' ' + f1(h * e * Math.sin(2 * Math.PI * n * u)); } return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + f1(a) + ')"><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="' + c + '"/></g>'; }

  /* ---------- des ondes radio aux rayons gamma ---------- */
  var DOM = [['radio', 5, 0], ['micro-ondes', 0, -3], ['infrarouge', -3, Math.log10(8e-7)], ['visible', Math.log10(8e-7), Math.log10(4e-7)], ['ultraviolet', Math.log10(4e-7), -8], ['rayons X', -8, -11], ['gamma', -11, -14]],
    TAI = [['un stade', 2], ['un être humain', .2], ['une main', -.9], ['un grain de sable', -3.1], ['un cheveu', -4.15], ['une bactérie', -5.9], ['un virus', -7], ['une molécule', -8.8], ['un atome', -9.9], ['un noyau', -14]],
    EXE = [['radio FM', 1e8], ['wifi', 2.4e9], ['télécommande', 3.19e14], ['laser rouge', 4.6154e14], ['bronzage', 9.4e14], ['radiographie', 7e18]];
  function unite(x, u, L) { for (var i = 0; i < L.length; i++) { if (x >= L[i][0] * .9995) { x = x / L[i][0]; return nb(x, x < 10 ? 1 : 0) + ' ' + L[i][1] + u; } } return x; }
  function longueur(l) { return unite(l, 'm', [[1e3, 'k'], [1, ''], [1e-2, 'c'], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f']]); }
  function frequence(f) { return unite(f, 'Hz', [[1e18, 'E'], [1e15, 'P'], [1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k']]); }
  Ph.echelle = function (el, T) {
    var p = 6.4, ph = 0, L, W, H, der = '', vu = 0;
    montage(el, T, '<div class="' + T.seg + '">' + EXE.map(function (x, i) { return bouton('', 'data-x="' + i + '"', x[0]); }).join('') + '</div>', 'Une règle graduée en longueurs d\u2019onde, des ondes radio aux rayons gamma, avec la taille de quelques objets', curseur('fréquence', 'p', 4, 22, 6.4, .02, 'fréquence de l\u2019onde, échelle logarithmique'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), CO = T.blur ? ['#7ccf4f', '#62baff', '#ff7a66', '', '#c9a6ff', '#ffd84d', '#73fdea'] : ['#D8F0D2', '#D3E9F9', '#FBD9D4', '', '#E5DBFA', '#FBEFC4', '#D0F0EC'];
    function dessin() {
      L = estLarge(el); W = L ? 760 : 400; H = L ? 250 : 262; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var nu = Math.pow(10, p), la = 3e8 / nu, q = Math.log10(la), x0 = 16, x1 = W - 16, X = function (l) { return x0 + (5 - l) / 19 * (x1 - x0); }, b = degrade('phvi' + (T.blur ? 'p' : 'q'), 690, 412), i, d = -1, y = L ? 118 : 122, c;
      DOM.forEach(function (z, k) { var a = X(z[1]), e = X(z[2]); if (q <= z[1] && q > z[2]) { d = k; } b += boite(a, y, e - a, 34, k === 3 ? 'url(#phvi' + (T.blur ? 'p' : 'q') + ')' : CO[k], T.blur ? '#17242b' : '#fff', 1, 0); if (k !== 3) { b += txt(T, (a + e) / 2, y + 22, L && k !== 4 ? z[0] : ['radio', 'μ-ondes', 'IR', '', 'UV', 'X', 'γ'][k], L ? 13 : 12, '#17242b'); } });
      if (d < 0) { d = q > 0 ? 0 : 6; }
      if (L && Math.abs(X(q) - X(-6.25)) > 44) { b += txt(T, (X(DOM[3][1]) + X(DOM[3][2])) / 2, y - 8, 'visible', 13, T.gris); }
      for (i = 3; i >= -12; i -= 3) { b += trait(X(i), y + 34, X(i), y + 40, T.gris, T.ep) + txt(T, X(i), y + 55, { 3: '1 km', 0: '1 m', '-3': '1 mm', '-6': '1 µm', '-9': '1 nm', '-12': '1 pm' }[i], 13, T.gris); }
      /* objet de taille voisine */
      var t = TAI.reduce(function (m, z) { return Math.abs(z[1] - q) < Math.abs(m[1] - q) ? z : m; });
      var xm = X(q); c = d === 3 ? mono(la * 1e9) : T.vif;
      b += chem('M' + f1(xm) + ' ' + (y - 2) + 'L' + f1(xm - 7) + ' ' + (y - 14) + 'H' + f1(xm + 7) + 'Z', T.txt, 'none', 0) + trait(xm, y - 4, xm, y + 36, T.txt, T.epd);
      /* onde : le nombre d'oscillations visibles augmente avec la fréquence (dessin non à l'échelle) */
      var n = 1.2 + (p - 4) * 1.35, dd = ''; for (i = 0; i <= 300; i++) { dd += (i ? 'L' : 'M') + f1(x0 + (x1 - x0) * i / 300) + ' ' + f1(46 - 26 * Math.sin(2 * Math.PI * (n * i / 300 - ph))); } b += '<path d="' + dd + '" fill="none" stroke="' + c + '" stroke-width="' + (T.eps * 1.2) + '" stroke-linejoin="round"/>';
      b += txt(T, W / 2, y + (L ? 92 : 88), 'ν = ' + frequence(nu) + '   ·   λ = ' + longueur(la), L ? 20 : 17, T.txt, 'middle', ' xml:space="preserve"') + txt(T, W / 2, y + (L ? 116 : 112), Math.abs(t[1] - q) < .75 ? 'λ est de l\u2019ordre de la taille d\u2019' + t[0] : 'λ : ' + (q > 2.5 ? 'plusieurs stades mis bout à bout' : 'plus petit qu\u2019' + (TAI.filter(function (z) { return z[1] > q; }).pop() || TAI[0])[0]), L ? 14.5 : 13, T.gris);
      svg.innerHTML = b;
      var M = ['<b>Ondes radio.</b> Radiodiffusion, imagerie par résonance magnétique (IRM).', '<b>Micro-ondes.</b> Wifi, téléphonie, four à micro-ondes, radars.', '<b>Infrarouge.</b> Télécommandes, caméras thermiques, fibres optiques.', '<b>Lumière visible.</b> De 400 à 800 nm\u00a0: la seule bande que l\u2019œil détecte.', '<b>Ultraviolet.</b> Bronzage, coups de soleil, désinfection.', '<b>Rayons X.</b> Radiographies, scanners, contrôle des bagages.', '<b>Rayons gamma.</b> Émis par des noyaux radioactifs\u00a0; radiothérapie, imagerie médicale.'][d];
      if (M !== der) { der = M; msg.innerHTML = M; }
      EXE.forEach(function (z, k) { var o = Math.abs(Math.log10(z[1]) - p) < .03, e = $(el, '[data-x="' + k + '"]'); e.classList.toggle('on', o); e.setAttribute('aria-pressed', o); });
      if (Math.abs(p - 9.38) < .1 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { p = Math.log10(EXE[+b.getAttribute('data-x')][1]); $(el, 'input').value = p; dessin(); });
    regle(el, T, function (c, x) { p = x; dessin(); });
    dessin(); return { pas: function (dt) { if (CALME) { if (estLarge(el) !== L) { dessin(); } return false; } ph += dt * .5; dessin(); return true; }, etat: function () { return p; } };
  };

  /* ---------- arracher des électrons ---------- */
  Ph.plaque = function (el, T) {
    var LU = [['rouge', 650], ['verte', 530], ['UV-A', 365], ['UV-C', 254]], n = 0, s = 0, g = [], e = [], acc = 0, tot = 0, L, W, H, der = '', vu = 0, SE = 4.3;
    montage(el, T, choixDe(T, 'n', LU.map(function (x) { return x[0]; })), 'Des photons tombent sur une plaque de zinc ; à droite, l\u2019énergie d\u2019un photon comparée à celle qu\u2019il faut pour arracher un électron', curseur('puissance de la lampe', 's', 0, 3, 0, .05, 'puissance de la lampe, de 1 à 1000 fois'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function col() { return n === 0 ? '#FF3B2F' : n === 1 ? '#22C93A' : T.blur ? '#c9a6ff' : '#7C5AC2'; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 280 : 292; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var w = L ? 440 : 268, y = H - 62, b = '', c = col(), E = hc(LU[n][1]), i;
      b += boite(14, y, w - 14, 34, T.metal, T.blur ? '#17242b' : '#475569', T.ep, 4) + txt(T, 14 + (w - 14) / 2, y + 23, 'zinc', 15, '#17242b');
      for (i = 0; i < 9; i++) { b += rond(34 + i * (w - 54) / 8, y + 6, 4, T.blur ? '#5fb4ff' : '#3B8BD9', '#17242b', .8); }
      g.forEach(function (p) { b += paquet(p.x, p.y, 62, L ? 46 : 36, [2.5, 3.2, 5, 7.5][n], c, T.eps, 6); });
      e.forEach(function (p) { b += rond(p.x, p.y, 5, T.blur ? '#5fb4ff' : '#3B8BD9', '#17242b', 1) + txt(T, p.x, p.y + 4, '−', 11, '#fff'); });
      /* barre d'énergie */
      var bx = w + (L ? 92 : 52), bw = L ? 62 : 44, by = y + 34, k = (by - 44) / 5.4;
      b += trait(bx - 12, by, bx + bw + 12, by, T.gris, T.ep) + boite(bx, by - E * k, bw, E * k, c, 'none', 0, 3) + txt(T, bx + bw / 2, by + 20, L ? 'un photon' : 'photon', 14, T.txt) + txt(T, bx + bw / 2, by - E * k + 18, nb(E, 1) + ' eV', 14, n > 1 && T.blur ? '#17242b' : '#fff');
      b += trait(bx - 22, by - SE * k, bx + bw + 22, by - SE * k, T.txt, T.eps, ' stroke-dasharray="6 5"') + txt(T, bx + bw / 2, L ? 14 : 13, L ? 'pour arracher un électron :' : 'il faut', L ? 14 : 13, T.txt) + txt(T, bx + bw / 2, L ? 32 : 29, '4,3 eV', L ? 15 : 14, T.txt);
      svg.innerHTML = b;
      var x = Math.round(Math.pow(10, s)), M = E < SE ? 'Lampe ' + (n === 1 ? 'verte' : n ? 'UV-A' : 'rouge') + ', puissance × ' + (x > 998 ? '1\u202f000' : x) + '. <b>Aucun électron ne sort.</b>' + (s > 1.5 ? ' Plus de photons, mais aucun n\u2019a assez d\u2019énergie.' : '') : 'Lampe UV-C, puissance × ' + (x > 998 ? '1\u202f000' : x) + '. <b>Des électrons sortent' + (s < .4 ? ', même avec une lampe très faible' : s > 1.5 ? ', en plus grand nombre' : '') + '.</b>';
      if (M !== der) { der = M; msg.innerHTML = M; }
      if (n === 0 && s > 2.5 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { n = +b.getAttribute('data-n'); actif(el, 'n', n); g = []; dessin(); }); actif(el, 'n', 0);
    regle(el, T, function (c, x) { s = x; dessin(); });
    dessin(); return { pas: function (dt) {
      var w = estLarge(el) ? 440 : 268, y = (estLarge(el) ? 280 : 292) - 62, E = hc(LU[n][1]), t = 1.6 + s * 5; acc += dt * t;
      while (acc > 1) { acc -= 1; var xi = 60 + Math.random() * (w - 90); g.push({ x: xi - y * .53, y: 0 }); }
      g = g.filter(function (p) { p.x += 230 * .4695 * dt; p.y += 230 * .8829 * dt; if (p.x > w - 4) { return false; } if (p.y >= y - 4) { if (E > SE && Math.random() < .6) { tot++; e.push({ x: p.x, y: y - 6, u: 50 + 60 * Math.random(), v: -95 - 60 * Math.random() }); } return false; } return true; });
      e = e.filter(function (p) { p.x += p.u * dt; p.y += p.v * dt; return p.y > -8 && p.x < w + 20; }); dessin(); return true; }, etat: function () { return n + ' ' + s + ' ' + tot; } };
  };

  /* ---------- les niveaux de l'atome d'hydrogène ---------- */
  Ph.niveaux = function (el, T) {
    var m = 0, E = 9, tr = [4, 2], vus = {}, t = 0, L, W, H, der = '', vu = 0, TR = [[3, 2], [4, 2], [5, 2], [6, 2], [2, 1], [4, 3]], niv = function (n) { return -13.606 / n / n; };
    montage(el, T, choixDe(T, 'm', ['absorber un photon', 'émettre un photon']), 'Diagramme des niveaux d\u2019énergie de l\u2019atome d\u2019hydrogène', '<span class="ph-a">' + curseur('énergie du photon', 'e', 9, 15, 9, .05, 'énergie du photon envoyé sur l\u2019atome, en électronvolts') + '</span><span class="ph-e"><span class="' + T.seg + '">' + TR.map(function (x, i) { return bouton('', 'data-t="' + i + '"', x[0] + ' → ' + x[1]); }).join('') + '</span></span>');
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 360 : m ? 400 : 318; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var yb = L ? 330 : 296, yh = 40, y2 = yb - 62, Y = function (e) { return e >= -3.4 ? yh + (y2 - yh) * -e / 3.4 : y2 + (yb - y2) * (-3.4 - e) / 10.206; }, x0 = L ? 74 : 62, x1 = L ? 380 : 288, b = '', n, M;
      b += trait(x0, yb + 12, x0, y2 + 33, T.gris, T.ep) + fleche(x0, y2 + 24, x0, 8, T.gris, T.ep) + txt(T, x0 + 10, 14, 'E (eV)', 14, T.gris, 'start') + trait(x0 - 7, y2 + 27, x0 + 7, y2 + 21, T.gris, T.ep) + trait(x0 - 7, y2 + 36, x0 + 7, y2 + 30, T.gris, T.ep);
      b += boite(x0, 22, x1 - x0, yh - 22, T.creux, 'none', 0) + trait(x0, yh, x1, yh, T.txt, T.ep, ' stroke-dasharray="6 5"') + txt(T, x0 - 9, yh + 5, '0', 14, T.txt, 'end') + txt(T, x1 + 8, yh - 6, L ? 'électron arraché (ionisation)' : 'ionisation', 13, T.gris, 'start');
      for (n = 1; n <= 6; n++) { var q = Y(niv(n)); b += trait(x0, q, x1, q, n === 1 ? T.ok : T.txt, n === 1 ? T.epd : T.eps); if (n < 5) { b += txt(T, x0 - 9, q + 5, nb(niv(n), n === 1 ? 1 : 2).replace('-', '−'), 13.5, T.txt, 'end') + txt(T, x1 + 8, q + 5, 'n = ' + n + (n === 1 && L ? '  état fondamental' : ''), 13.5, T.txt, 'start', ' xml:space="preserve"'); } }
      var xa = x0 + (x1 - x0) * .42, r = 7, ce = T.blur ? '#5fb4ff' : '#3B8BD9';
      if (m === 0) {
        var pt = null, c; for (n = 2; n <= 6; n++) { if (Math.abs(niv(n) + 13.606 - E) < (n < 4 ? .07 : n === 4 ? .06 : .045)) { pt = n; } } var io = E >= 13.6, F = -13.606 + E; c = pt || io ? T.ok : T.ko;
        var yt = io ? 24 : Y(pt ? niv(pt) : F); b += fleche(xa, yb, xa, yt, T.vif, T.eps * 1.5);
        if (!pt && !io) { b += trait(xa - 34, yt, xa + 34, yt, T.ko, T.eps, ' stroke-dasharray="4 5"') + croix(xa + 54, yt, 6, T.ko, T.epd); }
        b += rond(xa + 60, pt ? Y(niv(pt)) : io ? 30 : yb, r, ce, '#17242b', T.ep);
        var u = CALME ? .5 : (t * .45) % 1, xs = L ? 470 : 306, xe = L ? 690 : 396, ym = L ? 210 : 190, xc = xs + (xe - xs) * .45;
        if (L) { b += rond(xc, ym, 30, T.creux, T.gris, T.ep) + txt(T, xc, ym + 52, 'atome', 13.5, T.gris) + rond(xc, ym, 4, T.rouge) + (io ? '' : rond(xc + (pt ? 28 : 14), ym - 8, 5, ce, '#17242b', 1)); var xp = xs - 6 + (xe - xs) * u; if (!(pt || io) || xp < xc - 18) { b += paquet(xp + 16, ym, 0, 44, 5, T.vif, T.eps, 8); } if (io) { b += fleche(xc + 24, ym - 18, xc + 72, ym - 58, ce, T.eps) + rond(xc + 78, ym - 63, 6, ce, '#17242b', 1) + txt(T, xc + 70, ym - 76, 'électron', 13.5, T.txt, 'middle'); } }
        M = '<b>' + nb(E, 2) + ' eV\u00a0: </b>' + (io ? 'le photon arrache l\u2019électron. L\u2019énergie en trop le met en mouvement.' : pt ? '<b>photon absorbé.</b> L\u2019atome passe du niveau 1 au niveau ' + pt + '.' : 'aucun niveau à cette hauteur. <b>Le photon traverse</b> sans être absorbé.');
        if (E > 10.4 && E < 11.9 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
      } else {
        var d = niv(tr[0]) - niv(tr[1]), la = 1239.84 / d, V = la > 390 && la < 760, cc = V ? (T.blur && la < 450 ? (la < 420 ? '#c9a6ff' : '#9db4ff') : mono(Math.min(la, 690))) : T.gris, k = CALME ? 1 : Math.min(1, t * 1.4), ya = Y(niv(tr[0])), yc = Y(niv(tr[1])); vus[tr.join()] = la;
        b += fleche(xa, ya, xa, yc, cc, T.eps * 1.7) + rond(xa + 26, ya + (yc - ya) * doux(k), r, ce, '#17242b', T.ep);
        var z = CALME ? .6 : Math.min(1, Math.max(0, t * .7 - .3)); if (z > 0 && z < 1) { b += paquet(xa + 40 + 60 + (x1 - xa - 60) * z, (ya + yc) / 2, 0, 44, V ? 5 : la < 390 ? 8 : 3, cc, T.epd, 8); }
        var sx = L ? 470 : 40, sw = L ? 214 : 320, sy = L ? 150 : 336, sh = L ? 46 : 28, Z = function (l) { return sx + (l - 390) / 320 * sw; }; b += boite(sx, sy, sw, sh, '#07090C', T.gris, T.ep, 3);
        Object.keys(vus).forEach(function (h) { var l = vus[h]; if (l > 390 && l < 710) { b += trait(Z(l), sy + 4, Z(l), sy + sh - 4, mono(l), h === tr.join() ? 5 : 3); } });
        b += txt(T, sx, sy + sh + 16, '390 nm', 12.5, T.gris, 'start') + txt(T, sx + sw, sy + sh + 16, '710 nm', 12.5, T.gris, 'end') + (L ? txt(T, sx + sw / 2, sy - 10, 'spectre obtenu', 14, T.txt) : '');
        M = 'Du niveau ' + tr[0] + ' au niveau ' + tr[1] + '\u00a0: ΔE = ' + nb(d, 2) + ' eV' + (tr[0] === 3 ? '. À vous de calculer λ' : ', donc λ = ' + (la > 2000 ? nb(la / 1000, 2) + ' µm' : nb(la, 0) + ' nm')) + '. ' + (V ? la > 600 ? '<b>Raie rouge.</b>' : la > 470 ? '<b>Raie bleu-vert.</b>' : '<b>Raie violette.</b>' : la < 390 ? '<b>Ultraviolet</b>, invisible.' : '<b>Infrarouge</b>, invisible.');
      }
      svg.innerHTML = b; if (M !== der) { der = M; msg.innerHTML = M; }
      $(el, '.ph-a').style.display = m ? 'none' : ''; $(el, '.ph-e').style.display = m ? '' : 'none';
      TR.forEach(function (x, i) { var o = x.join() === tr.join(), g = $(el, '[data-t="' + i + '"]'); g.classList.toggle('on', o); g.setAttribute('aria-pressed', o); });
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-m')) { m = +b.getAttribute('data-m'); actif(el, 'm', m); } else { tr = TR[+b.getAttribute('data-t')]; } t = 0; dessin(); }); actif(el, 'm', 0);
    regle(el, T, function (c, x) { E = x; dessin(); });
    dessin(); return { pas: function (dt) { t += dt; if (CALME && estLarge(el) === L) { return false; } dessin(); return m === 0 || t < 2; }, etat: function () { return m + ' ' + E + ' ' + tr; } };
  };

  /* ---------- photon par photon ---------- */
  Ph.grains = function (el, T) {
    var N = 0, v = 0, f = 0, acc = 0, go = false, L, W, H, P = [], bl = [], HI = [], der = '', vu = 0, NB = 60, eclat = null;
    montage(el, T, choixDe(T, 'f', ['deux fentes', 'une fente']), 'Un écran où arrivent les photons un par un, et le nombre d\u2019impacts selon la position', bouton(T.go, 'data-g', 'Envoyer') + choixDe(T, 'v', ['un par un', 'en accéléré']) + bouton(T.bt, 'data-r', 'Effacer'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function loi(x) { var s = Math.PI * x * 1.15, d = Math.abs(s) < 1e-6 ? 1 : Math.sin(s) / s, a = d * d; return f ? a : a * Math.pow(Math.cos(Math.PI * x * 4.2), 2); }
    function tirage() { for (;;) { var x = 2 * Math.random() - 1; if (Math.random() < loi(x)) { return x; } } }
    function cadre() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 300 : 300; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var x0 = L ? 200 : 16, w = W - x0 - 16, y = L ? 12 : 86, h = L ? 176 : 126, b = '', cx = x0 + w / 2, F = L ? null : 0;
      if (L) { b += boite(14, 82, 34, 26, T.metal, T.sombre, T.ep, 4) + txt(T, 31, 128, 'source', 13, T.gris) + trait(112, 20, 112, 180, T.txt, 5) + (f ? boite(108, 90, 8, 10, T.vif, 'none', 0) : boite(108, 78, 8, 9, T.vif, 'none', 0) + boite(108, 104, 8, 9, T.vif, 'none', 0)) + txt(T, 112, 200, f ? 'une fente' : 'deux fentes', 13, T.gris) + fleche(126, 95, 186, 95, T.gris, T.ep); }
      else { b += boite(16, 18, 34, 26, T.metal, T.sombre, T.ep, 4) + fleche(58, 31, 150, 31, T.gris, T.ep) + trait(170, 4, 170, 58, T.txt, 5) + (f ? boite(166, 27, 8, 8, T.vif, 'none', 0) : boite(166, 18, 8, 8, T.vif, 'none', 0) + boite(166, 36, 8, 8, T.vif, 'none', 0)) + txt(T, 186, 36, f ? 'une fente' : 'deux fentes', 13, T.gris, 'start') + txt(T, 200, 78, 'l\u2019écran, vu de face', 13, T.gris); }
      b += boite(x0, y, w, h, '#07090C', T.gris, T.ep, 4) + '<g class="im" stroke="#FFE27A" stroke-width="2" stroke-linecap="round"></g><circle class="ec" r="0" fill="#fff"/><path class="hi" fill="' + (T.blur ? '#ffd84d' : '#F2C14E') + '"/>' + trait(x0, H - 14, x0 + w, H - 14, T.gris, T.ep) + (L ? txt(T, 186, H - 34, 'nombre', 13, T.gris, 'end') + txt(T, 186, H - 18, 'd\u2019impacts', 13, T.gris, 'end') : '');
      svg.innerHTML = b; P = [x0, y, w, h]; bl = []; var a = pts; pts = []; a.forEach(pose); histo();
    }
    var pts = [];
    function pose(p) { var k = Math.floor(pts.length / 150), g = $(svg, '.im'); if (!bl[k]) { bl[k] = { d: '', e: document.createElementNS('http://www.w3.org/2000/svg', 'path') }; g.appendChild(bl[k].e); } bl[k].d += 'M' + f1(P[0] + P[2] * (p[0] + 1) / 2) + ' ' + f1(P[1] + 5 + (P[3] - 10) * p[1]) + 'h.01'; bl[k].e.setAttribute('d', bl[k].d); pts.push(p); }
    function histo() { var M = Math.max.apply(null, HI.concat([4])), yb = H - 14, hh = L ? 82 : 58, d = '', i; for (i = 0; i < NB; i++) { if (HI[i]) { d += 'M' + f1(P[0] + P[2] * i / NB + .5) + ' ' + yb + 'v' + f1(-hh * HI[i] / M) + 'h' + f1(P[2] / NB - 1) + 'V' + yb + 'Z'; } } $(svg, '.hi').setAttribute('d', d); }
    function dit() { var M = !N ? 'Appuyez sur <b>Envoyer</b>\u00a0: les photons partent un à un.' : '<b>' + N + ' photon' + (N > 1 ? 's' : '') + '.</b> ' + (N < 30 ? 'Chaque photon fait un seul point, à un endroit imprévisible.' : N < 400 ? 'Un ordre semble apparaître.' : f ? 'Une seule tache, large, sans franges.' : 'Des franges\u00a0: certains endroits ne reçoivent presque aucun photon.'); if (M !== der) { der = M; msg.innerHTML = M; } }
    function impact() { var x = tirage(), p = [x, Math.random()]; pose(p); var i = Math.min(NB - 1, Math.floor((x + 1) / 2 * NB)); HI[i] = (HI[i] || 0) + 1; N++; eclat = p; }
    function raz() { N = 0; pts = []; HI = []; for (var i = 0; i < NB; i++) { HI.push(0); } eclat = null; cadre(); dit(); }
    clic(el, T, function (b) { if (b.hasAttribute('data-f')) { f = +b.getAttribute('data-f'); actif(el, 'f', f); raz(); } else if (b.hasAttribute('data-v')) { v = +b.getAttribute('data-v'); actif(el, 'v', v); } else if (b.hasAttribute('data-r')) { go = false; raz(); } else { go = !go; } $(el, '[data-g]').textContent = go ? 'Pause' : N ? 'Continuer' : 'Envoyer'; });
    actif(el, 'f', 0); actif(el, 'v', 0); raz();
    return { pas: function (dt) { if (estLarge(el) !== L) { cadre(); } if (!go) { return false; } acc += dt * (v ? 260 : 5); var k = 0; while (acc > 1 && k < 40) { acc -= 1; k++; if (N < 4000) { impact(); } } if (k) { histo(); dit(); var c = $(svg, '.ec'); c.setAttribute('cx', f1(P[0] + P[2] * (eclat[0] + 1) / 2)); c.setAttribute('cy', f1(P[1] + 5 + (P[3] - 10) * eclat[1])); c.setAttribute('r', v ? 0 : 5); if (N > 600 && !f && !vu) { vu = 1; if (T.suite) { T.suite(); } } } if (N >= 4000) { go = false; $(el, '[data-g]').textContent = 'Terminé'; } return true; }, saute: function (n) { for (var i = 0; i < n; i++) { impact(); } histo(); dit(); }, etat: function () { return N; } };
  };

  /* ---------- retrouver la transition qui donne une raie du mercure ---------- */
  Ph.mercure = function (el, T) {
    var NV = [-10.44, -5.77, -5.55, -4.98, -3.73, -2.71, -1.59], RA = [[579, 'jaune'], [546, 'verte'], [436, 'bleue'], [405, 'violette']], n = 1, h = -3.3, ok = {}, L, W, H, der = '', vu = 0;
    montage(el, T, choixDe(T, 'n', RA.map(function (x) { return 'raie ' + x[1]; })), 'Spectre du mercure et diagramme de ses niveaux d\u2019énergie\u00a0; une flèche de longueur fixe à faire glisser', curseur('hauteur de la flèche', 'h', -3.8, -1.3, -3.3, .01, 'hauteur du haut de la flèche sur le diagramme'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 350 : 396; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var y0 = L ? 14 : 92, yb = H - 20, y6 = yb - 44, Y = function (e) { return e < -6.2 ? yb : y0 + 16 + (y6 - y0 - 16) * (-1.2 - e) / 4.8; }, x0 = 64, x1 = L ? 330 : 330, b = '', la = RA[n][0], d = hc(la), c = mono(la), bon = null, i, j;
      for (i = 1; i < 7; i++) { for (j = 1; j < i; j++) { if (Math.abs(NV[i] - NV[j] - d) < .02 && Math.abs(NV[i] - h) < .035) { bon = [i, j]; } } }
      var hh = bon ? NV[bon[0]] : h, ba = bon ? NV[bon[1]] : h - d;
      b += trait(x0, yb + 8, x0, y6 + 21, T.gris, T.ep) + fleche(x0, y6 + 12, x0, y0 - 6, T.gris, T.ep) + txt(T, x0 + 10, y0 + 2, 'E (eV)', 14, T.gris, 'start') + trait(x0 - 7, y6 + 15, x0 + 7, y6 + 9, T.gris, T.ep) + trait(x0 - 7, y6 + 24, x0 + 7, y6 + 18, T.gris, T.ep);
      NV.forEach(function (e, k) { var q = Y(e), v = bon && (bon[0] === k || bon[1] === k); b += trait(x0, q, x1, q, v ? T.ok : T.txt, v ? T.epd * 1.3 : T.eps) + txt(T, x0 - 9, q + (k === 1 ? 10 : k === 2 ? 0 : 5), nb(e, 2).replace('-', '−'), 13, v ? T.ok : T.txt, 'end'); });
      b += txt(T, x1 - 4, yb - 8, 'état fondamental', 13, T.gris, 'end');
      var xa = x0 + (x1 - x0) * .55, cf = (T.blur ? [c, c, '#9db4ff', '#c9a6ff'] : ['#D9A400', '#12A327', c, c])[n]; b += fleche(xa, Y(hh), xa, y0 + 16 + (y6 - y0 - 16) * (-1.2 - ba) / 4.8, cf, T.eps * 2);
      if (!bon) { b += trait(xa - 26, Y(hh), xa + 26, Y(hh), T.gris, T.ep, ' stroke-dasharray="4 4"') + trait(xa - 26, y0 + 16 + (y6 - y0 - 16) * (-1.2 - ba) / 4.8, xa + 26, y0 + 16 + (y6 - y0 - 16) * (-1.2 - ba) / 4.8, T.gris, T.ep, ' stroke-dasharray="4 4"'); }
      var sx = L ? 392 : 20, sw = L ? 292 : 360, sy = L ? 60 : 8, sh = L ? 62 : 36, Z = function (l) { return sx + (l - 390) / 230 * sw; };
      b += boite(sx, sy, sw, sh, '#07090C', T.gris, T.ep, 4); RA.forEach(function (r, k) { b += trait(Z(r[0]), sy + 5, Z(r[0]), sy + sh - 5, mono(r[0]), k === n ? 6 : 3); if (k === n) { b += txt(T, Z(r[0]), sy + sh + 18, r[0] + ' nm', 14, T.txt); } if (ok[k]) { b += txt(T, Z(r[0]) + 12, sy + 20, '✓', 14, '#9be86a'); } });
      if (L) { b += txt(T, sx + sw / 2, sy - 14, 'spectre d\u2019une lampe au mercure', 14.5, T.txt) + paquet(sx + 92, 206, 0, 74, 6, cf, T.epd, 13) + txt(T, sx + 112, 212, 'hν = hc/λ = ' + nb(d, 2) + ' eV', 16, T.txt, 'start') + txt(T, sx + sw / 2, 252, 'La flèche a cette longueur.', 13.5, T.gris); }
      else { b += txt(T, W - 8, y0 + 4, 'hν = ' + nb(d, 2) + ' eV', 14.5, T.txt, 'end'); }
      svg.innerHTML = b; if (bon) { ok[n] = 1; }
      var f = function (x) { return nb(x, 2).replace('-', '−'); }, M = bon ? '<b>Trouvé.</b> ' + f(NV[bon[0]]) + ' − (' + f(NV[bon[1]]) + ') = ' + nb(NV[bon[0]] - NV[bon[1]], 2) + ' eV\u00a0: l\u2019atome descend de ' + f(NV[bon[0]]) + ' eV à ' + f(NV[bon[1]]) + ' eV.' : 'Photon de la raie ' + RA[n][1] + '\u00a0: ' + nb(d, 2) + ' eV. Faites glisser la flèche pour que ses <b>deux bouts</b> touchent chacun un niveau.';
      if (M !== der) { der = M; msg.innerHTML = M; } if (bon && n === 1 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { n = +b.getAttribute('data-n'); actif(el, 'n', n); h = -3.3; $(el, 'input').value = h; dessin(); }); actif(el, 'n', 1);
    regle(el, T, function (c, x) { h = x; dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return n + ' ' + h; } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', cp: '#ff6a5c', cm: '#5fb4ff', ch: '#dcc0ff', fch: '#8a5fd0', u: '#9be86a', mas: '#ffd84d', tmas: '#17242b', gaz: '#8fd0ff', gz2: '#ff9a8c', eau: '#4aa6f0', huile: '#e9c95a', miel: '#e08a2c', merc: '#b8c4cc', air: '#ffffff14', joi: '#17242b', mer: '#5fb4ff', ter2: '#8fd36a', cC: '#2f3d45', cH: '#fff8e8', cO: '#ff6a5c', cT: '#17242b', fl1: '#ffd84d', fl2: '#ff8a3c', fl3: '#5fb4ff', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['echelle', 'plaque', 'niveaux', 'mercure', 'grains'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'ph-' + nom); T.zt = 1.1; inst.s.a = Ph[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
