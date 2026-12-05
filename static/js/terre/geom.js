/* Terre — outils géométriques communs : globe orthographique ombré, grands cercles, projections cartographiques.
   Repose sur static/js/soleil/core.js (S.util, S.stage, S.ui…) et static/js/soleil/geo.js (masque terre/mer). */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, TAU = U.TAU, D2R = U.D2R;
  var RT = 6371; // rayon terrestre moyen, km
  S.RT = RT;


  /* Petite Terre « photo » (même rendu que dans la présentation Soleil) */
  if (!S.drawEarth) S.drawEarth = function (g, x, y, r, rot) {
    var gr = g.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r);
    gr.addColorStop(0, '#8fd3ff'); gr.addColorStop(.55, '#2f86e0'); gr.addColorStop(1, '#0b2a70');
    g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip();
    g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    g.fillStyle = 'rgba(70,170,80,.9)';
    var o = (rot || 0) % TAU;
    [[-.2, -.15, .38, .26], [.35, .22, .26, .3], [-.5, .35, .2, .14], [.1, -.55, .22, .12]].forEach(function (b) {
      var bx = x + (((b[0] + o / TAU * 2 + 1.5) % 2) - 1) * r * 1.1;
      g.beginPath(); g.ellipse(bx, y + b[1] * r, b[2] * r, b[3] * r, 0.3, 0, TAU); g.fill();
    });
    var sh = g.createRadialGradient(x - r * .5, y - r * .5, r * .2, x, y, r * 1.1);
    sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,30,.55)');
    g.fillStyle = sh; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    g.restore();
    g.save(); g.strokeStyle = 'rgba(120,200,255,.6)'; g.lineWidth = Math.max(1, r * .06);
    g.shadowColor = '#5cc8ff'; g.shadowBlur = r * .5; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.restore();
  };

  /* ---------------------------------------------------------------- sphère */
  var SP = S.sph = {};
  /** distance orthodromique (km) entre deux points (degrés) */
  SP.dist = function (la1, lo1, la2, lo2) {
    var a = la1 * D2R, b = la2 * D2R, dl = (lo2 - lo1) * D2R;
    var c = Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos(dl);
    return RT * Math.acos(U.clamp(c, -1, 1));
  };
  function toV(la, lo) { la *= D2R; lo *= D2R; return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]; }
  function toLL(v) { return [Math.asin(U.clamp(v[2], -1, 1)) / D2R, Math.atan2(v[1], v[0]) / D2R]; }
  SP.toV = toV; SP.toLL = toLL;
  /** n+1 points [lat, lon] du grand cercle de A à B (interpolation sphérique) */
  SP.gc = function (la1, lo1, la2, lo2, n) {
    var a = toV(la1, lo1), b = toV(la2, lo2), om = Math.acos(U.clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)), out = [];
    var so = Math.sin(om) || 1e-9;
    for (var i = 0; i <= n; i++) {
      var f = i / n, k1 = Math.sin((1 - f) * om) / so, k2 = Math.sin(f * om) / so;
      out.push(toLL([k1 * a[0] + k2 * b[0], k1 * a[1] + k2 * b[1], k1 * a[2] + k2 * b[2]]));
    }
    return out;
  };
  /** « ligne droite sur une carte plate » (interpolation linéaire latitude/longitude) */
  SP.straight = function (la1, lo1, la2, lo2, n) {
    var out = [];
    for (var i = 0; i <= n; i++) { var f = i / n; out.push([la1 + (la2 - la1) * f, lo1 + (lo2 - lo1) * f]); }
    return out;
  };
  SP.pathLen = function (pts) {
    var L = 0;
    for (var i = 1; i < pts.length; i++) L += SP.dist(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]);
    return L;
  };
  /** point à la distance angulaire ang (rad) et au cap brg (rad) de (la, lo) en degrés */
  SP.dest = function (la, lo, ang, brg) {
    var p = la * D2R, l = lo * D2R;
    var p2 = Math.asin(Math.sin(p) * Math.cos(ang) + Math.cos(p) * Math.sin(ang) * Math.cos(brg));
    var l2 = l + Math.atan2(Math.sin(brg) * Math.sin(ang) * Math.cos(p), Math.cos(ang) - Math.sin(p) * Math.sin(p2));
    return [p2 / D2R, ((l2 / D2R + 540) % 360) - 180];
  };
  SP.fmtLat = function (la) { return U.fr(Math.abs(la), 1) + '° ' + (la >= 0 ? 'N' : 'S'); };
  SP.fmtLon = function (lo) { lo = ((lo + 540) % 360) - 180; return U.fr(Math.abs(lo), 1) + '° ' + (lo >= 0 ? 'E' : 'O'); };

  /* Villes de référence [nom, lat, lon] */
  SP.villes = {
    bordeaux: ['Bordeaux', 44.84, -0.58], portland: ['Portland', 45.52, -122.68], paris: ['Paris', 48.86, 2.35],
    newyork: ['New York', 40.71, -74.0], tokyo: ['Tokyo', 35.68, 139.69], lecap: ['Le Cap', -33.92, 18.42],
    quito: ['Quito', -0.18, -78.47], greenwich: ['Greenwich', 51.48, 0.0], larochelle: ['La Rochelle', 46.16, -1.15],
    singapour: ['Singapour', 1.35, 103.82], alexandrie: ['Alexandrie', 31.2, 29.92], syene: ['Syène (Assouan)', 24.09, 32.9],
    sydney: ['Sydney', -33.87, 151.21], madrid: ['Madrid', 40.42, -3.7]
  };

  /* ---------------------------------------------------------------- globe orthographique */
  /** Globe de rayon R (px logiques) : rendu pixel par pixel mis en cache, puis tracés vectoriels. */
  S.makeGlobe = function (R, res) {
    var RES = res || 1.35, D = Math.ceil(2 * R * RES), cvs = document.createElement('canvas');
    cvs.width = cvs.height = D;
    var cg = cvs.getContext('2d'), img = cg.createImageData(D, D), data = img.data;
    var n = 0, px = new Float32Array(D * D), py = new Float32Array(D * D), pz = new Float32Array(D * D), sh = new Float32Array(D * D), idx = new Int32Array(D * D);
    for (var j = 0; j < D; j++) for (var i = 0; i < D; i++) {
      var x = (i + .5 - D / 2) / (D / 2), y = -(j + .5 - D / 2) / (D / 2), r2 = x * x + y * y;
      if (r2 >= 1) continue;
      var z = Math.sqrt(1 - r2);
      idx[n] = j * D + i; px[n] = x; py[n] = y; pz[n] = z;
      sh[n] = 0.24 + 0.76 * Math.max(0, -0.38 * x + 0.42 * y + 0.82 * z);
      n++;
    }
    var mask = null, key = '';
    var G = { R: R };
    G.render = function (lat0, lon0) {
      var k = lat0.toFixed(2) + '|' + lon0.toFixed(2); if (k === key) return; key = k;
      if (S.earth) { S.earth.render(n, px, py, pz, sh, idx, data, lat0, lon0, lon0 * .06); cg.putImageData(img, 0, 0); return; }
      if (!mask) mask = S.geo.mask();
      var p0 = lat0 * D2R, s0 = Math.sin(p0), c0 = Math.cos(p0), MW = S.geo.W, MH = S.geo.H;
      for (var m = 0; m < n; m++) {
        var x = px[m], y = py[m], z = pz[m];
        var sp = z * s0 + y * c0, la = Math.asin(sp) / D2R;
        var lo = lon0 + Math.atan2(x, z * c0 - y * s0) / D2R;
        var mx = Math.floor((((lo + 540) % 360) / 360) * MW), my = Math.floor((90 - la) / 180 * MH);
        if (my < 0) my = 0; if (my >= MH) my = MH - 1;
        var land = mask[my * MW + mx], s = sh[m], r, g, b;
        if (land) {
          var al = Math.abs(la);
          if (al > 66) { r = 232; g = 242; b = 250; }
          else { var t = U.clamp((al - 18) / 40, 0, 1); r = 74 + 60 * t; g = 158 - 20 * t; b = 82 + 10 * t; if (al < 28 && al > 12 && Math.abs(lo % 360) < 60) { r += 40; g += 10; } }
        } else { r = 24 + 10 * z; g = 92 + 36 * z; b = 176 + 30 * z; }
        var o = idx[m] * 4;
        data[o] = r * s; data[o + 1] = g * s; data[o + 2] = b * s; data[o + 3] = 255;
        if (!land && s > .88 && z > .6) { var sp2 = (s - .88) * 4; data[o] += 90 * sp2; data[o + 1] += 90 * sp2; data[o + 2] += 60 * sp2; }
      }
      cg.putImageData(img, 0, 0);
    };
    /** dessine le globe centré en (cx, cy) ; opts.halo : halo atmosphérique */
    G.draw = function (g, cx, cy, lat0, lon0, opts) {
      opts = opts || {};
      var rr = opts.R || R;
      G.render(lat0, lon0);
      if (opts.halo !== false) {
        var h = g.createRadialGradient(cx, cy, rr * .96, cx, cy, rr * 1.22);
        h.addColorStop(0, 'rgba(92,200,255,.55)'); h.addColorStop(.35, 'rgba(60,150,255,.22)'); h.addColorStop(1, 'rgba(60,150,255,0)');
        g.fillStyle = h; g.beginPath(); g.arc(cx, cy, rr * 1.22, 0, TAU); g.fill();
      }
      g.drawImage(cvs, cx - rr, cy - rr, 2 * rr, 2 * rr);
      var lim = g.createRadialGradient(cx, cy, rr * .78, cx, cy, rr);
      lim.addColorStop(0, 'rgba(120,200,255,0)'); lim.addColorStop(1, 'rgba(140,215,255,.35)');
      g.fillStyle = lim; g.beginPath(); g.arc(cx, cy, rr, 0, TAU); g.fill();
    };
    /** (lat, lon) degrés -> [x, y, z] unitaires (z > 0 : face visible) */
    G.xyz = function (la, lo, lat0, lon0) {
      var p = la * D2R, dl = (lo - lon0) * D2R, p0 = lat0 * D2R;
      return [Math.cos(p) * Math.sin(dl),
        Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(dl),
        Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(dl)];
    };
    /** pixels logiques relatifs au centre -> [lat, lon] ou null hors du disque */
    G.inv = function (dx, dy, lat0, lon0) {
      var x = dx / R, y = -dy / R, r2 = x * x + y * y;
      if (r2 > 1) return null;
      var z = Math.sqrt(1 - r2), p0 = lat0 * D2R;
      return [Math.asin(U.clamp(z * Math.sin(p0) + y * Math.cos(p0), -1, 1)) / D2R, lon0 + Math.atan2(x, z * Math.cos(p0) - y * Math.sin(p0)) / D2R];
    };
    /** trace une ligne [[lat,lon],…] sur le globe ; la partie cachée est omise (ou en pointillé si opts.back) */
    G.line = function (g, cx, cy, pts, lat0, lon0, opts) {
      opts = opts || {};
      var seg = [], segs = [], vis = null;
      pts.forEach(function (p) {
        var v = G.xyz(p[0], p[1], lat0, lon0), f = v[2] > 0;
        if (vis !== null && f !== vis) { segs.push([seg, vis]); seg = []; }
        seg.push([cx + R * v[0], cy - R * v[1]]); vis = f;
      });
      if (seg.length) segs.push([seg, vis]);
      g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
      segs.forEach(function (sg) {
        if (!sg[1] && !opts.back) return;
        g.beginPath(); sg[0].forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); });
        g.strokeStyle = opts.color || '#fff'; g.lineWidth = opts.lw || 2;
        if (!sg[1]) { g.globalAlpha = .28; g.setLineDash([4, 5]); }
        if (opts.glow && sg[1]) { g.shadowColor = opts.color; g.shadowBlur = opts.glow; }
        g.stroke(); g.setLineDash([]); g.globalAlpha = 1; g.shadowBlur = 0;
      });
      g.restore();
    };
    /** graticule (méridiens / parallèles tous les `step` degrés) */
    G.grat = function (g, cx, cy, lat0, lon0, step, opts) {
      opts = opts || {};
      var la, lo, pts;
      for (la = -90 + step; la < 90; la += step) {
        pts = []; for (lo = -180; lo <= 180; lo += 4) pts.push([la, lo]);
        G.line(g, cx, cy, pts, lat0, lon0, { color: la === 0 ? (opts.eq || '#ffd166') : 'rgba(255,255,255,.32)', lw: la === 0 ? 2.2 : 1 });
      }
      for (lo = -180; lo < 180; lo += step) {
        pts = []; for (la = -90; la <= 90; la += 4) pts.push([la, lo]);
        G.line(g, cx, cy, pts, lat0, lon0, { color: lo === 0 ? (opts.gw || '#ff8fc7') : 'rgba(255,255,255,.32)', lw: lo === 0 ? 2.2 : 1 });
      }
    };
    G.dot = function (g, cx, cy, la, lo, lat0, lon0, col, r, label, lblDx, lblDy, al) {
      var v = G.xyz(la, lo, lat0, lon0);
      if (v[2] <= 0.02) return false;
      var x = cx + R * v[0], y = cy - R * v[1];
      g.save(); g.shadowColor = col; g.shadowBlur = 14; g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, TAU); g.fill(); g.shadowBlur = 0;
      g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.stroke(); g.restore();
      if (label) U.rich(g, label, x + (lblDx == null ? 9 : lblDx), y + (lblDy == null ? -9 : lblDy), '#fff', 15, al || 'left', 600, 'rgba(4,6,20,.9)');
      return [x, y];
    };
    return G;
  };

  /* ------------------------------------------------------- projections cartographiques */
  var P = S.proj = {};
  var PI = Math.PI;
  function mollweide(la, lo) {
    var th = la;
    if (Math.abs(la) > 1.5707) th = la > 0 ? PI / 2 : -PI / 2;
    else for (var i = 0; i < 12; i++) { var d = -(2 * th + Math.sin(2 * th) - PI * Math.sin(la)) / (2 + 2 * Math.cos(2 * th)); th += d; if (Math.abs(d) < 1e-9) break; }
    return [2 * Math.SQRT2 / PI * lo * Math.cos(th), Math.SQRT2 * Math.sin(th)];
  }
  function eckert4(la, lo) {
    var th = la / 2, c = (2 + PI / 2) * Math.sin(la);
    for (var i = 0; i < 14; i++) { var d = -(th + Math.sin(th) * Math.cos(th) + 2 * Math.sin(th) - c) / (2 * Math.cos(th) * (1 + Math.cos(th))); th += d; if (Math.abs(d) < 1e-10) break; }
    return [2 / Math.sqrt(PI * (4 + PI)) * lo * (1 + Math.cos(th)), 2 * Math.sqrt(PI / (4 + PI)) * Math.sin(th)];
  }
  var RB = [[1, 0], [.9986, .062], [.9954, .124], [.99, .186], [.9822, .248], [.973, .31], [.96, .372], [.9427, .434], [.9216, .4958], [.8962, .5571],
    [.8679, .6176], [.835, .6769], [.7986, .7346], [.7597, .7903], [.7186, .8435], [.6732, .8936], [.6213, .9394], [.5722, .9761], [.5322, 1]];
  function robinson(la, lo) {
    var a = Math.abs(la) / D2R / 5, i = Math.min(17, Math.floor(a)), t = a - i;
    function row(k, c) { return RB[U.clamp(k, 0, 18)][c]; }
    function cr(c) { // Catmull-Rom
      var p0 = row(i - 1, c), p1 = row(i, c), p2 = row(i + 1, c), p3 = row(i + 2, c);
      if (i === 0) p0 = c === 0 ? row(1, 0) : -row(1, 1); // symétrie autour de l'équateur
      return .5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
    }
    var plen = cr(0), pdfe = cr(1);
    return [.8487 * plen * lo, 1.3523 * pdfe * (la < 0 ? -1 : 1)];
  }
  function winkel(la, lo) {
    var p1 = Math.acos(2 / PI), al = Math.acos(U.clamp(Math.cos(la) * Math.cos(lo / 2), -1, 1)), sc = al < 1e-9 ? 1 : Math.sin(al) / al;
    return [.5 * (lo * Math.cos(p1) + 2 * Math.cos(la) * Math.sin(lo / 2) / sc), .5 * (la + Math.sin(la) / sc)];
  }
  function equalEarth(la, lo) {
    var A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796;
    var th = Math.asin(Math.sqrt(3) / 2 * Math.sin(la)), t2 = th * th, t6 = t2 * t2 * t2;
    return [2 * Math.sqrt(3) * lo * Math.cos(th) / (3 * (9 * A4 * t6 * t2 + 7 * A3 * t6 + 3 * A2 * t2 + A1)), th * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))];
  }
  /* conf = conserve les angles ; aire = conserve les aires */
  P.list = [
    { id: 'mercator', nom: 'Mercator', an: '1569', fwd: function (la, lo) { return [lo, Math.log(Math.tan(PI / 4 + U.clamp(la, -85 * D2R, 85 * D2R) / 2))]; }, lmax: 85, conf: true, aire: false,
      txt: 'Cylindrique <b>conforme</b> : une route à cap constant est une droite. Mais les aires explosent vers les pôles.' },
    { id: 'plate', nom: 'Équirectangulaire', an: 'Antiquité', fwd: function (la, lo) { return [lo, la]; }, lmax: 90, conf: false, aire: false,
      txt: 'La plus simple : longitude et latitude servent directement de coordonnées. Ni les angles ni les aires ne sont conservés.' },
    { id: 'peters', nom: 'Gall–Peters', an: '1855 · 1973', fwd: function (la, lo) { return [lo * Math.SQRT1_2, Math.sin(la) / Math.SQRT1_2]; }, lmax: 90, conf: false, aire: true,
      txt: 'Cylindrique <b>équivalente</b> : les aires sont exactes, mais les formes sont étirées verticalement près de l’équateur.' },
    { id: 'mollweide', nom: 'Mollweide', an: '1805', fwd: mollweide, lmax: 90, conf: false, aire: true,
      txt: 'Pseudo-cylindrique <b>équivalente</b>, en forme d’ellipse. Formes très déformées sur les bords.' },
    { id: 'eckert4', nom: 'Eckert IV', an: '1906', fwd: eckert4, lmax: 90, conf: false, aire: true, fr: true,
      txt: 'Pseudo-cylindrique <b>équivalente</b>, pôles en segments. Choisie par la France en septembre 2026.' },
    { id: 'equalearth', nom: 'Equal Earth', an: '2018', fwd: equalEarth, lmax: 90, conf: false, aire: true,
      txt: 'Équivalente, d’aspect plus « naturel » ; défendue par la campagne de l’Union africaine.' },
    { id: 'robinson', nom: 'Robinson', an: '1963', fwd: robinson, lmax: 90, conf: false, aire: false, comp: true,
      txt: '<b>Compromis</b> : ni conforme, ni équivalente, mais aucune déformation extrême. Utilisée par le National Geographic de 1988 à 1998.' },
    { id: 'winkel', nom: 'Winkel tripel', an: '1921', fwd: winkel, lmax: 90, conf: false, aire: false, comp: true,
      txt: '<b>Compromis</b> entre angles, aires et distances. Adoptée par le National Geographic depuis 1998.' }
  ];
  P.byId = {};
  P.list.forEach(function (p) {
    P.byId[p.id] = p;
    // emprise de la carte (en unités brutes)
    var xm = 0, ym = 0, la;
    for (la = -p.lmax; la <= p.lmax; la += 1) { var a = p.fwd(la * D2R, PI); xm = Math.max(xm, Math.abs(a[0])); ym = Math.max(ym, Math.abs(a[1])); }
    var b = p.fwd(p.lmax * D2R, 0); ym = Math.max(ym, Math.abs(b[1]));
    p.xm = xm; p.ym = ym;
  });
  /** coordonnées-écran relatives au centre de la boîte (bw × bh), orientées vers le bas pour y */
  P.fit = function (p, bw, bh) { return Math.min(bw / (2 * p.xm), bh / (2 * p.ym)); };
  P.xy = function (p, sc, la, lo) {
    var a = p.fwd(U.clamp(la, -p.lmax, p.lmax) * D2R, lo * D2R);
    return [a[0] * sc, -a[1] * sc];
  };
})();
