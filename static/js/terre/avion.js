/* Terre — animations de l'activité « Un voyage en avion » : midi à midi, grands cercles, projection gnomonique */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, SP = S.sph, TAU = U.TAU, D2R = U.D2R, RT = S.RT;
  var INK = '#eef1ff', MUT = '#a9b2d6', GOLD = '#ffd166', BLUE = '#5cc8ff', ROSE = '#ff6fb5', MINT = '#38f0c4', VIOL = '#a794ff';
  function txt(g, s, x, y, col, size, al, w, halo) { return U.rich(g, s, x, y, col || INK, size || 16, al || 'left', w || 400, halo); }
  function panel(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r || 16); }
  function hm(h) { h = ((h % 24) + 24) % 24; var H = Math.floor(h + 1e-9), m = Math.round((h - H) * 60); if (m === 60) { H = (H + 1) % 24; m = 0; } return H + ' h ' + (m < 10 ? '0' : '') + m; }
  function dur(h) { var H = Math.floor(h + 1e-9), m = Math.round((h - H) * 60); if (m === 60) { H++; m = 0; } return H + ' h ' + (m < 10 ? '0' : '') + m; }
  function plane(g, x, y, ang, k, col) {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(k, k);
    g.fillStyle = col; g.strokeStyle = '#fff'; g.lineWidth = 1.4 / k; g.shadowColor = col; g.shadowBlur = 12;
    g.beginPath(); g.moveTo(13, 0); g.lineTo(3, -3); g.lineTo(-2, -12); g.lineTo(-5, -12); g.lineTo(-3, -3); g.lineTo(-10, -2); g.lineTo(-12, -5); g.lineTo(-14, -5); g.lineTo(-12, 0);
    g.lineTo(-14, 5); g.lineTo(-12, 5); g.lineTo(-10, 2); g.lineTo(-3, 3); g.lineTo(-5, 12); g.lineTo(-2, 12); g.lineTo(3, 3); g.closePath(); g.fill(); g.stroke();
    g.restore();
  }
  function arrow(g, x1, y1, x2, y2, col, lw) {
    var a = Math.atan2(y2 - y1, x2 - x1); g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw || 2;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - 10 * Math.cos(a - .4), y2 - 10 * Math.sin(a - .4)); g.lineTo(x2 - 10 * Math.cos(a + .4), y2 - 10 * Math.sin(a + .4)); g.closePath(); g.fill(); g.restore();
  }

  /* ======================================================= Midi à midi : l'avion et le Soleil */
  S.register('midi-midi', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, G = S.makeGlobe(165);
    var LB = -0.6, LAT = 45, RC = RT * Math.cos(LAT * D2R), DIST = RC * TAU / 3; // 120° de longitude le long du parallèle : 9 435 km
    var v = 880, tsim = 0, hold = 0, running = true, RATE = 1.3, tPrev = 0;
    var ctrl = UI.row(root);
    var sl = UI.slider(ctrl, { label: 'vitesse de l’avion', min: 500, max: 2200, step: 10, value: v, color: GOLD, w: 6.2, fmt: function (x) { return U.fr(x, 0) + ' km/h'; }, oninput: function (x) { v = x; reset(); } });
    UI.chips(ctrl, [{ id: 880, label: 'Avion de ligne' }, { id: 1179, label: 'Vitesse du Soleil' }, { id: 2150, label: 'Concorde' }], { value: 880, color: BLUE, onchange: function (id) { v = +id; sl.set(v); reset(); } });
    UI.btn(ctrl, '▶ Décoller', function () { reset(); }, 'main');
    var read = UI.readout(root);
    function reset() { tsim = 0; hold = 0; running = true; }
    function T() { return DIST / v; }
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        if (running) { tsim += Math.min(dt, .05) * RATE; if (tsim >= T()) { tsim = T(); running = false; hold = 0; } }
        else { hold += dt; if (hold > 4) reset(); }
        g.clearRect(0, 0, W, Hh);
        var cx = 215, cy = 222, R = 165;
        var lonSun = LB - 15 * tsim, lon0 = lonSun - 90;
        // Soleil (à droite) et rayons
        var sg = g.createRadialGradient(cx + R + 105, cy, 4, cx + R + 105, cy, 70);
        sg.addColorStop(0, 'rgba(255,230,140,1)'); sg.addColorStop(.3, 'rgba(255,190,70,.55)'); sg.addColorStop(1, 'rgba(255,160,40,0)');
        g.fillStyle = sg; g.beginPath(); g.arc(cx + R + 105, cy, 70, 0, TAU); g.fill();
        g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(cx + R + 105, cy, 17, 0, TAU); g.fill();
        [-100, -50, 50, 100].forEach(function (dy) { arrow(g, cx + R + 62, cy + dy, cx + R + 20, cy + dy * .94, 'rgba(255,214,110,.75)', 2); });
        G.draw(g, cx, cy, 90, lon0);
        // nuit (côté opposé au Soleil)
        g.save(); g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.clip();
        var ng = g.createLinearGradient(cx - 26, 0, cx + 26, 0); ng.addColorStop(0, 'rgba(2,4,24,.66)'); ng.addColorStop(1, 'rgba(2,4,24,0)');
        g.fillStyle = ng; g.fillRect(cx - R, cy - R, R + 26, 2 * R); g.fillStyle = 'rgba(2,4,24,.66)'; g.fillRect(cx - R, cy - R, R - 26, 2 * R); g.restore();
        G.grat(g, cx, cy, 90, lon0, 30, { eq: 'rgba(255,255,255,.32)', gw: 'rgba(255,255,255,.32)' });
        // parallèle de 45° N
        var par = []; for (var lo = -180; lo <= 180; lo += 3) par.push([LAT, lo]);
        G.line(g, cx, cy, par, 90, lon0, { color: 'rgba(255,255,255,.5)', lw: 1.4 });
        // méridien de midi
        g.save(); g.setLineDash([6, 6]); g.strokeStyle = 'rgba(255,214,110,.85)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R, cy); g.stroke(); g.restore();
        txt(g, 'midi solaire', cx + R - 6, cy + 18, GOLD, 13, 'right', 600, 'rgba(4,6,20,.9)');
        // trajet, villes, avion
        var f = tsim / T(), lonP = LB - (v * tsim / RC) / D2R, lonPort = LB - 120;
        var path = []; for (var k = 0; k <= 60; k++) path.push([LAT, LB + (lonP - LB) * k / 60]);
        G.line(g, cx, cy, path, 90, lon0, { color: GOLD, lw: 3.2, glow: 8 });
        var pa = G.dot(g, cx, cy, LAT, LB, 90, lon0, '#fff', 5, 'Bordeaux', -8, -12, 'right');
        G.dot(g, cx, cy, LAT, lonPort, 90, lon0, '#fff', 5, 'Portland', 8, 20);
        var p1 = G.xyz(LAT, lonP, 90, lon0), p2 = G.xyz(LAT, lonP - 1.2, 90, lon0), px = cx + R * p1[0], py = cy - R * p1[1];
        // angle entre le méridien de l'avion et le méridien de midi
        var th = Math.atan2(p1[1], p1[0]), loc = 12 + (lonP - lonSun) / 15;
        g.save(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, py); g.stroke();
        var dth = ((th + Math.PI) % TAU) - Math.PI; g.strokeStyle = ROSE; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 42, 0, -dth, dth > 0); g.stroke(); g.restore();
        plane(g, px, py, Math.atan2(-(p2[1] - p1[1]), p2[0] - p1[0]), 1.05, '#ffffff');
        txt(g, 'pôle Nord', cx, cy + 18, MUT, 11, 'center', 500);
        // panneau d'information
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 520, 8, 372, 424, 18); g.fill();
        txt(g, 'Heure solaire locale de l’avion', 706, 44, MUT, 15, 'center', 600);
        var noon = Math.abs(loc - 12) < .03;
        txt(g, hm(loc), 706, 104, noon ? GOLD : INK, 50, 'center', 800);
        txt(g, noon ? '☀ midi, tout le long du vol' : (loc < 12 ? 'avant midi' : 'après midi'), 706, 134, noon ? GOLD : MUT, 15, 'center', 600);
        var yy = 180; g.strokeStyle = 'rgba(255,255,255,.15)'; g.lineWidth = 1; g.beginPath(); g.moveTo(540, yy - 22); g.lineTo(872, yy - 22); g.stroke();
        txt(g, 'Distance Bordeaux → Portland', 540, yy, MUT, 14); txt(g, 'le long du 45e parallèle', 540, yy + 17, MUT, 11); txt(g, U.fr(DIST, 0) + ' km', 872, yy + 6, INK, 18, 'right', 700);
        yy += 52; txt(g, 'Durée du vol', 540, yy, MUT, 14); txt(g, 'distance ÷ vitesse', 540, yy + 17, MUT, 11); txt(g, dur(T()), 872, yy + 6, GOLD, 18, 'right', 700);
        yy += 52; txt(g, 'Arrivée à Portland', 540, yy, MUT, 14); txt(g, 'départ : 4 h 00 solaires à Portland', 540, yy + 17, MUT, 11);
        var arr = 4 + T(); txt(g, hm(arr), 872, yy + 6, Math.abs(arr - 12) < .05 ? GOLD : ROSE, 18, 'right', 700);
        yy += 52; txt(g, 'Soleil : 120° en 8 h', 540, yy, MUT, 14); txt(g, 'vitesse à tenir pour rester à midi', 540, yy + 17, MUT, 11); txt(g, U.fr(DIST / 8, 0) + ' km/h', 872, yy + 6, BLUE, 18, 'right', 700);
        // barre de progression
        g.fillStyle = 'rgba(255,255,255,.12)'; panel(g, 540, 396, 332, 8, 4); g.fill(); g.fillStyle = GOLD; panel(g, 540, 396, Math.max(8, 332 * f), 8, 4); g.fill();
        read.innerHTML = Math.abs(v - DIST / 8) < 8 ? 'À <b>' + U.fr(v, 0) + ' km/h</b>, l’avion avance aussi vite que le Soleil : il reste <b>sous le Soleil</b>, il est midi du début à la fin.'
          : (v < DIST / 8 ? 'Trop lent : le Soleil prend de l’avance, on atterrit à <b>' + hm(arr) + '</b> (heure solaire).' : 'Trop rapide : on atterrit à <b>' + hm(arr) + '</b>, avant que le Soleil n’arrive au-dessus de Portland.');
      }
    };
  });

  /* ======================================================= Grand cercle / petit cercle */
  S.register('grand-cercle', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, G = S.makeGlobe(170);
    var B = SP.toV(45, -0.6), Pp = SP.toV(45, -120.6);
    var nb = [B[1] * Pp[2] - B[2] * Pp[1], B[2] * Pp[0] - B[0] * Pp[2], B[0] * Pp[1] - B[1] * Pp[0]], ln = Math.hypot(nb[0], nb[1], nb[2]);
    nb = nb.map(function (x) { return x / ln; });
    var NB = SP.toLL(nb); // [latitude, longitude] de la normale au plan (O, B, P)
    var presets = {
      eq: { nu: 90, mu: 0, d: 0, lat0: 25, lon0: -40 }, mer: { nu: 0, mu: 90, d: 0, lat0: 25, lon0: 0 },
      bp: { nu: NB[0], mu: NB[1], d: 0, lat0: 52, lon0: -62 }, par: { nu: 90, mu: 0, d: Math.sin(45 * D2R), lat0: 40, lon0: -40 },
      trop: { nu: 90, mu: 0, d: Math.sin(23.44 * D2R), lat0: 25, lon0: -40 }
    };
    var P = { nu: 90, mu: 0, d: 0, lat0: 25, lon0: -40 }, tgt = Object.assign({}, presets.eq), free = false;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'eq', label: 'Équateur' }, { id: 'mer', label: 'Un méridien' }, { id: 'bp', label: 'Bordeaux–Portland' }, { id: 'par', label: 'Parallèle 45° N' }, { id: 'trop', label: 'Tropique du Cancer' }], {
      value: 'eq', color: BLUE, onchange: function (id) { tgt = Object.assign({}, presets[id]); free = false; slD.set(Math.round(tgt.d * 100)); }
    });
    var ctrl2 = UI.row(root);
    var slD = UI.slider(ctrl2, { label: 'distance du plan au centre', min: 0, max: 95, step: 1, value: 0, color: ROSE, w: 3.6, fmt: function (x) { return U.fr(x, 0) + ' % de R'; }, oninput: function (x) { tgt.d = x / 100; } });
    var read = UI.readout(root);
    function circle(nu, mu, d) {
      var n = SP.toV(nu, mu), z = [0, 0, 1], u = [n[1] * z[2] - n[2] * z[1], n[2] * z[0] - n[0] * z[2], n[0] * z[1] - n[1] * z[0]], lu = Math.hypot(u[0], u[1], u[2]);
      if (lu < 1e-3) u = [1, 0, 0]; else u = u.map(function (x) { return x / lu; });
      var w = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], rho = Math.sqrt(Math.max(0, 1 - d * d)), pts = [];
      for (var i = 0; i <= 120; i++) { var a = i / 120 * TAU, c = Math.cos(a), s = Math.sin(a); pts.push(SP.toLL([d * n[0] + rho * (u[0] * c + w[0] * s), d * n[1] + rho * (u[1] * c + w[1] * s), d * n[2] + rho * (u[2] * c + w[2] * s)])); }
      return pts;
    }
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        var k = Math.min(1, dt * 4);
        P.nu = U.lerp(P.nu, tgt.nu, k); P.mu += (((tgt.mu - P.mu + 540) % 360) - 180) * k; P.d = U.lerp(P.d, tgt.d, k);
        P.lat0 = U.lerp(P.lat0, tgt.lat0, k); P.lon0 += (((tgt.lon0 - P.lon0 + 540) % 360) - 180) * k;
        g.clearRect(0, 0, W, Hh);
        var cx = 215, cy = 222, big = P.d < .02, col = big ? GOLD : ROSE;
        G.draw(g, cx, cy, P.lat0, P.lon0); G.grat(g, cx, cy, P.lat0, P.lon0, 30);
        G.line(g, cx, cy, circle(P.nu, P.mu, P.d), P.lat0, P.lon0, { color: col, lw: 3.6, glow: 10 });
        G.dot(g, cx, cy, 45, -0.6, P.lat0, P.lon0, '#fff', 4.5, 'Bordeaux', 8, 20); G.dot(g, cx, cy, 45, -120.6, P.lat0, P.lon0, '#fff', 4.5, 'Portland', 8, 20);
        // coupe : le plan est vu par la tranche (plan de coupe contenant le centre O et la normale)
        var ox = 700, oy = 222, r = 122, hy = oy - P.d * r, rho = Math.sqrt(Math.max(0, 1 - P.d * P.d));
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 520, 8, 372, 424, 18); g.fill();
        txt(g, 'coupe de la sphère par le plan', 706, 40, MUT, 15, 'center', 600);
        var gr = g.createRadialGradient(ox - r * .35, oy - r * .35, r * .1, ox, oy, r); gr.addColorStop(0, '#5aa8ff'); gr.addColorStop(1, '#10357c');
        g.fillStyle = gr; g.beginPath(); g.arc(ox, oy, r, 0, TAU); g.fill();
        g.strokeStyle = 'rgba(160,210,255,.8)'; g.lineWidth = 2; g.stroke();
        arrow(g, ox, oy, ox, oy - r - 26, MUT, 1.6); txt(g, 'n', ox + 8, oy - r - 20, MUT, 14, 'left', 600);
        g.strokeStyle = col; g.lineWidth = 4; g.shadowColor = col; g.shadowBlur = 10; g.beginPath(); g.moveTo(ox - rho * r, hy); g.lineTo(ox + rho * r, hy); g.stroke(); g.shadowBlur = 0;
        g.fillStyle = '#fff'; g.beginPath(); g.arc(ox, oy, 4.5, 0, TAU); g.fill(); txt(g, 'O', ox - 9, oy + 18, INK, 14, 'right', 700);
        g.save(); g.setLineDash([5, 5]); g.lineWidth = 1.6; g.strokeStyle = 'rgba(255,255,255,.7)';
        g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + rho * r, hy); g.stroke();
        if (P.d > .03) { g.strokeStyle = ROSE; g.beginPath(); g.moveTo(ox, hy); g.lineTo(ox + rho * r, hy); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox, hy); g.stroke(); }
        g.restore();
        txt(g, 'R', ox + rho * r * .5 + 8, oy + (hy - oy) * .5 - 4, INK, 14, 'left', 700);
        if (P.d > .06) txt(g, 'ρ', ox + rho * r * .5, hy - 8, ROSE, 15, 'center', 700);
        var cir = TAU * rho * RT;
        txt(g, big ? 'Le plan passe par le centre O' : 'Le plan ne passe pas par O', 706, 392, col, 17, 'center', 700);
        txt(g, 'rayon du cercle : ' + U.fr(rho * RT, 0) + ' km · longueur ' + U.fr(cir, 0) + ' km', 706, 415, MUT, 13, 'center', 500);
        read.innerHTML = big ? '<b>Grand cercle</b> : le plan passe par le centre, le cercle a le <b>même centre et le même rayon que la sphère</b> (R = 6 371 km).'
          : '<b>Petit cercle</b> : de rayon ρ = R√(1 − d²) <b>plus petit</b> que R. Ce n’est jamais le plus court chemin.';
      }
    };
  });

  /* ======================================================= Projection gnomonique polaire */
  S.register('gnomonique', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var Rp = 74, MR = 192, mcx = 632, mcy = 234; // rayon de la sphère (px) et du disque de carte
    var phi = 45, trip = false, ts = 0, tPrev = 0, tm = 0;
    var ctrl = UI.row(root);
    UI.slider(ctrl, { label: 'latitude du point M', min: 30, max: 85, step: 1, value: 45, color: ROSE, w: 3, fmt: function (x) { return U.fr(x, 0) + '°'; }, oninput: function (x) { phi = x; } });
    UI.btn(ctrl, '✈ Bordeaux → Portland', function () { trip = true; ts = tm; }, 'main');
    UI.btn(ctrl, 'Effacer le trajet', function () { trip = false; });
    var read = UI.readout(root);
    // fond de carte : projection gnomonique centrée sur le pôle Nord
    var bmp = null;
    function land() {
      if (bmp) return bmp;
      var N = 2 * MR, c = document.createElement('canvas'); c.width = c.height = N; var cg = c.getContext('2d'), im = cg.createImageData(N, N), d = im.data, m = S.geo.mask();
      for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
        var dx = i + .5 - MR, dy = j + .5 - MR, r = Math.hypot(dx, dy); if (r >= MR) continue;
        var lat = 90 - Math.atan(r / Rp) / D2R, lon = Math.atan2(-dy, dx) / D2R - 90; lon = ((lon + 540) % 360) - 180;
        var mx = Math.min(719, Math.floor((lon + 180) / 360 * 720)), my = Math.min(359, Math.max(0, Math.floor((90 - lat) / 180 * 360))), o = (j * N + i) * 4;
        if (m[my * 720 + mx]) { var ice = lat > 66; d[o] = ice ? 225 : 70; d[o + 1] = ice ? 238 : 150; d[o + 2] = ice ? 248 : 86; } else { d[o] = 22; d[o + 1] = 70; d[o + 2] = 150; }
        d[o + 3] = 255;
      }
      cg.putImageData(im, 0, 0); return (bmp = c);
    }
    function mp(la, lo) { var r = Rp / Math.tan(la * D2R), a = (lo + 90) * D2R; return [mcx + r * Math.cos(a), mcy - r * Math.sin(a)]; }
    var B = [45, -0.6], P = [45, -120.6], GC = SP.gc(B[0], B[1], P[0], P[1], 120), LG = SP.pathLen(GC), LP = RT * Math.cos(45 * D2R) * 120 * D2R;
    function cum(pts) { var c = [0]; for (var i = 1; i < pts.length; i++) c.push(c[i - 1] + SP.dist(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1])); return c; }
    var CG = cum(GC);
    function atGC(d) { if (d >= LG) return GC[GC.length - 1]; var i = 1; while (CG[i] < d) i++; var f = (d - CG[i - 1]) / (CG[i] - CG[i - 1] || 1); return [GC[i - 1][0] + (GC[i][0] - GC[i - 1][0]) * f, GC[i - 1][1] + (GC[i][1] - GC[i - 1][1]) * f]; }
    return {
      frame: function (t, dt) {
        if (!st.fit()) return; tm = t;
        g.clearRect(0, 0, W, Hh);
        /* --- coupe dans le plan du méridien de Bordeaux --- */
        var ox = 170, oy = 270, r = 84;
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 8, 8, 352, 424, 18); g.fill();
        txt(g, 'coupe par un méridien', 184, 40, MUT, 15, 'center', 600);
        var gr = g.createRadialGradient(ox - r * .35, oy - r * .35, r * .1, ox, oy, r); gr.addColorStop(0, '#5aa8ff'); gr.addColorStop(1, '#10357c');
        g.fillStyle = gr; g.beginPath(); g.arc(ox, oy, r, 0, TAU); g.fill(); g.strokeStyle = 'rgba(160,210,255,.8)'; g.lineWidth = 2; g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(ox - r, oy); g.lineTo(ox + r, oy); g.stroke();
        // plan tangent au pôle Nord
        g.strokeStyle = 'rgba(210,215,235,.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(14, oy - r); g.lineTo(354, oy - r); g.stroke();
        txt(g, 'plan tangent (la carte)', 20, oy - r - 10, MUT, 12, 'left', 500);
        var colat = (90 - phi) * D2R, Mx = ox + r * Math.sin(colat), My = oy - r * Math.cos(colat), Qx = ox + r * Math.tan(colat), Qy = oy - r;
        g.save(); g.setLineDash([5, 5]); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox, oy - r - 30); g.stroke(); g.restore();
        txt(g, 'pôle N', ox + 6, oy - r + 18, MUT, 12, 'left', 500);
        g.strokeStyle = GOLD; g.lineWidth = 2.4; g.shadowColor = GOLD; g.shadowBlur = 8; g.beginPath(); g.moveTo(ox, oy); g.lineTo(Qx, Qy); g.stroke(); g.shadowBlur = 0;
        g.fillStyle = '#fff'; g.beginPath(); g.arc(ox, oy, 4, 0, TAU); g.fill(); txt(g, 'O', ox - 8, oy + 17, INK, 13, 'right', 700);
        g.fillStyle = ROSE; g.beginPath(); g.arc(Mx, My, 6, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.stroke(); txt(g, 'M', Mx + 9, My + 16, ROSE, 15, 'left', 700);
        g.fillStyle = '#fff'; g.beginPath(); g.arc(Qx, Qy, 6, 0, TAU); g.fill(); txt(g, 'M′', Qx + 5, Qy - 10, '#fff', 15, 'left', 700);
        g.strokeStyle = BLUE; g.lineWidth = 2; g.beginPath(); g.arc(ox, oy, 24, -Math.PI / 2, -Math.PI / 2 + colat); g.stroke(); txt(g, '90°−φ', ox + 6, oy - 30, BLUE, 12, 'left', 600);
        var rr = Rp > 0 ? 1 / Math.tan(phi * D2R) : 0;
        txt(g, 'distance au pôle sur la carte :', 184, 360, MUT, 13, 'center', 500);
        txt(g, 'r = R·tan(90° − φ) = ' + U.fr(rr, 2) + ' R', 184, 386, GOLD, 18, 'center', 700);
        txt(g, '= ' + U.fr(rr * RT, 0) + ' km à l’échelle de la Terre', 184, 410, MUT, 13, 'center', 500);
        /* --- carte --- */
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 372, 8, 520, 424, 18); g.fill();
        txt(g, 'la carte vue de dessus (pôle Nord)', 632, 32, MUT, 15, 'center', 600);
        g.save(); g.beginPath(); g.arc(mcx, mcy, MR - 6, 0, TAU); g.clip(); g.drawImage(land(), mcx - MR, mcy - MR); g.restore();
        g.save(); g.beginPath(); g.arc(mcx, mcy, MR - 6, 0, TAU); g.clip();
        g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,.3)';
        [30, 45, 60, 75].forEach(function (la) { g.beginPath(); g.arc(mcx, mcy, Rp / Math.tan(la * D2R), 0, TAU); g.stroke(); });
        for (var lo = -180; lo < 180; lo += 30) { g.beginPath(); g.moveTo(mcx, mcy); var a = (lo + 90) * D2R; g.lineTo(mcx + 400 * Math.cos(a), mcy - 400 * Math.sin(a)); g.stroke(); }
        [30, 45, 60, 75].forEach(function (la) { var q = mp(la, 70); txt(g, la + '°', q[0], q[1] + 4, 'rgba(255,255,255,.7)', 11, 'center', 600, 'rgba(4,6,20,.8)'); });
        // point M sur le méridien de Bordeaux
        var m1 = mp(phi, -0.6), mg = [m1[0], m1[1]]; g.strokeStyle = GOLD; g.lineWidth = 2; g.beginPath(); g.moveTo(mcx, mcy); g.lineTo(mg[0], mg[1]); g.stroke();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(mg[0], mg[1], 6, 0, TAU); g.fill(); g.strokeStyle = ROSE; g.lineWidth = 2; g.stroke();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(mcx, mcy, 3.5, 0, TAU); g.fill();
        // trajet
        var pb = mp(B[0], B[1]), pp = mp(P[0], P[1]);
        if (trip) {
          var el = Math.max(0, tm - ts) * 2600, par = []; for (var i = 0; i <= 90; i++) par.push(mp(45, B[1] + (P[1] - B[1]) * i / 90));
          g.strokeStyle = ROSE; g.lineWidth = 3; g.shadowColor = ROSE; g.shadowBlur = 8; g.beginPath(); par.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke();
          g.strokeStyle = GOLD; g.beginPath(); g.moveTo(pb[0], pb[1]); g.lineTo(pp[0], pp[1]); g.stroke(); g.shadowBlur = 0;
          var dg = Math.min(LG, el), dpar = Math.min(LP, el), qg = mp.apply(null, atGC(dg)), qp = mp(45, B[1] + (P[1] - B[1]) * dpar / LP);
          g.fillStyle = GOLD; g.beginPath(); g.arc(qg[0], qg[1], 7, 0, TAU); g.fill(); g.fillStyle = ROSE; g.beginPath(); g.arc(qp[0], qp[1], 7, 0, TAU); g.fill();
          if (el > LP + 3200) ts = tm;
        }
        [[pb, 'Bordeaux', -10, -10, 'right'], [pp, 'Portland', 10, 20, 'left']].forEach(function (c) { g.fillStyle = '#fff'; g.beginPath(); g.arc(c[0][0], c[0][1], 5, 0, TAU); g.fill(); txt(g, c[1], c[0][0] + c[2], c[0][1] + c[3], '#fff', 14, c[4], 700, 'rgba(4,6,20,.9)'); });
        g.restore();
        if (trip) { var fl = 880; read.innerHTML = '<span style="color:' + GOLD + '">Le grand cercle est une <b>droite</b></span> (' + U.fr(LG, 0) + ' km, ' + dur(LG / fl) + ' à ' + fl + ' km/h) ; <span style="color:' + ROSE + '">le parallèle est un <b>cercle</b></span> (' + U.fr(LP, 0) + ' km, ' + dur(LP / fl) + ').'; }
        else read.innerHTML = 'Chaque point M de la sphère est projeté <b>depuis le centre O</b> sur le plan tangent : tout plan passant par O (donc tout grand cercle) coupe le plan tangent selon une <b>droite</b>.';
      }
    };
  });

  /* ======================================================= Distance sur la sphère : vecteurs OA, OB, angle et grand cercle (3D) */
  S.register('distance-sphere', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, R = 168, CX = 268, CY = 222, G = S.makeGlobe(R, 1.15);
    var A = [45, -0.6], B = [45, -120.6], names = ['Bordeaux', 'Portland'], view = { lat0: 40, lon0: -62 };
    var PRE = {
      bp: { l: 'Bordeaux–Portland', a: [45, -0.6], b: [45, -120.6], n: ['Bordeaux', 'Portland'] },
      pt: { l: 'Paris–Tokyo', a: [48.86, 2.35], b: [35.68, 139.69], n: ['Paris', 'Tokyo'] },
      pn: { l: 'Paris–New York', a: [48.86, 2.35], b: [40.71, -74.0], n: ['Paris', 'New York'] },
      qs: { l: 'Quito–Singapour', a: [-0.18, -78.47], b: [1.35, 103.82], n: ['Quito', 'Singapour'] }
    };
    function dot3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function slerp(a, b, f) {
      var om = Math.acos(U.clamp(dot3(a, b), -1, 1)), so = Math.sin(om) || 1e-9, k1 = Math.sin((1 - f) * om) / so, k2 = Math.sin(f * om) / so;
      return [k1 * a[0] + k2 * b[0], k1 * a[1] + k2 * b[1], k1 * a[2] + k2 * b[2]];
    }
    function proj(v, k) { var ll = SP.toLL(v), q = G.xyz(ll[0], ll[1], view.lat0, view.lon0); k = k == null ? 1 : k; return [CX + R * k * q[0], CY - R * k * q[1], q[2]]; }
    function recenter() {
      var m = SP.toV(A[0], A[1]), n = SP.toV(B[0], B[1]), c = [m[0] + n[0], m[1] + n[1], m[2] + n[2]], l = Math.hypot(c[0], c[1], c[2]);
      if (l < .2) return; c = c.map(function (x) { return x / l; }); var ll = SP.toLL(c); view.lat0 = U.clamp(ll[0] * .8 + 8, -70, 70); view.lon0 = ll[1];
    }
    var ctrl = UI.row(root), sl = {};
    UI.chips(ctrl, Object.keys(PRE).map(function (k) { return { id: k, label: PRE[k].l }; }), {
      value: 'bp', color: GOLD, onchange: function (id) { var P = PRE[id]; A = P.a.slice(); B = P.b.slice(); names = P.n.slice(); sync(); recenter(); }
    });
    var opt = { plan: true, axes: true };
    UI.chips(ctrl, [{ id: 'plan', label: 'Plan OAB' }, { id: 'axes', label: 'Axes' }], { multi: true, value: ['plan', 'axes'], color: VIOL, onchange: function (id, v) { opt.plan = v.indexOf('plan') >= 0; opt.axes = v.indexOf('axes') >= 0; } });
    function latFmt(v) { return SP.fmtLat(v); }
    function lonFmt(v) { return SP.fmtLon(v); }
    function mk(row, label, col, idx, k, mn, mx) { return UI.slider(row, { label: label, min: mn, max: mx, step: 0.1, value: (idx ? B : A)[k], color: col, w: 6, fmt: k ? lonFmt : latFmt, oninput: function (v) { (idx ? B : A)[k] = v; names[idx] = idx ? 'B' : 'A'; } }); }
    var rowA = UI.row(root), rowB = UI.row(root);
    sl.a0 = mk(rowA, 'A : latitude φ', BLUE, 0, 0, -90, 90); sl.a1 = mk(rowA, 'longitude λ', BLUE, 0, 1, -180, 180);
    sl.b0 = mk(rowB, 'B : latitude φ', MINT, 1, 0, -90, 90); sl.b1 = mk(rowB, 'longitude λ', MINT, 1, 1, -180, 180);
    function sync() { sl.a0.set(A[0]); sl.a1.set(A[1]); sl.b0.set(B[0]); sl.b1.set(B[1]); }
    var read = UI.readout(root);
    read.innerHTML = '<b>OA · OB = R<sub>T</sub>² cos α</b> donne l’angle α entre les rayons ; la distance le long du grand cercle vaut <b>R<sub>T</sub> × α</b> (α en radians).';

    var drag = -2, last = [0, 0];
    S.pointer(st, {
      down: function (x, y) {
        last = [x, y]; drag = -1;
        [A, B].forEach(function (P, i) { var q = proj(SP.toV(P[0], P[1])); if (q[2] > 0 && Math.hypot(q[0] - x, q[1] - y) < 20) drag = i; });
      },
      drag: function (x, y) {
        if (drag >= 0) {
          var ll = G.inv(x - CX, y - CY, view.lat0, view.lon0);
          if (ll) { var P = drag ? B : A; P[0] = Math.round(U.clamp(ll[0], -90, 90) * 10) / 10; P[1] = Math.round((((ll[1] + 540) % 360) - 180) * 10) / 10; names[drag] = drag ? 'B' : 'A'; sync(); }
        } else { view.lon0 -= (x - last[0]) * .4; view.lat0 = U.clamp(view.lat0 + (y - last[1]) * .4, -80, 80); }
        last = [x, y];
      },
      up: function () { drag = -2; }
    });

    function pathLL(pts, col, lw, dash) { // tracé des parties visibles d'une ligne [[lat,lon],…]
      var seg = [];
      function flush() { if (seg.length > 1) { g.beginPath(); seg.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke(); } seg = []; }
      g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.setLineDash(dash || []);
      pts.forEach(function (p) { var q = G.xyz(p[0], p[1], view.lat0, view.lon0); if (q[2] > 0) seg.push([CX + R * q[0], CY - R * q[1]]); else flush(); });
      flush(); g.restore();
    }
    function pt(v, col, label, al) {
      var q = proj(v), vis = q[2] > 0;
      g.save(); g.globalAlpha = vis ? 1 : .45; g.shadowColor = col; g.shadowBlur = 12; g.fillStyle = col; g.strokeStyle = '#fff'; g.lineWidth = 1.6;
      g.beginPath(); g.arc(q[0], q[1], 6, 0, TAU); g.fill(); g.shadowBlur = 0; g.stroke(); g.restore();
      txt(g, label, q[0] + (al === 'right' ? -11 : 11), q[1] - 10, '#fff', 15, al || 'left', 700, 'rgba(4,6,20,.92)');
    }

    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 0, 0, 530, Hh, 18); g.fill();
        var a = SP.toV(A[0], A[1]), b = SP.toV(B[0], B[1]), c = dot3(a, b), al = Math.acos(U.clamp(c, -1, 1));
        var dist = RT * al, route = SP.pathLen(SP.straight(A[0], A[1], B[0], B[1], 120));
        // globe translucide
        g.save(); g.globalAlpha = .6; G.draw(g, CX, CY, view.lat0, view.lon0, { halo: false }); g.restore();
        g.strokeStyle = 'rgba(140,215,255,.55)'; g.lineWidth = 1.6; g.beginPath(); g.arc(CX, CY, R, 0, TAU); g.stroke();
        G.grat(g, CX, CY, view.lat0, view.lon0, 30, { eq: 'rgba(255,255,255,.55)', gw: 'rgba(255,255,255,.55)' });
        // plan (O, A, B) et grand cercle complet, comme dans l'applet GeoGebra d'origine
        var arc = [], i, u3 = [b[0] - c * a[0], b[1] - c * a[1], b[2] - c * a[2]], ul = Math.hypot(u3[0], u3[1], u3[2]) || 1, full = [];
        u3 = u3.map(function (x) { return x / ul; });
        for (i = 0; i <= 120; i++) { var th = i / 120 * TAU, cs = Math.cos(th), sn = Math.sin(th); full.push([cs * a[0] + sn * u3[0], cs * a[1] + sn * u3[1], cs * a[2] + sn * u3[2]]); }
        if (opt.plan && ul > 1e-3) {
          g.fillStyle = 'rgba(167,148,255,.16)'; g.beginPath(); full.forEach(function (v, k) { var q = proj(v); if (k) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fill();
        }
        if (ul > 1e-3) G.line(g, CX, CY, full.map(SP.toLL), view.lat0, view.lon0, { color: 'rgba(255,209,102,.5)', lw: 1.6, back: true });
        // secteur O-A-B
        for (i = 0; i <= 40; i++) arc.push(proj(slerp(a, b, i / 40)));
        g.fillStyle = 'rgba(255,209,102,.17)'; g.beginPath(); g.moveTo(CX, CY); arc.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.closePath(); g.fill();
        // route « droite » en latitude/longitude et grand cercle
        pathLL(SP.straight(A[0], A[1], B[0], B[1], 80), VIOL, 2.6, [6, 6]);
        G.line(g, CX, CY, SP.gc(A[0], A[1], B[0], B[1], 80), view.lat0, view.lon0, { color: GOLD, lw: 4, glow: 10 });
        // vecteurs OA, OB
        var qa = proj(a), qb = proj(b);
        g.save(); g.globalAlpha = qa[2] > 0 ? 1 : .55; arrow(g, CX, CY, qa[0], qa[1], BLUE, 2.6); g.restore();
        g.save(); g.globalAlpha = qb[2] > 0 ? 1 : .55; arrow(g, CX, CY, qb[0], qb[1], MINT, 2.6); g.restore();
        // angle α
        var ap = []; for (i = 0; i <= 24; i++) ap.push(proj(slerp(a, b, i / 24), .3));
        g.strokeStyle = ROSE; g.lineWidth = 3; g.beginPath(); ap.forEach(function (q, k) { if (k) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke();
        var qm = proj(slerp(a, b, .5), .46); txt(g, 'α', qm[0], qm[1] + 5, ROSE, 19, 'center', 800, 'rgba(4,6,20,.9)');
        g.fillStyle = '#fff'; g.beginPath(); g.arc(CX, CY, 4.5, 0, TAU); g.fill(); txt(g, 'O', CX - 9, CY + 18, INK, 14, 'right', 700, 'rgba(4,6,20,.9)');
        if (opt.axes) [[[1, 0, 0], 'x', '#ff6b6b'], [[0, 1, 0], 'y', '#6bd66b'], [[0, 0, 1], 'z', '#6aa6ff']].forEach(function (ax) {
          var q = proj(ax[0], 1.32); g.save(); g.globalAlpha = .85; arrow(g, CX, CY, q[0], q[1], ax[2], 1.8); g.restore(); txt(g, ax[1], q[0] + 6, q[1] - 4, ax[2], 14, 'left', 700, 'rgba(4,6,20,.9)');
        });
        pt(a, BLUE, names[0], 'left'); pt(b, MINT, names[1], 'left');
        // légende du globe
        txt(g, 'glisser : tourner le globe · déplacer A ou B', 265, Hh - 12, 'rgba(255,255,255,.6)', 12, 'center', 400);
        txt(g, 'grand cercle', 14, 28, GOLD, 14, 'left', 700); txt(g, 'route « droite » en lat./long.', 14, 48, VIOL, 14, 'left', 700);

        // panneau de calcul
        var X = 546, w = 340, y = 12;
        g.fillStyle = 'rgba(8,12,40,.55)'; panel(g, 536, 0, 364, Hh, 18); g.fill();
        function card(h, col) { g.fillStyle = 'rgba(255,255,255,.05)'; panel(g, X, y, w, h, 12); g.fill(); g.fillStyle = col; panel(g, X, y + 6, 4, h - 12, 2); g.fill(); }
        card(86, BLUE);
        txt(g, '$​' === 0 ? '' : 'Coordonnées sur la sphère unité (OA/R_T et OB/R_T)', X + 14, y + 20, MUT, 12, 'left', 500);
        txt(g, 'A', X + 14, y + 46, BLUE, 15, 'left', 800); txt(g, '(' + a.map(function (x) { return U.fr(x, 3); }).join(' ; ') + ')', X + 34, y + 46, INK, 15, 'left', 600);
        txt(g, 'B', X + 14, y + 71, MINT, 15, 'left', 800); txt(g, '(' + b.map(function (x) { return U.fr(x, 3); }).join(' ; ') + ')', X + 34, y + 71, INK, 15, 'left', 600);
        y += 94; card(66, ROSE);
        txt(g, 'cos α = OA · OB / R_T²', X + 14, y + 22, MUT, 13, 'left', 500); txt(g, U.fr(c, 3), X + w - 14, y + 24, INK, 20, 'right', 800);
        txt(g, 'α = ' + U.fr(al / D2R, 1) + '°  =  ' + U.fr(al, 3) + ' rad', X + 14, y + 52, ROSE, 18, 'left', 800);
        y += 74; card(70, GOLD);
        txt(g, 'Distance le long du grand cercle', X + 14, y + 22, MUT, 13, 'left', 500);
        txt(g, 'AB = R_T α = ' + U.fr(dist, 0) + ' km', X + 14, y + 54, GOLD, 24, 'left', 800);
        y += 78; card(62, VIOL);
        txt(g, 'Route « droite » en latitude/longitude', X + 14, y + 22, MUT, 13, 'left', 500);
        txt(g, U.fr(route, 0) + ' km', X + 14, y + 49, VIOL, 20, 'left', 800); txt(g, (route - dist < 1 ? '=' : '+' + U.fr(route - dist, 0) + ' km'), X + w - 14, y + 49, route - dist < 1 ? MUT : ROSE, 16, 'right', 700);
        txt(g, 'R_T = 6 371 km', X + w / 2, y + 86, MUT, 13, 'center', 500);
      }
    };
  });
})();
