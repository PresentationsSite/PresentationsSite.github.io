/*
 * Présentation « Lentilles » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 * Ils reprennent les animations d'origine (formimage, flouimage, doublerefr, cachelentille, foyerimage, planfocal, avecindic, troisrayons, finlentilles, defoeil).
 *
 *   herolent       page de titre : un cerisier, une lentille et son image renversée
 *   image          devant un écran : rien, un grand trou, un petit trou, une lentille
 *   ecran          position de l'écran et mise au point (data-m="cache" : lentille en partie cachée)
 *   retirer        data-m="lentille" ou "ecran" : ce qui se passe quand on les retire
 *   double         les deux réfractions dans une lentille
 *   foyer          data-m="image" (l'objet s'éloigne), "film" (le film à l'envers), "complet" (F, F' et f')
 *   mince          de la lentille réelle à la lentille mince (3 fragments .cpt)
 *   planfocal      objet lointain décalé par rapport à l'axe
 *   construction   les trois rayons particuliers, tracés un à un
 *   grandissement  image d'un objet, γ calculé en direct
 *   thales         grandissement et théorème de Thalès (3 fragments .cpt)
 *   reduit         de l'œil réel à l'œil réduit (3 fragments .cpt)
 *   oeil           accommodation, défauts de l'œil et corrections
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
  function nuage(ctx, x, y, r, al, rgb) { var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + (rgb || '235,242,255') + ',' + al + ')'); g.addColorStop(1, 'rgba(' + (rgb || '235,242,255') + ',0)'); ctx.fillStyle = g; disque(ctx, x, y, r); ctx.fill(); }
  function rad(a) { return a * Math.PI / 180; }
  function seg(ctx, x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
  function pointe(ctx, x, y, a, col, L) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(L * .55, 0); ctx.lineTo(-L * .45, -L * .5); ctx.lineTo(-L * .45, L * .5); ctx.closePath(); ctx.fill(); ctx.restore(); }
  /* rayon lumineux suivant une ligne brisée ; o.f : fraction déjà parcourue, o.w : épaisseur, o.al : opacité, o.sf : longueur minimale d'un tronçon fléché, o.q : taille des flèches, o.p : positions des flèches (fraction de chaque tronçon) */
  function rayon(ctx, P, col, o) {
    o = o || {}; var f = o.f == null ? 1 : clamp(o.f, 0, 1), w = o.w || 3, T = 0, i, L = [], Q = [P[0]], F = []; if (f <= 0) return;
    for (i = 1; i < P.length; i++) { L.push(Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); T += L[i - 1]; }
    var r = T * f; for (i = 1; i < P.length && r > 0; i++) { var q = Math.min(1, r / L[i - 1]), a = P[i - 1], b = P[i]; Q.push([a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]); (o.p || [.55]).forEach(function (u) { if (q > u && L[i - 1] > (o.sf || 34)) F.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]); }); r -= L[i - 1]; }
    ctx.save(); ctx.globalAlpha *= o.al == null ? 1 : o.al; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = col; if (o.tirets) ctx.setLineDash(o.tirets);
    ctx.beginPath(); Q.forEach(function (q, i) { ctx[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); if (!o.net) { ctx.save(); ctx.globalAlpha *= .2; ctx.lineWidth = w * 3.4; ctx.stroke(); ctx.restore(); } ctx.lineWidth = w; ctx.stroke(); ctx.setLineDash([]);
    if (!o.nu) F.forEach(function (k) { pointe(ctx, k[0], k[1], k[2], col, o.q || w * 2.2 + 9); });
    if (o.t != null && f >= 1) { for (i = 0; i < 2; i++) { r = ((o.t * .16 + i / 2) % 1) * T; for (var k = 0; k < L.length - 1 && r > L[k]; k++) r -= L[k]; a = P[k]; b = P[k + 1]; q = r / L[k]; nuage(ctx, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, w * 1.35, .6, '255,255,255'); } }   /* éclats qui filent dans le sens de propagation */
    ctx.restore();
  }
  function tirets(ctx, x1, y1, x2, y2, col, w, D) { ctx.save(); ctx.setLineDash(D || [8, 7]); ctx.strokeStyle = col; ctx.lineWidth = w || 2; seg(ctx, x1, y1, x2, y2); ctx.restore(); }
  function curseur(nom, lab, a, b, v, pas) { return '<span class="mw-sl"><span class="w-lab">' + lab + '</span><input type="range" class="w-range" data-c="' + nom + '" min="' + a + '" max="' + b + '" value="' + v + '" step="' + (pas || 1) + '"><span class="w-val" data-v="' + nom + '"></span></span>'; }
  function gliss(el, f) { el.addEventListener('input', function (e) { if (e.target.matches('[data-c]')) f(e.target.getAttribute('data-c'), +e.target.value); }); }

  function calque(ctx, W, H, f) { var k = ctx.getTransform().a, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = Math.ceil(W * k); c.height = Math.ceil(H * k); x.scale(k, k); f(x); return { c: c, W: c.width / k, H: c.height / k }; }   /* dessin préparé une fois, puis recopié à chaque image */
  function glisser(c, s, W, prendre, bouger) {   /* déplacer un point du schéma à la souris ou au doigt : prendre(x, y) dit ce qui est saisi (ou null), bouger(quoi, x, y) */
    function pt(e) { var r = c.getBoundingClientRect(), k = W / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; }
    c.addEventListener('pointerdown', function (e) { var p = pt(e), q = prendre(p[0], p[1]); if (q == null) return; s.pris = q; c.setPointerCapture(e.pointerId); e.stopPropagation(); });
    c.addEventListener('pointermove', function (e) { var p = pt(e); if (s.pris != null) bouger(s.pris, p[0], p[1]); else c.style.cursor = prendre(p[0], p[1]) != null ? 'grab' : ''; });
    ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { s.pris = null; }); });
    ['touchstart', 'touchmove'].forEach(function (n) { c.addEventListener(n, function (e) { if (s.pris != null) e.stopPropagation(); }, { passive: true }); });
  }
  function regler(el, nom, v) { var i = $('[data-c="' + nom + '"]', el); if (i) i.value = v; }
  function valeur(el, nom, m) { var v = $('[data-v="' + nom + '"]', el); if (v && v.textContent !== m) v.textContent = m; }
  function vers(a, b, dt, tau) { return a + (b - a) * (1 - Math.exp(-dt / tau)); }   /* rejoint b en douceur */

  /* ------------------------------------------------------------------ couleurs du chapitre
     objet en bleu, image en jaune (comme dans la définition), foyers en mauve, les trois rayons particuliers dans les couleurs du cours */
  var OBJ = '#56C1FF', IMA = '#FFF056', FOY = '#d9b3ff', LUM = '#ffd873', AXE = 'rgba(205,218,255,.45)', R1 = '#ff6b7d', R2 = '#E0B43E', R3 = '#77FFBB', FAIS = '#b9a5ff', ROSE = '#ff86bd', BRUN = '#ffb27a';

  function axe(ctx, x0, x1, y) { tirets(ctx, x0, y, x1, y, AXE, 1.6, [9, 7]); }
  function point(ctx, x, y, col, lab, dx, dy, size) { ctx.fillStyle = col; disque(ctx, x, y, 4.6); ctx.fill(); if (lab) txt(ctx, lab, x + dx, y + dy, { size: size || 22, poids: 800, col: col }); }
  /* lentille convergente : verre (bords minces) et, si sym, son symbole ; h : demi-hauteur, e : demi-épaisseur */
  function lentille(ctx, x, y, h, e, sym) {
    ctx.save(); ctx.beginPath(); ctx.moveTo(x, y - h); ctx.quadraticCurveTo(x + 2 * e, y, x, y + h); ctx.quadraticCurveTo(x - 2 * e, y, x, y - h); ctx.closePath();
    ctx.fillStyle = grad(ctx, x - e, 0, x + e, 0, ['rgba(120,200,255,.30)', 'rgba(205,238,255,.16)', 'rgba(120,200,255,.34)']); ctx.fill(); ctx.strokeStyle = 'rgba(190,228,255,.75)'; ctx.lineWidth = 1.8; ctx.stroke();
    if (sym) { ctx.strokeStyle = '#e8f4ff'; ctx.lineWidth = 2.6; ctx.lineCap = ctx.lineJoin = 'round'; seg(ctx, x, y - h, x, y + h); [-1, 1].forEach(function (d) { ctx.beginPath(); ctx.moveTo(x - 9, y + d * (h - 11)); ctx.lineTo(x, y + d * h); ctx.lineTo(x + 9, y + d * (h - 11)); ctx.stroke(); }); }
    ctx.restore();
  }
  function cote(ctx, x1, x2, y, lab, col) { var m = (x1 + x2) / 2, q = Math.min(18, Math.abs(x2 - x1) / 4); if (Math.abs(x2 - x1) < 26) return; fleche(ctx, m - q, y, x1, y, col, 2, 10); fleche(ctx, m + q, y, x2, y, col, 2, 10); txt(ctx, lab, m, y, { size: 21, poids: 700, col: col }); }

  /* cerisier en fleur : l'objet dont on forme l'image. Dessiné une seule fois (320 × 400), le pied au milieu en bas */
  var ARB = null;
  function dessineArbre(x) {
    var A = hasard(11), i, B = [[160, 128, 74], [92, 172, 60], [228, 172, 60], [122, 92, 52], [198, 92, 52], [160, 200, 58], [64, 206, 40], [256, 206, 40], [160, 58, 42]];
    x.fillStyle = grad(x, 130, 0, 192, 0, ['#6b4636', '#9a6a50', '#5a392c']); x.beginPath(); x.moveTo(138, 400); x.quadraticCurveTo(152, 330, 144, 240); x.lineTo(176, 240); x.quadraticCurveTo(170, 330, 184, 400); x.closePath(); x.fill();
    x.strokeStyle = '#7d5341'; x.lineCap = 'round'; x.lineWidth = 13; x.beginPath(); x.moveTo(158, 306); x.quadraticCurveTo(124, 262, 96, 228); x.moveTo(164, 290); x.quadraticCurveTo(196, 256, 226, 224); x.stroke();
    B.forEach(function (b) { boule(x, b[0], b[1], b[2], '#ffb3d3', '#f66aa4', '#d83a80'); });
    for (i = 0; i < 260; i++) { var b = B[Math.floor(A() * B.length)], a = A() * PI2, r = b[2] * Math.sqrt(A()) * .97, h = A(); x.fillStyle = h < .4 ? '#ffd3e5' : h < .75 ? '#ff9cc6' : '#e94f90'; x.globalAlpha = .85; disque(x, b[0] + r * Math.cos(a), b[1] + r * Math.sin(a), 3 + 5 * A()); x.fill(); } x.globalAlpha = 1;
  }
  function spriteArbre() { if (!ARB) { ARB = document.createElement('canvas'); ARB.width = 480; ARB.height = 600; var x = ARB.getContext('2d'); x.scale(1.5, 1.5); dessineArbre(x); } return ARB; }
  /* arbre de hauteur H dont le milieu est en (x, y) ; inv : image renversée */
  function arbre(ctx, x, y, H, inv) { ctx.save(); ctx.translate(x, y); if (inv) ctx.scale(-1, -1); ctx.drawImage(spriteArbre(), -.4 * H, -.5 * H, .8 * H, H); ctx.restore(); }

  /* image reçue par l'écran, vue de face : moyenne des images données par chaque point de l'ouverture (rayon r, partie haute masquée sur une fraction c).
     L'image venue du point (u, v) de l'ouverture est décalée de k·(u, v) : k = 0 quand l'écran est exactement à l'endroit de l'image */
  function flou(s, dessin, w, h, k, r, c, cle) {
    cle = [cle, w, h, (k * r).toFixed(1), k < 0, c.toFixed(2)].join(); if (s.fk === cle) return s.fc; s.fk = cle;
    var b = Math.abs(k) * r, q = b < 1.2 ? 2 : b < 6 ? 1 : .5, W = Math.round(w * q), H = Math.round(h * q), a = document.createElement('canvas'), x, D, N, S, n = 0, i, j, m, o; a.width = W; a.height = H; x = a.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.setTransform(q, 0, 0, q, W / 2, H / 2); dessin(x); D = x.getImageData(0, 0, W, H); S = new Float32Array(W * H * 3); N = clamp(Math.round(b * b * q * q * .9), 1, 120);
    for (j = 0; j < N; j++) {
      var g = N < 2 ? 0 : r * Math.sqrt((j + .5) / N), t = j * 2.39996, u = g * Math.cos(t), v = g * Math.sin(t); if (N > 1 && v < -r + 2 * r * c) continue; n++;
      var dx = Math.round(u * k * q), dy = Math.round(v * k * q), X0 = Math.max(0, dx), X1 = Math.min(W, W + dx), Y0 = Math.max(0, dy), Y1 = Math.min(H, H + dy);
      for (m = Y0; m < Y1; m++) for (o = ((m - dy) * W + X0 - dx) * 4, i = (m * W + X0) * 3; i < (m * W + X1) * 3; i += 3, o += 4) { S[i] += D.data[o]; S[i + 1] += D.data[o + 1]; S[i + 2] += D.data[o + 2]; }
    }
    for (i = 0, o = 0, n = n || 1; i < S.length; i += 3, o += 4) { D.data[o] = S[i] / n; D.data[o + 1] = S[i + 1] / n; D.data[o + 2] = S[i + 2] / n; } x.putImageData(D, 0, 0); s.fc = a; return a;
  }

  /* ------------------------------------------------------------------ page de titre : un cerisier, une lentille, et son image renversée */
  SonW.def('herolent', {
    build: function (el, I) { I.s.o = toile(el, 620, 235, 620); }, enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, y = 118, xl = 316; s.u += horloge(s, t); var oa = 206 + 12 * Math.sin(s.u * .5), f = 96, op = oa * f / (oa - f), g = op / oa, H = 142, av = clamp(s.u / 2.4, 0, 1), fr = (xl - oa) + (oa + op) * av; ctx.clearRect(0, 0, 620, 235);
      axe(ctx, 20, 600, y); arbre(ctx, xl - oa, y, H); ctx.save(); ctx.globalAlpha = clamp((s.u - 2.3) / .8, 0, 1); arbre(ctx, xl + op, y, H * g, true); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, fr, 235); ctx.clip(); [[-H * .47, ROSE], [H * .47, BRUN]].forEach(function (p, i) { [-58, 0, 58].forEach(function (h) { rayon(ctx, [[xl - oa, y + p[0]], [xl, y + h], [xl + op, y - p[0] * g]], p[1], { w: 1.8, al: .75, net: true, t: av >= 1 ? s.u + i + h / 50 + 9 : null }); }); }); ctx.restore(); lentille(ctx, xl, y, 82, 11);
    }
  });

  /* ------------------------------------------------------------------ former une image : un arbre, un écran… et entre les deux ?
     « image » (rien, trou, lentille), « ecran » (mise au point), « cache » (lentille en partie masquée) */
  var BA = { y: 196, xa: 92, xp: 330, H: 150, foc: 238 * 200 / 438, xv: 780, w: 196, h: 250 };   /* banc : arbre, plaque, écran vu de face */
  function banc(ctx, s, o, t) {
    var y = BA.y, xa = BA.xa, xp = BA.xp, oa = xp - xa, D = o.D, xs = xp + D, r = o.r, L = o.lent, m = D / oa, ql = o.ql || 0, qe = o.qe || 0, De = D + qe * 372, me = De / oa, K = function (d) { return L ? 1 - d / 200 + ql * (d / 200 + d / oa) : 1 + d / oa; }, k = K(D), ke = K(De), c = o.c || 0, rien = o.rien, H2 = BA.h / 2, front = xa + (xs - xa) * clamp(s.u / 2.2, 0, 1), fin = clamp((s.u - 2.1) / .6, 0, 1), i;
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ell(ctx, xa, y + BA.H / 2, 46, 7); ctx.fill(); arbre(ctx, xa, y, BA.H);
    /* rayons issus de deux points de l'arbre */
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, qe ? 900 : front, 400); ctx.clip();
    [[-BA.H * .46, ROSE], [BA.H * .45, BRUN]].forEach(function (p, j) {
      var P = [xa, y + p[0]], e = { w: 1.5, net: true, al: .62, p: [.5], q: 10 };
      if (rien) for (i = -9; i <= 9; i++) rayon(ctx, [P, [xs, y + i * 27]], p[1], { w: 1.4, net: true, al: .5, nu: i % 3 !== 0, q: 10, p: [i % 2 ? .38 : .5], t: Math.abs(i) < 5 && s.u > 2.3 ? s.u + i * 1.7 + 20 + j : null });
      else {
        for (i = -8; i <= 8; i++) { var q = y + i * 20; if (Math.abs(q - y) > r + 3) rayon(ctx, [P, [xp - 5, q]], p[1], { w: 1.2, net: true, al: .26, nu: true }); }
        var n = r < 5 ? 0 : r < 18 ? 2 : 3; for (i = -n; i <= n; i++) { var h = n ? i / n * r * .93 : 0; if (h < -r + 2 * r * c) { if (c > 0) rayon(ctx, [P, [xp - 13, y + h]], p[1], { w: 1.3, net: true, al: .4, nu: true }); continue; } var ys = y - p[0] * me + h * ke; e.t = s.u > 2.3 ? s.u + i * 1.9 + 20 + j : null; e.nu = n > 0 && Math.abs(i) !== n && i !== 0; e.w = r < 5 ? 2.4 : 1.5; e.al = r < 5 ? .9 : .62; rayon(ctx, [P, [xp, y + h], [xp + De, ys]], p[1], e); }
      }
    }); ctx.restore();
    /* plaque percée, lentille, cache */
    if (!rien) {
      ctx.fillStyle = grad(ctx, xp - 5, 0, xp + 5, 0, ['#8c97bb', '#4b567c', '#2d3557']); [[y - H2 - 16, y - r], [y + r, y + H2 + 16]].forEach(function (q) { rr(ctx, xp - 5, q[0], 10, q[1] - q[0], 3); ctx.fill(); }); if (L) { ctx.save(); ctx.globalAlpha = 1 - ql; lentille(ctx, xp, y, r, 13); ctx.restore(); }
      if (c > 0) { ctx.fillStyle = grad(ctx, xp - 21, 0, xp - 11, 0, ['#ffc46b', '#c57a1f']); rr(ctx, xp - 21, y - r - 5, 10, 5 + 2 * r * c + (c >= 1 ? 5 : 0), 3); ctx.fill(); }   /* le cache couvre exactement la partie masquée */
    }
    if (qe) { ctx.save(); ctx.globalAlpha = qe; arbre(ctx, xp + 200, y, BA.H * 200 / oa, true); ctx.restore(); }   /* sans écran, l'image existe toujours */
    ctx.save(); ctx.globalAlpha *= 1 - qe;
    /* écran de profil : la lumière reçue s'y voit en couleur */
    ctx.fillStyle = grad(ctx, xs, 0, xs + 9, 0, ['#f4f6ff', '#a9b3d6']); rr(ctx, xs, y - H2, 9, BA.h, 3); ctx.fill();
    if (!rien && c < 1) { ctx.save(); ctx.globalAlpha *= fin; ctx.beginPath(); ctx.rect(xs - 3, y - H2, 8, BA.h); ctx.clip(); [[-BA.H * .46, ROSE], [BA.H * .45, BRUN]].forEach(function (p) { var a = y - p[0] * m + k * (-r + 2 * r * c), b = y - p[0] * m + k * r, z = Math.max(5, Math.abs(b - a)); ctx.fillStyle = p[1]; ctx.globalAlpha = fin * (1 - qe) * clamp(.35 + 14 / z, 0, 1); ctx.fillRect(xs - 3, (a + b) / 2 - z / 2, 8, z); }); ctx.restore(); }
    /* le même écran, vu de face */
    var x0 = BA.xv - BA.w / 2, y0 = y - H2, lum = rien ? .55 : (L ? 1 : clamp(.34 + .6 * Math.pow(r / 60, .75), 0, 1)) * (c >= 1 ? 0 : 1 - .62 * c); [y0, y0 + BA.h].forEach(function (q) { tirets(ctx, xs + 12, q, x0 - 4, q, 'rgba(205,218,255,.22)', 1.2, [4, 6]); });
    ctx.save(); rr(ctx, x0, y0, BA.w, BA.h, 6); ctx.fillStyle = '#0c1020'; ctx.fill(); ctx.clip();
    if (rien) { ctx.globalAlpha = .75 * fin; var g = ctx.createRadialGradient(BA.xv, y, 10, BA.xv, y, 190); g.addColorStop(0, '#c98fa9'); g.addColorStop(1, '#9a6d84'); ctx.fillStyle = g; ctx.fillRect(x0, y0, BA.w, BA.h); }
    else { ctx.globalAlpha = lum * fin * (1 - qe); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(flou(s, function (x) { arbre(x, 0, 0, BA.H * m, true); }, BA.w, BA.h, k, r, c, 'a' + m.toFixed(3)), x0, y0, BA.w, BA.h); }
    ctx.restore(); ctx.strokeStyle = 'rgba(235,240,255,.75)'; ctx.lineWidth = 2; rr(ctx, x0, y0, BA.w, BA.h, 6); ctx.stroke();
    var yt = y + H2 + 34; txt(ctx, 'écran', xs + 4, yt, { size: 18, col: SLATE }); txt(ctx, 'écran vu de face', BA.xv, yt, { size: 18, col: SLATE }); ctx.restore(); txt(ctx, 'arbre', xa, yt, { size: 18, col: SLATE }); if (!rien) txt(ctx, L && ql < .5 ? 'lentille' : 'plaque percée', xp, yt, { size: 18, col: SLATE }); if (qe) { ctx.save(); ctx.globalAlpha = qe; txt(ctx, 'image', xp + 200, yt, { size: 18, poids: 700, col: IMA }); ctx.restore(); } ctx.restore();
  }
  SonW.def('image', {
    build: function (el, I) {
      var s = I.s; el.innerHTML = corps(['<span class="w-lab">devant l’écran :</span>' + btn('rien', '', 'data-k="rien"') + btn('un grand trou', '', 'data-k="grand"') + btn('un petit trou', '', 'data-k="petit"') + btn('une lentille', '', 'data-k="lent"'), '<span class="ouv">' + curseur('r', 'diamètre du trou', 1, 60, 28) + '</span>']); s.o = toile($('.mw-cv', el), 900, 380, 900);
      s.mode = function (k) { s.k = k; if (k === 'grand') s.v = 28; if (k === 'petit') s.v = 1; if (k === 'lent') s.v = 60; if (k === 'rien') s.v = 0; if (k !== 'lent' && k !== 'rien') regler(el, 'r', s.v); s.u = 0; s.r = s.v; };
      clics(el, function (b, a) { s.mode(a('data-k')); }); gliss(el, function (n, v) { s.v = v; s.k = v > 14 ? 'grand' : 'petit'; });
    },
    enter: function (el, I) { I.s.tp = null; I.s.mode('rien'); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, k = s.k; s.u += horloge(s, t); s.r = s.v; choisir(el, 'data-k', k); $('.ouv', el).style.visibility = k === 'grand' || k === 'petit' ? 'visible' : 'hidden'; valeur(el, 'r', fmt(s.v) + ' mm'); ctx.clearRect(0, 0, 900, 380); cadreRond(s.o, function (c) { banc(c, s, { D: 200, r: s.r, rien: k === 'rien', lent: k === 'lent' }, t); });
      message(el, s, k === 'rien' ? 'Chaque point de l’écran reçoit de la lumière de <b>tous</b> les points de l’arbre.<br>L’écran est éclairé, mais aucune image ne se forme.' : k === 'lent' ? 'La lentille réunit en un point de l’écran les rayons issus d’un point de l’arbre.<br>L’image est <b>nette et lumineuse</b>.' : s.v > 14 ? 'Chaque point de l’arbre éclaire une <b>tache</b> sur l’écran, et ces taches se chevauchent.<br>On ne voit qu’une forme <b>floue</b>.' : s.v > 5 ? 'Plus le trou est petit, plus les taches sont petites et l’image nette…<br>mais moins l’écran reçoit de lumière.' : 'Chaque point de l’arbre n’éclaire plus qu’un <b>point</b> de l’écran.<br>L’image est <b>nette, mais sombre</b> (c’est le principe du sténopé).');
    }
  });
  SonW.def('retirer', {   /* data-m="lentille" ou "ecran" : ce que l'on retire une fois l'image formée sur l'écran */
    build: function (el, I) { var s = I.s; s.m = el.dataset.m; el.innerHTML = corps([btn(s.m === 'lentille' ? 'Retirer la lentille' : 'Retirer l’écran', '', 'data-k="1"')]); s.o = toile($('.mw-cv', el), 900, 380, 900); clics(el, function () { s.on = !s.on; }); },
    enter: function (el, I) { var s = I.s; s.tp = null; s.u = 5; s.on = false; s.q = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), L = s.m === 'lentille', b = $('button', el), nb = (s.on ? 'Remettre ' : 'Retirer ') + (L ? 'la lentille' : 'l’écran'); s.u += dt; s.q = clamp(s.q + (s.on ? dt : -dt) / 1.2, 0, 1); if (b.textContent !== nb) b.textContent = nb; var q = lisse(s.q);
      ctx.clearRect(0, 0, 900, 380); cadreRond(s.o, function (c) { banc(c, s, { D: 200, r: 60, lent: true, ql: L ? q : 0, qe: L ? 0 : q }, t); });
      message(el, s, !s.on ? 'L’image de l’arbre se forme sur l’écran.<br>' + (L ? 'Que voit-on si la lentille est retirée ?' : 'Que devient l’image si l’écran est retiré ?') : L ? 'Il n’y a <b>plus d’image</b> : chaque point de l’arbre éclaire une très large tache.<br>C’est la lentille qui forme l’image, elle ne fait pas que la retourner ou la rendre nette.' : 'L’image <b>existe toujours</b>, au même endroit : là où les rayons se croisent.<br>L’écran ne la fabrique pas, il renvoie seulement sa lumière vers nos yeux.');
    }
  });
  SonW.def('ecran', {   /* data-m="cache" : une partie de la lentille est masquée */
    build: function (el, I) {
      var s = I.s; s.cache = el.dataset.m === 'cache'; el.innerHTML = corps([curseur('D', 'position de l’écran', 116, 316, 140, 2) + (s.cache ? curseur('c', 'cache', 0, 100, 0) : '')]); if (s.cache) el.classList.add('deux'); s.o = toile($('.mw-cv', el), 900, 380, 900); s.D = s.Dv = s.cache ? 200 : 140; s.c = s.cv = 0; regler(el, 'D', s.D); gliss(el, function (n, v) { if (n === 'D') s.Dv = v; else s.cv = v / 100; });
      glisser(s.o.c, s, 900, function (x) { return Math.abs(x - BA.xp - s.D) < 24 ? 'D' : null; }, function (q, x) { s.Dv = clamp(Math.round((x - BA.xp) / 2) * 2, 116, 316); regler(el, 'D', s.Dv); });
    },
    enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), d; s.u += dt; s.D = Math.abs(s.Dv - s.D) < .3 ? s.Dv : vers(s.D, s.Dv, dt, .07); s.c = Math.abs(s.cv - s.c) < .004 ? s.cv : vers(s.c, s.cv, dt, .07); d = s.Dv - 200; if (s.cache) valeur(el, 'c', fmt(s.cv * 100) + ' %'); valeur(el, 'D', Math.abs(d) < 5 ? 'bonne' : d < 0 ? 'trop près' : 'trop loin');
      ctx.clearRect(0, 0, 900, 380); cadreRond(s.o, function (c) { banc(c, s, { D: s.D, r: 60, lent: true, c: s.c }, t); }); var net = Math.abs(d) < 5;
      message(el, s, s.cache && s.cv >= 1 ? 'La lentille est entièrement cachée.<br>Plus aucun rayon n’atteint l’écran, donc il n’y a plus d’image.' : s.cache && s.cv > 0 ? 'Chaque point image reçoit encore des rayons, mais moins nombreux.<br>L’image reste <b>entière</b>, mais elle est <b>moins lumineuse</b>' + (net ? '.' : ' (et floue ici).') : s.cache ? 'Agrandir le cache devant la lentille.<br>Une partie de l’image disparaît-elle ?' : net ? 'L’écran est à l’endroit de l’image : les rayons issus d’un même point s’y croisent.<br>On la voit nette, la <b>mise au point</b> est faite.' : d < 0 ? 'L’écran est <b>trop près</b> : les rayons n’ont pas fini de converger.<br>L’image se forme plus loin, l’écran ne montre que des taches floues.' : 'L’écran est <b>trop loin</b> : les rayons se sont déjà croisés, puis écartés.<br>L’image se forme plus près, l’écran ne montre que des taches floues.');
    }
  });

  /* ------------------------------------------------------------------ double réfraction
     Faces en forme d'hyperbole : tout rayon issu de A y devient exactement parallèle à l'axe dans le verre (n = 1,5), puis converge en A' en respectant les lois de Snell-Descartes */
  SonW.def('double', {
    build: function (el, I) {
      var s = I.s; el.innerHTML = corps([btn('Rejouer', '', 'data-r="1"')]); s.o = toile($('.mw-cv', el), 900, 400, 900); clics(el, function () { s.u = 0; });
      function creux(h) { var a = 0, b = .6, i, m; for (i = 0; i < 40; i++) { m = (a + b) / 2; if (125 / (1.5 * Math.cos(m) - 1) * Math.sin(m) < h) a = m; else b = m; } return 125 / (1.5 * Math.cos(m) - 1) * Math.cos(m) - 250; }   /* recul de la face à la hauteur h */
      s.creux = creux; s.R = [-132, -92, -48, 0, 48, 92, 132].map(function (h) { var c = creux(Math.abs(h)), p = (creux(Math.abs(h) + 1) - creux(Math.max(0, Math.abs(h) - 1))) / 2 * (h < 0 ? -1 : 1), L = Math.hypot(1, p); return { h: h, x1: 375 + c, x2: 525 - c, n: [1 / L, -p / L] }; });
    },
    enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, y = 200, u = (s.u += horloge(s, t)), fr = Math.min(905, 125 + 88 * u), i;   /* la lumière avance sans s'arrêter */
      ctx.clearRect(0, 0, 900, 400); axe(ctx, 20, 880, y); ctx.save(); ctx.beginPath(); for (i = -156; i <= 156; i += 4) ctx.lineTo(375 + Math.min(75, s.creux(Math.abs(i))), y + i); for (i = 156; i >= -156; i -= 4) ctx.lineTo(525 - Math.min(75, s.creux(Math.abs(i))), y + i); ctx.closePath(); ctx.fillStyle = grad(ctx, 375, 0, 525, 0, ['rgba(120,200,255,.32)', 'rgba(190,230,255,.17)', 'rgba(120,200,255,.32)']); ctx.fill(); ctx.strokeStyle = 'rgba(200,232,255,.85)'; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
      var n1 = clamp((fr - 440) / 12, 0, 1), n2 = clamp((fr - 560) / 40, 0, 1); s.R.forEach(function (r) { if (!r.h) return; [[r.x1, n1, 1], [r.x2, n2, -1]].forEach(function (q) { if (q[1]) tirets(ctx, q[0] - 40 * r.n[0], y + r.h - 40 * r.n[1] * q[2], q[0] + 40 * r.n[0], y + r.h + 40 * r.n[1] * q[2], 'rgba(255,255,255,' + .7 * q[1] + ')', 1.6, [5, 5]); }); });
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, fr, 400); ctx.clip(); s.R.forEach(function (r, i) { rayon(ctx, [[125, y], [r.x1, y + r.h], [r.x2, y + r.h], [775, y], [905, y - r.h * 130 / (775 - r.x2)]], LUM, { w: 2.2, al: .9, net: true, p: [.55], t: u > 9 ? u + i * 1.3 : null }); }); ctx.restore();
      nuage(ctx, 125, y, 20, .8, '255,225,130'); point(ctx, 125, y, OBJ, 'A', 0, -28, 25); if (fr > 775) { nuage(ctx, 775, y, 20, .8, '255,225,130'); point(ctx, 775, y, IMA, 'A’', 2, -30, 25); }
      [['1', 338, n1], ['2', 562, n2]].forEach(function (b) { if (!b[2]) return; ctx.save(); ctx.globalAlpha = b[2]; ctx.fillStyle = '#ffe08a'; disque(ctx, b[1], 32, 14); ctx.fill(); txt(ctx, b[0], b[1], 33, { size: 19, poids: 800, col: '#16182c' }); ctx.restore(); });
      var m1 = '<b>1.</b> À l’entrée, de l’air au verre : chaque rayon se <b>rapproche</b> de la normale.'; message(el, s, fr < 420 ? 'Des rayons partent du point objet A et arrivent sur la lentille.' : fr < 525 ? m1 : u < 15 ? m1 + '<br><b>2.</b> À la sortie, du verre à l’air : chaque rayon s’<b>éloigne</b> de la normale.' : 'Les deux réfractions dévient les rayons vers l’axe.<br>Ils convergent tous en un même point, l’image A’.');
    }
  });

  /* ------------------------------------------------------------------ de la lentille réelle à la lentille mince (3 .cpt : épaisseur négligée, axe optique, centre O) */
  SonW.def('mince', {
    build: function (el, I) { el.innerHTML = corps([]); I.s.o = toile($('.mw-cv', el), 900, 360, 900); }, enter: function (el, I) { var s = I.s; s.tp = null; s.t = 0; s.a = [0, 0, 0]; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), n = etape(el), x = 450, y = 180, R = 138; s.t += dt; s.a = s.a.map(function (v, k) { return clamp(v + (n > k ? dt : -dt) / (k ? .9 : 1.8), 0, 1); }); var A = s.a.map(lisse), e = 58 * (1 - A[0]);
      ctx.clearRect(0, 0, 900, 360); cadreRond(s.o, function (c) {
        if (A[1]) { c.save(); c.globalAlpha = A[1]; var z = 20 + 860 * A[1]; axe(c, 20, z, y); if (A[1] > .98) pointe(c, 884, y, 0, '#e8f4ff', 15); txt(c, 'axe optique', 815, y + 60, { size: 21, col: SLATE }); c.restore(); }
        if (e > .5) { c.save(); c.globalAlpha = Math.min(1, e / 10); lentille(c, x, y, R, e); c.restore(); } if (A[0] > .7) { c.save(); c.globalAlpha = (A[0] - .7) / .3; lentille(c, x, y, R, 1, true); c.restore(); }
        [-112, -76, -38, 0, 38, 76, 112].forEach(function (h, i) { var d = e * (1 - h * h / (R * R)); rayon(c, [[150, y], [x - d, y + h], [x + d + .01, y + h], [750, y], [905, y - h * 155 / 300]], LUM, { w: 2, net: true, al: .88, q: 12, p: [.5], t: s.t + i * 1.4 + 9 }); });
        nuage(c, 150, y, 18, .8, '255,225,130'); nuage(c, 750, y, 18, .8, '255,225,130'); point(c, 150, y, OBJ, 'A', 0, -28, 24); point(c, 750, y, IMA, 'A’', 2, -30, 24);
        if (A[2]) { c.save(); c.globalAlpha = A[2]; c.fillStyle = '#fff'; disque(c, x, y, 5.5 + 5 * (1 - A[2])); c.fill(); txt(c, 'O', x - 15, y + 19, { size: 22, poids: 800 }); c.restore(); }
      });
      message(el, s, ['Une lentille convergente est un morceau de verre aux bords plus minces que le centre.<br>La lumière y change deux fois de direction.', 'Lentille <b>mince</b> : on néglige son épaisseur, chaque rayon n’est dévié qu’une fois.<br>On la représente par un segment terminé par deux pointes de flèche.', 'L’<b>axe optique</b> est la droite perpendiculaire à la lentille qui passe par son centre.<br>Il est orienté dans le sens de propagation de la lumière.', 'Le <b>centre optique O</b> est le centre de la lentille.'][Math.min(3, n)]);
    }
  });

  /* ------------------------------------------------------------------ foyers : data-m = "image" (l'objet s'éloigne), "film" (le film à l'envers), "complet" (F, F', f') */
  var FO = { x: 430, y: 182, f: 150, R: 130 };
  function faisceau(ctx, s, sx, oa, o) {   /* rayons issus du point de l'axe situé à la distance oa (infinie si > 1e5) avant la lentille ; sx(x) : position à l'écran */
    var L = FO, i, f = L.f, op = oa > 1e5 ? f : Math.abs(oa - f) < .5 ? Infinity : oa * f / (oa - f), xo = Math.min(oa, 4000);
    for (i = -4; i <= 4; i++) { var h = i * 28, d = oa > 1e5 ? 0 : h * (1 - (L.x + 20) / xo), P = oa > L.x + 20 ? [-20, L.y + (oa > 1e5 ? h : d)] : [L.x - oa, L.y], q = op === Infinity ? 0 : -h / op, Q = [[P[0], P[1]], [L.x, L.y + h]]; if (op !== Infinity && op < 480) Q.push([L.x + op, L.y]); Q.push([930, L.y + h + q * (930 - L.x)]); if (o.inv) Q.reverse(); rayon(ctx, Q.map(function (p) { return [sx(p[0]), p[1]]; }), LUM, { w: 2, net: true, al: .88, q: 11, nu: i % 2 !== 0, p: [.5], t: s.u > (o.t0 || 0) ? s.u + i * 1.4 + 9 : null }); }
    return op;
  }
  SonW.def('foyer', {
    build: function (el, I) {
      var s = I.s, m = s.m = el.dataset.m || 'image'; el.innerHTML = corps([m === 'film' ? btn('à l’endroit', '', 'data-k="0"') + btn('à l’envers', '', 'data-k="1"') + btn('à l’envers, figure retournée', '', 'data-k="2"') : curseur('v', 'éloignement de A', 0, 1000, 0) + (m === 'image' ? btn('éloigner', '', 'data-k="go"') : '')]); s.o = toile($('.mw-cv', el), 900, 364, 900);
      clics(el, function (b, a) { if (m === 'film') { s.k = +a('data-k'); s.u = 0; } else { s.cible = s.v > .6 ? 0 : 1; } }); gliss(el, function (n, v) { s.cible = null; s.v = v / 1000; });
      if (m !== 'film') glisser(s.o.c, s, 900, function (x, y) { return s.xa > 0 && Math.hypot(x - s.xa, y - FO.y) < 26 ? 'A' : null; }, function (q, x) { s.cible = null; s.v = clamp(1 - s.lo / clamp(FO.x - x, s.lo, 1e6), 0, 1); regler(el, 'v', s.v * 1000); });
    },
    enter: function (el, I) { var s = I.s; s.tp = null; s.u = 0; s.k = 0; s.q = 0; s.cible = null; s.lo = s.m === 'complet' ? FO.f : 1.62 * FO.f; s.v = s.m === 'complet' ? .48 : 0; regler(el, 'v', s.v * 1000); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, L = FO, dt = horloge(s, t), id = function (x) { return x; }; s.u += dt; ctx.clearRect(0, 0, 900, 364);
      if (s.m === 'film') {
        choisir(el, 'data-k', s.k); s.q = clamp(s.q + (s.k === 2 ? dt : -dt) / 1.6, 0, 1); var m = Math.cos(Math.PI * lisse(s.q)), sx = function (x) { return L.x + 20 + (x - L.x) * m; }, inv = s.k > 0, a = clamp((s.u - (s.k === 2 ? 1.6 : 0)) / 2.4, 0, 1), xf = sx(L.x + L.f);
        cadreRond(s.o, function (c) {
          axe(c, 20, 880, L.y); c.save(); var A = sx(-20), B = sx(930), p, q; if (inv) { p = xf + (A - xf) * a; q = xf; } else { p = A; q = A + (B - A) * a; } if (s.k === 2 && s.u < 1.7) { p = A; q = xf; } c.beginPath(); c.rect(Math.min(p, q), 0, Math.abs(p - q), 400); c.clip(); faisceau(c, s, sx, 1e9, { inv: inv, t0: 4 }); c.restore();
          lentille(c, sx(L.x), L.y, L.R, 15, true); if (inv || a > .66) { nuage(c, xf, L.y, 18, .9, '255,225,130'); point(c, xf, L.y, FOY, s.k === 2 ? '' : 'F’', 6, 32, 24); } txt(c, 'O', sx(L.x) - 14, L.y + 14, { size: 18, poids: 800 });
        });
        message(el, s, s.k === 0 ? 'Des rayons parallèles à l’axe optique arrivent sur la lentille.<br>Ils convergent au foyer image F’.' : s.k === 1 ? 'Le même film, passé à l’envers : la lumière part de ce point…<br>et ressort de la lentille en rayons <b>parallèles</b>.' : 'La même chose, vue de l’autre côté : il existe donc aussi un point <b>avant</b> la lentille<br>dont les rayons ressortent parallèles à l’axe optique.'); return;
      }
      if (s.cible != null) { s.v = clamp(s.v + (s.cible ? 1 : -1) * dt / 6, 0, 1); regler(el, 'v', s.v * 1000); if (s.v === s.cible) s.cible = null; } if (s.m === 'image') { var bt = $('[data-k]', el), lb = (s.cible == null ? s.v > .6 : !s.cible) ? 'rapprocher' : 'éloigner'; if (bt.textContent !== lb) bt.textContent = lb; }
      var v = s.v, oa = v > .985 ? 1e9 : s.lo / (1 - v), op, tout = s.m === 'complet'; s.xa = L.x - oa;
      cadreRond(s.o, function (c) {
        axe(c, 20, 880, L.y); op = faisceau(c, s, id, oa, {}); lentille(c, L.x, L.y, L.R, 15, true); txt(c, 'O', L.x - 14, L.y + 14, { size: 18, poids: 800 }); var xi = L.x + op;
        if (tout) { cote(c, L.x - L.f, L.x, 340, 'f’', '#fff'); cote(c, L.x, L.x + L.f, 340, 'f’', '#fff'); c.setLineDash([3, 5]); c.strokeStyle = 'rgba(217,179,255,.5)'; c.lineWidth = 1.4; [L.x - L.f, L.x + L.f].forEach(function (x) { seg(c, x, L.y + 8, x, 348); }); seg(c, L.x, L.y + L.R + 4, L.x, 348); c.setLineDash([]); point(c, L.x - L.f, L.y, FOY, 'F', -17, 134, 24); point(c, L.x + L.f, L.y, FOY, 'F’', 19, 134, 24); }
        if (s.xa > 12) { nuage(c, s.xa, L.y, 18, .9, '255,225,130'); point(c, s.xa, L.y, OBJ, 'A', 0, -28, 24); } else { fleche(c, 62, 34, 24, 34, OBJ, 2.4, 12); txt(c, oa > 1e5 ? 'A à l’infini' : 'A', 72, 34, { size: 21, poids: 700, col: OBJ, align: 'left' }); }
        if (xi < 885) { nuage(c, xi, L.y, 18, .9, '255,225,130'); point(c, xi, L.y, IMA, 'A’', 4, -30, 24); } else { fleche(c, 838, 34, 876, 34, IMA, 2.4, 12); txt(c, op === Infinity ? 'A’ à l’infini' : 'A’', 828, 34, { size: 21, poids: 700, col: IMA, align: 'right' }); }
      });
      message(el, s, tout ? (op === Infinity || v < .012 ? 'A est au <b>foyer objet F</b> :<br>les rayons ressortent parallèles à l’axe optique.' : oa > 1e5 ? 'A est à l’infini, ses rayons arrivent parallèles :<br>ils convergent au <b>foyer image F’</b>.' : 'Quand A s’éloigne de la lentille, A’ se rapproche de F’.<br>Quand A se rapproche de F, A’ s’éloigne.') : oa > 1e5 ? 'Les rayons qui arrivent sur la lentille sont maintenant <b>parallèles</b>.<br>Ils convergent en un point bien précis de l’axe optique.' : 'Plus A s’éloigne, moins les rayons qui atteignent la lentille sont écartés,<br>et plus l’image A’ se rapproche de la lentille.');
    }
  });

  /* ------------------------------------------------------------------ plan focal */
  SonW.def('planfocal', {
    build: function (el, I) { var s = I.s; el.classList.add('deux'); el.innerHTML = corps([curseur('a', 'inclinaison', -15, 15, 0, .5) + curseur('f', 'distance focale f’', 100, 260, 170, 5)]); s.o = toile($('.mw-cv', el), 900, 380, 900); gliss(el, function (n, v) { s.touche = true; s[n + 'v'] = v; }); },
    enter: function (el, I) { var s = I.s; s.tp = null; s.u = 0; s.touche = false; s.a = s.av = 0; s.f = s.fv = 170; regler(el, 'a', 0); regler(el, 'f', 170); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), xl = 350, y = 196, i; s.u += dt; if (!s.touche && s.u > 5) { s.av = 12 * Math.sin((s.u - 5) * .55); regler(el, 'a', s.av); } s.a = vers(s.a, s.av, dt, .06); s.f = vers(s.f, s.fv, dt, .06); valeur(el, 'a', fmt(Math.abs(s.av) < .25 ? 0 : s.av, 0).replace('-', '−') + '°'); valeur(el, 'f', fmt(s.fv / 10, 1) + ' cm');
      var p = -Math.tan(rad(s.a)), yi = y + p * s.f, xf = xl + s.f; ctx.clearRect(0, 0, 900, 380);
      cadreRond(s.o, function (c) {
        axe(c, 20, 880, y); tirets(c, xf, 44, xf, 348, FOY, 2, [8, 6]); txt(c, 'plan focal', xf, 26, { size: 20, col: FOY });
        for (i = -4; i <= 4; i++) { var h = i * 28; rayon(c, [[-20, y + h - p * (xl + 20)], [xl, y + h], [xf, yi], [930, yi + (yi - y - h) / s.f * (930 - xf)]], i ? LUM : '#fff', { w: i ? 2 : 2.6, net: true, al: i ? .85 : 1, q: 11, nu: i % 2 !== 0, p: [.6], t: s.u + i * 1.4 + 9 }); }
        lentille(c, xl, y, 130, 26 - s.f * .06, true); txt(c, 'O', xl - 14, y + 14 - p * -14, { size: 18, poids: 800 }); point(c, xf, y, FOY, 'F’', 24, 26, 24); nuage(c, xf, yi, 18, .9, '255,225,130'); c.fillStyle = IMA; disque(c, xf, yi, 5); c.fill(); cote(c, xl, xf, 356, 'f’', '#fff');
      });
      message(el, s, Math.abs(s.av) < .6 ? 'Rayons parallèles à l’axe optique : ils convergent en F’.<br>Et si l’objet lointain n’est plus sur l’axe ?' : 'Les rayons restent parallèles entre eux : ils convergent toujours en un seul point,<br>mais il s’est déplacé sur le <b>plan focal</b>. Le rayon qui passe par O n’est pas dévié.');
    }
  });

  /* ------------------------------------------------------------------ objet AB, image A'B' : tracé commun aux constructions
     z : pixels par cm ; oa, ab, f en cm ; pr : avancée des rayons 1, 2, 3 et du faisceau (0 à 1) ; im : opacité de l'image */
  function conj(oa, f) { return Math.abs(oa - f) < .03 ? Infinity : oa * f / (oa - f); }
  function schema(c, s, o) {
    var x = o.x, y = o.y, z = o.z, op = conj(o.oa, o.f), xa = x - o.oa * z, yb = y - o.ab * z, F = [x - o.f * z, x + o.f * z], g = -op / o.oa, xi = x + op * z, yi = y - o.ab * g * z, W = 930, virt = op < 0;
    axe(c, 14, 886, y); tirets(c, x, 8, x, o.b, 'rgba(232,244,255,.35)', 1.6, [5, 6]); lentille(c, x, y, o.h || 140, 13, true);
    function sort(h, p) { return h + p * (W - x); }   /* ordonnée au bord droit */
    var B = [xa, yb], h3 = y + o.ab * o.f / (o.oa - o.f) * z, T = [
      [R1, yb, (y - yb) / (o.f * z)], [R2, y, (y - yb) / (o.oa * z)], [R3, h3, 0]];
    function un(h, p, col, a, w, al, n) {
      if (a <= 0) return; if (op !== Infinity && !virt && xi < W) rayon(c, [B, [x, h], [xi, yi], [W, sort(h, p)]], col, { f: a, w: w, al: al, net: true, q: w > 2 ? 14 : 10, sf: 110, p: [.55], t: a >= 1 && n != null ? s.u + n * 2 : null }); else rayon(c, [B, [x, h], [W, sort(h, p)]], col, { f: a, w: w, al: al, net: true, q: w > 2 ? 14 : 10, p: [.45], t: a >= 1 && n != null ? s.u + n * 2 : null });
      if (virt && a >= 1) { c.save(); c.globalAlpha = al * .8; tirets(c, x, h, xi, yi, col, w * .75, [7, 7]); c.restore(); }   /* prolongements : là où les rayons semblent se croiser */
    }
    if (o.pr[3]) [-.92, -.68, -.44, -.2, .2, .44, .68, .92].forEach(function (k) { var h = y + k * (o.h || 140); un(h, ((op === Infinity ? (y - yb) / (o.oa * z) : (yi - h) / (xi - x))), FAIS, o.pr[3], 1.5, .55); });
    T.forEach(function (r, i) { if (i === 2 && Math.abs(o.oa - o.f) < .03) return; if (i === 2 && virt && o.pr[2] > 0) { c.save(); c.globalAlpha = .8 * Math.min(1, o.pr[2] * 3); tirets(c, F[0], y, xa, yb, R3, 2, [7, 7]); c.restore(); } un(r[1], r[2], r[0], o.pr[i], 2.8, 1, i); });
    var im = o.im > 0 && op !== Infinity, E = [[xa, y + 26]]; if (im) E.push([xi + (virt ? -20 : 3), y + (virt ? 26 : -22)], [xi, yi + (virt ? -20 : 20)]);   /* étiquettes déjà placées : celles des foyers les évitent */
    [[F[0], 'F', [[-14, 25], [16, 25], [0, 47]]], [F[1], 'F’', [[19, -20], [-16, 25], [-14, -20], [0, 47]]]].forEach(function (k) { var q = k[2].filter(function (d) { return E.every(function (e) { return Math.abs(k[0] + d[0] - e[0]) > 25 || Math.abs(y + d[1] - e[1]) > 20; }); })[0] || k[2][k[2].length - 1]; point(c, k[0], y, FOY, k[1], q[0], q[1], 22); }); c.fillStyle = '#fff'; disque(c, x, y, 4); c.fill(); txt(c, 'O', x - 17, y + 24, { size: 21, poids: 800 });
    fleche(c, xa, y, xa, yb, OBJ, 4, 15); txt(c, 'A', xa, y + 26, { size: 22, poids: 800, col: OBJ }); txt(c, 'B', xa - 4, yb - 18, { size: 22, poids: 800, col: OBJ });
    if (o.im > 0 && op !== Infinity) { c.save(); c.globalAlpha = o.im; if (virt) c.setLineDash([8, 5]); fleche(c, xi, y, xi, yi, IMA, 4, 15); c.setLineDash([]); var k = virt ? 1 : -1; txt(c, 'A’', xi + (virt ? -20 : 3), y + (virt ? 26 : -22), { size: 22, poids: 800, col: IMA }); txt(c, 'B’', xi + (virt ? -20 : 4), yi - k * 20, { size: 22, poids: 800, col: IMA }); c.restore(); }
    return { op: op, xa: xa, yb: yb, xi: xi, yi: yi, g: g };
  }
  function saisir(el, s, W, x0, maj) { glisser(s.o.c, s, W, function (x, y) { return s.q && Math.abs(x - s.q.xa) < 24 && y > s.q.yb - 26 && y < s.o.H ? 'B' : null; }, function (q, x, y) { maj(x, y); }); }

  /* ------------------------------------------------------------------ les trois rayons particuliers, tracés un à un */
  SonW.def('construction', {
    build: function (el, I) {
      var s = I.s; el.classList.add('trois'); el.innerHTML = corps([btn('parallèle à l’axe', 'r1', 'data-k="0"') + btn('par le centre O', 'r2', 'data-k="1"') + btn('par le foyer F', 'r3', 'data-k="2"') + btn('d’autres rayons', 'r4', 'data-k="3"') + btn('effacer', '', 'data-k="x"'), curseur('oa', 'OA', 2, 13.5, 10, .1) + curseur('ab', 'AB', 1, 4, 2.6, .1) + curseur('f', 'f’', 3, 6, 4.4, .1)]); s.o = toile($('.mw-cv', el), 900, 380, 900);
      clics(el, function (b, a) { var k = a('data-k'); if (k === 'x') { s.on = [0, 0, 0, 0]; s.der = null; } else { s.on[+k] = s.on[+k] ? 0 : 1; s.der = s.on[+k] ? +k : null; } }); gliss(el, function (n, v) { s.c[n] = v; });
      saisir(el, s, 900, 440, function (x, y) { s.c.oa = clamp(Math.round((440 - x) / 3) / 10, 2, 13.5); s.c.ab = clamp(Math.round((190 - y) / 3) / 10, 1, 4); regler(el, 'oa', s.c.oa); regler(el, 'ab', s.c.ab); });
    },
    enter: function (el, I) { var s = I.s; s.tp = null; s.u = 0; s.on = [0, 0, 0, 0]; s.pr = [0, 0, 0, 0]; s.der = null; s.im = 0; s.c = { oa: 10, ab: 2.6, f: 4.4 }; s.a = { oa: 10, ab: 2.6, f: 4.4 }; ['oa', 'ab', 'f'].forEach(function (n) { regler(el, n, s.c[n]); }); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), n; s.u += dt; ['oa', 'ab', 'f'].forEach(function (k) { s.a[k] = Math.abs(s.a[k] - s.c[k]) < .004 ? s.c[k] : vers(s.a[k], s.c[k], dt, .06); valeur(el, k, fmt(s.c[k], 1) + ' cm'); });
      s.pr = s.pr.map(function (p, i) { return s.on[i] ? Math.min(1, p + dt / 2) : Math.max(0, p - dt * 4); }); $$('[data-k]', el).forEach(function (b) { var k = b.getAttribute('data-k'); if (k !== 'x') b.classList.toggle('on', !!s.on[+k]); }); n = s.pr.slice(0, 3).filter(function (p) { return p >= 1; }).length + (s.pr[3] >= 1 ? 2 : 0); s.im = clamp(s.im + (n > 1 ? dt : -dt) * 2.5, 0, 1);
      ctx.clearRect(0, 0, 900, 380); cadreRond(s.o, function (c) { s.q = schema(c, s, { x: 440, y: 190, z: 30, b: 372, oa: s.a.oa, ab: s.a.ab, f: s.a.f, pr: s.pr, im: s.im }); });
      var op = conj(s.c.oa, s.c.f), N = ['Le rayon qui arrive <b class="r1">parallèle à l’axe optique</b><br>ressort en direction du foyer image F’.', 'Le rayon qui passe par le <b class="r2">centre optique O</b><br>n’est pas dévié.', 'Le rayon qui passe par le <b class="r3">foyer objet F</b><br>ressort parallèle à l’axe optique.'];
      message(el, s, n > 1 && op === Infinity ? 'B est dans le plan de F : les rayons ressortent parallèles entre eux.<br>L’image est rejetée à l’infini.' : n > 1 && op < 0 ? 'Les rayons s’écartent en sortant de la lentille. Ils <b>semblent</b> venir de B’' + (s.c.ab * Math.abs(op) / s.c.oa * 30 > 182 ? ' (hors du cadre)' : '') + ' :<br>l’image est virtuelle, aucun écran ne peut la recueillir (c’est la loupe).' : s.der === 3 ? '<b class="r4">Tous les rayons</b> issus de B qui traversent la lentille passent par B’.<br>Les trois rayons particuliers sont seulement plus faciles à tracer.' : n > 1 && s.pr[s.der == null ? 0 : s.der] >= 1 ? (440 + op * 30 > 900 ? 'Les rayons se croisent en B’, mais hors du cadre.<br>Éloigner l’objet pour voir l’image.' : 'Les rayons se croisent en <b class="ima">B’</b> : deux rayons suffisent pour le trouver.<br><b class="ima">A’</b> est sur l’axe optique, à la verticale de B’.') : s.der != null ? N[s.der] : 'Où se forme l’image du point B ?<br>Tracer les rayons un à un.');
    }
  });

  /* ------------------------------------------------------------------ grandissement et théorème de Thalès (3 .cpt : droites parallèles, triangles, rapports) */
  SonW.def('thales', {
    build: function (el, I) { el.innerHTML = corps([]); I.s.o = toile($('.mw-cv', el), 900, 318, 900); }, enter: function (el, I) { var s = I.s; s.tp = null; s.t = 0; s.f = 0; s.a = [0, 0, 0]; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), n = etape(el), x = 400, y = 124, oa = 200, op = 310, ab = 66, bp = ab * op / oa; s.t += dt; s.f = Math.min(1, s.f + dt / 2); s.a = s.a.map(function (v, k) { return clamp(v + (n > k ? dt : -dt) / .7, 0, 1); }); var A = s.a.map(lisse), xa = x - oa, xi = x + op;
      ctx.clearRect(0, 0, 900, 318); cadreRond(s.o, function (c) {
        if (A[1]) [[xa, y - ab, OBJ], [xi, y + bp, IMA]].forEach(function (q) { c.save(); c.globalAlpha = .3 * A[1]; c.fillStyle = q[2]; c.beginPath(); c.moveTo(x, y); c.lineTo(q[0], y); c.lineTo(q[0], q[1]); c.closePath(); c.fill(); c.restore(); });
        axe(c, 20, 880, y); lentille(c, x, y, 108, 12, true); rayon(c, [[xa, y - ab], [x, y], [xi, y + bp], [905, y + ab * 505 / oa]], R2, { w: 2.8, net: true, f: s.f, q: 14, p: [.55], sf: 200, t: s.f >= 1 ? s.t : null });
        if (A[0]) { c.save(); c.globalAlpha = A[0]; c.strokeStyle = '#fff'; c.lineWidth = 2; [[xa, 1, -1], [xi, -1, 1]].forEach(function (q) { c.strokeRect(Math.min(q[0], q[0] + 14 * q[1]), Math.min(y, y + 14 * q[2]), 14, 14); }); c.restore(); }
        var g = 4 + 2 * A[0]; fleche(c, xa, y, xa, y - ab, OBJ, g, 16); txt(c, 'A', xa, y + 24, { size: 23, poids: 800, col: OBJ }); txt(c, 'B', xa - 4, y - ab - 18, { size: 23, poids: 800, col: OBJ }); if (s.f > .8) { c.save(); c.globalAlpha = (s.f - .8) * 5; fleche(c, xi, y, xi, y + bp, IMA, g, 16); txt(c, 'A’', xi, y - 22, { size: 23, poids: 800, col: IMA }); txt(c, 'B’', xi - 3, y + bp + 20, { size: 23, poids: 800, col: IMA }); c.restore(); } c.fillStyle = '#fff'; disque(c, x, y, 4.5); c.fill(); txt(c, 'O', x + 16, y - 19, { size: 22, poids: 800 });
        if (A[2]) { c.save(); c.globalAlpha = A[2]; cote(c, xa, x, 284, 'OA', OBJ); cote(c, x, xi, 284, 'OA’', IMA); c.setLineDash([3, 5]); c.strokeStyle = 'rgba(205,218,255,.45)'; c.lineWidth = 1.4; seg(c, xa, y + 40, xa, 294); seg(c, x, y + 112, x, 294); seg(c, xi, y + bp + 36, xi, 294); c.restore(); }
      });
      message(el, s, ['Le rayon qui passe par O n’est pas dévié : B, O et B’ sont alignés.<br>A, O et A’ le sont aussi, sur l’axe optique.', '(AB) et (A’B’) sont perpendiculaires à l’axe optique.<br>Elles sont donc <b>parallèles</b>.', 'Les triangles <b class="obj">OAB</b> et <b class="ima">OA’B’</b> forment une configuration « papillon ».<br>Le <b>théorème de Thalès</b> s’applique.', 'Les longueurs des côtés correspondants sont proportionnelles :'][Math.min(3, n)]);
    }
  });

  /* ------------------------------------------------------------------ grandissement */
  SonW.def('grandissement', {
    build: function (el, I) {
      var s = I.s; el.classList.add('trois'); el.innerHTML = corps(['<span class="w-lab">rayons :</span>' + btn('parallèle à l’axe', 'r1', 'data-k="0"') + btn('par le centre O', 'r2', 'data-k="1"') + btn('par le foyer F', 'r3', 'data-k="2"'), curseur('oa', 'OA', 2, 30, 10, .5) + curseur('ab', 'AB', 1, 6, 3, .5) + curseur('f', 'f’', 3, 10, 6, .5)]); s.o = toile($('.mw-cv', el), 900, 370, 900);
      clics(el, function (b, a) { var k = +a('data-k'); s.on[k] = s.on[k] ? 0 : 1; }); gliss(el, function (n, v) { s.c[n] = v; }); saisir(el, s, 900, 440, function (x, y) { s.c.oa = clamp(Math.round((440 - x) / s.z * 2) / 2, 2, 30); s.c.ab = clamp(Math.round((185 - y) / s.z * 2) / 2, 1, 6); regler(el, 'oa', s.c.oa); regler(el, 'ab', s.c.ab); });
    },
    enter: function (el, I) { var s = I.s; s.tp = null; s.u = 0; s.on = [1, 1, 1]; s.pr = [0, 0, 0, 0]; s.im = 0; s.z = null; s.c = { oa: 10, ab: 3, f: 6 }; s.a = { oa: 10, ab: 3, f: 6 }; ['oa', 'ab', 'f'].forEach(function (n) { regler(el, n, s.c[n]); }); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t); s.u += dt; ['oa', 'ab', 'f'].forEach(function (k) { s.a[k] = Math.abs(s.a[k] - s.c[k]) < .004 ? s.c[k] : vers(s.a[k], s.c[k], dt, .08); valeur(el, k, fmt(s.c[k], 1) + ' cm'); }); s.pr = s.pr.map(function (p, i) { return s.on[i] ? Math.min(1, p + dt / 2) : Math.max(0, p - dt * 4); }); choisir(el, 'zz', ''); $$('[data-k]', el).forEach(function (b, i) { b.classList.toggle('on', !!s.on[i]); });
      var c = s.c, op = conj(c.oa, c.f), g = Math.abs(op) / c.oa, loin = Math.abs(op) > 3 * Math.max(c.oa, c.f), G = Math.max(c.oa, c.f, op < 0 && !loin ? -op : 0), D = Math.max(c.f, op > 0 && !loin ? op : 0), H = Math.max(c.ab, loin ? 0 : c.ab * g), zc = clamp(Math.min(400 / G, 400 / D, 128 / H), 3, 34); s.z = s.z == null ? zc : vers(s.z, zc, dt, .25); s.im = clamp(s.im + (s.pr[0] >= 1 || s.u > 2 ? dt : -dt) * 2.5, 0, 1);
      ctx.clearRect(0, 0, 900, 370); cadreRond(s.o, function (x) {
        x.fillStyle = 'rgba(205,218,255,.4)'; for (var i = -Math.ceil(440 / s.z); i * s.z < 460; i++) if (s.z > 7 || i % 5 === 0) x.fillRect(440 + i * s.z - .6, 185 - (i % 5 ? 3 : 6), 1.2, i % 5 ? 6 : 12);
        s.q = schema(x, s, { x: 440, y: 185, z: s.z, b: 362, h: 130, oa: s.a.oa, ab: s.a.ab, f: s.a.f, pr: s.pr, im: s.im }); x.strokeStyle = SLATE; x.lineWidth = 2; x.beginPath(); x.moveTo(24, 342); x.lineTo(24, 350); x.lineTo(24 + s.z, 350); x.lineTo(24 + s.z, 342); x.stroke(); txt(x, '1 cm', 32 + s.z, 347, { size: 17, col: SLATE, align: 'left', poids: 400 });
      });
      var e = Math.abs(g - 1) < .005; message(el, s, op === Infinity ? 'L’objet est au foyer objet F : les rayons ressortent parallèles.<br>L’image est rejetée à l’infini.' : 'Image ' + (op > 0 ? 'réelle' : 'virtuelle') + ', ' + (op > 0 ? '<b class="renv">renversée</b>' : '<b class="droite">droite</b>') + ' et ' + (e ? '<b>de même taille</b>' : g > 1 ? '<b class="agr">agrandie</b>' : '<b class="redu">réduite</b>') + (loin ? ' (hors du cadre)' : '') + '<br><span class="ns">OA’ = ' + fmt(Math.abs(op), 1) + ' cm</span> &emsp; <span class="ns">A’B’ = ' + fmt(g * c.ab, 1) + ' cm</span> &emsp; <span class="ns">γ = A’B’ / AB = OA’ / OA = <b>' + fmt(g, 2) + '</b></span>');
    }
  });

  /* ------------------------------------------------------------------ l'œil : accommodation, défauts et corrections
     Modèle repris de l'animation d'origine (defoeil.html). Longueurs en pixels de la toile (1200 de large), vergences en 1/px.
     Cornée (fixe, environ 2/3 de la convergence) en 586, cristallin (réglable) en 670 ; ret : distance cristallin-rétine ; loin et pres : inverses des distances du punctum remotum et du punctum proximum */
  var XV = 555, XC = 586, XL = 670, VC = 1 / 450, AMP = 1 / 240, PUP = 48;
  function avance(P, d) { return P / (1 - d * P); } function recule(P, d) { return P / (1 + d * P); }
  function avantCris(P, vg) { return avance(avance(P + vg, XC - XV) + VC, XL - XC); }   /* vergence juste avant le cristallin, connaissant celle juste avant le verre */
  function avantVerre(P, vg) { return recule(recule(P, XL - XC) - VC, XC - XV) - vg; }
  function auVerre(w) { return -w / (1 - (XL - XV) * w); } function versObjet(P) { return P / ((XL - XV) * P - 1); }   /* w = 1/distance de l'objet au cristallin */
  var YEUX = {
    normal: { ret: 250, loin: 0, pres: AMP, verre: 0 }, myope: { ret: 280, loin: 1 / 600, pres: 1 / 600 + AMP, verre: 'div' },
    hyper: { ret: 212, loin: 1 / 272 - 1 / 212, pres: 1 / 272 - 1 / 212 + AMP, verre: 'conv' }, presb: { ret: 250, loin: 0, pres: 1 / 600, verre: 'lect' }
  };
  Object.keys(YEUX).forEach(function (n) { var e = YEUX[n], f = function (w) { return 1 / e.ret - avantCris(auVerre(w), 0); }; e.v0 = f(e.loin); e.amp = f(e.pres) - e.v0; e.vg = e.verre === 'lect' ? 1 / 250 : e.verre ? 1 / (XL - XV - 1 / e.loin) : 0; });
  function dist(u) { return u < .2 ? 660 * Math.pow(1e5 / 660, (.2 - u) / .2) : 660 - (u - .2) / .8 * 485; }   /* curseur (0 : très loin, 1 : très près) → distance */
  function dessineFleur(x) {   /* 120 × 160, pied au milieu en bas */
    x.lineCap = 'round'; x.strokeStyle = '#3f9d57'; x.lineWidth = 7; x.beginPath(); x.moveTo(60, 160); x.quadraticCurveTo(66, 110, 60, 62); x.stroke(); x.fillStyle = '#56c26f'; ell(x, 82, 116, 21, 8.5, -.6); x.fill(); ell(x, 40, 130, 20, 8, .6); x.fill();
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; x.fillStyle = i % 2 ? '#ff8fbd' : '#ff6aa6'; ell(x, 60 + 26 * Math.cos(a), 46 + 26 * Math.sin(a), 20, 12, a); x.fill(); } boule(x, 60, 46, 15, '#fff3a8', '#ffd23e', '#e0951a');
  }
  var FLE = null; function fleur(ctx, x, y, H, inv) { if (!FLE) { FLE = document.createElement('canvas'); FLE.width = 360; FLE.height = 480; var q = FLE.getContext('2d'); q.scale(3, 3); dessineFleur(q); } ctx.save(); ctx.translate(x, y); if (inv) ctx.scale(-1, -1); ctx.drawImage(FLE, -.375 * H, -H, .75 * H, H); ctx.restore(); }   /* pied en (x, y) */
  /* globe oculaire vu en coupe ; xr : abscisse de la rétine, rat : accommodation (0 : repos, 1 : maximale) */
  function globe(c, Y, xr, rat) {
    var g0 = 612, cx = (g0 + xr + 8) / 2, rx = (xr + 8 - g0) / 2, ry = 132; c.save(); c.strokeStyle = '#d98a94'; c.lineWidth = 17; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx + rx * .93, Y + ry * .37); c.quadraticCurveTo(cx + rx + 34, Y + ry * .5, cx + rx + 62, Y + ry * .62); c.stroke();
    ell(c, cx, Y, rx, ry); c.fillStyle = 'rgba(60,84,150,.22)'; c.fill(); c.strokeStyle = '#eef1fb'; c.lineWidth = 9; c.beginPath(); c.ellipse(cx, Y, rx, ry, 0, -Math.PI + .72, Math.PI - .72); c.stroke(); c.strokeStyle = '#ff7f93'; c.lineWidth = 5; c.beginPath(); c.ellipse(cx, Y, rx - 6.5, ry - 6.5, 0, -1.9, 1.9); c.stroke();
    var xj = cx - rx * Math.cos(.72), yj = ry * Math.sin(.72); c.beginPath(); c.moveTo(xj, Y - yj); c.quadraticCurveTo(XC * 2 - xj - 4, Y, xj, Y + yj); c.fillStyle = 'rgba(150,210,255,.14)'; c.fill(); c.strokeStyle = '#a9dcff'; c.lineWidth = 5; c.stroke();
    c.fillStyle = '#3f8f63'; [[Y - 90, 90 - PUP - 5], [Y + PUP + 5, 90 - PUP - 5]].forEach(function (z) { rr(c, 640, z[0], 9, z[1], 4); c.fill(); });
    c.fillStyle = 'rgb(' + [205 + 50 * rat, 120 + 40 * rat, 90 - 40 * rat].map(Math.round).join() + ')'; [-1, 1].forEach(function (d) { ell(c, XL, Y + d * (76 + 6 * (1 - rat)), 8 + 5 * rat, 15); c.fill(); });
    lentille(c, XL, Y, 62 - 4 * rat, 13 + 13 * rat); c.restore();
  }
  /* ------------------------------------------------------------------ de l'œil réel à l'œil réduit (3 .cpt : diaphragme, lentille, écran) */
  SonW.def('reduit', {
    build: function (el, I) { el.innerHTML = corps([]); I.s.o = toile($('.mw-cv', el), 880, 367, 1200); }, enter: function (el, I) { var s = I.s; s.tp = null; s.t = 0; s.a = [0, 0, 0]; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), n = etape(el), Y = 226, G = 440, X0 = 850, E = X0 + 250, V = YEUX.normal.v0, C = ['#7fe0a4', '#a9dcff', '#ff9dac'], i; s.t += dt; s.a = s.a.map(function (v, k) { return clamp(v + (n > k ? dt : -dt) / .8, 0, 1); }); var A = s.a.map(lisse);
      ctx.clearRect(0, 0, 1200, 500); cadreRond(s.o, function (c) {
        axe(c, 14, 520, Y); axe(c, 640, 1186, Y); c.save(); c.translate(-G, 0); globe(c, Y, XL + 250, 0); c.restore();
        [-44, -22, 0, 22, 44].forEach(function (h) {
          var y1 = h * (1 - (XL - XC) * VC), p = -h * VC - y1 * V, e = { w: 2.1, net: true, al: .9, p: [.45], t: s.t + h / 9 + 20 }; rayon(c, [[-20, Y + h], [XC - G, Y + h], [XL - G, Y + y1], [XL + 246 - G, Y + y1 + p * 246]], LUM, e);
          var q = -h / 250 * A[1], xf = A[2] > .5 ? E : 1210; rayon(c, [[620, Y + h], [X0, Y + h], [xf, Y + h + q * (xf - X0)]], LUM, e);
        });
        c.save(); c.globalAlpha = A[0]; c.fillStyle = C[0]; [[Y - 132, 80], [Y + 52, 80]].forEach(function (z) { rr(c, X0 - 40, z[0], 9, z[1], 3); c.fill(); }); c.globalAlpha = A[1]; lentille(c, X0, Y, 118, 13, true); c.globalAlpha = A[2]; c.fillStyle = C[2]; rr(c, E, Y - 125, 9, 250, 3); c.fill(); c.restore();
        [[0, 'iris', 206, 74, 'diaphragme', X0 - 36, 74], [1, 'cornée et cristallin', 214, 396, 'lentille mince convergente', X0, 396], [2, 'rétine', 474, 74, 'écran', E + 4, 74]].forEach(function (k) { if (!A[k[0]]) return; c.save(); c.globalAlpha = A[k[0]]; txt(c, k[1], k[2], k[3], { size: 26, col: C[k[0]] }); txt(c, k[4], k[5], k[6], { size: 26, col: C[k[0]] }); c.restore(); });
        fleche(c, 560, Y, 618, Y, 'rgba(255,255,255,.55)', 5, 20); txt(c, 'œil réel', 320, 462, { size: 27, poids: 800 }); txt(c, 'œil réduit', 920, 462, { size: 27, poids: 800 });
      });
      message(el, s, ['Comment représenter simplement l’œil<br>pour comprendre comment il forme une image ?', 'L’<b>iris</b>, percé de la pupille, règle la quantité de lumière qui entre.<br>On le remplace par un <b>diaphragme</b>.', 'La <b>cornée</b> et le <b>cristallin</b> font converger la lumière.<br>On les remplace par une seule <b>lentille mince convergente</b>.', 'La <b>rétine</b> reçoit l’image et transmet l’information au cerveau.<br>On la remplace par un <b>écran</b>.'][Math.min(3, n)]);
    }
  });
  SonW.def('oeil', {
    build: function (el, I) {
      var s = I.s; el.innerHTML = corps([btn('œil normal', '', 'data-k="normal"') + btn('myopie', '', 'data-k="myope"') + btn('hypermétropie', '', 'data-k="hyper"') + btn('presbytie', '', 'data-k="presb"'), '<span class="mw-sl"><span class="w-lab">objet : très loin</span><input type="range" class="w-range" data-c="u" min="0" max="1000" value="350" step="1"><span class="w-lab">très près</span></span>' + btn('œil au repos', '', 'data-b="repos"') + btn('verre correcteur', '', 'data-b="verre"')]); s.o = toile($('.mw-cv', el), 880, 367, 1200);
      s.mode = function (k) { s.k = k; s.verre = false; if (k !== 'normal') { s.uv = k === 'presb' ? .76 : 0; regler(el, 'u', s.uv * 1000); } };
      clics(el, function (b, a) { var k = a('data-k'); if (k) s.mode(k); else if (a('data-b') === 'repos') s.repos = !s.repos; else if (s.k !== 'normal') s.verre = !s.verre; }); gliss(el, function (n, v) { s.uv = v / 1000; });
      glisser(s.o.c, s, 1200, function (x, y) { return s.xa > 10 && Math.abs(x - s.xa) < 40 && y > 130 && y < 270 ? 'B' : null; }, function (q, x) { s.uv = clamp(.2 + (660 - (XL - x)) / 485 * .8, .2, 1); regler(el, 'u', s.uv * 1000); });
    },
    enter: function (el, I) { var s = I.s; s.tp = null; s.t = 0; s.k = 'normal'; s.repos = s.verre = false; s.uv = s.u = .35; s.va = 0; s.ret = 250; s.vl = YEUX.normal.v0; s.kg = 'conv'; s.vg = 0; regler(el, 'u', 350); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), E = YEUX[s.k], Y = 236, i; s.t += dt; choisir(el, 'data-k', s.k); $('[data-b="repos"]', el).classList.toggle('on', s.repos); var bv = $('[data-b="verre"]', el); bv.classList.toggle('on', s.verre); bv.disabled = s.k === 'normal';
      s.u = vers(s.u, s.uv, dt, .22); s.ret = vers(s.ret, E.ret, dt, .2); s.va = clamp(s.va + (s.verre ? dt : -dt) / .7, 0, 1); if (E.verre) { s.kg = E.verre; s.vg = E.vg; } var vg = s.vg * lisse(s.va), D = dist(s.u), xa = s.xa = XL - D, w = 1 / D;
      function bilan(w, vg, ret) { var P = avantCris(auVerre(w), vg), v = clamp(1 / ret - P, E.v0, E.v0 + (s.repos ? 0 : E.amp)); return { P: P, v: v, b: PUP * Math.abs(1 - ret * (P + v)), av: P + v > 1 / ret, r: (v - E.v0) / E.amp }; }
      var q = bilan(w, vg, E.ret), c = bilan(1 / dist(s.uv), s.verre ? E.vg : 0, E.ret); s.vl = vers(s.vl, q.v, dt, .16); var rat = clamp((s.vl - E.v0) / E.amp, 0, 1), xr = XL + s.ret, G = [[XV, vg], [XC, VC], [XL, s.vl]];
      function trace(x, y, p) { var T = [[x, y]]; G.forEach(function (g) { y += p * (g[0] - x); x = g[0]; T.push([x, y]); p -= y * g[1]; }); return { T: T, p: p, y: y }; }
      ctx.clearRect(0, 0, 1200, 500); cadreRond(s.o, function (c) {
        axe(c, 14, 985, Y);
        globe(c, Y, xr, rat);
        if (s.va > .01) { c.save(); c.globalAlpha = s.va; if (s.kg === 'div') { c.beginPath(); c.moveTo(XV - 15, Y - 84); c.lineTo(XV + 15, Y - 84); c.quadraticCurveTo(XV - 9, Y, XV + 15, Y + 84); c.lineTo(XV - 15, Y + 84); c.quadraticCurveTo(XV + 9, Y, XV - 15, Y - 84); c.closePath(); c.fillStyle = 'rgba(150,240,200,.28)'; c.fill(); c.strokeStyle = 'rgba(180,255,220,.9)'; c.lineWidth = 2; c.stroke(); } else lentille(c, XV, Y, 84, 11); c.restore(); }
        /* rayons issus du pied A et du sommet B de la fleur */
        var k = trace(xa, 0, 1).y, ob = 74, Pi = null; function faisc(y0, col, al, L) { var z = trace(xa, y0, 0).y; L.forEach(function (h) { var p = (h - z) / k, x = xa, y = y0, r; if (xa < -20) { x = -20; y = y0 + p * (-20 - xa); } r = trace(x, y, p); var f = r.y + r.p * s.ret, xi = 1 / (avantCris(auVerre(w), vg) + s.vl); r.T.push([xr - 4, Y * 0 + f]); rayon(c, r.T.map(function (m) { return [m[0], Y + m[1]]; }), col, { w: 2.1, net: true, al: al, p: [.5], nu: false, t: s.t + h / 9 + 20 }); if (xi > s.ret + 5) { var xf = Math.min(xi, 1002 - XL); c.save(); c.globalAlpha = al * .7; tirets(c, xr + 6, Y + f, XL + xf, Y + r.y + r.p * xf, col, 1.6, [6, 6]); c.restore(); } if (y0 === 0) Pi = xi; }); }
        faisc(0, LUM, .9, [-46, -23, 0, 23, 46]); if (D < 760) faisc(-ob, ROSE, .75 * clamp((760 - D) / 100, 0, 1), [-40, 0, 40]);
        if (xa > -60) { fleur(c, xa, Y, ob); txt(c, 'A', xa, Y + 24, { size: 25, poids: 800, col: OBJ }); txt(c, 'B', xa, Y - ob - 20, { size: 25, poids: 800, col: OBJ }); } if (xa < 14) { fleche(c, 74, 60, 26, 60, OBJ, 3, 14); txt(c, D > 2e4 ? 'objet à l’infini' : 'objet éloigné', 88, 60, { size: 25, col: OBJ, align: 'left' }); }
        var xi = XL + Pi, dec = Math.abs(Pi - s.ret) > 5; if (Pi > 0 && xi < 990) { c.fillStyle = IMA; disque(c, xi, Y, 5.5); c.fill(); txt(c, 'A’', dec ? xi : xi + 26, dec ? Y - 30 : Y - 24, { size: 25, poids: 800, col: IMA }); }
        [['cornée', 588, 88, '#a9dcff'], ['cristallin', 690, 404, '#d5ecff'], ['rétine', xr - 14, 88, '#ff9dac']].forEach(function (l) { txt(c, l[0], l[1], l[2], { size: 24, col: l[3] }); }); if (s.va > .5) txt(c, s.kg === 'div' ? 'verre divergent' : 'verre convergent', 520, 356, { size: 24, col: '#b8ffdc', align: 'right' });
        /* zone de vision nette : du punctum remotum au punctum proximum */
        var a = versObjet(avantVerre(1 / E.ret - E.v0, vg)), b = versObjet(avantVerre(1 / E.ret - E.v0 - E.amp, vg)), x1 = a <= 1e-5 ? -20 : XL - 1 / a, x2 = b <= 1e-5 ? -20 : Math.min(XL - 1 / b, 520); s.z1 = s.z1 == null ? x1 : vers(s.z1, Math.max(x1, -20), dt, .15); s.z2 = s.z2 == null ? x2 : vers(s.z2, x2, dt, .15);
        c.fillStyle = 'rgba(255,255,255,.09)'; rr(c, 14, 446, 540, 12, 6); c.fill(); if (s.z2 > 16) { c.fillStyle = '#35e08a'; rr(c, Math.max(14, s.z1), 446, s.z2 - Math.max(14, s.z1), 12, 6); c.fill(); } txt(c, 'où l’objet est vu net', 14, 478, { size: 22, col: '#8df0c4', align: 'left' });
        /* image reçue par la rétine, vue de face */
        var px = 1100, py = 160, R = 88; c.save(); disque(c, px, py, R); c.fillStyle = '#1a0d14'; c.fill(); c.clip(); c.globalCompositeOperation = 'lighter'; c.drawImage(flou(s, function (x) { fleur(x, 0, -58, 116, true); }, 2 * R, 2 * R, 1, PUP * Math.abs(1 - s.ret / Pi), 0, 'o'), px - R, py - R, 2 * R, 2 * R); c.restore(); c.strokeStyle = PUP * Math.abs(1 - s.ret / Pi) < 1.4 ? '#35e08a' : '#ff8a7a'; c.lineWidth = 4; disque(c, px, py, R); c.stroke(); txt(c, 'image sur', px, 282, { size: 24, col: SLATE }); txt(c, 'la rétine', px, 312, { size: 24, col: SLATE });
      });
      var net = c.b < 1.2, ef = Math.round(c.r * 100), loin = s.uv < .2, m; if (net) m = '<span class="ok">Vision nette</span> : l’image se forme sur la rétine.<br>' + (s.verre ? (E.verre === 'div' ? 'Le verre divergent écarte les rayons, ce qui fait reculer l’image.' : 'Le verre convergent aide l’œil à faire converger les rayons.') : ef < 2 ? 'Le cristallin est au repos.' : s.k === 'hyper' && loin ? 'Même de loin, le cristallin doit se bomber (effort : ' + ef + ' %), ce qui fatigue l’œil.' : 'Le cristallin se bombe (effort : ' + ef + ' %) : c’est l’<b>accommodation</b>.');
      else m = '<span class="ko">Vision floue</span> : l’image se forme ' + (c.av ? '<b>avant</b>' : '<b>après</b>') + ' la rétine.<br>' + (c.av ? (s.k === 'myope' ? 'L’œil est trop convergent (ou trop long) : il voit mal de loin.' : 'Ce verre sert à voir de près, il gêne pour voir de loin.') : s.repos ? 'Au repos, l’œil n’est pas assez convergent pour voir cet objet.' : s.verre || s.k === 'normal' || s.k === 'myope' ? 'L’objet est trop près : le cristallin est déjà bombé au maximum.' : s.k === 'hyper' ? 'L’œil n’est pas assez convergent (ou trop court) : il voit mal de près.' : 'Le cristallin ne se bombe presque plus : l’œil voit mal de près.');
      message(el, s, m);
    }
  });
})();
