/* Terre — « Lune » : phases de la Lune (vue de dessus + vue depuis la Terre, lever/coucher)
   et face cachée (rotation synchrone). Socle : static/js/soleil/core.js */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, TAU = U.TAU, D2R = U.D2R;
  var INK = '#eef1ff', MUT = '#a9b2d6', GOLD = '#ffd166', BLUE = '#5cc8ff', ROSE = '#ff6fb5', MINT = '#38f0c4', VIOL = '#a794ff';
  var TSYN = 29.53, TSID = 27.32, TYR = 365.25;
  function txt(g, s, x, y, col, size, al, w, halo, hw) { return U.rich(g, s, x, y, col || INK, size || 16, al || 'left', w || 400, halo, hw); }
  function tw(g, s, size, wt) { g.font = (wt || 600) + ' ' + size + 'px Outfit, sans-serif'; return g.measureText(s).width; }
  function pill(g, s, x, y, col, size, al, wt) {
    size = size || 14; var w = tw(g, s, size, wt || 600) + 18, h = size + 11, x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x;
    g.save(); g.fillStyle = 'rgba(8,12,40,.8)'; g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1; g.beginPath(); g.roundRect(x0, y - h / 2, w, h, h / 2); g.fill(); g.stroke(); g.restore();
    txt(g, s, x0 + 9, y + size * .35, col || '#fff', size, 'left', wt || 600);
  }
  function panel(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r || 16); }
  function card(g, x, y, w, h, col) { g.fillStyle = 'rgba(255,255,255,.05)'; panel(g, x, y, w, h, 12); g.fill(); g.fillStyle = col; panel(g, x, y + 6, 4, h - 12, 2); g.fill(); }
  function fr(v, d) { return U.fr(v, d == null ? 1 : d); }
  function dot(g, x, y, r, col, glow) { g.save(); g.shadowColor = glow || col; g.shadowBlur = r * 2.2; g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
  function earth(g, x, y, r) {
    var gr = g.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); gr.addColorStop(0, '#8fd3ff'); gr.addColorStop(.6, '#2f86e0'); gr.addColorStop(1, '#0b2a70');
    g.save(); g.shadowColor = BLUE; g.shadowBlur = r * 1.6; g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore();
    g.fillStyle = 'rgba(80,180,100,.85)'; g.beginPath(); g.ellipse(x - r * .2, y - r * .1, r * .45, r * .3, .4, 0, TAU); g.fill();
  }
  function arrow(g, x1, y1, x2, y2, col, lw, hs) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = hs || 10; g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw || 2;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - h * Math.cos(a - .4), y2 - h * Math.sin(a - .4)); g.lineTo(x2 - h * Math.cos(a + .4), y2 - h * Math.sin(a + .4)); g.closePath(); g.fill(); g.restore();
  }
  var MARIA = [[-.3, -.25, .3, .2, .3], [.12, -.3, .2, .22, 0], [-.1, .12, .32, .2, .5], [.38, .05, .18, .15, 0], [-.42, .3, .16, .12, 0], [.1, .42, .2, .12, 0]];
  function maria(g, r, alpha) {
    g.fillStyle = 'rgba(70,76,100,' + (alpha == null ? .55 : alpha) + ')';
    MARIA.forEach(function (m) { g.beginPath(); g.ellipse(m[0] * r, m[1] * r, m[2] * r, m[3] * r, m[4], 0, TAU); g.fill(); });
  }
  /* disque lunaire vu depuis l'hémisphère nord, théta = élongation (0 nouvelle, π pleine) */
  function phaseDisc(g, x, y, r, theta) {
    var waning = theta > Math.PI, th = waning ? TAU - theta : theta, c = Math.cos(th);
    g.save(); g.translate(x, y);
    g.fillStyle = '#161b34'; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
    g.fillStyle = 'rgba(120,140,200,.10)'; maria(g, r, .15); // lumière cendrée
    g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke();
    g.save(); if (waning) g.scale(-1, 1);
    g.beginPath(); g.moveTo(0, -r); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false);
    for (var i = 0; i <= 48; i++) { var ph = Math.PI * (1 - i / 48); g.lineTo(r * Math.sin(ph) * c, -r * Math.cos(ph)); }
    g.closePath(); g.restore();
    if (th > .01) {
      g.save(); g.clip();
      var gr = g.createRadialGradient(-r * .2, -r * .2, r * .1, 0, 0, r * 1.05); gr.addColorStop(0, '#fffbe8'); gr.addColorStop(1, '#d9d6c4');
      g.fillStyle = gr; g.fillRect(-r, -r, 2 * r, 2 * r); maria(g, r); g.restore();
    }
    g.restore();
  }
  function phaseName(f) { // f : fraction de période synodique 0..1
    if (f < .03 || f >= .97) return 'Nouvelle Lune';
    if (f < .22) return 'Premier croissant';
    if (f < .28) return 'Premier quartier';
    if (f < .47) return 'Gibbeuse croissante';
    if (f < .53) return 'Pleine Lune';
    if (f < .72) return 'Gibbeuse décroissante';
    if (f < .78) return 'Dernier quartier';
    return 'Dernier croissant';
  }
  function hhmm(h) { h = ((h % 24) + 24) % 24; var hh = Math.floor(h), mm = Math.round((h - hh) * 60); if (mm === 60) { hh = (hh + 1) % 24; mm = 0; } return hh + ' h' + (mm < 10 ? '0' : '') + mm; }


  /* ---- Lune en 3D : carte équirectangulaire (NASA / LRO, domaine public, static/lune-texture.jpg) échantillonnée pixel par pixel ---- */
  var MT = { ready: false, w: 0, h: 0, lum: null, cbs: [], loading: false };
  function moonTex() {
    if (MT.ready || MT.loading) return; MT.loading = true;
    var im = new Image();
    im.onload = function () {
      var c = document.createElement('canvas'); c.width = im.width; c.height = im.height; var x = c.getContext('2d'); x.drawImage(im, 0, 0);
      var d = x.getImageData(0, 0, c.width, c.height).data, n = c.width * c.height, L = new Float32Array(n);
      for (var i = 0; i < n; i++) L[i] = d[i * 4] / 255;
      MT.w = c.width; MT.h = c.height; MT.lum = L; MT.ready = true;
    };
    im.src = '/lune-texture.jpg';
  }
  function norm3(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  /* Monde : X droite, Y vers le fond, Z haut ; la caméra est en (0, -cos e, sin e) (e = site). Corps : longitude 0 sur l'axe +X du corps,
     lui-même tourné de psi autour de Z. L = direction du Soleil (monde). */
  function MoonView(R, elev) {
    var N = Math.ceil(2 * R + 4), c = N / 2, se = Math.sin(elev), ce = Math.cos(elev);
    var nx = [], ny = [], nz = [], lon = [], row = [], al = [], idx = [];
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
      var x = (i + .5 - c) / R, y = -(j + .5 - c) / R, r = Math.sqrt(x * x + y * y); if (r > 1 + 1 / R) continue;
      var a = U.clamp((1 - r) * R + .5, 0, 1); if (r > .999) { x *= .999 / r; y *= .999 / r; r = .999; }
      var z = Math.sqrt(1 - r * r), X = x, Y = y * se - z * ce, Z = y * ce + z * se;
      nx.push(X); ny.push(Y); nz.push(Z); lon.push(Math.atan2(Y, X)); row.push(.5 - Math.asin(Math.max(-1, Math.min(1, Z))) / Math.PI); al.push(a * 255); idx.push((j * N + i) * 4);
    }
    var n = idx.length; nx = new Float32Array(nx); ny = new Float32Array(ny); nz = new Float32Array(nz); lon = new Float32Array(lon); row = new Float32Array(row); al = new Uint8ClampedArray(al); idx = new Int32Array(idx);
    var cv = document.createElement('canvas'); cv.width = cv.height = N; var cx = cv.getContext('2d'), img = cx.createImageData(N, N), d = img.data;
    return {
      draw: function (g, x, y, rLog, psi, L, amb) {
        if (!MT.ready) return false;
        var w = MT.w, h = MT.h, lum = MT.lum, Lx = L[0], Ly = L[1], Lz = L[2], am = amb == null ? .04 : amb;
        for (var k = 0; k < n; k++) {
          var lam = nx[k] * Lx + ny[k] * Ly + nz[k] * Lz;
          var u = (lon[k] - psi) / TAU + .5; u -= Math.floor(u); u *= w; var u0 = u | 0, fu = u - u0, u1 = u0 + 1 >= w ? 0 : u0 + 1;
          var v = row[k] * (h - 1), v0 = v | 0, fv = v - v0, v1 = v0 + 1 >= h ? h - 1 : v0 + 1;
          var t = (lum[v0 * w + u0] * (1 - fu) + lum[v0 * w + u1] * fu) * (1 - fv) + (lum[v1 * w + u0] * (1 - fu) + lum[v1 * w + u1] * fu) * fv;
          var b = lam > -.06 ? Math.pow((lam + .06) / 1.06, .6) : 0, vv = t * (1.55 * b + am), o = idx[k];
          d[o] = vv * 255 + (1 - b) * am * t * 30; d[o + 1] = vv * 250 + (1 - b) * am * t * 55; d[o + 2] = vv * 238 + (1 - b) * am * t * 110; d[o + 3] = al[k];
        }
        cx.putImageData(img, 0, 0);
        var s = rLog / R * N; g.drawImage(cv, x - s / 2, y - s / 2, s, s);
        return true;
      },
      pt: function (dirW, rLog) { // point d'un vecteur du monde (unitaire) sur le disque, et visibilité
        var X = dirW[0], Y = dirW[1], Z = dirW[2];
        return { x: X * rLog, y: -(Y * se + Z * ce) * rLog, vis: (-Y * ce + Z * se) > 0.02 };
      }
    };
  }

  /* ====================================================== Phases de la Lune */
  S.register('phases-lune', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var frame = 'soleil', day = 3, playing = true;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'soleil', label: 'Soleil fixe : cycle des phases' }, { id: 'etoiles', label: 'Étoiles fixes : une révolution' }], { value: 'soleil', color: GOLD, onchange: function (id) { frame = id; day = id === 'soleil' ? day % TSYN : day % 60; sl.set(Math.round(day)); } });
    var bp = UI.btn(ctrl, '⏸ Pause', function () { playing = !playing; bp.textContent = playing ? '⏸ Pause' : '▶ Lecture'; });
    var sl = UI.slider(ctrl, { label: 'date', min: 0, max: 59, step: 0.5, value: day, color: BLUE, w: 4.4, fmt: function (v) { return 'jour ' + fr(v, 1); }, oninput: function (v) { day = v; playing = false; bp.textContent = '▶ Lecture'; } });
    var read = UI.readout(root);
    var CX = 280, CY = 224, R = 138, MV = null;
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        if (playing) { day += dt * 2.2; if (day > 59.5) day = 0; sl.set(Math.round(day * 2) / 2); }
        g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        // angles (écran : y vers le haut, sens trigonométrique vu du pôle Nord)
        var sunA = frame === 'soleil' ? Math.PI : Math.PI + TAU * day / TYR;
        var moonA = frame === 'soleil' ? Math.PI + TAU * day / TSYN : Math.PI + TAU * day / TSID;
        var theta = ((moonA - sunA) % TAU + TAU) % TAU;
        var age = theta / TAU * TSYN, f = theta / TAU;
        // rayons du Soleil
        var ux = Math.cos(sunA), uy = -Math.sin(sunA);
        for (var k = -1; k <= 1; k++) {
          var ox = CX + ux * 222 + (-uy) * k * 84, oy = CY + uy * 222 + ux * k * 84;
          arrow(g, ox, oy, ox - ux * 52, oy - uy * 52, 'rgba(255,209,102,.8)', 4, 12);
        }
        txt(g, 'lumière du Soleil', Math.max(70, Math.min(490, CX + ux * 236 + (-uy) * 130)), Math.max(40, Math.min(400, CY + uy * 236 + ux * 130 - 12)), GOLD, 12, 'center', 600);
        // orbite
        g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.setLineDash([6, 6]); g.lineWidth = 1.4; g.beginPath(); g.arc(CX, CY, R, 0, TAU); g.stroke(); g.restore();
        if (frame === 'etoiles') { // repère « étoile » fixe dans la direction de départ
          g.save(); g.strokeStyle = 'rgba(167,148,255,.7)'; g.setLineDash([3, 5]); g.lineWidth = 1.4; g.beginPath(); g.moveTo(CX, CY); g.lineTo(CX - (R + 70), CY); g.stroke(); g.restore();
          txt(g, '✦ étoile lointaine', CX - R - 74, CY - 10, VIOL, 12, 'left', 600);
        }
        // Terre : demi-disque éclairé côté Soleil
        earth(g, CX, CY, 26);
        g.save(); g.fillStyle = 'rgba(2,4,18,.62)'; g.beginPath(); g.arc(CX, CY, 26, sunA * -1 + Math.PI / 2, sunA * -1 + Math.PI / 2 + Math.PI); g.fill(); g.restore();
        // Lune
        var mx = CX + R * Math.cos(moonA), my = CY - R * Math.sin(moonA), mr = 16;
        g.save(); g.fillStyle = '#242a48'; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.fill(); g.restore();
        g.save(); g.beginPath(); g.arc(mx, my, mr, sunA * -1 + Math.PI / 2 + Math.PI, sunA * -1 + Math.PI / 2 + TAU); g.closePath();
        var gl = g.createLinearGradient(mx - mr, my, mx + mr, my); gl.addColorStop(0, '#fff7da'); gl.addColorStop(1, '#e6e2cf'); g.fillStyle = gl; g.shadowColor = '#fff3c0'; g.shadowBlur = 10; g.fill(); g.restore();
        g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.stroke();
        // ligne Terre -> Lune
        g.save(); g.strokeStyle = 'rgba(92,200,255,.55)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(CX + 30 * Math.cos(moonA), CY - 30 * Math.sin(moonA)); g.lineTo(mx - (mr + 3) * Math.cos(moonA), my + (mr + 3) * Math.sin(moonA)); g.stroke(); g.restore();
        txt(g, 'Terre', CX, CY + 46, BLUE, 12, 'center', 700);
        txt(g, 'Lune', mx + (Math.cos(moonA) >= 0 ? 24 : -24), my + 4, INK, 12, Math.cos(moonA) >= 0 ? 'left' : 'right', 700, 'rgba(4,6,20,.9)');
        txt(g, 'vue de dessus (au-dessus du pôle Nord) · distances et tailles non respectées', 280, 424, MUT, 11, 'center', 500);
        if (frame === 'etoiles') {
          var rev = day / TSID;
          pill(g, fr(day, 1) + ' j : ' + fr(rev, 2) + ' tour (étoiles) · ' + fr(day / TSYN, 2) + ' cycle (phases)', 280, 24, GOLD, 13, 'center', 600);
        } else pill(g, 'âge de la Lune : ' + fr(age, 1) + ' j', 280, 24, GOLD, 13, 'center', 600);
        // panneau droit : la Lune vue depuis la Terre
        var X = 576, w = 316;
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        txt(g, 'vue depuis la Terre (hémisphère nord)', 734, 24, MUT, 12, 'center', 600);
        moonTex(); if (!MV) MV = MoonView(104, 0);
        g.save(); g.shadowColor = 'rgba(255,240,200,.35)'; g.shadowBlur = 24; g.fillStyle = 'rgba(0,0,0,.01)'; g.beginPath(); g.arc(734, 108, 66, 0, TAU); g.fill(); g.restore();
        if (!MV.draw(g, 734, 108, 68, -Math.PI / 2, [Math.sin(theta), Math.cos(theta), 0], .05)) phaseDisc(g, 734, 108, 66, theta);
        card(g, X, 192, w, 64, GOLD);
        txt(g, phaseName(f), X + 16, 220, GOLD, 20, 'left', 800);
        txt(g, 'éclairée à ' + fr((1 - Math.cos(theta)) / 2 * 100, 0) + ' %  ·  ' + (theta < Math.PI ? 'croissante' : 'décroissante'), X + 16, 243, MUT, 12, 'left', 500);
        var rise = 6 + 24 * f, set = 18 + 24 * f, tr = 12 + 24 * f;
        card(g, X, 266, w, 84, BLUE);
        txt(g, 'Passage au sud (zénith) vers ' + hhmm(tr), X + 16, 290, INK, 13, 'left', 600);
        txt(g, 'Lever ≈ ' + hhmm(rise) + '   ·   coucher ≈ ' + hhmm(set), X + 16, 313, BLUE, 15, 'left', 800);
        txt(g, 'si le Soleil se lève à 6 h et se couche à 18 h', X + 16, 335, MUT, 11, 'left', 500);
        card(g, X, 360, w, 64, VIOL);
        txt(g, 'Révolution (étoiles) : 27,3 j', X + 16, 383, VIOL, 14, 'left', 700);
        txt(g, 'Cycle des phases : 29,5 j', X + 16, 406, MINT, 14, 'left', 700);
        read.innerHTML = frame === 'soleil'
          ? 'La Lune est toujours <b>à moitié éclairée</b> ; ce qu’on en voit dépend de l’angle <b>Soleil-Terre-Lune</b>. Plus la Lune est « à côté » du Soleil dans le ciel, plus le croissant est fin, et plus elle se lève et se couche à peu près en même temps que lui.'
          : 'Dans le repère des <b>étoiles</b>, la Lune fait un tour en <b>27,3 j</b>. Mais la Terre a avancé sur son orbite : le Soleil a « tourné » d’environ 27°. Il faut <b>≈ 2 j de plus</b> pour retrouver la même phase : 29,5 j.';
      }
    };
  });

  /* ====================================================== Face cachée : Lune en 3D */
  S.register('face-lune', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, MVs = null, MVb = null;
    var ratio = 1, a = 0.35, rot = a + Math.PI, playing = true;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 0, label: 'La Lune ne tourne pas sur elle-même' }, { id: 1, label: 'Rotation = révolution (réel)' }, { id: 2, label: 'Deux fois plus vite' }], { value: '1', color: GOLD, onchange: function (id) { ratio = +id; sl.set(ratio); rot = a + Math.PI; } });
    var bp = UI.btn(ctrl, '⏸ Pause', function () { playing = !playing; bp.textContent = playing ? '⏸ Pause' : '▶ Lecture'; });
    var sl = UI.slider(ctrl, { label: 'tours sur elle-même par révolution', min: 0, max: 2.5, step: 0.05, value: ratio, color: BLUE, w: 4.4, fmt: function (v) { return fr(v, 2); }, oninput: function (v) { ratio = v; } });
    var read = UI.readout(root);
    moonTex();
    var CX = 290, CY = 238, S0 = 182, E = .62, se = Math.sin(E), ce = Math.cos(E), LS = [-1, 0, 0], rM = 44;
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        if (playing) { var da = dt * TAU / 9; a += da; rot += ratio * da; }
        g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        if (!MVs) { MVs = MoonView(64, E); MVb = MoonView(104, 0); }
        // Soleil (rayons venant de la gauche)
        for (var k = -1; k <= 1; k++) arrow(g, 18, CY + k * 96, 66, CY + k * 96, 'rgba(255,209,102,.8)', 4, 12);
        txt(g, 'lumière du Soleil', 18, CY - 134, GOLD, 12, 'left', 600);
        // orbite et direction Terre-Lune
        g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.setLineDash([6, 6]); g.lineWidth = 1.4; g.beginPath(); g.ellipse(CX, CY, S0, S0 * se, 0, 0, TAU); g.stroke(); g.restore();
        var mx = CX + S0 * Math.cos(a), my = CY - S0 * Math.sin(a) * se, behind = Math.sin(a) > 0;
        g.save(); g.strokeStyle = 'rgba(92,200,255,.4)'; g.setLineDash([3, 5]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(CX, CY); g.lineTo(mx, my); g.stroke(); g.restore();
        function drawEarth() { earth(g, CX, CY, 30); g.save(); g.fillStyle = 'rgba(2,4,18,.58)'; g.beginPath(); g.arc(CX, CY, 30, -Math.PI / 2, Math.PI / 2); g.fill(); g.restore(); txt(g, 'Terre', CX, CY + 50, BLUE, 12, 'center', 700, 'rgba(4,6,20,.9)'); }
        function drawMoon() {
          if (!MVs.draw(g, mx, my, rM, rot, LS, .07)) { dot(g, mx, my, rM, '#cfcab8'); }
          g.save(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(mx, my - ce * rM - 1); g.lineTo(mx, my - ce * (rM + 18)); g.moveTo(mx, my + ce * rM + 1); g.lineTo(mx, my + ce * (rM + 14)); g.stroke(); g.restore();
          txt(g, 'N', mx + 7, my - ce * (rM + 16), 'rgba(255,255,255,.7)', 11, 'left', 700, 'rgba(4,6,20,.9)');
          [[1, ROSE, 'A'], [-1, BLUE, 'B']].forEach(function (m) {
            var q = MVs.pt([m[0] * Math.cos(rot), m[0] * Math.sin(rot), 0], rM);
            if (q.vis) { dot(g, mx + q.x, my + q.y, 5.5, m[1]); txt(g, m[2], mx + q.x * 1.45 + (q.x >= 0 ? 4 : -4), my + q.y * 1.45 + 4, m[1], 14, q.x >= 0 ? 'left' : 'right', 800, 'rgba(4,6,20,.9)'); }
          });
          txt(g, 'Lune', mx, my + rM + 20 + ce * 4, INK, 12, 'center', 700, 'rgba(4,6,20,.9)');
        }
        if (behind) { drawMoon(); drawEarth(); } else { drawEarth(); drawMoon(); }
        pill(g, ratio < .03 ? 'la Lune ne tourne pas sur elle-même' : fr(ratio, 2) + ' tour sur elle-même par révolution', 300, 24, GOLD, 13, 'center', 600);
        txt(g, 'A et B : deux points opposés de l’équateur lunaire (A au centre de la face visible au départ) · tailles non respectées', 280, 424, MUT, 11, 'center', 500);
        // panneau droit : disque vu de la Terre (pleinement éclairé pour la lisibilité)
        var X = 576, w = 316, cxm = 734, cym = 124, rD = 84, psiV = rot - a - 3 * Math.PI / 2;
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        txt(g, 'la Lune vue depuis la Terre', cxm, 24, MUT, 12, 'center', 600);
        if (!MVb.draw(g, cxm, cym, rD, psiV, norm3([.25, -1, .15]), .1)) dot(g, cxm, cym, rD, '#cfcab8');
        var seen = [false, false];
        [[1, ROSE, 'A', 0], [-1, BLUE, 'B', 1]].forEach(function (m) {
          var q = MVb.pt([m[0] * Math.cos(psiV), m[0] * Math.sin(psiV), 0], rD);
          if (q.vis) { seen[m[3]] = true; dot(g, cxm + q.x, cym + q.y, 8, m[1]); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(cxm + q.x, cym + q.y, 8, 0, TAU); g.stroke(); txt(g, m[2], cxm + q.x, cym + q.y - 14, m[1], 15, 'center', 800, 'rgba(4,6,20,.95)'); }
        });
        card(g, X, 226, w, 56, ROSE); txt(g, 'A : ' + (seen[0] ? 'visible' : 'cachée'), X + 16, 252, ROSE, 18, 'left', 800); txt(g, 'face tournée vers la Terre au départ', X + 16, 272, MUT, 12, 'left', 500);
        card(g, X, 290, w, 56, BLUE); txt(g, 'B : ' + (seen[1] ? 'visible' : 'cachée'), X + 16, 316, BLUE, 18, 'left', 800); txt(g, 'face opposée', X + 16, 336, MUT, 12, 'left', 500);
        var sync = Math.abs(ratio - 1) < .03;
        card(g, X, 354, w, 74, GOLD);
        txt(g, sync ? 'Rotation synchrone' : ratio < .03 ? 'Pas de rotation propre' : 'Rotation non synchrone', X + 16, 380, GOLD, 15, 'left', 800);
        txt(g, sync ? 'même face toujours visible : A reste au centre' : 'on voit successivement toutes les faces', X + 16, 402, MUT, 12, 'left', 500);
        txt(g, sync ? 'B n’est jamais vue depuis la Terre' : 'A et B apparaissent tour à tour', X + 16, 420, MUT, 12, 'left', 500);
        read.innerHTML = sync
          ? 'La Lune fait <b>un tour sur elle-même en une révolution</b> (27,3 j) : regardez les mers sombres sur la sphère, elles tournent avec l’orbite et restent tournées vers la Terre. Les <b>marées</b> terrestres ont freiné sa rotation (verrouillage gravitationnel).'
          : ratio < .03
            ? 'Sans rotation propre, la Lune garderait la <b>même orientation par rapport aux étoiles</b> en tournant autour de la Terre (simple translation circulaire) : la Terre verrait <b>toutes les faces</b>.'
            : 'Avec une autre vitesse de rotation, on verrait toutes les faces défiler. Revenez à la rotation <b>synchrone</b> (1 tour par révolution) pour reproduire la Lune réelle.';
      }
    };
  });

  /* ====================================================== Libration */
  function MoonFree(R) { // disque vu de la Terre, orienté par la longitude/latitude du point sous-terrestre (nord en haut)
    var N = Math.ceil(2 * R + 4), c = N / 2, X = [], Y = [], Z = [], al = [], idx = [];
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
      var x = (i + .5 - c) / R, y = -(j + .5 - c) / R, r = Math.sqrt(x * x + y * y); if (r > 1 + 1 / R) continue;
      var a = U.clamp((1 - r) * R + .5, 0, 1); if (r > .999) { x *= .999 / r; y *= .999 / r; r = .999; }
      X.push(x); Y.push(y); Z.push(Math.sqrt(1 - r * r)); al.push(a * 255); idx.push((j * N + i) * 4);
    }
    var n = idx.length; X = new Float32Array(X); Y = new Float32Array(Y); Z = new Float32Array(Z); al = new Uint8ClampedArray(al); idx = new Int32Array(idx);
    var cv = document.createElement('canvas'); cv.width = cv.height = N; var cx = cv.getContext('2d'), img = cx.createImageData(N, N), d = img.data;
    return {
      draw: function (g, px, py, rLog, lon0, lat0) {
        if (!MT.ready) return false;
        var w = MT.w, h = MT.h, lum = MT.lum, cl = Math.cos(lat0), sl = Math.sin(lat0), co = Math.cos(lon0), so = Math.sin(lon0);
        var ex = -so, ey = co, nx = -sl * co, ny = -sl * so, nz = cl, qx = cl * co, qy = cl * so, qz = sl;
        for (var k = 0; k < n; k++) {
          var x = X[k], y = Y[k], z = Z[k], bx = x * ex + y * nx + z * qx, by = x * ey + y * ny + z * qy, bz = y * nz + z * qz;
          var u = Math.atan2(by, bx) / TAU + .5; u *= w; var u0 = u | 0, fu = u - u0, u1 = u0 + 1 >= w ? 0 : u0 + 1;
          var v = (.5 - Math.asin(bz > 1 ? 1 : bz < -1 ? -1 : bz) / Math.PI) * (h - 1), v0 = v | 0, fv = v - v0, v1 = v0 + 1 >= h ? h - 1 : v0 + 1;
          var t = (lum[v0 * w + u0] * (1 - fu) + lum[v0 * w + u1] * fu) * (1 - fv) + (lum[v1 * w + u0] * (1 - fu) + lum[v1 * w + u1] * fu) * fv;
          var vv = t * 1.5 * (.8 + .2 * Math.sqrt(z)), o = idx[k]; d[o] = vv * 255; d[o + 1] = vv * 250; d[o + 2] = vv * 238; d[o + 3] = al[k];
        }
        cx.putImageData(img, 0, 0);
        var s = rLog / R * N; g.drawImage(cv, px - s / 2, py - s / 2, s, s);
        return true;
      }
    };
  }
  S.register('libration', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, MF = null, mode = 'both', t = 0, playing = true, acc = 1, E_ = 0.0549, TANO = 27.5546, TDRA = 27.2122, INC = 6.68 * D2R;
    var GW = 72, GH = 36, seen = new Uint8Array(GW * GH), cellv = [], wtot = 0, cell, mini = null, lastDraw = -1;
    for (var gj = 0; gj < GH; gj++) for (var gi = 0; gi < GW; gi++) { var la = ((gj + .5) / GH - .5) * -Math.PI, lo = ((gi + .5) / GW - .5) * TAU, cl = Math.cos(la); cellv.push([cl * Math.cos(lo), cl * Math.sin(lo), Math.sin(la), cl]); wtot += cl; }
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'none', label: 'Sans libration' }, { id: 'lon', label: 'Libration en longitude' }, { id: 'lat', label: 'Libration en latitude' }, { id: 'both', label: 'Les deux (réel)' }], { value: 'both', color: GOLD, onchange: function (id) { mode = id; seen.fill(0); } });
    var bp = UI.btn(ctrl, '⏸ Pause', function () { playing = !playing; bp.textContent = playing ? '⏸ Pause' : '▶ Lecture'; });
    var bg = UI.btn(ctrl, 'Quadrillage', function () { grid = !grid; }), grid = true;
    var sl = UI.slider(ctrl, { label: 'date', min: 0, max: 60, step: 0.1, value: 0, color: BLUE, w: 4, fmt: function (v) { return 'jour ' + fr(v, 1); }, oninput: function (v) { t = v; playing = false; bp.textContent = '▶ Lecture'; } });
    var read = UI.readout(root);
    read.innerHTML = 'La Lune tourne à vitesse constante, mais son orbite est elliptique : sa vitesse orbitale varie (<b>libration en longitude</b>, ≈ ± 8° en réalité). Son axe est incliné de 6,7° sur l’orbite (<b>libration en latitude</b>). Il s’y ajoute la libration diurne (± 1°, parallaxe). Au total on voit <b>≈ 59 %</b> de la surface, pas 50 %.';
    moonTex();
    function angles(tt) {
      var M = TAU * tt / TANO, E = M, i; for (i = 0; i < 8; i++) E = M + E_ * Math.sin(E);
      var nu = 2 * Math.atan2(Math.sqrt(1 + E_) * Math.sin(E / 2), Math.sqrt(1 - E_) * Math.cos(E / 2)), l = nu - M; l = Math.atan2(Math.sin(l), Math.cos(l));
      return [l, INC * Math.sin(TAU * tt / TDRA)];
    }
    function eff(tt) { var a = angles(tt); return [mode === 'lon' || mode === 'both' ? a[0] : 0, mode === 'lat' || mode === 'both' ? a[1] : 0]; }
    function proj(lonD, latD, e, R) { // point du sol -> disque
      var lo = lonD * D2R, la = latD * D2R, cl = Math.cos(e[1]), sl = Math.sin(e[1]), co = Math.cos(e[0]), so = Math.sin(e[0]);
      var b = [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
      var x = b[0] * -so + b[1] * co, y = b[0] * -sl * co + b[1] * -sl * so + b[2] * cl, z = b[0] * cl * co + b[1] * cl * so + b[2] * sl;
      return { x: x * R, y: -y * R, vis: z > 0 };
    }
    return {
      frame: function (t0, dt) {
        if (!st.fit()) return;
        if (playing) { t += dt * 3; if (t > 60) t = 0; sl.set(Math.round(t * 10) / 10); }
        acc += dt; if (acc < .05 && !st.dirty) return; acc = 0; st.dirty = false;
        var e = eff(t), cdir = [Math.cos(e[1]) * Math.cos(e[0]), Math.cos(e[1]) * Math.sin(e[0]), Math.sin(e[1])];
        // surface déjà vue
        for (var k = 0, sw = 0; k < cellv.length; k++) { var cv_ = cellv[k]; if (cv_[0] * cdir[0] + cv_[1] * cdir[1] + cv_[2] * cdir[2] > 0) seen[k] = 1; if (seen[k]) sw += cv_[3]; }
        var pct = sw / wtot * 100;
        g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        var cx = 280, cy = 232, R = 168;
        if (!MF) MF = MoonFree(120);
        g.save(); g.shadowColor = 'rgba(255,240,200,.3)'; g.shadowBlur = 30; g.fillStyle = 'rgba(0,0,0,.01)'; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.restore();
        if (!MF.draw(g, cx, cy, R, e[0], e[1])) { txt(g, 'chargement de la carte…', cx, cy, MUT, 14, 'center', 500); }
        // quadrillage 30°
        if (grid && MT.ready) {
          g.save(); g.strokeStyle = 'rgba(10,18,60,.7)'; g.lineWidth = 1.3;
          for (var la = -60; la <= 60; la += 30) { g.beginPath(); var pen = false; for (var lo = -100; lo <= 100; lo += 4) { var q = proj(lo, la, e, R); if (q.vis) { if (pen) g.lineTo(cx + q.x, cy + q.y); else g.moveTo(cx + q.x, cy + q.y); pen = true; } else pen = false; } g.stroke(); }
          for (var lo2 = -90; lo2 <= 90; lo2 += 30) { g.beginPath(); pen = false; for (var la2 = -90; la2 <= 90; la2 += 4) { var q2 = proj(lo2, la2, e, R); if (q2.vis) { if (pen) g.lineTo(cx + q2.x, cy + q2.y); else g.moveTo(cx + q2.x, cy + q2.y); pen = true; } else pen = false; } g.stroke(); }
          g.restore();
        }
        // disque moyen (sans libration) en pointillés
        g.save(); g.strokeStyle = 'rgba(255,255,255,.28)'; g.setLineDash([4, 6]); g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.restore();
        // repères : Mer des Crises (limbe est), Tycho (sud)
        [['Mer des Crises', 59.1, 17, ROSE], ['Tycho', -11.4, -43.3, MINT], ['Mer de la Tranquillité', 31.4, 8.5, GOLD]].forEach(function (m) {
          var q = proj(m[1], m[2], e, R); if (!q.vis) return; dot(g, cx + q.x, cy + q.y, 4.5, m[3]);
          txt(g, m[0], cx + q.x + (q.x > 40 ? -8 : 8), cy + q.y - 8, m[3], 12, q.x > 40 ? 'right' : 'left', 700, 'rgba(4,6,20,.9)');
        });
        txt(g, 'N', cx, cy - R - 10, MUT, 13, 'center', 700); txt(g, 'E', cx + R + 14, cy + 4, MUT, 13, 'center', 700); txt(g, 'O', cx - R - 14, cy + 4, MUT, 13, 'center', 700);
        pill(g, 'longitude du centre : ' + (e[0] >= 0 ? '+' : '−') + fr(Math.abs(e[0]) / D2R, 1) + '°   ·   latitude : ' + (e[1] >= 0 ? '+' : '−') + fr(Math.abs(e[1]) / D2R, 1) + '°', 280, 18, GOLD, 12, 'center', 600);
        txt(g, 'vue depuis la Terre, nord en haut · quadrillage tous les 30° · cercle pointillé : disque moyen', 280, 428, MUT, 11, 'center', 500);
        // panneau droit : carte de ce qui a déjà été vu
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        txt(g, 'carte de la Lune : déjà vu depuis la Terre', 734, 24, MUT, 12, 'center', 600);
        var mx0 = 584, my0 = 36, mw = 300, mh = 150;
        if (MT.ready) {
          if (!mini) { mini = document.createElement('canvas'); mini.width = 256; mini.height = 128; var mx_ = mini.getContext('2d'), im = mx_.createImageData(256, 128); for (var yy = 0; yy < 128; yy++) for (var xx = 0; xx < 256; xx++) { var vv = MT.lum[Math.floor(yy / 128 * MT.h) * MT.w + Math.floor(xx / 256 * MT.w)] * 1.5, o = (yy * 256 + xx) * 4; im.data[o] = vv * 255; im.data[o + 1] = vv * 250; im.data[o + 2] = vv * 238; im.data[o + 3] = 255; } mx_.putImageData(im, 0, 0); }
          g.save(); panel(g, mx0, my0, mw, mh, 8); g.clip(); g.drawImage(mini, mx0, my0, mw, mh);
          for (var gj2 = 0; gj2 < GH; gj2++) for (var gi2 = 0; gi2 < GW; gi2++) { var kk = gj2 * GW + gi2, vis = cellv[kk][0] * cdir[0] + cellv[kk][1] * cdir[1] + cellv[kk][2] * cdir[2] > 0; g.fillStyle = vis ? 'rgba(255,209,102,.22)' : seen[kk] ? 'rgba(0,0,0,0)' : 'rgba(6,10,36,.72)'; if (vis || !seen[kk]) g.fillRect(mx0 + gi2 * mw / GW, my0 + gj2 * mh / GH, mw / GW + .6, mh / GH + .6); }
          g.restore();
        }
        g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1; panel(g, mx0, my0, mw, mh, 8); g.stroke();
        card(g, X, 198, w, 66, GOLD); txt(g, 'Surface déjà vue : ' + fr(pct, 0) + ' %', X + 16, 226, GOLD, 22, 'left', 800); txt(g, mode === 'none' ? 'sans libration : exactement la moitié' : 'sur les 60 jours (≈ 59 % en réalité)', X + 16, 248, MUT, 12, 'left', 500);
        card(g, X, 274, w, 62, ROSE); txt(g, 'longitude : ' + (e[0] >= 0 ? '+' : '−') + fr(Math.abs(e[0]) / D2R, 1) + '°', X + 16, 300, ROSE, 17, 'left', 800); txt(g, 'orbite elliptique (± 8°)', X + 16, 322, MUT, 12, 'left', 500);
        card(g, X, 344, w, 62, BLUE); txt(g, 'latitude : ' + (e[1] >= 0 ? '+' : '−') + fr(Math.abs(e[1]) / D2R, 1) + '°', X + 16, 370, BLUE, 17, 'left', 800); txt(g, 'axe incliné de 6,7° (± 6,7°)', X + 16, 392, MUT, 12, 'left', 500);
        // petit graphique l(t), b(t)
        var gx0 = 590, gx1 = 880, gy = 424;
        g.save(); g.lineWidth = 1.6;
        [[0, ROSE], [1, BLUE]].forEach(function (c) {
          g.strokeStyle = c[1]; g.beginPath(); for (var d = 0; d <= 60; d += 1) { var a = angles(d)[c[0]] / D2R, xx = gx0 + d / 60 * (gx1 - gx0), yy = gy - 6 - a * 1.2; if (d) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.stroke();
        });
        g.strokeStyle = 'rgba(255,255,255,.7)'; var xc = gx0 + t / 60 * (gx1 - gx0); g.beginPath(); g.moveTo(xc, gy - 20); g.lineTo(xc, gy + 8); g.stroke(); g.restore();
      }
    };
  });

  /* ====================================================== Lune de la page de titre */
  S.register('hero-lune', function (root) {
    var st = S.stage(root, 700, 700), g = st.g, MV = null, psi = 0.5, acc = 1, Lh = norm3([-.8, -.42, .32]);
    moonTex();
    return {
      frame: function (t, dt) {
        if (!st.fit() || !MT.ready) return;
        if (!MV) MV = MoonView(190, .3);
        psi += dt * .1; acc += dt; if (acc < .06) return; acc = 0;
        g.clearRect(0, 0, 700, 700);
        var gr = g.createRadialGradient(350, 350, 270, 350, 350, 340); gr.addColorStop(0, 'rgba(210,225,255,.16)'); gr.addColorStop(1, 'rgba(210,225,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 700, 700);
        MV.draw(g, 350, 350, 285, psi, Lh, .05);
      }
    };
  });

  /* ====================================================== Le rayon « patate » */
  S.register('potato-radius', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, lr = Math.log10(11.3), RHO = 3000, GG = 6.674e-11, SIG = 1e8;
    var BODIES = [['Phobos', 11.3, 0], ['Mimas', 198, 1], ['Vesta', 263, 0], ['Cérès', 470, 1], ['Lune', 1737, 0], ['Terre', 6371, 1]];
    var ctrl = UI.row(root), sl;
    UI.chips(ctrl, BODIES.slice(0, 5).map(function (b, i) { return { id: i, label: b[0] }; }), { value: '0', color: GOLD, onchange: function (id) { lr = Math.log10(BODIES[+id][1]); sl.set(lr); } });
    sl = UI.slider(ctrl, { label: 'rayon du corps', min: 0.4, max: 3.8, step: 0.01, value: lr, color: BLUE, w: 6.4, fmt: function (v) { return fr(Math.pow(10, v), v < 1 ? 1 : 0) + ' km'; }, oninput: function (v) { lr = v; } });
    var read = UI.readout(root);
    read.innerHTML = 'Au centre d’un corps de rayon R et de masse volumique ρ, la pression vaut environ <b>P ≈ (2π/3) G ρ² R²</b>. Quand elle dépasse la <b>résistance de la roche</b> (≈ 10<sup>8</sup> Pa), la roche flue sous son propre poids : le corps devient sphérique. Pour des corps rocheux, cela se produit vers <b>200 à 300 km de rayon</b>.';
    function sci(v, d) { var e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e); return fr(m, d) + '×10^{' + e + '}'; }
    function hh(th) { return .5 * Math.sin(2 * th + .7) + .32 * Math.sin(3 * th + 1.9) + .22 * Math.sin(5 * th + .2) + .15 * Math.sin(7 * th + 2.6) + .1 * Math.sin(11 * th + 1); }
    var CR = [[-.35, -.3, .22], [.25, .1, .3], [-.1, .38, .16], [.42, -.4, .14], [-.5, .15, .12], [.05, -.5, .1], [.55, .35, .1]];
    return {
      frame: function (t, dt) {
        if (!st.fit()) return; g.clearRect(0, 0, W, Hh);
        var Rk = Math.pow(10, lr), Rm = Rk * 1000, gs = 4 / 3 * Math.PI * GG * RHO * Rm, Pc = 2 * Math.PI / 3 * GG * RHO * RHO * Rm * Rm, q = Pc / SIG, A = .36 / (1 + Math.pow(q, 1.2));
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        // le corps (taille à l'écran constante) et la sphère de même rayon moyen
        var BX = 280, BY = 150, Rb = 96, i, N = 160;
        g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.setLineDash([5, 6]); g.lineWidth = 1.2; g.beginPath(); g.arc(BX, BY, Rb, 0, TAU); g.stroke(); g.restore();
        g.beginPath();
        for (i = 0; i <= N; i++) { var th = i / N * TAU, r = Rb * (1 + A * hh(th)), x = BX + r * Math.cos(th) * (1 + .55 * A), y = BY + r * Math.sin(th) * (1 - .25 * A); if (i) g.lineTo(x, y); else g.moveTo(x, y); }
        g.closePath();
        var gr = g.createRadialGradient(BX - Rb * .4, BY - Rb * .4, Rb * .1, BX, BY, Rb * 1.3); gr.addColorStop(0, '#d8d2c4'); gr.addColorStop(.55, '#8c867b'); gr.addColorStop(1, '#3a3834');
        g.save(); g.shadowColor = 'rgba(255,235,190,.3)'; g.shadowBlur = 24; g.fillStyle = gr; g.fill(); g.restore();
        g.save(); g.clip(); CR.forEach(function (c) { g.fillStyle = 'rgba(40,38,34,.35)'; g.beginPath(); g.arc(BX + c[0] * Rb, BY + c[1] * Rb, c[2] * Rb, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,245,220,.25)'; g.lineWidth = 1.5; g.beginPath(); g.arc(BX + c[0] * Rb - 1, BY + c[1] * Rb - 1, c[2] * Rb, .9, 3.6); g.stroke(); }); g.restore();
        txt(g, 'taille à l’écran non respectée · pointillés : sphère de même rayon moyen', 280, 38, MUT, 11, 'center', 500);
        // axe logarithmique des rayons
        var x0 = 50, x1 = 510, ay = 346, AX = function (km) { return x0 + Math.log10(km) / 4 * (x1 - x0); };
        g.fillStyle = 'rgba(182,156,255,.2)'; panel(g, AX(200), ay - 30, AX(300) - AX(200), 60, 4); g.fill();
        txt(g, 'rayon « patate »', (AX(200) + AX(300)) / 2, ay - 54, VIOL, 12, 'center', 700, 'rgba(4,6,20,.9)');
        g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, ay); g.lineTo(x1, ay); g.stroke();
        [1, 10, 100, 1000, 10000].forEach(function (km) { g.beginPath(); g.moveTo(AX(km), ay - 5); g.lineTo(AX(km), ay + 5); g.stroke(); txt(g, km >= 1000 ? fr(km / 1000, 0) + ' 000 km' : fr(km, 0) + ' km', AX(km), ay + 22, MUT, 11, 'center', 500); });
        BODIES.forEach(function (b) { var bx = AX(b[1]); dot(g, bx, ay, 4.5, GOLD); txt(g, b[0], bx, ay + (b[2] ? 20 : -14) + (b[2] ? 18 : 0), GOLD, 11, 'center', 600, 'rgba(4,6,20,.9)'); });
        var cx = AX(Rk); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(cx, ay - 30); g.lineTo(cx, ay - 4); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(cx, ay - 29); g.lineTo(cx - 7, ay - 42); g.lineTo(cx + 7, ay - 42); g.closePath(); g.fill();
        // cartes
        var X = 576, w = 316;
        card(g, X, 14, w, 92, BLUE); txt(g, 'Rayon', X + 16, 36, MUT, 13, 'left', 500); txt(g, 'R = ' + (Rk < 10 ? fr(Rk, 1) : fr(Rk, 0)) + ' km', X + 16, 70, BLUE, 26, 'left', 800); txt(g, 'gravité en surface g ≈ ' + (gs < .1 ? fr(gs, 3) : fr(gs, 2)) + ' m/s²', X + 16, 94, INK, 13, 'left', 600);
        card(g, X, 118, w, 108, VIOL); txt(g, 'Pression au centre (roche, ρ = 3 000 kg/m³)', X + 16, 140, MUT, 12, 'left', 500); txt(g, 'P_c ≈ ' + sci(Pc, 1) + ' Pa', X + 16, 172, VIOL, 22, 'left', 800);
        txt(g, 'résistance de la roche ≈ 10^{8} Pa', X + 16, 196, INK, 13, 'left', 600); txt(g, 'P_c / résistance = ' + (q < .01 ? sci(q, 1) : fr(q, 2)), X + 16, 216, MUT, 12, 'left', 500);
        var vd = q < .3 ? ['Patate : la roche résiste', 'forme irrégulière, comme Phobos', ROSE] : q < 1.3 ? ['Zone de transition', 'presque rond, quelques écarts (Mimas, Vesta)', GOLD] : ['Sphère : la roche flue', 'l’équilibre hydrostatique impose la sphère', MINT];
        card(g, X, 238, w, 84, vd[2]); txt(g, vd[0], X + 16, 266, vd[2], 18, 'left', 800); txt(g, vd[1], X + 16, 290, MUT, 12, 'left', 500); txt(g, 'écart à la sphère : ± ' + fr(A * 100, 0) + ' %', X + 16, 310, INK, 12, 'left', 600);
      }
    };
  });

})();
