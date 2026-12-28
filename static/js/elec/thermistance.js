/*
 * Correction de l'activité « Caractéristique d'une thermistance » (2nde) : widgets.
 * Chargé après widgets.js par {{< elec-scripts "widgets" "thermistance" >}} ; symboles et couleurs viennent de SonW.elec.
 *
 *   th-montage   data-v="titre" (page de titre) | "choix" (les deux montages de la question 2) | "essai" (on les met sous tension)
 *   th-mesures   relevé automatique des neuf couples (I ; U) : circuit, tableau et graphique se remplissent ensemble
 *   th-point     placer un point : construction pilotée par les fragments .et de la diapo
 *   th-quatre    les quatre caractéristiques de l'énoncé ; un fragment .et désigne celle du dipôle ohmique
 *   th-prop      droite passant par l'origine ou non : que devient U quand I double, triple ?
 *   th-pente     faire pivoter la droite y = a x jusqu'à la meilleure position
 *   th-ohm       mesure à l'ohmmètre, thermistance hors du circuit
 *   th-complet   caractéristique « plus complète » : U et U/I en un point que l'on déplace
 *   th-pf        data-v="droite" : caractéristique du générateur (fragments .et) ; data-v="recherche" : point de fonctionnement
 *
 * MES : exemple de mesures (pente 1 500 V/A). COMPLET : points relevés sur le graphique de l'énoncé.
 */
