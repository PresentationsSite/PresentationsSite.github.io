/*
 * Présentation « Principe d'inertie » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 * Beaucoup de dessins sont repris de la page de cours coursphychi.github.io/2nde/cours/inertie, adaptés aux diapos.
 *
 *   heroinertie  page de titre : objets qui dérivent en ligne droite, à vitesse constante
 *   iss          objets lâchés au centre d'un module de la station (chronophotographie, vecteurs vitesse)
 *   boost        moteurs allumés : vu de la station, vu des étoiles
 *   doi          système → DOI → forces ; data-ex="para|seau|balle|moto" ; data-vue="doi|forces|tout" (fragments .cpt)
 *   verticale    direction et sens du poids, devant nous et tout autour de la Terre (fragments .cpt)
 *   mesures      balance et dynamomètre : le poids en fonction de la masse (d'après le TP Masse et poids)
 *   palet        palet sur coussin d'air, glace, parquet, moquette, observé 0,6 s ou 6 s
 *   velo         balle lâchée depuis un vélo : vue du sol ou du vélo, avec ou sans inertie
 *   ourson       un ourson pousse une voiture : DOI et forces réciproques (fragments .cpt)
 *   pousse       une astronaute pousse une balle, un sac, un collègue, une caisse
 *   saut         un bonhomme saute sur une planète, qui recule ; data-choix="1" : choix de la masse de la planète
 *   terrelune    les deux forces entre la Terre et la Lune (fragment .cpt : mêmes intensités)
 *   uab          la force de A sur B et le vecteur unitaire
 *   grav         attraction gravitationnelle : masses et distance réglables
 *   poidsterre   un nounours sur la surface terrestre : la force dirigée vers le centre
 *   alt          pesanteur en fonction de l'altitude
 *   canon        le canon de Newton : la chute libre permanente
 *   chute        boule de bowling et plume, dans l'air ou dans le vide
 *   premier      vitesse d'une feuille qui tombe : les tout premiers instants
 *   dv           construire le vecteur variation de vitesse ; data-mode="chute|cercle" (fragments .cpt)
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
  /* toile de w × h pixels de diapo, dont les coordonnées de dessin vont de 0 à W en largeur (textes et traits agrandis d'autant) */
  function toile(el, w, h, W) {
    var c = document.createElement('canvas'), r = Math.min(2.5, (window.devicePixelRatio || 1) * 1.5), k = w / W;
    c.width = Math.round(w * r); c.height = Math.round(h * r); c.style.width = w + 'px'; c.style.height = h + 'px';
    el.appendChild(c); var ctx = c.getContext('2d'); ctx.scale(r * k, r * k);
    return { c: c, ctx: ctx, W: W, H: h / k };
  }
  function horloge(s, t) { if (s.tp == null) s.tp = t; var dt = clamp(t - s.tp, 0, .05); s.tp = t; return dt; }
  function etape(el) { var sec = el.closest('section'); return sec ? $$('.fragment.visible.cpt', sec).length : 0; }
  function message(el, s, m) { if (m !== s.last) { s.last = m; $('.mw-msg', el).innerHTML = m; } }
  function choisir(el, attr, val) { $$('[' + attr + ']', el).forEach(function (b) { b.classList.toggle('on', b.getAttribute(attr) === String(val)); }); }
  function corps(rangs, sansMsg) { return '<div class="mw"><div class="mw-cv"></div>' + rangs.map(function (r) { return '<div class="w-row">' + r + '</div>'; }).join('') + (sansMsg ? '' : '<div class="mw-msg"></div>') + '</div>'; }
  function clics(el, f) { el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) f(b, function (a) { return b.getAttribute(a); }); }); }

  /* ------------------------------------------------------------------ couleurs et outils de dessin */
  var VERT = '#3ee0b5', ORANGE = '#ffd932', VERT_T = '#5ff0cb', ORANGE_T = '#ffe372', ROUGE = '#ff5a6e', TRAJ = '#ff9d9d', BLEU = '#6fb0ff';
  var NAVY = '#eaf0ff', SLATE = '#cfd6f5', INK = '#ffffff', GRID2 = 'rgba(255,255,255,.22)', FONT = 'Outfit, sans-serif';
  var CLAIR = { '#B91C1C': '#ff9a8f', '#B42318': '#ff9a8f', '#A16207': '#ffe372', '#E2E8F0': '#e8eeff',  '#0C4A6E': '#d8efff', '#1D4ED8': '#a9c8ff', '#DC2626': '#ff8596' };
  function pill(ctx, s, x, y, o) {                                                // étiquette sur pastille
    o = o || {}; var sz = o.size || 12, col = CLAIR[o.col] || o.col || INK; ctx.save(); ctx.font = '600 ' + sz + 'px ' + FONT;
    var w = ctx.measureText(s).width + 14, h = sz + 8, x0 = o.align === 'left' ? x : (o.align === 'right' ? x - w : x - w / 2);
    rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || 'rgba(8,12,34,.72)'; ctx.fill();
    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x0 + w / 2, y + 0.8); ctx.restore(); return w;
  }
  function txt(ctx, s, x, y, o) {
    o = o || {}; ctx.save(); ctx.font = (o.italic ? 'italic ' : '') + (o.poids || 600) + ' ' + (o.size || 12) + 'px ' + (o.serif ? 'Georgia, serif' : FONT);
    ctx.fillStyle = o.col || INK; ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle'; ctx.fillText(s, x, y); ctx.restore();
  }
  function nomVec(ctx, s, x, y, col, size, indice) {                              // nom de vecteur surmonté d'une flèche (indice facultatif)
    ctx.save(); ctx.font = 'italic 600 ' + size + 'px Georgia, serif'; var w = ctx.measureText(s).width, w2 = 0; ctx.font = 'italic 600 ' + size * .62 + 'px Georgia, serif'; if (indice) w2 = ctx.measureText(indice).width + 1;
    var x0 = x - (w + w2) / 2; ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.shadowColor = 'rgba(6,8,22,.9)'; ctx.shadowBlur = 5;
    if (indice) ctx.fillText(indice, x0 + w + 1, y + size * .2); ctx.font = 'italic 600 ' + size + 'px Georgia, serif'; ctx.fillText(s, x0, y); ctx.restore();
    vec(ctx, x0 - 1, y - size * .95, x0 + w + w2 + 3, y - size * .95, col, 1.3, 6); return w + w2;
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
function vec(ctx, x1, y1, x2, y2, col, w, L) {   /* flèche de vecteur, tête pleine */
    var dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy); if (d < 0.5) { return; }
    L = Math.min(L || 11, d * 0.6); var ux = dx / d, uy = dy / d, W2 = L * 0.45;
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * L * 0.8, y2 - uy * L * 0.8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * L - uy * W2, y2 - uy * L + ux * W2); ctx.lineTo(x2 - ux * L + uy * W2, y2 - uy * L - ux * W2); ctx.closePath(); ctx.fill(); ctx.restore();
  }
