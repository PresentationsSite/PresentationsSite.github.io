/* Terre — « Et le mètre dans tout ça ? » : triangulation, loi des sinus et propagation des erreurs */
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

  /* Réseau de sommets (km) : base P0P1 puis une chaîne de triangles (P[k-2], P[k-1], P[k]) */
  var P = [[0, 0], [11.84, 0], [-3, 16], [12, 28], [-3, 45], [13, 58], [1, 76]];
  var NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function len(v) { return Math.hypot(v[0], v[1]); }
  function angleAt(a, b, c) { var u = sub(b, a), v = sub(c, a); return Math.acos(U.clamp((u[0] * v[0] + u[1] * v[1]) / (len(u) * len(v)), -1, 1)); }
  var TRI = []; // triangles vrais
  for (var k = 2; k < P.length; k++) {
    var a = P[k - 2], b = P[k - 1], c = P[k], u = sub(b, a), v = sub(c, a);
    TRI.push({ k: k, A: angleAt(a, b, c), B: angleAt(b, a, c), sg: (u[0] * v[1] - u[1] * v[0]) >= 0 ? 1 : -1 });
  }
  var SIGN = [1, -1, -1, 1, 1, -1, 1, -1, -1, 1, 1, -1];
  /** reconstitue le réseau à partir de la base mesurée (km) et des angles mesurés (erreur dAng en rad, signe pseudo-aléatoire) */
  function rebuild(Lm, dAng) {
    var M = [P[0].slice(), [P[0][0] + Lm, P[0][1]]];
    TRI.forEach(function (t, i) {
      var a = M[t.k - 2], b = M[t.k - 1], u = sub(b, a), L = len(u), ux = u[0] / L, uy = u[1] / L;
      var A = t.A + SIGN[2 * i] * dAng, B = t.B + SIGN[2 * i + 1] * dAng, C = Math.PI - A - B, d = L * Math.sin(B) / Math.sin(C), th = t.sg * A;
      M.push([a[0] + d * (ux * Math.cos(th) - uy * Math.sin(th)), a[1] + d * (ux * Math.sin(th) + uy * Math.cos(th))]);
    });
    return M;
  }
  var TRUE = rebuild(P[1][0], 0);

  S.register('triangulation', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var step = 1, kc = 2, hold = 0, eb = 0, ea = 0;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: '1', label: '① La base' }, { id: '2', label: '② Les angles' }, { id: '3', label: '③ Loi des sinus' }, { id: '4', label: '④ De proche en proche' }, { id: '5', label: '⑤ Et les erreurs ?' }], {
      value: '1', color: BLUE, onchange: function (id) { step = +id; kc = 2; hold = 0; errRow.style.display = step === 5 ? '' : 'none'; }
    });
    var errRow = UI.row(root);
    UI.slider(errRow, { label: 'erreur sur la base', min: 0, max: 100, step: 1, value: 0, color: GOLD, w: 3.6, fmt: function (v) { return U.fr(v, 0) + ' m'; }, oninput: function (v) { eb = v; } });
    UI.slider(errRow, { label: 'erreur sur chaque angle', min: 0, max: 60, step: 1, value: 0, color: ROSE, w: 3.6, fmt: function (v) { return U.fr(v, 0) + ' ″'; }, oninput: function (v) { ea = v; } });
    errRow.style.display = 'none';
    var read = UI.readout(root);
    // transformation carte
    var KX = 4.3, X0 = 100, Y0 = 380;
    function mx(p) { return X0 + p[0] * KX; }
    function my(p) { return Y0 - p[1] * KX; }
    var hills = []; (function () { var sd = 5; function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } for (var i = 0; i < 16; i++) hills.push([20 + r() * 220, 40 + r() * 340, 14 + r() * 26]); })();

    function drawMap(t, nBuilt, cur, measured, amp) {
      g.fillStyle = 'rgba(8,16,44,.7)'; panel(g, 0, 0, 262, Hh, 18); g.fill();
      g.save(); panel(g, 0, 0, 262, Hh, 18); g.clip();
      var tg = g.createLinearGradient(0, 0, 0, Hh); tg.addColorStop(0, '#1a3d3a'); tg.addColorStop(1, '#2a4a2c'); g.fillStyle = tg; g.fillRect(0, 0, 262, Hh);
      hills.forEach(function (h) { var hg = g.createRadialGradient(h[0] - h[2] * .2, h[1] - h[2] * .3, 2, h[0], h[1], h[2]); hg.addColorStop(0, 'rgba(160,200,120,.35)'); hg.addColorStop(1, 'rgba(60,110,70,0)'); g.fillStyle = hg; g.beginPath(); g.arc(h[0], h[1], h[2], 0, TAU); g.fill(); });
      // méridien
      g.strokeStyle = 'rgba(255,255,255,.4)'; g.setLineDash([6, 6]); g.lineWidth = 1.4; g.beginPath(); g.moveTo(mx([4, 0]), 396); g.lineTo(mx([4, 0]), 34); g.stroke(); g.setLineDash([]);
      txt(g, 'N ↑', mx([4, 0]) + 6, 46, 'rgba(255,255,255,.8)', 13, 'left', 700);
      txt(g, 'méridien', 252, 392, 'rgba(255,255,255,.6)', 12, 'right', 500);
      function chainDraw(M, col, lw, fillCol, nb, dashed) {
        for (var i = 2; i < nb + 2 && i < M.length; i++) {
          g.beginPath(); g.moveTo(mx(M[i - 2]), my(M[i - 2])); g.lineTo(mx(M[i - 1]), my(M[i - 1])); g.lineTo(mx(M[i]), my(M[i])); g.closePath();
          if (fillCol) { g.fillStyle = i - 2 === cur ? 'rgba(255,209,102,.34)' : fillCol; g.fill(); }
        }
        g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; if (dashed) g.setLineDash([5, 4]);
        for (i = 0; i < nb + 2 && i < M.length; i++) for (var j = Math.max(0, i - 2); j < i; j++) { g.beginPath(); g.moveTo(mx(M[j]), my(M[j])); g.lineTo(mx(M[i]), my(M[i])); g.stroke(); }
        g.setLineDash([]);
      }
      var nb = Math.max(0, nBuilt);
      chainDraw(TRUE, 'rgba(255,255,255,.75)', 1.4, 'rgba(92,200,255,.16)', nb, false);
      if (measured) {
        var Mm = TRUE.map(function (p, i) { return [p[0] + amp * (measured[i][0] - p[0]), p[1] + amp * (measured[i][1] - p[1])]; });
        chainDraw(Mm, GOLD, 1.8, null, nb, true);
      }
      // base AB
      g.save(); g.shadowColor = GOLD; g.shadowBlur = 12; g.strokeStyle = GOLD; g.lineWidth = 4.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(mx(TRUE[0]), my(TRUE[0])); g.lineTo(mx(TRUE[1]), my(TRUE[1])); g.stroke(); g.restore();
      // sommets (signaux)
      for (var i2 = 0; i2 < P.length; i2++) {
        if (i2 > nb + 1) break;
        var x = mx(TRUE[i2]), y = my(TRUE[i2]);
        g.fillStyle = '#fff'; g.strokeStyle = '#0a1230'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y - 7); g.lineTo(x + 6, y + 4); g.lineTo(x - 6, y + 4); g.closePath(); g.fill(); g.stroke();
        txt(g, NAMES[i2], x + (i2 % 2 ? 11 : -11), y + 5 - (i2 > 1 ? 4 : 0), '#fff', 14, i2 % 2 ? 'left' : 'right', 700, 'rgba(8,16,44,.9)');
      }
      txt(g, 'le réseau de triangles', 131, 24, MUT, 14, 'center', 600);
      if (!measured || (eb === 0 && ea === 0)) { txt(g, 'schéma : le vrai réseau compte', 131, 414, 'rgba(255,255,255,.6)', 11, 'center', 400); txt(g, 'plus de 100 triangles', 131, 428, 'rgba(255,255,255,.6)', 11, 'center', 400); }
      g.restore();
    }

    /** grand triangle de droite pour le triangle numéro idx (0 = ABC) */
    function drawTri(idx, showAngles, showC, showSides, names) {
      var T = TRI[idx], A = T.A, B = T.B, C = Math.PI - A - B;
      var Lb = len(sub(TRUE[T.k - 1], TRUE[T.k - 2])), ac = len(sub(TRUE[T.k], TRUE[T.k - 2])), bc = len(sub(TRUE[T.k], TRUE[T.k - 1]));
      var cxk = ac * Math.cos(A), cyk = ac * Math.sin(A); // sommet C, base de A (0,0) à B (Lb,0), y vers le haut
      var minx = Math.min(0, cxk), maxx = Math.max(Lb, cxk), maxy = cyk;
      var sc = Math.min(330 / (maxx - minx), 165 / maxy), ox = 586 - (minx + maxx) / 2 * sc, oy = 262;
      function X(x) { return ox + x * sc; } function Y(y) { return oy - y * sc; }
      var pa = [X(0), Y(0)], pb = [X(Lb), Y(0)], pc = [X(cxk), Y(cyk)];
      g.fillStyle = 'rgba(255,209,102,.12)'; g.beginPath(); g.moveTo(pa[0], pa[1]); g.lineTo(pb[0], pb[1]); g.lineTo(pc[0], pc[1]); g.closePath(); g.fill();
      g.lineJoin = 'round'; g.lineWidth = 3;
      g.strokeStyle = GOLD; g.beginPath(); g.moveTo(pa[0], pa[1]); g.lineTo(pb[0], pb[1]); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(pa[0], pa[1]); g.lineTo(pc[0], pc[1]); g.lineTo(pb[0], pb[1]); g.stroke();
      [[pa, names[0], -1], [pb, names[1], 1], [pc, names[2], 0]].forEach(function (q) { g.fillStyle = '#fff'; g.beginPath(); g.arc(q[0][0], q[0][1], 5, 0, TAU); g.fill(); pill(g, q[1], q[0][0] + (q[2] === 0 ? 0 : q[2] * 22), q[0][1] + (q[2] === 0 ? -22 : 20), '#fff', 15, 'center', 700); });
      function arcAt(p, a0, a1, col, label, rr, sgn) {
        g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.arc(p[0], p[1], rr, a0, a1, a1 < a0); g.stroke();
        var am = (a0 + a1) / 2; txt(g, label, p[0] + (rr + 30) * Math.cos(am) * 1, p[1] + (rr + 30) * Math.sin(am) + 6, col, 15, 'center', 700, 'rgba(255,255,255,.9)', 2.4);
      }
      if (showAngles) {
        arcAt(pa, 0, -A, ROSE, fk(A / D2R, 1) + '°', 36);
        arcAt(pb, Math.PI, Math.PI + B, ROSE, fk(B / D2R, 1) + '°', 36);
        if (showC) arcAt(pc, Math.atan2(pa[1] - pc[1], pa[0] - pc[0]), Math.atan2(pb[1] - pc[1], pb[0] - pc[0]), MINT, fk(C / D2R, 1) + '°', 28);
      }
      if (showSides) {
        pill(g, fk(Lb, 2) + ' km', (pa[0] + pb[0]) / 2, pa[1] + 42, GOLD, 14, 'center', 700);
        pill(g, fk(ac, 1) + ' km', (pa[0] + pc[0]) / 2 + (cxk < 0 ? -20 : -34), (pa[1] + pc[1]) / 2, '#fff', 14, 'center', 700);
        pill(g, fk(bc, 1) + ' km', (pb[0] + pc[0]) / 2 + 36, (pb[1] + pc[1]) / 2, '#fff', 14, 'center', 700);
      }
      return { A: A, B: B, C: C, L: Lb, ac: ac, bc: bc };
    }

    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        g.clearRect(0, 0, W, Hh);
        var nTri = TRI.length, amp = 1, measured = null, nBuilt = 0, cur = -1;
        var lastK = P.length - 1;
        if (step === 4) {
          hold += dt;
          if (kc < lastK) { if (hold > 1.6) { hold = 0; kc++; } } else if (hold > 6) { hold = 0; kc = 2; }
        }
        if (step === 1) nBuilt = 0; else if (step <= 3) { nBuilt = 1; cur = 0; } else if (step === 4) { nBuilt = kc - 1; cur = kc - 2; } else nBuilt = nTri;
        if (step === 5) {
          measured = rebuild(P[1][0] + eb / 1000, ea / 3600 * D2R);
          var dev = 0; TRUE.forEach(function (p, i) { dev = Math.max(dev, len(sub(measured[i], p))); });
          amp = dev > 1e-9 ? U.clamp(22 / (dev * KX), 1, 400) : 1; amp = Math.round(amp);
        }
        drawMap(t, nBuilt, cur, measured, amp);
        // panneau de droite
        g.fillStyle = 'rgba(8,12,40,.55)'; panel(g, 274, 0, 626, Hh, 18); g.fill();
        var tt = ['① Une seule vraie mesure : la base', '② On ne mesure plus que des angles', '③ La loi des sinus donne les longueurs', '④ Chaque côté calculé sert de base au triangle suivant', '⑤ Une erreur sur la base ou sur les angles se propage'][step - 1];
        txt(g, tt, 587, 28, step === 5 ? ROSE : GOLD, 17, 'center', 700);
        if (step === 1) {
          // règles posées bout à bout
          var bx0 = 320, bx1 = 850, by = 150;
          g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1; g.beginPath(); g.moveTo(bx0, by + 30); g.lineTo(bx1, by + 30); g.stroke();
          var nr = 11, rw = (bx1 - bx0) / nr, adv = (t * .8) % nr;
          for (var i = 0; i < nr; i++) {
            var vis = i < Math.floor(adv) + 1; if (!vis) continue;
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
        } else if (step >= 2 && step <= 4) {
          var idx = step === 4 ? kc - 2 : 0, T = TRI[idx];
          var nm = [NAMES[T.k - 2], NAMES[T.k - 1], NAMES[T.k]];
          var show = drawTri(idx, true, step >= 2, step >= 3, nm);
          var l1 = '', l2 = '', l3 = '';
          var base = nm[0] + nm[1], s1 = nm[0] + nm[2], s2 = nm[1] + nm[2];
          if (step === 2) {
            l1 = 'Angles mesurés (théodolite) : ' + nm[0] + ' = ' + fk(show.A / D2R, 2) + '°  et  ' + nm[1] + ' = ' + fk(show.B / D2R, 2) + '°';
            l2 = 'Troisième angle sans mesure : ' + nm[2] + ' = 180° − ' + nm[0] + ' − ' + nm[1] + ' = ' + fk(show.C / D2R, 2) + '°';
            l3 = 'Les longueurs ' + s1 + ' et ' + s2 + ' sont encore inconnues…';
          } else {
            l1 = base + ' / sin ' + nm[2] + '  =  ' + s1 + ' / sin ' + nm[1] + '  =  ' + s2 + ' / sin ' + nm[0];
            l2 = s1 + ' = ' + base + ' × sin ' + nm[1] + ' / sin ' + nm[2] + ' = ' + fk(show.L, 2) + ' × sin ' + fk(show.B / D2R, 1) + '° / sin ' + fk(show.C / D2R, 1) + '° = ' + fk(show.ac, 2) + ' km';
            l3 = s2 + ' = ' + base + ' × sin ' + nm[0] + ' / sin ' + nm[2] + ' = ' + fk(show.bc, 2) + ' km';
          }
          txt(g, l1, 587, 342, INK, 15, 'center', 600); txt(g, l2, 587, 370, GOLD, 15, 'center', 700); txt(g, l3, 587, 398, step === 3 || step === 4 ? GOLD : MUT, 15, 'center', 700);
          if (step === 4) {
            var done = kc >= lastK;
            pill(g, 'triangle ' + (idx + 1) + ' / ' + nTri + (idx > 0 ? ' — sa base ' + base + ' est un côté calculé juste avant' : ' — base mesurée'), 587, 54, MUT, 13, 'center', 500);
            if (done) { pill(g, 'Dunkerque–Barcelone : ≈ 115 triangles, arc de ≈ 1 075 km pour 9,67° de latitude', 587, 424, MINT, 13, 'center', 600); }
          }
          read.innerHTML = step === 2 ? 'On mesure seulement <b>les angles aux deux extrémités de la base</b> (visées sur des signaux, des clochers, des sommets). Le troisième angle se déduit : la somme vaut 180°.'
            : step === 3 ? 'La <b>loi des sinus</b> : dans un triangle, <b>chaque côté est proportionnel au sinus de l’angle opposé</b>. Connaissant un côté et les angles, on calcule les deux autres côtés.'
            : (step === 4 && kc >= lastK ? 'Arc de ≈ 1 075 km pour 9,67° de latitude ⇒ quart de méridien ≈ 1 075 × 90 / 9,67 ≈ <b>10 000 km</b> ⇒ <b>1 m = 10<sup>−7</sup> quart de méridien</b>.' : 'Chaque côté calculé devient la base du triangle suivant : <b>aucune autre distance n’est mesurée</b> (une seconde base, à Perpignan, sert de vérification).');
        } else {
          // résultats de l'erreur
          var last = measured[measured.length - 1], tl = TRUE[TRUE.length - 1], Ltrue = len(sub(tl, TRUE[0])), Lmeas = len(sub(last, measured[0]));
          var errM = (Lmeas - Ltrue) * 1000, rel = errM / (Ltrue * 1000);
          var epsB = eb / 11840, aRad = ea / 3600 * D2R;
          var rows = [['erreur relative sur la base', fk(epsB * 100, 2) + ' %', GOLD], ['erreur sur chaque angle', fk(ea, 0) + ' ″ (' + U.fr(aRad * 1e6, 0) + ' µrad)', ROSE], ['distance A → ' + NAMES[NAMES.length - 1] + ' : vraie', fk(Ltrue, 3) + ' km', INK], ['distance A → ' + NAMES[NAMES.length - 1] + ' : calculée', fk(Lmeas, 3) + ' km', INK], ['écart', (errM >= 0 ? '+' : '') + U.fr(errM, 0) + ' m  (' + (rel >= 0 ? '+' : '') + U.fr(rel * 100, 3) + ' %)', Math.abs(errM) > 5 ? ROSE : MINT]];
          rows.forEach(function (r, i) { var y = 92 + i * 44; g.fillStyle = 'rgba(255,255,255,.05)'; panel(g, 300, y - 20, 574, 36, 10); g.fill(); txt(g, r[0], 316, y + 5, MUT, 15, 'left', 500); txt(g, r[1], 858, y + 5, r[2], 17, 'right', 700); });
          txt(g, 'Une erreur de ' + fk(epsB * 100, 2) + ' % sur la base se retrouve, telle quelle, sur toutes les longueurs :', 587, 352, INK, 15, 'center', 500);
          txt(g, 'tout le réseau est « mis à l’échelle » par la base.', 587, 376, GOLD, 15, 'center', 700);
          txt(g, 'Les erreurs d’angle, elles, s’accumulent plus lentement : d’où la qualité des instruments.', 587, 408, MUT, 14, 'center', 500);
          if (eb > 0 || ea > 0) pill(g, 'sur la carte, les écarts sont amplifiés × ' + amp, 131, 421, GOLD, 12, 'center', 600);
          read.innerHTML = 'Déplace les curseurs : <b>blanc = réseau réel</b>, <b>doré pointillé = réseau calculé</b> avec les erreurs de mesure (écarts amplifiés). L’exactitude finale dépend d’abord de la base, puis de la qualité des angles.';
        }
      }
    };
  });
})();
