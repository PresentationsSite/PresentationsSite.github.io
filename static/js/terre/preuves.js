/* Terre — animations « Forme de la Terre » : preuves d'Aristote, distance à l'horizon, Ératosthène / Anaxagore */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, TAU = U.TAU, D2R = U.D2R, RT = S.RT;
  var INK = '#eef1ff', MUT = '#a9b2d6', GOLD = '#ffd166', BLUE = '#5cc8ff', ROSE = '#ff6fb5', MINT = '#38f0c4', VIOL = '#a794ff';
  function txt(g, s, x, y, col, size, al, w, halo) { return U.rich(g, s, x, y, col || INK, size || 16, al || 'left', w || 400, halo); }
  function arrow(g, x0, y0, x1, y1, col, lw, head) {
    var a = Math.atan2(y1 - y0, x1 - x0); head = head || 10;
    g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw || 2; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - Math.cos(a) * head * .6, y1 - Math.sin(a) * head * .6); g.stroke();
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - head * Math.cos(a - .45), y1 - head * Math.sin(a - .45)); g.lineTo(x1 - head * Math.cos(a + .45), y1 - head * Math.sin(a + .45)); g.closePath(); g.fill();
  }
  function panel(g, x, y, w, h, r) {
    g.save(); g.beginPath(); g.roundRect(x, y, w, h, r || 16); g.restore();
  }
  function fmtLen(m) { return m >= 1000 ? U.fr(m / 1000, m >= 10000 ? 0 : 1) + ' km' : (m < 10 ? U.fr(m, 1) : U.fr(m, 0)) + ' m'; }
  function fmtKm(km) { return km < 10 ? U.fr(km, 1) + ' km' : U.fr(km, 0) + ' km'; }

  /* petit voilier de profil : yb = ligne de flottaison, hauteur totale 30 m (coque 8 m) */
  function ship(g, x, yb, kx, ky, alpha) {
    g.save(); g.globalAlpha = alpha == null ? 1 : alpha;
    var w = 11 * kx;
    g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(x - w, yb - 8 * ky); g.lineTo(x + w, yb - 8 * ky); g.lineTo(x + w * .72, yb); g.lineTo(x - w * .72, yb); g.closePath(); g.fill();
    g.fillStyle = '#f4f1ea'; g.fillRect(x - w, yb - 8 * ky, 2 * w, Math.max(1, ky * 1.2));
    g.strokeStyle = '#3a2f2a'; g.lineWidth = Math.max(1.5, kx * .6); g.beginPath(); g.moveTo(x, yb - 8 * ky); g.lineTo(x, yb - 30 * ky); g.stroke();
    g.fillStyle = '#fffaf0';
    g.beginPath(); g.moveTo(x + kx * .8, yb - 29 * ky); g.lineTo(x + 8 * kx, yb - 11 * ky); g.lineTo(x + kx * .8, yb - 11 * ky); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(x - kx * .8, yb - 27 * ky); g.lineTo(x - 7 * kx, yb - 11 * ky); g.lineTo(x - kx * .8, yb - 11 * ky); g.closePath(); g.fill();
    g.restore();
  }

  /* ======================================================= Aristote 1 : le bateau qui disparaît */
  S.register('bateau', function (root) {
    var W = 900, Hh = 420, st = S.stage(root, W, Hh), g = st.g;
    var Dkm = 0, play = true, hold = 0, h = 2;
    var ctrl = UI.row(root);
    var slD = UI.slider(ctrl, { label: 'distance du bateau', min: 0, max: 36, step: .1, value: 0, color: ROSE, fmt: function (v) { return U.fr(v, 1) + ' km'; }, w: 5.2, oninput: function (v) { Dkm = v; play = false; } });
    UI.slider(ctrl, { label: 'hauteur des yeux', min: 1, max: 40, step: .5, value: 2, color: BLUE, fmt: function (v) { return U.fr(v, 1) + ' m'; }, w: 4.4, oninput: function (v) { h = v; } });
    UI.btn(ctrl, '▶ Il s’éloigne', function () { Dkm = 0; slD.set(0); play = true; hold = 0; }, 'main');
    var read = UI.readout(root);
    var Rd = 450, a = 480 / 36000, b = a * a * (RT * 1000) / Rd; // échelles horizontale / verticale (cohérentes avec un cercle de rayon Rd)
    var cx0 = 300, cy0 = 600, tho = -.62;
    function P(th, r) { return [cx0 + r * Math.sin(th), cy0 - r * Math.cos(th)]; }
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        if (play) { if (Dkm >= 36) { hold += dt; if (hold > 1.6) { Dkm = 0; hold = 0; } } else Dkm = Math.min(36, Dkm + dt * 2.6); slD.set(Dkm); }
        g.clearRect(0, 0, W, Hh);
        // ciel + mer (vue de côté, courbure exagérée)
        var sky = g.createLinearGradient(0, 0, 0, Hh); sky.addColorStop(0, '#16285e'); sky.addColorStop(1, '#4a78c4');
        g.fillStyle = sky; panel(g, 0, 0, 580, Hh, 18); g.fill();
        g.save(); panel(g, 0, 0, 580, Hh, 18); g.clip();
        g.beginPath(); g.arc(cx0, cy0, Rd, 0, TAU); g.closePath();
        var sea = g.createLinearGradient(0, 150, 0, Hh); sea.addColorStop(0, '#1d79c9'); sea.addColorStop(1, '#0a2a66');
        g.fillStyle = sea; g.fill(); g.strokeStyle = 'rgba(160,225,255,.9)'; g.lineWidth = 2.5; g.stroke();
        var Dm = Dkm * 1000, dobs = Math.sqrt(2 * RT * 1000 * h), hid = Math.max(0, Math.pow(Dm - dobs, 2) / (2 * RT * 1000));
        // observateur
        var E = P(tho, Rd + h * b), F = P(tho, Rd);
        var dTan = Math.acos(Rd / (Rd + h * b)), thT = tho + dTan, T = P(thT, Rd);
        // rayon rasant
        var dir = [Math.cos(thT), Math.sin(thT)];
        g.strokeStyle = GOLD; g.lineWidth = 2; g.setLineDash([7, 6]);
        g.beginPath(); g.moveTo(E[0], E[1]); g.lineTo(T[0] + dir[0] * 420, T[1] + dir[1] * 420); g.stroke(); g.setLineDash([]);
        g.fillStyle = GOLD; g.beginPath(); g.arc(T[0], T[1], 5, 0, TAU); g.fill();
        txt(g, 'horizon', T[0] + 8, T[1] + 26, GOLD, 15, 'left', 600, 'rgba(5,10,40,.8)');
        // bateau
        var ths = tho + Dm * a / Rd, B = P(ths, Rd);
        g.save(); g.translate(B[0], B[1]); g.rotate(ths);
        ship(g, 0, 0, 2.3, b, 1);
        g.restore();
        // zone cachée à l'observateur : entre le rayon rasant (au-delà de l'horizon) et la surface de la mer (fixe)
        var E2 = [T[0] + dir[0] * 1400, T[1] + dir[1] * 1400], th2 = Math.atan2(E2[0] - cx0, cy0 - E2[1]);
        g.save(); g.beginPath(); g.moveTo(T[0], T[1]); g.lineTo(E2[0], E2[1]);
        for (var q = 0; q <= 60; q++) { var tq = th2 + (thT - th2) * q / 60, Pq = P(tq, Rd); g.lineTo(Pq[0], Pq[1]); }
        g.closePath();
        var zg = g.createLinearGradient(T[0], 0, E2[0], 0); zg.addColorStop(0, 'rgba(6,10,40,.30)'); zg.addColorStop(1, 'rgba(6,10,40,.62)');
        g.fillStyle = zg; g.fill();
        g.setLineDash([3, 5]); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.2; g.stroke(); g.setLineDash([]);
        g.restore();
        var dz = .62, Zm = P(thT + dz, Rd + .5 * Rd * (1 / Math.cos(dz) - 1)); txt(g, 'zone cachée à l’observateur', Zm[0], Zm[1] + 5, 'rgba(255,255,255,.85)', 14, 'center', 600, 'rgba(4,8,34,.6)');
        // observateur (personnage)
        g.strokeStyle = '#fff'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(F[0], F[1]); g.lineTo(E[0], E[1]); g.stroke();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(E[0], E[1], 5, 0, TAU); g.fill();
        txt(g, 'observateur', F[0] - 6, F[1] + 26, '#fff', 14, 'left', 600);
        g.restore();
        txt(g, 'dessin non à l’échelle : courbure et hauteurs très exagérées', 16, Hh - 14, 'rgba(255,255,255,.75)', 13);
        // vue de l'observateur
        var vx = 610, vy = 30, vw = 280, vh = 330, hy = vy + 170;
        g.save(); panel(g, vx, vy, vw, vh, 18); g.clip();
        var sk = g.createLinearGradient(0, vy, 0, hy); sk.addColorStop(0, '#3c78d8'); sk.addColorStop(1, '#bfe0ff'); g.fillStyle = sk; g.fillRect(vx, vy, vw, hy - vy);
        var se = g.createLinearGradient(0, hy, 0, vy + vh); se.addColorStop(0, '#2b84cf'); se.addColorStop(1, '#0b3a80'); g.fillStyle = se; g.fillRect(vx, hy, vw, vh - hy);
        var k = 5.2 * 6 / (6 + Dkm), kk = k, xc = vx + vw / 2 + 20;
        // fantôme de la partie cachée
        g.save(); g.beginPath(); g.rect(vx, vy, vw, hy - vy); g.clip();
        var yb = Dm <= dobs ? hy + (1 - Dm / Math.max(dobs, 1)) * 38 + 4 : hy + kk * hid;
        ship(g, xc, yb, kk * .6, kk, 1);
        g.restore();
        if (Dm > dobs) { // coque cachée : contour pointillé sous l'horizon
          g.save(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.setLineDash([4, 4]); g.lineWidth = 1.5;
          g.strokeRect(xc - 11 * kk * .6, hy - 8 * kk + kk * hid, 22 * kk * .6, 8 * kk); g.restore();
        }
        g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(vx, hy); g.lineTo(vx + vw, hy); g.stroke();
        g.restore();
        g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1.5; panel(g, vx, vy, vw, vh, 18); g.stroke();
        txt(g, 'ce que voit l’observateur', vx + vw / 2, vy + vh + 22, MUT, 14, 'center', 600);
        read.innerHTML = 'Horizon à <b>' + fmtKm(dobs / 1000) + '</b> · bateau à <b>' + fmtKm(Dkm) + '</b> · ' +
          (Dm <= dobs ? 'le bateau est <b>entièrement visible</b>.' : 'partie masquée : <b>' + U.fr(Math.min(hid, 30), 1) + ' m</b> sur 30 m' + (hid >= 30 ? ' — <b>il a disparu</b> !' : (hid > 8 ? ' (la coque et une partie du mât)' : ' (une partie de la coque)')) + '.');
      }
    };
  });

  /* ======================================================= Aristote 2 : l'ombre de la Terre sur la Lune */
  S.register('eclipse-lune', function (root) {
    var W = 900, Hh = 400, st = S.stage(root, W, Hh), g = st.g;
    var mode = 'sphere', tilt = 55 * D2R, p = 0, play = true, dir = 1;
    var ctrl = UI.row(root);
    var chips = UI.chips(ctrl, [{ id: 'sphere', label: '🌍 Terre sphérique', color: BLUE }, { id: 'disque', label: '💿 Terre en forme de disque', color: ROSE }], {
      value: 'sphere', onchange: function (id) { mode = id; tiltSl.el.style.display = id === 'disque' ? '' : 'none'; read.dirty = true; }
    });
    var tiltSl = UI.slider(ctrl, { label: 'orientation du disque', min: 0, max: 75, step: 1, value: 55, color: ROSE, fmt: function (v) { return U.fr(v, 0) + '°'; }, w: 2.8, oninput: function (v) { tilt = v * D2R; } });
    tiltSl.el.style.display = 'none';
    var tSl = UI.slider(ctrl, { label: 'la Lune traverse l’ombre', min: 0, max: 1, step: .001, value: 0, color: GOLD, fmt: function (v) { return ''; }, w: 0, oninput: function (v) { p = v; play = false; } });
    var read = UI.readout(root);
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        if (play) { p += dir * dt * .07; if (p > 1) { p = 1; dir = -1; } if (p < 0) { p = 0; dir = 1; } tSl.set(p); }
        g.clearRect(0, 0, W, Hh);
        var Re = 58, ex = 190, ey = 200, cl = Math.cos(tilt);
        var sw = mode === 'sphere' ? Re : Re * cl; // demi-largeur de l'ombre dans le plan de l'orbite
        // fond vue de dessus
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 0, 0, 570, Hh, 18); g.fill();
        txt(g, 'vue de dessus', 16, 28, MUT, 14, 'left', 600);
        for (var i = 0; i < 7; i++) { var yy = ey - 90 + i * 30; arrow(g, 22, yy, 100, yy, 'rgba(255,210,100,.9)', 2.4, 9); }
        txt(g, 'lumière du Soleil', 22, 330, GOLD, 14, 'left', 600);
        // cône d'ombre (cylindre)
        var sg = g.createLinearGradient(ex, 0, 560, 0); sg.addColorStop(0, 'rgba(0,0,0,.62)'); sg.addColorStop(1, 'rgba(0,0,0,.18)');
        g.fillStyle = sg; g.fillRect(ex, ey - sw, 560 - ex, 2 * sw);
        // Terre
        if (mode === 'sphere') S.drawEarth(g, ex, ey, Re, t * .25);
        else {
          g.save(); g.translate(ex, ey); g.rotate(tilt); // disque vu de côté : segment perpendiculaire à sa normale
          g.fillStyle = '#4aa3e8'; g.strokeStyle = '#bfe7ff'; g.lineWidth = 2;
          g.beginPath(); g.roundRect(-5, -Re, 10, 2 * Re, 4); g.fill(); g.stroke(); g.restore();
          arrow(g, ex, ey, ex + 40 * Math.cos(tilt), ey + 40 * Math.sin(tilt), 'rgba(255,255,255,.8)', 1.8, 8);
        }
        txt(g, 'Terre', ex, ey + Re + 24, '#fff', 15, 'center', 600);
        // Lune : trajectoire verticale
        var mx = 470, rm = 22, xm = (p - .5) * 2 * 112, ym = ey + xm * (22 / 28);
        g.strokeStyle = 'rgba(255,255,255,.25)'; g.setLineDash([4, 6]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(mx, ey - 110); g.lineTo(mx, ey + 110); g.stroke(); g.setLineDash([]);
        g.save(); g.shadowColor = 'rgba(255,255,255,.5)'; g.shadowBlur = 14;
        var lg = g.createRadialGradient(mx - 7, ym - 7, 2, mx, ym, rm); lg.addColorStop(0, '#f4f4fa'); lg.addColorStop(1, '#bfc2d2');
        g.fillStyle = lg; g.beginPath(); g.arc(mx, ym, rm, 0, TAU); g.fill(); g.restore();
        g.save(); g.beginPath(); g.arc(mx, ym, rm, 0, TAU); g.clip(); // la partie de la Lune dans l'ombre se teinte progressivement
        g.fillStyle = 'rgba(122,40,24,.88)'; g.fillRect(mx - rm - 2, ey - sw, 2 * rm + 4, 2 * sw); g.restore();
        txt(g, 'Lune', mx + rm + 8, ym + 5, '#fff', 14, 'left', 600);
        // vue depuis la Terre
        var cx = 745, cy = 200, rM = 28, mxv = cx + xm, Rs = rM * 2.6;
        g.save(); panel(g, 600, 10, 290, 380, 18); g.clip();
        g.fillStyle = '#05060f'; g.fillRect(600, 10, 290, 380);
        g.restore();
        g.save(); panel(g, 600, 10, 290, 380, 18); g.clip();
        // Lune (disque clair), puis ombre
        g.save(); g.beginPath(); g.arc(mxv, cy, rM, 0, TAU); g.clip();
        var mg = g.createRadialGradient(mxv - 14, cy - 14, 4, mxv, cy, rM); mg.addColorStop(0, '#f4f4fa'); mg.addColorStop(1, '#b8bbc9');
        g.fillStyle = mg; g.fillRect(mxv - rM, cy - rM, 2 * rM, 2 * rM);
        g.fillStyle = 'rgba(190,200,215,.6)'; [[-.3, -.2, .16], [.25, .1, .2], [-.1, .4, .12], [.4, -.35, .1]].forEach(function (c) { g.beginPath(); g.arc(mxv + c[0] * rM, cy + c[1] * rM, c[2] * rM, 0, TAU); g.fill(); });
        g.beginPath(); g.ellipse(cx, cy, mode === 'sphere' ? Rs : Rs * cl, Rs, 0, 0, TAU);
        var og = g.createRadialGradient(cx, cy, Rs * .3, cx, cy, Rs); og.addColorStop(0, 'rgba(110,22,10,.92)'); og.addColorStop(1, 'rgba(150,40,20,.78)');
        g.fillStyle = og; g.fill();
        g.restore();
        g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.4; g.beginPath(); g.arc(mxv, cy, rM, 0, TAU); g.stroke();
        g.strokeStyle = 'rgba(255,150,120,.8)'; g.setLineDash([5, 5]); g.lineWidth = 1.5;
        g.beginPath(); g.ellipse(cx, cy, mode === 'sphere' ? Rs : Rs * cl, Rs, 0, 0, TAU); g.stroke(); g.setLineDash([]);
        g.restore();
        g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1.5; panel(g, 600, 10, 290, 380, 18); g.stroke();
        txt(g, 'ce que l’on voit depuis la Terre', 745, 36, MUT, 14, 'center', 600);
        txt(g, 'limite de l’ombre de la Terre', 745, 372, 'rgba(255,150,120,.95)', 13, 'center', 600);
        read.innerHTML = mode === 'sphere' ? 'Une sphère projette <b>toujours une ombre circulaire</b>, quelle que soit sa position. L’ombre sur la Lune est toujours un <b>arc de cercle</b>.'
          : 'Un disque projette une ombre <b>elliptique</b> (aplatie ici : ×' + U.fr(cl, 2) + ') sauf s’il est <b>exactement de face</b> (0°) — ce qui ne pourrait pas arriver à chaque éclipse.';
      }
    };
  });

  /* ======================================================= Aristote 3 : les étoiles changent avec la latitude */
  S.register('etoiles-lat', function (root) {
    var W = 900, Hh = 430, st = S.stage(root, W, Hh), g = st.g;
    var lat = 49, tgt = 49, tm = 1.1, play = true;
    var ctrl = UI.row(root);
    var sl = UI.slider(ctrl, { label: 'latitude', min: -90, max: 90, step: 1, value: 49, color: BLUE, fmt: function (v) { return U.fr(Math.abs(v), 0) + '° ' + (v >= 0 ? 'N' : 'S'); }, w: 3.8, oninput: function (v) { lat = tgt = v; } });
    var rotBtn = UI.btn(ctrl, '⏸ Arrêter la rotation', function () { play = !play; rotBtn.textContent = play ? '⏸ Arrêter la rotation' : '▶ Relancer la rotation'; }, 'main');
    var hSl = UI.slider(ctrl, { label: 'heure', min: 0, max: 24, step: .1, value: 0, color: GOLD, fmt: function (v) { return U.fr(v, 1) + ' h'; }, w: 3.4, oninput: function (v) { tm = v / 24 * TAU; if (play) { play = false; rotBtn.textContent = '▶ Relancer la rotation'; } } });
    var ctrl2 = UI.row(root);
    UI.chips(ctrl2, [
      { id: '49', label: 'Paris 49° N' }, { id: '38', label: 'Athènes 38° N' }, { id: '31', label: 'Alexandrie 31° N' }, { id: '0', label: 'Équateur' },
      { id: '-34', label: 'Le Cap 34° S' }, { id: '90', label: 'Pôle Nord' }, { id: '-90', label: 'Pôle Sud' }], {
      value: '49', onchange: function (id) { tgt = parseFloat(id); }
    });
    var read = UI.readout(root);
    // constellations : étoiles [ascension droite (h), déclinaison (°)] et segments (indices)
    var CONS = [
      { n: 'Grande Ourse', c: '#ffd166', s: [[11.062, 61.75], [11.031, 56.38], [11.897, 53.69], [12.257, 57.03], [12.9, 55.96], [13.399, 54.93], [13.792, 49.31]], l: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]] },
      { n: 'Petite Ourse', c: '#7fe3ff', s: [[2.53, 89.26], [17.537, 86.59], [16.766, 82.04], [15.734, 77.79], [16.292, 75.76], [15.345, 71.83], [14.845, 74.16]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
      { n: 'Cassiopée', c: '#ff9ecb', s: [[0.153, 59.15], [0.675, 56.54], [0.945, 60.72], [1.43, 60.24], [1.907, 63.67]], l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
      { n: 'Orion', c: '#b69cff', s: [[5.919, 7.41], [5.419, 6.35], [5.533, -0.3], [5.604, -1.2], [5.679, -1.94], [5.796, -9.67], [5.242, -8.2]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [4, 5], [2, 6], [5, 6]] },
      { n: 'Croix du Sud', c: '#7dffb0', s: [[12.443, -63.1], [12.519, -57.11], [12.795, -59.69], [12.252, -58.75]], l: [[0, 1], [2, 3]] }
    ];
    var NAMED = [[6.399, -52.7, 'Canopus'], [6.752, -16.72, 'Sirius']];
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var bg = []; for (var i = 0; i < 110; i++) bg.push([Math.asin(2 * rnd() - 1) / D2R, rnd() * 24, 1 + rnd() * 1.4]);
    var CX = 685, CY = 215, RS = 170, ECX = 215, ECY = 220, ER = 130;
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        lat += (tgt - lat) * Math.min(1, dt * 6); if (Math.abs(tgt - lat) < .02) lat = tgt;
        if (play) { tm += dt * .5; hSl.set(((tm / TAU) * 24) % 24); }
        g.clearRect(0, 0, W, Hh);
        var phi = lat * D2R;
        // ---- coupe de la Terre
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 0, 0, 440, Hh, 18); g.fill();
        // rayons de l'étoile polaire (parallèles à l'axe)
        for (var k = -3; k <= 3; k++) { var rx = ECX + k * 52 + 20; if (Math.abs(rx - ECX) < ER) { arrow(g, rx, 36, rx, ECY - Math.sqrt(Math.max(0, ER * ER - (rx - ECX) * (rx - ECX))) - 4, 'rgba(255,214,120,.55)', 1.6, 7); } else arrow(g, rx, 36, rx, 110, 'rgba(255,214,120,.55)', 1.6, 7); }
        txt(g, '★ Polaire (à l’infini)', ECX, 26, GOLD, 14, 'center', 600);
        g.strokeStyle = 'rgba(255,255,255,.4)'; g.setLineDash([6, 6]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(ECX, ECY - ER - 40); g.lineTo(ECX, ECY + ER + 28); g.stroke(); g.setLineDash([]);
        txt(g, 'axe des pôles', ECX + 6, ECY + ER + 26, 'rgba(255,255,255,.6)', 12);
        S.drawEarth(g, ECX, ECY, ER, 0.9);
        g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(ECX - ER, ECY); g.lineTo(ECX + ER, ECY); g.stroke();
        txt(g, 'équateur', ECX - ER + 4, ECY - 6, 'rgba(255,255,255,.75)', 12);
        // observateur
        var ox = ECX + ER * Math.cos(phi), oy = ECY - ER * Math.sin(phi);
        var tx = -Math.sin(phi), ty = -Math.cos(phi);            // direction de l'horizon vers le nord
        g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.beginPath(); g.moveTo(ox - tx * 75, oy - ty * 75); g.lineTo(ox + tx * 75, oy + ty * 75); g.stroke();
        txt(g, 'horizon', ox + tx * 78 + (tx < 0 ? -4 : 4), oy + ty * 78, '#fff', 12, tx < 0 ? 'right' : 'left', 600, 'rgba(4,6,20,.9)');
        arrow(g, ox, oy, ox + Math.cos(phi) * 36, oy - Math.sin(phi) * 36, MINT, 2, 8); txt(g, 'zénith', ox + Math.cos(phi) * 40, oy - Math.sin(phi) * 40 - 4, MINT, 12, Math.cos(phi) >= 0 ? 'left' : 'right', 600, 'rgba(4,6,20,.9)');
        g.strokeStyle = GOLD; g.lineWidth = 2.4; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox, oy - 100); g.stroke();
        // angle φ entre l'horizon (nord) et la direction de la polaire
        if (Math.abs(lat) > 1) {
          var a1 = Math.atan2(ty, tx), a2 = -Math.PI / 2;
          g.strokeStyle = ROSE; g.lineWidth = 3; g.beginPath(); g.arc(ox, oy, 44, Math.min(a1, a2), Math.max(a1, a2)); g.stroke();
          var am = (a1 + a2) / 2; txt(g, 'φ', ox + Math.cos(am) * 60, oy + Math.sin(am) * 60 + 6, ROSE, 18, 'center', 700, 'rgba(4,6,20,.9)');
        }
        g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10; g.beginPath(); g.arc(ox, oy, 5, 0, TAU); g.fill(); g.shadowBlur = 0;
        // ---- le ciel (vue « œil de poisson », nord en haut, est à gauche)
        g.save(); g.beginPath(); g.arc(CX, CY, RS, 0, TAU); g.clip();
        var skg = g.createRadialGradient(CX, CY, 10, CX, CY, RS); skg.addColorStop(0, '#0a1440'); skg.addColorStop(1, '#101d52'); g.fillStyle = skg; g.fillRect(CX - RS, CY - RS, 2 * RS, 2 * RS);
        g.strokeStyle = 'rgba(255,255,255,.1)'; g.lineWidth = 1; [30, 60].forEach(function (al) { g.beginPath(); g.arc(CX, CY, RS * (90 - al) / 90, 0, TAU); g.stroke(); });
        function skyXY(dec, H) {
          var sa = Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H), alt = Math.asin(U.clamp(sa, -1, 1));
          var east = -Math.cos(dec) * Math.sin(H), north = Math.sin(dec) * Math.cos(phi) - Math.cos(dec) * Math.cos(H) * Math.sin(phi), A = Math.atan2(east, north);
          var rho = RS * (Math.PI / 2 - alt) / (Math.PI / 2);
          return [CX - rho * Math.sin(A), CY - rho * Math.cos(A), alt];
        }
        function pos(ra, dec, k) { return skyXY(dec * D2R, tm - ra / 24 * TAU - (k || 0) * .09); }
        function trail(ra, dec, col, lw, n) {
          g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); var on = false;
          for (var j = 0; j <= n; j++) { var q = pos(ra, dec, j); if (q[2] > 0) { if (!on) { g.moveTo(q[0], q[1]); on = true; } else g.lineTo(q[0], q[1]); } else on = false; }
          g.stroke();
        }
        function skyAny(dec) { for (var j = 0; j < 24; j++) if (skyXY(dec * D2R, j / 24 * TAU)[2] > 0) return true; return false; }
        function skyAll(dec) { for (var j = 0; j < 24; j++) if (skyXY(dec * D2R, j / 24 * TAU)[2] <= 0) return false; return true; }
        // étoiles de fond
        bg.forEach(function (b) {
          trail(b[1], b[0], 'rgba(255,255,255,.13)', .8, 12);
          var q = pos(b[1], b[0], 0); if (q[2] > 0) { g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(q[0], q[1], Math.max(.9, 2.1 - b[2] * .42), 0, TAU); g.fill(); }
        });
        // étoiles nommées
        var visib = {};
        NAMED.forEach(function (s) {
          visib[s[2]] = skyAny(s[1]);
          trail(s[0], s[1], 'rgba(255,255,255,.22)', 1, 12);
          var q = pos(s[0], s[1], 0);
          if (q[2] > 0) { g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 12; g.beginPath(); g.arc(q[0], q[1], 3.4, 0, TAU); g.fill(); g.shadowBlur = 0; txt(g, s[2], q[0] + 7, q[1] - 6, '#fff', 12, 'left', 600, 'rgba(4,6,30,.9)'); }
        });
        // constellations
        CONS.forEach(function (c) {
          var P = c.s.map(function (s) { return pos(s[0], s[1], 0); });
          visib[c.n] = c.s.some(function (s) { return skyAny(s[1]); });
          visib[c.n + '!'] = c.s.every(function (s) { return skyAll(s[1]); });
          g.strokeStyle = c.c; g.globalAlpha = .75; g.lineWidth = 1.8; g.lineJoin = 'round';
          c.l.forEach(function (e) { var p = P[e[0]], q = P[e[1]]; if (p[2] > 0 && q[2] > 0) { g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); } });
          g.globalAlpha = 1;
          var sx = 0, sy = 0, k = 0;
          P.forEach(function (p, i) {
            if (p[2] <= 0) return;
            sx += p[0]; sy += p[1]; k++;
            var big = (c.n === 'Petite Ourse' && i === 0);
            g.fillStyle = big ? GOLD : '#fff'; g.shadowColor = c.c; g.shadowBlur = 10; g.beginPath(); g.arc(p[0], p[1], big ? 3.8 : 2.9, 0, TAU); g.fill(); g.shadowBlur = 0;
            if (big) txt(g, 'Polaire', p[0] + 7, p[1] - 6, GOLD, 12, 'left', 700, 'rgba(4,6,30,.9)');
          });
          if (k >= Math.ceil(c.s.length / 2)) txt(g, c.n, sx / k, sy / k + (c.n === 'Petite Ourse' ? -34 : 34), c.c, 12, 'center', 700, 'rgba(4,6,30,.85)');
        });
        // pointeurs de la Grande Ourse vers la Polaire (pointillés)
        (function () {
          var m = pos(CONS[0].s[1][0], CONS[0].s[1][1], 0), d = pos(CONS[0].s[0][0], CONS[0].s[0][1], 0), p = pos(CONS[1].s[0][0], CONS[1].s[0][1], 0);
          if (m[2] > 0 && d[2] > 0 && p[2] > 0) { g.save(); g.setLineDash([3, 5]); g.strokeStyle = 'rgba(255,209,102,.6)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(m[0], m[1]); g.lineTo(p[0], p[1]); g.stroke(); g.restore(); }
        })();
        // pôle céleste nord / sud
        function pole(dec, lab) { var q = skyXY(dec, 0); if (q[2] > 0) { g.strokeStyle = ROSE; g.lineWidth = 1.5; g.beginPath(); g.moveTo(q[0] - 7, q[1]); g.lineTo(q[0] + 7, q[1]); g.moveTo(q[0], q[1] - 7); g.lineTo(q[0], q[1] + 7); g.stroke(); if (lab) txt(g, lab, q[0] + 10, q[1] + 16, ROSE, 12, 'left', 600, 'rgba(4,6,30,.9)'); } }
        pole(Math.PI / 2, 'pôle nord céleste'); pole(-Math.PI / 2, 'pôle sud céleste');
        g.restore();
        g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; g.beginPath(); g.arc(CX, CY, RS, 0, TAU); g.stroke();
        txt(g, 'N', CX, CY - RS - 8, '#fff', 15, 'center', 700); txt(g, 'S', CX, CY + RS + 20, '#fff', 15, 'center', 700);
        txt(g, 'E', CX - RS - 14, CY + 5, '#fff', 15, 'center', 700); txt(g, 'O', CX + RS + 14, CY + 5, '#fff', 15, 'center', 700);
        function etat(n) { return visib[n + '!'] ? 'toujours visible' : (visib[n] ? 'visible une partie de la nuit' : 'jamais visible'); }
        read.innerHTML = 'La hauteur de l’étoile polaire vaut <b>la latitude</b> (' + U.fr(Math.abs(lat), 0) + '°' + (lat < 0 ? ', mais elle est alors <b>sous</b> l’horizon' : '') + '). Grande Ourse : <b>' + etat('Grande Ourse') + '</b> · Orion : <b>' + (visib['Orion'] ? 'visible' : 'jamais visible') + '</b> · Croix du Sud : <b>' + (visib['Croix du Sud'] ? 'visible' : 'jamais visible') + '</b>.';
      }
    };
  });

  /* ======================================================= Distance à l'horizon */
  S.register('horizon', function (root) {
    var W = 900, Hh = 410, st = S.stage(root, W, Hh), g = st.g;
    var x1 = Math.log10(1.7), x2 = 1;
    var ctrl = UI.row(root), c1, c2;
    function lfmt(v) { return v <= -.95 ? '0 m' : fmtLen(Math.pow(10, v)); }
    var s1 = UI.slider(ctrl, { label: 'hauteur de l’observateur h₁', min: 0, max: 4, step: .01, value: x1, color: BLUE, fmt: function (v) { return fmtLen(Math.pow(10, v)); }, w: 4.8, oninput: function (v) { x1 = v; c1.set('', false); } });
    var s2 = UI.slider(ctrl, { label: 'hauteur de l’objet h₂', min: -1, max: 3.2, step: .01, value: x2, color: ROSE, fmt: lfmt, w: 4.8, oninput: function (v) { x2 = v; } });
    var ctrl2 = UI.row(root);
    function setH1(v) { x1 = Math.log10(v); s1.set(x1); }
    function setH2(v) { x2 = v <= 0 ? -1 : Math.log10(v); s2.set(x2); }
    UI.chips(ctrl2, [{ id: '1.7', label: 'Moi : 1,7 m' }, { id: '50', label: 'Phare : 50 m' }, { id: '828', label: 'Burj Khalifa : 828 m' }, { id: '10000', label: 'Avion : 10 km' }], { color: BLUE, onchange: function (id) { setH1(parseFloat(id)); } });
    UI.chips(ctrl2, [{ id: '0', label: 'À fleur d’eau' }, { id: '10', label: 'Bateau : 10 m' }, { id: '150', label: 'Éolienne : 150 m' }, { id: '828', label: 'Burj Khalifa' }], { color: ROSE, onchange: function (id) { setH2(parseFloat(id)); } });
    c1 = { set: function () { } };
    var read = UI.readout(root);
    return {
      frame: function () {
        if (!st.fit()) return;
        g.clearRect(0, 0, W, Hh);
        var h1 = Math.pow(10, x1), h2 = x2 <= -.95 ? 0 : Math.pow(10, x2), R = RT * 1000;
        var d1 = Math.sqrt(2 * R * h1 + h1 * h1), d2 = Math.sqrt(2 * R * h2 + h2 * h2), D = d1 + d2;
        var a = 740 / D, b = 120 / Math.max(h1, h2, 1e-6), Rd = a * a * R / b, dTot = a * D / Rd;
        var yf = 305, cx = 450, cy = yf + Rd * Math.cos(dTot / 2);
        function P(th, r) { return [cx + r * Math.sin(th), cy - r * Math.cos(th)]; }
        var tho = -dTot / 2, thT = tho + a * d1 / Rd, thE = dTot / 2;
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 0, 0, W, Hh - 8, 18); g.fill();
        g.save(); panel(g, 0, 0, W, Hh - 8, 18); g.clip();
        var sky = g.createLinearGradient(0, 0, 0, Hh); sky.addColorStop(0, '#16285e'); sky.addColorStop(.8, '#3a68b8'); g.fillStyle = sky; g.fillRect(0, 0, W, Hh);
        g.beginPath(); g.arc(cx, cy, Rd, 0, TAU);
        var sea = g.createLinearGradient(0, yf - 100, 0, Hh); sea.addColorStop(0, '#1d79c9'); sea.addColorStop(1, '#0a2a66'); g.fillStyle = sea; g.fill();
        g.strokeStyle = 'rgba(160,225,255,.9)'; g.lineWidth = 2.5; g.stroke();
        var E = P(tho, Rd + h1 * b), F = P(tho, Rd), T = P(thT, Rd), Q = P(thE, Rd + h2 * b), Fq = P(thE, Rd);
        // rayons rasants
        g.strokeStyle = GOLD; g.lineWidth = 2.2; g.setLineDash([8, 6]);
        g.beginPath(); g.moveTo(E[0], E[1]); g.lineTo(T[0], T[1]); g.lineTo(Q[0], Q[1]); g.stroke(); g.setLineDash([]);
        g.fillStyle = GOLD; g.shadowColor = GOLD; g.shadowBlur = 12; g.beginPath(); g.arc(T[0], T[1], 5.5, 0, TAU); g.fill(); g.shadowBlur = 0;
        // observateur
        var ph = Math.max(h1 * b, 16), dirO = [Math.sin(tho), -Math.cos(tho)];
        g.strokeStyle = '#fff'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(F[0], F[1]); g.lineTo(F[0] + dirO[0] * ph, F[1] + dirO[1] * ph); g.stroke();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(E[0], E[1], 4.5, 0, TAU); g.fill();
        // objet (tour)
        var dirQ = [Math.sin(thE), -Math.cos(thE)], hq = Math.max(h2 * b, 0);
        if (h2 > 0) {
          g.save(); g.translate(Fq[0], Fq[1]); g.rotate(thE);
          g.fillStyle = ROSE; g.fillRect(-5, -h2 * b, 10, h2 * b); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, -h2 * b, 4.5, 0, TAU); g.fill(); g.restore();
        }
        // cotes d1, d2 (arcs sous la surface)
        function cote(th0, th1, lab, col) {
          var r = Rd - 20, A = P(th0, r), B = P(th1, r), M = P((th0 + th1) / 2, r - 18);
          g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2 + th0, -Math.PI / 2 + th1); g.stroke();
          arrow(g, A[0] + 1, A[1], A[0], A[1], col, 2, 1); txt(g, lab, M[0], M[1] + 6, col, 17, 'center', 700, 'rgba(8,20,60,.85)');
        }
        cote(tho, thT, 'd₁ = ' + fmtKm(d1 / 1000), BLUE);
        if (h2 > 0) cote(thT, thE, 'd₂ = ' + fmtKm(d2 / 1000), ROSE);
        g.restore();
        txt(g, 'dessin non à l’échelle : courbure et hauteurs très exagérées', 16, Hh - 20, 'rgba(255,255,255,.7)', 13);
        read.innerHTML = 'd₁ ≈ √(2·R<sub>T</sub>·h₁) = <b>' + fmtKm(d1 / 1000) + '</b>' + (h2 > 0 ? ' · d₂ ≈ √(2·R<sub>T</sub>·h₂) = <b>' + fmtKm(d2 / 1000) + '</b>' : '') +
          ' → on voit l’objet tant qu’il est à moins de <b>' + fmtKm(D / 1000) + '</b>.';
      }
    };
  });

  /* ======================================================= Ératosthène */
  function tw(g, s, size, wt) { g.font = (wt || 600) + ' ' + size + 'px Outfit, sans-serif'; return g.measureText(s).width; }
  /** étiquette dans une pastille sombre ; y = centre vertical */
  function pill(g, s, x, y, col, size, al, wt) {
    size = size || 14; var w = tw(g, s, size, wt || 600) + 18, h = size + 11, x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x;
    g.save(); g.fillStyle = 'rgba(8,12,40,.74)'; g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1; g.beginPath(); g.roundRect(x0, y - h / 2, w, h, h / 2); g.fill(); g.stroke(); g.restore();
    txt(g, s, x0 + 9, y + size * .35, col || '#fff', size, 'left', wt || 600);
  }
  /** étiquette d'angle centrée sur la bissectrice de l'arc (contour blanc léger) */
  function angLabel(g, s, cx, cy, r, a, col, size) {
    size = size || 21; var x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
    txt(g, s, x, y + size * .36, col || ROSE, size, 'center', 700, 'rgba(255,255,255,.92)', 2.6);
  }
  function glowLine(g, x0, y0, x1, y1, col, lw, glow) {
    g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.shadowColor = col; g.shadowBlur = glow || 10; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore();
  }
  function stick(g, x, y, ang, len, w) { // bâton planté en (x, y), orienté vers ang (canvas) ; contour sombre puis couleur bois clair
    var ex = x + len * Math.cos(ang), ey = y + len * Math.sin(ang);
    g.save(); g.lineCap = 'round';
    g.strokeStyle = 'rgba(30,18,6,.75)'; g.lineWidth = (w || 5) + 3; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke();
    g.strokeStyle = '#f6e8c6'; g.lineWidth = w || 5; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke();
    g.restore();
  }
  function pin(g, x, y) { g.save(); g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10; g.beginPath(); g.arc(x, y, 4.2, 0, TAU); g.fill(); g.restore(); }
  var starsBg = []; (function () { var sd = 11; function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } for (var i = 0; i < 70; i++) starsBg.push([r(), r(), .5 + r() * 1.1, .3 + r() * .6]); })();
  function space(g, x, y, w, h) {
    var bg = g.createLinearGradient(0, y, 0, y + h); bg.addColorStop(0, '#060a22'); bg.addColorStop(1, '#0c1440');
    g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, w, h, 18); g.fill();
    g.save(); g.beginPath(); g.roundRect(x, y, w, h, 18); g.clip();
    starsBg.forEach(function (s) { g.fillStyle = 'rgba(255,255,255,' + s[3] * .7 + ')'; g.beginPath(); g.arc(x + s[0] * w, y + s[1] * h, s[2], 0, TAU); g.fill(); });
    g.restore();
  }
  function earthDisk(g, cx, cy, R, flat) {
    var gr = g.createRadialGradient(cx + R * .45, cy - R * .15, R * .08, cx, cy, R * 1.04);
    gr.addColorStop(0, '#86d4ff'); gr.addColorStop(.35, '#3592e6'); gr.addColorStop(.8, '#134aa4'); gr.addColorStop(1, '#0a2260');
    g.save(); g.shadowColor = 'rgba(110,200,255,.55)'; g.shadowBlur = 26; g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.restore();
    g.save(); g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.clip();
    var nt = g.createLinearGradient(cx - R, 0, cx + R * .2, 0); nt.addColorStop(0, 'rgba(0,4,30,.5)'); nt.addColorStop(1, 'rgba(0,4,30,0)'); g.fillStyle = nt; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    g.restore();
    g.strokeStyle = 'rgba(170,230,255,.85)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
  }

  /** zoom sur Alexandrie : bâton vertical, rayon incliné de α par rapport à la verticale, ombre */
  function inset(g, x, y, w, h, alpha, tag) {
    var al = alpha * D2R;
    g.save(); g.beginPath(); g.roundRect(x, y, w, h, 18); g.clip();
    var sk = g.createLinearGradient(0, y, 0, y + h); sk.addColorStop(0, '#12235f'); sk.addColorStop(.62, '#3d73c4'); sk.addColorStop(1, '#f0b36b'); g.fillStyle = sk; g.fillRect(x, y, w, h);
    var gy = y + h - 64, bx = x + w * .62, Hg = 150, ty = gy - Hg;
    // phare d'Alexandrie en silhouette
    g.fillStyle = 'rgba(20,34,80,.5)'; g.beginPath(); g.moveTo(x + 22, gy); g.lineTo(x + 30, gy - 70); g.lineTo(x + 38, gy - 70); g.lineTo(x + 44, gy); g.closePath(); g.fill();
    g.fillRect(x + 28, gy - 98, 12, 28); g.beginPath(); g.moveTo(x + 27, gy - 98); g.lineTo(x + 34, gy - 118); g.lineTo(x + 41, gy - 98); g.closePath(); g.fill();
    // sol
    var gg = g.createLinearGradient(0, gy, 0, y + h); gg.addColorStop(0, '#d2ad72'); gg.addColorStop(1, '#6f522f'); g.fillStyle = gg; g.fillRect(x, gy, w, y + h - gy);
    g.strokeStyle = 'rgba(255,240,200,.55)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, gy); g.lineTo(x + w, gy); g.stroke();
    // prolongement vertical du bâton (pointillés)
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.setLineDash([5, 6]); g.lineWidth = 1.4; g.beginPath(); g.moveTo(bx, ty); g.lineTo(bx, ty - 128); g.stroke(); g.setLineDash([]);
    // rayon du Soleil : arrive du haut à droite, passe par le sommet du bâton, atteint le sol (bout de l'ombre)
    var sx0 = bx + Math.sin(al) * 270, sy0 = ty - Math.cos(al) * 270, ex = bx - Math.tan(al) * Hg;
    glowLine(g, sx0, sy0, bx, ty, GOLD, 3.2, 12);
    g.save(); g.strokeStyle = 'rgba(255,214,120,.7)'; g.lineWidth = 2.2; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(bx, ty); g.lineTo(ex, gy); g.stroke(); g.restore();
    arrow(g, sx0 - (sx0 - bx) * .18 + 0, sy0 + (ty - sy0) * .18, sx0 + (bx - sx0) * .5, sy0 + (ty - sy0) * .5, GOLD, 3.2, 12);
    // ombre
    g.strokeStyle = 'rgba(30,16,4,.8)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx, gy + 1); g.lineTo(ex, gy + 1); g.stroke();
    stick(g, bx, gy, -Math.PI / 2, Hg, 7);
    // angle α entre le prolongement vertical et le rayon
    var ra = 84; g.strokeStyle = ROSE; g.lineWidth = 3; g.beginPath(); g.arc(bx, ty, ra, -Math.PI / 2, -Math.PI / 2 + al); g.stroke();
    angLabel(g, 'α', bx, ty, ra + 20, -Math.PI / 2 + al / 2, ROSE, 22);
    pill(g, 'gnomon', bx + 14, gy - Hg * .45, '#fff', 13, 'left');
    pill(g, 'ombre', (bx + ex) / 2, gy + 30, '#fff', 13, 'center');
    pill(g, 'rayon du Soleil', bx - 10, ty - 120, GOLD, 12, 'right');
    pill(g, tag, x + 12, y + 24, 'rgba(255,255,255,.9)', 12, 'left', 600);
    g.restore();
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x, y, w, h, 18); g.stroke();
  }

  S.register('erato', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var step = 1, alpha = 7.2, STADE = 0.1575, DIST = 5000;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: '1', label: '① Observations' }, { id: '2', label: '② Soleil très lointain' }, { id: '3', label: '③ L’angle au centre' }, { id: '4', label: '④ Le tour de la Terre' }], { value: '1', onchange: function (id) { step = +id; } });
    var ctrl2 = UI.row(root);
    UI.slider(ctrl2, { label: 'angle de l’ombre α', min: 1, max: 40, step: .1, value: 7.2, color: ROSE, fmt: function (v) { return U.fr(v, 1) + '°'; }, w: 3.6, oninput: function (v) { alpha = v; } });
    var read = UI.readout(root);
    return {
      frame: function (t) {
        if (!st.fit()) return;
        g.clearRect(0, 0, W, Hh);
        var cx = 270, cy = 236, R = 166, al = alpha * D2R, L = 38, PW = 600;
        var n = 360 / alpha;
        space(g, 0, 0, PW, Hh);
        g.save(); g.beginPath(); g.roundRect(0, 0, PW, Hh, 18); g.clip();
        // Soleil (très loin, à droite) : halo
        var sg = g.createRadialGradient(PW + 30, cy, 4, PW + 30, cy, 190); sg.addColorStop(0, 'rgba(255,230,150,.95)'); sg.addColorStop(.25, 'rgba(255,190,80,.45)'); sg.addColorStop(1, 'rgba(255,160,40,0)');
        g.fillStyle = sg; g.fillRect(PW - 200, 0, 200, Hh);
        // rayons parallèles (tirets qui défilent régulièrement)
        var Sy = [cx + R, cy], Al = [cx + R * Math.cos(al), cy - R * Math.sin(al)], tipY = Al[1] - L * Math.sin(al);
        var P1 = 18, off = -((t * 42) % P1);
        g.setLineDash([10, 8]); g.lineDashOffset = off; g.lineWidth = 1.8; g.lineCap = 'butt';
        for (var k = -6; k <= 6; k++) {
          var yy = cy + k * 34; if (Math.abs(yy - cy) < 14 || Math.abs(yy - tipY) < 12) continue;
          var dx = Math.abs(yy - cy), xe = dx < R ? cx + Math.sqrt(R * R - dx * dx) : 24;
          g.strokeStyle = dx < R ? 'rgba(255,214,120,.62)' : 'rgba(255,214,120,.3)';
          g.beginPath(); g.moveTo(PW - 6, yy); g.lineTo(xe, yy); g.stroke();
        }
        g.setLineDash([]); g.lineDashOffset = 0;
        // Terre
        earthDisk(g, cx, cy, R);
        // secteurs identiques : le premier est exactement entre les deux rayons (Syène → Alexandrie)
        if (step >= 4) {
          var m = Math.ceil(n);
          for (var i = 0; i < m; i++) {
            var a0 = -i * al, a1 = Math.max(-(i + 1) * al, -TAU);
            g.fillStyle = i === 0 ? 'rgba(255,209,102,.55)' : (i % 2 ? 'rgba(92,200,255,.17)' : 'rgba(255,209,102,.2)');
            g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, a1, a0); g.closePath(); g.fill();
          }
          g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1;
          for (i = 0; i < m; i++) { var aa = -i * al; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R * Math.cos(aa), cy + R * Math.sin(aa)); g.stroke(); }
          g.save(); g.shadowColor = GOLD; g.shadowBlur = 14; g.strokeStyle = GOLD; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R, -al, 0); g.stroke(); g.restore();
        }
        // rayons du Soleil qui touchent les gnomons (alignés avec les bâtons)
        var tipS = Sy[0] + L;
        glowLine(g, PW - 6, cy, Sy[0], cy, GOLD, 3, 10);
        glowLine(g, PW - 6, tipY, Math.sqrt(Math.max(0, R * R - Math.pow(cy - tipY, 2))) + cx, tipY, GOLD, 3, 10);
        arrow(g, tipS + 58, cy, tipS + 10, cy, GOLD, 3.4, 12);
        arrow(g, Al[0] + L * Math.cos(al) + 58, tipY, Al[0] + L * Math.cos(al) + 10, tipY, GOLD, 3.4, 12);
        // rayons radiaux (étapes ≥ 2) : les verticales des deux villes se coupent au centre
        if (step >= 2) {
          g.strokeStyle = 'rgba(255,255,255,.75)'; g.setLineDash([6, 5]); g.lineWidth = 1.6;
          g.beginPath(); g.moveTo(cx, cy); g.lineTo(Sy[0] + L + 14, cy); g.moveTo(cx, cy); g.lineTo(cx + (R + L + 14) * Math.cos(al), cy - (R + L + 14) * Math.sin(al)); g.stroke(); g.setLineDash([]);
          pin(g, cx, cy); pill(g, 'centre O', cx - 12, cy + 24, '#fff', 12, 'right');
        }
        // gnomons (dans le prolongement des rayons de la Terre)
        stick(g, Sy[0], Sy[1], 0, L, 5.5); stick(g, Al[0], Al[1], -al, L, 5.5); pin(g, Sy[0], Sy[1]); pin(g, Al[0], Al[1]);
        // étiquettes avec traits de rappel
        g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.2; g.beginPath();
        g.moveTo(Sy[0] + 2, Sy[1] + 8); g.lineTo(Sy[0] + 34, Sy[1] + 52); g.moveTo(Al[0] + 2, Al[1] - 8 - 6); g.lineTo(Al[0] + 36, Al[1] - 62); g.stroke();
        pill(g, 'Syène', Sy[0] + 36, Sy[1] + 62, '#fff', 14, 'left', 700); pill(g, 'pas d’ombre', Sy[0] + 36, Sy[1] + 90, MINT, 12, 'left');
        pill(g, 'Alexandrie', Al[0] + 38, Al[1] - 72, '#fff', 14, 'left', 700); pill(g, 'ombre', Al[0] + 38, Al[1] - 100, ROSE, 12, 'left');
        // angle au centre (étapes ≥ 3)
        if (step >= 3) {
          var rr = 104; g.strokeStyle = ROSE; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, rr, -al, 0); g.stroke();
          angLabel(g, 'α', cx, cy, rr + 20, -al / 2, ROSE, 22);
        }
        if (step >= 4) {
          pill(g, 'arc Syène–Alexandrie = 5 000 stades', cx + R * .55, cy - R - 8, GOLD, 14, 'center', 700);
          pill(g, U.fr(n, 1) + ' arcs identiques', cx - 50, cy + 60, '#fff', 16, 'center', 700);
        }
        txt(g, 'Soleil, très loin →', PW - 14, 32, GOLD, 15, 'right', 700);
        g.restore();
        inset(g, 625, 10, 265, 420, alpha, 'Alexandrie, vue de près');
        var C = n * DIST * STADE, Rm = C / TAU;
        var msg = ['À midi, au solstice d’été : <b>aucune ombre à Syène</b> (le Soleil est au zénith), mais <b>une ombre à Alexandrie</b>, située à ' + U.fr(DIST, 0) + ' stades au nord. L’ombre correspond à un angle de <b>' + U.fr(alpha, 1) + '°</b>.',
          'Le Soleil est si éloigné que ses rayons arrivent <b>parallèles</b> sur la Terre. Les deux verticales (rayons de la Terre) ne le sont pas.',
          'Angles correspondants : l’angle entre le gnomon et le rayon à Alexandrie est égal à l’<b>angle au centre de la Terre</b> entre les deux villes : <b>α = ' + U.fr(alpha, 1) + '°</b>.',
          'Il y a ' + U.fr(n, 1) + ' fois α dans 360° : la circonférence vaut ' + U.fr(n, 1) + ' × 5 000 stades = <b>' + U.fr(n * DIST, 0) + ' stades</b> ≈ <b>' + U.fr(C, 0) + ' km</b> (1 stade ≈ 157,5 m) ; soit un rayon de <b>' + U.fr(Rm, 0) + ' km</b>.'][step - 1];
        read.innerHTML = msg;
      }
    };
  });

  /* ======================================================= Anaxagore : mêmes observations, autre modèle */
  S.register('modele', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var mode = 'sphere', mix = 0, alpha = 7.2;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'sphere', label: '🌍 Ératosthène : Terre sphérique, Soleil lointain', color: BLUE }, { id: 'plate', label: '🟫 Anaxagore : Terre plate, Soleil proche', color: ROSE }], {
      value: 'sphere', onchange: function (id) { mode = id; }
    });
    var ctrl2 = UI.row(root);
    UI.slider(ctrl2, { label: 'angle de l’ombre α', min: 6, max: 20, step: .1, value: 7.2, color: GOLD, fmt: function (v) { return U.fr(v, 1) + '°'; }, w: 3.6, oninput: function (v) { alpha = v; } });
    var read = UI.readout(root);
    var SC = 40, DKM = 5000 * 0.1575, PW = 600; // 40 km par pixel ; distance Syène–Alexandrie
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        var target = mode === 'plate' ? 1 : 0; mix += (target - mix) * Math.min(1, dt * 5);
        g.clearRect(0, 0, W, Hh);
        var al = alpha * D2R, yg = 262, sx = 330, Rpx = RT / SC, cyS = yg + Rpx, dpx = DKM / SC;
        space(g, 0, 0, PW, Hh);
        g.save(); g.beginPath(); g.roundRect(0, 0, PW, Hh, 18); g.clip();
        var P1 = 16, off = -((t * 36) % P1);
        // ---------------- modèle sphérique
        if (1 - mix > .01) {
          g.save(); g.globalAlpha = 1 - mix;
          var Sy = [sx, yg], Al = [sx - Rpx * Math.sin(al), cyS - Rpx * Math.cos(al)], L = 30;
          var tipAx = Al[0] - L * Math.sin(al), tipAy = Al[1] - L * Math.cos(al);
          // rayons parallèles (verticaux)
          g.setLineDash([9, 7]); g.lineDashOffset = off; g.lineWidth = 1.7;
          for (var k = -5; k <= 5; k++) {
            var xx = sx - 30 + k * 52; if (Math.abs(xx - sx) < 12 || Math.abs(xx - tipAx) < 12) continue;
            var yy = Math.abs(xx - sx) < Rpx ? cyS - Math.sqrt(Rpx * Rpx - (xx - sx) * (xx - sx)) : 150;
            g.strokeStyle = 'rgba(255,214,120,.55)'; g.beginPath(); g.moveTo(xx, 8); g.lineTo(xx, Math.min(yy, 190)); g.stroke();
          }
          g.setLineDash([]); g.lineDashOffset = 0;
          pill(g, 'rayons parallèles : Soleil très lointain (150 millions de km)', PW / 2, 24, GOLD, 13, 'center');
          earthDisk(g, sx, cyS, Rpx);
          // rayons du Soleil qui touchent les bâtons
          glowLine(g, Sy[0], 40, Sy[0], Sy[1] - L, GOLD, 3, 10); glowLine(g, tipAx, 40, tipAx, tipAy, GOLD, 3, 10);
          arrow(g, Sy[0], 62, Sy[0], 100, GOLD, 3, 11); arrow(g, tipAx, 62, tipAx, 100, GOLD, 3, 11);
          // verticales (rayons de la Terre) jusqu'au centre
          g.strokeStyle = 'rgba(255,255,255,.7)'; g.setLineDash([6, 5]); g.lineWidth = 1.5;
          g.beginPath(); g.moveTo(sx, cyS); g.lineTo(Sy[0], Sy[1] - L - 8); g.moveTo(sx, cyS); g.lineTo(sx - (Rpx + L + 8) * Math.sin(al), cyS - (Rpx + L + 8) * Math.cos(al)); g.stroke(); g.setLineDash([]);
          pin(g, sx, cyS); pill(g, 'O', sx + 10, cyS - 4, '#fff', 13, 'left', 700);
          // bâtons perpendiculaires à la surface (dans le prolongement des rayons de la Terre)
          stick(g, Sy[0], Sy[1], -Math.PI / 2, L, 5); stick(g, Al[0], Al[1], -Math.PI / 2 - al, L, 5); pin(g, Sy[0], Sy[1]); pin(g, Al[0], Al[1]);
          // arc d entre les deux villes
          g.save(); g.shadowColor = GOLD; g.shadowBlur = 10; g.strokeStyle = GOLD; g.lineWidth = 4; g.beginPath(); g.arc(sx, cyS, Rpx, -Math.PI / 2 - al, -Math.PI / 2); g.stroke(); g.restore();
          g.strokeStyle = 'rgba(255,209,102,.8)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo((Al[0] + Sy[0]) / 2, yg + 4); g.lineTo((Al[0] + Sy[0]) / 2 - 6, yg + 28); g.stroke();
          pill(g, 'd = ' + U.fr(DKM, 0) + ' km', (Al[0] + Sy[0]) / 2 - 6, yg + 40, GOLD, 14, 'center', 700);
          // angle au centre
          var rr = 72; g.strokeStyle = ROSE; g.lineWidth = 3; g.beginPath(); g.arc(sx, cyS, rr, -Math.PI / 2 - al, -Math.PI / 2); g.stroke();
          angLabel(g, 'α', sx, cyS, rr + 22, -Math.PI / 2 - al / 2, ROSE, 22);
          pill(g, 'R', sx + 14, cyS - Rpx * .6, '#fff', 14, 'left', 700);
          pill(g, 'Syène', Sy[0] + 22, Sy[1] - 22, '#fff', 13, 'left', 700); pill(g, 'Alexandrie', Al[0] - 22, Al[1] - 40, '#fff', 13, 'right', 700);
          pill(g, 'd = R × α  (α en radians)', 150, 392, '#fff', 14, 'center', 600);
          g.restore();
        }
        // ---------------- modèle plat
        if (mix > .01) {
          g.save(); g.globalAlpha = mix;
          var Hpx = dpx / Math.tan(al), sunY = Math.max(yg - Hpx, 44), clipped = yg - Hpx < 44, Sy2 = [sx, yg], Al2 = [sx - dpx, yg], Ls = 30;
          var gg = g.createLinearGradient(0, yg, 0, Hh); gg.addColorStop(0, '#b8955c'); gg.addColorStop(1, '#3a2a15');
          g.fillStyle = gg; g.fillRect(0, yg, PW, Hh - yg);
          g.strokeStyle = 'rgba(255,240,200,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, yg); g.lineTo(PW, yg); g.stroke();
          // rayons divergents du Soleil proche
          g.setLineDash([9, 7]); g.lineDashOffset = off; g.lineWidth = 1.6;
          for (var j = -5; j <= 5; j++) { var tx = sx - 24 + j * 58; if (Math.abs(tx - sx) < 12 || Math.abs(tx - Al2[0]) < 12) continue; g.strokeStyle = 'rgba(255,214,120,.42)'; g.beginPath(); g.moveTo(sx, sunY); g.lineTo(tx, yg); g.stroke(); }
          g.setLineDash([]); g.lineDashOffset = 0;
          // triangle Soleil–Syène–Alexandrie
          g.fillStyle = 'rgba(255,209,102,.13)'; g.beginPath(); g.moveTo(sx, sunY); g.lineTo(Sy2[0], yg); g.lineTo(Al2[0], yg); g.closePath(); g.fill();
          glowLine(g, sx, sunY, Sy2[0], yg - Ls, GOLD, 3, 10); glowLine(g, sx, sunY, Al2[0], yg - Ls, GOLD, 3, 10);
          var sg2 = g.createRadialGradient(sx, sunY, 2, sx, sunY, 46); sg2.addColorStop(0, 'rgba(255,240,170,1)'); sg2.addColorStop(.4, 'rgba(255,190,70,.6)'); sg2.addColorStop(1, 'rgba(255,160,40,0)');
          g.fillStyle = sg2; g.beginPath(); g.arc(sx, sunY, 46, 0, TAU); g.fill(); g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(sx, sunY, 13, 0, TAU); g.fill();
          stick(g, Sy2[0], yg, -Math.PI / 2, Ls, 5); stick(g, Al2[0], yg, -Math.PI / 2, Ls, 5); pin(g, Sy2[0], yg); pin(g, Al2[0], yg);
          // cotes : d (sur le sol), H (verticale), angle α au Soleil
          var yd = yg + 20; g.strokeStyle = GOLD; g.lineWidth = 2.2; g.beginPath(); g.moveTo(Al2[0], yd); g.lineTo(Sy2[0], yd); g.moveTo(Al2[0], yd - 6); g.lineTo(Al2[0], yd + 6); g.moveTo(Sy2[0], yd - 6); g.lineTo(Sy2[0], yd + 6); g.stroke();
          g.lineWidth = 1.2; g.beginPath(); g.moveTo((Al2[0] + Sy2[0]) / 2, yd + 2); g.lineTo((Al2[0] + Sy2[0]) / 2 - 8, yd + 30); g.stroke();
          pill(g, 'd = ' + U.fr(DKM, 0) + ' km', (Al2[0] + Sy2[0]) / 2 - 8, yd + 42, GOLD, 14, 'center', 700);
          g.setLineDash([6, 5]); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(sx, sunY + 14); g.lineTo(sx, yg - Ls - 4); g.stroke(); g.setLineDash([]);
          var xh = sx + 34; arrow(g, xh, yg - 6, xh, sunY + 16, MUT, 1.6, 8); arrow(g, xh, sunY + 16, xh, yg - 6, MUT, 1.6, 8);
          pill(g, 'H ≈ ' + U.fr(DKM / Math.tan(al), 0) + ' km' + (clipped ? ' (hors cadre)' : ''), xh + 10, (sunY + yg) / 2 + 10, GOLD, 15, 'left', 700);
          var rr = 76; g.strokeStyle = ROSE; g.lineWidth = 3; g.beginPath(); g.arc(sx, sunY, rr, Math.PI / 2, Math.PI / 2 + al); g.stroke();
          angLabel(g, 'α', sx, sunY, rr + 20, Math.PI / 2 + al / 2, ROSE, 22);
          pill(g, 'Syène', Sy2[0] + 14, yg - 40, '#fff', 13, 'left', 700); pill(g, 'Alexandrie', Al2[0] - 8, yg - 40, '#fff', 13, 'right', 700);
          pill(g, 'tan α = d / H', 150, 392, '#fff', 14, 'center', 600);
          g.restore();
        }
        pill(g, '1 px = 40 km (même échelle dans les deux modèles)', 14, Hh - 20, 'rgba(255,255,255,.8)', 12, 'left', 500);
        g.restore();
        inset(g, 625, 10, 265, 420, alpha, 'les observations (identiques)');
        read.innerHTML = mode === 'sphere' ? 'Terre <b>sphérique</b> + Soleil <b>très lointain</b> : R<sub>T</sub> = d / α = ' + U.fr(DKM, 0) + ' km / ' + U.fr(al, 3) + ' rad ≈ <b>' + U.fr(DKM / al, 0) + ' km</b>.'
          : 'Terre <b>plate</b> + Soleil <b>proche</b> : tan α = d / H, donc H = d / tan α ≈ <b>' + U.fr(DKM / Math.tan(al), 0) + ' km</b> au-dessus de Syène — les <b>mêmes observations</b> donnent un autre « résultat ».';
      }
    };
  });
})();
