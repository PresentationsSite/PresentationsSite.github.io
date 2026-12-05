/* Terre — « Et le mètre dans tout ça ? » : triangulation, loi des sinus et longueur du méridien */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, TAU = U.TAU, D2R = U.D2R;
  var INK = '#eef1ff', MUT = '#a9b2d6', GOLD = '#ffd166', BLUE = '#5cc8ff', ROSE = '#ff6fb5', MINT = '#38f0c4', VIOL = '#a794ff';
  function txt(g, s, x, y, col, size, al, w, halo, hw) { return U.rich(g, s, x, y, col || INK, size || 16, al || 'left', w || 400, halo, hw); }
  function tw(g, s, size, wt) { g.font = (wt || 600) + ' ' + size + 'px Outfit, sans-serif'; return g.measureText(s).width; }
  function pill(g, s, x, y, col, size, al, wt) {
    size = size || 14; var w = tw(g, s, size, wt || 600) + 18, h = size + 11, x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x;
    g.save(); g.fillStyle = 'rgba(8,12,40,.78)'; g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1; g.beginPath(); g.roundRect(x0, y - h / 2, w, h, h / 2); g.fill(); g.stroke(); g.restore();
    txt(g, s, x0 + 9, y + size * .35, col || '#fff', size, 'left', wt || 600);
  }
  function panel(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r || 16); }
  function fk(v, d) { return U.fr(v, d == null ? 1 : d); }

  /* Réseau de sommets (km, x vers l'est, y vers le nord) : base P0P1 puis une chaîne de triangles (P[k-2], P[k-1], P[k]) */
  var P = [[0, 0], [11.84, 0], [-3, 16], [12, 28], [-3, 45], [13, 58], [1, 76]];
  var NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function len(v) { return Math.hypot(v[0], v[1]); }
  function angleAt(a, b, c) { var u = sub(b, a), v = sub(c, a); return Math.acos(U.clamp((u[0] * v[0] + u[1] * v[1]) / (len(u) * len(v)), -1, 1)); }
  var TRI = [];
  for (var k = 2; k < P.length; k++) TRI.push({ k: k, A: angleAt(P[k - 2], P[k - 1], P[k]), B: angleAt(P[k - 1], P[k - 2], P[k]) });
  var LAT1 = 51.0357, LAT2 = 41.3622, DLAT = LAT1 - LAT2, ARC = 1075; // Dunkerque, Barcelone (Montjuïc) ; arc en km

  S.register('triangulation', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var step = 1, kc = 2, hold = 0, t0 = 0, tNow = 0;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: '1', label: '① La base' }, { id: '2', label: '② Les angles' }, { id: '3', label: '③ Loi des sinus' }, { id: '4', label: '④ Proche en proche' }, { id: '5', label: '⑤ Projection' }, { id: '6', label: '⑥ Le méridien' }], {
      value: '1', color: BLUE, onchange: function (id) { step = +id; kc = 2; hold = 0; t0 = tNow; }
    });
    var read = UI.readout(root);
    var KX = 4.3, X0 = 100, Y0 = 380;
    function mx(p) { return X0 + p[0] * KX; }
    function my(p) { return Y0 - p[1] * KX; }
    var hills = []; (function () { var sd = 5; function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } for (var i = 0; i < 16; i++) hills.push([20 + r() * 220, 40 + r() * 340, 14 + r() * 26]); })();

    function drawMap(nBuilt, cur, full, hi) {
      g.fillStyle = 'rgba(8,16,44,.7)'; panel(g, 0, 0, 262, Hh, 18); g.fill();
      g.save(); panel(g, 0, 0, 262, Hh, 18); g.clip();
      var tg = g.createLinearGradient(0, 0, 0, Hh); tg.addColorStop(0, '#1a3d3a'); tg.addColorStop(1, '#2a4a2c'); g.fillStyle = tg; g.fillRect(0, 0, 262, Hh);
      hills.forEach(function (h) { var hg = g.createRadialGradient(h[0] - h[2] * .2, h[1] - h[2] * .3, 2, h[0], h[1], h[2]); hg.addColorStop(0, 'rgba(160,200,120,.35)'); hg.addColorStop(1, 'rgba(60,110,70,0)'); g.fillStyle = hg; g.beginPath(); g.arc(h[0], h[1], h[2], 0, TAU); g.fill(); });
      g.strokeStyle = 'rgba(255,255,255,.4)'; g.setLineDash([6, 6]); g.lineWidth = 1.4; g.beginPath(); g.moveTo(mx([4, 0]), 396); g.lineTo(mx([4, 0]), 34); g.stroke(); g.setLineDash([]);
      txt(g, 'N ↑', mx([4, 0]) + 6, 46, 'rgba(255,255,255,.8)', 13, 'left', 700);
      txt(g, 'méridien', 252, 392, 'rgba(255,255,255,.6)', 12, 'right', 500);
      var nb = Math.max(0, nBuilt), i, j;
      for (i = 2; i < nb + 2 && i < P.length; i++) {
        g.beginPath(); g.moveTo(mx(P[i - 2]), my(P[i - 2])); g.lineTo(mx(P[i - 1]), my(P[i - 1])); g.lineTo(mx(P[i]), my(P[i])); g.closePath();
        g.fillStyle = i - 2 === cur ? 'rgba(255,209,102,.34)' : 'rgba(92,200,255,.16)'; g.fill();
      }
      g.strokeStyle = 'rgba(255,255,255,.78)'; g.lineWidth = 1.4; g.lineJoin = 'round';
      for (i = 0; i < nb + 2 && i < P.length; i++) for (j = Math.max(0, i - 2); j < i; j++) { g.beginPath(); g.moveTo(mx(P[j]), my(P[j])); g.lineTo(mx(P[i]), my(P[i])); g.stroke(); }
      // base courante (or) : mesurée au début, puis un côté calculé
      var e0 = cur >= 0 ? P[TRI[cur].k - 2] : P[0], e1 = cur >= 0 ? P[TRI[cur].k - 1] : P[1];
      g.save(); g.shadowColor = GOLD; g.shadowBlur = 12; g.strokeStyle = GOLD; g.lineWidth = 4.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(mx(e0), my(e0)); g.lineTo(mx(e1), my(e1)); g.stroke(); g.restore();
      for (var i2 = 0; i2 < P.length; i2++) {
        if (i2 > nb + 1) break;
        var x = mx(P[i2]), y = my(P[i2]);
        g.fillStyle = '#fff'; g.strokeStyle = '#0a1230'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y - 7); g.lineTo(x + 6, y + 4); g.lineTo(x - 6, y + 4); g.closePath(); g.fill(); g.stroke();
        txt(g, NAMES[i2], x + (i2 % 2 ? 11 : -11), y + 5 - (i2 > 1 ? 4 : 0), '#fff', 14, i2 % 2 ? 'left' : 'right', 700, 'rgba(8,16,44,.9)');
      }
      if (hi > 0) { // chemin A-C-E-G dont on projette les côtés sur le méridien
        var PATH = [0, 2, 4, 6];
        g.save(); g.strokeStyle = MINT; g.lineWidth = 3.4; g.lineCap = 'round'; g.lineJoin = 'round'; g.shadowColor = MINT; g.shadowBlur = 8;
        for (var q = 0; q < Math.min(hi, 3); q++) { var a1 = P[PATH[q]], b1 = P[PATH[q + 1]]; g.beginPath(); g.moveTo(mx(a1), my(a1)); g.lineTo(mx(b1), my(b1)); g.stroke(); }
        g.restore();
        g.strokeStyle = 'rgba(56,240,196,.55)'; g.lineWidth = 1.2; g.setLineDash([3, 4]);
        for (var q2 = 1; q2 <= Math.min(hi, 3); q2++) { var v = P[PATH[q2]]; g.beginPath(); g.moveTo(mx(v), my(v)); g.lineTo(mx([4, 0]), my(v)); g.stroke(); }
        g.setLineDash([]);
      }
      if (full) { // flèche « arc de méridien »
        var ya = my(P[0]), yg = my(P[6]), ax = 22;
        g.strokeStyle = MINT; g.fillStyle = MINT; g.lineWidth = 2.4; g.beginPath(); g.moveTo(ax, ya); g.lineTo(ax, yg); g.stroke();
        g.beginPath(); g.moveTo(ax, yg - 4); g.lineTo(ax - 6, yg + 8); g.lineTo(ax + 6, yg + 8); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(ax, ya + 4); g.lineTo(ax - 6, ya - 8); g.lineTo(ax + 6, ya - 8); g.closePath(); g.fill();
        g.save(); g.translate(ax + 2, (ya + yg) / 2); g.rotate(-Math.PI / 2); pill(g, 'arc de méridien', 0, -13, MINT, 12, 'center', 700); g.restore();
      }
      txt(g, 'le réseau de triangles', 131, 24, MUT, 14, 'center', 600);
      txt(g, 'schéma : le vrai réseau compte', 131, 414, 'rgba(255,255,255,.6)', 11, 'center', 400); txt(g, 'plus de 100 triangles', 131, 428, 'rgba(255,255,255,.6)', 11, 'center', 400);
      g.restore();
    }

    /** arc d'angle au sommet p entre les côtés vers q1 et q2 (coordonnées écran) */
    function angArc(p, q1, q2, col, rr) {
      var a0 = Math.atan2(q1[1] - p[1], q1[0] - p[0]), a1 = Math.atan2(q2[1] - p[1], q2[0] - p[0]), da = a1 - a0;
      while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU;
      g.strokeStyle = col; g.lineWidth = 3.2; g.beginPath(); g.arc(p[0], p[1], rr, a0, a0 + da, da < 0); g.stroke();
    }
    /** étiquette de sommet : nom en blanc, valeur de l'angle en couleur, sur fond sombre */
    function vertexLabel(name, val, col, x, y) {
      var f = 15, w1 = tw(g, name, f, 800), w2 = val ? tw(g, ' = ' + val, f, 800) : 0, w = w1 + w2 + 20, h = f + 12;
      g.save(); g.fillStyle = 'rgba(6,10,34,.92)'; g.strokeStyle = val ? col : 'rgba(255,255,255,.25)'; g.lineWidth = val ? 1.6 : 1; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.stroke(); g.restore();
      txt(g, name, x - w / 2 + 10, y + f * .35, '#fff', f, 'left', 800);
      if (val) txt(g, ' = ' + val, x - w / 2 + 10 + w1, y + f * .35, col, f, 'left', 800);
    }

    /** triangle numéro idx de la chaîne, dans la même disposition que sur la carte (nord en haut) */
    function drawTri(idx, showAngles, showSides) {
      var T = TRI[idx], k = T.k, V = [P[k - 2], P[k - 1], P[k]];
      var minx = Math.min(V[0][0], V[1][0], V[2][0]), maxx = Math.max(V[0][0], V[1][0], V[2][0]), miny = Math.min(V[0][1], V[1][1], V[2][1]), maxy = Math.max(V[0][1], V[1][1], V[2][1]);
      var sc = Math.min(300 / (maxx - minx), 150 / (maxy - miny)), ox = 587 - (minx + maxx) / 2 * sc, oy = 196 + (miny + maxy) / 2 * sc;
      var Q = V.map(function (p) { return [ox + p[0] * sc, oy - p[1] * sc]; });
      var cen = [(Q[0][0] + Q[1][0] + Q[2][0]) / 3, (Q[0][1] + Q[1][1] + Q[2][1]) / 3];
      g.fillStyle = 'rgba(255,209,102,.11)'; g.beginPath(); g.moveTo(Q[0][0], Q[0][1]); g.lineTo(Q[1][0], Q[1][1]); g.lineTo(Q[2][0], Q[2][1]); g.closePath(); g.fill();
      g.lineJoin = 'round'; g.lineCap = 'round';
      g.strokeStyle = 'rgba(255,255,255,.88)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(Q[0][0], Q[0][1]); g.lineTo(Q[2][0], Q[2][1]); g.lineTo(Q[1][0], Q[1][1]); g.stroke();
      g.strokeStyle = GOLD; g.lineWidth = 4; g.beginPath(); g.moveTo(Q[0][0], Q[0][1]); g.lineTo(Q[1][0], Q[1][1]); g.stroke();
      var L = [len(sub(V[1], V[0])), len(sub(V[2], V[0])), len(sub(V[2], V[1]))];
      if (showAngles) {
        angArc(Q[0], Q[1], Q[2], ROSE, 30); angArc(Q[1], Q[0], Q[2], ROSE, 30);
        angArc(Q[2], Q[0], Q[1], MINT, 26);
      }
      var nm = [NAMES[k - 2], NAMES[k - 1], NAMES[k]], vals = [T.A, T.B, Math.PI - T.A - T.B], cols = [ROSE, ROSE, MINT];
      Q.forEach(function (q, i) {
        g.fillStyle = '#fff'; g.beginPath(); g.arc(q[0], q[1], 5, 0, TAU); g.fill();
        var dx = q[0] - cen[0], dy = q[1] - cen[1], dl = Math.hypot(dx, dy) || 1, off = showAngles ? 46 : 24;
        vertexLabel(nm[i], showAngles ? fk(vals[i] / D2R, 1) + '°' : '', cols[i], q[0] + dx / dl * off * (Math.abs(dx / dl) > .4 ? 1.3 : .8), q[1] + dy / dl * (showAngles ? 26 : 24));
      });
      if (showSides) {
        var sd = [[0, 1, L[0], GOLD], [0, 2, L[1], '#fff'], [1, 2, L[2], '#fff']];
        sd.forEach(function (s2) {
          var a = Q[s2[0]], b = Q[s2[1]], mxp = (a[0] + b[0]) / 2, myp = (a[1] + b[1]) / 2, dx = mxp - cen[0], dy = myp - cen[1], dl = Math.hypot(dx, dy) || 1;
          pill(g, fk(s2[2], s2[2] < 20 ? 2 : 1) + ' km', mxp + dx / dl * 30, myp + dy / dl * 20, s2[3], 14, 'center', 700);
        });
      }
      return { A: T.A, B: T.B, C: Math.PI - T.A - T.B, L: L[0], ac: L[1], bc: L[2], nm: nm };
    }

    function card(x, y, w, h, col) { g.fillStyle = 'rgba(255,255,255,.05)'; panel(g, x, y, w, h, 12); g.fill(); g.fillStyle = col; panel(g, x, y + 6, 4, h - 12, 2); g.fill(); }

    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        tNow = t; g.clearRect(0, 0, W, Hh);
        var nTri = TRI.length, lastK = P.length - 1, nBuilt = 0, cur = -1;
        if (step === 4) {
          hold += dt;
          if (kc < lastK) { if (hold > 1.6) { hold = 0; kc++; } } else if (hold > 6) { hold = 0; kc = 2; }
        }
        if (step === 1) nBuilt = 0; else if (step <= 3) { nBuilt = 1; cur = 0; } else if (step === 4) { nBuilt = kc - 1; cur = kc - 2; } else { nBuilt = nTri; cur = -1; }
        var el5 = tNow - t0, hiN = step === 5 ? (el5 > .2 ? 1 : 0) + (el5 > 1.8 ? 1 : 0) + (el5 > 3.4 ? 1 : 0) : 0;
        drawMap(nBuilt, cur, step === 6, hiN);
        g.fillStyle = 'rgba(8,12,40,.55)'; panel(g, 274, 0, 626, Hh, 18); g.fill();
        var tt = ['① Une seule vraie mesure : la base', '② On ne mesure plus que des angles', '③ La loi des sinus donne les longueurs', '④ Chaque côté calculé sert de base au triangle suivant', '⑤ On projette les côtés sur le méridien', '⑥ Du réseau de triangles au méridien entier'][step - 1];
        txt(g, tt, 587, 28, step >= 5 ? MINT : GOLD, 17, 'center', 700);
        if (step === 1) {
          var bx0 = 320, bx1 = 850, by = 150;
          g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1; g.beginPath(); g.moveTo(bx0, by + 30); g.lineTo(bx1, by + 30); g.stroke();
          var nr = 11, rw = (bx1 - bx0) / nr, adv = (t * .8) % nr;
          for (var i = 0; i < nr; i++) {
            if (i >= Math.floor(adv) + 1) continue;
            g.fillStyle = i % 2 ? '#e9dcb8' : '#f6e8c6'; g.strokeStyle = '#4a3a1a'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(bx0 + i * rw + 1, by - 7, rw - 2, 14, 3); g.fill(); g.stroke();
          }
          g.fillStyle = '#fff'; g.beginPath(); g.arc(bx0, by, 7, 0, TAU); g.fill(); g.beginPath(); g.arc(bx1, by, 7, 0, TAU); g.fill();
          pill(g, 'A', bx0, by - 30, '#fff', 15, 'center', 700); pill(g, 'B', bx1, by - 30, '#fff', 15, 'center', 700);
          pill(g, 'AB = 11 840 m', (bx0 + bx1) / 2, by + 60, GOLD, 20, 'center', 800);
          txt(g, 'La base de Melun à Lieusaint : posée sur un terrain plat, mesurée', 587, 270, INK, 16, 'center', 500);
          txt(g, 'à la règle, en plusieurs jours, avec un soin extrême.', 587, 294, INK, 16, 'center', 500);
          txt(g, 'C’est la seule distance mesurée directement.', 587, 334, GOLD, 17, 'center', 700);
          txt(g, 'Toutes les autres longueurs du réseau en découlent : elle doit être très précise.', 587, 366, MUT, 15, 'center', 500);
          read.innerHTML = 'Mesurer à la chaîne les 1 000 km d’un méridien à travers montagnes, forêts et rivières est impossible. On mesure <b>une seule base</b>, sur un terrain plat, avec une précision extrême.';
        } else if (step <= 4) {
          var idx = step === 4 ? kc - 2 : 0, done = step === 4 && kc >= lastK;
          var show = drawTri(idx, step >= 2, step >= 3);
          var nm = show.nm, base = nm[0] + nm[1], s1 = nm[0] + nm[2], s2 = nm[1] + nm[2], l1, l2, l3;
          if (step === 2) {
            l1 = 'Angles mesurés (théodolite) : ' + nm[0] + ' = ' + fk(show.A / D2R, 2) + '°  et  ' + nm[1] + ' = ' + fk(show.B / D2R, 2) + '°';
            l2 = 'Troisième angle sans mesure : ' + nm[2] + ' = 180° − ' + nm[0] + ' − ' + nm[1] + ' = ' + fk(show.C / D2R, 2) + '°';
            l3 = 'Les longueurs ' + s1 + ' et ' + s2 + ' sont encore inconnues…';
          } else {
            l1 = base + ' / sin ' + nm[2] + '  =  ' + s1 + ' / sin ' + nm[1] + '  =  ' + s2 + ' / sin ' + nm[0];
            l2 = s1 + ' = ' + base + ' × sin ' + nm[1] + ' / sin ' + nm[2] + ' = ' + fk(show.L, 2) + ' × sin ' + fk(show.B / D2R, 1) + '° / sin ' + fk(show.C / D2R, 1) + '° = ' + fk(show.ac, 2) + ' km';
            l3 = s2 + ' = ' + base + ' × sin ' + nm[0] + ' / sin ' + nm[2] + ' = ' + fk(show.bc, 2) + ' km';
          }
          txt(g, l1, 587, 342, INK, 15, 'center', 600); txt(g, l2, 587, 370, GOLD, 15, 'center', 700); txt(g, l3, 587, 398, step >= 3 ? GOLD : MUT, 15, 'center', 700);
          if (step === 4) {
            pill(g, 'triangle ' + (idx + 1) + ' / ' + nTri + (idx > 0 ? ' — sa base ' + base + ' est un côté calculé juste avant' : ' — base mesurée'), 587, 54, MUT, 13, 'center', 500);
            if (done) pill(g, 'Dunkerque–Barcelone : ≈ 115 triangles, arc de ≈ 1 075 km', 587, 424, MINT, 13, 'center', 600);
          }
          read.innerHTML = step === 2 ? 'On mesure seulement <b>les angles aux deux extrémités de la base</b> (visées sur des signaux, des clochers, des sommets). Le troisième angle se déduit : la somme vaut 180°.'
            : step === 3 ? 'La <b>loi des sinus</b> : dans un triangle, <b>chaque côté est proportionnel au sinus de l’angle opposé</b>. Connaissant un côté et les angles, on calcule les deux autres côtés.'
            : 'Chaque côté calculé devient la base du triangle suivant : <b>aucune autre distance n’est mesurée</b> (une seconde base, à Perpignan, sert de vérification).';
        } else if (step === 5) {
          /* ---- ⑤ chaque côté calculé est projeté sur la direction nord-sud : on additionne des morceaux de méridien ---- */
          var el = t - t0, PATH5 = [0, 2, 4, 6], sum = 0, rows = [];
          for (var q5 = 0; q5 < 3; q5++) {
            var va = P[PATH5[q5]], vb = P[PATH5[q5 + 1]], dv = sub(vb, va), Ls = len(dv), th = Math.acos(dv[1] / Ls); sum += dv[1];
            rows.push({ nm: NAMES[PATH5[q5]] + NAMES[PATH5[q5 + 1]], L: Ls, th: th, dy: dv[1], tx: dv[0] });
          }
          rows.forEach(function (r, i5) {
            var a = U.clamp((el - [0.2, 1.8, 3.4][i5]) / .5, 0, 1); if (a <= 0) return;
            g.save(); g.globalAlpha = a; var yy = 52 + i5 * 92 + (1 - a) * 10, x0 = 300;
            card(x0, yy, 574, 82, MINT);
            // petit schéma : côté (blanc), son projeté sur le méridien (menthe), angle avec le nord
            var bx = x0 + 52, by = yy + 74, hh = 62, ex = bx + Math.sign(r.tx || 1) * hh * Math.tan(r.th) * 2.2, ey = by - hh;
            g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.2; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by - hh - 6); g.stroke(); g.setLineDash([]);
            g.strokeStyle = MINT; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx - 10, by); g.lineTo(bx - 10, ey); g.stroke();
            g.strokeStyle = '#fff'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, ey); g.stroke();
            g.strokeStyle = ROSE; g.lineWidth = 2; g.beginPath(); g.arc(bx, by, 26, -Math.PI / 2, -Math.PI / 2 + Math.sign(r.tx || 1) * r.th * 2.2, r.tx < 0); g.stroke();
            txt(g, r.nm + ' = ' + fk(r.L, 2) + ' km', x0 + 100, yy + 26, '#fff', 16, 'left', 800);
            txt(g, 'angle avec le nord : θ = ' + fk(r.th / D2R, 1) + '°', x0 + 100, yy + 48, ROSE, 14, 'left', 600);
            txt(g, 'morceau de méridien : ' + r.nm + ' × cos θ = ' + fk(r.dy, 2) + ' km', x0 + 100, yy + 70, MINT, 15, 'left', 800);
            g.restore();
          });
          var aS = U.clamp((el - 5.0) / .6, 0, 1);
          if (aS > 0) { g.save(); g.globalAlpha = aS; pill(g, fk(rows[0].dy, 2) + ' + ' + fk(rows[1].dy, 2) + ' + ' + fk(rows[2].dy, 2) + ' = ' + fk(sum, 1) + ' km  →  l’arc de méridien AG', 587, 342, MINT, 17, 'center', 800); g.restore(); }
          var aN = U.clamp((el - 6.2) / .6, 0, 1);
          if (aN > 0) { g.save(); g.globalAlpha = aN; txt(g, 'Un seul azimut est mesuré (visée astronomique) : les angles donnent', 587, 384, MUT, 14, 'center', 500); txt(g, 'ensuite l’orientation de tous les autres côtés par rapport au nord.', 587, 406, MUT, 14, 'center', 500); g.restore(); }
          read.innerHTML = 'Les côtés calculés ne sont pas les morceaux du méridien : on <b>projette chaque côté sur la direction nord-sud</b> (longueur × cos de l’angle avec le nord) et on <b>additionne</b> ces morceaux pour obtenir la longueur de l’arc.';
        } else {
          /* ---- ⑥ du réseau au méridien : quart de cercle + règle de trois ---- */
          var el = t - t0, O = [348, 318], R = 185;
          function PL(phi, r2) { return [O[0] + (r2 || R) * Math.cos(phi * D2R), O[1] - (r2 || R) * Math.sin(phi * D2R)]; }
          // axes
          g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(O[0], O[1]); g.lineTo(O[0] + R + 14, O[1]); g.moveTo(O[0], O[1]); g.lineTo(O[0], O[1] - R - 14); g.stroke();
          g.strokeStyle = BLUE; g.lineWidth = 3; g.beginPath(); g.arc(O[0], O[1], R, -Math.PI / 2, 0); g.stroke();
          g.fillStyle = '#fff'; g.beginPath(); g.arc(O[0], O[1], 4, 0, TAU); g.fill();
          pill(g, 'centre de la Terre', O[0] - 6, O[1] + 22, '#fff', 12, 'left', 600); pill(g, 'pôle Nord', O[0] - 10, O[1] - R + 2, '#fff', 12, 'right', 600); pill(g, 'équateur', O[0] + R + 16, O[1] + 20, '#fff', 12, 'right', 600);
          var p1 = PL(LAT1), p2 = PL(LAT2);
          if (el > .2) {
            var pa = Math.min(1, el / 1.2);
            g.fillStyle = 'rgba(255,209,102,' + (.22 * pa) + ')'; g.beginPath(); g.moveTo(O[0], O[1]); g.arc(O[0], O[1], R, -LAT1 * D2R, -LAT2 * D2R); g.closePath(); g.fill();
            g.strokeStyle = GOLD; g.lineWidth = 3; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(O[0], O[1]); g.lineTo(p1[0], p1[1]); g.moveTo(O[0], O[1]); g.lineTo(p2[0], p2[1]); g.stroke(); g.setLineDash([]);
            g.save(); g.shadowColor = GOLD; g.shadowBlur = 14; g.strokeStyle = GOLD; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(O[0], O[1], R, -LAT1 * D2R, -LAT2 * D2R); g.stroke(); g.restore();
            [[p1, 'Dunkerque', -26], [p2, 'Barcelone', 28]].forEach(function (q) { g.fillStyle = '#fff'; g.beginPath(); g.arc(q[0][0], q[0][1], 5, 0, TAU); g.fill(); pill(g, q[1] + (q[2] < 0 ? ' 51,04° N' : ' 41,37° N'), q[0][0] + 22, q[0][1] + q[2], '#fff', 13, 'left', 700); });
            var am = (LAT1 + LAT2) / 2; var pl = PL(am, R); pill(g, 'arc ≈ 1 075 km', pl[0] + 26, pl[1] + 1, GOLD, 14, 'left', 800);
            g.strokeStyle = GOLD; g.lineWidth = 2.4; g.beginPath(); g.arc(O[0], O[1], 64, -LAT1 * D2R, -LAT2 * D2R); g.stroke();
            var pm = PL(am, 118); pill(g, 'Δφ = 9,67°', pm[0] - 4, pm[1], ROSE, 14, 'center', 800);
          }
          if (el > 5.2) { var pu = .5 + .5 * Math.sin(t * 3); g.save(); g.globalAlpha = .35 + .35 * pu; g.strokeStyle = MINT; g.lineWidth = 3.4; g.beginPath(); g.arc(O[0], O[1], R + 8, -Math.PI / 2, 0); g.stroke(); g.restore(); pill(g, 'quart de méridien ≈ 10 000 km', O[0] + 20, O[1] - R - 22, MINT, 13, 'left', 700); }
          // fiches de calcul
          var cx0 = 640, cw = 246, cards = [
            [0, GOLD, 'La triangulation', 'donne la longueur de l’arc :', 'L ≈ 1 075 km'],
            [1.6, ROSE, 'L’astronomie', 'mesure les latitudes (étoiles) :', '51,04° − 41,37° = 9,67°'],
            [3.4, BLUE, 'Règle de trois', 'quart = L × 90° / Δφ', '1 075 × 90 / 9,67 ≈ 10 000 km'],
            [5.2, MINT, 'Le mètre', '1 m = 1 / 10 000 000', 'du quart de méridien']
          ];
          cards.forEach(function (c, i3) {
            var a = U.clamp((el - c[0]) / .5, 0, 1); if (a <= 0) return;
            g.save(); g.globalAlpha = a; var yy = 56 + i3 * 92 + (1 - a) * 10;
            card(cx0, yy, cw, 80, c[1]);
            txt(g, c[2], cx0 + 18, yy + 22, c[1], 14, 'left', 800); txt(g, c[3], cx0 + 18, yy + 44, MUT, 13, 'left', 500); txt(g, c[4], cx0 + 18, yy + 66, INK, 16, 'left', 700);
            g.restore();
          });
          read.innerHTML = 'La triangulation donne la <b>longueur d’un arc</b> de méridien, l’astronomie l’<b>angle au centre</b> correspondant : une simple <b>règle de trois</b> fournit le quart de méridien, donc la définition du mètre (circonférence ≈ 40 000 km).';
        }
      }
    };
  });
})();
