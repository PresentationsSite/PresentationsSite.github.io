/*
 * Soleil — petit film « l'origine solaire de nos énergies » (data-w="origine-solaire").
 * Scènes : introduction, biomasse, énergies fossiles, hydraulique, éolien, bilan.
 * Tout est calculé à partir du temps T du film (aucun état caché) : on peut donc avancer, reculer ou changer de chapitre librement.
 */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, TAU = Math.PI * 2, W = 900, H = 486, YB = 428; // YB : haut du bandeau des sous-titres
  var OR = '#ffd166', INK = '#eef1ff';
  var sm = U.smooth, lp = U.lerp, cl = U.clamp;
  function rnd(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function fr(x) { return x - Math.floor(x); }

  S.register('origine-solaire', function (root) {
    var st = S.stage(root, W, H), g = st.g, T = 0, play = true, CH;
    var ctrl = UI.row(root);
    var bp = UI.btn(ctrl, '', function () { if (T >= FIN) T = 0; else play = !play; if (T === 0) play = true; etat(); }, 'main');
    bp.style.minWidth = '7.6em';
    var ch = UI.chips(ctrl, [{ id: 1, label: 'Biomasse', color: '#8be36b' }, { id: 2, label: 'Fossiles', color: '#d9a066' }, { id: 3, label: 'Hydraulique', color: '#5cc8ff' }, { id: 4, label: 'Éolien', color: '#7ef0de' }, { id: 5, label: 'Bilan', color: OR }], { onchange: function (id) { T = CH[id].t0 + .01; play = true; etat(); } });
    function etat() { bp.textContent = T >= FIN ? '↺ Revoir' : play ? '❚❚ Pause' : '▶ Lecture'; }

    /* ------------------------------------------------------------ outils de dessin */
    function lg(x0, y0, x1, y1, c) { var q = g.createLinearGradient(x0, y0, x1, y1); c.forEach(function (k) { q.addColorStop(k[0], k[1]); }); return q; }
    function rd(x, y, r, c, fx, fy) { var q = g.createRadialGradient(fx == null ? x : fx, fy == null ? y : fy, 0, x, y, r); c.forEach(function (k) { q.addColorStop(k[0], k[1]); }); return q; }
    function mixc(a, b, t) { return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(lp(a[i], b[i], cl(t, 0, 1))); }).join(',') + ')'; }
    function disque(x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    function poly(p, c) { g.beginPath(); p.forEach(function (q, i) { i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); if (c) { g.fillStyle = c; g.fill(); } }
    /** images fixes dessinées une seule fois (décors, feuillage, nuages…), refaites si la résolution change */
    var IM = {}, IMq = 0;
    function image(nom, w, h, f, k) {
      if (IMq !== st.q) { IM = {}; IMq = st.q; }
      if (!IM[nom]) { var c = document.createElement('canvas'), q = st.q * (k || 1), g0 = g; c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); g = c.getContext('2d'); g.scale(q, q); f(); g = g0; IM[nom] = c; }
      return IM[nom];
    }
    function decor(nom, f) { g.drawImage(image(nom, W, YB, f), 0, 0, W, YB); }
    /** bruit doux à une dimension, entre -1 et 1 */
    function bruit(x) { function h(n) { var s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; } var i = Math.floor(x), f = x - i; f = f * f * (3 - 2 * f); return lp(h(i), h(i + 1), f); }

    /* textes : ombre douce (txt) ou étiquette arrondie (etiq) */
    function txt(s, x, y, col, sz, al, w, a) { if (a === 0) return; g.save(); if (a != null) g.globalAlpha *= a; g.shadowColor = 'rgba(3,6,24,.85)'; g.shadowBlur = 7 * st.q; U.rich(g, s, x, y, col, sz, al || 'center', w || 600); g.restore(); }
    function large(s, sz, w) { var t = 0; s.replace(/([_^])(\{[^}]*\}|[A-Za-z0-9])|([^_^]+)/g, function (m, a, b, c) { g.font = (w || 600) + ' ' + (a ? sz * .68 : sz) + 'px Outfit, sans-serif'; t += g.measureText(a ? b.replace(/[{}]/g, '') : c).width; return ''; }); return t; }
    function etiq(s, x, y, col, a, sz) {
      if (a === 0) return; sz = sz || 16; g.save(); if (a != null) { g.globalAlpha *= a; y += 6 * (1 - a); } var L = large(s, sz, 600), h = sz + 12;
      g.beginPath(); g.roundRect(x - L / 2 - 11, y - h / 2, L + 22, h, h / 2); g.fillStyle = 'rgba(9,14,44,.78)'; g.shadowColor = 'rgba(3,6,24,.45)'; g.shadowBlur = 10 * st.q; g.fill(); g.shadowBlur = 0; g.strokeStyle = col; g.globalAlpha *= .55; g.lineWidth = 1.2; g.stroke(); g.globalAlpha /= .55;
      U.rich(g, s, x, y + sz * .35, col, sz, 'center', 600); g.restore();
    }
    /** étiquette reliée à un point du dessin */
    function legende(s, x, y, px, py, col, a) { if (!a) return; g.save(); g.globalAlpha *= a; g.lineCap = 'round'; [['rgba(9,14,44,.75)', 3.8], [col, 1.6]].forEach(function (q) { g.strokeStyle = q[0]; g.lineWidth = q[1]; g.beginPath(); g.moveTo(x, y); g.lineTo(px, py); g.stroke(); }); disque(px, py, 5, 'rgba(9,14,44,.9)'); disque(px, py, 3.2, '#fff'); g.restore(); etiq(s, x, y, col, a); }
    function pointe(x, y, b, t) { g.beginPath(); g.moveTo(x, y); g.lineTo(x - t * Math.cos(b - .46), y - t * Math.sin(b - .46)); g.quadraticCurveTo(x - t * .62 * Math.cos(b), y - t * .62 * Math.sin(b), x - t * Math.cos(b + .46), y - t * Math.sin(b + .46)); g.closePath(); g.fill(); }
    /** flèche simple ou double : le trait s'arrête à l'intérieur des pointes */
    function fleche(x0, y0, x1, y1, c, w, a, dbl) {
      if (a === 0) return; g.save(); g.globalAlpha *= a == null ? 1 : a; var b = Math.atan2(y1 - y0, x1 - x0), t = 7 + 2.6 * w, r = t * .7; g.strokeStyle = g.fillStyle = c; g.lineWidth = w; g.lineCap = 'butt';
      g.beginPath(); g.moveTo(x0 + (dbl ? r * Math.cos(b) : 0), y0 + (dbl ? r * Math.sin(b) : 0)); g.lineTo(x1 - r * Math.cos(b), y1 - r * Math.sin(b)); g.stroke(); pointe(x1, y1, b, t); if (dbl) pointe(x0, y0, b + Math.PI, t); g.restore();
    }
    function panneau(x, y, w, h, c, a) { g.save(); g.globalAlpha *= a; g.beginPath(); g.roundRect(x, y, w, h, 18); g.fillStyle = 'rgba(9,14,44,.93)'; g.shadowColor = 'rgba(3,6,24,.5)'; g.shadowBlur = 18 * st.q; g.fill(); g.shadowBlur = 0; g.strokeStyle = c; g.globalAlpha *= .7; g.lineWidth = 1.5; g.stroke(); g.restore(); }

    /* lumière */
    var SX = 92, SY = 86; // place du Soleil, commune à toutes les scènes
    function ciel(c) { g.fillStyle = lg(0, 0, 0, 350, c); g.fillRect(0, 0, W, YB); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rd(SX, SY, 520, [[0, 'rgba(255,226,150,.85)'], [.16, 'rgba(255,208,120,.42)'], [.45, 'rgba(255,190,110,.14)'], [1, 'rgba(255,180,100,0)']]); g.fillRect(0, 0, W, YB); g.restore(); }
    var JOUR = [[0, '#1b5fae'], [.45, '#4b9fdc'], [.8, '#a6d8f2'], [1, '#e3f4fb']];
    /** faisceau : lumière diffuse du Soleil vers une zone de demi-largeur l autour de (x,y) */
    function faisceau(x, y, l, a) { if (a <= 0) return; var b = Math.atan2(y - SY, x - SX), c = -Math.sin(b), s = Math.cos(b); g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha *= a * .3; [1, .84, .68, .52, .36].forEach(function (m) { poly([[SX + 34 * m * c, SY + 34 * m * s], [x + l * m * c, y + l * m * s], [x - l * m * c, y - l * m * s], [SX - 34 * m * c, SY - 34 * m * s]], lg(SX, SY, x, y, [[0, 'rgba(255,214,110,.55)'], [1, 'rgba(255,224,130,.03)']])); }); g.restore(); }
    /** grain de lumière : petit train d'onde qui s'estompe vers l'arrière */
    function photon(x0, y0, x1, y1, u, a) {
      a *= sm(0, .1, u) * (1 - sm(.92, 1, u)); if (a <= 0) return; var b = Math.atan2(y1 - y0, x1 - x0), d = Math.hypot(x1 - x0, y1 - y0), L = 46, i, N = 36;
      g.save(); g.globalAlpha *= a; g.translate(x0, y0); g.rotate(b); g.translate(u * (d - L), 0); g.strokeStyle = lg(0, 0, L, 0, [[0, 'rgba(255,214,110,0)'], [.45, 'rgba(255,222,120,.9)'], [1, '#fff3c4']]); g.lineWidth = 2.5; g.lineCap = g.lineJoin = 'round'; g.shadowColor = 'rgba(255,170,40,.9)'; g.shadowBlur = 7 * st.q; g.beginPath();
      for (i = 0; i <= N; i++) { var k = i / N, m = 4.4 * Math.sin(k * TAU * 3) * Math.sin(k * Math.PI); i ? g.lineTo(k * L, m) : g.moveTo(0, 0); } g.stroke(); g.restore();
    }
    /** n rayons bien séparés : départs répartis sur le bord du Soleil, arrivées cible(i), phases décalées */
    function photons(n, cible, s, a, v) { if (a <= 0) return; for (var i = 0; i < n; i++) { var c = cible(i), b = Math.atan2(c[1] - SY, c[0] - SX) + (n > 1 ? (i / (n - 1) - .5) * 1.1 : 0); [0, .5].forEach(function (k) { photon(SX + 44 * Math.cos(b), SY + 44 * Math.sin(b), c[0], c[1], fr(s * (v || .3) + i * .618 + k), a); }); } }

    /* nuages : volumes ombrés, base plate */
    function nuage(x, y, k, a, gris) {
      if (a <= 0 || k <= 0) return; function f(c1, c2, c3) { return function () {
        g.save(); g.beginPath(); g.roundRect(6, -20, 208, 118, 26); g.clip(); [[110, 50, 40], [70, 62, 33], [152, 62, 34], [38, 80, 24], [184, 80, 25], [92, 80, 32], [132, 82, 32], [64, 86, 26], [160, 88, 26], [110, 90, 30]].forEach(function (b) { g.fillStyle = rd(b[0], b[1], b[2], [[0, c1], [.55, c1], [1, c2]], b[0] - b[2] * .35, b[1] - b[2] * .4); g.beginPath(); g.arc(b[0], b[1], b[2], 0, TAU); g.fill(); });
        g.globalCompositeOperation = 'source-atop'; g.fillStyle = lg(0, 30, 0, 98, [[0, 'rgba(0,0,0,0)'], [.45, 'rgba(0,0,0,0)'], [1, c3]]); g.fillRect(0, 0, 220, 110); g.restore(); }; }
      var A = image('nuageB', 220, 110, f('#ffffff', '#eef4fc', 'rgba(120,150,195,.6)'), 1.2), B = image('nuageG', 220, 110, f('#b6c0d2', '#a1adc3', 'rgba(44,56,90,.8)'), 1.2), w = 200 * k, h = 100 * k;
      g.save(); g.globalAlpha *= a; g.drawImage(A, x - w / 2, y - h * .62, w, h); if (gris) { g.globalAlpha *= gris; g.drawImage(B, x - w / 2, y - h * .62, w, h); } g.restore();
    }
    function mol(type, x, y, a, k) {
      if (a <= 0) return; var im = image('m' + type, 44, 28, function () {
        g.translate(22, 14); ({ CO2: [[-11, 0, 7.4, [255, 92, 84]], [11, 0, 7.4, [255, 92, 84]], [0, 0, 8.2, [72, 80, 98]]], O2: [[-6.4, 0, 8, [255, 92, 84]], [6.4, 0, 8, [255, 92, 84]]] })[type].forEach(function (q) { g.fillStyle = rd(q[0], q[1], q[2], [[0, mixc(q[3], [255, 255, 255], .75)], [.35, mixc(q[3], [255, 255, 255], .12)], [1, mixc(q[3], [20, 0, 30], .45)]], q[0] - q[2] * .35, q[1] - q[2] * .4); g.beginPath(); g.arc(q[0], q[1], q[2], 0, TAU); g.fill(); }); }, 1.5);
      g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(.5 * Math.sin(x * .025 + y * .04)); k = k || 1; g.drawImage(im, -22 * k, -14 * k, 44 * k, 28 * k); g.restore();
    }

    /* terrain en coupe : terre texturée, bande d'herbe et brins */
    function coupe(f, x0, x1, herbe) {
      var x, i, r = rnd(41); g.save(); g.beginPath(); g.moveTo(x0, YB); for (x = x0; x <= x1 + 4; x += 4) g.lineTo(x, f(x)); g.lineTo(x1 + 4, YB); g.closePath(); g.clip();
      g.fillStyle = lg(0, 320, 0, YB, [[0, '#86592f'], [.35, '#5f3d22'], [1, '#2b190e']]); g.fillRect(x0, 0, x1 - x0, YB);
      for (i = 0; i < 4; i++) { g.strokeStyle = 'rgba(20,10,4,.16)'; g.lineWidth = 5; g.beginPath(); for (x = x0; x <= x1; x += 10) g.lineTo(x, f(x) + 30 + i * 21 + 4 * bruit(x / 60 + i * 9)); g.stroke(); }
      for (i = 0; i < (x1 - x0) / 5; i++) { x = x0 + r() * (x1 - x0); var y = f(x) + 16 + r() * 88, t = 1 + r() * 3.4; g.fillStyle = r() > .5 ? 'rgba(214,176,130,.30)' : 'rgba(24,12,6,.34)'; g.beginPath(); g.ellipse(x, y, t * 1.4, t, r() * 3, 0, TAU); g.fill(); }
      if (herbe) { g.beginPath(); for (x = x0; x <= x1; x += 4) g.lineTo(x, f(x) - 1); for (x = x1; x >= x0; x -= 4) g.lineTo(x, f(x) + 9 + 2.5 * bruit(x / 7)); g.fillStyle = lg(0, 318, 0, 346, [[0, '#79cf52'], [1, '#2f7f35']]); g.fill(); } g.restore();
      if (herbe) for (i = 0; i < (x1 - x0) / 3.2; i++) { x = x0 + r() * (x1 - x0); var h = 3 + r() * 6; g.strokeStyle = r() > .5 ? '#8fdc62' : '#4ea544'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(x, f(x) + 1); g.quadraticCurveTo(x + 1, f(x) - h * .6, x + (r() - .4) * 5, f(x) - h); g.stroke(); }
    }
    function colline(f, c1, c2, y0) { g.beginPath(); g.moveTo(0, YB); for (var x = 0; x <= W; x += 5) g.lineTo(x, f(x)); g.lineTo(W, YB); g.closePath(); g.fillStyle = lg(0, y0, 0, y0 + 110, [[0, c1], [1, c2]]); g.fill(); }
    function buisson(x, y, k, c) { c = c || [[31, 98, 52], [112, 190, 92]]; [[-7, -4, 7], [7, -4, 7], [0, -9, 9], [0, -3, 8]].forEach(function (b) { g.fillStyle = rd(x + b[0] * k, y + b[1] * k, b[2] * k, [[0, mixc(c[0], c[1], .9)], [1, mixc(c[0], c[1], .1)]], x + (b[0] - 3) * k, y + (b[1] - 3.5) * k); g.beginPath(); g.arc(x + b[0] * k, y + b[1] * k, b[2] * k, 0, TAU); g.fill(); }); }
    function sapin(x, y, h) { g.fillStyle = '#4a3322'; g.fillRect(x - h * .035, y - h * .14, h * .07, h * .16); for (var k = 0; k < 3; k++) { var b = y - h * (.1 + .27 * k), w = h * (.27 - .062 * k), s = b - h * .4; poly([[x, s], [x - w, b], [x, b + h * .03]], '#3f8f55'); poly([[x, s], [x + w, b], [x, b + h * .03]], '#1d5a3b'); } }
    function maison(x, y, k, lum) { g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = lg(-11, 0, 11, 0, [[0, '#fff3dc'], [1, '#d9c6a4']]); g.fillRect(-11, -18, 22, 18); poly([[-14, -17], [0, -30], [14, -17]], lg(-14, 0, 14, 0, [[0, '#d9694b'], [1, '#9c3f30']])); g.fillStyle = '#7b4a30'; g.fillRect(3, -10, 5, 10); g.fillStyle = lum > 0 ? mixc([70, 84, 120], [255, 226, 122], lum) : '#465478'; if (lum > .3) { g.shadowColor = '#ffd24a'; g.shadowBlur = 14 * st.q * lum; } g.fillRect(-8, -13, 7, 6); g.restore(); }
    /** mer : surface animée, reflets ; niveau y0, de x0 à x1 */
    function mer(x0, x1, y0, s, v) { var x, i; g.save(); g.beginPath(); g.moveTo(x0, YB); for (x = x0; x <= x1; x += 5) g.lineTo(x, y0 + 1.5 * (v || 1) * Math.sin(x / 19 + s * 1.9) + .8 * Math.sin(x / 8 - s * 1.3)); g.lineTo(x1, y0); g.lineTo(x1, YB); g.closePath(); g.fillStyle = lg(0, y0 - 2, 0, YB, [[0, '#7fd6f2'], [.06, '#3fb0e2'], [.4, '#1b74b8'], [1, '#0a346c']]); g.fill(); g.clip(); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1.4; g.lineCap = 'round'; for (i = 0; i < (x1 - x0) / 16; i++) { var px = x0 + fr(i * .618 + s * .006 * (1 + i % 3)) * (x1 - x0), py = y0 + 9 + (i * 23) % 52, l = 7 + (i * 7) % 14; g.globalAlpha = .9 * Math.pow(Math.sin(s * .9 + i * 1.7), 2); g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + l / 2, py - 2, px + l, py); g.stroke(); } g.restore(); }

    /* ------------------------------------------------------------ introduction */
    var ETO = (function () { var r = rnd(5), a = []; for (var i = 0; i < 150; i++) a.push([r() * W, r() * YB, .4 + r() * 1.3, r() * 6]); return a; })();
    function espace(s) { decor('espace', function () { g.fillStyle = lg(0, 0, W, YB, [[0, '#0a0e30'], [1, '#03040f']]); g.fillRect(0, 0, W, YB); [[650, 90, 300, 'rgba(90,70,200,.20)'], [820, 360, 280, 'rgba(20,150,170,.15)'], [200, 400, 260, 'rgba(210,80,110,.10)']].forEach(function (n) { g.fillStyle = rd(n[0], n[1], n[2], [[0, n[3]], [1, 'rgba(0,0,0,0)']]); g.fillRect(0, 0, W, YB); }); }); ETO.forEach(function (e) { disque(e[0], e[1], e[2], 'rgba(255,255,255,' + (.4 + .35 * Math.sin(s * 1.5 + e[3])) + ')'); }); }
    function intro(s) { espace(s); var a = sm(.5, 1.4, s) * (1 - sm(3.6, 4.2, s)); txt('Bois, charbon, pétrole, eau, vent…', 612, 196, INK, 25, 'center', 500, a); txt('un même point de départ ?', 612, 240, OR, 31, 'center', 800, a * sm(1.3, 2.1, s)); }

    /* ------------------------------------------------------------ 1. biomasse */
    /** arbre adulte dessiné une fois (pied en 210, 330), puis mis à l'échelle pour le faire grandir */
    function imArbre() {
      return image('arbre', 420, 340, function () {
        var r = rnd(11), br = [], fe = [], D = 8; g.translate(210, 330);
        (function pousse(x, y, a, l, d) { var x1 = x + l * Math.cos(a), y1 = y + l * Math.sin(a); br.push([x, y, x1, y1, 17 * Math.pow(.66, d), 17 * Math.pow(.66, d + 1)]); if (d >= 3) for (var i = 0; i < (d > 4 ? 4 : 7); i++) fe.push([x1 + (r() - .5) * (d > 4 ? 32 : 58), y1 + (r() - .5) * (d > 4 ? 28 : 48), 4.5 + r() * 4.5, r() * TAU, r()]); if (d >= D - 1) return; var n = d < 2 ? 3 : 2; for (var j = 0; j < n; j++) { var q = n === 3 ? (j - 1) * .56 : (j ? .36 : -.36); pousse(x1, y1, a + q + (r() - .5) * .28 - .16 * Math.cos(a), l * (.75 + r() * .09), d + 1); } })(0, 0, -Math.PI / 2, 62, 0);
        // pied évasé, tronc et branches éclairés par la gauche
        poly([[-19, 2], [-8, -12], [-7, -30], [7, -30], [8, -12], [20, 2]], lg(-10, 0, 10, 0, [[0, '#9a6a40'], [1, '#4a2c18']]));
        fe.forEach(function (f, i) { if (i % 4 === 0) disque(f[0] * .93 + 2, f[1] + 1, 8, 'rgba(24,82,44,.9)'); });
        br.forEach(function (b) { var a = Math.atan2(b[3] - b[1], b[2] - b[0]), c = -Math.sin(a) / 2, s = Math.cos(a) / 2; poly([[b[0] + b[4] * c, b[1] + b[4] * s], [b[2] + b[5] * c, b[3] + b[5] * s], [b[2] - b[5] * c, b[3] - b[5] * s], [b[0] - b[4] * c, b[1] - b[4] * s]], lg(b[0] - b[4] / 2, 0, b[0] + b[4] / 2 + .1, 0, [[0, '#94663d'], [1, '#54331d']])); disque(b[2], b[3], b[5] / 2, '#6f4a2b'); });
        fe.sort(function (a, b) { return (a[4] - b[4]); }).forEach(function (f) { var l = .30 - f[0] / 290 - (f[1] + 160) / 190 + (f[4] - .5) * .5; g.save(); g.translate(f[0], f[1]); g.rotate(f[3]); g.fillStyle = l < .5 ? mixc([26, 92, 48], [76, 170, 70], l * 2) : mixc([76, 170, 70], [172, 226, 104], l * 2 - 1); g.beginPath(); g.moveTo(-f[2], 0); g.quadraticCurveTo(0, -f[2] * .75, f[2], 0); g.quadraticCurveTo(0, f[2] * .75, -f[2], 0); g.fill(); g.restore(); });
      }, 1.15);
    }
    var pre = function (x) { return 326 - 7 * Math.sin(x / 150 + .6) - 2.5 * Math.sin(x / 47); };
    function biomasse(s) {
      decor('bio', function () {
        ciel(JOUR); colline(function (x) { return 262 - 26 * Math.sin(x / 130 + 2.2) - 5 * bruit(x / 40); }, '#8fc3c4', '#6fae9d', 230);
        colline(function (x) { return 292 - 24 * Math.sin(x / 118 + .6) - 3 * bruit(x / 22); }, '#6cb97a', '#3f9157', 262);
        [[40, 272, .8], [64, 270, 1], [84, 273, .7], [232, 303, .9], [252, 306, .7], [556, 306, .8], [575, 303, 1.05], [596, 300, .8], [858, 274, .9], [880, 275, 1.1]].forEach(function (b) { buisson(b[0], b[1] + 4, b[2], [[44, 112, 74], [118, 190, 122]]); });
        colline(function (x) { return pre(x) - 13 - 4 * Math.sin(x / 90); }, '#8ed65f', '#4ea24a', 300); coupe(pre, 0, W, true);
      });
      nuage(500 + 5 * s, 70, .58, .95); nuage(812 + 3 * s, 46, .42, .85);
      var X = 395, Y = pre(X) + 3, p = .3 + .7 * sm(.6, 7.6, s), i, u, k = .78 * p;
      faisceau(X - 20, Y - 165 * p, 95 * p, sm(.6, 1.6, s));
      // racines
      g.save(); g.lineCap = 'round'; for (i = 0; i < 7; i++) { var b = (i - 3) * .46 + Math.PI / 2, l = (38 + 20 * ((i * 7) % 3)) * p; for (var z = 0; z < 2; z++) { g.strokeStyle = z ? '#a87a4e' : '#5b3a20'; g.lineWidth = (z ? 2 : 4.4) * (1 - Math.abs(i - 3) * .12) * (.5 + .5 * p); g.beginPath(); g.moveTo(X + (i - 3) * 2.4, Y + 2); g.bezierCurveTo(X + l * .7 * Math.cos(b), Y + l * .22, X + l * 1.1 * Math.cos(b), Y + l * .5, X + l * 1.75 * Math.cos(b), Y + l * Math.sin(b) + 6); g.stroke(); } } g.restore();
      // blé mûr
      for (i = 0; i < 62; i++) { var bx = 664 + ((i * 37) % 62) * 3.7, rg = i % 3, by = pre(bx) - 7 + rg * 4.5, h = (37 + (i * 13) % 11) * sm(1 + (i % 7) * .2, 8, s), ba = 2.6 * Math.sin(s * 1.5 + bx * .035) + 2; if (h < 2) continue; g.strokeStyle = ['#b98f35', '#d3a945', '#e9c65c'][rg]; g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx, by - h * .6, bx + ba, by - h); g.stroke(); if (h > 20) { var ep = Math.min(1, (h - 20) / 18); g.fillStyle = ['#c99c3c', '#e6bd55', '#ffdf85'][rg]; for (var e = 0; e < 4; e++) { var ex = bx + ba * (1 + e * .13), ey = by - h - e * 3.3 * ep; g.beginPath(); g.ellipse(ex - 1.7, ey, 1.5 * ep, 2.7 * ep, -.5, 0, TAU); g.ellipse(ex + 1.7, ey, 1.5 * ep, 2.7 * ep, .5, 0, TAU); g.fill(); } } }
      // eau puisée par les racines, qui monte dans le tronc
      var ae = sm(3.6, 4.6, s), ac = ae, ao = sm(5, 6, s);
      g.save(); g.translate(X, Y); g.transform(1, 0, .012 * Math.sin(s * 1.1), 1, 0, 0); g.drawImage(imArbre(), -210 * k, -330 * k, 420 * k, 340 * k); g.restore();
      if (ae > 0) for (i = 0; i < 10; i++) { u = fr(s * .2 + i / 10); var q = ((i * 5) % 7 - 3) / 3, xx, yy; if (u < .5) { xx = X + q * 76 * (1 - u / .5); yy = Y + 50 * Math.pow(1 - u / .5, .8) + 4; } else { xx = X; yy = Y - (u - .5) / .5 * 96; } var go = ae * sm(0, .1, u) * (1 - sm(.85, 1, u)); g.save(); g.globalAlpha = go; g.fillStyle = rd(xx, yy, 4.6, [[0, '#f2fcff'], [.4, '#8fe0ff'], [1, '#2a9be0']], xx - 1.4, yy - 1); g.beginPath(); g.moveTo(xx, yy - 7); g.bezierCurveTo(xx + 5, yy - 1, xx + 4.4, yy + 4.4, xx, yy + 4.4); g.bezierCurveTo(xx - 4.4, yy + 4.4, xx - 5, yy - 1, xx, yy - 7); g.fill(); g.restore(); }
      photons(6, function (i) { return [X + (-96 + i * 29) * p, Y - (150 + 62 * Math.sin((i + .6) / 5.6 * Math.PI)) * p]; }, s, sm(.8, 1.8, s));
      // gaz échangés
      for (i = 0; i < 6; i++) { u = fr(s * .15 + i / 6); var n = i % 3; mol('CO2', lp(655 - n * 22, X + 62 - n * 16, sm(0, 1, u)), lp([146, 196, 244][n], Y - 176 + n * 34, sm(0, 1, u)) + 5 * Math.sin(s * 1.6 + i * 2), ac * sm(0, .12, u) * (1 - sm(.8, 1, u))); }
      for (i = 0; i < 5; i++) { u = fr(s * .13 + i / 5); n = i % 3; mol('O2', X - 92 - u * (92 + 16 * n), Y - 74 - 27 * n - u * 20 + 4 * Math.sin(s * 1.8 + i * 2), ao * sm(0, .18, u) * (1 - sm(.75, 1, u))); }
      etiq('lumière', 152, 196, OR, sm(1.4, 2.2, s)); etiq('CO_2 de l’air', 668, 172, INK, ac * (1 - sm(8.3, 8.9, s))); etiq('eau du sol', X + 132, Y + 50, '#9fe3ff', ae); etiq('dioxygène O_2', 128, 292, '#ffc2bc', ao);
      var a = sm(8.8, 9.8, s);
      if (a > 0) { panneau(536, 30, 348, 126, '#8be36b', a); g.save(); g.globalAlpha *= a; U.rich(g, 'Photosynthèse', 710, 58, '#b4f296', 19, 'center', 700); U.rich(g, '6 CO_2 + 6 H_2O', 612, 100, INK, 18, 'center', 600); U.rich(g, 'C_6H_{12}O_6 + 6 O_2', 798, 100, INK, 18, 'center', 600); fleche(681, 94, 727, 94, OR, 2.6); U.rich(g, 'lumière', 703, 84, OR, 13, 'center', 600); g.globalAlpha *= sm(10, 10.8, s); U.rich(g, 'sucre : énergie chimique stockée', 710, 138, OR, 15, 'center', 600); g.restore(); }
      a = sm(12, 13, s); etiq('bois', X - 56, Y - 44, '#c9f7ae', a, 18); etiq('cultures, biocarburants', 776, 240, '#c9f7ae', a, 18);
    }

    /* ------------------------------------------------------------ 2. énergies fossiles */
    var NM = 216; // niveau de la mer
    function fond(x) { return 200 + 76 * sm(392, 524, x) + 2.4 * Math.sin(x / 40) + 1.2 * bruit(x / 12); } // sol, puis fond marin
    var STR = [[176, 143, 96], [140, 106, 70], [196, 168, 118], [122, 102, 80], [166, 133, 92], [208, 182, 130], [146, 116, 78]];
    /** fougère arborescente (pied en 90, 176), version vivante ou desséchée */
    function imFougere(sec) {
      return image(sec ? 'fougS' : 'fougV', 180, 186, function () {
        var t, i, j; g.translate(90, 176); for (i = 0; i < 16; i++) { t = i / 16; g.fillStyle = lg(-7, 0, 7, 0, [[0, sec ? '#7d6142' : '#8a6a46'], [1, '#3b2918']]); g.beginPath(); g.ellipse(2 * Math.sin(t * 2), -t * 104, 6.6 - 2.4 * t, 5, 0, 0, TAU); g.fill(); }
        for (j = 0; j < 2; j++) for (i = 0; i < 11; i++) {
          var a = -Math.PI + (i + .5 * j) / 10.5 * Math.PI, L = 72 + 9 * ((i * 5) % 3) - 8 * j, x3 = 2 + L * Math.cos(a), y3 = -108 + L * .62 * Math.sin(a) + 34 * Math.abs(Math.cos(a)), xc = 2 + L * .5 * Math.cos(a), yc = -112 + L * 1.02 * Math.sin(a) - 12, c1 = sec ? [88, 66, 36] : [24, 92, 52], c2 = sec ? [158, 124, 70] : [124, 200, 88], ec = .25 + .5 * j - .28 * Math.cos(a);
          g.strokeStyle = mixc(c1, c2, ec); g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(2, -108); g.quadraticCurveTo(xc, yc, x3, y3); g.stroke();
          for (var n = 2; n < 17; n++) { t = n / 17; var v = 1 - t, px = v * v * 2 + 2 * v * t * xc + t * t * x3, py = v * v * -108 + 2 * v * t * yc + t * t * y3, tg = Math.atan2(2 * v * (yc + 108) + 2 * t * (y3 - yc), 2 * v * (xc - 2) + 2 * t * (x3 - xc)), l = 12 * Math.sin(Math.PI * (.12 + .86 * t)); [-1, 1].forEach(function (c) { var b = tg + c * 1.05; g.strokeStyle = mixc(c1, c2, ec + .14 * c); g.lineWidth = 2.1; g.beginPath(); g.moveTo(px, py); g.lineTo(px + l * Math.cos(b), py + l * Math.sin(b)); g.stroke(); }); }
        }
      });
    }
    function fougere(x, y, h, chute, s, k) { // chute de 0 à 1 : l'arbre bascule, brunit et s'aplatit
      var e = h / 150; g.save(); g.translate(x, y); g.scale(e, e * (1 - .74 * sm(.55, 1, chute))); g.rotate(1.5 * chute + .018 * Math.sin(s * 1.2 + k) * (1 - chute)); var a = g.globalAlpha, br = sm(.15, .8, chute); g.drawImage(imFougere(0), -90, -176, 180, 186); if (br > 0) { g.globalAlpha = a * br; g.drawImage(imFougere(1), -90, -176, 180, 186); } g.restore();
    }
    function ammonite(x, y, r) { g.save(); g.translate(x, y); g.strokeStyle = 'rgba(255,240,208,.75)'; g.lineWidth = 1.6; g.beginPath(); for (var i = 0; i <= 60; i++) { var t = i / 60 * TAU * 2.4, q = r * Math.exp(-.2 * (TAU * 2.4 - t) / 1.6); g.lineTo(q * Math.cos(t), q * Math.sin(t)); } g.stroke(); g.restore(); }
    function fossiles(s) {
      var enf = sm(6.4, 13.6, s), D = 122 * enf, MA = 300 * (1 - sm(6.2, 14.2, s)), moderne = sm(14, 15, s), pli = 36 * sm(10, 13.6, s), i, x, N = 7;
      decor('fosC', function () { ciel([[0, '#3a5490'], [.4, '#8f9cc6'], [.62, '#f0cfa8'], [1, '#ffe2b4']]); g.globalAlpha = .5; colline(function (x) { return 176 - 20 * Math.sin(x / 90 + .5) - 8 * bruit(x / 34) + 60 * sm(330, 560, x); }, '#8f93b8', '#c9b2a8', 150); });
      var fw = 1 - sm(5, 7, s); if (fw > 0) { g.save(); g.globalAlpha *= .26 * fw; for (i = 0; i < 9; i++) fougere(4 + i * 46, 192, (62 + (i * 29) % 26) * (i < 4 ? .7 : 1), 0, s, i + 40); g.restore(); }
      var ex = function (x) { return Math.exp(-Math.pow((x - 690) / 76, 2)); }, F = function (x, d) { return fond(x) + d * lp(1, .86, sm(390, 540, x)) - pli * ex(x) * Math.min(1, d / 50); };
      mer(396, W, NM, s); // la partie gauche est cachée par le rivage
      // socle
      g.save(); g.beginPath(); g.moveTo(0, YB); for (x = 0; x <= W; x += 5) g.lineTo(x, fond(x)); g.lineTo(W, YB); g.closePath(); g.clip(); g.fillStyle = lg(0, 200, 0, YB, [[0, '#75604e'], [1, '#30251d']]); g.fillRect(0, 190, W, YB);
      for (i = 0; i < 4; i++) { g.beginPath(); for (x = 0; x <= W; x += 10) g.lineTo(x, F(x, D) + 34 + i * 44 + 7 * bruit(x / 90 + i * 5)); for (x = W; x >= 0; x -= 10) g.lineTo(x, F(x, D) + 52 + i * 44 + 8 * bruit(x / 80 + i * 7)); g.closePath(); g.fillStyle = i % 2 ? 'rgba(20,12,8,.16)' : 'rgba(255,226,190,.07)'; g.fill(); }
      g.strokeStyle = 'rgba(20,12,8,.20)'; g.lineWidth = 2; for (i = 0; i < 26; i++) { x = (i * 91) % W; var yy = F(x, D) + 16 + (i * 37) % 150; g.beginPath(); g.moveTo(x - 22, yy); g.lineTo(x, yy + 5 * bruit(i)); g.lineTo(x + 26, yy - 2); g.stroke(); }
      // couches déposées : la couche j se dépose quand l'enfouissement dépasse j/N
      var prof = function (j) { return D - 122 * j / N; };
      for (var j = 0; j < N; j++) { if (prof(j) <= 0) break; var d0 = prof(j), d1 = Math.max(0, prof(j + 1)), c = STR[j]; g.beginPath(); for (x = 0; x <= W; x += 5) g.lineTo(x, F(x, d1)); for (x = W; x >= 0; x -= 5) g.lineTo(x, F(x, d0) + 1); g.closePath(); g.fillStyle = lg(0, 0, W, 0, [[0, mixc(c, [255, 236, 200], .16)], [.55, mixc(c, [40, 30, 30], .08)], [1, mixc(c, [255, 236, 200], .05)]]); g.fill();
        g.lineWidth = 1.2; g.strokeStyle = 'rgba(255,244,214,.28)'; g.beginPath(); for (x = 0; x <= W; x += 5) g.lineTo(x, F(x, d1) + 1.2); g.stroke(); g.strokeStyle = 'rgba(44,26,12,.35)'; g.beginPath(); for (x = 0; x <= W; x += 5) g.lineTo(x, F(x, d0)); g.stroke();
        for (i = 0; i < 44; i++) { x = (i * 20.7 + j * 9) % W; var dd = d1 + (d0 - d1) * (.2 + .6 * fr(i * .618 + j * .3)); if (d0 - d1 > 6) { g.fillStyle = i % 2 ? 'rgba(60,38,18,.28)' : 'rgba(255,244,214,.26)'; g.beginPath(); g.ellipse(x, F(x, dd), 2.2, 1, 0, 0, TAU); g.fill(); } } }
      [[470, 3, 6], [860, 2, 7], [130, 4, 6], [330, 2, 5]].forEach(function (f) { var d = (prof(f[1]) + prof(f[1] + 1)) / 2; if (prof(f[1] + 1) > 0) ammonite(f[0], F(f[0], d), f[2]); });
      // couche riche en matière organique, qui se transforme
      var org = sm(5.4, 7, s), cuit = sm(9.4, 13.4, s);
      function bande(x0, x1, e, a, b) { var h = function (x) { return e * org * Math.pow(Math.sin(Math.PI * cl((x - x0) / (x1 - x0), 0, 1)), .3) + .8 * bruit(x / 6); }; g.beginPath(); for (x = x0; x <= x1; x += 4) g.lineTo(x, F(x, D) - h(x)); for (x = x1; x >= x0; x -= 4) g.lineTo(x, F(x, D) + 2); g.closePath(); g.fillStyle = mixc(a, b, cuit); g.fill(); g.strokeStyle = 'rgba(255,255,255,' + .22 * cuit + ')'; g.lineWidth = 1.2; g.beginPath(); for (x = x0 + 8; x <= x1 - 8; x += 4) g.lineTo(x, F(x, D) - h(x) + 1); g.stroke(); }
      if (org > 0) { bande(-60, 408, 18, [88, 112, 50], [20, 20, 27]); bande(504, 960, 12, [84, 128, 96], [48, 32, 24]); }
      if (cuit > .3) { var r = rnd(3); for (i = 0; i < 40; i++) { var gx = 6 + r() * 380, gy = F(gx, D) - 3 - r() * 10, t = 1.4 + r() * 2.2, ca = cuit * (.2 + .5 * r()); poly([[gx - t, gy], [gx, gy - t], [gx + t, gy - t * .2]], 'rgba(170,186,224,' + ca + ')'); } }
      // pétrole et gaz : ils remontent et s'accumulent sous le pli
      if (cuit > 0) {
        var toit = function (x) { return F(x, prof(2)) + 2; }, rem = sm(11, 13.8, s), base = F(690, prof(2)) + 2;
        g.save(); g.beginPath(); for (x = 590; x <= 790; x += 4) g.lineTo(x, toit(x)); g.lineTo(790, YB); g.lineTo(590, YB); g.closePath(); g.clip(); g.globalAlpha *= rem;
        g.fillStyle = lg(0, base + 13, 0, base + 31, [[0, '#3a2416'], [.15, '#140b07'], [1, '#0a0503']]); g.fillRect(590, base + 13, 200, 17 * rem); g.fillStyle = lg(0, base, 0, base + 14, [[0, '#e6f9ff'], [1, '#8fd4f5']]); g.fillRect(590, base - 8, 200, 21.5); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(590, base + 13.4); g.lineTo(790, base + 13.4); g.stroke(); g.restore();
        for (i = 0; i < 24; i++) { var px = 540 + (i * 67) % 310, u = fr(s * .22 + i * .37), y0 = F(px, D) - 8, tx = lp(px, 690 + (px - 690) * .34, u), ty = Math.max(F(tx, prof(1)) - 5, toit(tx) + 8, base + (i % 3 ? 21 : 9)), al = cuit * sm(0, .15, u) * (1 - sm(.75, 1, u)); ty = lp(y0, ty, Math.min(1, u * 2.5)); if (i % 3) { disque(tx, ty, 2.6, 'rgba(22,12,8,' + al + ')'); disque(tx - .8, ty - .9, .8, 'rgba(255,220,180,' + .7 * al + ')'); } else { disque(tx, ty, 2.8, 'rgba(190,236,255,' + .9 * al + ')'); } }
      }
      g.restore();
      // herbe du rivage
      var tapis = function (c1, c2, a) { g.save(); g.globalAlpha *= a; g.fillStyle = lg(0, 196, 0, 210, [[0, c1], [1, c2]]); g.beginPath(); for (x = 0; x <= 412; x += 4) g.lineTo(x, fond(x) - 1.5); for (x = 412; x >= 0; x -= 4) g.lineTo(x, fond(x) + (5 + 2 * bruit(x / 6)) * (1 - sm(380, 412, x))); g.fill(); g.restore(); };
      tapis('#5f9a4c', '#2f5f34', 1 - sm(5.4, 7, s)); if (moderne) tapis('#86cf5c', '#3f8a3f', moderne);
      // forêt et plancton
      var viv = 1 - sm(6.5, 7.6, s);
      if (viv > 0) {
        g.save(); g.globalAlpha *= viv; for (i = 0; i < 8; i++) { x = 14 + i * 49; fougere(x, fond(x) + 1, (74 + (i * 31) % 34) * lp(.66, 1, sm(90, 240, x)), sm(4.7 + (i % 4) * .28, 6.2 + (i % 4) * .28, s), s, i); } g.restore();
        for (i = 0; i < 74; i++) { x = 486 + (i * 97) % 410; yy = lp(NM + 9 + (i * 29) % 42 + 2 * Math.sin(s * 1.5 + i), fond(x) - 3, sm(4.6 + (i % 5) * .2, 6.6, s)); x += 3 * Math.sin(s * .8 + i); var cc = i % 3 ? '158,255,150' : '255,236,160'; if (i % 4 === 0) { g.strokeStyle = 'rgba(' + cc + ',' + .9 * viv + ')'; g.lineWidth = 1.3; g.beginPath(); g.arc(x, yy, 3, 0, TAU); g.moveTo(x - 3, yy); g.lineTo(x + 3, yy); g.stroke(); } else disque(x, yy, 1.8, 'rgba(' + cc + ',' + .95 * viv + ')'); }
        photons(6, function (i) { return [[196, 118], [290, 126], [388, 130], [560, NM], [690, NM], [830, NM]][i]; }, s, sm(.5, 1.2, s) * (1 - sm(4.2, 5, s)));
        var av = sm(1, 1.8, s) * (1 - sm(4.4, 5, s)); etiq('forêt marécageuse', 300, 74, '#c9f7ae', av); etiq('plancton marin', 690, 184, '#c9f7ae', av);
      }
      // aujourd'hui : mine et plate-forme
      if (moderne > 0) {
        var hg = F(690, prof(2)) + 8; g.save(); g.globalAlpha *= moderne; var my = fond(200);
        g.strokeStyle = '#1a120c'; g.lineWidth = 9; g.beginPath(); g.moveTo(200, my + 2); g.lineTo(200, F(200, D) - 6); g.stroke(); g.strokeStyle = 'rgba(255,214,140,.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(195, my + 4); g.lineTo(195, F(200, D) - 8); g.moveTo(205, my + 4); g.lineTo(205, F(200, D) - 8); g.stroke(); var cage = my + 10 + (F(200, D) - my - 40) * (.5 - .5 * Math.cos(s * 1.1)); g.fillStyle = OR; g.fillRect(196.5, cage, 7, 11); g.strokeStyle = '#ffe9b0'; g.beginPath(); g.moveTo(200, my - 62); g.lineTo(200, cage); g.stroke();
        g.fillStyle = lg(232, 0, 296, 0, [[0, '#d4795a'], [1, '#8e4634']]); g.fillRect(232, my - 30, 62, 31); poly([[228, my - 30], [247, my - 42], [247, my - 30], [266, my - 42], [266, my - 30], [285, my - 42], [285, my - 30], [298, my - 30]], '#5f3a33'); g.fillStyle = '#ffe6a0'; for (i = 0; i < 4; i++) g.fillRect(239 + i * 14, my - 22, 7, 8);
        g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#39456b'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(182, my); g.lineTo(194, my - 62); g.lineTo(206, my - 62); g.lineTo(218, my); g.moveTo(206, my - 60); g.lineTo(244, my - 30); g.stroke(); g.lineWidth = 1.7; g.beginPath(); for (i = 0; i < 4; i++) { var w0 = 17 - i * 3.1, w1 = 17 - (i + 1) * 3.1, h0 = i * 15.5, h1 = (i + 1) * 15.5; g.moveTo(200 - w0, my - h0); g.lineTo(200 + w1, my - h1); g.moveTo(200 + w0, my - h0); g.lineTo(200 - w1, my - h1); g.moveTo(200 - w1, my - h1); g.lineTo(200 + w1, my - h1); } g.stroke(); g.save(); g.translate(200, my - 68); g.rotate(s * 1.6); g.strokeStyle = '#39456b'; g.lineWidth = 2.6; g.beginPath(); g.arc(0, 0, 9, 0, TAU); g.stroke(); g.lineWidth = 1.2; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(-9 * Math.cos(i * 1.05), -9 * Math.sin(i * 1.05)); g.lineTo(9 * Math.cos(i * 1.05), 9 * Math.sin(i * 1.05)); } g.stroke(); g.restore();
        buisson(60, fond(60) + 1, 1.2); buisson(88, fond(88) + 1, .9); buisson(340, fond(340) + 1, 1.1);
        g.strokeStyle = '#5a6789'; g.lineWidth = 4; [662, 718].forEach(function (q) { g.beginPath(); g.moveTo(q, 176); g.lineTo(q, fond(q)); g.stroke(); }); g.lineWidth = 1.5; g.beginPath(); for (i = 0; i < 5; i++) { var q0 = 180 + i * 19; g.moveTo(662, q0); g.lineTo(718, q0 + 19); g.moveTo(718, q0); g.lineTo(662, q0 + 19); } g.stroke(); g.strokeStyle = OR; g.lineWidth = 2.4; g.beginPath(); g.moveTo(690, 176); g.lineTo(690, hg + 14); g.stroke();
        g.fillStyle = lg(0, 166, 0, 180, [[0, '#f0f4ff'], [1, '#8b98bc']]); g.beginPath(); g.roundRect(644, 166, 92, 12, 3); g.fill(); g.fillStyle = '#ff8a5a'; g.fillRect(708, 146, 24, 20); g.fillStyle = '#ffe9b0'; g.fillRect(712, 151, 5, 5); g.fillRect(721, 151, 5, 5); g.fillStyle = '#e8edf9'; g.fillRect(648, 152, 20, 14); g.strokeStyle = '#eef2ff'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(677, 166); g.lineTo(687, 112); g.lineTo(693, 112); g.lineTo(703, 166); g.stroke(); g.lineWidth = 1.2; g.beginPath(); for (i = 0; i < 4; i++) { w0 = 13 - i * 2.5; w1 = 13 - (i + 1) * 2.5; h0 = i * 13.5; h1 = h0 + 13.5; g.moveTo(690 - w0, 166 - h0); g.lineTo(690 + w1, 166 - h1); g.moveTo(690 + w0, 166 - h0); g.lineTo(690 - w1, 166 - h1); } g.stroke(); g.restore();
        etiq('charbon', 90, F(90, D) - 34, INK, moderne, 17); legende('pétrole', 580, 404, 664, hg + 17, '#ffd9a8', moderne); legende('gaz naturel', 822, 404, 706, hg + 1, '#bdeaff', moderne);
      }
      var pc = sm(8.4, 9.4, s) * (1 - sm(13.6, 14.2, s)); if (pc > 0) { [60, 176, 292, 560, 690, 820].forEach(function (q) { fleche(q, F(q, 0) + 10, q, F(q, 0) + 10 + 24 + 34 * enf, '#fff0cf', 3, pc); }); g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha *= pc; g.fillStyle = lg(0, 340, 0, YB, [[0, 'rgba(255,90,20,0)'], [1, 'rgba(255,96,24,.55)']]); g.fillRect(0, 340, W, YB - 340); g.restore(); etiq('pression et chaleur', 450, 398, '#ffd9a8', pc, 18); }
      // horloge géologique
      panneau(598, 20, 282, 62, OR, 1); U.rich(g, MA > 1 ? 'il y a ' + U.fr(Math.round(MA / 5) * 5, 0) + ' millions d’années' : 'aujourd’hui', 739, 46, OR, 18, 'center', 700); var av1 = 1 - MA / 300; g.lineCap = 'round'; g.lineWidth = 4.5; g.strokeStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(620, 64); g.lineTo(858, 64); g.stroke(); g.strokeStyle = OR; g.beginPath(); g.moveTo(620, 64); g.lineTo(620 + 238 * av1, 64); g.stroke(); disque(620 + 238 * av1, 64, 6, '#fff');
    }

    /* ------------------------------------------------------------ 3. hydraulique */
    var TER = [[0, 408], [180, 384], [300, 340], [340, 333], [452, 333], [492, 333], [548, 306], [606, 248], [640, 216], [672, 178], [700, 146], [728, 104], [746, 128], [770, 146], [792, 122], [822, 92], [846, 126], [872, 150], [900, 168]];
    function ter(x) { for (var i = 1; i < TER.length; i++) if (x <= TER[i][0]) { var a = TER[i - 1], b = TER[i]; return lp(a[1], b[1], (x - a[0]) / (b[0] - a[0])) + sm(590, 660, x) * (5 * bruit(x / 8) + 2.4 * bruit(x / 3.1)); } return 168; }
    var ROUTE = (function () { var P = [[731, 140], [722, 166], [734, 188], [706, 204], [694, 224], [664, 232], [650, 250], [618, 258], [606, 266]], o = []; for (var i = 0; i < P.length - 1; i++) for (var k = 0; k < 10; k++) { var t = k / 10, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; o.push([0, 1].map(function (j) { return .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); })); } return o; })();
    function massif(f, x0, x1, base, pics, c, neige) { // montagne : versant éclairé à gauche, ombré à droite, neige au sommet
      var x; g.save(); g.beginPath(); g.moveTo(x0, base); for (x = x0; x <= x1; x += 2) g.lineTo(x, f(x)); g.lineTo(x1, base); g.closePath(); g.clip(); g.fillStyle = lg(0, 90, 0, base, c); g.fillRect(x0, 0, x1 - x0, base);
      var r = rnd(9); g.lineCap = 'round'; for (var i = 0; i < 90; i++) { x = x0 + r() * (x1 - x0); var y = f(x) + 12 + r() * 120, l = 10 + r() * 22; g.strokeStyle = r() > .5 ? 'rgba(255,255,255,.09)' : 'rgba(18,26,56,.12)'; g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l * (r() > .5 ? .55 : -.55), y + l); g.stroke(); }
      if (neige) { g.fillStyle = '#f6faff'; g.beginPath(); g.moveTo(x0, 0); for (x = x0; x <= x1; x += 4) { var sn = 1e3; pics.forEach(function (p) { sn = Math.min(sn, Math.abs(x - p[0]) * .35 - neige); }); g.lineTo(x, 132 - sn * .25 + 11 * bruit(x / 5) + 7 * Math.sin(x / 3.3)); } g.lineTo(x1, 0); g.fill(); }
      pics.forEach(function (p) { var z = [[p[0], f(p[0]) - 4]], k, n = 7; for (k = 1; k <= n; k++) z.push([p[0] + (k % 2 ? 9 : -3) * (1 + k * .25) + k * 3.2, lp(f(p[0]), base, k / n)]); z.push([p[1] + 46, base]); z.push([p[1] + 20, lp(f(p[1]), base, .45)]); for (x = p[1]; x >= p[0]; x -= 4) z.push([x, f(x) - 4]); poly(z, lg(0, 90, 0, 300, [[0, 'rgba(22,34,78,.36)'], [1, 'rgba(22,34,78,.04)']])); }); g.restore();
    }
    function hydraulique(s) {
      var i, u, x, niv = lp(302, 258, sm(6, 11.5, s)), marche = sm(10.6, 11.6, s), rot = Math.max(0, s - 10.6) * 5;
      decor('hydC', function () {
        ciel(JOUR); var f1 = function (x) { return 336 - (96 + 34 * Math.sin(x / 74 + 1) + 20 * bruit(x / 26) + 7 * bruit(x / 8)) * sm(330, 560, x); }; g.globalAlpha = .62; massif(f1, 320, W, 340, [[468, 520], [610, 690]], [[0, '#a9c3e4'], [1, '#cfe3f0']], 0); g.globalAlpha = 1;
        massif(ter, 490, W, 338, [[728, 770], [822, 900]], [[0, '#8d97ae'], [.42, '#7c8a86'], [.62, '#5f9a5c'], [1, '#3f8445']], 1);
        var r = rnd(17), L = []; for (i = 0; i < 130; i++) { x = 622 + r() * 276; var y = Math.max(ter(x) + 34, 236 + r() * 92); var dr = 1e3; ROUTE.forEach(function (p) { dr = Math.min(dr, Math.hypot(p[0] - x, p[1] - y + 6)); }); if (y > 330 || dr < 15 || (x < 690 && y < 250) || x < 634) continue; L.push([x, y, 15 + (y - 220) * .1 + r() * 5]); } L.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (t) { sapin(t[0], t[1], t[2]); });
      });
      mer(0, 352, 338, s);
      // lac de retenue
      g.save(); g.beginPath(); g.moveTo(476, 338); for (x = 476; x <= 620; x += 3) { var ns = niv + .9 * Math.sin(x / 9 + s * 1.8); if (ter(x) < ns && x > 492) break; g.lineTo(x, ns); } for (; x >= 490; x -= 3) g.lineTo(x, Math.min(336, ter(x) + 1)); g.lineTo(488, 338); g.closePath(); g.fillStyle = lg(0, niv, 0, 336, [[0, '#8be0fa'], [.08, '#46b6e8'], [1, '#14589c']]); g.fill(); g.restore();
      decor('hydS', function () { coupe(function (x) { return x < 492 ? ter(x) : 334 + 2 * Math.sin(x / 30) * sm(492, 540, x); }, 0, W, false);
        // herbe : plaine et rive, puis pied de la montagne
        g.lineCap = 'round'; g.strokeStyle = '#6cc04e'; g.lineWidth = 6; g.beginPath(); for (x = 318; x <= 492; x += 4) g.lineTo(x, ter(x) + 1.5); g.stroke(); g.beginPath(); for (x = 492; x <= W; x += 4) g.lineTo(x, 335 + 2 * Math.sin(x / 30) * sm(492, 540, x)); g.stroke(); g.strokeStyle = '#e8d294'; g.lineWidth = 5; g.beginPath(); for (x = 236; x <= 322; x += 4) g.lineTo(x, ter(x) + 1.5); g.stroke(); });
      // torrent
      var riv = sm(5.6, 7.4, s); if (riv > 0) { var n = Math.floor(ROUTE.length * riv); g.save(); g.lineCap = g.lineJoin = 'round'; for (var z = 0; z < 2; z++) for (i = 1; i < n; i++) { if (ROUTE[i][1] > niv + 6) break; g.strokeStyle = z ? '#7fdcff' : '#2c86c2'; g.lineWidth = (z ? 2.2 : 4.4) + 4 * i / ROUTE.length; g.beginPath(); g.moveTo(ROUTE[i - 1][0], ROUTE[i - 1][1]); g.lineTo(ROUTE[i][0], ROUTE[i][1]); g.stroke(); } for (i = 0; i < 14; i++) { var k = fr(s * .28 + i / 14) * (n - 1), p = ROUTE[Math.floor(k)]; if (p && p[1] < niv) disque(p[0] + 1.2 * Math.sin(i * 3), p[1], 1.5, '#fff'); } if (riv > .95) for (i = 0; i < 5; i++) disque(603 + 7 * Math.sin(i * 2.4 + s * 3), niv + 1 - 2 * Math.abs(Math.sin(s * 4 + i)), 2.4, 'rgba(255,255,255,.75)'); g.restore(); }
      // barrage
      poly([[452, 340], [459, 290], [466, 248], [484, 248], [486, 340]], lg(452, 0, 486, 0, [[0, '#f2f5fb'], [.5, '#c3cbdb'], [1, '#8d98b0']])); g.strokeStyle = 'rgba(60,72,104,.22)'; g.lineWidth = 1; g.beginPath(); for (i = 1; i < 6; i++) { g.moveTo(465 - i * 2.4, 248 + i * 15); g.lineTo(486, 248 + i * 15); } g.stroke(); g.fillStyle = '#6c7792'; g.fillRect(462, 244, 25, 5); g.strokeStyle = '#6c7792'; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 6; i++) { g.moveTo(463.5 + i * 4.4, 244); g.lineTo(463.5 + i * 4.4, 238); } g.moveTo(463, 238); g.lineTo(486, 238); g.stroke();
      // conduite forcée et usine en coupe
      g.save(); g.lineCap = 'butt'; g.lineJoin = 'round'; var cond = function () { g.beginPath(); g.moveTo(488, 306); g.lineTo(464, 306); g.quadraticCurveTo(452, 306, 446, 314); g.lineTo(434, 322); g.stroke(); }; g.strokeStyle = '#2b3456'; g.lineWidth = 11; cond(); g.strokeStyle = '#1d5f9c'; g.lineWidth = 7; cond(); if (marche > 0) { g.globalAlpha = marche; g.strokeStyle = '#9fe8ff'; g.lineWidth = 3; g.setLineDash([8, 9]); g.lineDashOffset = -s * 55; cond(); } g.restore();
      g.fillStyle = lg(404, 0, 446, 0, [[0, '#e9edf7'], [1, '#aab4cb']]); g.beginPath(); g.roundRect(404, 302, 40, 36, 3); g.fill(); g.fillStyle = '#55608a'; g.fillRect(401, 298, 46, 6); disque(424, 321, 14, '#1b2447'); g.save(); g.translate(424, 321); g.rotate(-rot); g.fillStyle = OR; for (i = 0; i < 7; i++) { g.rotate(TAU / 7); g.beginPath(); g.moveTo(2, -1); g.quadraticCurveTo(7, -5, 12, -2.4); g.quadraticCurveTo(8, 0, 2.4, 2); g.fill(); } g.restore(); disque(424, 321, 3, '#fff6d6');
      if (marche > 0) { g.save(); g.globalAlpha *= marche; g.fillStyle = '#58c4f0'; g.beginPath(); g.moveTo(405, 333); for (x = 404; x >= 322; x -= 6) g.lineTo(x, ter(x) - 1 + .8 * Math.sin(x / 5 + s * 5)); g.lineTo(322, 342); g.lineTo(405, 340); g.fill(); g.restore(); }
      // maisons et ligne électrique
      var lum = sm(11, 11.8, s); buisson(330, 334, .7); maison(345, 333, .86, lum); maison(369, 333, .74, lum); maison(318, 337, .66, lum);
      g.strokeStyle = '#46527a'; g.lineWidth = 1.7; g.lineCap = 'round'; g.beginPath(); g.moveTo(386, 333); g.lineTo(391, 278); g.lineTo(396, 333); g.moveTo(381, 287); g.lineTo(401, 287); g.moveTo(383.5, 296); g.lineTo(398.5, 296); g.moveTo(387, 322); g.lineTo(394, 306); g.moveTo(395, 322); g.lineTo(388, 306); g.stroke();
      var fils = function () { g.beginPath(); g.moveTo(414, 298); g.quadraticCurveTo(407, 296, 401, 287); g.moveTo(381, 287); g.quadraticCurveTo(366, 302, 345, 308); g.stroke(); }; g.lineWidth = 1.2; fils(); if (marche > 0) { g.save(); g.globalAlpha *= marche; g.strokeStyle = '#ffe27a'; g.lineWidth = 2; g.shadowColor = '#ffc43a'; g.shadowBlur = 8 * st.q; g.setLineDash([5, 8]); g.lineDashOffset = -s * 50; fils(); g.restore(); }
      // évaporation : filets de vapeur
      var av = sm(1, 2, s); faisceau(150, 336, 120, sm(.4, 1.4, s) * .8);
      for (i = 0; i < 16; i++) { u = fr(s * .13 + i * .618); x = 40 + ((i * 71) % 16) * 15.5; var y0 = 330 - u * 165, a = .6 * av * Math.sin(Math.PI * u); g.save(); g.globalAlpha *= a; g.strokeStyle = lg(0, y0 + 30, 0, y0 - 30, [[0, 'rgba(255,255,255,0)'], [.5, '#ffffff'], [1, 'rgba(255,255,255,0)']]); g.lineWidth = 4 + 5 * u; g.lineCap = 'round'; g.beginPath(); for (k = -8; k <= 8; k++) g.lineTo(x + u * 46 + (4 + 4 * u) * Math.sin(k * .5 + s * 1.6 + i), y0 - k * 3.4); g.stroke(); g.restore(); }
      photons(4, function (i) { return [52 + i * 66, 336]; }, s, sm(.4, 1.2, s), .32);
      // nuages : formés au-dessus de la mer, poussés vers le relief où ils se déchargent
      [1.6, 5.6, 9.6, 13.6].forEach(function (d) {
        var z = s - d; if (z < 0) return; var for_ = sm(0, 3.2, z), dep = sm(2, 6.4, z), pl = sm(5.4, 6.4, z), fin = sm(8.8, 10.6, z), cx = lp(262, 722, dep), cy = lp(150, 66, sm(0, 5, z)); if (fin >= 1) return;
        if (pl > 0) { g.save(); g.globalAlpha *= pl * (1 - fin); g.lineCap = 'round'; for (var i = 0; i < 60; i++) { var ux = cx - 74 + (i * 37) % 150, yb = ter(cl(ux, 560, 899)) + 14, uu = fr(s * (i % 3 ? 1.15 : .42) + i * .618), y = lp(cy + 30, yb, uu); if (y > yb) continue; if (i % 3 === 0 && yb < 190) disque(ux + 3 * Math.sin(s * 2 + i), y, 2, '#fff'); else if (i % 3) { g.strokeStyle = 'rgba(196,234,255,.8)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(ux, y); g.lineTo(ux - 2.5, y + 10); g.stroke(); } } g.restore(); }
        nuage(cx, cy, .3 + .62 * for_, for_ * (1 - fin), .12 + .78 * sm(.45, 1, dep));
      });
      etiq('évaporation', 330, 236, INK, sm(1.8, 2.6, s)); fleche(330, 212, 330, 176, '#fff', 3, sm(1.8, 2.6, s)); etiq('condensation', 404, 148, INK, sm(4, 4.8, s)); etiq('pluie et neige', 830, 34, INK, sm(7.4, 8.2, s));
      etiq('lac de retenue', 548, 222, '#c4f0ff', sm(9.4, 10.2, s)); legende('turbine', 424, 386, 424, 338, OR, marche);
      // dénivelé entre le lac et la turbine
      var ep = sm(10.8, 11.8, s); if (ep > 0) { g.save(); g.globalAlpha *= ep; g.strokeStyle = 'rgba(255,225,150,.9)'; g.lineWidth = 1.5; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(612, niv); g.lineTo(668, niv); g.moveTo(442, 332); g.lineTo(668, 332); g.stroke(); g.restore(); fleche(654, niv + 1, 654, 331, OR, 3, ep, true); etiq('énergie potentielle', 752, 296, OR, ep, 17); }
    }

    /* ------------------------------------------------------------ 4. éolien */
    function cote(x) { return 336 + Math.max(0, 430 - x) * .7 - 24 * sm(430, 530, x) - 5 * Math.sin(x / 70) * sm(520, 600, x); }
    function eolienne(x, y, h, a, mer_) {
      if (mer_) { g.fillStyle = lg(x - 7, 0, x + 7, 0, [[0, '#ffd95a'], [1, '#d99a1c']]); g.fillRect(x - 5.5, y - 13, 11, 30); }
      g.fillStyle = lg(x - 4.5, 0, x + 4.5, 0, [[0, '#ffffff'], [.5, '#e6ecf7'], [1, '#98a5c2']]); poly([[x - 4.4, y], [x - 2, y - h], [x + 2, y - h], [x + 4.4, y]], g.fillStyle); g.fillStyle = '#c9d3e6'; if (h > 60) { g.beginPath(); g.roundRect(x - 5, y - h - 4.6, 15, 8, 3.5); g.fill(); }
      g.save(); g.translate(x, y - h); g.rotate(a); for (var i = 0; i < 3; i++) { g.rotate(TAU / 3); g.fillStyle = lg(-5, 0, 3, 0, [[0, '#ffffff'], [1, '#c3cee2']]); g.beginPath(); g.moveTo(-1.6, 0); var e = Math.min(1, h / 60); g.bezierCurveTo(-6.4 * e, -h * .12, -4 * e, -h * .34, -.4, -h * .6); g.bezierCurveTo(1.6 * e, -h * .34, 2.2 * e, -h * .14, 1.6, 0); g.fill(); } g.restore(); disque(x, y - h, h > 60 ? 4 : 2.6, '#f4f7ff'); disque(x + .6, y - h + .6, h > 60 ? 2 : 1.2, '#9ba8c6');
    }
    /** boucle de la brise de mer : q de 0 à 1 ; au ras du sol vers la terre, puis montée, retour en altitude et descente */
    function boucle(q, e) { var xg = 196 + e, xd = 712 - e, yh = 124 + e * .8, yb = 300 - e * .7, r = 56, a = xd - xg - 2 * r, b = yb - yh - 2 * r, c = Math.PI * r / 2, P = 2 * a + 2 * b + 4 * c, d = fr(q) * P, t;
      if (d < a) return [xg + r + d, yb]; d -= a; if (d < c) { t = d / r; return [xd - r + r * Math.sin(t), yb - r + r * Math.cos(t)]; } d -= c; if (d < b) return [xd, yb - r - d]; d -= b; if (d < c) { t = d / r; return [xd - r + r * Math.cos(t), yh + r - r * Math.sin(t)]; } d -= c; if (d < a) return [xd - r - d, yh]; d -= a; if (d < c) { t = d / r; return [xg + r - r * Math.sin(t), yh + r - r * Math.cos(t)]; } d -= c; if (d < b) return [xg, yh + r + d]; d -= b; t = d / r; return [xg + r - r * Math.cos(t), yb - r + r * Math.sin(t)]; }
    function thermo(x, y, v, c, a) { if (!a) return; g.save(); g.globalAlpha *= a; g.fillStyle = 'rgba(255,255,255,.94)'; g.beginPath(); g.roundRect(x - 7.5, y - 60, 15, 62, 7.5); g.fill(); disque(x, y, 12.5, '#fff'); g.fillStyle = 'rgba(20,30,70,.16)'; g.beginPath(); g.roundRect(x - 3.6, y - 55, 7.2, 52, 3.6); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(x - 3.6, y - 6 - 46 * v, 7.2, 46 * v + 8, 3.6); g.fill(); disque(x, y, 9, c); disque(x - 3, y - 3, 2.2, 'rgba(255,255,255,.7)'); g.strokeStyle = 'rgba(40,50,90,.5)'; g.lineWidth = 1; g.beginPath(); for (var i = 0; i < 5; i++) { g.moveTo(x + 4, y - 14 - i * 9); g.lineTo(x + 7, y - 14 - i * 9); } g.stroke(); g.restore(); }
    function eolien(s) {
      var i, k, x, ch = sm(1.6, 4.4, s), mo = sm(4.6, 6, s), ve = sm(8.4, 9.8, s), chaud = mo * (1 - ve);
      decor('eolC', function () { ciel(JOUR); g.globalAlpha = .75; colline(function (x) { return 340 - (52 + 14 * Math.sin(x / 60) + 9 * bruit(x / 30)) * sm(520, 700, x); }, '#a9cbd8', '#c9dfd8', 270); });
      nuage(520 + 2 * s, 58, .46, .8 * (1 - .6 * ve)); mer(0, 470, 337, s, 1 + ve);
      decor('eolS', function () {
        coupe(cote, 322, W, false); g.save(); g.beginPath(); for (x = 322; x <= W + 4; x += 4) g.lineTo(x, cote(x)); for (x = W + 4; x >= 322; x -= 4) g.lineTo(x, cote(x) + 13 + 2 * bruit(x / 9)); g.closePath(); g.fillStyle = lg(430, 0, 620, 0, [[0, '#f0dca0'], [.5, '#e6c987'], [1, '#c8ba62']]); g.fill(); g.restore();
        var r = rnd(23); for (i = 0; i < 120; i++) { x = 520 + r() * 380; var h = 4 + r() * 8; g.strokeStyle = r() > .5 ? '#a7b451' : '#7f9a45'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, cote(x) + 2); g.quadraticCurveTo(x, cote(x) - h * .5, x + (r() - .3) * 6, cote(x) - h); g.stroke(); }
        [[826, .95], [852, .8], [879, 1]].forEach(function (m) { maison(m[0], cote(m[0]) + 2, m[1], 0); }); buisson(806, cote(806) + 2, .9); buisson(866, cote(866) + 3, .6); buisson(618, cote(618) + 2, .8);
      });
      // sol échauffé
      if (ch > 0) { g.save(); g.globalAlpha *= ch; decor('chaleur', function () {
        g.beginPath(); g.moveTo(400, 200); g.lineTo(W, 200); for (x = W; x >= 400; x -= 4) g.lineTo(x, cote(x)); g.closePath(); g.fillStyle = lg(0, 205, 0, 318, [[0, 'rgba(255,140,80,0)'], [1, 'rgba(255,128,70,.45)']]); g.fill();
        g.beginPath(); g.moveTo(400, YB); for (x = 400; x <= W; x += 4) g.lineTo(x, cote(x)); g.lineTo(W, YB); g.closePath(); g.fillStyle = lg(0, 300, 0, 408, [[0, 'rgba(255,84,30,.72)'], [1, 'rgba(255,84,30,0)']]); g.fill();
        g.globalCompositeOperation = 'destination-in'; g.fillStyle = lg(430, 0, 620, 0, [[0, 'rgba(0,0,0,0)'], [1, '#000']]); g.fillRect(0, 0, W, YB); }); g.restore(); }
      faisceau(240, 336, 120, sm(.3, 1.2, s) * .6 * (1 - .6 * mo)); faisceau(690, 308, 110, sm(.3, 1.2, s) * .7 * (1 - .6 * mo));
      photons(7, function (i) { return [[110, 336], [220, 336], [340, 336], [560, 308], [650, 308], [740, 308], [840, 306]][i]; }, s, sm(.3, 1, s) * (1 - mo), .3);
      // air chaud qui monte
      if (mo > 0) for (i = 0; i < 3; i++) { x = 622 + i * 54; var yh = 172 - 12 * (i % 2); g.save(); g.globalAlpha *= mo * (1 - ve); g.strokeStyle = lg(0, 300, 0, yh, [[0, 'rgba(255,120,60,0)'], [.35, '#ff8a4e'], [1, '#ffb27a']]); g.lineWidth = 5; g.lineCap = 'butt'; g.lineJoin = 'round'; g.beginPath(); for (k = 0; k <= 40; k++) { var t = k / 40; g.lineTo(x + 7 * Math.sin(t * 9 - s * 3.4 + i * 1.3) * Math.sin(Math.PI * Math.min(1, t * 1.02)), lp(300, yh, t)); } g.stroke(); g.fillStyle = '#ffb27a'; pointe(x, yh - 14, -Math.PI / 2, 21); g.restore(); }
      // circulation : quatre filets d'air, froids sur la mer, chauds sur la terre
      if (ve > 0) { g.save(); g.globalAlpha *= ve; g.lineCap = 'round'; for (i = 0; i < 4; i++) { var e = i * 15; g.strokeStyle = lg(300, 0, 720, 0, [[0, '#d6f3ff'], [.55, '#eefaff'], [1, '#ff9a5e']]); g.lineWidth = 3.4 - i * .45; g.globalAlpha = ve * (.95 - .17 * i); g.setLineDash([34 - 4 * i, 24]); g.lineDashOffset = -s * (92 - i * 9) - i * 17; g.beginPath(); for (k = 0; k <= 110; k++) { var p = boucle(k / 110, e); g.lineTo(p[0], p[1]); } g.stroke(); } g.setLineDash([]); g.globalAlpha = ve; [.04, .3, .52, .8].forEach(function (q0) { var q = fr(q0 + s * .066), p = boucle(q, 0), p1 = boucle(q + .006, 0); g.fillStyle = mixc([255, 255, 255], [255, 150, 92], sm(480, 720, p[0])); pointe(p[0], p[1], Math.atan2(p1[1] - p[1], p1[0] - p[0]), 17); }); g.restore(); }
      var rot = Math.max(0, s - 8.8); rot = rot * rot / (rot + 2) * 3.2; eolienne(398, 338, 104, rot * 1.05 + 2, true); eolienne(478, cote(478) + 2, 112, rot + .3); eolienne(556, cote(556) + 2, 124, rot * .92 + 1);
      thermo(92, 404, .36, '#39a8ee', ch); etiq('mer : plus fraîche', 190, 398, '#bfe9ff', ch); thermo(590, 404, .36 + .5 * ch, '#ff5a3c', ch); etiq('terre : plus chaude', 694, 398, '#ffd0b8', ch);
      // pressions
      var pr = sm(6, 7, s); [[238, 232, 'haute pression', '#7fd0ff', '+'], [816, 232, 'basse pression', '#ffab82', '−']].forEach(function (z) { if (!pr) return; g.save(); g.globalAlpha *= pr; disque(z[0], z[1], 20, 'rgba(9,14,44,.88)'); g.strokeStyle = z[3]; g.lineWidth = 2.6; g.beginPath(); g.arc(z[0], z[1], 20, 0, TAU); g.stroke(); g.lineWidth = 3.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(z[0] - 8, z[1]); g.lineTo(z[0] + 8, z[1]); if (z[4] === '+') { g.moveTo(z[0], z[1] - 8); g.lineTo(z[0], z[1] + 8); } g.stroke(); g.restore(); etiq(z[2], z[0], z[1] - 38, z[3], pr); });
      etiq('vent', 316, 270, OR, ve, 20); etiq('air chaud, moins dense', 676, 122, '#ffcfae', chaud);
    }

    /* ------------------------------------------------------------ bilan */
    function icone(n, x, y, s) {
      g.save(); g.translate(x, y);
      if (n === 0) { g.rotate(-.7); g.fillStyle = lg(0, -12, 0, 12, [[0, '#c4f59a'], [1, '#4fae4c']]); g.beginPath(); g.moveTo(-15, 0); g.quadraticCurveTo(0, -17, 16, 0); g.quadraticCurveTo(0, 17, -15, 0); g.fill(); g.strokeStyle = '#2d7a38'; g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-20, 0); g.lineTo(11, 0); [-6, 0, 6].forEach(function (k) { g.moveTo(k, 0); g.lineTo(k + 5, -5); g.moveTo(k, 0); g.lineTo(k + 5, 5); }); g.stroke(); }
      if (n === 1) { poly([[-16, 9], [-12, -6], [-2, -13], [10, -10], [16, 2], [11, 12], [-6, 14]], '#2c2f3c'); poly([[-12, -6], [-2, -13], [2, -3], [-7, 3]], '#6d7690'); poly([[-2, -13], [10, -10], [2, -3]], '#4b5268'); poly([[10, -10], [16, 2], [5, 5], [2, -3]], '#3a4054'); poly([[-7, 3], [2, -3], [5, 5], [-6, 14]], '#20232e'); }
      if (n === 2) { g.fillStyle = rd(0, 4, 15, [[0, '#e9fbff'], [.35, '#7bd6ff'], [1, '#1c7fd0']], -4, 1); g.beginPath(); g.moveTo(0, -17); g.bezierCurveTo(5, -7, 12, -1, 12, 6); g.arc(0, 6, 12, 0, Math.PI); g.bezierCurveTo(-12, -1, -5, -7, 0, -17); g.fill(); }
      g.restore(); if (n === 3) eolienne(x, y + 19, 27, s * 1.6);
    }
    function bilan(s) {
      espace(s); var L = [['Biomasse', 'photosynthèse', '#8be36b'], ['Énergies fossiles', 'biomasse enfouie et transformée', '#e0ab74'], ['Énergie hydraulique', 'cycle de l’eau', '#5cc8ff'], ['Énergie éolienne', 'écarts de température et de pression', '#7ef0de']];
      L.forEach(function (c, i) {
        var a = sm(1 + i * .8, 1.8 + i * .8, s), y = 32 + i * 78, yc = y + 33, k, n = 12; if (a <= 0) return; var bz = function (u) { var v = 1 - u; return [v * v * v * 296 + 3 * v * v * u * 384 + 3 * v * u * u * 372 + u * u * u * 466, (v * v * v + 3 * v * v * u) * 186 + (3 * v * u * u + u * u * u) * yc]; };
        g.save(); g.globalAlpha *= a; g.lineCap = 'round'; [[9, .10], [3, .55]].forEach(function (q) { g.strokeStyle = lg(296, 0, 466, 0, [[0, '#ffd166'], [1, c[2]]]); g.globalAlpha = a * q[1]; g.lineWidth = q[0]; g.beginPath(); g.moveTo(296, 186); g.bezierCurveTo(384, 186, 372, yc, 466, yc); g.stroke(); }); g.globalAlpha = a; g.shadowColor = '#ffb52e'; g.shadowBlur = 8 * st.q; for (k = 0; k < n; k++) { var u = fr(s * .22 + k / n), p = bz(u); disque(p[0], p[1], 2.4, 'rgba(255,240,190,' + Math.sin(Math.PI * u) + ')'); } g.restore();
        panneau(466 + 14 * (1 - a), y, 404, 66, c[2], a); g.save(); g.globalAlpha *= a; g.translate(14 * (1 - a), 0); disque(504, yc, 24, 'rgba(255,255,255,.08)'); icone(i, 504, yc, s); U.rich(g, c[0], 542, y + 29, c[2], 20, 'left', 700); U.rich(g, c[1], 542, y + 51, INK, 16, 'left', 400); g.restore();
      });
      etiq('Non issues du rayonnement solaire : nucléaire, géothermie, marées', 450, 386, '#ffc2d2', sm(5.4, 6.4, s), 17);
    }

    /* ------------------------------------------------------------ montage : durée, sous-titres */
    CH = [
      { f: intro, d: 4.4, n: '', c: [] },
      { f: biomasse, d: 16.5, n: 'Biomasse', k: '#8be36b', c: [[0, 'La lumière du Soleil arrive sur les feuilles.'], [3.6, 'Photosynthèse : avec cette lumière, du CO₂ et de l’eau, la plante fabrique sa propre matière.'], [9.6, 'L’énergie lumineuse est stockée sous forme d’énergie chimique : c’est la biomasse.']] },
      { f: fossiles, d: 19.5, n: 'Énergies fossiles', k: '#e0ab74', c: [[0, 'Il y a des centaines de millions d’années, forêts et plancton captaient déjà l’énergie du Soleil.'], [4.8, 'Une petite partie de cette biomasse est enfouie sous des sédiments avant d’être entièrement décomposée.'], [9, 'Sous l’effet de la chaleur et de la pression, les végétaux donnent du charbon, et le plancton du pétrole et du gaz.'], [14.4, 'Brûler une énergie fossile, c’est libérer de l’énergie solaire captée il y a des millions d’années.']] },
      { f: hydraulique, d: 17.5, n: 'Énergie hydraulique', k: '#5cc8ff', c: [[0, 'L’énergie du Soleil fait s’évaporer l’eau des océans.'], [4.2, 'La vapeur monte, se condense en nuages, puis l’eau retombe sur les reliefs.'], [10.4, 'L’eau retenue en hauteur possède une énergie potentielle, que le barrage convertit en énergie électrique.']] },
      { f: eolien, d: 17.5, n: 'Énergie éolienne', k: '#7ef0de', c: [[0, 'Le Soleil chauffe inégalement la surface de la Terre : ici, au bord de la mer, en journée.'], [4.6, 'Au-dessus de la terre, l’air chaud, moins dense, monte : la pression y devient plus faible au niveau du sol.'], [8.8, 'L’air se déplace des hautes pressions vers les basses pressions : c’est le vent, qui fait tourner les éoliennes.']] },
      { f: bilan, d: 10.5, n: '', c: [[0, 'Toutes ces énergies sont de l’énergie solaire transformée.']] }
    ];
    var FIN = 0; CH.forEach(function (c) { c.t0 = FIN; FIN += c.d; });
    function bande(s, c) {
      g.fillStyle = lg(0, YB, 0, H, [[0, '#0b1030'], [1, '#060920']]); g.fillRect(0, YB, W, H - YB); var k = -1; c.c.forEach(function (q, i) { if (s >= q[0]) k = i; });
      if (k >= 0) { var f = c.c[k + 1] ? c.c[k + 1][0] : 99, a = sm(c.c[k][0] + .05, c.c[k][0] + .5, s) * (1 - sm(f - .3, f, s)); g.font = '500 18px Outfit, sans-serif'; var L = U.couper(g, c.c[k][1], 850); L.forEach(function (l, i) { g.globalAlpha = a; g.fillStyle = INK; g.textAlign = 'center'; g.fillText(l, W / 2, YB + (L.length > 1 ? 21 + 22 * i : 32)); }); g.globalAlpha = 1; }
      CH.forEach(function (q) { var x0 = 12 + q.t0 / FIN * (W - 24), w = q.d / FIN * (W - 24) - 3; g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x0, H - 9, w, 4); var u = cl((T - q.t0) / q.d, 0, 1); g.fillStyle = OR; g.fillRect(x0, H - 9, w * u, 4); });
    }
    function cherche(x, y) { if (y > H - 24) { T = cl((x - 12) / (W - 24), 0, .9999) * FIN; return true; } }
    var glisse = false; S.pointer(st, { down: function (x, y) { glisse = !!cherche(x, y); if (!glisse && y < YB) { if (T >= FIN) { T = 0; play = true; } else play = !play; } etat(); }, drag: function (x) { if (glisse) { cherche(x, H); etat(); } }, up: function () { glisse = false; } });
    var ici = -1; etat();
    return {
      va: function (t) { T = t; play = false; etat(); }, // pour les essais
      hide: function () { if (T >= FIN) { T = 0; play = true; etat(); } },
      frame: function (t, dt) {
        if (!st.fit()) return; if (play && !glisse && T < FIN) { T = Math.min(FIN, T + Math.min(.1, dt || 0)); if (T >= FIN) etat(); }
        var n = 0, i; for (i = 0; i < CH.length; i++) if (T >= CH[i].t0) n = i; var c = CH[n], s = T - c.t0; if (n !== ici) { ici = n; ch.set(n || ''); }
        g.globalAlpha = 1; g.clearRect(0, 0, W, H); g.save(); g.beginPath(); g.roundRect(0, 0, W, H, 14); g.clip(); g.save(); g.beginPath(); g.rect(0, 0, W, YB); g.clip(); c.f(s);
        // fondu au noir entre les scènes ; le Soleil, lui, reste toujours visible
        var noir = Math.max(n ? 1 - sm(0, .7, s) : 0, n < CH.length - 1 ? sm(c.d - .6, c.d, s) : 0); if (noir > 0) { g.fillStyle = 'rgba(4,6,24,' + noir + ')'; g.fillRect(0, 0, W, YB); }
        var gd = n === 0 ? 1 - U.ease((s - 3) / 1.4) : n === 5 ? U.ease(s / 1.3) : 0, cx = lp(SX, n ? 200 : 215, gd), cy = lp(SY, n ? 186 : 212, gd), R = lp(40, n ? 98 : 120, gd); S.drawSun(g, cx, cy, R, t, { halo: 2.1 });
        if (c.n) { var at = sm(.3, 1, s); g.save(); g.globalAlpha = at; g.fillStyle = c.k; g.beginPath(); g.roundRect(164, 17, 5, 25, 2.5); g.fill(); txt(c.n, 179, 38, '#fff', 24, 'left', 700); g.restore(); }
        g.restore(); bande(s, c); g.restore();
      }
    };
  });
})();
