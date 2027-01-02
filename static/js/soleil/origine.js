/*
 * Soleil — petit film « l'origine solaire de nos énergies » (data-w="origine-solaire").
 * Scènes : introduction, biomasse, énergies fossiles, hydraulique, éolien, bilan.
 * Tout est calculé à partir du temps T du film (aucun état caché) : on peut donc avancer, reculer ou changer de chapitre librement.
 */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, TAU = Math.PI * 2, W = 900, H = 486, YB = 428; // YB : haut du bandeau des sous-titres
  var OR = '#ffd166', INK = '#eef1ff', HALO = 'rgba(5,8,28,.8)';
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
    function rd(x, y, r, c) { var q = g.createRadialGradient(x, y, 0, x, y, r); c.forEach(function (k) { q.addColorStop(k[0], k[1]); }); return q; }
    function txt(s, x, y, col, sz, al, w, a) { if (a === 0) return; g.save(); if (a != null) g.globalAlpha *= a; U.rich(g, s, x, y, col, sz, al || 'center', w || 600, HALO, Math.max(3, sz * .3)); g.restore(); }
    function poly(p, c) { g.beginPath(); p.forEach(function (q, i) { i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = c; g.fill(); }
    function disque(x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    /** surface de terrain : f(x) donne l'altitude du sol, remplie jusqu'à bas */
    function sol(f, x0, x1, bas, c) { g.beginPath(); g.moveTo(x0, bas); for (var x = x0; x <= x1; x += 6) g.lineTo(x, f(x)); g.lineTo(x1, f(x1)); g.lineTo(x1, bas); g.closePath(); g.fillStyle = c; g.fill(); }
    function fleche(x0, y0, x1, y1, c, w, a) {
      g.save(); g.globalAlpha *= a == null ? 1 : a; var b = Math.atan2(y1 - y0, x1 - x0), t = 5 + 2 * w; g.strokeStyle = g.fillStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.shadowColor = 'rgba(5,8,28,.6)'; g.shadowBlur = 6;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - t * .8 * Math.cos(b), y1 - t * .8 * Math.sin(b)); g.stroke();
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - t * 1.5 * Math.cos(b - .42), y1 - t * 1.5 * Math.sin(b - .42)); g.lineTo(x1 - t * 1.5 * Math.cos(b + .42), y1 - t * 1.5 * Math.sin(b + .42)); g.fill(); g.restore();
    }
    /** paquet d'onde lumineux qui va du Soleil (x0,y0) vers (x1,y1) ; u : avancement de 0 à 1 */
    function photon(x0, y0, x1, y1, u, a) {
      var b = Math.atan2(y1 - y0, x1 - x0), d = Math.hypot(x1 - x0, y1 - y0), L = 34, c = Math.cos(b), s = Math.sin(b), i, k, m;
      a *= sm(0, .08, u) * (1 - sm(.93, 1, u)); if (a <= 0) return;
      g.save(); g.globalAlpha *= a; g.strokeStyle = '#ffe28a'; g.lineWidth = 2.4; g.lineCap = 'round'; g.shadowColor = '#ffb52e'; g.shadowBlur = 9; g.beginPath();
      for (i = 0; i <= 22; i++) { k = u * (d - L) + i / 22 * L; m = 4.6 * Math.sin(i / 22 * TAU * 2.5) * Math.sin(i / 22 * Math.PI); var x = x0 + k * c - m * s, y = y0 + k * s + m * c; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke(); g.restore();
    }
    /** pluie de photons, n cibles réparties par la fonction cible(i) */
    function photons(n, cible, s, a, v) { for (var i = 0; i < n; i++) { var c = cible(i), u = fr(s * (v || .42) + i * .618), b = Math.atan2(c[1] - SY, c[0] - SX) + ((i * 7) % 5 - 2) * .16; photon(SX + 42 * Math.cos(b), SY + 42 * Math.sin(b), c[0], c[1], u, a); } }
    function nuage(x, y, k, a, gris) {
      if (a <= 0 || k <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(k, k); var B = [[-44, 6, 22], [-20, -9, 29], [12, -15, 33], [40, -2, 25], [60, 9, 16], [0, 9, 28], [-62, 12, 13]];
      var v = Math.round(255 - 110 * (gris || 0)); g.shadowColor = 'rgba(10,20,50,.35)'; g.shadowBlur = 14; g.shadowOffsetY = 5 * st.q;
      g.beginPath(); B.forEach(function (b) { g.moveTo(b[0] + b[2], b[1]); g.arc(b[0], b[1], b[2], 0, TAU); }); var q = g.createLinearGradient(0, -48, 0, 36); q.addColorStop(0, 'rgb(' + v + ',' + v + ',' + Math.min(255, v + 6) + ')'); q.addColorStop(1, 'rgb(' + (v - 62) + ',' + (v - 46) + ',' + (v - 22) + ')'); g.fillStyle = q; g.fill(); g.restore();
    }
    function mol(type, x, y, a, k) {
      if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(k || 1, k || 1); g.rotate(.25 * Math.sin(x * .03 + y * .05));
      var b = { CO2: [[-10, 0, 7, '#ff5a52'], [10, 0, 7, '#ff5a52'], [0, 0, 7.6, '#3a3f4c']], O2: [[-6, 0, 7.4, '#ff5a52'], [6, 0, 7.4, '#ff5a52']], H2O: [[-7, 5, 4.6, '#f4f7ff'], [7, 5, 4.6, '#f4f7ff'], [0, 0, 7.2, '#ff5a52']] }[type];
      b.forEach(function (q) { var r = g.createRadialGradient(q[0] - q[2] * .35, q[1] - q[2] * .4, q[2] * .1, q[0], q[1], q[2]); r.addColorStop(0, '#fff'); r.addColorStop(.35, q[3]); r.addColorStop(1, q[3]); g.fillStyle = r; g.beginPath(); g.arc(q[0], q[1], q[2], 0, TAU); g.fill(); g.strokeStyle = 'rgba(5,8,28,.35)'; g.lineWidth = .8; g.stroke(); });
      g.restore();
    }
    function panneau(x, y, w, h, c, a) { g.save(); g.globalAlpha *= a; g.beginPath(); g.roundRect(x, y, w, h, 16); g.fillStyle = 'rgba(8,12,38,.84)'; g.fill(); g.strokeStyle = c; g.lineWidth = 1.6; g.stroke(); g.restore(); }
    function ciel(c) { g.fillStyle = lg(0, 0, 0, 360, c); g.fillRect(0, 0, W, YB); g.fillStyle = rd(SX, SY, 430, [[0, 'rgba(255,214,120,.55)'], [.35, 'rgba(255,190,90,.18)'], [1, 'rgba(255,190,90,0)']]); g.fillRect(0, 0, W, YB); }
    var JOUR = [[0, '#123a78'], [.5, '#3f8fcf'], [1, '#bfe4f5']];
    var SX = 92, SY = 86; // place du Soleil, commune à toutes les scènes

    /* ------------------------------------------------------------ introduction */
    var ETO = (function () { var r = rnd(5), a = []; for (var i = 0; i < 130; i++) a.push([r() * W, r() * YB, .4 + r() * 1.2, r() * 6]); return a; })();
    function espace(s) { g.fillStyle = lg(0, 0, W, YB, [[0, '#070a24'], [1, '#03040f']]); g.fillRect(0, 0, W, YB); ETO.forEach(function (e) { disque(e[0], e[1], e[2], 'rgba(255,255,255,' + (.35 + .3 * Math.sin(s * 1.5 + e[3])) + ')'); }); }
    function intro(s) {
      espace(s); var a = sm(.5, 1.4, s) * (1 - sm(3.6, 4.2, s));
      txt('Bois, charbon, pétrole, eau, vent…', 610, 196, INK, 25, 'center', 600, a); txt('un même point de départ ?', 610, 236, OR, 29, 'center', 800, a * sm(1.3, 2.1, s));
    }

    /* ------------------------------------------------------------ 1. biomasse */
    var ARB = (function () {
      var r = rnd(11), br = [], fe = [], D = 8;
      (function pousse(x, y, a, l, d) {
        var x1 = x + l * Math.cos(a), y1 = y + l * Math.sin(a); br.push([x, y, x1, y1, 15 * Math.pow(.66, d), d / D, (d + 1) / D]);
        if (d >= 3) for (var i = 0; i < (d > 4 ? 3 : 6); i++) fe.push([x1 + (r() - .5) * (d > 4 ? 28 : 54), y1 + (r() - .5) * (d > 4 ? 24 : 46), 5 + r() * 5, r() * TAU, .55 + .05 * d + r() * .06, r()]);
        if (d >= D - 1) return; var n = d < 2 ? 3 : 2; for (var j = 0; j < n; j++) { var q = n === 3 ? (j - 1) * .56 : (j ? .36 : -.36); pousse(x1, y1, a + q + (r() - .5) * .28 - .16 * Math.cos(a), l * (.75 + r() * .09), d + 1); }
      })(0, 0, -Math.PI / 2, 62, 0);
      return { br: br, fe: fe };
    })();
    function arbre(x, y, k, p, s) {
      g.save(); g.translate(x, y); g.scale(k, k); g.lineCap = 'round';
      ARB.br.forEach(function (b) { var u = cl((p - b[5]) / (b[6] - b[5]), 0, 1); if (u <= 0) return; g.strokeStyle = b[4] > 5 ? '#5b3a22' : '#6b4a2c'; g.lineWidth = Math.max(1, b[4] * (.35 + .65 * p)); g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(lp(b[0], b[2], u), lp(b[1], b[3], u)); g.stroke(); });
      var V = ['#2f8f3a', '#45ab43', '#63c455', '#8be36b'];
      ARB.fe.forEach(function (f) { var u = sm(f[4], f[4] + .12, p); if (u <= 0) return; g.save(); g.translate(f[0] + 1.6 * Math.sin(s * 1.4 + f[3]), f[1]); g.rotate(f[3] + .12 * Math.sin(s * 1.8 + f[3])); g.fillStyle = V[Math.floor(f[5] * 4)]; g.beginPath(); g.ellipse(0, 0, f[2] * u, f[2] * .55 * u, 0, 0, TAU); g.fill(); g.restore(); });
      g.restore();
    }
    var pre = function (x) { return 322 - 16 * Math.sin(x / 150 + .6) - 5 * Math.sin(x / 47); };
    function biomasse(s) {
      ciel(JOUR); nuage(520 + 6 * s, 62, .62, .8); nuage(800 + 4 * s, 104, .42, .6);
      sol(function (x) { return 288 - 34 * Math.sin(x / 120 + 1.2); }, 0, W, YB, lg(0, 240, 0, 350, [[0, '#4f9a78'], [1, '#2f7350']]));
      sol(pre, 0, W, YB, lg(0, 310, 0, YB, [[0, '#55b04a'], [.14, '#3a8a38'], [.2, '#6b4527'], [1, '#2e1a10']]));
      var X = 395, Y = pre(X) + 4, p = .3 + .7 * sm(.6, 7.6, s), i, u;
      // racines
      g.strokeStyle = '#8a6240'; g.lineCap = 'round'; for (i = 0; i < 7; i++) { var b = (i - 3) * .42 + Math.PI / 2, l = (36 + 22 * ((i * 7) % 3)) * p; g.lineWidth = 4 - Math.abs(i - 3) * .6; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + l * .5 * Math.cos(b) * 1.6, Y + l * .4, X + l * Math.cos(b) * 1.7, Y + l * Math.sin(b)); g.stroke(); }
      // blé
      for (i = 0; i < 46; i++) { var bx = 650 + i * 5.3, by = pre(bx) + 3 + (i % 3) * 5, h = (34 + (i * 13) % 9) * sm(1 + (i % 7) * .2, 8, s), ba = 3 * Math.sin(s * 1.6 + i * .5); if (h < 2) continue; g.strokeStyle = '#d9b64a'; g.lineWidth = 1.7; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx, by - h * .6, bx + ba, by - h); g.stroke(); if (h > 22) { g.strokeStyle = '#f2cf66'; g.lineWidth = 4; g.beginPath(); g.moveTo(bx + ba, by - h); g.lineTo(bx + ba * 1.35, by - h - 11); g.stroke(); } }
      // eau puisée par les racines
      var ae = sm(3.6, 4.6, s);
      if (ae > 0) for (i = 0; i < 9; i++) { u = fr(s * .22 + i / 9); var q = ((i * 5) % 7 - 3) / 3, ex, ey; if (u < .45) { ex = X + q * 78 * (1 - u / .45); ey = Y + 52 * (1 - u / .45) + 2; } else { ex = X; ey = Y - (u - .45) / .55 * 128; } disque(ex, ey, 3.6, 'rgba(120,215,255,' + ae * sm(0, .1, u) * (1 - sm(.88, 1, u)) + ')'); }
      arbre(X, Y, .9 * p, 1, s);
      photons(11, function (i) { return [X + (-80 + (i * 47) % 140) * p, Y - (215 - (i * 31) % 90) * p]; }, s, sm(.8, 1.8, s)); photons(4, function (i) { return [670 + i * 55, 292]; }, s + .3, sm(.8, 1.8, s) * .8);
      // gaz échangés
      var ac = sm(3.6, 4.6, s), ao = sm(5, 6, s);
      for (i = 0; i < 6; i++) { u = fr(s * .17 + i / 6); mol('CO2', lp(640 - (i % 3) * 30, X + 50 - (i % 3) * 26, sm(0, 1, u)), lp(150 + (i % 2) * 62, Y - 150 + (i % 3) * 26, u) + 5 * Math.sin(s * 2 + i), ac * sm(0, .12, u) * (1 - sm(.85, 1, u))); }
      for (i = 0; i < 5; i++) { u = fr(s * .15 + i / 5); mol('O2', X - 52 - u * (70 + 20 * (i % 3)), Y - 150 - 20 * (i % 3) - u * 26 + 4 * Math.sin(s * 2.2 + i), ao * sm(0, .15, u) * (1 - sm(.8, 1, u))); }
      txt('lumière', 262, 84, OR, 17, 'center', 700, sm(1.4, 2.2, s)); txt('CO_2 de l’air', 604, 132, INK, 17, 'center', 700, ac * (1 - sm(8.4, 9, s))); txt('eau du sol', X + 96, Y + 52, '#8fdcff', 17, 'left', 700, ae); txt('O_2', 222, 232, '#ffb0aa', 17, 'center', 700, ao);
      var a = sm(8.8, 9.8, s);
      if (a > 0) { panneau(538, 66, 346, 118, '#8be36b', a); txt('Photosynthèse', 711, 92, '#a9f08a', 18, 'center', 700, a); txt('6 CO_2 + 6 H_2O', 606, 132, INK, 17, 'center', 600, a); txt('C_6H_{12}O_6 + 6 O_2', 804, 132, INK, 17, 'center', 600, a); fleche(674, 127, 728, 127, OR, 2.6, a); txt('lumière', 701, 116, OR, 13, 'center', 600, a); txt('sucre : énergie chimique stockée', 711, 168, OR, 15, 'center', 600, a * sm(10, 10.8, s)); }
      a = sm(12, 13, s); txt('bois', X - 44, Y - 26, '#a9f08a', 20, 'center', 800, a); txt('cultures, biocarburants', 772, 262, '#a9f08a', 20, 'center', 800, a);
    }

    /* ------------------------------------------------------------ 2. énergies fossiles */
    function fond(x) { return 214 + 62 * sm(395, 520, x) + 3 * Math.sin(x / 40); } // sol, puis fond marin
    var STR = ['#a98a5c', '#8c6a45', '#b59a6e', '#77634c', '#9d7f58', '#c0a675', '#86704f'];
    function fougere(x, y, h, chute, s, k) {
      g.save(); g.translate(x, y); g.rotate(1.5 * sm(.12 * (k % 4), .55 + .12 * (k % 4), chute)); g.strokeStyle = '#4a3826'; g.lineWidth = h * .07; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 4); g.lineTo(0, -h); g.stroke();
      for (var i = 0; i < 9; i++) { var a = -Math.PI + i / 8 * Math.PI, L = h * .52, ex = L * Math.cos(a), ey = -h - L * .28 * Math.sin(-a) - 4 + 10 * Math.abs(Math.cos(a)) + 1.5 * Math.sin(s * 1.5 + i + k); g.strokeStyle = i % 2 ? '#3f9c4a' : '#2c7c3c'; g.lineWidth = h * .055; g.beginPath(); g.moveTo(0, -h); g.quadraticCurveTo(ex * .5, -h - L * .55, ex, ey); g.stroke(); }
      g.restore();
    }
    function fossiles(s) {
      var enf = sm(6.4, 13.6, s), D = 118 * enf, MA = 300 * (1 - sm(6.2, 14.2, s)), moderne = sm(14, 15, s), chute = sm(4.8, 6.4, s), pli = 34 * sm(10, 13.6, s), i, x, k;
      ciel([[0, '#2a3f74'], [.5, '#8a8fb0'], [1, '#f2cf9c']]);
      var F = function (x, d) { return fond(x) + d * lp(1, .86, sm(390, 540, x)) - pli * Math.exp(-Math.pow((x - 690) / 74, 2)) * Math.min(1, d / 50); };
      // mer
      g.fillStyle = lg(0, 206, 0, 290, [[0, '#3f9fce'], [1, '#0f4273']]); g.beginPath(); g.moveTo(380, 300); g.lineTo(380, 206); for (x = 380; x <= W; x += 10) g.lineTo(x, 206 + 1.8 * Math.sin(x / 22 + s * 2)); g.lineTo(W, 300); g.fill();
      // socle, puis couches déposées (la plus profonde d'abord)
      sol(function (x) { return fond(x); }, 0, W, YB, '#5a4a3c');
      var N = 7, prof = function (j) { return D - 118 * j / N; }; // profondeur de la base de la couche j, déposée quand l'enfouissement vaut j/N
      sol(function (x) { return F(x, D); }, 0, W, YB, lg(0, 300, 0, YB, [[0, '#5d4c40'], [1, '#33291f']]));
      for (var j = 0; j < N; j++) { if (prof(j) <= 0) break; (function (d0, d1, c) { g.beginPath(); for (x = 0; x <= W; x += 6) g.lineTo(x, F(x, Math.max(0, d1))); for (x = W; x >= 0; x -= 6) g.lineTo(x, F(x, d0) + 1); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = 'rgba(40,26,12,.35)'; g.lineWidth = 1; g.stroke(); })(prof(j), prof(j + 1), STR[j]); }
      // couche riche en matière organique
      var org = sm(5.4, 7, s), cuit = sm(9.4, 13.4, s), mix = function (a, b) { return 'rgb(' + [0, 1, 2].map(function (q) { return Math.round(lp(a[q], b[q], cuit)); }).join(',') + ')'; };
      if (org > 0) { var bande = function (x0, x1, e, c) { g.beginPath(); for (x = x0; x <= x1; x += 5) g.lineTo(x, F(x, D) - e * org * Math.sin(Math.PI * cl((x - x0) / (x1 - x0), 0, 1)) ** .3); for (x = x1; x >= x0; x -= 5) g.lineTo(x, F(x, D) + 2); g.closePath(); g.fillStyle = c; g.fill(); }; bande(0, 405, 17, mix([86, 104, 44], [14, 14, 18])); bande(500, 900, 11, mix([70, 110, 84], [44, 30, 22])); }
      if (cuit > .3) { var r = rnd(3); for (i = 0; i < 46; i++) { var gx = 12 + r() * 375, gy = F(gx, D) - 3 - r() * 9; disque(gx, gy, .9, 'rgba(210,220,255,' + .55 * cuit * r() + ')'); } }
      // pétrole et gaz : ils remontent dans la roche-réservoir et s'accumulent sous le pli
      if (cuit > 0) {
        var toit = function (x) { return F(x, prof(2)) + 3; }, rem = sm(11, 13.8, s), base = F(690, prof(2)) + 3, niv = function (h) { return base + h; };
        for (i = 0; i < 26; i++) { var px = 530 + (i * 67) % 330, u = fr(s * .3 + i * .37), y0 = F(px, D) - 6, tx = lp(px, 690 + (px - 690) * .25, u), ty = lp(y0, Math.max(toit(tx) + 8, base + 14), u); disque(tx, ty, 2.5, i % 3 ? 'rgba(20,12,8,' + .9 * cuit + ')' : 'rgba(190,235,255,' + .85 * cuit + ')'); }
        g.save(); g.beginPath(); for (x = 590; x <= 790; x += 5) g.lineTo(x, toit(x)); g.lineTo(790, YB); g.lineTo(590, YB); g.closePath(); g.clip();
        g.globalAlpha *= rem; g.fillStyle = '#120b08'; g.fillRect(590, niv(13), 200, 15 * rem); g.fillStyle = '#aee6ff'; g.fillRect(590, niv(-6), 200, 19); g.restore();
      }
      // forêt et plancton
      var viv = 1 - sm(6.2, 7.2, s);
      if (viv > 0) {
        g.save(); g.globalAlpha *= viv; for (i = 0; i < 8; i++) { x = 8 + i * 47; g.globalAlpha = viv * .45 * (1 - chute); fougere(x, fond(x) - 2, 46 + (i * 17) % 20, 0, s, i + 20); } g.globalAlpha = viv; for (i = 0; i < 8; i++) { x = 22 + i * 45; fougere(x, fond(x) + 2, 58 + (i * 23) % 34, chute, s, i); } g.restore();
        for (i = 0; i < 70; i++) { x = 470 + (i * 97) % 425; var yy = 216 + (i * 29) % 34, yf = lp(yy + 2 * Math.sin(s * 1.7 + i), fond(x) - 3, sm(4.6 + (i % 5) * .2, 6.4, s)); disque(x + 3 * Math.sin(s + i), yf, 1.9, i % 3 ? 'rgba(150,255,150,' + viv + ')' : 'rgba(255,240,170,' + viv + ')'); }
        photons(12, function (i) { return i % 2 ? [500 + (i * 61) % 360, 214] : [40 + (i * 53) % 320, 160]; }, s, sm(.5, 1.2, s) * (1 - sm(4.4, 5.2, s)));
        txt('forêts marécageuses', 300, 118, '#b6f59a', 17, 'center', 700, sm(1, 1.8, s) * (1 - sm(4.6, 5.2, s))); txt('plancton marin', 700, 192, '#b6f59a', 17, 'center', 700, sm(1, 1.8, s) * (1 - sm(4.6, 5.2, s)));
      }
      // aujourd'hui
      if (moderne > 0) {
        g.save(); g.globalAlpha *= moderne; g.fillStyle = '#4c9a46'; g.beginPath(); for (x = 0; x <= 405; x += 6) g.lineTo(x, fond(x) - 3); for (x = 405; x >= 0; x -= 6) g.lineTo(x, fond(x) + 4); g.fill();
        g.strokeStyle = '#d5dcf0'; g.lineWidth = 3; var my = fond(200); g.beginPath(); g.moveTo(180, my); g.lineTo(196, my - 62); g.lineTo(204, my - 62); g.lineTo(220, my); g.moveTo(186, my - 24); g.lineTo(214, my - 24); g.moveTo(202, my - 56); g.lineTo(252, my); g.stroke(); g.beginPath(); g.arc(200, my - 64, 9, 0, TAU); g.stroke(); g.fillStyle = '#9aa6c8'; g.fillRect(238, my - 24, 42, 25);
        g.strokeStyle = '#1b1510'; g.lineWidth = 7; g.beginPath(); g.moveTo(200, my); g.lineTo(200, F(200, D) - 4); g.stroke(); g.strokeStyle = '#ffd166'; g.lineWidth = 1.5; g.stroke();
        g.fillStyle = '#c8d2ea'; g.fillRect(656, 178, 68, 9); g.strokeStyle = '#c8d2ea'; g.lineWidth = 3.4; g.beginPath(); [664, 716].forEach(function (q) { g.moveTo(q, 186); g.lineTo(q, fond(q)); }); g.moveTo(678, 178); g.lineTo(690, 128); g.lineTo(702, 178); g.moveTo(682, 160); g.lineTo(698, 160); g.stroke(); g.fillStyle = '#ff8a5a'; g.fillRect(704, 162, 17, 16);
        g.strokeStyle = '#ffd166'; g.lineWidth = 2; g.beginPath(); g.moveTo(690, 186); g.lineTo(690, F(690, prof(2)) + 16); g.stroke(); g.restore();
        txt('charbon', 92, F(92, D) - 24, '#fff', 19, 'center', 800, moderne); fleche(604, 400, 655, F(690, prof(2)) + 25, '#fff', 2, moderne); txt('pétrole', 572, 412, '#fff', 18, 'center', 800, moderne); fleche(790, 400, 708, F(690, prof(2)) + 13, '#aee6ff', 2, moderne); txt('gaz naturel', 836, 412, '#aee6ff', 18, 'center', 800, moderne);
      }
      var pc = sm(8.6, 9.6, s) * (1 - moderne); if (pc > 0) { [70, 330, 560, 820].forEach(function (q) { fleche(q, F(q, 0) + 14, q, F(q, 0) + 14 + 46 * enf, '#ffe9c4', 3, pc); }); txt('pression et chaleur', 450, 330, '#ffd9a8', 19, 'center', 800, pc); }
      // horloge géologique
      panneau(594, 20, 286, 62, '#d9a066', 1); txt(MA > 1 ? 'il y a ' + U.fr(Math.round(MA / 5) * 5, 0) + ' millions d’années' : 'aujourd’hui', 737, 46, OR, 18, 'center', 700);
      g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(616, 60, 242, 5); g.fillStyle = OR; g.fillRect(616, 60, 242 * (1 - MA / 300), 5); disque(616 + 242 * (1 - MA / 300), 62.5, 6, '#fff');
    }

    /* ------------------------------------------------------------ 3. hydraulique */
    var TER = [[0, 400], [250, 372], [312, 340], [350, 332], [452, 334], [484, 334], [560, 306], [612, 246], [660, 196], [700, 150], [728, 112], [752, 138], [782, 150], [822, 104], [858, 150], [900, 176]];
    function ter(x) { for (var i = 1; i < TER.length; i++) if (x <= TER[i][0]) { var a = TER[i - 1], b = TER[i], u = (x - a[0]) / (b[0] - a[0]); return lp(a[1], b[1], u) + (x > 560 ? 3 * Math.sin(x / 5) : 0); } return 176; }
    var ROUTE = [[740, 150], [700, 186], [668, 214], [640, 236], [612, 262]];
    function surRoute(u) { var k = cl(u, 0, .9999) * (ROUTE.length - 1), i = Math.floor(k), f = k - i; return [lp(ROUTE[i][0], ROUTE[i + 1][0], f), lp(ROUTE[i][1], ROUTE[i + 1][1], f)]; }
    function hydraulique(s) {
      ciel(JOUR); var i, u, x, niv = lp(306, 262, sm(6, 11.5, s)), marche = sm(10.6, 11.6, s), rot = Math.max(0, s - 10.6) * 5;
      sol(function (x) { return 336 - (74 + 70 * Math.abs(Math.sin(x / 92 + .3))) * sm(300, 520, x); }, 300, W, YB, lg(0, 190, 0, 330, [[0, '#7f9fc4'], [1, '#a9c6d8']]));
      // mer et lac de retenue
      g.fillStyle = lg(0, 334, 0, YB, [[0, '#3fa7dc'], [1, '#0b3f78']]); g.beginPath(); g.moveTo(0, YB); for (x = 0; x <= 345; x += 6) g.lineTo(x, 338 + 2 * Math.sin(x / 20 + s * 2)); g.lineTo(345, YB); g.fill();
      g.fillStyle = lg(0, 250, 0, 334, [[0, '#58c3f2'], [1, '#1763a8']]); g.fillRect(478, niv, 140, 340 - niv);
      sol(ter, 0, W, YB, lg(0, 110, 0, YB, [[0, '#8c93a3'], [.35, '#6d7466'], [.6, '#4e8f48'], [.78, '#5a452f'], [1, '#2c1e14']]));
      g.save(); g.beginPath(); for (x = 690; x <= 900; x += 4) g.lineTo(x, ter(x)); g.lineTo(900, 90); g.lineTo(690, 90); g.closePath(); g.beginPath(); for (x = 696; x <= 764; x += 4) g.lineTo(x, ter(x) - 1); for (x = 764; x >= 696; x -= 4) g.lineTo(x, Math.max(ter(x), 142 + 7 * Math.sin(x / 4))); g.fillStyle = '#f5f9ff'; g.fill(); g.beginPath(); for (x = 796; x <= 852; x += 4) g.lineTo(x, ter(x) - 1); for (x = 852; x >= 796; x -= 4) g.lineTo(x, Math.max(ter(x), 138 + 7 * Math.sin(x / 4))); g.fill(); g.restore();
      [[634, 0], [652, 1], [676, 0], [690, 1], [716, 0], [742, 1], [768, 0], [796, 1], [820, 0], [846, 1], [870, 0], [888, 1]].forEach(function (q) { var x = q[0], y = 268 + (x * 37) % 26 + q[1] * 20, h = 19 + (x % 7); if (y < ter(x) + 12) y = ter(x) + 16; g.fillStyle = q[1] ? '#1f6138' : '#2b7543'; [0, 1, 2].forEach(function (k) { g.beginPath(); g.moveTo(x, y - h * (1 - k * .24)); g.lineTo(x - 4 - k * 2, y - h * (.55 - k * .24)); g.lineTo(x + 4 + k * 2, y - h * (.55 - k * .24)); g.fill(); }); });
      // torrent
      var riv = sm(5.6, 7.4, s); if (riv > 0) { g.save(); g.globalAlpha *= riv; g.strokeStyle = '#4fbdf0'; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.beginPath(); ROUTE.forEach(function (p, i) { i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.lineTo(606, niv + 2); g.stroke(); for (i = 0; i < 9; i++) { var p = surRoute(fr(s * .35 + i / 9)); disque(p[0], p[1], 2, '#eafaff'); } g.restore(); }
      // barrage, conduite, turbine, rivière aval
      poly([[456, 338], [466, 250], [482, 250], [488, 338]], lg(456, 0, 488, 0, [[0, '#aeb6c6'], [1, '#e4e9f3']]));
      g.strokeStyle = '#39415a'; g.lineWidth = 9; g.beginPath(); g.moveTo(492, 308); g.lineTo(462, 318); g.lineTo(430, 330); g.stroke(); if (marche > 0) { g.strokeStyle = '#6fd2ff'; g.lineWidth = 5; g.globalAlpha = marche; g.setLineDash([9, 7]); g.lineDashOffset = -s * 60; g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
      g.fillStyle = '#4fbdf0'; g.globalAlpha = marche; g.beginPath(); g.moveTo(414, 336); g.lineTo(330, 339); g.lineTo(330, 345); g.lineTo(414, 343); g.fill(); g.globalAlpha = 1;
      disque(424, 330, 17, '#28304a'); g.save(); g.translate(424, 330); g.rotate(-rot); g.strokeStyle = OR; g.lineWidth = 3.4; for (i = 0; i < 6; i++) { g.rotate(TAU / 6); g.beginPath(); g.moveTo(3, 0); g.quadraticCurveTo(9, 1, 12.5, 6); g.stroke(); } g.restore(); disque(424, 330, 3, '#fff');
      // ligne électrique et maisons
      g.strokeStyle = '#3a4260'; g.lineWidth = 2; g.beginPath(); g.moveTo(396, 332); g.lineTo(401, 284); g.lineTo(406, 332); g.moveTo(391, 294); g.lineTo(411, 294); g.stroke(); g.strokeStyle = marche > .5 ? OR : '#3a4260'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(424, 313); g.quadraticCurveTo(412, 304, 411, 294); g.moveTo(391, 294); g.quadraticCurveTo(376, 306, 364, 306); g.stroke();
      [[346, 24], [374, 18]].forEach(function (m, i) { var y = 333, h = m[1]; g.fillStyle = '#e8dcc6'; g.fillRect(m[0] - 10, y - h, 20, h); poly([[m[0] - 13, y - h], [m[0], y - h - 11], [m[0] + 13, y - h]], '#b5523c'); g.fillStyle = marche > .5 ? '#ffe27a' : '#47506e'; if (marche > .5) { g.shadowColor = '#ffd24a'; g.shadowBlur = 16; } g.fillRect(m[0] - 4, y - h + 6, 8, 8); g.shadowBlur = 0; });
      // évaporation
      var av = sm(1, 2, s); for (i = 0; i < 34; i++) { u = fr(s * .19 + i * .618); x = 46 + (i * 71) % 232; g.fillStyle = 'rgba(235,248,255,' + .75 * av * sm(0, .15, u) * (1 - sm(.75, 1, u)) + ')'; g.beginPath(); g.arc(x + 7 * Math.sin(s * 1.5 + i) + u * 40, 334 - u * 190, 2 + 4.5 * u, 0, TAU); g.fill(); }
      photons(9, function (i) { return [70 + (i * 61) % 215, 332]; }, s, sm(.4, 1.2, s), .5);
      // nuages : ils se forment sur la mer, sont poussés vers le relief et s'y déchargent
      [1.6, 5.4, 9.2, 13].forEach(function (d, k) {
        var z = s - d; if (z < 0) return; var for_ = sm(0, 3.2, z), dep = sm(2, 6.2, z), pl = sm(5.2, 6.2, z), fin = sm(9, 11, z), cx = lp(232, 716, dep), cy = lp(138, 66, sm(0, 5, z)); if (fin >= 1) return;
        if (pl > 0) { g.save(); g.globalAlpha *= pl * (1 - fin); for (var i = 0; i < 46; i++) { var ux = cx - 62 + (i * 37) % 128, yb = ter(cl(ux, 560, 899)), uu = fr(s * 1.3 + i * .618), y = lp(cy + 24, yb, uu); if (y > yb) continue; if (i % 3 === 0 && yb < 150) disque(ux + 2 * Math.sin(s * 3 + i), y, 1.9, '#fff'); else { g.strokeStyle = 'rgba(150,215,255,.9)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(ux, y); g.lineTo(ux - 2, y + 9); g.stroke(); } } g.restore(); }
        nuage(cx, cy, .3 + .72 * for_, for_ * (1 - fin) * .97, .25 + .55 * dep);
      });
      txt('évaporation', 306, 286, INK, 18, 'center', 700, sm(1.8, 2.6, s)); fleche(300, 262, 300, 212, '#eaf8ff', 3, sm(1.8, 2.6, s) * .9);
      txt('condensation', 372, 142, INK, 18, 'center', 700, sm(4, 4.8, s)); txt('pluie et neige', 838, 78, INK, 18, 'center', 700, sm(7.4, 8.2, s));
      txt('lac de retenue', 548, 240, '#c4ecff', 16, 'center', 700, sm(9.4, 10.2, s)); txt('turbine', 430, 372, OR, 17, 'center', 700, marche);
      var ep = sm(10.8, 11.8, s); if (ep > 0) { fleche(642, 334, 642, 268, OR, 3, ep); fleche(642, 268, 642, 334, OR, 3, ep); txt('hauteur d’eau :', 656, 300, OR, 16, 'left', 700, ep); txt('énergie potentielle', 656, 320, OR, 16, 'left', 700, ep); }
    }

    /* ------------------------------------------------------------ 4. éolien */
    function cote(x) { return 334 + Math.max(0, 430 - x) * .85 - 26 * sm(430, 520, x) - 6 * Math.sin(x / 70) * sm(520, 600, x); }
    function eolienne(x, y, h, a) {
      g.fillStyle = lg(x - 4, 0, x + 4, 0, [[0, '#f4f7ff'], [1, '#aeb9d2']]); g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x - 1.8, y - h); g.lineTo(x + 1.8, y - h); g.lineTo(x + 4, y); g.fill();
      g.save(); g.translate(x, y - h); g.rotate(a); for (var i = 0; i < 3; i++) { g.rotate(TAU / 3); g.fillStyle = '#fbfdff'; g.beginPath(); g.moveTo(-2, 0); g.quadraticCurveTo(-6, -h * .2, 0, -h * .62); g.quadraticCurveTo(3, -h * .25, 2, 0); g.fill(); } g.restore(); disque(x, y - h, 3.6, '#d5dcf0');
    }
    /** boucle de la brise de mer : q de 0 à 1 ; au ras du sol de la mer vers la terre, puis montée, retour en altitude et descente */
    function boucle(q, e) { var xg = 190 - e, xd = 716 + e, yh = 128 - e * .5, yb = 288 + e * .5, r = 60, a = xd - xg - 2 * r, b = yb - yh - 2 * r, c = Math.PI * r / 2, P = 2 * a + 2 * b + 4 * c, d = fr(q) * P;
      if (d < a) return [xg + r + d, yb]; d -= a; if (d < c) { var t = d / r; return [xd - r + r * Math.sin(t), yb - r + r * Math.cos(t)]; } d -= c; if (d < b) return [xd, yb - r - d]; d -= b; if (d < c) { t = d / r; return [xd - r + r * Math.cos(t), yh + r - r * Math.sin(t)]; } d -= c; if (d < a) return [xd - r - d, yh]; d -= a; if (d < c) { t = d / r; return [xg + r - r * Math.sin(t), yh + r - r * Math.cos(t)]; } d -= c; if (d < b) return [xg, yh + r + d]; d -= b; t = d / r; return [xg + r - r * Math.cos(t), yb - r + r * Math.sin(t)]; }
    function thermo(x, y, v, c, a) { g.save(); g.globalAlpha *= a; g.fillStyle = 'rgba(8,12,38,.8)'; g.beginPath(); g.roundRect(x - 9, y - 62, 18, 62, 9); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.stroke(); disque(x, y, 11, c); g.strokeStyle = '#fff'; g.beginPath(); g.arc(x, y, 11.5, 0, TAU); g.stroke(); g.fillStyle = c; g.fillRect(x - 3.5, y - 6 - 46 * v, 7, 46 * v); g.restore(); }
    function eolien(s) {
      ciel(JOUR); var i, x, ch = sm(1.6, 4.4, s), mo = sm(4.6, 6, s), ve = sm(8.4, 9.8, s);
      g.fillStyle = lg(0, 334, 0, YB, [[0, '#3fa7dc'], [1, '#0b3f78']]); g.beginPath(); g.moveTo(0, YB); for (x = 0; x <= 470; x += 6) g.lineTo(x, 337 + (1.6 + 1.6 * ve) * Math.sin(x / 20 - s * 2)); g.lineTo(470, YB); g.fill();
      sol(cote, 318, W, YB, lg(0, 300, 0, YB, [[0, '#d8bd6a'], [.14, '#a98444'], [1, '#4b341e']]));
      // échauffement inégal
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalCompositeOperation = 'source-over'; g.fillStyle = rd(700, 330, 260, [[0, 'rgba(255,92,40,' + .62 * ch + ')'], [.5, 'rgba(255,110,50,' + .26 * ch + ')'], [1, 'rgba(255,120,60,0)']]); g.fillRect(430, 90, 470, YB - 90); g.restore();
      photons(14, function (i) { return i % 2 ? [540 + (i * 53) % 330, 306] : [60 + (i * 47) % 330, 332]; }, s, sm(.3, 1, s) * (1 - .55 * mo), .5);
      thermo(118, 398, .36, '#5cc8ff', ch); txt('mer : plus fraîche', 140, 394, '#bfe9ff', 17, 'left', 700, ch); thermo(560, 398, .36 + .5 * ch, '#ff6a4a', ch); txt('terre : plus chaude', 582, 394, '#ffd0b8', 17, 'left', 700, ch);
      // air chaud qui monte
      for (i = 0; i < 3; i++) { x = 660 + i * 56; g.save(); g.globalAlpha *= mo * (1 - .5 * ve); g.strokeStyle = '#ff8a5a'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); for (var k = 0; k <= 20; k++) { var y = 288 - k * 5.6; g.lineTo(x + 6 * Math.sin(k * .62 - s * 4 + i), y); } g.stroke(); g.restore(); fleche(x, 182, x, 164, '#ff8a5a', 4, mo * (1 - .5 * ve)); }
      // circulation
      if (ve > 0) for (i = 0; i < 170; i++) { var e = ((i * 7) % 11 - 5) * 4.4, q = fr(i * .618034 + s * .075), p = boucle(q, e), p0 = boucle(q - .014, e), t = sm(560, 760, p[0]) * sm(100, 190, p[1]) ; g.strokeStyle = U.rgb([lp(150, 255, t), lp(225, 150, t), lp(255, 90, t)], .85 * ve); g.lineWidth = 2.8; g.lineCap = 'round'; g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p[0], p[1]); g.stroke(); }
      var rot = Math.max(0, s - 8.8); rot = rot * rot / (rot + 2) * 3.4; eolienne(486, cote(486) + 2, 104, rot); eolienne(556, cote(556) + 2, 118, rot * .92 + 1); eolienne(394, 340, 96, rot * 1.05 + 2);
      // pressions
      var pr = sm(6, 7, s); [[210, 262, 'haute pression', '#5cc8ff', '+'], [770, 262, 'basse pression', '#ff9a6a', '−']].forEach(function (z) { g.save(); g.globalAlpha *= pr; disque(z[0], z[1], 21, 'rgba(8,12,38,.85)'); g.strokeStyle = z[3]; g.lineWidth = 3; g.beginPath(); g.arc(z[0], z[1], 21, 0, TAU); g.stroke(); g.restore(); txt(z[4], z[0], z[1] + 9, z[3], 30, 'center', 800, pr); txt(z[2], z[0], z[1] - 32, INK, 17, 'center', 700, pr); });
      if (ve > 0) { fleche(246, 306, 350, 306, OR, 5, ve); txt('vent', 298, 292, OR, 22, 'center', 800, ve); }
      txt('air chaud, moins dense', 716, 132, '#ffc3a2', 17, 'center', 700, mo * (1 - ve));
    }

    /* ------------------------------------------------------------ bilan */
    function bilan(s) {
      espace(s); var L = [['Biomasse', 'photosynthèse', '#8be36b'], ['Énergies fossiles', 'biomasse enfouie et transformée', '#d9a066'], ['Énergie hydraulique', 'cycle de l’eau', '#5cc8ff'], ['Énergie éolienne', 'écarts de température et de pression', '#7ef0de']];
      L.forEach(function (c, i) {
        var a = sm(1 + i * .8, 1.8 + i * .8, s), y = 34 + i * 76, k, n = 15; if (a <= 0) return;
        g.save(); g.strokeStyle = 'rgba(255,209,102,' + .35 * a + ')'; g.lineWidth = 3; g.beginPath(); g.moveTo(300, 186); g.bezierCurveTo(380, 186, 380, y + 30, 462, y + 30); g.stroke();
        for (k = 0; k < n; k++) { var u = fr(s * .3 + k / n), v = 1 - u, x = v * v * v * 300 + 3 * v * v * u * 380 + 3 * v * u * u * 380 + u * u * u * 462, yy = (v * v * v + 3 * v * v * u) * 186 + (3 * v * u * u + u * u * u) * (y + 30); g.shadowColor = '#ffb52e'; g.shadowBlur = 8; disque(x, yy, 2.6, 'rgba(255,226,138,' + a * Math.sin(Math.PI * u) + ')'); } g.restore();
        panneau(466, y, 404, 62, c[2], a); txt(c[0], 486, y + 27, c[2], 20, 'left', 800, a); txt(c[1], 486, y + 49, INK, 16, 'left', 500, a);
      });
      var z = sm(5.4, 6.4, s); txt('Non issues du rayonnement solaire : nucléaire, géothermie, marées', 450, 376, '#ffb3c8', 18, 'center', 700, z);
    }

    /* ------------------------------------------------------------ montage : durée, sous-titres */
    CH = [
      { f: intro, d: 4.4, n: '', c: [] },
      { f: biomasse, d: 16.5, n: 'Biomasse', c: [[0, 'La lumière du Soleil arrive sur les feuilles.'], [3.6, 'Photosynthèse : avec cette lumière, du CO₂ et de l’eau, la plante fabrique sa propre matière.'], [9.6, 'L’énergie lumineuse est stockée sous forme d’énergie chimique : c’est la biomasse.']] },
      { f: fossiles, d: 19.5, n: 'Énergies fossiles', c: [[0, 'Il y a des centaines de millions d’années, forêts et plancton captaient déjà l’énergie du Soleil.'], [4.8, 'Une petite partie de cette biomasse est enfouie sous des sédiments avant d’être entièrement décomposée.'], [9, 'Sous l’effet de la chaleur et de la pression, les végétaux donnent du charbon, et le plancton du pétrole et du gaz.'], [14.4, 'Brûler une énergie fossile, c’est libérer de l’énergie solaire captée il y a des millions d’années.']] },
      { f: hydraulique, d: 17.5, n: 'Énergie hydraulique', c: [[0, 'L’énergie du Soleil fait s’évaporer l’eau des océans.'], [4.2, 'La vapeur monte, se condense en nuages, puis l’eau retombe sur les reliefs.'], [10.4, 'L’eau retenue en hauteur possède une énergie potentielle, que le barrage convertit en énergie électrique.']] },
      { f: eolien, d: 17.5, n: 'Énergie éolienne', c: [[0, 'Le Soleil chauffe inégalement la surface de la Terre : ici, au bord de la mer, en journée.'], [4.6, 'Au-dessus de la terre, l’air chaud, moins dense, monte : la pression y devient plus faible au niveau du sol.'], [8.8, 'L’air se déplace des hautes pressions vers les basses pressions : c’est le vent, qui fait tourner les éoliennes.']] },
      { f: bilan, d: 10.5, n: '', c: [[0, 'Toutes ces énergies sont de l’énergie solaire transformée.']] }
    ];
    var FIN = 0; CH.forEach(function (c) { c.t0 = FIN; FIN += c.d; });
    function bande(s, c) {
      g.fillStyle = '#070a22'; g.fillRect(0, YB, W, H - YB); var k = -1; c.c.forEach(function (q, i) { if (s >= q[0]) k = i; });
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
        if (c.n) { var at = sm(.3, 1, s); g.save(); g.globalAlpha = at; txt(c.n, 160, 36, '#fff', 23, 'left', 800); g.restore(); }
        g.restore(); bande(s, c); g.restore();
      }
    };
  });
})();
