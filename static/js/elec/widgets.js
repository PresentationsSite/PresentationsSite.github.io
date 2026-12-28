/*
 * Présentation « Électricité » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 *
 *   heroelec     page de titre : un circuit simple (pile, lampe), les charges circulent, la lampe brille
 *   branchement  insérer un ampèremètre : le circuit s'ouvre puis l'appareil vient s'y placer
 *                (étapes pilotées par les fragments de la diapo)
 *   serie        circuit en série : même intensité partout (ampèremètres, ou flèches sur les fils)
 *   derivation   loi des nœuds : I = I1 + I2 (flèches sur les fils, ou ampèremètres)
 *                data-mode="schema" : schéma seul, sans valeurs ni curseurs
 *   mailles      loi des mailles : UG = UL + UR (voltmètres, ou flèches de tension)
 *                data-mode="schema" : schéma seul (flèches), sans valeurs ni curseurs
 *   schema       schémas fixes : data-t="tensder" (dérivation), "montage1" / "montage2" (tracé d'une caractéristique)
 *   calibre      l'ampèremètre et ses calibres : lecture, hors calibre (« 1 » à gauche), quand descendre
 *   carac        caractéristique d'un dipôle particulier : data-d="gen" | "ohm" | "lampe" | "del"
 *   pfonct       point de fonctionnement : caractéristiques de la pile et du récepteur, intersection
 *
 * Conventions : le courant sort par la borne + du générateur ; il entre dans un ampèremètre par la borne A
 * et en sort par la borne COM ; la borne V d'un voltmètre est du côté de la flèche de tension.
 * Les points qui circulent ont une densité fixe, leur vitesse est proportionnelle à l'intensité.
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  var COL = { fil: 'rgba(230,236,255,.85)', I: '#5fd0ff', U: '#ffc43a', R: '#ff7bc0', ok: '#4cf09a', A: '#ff7a6a', COM: '#6fb0ff' };
  var COUL3 = ['#ff8a5c', '#ffe066', '#7be0c4'];                  // trois couleurs pour G, L, R (comme les schémas du cours)

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function btn(txt, cls, attrs) { return '<button type="button" class="w-btn ' + (cls || '') + '" ' + (attrs || '') + '>' + txt + '</button>'; }
  function fr(x, d) { return Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function fI(i) { return Math.abs(i) < 1 ? fr(i * 1000, i * 1000 < 10 ? 1 : 0) + ' mA' : fr(i, 2) + ' A'; }
  function fU(u) { return fr(u, u < 10 ? 2 : 1) + ' V'; }
  function ease(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }

  function canvas(el, w, h) {
    var c = document.createElement('canvas'), r = Math.min(2.5, (window.devicePixelRatio || 1) * 1.5);
    c.width = Math.round(w * r); c.height = Math.round(h * r); c.style.width = w + 'px'; c.style.height = h + 'px';
    el.appendChild(c); var ctx = c.getContext('2d'); ctx.scale(r, r);
    return { c: c, ctx: ctx, w: w, h: h };
  }
  function horloge(s, t) { if (s.tp == null) s.tp = t; var dt = Math.min(.05, Math.max(0, t - s.tp)); s.tp = t; return dt; }

  /* ---------- chemins et charges qui circulent ---------- */
  function chemin(pts) {
    var L = [0];
    for (var i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts: pts, L: L, len: L[L.length - 1] };
  }
  function point(ch, d) {
    d = ((d % ch.len) + ch.len) % ch.len;
    for (var i = 1; i < ch.pts.length; i++) if (d <= ch.L[i]) {
      var u = (d - ch.L[i - 1]) / (ch.L[i] - ch.L[i - 1] || 1), a = ch.pts[i - 1], b = ch.pts[i];
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    }
    return ch.pts[ch.pts.length - 1];
  }
  function fil(ctx, ch, alpha) {
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.strokeStyle = COL.fil; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ch.pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  function trait(ctx, pts, w) {
    ctx.strokeStyle = COL.fil; ctx.lineWidth = w || 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
  }
  function charges(ctx, ch, decal, pas, col, alpha) {
    ctx.fillStyle = col || COL.I;
    var a = alpha == null ? 1 : alpha;
    for (var d = decal % pas; d < ch.len; d += pas) {
      var p = point(ch, d);
      ctx.globalAlpha = .25 * a; ctx.beginPath(); ctx.arc(p[0], p[1], 6, 0, 2 * Math.PI); ctx.fill();
      ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(p[0], p[1], 3, 0, 2 * Math.PI); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- symboles ---------- */
  function masque(ctx, x, y, w, h) { ctx.fillStyle = '#0b0e24'; ctx.fillRect(x - w / 2, y - h / 2, w, h); }
  function texte(ctx, t, x, y, col, taille, al, poids) {
    ctx.fillStyle = col || '#fff'; ctx.font = (poids || 600) + ' ' + (taille || 18) + 'px Outfit, sans-serif'; ctx.textAlign = al || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, x, y);
  }
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  /* étiquette arrondie ; « I_G = 12 mA » : la lettre qui suit « _ » est écrite en indice */
  function etiquette(ctx, txt, x, y, col, cadre) {
    var m = /^([^_]*)_(.)(.*)$/.exec(txt), a = m ? m[1] : txt, b = m ? m[2] : '', c = m ? m[3] : '';
    ctx.font = '800 17px Outfit, sans-serif'; var wa = ctx.measureText(a).width, wc = ctx.measureText(c).width;
    ctx.font = '800 12px Outfit, sans-serif'; var wb = b ? ctx.measureText(b).width + 1 : 0;
    var w = wa + wb + wc + 18;
    // cadre seulement s'il y a une valeur numérique (sinon : « I_G », « U_L »… écrits simplement)
    if (cadre || /\d/.test(a + c)) {
      ctx.fillStyle = 'rgba(10,14,40,.92)'; ctx.strokeStyle = col; ctx.lineWidth = 1.5;
      rrect(ctx, x - w / 2, y - 14, w, 28, 10); ctx.fill(); ctx.stroke();
    }
    var x0 = x - w / 2 + 9;
    texte(ctx, a, x0, y + 1, col, 17, 'left', 800);
    if (b) texte(ctx, b, x0 + wa + 0.5, y + 6, col, 12, 'left', 800);
    if (c) texte(ctx, c, x0 + wa + wb, y + 1, col, 17, 'left', 800);
  }
  /* générateur (vertical) : grand trait = borne +, en haut */
  function generateur(ctx, x, y) {
    masque(ctx, x, y, 40, 26);
    ctx.strokeStyle = '#fff'; ctx.lineCap = 'butt';
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 22, y - 7); ctx.lineTo(x + 22, y - 7); ctx.stroke();
    ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - 11, y + 7); ctx.lineTo(x + 11, y + 7); ctx.stroke();
    texte(ctx, '+', x - 34, y - 14, '#ff8a7a', 20); texte(ctx, '−', x - 34, y + 16, '#8ab4ff', 20);
  }
  /* générateur « G » (rond), éventuellement réglable (flèche oblique) */
  function generateurG(ctx, x, y, variable) {
    ctx.fillStyle = '#0b0e24'; ctx.beginPath(); ctx.arc(x, y, 26, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 26, 0, 2 * Math.PI); ctx.stroke();
    texte(ctx, 'G', x, y + 1, '#fff', 24, 'center', 800);
    texte(ctx, '+', x - 12, y - 38, '#ff8a7a', 20); texte(ctx, '−', x - 12, y + 40, '#8ab4ff', 20);
    if (variable) fleche(ctx, x - 36, y + 30, x + 36, y - 30, '#fff');
  }
  function resistance(ctx, x, y, vertical, variable) {
    var w = vertical ? 26 : 64, h = vertical ? 64 : 26;
    masque(ctx, x, y, w + 4, h + 4);
    ctx.fillStyle = 'rgba(255,123,192,.16)'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
    ctx.strokeStyle = COL.R; ctx.lineWidth = 3; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
    if (variable) fleche(ctx, x - 44, y + 26, x + 44, y - 26, '#fff');
  }
  function lampe(ctx, x, y, eclat) {
    if (eclat > 0.01) {
      var g = ctx.createRadialGradient(x, y, 4, x, y, 60 * eclat + 18);
      g.addColorStop(0, 'rgba(255,240,170,' + (0.85 * eclat) + ')'); g.addColorStop(1, 'rgba(255,200,60,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 60 * eclat + 18, 0, 2 * Math.PI); ctx.fill();
    }
    ctx.fillStyle = '#0b0e24'; ctx.beginPath(); ctx.arc(x, y, 20, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 20, 0, 2 * Math.PI); ctx.stroke();
    var d = 14.1;
    ctx.beginPath(); ctx.moveTo(x - d, y - d); ctx.lineTo(x + d, y + d); ctx.moveTo(x + d, y - d); ctx.lineTo(x - d, y + d); ctx.stroke();
  }
  function inconnu(ctx, x, y) {
    ctx.fillStyle = '#0b0e24'; ctx.beginPath(); ctx.arc(x, y, 24, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 24, 0, 2 * Math.PI); ctx.stroke();
    texte(ctx, '?', x, y + 1, '#fff', 26, 'center', 800);
  }
  /* appareil de mesure : lettre A ou V ; dir = sens du courant (radians) qui le traverse :
     il entre par la borne A (ou V) et sort par la borne COM. side : côté des inscriptions (+1 / −1). */
  function appareil(ctx, x, y, lettre, dir, side, val, vx, vy) {
    var R = 25, c = Math.cos(dir), s = Math.sin(dir), px = -s * side, py = c * side, col = lettre === 'A' ? COL.I : COL.U;
    ctx.fillStyle = '#0b0e24'; ctx.beginPath(); ctx.arc(x, y, R, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(x, y, R, 0, 2 * Math.PI); ctx.stroke();
    texte(ctx, lettre, x, y + 1, col, 24, 'center', 800);
    var ex = x - c * R, ey = y - s * R, ox = x + c * R, oy = y + s * R;
    ctx.fillStyle = '#fff'; [[ex, ey], [ox, oy]].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], 3.6, 0, 2 * Math.PI); ctx.fill(); });
    texte(ctx, lettre, ex + px * 21 - c * 6, ey + py * 21 - s * 6, COL.A, 14, 'center', 800);
    texte(ctx, 'COM', ox + px * 22 + c * 16, oy + py * 22 + s * 12, COL.COM, 13, 'center', 800);
    if (val) etiquette(ctx, val, x + (vx || 0), y + (vy || 0), col);
  }
  /* flèche (tension, ou réglage) de a vers b */
  function fleche(ctx, ax, ay, bx, by, col, lab, lx, ly, labCol) {
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    var a = Math.atan2(by - ay, bx - ax);
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 12 * Math.cos(a - .4), by - 12 * Math.sin(a - .4)); ctx.lineTo(bx - 12 * Math.cos(a + .4), by - 12 * Math.sin(a + .4)); ctx.closePath(); ctx.fill();
    if (lab) etiquette(ctx, lab, lx, ly, labCol || col);
  }
  /* flèche d'intensité posée SUR un fil (pointe en (x, y), dans la direction dir) */
  function courant(ctx, x, y, dir, col, lab, lx, ly) {
    var c = Math.cos(dir), s = Math.sin(dir);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(x + 9 * c, y + 9 * s); ctx.lineTo(x - 9 * c - 8 * s, y - 9 * s + 8 * c); ctx.lineTo(x - 9 * c + 8 * s, y - 9 * s - 8 * c); ctx.closePath(); ctx.fill();
    if (lab) etiquette(ctx, lab, lx, ly, col);
  }
  function curseur(cle, lab, min, max, pas, val, unite) {
    return '<label class="ec-sl"><span class="w-lab">' + lab + '</span><input class="w-range" type="range" data-k="' + cle + '" min="' + min + '" max="' + max + '" step="' + pas + '" value="' + val + '" aria-label="' + lab + '"><b class="v" data-v="' + cle + '"></b><span class="u">' + unite + '</span></label>';
  }
  function lireCurseurs(el, s) {
    $$('input[data-k]', el).forEach(function (r) { s[r.getAttribute('data-k')] = +r.value; var v = $('[data-v="' + r.getAttribute('data-k') + '"]', el); if (v) v.textContent = fr(+r.value, +r.step < 1 ? 1 : 0); });
  }
  /* bascule de représentation (deux boutons) */
  function bascule(el, s, cle, a, b) {
    var h = '<div class="w-row ec-mode"><span class="w-lab">représenter avec :</span>' + btn(a[1], '', 'data-m="' + a[0] + '"') + btn(b[1], '', 'data-m="' + b[0] + '"') + '</div>';
    el.addEventListener('click', function (e) { var x = e.target.closest('[data-m]'); if (!x) return; s[cle] = x.getAttribute('data-m'); maj(); });
    function maj() { $$('[data-m]', el).forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-m') === s[cle]); }); }
    s['_maj' + cle] = maj;
    return h;
  }

  /* ================================================================= */
  /* Page de titre : pile, lampe, charges qui circulent                   */
  /* ================================================================= */
  SonW.def('heroelec', {
    build: function (el, I) {
      I.s.cv = canvas(el, 560, 250); I.s.d = 0;
      I.s.ch = chemin([[90, 130], [90, 40], [470, 40], [470, 210], [90, 210], [90, 130]]);
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      var eclat = 0.75 + 0.25 * Math.sin(t * 2.2) * Math.sin(t * 0.7);
      s.d += dt * 70;
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      fil(ctx, s.ch); charges(ctx, s.ch, s.d, 34, COL.I);
      generateur(ctx, 90, 125); lampe(ctx, 470, 125, eclat);
      courant(ctx, 260, 40, 0, COL.I, '', 0, 0);
      texte(ctx, 'I', 260, 64, COL.I, 22);
    }
  });

  /* ================================================================= */
  /* Insérer un ampèremètre (étapes = fragments visibles de la diapo)     */
  /* ================================================================= */
  SonW.def('branchement', {
    build: function (el, I) {
      var s = I.s; s.cv = canvas(el, 640, 300); s.d = 0; s.etat = 0; s.k = 0;
      s.ch = chemin([[110, 150], [110, 60], [530, 60], [530, 240], [110, 240], [110, 150]]);
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      var sec = el.closest('section'), etat = sec ? $$('.fragment.visible.cpt', sec).length : 0;
      s.k += (Math.min(2, etat) - s.k) * Math.min(1, dt * 3.2);          // transition douce entre les étapes
      var k1 = Math.min(1, Math.max(0, s.k)), k2 = Math.min(1, Math.max(0, s.k - 1)), ouvert = ease(k1), place = ease(k2);
      var flux = 1 - ouvert + place;                                        // le courant s'arrête quand le circuit est ouvert
      s.d += dt * 70 * Math.max(0, Math.min(1, flux));
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      // fils : le fil du bas (entre x = 250 et x = 390) s'écarte puis laisse la place à l'ampèremètre
      var gx = 320, gap = 26 * ouvert * (1 - place) + 25 * place;
      var hautD = chemin([[110, 150], [110, 60], [530, 60], [530, 240], [gx + gap, 240]]);
      var basG = chemin([[gx - gap, 240], [110, 240], [110, 150]]);
      fil(ctx, hautD); fil(ctx, basG);
      // morceau de fil retiré : il s'envole
      if (ouvert > 0.01 && place < 0.99) {
        ctx.globalAlpha = (1 - ouvert) * 0.9 + 0.1 * (1 - place);
        trait(ctx, [[gx - 24, 240 + 60 * ouvert], [gx + 24, 240 + 60 * ouvert]]);
        ctx.globalAlpha = 1;
      }
      var a = Math.max(0, Math.min(1, flux));
      charges(ctx, hautD, s.d, 30, COL.I, a); charges(ctx, chemin([[gx - gap, 240], [110, 240], [110, 150], [110, 60]]), s.d - hautD.len, 30, COL.I, a);
      generateur(ctx, 110, 150); resistance(ctx, 320, 60, false, false);
      if (place > 0.01) {
        ctx.globalAlpha = place;
        appareil(ctx, gx, 240 + 80 * (1 - place), 'A', Math.PI, -1, '', 0, 0);
        ctx.globalAlpha = 1;
      } else courant(ctx, gx, 240, Math.PI, COL.I, '', 0, 0);
      texte(ctx, 'I', place > 0.5 ? gx + 70 : gx, 212, COL.I, 22);
      if (place > 0.5) courant(ctx, gx + 70, 240, Math.PI, COL.I, '', 0, 0);
    }
  });

  /* ================================================================= */
  /* Circuit en série : même intensité partout                            */
  /* ================================================================= */
  SonW.def('serie', {
    build: function (el, I) {
      var s = I.s; s.mode = el.getAttribute('data-rep') || 'A';
      el.innerHTML = '<div class="ec"><div class="ec-cv"></div><div class="ec-ctrl">' +
        curseur('E', 'Générateur E', 0, 12, 0.5, 6, 'V') + curseur('R1', 'R₁', 10, 400, 10, 100, 'Ω') + curseur('R2', 'R₂', 10, 400, 10, 200, 'Ω') +
        '</div>' + bascule(el, s, 'mode', ['A', 'ampèremètres'], ['F', 'flèches sur les fils']) + '<div class="ec-bilan"></div></div>';
      s.cv = canvas($('.ec-cv', el), 780, 350); s.d = 0;
      s.ch = chemin([[110, 165], [110, 70], [680, 70], [680, 260], [110, 260], [110, 165]]);
      el.addEventListener('input', function () { lireCurseurs(el, s); });
      lireCurseurs(el, s); s._majmode();
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      var Iv = s.E / (s.R1 + s.R2);
      s.d += dt * Iv * 2400;
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      ctx.save(); ctx.translate(0, 12);
      fil(ctx, s.ch); charges(ctx, s.ch, s.d, 30, COL.I);
      generateur(ctx, 110, 165); resistance(ctx, 395, 70, false); resistance(ctx, 680, 165, true);
      texte(ctx, 'R₁', 395, 40, COL.R, 18); texte(ctx, 'R₂', 718, 165, COL.R, 18);
      var v = fI(Iv);
      if (s.mode === 'A') {
        appareil(ctx, 245, 70, 'A', 0, -1, v, 0, -50);
        appareil(ctx, 545, 70, 'A', 0, -1, v, 0, -50);
        appareil(ctx, 395, 260, 'A', Math.PI, 1, v, 0, 50);
      } else {
        courant(ctx, 245, 70, 0, COL.I, 'I = ' + v, 245, 40);
        courant(ctx, 545, 70, 0, COL.I, 'I = ' + v, 545, 40);
        courant(ctx, 395, 260, Math.PI, COL.I, 'I = ' + v, 395, 290);
      }
      ctx.restore();
      var b = 'Même intensité en tout point du circuit : <b class="ci">I = ' + v + '</b>';
      if (b !== s.last) { s.last = b; $('.ec-bilan', el).innerHTML = b; }
    }
  });

  /* ================================================================= */
  /* Loi des nœuds : générateur, lampe et résistance en dérivation        */
  /* ================================================================= */
  SonW.def('derivation', {
    build: function (el, I) {
      var s = I.s; s.schema = el.getAttribute('data-mode') === 'schema'; s.mode = 'F';
      el.innerHTML = '<div class="ec"><div class="ec-cv"></div>' + (s.schema ? '' : '<div class="ec-ctrl">' +
        curseur('E', 'Générateur E', 0, 12, 0.5, 6, 'V') + curseur('RL', 'lampe', 10, 400, 10, 100, 'Ω') + curseur('RR', 'R', 10, 400, 10, 300, 'Ω') +
        '</div>' + bascule(el, s, 'mode', ['F', 'flèches sur les fils'], ['A', 'ampèremètres']) + '<div class="ec-bilan"></div>') + '</div>';
      s.cv = canvas($('.ec-cv', el), 780, 340); s.d = [0, 0, 0];
      var xg = 130, xn = 420, xb = 640, yh = 60, yb = 280;
      s.g = { xg: xg, xn: xn, xb: xb, yh: yh, yb: yb };
      s.ch = [chemin([[xg, 170], [xg, yh], [xn, yh]]), chemin([[xn, yh], [xn, yb]]), chemin([[xn, yh], [xb, yh], [xb, yb], [xn, yb]]), chemin([[xn, yb], [xg, yb], [xg, 170]])];
      if (s.schema) { s.E = 6; s.RL = 100; s.RR = 200; }
      else { el.addEventListener('input', function () { lireCurseurs(el, s); }); lireCurseurs(el, s); s._majmode(); }
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, g = s.g, dt = horloge(s, t);
      var IL = s.E / s.RL, IR = s.E / s.RR, IG = IL + IR, k = 900;
      s.d[0] += dt * IG * k; s.d[1] += dt * IL * k; s.d[2] += dt * IR * k;
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      ctx.save(); ctx.translate(0, 24);                                   // place pour les étiquettes du haut
      s.ch.forEach(function (c) { fil(ctx, c); });
      charges(ctx, s.ch[0], s.d[0], 30); charges(ctx, s.ch[1], s.d[1], 30); charges(ctx, s.ch[2], s.d[2], 30); charges(ctx, s.ch[3], s.d[0], 30);
      ctx.fillStyle = '#fff'; [[g.xn, g.yh], [g.xn, g.yb]].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], 6, 0, 2 * Math.PI); ctx.fill(); });
      generateur(ctx, g.xg, 170); lampe(ctx, g.xn, 175, Math.min(1, IL * 8)); resistance(ctx, g.xb, 175, true);
      texte(ctx, 'lampe', g.xn - 56, 175, '#fff', 16); texte(ctx, 'R', g.xb + 34, 175, COL.R, 18);
      var sch = s.schema, vG = sch ? '' : ' = ' + fI(IG), vL = sch ? '' : ' = ' + fI(IL), vR = sch ? '' : ' = ' + fI(IR);
      if (s.mode === 'A' && !sch) {
        appareil(ctx, 280, g.yh, 'A', 0, -1, 'I_G' + vG, 0, -48);
        appareil(ctx, g.xn, 112, 'A', Math.PI / 2, 1, 'I_L' + vL, -95, 0);
        appareil(ctx, 530, g.yh, 'A', 0, -1, 'I_R' + vR, 0, -48);
      } else {
        courant(ctx, 280, g.yh, 0, COUL3[0], 'I_G' + vG, 280, g.yh - 30);
        courant(ctx, g.xn, 112, Math.PI / 2, COUL3[1], 'I_L' + vL, g.xn - (sch ? 34 : 70), 112);
        courant(ctx, 530, g.yh, 0, COUL3[2], 'I_R' + vR, 530, g.yh - 30);
      }
      ctx.restore();
      if (!sch) {
        var b = 'Loi des nœuds : <b class="ci">I<sub>G</sub> = I<sub>L</sub> + I<sub>R</sub> = ' + fI(IL) + ' + ' + fI(IR) + ' = ' + fI(IG) + '</b>';
        if (b !== s.last) { s.last = b; $('.ec-bilan', el).innerHTML = b; }
      }
    }
  });

  /* ================================================================= */
  /* Loi des mailles : générateur, lampe et résistance en série           */
  /* ================================================================= */
  SonW.def('mailles', {
    build: function (el, I) {
      var s = I.s; s.schema = el.getAttribute('data-mode') === 'schema'; s.mode = s.schema ? 'F' : 'V';
      el.innerHTML = '<div class="ec"><div class="ec-cv"></div>' + (s.schema ? '' : '<div class="ec-ctrl">' +
        curseur('E', 'Générateur E', 0, 12, 0.5, 6, 'V') + curseur('RL', 'lampe', 10, 400, 10, 100, 'Ω') + curseur('RR', 'R', 10, 400, 10, 200, 'Ω') +
        '</div>' + bascule(el, s, 'mode', ['V', 'voltmètres'], ['F', 'flèches de tension']) + '<div class="ec-bilan"></div>') + '</div>';
      s.cv = canvas($('.ec-cv', el), 780, 380); s.d = 0;
      s.ch = chemin([[260, 190], [260, 45], [480, 45], [480, 335], [260, 335], [260, 190]]);
      if (s.schema) { s.E = 6; s.RL = 100; s.RR = 200; }
      else { el.addEventListener('input', function () { lireCurseurs(el, s); }); lireCurseurs(el, s); s._majmode(); }
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      var Iv = s.E / (s.RL + s.RR), UL = s.RL * Iv, UR = s.RR * Iv;
      s.d += dt * Iv * 2400;
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      fil(ctx, s.ch); charges(ctx, s.ch, s.d, 30, COL.I);
      var sch = s.schema, vG = sch ? '' : ' = ' + fU(s.E), vL = sch ? '' : ' = ' + fU(UL), vR = sch ? '' : ' = ' + fU(UR);
      if (s.mode === 'V' && !sch) {
        // voltmètres en dérivation, tout près des dipôles : borne V du côté de la flèche de tension (en haut), COM en bas
        trait(ctx, [[260, 125], [165, 125], [165, 165]], 2.4); trait(ctx, [[165, 215], [165, 255], [260, 255]], 2.4);
        trait(ctx, [[480, 70], [570, 70], [570, 103]], 2.4); trait(ctx, [[570, 153], [570, 182], [480, 182]], 2.4);
        trait(ctx, [[480, 205], [570, 205], [570, 233]], 2.4); trait(ctx, [[570, 283], [570, 312], [480, 312]], 2.4);
        ctx.fillStyle = '#fff'; [[260, 125], [260, 255], [480, 70], [480, 182], [480, 205], [480, 312]].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], 4.5, 0, 2 * Math.PI); ctx.fill(); });
      }
      generateur(ctx, 260, 190); lampe(ctx, 480, 128, Math.min(1, Iv * 25)); resistance(ctx, 480, 258, true);
      texte(ctx, 'lampe', 425, 128, '#fff', 16); texte(ctx, 'R', 448, 258, COL.R, 18);
      if (s.mode === 'V' && !sch) {
        appareil(ctx, 165, 190, 'V', Math.PI / 2, 1, 'U_G' + vG, 0, 100);
        appareil(ctx, 570, 128, 'V', Math.PI / 2, -1, 'U_L' + vL, 125, 0);
        appareil(ctx, 570, 258, 'V', Math.PI / 2, -1, 'U_R' + vR, 125, 0);
      } else {
        fleche(ctx, 212, 300, 212, 80, COUL3[0], 'U_G' + vG, sch ? 172 : 120, 190);
        fleche(ctx, 530, 152, 530, 104, COUL3[1], 'U_L' + vL, sch ? 572 : 620, 128);
        fleche(ctx, 530, 290, 530, 226, COUL3[2], 'U_R' + vR, sch ? 572 : 620, 258);
      }
      if (!sch) {
        var b = 'Loi des mailles : <b class="cu">U<sub>G</sub> = U<sub>L</sub> + U<sub>R</sub> = ' + fr(UL, 2) + ' + ' + fr(UR, 2) + ' = ' + fr(UL + UR, 2) + ' V</b>';
        if (b !== s.last) { s.last = b; $('.ec-bilan', el).innerHTML = b; }
      }
    }
  });

  /* ================================================================= */
  /* Schémas fixes (avec les charges qui circulent)                       */
  /* ================================================================= */
  function del(ctx, x, y) {                                        // diode électroluminescente (horizontale)
    masque(ctx, x, y, 44, 40);
    ctx.fillStyle = 'rgba(255,123,192,.18)'; ctx.strokeStyle = COL.R; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 14, y - 16); ctx.lineTo(x - 14, y + 16); ctx.lineTo(x + 14, y); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 14, y - 16); ctx.lineTo(x + 14, y + 16); ctx.stroke();
    fleche(ctx, x + 2, y - 20, x + 16, y - 34, '#ffe066'); fleche(ctx, x + 12, y - 16, x + 26, y - 30, '#ffe066');
  }
  SonW.def('schema', {
    build: function (el, I) {
      var s = I.s; s.t = el.getAttribute('data-t'); s.d = 0;
      if (s.t === 'tensder') { s.cv = canvas(el, 600, 250); }
      else {
        s.cv = canvas(el, 800, 340);
        s.ch = chemin([[170, 170], [170, 60], [520, 60], [520, 280], [170, 280], [170, 170]]);
      }
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t);
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      if (s.t === 'tensder') {
        trait(ctx, [[20, 125], [110, 125]]); trait(ctx, [[490, 125], [580, 125]]);
        trait(ctx, [[110, 82], [110, 168], [490, 168], [490, 82], [110, 82]]);
        ctx.fillStyle = '#fff'; [[110, 125], [490, 125]].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, 2 * Math.PI); ctx.fill(); });
        [200, 300, 400].forEach(function (x) { lampe(ctx, x, 82, 0); }); lampe(ctx, 300, 168, 0);
        fleche(ctx, 150, 36, 450, 36, '#7be0c4', 'U_2', 300, 16); fleche(ctx, 220, 212, 380, 212, '#6fb0ff', 'U_1', 300, 234);
        return;
      }
      s.d += dt * 55;
      ctx.save(); ctx.translate(100, 0);
      fil(ctx, s.ch); charges(ctx, s.ch, s.d, 32, COL.I);
      trait(ctx, [[520, 105], [640, 105], [640, 145]], 2.4); trait(ctx, [[640, 195], [640, 235], [520, 235]], 2.4);
      ctx.fillStyle = '#fff'; [[520, 105], [520, 235]].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], 4.5, 0, 2 * Math.PI); ctx.fill(); });
      if (s.t === 'montage1') {
        generateurG(ctx, 170, 170, true);
        texte(ctx, 'générateur de tension', 82, 150, '#cfd6f5', 14, 'right'); texte(ctx, 'ou de courant variable', 82, 170, '#cfd6f5', 14, 'right');
      } else {
        generateurG(ctx, 170, 170, false);
        texte(ctx, 'générateur de', 112, 160, '#cfd6f5', 14, 'right'); texte(ctx, 'tension fixe', 112, 180, '#cfd6f5', 14, 'right');
        resistance(ctx, 345, 280, false, true);
        texte(ctx, 'résistance variable (rhéostat)', 345, 322, '#cfd6f5', 14);
      }
      appareil(ctx, 345, 60, 'A', 0, -1, '', 0, 0);
      inconnu(ctx, 520, 170); texte(ctx, 'dipôle étudié', 466, 112, '#cfd6f5', 14, 'right');
      appareil(ctx, 640, 170, 'V', Math.PI / 2, 1, '', 0, 0);
      courant(ctx, 250, 60, 0, COL.I, '', 0, 0); texte(ctx, 'I', 250, 36, COL.I, 20);
      fleche(ctx, 478, 215, 478, 128, COL.U); texte(ctx, 'U', 460, 172, COL.U, 22, 'center', 800);
      ctx.restore();
    }
  });

  /* ================================================================= */
  /* Caractéristiques de quatre dipôles particuliers                      */
  /* ================================================================= */
  var CARAC = {
    gen: { x: ['I', 'A', 0.2, 0.05, 2], y: ['U', 'V', 10, 2, 0], f: function () { return 6; }, sym: 'gen',
      txt: 'La tension reste la même (6 V) quelle que soit l’intensité débitée : c’est un générateur <b>idéal</b> de tension.' },
    ohm: { x: ['I', 'mA', 10, 2, 0], y: ['U', 'V', 20, 5, 0], f: function (i) { return 2 * i; }, sym: 'ohm',
      txt: 'Une droite qui passe par l’origine : <b>U et I sont proportionnelles</b> (loi d’Ohm, ici R = 2 kΩ).' },
    lampe: { x: ['I', 'A', 0.1, 0.02, 2], y: ['U', 'V', 5, 1, 0], f: function (i) { return 30 * i + 1800 * i * i * i; }, sym: 'lampe',
      txt: 'Ce n’est pas une droite : la résistance de la lampe <b>augmente quand le filament chauffe</b>.' },
    del: { x: ['U', 'V', 2.5, 0.5, 1], y: ['I', 'mA', 20, 5, 0], f: function (u) { return 0.0002 * Math.exp(u / 0.218); }, sym: 'del',
      txt: 'Presque aucun courant <b>en dessous d’une tension seuil</b> (≈ 2 V), puis l’intensité augmente très vite. Attention : c’est I en fonction de U.' }
  };
  SonW.def('carac', {
    build: function (el, I) {
      var s = I.s; s.D = CARAC[el.getAttribute('data-d')] || CARAC.ohm;
      el.innerHTML = '<div class="ca"><div class="ca-cv"></div><div class="ca-txt">' + s.D.txt + '</div></div>';
      s.cv = canvas($('.ca-cv', el), 760, 380); s.t0 = null;
    },
    enter: function (el, I) { I.s.t0 = null; },
    tick: function (el, I, t) {
      var s = I.s, D = s.D, ctx = s.cv.ctx, w = s.cv.w, h = s.cv.h;
      if (s.t0 === null) s.t0 = t;
      var u = (t - s.t0) / 1.8, p = Math.min(1, ease(Math.min(1, u)));
      var x0 = 80, y0 = h - 50, x1 = w - 40, y1 = 26, xm = D.x[2], ym = D.y[2];
      var X = function (v) { return x0 + (x1 - x0) * v / xm; }, Y = function (v) { return y0 - (y0 - y1) * v / ym; };
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255,255,255,.09)'; ctx.lineWidth = 1;
      var k, n;
      for (k = 0; k <= xm + 1e-9; k += D.x[3]) { ctx.beginPath(); ctx.moveTo(X(k), y0); ctx.lineTo(X(k), y1); ctx.stroke(); }
      for (k = 0; k <= ym + 1e-9; k += D.y[3]) { ctx.beginPath(); ctx.moveTo(x0, Y(k)); ctx.lineTo(x1, Y(k)); ctx.stroke(); }
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x0, y1 - 8); ctx.lineTo(x0, y0); ctx.lineTo(x1 + 10, y0); ctx.stroke();
      for (k = D.x[3]; k <= xm + 1e-9; k += D.x[3]) texte(ctx, fr(k, D.x[4]), X(k), y0 + 18, 'rgba(255,255,255,.8)', 15);
      for (k = D.y[3]; k <= ym + 1e-9; k += D.y[3]) texte(ctx, fr(k, D.y[4]), x0 - 12, Y(k), 'rgba(255,255,255,.8)', 15, 'right');
      texte(ctx, D.x[0] + ' (' + D.x[1] + ')', x1 - 10, y0 + 40, '#fff', 16, 'right'); texte(ctx, D.y[0] + ' (' + D.y[1] + ')', x0 + 10, y1 - 10, '#fff', 16, 'left');
      // courbe tracée progressivement
      ctx.strokeStyle = COL.R; ctx.lineWidth = 4; ctx.shadowColor = COL.R; ctx.shadowBlur = 10; ctx.lineJoin = 'round';
      ctx.beginPath(); n = 200;
      for (k = 0; k <= n * p; k++) { var xv = xm * k / n, yv = Math.min(ym * 1.02, D.f(xv)); if (k) ctx.lineTo(X(xv), Y(yv)); else ctx.moveTo(X(xv), Y(yv)); }
      ctx.stroke(); ctx.shadowBlur = 0;
      // un point de fonctionnement qui se promène sur la courbe
      if (u > 1.2) {
        var q = 0.5 - 0.42 * Math.cos((t - s.t0 - 1.2) * 0.8), xv2 = xm * q, yv2 = D.f(xv2);
        if (D.sym === 'del') { yv2 = Math.min(ym, yv2); }
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(xv2), Y(yv2), 7, 0, 2 * Math.PI); ctx.fill();
        ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(X(xv2), Y(yv2)); ctx.lineTo(X(xv2), y0); ctx.moveTo(X(xv2), Y(yv2)); ctx.lineTo(x0, Y(yv2)); ctx.stroke(); ctx.setLineDash([]);
        var lab = D.x[0] + ' = ' + fr(xv2, D.x[4] + 1) + ' ' + D.x[1] + '  ;  ' + D.y[0] + ' = ' + fr(yv2, 2) + ' ' + D.y[1];
        etiquette(ctx, lab, Math.min(x1 - 140, Math.max(x0 + 150, X(xv2))), Math.max(y1 + 20, Y(yv2) - 34), '#fff');
      }
      // symbole du dipôle
      var sx = x0 + 70, sy = y1 + 46;
      ctx.fillStyle = 'rgba(10,14,40,.85)'; rrect(ctx, sx - 52, sy - 36, 104, 72, 14); ctx.fill();
      trait(ctx, [[sx - 46, sy], [sx + 46, sy]]);
      if (D.sym === 'gen') { ctx.save(); ctx.translate(sx, sy); ctx.rotate(-Math.PI / 2); generateur(ctx, 0, 0); ctx.restore(); }
      else if (D.sym === 'ohm') resistance(ctx, sx, sy, false);
      else if (D.sym === 'lampe') lampe(ctx, sx, sy, 0.6);
      else del(ctx, sx, sy);
    }
  });

  /* ================================================================= */
  /* Point de fonctionnement : pile + récepteur                           */
  /* ================================================================= */
  SonW.def('pfonct', {
    build: function (el, I) {
      var s = I.s; s.rec = 'lampe'; s.d = 0;
      el.innerHTML = '<div class="pf2"><div class="pf2-cv"></div><div class="ec-ctrl">' +
        curseur('E', 'pile : E', 3, 12, 0.5, 9, 'V') + curseur('r', 'r', 0, 6, 0.1, 1.5, 'Ω') +
        '<span class="pf2-rec">' + btn('lampe', '', 'data-r="lampe"') + btn('dipôle ohmique', '', 'data-r="ohm"') + '</span>' +
        curseur('R', 'R', 2, 30, 0.5, 8, 'Ω') + '</div><div class="ec-bilan"></div></div>';
      s.cv = canvas($('.pf2-cv', el), 860, 380);
      s.ch = chemin([[80, 200], [80, 90], [210, 90], [210, 310], [80, 310], [80, 200]]);
      el.addEventListener('input', function () { lireCurseurs(el, s); });
      el.addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (!b) return; s.rec = b.getAttribute('data-r'); maj(); });
      function maj() { $$('[data-r]', el).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-r') === s.rec); }); $('[data-k="R"]', el).closest('label').style.opacity = s.rec === 'ohm' ? 1 : .35; }
      lireCurseurs(el, s); maj();
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, w = s.cv.w, h = s.cv.h, dt = horloge(s, t);
      var urec = s.rec === 'lampe' ? function (i) { return 4 * i + 6 * i * i * i; } : function (i) { return s.R * i; };
      var upile = function (i) { return s.E - s.r * i; };
      var a = 0, b = 2, m, k;                                          // intersection : upile(I) = urec(I)
      for (k = 0; k < 50; k++) { m = (a + b) / 2; if (upile(m) - urec(m) > 0) a = m; else b = m; }
      var IF = m, UF = urec(IF);
      s.d += dt * IF * 90;
      ctx.clearRect(0, 0, w, h);
      // circuit
      fil(ctx, s.ch); charges(ctx, s.ch, s.d, 30, COL.I);
      generateur(ctx, 80, 200);
      if (s.rec === 'lampe') lampe(ctx, 210, 200, Math.min(1, IF * 1.1)); else resistance(ctx, 210, 200, true);
      courant(ctx, 145, 90, 0, COL.I, 'I = ' + fr(IF, 2) + ' A', 145, 58);
      fleche(ctx, 255, 250, 255, 150, COL.U, 'U = ' + fr(UF, 2) + ' V', 255, 120);
      // graphe
      var x0 = 360, y0 = h - 48, x1 = w - 30, y1 = 24, Im = 1.2, Um = 12;
      var X = function (v) { return x0 + (x1 - x0) * v / Im; }, Y = function (v) { return y0 - (y0 - y1) * v / Um; };
      ctx.strokeStyle = 'rgba(255,255,255,.09)'; ctx.lineWidth = 1;
      for (k = 0; k <= Im + 1e-9; k += 0.2) { ctx.beginPath(); ctx.moveTo(X(k), y0); ctx.lineTo(X(k), y1); ctx.stroke(); }
      for (k = 0; k <= Um; k += 2) { ctx.beginPath(); ctx.moveTo(x0, Y(k)); ctx.lineTo(x1, Y(k)); ctx.stroke(); }
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x0, y1 - 8); ctx.lineTo(x0, y0); ctx.lineTo(x1 + 10, y0); ctx.stroke();
      for (k = 0.2; k <= Im + 1e-9; k += 0.2) texte(ctx, fr(k, 1), X(k), y0 + 18, 'rgba(255,255,255,.8)', 15);
      for (k = 2; k <= Um; k += 2) texte(ctx, String(k), x0 - 12, Y(k), 'rgba(255,255,255,.8)', 15, 'right');
      texte(ctx, 'I (A)', x1, y0 + 36, '#fff', 16, 'right'); texte(ctx, 'U (V)', x0 + 8, y1 - 10, '#fff', 16, 'left');
      function courbe(f, col, lab) {
        ctx.strokeStyle = col; ctx.lineWidth = 3.5; ctx.beginPath(); var st = false;
        for (var j = 0; j <= 240; j++) { var iv = Im * j / 240, uv = f(iv); if (uv < -0.2 || uv > Um * 1.02) { st = false; continue; } if (st) ctx.lineTo(X(iv), Y(uv)); else { ctx.moveTo(X(iv), Y(uv)); st = true; } }
        ctx.stroke();
      }
      courbe(upile, '#ff6fb5'); courbe(urec, '#5fa8ff');
      texte(ctx, 'caractéristique de la pile', X(0.05), Y(upile(0.05)) - 14, '#ff8cc6', 15, 'left');
      var il = 0.25; texte(ctx, 'caractéristique ' + (s.rec === 'lampe' ? 'de la lampe' : 'du dipôle ohmique'), X(il) + 14, Y(urec(il)) + 16, '#8cc0ff', 15, 'left');
      // point de fonctionnement
      ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(X(IF), Y(UF)); ctx.lineTo(X(IF), y0); ctx.moveTo(X(IF), Y(UF)); ctx.lineTo(x0, Y(UF)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#ffc43a'; ctx.shadowColor = '#ffc43a'; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(X(IF), Y(UF), 8, 0, 2 * Math.PI); ctx.fill(); ctx.shadowBlur = 0;
      etiquette(ctx, 'point de fonctionnement', Math.min(x1 - 110, X(IF) + 10), Math.max(y1 + 16, Y(UF) - 30), '#ffc43a', true);
      var bl = 'Point de fonctionnement : <b class="ci">I = ' + fr(IF, 2) + ' A</b> et <b class="cu">U = ' + fr(UF, 2) + ' V</b> (coordonnées de l’intersection des deux caractéristiques)';
      if (bl !== s.last) { s.last = bl; $('.ec-bilan', el).innerHTML = bl; }
    }
  });

  /* ================================================================= */
  /* L'ampèremètre et ses calibres                                        */
  /* ================================================================= */
  var CAL = [['10 A', 10, 'A', 2, '10 A'], ['200 m', 0.2, 'mA', 1, 'mA'], ['20 m', 0.02, 'mA', 2, 'mA'], ['2 m', 0.002, 'mA', 3, 'mA']];
  var VALS = [['0,25 A', 0.25], ['1,8 A', 1.8], ['85 mA', 0.085], ['12 mA', 0.012], ['0,6 mA', 0.0006]];
  SonW.def('calibre', {
    build: function (el, I) {
      var s = I.s; s.v = 0.25; s.c = 0;
      el.innerHTML = '<div class="cal"><div class="cal-mm"><div class="cal-ecran"><span class="cal-aff"></span><span class="cal-u"></span></div>' +
        '<div class="cal-sel">' + CAL.map(function (c, i) { return btn(c[0], '', 'data-c="' + i + '"'); }).join('') + '</div>' +
        '<div class="cal-bornes"><span class="b10">10 A<small>fusible 10 A</small></span><span class="bma">mA<small>petit fusible</small></span><span class="bcom">COM</span></div></div>' +
        '<div class="cal-d"><div class="w-row"><span class="w-lab">intensité réelle :</span>' + VALS.map(function (v, i) { return btn(v[0], '', 'data-v="' + i + '"'); }).join('') + btn('🎲', '', 'data-r="1"') + '</div>' +
        '<div class="cal-msg"></div></div></div>';
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.getAttribute('data-c') != null) s.c = +b.getAttribute('data-c');
        else if (b.getAttribute('data-v') != null) { s.v = VALS[+b.getAttribute('data-v')][1]; s.c = 0; s.cache = false; }
        else if (b.getAttribute('data-r')) { s.v = [0.0042, 0.031, 0.47, 0.16, 0.0013, 2.4, 0.075][Math.floor(Math.random() * 7)]; s.c = 0; s.cache = true; }
        maj();
      });
      function maj() {
        var c = CAL[s.c], hors = s.v > c[1] * 0.9995, aff = $('.cal-aff', el);
        $$('.cal-sel .w-btn', el).forEach(function (b, k) { b.classList.toggle('on', k === s.c); });
        $('.b10', el).classList.toggle('on', s.c === 0); $('.bma', el).classList.toggle('on', s.c > 0);
        var lu = c[2] === 'A' ? s.v : s.v * 1000;
        aff.classList.toggle('hors', hors);
        aff.textContent = hors ? '1' : lu.toFixed(c[3]);
        $('.cal-u', el).textContent = hors ? '' : c[2];
        var m, suiv = CAL[s.c + 1];
        if (hors) m = '⚠ <b>Hors calibre</b> : le « 1 » seul à gauche signale que l’intensité dépasse le calibre de ' + c[0].replace(' m', ' mA') + '. Il faut <b>remonter</b> d’un calibre.';
        else if (suiv && s.v < suiv[1]) m = 'Lecture : <b>' + fr(lu, c[3]) + ' ' + c[2] + '</b>. La valeur est inférieure au calibre suivant (' + suiv[0].replace(' m', ' mA') + ') : on peut <b>descendre</b> d’un calibre pour gagner en précision.';
        else m = 'Lecture : <b>' + fr(lu, c[3]) + ' ' + c[2] + '</b>. ' + (suiv ? 'Le calibre suivant (' + suiv[0].replace(' m', ' mA') + ') est trop petit : c’est le <b>meilleur calibre</b>.' : 'C’est le plus petit calibre.');
        if (s.c === 0 && !hors) m += '<br><span class="cal-p">On commence toujours par la borne 10 A (gros fusible) et le plus grand calibre.</span>';
        $('.cal-msg', el).innerHTML = m;
      }
      maj();
    }
  });

  /* briques réutilisées par les autres scripts d'électricité (thermistance.js) */
  SonW.elec = { COL: COL, CARAC: CARAC, $: $, $$: $$, fr: fr, ease: ease, canvas: canvas, horloge: horloge, chemin: chemin, fil: fil, trait: trait, charges: charges, texte: texte,
    rrect: rrect, etiquette: etiquette, generateurG: generateurG, resistance: resistance, appareil: appareil, courant: courant };
})();
