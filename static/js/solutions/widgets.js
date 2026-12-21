/*
 * Présentation « Les solutions » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 *
 *   herosol      page de titre : des cristaux bleus tombent dans l'eau et s'y dissolvent
 *   dissolution  à l'échelle des entités : un cristal de sucre (molécules) ou de sel (ions) se disperse dans l'eau
 *   saturation   eau salée : ajouter du sel, évaporer ou ajouter de l'eau ; concentration, saturation, dépôt
 *   protdisso    protocole d'une dissolution, en 5 étapes (fragments .cpt de la diapo)
 *   menisque     lecture du ménisque au trait de jauge (curseur)
 *   protdilu     protocole d'une dilution, en 5 étapes (fragments .cpt de la diapo)
 *   facteur      facteur de dilution : choisir la pipette et la fiole, la masse de soluté se conserve
 *   etalonnage   courbe d'étalonnage : tracer, reporter la mesure, lire (fragments .cpt)
 *   teinte       échelle de teinte : encadrer une concentration (fragments .cpt)
 */
(function () {
  'use strict';
  var SonW = window.SonW;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function btn(txt, cls, attrs) { return '<button type="button" class="w-btn ' + (cls || '') + '" ' + (attrs || '') + '>' + txt + '</button>'; }
  function fr(x, d) { return Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function lisse(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function seg(p, a, b) { return lisse((p - a) / (b - a)); }                 // avancement d'une sous-étape entre a et b
  function hasard(a, b) { return a + (b - a) * Math.random(); }
  function canvas(el, w, h) {
    var c = document.createElement('canvas'), r = Math.min(2.5, (window.devicePixelRatio || 1) * 1.5);
    c.width = Math.round(w * r); c.height = Math.round(h * r); c.style.width = w + 'px'; c.style.height = h + 'px';
    el.appendChild(c); var ctx = c.getContext('2d'); ctx.scale(r, r);
    return { c: c, ctx: ctx, w: w, h: h };
  }
  function horloge(s, t) { if (s.tp == null) s.tp = t; var dt = clamp(t - s.tp, 0, .05); s.tp = t; return dt; }
  function etape(el) { var sec = el.closest('section'); return sec ? $$('.fragment.visible.cpt', sec).length : 0; }
  function message(el, s, m) { if (m !== s.last) { s.last = m; $('.mw-msg', el).innerHTML = m; } }

  /* ------------------------------------------------------------------ dessin */
  function texte(ctx, t, x, y, col, taille, al, poids) {
    ctx.fillStyle = col || '#fff'; ctx.font = (poids || 600) + ' ' + Math.round((taille || 18) * 1.1) + 'px Outfit, sans-serif'; ctx.textAlign = al || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, x, y);
  }
  /* texte avec un indice : base + indice + suite */
  function indice(ctx, base, ind, suite, x, y, col, taille, al, poids) {
    var T = Math.round(taille * 1.1), p = poids || 600, f = p + ' ' + T + 'px Outfit, sans-serif', fi = p + ' ' + Math.round(T * .7) + 'px Outfit, sans-serif';
    ctx.font = f; var a = ctx.measureText(base).width, c = ctx.measureText(suite).width; ctx.font = fi; var b = ctx.measureText(ind).width + 1;
    x -= al === 'right' ? a + b + c : al === 'center' ? (a + b + c) / 2 : 0;
    ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = f; ctx.fillText(base, x, y); ctx.fillText(suite, x + a + b, y); ctx.font = fi; ctx.fillText(ind, x + a + 1, y + T * .28);
  }
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function ligne(ctx, ax, ay, bx, by, col, w, tirets) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; if (tirets) ctx.setLineDash(tirets); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); ctx.restore(); }
  function fleche(ctx, ax, ay, bx, by, col, w) {
    var a = Math.atan2(by - ay, bx - ax);
    ligne(ctx, ax, ay, bx - 6 * Math.cos(a), by - 6 * Math.sin(a), col, w || 2.2);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 12 * Math.cos(a - .4), by - 12 * Math.sin(a - .4)); ctx.lineTo(bx - 12 * Math.cos(a + .4), by - 12 * Math.sin(a + .4)); ctx.closePath(); ctx.fill();
  }
  function disque(ctx, x, y, r, col, alpha) { ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.globalAlpha = 1; }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  var VERRE = 'rgba(225,238,255,.88)', EAU = [95, 168, 255];
  var ORANGE = [255, 150, 50], MAGENTA = [235, 50, 140], BLEUC = [40, 120, 255];

  /* bécher : (x, y) coin haut gauche, liquide (couleurs empilées) jusqu'à yl */
  function becher(ctx, x, y, w, h, yl, cols) {
    function fond() { ctx.beginPath(); ctx.moveTo(x, yl); ctx.lineTo(x + w, yl); ctx.lineTo(x + w, y + h - 14); ctx.quadraticCurveTo(x + w, y + h, x + w - 14, y + h); ctx.lineTo(x + 14, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - 14); ctx.closePath(); }
    (cols || []).forEach(function (c) { fond(); ctx.fillStyle = c; ctx.fill(); });
    ctx.strokeStyle = VERRE; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 10, y - 6); ctx.lineTo(x, y + 4); ctx.lineTo(x, y + h - 14); ctx.quadraticCurveTo(x, y + h, x + 14, y + h); ctx.lineTo(x + w - 14, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 14); ctx.lineTo(x + w, y - 6); ctx.stroke();
  }

  /* ------------------------------------------------------------------ fiole jaugée
     Repère local : base en y = 0, vers le haut en y négatif, axe en x = 0. Trait de jauge en y = TRAIT.
     Le niveau du liquide est calculé pour que le volume soit conservé quelle que soit l'inclinaison
     (points intérieurs pondérés, triés selon la verticale). */
  var TRAIT = -182, HAUT = -232;
  var CORPS = 'M -36 0 Q -62 0 -62 -26 C -62 -70 -9 -88 -9 -132 L -9 -232 L 9 -232 L 9 -132 C 9 -88 62 -70 62 -26 Q 62 0 36 0 Z';
  var F = null;
  function preparerFiole(ctx) {
    if (F) return F;
    var P = new Path2D(CORPS), pts = [], tot = 0;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (var y = -231; y < 0; y += 2) for (var x = -61; x < 62; x += 3) if (ctx.isPointInPath(P, x, y)) { var w = Math.abs(x) + 1; pts.push([x, y, w]); tot += w; }
    ctx.restore();
    F = { P: P, pts: pts, tot: tot };
    F.sous = function (yn) { var q = 0; pts.forEach(function (p) { if (p[1] > yn) q += p[2]; }); return q / tot; };   // volume sous la hauteur yn
    F.jauge = F.sous(TRAIT); F.moitie = F.sous(-58);
    return F;
  }
  /* hauteur de la surface (comptée depuis le centre de rotation, vers le bas) pour un volume q et un angle a */
  function surface(q, a) {
    if (Math.abs(a) < 1e-3) {                                                    // fiole droite : interpolation régulière
      var lo = -232, hi = 0; for (var i = 0; i < 18; i++) { var m = (lo + hi) / 2; if (F.sous(m) < q) hi = m; else lo = m; }
      return (lo + hi) / 2 - HAUT / 2;
    }
    var s = Math.sin(a), c = Math.cos(a), l = F.pts.map(function (p) { return [p[0] * s + (p[1] - HAUT / 2) * c, p[2]]; });
    l.sort(function (u, v) { return v[0] - u[0]; });
    var acc = 0; for (var j = 0; j < l.length; j++) { acc += l[j][1]; if (acc >= q * F.tot) return l[j][0]; }
    return l[l.length - 1][0];
  }
  /* o : x, y (milieu de la base, fiole droite), k (échelle), a (angle), q (volume), col, bas, haut (opacités du soluté en bas et
     en haut du liquide), bouchon, grains (0 à 1), jaugeCol */
  function fiole(ctx, o) {
    preparerFiole(ctx);
    var k = o.k, a = o.a || 0, cy = o.y + HAUT / 2 * k;
    ctx.save(); ctx.translate(o.x, cy); ctx.rotate(a); ctx.scale(k, k); ctx.translate(0, -HAUT / 2);
    // liquide : on découpe la forme, puis on remplit horizontalement sous la surface
    if (o.q > 0.0005) {
      var ys = surface(o.q, a);
      ctx.save(); ctx.clip(F.P); ctx.translate(0, HAUT / 2); ctx.rotate(-a);
      ctx.fillStyle = rgba(EAU, .34); ctx.fillRect(-160, ys, 320, 340);
      if (o.col) {
        var g = ctx.createLinearGradient(0, ys, 0, Math.max(ys + 10, 116));
        g.addColorStop(0, rgba(o.col, o.haut)); g.addColorStop(1, rgba(o.col, o.bas)); ctx.fillStyle = g; ctx.fillRect(-160, ys, 320, 340);
      }
      ctx.strokeStyle = 'rgba(220,240,255,.8)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-160, ys); ctx.lineTo(160, ys); ctx.stroke();
      ctx.restore();
    }
    if (o.grains > 0) {
      ctx.save(); ctx.clip(F.P); var n = Math.round(90 * o.grains);
      for (var i = 0; i < n; i++) { var u = Math.sin(i * 12.9898) * 43758.5453, v = Math.sin(i * 78.233) * 12543.123; u -= Math.floor(u); v -= Math.floor(v); var gx = (u - .5) * 74; ctx.fillStyle = i % 3 ? '#ff9f3f' : '#ffc37a'; ctx.beginPath(); ctx.arc(gx, -3 - v * 13 * (1 - Math.abs(gx) / 48), 2.3, 0, 6.3); ctx.fill(); }
      ctx.restore();
    }
    ctx.strokeStyle = VERRE; ctx.lineWidth = 2.4 / k * 1.1; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(F.P);
    ctx.lineWidth = 3.4 / k; ctx.beginPath(); ctx.moveTo(-13, HAUT); ctx.lineTo(13, HAUT); ctx.stroke();
    ctx.strokeStyle = o.jaugeCol || '#fff'; ctx.lineWidth = 2.2 / k; ctx.beginPath(); ctx.moveTo(-11, TRAIT); ctx.lineTo(11, TRAIT); ctx.stroke();
    if (o.bouchon) { ctx.fillStyle = '#2fae98'; rrect(ctx, -10, HAUT - 12, 20, 13, 3); ctx.fill(); ctx.fillStyle = '#23897a'; ctx.fillRect(-7, HAUT, 14, 8); }
    ctx.restore();
  }

  /* pissette d'eau distillée : le bec est en (x, y) ; jet jusqu'à yj si jet > 0 */
  function pissette(ctx, x, y, jet, yj, t) {
    ctx.save();
    if (jet) { ctx.strokeStyle = 'rgba(130,200,255,.95)'; ctx.lineWidth = jet === 2 ? 2.6 : 3.4; ctx.lineCap = 'round'; if (jet === 2) { ctx.setLineDash([3, 22]); ctx.lineDashOffset = -t * 110; } ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x, yj); ctx.stroke(); ctx.setLineDash([]); }
    ctx.strokeStyle = 'rgba(235,242,255,.9)'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x - 4, y - 26, x - 26, y - 34, x - 62, y + 2); ctx.stroke();      // tube
    ctx.translate(x - 62, y + 2); ctx.rotate(.72);
    ctx.fillStyle = '#e9f1ff'; rrect(ctx, -17, -2, 34, 17, 4); ctx.fill();                                                  // capuchon
    ctx.beginPath(); ctx.moveTo(-15, 15); ctx.lineTo(15, 15); ctx.quadraticCurveTo(34, 26, 34, 46); ctx.lineTo(34, 128); ctx.quadraticCurveTo(34, 138, 24, 138); ctx.lineTo(-24, 138); ctx.quadraticCurveTo(-34, 138, -34, 128); ctx.lineTo(-34, 46); ctx.quadraticCurveTo(-34, 26, -15, 15); ctx.closePath();
    ctx.fillStyle = 'rgba(220,235,255,.12)'; ctx.fill();
    ctx.save(); ctx.clip(); ctx.rotate(-.72); ctx.fillStyle = 'rgba(95,168,255,.5)'; ctx.fillRect(-200, 62, 400, 300); ctx.restore();
    ctx.strokeStyle = VERRE; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.restore();
  }

  /* pipette jaugée + poire à pipeter : pointe en (x, y), échelle k, remplissage f (0 à 1 = trait de jauge) */
  var PIP = 'M -2 0 L 2 0 L 4 -16 L 4 -66 Q 12 -74 12 -86 L 12 -146 Q 12 -158 4 -166 L 4 -250 L -4 -250 L -4 -166 Q -12 -158 -12 -146 L -12 -86 Q -12 -74 -4 -66 L -4 -16 Z';
  function pipette(ctx, x, y, k, f, col, alpha) {
    var P = new Path2D(PIP);
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(220,235,255,.10)'; ctx.fill(P);
    if (f > 0) { ctx.save(); ctx.clip(P); var h = 205 * f; ctx.fillStyle = rgba(EAU, .3); ctx.fillRect(-20, -h, 40, h); ctx.fillStyle = rgba(col, alpha); ctx.fillRect(-20, -h, 40, h); ctx.restore(); }
    ctx.strokeStyle = VERRE; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke(P);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-7, -205); ctx.lineTo(7, -205); ctx.stroke();
    ctx.fillStyle = '#e5483a'; rrect(ctx, -6, -262, 12, 16, 3); ctx.fill(); ctx.beginPath(); ctx.arc(0, -278, 19, 0, 6.3); ctx.fill(); rrect(ctx, -5, -306, 10, 14, 3); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(-6, -284, 6, 0, 6.3); ctx.fill();
    ctx.restore();
  }

  /* zoom sur le col d'une fiole : cx axe, yt trait de jauge, dn = (niveau du bas du ménisque) − (trait), positif au-dessus */
  function zoomCol(ctx, cx, yt, w, h, dn, col, alpha) {
    var x0 = cx - w / 2, x1 = cx + w / 2, y0 = yt - h / 2, y1 = yt + h / 2, m = w * .17, yb = yt - dn;
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
    ctx.fillStyle = 'rgba(220,235,255,.06)'; ctx.fillRect(x0, y0, w, h);
    function liq() { ctx.beginPath(); ctx.moveTo(x0, yb - m); ctx.bezierCurveTo(x0 + w * .10, yb - m * .15, x0 + w * .28, yb, cx, yb); ctx.bezierCurveTo(x1 - w * .28, yb, x1 - w * .10, yb - m * .15, x1, yb - m); ctx.lineTo(x1, y1 + 4); ctx.lineTo(x0, y1 + 4); ctx.closePath(); }
    liq(); ctx.fillStyle = rgba(EAU, .42); ctx.fill(); if (col) { ctx.fillStyle = rgba(col, alpha); ctx.fill(); }
    ctx.strokeStyle = 'rgba(235,246,255,.95)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x0, yb - m); ctx.bezierCurveTo(x0 + w * .10, yb - m * .15, x0 + w * .28, yb, cx, yb); ctx.bezierCurveTo(x1 - w * .28, yb, x1 - w * .10, yb - m * .15, x1, yb - m); ctx.stroke();
    ctx.restore();
    ligne(ctx, x0, y0, x0, y1, VERRE, 3); ligne(ctx, x1, y0, x1, y1, VERRE, 3);
    ligne(ctx, x0 - 7, yt, x1 + 7, yt, '#ffd23a', 2.4);
  }
  /* œil de profil, qui regarde vers la gauche */
  function oeil(ctx, x, y, k) {
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = '#f4f6ff'; ctx.beginPath(); ctx.moveTo(34, 0); ctx.quadraticCurveTo(12, -5, 0, -20); ctx.quadraticCurveTo(-9, 0, 0, 20); ctx.quadraticCurveTo(12, 5, 34, 0); ctx.fill();
    ctx.fillStyle = '#3f9d5a'; ctx.beginPath(); ctx.ellipse(-1.5, 0, 3.6, 9, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#0b0d1a'; ctx.beginPath(); ctx.ellipse(-3, 0, 2, 4.6, 0, 0, 6.3); ctx.fill();
    ctx.restore();
  }
  /* encart « ménisque au trait de jauge » à droite des protocoles */
  function encart(ctx, x, y, dn, col, alpha, lien) {
    ctx.fillStyle = 'rgba(12,16,44,.92)'; rrect(ctx, x, y, 210, 170, 16); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 1.5; ctx.stroke();
    if (lien) ligne(ctx, lien[0], lien[1], x, y + 80, 'rgba(255,255,255,.55)', 1.6, [5, 5]);
    zoomCol(ctx, x + 60, y + 80, 58, 128, dn, col, alpha); ligne(ctx, x + 100, y + 80, x + 150, y + 80, '#ffd23a', 1.6, [4, 5]); oeil(ctx, x + 162, y + 80, 1);
    texte(ctx, 'trait de jauge', x + 148, y + 40, '#ffd23a', 14, 'center', 600);
  }

  /* ================================================================= */
  /* Page de titre                                                         */
  /* ================================================================= */
  SonW.def('herosol', {
    build: function (el, I) {
      var s = I.s; s.cv = canvas(el, 520, 250); s.C = []; s.D = []; s.suiv = 0;
      for (var i = 0; i < 90; i++) s.D.push({ x: hasard(152, 368), y: hasard(90, 226), vx: 0, vy: 0, vie: hasard(4, 26) });
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      s.suiv -= dt; if (s.suiv <= 0 && s.C.length < 4) { s.suiv = hasard(2, 3.6); s.C.push({ x: hasard(190, 330), y: 4, r: hasard(10, 14), a: hasard(0, 6), w: hasard(-1, 1), v: 0 }); }
      ctx.clearRect(0, 0, 520, 250);
      becher(ctx, 140, 34, 240, 206, 80, [rgba(EAU, .2), rgba(BLEUC, clamp(s.D.length / 380, 0, .4))]);
      s.D.forEach(function (d) {
        d.vx += hasard(-240, 240) * dt; d.vy += hasard(-240, 240) * dt; d.vx *= .985; d.vy *= .985; d.vie -= dt;
        d.x += d.vx * dt; d.y += d.vy * dt; if (d.x < 146 || d.x > 374) d.vx *= -1; if (d.y < 86 || d.y > 234) d.vy *= -1;
        d.x = clamp(d.x, 146, 374); d.y = clamp(d.y, 86, 234);
        disque(ctx, d.x, d.y, 2.6, '#6fb0ff', clamp(d.vie / 3, 0, .95));
      });
      s.D = s.D.filter(function (d) { return d.vie > 0; });
      s.C.forEach(function (c) {
        var dedans = c.y > 80; c.v += dt * (dedans ? 60 : 420); c.v = Math.min(c.v, dedans ? 34 : 260); c.y = Math.min(c.y + c.v * dt, 238 - c.r); c.a += c.w * dt;
        if (dedans) { c.r -= dt * 1.5; if (Math.random() < dt * 9) s.D.push({ x: c.x + hasard(-c.r, c.r), y: c.y + hasard(-c.r, c.r), vx: hasard(-16, 16), vy: hasard(-22, 6), vie: hasard(14, 28) }); }
        var r = Math.max(c.r, 0); ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.a);
        [['#2f7bff', 0], ['#5b9bff', 1], ['#1b57d6', 2]].forEach(function (f) { ctx.fillStyle = f[0]; ctx.beginPath(); ctx.moveTo(0, 0); for (var j = 0; j <= 2; j++) { var an = (f[1] * 2 + j) * Math.PI / 3 - Math.PI / 6; ctx.lineTo(r * Math.cos(an), r * Math.sin(an)); } ctx.closePath(); ctx.fill(); });
        ctx.restore();
      });
      s.C = s.C.filter(function (c) { return c.r > 1; });
    }
  });

  /* ================================================================= */
  /* Dissolution à l'échelle des entités                                   */
  /* ================================================================= */
  /* sphères pré-dessinées (lumière en haut à gauche) : rendu doux et animation fluide */
  var SPH = {};
  function sphere(ctx, x, y, r, clair, moyen, sombre) {
    var cle = moyen + r, c = SPH[cle];
    if (!c) {
      var q = 4, m = 2; c = SPH[cle] = document.createElement('canvas'); c.width = c.height = Math.ceil((r + m) * 2 * q); c.d = r + m;
      var k = c.getContext('2d'); k.scale(q, q); k.translate(r + m, r + m);
      var g = k.createRadialGradient(-r * .38, -r * .42, r * .05, 0, 0, r); g.addColorStop(0, clair); g.addColorStop(.45, moyen); g.addColorStop(1, sombre);
      k.fillStyle = g; k.beginPath(); k.arc(0, 0, r, 0, 6.3); k.fill();
      k.fillStyle = 'rgba(255,255,255,.5)'; k.beginPath(); k.ellipse(-r * .36, -r * .45, r * .26, r * .16, -.6, 0, 6.3); k.fill();
    }
    ctx.drawImage(c, x - c.d, y - c.d, 2 * c.d, 2 * c.d);
  }
  function h2o(ctx, x, y, a) {                                                    // les deux H sont du côté de l'angle a, l'oxygène à l'opposé
    var d = 6.4, b = .91, cx = x - 2 * Math.cos(a), cy = y - 2 * Math.sin(a);
    sphere(ctx, cx + d * Math.cos(a + b), cy + d * Math.sin(a + b), 3.4, '#ffffff', '#dfe8fb', '#8c9cc4'); sphere(ctx, cx + d * Math.cos(a - b), cy + d * Math.sin(a - b), 3.4, '#ffffff', '#dfe8fb', '#8c9cc4');
    sphere(ctx, cx, cy, 5.4, '#ffb3b3', '#ef5a66', '#8f1f33');
  }
  var RAYON = { na: 7.5, cl: 11, suc: 13 };
  function entite(ctx, k, x, y, a) {
    if (k === 'suc') {                                                            // saccharose : deux cycles accolés (6 et 5 sommets)
      ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.lineJoin = 'round';
      [[-7.4, 6, 7.2, 0], [7.4, 5, 6.6, Math.PI]].forEach(function (c) {
        var g = ctx.createLinearGradient(0, -8, 0, 8); g.addColorStop(0, '#ffe08a'); g.addColorStop(1, '#d99a1e');
        ctx.beginPath(); for (var i = 0; i < c[1]; i++) { var an = 2 * Math.PI * i / c[1] + c[3]; ctx.lineTo(c[0] + c[2] * Math.cos(an), c[2] * Math.sin(an)); } ctx.closePath();
        ctx.fillStyle = g; ctx.strokeStyle = '#fff3c9'; ctx.lineWidth = 1.5; ctx.fill(); ctx.stroke();
      });
      ctx.restore(); return;
    }
    if (k === 'na') sphere(ctx, x, y, RAYON.na, '#efe2ff', '#a87bf5', '#4a2596'); else sphere(ctx, x, y, RAYON.cl, '#d6ffe6', '#45c47d', '#12633c');
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.9; ctx.lineCap = 'round'; var u = k === 'na' ? 3 : 4;
    ctx.beginPath(); ctx.moveTo(x - u, y); ctx.lineTo(x + u, y); if (k === 'na') { ctx.moveTo(x, y - u); ctx.lineTo(x, y + u); } ctx.stroke();
  }
  SonW.def('dissolution', {
    build: function (el, I) {
      var s = I.s, LX = 820, LY = 350, YS = 46; s.k = 'sel'; s.geo = [LX, LY, YS];
      el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="w-row">' + btn('sel (ions)', '', 'data-k="sel"') + btn('sucre (molécules)', '', 'data-k="suc"') + btn('Dissoudre', 'go', 'data-d="1"') + '</div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), LX, LY);
      function boite() { return s.k === 'sel' ? { nx: 13, ny: 5, dx: 18.6, dy: 18.6, h: 11 } : { nx: 8, ny: 5, dx: 31.5, dy: 16.5, h: 8.5 }; }
      function init() {
        var B = boite(), sel = s.k === 'sel'; s.P = []; s.go = false; s.t = 0; s.age = 0;
        $$('[data-k]', el).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-k') === s.k); });
        for (var j = 0; j < B.ny; j++) for (var i = 0; i < B.nx; i++) s.P.push({ k: sel ? ((i + j) % 2 ? 'na' : 'cl') : 'suc', x: LX / 2 + (i - (B.nx - 1) / 2) * B.dx, y: LY - 6 - B.h - j * B.dy, a: 0, w: 0, vx: 0, vy: 0, fixe: true, i: i, j: j });
        s.reste = s.P.length;
        var lx = (B.nx * B.dx) / 2 + 22, hy = LY - B.ny * B.dy - 26; s.B = [LX / 2 - lx, LX / 2 + lx, hy];
      }
      init();
      // eau : une molécule par case d'une grille irrégulière, hors du cristal
      s.W = []; for (var gx = 0; gx < 22; gx++) for (var gy = 0; gy < 8; gy++) { var x = 20 + gx * 37.1 + hasard(-9, 9), y = YS + 18 + gy * 38 + hasard(-9, 9); if (x > s.B[0] && x < s.B[1] && y > s.B[2]) continue; s.W.push({ x: x, y: y, a: hasard(0, 6.3), w: 0, vx: 0, vy: 0 }); }
      el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.getAttribute('data-k')) { s.k = b.getAttribute('data-k'); init(); } else { if (s.reste === 0) init(); s.go = true; } });
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t), LX = s.geo[0], LY = s.geo[1], YS = s.geo[2], i, j, dx, dy, d, f;
      s.age += dt;
      if (s.go && s.reste > 0 && s.age > .8) {                                    // une entité du bord du cristal se détache
        s.t -= dt; if (s.t <= 0) {
          s.t = s.k === 'sel' ? .14 : .22;
          // jamais sous une autre : le cristal se dissout par le haut et par les côtés
          var fx = s.P.filter(function (p) { return p.fixe; }), min = 99, prem = null;
          fx.forEach(function (p) { var v = Math.random() * .9; fx.forEach(function (q) { if (Math.abs(q.i - p.i) + Math.abs(q.j - p.j) === 1) v += q.j > p.j ? 4 : 1; }); if (p.j === 0) v++; if (v < min) { min = v; prem = p; } });
          prem.fixe = false; prem.vx = hasard(-30, 30) + (prem.x - LX / 2) * .25; prem.vy = hasard(-70, -35); prem.w = hasard(-1.2, 1.2); s.reste--;
        }
      }
      var L = s.P.filter(function (p) { return !p.fixe; }), W = s.W;
      // eau – eau : répartition régulière
      for (i = 0; i < W.length; i++) for (j = i + 1; j < W.length; j++) { dx = W[j].x - W[i].x; dy = W[j].y - W[i].y; if (Math.abs(dx) > 52 || Math.abs(dy) > 52) continue; d = Math.hypot(dx, dy) || 1; if (d < 52) { f = (52 - d) * 5 * dt / d; W[i].vx -= f * dx; W[i].vy -= f * dy; W[j].vx += f * dx; W[j].vy += f * dy; } }
      W.forEach(function (m) {
        var libre = s.age > 1 || !(m.x > s.B[0] && m.x < s.B[1] && m.y > s.B[2]), cible = null, dc = 46;
        if (!libre) {                                                             // un nouveau cristal arrive : l'eau s'écarte vers le bord le plus proche
          var g = m.x - s.B[0], dr = s.B[1] - m.x, h = m.y - s.B[2]; if (h < g && h < dr) m.vy -= 1500 * dt; else m.vx += (g < dr ? -1500 : 1500) * dt; return;
        }
        s.P.forEach(function (p) {                                                // l'eau contourne le soluté et entoure les entités libres
          var ex = m.x - p.x, ey = m.y - p.y, R = RAYON[p.k] + 11; if (Math.abs(ex) > 46 || Math.abs(ey) > 46) return;
          var e = Math.hypot(ex, ey) || 1, q = e < R ? (R - e) * 95 : !p.fixe && e < R + 20 ? -(e - R) * 12 : 0;
          m.vx += q * dt * ex / e; m.vy += q * dt * ey / e; if (e - R < dc && p.k !== 'suc') { dc = e - R; cible = p; }
        });
        if (cible && dc < 16) {                                                   // oxygène tourné vers Na⁺, hydrogènes vers Cl⁻
          var an = Math.atan2(cible.y - m.y, cible.x - m.x) + (cible.k === 'na' ? Math.PI : 0), da = Math.atan2(Math.sin(an - m.a), Math.cos(an - m.a)); m.w += da * 26 * dt;
        }
      });
      // les entités dissoutes s'écartent du cristal et les unes des autres : elles se répartissent dans toute la solution
      L.forEach(function (p) { s.P.forEach(function (q) { if (q === p) return; var ex = p.x - q.x, ey = p.y - q.y, R = q.fixe ? RAYON[p.k] + RAYON[q.k] + 5 : 78; if (Math.abs(ex) > R || Math.abs(ey) > R) return; var e = Math.hypot(ex, ey) || 1; if (e < R) { var h = (R - e) * (q.fixe ? 14 : 1.5) * dt / e; p.vx += h * ex; p.vy += h * ey; } }); });
      function bouge(p, bruit, frein, r) {
        var am = Math.exp(-frein * dt); p.vx = (p.vx + hasard(-bruit, bruit) * Math.sqrt(dt)) * am; p.vy = (p.vy + hasard(-bruit, bruit) * Math.sqrt(dt)) * am; p.w = (p.w + hasard(-3, 3) * Math.sqrt(dt)) * Math.exp(-2.2 * dt);
        p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt;
        if (p.x < r || p.x > LX - r) { p.vx *= -.6; p.x = clamp(p.x, r, LX - r); } if (p.y < YS + r || p.y > LY - r) { p.vy *= -.6; p.y = clamp(p.y, YS + r, LY - r); }
      }
      W.forEach(function (m) { bouge(m, 62, 2.4, 12); }); L.forEach(function (p) { bouge(p, 50, 1.6, 18); });

      /* ---- dessin ---- */
      ctx.clearRect(0, 0, LX, LY); ctx.save(); rrect(ctx, 0, 0, LX, LY, 21); ctx.clip();
      var g = ctx.createLinearGradient(0, YS, 0, LY); g.addColorStop(0, 'rgba(78,150,235,.34)'); g.addColorStop(1, 'rgba(24,56,130,.42)');
      ctx.beginPath(); ctx.moveTo(0, LY); for (i = 0; i <= LX; i += 20) ctx.lineTo(i, YS + 1.8 * Math.sin(i * .021 + t * 1.3) + 1.1 * Math.sin(i * .05 - t * .9)); ctx.lineTo(LX, LY); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); for (i = 0; i <= LX; i += 20) ctx.lineTo(i, YS + 1.8 * Math.sin(i * .021 + t * 1.3) + 1.1 * Math.sin(i * .05 - t * .9)); ctx.strokeStyle = 'rgba(190,224,255,.75)'; ctx.lineWidth = 2; ctx.stroke();
      if (s.reste) { var hl = ctx.createRadialGradient(LX / 2, LY - 20, 10, LX / 2, LY - 20, 230); hl.addColorStop(0, s.k === 'sel' ? 'rgba(150,200,255,.20)' : 'rgba(255,214,120,.18)'); hl.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = s.reste / s.P.length; ctx.fillStyle = hl; ctx.fillRect(0, YS, LX, LY); ctx.globalAlpha = 1; }
      ctx.globalAlpha = .82; W.forEach(function (m) { h2o(ctx, m.x, m.y, m.a); }); ctx.globalAlpha = seg(s.age, .4, .95);
      s.P.forEach(function (p) { if (p.fixe) entite(ctx, p.k, p.x + .5 * Math.sin(t * 9 + p.i * 2.1 + p.j), p.y + .5 * Math.cos(t * 8 + p.i + p.j * 1.7), 0); });
      L.forEach(function (p) { entite(ctx, p.k, p.x, p.y, p.a); }); ctx.globalAlpha = 1; ctx.restore();
      // légende, au-dessus de l'eau
      var sel = s.k === 'sel'; h2o(ctx, 28, 21, 1.57); texte(ctx, 'eau H₂O', 44, 22, '#cfe2ff', 15, 'left', 600);
      if (sel) { entite(ctx, 'na', 156, 22, 0); texte(ctx, 'ion Na⁺', 170, 22, '#cdb4ff', 15, 'left', 600); entite(ctx, 'cl', 262, 22, 0); texte(ctx, 'ion Cl⁻', 279, 22, '#86ecb0', 15, 'left', 600); }
      else { entite(ctx, 'suc', 164, 22, 0); texte(ctx, 'molécule de saccharose', 186, 22, '#ffd98a', 15, 'left', 600); }
      message(el, s, s.reste === 0 ? (sel ? 'Les ions <b>Na⁺</b> et <b>Cl⁻</b> sont dispersés parmi les molécules d’eau : <span class="ok">le sel est dissous</span>.' : 'Les molécules de <b>saccharose</b>, intactes, sont dispersées parmi les molécules d’eau : <span class="ok">le sucre est dissous</span>.')
        : s.go ? (sel ? 'Les molécules d’eau arrachent les ions du cristal, un à un, et les entourent…' : 'Les molécules d’eau séparent les molécules de saccharose et les entourent…')
        : (sel ? 'Cristal de sel : un empilement régulier d’ions <b>Na⁺</b> et <b>Cl⁻</b>.' : 'Cristal de sucre : un empilement de <b>molécules de saccharose</b>.'));
    }
  });

  /* ================================================================= */
  /* Concentration et saturation : eau salée                               */
  /* ================================================================= */
  var CMAX = 320;                                                                 // g/L, sel dans l'eau à 20 °C
  SonW.def('saturation', {
    build: function (el, I) {
      var s = I.s; el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="w-row">' + btn('+ 20 g de sel', 'go', 'data-a="sel"') + btn('évaporer 0,1 L d’eau', '', 'data-a="evap"') + btn('ajouter 0,1 L d’eau', '', 'data-a="eau"') + btn('↺', '', 'data-a="zero" aria-label="Recommencer"') + '</div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), 840, 340);
      function zero() { s.m = 40; s.V = .5; s.Va = .5; s.Ca = 80; s.geste = ''; s.G = []; for (var i = 0; i < 40; i++) s.G.push({ x: hasard(118, 342), y: hasard(195, 308), vx: 0, vy: 0 }); }
      zero();
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; var a = b.getAttribute('data-a'), av = Math.min(s.m / s.V, CMAX);
        if (a === 'zero') return zero();
        if (a === 'sel') s.m = Math.min(300, s.m + 20); if (a === 'evap') s.V = Math.max(.2, +(s.V - .1).toFixed(1)); if (a === 'eau') s.V = Math.min(1, +(s.V + .1).toFixed(1));
        s.geste = a; s.av = av;
      });
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t), X0 = 110, X1 = 350, YB = 318, H = 262;
      s.Va += (s.V - s.Va) * Math.min(1, dt * 2.6);
      var diss = Math.min(s.m, CMAX * s.V), C = diss / s.V, depot = s.m - diss, yl = YB - H * s.Va; s.Ca += (C - s.Ca) * Math.min(1, dt * 3.5);
      ctx.clearRect(0, 0, 840, 340);
      becher(ctx, X0, YB - 288, X1 - X0, 288, yl, [rgba(EAU, .28)]);
      if (s.geste === 'evap' && Math.abs(s.Va - s.V) > .006) for (var v = 0; v < 6; v++) { var xv = X0 + 26 + v * 38, ph = (t * .9 + v * .37) % 1; ctx.strokeStyle = 'rgba(220,235,255,' + .55 * (1 - ph) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); for (var u = 0; u <= 10; u++) ctx.lineTo(xv + 5 * Math.sin(u * .8 + t * 5), yl - 6 - ph * 28 - u * 2.4); ctx.stroke(); }
      // un point = 1 g de sel dissous : on en ajoute ou on en retire pour coller à la masse dissoute
      var n = Math.round(diss);
      while (s.G.length < n) s.G.push({ x: hasard(X0 + 10, X1 - 10), y: s.geste === 'sel' ? hasard(yl + 4, yl + 26) : YB - 12, vx: 0, vy: s.geste === 'sel' ? hasard(20, 90) : hasard(-60, -10) });
      if (s.G.length > n) s.G.length = n;
      s.G.forEach(function (p) { p.vx += hasard(-520, 520) * dt; p.vy += hasard(-520, 520) * dt; p.vx *= .985; p.vy *= .985; p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < X0 + 6 || p.x > X1 - 6) p.vx *= -1; if (p.y > YB - 8) p.vy = -Math.abs(p.vy); if (p.y < yl + 6) p.vy = Math.abs(p.vy); p.x = clamp(p.x, X0 + 6, X1 - 6); p.y = clamp(p.y, yl + 5, YB - 7); disque(ctx, p.x, p.y, 2.7, '#ffe46d', .95); });
      if (depot > .5) { var hd = Math.min(46, 7 + depot * .34); ctx.fillStyle = '#f3f5ff'; ctx.beginPath(); ctx.moveTo(X0 + 22, YB - 2); ctx.quadraticCurveTo((X0 + X1) / 2, YB - 2 - 2 * hd, X1 - 22, YB - 2); ctx.closePath(); ctx.fill(); texte(ctx, 'dépôt : ' + fr(depot, 0) + ' g', X1 + 14, YB - 14, '#fff', 17, 'left', 700); fleche(ctx, X1 + 10, YB - 14, X1 - 40, YB - 11, '#fff', 1.8); }
      texte(ctx, 'V = ' + fr(s.V, 1) + ' L', X0 - 14, yl + 2, '#8cc8ff', 18, 'right', 700);
      // jauge de concentration
      var gx = 730, gy0 = 306, gh = 250, Y = function (c) { return gy0 - gh * c / 380; }, sat = depot > .5 || C >= CMAX - .5;
      ctx.fillStyle = 'rgba(255,255,255,.08)'; rrect(ctx, gx, gy0 - gh, 34, gh, 10); ctx.fill();
      ctx.save(); rrect(ctx, gx, gy0 - gh, 34, gh, 10); ctx.clip(); var g = ctx.createLinearGradient(0, gy0, 0, gy0 - gh); g.addColorStop(0, '#ffe46d'); g.addColorStop(1, '#ff6a4e'); ctx.fillStyle = g; ctx.fillRect(gx, Y(s.Ca), 34, gy0 - Y(s.Ca)); ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 1.5; rrect(ctx, gx, gy0 - gh, 34, gh, 10); ctx.stroke();
      ligne(ctx, gx - 12, Y(CMAX), gx + 46, Y(CMAX), '#ff8596', 2.6, [6, 5]); indice(ctx, 'C', 'max', ' = 320 g/L', gx - 18, Y(CMAX), '#ff8596', 17, 'right', 700);
      indice(ctx, 'C', 'm', '', gx + 17, gy0 - gh - 18, '#fff', 18, 'center', 700);
      // calcul
      texte(ctx, 'sel dissous : ' + fr(diss, 0) + ' g', 420, 140, '#ffe46d', 20, 'left', 700);
      indice(ctx, 'C', 'm', ' = ' + fr(diss, 0) + ' g ÷ ' + fr(s.V, 1) + ' L', 420, 178, '#cfd6f5', 19, 'left', 600);
      texte(ctx, '= ' + fr(C, 0) + ' g/L', 455, 212, sat ? '#ff8596' : '#fff', 26, 'left', 800);
      texte(ctx, '● 1 point = 1 g de sel', 230, 330, '#c9cfec', 15, 'center');
      var m;
      if (sat && depot > .5) m = 'Solution <span class="ko">saturée</span> : le sel en trop ne se dissout plus, il se dépose. La concentration reste égale à C<sub>max</sub>.';
      else if (sat) m = 'La solution est tout juste <span class="ko">saturée</span>.';
      else if (s.geste === 'sel') m = 'Plus de soluté dans le même volume : la concentration <b>augmente</b>.';
      else if (s.geste === 'evap') m = 'Autant de soluté dans moins de solvant : la concentration <b>augmente</b>.';
      else if (s.geste === 'eau') m = 'Autant de soluté dans plus de solvant : la concentration <b>diminue</b>.';
      else m = 'Un point représente 1 g de sel dissous : plus les points sont serrés, plus la solution est concentrée.';
      message(el, s, m);
    }
  });

  /* ================================================================= */
  /* Protocoles : structure commune                                        */
  /* ================================================================= */
  function protocole(nom, titres, durees, dessins) {
    SonW.def(nom, {
      build: function (el, I) {
        var s = I.s; s.p = 0;
        el.innerHTML = '<div class="mw"><div class="mw-titre"></div><div class="mw-cv"></div><div class="w-row">' + titres.map(function (x, i) { return btn(i + 1, '', 'data-n="' + i + '" aria-label="Étape ' + (i + 1) + '"'); }).join('') + btn('↺ Revoir l’étape', 'go', 'data-r="1"') + '</div></div>';
        s.cv = canvas($('.mw-cv', el), 860, 400); preparerFiole(s.cv.ctx);
        el.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          if (b.getAttribute('data-r')) { s.p = 0; return; }
          // les étapes suivent les fragments de la diapo : on se place sur le bon fragment
          var n = +b.getAttribute('data-n'); if (window.Reveal && Reveal.navigateFragment) Reveal.navigateFragment(n - 1);
        });
      },
      enter: function (el, I) { I.s.p = 0; I.s.vu = null; },
      tick: function (el, I, t) {
        var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t), n = Math.min(titres.length - 1, etape(el));
        if (n !== s.vu) { s.vu = n; s.p = 0; $('.mw-titre', el).innerHTML = '<span class="n">' + (n + 1) + '</span>' + titres[n]; $$('[data-n]', el).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-n') === n); }); }
        s.p = Math.min(1, s.p + dt / durees[n]);
        ctx.clearRect(0, 0, 860, 400); dessins[n](ctx, s.p, t);
      }
    });
  }
  function sol(ctx) { ligne(ctx, 60, 386, 800, 386, 'rgba(255,255,255,.22)', 2); }
  var FX = 400, FY = 384, FK = 1.42;                                              // fiole des protocoles

  /* étapes communes : remplir à moitié puis agiter ; compléter au trait ; retourner */
  function moitieAgiter(col, q0, bas0, bas1, grains) {
    return function (ctx, p, t) {
      var r = seg(p, 0, .38), q = q0 + (F.moitie - q0) * r, ag = clamp((p - .5) / .5, 0, 1), dis = seg(p, .5, .95);
      var amp = ag > 0 && ag < 1 ? Math.min(1, ag * 6, (1 - ag) * 6) : 0, a = .34 * amp * Math.sin(ag * 26);
      var agite = p > .5;
      if (!agite) sol(ctx);
      fiole(ctx, { x: FX, y: FY - (agite ? 14 * amp : 0), k: FK, a: a, q: q, col: col, bas: bas0 + (bas1 - bas0) * dis, haut: bas1 * dis + (grains ? 0 : bas0 * .3 * (1 - dis)), bouchon: p > .44, grains: grains ? 1 - dis : 0 });
      if (p < .42) pissette(ctx, FX, 44 - 60 * seg(p, .38, .42), r < 1 ? 1 : 0, FY + (HAUT / 2 + surface(q, 0)) * FK, t);
      if (amp > .1) { ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 2.5; [-1, 1].forEach(function (u) { [130, 146].forEach(function (R) { ctx.beginPath(); ctx.arc(FX, 220, R, u > 0 ? .55 : Math.PI - .95, u > 0 ? .95 : Math.PI - .55); ctx.stroke(); }); }); }
      if (p > .44) { texte(ctx, 'agiter', 600, 200, '#cfd6f5', 19, 'left', 700); if (grains) { texte(ctx, 'jusqu’à dissolution', 600, 226, '#cfd6f5', 17, 'left', 600); texte(ctx, 'complète', 600, 250, '#cfd6f5', 17, 'left', 600); } }
      else texte(ctx, 'eau distillée', 170, 210, '#8cc8ff', 18, 'center', 600);
    };
  }
  function completer(col, bas, haut) {
    return function (ctx, p, t) {
      var a = seg(p, 0, .55), b = clamp((p - .55) / .38, 0, 1), q = p < .55 ? F.moitie + (F.sous(-160) - F.moitie) * a : F.sous(-160) + (F.jauge - F.sous(-160)) * b;
      sol(ctx);
      fiole(ctx, { x: FX, y: FY, k: FK, q: q, col: col, bas: bas, haut: haut, jaugeCol: '#ffd23a' });
      var ys = surface(q, 0); pissette(ctx, FX, 44, p < .55 ? 1 : p < .93 ? 2 : 0, FY + (HAUT / 2 + ys) * FK, t);
      encart(ctx, 610, 60, -58 + 58 * clamp((p - .5) / .43, 0, 1), col, haut, [FX + 20, FY + TRAIT * FK]);
      texte(ctx, p >= .93 ? 'ménisque au bon niveau' : p > .55 ? 'finir goutte à goutte' : 'eau distillée', 715, 262, p >= .93 ? '#4cf09a' : '#cfd6f5', 17, 'center', 700);
    };
  }
  function retourner(col, bas, haut, fin) {
    return function (ctx, p) {
      var tr = clamp((p - .12) / .76, 0, 1), a = 0, h = seg(p, .15, .85);
      if (tr > 0 && tr < 1) { var c = tr * 3, f = c - Math.floor(c); a = 2.75 * Math.pow(Math.sin(Math.PI * f), 2) * (Math.floor(c) % 2 ? -1 : 1); }
      sol(ctx);
      var dy = a !== 0 ? 6 : 0;
      fiole(ctx, { x: FX, y: 384 - dy - 14 * Math.min(1, Math.abs(a)), k: 1.36, a: a, q: F.jauge, col: col, bas: bas + (fin - bas) * h, haut: haut + (fin - haut) * h, bouchon: true });
      texte(ctx, p < .88 ? 'retourner plusieurs fois' : 'solution prête !', 600, 200, p < .88 ? '#cfd6f5' : '#4cf09a', 19, 'left', 700);
    };
  }

  /* ================================================================= */
  /* Protocole d'une dissolution                                           */
  /* ================================================================= */
  function sabot(ctx, x, y, a, poudre) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.fillStyle = '#f7f8ff'; ctx.beginPath(); ctx.moveTo(-46, -20); ctx.lineTo(46, -20); ctx.lineTo(66, -12); ctx.lineTo(66, -5); ctx.lineTo(44, -2); ctx.quadraticCurveTo(38, 8, 26, 8); ctx.lineTo(-30, 8); ctx.quadraticCurveTo(-44, 6, -46, -20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#cfd6ea'; ctx.beginPath(); ctx.ellipse(0, -20, 46, 5, 0, 0, 6.3); ctx.fill();
    if (poudre > 0) { ctx.fillStyle = '#ff9f3f'; ctx.beginPath(); ctx.ellipse(0, -20, 30 * Math.sqrt(poudre), 15 * poudre, 0, Math.PI, 0); ctx.fill(); }
    ctx.restore();
  }
  function peser(ctx, p, t) {
    var pose = seg(p, 0, .14), tare = p > .30, pou = clamp((p - .42) / .45, 0, 1), xb = 400;
    sol(ctx);
    // balance
    ctx.fillStyle = '#4a5272'; rrect(ctx, xb - 120, 304, 240, 78, 14); ctx.fill(); ctx.fillStyle = '#c4cbe0'; rrect(ctx, xb - 100, 288, 200, 12, 5); ctx.fill(); ctx.fillStyle = '#7d86a8'; ctx.fillRect(xb - 18, 298, 36, 8);
    ctx.fillStyle = '#b8c6a6'; rrect(ctx, xb - 4, 322, 106, 42, 7); ctx.fill();
    var m = tare ? 5 * pou : p > .14 ? 2.3 : 0;
    ctx.fillStyle = '#1d2418'; ctx.font = '700 26px "Courier New", monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(fr(m, 1) + ' g', xb + 95, 344);
    var app = p > .25 && p < .34; ctx.fillStyle = app ? '#ffd23a' : '#8c96bb'; rrect(ctx, xb - 104, 326, 76, 34, 9); ctx.fill(); texte(ctx, 'TARE', xb - 66, 344, app ? '#1d1600' : '#10142c', 17, 'center', 800);
    sabot(ctx, xb, 280 - 90 * (1 - pose), 0, pou);
    // spatule et grains
    if (p > .36 && p < .93) {
      var vib = Math.sin(t * 16) * 2, sx = xb + 34 + 60 * (1 - seg(p, .36, .42)) + 60 * seg(p, .88, .93), sy = 190 + vib;
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(-.5); ctx.fillStyle = '#cfd6e6'; rrect(ctx, 0, -5, 170, 9, 4); ctx.fill(); ctx.beginPath(); ctx.ellipse(-4, 0, 26, 11, 0, 0, 6.3); ctx.fill(); if (pou < 1) { ctx.fillStyle = '#ff9f3f'; ctx.beginPath(); ctx.ellipse(-4, -3, 19 * (1 - .5 * pou), 8 * (1 - .4 * pou), 0, 0, 6.3); ctx.fill(); } ctx.restore();
      if (pou > 0 && pou < 1) for (var i = 0; i < 9; i++) { var f = (t * 1.7 + i * .113) % 1; disque(ctx, xb + 8 + 9 * Math.sin(i * 5), 206 + 54 * f * f, 2.4, '#ffb765'); }
    }
    texte(ctx, 'sabot de pesée', xb - 150, 262, '#cfd6f5', 17, 'right', 600); fleche(ctx, xb - 144, 262, xb - 54, 270, '#cfd6f5', 1.8);
    texte(ctx, p < .25 ? 'poser le sabot' : p < .38 ? 'faire la tare : 0,0 g' : p < .9 ? 'ajouter le soluté' : 'masse atteinte', 610, 344, p >= .25 && p < .38 ? '#ffd23a' : p >= .9 ? '#4cf09a' : '#cfd6f5', 19, 'left', 700);
  }
  function verser(ctx, p, t) {
    var vide = seg(p, .08, .42), rin = clamp((p - .5) / .42, 0, 1), k = 1.02, yh = FY + HAUT * k;       // yh : haut du col
    var on = p > .5 && p < .92, q = .05 * rin;
    sol(ctx);
    if (on) ligne(ctx, FX, yh - 6, FX, q > .002 ? FY + (HAUT / 2 + surface(q, 0)) * k : FY - 4, 'rgba(130,200,255,.95)', 3);
    fiole(ctx, { x: FX, y: FY, k: k, q: q, col: ORANGE, bas: .25 * rin, haut: .1 * rin, grains: vide });
    // le sabot, incliné, a son bec dans le col
    ctx.save(); ctx.translate(FX - 2, yh + 6); ctx.rotate(.95); sabot(ctx, -64, 9, 0, .85 * (1 - vide)); ctx.restore();
    if (vide > 0 && vide < 1) for (var i = 0; i < 14; i++) { var f = (t * 1.3 + i / 14) % 1; disque(ctx, FX + 4 * Math.sin(i * 7), yh + 8 + (FY - yh - 18) * f * f, 2.6, '#ffb765'); }
    if (p > .46 && p < .97) {                                                     // l'eau rince le sabot puis tombe dans la fiole
      if (on) { ctx.strokeStyle = 'rgba(130,200,255,.95)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(FX - 58, 54); ctx.quadraticCurveTo(FX - 56, 84, FX - 2, yh - 2); ctx.stroke(); }
      pissette(ctx, FX - 58, 52, 0, 0, t);
    }
    texte(ctx, p < .46 ? 'verser tout le soluté' : 'rincer le sabot : l’eau de', 520, 210, p < .46 ? '#cfd6f5' : '#8cc8ff', 18, 'left', 700);
    if (p >= .46) texte(ctx, 'rinçage va dans la fiole', 520, 236, '#8cc8ff', 18, 'left', 700);
  }
  protocole('protdisso',
    ['Faire la tare, puis peser le soluté', 'Verser le soluté dans la fiole et rincer le sabot', 'Ajouter de l’eau jusqu’à la moitié, boucher et agiter', 'Compléter jusqu’au trait de jauge', 'Boucher et retourner pour homogénéiser'],
    [9, 8, 9, 8, 8],
    [peser, verser, moitieAgiter(ORANGE, .05, .25, .62, true), completer(ORANGE, .58, .16), retourner(ORANGE, .58, .16, .38)]);

  /* ================================================================= */
  /* Ménisque                                                              */
  /* ================================================================= */
  SonW.def('menisque', {
    build: function (el, I) {
      var s = I.s; s.d = -70; s.da = -70;
      el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="w-row"><label class="mw-sl"><span class="w-lab">niveau de l’eau</span><input class="w-range mn-r" type="range" min="-70" max="50" step="1" value="-70" aria-label="Niveau de l’eau dans le col de la fiole"></label></div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), 760, 300);
      $('.mn-r', el).addEventListener('input', function () { s.d = +this.value; });
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t), ok = Math.abs(s.d) <= 2; s.da += (s.d - s.da) * Math.min(1, dt * 12);
      ctx.clearRect(0, 0, 760, 300);
      zoomCol(ctx, 300, 160, 130, 256, s.da, null, 0);
      ligne(ctx, 380, 160, 560, 160, ok ? '#4cf09a' : '#ffd23a', 2, [7, 7]); oeil(ctx, 584, 160, 1.7);
      texte(ctx, 'trait de jauge', 222, 160, '#ffd23a', 19, 'right', 700);
      texte(ctx, 'regarder à la hauteur du trait', 560, 226, '#cfd6f5', 17, 'center', 600);
      if (Math.abs(s.da) > 16 || ok) { var y = 160 - s.da; texte(ctx, 'bas du ménisque', 222, clamp(y + (ok ? 30 : 0), 24, 280), '#8cc8ff', 17, 'right', 700); if (!ok) fleche(ctx, 230, y, 292, y, '#8cc8ff', 1.8); }
      message(el, s, ok ? '<span class="ok">Le bas du ménisque affleure le trait de jauge : le volume est le bon.</span>' : s.d > 2 ? '<span class="ko">Trop d’eau</span> : le bas du ménisque dépasse le trait, il faut tout recommencer !' : s.d > -30 ? '<span class="ko">Pas encore</span> : ce sont les bords du liquide qui touchent le trait, pas le bas du ménisque.' : 'Le niveau est trop bas : continuer à ajouter de l’eau distillée.');
    }
  });

  /* ================================================================= */
  /* Protocole d'une dilution                                              */
  /* ================================================================= */
  function prelever(ctx, p) {
    var f = seg(p, .18, .8), xb = 400, desc = seg(p, 0, .14);
    sol(ctx);
    pipette(ctx, xb, 366 - 40 * (1 - desc), 1.1, f, MAGENTA, .72);
    becher(ctx, xb - 78, 262, 156, 122, 298 + 8 * f, [rgba(EAU, .16), rgba(MAGENTA, .62)]);
    texte(ctx, 'solution mère', xb + 100, 340, '#ff8fc4', 19, 'left', 700);
    texte(ctx, 'poire à pipeter', xb + 90, 62, '#ff8a7a', 18, 'left', 600); fleche(ctx, xb + 84, 62, xb + 28, 62, '#ff8a7a', 1.8);
    texte(ctx, 'trait de jauge', xb + 90, 141, '#ffd23a', 18, 'left', 700); fleche(ctx, xb + 84, 141, xb + 14, 141, '#ffd23a', 1.8);
    texte(ctx, 'pipette jaugée', xb - 96, 220, '#cfd6f5', 18, 'right', 600); fleche(ctx, xb - 90, 220, xb - 20, 232, '#cfd6f5', 1.8);
  }
  function vider(ctx, p) {
    var f = 1 - seg(p, .12, .88), xb = 400, k = .7, yh = 384 + HAUT * k, yp = yh + 2, q = .16 * (1 - f);      // yh : ouverture de la fiole ; yp : pointe de la pipette
    sol(ctx);
    if (f > .01 && f < .99) ligne(ctx, xb, yp, xb, 384 + (HAUT / 2 + surface(Math.max(q, .002), 0)) * k, rgba(MAGENTA, .85), 2.6);
    fiole(ctx, { x: xb, y: 384, k: k, q: q, col: MAGENTA, bas: .66, haut: .66 });
    pipette(ctx, xb, yp, .7, f, MAGENTA, .72);
    texte(ctx, 'pipette jaugée', xb - 70, 120, '#cfd6f5', 18, 'right', 600); fleche(ctx, xb - 64, 120, xb - 14, 128, '#cfd6f5', 1.8);
    texte(ctx, 'la pointe reste à', xb + 76, yh - 22, '#ffd23a', 18, 'left', 700); texte(ctx, 'l’ouverture de la fiole', xb + 76, yh + 3, '#ffd23a', 18, 'left', 700); fleche(ctx, xb + 70, yh - 10, xb + 14, yh, '#ffd23a', 2);
    texte(ctx, 'fiole jaugée', xb + 90, 336, '#cfd6f5', 18, 'left', 600); fleche(ctx, xb + 84, 336, xb + 47, 346, '#cfd6f5', 1.8);
  }
  protocole('protdilu',
    ['Prélever la solution mère avec la pipette jaugée', 'Verser le prélèvement dans la fiole jaugée', 'Ajouter de l’eau jusqu’à la moitié, boucher et agiter', 'Compléter jusqu’au trait de jauge', 'Boucher et retourner pour homogénéiser'],
    [7, 6, 9, 8, 8],
    [prelever, vider, moitieAgiter(MAGENTA, .16, .66, .4, false), completer(MAGENTA, .4, .12), retourner(MAGENTA, .4, .12, .26)]);

  /* ================================================================= */
  /* Facteur de dilution                                                   */
  /* ================================================================= */
  var PIPS = [5, 10, 20, 25, 50], FIOLES = [50, 100, 250, 500], CM = 5;
  SonW.def('facteur', {
    build: function (el, I) {
      var s = I.s; s.vp = 20; s.vf = 100; s.F = 5;
      el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="w-row"><span class="w-lab">pipette (mL)</span>' + PIPS.map(function (v) { return btn(v, '', 'data-p="' + v + '"'); }).join('') + '</div><div class="w-row"><span class="w-lab">fiole (mL)</span>' + FIOLES.map(function (v) { return btn(v, '', 'data-f="' + v + '"'); }).join('') + '</div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), 860, 330); preparerFiole(s.cv.ctx);
      function maj() { $$('[data-p]', el).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-p') === s.vp); }); $$('[data-f]', el).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-f') === s.vf); }); }
      el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.getAttribute('data-p')) s.vp = +b.getAttribute('data-p'); else s.vf = +b.getAttribute('data-f'); maj(); });
      maj();
      // mêmes grains de soluté dans la pipette et dans la fiole : la masse se conserve
      s.A = []; s.B = []; var bulbe = F.pts.filter(function (p) { return p[1] > -80 && Math.abs(p[0]) < 57 - Math.max(0, -p[1] - 30) * .75 && p[1] < -7; });
      for (var i = 0; i < 40; i++) { s.A.push([hasard(-8, 8), hasard(-145, -88), hasard(0, 6)]); var q = bulbe[Math.floor(Math.random() * bulbe.length)]; s.B.push([q[0], q[1], hasard(0, 6)]); }
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t), Fd = s.vf / s.vp; s.F += (Fd - s.F) * Math.min(1, dt * 5);
      ctx.clearRect(0, 0, 860, 330);
      var al = clamp(.8 / Math.pow(s.F, .55), .06, .8);
      pipette(ctx, 150, 318, .99, 1, MAGENTA, .8);
      s.A.forEach(function (p) { disque(ctx, 150 + .99 * (p[0] + 1.2 * Math.sin(t * 2 + p[2])), 318 + .99 * (p[1] + 1.5 * Math.cos(t * 1.7 + p[2] * 2)), 1.9, '#ffe46d'); });
      fleche(ctx, 200, 200, 262, 200, '#fff', 3); texte(ctx, '+ eau', 231, 178, '#8cc8ff', 18, 'center', 700);
      fiole(ctx, { x: 370, y: 318, k: 1.26, q: F.jauge, col: MAGENTA, bas: al, haut: al, jaugeCol: '#ffd23a' });
      s.B.forEach(function (p) { disque(ctx, 370 + 1.26 * (p[0] + 2 * Math.sin(t * 1.5 + p[2])), 318 + 1.26 * (p[1] + 2 * Math.cos(t * 1.3 + p[2] * 2)), 2.4, '#ffe46d'); });
      var x = 500, mg = CM * s.vp;
      texte(ctx, 'solution mère : 5,0 g/L', x, 46, '#ff8fc4', 20, 'left', 700);
      indice(ctx, 'F = V', 'fiole', ' ÷ V', x, 100, '#cfd6f5', 19, 'left', 600); indice(ctx, '', 'pipette', '', x + 116, 100, '#cfd6f5', 19, 'left', 600);
      texte(ctx, '= ' + s.vf + ' mL ÷ ' + s.vp + ' mL = ' + fr(Fd, Fd % 1 ? 1 : 0), x + 16, 130, '#fff', 21, 'left', 800);
      texte(ctx, 'solution fille : 5,0 ÷ ' + fr(Fd, Fd % 1 ? 1 : 0), x, 188, '#cfd6f5', 19, 'left', 600);
      var cf = CM / Fd; texte(ctx, '= ' + fr(cf, cf >= 1 ? 1 : cf >= .1 ? 2 : 3) + ' g/L', x + 16, 220, '#4cf09a', 24, 'left', 800);
      texte(ctx, 'soluté : ' + fr(mg, 0) + ' mg dans la pipette', x, 272, '#ffe46d', 18, 'left', 600); texte(ctx, 'et ' + fr(mg, 0) + ' mg dans la fiole', x + 16, 297, '#ffe46d', 18, 'left', 600);
      message(el, s, Fd === 1 ? '<span class="ko">F = 1</span> : la fiole est déjà pleine de solution mère, il n’y a pas de dilution.' : 'Même masse de soluté dans un volume <b>' + fr(Fd, Fd % 1 ? 1 : 0) + ' fois plus grand</b> : la concentration est divisée par ' + fr(Fd, Fd % 1 ? 1 : 0) + '.');
    }
  });

  /* ================================================================= */
  /* Courbe d'étalonnage (valeurs d'exemple : eau sucrée)                  */
  /* ================================================================= */
  var PTS = [[2, 1.0059], [4, 1.0129], [6, 1.0214], [8, 1.0281], [10, 1.0366], [12, 1.0432], [14, 1.0514], [16, 1.0587]], rhoDe = function (m) { return .998 + .0038 * m; };
  SonW.def('etalonnage', {
    build: function (el, I) { var s = I.s; el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="mw-msg"></div></div>'; s.cv = canvas($('.mw-cv', el), 840, 370); s.k = [0, 0, 0]; },
    enter: function (el, I) { I.s.pt = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t), n = etape(el), x0 = 130, x1 = 780, y0 = 310, y1 = 40;
      for (var i = 0; i < 3; i++) s.k[i] = n > i && (i ? s.k[i - 1] >= 1 : s.pt >= PTS.length || s.k[0] > 0) ? Math.min(1, s.k[i] + dt / 1.1) : Math.max(0, n > i ? 0 : s.k[i] - dt / .3);
      s.pt = Math.min(PTS.length, (s.pt || 0) + dt * 5);
      var X = function (m) { return x0 + (x1 - x0) * m / 18; }, Y = function (r) { return y0 - (y0 - y1) * (r - .99) / .08; };
      ctx.clearRect(0, 0, 840, 370);
      for (var m = 0; m <= 18; m += 2) { ligne(ctx, X(m), y0, X(m), y1, 'rgba(255,255,255,.09)', 1); texte(ctx, String(m), X(m), y0 + 18, '#cfd6f5', 15); }
      for (var r = 0; r <= 4; r++) { var v = .99 + .02 * r; ligne(ctx, x0, Y(v), x1, Y(v), 'rgba(255,255,255,.09)', 1); texte(ctx, fr(v, 2), x0 - 12, Y(v), '#cfd6f5', 15, 'right'); }
      fleche(ctx, x0, y0, x1 + 22, y0, '#fff', 2.2); fleche(ctx, x0, y0, x0, y1 - 24, '#fff', 2.2);
      texte(ctx, 'masse de sucre dans 100 mL (g)', x1 + 14, y0 + 44, '#fff', 17, 'right', 600); texte(ctx, 'masse volumique (g/cm³)', x0 + 16, y1 - 18, '#fff', 17, 'left', 600);
      var k = lisse(s.k[0]); if (k > 0) ligne(ctx, X(0), Y(rhoDe(0)), X(18 * k), Y(rhoDe(18 * k)), '#8fb4ff', 3.4);
      PTS.forEach(function (p, i) { if (i < s.pt) { ligne(ctx, X(p[0]) - 6, Y(p[1]), X(p[0]) + 6, Y(p[1]), '#ffd23a', 3); ligne(ctx, X(p[0]), Y(p[1]) - 6, X(p[0]), Y(p[1]) + 6, '#ffd23a', 3); } });
      var mb = 7, rb = rhoDe(mb), a = lisse(s.k[1]), b = lisse(s.k[2]);
      if (a > 0) { ligne(ctx, X(0), Y(rb), X(mb * a), Y(rb), '#ff7bc0', 3, [8, 6]); texte(ctx, 'boisson : 1,025', x0 + 14, Y(rb) - 16, '#ff9fd2', 17, 'left', 700); }
      if (a >= 1) disque(ctx, X(mb), Y(rb), 6, '#ff7bc0');
      if (b > 0) ligne(ctx, X(mb), Y(rb), X(mb), Y(rb) + (y0 - Y(rb)) * b, '#4cf09a', 3, [8, 6]);
      if (b >= 1) { disque(ctx, X(mb), y0, 6, '#4cf09a'); texte(ctx, '7 g', X(mb) + 14, y0 - 20, '#4cf09a', 21, 'left', 800); }
      message(el, s, n >= 3 ? 'Lire l’abscisse : la boisson contient environ <span class="ok">7 g de sucre dans 100 mL</span>, soit C<sub>m</sub> ≈ 70 g/L.' : n === 2 ? 'Mesurer la masse volumique de la boisson et la <b>reporter</b> sur la courbe.' : n === 1 ? 'Tracer la <b>courbe d’étalonnage</b> : la droite qui passe au plus près des points.' : 'Préparer des solutions de concentrations <b>connues</b> et mesurer une grandeur qui en dépend (ici, la masse volumique).');
    }
  });

  /* ================================================================= */
  /* Échelle de teinte (valeurs d'exemple)                                 */
  /* ================================================================= */
  var TEINTES = [2, 4, 6, 8, 10];
  function tube(ctx, x, y, h, c, col) {
    var w = 26, al = .92 * (1 - Math.exp(-c / 5)); ctx.save();
    function f(y0) { ctx.beginPath(); ctx.moveTo(x - w, y0); ctx.lineTo(x + w, y0); ctx.lineTo(x + w, y + h - w); ctx.arc(x, y + h - w, w, 0, Math.PI); ctx.closePath(); }
    f(y + 34); ctx.fillStyle = 'rgba(235,245,255,.92)'; ctx.fill(); ctx.fillStyle = 'rgba(20,90,255,' + al + ')'; ctx.fill();
    ctx.strokeStyle = col || VERRE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w - 4, y); ctx.lineTo(x - w, y + 4); ctx.lineTo(x - w, y + h - w); ctx.arc(x, y + h - w, w, Math.PI, 0, true); ctx.lineTo(x + w, y + 4); ctx.lineTo(x + w + 4, y); ctx.stroke(); ctx.restore();
  }
  SonW.def('teinte', {
    build: function (el, I) { var s = I.s; el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="mw-msg"></div></div>'; s.cv = canvas($('.mw-cv', el), 840, 350); s.p = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t), n = etape(el), X = function (i) { return 120 + i * 150; };
      s.p = n > 0 ? Math.min(1, s.p + dt / 6) : 0;
      ctx.clearRect(0, 0, 840, 350);
      // la boisson passe devant l'échelle puis s'arrête entre les deux teintes les plus proches (6 et 8 mg/L)
      var pos = 2.5, u = s.p; if (n > 0) pos = u < .5 ? 4.5 - 4 * lisse(u / .5) : .5 + 2 * lisse((u - .5) / .5);
      TEINTES.forEach(function (c, i) { var pres = s.p >= 1 && (i === 2 || i === 3); tube(ctx, X(i), 96, 180, c, pres ? '#4cf09a' : null); texte(ctx, c + ' mg/L', X(i), 304, pres ? '#4cf09a' : '#cfd6f5', 19, 'center', 700); });
      if (n > 0) { tube(ctx, X(pos), 70, 180, 6.9, '#ff7bc0'); texte(ctx, 'boisson', X(pos), 46, '#ff9fd2', 19, 'center', 800); }
      message(el, s, n === 0 ? 'Préparer par <b>dilution</b> des solutions du même colorant, de concentrations connues.' : s.p < 1 ? 'Comparer la teinte de la boisson à celles de l’échelle…' : 'Teinte comprise entre celles de deux solutions : <span class="ok">6 mg/L &lt; C<sub>m</sub> &lt; 8 mg/L</span>.');
    }
  });
})();
