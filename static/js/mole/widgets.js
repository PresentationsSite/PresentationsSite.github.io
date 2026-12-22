/*
 * Présentation « La mole » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 * Plusieurs dessins sont repris de la page de cours coursphychi.github.io/2nde/cours/mole, adaptés aux diapos.
 *
 *   heromole    page de titre : une loupe devant un verre d'eau montre les molécules
 *   huitres     compter des huîtres en les pesant, puis les ranger par douzaines (2 fragments .cpt)
 *   geant       le nombre d'entités dans une mole : les chiffres défilent puis se fixent
 *   nucleons    A nucléons par atome, donc A grammes par mole d'atomes
 *   gouttes     d'une molécule à une mole : la taille de la goutte d'eau, comparée à des objets connus
 *   micromacro  de l'échelle microscopique à l'échelle macroscopique
 *   unemole     à quoi ressemble une mole de… (échantillons à l'échelle, à côté d'un verre)
 *   salle       l'air d'une salle dont on règle les dimensions
 *   piece       composition d'une pièce de 50 centimes, en masse ou en nombre d'atomes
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
  function insec(m) { return m.replace(/ ([?!:;%])/g, '\u00a0$1').replace(/(\d) (?=(km|kg|m|cm|mm|µm|nm|s|g|mol|L|mL|cL|moles?)\b)/g, '$1\u00a0'); }
  function message(el, s, m) { if (m !== s.last) { s.last = m; $('.mw-msg', el).innerHTML = insec(m); } }
  function titre(el, s, m) { if (m !== s.lastT) { s.lastT = m; $('.mw-titre', el).innerHTML = insec(m); } }
  function choisir(el, attr, val) { $$('[' + attr + ']', el).forEach(function (b) { b.classList.toggle('on', b.getAttribute(attr) === String(val)); }); }
  function corps(rangs, o) { o = o || {}; return '<div class="mw">' + (o.titre ? '<div class="mw-titre"></div>' : '') + '<div class="mw-cv"></div>' + rangs.map(function (r) { return '<div class="w-row">' + r + '</div>'; }).join('') + (o.sansMsg ? '' : '<div class="mw-msg"></div>') + '</div>'; }
  function clics(el, f) { el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) f(b, function (a) { return b.getAttribute(a); }); }); }
  /* tirage au hasard, mais toujours le même (rien ne saute d'une image à l'autre) */
  function hasard(g) { return function () { g = (g + 0x6D2B79F5) | 0; var t = Math.imul(g ^ (g >>> 15), 1 | g); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /* ------------------------------------------------------------------ couleurs et outils de dessin */
  var MASSE = '#ffc43a', NOMBRE = '#6fd3ff', QDM = '#ff9fd0', SLATE = '#cfd6f5', FONT = 'Outfit, sans-serif', PI2 = 2 * Math.PI;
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
  /* grosse flèche « × 6,02 × 10²³ » entre deux échelles */
  function passage(ctx, x, y, w, h, c1, c2) {
    var p = h * .62; ctx.fillStyle = grad(ctx, x, 0, x + w, 0, [c1, c2]); ctx.beginPath(); ctx.moveTo(x, y - h * .3); ctx.lineTo(x + w - p, y - h * .3); ctx.lineTo(x + w - p, y - h * .56); ctx.lineTo(x + w, y); ctx.lineTo(x + w - p, y + h * .56); ctx.lineTo(x + w - p, y + h * .3); ctx.lineTo(x, y + h * .3); ctx.closePath(); ctx.fill();
    txt(ctx, '× 6,02 × 10²³', x + (w - p * .7) / 2, y + 1, { size: h * .27, col: '#0b1026', poids: 800 });
  }
  function cadreRond(o, f) { var c = o.ctx; c.save(); rr(c, 0, 0, o.W, o.H, 21 * o.W / 880); c.clip(); f(c); c.restore(); }
  /* molécule d'eau */
  function eau(ctx, x, y, s, a) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    boule(ctx, 8.7, 6.7, 6.2, '#ffffff', '#e6ebf5', '#93a0bd'); boule(ctx, -8.7, 6.7, 6.2, '#ffffff', '#e6ebf5', '#93a0bd'); boule(ctx, 0, 0, 10, '#ffb3ad', '#ee4b45', '#8f1620'); ctx.restore();
  }
  /* verre : (x, sol) milieu du pied ; n = hauteur d'eau */
  function verre(ctx, x, sol, hv, lv, n) {
    function forme() { ctx.beginPath(); ctx.moveTo(x - lv / 2, sol - hv); ctx.lineTo(x + lv / 2, sol - hv); ctx.lineTo(x + lv * .4, sol - lv * .05); ctx.quadraticCurveTo(x + lv * .4, sol, x + lv * .35, sol); ctx.lineTo(x - lv * .35, sol); ctx.quadraticCurveTo(x - lv * .4, sol, x - lv * .4, sol - lv * .05); ctx.closePath(); }
    var lw = Math.max(1.2, lv * .018); ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ell(ctx, x, sol, lv * .5, lv * .06); ctx.fill();
    forme(); ctx.fillStyle = 'rgba(200,225,255,.10)'; ctx.fill();
    if (n > 0) { ctx.save(); forme(); ctx.clip(); ctx.fillStyle = grad(ctx, 0, sol - n, 0, sol, ['rgba(120,205,255,.85)', 'rgba(20,110,215,.9)']); ctx.fillRect(x - lv, sol - n, 2 * lv, n); ctx.restore(); ctx.fillStyle = 'rgba(190,232,255,.95)'; ell(ctx, x, sol - n, lv * (.4 + .1 * n / hv) - lw, lv * .045); ctx.fill(); }
    ctx.strokeStyle = 'rgba(225,238,255,.85)'; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x - lv / 2, sol - hv); ctx.lineTo(x - lv * .4, sol - lv * .05); ctx.quadraticCurveTo(x - lv * .4, sol, x - lv * .35, sol); ctx.lineTo(x + lv * .35, sol); ctx.quadraticCurveTo(x + lv * .4, sol, x + lv * .4, sol - lv * .05); ctx.lineTo(x + lv / 2, sol - hv); ctx.stroke(); ell(ctx, x, sol - hv, lv / 2, lv * .06); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = lw * 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - lv * .37, sol - hv * .86); ctx.lineTo(x - lv * .31, sol - hv * .14); ctx.stroke(); ctx.restore();
  }
  /* balance électronique : (x, y) milieu du plateau, vu légèrement de dessus ; la dessiner AVANT l'objet, dont le bas est vers y + 4 */
  function balance(ctx, x, y, w, s, col) {
    var h = w * .3, e = w * .062; ctx.fillStyle = 'rgba(0,0,0,.35)'; ell(ctx, x, y + h + 16, w * .5, 7); ctx.fill();
    ctx.fillStyle = grad(ctx, 0, y + 10, 0, y + 16 + h, ['#39436c', '#4a5580', '#262d50']); ctx.beginPath(); ctx.moveTo(x - w * .4, y + 10); ctx.lineTo(x + w * .4, y + 10); ctx.lineTo(x + w * .48, y + 12 + h); ctx.quadraticCurveTo(x + w * .48, y + 17 + h, x + w * .45, y + 17 + h); ctx.lineTo(x - w * .45, y + 17 + h); ctx.quadraticCurveTo(x - w * .48, y + 17 + h, x - w * .48, y + 12 + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = grad(ctx, x - w / 2, 0, x + w / 2, 0, ['#5d688f', '#c3cce6', '#7a85ad', '#4b5579']); ell(ctx, x, y + 6, w / 2, e); ctx.fill();
    ctx.fillStyle = grad(ctx, x - w / 2, y - e, x + w / 2, y + e, ['#aab4d4', '#eef2ff', '#b7c1de', '#8c97bd']); ell(ctx, x, y, w / 2, e); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#071018'; rr(ctx, x - w * .29, y + 11 + e, w * .58, h - 4 - e, 5); ctx.fill(); txt(ctx, s, x, y + 12 + e + (h - 4 - e) / 2, { size: h * .48, col: col || '#5dffa4', poids: 600 });
  }
  function ombre(ctx, x, y, a, b) { ctx.fillStyle = 'rgba(20,26,56,.42)'; ell(ctx, x, y, a, b); ctx.fill(); }

  /* ------------------------------------------------------------------ page de titre */
  (function () {
    var h = hasard(3), M = []; for (var i = 0; i < 46; i++) M.push([h() * 250 - 125, h() * 250 - 125, h() * PI2, (h() - .5) * 34, (h() - .5) * 34, (h() - .5) * 1.6, .85 + .35 * h()]);
    SonW.def('heromole', {
      build: function (el, I) { I.s.o = toile(el, 620, 290, 620); },
      enter: function (el, I) { I.s.tp = null; },
      tick: function (el, I, t) {
        var s = I.s, ctx = s.o.ctx, dt = horloge(s, t); ctx.clearRect(0, 0, 620, 290);
        verre(ctx, 200, 268, 226, 168, 150 + 1.5 * Math.sin(t * 1.3));
        var lx = 232 + 10 * Math.sin(t * .5), ly = 190 + 6 * Math.cos(t * .63), X = 440, Y = 140, R = 118;
        /* petit cercle sur l'eau, et sa vue très agrandie */
        ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 1.5; var d = Math.hypot(X - lx, Y - ly), a = Math.atan2(Y - ly, X - lx), b = Math.acos((R - 9) / d); [1, -1].forEach(function (q) { var c = a + Math.PI - q * b; ctx.beginPath(); ctx.moveTo(lx + 9 * Math.cos(c), ly + 9 * Math.sin(c)); ctx.lineTo(X + R * Math.cos(c), Y + R * Math.sin(c)); ctx.stroke(); });
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; disque(ctx, lx, ly, 9); ctx.stroke();
        disque(ctx, X, Y, R); var g = ctx.createRadialGradient(X - 30, Y - 40, 10, X, Y, R); g.addColorStop(0, '#1f63b8'); g.addColorStop(1, '#0a2458'); ctx.fillStyle = g; ctx.fill(); ctx.save(); ctx.clip();
        M.forEach(function (m) { m[0] += m[3] * dt; m[1] += m[4] * dt; m[2] += m[5] * dt; [0, 1].forEach(function (k) { if (m[k] > 135) m[k] -= 270; if (m[k] < -135) m[k] += 270; }); eau(ctx, X + m[0], Y + m[1], m[6], m[2]); }); ctx.restore();
        disque(ctx, X, Y, R); ctx.strokeStyle = grad(ctx, X - R, Y - R, X + R, Y + R, ['#ffffff', '#8aa0d8', '#e6eeff']); ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
      }
    });
  })();

  /* ================================================================= */
  /* Compter des huîtres en les pesant                                     */
  /* ================================================================= */
  (function () {
    var N = 48, PAS = .06, VAR = null, PL = [];                                      // une huître sort du sac toutes les 0,06 s
    function coquille(g) {                                                          // coquille feuilletée, dessinée une fois pour toutes
      var c = document.createElement('canvas'), h = hasard(g), C = ['#e2dcc6', '#6d6054', '#b3a993', '#51463d', '#91866f', '#c9c0a8']; c.width = 200; c.height = 150; var x = c.getContext('2d'); x.translate(100, 75);
      C.forEach(function (col, k) {
        var f = 1 - k * .165, ph = h() * 6, n = 60; x.beginPath();
        for (var i = 0; i <= n; i++) { var a = i % n / n * PI2, r = 1 + .035 * Math.sin(9 * a + ph) + .03 * Math.sin(5 * a - ph), px = -78 + (78 + 84 * Math.cos(a) * r) * f, py = 56 * Math.sin(a) * (.8 + .2 * Math.cos(a)) * r * f - k * 3; if (i) x.lineTo(px, py); else x.moveTo(px, py); }
        x.closePath(); x.fillStyle = col; x.fill(); x.strokeStyle = 'rgba(30,22,16,.55)'; x.lineWidth = 2.4; x.stroke();
      });
      return c;
    }
    function huitre(ctx, i, x, y, l, a) { VAR = VAR || [11, 23, 37, 58].map(coquille); ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.drawImage(VAR[i % 4], -l / 2, -l * .375, l, l * .75); ctx.restore(); }
    (function () { var h = hasard(19); for (var i = 0; i < N; i++) { var c = i % 12, l = Math.floor(i / 12); PL.push({ tas: [421 + (i % 8) * 59 + (h() - .5) * 34, 44 + Math.floor(i / 8) * 54 + (h() - .5) * 26, h() * 6], rang: [421 + c * 38.5, 62 + l * 84, (h() - .5) * .5] }); } PL.sort(function (a, b) { return a.tas[1] - b.tas[1]; }); PL.forEach(function (p, i) { p.rang = [421 + (i % 12) * 38.5, 62 + Math.floor(i / 12) * 84, (h() - .5) * .5]; }); })();
    var TAS = (function () { var h = hasard(29), L = [], i; [[7, 4], [6, -9], [5, -21], [3, -32]].forEach(function (c, l) { for (i = 0; i < c[0]; i++) L.push([(i - (c[0] - 1) / 2) * 15.5 + (h() - .5) * 5, c[1] + (h() - .5) * 5, (h() - .5) * 1.5, Math.floor(h() * 4)]); }); return L; })();
    function hautSac(f) { return 44 + 92 * f; }
    function sac(ctx, x, y, f) {                                                      // sac de jute ; f : part des huîtres encore dedans ; vide, il s'affaisse
      var m = 1 - f, h = hautSac(f), l = 72 + 12 * f, a = l * (.66 + .1 * m), yo = y - h, i, mou = m * m;
      function bord(d, g, n) { for (var k = 0; k <= 30; k++) { var q = d + (g - d) * k / 30, px = x + a * Math.cos(q), py = yo + 12 * Math.sin(q) + mou * (4.5 * Math.sin(2 * q + .6) + 2.6 * Math.sin(5 * q)); if (k || n) ctx.lineTo(px, py); else ctx.moveTo(px, py); } }   /* bord de l'ouverture, ondulé quand la toile n'est plus tendue */
      ctx.fillStyle = grad(ctx, x - l, 0, x + l, 0, ['#7a5426', '#c0914f', '#a87a3c', '#6c4a20']);
      ctx.beginPath(); ctx.moveTo(x - l * .74, y); ctx.quadraticCurveTo(x - l * (1.22 - .12 * m), y - h * (.5 - .2 * m), x - a, yo + mou * 2.5); bord(Math.PI, 0, 1); ctx.quadraticCurveTo(x + l * (1.22 - .08 * m), y - h * (.5 - .25 * m), x + l * .74, y); ctx.quadraticCurveTo(x, y + 9, x - l * .74, y); ctx.closePath(); ctx.save(); ctx.fill(); ctx.clip();
      ctx.strokeStyle = 'rgba(60,36,10,.28)'; ctx.lineWidth = 1; for (i = -14; i < 30; i++) { ctx.beginPath(); ctx.moveTo(x - 130 + i * 9, y - 170); ctx.lineTo(x - 90 + i * 9, y + 8); ctx.moveTo(x + 130 - i * 9, y - 170); ctx.lineTo(x + 90 - i * 9, y + 8); ctx.stroke(); }
      if (mou > .02) [[-46, .9, -14], [-20, .7, 10], [8, .95, -12], [30, .75, 14], [52, .85, -8]].forEach(function (p) { [['rgba(50,28,8,' + .5 * mou + ')', 0], ['rgba(255,222,165,' + .35 * mou + ')', 3]].forEach(function (c) { ctx.strokeStyle = c[0]; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + p[0] + c[1], yo + 10); ctx.quadraticCurveTo(x + p[0] + p[2] + c[1], yo + 10 + h * .35, x + p[0] + p[2] * .3 + c[1], yo + 8 + h * p[1] * .8); ctx.stroke(); }); });   /* plis de la toile */
      ctx.restore();
      ctx.beginPath(); bord(0, PI2); ctx.closePath(); ctx.fillStyle = grad(ctx, 0, yo - 13, 0, yo + 12, ['#6b4a22', '#2e1c0b', '#160c04']); ctx.fill();   /* intérieur */
      ctx.strokeStyle = '#b98b4c'; ctx.lineWidth = 5; ctx.beginPath(); bord(Math.PI, PI2); ctx.stroke();
      if (f > .02) { ctx.save(); ctx.beginPath(); ctx.moveTo(x - a, yo - 120); ctx.lineTo(x - 130, yo - 120); ctx.lineTo(x - 130, yo); bord(Math.PI, 0, 1); ctx.lineTo(x + 130, yo); ctx.lineTo(x + 130, yo - 120); ctx.closePath(); ctx.clip(); TAS.slice().reverse().forEach(function (q) { huitre(ctx, q[3], x + q[0] * a / 56, yo + q[1] - 2 + 64 * mou, 46, q[2]); }); ctx.restore(); }   /* le tas dépasse de l'ouverture, puis s'y enfonce jusqu'à disparaître */
      ctx.strokeStyle = '#d9b071'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); bord(Math.PI, 0); ctx.stroke(); ctx.lineCap = 'butt';
    }
    SonW.def('huitres', {
      build: function (el, I) { var s = I.s; el.innerHTML = corps([], { titre: 1, sansMsg: 1 }); s.o = toile($('.mw-cv', el), 880, 400, 880); s.k = 0; s.u = 9; },
      enter: function (el, I) { I.s.tp = null; I.s.k = etape(el); I.s.u = 9; },
      tick: function (el, I, t) {
        var s = I.s, ctx = s.o.ctx, k = Math.min(2, etape(el)), dt = horloge(s, t); if (k !== s.k) { s.av = s.k; s.k = k; s.u = s.av > k ? 9 : 0; } s.u += dt; var u = s.u, i;
        titre(el, s, ['<span class="n">1</span>Peser le <span class="mas">sac</span>, puis <span class="mas">une huître</span>', '<span class="n">2</span>Nombre d’huîtres : <span class="mas">3 600 g</span> ÷ <span class="mas">75 g</span> = <span class="corr">48</span>', '<span class="n">3</span>Nombre de douzaines : <span class="nbr">48</span> ÷ 12 = <span class="corr">4</span>'][k]);
        ctx.clearRect(0, 0, 880, 400);
        /* à gauche : le sac et une huître, chacun sur sa balance */
        var parties = k === 0 ? 0 : k === 1 ? clamp(Math.ceil(u / PAS), 0, N) : N, reste = k === 1 ? clamp(1 - u / (N * PAS), 0, 1) : 1 - parties / N; s.f = reste;
        balance(ctx, 112, 280, 176, fmt(75 * (N - parties)) + ' g', MASSE); ombre(ctx, 112, 283, 66, 7); sac(ctx, 112, 282, s.f); txt(ctx, parties === 0 ? 'le sac plein' : parties === N ? 'le sac vide' : 'le sac se vide…', 112, 374, { size: 19, col: SLATE });
        balance(ctx, 288, 296, 126, '75 g', MASSE); ombre(ctx, 288, 299, 28, 4.5); ctx.save(); ctx.translate(288, 299); ctx.scale(1, .72); huitre(ctx, 1, 0, -14, 62, 0); ctx.restore(); txt(ctx, 'une huître', 288, 374, { size: 19, col: SLATE });
        ctx.strokeStyle = 'rgba(160,190,255,.2)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(376, 24); ctx.lineTo(376, 376); ctx.stroke();
        if (!k) { txt(ctx, 'Combien de douzaines ?', 628, 190, { size: 30, col: 'rgba(255,255,255,.75)' }); return; }
        if (k === 2) { var q = lisse((u - .2) / .6); ctx.globalAlpha = q; for (i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(255,180,94,.10)'; ctx.strokeStyle = 'rgba(255,180,94,.55)'; ctx.lineWidth = 1.8; rr(ctx, 396, 28 + i * 84, 470, 68, 14); ctx.fill(); ctx.stroke(); } ctx.globalAlpha = 1; }
        PL.forEach(function (p, j) {
          if (k === 1) { var a = lisse((u - j * PAS) / .7); if (u - j * PAS <= 0) return; var yd = 278 - hautSac(1 - j / N); huitre(ctx, j, 112 + (p.tas[0] - 112) * a, yd + (p.tas[1] - yd) * a - 90 * Math.sin(Math.PI * a), 62 - 4 * a, p.tas[2] * a); }
          else { var b = lisse((u - .3 - j * .03) / .7); huitre(ctx, j, p.tas[0] + (p.rang[0] - p.tas[0]) * b, p.tas[1] + (p.rang[1] - p.tas[1]) * b, 58 - 18 * b, p.tas[2] + (p.rang[2] - p.tas[2]) * b); }
        });
        if (k === 1) txt(ctx, Math.min(N, Math.max(0, Math.floor((u - .55) / PAS))) + ' huîtres', 628, 366, { size: 24, col: NOMBRE });
        if (k === 2) txt(ctx, '4 douzaines', 628, 378, { size: 24, col: QDM });
      }
    });
  })();

  /* ------------------------------------------------------------------ le nombre d'entités dans une mole, en entier */
  SonW.def('geant', {
    build: function (el, I) { el.innerHTML = '<div class="geant">' + '602 214 076 000 000 000 000 000'.split(' ').map(function (g) { return '<span>' + g + '</span>'; }).join('') + '</div>'; I.s.S = $$('.geant span', el); I.s.V = I.s.S.map(function (e) { return e.textContent; }); I.s.u = 9; },
    enter: function (el, I) { I.s.tp = null; I.s.u = 0; I.s.fini = false; },
    tick: function (el, I, t) {
      var s = I.s; s.u += horloge(s, t); if (s.fini) return; var img = Math.floor(s.u / .06); if (img === s.img) return; s.img = img; s.fini = s.u > 2.6;
      s.S.forEach(function (e, i) { var r = ''; for (var j = 0; j < 3; j++) r += s.fini || s.u > .5 + (3 * i + j) * .085 ? s.V[i][j] : Math.floor(Math.random() * 10); e.textContent = r; });
    }
  });

  /* ================================================================= */
  /* Un gramme de nucléons par mole : A nucléons, A grammes                 */
  /* ================================================================= */
  (function () {
    var E = [['carbone 12', 12, 6, 'de carbone 12'], ['aluminium 27', 27, 13, 'd’aluminium 27'], ['soufre 32', 32, 16, 'de soufre 32'], ['or 197', 197, 79, 'd’or 197']], P = {}, h = hasard(8);
    /* noyau en trois dimensions : les nucléons, attirés vers le centre, se tassent jusqu'à se toucher ; chacun : x, y, z (unité : rayon d'un nucléon), proton ? */
    function noyau(A, Z) {
      var L = [], i, j, n, R = 1.7 * Math.pow(A, 1 / 3), dx, dy, dz, d; for (i = 0; i < A; i++) { do { dx = 2 * h() - 1; dy = 2 * h() - 1; dz = 2 * h() - 1; } while (dx * dx + dy * dy + dz * dz > 1); L.push([dx * R, dy * R, dz * R, 0, h()]); }
      for (n = 0; n < 220; n++) { for (i = 0; i < A; i++) { d = n < 160 ? .97 : 1; L[i][0] *= d; L[i][1] *= d; L[i][2] *= d; } for (i = 0; i < A; i++) for (j = 0; j < i; j++) { dx = L[i][0] - L[j][0]; dy = L[i][1] - L[j][1]; dz = L[i][2] - L[j][2]; d = Math.sqrt(dx * dx + dy * dy + dz * dz) || .01; if (d < 1.82) { d = (1.82 - d) / d / 2 * .9; dx *= d; dy *= d; dz *= d; L[i][0] += dx; L[i][1] += dy; L[i][2] += dz; L[j][0] -= dx; L[j][1] -= dy; L[j][2] -= dz; } } }
      L.slice().sort(function (a, b) { return a[4] - b[4]; }).slice(0, Z).forEach(function (q) { q[3] = 1; }); return L;
    }
    var IMG = null;
    function nucleon(ctx, p, x, y, r, z) {                                             // z de −1 (au fond) à 1 (devant) : plus sombre au fond
      if (!IMG) IMG = [['#ffffff', '#b8c2dc', '#4c5a80'], ['#ffd0cb', '#f0605a', '#7d1822']].map(function (c) { return [0, 1, 2, 3, 4, 5].map(function (n) { var k = document.createElement('canvas'); k.width = k.height = 96; var g = k.getContext('2d'); boule(g, 48, 48, 46, c[0], c[1], c[2]); g.fillStyle = 'rgba(8,10,34,' + (.55 - .11 * n) + ')'; disque(g, 48, 48, 46.5); g.fill(); return k; }); });
      ctx.drawImage(IMG[p][Math.round(clamp((z + 1) / 2, 0, 1) * 5)], x - r * 1.045, y - r * 1.045, r * 2.09, r * 2.09);
    }
    function tas(ctx, i, x, y) {                                                        // échantillons à la même échelle (35 px par cm)
      var j, g = hasard(5 + i), n;
      if (i === 0) { ombre(ctx, x, y - 4, 80, 9); for (j = 0; j < 34; j++) { var q = g() + g() - 1, a = 72 * q, b = g() * 42 * (1 - Math.abs(q)); ctx.fillStyle = ['#1b1e2b', '#2b2f41', '#3b4056'][j % 3]; ctx.save(); ctx.translate(x + a, y - 7 - b); ctx.rotate(g() * 3); rr(ctx, -9, -7, 18, 14, 4); ctx.fill(); ctx.strokeStyle = 'rgba(200,210,255,.35)'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); } }
      else if (i === 1) { ombre(ctx, x + 12, y - 5, 62, 8); cube(ctx, x, y, 75, 75, 24, ['#f4f7ff', '#c3cbe0', '#8791b3']); }
      else if (i === 2) { ctx.fillStyle = grad(ctx, x - 90, 0, x + 90, 0, ['#fff08a', '#f5d62f', '#c39d12']); ombre(ctx, x, y - 3, 96, 10); ctx.fillStyle = grad(ctx, x - 90, 0, x + 90, 0, ['#fff08a', '#f5d62f', '#c39d12']); ctx.beginPath(); ctx.moveTo(x - 88, y - 5); ctx.quadraticCurveTo(x - 30, y - 62, x, y - 64); ctx.quadraticCurveTo(x + 34, y - 62, x + 88, y - 5); ctx.quadraticCurveTo(x, y + 9, x - 88, y - 5); ctx.fill(); for (j = 0; j < 90; j++) { q = g() * 1.9 - .95; n = 54 * Math.pow(1 - Math.abs(q), 1.1); ctx.fillStyle = j % 2 ? 'rgba(255,250,190,.8)' : 'rgba(140,110,0,.45)'; ctx.fillRect(x + q * 84, y - 4 - g() * n, 2, 2); } }
      else { x -= 4; ombre(ctx, x + 6, y - 5, 84, 9); ctx.fillStyle = grad(ctx, 0, y - 46, 0, y, ['#ffe27a', '#d99a14']); ctx.beginPath(); ctx.moveTo(x - 74, y); ctx.lineTo(x - 58, y - 44); ctx.lineTo(x + 46, y - 44); ctx.lineTo(x + 62, y); ctx.fill(); ctx.fillStyle = '#fff1ad'; ctx.beginPath(); ctx.moveTo(x - 58, y - 44); ctx.lineTo(x - 40, y - 60); ctx.lineTo(x + 60, y - 60); ctx.lineTo(x + 46, y - 44); ctx.fill(); ctx.fillStyle = '#a56f08'; ctx.beginPath(); ctx.moveTo(x + 46, y - 44); ctx.lineTo(x + 60, y - 60); ctx.lineTo(x + 78, y - 16); ctx.lineTo(x + 62, y); ctx.fill(); txt(ctx, 'Au', x - 6, y - 21, { size: 24, col: '#8a5a00', poids: 800 }); }
    }
    function cube(ctx, x, y, l, h, p, c) { ctx.fillStyle = grad(ctx, x - l / 2, y - h, x + l / 2, y, [c[0], c[1]]); ctx.fillRect(x - l / 2 - p / 2, y - h, l, h); ctx.fillStyle = c[0]; ctx.beginPath(); ctx.moveTo(x - l / 2 - p / 2, y - h); ctx.lineTo(x - l / 2 + p / 2, y - h - p * .7); ctx.lineTo(x + l / 2 + p / 2, y - h - p * .7); ctx.lineTo(x + l / 2 - p / 2, y - h); ctx.fill(); ctx.fillStyle = c[2]; ctx.beginPath(); ctx.moveTo(x + l / 2 - p / 2, y - h); ctx.lineTo(x + l / 2 + p / 2, y - h - p * .7); ctx.lineTo(x + l / 2 + p / 2, y - p * .7); ctx.lineTo(x + l / 2 - p / 2, y); ctx.fill(); }
    SonW.def('nucleons', {
      build: function (el, I) { var s = I.s; s.i = 0; el.innerHTML = corps([E.map(function (e, i) { return btn(e[0], '', 'data-i="' + i + '"'); }).join('')]); s.o = toile($('.mw-cv', el), 880, 380, 880); choisir(el, 'data-i', 0); clics(el, function (b, a) { s.i = +a('data-i'); s.v = 0; choisir(el, 'data-i', s.i); }); },
      enter: function (el, I) { I.s.tp = null; I.s.v = 0; },
      tick: function (el, I, t) {
        var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), e = E[s.i], q; s.v = Math.min(1, (s.v || 0) + dt / .9); q = lisse(s.v); ctx.clearRect(0, 0, 880, 380);
        var L = P[s.i] = P[s.i] || noyau(e[1], e[2]), RN = 17, ca = Math.cos(t * .35), sa = Math.sin(t * .35), Rm = 1.75 * Math.pow(e[1], 1 / 3), ec = 1 + 1.6 * (1 - q);   /* le noyau tourne lentement : on voit tous ses nucléons */
        ctx.globalAlpha = Math.min(1, 2 * q); L.map(function (n) { return [n[0] * ca + n[2] * sa, n[1], n[2] * ca - n[0] * sa, n[3]]; }).sort(function (a, b) { return a[2] - b[2]; }).forEach(function (n) { nucleon(ctx, n[3], 180 + n[0] * RN * ec, 156 + n[1] * RN * ec, RN, n[2] / Rm); }); ctx.globalAlpha = 1;
        txt(ctx, 'le noyau d’un atome', 180, 320, { size: 20, col: SLATE }); txt(ctx, e[1] + ' nucléons', 180, 350, { size: 24, col: NOMBRE });
        passage(ctx, 352, 156, 196, 84, '#6fd3ff', '#ffc43a');
        balance(ctx, 710, 196, 230, '≈ ' + fmt(e[1] * q) + ' g', MASSE); ctx.globalAlpha = q; tas(ctx, s.i, 710, 203); ctx.globalAlpha = 1;
        txt(ctx, 'une mole d’atomes', 710, 320, { size: 20, col: SLATE }); txt(ctx, 'environ ' + e[1] + ' g', 710, 350, { size: 24, col: MASSE });
        message(el, s, 'Une mole d’atomes ' + e[3] + ', c’est <b>' + e[1] + ' moles de nucléons</b> : sa masse est donc d’environ <b class="mas">' + e[1] + ' g</b>.');
      }
    });
  })();

  /* ================================================================= */
  /* D'une molécule à une mole : la taille de la goutte                     */
  /* ================================================================= */
  (function () {
    var piece = new Image();
    /* nombre (HTML), diamètre de la goutte (texte), objet comparé, taille de l'objet / diamètre de la goutte, message */
    var T = [
      ['1', '0,3 nm', '', 0, 'Une seule molécule d’eau : environ <b>0,3 nm</b>, des centaines de fois trop petite pour les microscopes optiques.'],
      ['10<sup>7</sup>', '0,08 µm', 'un virus', 1.2, 'Dix millions de molécules : une gouttelette de la taille d’un <b>virus</b>, toujours invisible.'],
      ['10<sup>11</sup>', '1,8 µm', 'une bactérie', 1.15, 'Cent milliards de molécules : une gouttelette de la taille d’une <b>bactérie</b>.'],
      ['10<sup>16</sup>', '0,08 mm', 'un cheveu', 1, 'Dix millions de milliards : la goutte est aussi large qu’un <b>cheveu</b>. Elle devient tout juste visible.'],
      ['10<sup>18</sup>', '0,4 mm', 'un grain de sel', 1.03, 'Un milliard de milliards : une goutte de la taille d’un <b>grain de sel</b>.'],
      ['10<sup>21</sup>', '4 mm', 'une fourmi', 1.15, 'Mille milliards de milliards : une goutte de pluie, de la taille d’une <b>fourmi</b>.'],
      ['6,02 × 10<sup>23</sup>', '3 cm', 'une pièce de 50 centimes', .75, 'Une <b class="qdm">mole</b> de molécules d’eau : enfin une quantité à notre échelle, <b>18 g</b>, qui tient au fond d’un verre.']
    ];
    function goutte(ctx, x, y, r) { ctx.save(); ctx.shadowColor = 'rgba(80,170,255,.55)'; ctx.shadowBlur = 26; boule(ctx, x, y, r, '#e4f6ff', '#4fb0f5', '#0f4fa8'); ctx.restore(); ctx.fillStyle = 'rgba(255,255,255,.75)'; ell(ctx, x - r * .42, y - r * .48, r * .2, r * .11, -.7); ctx.fill(); ctx.strokeStyle = 'rgba(200,235,255,.5)'; ctx.lineWidth = r * .04; ctx.beginPath(); ctx.arc(x, y, r * .82, .5, 1.6); ctx.stroke(); }
    var REF = [null,
      function (ctx, d) { var i, a, r = d * .36; for (i = 0; i < 22; i++) { a = i / 22 * PI2; ctx.strokeStyle = '#b04a63'; ctx.lineWidth = d * .018; ctx.beginPath(); ctx.moveTo(r * Math.cos(a), r * Math.sin(a)); ctx.lineTo(d * .45 * Math.cos(a), d * .45 * Math.sin(a)); ctx.stroke(); ctx.fillStyle = '#ff7d8f'; disque(ctx, d * .46 * Math.cos(a), d * .46 * Math.sin(a), d * .034); ctx.fill(); } boule(ctx, 0, 0, r, '#e9d5ff', '#8d6fd0', '#3d2a72'); var h = hasard(6); for (i = 0; i < 26; i++) { a = h() * PI2; var q = Math.sqrt(h()) * r * .88; ctx.fillStyle = 'rgba(255,125,143,.75)'; disque(ctx, q * Math.cos(a), q * Math.sin(a), d * .026); ctx.fill(); } },
      function (ctx, d, t) { ctx.rotate(-.3); ctx.strokeStyle = 'rgba(150,240,170,.8)'; ctx.lineWidth = d * .012; for (var i = 0; i < 4; i++) { ctx.beginPath(); for (var j = 0; j <= 30; j++) { var x = d * .42 + j * d * .013, y = (i - 1.5) * d * .05 + j / 30 * d * .07 * Math.sin(j * .5 - t * 5 + i) + (i - 1.5) * j * d * .004; if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.stroke(); } ctx.fillStyle = grad(ctx, 0, -d * .2, 0, d * .2, ['#c9ffcf', '#4fbf6e', '#1d6b3b']); rr(ctx, -d / 2, -d * .19, d, d * .38, d * .19); ctx.fill(); ctx.strokeStyle = 'rgba(225,255,230,.6)'; ctx.lineWidth = d * .012; ctx.stroke(); ctx.strokeStyle = 'rgba(20,80,45,.65)'; ctx.lineWidth = d * .02; ctx.beginPath(); for (i = 0; i <= 40; i++) { x = -d * .3 + i * d * .015; y = d * .07 * Math.sin(i * .9) * Math.cos(i * .33); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.stroke(); },
      function (ctx, d) { ctx.rotate(.18); ctx.fillStyle = grad(ctx, -d / 2, 0, d / 2, 0, ['#2c1608', '#8a5228', '#b5713a', '#5e3415', '#241005']); ctx.fillRect(-d / 2, -d * 4, d, d * 8); ctx.strokeStyle = 'rgba(30,14,4,.55)'; ctx.lineWidth = d * .014; for (var i = -14; i < 15; i++) { ctx.beginPath(); for (var j = 0; j <= 16; j++) { var x = -d / 2 + j * d / 16, y = i * d * .25 + d * .09 * Math.sin(j * .4 + i * 1.7) + d * .03 * Math.sin(j * 1.3 + i); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.stroke(); } },
      function (ctx, d) { var p = d * .26, l = d * .8; ctx.translate(-p * .4, p * .35); ctx.fillStyle = grad(ctx, -l / 2, -l / 2, l / 2, l / 2, ['rgba(255,255,255,.96)', 'rgba(196,210,240,.92)']); ctx.fillRect(-l / 2, -l / 2, l, l); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(-l / 2, -l / 2); ctx.lineTo(-l / 2 + p, -l / 2 - p * .7); ctx.lineTo(l / 2 + p, -l / 2 - p * .7); ctx.lineTo(l / 2, -l / 2); ctx.fill(); ctx.fillStyle = '#93a4cc'; ctx.beginPath(); ctx.moveTo(l / 2, -l / 2); ctx.lineTo(l / 2 + p, -l / 2 - p * .7); ctx.lineTo(l / 2 + p, l / 2 - p * .7); ctx.lineTo(l / 2, l / 2); ctx.fill(); },
      function (ctx, d, t) { ctx.strokeStyle = '#2a0f0a'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = d * .022; for (var i = 0; i < 3; i++) [-1, 1].forEach(function (q) { var x = d * (.02 + i * .07), b = Math.sin(t * 7 + i * 2 + q) * d * .015; ctx.globalAlpha *= 1; ctx.strokeStyle = q < 0 ? '#1c0906' : '#4a1c12'; ctx.beginPath(); ctx.moveTo(x, d * .02); ctx.lineTo(x + (i - 1) * d * .12 + q * d * .02, -d * .1); ctx.lineTo(x + (i - 1) * d * .2 + q * d * .035 + b, d * .22); ctx.stroke(); }); boule(ctx, d * .31, -d * .04, d * .105, '#d97b5a', '#6d2616', '#2c0c06'); ctx.fillStyle = grad(ctx, 0, -d * .06, 0, d * .08, ['#a8482c', '#4a170c']); ell(ctx, d * .1, 0, d * .13, d * .065, -.1); ctx.fill(); ctx.fillStyle = '#5a1d10'; disque(ctx, -d * .06, d * .015, d * .035); ctx.fill(); ctx.fillStyle = grad(ctx, 0, -d * .14, 0, d * .15, ['#b8563a', '#5a1d10', '#2a0b05']); ell(ctx, -d * .27, -d * .01, d * .2, d * .135, .12); ctx.fill(); ctx.strokeStyle = '#5a1d10'; ctx.lineWidth = d * .016; ctx.beginPath(); ctx.moveTo(d * .37, -d * .11); ctx.lineTo(d * .4, -d * .24); ctx.lineTo(d * .5, -d * .2); ctx.moveTo(d * .34, -d * .12); ctx.lineTo(d * .33, -d * .26); ctx.lineTo(d * .43, -d * .28); ctx.stroke(); ctx.fillStyle = '#fff'; disque(ctx, d * .345, -d * .065, d * .014); ctx.fill(); },
      function (ctx, d) { if (piece.complete && piece.naturalWidth) ctx.drawImage(piece, -d / 2, -d / 2, d, d); else boule(ctx, 0, 0, d / 2, '#ffe9a8', '#e0b040', '#8a6010'); }
    ];
    SonW.def('gouttes', {
      build: function (el, I) { var s = I.s; piece.src = '/mole/50ct.webp'; s.i = 0; s.p = 0; el.innerHTML = corps(['<span class="w-lab">molécules</span>' + T.map(function (e, i) { return btn(e[0], '', 'data-i="' + i + '"'); }).join('')]); s.o = toile($('.mw-cv', el), 880, 370, 880); choisir(el, 'data-i', 0); clics(el, function (b, a) { s.i = +a('data-i'); s.v = Math.max(1, Math.abs(s.i - s.p) / 2.6); choisir(el, 'data-i', s.i); }); },
      enter: function (el, I) { I.s.tp = null; },
      tick: function (el, I, t) {
        var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), D = 190; if (s.p !== s.i) { var q = (s.v || 1) * dt * .95; s.p = Math.abs(s.i - s.p) <= q ? s.i : s.p + Math.sign(s.i - s.p) * q; }
        cadreRond(s.o, function () {
          ctx.clearRect(0, 0, 880, 370);
          for (var i = 0; i < T.length; i++) {
            var z = s.p - i; if (Math.abs(z) >= .8) continue; var al = clamp(1.25 - Math.abs(z) * 1.6, 0, 1), f = Math.pow(16, -z), e = T[i]; ctx.save(); ctx.globalAlpha = al;
            var x1 = i ? 270 : 440; ctx.save(); ctx.translate(440, 158); ctx.scale(f, f); ctx.translate(x1 - 440, 0); if (i) goutte(ctx, 0, 0, D / 2); else eau(ctx, 0, -18, 6.4, .25 * Math.sin(t * .8)); ctx.restore();
            if (REF[i]) { ctx.save(); ctx.translate(440, 158); ctx.scale(f, f); ctx.translate(170, 0); REF[i](ctx, D * e[3], t); ctx.restore(); }
            var az = clamp(1 - Math.abs(z) * 5, 0, 1); if (az > 0) {
              ctx.globalAlpha = az; var bas = ctx.createLinearGradient(0, 262, 0, 300); bas.addColorStop(0, 'rgba(8,11,32,0)'); bas.addColorStop(1, 'rgba(8,11,32,.92)'); ctx.fillStyle = bas; ctx.fillRect(0, 262, 880, 108);
              var y = 282; ctx.strokeStyle = SLATE; ctx.lineWidth = 2; if (i) { fleche(ctx, x1, y, x1 - D / 2, y, SLATE, 2, 11); fleche(ctx, x1, y, x1 + D / 2, y, SLATE, 2, 11); }
              txt(ctx, e[1], x1, 306, { size: 23, col: NOMBRE }); txt(ctx, i ? 'la goutte d’eau' : 'une molécule d’eau', x1, 338, { size: 20, col: SLATE }); if (i) txt(ctx, e[2], 610, 338, { size: 20, col: SLATE });
            }
            ctx.restore();
          }
        });
        message(el, s, T[Math.round(s.p)][4]);
      }
    });
  })();

  /* ------------------------------------------------------------------ de l'échelle microscopique à l'échelle macroscopique */
  (function () {
    var h = hasard(12), M = []; for (var i = 0; i < 9; i++) M.push([(i % 3 - 1) * 78 + h() * 40 - 20, (Math.floor(i / 3) - 1) * 78 + h() * 40 - 20, h() * PI2, (h() - .5) * 60, (h() - .5) * 60, (h() - .5) * 2]);
    SonW.def('micromacro', {
      build: function (el, I) { el.innerHTML = corps([], { sansMsg: 1 }); I.s.o = toile($('.mw-cv', el), 880, 350, 880); },
      enter: function (el, I) { I.s.tp = null; },
      tick: function (el, I, t) {
        var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), X = 165, Y = 150, R = 128; ctx.clearRect(0, 0, 880, 350);
        ctx.save(); disque(ctx, X, Y, R); ctx.fillStyle = grad(ctx, X - R, Y - R, X + R, Y + R, ['#2a8bd8', '#1c4f9e', '#173a78']); ctx.fill(); ctx.clip();
        M.forEach(function (m) { m[0] += m[3] * dt; m[1] += m[4] * dt; m[2] += m[5] * dt; [0, 1].forEach(function (k) { if (m[k] > 150) m[k] -= 300; if (m[k] < -150) m[k] += 300; }); eau(ctx, X + m[0], Y + m[1], 1.75, m[2]); }); ctx.restore();
        passage(ctx, 316, Y, 248, 104, '#4fb0f5', '#ff9a5c');
        ctx.save(); disque(ctx, 715, Y, R); ctx.fillStyle = grad(ctx, 715 - R, Y - R, 715 + R, Y + R, ['#e8559a', '#e9744f', '#c98a26']); ctx.fill(); verre(ctx, 715, Y + 88, 170, 118, 22); ctx.restore();
        txt(ctx, 'échelle microscopique', X, 302, { size: 21, col: NOMBRE }); txt(ctx, 'quelques molécules d’eau', X, 330, { size: 19, col: SLATE });
        txt(ctx, 'échelle macroscopique', 715, 302, { size: 21, col: MASSE }); txt(ctx, '18 g d’eau, au fond d’un verre', 715, 330, { size: 19, col: SLATE });
      }
    });
  })();

  /* ================================================================= */
  /* À quoi ressemble une mole de…                                          */
  /* ================================================================= */
  (function () {
    var D = {
      eau: ['eau', '18 g', 'Une mole d’eau : <b>18 g</b>, soit 18 mL, une grosse cuillerée au fond du verre.'],
      al: ['aluminium', '27 g', 'Une mole d’aluminium : <b>27 g</b>, une boule de papier froissé. Le métal seul formerait un cube de 2,2 cm de côté.'],
      cu: ['cuivre', '63,5 g', 'Une mole de cuivre : <b>63,5 g</b>, un petit tas de billes. Le métal seul formerait un cube de 1,9 cm de côté.'],
      sel: ['sel', '58,4 g', 'Une mole de sel : <b>58,4 g</b>, environ deux grosses cuillerées.'],
      sucre: ['sucre', '342 g', 'Une mole de sucre (saccharose) : <b>342 g</b>, environ 70 morceaux ! Chaque molécule contient 45 atomes : elle est très lourde.'],
      he: ['hélium', '4 g', 'Une mole d’hélium : seulement <b>4 g</b>, mais un ballon de 24 L, de 36 cm de diamètre. Un gaz occupe beaucoup de place.']
    };
    function scene(ctx, W, H, cle) {
      var k = cle === 'he' ? H / 47 : H / 20.5, sol = H - 40, xv = 250, xs = 560, i, q, h = hasard(31);
      ctx.fillStyle = grad(ctx, 0, 0, 0, sol, ['#141b45', '#26306a']); ctx.fillRect(0, 0, W, sol); ctx.strokeStyle = 'rgba(160,190,255,.08)'; ctx.lineWidth = 1; ctx.beginPath(); for (i = 46; i < W; i += 46) { ctx.moveTo(i, 0); ctx.lineTo(i, sol); } for (i = sol - 46; i > 0; i -= 46) { ctx.moveTo(0, i); ctx.lineTo(W, i); } ctx.stroke();
      ctx.fillStyle = grad(ctx, 0, sol, 0, H, ['#8a6a44', '#4e3a24']); ctx.fillRect(0, sol, W, H - sol); ctx.fillStyle = 'rgba(255,225,180,.45)'; ctx.fillRect(0, sol, W, 2);
      /* verre de 20 cL et règle, toujours à la même échelle que l'échantillon */
      verre(ctx, xv, sol + 4, 10 * k, 7 * k, cle === 'eau' ? 1.05 * k : 0); txt(ctx, 'verre de 20 cL', xv, sol + 22, { size: 19, col: '#ffe9cc' });
      ctx.fillStyle = '#f3d98c'; ctx.fillRect(70, sol - 10 * k, 22, 10 * k); ctx.fillStyle = '#6b4a08'; for (i = 0; i <= 10; i++) ctx.fillRect(70, sol - i * k - (i ? 0 : 1), i % 5 ? 8 : 14, 1.6); txt(ctx, '10 cm', 81, sol - 10 * k - 14, { size: 16, col: '#f3d98c' });
      ctx.fillStyle = 'rgba(0,0,0,.28)';
      if (cle === 'eau') { txt(ctx, '18 mL', xs - 60, sol - 60, { size: 24, col: NOMBRE }); fleche(ctx, xs - 104, sol - 56, xv + 3.1 * k, sol - .6 * k, NOMBRE, 2.4, 13); }
      else if (cle === 'he') {
        var r = 17.6 * k, cy = Math.max(r + 8, sol - 2.35 * r); ctx.strokeStyle = '#cfd6f5'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(xs, cy + r * 1.05); ctx.bezierCurveTo(xs + 16, cy + r * 1.3, xs - 12, sol - 16, xs + 4, sol + 4); ctx.stroke();
        var g = ctx.createRadialGradient(xs - r * .4, cy - r * .4, r * .05, xs, cy, r * 1.05); g.addColorStop(0, '#fffbd0'); g.addColorStop(.45, '#facc15'); g.addColorStop(1, '#a86a04'); ctx.fillStyle = g; ell(ctx, xs, cy, r * .96, r * 1.03); ctx.fill(); ctx.fillStyle = '#a86a04'; ctx.beginPath(); ctx.moveTo(xs - 7, cy + r * 1.09); ctx.lineTo(xs + 7, cy + r * 1.09); ctx.lineTo(xs, cy + r * 1.01); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ell(ctx, xs - r * .42, cy - r * .48, r * .13, r * .26, .6); ctx.fill(); txt(ctx, '24 L', xs, cy + 4, { size: 26, col: '#5b3a00', poids: 800 });
      } else if (cle === 'sucre') {
        var c = 1.5 * k; ell(ctx, xs, sol + 3, 6.9 * c, 8); ctx.fill();
        for (var l = 0; l < 7; l++) for (i = 0; i < 13 - l; i++) { var x = xs - (13 - l) * c / 2 + i * c, y = sol + 3 - (l + 1) * c * .95; ctx.fillStyle = grad(ctx, x, y, x + c, y + c, ['#ffffff', '#ccd5ea']); rr(ctx, x + .7, y, c * .95, c * .93, 3); ctx.fill(); ctx.strokeStyle = 'rgba(110,125,165,.55)'; ctx.lineWidth = 1; ctx.stroke(); }
      } else if (cle === 'sel') {
        var a = 3.7 * k; ell(ctx, xs, sol + 4, a * 1.5, 9); ctx.fill(); ctx.fillStyle = grad(ctx, 0, sol - 8, 0, sol + 4, ['#aeb8d6', '#67729a']); ell(ctx, xs, sol - 2, a * 1.4, 8); ctx.fill(); var ht = a * .95; ctx.fillStyle = grad(ctx, xs - a, 0, xs + a, 0, ['#ffffff', '#f0f4ff', '#b9c4de']); ctx.beginPath(); ctx.moveTo(xs - a * 1.12, sol - 4); ctx.quadraticCurveTo(xs - a * .3, sol - ht, xs, sol - ht); ctx.quadraticCurveTo(xs + a * .34, sol - ht, xs + a * 1.12, sol - 4); ctx.fill();
        for (i = 0; i < 170; i++) { q = h() * 2 - 1; ctx.fillStyle = i % 2 ? 'rgba(110,125,165,.5)' : '#fff'; ctx.fillRect(xs + q * a * .95, sol - 6 - h() * (ht - 8) * Math.pow(1 - Math.abs(q), .9), 2, 2); }
      } else if (cle === 'al') {
        var ra = 2.7 * k, ya = sol + 3 - ra * .95; ell(ctx, xs, sol + 3, ra, 7); ctx.fill(); ctx.save(); ctx.beginPath(); for (i = 0; i <= 26; i++) { q = i % 26 / 26 * PI2; var rq = ra * (.93 + .07 * Math.sin((i % 26) * 2.7)); if (i) ctx.lineTo(xs + rq * Math.cos(q), ya + rq * Math.sin(q)); else ctx.moveTo(xs + rq, ya); } ctx.closePath(); ctx.fillStyle = '#9aa5c4'; ctx.fill(); ctx.clip();
        for (i = 0; i < 150; i++) { var px = xs + (h() * 2 - 1) * ra, py = ya + (h() * 2 - 1) * ra, lum = clamp(1 - Math.hypot(px - xs + ra * .4, py - ya + ra * .45) / ra / 1.7 + (h() - .5) * .5, 0, 1), v = Math.round(70 + 185 * lum); ctx.fillStyle = 'rgb(' + v + ',' + Math.min(255, v + 6) + ',' + Math.min(255, v + 22) + ')'; ctx.beginPath(); for (var j = 0; j < 3; j++) { ctx.lineTo(px + (h() - .5) * ra * .62, py + (h() - .5) * ra * .62); } ctx.fill(); } ctx.restore();
      } else {
        var b = .3 * k, L = [9, 8, 7, 5, 3]; ell(ctx, xs, sol + 3, 10 * b, 6); ctx.fill(); L.forEach(function (n, l) { for (var i = 0; i < n; i++) boule(ctx, xs + (i - (n - 1) / 2) * 2 * b, sol + 3 - b - l * b * 1.72, b, '#ffe3cc', '#dd6b2c', '#6b270c'); });
      }
    }
    SonW.def('unemole', {
      build: function (el, I) { var s = I.s; s.c = 'eau'; s.f = 1; el.innerHTML = corps([Object.keys(D).map(function (c) { return btn(D[c][0], '', 'data-c="' + c + '"'); }).join('')]); s.o = toile($('.mw-cv', el), 880, 400, 880); choisir(el, 'data-c', s.c); clics(el, function (b, a) { if (a('data-c') === s.c) return; s.av = s.c; s.c = a('data-c'); s.f = 0; choisir(el, 'data-c', s.c); }); },
      enter: function (el, I) { I.s.tp = null; I.s.vu = null; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t); if (s.f === 1 && s.vu === s.c) return; s.f = Math.min(1, s.f + dt / .45); s.vu = s.f === 1 ? s.c : null;
        cadreRond(s.o, function (ctx) { ctx.clearRect(0, 0, 880, 400); if (s.f < 1) scene(ctx, 880, 400, s.av); ctx.globalAlpha = lisse(s.f); scene(ctx, 880, 400, s.c); txt(ctx, '1 mol', 790, 44, { size: 24, col: QDM }); txt(ctx, D[s.c][1], 790, 76, { size: 30, col: MASSE, poids: 800 }); ctx.globalAlpha = 1; });
        message(el, s, D[s.c][2]);
      }
    });
  })();

  /* ================================================================= */
  /* L'air de la salle                                                      */
  /* ================================================================= */
  (function () {
    var NA = 6.02e23, h0 = hasard(77), MOL = []; for (var q = 0; q < 80; q++) MOL.push([h0(), h0(), h0(), q % 5 === 0, h0() * PI2, (h0() - .5) * .16, (h0() - .5) * .3, (h0() - .5) * .3, (h0() - .5) * 3]);
    function dessin(o, L, l, h, dt) {
      var ctx = o.ctx, W = 880, H = o.H, k = Math.min((W - 170) / (L + l * .6), (H - 78) / (h + l * .45)), ox = W / 2 - (L + l * .6) * k / 2 - 14, oy = H - 42;
      function P(x, y, z) { return [ox + x * k + z * k * .6, oy - y * k - z * k * .45]; }
      function poly(p, f, s) { ctx.beginPath(); p.forEach(function (a, i) { var b = P(a[0], a[1], a[2]); if (i) ctx.lineTo(b[0], b[1]); else ctx.moveTo(b[0], b[1]); }); ctx.closePath(); if (f) { ctx.fillStyle = f; ctx.fill(); } if (s) { ctx.strokeStyle = s; ctx.lineWidth = 1.5; ctx.stroke(); } }
      function seg(a, b, c, w) { a = P(a[0], a[1], a[2]); b = P(b[0], b[1], b[2]); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      ctx.clearRect(0, 0, W, H);
      poly([[0, 0, 0], [L, 0, 0], [L, 0, l], [0, 0, l]], '#7d5f3c'); for (var z = .5; z < l; z += .5) seg([0, 0, z], [L, 0, z], 'rgba(35,20,8,.4)', 1);
      poly([[0, 0, l], [L, 0, l], [L, h, l], [0, h, l]], grad(ctx, 0, P(0, h, l)[1], 0, P(0, 0, l)[1], ['#5a679a', '#465285'])); poly([[0, 0, 0], [0, 0, l], [0, h, l], [0, h, 0]], '#4a568a');
      poly([[0, h * .35, l * .2], [0, h * .35, l * .8], [0, h * .85, l * .8], [0, h * .85, l * .2]], '#a9dcff', '#dfe7ff'); seg([0, h * .35, l * .5], [0, h * .85, l * .5], '#dfe7ff', 2);
      poly([[L * .3, h * .3, l], [L * .7, h * .3, l], [L * .7, h * .8, l], [L * .3, h * .8, l]], '#14532d', '#c08a3e');
      for (var j = Math.floor((l - 1) / 1.8) - 1; j >= 0; j--) for (var i = 0; i < Math.floor((L - 1) / 2.5); i++) { var x0 = 1 + i * 2.5, z0 = .9 + j * 1.8; [[.05, .55], [1.25, .55], [.05, .05], [1.25, .05]].forEach(function (p) { seg([x0 + p[0], 0, z0 + p[1]], [x0 + p[0], .75, z0 + p[1]], '#3d2413', 2.5); }); poly([[x0, .75, z0], [x0 + 1.3, .75, z0], [x0 + 1.3, .75, z0 + .6], [x0, .75, z0 + .6]], '#c98a4b'); poly([[x0 + .35, .45, z0 - .45], [x0 + .85, .45, z0 - .45], [x0 + .85, .45, z0 - .05], [x0 + .35, .45, z0 - .05]], '#3f7fe0'); seg([x0 + .4, 0, z0 - .4], [x0 + .4, .45, z0 - .4], '#1f3d78', 2); seg([x0 + .8, 0, z0 - .4], [x0 + .8, .45, z0 - .4], '#1f3d78', 2); }
      MOL.forEach(function (m) { [0, 1, 2].forEach(function (a) { m[a] += m[5 + a] * dt; if (m[a] > 1 || m[a] < 0) { m[5 + a] *= -1; m[a] = clamp(m[a], 0, 1); } }); m[4] += m[8] * dt; var c = P(.15 + m[0] * (L - .3), .2 + m[1] * (h - .4), .1 + m[2] * (l - .2)), r = 4.6, dx = r * .75 * Math.cos(m[4]), dy = r * .75 * Math.sin(m[4]), C = m[3] ? ['#ffc9c4', '#f0605a', '#a32630'] : ['#dcecff', '#5b9dff', '#1d4fae']; ctx.globalAlpha = .92; boule(ctx, c[0] - dx, c[1] - dy, r, C[0], C[1], C[2]); boule(ctx, c[0] + dx, c[1] + dy, r, C[0], C[1], C[2]); ctx.globalAlpha = 1; });
      ctx.save(); ctx.setLineDash([6, 5]); [[[L, 0, 0], [L, h, 0]], [[0, h, 0], [L, h, 0]], [[L, h, 0], [L, h, l]], [[0, 0, 0], [0, h, 0]], [[0, 0, 0], [L, 0, 0]], [[L, 0, 0], [L, 0, l]], [[L, 0, l], [L, h, l]]].forEach(function (s) { seg(s[0], s[1], 'rgba(225,235,255,.5)', 1.6); }); ctx.restore();
      function cote(a, b, t, dx, dy, al, tx, ty) { a = P(a[0], a[1], a[2]); b = P(b[0], b[1], b[2]); var mx = (a[0] + b[0]) / 2 + dx, my = (a[1] + b[1]) / 2 + dy; fleche(ctx, mx, my, a[0] + dx, a[1] + dy, SLATE, 1.8, 10); fleche(ctx, mx, my, b[0] + dx, b[1] + dy, SLATE, 1.8, 10); txt(ctx, t, mx + tx, my + ty, { size: 19, col: '#fff', align: al }); }
      cote([0, 0, 0], [L, 0, 0], fmt(L) + ' m', 0, 11, 'center', 0, 17); cote([L, 0, 0], [L, 0, l], fmt(l) + ' m', 13, 8, 'left', 10, 9); cote([L, 0, l], [L, h, l], fmt(h, h % 1 ? 1 : 0) + ' m', 13, 0, 'left', 10, 0);
      boule(ctx, 22, 21, 7, '#ffc9c4', '#f0605a', '#a32630'); boule(ctx, 31, 21, 7, '#ffc9c4', '#f0605a', '#a32630'); txt(ctx, 'dioxygène', 45, 22, { size: 17, col: '#ffb0a8', align: 'left' }); boule(ctx, 22, 47, 7, '#dcecff', '#5b9dff', '#1d4fae'); boule(ctx, 31, 47, 7, '#dcecff', '#5b9dff', '#1d4fae'); txt(ctx, 'diazote', 45, 48, { size: 17, col: '#a9cdff', align: 'left' });
      txt(ctx, 'molécules très agrandies !', 862, 22, { size: 16, col: SLATE, align: 'right' });
    }
    SonW.def('salle', {
      build: function (el, I) { var s = I.s; function c(n, a, b, p, v, k) { return '<label class="gr-r"><span>' + n + '</span><input class="w-range" type="range" min="' + a + '" max="' + b + '" step="' + p + '" value="' + v + '" data-d="' + k + '"></label>'; } el.innerHTML = corps(['<span class="gr-rs">' + c('longueur', 5, 15, 1, 8, 'L') + c('largeur', 4, 10, 1, 7, 'l') + c('hauteur', 2.5, 4, .5, 3, 'h') + '</span>']); s.o = toile($('.mw-cv', el), 880, 370, 880); s.e = $$('input', el); },
      enter: function (el, I) { I.s.tp = null; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t), L = +s.e[0].value, l = +s.e[1].value, h = +s.e[2].value, V = L * l * h, m = 1.2 * V; dessin(s.o, L, l, h, dt);
        message(el, s, 'Volume : <b>' + fmt(V) + ' m³</b>, donc environ <b class="mas">' + fmt(m) + ' kg</b> d’air.<br>Dioxygène : ' + fmt(.23 * m) + ' kg, soit <b class="qdm">' + sci(.23 * m / 5.3e-26 / NA, 1) + ' mol</b> · Diazote : ' + fmt(.76 * m) + ' kg, soit <b class="qdm">' + sci(.76 * m / 4.7e-26 / NA, 1) + ' mol</b>');
      }
    });
  })();

  /* ================================================================= */
  /* Même masse, même nombre d'atomes ?                                     */
  /* ================================================================= */
  (function () {
    var M = [['cuivre', 89, 6.3e22, ['#ffb07a', '#b4501c']], ['aluminium', 5, 8.7e21, ['#eef2ff', '#8d98ba']], ['zinc', 5, 3.5e21, ['#b9c9e8', '#4f6590']], ['étain', 1, 3.9e20, ['#e6dcc0', '#8a7d58']]], TOT = M.reduce(function (a, m) { return a + m[2]; }, 0);
    SonW.def('piece', {
      build: function (el, I) { var s = I.s; s.m = 0; s.a = 0; el.innerHTML = corps([btn('en masse', '', 'data-m="0"') + btn('en nombre d’atomes', '', 'data-m="1"')]); s.o = toile($('.mw-cv', el), 880, 380, 880); choisir(el, 'data-m', 0); clics(el, function (b, a) { s.m = +a('data-m'); choisir(el, 'data-m', s.m); }); },
      enter: function (el, I) { I.s.tp = null; },
      tick: function (el, I, t) {
        var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), x0 = 84, y0 = 334, hh = 286, w = 770, i, p; s.a = clamp(s.a + (s.m ? dt : -dt) / 1.1, 0, 1); var e = lisse(s.a); ctx.clearRect(0, 0, 880, 380);
        ctx.lineWidth = 1; for (p = 0; p <= 100; p += 20) { var y = y0 - p / 100 * hh; ctx.strokeStyle = p ? 'rgba(160,190,255,.16)' : SLATE; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); ctx.stroke(); txt(ctx, p + ' %', x0 - 12, y, { size: 16, col: SLATE, align: 'right' }); }
        M.forEach(function (m, i) { var v = m[1] + (m[2] / TOT * 100 - m[1]) * e, x = x0 + (i + .5) * w / 4, h = Math.max(3, v / 100 * hh); ctx.fillStyle = grad(ctx, 0, y0 - h, 0, y0, m[3]); rr(ctx, x - 55, y0 - h, 110, h, Math.min(8, h / 2)); ctx.fill(); txt(ctx, s.a > 0 ? fmt(v, v < 50 ? 1 : 0) + ' %' : m[1] + ' %', x, y0 - h - 18, { size: 23, col: e > .5 ? NOMBRE : MASSE }); txt(ctx, m[0], x, y0 + 24, { size: 20 }); });
        message(el, s, s.m ? 'À masse égale, il y a 2,5 fois plus d’atomes d’<b>aluminium</b> que d’atomes de <b>zinc</b> : un atome d’aluminium est 2,5 fois plus léger.' : 'L’aluminium et le zinc représentent chacun <b>5 % de la masse</b> de la pièce.');
      }
    });
  })();
})();
