/*
 * Présentation « Corps purs et mélanges » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 *
 *   heromel   page de titre : un bécher où s'agitent les entités de deux espèces chimiques
 *   echelle   un verre d'eau : échelle macroscopique (l'espèce chimique eau), puis la loupe et les molécules
 *             (l'entité chimique eau) ; étapes pilotées par les fragments .cpt de la diapo
 *   lait      le lait : une seule phase à l'œil, des gouttelettes de matière grasse au microscope (fragments .cpt)
 *   air       composition de l'air : 100 molécules qui s'agitent et un diagramme en anneau
 *   fusion    courbes d'échauffement d'un corps pur (palier) et d'un mélange (fusion étalée)
 *   kofler    banc Kofler : la poudre fond là où le banc est assez chaud ; on place l'index sur le front de fusion
 *   rho       masse volumique : balance, éprouvette, calcul de ρ = m / V et identification dans une table
 *   chromato  chromatographie sur couche mince : migration, témoins, et ce qui arrive si on attend trop
 */
(function () {
  'use strict';
  var SonW = window.SonW;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function btn(txt, cls, attrs) { return '<button type="button" class="w-btn ' + (cls || '') + '" ' + (attrs || '') + '>' + txt + '</button>'; }
  function fr(x, d) { return Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function ease(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function canvas(el, w, h) {
    var c = document.createElement('canvas'), r = Math.min(2.5, (window.devicePixelRatio || 1) * 1.5);
    c.width = Math.round(w * r); c.height = Math.round(h * r); c.style.width = w + 'px'; c.style.height = h + 'px';
    el.appendChild(c); var ctx = c.getContext('2d'); ctx.scale(r, r);
    return { c: c, ctx: ctx, w: w, h: h };
  }
  function horloge(s, t) { if (s.tp == null) s.tp = t; var dt = Math.min(.05, Math.max(0, t - s.tp)); s.tp = t; return dt; }
  function texte(ctx, t, x, y, col, taille, al, poids) {
    ctx.fillStyle = col || '#fff'; ctx.font = (poids || 600) + ' ' + (taille || 18) + 'px Outfit, sans-serif'; ctx.textAlign = al || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, x, y);
  }
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function fleche(ctx, ax, ay, bx, by, col, w) {
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    var a = Math.atan2(by - ay, bx - ax);
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 12 * Math.cos(a - .4), by - 12 * Math.sin(a - .4)); ctx.lineTo(bx - 12 * Math.cos(a + .4), by - 12 * Math.sin(a + .4)); ctx.closePath(); ctx.fill();
  }
  function disque(ctx, x, y, r, col, alpha) { ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.globalAlpha = 1; }
  function bille(ctx, x, y, r, col) {
    var g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
    g.addColorStop(0, '#fff'); g.addColorStop(.3, col); g.addColorStop(1, 'rgba(0,0,0,.55)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill();
  }
  /* bécher : contour, liquide jusqu'au niveau yl */
  function becher(ctx, x, y, w, h, yl, liq) {
    if (liq) { ctx.fillStyle = liq; ctx.beginPath(); ctx.moveTo(x, yl); ctx.lineTo(x + w, yl); ctx.lineTo(x + w, y + h - 14); ctx.quadraticCurveTo(x + w, y + h, x + w - 14, y + h); ctx.lineTo(x + 14, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - 14); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = 'rgba(230,240,255,.85)'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x - 10, y - 6); ctx.lineTo(x, y); ctx.lineTo(x, y + h - 14); ctx.quadraticCurveTo(x, y + h, x + 14, y + h); ctx.lineTo(x + w - 14, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 14); ctx.lineTo(x + w, y - 6); ctx.stroke();   // bord droit aussi haut que le bec
  }
  /* liquide dans un verre à parois inclinées (gx, gy, gw, gh), jusqu'au niveau yl : il épouse l'intérieur du verre */
  function liquideVerre(ctx, gx, gy, gw, gh, yl, fond) {
    var e = 2.2, xg = function (y) { return gx + 12 * (y - gy) / gh + e; }, xd = function (y) { return gx + gw - 12 * (y - gy) / gh - e; }, yb = gy + gh - e;
    ctx.fillStyle = fond; ctx.beginPath(); ctx.moveTo(xg(yl), yl); ctx.lineTo(xd(yl), yl); ctx.lineTo(xd(yb), yb); ctx.lineTo(xg(yb), yb); ctx.closePath(); ctx.fill();
  }
  /* molécule d'eau (O rouge, deux H blancs), orientation a */
  function h2o(ctx, x, y, a, k) {
    k = k || 1; var d = 9 * k, b = 0.91;
    bille(ctx, x + d * Math.cos(a + b), y + d * Math.sin(a + b), 5 * k, '#f4f7ff');
    bille(ctx, x + d * Math.cos(a - b), y + d * Math.sin(a - b), 5 * k, '#f4f7ff');
    bille(ctx, x, y, 8 * k, '#ff5f6d');
  }

  /* ================================================================= */
  /* Page de titre                                                         */
  /* ================================================================= */
  SonW.def('heromel', {
    build: function (el, I) {
      var s = I.s; s.cv = canvas(el, 520, 250); s.P = [];
      for (var i = 0; i < 46; i++) s.P.push({ x: 150 + 220 * Math.random(), y: 90 + 130 * Math.random(), vx: 0, vy: 0, k: i % 3 === 0 ? 1 : 0, a: 6.28 * Math.random() });
      s.B = []; for (i = 0; i < 6; i++) s.B.push({ x: 160 + 200 * Math.random(), y: 230 * Math.random(), r: 2 + 3 * Math.random() });
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      becher(ctx, 140, 30, 240, 205, 75, 'rgba(95,168,255,.18)');
      s.P.forEach(function (p) {
        p.vx += (Math.random() - .5) * 900 * dt; p.vy += (Math.random() - .5) * 900 * dt; p.vx *= .9; p.vy *= .9;
        p.x = clamp(p.x + p.vx * dt, 156, 364); p.y = clamp(p.y + p.vy * dt, 88, 222); p.a += dt * (p.k ? 2 : -1.5);
        if (p.k) { bille(ctx, p.x - 5 * Math.cos(p.a), p.y - 5 * Math.sin(p.a), 6, '#ffb84a'); bille(ctx, p.x + 5 * Math.cos(p.a), p.y + 5 * Math.sin(p.a), 6, '#ffb84a'); }
        else h2o(ctx, p.x, p.y, p.a, .7);
      });
      s.B.forEach(function (b) {
        b.y -= dt * (20 + b.r * 8); if (b.y < 80) { b.y = 225; b.x = 160 + 200 * Math.random(); }
        ctx.strokeStyle = 'rgba(200,230,255,.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(b.x + 3 * Math.sin(t * 3 + b.x), b.y, b.r, 0, 6.28); ctx.stroke();
      });
    }
  });

  /* ================================================================= */
  /* Échelles macroscopique et microscopique                               */
  /* ================================================================= */
  SonW.def('echelle', {
    build: function (el, I) {
      var s = I.s; s.cv = canvas(el, 760, 400); s.k = 0; s.M = [];
      for (var i = 0; i < 26; i++) s.M.push({ x: (Math.random() - .5) * 150, y: (Math.random() - .5) * 150, vx: 0, vy: 0, a: 6.28 * Math.random(), w: (Math.random() - .5) * 6 });
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      var sec = el.closest('section'), etat = sec ? $$('.fragment.visible.cpt', sec).length : 0;
      s.k += (Math.min(1, etat) - s.k) * Math.min(1, dt * 3);
      var k = ease(clamp(s.k, 0, 1));
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      // le verre d'eau
      var gx = 150, gy = 40, gw = 190, gh = 320;
      liquideVerre(ctx, gx, gy, gw, gh, gy + 110, 'rgba(95,168,255,.45)');
      ctx.strokeStyle = 'rgba(230,240,255,.85)'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 12, gy + gh); ctx.lineTo(gx + gw - 12, gy + gh); ctx.lineTo(gx + gw, gy); ctx.stroke();
      // macroscopique : l'espèce chimique eau
      fleche(ctx, 470, 95, gx + gw - 22, 175, '#5fd0ff');
      texte(ctx, 'l’espèce chimique eau', 480, 85, '#5fd0ff', 24, 'left', 700);
      if (k > 0.01) {
        // microscopique : la loupe et les molécules
        var lx = gx + gw / 2 + 10, ly = gy + 220, R = 95 * k;
        ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, R, 0, 2 * Math.PI); ctx.clip();
        ctx.fillStyle = 'rgba(20,40,90,.95)'; ctx.fillRect(lx - R, ly - R, 2 * R, 2 * R);
        s.M.forEach(function (m) {
          m.vx += (Math.random() - .5) * 700 * dt; m.vy += (Math.random() - .5) * 700 * dt; m.vx *= .92; m.vy *= .92;
          m.x += m.vx * dt; m.y += m.vy * dt; m.a += m.w * dt;
          if (Math.hypot(m.x, m.y) > 85) { m.x *= .96; m.y *= .96; m.vx *= -.5; m.vy *= -.5; }
          h2o(ctx, lx + m.x * k, ly + m.y * k, m.a, 0.85 * k);
        });
        ctx.restore();
        ctx.strokeStyle = '#8a74ff'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(lx, ly, R, 0, 2 * Math.PI); ctx.stroke();
        ctx.lineCap = 'round'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(lx - R * .72, ly + R * .72); ctx.lineTo(lx - R * 1.45, ly + R * 1.45); ctx.stroke();
        ctx.globalAlpha = k; fleche(ctx, 470, 268, lx + R + 8, ly + 20, '#b69cff'); texte(ctx, 'l’entité chimique eau', 480, 262, '#b69cff', 24, 'left', 700); texte(ctx, '(la molécule d’eau H₂O)', 480, 292, '#cfd6f5', 18, 'left'); ctx.globalAlpha = 1;
      }
    }
  });

  /* ================================================================= */
  /* Le lait : homogène à l'œil, hétérogène au microscope                 */
  /* ================================================================= */
  SonW.def('lait', {
    build: function (el, I) {
      var s = I.s; s.cv = canvas(el, 760, 380); s.k = 0; s.G = [];
      for (var i = 0; i < 60; i++) { var a = 6.28 * Math.random(), r = 88 * Math.sqrt(Math.random()); s.G.push({ x: r * Math.cos(a), y: r * Math.sin(a), vx: 0, vy: 0, r: 3 + Math.pow(Math.random(), 2) * 11 }); }
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      var sec = el.closest('section'), etat = sec ? $$('.fragment.visible.cpt', sec).length : 0;
      s.k += (Math.min(1, etat) - s.k) * Math.min(1, dt * 3);
      var k = ease(clamp(s.k, 0, 1));
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      // verre de lait
      var gx = 60, gy = 40, gw = 180, gh = 300;
      var g = ctx.createLinearGradient(gx, 0, gx + gw, 0); g.addColorStop(0, '#f3efe4'); g.addColorStop(.5, '#fffdf6'); g.addColorStop(1, '#e9e3d4');
      liquideVerre(ctx, gx, gy, gw, gh, gy + 70, g);
      ctx.strokeStyle = 'rgba(230,240,255,.85)'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 12, gy + gh); ctx.lineTo(gx + gw - 12, gy + gh); ctx.lineTo(gx + gw, gy); ctx.stroke();
      ctx.globalAlpha = 1 - k;
      texte(ctx, 'une seule phase visible', 360, 150, '#fff', 22, 'left', 700);
      texte(ctx, '→ homogène à l’œil nu', 360, 182, '#cfd6f5', 18, 'left');
      ctx.globalAlpha = 1;
      if (k > .01) {
        var lx = 500, ly = 160, R = 125 * k, sx = gx + gw / 2, sy = gy + 190;
        ctx.strokeStyle = 'rgba(255,200,74,' + (.5 * k) + ')'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
        // depuis les coins droits du carré, tangentes au cercle de zoom (celle du haut depuis le coin haut, celle du bas depuis le coin bas)
        [[sx + 8, sy - 8, -1], [sx + 8, sy + 8, 1]].forEach(function (P) {
          var dx = P[0] - lx, dy = P[1] - ly, d = Math.hypot(dx, dy); if (d <= R) return;
          var th = Math.atan2(dy, dx), al = Math.acos(R / d), t1 = th + al, t2 = th - al;
          var y1 = ly + R * Math.sin(t1), y2 = ly + R * Math.sin(t2), tt = (P[2] < 0) === (y1 < y2) ? t1 : t2;
          ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.lineTo(lx + R * Math.cos(tt), ly + R * Math.sin(tt)); ctx.stroke();
        });
        ctx.setLineDash([]);
        ctx.strokeStyle = '#ffc84a'; ctx.lineWidth = 2; ctx.strokeRect(sx - 8, sy - 8, 16, 16);
        ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, R, 0, 2 * Math.PI); ctx.clip();
        ctx.fillStyle = '#5b7fb5'; ctx.fillRect(lx - R, ly - R, 2 * R, 2 * R);
        s.G.forEach(function (q) {
          var f = 260 / q.r;
          q.vx += (Math.random() - .5) * f * dt * 10; q.vy += (Math.random() - .5) * f * dt * 10; q.vx *= .9; q.vy *= .9;
          q.x += q.vx * dt; q.y += q.vy * dt;
          var d = Math.hypot(q.x, q.y); if (d > 122 - q.r) { q.x *= (122 - q.r) / d; q.y *= (122 - q.r) / d; q.vx *= -.5; q.vy *= -.5; }
          var x = lx + q.x * k, y = ly + q.y * k, r = q.r * k;
          var gg = ctx.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); gg.addColorStop(0, '#fffbe8'); gg.addColorStop(1, '#f2d98a');
          ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill();
        });
        ctx.restore();
        ctx.strokeStyle = '#ffc84a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(lx, ly, R, 0, 2 * Math.PI); ctx.stroke();
        ctx.globalAlpha = k;
        texte(ctx, 'gouttelettes de matière grasse dans l’eau', lx, 318, '#ffe7a0', 18, 'center', 700);
        texte(ctx, '→ hétérogène au microscope', lx, 350, '#fff', 19, 'center', 800);
        ctx.globalAlpha = 1;
      }
    }
  });

  /* ================================================================= */
  /* Composition de l'air                                                  */
  /* ================================================================= */
  SonW.def('air', {
    build: function (el, I) {
      var s = I.s; s.cv = canvas(el, 900, 360); s.t0 = null; s.M = [];
      for (var i = 0; i < 100; i++) s.M.push({ k: i < 78 ? 'N' : i < 99 ? 'O' : 'A', x: 40 + 300 * Math.random(), y: 40 + 280 * Math.random(), vx: (Math.random() - .5) * 220, vy: (Math.random() - .5) * 220, a: 6.28 * Math.random(), w: (Math.random() - .5) * 8 });
    },
    enter: function (el, I) { I.s.t0 = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      var sec = el.closest('section'), attend = sec && sec.querySelector('.fragment.cpt') && !sec.querySelector('.fragment.cpt.visible');
      if (s.t0 === null || attend) s.t0 = t;
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      // boîte de 100 molécules
      ctx.strokeStyle = 'rgba(230,240,255,.6)'; ctx.lineWidth = 2; rrect(ctx, 30, 30, 320, 300, 18); ctx.stroke();
      var COLM = { N: '#5fa8ff', O: '#ff6f6f', A: '#cfd6f5' };
      s.M.forEach(function (m) {
        m.x += m.vx * dt; m.y += m.vy * dt; m.a += m.w * dt;
        if (m.x < 42 || m.x > 338) m.vx *= -1; if (m.y < 42 || m.y > 318) m.vy *= -1;
        m.x = clamp(m.x, 42, 338); m.y = clamp(m.y, 42, 318);
        if (m.k === 'A') bille(ctx, m.x, m.y, 6, COLM.A);
        else { var c = Math.cos(m.a) * 4.5, sn = Math.sin(m.a) * 4.5; bille(ctx, m.x - c, m.y - sn, 5, COLM[m.k]); bille(ctx, m.x + c, m.y + sn, 5, COLM[m.k]); }
      });
      texte(ctx, '100 molécules d’air', 190, 348, '#cfd6f5', 17);
      // anneau
      var p = ease(Math.min(1, (t - s.t0) / 1.6)), cx = 620, cy = 190, R = 115, r0 = 66, parts = [['N', .78], ['O', .21], ['A', .01]], a = -Math.PI / 2;
      parts.forEach(function (q) {
        var da = q[1] * 2 * Math.PI * p;
        ctx.fillStyle = COLM[q[0]]; ctx.beginPath(); ctx.arc(cx, cy, R, a, a + da); ctx.arc(cx, cy, r0, a + da, a, true); ctx.closePath(); ctx.fill();
        a += da;
      });
      if (p > .98) {
        texte(ctx, '≈ 78 %', cx + R + 18, cy - 12, COLM.N, 24, 'left', 800); texte(ctx, 'diazote N₂', cx + R + 18, cy + 16, COLM.N, 18, 'left', 700);
        texte(ctx, '≈ 21 %', cx - R + 4, cy - R + 8, COLM.O, 24, 'right', 800); texte(ctx, 'dioxygène O₂', cx - R + 4, cy - R + 36, COLM.O, 18, 'right', 700);
        ctx.strokeStyle = COLM.A; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - 3, cy - R - 3); ctx.lineTo(cx + 22, cy - R - 26); ctx.lineTo(cx + 34, cy - R - 26); ctx.stroke();
        texte(ctx, '≈ 1 % autres (argon, CO₂…)', cx + 40, cy - R - 26, COLM.A, 16, 'left', 700);
        texte(ctx, 'en volume', cx, cy, '#fff', 16, 'center', 700);
      }
    }
  });

  /* ================================================================= */
  /* Fusion : corps pur et mélange                                         */
  /* ================================================================= */
  SonW.def('fusion', {
    build: function (el, I) {
      var s = I.s; s.mode = 'deux'; s.u = 0; s.run = true;
      el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="w-row">' + btn('corps pur', '', 'data-m="pur"') + btn('mélange', '', 'data-m="mel"') + btn('les deux', '', 'data-m="deux"') + btn('↺ Rejouer', 'go', 'data-r="1"') + '</div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), 800, 350);
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.getAttribute('data-m')) { s.mode = b.getAttribute('data-m'); s.u = 0; maj(); }
        else s.u = 0;
      });
      function maj() { $$('[data-m]', el).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-m') === s.mode); }); }
      maj();
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      s.u = Math.min(1, s.u + dt / 9);
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      var x0 = 60, y0 = 315, x1 = 740, y1 = 45, u1 = .3, u2 = .7, ma = .26, mb = .8;
      var X = function (u) { return x0 + (x1 - x0) * u; }, Y = function (v) { return y0 - (y0 - y1) * v; };
      // T(u) en unités relatives (0 = départ, 1 = haut du graphe)
      function pur(u) { return u < u1 ? .12 + (.5 - .12) * u / u1 : u < u2 ? .5 : .5 + (u - u2) * 1.45; }
      // mélange : la pente change progressivement (solide → fusion étalée → liquide), on intègre une pente lissée
      if (!s.melT) {
        var sg = function (z) { return 1 / (1 + Math.exp(-z)); }, pente = function (u) { return 1.08 + (.18 - 1.08) * sg((u - ma) / .035) + (1.6 - .18) * sg((u - mb) / .035); };
        s.melT = [.08]; for (var k = 1; k <= 400; k++) { var ua = (k - 1) / 400, ub = k / 400; s.melT.push(s.melT[k - 1] + (pente(ua) + pente(ub)) / 2 / 400); }
      }
      function mel(u) { var q = clamp(u, 0, 1) * 400, k = Math.floor(q), r = q - k; return k >= 400 ? s.melT[400] : s.melT[k] * (1 - r) + s.melT[k + 1] * r; }
      var avecPur = s.mode !== 'mel', za = avecPur ? u1 : ma, zb = avecPur ? u2 : mb;
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.setLineDash([5, 6]); ctx.lineWidth = 1.4;
      [za, zb].forEach(function (u) { ctx.beginPath(); ctx.moveTo(X(u), y0); ctx.lineTo(X(u), y1); ctx.stroke(); }); ctx.setLineDash([]);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x0, y1 - 8); ctx.lineTo(x0, y0); ctx.lineTo(x1 + 12, y0); ctx.stroke();
      texte(ctx, 'température', x0 + 8, y1 - 18, '#fff', 18, 'left'); texte(ctx, 'temps', x1 + 6, y0 + 26, '#fff', 18, 'right');
      texte(ctx, avecPur ? 'fusion du corps pur' : 'fusion du mélange', X((za + zb) / 2), avecPur ? Y(.5) - 30 : Y(mel((ma + mb) / 2)) - 34, '#ffd23a', 20, 'center', 700);
      var courbes = s.mode === 'deux' ? [['pur', pur, '#ff7b9a'], ['mel', mel, '#a98bff']] : s.mode === 'pur' ? [['pur', pur, '#ff7b9a']] : [['mel', mel, '#a98bff']];
      courbes.forEach(function (c) {
        ctx.strokeStyle = c[2]; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath();
        for (var k = 0; k <= 400 * s.u; k++) { var u = k / 400, T = c[1](u); if (k) ctx.lineTo(X(u), Y(T)); else ctx.moveTo(X(u), Y(T)); }
        ctx.stroke();
        ctx.fillStyle = c[2]; ctx.beginPath(); ctx.arc(X(s.u), Y(c[1](s.u)), 7, 0, 2 * Math.PI); ctx.fill();
        if (s.u > .97) { if (c[0] === 'pur') texte(ctx, 'corps pur', X(.9) - 8, Y(c[1](.97)), c[2], 20, 'right', 700); else texte(ctx, 'mélange', X(.9) + 12, Y(c[1](.84)), c[2], 20, 'left', 700); }
      });
      var m;
      if (s.mode === 'pur') m = s.u < u1 ? 'On chauffe le solide : sa température augmente.' : s.u < u2 ? 'Pendant la fusion, la température du corps pur reste <b>constante</b> : c’est le palier.' : 'Tout est liquide : la température augmente de nouveau.';
      else if (s.mode === 'mel') m = s.u < ma ? 'On chauffe le solide : sa température augmente.' : s.u < mb ? 'Le mélange fond alors que sa température <b>continue d’augmenter</b>, plus lentement.' : 'Tout est liquide : la température augmente plus vite.';
      else m = s.u < ma ? 'On chauffe les deux solides : leurs températures augmentent.' : s.u < mb ? 'Corps pur : <b>palier</b> à température constante. Mélange : la température <b>monte</b> pendant la fusion, qui commence plus bas.' : 'Tout est liquide : le corps pur se réchauffe de nouveau, le mélange se réchauffe plus vite.';
      if (m !== s.last) { s.last = m; $('.mw-msg', el).innerHTML = m; }
    }
  });

  /* ================================================================= */
  /* Banc Kofler                                                           */
  /* ================================================================= */
  var SUBST = [['acide benzoïque', 122, 0], ['aspirine', 135, 0], ['paracétamol', 169, 0], ['aspirine impure', 132, 8]];
  SonW.def('kofler', {
    build: function (el, I) {
      var s = I.s; s.i = 1; s.idx = 90;
      el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="w-row">' + SUBST.map(function (p, i) { return btn(p[0], '', 'data-i="' + i + '"'); }).join('') + '</div>' +
        '<div class="w-row"><label class="mw-sl"><span class="w-lab">index</span><input class="w-range kf-r" dir="rtl" type="range" min="50" max="260" step="0.5" value="90" aria-label="Position de l’index"><b class="v kf-v"></b></label></div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), 800, 240);
      var r = $('.kf-r', el);
      r.addEventListener('input', function () { s.idx = +r.value; });
      el.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (!b) return; s.i = +b.getAttribute('data-i'); maj(); });
      function maj() { $$('[data-i]', el).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === s.i); }); }
      maj();
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx; horloge(s, t);
      var x0 = 60, x1 = 740, X = function (T) { return x1 - (x1 - x0) * (T - 50) / 210; };   // le banc est chaud à gauche
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      var yb = 140;                                               // dessus du banc
      // banc : dégradé du chaud (rouge, à gauche) au froid (bleu, à droite)
      var g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#e0443a'); g.addColorStop(.5, '#c9a43a'); g.addColorStop(1, '#3a6fd8');
      ctx.fillStyle = g; rrect(ctx, x0 - 10, yb, x1 - x0 + 20, 50, 10); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x0 - 10, yb, x1 - x0 + 20, 8);
      for (var T = 60; T <= 260; T += 20) { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(T), yb + 50); ctx.lineTo(X(T), yb + 60); ctx.stroke(); texte(ctx, String(T), X(T), yb + 76, 'rgba(255,255,255,.85)', 16); }
      texte(ctx, '°C', x1 + 34, yb + 76, 'rgba(255,255,255,.85)', 16);
      // traînée de poudre ; elle fond là où la température dépasse la température de fusion
      var P = SUBST[s.i], Tf = P[1], plage = P[2];
      if (!s.gr) { s.gr = []; for (var n = 0; n < 900; n++) s.gr.push({ x: X(254) + Math.random() * (X(66) - X(254)), h: Math.random(), r: .9 + Math.random() * 1.6, l: .75 + Math.random() * .25 }); }
      function fondu(x) { var Tx = 50 + (x1 - x) / (x1 - x0) * 210; return plage ? clamp((Tx - (Tf - plage)) / plage, 0, 1) : (Tx >= Tf ? 1 : 0); }
      // film liquide
      ctx.fillStyle = 'rgba(200,232,255,.85)';
      for (var x = X(254); x <= X(66); x += 2) { var f = fondu(x); if (f > 0) ctx.fillRect(x, yb - 4 * f, 2.2, 4 * f); }
      // grains de poudre, de moins en moins nombreux là où ça fond
      s.gr.forEach(function (q) {
        var f = fondu(q.x); if (q.h < f) return;
        var c = Math.round(255 * q.l); ctx.fillStyle = 'rgb(' + c + ',' + c + ',' + c + ')';
        ctx.beginPath(); ctx.arc(q.x, yb - 2 - q.h * 11 * (1 - f), q.r, 0, 2 * Math.PI); ctx.fill();
      });
      // reflets sur le liquide
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      for (x = X(254); x <= X(66); x += 23) if (fondu(x) > .6) ctx.fillRect(x + 4 * Math.sin(t * 1.3 + x), yb - 3.5, 6, 1.2);
      // index
      var xi = X(s.idx);
      ctx.strokeStyle = '#ffd23a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xi, 78); ctx.lineTo(xi, yb + 52); ctx.stroke();
      ctx.fillStyle = '#ffd23a'; ctx.beginPath(); ctx.moveTo(xi, 82); ctx.lineTo(xi - 10, 64); ctx.lineTo(xi + 10, 64); ctx.closePath(); ctx.fill();
      texte(ctx, fr(s.idx, 1) + ' °C', clamp(xi, 70, 730), 44, '#ffd23a', 22, 'center', 800);
      texte(ctx, 'liquide', X(254), 112, '#cfe6ff', 17, 'left', 600); texte(ctx, 'solide (poudre)', X(66), 112, '#fff', 17, 'right', 600);
      $('.kf-v', el).textContent = fr(s.idx, 1) + ' °C';
      var ecart = Math.abs(s.idx - Tf), msg;
      if (plage) msg = 'La poudre fond progressivement entre ' + (Tf - plage) + ' °C et ' + Tf + ' °C : un <b>intervalle de fusion étalé</b> et plus bas que celui de l’aspirine pure (135 °C) : le produit contient des <b>impuretés</b>.';
      else msg = ecart <= 1 ? 'Index sur le front de fusion : <span class="ok">θ<sub>fusion</sub> ≈ ' + Tf + ' °C</span>, à comparer aux tables : <b>' + P[0] + '</b>. Le front est net : corps pur.' : 'Déplacer l’index jusqu’à la limite entre la poudre et le liquide (le front de fusion).';
      if (msg !== s.last) { s.last = msg; $('.mw-msg', el).innerHTML = msg; }
    }
  });

  /* ================================================================= */
  /* Masse volumique : mesurer, calculer, identifier                       */
  /* ================================================================= */
  var LIQ = [['eau', 1.00, '#5fa8ff'], ['éthanol', 0.79, '#d8e6ff'], ['huile d’olive', 0.92, '#ffd23a'], ['glycérol', 1.26, '#c9f0ff']];
  var ECH = [[2, 75], [0, 60], [1, 100], [3, 40]];            // échantillons A, B, C, D : [liquide, volume en mL]
  SonW.def('rho', {
    build: function (el, I) {
      var s = I.s; s.e = 0; s.calc = false;
      el.innerHTML = '<div class="mw"><div class="rho"><div class="mw-cv"></div><div><table class="ref"><tbody>' + LIQ.map(function (l, i) { return '<tr data-l="' + i + '"><td>' + l[0] + '</td><td>' + fr(l[1], 2) + ' g/mL</td></tr>'; }).join('') + '</tbody></table>' +
        '<div class="mw-msg rho-res"></div></div></div><div class="w-row">' + ECH.map(function (e, i) { return btn('échantillon ' + 'ABCD'[i], '', 'data-e="' + i + '"'); }).join('') + btn('ρ = m / V', 'go', 'data-c="1"') + '</div></div>';
      s.cv = canvas($('.mw-cv', el), 520, 330);
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.getAttribute('data-e')) { s.e = +b.getAttribute('data-e'); s.calc = false; s.anim = 0; }
        else s.calc = true;
        maj();
      });
      function maj() {
        $$('[data-e]', el).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-e') === s.e); });
        var E = ECH[s.e], L = LIQ[E[0]], m = L[1] * E[1];
        $$('tr[data-l]', el).forEach(function (tr) { tr.classList.toggle('on', s.calc && +tr.getAttribute('data-l') === E[0]); });
        $('.rho-res', el).innerHTML = s.calc ? 'ρ = m / V<br>= ' + fr(m, 1) + ' g ÷ ' + E[1] + ' mL = <span class="ok">' + fr(L[1], 2) + ' g/mL</span><br>soit ' + fr(L[1] * 1000, 0) + ' kg/m³ :<br>c’est <b>' + L[0] + '</b>.' : 'Lire la masse m et le volume V,<br>puis calculer ρ = m / V.';
      }
      s.anim = 0; maj();
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      s.anim = Math.min(1, (s.anim || 0) + dt * 1.2);
      var E = ECH[s.e], L = LIQ[E[0]], m = L[1] * E[1], k = ease(s.anim);
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      // balance
      ctx.fillStyle = '#2a2f45'; rrect(ctx, 40, 250, 260, 50, 12); ctx.fill();
      ctx.fillStyle = '#b8c6a6'; rrect(ctx, 150, 262, 130, 28, 6); ctx.fill();
      ctx.fillStyle = '#1d2418'; ctx.font = '700 20px "Courier New", monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(fr(m * k, 1) + ' g', 272, 277);
      ctx.fillStyle = '#3b4260'; rrect(ctx, 60, 236, 220, 14, 6); ctx.fill();
      texte(ctx, 'tare faite', 97, 277, '#cfd6f5', 15);
      // éprouvette graduée (posée sur la balance)
      var ex = 140, ew = 60, ey = 40, eh = 196, Vmax = 120, lvl = ey + eh - (E[1] / Vmax) * (eh - 10) * k;
      ctx.fillStyle = L[2]; ctx.globalAlpha = .55; ctx.fillRect(ex + 2, lvl, ew - 4, ey + eh - lvl - 2); ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(230,240,255,.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex, ey + eh); ctx.lineTo(ex + ew, ey + eh); ctx.lineTo(ex + ew, ey); ctx.stroke();
      for (var v = 10; v <= 110; v += 10) { var yv = ey + eh - (v / Vmax) * (eh - 10); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ex + ew - (v % 50 ? 10 : 18), yv); ctx.lineTo(ex + ew, yv); ctx.stroke(); if (v % 20 === 0) texte(ctx, String(v), ex + ew + 18, yv, 'rgba(255,255,255,.75)', 15); }
      texte(ctx, 'mL', ex + ew + 18, ey - 10, 'rgba(255,255,255,.75)', 15);
      // lectures
      texte(ctx, 'échantillon ' + 'ABCD'[s.e], 400, 60, '#fff', 24, 'center', 800);
      texte(ctx, 'm = ' + fr(m, 1) + ' g', 400, 125, '#ffd23a', 28, 'center', 800);
      texte(ctx, 'V = ' + E[1] + ' mL', 400, 175, '#4fe0c0', 28, 'center', 800);
    }
  });

  /* ================================================================= */
  /* Chromatographie sur couche mince                                     */
  /* ================================================================= */
  var MIX = '#a77ce0';                                          // couleur du mélange M (rouge + bleu)
  var DEP = [['M', [[.28, '#ff6f6f'], [.74, '#5fa8ff']]], ['A', [[.28, '#ff6f6f']]], ['B', [[.52, '#ffd23a']]], ['C', [[.74, '#5fa8ff']]]];
  SonW.def('chromato', {
    build: function (el, I) {
      var s = I.s; s.f = 0; s.run = false; s.sortie = false;
      el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="w-row">' + btn('▶ Lancer l’élution', 'go', 'data-g="1"') + btn('Sortir la plaque', '', 'data-s="1"') + btn('↺', '', 'data-z="1"') + '</div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), 640, 380);
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.getAttribute('data-g')) { s.run = true; s.sortie = false; }
        else if (b.getAttribute('data-s')) { s.run = false; s.sortie = true; }
        else { s.f = 0; s.run = false; s.sortie = false; }
      });
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      var px = 150, py = 30, pw = 250, ph = 310, base = py + ph - 40, haut = py + 10;
      if (s.run) s.f += s.f < 1 ? dt * 0.11 * Math.max(.25, 1.1 - s.f * .6) : dt * 0.45;   // le solvant monte de plus en plus lentement ; arrivé en haut, il continue d'entraîner les espèces
      if (s.f > 1 / .28 + .2) s.run = false;
      var front = Math.min(1, s.f), yF = base - front * (base - haut);
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      // cuve et solvant
      if (!s.sortie) {
        ctx.fillStyle = 'rgba(95,168,255,.25)'; ctx.fillRect(px - 30, base + 14, pw + 60, py + ph + 20 - base - 14);
        ctx.strokeStyle = 'rgba(230,240,255,.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px - 30, 10); ctx.lineTo(px - 30, py + ph + 20); ctx.lineTo(px + pw + 30, py + ph + 20); ctx.lineTo(px + pw + 30, 10); ctx.stroke();
      }
      // plaque
      ctx.fillStyle = '#f4f1e6'; ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = 'rgba(95,168,255,.22)'; ctx.fillRect(px, yF, pw, py + ph - yF);
      ctx.strokeStyle = 'rgba(40,60,120,.6)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(px + 8, base); ctx.lineTo(px + pw - 8, base); ctx.stroke(); ctx.setLineDash([]);
      if (s.f > 0) { ctx.strokeStyle = 'rgba(40,60,160,.75)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, yF); ctx.lineTo(px + pw, yF); ctx.stroke(); }
      // taches : elles migrent proportionnellement au front ; si le front est en haut, elles continuent jusqu'en haut
      DEP.forEach(function (d, i) {
        var x = px + 32 + i * (pw - 64) / 3;
        texte(ctx, d[0], x, base + 22, '#1a2240', 20, 'center', 800);
        var ys = d[1].map(function (sp) { return Math.max(haut + 8, base - sp[0] * s.f * (base - haut)); });
        d[1].forEach(function (sp, j) { ctx.fillStyle = sp[1]; ctx.beginPath(); ctx.ellipse(x, ys[j], 15, 10, 0, 0, 2 * Math.PI); ctx.fill(); });
        if (d[1].length === 2 && Math.abs(ys[0] - ys[1]) < 20) {        // zone de superposition : couleur du mélange
          ctx.save(); ctx.beginPath(); ctx.ellipse(x, ys[0], 15, 10, 0, 0, 2 * Math.PI); ctx.clip();
          ctx.fillStyle = MIX; ctx.beginPath(); ctx.ellipse(x, ys[1], 15, 10, 0, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
        }
      });
      fleche(ctx, px + pw + 52, base, px + pw + 6, base, '#cfd6f5', 2); texte(ctx, 'ligne de dépôt', px + pw + 60, base, '#cfd6f5', 18, 'left');
      if (s.f > 0) { fleche(ctx, px + pw + 52, yF, px + pw + 6, yF, '#9cc4ff', 2); texte(ctx, 'front du solvant', px + pw + 60, yF, '#9cc4ff', 18, 'left'); }
      // comparaison des hauteurs une fois la plaque sortie
      if (s.sortie && s.f > .05 && s.f < 1) {
        ctx.strokeStyle = 'rgba(30,40,80,.55)'; ctx.setLineDash([6, 5]); ctx.lineWidth = 1.4;
        [.28, .74].forEach(function (rf) { var y = base - rf * s.f * (base - haut); ctx.beginPath(); ctx.moveTo(px + 10, y); ctx.lineTo(px + pw - 10, y); ctx.stroke(); });
        ctx.setLineDash([]);
      }
      var msg;
      if (s.f === 0) msg = 'Dépôts : le mélange <b>M</b> et trois témoins <b>A</b>, <b>B</b>, <b>C</b>. Lancer l’élution.';
      else if (s.f >= 1) msg = 'Le solvant a atteint le haut de la plaque mais continue d’entraîner les espèces :<br>les taches finissent par s’y entasser, <b>on ne peut plus comparer les hauteurs</b>.<br>Il faut sortir la plaque avant !';
      else if (s.sortie) msg = 'Les taches de M montent aussi haut que <b>A</b> et que <b>C</b> : <span class="ok">M contient A et C</span>, mais pas B.';
      else msg = 'Le solvant monte et entraîne les espèces, chacune à sa propre vitesse…';
      if (msg !== s.last) { s.last = msg; $('.mw-msg', el).innerHTML = msg; }
    }
  });
})();
