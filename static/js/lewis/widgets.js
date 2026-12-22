/*
 * Présentation « Cortège électronique et stabilité » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 *
 *   herolewis    page de titre : petites molécules dont les électrons de valence s'organisent en doublets
 *   couches      les couches n = 1, 2, 3 autour du noyau (nuage de points)
 *   remplissage  remplissage des sous-couches de Z = 1 à 18, avec la configuration électronique
 *   tableau      tableau périodique des 18 premiers éléments ; data-mode = conf | blocs | valence | familles | cond |
 *                periodes | gaz | ions | liaisons | vide (data-cible="ligne,colonne;…" : cases mises en valeur)
 *   tabper       tableau périodique complet et ses blocs s, p, d, f (fragments .cpt)
 *   ion          formation d'un ion monoatomique
 *   liaison      liaison covalente : deux atomes mettent en commun un électron chacun (fragments .cpt)
 *   mol          schéma de Lewis ; data-mol = fluor | chlore ; les doublets sont comptés avec les fragments .cpt
 *   trois        trois schémas possibles pour HCOOH ; le bon est désigné au fragment .cpt
 */
(function () {
  'use strict';
  var SonW = window.SonW;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function btn(txt, cls, attrs) { return '<button type="button" class="w-btn ' + (cls || '') + '" ' + (attrs || '') + '>' + txt + '</button>'; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function lisse(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function hasard(a, b) { return a + (b - a) * Math.random(); }
  function canvas(el, w, h) {
    var c = document.createElement('canvas'), r = Math.min(2.5, (window.devicePixelRatio || 1) * 1.5);
    c.width = Math.round(w * r); c.height = Math.round(h * r); c.style.width = w + 'px'; c.style.height = h + 'px';
    el.appendChild(c); var ctx = c.getContext('2d'); ctx.scale(r, r);
    return { c: c, ctx: ctx, w: w, h: h };
  }
  function horloge(s, t) { if (s.tp == null) s.tp = t; var dt = clamp(t - s.tp, 0, .05); s.tp = t; return dt; }
  function etape(el) { var sec = el.closest('section'); return sec ? $$('.fragment.visible.cpt', sec).length : 0; }
  function message(el, s, m) { if (m !== s.last) { s.last = m; $('.mw-msg', el).innerHTML = m; } }

  /* ------------------------------------------------------------------ dessin */
  function texte(ctx, t, x, y, col, taille, al, poids) {
    ctx.fillStyle = col || '#fff'; ctx.font = (poids || 600) + ' ' + (taille || 18) + 'px Outfit, sans-serif'; ctx.textAlign = al || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, x, y);
  }
  function disque(ctx, x, y, r, col, alpha) { ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1; }
  function electron(ctx, x, y, r, col, al) {                                      // point lumineux (al : opacité)
    if (al == null) al = 1; if (al <= 0) return;
    var g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.6); g.addColorStop(0, col); g.addColorStop(.35, col); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = .5 * al; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
    disque(ctx, x, y, r, col, al); disque(ctx, x - r * .3, y - r * .3, r * .35, '#fff', .8 * al);
  }
  function noyau(ctx, x, y, k, t) {                                               // petit amas de nucléons
    [[0, -5], [5, -1], [3, 5], [-3, 5], [-5, -1], [0, 1]].forEach(function (p, i) { var dx = .5 * Math.sin(t * 7 + i * 2), dy = .5 * Math.cos(t * 6 + i); disque(ctx, x + (p[0] + dx) * k, y + (p[1] + dy) * k, 4.3 * k, i % 2 ? '#7fdc9a' : '#ff7a86'); disque(ctx, x + (p[0] + dx - 1.3) * k, y + (p[1] + dy - 1.3) * k, 1.2 * k, '#fff', .55); });
  }
  /* configuration électronique : suite de morceaux colorés, exposants compris ; renvoie la largeur */
  function config(ctx, L, x, y, taille, al) {
    var f = '700 ' + taille + 'px Outfit, sans-serif', fe = '700 ' + Math.round(taille * .68) + 'px Outfit, sans-serif', w = 0, pl = [];
    L.forEach(function (m) { ctx.font = f; var a = ctx.measureText(m[0]).width; ctx.font = fe; var b = m[1] ? ctx.measureText(m[1]).width : 0; pl.push([w, a]); w += a + b + taille * .26; });
    w -= taille * .26; if (al === 'center') x -= w / 2; else if (al === 'right') x -= w;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    L.forEach(function (m, i) { ctx.fillStyle = m[2] || '#fff'; ctx.font = f; ctx.fillText(m[0], x + pl[i][0], y); if (m[1]) { ctx.font = fe; ctx.fillText(m[1], x + pl[i][0] + pl[i][1] + 1, y - taille * .34); } });
    return w;
  }

  /* ------------------------------------------------------------------ éléments */
  var SYM = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cℓ Ar'.split(' ');
  var NOM = 'hydrogène hélium lithium béryllium bore carbone azote oxygène fluor néon sodium magnésium aluminium silicium phosphore soufre chlore argon'.split(' ');
  var SC = [['1s', 2, 1], ['2s', 2, 2], ['2p', 6, 2], ['3s', 2, 3], ['3p', 6, 3]];
  var JAUNE = '#ffe45c', BLEU = '#56c1ff', CS = '#ffb84a', CPV = '#6fe08f', VALC = '#ff8596';
  /* sous-couches remplies : [['1s', 2], …] */
  function remplir(Z) { var L = []; SC.forEach(function (c) { if (Z > 0) { var n = Math.min(Z, c[1]); L.push([c[0], n, c[2]]); Z -= n; } }); return L; }
  function ligneCol(Z) { return Z === 1 ? [1, 1] : Z === 2 ? [1, 18] : Z <= 10 ? [2, Z <= 4 ? Z - 2 : Z + 8] : [3, Z <= 12 ? Z - 10 : Z]; }

  /* disque des sous-couches : position angulaire de chaque place (les 18 premières) */
  var PLACES = [[1, 90, 270, '1s'], [1, 270, 450, '1s']];
  [2, 3].forEach(function (n) { for (var i = 0; i < 8; i++) PLACES.push([n, 135 + 45 * i, 180 + 45 * i, n + (i < 2 ? 's' : 'p')]); });
  var RAY = [[0, 0], [.13, .43], [.44, .72], [.73, 1]];
  /* A[i] : présence de l'électron i (0 à 1) ; couches : nombre de couches dessinées */
  function cible(ctx, cx, cy, R, A, t, o) {
    o = o || {};
    PLACES.forEach(function (p, i) {
      if (p[0] > (o.couches || 3)) return;
      var r0 = RAY[p[0]][0] * R, r1 = RAY[p[0]][1] * R, a0 = p[1] * Math.PI / 180, a1 = p[2] * Math.PI / 180, col = p[3][1] === 's' ? CS : CPV, a = A[i] || 0;
      ctx.beginPath(); ctx.arc(cx, cy, r1, a0, a1); ctx.arc(cx, cy, r0, a1, a0, true); ctx.closePath();
      ctx.fillStyle = 'rgba(20,28,66,.55)'; ctx.fill(); ctx.globalAlpha = .1 + .36 * lisse(a); ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(200,215,255,.28)'; ctx.lineWidth = 1.2; ctx.stroke();
      var am = (a0 + a1) / 2, rm = (r0 + r1) / 2, ex = cx + rm * Math.cos(am), ey = cy + rm * Math.sin(am);
      if (a > 0) {
        var k = lisse(a), dx = (1 - k) * R * (o.dehors || 1.1) * Math.cos(am), dy = (1 - k) * R * (o.dehors || 1.1) * Math.sin(am);
        electron(ctx, ex + dx + 2.2 * Math.sin(t * 2.1 + i * 1.7), ey + dy + 2.2 * Math.cos(t * 1.8 + i * 2.3), R * .042, o.neuf && o.neuf(i) ? '#7fe3ff' : i >= (o.val == null ? 99 : o.val) ? VALC : '#fff2c0');
      }
    });
    for (var n = 1; n <= (o.couches || 3); n++) { ctx.strokeStyle = 'rgba(220,230,255,.65)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(cx, cy, RAY[n][1] * R, 0, 6.2832); ctx.stroke(); }
    noyau(ctx, cx, cy, R / 150, t);
  }
  /* étiquettes des sous-couches, au bord de chaque zone */
  function nomsSC(ctx, cx, cy, R, couches) {
    [['1s', .22, -90, CS], ['2s', .58, 180, CS], ['2p', .58, 0, CPV], ['3s', .865, 180, CS], ['3p', .865, 0, CPV]].forEach(function (e) {
      if (+e[0][0] > couches) return; var a = e[2] * Math.PI / 180, x = cx + e[1] * R * Math.cos(a), y = cy + e[1] * R * Math.sin(a) - (e[2] === -90 ? R * .08 : 0);
      disque(ctx, x, y, R * .072, 'rgba(8,12,34,.88)'); texte(ctx, e[0], x, y + 1, e[3], Math.round(R * .088), 'center', 800);
    });
  }

  /* ================================================================= */
  /* Schémas de Lewis en SVG                                               */
  /* ================================================================= */
  /* m : { A: [[symbole, x, y]…], L: [[i, j, ordre]…], N: [[i, angle en degrés]…] } ; k : taille ; num : doublets numérotés */
  /* symbole centré en (x, y), taille T. Pour le chlore, le « ℓ » est tracé : un peu plus bas que le C, et identique sur tous
     les ordinateurs (la police Outfit n'a pas ce caractère). Le dessin est centré sur x (de −0,51 T à +0,51 T). */
  var ELL = [[.02, -.2], [.16, -.28, .29, -.42, .29, -.54], [.29, -.65, .19, -.67, .155, -.56], [.11, -.43, .1, -.24, .12, -.1], [.135, .02, .24, .02, .31, -.08]];
  function symbole(sy, x, y, T) {
    function t(q, cx) { return '<text x="' + cx + '" y="' + (y + T * .355) + '" font-size="' + T + '" font-weight="700" fill="#fff" text-anchor="middle">' + q + '</text>'; }
    if (sy !== 'Cℓ') return t(sy, x);
    var X = function (u) { return (x + T * (.2 + u)).toFixed(1); }, Y = function (v) { return (y + T * (.355 + v)).toFixed(1); };
    return t('C', x - T * .16) + '<path class="ell" d="' + ELL.map(function (p, i) { var q = []; for (var k = 0; k < p.length; k += 2) q.push(X(p[k]) + ' ' + Y(p[k + 1])); return (i ? 'C' : 'M') + q.join(' '); }).join(' ') + '" fill="none" stroke="#fff" stroke-width="' + (T * .082).toFixed(2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function lewis(m, o) {
    o = o || {}; var T = o.t || 40, G = o.g || 5, h = '', n1 = 0, n2 = 0;
    function r(i) { return T * (m.A[i][0] === 'Cℓ' ? .78 : m.A[i][0].length > 1 ? .72 : .56); }
    m.L.forEach(function (l) {
      var a = m.A[l[0]], b = m.A[l[1]], dx = b[1] - a[1], dy = b[2] - a[2], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, ra = Math.abs(ux) > .5 ? r(l[0]) : T * .56, rb = Math.abs(ux) > .5 ? r(l[1]) : T * .56;
      for (var q = 0; q < l[2]; q++) {
        var e = (q - (l[2] - 1) / 2) * T * .26, x1 = a[1] + ux * ra - uy * e, y1 = a[2] + uy * ra + ux * e, x2 = b[1] - ux * rb - uy * e, y2 = b[2] - uy * rb + ux * e; n1++;
        h += '<line class="lia" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + JAUNE + '" stroke-width="' + G + '" stroke-linecap="round"/>';
        if (o.num) h += '<g class="n-lia"><circle cx="' + (x1 + x2) / 2 + '" cy="' + (y1 + y2) / 2 + '" r="' + T * .3 + '" fill="' + JAUNE + '"/><text x="' + (x1 + x2) / 2 + '" y="' + ((y1 + y2) / 2 + T * .15) + '" font-size="' + T * .42 + '" font-weight="800" fill="#1a1600" text-anchor="middle">' + n1 + '</text></g>';
      }
    });
    m.N.forEach(function (l) {
      var a = m.A[l[0]], an = l[1] * Math.PI / 180, cl = a[0] === 'Cℓ', cx = Math.cos(an), cy = Math.sin(an), lat = Math.abs(cx) > .8, D = T * (cl && lat ? .78 : .62), x = a[1] + D * cx, y = a[2] + D * cy, w = T * (cl && !lat ? .4 : .33); n2++;
      h += '<line class="non" x1="' + (x - w * cy) + '" y1="' + (y + w * cx) + '" x2="' + (x + w * cy) + '" y2="' + (y - w * cx) + '" stroke="' + BLEU + '" stroke-width="' + G + '" stroke-linecap="round"/>';
      if (o.num) { var u = T * .42; h += '<g class="n-non"><circle cx="' + (x + u * cx) + '" cy="' + (y + u * cy) + '" r="' + T * .3 + '" fill="' + BLEU + '"/><text x="' + (x + u * cx) + '" y="' + (y + u * cy + T * .15) + '" font-size="' + T * .42 + '" font-weight="800" fill="#041726" text-anchor="middle">' + n2 + '</text></g>'; }
    });
    m.A.forEach(function (a) { h += symbole(a[0], a[1], a[2], T); });
    return h;
  }
  function chaine(X, Y, Z) { return { A: [[X, 60, 160], [Y, 190, 160], [Z, 320, 160], ['H', 440, 160], ['H', 190, 40], ['H', 190, 280]], L: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [1, 4, 1], [1, 5, 1]], N: [[0, 180], [0, -90], [0, 90], [2, -90], [2, 90]] }; }
  var MOLS = { fluor: chaine('F', 'C', 'O'), chlore: chaine('Cℓ', 'Si', 'S') };

  SonW.def('mol', {
    build: function (el, I) {
      var h = +(el.getAttribute('data-h') || 300);
      el.innerHTML = '<div class="mol"><svg viewBox="-14 0 484 320" width="' + Math.round(h * 484 / 320) + '" height="' + h + '" font-family="Outfit, sans-serif">' + lewis(MOLS[el.getAttribute('data-mol')], { t: 62, g: 7, num: true }) + '</svg></div>';
      $$('.n-lia, .n-non', el).forEach(function (n) { n.style.transition = 'opacity .5s'; n.style.opacity = 0; }); I.s.e = -1;
    },
    tick: function (el, I) {
      var e = etape(el); if (e === I.s.e) return; I.s.e = e;
      $$('.n-non', el).forEach(function (n, i) { n.style.transitionDelay = e >= 1 ? i * .12 + 's' : '0s'; n.style.opacity = e >= 1 ? 1 : 0; });
      $$('.n-lia', el).forEach(function (n, i) { n.style.transitionDelay = e >= 2 ? i * .12 + 's' : '0s'; n.style.opacity = e >= 2 ? 1 : 0; });
    }
  });

  /* trois schémas à 9 doublets pour HCOOH ; F : atomes qui n'ont pas le bon nombre de doublets */
  var BASE = [['H', 40, 130], ['C', 130, 130], ['O', 205, 52], ['O', 205, 208], ['H', 285, 268]];
  var TROIS = [
    { A: BASE, L: [[0, 1, 1], [1, 2, 2], [1, 3, 2], [3, 4, 1]], N: [[2, -90], [2, 0], [3, 135]], F: { 1: 5 } },
    { A: BASE, L: [[0, 1, 2], [1, 2, 1], [1, 3, 1], [3, 4, 1]], N: [[2, -135], [2, -45], [2, 45], [3, 135]], F: { 0: 2, 3: 3 } },
    { A: BASE, L: [[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1]], N: [[2, -90], [2, 0], [3, 135], [3, -45]], F: {} }];
  SonW.def('trois', {
    build: function (el, I) {
      el.innerHTML = '<div class="trois">' + TROIS.map(function (m, i) {
        var f = Object.keys(m.F).map(function (a) { var p = m.A[a], bas = +a === 3; return '<g class="faux" opacity="0" style="transition:opacity .5s"><circle cx="' + p[1] + '" cy="' + p[2] + '" r="29" fill="none" stroke="#ff5a6e" stroke-width="3.5"/><text x="' + (p[1] + (bas ? -34 : +a === 0 ? 14 : -42)) + '" y="' + (p[2] + (bas ? 60 : 56)) + '" font-size="19" font-weight="700" fill="#ff8596" text-anchor="middle">' + m.F[a] + ' doublets</text></g>'; }).join('');
        return '<div' + (Object.keys(m.F).length ? '' : ' class="ok"') + '><svg viewBox="0 0 320 300" width="100%" font-family="Outfit, sans-serif">' + lewis(m, { t: 38, g: 4.6 }) + f + '</svg></div>';
      }).join('') + '</div>'; I.s.e = -1;
    },
    tick: function (el, I) { var e = etape(el); if (e === I.s.e) return; I.s.e = e; $('.trois', el).classList.toggle('rep', e > 0); $$('.faux', el).forEach(function (g) { g.setAttribute('opacity', e > 0 ? 1 : 0); }); }
  });

  /* ================================================================= */
  /* Tableau périodique des 18 premiers éléments                           */
  /* ================================================================= */
  var COLC = { 1: '#e84a9b', 2: '#b04fd0', 13: '#4a86f0', 14: '#2fb3b8', 15: '#4cc05a', 16: '#f0a132', 17: '#ff7050', 18: '#e8394a' };
  var LIGC = { 1: '#f0953a', 2: '#d0448f', 3: '#3fae5c' };
  function htmlConf(Z, mode) {
    var L = remplir(Z), nmax = L[L.length - 1][2], seule = mode === 'cond' || mode === 'gaz';
    var T = L.map(function (c, i) {
      var s = c[0], x = '<sup>' + c[1] + '</sup>', val = c[2] === nmax;
      if (mode === 'blocs') return i === L.length - 1 ? s[0] + '<b>' + s[1] + x + '</b>' : '<i>' + s + x + '</i>';
      if (mode === 'periodes') return val ? '<b>' + s[0] + '</b>' + s[1] + x : '<i>' + s + x + '</i>';
      if (mode === 'valence' || mode === 'familles') return val ? '<b>' + s + x + '</b>' : '<i>' + s + x + '</i>';
      if (seule) return val ? '<b>' + s + x + '</b>' : '';
      return s + x;
    });
    if (seule) return (nmax > 1 ? '[' + (nmax === 2 ? 'He' : 'Ne') + '] ' : '') + (T.length > 1 ? '<br>' : '') + T.filter(Boolean).join(' ');
    return T.length > 3 ? T.slice(0, 3).join(' ') + '<br>' + T.slice(3).join(' ') : T.join(' ');
  }
  function centre(sy, lia, non) {
    var cl = sy === 'Cℓ';
    return '<svg viewBox="0 0 110 110" font-family="Outfit, sans-serif">' + lia.map(function (a) { return trait(a, cl ? 24 : 21, 40, JAUNE, false); }).join('') +
      non.map(function (a) { var lat = Math.abs(Math.cos(a * Math.PI / 180)) > .8; return trait(a, cl && lat ? 24 : 20, cl && !lat ? 12 : 10, BLEU, true); }).join('') + symbole(sy, 55, 55, 30) + '</svg>';
  }
  function trait(a, r0, r1, col, perp) { a *= Math.PI / 180; var c = Math.cos(a), s = Math.sin(a), P = perp ? [55 + r0 * c - r1 * s, 55 + r0 * s + r1 * c, 55 + r0 * c + r1 * s, 55 + r0 * s - r1 * c] : [55 + r0 * c, 55 + r0 * s, 55 + r1 * c, 55 + r1 * s]; return '<line x1="' + P[0] + '" y1="' + P[1] + '" x2="' + P[2] + '" y2="' + P[3] + '" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/>'; }
  var LIENS = { 1: [[0], []], 14: [[0, 90, 180, 270], []], 15: [[0, 90, 180], [270]], 16: [[45, 135], [225, 315]], 17: [[0], [90, 180, 270]] };
  var IONS = { 1: '+', 2: '2+', 16: '2−', 17: '−' };

  SonW.def('tableau', {
    build: function (el, I) {
      var mode = el.getAttribute('data-mode') || 'conf', h = '', cibles = (el.getAttribute('data-cible') || '').split(';').filter(Boolean);
      [1, 2, 0, 13, 14, 15, 16, 17, 18].forEach(function (c, i) { h += '<div class="hd" style="grid-row:1;grid-column:' + (i + 1) + '">' + (c || '…') + '</div>'; });
      for (var Z = 1; Z <= 18; Z++) {
        var p = ligneCol(Z), l = p[0], c = p[1], g = c <= 2 ? c : c - 9, sy = SYM[Z - 1], cl = 'c', col = '#4a90e8', H = '', av = '<span class="z">' + Z + '</span><span class="sy">' + sy + '</span>';
        if (mode === 'blocs') col = c <= 2 || Z === 2 ? '#ffa92e' : '#3fc062';
        if (mode === 'familles' || mode === 'cond') col = COLC[c];
        if (mode === 'periodes') col = LIGC[l];
        if (mode === 'valence') H = '--h:' + COLC[c] + ';';
        if (mode === 'conf' || mode === 'blocs' || mode === 'valence' || mode === 'familles' || mode === 'cond' || mode === 'periodes') av += '<span class="cf">' + htmlConf(Z, mode) + '</span>';
        if (mode === 'gaz') { if (c === 18) { col = '#e8394a'; av += '<span class="cf">' + htmlConf(Z, mode) + '</span>'; } else cl += ' off'; }
        if (mode === 'vide') { cl += ' vd'; av = '<span class="sy">&nbsp;</span>'; if (cibles.indexOf(l + ',' + c) >= 0) { cl += ' but'; av = '<span class="sy">' + sy + '</span>'; } }
        if (mode === 'ions') { if (c === 18) { col = '#e8394a'; av = '<span class="sy">' + sy + '</span>'; } else if (IONS[c]) { col = c <= 2 ? '#ff8a4a' : '#3f9df5'; cl += c <= 2 ? ' cat' : ' ani'; av = '<span class="sy">' + sy + '<sup class="ch">' + IONS[c] + '</sup></span>'; } else { cl += ' off'; av = '<span class="sy">' + sy + '</span>'; } }
        if (mode === 'liaisons') { if (c === 18) { col = '#e8394a'; av = '<span class="sy">' + sy + '</span>'; } else if (LIENS[c] && (c > 2 || Z === 1)) { col = COLC[c === 1 ? 17 : c]; cl += ' cov'; av = centre(sy, LIENS[c][0], LIENS[c][1]); } else { cl += ' off'; av = '<span class="sy">' + sy + '</span>'; } }
        h += '<div class="' + cl + '" data-c="' + c + '" style="--i:' + (Z - 1) + ';--c:' + col + ';' + H + 'grid-row:' + (l + 1) + ';grid-column:' + g + '">' + av + '</div>';
      }
      if (mode === 'periodes') h += '<div class="zone"><svg viewBox="0 0 440 118" height="118" font-family="Outfit, sans-serif">' + [[3, 56], [2, 38], [1, 20]].map(function (q) { return '<circle cx="62" cy="59" r="' + q[1] + '" fill="' + LIGC[q[0]] + '" fill-opacity=".35" stroke="' + LIGC[q[0]] + '" stroke-width="2.5"/>'; }).join('') + '<circle cx="62" cy="59" r="5" fill="#fff"/>' + [1, 2, 3].map(function (n) { return '<text x="145" y="' + (n * 36 - 6) + '" font-size="22" font-weight="700" fill="' + ['#ffc07a', '#ff8fc8', '#7fe39a'][n - 1] + '">n = ' + n + '  →  ' + n + (n === 1 ? 're' : 'e') + ' période</text>'; }).join('') + '</svg></div>';
      if (mode === 'blocs') h += '<div class="zone"><svg viewBox="0 0 440 60" height="60" font-family="Outfit, sans-serif" font-size="25" font-weight="800"><text x="110" y="38" text-anchor="middle" fill="#ffc46b">bloc s</text><text x="330" y="38" text-anchor="middle" fill="#7fe39a">bloc p</text></svg></div>';
      if (mode === 'ions') h += '<div class="bande cat" style="grid-row:5;grid-column:1/4;color:#ffb08a">perdent des électrons<br>→ cations</div><div class="bande ani" style="grid-row:5;grid-column:6/10;color:#8cc8ff">gagnent des électrons<br>→ anions</div>';
      if (mode === 'liaisons') h += '<div class="bande cov" style="grid-row:5;grid-column:4/10;color:#ff9fd2">ceux qui précèdent les gaz nobles forment des liaisons covalentes</div>';
      el.innerHTML = '<div class="tp ' + mode + (mode === 'vide' ? ' bas' : '') + '">' + h + '</div>'; I.s.e = -1; I.s.mode = mode;
    },
    enter: function (el, I) { if (I.s.mode !== 'conf') return; var g = $('.tp', el); g.classList.remove('app'); void g.offsetWidth; g.classList.add('app'); },
    tick: function (el, I) {
      var s = I.s, e = etape(el); if (e === s.e) return; s.e = e;
      function voir(sel, on) { $$(sel, el).forEach(function (n) { n.classList.toggle('attente', !on); }); }
      if (s.mode === 'ions') { voir('.cat', e >= 1); voir('.ani', e >= 2); }
      if (s.mode === 'liaisons') voir('.cov', e >= 1);
      if (s.mode === 'vide') $$('.but', el).forEach(function (n) { var on = e >= 1 || !$('.cpt', el.closest('section')); n.classList.toggle('cible', on); n.style.setProperty('--c', on ? '#ff5a5a' : '#4a90e8'); $('.sy', n).style.opacity = on ? 1 : 0; });
    }
  });

  /* ================================================================= */
  /* Tableau complet et blocs                                              */
  /* ================================================================= */
  var TOUS = ('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn ' +
    'Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og').split(' ');
  function placeZ(Z) {                                                            // [ligne, colonne, bloc] ; f : lignes 9 et 10 de la grille
    if (Z <= 2) return [1, Z === 1 ? 1 : 18, 's'];
    if (Z <= 18) { var a = Z - (Z <= 10 ? 2 : 10); return [Z <= 10 ? 2 : 3, a <= 2 ? a : a + 10, a <= 2 ? 's' : 'p']; }
    if (Z <= 54) { var b = Z - (Z <= 36 ? 18 : 36); return [Z <= 36 ? 4 : 5, b, b <= 2 ? 's' : b <= 12 ? 'd' : 'p']; }
    var c = Z - (Z <= 86 ? 54 : 86), l = Z <= 86 ? 6 : 7;
    if (c <= 2) return [l, c, 's']; if (c <= 16) return [l + 3, c + 1, 'f']; if (c === 17) return [l + 3, 18, 'd']; return [l, c - 14, c <= 26 ? 'd' : 'p'];
  }
  SonW.def('tabper', {
    build: function (el, I) {
      var h = ''; for (var Z = 1; Z <= 118; Z++) { var p = placeZ(Z); h += '<div class="c ' + p[2] + '" style="grid-row:' + p[0] + ';grid-column:' + p[1] + '"><span class="z">' + Z + '</span><span class="sy">' + TOUS[Z - 1] + '</span></div>'; }
      h += '<div class="c f ren" style="grid-row:6;grid-column:3">57-71</div><div class="c f ren" style="grid-row:7;grid-column:3">89-103</div><div class="trou" style="grid-row:8"></div>';
      h += '<div class="bl s" style="grid-row:1;grid-column:2/4">s</div><div class="bl p" style="grid-row:1;grid-column:13/18">p</div><div class="bl d" style="grid-row:3;grid-column:3/13">d</div><div class="bl f" style="grid-row:9/11;grid-column:2/4">f</div>';
      el.innerHTML = '<div class="tper">' + h + '</div>'; I.s.e = -1;
    },
    tick: function (el, I) { var e = etape(el); if (e === I.s.e) return; I.s.e = e; $('.tper', el).className = 'tper e' + e; }
  });

  /* ================================================================= */
  /* Couches concentriques                                                 */
  /* ================================================================= */
  SonW.def('couches', {
    build: function (el, I) { var s = I.s; s.cv = canvas(el, 760, 460); s.t0 = null; s.P = []; for (var i = 0; i < 1500; i++) { var n = i % 15 < 3 ? 1 : i % 15 < 8 ? 2 : 3; s.P.push(tirage({ n: n })); } },
    enter: function (el, I) { I.s.t0 = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t), cx = 270, cy = 230; if (s.t0 == null) s.t0 = t;
      ctx.clearRect(0, 0, 760, 460); var C = ['', '#ffb84a', '#ff6fb0', '#6fe08f'], R = [0, 56, 120, 184];
      [3, 2, 1].forEach(function (n) {
        var a = lisse((t - s.t0 - (n - 1) * .8) / .9); if (a <= 0) return;
        var g = ctx.createRadialGradient(cx, cy, Math.max(0, R[n] - 40), cx, cy, R[n] + 26), f = [0, .26, .17, .13][n];
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.55, C[n] + Math.round(255 * f * a).toString(16).padStart(2, '0')); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R[n] + 26, 0, 6.2832); ctx.fill();
        s.P.forEach(function (p) { if (p.n !== n) return; p.v -= dt; if (p.v < 0) tirage(p); disque(ctx, cx + p.r * Math.cos(p.a), cy + p.r * Math.sin(p.a), 1.5, C[n], a * .85 * Math.min(1, p.v * 2, (p.d - p.v) * 4 + .05)); });
        var y = cy - 118 + (n - 1) * 84, x = 530; ctx.globalAlpha = a; ctx.strokeStyle = C[n]; ctx.lineWidth = 2; ctx.beginPath(); var an = [0, -.75, -.12, .33][n]; ctx.moveTo(cx + R[n] * Math.cos(an), cy + R[n] * Math.sin(an)); ctx.lineTo(x - 14, y); ctx.stroke(); disque(ctx, cx + R[n] * Math.cos(an), cy + R[n] * Math.sin(an), 5, C[n], a); ctx.globalAlpha = a; texte(ctx, 'couche n = ' + n, x, y, C[n], 26, 'left', 800); ctx.globalAlpha = 1;
      });
      noyau(ctx, cx, cy, 1.25, t); texte(ctx, 'noyau', cx, cy + 28, '#fff', 16, 'center', 700);
    }
  });
  function tirage(p) { p.r = [0, 56, 120, 184][p.n] + (Math.random() + Math.random() + Math.random() - 1.5) * 30; p.a = hasard(0, 6.2832); p.d = p.v = hasard(.6, 2.4); return p; }

  /* ================================================================= */
  /* Remplissage des sous-couches                                          */
  /* ================================================================= */
  SonW.def('remplissage', {
    build: function (el, I) {
      var s = I.s; s.Z = 1; s.auto = false; s.A = PLACES.map(function () { return 0; });
      el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="w-row">' + btn('−', '', 'data-d="-1" aria-label="Retirer un électron"') + '<label class="mw-sl"><span class="w-lab">Z</span><input class="w-range rp-z" type="range" min="1" max="18" step="1" value="1" aria-label="Numéro atomique Z"></label>' + btn('+', '', 'data-d="1" aria-label="Ajouter un électron"') + btn('▶ Remplir', 'go', 'data-a="1"') + '</div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), 860, 400); var r = $('.rp-z', el);
      s.regle = function (Z) { s.Z = clamp(Z, 1, 18); r.value = s.Z; };
      r.addEventListener('input', function () { s.auto = false; s.Z = +r.value; });
      el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.getAttribute('data-d')) { s.auto = false; s.regle(s.Z + +b.getAttribute('data-d')); } else { if (s.Z === 18) { s.regle(1); s.A = s.A.map(function () { return 0; }); } s.auto = true; s.ta = .5; } });
    },
    leave: function (el, I) { I.s.auto = false; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t), Z = s.Z;
      if (s.auto) { s.ta -= dt; if (s.ta <= 0) { s.ta = .75; if (Z < 18) s.regle(Z + 1); else s.auto = false; } }
      for (var i = 0; i < 18; i++) s.A[i] = i < Z ? Math.min(1, s.A[i] + ((i ? s.A[i - 1] > .35 : true) ? dt / .55 : 0)) : Math.max(0, s.A[i] - dt / .3);
      ctx.clearRect(0, 0, 860, 400); cible(ctx, 215, 200, 186, s.A, t, { dehors: .9 }); nomsSC(ctx, 215, 200, 186, 3);
      var L = remplir(Z), d = L[L.length - 1], x = 640;
      texte(ctx, SYM[Z - 1], x, 96, '#fff', 92, 'center', 800); texte(ctx, NOM[Z - 1], x, 162, '#cfd6f5', 25, 'center', 600); texte(ctx, 'Z = ' + Z + ' : ' + Z + ' électron' + (Z > 1 ? 's' : ''), x, 198, '#cfd6f5', 21, 'center', 600);
      config(ctx, L.map(function (c) { return [c[0], String(c[1]), c[0][1] === 's' ? CS : CPV]; }), x, 268, L.length > 4 ? 38 : 42, 'center');
      var max = d[0][1] === 's' ? 2 : 6, plein = d[1] === max;
      for (i = 0; i < max; i++) { var bx = x - (max - 1) * 17 + i * 34; ctx.beginPath(); ctx.arc(bx, 334, 11, 0, 6.2832); ctx.strokeStyle = max === 2 ? CS : CPV; ctx.lineWidth = 2; ctx.stroke(); if (i < d[1]) electron(ctx, bx, 334, 7, '#fff2c0'); }
      texte(ctx, 'sous-couche ' + d[0], x, 370, max === 2 ? CS : CPV, 18, 'center', 700);
      message(el, s, 'Sous-couche <b>' + d[0] + '</b> : ' + d[1] + ' électron' + (d[1] > 1 ? 's' : '') + ' sur ' + max + (plein ? ', elle est <span class="ok">saturée</span>.' + (Z < 18 && Z !== 18 ? ' L’électron suivant ira sur <b>' + SC[L.length][0] + '</b>.' : '') : '.'));
    }
  });

  /* ================================================================= */
  /* Formation d'un ion monoatomique                                       */
  /* ================================================================= */
  var CHOIX = [[3, -1], [11, -1], [16, 2], [9, 1], [17, 1]];
  SonW.def('ion', {
    build: function (el, I) {
      var s = I.s; s.i = 1; s.ion = false; s.A = PLACES.map(function () { return 0; }); s.a = 0;
      el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="w-row">' + CHOIX.map(function (c, i) { return btn(NOM[c[0] - 1], '', 'data-i="' + i + '"'); }).join('') + btn('Former l’ion', 'go', 'data-g="1"') + '</div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), 860, 380);
      function maj() { $$('[data-i]', el).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === s.i); }); $('[data-g]', el).textContent = s.ion ? '↺ Revenir à l’atome' : 'Former l’ion'; }
      function neuf() { var Z = CHOIX[s.i][0]; s.A = s.A.map(function (_, i) { return i < Z ? 1 : 0; }); s.ion = false; s.a = 0; }
      neuf(); maj();
      el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.getAttribute('data-i')) { s.i = +b.getAttribute('data-i'); neuf(); } else s.ion = !s.ion; maj(); });
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t), Z = CHOIX[s.i][0], q = CHOIX[s.i][1], n = Z + (s.ion ? q : 0), gaz = Z + q, sy = SYM[Z - 1], cou = Z <= 10 ? 2 : 3;
      for (var i = 0; i < 18; i++) s.A[i] = i < n ? Math.min(1, s.A[i] + dt / 1.3) : Math.max(0, s.A[i] - dt / 1.3);
      s.a = clamp(s.a + (s.ion ? dt : -dt) / 1.3, 0, 1); var a = lisse(s.a), fini = s.a >= 1;
      ctx.clearRect(0, 0, 860, 380);
      var deb = Z <= 10 ? 2 : 10, R = Z <= 10 ? 218 : 160;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 440, 380); ctx.clip(); cible(ctx, 205, 190, R, s.A, t, { couches: cou, val: deb, dehors: 1.25, neuf: function (i) { return i >= Z; } }); nomsSC(ctx, 205, 190, R, cou); ctx.restore();
      var x = 640, L = remplir(Z), M = remplir(gaz), ch = (Math.abs(q) > 1 ? Math.abs(q) : '') + (q < 0 ? '+' : '−');
      function conf(L, c) { var nm = L[L.length - 1][2]; return L.map(function (m) { return [m[0], String(m[1]), c || (m[2] === nm ? VALC : '#cfd6f5')]; }); }
      ctx.globalAlpha = 1 - .55 * a; texte(ctx, 'atome ' + sy, x, 48, '#fff', 25, 'center', 700); config(ctx, conf(L), x, 88, 30, 'center'); ctx.globalAlpha = 1;
      if (a > 0) {
        ctx.globalAlpha = a; texte(ctx, q < 0 ? '− ' + Math.abs(q) + ' électron' + (q < -1 ? 's' : '') : '+ ' + q + ' électron' + (q > 1 ? 's' : ''), x, 138, q < 0 ? '#ffb08a' : '#7fe3ff', 23, 'center', 800); texte(ctx, '↓', x, 168, '#fff', 26, 'center', 700);
        config(ctx, [['ion ' + sy, ch, q < 0 ? '#ffb08a' : '#7fe3ff']], x, 216, 44, 'center'); config(ctx, conf(M, '#4cf09a'), x, 272, 30, 'center'); texte(ctx, 'comme ' + (/^[aeiouyéh]/.test(NOM[gaz - 1]) ? 'l’' : 'le ') + NOM[gaz - 1] + ' (gaz noble)', x, 316, '#4cf09a', 21, 'center', 700); ctx.globalAlpha = 1;
      }
      var gn = (/^[aeiouyéh]/.test(NOM[gaz - 1]) ? 'de l’' : 'du ') + NOM[gaz - 1], at = (/^[aeiouyéh]/.test(NOM[Z - 1]) ? 'L’' : 'Le ') + NOM[Z - 1];
      message(el, s, fini ? (q < 0 ? 'En perdant ' : 'En gagnant ') + (Math.abs(q) > 1 ? Math.abs(q) + ' électrons' : 'un électron') + ', l’atome devient un <b>' + (q < 0 ? 'cation' : 'anion') + '</b> et prend la <span class="ok">configuration stable ' + gn + '</span>.' : at + ' a <b style="color:#ff8596">' + (Z - deb) + ' électron' + (Z - deb > 1 ? 's' : '') + ' de valence</b> ; le gaz noble le plus proche a ' + gaz + ' électrons.');
    }
  });

  /* ================================================================= */
  /* Liaison covalente                                                     */
  /* ================================================================= */
  /* atome : [symbole, électrons de valence, rayon de la couche de valence, gaz noble imité, électrons obtenus] */
  var AT = { H: ['H', 1, 58, 'l’hélium', 2], F: ['F', 7, 84, 'le néon', 8], Cl: ['Cℓ', 7, 96, 'l’argon', 8] };
  var PAIRES = [['H₂', 'H', 'H'], ['HF', 'H', 'F'], ['Cℓ₂', 'Cl', 'Cl']];
  function chlore(ctx, x, y, T) {
    texte(ctx, 'C', x - T * .16, y + 2, '#fff', T, 'center', 800); ctx.save(); ctx.translate(x + T * .2, y + T * .37); ctx.scale(T, T); ctx.strokeStyle = '#fff'; ctx.lineWidth = .088; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath();
    ELL.forEach(function (p, i) { if (i) ctx.bezierCurveTo.apply(ctx, p); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore();
  }
  SonW.def('liaison', {
    build: function (el, I) {
      var s = I.s; s.i = 1; s.a = 0; s.b = 0;
      el.innerHTML = '<div class="mw"><div class="mw-cv"></div><div class="w-row">' + PAIRES.map(function (p, i) { return btn(p[0], '', 'data-i="' + i + '"'); }).join('') + '</div><div class="mw-msg"></div></div>';
      s.cv = canvas($('.mw-cv', el), 860, 330);
      function maj() { $$('[data-i]', el).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-i') === s.i); }); }
      maj(); el.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (!b) return; s.i = +b.getAttribute('data-i'); s.a = 0; s.b = 0; maj(); });
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, dt = horloge(s, t), n = etape(el), P = PAIRES[s.i], G = AT[P[1]], D = AT[P[2]];
      s.a = n >= 1 ? Math.min(1, s.a + dt / 1.6) : Math.max(0, s.a - dt / .6); s.b = n >= 2 && s.a >= 1 ? Math.min(1, s.b + dt / 1.1) : Math.max(0, s.b - dt / .5);
      var LG = P[1] === 'Cl' ? 42 : 34, LD = P[2] === 'Cl' ? 42 : 34;                 // demi-largeur des symboles
      var a = lisse(s.a), b = lisse(s.b), cy = 150, d0 = G[2] + D[2] + 90, d1 = G[2] + D[2] - 34, d = mix(mix(d0, d1, a), LG + LD + 88, b), mx = 430 + (G[2] - D[2]) / 2 * .6, xg = mx - d / 2, xd = mx + d / 2;
      ctx.clearRect(0, 0, 860, 330);
      [[xg, G, '#ff9fd2'], [xd, D, '#8cb4ff']].forEach(function (q) { var g = ctx.createRadialGradient(q[0], cy, 6, q[0], cy, q[1][2]); g.addColorStop(0, 'rgba(255,255,255,.05)'); g.addColorStop(1, q[2]); ctx.globalAlpha = .26 * (1 - b); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q[0], cy, q[1][2], 0, 6.2832); ctx.fill(); ctx.globalAlpha = .9 * (1 - b); ctx.strokeStyle = q[2]; ctx.lineWidth = 2.4; ctx.stroke(); ctx.globalAlpha = 1; if (q[1][0] === 'Cℓ') chlore(ctx, q[0], cy, 56); else texte(ctx, q[1][0], q[0], cy + 2, '#fff', 56, 'center', 800); });
      // l'électron de chacun, puis le doublet commun ; à l'étape 2, chaque doublet devient un trait
      var xm = mix((xg + G[2] + xd - D[2]) / 2, (xg + LG + xd - LD) / 2, b), w = 1.6 * (1 - b), ex1 = xg + G[2], ex2 = xd - D[2];
            function paire(x, y, ux, uy, col, L) { ctx.globalAlpha = b; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - ux * L * b, y - uy * L * b); ctx.lineTo(x + ux * L * b, y + uy * L * b); ctx.stroke(); ctx.globalAlpha = 1; electron(ctx, x - ux * 10 + w * Math.sin(t * 2.4 + x), y - uy * 10 + w * Math.cos(t * 2 + y), 7, col, 1 - b); electron(ctx, x + ux * 10 + w * Math.cos(t * 2.2 + y), y + uy * 10 + w * Math.sin(t * 2.6 + x), 7, col, 1 - b); }
      [[xg, G, 180, LG], [xd, D, 0, LD]].forEach(function (q) { if (q[1][1] < 7) return; [q[2], 90, 270].forEach(function (an) { var r = mix(q[1][2], an === q[2] ? q[3] + 6 : 42, b), c = Math.cos(an * Math.PI / 180), si = Math.sin(an * Math.PI / 180); paire(q[0] + r * c, cy + r * si, -si, c, BLEU, q[1][0] === 'Cℓ' && an !== q[2] ? 24 : 20); }); });
      if (a < 1) { electron(ctx, mix(ex1, xm, a) + w * Math.sin(t * 2.2), cy - 10 * a, 7, '#ff9fd2'); electron(ctx, mix(ex2, xm, a) + w * Math.cos(t * 2.4), cy + 10 * a, 7, '#8cb4ff'); }
      else if (b <= 0) { electron(ctx, xm + w * Math.sin(t * 2.2), cy - 10, 7, JAUNE); electron(ctx, xm + w * Math.cos(t * 2.4), cy + 10, 7, JAUNE); }
      else { var l1 = xg + LG + 2, l2 = xd - LD - 2; ctx.globalAlpha = b; ctx.strokeStyle = JAUNE; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mix(xm, l1, b), cy); ctx.lineTo(mix(xm, l2, b), cy); ctx.stroke(); ctx.globalAlpha = 1; electron(ctx, xm, cy - 10 * (1 - b), 7, JAUNE, 1 - b); electron(ctx, xm, cy + 10 * (1 - b), 7, JAUNE, 1 - b); }
      // décompte sous chaque atome
      [[xg, G], [xd, D]].forEach(function (q, i) { var x = mx + (i ? 175 : -175), k = s.a >= 1; texte(ctx, q[1][0] + ' : ' + (k ? q[1][4] : q[1][1]) + ' électron' + ((k ? q[1][4] : q[1][1]) > 1 ? 's' : '') + ' de valence', x, 276, k ? '#4cf09a' : '#cfd6f5', 21, 'center', 700); if (k) texte(ctx, 'comme ' + q[1][3], x, 304, '#4cf09a', 18, 'center', 600); });
      message(el, s, n === 0 ? 'Deux atomes et leurs électrons de valence : chacun a un électron <b>célibataire</b>.' : n === 1 ? 'Chacun met un électron en commun : le <b class="dl">doublet liant</b> compte pour les deux atomes, qui gagnent donc un électron.' : 'Schéma de Lewis : chaque doublet est un trait, <b class="dl">liant</b> entre les deux atomes' + (G[1] + D[1] > 2 ? ', <b class="dnl">non liant</b> sur un seul atome.' : '.'));
    }
  });

  /* ================================================================= */
  /* Page de titre                                                         */
  /* ================================================================= */
  var PETITES = [
    { c: 'O', H: [40, 140], n: [225, 315] }, { c: 'N', H: [20, 90, 160], n: [270] }, { c: 'C', H: [0, 90, 180, 270], n: [] }, { c: 'F', H: [0], n: [90, 180, 270] }];
  SonW.def('herolewis', {
    build: function (el, I) { var s = I.s; s.cv = canvas(el, 520, 260); s.t0 = null; },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx; if (s.t0 == null) s.t0 = t; var T = (t - s.t0) / 7, m = PETITES[Math.floor(T) % 4], u = T - Math.floor(T), v = Math.min(lisse(u / .1), lisse((1 - u) / .1)), b = lisse((u - .42) / .14) * (1 - lisse((u - .9) / .08)), D = 98, K = .88, cx = 0, cy = 0;
      // la molécule entière (cercles compris) est centrée dans le cadre
      var bx = [-68, 68], by = [-68, 68]; m.H.forEach(function (a) { var x = D * Math.cos(a * Math.PI / 180), y = D * Math.sin(a * Math.PI / 180); bx = [Math.min(bx[0], x - 42), Math.max(bx[1], x + 42)]; by = [Math.min(by[0], y - 42), Math.max(by[1], y + 42)]; });
      ctx.clearRect(0, 0, 520, 260); ctx.save(); ctx.translate(260, 130); ctx.scale(K, K); ctx.translate(-(bx[0] + bx[1]) / 2, -(by[0] + by[1]) / 2); ctx.globalAlpha = v;
      function cercle(x, y, r, col) { var g = ctx.createRadialGradient(x, y, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.03)'); g.addColorStop(1, col); ctx.globalAlpha = v * .24; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.globalAlpha = v * .5; ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke(); ctx.globalAlpha = v; }
      cercle(cx, cy, 68, '#6fb2ff');
      m.H.forEach(function (a) { a *= Math.PI / 180; cercle(cx + D * Math.cos(a), cy + D * Math.sin(a), 42, '#ff9fd2'); });
      function doublet(x, y, ux, uy, col, L, i) {
        ctx.globalAlpha = v * b; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - ux * L * b, y - uy * L * b); ctx.lineTo(x + ux * L * b, y + uy * L * b); ctx.stroke(); ctx.globalAlpha = 1;
        if (b < 1) { var q = 7.5 + 1.5 * Math.sin(t * 2 + i), w = 2 * Math.sin(t * 2.7 + i * 2); ctx.save(); ctx.globalAlpha = v * (1 - b); [-1, 1].forEach(function (z) { var ex = x + z * ux * q - uy * w * z, ey = y + z * uy * q + ux * w * z; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(ex, ey, 5, 0, 6.2832); ctx.fill(); }); ctx.restore(); }
      }
      m.H.forEach(function (a, i) { a *= Math.PI / 180; var c = Math.cos(a), k = Math.sin(a); doublet(cx + mix(62, 53, b) * c, cy + mix(62, 53, b) * k, mix(-k, c, b > .02 ? 1 : 0), mix(c, k, b > .02 ? 1 : 0), JAUNE, 19, i); });
      m.n.forEach(function (a, i) { a *= Math.PI / 180; var c = Math.cos(a), k = Math.sin(a), r = mix(66, 32, b); doublet(cx + r * c, cy + r * k, -k, c, BLEU, 13, i + 4); });
      ctx.globalAlpha = v; texte(ctx, m.c, cx, cy + 2, '#fff', 42, 'center', 800); m.H.forEach(function (a) { a *= Math.PI / 180; texte(ctx, 'H', cx + D * Math.cos(a), cy + D * Math.sin(a) + 1, '#fff', 32, 'center', 700); }); ctx.globalAlpha = 1; ctx.restore();
    }
  });
})();
