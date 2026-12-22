/*
 * Présentation « Les changements d'état » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 * Plusieurs dessins sont repris de la page de cours coursphychi.github.io/2nde/cours/chgt_etat, adaptés aux diapos.
 *
 *   heroetats   page de titre : des molécules d'eau que l'on chauffe, puis que l'on refroidit
 *   triangle    les trois états et les six changements d'état (6 fragments .cpt, ou clic sur une flèche) ; data-m="micro" : avec les molécules
 *   etat        les molécules d'un état (data-e="s", "l" ou "g")
 *   sucre       fusion ou dissolution du sucre (data-m="fusion" ou "dissolution")
 *   chauffe     un kilogramme de glace dans un four à micro-ondes : courbe de la température
 *   evapo       l'eau qui s'évapore prend de l'énergie à la peau
 *   chaudiere   chaudière classique et chaudière à condensation
 *   echelle     les six changements d'état sur une échelle d'énergie (2 fragments .cpt)
 *   energie     Q = m × L, pour une masse et un changement d'état au choix
 */
(function () {
  'use strict';
  var SonW = window.SonW;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function btn(txt, cls, attrs) { return '<button type="button" class="w-btn ' + (cls || '') + '" ' + (attrs || '') + '>' + txt + '</button>'; }
  function fmt(x, d) { return Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function lisse(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  /* écriture scientifique en HTML : 1,3 × 10<sup>3</sup> */
  function sci(x, d) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); if (+m.toFixed(d) >= 10) { m /= 10; e++; } return fmt(m, d) + '\u00a0×\u00a010<sup>' + String(e).replace('-', '−') + '</sup>'; }
  /* toile de w × h pixels de diapo, dont les coordonnées de dessin vont de 0 à W en largeur */
  function toile(el, w, h, W) {
    var c = document.createElement('canvas'), r = Math.min(2.5, (window.devicePixelRatio || 1) * 1.5), k = w / W;
    c.width = Math.round(w * r); c.height = Math.round(h * r); c.style.width = w + 'px'; c.style.height = h + 'px';
    el.appendChild(c); var ctx = c.getContext('2d'); ctx.scale(r * k, r * k);
    return { c: c, ctx: ctx, W: W, H: h / k };
  }
  function horloge(s, t) { if (s.tp == null) s.tp = t; var dt = clamp(t - s.tp, 0, .05); s.tp = t; return dt; }
  function etape(el) { var sec = el.closest('section'); return sec ? $$('.fragment.visible.cpt', sec).length : 0; }
  function insec(m) { return m.replace(/ ([?!:;%])/g, '\u00a0$1').replace(/(\d) (?=(kg|g|kJ|J|W|min|s|°C)\b)/g, '$1\u00a0'); }
  function message(el, s, m) { if (m !== s.last) { s.last = m; $('.mw-msg', el).innerHTML = insec(m); } }
  function titre(el, s, m) { if (m !== s.lastT) { s.lastT = m; $('.mw-titre', el).innerHTML = insec(m); } }
  function choisir(el, attr, val) { $$('[' + attr + ']', el).forEach(function (b) { b.classList.toggle('on', b.getAttribute(attr) === String(val)); }); }
  function corps(rangs, o) { o = o || {}; return '<div class="mw">' + (o.titre ? '<div class="mw-titre"></div>' : '') + '<div class="mw-cv"></div>' + rangs.map(function (r) { return '<div class="w-row">' + r + '</div>'; }).join('') + (o.sansMsg ? '' : '<div class="mw-msg"></div>') + '</div>'; }
  function clics(el, f) { el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) f(b, function (a) { return b.getAttribute(a); }); }); }
  /* tirage au hasard, mais toujours le même (rien ne saute d'une image à l'autre) */
  function hasard(g) { return function () { g = (g + 0x6D2B79F5) | 0; var t = Math.imul(g ^ (g >>> 15), 1 | g); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /* ------------------------------------------------------------------ couleurs et outils de dessin */
  var ETAT = { s: '#8ceaa8', l: '#5cc6ff', g: '#ffb566' }, ENDO = '#94b1ff', EXO = '#ff8576', AMBRE = '#ffc43a', SLATE = '#cfd6f5', FONT = 'Outfit, sans-serif', PI2 = 2 * Math.PI;
  function rr(ctx, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function txt(ctx, s, x, y, o) {
    o = o || {}; ctx.save(); ctx.font = (o.poids || 600) + ' ' + (o.size || 16) + 'px ' + FONT;
    ctx.fillStyle = o.col || '#fff'; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
  }
  function disque(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); }
  function ell(ctx, x, y, a, b, r) { ctx.beginPath(); ctx.ellipse(x, y, a, b, r || 0, 0, PI2); }
  function grad(ctx, x0, y0, x1, y1, L) { var g = ctx.createLinearGradient(x0, y0, x1, y1); L.forEach(function (c, i) { g.addColorStop(i / (L.length - 1), c); }); return g; }
  function boule(ctx, x, y, r, c1, c2, c3) { var g = ctx.createRadialGradient(x - r * .35, y - r * .38, r * .06, x, y, r * 1.02); g.addColorStop(0, c1); g.addColorStop(.55, c2); g.addColorStop(1, c3); ctx.fillStyle = g; disque(ctx, x, y, r); ctx.fill(); }
  function fleche(ctx, x1, y1, x2, y2, col, w, L) {
    var dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy); if (d < 1) return; L = Math.min(L || 12, d * .6); var ux = dx / d, uy = dy / d, q = L * .5;
    ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * L * .8, y2 - uy * L * .8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * L - uy * q, y2 - uy * L + ux * q); ctx.lineTo(x2 - ux * L + uy * q, y2 - uy * L - ux * q); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function cadreRond(o, f) { var c = o.ctx; c.save(); rr(c, 0, 0, o.W, o.H, 21 * o.W / 880); c.clip(); f(c); c.restore(); }
  /* molécule d'eau, dessinée une fois pour toutes puis recopiée ; s = 1 : atome d'oxygène de rayon 10 */
  var EAU = null;
  function eau(ctx, x, y, s, a) {
    if (!EAU) { EAU = document.createElement('canvas'); EAU.width = EAU.height = 160; var g = EAU.getContext('2d'); g.translate(80, 74); g.scale(4, 4); boule(g, 8.7, 6.7, 6.2, '#ffffff', '#e6ebf5', '#93a0bd'); boule(g, -8.7, 6.7, 6.2, '#ffffff', '#e6ebf5', '#93a0bd'); boule(g, 0, 0, 10, '#ffb3ad', '#ee4b45', '#8f1620'); }
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.drawImage(EAU, -20 * s, -18.5 * s, 40 * s, 40 * s); ctx.restore();
  }
  /* bécher : fond = true avant le contenu, false après */
  function becher(ctx, x, y, w, h, fond) {
    if (fond) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ell(ctx, x + w / 2, y + h + 3, w * .53, 6); ctx.fill(); ctx.fillStyle = 'rgba(190,215,255,.09)'; rr(ctx, x, y, w, h, 10); ctx.fill(); return; }
    ctx.save(); ctx.strokeStyle = 'rgba(215,230,255,.85)'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 9, y - 5); ctx.quadraticCurveTo(x, y - 3, x, y + 8); ctx.lineTo(x, y + h - 10); ctx.quadraticCurveTo(x, y + h, x + 10, y + h); ctx.lineTo(x + w - 10, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 10); ctx.lineTo(x + w, y - 4); ctx.stroke();
    ctx.strokeStyle = 'rgba(215,230,255,.4)'; ctx.lineWidth = 1.4; for (var g = 1; g <= 4; g++) { var gy = y + h - g * h / 5; ctx.beginPath(); ctx.moveTo(x + w - 3, gy); ctx.lineTo(x + w - (g % 2 ? 13 : 20), gy); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 8, y + 16); ctx.lineTo(x + 8, y + h - 18); ctx.stroke(); ctx.restore();
  }
  /* récipient fermé par un couvercle */
  function bocal(ctx, x, y, w, h, fond) {
    if (fond) { becher(ctx, x, y, w, h, true); return; }
    ctx.save(); ctx.strokeStyle = 'rgba(215,230,255,.85)'; ctx.lineWidth = 2.6; rr(ctx, x, y, w, h, 10); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 8, y + 16); ctx.lineTo(x + 8, y + h - 18); ctx.stroke();
    ctx.fillStyle = grad(ctx, 0, y - 9, 0, y + 3, ['#c9d3ee', '#7d89ad']); rr(ctx, x - 5, y - 9, w + 10, 11, 4); ctx.fill(); ctx.restore();
  }
  function icone(ctx, k, x, y, s) {   /* glaçon, goutte ou nuage */
    ctx.save(); ctx.translate(x, y);
    if (k === 's') { ctx.fillStyle = grad(ctx, -s, -s, s, s, ['#f2fcff', '#9fdcf5']); rr(ctx, -s, -s, 2 * s, 2 * s, s * .35); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = s * .16; ctx.beginPath(); ctx.moveTo(-s * .5, -s * .55); ctx.lineTo(s * .2, -s * .55); ctx.stroke(); }
    else if (k === 'l') { ctx.fillStyle = grad(ctx, 0, -s, 0, s, ['#9fe0ff', '#1579d8']); ctx.beginPath(); ctx.moveTo(0, -s * 1.15); ctx.bezierCurveTo(s * .4, -s * .5, s, 0, s * .85, s * .4); ctx.arc(0, s * .35, s * .85, .05, Math.PI - .05); ctx.bezierCurveTo(-s, 0, -s * .4, -s * .5, 0, -s * 1.15); ctx.fill(); }
    else { ctx.fillStyle = '#dfe6f7'; [[-.55, .2, .55], [.1, -.15, .72], [.72, .22, .5]].forEach(function (c) { disque(ctx, c[0] * s, c[1] * s, c[2] * s); ctx.fill(); }); }
    ctx.restore();
  }
  function thermometre(ctx, x, y, h, f, s, col) {   /* (x, y) : haut du tube ; f : remplissage de 0 à 1 */
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(225,235,255,.9)'; ctx.lineWidth = 17; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.stroke(); disque(ctx, x, y + h + 12, 17); ctx.fillStyle = 'rgba(225,235,255,.9)'; ctx.fill();
    ctx.strokeStyle = '#141a3a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.stroke(); ctx.fillStyle = col || '#ff5a55'; disque(ctx, x, y + h + 12, 13); ctx.fill(); ctx.strokeStyle = col || '#ff5a55'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y + h + 8); ctx.lineTo(x, y + h * (1 - clamp(f, 0, 1))); ctx.stroke();
    ctx.restore(); if (s) txt(ctx, s, x, y - 26, { size: 21, poids: 800 });
  }
  /* flamme : (x, y) milieu de la base */
  function flamme(ctx, x, y, h, t, ph, bleu) {
    var k = 1 + .14 * Math.sin(t * 9 + ph) + .08 * Math.sin(t * 15 + 2 * ph), d = 2.5 * Math.sin(t * 7 + ph); h *= k;
    [[1, bleu ? '#2f7bff' : '#ff7a2a'], [.58, bleu ? '#a9d8ff' : '#ffd84f']].forEach(function (c) { var q = h * c[0], l = q * .34; ctx.fillStyle = c[1]; ctx.beginPath(); ctx.moveTo(x + d * c[0], y - q); ctx.bezierCurveTo(x + l * .4, y - q * .7, x + l * 1.25, y - q * .4, x + l * .8, y - q * .1); ctx.quadraticCurveTo(x, y + q * .1, x - l * .8, y - q * .1); ctx.bezierCurveTo(x - l * 1.25, y - q * .4, x - l * .3, y - q * .55, x + d * c[0], y - q); ctx.fill(); });
  }
  function nuage(ctx, x, y, r, al, rgb) { var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + (rgb || '235,242,255') + ',' + al + ')'); g.addColorStop(1, 'rgba(' + (rgb || '235,242,255') + ',0)'); ctx.fillStyle = g; disque(ctx, x, y, r); ctx.fill(); }
  /* énergie thermique qui passe : flèche ondulée de (x1, y1) à (x2, y2) */
  function chaleur(ctx, x1, y1, x2, y2, t, w, col) {
    var d = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), L = w * 2.6, i; if (d < L + 4) return; ctx.save(); ctx.translate(x1, y1); ctx.rotate(a); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    for (i = 0; i <= 40; i++) { var q = i / 40 * (d - L * .8), e = Math.min(1, i / 6, (40 - i) / 6); ctx[i ? 'lineTo' : 'moveTo'](q, Math.sin(q / (w * 1.9) - t * 7) * w * .75 * e); } ctx.stroke(); ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d - L, -L * .55); ctx.lineTo(d - L, L * .55); ctx.closePath(); ctx.fill(); ctx.restore();
  }

  /* ------------------------------------------------------------------ molécules d'un échantillon
     T : 0 solide, de 1 à 2 liquide, 3 gaz (valeurs intermédiaires : changement d'état en cours).
     Chaque molécule est agitée au hasard ; un ressort la rappelle vers sa place dans le solide, la pesanteur et la cohésion la retiennent dans le liquide. */
  function matiere(o) {
    var h = hasard(o.g || 5), r = o.r, pas = 2.75 * r, cols = o.cols || Math.floor((o.w - 1.6 * r) / pas), P = [], i;
    for (i = 0; i < o.n; i++) { var l = Math.floor(i / cols), sx = o.x + o.w / 2 + ((i % cols) - (cols - 1) / 2) * pas + (l % 2 ? .25 : -.25) * pas, sy = o.y + o.h - 1.45 * r - l * pas * .88; P.push({ x: sx, y: sy, sx: sx, sy: sy, vx: 0, vy: 0, a: 0, va: 0 }); }
    var B = { P: P, x: o.x, y: o.y, w: o.w, h: o.h, r: r, T: o.T || 0, al: h, sol: 1 };
    B.pas = function (dt, T) {
      if (T != null) B.T = T; dt = Math.min(dt, .04); if (dt <= 0) return;
      var sol = clamp(1 - B.T, 0, 1), gaz = clamp(B.T - 2, 0, 1), vt = r * (sol > 0 ? 2 + 3 * (1 - sol) : 4.2 + 13 * gaz), fr = gaz > .5 ? .4 : 3, i, n, j, p, q;
      if (sol > 0 && !B.sol) { var S = P.map(function (p) { return [p.sx, p.sy]; }).sort(function (a, b) { return b[1] - a[1] || a[0] - b[0]; }), L = P.slice(); S.forEach(function (s) { var m = 0; L.forEach(function (p, k) { if (Math.hypot(p.x - s[0], p.y - s[1]) < Math.hypot(L[m].x - s[0], L[m].y - s[1])) m = k; }); L[m].sx = s[0]; L[m].sy = s[1]; L.splice(m, 1); }); }   /* solidification : chacune prend la place libre la plus proche */
      B.sol = sol;
      for (n = 0; n < 2; n++) {
        var d2 = dt / 2, kick = vt * Math.sqrt(2 * fr * d2) * 1.75, ex = Math.exp(-fr * d2);
        for (i = 0; i < P.length; i++) {
          p = P[i]; p.vx = p.vx * ex + (B.al() - .5) * 2 * kick; p.vy = p.vy * ex + (B.al() - .5) * 2 * kick;
          p.vx += (p.sx - p.x) * 130 * sol * d2; p.vy += (p.sy - p.y) * 130 * sol * d2 + 48 * r * (1 - gaz) * (1 - sol) * d2;
          for (j = 0; j < i; j++) { q = P[j]; var dx = q.x - p.x, dy = q.y - p.y, d = Math.sqrt(dx * dx + dy * dy) || .1, D = 2.5 * r, f = d < D ? (D - d) * 260 : (d < 1.5 * D ? -(d - D) * 14 * (1 - gaz) * (1 - sol) : 0); if (f) { f *= d2 / d; p.vx -= dx * f; p.vy -= dy * f; q.vx += dx * f; q.vy += dy * f; } }
        }
        P.forEach(function (p) {
          var v = Math.hypot(p.vx, p.vy), vm = 2.6 * vt; if (v > vm) { p.vx *= vm / v; p.vy *= vm / v; }
          p.x += p.vx * d2; p.y += p.vy * d2; var e = 1.35 * r;
          if (p.x < B.x + e) { p.x = B.x + e; p.vx = Math.abs(p.vx); } if (p.x > B.x + B.w - e) { p.x = B.x + B.w - e; p.vx = -Math.abs(p.vx); }
          if (p.y < B.y + e) { p.y = B.y + e; p.vy = Math.abs(p.vy); } if (p.y > B.y + B.h - e) { p.y = B.y + B.h - e; p.vy = -Math.abs(p.vy) * .6; }
          p.va = p.va * Math.exp(-2 * d2) + (B.al() - .5) * (sol > 0 ? 5 : 7 + 10 * gaz) * Math.sqrt(d2) * 2.2; p.a += p.va * d2;
          if (sol > 0) { p.a = ((p.a + Math.PI) % PI2 + PI2) % PI2 - Math.PI; p.a -= p.a * Math.min(1, 9 * sol * d2); }
        });
      }
    };
    B.dessine = function (ctx, tr) { P.forEach(function (p) { if (tr && B.T > 2.3) { for (var k = 5; k > 0; k--) { ctx.fillStyle = 'rgba(150,200,255,' + (.2 - .032 * k) + ')'; disque(ctx, p.x - p.vx * .022 * k, p.y - p.vy * .022 * k, r * (.75 - .09 * k)); ctx.fill(); } } eau(ctx, p.x, p.y, r / 10 * .82, p.a); }); };
    for (i = 0; i < 90; i++) B.pas(.033);
    return B;
  }

  /* ------------------------------------------------------------------ échantillon d'eau à notre échelle
     dans un bécher de largeur w et de hauteur h posé en (x, sol) ; fs, fl : parts solide et liquide ; bout : ébullition */
  function echantillon(ctx, x, sol, w, h, fs, fl, bout, t) {
    var c = w * .6 * Math.sqrt(fs), N = .4 * w * fl, L = N / (1 - c / w); if (L > .9 * c) L = N + .9 * c * c / w; var g = x - w / 2, i, b = sol - Math.max(0, L - .9 * c) - (L > .9 * c ? 2.5 * Math.sin(t * 2) * Math.min(1, fl * 3) : 0);
    ctx.save(); rr(ctx, g, sol - h, w, h, 10); ctx.clip();
    if (fs > .004) {
      ctx.save(); ctx.translate(x, b - c / 2); ctx.rotate(L > .9 * c ? .05 * Math.sin(t * 1.4) : 0);
      ctx.fillStyle = grad(ctx, -c / 2, -c / 2, c / 2, c / 2, ['#f4fdff', '#b9e8fa', '#83cdf0']); rr(ctx, -c / 2, -c / 2, c, c, c * .16); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1, c * .03); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = c * .05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-c * .3, -c * .3); ctx.lineTo(c * .05, -c * .3); ctx.moveTo(-c * .3, -c * .16); ctx.lineTo(-c * .16, -c * .16); ctx.stroke(); ctx.strokeStyle = 'rgba(70,150,200,.4)'; ctx.lineWidth = c * .02; ctx.beginPath(); ctx.moveTo(c * .32, -c * .1); ctx.lineTo(c * .08, c * .12); ctx.lineTo(c * .2, c * .34); ctx.moveTo(c * .08, c * .12); ctx.lineTo(-c * .2, c * .26); ctx.stroke(); ctx.restore();
    }
    if (L > .5) {
      ctx.fillStyle = grad(ctx, 0, sol - L, 0, sol, ['rgba(110,200,255,.62)', 'rgba(25,115,220,.72)']); ctx.beginPath(); ctx.moveTo(g, sol); for (i = 0; i <= 24; i++) ctx.lineTo(g + i * w / 24, sol - L + (bout ? 2.4 * Math.sin(i * 1.7 + t * 13) : .8 * Math.sin(i * .7 + t * 2)) * Math.min(1, L / 8)); ctx.lineTo(g + w, sol); ctx.closePath(); ctx.fill();
      if (bout) for (i = 0; i < 16; i++) { var q = (t * (.8 + i % 3 * .2) + i * .618) % 1; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1.3; disque(ctx, g + w * (.1 + .8 * ((i * .381) % 1)) + 3 * Math.sin(t * 8 + i), sol - 4 - q * (L - 6), Math.min(L * .3, w * (.012 + .03 * q))); ctx.fill(); ctx.stroke(); }
    }
    ctx.restore(); return L;
  }
  function vapeur(ctx, x, y, w, h, t, al) { for (var i = 0; i < 9; i++) { var q = (t * .32 + i / 9) % 1; nuage(ctx, x + (((i * .618) % 1) - .5) * w * .7 + 10 * Math.sin(t * 1.3 + i * 2) * q, y - q * h, w * (.13 + .2 * q), al * Math.sin(Math.PI * Math.min(1, q * 1.05)) * .5); } }

  /* ------------------------------------------------------------------ page de titre */
  (function () {
    var K = [[0, 0], [3.5, 0], [5.5, 1.3], [9, 1.7], [11, 3], [15, 3], [17, 1.7], [20, 1.3], [22, 0], [24, 0]];
    function temp(t) { t %= 24; for (var i = 1; i < K.length; i++) if (t <= K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return 0; }
    SonW.def('heroetats', {
      build: function (el, I) { I.s.o = toile(el, 620, 290, 620); I.s.B = matiere({ x: 176, y: 22, w: 268, h: 222, n: 27, cols: 9, r: 10, g: 8 }); },
      enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
      tick: function (el, I, t) {
        var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), i; s.u += dt; var T = temp(s.u), dT = temp(s.u + .1) - T, k = T < .9 ? 's' : T > (dT < 0 ? 1.95 : 2.7) ? 'g' : 'l'; s.B.pas(dt, T); ctx.clearRect(0, 0, 620, 290);
        thermometre(ctx, 104, 44, 158, .12 + .8 * T / 3);
        if (dT > .005) for (i = 0; i < 6; i++) flamme(ctx, 210 + i * 40, 284, 27, t, i * 2.1);
        if (dT < -.005) for (i = 0; i < 6; i++) { ctx.save(); ctx.translate(210 + i * 40, 270); ctx.rotate(t * .5 + i); ctx.strokeStyle = '#a9dcff'; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; for (var q = 0; q < 6; q++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -9); ctx.moveTo(0, -5.5); ctx.lineTo(3, -8.5); ctx.moveTo(0, -5.5); ctx.lineTo(-3, -8.5); ctx.stroke(); } ctx.restore(); }
        bocal(ctx, 176, 22, 268, 224, true); s.B.dessine(ctx, true); bocal(ctx, 176, 22, 268, 224, false);
        [['g', 'gazeux', 74], ['l', 'liquide', 134], ['s', 'solide', 194]].forEach(function (e) { var on = e[0] === k; ctx.globalAlpha = on ? 1 : .28; icone(ctx, e[0], 484, e[2], 11); txt(ctx, e[1], 508, e[2] + 1, { size: 24, col: ETAT[e[0]], align: 'left', poids: on ? 800 : 600 }); ctx.globalAlpha = 1; });
      }
    });
  })();

  /* ================================================================= */
  /* Les trois états et les six changements d'état                         */
  /* ================================================================= */
  (function () {
    var T = [   /* départ, arrivée, nom, reçoit de l'énergie ?, exemple, équation, étiquette : x, y, alignement */
      ['s', 'l', 'fusion', 1, 'un glaçon qui fond', 'H₂O (s) → H₂O (ℓ)', 440, 353, 'center'],
      ['l', 's', 'solidification', 0, 'l’eau qui gèle dans le bac à glaçons', 'H₂O (ℓ) → H₂O (s)', 440, 484, 'center'],
      ['l', 'g', 'vaporisation', 1, 'l’eau qui bout, ou une flaque qui sèche', 'H₂O (ℓ) → H₂O (g)', 586, 298, 'right'],
      ['g', 'l', 'liquéfaction', 0, 'la buée sur une vitre froide, la rosée du matin', 'H₂O (g) → H₂O (ℓ)', 676, 190, 'left'],
      ['s', 'g', 'sublimation', 1, 'la « neige carbonique » (CO₂ solide) qui disparaît en fumant', 'H₂O (s) → H₂O (g)', 294, 298, 'left'],
      ['g', 's', 'condensation', 0, 'le givre qui se forme sur une vitre en hiver', 'H₂O (g) → H₂O (s)', 204, 190, 'right']
    ];
    var N = { g: [440, 58, 'Gaz'], l: [770, 418, 'Liquide'], s: [110, 418, 'Solide'] }, H = 520;
    function arc(e, micro) {
      var a = N[e[0]], b = N[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d, L = [], k, m = micro ? .29 : .22, m2 = micro ? .27 : .2, bas = Math.abs(dy) < 5; if (bas) { m = micro ? .16 : .15; m2 = 1 - (1 - m); }
      nx = -nx; ny = -ny; if ((e[0] === 's' && e[1] === 'l') || (e[0] === 'l' && e[1] === 's')) { nx = 0; ny = e[0] === 's' ? -1 : 1; } else { var inn = e[3] ? 1 : -1, sg = nx * (440 - (a[0] + b[0]) / 2) + ny * (330 - (a[1] + b[1]) / 2) > 0 ? 1 : -1; nx *= sg * inn; ny *= sg * inn; }
      for (k = 0; k <= 50; k++) { var u = m + (1 - m - m2) * k / 50, f = 13 + 78 * u * (1 - u); L.push([a[0] + dx * u + nx * f, a[1] + dy * u + ny * f]); }
      return L;
    }
    function trace(ctx, L, col, w, tete) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); L.forEach(function (p, i) { if (i < L.length - 2) ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.stroke(); ctx.restore(); var a = L[L.length - 5], b = L[L.length - 1]; fleche(ctx, a[0], a[1], b[0], b[1], col, w, tete); }
    SonW.def('triangle', {
      build: function (el, I) {
        var s = I.s, mi = s.mi = el.getAttribute('data-m') === 'micro'; el.innerHTML = corps([], {}); s.o = toile($('.mw-cv', el), 836, H * 836 / 880, 880); s.arcs = T.map(function (e) { return arc(e, mi); }); s.clic = {}; s.der = -1;
        if (mi) { var o = function (k, n, x, y) { return matiere({ x: N[k][0] - 84, y: y, w: 168, h: 104, n: n, cols: 6, r: 8, g: n, T: k === 's' ? 0 : k === 'l' ? 1.5 : 3 }); }; s.B = { g: o('g', 7, 0, 12), l: o('l', 18, 0, 372), s: o('s', 18, 0, 372) }; }
        s.o.c.addEventListener('click', function (e) {
          var r = s.o.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 880, y = (e.clientY - r.top) / r.height * H, m = -1, dm = 26;
          s.arcs.forEach(function (L, i) { L.forEach(function (p) { var d = Math.hypot(p[0] - x, p[1] - y); if (d < dm) { dm = d; m = i; } }); }); T.forEach(function (e, i) { var x0 = e[8] === 'left' ? e[6] : e[8] === 'right' ? e[6] - 150 : e[6] - 75; if (x > x0 && x < x0 + 150 && Math.abs(y - e[7]) < 24) m = i; });
          if (m >= 0) { s.clic[m] = 1; s.der = m; }
        });
      },
      enter: function (el, I) { I.s.tp = null; I.s.clic = {}; I.s.der = -1; I.s.n = null; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t), n = etape(el), mi = s.mi; if (s.n !== n) { if (s.n != null || n) s.der = n - 1; if (!n) s.clic = {}; s.n = n; }
        if (mi) ['s', 'l', 'g'].forEach(function (k) { s.B[k].pas(dt); });
        cadreRond(s.o, function (ctx) {
          ctx.clearRect(0, 0, 880, H);
          T.forEach(function (e, i) {
            var vu = mi || i < n || s.clic[i], der = !mi && i === s.der, L = s.arcs[i], col = e[3] ? ENDO : EXO; ctx.globalAlpha = vu ? 1 : .55; trace(ctx, L, col, der ? 6 : 4, der ? 24 : 19); ctx.globalAlpha = 1;
            if (vu) { var q = (t * .3 + i * .17) % 1, p = L[Math.floor(q * 44)]; ctx.fillStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 12; disque(ctx, p[0], p[1], der ? 5 : 3.5); ctx.fill(); ctx.shadowBlur = 0; }
            if (vu) { txt(ctx, e[2], e[6], e[7] - (mi ? 0 : 11), { size: 24, col: col, align: e[8], poids: 800 }); if (!mi) txt(ctx, e[5], e[6], e[7] + 14, { size: 17, col: SLATE, align: e[8] }); }
            else txt(ctx, '?', e[6] + (e[8] === 'left' ? 30 : e[8] === 'right' ? -30 : 0), e[7], { size: 30, col: col, poids: 800 });
          });
          ['g', 'l', 's'].forEach(function (k) {
            var c = N[k]; if (mi) { var B = s.B[k], f = k === 'g' ? bocal : becher; f(ctx, B.x, B.y, B.w, B.h, true); B.dessine(ctx, true); f(ctx, B.x, B.y, B.w, B.h, false); txt(ctx, c[2].toLowerCase(), k === 'g' ? 538 : c[0], k === 'g' ? 62 : 494, { size: 21, col: ETAT[k], poids: 800, align: k === 'g' ? 'left' : 'center' }); return; }
            ctx.save(); ctx.shadowColor = ETAT[k]; ctx.shadowBlur = 22; ctx.fillStyle = '#101736'; rr(ctx, c[0] - 84, c[1] - 32, 168, 64, 32); ctx.fill(); ctx.restore(); ctx.strokeStyle = ETAT[k]; ctx.lineWidth = 3; rr(ctx, c[0] - 84, c[1] - 32, 168, 64, 32); ctx.stroke(); icone(ctx, k, c[0] - 48, c[1], 14); txt(ctx, c[2], c[0] + 20, c[1] + 1, { size: 25, col: ETAT[k], poids: 800 });
          });
        });
        var e = T[s.der]; message(el, s, mi ? 'Dans le solide, les molécules restent à leur place ; dans le liquide, elles glissent<br>les unes contre les autres ; dans le gaz, elles sont éloignées et rapides.' : e ? '<b>' + e[2].charAt(0).toUpperCase() + e[2].slice(1) + '</b>, par exemple : ' + e[4] : 'Un clic sur une flèche affiche aussi le nom du changement d’état.');
      }
    });
  })();

  /* les molécules d'un seul état */
  SonW.def('etat', {
    build: function (el, I) { var s = I.s, k = s.k = el.getAttribute('data-e'); el.innerHTML = '<div class="mw nu"><div class="mw-cv"></div></div>'; s.o = toile($('.mw-cv', el), 370, 400, 370); s.B = matiere({ x: 40, y: 50, w: 290, h: 310, n: k === 'g' ? 12 : 35, cols: 7, r: 14, g: 21, T: k === 's' ? 0 : k === 'l' ? 1.5 : 3 }); },
    enter: function (el, I) { I.s.tp = null; },
    tick: function (el, I, t) { var s = I.s, ctx = s.o.ctx, f = s.k === 'g' ? bocal : becher, B = s.B; B.pas(horloge(s, t)); ctx.clearRect(0, 0, 370, 400); f(ctx, B.x, B.y, B.w, B.h, true); B.dessine(ctx, true); f(ctx, B.x, B.y, B.w, B.h, false); }
  });

  /* ================================================================= */
  /* Le sucre : fusion ou dissolution                                      */
  /* ================================================================= */
  (function () {
    var X = 270, Y = 62, W = 340, HB = 282, SOL = Y + HB, SUC = null, LIRE = 5;
    function sucre(ctx, x, y, a) {   /* molécule de saccharose stylisée : un cycle à six sommets relié à un cycle à cinq sommets */
      if (!SUC) { SUC = document.createElement('canvas'); SUC.width = SUC.height = 200; var g = SUC.getContext('2d'), s = 38, i, an; g.translate(100, 100); g.fillStyle = '#ffeebd'; g.strokeStyle = '#d98a1e'; g.lineWidth = 7; g.lineJoin = 'round'; g.beginPath(); for (i = 0; i < 6; i++) { an = Math.PI / 6 + i * Math.PI / 3; g.lineTo(-s * .95 + s * .8 * Math.cos(an), s * .8 * Math.sin(an)); } g.closePath(); g.fill(); g.stroke(); g.beginPath(); for (i = 0; i < 5; i++) { an = Math.PI + i * PI2 / 5; g.lineTo(s + s * .7 * Math.cos(an), s * .7 * Math.sin(an)); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#ee4b45'; g.beginPath(); g.arc(s * .05, 0, 9, 0, PI2); g.fill(); }
      ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.drawImage(SUC, -23, -23, 46, 46); ctx.restore();
    }
    function depart(s) {
      var h = s.h = hasard(17), P = s.P = [], i, j, k, fu = s.m === 'fusion';
      for (i = 0; i < 4; i++) for (j = 0; j < 6; j++) { var x = X + W / 2 + (j - 2.5) * 37, y = SOL - 14 - i * 24, bord = fu ? Math.min(3 - i, Math.abs(j - 2.5) > 2 ? 0 : 3) + (2.5 - Math.abs(j - 2.5)) * .6 : Math.min(3 - i, 2.5 - Math.abs(j - 2.5)); P.push({ u: 1, x: x, y: y, sx: x, sy: y, vx: 0, vy: 0, a: 0, va: 0, r: 15, lib: .3 + bord * (fu ? 1 : 1.7) + h() * 1.4, tx: X + 30 + ((i * 6 + j) * .618 % 1) * (W - 60), ty: Y + 74 + ((i * 6 + j) * .382 % 1) * (HB - 100) }); }
      if (!fu) for (k = 0; k < 2600 && P.length < 24 + 122; k++) { var a = X + 13 + h() * (W - 26), b = Y + 62 + h() * (HB - 75); if (P.every(function (p) { return Math.hypot(p.x - a, (p.y - b) * (p.u ? 1.15 : 1)) > (p.u ? 26 : 19); })) P.push({ u: 0, x: a, y: b, vx: 0, vy: 0, a: h() * 6, va: 0, r: 9 }); }
      s.k = 0;
    }
    SonW.def('sucre', {
      build: function (el, I) { var s = I.s; s.m = el.getAttribute('data-m'); el.innerHTML = corps([btn(s.m === 'fusion' ? 'Chauffer' : 'Ajouter le sucre', 'go')], {}); s.o = toile($('.mw-cv', el), 860, 860 * 400 / 880, 880); depart(s); clics(el, function () { depart(s); s.k = .001; }); if (s.m !== 'fusion') $('button', el).textContent = 'Rejouer'; },
      enter: function (el, I) { I.s.tp = null; depart(I.s); I.s.att = 0; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t), fu = s.m === 'fusion', P = s.P, h = s.h, i, j, n;
        if (!s.k) { s.att += dt; if (s.att > LIRE) s.k = .001; } else s.k += dt;
        var CH = 3.2, u = s.k ? s.k - (fu ? CH : 0) : -1, reste = P.filter(function (p) { return p.u && u < p.lib; }).length, Te = !fu ? 20 : u < 0 ? 20 + 166 * clamp(s.k / CH, 0, 1) : reste ? 186 : Math.min(195, 186 + 3 * (u - 5.8));
        for (n = 0; n < 2; n++) {
          var d = dt / 2; if (!d) break;
          for (i = 0; i < P.length; i++) {
            var p = P[i], li = !p.u || u > p.lib, vt = p.u ? (li ? 34 : fu ? 7 + 10 * (Te - 20) / 166 : 7) : 62, ex = Math.exp(-3 * d), K = vt * Math.sqrt(6 * d) * 3.5; p.vx = p.vx * ex + (h() - .5) * K; p.vy = p.vy * ex + (h() - .5) * K;
            if (!li) { p.vx += (p.sx - p.x) * 150 * d; p.vy += (p.sy - p.y) * 150 * d; } else if (p.u && fu) p.vy += 420 * d; else if (p.u) { p.vx += (p.tx - p.x) * 1.3 * d; p.vy += (p.ty - p.y) * 1.3 * d; }
            for (j = 0; j < i; j++) { var q = P[j], dx = q.x - p.x, dy = q.y - p.y, D = p.u && q.u ? (li || u > q.lib ? 27 : 20) : p.u || q.u ? 24 : 18.5, l2 = dx * dx + dy * dy; if (l2 < D * D) { var l = Math.sqrt(l2) || .1, f = (D - l) * 260 * d / l, mp = p.u ? .3 : 1, mq = q.u ? .3 : 1; p.vx -= dx * f * mp; p.vy -= dy * f * mp; q.vx += dx * f * mq; q.vy += dy * f * mq; } }
          }
          P.forEach(function (p) { var li = !p.u || u > p.lib, v = Math.hypot(p.vx, p.vy), vm = p.u ? 150 : 170, e = p.u ? 17 : 11; if (v > vm) { p.vx *= vm / v; p.vy *= vm / v; } p.x += p.vx * d; p.y += p.vy * d; p.x = clamp(p.x, X + e, X + W - e); p.y = clamp(p.y, fu ? Y + e : Y + 50 + e, SOL - (p.u ? 13 : 10)); if (li) { p.va = p.va * Math.exp(-2 * d) + (h() - .5) * 26 * Math.sqrt(d) * (p.u ? .5 : 1); p.a += p.va * d; } });
        }
        cadreRond(s.o, function (ctx) {
          ctx.clearRect(0, 0, 880, 400); ctx.fillStyle = grad(ctx, 0, SOL + 24, 0, 400, ['#38415f', '#1b2140']); ctx.fillRect(0, SOL + 26, 880, 60);
          var ch = fu && s.k > 0; ctx.fillStyle = grad(ctx, 0, SOL + 4, 0, SOL + 28, ['#59658c', '#2a3154']); rr(ctx, X - 32, SOL + 5, W + 64, 23, 7); ctx.fill();
          if (fu) { if (ch) { ctx.save(); ctx.shadowColor = '#ff5a2a'; ctx.shadowBlur = 26; } ctx.fillStyle = ch ? grad(ctx, 0, SOL, 0, SOL + 8, ['#ffa04a', '#ff4a2a']) : '#8792b8'; rr(ctx, X - 16, SOL + 1, W + 32, 7, 3); ctx.fill(); if (ch) ctx.restore(); }
          becher(ctx, X, Y, W, HB, true);
          if (!fu) { ctx.fillStyle = grad(ctx, 0, Y + 48, 0, SOL, ['rgba(90,180,255,.22)', 'rgba(40,120,230,.34)']); rr(ctx, X + 1, Y + 48, W - 2, HB - 49, 9); ctx.fill(); ctx.strokeStyle = 'rgba(160,215,255,.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X + 2, Y + 48); ctx.lineTo(X + W - 2, Y + 48); ctx.stroke(); }
          P.forEach(function (p) { if (!p.u) eau(ctx, p.x, p.y, .62, p.a); }); P.forEach(function (p) { if (p.u) sucre(ctx, p.x, p.y, p.a); });
          becher(ctx, X, Y, W, HB, false); thermometre(ctx, 690, 100, 190, .1 + .8 * Te / 200, fmt(Te) + ' °C');
          sucre(ctx, 52, 120, 0); txt(ctx, 'sucre', 84, 121, { size: 19, col: '#ffe0a0', align: 'left' }); if (!fu) { eau(ctx, 52, 166, .8, 0); txt(ctx, 'eau', 84, 167, { size: 19, col: '#ffb3ad', align: 'left' }); }
        });
        message(el, s, fu ? (!s.k ? 'Le sucre est <b>seul</b> dans le récipient.' : u < 0 ? 'On le chauffe : les molécules remuent de plus en plus, mais restent à leur place.' : reste ? 'À 186 °C, les molécules quittent leur place : le sucre <b>fond</b>.' : 'Le sucre est devenu <b>liquide</b> : ses molécules sont serrées, mais en désordre. Il n’y a pas d’eau.')
          : (!s.k ? 'Le sucre est plongé dans l’<b>eau</b>, sans être chauffé.' : reste ? 'Les molécules d’eau arrachent une à une les molécules de sucre.' : 'Les molécules de sucre sont dispersées parmi les molécules d’eau : le sucre est <b>dissous</b>, il n’a pas fondu.'));
      }
    });
  })();

  /* ================================================================= */
  /* Un kilogramme de glace dans un four à micro-ondes                     */
  /* ================================================================= */
  (function () {
    var P = 800, T0 = -18, CG = 2100, CE = 4180, CV = 2010, LF = 334e3, LV = 2265e3, TM = 125, ACC = 200, LIRE = 5;   /* ACC : 1 s à l'écran = 200 s d'expérience */
    var t1 = CG * -T0 / P, t2 = t1 + LF / P, t3 = t2 + CE * 100 / P, t4 = t3 + LV / P, t5 = t4 + CV * (TM - 100) / P;
    function etat(t) { if (t < t1) return [T0 + P * t / CG, 0, 0]; if (t < t2) return [0, (t - t1) / (t2 - t1), 0]; if (t < t3) return [P * (t - t2) / CE, 1, 0]; if (t < t4) { var f = (t - t3) / (t4 - t3); return [100, 1 - f, f]; } return [100 + P * (Math.min(t, t5) - t4) / CV, 0, 1]; }
    var GX = 432, GW = 410, GY = 44, GH = 290; function X(t) { return GX + t / 66 / 60 * GW; } function Y(T) { return GY + GH - (T + 25) / 155 * GH; }
    var Z = [[0, t1, '140,234,168'], [t1, t2, '110,215,200'], [t2, t3, '92,198,255'], [t3, t4, '150,185,220'], [t4, t5, '255,181,102']];
    function four(ctx, e, marche, t, tm) {
      var x = 24, y = 70, w = 340, h = 262, wx = x + 14, wy = y + 14, ww = 240, wh = h - 28, cx = wx + ww / 2, base = wy + wh - 22;
      ctx.fillStyle = 'rgba(0,0,0,.45)'; ell(ctx, x + w / 2, y + h + 8, w * .5, 8); ctx.fill(); ctx.fillStyle = grad(ctx, 0, y, 0, y + h, ['#dfe6f5', '#8f9bbf']); rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.fillStyle = '#4a5476'; rr(ctx, x + 22, y + h, 34, 8, 3); ctx.fill(); rr(ctx, x + w - 56, y + h, 34, 8, 3); ctx.fill();
      ctx.save(); rr(ctx, wx, wy, ww, wh, 10); ctx.clip(); var g = ctx.createRadialGradient(cx, wy + 40, 10, cx, wy + wh / 2, 190); g.addColorStop(0, marche ? '#ffe9b0' : '#3b4266'); g.addColorStop(.5, marche ? '#b9782f' : '#232a4c'); g.addColorStop(1, marche ? '#5a3312' : '#12162e'); ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
      if (marche) for (var i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(255,240,190,.35)'; ctx.lineWidth = 2; ctx.beginPath(); for (var k = 0; k <= 60; k++) ctx[k ? 'lineTo' : 'moveTo'](wx + k * 4, wy + 34 + i * 26 + 6 * Math.sin(k * .42 - t * 9 + i)); ctx.stroke(); }
      ctx.fillStyle = 'rgba(225,235,255,.55)'; ell(ctx, cx, base + 3, 92, 8); ctx.fill(); ctx.restore();
      var bw = 122, bh = 138; becher(ctx, cx - bw / 2, base - bh, bw, bh, true); var bout = e[0] >= 100 && e[1] > 0 && marche; echantillon(ctx, cx, base - 1, bw, bh, Math.max(0, 1 - e[1] - e[2]), e[1], bout, t);
      ctx.save(); rr(ctx, wx, wy, ww, wh, 10); ctx.clip(); if (e[2] > 0) vapeur(ctx, cx, base - bh * .35, 150, 150, t, .75); becher(ctx, cx - bw / 2, base - bh, bw, bh, false); ctx.restore();
      ctx.strokeStyle = '#6d789c'; ctx.lineWidth = 3; rr(ctx, wx, wy, ww, wh, 10); ctx.stroke();
      var px = wx + ww + 9, pw = x + w - px - 11; ctx.fillStyle = '#0b1420'; rr(ctx, px, y + 20, pw, 34, 6); ctx.fill(); var mn = Math.floor(tm / 60); txt(ctx, (mn < 10 ? '0' : '') + mn + ' min', px + pw / 2, y + 38, { size: 16, col: '#6dffb0' });
      ctx.fillStyle = '#5b668c'; [0, 1, 2, 3, 4, 5].forEach(function (b) { rr(ctx, px + 6 + (b % 2) * 32, y + 74 + Math.floor(b / 2) * 30, 24, 18, 5); ctx.fill(); }); ctx.fillStyle = marche ? '#ff6b4a' : '#4a5476'; disque(ctx, px + pw / 2, y + 212, 15); ctx.fill();
    }
    SonW.def('chauffe', {
      build: function (el, I) { var s = I.s; el.innerHTML = corps([btn('Chauffer', 'go', 'data-a="go"') + btn('Pause', '', 'data-a="pause"') + btn('Recommencer', '', 'data-a="re"')], {}); s.o = toile($('.mw-cv', el), 900, 900 * 410 / 880, 880); s.tm = 0; clics(el, function (b, a) { a = a('data-a'); if (a === 'go') { if (s.tm >= t5) s.tm = 0; s.on = 1; } else if (a === 'pause') s.on = 0; else { s.tm = 0; s.on = 0; } s.att = 99; }); },
      enter: function (el, I) { var s = I.s; s.tp = null; s.tm = 0; s.on = 0; s.att = 0; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t); if (s.att < LIRE) { s.att += dt; if (s.att >= LIRE) s.on = 1; } if (s.on) { s.tm += dt * ACC; if (s.tm >= t5) { s.tm = t5; s.on = 0; } } var e = etat(s.tm), tm = s.tm, i;
        cadreRond(s.o, function (ctx) {
          ctx.clearRect(0, 0, 880, 410); four(ctx, e, !!s.on, t, tm); txt(ctx, fmt(e[0]).replace('-', '−') + ' °C', 159, 36, { size: 32, col: '#fff', poids: 800 });
          Z.forEach(function (z) { if (tm <= z[0]) return; ctx.fillStyle = 'rgba(' + z[2] + ',.2)'; ctx.fillRect(X(z[0]), GY, X(Math.min(tm, z[1])) - X(z[0]), GH); if (z[1] < t5 && tm >= z[1]) { ctx.strokeStyle = 'rgba(200,215,255,.35)'; ctx.lineWidth = 1; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(X(z[1]), GY); ctx.lineTo(X(z[1]), GY + GH); ctx.stroke(); ctx.setLineDash([]); } });
          fleche(ctx, GX, GY + GH, GX, GY - 14, SLATE, 2, 11); fleche(ctx, GX, GY + GH, GX + GW + 22, GY + GH, SLATE, 2, 11); txt(ctx, 'température (°C)', GX - 6, 14, { size: 17, col: SLATE, align: 'left' }); txt(ctx, 'temps (min)', GX + GW + 22, 392, { size: 17, col: SLATE, align: 'right' });
          [0, 100].forEach(function (T) { txt(ctx, String(T), GX - 10, Y(T), { size: 18, align: 'right' }); ctx.strokeStyle = 'rgba(200,215,255,.22)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(GX, Y(T)); ctx.lineTo(GX + GW, Y(T)); ctx.stroke(); }); for (i = 0; i <= 60; i += 10) { ctx.fillStyle = SLATE; ctx.fillRect(X(i * 60) - 1, GY + GH, 2, 6); txt(ctx, String(i), X(i * 60), GY + GH + 19, { size: 16, col: SLATE }); }
          ctx.strokeStyle = '#ff6fa8'; ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); [0, t1, t2, t3, t4, t5].concat([tm]).filter(function (q) { return q <= tm; }).sort(function (a, b) { return a - b; }).forEach(function (q, k) { ctx[k ? 'lineTo' : 'moveTo'](X(q), Y(etat(q)[0])); }); ctx.stroke(); ctx.fillStyle = '#fff'; disque(ctx, X(tm), Y(e[0]), 6.5); ctx.fill();
          function vert(s, x, y, c) { ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2); txt(ctx, s, 0, 0, { size: 17, col: c, align: 'left' }); ctx.restore(); }
          if (tm > t1) { fleche(ctx, X(0) + 32, 72, X(t1 / 2), 72, ETAT.s, 1.6, 7); txt(ctx, 'solide', X(0) + 36, 72, { size: 17, col: ETAT.s, align: 'left' }); }
          if (tm > t1 + 200) vert('solide + liquide', X((t1 + t2) / 2), Y(0) - 14, '#8fe6d6'); if (tm > t2) txt(ctx, 'fusion', X(t1) + 5, Y(0) + 15, { size: 15, col: '#ff9cc4', align: 'left' });
          if (tm > t2 + 260) vert('liquide', X((t2 + t3) / 2) + 16, Y(0) + 32, ETAT.l); if (tm > t3 + 500) txt(ctx, 'vaporisation (ébullition)', X((t3 + t4) / 2), Y(100) - 17, { size: 18, col: '#ff9cc4' });
          if (tm > t3 + 900) txt(ctx, 'liquide + gaz', X((t3 + t4) / 2), Y(45), { size: 19, col: '#c3d6ef' }); if (tm >= t5) { txt(ctx, 'gaz', X(t4) - 34, Y(70), { size: 17, col: ETAT.g, align: 'right' }); fleche(ctx, X(t4) - 30, Y(70), X((t4 + t5) / 2), Y(70), ETAT.g, 1.6, 7); }
        });
        message(el, s, tm === 0 && !s.on ? 'Un kilogramme de glace à −18 °C, dans un four qui fournit 800 W à l’eau.' : tm < t1 ? 'La glace se réchauffe.' : tm < t2 ? 'La glace fond : la température reste à <b>0 °C</b>, tant qu’il reste de la glace.' : tm < t3 ? 'Toute la glace a fondu : l’eau liquide se réchauffe.' : tm < t4 ? 'L’eau bout : la température reste à <b>100 °C</b>, tant qu’il reste de l’eau liquide.' : tm < t5 ? 'Il n’y a plus que de la vapeur d’eau, qui se réchauffe.' : 'Deux <b>paliers</b> de température : un pour la fusion, un pour la vaporisation,<br>bien plus long.');
        var b = $('[data-a="go"]', el), tx = s.tm > 0 && s.tm < t5 && !s.on ? 'Reprendre' : 'Chauffer'; if (b.textContent !== tx) b.textContent = tx;
      }
    });
  })();

  /* ================================================================= */
  /* L'eau qui s'évapore prend de l'énergie à la peau                      */
  /* ================================================================= */
  (function () {
    var PEAU = 262, LIRE = 4, DUR = .33;
    function depart(s) {
      var h = hasard(31), M = [], i, j; [[205, 104, 78], [470, 122, 92], [712, 88, 66]].forEach(function (d) { for (i = 0; i < 7; i++) for (j = -8; j <= 8; j++) { var x = (j + (i % 2) / 2) * 23, y = i * 19 + 11; if (x * x / (d[1] - 10) / (d[1] - 10) + y * y / d[2] / d[2] < 1) M.push({ x: d[0] + x + (h() - .5) * 5, y: PEAU - y + (h() - .5) * 4, a: h() * 6, ph: h() * 6, o: y + h() * 26, vx: (h() - .5) * 130, vy: 150 + 120 * h(), w: (h() - .5) * 9 }); } });
      M.sort(function (a, b) { return b.o - a.o; }).forEach(function (m, i) { m.t = LIRE + i * DUR; }); s.M = M; s.fin = LIRE + M.length * DUR; s.u = 0;
    }
    SonW.def('evapo', {
      build: function (el, I) { el.innerHTML = corps([], {}); I.s.o = toile($('.mw-cv', el), 900, 900 * 380 / 880, 880); depart(I.s); },
      enter: function (el, I) { I.s.tp = null; depart(I.s); },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t); s.u += dt; if (s.u > s.fin + 5) depart(s); var u = s.u, f = clamp((u - LIRE) / (s.fin - LIRE), 0, 1), T = 33 - 5 * f;
        cadreRond(s.o, function (ctx) {
          ctx.clearRect(0, 0, 880, 380); function mel(a, b) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * f); }).join() + ')'; }
          ctx.fillStyle = grad(ctx, 0, PEAU, 0, 380, [mel([246, 176, 140], [196, 172, 190]), mel([232, 128, 104], [142, 120, 168])]); ctx.fillRect(0, PEAU, 880, 130); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(0, PEAU, 880, 5);
          ctx.strokeStyle = 'rgba(120,40,40,.18)'; ctx.lineWidth = 3; [30, 62].forEach(function (d, k) { ctx.beginPath(); for (var x = 0; x <= 880; x += 10) ctx[x ? 'lineTo' : 'moveTo'](x, PEAU + d + 6 * Math.sin(x / 34 + k * 2)); ctx.stroke(); });
          txt(ctx, 'peau : ' + fmt(T) + ' °C', 440, PEAU + 86, { size: 26, poids: 800, col: '#2a1220' });
          s.M.forEach(function (m) {
            var q = u - m.t, x = m.x + 1.6 * Math.sin(t * 6 + m.ph), y = m.y + 1.6 * Math.cos(t * 7 + m.ph), a = m.a + .3 * Math.sin(t * 3 + m.ph);
            if (q > 0) { x = m.x + m.vx * q; y = m.y - m.vy * q; a = m.a + m.w * q; if (y < -30) return; for (var j = 5; j > 0; j--) { ctx.fillStyle = 'rgba(255,190,110,' + (.26 - .045 * j) + ')'; disque(ctx, x - m.vx * .028 * j, y + m.vy * .028 * j, 8.5 - j); ctx.fill(); } }
            else if (q > -.9) { var k = 1 + q / .9; if (k < .7) { var z = k / .7, yy = PEAU + 34 + (m.y - PEAU - 34) * z; nuage(ctx, m.x, yy, 17, .95, '255,170,60'); ctx.fillStyle = '#fff3c8'; disque(ctx, m.x, yy, 4.5); ctx.fill(); } else { nuage(ctx, x, y, 26, .9, '255,170,60'); x += 2.5 * Math.sin(t * 50); } }
            eau(ctx, x, y, .82, a);
          });
        });
        message(el, s, u < LIRE ? 'Des gouttelettes d’eau sur la peau, vues de très près :<br>des <b>liaisons</b> retiennent les molécules les unes aux autres.' : f < 1 ? 'Pour s’échapper, chaque molécule doit rompre ces liaisons :<br>elle prend de l’<b>énergie</b> à la peau, qui se <b>refroidit</b>.' : 'Toute l’eau s’est évaporée : la peau est sèche, mais <b>plus froide</b>.');
      }
    });
  })();

  /* ================================================================= */
  /* Chaudière classique et chaudière à condensation                       */
  /* ================================================================= */
  (function () {
    var ROUGE = [255, 84, 66], BLEU = [70, 150, 255];
    function coul(q, a) { return 'rgba(' + ROUGE.map(function (v, i) { return Math.round(BLEU[i] + (v - BLEU[i]) * q); }).join() + ',' + (a == null ? 1 : a) + ')'; }
    /* serpentins : de l'arrivée d'eau froide à la sortie d'eau chaude */
    var A = [[352, 226], [306, 226], [306, 128], [274, 128], [274, 226], [242, 226], [242, 128], [210, 128], [210, 226], [178, 226], [178, 128], [146, 128], [146, 226], [128, 226], [128, 128], [84, 128]];
    A = [[352, 230], [300, 230], [300, 132], [266, 132], [266, 230], [232, 230], [232, 132], [198, 132], [198, 230], [164, 230], [164, 132], [84, 132]];
    var B = [[762, 296], [656, 296], [656, 260], [732, 260], [732, 224], [656, 224], [656, 188], [732, 188], [732, 152], [530, 152], [530, 112], [600, 112], [600, 80], [484, 80]];
    function mesure(L) { var c = [0], i; for (i = 1; i < L.length; i++) c.push(c[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); return c; }
    var cA = mesure(A), cB = mesure(B);
    function point(L, c, q) { var d = q * c[c.length - 1], i = 1; while (i < c.length - 1 && c[i] < d) i++; var u = (d - c[i - 1]) / (c[i] - c[i - 1]); return [L[i - 1][0] + (L[i][0] - L[i - 1][0]) * u, L[i - 1][1] + (L[i][1] - L[i - 1][1]) * u]; }
    function tuyau(ctx, L, c, t, saut) {   /* eau qui se réchauffe en avançant ; saut : part du chauffage due à la liquéfaction */
      var n = 150, i, p, q; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(8,12,30,.75)'; ctx.lineWidth = 15; ctx.beginPath(); L.forEach(function (a, i) { ctx[i ? 'lineTo' : 'moveTo'](a[0], a[1]); }); ctx.stroke(); ctx.lineWidth = 10;
      for (i = 0; i < n; i++) { p = point(L, c, i / n); q = point(L, c, (i + 1) / n); ctx.strokeStyle = coul(i / n); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,255,255,.75)'; for (i = 0; i < 16; i++) { p = point(L, c, (t * .055 + i / 16) % 1); disque(ctx, p[0], p[1], 2.4); ctx.fill(); } ctx.restore();
    }
    var h0 = hasard(6), FA = [], FB = [], i; for (i = 0; i < 26; i++) { FA.push([h0(), h0(), h0() * 6, h0()]); FB.push([h0(), h0(), h0() * 6, h0()]); }
    /* chemin d'une fumée dans la chaudière à condensation : monte à gauche, passe au-dessus de la cloison, redescend à droite */
    function chemin(q, d) { if (q < .42) return [512 + 100 * d, 318 - q / .42 * (222 + 20 * d)]; if (q < .58) { var u = (q - .42) / .16; return [512 + 100 * d + u * (150 + 0 * d), 96 - 20 * d - 14 * Math.sin(Math.PI * u) + u * (10 + 20 * d)]; } u = (q - .58) / .42; return [662 + 68 * d + 0 * u, 106 + u * 190]; }
    function goutte(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#6cc4ff'; ctx.beginPath(); ctx.moveTo(0, -1.7 * r); ctx.bezierCurveTo(.5 * r, -.8 * r, r, -.3 * r, r, .2 * r); ctx.arc(0, .2 * r, r, 0, Math.PI); ctx.bezierCurveTo(-r, -.3 * r, -.5 * r, -.8 * r, 0, -1.7 * r); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; disque(ctx, -.3 * r, .1 * r, r * .25); ctx.fill(); ctx.restore(); }
    SonW.def('chaudiere', {
      build: function (el, I) { el.innerHTML = corps([], {}); I.s.o = toile($('.mw-cv', el), 900, 900 * 420 / 880, 880); },
      enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t); s.u += dt;
        cadreRond(s.o, function (ctx) {
          ctx.clearRect(0, 0, 880, 420); txt(ctx, 'chaudière classique', 218, 22, { size: 21, poids: 800 }); txt(ctx, 'chaudière à condensation', 622, 22, { size: 21, poids: 800 });
          /* corps des chaudières */
          function corpsCh(x, y, w, h) { ctx.fillStyle = grad(ctx, 0, y, 0, y + h, ['rgba(190,62,48,.62)', 'rgba(150,70,62,.42)', 'rgba(80,60,90,.35)']); rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#8d99bf'; ctx.lineWidth = 6; rr(ctx, x, y, w, h, 16); ctx.stroke(); }
          ctx.fillStyle = 'rgba(190,62,48,.5)'; ctx.fillRect(196, 62, 44, 42); corpsCh(110, 100, 216, 250); ctx.fillStyle = '#8c4038'; ctx.fillRect(200, 95, 36, 10); ctx.strokeStyle = '#8d99bf'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(196, 60); ctx.lineTo(196, 100); ctx.moveTo(240, 60); ctx.lineTo(240, 100); ctx.stroke();
          corpsCh(502, 50, 246, 300);
          /* eau liquide recueillie */
          ctx.save(); rr(ctx, 505, 53, 240, 294, 13); ctx.clip(); ctx.fillStyle = 'rgba(70,160,255,.75)'; ctx.beginPath(); ctx.moveTo(634, 350); for (var x = 634; x <= 748; x += 6) ctx.lineTo(x, 324 + 2 * Math.sin(x / 11 + t * 3)); ctx.lineTo(748, 350); ctx.fill(); ctx.restore();
          ctx.fillStyle = '#5a668e'; rr(ctx, 622, 178, 14, 172, 5); ctx.fill();
          /* brûleurs */
          [[132, 304], [518, 610]].forEach(function (b, k) { ctx.fillStyle = '#aab4d4'; rr(ctx, b[0], 332, b[1] - b[0], 9, 3); ctx.fill(); for (var j = 0, n = k ? 5 : 8; j < n; j++) flamme(ctx, b[0] + (j + .5) * (b[1] - b[0]) / n, 333, 30, t, j * 1.7 + k, true); });
          /* fumées de la chaudière classique : la vapeur d'eau s'échappe par la cheminée */
          FA.forEach(function (f, j) { var q = (t * .16 + f[0]) % 1, x0 = 134 + 168 * f[1], xc = 206 + 24 * f[1], y, x; if (q < .72) { y = 312 - q / .72 * 200; x = x0 + (xc - x0) * Math.pow(q / .72, 3); } else { y = 112 - (q - .72) / .28 * 66; x = xc; } var al = Math.min(1, q * 8, (1 - q) * 8); nuage(ctx, x, y, 17, .2 * al); if (j % 2) { ctx.globalAlpha = al; eau(ctx, x, y, .62, f[2] + t * 2); ctx.globalAlpha = 1; } });
          tuyau(ctx, A, cA, t); tuyau(ctx, B, cB, t);
          /* fumées de la chaudière à condensation : la vapeur d'eau se liquéfie sur le tuyau froid */
          FB.forEach(function (f, j) {
            var q = (t * .11 + f[0]) % 1, liq = .68 + .24 * f[3], p, al = Math.min(1, q * 8); if (!(j % 4)) { p = chemin(q, f[1]); nuage(ctx, p[0], p[1], 20, .25 * al * Math.min(1, (1 - q) * 6)); return; }
            if (q < liq) { p = chemin(q, f[1]); nuage(ctx, p[0], p[1], 15, .16 * al); ctx.globalAlpha = al; eau(ctx, p[0], p[1], .62, f[2] + t * 2); ctx.globalAlpha = 1; }
            else { p = chemin(liq, f[1]); var d = (q - liq) / .11; if (d < .7) nuage(ctx, p[0], p[1], 14 + 22 * d, .9 * (1 - d / .7), '255,170,60'); var y = p[1] + 260 * d * d * .5 + 10 * d; if (y < 322) goutte(ctx, p[0], y, 6); }
          });
          /* entrées et sorties */
          fleche(ctx, 84, 132, 60, 132, '#ff6a54', 5, 15); txt(ctx, 'eau', 58, 158, { size: 17, col: '#ff8576' }); txt(ctx, 'chaude', 58, 177, { size: 17, col: '#ff8576' }); fleche(ctx, 384, 230, 358, 230, '#6cb4ff', 5, 15); txt(ctx, 'eau', 378, 256, { size: 17, col: '#86c2ff' }); txt(ctx, 'froide', 378, 275, { size: 17, col: '#86c2ff' });
          fleche(ctx, 218, 92, 218, 52, '#fff', 3, 12); txt(ctx, 'fumées avec', 254, 56, { size: 16, col: SLATE, align: 'left' }); txt(ctx, 'vapeur d’eau', 254, 76, { size: 16, col: SLATE, align: 'left' });
          fleche(ctx, 484, 80, 460, 80, '#ff6a54', 5, 15); txt(ctx, 'eau chaude', 448, 112, { size: 17, col: '#ff8576' }); fleche(ctx, 796, 296, 768, 296, '#6cb4ff', 5, 15); txt(ctx, 'eau froide', 812, 322, { size: 17, col: '#86c2ff' });
          ctx.fillStyle = '#1b2140'; ctx.fillRect(743, 232, 10, 22); fleche(ctx, 740, 243, 782, 243, '#fff', 3, 12); txt(ctx, 'fumées', 822, 184, { size: 16, col: SLATE }); txt(ctx, 'presque sans', 822, 204, { size: 16, col: SLATE }); txt(ctx, 'vapeur d’eau', 822, 224, { size: 16, col: SLATE });
          ctx.fillStyle = 'rgba(70,160,255,.75)'; ctx.fillRect(684, 346, 14, 22); fleche(ctx, 691, 368, 691, 392, '#6cb4ff', 4, 13); txt(ctx, 'eau liquide évacuée', 706, 396, { size: 16, col: '#86c2ff', align: 'left' });
          [218, 564].forEach(function (x) { ctx.fillStyle = '#aab4d4'; ctx.fillRect(x - 4, 340, 8, 28); fleche(ctx, x, 392, x, 372, '#fff', 3, 11); txt(ctx, 'combustible', x - 14, 396, { size: 16, col: SLATE, align: 'right' }); });
        });
        message(el, s, 'À droite, la vapeur d’eau devient liquide au contact du tuyau froid :<br>l’<b>énergie libérée</b> préchauffe l’eau.');
      }
    });
  })();

  /* ================================================================= */
  /* Les six changements d'état sur une échelle d'énergie                  */
  /* ================================================================= */
  (function () {
    var M = { s: [70, 392, 200], l: [350, 306, 200], g: [630, 128, 220] };
    function arc(ctx, L, col, q, t) {   /* L : départ, contrôle, arrivée ; q : part déjà tracée */
      if (q <= 0) return; var P = [], i, n = 40; for (i = 0; i <= n * q; i++) { var u = i / n, v = 1 - u; P.push([v * v * L[0] + 2 * u * v * L[2] + u * u * L[4], v * v * L[1] + 2 * u * v * L[3] + u * u * L[5]]); } if (P.length < 8) return;
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); P.forEach(function (p, i) { if (i < P.length - 3) ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.stroke(); ctx.restore(); var a = P[P.length - 5], b = P[P.length - 1]; fleche(ctx, a[0], a[1], b[0], b[1], col, 5, 20);
      if (q >= 1) { var k = P[Math.floor((t * .45 % 1) * (n - 4))]; ctx.fillStyle = '#fff'; disque(ctx, k[0], k[1], 4); ctx.fill(); }
    }
    SonW.def('echelle', {
      build: function (el, I) { var s = I.s; el.innerHTML = corps([], {}); s.o = toile($('.mw-cv', el), 900, 900 * 460 / 880, 880); s.B = {}; [['s', 14, 0], ['l', 14, 1.5], ['g', 7, 3]].forEach(function (e) { var m = M[e[0]]; s.B[e[0]] = matiere({ x: m[0], y: m[1] - (e[0] === 'g' ? 104 : 74), w: m[2], h: e[0] === 'g' ? 104 : 74, n: e[1], cols: 7, r: 8.6, g: e[1] + 2, T: e[2] }); }); },
      enter: function (el, I) { I.s.tp = null; I.s.a = I.s.b = 0; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t), n = etape(el); s.a = n > 0 ? Math.min(1, s.a + dt * .9) : 0; s.b = n > 1 ? Math.min(1, s.b + dt * .9) : 0;
        cadreRond(s.o, function (ctx) {
          ctx.clearRect(0, 0, 880, 460); fleche(ctx, 30, 440, 30, 20, SLATE, 3, 14); ctx.save(); ctx.translate(50, 24); txt(ctx, 'énergie', 0, 0, { size: 19, col: SLATE, align: 'left' }); ctx.restore();
          [['s', 'solide'], ['l', 'liquide'], ['g', 'gaz']].forEach(function (e) { var m = M[e[0]], B = s.B[e[0]]; ctx.strokeStyle = 'rgba(200,215,255,.22)'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.moveTo(32, m[1] + 6); ctx.lineTo(m[0], m[1] + 6); ctx.stroke(); ctx.setLineDash([]); ctx.save(); ctx.shadowColor = ETAT[e[0]]; ctx.shadowBlur = 16; ctx.fillStyle = ETAT[e[0]]; rr(ctx, m[0], m[1] + 2, m[2], 8, 4); ctx.fill(); ctx.restore(); B.pas(dt); B.dessine(ctx, true); txt(ctx, e[1], m[0] + m[2] / 2, m[1] + 30, { size: 23, col: ETAT[e[0]], poids: 800 }); });
          /* vers un état moins lié : l'énergie est reçue */
          arc(ctx, [240, 312, 270, 226, 352, 226], ENDO, s.a, t); arc(ctx, [520, 226, 560, 150, 622, 112], ENDO, s.a, t); arc(ctx, [150, 308, 170, 60, 616, 58], ENDO, s.a, t);
          /* vers un état plus lié : l'énergie est cédée */
          arc(ctx, [340, 330, 312, 386, 282, 392], EXO, s.b, t); arc(ctx, [664, 176, 650, 262, 566, 288], EXO, s.b, t); arc(ctx, [616, 34, 120, 26, 116, 306], EXO, s.b, t);
          if (s.a > .5) { txt(ctx, 'fusion', 262, 248, { size: 21, col: ENDO, poids: 800, align: 'right' }); txt(ctx, 'vaporisation', 536, 168, { size: 21, col: ENDO, poids: 800, align: 'right' }); txt(ctx, 'sublimation', 398, 120, { size: 21, col: ENDO, poids: 800 }); }
          if (s.b > .5) { txt(ctx, 'solidification', 338, 384, { size: 21, col: EXO, poids: 800, align: 'left' }); txt(ctx, 'liquéfaction', 660, 256, { size: 21, col: EXO, poids: 800, align: 'left' }); txt(ctx, 'condensation', 206, 58, { size: 21, col: EXO, poids: 800, align: 'center' }); }
        });
        message(el, s, !n ? 'Moins les molécules sont liées entre elles, plus l’énergie de l’échantillon est grande.' : n === 1 ? 'Vers un état moins lié, il faut <b>fournir</b> de l’énergie : changements d’état <b class="endo">endothermiques</b>.' : 'Vers un état plus lié, de l’énergie est <b>libérée</b> : changements d’état <b class="exo">exothermiques</b>.');
      }
    });
  })();

  /* ================================================================= */
  /* Q = m × L                                                             */
  /* ================================================================= */
  (function () {
    var C = [['fusion', 334, 's', 'l'], ['solidification', -334, 'l', 's'], ['vaporisation', 2265, 'l', 'g'], ['liquéfaction', -2265, 'g', 'l']];
    function poser(el, s) {
      var c = C[s.i], Q = c[1] * s.m, sec = Math.abs(Q) / 2, mn = Math.round(sec / 60), du = mn >= 60 ? Math.floor(mn / 60) + ' h ' + (mn % 60 < 10 ? '0' : '') + mn % 60 + ' min' : sec >= 60 ? mn + ' min' : fmt(sec) + ' s'; choisir(el, 'data-i', s.i); $('.w-val', el).textContent = fmt(s.m, 1) + ' kg';
      message(el, s, '<i>Q</i> = <i>m</i> × <i>L</i> = ' + fmt(s.m, 1) + ' × ' + (Q < 0 ? '(−' + fmt(-c[1]) + ')' : fmt(c[1])) + ' ≈ <b class="' + (Q < 0 ? 'exo' : 'endo') + '">' + (Q < 0 ? '−' : '') + fmt(Math.abs(Q)) + ' kJ</b><br>C’est l’énergie que fournit une bouilloire de 2 000 W en ' + du + ' environ.');
    }
    SonW.def('energie', {
      build: function (el, I) { var s = I.s; s.i = 0; s.m = 1; el.innerHTML = corps(['<span class="w-lab">eau :</span>' + C.map(function (c, i) { return btn(c[0], '', 'data-i="' + i + '"'); }).join(''), '<span class="mw-sl"><span class="w-lab">masse</span><input type="range" class="w-range" min="0.1" max="5" step="0.1" value="1" aria-label="masse"><span class="w-val" style="min-width:4em;text-align:left"></span></span>'], {}); s.o = toile($('.mw-cv', el), 860, 860 * 350 / 880, 880); clics(el, function (b, a) { s.i = +a('data-i'); s.u = 0; poser(el, s); }); $('input', el).addEventListener('input', function () { s.m = +this.value; poser(el, s); }); poser(el, s); },
      enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t), c = C[s.i], Q = c[1] * s.m; s.u += dt; var f = lisse(((s.u % 8) - 1) / 5.4), k = Math.pow(s.m / 5, 1 / 3), w = 250 * k, h = 240 * k;   /* bécher à l'échelle de la masse */
        cadreRond(s.o, function (ctx) {
          ctx.clearRect(0, 0, 880, 350); var x = 440, sol = 306, fs = c[2] === 's' ? 1 - f : c[3] === 's' ? f : 0, fl = c[2] === 'l' ? 1 - f : c[3] === 'l' ? f : 0, fg = 1 - fs - fl;
          ctx.fillStyle = grad(ctx, 0, sol, 0, 350, ['#38415f', '#1b2140']); ctx.fillRect(0, sol + 2, 880, 60); becher(ctx, x - w / 2, sol - h, w, h, true); echantillon(ctx, x, sol - 1, w, h, fs, fl, c[2] === 'l' && c[3] === 'g' && f > 0 && f < 1, t);
          if (c[2] === 'g' || c[3] === 'g') vapeur(ctx, x, sol - h * .45, w * .9, h * .75, c[2] === 'g' ? -t % 50 + 50 : t, .3 + .6 * (c[2] === 'g' ? fg : Math.sin(Math.PI * f))); becher(ctx, x - w / 2, sol - h, w, h, false);
          var ep = 3 + 1.75 * Math.log(1 + Math.abs(Q) / 60), on = f > 0 && f < 1, y = Math.max(sol - h * .3, 200), g = x - w / 2 - 14, d = x + w / 2 + 14; ctx.globalAlpha = on ? 1 : .35;
          if (Q > 0) { chaleur(ctx, g - 140, y, g, y, t, ep, ENDO); chaleur(ctx, d + 140, y, d, y, t, ep, ENDO); } else { chaleur(ctx, g, y, g - 140, y, t, ep, EXO); chaleur(ctx, d, y, d + 140, y, t, ep, EXO); } ctx.globalAlpha = 1;
          txt(ctx, Q > 0 ? 'énergie reçue' : 'énergie cédée', 20, 28, { size: 22, col: Q > 0 ? ENDO : EXO, poids: 800, align: 'left' }); txt(ctx, (Q < 0 ? '−' : '') + fmt(Math.abs(Q)) + ' kJ', 860, 30, { size: 32, col: Q > 0 ? ENDO : EXO, poids: 800, align: 'right' });
        });
      }
    });
  })();
})();