(function () {
  'use strict';
  var SonW = window.SonW, W = SonW.elec, COL = W.COL, $ = W.$, $$ = W.$$, fr = W.fr, ease = W.ease, texte = W.texte, trait = W.trait;
  var MES = [[0, 0], [.21, .3], [.39, .6], [.61, .9], [.80, 1.2], [.99, 1.5], [1.21, 1.8], [1.39, 2.1], [1.67, 2.5]];   // I en mA, U en V
  var COMPLET = [[.1, .21], [.2, .33], [.3, .5], [.4, .7], [.5, .83], [.6, 1.06], [.7, 1.28], [.8, 1.4], [.9, 1.61], [1, 1.69], [1.1, 1.82], [1.2, 1.96], [1.3, 2.17], [1.4, 2.37], [1.5, 2.5], [1.6, 2.68], [1.7, 2.87], [1.8, 3.07], [2, 3.37], [2.1, 3.51], [2.3, 3.76], [2.4, 3.96], [2.6, 4.21], [2.7, 4.41], [3, 4.79], [3.2, 5.06], [3.3, 5.24], [3.8, 5.9], [3.9, 6.1], [4.2, 6.51], [4.4, 6.7], [4.9, 7.3], [5, 7.46], [5.4, 7.86], [5.9, 8.52], [6.4, 9.07]];
  var A1 = 1.7727, A2 = .05626, PENTE0 = 1.69;                       // lissage U = A1 I − A2 I² (écart < 0,1 V) ; pente des petites intensités
  function Uth(i) { return A1 * i - A2 * i * i; }

  function etapes(el) { var s = el.closest('section'); return s ? $$('.fragment.visible.et', s).length : 0; }
  function vers(s, k, but, dt, v) { s[k] = s[k] == null ? but : s[k] + (but - s[k]) * Math.min(1, dt * (v || 5)); return s[k]; }
  function disque(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); }
  function ligne(ctx, x1, y1, x2, y2, col, w, tirets) { ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; ctx.setLineDash(tirets || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
  function croix(ctx, x, y, col, r) { r = r || 7; ligne(ctx, x - r, y, x + r, y, col, 3.2); ligne(ctx, x, y - r, x, y + r, col, 3.2); }

  // symbole de la thermistance (verticale) : résistance barrée d'un trait coudé
  function thermistance(ctx, x, y) {
    W.resistance(ctx, x, y, true, false);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 34, y + 34); ctx.lineTo(x - 34, y + 20); ctx.lineTo(x + 30, y - 24); ctx.lineTo(x + 30, y - 38); ctx.stroke();
  }

  // montage de l'énoncé, dans une boîte de 520 × 300 ; o.bon : ampèremètre en série, voltmètre en dérivation
  function montage(ctx, ox, oy, o) {
    ctx.save(); ctx.translate(ox, oy);
    var ch = W.chemin([[70, 150], [70, 45], [330, 45], [330, 255], [70, 255], [70, 150]]);
    W.fil(ctx, ch); if (o.d != null) { W.charges(ctx, ch, o.d, 30, COL.I); }
    trait(ctx, [[330, 92], [440, 92], [440, 208], [330, 208]]);
    disque(ctx, 330, 92, 4.5, '#fff'); disque(ctx, 330, 208, 4.5, '#fff');
    W.generateurG(ctx, 70, 150, !!o.reglable); thermistance(ctx, 330, 150);
    var a = o.bon ? 'A' : 'V', b = o.bon ? 'V' : 'A';
    if (o.nu) { [[200, 45, a], [440, 150, b]].forEach(function (p) { var c = p[2] === 'A' ? COL.I : COL.U; disque(ctx, p[0], p[1], 25, '#0b0e24'); ctx.strokeStyle = c; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(p[0], p[1], 25, 0, 2 * Math.PI); ctx.stroke(); texte(ctx, p[2], p[0], p[1] + 1, c, 24, 'center', 800); }); }
    else {
      W.appareil(ctx, 200, 45, a, 0, 1, '', 0, 0); W.appareil(ctx, 440, 150, b, Math.PI / 2, 1, '', 0, 0);
      if (o.v1) { W.etiquette(ctx, o.v1, 200, 0, o.bon ? COL.I : COL.U, true); }
      if (o.v2) { W.etiquette(ctx, o.v2, 516, 150, o.bon ? COL.U : COL.I, true); }
      if (o.bon && o.d != null) { W.courant(ctx, 285, 45, 0, COL.I, '', 0, 0); texte(ctx, 'I', 285, 20, COL.I, 20); }
    }
    ctx.restore();
  }

  // repère : R = {x, y, l, h} cadre ; xm, ym maximums ; px, py pas ; kx facteur d'affichage des abscisses
  function repere(ctx, R) {
    var X = function (v) { return R.x + R.l * v / R.xm; }, Y = function (v) { return R.y + R.h - R.h * v / R.ym; }, k, n = R.fin || 5;
    for (k = 0; k <= Math.round(R.xm / R.px * n); k++) { ligne(ctx, X(k * R.px / n), R.y, X(k * R.px / n), R.y + R.h, k % n ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.17)', 1); }
    for (k = 0; k <= Math.round(R.ym / R.py * n); k++) { ligne(ctx, R.x, Y(k * R.py / n), R.x + R.l, Y(k * R.py / n), k % n ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.17)', 1); }
    ligne(ctx, R.x, R.y + R.h, R.x, R.y - 12, '#fff', 2.4); ligne(ctx, R.x, R.y + R.h, R.x + R.l + 12, R.y + R.h, '#fff', 2.4);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(R.x, R.y - 24); ctx.lineTo(R.x - 6, R.y - 11); ctx.lineTo(R.x + 6, R.y - 11); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(R.x + R.l + 24, R.y + R.h); ctx.lineTo(R.x + R.l + 11, R.y + R.h - 6); ctx.lineTo(R.x + R.l + 11, R.y + R.h + 6); ctx.closePath(); ctx.fill();
    var kx = R.kx || 1, sans = R.sans;
    if (!sans) {
      for (k = 0; k <= R.xm / R.px + 1e-6; k++) { texte(ctx, (k * R.px * kx).toLocaleString('fr-FR', { maximumFractionDigits: 6 }), X(k * R.px), R.y + R.h + 18, 'rgba(255,255,255,.9)', 16); }
      for (k = 1; k <= R.ym / R.py + 1e-6; k++) { texte(ctx, (k * R.py).toLocaleString('fr-FR', { maximumFractionDigits: 3 }), R.x - 10, Y(k * R.py), 'rgba(255,255,255,.9)', 16, 'right'); }
    }
    texte(ctx, R.ly || 'U (V)', R.x + 14, R.y - 16, R.cy || COL.U, 17, 'left', 700); texte(ctx, R.lx || 'I (A)', R.x + R.l + 18, R.y + R.h + (sans ? 18 : 40), R.cx || COL.I, 17, 'right', 700);
    return { X: X, Y: Y };
  }
  function bouton(t, cle, cls) { return '<button type="button" class="w-btn ' + (cls || '') + '" data-b="' + cle + '">' + t + '</button>'; }
  function curseur(min, max, pas, v, nom) { return '<input class="w-range" type="range" min="' + min + '" max="' + max + '" step="' + pas + '" value="' + v + '" aria-label="' + nom + '">'; }

  /* ---------------------------------------------------------------- montages */
  SonW.def('th-montage', {
    build: function (el, I) {
      var s = I.s; s.v = el.getAttribute('data-v'); s.d = 0; s.bon = false; el.classList.add('th');
      s.cv = W.canvas(el, s.v === 'choix' ? 1040 : s.v === 'titre' ? 470 : 640, s.v === 'essai' ? 330 : 300);
      if (s.v !== 'essai') { return; }
      el.insertAdjacentHTML('beforeend', '<div class="th-bar">' + bouton('Montage 1', '1') + bouton('Montage 2', '2') + '</div><p class="th-txt" aria-live="polite"></p>');
      function maj() {
        $$('[data-b]', el).forEach(function (b) { b.classList.toggle('on', (b.getAttribute('data-b') === '2') === s.bon); });
        $('.th-txt', el).innerHTML = s.bon ? 'Le courant circule. L\'ampèremètre donne l\'intensité <span class="ci">I</span> qui traverse la thermistance, le voltmètre la tension <span class="cu">U</span> à ses bornes.'
          : 'Le voltmètre bloque le courant&nbsp;: <span class="ci">I</span> est quasi nulle. Il affiche la tension du générateur, pas celle de la thermistance.';
      }
      el.addEventListener('click', function (e) { var b = e.target.closest('[data-b]'); if (b) { s.bon = b.getAttribute('data-b') === '2'; maj(); } });
      maj();
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = W.horloge(s, t); ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      if (s.v === 'choix') {
        montage(ctx, 0, 14, { bon: false, nu: true }); montage(ctx, 540, 14, { bon: true, nu: true });
        texte(ctx, '1', 200, 162, 'rgba(255,255,255,.75)', 46, 'center', 800); texte(ctx, '2', 740, 162, 'rgba(255,255,255,.75)', 46, 'center', 800);
      } else if (s.v === 'titre') { s.d += dt * 50; montage(ctx, -20, 5, { bon: true, nu: true, d: s.d }); }
      else {
        if (s.bon) { s.d += dt * 60; }
        montage(ctx, 30, 26, s.bon ? { bon: true, d: s.d, v1: '1,33 mA', v2: '2,00 V' } : { bon: false, d: null, v1: '2,00 V', v2: '0,00 mA' });
      }
    }
  });

  /* ---------------------------------------------------------------- relevé des mesures */
  SonW.def('th-mesures', {
    build: function (el, I) {
      var s = I.s; s.d = 0; el.classList.add('th');
      el.innerHTML = '<div class="th-cv"></div><table class="th-tab"><tr><th class="cu">U (V)</th>' + MES.map(function (m) { return '<td>' + fr(m[1], 1) + '</td>'; }).join('') + '</tr><tr><th class="ci">I (mA)</th>' + MES.map(function (m) { return '<td>' + fr(m[0], 2) + '</td>'; }).join('') + '</tr></table><div class="th-bar">' + bouton('↺ Recommencer', 'r') + '</div>';
      s.cv = W.canvas($('.th-cv', el), 1060, 330); s.L = $$('tr', el).map(function (r) { return $$('td', r); });
      el.addEventListener('click', function (e) { if (e.target.closest('[data-b]')) { s.t0 = null; } });
    },
    enter: function (el, I) { I.s.t0 = null; I.s.u = 0; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = W.horloge(s, t), k, p, m; if (s.t0 == null) { s.t0 = t; s.u = 0; }
      k = Math.min(MES.length - 1, Math.floor((t - s.t0) / 1.5)); p = (t - s.t0) / 1.5 - k; m = MES[k];
      vers(s, 'u', m[1], dt, 7); var i = s.u / 1.5; if (p > .55) { i = m[0]; s.u = m[1]; }
      s.d += dt * i * 46;
      ctx.clearRect(0, 0, s.cv.w, s.cv.h);
      montage(ctx, 0, 34, { bon: true, reglable: true, d: s.d, v1: 'I = ' + fr(i, 2) + ' mA', v2: fr(s.u, 2) + ' V' });
      var g = repere(ctx, { x: 640, y: 40, l: 380, h: 230, xm: 2, ym: 3, px: .5, py: 1, kx: .001 });
      MES.forEach(function (q, j) {
        var on = j < k || (j === k && p > .6); s.L[0][j].classList.toggle('on', on); s.L[1][j].classList.toggle('on', on);
        if (on) { croix(ctx, g.X(q[0]), g.Y(q[1]), '#fff', j === k && p < .9 ? 7 + 10 * (.9 - p) / .3 : 7); }
      });
    }
  });

  /* ---------------------------------------------------------------- placer un point */
  SonW.def('th-point', {
    build: function (el, I) { el.classList.add('th'); I.s.cv = W.canvas(el, 600, 400); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = W.horloge(s, t), e = etapes(el), a, b, c;
      a = vers(s, 'a', e > 0 ? 1 : 0, dt); b = vers(s, 'b', e > 1 ? 1 : 0, dt); c = vers(s, 'c', e > 2 ? 1 : 0, dt, 3);
      ctx.clearRect(0, 0, 600, 400); var g = repere(ctx, { x: 60, y: 40, l: 490, h: 300, xm: 2, ym: 3, px: .5, py: 1, kx: .001 }), x = g.X(.99), y = g.Y(1.5);
      if (a > .02) { ligne(ctx, x, g.Y(0), x, g.Y(0) + (y - g.Y(0)) * a, COL.I, 3, [8, 7]); }
      if (b > .02) { ligne(ctx, g.X(0), y, g.X(0) + (x - g.X(0)) * b, y, COL.U, 3, [8, 7]); }
      if (a > .9 && b > .9) { croix(ctx, x, y, '#fff', 9); }
      MES.forEach(function (q, j) { if (j !== 5) { ctx.globalAlpha = c; croix(ctx, g.X(q[0]), g.Y(q[1]), '#fff'); ctx.globalAlpha = 1; } });
    }
  });

  /* ---------------------------------------------------------------- les quatre caractéristiques */
  SonW.def('th-quatre', {
    build: function (el, I) { el.classList.add('th'); I.s.cv = W.canvas(el, 1040, 330); },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = W.horloge(s, t), e = vers(s, 'e', etapes(el) ? 1 : 0, dt), D = W.CARAC;
      ctx.clearRect(0, 0, 1040, 330);
      [['gen', 'générateur idéal'], ['ohm', 'dipôle ohmique'], ['lampe', 'lampe à incandescence'], ['del', 'DEL']].forEach(function (q, j) {
        var d = D[q[0]], x0 = 20 + j * 260, k, ok = q[0] === 'ohm', v, del = q[0] === 'del';
        ctx.globalAlpha = ok ? 1 : 1 - .72 * e;
        ctx.fillStyle = 'rgba(6,8,22,.75)'; W.rrect(ctx, x0 - 14, 12, 246, 306, 18); ctx.fill(); ctx.strokeStyle = ok && e > .05 ? 'rgba(76,240,154,' + e + ')' : 'rgba(255,255,255,.14)'; ctx.lineWidth = ok ? 1 + 2.5 * e : 1; ctx.stroke();
        var g = repere(ctx, { x: x0 + 14, y: 60, l: 176, h: 176, xm: d.x[2], ym: d.y[2], px: d.x[2] / 4, py: d.y[2] / 4, fin: 1, sans: true, lx: d.x[0], ly: d.y[0], cx: del ? COL.U : COL.I, cy: del ? COL.I : COL.U });
        ctx.strokeStyle = ok && e > .5 ? COL.ok : COL.R; ctx.lineWidth = 4; ctx.beginPath();
        for (k = 0; k <= 80; k++) { v = d.f(d.x[2] * k / 80); if (v > d.y[2] * 1.02) { break; } if (k) { ctx.lineTo(g.X(d.x[2] * k / 80), g.Y(v)); } else { ctx.moveTo(g.X(0), g.Y(v)); } } ctx.stroke();
        texte(ctx, q[1], x0 + 109, 290, ok && e > .5 ? COL.ok : '#fff', 17, 'center', 700); ctx.globalAlpha = 1;
      });
    }
  });

  /* ---------------------------------------------------------------- proportionnalité */
  SonW.def('th-prop', {
    build: function (el, I) {
      var s = I.s; s.b = 0; s.n = 1; el.classList.add('th');
      el.innerHTML = '<div class="th-cv"></div><div class="th-bar">' + bouton('I', '1') + bouton('2 × I', '2') + bouton('3 × I', '3') + '<span class="th-sep"></span>' + bouton('passe par l\'origine', 'o') + bouton('n\'y passe pas', 'n') + '</div>';
      s.cv = W.canvas($('.th-cv', el), 940, 380);
      function maj() { $$('[data-b]', el).forEach(function (x) { var b = x.getAttribute('data-b'); x.classList.toggle('on', b === String(s.n) || (b === 'o' && !s.b) || (b === 'n' && !!s.b)); }); }
      el.addEventListener('click', function (e) { var x = e.target.closest('[data-b]'), b; if (!x) { return; } b = x.getAttribute('data-b'); if (+b) { s.n = +b; } else { s.b = b === 'n' ? 1 : 0; } maj(); });
      maj();
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = W.horloge(s, t), n = vers(s, 'nn', s.n, dt), b = vers(s, 'bb', s.b, dt); ctx.clearRect(0, 0, 940, 380);
      var f = function (i) { return (1.5 - .9 * b) * i + 1.05 * b; }, i0 = .5, g = repere(ctx, { x: 60, y: 40, l: 490, h: 280, xm: 2, ym: 3, px: .5, py: 1, kx: .001 }), i = i0 * n, u = f(i);
      ligne(ctx, g.X(0), g.Y(f(0)), g.X(2), g.Y(f(2)), b > .5 ? '#ff8a5c' : COL.R, 4);
      ligne(ctx, g.X(i), g.Y(0), g.X(i), g.Y(u), COL.I, 2.6, [8, 7]); ligne(ctx, g.X(0), g.Y(u), g.X(i), g.Y(u), COL.U, 2.6, [8, 7]); disque(ctx, g.X(i), g.Y(u), 8, '#fff');
      // barres : I et U comparées à leur valeur de départ
      var r = u / f(i0), bar = function (y, v, col, nom, val) {
        texte(ctx, nom, 600, y - 26, col, 21, 'left', 800); texte(ctx, val, 925, y - 26, '#fff', 19, 'right', 700);
        ctx.fillStyle = 'rgba(255,255,255,.1)'; W.rrect(ctx, 600, y - 10, 325, 26, 10); ctx.fill(); ctx.fillStyle = col; W.rrect(ctx, 600, y - 10, Math.max(22, 105 * v), 26, 10); ctx.fill();
      };
      bar(100, n, COL.I, 'I × ' + fr(n, 1), fr(i, 2) + ' mA'); bar(190, r, COL.U, 'U × ' + fr(r, 1), fr(u, 2) + ' V');
      var ok = Math.abs(r - n) < .06, col = s.n === 1 ? '#a9b2d6' : ok ? COL.ok : '#ff8a5c', m = s.n === 1 ? 'Et si I est multipliée par 2 ?' : ok ? 'U est multipliée par le même nombre' : 'U n\'est pas multipliée par ' + s.n;
      texte(ctx, m, 762, 262, col, 20, 'center', 700);
      if (s.n > 1) { texte(ctx, ok ? 'U et I sont proportionnelles' : 'U et I ne sont pas proportionnelles', 762, 292, col, 20, 'center', 700); }
    }
  });

  /* ---------------------------------------------------------------- meilleure droite y = a x */
  SonW.def('th-pente', {
    build: function (el, I) {
      var s = I.s; el.classList.add('th');
      el.innerHTML = '<div class="th-cv"></div><div class="th-bar"><span class="th-l">a</span>' + curseur(800, 2200, 10, 1000, 'coefficient directeur') + bouton('Meilleure droite', 'm', 'go') + '</div>';
      s.cv = W.canvas($('.th-cv', el), 940, 390); var c = $('input', el); s.a = 1000; s.aa = 1000;
      c.addEventListener('input', function () { s.a = +c.value; }); $('[data-b]', el).addEventListener('click', function () { s.a = 1500; c.value = 1500; });
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, a = vers(s, 'aa', s.a, W.horloge(s, t), 8) / 1000, E = 0, Em = 0; ctx.clearRect(0, 0, 940, 390);
      var g = repere(ctx, { x: 60, y: 40, l: 560, h: 290, xm: 2, ym: 3, px: .5, py: 1, kx: .001 }), im = Math.min(2, 3 / a);
      ligne(ctx, g.X(0), g.Y(0), g.X(im), g.Y(a * im), COL.R, 4);
      MES.forEach(function (q) { var d = q[1] - a * q[0]; E += d * d; Em += Math.pow(q[1] - 1.5003 * q[0], 2); if (Math.abs(d) > .03) { ligne(ctx, g.X(q[0]), g.Y(q[1]), g.X(q[0]), g.Y(a * q[0]), '#ff8a5c', 3, [5, 5]); } croix(ctx, g.X(q[0]), g.Y(q[1]), '#fff'); });
      var ok = Math.abs(a - 1.5) < .006, h = Math.min(1, Math.sqrt(E) / 2.2);
      texte(ctx, 'y = ' + fr(Math.round(a * 1000), 0) + ' x', 790, 110, COL.R, 34, 'center', 800);
      texte(ctx, 'écarts entre les points et la droite', 785, 190, '#cfd6f5', 18);
      ctx.fillStyle = 'rgba(255,255,255,.1)'; W.rrect(ctx, 670, 210, 240, 24, 10); ctx.fill(); ctx.fillStyle = ok ? COL.ok : '#ff8a5c'; W.rrect(ctx, 670, 210, Math.max(20, 240 * h), 24, 10); ctx.fill();
      if (ok) { texte(ctx, 'les plus petits possible', 790, 262, COL.ok, 18, 'center', 700); }
    }
  });

  /* ---------------------------------------------------------------- ohmmètre */
  SonW.def('th-ohm', {
    build: function (el, I) { el.classList.add('th'); I.s.cv = W.canvas(el, 840, 360); },
    tick: function (el, I) {
      var ctx = I.s.cv.ctx, k, a; if (I.s.fait && I.s.police) { return; }
      I.s.police = document.fonts ? document.fonts.check('600 18px Outfit') : true; I.s.fait = true; ctx.clearRect(0, 0, 840, 360);
      // cordons, puis thermistance débranchée du circuit
      ctx.lineCap = 'round'; ctx.lineWidth = 6; ctx.strokeStyle = '#ff5f6d'; ctx.beginPath(); ctx.moveTo(262, 300); ctx.bezierCurveTo(420, 380, 420, 70, 560, 70); ctx.lineTo(600, 70); ctx.lineTo(600, 130); ctx.stroke();
      ctx.strokeStyle = '#5c6484'; ctx.beginPath(); ctx.moveTo(182, 300); ctx.bezierCurveTo(300, 420, 460, 300, 560, 300); ctx.lineTo(600, 300); ctx.lineTo(600, 235); ctx.stroke();
      trait(ctx, [[600, 110], [600, 255]]); thermistance(ctx, 600, 182); texte(ctx, 'thermistance seule,', 648, 172, '#cfd6f5', 18, 'left'); texte(ctx, 'hors du circuit', 648, 194, '#cfd6f5', 18, 'left');
      ctx.fillStyle = '#ffb02e'; W.rrect(ctx, 60, 10, 260, 336, 26); ctx.fill(); ctx.fillStyle = '#23262e'; W.rrect(ctx, 74, 24, 232, 308, 18); ctx.fill();
      ctx.fillStyle = '#c3d1b5'; W.rrect(ctx, 94, 42, 192, 68, 8); ctx.fill(); ctx.fillStyle = '#1d2a22'; ctx.font = '700 48px "DejaVu Sans Mono", Consolas, Menlo, monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText('1.500', 272, 79);
      disque(ctx, 190, 196, 40, '#3b404d'); [['200', -150], ['2k', -90], ['20k', -30], ['200k', 25]].forEach(function (q) { k = q[1] * Math.PI / 180; texte(ctx, q[0], 190 + 64 * Math.cos(k), 196 + 58 * Math.sin(k), q[0] === '2k' ? '#ffd23a' : '#9aa3c0', 15, 'center', 800); });
      a = -Math.PI / 2; ligne(ctx, 190, 196, 190 + 32 * Math.cos(a), 196 + 32 * Math.sin(a), '#fff', 7); texte(ctx, 'Ω', 112, 236, '#ffd23a', 22, 'center', 800);
      disque(ctx, 182, 300, 12, '#0b0d14'); disque(ctx, 262, 300, 12, '#ff5f6d'); disque(ctx, 262, 300, 5, '#0b0d14'); texte(ctx, 'COM', 182, 274, '#cfd6f5', 14, 'center', 800); texte(ctx, 'V/Ω', 262, 274, '#ff9aa3', 14, 'center', 800);
    }
  });

  /* ---------------------------------------------------------------- caractéristique complète */
  function courbe(ctx, g, m) { var k; ctx.strokeStyle = COL.R; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); for (k = 0; k <= 100; k++) { var i = m * k / 100; if (k) { ctx.lineTo(g.X(i), g.Y(Uth(i))); } else { ctx.moveTo(g.X(0), g.Y(0)); } } ctx.stroke(); }
  function grand(ctx, y0) { return repere(ctx, { x: 56, y: y0 || 40, l: 600, h: 320, xm: 7, ym: 10, px: 1, py: 2, kx: .001, fin: 5 }); }
  SonW.def('th-complet', {
    build: function (el, I) {
      var s = I.s; el.classList.add('th'); s.i = 1;
      el.innerHTML = '<div class="th-cv"></div><div class="th-bar"><span class="th-l ci">I</span>' + curseur(.5, 6.4, .05, 1, 'intensité, en milliampères') + '</div>';
      s.cv = W.canvas($('.th-cv', el), 1000, 420); $('input', el).addEventListener('input', function () { s.i = +this.value; });
    },
    tick: function (el, I) {
      var s = I.s, ctx = s.cv.ctx, i = s.i, u = Uth(i), d = PENTE0 * i, r = u / i * 1000; ctx.clearRect(0, 0, 1000, 420); var g = grand(ctx);
      ligne(ctx, g.X(0), g.Y(0), g.X(10 / PENTE0), g.Y(10), 'rgba(255,255,255,.75)', 2.6, [10, 8]);
      COMPLET.forEach(function (q) { disque(ctx, g.X(q[0]), g.Y(q[1]), 4, 'rgba(255,123,192,.8)'); }); courbe(ctx, g, 6.4);
      if (d - u > .12 && d < 10.8) { ligne(ctx, g.X(i), g.Y(u), g.X(i), g.Y(d), '#ff8a5c', 5); }
      ligne(ctx, g.X(i), g.Y(0), g.X(i), g.Y(u), COL.I, 2.4, [8, 7]); ligne(ctx, g.X(0), g.Y(u), g.X(i), g.Y(u), COL.U, 2.4, [8, 7]); disque(ctx, g.X(i), g.Y(u), 8, '#fff');
      texte(ctx, 'I = ' + fr(i, 1) + ' mA', 720, 80, COL.I, 24, 'left', 700); texte(ctx, 'U = ' + fr(u, 1) + ' V', 720, 120, COL.U, 24, 'left', 700);
      texte(ctx, 'U / I ≈ ' + fr(Math.round(r / 10) * 10, 0) + ' Ω', 720, 160, COL.R, 24, 'left', 800);
      ctx.fillStyle = 'rgba(255,255,255,.1)'; W.rrect(ctx, 720, 182, 250, 20, 9); ctx.fill(); ctx.fillStyle = COL.R; W.rrect(ctx, 720, 182, 250 * Math.min(1, r / 1800), 20, 9); ctx.fill();
      var loin = d - u > .3; texte(ctx, loin ? 'La courbe passe sous la droite :' : 'La courbe suit la droite :', 720, 256, loin ? '#ff8a5c' : COL.ok, 19, 'left', 700);
      texte(ctx, loin ? 'le modèle ne convient plus' : 'le modèle linéaire convient', 720, 282, loin ? '#ff8a5c' : COL.ok, 19, 'left', 700);
    }
  });

  /* ---------------------------------------------------------------- point de fonctionnement */
  SonW.def('th-pf', {
    build: function (el, I) {
      var s = I.s; s.v = el.getAttribute('data-v'); s.i = 1.5; el.classList.add('th');
      el.innerHTML = '<div class="th-cv"></div>' + (s.v === 'recherche' ? '<div class="th-bar"><span class="th-l ci">I</span>' + curseur(.5, 6.4, .02, 1.5, 'intensité, en milliampères') + bouton('Trouver', 't', 'go') + '</div>' : '');
      s.cv = W.canvas($('.th-cv', el), 1000, 420); s.ii = 1.5;
      if (s.v === 'recherche') { var c = $('input', el); c.addEventListener('input', function () { s.i = s.ii = +c.value; }); $('[data-b]', el).addEventListener('click', function () { s.i = 3.56; c.value = 3.56; }); }
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = W.horloge(s, t), E = 5.6; ctx.clearRect(0, 0, 1000, 420); var g = grand(ctx); courbe(ctx, g, 6.4);
      texte(ctx, 'thermistance', g.X(6.35), g.Y(9.6), COL.R, 17, 'right', 700);
      if (s.v === 'droite') {
        var e = etapes(el), k = vers(s, 'k', e ? 1 : 0, dt, 2.5), i = 3.2 - 2.6 * Math.cos(t * .9);
        if (k > .01) { ligne(ctx, g.X(0), g.Y(E), g.X(7 * k), g.Y(E), COL.ok, 4); texte(ctx, 'générateur idéal', g.X(6.9), g.Y(E) + 20, COL.ok, 17, 'right', 700); }
        texte(ctx, 'générateur idéal', 720, 90, COL.ok, 21, 'left', 800);
        if (e) { disque(ctx, g.X(i), g.Y(E), 8, '#fff'); ligne(ctx, g.X(i), g.Y(0), g.X(i), g.Y(E), COL.I, 2.4, [8, 7]); texte(ctx, 'I = ' + fr(i, 1) + ' mA', 720, 134, COL.I, 24, 'left', 700); }
        else { texte(ctx, 'I quelconque', 720, 134, COL.I, 24, 'left', 700); }
        texte(ctx, 'U = 5,6 V', 720, 174, COL.U, 24, 'left', 700); texte(ctx, 'toujours la même tension', 720, 206, '#cfd6f5', 17, 'left');
        return;
      }
      i = vers(s, 'ii', s.i, dt, 4); var u = Uth(i), ok = Math.abs(u - E) < .06;
      ligne(ctx, g.X(0), g.Y(E), g.X(7), g.Y(E), COL.ok, 4); texte(ctx, 'générateur', g.X(6.9), g.Y(E) + 20, COL.ok, 17, 'right', 700);
      ligne(ctx, g.X(i), g.Y(0), g.X(i), g.Y(ok ? E : Math.max(u, E)), COL.I, 2.4, [8, 7]);
      if (ok) { ligne(ctx, g.X(0), g.Y(E), g.X(i), g.Y(E), COL.U, 5, [9, 8]); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(g.X(i), g.Y(E), 15 + 2 * Math.sin(t * 4), 0, 2 * Math.PI); ctx.stroke(); disque(ctx, g.X(i), g.Y(E), 7, '#fff'); }
      else { ligne(ctx, g.X(i), g.Y(u), g.X(i), g.Y(E), '#ff8a5c', 5); disque(ctx, g.X(i), g.Y(u), 8, COL.R); disque(ctx, g.X(i), g.Y(E), 8, COL.ok); }
      texte(ctx, 'I = ' + fr(i, 1) + ' mA', 720, 80, COL.I, 24, 'left', 700); texte(ctx, 'générateur : U = 5,6 V', 720, 130, COL.ok, 20, 'left', 700); texte(ctx, 'thermistance : U = ' + fr(ok ? E : u, 1) + ' V', 720, 164, COL.R, 20, 'left', 700);
      texte(ctx, ok ? 'Même tension, même intensité :' : 'Deux tensions différentes :', 720, 236, ok ? COL.ok : '#ff8a5c', 19, 'left', 700); texte(ctx, ok ? 'point de fonctionnement' : 'impossible, les dipôles sont reliés', 720, 262, ok ? COL.ok : '#ff8a5c', 19, 'left', 700);
    }
  });
})();
