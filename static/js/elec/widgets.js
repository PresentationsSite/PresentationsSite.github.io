/*
 * Présentation « Électricité » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 *
 *   heroelec    page de titre : un circuit simple (pile, lampe), les charges circulent, la lampe brille
 *   serie       circuit en série (générateur, R1, R2) : même intensité partout, U1 + U2 = E (loi des mailles)
 *   derivation  deux branches en dérivation : I = I1 + I2 (loi des nœuds), même tension aux bornes des branches
 *   calibre     l'ampèremètre et ses calibres : lecture, hors calibre (« 1 » à gauche), quand descendre
 *   ohm         tracé point par point de la caractéristique U = f(I) d'un dipôle ohmique, puis modélisation
 *
 * Convention des dessins : le courant (sens conventionnel) sort par la borne + du générateur ;
 * les points qui circulent ont une densité fixe, leur vitesse est proportionnelle à l'intensité.
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  var COL = { fil: 'rgba(230,236,255,.85)', I: '#5fd0ff', U: '#ffc43a', R: '#ff7bc0', ok: '#4cf09a' };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function btn(txt, cls, attrs) { return '<button type="button" class="w-btn ' + (cls || '') + '" ' + (attrs || '') + '>' + txt + '</button>'; }
  function fr(x, d) { return Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  /* intensité lisible : 0,012 A → « 12 mA » */
  function fI(i) { return Math.abs(i) < 1 ? fr(i * 1000, i * 1000 < 10 ? 1 : 0) + ' mA' : fr(i, 2) + ' A'; }
  function fU(u) { return fr(u, u < 10 ? 2 : 1) + ' V'; }

  function canvas(el, w, h) {
    var c = document.createElement('canvas'), r = Math.min(2.5, (window.devicePixelRatio || 1) * 1.5);
    c.width = Math.round(w * r); c.height = Math.round(h * r); c.style.width = w + 'px'; c.style.height = h + 'px';
    el.appendChild(c); var ctx = c.getContext('2d'); ctx.scale(r, r);
    return { c: c, ctx: ctx, w: w, h: h };
  }

  /* ---------- chemins (lignes brisées) et charges qui circulent ---------- */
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
  function fil(ctx, ch) {
    ctx.strokeStyle = COL.fil; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ch.pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
  }
  /* charges : espacement fixe (pas), décalage = position parcourue (s'accumule avec l'intensité) */
  function charges(ctx, ch, decal, pas, col) {
    ctx.fillStyle = col || COL.I;
    for (var d = decal % pas; d < ch.len; d += pas) {
      var p = point(ch, d);
      ctx.globalAlpha = .25; ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, 2 * Math.PI); ctx.fill();
      ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(p[0], p[1], 3.4, 0, 2 * Math.PI); ctx.fill();
    }
  }

  /* ---------- symboles normalisés ---------- */
  function masque(ctx, x, y, w, h) { ctx.fillStyle = '#0b0e24'; ctx.fillRect(x - w / 2, y - h / 2, w, h); }
  function texte(ctx, t, x, y, col, taille, al) {
    ctx.fillStyle = col || '#fff'; ctx.font = '600 ' + (taille || 18) + 'px Outfit, sans-serif'; ctx.textAlign = al || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, x, y);
  }
  /* générateur (vertical) : grand trait = borne +, en haut */
  function generateur(ctx, x, y) {
    masque(ctx, x, y, 40, 26);
    ctx.strokeStyle = '#fff'; ctx.lineCap = 'butt';
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 22, y - 7); ctx.lineTo(x + 22, y - 7); ctx.stroke();
    ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - 11, y + 7); ctx.lineTo(x + 11, y + 7); ctx.stroke();
    texte(ctx, '+', x - 34, y - 14, '#ff8a7a', 20); texte(ctx, '−', x - 34, y + 16, '#8ab4ff', 20);
  }
  function resistance(ctx, x, y, vertical, nom) {
    var w = vertical ? 26 : 64, h = vertical ? 64 : 26;
    masque(ctx, x, y, w + 4, h + 4);
    ctx.fillStyle = 'rgba(255,123,192,.16)'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
    ctx.strokeStyle = COL.R; ctx.lineWidth = 3; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
    if (nom) texte(ctx, nom, vertical ? x - 34 : x, vertical ? y : y - 30, COL.R, 18);
  }
  function lampe(ctx, x, y, eclat) {
    if (eclat > 0.01) {
      var g = ctx.createRadialGradient(x, y, 4, x, y, 70 * eclat + 20);
      g.addColorStop(0, 'rgba(255,240,170,' + (0.9 * eclat) + ')'); g.addColorStop(1, 'rgba(255,200,60,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 70 * eclat + 20, 0, 2 * Math.PI); ctx.fill();
    }
    ctx.fillStyle = '#0b0e24'; ctx.beginPath(); ctx.arc(x, y, 18, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 18, 0, 2 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 12.7, y - 12.7); ctx.lineTo(x + 12.7, y + 12.7); ctx.moveTo(x + 12.7, y - 12.7); ctx.lineTo(x - 12.7, y + 12.7); ctx.stroke();
  }
  /* appareil de mesure (A ou V) avec sa valeur dans une étiquette */
  function appareil(ctx, x, y, lettre, val, col, dx, dy) {
    ctx.fillStyle = '#0b0e24'; ctx.beginPath(); ctx.arc(x, y, 16, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 16, 0, 2 * Math.PI); ctx.stroke();
    texte(ctx, lettre, x, y + 1, col, 18);
    if (val) {
      var tx = x + (dx || 0), ty = y + (dy || 0);
      ctx.font = '800 17px Outfit, sans-serif'; var w = ctx.measureText(val).width + 18;
      ctx.fillStyle = 'rgba(10,14,40,.92)'; ctx.strokeStyle = col; ctx.lineWidth = 1.5;
      rrect(ctx, tx - w / 2, ty - 14, w, 28, 10); ctx.fill(); ctx.stroke();
      texte(ctx, val, tx, ty + 1, col, 17);
    }
  }
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  /* flèche de tension (à côté d'un dipôle), de a vers b */
  function fleche(ctx, ax, ay, bx, by, col, lab, lx, ly) {
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    var a = Math.atan2(by - ay, bx - ax);
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 12 * Math.cos(a - .4), by - 12 * Math.sin(a - .4)); ctx.lineTo(bx - 12 * Math.cos(a + .4), by - 12 * Math.sin(a + .4)); ctx.closePath(); ctx.fill();
    if (lab) {
      ctx.font = '800 17px Outfit, sans-serif'; var w = ctx.measureText(lab).width + 16;
      ctx.fillStyle = 'rgba(10,14,40,.92)'; ctx.strokeStyle = col; ctx.lineWidth = 1.5; rrect(ctx, lx - w / 2, ly - 14, w, 28, 10); ctx.fill(); ctx.stroke();
      texte(ctx, lab, lx, ly + 1, col, 17);
    }
  }
  function curseur(cle, lab, min, max, pas, val, unite) {
    return '<label class="ec-sl"><span class="w-lab">' + lab + '</span><input class="w-range" type="range" data-k="' + cle + '" min="' + min + '" max="' + max + '" step="' + pas + '" value="' + val + '" aria-label="' + lab + '"><b class="v" data-v="' + cle + '"></b><span class="u">' + unite + '</span></label>';
  }
  function lireCurseurs(el, s) {
    $$('input[data-k]', el).forEach(function (r) { s[r.getAttribute('data-k')] = +r.value; var v = $('[data-v="' + r.getAttribute('data-k') + '"]', el); if (v) v.textContent = fr(+r.value, +r.step < 1 ? 1 : 0); });
  }

  /* ================================================================= */
  /* Page de titre : pile, lampe, charges qui circulent                   */
  /* ================================================================= */
  SonW.def('heroelec', {
    build: function (el, I) {
      I.s.cv = canvas(el, 560, 250); I.s.d = 0; I.s.tp = null;
      I.s.ch = chemin([[90, 130], [90, 40], [470, 40], [470, 210], [90, 210], [90, 130]]);
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx; if (s.tp === null) s.tp = t;
      var dt = Math.min(.05, t - s.tp); s.tp = t;
      var eclat = 0.75 + 0.25 * Math.sin(t * 2.2) * Math.sin(t * 0.7);
      s.d += dt * 70;
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      fil(ctx, s.ch); charges(ctx, s.ch, s.d, 34, COL.I);
      generateur(ctx, 90, 125); lampe(ctx, 470, 125, eclat);
      fleche(ctx, 210, 70, 300, 70, COL.I, '', 0, 0);
      texte(ctx, 'I', 255, 90, COL.I, 22);
    }
  });

  /* ================================================================= */
  /* Circuit en série                                                     */
  /* ================================================================= */
  SonW.def('serie', {
    build: function (el, I) {
      var s = I.s;
      el.innerHTML = '<div class="ec"><div class="ec-cv"></div><div class="ec-ctrl">' +
        curseur('E', 'Générateur E', 0, 12, 0.5, 6, 'V') + curseur('R1', 'R₁', 10, 400, 10, 100, 'Ω') + curseur('R2', 'R₂', 10, 400, 10, 200, 'Ω') +
        '</div><div class="ec-bilan"></div></div>';
      s.cv = canvas($('.ec-cv', el), 780, 330); s.d = 0; s.tp = null;
      // boucle : du + du générateur (gauche, en haut) vers R1 (haut), R2 (droite), retour par le bas
      s.ch = chemin([[90, 165], [90, 60], [690, 60], [690, 270], [90, 270], [90, 165]]);
      el.addEventListener('input', function () { lireCurseurs(el, s); });
      lireCurseurs(el, s);
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx; if (s.tp === null) s.tp = t;
      var dt = Math.min(.05, t - s.tp); s.tp = t;
      var Iv = s.E / (s.R1 + s.R2), U1 = s.R1 * Iv, U2 = s.R2 * Iv;
      s.d += dt * Iv * 2400;                                   // vitesse ∝ intensité
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      fil(ctx, s.ch); charges(ctx, s.ch, s.d, 30, COL.I);
      generateur(ctx, 90, 165); resistance(ctx, 390, 60, false, 'R₁'); resistance(ctx, 690, 165, true, '');
      texte(ctx, 'R₂', 730, 165, COL.R, 18);
      // trois ampèremètres : avant R1, entre R1 et R2, après R2
      appareil(ctx, 220, 60, 'A', fI(Iv), COL.I, 0, -32);
      appareil(ctx, 560, 60, 'A', fI(Iv), COL.I, 0, -32);
      appareil(ctx, 400, 270, 'A', fI(Iv), COL.I, 0, 32);
      // tensions
      fleche(ctx, 430, 100, 350, 100, COL.U, 'U₁ = ' + fU(U1), 390, 128);
      fleche(ctx, 650, 205, 650, 125, COL.U, 'U₂ = ' + fU(U2), 585, 165);
      fleche(ctx, 135, 205, 135, 125, COL.U, 'E = ' + fU(s.E), 200, 165);
      var b = 'Même intensité partout : <b class="ci">I = ' + fI(Iv) + '</b> · loi des mailles : <b class="cu">U₁ + U₂ = ' + fr(U1, 2) + ' + ' + fr(U2, 2) + ' = ' + fr(U1 + U2, 2) + ' V = E</b>';
      if (b !== s.last) { s.last = b; $('.ec-bilan', el).innerHTML = b; }
    }
  });

  /* ================================================================= */
  /* Deux branches en dérivation                                          */
  /* ================================================================= */
  SonW.def('derivation', {
    build: function (el, I) {
      var s = I.s;
      el.innerHTML = '<div class="ec"><div class="ec-cv"></div><div class="ec-ctrl">' +
        curseur('E', 'Générateur E', 0, 12, 0.5, 6, 'V') + curseur('R1', 'R₁', 10, 400, 10, 100, 'Ω') + curseur('R2', 'R₂', 10, 400, 10, 300, 'Ω') +
        '</div><div class="ec-bilan"></div></div>';
      s.cv = canvas($('.ec-cv', el), 780, 330); s.d = [0, 0, 0]; s.tp = null;
      var xg = 90, xn = 400, xb = 600, yh = 60, yb = 270;
      s.geo = { xg: xg, xn: xn, xb: xb, yh: yh, yb: yb };
      s.ch = [
        chemin([[xg, 165], [xg, yh], [xn, yh]]),                 // branche principale (aller) : I
        chemin([[xn, yh], [xn, yb]]),                            // branche 1 : I1
        chemin([[xn, yh], [xb, yh], [xb, yb], [xn, yb]]),        // branche 2 : I2
        chemin([[xn, yb], [xg, yb], [xg, 165]])                  // branche principale (retour) : I
      ];
      el.addEventListener('input', function () { lireCurseurs(el, s); });
      lireCurseurs(el, s);
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, g = s.geo; if (s.tp === null) s.tp = t;
      var dt = Math.min(.05, t - s.tp); s.tp = t;
      var I1 = s.E / s.R1, I2 = s.E / s.R2, It = I1 + I2, k = 900;
      s.d[0] += dt * It * k; s.d[1] += dt * I1 * k; s.d[2] += dt * I2 * k;
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      s.ch.forEach(function (c) { fil(ctx, c); });
      charges(ctx, s.ch[0], s.d[0], 30); charges(ctx, s.ch[1], s.d[1], 30); charges(ctx, s.ch[2], s.d[2], 30); charges(ctx, s.ch[3], s.d[0], 30);
      // nœuds
      ctx.fillStyle = '#fff'; [[g.xn, g.yh], [g.xn, g.yb]].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], 6, 0, 2 * Math.PI); ctx.fill(); });
      generateur(ctx, g.xg, 165); resistance(ctx, g.xn, 175, true, ''); resistance(ctx, g.xb, 175, true, '');
      texte(ctx, 'R₁', g.xn - 32, 175, COL.R, 18); texte(ctx, 'R₂', g.xb - 32, 175, COL.R, 18);
      appareil(ctx, 250, g.yh, 'A', 'I = ' + fI(It), COL.I, 0, -32);
      appareil(ctx, g.xn, 100, 'A', 'I₁ = ' + fI(I1), COL.I, -82, 0);
      appareil(ctx, g.xb, 100, 'A', 'I₂ = ' + fI(I2), COL.I, -82, 0);
      fleche(ctx, g.xn + 50, 225, g.xn + 50, 135, COL.U, 'U₁ = ' + fU(s.E), g.xn + 104, 222);
      fleche(ctx, g.xb + 50, 225, g.xb + 50, 135, COL.U, 'U₂ = ' + fU(s.E), g.xb + 104, 222);
      var b = 'Loi des nœuds : <b class="ci">I = I₁ + I₂ = ' + fI(I1) + ' + ' + fI(I2) + ' = ' + fI(It) + '</b> · en dérivation : <b class="cu">U₁ = U₂ = E</b>';
      if (b !== s.last) { s.last = b; $('.ec-bilan', el).innerHTML = b; }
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

  /* ================================================================= */
  /* Caractéristique d'un dipôle ohmique : U = f(I)                        */
  /* ================================================================= */
  SonW.def('ohm', {
    build: function (el, I) {
      var s = I.s; s.pts = []; s.modele = false;
      s.R = 30 + 10 * Math.floor(Math.random() * 15);                       // résistance « inconnue »
      el.innerHTML = '<div class="oh"><div class="oh-cv"></div><div class="oh-d">' +
        '<div class="oh-mes"><div><span>U</span><b class="cu mu"></b></div><div><span>I</span><b class="ci mi"></b></div></div>' +
        curseur('G', 'Générateur', 0, 12, 0.5, 3, 'V') +
        '<div class="w-row">' + btn('📍 Mesurer', 'go', 'data-m="1"') + btn('📈 Modéliser', '', 'data-f="1"') + btn('↺', '', 'data-z="1"') + btn('🎲 autre dipôle', '', 'data-n="1"') + '</div>' +
        '<div class="oh-res"></div></div></div>';
      s.cv = canvas($('.oh-cv', el), 470, 360);
      function mesure() { var U = s.G * (1 + (Math.random() - .5) * 0.012); return { U: U, I: U / s.R * (1 + (Math.random() - .5) * 0.015) }; }
      el.addEventListener('input', function () { lireCurseurs(el, s); s.cur = mesure(); maj(); });
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.getAttribute('data-m')) { s.pts.push(s.cur); }
        else if (b.getAttribute('data-f')) { s.modele = s.pts.length >= 2; }
        else if (b.getAttribute('data-z')) { s.pts = []; s.modele = false; }
        else if (b.getAttribute('data-n')) { s.R = 30 + 10 * Math.floor(Math.random() * 15); s.pts = []; s.modele = false; s.cur = mesure(); }
        maj();
      });
      function maj() {
        $('.mu', el).textContent = fr(s.cur.U, 2) + ' V'; $('.mi', el).textContent = fr(s.cur.I * 1000, 1) + ' mA';
        var r = $('.oh-res', el);
        if (s.modele) {
          var num = 0, den = 0; s.pts.forEach(function (p) { num += p.I * p.U; den += p.I * p.I; });
          s.pente = num / den;
          r.innerHTML = 'Les points sont alignés avec l’origine : <b>U = R × I</b><br>pente = <b class="cr">R ≈ ' + fr(s.pente, 0) + ' Ω</b>';
        } else r.innerHTML = s.pts.length ? s.pts.length + ' point' + (s.pts.length > 1 ? 's' : '') + ' mesuré' + (s.pts.length > 1 ? 's' : '') + '. Changez la tension du générateur et mesurez encore.' : 'Réglez le générateur, puis « Mesurer » : chaque mesure place un point (I ; U).';
        dessin();
      }
      function dessin() {
        var ctx = s.cv.ctx, w = s.cv.w, h = s.cv.h, x0 = 62, y0 = h - 44, x1 = w - 18, y1 = 18;
        var Imax = 12 / 30 * 1.05, Umax = 12.6;
        var X = function (i) { return x0 + (x1 - x0) * i / Imax; }, Y = function (u) { return y0 - (y0 - y1) * u / Umax; };
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1;
        for (var i = 0; i <= 0.4001; i += 0.05) { ctx.beginPath(); ctx.moveTo(X(i), y0); ctx.lineTo(X(i), y1); ctx.stroke(); }
        for (var u = 0; u <= 12; u += 2) { ctx.beginPath(); ctx.moveTo(x0, Y(u)); ctx.lineTo(x1, Y(u)); ctx.stroke(); }
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(x0, y1 - 6); ctx.lineTo(x0, y0); ctx.lineTo(x1 + 6, y0); ctx.stroke();
        for (i = 0.1; i <= 0.4001; i += 0.1) texte(ctx, fr(i * 1000, 0), X(i), y0 + 16, 'rgba(255,255,255,.75)', 14);
        for (u = 2; u <= 12; u += 2) texte(ctx, String(u), x0 - 10, Y(u), 'rgba(255,255,255,.75)', 14, 'right');
        texte(ctx, 'I (mA)', x1 - 24, y0 + 34, '#fff', 15); texte(ctx, 'U (V)', x0 - 30, y1 - 2, '#fff', 15);
        if (s.modele) {
          ctx.strokeStyle = COL.ok; ctx.lineWidth = 3; ctx.setLineDash([10, 7]);
          var im = Math.min(Imax, Umax / s.pente);
          ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(im), Y(s.pente * im)); ctx.stroke(); ctx.setLineDash([]);
        }
        s.pts.forEach(function (p) { ctx.fillStyle = COL.R; ctx.beginPath(); ctx.arc(X(p.I), Y(p.U), 6, 0, 2 * Math.PI); ctx.fill(); });
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(s.cur.I), Y(s.cur.U), 9, 0, 2 * Math.PI); ctx.stroke();
      }
      lireCurseurs(el, s); s.cur = mesure(); maj();
    }
  });
})();
