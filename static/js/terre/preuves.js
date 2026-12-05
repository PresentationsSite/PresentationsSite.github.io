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
        // partie cachée : sous le rayon rasant
        g.restore();
        if (Dm > dobs) {
          g.save(); g.beginPath();
          g.moveTo(T[0], T[1]); g.lineTo(T[0] + dir[0] * 420, T[1] + dir[1] * 420); g.lineTo(T[0] + dir[0] * 420, Hh); g.lineTo(T[0], Hh); g.closePath(); g.clip();
          g.translate(B[0], B[1]); g.rotate(ths);
          g.fillStyle = 'rgba(8,14,48,.78)'; g.fillRect(-40, -40 * b, 80, 40 * b + 3);
          g.restore();
        }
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
        var inSh = Math.abs(ym - ey) < sw - rm * .0;
        g.save(); g.shadowColor = 'rgba(255,255,255,.5)'; g.shadowBlur = 14;
        g.fillStyle = Math.abs(ym - ey) + rm < sw ? '#8a3b2c' : '#d9dbe6'; g.beginPath(); g.arc(mx, ym, rm, 0, TAU); g.fill(); g.restore();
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
    var lat = 49, tgt = 49, tm = 0;
    var ctrl = UI.row(root);
    var sl = UI.slider(ctrl, { label: 'latitude', min: -90, max: 90, step: 1, value: 49, color: BLUE, fmt: function (v) { return U.fr(Math.abs(v), 0) + '° ' + (v >= 0 ? 'N' : 'S'); }, w: 3.8, oninput: function (v) { lat = tgt = v; } });
    var ctrl2 = UI.row(root);
    UI.chips(ctrl2, [
      { id: '49', label: 'Paris 49° N' }, { id: '38', label: 'Athènes 38° N' }, { id: '31', label: 'Alexandrie 31° N' }, { id: '0', label: 'Équateur' },
      { id: '-34', label: 'Le Cap 34° S' }, { id: '90', label: 'Pôle Nord' }, { id: '-90', label: 'Pôle Sud' }], {
      value: '49', onchange: function (id) { tgt = parseFloat(id); }
    });
    var read = UI.readout(root);
    // étoiles : [déclinaison °, ascension droite rad, magnitude, nom]
    var stars = [[89.26, 0, 3.2, 'Polaire'], [-52.7, 1.68, 3.4, 'Canopus'], [-63.1, 3.9, 3.0, 'Croix du Sud'], [-16.7, 1.76, 3.0, 'Sirius'], [61.8, 2.9, 2.6, ''], [56, 3.3, 2.2, ''], [49.3, 3.7, 2.2, '']];
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 80; i++) stars.push([Math.asin(2 * rnd() - 1) / D2R, rnd() * TAU, 1 + rnd() * 1.4, '']);
    var CX = 685, CY = 215, RS = 170, ECX = 215, ECY = 220, ER = 130;
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        lat += (tgt - lat) * Math.min(1, dt * 6); if (Math.abs(tgt - lat) < .02) lat = tgt;
        tm += dt * .55;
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
        var visib = {};
        stars.forEach(function (s, i) {
          var dec = s[0] * D2R, tr = [], vis = false;
          for (var j = 0; j <= 14; j++) { var q = skyXY(dec, s[1] + tm - j * .09); tr.push(q); }
          var cur = tr[0];
          if (cur[2] > 0) vis = true;
          if (s[3]) visib[s[3]] = tr.some(function (q) { return q[2] > 0; }) || skyAny(dec);
          g.strokeStyle = 'rgba(255,255,255,' + (s[3] === 'Polaire' ? .5 : .32) + ')'; g.lineWidth = Math.max(.8, 2.2 - s[2] * .5);
          g.beginPath(); var on = false;
          tr.forEach(function (q) { if (q[2] > 0) { if (!on) { g.moveTo(q[0], q[1]); on = true; } else g.lineTo(q[0], q[1]); } else on = false; });
          g.stroke();
          if (vis) {
            var named = s[3] === 'Polaire' || s[3] === 'Canopus' || s[3] === 'Croix du Sud';
            g.fillStyle = s[3] === 'Polaire' ? GOLD : (named ? '#fff' : 'rgba(255,255,255,.9)');
            if (named) { g.shadowColor = s[3] === 'Polaire' ? GOLD : '#fff'; g.shadowBlur = 12; }
            g.beginPath(); g.arc(cur[0], cur[1], named ? 3.6 : Math.max(1, 2.3 - s[2] * .45), 0, TAU); g.fill(); g.shadowBlur = 0;
            if (s[3] === 'Polaire' || s[3] === 'Canopus' || s[3] === 'Croix du Sud') txt(g, s[3], cur[0] + 7, cur[1] - 6, s[3] === 'Polaire' ? GOLD : '#fff', 13, 'left', 600, 'rgba(4,6,30,.9)');
          }
        });
        function skyAny(dec) { for (var j = 0; j < 24; j++) if (skyXY(dec, j / 24 * TAU)[2] > 0) return true; return false; }
        // pôle céleste nord / sud
        function pole(dec, lab) { var q = skyXY(dec, 0); if (q[2] > 0) { g.strokeStyle = ROSE; g.lineWidth = 1.5; g.beginPath(); g.moveTo(q[0] - 7, q[1]); g.lineTo(q[0] + 7, q[1]); g.moveTo(q[0], q[1] - 7); g.lineTo(q[0], q[1] + 7); g.stroke(); if (lab) txt(g, lab, q[0] + 10, q[1] + 16, ROSE, 12, 'left', 600, 'rgba(4,6,30,.9)'); } }
        pole(Math.PI / 2, 'pôle nord céleste'); pole(-Math.PI / 2, 'pôle sud céleste');
        g.restore();
        g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; g.beginPath(); g.arc(CX, CY, RS, 0, TAU); g.stroke();
        txt(g, 'N', CX, CY - RS - 8, '#fff', 15, 'center', 700); txt(g, 'S', CX, CY + RS + 20, '#fff', 15, 'center', 700);
        txt(g, 'E', CX - RS - 14, CY + 5, '#fff', 15, 'center', 700); txt(g, 'O', CX + RS + 14, CY + 5, '#fff', 15, 'center', 700);
        var can = visib['Canopus'], cru = visib['Croix du Sud'];
        read.innerHTML = 'La hauteur de l’étoile polaire au-dessus de l’horizon vaut <b>la latitude</b> (' + U.fr(Math.abs(lat), 0) + '°' + (lat < 0 ? ', mais elle est alors <b>sous</b> l’horizon' : '') + '). Canopus : <b>' + (can ? 'visible' : 'jamais visible') + '</b> · Croix du Sud : <b>' + (cru ? 'visible' : 'jamais visible') + '</b>.';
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
  function inset(g, x, y, w, h, alpha, tag) {
    g.save(); panel(g, x, y, w, h, 18); g.clip();
    var sk = g.createLinearGradient(0, y, 0, y + h); sk.addColorStop(0, '#16285e'); sk.addColorStop(1, '#3a68b8'); g.fillStyle = sk; g.fillRect(x, y, w, h);
    var gy = y + h - 50, bx = x + w * .62, H = 170, al = alpha * D2R;
    g.fillStyle = '#7a5c3a'; g.fillRect(x, gy, w, 50);
    g.strokeStyle = 'rgba(255,255,255,.25)'; g.setLineDash([5, 5]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(bx, gy - H - 40); g.lineTo(bx, gy); g.stroke(); g.setLineDash([]);
    // rayon (vient de la droite, en haut) et ombre (à gauche)
    var sx = bx + Math.tan(al) * 230 + 0, sy = gy - H - 0;
    var rx = bx + Math.sin(al) * 260, ry = gy - H - Math.cos(al) * 260;
    g.strokeStyle = GOLD; g.lineWidth = 3; g.beginPath(); g.moveTo(rx, ry); g.lineTo(bx, gy - H); g.stroke();
    g.strokeStyle = 'rgba(255,210,100,.45)'; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(bx, gy - H); g.lineTo(bx - Math.tan(al) * H, gy); g.stroke(); g.setLineDash([]);
    arrow(g, rx, ry, rx + (bx - rx) * .55, ry + (gy - H - ry) * .55, GOLD, 3, 11);
    g.strokeStyle = '#e9d5b0'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx, gy); g.lineTo(bx, gy - H); g.stroke();
    g.strokeStyle = '#2a1d10'; g.lineWidth = 6; g.beginPath(); g.moveTo(bx, gy + 1); g.lineTo(bx - Math.tan(al) * H, gy + 1); g.stroke();
    g.strokeStyle = ROSE; g.lineWidth = 2.5; g.beginPath(); g.arc(bx, gy - H, 52, -Math.PI / 2, -Math.PI / 2 + al); g.stroke();
    txt(g, 'α', bx + 26, gy - H - 44 + (al > .2 ? 0 : 0), ROSE, 20, 'left', 700);
    txt(g, 'ombre', bx - Math.tan(al) * H / 2, gy + 24, '#fff', 13, 'center', 600);
    txt(g, 'gnomon', bx + 12, gy - H / 2, '#fff', 13, 'left', 600);
    txt(g, tag, x + w / 2, y + 26, MUT, 14, 'center', 600);
    g.restore();
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1.5; panel(g, x, y, w, h, 18); g.stroke();
  }

  S.register('erato', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var step = 1, alpha = 7.2, STADE = 0.1575, DIST = 5000;
    var ctrl = UI.row(root);
    var chips = UI.chips(ctrl, [{ id: '1', label: '① Observations' }, { id: '2', label: '② Soleil très lointain' }, { id: '3', label: '③ L’angle au centre' }, { id: '4', label: '④ Le tour de la Terre' }], { value: '1', onchange: function (id) { step = +id; } });
    var ctrl2 = UI.row(root);
    UI.slider(ctrl2, { label: 'angle de l’ombre α', min: 1, max: 40, step: .1, value: 7.2, color: ROSE, fmt: function (v) { return U.fr(v, 1) + '°'; }, w: 3.6, oninput: function (v) { alpha = v; } });
    var read = UI.readout(root);
    return {
      frame: function (t) {
        if (!st.fit()) return;
        g.clearRect(0, 0, W, Hh);
        var cx = 320, cy = 255, R = 175, al = alpha * D2R;
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 0, 0, 600, Hh, 18); g.fill();
        var n = 360 / alpha;
        // rayons du Soleil (tombent de la droite : parallèles)
        var sy = [], i2;
        for (i2 = -4; i2 <= 4; i2++) sy.push(cx + i2 * 62);
        var pulse = (t * 30) % 22;
        // le Soleil est à droite : rayons horizontaux ; Syène à droite (zénith), Alexandrie plus haut
        g.strokeStyle = 'rgba(255,209,102,.8)'; g.lineWidth = 2.4; g.setLineDash([9, 7]); g.lineDashOffset = -pulse;
        var ys = [];
        for (i2 = -4; i2 <= 4; i2++) ys.push(cy + i2 * 36);
        var Sy = [cx + R, cy], Al = [cx + R * Math.cos(al), cy - R * Math.sin(al)];
        ys.forEach(function (yy) {
          var dy = yy - cy; if (Math.abs(dy) > R - 1) { g.beginPath(); g.moveTo(W, yy); g.lineTo(cx + R + 30, yy); g.stroke(); return; }
          g.beginPath(); g.moveTo(596, yy); g.lineTo(cx + Math.sqrt(R * R - dy * dy), yy); g.stroke();
        });
        g.setLineDash([]); g.lineDashOffset = 0;
        arrow(g, 560, cy - 5, 520, cy - 5, GOLD, 3, 11);
        txt(g, 'Soleil, très loin →', 590, 30, GOLD, 15, 'right', 700);
        // Terre
        var gr = g.createRadialGradient(cx - 40, cy - 50, 20, cx, cy, R); gr.addColorStop(0, '#59b1f2'); gr.addColorStop(1, '#14449a');
        g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
        g.strokeStyle = 'rgba(160,225,255,.9)'; g.lineWidth = 2.2; g.stroke();
        // secteurs (étape 4)
        if (step >= 4) {
          var m = Math.ceil(n);
          for (var i = 0; i < m; i++) {
            var a0 = -Math.PI / 2 - i * al, a1 = Math.max(-Math.PI / 2 - (i + 1) * al, -Math.PI / 2 - TAU);
            g.fillStyle = i % 2 ? 'rgba(92,200,255,.16)' : 'rgba(255,209,102,.22)';
            g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, a1, a0); g.closePath(); g.fill();
          }
          g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1;
          for (i = 0; i < m; i++) { var aa = -Math.PI / 2 - i * al; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R * Math.cos(aa), cy + R * Math.sin(aa)); g.stroke(); }
        }
        if (step === 4) { g.save(); g.shadowColor = GOLD; g.shadowBlur = 12; g.strokeStyle = GOLD; g.lineWidth = 3.5; g.beginPath(); g.arc(cx, cy, R, -al, 0); g.stroke(); g.restore(); }
        // rayons radiaux (étapes ≥ 2)
        if (step >= 2) {
          g.strokeStyle = 'rgba(255,255,255,.7)'; g.setLineDash([5, 5]); g.lineWidth = 1.6;
          g.beginPath(); g.moveTo(cx, cy); g.lineTo(Sy[0] + 38, Sy[1]); g.moveTo(cx, cy); g.lineTo(cx + (R + 38) * Math.cos(al), cy - (R + 38) * Math.sin(al)); g.stroke(); g.setLineDash([]);
        }
        // villes + gnomons
        function city(P, ang, name, shadow) {
          g.save(); g.translate(P[0], P[1]); g.rotate(-ang);
          g.strokeStyle = '#f3e6c4'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(28, 0); g.stroke();
          g.restore();
          g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10; g.beginPath(); g.arc(P[0], P[1], 4.5, 0, TAU); g.fill(); g.shadowBlur = 0;
        }
        city(Sy, 0, 'Syène'); city(Al, al, 'Alexandrie');
        // rayons qui touchent les gnomons
        // étiquettes avec traits de rappel (les deux villes sont proches)
        g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(Sy[0] + 6, Sy[1] + 4); g.lineTo(Sy[0] + 44, Sy[1] + 40); g.moveTo(Al[0] + 6, Al[1] - 4); g.lineTo(Al[0] + 44, Al[1] - 46); g.stroke();
        txt(g, 'Syène', Sy[0] + 48, Sy[1] + 50, '#fff', 15, 'left', 700, 'rgba(4,6,20,.9)'); txt(g, 'pas d’ombre', Sy[0] + 48, Sy[1] + 68, MINT, 13, 'left', 600, 'rgba(4,6,20,.9)');
        txt(g, 'Alexandrie', Al[0] + 48, Al[1] - 52, '#fff', 15, 'left', 700, 'rgba(4,6,20,.9)'); txt(g, 'ombre', Al[0] + 48, Al[1] - 36, ROSE, 13, 'left', 600, 'rgba(4,6,20,.9)');
        // angle au centre (étapes ≥ 3)
        if (step >= 3) {
          g.strokeStyle = ROSE; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 52, -al, 0); g.stroke();
          txt(g, 'α', cx + 70, cy - 8, ROSE, 20, 'left', 700, 'rgba(4,6,20,.9)');
        }
        if (step >= 4) {
          txt(g, 'arc Syène–Alexandrie = 5 000 stades', cx - 10, cy - R - 12, GOLD, 15, 'center', 700, 'rgba(4,6,20,.9)');
          txt(g, U.fr(n, 1) + ' arcs identiques', cx - 60, cy + 6, '#fff', 17, 'center', 700, 'rgba(4,6,20,.7)');
        }
        // zoom sur Alexandrie
        inset(g, 625, 10, 265, 420, alpha, 'Alexandrie, vue de près');
        var C = n * DIST * STADE, Rm = C / TAU;
        var msg = ['À midi, au solstice d’été : <b>aucune ombre à Syène</b> (le Soleil est au zénith), mais <b>une ombre à Alexandrie</b>, située à ' + U.fr(DIST, 0) + ' stades au nord. L’ombre correspond à un angle de <b>' + U.fr(alpha, 1) + '°</b>.',
          'Le Soleil est si éloigné que ses rayons arrivent <b>parallèles</b> sur la Terre. Les deux verticales (rayons de la Terre) ne le sont pas.',
          'Angles alternes-internes : l’angle entre le gnomon et le rayon à Alexandrie est égal à l’<b>angle au centre de la Terre</b> entre les deux villes : <b>α = ' + U.fr(alpha, 1) + '°</b>.',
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
    UI.slider(ctrl2, { label: 'angle de l’ombre α', min: 3, max: 20, step: .1, value: 7.2, color: GOLD, fmt: function (v) { return U.fr(v, 1) + '°'; }, w: 3.6, oninput: function (v) { alpha = v; } });
    var read = UI.readout(root);
    var SC = 25, DKM = 5000 * 0.1575; // 25 km par pixel ; distance Syène–Alexandrie
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        var target = mode === 'plate' ? 1 : 0; mix += (target - mix) * Math.min(1, dt * 5);
        g.clearRect(0, 0, W, Hh);
        var al = alpha * D2R, yg = 345, sx = 340;
        g.fillStyle = 'rgba(6,10,36,.55)'; panel(g, 0, 0, 600, Hh, 18); g.fill();
        function sticks(Pa, tiltA, Ps) {
          [[Ps, 0], [Pa, tiltA]].forEach(function (c) {
            g.save(); g.translate(c[0][0], c[0][1]); g.rotate(-c[1]); g.strokeStyle = '#f3e6c4'; g.lineWidth = 4.5; g.lineCap = 'round';
            g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -26); g.stroke(); g.restore();
            g.fillStyle = '#fff'; g.beginPath(); g.arc(c[0][0], c[0][1], 3.6, 0, TAU); g.fill();
          });
        }
        var Rpx = RT / SC, cyS = yg + Rpx;
        // ---- modèle sphérique
        if (1 - mix > .01) {
          g.save(); g.globalAlpha = 1 - mix;
          for (var k = -4; k <= 4; k++) { var xx = sx + k * 55; var yy = cyS - Math.sqrt(Math.max(0, Rpx * Rpx - (xx - sx) * (xx - sx))); if (xx > 30 && xx < 570) arrow(g, xx, 20, xx, Math.min(yy - 6, 150), 'rgba(255,209,102,.75)', 2, 9); }
          txt(g, 'rayons parallèles : Soleil très lointain (150 millions de km)', 300, 18, GOLD, 14, 'center', 600);
          var gr = g.createLinearGradient(0, yg, 0, Hh); gr.addColorStop(0, '#2b86d6'); gr.addColorStop(1, '#0b2c6b');
          g.beginPath(); g.arc(sx, cyS, Rpx, 0, TAU); g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(160,225,255,.9)'; g.lineWidth = 2.2; g.stroke();
          var Sy = [sx, yg], Al = [sx - Rpx * Math.sin(al), cyS - Rpx * Math.cos(al)];
          sticks(Al, -al, Sy);
          g.strokeStyle = 'rgba(255,255,255,.6)'; g.setLineDash([5, 5]); g.lineWidth = 1.4; g.beginPath(); g.moveTo(sx, cyS); g.lineTo(Sy[0], Sy[1] - 40); g.moveTo(sx, cyS); g.lineTo(sx - (Rpx + 40) * Math.sin(al), cyS - (Rpx + 40) * Math.cos(al)); g.stroke(); g.setLineDash([]);
          txt(g, 'Syène', Sy[0] + 18, Sy[1] - 22, '#fff', 14, 'left', 700, 'rgba(4,6,20,.9)'); txt(g, 'Alexandrie', Al[0] - 14, Al[1] - 34, '#fff', 14, 'right', 700, 'rgba(4,6,20,.9)');
          g.strokeStyle = ROSE; g.lineWidth = 2.5; g.beginPath(); g.arc(sx, cyS, 120, -Math.PI / 2 - al, -Math.PI / 2); g.stroke(); txt(g, 'α', sx - 14, cyS - 126, ROSE, 20, 'right', 700, 'rgba(4,6,20,.9)');
          g.restore();
        }
        // ---- modèle plat
        if (mix > .01) {
          g.save(); g.globalAlpha = mix;
          var H = DKM / Math.tan(al) / SC, sunY = yg - H, Sy2 = [sx, yg], Al2 = [sx - DKM / SC, yg];
          var gg = g.createLinearGradient(0, yg, 0, Hh); gg.addColorStop(0, '#9a7a4a'); gg.addColorStop(1, '#3d2d18');
          g.fillStyle = gg; g.fillRect(20, yg, 560, Hh - yg);
          g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(20, yg); g.lineTo(580, yg); g.stroke();
          // rayons divergents du Soleil proche
          for (var j = -5; j <= 5; j++) { var tx = sx - 20 + j * 55; g.strokeStyle = 'rgba(255,209,102,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(sx, sunY); g.lineTo(tx, yg); g.stroke(); }
          g.strokeStyle = GOLD; g.lineWidth = 2.6; g.beginPath(); g.moveTo(sx, sunY); g.lineTo(Sy2[0], yg - 26); g.moveTo(sx, sunY); g.lineTo(Al2[0], yg - 26); g.stroke();
          var sunR = 15; g.save(); g.shadowColor = '#ffb938'; g.shadowBlur = 30; g.fillStyle = '#ffd86b'; g.beginPath(); g.arc(sx, Math.max(sunY, 30), sunR, 0, TAU); g.fill(); g.restore();
          sticks(Al2, 0, Sy2);
          txt(g, 'Syène', Sy2[0] + 14, yg + 24, '#fff', 14, 'left', 700); txt(g, 'Alexandrie', Al2[0] - 8, yg + 24, '#fff', 14, 'right', 700);
          g.strokeStyle = ROSE; g.lineWidth = 2.5; g.beginPath(); g.arc(Sy2[0], sunY, 60, Math.PI / 2, Math.PI / 2 + al); g.stroke(); txt(g, 'α', Sy2[0] - 14, sunY + 76, ROSE, 20, 'right', 700, 'rgba(4,6,20,.9)');
          arrow(g, sx + 60, sunY + 5, sx + 60, yg - 5, MUT, 1.5, 8); arrow(g, sx + 60, yg - 5, sx + 60, sunY + 5, MUT, 1.5, 8);
          txt(g, 'H ≈ ' + U.fr(DKM / Math.tan(al), 0) + ' km', sx + 70, (sunY + yg) / 2, GOLD, 16, 'left', 700, 'rgba(4,6,20,.8)');
          g.restore();
        }
        txt(g, '1 px = 25 km (même échelle)', 16, Hh - 14, 'rgba(255,255,255,.7)', 13);
        inset(g, 625, 10, 265, 420, alpha, 'les observations (identiques)');
        read.innerHTML = mode === 'sphere' ? 'Terre <b>sphérique</b> + Soleil <b>très lointain</b> : R<sub>T</sub> = d / α = ' + U.fr(DKM, 0) + ' km / ' + U.fr(al, 3) + ' rad ≈ <b>' + U.fr(DKM / al, 0) + ' km</b>.'
          : 'Terre <b>plate</b> + Soleil <b>proche</b> : tan α = d / H, donc H = d / tan α ≈ <b>' + U.fr(DKM / Math.tan(al), 0) + ' km</b> au-dessus de Syène — les <b>mêmes observations</b> donnent un autre « résultat ».';
      }
    };
  });
})();
