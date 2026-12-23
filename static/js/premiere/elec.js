/*
 * Présentation « Énergie électrique » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "elec" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   debit       porteurs de charge qui traversent une section : métal ou solution
 *   pile        montage et caractéristique d'une source : mesures, puis modèle
 *   bilan       répartition de la puissance entre lampes et résistance interne
 *   joule       deux conducteurs ohmiques en série ou en dérivation
 *   chaine      cent joules à travers une chaîne de convertisseurs
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/elec.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Énergie électrique : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var El = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  /* ---------- briques de circuit ---------- */
  function it(T, x, y, s, z, c, a) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z * (T.zt || 1)) + '" fill="' + c + '" text-anchor="' + (a || 'middle') + '" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + s + '</text>'; }
  function fil(T, P, c) { return '<path d="M' + P.map(function (p) { return f1(p[0]) + ' ' + f1(p[1]); }).join('L') + '" fill="none" stroke="' + (c || T.courbe) + '" stroke-width="' + T.epd + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function lampe(T, x, y, r, k) { var q = r * .707, h = ''; if (k > 0) { h = '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r * (1.15 + 1.1 * Math.min(1, k))) + '" fill="' + T.fl1 + '" opacity="' + (.16 + .34 * Math.min(1, k)).toFixed(2) + '"/>'; } return h + rond(x, y, r, k > .02 ? T.fl1 : T.blur ? T.fond : '#fff', T.courbe, T.eps) + trait(x - q, y - q, x + q, y + q, T.blur && k > .02 ? T.surno : T.courbe, T.eps) + trait(x - q, y + q, x + q, y - q, T.blur && k > .02 ? T.surno : T.courbe, T.eps); }
  function resis(T, x, y, w, h, f) { return boite(x - w / 2, y - h / 2, w, h, f || (T.blur ? T.fond : '#fff'), T.b, T.eps, 2); }
  function appareil(T, x, y, l, c) { return rond(x, y, 17, T.blur ? T.fond : '#fff', c, T.eps) + txt(T, x, y + 6, l, 16, c); }
  function ideal(T, x, y, v) { var a = v ? [x, y - 17, x, y + 17] : [x - 17, y, x + 17, y]; return rond(x, y, 17, T.blur ? T.fond : '#fff', T.u, T.eps) + trait(a[0], a[1], a[2], a[3], T.u, T.eps); }
  function watt(x) { return dec(x, x < 10 ? 1 : 0) + ' W'; }

  /* ---------- compter les charges qui traversent une section ---------- */
  El.debit = function (el, T) {
    var I = 1, mode = 0, t = 0, n = [0, 0], D = [], L, W, H, der = '', X0, X1, xs, y0 = 46, y1 = 176, rendu = 0;
    el.innerHTML = choixDe(T, 'm', ['fil métallique', 'solution ionique']) + '<svg class="le-svg el-large" role="img" aria-label="Porteurs de charge qui traversent une section d\u2019un conducteur"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>intensité</span><input type="range" min="2" max="20" value="10" step="1" data-prevent-swipe aria-label="intensité du courant"></label>' + bouton(T.go, 'data-z="1"', 'Remettre à zéro') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function sem() { var N = 48, i, o = [], j, k; for (i = 0; i < N; i++) { o.push(i); } for (i = N - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); k = o[i]; o[i] = o[j]; o[j] = k; } D = []; for (i = 0; i < N; i++) { D.push({ u: (i + Math.random() * .98) / N, y: .05 + .9 * (o[i] + Math.random()) / N, p: Math.random() * 6.3, s: mode && i % 2 ? 1 : -1 }); } t = 0; n = [0, 0]; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 300 : 330; X0 = 10; X1 = W - 10; xs = W / 2; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', q = (n[0] + n[1]) * .16, A = '#5fb4ff', R = '#ff8f7d', c = L ? [90, 260, 430, 610] : [100, 300, 100, 300];
      b += boite(X0, y0, X1 - X0, y1 - y0, mode ? (T.blur ? T.eauf : '#EAF4FC') : (T.blur ? '#ffffff1f' : '#F6EDE4'), T.vtr, T.ep, 14);
      if (!mode) { for (var i = 0; i < (L ? 14 : 8); i++) { for (var j = 0; j < 3; j++) { b += rond(X0 + 28 + i * (L ? 48 : 47), y0 + 26 + j * 40, 9, T.blur ? '#ffffff26' : '#EBD9C6'); } } }
      D.forEach(function (d) { var x = X0 + 8 + d.u * (X1 - X0 - 16) + (mode ? 0 : 4 * Math.sin(d.p * 3 + t * 9)), y = y0 + 10 + d.y * (y1 - y0 - 20) + 4 * Math.sin(d.p + t * 7), f = d.s > 0 ? (T.blur ? R : '#D63B3B') : (T.blur ? A : '#1F78C8'), k = T.blur ? '#17242b' : '#fff'; b += rond(x, y, 7, f) + trait(x - 3.4, y, x + 3.4, y, k, 1.6) + (d.s > 0 ? trait(x, y - 3.4, x, y + 3.4, k, 1.6) : ''); });
      b += trait(xs, y0 - 12, xs, y1 + 12, T.ch, T.epd, ' stroke-dasharray="6 5"') + txt(T, xs + 10, y1 + 24, 'section S', 14, T.ch, 'start') + fleche(L ? 60 : 40, 24, L ? 150 : 110, 24, T.imp, T.epd) + it(T, L ? 168 : 126, 30, 'I', 20, T.imp);
      [['durée', dec(t, 1) + ' s', T.txt], ['charge passée', dec(q, 1) + ' C', T.ch], ['charge / durée', t > .8 ? dec(q / t, 1) + ' A' : '\u2026', T.imp], [mode ? 'cations et anions' : 'électrons', mode ? n[1] + ' et ' + n[0] : n[0] + ' \u00d7 10\u00b9\u2078', T.a]].forEach(function (z, i) { var y = L ? 238 : i < 2 ? 230 : 290; b += txt(T, c[i], y, z[0], 14, T.gris) + txt(T, c[i], y + 27, z[1], 20, z[2]); });
      svg.innerHTML = b;
      var g = mode ? 'Les cations vont dans le sens du courant, les anions en sens inverse. Leurs effets <b>s\u2019ajoutent</b>.' : 'Les électrons avancent <b>en sens inverse</b> du courant. Un disque bleu représente 10<sup>18</sup> électrons, soit 0,16&nbsp;C.'; if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (estLarge(el) !== L) { dessin(); } t += dt; var v = I / .16 / D.length * dt; D.forEach(function (d) { var a = d.u; d.u += d.s * v; if ((a - .5) * (d.u - .5) < 0 || (a !== .5 && d.u === .5)) { n[d.s > 0 ? 1 : 0]++; } if (d.u > 1) { d.u -= 1; } if (d.u < 0) { d.u += 1; } }); rendu += dt; if (rendu > .03) { rendu = 0; dessin(); } return true; }
    $(el, 'input').addEventListener('input', function (e) { I = e.target.value / 10; t = 0; n = [0, 0]; if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-m')) { mode = +b.getAttribute('data-m'); actif(el, 'm', mode); sem(); if (mode && T.suite) { T.suite(); } } if (b.hasAttribute('data-z')) { t = 0; n = [0, 0]; } if (T.reveil) { T.reveil(); } });
    sem(); actif(el, 'm', 0); dessin(); return { pas: pas, etat: function () { return 'q/t ' + ((n[0] + n[1]) * .16 / t).toFixed(2) + ' I ' + I; } };
  };

  /* ---------- caractéristique d'une source réelle ---------- */
  El.pile = function (el, T) {
    var G = [{ E: 4.5, r: 1.2 }, { E: 4.2, r: 5.5 }, { E: 4.5, r: 0.02 }], k = 0, R = 60, P = [], mod = 0, L, W, H, der = '', a = 0;
    var B = [100, 60, 40, 30, 22, 17, 13, 10, 8, 6, 5];
    el.innerHTML = choixDe(T, 'g', ['pile neuve', 'pile usée', 'alimentation de labo']) + '<svg class="le-svg el-large" role="img" aria-label="Montage et caractéristique tension intensité d\u2019un générateur"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>diminuer <i>R</i></span><input type="range" min="0" max="10" value="1" step="1" data-prevent-swipe aria-label="résistance du rhéostat"></label></div><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Noter la mesure') + bouton(T.bt, 'data-n="2"', 'Modéliser') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), cur = $(el, 'input');
    function mes() { var I = G[k].E / (R + G[k].r); return [I, G[k].E - G[k].r * I]; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 330 : 580; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var m = mes(), b = '', x0 = L ? 40 : 66, x1 = x0 + 250, yh = 104, yb = 288, xm = (x0 + x1) / 2, gx = L ? 392 : 58, gy = L ? 280 : 542, gw = L ? 286 : 320, gh = L ? 226 : 190, XI = function (i) { return gx + i / .9 * gw; }, YU = function (u) { return gy - u / 5 * gh; };
      b += fil(T, [[xm - 14, yh], [x0, yh], [x0, yb], [x1, yb], [x1, yh], [xm + 14, yh]]) + fil(T, [[xm - 62, yh], [xm - 62, 40], [xm + 62, 40], [xm + 62, yh]]) + rond(xm - 62, yh, 3.4, T.courbe) + rond(xm + 62, yh, 3.4, T.courbe);
      b += trait(xm - 7, yh - 12, xm - 7, yh + 12, T.u, T.epd * 1.9) + trait(xm + 7, yh - 24, xm + 7, yh + 24, T.u, T.epd) + trait(xm - 14, yh, xm - 7, yh, T.courbe, T.epd) + trait(xm + 7, yh, xm + 14, yh, T.courbe, T.epd) + txt(T, xm - 24, yh - 10, '\u2212', 17, T.txt) + txt(T, xm + 25, yh - 10, '+', 17, T.txt);
      b += appareil(T, xm, 40, 'V', T.u) + appareil(T, x0, (yh + yb) / 2, 'A', T.imp) + txt(T, xm, 14, dec(m[1], 2) + ' V', 17, T.u) + txt(T, x0 + 26, (yh + yb) / 2 + 6, dec(m[0], 2) + ' A', 17, T.imp, 'start');
      b += resis(T, xm, yb, 70, 26) + fleche(xm - 34, yb + 28, xm + 34, yb - 30, T.b, T.eps) + it(T, xm + 50, yb - 22, 'R', 18, T.b, 'start') + txt(T, xm + 64, yb - 22, '= ' + R + ' \u03a9', 15, T.b, 'start') + fleche(x1, yh + 60, x1, yh + 96, T.imp, T.epd * 1.2) + it(T, x1 - 16, yh + 84, 'I', 19, T.imp);
      [0, 1, 2, 3, 4, 5].forEach(function (u) { b += trait(gx, YU(u), gx + gw, YU(u), T.blur ? '#ffffff22' : T.bord, 1) + txt(T, gx - 9, YU(u) + 5, u, 13, T.gris, 'end'); }); [0, .2, .4, .6, .8].forEach(function (i) { b += txt(T, XI(i), gy + 20, dec(i, i ? 1 : 0), 13, T.gris); });
      b += fleche(gx, gy, gx, gy - gh - 22, T.trait, T.eps) + fleche(gx, gy, gx + gw + 10, gy, T.trait, T.eps) + txt(T, gx + 8, gy - gh - 12, 'U (V)', 14, T.u, 'start') + txt(T, gx + gw + 8, gy - 10, 'I (A)', 14, T.imp, 'end');
      if (mod) { var f = aj(), i2 = Math.min(.86, f[0] / Math.max(f[1], .01)) * doux(a); b += trait(XI(0), YU(f[0]), XI(i2), YU(f[0] - f[1] * i2), T.ch, T.epd) + rond(XI(0), YU(f[0]), 6, 'none', T.ch, T.eps) + (a > .95 ? it(T, gx + 16, YU(f[0]) - 12, 'E = ' + dec(f[0], 1) + ' V', 17, T.ch, 'start') + txt(T, XI(.86), YU(f[0] - f[1] * .43) + (f[1] < 3 ? 40 : -34), f[1] < .1 ? 'pente nulle' : 'pente : \u2212' + dec(f[1], 1) + ' \u03a9', 15, T.ch, 'end') : ''); }
      P.forEach(function (p) { b += trait(XI(p[0]) - 6, YU(p[1]), XI(p[0]) + 6, YU(p[1]), T.txt, T.epd) + trait(XI(p[0]), YU(p[1]) - 6, XI(p[0]), YU(p[1]) + 6, T.txt, T.epd); });
      b += rond(XI(m[0]), YU(m[1]), 5.5, T.a, T.cT, T.ep); svg.innerHTML = b;
      var f2 = P.length > 1 ? aj() : 0, g = mod && f2 ? (f2[1] < .1 ? 'La tension ne dépend pas de l\u2019intensité&nbsp;: cette alimentation est presque <b>idéale</b>.' : '<i>U</i>&nbsp;=&nbsp;' + dec(f2[0], 1) + '&nbsp;\u2212&nbsp;' + dec(f2[1], 1) + '&nbsp;\u00d7&nbsp;<i>I</i>. ' + (k ? 'La pile usée a presque la même tension à vide, mais elle <b>s\u2019effondre dès qu\u2019on la sollicite</b>.' : 'La tension baisse quand l\u2019intensité augmente.')) : P.length < 4 ? 'Diminuez <i>R</i>&nbsp;: l\u2019intensité augmente. Notez au moins quatre mesures bien espacées (' + P.length + ' pour l\u2019instant).' : 'Les points s\u2019alignent. <b>Modélisez</b> pour lire l\u2019ordonnée à l\u2019origine et la pente.'; if (g !== der) { der = g; msg.innerHTML = g; }
      $(el, '[data-n="2"]').disabled = P.length < 4;
    }
    function aj() { var n = P.length, sx = 0, sy = 0, xx = 0, xy = 0; P.forEach(function (p) { sx += p[0]; sy += p[1]; xx += p[0] * p[0]; xy += p[0] * p[1]; }); var s = (n * xy - sx * sy) / (n * xx - sx * sx); return [(sy - s * sx) / n, -s]; }
    function pas(dt) { if (estLarge(el) !== L) { dessin(); } if (mod && a < 1) { a = Math.min(1, CALME ? 1 : a + dt * 1.4); dessin(); return true; } return false; }
    cur.addEventListener('input', function () { R = B[+cur.value]; if (k === 1) { R += 2; } dessin(); if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-g')) { k = +b.getAttribute('data-g'); P = []; mod = 0; a = 0; actif(el, 'g', k); cur.value = 1; R = 60; } if (b.getAttribute('data-n') === '1') { var m = mes(); if (!P.some(function (p) { return Math.abs(p[0] - m[0]) < 1e-6; })) { P.push(m); } } if (b.getAttribute('data-n') === '2' && P.length > 3) { mod = 1; a = 0; if (T.suite) { T.suite(); } } dessin(); if (T.reveil) { T.reveil(); } });
    actif(el, 'g', 0); dessin(); return { pas: pas, etat: function () { return P.length + ' ' + (P.length > 1 ? aj().map(function (x) { return x.toFixed(2); }) : ''); } };
  };

  /* ---------- deux conducteurs ohmiques : lequel chauffe le plus ? ---------- */
  El.joule = function (el, T) {
    var m = 0, R2 = 8, R1 = 4, U = 12, L, W, H, der = '', p = [0, 0], but = [0, 0], t = 0;
    el.innerHTML = choixDe(T, 'm', ['en dérivation', 'en série']) + '<svg class="le-svg el-large" role="img" aria-label="Deux conducteurs ohmiques branchés sur le même générateur"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>résistance <i>R</i><sub>2</sub></span><input type="range" min="2" max="16" value="8" step="1" data-prevent-swipe aria-label="résistance R2"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function cal() { var I; if (m) { I = U / (R1 + R2); but = [R1 * I * I, R2 * I * I]; } else { but = [U * U / R1, U * U / R2]; } }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 310 : 520; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', x0 = 60, x1 = L ? 400 : 350, y0 = 40, y1 = 266, xa = m ? (x0 + x1) / 2 : x0 + (x1 - x0) * .5, xb = x1, ym = 153, I = m ? U / (R1 + R2) : 0, bx = L ? 462 : 40, by = L ? 262 : 490;
      function chaud(x, y, v, w, h, q) { var k = Math.min(1, v / 60), i, s = ''; s += '<rect x="' + f1(x - w / 2 - 9) + '" y="' + f1(y - h / 2 - 9) + '" width="' + (w + 18) + '" height="' + (h + 18) + '" rx="10" fill="' + T.fl2 + '" opacity="' + (.1 + .5 * k).toFixed(2) + '"/>' + resis(T, x, y, w, h, '#' + [255, Math.round(240 - 130 * k), Math.round(225 - 165 * k)].map(function (z) { return ('0' + z.toString(16)).slice(-2); }).join('')); for (i = 0; i < 3; i++) { var u = (t * .8 + i / 3 + q * .2) % 1, X = q ? x + (w > h ? (i - 1) * 24 : w / 2 + 16 + i * 5) : x; } return s; }
      if (m) { b += fil(T, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]) + chaud(xa - 74, y0, p[0], 64, 28, 0) + chaud(xa + 90, y0, p[1], 64, 28, 1) + ideal(T, x0, ym, 1) + it(T, xa - 74, y0 + 40, 'R\u2081', 18, T.b) + it(T, xa + 90, y0 + 40, 'R\u2082', 18, T.b) + fleche(x1, ym - 24, x1, ym + 14, T.imp, T.epd * 1.2) + it(T, x1 - 16, ym, 'I', 19, T.imp) + txt(T, (x0 + x1) / 2 + 8, y1 - 80, 'même intensité', 15, T.imp) + txt(T, (x0 + x1) / 2 + 8, y1 - 56, dec(I, 2) + ' A', 18, T.imp); }
      else { b += fil(T, [[x0, y0], [xb, y0], [xb, y1], [x0, y1], [x0, y0]]) + fil(T, [[xa, y0], [xa, y1]]) + rond(xa, y0, 3.6, T.courbe) + rond(xa, y1, 3.6, T.courbe) + chaud(xa, ym, p[0], 28, 64, 0) + chaud(xb, ym, p[1], 28, 64, 1) + ideal(T, x0, ym, 1) + it(T, xa - 40, ym + 6, 'R\u2081', 18, T.b) + it(T, xb - 40, ym + 6, 'R\u2082', 18, T.b); [[xa, U / R1], [xb, U / R2]].forEach(function (z) { b += fleche(z[0], y0 + 16, z[0], y0 + 50, T.imp, T.epd * 1.2) + txt(T, z[0] - 10, y0 + 40, dec(z[1], 1) + ' A', 14, T.imp, 'end'); }); b += txt(T, x0 + 26, y1 - 14, 'même tension', 14, T.u, 'start'); }
      b += txt(T, x0 - 22, ym + 6, '12 V', 14, T.u, 'end');
      var h = L ? 200 : 170, mx = m ? 18 : 80; [[R1, p[0], '\u2081'], [R2, p[1], '\u2082']].forEach(function (z, i) { var X = bx + 24 + i * (L ? 110 : 160), hh = Math.min(1, z[1] / mx) * (h - 20); b += boite(X, by - hh, 66, hh, T.fb, T.b, T.eps, 4) + txt(T, X + 33, by - hh - 9, watt(z[1]), 17, T.b) + it(T, X + 33, by + 22, 'R' + z[2], 17, T.b) + txt(T, X + 33, by + 41, z[0] + ' \u03a9', 14, T.gris); });
      b += trait(bx, by, bx + (L ? 222 : 300), by, T.trait, T.eps) + (L ? txt(T, bx + 111, 24, 'puissance dissipée', 14, T.gris) : txt(T, 200, by - 176, 'puissance dissipée', 14, T.gris)); svg.innerHTML = b;
      var g = R1 === R2 ? 'Résistances égales&nbsp;: elles chauffent autant.' : m ? 'En série, même intensité&nbsp;: <i>P</i>&nbsp;=&nbsp;<i>R</i>&nbsp;<i>I</i><sup>2</sup>. La plus <b>grande</b> résistance chauffe le plus.' : 'En dérivation, même tension&nbsp;: <i>P</i>&nbsp;=&nbsp;<i>U</i><sup>2</sup>/<i>R</i>. La plus <b>petite</b> résistance chauffe le plus.'; if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { t += dt; cal(); var k = CALME ? 1 : 1 - Math.exp(-6 * dt), f = Math.max(Math.abs(but[0] - p[0]), Math.abs(but[1] - p[1])); if (f > .02) { p = [lerp(p[0], but[0], k), lerp(p[1], but[1], k)]; dessin(); return true; } if (f > 0) { p = but.slice(); dessin(); } if (estLarge(el) !== L) { dessin(); } return false; }
    $(el, 'input').addEventListener('input', function (e) { R2 = +e.target.value; dessin(); if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || !b.hasAttribute('data-m')) { return; } if (T.blur) { b.blur(); } m = +b.getAttribute('data-m'); actif(el, 'm', m); cal(); if (m && T.suite) { T.suite(); } dessin(); if (T.reveil) { T.reveil(); } });
    cal(); p = but.slice(); actif(el, 'm', 0); dessin(); return { pas: pas, etat: function () { return p.map(function (x) { return x.toFixed(1); }).join(' '); } };
  };

  /* ---------- où va la puissance du générateur ? ---------- */
  El.bilan = function (el, T) {
    var m = 0, g = 1, L, W, H, der = '', v = [0, 0, 0], but = [0, 0, 0], I = 0, U = 0, E = 12, R = 5;
    el.innerHTML = '<div class="el-deux">' + choixDe(T, 'm', ['une lampe', 'deux en série', 'deux en dérivation']) + choixDe(T, 'g', ['générateur idéal', 'générateur réel']) + '</div><svg class="le-svg el-large" role="img" aria-label="Circuit et répartition de la puissance fournie par le générateur"></svg><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function cal() { var r = g ? 1 : 0, q = [R, 2 * R, R / 2][m]; I = E / (q + r); U = E - r * I; var tot = U * I; but = [r * I * I, m ? tot / 2 : tot, m ? tot / 2 : 0]; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 290 : 470; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', x0 = 54, x1 = L ? 290 : 340, y0 = 44, y1 = 250, ym = 147, k = function (p) { return p / 26; }, dx = L ? 366 : 34, dy = L ? 0 : 272, ec = 2.5, a = v[0] * ec, c1 = v[1] * ec, c2 = v[2] * ec, tot = a + c1 + c2, X = dx, Y = dy + 40, xs = dx + 100, x2 = dx + (L ? 214 : 226), f = function (z, y, h, yy, col, o) { return '<path d="M' + xs + ' ' + f1(y) + 'C' + (xs + 56) + ' ' + f1(y) + ' ' + (xs + 56) + ' ' + f1(yy) + ' ' + x2 + ' ' + f1(yy) + 'V' + f1(yy + h) + 'C' + (xs + 56) + ' ' + f1(yy + h) + ' ' + (xs + 56) + ' ' + f1(y + h) + ' ' + xs + ' ' + f1(y + h) + 'Z" fill="' + col + '" opacity="' + o + '"/>'; };
      if (m === 2) { b += fil(T, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]) + fil(T, [[x1 - 100, y0], [x1 - 100, y1]]) + rond(x1 - 100, y0, 3.6, T.courbe) + rond(x1 - 100, y1, 3.6, T.courbe) + lampe(T, x1, ym, 19, k(v[1])) + lampe(T, x1 - 100, ym, 19, k(v[2])); }
      else { b += fil(T, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]) + (m ? lampe(T, x1, ym - 48, 19, k(v[1])) + lampe(T, x1, ym + 48, 19, k(v[2])) : lampe(T, x1, ym, 19, k(v[1]))); }
      b += ideal(T, x0, g ? ym + 34 : ym, 1) + (g ? resis(T, x0, ym - 32, 22, 48) + it(T, x0 + 20, ym - 26, 'r', 19, T.b, 'start') : '') + it(T, x0 + 26, (g ? ym + 34 : ym) + 6, 'E', 18, T.u, 'start') + fleche(x0 + 40, y0, x0 + 84, y0, T.imp, T.epd * 1.2) + txt(T, x0 + 62, y0 - 13, dec(I, 1) + ' A', 15, T.imp);
      b += boite(X, Y, xs - X, tot, T.u, 'none', 0) + txt(T, X, Y - 12, 'E\u00a0×\u00a0I = ' + watt(v[0] + v[1] + v[2]), 15, T.u, 'start');
      var gap = L ? 26 : 26, Y1 = Y - (m ? 8 : 0), Y2 = Y1 + c1 + gap, Y3 = Math.max(Y1 + c1 + (m ? gap + c2 : 0) + gap, Y + c1 + c2 + 20);
      b += f(0, Y, c1, Y1, T.fl1, .85) + txt(T, x2 + 8, Y1 + c1 / 2 + 5, watt(v[1]), 15, T.txt, 'start'); if (m && c2 > .3) { b += f(0, Y + c1, c2, Y2, T.fl1, .85) + txt(T, x2 + 8, Y2 + c2 / 2 + 5, watt(v[2]), 15, T.txt, 'start'); } if (a > .5) { b += f(0, Y + c1 + c2, a, Y3, T.b, .85) + txt(T, x2 + 8, Y3 + a / 2 + 5, watt(v[0]), 15, T.b, 'start'); }
      b += txt(T, x2 + 64, Y1 + c1 / 2 + 5, m ? 'lampe 1' : 'lampe', 13, T.gris, 'start') + (m && c2 > .3 ? txt(T, x2 + 64, Y2 + c2 / 2 + 5, 'lampe 2', 13, T.gris, 'start') : '') + (a > .5 ? txt(T, x2 + 64, Y3 + a / 2 + 5, 'chaleur', 13, T.gris, 'start') : '');
      svg.innerHTML = b;
      var s = g ? ['La résistance interne prélève sa part&nbsp;: elle <b>chauffe le générateur</b>.', 'L\u2019intensité est plus faible&nbsp;: tout le monde reçoit moins, et <b>le total reste exact</b>.', 'Le générateur fournit plus. Mais il débite davantage, donc <b>il s\u2019échauffe beaucoup plus</b> et chaque lampe brille un peu moins.'][m] : ['Toute la puissance arrive à la lampe.', 'La même tension se partage&nbsp;: chaque lampe reçoit <b>quatre fois moins</b> que la lampe seule.', 'Chaque lampe brille comme si elle était seule&nbsp;: le générateur fournit <b>le double</b>.'][m]; if (s !== der) { der = s; msg.innerHTML = s; }
    }
    function pas(dt) { cal(); var k = CALME ? 1 : 1 - Math.exp(-7 * dt), f = 0; v = v.map(function (x, i) { f = Math.max(f, Math.abs(but[i] - x)); return lerp(x, but[i], k); }); if (f > .02) { dessin(); return true; } if (f > 0) { v = but.slice(); dessin(); } if (estLarge(el) !== L) { dessin(); } return false; }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-m')) { m = +b.getAttribute('data-m'); actif(el, 'm', m); if (m === 2 && T.suite) { T.suite(); } } if (b.hasAttribute('data-g')) { g = +b.getAttribute('data-g'); actif(el, 'g', g); } cal(); dessin(); if (T.reveil) { T.reveil(); } });
    g = 0; cal(); v = but.slice(); actif(el, 'm', 0); actif(el, 'g', 0); dessin(); return { pas: pas, etat: function () { return v.map(function (x) { return x.toFixed(2); }).join(' ') + ' I ' + I.toFixed(2); } };
  };

  /* ---------- cent joules à travers une chaîne de convertisseurs ---------- */
  El.chaine = function (el, T) {
    var S = [[['1', .8], ['2', .8], ['3', .8]], [['chargeur', .9], ['batterie', .9], ['moteur', .85]], [['moteur', .3], ['boîte', .9]], [['panneau', .2], ['batterie', .9], ['DEL', .35]]], N = ['trois à 80\u00a0%', 'voiture électrique', 'voiture à essence', 'lampe solaire'], M = ['', 'Du câble de recharge aux roues, environ <b>69\u00a0%</b> de l\u2019énergie arrive à destination.', 'Le moteur à essence disperse l\u2019essentiel en chaleur&nbsp;: il reste <b>27\u00a0%</b>.', 'Un maillon faible suffit&nbsp;: le panneau n\u2019en laisse passer que 20. Il reste <b>6\u00a0%</b> en lumière.'];
    var k = 0, e = 0, a = 1, L, W, H, der = '';
    el.innerHTML = choixDe(T, 's', N) + '<svg class="le-svg el-large" role="img" aria-label="Cent joules traversent une chaîne de convertisseurs"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Convertir') + bouton(T.bt, 'data-n="0"', 'Recommencer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function reste(i) { var x = 100, j; for (j = 0; j < i; j++) { x *= S[k][j][1]; } return x; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 318 : 380; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var n = S[k].length, b = '', c = L ? 9.4 : 5, p = c + (L ? 1.6 : 1.1), G = 10 * p, w0 = L ? 12 : 4, dx = (W - 2 * w0 - G) / n, y0 = L ? 40 : 50, yc = L ? 200 : 210, i, q, X = function (j) { return w0 + j * dx; }, d = doux(a);
      for (i = 0; i < n; i++) { var xm = X(i) + G + (dx - G) / 2, on = i < e; b += fleche(X(i) + G + 4, y0 + G / 2, X(i + 1) - 4, y0 + G / 2, T.trait, T.eps) + rond(xm, y0 + G / 2, L ? 29 : 18, T.blur ? T.fond : '#fff', on ? T.a : T.trait, T.eps) + txt(T, xm, y0 + G / 2 + 6, Math.round(S[k][i][1] * 100) + '\u00a0%', L ? 16 : 12, on ? T.a : T.gris) + txt(T, xm, L ? y0 + G / 2 - 40 : y0 - 12, k ? S[k][i][0] : 'η = 0,80', 13, T.gris); }
      for (i = 0; i <= e; i++) { var nb = Math.round(reste(i)), av = i ? Math.round(reste(i - 1)) : 100; for (q = 0; q < (i ? av : 100); q++) { var cx = q % 10, cy = Math.floor(q / 10), x = X(i) + cx * p, y = y0 + cy * p, u = i === e && i ? d : 1, xa = i ? X(i - 1) + cx * p : x; if (q < nb) { b += boite(lerp(xa, x, u), y, c, c, i ? (T.blur ? T.fa : '#7DB6E8') : (T.blur ? T.u : '#8CC47A'), 'none', 0, 1.5); } else { var r = q - nb, xx = X(i - 1) + G + (dx - G) / 2 - 5 * p + (r % 10) * p, yy = yc + Math.floor(r / 10) * p; b += boite(lerp(xa, xx, u), lerp(y, yy, u * u), c, c, T.blur ? T.fb : '#F0A56B', 'none', 0, 1.5); } }
        b += txt(T, X(i) + G / 2, y0 + G + 22, (i === e && a < 1 ? '\u2026' : dec(reste(i), 0)) + ' J', 17, i ? T.a : T.u); if (i) { b += txt(T, X(i - 1) + G + (dx - G) / 2, yc - 9, (i === e && a < 1 ? '\u2026' : dec(reste(i - 1) - reste(i), 0)) + ' J', 14, T.b); } }
      b += txt(T, w0, H - 4, e ? '' : '1 carré = 1 joule', 13, T.gris, 'start'); svg.innerHTML = b; $(el, '[data-n="1"]').disabled = e >= n;
      var P = S[k].slice(0, e).map(function (z) { return dec(z[1], 2); }).join(' × '), g = !e ? 'Cent joules entrent dans la chaîne. À chaque étape, une partie finit en <b>chaleur</b>.' : 'η&nbsp;=&nbsp;' + P + (e > 1 ? '&nbsp;=&nbsp;' + dec(reste(e) / 100, 2) : '') + '. ' + (e < n ? 'Le convertisseur suivant ne travaille que sur <b>ce qui reste</b>.' : k ? M[k] : 'Trois bons convertisseurs, et <b>la moitié</b> est perdue.'); if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (estLarge(el) !== L) { dessin(); } if (a < 1) { a = CALME ? 1 : Math.min(1, a + dt * 1.1); dessin(); return true; } return false; }
    el.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-s')) { k = +b.getAttribute('data-s'); e = 0; a = 1; actif(el, 's', k); } if (b.getAttribute('data-n') === '1' && e < S[k].length && a >= 1) { e++; a = 0; if (e === S[k].length && T.suite) { T.suite(); } } if (b.getAttribute('data-n') === '0') { e = 0; a = 1; } dessin(); if (T.reveil) { T.reveil(); } });
    actif(el, 's', 0); dessin(); return { pas: pas, etat: function () { return e + ' ' + reste(e).toFixed(1); } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', cp: '#ff6a5c', cm: '#5fb4ff', ch: '#dcc0ff', fch: '#8a5fd0', u: '#9be86a', mas: '#ffd84d', tmas: '#17242b', gaz: '#8fd0ff', gz2: '#ff9a8c', eau: '#4aa6f0', huile: '#e9c95a', miel: '#e08a2c', merc: '#b8c4cc', air: '#ffffff14', joi: '#17242b', mer: '#5fb4ff', ter2: '#8fd36a', cC: '#2f3d45', cH: '#fff8e8', cO: '#ff6a5c', cT: '#17242b', fl1: '#ffd84d', fl2: '#ff8a3c', fl3: '#5fb4ff', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['debit', 'pile', 'bilan', 'joule', 'chaine'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'el-' + nom); T.zt = 1.1; inst.s.a = El[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