function croix(ctx, x, y, col, s) { s = s || 4.5; ctx.save(); ctx.strokeStyle = col || ROUGE; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); ctx.restore(); }
function balle(ctx, x, y, r, alpha) {
    ctx.save(); ctx.globalAlpha = alpha === undefined ? 1 : alpha; var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
    g.addColorStop(0, '#BFDBFE'); g.addColorStop(1, '#2563EB'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
  }
function indice(i) { return String(i).split('').map(function (c) { return String.fromCharCode(8320 + +c); }).join(''); }

  function message(el, s, m) { if (m !== s.last) { s.last = m; $('.mw-msg', el).innerHTML = m.replace(/ ([?!:;])/g, '\u00a0$1').replace(/(\d) (?=(km|kg|m|s|N|%|g)\b)/g, '$1\u00a0'); } }
  var FORCE = '#ff6b5c', FORCE_T = '#ff9a8f', DV = '#b79bff', DV_T = '#cdb8ff', ROSE = '#ff8fc4';
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function quadrille(ctx, W, H, u) { ctx.strokeStyle = 'rgba(160,190,255,.1)'; ctx.lineWidth = 1; ctx.beginPath(); for (var x = u; x < W; x += u) { ctx.moveTo(x, 0); ctx.lineTo(x, H); } for (var y = u; y < H; y += u) { ctx.moveTo(0, y); ctx.lineTo(W, y); } ctx.stroke(); }
  function cadreRond(o, f) { var c = o.ctx; c.save(); rr(c, 0, 0, o.W, o.H, 16 * o.W / 880); c.clip(); f(); c.restore(); }
  /* nom de force : F surmonté d'une flèche, avec son indice (« air→système ») ; al = left | right | center */
  function nomF(ctx, ind, x, y, al, sz, col, nom) {
    sz = sz || 24; col = col || FORCE_T; nom = nom || 'F'; ctx.save(); ctx.font = 'italic 600 ' + sz + 'px Georgia, serif'; var w1 = ctx.measureText(nom).width; ctx.font = '600 ' + sz * .6 + 'px ' + FONT; var w2 = ctx.measureText(ind).width, w = w1 + w2 + 2, x0 = al === 'right' ? x - w : al === 'center' ? x - w / 2 : x;
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = col; ctx.fillText(ind, x0 + w1 + 2, y + sz * .22); ctx.font = 'italic 600 ' + sz + 'px Georgia, serif'; ctx.fillText(nom, x0, y); ctx.restore();
    vec(ctx, x0 + 1, y - sz * .92, x0 + w1 + 6, y - sz * .92, col, 1.6, 7); return w;
  }

  /* ------------------------------------------------------------------ dessins repris du cours */
  function decorCampagne(ctx, W, H, sol, sx, cam, k, nuages) {   /* ciel, nuages, champ et arbres (sx : abscisse à l'écran d'une position en m) */
    var g = ctx.createLinearGradient(0, 0, 0, sol); g.addColorStop(0, '#12305f'); g.addColorStop(1, '#4274ad'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, sol);
    nuages.forEach(function (n) { var x = ((sx(n[0]) - sx(0)) * 0.25 + n[0] * k) % (W + 200); x = (x + W + 200) % (W + 200) - 100; ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); ctx.ellipse(x, n[1] * H, 34, 11, 0, 0, 2 * Math.PI); ctx.ellipse(x + 18, n[1] * H - 7, 18, 10, 0, 0, 2 * Math.PI); ctx.fill(); });
    ctx.fillStyle = '#2b6a4d'; ctx.beginPath(); ctx.moveTo(0, sol); for (var x = 0; x <= W; x += 20) { ctx.lineTo(x, sol - 14 - 8 * Math.sin((x - (sx(0) * 0.5)) / 90)); } ctx.lineTo(W, sol); ctx.fill();
    for (var a = Math.floor((cam - 40) / 8) * 8; a < cam + W / k + 40; a += 8) { var xa = sx(a); if (xa > -30 && xa < W + 30) { ctx.fillStyle = '#6b4226'; ctx.fillRect(xa - 2, sol - 30, 4, 30); ctx.fillStyle = '#2f9e57'; ctx.beginPath(); ctx.arc(xa, sol - 38, 14, 0, 2 * Math.PI); ctx.arc(xa - 9, sol - 30, 9, 0, 2 * Math.PI); ctx.arc(xa + 9, sol - 30, 9, 0, 2 * Math.PI); ctx.fill(); } }
    var gs = ctx.createLinearGradient(0, sol, 0, H); gs.addColorStop(0, '#7a6847'); gs.addColorStop(1, '#57492f'); ctx.fillStyle = gs; ctx.fillRect(0, sol, W, H - sol);
    ctx.fillStyle = 'rgba(30,22,10,0.45)'; for (var p = Math.floor((cam - 20) / 2.5) * 2.5; p < cam + W / k + 20; p += 2.5) { var xp = sx(p); if (xp > -20 && xp < W + 20) { ctx.fillRect(xp, sol + 9, 16, 2.5); } }
  }

  function astronaute(ctx, x, y, s, ang) {   /* astronaute flottant (dessin original) */
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang || 0); ctx.scale(s, s); ctx.lineCap = 'round';
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-4, 14); ctx.lineTo(-12, 34); ctx.moveTo(4, 14); ctx.lineTo(14, 32); ctx.moveTo(-8, -6); ctx.lineTo(-24, 4); ctx.moveTo(8, -6); ctx.lineTo(22, -14); ctx.stroke();
    ctx.fillStyle = '#1E3A8A'; rr(ctx, -11, -12, 22, 30, 9); ctx.fill(); ctx.fillStyle = '#60A5FA'; ctx.fillRect(-11, 2, 22, 3);
    ctx.fillStyle = '#FCD9B6'; ctx.beginPath(); ctx.arc(0, -22, 9, 0, 2 * Math.PI); ctx.fill(); ctx.fillStyle = '#7C2D12'; ctx.beginPath(); ctx.arc(0, -25, 9, Math.PI, 2 * Math.PI); ctx.fill();
    ctx.restore();
  }
  /* tirage au hasard, mais toujours le même (les points ne sautent pas d'une image à l'autre) */
  function hasard(g) { return function () { g = (g + 0x6D2B79F5) | 0; var t = Math.imul(g ^ (g >>> 15), 1 | g); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var ETOILES = (function () { var h = hasard(7), L = [], i, q; for (i = 0; i < 190; i++) { q = Math.pow(h(), 4); L.push([h(), h(), .3 + .35 * h() + .35 * q, .45 + .35 * h() + .9 * q]); } return L; })();   /* x, y, éclat, rayon : beaucoup de petites étoiles, peu de grosses */
  function etoiles(ctx, W, H, al, k) { ETOILES.forEach(function (e) { ctx.fillStyle = 'rgba(255,255,255,' + e[2] * al + ')'; ctx.beginPath(); ctx.arc(e[0] * W, e[1] * H, e[3] * k, 0, 6.3); ctx.fill(); }); }
  function fondEspace(ctx, W, H) {
      var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#020617'); g.addColorStop(1, '#0F172A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      etoiles(ctx, W, H, 1, 1);
      var R = W * 1.6, cy = H + R - H * 0.12, ga = ctx.createRadialGradient(W * 0.5, cy, R * 0.98, W * 0.5, cy, R * 1.03);   /* limbe de la Terre */
      ga.addColorStop(0, 'rgba(56,189,248,0.0)'); ga.addColorStop(0.45, 'rgba(56,189,248,0.55)'); ga.addColorStop(1, 'rgba(56,189,248,0)'); ctx.fillStyle = ga; ctx.beginPath(); ctx.arc(W * 0.5, cy, R * 1.03, 0, 2 * Math.PI); ctx.fill();
      var gt = ctx.createLinearGradient(0, H * 0.86, 0, H); gt.addColorStop(0, '#1D4ED8'); gt.addColorStop(1, '#0B3B8C'); ctx.fillStyle = gt; ctx.beginPath(); ctx.arc(W * 0.5, cy, R, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.25)'; [[0.2, 0.93, 60], [0.55, 0.95, 90], [0.82, 0.92, 50]].forEach(function (n) { ctx.beginPath(); ctx.ellipse(W * n[0], H * n[1], n[2], 6, 0, 0, 2 * Math.PI); ctx.fill(); });
    }
  function moduleCoupe(ctx, z, W, pan) {   /* module de la station vu en coupe ; pan = 'bords' (panneaux jusqu'aux bords du canevas) ou 'attaches' */
      var e = 9, r = z.h * 0.22;
      [-1, 1].forEach(function (d) {   /* poutre et panneaux solaires de part et d'autre du module */
        var w2 = pan === 'bords' ? Math.max(14, z.x0 - 30) : z.w * 0.09, xs = pan === 'bords' ? (d < 0 ? 6 : W - 6 - w2) : (d < 0 ? z.x0 - e - 14 - w2 : z.x0 + z.w + e + 14), xh = d < 0 ? z.x0 - e : z.x0 + z.w + e, ph = z.h * 0.42, gap = 7;
        ctx.fillStyle = '#94A3B8'; ctx.fillRect(Math.min(xh, xs + w2 / 2), z.cy - 3, Math.abs(xh - (xs + w2 / 2)), 6);
        [z.cy - gap - ph, z.cy + gap].forEach(function (y) {
          var gs = ctx.createLinearGradient(xs, y, xs + w2, y + ph); gs.addColorStop(0, '#92400E'); gs.addColorStop(0.5, '#D97706'); gs.addColorStop(1, '#B45309'); ctx.fillStyle = gs; ctx.fillRect(xs, y, w2, ph);
          ctx.strokeStyle = 'rgba(15,23,42,0.45)'; ctx.lineWidth = 1; for (var c = 1; c < 5; c++) { ctx.beginPath(); ctx.moveTo(xs, y + c * ph / 5); ctx.lineTo(xs + w2, y + c * ph / 5); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(xs + w2 / 2, y); ctx.lineTo(xs + w2 / 2, y + ph); ctx.stroke();
        });
      });
      var gh = ctx.createLinearGradient(0, z.y0 - e, 0, z.y0 + z.h + e); gh.addColorStop(0, '#E2E8F0'); gh.addColorStop(0.5, '#94A3B8'); gh.addColorStop(1, '#64748B');   /* coque */
      ctx.fillStyle = gh; rr(ctx, z.x0 - e, z.y0 - e, z.w + 2 * e, z.h + 2 * e, r + e); ctx.fill();
      ctx.strokeStyle = 'rgba(15,23,42,0.25)'; ctx.lineWidth = 1; for (var b = 1; b < 6; b++) { var xb = z.x0 + b * z.w / 6; ctx.beginPath(); ctx.moveTo(xb, z.y0 - e); ctx.lineTo(xb, z.y0 - 1); ctx.moveTo(xb, z.y0 + z.h + 1); ctx.lineTo(xb, z.y0 + z.h + e); ctx.stroke(); }
      var gi = ctx.createLinearGradient(0, z.y0, 0, z.y0 + z.h); gi.addColorStop(0, '#DCE3EC'); gi.addColorStop(0.5, '#F8FAFC'); gi.addColorStop(1, '#DCE3EC');   /* intérieur */
      ctx.fillStyle = gi; rr(ctx, z.x0, z.y0, z.w, z.h, r); ctx.fill();
      ctx.save(); rr(ctx, z.x0, z.y0, z.w, z.h, r); ctx.clip();
      var n = Math.max(4, Math.round(z.w / 110));
      for (var k = 0; k < n; k++) { var x = z.x0 + 14 + k * (z.w - 28) / n, ww = (z.w - 28) / n - 8;
        ctx.fillStyle = k % 3 ? '#E2E8F0' : '#E8EDF4'; rr(ctx, x, z.y0 + 5, ww, z.h * 0.14, 5); ctx.fill(); rr(ctx, x, z.y0 + z.h * 0.86 - 5, ww, z.h * 0.14, 5); ctx.fill();
        ctx.fillStyle = ['#94A3B8', '#38BDF8', '#FBBF24', '#A3E635'][k % 4]; ctx.fillRect(x + 7, z.y0 + 12, ww * 0.28, 3); ctx.fillRect(x + ww * 0.55, z.y0 + z.h * 0.86 + 4, ww * 0.25, 3);
        ctx.fillStyle = 'rgba(15,23,42,0.08)'; ctx.fillRect(x + ww * 0.15, z.y0 + z.h * 0.86 + 12, ww * 0.6, 2); }
      ctx.strokeStyle = '#A8B3C2'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(z.x0 + 26, z.y0 + z.h * 0.2); ctx.lineTo(z.x0 + z.w - 26, z.y0 + z.h * 0.2); ctx.moveTo(z.x0 + 26, z.y0 + z.h * 0.8); ctx.lineTo(z.x0 + z.w - 26, z.y0 + z.h * 0.8); ctx.stroke();
      var gl = ctx.createRadialGradient(z.cx, z.cy, 10, z.cx, z.cy, z.w * 0.6); gl.addColorStop(0, 'rgba(255,255,255,0.35)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gl; ctx.fillRect(z.x0, z.y0, z.w, z.h);
      ctx.restore(); ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.5; rr(ctx, z.x0, z.y0, z.w, z.h, r); ctx.stroke();
    }
  function dessinObjet(ctx, ob, x, y, al) {   /* les objets : balle, stylo, boule d'eau, pomme, petit cube */
      ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y);
      if (ob.type === 'balle') { var g = ctx.createRadialGradient(-3, -3, 1, 0, 0, 8); g.addColorStop(0, '#FEF3C7'); g.addColorStop(1, '#EA580C'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, 2 * Math.PI); ctx.fill(); }
      else if (ob.type === 'eau') { var g2 = ctx.createRadialGradient(-3, -3, 1, 0, 0, 10); g2.addColorStop(0, 'rgba(255,255,255,0.95)'); g2.addColorStop(1, 'rgba(14,165,233,0.75)'); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(0, 0, 9, 0, 2 * Math.PI); ctx.fill(); }
      else if (ob.type === 'pomme') { ctx.fillStyle = '#DC2626'; ctx.beginPath(); ctx.arc(-3, 1, 6.5, 0, 2 * Math.PI); ctx.arc(3, 1, 6.5, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(1, -9); ctx.stroke(); ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.ellipse(4, -8, 3.5, 1.8, -0.4, 0, 2 * Math.PI); ctx.fill(); }
      else if (ob.type === 'cube') { ctx.rotate(ob.ang); ctx.fillStyle = '#7C3AED'; rr(ctx, -6, -6, 12, 12, 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-6, -6, 12, 3); }
      else { ctx.rotate(ob.ang); ctx.fillStyle = '#1D4ED8'; rr(ctx, -12, -2.2, 20, 4.4, 2); ctx.fill(); ctx.fillStyle = '#E5E7EB'; ctx.beginPath(); ctx.moveTo(8, -2.2); ctx.lineTo(13, 0); ctx.lineTo(8, 2.2); ctx.fill(); }
      ctx.restore();
    }

  var TERRE_CACHE = {};
  var TERRE_CONT = {
    afrique: [[-17,21],[-16,28],[-10,32],[-5,36],[10,37],[11,33],[20,32],[32,31],[34,28],[43,12],[51,12],[48,4],[40,-4],[40,-15],[35,-24],[32,-29],[27,-34],[20,-35],[18,-30],[15,-23],[12,-17],[13,-8],[9,-1],[9,4],[5,6],[-2,5],[-8,4],[-13,8],[-17,14]],
    europe: [[-9,37],[-9,43],[-2,44],[-5,48],[2,51],[5,53],[8,57],[5,59],[5,62],[14,67],[20,70],[28,71],[31,69],[40,66],[44,68],[60,69],[60,55],[50,47],[40,47],[36,45],[30,45],[28,41],[23,40],[24,36],[22,37],[19,40],[16,38],[12,44],[8,44],[3,43],[-1,37]],
    arabie: [[34,28],[36,33],[42,37],[48,30],[56,26],[60,22],[52,17],[45,13],[43,15],[39,22]],
    asie: [[60,69],[75,72],[90,75],[110,73],[110,50],[100,40],[90,28],[80,24],[72,22],[66,25],[60,25],[56,26],[48,30],[42,37],[36,45],[40,47],[50,47],[60,55]],
    inde: [[68,24],[72,21],[73,16],[77,8],[80,13],[81,17],[87,22],[90,26],[80,28],[72,27]],
    madagascar: [[44,-25],[47,-25],[50,-15],[49,-12],[44,-16]],
    amsud: [[-35,-5],[-40,-3],[-50,0],[-60,8],[-70,12],[-77,8],[-80,-2],[-75,-15],[-70,-20],[-72,-35],[-68,-50],[-65,-55],[-58,-38],[-48,-26],[-40,-22],[-39,-13]],
    groenland: [[-45,60],[-40,65],[-22,70],[-20,77],[-30,83],[-55,82],[-60,76],[-53,68]]
  };
  var TERRE_DESERTS = [[10, 23, 22, 8], [45, 22, 9, 5], [20, -24, 6, 4], [62, 42, 10, 4]];   /* lon, lat, demi-largeurs (degrés) : Sahara, Arabie, Kalahari, Asie centrale */
  function terreRealiste(ctx, cx, cy, R, opt) {
    opt = opt || {}; var lon0 = opt.lon0 === undefined ? 15 : opt.lon0, lat0 = opt.lat0 === undefined ? 18 : opt.lat0, cle = Math.round(R) + ':' + lon0 + ':' + lat0, dpr = 3;
    var c = TERRE_CACHE[cle];
    if (!c) {
      var M = Math.ceil(R * 1.25), S = 2 * M; c = document.createElement('canvas'); c.width = Math.round(S * dpr); c.height = Math.round(S * dpr); var g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var x0 = M, y0 = M, rad = Math.PI / 180, sl0 = Math.sin(lat0 * rad), cl0 = Math.cos(lat0 * rad);
      function proj(lon, lat) { var l = (lon - lon0) * rad, p = lat * rad, cc = sl0 * Math.sin(p) + cl0 * Math.cos(p) * Math.cos(l); return [x0 + R * Math.cos(p) * Math.sin(l), y0 - R * (cl0 * Math.sin(p) - sl0 * Math.cos(p) * Math.cos(l)), cc]; }
      var ha = g.createRadialGradient(x0, y0, R * 0.96, x0, y0, R * 1.22); ha.addColorStop(0, 'rgba(125,211,252,0.55)'); ha.addColorStop(0.35, 'rgba(56,189,248,0.18)'); ha.addColorStop(1, 'rgba(56,189,248,0)'); g.fillStyle = ha; g.beginPath(); g.arc(x0, y0, R * 1.22, 0, 2 * Math.PI); g.fill();   /* halo d'atmosphère */
      g.save(); g.beginPath(); g.arc(x0, y0, R, 0, 2 * Math.PI); g.clip();
      var oc = g.createRadialGradient(x0 - R * 0.35, y0 - R * 0.35, R * 0.05, x0, y0, R * 1.05); oc.addColorStop(0, '#2F7FD6'); oc.addColorStop(0.55, '#1D4ED8'); oc.addColorStop(1, '#0B1E5B'); g.fillStyle = oc; g.fillRect(x0 - R, y0 - R, 2 * R, 2 * R);   /* océans */
      g.save(); g.beginPath(); Object.keys(TERRE_CONT).forEach(function (k) { var pts = TERRE_CONT[k], vis = pts.some(function (q) { return proj(q[0], q[1])[2] > 0; }); if (!vis) { return; } var n = 0; pts.forEach(function (q) { var P = proj(q[0], q[1]); if (P[2] < 0) { var dx = P[0] - x0, dy = P[1] - y0, dd = Math.hypot(dx, dy) || 1; P = [x0 + dx / dd * R * 1.01, y0 + dy / dd * R * 1.01]; } if (n++) { g.lineTo(P[0], P[1]); } else { g.moveTo(P[0], P[1]); } }); g.closePath(); });   /* points de la face cachée ramenés sur le bord du disque */
      var tg = g.createLinearGradient(x0, y0 - R, x0, y0 + R); tg.addColorStop(0, '#3F6212'); tg.addColorStop(0.45, '#4D7C0F'); tg.addColorStop(0.7, '#65A30D'); tg.addColorStop(1, '#3F6212'); g.fillStyle = tg; g.fill(); g.clip();   /* terres, puis déserts à l'intérieur des terres seulement */
      TERRE_DESERTS.forEach(function (d) { var P = proj(d[0], d[1]); if (P[2] <= 0) { return; } var dg = g.createRadialGradient(P[0], P[1], 0, P[0], P[1], R * d[2] * rad * 1.1); dg.addColorStop(0, 'rgba(214,180,120,0.95)'); dg.addColorStop(0.7, 'rgba(194,160,100,0.7)'); dg.addColorStop(1, 'rgba(194,160,100,0)'); g.fillStyle = dg; g.beginPath(); g.ellipse(P[0], P[1], R * d[2] * rad * 1.2, R * d[3] * rad * 1.3, 0, 0, 2 * Math.PI); g.fill(); });
      g.restore();
      var pn = proj(0, 90); if (pn[2] > 0) { var pg = g.createRadialGradient(pn[0], pn[1], 0, pn[0], pn[1], R * 0.32); pg.addColorStop(0, 'rgba(255,255,255,0.95)'); pg.addColorStop(0.6, 'rgba(240,249,255,0.8)'); pg.addColorStop(1, 'rgba(240,249,255,0)'); g.fillStyle = pg; g.beginPath(); g.ellipse(pn[0], pn[1], R * 0.42, R * 0.42 * Math.max(0.2, pn[2]), 0, 0, 2 * Math.PI); g.fill(); }   /* banquise arctique */
      var ps = proj(0, -90); if (ps[2] > 0) { g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(ps[0], ps[1], R * 0.35, R * 0.35 * Math.max(0.2, ps[2]), 0, 0, 2 * Math.PI); g.fill(); }
      var NUAGES = [[-30, 45, 28, 0.35], [20, 55, 30, -0.2], [-20, 5, 35, 0.1], [40, -10, 22, 0.3], [0, -40, 40, -0.15], [70, 30, 25, 0.2], [-60, -15, 20, -0.3], [30, 10, 12, 0.5]];
      NUAGES.forEach(function (n, i) { for (var b = 0; b < 22; b++) {   /* nuages : chapelets de taches floues le long d'une courbe */
        var u = b / 21, P = proj(n[0] + (u - 0.5) * n[2] * 1.6, n[1] + Math.sin(u * Math.PI * 1.3 + n[3] * 4) * n[2] * 0.25); if (P[2] <= 0.08) { continue; }
        var rr2 = R * (0.05 + 0.04 * Math.abs(Math.sin(i * 3.1 + b * 1.3))) * (0.6 + 0.4 * P[2]), cg = g.createRadialGradient(P[0], P[1], 0, P[0], P[1], rr2); cg.addColorStop(0, 'rgba(255,255,255,' + (0.32 * P[2]).toFixed(2) + ')'); cg.addColorStop(0.5, 'rgba(255,255,255,' + (0.18 * P[2]).toFixed(2) + ')'); cg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = cg; g.beginPath(); g.ellipse(P[0], P[1], rr2 * 1.6, rr2, n[3], 0, 2 * Math.PI); g.fill(); } });
      var sp = g.createRadialGradient(x0 - R * 0.45, y0 - R * 0.45, 0, x0 - R * 0.45, y0 - R * 0.45, R * 0.5); sp.addColorStop(0, 'rgba(255,255,255,0.22)'); sp.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sp; g.fillRect(x0 - R, y0 - R, 2 * R, 2 * R);   /* reflet du Soleil */
      var nu = g.createRadialGradient(x0 - R * 0.55, y0 - R * 0.55, R * 0.4, x0 - R * 0.2, y0 - R * 0.2, R * 1.7); nu.addColorStop(0, 'rgba(2,6,23,0)'); nu.addColorStop(0.6, 'rgba(2,6,23,0.15)'); nu.addColorStop(1, 'rgba(2,6,23,0.75)'); g.fillStyle = nu; g.fillRect(x0 - R, y0 - R, 2 * R, 2 * R);   /* côté nuit */
      g.restore();
      g.strokeStyle = 'rgba(186,230,253,0.55)'; g.lineWidth = Math.max(1, R * 0.012); g.beginPath(); g.arc(x0, y0, R, Math.PI * 0.9, Math.PI * 1.75); g.stroke();   /* liseré lumineux de l'atmosphère, côté jour */
      c.M = M; TERRE_CACHE[cle] = c;
    }
    ctx.drawImage(c, cx - c.M, cy - c.M, 2 * c.M, 2 * c.M);
  }

  function personne(ctx, x, y, s, o) {   /* personne flottante, tournée vers la droite (o.dir = -1 : vers la gauche) ; (x, y) = hanches ; hauteur ≈ 92 s */
    o = o || {}; var d = o.dir || 1, haut = o.haut || '#1E3A8A', haut2 = o.haut2 || '#3B5BDB', PEAU = o.peau || '#F4CDA6', OMBRE = o.peauOmbre || '#DBA47A', CH = o.cheveux || '#7C2D12', PF = o.bas || '#2F3B57', PC = o.bas2 || '#4A5A80';
    ctx.save(); ctx.translate(x, y); ctx.scale(d * s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    function tr(col, f) { ctx.fillStyle = col; ctx.beginPath(); f(); ctx.fill(); }
    function trait(col, w, f) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); f(); ctx.stroke(); }
    function effile(p, l, col) {   /* membre effilé : largeur l[i] au point p[i], articulations arrondies */
      ctx.fillStyle = col;
      for (var i = 0; i < p.length; i++) {
        ctx.beginPath(); ctx.arc(p[i][0], p[i][1], l[i] / 2, 0, 2 * Math.PI); ctx.fill(); if (!i) { continue; }
        var a = p[i - 1], b = p[i], D = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / D / 2, ny = (b[0] - a[0]) / D / 2, u = l[i - 1], v = l[i];
        ctx.beginPath(); ctx.moveTo(a[0] + nx * u, a[1] + ny * u); ctx.lineTo(b[0] + nx * v, b[1] + ny * v); ctx.lineTo(b[0] - nx * v, b[1] - ny * v); ctx.lineTo(a[0] - nx * u, a[1] - ny * u); ctx.closePath(); ctx.fill();
      }
    }
    var EP = [1.5, -26.5], mains = o.mains ? o.mains.map(function (h) { return [(h[0] - x) * d / s, (h[1] - y) / s]; }) : null;
    function bras(h, manche, peau, dec) {   /* manche courte, avant-bras nu ; coude calculé pour que la main atteigne h */
      var e0 = [EP[0] + dec, EP[1]], a = 15, dx = h[0] - e0[0], dy = h[1] - e0[1], L = Math.min(Math.hypot(dx, dy), 2 * a - 0.01), an = Math.atan2(dy, dx), b = Math.acos(L / (2 * a));
      var co = [e0[0] + a * Math.cos(an + b), e0[1] + a * Math.sin(an + b)], m = [e0[0] + L * Math.cos(an), e0[1] + L * Math.sin(an)], q = 0.62, f = [e0[0] + (co[0] - e0[0]) * q, e0[1] + (co[1] - e0[1]) * q];
      effile([e0, co, m], [5, 4.6, 3.1], peau); effile([e0, f], [8, 7], manche); trait('rgba(255,255,255,0.35)', 0.7, function () { var ux = (co[1] - e0[1]) / a * 3.1, uy = -(co[0] - e0[0]) / a * 3.1; ctx.moveTo(f[0] + ux, f[1] + uy); ctx.lineTo(f[0] - ux, f[1] - uy); });
      ctx.save(); ctx.translate(m[0], m[1]); if (!mains) { ctx.rotate(Math.atan2(m[1] - co[1], m[0] - co[0]) + 1.2); } tr(peau, function () { ctx.ellipse(-0.3, -0.6, 1.8, 3.3, 0, 0, 2 * Math.PI); }); tr(peau, function () { ctx.ellipse(-1.6, -1.4, 1, 2.1, -0.7, 0, 2 * Math.PI); }); ctx.restore();   /* paume et pouce */
    }
    function jambe(p, col, colP) {   /* pantalon, chaussette, chausson */
      effile([[p[2][0], p[2][1] - 2], [p[2][0] - 0.4, p[2][1] + 2.6]], [4.6, 4.2], '#E7ECF7'); effile(p, [9.4, 7.4, 5.4], col);
      ctx.save(); ctx.translate(p[2][0], p[2][1] + 4); ctx.rotate(0.28); tr(colP, function () { ctx.moveTo(-3, -2.4); ctx.quadraticCurveTo(0.5, -3.4, 3, -1.8); ctx.quadraticCurveTo(8.6, -0.8, 8.8, 1.4); ctx.quadraticCurveTo(8.8, 2.4, 7, 2.4); ctx.lineTo(-2, 2.4); ctx.quadraticCurveTo(-4, 1, -3, -2.4); }); trait('rgba(30,41,59,0.55)', 0.9, function () { ctx.moveTo(-2.4, 2.4); ctx.lineTo(7.6, 2.4); }); ctx.restore();
    }
    bras(mains ? mains[0] : [15.5, -13], haut, OMBRE, 2);   /* bras de derrière */
    jambe([[-1.5, 0], [6, 15], [-3.5, 27]], PF, '#C3CDE0'); jambe([[1, 0], [11, 12.5], [5.5, 27]], PC, o.chaussons || '#FFFFFF');
    trait('rgba(15,23,42,0.22)', 0.8, function () { ctx.moveTo(10, 15.5); ctx.quadraticCurveTo(7, 15, 6.4, 13); });   /* pli du genou */
    /* cheveux de derrière : queue de cheval qui flotte (pas de pesanteur apparente dans la station) */
    if (o.femme) {
      tr(CH, function () { ctx.moveTo(-4, -53); ctx.bezierCurveTo(-9, -61, -17, -61, -21, -67); ctx.bezierCurveTo(-21.5, -61, -20, -58, -17.5, -56); ctx.bezierCurveTo(-20, -56, -22, -56.5, -24, -58.5); ctx.bezierCurveTo(-23, -52.5, -18, -50, -13, -50.4); ctx.bezierCurveTo(-15, -48.6, -17, -48, -19, -48.4); ctx.bezierCurveTo(-15, -44.6, -8, -45.5, -5, -48.5); ctx.closePath(); });
      trait('rgba(255,255,255,0.2)', 0.7, function () { ctx.moveTo(-7, -53.5); ctx.quadraticCurveTo(-13, -57.5, -18, -59.5); ctx.moveTo(-7.5, -50.8); ctx.quadraticCurveTo(-13, -52.6, -18.5, -53.6); });
    }
    /* cou, puis polo */
    tr(OMBRE, function () { ctx.moveTo(-2.4, -31); ctx.lineTo(-2.2, -40); ctx.lineTo(4, -38); ctx.lineTo(4.4, -31); ctx.closePath(); });
    var g = ctx.createLinearGradient(-9, -20, 10, -16); g.addColorStop(0, haut); g.addColorStop(1, haut2);
    tr(g, function () {
      ctx.moveTo(-6.2, 1.5); ctx.bezierCurveTo(-7, -7, -8.8, -14, -8, -24); ctx.bezierCurveTo(-7.6, -29.5, -5, -32, -2, -32.6); ctx.lineTo(4.2, -32.4); ctx.bezierCurveTo(7.4, -31.4, 8.4, -28.6, 8.8, -25);
      if (o.femme) { ctx.bezierCurveTo(10.4, -22.4, 10.8, -19, 9, -16.6); ctx.bezierCurveTo(7.4, -14.4, 6.2, -9.5, 6.6, -6); ctx.bezierCurveTo(6.8, -3, 7, -1, 7.2, 1.5); } else { ctx.bezierCurveTo(9.8, -18, 8.2, -8, 7.4, 1.5); }
      ctx.closePath();
    });
    trait('rgba(15,23,42,0.2)', 0.8, function () { ctx.moveTo(-5.8, -5); ctx.quadraticCurveTo(-3, -3, 0, -4.4); ctx.moveTo(-6.6, -9.5); ctx.quadraticCurveTo(-4.6, -8, -2.6, -8.6); });   /* plis */
    tr('#1E293B', function () { ctx.rect(-6.3, 0.4, 13.7, 2.6); }); tr('#E2B34A', function () { ctx.rect(4.4, 0.7, 2.2, 2); });   /* ceinture */
    tr('rgba(255,255,255,0.92)', function () { ctx.moveTo(-3.2, -33.4); ctx.lineTo(4.8, -33.2); ctx.lineTo(7.2, -29); ctx.lineTo(3.6, -30.4); ctx.lineTo(-2.6, -31); ctx.closePath(); });   /* col */
    tr('#F8FAFC', function () { ctx.arc(6.3, -23.6, 1.7, 0, 2 * Math.PI); }); tr('#2563EB', function () { ctx.arc(6.3, -23.6, 1.1, 0, 2 * Math.PI); });   /* écusson de mission */
    /* tête, de trois quarts */
    tr(PEAU, function () { ctx.moveTo(-6, -47); ctx.bezierCurveTo(-6.4, -57.5, 10.4, -57.5, 10.2, -47.5); ctx.bezierCurveTo(10.5, -46, 11.6, -44.8, 11.3, -44); ctx.bezierCurveTo(11, -43.4, 10.1, -43.5, 9.9, -43); ctx.bezierCurveTo(9.6, -39.6, 7.6, -36.6, 4.8, -36.5); ctx.bezierCurveTo(0, -36.5, -5.4, -40, -6, -47); });
    tr('rgba(240,120,110,0.28)', function () { ctx.ellipse(3.2, -41.8, 1.9, 1.2, 0, 0, 2 * Math.PI); });
    [[4, 1.05], [8.1, 0.9]].forEach(function (q) { tr('#FFFFFF', function () { ctx.ellipse(q[0], -46, q[1] + 0.35, 1.75, 0, 0, 2 * Math.PI); }); tr('#1E293B', function () { ctx.ellipse(q[0] + 0.3, -45.9, q[1] * 0.85, 1.35, 0, 0, 2 * Math.PI); }); tr('#FFFFFF', function () { ctx.arc(q[0] + 0.6, -46.5, 0.4, 0, 2 * Math.PI); }); });
    trait(CH, 0.8, function () { ctx.moveTo(2.4, -49); ctx.quadraticCurveTo(4, -50, 5.4, -49.2); ctx.moveTo(7.3, -49.3); ctx.quadraticCurveTo(8.4, -49.9, 9.3, -49.2); }); if (o.femme) { trait('#1E293B', 0.55, function () { ctx.moveTo(2.8, -47.1); ctx.quadraticCurveTo(4, -48.4, 5.4, -47.3); ctx.moveTo(7.2, -47.3); ctx.quadraticCurveTo(8.2, -48.2, 9.2, -47.1); }); }
    trait(o.femme ? '#C2414F' : '#A8553A', 0.85, function () { ctx.moveTo(4.4, -40.7); ctx.quadraticCurveTo(6.6, -38.7, 8.6, -41); });
    /* cheveux de devant, oreille */
    if (o.femme) {
      tr(CH, function () { ctx.moveTo(10.3, -48.4); ctx.bezierCurveTo(9.6, -52, 6.6, -53, 4.4, -52.8); ctx.bezierCurveTo(1.4, -52.4, -1, -49.6, -1.7, -45.2); ctx.lineTo(-3, -41.4); ctx.bezierCurveTo(-8, -44, -9, -53, -4.4, -56.6); ctx.bezierCurveTo(0.6, -60.4, 8.6, -59.4, 10.8, -54.4); ctx.bezierCurveTo(11.6, -52.4, 11.4, -50, 10.3, -48.4); });
      trait('rgba(255,255,255,0.22)', 0.8, function () { ctx.moveTo(8.4, -55.4); ctx.bezierCurveTo(4, -57.6, -2.4, -56, -5, -51); });
      tr(haut2, function () { ctx.ellipse(-6, -51.2, 1.5, 2.8, -0.5, 0, 2 * Math.PI); });   /* élastique */
    } else {
      tr(CH, function () { ctx.moveTo(10.3, -49.6); ctx.bezierCurveTo(8.6, -51.4, 5.6, -51.4, 2.8, -52.4); ctx.bezierCurveTo(1, -51.6, -0.4, -49.6, -0.7, -47.4); ctx.lineTo(-1.8, -44.8); ctx.lineTo(-3.8, -41.8); ctx.bezierCurveTo(-8.4, -45.6, -8.6, -54.4, -3.4, -57.2); ctx.bezierCurveTo(0, -59.4, 4, -58.4, 6, -59.8); ctx.bezierCurveTo(10.6, -59.4, 12.6, -54.4, 10.3, -49.6); });
      trait('rgba(255,255,255,0.18)', 0.8, function () { ctx.moveTo(8.6, -56); ctx.bezierCurveTo(4.6, -56.4, -1, -55.6, -4.4, -51.6); });
    }
    tr(PEAU, function () { ctx.ellipse(-2, -44.4, 1.7, 2.3, -0.15, 0, 2 * Math.PI); }); trait(OMBRE, 0.6, function () { ctx.arc(-1.9, -44.4, 0.9, 1.2, 4.6); }); if (o.femme) { tr('#FCD34D', function () { ctx.arc(-1.9, -41.5, 0.8, 0, 2 * Math.PI); }); }
    bras(mains ? mains[1] || mains[0] : [17.5, -15], haut2, PEAU, 0);   /* bras de devant */
    ctx.restore();
  }

  function nomForce(ctx, idx, x, y, col, al) {   /* F avec indice et flèche au-dessus */
    ctx.save(); ctx.fillStyle = col; ctx.textBaseline = 'alphabetic'; ctx.font = 'italic 16px Georgia, "Times New Roman", serif';
    var w1 = ctx.measureText('F').width; ctx.font = '10.5px ' + FONT; var w2 = ctx.measureText(idx).width, wt = w1 + w2 + 1, x0 = al === 'right' ? x - wt : (al === 'left' ? x : x - wt / 2);
    ctx.font = 'italic 16px Georgia, "Times New Roman", serif'; ctx.textAlign = 'left'; ctx.fillText('F', x0, y); ctx.font = '10.5px ' + FONT; ctx.fillText(idx, x0 + w1 + 1, y + 4); ctx.restore();
    vec(ctx, x0, y - 15, x0 + w1 + 4, y - 15, col, 1.1, 4.5);
  }

  function sci(x, d) {   /* écriture scientifique : 5,0 × 10⁻²⁴ */
    if (x === 0) { return '0'; } var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m /= 10; e += 1; }
    if (e >= -2 && e <= 3) { return fmt(x, Math.max(0, 2 - e)); }
    var sup = String(e).replace('-', '\u207B').replace(/\d/g, function (c) { return '\u2070\u00B9\u00B2\u00B3\u2074\u2075\u2076\u2077\u2078\u2079'[+c]; });
    return fmt(m, d === undefined ? 1 : d) + '\u00A0×\u00A010' + sup;
  }
  function terreIcone(ctx, x, y, r) {   /* la Terre vue de l'espace : océans, continents, nuages, atmosphère */
    var ga = ctx.createRadialGradient(x, y, r * 0.95, x, y, r * 1.18); ga.addColorStop(0, 'rgba(125,211,252,0.55)'); ga.addColorStop(1, 'rgba(125,211,252,0)'); ctx.fillStyle = ga; ctx.beginPath(); ctx.arc(x, y, r * 1.18, 0, 2 * Math.PI); ctx.fill();
    var go = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r); go.addColorStop(0, '#60A5FA'); go.addColorStop(0.7, '#1D4ED8'); go.addColorStop(1, '#1E3A8A');
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = go; ctx.fill(); ctx.clip();
    ctx.fillStyle = '#22A355';
    ctx.beginPath(); ctx.moveTo(x - 0.15 * r, y - 0.85 * r); ctx.bezierCurveTo(x + 0.25 * r, y - 0.8 * r, x + 0.35 * r, y - 0.45 * r, x + 0.1 * r, y - 0.3 * r); ctx.bezierCurveTo(x + 0.35 * r, y - 0.1 * r, x + 0.3 * r, y + 0.35 * r, x + 0.05 * r, y + 0.7 * r); ctx.bezierCurveTo(x - 0.1 * r, y + 0.4 * r, x - 0.25 * r, y + 0.1 * r, x - 0.2 * r, y - 0.2 * r); ctx.bezierCurveTo(x - 0.45 * r, y - 0.3 * r, x - 0.45 * r, y - 0.7 * r, x - 0.15 * r, y - 0.85 * r); ctx.fill();   /* Europe et Afrique, très stylisées */
    ctx.beginPath(); ctx.ellipse(x + 0.62 * r, y - 0.45 * r, 0.3 * r, 0.2 * r, 0.3, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = '#A3825A'; ctx.beginPath(); ctx.ellipse(x + 0.08 * r, y - 0.05 * r, 0.14 * r, 0.1 * r, 0.4, 0, 2 * Math.PI); ctx.fill();   /* Sahara */
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = Math.max(1.5, r * 0.07); ctx.lineCap = 'round';
    [[-0.6, 0.35, 0.35], [0.4, 0.55, 0.3], [-0.3, -0.55, 0.25]].forEach(function (n) { ctx.beginPath(); ctx.arc(x + n[0] * r, y + n[1] * r, n[2] * r, Math.PI * 1.1, Math.PI * 1.75); ctx.stroke(); });   /* nuages */
    var gs = ctx.createRadialGradient(x - r * 0.45, y - r * 0.45, 0, x - r * 0.45, y - r * 0.45, r * 1.5); gs.addColorStop(0, 'rgba(255,255,255,0.25)'); gs.addColorStop(0.5, 'rgba(255,255,255,0)'); gs.addColorStop(1, 'rgba(15,23,42,0.35)'); ctx.fillStyle = gs; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    ctx.restore();
  }
  function airIcone(ctx, x, y, r) {   /* l'air : un morceau de ciel, avec des filets de vent et un petit nuage */
    var g = ctx.createLinearGradient(0, y - r, 0, y + r); g.addColorStop(0, '#2f7fc0'); g.addColorStop(1, '#7fc4f0');
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill(); ctx.clip();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(x + 0.35 * r, y - 0.45 * r, 0.32 * r, 0.14 * r, 0, 0, 2 * Math.PI); ctx.ellipse(x + 0.2 * r, y - 0.55 * r, 0.18 * r, 0.14 * r, 0, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = Math.max(2, r * 0.09); ctx.lineCap = 'round';
    [[-0.05, 0.75], [0.25, 0.6], [0.5, 0.45]].forEach(function (q) { var yy = y + q[0] * r; ctx.beginPath(); ctx.moveTo(x - q[1] * r, yy); ctx.bezierCurveTo(x - 0.2 * r, yy - 0.18 * r, x + 0.2 * r, yy + 0.12 * r, x + q[1] * r * 0.8, yy - 0.05 * r); ctx.stroke(); });
    ctx.beginPath(); ctx.arc(x + 0.55 * r, y - 0.05 * r - 0.12 * r, 0.12 * r, Math.PI * 0.5, Math.PI * 2.1); ctx.stroke();
    ctx.restore(); ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.stroke();
  }
  function solIcone(ctx, x, y, r) {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.clip();
    var g = ctx.createLinearGradient(0, y - r, 0, y + r); g.addColorStop(0, '#24549a'); g.addColorStop(0.5, '#5f9bd6'); g.addColorStop(0.5, '#5fd08a'); g.addColorStop(0.58, '#2f9e57'); g.addColorStop(0.58, '#8a5a2c'); g.addColorStop(1, '#5a3515'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    ctx.restore(); ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.stroke();
  }
  function filIcone(ctx, x, y, r) {
    ctx.fillStyle = '#2b3558'; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#aab4cf'; ctx.fillRect(x - 0.55 * r, y - 0.7 * r, 1.1 * r, 0.12 * r);
    ctx.strokeStyle = '#ffcf9a'; ctx.lineWidth = Math.max(2, r * 0.08); ctx.beginPath(); ctx.moveTo(x, y - 0.6 * r); ctx.lineTo(x + 0.15 * r, y + 0.45 * r); ctx.stroke();
    ctx.fillStyle = '#FBBF24'; ctx.beginPath(); ctx.arc(x + 0.17 * r, y + 0.55 * r, 0.14 * r, 0, 2 * Math.PI); ctx.fill();
  }
  function doubleFleche(ctx, x1, y1, x2, y2, col, w, dist, al) {   /* double flèche, en trait plein (contact) ou en pointillés (à distance) */
    var d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, L = Math.min(15, d * 0.16), Wd = L / 2;
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; if (dist) { ctx.setLineDash([2, 9]); } ctx.globalAlpha = al === undefined ? 1 : al;
    ctx.beginPath(); ctx.moveTo(x1 + ux * L, y1 + uy * L); ctx.lineTo(x2 - ux * L, y2 - uy * L); ctx.stroke(); ctx.setLineDash([]);
    [[x1, y1, 1], [x2, y2, -1]].forEach(function (p) { var s = p[2]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + s * (ux * L) - uy * Wd, p[1] + s * (uy * L) + ux * Wd); ctx.lineTo(p[0] + s * (ux * L) + uy * Wd, p[1] + s * (uy * L) - ux * Wd); ctx.closePath(); ctx.fill(); });
    ctx.restore();
  }

  function ours(ctx, x, y, k, col, al) {                                           // nounours centré sur (x, y), hauteur ≈ 100 k
    ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = col;
    function e(a, b, rx, ry, r) { ctx.beginPath(); ctx.ellipse(a, b, rx, ry, r || 0, 0, 6.2832); ctx.fill(); }
    ctx.beginPath(); [[-16, -44, 8, 8, 0], [16, -44, 8, 8, 0], [0, -31, 20, 18, 0], [0, 8, 19, 25, 0], [-22, 0, 7.5, 17, .75], [22, 0, 7.5, 17, -.75], [-12, 34, 9.5, 15, .22], [12, 34, 9.5, 15, -.22]].forEach(function (q) { ctx.moveTo(q[0] + q[2] * Math.cos(q[4]), q[1] + q[2] * Math.sin(q[4])); ctx.ellipse(q[0], q[1], q[2], q[3], q[4], 0, 6.2832); }); ctx.fill('nonzero');
    ctx.fillStyle = 'rgba(8,12,34,.85)'; e(-7, -35, 2.2, 2.4); e(7, -35, 2.2, 2.4); ctx.strokeStyle = 'rgba(8,12,34,.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, -25, 7, 5.5, 0, 0, 6.2832); ctx.stroke(); e(0, -27, 3, 2);
    ctx.restore();
  }
  var OURS = '#4f9bff', TRJ = [
    ['rectiligne', 'une droite', function (u) { return [62 + 180 * u, 214 - 92 * u]; }, 5],
    ['circulaire', 'un cercle', function (u) { var a = Math.PI / 2 + 2 * Math.PI * u; return [440 + 82 * Math.cos(a), 168 + 82 * Math.sin(a)]; }, 6],
    ['curviligne', 'une courbe quelconque', function (u) { return [630 + 185 * u, 168 - 46 * Math.sin(5.2 * u + .2) + 18 * u]; }, 6]];


  /* ================================================================= */
  /* Page de titre                                                         */
  /* ================================================================= */
  SonW.def('heroinertie', {
    build: function (el, I) { var s = I.s; s.o = toile(el, 620, 250, 620); s.ob = [['balle', 250, 88, -25, -6], ['pomme', 372, 84, 27, -5], ['cube', 252, 160, -22, 8], ['eau', 370, 164, 24, 7]].map(function (q) { return { type: q[0], x: q[1], y: q[2], vx: q[3], vy: q[4], ang: 0 }; }); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, D = 9.4, q, al, k; if (s.t0 == null) s.t0 = t; q = (t - s.t0) % D; al = Math.min(lisse(q / .8), 1 - lisse((q - D + 1) / .9)); ctx.clearRect(0, 0, 620, 250); ctx.save();
      s.ob.forEach(function (o) {
        for (k = 0; k <= 8; k++) if (k <= q) { ctx.save(); ctx.translate(o.x + o.vx * k, o.y + o.vy * k); ctx.scale(1.5, 1.5); dessinObjet(ctx, o, 0, 0, .16 * al); ctx.restore(); }
      });
      s.ob.forEach(function (o) { var x = o.x + o.vx * q, y = o.y + o.vy * q; o.ang = q * .5; ctx.save(); ctx.translate(x, y); ctx.scale(1.7, 1.7); dessinObjet(ctx, o, 0, 0, al); ctx.restore(); ctx.globalAlpha = al; vec(ctx, x, y, x + o.vx * 1.35, y + o.vy * 1.35, ORANGE, 3.2, 12); ctx.globalAlpha = 1; });
      ctx.restore(); astronaute(ctx, 310, 128 + 5 * Math.sin(t * .8), 2, .16 * Math.sin(t * .35));
    }
  });

  /* ================================================================= */
  /* Objets lâchés dans la station                                         */
  /* ================================================================= */
  (function () {
    var chkC = { checked: true }, chkV = { checked: true };
    var OBJ = [], t = 0, TF = 5, run = false, cnv, DTP = 0.5;
    function geo(o) {   /* intérieur du module (zone où les objets peuvent se déplacer) */
      var mx = Math.max(26, o.W * 0.07), my = o.H * 0.13, w = Math.min(o.W - 2 * mx, o.H * 3.2);   /* largeur plafonnée : le module garde ses proportions sur un très grand écran */
      return { x0: (o.W - w) / 2, y0: my, w: w, h: o.H * 0.6, cx: o.W / 2, cy: my + o.H * 0.3 };
    }
    function tirage() {   /* 5 objets partent du centre : un sans vitesse, les autres avec de petites vitesses aléatoires */
      var z = geo(cnv), types = shuffle(['balle', 'stylo', 'eau', 'pomme', 'cube']), a0 = Math.random() * 2 * Math.PI, L = [];
      types.forEach(function (ty, i) {
        if (i === 0) { L.push({ type: ty, vx: 0, vy: 0, ang: Math.random() * 3, w: 0 }); return; }
        var a = a0 + (i - 1) * Math.PI / 2 + (Math.random() - 0.5) * 0.9, v = 0.35 + Math.random() * 0.65;
        L.push({ type: ty, vx: v * Math.cos(a), vy: v * Math.sin(a), ang: Math.random() * 3, w: (Math.random() - 0.5) * 1.2 });
      });
      L.forEach(function (ob) {   /* chaque vitesse est réglée pour que l'objet n'atteigne pas la paroi avant la fin */
        var m = 18, n = Math.hypot(ob.vx, ob.vy); ob.x = 0; ob.y = 0; ob.rec = [[0, 0]]; if (!n) { return; }
        var tw = Math.min(ob.vx ? (z.w / 2 - m) / Math.abs(ob.vx / n) : 1e9, ob.vy ? (z.h / 2 - m) / Math.abs(ob.vy / n) : 1e9), v = tw / TF * (0.5 + 0.42 * Math.random());
        ob.vx = ob.vx / n * v; ob.vy = ob.vy / n * v;
      });
      return L;
    }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, z = geo(o); ctx.clearRect(0, 0, W, H); fondEspace(ctx, W, H); moduleCoupe(ctx, z, W, z.x0 > 140 ? 'attaches' : 'bords');
      var mob = OBJ.filter(function (ob) { return ob.vx || ob.vy; }), fix = OBJ.filter(function (ob) { return !ob.vx && !ob.vy; });
      mob.forEach(function (ob) {
        if (chkC.checked) { ob.rec.forEach(function (p) { dessinObjet(ctx, ob, z.cx + p[0], z.cy + p[1], 0.18); croix(ctx, z.cx + p[0], z.cy + p[1], ROUGE, 3.5); }); }
        dessinObjet(ctx, ob, z.cx + ob.x, z.cy + ob.y, 1);
      });
      if (chkV.checked) { mob.forEach(function (ob) { var x = z.cx + ob.x, y = z.cy + ob.y; vec(ctx, x, y, x + ob.vx * 1.4, y + ob.vy * 1.4, ORANGE, 2.4, 10); }); }
      fix.forEach(function (ob) { dessinObjet(ctx, ob, z.cx, z.cy, 1); if (chkC.checked) { croix(ctx, z.cx, z.cy, ROUGE, 3.5); } });   /* l'objet lâché sans vitesse, au premier plan */
      pill(ctx, 'référentiel de la station', 10, 16, { size: 11.5, col: '#E2E8F0', bg: 'rgba(15,23,42,0.6)', align: 'left' });
      if (t > 0) { pill(ctx, 't = ' + fmt(t, 1) + ' s', W - 10, 16, { size: 11.5, col: '#E2E8F0', bg: 'rgba(15,23,42,0.6)', align: 'right' }); }
    }
    function step(dt) {
      if (!run) { return false; } dt = Math.min(dt, 0.05); var t0 = t; t = Math.min(TF, t + dt);
      OBJ.forEach(function (ob) { ob.x += ob.vx * (t - t0); ob.y += ob.vy * (t - t0); ob.ang += ob.w * (t - t0); if (Math.floor(t / DTP + 1e-9) > ob.rec.length - 1) { ob.rec.push([ob.vx * DTP * ob.rec.length, ob.vy * DTP * ob.rec.length]); } });
      if (t >= TF) run = false;
      draw(cnv); return run;
    }

    SonW.def('iss', {
      build: function (el, I) {
        var s = I.s; el.innerHTML = corps([btn('▶ Lâcher les objets', 'go', 'data-g="1"') + btn('chronophotographie', 'on', 'data-c="1"') + btn('vecteurs vitesse', 'on', 'data-v="1"')]); cnv = s.o = toile($('.mw-cv', el), 880, 400, 620);
        clics(el, function (b, a) { if (a('data-g')) { OBJ = tirage(); t = 0; run = true; } else { var c = a('data-c') ? chkC : chkV; c.checked = !c.checked; b.classList.toggle('on', c.checked); } }); OBJ = tirage();
      },
      enter: function () { OBJ = tirage(); t = 0; run = true; },
      tick: function (el, I, tps) {
        var s = I.s, dt = horloge(s, tps); cadreRond(cnv, function () { if (run) step(dt); else draw(cnv); });
        message(el, s, t < TF ? 'Cinq objets sont lâchés au centre du module : l’un sans vitesse, les autres avec une petite impulsion…' : 'Lâché sans vitesse, un objet reste <b>immobile</b>. Lancé, il avance en <b>ligne droite</b>, à <b>vitesse constante</b>.');
      }
    });
  })();

  /* ================================================================= */
  /* Moteurs allumés                                                       */
  /* ================================================================= */
  (function () {
    var A = 0.6, TB = 3, L = 14, ref = 'station', S, cnv;   /* accélération (m·s⁻²), durée de poussée (s), longueur intérieure du module (m) */
    function init() { S = { t: 0, tb: -1, X: 0, V: 0, fin: false, obj: [{ type: 'astro', x: 9, y: 0.5, v: 0, ang: -0.3 }, { type: 'balle', x: 5.5, y: 0.3, v: 0 }, { type: 'stylo', x: 12, y: 0.7, v: 0, ang: 0.6 }, { type: 'eau', x: 7.2, y: 0.74, v: 0 }, { type: 'cube', x: 3.6, y: 0.62, v: 0, ang: 0.3 }] }; }
    function step(dt) {
      dt = Math.min(dt, 0.04); S.t += dt; var a = S.tb >= 0 && S.t - S.tb < TB ? A : 0; S.V += a * dt; S.X += S.V * dt;
      S.obj.forEach(function (o) { o.x += o.v * dt; var mur = S.X + (o.type === 'astro' ? 0.9 : 0.35); if (o.x < mur) { o.x = mur; o.v = S.V; } });   /* au contact de la paroi arrière, l'objet est entraîné */
      if (S.tb >= 0 && S.t - S.tb > TB && !S.fin) { S.fin = true; }
      draw(cnv); return S.tb < 0 || S.t - S.tb < 8;
    }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, k = W / (2.2 * L), w = L * k, h = Math.min(0.32 * w, H * 0.5), x0 = ref === 'station' ? (W - w) / 2 : W * 0.07 + S.X * k, y0 = (H - h) / 2 - H * 0.04;   /* même échelle dans les deux référentiels */
      var z = { x0: x0, y0: y0, w: w, h: h, cx: x0 + w / 2, cy: y0 + h / 2 };
      ctx.clearRect(0, 0, W, H); fondEspace(ctx, W, H);
      if (S.tb >= 0 && S.t - S.tb < TB) {   /* flamme des moteurs, à l'arrière */
        var fl = 0.75 + 0.25 * Math.sin(S.t * 37), lf = w * 0.22 * fl, gf = ctx.createLinearGradient(x0 - 9 - lf, 0, x0 - 9, 0); gf.addColorStop(0, 'rgba(251,191,36,0)'); gf.addColorStop(0.6, 'rgba(251,146,60,0.85)'); gf.addColorStop(1, 'rgba(255,247,237,0.95)');
        ctx.fillStyle = gf; ctx.beginPath(); ctx.moveTo(x0 - 9, z.cy - 7); ctx.quadraticCurveTo(x0 - 9 - lf * 0.6, z.cy - 10, x0 - 9 - lf, z.cy); ctx.quadraticCurveTo(x0 - 9 - lf * 0.6, z.cy + 10, x0 - 9, z.cy + 7); ctx.fill();
      }
      moduleCoupe(ctx, z, W, 'attaches');
      ctx.fillStyle = '#475569'; rr(ctx, x0 - 9 - 12, z.cy - 9, 12, 18, 3); ctx.fill();   /* tuyère */
      S.obj.forEach(function (ob) {
        var x = x0 + (ob.x - S.X) * k, y = y0 + h * (0.18 + 0.64 * ob.y);   /* position dans le module */
        if (ob.type === 'astro') { astronaute(ctx, x, y, Math.max(0.75, h / 150), ob.ang); } else { dessinObjet(ctx, ob, x, y, 1); }
        var vr = ob.v - (ref === 'station' ? S.V : 0); if (Math.abs(vr) > 0.05) { vec(ctx, x, y - 20, x + vr * k * 0.9, y - 20, ORANGE, 2.2, 9); }
      });
      var vs = ref === 'station' ? 0 : S.V; if (vs > 0.05) { vec(ctx, z.cx, y0 - 22, z.cx + vs * k * 0.9, y0 - 22, '#CBD5E1', 2.2, 9); pill(ctx, 'station', z.cx - 8, y0 - 22, { size: 10.5, col: '#E2E8F0', bg: 'rgba(15,23,42,0.6)', align: 'right' }); }
      pill(ctx, ref === 'station' ? 'référentiel de la station' : 'référentiel des étoiles', 10, 16, { size: 11.5, col: '#E2E8F0', bg: 'rgba(15,23,42,0.6)', align: 'left' });
      if (S.tb >= 0 && S.t - S.tb < TB) { pill(ctx, 'moteurs allumés', W - 10, 16, { size: 11.5, col: '#FDE68A', bg: 'rgba(15,23,42,0.6)', align: 'right' }); }
    }

    SonW.def('boost', {
      build: function (el, I) { var s = I.s; el.innerHTML = corps(['<span class="w-lab">observer depuis</span>' + btn('la station', '', 'data-f="station"') + btn('les étoiles', '', 'data-f="etoiles"') + btn('▶ Allumer les moteurs', 'go', 'data-g="1"')]); cnv = s.o = toile($('.mw-cv', el), 880, 380, 640); init(); choisir(el, 'data-f', ref); clics(el, function (b, a) { init(); s.go = false; if (a('data-f')) { ref = a('data-f'); choisir(el, 'data-f', ref); } S.tb = 0; }); },
      enter: function (el, I) { init(); I.s.tp = null; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t), fini = S.tb >= 0 && S.t - S.tb > 7.6, st = ref === 'station'; cadreRond(cnv, function () { if (fini) draw(cnv); else step(dt); });
        message(el, s, S.tb < 0 ? 'Moteurs éteints : l’astronaute et les objets flottent, immobiles dans la station.' : st ? 'Vue de la station, tout se met à dériver vers l’arrière… alors que <b>rien ne pousse</b> les objets : le principe d’inertie n’y est plus valable !' : 'Vue des étoiles, c’est la station qui accélère. Les objets, sur lesquels rien n’agit, restent <b>immobiles</b>… jusqu’à ce que la paroi les rattrape.');
      }
    });
  })();

  /* ================================================================= */
  /* Du système aux forces                                                 */
  /* ================================================================= */
  function grandParachutiste(ctx, x, y, k) {                                      // (x, y) : taille du parachutiste ; hauteur totale ≈ 215 k
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(230,238,255,.6)'; ctx.lineWidth = 1.2;
    [[-86, -92], [-44, -100], [44, -100], [86, -92]].forEach(function (p, i) { ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(i < 2 ? -27 : 27, -24); ctx.stroke(); });
    var g = ctx.createLinearGradient(-90, 0, 90, 0); g.addColorStop(0, '#2f6fd0'); g.addColorStop(.5, '#6fb0ff'); g.addColorStop(1, '#2f6fd0'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-88, -92); ctx.bezierCurveTo(-80, -165, 80, -165, 88, -92); ctx.quadraticCurveTo(66, -112, 44, -100); ctx.quadraticCurveTo(0, -122, -44, -100); ctx.quadraticCurveTo(-66, -112, -88, -92); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.moveTo(-44, -100); ctx.quadraticCurveTo(-34, -140, 0, -146); ctx.quadraticCurveTo(34, -140, 44, -100); ctx.stroke();
    ctx.strokeStyle = '#e8833a'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-9, -12); ctx.lineTo(-21, -10); ctx.lineTo(-27, -26); ctx.moveTo(9, -12); ctx.lineTo(21, -10); ctx.lineTo(27, -26); ctx.stroke();
    ctx.strokeStyle = '#34477a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-5, 20); ctx.lineTo(-8, 38); ctx.lineTo(-7, 56); ctx.moveTo(5, 20); ctx.lineTo(9, 38); ctx.lineTo(7, 56); ctx.stroke();
    ctx.fillStyle = '#ff9f5a'; rr(ctx, -12, -18, 24, 40, 9); ctx.fill(); ctx.fillStyle = '#2b3558'; ctx.fillRect(-12, 4, 24, 4); ctx.fillStyle = '#f2c9a0'; ctx.beginPath(); ctx.arc(0, -28, 9, 0, 6.3); ctx.fill(); ctx.fillStyle = '#ff5a6e'; ctx.beginPath(); ctx.arc(0, -30, 10, Math.PI * .98, Math.PI * 2.02); ctx.fill();
    ctx.fillStyle = '#1c2440'; rr(ctx, -13, 54, 10, 7, 3); ctx.fill(); rr(ctx, 3, 54, 10, 7, 3); ctx.fill(); ctx.restore();
  }
  function seau(ctx, x, y, k) {                                                   // (x, y) : centre du seau, posé en y + 46 k ; anse rabattue vers l'avant
    var g; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    function corpsSeau() { ctx.beginPath(); ctx.moveTo(-37, -40); ctx.lineTo(-29, 38); ctx.ellipse(0, 38, 29, 8, 0, Math.PI, 0, true); ctx.lineTo(37, -40); ctx.closePath(); }
    g = ctx.createLinearGradient(-37, 0, 37, 0); [[0, '#46517a'], [.14, '#8a97bf'], [.3, '#e3e9f8'], [.42, '#aab5d6'], [.72, '#6d79a3'], [.92, '#3f4970'], [1, '#59658f']].forEach(function (c) { g.addColorStop(c[0], c[1]); }); ctx.fillStyle = g; corpsSeau(); ctx.fill();
    ctx.save(); corpsSeau(); ctx.clip(); [[-14, 34.5], [24, 30.5]].forEach(function (n) { ctx.strokeStyle = 'rgba(20,28,60,.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, n[0], n[1], 8.5, 0, 0, Math.PI); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, n[0] + 2, n[1], 8.5, 0, 0, Math.PI); ctx.stroke(); });   // nervures
    g = ctx.createLinearGradient(0, 24, 0, 46); g.addColorStop(0, 'rgba(10,14,36,0)'); g.addColorStop(1, 'rgba(10,14,36,.45)'); ctx.fillStyle = g; ctx.fillRect(-40, 20, 80, 30); ctx.restore();
    ctx.fillStyle = '#eef2fc'; ctx.beginPath(); ctx.ellipse(0, -40, 38.5, 9.6, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#56628c'; ctx.beginPath(); ctx.ellipse(0, -39.6, 35.4, 8, 0, 0, 6.3); ctx.fill();
    g = ctx.createLinearGradient(-33, 0, 33, 0); g.addColorStop(0, '#1d5fc0'); g.addColorStop(.5, '#4f9bff'); g.addColorStop(1, '#2468c9'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -37.8, 32.6, 6.2, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(-5, -38.6, 17, 2.8, 0, 3.4, 5.2); ctx.stroke();   // peinture
    g = ctx.createLinearGradient(6, 0, 30, 0); g.addColorStop(0, '#5aa4ff'); g.addColorStop(1, '#2468c9'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(4, -31.6); ctx.quadraticCurveTo(18, -32.6, 31, -36); ctx.bezierCurveTo(31, -22, 28.6, -14, 28.4, -5); ctx.bezierCurveTo(28, 0, 23.6, 0, 23.4, -5); ctx.bezierCurveTo(23.2, -12, 23, -19, 20.4, -19); ctx.bezierCurveTo(17.6, -19, 18, -12, 15.4, -12); ctx.bezierCurveTo(12.6, -12, 13.4, -21, 11, -24); ctx.bezierCurveTo(9, -26, 5, -26, 4, -31.6); ctx.fill();   // coulures
    ctx.strokeStyle = '#dfe6f7'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-36, -31); ctx.bezierCurveTo(-31, 10, 31, 10, 36, -31); ctx.stroke(); ctx.strokeStyle = '#b98149'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-8.5, -.9); ctx.quadraticCurveTo(0, .1, 8.5, -.9); ctx.stroke();   // anse et poignée
    [-36, 36].forEach(function (a) { ctx.fillStyle = '#eef2fc'; ctx.beginPath(); ctx.arc(a, -31, 3, 0, 6.3); ctx.fill(); ctx.fillStyle = '#56628c'; ctx.beginPath(); ctx.arc(a, -31, 1.3, 0, 6.3); ctx.fill(); }); ctx.restore();
  }
  function moto(ctx, x, sol, k, ph) {                                             // moto et pilote, tournés vers la droite ; x : milieu des roues ; hauteur ≈ 150 k
    ctx.save(); ctx.translate(x, sol); ctx.scale(k, k); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    [-52, 52].forEach(function (r) { ctx.fillStyle = '#10162e'; ctx.beginPath(); ctx.arc(r, -26, 26, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#3a4468'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(r, -26, 23, 0, 6.3); ctx.stroke(); ctx.strokeStyle = '#cfd6f5'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(r, -26, 16, 0, 6.3); ctx.stroke(); ctx.lineWidth = 1.4; for (var i = 0; i < 5; i++) { var a = ph + i * 1.2566; ctx.beginPath(); ctx.moveTo(r, -26); ctx.lineTo(r + 16 * Math.cos(a), -26 + 16 * Math.sin(a)); ctx.stroke(); } });
    ctx.strokeStyle = '#9fb0d8'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(52, -26); ctx.lineTo(32, -82); ctx.moveTo(-52, -26); ctx.lineTo(-8, -34); ctx.stroke(); ctx.strokeStyle = '#7d8bb5'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(6, -28); ctx.lineTo(-34, -20); ctx.lineTo(-62, -26); ctx.stroke();
    ctx.fillStyle = '#46527d'; rr(ctx, -16, -52, 34, 30, 6); ctx.fill(); ctx.fillStyle = '#7d8bb5'; ctx.beginPath(); ctx.arc(4, -34, 9, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#2fae6b'; ctx.beginPath(); ctx.moveTo(-74, -72); ctx.quadraticCurveTo(-46, -76, -34, -62); ctx.lineTo(-4, -60); ctx.quadraticCurveTo(8, -82, 34, -78); ctx.lineTo(42, -64); ctx.quadraticCurveTo(26, -50, -2, -48); ctx.lineTo(-40, -52); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#1c2440'; ctx.beginPath(); ctx.moveTo(-62, -74); ctx.quadraticCurveTo(-30, -78, -8, -64); ctx.lineTo(-34, -62); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#ffe98a'; ctx.beginPath(); ctx.arc(42, -70, 5, 0, 6.3); ctx.fill();
    ctx.strokeStyle = '#cfd6f5'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(33, -80); ctx.lineTo(22, -94); ctx.stroke();
    ctx.strokeStyle = '#2f5fc4'; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(-32, -82); ctx.lineTo(2, -64); ctx.lineTo(-8, -32); ctx.stroke(); ctx.fillStyle = '#10162e'; rr(ctx, -16, -30, 24, 9, 4); ctx.fill();
    ctx.strokeStyle = '#5b9bff'; ctx.lineWidth = 21; ctx.beginPath(); ctx.moveTo(-32, -88); ctx.lineTo(-12, -122); ctx.stroke(); ctx.strokeStyle = '#7db3ff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-10, -122); ctx.lineTo(2, -100); ctx.lineTo(21, -95); ctx.stroke();
    ctx.fillStyle = '#ff9f43'; ctx.beginPath(); ctx.arc(0, -142, 16, 0, 6.3); ctx.fill(); ctx.fillStyle = '#10162e'; ctx.beginPath(); ctx.moveTo(3, -148); ctx.lineTo(17, -147); ctx.quadraticCurveTo(18, -138, 12, -134); ctx.lineTo(4, -136); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  /* pour chaque exemple : objets du DOI [icône, nom, à distance ?, angle], forces [indice, dx, dy (en unités de longueur), précision] */
  var EXD = {
    para: { sys: 'parachutiste + parachute', ob: [['air', 'l’air', 0, -150], ['terre', 'la Terre', 1, -30]], F: [['air→système', 0, -1, '(frottements)'], ['Terre→système', 0, 1, '(poids)']], L: 112, pt: [170, 200], fin: 'Descente à vitesse constante : les deux forces <b>se compensent</b>.' },
    seau: { sys: 'seau de peinture', ob: [['sol', 'le sol', 0, -150], ['terre', 'la Terre', 1, -30]], F: [['sol→système', 0, -1, '(réaction du support)'], ['Terre→système', 0, 1, '(poids)']], L: 112, pt: [170, 192], fin: 'Le seau est au repos : les deux forces <b>se compensent</b>.' },
    balle: { sys: 'la balle seule', ob: [['fil', 'le fil', 0, -150], ['terre', 'la Terre', 1, -30], ['air', 'l’air', 0, 90]], F: [['fil→système', .5, -.866, '(tension, le long du fil)'], ['Terre→système', 0, .95, '(poids)'], ['air→système', -.36, -.21, '(frottements)']], L: 118, pt: [170, 218], fin: 'Les forces <b>ne se compensent pas</b> : le vecteur vitesse de la balle change sans cesse.' },
    moto: { sys: 'moto + pilote', ob: [['sol', 'le sol', 0, 180], ['terre', 'la Terre', 1, -35], ['air', 'l’air', 0, -145]], F: [['sol→système', 1.05, -.9, ''], ['Terre→système', 0, .9, '(poids)'], ['air→système', -.5, 0, '(frottements)']], L: 128, pt: [150, 214], fin: 'Les forces <b>ne se compensent pas</b> : la moto accélère vers l’avant.' }
  };
  var DESSIN = { air: airIcone, terre: terreIcone, sol: solIcone, fil: filIcone };
  function sceneDoi(ctx, ex, x, y, w, h, t, al, n) {                              // la situation, dans le cadre de gauche ; al : opacité du système
    var P = [x + w / 2 + EXD[ex].pt[0] - 170 - (ex === 'balle' ? 102 * (1 - n) : 0), EXD[ex].pt[1]], px = P[0], py = y + P[1], g; ctx.save(); rr(ctx, x, y, w, h, 16); ctx.clip(); g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#12305f'); g.addColorStop(1, '#3c6ea8'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    if (ex === 'para') {
      ctx.fillStyle = 'rgba(255,255,255,.22)'; [[40, 0, 40], [270, 170, 52], [90, 300, 46], [250, 420, 38]].forEach(function (c) { var yc = y + h + 40 - ((c[1] + t * 26) % (h + 90)); ctx.beginPath(); ctx.ellipse(x + c[0], yc, c[2], 12, 0, 0, 6.3); ctx.ellipse(x + c[0] + 16, yc - 8, c[2] * .55, 12, 0, 0, 6.3); ctx.fill(); });
      ctx.globalAlpha = al; grandParachutiste(ctx, px, py + 24, 1.18);
    } else if (ex === 'seau') {
      /* une pièce en perspective : mur, plinthe, parquet dont les lames fuient ; le seau est posé dessus, devant le mur */
      var s = py + 59, hz = s - 62, vy = hz - 120, rg = hasard(5), q, u0, u1; g = ctx.createLinearGradient(0, y, 0, hz); g.addColorStop(0, '#263560'); g.addColorStop(1, '#3a4b80'); ctx.fillStyle = g; ctx.fillRect(x, y, w, hz - y);
      function xs(u, yy) { return px + u * (yy - vy) / 120; }                     // abscisse d'une ligne de fuite à la hauteur yy
      g = ctx.createLinearGradient(0, hz, 0, y + h); g.addColorStop(0, '#5e4127'); g.addColorStop(1, '#8a623a'); ctx.fillStyle = g; ctx.fillRect(x, hz, w, y + h - hz);
      for (q = -9; q < 9; q++) {                                                   // lames, de teintes un peu différentes, avec leurs joints
        u0 = q * 34; u1 = u0 + 34; ctx.fillStyle = 'rgba(' + (rg() < .5 ? '255,215,160,' : '40,20,5,') + (.03 + .1 * rg()) + ')'; ctx.beginPath(); ctx.moveTo(xs(u0, hz), hz); ctx.lineTo(xs(u1, hz), hz); ctx.lineTo(xs(u1, y + h), y + h); ctx.lineTo(xs(u0, y + h), y + h); ctx.fill();
        ctx.strokeStyle = 'rgba(35,18,5,.55)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(xs(u0, hz), hz); ctx.lineTo(xs(u0, y + h), y + h); var jo = hz + 14 + rg() * 60, jp = jo + 60 + rg() * 60; [jo, jp].forEach(function (yy) { ctx.moveTo(xs(u0, yy), yy); ctx.lineTo(xs(u1, yy), yy); }); ctx.stroke();
      }
      ctx.fillStyle = '#dfe5f5'; ctx.fillRect(x, hz - 15, w, 13); ctx.fillStyle = 'rgba(10,14,36,.35)'; ctx.fillRect(x, hz - 2, w, 4); ctx.fillStyle = 'rgba(10,14,36,.25)'; ctx.fillRect(x, hz - 17, w, 2);
      ctx.globalAlpha = al; ctx.save(); ctx.filter = 'blur(4px)'; ctx.fillStyle = 'rgba(15,7,0,.5)'; ctx.beginPath(); ctx.moveTo(px - 34, s - 8); ctx.quadraticCurveTo(px + 30, s - 26, px + 104, s - 14); ctx.quadraticCurveTo(px + 112, s, px + 30, s + 6); ctx.quadraticCurveTo(px - 30, s + 8, px - 34, s - 8); ctx.fill(); ctx.restore();   // ombre portée
      ctx.fillStyle = 'rgba(10,4,0,.6)'; ctx.beginPath(); ctx.ellipse(px, s - 9, 41, 12, 0, 0, 6.3); ctx.fill(); seau(ctx, px, s - 60, 1.3);
    } else if (ex === 'balle') {
      /* la balle se balance ; elle est figée à l'instant étudié quand on trace les forces */
      var LF = 205, th0 = .62, th = -.5236 * n - th0 * Math.cos(t * 1.7) * (1 - n), ax = px + LF * .5, ay = py - LF * .866, bx = ax + LF * Math.sin(th), by = ay + LF * Math.cos(th);
      ctx.fillStyle = '#2b3a66'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#56628c'; ctx.fillRect(x, y, w, ay - y); ctx.fillStyle = '#7d8bb5'; ctx.fillRect(x, ay - 5, w, 5);
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.setLineDash([5, 6]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ax, ay, LF, Math.PI / 2 - th0, Math.PI / 2 + th0); ctx.stroke(); ctx.restore();
      ctx.strokeStyle = '#ffcf9a'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); ctx.globalAlpha = al; g = ctx.createRadialGradient(bx - 7, by - 7, 2, bx, by, 21); g.addColorStop(0, '#fff3c4'); g.addColorStop(1, '#e8a020'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, 20, 0, 6.3); ctx.fill();
      var Lv = 82 * n + 150 * Math.sin(t * 1.7) * (1 - n); ctx.globalAlpha = 1; if (Math.abs(Lv) > 5) { vec(ctx, bx, by, bx + Lv * Math.cos(th), by - Lv * Math.sin(th), ORANGE, 4, 15); if (n === 1) nomVec(ctx, 'v', bx + (Lv + 20) * Math.cos(th), by - (Lv + 20) * Math.sin(th) + 8, ORANGE, 26); }   // tangent à la trajectoire, d'autant plus long que la balle va vite
    } else {
      var so = y + 296, TC = 7.5, c = t % TC, vm = 110 + 70 * c, d = 110 * c + 35 * c * c;   /* vitesse qui augmente régulièrement, puis on reprend au début (fondu) */ ctx.fillStyle = '#2b6a4d'; ctx.beginPath(); ctx.moveTo(x, so); for (var q = 0; q <= w; q += 12) ctx.lineTo(x + q, so - 26 - 14 * Math.sin((q + d * .22) / 60)); ctx.lineTo(x + w, so); ctx.fill(); ctx.fillStyle = '#414b6b'; ctx.fillRect(x, so, w, h); ctx.fillStyle = 'rgba(255,255,255,.7)'; for (q = -1; q < 7; q++) ctx.fillRect(x + q * 100 + 100 - d % 100, so + 74, 46, 5);
      ctx.globalAlpha = al; moto(ctx, px, so + 14, 1.12, d / 29);
      var fo = Math.max(t < TC ? 0 : 1 - c / .45, 1 - (TC - c) / .45, 0); if (fo > 0) { ctx.globalAlpha = .9 * fo; ctx.fillStyle = '#0c1436'; ctx.fillRect(x, y, w, h); }
      ctx.globalAlpha = 1 - fo; var vx0 = px + 78 * (1 - n), vy0 = so - 92 - (so - 92 - y - 36) * n; vec(ctx, vx0, vy0, vx0 + vm * .155, vy0, ORANGE, 4, 14); nomVec(ctx, 'v', vx0 - 16, vy0 + 9, ORANGE, 26);
    }
    ctx.restore();
  }
  SonW.def('doi', {
    build: function (el, I) { var s = I.s; s.ex = el.getAttribute('data-ex'); s.vue = el.getAttribute('data-vue') || 'tout'; s.f = [0, 0, 0, 0, 0]; el.innerHTML = corps([]); s.o = toile($('.mw-cv', el), 900, 430, 900); s.av = 0; s.dec = 0; },
    enter: function (el, I) { I.s.tp = null; I.s.t0 = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, E = EXD[s.ex], N = E.ob.length, dt = horloge(s, t), n = etape(el), i, W = 900, H = 430, wg = 340, u, zo;
      if (s.vue === 'forces') n = N + Math.min(1, n);
      for (i = 0; i < N; i++) s.f[i] = clamp(s.f[i] + (n > i ? dt / .8 : -dt / .3), 0, 1); s.av = clamp(s.av + (n > N ? dt / 1.7 : -dt / .3), 0, 1); s.dec = clamp(s.dec + (n > N + 1 ? dt / 1 : -dt / .3), 0, 1); if (s.vue === 'forces') for (i = 0; i < N; i++) s.f[i] = 1;
      zo = lisse(s.av / .4); wg = 340 + 190 * zo; ctx.clearRect(0, 0, W, H); if (s.t0 == null) s.t0 = t; sceneDoi(ctx, s.ex, 0, 0, wg, H, t - s.t0, 1 - .62 * zo, zo);
      // DOI, à droite
      ctx.fillStyle = 'rgba(14,20,56,.72)'; rr(ctx, wg + 14, 0, W - wg - 14, H, 16); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1.2; ctx.stroke();
      var kd = (W - wg - 14) / 546; ctx.save(); ctx.translate(wg + 14, (H - H * kd) / 2); ctx.scale(kd, kd); ctx.translate(-354, 0);
      var cx = 627, cy = N === 2 ? 268 : s.ex === 'balle' ? 178 : 226, rs = 64, ri = 44, bas = s.ex === 'balle';
      E.ob.forEach(function (o, k) {
        u = lisse(s.f[k]); if (u <= 0) return; var a = o[3] * Math.PI / 180, dx = o[3] === 90 ? 0 : 192 * Math.sign(Math.cos(a)), dy = o[3] === 90 ? 178 : o[3] === 180 ? 118 : -132; if (N === 3 && bas && o[3] !== 90) dy = -104; if (s.ex === 'moto' && k) dy = -138; var X = cx + dx, Y = cy + dy, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
        if (o[3] === 90) { X = cx + 0; Y = 366; dy = Y - cy; ux = 0; uy = 1; }
        ctx.save(); doubleFleche(ctx, cx + ux * (rs + 6), cy + uy * (rs + 6), X - ux * (ri + 6), Y - uy * (ri + 6), FORCE, 6, !!o[2], u); ctx.globalAlpha = u; ctx.translate(X, Y); ctx.scale(.7 + .3 * u, .7 + .3 * u); DESSIN[o[0]](ctx, 0, 0, ri); ctx.restore();
        ctx.globalAlpha = u; if (o[3] === 90) txt(ctx, o[1], X + ri + 12, Y, { size: 21, align: 'left' }); else txt(ctx, o[1], X, Y + ri + 18, { size: 21 }); ctx.globalAlpha = 1;
      });
      var g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rs); g.addColorStop(0, '#3a2350'); g.addColorStop(1, '#6b2a5e'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rs, 0, 6.3); ctx.fill(); ctx.strokeStyle = ROSE; ctx.lineWidth = 3; ctx.stroke(); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, rs - 6, 0, 6.3); ctx.stroke();
      if (s.ex === 'para') grandParachutiste(ctx, cx, cy + 20, .5); else if (s.ex === 'seau') seau(ctx, cx, cy + 7, .72); else if (s.ex === 'moto') moto(ctx, cx, cy + 34, .58, 0); else { g = ctx.createRadialGradient(cx - 6, cy - 6, 2, cx, cy, 19); g.addColorStop(0, '#fff3c4'); g.addColorStop(1, '#e8a020'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 18, 0, 6.3); ctx.fill(); }
      if (bas) txt(ctx, 'système', cx - rs - 12, cy + 34, { size: 19, col: ROSE, align: 'right' }); else txt(ctx, 'système', cx, cy + rs + 18, { size: 19, col: ROSE });
      if (n > 0) { var xl = s.ex === 'moto' ? 740 : 374; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = FORCE; ctx.lineWidth = 4; ctx.globalAlpha = .9; ctx.beginPath(); ctx.moveTo(xl, H - 42); ctx.lineTo(xl + 34, H - 42); ctx.stroke(); ctx.setLineDash([2, 8]); ctx.beginPath(); ctx.moveTo(xl, H - 20); ctx.lineTo(xl + 34, H - 20); ctx.stroke(); ctx.restore(); if (s.ex !== 'moto') { txt(ctx, 'contact', xl + 44, H - 42, { size: 16, col: SLATE, align: 'left' }); txt(ctx, 'à distance', xl + 44, H - 20, { size: 16, col: SLATE, align: 'left' }); } else { txt(ctx, 'contact', xl + 44, H - 42, { size: 16, col: SLATE, align: 'left' }); txt(ctx, 'à distance', xl + 44, H - 20, { size: 16, col: SLATE, align: 'left' }); } }
      ctx.restore();
      // forces, sur la situation
      if (s.av > .4) {
        u = lisse((s.av - .4) / .6); var P = [wg / 2 + E.pt[0] - 170, E.pt[1]], dc = lisse(s.dec); ctx.save(); ctx.shadowColor = 'rgba(6,8,22,.95)'; ctx.shadowBlur = 9; E.F.forEach(function (f, k) {
          var x2 = P[0] + f[1] * E.L * u, y2 = P[1] + f[2] * E.L * u, mo = s.ex === 'moto' && !k; ctx.globalAlpha = mo ? 1 - .55 * dc : 1; vec(ctx, P[0], P[1], x2, y2, FORCE, 5, 18); ctx.globalAlpha = u * (mo && dc ? 1 - .3 * dc : 1);
          if (u > .5) {
            /* place de chaque nom : à côté de la pointe, jamais sur une autre flèche */
            var c = mo ? [x2, y2 - 20, 'center'] : f[1] < -.1 ? [x2 - 14, y2 + 8, 'right'] : s.ex === 'balle' && !k ? [x2 + 22, y2 + 34, 'left'] : [x2 + 18, y2 + (f[2] > 0 ? -12 : 26), 'left'];
            nomF(ctx, f[0], c[0], c[1], c[2], 28); if (f[3]) txt(ctx, f[3], c[0], c[1] + 28, { size: 18, align: c[2], col: FORCE_T });
          }
          ctx.globalAlpha = 1;
        });
        if (dc > 0) { var xa = P[0] + E.F[0][1] * E.L, ya = P[1] + E.F[0][2] * E.L; ctx.save(); ctx.globalAlpha = dc; vec(ctx, P[0], P[1], P[0], P[1] + (ya - P[1]) * dc, '#ffc04d', 4.5, 16); vec(ctx, P[0], P[1], P[0] + (xa - P[0]) * dc, P[1], '#5ff0cb', 4.5, 16); ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P[0], ya); ctx.lineTo(xa, ya); ctx.lineTo(xa, P[1]); ctx.stroke(); ctx.setLineDash([]); txt(ctx, 'réaction', P[0] - 14, ya + 16, { size: 20, col: '#ffc04d', align: 'right' }); txt(ctx, 'du support', P[0] - 14, ya + 39, { size: 20, col: '#ffc04d', align: 'right' }); txt(ctx, 'force de propulsion', P[0] + 16, P[1] + 24, { size: 20, col: '#5ff0cb', align: 'left' }); ctx.restore(); }
        ctx.restore(); croix(ctx, P[0], P[1], '#fff', 8);
      }
      message(el, s, n === 0 ? 'Quels objets agissent sur le système ?' : n < N ? (E.ob[n - 1][2] ? 'La Terre attire le système sans le toucher : c’est une action <b>à distance</b>.' : 'Le système est en contact avec ' + E.ob[n - 1][1] + ' : c’est une action <b>de contact</b>.') : n === N ? (s.vue === 'doi' ? 'Diagramme objet-interaction : trait plein pour une action de contact, pointillés pour une action à distance.' : 'Le DOI est complet. Quelles forces tracer ?') : n > N + 1 && s.ex === 'moto' ? 'La réaction du support compense le poids ; la force de propulsion l’emporte sur les frottements de l’air.' : E.fin);
    }
  });

  /* ================================================================= */
  /* Le poids : direction et sens                                          */
  /* ================================================================= */
  function pomme(ctx, x, y, r) {
    var g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r * 1.1); g.addColorStop(0, '#ff9a8a'); g.addColorStop(.5, '#e23b3b'); g.addColorStop(1, '#8f1626'); ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y - r * .72); ctx.bezierCurveTo(x + r * .5, y - r * 1.15, x + r * 1.15, y - r * .7, x + r, y); ctx.bezierCurveTo(x + r * .9, y + r * .8, x + r * .3, y + r * 1.1, x, y + r * .9); ctx.bezierCurveTo(x - r * .3, y + r * 1.1, x - r * .9, y + r * .8, x - r, y); ctx.bezierCurveTo(x - r * 1.15, y - r * .7, x - r * .5, y - r * 1.15, x, y - r * .72); ctx.fill();
    ctx.strokeStyle = '#6b4a2c'; ctx.lineWidth = r * .16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y - r * .7); ctx.quadraticCurveTo(x + r * .05, y - r * 1.1, x + r * .2, y - r * 1.35); ctx.stroke(); ctx.fillStyle = '#4fae52'; ctx.beginPath(); ctx.ellipse(x + r * .55, y - r * 1.15, r * .4, r * .18, -.4, 0, 6.3); ctx.fill(); ctx.restore();
  }
  SonW.def('verticale', {
    build: function (el, I) { var s = I.s; s.f = [0, 0, 0]; el.innerHTML = corps([], true); s.o = toile($('.mw-cv', el), 880, 330, 880); },
    enter: function (el, I) { I.s.tp = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, H = 330, n = etape(el), dt = horloge(s, t), i, g; for (i = 0; i < 3; i++) s.f[i] = clamp(s.f[i] + (n > i ? dt / .9 : -dt / .3), 0, 1); var d = lisse(s.f[0]), f = lisse(s.f[1]), nr = lisse(s.f[2]);
      ctx.clearRect(0, 0, 880, H);
      // à gauche : une pomme sur sa branche, à côté d'un fil à plomb
      ctx.save(); rr(ctx, 0, 0, 432, H, 16); ctx.clip(); g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#12305f'); g.addColorStop(1, '#3c6ea8'); ctx.fillStyle = g; ctx.fillRect(0, 0, 432, H); ctx.fillStyle = '#2b6a4d'; ctx.beginPath(); ctx.ellipse(150, 330, 330, 52, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#23573f'; ctx.fillRect(0, 306, 432, 30);
      ctx.strokeStyle = '#5e4127'; ctx.lineCap = 'round'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(40, 320); ctx.quadraticCurveTo(52, 180, 34, 30); ctx.stroke(); ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(40, 110); ctx.quadraticCurveTo(110, 60, 330, 62); ctx.stroke();
      ctx.fillStyle = '#2f8a4e'; [[30, 20, 74, 48], [100, 26, 60, 34], [160, 34, 46, 24], [-6, 70, 50, 40], [342, 54, 42, 22], [300, 38, 34, 18]].forEach(function (c) { ctx.beginPath(); ctx.ellipse(c[0], c[1], c[2], c[3], 0, 0, 6.3); ctx.fill(); }); ctx.fillStyle = 'rgba(120,220,130,.25)'; [[20, 8, 50, 26], [104, 16, 36, 16], [344, 46, 26, 10]].forEach(function (c) { ctx.beginPath(); ctx.ellipse(c[0], c[1], c[2], c[3], 0, 0, 6.3); ctx.fill(); });
      var ap = .05 * Math.sin(t * 2.1), xf = 316, lf = 168; ctx.strokeStyle = '#f2e3c4'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xf, 64); ctx.lineTo(xf + lf * Math.sin(ap), 64 + lf * Math.cos(ap)); ctx.stroke(); ctx.save(); ctx.translate(xf, 64); ctx.rotate(-ap); g = ctx.createLinearGradient(-10, 0, 10, 0); g.addColorStop(0, '#8b97bd'); g.addColorStop(.4, '#eef2fc'); g.addColorStop(1, '#59658f'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-9, lf); ctx.lineTo(9, lf); ctx.lineTo(9, lf + 14); ctx.lineTo(0, lf + 34); ctx.lineTo(-9, lf + 14); ctx.closePath(); ctx.fill(); ctx.restore(); txt(ctx, 'fil à plomb', xf + 20, 236, { size: 17, align: 'left', col: SLATE });
      ctx.strokeStyle = '#6b4a2c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(190, 68); ctx.lineTo(190, 96); ctx.stroke(); pomme(ctx, 190, 112, 21);
      if (d > 0) { ctx.save(); ctx.globalAlpha = d; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.setLineDash([8, 7]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(190, 112 - 100 * d); ctx.lineTo(190, 112 + 192 * d); ctx.stroke(); ctx.restore(); }
      if (f > 0) { vec(ctx, 190, 112, 190, 112 + 112 * f, FORCE, 6, 20); } if (f > .9) { nomVec(ctx, 'P', 162, 210, FORCE_T, 30); } ctx.restore();
      // à droite : la Terre et des nounours tout autour
      ctx.save(); rr(ctx, 448, 0, 432, H, 16); ctx.clip(); ctx.fillStyle = '#070b22'; ctx.fillRect(448, 0, 432, H); ctx.translate(448, 0); etoiles(ctx, 432, H, .7, 1.1); var cx = 216, cy = 165, R = 84; terreRealiste(ctx, cx, cy, R, { lon0: 15, lat0: 18 });
      [-90, -18, 54, 126, 198].forEach(function (a) {
        var u = a * Math.PI / 180, c = Math.cos(u), z = Math.sin(u), e = R + 21; if (d > 0) { ctx.save(); ctx.globalAlpha = .75 * d; ctx.strokeStyle = '#fff'; ctx.setLineDash([6, 6]); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(cx + c * (e + 26 * d), cy + z * (e + 26 * d)); ctx.lineTo(cx + c * e * (1 - d), cy + z * e * (1 - d)); ctx.stroke(); ctx.restore(); }
        ctx.save(); ctx.translate(cx + c * e, cy + z * e); ctx.rotate(u + Math.PI / 2); ours(ctx, 0, 0, .42, ROSE, 1); ctx.restore(); if (f > 0) vec(ctx, cx + c * e, cy + z * e, cx + c * (e - 52 * f), cy + z * (e - 52 * f), FORCE, 4.5, 15);
      });
      if (d > 0) { ctx.globalAlpha = d; croix(ctx, cx, cy, '#fff', 6); ctx.globalAlpha = 1; } ctx.restore();
    }
  });

  /* ================================================================= */
  /* Le poids : balance, dynamomètre et graphique (d'après le TP)          */
  /* ================================================================= */
  (function () {
    var OBJ = [['clés', .08, .8], ['pomme', .15, 1.5], ['trousse', .22, 2.1], ['livre', .35, 3.5], ['gourde', .48, 4.7]];   /* nom, masse mesurée (kg), poids mesuré (N) */
    var XB = 104, YB = 300, XD = 318, YD = 92, GX = 512, GY = 356, GW = 336, GH = 306;
    function objet(ctx, i, x, y, al) {   /* (x, y) : milieu du dessous ; hauteur ≈ 40 à 80 */
      ctx.save(); ctx.globalAlpha = al === undefined ? 1 : al; ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; var g;
      if (i === 0) { ctx.strokeStyle = '#cfd6f5'; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(0, -30, 11, 0, 6.3); ctx.stroke(); [[-.35, '#ffd45e'], [.3, '#b9c4e6']].forEach(function (k) { ctx.save(); ctx.translate(0, -20); ctx.rotate(k[0]); ctx.fillStyle = k[1]; ctx.beginPath(); ctx.arc(0, 0, 7, 0, 6.3); ctx.fill(); ctx.fillRect(-2.2, 4, 4.4, 17); ctx.fillRect(2, 12, 4, 3); ctx.fillRect(2, 17, 5, 3); ctx.restore(); }); }
      else if (i === 1) { pomme(ctx, 0, -18, 19); }
      else if (i === 2) { g = ctx.createLinearGradient(0, -30, 0, 0); g.addColorStop(0, '#9b7bff'); g.addColorStop(1, '#5b3bc0'); ctx.fillStyle = g; rr(ctx, -40, -30, 80, 30, 13); ctx.fill(); ctx.strokeStyle = '#efe9ff'; ctx.lineWidth = 2; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(-30, -21); ctx.lineTo(28, -21); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = '#ffd45e'; rr(ctx, 26, -24, 11, 6, 2); ctx.fill(); }
      else if (i === 3) { ctx.fillStyle = '#f3ead6'; ctx.fillRect(-36, -21, 70, 18); ctx.strokeStyle = 'rgba(90,70,40,.35)'; ctx.lineWidth = 1; for (var q = 0; q < 4; q++) { ctx.beginPath(); ctx.moveTo(-34, -18 + q * 4); ctx.lineTo(33, -18 + q * 4); ctx.stroke(); } ctx.fillStyle = '#2f7fd6'; rr(ctx, -40, -25, 78, 6, 3); ctx.fill(); rr(ctx, -40, -6, 78, 6, 3); ctx.fill(); rr(ctx, -41, -25, 8, 25, 4); ctx.fill(); ctx.fillStyle = '#ffd45e'; ctx.fillRect(16, -22, 5, 17); }
      else { g = ctx.createLinearGradient(-15, 0, 15, 0); g.addColorStop(0, '#138a6b'); g.addColorStop(.35, '#5ff0cb'); g.addColorStop(1, '#0f6f57'); ctx.fillStyle = g; rr(ctx, -15, -62, 30, 62, 8); ctx.fill(); ctx.fillStyle = '#e8edfb'; rr(ctx, -9, -74, 18, 13, 3); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(-15, -42, 30, 5); }
      ctx.restore();
    }
    var HT = [44, 42, 32, 27, 76];                                                /* hauteur de chaque objet, pour l'accrocher */
    function X(m) { return GX + m / .5 * GW; } function Y(p) { return GY - p / 5 * GH; }
    function balance(ctx, val) {
      var g = ctx.createLinearGradient(0, YB, 0, YB + 60); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(XB, YB + 62, 92, 9, 0, 0, 6.3); ctx.fill(); g.addColorStop(0, '#dfe5f5'); g.addColorStop(1, '#8a97bf'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(XB - 66, YB + 14); ctx.lineTo(XB + 66, YB + 14); ctx.lineTo(XB + 82, YB + 60); ctx.lineTo(XB - 82, YB + 60); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#59658f'; ctx.fillRect(XB - 12, YB + 6, 24, 9);
      g = ctx.createLinearGradient(XB - 72, 0, XB + 72, 0); g.addColorStop(0, '#8b97bd'); g.addColorStop(.4, '#f4f7ff'); g.addColorStop(1, '#6d79a3'); ctx.fillStyle = g; rr(ctx, XB - 72, YB, 144, 8, 4); ctx.fill(); ctx.fillStyle = '#0d2b2a'; rr(ctx, XB - 62, YB + 23, 124, 29, 5); ctx.fill(); ctx.save(); ctx.font = '700 21px "Courier New", monospace'; ctx.fillStyle = '#7dffb0'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(fmt(val, 3) + ' kg', XB + 55, YB + 38.5); ctx.restore();
    }
    function dynamo(ctx, p, i, bal) {   /* cadran gradué de 0 à 5 N, sur sa potence */
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(XD + 92, YB + 62, 56, 8, 0, 0, 6.3); ctx.fill(); var g = ctx.createLinearGradient(XD + 86, 0, XD + 98, 0); g.addColorStop(0, '#8b97bd'); g.addColorStop(.4, '#eef2fc'); g.addColorStop(1, '#59658f'); ctx.fillStyle = '#6d79a3'; rr(ctx, XD + 42, YB + 48, 100, 12, 4); ctx.fill(); ctx.fillStyle = g; ctx.fillRect(XD + 87, 24, 10, YB + 26); ctx.fillStyle = '#a9b5d8'; ctx.fillRect(XD, YD - 5, 100, 9); ctx.fillStyle = '#3a4468'; rr(ctx, XD + 80, YD - 13, 24, 25, 4); ctx.fill();
      var R = 62, i2, a; ctx.fillStyle = '#c3cde0'; ctx.beginPath(); ctx.arc(XD, YD, R + 5, 0, 6.3); ctx.fill(); ctx.fillStyle = '#fbfcff'; ctx.beginPath(); ctx.arc(XD, YD, R, 0, 6.3); ctx.fill();
      for (i2 = 0; i2 <= 50; i2++) { a = -2.36 - 1.5708 + 4.71 * i2 / 50 + 0; var gr = i2 % 10 === 0, r0 = gr ? 48 : i2 % 5 ? 55 : 52; ctx.strokeStyle = '#26324f'; ctx.lineWidth = gr ? 2 : 1; ctx.beginPath(); ctx.moveTo(XD + r0 * Math.cos(a), YD + r0 * Math.sin(a)); ctx.lineTo(XD + 59 * Math.cos(a), YD + 59 * Math.sin(a)); ctx.stroke(); if (gr) { ctx.save(); ctx.fillStyle = '#26324f'; ctx.font = '700 14px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(i2 / 10, XD + 38 * Math.cos(a), YD + 38 * Math.sin(a)); ctx.restore(); } }
      a = -2.36 - 1.5708 + 4.71 * p / 5; ctx.strokeStyle = '#e23b3b'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(XD - 10 * Math.cos(a), YD - 10 * Math.sin(a)); ctx.lineTo(XD + 52 * Math.cos(a), YD + 52 * Math.sin(a)); ctx.stroke(); ctx.fillStyle = '#26324f'; ctx.beginPath(); ctx.arc(XD, YD, 5, 0, 6.3); ctx.fill(); ctx.save(); ctx.fillStyle = '#26324f'; ctx.font = '700 15px ' + FONT; ctx.textAlign = 'center'; ctx.fillText('N', XD, YD + 34); ctx.restore();
      var yc = 196 + p * 5 + bal; ctx.strokeStyle = '#f2e3c4'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(XD, YD + R + 5); ctx.lineTo(XD, yc); ctx.stroke(); ctx.strokeStyle = '#cfd6f5'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(XD, yc + 6, 6, -1.57, 2.4); ctx.stroke(); return yc + 10;
    }
    SonW.def('mesures', {
      build: function (el, I) {
        var s = I.s; s.pts = []; s.i = -1; s.u = 0; s.dr = 0; s.en = 0; s.mode = ''; s.p = 0;
        el.innerHTML = corps(['<span class="w-lab">mesurer</span>' + OBJ.map(function (o, i) { return btn(o[0], '', 'data-i="' + i + '"'); }).join(''), btn('Tracer une droite', 'go', 'data-d="1"') + btn('Encadrer les points', 'go', 'data-e="1"') + btn('↺ Effacer', '', 'data-z="1"')]); s.o = toile($('.mw-cv', el), 880, 390, 880);
        clics(el, function (b, a) {
          if (s.i >= 0 && s.pts.indexOf(s.i) < 0) s.pts.push(s.i);
          if (a('data-i')) { s.i = +a('data-i'); s.u = 0; s.mode = ''; s.pts = s.pts.filter(function (k) { return k !== s.i; }); choisir(el, 'data-i', s.i); }
          else if (a('data-z')) { s.pts = []; s.i = -1; s.mode = ''; choisir(el, 'data-i', -1); }
          else { s.u = 9; s.mode = s.pts.length < 3 ? 'peu' : a('data-d') ? 'droite' : 'cadre'; }
        });
      },
      enter: function (el, I) { I.s.tp = null; },
      tick: function (el, I, t) {
        var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), i, o = OBJ[s.i], u; s.u += dt; u = s.u; ctx.clearRect(0, 0, 880, 390); ctx.fillStyle = 'rgba(14,20,56,.72)'; rr(ctx, 0, 0, 440, 390, 16); ctx.fill(); rr(ctx, 452, 0, 428, 390, 16); ctx.fill();
        /* un objet : posé sur la balance (0 à 1,5 s), porté au dynamomètre (1,5 à 2,3 s), pesé (jusqu'à 3,9 s), puis reporté sur le graphique */
        var m = 0, but = 0, bal = 0; if (o) { if (u > .5 && u < 1.6) m = o[1] * lisse((u - .5) / .35); if (u >= 2.3) { var z = u - 2.3; but = o[2]; bal = Math.exp(-2.4 * z) * Math.cos(11 * z); } }
        s.p = o && u >= 2.3 ? but * (1 - bal) : s.p * Math.exp(-dt * 9); if (s.p < .004) s.p = 0; balance(ctx, m); var yo = dynamo(ctx, clamp(s.p, 0, 5), s.i, 0);
        txt(ctx, 'balance : masse', XB, 380, { size: 16, col: ORANGE }); txt(ctx, 'dynamomètre : poids', 344, 380, { size: 16, col: FORCE_T });
        /* tableau de mesures, comme dans le TP */
        var vus = s.pts.concat(o && u > 3.9 && s.pts.indexOf(s.i) < 0 ? [s.i] : []).sort(); ctx.strokeStyle = 'rgba(160,190,255,.25)'; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i <= 6; i++) { ctx.moveTo(20, 14 + i * 27); ctx.lineTo(224, 14 + i * 27); } [20, 122, 224].forEach(function (xx) { ctx.moveTo(xx, 14); ctx.lineTo(xx, 176); }); ctx.stroke(); txt(ctx, 'masse (kg)', 71, 28, { size: 15, col: ORANGE }); txt(ctx, 'poids (N)', 173, 28, { size: 15, col: FORCE_T }); vus.forEach(function (k, l) { txt(ctx, fmt(OBJ[k][1], 3), 71, 55 + l * 27, { size: 16 }); txt(ctx, fmt(OBJ[k][2], 1), 173, 55 + l * 27, { size: 16 }); });
        if (o) { var q = lisse((u - 1.5) / .8), xo, y1; if (u < .5) { xo = XB; y1 = YB - 70 * (1 - lisse(u / .5)); } else if (u < 1.5) { xo = XB; y1 = YB; } else { xo = XB + (XD - XB) * q; y1 = YB + (yo + HT[s.i] - YB) * q - 60 * Math.sin(Math.PI * q); } objet(ctx, s.i, xo, y1, u < .3 ? u / .3 : 1); if (u > 3.3) { ctx.globalAlpha = lisse((u - 3.3) / .4); vec(ctx, XD, yo + HT[s.i] / 2, XD, yo + HT[s.i] / 2 + 14 + 11 * o[2], FORCE, 5, 16); nomVec(ctx, 'P', XD + 26, yo + HT[s.i] / 2 + 10 + 11 * o[2], FORCE_T, 24); ctx.globalAlpha = 1; } }
        // graphique
        ctx.strokeStyle = 'rgba(160,190,255,.16)'; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i <= 5; i++) { ctx.moveTo(X(i / 10), GY); ctx.lineTo(X(i / 10), Y(5)); ctx.moveTo(GX, Y(i)); ctx.lineTo(X(.5), Y(i)); } ctx.stroke(); vec(ctx, GX, GY, GX + GW + 22, GY, SLATE, 2.2, 11); vec(ctx, GX, GY, GX, GY - GH - 26, SLATE, 2.2, 11);
        for (i = 0; i <= 5; i++) { txt(ctx, fmt(i / 10, i ? 1 : 0), X(i / 10), GY + 17, { size: 15, col: SLATE }); if (i) txt(ctx, String(i), GX - 13, Y(i), { size: 15, col: SLATE }); } txt(ctx, 'masse (kg)', GX + GW + 18, GY - 16, { size: 17, col: ORANGE, align: 'right' }); txt(ctx, 'poids (N)', GX + 14, 22, { size: 17, col: FORCE_T, align: 'left' });
        s.dr = clamp(s.dr + (s.mode === 'droite' ? dt / 1.2 : -dt / .3), 0, 1); s.en = clamp(s.en + (s.mode === 'cadre' ? dt / 1.2 : -dt / .3), 0, 1);
        function dte(a, z, col, tir) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; if (tir) ctx.setLineDash([9, 6]); ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(.5 * z), Y(.5 * z * a)); ctx.stroke(); ctx.restore(); }
        if (s.dr > 0) { dte(9.8, lisse(s.dr), '#5ff0cb'); if (s.dr === 1) { txt(ctx, 'P = 9,8 × m', X(.34), Y(2.35), { size: 21, col: '#5ff0cb' }); } }
        if (s.en > 0) { u = lisse(s.en); ctx.fillStyle = 'rgba(111,176,255,.16)'; ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(.5 * u), Y(4.75 * u)); ctx.lineTo(X(.495 * u), Y(5 * u)); ctx.fill(); dte(9.5, u, '#6fb0ff', 1); dte(10.1, u * .99, '#ff8fc4', 1); if (s.en === 1) { txt(ctx, '10,1 × m', X(.3), Y(4.1), { size: 19, col: '#ff8fc4' }); txt(ctx, '9,5 × m', X(.4), Y(2.6), { size: 19, col: '#8fc0ff' }); } }
        s.pts.forEach(function (k) { croix(ctx, X(OBJ[k][1]), Y(OBJ[k][2]), '#ff5a6e', 7); ctx.save(); ctx.translate(0, 0); ctx.restore(); });
        if (o && s.pts.indexOf(s.i) < 0) { u = s.u; if (u > 3.9) { var w = lisse((u - 3.9) / .9), xp = X(o[1]), yp = Y(o[2]); ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(xp, GY); ctx.lineTo(xp, GY + (yp - GY) * w); ctx.moveTo(GX, yp); ctx.lineTo(GX + (xp - GX) * w, yp); ctx.stroke(); ctx.restore(); if (w > .95) croix(ctx, xp, yp, '#ff5a6e', 8); if (u > 5.6) s.pts.push(s.i); } }
        var nb = s.pts.length; u = s.u;
        message(el, s, s.mode === 'peu' ? 'Mesurer d’abord au moins trois objets.' : s.mode === 'droite' ? 'Le poids est <b>proportionnel</b> à la masse. Le coefficient directeur, environ <b>9,8 N·kg⁻¹</b>, est la pesanteur terrestre g.' : s.mode === 'cadre' ? 'Tous les points sont pris en sandwich entre deux droites : <b>9,5 N·kg⁻¹ &lt; g &lt; 10,1 N·kg⁻¹</b>.' : !o ? 'La balance mesure la masse, le dynamomètre mesure le poids. Choisir un objet.' : nb < 5 || u < 5.6 ? (u < 1.5 ? 'Sur la balance : m = <b>' + fmt(o[1], 3) + ' kg</b>.' : u < 3.9 ? 'Accroché au dynamomètre : P = <b>' + fmt(o[2], 1) + ' N</b>.' : 'm = <b>' + fmt(o[1], 3) + ' kg</b> et P = <b>' + fmt(o[2], 1) + ' N</b> : un point de plus sur le graphique.') : 'Que remarquer sur l’alignement des cinq points ?');
      }
    });
  })();

  /* ================================================================= */
  /* Un palet sur différentes surfaces                                     */
  /* ================================================================= */
  (function () {
    var ECARTS = [];
    var TROUS = (function () { var h = hasard(41), L = []; for (var i = 0; i < 260; i++) L.push([h(), h()]); return L; })();
    var surf = 'air', duree = 'court', t = 0, run = false, cnv, V0 = 3;
    var SU = { air: [0.04, '#24507c', 'coussin d\u2019air'], glace: [0.15, '#3b7fa8', 'glace'], parquet: [1.5, '#7d5c36', 'parquet'], moquette: [4, '#54476f', 'moquette'] };
    function x(t) { var a = SU[surf][0], ts = V0 / a; return t < ts ? V0 * t - 0.5 * a * t * t : V0 * ts / 2; }
    function T() { return duree === 'court' ? 0.6 : 6; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, Lm = duree === 'court' ? 2.0 : 19, k = (W - 40) / Lm, x0 = 20, y = H * 0.55, s = SU[surf];
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = s[1]; rr(ctx, 6, H * 0.18, W - 12, H * 0.74, 12); ctx.fill();
      if (surf === 'parquet') { ctx.strokeStyle = 'rgba(40,22,5,0.4)'; for (var p = 6; p < W; p += 34) { ctx.beginPath(); ctx.moveTo(p, H * 0.18); ctx.lineTo(p, H * 0.92); ctx.stroke(); } }
      if (surf === 'air') { ctx.fillStyle = 'rgba(190,230,255,0.2)'; TROUS.forEach(function (q) { ctx.beginPath(); ctx.arc(12 + q[0] * (W - 24), H * (0.2 + 0.7 * q[1]), 1.1, 0, 6.3); ctx.fill(); }); }
      ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1; rr(ctx, 6, H * 0.18, W - 12, H * 0.74, 12); ctx.stroke();
      for (var m = 0; m <= Lm; m += (duree === 'court' ? 0.5 : 5)) { var xm = x0 + m * k; ctx.fillStyle = SLATE; ctx.fillRect(xm, H * 0.86, 1, 8); txt(ctx, fmt(m, duree === 'court' ? 1 : 0) + ' m', xm, H * 0.82, { size: 10, col: SLATE }); }
      var N = 10, dt = T() / N, prev = null, ecarts = [];
      for (var j = 0; j <= N; j++) { var tj = j * dt; if (tj > t + 1e-9) { break; } var xj = x0 + x(tj) * k; ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); ctx.arc(xj, y, 9, 0, 2 * Math.PI); ctx.fill(); croix(ctx, xj, y, ROUGE, 3.5); if (prev !== null) { ecarts.push(x(tj) - prev); } prev = x(tj); }
      var xp = x0 + x(Math.min(t, T())) * k; ctx.fillStyle = '#f4f6ff'; ctx.beginPath(); ctx.arc(xp, y, 10, 0, 2 * Math.PI); ctx.fill(); ctx.fillStyle = '#8fa3d2'; ctx.beginPath(); ctx.arc(xp, y, 6, 0, 2 * Math.PI); ctx.fill();
      pill(ctx, s[2] + ' · une photo toutes les ' + fmt(dt, duree === 'court' ? 2 : 1) + ' s', 10, 14, { size: 11.5, col: NAVY, align: 'left', stroke: GRID2 });
      ECARTS = ecarts;
    }

    SonW.def('palet', {
      build: function (el, I) { var s = I.s; el.innerHTML = corps(['<span class="w-lab">surface</span>' + Object.keys(SU).map(function (k) { return btn(SU[k][2], '', 'data-s="' + k + '"'); }).join(''), '<span class="w-lab">observer pendant</span>' + btn('0,6 s', '', 'data-d="court"') + btn('6 s', '', 'data-d="long"') + btn('▶ Lancer', 'go', 'data-g="1"')]); cnv = s.o = toile($('.mw-cv', el), 880, 270, 600); choisir(el, 'data-s', surf); choisir(el, 'data-d', duree); clics(el, function (b, a) { if (a('data-s')) { surf = a('data-s'); choisir(el, 'data-s', surf); } if (a('data-d')) { duree = a('data-d'); choisir(el, 'data-d', duree); } t = 0; run = true; }); },
      enter: function (el, I) { t = 0; run = true; I.s.tp = null; },
      tick: function (el, I, tps) {
        var s = I.s, dt = horloge(s, tps); if (run) { t += dt * (duree === 'court' ? .25 : 1); if (t >= T()) { t = T(); run = false; } } draw(cnv); var e = ECARTS, m = 'Le palet glisse… (il est lancé à 3 m/s)';
        if (!run && e.length > 1) { var fin = e[e.length - 1], d = Math.abs((fin - e[0]) / e[0] * 100); m = fin < 1e-6 ? 'Les frottements ont <b>arrêté</b> le palet avant la fin de l’observation.' : d < 6 ? 'Positions presque également espacées (' + fmt(d, 0) + ' % d’écart) : à l’œil, le mouvement est <b>rectiligne uniforme</b>.' : 'Les positions se resserrent (' + fmt(d, 0) + ' % d’écart) : le palet <b>ralentit</b>, les frottements se voient.'; }
        message(el, s, m);
      }
    });
  })();

  /* ================================================================= */
  /* Lâcher une balle à vélo                                               */
  /* ================================================================= */
  (function () {
    var chkI = { checked: true }, chkT = { checked: true }, chkR = { checked: true };
    var V = 5, G = 9.8, HB = 1.35, ref = 'sol', S, trace, cnv, camSol = 0, NU = [[2, 0.12], [12, 0.22], [24, 0.1]];
    function init(x0) { x0 = x0 === undefined ? 1.5 : x0; S = { t: 0, X: x0, lache: false, bx: x0 + 0.55, by: HB, u: 0, vy: 0, sol: false }; trace = []; camSol = 0; }
    function step(dt) {
      dt = Math.min(dt, 0.04) * (chkR.checked ? 0.2 : 0.7); S.t += dt; S.X += V * dt;
      if (!S.lache) { S.bx = S.X + 0.55; S.by = HB; if (S.bx * cnv.H / 4.2 >= cnv.W / 2) {   /* lâcher automatique au milieu de la scène (vue du sol) */ S.lache = true; S.u = chkI.checked ? V : 0; S.vy = 0; } }
      if (S.lache) {
        S.bx += S.u * dt; if (!S.sol) { S.vy -= G * dt; S.by += S.vy * dt; if (S.by <= 0.035) { S.by = 0.035; S.vy = -S.vy * 0.55; S.u *= 0.75; if (Math.abs(S.vy) < 0.6) { S.sol = true; S.vy = 0; } } } else { S.u *= Math.pow(0.3, dt); }
      }
      trace.push([S.bx, S.by, S.X, S.t, S.lache]); if (trace.length > 900) { trace.shift(); }
      draw(cnv); if (dehors(cnv)) { S.fini = true; return false; } return S.t < 30;
    }
    function dehors(o) {   /* le vélo ou la balle est-il sorti du cadre, dans le référentiel affiché ? */
      var k = o.H / 4.2, cam = ref === 'velo' ? S.X - (o.W * 0.42) / k : camSol, xv = (S.X - cam) * k, xb = (S.bx - cam) * k;
      return xv - 0.9 * k > o.W || xv + 0.9 * k < 0 || xb > o.W + 10 || xb < -10;
    }
    function velo(ctx, x, sol, k) {   /* vélo et cycliste vus de profil */
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; var r = 0.34 * k, xa = x - 0.5 * k, xb = x + 0.55 * k, yw = sol - r;
      [xa, xb].forEach(function (xx) { ctx.strokeStyle = '#e8eeff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(xx, yw, r, 0, 2 * Math.PI); ctx.stroke(); ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1; for (var a = 0; a < 6; a++) { ctx.beginPath(); ctx.moveTo(xx, yw); ctx.lineTo(xx + r * Math.cos(a + S.X), yw + r * Math.sin(a + S.X)); ctx.stroke(); } });
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(xa, yw); ctx.lineTo(x - 0.05 * k, yw); ctx.lineTo(x - 0.2 * k, sol - 0.85 * k); ctx.lineTo(xa, yw); ctx.moveTo(x - 0.2 * k, sol - 0.85 * k); ctx.lineTo(x + 0.42 * k, sol - 0.85 * k); ctx.lineTo(x - 0.05 * k, yw); ctx.moveTo(x + 0.42 * k, sol - 0.85 * k); ctx.lineTo(xb, yw); ctx.stroke();
      ctx.strokeStyle = '#1E3A8A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 0.22 * k, sol - 0.95 * k); ctx.lineTo(x - 0.05 * k, sol - 1.45 * k); ctx.stroke();   /* torse */
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 4.5; var pa = S.X * 3; ctx.beginPath(); ctx.moveTo(x - 0.22 * k, sol - 0.95 * k); ctx.lineTo(x + 0.05 * k, sol - 0.6 * k + 0.08 * k * Math.sin(pa)); ctx.lineTo(x - 0.05 * k + 0.15 * k * Math.cos(pa), yw + 0.12 * k * Math.sin(pa)); ctx.stroke();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 0.42 * k, sol - 0.85 * k); ctx.lineTo(x + 0.47 * k, sol - 1.08 * k); ctx.lineTo(x + 0.36 * k, sol - 1.12 * k); ctx.stroke();   /* potence et guidon */
      ctx.fillStyle = '#111827'; rr(ctx, x + 0.31 * k, sol - 1.15 * k, 0.1 * k, 0.06 * k, 2); ctx.fill();
      var PEAU = '#8b5cf6';   /* peau violette */
      function brasV(pts) { ctx.lineWidth = 3.6; ctx.strokeStyle = '#1E3A8A'; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.stroke(); ctx.strokeStyle = PEAU; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.stroke(); ctx.fillStyle = PEAU; ctx.beginPath(); ctx.arc(pts[2][0], pts[2][1], 0.035 * k, 0, 2 * Math.PI); ctx.fill(); }   /* manche courte, puis avant-bras et main */
      brasV([[x - 0.05 * k, sol - 1.38 * k], [x + 0.18 * k, sol - 1.22 * k], [x + 0.35 * k, sol - 1.12 * k]]);   /* bras sur le guidon */
      if (!S.lache) { brasV([[x - 0.05 * k, sol - 1.4 * k], [x + 0.3 * k, sol - 1.3 * k], [x + 0.5 * k, sol - HB * k + 0.05 * k]]); }   /* bras tendu qui tient la balle */
      ctx.fillStyle = PEAU; ctx.beginPath(); ctx.arc(x, sol - 1.58 * k, 0.11 * k, 0, 2 * Math.PI); ctx.fill(); ctx.beginPath(); ctx.arc(x + 0.105 * k, sol - 1.57 * k, 0.025 * k, 0, 2 * Math.PI); ctx.fill();   /* tête et nez */
      ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(x - 0.03 * k, sol - 1.6 * k, 0.1 * k, Math.PI * 0.7, Math.PI * 1.25); ctx.fill();   /* cheveux courts, sous le casque */
      ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(x - 0.01 * k, sol - 1.62 * k, 0.12 * k, Math.PI, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = '#111827'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 0.015 * k, sol - 1.62 * k); ctx.lineTo(x + 0.005 * k, sol - 1.49 * k); ctx.stroke();   /* casque et sa jugulaire, près du cou */
      ctx.restore();
    }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, k = H / 4.2, sol = H - 30, cam = ref === 'velo' ? S.X - (W * 0.42) / k : camSol;
      function sx(x) { return (x - cam) * k; }
      ctx.clearRect(0, 0, W, H); decorCampagne(ctx, W, H, sol, sx, cam, k, NU);
      if (chkT.checked && trace.length > 1) {
        ctx.save(); ctx.strokeStyle = TRAJ; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.setLineDash([0.1, 6]); ctx.beginPath();
        var deb = true; trace.forEach(function (q) { if (ref === 'velo' && !q[4] && S.t - q[3] > 0.6) { deb = true; return; } var x = ref === 'velo' ? sx(q[0] - q[2] + S.X) : sx(q[0]), y = sol - q[1] * k - 0.07 * k; if (deb) { ctx.moveTo(x, y); deb = false; } else { ctx.lineTo(x, y); } }); ctx.stroke(); ctx.restore();   /* vue du vélo, tant que la balle est tenue, la trace ne persiste que 0,6 s ; vue du sol, on garde toute la trajectoire */
      }
      velo(ctx, sx(S.X), sol, k);
      var bx = sx(S.bx), by = sol - S.by * k - 0.07 * k, gb = ctx.createRadialGradient(bx - 2, by - 2, 1, bx, by, 0.07 * k + 2); gb.addColorStop(0, '#ECFCCB'); gb.addColorStop(1, '#A3E635'); ctx.fillStyle = gb; ctx.beginPath(); ctx.arc(bx, by, 0.07 * k + 2, 0, 2 * Math.PI); ctx.fill();
      if (!S.sol) { var vx = (S.lache ? S.u : V) - (ref === 'velo' ? V : 0), vyb = S.lache ? S.vy : 0, f = 0.09 * k; if (Math.hypot(vx, vyb) > 0.2) { vec(ctx, bx, by, bx + vx * f, by - vyb * f, ORANGE, 2.6, 10); } }   /* vecteur vitesse de la balle, tenue ou lâchée */
      pill(ctx, 'référentiel ' + (ref === 'sol' ? 'terrestre' : 'du vélo'), 10, 16, { size: 12, col: NAVY, align: 'left', stroke: GRID2 });
      if (!chkI.checked) { pill(ctx, 'sans inertie (imaginaire\u00A0!)', W - 10, 16, { size: 11.5, col: '#B91C1C', align: 'right', stroke: '#FECACA' }); }
    }

    SonW.def('velo', {
      build: function (el, I) { var s = I.s; el.innerHTML = corps(['<span class="w-lab">observer depuis</span>' + btn('le sol', '', 'data-f="sol"') + btn('le vélo', '', 'data-f="velo"') + btn('sans inertie ?', '', 'data-i="1"') + btn('▶ Lancer', 'go', 'data-g="1"')]); cnv = s.o = toile($('.mw-cv', el), 880, 390, 620); init(); choisir(el, 'data-f', ref); clics(el, function (b, a) { if (a('data-f')) { ref = a('data-f'); choisir(el, 'data-f', ref); } if (a('data-i')) { chkI.checked = !chkI.checked; b.classList.toggle('on', !chkI.checked); } init(); s.fini = false; }); },
      enter: function (el, I) { init(-.65); I.s.fini = false; I.s.tp = null; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t); cadreRond(cnv, function () { if (!s.fini) { if (step(dt) === false) s.fini = true; } else draw(cnv); });
        message(el, s, !S.lache ? 'Le cycliste roule à vitesse constante, une balle à la main. Il va la lâcher : où va-t-elle tomber ?' : !chkI.checked ? 'Sans inertie, la balle perdrait sa vitesse horizontale dès le lâcher et tomberait loin derrière. <b>Ce n’est pas ce qu’on observe !</b>' : ref === 'sol' ? 'Vue du sol, la balle <b>garde sa vitesse horizontale</b> : elle avance avec le vélo tout en tombant.' : 'Vue du vélo, la balle tombe <b>à la verticale</b> : horizontalement, elle avance exactement comme le cycliste.');
      }
    });
  })();

  /* ================================================================= */
  /* L'ourson et la voiture                                                */
  /* ================================================================= */
  function jeep(ctx, x, sol, k) {                                                 // jeep de profil, avant à droite ; x : bord arrière ; longueur ≈ 190 k
    ctx.save(); ctx.translate(x, sol); ctx.scale(k, k); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.strokeStyle = '#8fb8f5'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(14, -66); ctx.lineTo(20, -112); ctx.lineTo(84, -112); ctx.lineTo(104, -68); ctx.stroke(); ctx.fillStyle = 'rgba(190,225,255,.25)'; ctx.beginPath(); ctx.moveTo(84, -110); ctx.lineTo(104, -68); ctx.lineTo(84, -68); ctx.fill();
    var g = ctx.createLinearGradient(0, -70, 0, -20); g.addColorStop(0, '#6fb0ff'); g.addColorStop(1, '#2f5fc4'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(4, -70); ctx.lineTo(108, -70); ctx.lineTo(176, -62); ctx.quadraticCurveTo(188, -58, 188, -44); ctx.lineTo(188, -26); ctx.lineTo(4, -26); ctx.quadraticCurveTo(0, -48, 4, -70); ctx.fill();
    ctx.strokeStyle = 'rgba(10,20,60,.45)'; ctx.lineWidth = 2; rr(ctx, 56, -64, 42, 34, 5); ctx.stroke(); ctx.fillStyle = '#ffe98a'; ctx.beginPath(); ctx.arc(182, -50, 6, 0, 6.3); ctx.fill(); ctx.fillStyle = '#ff5a6e'; rr(ctx, 2, -58, 6, 12, 2); ctx.fill();
    [40, 146].forEach(function (r) { ctx.fillStyle = '#16204a'; ctx.beginPath(); ctx.arc(r, -26, 28, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#10162e'; ctx.beginPath(); ctx.arc(r, -22, 22, 0, 6.3); ctx.fill(); ctx.fillStyle = '#cfd6f5'; ctx.beginPath(); ctx.arc(r, -22, 9, 0, 6.3); ctx.fill(); }); ctx.restore();
  }
  SonW.def('ourson', {
    build: function (el, I) { var s = I.s; s.f = [0, 0, 0]; el.innerHTML = corps([]); s.o = toile($('.mw-cv', el), 880, 440, 880); },
    enter: function (el, I) { I.s.tp = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), n = etape(el), i, sol = 400, g, a = 0; for (i = 0; i < 3; i++) s.f[i] = clamp(s.f[i] + (n > i ? dt / .9 : -dt / .3), 0, 1); var u = lisse(s.f[2]), A = lisse(s.f[0]), B = lisse(s.f[1]);
      ctx.clearRect(0, 0, 880, 440); ctx.fillStyle = '#6b4a2a'; rr(ctx, 60, sol, 760, 30, 6); ctx.fill(); ctx.fillStyle = '#2f9e57'; rr(ctx, 60, sol - 4, 760, 9, 4); ctx.fill();
      ours(ctx, 372, sol - 76, 1.45, ROSE, 1); jeep(ctx, 432, sol - 2, 1.05);
      ctx.strokeStyle = ROSE; ctx.lineWidth = 17; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(388, sol - 74); ctx.lineTo(424, sol - 58 + Math.sin(t * 3)); ctx.stroke();
      txt(ctx, 'A', 372, sol + 16, { size: 21 }); txt(ctx, 'B', 532, sol + 16, { size: 21 });
      // DOI, au-dessus
      var PA = [300, 196], PB = [580, 196], PS = [330, 52], PT = [550, 52];
      function rond(p, col, al, f) { ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = '#2b1f4a'; ctx.beginPath(); ctx.arc(p[0], p[1], 42, 0, 6.3); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); ctx.beginPath(); ctx.arc(p[0], p[1], 40, 0, 6.3); ctx.clip(); f(); ctx.restore(); }
      function lien(p, q, dist, al, c) { var d = Math.hypot(q[0] - p[0], q[1] - p[1]), x = (q[0] - p[0]) / d, y = (q[1] - p[1]) / d; if (al > 0) doubleFleche(ctx, p[0] + x * 50, p[1] + y * 50, q[0] - x * 50, q[1] - y * 50, c || FORCE, c ? 7 : 4.5, dist, al); }
      lien(PA, PB, false, A, u > 0 ? '#ffd0c9' : ''); lien(PA, PS, false, B); lien(PB, PS, false, B); lien(PA, PT, true, B); lien(PB, PT, true, B);
      rond(PA, ROSE, 1, function () { ours(ctx, PA[0], PA[1], .62, ROSE, 1); }); rond(PB, '#6fb0ff', 1, function () { jeep(ctx, PB[0] - 32, PB[1] + 22, .34); });
      if (B > 0) { ctx.globalAlpha = B; solIcone(ctx, PS[0], PS[1], 40); terreIcone(ctx, PT[0], PT[1], 40); txt(ctx, 'le sol', PS[0] - 56, PS[1], { size: 20, align: 'right' }); txt(ctx, 'la Terre', PT[0] + 56, PT[1], { size: 20, align: 'left' }); ctx.globalAlpha = 1; }
      txt(ctx, 'l’ourson (A)', PA[0] - 56, PA[1], { size: 20, align: 'right', col: ROSE }); txt(ctx, 'la voiture (B)', PB[0] + 56, PB[1], { size: 20, align: 'left', col: '#a9c8ff' });
      if (u > 0) { var c = [430, sol - 58]; vec(ctx, c[0], c[1], c[0] + 250 * u, c[1], FORCE, 6, 20); vec(ctx, c[0], c[1], c[0] - 250 * u, c[1], FORCE, 6, 20); croix(ctx, c[0], c[1], '#fff', 8); if (u > .8) { nomF(ctx, 'A→B', 700, sol - 50, 'left', 28); nomF(ctx, 'B→A', 166, sol - 50, 'right', 28); } }
      message(el, s, n === 0 ? 'Un ourson pousse une voiture. Quelles interactions entre l’ourson, la voiture, le sol et la Terre ?' : n < 3 ? 'Chaque double flèche est une interaction : l’action va <b>toujours dans les deux sens</b>.' : 'L’ourson pousse la voiture… et la voiture pousse l’ourson, avec la <b>même intensité</b>, dans l’autre sens.');
    }
  });

  /* ================================================================= */
  /* Une astronaute pousse un objet                                        */
  /* ================================================================= */
  (function () {
    var M = 65, m = 0.06, U = 1.6, TP = 0.25, RAL = 0.35, t = -1, cnv, fini = false;   /* vitesse relative finale U (m·s⁻¹), durée de la poussée TP (s) */
    function vit() { return [-U * m / (M + m), U * M / (M + m)]; }   /* vitesses finales de l'astronaute et de l'objet */
    function etat(t) {   /* positions (m) et vitesses (m·s⁻¹) : accélération constante pendant la poussée, puis vitesse constante */
      var v = vit(); if (t <= 0) { return [0, 0, 0, 0]; }
      var q = Math.min(t, TP), xa = v[0] * q * q / (2 * TP), xo = v[1] * q * q / (2 * TP), f = q / TP;
      if (t > TP) { xa += v[0] * (t - TP); xo += v[1] * (t - TP); }
      return [xa, xo, v[0] * f, v[1] * f];
    }
    function largeur(s) { return m < 1 ? 11 * s : (m < 50 ? 30 * s : (m < 200 ? 30 * s : 52 * s)); }   /* encombrement de l'objet poussé, vers la droite */
    function forme(ctx, x, y, s) {   /* l'objet poussé, son bord gauche en x */
      if (m < 1) { var r = 5.5 * s, g = ctx.createRadialGradient(x + r - 2, y - 2, 1, x + r, y, r); g.addColorStop(0, '#ECFCCB'); g.addColorStop(1, '#A3E635'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + r, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x + r - r * 0.9, y, r * 0.75, -1, 1); ctx.stroke(); ctx.beginPath(); ctx.arc(x + r + r * 0.9, y, r * 0.75, Math.PI - 1, Math.PI + 1); ctx.stroke(); return; }
      if (m < 50) {   /* sac de sport */
        var gs = ctx.createLinearGradient(0, y - 11 * s, 0, y + 11 * s); gs.addColorStop(0, '#F97316'); gs.addColorStop(1, '#C2410C'); ctx.fillStyle = gs; rr(ctx, x, y - 11 * s, 30 * s, 22 * s, 10 * s); ctx.fill();
        ctx.strokeStyle = '#7C2D12'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 4 * s, y - 6 * s); ctx.lineTo(x + 26 * s, y - 6 * s); ctx.stroke(); ctx.strokeStyle = '#1F2937'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(x + 9 * s, y - 11 * s); ctx.quadraticCurveTo(x + 15 * s, y - 20 * s, x + 21 * s, y - 11 * s); ctx.stroke(); return;
      }
      if (m < 200) { personne(ctx, x + 9 * s, y + 14 * s, s, { haut: '#047857', haut2: '#10B981', chaussons: '#FFFFFF', cheveux: '#1F2937' }); return; }   /* le collègue, dos à l'astronaute */
      var gc = ctx.createLinearGradient(x, y - 26 * s, x + 52 * s, y + 26 * s); gc.addColorStop(0, '#F1F5F9'); gc.addColorStop(1, '#94A3B8'); ctx.fillStyle = gc; rr(ctx, x, y - 26 * s, 52 * s, 52 * s, 5 * s); ctx.fill();   /* caisse de rangement */
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.5; rr(ctx, x + 5 * s, y - 21 * s, 42 * s, 42 * s, 3 * s); ctx.stroke(); ctx.fillStyle = '#334155'; rr(ctx, x + 18 * s, y - 24 * s, 16 * s, 4 * s, 2 * s); ctx.fill();
      ctx.fillStyle = '#FBBF24'; ctx.fillRect(x + 8 * s, y + 8 * s, 14 * s, 6 * s); ctx.fillStyle = '#1F2937'; ctx.fillRect(x + 9 * s, y + 10 * s, 12 * s, 1.5 * s);
    }
    function geo(o) { var W = o.W, H = o.H, mx = Math.max(26, W * 0.07), wm = Math.min(W - 2 * mx, H * 3.2), z = { x0: (W - wm) / 2, y0: H * 0.13, w: wm, h: H * 0.62 };   /* largeur plafonnée : personnages et module restent à l'échelle */ z.cx = z.x0 + z.w / 2; z.cy = z.y0 + z.h / 2; z.k = z.w / 8; z.s = z.k / 55; return z; }
    function scene(o) {   /* positions à l'écran : hanches de l'astronaute, bord gauche de l'objet, mains */
      var z = geo(o), k = z.k, s = z.s, e = etat(Math.max(t, 0)), xo = z.cx + 0.1 * k + e[1] * k, yh = z.cy + 10 * s;
      var dx0 = 14 * s, ha = z.cx + 0.1 * k - dx0 - 3 * s + e[0] * k, ep = [ha + 3 * s, yh - 27 * s];
      var main = t <= TP ? [xo, z.cy] : [ep[0] + dx0 + (vit()[1] - vit()[0]) * TP / 2 * k, z.cy];   /* les mains restent sur l'objet pendant la poussée, puis gardent les bras tendus */
      return { z: z, e: e, xo: xo, ha: ha, yh: yh, main: main };
    }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, S = scene(o), z = S.z, k = z.k, s = z.s, cy = z.cy, xo = S.xo, e = S.e;
      ctx.clearRect(0, 0, W, H); fondEspace(ctx, W, H); moduleCoupe(ctx, z, W, z.x0 > 140 ? 'attaches' : 'bords');
      personne(ctx, S.ha, S.yh, s, { femme: true, mainsPeau: true, chaussons: '#FFFFFF', cheveux: '#5B3A1E', haut: '#9D174D', haut2: '#DB2777', mains: [[S.main[0], S.main[1] - 3 * s], [S.main[0], S.main[1] + 3 * s]] });   /* l'astronaute qui pousse est une femme */
      forme(ctx, xo, cy, s);
      if (t >= 0 && t <= TP) { var Fv = (M * m / (M + m)) * (U / TP), Lf = Math.min(0.9 * k, 18 + 12 * Math.log10(1 + Fv)); vec(ctx, xo + 2, cy - 30 * s, xo + 2 + Lf, cy - 30 * s, FORCE, 3, 12); vec(ctx, xo - 2, cy - 30 * s, xo - 2 - Lf, cy - 30 * s, FORCE, 3, 12); pill(ctx, 'deux forces opposées, de même intensité', z.cx, 16, { size: 13, col: FORCE_T, stroke: '#FECACA' }); }
      if (t > 0) { [[S.ha, e[2], 'astronaute'], [xo + largeur(s) / 2, e[3], 'objet']].forEach(function (q) { if (Math.abs(q[1]) > 0.005) { vec(ctx, q[0], cy + 0.72 * k, q[0] + q[1] * k * 0.8, cy + 0.72 * k, ORANGE, 2.6, 10); } var gauche = q[2] === 'astronaute', xl = q[0] + (gauche ? -6 : 6); if (gauche && xl < 150) { gauche = false; xl = Math.max(z.x0 + 4, q[0] - 20); } if (!gauche && q[2] === 'objet' && xl > W - 150) { gauche = true; xl = Math.min(z.x0 + z.w - 4, q[0] + 20); } pill(ctx, q[2] + '\u00A0: ' + (Math.abs(q[1]) < 0.01 ? sci(Math.abs(q[1]), 1) : fmt(Math.abs(q[1]), 2)) + ' m·s⁻¹', xl, cy + 0.98 * k, { size: 11, col: ORANGE_T, stroke: '#FDE68A', align: gauche ? 'right' : 'left' }); }); }   /* étiquettes ramenées dans le cadre */
      pill(ctx, 'référentiel de la station', 10, 16, { size: 11.5, col: '#E2E8F0', bg: 'rgba(15,23,42,0.6)', align: 'left' });
    }
    function bute(o) {   /* arrêt avant que l'objet ou l'astronaute ne touche une paroi */
      var S = scene(o), z = S.z, s = z.s; return S.xo + largeur(s) > z.x0 + z.w - 10 || S.ha - 12 * s < z.x0 + 10;
    }

    var OB = [['0.06', 'balle (60 g)', 'La balle, très légère, part vite ; l’astronaute bouge à peine.'], ['10', 'sac (10 kg)', 'Le sac, plus léger, part plus vite que l’astronaute.'], ['65', 'collègue (65 kg)', 'Même masse, même vitesse… en sens opposés !'], ['400', 'caisse (400 kg)', 'La caisse, plus lourde, bouge à peine : c’est surtout l’astronaute qui recule.']];
    SonW.def('pousse', {
      build: function (el, I) { var s = I.s; m = 65; el.innerHTML = corps(['<span class="w-lab">pousser</span>' + OB.map(function (o) { return btn(o[1], '', 'data-m="' + o[0] + '"'); }).join('') + btn('▶ Pousser', 'go', 'data-g="1"')]); cnv = s.o = toile($('.mw-cv', el), 880, 380, 640); choisir(el, 'data-m', m); clics(el, function (b, a) { fini = false; if (a('data-m')) { m = +a('data-m'); choisir(el, 'data-m', a('data-m')); t = -1; } else t = 0; }); },
      enter: function (el, I) { t = -1; fini = false; I.s.tp = null; },
      tick: function (el, I, tps) {
        var s = I.s, dt = horloge(s, tps); if (t >= 0 && !fini) { var t0 = t; t += dt * (t < TP ? .14 : RAL); if (bute(cnv)) { t = t0; fini = true; } } cadreRond(cnv, function () { draw(cnv); });
        message(el, s, t < 0 ? 'L’astronaute a une masse de 65 kg. Que se passe-t-il quand elle pousse un objet ?' : t < TP ? 'Pendant la poussée, les deux forces ont la <b>même intensité</b>…' : OB.filter(function (o) { return +o[0] === m; })[0][2]);
      }
    });
  })();

  /* ================================================================= */
  /* Le saut du bonhomme… et de la planète                                 */
  /* ================================================================= */
  function bonhomme(ctx, x, y, k, saute) {                                        // (x, y) : sous les pieds
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; var p = saute ? 6 : 0; ctx.strokeStyle = '#ffd932'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-5, -34); ctx.lineTo(-9 - p, -18); ctx.lineTo(-7, -4); ctx.moveTo(5, -34); ctx.lineTo(9 + p, -18); ctx.lineTo(7, -4); ctx.stroke();
    ctx.strokeStyle = '#35c06a'; ctx.lineWidth = 8; ctx.beginPath(); if (saute) { ctx.moveTo(-9, -60); ctx.lineTo(-22, -74); ctx.moveTo(9, -60); ctx.lineTo(22, -74); } else { ctx.moveTo(-9, -60); ctx.lineTo(-17, -42); ctx.moveTo(9, -60); ctx.lineTo(17, -42); } ctx.stroke(); ctx.fillStyle = '#35c06a'; rr(ctx, -12, -66, 24, 36, 9); ctx.fill(); ctx.fillStyle = '#f2c9a0'; ctx.beginPath(); ctx.arc(0, -78, 11, 0, 6.3); ctx.fill(); ctx.fillStyle = '#a8402c'; ctx.beginPath(); ctx.arc(0, -81, 11.5, Math.PI, 2 * Math.PI); ctx.fill(); ctx.restore();
  }
  var PLA = [['1', 'même masse', 1, 'Même masse : la planète recule <b>autant</b> que le bonhomme s’élève.'], ['3', '3 fois plus lourde', 3, 'Planète 3 fois plus lourde : elle recule <b>3 fois moins</b>.'], ['10', '10 fois plus lourde', 10, 'Planète 10 fois plus lourde : elle recule <b>10 fois moins</b>.'], ['T', 'la vraie Terre', 1e23, 'La Terre est 10<sup>23</sup> fois plus lourde que lui : elle recule 10<sup>23</sup> fois moins. <b>Invisible !</b>']];
  SonW.def('saut', {
    build: function (el, I) { var s = I.s; s.ch = !!el.getAttribute('data-choix'); s.p = s.ch ? '1' : '3'; el.innerHTML = corps(s.ch ? ['<span class="w-lab">planète</span>' + PLA.map(function (p) { return btn(p[1], '', 'data-p="' + p[0] + '"'); }).join('')] : [], !s.ch); s.o = toile($('.mw-cv', el), 880, s.ch ? 400 : 330, 880); if (s.ch) { choisir(el, 'data-p', s.p); clics(el, function (b, a) { s.p = a('data-p'); choisir(el, 'data-p', s.p); s.t0 = null; }); } },
    enter: function (el, I) { I.s.t0 = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, H = s.o.H, q = PLA.filter(function (p) { return p[0] === s.p; })[0]; if (s.t0 == null) s.t0 = t; var c = (t - s.t0) % 3.4, v = clamp((c - .7) / 1.9, 0, 1), h = 4 * v * (1 - v), hm = s.ch ? 92 : 76, hb = hm * h, hp = hb / q[2], y0 = H - (s.ch ? 150 : 122), R = q[0] === 'T' ? 640 : 300;
      ctx.clearRect(0, 0, 880, H); ctx.save(); rr(ctx, 0, 0, 880, H, 16); ctx.clip(); ctx.fillStyle = '#070b22'; ctx.fillRect(0, 0, 880, H); etoiles(ctx, 880, H, .8, 1.35);
      terreRealiste(ctx, 440, y0 + hp + R, R, { lon0: 15, lat0: -38 });
      ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(150, y0); ctx.lineTo(730, y0); ctx.stroke(); ctx.restore(); txt(ctx, 'niveau de départ', 736, y0, { size: 16, align: 'left', col: SLATE });
      bonhomme(ctx, 440, y0 - hb, 1.05, h > .06);
      if (hb > 3) { vec(ctx, 340, y0, 340, y0 - hb, ORANGE, 4, 14); if (hb > 24) txt(ctx, 'bonhomme', 330, y0 - hb / 2, { size: 18, align: 'right', col: ORANGE }); }
      if (hp > 1) { vec(ctx, 545, y0, 545, y0 + hp, '#5ff0cb', 4, 14); } if (h > .3) txt(ctx, q[0] === 'T' ? 'planète : 0,000 000 000 000 000 000 000 01 fois moins' : 'planète', 558, y0 + (q[0] === 'T' ? 26 : Math.max(18, hp / 2)), { size: q[0] === 'T' ? 13 : 18, align: 'left', col: '#5ff0cb' });
      ctx.restore(); if (s.ch) message(el, s, q[3]);
    }
  });

  /* ================================================================= */
  /* La Terre et la Lune                                                   */
  /* ================================================================= */
  function lune(ctx, x, y, r) { var g = ctx.createRadialGradient(x - r * .4, y - r * .4, r * .1, x, y, r); g.addColorStop(0, '#f6f7fb'); g.addColorStop(.7, '#b9c0d2'); g.addColorStop(1, '#6d7590'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill(); [[-.3, -.2, .2], [.3, .1, .26], [-.1, .45, .16], [.15, -.5, .14], [-.55, .3, .12]].forEach(function (c) { ctx.fillStyle = 'rgba(80,90,120,.35)'; ctx.beginPath(); ctx.arc(x + c[0] * r, y + c[1] * r, c[2] * r, 0, 6.3); ctx.fill(); }); }
  SonW.def('terrelune', {
    build: function (el, I) { var s = I.s; s.a = 0; el.innerHTML = '<div class="mw"><div class="mw-cv"></div></div>'; s.o = toile($('.mw-cv', el), 900, 360, 900); },
    enter: function (el, I) { I.s.tp = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), n = etape(el), T = [690, 170], L = [110, 250], d = Math.hypot(T[0] - L[0], T[1] - L[1]), ux = (T[0] - L[0]) / d, uy = (T[1] - L[1]) / d; s.a = clamp(s.a + (n ? dt / 1.2 : -dt / .3), 0, 1); var a = lisse(s.a), F = 190 * a;
      ctx.clearRect(0, 0, 900, 360); terreRealiste(ctx, T[0], T[1], 128, { lon0: 15, lat0: 18 }); lune(ctx, L[0], L[1], 35);
      ctx.save(); ctx.setLineDash([7, 7]); ctx.strokeStyle = 'rgba(255,240,150,.75)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L[0], L[1]); ctx.lineTo(T[0], T[1]); ctx.stroke(); ctx.restore(); croix(ctx, L[0], L[1], '#ffe45e', 8); croix(ctx, T[0], T[1], '#ffe45e', 8); txt(ctx, 'Lune', L[0], L[1] + 54, { size: 21 }); txt(ctx, 'Terre', T[0], T[1] + 162, { size: 21 });
      if (a > 0) { vec(ctx, L[0], L[1], L[0] + ux * F, L[1] + uy * F, FORCE, 6, 20); vec(ctx, T[0], T[1], T[0] - ux * F, T[1] - uy * F, FORCE, 6, 20); if (a > .7) { nomF(ctx, 'Terre→Lune', L[0] + ux * 95, L[1] + uy * 95 - 24, 'center', 27); nomF(ctx, 'Lune→Terre', T[0] - ux * 200, T[1] - uy * 200 + 44, 'center', 27); } }
      else { var p = 8 * Math.sin(t * 3); vec(ctx, L[0], L[1], L[0] + ux * (70 + p), L[1] + uy * (70 + p), 'rgba(255,107,92,.55)', 5, 16); vec(ctx, T[0], T[1], T[0] - ux * (170 + p), T[1] - uy * (170 + p), 'rgba(255,107,92,.55)', 5, 16); txt(ctx, '?', L[0] + ux * 98, L[1] + uy * 98 - 6, { size: 34, col: FORCE_T, poids: 800 }); txt(ctx, '?', T[0] - ux * 200, T[1] - uy * 200 - 6, { size: 34, col: FORCE_T, poids: 800 }); }
    }
  });

  /* ================================================================= */
  /* La force de A sur B et le vecteur unitaire                            */
  /* ================================================================= */
  SonW.def('uab', {
    build: function (el, I) { var s = I.s; el.innerHTML = '<div class="mw"><div class="mw-cv"></div></div>'; s.o = toile($('.mw-cv', el), 880, 230, 880); s.t = 0; },
    enter: function (el, I) { I.s.t = 0; I.s.tp = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, y = 118, A = 120, B = 760; s.t += horloge(s, t); var u = lisse((s.t - .5) / .8), f = lisse((s.t - 1.5) / 1); ctx.clearRect(0, 0, 880, 230);
      ctx.save(); ctx.setLineDash([7, 7]); ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(A, y); ctx.lineTo(B, y); ctx.stroke(); ctx.restore();
      [[A, 34, '#fde68a', '#d97706', 'A'], [B, 24, '#bae6fd', '#1d4ed8', 'B']].forEach(function (b) { var g = ctx.createRadialGradient(b[0] - b[1] * .35, y - b[1] * .4, 2, b[0], y, b[1]); g.addColorStop(0, b[2]); g.addColorStop(1, b[3]); ctx.globalAlpha = .85; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b[0], y, b[1], 0, 6.3); ctx.fill(); ctx.globalAlpha = 1; txt(ctx, b[4], b[0], y + b[1] + 22, { size: 26, serif: true }); });
      vec(ctx, A, y, A + 100 * u, y, '#73fdea', 6, 19); if (u >= 1) nomVec(ctx, 'u', A + 78, y - 26, '#73fdea', 27, 'AB'); vec(ctx, B, y, B - 270 * f, y, FORCE, 6, 20); if (f >= 1) nomF(ctx, 'A→B', B - 160, y - 26, 'center', 31); croix(ctx, A, y, '#fff', 8); croix(ctx, B, y, '#fff', 8);
      if (f >= 1) txt(ctx, 'B est attiré vers A : la force est de sens opposé au vecteur unitaire, d’où le signe −', 440, 208, { size: 19, col: SLATE });
    }
  });

  /* ================================================================= */
  /* Faire varier les masses et la distance                                */
  /* ================================================================= */
  (function () {
    var inA = { value: 2 }, inB = { value: 2 }, inD = { value: 2 };
    var cnv, GG = 6.67e-11, FMAX = GG * 4e9 * 4e9 / 4e6;   /* force maximale : 4E9 kg et 4E9 kg à 2 km */
    function boule(ctx, x, y, r, c1, c2) {
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(x, y + r + 6, r * 0.9, r * 0.18, 0, 0, 2 * Math.PI); ctx.fill();
      var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.45, r * 0.28, r * 0.16, -0.6, 0, 2 * Math.PI); ctx.fill();
    }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, a = +inA.value, b = +inB.value, d = +inD.value, F = GG * a * 1e9 * b * 1e9 / (d * d *1e6);
      var u = (W - 200) / 4, cx = W / 2, y = H * 0.46, xa = cx - d * u / 2, xb = cx + d * u / 2, ra = 13 + 7 * Math.cbrt(a), rb = 13 + 7 * Math.cbrt(b);
      var Lmax = u - 5, L = F / FMAX * Lmax;   /* même échelle pour toutes les forces : à 2 km avec 4E9 kg et 4E9 kg, les pointes se touchent presque ; ailleurs, elles ne peuvent pas se croiser */
      ctx.clearRect(0, 0, W, H); var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B1026'); g.addColorStop(1, '#1E293B'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      etoiles(ctx, W, H, .8, 1);
      var yd = y + Math.max(ra, rb) + 44; ctx.strokeStyle = 'rgba(203,213,225,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xa, yd - 6); ctx.lineTo(xa, yd + 6); ctx.moveTo(xb, yd - 6); ctx.lineTo(xb, yd + 6); ctx.stroke();
      vec(ctx, cx, yd, xa + 1, yd, 'rgba(203,213,225,0.8)', 1, 7); vec(ctx, cx, yd, xb - 1, yd, 'rgba(203,213,225,0.8)', 1, 7);
      pill(ctx, 'AB = ' + fmt(d, d % 1 ? 1 : 0) + ' km', cx, yd, { size: 11.5, col: '#E2E8F0', bg: '#1E293B' });
      boule(ctx, xa, y, ra, '#FDE68A', '#D97706'); boule(ctx, xb, y, rb, '#BAE6FD', '#1D4ED8');
      [[xa, ra, 'A', a], [xb, rb, 'B', b]].forEach(function (q) { txt(ctx, q[2], q[0], y + q[1] + 18, { size: 16, serif: true, col: '#F8FAFC' }); txt(ctx, q[3] + '\u00d710\u2079\u00A0kg', q[0] + 14, y + q[1] + 18, { size: 13, col: '#CBD5E1', align: 'left' }); });
      if (L > 0.5) { vec(ctx, xb, y, xb - L, y, FORCE, 3, Math.min(12, L * 0.8)); vec(ctx, xa, y, xa + L, y, FORCE, 3, Math.min(12, L * 0.8)); }
      ctx.save(); ctx.fillStyle = '#F87171'; ctx.beginPath(); ctx.arc(xa, y, 2.5, 0, 2 * Math.PI); ctx.arc(xb, y, 2.5, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
      var ya = L > ra + 14 ? y - 12 : y - ra - 8, yb2 = L > rb + 14 ? y - 12 : y - rb - 8; nomForce(ctx, 'B\u2192A', xa + Math.max(L, 2 * ra + 20) / 2, ya, '#FCA5A5', 'center'); nomForce(ctx, 'A\u2192B', xb - Math.max(L, 2 * rb + 20) / 2, yb2, '#FCA5A5', 'center');   /* légendes au-dessus des flèches, hors des boules */
      pill(ctx, 'F = ' + sci(F, 1) + ' N', cx, 18, { size: 13, col: '#FCA5A5', bg: 'rgba(15,23,42,0.75)' });
    }

    function reg(lab, k, min, max, pas, v) { return '<label class="gr-r"><span>' + lab + '</span><input class="w-range" type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + pas + '" value="' + v + '"></label>'; }
    SonW.def('grav', {
      build: function (el, I) {
        var s = I.s; el.innerHTML = corps(['<span class="gr-rs">' + reg('masse de A', 'a', 1, 4, 1, 2) + reg('masse de B', 'b', 1, 4, 1, 2) + reg('distance', 'd', 2, 4, .5, 2) + '</span>']); inD.value = 2; inA.value = inB.value = 2; cnv = s.o = toile($('.mw-cv', el), 880, 310, 640);
        $$('input', el).forEach(function (i) { ['input', 'change'].forEach(function (ev) { i.addEventListener(ev, function () { ({ a: inA, b: inB, d: inD })[i.getAttribute('data-k')].value = +i.value; }); }); });
      },
      tick: function (el, I) { cadreRond(cnv, function () { draw(cnv); }); message(el, I.s, 'Doubler une masse, puis la distance : comment varie la force ? Les deux flèches ont-elles toujours la même longueur ?'); }
    });
  })();

  /* ================================================================= */
  /* Un nounours sur la surface terrestre                                  */
  /* ================================================================= */
  SonW.def('poidsterre', {
    build: function (el, I) { var s = I.s; el.innerHTML = '<div class="mw"><div class="mw-cv"></div></div>'; s.o = toile($('.mw-cv', el), 880, 440, 880); s.t = 0; },
    enter: function (el, I) { I.s.t = 0; I.s.tp = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, C = [440, 268], R = 160, th = -1.95, P = [C[0] + R * Math.cos(th), C[1] + R * Math.sin(th)], ux = Math.cos(th), uy = Math.sin(th); s.t += horloge(s, t); var a = lisse((s.t - .4) / 1), f = lisse((s.t - 1.5) / 1);
      ctx.clearRect(0, 0, 880, 440); terreRealiste(ctx, C[0], C[1], R, { lon0: 15, lat0: 18 }); ctx.save(); ctx.translate(P[0] + ux * 34, P[1] + uy * 34); ctx.rotate(th + Math.PI / 2); ours(ctx, 0, 0, .72, ROSE, 1); ctx.restore();
      ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = '#ffe45e'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(C[0], C[1]); ctx.lineTo(C[0] + (P[0] - C[0]) * a, C[1] + (P[1] - C[1]) * a); ctx.stroke(); ctx.restore(); croix(ctx, C[0], C[1], '#ffe45e', 9); pill(ctx, 'centre de la Terre', C[0] + 16, C[1] + 24, { size: 17, align: 'left', col: '#ffe45e' });
      if (a >= 1) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.9)'; ctx.shadowBlur = 8; txt(ctx, 'R', C[0] - 6, C[1] - 58, { size: 27, serif: true, italic: true, col: '#ffe45e', align: 'left' }); txt(ctx, 'T', C[0] + 14, C[1] - 48, { size: 16, serif: true, col: '#ffe45e', align: 'left' }); ctx.restore(); }
      vec(ctx, P[0], P[1], P[0] - ux * 96 * f, P[1] - uy * 96 * f, FORCE, 6, 19); if (f >= 1) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.9)'; ctx.shadowBlur = 8; nomF(ctx, 'Terre→nounours', P[0] - 46, P[1] + 16, 'right', 29); ctx.restore(); } txt(ctx, 'masse', P[0] - 88, P[1] - 62, { size: 20, align: 'right', col: ROSE }); txt(ctx, 'm', P[0] - 80, P[1] - 62, { size: 25, serif: true, italic: true, align: 'left', col: ROSE }); txt(ctx, 'masse', C[0] + R + 34, C[1] - 60, { size: 20, align: 'left', col: '#a9c8ff' }); txt(ctx, 'M', C[0] + R + 96, C[1] - 60, { size: 24, serif: true, italic: true, align: 'left', col: '#a9c8ff' }); txt(ctx, 'T', C[0] + R + 121, C[1] - 52, { size: 15, serif: true, align: 'left', col: '#a9c8ff' });
    }
  });

  /* ================================================================= */
  /* Pesanteur et altitude                                                 */
  /* ================================================================= */
  (function () {
    var inH, RT = 6371, HM = 40000, cnv;
    var REP = [[400, 'ISS'], [20200, 'satellites GPS'], [35786, 'satellites géostationnaires']];
    function g(h) { return 9.81 * Math.pow(RT / (RT + h), 2); }
    function hval() { var s = +inH.value / 1000; return HM * s * s; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, x0 = 56, y0 = 26, w = W - x0 - 36, hh = H - 70, X = function (h) { return x0 + h / HM * w; }, Y = function (v) { return y0 + hh - v / 10 * hh; }, h = hval();
      ctx.clearRect(0, 0, W, H); var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0f1840'); bg.addColorStop(1, '#0a1030'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1; for (var v = 0; v <= 10; v += 2) { ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x0 + w, Y(v)); ctx.stroke(); txt(ctx, String(v), x0 - 8, Y(v), { size: 10.5, col: SLATE, align: 'right' }); }
      for (var a = 0; a <= HM; a += 10000) { ctx.beginPath(); ctx.moveTo(X(a), y0); ctx.lineTo(X(a), y0 + hh); ctx.stroke(); txt(ctx, fmt(a, 0) + ' km', X(a), y0 + hh + 14, { size: 10.5, col: SLATE }); }
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, y0 - 6); ctx.lineTo(x0, y0 + hh); ctx.lineTo(x0 + w + 8, y0 + hh); ctx.stroke();
      txt(ctx, 'g (N·kg⁻¹)', x0 - 6, 10, { size: 11, col: NAVY, align: 'left' }); txt(ctx, 'altitude', x0 + w, y0 + hh + 32, { size: 11, col: NAVY, align: 'right' });
      var ga = ctx.createLinearGradient(0, y0, 0, y0 + hh); ga.addColorStop(0, 'rgba(111,176,255,0.3)'); ga.addColorStop(1, 'rgba(37,99,235,0.02)'); ctx.fillStyle = ga;
      ctx.beginPath(); ctx.moveTo(X(0), y0 + hh); for (var i = 0; i <= 300; i++) { var hi = HM * i / 300; ctx.lineTo(X(hi), Y(g(hi))); } ctx.lineTo(X(HM), y0 + hh); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#6fb0ff'; ctx.lineWidth = 2.6; ctx.beginPath(); for (i = 0; i <= 300; i++) { hi = HM * i / 300; if (i) { ctx.lineTo(X(hi), Y(g(hi))); } else { ctx.moveTo(X(hi), Y(g(hi))); } } ctx.stroke();
      REP.forEach(function (r, j) { var xr = X(r[0]), yr = Y(g(r[0])); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1D4ED8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xr, yr, 4.5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); pill(ctx, r[1], j === 2 ? xr - 6 : xr + 8, yr - (j === 1 ? 40 : 19), { size: 12, col: '#1D4ED8', align: j === 2 ? 'right' : 'left', stroke: '#BFDBFE' }); });
      ctx.save(); ctx.setLineDash([3, 4]); ctx.strokeStyle = '#ffd932'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(X(h), Y(g(h))); ctx.lineTo(X(h), y0 + hh); ctx.moveTo(X(h), Y(g(h))); ctx.lineTo(x0, Y(g(h))); ctx.stroke(); ctx.restore();
      ctx.fillStyle = ROUGE; ctx.beginPath(); ctx.arc(X(h), Y(g(h)), 6, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
    }

    SonW.def('alt', {
      build: function (el, I) { var s = I.s; el.innerHTML = corps(['<label class="gr-r"><span>altitude</span><input class="w-range" type="range" min="0" max="1000" step="1" value="100" style="width:460px"></label>']); inH = $('input', el); cnv = s.o = toile($('.mw-cv', el), 880, 380, 620); },
      tick: function (el, I) { cadreRond(cnv, function () { draw(cnv); }); var h = hval(), v = g(h); message(el, I.s, 'À ' + fmt(h) + ' km d’altitude : <b>g ≈ ' + fmt(v, v < 1 ? 2 : 1) + ' N·kg<sup>−1</sup></b>, soit ' + fmt(v / 9.81 * 100) + ' % de sa valeur au sol.'); }
    });
  })();

  /* ================================================================= */
  /* Le canon de Newton                                                    */
  /* ================================================================= */
  (function () {
    var GM = 398600, R = 6371, H0 = 400, ACC = 700, TR = [], cur = null, cnv;   /* km, km³·s⁻², accélération du temps */
    var COL = { 3: '#F97316', 6: '#EAB308', 7: '#F472B6', 7.67: '#22C55E', 8.5: '#38BDF8' };
    function tir(v) { cur = { v: v, x: 0, y: R + H0, vx: v, vy: 0, t: 0, pts: [[0, R + H0]], ang: 0, fin: false, col: COL[v] }; TR.push(cur); if (TR.length > 5) { TR.shift(); } }
    function avance(dt) {
      if (!cur || cur.fin) { return; } var h = 5, n = Math.ceil(dt * ACC / h);
      for (var i = 0; i < n; i++) {   /* intégration de Verlet : seule l'attraction de la Terre agit */
        var r = Math.hypot(cur.x, cur.y), ax = -GM * cur.x / (r * r * r), ay = -GM * cur.y / (r * r * r);
        cur.vx += ax * h / 2; cur.vy += ay * h / 2; cur.x += cur.vx * h; cur.y += cur.vy * h;
        r = Math.hypot(cur.x, cur.y); ax = -GM * cur.x / (r * r * r); ay = -GM * cur.y / (r * r * r); cur.vx += ax * h / 2; cur.vy += ay * h / 2; cur.t += h;
        var a = Math.atan2(cur.x, cur.y); if (a < 0) { a += 2 * Math.PI; } if (cur.pts.length > 3 && a < cur.ang - 3) { cur.tours = (cur.tours || 0) + 1; } cur.ang = a;
        if (r < R) { cur.fin = true; cur.sol = true; break; } if ((cur.tours || 0) >= 1) { cur.fin = true; break; }
      }
      cur.pts.push([cur.x, cur.y]);
    }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, k = Math.min(W, H) * 0.29 / R, cx = W / 2, cy = H * 0.36, X = function (x) { return cx + x * k; }, Y = function (y) { return cy - y * k; };
      ctx.clearRect(0, 0, W, H); var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#020617'); g.addColorStop(1, '#0F172A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      etoiles(ctx, W, H, .9, 1);
      terreRealiste(ctx, cx, cy, R * k, { lon0: 15, lat0: 18 });
      ctx.fillStyle = '#CBD5E1'; ctx.fillRect(cx - 1.5, Y(R + H0), 3, H0 * k); ctx.fillStyle = '#475569'; rr(ctx, cx - 7, Y(R + H0) - 5, 14, 7, 2); ctx.fill();   /* tour de 400 km et canon */
      TR.forEach(function (tr) { ctx.strokeStyle = tr.col; ctx.lineWidth = 2.6; ctx.globalAlpha = tr === cur ? 1 : 0.8; ctx.beginPath(); tr.pts.forEach(function (q, i) { if (i) { ctx.lineTo(X(q[0]), Y(q[1])); } else { ctx.moveTo(X(q[0]), Y(q[1])); } }); ctx.stroke(); ctx.globalAlpha = 1; });
      if (cur) {
        var bx = X(cur.x), by = Y(cur.y); ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.arc(bx, by, 4.5, 0, 2 * Math.PI); ctx.fill();
        if (!cur.fin) { var r = Math.hypot(cur.x, cur.y); vec(ctx, bx, by, bx - cur.x / r * 30, by + cur.y / r * 30, FORCE, 2.4, 9); vec(ctx, bx, by, bx + cur.vx * 4, by - cur.vy * 4, ORANGE, 2.4, 9); }
      }
      pill(ctx, 'en rouge\u00A0: le poids du boulet\u00A0; en jaune\u00A0: sa vitesse', 10, H - 14, { size: 13, col: '#E2E8F0', bg: 'rgba(15,23,42,0.6)', align: 'left' });
    }

    SonW.def('canon', {
      build: function (el, I) { var s = I.s; el.innerHTML = corps(['<span class="w-lab">tirer à</span>' + [['3', '3 km/s'], ['6', '6 km/s'], ['7', '7 km/s'], ['7.67', '7,7 km/s (ISS)'], ['8.5', '8,5 km/s']].map(function (v) { return btn(v[1], '', 'data-v="' + v[0] + '"'); }).join('') + btn('↺ Effacer', 'go', 'data-e="1"')]); cnv = s.o = toile($('.mw-cv', el), 880, 430, 640); clics(el, function (b, a) { if (a('data-e')) { TR = []; cur = null; choisir(el, 'data-v', '-'); } else { tir(+a('data-v')); choisir(el, 'data-v', a('data-v')); } }); },
      enter: function (el, I) { I.s.tp = null; },
      tick: function (el, I, t) {
        var s = I.s, dt = horloge(s, t); if (cur && !cur.fin) avance(dt); cadreRond(cnv, function () { draw(cnv); }); var v = cur && cur.v;
        message(el, s, !cur ? 'Un canon imaginaire, au sommet d’une tour de 400 km (l’altitude de l’ISS). À quelle vitesse tirer ?' : v < 7.5 ? 'Le boulet tombe et finit par toucher la Terre, d’autant plus loin qu’il est tiré vite.' : v < 8 ? 'Il tombe sans cesse, mais la Terre, ronde, se dérobe sous lui : c’est une <b>chute libre permanente</b>, comme celle de l’ISS.' : 'Plus vite encore, il s’éloigne avant de revenir : sa trajectoire est une ellipse.');
      }
    });
  })();

  /* ================================================================= */
  /* Boule de bowling et plume                                             */
  /* ================================================================= */
  (function () {
    var chk = { checked: true }, vide = false, t = 0, run = false, cnv, HC = 3, G = 9.8, RB = 14, RF = 4, DTP = 0.1;
    function yb(t) { return Math.min(HC, 0.5 * G * t * t); }   /* chute (m) depuis le point de lâcher */
    function yp(t) { if (vide) { return yb(t); } var vt = 0.6, tau = vt / G; return Math.min(HC, vt * (t - tau * (1 - Math.exp(-t / tau)))); }   /* plume freinée par l'air */
    function decor(ctx, W, H, sol) {
      var g = ctx.createLinearGradient(0, 0, 0, H);
      if (vide) { g.addColorStop(0, '#1E293B'); g.addColorStop(1, '#334155'); } else { g.addColorStop(0, '#1b4583'); g.addColorStop(1, '#3f78bd'); }
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      if (vide) {   /* parois métalliques de la chambre à vide */
        for (var x = 0; x < W; x += 60) { var gp = ctx.createLinearGradient(x, 0, x + 60, 0); gp.addColorStop(0, 'rgba(148,163,184,0.10)'); gp.addColorStop(0.5, 'rgba(203,213,225,0.22)'); gp.addColorStop(1, 'rgba(148,163,184,0.10)'); ctx.fillStyle = gp; ctx.fillRect(x, 0, 58, sol); }
        ctx.fillStyle = 'rgba(203,213,225,0.35)'; for (var y = 30; y < sol; y += 70) { for (var x2 = 12; x2 < W; x2 += 60) { ctx.beginPath(); ctx.arc(x2, y, 2, 0, 2 * Math.PI); ctx.fill(); } }
      } else { ctx.fillStyle = 'rgba(255,255,255,0.3)'; [[0.15, 0.2], [0.8, 0.32]].forEach(function (n) { ctx.beginPath(); ctx.ellipse(n[0] * W, n[1] * H, 36, 11, 0, 0, 2 * Math.PI); ctx.ellipse(n[0] * W + 20, n[1] * H - 7, 20, 10, 0, 0, 2 * Math.PI); ctx.fill(); }); }
      var gs = ctx.createLinearGradient(0, sol, 0, H); gs.addColorStop(0, vide ? '#64748B' : '#64748B'); gs.addColorStop(1, '#475569'); ctx.fillStyle = gs; ctx.fillRect(0, sol, W, H - sol);
      ctx.fillStyle = '#94A3B8'; rr(ctx, W * 0.22, 6, W * 0.56, 10, 4); ctx.fill();   /* système de lâcher */
    }
    function plume(ctx, x, y, a, al) {
      ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-17, 0); ctx.quadraticCurveTo(0, -2, 17, 0); ctx.stroke();
      var gp = ctx.createLinearGradient(-15, -8, 15, 6); gp.addColorStop(0, '#F8FAFC'); gp.addColorStop(1, '#CBD5E1'); ctx.fillStyle = gp;
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.bezierCurveTo(-8, -10, 8, -9, 16, -1); ctx.bezierCurveTo(8, 5, -6, 6, -14, 0); ctx.fill(); ctx.restore();
    }
    function boule(ctx, x, y, al) { ctx.save(); ctx.globalAlpha = al; var g = ctx.createRadialGradient(x - 5, y - 5, 1, x, y, RB); g.addColorStop(0, '#aebbe0'); g.addColorStop(1, '#2b3a6b'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, RB, 0, 2 * Math.PI); ctx.fill(); ctx.fillStyle = '#E5E7EB'; [[-3, -6], [2, -7], [-1, -2]].forEach(function (q) { ctx.beginPath(); ctx.arc(x + q[0], y + q[1], 1.6, 0, 2 * Math.PI); ctx.fill(); }); ctx.restore(); }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, top = 20 + RB, sol = H - 28, k = (sol - RB - top) / HC, xb = W * 0.38, xp = W * 0.62;   /* les deux objets partent avec leur bas à la même hauteur, et finissent au sol */
      ctx.clearRect(0, 0, W, H); decor(ctx, W, H, sol);
      function Yb(y) { return top + y * k; } function Yp(y) { return top + RB - RF + y * k; }
      if (chk.checked) { for (var tj = 0; tj <= t + 1e-9; tj += DTP) { if (yb(tj) < HC || tj < DTP / 2) { boule(ctx, xb, Yb(yb(tj)), 0.2); croix(ctx, xb, Yb(yb(tj)), ROUGE, 3.5); } if (vide) { plume(ctx, xp, Yp(yp(tj)), 0.2, 0.25); croix(ctx, xp, Yp(yp(tj)), ROUGE, 3.5); } else { croix(ctx, xp, Yp(yp(tj)), '#ff8a97', 2.5); } } }
      boule(ctx, xb, Yb(yb(t)), 1); plume(ctx, xp, Yp(yp(t)), vide ? 0.15 : 0.15 + 0.45 * Math.sin(t * 5), 1);
      pill(ctx, vide ? 'chambre à vide' : 'dans l\u2019air', 10, H - 14, { size: 11.5, col: vide ? '#E2E8F0' : NAVY, align: 'left' });
    }

    SonW.def('chute', {
      build: function (el, I) { var s = I.s; el.innerHTML = corps([btn('dans l’air', '', 'data-a="air"') + btn('dans le vide', '', 'data-a="vide"') + btn('▶ Lâcher', 'go', 'data-g="1"')]); cnv = s.o = toile($('.mw-cv', el), 780, 440, 600); choisir(el, 'data-a', 'air'); clics(el, function (b, a) { if (a('data-a')) { vide = a('data-a') === 'vide'; choisir(el, 'data-a', a('data-a')); run = false; } else run = true; t = 0; }); },
      enter: function (el, I) { t = 0; run = false; I.s.tp = null; },
      tick: function (el, I, tps) {
        var s = I.s, dt = horloge(s, tps); if (run) { t += dt * (vide ? .5 : 1); if (yb(t) >= HC && yp(t) >= HC) run = false; } cadreRond(cnv, function () { draw(cnv); });
        message(el, s, t === 0 ? (vide ? 'On a fait le vide dans une immense chambre. Qui touchera le sol en premier ?' : 'Une boule de bowling et une plume, prêtes à être lâchées ensemble, dans l’air.') : run ? 'Les deux objets tombent…' : vide ? 'Dans le vide, elles tombent <b>exactement ensemble</b> : la chute libre ne dépend pas de la masse.' : 'Dans l’air, la plume est très freinée : elle n’est <b>pas en chute libre</b>.');
      }
    });
  })();

  /* ================================================================= */
  /* Les tout premiers instants d'une chute                                */
  /* ================================================================= */
  SonW.def('premier', {
    build: function (el, I) { var s = I.s; el.innerHTML = corps([]); s.o = toile($('.mw-cv', el), 880, 380, 880); s.t = 0; },
    enter: function (el, I) { I.s.t = 0; I.s.tp = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, X0 = 90, Y0 = 322, w = 720, h = 260, i; s.t += horloge(s, t); var u = clamp((s.t - .4) / 3.2, 0, 1), z = lisse((s.t - 4) / .8); function v(x) { return 1 - Math.exp(-3.4 * x); }
      ctx.clearRect(0, 0, 880, 380); ctx.fillStyle = 'rgba(14,20,56,.72)'; rr(ctx, 0, 0, 880, 380, 16); ctx.fill(); vec(ctx, X0, Y0, X0 + w + 34, Y0, SLATE, 2.2, 12); vec(ctx, X0, Y0, X0, Y0 - h - 34, SLATE, 2.2, 12); txt(ctx, 'temps', X0 + w + 30, Y0 + 24, { size: 20, align: 'right', col: SLATE }); txt(ctx, 'vitesse', X0 + 14, Y0 - h - 26, { size: 20, align: 'left', col: ORANGE });
      ctx.save(); ctx.strokeStyle = ORANGE; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.beginPath(); for (i = 0; i <= 200 * u; i++) ctx.lineTo(X0 + w * i / 200, Y0 - h * v(i / 200)); ctx.stroke(); ctx.restore();
      ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.arc(X0 + w * u, Y0 - h * v(u), 7, 0, 6.3); ctx.fill();
      if (z > 0) { var e = .035, ex = X0 + w * e, ey = Y0 - h * v(e); ctx.globalAlpha = z; ctx.strokeStyle = '#6fb0ff'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(ex, Y0); ctx.stroke(); ctx.strokeStyle = '#ff9f5a'; ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X0, ey); ctx.stroke(); ctx.setLineDash([5, 4]); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(ex, Y0); ctx.lineTo(ex, ey); ctx.lineTo(X0, ey); ctx.stroke(); ctx.setLineDash([]);
        txt(ctx, 'durée très courte…', 250, Y0 - 34, { size: 21, align: 'left', col: '#a9c8ff' }); txt(ctx, '… vitesse encore très faible', 250, Y0 - 8 - 58, { size: 21, align: 'left', col: '#ffb787' }); vec(ctx, 242, Y0 - 34, ex + 12, Y0 - 6, 'rgba(255,255,255,.7)', 1.8, 9); vec(ctx, 242, Y0 - 66, X0 + 12, ey - 6, 'rgba(255,255,255,.7)', 1.8, 9); ctx.globalAlpha = 1; }
      message(el, s, 'La vitesse des feuilles augmente dès le premier instant. Mais au bout d’un temps très court, elle est encore très faible : elles nous <b>paraissent immobiles</b>.');
    }
  });

  /* ================================================================= */
  /* Le vecteur variation de vitesse                                       */
  /* ================================================================= */
  function fabriqueDv(mode) {
    var k = 0, a = 1, IM = 1, CY = mode === 'chute' ? .5 : .61, OPP = '#ffa04d';
    function P(o) {   /* positions successives (px) */
      var W = o.W, H = o.H, L = [];
      if (mode === 'chute') { for (var i = 0; i < 5; i++) { L.push([W * 0.12 + W * 0.16 * i, H * 0.88 - H * 0.36 * i + H * 0.085 * i * i]); } return L; }
      var R = H * 0.32; for (var j = 0; j < 12; j++) { var an = -Math.PI * 0.9 + 2 * Math.PI * j / 12; L.push([W / 2 + R * Math.cos(an), H * CY + R * Math.sin(an)]); } return L;
    }
    var IM = 1;   /* M = position n°1, M' = position n°2 */
    function etiq(ctx, nom, ind, x1, y1, x2, y2, col, cote, moins) {   /* étiquette de vecteur placée à côté de la flèche, jamais dessus */
      var dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
      if ((cote === 'haut' && ny > 0) || (cote === 'bas' && ny < 0) || (cote === 'droite' && nx < 0) || (cote === 'gauche' && nx > 0)) { nx = -nx; ny = -ny; }
      var cx = (x1 + x2) / 2 + nx * 24, cy = (y1 + y2) / 2 + ny * 24;
      ctx.save(); ctx.font = 'italic 600 17px Georgia, serif'; var wn = ctx.measureText(nom).width, wi = ind ? 13 : 0, wm = moins ? 13 : 0, w = wm + wn + wi;
      ctx.fillStyle = 'rgba(8,12,34,.78)'; rr(ctx, cx - w / 2 - 6, cy - 18, w + 12, 27, 6); ctx.fill(); ctx.restore();
      var xn = cx - w / 2 + wm + wn / 2; if (moins) txt(ctx, '\u2212', cx - w / 2 + 5, cy - 1, { size: 17, serif: true, col: col }); nomVec(ctx, nom, xn, cy + 4, col, 17);
      if (ind) { txt(ctx, ind, xn + wn / 2 + 1, cy + 7, { size: 11, serif: true, col: col, align: 'left' }); }
    }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, L = P(o), M = L[IM], Mp = L[IM + 1], Mpp = L[IM + 2], e = a * a * (3 - 2 * a), SV = mode === 'chute' ? 1.35 : 1.75;
      var v1 = [(Mp[0] - M[0]) * SV, (Mp[1] - M[1]) * SV], v2 = [(Mpp[0] - Mp[0]) * SV, (Mpp[1] - Mp[1]) * SV];
      ctx.clearRect(0, 0, W, H); quadrille(ctx, W, H, 24);
      if (mode === 'cercle') { ctx.save(); ctx.strokeStyle = TRAJ; ctx.globalAlpha = 0.5; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(W / 2, H * CY, H * 0.32, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); ctx.fillStyle = '#e8eeff'; ctx.beginPath(); ctx.arc(W / 2, H * CY, 3.5, 0, 2 * Math.PI); ctx.fill(); }
      else { ctx.save(); ctx.strokeStyle = TRAJ; ctx.globalAlpha = 0.5; ctx.setLineDash([4, 5]); ctx.beginPath(); for (var q = 0; q <= 80; q++) { var qi = q / 20; ctx.lineTo(W * 0.12 + W * 0.16 * qi, H * 0.88 - H * 0.36 * qi + H * 0.085 * qi * qi); } ctx.stroke(); ctx.restore(); }
      L.forEach(function (p, i) { croix(ctx, p[0], p[1], i === IM || i === IM + 1 ? '#fff' : '#ff7d7d', 5); });
      txt(ctx, 'M', M[0] - 12, M[1] + 16, { size: 17, serif: true, col: NAVY }); txt(ctx, 'M\u2032', Mp[0] - 17, Mp[1] + 20, { size: 17, serif: true, col: NAVY });
      if (k >= 1) { var g1 = k === 1 ? e : 1; ctx.save(); ctx.globalAlpha = k >= 4 ? .5 : 1; vec(ctx, M[0], M[1], M[0] + v1[0] * g1, M[1] + v1[1] * g1, ORANGE, 2.8, 12); if (g1 > 0.95) { etiq(ctx, 'v', 'M', M[0], M[1], M[0] + v1[0] * (k >= 2 ? .5 : 1), M[1] + v1[1] * (k >= 2 ? .5 : 1), ORANGE_T, 'haut'); } ctx.restore(); }
      if (k >= 2) { var g2 = k === 2 ? e : 1; vec(ctx, Mp[0], Mp[1], Mp[0] + v2[0] * g2, Mp[1] + v2[1] * g2, ORANGE, 2.8, 12); if (g2 > 0.95) { etiq(ctx, 'v', 'M\u2032', Mp[0] + v2[0] * .4, Mp[1] + v2[1] * .4, Mp[0] + v2[0], Mp[1] + v2[1], ORANGE_T, 'haut'); } }
      /* soustraire v_M, c'est ajouter son opposé : on le retourne, puis on le place au bout de v_M' */
      var fin = [Mp[0] + v2[0] - v1[0], Mp[1] + v2[1] - v1[1]];
      if (k >= 6) { var g6 = k === 6 ? e : 1, fx = mode === 'chute' ? 0 : (W / 2 - Mp[0]) * .8, fy = mode === 'chute' ? 126 : (CY * H - Mp[1]) * .8; vec(ctx, Mp[0], Mp[1], Mp[0] + fx * g6, Mp[1] + fy * g6, FORCE, 7, 19); if (g6 > .95) nomVec(ctx, mode === 'chute' ? 'P' : 'F', Mp[0] + fx + (mode === 'chute' ? 20 : 24), Mp[1] + fy - (mode === 'chute' ? 6 : 8), FORCE_T, 19); }
      if (k >= 3) {
        var lon = Math.hypot(v1[0], v1[1]), an = Math.atan2(v1[1], v1[0]), nx = v1[1] / lon, ny = -v1[0] / lon, c0 = [M[0] + v1[0] / 2, M[1] + v1[1] / 2], c1 = [c0[0] + nx * 58, c0[1] + ny * 58], c2 = [Mp[0] + v2[0] - v1[0] / 2, Mp[1] + v2[1] - v1[1] / 2];
        var ec = k === 3 ? lisse(a / .4) : 1, tour = k === 3 ? lisse((a - .4) / .6) : 1, va = k === 3 ? 0 : k === 4 ? e : 1, cc = [c0[0] + (c1[0] - c0[0]) * ec, c0[1] + (c1[1] - c0[1]) * ec]; cc = [cc[0] + (c2[0] - cc[0]) * va, cc[1] + (c2[1] - cc[1]) * va];
        var ar = an - Math.PI * tour, ux = Math.cos(ar) * lon / 2, uy = Math.sin(ar) * lon / 2; vec(ctx, cc[0] - ux, cc[1] - uy, cc[0] + ux, cc[1] + uy, OPP, 2.8, 12);
        if (tour > .97) etiq(ctx, 'v', 'M', cc[0] - ux, cc[1] - uy, cc[0] + ux, cc[1] + uy, OPP, va > .5 ? 'bas' : 'haut', true);
      }
      if (k >= 5) { var g5 = k === 5 ? e : 1; vec(ctx, Mp[0], Mp[1], Mp[0] + (fin[0] - Mp[0]) * g5, Mp[1] + (fin[1] - Mp[1]) * g5, DV, 3.4, 13); if (g5 > 0.95) { etiq(ctx, '\u0394v', '', Mp[0] + (fin[0] - Mp[0]) * .5, Mp[1] + (fin[1] - Mp[1]) * .5, Mp[0] + (fin[0] - Mp[0]) * 1.3, Mp[1] + (fin[1] - Mp[1]) * 1.3, DV_T, 'gauche');   /* sous le nom M' */ } }
      /* la soustraction, écrite dans un coin */
      function ligne(x, y, T) { T.forEach(function (q) { if (q[0] === 'v' || q[0] === '\u0394v') { ctx.save(); ctx.font = 'italic 600 17px Georgia, serif'; var w = ctx.measureText(q[0]).width; ctx.restore(); nomVec(ctx, q[0], x + w / 2, y, q[2], 17); x += w + 1; if (q[1]) { txt(ctx, q[1], x, y + 3, { size: 11, serif: true, col: q[2], align: 'left' }); x += q[1].length > 1 ? 15 : 11; } } else { txt(ctx, q[0], x, y - 5, { size: 17, serif: true, col: q[2] || '#fff', align: 'left' }); x += q[1] || 18; } }); }
      ctx.fillStyle = 'rgba(8,12,34,.62)'; rr(ctx, W - 186, 14, 172, 76, 10); ctx.fill(); ligne(W - 172, 41, [['\u0394v', '', DV_T], [' =', 21], ['v', 'M\u2032', ORANGE_T], ['\u2212', 15], ['v', 'M', ORANGE_T]]);
      if (k >= 3) { ctx.save(); ctx.globalAlpha = k === 3 ? lisse((a - .5) * 2) : 1; ligne(W - 172, 74, [['', 22], [' =', 21], ['v', 'M\u2032', ORANGE_T], ['+', 15], ['(', 7], ['\u2212', 13], ['v', 'M', OPP], [')', 6]]); ctx.restore(); }
    }

    return function (o, kk, aa) { k = kk; a = aa; draw(o); };
  }
  var TDV = { chute: ['Une balle lancée : deux positions voisines, M et M′', 'Vecteur vitesse en M', 'Vecteur vitesse en M′', 'Retourner le vecteur vitesse en M', 'Le placer au bout du vecteur vitesse en M′', 'Relier le départ à l’arrivée : c’est la variation', 'Comparer avec le poids : même direction, même sens !'], cercle: ['La Lune : deux positions voisines, M et M′', 'Vecteur vitesse en M', 'Vecteur vitesse en M′ : même norme, autre direction', 'Retourner le vecteur vitesse en M', 'Le placer au bout du vecteur vitesse en M′', 'La variation de vitesse n’est pas nulle !', 'Elle est dirigée vers la Terre… comme la force !'] };
  SonW.def('dv', {
    build: function (el, I) { var s = I.s; s.m = el.getAttribute('data-mode') || 'chute'; s.a = 0; el.innerHTML = '<div class="mw"><div class="mw-titre"></div><div class="mw-cv"></div><div class="w-row">' + TDV[s.m].map(function (_, i) { return btn(i + 1, '', 'data-n="' + i + '" aria-label="Étape ' + (i + 1) + '"'); }).join('') + btn('↺ Revoir l’étape', 'go', 'data-r="1"') + '</div></div>'; s.o = toile($('.mw-cv', el), 860, 430, 700); s.d = fabriqueDv(s.m); clics(el, function (b, a) { if (a('data-r')) s.a = 0; else if (window.Reveal && Reveal.navigateFragment) Reveal.navigateFragment(+a('data-n') - 1); }); },
    enter: function (el, I) { I.s.vu = null; },
    tick: function (el, I, t) {
      var s = I.s, dt = horloge(s, t), n = Math.min(6, etape(el)); if (n !== s.vu) { s.vu = n; s.a = 0; $('.mw-titre', el).innerHTML = '<span class="n">' + (n + 1) + '</span>' + TDV[s.m][n]; choisir(el, 'data-n', n); } s.a = Math.min(1, s.a + dt / (n === 3 ? 2.4 : n === 4 ? 1.8 : 1.1)); cadreRond(s.o, function () { s.o.ctx.clearRect(0, 0, s.o.W, s.o.H); s.d(s.o, n, s.a); });
      if (s.m === 'cercle') terreIcone(s.o.ctx, s.o.W / 2, s.o.H * .61, 17);
    }
  });
})();
