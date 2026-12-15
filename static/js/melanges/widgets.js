/*
 * Présentation « Corps purs et mélanges » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 *
 *   heromel   page de titre : un bécher où s'agitent les entités de deux espèces chimiques
 *   echelle   un verre d'eau : échelle macroscopique (l'espèce chimique eau), puis la loupe et les molécules
 *             (l'entité chimique eau) ; étapes pilotées par les fragments .cpt de la diapo
 *   lait      le lait : une seule phase à l'œil, des gouttelettes de matière grasse au microscope (fragments .cpt)
 *   phases    on mélange de l'eau avec du sirop, de l'huile, du sel ou du sable : une ou plusieurs phases ?
 *   air       composition de l'air : 100 molécules qui s'agitent et un diagramme en anneau
 *   fusion    courbes d'échauffement d'un corps pur (palier) et d'un mélange, avec la fonte du solide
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
    ctx.beginPath(); ctx.moveTo(x - 10, y - 6); ctx.lineTo(x, y); ctx.lineTo(x, y + h - 14); ctx.quadraticCurveTo(x, y + h, x + 14, y + h); ctx.lineTo(x + w - 14, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 14); ctx.lineTo(x + w, y); ctx.stroke();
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
      ctx.fillStyle = 'rgba(95,168,255,.45)';
      ctx.beginPath(); ctx.moveTo(gx + 8, gy + 110); ctx.lineTo(gx + gw - 8, gy + 110); ctx.lineTo(gx + gw - 18, gy + gh - 8); ctx.lineTo(gx + 18, gy + gh - 8); ctx.closePath(); ctx.fill();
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
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(gx + 6, gy + 70); ctx.lineTo(gx + gw - 6, gy + 70); ctx.lineTo(gx + gw - 16, gy + gh - 6); ctx.lineTo(gx + 16, gy + gh - 6); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(230,240,255,.85)'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 12, gy + gh); ctx.lineTo(gx + gw - 12, gy + gh); ctx.lineTo(gx + gw, gy); ctx.stroke();
      ctx.globalAlpha = 1 - k;
      texte(ctx, 'une seule phase visible', 360, 150, '#fff', 22, 'left', 700);
      texte(ctx, '→ homogène à l’œil nu', 360, 182, '#cfd6f5', 18, 'left');
      ctx.globalAlpha = 1;
      if (k > .01) {
        var lx = 500, ly = 160, R = 125 * k, sx = gx + gw / 2, sy = gy + 190;
        ctx.strokeStyle = 'rgba(255,200,74,' + (.5 * k) + ')'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(sx + 8, sy - 8); ctx.lineTo(lx - R * .7, ly - R * .7); ctx.moveTo(sx + 8, sy + 8); ctx.lineTo(lx - R * .7, ly + R * .7); ctx.stroke(); ctx.setLineDash([]);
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
  /* Une ou plusieurs phases ?                                             */
  /* ================================================================= */
  var CAS = {
    sirop: { nom: 'eau + sirop', col: '#57e39a', verdict: 'Le sirop se répartit partout : <b>une seule phase</b>, c’est un <span class="ok">mélange homogène</span>.' },
    huile: { nom: 'eau + huile', col: '#ffd23a', verdict: 'L’huile remonte et forme une couche : <b>deux phases</b> séparées par une frontière, c’est un <span class="ok">mélange hétérogène</span>.' },
    sel: { nom: 'eau + sel', col: '#ffffff', verdict: 'Le sel se dissout : on ne le voit plus, <b>une seule phase</b>, c’est un <span class="ok">mélange homogène</span> (eau salée).' },
    sable: { nom: 'eau + sable', col: '#d9b37a', verdict: 'Le sable tombe au fond : <b>deux phases</b>, c’est un <span class="ok">mélange hétérogène</span>.' }
  };
  SonW.def('phases', {
    build: function (el, I) {
      var s = I.s; s.cas = 'huile';
      el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="w-row">' + Object.keys(CAS).map(function (k) { return btn(CAS[k].nom, '', 'data-c="' + k + '"'); }).join('') + btn('🥄 Agiter', 'go', 'data-a="1"') + '</div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), 700, 330);
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.getAttribute('data-c')) { s.cas = b.getAttribute('data-c'); init(true); }
        else agiter();
      });
      var X0 = 250, X1 = 450, Y0 = 70, Y1 = 300;
      s.geo = { X0: X0, X1: X1, Y0: Y0, Y1: Y1 };
      function init(neuf) {
        $$('[data-c]', el).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-c') === s.cas); });
        s.P = []; s.couche = 0; s.tas = []; s.age = 0; s.dissous = 0;
        for (var i = 0; i < 40; i++) s.tas.push(0);
        var n = s.cas === 'sirop' ? 420 : s.cas === 'huile' ? 70 : s.cas === 'sel' ? 60 : 260;
        for (i = 0; i < n; i++) {
          var p = { x: X0 + 10 + (X1 - X0 - 20) * Math.random(), y: Y0 + 8 + 50 * Math.random(), vx: 0, vy: 0, r: s.cas === 'huile' ? 4 + 6 * Math.random() : s.cas === 'sel' ? 3.5 : s.cas === 'sable' ? 2.6 + Math.random() * 1.5 : 1.6, vie: 1 };
          s.P.push(p);
        }
        if (!neuf) agiter();
      }
      function agiter() {
        s.age = 0;
        if (s.cas === 'huile') {                              // la couche d'huile se brise en gouttelettes
          var nb = Math.round(s.couche * (s.geo.X1 - s.geo.X0) / (Math.PI * 42));
          for (var i = 0; i < nb; i++) s.P.push({ x: s.geo.X0 + 10 + (s.geo.X1 - s.geo.X0 - 20) * Math.random(), y: 0, vx: 0, vy: 0, r: 3 + 5 * Math.random(), vie: 1 });
          s.couche = 0;
        }
        if (s.cas === 'sable') { for (var j = 0; j < s.tas.length; j++) s.tas[j] = 0; }
        s.P.forEach(function (p) { if (p.vie > 0) { p.y = s.geo.Y0 + 10 + (s.geo.Y1 - s.geo.Y0 - 20) * Math.random(); p.x = s.geo.X0 + 10 + (s.geo.X1 - s.geo.X0 - 20) * Math.random(); p.vx = (Math.random() - .5) * 200; p.vy = (Math.random() - .5) * 200; p.pose = false; } });
      }
      s.init = init; init(true);
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, g = s.geo, dt = horloge(s, t), C = CAS[s.cas];
      s.age += dt;
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      var yl = g.Y0;                                           // niveau du liquide
      becher(ctx, g.X0, g.Y0 - 30, g.X1 - g.X0, g.Y1 - g.Y0 + 30, yl, 'rgba(95,168,255,.30)');
      // couche d'huile
      if (s.cas === 'huile' && s.couche > 0) {
        var ep = s.couche;
        ctx.fillStyle = 'rgba(255,210,58,.75)'; ctx.fillRect(g.X0 + 1.5, yl, g.X1 - g.X0 - 3, ep);
        ctx.strokeStyle = 'rgba(255,240,180,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(g.X0, yl + ep); ctx.lineTo(g.X1, yl + ep); ctx.stroke();
      }
      // tas de sable
      if (s.cas === 'sable') {
        ctx.fillStyle = '#c9a36a'; ctx.beginPath(); ctx.moveTo(g.X0 + 2, g.Y1);
        s.tas.forEach(function (hgt, i) { ctx.lineTo(g.X0 + 2 + (i + .5) * (g.X1 - g.X0 - 4) / s.tas.length, g.Y1 - hgt); });
        ctx.lineTo(g.X1 - 2, g.Y1); ctx.closePath(); ctx.fill();
      }
      var dessus = yl + (s.cas === 'huile' ? s.couche : 0);
      s.P.forEach(function (p) {
        if (p.vie <= 0 || p.pose) return;
        var bruit = s.cas === 'sirop' ? 900 : 260;
        p.vx += (Math.random() - .5) * bruit * dt; p.vy += (Math.random() - .5) * bruit * dt;
        if (s.cas === 'huile') p.vy -= (25 + p.r * 9) * dt * 6;          // les gouttes remontent (plus vite si elles sont grosses)
        if (s.cas === 'sable') p.vy += 260 * dt;                          // les grains tombent
        if (s.cas === 'sel') { p.vy += 40 * dt; p.vie -= dt * 0.22; }      // le sel tombe en se dissolvant
        p.vx *= .9; p.vy *= .9; p.x += p.vx * dt; p.y += p.vy * dt;
        p.x = clamp(p.x, g.X0 + 6, g.X1 - 6);
        if (s.cas === 'huile' && p.y < dessus + p.r) { p.vie = 0; s.couche += Math.PI * p.r * p.r / (g.X1 - g.X0); return; }
        if (s.cas === 'sable') {
          var i = clamp(Math.floor((p.x - g.X0) / (g.X1 - g.X0) * s.tas.length), 0, s.tas.length - 1);
          if (p.y > g.Y1 - s.tas[i] - 2) { p.pose = true; s.tas[i] += 1.15; return; }
        }
        p.y = clamp(p.y, yl + 4, g.Y1 - 4);
        if (s.cas === 'sirop') disque(ctx, p.x, p.y, 2.2, C.col, .8);
        else if (s.cas === 'huile') { disque(ctx, p.x, p.y, p.r, 'rgba(255,210,58,.85)'); disque(ctx, p.x - p.r * .3, p.y - p.r * .3, p.r * .3, '#fff', .6); }
        else if (s.cas === 'sel') { ctx.globalAlpha = clamp(p.vie, 0, 1); ctx.fillStyle = '#fff'; ctx.fillRect(p.x - p.r, p.y - p.r, 2 * p.r * p.vie + 1, 2 * p.r * p.vie + 1); ctx.globalAlpha = 1; }
        else disque(ctx, p.x, p.y, p.r, C.col);
      });
      // teinte d'ensemble pour le sirop (homogène à l'œil)
      if (s.cas === 'sirop') { ctx.fillStyle = 'rgba(87,227,154,' + (0.22 * Math.min(1, s.age / 4)) + ')'; ctx.fillRect(g.X0 + 1.5, yl, g.X1 - g.X0 - 3, g.Y1 - yl); }
      // légendes (sans cadre)
      var fini = s.cas === 'sirop' ? s.age > 4 : s.cas === 'huile' ? s.P.every(function (p) { return p.vie <= 0; }) : s.cas === 'sel' ? s.P.every(function (p) { return p.vie <= 0; }) : s.P.every(function (p) { return p.pose; });
      texte(ctx, C.nom, 350, 24, '#fff', 22, 'center', 800);
      if (fini) {
        if (s.cas === 'huile') { texte(ctx, 'huile', g.X1 + 60, yl + s.couche / 2, '#ffd23a', 18, 'left', 700); texte(ctx, 'eau', g.X1 + 60, (yl + g.Y1) / 2 + 20, '#8cc0ff', 18, 'left', 700); fleche(ctx, g.X1 + 55, yl + s.couche / 2, g.X1 + 8, yl + s.couche / 2, '#ffd23a'); fleche(ctx, g.X1 + 55, (yl + g.Y1) / 2 + 20, g.X1 + 8, (yl + g.Y1) / 2 + 20, '#8cc0ff'); }
        if (s.cas === 'sable') { texte(ctx, 'sable', g.X1 + 60, g.Y1 - 14, '#d9b37a', 18, 'left', 700); texte(ctx, 'eau', g.X1 + 60, (yl + g.Y1) / 2 - 20, '#8cc0ff', 18, 'left', 700); }
      }
      var m = fini ? C.verdict : 'On observe…';
      if (m !== s.last) { s.last = m; $('.mw-msg', el).innerHTML = m; }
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
      s.cv = canvas($('.mw-cv', el), 800, 360);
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
      var x0 = 50, y0 = 310, x1 = 560, y1 = 40, u1 = .3, u2 = .7;
      var X = function (u) { return x0 + (x1 - x0) * u; }, Y = function (v) { return y0 - (y0 - y1) * v; };
      // T(u) en unités relatives (0 = départ, 1 = haut du graphe) ; fraction de solide f(u)
      function pur(u) { return u < u1 ? { T: .12 + (.5 - .12) * u / u1, f: 1 } : u < u2 ? { T: .5, f: 1 - (u - u1) / (u2 - u1) } : { T: .5 + (u - u2) * 1.45, f: 0 }; }
      function mel(u) {
        var a = .26, b = .8;                                         // le mélange commence à fondre plus tôt, sur une plage de température
        if (u < a) return { T: .08 + (.36 - .08) * u / a, f: 1 };
        if (u < b) { var q = (u - a) / (b - a); return { T: .36 + .1 * q + .04 * Math.sin(q * Math.PI) * 0, f: 1 - q }; }
        return { T: .46 + (u - b) * 1.6, f: 0 };
      }
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.setLineDash([5, 6]); ctx.lineWidth = 1.4;
      [u1, u2].forEach(function (u) { ctx.beginPath(); ctx.moveTo(X(u), y0); ctx.lineTo(X(u), y1); ctx.stroke(); }); ctx.setLineDash([]);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x0, y1 - 8); ctx.lineTo(x0, y0); ctx.lineTo(x1 + 12, y0); ctx.stroke();
      texte(ctx, 'température', x0 + 8, y1 - 16, '#fff', 18, 'left'); texte(ctx, 'temps', x1 + 6, y0 + 24, '#fff', 18, 'right');
      texte(ctx, 'fusion', X((u1 + u2) / 2), Y(.5) - 30, '#ffd23a', 20, 'center', 700);
      var courbes = s.mode === 'deux' ? [['pur', pur, '#ff7b9a'], ['mel', mel, '#a98bff']] : s.mode === 'pur' ? [['pur', pur, '#ff7b9a']] : [['mel', mel, '#a98bff']];
      courbes.forEach(function (c) {
        ctx.strokeStyle = c[2]; ctx.lineWidth = 3.5; ctx.beginPath();
        for (var k = 0; k <= 200 * s.u; k++) { var u = k / 200, T = c[1](u).T; if (k) ctx.lineTo(X(u), Y(T)); else ctx.moveTo(X(u), Y(T)); }
        ctx.stroke();
        var e = c[1](s.u); ctx.fillStyle = c[2]; ctx.beginPath(); ctx.arc(X(s.u), Y(e.T), 7, 0, 2 * Math.PI); ctx.fill();
        if (s.u > .97) { if (c[0] === 'pur') texte(ctx, 'corps pur', X(.9) - 6, Y(c[1](.97).T), c[2], 18, 'right', 700); else texte(ctx, 'mélange', X(.9) + 10, Y(c[1](.83).T), c[2], 18, 'left', 700); }
      });
      // béchers : le solide fond
      courbes.forEach(function (c, i) {
        var e = c[1](s.u), bx = 650, by = courbes.length === 2 ? 46 + i * 165 : 120, bw = 120, bh = 120;
        becher(ctx, bx, by, bw, bh, by + bh * (1 - .55), 'rgba(95,168,255,.35)');
        var n = Math.round(6 * e.f);
        for (var j = 0; j < n; j++) { var cx = bx + 18 + (j % 3) * 30, cy = by + bh - 22 - Math.floor(j / 3) * 26; ctx.fillStyle = 'rgba(235,245,255,.9)'; rrect(ctx, cx, cy, 24, 20, 5); ctx.fill(); }
        texte(ctx, c[0] === 'pur' ? 'corps pur' : 'mélange', bx + bw / 2, by - 16, c[2], 18, 'center', 700);
      });
      var m = s.u < u1 ? 'On chauffe le solide : sa température augmente.' : s.u < u2 ? (s.mode === 'mel' ? 'Le mélange fond alors que sa température continue d’augmenter.' : s.mode === 'pur' ? 'Pendant la fusion, la température du corps pur reste <b>constante</b> : c’est le palier.' : 'Corps pur : <b>palier</b> à température constante. Mélange : la température <b>monte</b> pendant la fusion, qui commence plus bas.') : 'Tout est liquide : la température augmente de nouveau.';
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
        '<div class="w-row"><label class="mw-sl"><span class="w-lab">index</span><input class="w-range kf-r" type="range" min="50" max="260" step="0.5" value="90" aria-label="Position de l’index"><b class="v kf-v"></b></label></div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), 800, 240);
      var r = $('.kf-r', el);
      r.addEventListener('input', function () { s.idx = +r.value; });
      el.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (!b) return; s.i = +b.getAttribute('data-i'); maj(); });
      function maj() { $$('[data-i]', el).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === s.i); }); }
      maj();
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx; horloge(s, t);
      var x0 = 60, x1 = 740, X = function (T) { return x0 + (x1 - x0) * (T - 50) / 210; };
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      var yb = 140;                                               // dessus du banc
      // banc : dégradé du froid (bleu) au chaud (rouge)
      var g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#3a6fd8'); g.addColorStop(.5, '#c9a43a'); g.addColorStop(1, '#e0443a');
      ctx.fillStyle = g; rrect(ctx, x0 - 10, yb, x1 - x0 + 20, 50, 10); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x0 - 10, yb, x1 - x0 + 20, 8);
      for (var T = 60; T <= 260; T += 20) { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(T), yb + 50); ctx.lineTo(X(T), yb + 60); ctx.stroke(); texte(ctx, String(T), X(T), yb + 76, 'rgba(255,255,255,.85)', 16); }
      texte(ctx, '°C', x1 + 30, yb + 76, 'rgba(255,255,255,.85)', 16);
      // traînée de poudre ; elle fond là où la température dépasse la température de fusion
      var P = SUBST[s.i], Tf = P[1], plage = P[2];
      if (!s.gr) { s.gr = []; for (var n = 0; n < 900; n++) s.gr.push({ x: X(66) + Math.random() * (X(254) - X(66)), h: Math.random(), r: .9 + Math.random() * 1.6, l: .75 + Math.random() * .25 }); }
      function fondu(x) { var Tx = 50 + (x - x0) / (x1 - x0) * 210; return plage ? clamp((Tx - (Tf - plage)) / plage, 0, 1) : (Tx >= Tf ? 1 : 0); }
      // film liquide
      ctx.fillStyle = 'rgba(200,232,255,.85)';
      for (var x = X(66); x <= X(254); x += 2) { var f = fondu(x); if (f > 0) ctx.fillRect(x, yb - 4 * f, 2.2, 4 * f); }
      // grains de poudre, de moins en moins nombreux là où ça fond
      s.gr.forEach(function (q) {
        var f = fondu(q.x); if (q.h < f) return;
        var c = Math.round(255 * q.l); ctx.fillStyle = 'rgb(' + c + ',' + c + ',' + c + ')';
        ctx.beginPath(); ctx.arc(q.x, yb - 2 - q.h * 11 * (1 - f), q.r, 0, 2 * Math.PI); ctx.fill();
      });
      // reflets sur le liquide
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      for (x = X(66); x <= X(254); x += 23) if (fondu(x) > .6) ctx.fillRect(x + 4 * Math.sin(t * 1.3 + x), yb - 3.5, 6, 1.2);
      // index
      var xi = X(s.idx);
      ctx.strokeStyle = '#ffd23a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xi, 78); ctx.lineTo(xi, yb + 52); ctx.stroke();
      ctx.fillStyle = '#ffd23a'; ctx.beginPath(); ctx.moveTo(xi, 82); ctx.lineTo(xi - 10, 64); ctx.lineTo(xi + 10, 64); ctx.closePath(); ctx.fill();
      texte(ctx, fr(s.idx, 1) + ' °C', clamp(xi, 70, 730), 44, '#ffd23a', 22, 'center', 800);
      texte(ctx, 'solide (poudre)', X(66), 112, '#fff', 17, 'left', 600); texte(ctx, 'liquide', X(254), 112, '#cfe6ff', 17, 'right', 600);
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
        d[1].forEach(function (sp) {
          var y = Math.max(haut + 8, base - sp[0] * s.f * (base - haut));
          ctx.fillStyle = sp[1]; ctx.globalAlpha = .9; ctx.beginPath(); ctx.ellipse(x, y, 15, 10, 0, 0, 2 * Math.PI); ctx.fill(); ctx.globalAlpha = 1;
        });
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
