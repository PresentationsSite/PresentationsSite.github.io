/*
 * Présentation « La réaction chimique » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 * Les expériences reprennent les animations de la page de cours coursphychi.github.io/2nde/cours/reaction, adaptées aux diapos.
 *
 *   herobal     page de titre : trois erlenmeyers dont les ballons se gonflent
 *   ballons     data-r="bic" (bicarbonate + vinaigre) ou "mg" (magnésium + acide chlorhydrique)
 *               data-m="avant" (poudre dans les ballons), "apres" (on verse la poudre), "recap" (quantités de matière, 2 fragments .cpt)
 *   chaux       test du dioxyde de carbone à l'eau de chaux (1 fragment .cpt)
 *   bbt         le bleu de bromothymol, avec et sans ions oxonium
 *   ajuster     coefficients d'une équation de réaction (placé par le shortcode ajuster, 1 fragment .cpt : solution)
 *   limite      data-r="sandwich", "propane" ou "alu" : quel réactif est épuisé le premier ?
 *   effet       data-e="exo", "endo" ou "ath" : transfert d'énergie thermique avec l'environnement
 *   thermo      température au cours du temps, pour plusieurs masses de réactif limitant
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
  var SLATE = '#cfd6f5', FONT = 'Outfit, sans-serif', PI2 = 2 * Math.PI;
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
  function thermometre(ctx, x, y, h, f, s, col) {   /* (x, y) : haut du tube ; f : remplissage de 0 à 1 */
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(225,235,255,.9)'; ctx.lineWidth = 17; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.stroke(); disque(ctx, x, y + h + 12, 17); ctx.fillStyle = 'rgba(225,235,255,.9)'; ctx.fill();
    ctx.strokeStyle = '#141a3a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.stroke(); ctx.fillStyle = col || '#ff5a55'; disque(ctx, x, y + h + 12, 13); ctx.fill(); ctx.strokeStyle = col || '#ff5a55'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y + h + 8); ctx.lineTo(x, y + h * (1 - clamp(f, 0, 1))); ctx.stroke();
    ctx.restore(); if (s) txt(ctx, s, x, y - 26, { size: 21, poids: 800 });
  }
  function nuage(ctx, x, y, r, al, rgb) { var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + (rgb || '235,242,255') + ',' + al + ')'); g.addColorStop(1, 'rgba(' + (rgb || '235,242,255') + ',0)'); ctx.fillStyle = g; disque(ctx, x, y, r); ctx.fill(); }
  /* énergie thermique qui passe : flèche ondulée de (x1, y1) à (x2, y2) */
  function chaleur(ctx, x1, y1, x2, y2, t, w, col) {
    var d = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), L = w * 2.6, i; if (d < L + 4) return; ctx.save(); ctx.translate(x1, y1); ctx.rotate(a); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    for (i = 0; i <= 40; i++) { var q = i / 40 * (d - L * .8), e = Math.min(1, i / 6, (40 - i) / 6); ctx[i ? 'lineTo' : 'moveTo'](q, Math.sin(q / (w * 1.9) - t * 7) * w * .75 * e); } ctx.stroke(); ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d - L, -L * .55); ctx.lineTo(d - L, L * .55); ctx.closePath(); ctx.fill(); ctx.restore();
  }

  /* ------------------------------------------------------------------ erlenmeyer, ballon de baudruche et poudre
     x : axe, b : bas, w : largeur, h : hauteur de l'erlenmeyer */
  function contour(ctx, x, b, w, h) { var c = w * .13, k = h * .27, r = w * .11; ctx.beginPath(); ctx.moveTo(x - c, b - h); ctx.lineTo(x - c, b - h + k); ctx.lineTo(x - w / 2 + r * .3, b - r * 1.3); ctx.quadraticCurveTo(x - w / 2 - r * .2, b, x - w / 2 + r * 1.1, b); ctx.lineTo(x + w / 2 - r * 1.1, b); ctx.quadraticCurveTo(x + w / 2 + r * .2, b, x + w / 2 - r * .3, b - r * 1.3); ctx.lineTo(x + c, b - h + k); ctx.lineTo(x + c, b - h); }
  /* contenu : liq = [couleur du haut, couleur du bas] ; poudre : 0 à 1 ; bulles : 0 à 1 */
  function erlen(ctx, x, b, w, h, o) {
    var i, nv = b - h * .4, t = o.t || 0;
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ell(ctx, x, b + 2, w * .56, w * .055); ctx.fill();
    ctx.save(); contour(ctx, x, b, w, h); ctx.closePath(); ctx.fillStyle = 'rgba(190,215,255,.10)'; ctx.fill(); ctx.clip();
    if (o.liq) {
      var bu = o.bulles || 0; ctx.fillStyle = grad(ctx, 0, nv, 0, b, o.liq); ctx.beginPath(); ctx.moveTo(x - w, b + 4); for (i = 0; i <= 20; i++) ctx.lineTo(x - w / 2 + i * w / 20, nv + (1 + 2 * bu) * Math.sin(i * 1.1 + t * (2 + 9 * bu)) * w / 90); ctx.lineTo(x + w, b + 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.22)'; ell(ctx, x, nv, w * .32, w * .022); ctx.fill();
    }
    if (o.poudre > .004) tas(ctx, x, b, w, o.poudre, o.col, o.g || 3);
    if (o.bulles > .01) {
      for (i = 0; i < 26; i++) { if (i / 26 > o.bulles) break; var q = (t * (.9 + (i % 5) * .16) + i * .618) % 1, u = ((i * .381966) % 1) - .5; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = w / 110; disque(ctx, x + u * w * (.8 - .22 * q) + w * .015 * Math.sin(t * 9 + i), b - 4 - q * (b - nv - 5), w * (.012 + .022 * q)); ctx.fill(); ctx.stroke(); }
      for (i = 0; i < 22; i++) { var a = (i * .618) % 1; ctx.fillStyle = 'rgba(255,255,255,' + .55 * o.bulles + ')'; disque(ctx, x + (a - .5) * w * .66, nv - w * .015 - w * .03 * o.bulles * Math.abs(Math.sin(i * 2.3 + t * 5)), w * (.018 + .016 * ((i * .37) % 1))); ctx.fill(); }   /* mousse */
    }
    ctx.restore(); ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; contour(ctx, x, b, w, h); ctx.closePath(); ctx.strokeStyle = 'rgba(205,225,255,.85)'; ctx.lineWidth = Math.max(1.6, w / 48); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(2, w / 32); ctx.beginPath(); ctx.moveTo(x - w * .075, b - h * .93); ctx.lineTo(x - w * .075, b - h * .71); ctx.lineTo(x - w * .335, b - h * .15); ctx.stroke(); ctx.restore();
  }
  /* poudre au fond : un tas régulier, à la surface irrégulière */
  function tas(ctx, x, b, w, f, col, g) {
    var h = hasard(g * 91 + 7), H = w * .30 * Math.sqrt(f), L = w * (.2 + .2 * Math.sqrt(f)), i, n = Math.round(60 + 190 * f);
    ctx.fillStyle = col[1]; ctx.beginPath(); ctx.moveTo(x - L, b); ctx.quadraticCurveTo(x - L * .35, b - H * .55, x, b - H); ctx.quadraticCurveTo(x + L * .35, b - H * .55, x + L, b); ctx.closePath(); ctx.fill();
    for (i = 0; i < n; i++) { var u = h() * 2 - 1, m = H * Math.pow(1 - Math.abs(u), 1.25), y = b - Math.pow(h(), .8) * m, r = w * (.009 + .009 * h()); ctx.fillStyle = col[i % 3 ? 0 : 2]; disque(ctx, x + u * L, y, r); ctx.fill(); }
  }
  /* ballon : th = angle dont il retombe (0 : dressé), e = gonflement de 0 à 1, r = rayon une fois gonflé */
  function ballon(ctx, x, y, w, th, e, r, C, pdr) {
    var c = w * .145, A = (1 - e) * w * .82 + e * 2.15 * r, B = (1 - e) * w * .135 + e * r, n = 34, G = [], D = [], i, m = Math.sin(Math.min(th, Math.PI / 2)), P1 = [w * .10 * m, -A * (.5 - .16 * m)], pd = Math.max(0, -Math.cos(th)), P2 = [P1[0] + A * (.62 * Math.sin(th) + .2 * pd), P1[1] - A * .5 * Math.cos(th) * (1 + .75 * pd)];
    for (i = 0; i <= n; i++) {
      var s = 1 - Math.pow(1 - i / n, 1.7), a = (1 - s) * (1 - s), k = 2 * s * (1 - s), d = s * s, px = k * P1[0] + d * P2[0], py = k * P1[1] + d * P2[1], dx = 2 * (1 - s) * P1[0] + 2 * s * (P2[0] - P1[0]), dy = 2 * (1 - s) * P1[1] + 2 * s * (P2[1] - P1[1]), l = Math.hypot(dx, dy) || 1;
      var lw = c * Math.pow(1 - s, 3) + B * (s < .58 ? Math.pow(Math.sin(Math.PI / 2 * s / .58), 1.15) : Math.sqrt(Math.max(0, 1 - Math.pow((s - .58) / .42, 2)))) * (1 + (1 - e) * .28 * Math.sin(s * 9)); G.push([x + px + dy / l * lw, y + py - dx / l * lw]); D.push([x + px - dy / l * lw, y + py + dx / l * lw]);
    }
    var T = G.concat(D.reverse()), cx = x + P1[0] * (1 - e), cy = y - A * .56;
    ctx.save(); ctx.beginPath(); T.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.closePath();
    if (e > .04) { var g = ctx.createRadialGradient(cx - B * .38, cy - B * .45, B * .05, cx, cy, Math.max(A * .62, B * 1.1)); g.addColorStop(0, C[0]); g.addColorStop(.45, C[1]); g.addColorStop(1, C[2]); ctx.fillStyle = g; } else ctx.fillStyle = grad(ctx, x, y - A * .5, x + w * .5, y + A * .3, [C[1], C[2]]);
    ctx.fill(); ctx.strokeStyle = C[2]; ctx.lineWidth = Math.max(1, w / 90); ctx.stroke();
    if (pdr > .01) { ctx.clip(); var q = hasard(5), tx = x + P2[0], ty = y + P2[1]; for (i = 0; i < 70 * pdr; i++) { ctx.fillStyle = 'rgba(255,255,255,.32)'; disque(ctx, tx - w * .02 + (q() - .5) * w * .26, ty - q() * w * (.12 + .3 * pdr), w * .013); ctx.fill(); } }
    ctx.restore();
    if (e > .15) { ctx.save(); ctx.globalAlpha = .55 * clamp((e - .15) * 2, 0, 1); ctx.fillStyle = '#fff'; ell(ctx, x - B * .42, y - A * .74, B * .11, B * .22, .5); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = C[2]; rr(ctx, x - w * .155, y - w * .03, w * .31, w * .12, w * .04); ctx.fill(); ctx.fillStyle = C[1]; rr(ctx, x - w * .155, y - w * .03, w * .31, w * .05, w * .025); ctx.fill();
  }
  var ROUGE = ['#ffb9ab', '#ee4a38', '#a81f1a'], BLEU = ['#b5dcff', '#3b8be6', '#154a9c'], JAUNE = ['#fff0b8', '#ffbe3a', '#c07a08'], BLANC = ['#ffffff', '#c6cfe4', '#e6ebf7'], GRIS = ['#b9c2d4', '#66708a', '#8e98b0'];
  var VIN = ['rgba(150,215,240,.50)', 'rgba(70,160,205,.62)'];
  /* une expérience à l'instant u (s) : u < 0 poudre dans le ballon ; elle tombe vers 1 s, puis le gaz se dégage pendant 5 s */
  var DUREE = 7;
  function reaction(ctx, x, b, w, h, r, u, t, o) {
    var th = 2.75 * (1 - lisse(u / 1.3)) + (u < 0 ? .05 * Math.sin(t * 1.3 + x) : 0), ch = clamp((u - .9) / .9, 0, 1), e = clamp((u - 1.5) / (DUREE - 1.7), 0, 1), av = 1 - Math.pow(1 - e, 2.4), bu = u < 1.3 ? 0 : clamp((u - 1.3) / .4, 0, 1) * clamp((DUREE - .2 - u) / 1.6, 0, 1), i;
    erlen(ctx, x, b, w, h, { liq: o.liq(av), bulles: bu, poudre: ch * (o.p * (1 - av) + o.reste * av), col: o.col, t: t + x, g: o.g });
    if (u > .75 && u < 2.1) { ctx.fillStyle = o.col[0]; var q = hasard(17 + (o.g || 0)); for (i = 0; i < 26 + 60 * o.p; i++) { var d = u - .8 - q() * .75, dx = (q() - .5) * w * .17, y = b - h * 1.02 + 260 * d * d * h / 130; if (d > 0 && y < b - h * .4) { disque(ctx, x + dx, y, w * .012); ctx.fill(); } } }
    ballon(ctx, x, b - h, w, th, av * clamp(o.gaz * 4, 0, 1), r * Math.cbrt(o.gaz), o.bal, o.p * (1 - clamp((u - .8) / .8, 0, 1)));
    return av;
  }
  function paillasse(ctx, y, W, H) { ctx.fillStyle = grad(ctx, 0, y, 0, y + 12, ['#59658f', '#343c62']); ctx.fillRect(0, y, W, 12); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, y, W, 1.5); if (H) { ctx.fillStyle = 'rgba(16,20,48,.85)'; ctx.fillRect(0, y + 12, W, H - y - 12); } }

  /* ------------------------------------------------------------------ page de titre */
  SonW.def('herobal', {
    build: function (el, I) { I.s.o = toile(el, 620, 300, 620); },
    enter: function (el, I) { I.s.tp = null; I.s.u = -1; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx; s.u += horloge(s, t); if (s.u > 17) s.u = -1.4; ctx.clearRect(0, 0, 620, 300); ctx.save(); ctx.globalAlpha = clamp(Math.min((s.u + 1.4) / .7, (17 - s.u) / .7), 0, 1);
      [[130, .33, ROUGE], [300, .66, JAUNE], [480, 1, BLEU]].forEach(function (E, i) { reaction(ctx, E[0], 288, 104, 118, 74, s.u - i * .35, t, { liq: function () { return VIN; }, p: .25 + .5 * E[1], reste: 0, col: BLANC, gaz: E[1], bal: E[2], g: i + 1 }); });
      ctx.restore();
    }
  });

  /* ------------------------------------------------------------------ les ballons */
  function melange(a, b, k) { return 'rgba(' + a.map(function (v, i) { return i < 3 ? Math.round(v + (b[i] - v) * k) : v; }).join(',') + ')'; }
  var EXP = {
    bic: { A: [2, 4, 6, 8, 10, 12], n: [24, 47, 71, 95, 120, 140], nb: 83, k: 1, col: BLANC, bal: ROUGE, r: 58, liq: function () { return VIN; }, nA: 'NaHCO₃', nB: 'CH₃COOH', nC: 'CO₂',
      m0: 'Chaque ballon contient de l’hydrogénocarbonate de sodium, et chaque erlenmeyer du vinaigre.', m1: 'On redresse les ballons : la poudre tombe dans le vinaigre.', m2: 'Effervescence : un gaz se dégage et gonfle les ballons.', m3: 'À partir du 4<sup>e</sup>, les ballons ont tous la <b>même taille</b>,<br>et il reste de la poudre au fond des erlenmeyers.',
      r: 57, R: ['Quantités de matière des réactifs, dans l’état initial.', 'La quantité de dioxyde de carbone formée augmente, puis reste la même.', 'En rose, le <b class="lim">réactif limitant</b> : le dioxyde de carbone formé<br>est toujours en même quantité que lui.'] },
    mg: { n: [13, 25, 50, 100], nb: 100, k: 2, col: GRIS, bal: BLEU, r: 74, nA: 'Mg', nB: 'H₃O⁺', nC: 'H₂',
      liq: function (av, q) { var f = q * 2 >= 100 ? lisse((av - .55) / .45) : 0; return [melange([235, 215, 90, .5], [70, 200, 120, .5], f), melange([215, 185, 40, .62], [30, 150, 90, .62], f)]; },
      m0: 'Chaque ballon contient de la poudre de magnésium, et chaque erlenmeyer<br>de l’acide chlorhydrique et quelques gouttes de BBT.', m1: 'On redresse les ballons : le magnésium tombe dans l’acide.', m2: 'Le magnésium réagit : un gaz se dégage et gonfle les ballons.', m3: 'Le BBT devient <b>vert</b> dans les erlenmeyers 3 et 4 : il n’y a plus d’ions H₃O⁺.<br>Il reste du magnésium dans le 4<sup>e</sup>.',
      R: ['Quantités de matière des réactifs, dans l’état initial.', 'La quantité de dihydrogène formée augmente, puis reste la même.', 'En rose, le <b class="lim">réactif limitant</b>. Dans l’erlenmeyer 3, les deux réactifs<br>sont entièrement consommés.'] }
  };
  SonW.def('ballons', {
    build: function (el, I) {
      var s = I.s; s.E = EXP[el.dataset.r]; s.m = el.dataset.m || 'apres';
      el.innerHTML = corps(s.m === 'apres' ? [btn('Verser la poudre', 'go', 'data-a="go"') + btn('Recommencer', '', 'data-a="re"')] : []); s.H = s.m === 'recap' ? 452 : s.m === 'avant' ? 332 : 424; s.o = toile($('.mw-cv', el), 880, s.H, 880);
      clics(el, function (b, A) { s.u = A('data-a') === 'go' ? 0 : -1; s.att = A('data-a') === 'go' ? 0 : 1e9; });
    },
    enter: function (el, I) { I.s.tp = null; I.s.u = -1; I.s.att = 6; },
    tick: function (el, I, t) {
      var s = I.s, reel = s.tp == null ? 0 : Math.min(.5, t - s.tp), E = s.E, o = s.o, ctx = o.ctx, dt = horloge(s, t), n = E.n.length, L = 132, cw = (880 - L) / n, av = s.m === 'avant', w = av ? 98 : n > 4 ? 82 : 98, h = w * 1.14, B = av ? 238 : 330, k = s.m === 'recap' ? etape(el) : 0, mm = '\u00a0mmol';
      if (s.m === 'apres') { if (s.u < 0) { s.att -= reel; if (s.att <= 0) s.u = 0; } else s.u = Math.min(s.u + dt, DUREE + 1); } else s.u = s.m === 'recap' ? DUREE + 1 : -1;
      ctx.clearRect(0, 0, 880, s.H); cadreRond(o, function () {
        paillasse(ctx, B, 880, s.H);
        E.n.forEach(function (q, i) {
          var x = L + (i + .5) * cw, gaz = Math.min(q, E.nb / E.k), gm = E.nb / E.k, lim = q * E.k <= E.nb ? (q * E.k === E.nb ? 2 : 0) : 1;
          reaction(ctx, x, B, w, h, E.r, s.u < 0 ? -1 : s.u - i * .12, t, { liq: function (av) { return E.liq(av, q); }, p: q / E.n[n - 1], reste: Math.max(0, q - gm) / E.n[n - 1], col: E.col, gaz: gaz / gm, bal: E.bal, g: i + 1 });
          function ligne(m, j, on) { txt(ctx, m, x, B + 34 + j * 28, { size: 18.5, poids: on ? 800 : 600, col: on ? '#ff8ac6' : k > 1 && j < 2 ? '#8e98bd' : '#fff' }); }
          if (s.m === 'recap') { ligne(fmt(q), 0, k > 1 && lim !== 1); ligne(fmt(E.nb), 1, k > 1 && lim !== 0); if (k > 0) txt(ctx, fmt(gaz), x, B + 100, { size: 20, poids: 800, col: '#ffad66' }); }
          else if (E.A) { ligne(fmt(E.A[i], 1) + '\u00a0g', 0); ligne('100\u00a0mL', 1); } else { ligne(q + mm, 0); ligne('0,10\u00a0mol', 1); }
        });
        var T = s.m === 'recap' ? [E.nA, E.nB] : [E.nA, E.A ? 'vinaigre' : 'acide']; T.forEach(function (m, j) { txt(ctx, m + (s.m === 'recap' ? ' (mmol)' : ''), 16, B + 34 + j * 28, { size: 16, col: SLATE, align: 'left' }); });
        if (s.m === 'recap') { ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(14, B + 81); ctx.lineTo(866, B + 81); ctx.stroke(); if (k > 0) txt(ctx, E.nC + ' (mmol)', 16, B + 100, { size: 16, col: '#ffad66', align: 'left' }); }
      });
      message(el, s, s.m === 'recap' ? E.R[Math.min(k, 2)] : s.u < 0 ? E.m0 : s.u < 1.6 ? E.m1 : s.u < DUREE + .5 ? E.m2 : E.m3);
    }
  });

  /* ------------------------------------------------------------------ test du dioxyde de carbone */
  SonW.def('chaux', {
    build: function (el, I) { el.innerHTML = corps([]); I.s.o = toile($('.mw-cv', el), 640, 320, 640); },
    enter: function (el, I) { I.s.tp = null; I.s.u = -1; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), i; if (!etape(el)) s.u = -1; else s.u = Math.max(0, s.u) + dt; var on = s.u >= 0, bu = on ? clamp(s.u / .8, 0, 1) : 0, tr = clamp((s.u - 2) / 7, 0, 1), X = 200, Y = 292;
      ctx.clearRect(0, 0, 640, 320); cadreRond(s.o, function () {
        paillasse(ctx, Y, 640, 320); erlen(ctx, X, Y, 150, 168, { liq: VIN, bulles: bu, poudre: .3 * (1 - clamp(s.u / 14, 0, .8)), col: BLANC, t: t });
        /* eau de chaux */
        var bx = 430, by = 172, bw = 74, bh = 114, q = lisse(tr), nv = by + 26; ctx.fillStyle = 'rgba(0,0,0,.4)'; ell(ctx, bx, Y + 1, 46, 5); ctx.fill();
        ctx.save(); rr(ctx, bx - bw / 2, by - 30, bw, bh + 36, 14); ctx.clip(); ctx.fillStyle = 'rgba(190,215,255,.09)'; ctx.fillRect(bx - 50, by - 40, 100, 200); ctx.fillStyle = melange([150, 205, 235, .34], [240, 244, 250, .34], q); ctx.fillRect(bx - 50, nv, 100, 140); ctx.fillStyle = 'rgba(244,247,252,' + .62 * q + ')'; ctx.fillRect(bx - 50, nv, 100, 140);
        for (i = 0; i < 22 * q; i++) nuage(ctx, bx + (((i * .618) % 1) - .5) * 70, nv + 10 + ((i * .37 + t * .02) % 1) * 80, 15, .3); ctx.restore();
        /* tube de dégagement */
        ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; [['rgba(205,225,255,.85)', 11], ['#141a3a', 7], ['rgba(190,215,255,.2)', 7]].forEach(function (c) { ctx.strokeStyle = c[0]; ctx.lineWidth = c[1]; ctx.beginPath(); ctx.moveTo(X, Y - 145); ctx.lineTo(X, 78); ctx.quadraticCurveTo(X, 58, X + 20, 58); ctx.lineTo(bx - 20, 58); ctx.quadraticCurveTo(bx, 58, bx, 78); ctx.lineTo(bx, by + 88); ctx.stroke(); });
        if (on) { var P = [[X, Y - 145], [X, 60], [bx, 60], [bx, by + 88]], LL = [87, bx - X, by + 28], T = LL[0] + LL[1] + LL[2]; for (i = 0; i < 12; i++) { var d = ((t * .22 + i / 12) % 1) * T; if (d > s.u * 180) continue; for (var k = 0; k < 2 && d > LL[k]; k++) d -= LL[k]; ctx.fillStyle = 'rgba(255,255,255,.65)'; disque(ctx, P[k][0] + (P[k + 1][0] - P[k][0]) * d / LL[k], P[k][1] + (P[k + 1][1] - P[k][1]) * d / LL[k], 2.2); ctx.fill(); } }
        ctx.restore(); ctx.fillStyle = grad(ctx, X - 20, 0, X + 20, 0, ['#b9835a', '#e0b080', '#8d5e3a']); rr(ctx, X - 23, Y - 180, 46, 26, 5); ctx.fill();
        if (s.u > 1.4) for (i = 0; i < 9; i++) { var z = (t * .75 + i / 9) % 1; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 1.4; disque(ctx, bx + 9 * Math.sin(i * 2.4 + z * 5) * (z + .3), by + 86 - z * 60, 2.5 + 2.4 * z); ctx.fill(); ctx.stroke(); }
        ctx.strokeStyle = 'rgba(205,225,255,.85)'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(bx - bw / 2 - 5, by - 34); ctx.quadraticCurveTo(bx - bw / 2, by - 32, bx - bw / 2, by - 22); ctx.lineTo(bx - bw / 2, Y - 14); ctx.quadraticCurveTo(bx - bw / 2, Y, bx - bw / 2 + 14, Y); ctx.lineTo(bx + bw / 2 - 14, Y); ctx.quadraticCurveTo(bx + bw / 2, Y, bx + bw / 2, Y - 14); ctx.lineTo(bx + bw / 2, by - 34); ctx.stroke();
        txt(ctx, 'eau de chaux', bx + 58, by + 60, { size: 19, col: SLATE, align: 'left' }); txt(ctx, 'mélange', X - 88, Y - 78, { size: 19, col: SLATE, align: 'right' });
      });
      message(el, s, !on ? 'Avec quoi peut-on tester ce gaz ?' : tr < .25 ? 'On fait barboter le gaz dans l’eau de chaux…' : 'L’eau de chaux se <b>trouble</b> : le gaz est bien du dioxyde de carbone.');
    }
  });

  /* ------------------------------------------------------------------ bleu de bromothymol */
  SonW.def('bbt', {
    build: function (el, I) { el.innerHTML = corps([]); I.s.o = toile($('.mw-cv', el), 700, 330, 700); },
    enter: function (el, I) { I.s.tp = null; I.s.u = -4; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, u = s.u += horloge(s, t), i, X = [220, 480], B = 282; ctx.clearRect(0, 0, 700, 330);
      cadreRond(s.o, function () {
        paillasse(ctx, B, 700, 330);
        X.forEach(function (x, j) {
          var v = u - j * 3.6, c = lisse((v - 1.6) / 1.8), C = j ? [40, 175, 120] : [240, 205, 50], h = 160; erlen(ctx, x, B, 140, h, { liq: [melange([170, 210, 235, .42], C.concat(1), c), melange([110, 170, 210, .55], C.concat(1), c)], t: t });
          ctx.save(); contour(ctx, x, B, 140, h); ctx.closePath(); ctx.clip(); if (v > .9 && v < 4) for (i = 0; i < 7; i++) nuage(ctx, x + 14 * Math.sin(i * 2.1 + v), B - h * .36 + i * 7 * clamp((v - .9) / 1.6, 0, 1), 10 + 9 * (v - .9), .55 * (1 - clamp((v - 1.4) / 2.2, 0, 1)), C.join(',')); ctx.restore();
          for (i = 0; i < 3; i++) { var d = v - .5 - i * .35, y = 78 + 420 * d * d; if (d > 0 && y < B - h * .4) { ctx.fillStyle = '#3aa77a'; disque(ctx, x, y, 4); ctx.fill(); } }
        });
        /* compte-gouttes */
        var k = lisse((u - 2.7) / .8), px = u < 0 ? X[0] : X[0] + (X[1] - X[0]) * k, ot = lisse((u - 6.4) / 1), py = 8 - 90 * ot; ctx.save(); ctx.translate(px, py); ctx.fillStyle = 'rgba(210,228,255,.22)'; ctx.strokeStyle = 'rgba(205,225,255,.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-8, 12); ctx.lineTo(-8, 44); ctx.lineTo(-2.5, 66); ctx.lineTo(2.5, 66); ctx.lineTo(8, 44); ctx.lineTo(8, 12); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3aa77a'; ctx.beginPath(); ctx.moveTo(-7, 32); ctx.lineTo(-7, 44); ctx.lineTo(-2, 65); ctx.lineTo(2, 65); ctx.lineTo(7, 44); ctx.lineTo(7, 32); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#e0574a'; rr(ctx, -11, -22, 22, 38, 9); ctx.fill(); ctx.restore();
        txt(ctx, 'avec des ions H₃O⁺', X[0], B + 30, { size: 19 }); txt(ctx, 'sans ions H₃O⁺', X[1], B + 30, { size: 19 });
      });
      message(el, s, u < 1.8 ? 'On ajoute quelques gouttes de BBT…' : u < 5.6 ? 'Le BBT est <b>jaune</b> en présence d’ions H₃O⁺…' : 'Le BBT est <b>jaune</b> en présence d’ions H₃O⁺, et <b>vert ou bleu</b> sinon.');
    }
  });

  /* ------------------------------------------------------------------ entités en relief (seulement pour compter les atomes) */
  var ATC = { H: ['#ffffff', '#dfe5f2', '#8f9cba', .55], C: ['#a9b2c6', '#515c74', '#161c2c', .8], O: ['#ffb3ad', '#ee4b45', '#8f1620', .75], Zn: ['#dcdfff', '#8d90ea', '#3f3aa8', 1], Li: ['#f0dcff', '#b57bf0', '#6a24b0', 1], Al: ['#ffffff', '#b4bfd2', '#5b6780', 1.05], Ca: ['#d6ffe2', '#58d487', '#15803d', 1.1] };
  var GEO = {   /* élément, x, y, z (Å environ), rayon éventuel */
    'C': [['C', 0, 0, 0]], 'O2': [['O', -.6, 0, 0], ['O', .6, 0, 0]], 'CO2': [['O', -1.16, 0, 0], ['C', 0, 0, .05], ['O', 1.16, 0, 0]], 'H2O': [['O', 0, 0, 0], ['H', -.76, .59, .15], ['H', .76, .59, .15]], 'H2': [['H', -.37, 0, 0], ['H', .37, 0, 0]],
    'CH4': [['C', 0, 0, 0], ['H', .63, .63, .63], ['H', -.63, -.63, .63], ['H', -.63, .63, -.63], ['H', .63, -.63, -.63]],
    'H3O+': [['O', 0, 0, 0], ['H', 0, -.95, .25], ['H', .82, .47, .25], ['H', -.82, .47, .25]], 'OH-': [['O', 0, 0, 0], ['H', .95, 0, .1]],
    'C3H8': [['C', -1.27, .4, 0], ['C', 0, -.4, 0], ['C', 1.27, .4, 0], ['H', -2.15, -.25, 0], ['H', -1.3, 1.05, .88], ['H', -1.3, 1.05, -.88], ['H', 0, -1.05, .88], ['H', 0, -1.05, -.88], ['H', 2.15, -.25, 0], ['H', 1.3, 1.05, .88], ['H', 1.3, 1.05, -.88]],
    'C4H10': [['C', -1.9, .4, 0], ['C', -.64, -.4, 0], ['C', .64, .4, 0], ['C', 1.9, -.4, 0], ['H', -2.8, -.25, 0], ['H', -1.9, 1.05, .88], ['H', -1.9, 1.05, -.88], ['H', -.64, -1.05, .88], ['H', -.64, -1.05, -.88], ['H', .64, 1.05, .88], ['H', .64, 1.05, -.88], ['H', 2.8, .25, 0], ['H', 1.9, -1.05, .88], ['H', 1.9, -1.05, -.88]],
    'C2H6O': [['C', -1.2, .3, 0], ['C', .1, -.45, 0], ['O', 1.2, .4, 0], ['H', 1.95, -.15, 0], ['H', -2.05, -.35, 0], ['H', -1.25, .95, .88], ['H', -1.25, .95, -.88], ['H', .12, -1.1, .88], ['H', .12, -1.1, -.88]],
    'CaCO3': [['Ca', -1.75, 0, 0], ['C', .9, 0, 0], ['O', .9, -1.22, 0], ['O', 1.95, .62, 0], ['O', -.15, .62, 0]],
    'Zn': [['Zn', 0, 0, 0]], 'Li': [['Li', 0, 0, 0]], 'Al': [['Al', 0, 0, 0]], 'H+': [['H', 0, 0, 0]], 'Zn^2+': [['Zn', 0, 0, 0, .7]], 'Li+': [['Li', 0, 0, 0, .65]], 'Al^3+': [['Al', 0, 0, 0, .6]], 'Ca^2+': [['Ca', 0, 0, 0, .8]]
  };
  var CHG = { 'H+': [1, '+'], 'Zn^2+': [2, '2+'], 'Li+': [1, '+'], 'Al^3+': [3, '3+'], 'Ca^2+': [2, '2+'], 'H3O+': [1, '+'], 'OH-': [-1, '−'] };
  function ray(a) { return a[4] || ATC[a[0]][3]; }
  function etendue(f) { var w = 0, h = 0; GEO[f].forEach(function (a) { w = Math.max(w, Math.abs(a[1]) + ray(a)); h = Math.max(h, Math.abs(a[2]) + ray(a)); }); return [2 * w + (CHG[f] ? 1.5 : 0), Math.max(2 * h, CHG[f] ? 2 : 0)]; }
  function entite(ctx, f, x, y, s) {
    if (CHG[f]) x -= .5 * s; GEO[f].slice().sort(function (a, b) { return a[3] - b[3]; }).forEach(function (a) { var c = ATC[a[0]]; boule(ctx, x + a[1] * s, y + a[2] * s, ray(a) * s * (1 + a[3] * .06), c[0], c[1], c[2]); });
    if (CHG[f]) { var e = 0; GEO[f].forEach(function (a) { e = Math.max(e, Math.abs(a[1]) + ray(a)); }); txt(ctx, CHG[f][1], x + e * s * .95 + 2, y - s * .72, { size: Math.max(11, s * .95), poids: 800, col: '#ffd76a', align: 'left' }); }
  }
  SonW.def('ajuster', {
    build: function (el, I) {
      var s = I.s, T = $$('.aj-t', el), n = +el.dataset.n; s.sol = el.dataset.sol.split(' ').map(Number); s.F = T.map(function (d) { return d.dataset.f; }); var lg = T.map(function (d) { return +d.dataset.l + 4; }), so = lg.reduce(function (a, b) { return a + b; }); s.w = lg.map(function (l) { return Math.floor((940 - 34 * (T.length - 2) - 54) * l / so); }); T.forEach(function (d, k) { d.style.flex = '0 0 ' + s.w[k] + 'px'; }); s.h = 178; s.co = T.map(function () { return null; }); s.v = 0;
      s.o = T.map(function (d, k) { return toile($('.aj-cv', d), s.w[k], s.h, s.w[k]); });
      s.els = []; s.F.forEach(function (f) { GEO[f].forEach(function (a) { if (s.els.indexOf(a[0]) < 0) s.els.push(a[0]); }); }); s.q = s.F.some(function (f) { return CHG[f]; });
      clics(el, function (b, A) { var k = T.indexOf(b.closest('.aj-t')), d = +A('data-d'); if (k < 0 || !d) return; s.co[k] = s.co[k] == null ? (d > 0 ? 2 : 1) : clamp(s.co[k] + d, 1, 20); s.v++; });
      s.rendu = function () {
        var fin = s.e > 0, C = fin ? s.sol : s.co, N = C.map(function (c) { return c || 1; }), S = 29, G = {}, D = {}, q = [0, 0]; el.classList.toggle('sol', fin);
        function par(k, S, c) { return Math.max(1, Math.min(c, Math.floor(s.w[k] / (etendue(s.F[k])[0] * S + 7)))); }
        for (; S > 5; S -= .5) if (s.F.every(function (f, k) { var x = etendue(f); return x[0] * S + 7 <= s.w[k] && Math.ceil(N[k] / par(k, S, N[k])) * (x[1] * S + 6) <= s.h; })) break;
        T.forEach(function (d, k) {
          $('b', d).textContent = C[k] == null ? '_' : fin && C[k] === 1 ? '\u00a0' : C[k]; var f = s.F[k], x = etendue(f), p = par(k, S, N[k]), ctx = s.o[k].ctx, cw = x[0] * S + 7, ch = x[1] * S + 6; ctx.clearRect(0, 0, s.w[k], s.h);
          if (N[k] > p && N[k] % p && N[k] % p < p - 1) while (p > 1 && N[k] / (p - 1) * ch <= s.h - ch && N[k] % p !== 0) p--;   /* rangées plus régulières si la place le permet */
          var L = Math.ceil(N[k] / p); for (var i = 0; i < N[k]; i++) { var l = Math.floor(i / p), m = Math.min(p, N[k] - l * p); entite(ctx, f, s.w[k] / 2 + (i % p - (m - 1) / 2) * cw, s.h / 2 + (l - (L - 1) / 2) * ch, S); }
          GEO[f].forEach(function (a) { var Z = k < n ? G : D; Z[a[0]] = (Z[a[0]] || 0) + N[k]; }); if (CHG[f]) q[k < n ? 0 : 1] += N[k] * CHG[f][0];
        });
        function sg(v) { return v > 0 ? '+' + v : v < 0 ? '−' + -v : '0'; }
        function lg(nom, Z, i) { return '<tr><td>' + nom + '</td>' + s.els.map(function (x) { return '<td class="' + (G[x] === D[x] ? 'ok' : 'ko') + '">' + (Z[x] || 0) + '</td>'; }).join('') + (s.q ? '<td class="' + (q[0] === q[1] ? 'ok' : 'ko') + '">' + sg(q[i]) + '</td>' : '') + '</tr>'; }
        $('.aj-tab', el).innerHTML = '<tr><th></th>' + s.els.map(function (x) { return '<th>' + x + '</th>'; }).join('') + (s.q ? '<th>charge</th>' : '') + '</tr>' + lg('réactifs', G, 0) + lg('produits', D, 1);
      };
      s.e = 0; s.rendu();
    },
    tick: function (el, I) { var s = I.s, e = etape(el), c = e + '|' + s.v; if (c !== s.c) { s.c = c; s.e = e; s.rendu(); } }
  });

  /* ------------------------------------------------------------------ réactif limitant */
  function pain(ctx, x, y, w, h) { ctx.fillStyle = grad(ctx, 0, y - h, 0, y, ['#f6d79c', '#d99a4e']); rr(ctx, x - w / 2, y - h, w, h, h * .42); ctx.fill(); ctx.strokeStyle = '#9c5f24'; ctx.lineWidth = 1.4; ctx.stroke(); }
  function jambon(ctx, x, y, w, h) { ctx.fillStyle = grad(ctx, 0, y - h, 0, y, ['#ffb7c1', '#e87f92']); rr(ctx, x - w / 2, y - h, w, h, h * .5); ctx.fill(); ctx.strokeStyle = '#b84c62'; ctx.lineWidth = 1.2; ctx.stroke(); }
  var LIM = {
    sandwich: { R: [['pain', 2], ['jambon', 1]], P: [['sandwichs', 1]], C: [[6, 6], [8, 4], [10, 3]], lab: 'tranches de pain et de jambon :', but: function (c) { return c[0] + ' et ' + c[1]; }, q: ['Le pain', 'Le jambon'], u: ['tranche de pain', 'tranche de jambon'] },
    propane: { R: [['C₃H₈', 1], ['O₂', 5]], P: [['CO₂', 3], ['H₂O', 4]], C: [[5, 5], [1, 5], [1, 10]], lab: 'C₃H₈ et O₂ :', but: function (c) { return c[0] + '\u00a0mol et ' + c[1] + '\u00a0mol'; }, q: ['Le dioxygène', 'Le propane'], ordre: [1, 0] },
    alu: { R: [['Al', 2], ['H⁺', 6]], P: [['Al³⁺', 2], ['H₂', 3]], C: [[6, 6], [1, 3], [5, 14]], lab: 'Al et H⁺ :', but: function (c) { return c[0] + '\u00a0mol et ' + c[1] + '\u00a0mol'; }, q: ['L’ion hydrogène', 'L’aluminium'], ordre: [1, 0] }
  };
  SonW.def('limite', {
    build: function (el, I) {
      var s = I.s, D = s.D = LIM[el.dataset.r]; s.r = el.dataset.r; el.innerHTML = corps(['<span class="w-lab">' + D.lab + '</span>' + D.C.map(function (c, i) { return btn(D.but(c), '', 'data-i="' + i + '"'); }).join(''), btn(s.r === 'sandwich' ? 'Préparer' : 'Lancer la transformation', 'go', 'data-a="go"')]);
      s.o = toile($('.mw-cv', el), 880, 322, 880); s.i = 0; s.x = 0; choisir(el, 'data-i', 0);
      clics(el, function (b, A) { if (A('data-i') != null) { s.i = +A('data-i'); choisir(el, 'data-i', s.i); s.x = 0; s.run = false; } else { if (s.x >= s.max - 1e-6) s.x = 0; s.run = true; } });
    },
    enter: function (el, I) { I.s.tp = null; I.s.x = 0; I.s.run = false; },
    tick: function (el, I, t) {
      var s = I.s, D = s.D, dt = horloge(s, t), ctx = s.o.ctx, c = D.C[s.i], sd = s.r === 'sandwich'; s.max = Math.min(c[0] / D.R[0][1], c[1] / D.R[1][1]); if (s.run) { s.x = Math.min(s.max, s.x + dt * s.max / Math.max(2.5, Math.min(5, s.max * 1.3))); if (s.x >= s.max) s.run = false; }
      var x = s.x, B = 262, fin = x >= s.max - 1e-6, mx = 1; D.C.forEach(function (d) { var m = Math.min(d[0] / D.R[0][1], d[1] / D.R[1][1]); mx = Math.max(mx, d[0], d[1]); D.P.forEach(function (p) { mx = Math.max(mx, p[1] * m); }); });
      var u = Math.min(27, 226 / mx), K = D.R.map(function (r, j) { return [r[0], c[j] - r[1] * x, 0, j]; }).concat(D.P.map(function (p, j) { return [p[0], p[1] * x, 1, j]; })), X = K.length === 4 ? [140, 320, 560, 740] : [170, 380, 690];
      ctx.clearRect(0, 0, 880, 322); cadreRond(s.o, function () {
        paillasse(ctx, B, 880, 322); fleche(ctx, K.length === 4 ? 412 : 500, 150, K.length === 4 ? 468 : 566, 150, '#fff', 3.5, 14);
        K.forEach(function (k, j) {
          var n = k[1], i, xx = X[j], w = 92, vide = !k[2] && fin && n < 1e-6, col = k[2] ? ['#ffc894', '#e07a22'] : j ? ['#ffd0ea', '#d65aa4'] : ['#a9d6ff', '#2f7fd6'];
          if (!k[2] && !sd) col = j ? ['#b8f0ff', '#2a9cc4'] : ['#a9d6ff', '#2f6fd0'];
          if (sd) {
            var e = k[2] ? Math.floor(n + 1e-6) : Math.ceil(n - 1e-6); for (i = 0; i < e; i++) { if (k[2]) { var y0 = B - 2 - i * 44; pain(ctx, xx, y0, 104, 15); jambon(ctx, xx, y0 - 14, 110, 9); pain(ctx, xx, y0 - 22, 104, 15); } else if (j) jambon(ctx, xx + (i % 2 ? 3 : -3), B - 2 - i * 13, 108, 11); else pain(ctx, xx + (i % 2 ? 2 : -2), B - 2 - i * 18, 104, 16); } n = e;
          } else for (i = 0; i < n - 1e-6; i++) { var hh = Math.min(1, n - i) * u; ctx.fillStyle = grad(ctx, xx - w / 2, 0, xx + w / 2, 0, [col[0], col[1]]); rr(ctx, xx - w / 2, B - i * u - hh + 1, w, Math.max(1, hh - 2), 5); ctx.fill(); }
          if (vide) { ctx.setLineDash([6, 6]); ctx.strokeStyle = '#ff8ac6'; ctx.lineWidth = 2; rr(ctx, xx - w / 2, B - 40, w, 38, 6); ctx.stroke(); ctx.setLineDash([]); }
          txt(ctx, k[0], xx, B + 28, { size: 20, poids: 800, col: vide ? '#ff8ac6' : k[2] ? '#ffad66' : '#7cc0ff' }); txt(ctx, (sd ? String(n) : fmt(n, n % 1 > .04 && n % 1 < .96 ? 1 : 0) + ' mol'), xx, B + 48, { size: 16.5, col: vide ? '#ff8ac6' : '#fff' });
        });
      });
      var o = D.ordre || [0, 1], v0 = c[0] - D.R[0][1] * s.max < 1e-6, v1 = c[1] - D.R[1][1] * s.max < 1e-6, nom = v0 ? D.q[o[0]] : D.q[o[1]];
      message(el, s, !fin ? (sd ? 'Recette d’un sandwich : 2 tranches de pain et 1 tranche de jambon.' : s.r === 'propane' ? 'Chaque mole de propane consommée nécessite 5 moles de dioxygène.' : '2 moles d’aluminium consommées nécessitent 6 moles d’ions hydrogène.') + '<br>' + (s.run ? '…' : 'Qui sera épuisé le premier ?')
        : v0 && v1 ? 'Tout est consommé en même temps :<br>les ' + (sd ? 'ingrédients' : 'réactifs') + ' sont en <b class="lim">proportions stœchiométriques</b>.' : nom + ' est épuisé le premier : c’est le <b class="lim">' + (sd ? 'ingrédient limitant' : 'réactif limitant') + '</b>.<br>' + (sd ? 'On ne peut plus faire de sandwich.' : 'La transformation s’arrête.'));
    }
  });

  /* ------------------------------------------------------------------ effets thermiques */
  SonW.def('effet', {
    build: function (el, I) { I.s.e = el.dataset.e; el.innerHTML = '<div class="mw nu"><div class="mw-cv"></div></div>'; I.s.o = toile($('.mw-cv', el), 400, 350, 400); },
    enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, u = s.u += horloge(s, t), d = s.e === 'exo' ? 1 : s.e === 'endo' ? -1 : 0, k = d * lisse((u - 1.5) / 6), X = 165, B = 306; ctx.clearRect(0, 0, 400, 350);
      cadreRond(s.o, function () {
        nuage(ctx, X, B - 70, 210, Math.abs(k) * .34, k > 0 ? '255,110,60' : '90,150,255'); paillasse(ctx, B, 400, 350);
        erlen(ctx, X, B, 132, 152, { liq: d > 0 ? ['rgba(255,190,120,.5)', 'rgba(240,110,60,.62)'] : d < 0 ? ['rgba(160,205,255,.5)', 'rgba(70,120,230,.62)'] : VIN, bulles: u > 1 ? .55 : 0, t: t });
        if (d) [[-82, -40, -146, -62], [82, -40, 146, -62], [-60, -100, -112, -152], [60, -100, 112, -152]].forEach(function (a) { var c = d > 0 ? '#ff8576' : '#94b1ff', q = clamp((u - 1.2) / .8, 0, 1); ctx.globalAlpha = q; if (d > 0) chaleur(ctx, X + a[0], B + a[1], X + a[2], B + a[3], t, 5, c); else chaleur(ctx, X + a[2], B + a[3], X + a[0], B + a[1], t, 5, c); ctx.globalAlpha = 1; });
        thermometre(ctx, 356, 78, 158, .5 + .34 * k, fmt(20 + 8 * k) + ' °C', d < 0 ? '#5f8dff' : '#ff5a55');
      });
    }
  });
  SonW.def('thermo', {
    build: function (el, I) {
      var s = I.s; s.R = { mg: { M: [.1, .2, .4], mol: 24.3, dH: -467e3, col: '#ff8576', d: 1 }, bic: { M: [2, 4, 6], mol: 84, dH: 31e3, col: '#94b1ff', d: 0 } }; s.r = 'mg'; s.i = 0; s.L = [];
      el.innerHTML = corps([btn('magnésium + acide', '', 'data-r="mg"') + btn('bicarbonate + vinaigre', '', 'data-r="bic"'), '<span class="w-lab">masse :</span>' + [0, 1, 2].map(function (i) { return btn('', '', 'data-i="' + i + '" style="min-width:4.6em"'); }).join('') + btn('Mélanger', 'go', 'data-a="go"') + btn('Effacer', '', 'data-a="eff"')]);
      s.o = toile($('.mw-cv', el), 880, 330, 880); s.maj = function () { choisir(el, 'data-r', s.r); choisir(el, 'data-i', s.i); $$('[data-i]', el).forEach(function (b, i) { b.textContent = fmt(s.R[s.r].M[i], s.R[s.r].d) + '\u00a0g'; }); }; s.maj();
      clics(el, function (b, A) { if (A('data-r')) s.r = A('data-r'); else if (A('data-i') != null) s.i = +A('data-i'); else if (A('data-a') === 'eff') { s.L = []; s.run = false; s.u = 0; } else { var R = s.R[s.r], m = R.M[s.i]; s.L = s.L.filter(function (c) { return c.m !== m || c.r !== s.r; }); s.L.push({ r: s.r, m: m, d: -R.dH * m / R.mol / 418 }); s.u = 0; s.run = true; } s.maj(); });
    },
    enter: function (el, I) { I.s.tp = null; I.s.u = 0; I.s.run = false; I.s.L = []; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), TM = 120, c = s.L[s.L.length - 1]; if (s.run) { s.u = Math.min(TM, s.u + dt * 22); if (s.u >= TM) s.run = false; }
      function T(c, v) { return 20 + c.d * (1 - Math.exp(-v / 9)); }
      var gx = 330, gy = 30, gw = 470, gh = 250, lo = 10, hi = 40, X = function (v) { return gx + v / TM * gw; }, Y = function (v) { return gy + gh - (v - lo) / (hi - lo) * gh; }, Tc = c ? T(c, s.run ? s.u : s.u ? TM : 0) : 20, cr = R(c), i;
      function R(c) { return s.R[c ? c.r : s.r]; }
      ctx.clearRect(0, 0, 880, 330); cadreRond(s.o, function () {
        ctx.fillStyle = grad(ctx, 0, 284, 0, 296, ['#59658f', '#343c62']); ctx.fillRect(0, 288, 268, 10); nuage(ctx, 105, 215, 150, clamp(Math.abs(Tc - 20) / 40, 0, .4), Tc > 20 ? '255,110,60' : '90,150,255');
        var mg = (c ? c.r : s.r) === 'mg'; erlen(ctx, 105, 288, 130, 150, { liq: mg ? ['rgba(235,215,90,.42)', 'rgba(215,185,40,.52)'] : VIN, bulles: s.run ? clamp(1.1 - s.u / 34, 0, 1) : 0, poudre: s.run && c ? .5 * c.m / R(c).M[2] * clamp(1 - s.u / 28, 0, 1) : 0, col: mg ? GRIS : BLANC, t: t });
        thermometre(ctx, 226, 70, 170, (Tc - lo) / (hi - lo), fmt(Tc, 1) + ' °C');
        for (i = lo; i <= hi; i += 5) { ctx.strokeStyle = i === 20 ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.09)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx, Y(i)); ctx.lineTo(gx + gw, Y(i)); ctx.stroke(); if (i % 10 === 0) txt(ctx, String(i), gx - 10, Y(i), { size: 16, col: SLATE, align: 'right' }); }
        fleche(ctx, gx, gy + gh, gx, gy - 14, '#dfe6ff', 2, 10); fleche(ctx, gx, gy + gh, gx + gw + 24, gy + gh, '#dfe6ff', 2, 10); txt(ctx, 'température (°C)', gx + 12, gy - 12, { size: 16, col: SLATE, align: 'left' }); txt(ctx, 'temps (s)', gx + gw + 24, gy + gh + 22, { size: 16, col: SLATE, align: 'right' }); for (i = 0; i <= 90; i += 30) txt(ctx, String(i), X(i), gy + gh + 18, { size: 15, col: SLATE });
        s.L.forEach(function (q) { var f = q === c && s.run ? s.u : TM; ctx.strokeStyle = R(q).col; ctx.lineWidth = 3.4; ctx.lineJoin = 'round'; ctx.beginPath(); for (i = 0; i <= 80; i++) ctx[i ? 'lineTo' : 'moveTo'](X(f * i / 80), Y(T(q, f * i / 80))); ctx.stroke(); if (f >= TM) txt(ctx, fmt(q.m, R(q).d) + '\u00a0g', X(TM) + 8, Y(T(q, TM)), { size: 16, poids: 800, col: R(q).col, align: 'left' }); else { ctx.fillStyle = '#fff'; disque(ctx, X(f), Y(T(q, f)), 5); ctx.fill(); } });
      });
      message(el, s, !c ? 'Le magnésium ou le bicarbonate est ici le réactif limitant.<br>Choisir une masse, puis mélanger.' : s.run ? 'On mélange et on relève la température…' : (c.d > 0 ? 'La température <b class="exo">augmente</b> : la transformation est <b class="exo">exothermique</b>.' : 'La température <b class="endo">diminue</b> : la transformation est <b class="endo">endothermique</b>.') + '<br>' + (s.L.length > 1 ? 'Plus la masse du réactif limitant est grande, plus la variation est grande.' : 'Et avec une autre masse ?'));
    }
  });
})();
