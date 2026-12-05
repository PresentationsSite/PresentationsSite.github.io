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

  /* ====================================================== Phases de la Lune */
  S.register('phases-lune', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var frame = 'soleil', day = 3, playing = true;
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'soleil', label: 'Soleil fixe : cycle des phases' }, { id: 'etoiles', label: 'Étoiles fixes : une révolution' }], { value: 'soleil', color: GOLD, onchange: function (id) { frame = id; day = id === 'soleil' ? day % TSYN : day % 60; sl.set(Math.round(day)); } });
    var bp = UI.btn(ctrl, '⏸ Pause', function () { playing = !playing; bp.textContent = playing ? '⏸ Pause' : '▶ Lecture'; });
    var sl = UI.slider(ctrl, { label: 'date', min: 0, max: 59, step: 0.5, value: day, color: BLUE, w: 4.4, fmt: function (v) { return 'jour ' + fr(v, 1); }, oninput: function (v) { day = v; playing = false; bp.textContent = '▶ Lecture'; } });
    var read = UI.readout(root);
    var CX = 280, CY = 224, R = 138;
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
        phaseDisc(g, 734, 108, 66, theta);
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

  /* ====================================================== Face cachée */
  S.register('face-lune', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g;
    var ratio = 1, a = 0.3, psiA = 0.3 + Math.PI, psiB = 0.3, playing = true;
    function realign() { psiA = a + Math.PI; psiB = a; }
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 0, label: 'La Lune ne tourne pas sur elle-même' }, { id: 1, label: 'Rotation = révolution (réel)' }, { id: 2, label: 'Deux fois plus vite' }], { value: '1', color: GOLD, onchange: function (id) { ratio = +id; sl.set(ratio); realign(); } });
    var bp = UI.btn(ctrl, '⏸ Pause', function () { playing = !playing; bp.textContent = playing ? '⏸ Pause' : '▶ Lecture'; });
    var sl = UI.slider(ctrl, { label: 'tours sur elle-même par révolution', min: 0, max: 2.5, step: 0.05, value: ratio, color: BLUE, w: 4.4, fmt: function (v) { return fr(v, 2); }, oninput: function (v) { ratio = v; } });
    var read = UI.readout(root);
    var CX = 280, CY = 214, R = 128;
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        if (playing) { var da = dt * TAU / 8; a += da; psiA += ratio * da; psiB += ratio * da; }
        g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        g.save(); g.strokeStyle = 'rgba(255,255,255,.3)'; g.setLineDash([6, 6]); g.lineWidth = 1.4; g.beginPath(); g.arc(CX, CY, R, 0, TAU); g.stroke(); g.restore();
        earth(g, CX, CY, 28); txt(g, 'Terre', CX, CY + 48, BLUE, 12, 'center', 700);
        var mx = CX + R * Math.cos(a), my = CY - R * Math.sin(a), mr = 30, dirE = a + Math.PI;
        g.save(); g.fillStyle = '#d9d6c4'; g.shadowColor = 'rgba(255,243,192,.5)'; g.shadowBlur = 12; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.fill(); g.restore();
        g.save(); g.translate(mx, my); g.beginPath(); g.arc(0, 0, mr, 0, TAU); g.clip(); maria(g, mr, .5); g.restore();
        // repères : A (face près de la Terre au départ, rouge) et B (face opposée, bleu)
        function mark(psi, col, lab) {
          var vis = Math.cos(psi - dirE) >= -0.02; // vers la Terre
          var px = mx + mr * Math.cos(psi), py = my - mr * Math.sin(psi);
          g.save(); g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + (mr + 22) * Math.cos(psi), my - (mr + 22) * Math.sin(psi)); g.stroke(); g.restore();
          dot(g, mx + (mr + 22) * Math.cos(psi), my - (mr + 22) * Math.sin(psi), 5, col);
          txt(g, lab, mx + (mr + 36) * Math.cos(psi), my - (mr + 36) * Math.sin(psi) + 4, col, 13, 'center', 800, 'rgba(4,6,20,.9)');
        }
        mark(psiA, ROSE, 'A'); mark(psiB, BLUE, 'B');
        // direction vers la Terre
        arrow(g, mx + (mr + 6) * Math.cos(dirE), my - (mr + 6) * Math.sin(dirE), mx + (mr + 40) * Math.cos(dirE), my - (mr + 40) * Math.sin(dirE), 'rgba(255,255,255,.45)', 1.6, 8);
        txt(g, 'vue de dessus · tailles et distances non respectées', 280, 424, MUT, 11, 'center', 500);
        txt(g, 'A = face tournée vers la Terre au départ  ·  B = face opposée', 280, 24, MUT, 12, 'center', 600);
        // panneau droit : disque vu de la Terre
        var X = 576, w = 316;
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        txt(g, 'la Lune vue depuis la Terre', 734, 24, MUT, 12, 'center', 600);
        var dr = 66, cx = 734, cy = 108;
        g.save(); g.fillStyle = '#d9d6c4'; g.beginPath(); g.arc(cx, cy, dr, 0, TAU); g.fill(); g.translate(cx, cy); g.clip(); maria(g, dr, .55); g.restore();
        function seen(psi, col, lab) {
          var d = psi - dirE, c = Math.cos(d), s = Math.sin(d); // c>0 : face visible
          if (c <= 0) return false;
          var px = cx - dr * s, py = cy; // s>0 : à gauche
          var ang = Math.sin(d);
          dot(g, cx + dr * (-Math.sin(d)) * 1, cy, 9 - 3 * (1 - c), col); txt(g, lab, cx + dr * (-Math.sin(d)), cy - 15, col, 13, 'center', 800, 'rgba(4,6,20,.9)');
          return true;
        }
        var sa = seen(psiA, ROSE, 'A'), sb = seen(psiB, BLUE, 'B');
        card(g, X, 192, w, 64, ROSE); txt(g, 'A : ' + (sa ? 'visible' : 'cachée'), X + 16, 218, ROSE, 18, 'left', 800);
        txt(g, 'face tournée vers la Terre au départ', X + 16, 241, MUT, 12, 'left', 500);
        card(g, X, 266, w, 64, BLUE); txt(g, 'B : ' + (sb ? 'visible' : 'cachée'), X + 16, 292, BLUE, 18, 'left', 800);
        txt(g, 'face opposée', X + 16, 315, MUT, 12, 'left', 500);
        card(g, X, 340, w, 84, GOLD);
        var sync = Math.abs(ratio - 1) < .03;
        txt(g, sync ? 'Rotation synchrone' : ratio < .03 ? 'Pas de rotation propre' : 'Rotation non synchrone', X + 16, 366, GOLD, 15, 'left', 800);
        txt(g, sync ? 'même face toujours visible : A reste au centre' : 'on voit successivement toutes les faces', X + 16, 390, MUT, 12, 'left', 500);
        txt(g, sync ? 'et B n’est jamais vue depuis la Terre' : 'A et B apparaissent tour à tour', X + 16, 410, MUT, 12, 'left', 500);
        read.innerHTML = sync
          ? 'La Lune tourne sur elle-même <b>en exactement une révolution</b> (27,3 j) : elle présente toujours la même face à la Terre. Ce n’est pas un hasard : les <b>marées</b> terrestres ont freiné sa rotation (verrouillage gravitationnel).'
          : ratio < .03
            ? 'Si la Lune ne tournait pas sur elle-même, la direction « A » resterait fixe par rapport aux étoiles : au cours d’une révolution, la Terre verrait <b>toutes les faces</b>.'
            : 'Avec une autre vitesse de rotation, on verrait toutes les faces défiler. Revenez à la rotation <b>synchrone</b> (1 tour par révolution) pour reproduire la Lune réelle.';
      }
    };
  });
})();
