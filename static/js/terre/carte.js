/* Terre — animations « se repérer », « plus court chemin » et « projections cartographiques » */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, SP = S.sph, P = S.proj, TAU = U.TAU, D2R = U.D2R;
  var INK = '#eef1ff', MUT = '#a9b2d6', GOLD = '#ffd166', BLUE = '#5cc8ff', ROSE = '#ff6fb5', MINT = '#38f0c4', VIOL = '#a794ff';
  function txt(g, s, x, y, col, size, al, w, halo) { return U.rich(g, s, x, y, col || INK, size || 16, al || 'left', w || 400, halo); }
  function panel(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r || 16); }
  function wrapLon(l) { return ((l + 540) % 360) - 180; }
  /* rotation en douceur du globe vers (lat, lon) */
  function easeAngle(cur, tgt, k) { var d = wrapLon(tgt - cur); return cur + d * k; }

  /* ======================================================= Latitude et longitude */
  S.register('coords', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, G = S.makeGlobe(190);
    var lat0 = 20, lon0 = -10, tl = lat0, tn = lon0, P0 = SP.villes.bordeaux.slice(1), auto = true, mv = null;
    var ctrl = UI.row(root);
    var keys = ['bordeaux', 'greenwich', 'quito', 'portland', 'tokyo', 'lecap'];
    UI.chips(ctrl, keys.map(function (k) { return { id: k, label: SP.villes[k][0] }; }), {
      value: 'bordeaux', color: BLUE, onchange: function (id) { var v = SP.villes[id]; P0 = [v[1], v[2]]; tl = U.clamp(v[1] * .6, -50, 50); tn = v[2]; auto = false; }
    });
    var read = UI.readout(root);
    var last = null;
    S.pointer(st, {
      down: function (x, y) { last = [x, y, x, y]; auto = false; },
      drag: function (x, y) { if (!last) return; tn -= (x - last[0]) * .45; tl = U.clamp(tl + (y - last[1]) * .45, -85, 85); lon0 = tn; lat0 = tl; last[0] = x; last[1] = y; },
      up: function () {
        if (last && Math.hypot(last[0] - last[2], last[1] - last[3]) < 4) { var q = G.inv(last[2] - 250, last[3] - 225, lat0, lon0); if (q) P0 = q; }
        last = null;
      }
    });
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        if (auto) { tn += dt * 7; }
        lat0 = U.lerp(lat0, tl, Math.min(1, dt * 5)); lon0 = easeAngle(lon0, tn, Math.min(1, dt * 5));
        g.clearRect(0, 0, W, Hh);
        var cx = 250, cy = 225;
        G.draw(g, cx, cy, lat0, lon0);
        G.grat(g, cx, cy, lat0, lon0, 30);
        var d = G.dot(g, cx, cy, P0[0], P0[1], lat0, lon0, ROSE, 6);
        if (d) {
          // méridien et parallèle du point
          var m = [], q = []; for (var a = -90; a <= 90; a += 3) m.push([a, P0[1]]); for (var b = -180; b <= 180; b += 3) q.push([P0[0], b]);
          G.line(g, cx, cy, m, lat0, lon0, { color: ROSE, lw: 2.2, glow: 8 }); G.line(g, cx, cy, q, lat0, lon0, { color: MINT, lw: 2.2, glow: 8 });
        }
        txt(g, 'équateur', 40, 428, GOLD, 13, 'left', 600); txt(g, 'méridien de Greenwich', 130, 428, '#ff8fc7', 13, 'left', 600);
        // schémas
        var phi = P0[0] * D2R, lam = wrapLon(P0[1]) * D2R;
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 490, 10, 400, 420, 18); g.fill();
        function circ(x, y, r) { g.strokeStyle = 'rgba(160,225,255,.8)'; g.lineWidth = 2; g.fillStyle = 'rgba(30,110,200,.28)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke(); }
        // latitude
        var ax = 595, ay = 150, r = 66;
        txt(g, 'Latitude φ', ax, 40, MINT, 17, 'center', 700);
        circ(ax, ay, r);
        g.strokeStyle = GOLD; g.lineWidth = 2.2; g.beginPath(); g.moveTo(ax - r - 12, ay); g.lineTo(ax + r + 12, ay); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.4)'; g.setLineDash([5, 5]); g.lineWidth = 1.4; g.beginPath(); g.moveTo(ax, ay - r - 12); g.lineTo(ax, ay + r + 12); g.stroke(); g.setLineDash([]);
        var px = ax + r * Math.cos(phi), py = ay - r * Math.sin(phi);
        g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(ax, ay); g.lineTo(px, py); g.stroke();
        g.strokeStyle = MINT; g.lineWidth = 3.4; g.beginPath(); g.arc(ax, ay, 38, -phi, 0); g.stroke();
        g.fillStyle = ROSE; g.beginPath(); g.arc(px, py, 6, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke();
        txt(g, 'N', ax, ay - r - 18, '#fff', 13, 'center', 700); txt(g, 'S', ax, ay + r + 28, '#fff', 13, 'center', 700);
        txt(g, 'coupe dans le plan du méridien', ax, 258, MUT, 12, 'center');
        txt(g, SP.fmtLat(P0[0]), ax, 284, MINT, 20, 'center', 700);
        // longitude
        var bx = 790, by = 150;
        txt(g, 'Longitude λ', bx, 40, ROSE, 17, 'center', 700);
        circ(bx, by, r);
        g.strokeStyle = '#ff8fc7'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by - r - 12); g.stroke();
        var qx = bx - r * Math.sin(lam), qy = by - r * Math.cos(lam);
        g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, by); g.lineTo(qx, qy); g.stroke();
        g.strokeStyle = ROSE; g.lineWidth = 3.4; g.beginPath(); if (lam >= 0) g.arc(bx, by, 38, -Math.PI / 2 - lam, -Math.PI / 2); else g.arc(bx, by, 38, -Math.PI / 2, -Math.PI / 2 - lam); g.stroke();
        g.fillStyle = ROSE; g.beginPath(); g.arc(qx, qy, 6, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke();
        txt(g, 'Greenwich', bx + 8, by - r - 18, '#ff8fc7', 13, 'left', 700);
        txt(g, 'E', bx - r - 14, by + 5, '#fff', 13, 'center', 700); txt(g, 'O', bx + r + 14, by + 5, '#fff', 13, 'center', 700);
        txt(g, 'vue du dessus du pôle Nord', bx, 258, MUT, 12, 'center');
        txt(g, SP.fmtLon(P0[1]), bx, 284, ROSE, 20, 'center', 700);
        // rappel
        txt(g, 'Latitude : de −90° (pôle Sud) à +90° (pôle Nord),', 510, 322, INK, 15); txt(g, 'à partir de l’équateur.', 510, 342, INK, 15);
        txt(g, 'Longitude : de −180° à +180°,', 510, 372, INK, 15); txt(g, 'à partir du méridien de Greenwich (convention).', 510, 392, INK, 15);
        txt(g, 'Glisser le globe · cliquer pour placer un point', 690, 421, MUT, 12, 'center');
        var nm = ''; keys.forEach(function (k) { var v = SP.villes[k]; if (Math.abs(v[1] - P0[0]) < .01 && Math.abs(v[2] - P0[1]) < .01) nm = v[0] + ' : '; });
        read.innerHTML = (nm ? '<b>' + nm + '</b>' : '<b>Point choisi : </b>') + 'latitude <b>' + SP.fmtLat(P0[0]) + '</b>, longitude <b>' + SP.fmtLon(P0[1]) + '</b> (soit ' + U.fr(P0[0], 2) + '° ; ' + U.fr(wrapLon(P0[1]), 2) + '°).';
      }
    };
  });

  /* ======================================================= Plus court chemin sur une sphère */
  var landMap = null;
  function landImage() {
    if (landMap) return landMap;
    var c = document.createElement('canvas'); c.width = 720; c.height = 360;
    var cg = c.getContext('2d'), im = cg.createImageData(720, 360), m = S.geo.mask(), d = im.data;
    for (var i = 0; i < 720 * 360; i++) {
      var o = i * 4, y = Math.floor(i / 720), lat = 90 - y / 2;
      if (m[i]) { var ice = Math.abs(lat) > 66; d[o] = ice ? 225 : 70; d[o + 1] = ice ? 238 : 150; d[o + 2] = ice ? 248 : 86; } else { d[o] = 22; d[o + 1] = 70; d[o + 2] = 150; }
      d[o + 3] = 255;
    }
    cg.putImageData(im, 0, 0); return (landMap = c);
  }
  S.landImage = landImage;

  S.register('plus-court', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, G = S.makeGlobe(168);
    var trips = {
      bp: ['Bordeaux', 'Portland', 'bordeaux', 'portland'], pn: ['Paris', 'New York', 'paris', 'newyork'], pt: ['Paris', 'Tokyo', 'paris', 'tokyo'],
      cs: ['Le Cap', 'Sydney', 'lecap', 'sydney'], qs: ['Quito', 'Singapour', 'quito', 'singapour']
    };
    var cur = null, lat0 = 40, lon0 = -50, tl = 40, tn = -50, s0 = 0, tm = 0;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'bp', label: 'Bordeaux → Portland' }, { id: 'pn', label: 'Paris → New York' }, { id: 'pt', label: 'Paris → Tokyo' }, { id: 'cs', label: 'Le Cap → Sydney' }, { id: 'qs', label: 'Quito → Singapour' }], {
      value: 'bp', color: BLUE, onchange: function (id) { setTrip(id); }
    });
    UI.btn(ctrl, '▶ Départ', function () { s0 = tm; }, 'main');
    var read = UI.readout(root);
    function setTrip(id) {
      var t = trips[id], a = SP.villes[t[2]], b = SP.villes[t[3]];
      cur = { name: t[0] + ' → ' + t[1], a: a, b: b, na: t[0], nb: t[1] };
      cur.gc = SP.gc(a[1], a[2], b[1], b[2], 160); cur.sl = SP.straight(a[1], a[2], b[1], b[2], 160);
      cur.Lg = SP.pathLen(cur.gc); cur.Ls = SP.pathLen(cur.sl);
      var mid = cur.gc[80]; tl = U.clamp(mid[0], -70, 70); tn = mid[1];
      s0 = tm;
    }
    function cum(pts) { var c = [0]; for (var i = 1; i < pts.length; i++) c.push(c[i - 1] + SP.dist(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1])); return c; }
    function at(pts, cu, d) {
      if (d >= cu[cu.length - 1]) return pts[pts.length - 1];
      var i = 1; while (cu[i] < d) i++; var f = (d - cu[i - 1]) / (cu[i] - cu[i - 1] || 1);
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f];
    }
    setTrip('bp');
    return {
      frame: function (t, dt) {
        if (!st.fit()) return; tm = t;
        lat0 = U.lerp(lat0, tl, Math.min(1, dt * 3)); lon0 = easeAngle(lon0, tn, Math.min(1, dt * 3));
        g.clearRect(0, 0, W, Hh);
        var cx = 190, cy = 210;
        G.draw(g, cx, cy, lat0, lon0);
        G.grat(g, cx, cy, lat0, lon0, 30);
        G.line(g, cx, cy, cur.sl, lat0, lon0, { color: ROSE, lw: 3, glow: 8 });
        G.line(g, cx, cy, cur.gc, lat0, lon0, { color: GOLD, lw: 3.4, glow: 10 });
        G.dot(g, cx, cy, cur.a[1], cur.a[2], lat0, lon0, '#fff', 5, cur.na, 8, 18);
        G.dot(g, cx, cy, cur.b[1], cur.b[2], lat0, lon0, '#fff', 5, cur.nb, 8, 18);
        // avions (course)
        var cg = cur._cg || (cur._cg = cum(cur.gc)), cs = cur._cs || (cur._cs = cum(cur.sl));
        var v = 1500, el = Math.max(0, t - s0) * v, pause = 1.2 * v;
        var dg = Math.min(cur.Lg, el), ds = Math.min(cur.Ls, el);
        if (el > cur.Ls + pause) s0 = t;
        var pg = at(cur.gc, cg, dg), ps = at(cur.sl, cs, ds);
        G.dot(g, cx, cy, pg[0], pg[1], lat0, lon0, GOLD, 7); G.dot(g, cx, cy, ps[0], ps[1], lat0, lon0, ROSE, 7);
        // carte plate (équirectangulaire)
        var mx = 405, my = 80, mw = 480, mh = 240;
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 392, 8, 502, 424, 18); g.fill();
        txt(g, 'la même situation sur une carte plate', 643, 40, MUT, 14, 'center', 600);
        g.save(); panel(g, mx, my, mw, mh, 10); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(landImage(), mx, my, mw, mh);
        g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1;
        for (var la = -60; la <= 60; la += 30) { var yy = my + (90 - la) / 180 * mh; g.beginPath(); g.moveTo(mx, yy); g.lineTo(mx + mw, yy); g.stroke(); }
        for (var lo = -150; lo <= 150; lo += 30) { var xx = mx + (lo + 180) / 360 * mw; g.beginPath(); g.moveTo(xx, my); g.lineTo(xx, my + mh); g.stroke(); }
        function mp(p) { return [mx + (wrapLon(p[1]) + 180) / 360 * mw, my + (90 - p[0]) / 180 * mh]; }
        function path(pts, col, lw) {
          g.strokeStyle = col; g.lineWidth = lw; g.shadowColor = col; g.shadowBlur = 8; g.beginPath();
          pts.forEach(function (p, i) { var q = mp(p); if (i === 0 || Math.abs(p[1] - pts[i - 1][1]) > 180) g.moveTo(q[0], q[1]); else g.lineTo(q[0], q[1]); });
          g.stroke(); g.shadowBlur = 0;
        }
        path(cur.sl, ROSE, 3); path(cur.gc, GOLD, 3.4);
        [cur.a, cur.b].forEach(function (c) { var q = mp([c[1], c[2]]); g.fillStyle = '#fff'; g.beginPath(); g.arc(q[0], q[1], 4.5, 0, TAU); g.fill(); });
        var q1 = mp(pg), q2 = mp(ps);
        g.fillStyle = GOLD; g.beginPath(); g.arc(q1[0], q1[1], 6.5, 0, TAU); g.fill(); g.fillStyle = ROSE; g.beginPath(); g.arc(q2[0], q2[1], 6.5, 0, TAU); g.fill();
        g.restore();
        g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1.5; panel(g, mx, my, mw, mh, 10); g.stroke();
        // légende
        var L = 350;
        g.strokeStyle = GOLD; g.lineWidth = 4; g.beginPath(); g.moveTo(420, L); g.lineTo(450, L); g.stroke();
        txt(g, 'arc de grand cercle', 458, L + 5, GOLD, 16, 'left', 700); txt(g, U.fr(cur.Lg, 0) + ' km', 870, L + 5, GOLD, 18, 'right', 700);
        g.strokeStyle = ROSE; g.beginPath(); g.moveTo(420, L + 34); g.lineTo(450, L + 34); g.stroke();
        txt(g, 'ligne droite sur la carte plate', 458, L + 39, ROSE, 16, 'left', 700); txt(g, U.fr(cur.Ls, 0) + ' km', 870, L + 39, ROSE, 18, 'right', 700);
        var gain = cur.Ls - cur.Lg;
        read.innerHTML = '<b>' + cur.name + '</b> : le grand cercle est plus court de <b>' + U.fr(gain, 0) + ' km</b> (' + U.fr(gain / cur.Ls * 100, 0) + ' %) — sur le globe, c’est la route la plus « tendue ». Sur la carte plate, il paraît <b>courbe</b> !';
      }
    };
  });

  /* ======================================================= Triangle à trois angles droits */
  S.register('triangle', function (root) {
    var W = 900, Hh = 400, st = S.stage(root, W, Hh), g = st.g, G = S.makeGlobe(170);
    var lat0 = 28, lon0 = 40, tn = 40, drag = false, last = null;
    var ctrl = UI.row(root);
    var read = UI.readout(root);
    S.pointer(st, { down: function (x, y) { drag = true; last = [x, y]; }, drag: function (x, y) { tn -= (x - last[0]) * .4; lat0 = U.clamp(lat0 + (y - last[1]) * .4, -80, 80); last = [x, y]; }, up: function () { drag = false; } });
    var A = [90, 0], B = [0, 0], C = [0, 90];
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        if (!drag) tn += dt * 5; lon0 = easeAngle(lon0, tn, 1);
        g.clearRect(0, 0, W, Hh);
        var cx = 250, cy = 205;
        G.draw(g, cx, cy, lat0, lon0); G.grat(g, cx, cy, lat0, lon0, 30);
        // aire du triangle : remplissage sur le globe (grille de points)
        var pts = [];
        for (var la = 0; la <= 90; la += 1.5) for (var lo = 0; lo <= 90; lo += 1.5) { var v = G.xyz(la, lo, lat0, lon0); if (v[2] > 0) pts.push([cx + 170 * v[0], cy - 170 * v[1]]); }
        g.fillStyle = 'rgba(255,209,102,.16)'; pts.forEach(function (p) { g.fillRect(p[0] - 2.6, p[1] - 2.6, 5.2, 5.2); });
        var s1 = []; for (var a = 0; a <= 90; a += 3) s1.push([a, 0]);
        var s2 = []; for (a = 0; a <= 90; a += 3) s2.push([a, 90]);
        var s3 = []; for (a = 0; a <= 90; a += 3) s3.push([0, a]);
        [s1, s2, s3].forEach(function (s) { G.line(g, cx, cy, s, lat0, lon0, { color: '#fff', lw: 3.2, glow: 6 }); });
        G.dot(g, cx, cy, 90, 0, lat0, lon0, ROSE, 6.5, 'pôle Nord', 10, -10); G.dot(g, cx, cy, 0, 0, lat0, lon0, ROSE, 6.5, '', 0, 0); G.dot(g, cx, cy, 0, 90, lat0, lon0, ROSE, 6.5, '', 0, 0);
        // angles droits aux sommets
        [[0, 0], [0, 90], [90, 0]].forEach(function (p) {
          var v = G.xyz(p[0], p[1], lat0, lon0); if (v[2] > .15) txt(g, '90°', cx + 170 * v[0] + 12, cy - 170 * v[1] + 22, GOLD, 17, 'left', 800, 'rgba(4,6,20,.95)');
        });
        // texte à droite
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 480, 14, 410, 372, 18); g.fill();
        txt(g, 'Un triangle sur la sphère…', 685, 54, MINT, 19, 'center', 700);
        txt(g, 'a trois angles droits :', 685, 84, INK, 17, 'center');
        txt(g, '90° + 90° + 90° = 270°', 685, 130, GOLD, 26, 'center', 800);
        txt(g, 'Dans un plan, la somme des angles', 685, 192, INK, 16, 'center'); txt(g, 'd’un triangle vaut toujours 180°.', 685, 214, INK, 16, 'center');
        txt(g, 'La sphère n’est pas « plate » :', 685, 262, ROSE, 17, 'center', 700);
        txt(g, 'on ne peut pas l’aplatir', 685, 288, INK, 16, 'center'); txt(g, 'sans la déformer.', 685, 310, INK, 16, 'center');
        txt(g, 'glisser pour faire tourner', 685, 368, MUT, 13, 'center');
        read.innerHTML = 'Le triangle <b>pôle Nord – (0°, 0°) – (0°, 90° E)</b> : ses trois côtés sont des arcs de grand cercle perpendiculaires entre eux.';
      }
    };
  });

  /* ======================================================= Projections cartographiques */
  S.register('projections', function (root) {
    var W = 900, Hh = 410, st = S.stage(root, W, Hh), g = st.g;
    var BW = 660, BH = 330, CXm = 360, CYm = 195, QL = 1.5;
    var cur = P.byId.mercator, prev = cur, mix = 1, tissot = false, grat = true;
    var circ = { la: 72, lo: -40 }, drag = false;
    var cache = {}, nodes = {};
    var ctrl = UI.row(root);
    var chips = UI.chips(ctrl, P.list.map(function (p) { return { id: p.id, label: p.nom, color: p.fr ? '#4f8bff' : null }; }), {
      value: 'mercator', onchange: function (id) { if (P.byId[id] === cur) return; prev = cur; cur = P.byId[id]; mix = 0; showRead(); }
    });
    var ctrl2 = UI.row(root);
    var opts = UI.chips(ctrl2, [{ id: 'grat', label: 'Méridiens et parallèles' }, { id: 'tissot', label: 'Cercles de Tissot' }], { multi: true, value: ['grat'], color: VIOL, onchange: function () { grat = opts.has('grat'); tissot = opts.has('tissot'); } });
    var read = UI.readout(root);
    function showRead() { read.innerHTML = '<b>' + cur.nom + '</b> (' + cur.an + ') — ' + cur.txt; }
    showRead();
    function sc(p) { return P.fit(p, BW, BH); }
    function xyOf(p, la, lo) { var q = P.xy(p, sc(p), la, lo); return [CXm + q[0], CYm + q[1]]; }
    function pos(la, lo) {
      var a = xyOf(cur, la, lo);
      if (mix >= 1) return a;
      var b = xyOf(prev, la, lo), e = U.ease(mix);
      return [b[0] + (a[0] - b[0]) * e, b[1] + (a[1] - b[1]) * e];
    }
    function landBitmap(p) {
      if (cache[p.id]) return cache[p.id];
      var c = document.createElement('canvas'); c.width = W * QL; c.height = Hh * QL;
      var cg = c.getContext('2d'); cg.scale(QL, QL);
      var m = S.geo.mask(), s = sc(p), run = 6;
      cg.fillStyle = '#4f9d5a'; cg.beginPath();
      for (var y = 0; y < 360; y++) {
        var la1 = 90 - y / 2, la0 = la1 - .5;
        if (la1 > p.lmax + .5 || la0 < -p.lmax - .5) continue;
        var x = 0;
        while (x < 720) {
          if (!m[y * 720 + x]) { x++; continue; }
          var x1 = x; while (x1 < 720 && m[y * 720 + x1] && x1 - x < run) x1++;
          var lo0 = -180 + x / 2, lo1 = -180 + x1 / 2;
          var a = P.xy(p, s, Math.min(la1, p.lmax), lo0), b = P.xy(p, s, Math.min(la1, p.lmax), lo1), c2 = P.xy(p, s, Math.max(la0, -p.lmax), lo1), d = P.xy(p, s, Math.max(la0, -p.lmax), lo0);
          cg.moveTo(CXm + a[0], CYm + a[1]); cg.lineTo(CXm + b[0], CYm + b[1]); cg.lineTo(CXm + c2[0], CYm + c2[1]); cg.lineTo(CXm + d[0], CYm + d[1]); cg.closePath();
          x = x1;
        }
      }
      cg.fill();
      return (cache[p.id] = c);
    }
    function nodeList(p) {
      if (nodes[p.id]) return nodes[p.id];
      var out = [], s = sc(p);
      for (var la = -p.lmax; la <= p.lmax; la += 2) for (var lo = -180; lo <= 180; lo += 2) { var q = P.xy(p, s, la, lo); out.push([CXm + q[0], CYm + q[1], la, lo]); }
      return (nodes[p.id] = out);
    }
    function place(x, y) {
      var L = nodeList(cur), best = 1e12, bi = 0;
      for (var i = 0; i < L.length; i++) { var dx = L[i][0] - x, dy = L[i][1] - y, d = dx * dx + dy * dy; if (d < best) { best = d; bi = i; } }
      if (best < 60 * 60) { circ.la = L[bi][2]; circ.lo = L[bi][3]; }
    }
    S.pointer(st, { down: function (x, y) { drag = true; place(x, y); }, drag: function (x, y) { place(x, y); }, up: function () { drag = false; } });
    // pré-calcul progressif des cartes
    var qi = 0;
    function warm() { if (qi < P.list.length) { landBitmap(P.list[qi++]); setTimeout(warm, 40); } }
    setTimeout(warm, 400);
    function circleArea(p, la, lo) {
      var ring = [], ar = 0;
      for (var i = 0; i < 48; i++) { var q = SP.dest(la, lo, 1000 / S.RT, i / 48 * TAU); ring.push(xyOf(p, q[0], q[1])); }
      for (i = 0; i < 48; i++) { var A = ring[i], B = ring[(i + 1) % 48]; ar += A[0] * B[1] - B[0] * A[1]; }
      return { ring: ring, area: Math.abs(ar) / 2 };
    }
    function ringMorph(la, lo) {
      var out = [];
      for (var i = 0; i < 48; i++) { var q = SP.dest(la, lo, 1000 / S.RT, i / 48 * TAU); out.push(pos(q[0], q[1])); }
      return out;
    }
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        if (mix < 1) mix = Math.min(1, mix + dt / .9);
        g.clearRect(0, 0, W, Hh);
        // fond de carte (océan) : contour = méridiens ±180°
        var outline = [], la, lo;
        for (var ii = 0; ii <= 60; ii++) outline.push(pos(-cur.lmax + 2 * cur.lmax * ii / 60, -180));
        for (ii = 60; ii >= 0; ii--) outline.push(pos(-cur.lmax + 2 * cur.lmax * ii / 60, 180));
        g.beginPath(); outline.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath();
        var og = g.createLinearGradient(0, 20, 0, 380); og.addColorStop(0, '#1b66b8'); og.addColorStop(1, '#0d3a80'); g.fillStyle = og; g.fill();
        g.save(); g.clip();
        if (mix >= 1) g.drawImage(landBitmap(cur), 0, 0, W, Hh);
        else { var e = U.ease(mix); g.globalAlpha = 1 - e; g.drawImage(landBitmap(prev), 0, 0, W, Hh); g.globalAlpha = e; g.drawImage(landBitmap(cur), 0, 0, W, Hh); g.globalAlpha = 1; }
        if (grat) {
          g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1;
          for (lo = -150; lo <= 150; lo += 30) { g.beginPath(); for (la = -cur.lmax; la <= cur.lmax; la += 5) { var q = pos(la, lo); if (la === -cur.lmax) g.moveTo(q[0], q[1]); else g.lineTo(q[0], q[1]); } g.stroke(); }
          for (la = -60; la <= 60; la += 30) { g.strokeStyle = la === 0 ? 'rgba(255,209,102,.8)' : 'rgba(255,255,255,.3)'; g.lineWidth = la === 0 ? 1.8 : 1; g.beginPath(); for (lo = -180; lo <= 180; lo += 5) { var q2 = pos(la, lo); if (lo === -180) g.moveTo(q2[0], q2[1]); else g.lineTo(q2[0], q2[1]); } g.stroke(); }
        }
        if (tissot) {
          for (la = -60; la <= 60; la += 30) for (lo = -150; lo <= 150; lo += 60) {
            var ring = []; for (var i = 0; i < 28; i++) { var d = SP.dest(la, lo, 700 / S.RT, i / 28 * TAU); ring.push(pos(d[0], d[1])); }
            g.beginPath(); ring.forEach(function (q, j) { if (j) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath();
            g.fillStyle = 'rgba(255,111,181,.5)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1; g.stroke();
          }
        }
        // cercle de référence (équateur) et cercle déplaçable
        var ref = ringMorph(2, 20), mov = ringMorph(circ.la, circ.lo);
        function draw(pts, fill, stroke, dash) { g.beginPath(); pts.forEach(function (q, j) { if (j) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = stroke; g.lineWidth = 2.4; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]); }
        draw(ref, 'rgba(56,240,196,.4)', '#38f0c4'); draw(mov, 'rgba(255,209,102,.5)', '#ffd166');
        g.restore();
        g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1.6; g.beginPath(); outline.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.stroke();
        // colonne de droite
        var rx = 722;
        txt(g, cur.nom, rx, 40, cur.fr ? '#8fb6ff' : GOLD, 22, 'left', 800);
        txt(g, cur.an, rx, 62, MUT, 14);
        function flag(y, label, ok) { txt(g, ok ? '✔' : '✘', rx, y, ok ? '#35e08a' : '#ff6f7f', 22, 'left', 800); txt(g, label, rx + 28, y - 1, INK, 15, 'left', 600); }
        flag(104, 'angles conservés', cur.conf); flag(136, 'aires conservées', cur.aire);
        if (cur.comp) txt(g, 'compromis entre les deux', rx, 168, VIOL, 14, 'left', 700);
        if (cur.fr) txt(g, '🇫🇷 choisie par la France', rx, 168, '#8fb6ff', 14, 'left', 700);
        if (cur.id === 'equalearth') txt(g, 'soutenue par l’Union africaine', rx, 168, MINT, 13, 'left', 700);
        // mesure des cercles
        var A1 = circleArea(cur, circ.la, circ.lo).area, A0 = circleArea(cur, 2, 20).area, ratio = A1 / A0;
        g.fillStyle = 'rgba(255,255,255,.06)'; panel(g, rx - 8, 200, 180, 130, 14); g.fill();
        txt(g, 'cercle de 1 000 km', rx + 4, 224, INK, 14, 'left', 700);
        g.fillStyle = '#ffd166'; g.beginPath(); g.arc(rx + 10, 246, 6, 0, TAU); g.fill(); txt(g, SP.fmtLat(circ.la).replace(' ', ' '), rx + 24, 251, GOLD, 14, 'left', 600);
        g.fillStyle = '#38f0c4'; g.beginPath(); g.arc(rx + 10, 270, 6, 0, TAU); g.fill(); txt(g, 'équateur (réf.)', rx + 24, 275, MINT, 14, 'left', 600);
        txt(g, 'aire du jaune / vert :', rx + 4, 302, MUT, 13);
        txt(g, '× ' + U.fr(ratio, ratio < 10 ? 2 : 1), rx + 4, 324, ratio > 1.08 || ratio < .92 ? ROSE : '#35e08a', 22, 'left', 800);
        txt(g, 'glisser sur la carte pour déplacer le cercle jaune', 360, 402, MUT, 13, 'center');
      }
    };
  });
  /* ======================================================= Globe de la page de titre */
  S.register('hero-globe', function (root) {
    var st = S.stage(root, 700, 700), g = st.g, G = S.makeGlobe(300, 1.05), lon = -20, acc = 1;
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        lon += dt * 5; acc += dt; if (acc < .12) return; acc = 0;
        g.clearRect(0, 0, 700, 700);
        G.draw(g, 350, 350, 22, lon, { R: 285 });
      }
    };
  });
})();
