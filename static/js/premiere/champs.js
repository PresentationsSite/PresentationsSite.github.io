/*
 * Présentation « Interactions et champs » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "champs" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   influence   un ballon chargé approché d'une boule métallique ou d'une bille isolante, neutres
 *   coulomb     deux charges réglables, leur distance, les deux forces et la courbe F(d)
 *   essai       charge (ou masse) d'essai que l'on déplace : force, champ, et leur rapport
 *   lignes      lignes de champ calculées, sonde, proton ou électron que l'on déplace
 *   mobiles     champ de deux charges opposées qui s'approchent puis s'éloignent (remplace depcharges.gif)
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/champs.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Interactions et champs : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Ch = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  function signe(x, y, r, s, c, w) { return trait(x - r, y, x + r, y, c, w) + (s > 0 ? trait(x, y - r, x, y + r, c, w) : ''); }
  /* boule chargée : s = 1, -1 ou 0 (neutre) ; masse : la même en jaune, sans signe */
  function charge(T, x, y, r, s) { return rond(x, y, r, s > 0 ? T.cp : s < 0 ? T.cm : T.metal, T.cT, T.ep) + (s ? signe(x, y, r * .5, s, '#fff', f1(Math.max(1.6, r * .16))) : ''); }
  function masse(T, x, y, r) { return rond(x, y, r, T.mas, T.cT, T.ep) + rond(x, y, Math.max(1.6, r * .09), T.cT); }
  function terre(T, x, y, r) { return rond(x, y, r, T.mer, T.cT, T.ep) + '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + (r / 50).toFixed(3) + ')">' + chem('M-34 -26Q-20 -42 0 -44Q6 -34 -6 -30Q-4 -18 -16 -14Q-20 -2 -30 -8Q-40 -12 -34 -26Z', T.ter2, 'none', 0) + chem('M8 -14Q24 -24 36 -14Q44 -2 34 12Q30 28 20 30Q10 16 12 4Q-2 -2 8 -14Z', T.ter2, 'none', 0) + chem('M-24 14Q-10 8 -6 20Q-10 34 -18 38Q-30 28 -24 14Z', T.ter2, 'none', 0) + '</g>'; }
  /* nom d'un vecteur, avec sa flèche ; l : lettre, i : indice */
  function vect(T, x, y, l, i, c, z) { z = (z || 18) * (T.zt || 1); return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z) + '" fill="' + c + '" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + l + (i ? '<tspan font-size="' + f1(z * .68) + '" dy="' + f1(z * .22) + '">' + i + '</tspan>' : '') + '</text>' + fleche(x - z * (i ? .28 + i.length * .17 : .38), y - z * .92, x + z * (i ? .3 - i.length * .05 : .42), y - z * .92, c, T.ep * .9); }

  /* ------------------------------------------------------------------ champ de charges ponctuelles [x, y, q] ; exposant 2 dans l'espace, 1 pour les plaques vues de profil */
  function champ(Q, x, y, p) { var u = 0, v = 0; Q.forEach(function (c) { var a = x - c[0], b = y - c[1], r = Math.sqrt(a * a + b * b) || .01, k = c[2] / Math.pow(r, (p || 2) + 1); u += a * k; v += b * k; }); return [u, v]; }
  /* une ligne de champ depuis (x, y), dans le sens du champ (s = 1) ou à rebours (s = -1) */
  function ligne(Q, x, y, s, p) {
    var L = [[x, y]], i, j, e, n, m, r, h, f; for (i = 0; i < 900; i++) {
      r = 1e9; for (j = 0; j < Q.length; j++) { r = Math.min(r, Math.hypot(x - Q[j][0], y - Q[j][1])); if (Q[j][2] * s < 0 && Math.hypot(x - Q[j][0], y - Q[j][1]) < 7) { L.push([Q[j][0], Q[j][1]]); return s > 0 ? L : L.reverse(); } }
      h = s * Math.max(2, Math.min(60, r * .07)); e = champ(Q, x, y, p); n = Math.hypot(e[0], e[1]); if (!n) { break; } f = champ(Q, x + e[0] / n * h / 2, y + e[1] / n * h / 2, p); m = Math.hypot(f[0], f[1]); if (!m) { break; } x += f[0] / m * h; y += f[1] / m * h; L.push([x, y]); if (Math.hypot(x, y) > 6000) { break; }
    } return s > 0 ? L : L.reverse();
  }
  function toutes(Q, n) { var L = [], pos = Q.some(function (c) { return c[2] > 0; }); Q.forEach(function (c) { if (pos ? c[2] > 0 : c[2] < 0) { var i, N = Math.round(n * Math.abs(c[2])), a; for (i = 0; i < N; i++) { a = (i + .5) * 6.283185 / N; L.push(ligne(Q, c[0] + 5 * Math.cos(a), c[1] + 5 * Math.sin(a), pos ? 1 : -1)); } } }); return L; }
  /* tracé, avec une pointe au milieu de la partie visible du cadre */
  function traceLigne(L, X0, Y0, X1, Y1, c, w) {
    var V = [], s = 0, i, d = '', a, b, l, z = 5 + w * 1.7, dd, g = 0, ok = false; for (i = 1; i < L.length; i++) { a = L[i - 1]; b = L[i]; if (b[0] > X0 && b[0] < X1 && b[1] > Y0 && b[1] < Y1) { if (g && i - g > 1) { V.push(null); } l = Math.hypot(b[0] - a[0], b[1] - a[1]); s += l; V.push([a, b, l]); g = i; } }
    L.forEach(function (q, k) { var p = L[k - 1], n = L[k + 1], z = function (u) { return u && u[0] > X0 - 30 && u[0] < X1 + 30 && u[1] > Y0 - 30 && u[1] < Y1 + 30; }; if (z(q) || z(p) || z(n)) { if (d && ok && k % 2 && z(q) && n) { return; } d += (ok ? 'L' : 'M') + f1(Math.max(-900, Math.min(1700, q[0]))) + ' ' + f1(Math.max(-900, Math.min(1700, q[1]))); ok = true; } else { ok = false; } }); var o = chem(d, 'none', c, w), m = s * .5; if (s < 26) { return o; }
    for (i = 0; i < V.length; i++) { if (!V[i]) { continue; } if (m <= V[i][2]) { a = V[i][0]; b = V[i][1]; dd = V[i][2]; var u = (b[0] - a[0]) / dd, v = (b[1] - a[1]) / dd, x = a[0] + u * m + u * z * .5, y = a[1] + v * m + v * z * .5; o += '<path d="M' + f1(x) + ' ' + f1(y) + 'L' + f1(x - u * z - v * z * .5) + ' ' + f1(y - v * z + u * z * .5) + 'L' + f1(x - u * z + v * z * .5) + ' ' + f1(y - v * z - u * z * .5) + 'Z" fill="' + c + '"/>'; break; } m -= V[i][2]; } return o;
  }
  function reseau(Q, n, X0, Y0, X1, Y1, c, w) { return toutes(Q, n).map(function (l) { return traceLigne(l, X0, Y0, X1, Y1, c, w); }).join(''); }
  /* deux plaques vues de profil, en x1 (+) et x2 (-), de y1 à y2 */
  function plaques(x1, x2, y1, y2) { var Q = [], i, N = 24; for (i = 0; i < N; i++) { Q.push([x1, y1 + (y2 - y1) * i / (N - 1), 1]); Q.push([x2, y1 + (y2 - y1) * i / (N - 1), -1]); } return Q; }
  function lignesPlaques(Q, x1, x2, y1, y2, n) { var L = [], i; for (i = 0; i < n; i++) { L.push(ligne(Q, x1 + 9, y1 + (y2 - y1) * (i + .5) / n, 1, 1)); } return L; }

  /* glisser un point du dessin */
  function glisser(svg, prend, bouge, fin) {
    var k = null; function pt(e) { var m = svg.getScreenCTM(), p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; p = p.matrixTransform(m.inverse()); return [p.x, p.y]; }
    svg.addEventListener('pointerdown', function (e) { var p = pt(e); k = prend(p[0], p[1]); if (k !== null) { e.preventDefault(); svg.setPointerCapture(e.pointerId); bouge(k, p[0], p[1]); } });
    svg.addEventListener('pointermove', function (e) { if (k === null) { return; } var p = pt(e); bouge(k, p[0], p[1]); });
    ['pointerup', 'pointercancel'].forEach(function (n) { svg.addEventListener(n, function () { if (k !== null) { k = null; if (fin) { fin(); } } }); });
  }
  function bornes(x, a, b) { return Math.max(a, Math.min(b, x)); }

  /* ------------------------------------------------------------------ influence : un corps neutre devant un ballon chargé */
  Ch.influence = function (el, T) {
    var s = -1, iso = 0, d = 10, D = 10, S = -1, t = 0, der = '', vu = {}, G = [], M = [], i, j;
    for (i = -4; i <= 4; i++) { for (j = -4; j <= 4; j++) { if (Math.hypot(i, j) < 4.2) { G.push([i / 4.75, j / 4.75, 0]); } } }
    for (i = -5; i <= 5; i++) { for (j = -4; j <= 4; j++) { var gx = i * .3 + (j % 2 ? .15 : 0), gy = j * .235; if (Math.hypot(gx, gy) < .86) { M.push([gx, gy, (i * 7 + j * 13 + 50) % 6 * 1.05 + .4]); } } }
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 's', ['ballon \u2212', 'ballon +']) + choixDe(T, 'o', ['boule métallique', 'bille de polystyrène']) + '</div><svg class="le-svg ch-large" role="img" aria-label="Ballon chargé approché d\u2019une boule neutre suspendue à un fil"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>approcher le ballon</span><input type="range" min="0" max="100" value="0"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input');
    function pas(dt) { t += dt; var f = 1 - Math.exp(-8 * dt); D += (d - D) * f; S += (s - S) * f; if (Math.abs(d - D) + Math.abs(s - S) > .002) { dessin(); } return true; }
    function dessin() {
      var L = estLarge(el), W = L ? 700 : 400, H = 330, R = L ? 74 : 56, rb = L ? 58 : 42, X = (L ? 500 : 290) - 30 * (1 - D / 10), Y = 190, xb = X - R - rb - 22 - D * (L ? 18 : 8), b = '', pr = Math.pow(1 - D / 10, 1.4), a = pr * (Math.abs(S)), sg = S < 0 ? -1 : 1, F1 = 118 * pr, F2 = F1 * .42, k = L ? 1 : .72;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); b += trait(L ? 500 : 290, 0, X, Y - R, T.gris, T.eps);
      b += chem('M' + f1(xb) + ' ' + (Y + rb * 1.12) + 'Q' + f1(xb - 14) + ' ' + (Y + rb + 14) + ' ' + f1(xb + 2) + ' ' + (Y + rb + 24), 'none', T.gris, T.ep) + '<ellipse cx="' + f1(xb) + '" cy="' + Y + '" rx="' + rb + '" ry="' + f1(rb * 1.13) + '" fill="' + (S < 0 ? T.cm : T.cp) + '" stroke="' + T.cT + '" stroke-width="' + T.ep + '"/>';
      for (i = 0; i < 9; i++) { b += signe(xb + rb * .74 * Math.cos(i * .7 - 2.8), Y + rb * .84 * Math.sin(i * .7 - 2.8), 6 * (L ? 1 : .8), S, '#fff', 2.2); }
      b += rond(X, Y, R, iso ? T.papier : T.creux, T.vtr, T.eps); var bl = '', rg = '';
      (iso ? M : G).forEach(function (g) {
        var x = g[0] * R, y = g[1] * R, w, dx; if (iso) { var c0 = Math.cos(g[2]) * (1 - a) + (S < 0 ? 1 : -1) * a * 1.6, s0 = Math.sin(g[2]) * (1 - a) * (a > .55 ? .4 : 1), n = Math.hypot(c0, s0) || 1, q = R * .06; c0 /= n; s0 /= n; bl += trait(X + x, Y + y, X + x + c0 * q, Y + y + s0 * q, T.cm, f1(R * .105)); rg += trait(X + x, Y + y, X + x - c0 * q, Y + y - s0 * q, T.cp, f1(R * .105)); }
        else { w = Math.sqrt(Math.max(0, R * R * .86 - y * y)); dx = -S * a * R * .3; rg += signe(X + x, Y + y, R * .05, 1, T.cp, f1(R * .024 + .4)); bl += rond(X + bornes(x + dx, -w, w) + R * .05, Y + y + R * .045, R * .05, T.cm); }
      });
      b += rg + bl; var y1 = Y + R + 30;
      if (F1 > 7) { b += fleche(X - R * .55, y1, X - R * .55 - F1 * k, y1, T.b, T.epd * 1.5) + fleche(X + R * .55, y1, X + R * .55 + F2 * k + 5, y1, T.gris, T.epd * 1.2) + txt(T, X - R * .55 - 4, y1 + 24, 'côté proche\u00a0: attiré', L ? 15 : 14, T.b, L ? 'end' : 'end') + txt(T, X + R * .55, y1 + 24, L ? 'côté éloigné\u00a0: repoussé' : 'loin\u00a0: repoussé', L ? 15 : 14, T.gris, L ? 'start' : 'middle'); }
      svg.innerHTML = b;
      var m = d > 7 ? 'La ' + (iso ? 'bille' : 'boule') + ' est neutre&nbsp;: autant de charges + que de charges \u2212, réparties partout.' : iso ? 'Aucun électron ne quitte sa molécule. Mais chacune se déforme ou s\u2019oriente, et présente au ballon son côté <b style="color:' + (s < 0 ? T.cp : T.a) + '">' + (s < 0 ? 'positif' : 'négatif') + '</b>&nbsp;: la bille est <b>attirée</b>.' : 'Les électrons libres du métal ' + (s < 0 ? 'fuient' : 'accourent vers') + ' le ballon. Le côté proche devient <b style="color:' + (s < 0 ? T.cp : T.a) + '">' + (s < 0 ? 'positif' : 'négatif') + '</b>&nbsp;: la boule est <b>attirée</b>, tout en restant neutre.';
      if (m !== der) { der = m; msg.innerHTML = m; }
    }
    function note() { if (d < 5) { vu[s] = 1; } if (vu[1] && T.suite) { T.suite(); } }
    r.addEventListener('input', function () { d = 10 - r.value / 10; note(); if (CALME) { D = d; dessin(); } if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-s')) { s = b.getAttribute('data-s') === '1' ? 1 : -1; actif(el, 's', s > 0 ? 1 : 0); } if (b.hasAttribute('data-o')) { iso = +b.getAttribute('data-o'); actif(el, 'o', iso); } if (CALME) { S = s; } note(); dessin(); if (T.reveil) { T.reveil(); } });
    actif(el, 's', 0); actif(el, 'o', 0); dessin(); return { pas: pas, etat: function () { return s + ' ' + iso + ' ' + d; } };
  };

  /* ------------------------------------------------------------------ loi de Coulomb : deux charges, leur distance, les deux forces ; charges en nC, distances en cm, forces en µN */
  Ch.coulomb = function (el, T) {
    var a = 2, b = -2, d = 6, der = '';
    function cur(n, l, x, y, p, v) { return '<label class="le-cur"><span data-e="' + n + '">' + l + '</span><input type="range" data-n="' + n + '" min="' + x + '" max="' + y + '" step="' + p + '" value="' + v + '"></label>'; }
    el.innerHTML = '<svg class="le-svg ch-large" role="img" aria-label="Deux charges, les forces qu\u2019elles exercent l\u2019une sur l\u2019autre et la courbe de la force en fonction de la distance"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + ' ch-curs">' + cur('a', '', -3, 3, 1, 2) + cur('b', '', -3, 3, 1, -2) + cur('d', '', 4, 12, .5, 6) + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function sig(x) { return (x > 0 ? '+' : x < 0 ? '\u2212' : '') + Math.abs(x); }
    function F(x) { return 89.9 * a * b / (x * x); }
    function dessin() {
      var L = estLarge(el), W = L ? 700 : 400, H = L ? 400 : 440, u = L ? 44 : 26, m = W / 2, xa = m - d * u / 2, xb = m + d * u / 2, y = 78, f = F(d), l = Math.abs(f) * (L ? 2.4 : 1.4), g = '', s = f < 0 ? 1 : -1, ra = 13 + 3 * Math.abs(a), rb = 13 + 3 * Math.abs(b), i, c = f ? T.b : T.gris;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); g += trait(xa, y, xb, y, T.trait, T.ep, ' stroke-dasharray="4 5"') + fleche(m - 20, y + 32, m + 20, y + 32, T.u, T.epd) + vect(T, m + 42, y + 40, 'u', 'AB', T.u, 17);
      if (l > 5) { g += fleche(xa, y, xa + s * (l + ra), y, c, T.epd * 1.7) + fleche(xb, y, xb - s * (l + rb), y, c, T.epd * 1.7); }
      g += charge(T, xa, y, ra, a) + charge(T, xb, y, rb, b) + txt(T, xa, y + ra + 20, 'A', 16) + txt(T, xb, y + rb + 20, 'B', 16);
      if (l > 5) { g += vect(T, xa + (s > 0 ? 6 : -Math.min(l, 40) - 8), y - ra - 12, 'F', 'B/A', c, 18) + vect(T, xb + (s > 0 ? -6 : Math.min(l, 40) + 12), y - rb - 12, 'F', 'A/B', c, 18); }
      g += trait(xa, y + 60, xb, y + 60, T.gris, T.ep) + trait(xa, y + 55, xa, y + 65, T.gris, T.ep) + trait(xb, y + 55, xb, y + 65, T.gris, T.ep) + txt(T, m, y + 80, dec(d, d % 1 ? 1 : 0) + ' cm', 15, T.gris);
      var x0 = L ? 70 : 52, gx = (L ? 380 : 320) / 12, y0 = L ? 366 : 312, gy = L ? 2.6 : 1.7, X = function (v) { return x0 + v * gx; }, Y = function (v) { return y0 - Math.min(56, Math.abs(v)) * gy; }, p = '';
      g += fleche(x0, y0, x0 + gx * 12.8, y0, T.trait, T.ep * 1.2) + fleche(x0, y0, x0, y0 - 62 * gy, T.trait, T.ep * 1.2) + txt(T, x0 + 8, y0 - 62 * gy + 8, 'force (µN)', 14, T.gris, 'start') + txt(T, x0 + gx * 12.6, y0 - 26, 'distance (cm)', 14, T.gris, 'end'); [0, 4, 8, 12].forEach(function (v) { g += trait(X(v), y0, X(v), y0 + 5, T.trait, T.ep) + txt(T, X(v), y0 + 21, v, 14, T.gris); });
      if (f) { for (i = 40; i <= 120; i += 2) { p += (p ? 'L' : 'M') + f1(X(i / 10)) + ' ' + f1(Y(F(i / 10))); } g += chem(p, 'none', T.b, T.eps * 1.3) + trait(X(d), y0, X(d), Y(f), T.b, T.ep, ' stroke-dasharray="3 4"') + rond(X(d), Y(f), 6.5, T.b, T.cT, T.ep); }
      var q = L ? [486, 246] : [60, 372]; g += txt(T, q[0], q[1], 'valeur des deux forces', 15, T.gris, 'start') + txt(T, q[0], q[1] + 32, dec(Math.abs(f), Math.abs(f) < 10 ? 1 : 0) + ' µN', 25, c, 'start');
      svg.innerHTML = g; [['a', '<i>q</i><sub>A</sub>&nbsp;: ' + sig(a) + '&nbsp;nC'], ['b', '<i>q</i><sub>B</sub>&nbsp;: ' + sig(b) + '&nbsp;nC'], ['d', 'distance&nbsp;: ' + dec(d, d % 1 ? 1 : 0) + '&nbsp;cm']].forEach(function (z) { $(el, '[data-e="' + z[0] + '"]').innerHTML = z[1]; });
      var k = !f ? 'Une charge nulle&nbsp;: pas de force.' : (f > 0 ? '<b>Même signe</b>&nbsp;: les charges se repoussent.' : '<b>Signes contraires</b>&nbsp;: les charges s\u2019attirent.') + ' ' + (Math.abs(a) !== Math.abs(b) ? 'Même si l\u2019une est plus grosse que l\u2019autre, les deux forces ont la même valeur.' : 'Les deux forces ont la même valeur et des sens opposés.');
      if (k !== der) { der = k; msg.innerHTML = k; }
    }
    el.addEventListener('input', function (e) { var n = e.target.getAttribute('data-n'), v = +e.target.value; if (n === 'a') { a = v; } if (n === 'b') { b = v; } if (n === 'd') { d = v; } dessin(); if (a * b && Math.abs(a) !== Math.abs(b) && T.suite) { T.suite(); } });
    dessin(); return { pas: function () { return true; }, etat: function () { return a + ' ' + b + ' ' + d + ' F=' + F(d).toFixed(1); } };
  };

  /* ------------------------------------------------------------------ charge d'essai : la force dépend de ce que l'on place, le champ non */
  Ch.essai = function (el, T) {
    var src = 0, e = 0, P = null, C = [], der = '', grille = false, W, H, X, Y, L, NQ = ['+1 nC', '+2 nC', '\u22121 nC'], VQ = [1, 2, -1], NM = ['1 kg', '2 kg', '3 kg'];
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 's', ['source +', 'source \u2212', 'la Terre']) + '<div class="' + T.seg + '">' + [0, 1, 2].map(function (i) { return bouton('', 'data-c="' + i + '"', ''); }).join('') + '</div></div><svg class="le-svg ch-large ch-gl" data-prevent-swipe role="img" aria-label="Une source, et un objet d\u2019essai que l\u2019on déplace pour sonder le champ autour d\u2019elle"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-garde', 'Marquer le champ ici') + bouton(T.bt, 'data-tout', 'Partout') + bouton(T.bt, 'data-raz', 'Effacer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function cadre() { var l = estLarge(el); if (l === L) { return; } L = l; W = L ? 700 : 400; H = L ? 420 : 470; X = W / 2; Y = L ? 200 : 190; P = [X + (L ? 120 : 84), Y - (L ? 64 : 62)]; C = []; }
    function E(x, y) { var a = x - X, b = y - Y, r = Math.max(40, Math.hypot(a, b)), k = (src ? -1 : 1) * Math.min(165, 92 * 9000 / (r * r)), n = Math.hypot(a, b) || 1; return [a / n * k, b / n * k, r]; }
    function dessin() {
      cadre(); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); var b = boite(1, 1, W - 2, H - 72, T.surno === '#fff' ? '#FCFDFF' : '#ffffff0f', T.bord === 'none' ? '#ffffff2b' : T.bord, T.ep, 14), R = src === 2 ? 40 : 24, g, q = src === 2 ? e + 1 : VQ[e], n = src === 2 ? 'G' : 'E', x, y;
      if (grille) { for (x = X % 46; x < W - 8; x += 46) { for (y = Y % 46; y < H - 78; y += 46) { if (Math.hypot(x - X, y - Y) > 50) { g = E(x, y); var l = Math.hypot(g[0], g[1]), f = Math.min(1, 40 / l); if (l > 4 && x + g[0] * f > 4 && y + g[1] * f > 4 && x + g[0] * f < W - 4 && y + g[1] * f < H - 76) { b += fleche(x, y, x + g[0] * f, y + g[1] * f, T.ch, T.ep * 1.2); } } } } }
      C.forEach(function (c) { g = E(c[0], c[1]); b += fleche(c[0], c[1], c[0] + g[0], c[1] + g[1], T.ch, T.epd) + rond(c[0], c[1], 2.6, T.ch); });
      b += src === 2 ? terre(T, X, Y, R) : charge(T, X, Y, R, src ? -1 : 1); g = E(P[0], P[1]);
      b += '<g opacity="' + (T.surno === '#fff' ? .6 : 1) + '">' + fleche(P[0], P[1], P[0] + g[0], P[1] + g[1], T.ch, T.epd * 3.4) + '</g>' + fleche(P[0], P[1], P[0] + g[0] * q * .62, P[1] + g[1] * q * .62, T.b, T.epd * 1.5);
      var ux = g[0] / Math.hypot(g[0], g[1]), uy = g[1] / Math.hypot(g[0], g[1]), le = Math.hypot(g[0], g[1]), lf = le * .62 * q, sgn = lf < 0 ? -1 : 1;
      b += src === 2 ? masse(T, P[0], P[1], 8 + 2.5 * e) : charge(T, P[0], P[1], q === 2 ? 12.5 : 10, q); var nx = -uy, ny = ux; if (ny > 0) { nx = -nx; ny = -ny; }
      b += vect(T, bornes(P[0] + ux * le * .72 + nx * 26, 20, W - 22), bornes(P[1] + uy * le * .72 + ny * 26 + 6, 26, H - 84), src === 2 ? '\uD835\uDCA2' : 'E', '', T.ch, 20) + vect(T, bornes(P[0] + ux * (lf * .6 + sgn * 10) - nx * 25, 20, W - 22), bornes(P[1] + uy * (lf * .6 + sgn * 10) - ny * 25 + 6, 26, H - 84), 'F', '', T.b, 20);
      /* échelles : 1 cm pour 30 px autour d'une charge de 1 nC ; rayon de la Terre pour 40 px */
      var r = Math.hypot(P[0] - X, P[1] - Y), Ev = src === 2 ? 9.81 * 1600 / (r * r) : 8.99 / Math.pow(r / 3000, 2), Fv = src === 2 ? Ev * q : Ev * Math.abs(q) / 1000, y2 = H - 46, c3 = L ? [118, 350, 582] : [70, 200, 330], u1 = src === 2 ? 'N' : 'µN', EV = src === 2 ? dec(Ev, 1) + ' N/kg' : dec(Math.round(Ev / 100) / 10, 1) + ' kN/C';
      b += txt(T, c3[0], y2, src === 2 ? 'force subie' : 'force subie', 14, T.gris) + txt(T, c3[0], y2 + 27, dec(Fv, 1) + ' ' + u1, L ? 21 : 18, T.b) + txt(T, c3[1], y2, src === 2 ? 'masse d\u2019essai' : 'charge d\u2019essai', 14, T.gris) + txt(T, c3[1], y2 + 27, src === 2 ? NM[e] : NQ[e], L ? 21 : 18) + txt(T, c3[2], y2, 'force ÷ ' + (src === 2 ? 'masse' : 'charge'), 14, T.gris) + txt(T, c3[2], y2 + 27, EV, L ? 21 : 18, T.ch) + txt(T, (c3[0] + c3[1]) / 2, y2 + 24, '÷', 20, T.gris) + txt(T, (c3[1] + c3[2]) / 2, y2 + 24, '=', 20, T.gris);
      svg.innerHTML = b; $$(el, '[data-c]').forEach(function (z, i) { z.textContent = src === 2 ? NM[i] : NQ[i]; }); actif(el, 's', src); actif(el, 'c', e);
      var m = !e ? (src === 2 ? 'Déplacer la masse d\u2019essai autour de la Terre.' : 'Déplacer la charge d\u2019essai autour de la source.') + ' La flèche <b style="color:' + T.ch + '">violette</b> est le champ, l\u2019<b style="color:' + T.b + '">orange</b> la force.' : src === 2 ? 'La masse d\u2019essai a changé, la force aussi. Leur <b>rapport</b> est resté le même&nbsp;: il ne dépend que du lieu.' : e === 1 ? 'Charge doublée, force doublée&nbsp;: le <b>rapport</b> n\u2019a pas bougé. Il ne dépend que du lieu.' : 'La force s\u2019est retournée. Le champ, lui, est resté le même&nbsp;: il était là avant la charge d\u2019essai.';
      if (m !== der) { der = m; msg.innerHTML = m; }
    }
    glisser(svg, function (x, y) { return Math.hypot(x - P[0], y - P[1]) < 40 || y < H - 74 ? 0 : null; }, function (k, x, y) { x = bornes(x, 14, W - 14); y = bornes(y, 14, H - 86); var a = x - X, b = y - Y, r = Math.hypot(a, b) || 1, m = src === 2 ? 56 : 52; if (r < m) { x = X + a / r * m; y = Y + b / r * m; } P = [x, y]; dessin(); });
    el.addEventListener('click', function (z) { var b = z.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-s')) { src = +b.getAttribute('data-s'); C = []; e = 0; grille = false; } if (b.hasAttribute('data-c')) { e = +b.getAttribute('data-c'); if (e === 1 && T.suite) { T.suite(); } } if (b.hasAttribute('data-garde')) { C.push(P.slice()); } if (b.hasAttribute('data-tout')) { grille = true; } if (b.hasAttribute('data-raz')) { C = []; grille = false; } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return true; }, etat: function () { return src + ' ' + e + ' ' + P.map(Math.round); } };
  };

  /* ------------------------------------------------------------------ lignes de champ : une sonde que l'on promène, un électron ou un proton que l'on y place */
  Ch.lignes = function (el, T) {
    var q = 0, k = 0, P, S, L, W, H, R = '', der = '', cl = '', N = ['+', '\u2212', '+ et \u2212', '+ et +', 'deux plaques', 'la Terre'];
    el.innerHTML = choixDe(T, 'q', N) + '<svg class="le-svg ch-large ch-gl" data-prevent-swipe role="img" aria-label="Lignes de champ, et champ au point où l\u2019on place la sonde"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + choixDe(T, 'k', ['sonde', 'proton', 'électron']) + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function init() { L = estLarge(el); W = L ? 700 : 400; H = L ? 420 : 400; var m = W / 2, h = H / 2, e = L ? 105 : 74; S = q < 2 ? [[m, h, q ? -1 : 1]] : q === 2 ? [[m - e, h, 1], [m + e, h, -1]] : q === 3 ? [[m - e, h, 1], [m + e, h, 1]] : q === 4 ? plaques(m - 100, m + 100, h - 160, h + 160) : [[m, h, -1]]; P = q === 4 ? [m - 40, h - 12] : q < 2 || q === 5 ? [m + (L ? 105 : 80), h - 70] : [m, h - (q === 3 ? 90 : 62)]; if (q === 5 && k) { k = 0; } reg(); dessin(); }
    function reg() { var c = T.ch, w = T.eps, m = W / 2, h = H / 2; R = q === 4 ? lignesPlaques(S, m - 100, m + 100, h - 160, h + 160, 13).map(function (l) { return traceLigne(l, 0, 0, W, H, c, w); }).join('') : reseau(S, 16, 6, 6, W - 6, H - 6, c, w); }
    function dessin() {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); var b = '<clipPath id="' + id + '"><rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="14"/></clipPath>' + boite(1, 1, W - 2, H - 2, T.surno === '#fff' ? '#FCFDFF' : '#ffffff0f', T.bord === 'none' ? '#ffffff2b' : T.bord, T.ep, 14) + '<g clip-path="url(#' + id + ')"><g opacity="' + (T.surno === '#fff' ? .62 : .8) + '">' + R + '</g>', m = W / 2, h = H / 2, i;
      if (q === 4) { [[m - 100, 1], [m + 100, -1]].forEach(function (p) { b += boite(p[0] - 7, h - 168, 14, 336, p[1] > 0 ? T.cp : T.cm, T.cT, T.ep, 4); for (i = 0; i < 9; i++) { b += signe(p[0], h - 144 + i * 36, 4, p[1], '#fff', 1.8); } }); } else if (q === 5) { b += terre(T, m, h, 34); } else { S.forEach(function (c) { b += charge(T, c[0], c[1], 17, c[2]); }); }
      var e = champ(S, P[0], P[1], q === 4 ? 1 : 2), n = Math.hypot(e[0], e[1]) || 1e-9, r0 = q === 4 ? .28 : 1 / (90 * 90), l = 95 * n / r0, u = e[0] / n, v = e[1] / n, lm = Math.min(l, 150), s = k === 2 ? -1 : 1, c = k ? T.b : T.txt;
      b += trait(P[0] - u * 90, P[1] - v * 90, P[0] + u * 90, P[1] + v * 90, T.gris, T.ep, ' stroke-dasharray="4 5"'); if (lm > 6) { b += fleche(P[0], P[1], P[0] + u * lm, P[1] + v * lm, T.ch, T.epd * 1.9) + vect(T, bornes(P[0] + u * lm * .8 - v * 20, 18, W - 18), bornes(P[1] + v * lm * .8 + u * 20 + 6, 26, H - 10), q === 5 ? '\uD835\uDCA2' : 'E', '', T.ch, 20); if (k) { b += fleche(P[0], P[1], P[0] + s * u * lm * .8, P[1] + s * v * lm * .8, T.b, T.epd * 1.5) + vect(T, bornes(P[0] + s * u * lm * .62 + v * 22, 18, W - 18), bornes(P[1] + s * v * lm * .62 - u * 22 + 6, 26, H - 10), 'F', '', T.b, 20); } }
      b += (k ? charge(T, P[0], P[1], k === 1 ? 11 : 8.5, s) : rond(P[0], P[1], 7, T.fond, T.txt, T.epd)) + '</g>'; svg.innerHTML = b; actif(el, 'q', q); actif(el, 'k', k); $$(el, '[data-k]').forEach(function (z, i) { z.disabled = q === 5 && i > 0; });
      var z = k === 1 ? 'La charge du proton est positive&nbsp;: la force a le <b>même sens</b> que le champ.' : k === 2 ? 'La charge de l\u2019électron est négative&nbsp;: la force est de <b>sens opposé</b> au champ.' : q === 4 ? 'Entre les plaques, loin des bords, le champ est partout le même&nbsp;: lignes parallèles, régulièrement espacées. On dit qu\u2019il est <b>uniforme</b>.' : lm <= 6 ? 'Ici le champ est presque nul&nbsp;: les lignes s\u2019écartent les unes des autres.' : l > 165 ? 'Lignes <b>serrées</b>&nbsp;: champ intense.' : l < 50 ? 'Lignes <b>écartées</b>&nbsp;: champ faible.' : 'Déplacer la sonde' + (q === 2 || q === 3 ? ', ou les charges' : '') + '. En chaque point, le champ est <b>tangent</b> à la ligne.';
      if (z !== der) { der = z; msg.innerHTML = z; }
    }
    var id = 'chcl' + Math.random().toString(36).slice(2, 8);
    glisser(svg, function (x, y) { var j; if (Math.hypot(x - P[0], y - P[1]) < 26) { return -1; } if (q === 2 || q === 3) { for (j = 0; j < 2; j++) { if (Math.hypot(x - S[j][0], y - S[j][1]) < 26) { return j; } } } return -1; }, function (j, x, y) { x = bornes(x, 10, W - 10); y = bornes(y, 10, H - 10); if (j < 0) { P = [x, y]; if (q !== 4) { S.forEach(function (c) { var a = P[0] - c[0], b = P[1] - c[1], r = Math.hypot(a, b) || 1, m = q === 5 ? 48 : 34; if (r < m) { P = [c[0] + a / r * m, c[1] + b / r * m]; } }); } } else { var o = S[1 - j]; if (Math.hypot(x - o[0], y - o[1]) > 60) { S[j] = [x, y, S[j][2]]; reg(); } } dessin(); });
    el.addEventListener('click', function (z) { var b = z.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); init(); } if (b.hasAttribute('data-k')) { k = +b.getAttribute('data-k'); if (k === 2 && T.suite) { T.suite(); } dessin(); } });
    init(); return { pas: function () { if (estLarge(el) !== L) { init(); } return true; }, etat: function () { return N[q] + ' ' + k + ' ' + P.map(Math.round); } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', cp: '#ff6a5c', cm: '#5fb4ff', ch: '#dcc0ff', fch: '#8a5fd0', u: '#9be86a', mas: '#ffd84d', tmas: '#17242b', mer: '#5fb4ff', ter2: '#8fd36a', cC: '#2f3d45', cH: '#fff8e8', cO: '#ff6a5c', cT: '#17242b', fl1: '#ffd84d', fl2: '#ff8a3c', fl3: '#5fb4ff', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['influence', 'coulomb', 'essai', 'lignes'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'ch-' + nom); T.zt = 1.1; inst.s.a = Ch[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });

  /* ------------------------------------------------------------------ deux charges opposées en mouvement : une flèche du champ en chaque point, posée directement sur le fond de la diapo.
     Direction et sens exacts ; la longueur et la couleur (du mauve au jaune) suivent la valeur du champ, sur une échelle resserrée pour que les flèches lointaines restent visibles. */
  SonW.def('mobiles', { build: function (el, inst) {
    var W = 1240, H = 530, CY = H / 2, R = 21, PAS = 29, DEMI = 3, LOIN = 440, PRES = 34, NC = 12, cv = document.createElement('canvas'), x, P = [], C = [], i, j, e = 0; el.classList.add('ch-mobiles');
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Vecteurs champ autour de deux charges opposées qui s\u2019approchent puis s\u2019éloignent'); el.appendChild(cv);
    for (j = 0; j * PAS * .866 < H + PAS; j++) { for (i = 0; i * PAS < W + PAS; i++) { P.push([(i + (j % 2) / 2) * PAS + (Math.random() - .5) * 9, j * PAS * .866 + (Math.random() - .5) * 9]); } }   /* réseau régulier, un peu bousculé */
    [[0, 158, 128, 214], [.35, 214, 190, 255], [.65, 255, 248, 232], [1, 255, 216, 77]].forEach(function (c, k, T) { if (!k) { return; } var a = T[k - 1]; for (i = 0; i < NC; i++) { var u = i / (NC - 1), v = (u - a[0]) / (c[0] - a[0]); if (v >= 0 && v <= 1) { C[i] = 'rgb(' + [1, 2, 3].map(function (z) { return Math.round(a[z] + (c[z] - a[z]) * v); }).join(',') + ')'; } } });
    function dessin(d) {   /* d : distance de chaque charge au centre */
      var k = Math.min(3, Math.max(1, cv.getBoundingClientRect().width / W * (window.devicePixelRatio || 1))), xa = W / 2 - d, xb = W / 2 + d, T = [], p, q, u, v, n, m, t, L, g; if (!x || Math.abs(cv.width - W * k) > 2) { cv.width = Math.round(W * k); cv.height = Math.round(H * k); x = cv.getContext('2d'); }
      x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, W, H); for (i = 0; i < NC; i++) { T.push([]); }
      for (i = 0; i < P.length; i++) {
        p = P[i]; u = p[0] - xa; q = p[0] - xb; v = p[1] - CY; n = u * u + v * v; m = q * q + v * v; if (n < 1100 || m < 1100) { continue; }   /* pas de flèche sous les charges */
        n = Math.pow(n, -1.5); m = Math.pow(m, -1.5); u = u * n - q * m; v = v * n - v * m; n = Math.sqrt(u * u + v * v) || 1e-12; t = borne((Math.log(n) / Math.LN10 + 5.7) / 2);
        T[Math.round(t * (NC - 1))].push(p[0], p[1], u / n, v / n, 9 + 19 * t);
      }
      x.lineCap = 'round';
      T.forEach(function (a, z) {
        var w = 1.7 + 1.5 * z / (NC - 1); x.strokeStyle = x.fillStyle = C[z]; x.lineWidth = w;
        x.beginPath(); for (j = 0; j < a.length; j += 5) { L = a[j + 4] / 2; g = L - 2.2 * w; x.moveTo(a[j] - a[j + 2] * L, a[j + 1] - a[j + 3] * L); x.lineTo(a[j] + a[j + 2] * g, a[j + 1] + a[j + 3] * g); } x.stroke();
        x.beginPath(); for (j = 0; j < a.length; j += 5) { L = a[j + 4] / 2 + 1; g = L - 3.6 * w; u = a[j + 2]; v = a[j + 3]; n = 1.8 * w; x.moveTo(a[j] + u * L, a[j + 1] + v * L); x.lineTo(a[j] + u * g - v * n, a[j + 1] + v * g + u * n); x.lineTo(a[j] + u * g + v * n, a[j + 1] + v * g - u * n); x.closePath(); } x.fill();
      });
      [[xa, T0.cp, 1], [xb, T0.cm, 0]].forEach(function (c) {
        x.fillStyle = c[1]; x.strokeStyle = '#fff8e8'; x.lineWidth = 3; x.beginPath(); x.arc(c[0], CY, R, 0, 7); x.fill(); x.stroke();
        x.lineWidth = 4.5; x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(c[0] - 10, CY); x.lineTo(c[0] + 10, CY); if (c[2]) { x.moveTo(c[0], CY - 10); x.lineTo(c[0], CY + 10); } x.stroke();
      });
    }
    var T0 = T;
    inst.s.pas = function (dt) { e = (e + dt) % (2 * DEMI); dessin(PRES + (LOIN - PRES) * (1 + Math.cos(Math.PI * e / DEMI)) / 2); }; inst.s.dessin = dessin; dessin(190);
  }, enter: function (el, inst) { inst.s.pas(0); }, tick: function (el, inst, t, dt) { if (!CALME) { inst.s.pas(Math.min(dt, .05)); } else { inst.s.dessin(190); } } });
})();
