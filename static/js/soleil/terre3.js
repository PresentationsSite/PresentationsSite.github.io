/* Soleil — géométrie des cercles particuliers (tropiques, cercles polaires) et élévation du Soleil à midi.
   En lien avec l'activité « Saisons et hauteur du Soleil » (coursphychi.github.io/act-hauteur.pdf).
   Modèle simplifié : inclinaison de l'axe de 23,5°, orbite circulaire ; les rayons du Soleil arrivent horizontalement, de la gauche. */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, A = S.astro, TAU = U.TAU, D2R = U.D2R;
  var EPS = 23.5, sE = Math.sin(EPS * D2R), cE = Math.cos(EPS * D2R);
  var HALO = 'rgba(5,7,24,.85)';
  function txt(g, s, x, y, col, size, al, w, halo) { U.rich(g, s, x, y, col, size, al, w, halo); }
  function f1(v) { return U.fr(v, Math.abs(v - Math.round(v)) < .05 ? 0 : 1); }
  function latStr(v) { return Math.abs(v) < .05 ? '0°' : f1(Math.abs(v)) + '° ' + (v > 0 ? 'N' : 'S'); }

  /* longitude du Soleil (0 à l'équinoxe de mars, 90° au solstice de juin…), interpolée entre les quatre dates clés :
     ainsi les solstices tombent exactement sur ±23,5° et les équinoxes sur 0° */
  var KEY = [80, 172, 265, 355, 445];
  function lamS(n) {
    if (n < 80) n += 365;
    for (var i = 1; i < KEY.length; i++) if (n <= KEY[i]) return (90 * (i - 1) + 90 * (n - KEY[i - 1]) / (KEY[i] - KEY[i - 1])) * D2R;
    return 0;
  }
  function decl(n) { return Math.asin(sE * Math.sin(lamS(n))) / D2R; }
  var DATES = [{ id: 80, label: 'Équinoxe de mars' }, { id: 172, label: 'Solstice de juin' }, { id: 265, label: 'Équinoxe de sept.' }, { id: 355, label: 'Solstice de déc.' }];
  var COL = { eq: '#ffffff', tro: '#ffa53c', pol: '#5adcff', zen: '#ffe14d', ray: '#ffd166' };

  function eyeIcon(g, x, y, ang, s) {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
    g.fillStyle = '#f4f6ff'; g.strokeStyle = '#0a0c20'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(-11, 0); g.quadraticCurveTo(0, -10, 11, 0); g.quadraticCurveTo(0, 10, -11, 0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#3b8cff'; g.beginPath(); g.arc(3, 0, 4.6, 0, TAU); g.fill();
    g.fillStyle = '#0a0c20'; g.beginPath(); g.arc(3.6, 0, 2.1, 0, TAU); g.fill();
    g.restore();
  }
  function rays(g, x0, rows, hitFn, t, xEnd) {
    g.save(); g.lineWidth = 2; g.setLineDash([14, 10]); g.lineDashOffset = -t * 40;
    rows.forEach(function (y) {
      var xh = hitFn(y), x1 = xh == null ? xEnd : xh - 9;
      var gr = g.createLinearGradient(x0, 0, x1, 0);
      if (xh == null) { gr.addColorStop(0, 'rgba(255,214,90,0)'); gr.addColorStop(.2, 'rgba(255,214,90,.5)'); gr.addColorStop(1, 'rgba(255,214,90,0)'); }
      else { gr.addColorStop(0, 'rgba(255,214,90,0)'); gr.addColorStop(.25, 'rgba(255,214,90,.7)'); gr.addColorStop(1, 'rgba(255,230,140,.95)'); }
      g.strokeStyle = gr; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
    });
    g.restore();
    rows.forEach(function (y) {
      var xh = hitFn(y); if (xh == null) return;
      g.fillStyle = '#ffe08a'; g.beginPath(); g.moveTo(xh, y); g.lineTo(xh - 11, y - 5); g.lineTo(xh - 11, y + 5); g.closePath(); g.fill();
    });
  }

  /* ======================================================= La Terre, ses cercles particuliers et le faisceau solaire */
  S.register('cercles', function (root) {
    var W = 900, Hh = 420, st = S.stage(root, W, Hh), g = st.g;
    var day = 172, play = false, last = 0, lon = 0;
    var ctrl = UI.row(root);
    var sd = UI.slider(ctrl, { label: 'date', min: 1, max: 365, step: 1, value: day, color: '#ffc43a', w: 7.5, fmt: function (v) { return A.dateStr(v); }, oninput: function (v) { day = v; play = false; pb.textContent = '▶ Une année'; dates.set(null); } });
    var pb = UI.btn(ctrl, '▶ Une année', function (e, b) { play = !play; b.textContent = play ? '❚❚ Pause' : '▶ Une année'; if (play) dates.set(null); }, 'main');
    var dates = UI.chips(ctrl, [{ id: 80, label: '21 mars' }, { id: 172, label: '21 juin' }, { id: 265, label: '22 sept.' }, { id: 355, label: '21 déc.' }], { value: 172, onchange: function (id) { day = +id; sd.set(day); play = false; pb.textContent = '▶ Une année'; } });
    var origSet = dates.set; dates.set = function (id) { if (id == null) dates.el.querySelectorAll('.sw-chip').forEach(function (b) { b.classList.remove('on'); }); else origSet(id); };
    var c2 = UI.row(root);
    var opts = UI.chips(c2, [{ id: 'zen', label: 'Soleil au zénith', color: COL.zen }, { id: 'caps', label: 'Zones « 24 h »', color: '#c59bff' }, { id: 'rot', label: '⟳ Rotation de la Terre', color: '#7dffb0' }], { multi: true, value: ['zen', 'caps', 'rot'] });
    var read = UI.readout(root);

    var cx = 345, cy = 214, R = 158, N = 2 * R + 2;
    var off = document.createElement('canvas'); off.width = off.height = N; var og = off.getContext('2d'), img = og.createImageData(N, N);
    var pix = [];
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
      var u = (i + .5 - N / 2) / R, v = -(j + .5 - N / 2) / R, r2 = u * u + v * v;
      if (r2 <= 1) pix.push([u, v, Math.sqrt(1 - r2), (j * N + i) * 4]);
    }
    function frameOf(L) {
      var a = [-sE * Math.sin(L), cE, sE * Math.cos(L)];          // axe dans le repère de l'écran (x à droite, y en haut, z vers l'œil)
      var h = Math.hypot(a[1], a[0]), e1 = [a[1] / h, -a[0] / h, 0];
      var e2 = [a[1] * e1[2] - a[2] * e1[1], a[2] * e1[0] - a[0] * e1[2], a[0] * e1[1] - a[1] * e1[0]];
      return { a: a, e1: e1, e2: e2 };
    }
    function render(F, dec, caps) {
      var d = img.data, a = F.a, e1 = F.e1, e2 = F.e2, lim = 90 - Math.abs(dec);
      for (var p = 0; p < pix.length; p++) {
        var q = pix[p], x = q[0], y = q[1], z = q[2], o = q[3];
        var sl = x * a[0] + y * a[1] + z * a[2], la = Math.asin(U.clamp(sl, -1, 1)) / D2R;
        var lo = Math.atan2(x * e2[0] + y * e2[1] + z * e2[2], x * e1[0] + y * e1[1] + z * e1[2]) / D2R + lon;
        var land = S.geo.land(la, ((lo % 360) + 540) % 360 - 180);
        var r, gg, b;
        if (land) { r = 86; gg = 150; b = 84; } else { r = 28; gg = 86; b = 168; }
        if (Math.abs(la) > 74) { r = 228; gg = 238; b = 248; }
        if (caps && Math.abs(dec) > .3 && Math.abs(la) > lim) {
          var midnightSun = (la > 0) === (dec > 0);
          if (midnightSun) { r = r * .5 + 255 * .5; gg = gg * .5 + 200 * .5; b = b * .5 + 70 * .5; }
          else { r = r * .4 + 120 * .6; gg = gg * .4 + 70 * .6; b = b * .4 + 220 * .6; }
        }
        var lit = -x, dk = U.smooth(-.03, .1, lit), lum = .2 + .8 * dk * (.62 + .38 * Math.sqrt(Math.max(lit, 0)));
        var rim = 1 - .2 * Math.pow(1 - z, 2);
        d[o] = r * lum * rim; d[o + 1] = gg * lum * rim; d[o + 2] = b * lum * rim; d[o + 3] = 255;
      }
      og.putImageData(img, 0, 0);
    }
    function parallel(F, psi) {
      var sp = Math.sin(psi * D2R), cp = Math.cos(psi * D2R), pts = [];
      for (var k = 0; k <= 120; k++) {
        var th = k / 120 * TAU, c = Math.cos(th), s = Math.sin(th), P = [0, 0, 0];
        for (var m = 0; m < 3; m++) P[m] = sp * F.a[m] + cp * (c * F.e1[m] + s * F.e2[m]);
        pts.push(P);
      }
      return pts;
    }
    function drawParallel(F, psi, col, lw, glow) {
      var pts = parallel(F, psi);
      // moitié cachée : fine, en pointillés
      g.save(); g.strokeStyle = col; g.globalAlpha = .35; g.lineWidth = 1.2; g.setLineDash([3, 5]);
      g.beginPath(); var on = false;
      pts.forEach(function (P) { var X = cx + R * P[0], Y = cy - R * P[1]; if (P[2] < 0) { on ? g.lineTo(X, Y) : g.moveTo(X, Y); on = true; } else on = false; });
      g.stroke(); g.restore();
      g.save(); g.strokeStyle = col; g.lineWidth = lw; if (glow) { g.shadowColor = col; g.shadowBlur = glow; }
      g.beginPath(); on = false;
      pts.forEach(function (P) { var X = cx + R * P[0], Y = cy - R * P[1]; if (P[2] >= 0) { on ? g.lineTo(X, Y) : g.moveTo(X, Y); on = true; } else on = false; });
      g.stroke(); g.restore();
      var best = pts[0]; pts.forEach(function (P) { if (P[0] > best[0]) best = P; });
      return [cx + R * best[0], cy - R * best[1]];
    }
    function drawAxis(F) {
      var a = F.a, hy = Math.hypot(a[0], a[1]), tOut = 1 / hy, L = 1.32;
      function P(t) { return [cx + R * a[0] * t, cy - R * a[1] * t]; }
      function seg(t0, t1, dash, alpha, lw) { var p0 = P(t0), p1 = P(t1); g.save(); g.globalAlpha = alpha; g.lineWidth = lw; g.setLineDash(dash); g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.stroke(); g.restore(); }
      g.strokeStyle = '#e8ecff';
      var nIn = a[2] >= 0 ? 1 : Math.min(tOut, L), sIn = a[2] <= 0 ? 1 : Math.min(tOut, L);
      seg(-sIn, nIn, [4, 5], .45, 1.5);
      seg(nIn, L, [], 1, 2.6); seg(-L, -sIn, [], 1, 2.6);
      var pn = P(L), ps = P(-L);
      S.arrow(g, P(L - .1)[0], P(L - .1)[1], pn[0], pn[1], '#e8ecff', 2.6, 11);
      txt(g, 'N', pn[0] + 8, pn[1] + 2, '#e8ecff', 16, 'left', 700, HALO);
      txt(g, 'S', ps[0] + 8, ps[1] + 10, '#e8ecff', 16, 'left', 700, HALO);
      if (a[2] >= 0) { var pp = P(1); g.fillStyle = '#fff'; g.beginPath(); g.arc(pp[0], pp[1], 3.5, 0, TAU); g.fill(); }
      if (a[2] <= 0) { var pq = P(-1); g.fillStyle = '#fff'; g.beginPath(); g.arc(pq[0], pq[1], 3.5, 0, TAU); g.fill(); }
    }
    function inset(L, F, t) {
      var x0 = 712, y0 = 10, w = 178, h = 200, ix = x0 + w / 2, iy = y0 + 106, Ao = 60, sEl = Math.sin(50 * D2R), cEl = Math.cos(50 * D2R);
      g.save(); g.fillStyle = 'rgba(8,12,34,.85)'; g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1;
      g.beginPath(); if (g.roundRect) g.roundRect(x0, y0, w, h, 12); else g.rect(x0, y0, w, h); g.fill(); g.stroke(); g.restore();
      txt(g, 'trajet de la Terre', ix, y0 + 20, '#c9d1f5', 13, 'center', 600);
      function pr(X, Y, Z) { return [ix + Ao * Y, iy - Ao * (-sEl * X + cEl * Z)]; }
      g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1.2; g.beginPath();
      for (var k = 0; k <= 80; k++) { var th = k / 80 * TAU, p = pr(Math.cos(th), Math.sin(th), 0); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke();
      [[80, 'mars'], [172, 'juin'], [265, 'sept.'], [355, 'déc.']].forEach(function (m) {
        var l = lamS(m[0]), p = pr(-Math.cos(l), -Math.sin(l), 0);
        g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(p[0], p[1], 2.2, 0, TAU); g.fill();
        var dx = p[0] - ix, dy = p[1] - iy;
        txt(g, m[1], p[0] + (Math.abs(dx) > 20 ? (dx > 0 ? 6 : -6) : 0), p[1] + (Math.abs(dx) > 20 ? 14 : (dy > 0 ? 15 : -7)), 'rgba(220,226,255,.7)', 11, Math.abs(dx) > 20 ? (dx > 0 ? 'left' : 'right') : 'center');
      });
      var E = [-Math.cos(L), -Math.sin(L), 0], V = [-Math.sin(L), Math.cos(L), 0];
      var pe = pr(E[0], E[1], 0), back = (-sEl * E[0]) > 0;   // la Terre est derrière le Soleil (vue de biais)
      function sun() { S.drawSun(g, ix, iy, 9, t, { halo: 2.4, noProm: true }); }
      function earth() {
        g.fillStyle = '#3d8fe0'; g.beginPath(); g.arc(pe[0], pe[1], 7, 0, TAU); g.fill();
        g.fillStyle = 'rgba(5,7,24,.55)'; g.beginPath(); g.arc(pe[0], pe[1], 7, 0, TAU); g.fill();
        // moitié éclairée (côté Soleil)
        var sa = Math.atan2(iy - pe[1], ix - pe[0]);
        g.fillStyle = '#7cc4ff'; g.beginPath(); g.arc(pe[0], pe[1], 7, sa - Math.PI / 2, sa + Math.PI / 2); g.closePath(); g.fill();
        var ax = [0, sE, cE], pa = pr(E[0] + ax[0] * .3, E[1] + ax[1] * .3, ax[2] * .3), pb2 = pr(E[0] - ax[0] * .3, E[1] - ax[1] * .3, -ax[2] * .3);
        S.arrow(g, pb2[0], pb2[1], pa[0], pa[1], '#ffffff', 1.8, 6);
      }
      if (back) { earth(); sun(); } else { sun(); earth(); }
      var k2 = .85, pv = pr(E[0] + V[0] * k2, E[1] + V[1] * k2, 0);
      g.save(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.setLineDash([3, 3]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(pv[0], pv[1]); g.lineTo(pe[0], pe[1]); g.stroke(); g.restore();
      eyeIcon(g, pv[0], pv[1], Math.atan2(pe[1] - pv[1], pe[0] - pv[0]), .9);
      txt(g, 'l’axe garde la même direction', ix, y0 + h - 10, 'rgba(220,226,255,.7)', 11, 'center');
    }
    return {
      frame: function (t) {
        var dt = Math.min(.1, t - last); last = t;
        if (!st.fit()) return;
        if (play) { day += dt * 24; if (day > 365) day -= 365; sd.set(Math.round(day)); }
        if (opts.has('rot')) lon -= dt * 20;
        var L = lamS(day), dec = decl(day), F = frameOf(L), caps = opts.has('caps'), zen = opts.has('zen');
        render(F, dec, caps);
        g.clearRect(0, 0, W, Hh);
        // faisceau
        var rows = []; for (var k = -8; k <= 8; k++) rows.push(cy + k * 22);
        var halo = g.createRadialGradient(cx, cy, R * .96, cx, cy, R * 1.16); halo.addColorStop(0, 'rgba(120,180,255,.4)'); halo.addColorStop(1, 'rgba(120,180,255,0)');
        g.fillStyle = halo; g.beginPath(); g.arc(cx, cy, R * 1.16, 0, TAU); g.fill();
        rays(g, 14, rows, function (y) { var dy = y - cy; return Math.abs(dy) < R - 1 ? cx - Math.sqrt(R * R - dy * dy) : null; }, t, cx + 40);
        g.drawImage(off, cx - R - 1, cy - R - 1);
        // cercles particuliers
        var labs = [];
        labs.push({ p: drawParallel(F, 66.5, COL.pol, 2.4), t: 'cercle polaire arctique', c: COL.pol });
        labs.push({ p: drawParallel(F, 23.5, COL.tro, 2.4), t: 'tropique du Cancer', c: COL.tro });
        labs.push({ p: drawParallel(F, 0, COL.eq, 2.6), t: 'équateur', c: COL.eq });
        labs.push({ p: drawParallel(F, -23.5, COL.tro, 2.4), t: 'tropique du Capricorne', c: COL.tro });
        labs.push({ p: drawParallel(F, -66.5, COL.pol, 2.4), t: 'cercle polaire antarctique', c: COL.pol });
        if (zen) drawParallel(F, dec, COL.zen, 3, 14);
        drawAxis(F);
        // étiquettes à droite du globe, sans chevauchement
        labs.forEach(function (l) { l.y = l.p[1]; });
        for (var it = 0; it < 30; it++) for (var a1 = 1; a1 < labs.length; a1++) { var d = labs[a1].y - labs[a1 - 1].y; if (d < 19) { labs[a1].y += (19 - d) / 2; labs[a1 - 1].y -= (19 - d) / 2; } }
        labs.forEach(function (l) {
          var lx = cx + R + 26;
          g.strokeStyle = l.c; g.globalAlpha = .6; g.lineWidth = 1; g.beginPath(); g.moveTo(l.p[0] + 3, l.p[1]); g.lineTo(lx - 4, l.y); g.stroke(); g.globalAlpha = 1;
          txt(g, l.t, lx, l.y + 4.5, l.c, 13.5, 'left', 600, HALO);
        });
        // point où les rayons arrivent à la verticale du sol (rayon central)
        if (zen) {
          var bx = cx - R, by = cy;
          g.save(); g.fillStyle = COL.zen; g.shadowColor = COL.zen; g.shadowBlur = 16; g.beginPath(); g.arc(bx, by, 6, 0, TAU); g.fill(); g.restore();
          g.strokeStyle = COL.zen; g.lineWidth = 3; g.beginPath(); g.moveTo(14, by); g.lineTo(bx - 8, by); g.stroke();
          txt(g, 'Soleil au zénith à midi', 18, by - 10, COL.zen, 14, 'left', 700, HALO);
          txt(g, 'latitude ' + latStr(dec), 18, by + 21, COL.zen, 13, 'left', 600, HALO);
        }
        if (caps && Math.abs(dec) > 1.5) {
          var nN = dec > 0 ? 'jour 24 h sur 24' : 'nuit 24 h sur 24', nS = dec > 0 ? 'nuit 24 h sur 24' : 'jour 24 h sur 24';
          txt(g, nN, cx + 20, cy - R - 12, dec > 0 ? '#ffe08a' : '#c9b6ff', 14, 'center', 700, HALO);
          txt(g, nS, cx + 20, cy + R + 22, dec > 0 ? '#c9b6ff' : '#ffe08a', 14, 'center', 700, HALO);
        }
        txt(g, A.dateStr(day), 18, 30, '#ffd166', 22, 'left', 600, HALO);
        inset(L, F, t);
        // légende
        var lg = [['équateur', COL.eq], ['tropiques (23,5°)', COL.tro], ['cercles polaires (66,5°)', COL.pol]];
        if (zen) lg.push(['Soleil au zénith à midi', COL.zen]);
        lg.forEach(function (l, i) { var y = 236 + i * 19; g.fillStyle = l[1]; g.fillRect(716, y - 5, 16, 3); txt(g, l[0], 738, y, l[1], 12.5, 'left', 600); });
        if (caps) {
          var y1 = 236 + lg.length * 19;
          g.fillStyle = 'rgb(200,175,90)'; g.fillRect(716, y1 - 9, 16, 10); txt(g, 'Soleil 24 h/24', 738, y1, '#ffe08a', 12.5, 'left', 600);
          g.fillStyle = 'rgb(90,70,170)'; g.fillRect(716, y1 + 11, 16, 10); txt(g, 'nuit 24 h/24', 738, y1 + 20, '#c9b6ff', 12.5, 'left', 600);
        }
        txt(g, 'Les rayons arrivent de la gauche ;', 716, 372, '#a9b2d6', 12, 'left');
        txt(g, 'l’œil de la vignette est', 716, 388, '#a9b2d6', 12, 'left');
        txt(g, 'notre point de vue.', 716, 404, '#a9b2d6', 12, 'left');
        var lim = 90 - Math.abs(dec), r;
        if (Math.abs(dec) < .3) r = 'Le ' + A.dateStr(day) + ' (équinoxe) : le Soleil est au zénith à midi sur l’<b>équateur</b> ; la limite jour/nuit passe par les deux pôles : <b>12 h de jour partout</b>.';
        else r = 'Le ' + A.dateStr(day) + ' : Soleil au zénith à midi à la latitude <b>' + latStr(dec) + '</b>' + (Math.abs(Math.abs(dec) - 23.5) < .05 ? ' (<b>tropique du ' + (dec > 0 ? 'Cancer' : 'Capricorne') + '</b>)' : '') +
          '<br>au-delà de <b>' + f1(lim) + '° ' + (dec > 0 ? 'N' : 'S') + '</b> : jour 24 h/24 · au-delà de <b>' + f1(lim) + '° ' + (dec > 0 ? 'S' : 'N') + '</b> : nuit 24 h/24';
        read.innerHTML = r;
      }
    };
  });

  /* ======================================================= Construction géométrique de l'élévation du Soleil à midi */
  S.register('elevation-midi', function (root) {
    var W = 900, Hh = 390, st = S.stage(root, W, Hh), g = st.g;
    var day = 355, lat = 46, last = 0;
    var ctrl = UI.row(root);
    var sd = UI.slider(ctrl, { label: 'date', min: 1, max: 365, step: 1, value: day, color: '#ffc43a', w: 7.5, fmt: function (v) { return A.dateStr(v); }, oninput: function (v) { day = v; dates.set(null); } });
    var sl = UI.slider(ctrl, { label: 'latitude φ', min: -90, max: 90, step: .5, value: lat, color: '#c59bff', w: 4.6, fmt: latStr, oninput: function (v) { lat = v; places.set(null); } });
    var dates = UI.chips(UI.row(root), DATES, { value: 355, onchange: function (id) { day = +id; sd.set(day); } });
    var places = UI.chips(UI.row(root), [{ id: 46, label: 'La Rochelle (46° N)' }, { id: 0, label: 'Équateur' }, { id: 23.5, label: 'Tropique du Cancer' }, { id: -23.5, label: 'Tropique du Capricorne' }, { id: -45, label: '45° S' }], { value: 46, color: '#c59bff', onchange: function (id) { lat = +id; sl.set(lat); } });
    [dates, places].forEach(function (c) { var o = c.set; c.set = function (id) { if (id == null) c.el.querySelectorAll('.sw-chip').forEach(function (b) { b.classList.remove('on'); }); else o(id); }; });
    var read = UI.readout(root);
    var Ox = 480, Oy = 200, R = 148;
    var CD = '#ffa53c', CP = '#c59bff', CA = '#7dffb0', CH = '#ff6fb5';
    // angles « mathématiques » (sens direct, y vers le haut), en degrés
    function pt(x, y, ang, r) { return [x + r * Math.cos(ang * D2R), y - r * Math.sin(ang * D2R)]; }
    function sector(x, y, r, a0, a1, col, fillA) {
      var lo = Math.min(a0, a1), hi = Math.max(a0, a1); if (hi - lo < .05) return;
      g.save(); g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, -hi * D2R, -lo * D2R); g.closePath();
      g.globalAlpha = fillA == null ? .28 : fillA; g.fillStyle = col; g.fill(); g.globalAlpha = 1;
      g.beginPath(); g.arc(x, y, r, -hi * D2R, -lo * D2R); g.strokeStyle = col; g.lineWidth = 2.4; g.stroke(); g.restore();
    }
    function label(x, y, a0, a1, r, s, col) {
      var m = (a0 + a1) / 2, p = pt(x, y, m, r);
      txt(g, s, p[0], p[1] + 5, col, 15, 'center', 700, HALO);
    }
    function line(p0, p1, col, lw, dash) { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.setLineDash(dash || []); g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.stroke(); g.restore(); }
    var drag = false;
    function setFromXY(x, y) {
      var dec = decl(day), ang = Math.atan2(-(y - Oy), x - Ox) / D2R;   // angle de OP
      var alpha = 180 - ang; if (alpha > 180) alpha -= 360;          // angle de OP au-dessus de la direction du Soleil
      lat = Math.round(U.clamp(alpha + dec, -90, 90) * 2) / 2; sl.set(lat); places.set(null);
    }
    S.pointer(st, {
      down: function (x, y) { var d = Math.hypot(x - Ox, y - Oy); if (d > R * .6 && d < R * 1.35) { drag = true; setFromXY(x, y); } },
      drag: function (x, y) { if (drag) setFromXY(x, y); },
      up: function () { drag = false; }
    });
    return {
      frame: function (t) {
        last = t;
        if (!st.fit()) return;
        g.clearRect(0, 0, W, Hh);
        var dec = decl(day), alpha = lat - dec, aOP = 180 - alpha, aEq = 180 + dec;   // directions (depuis O) du point P et de l'extrémité gauche de l'équateur
        // Terre : disque, côté nuit à droite
        var gr = g.createRadialGradient(Ox - R * .4, Oy - R * .2, R * .1, Ox, Oy, R);
        gr.addColorStop(0, '#2f6fb8'); gr.addColorStop(1, '#173c78');
        var halo = g.createRadialGradient(Ox, Oy, R * .96, Ox, Oy, R * 1.14); halo.addColorStop(0, 'rgba(120,180,255,.35)'); halo.addColorStop(1, 'rgba(120,180,255,0)');
        g.fillStyle = halo; g.beginPath(); g.arc(Ox, Oy, R * 1.14, 0, TAU); g.fill();
        var rows = []; for (var k = -6; k <= 6; k++) rows.push(Oy + k * 28);
        rays(g, 14, rows, function (y) { var dy = y - Oy; return Math.abs(dy) < R - 1 ? Ox - Math.sqrt(R * R - dy * dy) : null; }, t, Ox);
        g.fillStyle = gr; g.beginPath(); g.arc(Ox, Oy, R, 0, TAU); g.fill();
        g.fillStyle = 'rgba(3,5,18,.55)'; g.beginPath(); g.arc(Ox, Oy, R, -Math.PI / 2, Math.PI / 2); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.5; g.beginPath(); g.arc(Ox, Oy, R, 0, TAU); g.stroke();
        // parallèles particuliers : cordes perpendiculaires à l'axe
        var n = [-Math.sin(dec * D2R), Math.cos(dec * D2R)], m = [Math.cos(dec * D2R), Math.sin(dec * D2R)];   // axe (vers le N) et direction des parallèles, y vers le haut
        function chord(psi, col, lw, txtL) {
          var s = Math.sin(psi * D2R), c = Math.cos(psi * D2R), C = [Ox + R * s * n[0], Oy - R * s * n[1]];
          var p0 = [C[0] - R * c * m[0], C[1] + R * c * m[1]], p1 = [C[0] + R * c * m[0], C[1] - R * c * m[1]];
          line(p0, p1, col, lw);
          if (txtL) txt(g, txtL, p1[0] + 8, p1[1] + 4, col, 12.5, 'left', 600, HALO);
        }
        chord(66.5, 'rgba(90,220,255,.85)', 1.6, 'cercle polaire'); chord(-66.5, 'rgba(90,220,255,.85)', 1.6, 'cercle polaire');
        chord(23.5, 'rgba(255,165,60,.85)', 1.6, 'tropique'); chord(-23.5, 'rgba(255,165,60,.85)', 1.6, 'tropique');
        chord(0, '#ffffff', 2.2, 'équateur');
        // axe des pôles
        var pN = [Ox + R * 1.28 * n[0], Oy - R * 1.28 * n[1]], pS = [Ox - R * 1.22 * n[0], Oy + R * 1.22 * n[1]];
        line(pS, [Ox + R * n[0], Oy - R * n[1]], 'rgba(232,236,255,.75)', 2);
        S.arrow(g, Ox + R * n[0], Oy - R * n[1], pN[0], pN[1], 'rgba(232,236,255,.9)', 2.2, 10);
        txt(g, 'N', pN[0] + 10, pN[1] + 4, '#e8ecff', 15, 'left', 700, HALO);
        // point B où les rayons sont perpendiculaires au sol, prolongé en pointillés jusqu'au centre
        var B = [Ox - R, Oy];
        line(B, [Ox, Oy], COL.ray, 2, [3, 5]);
        // direction de l'équateur depuis O vers la gauche, et rayon OP
        var Pp = pt(Ox, Oy, aOP, R);
        // angles au centre
        var rD = 58, rP = 92, rA = 40;
        if (Math.abs(dec) > .3) { sector(Ox, Oy, rD, 180, aEq, CD, .18); label(Ox, Oy, 180, aEq, rD + 16, 'δ', CD); }
        if (Math.abs(lat) > .3) { sector(Ox, Oy, rP, aEq, aOP, CP, .1); label(Ox, Oy, aEq, aOP, rP + 16, 'φ', CP); }
        if (Math.abs(alpha) > .3) { sector(Ox, Oy, rA, 180, aOP, CA, .35); }
        // rayon OP prolongé hors de la Terre : la verticale du lieu
        var Z = pt(Ox, Oy, aOP, R * 1.45);
        line([Ox, Oy], Pp, 'rgba(255,159,208,.7)', 1.6, [6, 5]); line(Pp, Z, 'rgba(255,159,208,.95)', 2, [6, 5]);
        txt(g, 'verticale', Z[0] + (Math.cos(aOP * D2R) < 0 ? -6 : 6), Z[1] - 6, '#ff9fd0', 13, Math.cos(aOP * D2R) < 0 ? 'right' : 'left', 600, HALO);
        // horizon au point P (tangente)
        var sgn = alpha >= 0 ? 1 : -1, aH = aOP + 90 * sgn, aH2 = aH + 180;
        line(pt(Pp[0], Pp[1], aH, 70), pt(Pp[0], Pp[1], aH2, 70), '#7dffb0', 2.6);
        var up = Math.abs(alpha) < 90;
        if (up) {
          // rayon qui arrive en P
          var y = Pp[1];
          g.save(); g.strokeStyle = COL.ray; g.lineWidth = 3; g.shadowColor = COL.ray; g.shadowBlur = 10; g.beginPath(); g.moveTo(14, y); g.lineTo(Pp[0] - 10, y); g.stroke(); g.restore();
          g.fillStyle = COL.ray; g.beginPath(); g.moveTo(Pp[0], y); g.lineTo(Pp[0] - 12, y - 6); g.lineTo(Pp[0] - 12, y + 6); g.closePath(); g.fill();
          // angles en P : |φ − δ| entre la verticale et la direction du Soleil ; élévation h entre l'horizon et la direction du Soleil
          if (Math.abs(alpha) > .3) sector(Pp[0], Pp[1], 42, 180, aOP, CA, .35);
          sector(Pp[0], Pp[1], 64, 180, aH, CH, .3);
          label(Pp[0], Pp[1], 180, aH, 82, 'h', CH);
        }
        // B (Soleil au zénith) et P
        g.save(); g.fillStyle = COL.zen; g.shadowColor = COL.zen; g.shadowBlur = 14; g.beginPath(); g.arc(B[0], B[1], 5.5, 0, TAU); g.fill(); g.restore();
        g.fillStyle = '#fff'; g.strokeStyle = CP; g.lineWidth = 3; g.beginPath(); g.arc(Pp[0], Pp[1], 7, 0, TAU); g.fill(); g.stroke();
        txt(g, 'P', Pp[0] + (Math.cos(aOP * D2R) < 0 ? 6 : 12), Pp[1] + (Math.sin(aOP * D2R) > 0 ? -12 : 22), CP, 17, 'left', 800, HALO);
        txt(g, 'B', B[0] + 8, B[1] + 20, COL.zen, 15, 'left', 800, HALO);
        // légende / calcul
        var lx = 20, ly = 26;
        txt(g, A.dateStr(day), lx, ly, '#ffd166', 22, 'left', 600, HALO);
        var hval = 90 - Math.abs(alpha);
        txt(g, up ? 'h = 90° − |φ − δ| = ' + f1(hval) + '°' : 'Soleil sous l’horizon à midi', W - 18, 30, CH, 20, 'right', 700, HALO);
        txt(g, 'élévation du Soleil à midi en P', W - 18, 50, '#c9d1f5', 13, 'right', 400, HALO);
        txt(g, 'faire glisser P sur le globe', W - 18, Hh - 12, '#7f89b3', 12, 'right');
        function sp(c, s) { return '<span style="color:' + c + ';font-weight:700">' + s + '</span>'; }
        var leg = sp(CD, 'δ = ' + f1(dec) + '°') + ' (latitude de B, où les rayons sont perpendiculaires au sol)<br>' + sp(CP, 'φ = ' + f1(lat) + '°') + ' (latitude de P) · ' + sp(CA, '|φ − δ| = ' + f1(Math.abs(alpha)) + '°') + ' (angle au centre = angle en P)';
        read.innerHTML = leg + '<br>' + (up
          ? 'Élévation du Soleil à midi en P : ' + sp(CH, 'h = 90° − |φ − δ| = 90° − ' + f1(Math.abs(alpha)) + '° = ' + f1(hval) + '°')
          : '|φ − δ| > 90° : le Soleil <b>ne se lève pas</b> de la journée en P (nuit polaire).');
      }
    };
  });
})();
