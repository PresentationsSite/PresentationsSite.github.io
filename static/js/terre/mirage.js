/* Mirages — (1) trajet des rayons dans les deux types de mirage ; (2) guide d'onde autour de la Terre */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, TAU = U.TAU;
  var INK = '#eef1ff', MUT = '#a9b2d6', GOLD = '#ffd166', BLUE = '#5cc8ff', ROSE = '#ff6fb5', MINT = '#38f0c4', VIOL = '#a794ff', HOT = '#ff8a4a';
  function txt(g, s, x, y, col, size, al, w, halo, hw) { return U.rich(g, s, x, y, col || INK, size || 16, al || 'left', w || 400, halo, hw); }
  function tw(g, s, size, wt) { g.font = (wt || 600) + ' ' + size + 'px Outfit, sans-serif'; return g.measureText(s).width; }
  function pill(g, s, x, y, col, size, al, wt) {
    size = size || 14; var w = tw(g, s, size, wt || 600) + 18, h = size + 11, x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x;
    g.save(); g.fillStyle = 'rgba(8,12,40,.78)'; g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1; g.beginPath(); g.roundRect(x0, y - h / 2, w, h, h / 2); g.fill(); g.stroke(); g.restore();
    txt(g, s, x0 + 9, y + size * .35, col || '#fff', size, 'left', wt || 600);
  }
  function panel(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r || 16); }
  function card(g, x, y, w, h, col) { g.fillStyle = 'rgba(255,255,255,.05)'; panel(g, x, y, w, h, 12); g.fill(); g.fillStyle = col; panel(g, x, y + 6, 4, h - 12, 2); g.fill(); }
  function fr(v, d) { return U.fr(v, d == null ? 1 : d); }
  function sgn(v, d) { return (v >= 0 ? '+' : '') + fr(v, d); }
  function sm(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function dsm(u) { return (u <= 0 || u >= 1) ? 0 : 6 * u * (1 - u); }

  /* ===================================================================================
     A. Rayons dans une atmosphère plane stratifiée (z = hauteur au-dessus de la surface)
     ===================================================================================
     Équation du rayon : dφ/ds = (1/n)(dn/dz)·cos φ  (le rayon se courbe vers les forts indices). */
  var PROF = {
    inf: { // mirage inférieur : air chaud près du sol, n croît avec l'altitude (couche mince)
      D: 0.05, h: 10,
      n: function (z) { return 1 + this.D * (1 - Math.exp(-Math.max(z, 0) / this.h)); },
      dn: function (z) { return this.D / this.h * Math.exp(-Math.max(z, 0) / this.h); }
    },
    sup: { // mirage supérieur : inversion, n décroît avec l'altitude
      D: 0.03, zi: 80,
      n: function (z) { return 1 + this.D * (1 - sm(z / this.zi)); },
      dn: function (z) { return -this.D * dsm(z / this.zi) / this.zi; }
    }
  };
  function trace(m, x0, z0, phi, xEnd, ground) {
    var pts = [[x0, z0]], x = x0, z = z0, f = phi, ds = 1, hit = false;
    for (var i = 0; i < 4000; i++) {
      var f2 = f + m.dn(z) / m.n(z) * Math.cos(f) * ds * 0.5, zm = z + Math.sin(f) * ds * 0.5;
      var k = m.dn(zm) / m.n(zm) * Math.cos(f2);
      x += Math.cos(f2) * ds; z += Math.sin(f2) * ds; f += k * ds; pts.push([x, z]);
      if (ground && z < 0) { hit = true; break; }
      if (x >= xEnd) break;
    }
    return { pts: pts, z: z, hit: hit };
  }
  /** angles de tir (depuis l'œil) pour lesquels le rayon passe par (xEnd, zt) */
  function roots(m, xe, ze, xEnd, zt, ground, lo, hi) {
    var out = [], prev = null, a, ph, t, v;
    for (a = lo; a <= hi; a += 0.05) {
      ph = a * Math.PI / 180; t = trace(m, xe, ze, ph, xEnd, ground);
      if (t.hit) { prev = null; continue; }
      v = t.z - zt;
      if (prev && prev.v * v < 0) {
        var l = prev.ph, h = ph, k, mid, tm, vm;
        for (k = 0; k < 40; k++) { mid = (l + h) / 2; tm = trace(m, xe, ze, mid, xEnd, ground); vm = tm.hit ? -1e9 : tm.z - zt; if (vm * prev.v > 0) l = mid; else h = mid; }
        out.push((l + h) / 2);
      }
      prev = { ph: ph, v: v };
    }
    return out;
  }
  function pathLen(pts) { var L = 0, i; for (i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
  function pointAt(pts, d) { // point situé à l'abscisse curviligne d
    var i, seg;
    for (i = 1; i < pts.length; i++) { seg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (d <= seg) { var u = seg ? d / seg : 0; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u]; } d -= seg; }
    return pts[pts.length - 1];
  }

  /* ===================================================================================
     B. Atmosphère sphérique : n(r) = n0·(R/r)^κ dans une couche d'épaisseur H
     ===================================================================================
     Alors (dn/dr)/n = −κ/r : un rayon horizontal a une courbure κ/r, soit κ fois celle d'un cercle
     de rayon r. Invariant de Bouguer : n·r·sin θ = cte, avec n·r ∝ r^(1−κ) : κ = 1 est un seuil net. */
  var RT = 6371e3, T0 = 288.15, NM1 = 2.78e-4, N0 = 1 + NM1;
  var PSC = 9.81 * 0.02897 / (8.314 * T0);      // (1/P) dP/dz en m⁻¹ (atmosphère isotherme)
  function dndz(g) { return -NM1 * (PSC + g / T0); }          // gradient d'indice (m⁻¹) pour dT/dz = g (K/m)
  function kappaOf(g) { return -dndz(g) * RT / N0; }
  function gradOfKappa(k) { return (k * N0 / RT / NM1 - PSC) * T0; }
  var G_LIM = gradOfKappa(1), G_NORM = -0.0065;
  var RS = 5, HS = 1, A0 = 0.1, PH0 = -Math.PI / 10;     // rayon (unités), épaisseur de la couche, hauteur de départ, position de départ

  function ring(kappa, elev, reflect) {
    var ds = 0.02, smax = 130, x, z, tx, tz, s = 0, step = 0, pts = [], out = 'trapped', bounces = 0, rEsc = RS + HS + 2.2;
    x = (RS + A0) * Math.sin(PH0); z = (RS + A0) * Math.cos(PH0);
    var ax = Math.cos(PH0), az = -Math.sin(PH0), rx = Math.sin(PH0), rz = Math.cos(PH0);
    tx = Math.cos(elev) * ax + Math.sin(elev) * rx; tz = Math.cos(elev) * az + Math.sin(elev) * rz;
    pts.push([x, z]);
    function acc(px, pz, ux, uz) { var r = Math.hypot(px, pz); if (r >= RS + HS) return [0, 0]; var hx = px / r, hz = pz / r, d = hx * ux + hz * uz; var kr = kappa / r; return [-kr * (hx - d * ux), -kr * (hz - d * uz)]; }
    while (s < smax) {
      var a1 = acc(x, z, tx, tz), mx = x + tx * ds / 2, mz = z + tz * ds / 2, mtx = tx + a1[0] * ds / 2, mtz = tz + a1[1] * ds / 2, ml = Math.hypot(mtx, mtz);
      mtx /= ml; mtz /= ml;
      var a2 = acc(mx, mz, mtx, mtz);
      x += mtx * ds; z += mtz * ds; tx += a2[0] * ds; tz += a2[1] * ds; var tl = Math.hypot(tx, tz); tx /= tl; tz /= tl; s += ds; step++;
      var r = Math.hypot(x, z);
      if (r <= RS) {
        if (!reflect) { out = 'ground'; pts.push([x, z]); break; }
        var hx = x / r, hz = z / r, d = tx * hx + tz * hz; x = hx * RS; z = hz * RS; tx -= 2 * d * hx; tz -= 2 * d * hz; bounces++;
      }
      if (r > RS + HS + 0.02 && (x * tx + z * tz) > 0) { out = 'escape'; }
      if (step % 4 === 0) pts.push([x, z]);
      if (out === 'escape' && r > rEsc) break;
    }
    pts.push([x, z]);
    return { pts: pts, out: out, len: s, bounces: bounces, turns: s / (TAU * (RS + A0)) };
  }

  /* ================================================================================ */
  S.register('mirage-rayons', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var kind = 'inf', cfg = {}, tt = 0, pulse = 0;
    var X0 = 70, XD = 620;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'inf', label: '☀ Mirage inférieur (sol chaud)' }, { id: 'sup', label: '❄ Mirage supérieur (inversion)' }], { value: 'inf', color: GOLD, onchange: function (id) { kind = id; build(); } });
    var read = UI.readout(root);

    function build() {
      var m = PROF[kind], c = cfg = { m: m, paths: [] }, i, r;
      if (kind === 'inf') {
        c.GY = 300; c.ze = 50; c.top = 45; c.xo = XD;
        r = roots(m, X0, c.ze, XD, c.top, true, -25, 15);
        r.sort(function (a, b) { return b - a; });
        r.forEach(function (ph, k) { c.paths.push({ ph: ph, col: k === 0 ? '#ffffff' : GOLD, name: k === 0 ? 'rayon direct' : 'rayon dévié', t: trace(m, X0, c.ze, ph, XD, true) }); });
        c.img = c.paths.length > 1 ? c.ze + Math.tan(c.paths[1].ph) * (XD - X0) : null;
      } else {
        c.GY = 320; c.ze = 30; c.top = 40; c.xo = XD;
        r = roots(m, X0, c.ze, XD, c.top, false, -10, 15);
        function bump(x) { var u = (x - X0) / (XD - X0) * 2 - 1; return 44 * (1 - u * u); }
        c.bump = bump;
        var good = r.filter(function (ph) { return trace(m, X0, c.ze, ph, XD, false).pts.every(function (p) { return p[1] > bump(p[0]) + 2 || p[0] > XD - 12 || p[0] < X0 + 16; }); });
        good.forEach(function (ph) { c.paths.push({ ph: ph, col: GOLD, name: 'rayon courbé vers le bas', t: trace(m, X0, c.ze, ph, XD, false) }); });
        c.img = c.paths.length ? c.ze + Math.tan(c.paths[0].ph) * (XD - X0) : null;
      }
      c.paths.forEach(function (p) { p.pts = p.t.pts; p.L = pathLen(p.pts); });
      read.innerHTML = kind === 'inf'
        ? 'Le sol surchauffe l’air qui le touche : l’air chaud est <b>moins dense</b>, son indice est <b>plus faible</b>. Le rayon est courbé <b>vers les forts indices</b> : celui qui descend vers le sol remonte avant de l’atteindre. L’œil le prolonge en <b>ligne droite</b> vers le bas et voit une <b>image inversée</b> sous l’objet : la « flaque ».'
        : 'Une <b>inversion</b> (air froid et dense près de la surface, plus chaud au-dessus) fait <b>décroître l’indice</b> avec l’altitude. Les rayons sont courbés <b>vers le bas</b> et passent au-dessus de la bosse de la mer : l’œil les prolonge en ligne droite et voit l’objet <b>plus haut</b> qu’il n’est, voire un objet caché derrière l’horizon.';
      pulse = 0;
    }
    build();

    function sx(x) { return x; }
    function person(gc, x, gy, h) { // observateur : tête et corps, œil à la hauteur h
      gc.fillStyle = '#c9d4ff'; gc.strokeStyle = '#c9d4ff'; gc.lineWidth = 3; gc.lineCap = 'round';
      gc.beginPath(); gc.moveTo(x, gy - h + 8); gc.lineTo(x, gy - 16); gc.stroke();
      gc.beginPath(); gc.moveTo(x, gy - 16); gc.lineTo(x - 5, gy); gc.moveTo(x, gy - 16); gc.lineTo(x + 5, gy); gc.stroke();
      gc.beginPath(); gc.moveTo(x, gy - h + 22); gc.lineTo(x + 9, gy - h + 34); gc.stroke();
      gc.beginPath(); gc.arc(x, gy - h + 3, 7, 0, TAU); gc.fill();
      gc.fillStyle = '#0a1230'; gc.beginPath(); gc.arc(x + 3, gy - h + 2, 1.8, 0, TAU); gc.fill();
    }
    function tree(gc, x, gy, h, flip, alpha) { // arbre de hauteur h ; flip : image inversée (sous gy)
      var s = flip ? -1 : 1;
      gc.save(); gc.globalAlpha = alpha; gc.translate(x, gy); gc.scale(1, s);
      gc.fillStyle = '#7a5230'; gc.fillRect(-4, -h * 0.5, 8, h * 0.5);
      gc.fillStyle = '#35b36b'; gc.beginPath(); gc.moveTo(0, -h); gc.lineTo(-17, -h * 0.28); gc.lineTo(17, -h * 0.28); gc.closePath(); gc.fill();
      gc.fillStyle = '#2f9d5d'; gc.beginPath(); gc.moveTo(0, -h * 0.82); gc.lineTo(-22, -h * 0.4); gc.lineTo(22, -h * 0.4); gc.closePath(); gc.fill();
      gc.restore();
    }
    function ship(gc, x, gy, h, alpha, flip) {
      gc.save(); gc.globalAlpha = alpha; gc.translate(x, gy); if (flip) gc.scale(1, -1);
      gc.fillStyle = '#e8ecff'; gc.beginPath(); gc.moveTo(-26, -h * .45); gc.lineTo(26, -h * .45); gc.lineTo(20, 0); gc.lineTo(-20, 0); gc.closePath(); gc.fill();
      gc.fillStyle = '#ff6fb5'; gc.fillRect(-26, -h * .45, 52, 5);
      gc.fillStyle = '#c9d4ff'; gc.fillRect(-12, -h * .45 - 14, 24, 14); gc.fillRect(-2, -h, 4, h * .55);
      gc.fillStyle = '#ffd166'; gc.beginPath(); gc.moveTo(2, -h); gc.lineTo(22, -h * .7); gc.lineTo(2, -h * .5); gc.closePath(); gc.fill();
      gc.restore();
    }
    function poly(gc, pts, GY, X) { gc.beginPath(); pts.forEach(function (p, i) { var px = X(p[0]), py = GY - p[1]; if (i) gc.lineTo(px, py); else gc.moveTo(px, py); }); }

    return {
      frame: function (t, dt) {
        if (!st.fit()) return; g.clearRect(0, 0, W, Hh); tt += dt; pulse += dt * 230;
        var c = cfg, m = c.m, GY = c.GY, i;
        // ciel et surface
        var sky = g.createLinearGradient(0, 0, 0, GY); sky.addColorStop(0, '#0c1a4a'); sky.addColorStop(1, kind === 'inf' ? '#3b5fa8' : '#2a4a86');
        g.fillStyle = sky; panel(g, 0, 0, 712, Hh, 18); g.fill();
        g.save(); panel(g, 0, 0, 712, Hh, 18); g.clip();
        if (kind === 'inf') {
          g.fillStyle = '#6b5a45'; g.fillRect(0, GY, 712, Hh - GY);
          var rd = g.createLinearGradient(0, GY, 0, Hh); rd.addColorStop(0, 'rgba(255,255,255,.1)'); rd.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = rd; g.fillRect(0, GY, 712, Hh - GY);
          // couche d'air chaud
          var hg = g.createLinearGradient(0, GY, 0, GY - 70); hg.addColorStop(0, 'rgba(255,120,50,.55)'); hg.addColorStop(.35, 'rgba(255,140,60,.2)'); hg.addColorStop(1, 'rgba(255,140,60,0)');
          g.fillStyle = hg; g.fillRect(0, GY - 70, 712, 70);
          g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, GY); g.lineTo(712, GY); g.stroke();
          tree(g, XD, GY, c.top, false, 1);
          if (c.img != null) tree(g, XD, GY, -c.img, true, .6);
          person(g, X0, GY, c.ze);
        } else {
          var seaTop = function (x) { var u = (x - X0) / (XD - X0) * 2 - 1; return 44 * (1 - u * u); };
          var sea = g.createLinearGradient(0, GY - 44, 0, Hh); sea.addColorStop(0, '#1d5a96'); sea.addColorStop(1, '#0a2448');
          g.fillStyle = sea; g.beginPath(); g.moveTo(0, Hh); for (var x = 0; x <= 712; x += 8) g.lineTo(x, GY - seaTop(x)); g.lineTo(712, Hh); g.closePath(); g.fill();
          g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1.5; g.beginPath(); for (x = 0; x <= 712; x += 8) { var yy = GY - seaTop(x); if (x) g.lineTo(x, yy); else g.moveTo(x, yy); } g.stroke();
          // couche d'inversion : air froid dense en bas
          var ig = g.createLinearGradient(0, GY, 0, GY - 150); ig.addColorStop(0, 'rgba(92,200,255,.28)'); ig.addColorStop(1, 'rgba(92,200,255,0)'); g.fillStyle = ig; g.fillRect(0, GY - 150, 712, 150);
          ship(g, XD, GY, 40, .35, false);
          if (c.img != null) ship(g, XD, GY - (c.img - 40), 40, .6, false);
          person(g, X0, GY, c.ze);
        }
        // rayons
        var Rs = GY;
        function sy(z) { return Rs - z; }
        c.paths.forEach(function (p) {
          g.strokeStyle = p.col; g.lineWidth = 2.6; g.lineJoin = 'round'; g.save(); g.shadowColor = p.col; g.shadowBlur = 8; g.beginPath();
          p.pts.forEach(function (q, j) { if (j) g.lineTo(q[0], sy(q[1])); else g.moveTo(q[0], sy(q[1])); }); g.stroke(); g.restore();
          // impulsions lumineuses de l'objet vers l'œil
          for (var k = 0; k < 4; k++) {
            var d = ((pulse + k * p.L / 4) % p.L), q = pointAt(p.pts, p.L - d);
            g.fillStyle = '#fff'; g.save(); g.shadowColor = p.col; g.shadowBlur = 12; g.beginPath(); g.arc(q[0], sy(q[1]), 4, 0, TAU); g.fill(); g.restore();
          }
          // prolongement rectiligne vu par l'œil (direction d'arrivée du rayon à l'œil)
          var q0 = p.pts[0], q1 = p.pts[2], ang = Math.atan2(q1[1] - q0[1], q1[0] - q0[0]), Lx = XD - X0 + 14;
          g.setLineDash([7, 6]); g.strokeStyle = p.col === '#ffffff' ? 'rgba(255,255,255,.55)' : 'rgba(255,209,102,.8)'; g.lineWidth = 1.8;
          g.beginPath(); g.moveTo(q0[0], sy(q0[1])); g.lineTo(q0[0] + Lx, sy(q0[1] + Math.tan(ang) * Lx)); g.stroke(); g.setLineDash([]);
        });
        if (kind === 'sup') { // trajet rectiligne direct : arrêté par la bosse de la mer
          var zl = function (x) { return c.ze + (c.top - c.ze) * (x - X0) / (XD - X0); }, xb = X0, mb = -1e9, xx;
          for (xx = X0 + 20; xx < XD - 20; xx += 4) { var dd = c.bump(xx) - zl(xx); if (dd > mb) { mb = dd; xb = xx; } }
          g.setLineDash([5, 6]); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(X0, sy(c.ze)); g.lineTo(xb, sy(zl(xb))); g.stroke(); g.setLineDash([]);
          g.strokeStyle = ROSE; g.lineWidth = 3.2; g.beginPath(); g.moveTo(xb - 7, sy(zl(xb)) - 7); g.lineTo(xb + 7, sy(zl(xb)) + 7); g.moveTo(xb + 7, sy(zl(xb)) - 7); g.lineTo(xb - 7, sy(zl(xb)) + 7); g.stroke();
        }
        // légendes
        if (kind === 'inf') {
          var pd = c.paths[0], pc = c.paths[1];
          if (pd) pill(g, 'rayon direct', 330, sy(c.ze + Math.tan(pd.ph) * 260) - 18, '#fff', 13, 'center', 600);
          if (pc) pill(g, 'rayon dévié vers le haut', 330, GY + 24, GOLD, 13, 'center', 600);
          if (c.img != null) pill(g, 'image virtuelle inversée', XD - 62, sy(c.img) + 26, GOLD, 13, 'center', 600);
          pill(g, 'air chaud : n plus faible', 150, GY - 18, HOT, 13, 'center', 600);
          pill(g, 'objet réel', XD - 70, sy(c.top) - 24, '#9be8b6', 13, 'center', 600);
        } else {
          pill(g, 'trajet direct bloqué par la bosse de la mer', 350, GY + 44, ROSE, 13, 'center', 600);
          if (c.paths[0]) {
            var pk = c.paths[0].pts.reduce(function (a, q) { return q[1] > a[1] ? q : a; }, [0, -1e9]);
            pill(g, 'rayon courbé vers le bas', pk[0] - 10, sy(pk[1]) - 22, GOLD, 13, 'center', 600);
            pill(g, 'image virtuelle (droite)', XD - 60, sy(c.img) - 60, GOLD, 13, 'center', 600);
          }
          pill(g, 'navire réel', XD - 50, GY + 30, MUT, 13, 'center', 600);
          pill(g, 'air froid dense : n fort', 150, GY + 22, BLUE, 13, 'center', 600);
        }
        txt(g, 'les échelles verticales sont très exagérées', 18, Hh - 14, 'rgba(255,255,255,.55)', 12, 'left', 400);
        g.restore();
        // profil de température (même axe vertical)
        var px0 = 744, pw = 120; g.fillStyle = 'rgba(8,16,44,.7)'; panel(g, 724, 0, 176, Hh, 18); g.fill();
        txt(g, 'T(z)', 812, 26, MUT, 15, 'center', 700);
        var zmax = kind === 'inf' ? 130 : 150, nmin = 1e9, nmax = -1e9, zz;
        for (zz = 0; zz <= zmax; zz += 2) { var nv = m.n(zz); if (nv < nmin) nmin = nv; if (nv > nmax) nmax = nv; }
        g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(px0, GY); g.lineTo(px0, GY - zmax); g.moveTo(px0, GY); g.lineTo(px0 + pw, GY); g.stroke();
        var tg = g.createLinearGradient(px0, 0, px0 + pw, 0); tg.addColorStop(0, '#5cc8ff'); tg.addColorStop(1, '#ff8a4a');
        g.strokeStyle = tg; g.lineWidth = 3.2; g.lineJoin = 'round'; g.beginPath();
        for (zz = 0; zz <= zmax; zz += 2) { var tx = px0 + 6 + (pw - 16) * (nmax - m.n(zz)) / (nmax - nmin + 1e-9); if (zz) g.lineTo(tx, GY - zz); else g.moveTo(tx, GY - zz); } g.stroke();
        txt(g, 'chaud →', px0 + pw, GY + 18, HOT, 12, 'right', 600); txt(g, '↑ altitude', px0 + 4, GY - zmax - 8, MUT, 12, 'left', 500);
        txt(g, kind === 'inf' ? 'T décroît avec z' : 'T croît avec z (inversion)', 812, Hh - 14, MUT, 12, 'center', 500);
      }
    };
  });

  /* ================================================================================ */
  S.register('mirage-guide', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var CX = 262, CY = 226, K = 34, grad = 0.16, reflect = true, fan = false, head = 0, hold = 0, rays = [], SPEED = (window.__mirSpeed || 1);
    var ELEV = [0, 0.026, 0.052, 0.087, 0.14];
    var ctrl = UI.row(root);
    var sl = UI.slider(ctrl, { label: 'Gradient de température dT/dz', min: -0.02, max: 0.3, step: 0.001, value: grad, color: GOLD, w: 7.5, fmt: function (v) { return sgn(v, 3) + ' K/m'; }, oninput: function (v) { grad = v; compute(); } });
    var ctrl2 = UI.row(root);
    UI.btn(ctrl2, 'Valeur limite', function () { grad = Math.round(G_LIM * 1000) / 1000; sl.set(grad); compute(); });
    UI.btn(ctrl2, 'Gradient normal', function () { grad = G_NORM; sl.set(grad); compute(); });
    UI.btn(ctrl2, '↻ Relancer', function () { head = 0; hold = 0; });
    UI.chips(ctrl2, [{ id: 'sol', label: 'Sol réfléchissant (mer)' }, { id: 'fan', label: 'Faisceau de 5 rayons' }], { multi: true, value: ['sol'], color: BLUE, onchange: function (id, v) { reflect = v.indexOf('sol') >= 0; fan = v.indexOf('fan') >= 0; compute(); } });
    var read = UI.readout(root);
    var kap = 0, globe = S.makeGlobe ? S.makeGlobe(RS * K, 1.15) : null;
    function compute() {
      kap = kappaOf(grad); rays = [];
      (fan ? ELEV : [0]).forEach(function (e) { rays.push(ring(kap, e, reflect)); });
      head = 0; hold = 0;
      var r0 = rays[0];
      read.innerHTML = 'Rayon tiré horizontalement à 0,1 de hauteur (<b>échelle très exagérée</b> : Terre de rayon 5, couche d’épaisseur 1). La lumière est guidée si son rayon de courbure est <b>inférieur ou égal</b> à celui de la Terre : <b>κ = (−dn/dz)·R<sub>T</sub>/n ≥ 1</b>, soit <b>dT/dz ≥ ' + sgn(G_LIM, 2) + ' K/m</b> (à 15 °C, 1 atm). Atmosphère normale : −0,0065 K/m, soit κ ≈ ' + fr(kappaOf(G_NORM), 2) + '.';
    }
    compute();

    function SX(x) { return CX + x * K; }
    function SY(z) { return CY - z * K; }

    function drawEarth() {
      var Rp = RS * K, Ro = (RS + HS) * K;
      // couche d'air (froid en bas, chaud en haut)
      var lg = g.createRadialGradient(CX, CY, Rp, CX, CY, Ro); lg.addColorStop(0, 'rgba(92,200,255,.42)'); lg.addColorStop(1, 'rgba(255,138,74,.38)');
      g.fillStyle = lg; g.beginPath(); g.arc(CX, CY, Ro, 0, TAU); g.arc(CX, CY, Rp, 0, TAU, true); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1;
      for (var q = 1; q < 5; q++) { g.beginPath(); g.arc(CX, CY, Rp + (Ro - Rp) * q / 5, 0, TAU); g.stroke(); }
      g.strokeStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.arc(CX, CY, Ro, 0, TAU); g.stroke();
      // Terre
      var eg = g.createRadialGradient(CX - Rp * .35, CY - Rp * .4, Rp * .1, CX, CY, Rp); eg.addColorStop(0, '#3d86d6'); eg.addColorStop(1, '#0d3470');
      g.fillStyle = eg; g.beginPath(); g.arc(CX, CY, Rp, 0, TAU); g.fill();
      if (globe) globe.draw(g, CX, CY, 38, 8, { halo: false });
      g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1.5; g.beginPath(); g.arc(CX, CY, Rp, 0, TAU); g.stroke();
    }

    return {
      frame: function (t, dt) {
        if (!st.fit()) return; g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(8,12,40,.55)'; panel(g, 0, 0, 524, Hh, 18); g.fill();
        g.save(); panel(g, 0, 0, 524, Hh, 18); g.clip();
        drawEarth();
        // progression
        var Lmax = 0; rays.forEach(function (r) { if (r.len > Lmax) Lmax = r.len; });
        var done = true;
        if (hold <= 0) { head += dt * 9 * SPEED; } else hold -= dt;
        var cols = { trapped: MINT, escape: ROSE, ground: BLUE };
        rays.forEach(function (r, k) {
          var n = r.pts.length, last = Math.min(n - 1, Math.floor(head / 0.08 * 1));
          if (last < n - 1) done = false;
          var col = k === 0 ? GOLD : cols[r.out];
          g.strokeStyle = col; g.lineWidth = k === 0 ? 3 : 2; g.lineJoin = 'round'; g.globalAlpha = k === 0 ? 1 : .85;
          g.save(); g.shadowColor = col; g.shadowBlur = 6; g.beginPath();
          for (var j = 0; j <= last; j++) { var p = r.pts[j]; if (j) g.lineTo(SX(p[0]), SY(p[1])); else g.moveTo(SX(p[0]), SY(p[1])); }
          g.stroke(); g.restore();
          var hp = r.pts[last]; g.fillStyle = '#fff'; g.save(); g.shadowColor = col; g.shadowBlur = 14; g.beginPath(); g.arc(SX(hp[0]), SY(hp[1]), k === 0 ? 5 : 3.5, 0, TAU); g.fill(); g.restore(); g.globalAlpha = 1;
        });
        if (done && hold <= 0) hold = 2.2; if (done && hold > 0 && hold < dt * 1.2 + 0.001) { head = 0; }
        // départ
        var sx0 = SX((RS + A0) * Math.sin(PH0)), sy0 = SY((RS + A0) * Math.cos(PH0));
        g.fillStyle = '#fff'; g.beginPath(); g.arc(sx0, sy0, 3.5, 0, TAU); g.fill();
        pill(g, 'départ', sx0 - 44, sy0 - 22, '#fff', 12, 'center', 600);
        txt(g, 'couche d’air d’épaisseur très exagérée', 262, Hh - 12, 'rgba(255,255,255,.6)', 12, 'center', 400);
        g.restore();

        // ----- panneau de droite
        var X = 540, w = 350;
        g.fillStyle = 'rgba(8,12,40,.55)'; panel(g, 532, 0, 368, Hh, 18); g.fill();
        card(g, X, 8, w, 80, GOLD);
        txt(g, 'Gradient de température imposé', X + 16, 28, MUT, 13, 'left', 500);
        txt(g, sgn(grad, 3) + ' K/m', X + 16, 58, GOLD, 28, 'left', 800);
        txt(g, 'soit ' + sgn(grad * 10, 2) + ' °C tous les 10 m d’altitude', X + 16, 79, INK, 13, 'left', 500);
        var dn = dndz(grad), ex = Math.floor(Math.log10(Math.abs(dn) + 1e-30)), mant = dn / Math.pow(10, ex);
        card(g, X, 94, w, 78, BLUE);
        txt(g, 'Gradient d’indice de l’air', X + 16, 114, MUT, 13, 'left', 500);
        txt(g, 'dn/dz = ' + fr(mant, 2) + '×10^{' + ex + '} m^{−1}', X + 16, 141, BLUE, 20, 'left', 700);
        txt(g, 'κ = courbure du rayon / courbure de la Terre', X + 16, 163, INK, 13, 'left', 500);
        txt(g, fr(kap, 2), X + w - 14, 164, kap >= 1 ? MINT : ROSE, 20, 'right', 800);
        card(g, X, 178, w, 78, MINT);
        txt(g, 'Valeur limite pour piéger la lumière (κ = 1)', X + 16, 198, MUT, 13, 'left', 500);
        txt(g, 'dT/dz ≥ ' + sgn(G_LIM, 3) + ' K/m', X + 16, 227, MINT, 22, 'left', 800);
        txt(g, 'soit ≈ +' + fr(G_LIM * 10, 1) + ' °C tous les 10 m d’altitude', X + 16, 247, INK, 13, 'left', 500);
        // jauge du gradient
        var gx0 = X + 14, gx1 = X + w - 14, gy = 300, gmin = -0.02, gmax = 0.3;
        function GX(v) { return gx0 + (v - gmin) / (gmax - gmin) * (gx1 - gx0); }
        g.fillStyle = 'rgba(255,111,181,.55)'; panel(g, gx0, gy - 6, GX(G_LIM) - gx0, 12, 6); g.fill();
        g.fillStyle = 'rgba(56,240,196,.6)'; panel(g, GX(G_LIM), gy - 6, gx1 - GX(G_LIM), 12, 6); g.fill();
        txt(g, 'la lumière s’échappe', gx0 + 4, gy - 28, ROSE, 12, 'left', 600); txt(g, 'piégée', gx1 - 2, gy - 28, MINT, 12, 'right', 600);
        g.fillStyle = '#fff'; g.fillRect(GX(G_LIM) - 1.5, gy - 12, 3, 24);
        txt(g, 'limite', GX(G_LIM) - 6, gy + 26, '#fff', 12, 'right', 700);
        g.fillStyle = MUT; g.fillRect(GX(G_NORM) - 1, gy - 9, 2, 18); txt(g, 'normale', GX(G_NORM) - 4, gy + 26, MUT, 12, 'left', 500);
        var mxp = GX(U.clamp(grad, gmin, gmax)); g.fillStyle = GOLD; g.beginPath(); g.moveTo(mxp, gy - 8); g.lineTo(mxp - 7, gy - 21); g.lineTo(mxp + 7, gy - 21); g.closePath(); g.fill();
        // verdict
        var r0 = rays[0], msg, col;
        if (r0.out === 'escape') { msg = 'La lumière s’échappe vers l’espace'; col = ROSE; }
        else if (r0.out === 'ground') { msg = 'Piégée : le rayon plonge vers le sol'; col = BLUE; }
        else { msg = r0.bounces ? 'Piégée : le rayon rebondit sur la surface' : 'Piégée dans la couche : ' + fr(r0.turns, 1) + ' tour(s)'; col = MINT; }
        if (kap >= 0.97 && kap < 1.03 && r0.out === 'trapped') msg = 'Guide d’onde : suit la Terre (' + fr(r0.turns, 1) + ' tours)';
        g.save(); g.fillStyle = 'rgba(255,255,255,.07)'; g.strokeStyle = col; g.lineWidth = 2; panel(g, X, 354, w, 46, 14); g.fill(); g.stroke(); g.restore();
        txt(g, msg, X + w / 2, 383, col, 17, 'center', 700);
        if (fan) { var nt = rays.filter(function (r) { return r.out !== 'escape'; }).length; txt(g, nt + ' rayon(s) sur 5 restent piégés', X + w / 2, 421, MUT, 13, 'center', 500); }
      }
    };
  });

  S.mirageCalc = { dndz: dndz, kappaOf: kappaOf, G_LIM: G_LIM, ring: ring };
})();
