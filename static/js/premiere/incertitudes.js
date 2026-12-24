/*
 * Présentations « Incertitudes » (1re et terminale) : animations.
 * Chargées par {{< premiere-scripts "incertitudes" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 * Servent aux présentations incertitudes, incertitudes-moyenne, incertitudes-ecart-type, incertitudes-intervalle et chiffres-significatifs.
 *
 *   chrono        chronométrer soi-même un pendule, une ou cinq oscillations à la fois
 *   cible         erreurs aléatoires et erreur systématique
 *   releve        des mesures s'accumulent : moyenne, écart-type, incertitude-type
 *   arrondi       erreur de lecture sur une règle graduée
 *   multimetre    notice et choix du calibre
 *   compo         composition de deux incertitudes relatives
 *   zscore        écart à une référence, en incertitudes-types
 *   moyennes      dispersion des moyennes selon le nombre de mesures
 *   spirale       n erreurs indépendantes : la spirale de Théodore
 *   centre        d'où compter les écarts pour que leurs carrés soient les plus petits
 *   population    population et échantillons, n ou n - 1
 *   intervalles   intervalles contenant, ou non, la référence
 *   grains        compter des grains de riz avec une balance
 *   aire          aire d'un rectangle dont les côtés sont mal connus
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/Tspe/cours/incertitudes.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Incertitudes : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var In = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  /* boutons, montage et curseurs */
  function clic(el, T, f) { el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.closest('.nt-predi')) { return; } if (T.blur) { b.blur(); } f(b); if (T.reveil) { T.reveil(); } }); }
  function montage(el, T, haut, alt, bas) { el.innerHTML = haut + '<svg class="le-svg ph-large" role="img" aria-label="' + alt + '"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bas + '</div>'; }
  function curseur(nom, cle, a, b, v, p, dit) { return '<label class="le-cur"><span>' + nom + '</span><input type="range" min="' + a + '" max="' + b + '" value="' + v + '" step="' + p + '" data-c="' + cle + '" data-prevent-swipe aria-label="' + dit + '"></label>'; }
  function regle(el, T, f) { $$(el, 'input').forEach(function (x) { x.addEventListener('input', function (e) { f(e.target.getAttribute('data-c'), +e.target.value); if (T.reveil) { T.reveil(); } }); }); }
  function coupe(T, id, L, x, y, w, h, b, r) { var n = 'ph' + id + (L ? 'l' : 'e') + (T.blur ? 'p' : 'q'); return '<clipPath id="' + n + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '"/></clipPath><g clip-path="url(#' + n + ')">' + b + '</g>'; }
  function oeil(T, x, y, k) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')">' + chem('M-26 0Q-4 -22 24 -20M-26 0Q-4 22 24 20', 'none', T.txt, T.eps) + rond(-8, 0, 9, T.a, T.txt, T.ep) + rond(-11, 0, 4, T.txt) + '</g>'; }

  function croix(x, y, r, c, w) { return trait(x - r, y - r, x + r, y + r, c, w) + trait(x - r, y + r, x + r, y - r, c, w); }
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
  function nb(x, n) { var s = Math.abs(x).toFixed(n), p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F'); return (x < 0 && +s ? '\u2212' : '') + p.join(','); }
  function alea() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283185 * Math.random()); }
  function bilan(L) { var n = L.length, m = 0, q = 0; L.forEach(function (v) { m += v / n; }); L.forEach(function (v) { q += (v - m) * (v - m); }); return { n: n, m: m, q: q, s: n > 1 ? Math.sqrt(q / (n - 1)) : NaN }; }
  function dit(o, m) { if (o.der !== m) { o.der = m; o.msg.innerHTML = m; } }
  function bande(x, y, w, h, c, o) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(Math.max(0, w)) + '" height="' + f1(h) + '" fill="' + c + '" opacity="' + o + '"/>'; }
  /* point de mesure et barre : plus légers sur la page que dans les présentations (T.blur) */
  function bille(T, x, y, r, c, k) { return T.blur ? rond(x, y, r, c, T.sombre, T.ep * (k || .8)) : rond(x, y, r * .78, c, '#fff', 1.2); }
  function barre(T, x, y, w, h, c, k) { return boite(x, y, w, h, c, T.blur ? T.sombre : 'none', T.blur ? T.ep * k : 0, T.blur ? 0 : 1.5); }
  function trianglev(x, y, r, c) { return '<path d="M' + f1(x) + ' ' + f1(y) + 'l' + f1(-r) + ' ' + f1(r * 1.5) + 'h' + f1(2 * r) + 'Z" fill="' + c + '"/>'; }
  function axe(T, x0, x1, y, a, b, pas, d, u) { var s = trait(x0, y, x1, y, T.blur ? T.txt : T.trait, T.eps), v, X; for (v = a; v <= b + 1e-9; v += pas) { X = x0 + (v - a) / (b - a) * (x1 - x0); s += trait(X, y, X, y + 6, T.blur ? T.txt : T.trait, T.ep) + txt(T, X, y + 22, nb(v, d) + (u && v + pas > b + 1e-9 ? ' ' + u : ''), 13, T.gris); } return s; }

  /* ---------- chronométrer un pendule soi-même ---------- */
  In.chrono = function (el, T) {
    var PER = 1.64, mo = 0, dep = null, R = [[], []], L, W, H, o = { der: '' }, C = [0, 0, 0], N = [1, 5], avis = '', vu = 0;
    montage(el, T, choixDe(T, 'm', ['une oscillation', 'cinq oscillations']), 'Un pendule oscille devant un repère vertical ; vos mesures de sa période se rangent sur deux axes', bouton(T.go, 'data-g', 'Déclencher') + bouton(T.bt, 'data-r', 'Effacer'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function cadre() {
      L = estLarge(el); W = L ? 760 : 400; H = L ? 260 : 400; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      C = L ? [140, 22, 172] : [200, 14, 150]; var b = trait(C[0] - 40, C[1], C[0] + 40, C[1], T.blur ? T.txt : T.gris, T.epd) + trait(C[0], C[1] + C[2] - 34, C[0], C[1] + C[2] + 34, T.vif, T.ep * 1.5, ' stroke-dasharray="5 4"') + txt(T, C[0], C[1] + C[2] + 50, 'repère', 13, T.gris) + '<g class="pe"></g><g class="me"></g>';
      svg.innerHTML = b; mesures(); pendule();
    }
    function pendule() { var t = performance.now() / 1000, a = .42 * Math.sin(6.283185 * t / PER), x = C[0] + C[2] * Math.sin(a), y = C[1] + C[2] * Math.cos(a), e = dep === null ? 0 : (performance.now() - dep) / 1000; $(svg, '.pe').innerHTML = trait(C[0], C[1], x, y, T.txt, T.eps) + bille(T, x, y, 13, T.a, 1) + (dep === null ? '' : txt(T, C[0] + (L ? 92 : 128), C[1] + 26, nb(e, 1) + ' s', 19, T.vif) + (N[mo] > 1 ? txt(T, C[0] + (L ? 92 : 128), C[1] + 48, 'oscillation ' + Math.min(9, Math.floor(e / PER) + 1), 13, T.gris) : '')); }
    function mesures() {
      var x0 = L ? 330 : 24, x1 = W - 26, X = function (v) { return x0 + (v - 1.3) / .7 * (x1 - x0); }, b = '';
      [0, 1].forEach(function (k) { var y = (L ? 96 : 268) + k * (L ? 112 : 98), r = bilan(R[k]), tas = {}; b += txt(T, x0, y - (L ? 66 : 54), ['une oscillation', 'cinq oscillations, durée divisée par 5'][k], 14, k === mo ? T.txt : T.gris, 'start'); if (r.n > 1) { b += bande(X(r.m - r.s), y - 48, X(r.m + r.s) - X(r.m - r.s), 48, T.ok, .28); } b += axe(T, x0, x1, y, 1.3, 2, .1, 1, 's'); R[k].forEach(function (v) { var q = Math.round(v / .02); tas[q] = (tas[q] || 0) + 1; }); var hm = Math.min(12, 40 / Math.max.apply(null, [1].concat(Object.keys(tas).map(function (q) { return tas[q] - 1; })))); tas = {}; R[k].forEach(function (v) { var q = Math.round(v / .02), h = tas[q] = (tas[q] || 0) + 1; b += bille(T, X(q * .02), y - 7 - (h - 1) * hm, 5.5, k ? T.b : T.a); }); if (r.n) { b += trait(X(r.m), y - 50, X(r.m), y, T.vif, T.eps); } });
      $(svg, '.me').innerHTML = b;
    }
    function parle() {
      var a = bilan(R[0]), b = bilan(R[1]), f = function (r) { return nb(r.m, 2) + ' s, écart-type ' + (r.n > 1 ? nb(r.s, 3) + ' s' : 'inconnu'); };
      dit(o, avis || (dep !== null ? 'Arrêtez quand la bille repasse devant le repère <b>dans le même sens</b>' + (mo ? ', cinq oscillations plus tard.' : '.') : !a.n && !b.n ? 'Déclenchez quand la bille passe devant le repère.' : (a.n > 2 && b.n > 2 ? 'Une à la fois\u00a0: ' + nb(a.s, 3) + ' s d\u2019écart-type. Cinq à la fois\u00a0: <b>' + nb(b.s, 3) + ' s</b>.' : [a, b][mo].n ? [a, b][mo].n + ' mesure' + ([a, b][mo].n > 1 ? 's' : '') + '\u00a0: moyenne ' + f([a, b][mo]) + '.' : 'Même geste, mais arrêtez après cinq oscillations.')));
      if (a.n >= 3 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    function top() {
      avis = ''; if (dep === null) { dep = performance.now(); } else { var v = (performance.now() - dep) / 1000 / N[mo]; dep = null; if (v < 1.3 || v > 2) { avis = nb(v * N[mo], 2) + ' s\u00a0: ce n\u2019est pas ' + (mo ? 'cinq oscillations' : 'une oscillation') + '. Mesure écartée, recommencez.'; } else { R[mo].push(v); if (R[mo].length > 30) { R[mo].shift(); } } mesures(); }
      $(el, '[data-g]').textContent = dep === null ? 'Déclencher' : 'Arrêter'; parle();
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-m')) { mo = +b.getAttribute('data-m'); dep = null; avis = ''; actif(el, 'm', mo); $(el, '[data-g]').textContent = 'Déclencher'; mesures(); parle(); } else if (b.hasAttribute('data-r')) { R = [[], []]; dep = null; avis = ''; $(el, '[data-g]').textContent = 'Déclencher'; mesures(); parle(); } else { top(); } });
    actif(el, 'm', 0); cadre(); parle();
    return { pas: function () { if (estLarge(el) !== L) { cadre(); } pendule(); return true; }, remplir: function () { var i; for (i = 0; i < 12; i++) { R[0].push(1.64 + .06 * alea()); R[1].push(1.64 + .012 * alea()); } mesures(); parle(); } };
  };

  /* ---------- la cible : erreurs aléatoires et systématique ---------- */
  In.cible = function (el, T) {
    var s = T.blur ? .5 : .16, d = 0, cache = 0, P = [], L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, choixDe(T, 'c', ['cible visible', 'cible cachée']), 'Une cible et des impacts plus ou moins dispersés et décalés', curseur(T.blur ? 'erreurs aléatoires' : 'tremblement de la main', 's', 0, 1, s, .02, 'dispersion des impacts') + curseur(T.blur ? 'erreur systématique' : 'dérèglement du viseur', 'd', 0, 1, 0, .02, 'décalage des impacts') + bouton(T.go, 'data-g', 'Autres tirs'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function tirs() { P = []; while (P.length < 14) { var a = [alea(), alea()]; if (Math.hypot(a[0], a[1]) < 2.2) { P.push(a); } } var m = [0, 0]; P.forEach(function (p) { m[0] += p[0] / 14; m[1] += p[1] / 14; }); P.forEach(function (p) { p[0] -= m[0]; p[1] -= m[1]; }); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 280 : 372; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var cx = L ? 210 : 200, cy = L ? 140 : 138, R = 124, b = '', F = s < .42, J = d < .3, i, k = 6 + s * 44, X = cx + d * 78, Y = cy - d * 46;
      if (cache) { b += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + T.gris + '" stroke-width="' + T.ep + '" stroke-dasharray="4 7"/>' + txt(T, cx - 92, cy + 104, '?', 30, T.gris); }
      else { for (i = 4; i > 0; i--) { b += rond(cx, cy, R * i / 4, T.blur ? (i % 2 ? '#ff7a66' : '#fff8e8') : (i % 2 ? '#fff' : '#FDF3F1'), T.blur ? '#17242b' : '#E9B9B3', T.ep); } b += croix(cx, cy, T.blur ? 7 : 5, T.blur ? T.sombre : T.imp, T.eps); }
      P.forEach(function (p) { b += bille(T, X + p[0] * k, Y + p[1] * k, 6, T.blur ? '#5fb4ff' : T.a, 1); });
      if (!cache && d > .08) { b += fleche(cx, cy, X, Y, T.sombre, T.eps * 1.2); }
      var x = L ? 400 : 60, y = L ? 104 : 306, D = L ? 0 : 160; [['fidèle', F, 'impacts groupés', 'impacts dispersés', 0], ['juste', J, 'centrés sur la cible', 'décalés', 1]].forEach(function (q, n) { var a = x + n * D, c = y + (L ? n * 78 : 0), z = cache && q[4]; b += txt(T, a, c, z ? 'juste\u00a0?' : (q[1] ? '' : 'pas ') + q[0], T.blur ? 24 : 20, z ? T.gris : q[1] ? T.ok : T.ko, 'start') + txt(T, a, c + 24, z ? 'impossible à dire' : q[1] ? q[2] : q[3], 15, T.gris, 'start'); });
      svg.innerHTML = b;
      dit(o, cache ? '<b>Au laboratoire, la cible est cachée.</b> La dispersion se voit. Le décalage, non.' : F && J ? 'Peu dispersés et bien centrés\u00a0: la mesure est <b>fidèle et juste</b>.' : F ? 'Groupés, mais à côté\u00a0: la mesure est <b>fidèle, mais pas juste</b>.' : J ? 'Chaque tir est mauvais, mais leur moyenne est bonne\u00a0: la mesure est <b>juste, mais pas fidèle</b>.' : 'Dispersés et décalés\u00a0: la mesure n\u2019est <b>ni fidèle ni juste</b>.');
      if ((T.blur ? cache : F && d > .3) && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-c')) { cache = +b.getAttribute('data-c'); actif(el, 'c', cache); } else { tirs(); } dessin(); }); actif(el, 'c', 0);
    regle(el, T, function (c, x) { if (c === 's') { s = x; } else { d = x; } dessin(); });
    tirs(); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- répéter : moyenne, écart-type, incertitude-type ---------- */
  In.releve = function (el, T) {
    var D = [], L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Des mesures d\u2019une distance focale s\u2019empilent sur un axe gradué en centimètres', bouton(T.go, 'data-p="1"', '1 mesure') + bouton(T.go, 'data-p="10"', '10 mesures') + bouton(T.go, 'data-p="100"', '100 mesures') + bouton(T.bt, 'data-p="0"', 'Effacer'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 300 : 316; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var x0 = 24, x1 = W - 34, y = L ? 212 : 222, r = bilan(D), X = function (v) { return x0 + (v - 10) / 9 * (x1 - x0); }, b = '', tas = {}, M = 1, k, u = r.s / Math.sqrt(r.n), q = L ? 0 : 1;
      D.forEach(function (v) { k = Math.round(v / .3); tas[k] = (tas[k] || 0) + 1; M = Math.max(M, tas[k]); });
      if (r.n > 1) { b += bande(X(r.m - r.s), 34, X(r.m + r.s) - X(r.m - r.s), y - 34, T.ok, .22); }
      b += axe(T, x0, x1, y, 10, 19, L ? 1 : 3, 0, 'cm'); var h = Math.min(14, (y - 60) / M), l = (x1 - x0) * .3 / 9;
      for (k in tas) { if (h > 9) { for (var i = 0; i < tas[k]; i++) { b += bille(T, X(k * .3), y - 7 - i * h, Math.min(6, l * .45), T.a); } } else { b += barre(T, X(k * .3) - l * .42, y - tas[k] * h, l * .84, tas[k] * h, T.blur ? T.a : '#7FB2E2', .6); } }
      if (r.n) { b += trait(X(r.m), 30, X(r.m), y, T.vif, T.epd) + txt(T, X(r.m), 22, 'moyenne ' + nb(r.m, 2) + ' cm', 15, T.vif); }
      if (r.n > 1) { var e = X(r.m) - X(r.m - u); b += trait(X(r.m - u), y + 46, X(r.m + u), y + 46, T.b, T.epd * 2.2) + txt(T, X(r.m) + e + 12, y + 51, '± u', 15, T.b, 'start') + txt(T, X(r.m + r.s) - 6, 52, 's', 16, T.ok, 'end'); }
      b += txt(T, W / 2 - (L ? 170 : 130), H - 12, 'n = ' + r.n, 16, T.txt) + txt(T, W / 2 - (L ? 0 : 20), H - 12, 's = ' + (r.n > 1 ? nb(r.s, 2) + ' cm' : '…'), 16, T.ok) + txt(T, W / 2 + (L ? 190 : 116), H - 12, 'u = s/√n = ' + (r.n > 1 ? nb(u, 2) + (L ? ' cm' : '') : '…'), 16, T.b);
      svg.innerHTML = b;
      dit(o, !r.n ? 'Une classe cherche l\u2019image la plus nette, et note chaque fois la distance.' : r.n === 1 ? 'Une seule mesure ne dit rien de la dispersion.' : r.n < 12 ? 'La moyenne bouge encore à chaque nouvelle mesure.' : r.n < 100 ? 'La largeur verte change peu. Le trait orange rétrécit.' : '<b>L\u2019écart-type se stabilise</b>\u00a0: les élèves ne sont pas devenus plus adroits. <b>La moyenne, elle, est de mieux en mieux connue.</b>');
      if (r.n >= 100 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
      $$(el, '[data-p]').forEach(function (g) { if (g.getAttribute('data-p') !== '0') { g.disabled = r.n >= 1000; } });
    }
    clic(el, T, function (b) { var p = +b.getAttribute('data-p'), v; if (!p) { D = []; } while (p-- > 0 && D.length < 1000) { do { v = 14.6 + 1.3 * alea(); } while (v < 10.3 || v > 18.8); D.push(Math.round(v * 10) / 10); } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- lire une graduation : une erreur uniforme ---------- */
  In.arrondi = function (el, T) {
    var x = 52.36, E = [], Q = 0, n = 0, L, W, H, NB = 20, HI = [], o = { der: '' }, vu = 0, i; for (i = 0; i < NB; i++) { HI.push(0); }
    montage(el, T, '', 'Une tige posée contre une règle graduée en millimètres, et la répartition des erreurs de lecture', bouton(T.go, 'data-p="1"', 'Une autre tige') + bouton(T.go, 'data-p="200"', '200 tiges') + bouton(T.bt, 'data-p="0"', 'Effacer'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 320 : 330; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var a = L ? 49.4 : 50.4, z = L ? 55.6 : 54.6, X = function (v) { return 10 + (v - a) / (z - a) * (W - 20); }, b = '', k, m = Math.round(x), y = 74;
      b += boite(X(a), 28, X(x) - X(a), 40, T.blur ? T.fb : '#FDF0E6', T.blur ? T.sombre : '#DDB193', T.ep, 3) + boite(10, y, W - 20, 48, T.blur ? '#ffe27a' : '#FDF8E8', T.blur ? T.sombre : '#CDB46C', T.ep, 4) + bande(X(m - .5), y + (T.blur ? 0 : .6), X(m + .5) - X(m - .5), T.blur ? 48 : 46.8, T.ok, T.blur ? .35 : .16);
      for (k = Math.ceil(a); k <= z; k++) { b += trait(X(k), y, X(k), y + (k % 5 ? 16 : 22), T.blur ? T.sombre : T.gris, T.eps) + txt(T, X(k), y + 40, k + (k === m ? ' mm' : ''), 14, T.sombre, 'middle'); }
      b += trait(X(x), 18, X(x), y + 2, T.blur ? T.sombre : T.gris, T.ep, ' stroke-dasharray="3 3"') + txt(T, X(x), 14, 'bout de la tige', 13, T.gris);
      var c = W / 2, l = L ? 420 : 320, yb = H - 34, M = Math.max.apply(null, HI.concat([6])), A = function (e) { return c + e * l; }, s = Math.sqrt(Q / Math.max(1, n)), g = L ? 104 : 104;
      if (n > 30) { b += bande(A(-s), yb - g, A(s) - A(-s), g, T.b, T.blur ? .28 : .15); }
      HI.forEach(function (h, k) { if (h) { b += barre(T, A(-.5 + k / NB) + 1, yb - g * .86 * h / M, l / NB - 2, g * .86 * h / M, T.blur ? T.a : '#7FB2E2', .6); } });
      b += axe(T, A(-.5), A(.5), yb, -.5, .5, .5, 1, 'mm') + txt(T, A(-.5), yb - g - 6, 'erreur de lecture', 13.5, T.gris, 'start'); if (n > 30) { b += txt(T, A(s) + 5, yb - g - 6, '± ' + nb(s, 2) + ' mm', 15, T.b, 'start'); }
      svg.innerHTML = b;
      dit(o, n < 31 ? 'On lit ' + m + ' mm. Le bout est quelque part à moins d\u2019une <b>demi-graduation</b>, sans que rien ne dise où.' : n + ' lectures\u00a0: toutes les erreurs entre −0,5 et +0,5 mm sont aussi fréquentes. Leur écart-type vaut ' + nb(s, 2) + ' mm\u00a0; 0,5/√3 = <b>0,29 mm</b>.');
      if (n > 150 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { var p = +b.getAttribute('data-p'), e; if (!p) { n = 0; Q = 0; HI = HI.map(function () { return 0; }); } while (p-- > 0) { x = 51.2 + 2.6 * Math.random(); e = Math.round(x) - x; HI[Math.min(NB - 1, Math.floor((e + .5) * NB))]++; Q += e * e; n++; } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- multimètre et sa notice ---------- */
  In.multimetre = function (el, T) {
    var CA = [[2, .001, 3], [20, .01, 2], [200, .1, 1]], k = 2, U = 1.543, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, choixDe(T, 'k', ['calibre 2 V', 'calibre 20 V', 'calibre 200 V']), 'Un multimètre, sa notice, et l\u2019incertitude pour chaque calibre', curseur('tension', 'u', .2, 19.5, 1.543, .001, 'tension mesurée, en volts'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function an(c) { var q = Math.round(U / c[1]) * c[1]; return U >= c[0] ? null : { x: q, p: .005 * q, d: 2 * c[1], a: .005 * q + 2 * c[1] }; }
    function sg(u) { var e = Math.floor(Math.log10(u)), d = 1 - e; return Math.ceil(u * Math.pow(10, d) - 1e-9) / Math.pow(10, d); }
    function fu(u) { var e = Math.floor(Math.log10(sg(u)) + 1e-9); return nb(sg(u), Math.max(0, 1 - e)); }
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 250 : 420; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', c = CA[k], r = an(c), A = CA.map(an), M = Math.max.apply(null, A.map(function (z) { return z ? z.a : 0; })), xm = L ? 20 : 100;
      b += boite(xm, 8, 200, 146, T.blur ? '#ffd84d' : '#FDF6E0', T.blur ? T.sombre : '#CDB46C', T.eps, 14) + boite(xm + 18, 24, 164, 54, T.blur ? '#cfe3c4' : '#F3F8EF', T.blur ? T.sombre : '#B7C7AC', T.ep, 5) + '<text x="' + (xm + 170) + '" y="65" font-size="' + (T.blur ? '36" font-family="DejaVu Sans Mono, Consolas, monospace" font-weight="700' : '34" font-weight="300" style="font-variant-numeric:tabular-nums') + '" fill="#17242b" text-anchor="end">' + (r ? nb(r.x, c[2]) : 'OL') + '</text>' + (T.blur ? rond(xm + 100, 118, 24, '#17242b') : rond(xm + 100, 118, 22, '#fff', '#CDB46C', T.eps)) + trait(xm + 100, 118, xm + 100 + [-15, 0, 15][k] * (T.blur ? 1 : .9), 118 - [12, 19, 12][k] * (T.blur ? 1 : .9), T.blur ? '#fff' : T.txt, T.blur ? 4 : 2) + txt(T, xm + 58, 112, '2', 13, T.sombre) + txt(T, xm + 100, 90, '20', 12, T.sombre) + txt(T, xm + 146, 112, '200', 13, T.sombre);
      b += txt(T, xm, 178, 'notice\u00a0: demi-étendue', 14, T.gris, 'start') + txt(T, xm, 202, 'a = 0,5 % × lecture + 2 × digit', 15, T.txt, 'start') + txt(T, xm, 226, 'digit\u00a0: ' + nb(c[1], c[2]) + ' V', 15, T.txt, 'start');
      var x0 = L ? 330 : 20, y0 = L ? 52 : 280, l = L ? 384 : 360; b += txt(T, x0, y0 - (L ? 30 : 20), 'demi-étendue a pour chaque calibre', 14, T.gris, 'start');
      A.forEach(function (z, i) { var y = y0 + i * (L ? 59 : 46), q = L ? 26 : 16; b += txt(T, x0, y + (L ? 4 : 2), ['2 V', '20 V', '200 V'][i], 14.5, i === k ? T.txt : T.gris, 'start') + (z ? barre(T, x0, y + 10, Math.max(1.5, l * z.p / M), T.blur ? q : q * .6, T.blur ? T.a : '#7FB2E2', .7) + barre(T, x0 + l * z.p / M, y + 10, Math.max(1.5, l * z.d / M), T.blur ? q : q * .6, T.blur ? T.b : '#E6A57C', .7) + txt(T, x0 + 60, y + (L ? 4 : 2), 'a = ' + nb(z.a, 4) + ' V', 14.5, i === k ? T.txt : T.gris, 'start') : txt(T, x0 + 60, y + 4, 'calibre dépassé', 14.5, T.ko, 'start')); });
      b += rond(x0 + 6, H - 14, 5, T.blur ? T.a : '#7FB2E2') + txt(T, x0 + 18, H - 9, '0,5 % de la lecture', 13, T.gris, 'start') + rond(x0 + 186, H - 14, 5, T.blur ? T.b : '#E6A57C') + txt(T, x0 + 198, H - 9, '2 digits', 13, T.gris, 'start');
      svg.innerHTML = b; var best = U < 2 ? 0 : U < 20 ? 1 : 2, u = r && r.a / Math.sqrt(3);
      dit(o, !r ? 'La tension dépasse le calibre\u00a0: l\u2019appareil n\u2019affiche rien d\u2019utile.' : '<i>u</i>(<i>U</i>) = a/√3 = <b>' + fu(u) + ' V</b>, soit ' + nb(u / r.x * 100, u / r.x < .1 ? 1 : 0) + ' % de la valeur lue. ' + (k === best ? 'C\u2019est le meilleur calibre pour cette tension.' : 'Un calibre plus petit ferait mieux.'));
      if (r && k === 0 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { k = +b.getAttribute('data-k'); actif(el, 'k', k); dessin(); }); actif(el, 'k', 2);
    regle(el, T, function (c, x) { U = x; dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- composer deux incertitudes : le triangle rectangle ---------- */
  In.compo = function (el, T) {
    var a = 3, c = 9, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Un triangle rectangle dont les côtés sont les incertitudes relatives', curseur('distance', 'a', 0, 10, 3, .1, 'incertitude relative sur la distance, en pourcent') + curseur('durée', 'c', 0, 10, 9, .1, 'incertitude relative sur la durée, en pourcent'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 300 : 330; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var k = L ? 25 : 20, x = L ? 40 : 62, y = L ? 262 : 262, h = Math.sqrt(a * a + c * c), b = '', X = x + c * k, Y = y - a * k, m = Math.max(a, c), p = Math.min(a, c);
      b += trait(x, y, X, y, T.b, T.epd * 1.7) + trait(X, y, X, Y, T.a, T.epd * 1.7); if (a > .6 && c > .6) { b += chem('M' + f1(X - 11) + ' ' + y + 'v-11h11', 'none', T.gris, T.ep); }
      b += fleche(x, y, X, Y, T.vif, T.epd * 1.6) + txt(T, (x + X) / 2, y + 24, 'durée\u00a0: ' + nb(c, 1) + ' %', 16, T.b) + txt(T, X + 12, (y + Y) / 2 + 5, (L ? 'distance\u00a0: ' : '') + nb(a, 1) + ' %', 16, T.a, 'start') + txt(T, L ? 470 : 20, L ? 60 : 26, 'vitesse\u00a0: ' + nb(h, 1) + ' %', T.blur ? 24 : 21, T.vif, 'start') + txt(T, L ? 470 : 20, L ? 88 : 50, 'et non ' + nb(a, 1) + ' + ' + nb(c, 1) + ' = ' + nb(a + c, 1) + ' %', 15, T.gris, 'start');
      if (L) { b += txt(T, 470, 136, 'v = d / Δt', T.blur ? 20 : 17, T.txt, 'start'); }
      svg.innerHTML = b;
      dit(o, m === 0 ? 'Deux mesures parfaites\u00a0: cela n\u2019existe pas.' : m > 2 * p ? '<b>La ' + (c > a ? 'durée' : 'distance') + ' domine.</b> Rendre l\u2019autre mesure parfaite ne ferait passer que de ' + nb(h, 1) + ' à ' + nb(m, 1) + ' %.' : 'Les deux mesures pèsent autant ou presque\u00a0: il faut améliorer les deux.');
      if (!vu && m > 3 * p) { vu = 1; if (T.suite) { T.suite(); } }
    }
    regle(el, T, function (q, x) { if (q === 'a') { a = x; } else { c = x; } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- comparer à une référence ---------- */
  In.zscore = function (el, T) {
    var m = 9.42, u = .25, L, W, H, o = { der: '' }, vu = 0, REF = 9.81;
    montage(el, T, '', 'Valeur mesurée, incertitude-type et valeur de référence sur un axe', curseur('valeur mesurée', 'm', 8.8, 10.8, 9.42, .01, 'valeur mesurée de g') + curseur('incertitude-type', 'u', .02, .4, .25, .01, 'incertitude-type sur g'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 250 : 250; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var a = 8.6, z = 11, x0 = 20, x1 = W - 40, y = 196, X = function (v) { return x0 + (v - a) / (z - a) * (x1 - x0); }, b = '', i, Z = Math.abs(m - REF) / u, C = function (v) { return Math.max(x0, Math.min(x1, X(v))); }, d = '';
      (T.blur ? [[2, .16], [1, .3]] : [[2, .09], [1, .16]]).forEach(function (q) { b += bande(C(m - q[0] * u), 60, C(m + q[0] * u) - C(m - q[0] * u), y - 60, T.a, q[1]); });
      for (i = -40; i <= 40; i++) { var t = i / 10; if (X(m + t * u) > x0 && X(m + t * u) < x1) { d += (d ? 'L' : 'M') + f1(X(m + t * u)) + ' ' + f1(y - 118 * Math.exp(-t * t / 2)); } }
      b += chem(d, 'none', T.a, T.epd) + axe(T, x0, x1, y, a, z, .4, 1, L ? 'm/s²' : '') + trait(X(m), 60, X(m), y, T.a, T.eps) + txt(T, X(m), 50, L ? 'mesure' : 'mesure', 15, T.a);
      b += trait(X(REF), 24, X(REF), y, T.imp, T.epd) + txt(T, X(REF), 16, 'référence\u00a0: 9,81', 15, T.blur ? '#ff9a8c' : T.imp); if (Z > .15) { b += fleche(X(m), 120, X(REF), 120, T.vif, T.eps * 1.2); }
      b += txt(T, W / 2, H - 8, 'z = |' + nb(m, 2) + ' − 9,81| / ' + nb(u, 2) + ' = ' + nb(Z, 1), 18, T.vif); svg.innerHTML = b;
      dit(o, Z <= 2 ? (u > .3 ? '<b>Compatible</b>, mais l\u2019incertitude est si grande que presque tout le serait.' : 'z ≤ 2\u00a0: la mesure est <b>compatible</b> avec la référence.') : Z < 5 ? 'z &gt; 2\u00a0: <b>pas compatible</b>. Erreur systématique\u00a0? Incertitude sous-estimée\u00a0?' : 'z &gt; 5\u00a0: <b>le hasard ne peut plus l\u2019expliquer.</b> Quelque chose a été oublié.');
      if (Z > 2 && u < .25 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    regle(el, T, function (c, x) { if (c === 'm') { m = x; } else { u = x; } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- la dispersion des moyennes ---------- */
  In.moyennes = function (el, T) {
    var NN = [1, 4, 16, 100], q = 1, S = [], MO = [], L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '<span class="in-nom">mesures par série\u00a0:</span>' + choixDe(T, 'n', NN), 'En haut, une série de mesures et sa moyenne ; en bas, les moyennes de toutes les séries', bouton(T.go, 'data-p="1"', 'Une série') + bouton(T.go, 'data-p="500"', '500 séries') + bouton(T.bt, 'data-p="0"', 'Effacer'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 310 : 310; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var x0 = 20, x1 = W - 20, X = function (v) { return x0 + (v - 65) / 30 * (x1 - x0); }, b = '', y1 = 84, y2 = H - 34, n = NN[q], r = bilan(S), R = bilan(MO), h = [], k, M = 5, B = 90;
      b += txt(T, x0, 16, 'une série de ' + n + ' mesure' + (n > 1 ? 's' : ''), 14, T.gris, 'start') + bande(X(67), 46, X(93) - X(67), y1 - 46, T.a, .16) + trait(x0, y1, x1, y1, T.txt, T.eps);
      S.forEach(function (v, i) { b += rond(X(v), y1 - 9 - (i * 7 % 4) * (n > 4 ? 7 : 0), n > 16 ? 3.4 : 5.5, T.a, T.sombre, T.ep * .7); }); if (r.n) { b += trianglev(X(r.m), y1 + 3, 9, T.b); }
      b += txt(T, x0, 130, 'les moyennes de ' + (MO.length || '') + ' séries', 14, T.gris, 'start') + axe(T, x0, x1, y2, 65, 95, L ? 5 : 10, 0);
      for (k = 0; k < B; k++) { h.push(0); } MO.forEach(function (v) { k = Math.floor((v - 65) / 30 * B); h[k]++; M = Math.max(M, h[k]); });
      if (R.n > 20) { b += bande(X(R.m - R.s), 142, X(R.m + R.s) - X(R.m - R.s), y2 - 142, T.b, .25); }
      h.forEach(function (c, k) { if (c) { b += boite(X(65 + k * 30 / B), y2 - 118 * c / M, (x1 - x0) / B - .6, 118 * c / M, T.b, T.sombre, T.ep * .4); } });
      if (R.n > 20) { b += txt(T, x1, 130, 'écart-type ' + nb(R.s, 2), 16, T.b, 'end'); } svg.innerHTML = b;
      dit(o, R.n <= 20 ? 'Chaque mesure tombe n\u2019importe où entre 67 et 93, avec un écart-type <i>s</i> = 7,5.' : n === 1 ? 'Une seule mesure par série\u00a0: les «\u00a0moyennes\u00a0» sont aussi dispersées que les mesures.' : 'Avec ' + n + ' mesures par série, l\u2019écart-type des moyennes est divisé par ' + nb(7.506 / R.s, 1) + '. <b>√' + n + ' = ' + Math.sqrt(n) + '.</b>');
      if (n > 1 && R.n > 400 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-n')) { q = +b.getAttribute('data-n'); actif(el, 'n', q); S = []; MO = []; dessin(); return; } var p = +b.getAttribute('data-p'), i, m; if (!p) { S = []; MO = []; } while (p-- > 0 && MO.length < 5000) { S = []; m = 0; for (i = 0; i < NN[q]; i++) { S.push(67 + 26 * Math.random()); m += S[i] / NN[q]; } MO.push(m); } dessin(); });
    actif(el, 'n', 1); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- additionner n erreurs indépendantes : la spirale de Théodore ---------- */
  In.spirale = function (el, T) {
    var n = 1, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Une spirale de triangles rectangles\u00a0; chaque nouveau côté mesure s, et l\u2019hypoténuse s fois racine de n', curseur('nombre de mesures', 'n', 1, 16, 1, 1, 'nombre de mesures'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 760 : 400; H = L ? 330 : 440; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var k = L ? 40 : 38, cx = L ? 196 : 206, cy = L ? 152 : 142, a = 0, b = '', i, P = [[k, 0]], q = function (p) { return f1(cx + p[0]) + ' ' + f1(cy + p[1]); }, r;
      for (i = 1; i < n; i++) { a += Math.atan(1 / Math.sqrt(i)); r = k * Math.sqrt(i + 1); P.push([r * Math.cos(a), r * Math.sin(a)]); }
      for (i = 1; i < n; i++) { b += chem('M' + q([0, 0]) + 'L' + q(P[i - 1]) + 'L' + q(P[i]) + 'Z', i % 2 ? T.fa : T.fb, T.sombre, T.ep, ' opacity="' + (T.blur ? .8 : .7) + '"'); }
      b += trait(cx, cy, cx + P[0][0], cy, T.txt, T.epd * 1.4); for (i = 1; i < n; i++) { b += trait(cx + P[i - 1][0], cy + P[i - 1][1], cx + P[i][0], cy + P[i][1], T.txt, T.epd * 1.4); }
      b += fleche(cx, cy, cx + P[n - 1][0], cy + P[n - 1][1], T.vif, T.epd * 1.7);
      var x = L ? 420 : 24, y = L ? 74 : 344, l = L ? 256 : 350, R = Math.sqrt(n);
      b += txt(T, x, y - 12, 'erreur sur la somme\u00a0: √' + n + ' × s = ' + nb(R, 2) + ' s', 15.5, T.vif, 'start') + boite(x, y, l * R / 4, L ? 20 : 14, T.vif, T.sombre, T.ep, 3) + txt(T, x, y + (L ? 74 : 42), 'erreur sur la moyenne\u00a0: s/√' + n + ' = ' + nb(1 / R, 2) + ' s', 15.5, T.b, 'start') + boite(x, y + (L ? 86 : 52), l / 4 / R, L ? 20 : 14, T.b, T.sombre, T.ep, 3); if (L) { b += txt(T, x, 224, 'La somme de ' + n + ' mesure' + (n > 1 ? 's' : '') + ' se divise par ' + n + ',', 14, T.gris, 'start') + txt(T, x, 244, 'son erreur aussi.', 14, T.gris, 'start'); }
      svg.innerHTML = b;
      dit(o, n === 1 ? 'Une mesure\u00a0: une erreur de taille <i>s</i>.' : n === 2 ? 'Deux erreurs indépendantes sont perpendiculaires\u00a0: Pythagore donne √(<i>s</i>² + <i>s</i>²) = √2 <i>s</i>.' : n === 4 ? 'Quatre mesures\u00a0: l\u2019erreur sur la somme n\u2019a que doublé. Celle sur la moyenne est <b>divisée par 2</b>.' : n === 16 ? 'Seize mesures pour une erreur <b>divisée par 4</b>. Chaque progrès coûte plus cher que le précédent.' : 'Chaque erreur s\u2019ajoute à angle droit. L\u2019hypoténuse mesure √' + n + ' × <i>s</i>.');
      if (n === 16 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    regle(el, T, function (c, x) { n = x; dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- d'où mesurer les écarts ? ---------- */
  In.centre = function (el, T) {
    var D = [3.1, 3.9, 5.2, 6.1], MU = 6, c = 8, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Quatre mesures sur un axe et la courbe de la moyenne des carrés des écarts selon le point de départ', curseur('point de départ des écarts', 'c', 1, 11, 8, .05, 'point à partir duquel on compte les écarts') + bouton(T.go, 'data-g', 'Autres mesures'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 720 : 400; H = L ? 310 : 310; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var x0 = 20, x1 = W - 20, X = function (v) { return x0 + v / 12 * (x1 - x0); }, r = bilan(D), v0 = r.q / 4, F = function (z) { return v0 + (z - r.m) * (z - r.m); }, yb = 206, Y = function (f) { return yb - f * 9; }, b = '', d = '', i, ya = 262, q = Math.abs(c - r.m) < .12, m = Math.abs(c - MU) < .12;
      for (i = 0; i <= 120; i++) { var z = i / 10; if (F(z) < 20) { d += (d ? 'L' : 'M') + f1(X(z)) + ' ' + f1(Y(F(z))); } }
      b += trait(x0, yb, x1, yb, T.gris, T.ep) + txt(T, x0, 16, 'moyenne des (écarts)²', 14, T.gris, 'start') + chem(d, 'none', T.a, T.epd) + trait(X(MU), 30, X(MU), ya + 14, T.imp, T.ep, ' stroke-dasharray="5 4"') + trait(X(r.m), Y(v0), X(r.m), ya + 14, T.ok, T.ep, ' stroke-dasharray="5 4"');
      b += rond(X(MU), Y(F(MU)), 5, T.imp) + rond(X(r.m), Y(v0), 5, T.ok);
      D.forEach(function (v, i) { var y = ya - 30 + i * 9; b += trait(X(c), y, X(v), y, T.vif, T.eps); });
      b += trait(x0, ya + 14, x1, ya + 14, T.txt, T.eps); D.forEach(function (v) { b += rond(X(v), ya + 14, 7, T.a, T.sombre, T.ep); });
      b += trait(X(c), Math.max(30, Y(F(c))), X(c), ya + 14, T.vif, T.eps) + rond(X(c), Math.max(30, Y(F(c))), 7, T.vif, T.sombre, T.ep);
      var g = Math.abs(X(MU) - X(r.m)) < (L ? 95 : 60), s = MU > r.m; b += txt(T, X(MU) + (g ? (s ? -3 : 3) : 0), ya + 40, 'μ', 18, T.blur ? '#ff9a8c' : T.imp, g ? (s ? 'start' : 'end') : 'middle') + txt(T, X(r.m) + (g ? (s ? 3 : -3) : 0), ya + 40, L ? 'moyenne des mesures' : 'moyenne', 14, T.ok, g ? (s ? 'end' : 'start') : 'middle'); svg.innerHTML = b;
      dit(o, 'Moyenne des carrés\u00a0: <b>' + nb(F(c), 2) + '</b>. ' + (q ? '<b>Le plus petit résultat possible</b> s\u2019obtient depuis la moyenne des mesures.' : m ? 'Depuis la vraie valeur μ, on trouve davantage que depuis la moyenne des mesures (' + nb(v0, 2) + ').' : 'Cherchez le point qui donne la plus petite valeur.'));
      if (q && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    regle(el, T, function (k, x) { c = x; dessin(); }); clic(el, T, function () { do { D = [0, 0, 0, 0].map(function () { return bornes(MU + 1.8 * alea(), 1, 11); }).sort(function (a, b) { return a - b; }); } while (Math.abs(bilan(D).m - MU) < .5); dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- population et échantillons ---------- */
  In.population = function (el, T) {
    var P = [], NN = [2, 3, 5, 10], q = 0, E = [], K = 0, S0 = 0, L, W, H, o = { der: '' }, vu = 0, V = 0, G = [0, 0], g = 0;
    montage(el, T, '<span class="in-nom">taille de l\u2019échantillon\u00a0:</span>' + choixDe(T, 'n', NN), 'Cinquante points dans un plan, un échantillon tiré au hasard, et deux estimations de la variance', bouton(T.go, 'data-p="1"', 'Un échantillon') + bouton(T.go, 'data-p="2000"', '2000 échantillons') + bouton(T.bt, 'data-p="0"', 'Effacer'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    (function () { var s = 7, i; function a() { s = s * 16807 % 2147483647; return s / 2147483647; } for (i = 0; i < 50; i++) { P.push([.05 + .9 * a(), .06 + .88 * a()]); } P.forEach(function (p) { G[0] += p[0] / 50; G[1] += p[1] / 50; }); P.forEach(function (p) { V += (Math.pow(p[0] - G[0], 2) + Math.pow(p[1] - G[1], 2)) / 50; }); }());
    function tire() { var n = NN[q], m = [0, 0], v = 0; E = []; for (var i = 0; i < n; i++) { E.push(Math.floor(50 * Math.random())); } E.forEach(function (k) { m[0] += P[k][0] / n; m[1] += P[k][1] / n; }); E.forEach(function (k) { v += (Math.pow(P[k][0] - m[0], 2) + Math.pow(P[k][1] - m[1], 2)) / n; }); K++; S0 += v; g = m; }
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 300 : 440; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var c = L ? 280 : 270, x = L ? 10 : 65, y = 10, b = boite(x, y, c, c, T.creux, T.gris, T.ep, 8), X = function (p) { return x + p[0] * c; }, Y = function (p) { return y + p[1] * c; }, n = NN[q];
      if (E.length) { E.forEach(function (k) { b += trait(X(g), Y(g), X(P[k]), Y(P[k]), T.vif, T.ep); }); }
      P.forEach(function (p, i) { var e = E.indexOf(i) >= 0; b += rond(X(p), Y(p), e ? 6 : 3.4, e ? T.vif : T.gris, e ? T.sombre : null, T.ep); });
      b += croix(X(G), Y(G), 7, T.imp, T.epd); if (E.length) { b += rond(X(g), Y(g), 5, T.ok, T.sombre, T.ep); }
      var x0 = L ? 330 : 20, y0 = L ? 60 : 320, l = L ? 380 : 356, k = l / (V * 1.25), m = K ? S0 / K : 0; b += trait(x0 + V * k, y0 - 16, x0 + V * k, y0 + (L ? 150 : 100), T.imp, T.eps, ' stroke-dasharray="6 5"') + txt(T, x0 + V * k, y0 - 24, 'variance vraie', 14, T.blur ? '#ff9a8c' : T.imp);
      [['on divise par n', m, T.a], ['on divise par n − 1', m * n / (n - 1), T.ok]].forEach(function (z, i) { var yy = y0 + i * (L ? 80 : 54); b += txt(T, x0, yy + 6, z[0], 15, T.txt, 'start') + boite(x0, yy + 14, Math.min(l + 10, z[1] * k), L ? 30 : 20, z[2], T.sombre, T.ep, 3) + (K ? txt(T, x0 + 8, yy + (L ? 35 : 29), nb(100 * z[1] / V, 0) + ' %', 14, T.surno, 'start') : ''); });
      b += txt(T, x0, L ? 236 : 436, K ? 'moyenne sur ' + nb(K, 0) + ' échantillon' + (K > 1 ? 's' : '') : '', 14, T.gris, 'start'); if (L) { b += croix(x0 + 6, 262, 5, T.imp, T.epd) + txt(T, x0 + 18, 267, 'centre de tous les points', 13, T.gris, 'start') + rond(x0 + 198, 262, 5, T.ok, T.sombre, T.ep) + txt(T, x0 + 210, 267, 'centre de l\u2019échantillon', 13, T.gris, 'start'); }
      svg.innerHTML = b;
      dit(o, !K ? 'On ne connaît que quelques points, tirés au hasard. Que devine-t-on de la dispersion de tous\u00a0?' : K < 200 ? 'Le centre de l\u2019échantillon est toujours <b>au milieu de ses points</b>\u00a0: les écarts paraissent trop petits.' : 'En divisant par <i>n</i> = ' + n + ', on trouve en moyenne ' + nb(100 * m / V, 0) + ' % de la variance vraie. <b>(<i>n</i> − 1)/<i>n</i> = ' + nb(100 * (n - 1) / n, 0) + ' %.</b>');
      if (K > 1000 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-n')) { q = +b.getAttribute('data-n'); actif(el, 'n', q); K = 0; S0 = 0; E = []; } else { var p = +b.getAttribute('data-p'); if (!p) { K = 0; S0 = 0; E = []; } while (p-- > 0) { tire(); } } dessin(); });
    actif(el, 'n', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- des intervalles et une référence ---------- */
  In.intervalles = function (el, T) {
    var NN = [2, 5, 10, 100], q = 2, w = 1, cache = 0, S = [], tot = 0, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '<div class="in-deux"><span class="in-nom">mesures par série\u00a0:</span>' + choixDe(T, 'n', NN) + choixDe(T, 'w', ['± u', '± 2u']) + '</div>', 'Cinquante résultats avec leur intervalle, et la valeur de référence', bouton(T.go, 'data-g="1"', '50 séries') + bouton(T.go, 'data-g="20"', '1000 séries') + bouton(T.bt, 'data-h', 'Cacher la référence'));
    var svg = $(el, 'svg'), bons = [0, 0]; o.msg = $(el, '.le-m');
    function dedans(s) { return Math.abs(s[0]) <= w * s[1]; }
    function serie() { S = []; for (var i = 0; i < 50; i++) { var D = [], k; for (k = 0; k < NN[q]; k++) { D.push(alea()); } var r = bilan(D), s = [r.m, r.s / Math.sqrt(r.n)]; S.push(s); tot++; if (Math.abs(s[0]) <= s[1]) { bons[0]++; } if (Math.abs(s[0]) <= 2 * s[1]) { bons[1]++; } } }
    function dessin() {
      L = estLarge(el); W = L ? 760 : 400; H = L ? 270 : 280; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var y = H / 2, k = (L ? 52 : 52) * Math.sqrt(NN[q]) / (q ? 1 : 1.5), b = '', c = 0; if (!cache) { b += trait(6, y, W - 6, y, T.imp, T.epd); }
      S.forEach(function (s, i) { var x = 12 + (i + .5) * (W - 24) / 50, d = dedans(s), z = cache ? T.gris : d ? T.ok : T.ko; if (d) { c++; } b += trait(x, bornes(y - k * (s[0] + w * s[1]), 4, H - 4), x, bornes(y - k * (s[0] - w * s[1]), 4, H - 4), z, L ? 5 : 3.4) + rond(x, bornes(y - k * s[0], 4, H - 4), L ? 4 : 2.8, T.txt); });
      if (!cache) { b += txt(T, W - 8, y - 8, S.length ? '' : 'valeur de référence', 15, T.blur ? '#ff9a8c' : T.imp, 'end'); } svg.innerHTML = b;
      dit(o, !S.length ? 'Chaque trait vertical sera un résultat\u00a0: la moyenne d\u2019une série et son intervalle.' : cache ? '<b>Voilà ce que l\u2019on a vraiment.</b> Rien ne distingue les bons intervalles des mauvais.' : 'Sur l\u2019image\u00a0: ' + c + ' intervalles sur 50 contiennent la référence. Sur ' + nb(tot, 0) + ' séries\u00a0: <b>' + nb(100 * bons[w - 1] / tot, tot > 900 ? 1 : 0) + ' %</b>.');
      if (tot > 900 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-n')) { q = +b.getAttribute('data-n'); actif(el, 'n', q); S = []; tot = 0; bons = [0, 0]; serie(); } else if (b.hasAttribute('data-w')) { w = 1 + +b.getAttribute('data-w'); actif(el, 'w', w - 1); } else if (b.hasAttribute('data-h')) { cache = 1 - cache; b.textContent = cache ? 'Montrer la référence' : 'Cacher la référence'; } else { var p = +b.getAttribute('data-g'); while (p-- > 0) { serie(); } } dessin(); });
    actif(el, 'n', 2); actif(el, 'w', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- compter les grains de riz d'un tas ---------- */
  In.grains = function (el, T) {
    var MG = .0192, TAS = 435.5, k = 10, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Une balance au dixième de gramme, des grains comptés et l\u2019estimation du nombre de grains du tas', curseur('grains comptés et pesés', 'p', 0, 100, 11, 1, 'nombre de grains comptés'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 290 : 400; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var m = Math.round(k * MG * 10) / 10, lo = TAS * k / (m + .05), hi = TAS * k / (m - .05), e = TAS * k / m, b = '', i, s = 11, a = function () { s = s * 16807 % 2147483647; return s / 2147483647; }, cx = L ? 160 : 200, by = 190;
      b += boite(cx - 120, by, 240, 12, T.metal, T.sombre, T.ep, 4) + boite(cx - 104, by + 12, 208, 56, T.blur ? '#fff8e8' : '#EEF2F7', T.sombre, T.eps, 8) + boite(cx - 58, by + 22, 116, 36, T.blur ? '#cfe3c4' : '#E3EDDC', T.sombre, T.ep, 4) + '<text x="' + (cx + 46) + '" y="' + (by + 49) + '" font-size="25" fill="#17242b" text-anchor="end" font-family="DejaVu Sans Mono, Consolas, monospace" font-weight="700">' + nb(m, 1) + ' g</text>';
      var n = Math.min(k, 420), l = Math.min(100, 18 + 5.2 * Math.sqrt(n) * 1.1); for (i = 0; i < n; i++) { var u = a() * 2 - 1, h = a() * a() * (1 - u * u) * l * .95, r = a() * 180; b += '<ellipse cx="' + f1(cx + u * l) + '" cy="' + f1(by - 3 - h) + '" rx="6" ry="2.3" transform="rotate(' + f1((r - 90) * .5) + ' ' + f1(cx + u * l) + ' ' + f1(by - 3 - h) + ')" fill="' + (T.blur ? '#fff8e8' : '#fff') + '" stroke="' + (T.blur ? '#17242b' : '#B98A1C') + '" stroke-width=".9"/>'; }
      b += txt(T, cx, 20, k + ' grains', 17, T.txt);
      var x0 = L ? 340 : 20, x1 = W - 20, y = L ? 176 : 336, X = function (v) { return x0 + bornes((v - 13000) / 25000, 0, 1) * (x1 - x0); }; b += txt(T, x0, y - 110 + (L ? 0 : 60), 'grains dans le tas de 435,5 g', 14, T.gris, 'start') + (L ? txt(T, x0, y - 80, k + ' × 435,5 / ' + nb(m, 1), 16, T.txt, 'start') : '') + bande(X(lo), y - 34, Math.max(2, X(hi) - X(lo)), 34, T.b, .5) + trait(X(e), y - 40, X(e), y, T.vif, T.epd);
      [15000, 20000, 25000, 30000, 35000].slice(0, L ? 5 : 4).forEach(function (v) { b += trait(X(v), y, X(v), y + 6, T.txt, T.ep) + txt(T, X(v), y + 22, nb(v, 0), 13, T.gris); }); b += trait(x0, y, x1, y, T.txt, T.eps);
      var p = m < 1 ? 1 : m < 10 ? 2 : 3, d = Math.pow(10, 5 - p), z = Math.round(e / d) * d; b += txt(T, x0, y + (L ? 66 : 54), 'pesée\u00a0: ' + p + ' chiffre' + (p > 1 ? 's' : '') + ' significatif' + (p > 1 ? 's' : '') + '\u00a0→ ' + nb(z / 1e4, p - 1) + ' × 10⁴', 16, T.vif, 'start');
      svg.innerHTML = b;
      dit(o, 'La balance arrondit au dixième\u00a0: la masse réelle est entre ' + nb(m - .05, 2) + ' et ' + nb(m + .05, 2) + ' g. Le tas contient entre <b>' + nb(lo, 0) + '</b> et <b>' + nb(hi, 0) + '</b> grains.');
      if (k > 500 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    regle(el, T, function (c, x) { k = Math.round(8 * Math.pow(65.2, x / 100)); if (x === 11) { k = 10; } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- une aire dont les côtés sont mal connus ---------- */
  In.aire = function (el, T) {
    var A = [[5, 0], [5.2, 1], [5.23, 2], [5.235, 3]], B = [[3, 0], [2.7, 1], [2.73, 2], [2.728, 3]], a = 2, c = 1, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Un rectangle dont les côtés sont connus avec un nombre fini de chiffres', '<div class="in-deux"><span class="in-nom">longueur (cm)</span>' + choixDe(T, 'a', A.map(function (x) { return nb(x[0], x[1]); })) + '</div><div class="in-deux"><span class="in-nom">largeur (cm)</span>' + choixDe(T, 'c', B.map(function (x) { return nb(x[0], x[1]); })) + '</div>');
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 250 : 360; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var k = L ? 62 : 60, x = L ? 20 : 20, y = 24, x_ = A[a], y_ = B[c], da = .5 * Math.pow(10, -x_[1]), dc = .5 * Math.pow(10, -y_[1]), lo = (x_[0] - da) * (y_[0] - dc), hi = (x_[0] + da) * (y_[0] + dc), b = '', p = Math.min(a, c) + 1, e = Math.floor(Math.log10(x_[0] * y_[0])), P = x_[0] * y_[0], d = p - 1 - e;
      b += boite(x, y, (x_[0] + da) * k, (y_[0] + dc) * k, T.fb, T.b, T.ep) + boite(x, y, (x_[0] - da) * k, (y_[0] - dc) * k, T.fa, T.a, T.ep) + txt(T, x + x_[0] * k / 2, y - 8, nb(x_[0], x_[1]) + ' cm', 15, T.txt) + txt(T, x + (x_[0] - da) * k / 2, y + (y_[0] - dc) * k / 2 + 5, 'aire certaine', 14.5, T.sombre);
      var z = L ? 420 : 20, q = L ? 50 : 246, r = Math.round(P * Math.pow(10, d)) / Math.pow(10, d); b += txt(T, z, q, 'au moins ' + nb(lo, 2) + ' cm²', 17, T.a, 'start') + txt(T, z, q + 28, 'au plus ' + nb(hi, 2) + ' cm²', 17, T.b, 'start') + txt(T, z, q + 68, nb(x_[0], x_[1]) + ' × ' + nb(y_[0], y_[1]) + ' = ' + nb(P, x_[1] + y_[1]), 16, T.gris, 'start') + txt(T, z, q + 98, '→ ' + (d < 0 ? nb(r / Math.pow(10, e), p - 1) + ' × 10¹' : nb(r, d)) + ' cm²', 22, T.vif, 'start');
      svg.innerHTML = b;
      dit(o, a === c ? 'Les deux côtés sont connus avec ' + p + ' chiffre' + (p > 1 ? 's' : '') + ' significatif' + (p > 1 ? 's' : '') + '\u00a0: le résultat aussi.' : 'Le côté le moins bien connu fait presque toute la bande orange. <b>Affiner l\u2019autre ne servirait à rien.</b>');
      if (a !== c && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-a')) { a = +b.getAttribute('data-a'); actif(el, 'a', a); } else { c = +b.getAttribute('data-c'); actif(el, 'c', c); } dessin(); }); actif(el, 'a', 2); actif(el, 'c', 1);
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', cp: '#ff6a5c', cm: '#5fb4ff', ch: '#dcc0ff', fch: '#8a5fd0', u: '#9be86a', mas: '#ffd84d', tmas: '#17242b', gaz: '#8fd0ff', gz2: '#ff9a8c', eau: '#4aa6f0', huile: '#e9c95a', miel: '#e08a2c', merc: '#b8c4cc', air: '#ffffff14', joi: '#17242b', mer: '#5fb4ff', ter2: '#8fd36a', cC: '#2f3d45', cH: '#fff8e8', cO: '#ff6a5c', cT: '#17242b', fl1: '#ffd84d', fl2: '#ff8a3c', fl3: '#5fb4ff', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['chrono', 'cible', 'releve', 'arrondi', 'multimetre', 'compo', 'zscore', 'moyennes', 'spirale', 'centre', 'population', 'intervalles', 'grains', 'aire'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'in-w', 'in-' + nom); T.zt = 1.1; inst.s.a = In[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
