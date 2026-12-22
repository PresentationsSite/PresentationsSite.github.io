/*
 * Présentation « Décrire un mouvement » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 * Beaucoup de dessins sont repris de la page de cours coursphychi.github.io/2nde/cours/mouvement, adaptés aux diapos.
 *
 *   heromvt      page de titre : un marteau lancé, ses positions successives et son vecteur vitesse
 *   vitre        assis dans un train : par la fenêtre, on ne voit que le train d'à côté
 *   trains       les situations compatibles, vues de dessus ; data-ref="1" : la situation 3 seule, vue du sol ou de chaque train
 *   parach       le saut vu dans deux référentiels (leurs noms apparaissent avec le fragment .cpt)
 *   radeau       le bateau et le radeau, depuis la berge ou depuis l'eau
 *   types        translations (rectiligne, curviligne, circulaire) et rotation d'un marteau
 *   lancer       marteau lancé : centre de masse et bout du manche ; référentiel du sol ou du centre de masse
 *   nounours     trajectoires rectiligne, circulaire et curviligne
 *   vecteur      data-mode = depl (vecteur déplacement) | question (que vaut v en M ?) | instant (rapprocher M' de M)
 *   caracs       direction, sens et norme du vecteur déplacement (fragments .cpt) ; on peut changer chacune des trois
 *   tracer       tracer un vecteur vitesse, étape par étape (fragments .cpt)
 *   chrono       chronophotographies de mouvements uniformes, accélérés, ralentis
 *   tramp        rebonds sur une remorque : référentiel du tracteur ou terrestre
 *   pickup       ballon tiré vers l'arrière d'un pick-up : référentiel terrestre ou du pick-up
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
  var CLAIR = { '#0C4A6E': '#d8efff', '#1D4ED8': '#a9c8ff', '#DC2626': '#ff8596' };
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

  /* ---- trains ---- */
    var TF = 12, DT = 0.01, NS = Math.round(TF / DT) + 1, LW = 20, LT = 3 * LW;
    function s2(x) { return x * x; }
    function w(t) {   /* vitesse du train rouge par rapport au train bleu (m/s ; > 0 vers la droite) : départs et arrêts en douceur */
      if (t < 1) { return 0; } if (t < 5) { return -6 * s2(Math.sin(Math.PI * (t - 1) / 4)); }
      if (t < 6.5) { return 0; } if (t < 8.5) { return 4 * s2(Math.sin(Math.PI * (t - 6.5) / 4)); } return 4;
    }
    function integre(f) { var x = [0], v0 = f(0); for (var i = 1; i < NS; i++) { var v1 = f(i * DT); x.push(x[i - 1] + (v0 + v1) / 2 * DT); v0 = v1; } return x; }
    var R = integre(w), VO = integre(function (t) { return t < 1 ? 0 : (t < 3 ? w(t) : -6); }), VM = integre(function (t) { return t < 1 ? 0 : (t < 3 ? -w(t) : 6); });
    function idx(t) { return Math.max(0, Math.min(NS - 1, Math.round(t / DT))); }
    var LIV = { autre: { band: '#E11D48', porte: '#BE123C' }, moi: { band: '#2563EB', porte: '#1D4ED8' } };
    function autreTrain(ctx, wx, wy, ww, wh, r) {   /* l'autre train, 3 voitures de 20 m : on voit la portion qui fait face à la fenêtre */
      var k = ww / 8, cx = wx + ww / 2;
      for (var c = 0; c < 3; c++) {
        var X = cx + (r + c * LW - LT / 2) * k, top = wy - 10, bas = wy + wh + 10;
        var gb = ctx.createLinearGradient(0, top, 0, bas); gb.addColorStop(0, '#FFFFFF'); gb.addColorStop(1, '#E2E8F0'); ctx.fillStyle = gb; ctx.fillRect(X, top, LW * k, bas - top);
        ctx.fillStyle = LIV.autre.band; ctx.fillRect(X, wy + wh * 0.68, LW * k, wh * 0.09); ctx.fillStyle = '#FDA4AF'; ctx.fillRect(X, wy + wh * 0.8, LW * k, wh * 0.022);
        [1.0, 17.6].forEach(function (d) { ctx.fillStyle = LIV.autre.porte; rr(ctx, X + d * k, wy + wh * 0.03, 1.4 * k, wh * 1.2, 6); ctx.fill(); ctx.fillStyle = '#334155'; rr(ctx, X + (d + 0.3) * k, wy + wh * 0.1, 0.8 * k, wh * 0.38, 5); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(X + (d + 0.68) * k, wy + wh * 0.55, 0.04 * k, wh * 0.4); });
        for (var f = 0; f < 4; f++) { var fx = X + (3.4 + f * 3.55) * k, gw = ctx.createLinearGradient(0, wy + wh * 0.1, 0, wy + wh * 0.56); gw.addColorStop(0, '#475569'); gw.addColorStop(1, '#1E293B'); ctx.fillStyle = gw; rr(ctx, fx, wy + wh * 0.1, 2.6 * k, wh * 0.46, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(fx + 0.3 * k, wy + wh * 0.13, 0.25 * k, wh * 0.38); }
        ctx.fillStyle = '#94A3B8'; ctx.font = (0.45 * k) + 'px ' + FONT; ctx.textAlign = 'center'; ctx.fillText('voiture ' + (c + 1), X + 10 * k, wy + wh * 0.94);
        ctx.fillStyle = '#1E293B'; ctx.fillRect(X + LW * k - 0.35 * k, top, 0.35 * k, bas - top);   /* soufflet entre deux voitures : il masque tout l'arrière-plan */
        for (var b = 0; b < 6; b++) { ctx.fillStyle = b % 2 ? '#334155' : '#0F172A'; ctx.fillRect(X + LW * k - 0.35 * k + b * 0.06 * k, top, 0.03 * k, bas - top); }
      }
    }
    function siege(ctx, x0, sol, u, d) {   /* siège de train vu de profil (u : hauteur du siège) ; d = 1 : dossier à gauche, tourné vers la droite */
      ctx.save(); ctx.translate(x0, sol); ctx.scale(d, 1); ctx.lineJoin = 'round';
      ctx.fillStyle = 'rgba(15,23,42,0.2)'; ctx.beginPath(); ctx.ellipse(0.22 * u, 0, 0.3 * u, 0.018 * u, 0, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.moveTo(0.1 * u, -0.31 * u); ctx.lineTo(0.38 * u, -0.31 * u); ctx.lineTo(0.42 * u, 0); ctx.lineTo(0.06 * u, 0); ctx.closePath(); ctx.fill();   /* pied */
      ctx.fillStyle = '#46527d'; rr(ctx, 0.16 * u, -0.22 * u, 0.15 * u, 0.12 * u, 0.02 * u); ctx.fill();   /* ajour du pied */
      var gs = ctx.createLinearGradient(-0.06 * u, 0, 0.2 * u, 0); gs.addColorStop(0, '#0b1024'); gs.addColorStop(1, '#18213c'); ctx.fillStyle = gs;   /* coque */
      ctx.beginPath(); ctx.moveTo(0.46 * u, -0.3 * u); ctx.lineTo(0.12 * u, -0.29 * u); ctx.quadraticCurveTo(-0.01 * u, -0.3 * u, -0.02 * u, -0.45 * u); ctx.lineTo(-0.08 * u, -0.93 * u); ctx.quadraticCurveTo(-0.07 * u, -0.99 * u, -0.02 * u, -0.99 * u); ctx.lineTo(0.03 * u, -0.95 * u); ctx.lineTo(0.12 * u, -0.38 * u); ctx.lineTo(0.47 * u, -0.37 * u); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0.44 * u, -0.296 * u); ctx.lineTo(0.12 * u, -0.287 * u); ctx.quadraticCurveTo(0.0, -0.29 * u, -0.01 * u, -0.45 * u); ctx.lineTo(-0.065 * u, -0.92 * u); ctx.stroke();   /* liseré clair de la coque */
      ctx.save(); ctx.beginPath();   /* garniture rembourrée du dossier, galbée, en deux tons comme sur la photo */
      ctx.moveTo(0.12 * u, -0.38 * u); ctx.lineTo(0.03 * u, -0.95 * u); ctx.quadraticCurveTo(0.09 * u, -0.93 * u, 0.1 * u, -0.8 * u); ctx.quadraticCurveTo(0.1 * u, -0.62 * u, 0.15 * u, -0.5 * u); ctx.quadraticCurveTo(0.17 * u, -0.42 * u, 0.12 * u, -0.38 * u); ctx.closePath(); ctx.clip();
      var gn = ctx.createLinearGradient(0, 0, 0.16 * u, 0); gn.addColorStop(0, '#22325A'); gn.addColorStop(1, '#34477A'); ctx.fillStyle = gn; ctx.fillRect(-0.1 * u, -u, 0.4 * u, 0.7 * u);
      var gg = ctx.createLinearGradient(0, 0, 0.12 * u, 0); gg.addColorStop(0, '#8E99AB'); gg.addColorStop(1, '#B4BDCB'); ctx.fillStyle = gg;
      ctx.beginPath(); ctx.moveTo(-0.1 * u, -u); ctx.lineTo(0.2 * u, -u); ctx.lineTo(0.2 * u, -0.69 * u); ctx.quadraticCurveTo(0.11 * u, -0.66 * u, 0.07 * u, -0.72 * u); ctx.quadraticCurveTo(0.04 * u, -0.77 * u, -0.1 * u, -0.73 * u); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0.07 * u, -0.86 * u); ctx.quadraticCurveTo(0.075 * u, -0.6 * u, 0.12 * u, -0.45 * u); ctx.stroke();
      ctx.restore();
      var gh = ctx.createLinearGradient(0, -1.04 * u, 0, -0.82 * u); gh.addColorStop(0, '#C7CDD6'); gh.addColorStop(1, '#9CA3AF'); ctx.fillStyle = gh;   /* appui-tête rembourré */
      ctx.beginPath(); ctx.moveTo(-0.03 * u, -1.02 * u); ctx.quadraticCurveTo(0.1 * u, -1.06 * u, 0.13 * u, -0.95 * u); ctx.quadraticCurveTo(0.14 * u, -0.85 * u, 0.06 * u, -0.82 * u); ctx.lineTo(-0.01 * u, -0.83 * u); ctx.closePath(); ctx.fill();
      var gc = ctx.createLinearGradient(0, -0.45 * u, 0, -0.33 * u); gc.addColorStop(0, '#34477A'); gc.addColorStop(1, '#22325A'); ctx.fillStyle = gc;   /* assise courte et épaisse */
      ctx.beginPath(); ctx.moveTo(0.09 * u, -0.37 * u); ctx.lineTo(0.1 * u, -0.43 * u); ctx.quadraticCurveTo(0.11 * u, -0.455 * u, 0.15 * u, -0.455 * u); ctx.lineTo(0.43 * u, -0.45 * u); ctx.quadraticCurveTo(0.5 * u, -0.445 * u, 0.5 * u, -0.4 * u); ctx.quadraticCurveTo(0.5 * u, -0.355 * u, 0.44 * u, -0.35 * u); ctx.lineTo(0.12 * u, -0.35 * u); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0.16 * u, -0.44 * u); ctx.lineTo(0.43 * u, -0.437 * u); ctx.stroke();
      ctx.fillStyle = '#1E2A4A'; rr(ctx, 0.05 * u, -0.6 * u, 0.3 * u, 0.04 * u, 0.02 * u); ctx.fill();   /* accoudoir */
      ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(0.33 * u, -0.58 * u, 0.022 * u, 0, 2 * Math.PI); ctx.fill();
      ctx.restore();
    }
    function drawF(o, t) {   /* vue depuis une place du train bleu : seul l'autre train est visible */
      var ctx = o.ctx, W = o.W, H = o.H, i = idx(t), r = R[i], sol = H * 0.94;
      ctx.clearRect(0, 0, W, H);
      var g = ctx.createLinearGradient(0, 0, 0, sol); g.addColorStop(0, '#46527d'); g.addColorStop(1, '#2b3558'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, sol);   /* paroi */
      ctx.strokeStyle = 'rgba(148,163,184,0.25)'; ctx.lineWidth = 1; for (var p = W * 0.1; p < W; p += W * 0.2) { ctx.beginPath(); ctx.moveTo(p, H * 0.12); ctx.lineTo(p, sol); ctx.stroke(); }   /* joints des panneaux */
      var gp = ctx.createLinearGradient(0, 0, 0, H * 0.06); gp.addColorStop(0, '#2b3558'); gp.addColorStop(1, '#46527d'); ctx.fillStyle = gp; ctx.fillRect(0, 0, W, H * 0.06);   /* plafond et éclairage */
      ctx.fillStyle = '#FFFBEB'; rr(ctx, W * 0.08, H * 0.018, W * 0.84, H * 0.022, 4); ctx.fill(); ctx.fillStyle = 'rgba(253,230,138,0.25)'; ctx.fillRect(W * 0.06, H * 0.04, W * 0.88, H * 0.05);
      ctx.fillStyle = 'rgba(15,23,42,0.08)'; ctx.fillRect(0, H * 0.105, W, H * 0.035); ctx.fillStyle = '#6f7ca3'; rr(ctx, 0, H * 0.095, W, H * 0.014, 3); ctx.fill(); ctx.fillStyle = '#8c98ba'; rr(ctx, 0, H * 0.09, W, H * 0.008, 2); ctx.fill();   /* porte-bagages */
      var wx = W * 0.22, wy = H * 0.19, ww = W * 0.56, wh = H * 0.46;
      ctx.save(); ctx.shadowColor = 'rgba(15,23,42,0.22)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5; ctx.fillStyle = '#5b678f'; rr(ctx, wx - 14, wy - 14, ww + 28, wh + 28, 30); ctx.fill(); ctx.restore();   /* encadrement */
      var gf = ctx.createLinearGradient(0, wy - 14, 0, wy + wh + 14); gf.addColorStop(0, '#aab4cf'); gf.addColorStop(1, '#7c88a8'); ctx.fillStyle = gf; rr(ctx, wx - 8, wy - 8, ww + 16, wh + 16, 25); ctx.fill();
      ctx.save(); rr(ctx, wx, wy, ww, wh, 20); ctx.clip();
      autreTrain(ctx, wx, wy, ww, wh, r);
      var ref = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh); ref.addColorStop(0, 'rgba(255,255,255,0.3)'); ref.addColorStop(0.3, 'rgba(255,255,255,0)'); ref.addColorStop(0.75, 'rgba(255,255,255,0)'); ref.addColorStop(1, 'rgba(255,255,255,0.14)'); ctx.fillStyle = ref; ctx.fillRect(wx, wy, ww, wh);
      var store = ctx.createLinearGradient(0, wy, 0, wy + wh * 0.09); store.addColorStop(0, '#E7DCC6'); store.addColorStop(1, '#D6C6A5'); ctx.fillStyle = store; ctx.fillRect(wx, wy, ww, wh * 0.08);   /* store enroulé */
      ctx.fillStyle = '#B8A27A'; ctx.fillRect(wx, wy + wh * 0.08, ww, 2); ctx.fillStyle = '#94A3B8'; rr(ctx, wx + ww / 2 - 14, wy + wh * 0.08, 28, 6, 3); ctx.fill();
      ctx.restore(); ctx.strokeStyle = 'rgba(100,116,139,0.6)'; ctx.lineWidth = 1.5; rr(ctx, wx, wy, ww, wh, 20); ctx.stroke();
      ctx.fillStyle = '#5b678f'; ctx.fillRect(0, H * 0.73, W, 2);   /* lisse sous la fenêtre */
      var gfl = ctx.createLinearGradient(0, sol, 0, H); gfl.addColorStop(0, '#475569'); gfl.addColorStop(1, '#1E293B'); ctx.fillStyle = gfl; ctx.fillRect(0, sol, W, H - sol);   /* sol de la voiture */
      var u = Math.min(sol - H * 0.22, W * 0.42), yt = sol - 0.62 * u;   /* table à pied central, entre les deux sièges */
      ctx.fillStyle = 'rgba(15,23,42,0.15)'; ctx.beginPath(); ctx.ellipse(W / 2, sol, W * 0.05, 0.015 * u, 0, 0, 2 * Math.PI); ctx.fill();
      var gpi = ctx.createLinearGradient(W / 2 - 0.03 * u, 0, W / 2 + 0.03 * u, 0); gpi.addColorStop(0, '#374151'); gpi.addColorStop(0.5, '#6B7280'); gpi.addColorStop(1, '#374151'); ctx.fillStyle = gpi; ctx.fillRect(W / 2 - 0.028 * u, yt, 0.056 * u, sol - yt);
      ctx.fillStyle = '#4B5563'; rr(ctx, W / 2 - 0.07 * u, sol - 0.012 * u, 0.14 * u, 0.012 * u, 2); ctx.fill();
      var gt = ctx.createLinearGradient(0, yt - 0.03 * u, 0, yt); gt.addColorStop(0, '#E9D8B8'); gt.addColorStop(1, '#C8AC84'); ctx.fillStyle = gt; rr(ctx, W / 2 - 0.26 * u, yt - 0.03 * u, 0.52 * u, 0.03 * u, 0.012 * u); ctx.fill();
      ctx.fillStyle = '#374151'; ctx.fillRect(W / 2 - 0.25 * u, yt, 0.5 * u, 0.008 * u);
      var lx = W / 2 + 0.1 * u, ly = yt - 0.03 * u;   /* petite lampe, comme sur la photo */
      ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.moveTo(lx - 0.012 * u, ly); ctx.lineTo(lx - 0.008 * u, ly - 0.07 * u); ctx.lineTo(lx + 0.008 * u, ly - 0.07 * u); ctx.lineTo(lx + 0.012 * u, ly); ctx.closePath(); ctx.fill();
      var gl = ctx.createRadialGradient(lx, ly - 0.085 * u, 1, lx, ly - 0.085 * u, 0.09 * u); gl.addColorStop(0, 'rgba(254,243,199,0.9)'); gl.addColorStop(1, 'rgba(254,243,199,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(lx, ly - 0.085 * u, 0.09 * u, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = '#FBBF24'; ctx.beginPath(); ctx.ellipse(lx, ly - 0.09 * u, 0.04 * u, 0.025 * u, 0, Math.PI, 2 * Math.PI); ctx.fill(); ctx.fillStyle = '#FEF3C7'; ctx.beginPath(); ctx.ellipse(lx, ly - 0.09 * u, 0.04 * u, 0.018 * u, 0, 0, Math.PI); ctx.fill();
      siege(ctx, W / 2 - 0.84 * u, sol, u, 1); siege(ctx, W / 2 + 0.84 * u, sol, u, -1);
      var vg = ctx.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.35, W / 2, H * 0.45, Math.max(W, H) * 0.75); vg.addColorStop(0, 'rgba(15,23,42,0)'); vg.addColorStop(1, 'rgba(15,23,42,0.18)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);   /* vignettage léger */
    }

  /* ---- parachutiste ---- */
    var VC = 55;
    var NUAGES = [[0.2, 2850], [0.75, 2700], [0.35, 2520], [0.8, 2350], [0.15, 2180], [0.6, 2000], [0.3, 1820], [0.7, 1650]];
    function perso(ctx, x, y, col, para) {   /* sauteur : position de chute libre, ou suspendu sous sa voile */
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (para) {
        ctx.strokeStyle = 'rgba(230,238,255,0.8)'; ctx.lineWidth = 0.7; [-15, -6, 6, 15].forEach(function (d) { ctx.beginPath(); ctx.moveTo(x + d, y - 27); ctx.lineTo(x + (d < 0 ? -2 : 2), y - 9); ctx.stroke(); });
        var gv = ctx.createLinearGradient(x - 18, 0, x + 18, 0); gv.addColorStop(0, '#F97316'); gv.addColorStop(0.5, '#FDBA74'); gv.addColorStop(1, '#F97316');
        ctx.fillStyle = gv; ctx.beginPath(); ctx.moveTo(x - 19, y - 26); ctx.quadraticCurveTo(x, y - 40, x + 19, y - 26); ctx.lineTo(x + 18, y - 23); ctx.quadraticCurveTo(x, y - 33, x - 18, y - 23); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 0.8; [-10, 0, 10].forEach(function (d) { ctx.beginPath(); ctx.moveTo(x + d, y - 33 + Math.abs(d) * 0.3); ctx.lineTo(x + d, y - 27 + Math.abs(d) * 0.25); ctx.stroke(); });
        ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x, y + 2); ctx.moveTo(x, y + 2); ctx.lineTo(x - 2.5, y + 9); ctx.moveTo(x, y + 2); ctx.lineTo(x + 2.5, y + 9); ctx.moveTo(x, y - 4); ctx.lineTo(x - 3, y - 9); ctx.moveTo(x, y - 4); ctx.lineTo(x + 3, y - 9); ctx.stroke();
        ctx.fillStyle = '#ffe3c8'; ctx.beginPath(); ctx.arc(x, y - 9, 2.8, 0, 2 * Math.PI); ctx.fill();
      } else {
        ctx.strokeStyle = col; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x + 6, y); ctx.moveTo(x - 3, y); ctx.lineTo(x - 8, y - 6); ctx.moveTo(x + 2, y); ctx.lineTo(x + 7, y - 6); ctx.moveTo(x - 7, y); ctx.lineTo(x - 12, y - 4); ctx.moveTo(x + 6, y); ctx.lineTo(x + 11, y - 5); ctx.stroke();
        ctx.fillStyle = '#ffe3c8'; ctx.beginPath(); ctx.arc(x + 9, y - 1, 2.8, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.restore();
    }
    function nuage(ctx, x, y) {
      var g = ctx.createLinearGradient(0, y - 14, 0, y + 9); g.addColorStop(0, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(226,232,240,0.3)'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(x, y, 30, 9, 0, 0, 2 * Math.PI); ctx.ellipse(x - 10, y - 5, 14, 9, 0, 0, 2 * Math.PI); ctx.ellipse(x + 10, y - 7, 16, 11, 0, 0, 2 * Math.PI); ctx.fill();
    }
    function drawP(o, q) {
      var t = q.t, run = q.run, ouvert = q.ouvert, zp = q.zp, zc = q.zc, vp = q.vp;
      var ctx = o.ctx, W = o.W, H = o.H, gap = 12, pw = (W - gap) / 2; ctx.clearRect(0, 0, W, H);
      [0, 1].forEach(function (k) {
        var x0 = k * (pw + gap); ctx.save(); rr(ctx, x0, 0, pw, H, 10); ctx.clip();
        var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#15356b'); g.addColorStop(0.55, '#24549a'); g.addColorStop(1, '#3f78bd'); ctx.fillStyle = g; ctx.fillRect(x0, 0, pw, H);
        var cxp = x0 + pw * 0.4, cxc = x0 + pw * 0.62;
        if (k === 0) {   /* référentiel terrestre : fenêtre fixe de 3050 m à 2300 m */
          var Y = function (z) { return 30 + (3050 - z) / 750 * (H - 60); };
          NUAGES.forEach(function (n) { nuage(ctx, x0 + n[0] * pw, Y(n[1])); });
          ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(x0 + pw - 4, 0, 1.5, H); for (var z = 3000; z >= 2300; z -= 250) { var yy = Y(z); ctx.fillRect(x0 + pw - 10, yy, 8, 1.5); pill(ctx, z + ' m', x0 + pw - 13, yy, { size: 10, col: '#0C4A6E', align: 'right', bg: 'rgba(8,12,34,.55)' }); }
          perso(ctx, cxp, Y(zp), '#ffb27a', ouvert >= 0); perso(ctx, cxc, Y(zc), '#d3a6ff', false);
          if (t > 0) { vec(ctx, cxp - 20, Y(zp) - 4, cxp - 20, Y(zp) - 4 + vp * 1.1, ORANGE, 2.2, 9); vec(ctx, cxc + 20, Y(zc) - 4, cxc + 20, Y(zc) - 4 + VC * 1.1, ORANGE, 2.2, 9); }
          pill(ctx, q.noms ? 'référentiel terrestre' : 'référentiel ?', x0 + 6, 14, { size: W < 520 ? 10.5 : 11.5, col: NAVY, align: 'left', stroke: GRID2 });
        } else {   /* référentiel du caméraman : l'image qu'il filme ; on ne le voit pas, et le parachutiste, tout proche, paraît grand */
          var Yc = function (z) { return H * 0.6 + (zc - z) * 1.3; }, gx = x0 + pw * 0.5;
          NUAGES.forEach(function (n) { var y = H * 0.55 + (zc - n[1]) * 0.9; if (y > -20 && y < H + 20) { nuage(ctx, x0 + n[0] * pw, y); } });
          var yp = Yc(zp);
          ctx.save(); ctx.translate(gx, yp); ctx.scale(2.2, 2.2); perso(ctx, 0, 0, '#ffb27a', ouvert >= 0); ctx.restore();
          var vr = VC - vp; if (vr > 0.5) { vec(ctx, gx - 42, yp - 10, gx - 42, yp - 10 - vr * 1.6, ORANGE, 2.6, 11); }
          else if (t > 0) { pill(ctx, 'immobile sur l\u2019image', gx, yp + 30, { size: 10.5, col: '#ffb27a' }); }
          ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2.5; var m = 12, l = 18;   /* coins du viseur */
          [[x0 + m, m + 22, 1, 1], [x0 + pw - m, m + 22, -1, 1], [x0 + m, H - m, 1, -1], [x0 + pw - m, H - m, -1, -1]].forEach(function (c) { ctx.beginPath(); ctx.moveTo(c[0], c[1] + c[3] * l); ctx.lineTo(c[0], c[1]); ctx.lineTo(c[0] + c[2] * l, c[1]); ctx.stroke(); });
          if (run) { pill(ctx, '\u25CF REC', x0 + pw - 14, 44, { size: 10.5, col: '#DC2626', align: 'right', bg: 'rgba(15,23,42,0.65)' }); }
          pill(ctx, q.noms ? 'référentiel du caméraman' : 'référentiel ?', x0 + 6, 14, { size: W < 520 ? 10.5 : 11.5, col: NAVY, align: 'left', stroke: GRID2 });
        }
        ctx.restore();
      });
    }

  /* ---- bateau et radeau ---- */
    var U = 3, WB = 12, DTB = 0.05, T0B = -0.1;   /* le bateau arrive de l'amont : 6 min avant le premier croisement */
    function xb(t) { return t <= 0.5 ? (WB + U) * t : (WB + U) * 0.5 - (WB - U) * (t - 0.5); }   /* vers l'aval, puis demi-tour */
    function hm(t) { var m = Math.round(t * 60); return Math.floor(m / 60) + '\u00A0h\u00A0' + String(m % 60).padStart(2, '0'); }
    function bateau(t, o, X, ym, lane, ref) {   /* position à l'écran du bateau, avec un demi-tour en arc de cercle */
      var x = X(xb(t) - (ref === 'eau' ? U * t : 0)), y = ym - lane;
      if (t > 0.5 - DTB && t < 0.5 + DTB) { var f = Math.PI * (t - 0.5 + DTB) / (2 * DTB); y = ym - lane * Math.cos(f); x += lane * 1.1 * Math.sin(f); }
      else if (t >= 0.5 + DTB) { y = ym + lane; }
      return [x, y];
    }
    function drawR(o, q) {
      var t = q.t, run = q.run, ref = q.ref;
      var ctx = o.ctx, W = o.W, H = o.H, off = ref === 'eau' ? U * t : 0, ox = ref === 'eau' ? 3.7 : 2, kx = (W - 40) / 11.5, XB = function (x) { return 20 + (x + ox) * kx; }, X = function (x) { return 20 + (x - off + ox) * kx; };
      var y0 = H * 0.24, y1 = H * 0.8, ym = (y0 + y1) / 2 - 4, lane = (y1 - y0) * 0.16;
      ctx.clearRect(0, 0, W, H);
      var gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1d5a40'); gr.addColorStop(1, '#174633'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      var eau = ctx.createLinearGradient(0, y0, 0, y1); eau.addColorStop(0, '#2f7fc0'); eau.addColorStop(0.5, '#1f62a3'); eau.addColorStop(1, '#2f7fc0'); ctx.fillStyle = eau;
      ctx.beginPath(); ctx.moveTo(0, y0); for (var xx = 0; xx <= W; xx += 10) { ctx.lineTo(xx, y0 + 2.5 * Math.sin((xx + off * kx) / 23)); } for (xx = W; xx >= 0; xx -= 10) { ctx.lineTo(xx, y1 + 2.5 * Math.sin((xx + off * kx) / 19 + 1)); } ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.3;
      for (var k = -20; k < 30; k++) { var xw = X(k * 0.55 + U * t * 1.0), yy = y0 + 14 + ((k * 7) % 6 + 6) % 6 * (y1 - y0 - 28) / 5; if (xw > -20 && xw < W + 20) { ctx.beginPath(); ctx.moveTo(xw, yy); ctx.quadraticCurveTo(xw + 7, yy - 3, xw + 14, yy); ctx.stroke(); } }
      for (var a = -10; a <= 14; a += 0.8) {   /* arbres et roseaux sur les berges */
        var xa = X(a); if (xa < -20 || xa > W + 20) { continue; }
        var top = y0 - 16 - ((a * 10) % 3 + 3) % 3 * 3; ctx.fillStyle = '#2f9e57'; ctx.beginPath(); ctx.arc(xa, top, 9, 0, 2 * Math.PI); ctx.arc(xa + 7, top + 4, 7, 0, 2 * Math.PI); ctx.fill();
        ctx.fillStyle = '#2a8a4c'; ctx.beginPath(); ctx.arc(xa + 0.4 * kx, y1 + 13, 6, 0, 2 * Math.PI); ctx.fill();
      }
      for (var km = -3; km <= 13; km++) { var xk = X(km); if (xk < 18 || xk > W - 18) { continue; } ctx.fillStyle = 'rgba(8,12,34,.75)'; rr(ctx, xk - 15, y1 + 25, 30, 15, 4); ctx.fill(); txt(ctx, km + '\u00A0km', xk, y1 + 32.5, { size: 10, col: SLATE }); }
      [[0, '1er croisement'], [3, '2e croisement']].forEach(function (m) { var xm = X(m[0]); ctx.save(); ctx.setLineDash([3, 4]); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.moveTo(xm, y0 + 4); ctx.lineTo(xm, y1 - 4); ctx.stroke(); ctx.restore(); pill(ctx, m[1], xm, y0 + 12, { size: 10, col: SLATE, bg: 'rgba(8,12,34,.6)' }); });
      if (t > T0B) {   /* trajectoire du bateau dans le référentiel choisi */
        ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 2.2; ctx.setLineDash([7, 5]); ctx.beginPath();
        for (var i = 0; i <= 220; i++) { var ti = Math.min(t, T0B + i / 200), p = bateau(ti, o, XB, ym, lane, ref); if (i) { ctx.lineTo(p[0], p[1]); } else { ctx.moveTo(p[0], p[1]); } if (ti >= t) { break; } }
        ctx.stroke(); ctx.restore();
      }
      var xR = X(U * t), yR = ym + lane * 0.1;   /* radeau */
      ctx.fillStyle = '#A16207'; rr(ctx, xR - 13, yR - 9, 26, 18, 3); ctx.fill(); ctx.strokeStyle = '#713F12'; ctx.lineWidth = 1; for (var pl = -9; pl <= 9; pl += 4.5) { ctx.beginPath(); ctx.moveTo(xR + pl, yR - 9); ctx.lineTo(xR + pl, yR + 9); ctx.stroke(); }
      ctx.strokeStyle = '#1E293B'; ctx.beginPath(); ctx.moveTo(xR, yR); ctx.lineTo(xR, yR - 20); ctx.stroke(); ctx.fillStyle = '#E11D48'; ctx.beginPath(); ctx.moveTo(xR, yR - 20); ctx.lineTo(xR + 10, yR - 16); ctx.lineTo(xR, yR - 12); ctx.fill();
      var pb = bateau(t, o, XB, ym, lane, ref), pb2 = bateau(Math.min(1, t + 0.004), o, XB, ym, lane, ref), pb0 = bateau(Math.max(T0B, t - 0.004), o, XB, ym, lane, ref);
      var ang = Math.atan2(pb2[1] - pb0[1], pb2[0] - pb0[0]); if (t <= T0B) { ang = 0; }
      ctx.save(); ctx.translate(pb[0], pb[1]); ctx.rotate(ang);
      if (run) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-34, -9); ctx.moveTo(-12, 0); ctx.lineTo(-34, 9); ctx.stroke(); }
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1E3A8A'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(17, 0); ctx.quadraticCurveTo(8, -8, -12, -7); ctx.lineTo(-12, 7); ctx.quadraticCurveTo(8, 8, 17, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1D4ED8'; rr(ctx, -6, -4, 9, 8, 2); ctx.fill(); ctx.restore();
      vec(ctx, W - 92, y1 - 12, W - 30, y1 - 12, '#cfeaff', 1.8, 8); txt(ctx, 'courant', W - 61, y1 - 22, { size: 10.5, col: '#cfeaff' });
      pill(ctx, 't = ' + hm(Math.max(0, t)), 10, 14, { size: 12, col: NAVY, align: 'left', stroke: GRID2 });
      pill(ctx, ref === 'eau' ? 'référentiel de l\u2019eau (radeau immobile)' : 'référentiel terrestre (berges immobiles)', W - 10, 14, { size: W < 520 ? 10 : 11.5, col: NAVY, align: 'right', stroke: GRID2 });
    }

  /* ---- marteau ---- */
    var TT = 4;
    var FIT = {};
    function cadre(o, mode) {   /* mise à l'échelle pour que tout le mouvement (marteau compris) tienne dans le cadre */
      var key = mode + o.W + 'x' + o.H; if (FIT.key === key) { return FIT; }
      var mnx = 1e9, mny = 1e9, mxx = -1e9, mxy = -1e9, l = L0(o);
      for (var i = 0; i <= 160; i++) { var st = etat0(TT * i / 160, o, mode), c = Math.cos(st[2]), s = Math.sin(st[2]);
        [[-0.45, 0], [0.64, -0.2], [0.64, 0.2], [0.5, -0.2], [0.5, 0.2]].forEach(function (p) { var x = st[0] + (p[0] - 0.3) * l * c - p[1] * l * s, y = st[1] + (p[0] - 0.3) * l * s + p[1] * l * c; mnx = Math.min(mnx, x); mxx = Math.max(mxx, x); mny = Math.min(mny, y); mxy = Math.max(mxy, y); }); }
      var f = Math.min(1, (o.W - 30) / (mxx - mnx), (o.H - 30) / (mxy - mny));
      FIT = { key: key, f: f, bx: (mnx + mxx) / 2, by: (mny + mxy) / 2 }; return FIT;
    }
    function etat(t, o, mode) { var st = etat0(t, o, mode), F = cadre(o, mode); return [o.W / 2 + (st[0] - F.bx) * F.f, o.H / 2 + (st[1] - F.by) * F.f, st[2]]; }
    function etat0(t, o, mode) {   /* position du centre de masse et angle du marteau à l'instant t (avant mise à l'échelle) */
      var W = o.W, H = o.H, u = t / TT;
      if (mode === 'trans') { return [W * 0.22 + u * W * 0.5, H * 0.68 - u * H * 0.32, -0.35]; }
      if (mode === 'curv') { return [W * 0.2 + u * W * 0.6, H * 0.5 - H * 0.2 * Math.sin(2 * Math.PI * u) - H * 0.12 * (u - 0.5), -1.25]; }
      if (mode === 'circ') { var a = Math.PI / 2 - 2 * Math.PI * u; return [W / 2 + H * 0.3 * Math.cos(a), H * 0.5 + H * 0.3 * Math.sin(a), 0]; }
      if (mode === 'rot') { var th = -2 * Math.PI * u * 0.92, d = 0.72 * L0(o); return [W / 2 + d * Math.cos(th), H * 0.5 + d * Math.sin(th), th]; }
      return [W / 2, H / 2, 0];
    }
    function L0(o) { return Math.min(o.W, o.H) * 0.42; }
    function L(o, mode) { return L0(o) * cadre(o, mode).f; }
    function pt(st, p, l) { var c = Math.cos(st[2]), s = Math.sin(st[2]); return [st[0] + (p[0] - 0.3) * l * c - p[1] * l * s, st[1] + (p[0] - 0.3) * l * s + p[1] * l * c]; }
    function marteau(ctx, st, l, alpha) {
      ctx.save(); ctx.globalAlpha = alpha; ctx.translate(st[0], st[1]); ctx.rotate(st[2]); ctx.translate(-0.3 * l, 0);
      ctx.fillStyle = '#D6B38A'; ctx.strokeStyle = '#92673A'; ctx.lineWidth = 1; rr(ctx, -0.45 * l, -0.035 * l, 1.03 * l, 0.07 * l, 0.03 * l); ctx.fill(); ctx.stroke();
      var g = ctx.createLinearGradient(0, -0.2 * l, 0, 0.2 * l); g.addColorStop(0, '#CBD5E1'); g.addColorStop(1, '#64748B'); ctx.fillStyle = g; ctx.strokeStyle = '#475569';
      rr(ctx, 0.5 * l, -0.19 * l, 0.14 * l, 0.38 * l, 0.03 * l); ctx.fill(); ctx.stroke(); ctx.restore();
    }

  /* ---- règle graduée ---- */
    function regle(ctx, x, y, th, lcm, u, al) {   /* règle graduée, zéro en (x, y), le long de l'angle th */
      ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(th);
      ctx.fillStyle = 'rgba(224,242,254,0.88)'; ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 1; rr(ctx, -0.5 * u, 0, (lcm + 1) * u, 1.25 * u, 4); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#0C4A6E'; ctx.fillStyle = '#0C4A6E';
      for (var mm = 0; mm <= lcm * 10; mm++) { var xx = mm / 10 * u, h = mm % 10 === 0 ? 0.42 * u : (mm % 5 === 0 ? 0.28 * u : 0.17 * u); ctx.lineWidth = mm % 10 ? 0.6 : 1; ctx.beginPath(); ctx.moveTo(xx, 0); ctx.lineTo(xx, h); ctx.stroke(); if (mm % 10 === 0) { ctx.font = Math.max(8, u * 0.32) + 'px ' + FONT; ctx.textAlign = 'center'; ctx.fillText(String(mm / 10), xx, 0.78 * u); } }
      ctx.restore();
    }

  /* ---- trajectoire de M ---- */
    function rM(t, o) { var s = o.W / 760; return [o.W * 0.1 + s * (60 * t - 62 * Math.sin(1.2 * t)), o.H * 0.55 + s * (-62 + 62 * Math.cos(1.2 * t)) * 1.0 + s * 30 * Math.sin(0.4 * t)]; }
    function drM(t, o) { var s = o.W / 760; return [s * (60 - 74.4 * Math.cos(1.2 * t)), s * (-74.4 * Math.sin(1.2 * t) + 12 * Math.cos(0.4 * t))]; }

  /* ---- chronophotographies ---- */
  var NPOS = { ru: 9, ra: 9, rr: 9, cu: 12, pa: 10 };
  function posCont(mode, u, W, H) {   /* position (px) au « temps » u, compté en nombre d'intervalles \u0394t ; la balle continue après la dernière photo */
    var N = NPOS[mode], sol = H * 0.55;
    if (mode === 'ru') { return [W * 0.08 + u * W * 0.1, sol]; }
    if (mode === 'ra') { return [W * 0.06 + W * (0.025 * u + 0.0095 * u * u), sol]; }
    if (mode === 'rr') {   /* ralentit, puis s'arrête */
      var fin = W * 0.06 + W * (0.025 * 8 + 0.0095 * 64), j = N - 1 - u;
      if (j >= 0) { return [fin - W * (0.025 * j + 0.0095 * j * j), sol]; }
      var e = Math.min(-j, 0.025 / 0.019); return [fin + W * (0.025 * e - 0.0095 * e * e), sol];
    }
    if (mode === 'cu') { var R = Math.min(W, H) * 0.34, a = -Math.PI / 2 + 2 * Math.PI * u / N; return [W / 2 + R * Math.cos(a), H / 2 + R * Math.sin(a)]; }
    var s = u / (N - 1), gy = H * 0.86;   /* ballon lancé, puis petits rebonds */
    if (s <= 1) { return [W * 0.08 + s * W * 0.84, gy - H * 0.7 * 4 * s * (1 - s)]; }
    var r = s - 1, b = 0.32; var x = W * 0.92 + r * W * 0.84 * 0.6, y = r < b ? gy - H * 0.7 * 0.18 * 4 * (r / b) * (1 - r / b) : gy;
    return [x, y];
  }
  function positions(mode, W, H) { var P = []; for (var i = 0; i < NPOS[mode]; i++) { P.push(posCont(mode, i, W, H)); } return P; }

  /* ---- campagne, remorque, pick-up ---- */
  function decorCampagne(ctx, W, H, sol, sx, cam, k, nuages) {   /* ciel, nuages, champ et arbres (sx : abscisse à l'écran d'une position en m) */
    var g = ctx.createLinearGradient(0, 0, 0, sol); g.addColorStop(0, '#12305f'); g.addColorStop(1, '#4274ad'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, sol);
    nuages.forEach(function (n) { var x = ((sx(n[0]) - sx(0)) * 0.25 + n[0] * k) % (W + 200); x = (x + W + 200) % (W + 200) - 100; ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); ctx.ellipse(x, n[1] * H, 34, 11, 0, 0, 2 * Math.PI); ctx.ellipse(x + 18, n[1] * H - 7, 18, 10, 0, 0, 2 * Math.PI); ctx.fill(); });
    ctx.fillStyle = '#2b6a4d'; ctx.beginPath(); ctx.moveTo(0, sol); for (var x = 0; x <= W; x += 20) { ctx.lineTo(x, sol - 14 - 8 * Math.sin((x - (sx(0) * 0.5)) / 90)); } ctx.lineTo(W, sol); ctx.fill();
    for (var a = Math.floor((cam - 40) / 8) * 8; a < cam + W / k + 40; a += 8) { var xa = sx(a); if (xa > -30 && xa < W + 30) { ctx.fillStyle = '#6b4226'; ctx.fillRect(xa - 2, sol - 30, 4, 30); ctx.fillStyle = '#2f9e57'; ctx.beginPath(); ctx.arc(xa, sol - 38, 14, 0, 2 * Math.PI); ctx.arc(xa - 9, sol - 30, 9, 0, 2 * Math.PI); ctx.arc(xa + 9, sol - 30, 9, 0, 2 * Math.PI); ctx.fill(); } }
    var gs = ctx.createLinearGradient(0, sol, 0, H); gs.addColorStop(0, '#7a6847'); gs.addColorStop(1, '#57492f'); ctx.fillStyle = gs; ctx.fillRect(0, sol, W, H - sol);
    ctx.fillStyle = 'rgba(30,22,10,0.45)'; for (var p = Math.floor((cam - 20) / 2.5) * 2.5; p < cam + W / k + 20; p += 2.5) { var xp = sx(p); if (xp > -20 && xp < W + 20) { ctx.fillRect(xp, sol + 9, 16, 2.5); } }
  }
    var GR = 10, HM = 1.6, V0 = 8, LTR = 1.9, NU = [[3, 0.12], [14, 0.22], [27, 0.1], [40, 0.18]];
    function drawT(o, S, trace, ref, camSol) {
      var ctx = o.ctx, W = o.W, H = o.H, k = H / 9.5, sol = H - 34, cam = ref === 'tracteur' ? S.X : camSol, cx = W * (ref === 'tracteur' ? 0.36 : 0.1);   /* référentiel sol : caméra fixe, le tracteur finit par sortir à droite */
      function sx(x) { return cx + (x - cam) * k; }
      function sy(h) { return sol - h * k; }
      ctx.clearRect(0, 0, W, H); decorCampagne(ctx, W, H, sol, sx, cam, k, NU);
      var xt = sx(S.X), yM = sy(HM);
      ctx.fillStyle = 'rgba(15,23,42,0.18)'; ctx.beginPath(); ctx.ellipse(xt + 2.5 * k, sol + 3, 5.6 * k, 0.17 * k, 0, 0, 2 * Math.PI); ctx.fill();
      var gp = ctx.createLinearGradient(0, sy(1.05), 0, sy(0.75)); gp.addColorStop(0, '#78716C'); gp.addColorStop(1, '#44403C'); ctx.fillStyle = gp; rr(ctx, xt - 2.3 * k, sy(1.05), 4.6 * k, 0.3 * k, 3); ctx.fill();
      [-1.5, 1.5].forEach(function (d) { ctx.fillStyle = '#1F2937'; ctx.beginPath(); ctx.arc(xt + d * k, sol - 0.38 * k, 0.38 * k, 0, 2 * Math.PI); ctx.fill(); ctx.fillStyle = '#9CA3AF'; ctx.beginPath(); ctx.arc(xt + d * k, sol - 0.38 * k, 0.15 * k, 0, 2 * Math.PI); ctx.fill(); });
      ctx.strokeStyle = '#aab4cf'; ctx.lineWidth = 3; [-LTR, LTR].forEach(function (d) { ctx.beginPath(); ctx.moveTo(xt + d * k, sy(1.05)); ctx.lineTo(xt + d * k, yM); ctx.stroke(); });
      var enf = S.etat === 'air' && S.vy > 0 && S.by - HM < 0.3 && Math.abs(S.bx - S.X) < LTR ? (0.3 - (S.by - HM)) * 0.5 : 0;
      ctx.strokeStyle = '#e8eeff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xt - LTR * k, yM); ctx.quadraticCurveTo(Math.max(xt - LTR * k, Math.min(xt + LTR * k, sx(S.bx))), yM + enf * k * 2, xt + LTR * k, yM); ctx.stroke();
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1; for (var sp = -1.7; sp <= 1.71; sp += 0.34) { ctx.beginPath(); ctx.moveTo(xt + sp * k, yM + 1); ctx.lineTo(xt + sp * k, yM + 0.12 * k); ctx.stroke(); }
      var tx = xt + 4.6 * k;   /* tracteur, attelé par une longue barre */
      ctx.strokeStyle = '#aab4cf'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(xt + 2.3 * k, sy(0.9)); ctx.lineTo(tx + 0.1 * k, sy(0.9)); ctx.stroke();
      var gt = ctx.createLinearGradient(0, sy(2.9), 0, sy(0.7)); gt.addColorStop(0, '#22C55E'); gt.addColorStop(1, '#15803D'); ctx.fillStyle = gt;
      rr(ctx, tx, sy(1.75), 2.5 * k, 1.0 * k, 6); ctx.fill(); rr(ctx, tx + 0.15 * k, sy(2.95), 1.15 * k, 1.3 * k, 6); ctx.fill();
      ctx.fillStyle = '#E0F2FE'; rr(ctx, tx + 0.3 * k, sy(2.8), 0.85 * k, 0.65 * k, 3); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(tx + 0.35 * k, sy(2.75), 0.15 * k, 0.5 * k);
      ctx.fillStyle = '#334155'; ctx.fillRect(tx + 2.0 * k, sy(2.5), 0.13 * k, 0.75 * k); ctx.fillStyle = '#FBBF24'; ctx.fillRect(tx + 2.38 * k, sy(1.55), 0.12 * k, 0.2 * k);
      [[tx + 0.65 * k, 0.78 * k], [tx + 2.1 * k, 0.46 * k]].forEach(function (wl) { ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(wl[0], sol - wl[1], wl[1], 0, 2 * Math.PI); ctx.fill(); ctx.fillStyle = '#DC2626'; ctx.beginPath(); ctx.arc(wl[0], sol - wl[1], wl[1] * 0.55, 0, 2 * Math.PI); ctx.fill(); ctx.fillStyle = '#FCA5A5'; ctx.beginPath(); ctx.arc(wl[0], sol - wl[1], wl[1] * 0.18, 0, 2 * Math.PI); ctx.fill(); });
      ctx.save(); ctx.strokeStyle = TRAJ; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.setLineDash([0.1, 6]); ctx.beginPath();   /* trajectoire en pointillés */
      trace.forEach(function (q, i) { var xq = ref === 'tracteur' ? sx(q[0] - q[2] + S.X) : sx(q[0]), yq = sy(q[1]) - 0.25 * k; if (i) { ctx.lineTo(xq, yq); } else { ctx.moveTo(xq, yq); } }); ctx.stroke(); ctx.restore();
      var rb = 0.25 * k, bxs = sx(S.bx), bys = sy(S.by) - rb;
      ctx.fillStyle = 'rgba(15,23,42,0.2)'; ctx.beginPath(); ctx.ellipse(bxs, (Math.abs(S.bx - S.X) < LTR && S.by >= HM - 0.1 ? yM : sol) + 2, rb, rb * 0.3, 0, 0, 2 * Math.PI); ctx.fill();
      var gb = ctx.createRadialGradient(bxs - rb * 0.35, bys - rb * 0.35, rb * 0.1, bxs, bys, rb); gb.addColorStop(0, '#FDBA74'); gb.addColorStop(1, '#EA580C'); ctx.fillStyle = gb; ctx.beginPath(); ctx.arc(bxs, bys, rb, 0, 2 * Math.PI); ctx.fill();
      var vx = S.u - (ref === 'tracteur' ? S.V : 0), vyy = S.etat === 'air' ? S.vy : 0, f = 9, x0 = bxs, y0 = bys;
      if (Math.hypot(vx, vyy) > 0.15) { vec(ctx, x0, y0, x0 + vx * f, y0 - vyy * f, ORANGE, 2.8, 12); }
      if (S.etat === 'air') { ctx.save(); ctx.setLineDash([4, 3]); if (Math.abs(vx) > 0.05) { vec(ctx, x0, y0, x0 + vx * f, y0, '#ffe98a', 1.4, 8); } if (Math.abs(vyy) > 0.05) { vec(ctx, x0, y0, x0, y0 - vyy * f, '#ffe98a', 1.4, 8); } ctx.restore(); }
      pill(ctx, 'référentiel ' + (ref === 'sol' ? 'terrestre' : 'du tracteur'), 10, 16, { size: 12, col: NAVY, align: 'left', stroke: GRID2 });
    }
    var V = 13.9, GP = 9.8, RAL = 0.28, LC = 3.2, AX = 1.75, BACK = 5.0, tir = 0.6, NUP = [[2, 0.12], [16, 0.2], [30, 0.1]];
    var tsort = tir + (LC - 0.2) / V;   /* le ballon parcourt tout le canon à 50 km/h par rapport au pick-up */
    function xp(t) { return 0.86 + V * t; }   /* avant du pick-up (m), référentiel terrestre : le ballon sort au milieu de la scène */
    function fond(t) { return xp(t) - 1.0; }   /* fond du canon (côté cabine) */
    function ballon(t) {   /* position du centre du ballon (m) dans le référentiel terrestre */
      var xb = fond(tir) - 0.2;
      if (t < tir) { return [fond(t) - 0.2, AX]; }
      if (t < tsort) { return [xb, AX]; }   /* dans le canon : immobile par rapport au sol, c'est le canon qui glisse ! */
      var tt = t - tsort, h0 = AX, tc = Math.sqrt(2 * (h0 - 0.22) / GP);
      if (tt < tc) { return [xb, h0 - 0.5 * GP * tt * tt]; }
      tt -= tc; var v = GP * tc * 0.6;
      while (v > 0.4) { var d = 2 * v / GP; if (tt < d) { return [xb, 0.22 + v * tt - 0.5 * GP * tt * tt]; } tt -= d; v *= 0.6; }
      return [xb, 0.22];
    }
    function drawK(o, t, ref) {
      var ctx = o.ctx, W = o.W, H = o.H, k = W / 22, sol = H - 40, cam = ref === 'pickup' ? xp(t) - 17 : -4;
      function sx(x) { return (x - cam) * k; }
      function sy(h) { return sol - h * k; }
      ctx.clearRect(0, 0, W, H); decorCampagne(ctx, W, H, sol, sx, cam, k, NUP);
      var gr = ctx.createLinearGradient(0, sol, 0, sol + 16); gr.addColorStop(0, '#4B5563'); gr.addColorStop(1, '#374151'); ctx.fillStyle = gr; ctx.fillRect(0, sol, W, 16);
      ctx.fillStyle = '#F8FAFC'; for (var r = Math.floor(cam / 4) * 4; r < cam + W / k + 4; r += 4) { ctx.fillRect(sx(r), sol + 7, 1.6 * k, 2); }
      if (t >= tir) {   /* trajectoire du ballon, en pointillés */
        ctx.save(); ctx.strokeStyle = TRAJ; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.setLineDash([0.1, 6]); ctx.beginPath();
        for (var i = 0; i <= 260; i++) { var ti = Math.min(t, tir + i / 100), b = ballon(ti), x = ref === 'sol' ? sx(b[0]) : sx(b[0] - xp(ti) + xp(t)); if (i) { ctx.lineTo(x, sy(b[1])); } else { ctx.moveTo(x, sy(b[1])); } if (ti >= t) { break; } }
        ctx.stroke(); ctx.restore();
      }
      var xf = sx(xp(t));   /* pick-up */
      ctx.fillStyle = 'rgba(15,23,42,0.22)'; ctx.beginPath(); ctx.ellipse(xf - 2.6 * k, sol + 2, 3.0 * k, 0.15 * k, 0, 0, 2 * Math.PI); ctx.fill();
      var gc = ctx.createLinearGradient(0, sy(2.2), 0, sy(0.4)); gc.addColorStop(0, '#3B82F6'); gc.addColorStop(1, '#1D4ED8'); ctx.fillStyle = gc;
      rr(ctx, xf - BACK * k, sy(1.25), BACK * k, 0.85 * k, 6); ctx.fill();
      ctx.beginPath(); ctx.moveTo(xf - 2.2 * k, sy(1.2)); ctx.lineTo(xf - 2.0 * k, sy(2.1)); ctx.lineTo(xf - 0.9 * k, sy(2.1)); ctx.lineTo(xf - 0.25 * k, sy(1.3)); ctx.lineTo(xf, sy(1.2)); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#DBEAFE'; ctx.beginPath(); ctx.moveTo(xf - 1.85 * k, sy(1.35)); ctx.lineTo(xf - 1.75 * k, sy(1.95)); ctx.lineTo(xf - 1.0 * k, sy(1.95)); ctx.lineTo(xf - 0.5 * k, sy(1.35)); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FDE68A'; ctx.fillRect(xf - 0.12 * k, sy(1.0), 0.12 * k, 0.15 * k); ctx.fillStyle = '#F87171'; ctx.fillRect(xf - BACK * k, sy(1.05), 0.1 * k, 0.18 * k);
      [xf - 4.1 * k, xf - 1.0 * k].forEach(function (wx) { ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(wx, sol - 0.42 * k, 0.42 * k, 0, 2 * Math.PI); ctx.fill(); ctx.fillStyle = '#CBD5E1'; ctx.beginPath(); ctx.arc(wx, sol - 0.42 * k, 0.2 * k, 0, 2 * Math.PI); ctx.fill(); });
      var cxR = xf - 1.0 * k, cxL = cxR - LC * k, ry = sy(AX), rc = 0.32 * k;   /* canon horizontal, embouchure vers l'arrière */
      ctx.fillStyle = '#475569'; ctx.fillRect(cxL + 0.9 * k, sy(1.25) - 0.02 * k, 0.25 * k, (sy(1.25) - ry) * -1 + 0.02 * k); ctx.fillRect(cxR - 0.6 * k, ry, 0.25 * k, sy(1.25) - ry);
      var b = ballon(t), bx = ref === 'sol' ? sx(b[0]) : sx(b[0] - xp(t) + xp(t)), byy = sy(b[1]), rb = 0.24 * k;
      var gtb = ctx.createLinearGradient(0, ry - rc, 0, ry + rc); gtb.addColorStop(0, '#94A3B8'); gtb.addColorStop(0.45, '#E2E8F0'); gtb.addColorStop(1, '#64748B');
      ctx.fillStyle = gtb; rr(ctx, cxL, ry - rc, LC * k, 2 * rc, rc * 0.4); ctx.fill();
      ctx.fillStyle = 'rgba(15,23,42,0.55)'; rr(ctx, cxL + 0.08 * k, ry - rc * 0.72, LC * k - 0.16 * k, 1.44 * rc, rc * 0.5); ctx.fill();   /* intérieur du tube, vu en coupe */
      var rbm = 0.24, xbRel = t < tir ? -1.2 : Math.max(-1.0 - LC, -1.2 - V * (t - tir)), xpRel = Math.max(-1.0 - LC + 0.12, xbRel + rbm);   /* positions le long du canon, par rapport à l'avant du pick-up (m) */
      var xPis = xf + xpRel * k;   /* paroi mobile (piston) : elle pousse le ballon à 50 km/h, puis s'arrête près de l'embouchure */
      ctx.fillStyle = '#CBD5E1'; ctx.fillRect(xPis, ry - 0.05 * k, cxR - xPis, 0.1 * k);
      var gpi = ctx.createLinearGradient(xPis, 0, xPis + 0.14 * k, 0); gpi.addColorStop(0, '#F59E0B'); gpi.addColorStop(1, '#FCD34D'); ctx.fillStyle = gpi; rr(ctx, xPis, ry - rc * 0.7, 0.14 * k, 1.4 * rc, 2); ctx.fill();
      if (t < tsort) { ballDraw(bx, byy, rb); }
      ctx.fillStyle = '#334155'; rr(ctx, cxL - 0.12 * k, ry - rc * 1.15, 0.22 * k, 2.3 * rc, 3); ctx.fill(); rr(ctx, cxR - 0.1 * k, ry - rc * 1.1, 0.2 * k, 2.2 * rc, 3); ctx.fill();
      if (t >= tsort) { ballDraw(bx, byy, rb); }
      function ballDraw(x, y, r) { var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#CBD5E1'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(x, y, r * 0.35, 0, 2 * Math.PI); ctx.fill(); }
      var f = 0.13 * k, vp = ref === 'sol' ? V : 0, yv = sy(2.75);
      if (vp && xf - 3 * k < W - 10) { vec(ctx, xf - 3 * k, yv, xf - 3 * k + vp * f, yv, VERT, 2.6, 11); pill(ctx, 'pick-up\u00A0: 50 km/h', Math.max(70, Math.min(W - 70, xf - 3 * k + vp * f / 2)), yv - 0.55 * k, { size: 11, col: VERT_T, stroke: '#99F6E4' }); }
      else if (!vp) { pill(ctx, 'pick-up\u00A0: immobile', xf - 3 * k, yv, { size: 11, col: VERT_T, stroke: '#99F6E4' }); }
      if (t >= tir) {
        var bb = ballon(t), b2 = ballon(t + 0.002), vbx = (b2[0] - bb[0]) / 0.002 - (ref === 'pickup' ? V : 0), vby = (b2[1] - bb[1]) / 0.002;
        if (Math.hypot(vbx, vby) > 0.3) { vec(ctx, bx, byy, bx + vbx * f, byy - vby * f, ORANGE, 2.8, 11); }
        if (ref === 'sol' && t < tsort + 0.25) { pill(ctx, 'ballon\u00A0: vitesse horizontale nulle', bx, byy - 1.2 * k, { size: 11, col: ORANGE_T, stroke: '#FDE68A' }); }
        if (ref === 'pickup' && t < tsort + 0.25) { pill(ctx, 'ballon\u00A0: 50 km/h vers l\u2019arrière', bx, byy - 1.2 * k, { size: 11, col: ORANGE_T, stroke: '#FDE68A' }); }
      }
      pill(ctx, 'référentiel ' + (ref === 'sol' ? 'terrestre' : 'du pick-up'), 10, 16, { size: 12, col: NAVY, align: 'left', stroke: GRID2 });
    }

  /* ================================================================= */
  /* Page de titre                                                         */
  /* ================================================================= */
  SonW.def('heromvt', {
    build: function (el, I) { var s = I.s; s.o = toile(el, 520, 250, 520); s.t0 = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, T = 4.2, D = 6; if (s.t0 == null) s.t0 = t; var q = (t - s.t0) % D, u = Math.min(1, q / T), al = 1 - lisse((q - 5.2) / .8), l = 92;
      function st(u) { return [62 + 396 * u, 196 - 4 * 142 * u * (1 - u), -.25 - 2 * Math.PI * 1.5 * u]; }
      ctx.clearRect(0, 0, 520, 250); ctx.save();
      for (var k = 0; k <= 9; k++) if (k / 9 <= u) marteau(ctx, st(k / 9), l, .2 * al);
      ctx.globalAlpha = al; ctx.strokeStyle = ROUGE; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath(); for (k = 0; k <= 60 * u; k++) { var p = st(k / 60); ctx.lineTo(p[0], p[1]); } ctx.stroke(); ctx.setLineDash([]);
      for (k = 0; k <= 9; k++) if (k / 9 <= u) { p = st(k / 9); ctx.fillStyle = ROUGE; ctx.beginPath(); ctx.arc(p[0], p[1], 3.4, 0, 6.3); ctx.fill(); }
      p = st(u); if (u < 1) { marteau(ctx, p, l, al); vec(ctx, p[0], p[1], p[0] + 44, p[1] - 63 * (1 - 2 * u), ORANGE, 3.4, 13); ctx.fillStyle = ROUGE; ctx.beginPath(); ctx.arc(p[0], p[1], 4.5, 0, 6.3); ctx.fill(); }
      ctx.restore();
    }
  });

  /* ================================================================= */
  /* Assis dans le train                                                   */
  /* ================================================================= */
  SonW.def('vitre', {
    build: function (el, I) { var s = I.s; el.innerHTML = corps([btn('↺ Revoir', 'go', 'data-r="1"')]); s.o = toile($('.mw-cv', el), 800, 440, 620); s.t = 0; clics(el, function () { s.t = 0; }); },
    enter: function (el, I) { I.s.t = -4.5; I.s.tp = null; },                       // on laisse le temps de lire la première phrase
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx; s.t = Math.min(TF, s.t + horloge(s, t)); ctx.save(); rr(ctx, 0, 0, s.o.W, s.o.H, 16); ctx.clip(); drawF(s.o, s.t); ctx.restore();
      var q = s.t; message(el, s, q < 1 ? 'Assis dans un train, on regarde par la fenêtre : le train d’à côté est immobile…' : q < 5 ? 'Il glisse vers la gauche…' : q < 6.5 ? '… il s’arrête…' : q < TF ? '… et repart vers la droite.' : 'Le train d’à côté a glissé vers la gauche, s’est arrêté, puis est reparti vers la droite.');
    }
  });

  var SITU = [
    { pos: function (i) { return [0, -R[i]]; }, x: 'Le train rouge reste à quai. Le train bleu avance vers la droite, s’arrête, puis repart vers la gauche.' },
    { pos: function (i) { return [VO[i], VO[i] - R[i]]; }, x: 'Le train rouge part vers la gauche. Le train bleu part à son tour dans le même sens, le rattrape, puis le double.' },
    { pos: function (i) { return [VM[i] + R[i], VM[i]]; }, x: 'Le train bleu part vers la droite. Le train rouge part à son tour dans le même sens, le rattrape, puis le double.' }];
  var SPAN = 0; SITU.forEach(function (s) { var a = 1e9, b = -1e9; for (var i = 0; i < NS; i += 5) { var p = s.pos(i); a = Math.min(a, p[0], p[1]); b = Math.max(b, p[0], p[1]); } s.a = a; s.b = b + LT; SPAN = Math.max(SPAN, s.b - s.a); }); SPAN += 8;
  var REFT = { sol: 'le sol', bleu: 'le train bleu', rouge: 'le train rouge' };
  SonW.def('trains', {
    build: function (el, I) {
      var s = I.s, avec = s.avec = !!el.getAttribute('data-ref'); s.k = avec ? 2 : 0; s.t = 0; s.ref = 'sol';
      el.innerHTML = corps([avec ? '<span class="w-lab">observer depuis</span>' + Object.keys(REFT).map(function (k) { return btn(REFT[k], '', 'data-f="' + k + '"'); }).join('') + btn('↺ Revoir', 'go', 'data-r="1"') : '<span class="w-lab">situation</span>' + SITU.map(function (_, i) { return btn(i + 1, '', 'data-k="' + i + '"'); }).join('') + btn('↺ Revoir', 'go', 'data-r="1"')]);
      s.o = avec ? toile($('.mw-cv', el), 880, 330, 560) : toile($('.mw-cv', el), 860, 360, 640); choisir(el, 'data-k', 0); choisir(el, 'data-f', 'sol');
      clics(el, function (b, a) { if (a('data-k')) { s.k = +a('data-k'); choisir(el, 'data-k', s.k); s.t = 0; } else if (a('data-f')) { s.ref = a('data-f'); choisir(el, 'data-f', s.ref); s.t = 0; } else s.t = 0; });
    },
    enter: function (el, I) { I.s.t = 0; I.s.tp = null; },
    tick: function (el, I, t) {
      var s = I.s, avec = s.avec, dy = avec ? 80 : 0, o = s.o, ctx = o.ctx, W = o.W, H = o.H, S = SITU[s.k]; s.t = Math.min(TF, s.t + horloge(s, t));
      var i = idx(s.t), p = S.pos(i), q = S.pos(Math.min(NS - 1, i + 10)), p2 = i > NS - 12 ? S.pos(NS - 11) : p, v = [(q[0] - p2[0]) / .1, (q[1] - p2[1]) / .1], c = s.ref === 'bleu' ? p[1] : s.ref === 'rouge' ? p[0] : 0, vc = s.ref === 'bleu' ? v[1] : s.ref === 'rouge' ? v[0] : 0;
      ctx.clearRect(0, 0, W, H); ctx.save(); rr(ctx, 0, 0, W, H, 16); ctx.clip(); ctx.fillStyle = '#0f2a22'; ctx.fillRect(0, 0, W, H);
      // en haut : ce que l'on voit par la fenêtre du train bleu
      if (!avec) {
      ctx.fillStyle = '#0a1024'; ctx.fillRect(0, 0, W, 86);
      var ww = 210, wh = 66, wx = W / 2 - ww / 2 + 60, wy = 10; ctx.fillStyle = '#7c88a8'; rr(ctx, wx - 5, wy - 5, ww + 10, wh + 10, 13); ctx.fill(); ctx.save(); rr(ctx, wx, wy, ww, wh, 9); ctx.clip(); autreTrain(ctx, wx, wy, ww, wh, R[i]); ctx.restore();
      txt(ctx, 'par la fenêtre du train bleu :', wx - 16, wy + wh / 2, { size: 14, col: '#a9c8ff', align: 'right' });
      }
      // en bas : la scène vue de dessus
      var y1 = 146 - dy, y2 = 204 - dy, SP = avec ? S.b - S.a + 8 : SPAN, k = (W - 16) / SP, x0 = (s.ref === 'sol' ? (S.a + S.b) / 2 : LT / 2) - SP / 2 + c, X = function (x) { return 8 + (x - x0) * k; };
      for (var a = Math.floor(x0 / 12) * 12 - 12; a < x0 + SP + 24; a += 12) { [[a, 104 - dy], [a + 6, 254 - dy]].forEach(function (z) { ctx.fillStyle = '#2f9e57'; ctx.beginPath(); ctx.arc(X(z[0]), z[1], 7, 0, 6.3); ctx.arc(X(z[0]) + 6, z[1] + 3, 5, 0, 6.3); ctx.fill(); }); }
      [y1, y2].forEach(function (y) { ctx.fillStyle = '#2b2f3c'; ctx.fillRect(0, y - 12, W, 24); ctx.strokeStyle = '#6a7188'; ctx.lineWidth = 1; [-7, 7].forEach(function (d) { ctx.beginPath(); ctx.moveTo(0, y + d); ctx.lineTo(W, y + d); ctx.stroke(); }); });
      function tr(x, y, liv, moi) {
        for (var j = 0; j < 3; j++) { var xx = X(x + j * LW); ctx.fillStyle = '#F8FAFC'; rr(ctx, xx + .6, y - 9, LW * k - 1.2, 18, 4); ctx.fill(); ctx.fillStyle = liv.band; ctx.fillRect(xx + 2, y + 3, LW * k - 4, 4); ctx.fillStyle = liv.porte; ctx.fillRect(xx + k, y - 9, 1.6 * k, 18); ctx.fillRect(xx + 17.4 * k, y - 9, 1.6 * k, 18); }
        if (moi) { ctx.fillStyle = '#1D4ED8'; ctx.beginPath(); ctx.arc(X(x + LT / 2), y - 2, 4.2, 0, 6.3); ctx.fill(); }
      }
      tr(p[0], y1, LIV.autre, false); tr(p[1], y2, LIV.moi, true); txt(ctx, 'passager', clamp(X(p[1] + LT / 2), 40, W - 40), y2 + 22, { size: 13, col: '#a9c8ff' });
      [[v[0] - vc, y1 - 20, p[0]], [v[1] - vc, y2 - 20, p[1]]].forEach(function (z) { var xc = X(z[2] + LT / 2); if (Math.abs(z[0]) > 1.2) vec(ctx, xc - z[0] * 4, z[1], xc + z[0] * 4, z[1], ORANGE, 3, 11); });
      if (avec && s.ref !== 'sol') { var yi = s.ref === 'bleu' ? y2 : y1; txt(ctx, 'immobile', X(LT / 2 + c), yi - 20, { size: 14, col: '#4cf09a' }); }
      ctx.restore();
      message(el, s, s.ref === 'sol' ? (avec ? 'Référentiel <b>terrestre</b> : les arbres sont immobiles. Le train bleu part vers la droite, puis le train rouge le rattrape et le double.' : S.x + ' Par la fenêtre, <b>on voit toujours la même chose</b> !') : s.ref === 'bleu' ? 'Référentiel du <b style="color:#8fb8ff">train bleu</b> : le passager est immobile, ce sont les arbres et le train rouge qui bougent.' : 'Référentiel du <b style="color:#ff8596">train rouge</b> : c’est lui qui est immobile, les arbres et le train bleu bougent.');
    }
  });

  /* ================================================================= */
  /* Le parachutiste                                                       */
  /* ================================================================= */
  SonW.def('parach', {
    build: function (el, I) {
      var s = I.s; el.innerHTML = corps([btn('▶ Sauter', 'go', 'data-s="1"') + btn('Ouvrir le parachute', '', 'data-o="1"')]); s.o = toile($('.mw-cv', el), 860, 430, 620);
      function neuf(run) { s.q = { t: 0, run: run, ouvert: -1, zp: 3000, zc: 3000, vp: VC, noms: false }; } neuf(false);
      clics(el, function (b, a) { if (a('data-s')) neuf(true); else if (s.q.run && s.q.ouvert < 0) s.q.ouvert = s.q.t; });
    },
    tick: function (el, I, t) {
      var s = I.s, q = s.q, dt = horloge(s, t), sec = el.closest('section'); q.noms = etape(el) > 0;
      if (q.run) { q.t += dt; if (q.ouvert >= 0) q.vp = 6 + (VC - 6) * Math.exp(-(q.t - q.ouvert) / .9); q.zp -= q.vp * dt; q.zc -= VC * dt; if (q.t > 14 || (q.ouvert < 0 && q.zp < 2330)) { if (q.ouvert < 0) q.ouvert = q.t; else q.run = false; } }
      drawP(s.o, q); void sec;
      message(el, s, q.t === 0 ? 'Un parachutiste et un caméraman sautent ensemble. À gauche et à droite, le même saut vu par deux observateurs.' : q.ouvert < 0 ? 'Ils tombent côte à côte, à environ 200 km/h. Ouvrir le parachute !' : q.t - q.ouvert < 1.6 ? 'Le parachute s’ouvre…' : 'À gauche, le parachutiste <b>descend toujours</b>, mais moins vite. À droite, il <b>remonte</b> !');
    }
  });

  /* ================================================================= */
  /* Le bateau et le radeau                                                */
  /* ================================================================= */
  SonW.def('radeau', {
    build: function (el, I) {
      var s = I.s; s.q = { t: T0B, run: false, ref: 'eau' };
      el.innerHTML = corps(['<span class="w-lab">observer depuis</span>' + btn('la berge', '', 'data-f="terre"') + btn('le radeau (l’eau)', '', 'data-f="eau"') + btn('▶ Lancer', 'go', 'data-g="1"')]); s.o = toile($('.mw-cv', el), 880, 360, 640); choisir(el, 'data-f', 'eau');
      clics(el, function (b, a) { if (a('data-f')) { s.q.ref = a('data-f'); choisir(el, 'data-f', s.q.ref); } else { s.q.t = T0B; s.q.run = true; } });
    },
    enter: function (el, I) { I.s.q.t = T0B; I.s.q.run = true; },
    tick: function (el, I, t) {
      var s = I.s, q = s.q, dt = horloge(s, t), eau = q.ref === 'eau', ctx = s.o.ctx; if (q.run) { q.t = Math.min(1, q.t + dt / 9); if (q.t >= 1) q.run = false; }
      ctx.save(); rr(ctx, 0, 0, s.o.W, s.o.H, 16); ctx.clip(); drawR(s.o, q); ctx.restore();
      message(el, s, q.t < 0 ? 'Le bateau rattrape le radeau et va le doubler…' : eau ? (q.t < .5 ? 'Vu du radeau, le bateau s’éloigne pendant 30 min…' : q.t < 1 ? '… puis revient, à la même vitesse : encore 30 min.' : 'Les deux croisements sont séparés d’<b>une heure</b>. Pendant ce temps, les berges ont défilé de <b>3 km</b>.') : (q.t < .5 ? 'Vu de la berge, le bateau descend vite la rivière, aidé par le courant…' : q.t < 1 ? '… puis remonte plus lentement, contre le courant.' : 'Deuxième croisement, une heure après le premier : le radeau a dérivé de <b>3 km</b>.'));
    }
  });

  /* ================================================================= */
  /* Translation, rotation                                                 */
  /* ================================================================= */
  var PTS = [[-0.42, 0, BLEU], [0.3, 0, ROUGE], [0.62, -0.17, '#5fe08a']];
  var MTY = {
    trans: ['rectiligne', '<b>Translation rectiligne</b> : les trois points décrivent des segments identiques, simplement décalés.'],
    curv: ['curviligne', '<b>Translation curviligne</b> : le marteau garde toujours la même orientation, les trois trajectoires sont superposables.'],
    circ: ['circulaire', '<b>Translation circulaire</b> : comme la nacelle d’une grande roue, le marteau ne tourne pas sur lui-même. Les trois cercles sont identiques, mais décalés.'],
    rot: ['rotation', '<b>Rotation</b> autour d’un axe fixe : les points décrivent des cercles de rayons différents, tous centrés sur l’axe.']
  };
  function traces(ctx, o, mode, t, l) { PTS.forEach(function (p) { ctx.save(); ctx.strokeStyle = p[2]; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); ctx.beginPath(); for (var i = 0; i <= 200; i++) { var ti = Math.min(t, TT * i / 200), q = pt(etat(ti, o, mode), p, l); ctx.lineTo(q[0], q[1]); if (ti >= t) break; } ctx.stroke(); ctx.restore(); }); }
  function pastilles(ctx, st, l) { PTS.forEach(function (p) { var q = pt(st, p, l); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(q[0], q[1], 5.4, 0, 6.3); ctx.fill(); ctx.fillStyle = p[2]; ctx.beginPath(); ctx.arc(q[0], q[1], 4, 0, 6.3); ctx.fill(); }); }
  SonW.def('types', {
    build: function (el, I) { var s = I.s; s.m = 'curv'; s.t = 0; el.innerHTML = corps(['<span class="w-lab">translation</span>' + ['trans', 'curv', 'circ'].map(function (k) { return btn(MTY[k][0], '', 'data-m="' + k + '"'); }).join('') + '<span class="w-lab">ou</span>' + btn('rotation', '', 'data-m="rot"') + btn('↺ Revoir', 'go', 'data-r="1"')]); s.o = toile($('.mw-cv', el), 840, 390, 640); choisir(el, 'data-m', s.m); clics(el, function (b, a) { if (a('data-m')) { s.m = a('data-m'); choisir(el, 'data-m', s.m); } s.t = 0; }); },
    enter: function (el, I) { I.s.t = 0; },
    tick: function (el, I, t) {
      var s = I.s, o = s.o, ctx = o.ctx, l = L(o, s.m); s.t = Math.min(TT, s.t + horloge(s, t)); ctx.clearRect(0, 0, o.W, o.H);
      if (s.m === 'rot') { var piv = pt(etat(0, o, 'rot'), PTS[0], l); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(piv[0], piv[1], 5, 0, 6.3); ctx.fill(); txt(ctx, 'axe', piv[0] - 14, piv[1] + 18, { size: 14, col: SLATE }); }
      for (var k = 0; k <= 9; k++) if (TT * k / 9 <= s.t + 1e-6) marteau(ctx, etat(TT * k / 9, o, s.m), l, .2);
      traces(ctx, o, s.m, s.t, l); var st = etat(s.t, o, s.m); marteau(ctx, st, l, 1); pastilles(ctx, st, l); message(el, s, MTY[s.m][1]);
    }
  });

  /* ================================================================= */
  /* Marteau lancé                                                         */
  /* ================================================================= */
  SonW.def('lancer', {
    build: function (el, I) {
      var s = I.s; s.u = 0; s.run = false; s.v = 1; s.tr = true; s.ref = 'sol'; s.dx = 0;
      el.innerHTML = corps([btn('▶ Lancer', 'go', 'data-g="1"') + btn('⏸ Pause', '', 'data-p="1"') + btn('ralenti', '', 'data-l="1"') + btn('trajectoires', 'on', 'data-t="1"'), '<span class="w-lab">observer depuis</span>' + btn('le sol', '', 'data-f="sol"') + btn('le centre de masse', '', 'data-f="G"')]);
      s.o = toile($('.mw-cv', el), 860, 390, 860); choisir(el, 'data-f', 'sol');
      clics(el, function (b, a) { if (a('data-g')) { s.u = 0; s.run = true; } else if (a('data-p')) { if (s.u < 1) s.run = !s.run; } else if (a('data-l')) { s.v = s.v === 1 ? .35 : 1; b.classList.toggle('on', s.v !== 1); } else if (a('data-t')) { s.tr = !s.tr; b.classList.toggle('on', s.tr); } else { s.ref = a('data-f'); choisir(el, 'data-f', s.ref); } });
    },
    enter: function (el, I) { I.s.u = 0; I.s.run = true; },
    tick: function (el, I, t) {
      var s = I.s, o = s.o, ctx = o.ctx, dt = horloge(s, t), l = 150, W = 860, H = 390, k; if (s.run) { s.u = Math.min(1, s.u + dt * s.v / 2.8); if (s.u >= 1) s.run = false; }
      function sol(u) { return [115 + 630 * u, 296 - 4 * 190 * u * (1 - u), -.15 - 2 * Math.PI * 1.75 * u]; }
      var c = sol(s.u), G = s.ref === 'G', dx = G ? c[0] - W / 2 : 0, dy = G ? c[1] - H / 2 : 0, u = s.u;
      ctx.clearRect(0, 0, W, H); ctx.save(); rr(ctx, 0, 0, W, H, 21); ctx.clip(); ctx.strokeStyle = 'rgba(160,190,255,.14)'; ctx.lineWidth = 1;
      for (k = -20; k < 45; k++) { var xg = k * 43 - dx, yg = k * 43 + 21 - dy; ctx.beginPath(); ctx.moveTo(xg, 0); ctx.lineTo(xg, H); ctx.moveTo(0, yg); ctx.lineTo(W, yg); ctx.stroke(); }
      ctx.fillStyle = 'rgba(70,170,110,.35)'; ctx.fillRect(0, 380 - dy, W, 400);
      function vu(v) { var p = sol(v); return G ? [W / 2, H / 2, p[2]] : p; }
      if (s.tr) {
        if (!G) for (k = 0; k <= 11; k++) if (k / 11 <= u) marteau(ctx, vu(k / 11), l, .16);
        [[PTS[0], BLEU], [PTS[1], ROUGE]].forEach(function (q) { ctx.strokeStyle = q[1]; ctx.lineWidth = 3; ctx.beginPath(); for (k = 0; k <= 200 * u; k++) { var z = pt(vu(k / 200), q[0], l); ctx.lineTo(z[0], z[1]); } ctx.stroke(); });
      }
      marteau(ctx, vu(u), l, 1); [[PTS[0], BLEU], [PTS[1], ROUGE]].forEach(function (q) { var z = pt(vu(u), q[0], l); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(z[0], z[1], 7.5, 0, 6.3); ctx.fill(); ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(z[0], z[1], 5.5, 0, 6.3); ctx.fill(); });
      txt(ctx, '● centre de masse', 20, 26, { size: 17, col: '#ff8596', align: 'left' }); txt(ctx, '● bout du manche', 20, 50, { size: 17, col: '#8fc0ff', align: 'left' }); ctx.restore();
      message(el, s, G ? 'Vu depuis le <b style="color:#ff8596">centre de masse</b>, il ne reste que la rotation : le bout du manche décrit un cercle.' : 'Le <b style="color:#ff8596">centre de masse</b> décrit une courbe toute simple ; le <b style="color:#8fc0ff">bout du manche</b> a une trajectoire bien plus compliquée.');
    }
  });

  /* ================================================================= */
  /* Nounours                                                              */
  /* ================================================================= */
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
  SonW.def('nounours', {
    build: function (el, I) { var s = I.s; el.innerHTML = corps([], true); s.o = toile($('.mw-cv', el), 880, 380, 880); s.t = 0; },
    enter: function (el, I) { I.s.t = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx; s.t += horloge(s, t); ctx.clearRect(0, 0, 880, 380); ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1.5; [293, 587].forEach(function (x) { ctx.beginPath(); ctx.moveTo(x, 26); ctx.lineTo(x, 354); ctx.stroke(); });
      var q = s.t % 6.4, u = Math.min(1, q / 4.6), al = 1 - lisse((q - 5.8) / .6);
      TRJ.forEach(function (T, j) {
        var f = T[2], n = T[3], k, p; for (k = 0; k < n; k++) if (k / n <= u) { p = f(k / n); ours(ctx, p[0], p[1], .92, OURS, .27 * al); }
        ctx.globalAlpha = al; ctx.strokeStyle = ROUGE; ctx.lineWidth = 2.6; ctx.beginPath(); for (k = 0; k <= 120 * u; k++) { p = f(k / 120); ctx.lineTo(p[0], p[1] + 6); } ctx.stroke(); ctx.globalAlpha = 1;
        p = f(u); ours(ctx, p[0], p[1], .92, OURS, al); ctx.save(); ctx.globalAlpha = al; for (k = 0; k <= n; k++) if (k / n <= u) { var z = f(k / n); croix(ctx, z[0], z[1] + 6, '#ff7d7d', 5.5); } croix(ctx, p[0], p[1] + 6, '#ff7d7d', 6.5); ctx.restore();
        txt(ctx, T[0], 146 + 294 * j, 332, { size: 25, col: '#ff9d9d', poids: 800 }); txt(ctx, T[1], 146 + 294 * j, 360, { size: 17, col: SLATE });
      });
    }
  });

  /* ================================================================= */
  /* Vecteur déplacement, vitesse moyenne, vitesse en M                    */
  /* ================================================================= */
  SonW.def('vecteur', {
    build: function (el, I) {
      var s = I.s; s.m = el.getAttribute('data-mode') || 'depl'; s.dt = 3.2; s.t = 0; s.anim = false; s.tan = false;
      el.innerHTML = corps(s.m === 'instant' ? ['<label class="mw-sl"><span class="w-lab">durée Δt</span><input class="w-range vc-r" type="range" min="0" max="100" step="1" value="100" aria-label="Durée Δt entre M et M′"></label>' + btn('▶ Rapprocher M′ de M', 'go', 'data-g="1"') + btn('tangente', '', 'data-t="1"')] : [], s.m !== 'instant');
      s.o = toile($('.mw-cv', el), 840, s.m === 'instant' ? 370 : 340, 720); s.c = { W: 1300, H: s.m === 'instant' ? 520 : 484 }; var r = $('.vc-r', el); if (!r) return;
      s.regle = function (v) { s.dt = .02 * Math.pow(160, v / 100); }; r.addEventListener('input', function () { s.anim = false; s.regle(+r.value); }); s.r = r;
      clics(el, function (b, a) { if (a('data-t')) { s.tan = !s.tan; b.classList.toggle('on', s.tan); } else { s.anim = true; s.t = 0; } });
    },
    enter: function (el, I) { I.s.t = 0; if (I.s.r) { I.s.r.value = 100; I.s.regle(100); I.s.anim = false; } },
    tick: function (el, I, t) {
      var s = I.s, o = s.c, ctx = s.o.ctx, inst = s.m === 'instant', dt = horloge(s, t), TM = .75, i, p; s.t += dt;
      if (s.anim) { var v = 100 * Math.max(0, 1 - s.t / 6); s.r.value = v; s.regle(v); if (v <= 0) s.anim = false; }
      ctx.clearRect(0, 0, s.o.W, s.o.H); var M = rM(TM, o), Mp = rM(TM + s.dt, o), w = s.m === 'depl' ? s.t : 99, u = lisse((w - .4) / 3), g = lisse((w - 3.7) / 1);
      ctx.save(); ctx.strokeStyle = TRAJ; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath(); for (i = 0; i <= 300; i++) { var ui = inst ? i / 300 : Math.min(u, i / 300); p = rM(inst ? .45 + ui * 4.2 : TM + 3.2 * ui, o); ctx.lineTo(p[0], p[1]); if (!inst && ui >= u) break; } ctx.stroke(); ctx.restore();
      if (s.tan) { var d = drM(TM, o), nv = Math.hypot(d[0], d[1]); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.moveTo(M[0] - d[0] / nv * 300, M[1] - d[1] / nv * 300); ctx.lineTo(M[0] + d[0] / nv * 300, M[1] + d[1] / nv * 300); ctx.stroke(); ctx.restore(); }
      if (g > 0) vec(ctx, M[0], M[1], M[0] + (Mp[0] - M[0]) * g, M[1] + (Mp[1] - M[1]) * g, VERT, inst ? 5 : 4, 15);
      croix(ctx, M[0], M[1], '#fff', 6); txt(ctx, 'M', M[0] - 18, M[1] + 16, { size: 21, serif: true });
      if (u >= 1) { if (!inst || s.dt > .35) { croix(ctx, Mp[0], Mp[1], '#fff', 6); txt(ctx, 'M′', Mp[0] + 20, Mp[1] + 14, { size: 21, serif: true }); } } else { p = rM(TM + 3.2 * u, o); balle(ctx, p[0], p[1], 9, 1); }
      var nx = -(Mp[1] - M[1]), ny = Mp[0] - M[0], nn = Math.hypot(nx, ny) || 1; nx /= nn; ny /= nn; if (ny < 0) { nx = -nx; ny = -ny; }
      if (g >= 1 && !(inst && s.dt < 1.1)) nomVec(ctx, 'MM′', (M[0] + Mp[0]) / 2 + nx * 26, (M[1] + Mp[1]) / 2 + ny * 26 + 8, VERT, 21);
      if (s.m === 'question') { var x = M[0] + 26, y = M[1] - 118; txt(ctx, 'que vaut', x - 22, y, { size: 20, col: ORANGE }); nomVec(ctx, 'v', x + 30, y + 7, ORANGE, 22); txt(ctx, 'ici ?', x + 58, y, { size: 20, col: ORANGE }); vec(ctx, x - 12, y + 18, M[0] + 2, M[1] - 12, ORANGE, 2.4, 11); }
      if (inst) {
        var a = [(Mp[0] - M[0]) / s.dt * 1.5, (Mp[1] - M[1]) / s.dt * 1.5], na = Math.hypot(a[0], a[1]); vec(ctx, M[0], M[1], M[0] + a[0], M[1] + a[1], ORANGE, 3.6, 15); nomVec(ctx, 'v', M[0] + a[0] + a[1] / na * 26, M[1] + a[1] - Math.abs(a[0]) / na * 22 + 4, ORANGE, 23, s.dt < .06 ? '' : 'moy');
        txt(ctx, 'Δt = ' + fmt(s.dt, s.dt < .1 ? 2 : 1) + ' s', s.o.W - 18, 26, { size: 21, align: 'right', poids: 800 });
        message(el, s, s.dt > 1.5 ? 'M′ est loin de M : le vecteur vitesse <b>moyenne</b> n’a pas grand-chose à voir avec le mouvement en M.' : s.dt > .12 ? 'En rapprochant M′ de M, le vecteur vitesse moyenne tourne et s’aligne sur la trajectoire…' : 'Il ne change presque plus : <b>tangent à la trajectoire</b> et dans le sens du mouvement, c’est le <b style="color:#ffd932">vecteur vitesse en M</b>.');
      }
    }
  });

  /* ================================================================= */
  /* Direction, sens et norme du vecteur déplacement                       */
  /* ================================================================= */
  var CDIR = '#8fc8ff', CSENS = '#ffb870', CNOR = '#ff9fd2';
  var VARI = {
    dir: { a: -.42, k: 1, c: 'une autre droite', m: 'On a changé la <b style="color:' + CDIR + '">direction</b> (même norme) : ce n’est plus le même vecteur.' },
    sens: { a: Math.PI, k: 1, c: 'de M′ vers M', m: 'Même direction, même norme, mais <b style="color:' + CSENS + '">sens</b> opposé : ce n’est plus le même vecteur.' },
    nor: { a: 0, k: .6, c: 'une longueur plus petite', m: 'Même direction et même sens, mais la <b style="color:' + CNOR + '">norme</b> est plus petite : ce n’est plus le même vecteur.' }
  };
  SonW.def('caracs', {
    build: function (el, I) {
      var s = I.s; s.e = [0, 0, 0]; s.v = ''; s.a = 0; s.t = 0;
      el.innerHTML = '<div class="mw"><div class="car-gr"><div class="mw-cv"></div><div class="car-l"><div class="car dir"><b>direction</b><span>celle de la droite (MM′)</span></div><div class="car sens"><b>sens</b><span>de M vers M′</span></div><div class="car nor"><b>norme</b><span>la longueur MM′</span></div></div></div>' +
        '<div class="w-row"><span class="w-lab">changer</span>' + btn('la direction', '', 'data-v="dir"') + btn('le sens', '', 'data-v="sens"') + btn('la norme', '', 'data-v="nor"') + btn('↺ Vecteur de départ', 'go', 'data-v=""') + '</div><div class="mw-msg"></div></div>';
      s.o = toile($('.mw-cv', el), 540, 290, 540); clics(el, function (b, a) { s.v = a('data-v'); s.a = 0; $$('[data-v]', el).forEach(function (x) { x.classList.toggle('on', !!s.v && x === b); }); });
    },
    enter: function (el, I) { I.s.v = ''; I.s.last = null; choisir(el, 'data-v', '-'); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), n = etape(el), i, U = 50, M = [140, 232], Mp = [M[0] + 4 * U, M[1] - 3 * U], V = VARI[s.v]; s.t += dt;
      for (i = 0; i < 3; i++) s.e[i] = clamp(s.e[i] + (n > i ? dt / 1.1 : -dt / .3), 0, 1); s.a = Math.min(1, s.a + dt / 1.1);
      ['dir', 'sens', 'nor'].forEach(function (k, j) { var c = $('.car.' + k, el); c.classList.toggle('vu', n > j); c.classList.toggle('fort', s.v === k); var sp = $('span', c); if (!s.car) s.car = {}; if (!s.car[k]) s.car[k] = sp.textContent; var tx = s.v === k ? VARI[k].c : s.car[k]; if (sp.textContent !== tx) sp.textContent = tx; });
      ctx.clearRect(0, 0, 540, 290); ctx.strokeStyle = 'rgba(160,190,255,.13)'; ctx.lineWidth = 1; for (i = -3; i < 9; i++) { ctx.beginPath(); ctx.moveTo(M[0] + i * U, 0); ctx.lineTo(M[0] + i * U, 290); ctx.moveTo(0, M[1] - i * U); ctx.lineTo(540, M[1] - i * U); ctx.stroke(); }
      ctx.strokeStyle = '#cfd6f5'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(420, 270); ctx.lineTo(420 + U, 270); ctx.moveTo(420, 265); ctx.lineTo(420, 275); ctx.moveTo(420 + U, 265); ctx.lineTo(420 + U, 275); ctx.stroke(); txt(ctx, '1,0 m', 420 + U + 10, 270, { size: 15, align: 'left', col: SLATE });
      // chemin suivi, en pointillés : il ne compte pas
      ctx.save(); ctx.strokeStyle = 'rgba(255,157,157,.55)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(M[0], M[1]); ctx.bezierCurveTo(M[0] - 70, 120, M[0] + 45, 10, M[0] + 105, 72); ctx.bezierCurveTo(M[0] + 140, 108, M[0] + 180, 12, Mp[0], Mp[1]); ctx.stroke(); ctx.restore();
      var th = Math.atan2(Mp[1] - M[1], Mp[0] - M[0]), L = 5 * U, c = Math.cos(th), si = Math.sin(th), d = lisse(s.e[0]), se = lisse(s.e[1]), no = lisse(s.e[2]);
      var a2 = V ? lisse(s.a) : 0;
      if (d > 0) { var th1 = V && s.v === 'dir' ? th - V.a * a2 : th, c1 = Math.cos(th1), s1 = Math.sin(th1), l0 = 330 * d; ctx.save(); ctx.strokeStyle = CDIR; ctx.lineWidth = s.v === 'dir' ? 3 : 2.2; ctx.setLineDash([10, 7]); ctx.beginPath(); ctx.moveTo(M[0], M[1]); ctx.lineTo(M[0] - l0 * c1, M[1] - l0 * s1); ctx.moveTo(M[0], M[1]); ctx.lineTo(M[0] + (L + l0) * c1, M[1] + (L + l0) * s1); ctx.stroke(); ctx.restore(); }
      function fl(A, B, al, w) { ctx.globalAlpha = al; vec(ctx, A[0], A[1], B[0], B[1], VERT, w, 20); ctx.globalAlpha = 1; }
      var A = M, B = Mp;
      if (V) {
        fl(M, Mp, .28, 5); if (s.v === 'sens') { var mx = (M[0] + Mp[0]) / 2, my = (M[1] + Mp[1]) / 2, r = L / 2, q = 1 - 2 * a2; A = [mx - r * c * q, my - r * si * q]; B = [mx + r * c * q, my + r * si * q]; }
        else { var an = th - (s.v === 'dir' ? V.a * a2 : 0), l = L * mix1(1, V.k, a2); B = [M[0] + l * Math.cos(an), M[1] + l * Math.sin(an)]; }
      }
      fl(A, B, 1, 6.5);
      // sens : des chevrons parcourent la flèche
      if (se > 0) { var lx = B[0] - A[0], ly = B[1] - A[1], ll = Math.hypot(lx, ly) || 1, ux = lx / ll, uy = ly / ll; ctx.save(); ctx.strokeStyle = CSENS; ctx.lineWidth = 4; ctx.lineCap = ctx.lineJoin = 'round'; for (i = 0; i < 3; i++) { var f = (s.t * .45 + i / 3) % 1, px = A[0] + lx * f * .86, py = A[1] + ly * f * .86; ctx.globalAlpha = se * Math.sin(Math.PI * f); ctx.beginPath(); ctx.moveTo(px - 9 * ux - 11 * uy, py - 9 * uy + 11 * ux); ctx.lineTo(px + 5 * ux, py + 5 * uy); ctx.lineTo(px - 9 * ux + 11 * uy, py - 9 * uy - 11 * ux); ctx.stroke(); } ctx.restore(); }
      // norme : cote parallèle à la flèche
      if (no > 0) { var P = A, Q = B; if (Q[0] < P[0]) { P = B; Q = A; } var vx = Q[0] - P[0], vy = Q[1] - P[1], vl = Math.hypot(vx, vy) || 1, nx = -vy / vl, ny = vx / vl, e = 32; ctx.globalAlpha = s.v === 'sens' && s.a < 1 ? 0 : no; ctx.strokeStyle = CNOR; ctx.lineWidth = 2; ctx.beginPath(); [P, Q].forEach(function (z) { ctx.moveTo(z[0] + nx * 10, z[1] + ny * 10); ctx.lineTo(z[0] + nx * (e + 8), z[1] + ny * (e + 8)); }); ctx.stroke(); var m1 = [(P[0] + Q[0]) / 2 + nx * e, (P[1] + Q[1]) / 2 + ny * e]; vec(ctx, m1[0], m1[1], P[0] + nx * e, P[1] + ny * e, CNOR, 2.2, 11); vec(ctx, m1[0], m1[1], Q[0] + nx * e, Q[1] + ny * e, CNOR, 2.2, 11); txt(ctx, fmt(vl / U, 1) + ' m', m1[0] + nx * 26 + 12, m1[1] + ny * 20 + 2, { size: 20, col: CNOR, poids: 800 }); ctx.globalAlpha = 1; }
      croix(ctx, M[0], M[1], '#fff', 7); croix(ctx, Mp[0], Mp[1], '#fff', 7); txt(ctx, 'M', M[0] - 24, M[1] + 6, { size: 25, serif: true }); txt(ctx, 'M′', Mp[0] + 8, Mp[1] - 24, { size: 25, serif: true });
      message(el, s, V ? V.m : n === 0 ? 'La flèche va <b>tout droit</b> de M à M′ : elle ne dit rien du chemin réellement suivi (en pointillés).' : n === 1 ? 'La <b style="color:' + CDIR + '">direction</b>, c’est l’inclinaison de la flèche : celle de la droite (MM′).' : n === 2 ? 'Sur cette droite, deux <b style="color:' + CSENS + '">sens</b> sont possibles : la pointe de la flèche indique le bon.' : 'La <b style="color:' + CNOR + '">norme</b>, c’est la longueur de la flèche : ici, à vol d’oiseau, M et M′ sont distants de 5,0 m.');
    }
  });
  function mix1(a, b, t) { return a + (b - a) * t; }

  /* ================================================================= */
  /* Tracer un vecteur vitesse                                             */
  /* ================================================================= */
  var PO = [[62, 226], [205, 164], [352, 166], [500, 208], [648, 250], [796, 278]];
  function courbe(u) { var i = clamp(Math.floor(u), 0, 4), f = u - i, a = PO[Math.max(0, i - 1)], b = PO[i], c = PO[i + 1], d = PO[Math.min(5, i + 2)]; return [0, 1].map(function (k) { return .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f); }); }
  var TIT = ['Photographier à intervalles de temps réguliers', 'Tracer le vecteur vitesse au point M', 'Commencer par le vecteur déplacement', 'Même direction et même sens pour le vecteur vitesse', 'Norme : diviser la distance MM′ par la durée Δt', 'Mesurer MM′ en faisant attention à l’échelle', 'Tracer le vecteur avec une échelle pour les vitesses'];
  function frac(ctx, x, y, n, d, col, sz) { ctx.font = '600 ' + sz + 'px ' + FONT; var w = Math.max(ctx.measureText(n).width, ctx.measureText(d).width) + 12; txt(ctx, n, x + w / 2, y - sz * .72, { size: sz, col: col }); txt(ctx, d, x + w / 2, y + sz * .78, { size: sz, col: col }); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke(); return w; }
  SonW.def('tracer', {
    build: function (el, I) {
      var s = I.s; s.a = 0; el.innerHTML = '<div class="mw"><div class="mw-titre"></div><div class="mw-cv"></div><div class="w-row">' + TIT.map(function (_, i) { return btn(i + 1, '', 'data-n="' + i + '" aria-label="Étape ' + (i + 1) + '"'); }).join('') + btn('↺ Revoir l’étape', 'go', 'data-r="1"') + '</div></div>';
      s.o = toile($('.mw-cv', el), 860, 410, 860); clics(el, function (b, a) { if (a('data-r')) s.a = 0; else if (window.Reveal && Reveal.navigateFragment) Reveal.navigateFragment(+a('data-n') - 1); });
    },
    enter: function (el, I) { I.s.vu = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, dt = horloge(s, t), n = Math.min(TIT.length - 1, etape(el)), i, k; if (n !== s.vu) { s.vu = n; s.a = 0; $('.mw-titre', el).innerHTML = '<span class="n">' + (n + 1) + '</span>' + TIT[n]; choisir(el, 'data-n', n); }
      s.a = Math.min(1, s.a + dt / (n === 0 ? 4.5 : n >= 5 ? 2.6 : 1.2)); var a = s.a, u = n ? 5 : 5 * a, M = PO[2], Mp = PO[3], th = Math.atan2(Mp[1] - M[1], Mp[0] - M[0]), cm = Math.hypot(Mp[0] - M[0], Mp[1] - M[1]) / 8;
      ctx.clearRect(0, 0, 860, 410); for (i = 0; i <= 5; i++) if (i <= u + 1e-6) ours(ctx, PO[i][0], PO[i][1] - 5, .95, OURS, n && i !== 2 && i !== 3 ? .2 : .36);
      ctx.save(); ctx.strokeStyle = ROUGE; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); for (k = 0; k <= 100 * u / 5; k++) { var p = courbe(k / 20); ctx.lineTo(p[0], p[1]); } ctx.stroke(); ctx.restore();
      if (!n && a < 1) { p = courbe(u); ours(ctx, p[0], p[1] - 5, .95, OURS, 1); }
      for (i = 0; i <= 5; i++) if (i <= u + 1e-6) croix(ctx, PO[i][0], PO[i][1], '#ff7d7d', 6);
      if (n >= 1) { txt(ctx, 'M', M[0] - (n < 5 ? 4 : 22), M[1] + (n < 5 ? 26 : 4), { size: 23, serif: true }); txt(ctx, 'M′', Mp[0] + (n < 5 ? 4 : 26), Mp[1] + (n < 5 ? 28 : -14), { size: 23, serif: true }); }
      if (n === 1) vec(ctx, M[0], 42 + 8 * Math.sin(t * 4), M[0], 92 + 8 * Math.sin(t * 4), ORANGE, 3.4, 14);
      if (n >= 5) { var regl = n === 5 ? lisse(a / .35) : 1 - lisse((a - .85) / .15); regle(ctx, M[0] - Math.sin(th) * (1 - regl) * 90, M[1] + Math.cos(th) * (1 - regl) * 90, th, 20, cm, regl); }
      if (n >= 2) { var g = n === 2 ? lisse(a) : 1, ef = n === 6 ? .45 : 1; ctx.globalAlpha = 1; vec(ctx, M[0], M[1], M[0] + (Mp[0] - M[0]) * g, M[1] + (Mp[1] - M[1]) * g, ef < 1 ? '#2a9c80' : VERT, 4, 15); if (g >= 1 && n < 5) nomVec(ctx, 'MM′', (M[0] + Mp[0]) / 2 + 16, (M[1] + Mp[1]) / 2 - 18, VERT, 23); }
      if (n === 3) { ctx.save(); ctx.strokeStyle = ORANGE; ctx.lineWidth = 2.4; ctx.setLineDash([9, 7]); ctx.globalAlpha = lisse(a) * .9; ctx.beginPath(); ctx.moveTo(M[0] - 230 * Math.cos(th), M[1] - 230 * Math.sin(th)); ctx.lineTo(M[0] + 430 * Math.cos(th), M[1] + 430 * Math.sin(th)); ctx.stroke(); ctx.restore(); txt(ctx, 'direction de la droite (MM′), sens de M vers M′', 430, 362, { size: 22, col: ORANGE }); }
      if (n === 4) { ctx.globalAlpha = lisse(a); nomVec(ctx, 'v', 262, 366, ORANGE, 28, 'moy'); txt(ctx, '=', 308, 358, { size: 26, col: ORANGE }); nomVec(ctx, 'MM′', 356, 350, VERT, 24); ctx.strokeStyle = ORANGE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(326, 360); ctx.lineTo(386, 360); ctx.stroke(); txt(ctx, 'Δt', 356, 380, { size: 24, col: '#8fc8ff' }); txt(ctx, 'donc', 440, 358, { size: 22, col: SLATE }); txt(ctx, 'v', 506, 356, { size: 28, serif: true, italic: true, col: ORANGE }); txt(ctx, 'moy', 526, 366, { size: 16, serif: true, italic: true, col: ORANGE }); txt(ctx, '=', 558, 358, { size: 26, col: ORANGE }); txt(ctx, 'MM′', 606, 342, { size: 24, serif: true, col: VERT }); ctx.beginPath(); ctx.moveTo(576, 360); ctx.lineTo(636, 360); ctx.stroke(); txt(ctx, 'Δt', 606, 380, { size: 24, col: '#8fc8ff' }); ctx.globalAlpha = 1; }
      if (n >= 5) {
        txt(ctx, n === 5 ? 'échelle : 1 cm ↔ 2 m' : 'échelle : 1 cm ↔ 3 m/s', 24, 30, { size: 21, align: 'left', col: n === 5 ? '#8fc8ff' : ORANGE }); txt(ctx, 'Δt = 0,50 s', 836, 30, { size: 21, align: 'right', col: '#8fc8ff' });
        if (n === 5 && a > .5) { ctx.globalAlpha = lisse((a - .5) / .3); txt(ctx, 'MM′ = 8,0 cm sur le document', 24, 344, { size: 20, align: 'left', col: VERT }); txt(ctx, 'v', 40, 378, { size: 26, serif: true, italic: true, col: ORANGE }); txt(ctx, 'moy', 63, 387, { size: 15, serif: true, italic: true, col: ORANGE }); txt(ctx, '=', 94, 377, { size: 22, col: ORANGE }); var w = frac(ctx, 114, 376, '8,0 cm × 2 m/cm', '0,50 s', ORANGE, 17); txt(ctx, '= 32 m/s', 126 + w, 376, { size: 23, col: '#4cf09a', align: 'left', poids: 800 }); ctx.globalAlpha = 1; }
        if (n === 6) { txt(ctx, '32 m/s ↔ 32 ÷ 3 ≈ 10,7 cm', 24, 376, { size: 22, align: 'left', col: ORANGE }); var gv = lisse((a - .2) / .5); if (gv > 0) vec(ctx, M[0], M[1], M[0] + 10.67 * cm * Math.cos(th) * gv, M[1] + 10.67 * cm * Math.sin(th) * gv, ORANGE, 5, 18); if (gv >= 1) nomVec(ctx, 'v', M[0] + 4 * cm * Math.cos(th) + 10, M[1] + 4 * cm * Math.sin(th) - 20, ORANGE, 27, 'M'); }
      }
    }
  });

  /* ================================================================= */
  /* Uniforme, accéléré, ralenti                                           */
  /* ================================================================= */
  var MCH = {
    ru: ['rectiligne uniforme', 'Positions <b>également espacées</b> sur une droite : tous les vecteurs vitesse sont <b>identiques</b>.'],
    cu: ['circulaire uniforme', 'Même vitesse partout, donc mouvement <b>uniforme</b>… mais le vecteur vitesse change sans cesse de <b>direction</b> : il n’est pas constant.'],
    ra: ['rectiligne accéléré', 'Positions <b>de plus en plus espacées</b> : même direction et même sens, mais la norme <b>augmente</b>.'],
    rr: ['rectiligne ralenti', 'Positions <b>de plus en plus rapprochées</b> : même direction et même sens, mais la norme <b>diminue</b>.']
  };
  SonW.def('chrono', {
    build: function (el, I) { var s = I.s; s.m = 'ru'; s.t = 0; s.v = true; el.innerHTML = corps([Object.keys(MCH).map(function (k) { return btn(MCH[k][0], '', 'data-m="' + k + '"'); }).join(''), btn('📷 Rejouer', 'go', 'data-r="1"') + btn('vecteurs vitesse', 'on', 'data-v="1"')]); s.o = toile($('.mw-cv', el), 860, 350, 660); choisir(el, 'data-m', 'ru'); clics(el, function (b, a) { if (a('data-v')) { s.v = !s.v; b.classList.toggle('on', s.v); return; } if (a('data-m')) { s.m = a('data-m'); choisir(el, 'data-m', s.m); } s.t = 0; }); },
    enter: function (el, I) { I.s.t = 0; },
    tick: function (el, I, t) {
      var s = I.s, o = s.o, ctx = o.ctx, W = o.W, H = o.H, m = s.m, N = NPOS[m], i, D = .42; s.t += horloge(s, t); var u = s.t / D, n = Math.min(N, Math.floor(u + 1e-6) + 1), P = positions(m, W, H), r = 11, run = u < N + 1.6;
      ctx.clearRect(0, 0, W, H); if (m !== 'cu') { ctx.fillStyle = 'rgba(160,180,230,.4)'; rr(ctx, 16, H * .55 + 12, W - 32, 4, 2); ctx.fill(); } else { ctx.fillStyle = '#aab4cf'; ctx.beginPath(); ctx.arc(W / 2, H / 2, 4, 0, 6.3); ctx.fill(); }
      for (i = 0; i < n; i++) { balle(ctx, P[i][0], P[i][1], r, .42); croix(ctx, P[i][0], P[i][1], '#ff7d7d', 5); }
      if (s.v) for (i = 0; i < n; i++) { if (i === N - 1 && m !== 'cu') continue; var Q = i < N - 1 ? P[i + 1] : posCont(m, N, W, H); if (i < n - 1 || u >= N - 1) vec(ctx, P[i][0], P[i][1], P[i][0] + (Q[0] - P[i][0]) * .86, P[i][1] + (Q[1] - P[i][1]) * .86, ORANGE, 3, 12); }
      if (run) { var b = posCont(m, u, W, H), al = u > N - 1 ? Math.max(0, 1 - (u - N + 1) / 2.4) : 1; if (m === 'cu') { ctx.strokeStyle = 'rgba(200,215,255,.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(W / 2, H / 2); ctx.lineTo(b[0], b[1]); ctx.stroke(); } balle(ctx, b[0], b[1], r, al); }
      txt(ctx, 'une photo toutes les Δt', W - 14, 18, { size: 14, col: SLATE, align: 'right' }); message(el, s, MCH[m][1]);
    }
  });

  /* ================================================================= */
  /* Rebonds sur une remorque                                              */
  /* ================================================================= */
  SonW.def('tramp', {
    build: function (el, I) {
      var s = I.s; s.ref = 'tracteur'; el.innerHTML = corps(['<span class="w-lab">observer depuis</span>' + btn('le tracteur', '', 'data-f="tracteur"') + btn('le sol', '', 'data-f="sol"')]); s.o = toile($('.mw-cv', el), 880, 420, 640); choisir(el, 'data-f', 'tracteur');
      s.init = function () { s.S = { X: 0, V: 2.6, bx: 0, by: HM, u: 2.6, vy: V0, etat: 'air' }; s.tr = []; s.cam = 0; s.T = 0; }; s.init();
      clics(el, function (b, a) { s.ref = a('data-f'); choisir(el, 'data-f', s.ref); s.cam = s.S.X; s.tr = []; });
    },
    tick: function (el, I, t) {
      var s = I.s, S = s.S, dt = horloge(s, t), ctx = s.o.ctx, sol = s.ref === 'sol'; s.T += dt; S.X += S.V * dt; S.bx = S.X; S.vy -= GR * dt; S.by += S.vy * dt; if (S.vy < 0 && S.by <= HM) { S.by = 2 * HM - S.by; S.vy = V0; }
      if (sol || !s.tr.length || s.T - s.tr[0][3] < 1.7) s.tr.push([S.bx, S.by, S.X, s.T]);   // les pointillés restent en place
      if (sol && (S.X - s.cam) * s.o.H / 9.5 > s.o.W * .98) { s.cam = S.X + .6; s.tr = []; }
      ctx.save(); rr(ctx, 0, 0, s.o.W, s.o.H, 16); ctx.clip(); drawT(s.o, S, s.tr, s.ref, s.cam); ctx.restore();
      message(el, s, sol ? 'Dans le référentiel <b>terrestre</b>, la trajectoire est une suite d’<b>arches</b>. La partie horizontale de la vitesse est constante, <b>égale à celle du tracteur</b>.' : 'Dans le référentiel du <b>tracteur</b>, la balle monte et descend <b>à la verticale</b> : la partie horizontale de sa vitesse est <b>nulle</b>.');
    }
  });

  /* ================================================================= */
  /* Ballon tiré vers l'arrière d'un pick-up                               */
  /* ================================================================= */
  SonW.def('pickup', {
    build: function (el, I) { var s = I.s; s.ref = 'pickup'; s.q = 0; el.innerHTML = corps(['<span class="w-lab">observer depuis</span>' + btn('le pick-up', '', 'data-f="pickup"') + btn('le sol', '', 'data-f="sol"') + btn('▶ Tirer', 'go', 'data-g="1"')]); s.o = toile($('.mw-cv', el), 880, 400, 660); choisir(el, 'data-f', 'pickup'); clics(el, function (b, a) { if (a('data-f')) { s.ref = a('data-f'); choisir(el, 'data-f', s.ref); } s.q = 0; }); },
    enter: function (el, I) { I.s.q = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.o.ctx, sol = s.ref === 'sol'; s.q = Math.min(2.6, s.q + horloge(s, t) * RAL); ctx.save(); rr(ctx, 0, 0, s.o.W, s.o.H, 16); ctx.clip(); drawK(s.o, s.q, s.ref); ctx.restore();
      message(el, s, s.q < tir ? 'Le pick-up roule à 50 km/h et tire vers l’arrière, lui aussi à 50 km/h.' : s.q < 1.6 ? 'Tir au ralenti…' : sol ? 'Dans le référentiel <b>terrestre</b>, le ballon n’a <b>aucune vitesse horizontale</b> : il tombe à la verticale.' : 'Dans le référentiel du <b>pick-up</b>, le ballon part vers l’arrière à 50 km/h en tombant : sa trajectoire est une <b>courbe</b>.');
    }
  });

  /* roulement de tambour (diapo « On introduit alors… ») */
  (function () {
    var son = null; function joue() { try { son = son || new Audio('/audio/drumroll.mp3'); son.currentTime = 0; var p = son.play(); if (p && p.catch) p.catch(function () { }); } catch (e) { } }
    document.addEventListener('click', function (e) { if (e.target.closest('.play-drum')) { e.preventDefault(); joue(); } });
    document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.classList.contains('play-drum')) { e.preventDefault(); e.stopPropagation(); joue(); } }, true);
  })();
})();
