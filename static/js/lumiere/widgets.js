/*
 * Présentation « Lumière » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 * Fizeau, fibre et mirages viennent de la page de cours coursphychi.github.io/2nde/cours/lumiere, adaptés aux diapos.
 *
 *   herolum     page de titre : un prisme disperse la lumière blanche
 *   faisceau    rendre visible un faisceau laser (air pur, poussière, brume)
 *   course      la lumière dans le vide, l'air, l'eau et le verre
 *   fizeau      la roue dentée de Fizeau
 *   prisme      lumière blanche ou laser à travers un prisme (data-m="double" : montre les deux réfractions)
 *   goutte      dispersion dans une goutte d'eau
 *   disque      demi-disque d'eau et rapporteur : laser à faire tourner
 *   spectre     longueur d'onde et couleur
 *   types       spectre continu, raies d'émission, raies d'absorption (3 fragments .cpt)
 *   elements    raies d'émission et d'absorption de quelques éléments
 *   dioptre     data-m="rayons" (3 .cpt), "normale", "angles" (3 .cpt), "reflexion", "refraction", "critique"
 *   piece       l'expérience de la pièce (2 .cpt)
 *   voiture, fronts   pourquoi la lumière est déviée
 *   diamant     mesurer l'indice du diamant (1 .cpt)
 *   baton       data-m="taille" ou "casse" (2 .cpt)
 *   poisson     où faut-il viser ?
 *   fenetre     la fenêtre de Snell
 *   taille, cata, fibre   applications de la réflexion totale interne
 *   couche (1 .cpt), mirage (data-t="chaud" ou "froid")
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
  function nuage(ctx, x, y, r, al, rgb) { var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + (rgb || '235,242,255') + ',' + al + ')'); g.addColorStop(1, 'rgba(' + (rgb || '235,242,255') + ',0)'); ctx.fillStyle = g; disque(ctx, x, y, r); ctx.fill(); }
  /* ------------------------------------------------------------------ lumière : couleurs, rayons, œil, laser */
  var INC = '#61D836', REF = '#ff62b4', RFR = '#FFD932', LUM = '#ffe88a';   /* rayon incident, réfléchi, réfracté (couleurs du cours) ; lumière ordinaire */
  function rad(a) { return a * Math.PI / 180; } function deg(a) { return a * 180 / Math.PI; }
  /* couleur d'une radiation de longueur d'onde l en nm (approximation usuelle de Bruton) */
  function rgb(l) {
    var r = 0, g = 0, b = 0; if (l < 380 || l > 780) return [0, 0, 0];
    if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else r = 1;
    var f = l < 420 ? .3 + .7 * (l - 380) / 40 : l > 700 ? .3 + .7 * (780 - l) / 80 : 1; if (l > 740) f *= (780 - l) / 40; if (l < 395) f *= (l - 380) / 15;
    return [r, g, b].map(function (x) { return Math.round(255 * Math.pow(x * f, .8)); });
  }
  function rvb(l, a) { return 'rgba(' + rgb(l).join(',') + ',' + (a == null ? 1 : a) + ')'; }
  function nomCouleur(l) { return l < 425 ? 'violette' : l < 490 ? 'bleue' : l < 505 ? 'bleu-vert' : l < 570 ? 'verte' : l < 590 ? 'jaune' : l < 625 ? 'orange' : 'rouge'; }
  /* principales raies visibles : longueur d'onde (nm) et intensité relative */
  var RAIES = {
    H: [[410.2, .5], [434, .6], [486.1, .85], [656.3, 1]], He: [[447.1, .6], [471.3, .35], [492.2, .4], [501.6, .7], [587.6, 1], [667.8, .7], [706.5, .5]],
    Li: [[413.3, .2], [460.3, .4], [497.2, .25], [610.4, .8], [670.8, 1]], O: [[436.8, .45], [532.9, .5], [543.6, .4], [595.9, .35], [604.6, .5], [615.8, .9], [645.6, .75], [700.2, .5], [725.4, .4]],
    Na: [[498.3, .15], [568.8, .25], [589, 1], [589.6, 1], [616, .2]], Hg: [[404.7, .6], [435.8, 1], [546.1, 1], [577, .7], [579.1, .7]],
    Ne: [[540.1, .4], [585.2, .9], [588.2, .6], [594.5, .6], [603, .5], [607.4, .6], [614.3, .8], [626.6, .6], [633.4, .7], [640.2, 1], [650.7, .7], [659.9, .5], [692.9, .6], [703.2, .8], [724.5, .4]]
  };
  /* bande de spectre ; mode : 'continu', 'emission' ou 'absorption' */
  function bande(ctx, x, y, w, h, l0, l1, mode, R) {
    var X = function (l) { return x + (l - l0) / (l1 - l0) * w; }, g, l; ctx.save(); rr(ctx, x, y, w, h, 7); ctx.fillStyle = '#04050b'; ctx.fill(); ctx.clip();
    if (mode !== 'emission') { g = ctx.createLinearGradient(x, 0, x + w, 0); for (l = l0; l <= l1; l += 4) g.addColorStop((l - l0) / (l1 - l0), rvb(l)); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); }
    (R || []).forEach(function (r) { var q = X(r[0]); if (mode === 'emission') { g = ctx.createLinearGradient(q - 4, 0, q + 4, 0); g.addColorStop(0, rvb(r[0], 0)); g.addColorStop(.5, rvb(r[0], .3 + .7 * r[1])); g.addColorStop(1, rvb(r[0], 0)); ctx.fillStyle = g; ctx.fillRect(q - 4, y, 8, h); } else if (mode === 'absorption') { ctx.fillStyle = 'rgba(4,5,11,' + (.25 + .75 * r[1]) + ')'; ctx.fillRect(q - 1.5, y, 3, h); } });
    ctx.restore(); rr(ctx, x, y, w, h, 7); ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 1.2; ctx.stroke(); return X;
  }
  function axeNm(ctx, X, y, l0, l1) { for (var l = Math.ceil(l0 / 100) * 100; l <= l1; l += 50) { ctx.fillStyle = 'rgba(220,228,255,.6)'; ctx.fillRect(X(l) - .7, y + 4, 1.4, l % 100 ? 5 : 9); if (l % 100 === 0) txt(ctx, l + ' nm', X(l), y + 25, { size: 16, col: SLATE, poids: 400 }); } }
  function seg(ctx, x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
  function pointe(ctx, x, y, a, col, L) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(L * .55, 0); ctx.lineTo(-L * .45, -L * .5); ctx.lineTo(-L * .45, L * .5); ctx.closePath(); ctx.fill(); ctx.restore(); }
  /* rayon lumineux suivant une ligne brisée ; o.f : fraction déjà parcourue, o.w : épaisseur, o.al : opacité, o.p : positions des flèches (fraction de chaque tronçon) */
  function rayon(ctx, P, col, o) {
    o = o || {}; var f = o.f == null ? 1 : clamp(o.f, 0, 1), w = o.w || 3, T = 0, i, L = [], Q = [P[0]], F = []; if (f <= 0) return;
    for (i = 1; i < P.length; i++) { L.push(Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); T += L[i - 1]; }
    var r = T * f; for (i = 1; i < P.length && r > 0; i++) { var q = Math.min(1, r / L[i - 1]), a = P[i - 1], b = P[i]; Q.push([a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]); (o.p || [.55]).forEach(function (u) { if (q > u && L[i - 1] > 34) F.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]); }); r -= L[i - 1]; }
    ctx.save(); ctx.globalAlpha *= o.al == null ? 1 : o.al; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = col; if (o.tirets) ctx.setLineDash(o.tirets);
    ctx.beginPath(); Q.forEach(function (q, i) { ctx[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); if (!o.net) { ctx.save(); ctx.globalAlpha *= .2; ctx.lineWidth = w * 3.4; ctx.stroke(); ctx.restore(); } ctx.lineWidth = w; ctx.stroke(); ctx.setLineDash([]);
    if (!o.nu) F.forEach(function (k) { pointe(ctx, k[0], k[1], k[2], col, w * 2.2 + 9); });
    if (o.t != null && f >= 1) { for (i = 0; i < 2; i++) { r = ((o.t * .16 + i / 2) % 1) * T; for (var k = 0; k < L.length - 1 && r > L[k]; k++) r -= L[k]; a = P[k]; b = P[k + 1]; q = r / L[k]; nuage(ctx, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, w * 1.35, .6, '255,255,255'); } }   /* éclats qui filent dans le sens de propagation */
    ctx.restore();
  }
  function tirets(ctx, x1, y1, x2, y2, col, w, D) { ctx.save(); ctx.setLineDash(D || [8, 7]); ctx.strokeStyle = col; ctx.lineWidth = w || 2; seg(ctx, x1, y1, x2, y2); ctx.restore(); }
  /* texte écrit le long d'un segment, à la distance e (positive : au-dessus) */
  function lelong(ctx, s, x1, y1, x2, y2, u, e, o) { var a = Math.atan2(y2 - y1, x2 - x1); if (Math.cos(a) < -.001) a += Math.PI; ctx.save(); ctx.translate(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u); ctx.rotate(a); txt(ctx, s, 0, -e, o); ctx.restore(); }
  function secteur(ctx, x, y, r, a0, a1, col, lab, al, max) {
    if (al <= 0 || Math.abs(a1 - a0) < .02) return; var m = (a0 + a1) / 2, h = Math.abs(a1 - a0) / 2, d = Math.max(r + 17, 15 / Math.sin(h)); ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, Math.min(a0, a1), Math.max(a0, a1)); ctx.closePath(); ctx.save(); ctx.globalAlpha *= .28; ctx.fillStyle = col; ctx.fill(); ctx.restore();
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke(); if (lab && d < (max || 150)) txt(ctx, lab, x + d * Math.cos(m), y + d * Math.sin(m), { size: 21, poids: 800, col: col }); ctx.restore();
  }
  /* œil schématique, tourné vers la direction a */
  function oeil(ctx, x, y, a, k) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); if (Math.cos(a) < 0) ctx.scale(1, -1); ctx.scale(k || 1, k || 1); ctx.beginPath(); ctx.moveTo(-22, 0); ctx.quadraticCurveTo(0, -20, 22, 0); ctx.quadraticCurveTo(0, 18, -22, 0); ctx.closePath(); ctx.fillStyle = '#f7f9ff'; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = '#3f8f63'; disque(ctx, 7, 0, 9); ctx.fill(); ctx.fillStyle = '#0b1020'; disque(ctx, 9, 0, 4.5); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.9)'; disque(ctx, 6, -3, 2); ctx.fill(); ctx.restore(); ctx.strokeStyle = '#8e9ccb'; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
  }
  function laser(ctx, x, y, a, col) {   /* pointeur dont la sortie est en (x, y), orienté selon a */
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); if (Math.cos(a) < 0) ctx.scale(1, -1); ctx.fillStyle = grad(ctx, 0, -11, 0, 11, ['#77829f', '#eef2ff', '#495371']); rr(ctx, -76, -11, 68, 22, 7); ctx.fill(); ctx.fillStyle = '#20283f'; rr(ctx, -11, -8, 11, 16, 3); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(-52, -11, 4.5, Math.PI, 0); ctx.fill(); ctx.restore(); nuage(ctx, x, y, 13, .8);
  }
  /* eau : du haut (surface y0) vers le bas ; la surface ondule un peu */
  function eau(ctx, x0, y0, x1, y1, t, al) {
    ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; ctx.beginPath(); ctx.moveTo(x0, y1); for (var x = x0; x <= x1; x += 8) ctx.lineTo(x, y0 + Math.sin(x / 34 + t * 1.5) * 1.1); ctx.lineTo(x1, y0); ctx.lineTo(x1, y1); ctx.closePath(); ctx.fillStyle = grad(ctx, 0, y0, 0, y1, ['rgba(64,160,235,.62)', 'rgba(24,84,165,.62)', 'rgba(12,44,104,.66)']); ctx.fill();
    ctx.strokeStyle = 'rgba(200,235,255,.8)'; ctx.lineWidth = 2; ctx.beginPath(); for (x = x0; x <= x1; x += 8) ctx[x > x0 ? 'lineTo' : 'moveTo'](x, y0 + Math.sin(x / 34 + t * 1.5) * 1.1); ctx.stroke(); ctx.restore();
  }
  /* rayon parti du point (x0, y0) sous l'eau, qui atteint l'œil (ex, ey) : point de sortie, et hauteur où l'œil situe l'objet (à la verticale de celui-ci) */
  function sortie(x0, y0, ys, ex, ey) {
    var a = x0, b = ex, sg = ex > x0 ? 1 : -1, i, m, r, e; for (i = 0; i < 50; i++) { m = (a + b) / 2; r = Math.sin(Math.atan2(Math.abs(m - x0), y0 - ys)) * 1.33; e = Math.sin(Math.atan2(Math.abs(ex - m), ys - ey)); if (r > e) b = m; else a = m; }
    return { x: m, y: ys, i: ys + Math.abs(m - x0) / (Math.abs(ex - m) / (ys - ey)), sg: sg };
  }
  /* tracé d'un rayon dans un polygone transparent d'indice n (d : direction unitaire) */
  function refr(d, N, r) { var c = -(N[0] * d[0] + N[1] * d[1]), k = 1 - r * r * (1 - c * c); if (k < 0) return null; k = r * c - Math.sqrt(k); return [r * d[0] + k * N[0], r * d[1] + k * N[1]]; }
  function tracer(P, n, p, d, sortir) {
    var pts = [p], dedans = false, R = 0, k, i; for (k = 0; k < 14; k++) {
      var m = null; for (i = 0; i < P.length; i++) { var A = P[i], B = P[(i + 1) % P.length], ex = B[0] - A[0], ey = B[1] - A[1], D = d[0] * ey - d[1] * ex; if (Math.abs(D) < 1e-9) continue; var u = ((A[0] - p[0]) * ey - (A[1] - p[1]) * ex) / D, v = ((A[0] - p[0]) * d[1] - (A[1] - p[1]) * d[0]) / D; if (u > 1e-4 && v >= 0 && v <= 1 && (!m || u < m.u)) { var L = Math.hypot(ex, ey), N = [ey / L, -ex / L]; if (N[0] * d[0] + N[1] * d[1] > 0) N = [-N[0], -N[1]]; m = { u: u, N: N }; } }
      if (!m) break; p = [p[0] + d[0] * m.u, p[1] + d[1] * m.u]; pts.push(p); var q = refr(d, m.N, dedans ? n : 1 / n);
      if (q) { d = q; if (dedans) { dedans = false; break; } dedans = true; } else { var c = 2 * (d[0] * m.N[0] + d[1] * m.N[1]); d = [d[0] - c * m.N[0], d[1] - c * m.N[1]]; R++; }
    }
    pts.push([p[0] + d[0] * (sortir || 200), p[1] + d[1] * (sortir || 200)]); return { pts: pts, d: d, R: R, q: p };
  }
  function curseur(nom, lab, a, b, v, pas) { return '<span class="mw-sl"><span class="w-lab">' + lab + '</span><input type="range" class="w-range" data-c="' + nom + '" min="' + a + '" max="' + b + '" value="' + v + '" step="' + (pas || 1) + '"><span class="w-val" data-v="' + nom + '"></span></span>'; }
  function gliss(el, f) { el.addEventListener('input', function (e) { if (e.target.matches('[data-c]')) f(e.target.getAttribute('data-c'), +e.target.value); }); }

  /* ------------------------------------------------------------------ prisme : la lumière blanche se disperse
     dispersion très exagérée (loi de Cauchy) pour que l'éventail soit bien visible */
  /* un pinceau de lumière blanche est la superposition de pinceaux de toutes les couleurs, de même largeur : là où ils se recouvrent (mélange additif), on voit du blanc */
  function ruban(ctx, G, D, col) { ctx.fillStyle = col; ctx.beginPath(); G.concat(D.slice().reverse()).forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.closePath(); ctx.fill(); }
  /* dégradé d'opacité le long du trajet (points g : [x, y, écart entre les couleurs extrêmes]) : plus les couleurs sont écartées, moins elles se recouvrent, et plus chacune doit être opaque */
  function voile(ctx, a, b, ea, eb, l, w) { var g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); for (var i = 0; i <= 6; i++) g.addColorStop(i / 6, rvb(l, Math.min(.9, .031 + Math.abs(ea + (eb - ea) * i / 6) / (w * 101) * 1.15))); return g; }
  function radiations() { var L = [], l; for (l = 400; l <= 700; l += 3) L.push(l); return L; }
  /* calque : dessin préparé une seule fois hors écran, puis simplement recopié à chaque image (animation fluide même avec des dizaines de couleurs) */
  function calque(ctx, W, H, f) { var k = ctx.getTransform().a, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = Math.ceil(W * k); c.height = Math.ceil(H * k); x.scale(k, k); f(x); return { c: c, W: c.width / k, H: c.height / k }; }
  function pose(ctx, q) { ctx.drawImage(q.c, 0, 0, q.W, q.H); }
  /* inc : inclinaison du pinceau incident ; ex : abscisse de l'écran ; f : avancée de la lumière (0 à 1) ; o.w : largeur du pinceau, o.u : point d'entrée (0 : sommet, 1 : base), o.nor : tracer les normales, o.K : objet où garder les calques */
  function prisme(ctx, cx, cy, L, src, inc, ex, f, o) {
    var h = L * .866, w = o.w || 5, u = o.u || .4, A = [cx, cy - h * .6], B = [cx - L / 2, cy + h * .4], C = [cx + L / 2, cy + h * .4], P = [A, C, B], M = [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u], blanc = src === 0, K = o.K, front = (ex + 2) * clamp(f, 0, 1), F, d0;
    function bord(k, l, a) { var d = [Math.cos(a), -Math.sin(a)], S = [M[0] - d[0] * 420 - d[1] * k * w / 2, M[1] - d[1] * 420 + d[0] * k * w / 2], r = tracer(P, 1.44 + 33000 / (l * l), S, d); return [S, r.pts[1], r.q, [ex, r.q[1] + r.d[1] / r.d[0] * (ex - r.q[0])]]; }
    function deux(l, a) { var g = bord(-1, l, a), d = bord(1, l, a); return { l: l, a: g, b: d, q: [(g[2][0] + d[2][0]) / 2, (g[2][1] + d[2][1]) / 2], e: [ex, (g[3][1] + d[3][1]) / 2] }; }
    function contour() { ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(B[0], B[1]); ctx.closePath(); }
    /* droites suivies par les couleurs extrêmes : dans le prisme (issues de M), puis dehors (issues de leur point de concours) */
    function droites(V, R) { var p = function (a, b) { return (b[1] - a[1]) / (b[0] - a[0]); }, v = p(V.q, V.e), r = p(R.q, R.e), X = (R.q[1] - V.q[1] + v * V.q[0] - r * R.q[0]) / (v - r); return [[M, p(M, V.q), p(M, R.q)], [[X, V.q[1] + v * (X - V.q[0])], v, r]]; }
    function plus(a, b, z) { var D = Math.hypot(b[0] - a[0], b[1] - a[1]); return [b[0] + (b[0] - a[0]) / D * z, b[1] + (b[1] - a[1]) / D * z]; }   /* prolonge un peu le segment : ce qui dépasse est masqué par la face du prisme */
    if (blanc) {
      if (!K.F) {
        K.F = radiations().map(function (l) { return deux(l, inc); }); var Z = K.F[K.F.length - 1], N0 = K.F[0], ec = [Z.q[1] - N0.q[1], Z.e[1] - N0.e[1]]; K.D = droites(N0, Z);
        K.C = [[1, 2, 0, ec[0]], [2, 3, ec[0], ec[1]]].map(function (z) { return calque(ctx, ex + 20, cy + L * 1.4, function (x) { x.globalCompositeOperation = 'lighter'; K.F.forEach(function (k) { var i = z[0], j = z[1]; ruban(x, [plus(k.a[j], k.a[i], 7), plus(k.a[i], k.a[j], 7)], [plus(k.b[j], k.b[i], 7), plus(k.b[i], k.b[j], 7)], voile(x, k.a[i], k.a[j], z[2], z[3], k.l, w)); }); }); });
      }
      F = K.F;
    } else F = [deux(src, inc)];
    var I0 = deux(blanc ? 550 : src, inc), col = blanc ? '#fff' : rvb(src); d0 = [Math.cos(inc), -Math.sin(inc)];
    contour(); ctx.fillStyle = grad(ctx, B[0], A[1], C[0], C[1], ['rgba(190,225,255,.10)', 'rgba(150,200,255,.26)', 'rgba(190,225,255,.12)']); ctx.fill();
    if (o.nor) [[M, [-Math.cos(Math.PI / 6), -Math.sin(Math.PI / 6)]], [I0.q, [Math.cos(Math.PI / 6), -Math.sin(Math.PI / 6)]]].forEach(function (k) { var al = clamp((front - k[0][0]) / 60, 0, 1); if (al) tirets(ctx, k[0][0] - k[1][0] * 38, k[0][1] - k[1][1] * 38, k[0][0] + k[1][0] * 74, k[0][1] + k[1][1] * 74, 'rgba(255,255,255,' + .75 * al + ')', 1.8, [6, 6]); });
    ctx.save(); ctx.beginPath(); ctx.rect(-50, -50, front + 50, 2000); ctx.clip(); ruban(ctx, I0.a.slice(0, 2), I0.b.slice(0, 2), col);
    if (!blanc) ruban(ctx, I0.a.slice(1), I0.b.slice(1), col);
    else if (front > M[0]) droites(deux(400, inc), deux(700, inc)).forEach(function (n, i) {   /* recopie du calque, redressé pour suivre les droites actuelles */
      var r = K.D[i], a = (n[1] - n[2]) / (r[1] - r[2]), b = n[1] - a * r[1]; ctx.save(); if (i) { ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(A[0], -50); ctx.lineTo(3000, -50); ctx.lineTo(3000, 2000); ctx.lineTo(C[0], 2000); ctx.lineTo(C[0], C[1]); ctx.closePath(); } else contour(); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; ctx.transform(1, b, 0, a, n[0][0] - r[0][0], n[0][1] - a * r[0][1] - b * r[0][0]); pose(ctx, K.C[i]); ctx.restore();
    });
    ctx.restore(); ctx.strokeStyle = 'rgba(200,228,255,.6)'; ctx.lineWidth = 2; ctx.lineJoin = 'round'; contour(); ctx.stroke();
    var ta = clamp((front - M[0] + 62) / 14, 0, 1); if (ta) { ctx.save(); ctx.globalAlpha *= ta; pointe(ctx, M[0] - d0[0] * 62, M[1] - d0[1] * 62, -inc, col, w * 1.8 + 9); ctx.restore(); } return { M: M, F: F };
  }
  SonW.def('herolum', {
    build: function (el, I) { I.s.o = toile(el, 620, 235, 620); }, enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
    tick: function (el, I, t) { var s = I.s, ctx = s.o.ctx; s.u += horloge(s, t); ctx.clearRect(0, 0, 620, 235); ctx.save(); prisme(ctx, 270, 118, 150, 0, .55 + .05 * Math.sin(s.u * .5), 640, s.u / 2.4, { w: 4, u: .42, K: s.K || (s.K = {}) }); ctx.globalCompositeOperation = 'destination-in'; var g = ctx.createLinearGradient(0, 0, 620, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.18, '#000'); g.addColorStop(.75, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 620, 235); ctx.restore(); }
  });
  SonW.def('prisme', {   /* data-m="double" : montre les deux réfractions (partie Dispersion) */
    build: function (el, I) { var s = I.s; s.d = el.getAttribute('data-m') === 'double'; el.innerHTML = corps(['<span class="w-lab">source :</span>' + btn('lumière blanche', '', 'data-l="0"') + btn('laser rouge', '', 'data-l="650"') + btn('laser vert', '', 'data-l="532"')]); s.o = toile($('.mw-cv', el), 880, 400, 880); clics(el, function (b, A) { s.l = +A('data-l'); s.u = 0; choisir(el, 'data-l', s.l); }); },
    enter: function (el, I) { I.s.tp = null; I.s.u = 0; I.s.l = 0; I.s.vus = {}; choisir(el, 'data-l', 0); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, xe = 744, y0 = 46, pas = 28, g = 0, r; s.u += horloge(s, t); ctx.clearRect(0, 0, 880, 400); cadreRond(s.o, function () {
        ctx.fillStyle = grad(ctx, 0, 340, 0, 400, ['#262d4d', '#141832']); ctx.fillRect(0, 350, 880, 50); ctx.fillStyle = 'rgba(0,0,0,.45)'; ell(ctx, 330, 353, 122, 8); ctx.fill();
        ctx.fillStyle = grad(ctx, 300, 0, 360, 0, ['#39415f', '#8b97bd', '#39415f']); rr(ctx, 312, 250, 36, 98, 3); ctx.fill(); rr(ctx, 262, 343, 136, 9, 4); ctx.fill(); rr(ctx, 232, 245, 196, 9, 4); ctx.fill();
        r = prisme(ctx, 330, 181, 185, s.l, .61, xe, s.u / 2.8, { w: 5, u: .32, nor: s.d, K: s.K || (s.K = {}) });
        /* écran gradué, vu par la tranche */
        ctx.fillStyle = 'rgba(0,0,0,.4)'; ell(ctx, xe + 8, 353, 30, 5); ctx.fill(); ctx.fillStyle = grad(ctx, xe, 0, xe + 14, 0, ['#f4f6ff', '#b9c2de']); ctx.fillRect(xe, 26, 12, 326);
        for (var k = 0; k <= 20; k++) { ctx.fillStyle = 'rgba(225,232,255,' + (k % 2 ? .45 : .85) + ')'; ctx.fillRect(xe + 14, y0 + k * pas / 2 - .8, k % 2 ? 7 : 13, 1.6); if (k % 2 === 0) txt(ctx, String(k / 2), xe + 41, y0 + k * pas / 2 + 1, { size: 16, col: SLATE, poids: 500 }); }
        if (s.l && s.u > 2.8) s.vus[s.l] = r.F[0].e[1];
        for (var l in s.vus) { var c = rvb(+l), y = s.vus[l]; pointe(ctx, xe + 62, y, Math.PI, c, 20); txt(ctx, +l > 600 ? 'rouge' : 'vert', xe + 72, y, { size: 15, col: +l > 600 ? '#ff8f80' : '#7dff5a', align: 'left' }); }
        if (s.u > 2.75) { ctx.save(); ctx.globalAlpha = clamp((s.u - 2.75) / .3, 0, 1); ctx.beginPath(); ctx.rect(xe, 0, 12, 400); ctx.clip(); if (s.l) nuage(ctx, xe, r.F[0].e[1], 16, .9, rgb(s.l)); r.F.forEach(function (q) { ctx.fillStyle = rvb(q.l, .95); ctx.fillRect(xe, q.e[1] - 3, 12, 6); }); ctx.restore(); }
        g = (r.F[0].e[1] - y0) / pas; txt(ctx, 'écran gradué', xe + 8, 377, { size: 17, col: SLATE }); txt(ctx, 'prisme en verre', 330, 377, { size: 17, col: SLATE });
      });
      message(el, s, s.l ? 'Le laser est dévié, mais pas décomposé : il n’a qu’une radiation (' + s.l + ' nm).<br>Le <b>' + (s.l > 600 ? 'rouge' : 'vert') + '</b> arrive à la graduation <b>' + fmt(g, 1) + '</b>' + (s.vus[650] && s.vus[532] ? ' : le vert est plus dévié que le rouge.' : '.') : s.d ? 'À chaque réfraction, le violet est plus dévié que le rouge.<br>Les écarts <b>s’ajoutent</b> et le spectre apparaît (dispersion exagérée ici).' : 'Les couleurs se séparent <b>dès l’entrée</b> dans le prisme, puis s’écartent encore à la sortie.<br>Le violet est le plus dévié, le rouge le moins (écart exagéré ici).');
    }
  });

  /* ------------------------------------------------------------------ la goutte d'eau : réfraction, réflexion interne, réfraction */
  SonW.def('goutte', {
    build: function (el, I) { var s = I.s; el.innerHTML = corps([btn('Rejouer', 'main')]); s.o = toile($('.mw-cv', el), 900, 440, 900); clics(el, function () { s.u = 0; }); }, enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, cx = 560, cy = 150, R = 124, w = 5, u; s.u += horloge(s, t); u = s.u;
      if (!s.F) s.F = radiations().map(function (l) {   /* trajet d'un rayon de chaque couleur, tracé ensuite avec la largeur du pinceau */
        var n = 1.262 + 15000 / (l * l), y = -.82 * R, p = [-Math.sqrt(R * R - y * y), y], N = [p[0] / R, p[1] / R], d = refr([1, 0], N, 1 / n), T = [[-600, y], p], q, c; for (var i = 0; i < 2; i++) { c = -2 * (p[0] * d[0] + p[1] * d[1]); p = [p[0] + c * d[0], p[1] + c * d[1]]; T.push(p); N = [p[0] / R, p[1] / R]; if (!i) { c = 2 * (d[0] * N[0] + d[1] * N[1]); d = [d[0] - c * N[0], d[1] - c * N[1]]; } } q = refr(d, [-N[0], -N[1]], n); T.push([p[0] + q[0] * 420, p[1] + q[1] * 420]); return { l: l, T: T };
      });
      var T0 = [0, 1.8, 4.3, 6.8, 9], A = [0, 1, 2, 3].map(function (i) { return clamp((u - T0[i]) / (T0[i + 1] - T0[i]), 0, 1); });   /* la lumière avance sans s'arrêter */
      ctx.clearRect(0, 0, 900, 440); cadreRond(s.o, function () {
        ctx.fillStyle = grad(ctx, 0, 0, 0, 440, ['#1c2748', '#0c1228']); ctx.fillRect(0, 0, 900, 440);
        var g = ctx.createRadialGradient(cx - 50, cy - 60, 20, cx, cy, R); g.addColorStop(0, 'rgba(120,200,255,.20)'); g.addColorStop(.75, 'rgba(60,140,225,.30)'); g.addColorStop(1, 'rgba(130,205,255,.55)'); ctx.fillStyle = g; disque(ctx, cx, cy, R); ctx.fill(); ctx.strokeStyle = 'rgba(200,235,255,.8)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, R - 17, .25, .75); ctx.stroke();
        if (!s.C) { var V = s.F[s.F.length - 1].T, U = s.F[0].T, ec = U.map(function (p, i) { if (!i) return 0; var q = V[i], d = i === 1 ? [1, 0] : [U[i][0] - U[i - 1][0], U[i][1] - U[i - 1][1]], L = Math.hypot(d[0], d[1]); return ((q[0] - p[0]) * d[1] - (q[1] - p[1]) * d[0]) / L; });
          s.C = [0, 1, 2, 3].map(function (i) { return calque(ctx, 900, 440, function (x) { x.translate(cx, cy); x.globalCompositeOperation = 'lighter'; x.lineWidth = w; s.F.forEach(function (k) { var a = k.T[i], b = k.T[i + 1]; x.strokeStyle = voile(x, a, b, i === 2 ? -ec[2] : ec[i], ec[i + 1], k.l, w); seg(x, a[0], a[1], b[0], b[1]); }); }); }); }
        var m = s.F[s.F.length >> 1].T; s.C.forEach(function (q, i) { if (!A[i]) return; ctx.save(); if (A[i] < 1) { var a = m[i], b = m[i + 1], g = Math.atan2(b[1] - a[1], b[0] - a[0]), l = i === 3 ? 260 : Math.hypot(b[0] - a[0], b[1] - a[1]); ctx.translate(cx + a[0], cy + a[1]); ctx.rotate(g); ctx.beginPath(); ctx.rect(-40, -900, 40 + l * A[i] , 1800); ctx.clip(); ctx.rotate(-g); ctx.translate(-cx - a[0], -cy - a[1]); } ctx.globalCompositeOperation = 'lighter'; pose(ctx, q); ctx.restore(); });
         if (A[0] >= 1) pointe(ctx, cx - 330, cy + m[0][1], 0, '#fff', 19); txt(ctx, 'lumière du Soleil', 112, cy + m[0][1] - 26, { size: 19, col: SLATE }); txt(ctx, 'goutte d’eau', cx + R + 24, cy + 74, { size: 18, col: SLATE, align: 'left' });
        [[1, -20, -22, T0[1]], [2, 30, -6, T0[2]], [3, 30, 18, T0[3]]].forEach(function (k) { if (u < k[3]) return; var p = m[k[0]], x = cx + p[0] + k[1], y = cy + p[1] + k[2], a = clamp((u - k[3]) / .4, 0, 1); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#ffd932'; disque(ctx, x, y, 14); ctx.fill(); txt(ctx, String(k[0]), x, y + 1, { size: 18, poids: 800, col: '#10142a' }); ctx.restore(); });
      });
      message(el, s, u < T0[1] ? 'Un pinceau de lumière blanche arrive sur une goutte d’eau…' : u < T0[2] ? '<b>1.</b> Réfraction à l’entrée : les couleurs commencent à se séparer.' : u < T0[3] ? '<b>2.</b> Réflexion interne au fond de la goutte<br>(une partie de la lumière seulement : le reste ressort, non représenté).' : '<b>3.</b> Réfraction à la sortie : les couleurs s’écartent encore.<br>C’est ainsi que naît un <b>arc-en-ciel</b> (dispersion exagérée ici).');
    }
  });

  /* ------------------------------------------------------------------ rendre visible un faisceau laser */
  SonW.def('faisceau', {
    build: function (el, I) { var s = I.s, H = hasard(5), i; el.innerHTML = corps(['<span class="w-lab">dans la pièce :</span>' + btn('air pur', '', 'data-m="pur"') + btn('poussière', '', 'data-m="pous"') + btn('brume', '', 'data-m="brume"')]); s.o = toile($('.mw-cv', el), 880, 340, 880); s.P = []; for (i = 0; i < 420; i++) s.P.push([H(), i < 60 ? .43 + H() * .07 : H(), H() * 6.28, .4 + H() * .6]); clics(el, function (b, A) { s.m = A('data-m'); choisir(el, 'data-m', s.m); }); },
    enter: function (el, I) { I.s.tp = null; I.s.m = 'pur'; I.s.d = 0; choisir(el, 'data-m', 'pur'); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), c = { pur: 0, pous: .3, brume: 1 }[s.m], sol = 292, yl = 150, x0 = 132, x1 = 806; s.d += (c - s.d) * Math.min(1, dt * 1.6);
      ctx.clearRect(0, 0, 880, 340); cadreRond(s.o, function () {
        ctx.fillStyle = grad(ctx, 0, 0, 0, sol, ['#0b0f22', '#161c38']); ctx.fillRect(0, 0, 880, sol); ctx.fillStyle = grad(ctx, 0, sol, 0, 340, ['#3a3040', '#17131f']); ctx.fillRect(0, sol, 880, 48); ctx.strokeStyle = 'rgba(255,255,255,.06)'; for (var k = -9; k < 10; k++) seg(ctx, 440 + k * 60, sol, 440 + k * 120, 340);
        ctx.fillStyle = grad(ctx, x1, 0, 880, 0, ['#59627f', '#333a55']); ctx.fillRect(x1, 0, 80, sol);
        var br = clamp((s.d - .35) / .65, 0, 1); if (br > 0) { var g = ctx.createLinearGradient(0, yl - 15, 0, yl + 15); g.addColorStop(0, 'rgba(255,70,70,0)'); g.addColorStop(.5, 'rgba(255,130,130,' + .8 * br + ')'); g.addColorStop(1, 'rgba(255,70,70,0)'); ctx.fillStyle = g; ctx.fillRect(x0, yl - 15, x1 - x0, 30); ctx.fillStyle = 'rgba(200,215,245,' + .07 * br + ')'; ctx.fillRect(0, 0, x1, sol); }
        s.P.forEach(function (p, i) { var a = clamp(s.d * 420 / 1.0 - i * (s.d < .35 ? 1 : 1), 0, 1); if (!a) return; var x = ((p[0] + t * .006 * p[3]) % 1) * x1, y = ((p[1] + Math.sin(t * .4 + p[2]) * .013 + 1) % 1) * sol, e = Math.abs(y - yl); if (e < 5 && x > x0) nuage(ctx, x, y, 9, a, '255,190,190'); else { ctx.fillStyle = 'rgba(205,218,245,' + .2 * a + ')'; disque(ctx, x, y, 1.3); ctx.fill(); } });
        nuage(ctx, x1, yl, 34, .75, '255,60,60'); nuage(ctx, x1, yl, 13, 1);
        ctx.fillStyle = 'rgba(0,0,0,.4)'; ell(ctx, 76, sol + 3, 46, 6); ctx.fill(); ctx.fillStyle = '#4b5573'; rr(ctx, 70, yl + 8, 12, sol - yl - 8, 3); ctx.fill(); rr(ctx, 46, sol - 7, 60, 8, 4); ctx.fill(); laser(ctx, x0, yl, 0, '#ff4a4a'); txt(ctx, 'laser', 80, yl - 34, { size: 18, col: SLATE }); txt(ctx, 'mur', 843, 32, { size: 18, col: SLATE });
      });
      message(el, s, { pur: 'On ne voit que le point rouge sur le mur.<br>La lumière file droit : elle ne vient pas vers l’œil.', pous: 'Chaque grain de poussière éclairé <b>diffuse</b> la lumière dans toutes les directions,<br>et donc un peu vers l’œil.', brume: 'Les gouttelettes d’eau diffusent la lumière tout le long du trajet.<br>On voit les gouttelettes éclairées, bien <b>alignées</b>.' }[s.m]);
    }
  });

  /* ------------------------------------------------------------------ la course de la lumière */
  SonW.def('course', {
    build: function (el, I) { var s = I.s, H = hasard(3), i; el.innerHTML = corps([btn('Relancer', 'go', 'data-a="go"')]); s.o = toile($('.mw-cv', el), 900, 400, 900); s.H = []; for (i = 0; i < 90; i++) s.H.push([H(), H(), H()]); clics(el, function () { s.u = 0; }); },
    enter: function (el, I) { I.s.tp = null; I.s.u = -5; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, V = [['vide', 299792], ['air', 299702], ['eau', 225000], ['verre', 200000]], x0 = 96, x1 = 712; s.u += horloge(s, t); if (s.u > 13) s.u = 0; var fin = 0;
      ctx.clearRect(0, 0, 900, 400); cadreRond(s.o, function () {
        V.forEach(function (m, k) {
          var y = 12 + k * 96, h = 84, i, q; ctx.save(); rr(ctx, x0, y, x1 - x0, h, 12); ctx.clip();
          if (k === 0) { ctx.fillStyle = '#02030a'; ctx.fillRect(x0, y, 700, h); s.H.forEach(function (p) { ctx.fillStyle = 'rgba(255,255,255,' + (.25 + .5 * p[2] * (.6 + .4 * Math.sin(t * 2 + p[0] * 40))) + ')'; disque(ctx, x0 + p[0] * (x1 - x0), y + p[1] * h, .6 + p[2]); ctx.fill(); }); }
          if (k === 1) { ctx.fillStyle = grad(ctx, 0, y, 0, y + h, ['#2c62ae', '#6ba1d8']); ctx.fillRect(x0, y, 700, h); for (i = 0; i < 7; i++) { q = x0 + ((s.H[i][0] + t * .004) % 1) * 760 - 70; for (var j = 0; j < 4; j++) nuage(ctx, q + j * 17, y + 14 + s.H[i][1] * 56 + 4 * Math.sin(j * 2), 19, .3); } }
          if (k === 2) { ctx.fillStyle = grad(ctx, 0, y, 0, y + h, ['#1c78b8', '#0b3f7c']); ctx.fillRect(x0, y, 700, h); ctx.strokeStyle = 'rgba(190,235,255,.2)'; ctx.lineWidth = 2; for (i = 0; i < 4; i++) { ctx.beginPath(); for (q = 0; q <= 620; q += 12) ctx[q ? 'lineTo' : 'moveTo'](x0 + q, y + 13 + i * 20 + 3.5 * Math.sin(q / 30 + i * 2 + t)); ctx.stroke(); } for (i = 0; i < 14; i++) { ctx.strokeStyle = 'rgba(220,245,255,.4)'; ctx.lineWidth = 1.2; disque(ctx, x0 + s.H[i][0] * 616, y + h - ((s.H[i][1] + t * .09) % 1) * h, 2 + 2.5 * s.H[i][2]); ctx.stroke(); } }
          if (k === 3) { ctx.fillStyle = grad(ctx, 0, y, 0, y + h, ['#5f8f97', '#2c5660']); ctx.fillRect(x0, y, 700, h); for (i = 0; i < 7; i++) { ctx.fillStyle = 'rgba(255,255,255,' + (.05 + .06 * s.H[i][2]) + ')'; ctx.beginPath(); q = x0 - 30 + i * 102 + 40 * s.H[i][0]; ctx.moveTo(q, y + h); ctx.lineTo(q + 18 + 24 * s.H[i][1], y + h); ctx.lineTo(q + 78 + 24 * s.H[i][1], y); ctx.lineTo(q + 60, y); ctx.fill(); } }
          var d = clamp(s.u * m[1] / 299792 / 6, 0, 1), xp = x0 + d * (x1 - x0), yc = y + h / 2; if (d > 0) { ctx.fillStyle = grad(ctx, xp - 190, 0, xp, 0, ['rgba(255,240,130,0)', 'rgba(255,246,170,.95)']); rr(ctx, xp - 190, yc - 5, 190, 10, 5); ctx.fill(); if (d < 1) { nuage(ctx, xp, yc, 26, .7, '255,240,140'); nuage(ctx, xp, yc, 10, 1); } } if (d >= 1) { fin++; nuage(ctx, x1, yc, 44, clamp(1 - (s.u - 6 * 299792 / m[1]) / 1.5, 0, 1), '255,240,140'); }
          ctx.restore(); txt(ctx, m[0], 82, yc, { size: 23, poids: 700, align: 'right' }); txt(ctx, fmt(m[1]) + '\u00a0km/s', 728, yc, { size: 21, poids: 700, col: LUM, align: 'left' });
        });
      });
      message(el, s, s.u < 0 ? 'Quatre éclairs de lumière vont partir en même temps.<br>Lequel arrivera le premier ?' : fin < 4 ? 'C’est parti ! (ici, la lumière est énormément ralentie)' : 'Vide et air sont presque à égalité.<br>La lumière est plus lente dans l’eau, et encore plus dans le verre.');
    }
  });

  /* ------------------------------------------------------------------ spectre de la lumière blanche */
  SonW.def('spectre', {
    build: function (el, I) { var s = I.s; el.innerHTML = corps([curseur('l', 'longueur d’onde', 380, 780, 550)]); s.o = toile($('.mw-cv', el), 900, 270, 900); s.l = 550; gliss(el, function (n, v) { s.l = v; s.main = true; }); },
    enter: function (el, I) { I.s.tp = null; I.s.main = false; I.s.u = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx; s.u += horloge(s, t); if (!s.main) { s.l = Math.round(580 - 160 * Math.cos(s.u * .35)); $('[data-c]', el).value = s.l; } $('[data-v]', el).textContent = s.l + '\u00a0nm'; ctx.clearRect(0, 0, 900, 270);
      var X = bande(ctx, 40, 40, 820, 96, 380, 800, 'continu'); axeNm(ctx, X, 136, 380, 800); var x = X(s.l); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; seg(ctx, x, 32, x, 144); pointe(ctx, x, 27, Math.PI / 2, '#fff', 15);
      nuage(ctx, 450, 217, 86, .55, rgb(s.l).join(',')); ctx.fillStyle = rvb(s.l); rr(ctx, 385, 192, 130, 50, 14); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.5; ctx.stroke(); txt(ctx, 'ultraviolet', 40, 18, { size: 17, col: '#b9a2ff', align: 'left' }); txt(ctx, 'infrarouge', 860, 18, { size: 17, col: '#ff9a8c', align: 'right' });
      message(el, s, 'Une radiation de ' + s.l + ' nm est perçue comme <b>' + nomCouleur(s.l) + '</b>.<br>À chaque longueur d’onde correspond une couleur du spectre.');
    }
  });

  /* ------------------------------------------------------------------ les trois types de spectres (3 fragments .cpt) */
  SonW.def('types', {
    build: function (el, I) { el.innerHTML = corps([], { sansMsg: true }); I.s.o = toile($('.mw-cv', el), 900, 510, 900); }, enter: function (el, I) { I.s.tp = null; I.s.p = [0, 0, 0]; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), n = etape(el); s.p = s.p.map(function (p, k) { return n > k ? Math.min(1, p + dt / 2.4) : 0; });
      function chaud(x, y) { nuage(ctx, x, y, 66 + 4 * Math.sin(t * 3), .5, '255,170,60'); boule(ctx, x, y, 29, '#fffbe0', '#ffc247', '#f07a1c'); }
      function gaz(x, y, on) { for (var i = 0; i < 9; i++) nuage(ctx, x + 30 * Math.cos(i * 2.4 + t * .15) * (i % 3) / 2, y + 17 * Math.sin(i * 1.7 + t * .2), 28, on ? .26 : .17, on ? '190,140,255' : '140,190,255'); if (on && Math.sin(t * 17) + Math.sin(t * 7.3) > -.4) { ctx.strokeStyle = 'rgba(245,235,255,.95)'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 6, y - 38); for (var j = 1; j < 6; j++) ctx.lineTo(x + 11 * Math.sin(j * 9.7 + Math.floor(t * 12) * 1.9), y - 38 + j * 15); ctx.stroke(); } }
      ctx.clearRect(0, 0, 900, 510); [['continu', 'spectre continu'], ['emission', 'spectre de raies d’émission'], ['absorption', 'spectre de raies d’absorption']].forEach(function (T, k) {
        var a = lisse(s.p[k] * 3), y = 62 + k * 170, f = clamp(s.p[k] * 1.4 - .4, 0, 1), bx = 500, bw = 370, by = y + 22; if (!a) return; ctx.save(); ctx.globalAlpha = a; if (k) { ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(30, k * 170, 840, 1); }
        var g = k === 2 ? 208 : 92, col = k === 1 ? '#d9b8ff' : '#fff'; if (k !== 1) rayon(ctx, [[k ? 88 : 122, y], [k ? 170 : 332, y]], '#fff', { w: 4, net: true }); if (k) rayon(ctx, [[k === 2 ? 246 : 132, y], [332, y]], col, { w: 4, net: true });
        if (k !== 1) chaud(k ? 58 : 92, y); if (k) gaz(g, y, k === 1);
        ctx.save(); ctx.beginPath(); ctx.rect(0, k * 170, 331 + (bx + bw + 3 - 331) * f, 170); ctx.clip(); var X = function (l) { return bx + (l - 380) / 370 * bw; }, l; ctx.fillStyle = 'rgba(160,205,255,.35)'; ctx.beginPath(); ctx.moveTo(350, y - 34); ctx.lineTo(384, y + 26); ctx.lineTo(316, y + 26); ctx.closePath(); ctx.fill(); s.E = s.E || []; if (!s.E[k]) s.E[k] = calque(ctx, 900, 510, function (z) { z.globalCompositeOperation = 'lighter'; function eventail(a, b, c) { ruban(z, [[331, y - 2], [368, y - 1], [b, by]], [[331, y + 2], [370, y + 3], [a, by]], c); }   function vo(l) { var g = z.createLinearGradient(368, y, X(l), by); g.addColorStop(0, rvb(l, .07)); g.addColorStop(1, rvb(l, .9)); return g; }   /* même largeur que le pinceau incident au départ, puis les couleurs s'écartent */
        if (k !== 1) for (l = 400; l < 700; l += 5) { if (k === 2 && RAIES.H.some(function (r) { return Math.abs(r[0] - l - 2.5) <= 2.5; })) continue; eventail(X(l), X(l + 5), vo(l + 2.5)); } else RAIES.H.forEach(function (r) { eventail(X(r[0]) - 2, X(r[0]) + 2, rvb(r[0])); }); }); ctx.globalCompositeOperation = 'lighter'; pose(ctx, s.E[k]); ctx.globalCompositeOperation = 'source-over'; bande(ctx, bx, by, bw, 46, 380, 750, T[0], RAIES.H); ctx.restore();
        ctx.strokeStyle = 'rgba(205,230,255,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(350, y - 34); ctx.lineTo(384, y + 26); ctx.lineTo(316, y + 26); ctx.closePath(); ctx.stroke();
        txt(ctx, T[1], bx + bw / 2, by + 66, { size: 20, poids: 700 }); if (k !== 1) txt(ctx, 'corps chaud', k ? 62 : 92, y + 56, { size: 18, col: '#ffc56b' }); if (k) txt(ctx, k === 1 ? 'gaz et décharge électrique' : 'gaz froid', k === 1 ? 124 : g, y + 56, { size: 18, col: k === 1 ? '#d0a8ff' : '#9cc6ff' }); ctx.restore();
      });
    }
  });

  /* ------------------------------------------------------------------ spectres d'émission et d'absorption de quelques éléments */
  SonW.def('elements', {
    build: function (el, I) { var s = I.s, E = { Li: 'lithium', O: 'oxygène', H: 'hydrogène', He: 'hélium', Na: 'sodium', Hg: 'mercure', Ne: 'néon' }; s.E = E; el.innerHTML = corps([Object.keys(E).map(function (k) { return btn(E[k], '', 'data-e="' + k + '"'); }).join('')]); s.o = toile($('.mw-cv', el), 900, 330, 900); clics(el, function (b, A) { s.e = A('data-e'); s.u = 0; choisir(el, 'data-e', s.e); }); },
    enter: function (el, I) { I.s.tp = null; I.s.e = 'Li'; I.s.u = 0; choisir(el, 'data-e', 'Li'); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, R = RAIES[s.e], n = s.E[s.e], X; s.u += horloge(s, t); ctx.clearRect(0, 0, 900, 330); txt(ctx, 'spectre d’émission', 40, 24, { size: 19, align: 'left' }); X = bande(ctx, 40, 44, 820, 84, 380, 750, 'emission', R); txt(ctx, 'spectre d’absorption', 40, 172, { size: 19, align: 'left' }); bande(ctx, 40, 192, 820, 84, 380, 750, 'absorption', R); axeNm(ctx, X, 276, 380, 750);
      var f = lisse((s.u - 1) / 1.4); if (f > 0) R.forEach(function (r) { if (r[1] < .3) return; tirets(ctx, X(r[0]), 130, X(r[0]), 130 + 60 * f, 'rgba(255,255,255,.55)', 1.5, [4, 5]); });
      message(el, s, 'Émission et absorption ' + (/^[hoaé]/.test(n) ? 'de l’' : 'du ') + n + ' : les raies sont aux <b>mêmes longueurs d’onde</b>.' + (s.e === 'Na' ? '<br>La raie jaune, vers 589 nm, domine largement.' : s.e === 'Ne' ? '<br>Ses nombreuses raies rouges et orangées colorent les enseignes au néon.' : ''));
    }
  });

  /* ------------------------------------------------------------------ surface de séparation entre deux milieux
     data-m : rayons (3 fragments .cpt), normale, angles (3 .cpt), reflexion, refraction, critique */
  var MIL = { air: ['air', 1, ['rgba(70,96,170,.16)', 'rgba(120,150,225,.24)']], eau: ['eau', 1.33, ['rgba(60,155,235,.62)', 'rgba(14,52,118,.6)']], verre: ['verre', 1.5, ['rgba(70,190,180,.5)', 'rgba(18,78,86,.6)']], diamant: ['diamant', 2.42, ['rgba(175,150,245,.5)', 'rgba(70,50,130,.6)']] };
  function milieu(ctx, m, W, y, h, haut, t) {   /* y : surface ; h : épaisseur dessinée */
    var a = haut ? y - h : y, i, x, H = hasard(8); ctx.save(); ctx.beginPath(); ctx.rect(0, a, W, h); ctx.clip(); ctx.fillStyle = grad(ctx, 0, y, 0, haut ? y - h : y + h, m[2]); ctx.fillRect(0, a, W, h);
    if (m[0] === 'eau') { ctx.strokeStyle = 'rgba(200,238,255,.13)'; ctx.lineWidth = 2; for (i = 0; i < 6; i++) { ctx.beginPath(); for (x = 0; x <= W; x += 14) ctx.lineTo(x, a + (i + .5) * h / 6 + 3 * Math.sin(x / 30 + i * 2.1 + t)); ctx.stroke(); } }
    if (m[0] === 'verre') for (i = 0; i < 9; i++) { x = -h * .5 + (i + .7 * H()) * W / 8; var e = 10 + 26 * H(); ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.beginPath(); ctx.moveTo(x, a + h); ctx.lineTo(x + e, a + h); ctx.lineTo(x + e + h * .6, a); ctx.lineTo(x + h * .6, a); ctx.fill(); }
    if (m[0] === 'diamant') for (i = 0; i < 26; i++) { x = H() * W; var q = a + H() * h, r = (3 + 6 * H()) * (.5 + .5 * Math.sin(t * 2 + i * 2.3)); ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 1.3; seg(ctx, x - r, q, x + r, q); seg(ctx, x, q - r, x, q + r); }
    ctx.restore();
  }
  function reflechie(n1, n2, a, b) { var c = Math.cos(a), d = Math.cos(b), p = (n1 * c - n2 * d) / (n1 * c + n2 * d), q = (n1 * d - n2 * c) / (n1 * d + n2 * c); return (p * p + q * q) / 2; }   /* part de lumière réfléchie */
  SonW.def('dioptre', {
    build: function (el, I) {
      var s = I.s, m = s.m = el.getAttribute('data-m'), G = m === 'refraction' || m === 'critique' || m === 'reflexion', bt = function (g, L) { return L.map(function (k) { return btn(k, '', 'data-' + g + '="' + k + '"'); }).join(''); }; s.W = G ? 900 : +(el.getAttribute('data-l') || 460); s.H = G ? 376 : 440; s.m1 = 'air'; s.m2 = 'eau'; s.i = 40; s.G = G;
      el.innerHTML = corps(!G ? [] : [m === 'critique' ? '<span class="fin">' + btn('− 0,1°', '', 'data-d="-1"') + curseur('i', 'angle incident', 0, 85, 25, .1) + btn('+ 0,1°', '', 'data-d="1"') + '</span>' : curseur('i', 'angle incident', 0, 85, 40)].concat(m === 'refraction' ? ['<span class="w-lab">milieu 1 :</span>' + bt('a', ['air', 'eau', 'verre', 'diamant']), '<span class="w-lab">milieu 2 :</span>' + bt('b', ['air', 'eau', 'verre', 'diamant'])] : m === 'critique' ? ['<span class="w-lab">interface :</span>' + btn('eau ↔ air', '', 'data-a="eau"') + btn('verre ↔ air', '', 'data-a="verre"') + btn('diamant ↔ air', '', 'data-a="diamant"')] : []), { sansMsg: !G });
      s.o = toile($('.mw-cv', el), s.W, s.H, s.W); gliss(el, function (n, v) { s.i = v; }); s.pas = function (d) { s.i = clamp(Math.round(s.i * 10 + d) / 10, 0, 85); $('[data-c]', el).value = s.i; }; $$('[data-d]', el).forEach(function (b) { b.addEventListener('pointerdown', function () { s.d = +b.getAttribute('data-d'); s.td = 0; }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (e) { b.addEventListener(e, function () { s.d = 0; }); }); });   /* appui long : l'angle défile */
      clics(el, function (b, A) { if (A('data-d')) return s.pas(+A('data-d')); if (A('data-a')) s.m1 = A('data-a'); if (A('data-b')) s.m2 = A('data-b'); s.maj(); }); s.maj = function () { choisir(el, 'data-a', s.m1); choisir(el, 'data-b', s.m2); };
    },
    enter: function (el, I) { var s = I.s; s.tp = null; s.u = 0; s.p = s.m === 'normale' ? [1, 0, 0, 0] : s.m === 'angles' ? [1, 1, 1, 1] : [0, 0, 0, 0]; s.q = [0, 0, 0]; s.i = s.m === 'critique' ? 25 : 40; s.m1 = s.m === 'critique' ? 'eau' : 'air'; s.m2 = s.m === 'critique' ? 'air' : 'eau'; var c = $('[data-c]', el); if (c) c.value = s.i; s.maj(); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), W = s.W, H = s.H, m = s.m, A = MIL[s.m1], B = MIL[s.m2], x = W / 2, y = H / 2, L = s.G ? 158 : 184, i1 = rad(s.i), q = A[1] * Math.sin(i1) / B[1], tot = q > 1.0000001, i2 = tot ? 0 : Math.asin(Math.min(1, q)), R = tot ? 1 : reflechie(A[1], B[1], i1, i2), sg = m === 'critique' ? 1 : -1, n = etape(el); if (s.d) { s.td += dt; if (s.td > .45) { s.td -= .07; s.pas(s.d); } }
      var but = m === 'rayons' ? [n > 0, n > 1, n > 2, 0] : m === 'normale' ? [1, 0, 0, 1] : m === 'angles' ? [1, 1, 1, 1] : m === 'reflexion' ? [1, 1, 0, 1] : [1, 1, 1, 1]; s.p = s.p.map(function (p, k) { var prec = k === 0 || k === 3 || s.p[0] >= 1; return but[k] ? (m === 'normale' && k === 3 ? clamp(((s.u += dt) - 1) / 1.8, 0, 1) : prec ? Math.min(1, p + dt / .8) : p) : 0; }); var pareil = s.G && m !== 'reflexion' && A[1] === B[1];
      ctx.clearRect(0, 0, W, H); cadreRond(s.o, function () {
        milieu(ctx, sg < 0 ? A : B, W, y, y, true, t); milieu(ctx, sg < 0 ? B : A, W, y, H - y, false, t); ctx.strokeStyle = 'rgba(225,240,255,.8)'; ctx.lineWidth = 2; if (!pareil) seg(ctx, 0, y, W, y);
        if (s.G) { var N1 = 'milieu 1 : ' + A[0], N2 = 'milieu 2 : ' + B[0], ha = sg < 0; if (m !== 'reflexion') { txt(ctx, ha ? N1 : N2, 20, 26, { size: 18, align: 'left', col: SLATE }); txt(ctx, (ha ? 'n₁ = ' + fmt(A[1], 2) : 'n₂ = ' + fmt(B[1], 2)), 20, 52, { size: 20, align: 'left', poids: 800, col: ha ? INC : RFR }); txt(ctx, ha ? N2 : N1, 20, H - 52, { size: 18, align: 'left', col: SLATE }); txt(ctx, ha ? 'n₂ = ' + fmt(B[1], 2) : 'n₁ = ' + fmt(A[1], 2), 20, H - 26, { size: 20, align: 'left', poids: 800, col: ha ? RFR : INC }); } else { txt(ctx, 'air', 20, 26, { size: 18, align: 'left', col: SLATE }); txt(ctx, 'eau', 20, H - 26, { size: 18, align: 'left', col: SLATE }); } }
        if (s.p[3]) { var pn = m === 'normale' ? s.p[3] : 1; ctx.save(); ctx.globalAlpha = m === 'normale' ? 1 : s.p[3]; tirets(ctx, x, 8, x, 8 + (H - 16) * lisse(pn / .7), 'rgba(255,255,255,.85)', 2); ctx.save(); ctx.translate(x + (sg < 0 || s.i > 12 ? 13 : 13), sg < 0 ? H - 42 : 42); ctx.rotate(-Math.PI / 2); txt(ctx, 'normale'.slice(0, Math.floor(clamp((pn - .7) / .3, 0, 1) * 7 + .01)), -31, 0, { size: 17, col: '#fff', align: 'left' }); ctx.restore(); ctx.restore(); }
        var P = [x - L * Math.sin(i1), y + sg * L * Math.cos(i1)], Q = [x + L * Math.sin(i1), P[1]], T = [x + L * Math.sin(i2), y - sg * L * Math.cos(i2)], I0 = [x, y], up = -Math.PI / 2 * -sg, dn = -up;
        var na = m === 'angles' ? [n > 0, n > 1, n > 2] : m === 'rayons' || m === 'normale' ? [0, 0, 0] : [1, 1, m !== 'reflexion' && !tot]; s.q = (s.q || [0, 0, 0]).map(function (v, k) { return clamp(v + (na[k] ? dt : -dt) / (m === 'angles' ? .9 : .4), 0, 1); }); var ouv = function (k) { return m === 'angles' ? lisse(s.q[k]) : 1; }, nom = function (k, a) { return s.q[k] >= 1 || m !== 'angles' ? a : ''; }, vu = function (k) { return m === 'angles' ? +(s.q[k] > 0) : s.q[k]; };
        secteur(ctx, x, y, 58, up, up + sg * i1 * ouv(0), INC, nom(0, 'i₁'), vu(0) * (s.p[0] >= 1)); if (!pareil) secteur(ctx, x, y, 58, up, up - sg * i1 * ouv(1), REF, nom(1, 'r'), vu(1) * (s.p[1] >= 1)); if (!tot) secteur(ctx, x, y, 66, dn, dn + sg * i2 * ouv(2), RFR, nom(2, 'i₂'), vu(2) * (s.p[2] >= 1), 170);
        if (s.p[1] && !pareil) rayon(ctx, [I0, Q], REF, { f: lisse(s.p[1]), w: 3.6, al: s.G && m !== 'reflexion' ? clamp(.35 + R * 2, 0, 1) : 1, t: t }); if (s.p[2] && !tot) rayon(ctx, [I0, T], RFR, { f: lisse(s.p[2]), w: 3.6, al: s.G ? clamp(1.15 - R, .3, 1) : 1, t: t }); if (s.p[0]) rayon(ctx, [P, I0], INC, { f: lisse(s.p[0]), w: 3.6, t: t });
        if (s.p[0]) laser(ctx, P[0], P[1], Math.atan2(y - P[1], x - P[0]), INC); if (s.p[0] >= 1) nuage(ctx, x, y, 11, .9);
        if (!s.G) { var e = { size: 18, poids: 700 }; function lab(z, a, b, c, d, u, h) { if (z >= 1) lelong(ctx, a, b[0], b[1], c[0], c[1], u, h, { size: 18, poids: 700, col: d }); } lab(s.p[0], 'rayon incident', P, I0, INC, .36, -17); lab(s.p[1], 'rayon réfléchi', I0, Q, REF, .64, -17); lab(s.p[2], 'rayon réfracté', I0, T, RFR, .66, 17); }
      });
      if (!s.G) return; $('[data-v]', el).textContent = 'i₁ = ' + fmt(s.i, m === 'critique' ? 1 : 0) + '°'; var a2 = fmt(deg(i2), 1), ic = deg(Math.asin(Math.min(1, B[1] / A[1])));
      message(el, s, m === 'reflexion' ? 'Angle incident : <b class="inc">i₁ = ' + s.i + '°</b>. Angle réfléchi : <b class="ref">r = ' + s.i + '°</b>.<br>Ils restent <b>égaux</b>, quelle que soit l’orientation du laser.'
        : tot ? '<b class="ref">Réflexion totale interne</b> : il n’y a plus de rayon réfracté.<br>i₁ dépasse l’angle critique i<sub>c</sub> ≈ ' + fmt(ic, 1) + '°.'
        : m === 'critique' ? 'Angle réfracté : <b class="rfr">i₂ = ' + a2 + '°</b>.<br>' + (deg(i2) > 72 ? 'Le rayon réfracté rase presque la surface…' : 'Que se passe-t-il quand on augmente l’angle incident ?')
        : '<b class="inc">' + fmt(A[1], 2) + ' × sin(' + s.i + '°)</b> = <b class="rfr">' + fmt(B[1], 2) + ' × sin(' + a2 + '°)</b> ≈ ' + fmt(A[1] * Math.sin(i1), 2) + '<br>' + (A[1] === B[1] ? 'Même milieu : il n’y a pas d’interface, donc ni réflexion, ni déviation.' : s.i === 0 ? 'Rayon perpendiculaire à la surface : il n’est pas dévié.' : B[1] > A[1] ? 'n₂ > n₁ : le rayon réfracté se <b>rapproche</b> de la normale.' : 'n₂ < n₁ : le rayon réfracté s’<b>éloigne</b> de la normale.'));
    }
  });

  /* ------------------------------------------------------------------ l'expérience de la pièce (2 fragments .cpt : verser l'eau, image) */
  SonW.def('piece', {
    build: function (el, I) { el.innerHTML = corps([]); I.s.o = toile($('.mw-cv', el), 900, 440, 900); }, enter: function (el, I) { I.s.tp = null; I.s.h = 0; I.s.v = 0; I.s.r = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), n = etape(el), x0 = 300, x1 = 580, ha = 210, fo = 384, px = 408, py = fo - 4, ex = 806, ey = 58; s.h = clamp(s.h + (n > 0 ? dt / 3.4 : -dt * 2), 0, 1); s.v = n > 1 && s.h >= 1 ? Math.min(1, s.v + dt / 1.2) : 0;
      var ys = fo - s.h * 150, q0 = py - 4, S = ys < q0 - 1 ? sortie(px, q0, ys, ex, ey) : { x: px, y: q0, i: q0 };   /* rayon issu de la pièce et dirigé vers l'œil, pour la hauteur d'eau actuelle */
      var pe = (S.y - ey) / (ex - S.x), Y = function (x) { return x < S.x ? q0 + (S.y - q0) * (x - px) / (S.x - px) : S.y - pe * (x - S.x); }, libre = Y(x1) < ha - 5 && Y(x1 + 14) < ha - 5, passe = s.passe = libre ? Math.min(1, (s.passe || 0) + dt / .5) : 0;
      function piece(x, y, al) { ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = '#a86a12'; ell(ctx, x, y + 2, 25, 6.5); ctx.fill(); ctx.fillStyle = grad(ctx, x - 25, 0, x + 25, 0, ['#d99a2b', '#fff0b0', '#d99a2b']); ell(ctx, x, y - 1, 25, 6.5); ctx.fill(); ctx.strokeStyle = 'rgba(140,85,10,.7)'; ctx.lineWidth = 1.3; ell(ctx, x, y - 1, 18, 4.3); ctx.stroke(); ctx.restore(); }
      ctx.clearRect(0, 0, 900, 440); cadreRond(s.o, function () {
        ctx.fillStyle = grad(ctx, 0, 398, 0, 440, ['#6b4a36', '#3a271d']); ctx.fillRect(0, 398, 900, 42); ctx.fillStyle = 'rgba(0,0,0,.45)'; ell(ctx, 440, 401, 176, 9); ctx.fill();
        ctx.fillStyle = 'rgba(190,210,255,.07)'; ctx.fillRect(x0, ha, x1 - x0, fo - ha); if (s.h > 0) eau(ctx, x0, ys, x1, fo, t);
        if (n > 0 && s.h < 1) { ctx.save(); ctx.translate(262, 112); ctx.rotate(.95); ctx.fillStyle = 'rgba(190,215,255,.16)'; ctx.strokeStyle = 'rgba(215,230,255,.85)'; ctx.lineWidth = 2.5; rr(ctx, -46, -92, 84, 104, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(70,160,235,.6)'; ctx.beginPath(); ctx.moveTo(36, 10); ctx.lineTo(36, -86); ctx.lineTo(-36 + 60 * s.h, 10); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.strokeStyle = 'rgba(120,195,250,.85)'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(344, 88); ctx.quadraticCurveTo(364, 100, 364 + Math.sin(t * 20), ys); ctx.stroke(); for (var i = 0; i < 6; i++) nuage(ctx, 364 + 22 * Math.sin(i * 2.6 + t * 9), ys - 2, 7, .5); }
        piece(px, py, 1);
        ctx.fillStyle = grad(ctx, x0 - 14, 0, x1 + 14, 0, ['#2756c4', '#5f92f5', '#2a4fae']); ctx.beginPath(); ctx.moveTo(x0 - 14, ha - 4); ctx.lineTo(x0 - 14, 392); ctx.quadraticCurveTo(x0 - 14, 400, x0 - 4, 400); ctx.lineTo(x1 + 4, 400); ctx.quadraticCurveTo(x1 + 14, 400, x1 + 14, 392); ctx.lineTo(x1 + 14, ha - 4); ctx.lineTo(x1, ha - 4); ctx.lineTo(x1, fo); ctx.lineTo(x0, fo); ctx.lineTo(x0, ha - 4); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 2; ctx.stroke();
        if (s.h > .06) tirets(ctx, S.x, S.y - 50, S.x, Math.min(S.y + 50, fo - 4), 'rgba(255,255,255,.6)', 1.8, [6, 6]);
        if (s.v > 0) { tirets(ctx, S.x, S.y, S.x + (px - S.x) * s.v, S.y + (S.i - S.y) * s.v, 'rgba(255,232,138,.95)', 2.4); if (s.v >= 1) piece(px, S.i, .62); }
        var bout = libre ? [ex - 20, Y(ex - 20)] : [x1, Y(x1)], T = [[px, q0]]; if (S.x > px + 1 && S.x < bout[0] - 1) T.push([S.x, S.y]); T.push(bout);
        if (!libre) { tirets(ctx, x1 + 14, Y(x1 + 14), ex - 24, Y(ex - 24), 'rgba(255,232,138,.3)', 2); nuage(ctx, x1, Y(x1), 12, .7, '255,232,138'); }
        rayon(ctx, T, LUM, { w: 3, p: [.5], t: passe >= 1 ? t : null });
        oeil(ctx, ex, ey, Math.atan2(S.y - ey, S.x - ex), 1.25); if (s.v >= 1) { fleche(ctx, 206, S.i, px - 32, S.i, '#ffd98a', 2, 11); txt(ctx, 'image de la pièce', 200, S.i, { size: 19, col: '#ffd98a', align: 'right' }); }
      });
      message(el, s, s.v > 0 ? 'L’œil prolonge le rayon <b>en ligne droite</b> (tirets) :<br>il situe la pièce plus près de la surface qu’elle ne l’est.' : n > 0 ? (s.h < 1 ? (libre ? 'Le rayon passe maintenant <b>au-dessus du bord</b> et atteint l’œil :<br>la pièce devient visible !' : 'L’eau monte : à sa surface, le rayon s’éloigne de la normale.<br>Le bord du bol l’arrête encore…') : 'À la sortie de l’eau, le rayon s’éloigne de la normale :<br>il passe au-dessus du bord et atteint l’œil.') : 'Sans eau, le bord du bol arrête le rayon parti vers l’œil :<br>la pièce est cachée.');
    }
  });

  /* ------------------------------------------------------------------ voiture qui passe du bitume au sable */
  SonW.def('voiture', {
    build: function (el, I) { el.innerHTML = corps([btn('Avancer', 'go', 'data-a="go"') + btn('Recommencer', '', 'data-a="re"')]); var s = I.s, H = hasard(12), i; s.g = []; for (i = 0; i < 260; i++) s.g.push([H() * 900, H(), H()]); s.o = toile($('.mw-cv', el), 900, 430, 900); s.raz = function () { s.x = 385; s.y = 140; s.a = s.b = rad(48); s.run = false; s.tr = []; s.ph = 0; }; clics(el, function (b, A) { s.raz(); if (A('data-a') === 'go') s.run = true; }); },
    enter: function (el, I) { I.s.tp = null; I.s.raz(); },
    tick: function (el, I, t) {   /* a : direction des roues avant, b : direction de la caisse, mesurées depuis la normale ; (x, y) : milieu de l'essieu avant */
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), ys = 235, e = 38, E = 94, v1 = 120, v2 = 66;
      function roue(x, y, a, c) { return [x + Math.cos(a) * e * c, y - Math.sin(a) * e * c]; }   /* c : 1 côté gauche du conducteur, -1 côté droit */
      if (s.run) for (var q = 0; q < 4; q++) { var h = dt / 4, vg = roue(s.x, s.y, s.a, 1)[1] > ys ? v2 : v1, vd = roue(s.x, s.y, s.a, -1)[1] > ys ? v2 : v1, v = (vg + vd) / 2, ax = s.x - E * Math.sin(s.b), ay = s.y - E * Math.cos(s.b); s.a -= (vg - vd) / (2 * e) * h; s.x += Math.sin(s.a) * v * h; s.y += Math.cos(s.a) * v * h; s.b = Math.atan2(s.x - ax, s.y - ay); s.ph += v * h; }
      if (s.run && s.y > 374) s.run = false; if (s.run) s.tr.push([s.x, s.y]);
      ctx.clearRect(0, 0, 900, 430); cadreRond(s.o, function () {
        ctx.fillStyle = grad(ctx, 0, 0, 0, ys, ['#3b4157', '#4a5069']); ctx.fillRect(0, 0, 900, ys); ctx.fillStyle = grad(ctx, 0, ys, 0, 430, ['#d9b36c', '#b98f4a']); ctx.fillRect(0, ys, 900, 200); s.g.forEach(function (g) { if (g[1] < .5) { ctx.fillStyle = 'rgba(255,255,255,.07)'; disque(ctx, g[0], g[1] * 2 * ys, 1 + g[2]); } else { ctx.fillStyle = g[2] > .5 ? 'rgba(110,75,25,.28)' : 'rgba(255,240,200,.32)'; disque(ctx, g[0], ys + (g[1] - .5) * 390, 1 + 1.6 * g[2]); } ctx.fill(); });
        txt(ctx, 'bitume', 24, 28, { size: 20, align: 'left', col: '#e8ecff' }); txt(ctx, 'sable', 24, 404, { size: 20, align: 'left', col: '#3a2a0c' }); var d0 = [Math.sin(rad(48)), Math.cos(rad(48))], xi = 385 + (ys - 140) * Math.tan(rad(48)); tirets(ctx, xi, 14, xi, 416, 'rgba(255,255,255,.8)', 2); txt(ctx, 'normale', xi + 12, 24, { size: 18, align: 'left' });
        if (s.y > 300) tirets(ctx, xi, ys, xi + 190 * d0[0], ys + 190 * d0[1], 'rgba(20,20,40,.45)', 2.5);
        if (s.tr.length > 2) { ctx.save(); ctx.strokeStyle = LUM; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.beginPath(); s.tr.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.stroke(); ctx.restore(); }
        ctx.save(); ctx.translate(s.x - E / 2 * Math.sin(s.b), s.y - E / 2 * Math.cos(s.b)); ctx.rotate(-s.b); ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, -40, -74, 88, 158, 24); ctx.fill();
        [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (r) { var av = r[0] > 0, p = av ? roue(s.x, s.y, s.a, r[1]) : roue(s.x - E * Math.sin(s.b), s.y - E * Math.cos(s.b), s.b, r[1]), sable = p[1] > ys; ctx.save(); ctx.translate(r[1] * e, r[0] * E / 2); if (av) ctx.rotate(s.b - s.a); ctx.fillStyle = sable ? '#e2574c' : '#12141f'; rr(ctx, -9, -17, 18, 34, 5); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 2; for (var z = 0; z < 4; z++) { var w = ((s.ph * (sable ? .5 : 1) / 34 + z / 4) % 1) * 30 - 15; seg(ctx, -7, w, 7, w); } ctx.restore(); });
        ctx.fillStyle = grad(ctx, -36, 0, 36, 0, ['#d9741a', '#ff9d3c', '#d9741a']); rr(ctx, -34, -78, 68, 156, 22); ctx.fill(); ctx.fillStyle = 'rgba(20,28,52,.85)'; rr(ctx, -25, 14, 50, 24, 9); ctx.fill(); rr(ctx, -23, -58, 46, 17, 7); ctx.fill(); ctx.fillStyle = '#ffb35e'; rr(ctx, -25, -36, 50, 46, 9); ctx.fill(); ctx.fillStyle = '#fff6c8'; ell(ctx, -22, 72, 8, 5); ctx.fill(); ell(ctx, 22, 72, 8, 5); ctx.fill(); ctx.restore();
        if (!s.run && s.y < 200) { var D1 = [Math.sin(s.a), Math.cos(s.a)]; fleche(ctx, s.x + D1[0] * 36, s.y + D1[1] * 36, s.x + D1[0] * 90, s.y + D1[1] * 90, LUM, 4, 17); }
      });
      message(el, s, s.y > 345 ? 'La roue avant droite est freinée la première : la voiture <b>pivote</b>.<br>Sa trajectoire s’est rapprochée de la normale.' : s.run ? (s.y < ys - e * Math.sin(s.a) ? 'Sur le bitume, les deux roues avant vont à la même vitesse.' : roue(s.x, s.y, s.a, 1)[1] < ys ? 'La roue avant droite est freinée (en rouge), la gauche pas encore :<br>la voiture <b>pivote</b>.' : 'Les deux roues avant sont maintenant freinées :<br>la voiture va de nouveau tout droit.') : 'Que se passe-t-il si la roue avant droite est freinée par le sable<br>avant la roue avant gauche ?');
    }
  });

  /* ------------------------------------------------------------------ un faisceau large : un bord est ralenti avant l'autre */
  SonW.def('fronts', {
    build: function (el, I) { el.innerHTML = corps([]); I.s.o = toile($('.mw-cv', el), 900, 440, 900); }, enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, ys = 210, a1 = rad(48), N = 1.6, a2 = Math.asin(Math.sin(a1) / N), D = 150, xa = 390, d1 = [Math.sin(a1), Math.cos(a1)], d2 = [Math.sin(a2), Math.cos(a2)], k, j; s.u += horloge(s, t);
      function pt(x, p) { var r = p - x * Math.sin(a1); return r < 0 ? [xa + x + d1[0] * r, ys + d1[1] * r] : [xa + x + d2[0] * r / N, ys + d2[1] * r / N]; }
      ctx.clearRect(0, 0, 900, 440); cadreRond(s.o, function () {
        milieu(ctx, MIL.air, 900, ys, ys, true, t); milieu(ctx, MIL.verre, 900, ys, 230, false, t); ctx.strokeStyle = 'rgba(225,240,255,.8)'; ctx.lineWidth = 2; seg(ctx, 0, ys, 900, ys);
        ctx.fillStyle = 'rgba(255,232,120,.17)'; ctx.beginPath(); [pt(0, -330), pt(0, 0), pt(0, 420), pt(D, 520), pt(D, D * Math.sin(a1)), pt(D, -330 + D * Math.sin(a1))].forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.closePath(); ctx.fill();
        for (k = 0; k < 15; k++) { var p = -300 + ((k * 48 + s.u * 60) % 720), al = clamp((p + 300) / 60, 0, 1) * clamp((420 - p) / 60, 0, 1); ctx.strokeStyle = 'rgba(255,240,160,' + .85 * al + ')'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.beginPath(); for (j = 0; j <= 20; j++) { var z = pt(D * j / 20, p); ctx[j ? 'lineTo' : 'moveTo'](z[0], z[1]); } ctx.stroke(); }
        rayon(ctx, [pt(0, -330), pt(0, 0), pt(0, 420)], '#ff7cc4', { w: 3.4, p: [.3] }); rayon(ctx, [pt(D, -330 + D * Math.sin(a1)), pt(D, D * Math.sin(a1)), pt(D, 520)], '#7cc0ff', { w: 3.4, p: [.3] });
        txt(ctx, 'milieu 1 : air', 24, 28, { size: 19, align: 'left', col: SLATE }); txt(ctx, 'milieu 2 : indice plus grand', 24, 412, { size: 19, align: 'left', col: SLATE }); txt(ctx, 'n₂ > n₁', 876, 412, { size: 22, poids: 800, align: 'right' });
      });
      message(el, s, 'Le bord <b style="color:#ff7cc4">rose</b> du faisceau est ralenti avant le bord <b style="color:#7cc0ff">bleu</b> :<br>le faisceau pivote et se rapproche de la normale.');
    }
  });

  /* ------------------------------------------------------------------ indice du diamant (1 fragment .cpt : la normale et les bons angles) */
  SonW.def('diamant', {
    build: function (el, I) { el.innerHTML = corps([], { sansMsg: true }); $('.mw', el).classList.add('nu'); I.s.o = toile($('.mw-cv', el), 430, 560, 430); }, enter: function (el, I) { I.s.tp = null; I.s.p = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, n = etape(el), y = 232, x = 170, i1 = rad(30.4), i2 = rad(12.1), a, P; s.p = clamp(s.p + (n > 0 ? 1 : -2) * horloge(s, t) / .9, 0, 1); ctx.clearRect(0, 0, 430, 560); cadreRond(s.o, function () {
        P = [[78, y], [352, y], [404, 292], [215, 536], [26, 292]]; ctx.beginPath(); P.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = grad(ctx, 60, y, 360, 500, ['rgba(150,190,255,.45)', 'rgba(90,120,210,.32)', 'rgba(170,150,255,.4)']); ctx.fill();
        ctx.strokeStyle = 'rgba(235,243,255,.28)'; ctx.lineWidth = 2; [[78, y, 110, 292], [110, 292, 215, y], [215, y, 320, 292], [320, 292, 352, y], [26, 292, 404, 292], [110, 292, 215, 536], [320, 292, 215, 536]].forEach(function (k) { seg(ctx, k[0], k[1], k[2], k[3]); }); ctx.strokeStyle = 'rgba(240,246,255,.95)'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); P.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.closePath(); ctx.stroke();
        a = 1 - s.p; ctx.save(); ctx.globalAlpha = .35 + .65 * a; secteur(ctx, x, y, 48, Math.PI, Math.PI + rad(59.6), INC, '', 1); secteur(ctx, x, y, 48, 0, rad(77.9), RFR, '', 1); txt(ctx, '59,6°', x - 88, y - 26, { size: 21, poids: 800, col: INC }); txt(ctx, '77,9°', x + 82, y + 42, { size: 21, poids: 800, col: RFR }); ctx.restore();
        if (s.p) { ctx.save(); ctx.globalAlpha = s.p; tirets(ctx, x, 40, x, 440, '#fff', 2.2); txt(ctx, 'normale', x + 10, 50, { size: 18, align: 'left' }); secteur(ctx, x, y, 92, -Math.PI / 2 - i1, -Math.PI / 2, INC, '', 1); secteur(ctx, x, y, 120, Math.PI / 2 - i2, Math.PI / 2, RFR, '', 1); txt(ctx, 'i₁', x - 29, y - 108, { size: 23, poids: 800, col: INC }); txt(ctx, 'i₂', x + 15, y + 140, { size: 23, poids: 800, col: RFR }); ctx.restore(); }
        var A = [x - 200 * Math.sin(i1), y - 200 * Math.cos(i1)], B = [x + 255 * Math.sin(i2), y + 255 * Math.cos(i2)]; rayon(ctx, [A, [x, y]], INC, { w: 3.6, t: t, p: [.35] }); rayon(ctx, [[x, y], B], RFR, { w: 3.6, t: t, p: [.75] }); txt(ctx, 'air : n₁ = 1,0', 412, 192, { size: 19, align: 'right', col: SLATE }); txt(ctx, 'diamant : n₂ = ?', 412, 514, { size: 19, align: 'right', col: SLATE });
      });
    }
  });

  /* ------------------------------------------------------------------ le bâton dans l'eau : data-m = taille ou casse (2 fragments .cpt) */
  SonW.def('baton', {
    build: function (el, I) { I.s.c = el.getAttribute('data-m') === 'casse'; el.innerHTML = corps([]); I.s.o = toile($('.mw-cv', el), 900, 440, 900); }, enter: function (el, I) { I.s.tp = null; I.s.r = I.s.v = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), n = etape(el), ys = 196, L = 172, a = s.c ? rad(42) : 0, x = s.c ? 250 : 300, ex = 806, ey = 60, bas = [x + L * Math.sin(a), ys + L * Math.cos(a)], haut = [x - L * Math.sin(a), ys - L * Math.cos(a)], S = sortie(bas[0], bas[1], ys, ex, ey), i; s.r = n > 0 ? Math.min(1, s.r + dt / 1.6) : 0; s.v = n > 1 && s.r >= 1 ? Math.min(1, s.v + dt / 1.3) : 0;
      function baton(A, B, c, al) { ctx.save(); ctx.globalAlpha = al; ctx.lineCap = 'butt'; ctx.strokeStyle = c[0]; ctx.lineWidth = 26; seg(ctx, A[0], A[1], B[0], B[1]); ctx.strokeStyle = c[1]; ctx.lineWidth = 12; seg(ctx, A[0], A[1], B[0], B[1]); ctx.restore(); }
      ctx.clearRect(0, 0, 900, 440); cadreRond(s.o, function () {
        ctx.fillStyle = grad(ctx, 0, 0, 0, ys, ['rgba(70,110,190,.35)', 'rgba(130,170,235,.25)']); ctx.fillRect(0, 0, 900, ys); ctx.fillStyle = grad(ctx, 0, 412, 0, 440, ['#38768f', '#1c4a63']); ctx.fillRect(0, 412, 900, 28);
        baton(haut, [x, ys], ['#8a5a34', '#b07a4a'], 1); baton([x, ys], bas, ['#d9a900', '#ffd93a'], 1 - .55 * s.v); eau(ctx, 0, ys, 900, 440, t, .75);
        if (s.v > 0) { ctx.save(); ctx.globalAlpha = s.v; ctx.lineCap = 'butt'; ctx.lineJoin = 'round'; [['#fff3b0', 25], ['#ffe04d', 19]].forEach(function (k) { ctx.strokeStyle = k[0]; ctx.lineWidth = k[1]; ctx.beginPath(); ctx.moveTo(x, ys); ctx.lineTo(bas[0], S.i); ctx.stroke(); }); ctx.restore(); }
        if (s.r > 0) { tirets(ctx, S.x, ys - 62, S.x, ys + 62, 'rgba(255,255,255,.75)', 1.8, [6, 6]); if (s.v > 0) tirets(ctx, S.x, ys, S.x + (bas[0] - S.x) * s.v, ys + (S.i - ys) * s.v, LUM, 2.6); rayon(ctx, [bas, [S.x, ys], [ex - 22, ey + 22 * (ys - ey) / (ex - S.x)]], LUM, { w: 3, f: s.r, t: t }); } if (s.v >= 1) fleche(ctx, bas[0] - (s.c ? 0 : 34), bas[1], bas[0] - (s.c ? 0 : 34), S.i + (s.c ? 14 : 2), '#ff9d3c', 4, 15);
        oeil(ctx, ex, ey, Math.atan2(ys - ey, S.x - ex), 1.25);
      });
      message(el, s, s.v > 0 ? (s.c ? 'Le bas du bâton est vu <b>plus haut</b> qu’il n’est :<br>le bâton paraît cassé à la surface.' : 'L’œil situe le bas du bâton dans le prolongement du rayon reçu (tirets) :<br>la partie immergée paraît <b>plus courte</b>.') : n > 0 ? 'Un rayon parti du bas du bâton s’éloigne de la normale en sortant de l’eau,<br>puis atteint l’œil.' : 'Quel chemin suit la lumière partie du bas du bâton<br>pour atteindre l’œil ?');
    }
  });

  /* ------------------------------------------------------------------ la pêche à la lance : où faut-il viser ? */
  SonW.def('poisson', {
    build: function (el, I) { var s = I.s; el.innerHTML = corps(['<span class="w-lab">viser :</span>' + btn('au-dessus', '', 'data-v0="0"') + btn('le poisson que l’on voit', '', 'data-v0="1"') + btn('en dessous', '', 'data-v0="2"')]); s.o = toile($('.mw-cv', el), 900, 440, 900); clics(el, function (b, A) { s.v = +A('data-v0'); s.u = 0; choisir(el, 'data-v0', s.v); }); },
    enter: function (el, I) { I.s.tp = null; I.s.v = -1; I.s.u = 0; choisir(el, 'data-v0', -1); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), ys = 214, fx = 640, fy = 366, ox = 196, oy = 74, S = sortie(fx, fy, ys, ox, oy), M = [226, 132], cibles = [[fx, S.i - 50], [fx, S.i], [fx, fy]], C = s.v < 0 ? cibles[1] : cibles[s.v]; if (s.v >= 0) s.u += dt; var f = lisse(s.u / .55), vu = clamp((s.u - 1) / .8, 0, 1), i;
      function poisson(x, y, al, c, bord) { ctx.save(); ctx.translate(x, y + 1.5 * Math.sin(t * 2)); ctx.globalAlpha = al; ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(-8, -24, 24, -3); ctx.lineTo(44, -15 + 3 * Math.sin(t * 6)); ctx.lineTo(39, 0); ctx.lineTo(44, 15 + 3 * Math.sin(t * 6)); ctx.lineTo(24, 3); ctx.quadraticCurveTo(-8, 24, -34, 0); ctx.closePath(); if (bord) { ctx.setLineDash([6, 5]); ctx.strokeStyle = c[0]; ctx.lineWidth = 2.5; ctx.stroke(); ctx.globalAlpha = al * .3; } ctx.fillStyle = grad(ctx, 0, -18, 0, 18, c); ctx.fill(); ctx.globalAlpha = al; ctx.fillStyle = '#10142a'; disque(ctx, -21, -3, 2.8); ctx.fill(); ctx.restore(); }
      ctx.clearRect(0, 0, 900, 440); cadreRond(s.o, function () {
        ctx.fillStyle = grad(ctx, 0, 0, 0, ys, ['rgba(80,125,205,.4)', 'rgba(150,190,240,.28)']); ctx.fillRect(0, 0, 900, ys); ctx.fillStyle = grad(ctx, 0, 408, 0, 440, ['#8a7a58', '#54492f']); ctx.fillRect(0, 408, 900, 32); [[60, 20], [318, 26], [470, 18], [742, 30], [850, 20]].forEach(function (r) { ctx.fillStyle = grad(ctx, 0, 408 - r[1], 0, 414, ['#8b93a8', '#4d556c']); ctx.beginPath(); ctx.ellipse(r[0], 412, r[1] * 1.5, r[1], 0, Math.PI, 0); ctx.fill(); });
        ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = '#3f6d57'; ctx.lineWidth = 27; seg(ctx, 142, 246, 132, 392); seg(ctx, 168, 246, 178, 392); ctx.strokeStyle = '#2b3350'; ctx.lineWidth = 19; seg(ctx, 130, 402, 146, 402); seg(ctx, 176, 402, 194, 402); ctx.fillStyle = grad(ctx, 128, 0, 184, 0, ['#a92c26', '#de4b3e', '#b5322b']); rr(ctx, 126, 114, 58, 142, 24); ctx.fill();
        ctx.strokeStyle = '#eab48c'; ctx.lineWidth = 16; seg(ctx, 156, 104, 156, 116); boule(ctx, 160, 74, 29, '#ffdcbc', '#eab48c', '#b97b52'); ctx.fillStyle = '#2f5fc0'; ctx.beginPath(); ctx.arc(159, 70, 30, Math.PI * 1.02, -.05); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#2f5fc0'; ctx.lineWidth = 7; seg(ctx, 180, 67, 206, 70);
        eau(ctx, 0, ys, 900, 408, t, .72);
        var im = 1 - .25 * vu; poisson(fx, S.i, im, ['#ffb45e', '#ff7a2e'], vu > 0); if (vu > 0) poisson(fx, fy, vu, ['#ffb45e', '#ff7a2e']);
        if (vu > 0) { ctx.save(); ctx.globalAlpha = vu; tirets(ctx, S.x, ys, fx - 30, S.i - 8, LUM, 2.2); rayon(ctx, [[fx - 34, fy - 4], [S.x, ys], [ox + 12, oy + 6]], LUM, { w: 2.8, t: t }); txt(ctx, 'poisson vu', fx + 56, S.i, { size: 19, align: 'left', col: '#ffd9a8' }); txt(ctx, 'poisson réel', fx + 56, fy, { size: 19, align: 'left', col: '#ffd9a8' }); ctx.restore(); }
        var ang = Math.atan2(C[1] - M[1], C[0] - M[0]), dd = Math.hypot(C[0] - M[0], C[1] - M[1]), av = 78 + (dd - 72) * f, tip = [M[0] + av * Math.cos(ang), M[1] + av * Math.sin(ang)]; if (s.v >= 0 && f < 1) tirets(ctx, tip[0], tip[1], C[0], C[1], 'rgba(255,255,255,.4)', 2); ctx.strokeStyle = '#c79a5b'; ctx.lineWidth = 6; ctx.lineCap = 'round'; seg(ctx, tip[0] - 208 * Math.cos(ang), tip[1] - 208 * Math.sin(ang), tip[0] - 14 * Math.cos(ang), tip[1] - 14 * Math.sin(ang)); pointe(ctx, tip[0] - 11, tip[1] - 11 * Math.sin(ang), ang, '#e8eefc', 24);
        ctx.strokeStyle = '#de4b3e'; ctx.lineWidth = 19; ctx.beginPath(); ctx.moveTo(166, 134); ctx.lineTo(196, 166); ctx.lineTo(M[0] + 22 * Math.min(1, f * 2), M[1] + 8); ctx.stroke(); boule(ctx, M[0] + 22 * Math.min(1, f * 2), M[1] + 4, 11, '#ffdcbc', '#eab48c', '#b97b52');
      });
      message(el, s, s.v < 0 || s.u < .8 ? 'Voici le poisson tel que le voit le pêcheur.<br>Où faut-il viser pour l’attraper ?' : s.v === 2 ? '<span class="ok">Touché !</span> La lumière venant du poisson est déviée à la surface :<br>il est en réalité <b>plus bas</b> qu’on ne le voit.' : '<span class="ko">Raté :</span> la lance passe au-dessus du poisson.<br>Il est en réalité <b>plus bas</b> qu’on ne le voit.');
    }
  });

  /* ------------------------------------------------------------------ la fenêtre de Snell */
  SonW.def('fenetre', {
    build: function (el, I) { var s = I.s; el.innerHTML = corps([curseur('a', 'direction du regard', -64, 64, 0, .1)]); s.o = toile($('.mw-cv', el), 900, 440, 900); gliss(el, function (n, v) { s.a = v; s.main = true; }); }, enter: function (el, I) { I.s.tp = null; I.s.main = false; I.s.u = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, x = 450, y = 366, ys = 170, fo = 410, ic = Math.asin(1 / 1.33), w = (y - ys) * Math.tan(ic), i, H = hasard(21); s.u += horloge(s, t); if (!s.main) { s.a = 62 * Math.sin(s.u * .32); $('[data-c]', el).value = s.a; } $('[data-v]', el).textContent = fmt(Math.abs(s.a)) + '°'; var a = rad(s.a), X = x + (y - ys) * Math.tan(a), tot = Math.abs(a) > ic;
      function algue(X0, h, c, k) { ctx.strokeStyle = c; ctx.lineCap = 'round'; for (var b = -1; b < 2; b++) { ctx.lineWidth = 6 - Math.abs(b); ctx.beginPath(); ctx.moveTo(X0 + b * 7, fo + 6); ctx.bezierCurveTo(X0 + b * 7 + 9, fo - h * .35, X0 + b * 12 - 11 + 5 * Math.sin(t + k), fo - h * .6, X0 + b * 15 + 9 * Math.sin(t * .9 + k + b), fo - h * (1 - .22 * Math.abs(b))); ctx.stroke(); } }
      function poisson(X0, Y0, k, sens, c) { ctx.save(); ctx.translate(X0, Y0); ctx.scale(sens * k, k); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(18, 0); ctx.quadraticCurveTo(2, -12, -14, -1); ctx.lineTo(-25, -8 + 2 * Math.sin(t * 7)); ctx.lineTo(-25, 8 + 2 * Math.sin(t * 7)); ctx.lineTo(-14, 1); ctx.quadraticCurveTo(2, 12, 18, 0); ctx.fill(); ctx.restore(); }
      ctx.clearRect(0, 0, 900, 440); cadreRond(s.o, function () {
        /* dehors : ciel, soleil, nuages, collines */
        ctx.fillStyle = grad(ctx, 0, 0, 0, ys, ['#3f7fd0', '#8fc0ee', '#dcecf8']); ctx.fillRect(0, 0, 900, ys); nuage(ctx, 690, 46, 90, .75, '255,240,180'); boule(ctx, 690, 46, 21, '#fffdf0', '#fff0a8', '#ffd75c'); [[150, 44, 1], [330, 26, .7], [560, 72, .6], [845, 92, .8]].forEach(function (c, q) { ctx.save(); ctx.translate(c[0] + 10 * Math.sin(t * .06 + q), c[1]); ctx.scale(c[2], c[2]); ctx.fillStyle = 'rgba(255,255,255,.82)'; [[-30, 4, 17], [-8, -7, 23], [18, -1, 19], [36, 6, 13]].forEach(function (b) { disque(ctx, b[0], b[1], b[2]); ctx.fill(); }); ctx.fillRect(-34, 4, 72, 15); ctx.restore(); });
        [['#8fb4c9', 26, 210, 0], ['#5f9a80', 17, 150, 2]].forEach(function (c) { ctx.fillStyle = c[0]; ctx.beginPath(); ctx.moveTo(0, ys); for (i = 0; i <= 900; i += 12) ctx.lineTo(i, ys - 5 - c[1] * (.55 + .45 * Math.sin(i / c[2] * 2 + c[3]) + .12 * Math.sin(i / 23 + c[3]))); ctx.lineTo(900, ys); ctx.closePath(); ctx.fill(); });
        /* eau, rais de lumière, fond */
        ctx.fillStyle = grad(ctx, 0, ys, 0, fo, ['#2f8fc0', '#17608f', '#0b3357']); ctx.fillRect(0, ys, 900, 440 - ys);
        for (i = 0; i < 7; i++) { var xr = 60 + i * 135 + 18 * Math.sin(t * .23 + i), lr = 16 + 13 * H(); ctx.fillStyle = grad(ctx, 0, ys, 0, fo, ['rgba(200,240,255,' + (.10 + .05 * Math.sin(t * .6 + i * 2)) + ')', 'rgba(200,240,255,0)']); ctx.beginPath(); ctx.moveTo(xr, ys); ctx.lineTo(xr + lr, ys); ctx.lineTo(xr + lr * 2.4 - 60, fo); ctx.lineTo(xr - 60, fo); ctx.fill(); }
        /* cône de la fenêtre */
        var g = ctx.createLinearGradient(0, ys, 0, y); g.addColorStop(0, 'rgba(255,246,196,.38)'); g.addColorStop(1, 'rgba(255,246,196,.06)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - w, ys); ctx.lineTo(x + w, ys); ctx.closePath(); ctx.fill(); tirets(ctx, x, y, x - w, ys, 'rgba(255,246,196,.7)', 1.6, [5, 7]); tirets(ctx, x, y, x + w, ys, 'rgba(255,246,196,.7)', 1.6, [5, 7]);
        ctx.fillStyle = grad(ctx, 0, fo - 6, 0, 440, ['#cdb887', '#8d7a50']); ctx.beginPath(); ctx.moveTo(0, 440); for (i = 0; i <= 900; i += 15) ctx.lineTo(i, fo + 4 * Math.sin(i / 70) + 2 * Math.sin(i / 19)); ctx.lineTo(900, 440); ctx.closePath(); ctx.fill(); [[96, 30, 19], [262, 21, 12], [752, 36, 23], [812, 21, 13]].forEach(function (r) { ctx.fillStyle = grad(ctx, 0, fo - r[2], 0, fo + 8, ['#7f8da3', '#3e4a60']); ctx.beginPath(); ctx.ellipse(r[0], fo + 5, r[1], r[2], 0, Math.PI, 0); ctx.fill(); }); algue(52, 86, '#2f9d6a', 0); algue(172, 56, '#3bb07a', 2); algue(690, 64, '#2f9d6a', 1); algue(866, 92, '#3bb07a', 3);
        poisson(140 + 60 * Math.sin(t * .22), 270, .95, Math.cos(t * .22) > 0 ? 1 : -1, '#ffb45e'); poisson(770 + 70 * Math.sin(t * .17 + 2), 318, 1.1, Math.cos(t * .17 + 2) > 0 ? 1 : -1, '#ff8f70'); poisson(735 + 70 * Math.sin(t * .17 + 1.8), 290, .7, Math.cos(t * .17 + 1.8) > 0 ? 1 : -1, '#ffd27a');
        /* surface : transparente dans la fenêtre, miroir en dehors */
        ctx.lineCap = 'butt'; ctx.lineWidth = 5; ctx.strokeStyle = REF; seg(ctx, 0, ys, x - w, ys); seg(ctx, x + w, ys, 900, ys); ctx.strokeStyle = '#fff3b0'; seg(ctx, x - w, ys, x + w, ys); tirets(ctx, x, y - 40, x, 14, 'rgba(255,255,255,.7)', 1.8);
        var P, h = fo - ys; if (!tot) { var b = Math.asin(1.33 * Math.sin(a)), l = 520; P = [[X + l * Math.sin(b), ys - l * Math.cos(b)], [X, ys], [x, y]]; } else P = [[X + h * Math.tan(a), fo], [X, ys], [x, y]];
        rayon(ctx, P, tot ? REF : '#fff3b0', { w: 3.6, t: t, nu: true, net: true }); if (tot) { var z = Math.min(.5, (a > 0 ? 880 - X : X - 20) / (h * Math.abs(Math.tan(a))) * .55); pointe(ctx, X + h * Math.tan(a) * z, ys + h * z, Math.atan2(-1, -Math.tan(a)), REF, 18); } else { var e = 64; if (ys - e * Math.cos(b) > 0) pointe(ctx, X + e * Math.sin(b), ys - e * Math.cos(b), Math.atan2(Math.cos(b), -Math.sin(b)), '#fff3b0', 18); } pointe(ctx, (X + x) / 2, (ys + y) / 2, Math.atan2(y - ys, x - X), tot ? REF : '#fff3b0', 18);
        var ox = Math.sin(a), oy = -Math.cos(a); ctx.fillStyle = 'rgba(8,26,48,.35)'; ell(ctx, x, fo + 3, 30, 6); ctx.fill(); boule(ctx, x, y + 8, 28, '#ffffff', '#eef3fb', '#a9b8d3'); ctx.save(); ctx.translate(x + ox * 15, y + 8 + oy * 15); ctx.rotate(a); ctx.fillStyle = '#2f7d57'; ell(ctx, 0, 0, 15, 10.5); ctx.fill(); ctx.fillStyle = '#59b485'; ell(ctx, 0, -1, 11.5, 7.6); ctx.fill(); ctx.fillStyle = '#0a1020'; ell(ctx, 0, -2, 6.6, 4.6); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.95)'; disque(ctx, -4, -4, 2.3); ctx.fill(); ctx.restore();
      });
      message(el, s, tot ? 'Au-delà de 49°, la surface est un <b class="ref">miroir</b> :<br>on y voit le reflet du fond.' : 'À moins de 49° de la normale, on voit l’<b class="rfr">extérieur</b> :<br>tout le paysage tient dans ce cône, la fenêtre de Snell.');
    }
  });
  /* ------------------------------------------------------------------ demi-disque d'eau au centre d'un rapporteur : le laser vise toujours le centre */
  SonW.def('disque', {
    build: function (el, I) {
      var s = I.s; el.innerHTML = corps([btn('laser dans l’air', '', 'data-k="air"') + btn('laser dans l’eau', '', 'data-k="eau"'), curseur('i', 'angle incident', 0, 85, 40, .5)]); s.o = toile($('.mw-cv', el), 900, 416, 900);
      s.maj = function () { choisir(el, 'data-k', s.k); $('[data-c]', el).value = s.i; }; gliss(el, function (n, v) { s.i = v; }); clics(el, function (b, A) { s.k = A('data-k'); s.maj(); });
      var c = s.o.c; c.style.touchAction = 'none'; c.style.cursor = 'grab'; function va(e) { var r = c.getBoundingClientRect(), X = (e.clientX - r.left) / r.width * 900 - 450, Y = (e.clientY - r.top) / r.height * 416 - 208; s.k = Y < 0 ? 'air' : 'eau'; s.g = X > 0 ? 1 : -1; s.i = Math.min(85, Math.round(2 * deg(Math.atan2(Math.abs(X), Math.abs(Y)))) / 2); s.maj(); }
      c.addEventListener('pointerdown', function (e) { s.pris = true; c.setPointerCapture(e.pointerId); va(e); e.stopPropagation(); }); c.addEventListener('pointermove', function (e) { if (s.pris) va(e); }); ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { s.pris = false; }); });
      ['touchstart', 'touchmove'].forEach(function (n) { c.addEventListener(n, function (e) { e.stopPropagation(); }, { passive: true }); });   /* le glisser ne change pas de diapo */
    },
    enter: function (el, I) { var s = I.s; s.tp = null; s.k = 'air'; s.i = 40; s.g = -1; s.maj(); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, x = 450, y = 208, R = 104, G = 148, L = 154, air = s.k === 'air', n1 = air ? 1 : 1.33, n2 = air ? 1.33 : 1, i1 = rad(s.i), q = n1 * Math.sin(i1) / n2, tot = q > 1, i2 = tot ? 0 : Math.asin(q), sg = air ? -1 : 1, k;
      ctx.clearRect(0, 0, 900, 440); cadreRond(s.o, function () {
        ctx.fillStyle = grad(ctx, 0, 0, 0, 440, ['#1c2748', '#0f1530']); ctx.fillRect(0, 0, 900, 440);
        ctx.fillStyle = 'rgba(210,222,255,.07)'; disque(ctx, x, y, G); ctx.fill(); ctx.strokeStyle = 'rgba(220,230,255,.6)'; ctx.lineWidth = 1.6; ctx.stroke();
        for (k = 0; k < 360; k += 2) { var c = Math.cos(rad(k)), z = Math.sin(rad(k)), l = k % 10 ? 6 : 13; ctx.strokeStyle = 'rgba(220,230,255,' + (k % 10 ? .4 : .9) + ')'; ctx.lineWidth = k % 10 ? 1 : 1.8; seg(ctx, x + (G - l) * c, y + (G - l) * z, x + G * c, y + G * z); if (k % 30 === 0) { var v = Math.abs(((k + 90) % 180 + 180) % 180); v = v > 90 ? 180 - v : v; txt(ctx, v + '°', x + (G - 27) * c, y + (G - 27) * z, { size: 14, col: SLATE, poids: 500 }); } }
        ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI); ctx.closePath(); ctx.fillStyle = grad(ctx, 0, y, 0, y + R, ['rgba(70,165,240,.62)', 'rgba(26,92,175,.62)']); ctx.fill(); ctx.strokeStyle = 'rgba(205,236,255,.85)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); tirets(ctx, x, y - G + 40, x, y + G - 40, 'rgba(255,255,255,.75)', 1.8, [6, 6]);
        var P = [x + s.g * L * Math.sin(i1), y + sg * L * Math.cos(i1)], Q = [x - s.g * (L + 6) * Math.sin(i1), y + sg * (L + 6) * Math.cos(i1)], T = [x - s.g * (L + 6) * Math.sin(i2), y - sg * (L + 6) * Math.cos(i2)], O = [x, y], r = tot ? 1 : reflechie(n1, n2, i1, i2);
        rayon(ctx, [O, Q], REF, { w: 3.6, al: clamp(.35 + r * 2, 0, 1), t: t, p: [.42] }); if (!tot) rayon(ctx, [O, T], RFR, { w: 3.6, al: clamp(1.15 - r, .3, 1), t: t, p: [.42] }); rayon(ctx, [P, O], INC, { w: 3.6, t: t, p: [.6] }); ctx.save(); ctx.translate(P[0], P[1]); ctx.scale(.68, .68); laser(ctx, 0, 0, Math.atan2(y - P[1], x - P[0]), INC); ctx.restore(); nuage(ctx, x, y, 10, .9);
        txt(ctx, 'air', x + 262, y - 24, { size: 19, col: SLATE }); ctx.strokeStyle = 'rgba(223,241,255,.6)'; ctx.lineWidth = 1.5; seg(ctx, x + 238, y + 22, x + R - 20, y + 22); txt(ctx, 'eau', x + 262, y + 22, { size: 19, col: '#8fd0ff' }); txt(ctx, 'i₁ = ' + fmt(s.i, 1) + '°', 40, 40, { size: 22, poids: 800, col: INC, align: 'left' }); txt(ctx, 'r = ' + fmt(s.i, 1) + '°', 40, 72, { size: 22, poids: 800, col: REF, align: 'left' }); txt(ctx, 'i₂ = ' + (tot ? '—' : fmt(deg(i2), 1) + '°'), 40, 104, { size: 22, poids: 800, col: RFR, align: 'left' });
      });
      $('[data-v]', el).textContent = 'i₁ = ' + fmt(s.i, 1) + '°'; message(el, s, 'Déplacer le laser dans l’air, puis dans l’eau (il se fait aussi glisser à la main).<br>Que devient le rayon <b class="rfr">réfracté</b> ?');
    }
  });
  SonW.def('taille', {
    build: function (el, I) { var s = I.s; el.innerHTML = corps(['<span class="w-lab">pierre taillée en :</span>' + btn('diamant (n = 2,42)', '', 'data-n="2.42"') + btn('verre (n = 1,50)', '', 'data-n="1.5"')]); s.o = toile($('.mw-cv', el), 900, 440, 900); clics(el, function (b, A) { s.n = A('data-n'); s.u = 0; choisir(el, 'data-n', s.n); }); }, enter: function (el, I) { I.s.tp = null; I.s.u = 0; I.s.n = '2.42'; choisir(el, 'data-n', '2.42'); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, k = 206, x = 450, y = 190, P = [[-.55, -.3], [.55, -.3], [1, 0], [0, .862], [-1, 0]].map(function (p) { return [x + k * p[0], y + k * p[1]]; }), a = rad(-7), d = [Math.sin(a), Math.cos(a)], F = 0, N = 0; s.u += horloge(s, t);
      ctx.clearRect(0, 0, 900, 440); cadreRond(s.o, function () {
        nuage(ctx, x, y + 40, 330, .13, '150,180,255'); ctx.beginPath(); P.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = grad(ctx, 250, 120, 650, 380, ['rgba(170,205,255,.28)', 'rgba(110,135,220,.2)', 'rgba(190,170,255,.28)']); ctx.fill(); ctx.strokeStyle = 'rgba(235,243,255,.2)'; ctx.lineWidth = 1.6; [[-.55, -.3, -.5, 0], [-.5, 0, 0, -.3], [0, -.3, .5, 0], [.5, 0, .55, -.3], [-1, 0, 1, 0], [-.5, 0, 0, .862], [.5, 0, 0, .862]].forEach(function (q) { seg(ctx, x + k * q[0], y + k * q[1], x + k * q[2], y + k * q[3]); }); ctx.strokeStyle = 'rgba(240,246,255,.95)'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); P.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.closePath(); ctx.stroke();
        [-.44, -.32, -.2].forEach(function (u, j) { var X = x + k * u, Y = y - k * .3, r = tracer(P, +s.n, [X - d[0] * 128, Y - d[1] * 128], d, 170); N++; if (r.d[1] > 0) F++; rayon(ctx, r.pts, ['#ffe88a', '#ffc56b', '#ff9d8a'][j], { w: 2.8, f: (s.u - j * .25) / 2.6, t: t + j * .7, p: [.5] }); });
      });
      message(el, s, s.n === '1.5' ? 'Verre : i<sub>c</sub> ≈ 42°. La lumière frappe les facettes arrière sous un angle trop petit :<br>elle <b>s’échappe</b> par l’arrière.' : 'Diamant : i<sub>c</sub> ≈ 24°. Presque toute la lumière est réfléchie par les facettes arrière :<br>elle ressort <b>vers l’avant</b>.');
    }
  });

  /* ------------------------------------------------------------------ catadioptre */
  SonW.def('cata', {
    build: function (el, I) { var s = I.s; el.innerHTML = corps([curseur('a', 'inclinaison des rayons', -9, 9, 0, .5)]); s.o = toile($('.mw-cv', el), 900, 420, 900); gliss(el, function (n, v) { s.a = v; s.main = true; }); }, enter: function (el, I) { I.s.tp = null; I.s.main = false; I.s.u = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, x = 560, T = 126, y0 = 21, P = [[x, y0], [x, y0 + 3 * T], [x + 62, y0 + 3 * T]], k; s.u += horloge(s, t); if (!s.main) { s.a = 8 * Math.sin(s.u * .4); $('[data-c]', el).value = s.a; } $('[data-v]', el).textContent = fmt(s.a, 0).replace('-', '−').replace(/^−0$/, '0') + '°'; for (k = 2; k >= 0; k--) P.push([x + 62 + T / 2, y0 + (k + .5) * T], [x + 62, y0 + k * T]); var d = [Math.cos(rad(s.a)), Math.sin(rad(s.a))];
      ctx.clearRect(0, 0, 900, 420); cadreRond(s.o, function () {
        ctx.beginPath(); P.forEach(function (p, i) { ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = grad(ctx, x, 0, x + 125, 0, ['rgba(255,90,80,.5)', 'rgba(255,140,90,.35)']); ctx.fill(); ctx.strokeStyle = 'rgba(255,205,195,.95)'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke();
        [[.5, -30, '#ffe88a'], [1.5, -34, '#9be7ff'], [2.5, -26, '#c9ff9b']].forEach(function (r) { var yy = y0 + r[0] * T + r[1], q = [x - 500 * d[0], yy - 500 * d[1]], R = tracer(P, 1.59, q, d, 520); rayon(ctx, R.pts, r[2], { w: 3, t: t, p: [.62] }); });
        txt(ctx, 'plastique transparent', x + 142, 210, { size: 19, align: 'left', col: '#ffc9bf' }); txt(ctx, 'phare', 24, 396, { size: 19, align: 'left', col: SLATE });
      });
      message(el, s, 'Deux réflexions totales internes dans chaque coin à angle droit :<br>la lumière repart <b>vers sa source</b>, même si les rayons sont inclinés.');
    }
  });

  /* ------------------------------------------------------------------ mirage : passage de l'air froid à l'air chaud (1 fragment .cpt) */
  function auto(ctx, x, y, k, col) {   /* voiture de profil, tournée vers la droite ; (x, y) : milieu, au niveau du sol */
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = 'rgba(0,0,0,.35)'; ell(ctx, 0, 1, 74, 5); ctx.fill(); ctx.fillStyle = col || '#d8433a'; ctx.beginPath(); ctx.moveTo(-70, -14); ctx.lineTo(-68, -36); ctx.quadraticCurveTo(-60, -42, -46, -43); ctx.lineTo(-30, -62); ctx.quadraticCurveTo(-26, -66, -18, -66); ctx.lineTo(16, -66); ctx.quadraticCurveTo(24, -66, 30, -60); ctx.lineTo(44, -43); ctx.quadraticCurveTo(68, -40, 71, -30); ctx.lineTo(71, -14); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#bcd9f5'; ctx.beginPath(); ctx.moveTo(-36, -43); ctx.lineTo(-24, -59); ctx.lineTo(-3, -59); ctx.lineTo(-3, -43); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(4, -43); ctx.lineTo(4, -59); ctx.lineTo(20, -59); ctx.lineTo(33, -43); ctx.closePath(); ctx.fill(); [-42, 42].forEach(function (r) { ctx.fillStyle = '#15171f'; disque(ctx, r, -13, 13); ctx.fill(); ctx.fillStyle = '#aab2c8'; disque(ctx, r, -13, 6); ctx.fill(); }); ctx.fillStyle = '#fff3b8'; ell(ctx, 68, -30, 3, 5); ctx.fill(); ctx.restore();
  }
  SonW.def('couche', {
    build: function (el, I) { el.innerHTML = corps([]); I.s.o = toile($('.mw-cv', el), 900, 420, 900); }, enter: function (el, I) { I.s.tp = null; I.s.r = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, n = etape(el), ys = 196, so = 340, x = 590, a = rad(58), b = rad(74), i, q; s.r = clamp(s.r + (n ? 1 : -3) * horloge(s, t) / 1.1, 0, 1); ctx.clearRect(0, 0, 900, 420); cadreRond(s.o, function () {
        ctx.fillStyle = grad(ctx, 0, 0, 0, ys, ['#27508c', '#3d6fae']); ctx.fillRect(0, 0, 900, ys); ctx.fillStyle = grad(ctx, 0, ys, 0, so, ['#a9564e', '#d2503f']); ctx.fillRect(0, ys, 900, so - ys); ctx.strokeStyle = 'rgba(255,225,205,.2)'; ctx.lineWidth = 2; for (i = 0; i < 5; i++) { ctx.beginPath(); for (q = 0; q <= 900; q += 12) ctx.lineTo(q, ys + 20 + i * 27 + 4 * Math.sin(q / 26 + i * 1.7 + t * 2.4)); ctx.stroke(); } ctx.fillStyle = grad(ctx, 0, so, 0, 420, ['#4a4f60', '#23262f']); ctx.fillRect(0, so, 900, 80); ctx.fillStyle = 'rgba(255,240,190,.8)'; for (i = 0; i < 9; i++) ctx.fillRect(i * 110 - 20, so + 36, 58, 5);
        auto(ctx, 150, so + 6, 1.75); txt(ctx, 'air froid', 876, 30, { size: 21, align: 'right', col: '#cfe4ff' }); txt(ctx, 'air chaud', 876, so - 20, { size: 21, align: 'right', col: '#ffe0d6' }); tirets(ctx, x, ys - 120, x, so - 10, 'rgba(255,255,255,.8)', 2); txt(ctx, 'normale', x + 10, ys - 112, { size: 18, align: 'left' });
        if (s.r > 0) { tirets(ctx, x, ys, x + 150, ys + 150 / Math.tan(a), 'rgba(255,255,255,.55)', 2); rayon(ctx, [[x, ys], [x + 270 , ys + 270 / Math.tan(b)]], LUM, { w: 3.6, f: s.r }); } rayon(ctx, [[x - 290, ys - 290 / Math.tan(a)], [x, ys]], LUM, { w: 3.6, t: t });
      });
      message(el, s, n ? 'L’air chaud a un indice plus petit : le rayon <b>s’éloigne de la normale</b>.<br>Il se rapproche de l’horizontale.' : 'L’air chaud a un indice plus petit que l’air froid : n<sub>chaud</sub> < n<sub>froid</sub>.<br>Comment le rayon va-t-il être dévié ?');
    }
  });

  /* ------------------------------------------------------------------ outils des animations reprises de la page de cours */
  var ETOILES = (function () { var H = hasard(7), a = []; for (var i = 0; i < 120; i++) a.push([H(), H(), .3 + .7 * H()]); return a; })();
  function vec(ctx, x1, y1, x2, y2, col, w, L) { pointe(ctx, x2, y2, Math.atan2(y2 - y1, x2 - x1), col, L); }

  /* ------------------------------------------------------------------ la roue dentée de Fizeau (page de cours) */
  SonW.def('fizeau', (function () {
    var N = 720, D = 8633, C = 2.998e8, NV = 24, S;   /* 720 dents ; 8,633 km ; 24 dents seulement sont dessinées, pour la lisibilité */
    function retour(f) { var s = f * 2 * D / C * N, d = Math.abs(s - Math.round(s)); return Math.max(0, 1 - 2 * d); }   /* fraction de lumière qui repasse : la roue a tourné de s périodes de dents pendant l'aller-retour ; nulle pour une demi-période (creux et dents de même largeur) */
    function dentee(ctx, x, y, R, n, a, prof) {   /* roue dentée vue de face : n dents (créneaux) de profondeur prof */
      ctx.beginPath(); for (var k = 0; k < n; k++) { var a0 = a + k * 2 * Math.PI / n, a1 = a0 + Math.PI / n; ctx.arc(x, y, R, a0, a1); ctx.arc(x, y, R - prof, a1, a1 + Math.PI / n); } ctx.closePath();
      var g = ctx.createRadialGradient(x - R * 0.3, y - R * 0.3, R * 0.1, x, y, R); g.addColorStop(0, '#E2E8F0'); g.addColorStop(1, '#64748B'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#334155'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#475569'; ctx.beginPath(); ctx.arc(x, y, R * 0.16, 0, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = 'rgba(51,65,85,0.5)'; ctx.lineWidth = 2; for (var r = 0; r < 6; r++) { var b = a + r * Math.PI / 3; ctx.beginPath(); ctx.moveTo(x + R * 0.18 * Math.cos(b), y + R * 0.18 * Math.sin(b)); ctx.lineTo(x + (R - prof - 4) * Math.cos(b), y + (R - prof - 4) * Math.sin(b)); ctx.stroke(); }
    }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, f = S.f, b = retour(f), two = true, hs = two ? H * 0.62 : H * 0.58, sol = hs - 26, yb = hs * 0.36, cx = Math.min(210, W * 0.42), R = Math.min(60, hs * 0.26, W * 0.13), cy = yb + R - 5, xm = W - 40, ox = Math.min(64, W * 0.14);
      var gc = ctx.createLinearGradient(0, 0, 0, H); gc.addColorStop(0, '#020617'); gc.addColorStop(1, '#1E1B4B'); ctx.fillStyle = gc; ctx.fillRect(0, 0, W, H);   /* nuit étoilée de 1849 */
      ETOILES.slice(0, 70).forEach(function (e2) { ctx.fillStyle = 'rgba(255,255,255,' + e2[2] * 0.7 + ')'; ctx.fillRect(e2[0] * W, e2[1] * sol * 0.6, 1.2, 1.2); });
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.moveTo(0, sol); ctx.quadraticCurveTo(W * 0.15, sol - 22, W * 0.35, sol - 8); ctx.quadraticCurveTo(W * 0.6, sol + 4, W * 0.78, sol - 26); ctx.quadraticCurveTo(W * 0.9, sol - 46, W, sol - 36); ctx.lineTo(W, hs); ctx.lineTo(0, hs); ctx.fill();   /* collines de Suresnes et de Montmartre */
      txt(ctx, 'Suresnes', W * 0.23, sol + 12, { size: 11.5, col: '#a9b4d2' }); txt(ctx, 'Montmartre', W * 0.86, sol + 14, { size: 11.5, col: '#a9b4d2' });
      var gA = ctx.createLinearGradient(0, yb - 3, 0, yb + 3); gA.addColorStop(0, 'rgba(253,224,71,0)'); gA.addColorStop(0.5, 'rgba(253,224,71,0.95)'); gA.addColorStop(1, 'rgba(253,224,71,0)'); ctx.fillStyle = gA; ctx.fillRect(ox + 24, yb - 3, xm - ox - 23, 6);   /* faisceau aller, jusqu'au miroir */
      ctx.fillStyle = 'rgba(253,224,71,' + (0.08 + 0.3 * b) + ')'; ctx.fillRect(ox - 14, yb - 5, 38, 10);   /* faisceau retour, vers l'œil */
      ctx.save(); ctx.globalAlpha = 0.95; dentee(ctx, cx, cy, R, NV, S.ang, R * 0.18); ctx.restore();
      var gl = ctx.createRadialGradient(cx, yb, 0, cx, yb, 9); gl.addColorStop(0, 'rgba(255,255,255,0.9)'); gl.addColorStop(1, 'rgba(253,224,71,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(cx, yb, 9, 0, 2 * Math.PI); ctx.fill();
      var gmr = ctx.createLinearGradient(xm, 0, xm + 8, 0); gmr.addColorStop(0, '#F8FAFC'); gmr.addColorStop(1, '#94A3B8'); ctx.fillStyle = gmr; ctx.fillRect(xm, yb - 24, 8, 48); ctx.fillStyle = '#475569'; ctx.fillRect(xm + 3, yb + 24, 3, sol - yb - 40); txt(ctx, 'miroir', xm + 4, yb - 32, { size: 12, col: '#CBD5E1' });
      txt(ctx, '\u2190 8,6 km, ici très raccourcis \u2192', (cx + R + xm) / 2, yb - 14, { size: 12, col: '#cfd6f5' });
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ox + 12, yb - 16); ctx.lineTo(ox + 30, yb + 16); ctx.stroke();   /* lame semi-réfléchissante */
      ctx.fillStyle = '#FEF3C7'; ctx.beginPath(); ctx.arc(ox + 21, sol - 14, 7, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = 'rgba(253,224,71,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ox + 21, sol - 21); ctx.lineTo(ox + 21, yb + 6); ctx.stroke(); txt(ctx, 'source', ox + 21, sol + 2, { size: 11.5, col: '#CBD5E1' });
      oeil(ctx, ox - 28, yb, 0, .6);
      ctx.fillStyle = '#0B1120'; ctx.fillRect(0, hs, W, H - hs); ctx.fillStyle = 'rgba(148,163,184,0.3)'; ctx.fillRect(0, hs, W, 1);   /* bandeau du bas : ce que l'on mesure */
      var vx = two ? W * 0.16 : W * 0.25, vy = hs + (H - hs) / 2 - 6, vr = Math.min(44, (H - hs) / 2 - 20);   /* ce que voit l'observateur, dans sa lunette */
      ctx.save(); ctx.beginPath(); ctx.arc(vx, vy, vr, 0, 2 * Math.PI); ctx.fillStyle = '#000'; ctx.fill(); ctx.clip(); var gv = ctx.createRadialGradient(vx, vy, 0, vx, vy, vr * 0.7); gv.addColorStop(0, 'rgba(255,250,220,' + b + ')'); gv.addColorStop(0.35, 'rgba(253,224,71,' + (0.85 * b) + ')'); gv.addColorStop(1, 'rgba(253,224,71,0)'); ctx.fillStyle = gv; ctx.fillRect(vx - vr, vy - vr, 2 * vr, 2 * vr); ctx.restore();
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(vx, vy, vr + 2, 0, 2 * Math.PI); ctx.stroke(); txt(ctx, 'dans la lunette\u00A0: ' + Math.round(100 * b) + '\u00A0%', vx, vy + vr + 16, { size: 12, col: '#E2E8F0' });
      var gx = two ? W * 0.4 : W * 0.5, gw = two ? W * 0.52 : W * 0.44, gy = hs + 22, gh = H - hs - 56, X = function (v) { return gx + v / 30 * gw; }, Y = function (v) { return gy + gh - v * gh; };   /* luminosité en fonction de la vitesse de rotation */
      ctx.strokeStyle = 'rgba(148,163,184,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
      ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 2; ctx.beginPath(); for (var k = 0; k <= 300; k++) { var fv = 30 * k / 300; if (k) { ctx.lineTo(X(fv), Y(retour(fv))); } else { ctx.moveTo(X(fv), Y(retour(fv))); } } ctx.stroke();
      ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.arc(X(f), Y(b), 4.5, 0, 2 * Math.PI); ctx.fill();
      [0, 10, 20, 30].forEach(function (v) { txt(ctx, String(v), X(v), gy + gh + 11, { size: 11.5, col: '#cfd6f5' }); }); txt(ctx, 'tours par seconde', gx + gw, gy + gh + 22, { size: 11.5, col: '#cfd6f5', align: 'right' }); txt(ctx, 'lumière revenue', gx + 12, gy - 11, { size: 11.5, col: '#cfd6f5', align: 'left' });
    }
    return {
      build: function (el, I) { var s = I.s; el.innerHTML = corps([curseur('f', 'rotation', 0, 30, 0, .1)]); s.o = toile($('.mw-cv', el), 900, 470, 640); s.f = 0; s.ang = 0; gliss(el, function (n, v) { s.f = v; s.main = true; }); },
      enter: function (el, I) { I.s.tp = null; I.s.u = -5; I.s.main = false; I.s.f = 0; $('[data-c]', el).value = 0; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t), b; s.u += dt; if (!s.main && s.u > 0 && s.f < 12.1) { s.f = Math.min(12.1, s.f + dt * 1.7); $('[data-c]', el).value = s.f; } s.ang += dt * 2 * Math.PI * s.f / 12; S = s; b = retour(s.f); $('[data-v]', el).textContent = fmt(s.f, 1) + ' tours/s';
        s.o.ctx.clearRect(0, 0, 640, s.o.H); cadreRond(s.o, function () { draw(s.o); });
        message(el, s, b < .05 ? '<b>Extinction !</b> Pendant l’aller-retour (17,3 km), une dent a pris la place du creux.<br>Δt = 1 / (2 × 720 × 12,1) ≈ 5,7 × 10⁻⁵ s, donc c ≈ 3,0 × 10⁸ m/s.' : s.f < 1 ? 'La lumière passe par un creux, fait l’aller-retour, puis repasse par le même creux.<br>Et si la roue tourne plus vite ?' : 'Pendant l’aller-retour de la lumière, la roue a un peu tourné :<br>une partie de la lumière revient sur une dent.');
      }
    };
  })());

  /* ------------------------------------------------------------------ la lumière piégée dans une fibre optique (page de cours) */
  SonW.def('fibre', (function () {
    var N1 = 1.50, N2 = 1.35, IC = Math.asin(N2 / N1), S;   /* angle critique cœur-gaine : 64° */
    function geo(o) { var W = o.W, H = o.H, w = 8, yc = H * 0.32, Rb = 28 + (1 - S.c / 100) * Math.min(200, H * 0.55), Ls = Math.max(110, Math.min(W * 0.4, 380, W - Rb - 110)), tot = 64 + Ls + Rb + 24, x0 = Math.max(70, (W - tot) / 2 + 64), xA = x0 + Ls; return { W: W, H: H, w: w, yc: yc, Rb: Rb, xA: xA, x0: x0, C: [xA, yc + Rb], yEnd: H - 14 }; }   /* fibre centrée horizontalement ; cœur fin : avec la courbure initiale, un rayon dans l'axe reste piégé */   /* cœur fin : avec la courbure initiale, un rayon dans l'axe reste piégé */
    function tracerF(g) {   /* lancer de rayon dans la fibre : réflexions sur les parois droites et courbes */
      var th = Math.asin(Math.sin(rad(S.a)) / N1), p = [g.x0, g.yc], d = [Math.cos(th), -Math.sin(th)], pts = [p.slice()], esc = null, imin = 90, lieu = '';
      for (var k = 0; k < 3000; k++) {
        var best = null;
        function essai(tt, nrm, ok) { if (tt > 1e-6 && (!best || tt < best[0]) && ok) { best = [tt, nrm]; } }
        [g.yc - g.w, g.yc + g.w].forEach(function (yy, s) { if (Math.abs(d[1]) > 1e-9) { var tt = (yy - p[1]) / d[1], x = p[0] + d[0] * tt; essai(tt, [0, s ? 1 : -1], x >= g.x0 - 1 && x <= g.xA + 6); } });   /* parois du premier tronçon droit */
        [g.C[0] + g.Rb - g.w, g.C[0] + g.Rb + g.w].forEach(function (xx, s) { if (Math.abs(d[0]) > 1e-9) { var tt = (xx - p[0]) / d[0], y = p[1] + d[1] * tt; essai(tt, [s ? 1 : -1, 0], y >= g.C[1] - 6 && y <= g.yEnd + 50); } });   /* parois du second tronçon droit */
        [g.Rb - g.w, g.Rb + g.w].forEach(function (r) { var fx = p[0] - g.C[0], fy = p[1] - g.C[1], b = fx * d[0] + fy * d[1], c = fx * fx + fy * fy - r * r, D = b * b - c; if (D < 0) { return; } [-b - Math.sqrt(D), -b + Math.sqrt(D)].forEach(function (tt) { var x = p[0] + d[0] * tt - g.C[0], y = p[1] + d[1] * tt - g.C[1], phi = Math.atan2(x, -y); essai(tt, [x / r, y / r], phi >= -0.04 && phi <= Math.PI / 2 + 0.04);   /* domaines qui se recouvrent un peu aux raccords : aucun rayon ne passe entre deux parois */ }); });   /* parois du coude */
        if (!best) { if (d[1] > 0) { var tf = (g.yEnd - p[1]) / d[1]; pts.push([p[0] + d[0] * tf, g.yEnd]); } return { pts: pts, esc: null, imin: imin }; }   /* plus aucune paroi devant : la lumière file jusqu'au bout de la fibre */
        var q = [p[0] + d[0] * best[0], p[1] + d[1] * best[0]];
        if (q[1] > g.yEnd) { var te = (g.yEnd - p[1]) / d[1]; pts.push([p[0] + d[0] * te, g.yEnd]); return { pts: pts, esc: null, imin: imin }; }   /* la lumière sort au bout de la fibre */
        pts.push(q); var nrm = best[1], cs = d[0] * nrm[0] + d[1] * nrm[1], inc = Math.acos(Math.min(1, Math.abs(cs))); imin = Math.min(imin, deg(inc)); lieu = q[0] <= g.xA + 1 ? 'dans la première partie droite' : (q[1] >= g.C[1] - 1 ? 'dans la partie verticale' : 'dans le coude');
        if (inc < IC) { var outw = cs > 0 ? nrm : [-nrm[0], -nrm[1]], c2 = Math.abs(cs), s2 = N1 / 1.0 * Math.sqrt(1 - c2 * c2), tg = [d[0] - cs * nrm[0], d[1] - cs * nrm[1]], mt = Math.hypot(tg[0], tg[1]) || 1; tg = [tg[0] / mt, tg[1] / mt]; var so = Math.min(0.999, s2), co = Math.sqrt(1 - so * so), dout = [tg[0] * so + outw[0] * co, tg[1] * so + outw[1] * co]; esc = [q, [q[0] + dout[0] * 2000, q[1] + dout[1] * 2000], deg(inc), lieu]; return { pts: pts, esc: esc, imin: imin }; }   /* la lumière sort de la fibre (réfractée vers l'air) et file jusqu'au bord du dessin */   /* incidence trop faible : la lumière s'échappe de la fibre */
        d = [d[0] - 2 * cs * nrm[0], d[1] - 2 * cs * nrm[1]]; p = q;
      }
      return { pts: pts, esc: esc, imin: imin };
    }
    function draw(o) {
      var ctx = o.ctx, g = geo(o), W = g.W, H = g.H, R = tracerF(g); var chemin = R.pts.slice(), fuite = !!R.esc, t = S.u; S.R = R; if (R.esc) { chemin.push(R.esc[1]); }
      var gf = ctx.createLinearGradient(0, 0, 0, H); gf.addColorStop(0, '#0B1120'); gf.addColorStop(1, '#111827'); ctx.fillStyle = gf; ctx.fillRect(0, 0, W, H);
      function tubeF(w, col) { ctx.strokeStyle = col; ctx.lineWidth = 2 * w; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(g.x0, g.yc); ctx.lineTo(g.xA, g.yc); ctx.arc(g.C[0], g.C[1], g.Rb, -Math.PI / 2, 0); ctx.lineTo(g.C[0] + g.Rb, g.yEnd); ctx.stroke(); }
      tubeF(g.w + 12, '#334155'); tubeF(g.w + 10, '#475569'); tubeF(g.w + 6, 'rgba(148,163,184,0.55)'); tubeF(g.w, 'rgba(165,243,252,0.22)');   /* gaine protectrice, gaine optique, cœur */
      tubeF(1, 'rgba(255,255,255,0.12)');
      var L = 0, seg = []; for (var i = 1; i < chemin.length; i++) { var l = Math.hypot(chemin[i][0] - chemin[i - 1][0], chemin[i][1] - chemin[i - 1][1]); seg.push(l); L += l; }
      var s = (t * 260) % (L + 120), acc = 0, pulse = null;
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(248,113,113,0.22)'; ctx.lineWidth = 1.5; ctx.beginPath(); chemin.forEach(function (q, i) { if (i) { ctx.lineTo(q[0], q[1]); } else { ctx.moveTo(q[0], q[1]); } }); ctx.stroke();   /* tout le trajet, en pâle */
      ctx.strokeStyle = 'rgba(252,165,165,0.95)'; ctx.lineWidth = 2.4; ctx.shadowColor = 'rgba(248,113,113,0.9)'; ctx.shadowBlur = 8; ctx.beginPath(); ctx.moveTo(chemin[0][0], chemin[0][1]);
      for (i = 1; i < chemin.length; i++) { if (acc + seg[i - 1] >= s) { var u = (s - acc) / seg[i - 1]; pulse = [chemin[i - 1][0] + (chemin[i][0] - chemin[i - 1][0]) * u, chemin[i - 1][1] + (chemin[i][1] - chemin[i - 1][1]) * u]; ctx.lineTo(pulse[0], pulse[1]); break; } ctx.lineTo(chemin[i][0], chemin[i][1]); acc += seg[i - 1]; }
      ctx.stroke(); ctx.restore();   /* la partie déjà parcourue, en vif */
      if (pulse) { var gp = ctx.createRadialGradient(pulse[0], pulse[1], 0, pulse[0], pulse[1], 13); gp.addColorStop(0, 'rgba(255,255,255,1)'); gp.addColorStop(0.3, 'rgba(248,113,113,0.9)'); gp.addColorStop(1, 'rgba(248,113,113,0)'); ctx.fillStyle = gp; ctx.beginPath(); ctx.arc(pulse[0], pulse[1], 13, 0, 2 * Math.PI); ctx.fill(); }
      if (!fuite) { var ex = g.C[0] + g.Rb, ge = ctx.createRadialGradient(ex, g.yEnd, 0, ex, g.yEnd, 26); ge.addColorStop(0, 'rgba(254,202,202,0.8)'); ge.addColorStop(1, 'rgba(248,113,113,0)'); ctx.fillStyle = ge; ctx.beginPath(); ctx.arc(ex, g.yEnd, 26, 0, Math.PI); ctx.fill(); }   /* la lumière sort au bout de la fibre */
      else { ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(R.esc[0][0], R.esc[0][1], 9, 0, 2 * Math.PI); ctx.stroke();   /* l'endroit où la lumière s'échappe */
        var e0 = R.esc[0], de = [R.esc[1][0] - e0[0], R.esc[1][1] - e0[1]], me = Math.hypot(de[0], de[1]); de = [de[0] / me, de[1] / me]; var pe = [de[1], -de[0]]; if (pe[1] > 0) { pe = [-pe[0], -pe[1]]; }  }   /* étiquette à côté du rayon, pas dessus */
      var gl = ctx.createLinearGradient(0, -9, 0, 9); gl.addColorStop(0, '#cfd6f5'); gl.addColorStop(0.5, '#F1F5F9'); gl.addColorStop(1, '#475569'); ctx.save(); ctx.translate(g.x0 - 6, g.yc); ctx.rotate(-rad(S.a)); ctx.fillStyle = gl; rr(ctx, -58, -9, 54, 18, 6); ctx.fill(); ctx.fillStyle = '#1E293B'; rr(ctx, -6, -5, 8, 10, 2); ctx.fill(); ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(-40, -9, 3, Math.PI, 0); ctx.fill(); ctx.restore();
      var lx = 14, ly = H - 62;   /* légende des indices */
      
      ctx.fillStyle = 'rgba(165,243,252,0.55)'; ctx.fillRect(lx + 10, ly + 10, 18, 8); txt(ctx, 'cœur\u00A0: n = 1,50', lx + 36, ly + 14, { size: 12.5, col: '#E2E8F0', align: 'left' });
      ctx.fillStyle = 'rgba(148,163,184,0.75)'; ctx.fillRect(lx + 10, ly + 26, 18, 8); txt(ctx, 'gaine\u00A0: n = 1,35', lx + 36, ly + 30, { size: 12.5, col: '#E2E8F0', align: 'left' });
      txt(ctx, 'angle critique\u00A0: 64,2°', lx + 10, ly + 45, { size: 12, col: '#cfd6f5', align: 'left' });
      if (true) {   /* repères sur la fibre (la légende suffit sur téléphone) */
      var ax = Math.max(g.x0 + 40, g.xA - 150); ctx.strokeStyle = 'rgba(165,243,252,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ax, g.yc - 2); ctx.lineTo(ax + 10, g.yc - 34); ctx.stroke(); txt(ctx, 'cœur', ax + 13, g.yc - 38, { size: 12, col: '#A5F3FC', align: 'left' });
      ctx.strokeStyle = 'rgba(203,213,225,0.7)'; ctx.beginPath(); ctx.moveTo(ax + 70, g.yc + g.w + 4); ctx.lineTo(ax + 80, g.yc + g.w + 34); ctx.stroke(); txt(ctx, 'gaine', ax + 83, g.yc + g.w + 38, { size: 12, col: '#CBD5E1', align: 'left' });
      }
    }
    return {
      build: function (el, I) { var s = I.s; el.innerHTML = corps([curseur('a', 'angle d’entrée', 0, 60, 13), curseur('c', 'courbure', 0, 100, 20)]); s.o = toile($('.mw-cv', el), 900, 404, 640); s.a = 13; s.c = 20; gliss(el, function (n, v) { s[n] = v; }); },
      enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
      tick: function (el, I, t) {
        var s = I.s; s.u += horloge(s, t); S = s; s.o.ctx.clearRect(0, 0, 640, s.o.H); cadreRond(s.o, function () { draw(s.o); }); $('[data-v="a"]', el).textContent = s.a + '°'; $('[data-v="c"]', el).textContent = s.c < 30 ? 'faible' : s.c < 70 ? 'moyenne' : 'forte';
        message(el, s, s.R.esc ? 'Le rayon atteint la gaine avec un angle incident de ' + s.R.esc[2].toFixed(1).replace('.', ',') + '°, inférieur à 64,2° :<br>il est réfracté et <span class="ko">s’échappe</span>.' : 'À chaque rebond, l’angle incident dépasse l’angle critique (64,2°) :<br>réflexion totale, la lumière reste <span class="ok">piégée</span> dans le cœur.');
      }
    };
  })());

  /* ------------------------------------------------------------------ les mirages (page de cours) : data-t = chaud (route) ou froid (mer) */
  SonW.def('mirage', (function () {
    var type, S, cache = {};
    var P = { chaud: [0.012, 8], froid: [0.02, 60] };   /* variation d'indice et épaisseur de la couche : très exagérées, pour que la courbure se voie */
    function n(h) { var K = P[type][0], LC = P[type][1]; return type === 'chaud' ? 1 + K * (1 - Math.exp(-h / LC)) : 1 + K * Math.exp(-h / LC); }
    function dn(h) { var K = P[type][0], LC = P[type][1]; return type === 'chaud' ? K / LC * Math.exp(-h / LC) : -K / LC * Math.exp(-h / LC); }   /* dérivée de l'indice par rapport à la hauteur */
    function traj(x0, h0, th, xmax) {   /* intégration de la trajectoire d'un rayon (vers la droite) dans l'air stratifié */
      var x = x0, h = h0, tx = Math.cos(th), th2 = Math.sin(th), pts = [[x, h]], ds = 2;
      for (var k = 0; k < 2000 && x < xmax; k++) { var gn = dn(h), nn = n(h), c = gn * th2; tx += (-c * tx) / nn * ds; th2 += (gn - c * th2) / nn * ds; var m = Math.hypot(tx, th2); tx /= m; th2 /= m; x += tx * ds; h += th2 * ds; if (h <= 0) { pts.push([x, 0]); return pts; } if (k % 3 === 0) { pts.push([x, h]); } if (h > 400) { break; } }
      pts.push([x, h]); return pts;
    }
    function bateau(ctx, x, Y, al) { ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.moveTo(x - 26, Y(10)); ctx.lineTo(x + 26, Y(10)); ctx.lineTo(x + 18, Y(0)); ctx.lineTo(x - 18, Y(0)); ctx.fill(); ctx.fillStyle = '#B91C1C'; ctx.fillRect(x - 26, Y(10), 52, 2); ctx.fillStyle = '#475569'; ctx.fillRect(x - 1.5, Y(44), 3, 34); ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.moveTo(x + 2, Y(42)); ctx.lineTo(x + 20, Y(14)); ctx.lineTo(x + 2, Y(14)); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 2, Y(38)); ctx.lineTo(x - 15, Y(14)); ctx.lineTo(x - 2, Y(14)); ctx.fill(); ctx.restore(); }
    function voit(ctx, x, Y, al) { ctx.save(); ctx.globalAlpha = al; auto(ctx, x - 6, Y(0), -.9 < 0 ? .9 : 1); ctx.restore(); }
    function mirs(br, directe) { return br.filter(function (b) { return b !== directe && b.length >= 3; }); }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, G = H - 92, xe = 46, he = 40, xo = W - 70, D = 760, SX = function (x) { return xe + x * (xo - xe) / D; }, Y = function (h) { return G - h; }, chaud = type === 'chaud';   /* les rayons sont calculés sur une distance fixe D, puis le dessin est comprimé horizontalement : même résultat sur ordinateur et sur téléphone */
      
      var gc = ctx.createLinearGradient(0, 0, 0, G); gc.addColorStop(0, chaud ? '#2a5ba8' : '#4a5c80'); gc.addColorStop(1, chaud ? '#7fa9d8' : '#93a5c4'); ctx.fillStyle = gc; ctx.fillRect(0, 0, W, G);
      if (chaud) { var gs = ctx.createRadialGradient(W * 0.8, 30, 2, W * 0.8, 30, 40); gs.addColorStop(0, '#FFFFFF'); gs.addColorStop(0.3, 'rgba(254,240,138,0.9)'); gs.addColorStop(1, 'rgba(254,240,138,0)'); ctx.fillStyle = gs; ctx.beginPath(); ctx.arc(W * 0.8, 30, 40, 0, 2 * Math.PI); ctx.fill(); }
      ctx.fillStyle = chaud ? 'rgba(146,64,14,0.25)' : 'rgba(51,65,85,0.25)'; ctx.beginPath(); ctx.moveTo(0, G); for (var x = 0; x <= W; x += 20) { ctx.lineTo(x, G - 10 - 8 * Math.sin(x / 70) - 5 * Math.sin(x / 23)); } ctx.lineTo(W, G); ctx.fill();   /* collines lointaines */
      if (true) { for (var c = 0; c < 8; c++) { var h0 = c * 6, a = 0.3 * Math.exp(-h0 / (chaud ? 14 : 40)); ctx.fillStyle = chaud ? 'rgba(249,115,22,' + a + ')' : 'rgba(30,64,175,' + a + ')'; ctx.fillRect(0, Y(h0 + 6), W, 6); }
        ctx.strokeStyle = chaud ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1; for (var w = 0; w < 4; w++) { ctx.beginPath(); for (x = 0; x <= W; x += 8) { ctx.lineTo(x, Y(3 + w * 5) + Math.sin(x / 14 + w + t * 3) * 1.5); } ctx.stroke(); } }   /* air qui ondule */
      if (chaud) { var gr = ctx.createLinearGradient(0, G, 0, H); gr.addColorStop(0, '#6B7280'); gr.addColorStop(1, '#374151'); ctx.fillStyle = gr; ctx.fillRect(0, G, W, H - G); ctx.fillStyle = '#FDE68A'; for (var b = 0; b < W; b += 52) { ctx.fillRect(b, G + 40, 26, 3); } }
      else { var gm = ctx.createLinearGradient(0, G, 0, H); gm.addColorStop(0, '#0E7490'); gm.addColorStop(1, '#164E63'); ctx.fillStyle = gm; ctx.fillRect(0, G, W, H - G); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; for (var v = 0; v < 6; v++) { ctx.beginPath(); for (x = 0; x <= W; x += 10) { ctx.lineTo(x, G + 10 + v * 13 + Math.sin(x / 18 + v) * 1.5); } ctx.stroke(); } }
      var hObj = chaud ? 60 : 44, obj = chaud ? voit : bateau, t = S.u;
      obj(ctx, xo, Y, 1);
      if (!cache[type]) { var R = [];   /* rayons tracés depuis l'œil (principe du retour inverse) : direction de départ, trajet, hauteur atteinte au niveau de l'objet */
      for (var th = -0.2; th <= 0.2; th += 0.0015) { var pts = traj(0, he, th, D), f = pts[pts.length - 1]; if (f[0] >= D - 1 && f[1] > 0 && f[1] <= hObj) { R.push([th, pts, f[1]]); } }
      var br = [], cur = []; R.forEach(function (r) { if (cur.length > 1) { var s0 = Math.sign(cur[cur.length - 1][2] - cur[cur.length - 2][2]), s1 = Math.sign(r[2] - cur[cur.length - 1][2]); if (s0 && s1 && s0 !== s1) { br.push(cur); cur = [cur[cur.length - 1]]; } } cur.push(r); }); if (cur.length) { br.push(cur); }   /* branches : on coupe là où la hauteur atteinte change de sens */
      var directe = chaud ? br.reduce(function (m, b) { return !m || b[b.length - 1][0] > m[m.length - 1][0] ? b : m; }, null) : null;   /* vue directe : la branche qui part le plus haut */
      cache[type] = [br, directe, mirs(br, directe)]; } br = cache[type][0]; directe = cache[type][1];
      var RAY = '#FFE45C';   /* une seule couleur pour les rayons de lumière ; les prolongements imaginés par l'œil sont dans la même couleur, en pointillés */
      var DIRECT = '#ffffff';   /* rayons directs, de l'arbre à l'œil sans passer près du sol */
      function trace(r, col) {   /* rayon réel, de l'objet vers l'œil, avec un halo discret et une flèche */
        col = col || RAY; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalAlpha = 0.1; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); r[1].forEach(function (q, i) { if (i) { ctx.lineTo(SX(q[0]), Y(q[1])); } else { ctx.moveTo(SX(q[0]), Y(q[1])); } }); ctx.stroke(); ctx.globalAlpha = 1; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        var k = Math.floor(r[1].length * 0.5), a = r[1][k + 1] || r[1][k], b = r[1][k]; vec(ctx, SX(a[0]), Y(a[1]), SX(b[0]), Y(b[1]), col, 1.4, 11);   /* la lumière va de l'objet vers l'œil */
      }
      function hApp(r) { return he + Math.tan(r[0]) * D; }   /* hauteur où l'œil croit voir le point : dans le prolongement du rayon reçu */
      function viser(b, h) {   /* direction de départ, dans une branche, du rayon qui atteint la hauteur h de l'objet */
        for (var i = 1; i < b.length; i++) { var a = b[i - 1], c = b[i]; if ((a[2] - h) * (c[2] - h) <= 0 && a[2] !== c[2]) { var th = a[0] + (c[0] - a[0]) * (h - a[2]) / (c[2] - a[2]), pts = traj(0, he, th, D); return [th, pts, h]; } }
        return null;
      }
      var mir = cache[type][2], hs = [];
      mir.forEach(function (b) {   /* deux points de l'objet, vus à la fois directement et par le mirage */
        var lo = Math.min.apply(null, b.map(function (r) { return r[2]; })), hi = Math.max.apply(null, b.map(function (r) { return r[2]; }));
        if (directe) { lo = Math.max(lo, Math.min.apply(null, directe.map(function (r) { return r[2]; }))); hi = Math.min(hi, Math.max.apply(null, directe.map(function (r) { return r[2]; }))); }
        hs = [lo + 0.2 * (hi - lo), lo + 0.85 * (hi - lo)];
      });
      if (directe) { hs.forEach(function (h) { var r = viser(directe, h); if (r) { trace(r, DIRECT); } }); }   /* rayons directs, au second plan */
      mir.forEach(function (b) {
        var ext = [b[0], b[b.length - 1]];
        var r1 = ext[0], r2 = ext[1], B = (hApp(r2) - hApp(r1)) / (r2[2] - r1[2]), A = hApp(r1) - B * r1[2];   /* correspondance linéaire hauteur réelle -> hauteur apparente */
        var y1 = Y(Math.max(hApp(r1), hApp(r2))), y2 = Y(Math.min(hApp(r1), hApp(r2))), mg = 14, ow = 120, oh = Math.ceil(y2 - y1 + 2 * mg);
        var oc = document.createElement('canvas'), dpr = window.devicePixelRatio || 1; oc.width = Math.round(ow * dpr); oc.height = Math.round(oh * dpr); var c2 = oc.getContext('2d'); c2.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (chaud) { var gh = c2.createRadialGradient(ow / 2, oh / 2, 4, ow / 2, oh / 2, ow * 0.5); gh.addColorStop(0, 'rgba(191,219,254,0.85)'); gh.addColorStop(0.6, 'rgba(191,219,254,0.45)'); gh.addColorStop(1, 'rgba(191,219,254,0)'); c2.fillStyle = gh; c2.fillRect(0, 0, ow, oh); }   /* halo de ciel : la « flaque » */
        c2.save(); c2.beginPath(); c2.rect(0, mg - 2, ow, oh - 2 * mg + 4); c2.clip(); c2.translate(ow / 2 - xo, -(y1 - mg)); c2.translate(0, G - A - B * G); c2.scale(1, B); obj(c2, xo, function (h) { return G - h; }, 0.8); c2.restore();   /* seule la partie de l'objet atteinte par ces rayons forme une image */
        for (var row = 0; row < oh; row += 2) { var dx = (chaud ? 2.6 : 1.4) * Math.sin(row / 3.2 + t * 6) + 1.2 * Math.sin(row / 7 - t * 4); ctx.drawImage(oc, 0, row * dpr, ow * dpr, 2 * dpr, xo - ow / 2 + dx, y1 - mg + row, ow, 2); }   /* l'air chaud fait onduler l'image */
        hs.forEach(function (h) { var r = viser(b, h); if (!r) { return; }
          ctx.save(); ctx.setLineDash([7, 5]); ctx.strokeStyle = '#FFE45C'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(xe, Y(he)); ctx.lineTo(xo, Y(hApp(r))); ctx.stroke(); ctx.restore();   /* prolongement en ligne droite : là où l'œil croit voir ce point */
          trace(r); });   /* les deux rayons courbés, au premier plan, partant des mêmes points que les rayons directs */
      });
      oeil(ctx, xe, Y(he), 0, .72);
    }
    return {
      build: function (el, I) { el.innerHTML = corps([]); I.s.type = el.getAttribute('data-t'); I.s.o = toile($('.mw-cv', el), 900, 480, 640); }, enter: function (el, I) { I.s.tp = null; I.s.u = 0; },
      tick: function (el, I, t) { var s = I.s; s.u += horloge(s, t); S = s; type = s.type; s.o.ctx.clearRect(0, 0, 640, s.o.H); cadreRond(s.o, function () { draw(s.o); });
        message(el, s, type === 'chaud' ? 'Près de la route brûlante, les rayons se courbent et remontent vers l’œil.<br>L’œil les prolonge en ligne droite (tirets) : il voit une image <b>renversée</b>, sous la voiture.' : 'Au-dessus d’une mer froide, c’est l’inverse : les rayons se courbent vers le bas.<br>L’œil voit le bateau <b>plus haut</b> qu’il n’est.'); }
    };
  })());
})();
