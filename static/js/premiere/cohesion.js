/*
 * Présentation « Cohésion et solubilité » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "cohesion" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   cristal    décaler d'un rang la moitié d'un cristal ionique (forces en 1/d² entre les deux moitiés)
 *   london     nuages électroniques de deux molécules voisines, modélisés par des oscillateurs couplés
 *   dissoudre  dissolution d'un cristal : molécules d'eau orientées et attirées par les ions
 *   ampoule    agiter puis laisser décanter deux solvants (gaz sur réseau), et partage d'un soluté
 *   savon      une tache de graisse s'arrondit puis se décroche quand on ajoute du savon
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/cohesion.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Cohésion : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Co = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function bouton(c, d, t) { return '<button type="button" class="' + c + '" ' + d + '>' + t + '</button>'; }
  function f1(x) { return x.toFixed(1); }
  function txt(T, x, y, s, z, c, a, o) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + z + '" fill="' + (c || T.txt) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + T.gras + '"' + (o || '') + '>' + s + '</text>'; }
  function trait(x1, y1, x2, y2, c, w, o) { return '<path d="M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (o || '') + '/>'; }
  function fleche(x1, y1, x2, y2, c, w) { var d = Math.hypot(x2 - x1, y2 - y1), u, v, L = 4 + w * 2.6; if (d < L) { return ''; } u = (x2 - x1) / d; v = (y2 - y1) / d; return trait(x1, y1, x2 - u * L * .8, y2 - v * L * .8, c, w) + '<path d="M' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 - u * L - v * L * .5) + ' ' + f1(y2 - v * L + u * L * .5) + 'L' + f1(x2 - u * L + v * L * .5) + ' ' + f1(y2 - v * L - u * L * .5) + 'Z" fill="' + c + '"/>'; }
  function signe(T, x, y, r, p, n) { var c = p ? T.plus : T.moins; return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + T.fond + '" stroke="' + c + '" stroke-width="' + T.ep + '"/>' + trait(x - r * .5, y, x + r * .5, y, c, T.ep) + (p ? trait(x, y - r * .5, x, y + r * .5, c, T.ep) : '') + (n > 1 ? txt(T, x - r - 7, y + 5, n, 15, c) : ''); }
  function boule(T, x, y, r, e, k) { var a = T.at[e]; return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + a[0] + '" stroke="' + a[1] + '" stroke-width="' + T.ep + '"/>' + (k === 0 ? '' : txt(T, x, y + r * .34, (e), f1(r * .95), a[2])); }

  function borne(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = borne(x); return x * x * (3 - 2 * x); }
  function normale() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.28318 * Math.random()); }
  function actif(el, a, v) { $$(el, '[data-' + a + ']').forEach(function (x) { var on = x.getAttribute('data-' + a) === String(v); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); }
  function choixDe(T, a, L) { return '<div class="' + T.seg + '">' + L.map(function (x, i) { return bouton('', 'data-' + a + '="' + i + '"', x); }).join('') + '</div>'; }
  function ion(T, x, y, r, p) { var c = p ? T.plus : T.moins, h = r * .45; return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + (p ? T.fplus : T.fmoins) + '" stroke="' + (T.cerne || c) + '" stroke-width="' + T.ep + '"/>' + trait(x - h, y, x + h, y, T.cerne || c, T.eps) + (p ? trait(x, y - h, x, y + h, T.cerne || c, T.eps) : ''); }

  /* ------------------------------------------------------------------ décaler une couche d'un cristal : forces en 1/d² entre les deux moitiés */
  Co.cristal = function (el, T) {
    var N = 8, a = 46, W = 560, H = 290, d = 0, vise = 0, g = 0, der = '', X0 = W / 2 - 3.5 * a - 14;
    el.innerHTML = '<svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Cristal ionique dont la moitié supérieure peut glisser sur la moitié inférieure"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>décalage</span><input type="range" min="0" max="1" step=".02" value="0"></label>' + bouton(T.go, 'data-choc', 'Donner un choc') + bouton(T.bt, 'data-raz', 'Remettre') + '</div>';
    var svg = $(el, 'svg'), inp = $(el, 'input'), msg = $(el, '.le-m');
    function force(dx, e) {   /* composante verticale moyenne sur un ion de la moitié haute ; positive : répulsion */
      var F = 0, i, j, r, s, x, y; for (i = 0; i < 2; i++) { for (r = 0; r < 2; r++) { for (s = 0; s < 2; s++) { for (j = -40; j <= 40; j++) { x = j - i - dx; y = 1 + r + s + e; F += ((i + j + r + s + 1) % 2 ? -1 : 1) * y / Math.pow(x * x + y * y, 1.5); } } } } return F / 4;
    }
    var F0 = Math.abs(force(0, 0));
    function dessin() {
      var b = '', i, r, y0 = 145, F = force(d, g * .5), L, x, p, h = g * 24;
      for (r = 0; r < 2; r++) { for (i = 0; i < N; i++) { b += ion(T, X0 + i * a, y0 + a / 2 + r * a + h / 2 + 4, 18, (i + r) % 2 === 0); b += ion(T, X0 + (i + d) * a, y0 - a / 2 - r * a - h / 2 + 4, 18, (i + r) % 2 === 1); } }
      L = Math.min(56, Math.sqrt(Math.abs(F) / F0) * 56); x = W - 46; p = F > 0 ? T.ko : T.ok;
      [-1, 1].forEach(function (s) { var y = y0 + 4 + s * (F > 0 ? 14 : 14 + L), z = y + s * (F > 0 ? L : -L); b += fleche(x, y, x, z, p, T.ep * 2.2); });
      svg.innerHTML = b;
      var m = d < .4 ? 'Face à chaque ion se trouve un ion de signe <b>opposé</b>&nbsp;: les deux moitiés s\u2019<b class="ok">attirent</b>.' : d < .62 ? 'À mi-chemin, attractions et répulsions se compensent&nbsp;: plus rien ne retient les deux moitiés.' : 'Face à chaque ion se trouve un ion de <b>même signe</b>&nbsp;: les deux moitiés se <b class="ko">repoussent</b>, et le cristal se fend net.';
      if (m !== der) { der = m; msg.innerHTML = m; }
    }
    function pas(dt) {
      var F, v = Math.min(dt, .05), c = Math.abs(vise - d) > .003; d = c ? d + (vise - d > 0 ? 1 : -1) * Math.min(Math.abs(vise - d), v * 1.6) : vise; F = force(d, g);
      var g0 = g; g = Math.max(0, Math.min(1, g + (F > .05 ? 1 : F < -.05 || !vise ? -1 : 0) * v * 1.8)); if (c || g !== g0) { inp.value = d; dessin(); if (T.suite && d > .9) { T.suite(); } return true; } return false;
    }
    inp.addEventListener('input', function () { vise = d = +inp.value; dessin(); if (T.suite && d > .9) { T.suite(); } if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } vise = b.hasAttribute('data-choc') ? 1 : 0; if (T.reveil) { T.reveil(); } });
    dessin(); return { pas: pas };
  };

  /* ------------------------------------------------------------------ deux nuages qui fluctuent : oscillateurs couplés (modèle de London) */
  var HAL = [['F2', 'F', 40, .05, 'difluor', 'gaz', '\u2212220'], ['Cl2', 'Cl', 50, .15, 'dichlore', 'gaz', '\u2212101'], ['Br2', 'Br', 58, .25, 'dibrome', 'liquide', '\u22127'], ['I2', 'I', 68, .36, 'diiode', 'solide', '114']];
  Co.london = function (el, T, debut) {
    var m = debut || 0, pres = true, W = 560, H = 252, w0 = 2.9, ga = 1.5, s0 = .1, P = [[0, 0, 0, 0], [0, 0, 0, 0]], e = 1, f = 0;
    el.innerHTML = choixDe(T, 'm', HAL.map(function (x) { return fh(x[0]); })) + '<svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Nuages électroniques de deux molécules voisines, qui se déforment sans cesse"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.bt, 'data-pres', 'Éloigner') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), bp = $(el, '[data-pres]');
    function dessin() {
      var h = HAL[m], r = h[2], b = '', y = 108, D = 2 * r * 1.42 + 14 + e * 110, c = h[3] * (1 - e), A = 2 * 2 * c / (1 - 4 * c * c) + c / (1 - c * c), w = 210 * A / 3.4;
      P.forEach(function (p, k) {
        var x = W / 2 + (k ? .5 : -.5) * D, ox = p[0] * r, oy = p[1] * r, q = Math.hypot(p[0], p[1]), u = q ? p[0] / q : 1, v = q ? p[1] / q : 0, o = borne((q - .04) * 9), R = [r * 1.42, r];
        b += '<ellipse cx="' + f1(x + ox) + '" cy="' + f1(y + oy) + '" rx="' + f1(R[0]) + '" ry="' + f1(R[1]) + '" fill="' + T.nuage + '" fill-opacity="' + T.nua + '" stroke="' + T.nuage + '" stroke-width="' + T.ep + '"/>';
        b += trait(x - r * .5, y, x + r * .5, y, T.tige, T.epd) + boule(T, x - r * .52, y, 15, h[1]) + boule(T, x + r * .52, y, 15, h[1]);
        [[1, '\u03b4\u2212', T.moins], [-1, '\u03b4+', T.plus]].forEach(function (z) { b += txt(T, x + z[0] * u * (R[0] - 13) + (z[0] > 0 ? ox : 0), y + z[0] * v * (R[1] - 12) + 7 + (z[0] > 0 ? oy : 0) - (Math.abs(v) < .5 ? 24 : 0), z[1], 20, z[2], 'middle', ' opacity="' + o.toFixed(2) + '"'); });
      });
      var L = Math.max(-26, Math.min(40, f * 900)) * (1 - e); if (Math.abs(L) > 5) { [-1, 1].forEach(function (s) { var x = W / 2 + s * (D / 2), y2 = y + r + 14; b += fleche(x + (L < 0 ? -s * L : 0) * 0, y2, x - s * L, y2, L > 0 ? T.ok : T.ko, T.ep * 1.9); }); }
      b += txt(T, W / 2 - 112, 236, 'attraction moyenne', 15, T.gris, 'end') + '<rect x="' + (W / 2 - 100) + '" y="223" width="210" height="16" rx="8" fill="' + T.creux + '"/><rect x="' + (W / 2 - 100) + '" y="223" width="' + f1(Math.max(2, w)) + '" height="16" rx="8" fill="' + T.ok + '"/>';
      svg.innerHTML = b;
    }
    function maj() {
      var h = HAL[m]; actif(el, 'm', m); bp.innerHTML = pres ? 'Éloigner' : 'Rapprocher';
      msg.innerHTML = pres ? 'Quand un nuage penche, le voisin penche <b>avec lui</b>&nbsp;: δ+ se retrouve face à δ\u2212. <span class="nb">Le ' + h[4] + ' fond à <b>' + h[6] + '&nbsp;°C</b>&nbsp;:</span> <span class="nb">à 20&nbsp;°C, c\u2019est un <b>' + h[5] + '</b>.</span>' : 'Chaque nuage penche tantôt d\u2019un côté, tantôt de l\u2019autre&nbsp;: en moyenne, la molécule est bien <b>apolaire</b>. Trop éloignées, les deux molécules s\u2019ignorent.';
      if (T.suite) { T.suite(m); }
    }
    function pas(dt) {
      var n = 4, h = Math.min(dt, .05) / n, i, k, F, c = HAL[m][3] * w0 * w0, z = pres ? 0 : 1; e += (z - e) * Math.min(1, dt * 4);
      for (i = 0; i < n; i++) { F = P.map(function (p, j) { var o = P[1 - j], q = c * (1 - e); return [-w0 * w0 * p[0] + 2 * q * o[0], -w0 * w0 * p[1] - q * o[1]]; }); P.forEach(function (p, j) { for (k = 0; k < 2; k++) { p[k + 2] += F[j][k] * h - ga * p[k + 2] * h + s0 * w0 * Math.sqrt(2 * ga * h) * normale(); p[k] = Math.max(-.34, Math.min(.34, p[k] + p[k + 2] * h)); } }); }
      f += (2 * P[0][0] * P[1][0] - P[0][1] * P[1][1] - f) * Math.min(1, dt * 5); dessin(); return true;
    }
    el.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.dataset.m) { m = +b.dataset.m; pres = true; } if (b.hasAttribute('data-pres')) { pres = !pres; } maj(); });
    e = 0; maj(); dessin(); return { pas: pas };
  };

  /* ------------------------------------------------------------------ dissoudre un cristal : molécules d'eau mobiles, orientées par le champ des ions */
  var SEL = [['NaCl', 'Na^+', 'Cl^-', 4, 3, 2], ['CaCl2', 'Ca^2+', 'Cl^-', 8, 2, 3]];
  Co.dissoudre = function (el, T) {
    var W = 600, H = 330, s = 0, eau = true, I, M, t, NW = 64, NH = 24, a = 35, der = '';
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 's', SEL.map(function (x) { return fh(x[0]); })) + choixDe(T, 'v', ['eau', 'hexane']) + '</div><svg class="le-svg co-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Cristal ionique entouré de molécules de solvant en mouvement"></svg><p class="le-cpt"></p><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.bt, 'data-raz', 'Recommencer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), cpt = $(el, '.le-cpt');
    function raz() {
      var S = SEL[s], i, j, k, n, x, y, ok; I = []; M = []; t = 0; der = '';
      for (j = 0; j < S[4]; j++) { for (i = 0; i < S[3]; i++) { n = S[5]; k = (i + j) % 2 === 0; if (n > 2) { k = (i - j) % 4; if (k < 0 || k > 2) { continue; } k = k === 1; } I.push({ x: W / 2 + (i - (S[3] - 1) / 2) * a, y: H - 26 - j * a, i: i, j: j, p: k, q: k ? n - 1 : -1, r: k ? 13 : 16, l: false }); } }
      for (n = 0; M.length < (eau ? NW : NH) && n < 9000; n++) { x = 24 + Math.random() * (W - 48); y = 20 + Math.random() * (H - 40); ok = I.every(function (o) { return Math.hypot(o.x - x, o.y - y) > (eau ? 34 : 50); }) && M.every(function (o) { return Math.hypot(o.x - x, o.y - y) > (eau ? 24 : 38); }); if (ok) { M.push({ x: x, y: y, o: Math.random() * 6.28 }); } }
      actif(el, 's', s); actif(el, 'v', eau ? 0 : 1); dessin(); maj();
    }
    function vois(o) { return I.filter(function (z) { return !z.l && Math.abs(z.i - o.i) + Math.abs(z.j - o.j) === 1; }).length; }
    function pas1(h) {
      var D = eau ? 150 : 130, rm = eau ? 21 : 37; t += h;
      if (eau) { var L = []; I.forEach(function (o) { o.n = 0; }); M.forEach(function (m) { m.h = null; I.forEach(function (o) { if (o.l) { L.push([Math.hypot(m.x - o.x, m.y - o.y), m, o]); } }); }); L.sort(function (u, v) { return u[0] - v[0]; }).forEach(function (z) { if (!z[1].h && z[2].n < 5) { z[1].h = [z[2]]; z[2].n++; } }); }
      M.forEach(function (m) {
        var fx = 0, fy = 0, ex = 0, ey = 0, pr = null, pd = 1e9; I.forEach(function (o) { var r = Math.hypot(m.x - o.x, m.y - o.y); if (!o.l && r < pd) { pd = r; pr = o; } });
        I.forEach(function (o) {
          var dx = m.x - o.x, dy = m.y - o.y, r = Math.hypot(dx, dy) || 1, c = o.r + (eau ? 13 : 28), k; if (r > 126 && !(m.h && m.h[0] === o)) { return; } dx /= r; dy /= r;
          if (eau) { k = o.q * Math.exp(-r / 45) / (r * r) * 900; ex += k * dx; ey += k * dy; if (o.l ? m.h && m.h[0] === o && r > c : o === pr && r > c && r < c + 95) { k = o.l ? -190 * Math.min(1, (r - c) / 5 + .25) : -80 * (1 - (r - c) / 95); fx += k * dx; fy += k * dy; } else if (o.l && r < c + 20) { fx += 60 * dx; fy += 60 * dy; } }
          if (r < c) { k = (eau ? 40 : 26) * (c - r); fx += k * dx; fy += k * dy; }
        });
        M.forEach(function (n) { if (n === m) { return; } var dx = m.x - n.x, dy = m.y - n.y, r, k; if (dx > rm || dx < -rm || dy > rm || dy < -rm) { return; } r = Math.hypot(dx, dy) || 1; if (r < rm) { k = 13 * (rm - r) / r; fx += k * dx; fy += k * dy; } });
        var v = Math.hypot(fx, fy), z = v > 260 ? 260 / v : 1, q = Math.sqrt(2 * D * h); m.x = Math.max(14, Math.min(W - 14, m.x + fx * z * h + q * normale())); m.y = Math.max(14, Math.min(H - 12, m.y + fy * z * h + q * normale()));
        var E = Math.hypot(ex, ey), d = Math.atan2(ey, ex) - m.o; d = Math.atan2(Math.sin(d), Math.cos(d)); m.o += d * Math.min(1, E * h * 22) + normale() * Math.sqrt(h) * (eau ? 1.1 : .8);
      });
      if (!eau) { return; }
      I.forEach(function (o) {
        if (!o.l) { var n = vois(o), w = M.filter(function (m) { return Math.hypot(m.x - o.x, m.y - o.y) < o.r + 25; }).length, p = t < 1.5 ? 0 : (n <= 1 ? 1.1 : n === 2 ? .5 : n === 3 && w > 2 ? .05 : 0) * (w > 1 ? 1 : w || t > 9 ? .7 : 0); if (Math.random() < p * h) { o.l = true; o.t = t; } return; }
        var fx = 0, fy = 0; I.forEach(function (z) { if (z === o) { return; } var dx = o.x - z.x, dy = o.y - z.y, r = Math.hypot(dx, dy) || 1; if (r < 112) { fx += dx / r * (112 - r) * 1.1; fy += dy / r * (112 - r) * 1.1; } });
        o.x = Math.max(34, Math.min(W - 34, o.x + fx * h + Math.sqrt(90 * h) * normale())); o.y = Math.max(34, Math.min(H - 32, o.y + fy * h + Math.sqrt(90 * h) * normale()));
      });
    }
    function dessin() {
      var b = '<rect x="2" y="2" width="' + (W - 4) + '" height="' + (H - 4) + '" rx="18" fill="' + (eau ? T.feau : T.fhuile) + '" stroke="' + T.bord + '"/>';
      M.forEach(function (m) {
        var c = Math.cos(m.o), n = Math.sin(m.o), k, z = '';
        if (eau) { [-.91, .91].forEach(function (u) { b += '<circle cx="' + f1(m.x + 9.5 * Math.cos(m.o + u) - 2 * c) + '" cy="' + f1(m.y + 9.5 * Math.sin(m.o + u) - 2 * n) + '" r="5" fill="' + T.at.H[0] + '" stroke="' + T.at.H[1] + '" stroke-width="' + T.ep * .8 + '"/>'; }); b += '<circle cx="' + f1(m.x - 2 * c) + '" cy="' + f1(m.y - 2 * n) + '" r="8" fill="' + T.at.O[0] + '" stroke="' + T.at.O[1] + '" stroke-width="' + T.ep * .8 + '"/>'; }
        else { for (k = 0; k < 6; k++) { z += (k ? 'L' : 'M') + f1(m.x + c * (k - 2.5) * 10 - n * (k % 2 ? 4 : -4)) + ' ' + f1(m.y + n * (k - 2.5) * 10 + c * (k % 2 ? 4 : -4)); } b += '<path d="' + z + '" fill="none" stroke="' + T.huile + '" stroke-width="' + T.epd * 1.3 + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
      });
      I.forEach(function (o) { b += ion(T, o.x, o.y, o.r, o.p); }); svg.innerHTML = b;
    }
    function maj() {
      var S = SEL[s], L = I.filter(function (o) { return o.l; }), p = L.filter(function (o) { return o.p; }).length, n = L.length - p, m;
      if (!eau) { m = 'Les molécules d\u2019hexane, <b>apolaires</b>, n\u2019attirent pas les ions&nbsp;: le cristal reste entier.'; }
      else if (!L.length) { m = 'Les molécules d\u2019eau se <b>tournent</b> avant de se coller aux ions&nbsp;: l\u2019oxygène vers ' + fh(S[1]) + ', les hydrogènes vers ' + fh(S[2]) + '.'; }
      else if (L.length < I.length) { m = '<b>Dissociation</b>&nbsp;: les ions des coins, les moins retenus, partent les premiers. Des molécules d\u2019eau les entourent aussitôt&nbsp;: ils sont <b>solvatés</b>.'; }
      else { m = '<b class="ok">Tout est dissous.</b> Les ions solvatés se <b>dispersent</b> dans la solution. ' + (S[5] > 2 ? 'Il y a deux fois plus d\u2019ions ' + fh(S[2]) + ' que d\u2019ions ' + fh(S[1]) + '&nbsp;: la solution est <b>neutre</b>.' : 'Il y a autant d\u2019ions de chaque signe&nbsp;: la solution est <b>neutre</b>.'); }
      m = [m, 'En solution&nbsp;: <b>' + p + '</b>&nbsp;' + fh(S[1]) + ' et <b>' + n + '</b>&nbsp;' + fh(S[2])]; if (m.join() !== der) { der = m.join(); msg.innerHTML = m[0]; cpt.innerHTML = m[1]; } if (T.suite && L.length > 1) { T.suite(); }
    }
    function pas(dt) { var i; dt = Math.min(dt, .05); for (i = 0; i < 2; i++) { pas1(dt / 2); } dessin(); maj(); return true; }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.dataset.s) { s = +b.dataset.s; } if (b.dataset.v) { eau = b.dataset.v === '0'; } raz(); });
    raz(); return { pas: pas, etat: function () { return I.filter(function (o) { return o.l; }).length + '/' + I.length + ' t=' + t.toFixed(0); } };
  };

  /* ------------------------------------------------------------------ ampoule à décanter : gaz sur réseau, chaque cellule échange sa place avec une voisine si l'énergie y gagne */
  var SOLV = [['hexane', .66, .42, 'l\u2019hexane'], ['dichlorométhane', 1.33, .42, 'le dichlorométhane'], ['éthanol', .79, 0, 'l\u2019éthanol']], SOLU = [['diiode', 3.5], ['ions ' + 'Cu<sup>2+</sup>', -7]];
  Co.ampoule = function (el, T) {
    var W = 420, H = 330, v = 0, u = 0, c = 8, nc = 25, nl = 22, x0 = 40, y0 = 92, G, S, choc = 0, repos = 0, der = '', fini = false, vu = false, sec = 0;
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'v', SOLV.map(function (x) { return x[0]; })) + choixDe(T, 'u', SOLU.map(function (x) { return x[0]; })) + '</div><canvas class="le-svg co-amp" role="img" aria-label="Ampoule à décanter contenant de l’eau et un second solvant"></canvas><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-choc', 'Agiter') + bouton(T.bt, 'data-raz', 'Recommencer') + '</div>';
    var cv = $(el, 'canvas'), ctx, msg = $(el, '.le-m'), cx = x0 + nc * c / 2;
    cv.width = W * 2; cv.height = H * 2; ctx = cv.getContext('2d'); ctx.scale(2, 2);
    function demi(y) { var z; if (y < 145) { z = (145 - y) / 95; return 98 * Math.sqrt(Math.max(0, 1 - z * z)); } z = Math.min(1, (y - 145) / 123); return 7 + 91 * Math.pow(Math.cos(z * Math.PI / 2), 1.1); }
    function raz() {
      var i, j, L = [], haut = SOLV[v][1] < 1, n; G = []; S = []; choc = 0; repos = 0; fini = false; vu = false; der = '';
      for (j = 0; j < nl; j++) { for (i = 0; i < nc; i++) { if (Math.abs(x0 + (i + .5) * c - cx) < demi(y0 + (j + .5) * c) + 1) { L.push(j * nc + i); } G.push(0); } }
      L.forEach(function (k, q) { G[k] = (q < L.length / 2) === haut ? 2 : 1; });
      n = L.filter(function (k) { return G[k] === 1; }); for (i = n.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); L = n[i]; n[i] = n[j]; n[j] = L; } S = n.slice(0, 40); maj(); dessin();
    }
    var V8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    function g(i, j) { return i < 0 || j < 0 || i >= nc || j >= nl ? 0 : G[j * nc + i]; }
    function pas(dt) {
      var n, q, i, j, k, z, a, b, l, m, E, K = SOLV[v][2], gr = K ? (SOLV[v][1] < 1 ? 1 : -1) * .5 : 0, x, y, occ = {}, sh = choc > 0;
      dt = Math.min(dt, .05); if (choc > 0) { choc -= dt; } else if (vu) { repos += dt; }
      if (!vu) { return true; }
      n = Math.round((sh ? 9000 : 90000) * dt * 1.6);
      for (q = 0; q < n; q++) {
        i = Math.floor(Math.random() * nc); j = Math.floor(Math.random() * nl); a = g(i, j); if (!a) { continue; } z = V8[Math.floor(Math.random() * 8)]; x = i + z[0]; y = j + z[1]; b = g(x, y); if (!b || a === b) { continue; }
        if (!sh && K) {
          E = 0; for (k = 0; k < 8; k++) { l = g(i + V8[k][0], j + V8[k][1]); m = g(x + V8[k][0], y + V8[k][1]); if (l) { E += l === a ? 1 : -1; } if (m) { E += m === b ? 1 : -1; } } E += 2;   /* liens rompus par l'échange */
          l = (a === 1 ? 1 : -1) * z[1] * gr;   /* l'eau gagne à descendre si elle est la plus dense */
          E = 2 * K * E - 2 * l; if (E > 0 && Math.random() > Math.exp(-E)) { continue; }
        }
        G[j * nc + i] = b; G[y * nc + x] = a;
      }
      S.forEach(function (k) { occ[k] = 1; });
      n = sh ? 3 : 14; while (n--) { S.forEach(function (k, q) { i = k % nc; j = (k - i) / nc; z = V8[Math.floor(Math.random() * 8)]; x = i + z[0]; y = j + z[1]; b = g(x, y); if (!b || occ[y * nc + x]) { return; } E = K ? (G[k] === b ? 0 : (b === 1 ? 1 : -1) * SOLU[u][1]) : 0; if (E > 0 && !(sh && u === 0) && Math.random() > Math.exp(-E)) { return; } delete occ[k]; S[q] = y * nc + x; occ[S[q]] = 1; }); }
      if (repos > 2 && !fini) { fini = !K || net() > .96 || repos > 9; }
      dessin(); maj(); return true;
    }
    function net() { var o = 0, n = 0, h = SOLV[v][1] < 1 ? 2 : 1, L = [], d; G.forEach(function (z) { if (z) { L.push(z); } }); d = L.length / 2; L.forEach(function (z, k) { n++; if ((k < d) === (z === h)) { o++; } }); return o / n; }
    function contour() { var y; ctx.beginPath(); ctx.moveTo(cx - 13, 30); ctx.lineTo(cx - 13, 50); for (y = 54; y <= 268; y += 3) { ctx.lineTo(cx - Math.max(13 * (y < 60), demi(y)), y); } ctx.lineTo(cx - 7, 316); ctx.lineTo(cx + 7, 316); for (y = 267; y >= 54; y -= 3) { ctx.lineTo(cx + Math.max(13 * (y < 60), demi(y)), y); } ctx.lineTo(cx + 13, 50); ctx.lineTo(cx + 13, 30); }
    function mot(s, x, y, z, col, al) { ctx.font = T.gras + ' ' + z + 'px ' + T.police; ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
    function dessin() {
      var i, j, k, x, y, haut, yb = y0 + nl * c, secoue = choc > 0 ? Math.sin(choc * 42) * 5 : 0;
      ctx.clearRect(0, 0, W, H); ctx.save(); ctx.translate(secoue, Math.abs(secoue) * -.5); ctx.save(); contour(); ctx.closePath(); ctx.fillStyle = T.verre; ctx.fill(); ctx.clip();
      for (k = 0; k < G.length; k++) { if (G[k]) { i = k % nc; j = (k - i) / nc; ctx.fillStyle = G[k] === 1 ? T.ceau : T.chuile; ctx.fillRect(x0 + i * c - .4, y0 + j * c - .4, c + .8, c + .8); } }
      if (!SOLV[v][2] && vu && choc <= 0) { ctx.globalAlpha = Math.min(1, repos / 1.6); ctx.fillStyle = T.cmel; ctx.fillRect(0, y0, W, H); ctx.globalAlpha = 1; } else { ctx.fillStyle = SOLV[v][1] < 1 ? T.ceau : T.chuile; } ctx.fillRect(cx - 9, yb, 18, 14);
      S.forEach(function (k) { i = k % nc; j = (k - i) / nc; ctx.beginPath(); ctx.arc(x0 + (i + .5) * c, y0 + (j + .5) * c, 3.1, 0, 7); ctx.fillStyle = u ? T.cuivre : G[k] === 1 || !SOLV[v][2] ? T.iodeau : T.iodorg; ctx.fill(); });
      ctx.restore(); contour(); ctx.strokeStyle = T.trait; ctx.lineWidth = T.epd; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
      ctx.fillStyle = T.ko; ctx.fillRect(cx - 15, 282, 30, 9); if (choc > 0 || !vu) { ctx.fillStyle = T.gris; ctx.fillRect(cx - 11, 20, 22, 14); } ctx.restore();
      if (choc <= 0 && (!vu || fini)) {
        haut = SOLV[v][1] < 1; x = cx + 118;
        if (vu && !SOLV[v][2]) { mot('eau + ' + SOLV[v][0], x, 160, 16, T.txt); mot('un seul liquide', x, 182, 14, T.gris); }
        else { [[haut ? 2 : 1, 122], [haut ? 1 : 2, 200]].forEach(function (z) { var e = z[0] === 1; mot(e ? 'eau' : SOLV[v][0], x, z[1], 16, e ? T.teau : T.thuile); mot('d = ' + (e ? '1,00' : dec(SOLV[v][1], 2)), x, z[1] + 21, 14, T.gris); }); }
      }
    }
    function maj() {
      var m; actif(el, 'v', v); actif(el, 'u', u);
      if (!vu) { m = (u ? 'L\u2019eau contient des ions cuivre, bleus.' : 'L\u2019eau contient un peu de diiode, qui la colore en jaune.') + ' On vient d\u2019ajouter ' + SOLV[v][3] + '&nbsp;: <b>agitez</b>.'; }
      else if (choc > 0) { m = 'L\u2019agitation multiplie les contacts entre les deux liquides.'; }
      else if (!fini) { m = 'On laisse <b>décanter</b>…'; }
      else if (!SOLV[v][2]) { m = 'L\u2019eau et l\u2019éthanol sont <b>miscibles</b>&nbsp;: ils ne forment qu\u2019un seul liquide. Il n\u2019y a rien à séparer, l\u2019extraction est impossible.'; }
      else { m = 'Les deux liquides ne sont <b>pas miscibles</b>. ' + (u ? 'Les ions sont restés dans l\u2019<b>eau</b>&nbsp;: ' + SOLV[v][3] + ' ne les solvate pas.' : 'Presque tout le diiode est passé dans ' + SOLV[v][3] + ', où il est violet&nbsp;: on l\u2019a <b>extrait</b> de l\u2019eau.'); if (T.suite && v === 0 && !u) { T.suite(); } }
      if (m !== der) { der = m; msg.innerHTML = m; }
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.dataset.v) { v = +b.dataset.v; raz(); } else if (b.dataset.u) { u = +b.dataset.u; raz(); } else if (b.hasAttribute('data-raz')) { raz(); } else { vu = true; choc = 1.3; repos = 0; fini = false; } if (T.reveil) { T.reveil(); } });
    raz(); return { pas: pas, etat: function () { return [net().toFixed(2), repos.toFixed(1), fini, S.filter(function (k) { return G[k] === 2; }).length].join(' '); } };
  };

  /* ------------------------------------------------------------------ savon : tache de graisse d'aire constante, dont le contour s'arrondit quand les ions la recouvrent */
  Co.savon = function (el, T) {
    var W = 600, H = 318, q = 0, vise = 0, t = 0, der = '', base = 268, A = 9400;
    el.innerHTML = '<svg class="le-svg co-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Tache de graisse sur un tissu, dans de l’eau à laquelle on ajoute du savon"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>savon ajouté</span><input type="range" min="0" max="100" step="1" value="0"></label></div>';
    var svg = $(el, 'svg'), inp = $(el, 'input'), msg = $(el, '.le-m');
    function amphi(x, y, u, L) {   /* tête en (x, y), queue dans la direction u */
      var c = Math.cos(u), s = Math.sin(u), z = 'M' + f1(x) + ' ' + f1(y), k, n = 5, o; for (k = 1; k <= n; k++) { o = k % 2 ? 2.6 : -2.6; z += 'L' + f1(x + c * L * k / n - s * o) + ' ' + f1(y + s * L * k / n + c * o); }
      return '<path d="' + z + '" fill="none" stroke="' + T.queue + '" stroke-width="' + T.epd + '" stroke-linejoin="round" stroke-linecap="round"/><circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="6" fill="' + T.tete + '" stroke="' + (T.cerne || T.moins) + '" stroke-width="' + T.ep * .8 + '"/>';
    }
    function dessin() {
      var b, th = (64 + 116 * doux((q - .42) / .4)) * Math.PI / 180, R = Math.sqrt(A / (th - Math.sin(th) * Math.cos(th))), lift = doux((q - .82) / .18), yc = base + R * Math.cos(th) - lift * 62, cx = W / 2 + Math.sin(t * .8) * 5 * lift, i, n, k, f, x, y, dg, ns;
      b = '<rect x="2" y="58" width="' + (W - 4) + '" height="' + (base - 58) + '" fill="' + T.feau + '"/><rect x="2" y="' + base + '" width="' + (W - 4) + '" height="' + (H - base - 2) + '" fill="' + T.tissu + '"/>' + trait(2, 58, W - 2, 58, T.eau, T.epd * .8);
      for (i = 0; i < 24; i++) { b += trait(12 + i * 25, H - 8, 24 + i * 25, base + 8, T.fil, T.ep); }
      x = R * Math.sin(th); b += '<path d="' + (th > 3.12 ? 'M' + f1(cx - R) + ' ' + f1(yc) + 'a' + f1(R) + ' ' + f1(R) + ' 0 1 1 ' + f1(2 * R) + ' 0a' + f1(R) + ' ' + f1(R) + ' 0 1 1 ' + f1(-2 * R) + ' 0Z' : 'M' + f1(cx - x) + ' ' + (base) + 'A' + f1(R) + ' ' + f1(R) + ' 0 ' + (th > Math.PI / 2 ? 1 : 0) + ' 1 ' + f1(cx + x) + ' ' + (base) + 'Z') + '" fill="' + T.fgraisse + '" stroke="' + T.huile + '" stroke-width="' + T.ep + '"/>';
      b += txt(T, cx, Math.min(yc + 6, base - 16) + (th < 1.6 ? 0 : 0), 'graisse', 16, T.tgraisse);
      n = Math.max(3, Math.round(2 * R * th / 21)); dg = doux((q - .12) / .4) * n; k = th > 3.1 ? 0 : .5;
      for (i = 0; i < n; i++) { if ((i * 7 + 3) % n >= dg) { continue; } f = -th + 2 * th * (i + .5) / n; x = cx + (R + 7) * Math.sin(f); y = yc - (R + 7) * Math.cos(f); if (y > base - 13 && lift < .02) { continue; } b += amphi(x, y, Math.atan2(yc - y, cx - x) + Math.sin(t * 2.2 + i * 1.7) * .09, 27); }
      ns = Math.round(20 * borne(q / .22)); for (i = 0; i < 20; i++) { if ((i * 7) % 20 >= ns) { continue; } b += amphi(30 + i * 28.4, 63, -Math.PI / 2 + Math.sin(t * 1.9 + i * 2.1) * .16, 27); }
      if (q > .86) { f = borne((q - .86) / .14); [[92, 176], [508, 160]].forEach(function (z, j) { for (i = 0; i < 11; i++) { if (i >= 11 * f) { continue; } var u = i / 11 * 6.283 + t * .15 * (j ? 1 : -1); b += amphi(z[0] + 37 * Math.cos(u), z[1] + 37 * Math.sin(u) + Math.sin(t + j) * 3, u + Math.PI, 25); } }); }
      svg.innerHTML = b;
      var m = q < .02 ? 'La graisse ne se mélange pas à l\u2019eau&nbsp;: elle reste étalée sur le tissu.' : q < .2 ? 'Les ions du savon se rangent à la <b>surface</b> de l\u2019eau, tête dans l\u2019eau et queue dehors.' : q < .5 ? 'D\u2019autres plantent leur <b class="co-h">queue</b> dans la graisse et laissent leur <b class="co-e">tête</b> dans l\u2019eau.' : q < .84 ? 'La graisse se couvre de têtes <b class="co-e">hydrophiles</b>&nbsp;: l\u2019eau se glisse dessous, et la tache s\u2019arrondit.' : '<b class="ok">La tache est décrochée.</b> Entourée de têtes hydrophiles, elle part avec l\u2019eau de rinçage. Les ions en trop se regroupent en <b>micelles</b>.';
      if (m !== der) { der = m; msg.innerHTML = m; } if (T.suite && q > .3) { T.suite(); }
    }
    function pas(dt) { t += Math.min(dt, .05); q += (vise - q) * Math.min(1, dt * 5); dessin(); return true; }
    inp.addEventListener('input', function () { vise = +inp.value / 100; if (CALME) { q = vise; dessin(); } });
    dessin(); return { pas: pas };
  };

  /* habillage : aplats, traits épais */
  var T = { W: function () { return 620; }, txt: '#fff8e8', gris: '#c9d3d8', plus: '#ff8f7d', moins: '#8fcdff', fplus: '#ff7a66', fmoins: '#62baff', cerne: '#17242b', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', tige: '#dff1fa', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    eau: '#8fcdff', huile: '#ffd84d', nuage: '#c9a6ff', nua: .45, feau: '#2c6a98', fhuile: '#ffd84d1f', ceau: '#5fa8dc', chuile: '#f3c95a', cmel: '#b3bf9a', teau: '#a9dcff', thuile: '#ffe27a', verre: '#ffffff14', iodeau: '#ffe14a', iodorg: '#a3149a', cuivre: '#0d3f8f', fgraisse: '#f3c95a', tgraisse: '#17242b', tissu: '#8a5a44', fil: '#6c4433', queue: '#ffe27a', tete: '#62baff',
    ep: 1.8, eps: 3, epd: 3.6, gras: 800, police: 'Nunito, sans-serif',
    at: { H: ['#fff8e8', '#17242b', '#17242b'], O: ['#ff7a66', '#17242b', '#17242b'], F: ['#c6ef8a', '#17242b', '#17242b'], Cl: ['#7fd38a', '#17242b', '#17242b'], Br: ['#ffab73', '#17242b', '#17242b'], I: ['#d3b8ff', '#17242b', '#17242b'] },
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  function def(nom, debut) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'co-' + nom); inst.s.a = Co[nom](el, T, debut); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); }
  def('cristal'); def('london', 0); def('dissoudre'); def('ampoule'); def('savon');
})();
