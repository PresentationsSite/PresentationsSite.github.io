/* Terre — « La Terre dans l'Univers » : rétrogradation, modèles du monde, parallaxe stellaire,
   distance Terre-Lune, Terre-Soleil (Aristarque) et distances des planètes au Soleil (Copernic). */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, TAU = U.TAU, D2R = U.D2R;
  var INK = '#eef1ff', MUT = '#a9b2d6', GOLD = '#ffd166', BLUE = '#5cc8ff', ROSE = '#ff6fb5', MINT = '#38f0c4', VIOL = '#a794ff', MARS = '#ff7b5c';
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
  function sci(v, d) { // 3,84×10^{5}
    var e = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, e); return fr(m, d == null ? 2 : d) + '×10^{' + e + '}';
  }
  function dot(g, x, y, r, col, glow) { g.save(); g.shadowColor = glow || col; g.shadowBlur = r * 2.2; g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
  function ring(g, x, y, r, col, lw, dash) { g.save(); g.strokeStyle = col; g.lineWidth = lw || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.restore(); }
  function sun(g, x, y, r) {
    var gr = g.createRadialGradient(x, y, 1, x, y, r * 2.6); gr.addColorStop(0, 'rgba(255,230,140,.95)'); gr.addColorStop(.35, 'rgba(255,190,60,.45)'); gr.addColorStop(1, 'rgba(255,170,40,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 2.6, 0, TAU); g.fill(); g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  }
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
  function arcAng(g, cx, cy, r, a0, a1, col, lw) { // arc de a0 à a1 par le plus court chemin
    var da = a1 - a0; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU;
    g.save(); g.strokeStyle = col; g.lineWidth = lw || 3; g.beginPath(); g.arc(cx, cy, r, a0, a0 + da, da < 0); g.stroke(); g.restore();
  }
  var STARS = (function () { var a = [], sd = 7; function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } for (var i = 0; i < 70; i++) a.push([r(), r(), .6 + r() * 1.2]); return a; })();

  /* ====================================================== Rétrogradation de Mars */
  var TYR = 1, TMARS = 1.8808, AMARS = 1.524, PH_M = TAU * 0.4684 * 0.65; // opposition à t = 0,65 an
  function marsRel(t) { // Mars vu depuis la Terre (unités ua) et vecteurs héliocentriques
    var ae = TAU * t / TYR, am = TAU * t / TMARS + PH_M;
    var E = [Math.cos(ae), Math.sin(ae)], M = [AMARS * Math.cos(am), AMARS * Math.sin(am)];
    return { E: E, M: M, rel: [M[0] - E[0], M[1] - E[1]], ae: ae, am: am };
  }
  var LAMS = (function () { var arr = [], prev = null, acc = 0; for (var d = 0; d <= 480; d++) { var r = marsRel(d / 365.25).rel, l = Math.atan2(r[1], r[0]); if (prev !== null) { var dl = l - prev; while (dl > Math.PI) dl -= TAU; while (dl < -Math.PI) dl += TAU; acc += dl; } prev = l; arr.push(acc); } return arr; })();
  function lamAt(d) { var i = Math.min(479, Math.floor(d)), f = d - i; return LAMS[i] + (LAMS[i + 1] - LAMS[i]) * f; }

  S.register('retrograde', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var view = 'helio', day = 0, playing = true;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'helio', label: '☀ Vue de dessus : Copernic' }, { id: 'geo', label: '⊕ Vue depuis la Terre : épicycle' }], { value: 'helio', color: GOLD, onchange: function (id) { view = id; } });
    var bp = UI.btn(ctrl, '⏸ Pause', function () { playing = !playing; bp.textContent = playing ? '⏸ Pause' : '▶ Lecture'; });
    var sl = UI.slider(ctrl, { label: 'date', min: 0, max: 478, step: 1, value: 0, color: BLUE, w: 4.4, fmt: function (v) { return 'jour ' + fr(v, 0); }, oninput: function (v) { day = v; playing = false; bp.textContent = '▶ Lecture'; } });
    var read = UI.readout(root);
    function retro(d) { return lamAt(Math.min(d + 1, 478)) < lamAt(Math.max(d - 1, 0)); }
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        if (playing) { day += dt * 38; if (day > 478) day = 0; sl.set(Math.round(day)); }
        g.clearRect(0, 0, W, Hh);
        var CX = 232, CY = 222, K = 98, RS = 196, T = marsRel(day / 365.25);
        // panneau gauche : plan de l'orbite
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 466, Hh, 18); g.fill();
        ring(g, CX, CY, RS, 'rgba(255,255,255,.35)', 1.2);
        for (var a = 0; a < 360; a += 15) { var aa = a * D2R; g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(CX + (RS - 5) * Math.cos(aa), CY - (RS - 5) * Math.sin(aa)); g.lineTo(CX + (RS + 5) * Math.cos(aa), CY - (RS + 5) * Math.sin(aa)); g.stroke(); }
        var ex, ey, mx, my, sxp, syp;
        if (view === 'helio') {
          ring(g, CX, CY, K, 'rgba(92,200,255,.45)', 1.2, [4, 5]); ring(g, CX, CY, AMARS * K, 'rgba(255,123,92,.45)', 1.2, [4, 5]);
          sun(g, CX, CY, 11);
          ex = CX + K * T.E[0]; ey = CY - K * T.E[1]; mx = CX + K * T.M[0]; my = CY - K * T.M[1];
          earth(g, ex, ey, 8); dot(g, mx, my, 6, MARS);
          sxp = CX; syp = CY;
          txt(g, 'Soleil', CX + 14, CY + 22, GOLD, 12, 'left', 600, 'rgba(4,6,20,.9)');
        } else {
          var KG = 76;
          earth(g, CX, CY, 9);
          ring(g, CX, CY, AMARS * KG, 'rgba(255,123,92,.45)', 1.2, [4, 5]);
          var cx2 = CX + AMARS * KG * Math.cos(T.am), cy2 = CY - AMARS * KG * Math.sin(T.am); // centre de l'épicycle
          ring(g, cx2, cy2, KG, 'rgba(255,123,92,.7)', 1.4, [3, 4]);
          mx = CX + KG * T.rel[0]; my = CY - KG * T.rel[1]; // Mars = centre + (−E)
          // Soleil tournant autour de la Terre (rayon 1 ua)
          sxp = CX - KG * T.E[0]; syp = CY + KG * T.E[1];
          ring(g, CX, CY, KG, 'rgba(255,209,102,.3)', 1, [3, 5]); sun(g, sxp, syp, 9);
          g.strokeStyle = 'rgba(255,123,92,.5)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(CX, CY); g.lineTo(cx2, cy2); g.stroke();
          dot(g, cx2, cy2, 3, 'rgba(255,255,255,.8)'); dot(g, mx, my, 6, MARS);
          ex = CX; ey = CY;
          txt(g, 'déférent', CX + AMARS * KG * .72, CY + AMARS * KG * .72 + 4, MARS, 12, 'left', 600, 'rgba(4,6,20,.9)');
          txt(g, 'épicycle', cx2 + 8, cy2 - KG - 6, MARS, 12, 'center', 600, 'rgba(4,6,20,.9)');
        }
        // ligne de visée jusqu'au fond d'étoiles
        var lam = Math.atan2(T.rel[1], T.rel[0]), rr = retro(day), col = rr ? ROSE : GOLD;
        var vx = mx - ex, vy = my - ey, vl = Math.hypot(vx, vy);
        g.save(); g.strokeStyle = col; g.lineWidth = 1.8; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + vx / vl * (RS - 4) * 1, ey + vy / vl * (RS - 4)); g.stroke(); g.restore();
        // mini-trace de la position apparente sur l'anneau d'étoiles
        // le point d'arrivée sur l'anneau est calculé depuis la Terre (pas depuis le centre) : on intersecte la droite avec l'anneau
        var ux = vx / vl, uy = vy / vl, bq = (ex - CX) * ux + (ey - CY) * uy, cq = (ex - CX) * (ex - CX) + (ey - CY) * (ey - CY) - RS * RS, s = -bq + Math.sqrt(bq * bq - cq);
        var px = ex + ux * s, py = ey + uy * s; dot(g, px, py, 5, col);
        txt(g, 'sphère des étoiles « fixes »', CX, 18, MUT, 13, 'center', 600);
        // panneau droit : la trace dans le ciel
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 478, 0, 422, Hh, 18); g.fill();
        txt(g, 'Mars dans le ciel, jour après jour', 689, 26, MUT, 14, 'center', 600);
        var X0 = 508, KX = 1.75, Y0 = 58, KY = 0.8;
        g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1; g.beginPath(); g.moveTo(X0 - 6, Y0 - 6); g.lineTo(X0 - 6, Y0 + 478 * KY); g.stroke();
        txt(g, 'temps ↓', X0 - 2, Y0 + 478 * KY + 14, MUT, 12, 'left', 500); txt(g, 'position apparente (longitude) →', 886, Y0 + 478 * KY + 14, MUT, 12, 'right', 500);
        for (var i = 0; i < 70; i++) { g.fillStyle = 'rgba(255,255,255,' + (.18 + STARS[i][2] * .15) + ')'; g.beginPath(); g.arc(X0 + STARS[i][0] * 380, Y0 + STARS[i][1] * 478 * KY, STARS[i][2] * .8, 0, TAU); g.fill(); }
        g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round';
        for (var d0 = 0; d0 < Math.floor(day); d0 += 2) {
          var d1 = Math.min(d0 + 2, day), r1 = lamAt(d0), r2 = lamAt(d1), isR = r2 < r1;
          g.strokeStyle = isR ? ROSE : 'rgba(255,209,102,.85)'; g.beginPath(); g.moveTo(X0 + r1 / D2R * KX, Y0 + d0 * KY); g.lineTo(X0 + r2 / D2R * KX, Y0 + d1 * KY); g.stroke();
        }
        var hx = X0 + lamAt(day) / D2R * KX, hy = Y0 + day * KY; dot(g, hx, hy, 6, rr ? ROSE : MARS);
        if (rr) pill(g, 'rétrogradation !', hx + 18, hy - 2, ROSE, 14, 'left', 700);
        txt(g, 'jour ' + fr(day, 0), 886, 26 + 18, GOLD, 13, 'right', 600);
        read.innerHTML = view === 'helio'
          ? 'Vue de dessus, la Terre (plus rapide) <b>double</b> Mars : pendant environ <b>70 jours</b>, la droite Terre→Mars tourne « à l’envers » et Mars semble reculer sur le fond d’étoiles. La <b>rétrogradation n’est qu’une apparence</b> due au mouvement de la Terre.'
          : 'Pour reproduire le même mouvement avec la Terre immobile, Ptolémée doit faire tourner Mars sur un <b>épicycle</b> dont le centre parcourt un <b>déférent</b>. Il faut ajouter des cercles pour chaque planète : le modèle devient très compliqué.';
      }
    };
  });

  /* ====================================================== Trois systèmes du monde */
  S.register('systemes', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, m = 'copernic', tt = 0;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'ptolemee', label: 'Ptolémée (géocentrique)' }, { id: 'tycho', label: 'Tycho Brahe (1588)' }, { id: 'copernic', label: 'Copernic (héliocentrique)' }], { value: 'copernic', color: GOLD, onchange: function (id) { m = id; } });
    var read = UI.readout(root);
    var PL = [['Mercure', .241, '#c9d2e8'], ['Vénus', .615, '#ffd9a0'], ['Mars', 1.881, MARS], ['Jupiter', 11.86, '#ffbe8a'], ['Saturne', 29.46, '#e6d29a']];
    var INFO = {
      ptolemee: { c: 'la Terre immobile', rows: [['Mouvement des planètes', 'épicycles', GOLD], ['Phases de Vénus complètes', 'non', ROSE], ['Parallaxe des étoiles attendue', 'non', ROSE]], txt: 'Tout tourne autour de la <b>Terre immobile</b> (Aristote, Ptolémée). Il faut des épicycles pour les rétrogradations. Aucune parallaxe stellaire n’est attendue.' },
      tycho: { c: 'la Terre immobile', rows: [['Mouvement des planètes', 'autour du Soleil', MINT], ['Phases de Vénus complètes', 'oui', MINT], ['Parallaxe des étoiles attendue', 'non', ROSE]], txt: 'Compromis de Tycho : la Terre reste <b>immobile au centre</b>, le Soleil et la Lune tournent autour d’elle, mais les <b>autres planètes tournent autour du Soleil</b>. Pas de parallaxe attendue.' },
      copernic: { c: 'le Soleil', rows: [['Mouvement des planètes', 'autour du Soleil', MINT], ['Phases de Vénus complètes', 'oui', MINT], ['Parallaxe des étoiles attendue', 'oui, mais très petite', GOLD]], txt: 'La Terre est une planète comme les autres : elle <b>tourne sur elle-même et autour du Soleil</b>. Les étoiles étant lointaines, leur parallaxe annuelle est attendue mais très faible.' }
    };
    function orbit(g, cx, cy, r, col) { ring(g, cx, cy, r, col || 'rgba(255,255,255,.2)', 1, [3, 5]); }
    return {
      frame: function (t, dt) {
        if (!st.fit()) return; tt += dt / 6; g.clearRect(0, 0, W, Hh);
        var CX = 232, CY = 222;
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 466, Hh, 18); g.fill();
        function pos(cx, cy, r, T, ph) { var a = TAU * tt / T + (ph || 0); return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
        var q, i;
        if (m === 'ptolemee') {
          earth(g, CX, CY, 9);
          var R = [['Lune', .0748, 34, '#dfe3f0'], ['Mercure', 1, 58, '#c9d2e8'], ['Vénus', 1, 80, '#ffd9a0'], ['Soleil', 1, 102, '#ffe27a'], ['Mars', 1.881, 128, MARS], ['Jupiter', 11.86, 152, '#ffbe8a'], ['Saturne', 29.46, 176, '#e6d29a']];
          R.forEach(function (b, k) { orbit(g, CX, CY, b[2]); q = pos(CX, CY, b[2], b[1], k * 1.1); if (b[0] === 'Soleil') sun(g, q[0], q[1], 7); else dot(g, q[0], q[1], b[0] === 'Lune' ? 3 : 4.5, b[3]); txt(g, b[0], q[0] + 8, q[1] - 7, b[3], 11, 'left', 600, 'rgba(4,6,20,.9)'); });
        } else if (m === 'tycho') {
          earth(g, CX, CY, 9); orbit(g, CX, CY, 34);
          q = pos(CX, CY, 34, .0748, 1); dot(g, q[0], q[1], 3, '#dfe3f0'); txt(g, 'Lune', q[0] + 7, q[1] - 6, '#dfe3f0', 11, 'left', 600, 'rgba(4,6,20,.9)');
          orbit(g, CX, CY, 60, 'rgba(255,209,102,.4)'); var s = pos(CX, CY, 60, 1, 0.5); sun(g, s[0], s[1], 7); txt(g, 'Soleil', s[0] + 11, s[1] - 9, GOLD, 11, 'left', 600, 'rgba(4,6,20,.9)');
          var RP = [20, 32, 96, 126, 152];
          PL.forEach(function (p, k) { orbit(g, s[0], s[1], RP[k]); var b = pos(s[0], s[1], RP[k], p[1], k * 1.4 + 1); dot(g, b[0], b[1], 4.5, p[2]); txt(g, p[0], b[0] + 8, b[1] - 7, p[2], 11, 'left', 600, 'rgba(4,6,20,.9)'); });
        } else {
          sun(g, CX, CY, 10); txt(g, 'Soleil', CX + 12, CY + 20, GOLD, 11, 'left', 600, 'rgba(4,6,20,.9)');
          var RC = [['Mercure', .241, 34, '#c9d2e8'], ['Vénus', .615, 56, '#ffd9a0'], ['Terre', 1, 80, BLUE], ['Mars', 1.881, 108, MARS], ['Jupiter', 11.86, 142, '#ffbe8a'], ['Saturne', 29.46, 176, '#e6d29a']];
          RC.forEach(function (b, k) {
            orbit(g, CX, CY, b[2], b[0] === 'Terre' ? 'rgba(92,200,255,.5)' : null); q = pos(CX, CY, b[2], b[1], k * 1.25 + .5);
            if (b[0] === 'Terre') { earth(g, q[0], q[1], 7); var l = pos(q[0], q[1], 17, .0748, 0); dot(g, l[0], l[1], 2.4, '#dfe3f0'); ring(g, q[0], q[1], 17, 'rgba(255,255,255,.25)', 1); }
            else dot(g, q[0], q[1], 4.5, b[3]);
            txt(g, b[0], q[0] + 9, q[1] - 8, b[3], 11, 'left', 600, 'rgba(4,6,20,.9)');
          });
        }
        txt(g, 'rayons non respectés', 232, Hh - 12, 'rgba(255,255,255,.5)', 11, 'center', 400);
        // panneau droit : comparaison
        var inf = INFO[m], X = 484, w = 406;
        g.fillStyle = 'rgba(8,12,40,.55)'; panel(g, 478, 0, 422, Hh, 18); g.fill();
        card(g, X, 14, w - 6, 70, GOLD); txt(g, 'Au centre de l’Univers', X + 16, 36, MUT, 13, 'left', 500); txt(g, inf.c.charAt(0).toUpperCase() + inf.c.slice(1), X + 16, 68, GOLD, 24, 'left', 800);
        inf.rows.forEach(function (r, k) {
          var y = 100 + k * 84; card(g, X, y, w - 6, 74, r[2]); txt(g, r[0], X + 16, y + 26, MUT, 13, 'left', 500); txt(g, r[1], X + 16, y + 58, r[2], 22, 'left', 800);
        });
        txt(g, '(Galilée observe les phases de Vénus en 1610)', X + w / 2 - 3, 395, 'rgba(255,255,255,.5)', 12, 'center', 400);
        read.innerHTML = inf.txt;
      }
    };
  });

  /* ====================================================== Parallaxe d'une étoile */
  S.register('parallaxe-etoile', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, logd = Math.log10(1 / 0.287), tt = 0, playing = true;
    var STAR = { acen: ['α Cen', 0.769], sirius: ['Sirius', 0.379], cyg: ['61 Cygni', 0.287], arc: ['Arcturus', 0.089], pol: ['Polaire', 0.0076] };
    var ctrl = UI.row(root), sl;
    UI.chips(ctrl, Object.keys(STAR).map(function (k) { return { id: k, label: STAR[k][0] }; }), { value: 'cyg', color: GOLD, onchange: function (id) { logd = Math.log10(1 / STAR[id][1]); sl.set(logd); } });
    sl = UI.slider(ctrl, { label: 'distance de l’étoile', min: 0, max: 3, step: 0.01, value: logd, color: BLUE, w: 7.4, fmt: function (v) { return fr(Math.pow(10, v), v < 1 ? 2 : 1) + ' pc'; }, oninput: function (v) { logd = v; } });
    var read = UI.readout(root);
    read.innerHTML = 'La <b>parallaxe</b> p est l’angle sous lequel on verrait <b>1 ua</b> depuis l’étoile : p (″) = 1 / d (pc). Plus l’étoile est loin, plus son déplacement apparent est faible.';
    var TYCHO = 60, BESSEL = 0.3, HIPP = 0.001;
    return {
      frame: function (t, dt) {
        if (!st.fit()) return; tt += dt / 7; g.clearRect(0, 0, W, Hh);
        var d = Math.pow(10, logd), p = 1 / d, ph = TAU * tt;
        // gauche : plan de l'orbite (schématique)
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 446, Hh, 18); g.fill();
        var SXc = 223, SYc = 318, RO = 92, STX = 223, STY = 70;
        for (var i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(14 + STARS[i][0] * 418, 12 + STARS[i][1] * 30, STARS[i][2] * .7, 0, TAU); g.fill(); }
        txt(g, 'étoiles très lointaines (fond fixe)', 223, 24, MUT, 12, 'center', 500);
        ring(g, SXc, SYc, RO, 'rgba(92,200,255,.5)', 1.3, [4, 5]); sun(g, SXc, SYc, 9);
        var ex = SXc + RO * Math.cos(ph), ey = SYc - RO * Math.sin(ph) * .42;
        // les deux positions extrêmes (à six mois)
        [[-1, ROSE], [1, MINT]].forEach(function (s0) { var x = SXc + s0[0] * RO; g.save(); g.setLineDash([5, 5]); g.strokeStyle = s0[1]; g.lineWidth = 1.4; g.globalAlpha = .7; g.beginPath(); g.moveTo(x, SYc); g.lineTo(STX, STY); g.stroke(); g.restore(); dot(g, x, SYc, 4, s0[1]); });
        g.strokeStyle = 'rgba(255,255,255,.4)'; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(SXc, SYc); g.lineTo(STX, STY); g.stroke(); g.setLineDash([]);
        dot(g, STX, STY, 6, GOLD); txt(g, 'étoile proche', STX + 12, STY + 4, GOLD, 13, 'left', 700, 'rgba(4,6,20,.9)');
        earth(g, ex, ey, 7);
        arcAng(g, STX, STY, 60, Math.PI / 2 + .02, Math.PI / 2 + 0.2, ROSE, 3); txt(g, 'p', STX - 18, STY + 70, ROSE, 18, 'center', 800, 'rgba(4,6,20,.9)');
        txt(g, 'Terre en janvier', SXc - RO - 4, SYc + 24, ROSE, 12, 'center', 600, 'rgba(4,6,20,.9)'); txt(g, 'Terre en juillet', SXc + RO + 4, SYc + 24, MINT, 12, 'center', 600, 'rgba(4,6,20,.9)');
        txt(g, 'Soleil', SXc + 14, SYc + 24, GOLD, 12, 'left', 600, 'rgba(4,6,20,.9)');
        txt(g, 'angle p très exagéré, orbite non à l’échelle', 223, Hh - 12, 'rgba(255,255,255,.5)', 11, 'center', 400);
        // droite : le ciel, fenêtre de ±1″
        var X0 = 456, WW = 436, cx = X0 + WW / 2, cy = 168, KS = 150;
        g.fillStyle = 'rgba(8,12,40,.6)'; panel(g, X0, 0, WW, 290, 18); g.fill();
        txt(g, 'Position de l’étoile sur le fond d’étoiles (fenêtre de ±1″)', cx, 24, MUT, 13, 'center', 600);
        g.save(); panel(g, X0 + 6, 38, WW - 12, 244, 12); g.clip();
        for (i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,255,255,' + (.2 + STARS[i][2] * .2) + ')'; g.beginPath(); g.arc(X0 + 16 + STARS[i][1] * (WW - 32), 46 + STARS[i][0] * 228, STARS[i][2] * .9, 0, TAU); g.fill(); }
        var b = Math.sin(60 * D2R), a0 = p * KS, b0 = p * KS * b;
        g.strokeStyle = 'rgba(255,209,102,.5)'; g.lineWidth = 1.4; g.setLineDash([3, 4]); g.beginPath(); g.ellipse(cx, cy, Math.max(a0, .3), Math.max(b0, .3), 0, 0, TAU); g.stroke(); g.setLineDash([]);
        dot(g, cx + a0 * Math.cos(ph + Math.PI), cy - b0 * Math.sin(ph + Math.PI), 6, GOLD);
        g.restore();
        g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(X0 + 22, 268); g.lineTo(X0 + 22 + KS, 268); g.stroke(); txt(g, '1″', X0 + 22 + KS / 2, 262, '#fff', 13, 'center', 700);
        if (p < 0.04) pill(g, 'déplacement invisible à cette échelle', cx, 230, ROSE, 13, 'center', 600);
        // réglette logarithmique des précisions
        var lx0 = 478, lx1 = 872, ly = 342, LX = function (v) { return lx0 + (Math.log10(v) + 3) / 5 * (lx1 - lx0); };
        txt(g, 'Précision des mesures d’angle (échelle logarithmique)', 674, 316, MUT, 13, 'center', 600);
        g.fillStyle = 'rgba(255,255,255,.1)'; panel(g, lx0, ly - 5, lx1 - lx0, 10, 5); g.fill();
        [[HIPP, 'Hipparcos', MINT, -1], [BESSEL, 'Bessel 1838', BLUE, 1], [TYCHO, 'Tycho (1′)', ROSE, -1]].forEach(function (s0) {
          var x = LX(s0[0]); g.fillStyle = s0[2]; g.fillRect(x - 1.5, ly - 12, 3, 24); txt(g, s0[1], x, ly + (s0[3] > 0 ? 30 : -18), s0[2], 12, 'center', 700, 'rgba(4,6,20,.9)');
        });
        var xp = U.clamp(LX(p), lx0, lx1); g.fillStyle = GOLD; g.beginPath(); g.moveTo(xp, ly + 8); g.lineTo(xp - 7, ly + 21); g.lineTo(xp + 7, ly + 21); g.closePath(); g.fill();
        txt(g, 'p', xp, ly + 38, GOLD, 13, 'center', 800);
        // valeurs
        card(g, 464, 372, 420, 56, GOLD);
        txt(g, 'd = ' + fr(d, d < 10 ? 2 : 1) + ' pc = ' + fr(d * 3.2616, d < 10 ? 1 : 0) + ' a.l.', 480, 398, GOLD, 18, 'left', 800);
        txt(g, 'p = ' + (p >= .01 ? fr(p, 3) : fr(p, 4)) + '″', 480 + 210, 398, INK, 18, 'left', 800);
        txt(g, p < TYCHO ? ('p est ' + fr(TYCHO / p, 0) + ' fois plus petite que la précision de Tycho') : 'visible', 480, 418, p < TYCHO ? ROSE : MINT, 12, 'left', 600);
      }
    };
  });

  /* ====================================================== Distance Terre-Lune */
  S.register('lune-distance', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, mode = 'par', piArc = 57, dtm = 2.56, tt = 0;
    var CC = 299792458, RT = 6371;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'par', label: 'Parallaxe lunaire (XVIII' + 'ᵉ siècle)' }, { id: 'laser', label: 'Télémétrie laser (aujourd’hui)' }], { value: 'par', color: GOLD, onchange: function (id) { mode = id; sw(); } });
    var ctrl2 = UI.row(root);
    var s1 = UI.slider(ctrl2, { label: 'parallaxe horizontale π', min: 50, max: 66, step: 0.1, value: piArc, color: ROSE, w: 6.5, fmt: function (v) { return fr(Math.floor(v), 0) + '′ ' + fr(Math.round((v % 1) * 60), 0) + '″'; }, oninput: function (v) { piArc = v; } });
    var s2 = UI.slider(ctrl2, { label: 'durée aller-retour', min: 2.3, max: 2.8, step: 0.01, value: dtm, color: MINT, w: 5, fmt: function (v) { return fr(v, 2) + ' s'; }, oninput: function (v) { dtm = v; } });
    function sw() { s1.el.style.display = mode === 'par' ? '' : 'none'; s2.el.style.display = mode === 'laser' ? '' : 'none'; }
    sw();
    var read = UI.readout(root);
    return {
      frame: function (t, dt) {
        if (!st.fit()) return; tt += dt; g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        var d, X = 576, w = 316;
        if (mode === 'par') {
          var pi = piArc / 60 * D2R; d = RT / Math.sin(pi);
          // triangle O - P - M, avec π très exagéré (9°)
          var pd = 9 * D2R, R = 82, O = [128, 238], dm = R / Math.sin(pd), M = [O[0] + dm, O[1]];
          if (M[0] > 520) { M = [520, O[1]]; }
          var P = [O[0] + R * Math.sin(pd), O[1] - R * Math.cos(pd)];
          ring(g, O[0], O[1], R, 'rgba(160,210,255,.9)', 2); earth(g, O[0], O[1], R - 2);
          g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.5; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(O[0], O[1]); g.lineTo(M[0], M[1]); g.stroke(); g.setLineDash([]);
          g.strokeStyle = GOLD; g.lineWidth = 3; g.beginPath(); g.moveTo(P[0], P[1]); g.lineTo(M[0], M[1]); g.stroke();
          g.strokeStyle = BLUE; g.lineWidth = 3; g.beginPath(); g.moveTo(O[0], O[1]); g.lineTo(P[0], P[1]); g.stroke();
          g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1; g.beginPath(); g.moveTo(P[0] - 80, P[1] + 80 * Math.tan(pd) * 0 + 0); g.lineTo(P[0] - 80, P[1]); g.stroke();
          dot(g, P[0], P[1], 5, '#fff'); pill(g, 'observateur', P[0] - 36, P[1] - 18, '#fff', 13, 'center', 600);
          dot(g, M[0], M[1], 11, '#dfe3f0'); txt(g, 'Lune', M[0], M[1] - 22, '#dfe3f0', 14, 'center', 700, 'rgba(4,6,20,.9)');
          txt(g, 'O', O[0] - 8, O[1] + 20, INK, 14, 'right', 700);
          // angle droit en P et angle π en M
          var u1 = [(O[0] - P[0]), (O[1] - P[1])], u2 = [(M[0] - P[0]), (M[1] - P[1])], l1 = Math.hypot(u1[0], u1[1]), l2 = Math.hypot(u2[0], u2[1]);
          u1 = [u1[0] / l1 * 12, u1[1] / l1 * 12]; u2 = [u2[0] / l2 * 12, u2[1] / l2 * 12];
          g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(P[0] + u1[0], P[1] + u1[1]); g.lineTo(P[0] + u1[0] + u2[0], P[1] + u1[1] + u2[1]); g.lineTo(P[0] + u2[0], P[1] + u2[1]); g.stroke();
          arcAng(g, M[0], M[1], 56, Math.PI, Math.PI - pd, ROSE, 3); txt(g, 'π', M[0] - 78, M[1] - 8, ROSE, 20, 'center', 800, 'rgba(4,6,20,.9)');
          txt(g, 'R_T', (O[0] + P[0]) / 2 - 14, (O[1] + P[1]) / 2 - 2, BLUE, 15, 'right', 800, 'rgba(4,6,20,.9)');
          txt(g, 'la Lune est à l’horizon de l’observateur', 280, 40, MUT, 14, 'center', 600);
          txt(g, 'angle π très exagéré : en réalité moins de 1°', 280, Hh - 14, 'rgba(255,255,255,.5)', 12, 'center', 400);
          card(g, X, 14, w, 92, ROSE); txt(g, 'Parallaxe horizontale mesurée', X + 16, 36, MUT, 13, 'left', 500); txt(g, 'π = ' + fr(Math.floor(piArc), 0) + '′ ' + fr(Math.round((piArc % 1) * 60), 0) + '″  = ' + fr(piArc / 60, 3) + '°', X + 16, 66, ROSE, 22, 'left', 800); txt(g, 'sin π = R_T / d', X + 16, 92, INK, 15, 'left', 600);
          card(g, X, 118, w, 100, GOLD); txt(g, 'Distance Terre-Lune', X + 16, 140, MUT, 13, 'left', 500); txt(g, 'd = R_T / sin π', X + 16, 168, INK, 16, 'left', 600);
          txt(g, fr(d, 0) + ' km', X + 16, 204, GOLD, 26, 'left', 800); txt(g, '= ' + fr(d / RT, 1) + ' R_T', X + w - 14, 204, INK, 16, 'right', 600);
          card(g, X, 230, w, 80, BLUE); txt(g, 'Ptolémée (≈ 150) : 59 R_T', X + 16, 254, MUT, 13, 'left', 500); txt(g, 'Lacaille (Le Cap) et Lalande (Berlin), 1751 : ≈ 60 R_T', X + 16, 276, INK, 13, 'left', 500); txt(g, 'on mesure l’angle depuis deux villes éloignées', X + 16, 298, MUT, 12, 'left', 400);
          read.innerHTML = 'Vue de deux lieux éloignés, la Lune se projette sur des étoiles différentes. La <b>parallaxe</b> π est l’angle sous lequel on verrait le <b>rayon terrestre</b> depuis la Lune ; R<sub>T</sub> étant connu (Ératosthène), <b>d = R<sub>T</sub>/sin π</b>.';
        } else {
          d = CC * dtm / 2 / 1000;
          var xe = 110, xm = 500, y0 = 238, T = 4.2, ph = (tt % T) / T, prog = ph < .5 ? ph * 2 : 2 - ph * 2;
          earth(g, xe, y0, 46); dot(g, xm, y0, 18, '#dfe3f0'); txt(g, 'Lune', xm, y0 - 30, '#dfe3f0', 14, 'center', 700, 'rgba(4,6,20,.9)'); txt(g, 'Terre', xe, y0 + 72, BLUE, 14, 'center', 700, 'rgba(4,6,20,.9)');
          // réflecteurs
          g.fillStyle = '#9aa3bd'; g.fillRect(xm - 24, y0 + 10, 8, 6); txt(g, 'réflecteurs Apollo', xm - 20, y0 + 36, MUT, 12, 'center', 500);
          g.strokeStyle = 'rgba(255,255,255,.25)'; g.setLineDash([4, 6]); g.beginPath(); g.moveTo(xe + 50, y0); g.lineTo(xm - 22, y0); g.stroke(); g.setLineDash([]);
          var px = xe + 52 + (xm - 22 - xe - 52) * prog, back = ph >= .5;
          g.save(); g.shadowColor = back ? ROSE : MINT; g.shadowBlur = 16; g.fillStyle = back ? ROSE : MINT; g.fillRect(px - 16, y0 - 3, 32, 6); g.restore();
          txt(g, back ? 'retour' : 'aller', px, y0 - 16, back ? ROSE : MINT, 12, 'center', 700);
          pill(g, 'chronomètre : ' + fr(ph < .02 ? 0 : (back ? dtm : dtm * prog), 2) + ' s', 300, 120, GOLD, 18, 'center', 700);
          txt(g, 'échelles non respectées', 280, Hh - 14, 'rgba(255,255,255,.5)', 12, 'center', 400);
          card(g, X, 14, w, 92, MINT); txt(g, 'Durée aller-retour de l’impulsion', X + 16, 36, MUT, 13, 'left', 500); txt(g, 'Δt = ' + fr(dtm, 2) + ' s', X + 16, 66, MINT, 22, 'left', 800); txt(g, 'c = 299 792 458 m/s', X + 16, 92, INK, 15, 'left', 600);
          card(g, X, 118, w, 100, GOLD); txt(g, 'Distance Terre-Lune', X + 16, 140, MUT, 13, 'left', 500); txt(g, 'd = c × Δt / 2', X + 16, 168, INK, 16, 'left', 600);
          txt(g, fr(d, 0) + ' km', X + 16, 204, GOLD, 26, 'left', 800); txt(g, '= ' + fr(d / RT, 1) + ' R_T', X + w - 14, 204, INK, 16, 'right', 600);
          card(g, X, 230, w, 80, BLUE); txt(g, 'Distance moyenne : 384 400 km', X + 16, 254, INK, 14, 'left', 600); txt(g, 'de 356 400 km (périgée) à 406 700 km (apogée)', X + 16, 276, MUT, 13, 'left', 500); txt(g, 'précision actuelle : environ 1 mm', X + 16, 298, MUT, 12, 'left', 400);
          read.innerHTML = 'Des astronomes visent depuis la Terre les <b>réflecteurs laissés par les missions Apollo</b> : la lumière revient après environ <b>2,5 s</b>. La distance vaut <b>d = c·Δt/2</b>. La Lune s’éloigne de la Terre d’environ 3,8 cm par an.';
        }
        txt(g, 'La lumière met ' + fr(d / 299792.458, 2) + ' s pour aller de la Lune à la Terre.', X + w / 2, 340, 'rgba(255,255,255,.7)', 13, 'center', 500);
      }
    };
  });

  /* ====================================================== Terre-Soleil : la méthode d'Aristarque */
  S.register('aristarque', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, th = 87, DL = 384400;
    var ctrl = UI.row(root), sl;
    UI.chips(ctrl, [{ id: 87, label: 'Aristarque (≈ 270 av. J.-C.) : 87°' }, { id: 89.853, label: 'Mesure moderne : 89,853°' }], { value: '87', color: GOLD, onchange: function (id) { th = +id; sl.set(th); } });
    sl = UI.slider(ctrl, { label: 'angle Soleil-Terre-Lune θ', min: 80, max: 89.99, step: 0.001, value: th, color: ROSE, w: 6, fmt: function (v) { return fr(v, v > 89 ? 3 : 1) + '°'; }, oninput: function (v) { th = v; } });
    var read = UI.readout(root);
    read.innerHTML = 'À la <b>quadrature</b> (Lune exactement à moitié éclairée), le triangle <b>Terre-Lune-Soleil est rectangle en L</b> : cos θ = d<sub>TL</sub> / d<sub>TS</sub>. Mais θ est très proche de 90° : une erreur de 3° change la distance au Soleil d’un facteur 20.';
    return {
      frame: function (t, dt) {
        if (!st.fit()) return; g.clearRect(0, 0, W, Hh);
        var c = Math.cos(th * D2R), ratio = 1 / c, ds = DL * ratio;
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 470, Hh, 18); g.fill();
        var E = [70, 330], L = 150, M = [E[0] + L * Math.cos(th * D2R), E[1] - L * Math.sin(th * D2R)], far = L / c, SX = Math.min(E[0] + far, 420);
        earth(g, E[0], E[1], 14); dot(g, M[0], M[1], 9, '#dfe3f0');
        g.save(); g.fillStyle = 'rgba(255,233,160,.9)'; g.beginPath(); g.arc(M[0], M[1], 9, -Math.PI / 2 - .05, Math.PI / 2 - .05); g.fill(); g.restore();
        txt(g, 'Terre', E[0], E[1] + 34, BLUE, 14, 'center', 700, 'rgba(4,6,20,.9)'); txt(g, 'Lune', M[0] + 16, M[1] - 8, '#dfe3f0', 14, 'left', 700, 'rgba(4,6,20,.9)');
        g.strokeStyle = BLUE; g.lineWidth = 3; g.beginPath(); g.moveTo(E[0], E[1]); g.lineTo(M[0], M[1]); g.stroke();
        g.strokeStyle = GOLD; g.lineWidth = 3; g.beginPath(); g.moveTo(M[0], M[1]); g.lineTo(SX, E[1]); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(E[0], E[1]); g.lineTo(SX, E[1]); g.stroke();
        if (far > 350) { pill(g, '→ Soleil, ' + fr(ratio, 0) + ' fois plus loin que la Lune', 250, E[1] + 40, GOLD, 14, 'center', 700); g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(396, E[1] - 8); g.lineTo(404, E[1] + 8); g.moveTo(404, E[1] - 8); g.lineTo(412, E[1] + 8); g.stroke(); }
        else { sun(g, SX, E[1], 14); txt(g, 'Soleil', SX, E[1] + 40, GOLD, 14, 'center', 700, 'rgba(4,6,20,.9)'); }
        arcAng(g, E[0], E[1], 48, 0, -th * D2R, ROSE, 3); txt(g, 'θ', E[0] + 60, E[1] - 18, ROSE, 20, 'left', 800, 'rgba(4,6,20,.9)');
        // angle droit en L
        var a1 = Math.atan2(E[1] - M[1], E[0] - M[0]), a2 = Math.atan2(E[1] - M[1], SX - M[0]);
        g.strokeStyle = '#fff'; g.lineWidth = 1.5; var q1 = [M[0] + 13 * Math.cos(a1), M[1] + 13 * Math.sin(a1)], q2 = [M[0] + 13 * Math.cos(a2), M[1] + 13 * Math.sin(a2)];
        g.beginPath(); g.moveTo(q1[0], q1[1]); g.lineTo(q1[0] + q2[0] - M[0], q1[1] + q2[1] - M[1]); g.lineTo(q2[0], q2[1]); g.stroke();
        txt(g, 'Lune à moitié éclairée = premier quartier', 235, 26, MUT, 13, 'center', 600); txt(g, 'schéma non à l’échelle', 235, Hh - 12, 'rgba(255,255,255,.5)', 11, 'center', 400);
        // courbe : rapport des distances en fonction de θ
        var X0 = 500, X1 = 880, Y0 = 70, Y1 = 330, PX = function (a) { return X0 + (a - 80) / 10 * (X1 - X0); }, PY = function (r) { return Y1 - Math.log10(r) / 3 * (Y1 - Y0); };
        g.fillStyle = 'rgba(8,12,40,.55)'; panel(g, 480, 0, 420, Hh, 18); g.fill();
        txt(g, 'd_TS / d_TL = 1 / cos θ', 690, 28, MUT, 14, 'center', 700);
        g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1;
        [1, 10, 100, 1000].forEach(function (r) { g.beginPath(); g.moveTo(X0, PY(r)); g.lineTo(X1, PY(r)); g.stroke(); txt(g, '×' + fr(r, 0), X0 - 4, PY(r) + 4, MUT, 11, 'right', 500); });
        [80, 82, 84, 86, 88, 90].forEach(function (a) { txt(g, a + '°', PX(a), Y1 + 18, MUT, 11, 'center', 500); });
        g.strokeStyle = GOLD; g.lineWidth = 3; g.beginPath(); for (var a = 80; a <= 89.99; a += 0.05) { var r = 1 / Math.cos(a * D2R); if (a > 80) g.lineTo(PX(a), PY(r)); else g.moveTo(PX(a), PY(r)); } g.stroke();
        [[87, 'Aristarque ×19', ROSE, -1], [89.853, 'réel ×390', MINT, 1]].forEach(function (p0) { var x = PX(p0[0]), y = PY(1 / Math.cos(p0[0] * D2R)); dot(g, x, y, 6, p0[2]); txt(g, p0[1], x + (p0[3] > 0 ? -10 : 10), y + (p0[3] > 0 ? -12 : -2), p0[2], 12, p0[3] > 0 ? 'right' : 'left', 700, 'rgba(4,6,20,.9)'); });
        var xc = PX(th), yc = PY(ratio); g.strokeStyle = 'rgba(255,255,255,.5)'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(xc, Y1); g.lineTo(xc, yc); g.stroke(); g.setLineDash([]); dot(g, xc, yc, 7, '#fff');
        card(g, 492, 356, 396, 74, GOLD);
        txt(g, 'd_TS = d_TL / cos θ = ' + fr(ratio, ratio < 100 ? 1 : 0) + ' × 384 400 km', 508, 382, INK, 14, 'left', 600);
        txt(g, '≈ ' + sci(ds, 2) + ' km', 508, 414, GOLD, 24, 'left', 800); txt(g, '(réel : 1,496×10^{8} km = 1 ua)', 880, 414, MUT, 12, 'right', 500);
      }
    };
  });

  /* ====================================================== Distances des planètes au Soleil (Copernic) */
  var PLAN = {
    venus: { n: 'Vénus', a: 0.723, col: '#ffd9a0', inf: true, em: 46.3 },
    mercure: { n: 'Mercure', a: 0.387, col: '#c9d2e8', inf: true, em: 22.8 },
    mars: { n: 'Mars', a: 1.524, col: MARS, inf: false, S: 780 },
    jupiter: { n: 'Jupiter', a: 5.203, col: '#ffbe8a', inf: false, S: 398.9 }
  };
  S.register('planetes-soleil', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, key = 'venus', phi = 0.5, tj = 0, auto = true, best = 0, touched = false, TE = 365.25;
    var ctrl = UI.row(root);
    UI.chips(ctrl, Object.keys(PLAN).map(function (k) { return { id: k, label: PLAN[k].n }; }), { value: 'venus', color: GOLD, onchange: function (id) { key = id; best = 0; touched = false; auto = true; phi = 0.5; tj = 0; sl.set(PLAN[key].inf ? 0 : 0); sync(); } });
    var ctrl2 = UI.row(root);
    var sl = UI.slider(ctrl2, { label: 'position', min: 0, max: 360, step: 1, value: 0, color: BLUE, w: 5.5, fmt: function (v) { var P = PLAN[key]; return P.inf ? fr(v, 0) + '°' : 'jour ' + fr(v * P.S / 360 * 1.0, 0); }, oninput: function (v) { auto = false; touched = true; if (PLAN[key].inf) phi = v * D2R; else tj = v / 360 * PLAN[key].S; } });
    UI.btn(ctrl2, '↻ Relancer', function () { best = 0; touched = false; auto = true; phi = 0.5; tj = 0; sl.set(0); });
    UI.btn(ctrl2, 'Trouver le maximum', function () { var P = PLAN[key]; auto = false; touched = true; if (P.inf) { phi = Math.acos(P.a) ; } else { tj = Math.acos(1 / P.a) / TAU * P.S; } sync(); });
    var read = UI.readout(root);
    function sync() { var P = PLAN[key]; if (P.inf) sl.set(Math.round(((phi % TAU + TAU) % TAU) / D2R)); else sl.set(Math.round(((tj % P.S) / P.S) * 360)); }
    return {
      frame: function (t, dt) {
        if (!st.fit()) return; g.clearRect(0, 0, W, Hh);
        var P = PLAN[key], CX = 238, CY = 224, K = P.inf ? 150 : 176 / Math.max(P.a, 1), e, p, ang, qv = false;
        if (auto) { if (P.inf) phi += dt * 0.35; else tj += dt * 16; sync(); }
        // positions héliocentriques
        var ae, ap;
        if (P.inf) { // Terre fixe (à l'est), planète en phi
          ae = 0; ap = phi; var TPd = TE * Math.pow(P.a, 1.5); void TPd;
        } else { ae = TAU * tj / TE; var TP = 1 / (1 / TE - 1 / P.S); ap = TAU * tj / TP; }
        e = [Math.cos(ae), Math.sin(ae)]; p = [P.a * Math.cos(ap), P.a * Math.sin(ap)];
        var rel = [p[0] - e[0], p[1] - e[1]], toSun = [-e[0], -e[1]];
        var cosE = (rel[0] * toSun[0] + rel[1] * toSun[1]) / (Math.hypot(rel[0], rel[1]) * 1);
        ang = Math.acos(U.clamp(cosE, -1, 1)) / D2R; // élongation (angle Soleil-Terre-planète)
        if (P.inf) best = Math.max(best, ang);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 476, Hh, 18); g.fill();
        function SXf(v) { return CX + K * v[0]; } function SYf(v) { return CY - K * v[1]; }
        ring(g, CX, CY, K, 'rgba(92,200,255,.5)', 1.3, [4, 5]); ring(g, CX, CY, K * P.a, P.col, 1.3, [4, 5]);
        sun(g, CX, CY, 10);
        var ex = SXf(e), ey = SYf(e), px = SXf(p), py = SYf(p);
        // droites Soleil-Terre et Terre-planète
        g.strokeStyle = 'rgba(255,209,102,.7)'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(CX, CY); g.lineTo(ex, ey); g.stroke();
        g.strokeStyle = '#fff'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(ex, ey); g.lineTo(px, py); g.stroke();
        var isMax = P.inf ? Math.abs(ang - P.em) < 0.8 : Math.abs(ang - 90) < 1.2;
        if (isMax) { g.strokeStyle = MINT; g.lineWidth = 3; g.beginPath(); g.moveTo(CX, CY); g.lineTo(px, py); g.stroke(); }
        earth(g, ex, ey, 8); dot(g, px, py, 6.5, P.col);
        txt(g, P.n, px + 11, py - 9, P.col, 13, 'left', 700, 'rgba(4,6,20,.9)'); txt(g, 'Terre', ex + 11, ey + 20, BLUE, 12, 'left', 700, 'rgba(4,6,20,.9)'); txt(g, 'Soleil', CX + 13, CY + 22, GOLD, 12, 'left', 600, 'rgba(4,6,20,.9)');
        // angle d'élongation à la Terre
        var a1 = Math.atan2(-(CY - ey), CX - ex) , a2 = Math.atan2(py - ey, px - ex), a1s = Math.atan2(CY - ey, CX - ex);
        arcAng(g, ex, ey, 32, a1s, a2, ROSE, 3);
        txt(g, 'orbites circulaires et coplanaires : modèle de Copernic', 238, Hh - 12, 'rgba(255,255,255,.5)', 11, 'center', 400);
        // panneau droit
        var X = 492, w = 394; g.fillStyle = 'rgba(8,12,40,.55)'; panel(g, 484, 0, 416, Hh, 18); g.fill();
        if (P.inf) {
          card(g, X, 14, w, 86, ROSE); txt(g, 'Élongation (angle Soleil-Terre-' + P.n + ')', X + 16, 36, MUT, 13, 'left', 500); txt(g, 'ε = ' + fr(ang, 1) + '°', X + 16, 70, ROSE, 26, 'left', 800); txt(g, 'maximum observé : ' + fr(best, 1) + '°', X + 16, 92, INK, 13, 'left', 600);
          card(g, X, 112, w, 100, GOLD); txt(g, 'ε maximal : visée tangente à l’orbite,', X + 16, 129, MUT, 12, 'left', 500); txt(g, 'triangle rectangle en ' + P.n, X + 16, 145, MUT, 12, 'left', 500);
          txt(g, 'sin ε_{max} = d / d_T  ⇒  d = sin ε_{max} × 1 ua', X + 16, 170, INK, 15, 'left', 600);
          txt(g, 'd = ' + fr(Math.sin(Math.max(best, 0.01) * D2R), 2) + ' ua', X + 16, 198, GOLD, 24, 'left', 800); txt(g, '≈ ' + fr(Math.sin(Math.max(best, 0.01) * D2R) * 149.6, 0) + ' millions de km', X + w - 14, 198, INK, 14, 'right', 600);
          card(g, X, 224, w, 70, MINT); txt(g, 'Valeur actuelle : ' + fr(P.a, 3) + ' ua', X + 16, 250, MINT, 17, 'left', 800); txt(g, 'ε_{max} réel : ' + fr(P.em, 1) + '° (la planète n’a pas une orbite exactement circulaire)', X + 16, 276, MUT, 12, 'left', 500);
          read.innerHTML = 'Copernic mesure l’<b>élongation maximale</b> de ' + P.n + ' (angle entre ' + P.n + ' et le Soleil vus de la Terre). Il en déduit sa distance au Soleil en <b>unités astronomiques</b> : d = sin ε<sub>max</sub> × 1 ua. Déplacez la planète pour trouver le maximum.';
        } else {
          var TP2 = 1 / (1 / TE - 1 / P.S), th = ((ap - ae) % TAU + TAU) % TAU; var dang = Math.min(th, TAU - th) / D2R;
          card(g, X, 14, w, 78, BLUE); txt(g, 'Période synodique observée : ' + fr(P.S, 0) + ' jours', X + 16, 36, MUT, 13, 'left', 500); txt(g, 'T = 1 / (1/T_T − 1/S) = ' + fr(TP2, 0) + ' jours', X + 16, 68, BLUE, 18, 'left', 800);
          card(g, X, 102, w, 80, ROSE); txt(g, 'jour ' + fr(tj % P.S, 0) + ' après l’opposition', X + 16, 124, MUT, 13, 'left', 500); txt(g, 'ε = ' + fr(ang, 1) + '°     θ = ' + fr(dang, 1) + '°', X + 16, 158, ROSE, 22, 'left', 800);
          card(g, X, 194, w, 100, GOLD);
          txt(g, 'À la quadrature (ε = 90°), triangle rectangle en la Terre :', X + 16, 216, MUT, 12, 'left', 500);
          txt(g, 'cos θ = 1 ua / d  ⇒  d = 1 / cos θ', X + 16, 244, INK, 15, 'left', 600);
          var dd = 1 / Math.cos(Math.acos(1 / P.a)); txt(g, isMax ? 'd = 1 / cos ' + fr(dang, 1) + '° = ' + fr(1 / Math.cos(dang * D2R), 2) + ' ua' : 'cherchez ε = 90°', X + 16, 280, isMax ? GOLD : MUT, 22, 'left', 800);
          card(g, X, 306, w, 56, MINT); txt(g, 'Valeur actuelle : ' + fr(P.a, 3) + ' ua', X + 16, 340, MINT, 17, 'left', 800);
          read.innerHTML = 'Pour une planète <b>plus éloignée que la Terre</b>, on connaît la période synodique S (entre deux oppositions), donc sa période de révolution. On repère ensuite la date où la planète est à <b>90° du Soleil</b> (quadrature) : l’angle θ en découle et <b>d = 1 ua / cos θ</b>.';
          // position d'arrivée de θ
          if (isMax) { g.strokeStyle = MINT; g.lineWidth = 2.4; g.beginPath(); g.moveTo(ex, ey); g.lineTo(px, py); g.stroke(); }
        }
      }
    };
  });
})();
