/*
 * Présentation « L'atome » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 *
 *   heroatome    page de titre : zoom automatique du nuage électronique jusqu'au noyau, et retour
 *   zoom         le même zoom, piloté par un curseur (taille de la fenêtre de 1 nm à 1 fm) avec barre d'échelle
 *   noyau        constructeur d'atome ou d'ion : Z, N et nombre d'électrons réglables ;
 *                écriture conventionnelle, nom de l'élément, charge, masse ; dessin du noyau et du nuage.
 *                Attributs facultatifs : data-z, data-n, data-e (valeurs de départ)
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  var MOINS = '−', FIN = ' ';
  var C = { p: '#ff5f6d', n: '#57e39a', e: '#5fd0ff' };   // protons, neutrons, électrons

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function btn(txt, cls, attrs) { return '<button type="button" class="w-btn ' + (cls || '') + '" ' + (attrs || '') + '>' + txt + '</button>'; }
  function sup(n) { return '<sup>' + (n < 0 ? MOINS + (-n) : n) + '</sup>'; }

  /* Canvas net (écran haute densité), dimensions logiques w × h */
  function canvas(el, w, h) {
    var c = document.createElement('canvas'), r = Math.min(2.5, (window.devicePixelRatio || 1) * 1.5);
    c.width = Math.round(w * r); c.height = Math.round(h * r);
    c.style.width = w + 'px'; c.style.height = h + 'px';
    el.appendChild(c);
    var ctx = c.getContext('2d'); ctx.scale(r, r);
    return { c: c, ctx: ctx, w: w, h: h };
  }

  /* Petit générateur pseudo-aléatoire reproductible */
  function rnd(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  /* Nucléons tassés dans un disque (spirale du tournesol), protons et neutrons mélangés */
  function nucleons(Z, N, seed) {
    var A = Z + N, L = [], R = rnd(seed || 7), ga = Math.PI * (3 - Math.sqrt(5));
    var kinds = []; for (var i = 0; i < Z; i++) kinds.push('p'); for (i = 0; i < N; i++) kinds.push('n');
    for (i = kinds.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = kinds[i]; kinds[i] = kinds[j]; kinds[j] = t; }
    for (i = 0; i < A; i++) { var r = Math.sqrt(i + 0.5), a = i * ga; L.push({ x: r * Math.cos(a), y: r * Math.sin(a), k: kinds[i], z: R() }); }
    L.sort(function (u, v) { return u.z - v.z; });                       // ordre de dessin : effet de relief
    return { list: L, rayon: Math.sqrt(A + 0.5) };                         // rayon en « rayons de nucléon »
  }

  function bille(ctx, x, y, r, col) {
    var g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
    g.addColorStop(0, '#fff'); g.addColorStop(.25, col); g.addColorStop(1, shade(col));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill();
  }
  function shade(hex) {
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return 'rgb(' + Math.round(r * .35) + ',' + Math.round(g * .35) + ',' + Math.round(b * .35) + ')';
  }

  /* Dessine un noyau de nucléons (taille d'un nucléon : rn pixels) */
  function dessinNoyau(ctx, cx, cy, nuc, rn) {
    nuc.list.forEach(function (q) { bille(ctx, cx + q.x * rn * 1.75, cy + q.y * rn * 1.75, rn, C[q.k]); });
  }

  /* Nuage électronique : halo flou + électrons ponctuels qui « grouillent » */
  function dessinNuage(ctx, cx, cy, R, ne, t, alpha) {
    if (R > 1) {
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
      g.addColorStop(0, 'rgba(95,208,255,' + (0.30 * alpha) + ')');
      g.addColorStop(.55, 'rgba(95,208,255,' + (0.14 * alpha) + ')');
      g.addColorStop(1, 'rgba(95,208,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fill();
    }
    for (var i = 0; i < ne; i++) {
      // trajectoire « nuageuse » : somme de sinus incommensurables (pas d'orbite)
      var a = t * (0.9 + 0.13 * i) + i * 2.4, b = t * (1.37 + 0.07 * i) + i * 1.1;
      var rr = R * (0.25 + 0.6 * (0.5 + 0.5 * Math.sin(b))) ;
      var x = cx + rr * Math.cos(a) * (0.8 + 0.2 * Math.sin(1.7 * b)), y = cy + rr * Math.sin(a) * (0.8 + 0.2 * Math.cos(1.3 * a));
      ctx.fillStyle = 'rgba(95,208,255,.3)'; ctx.beginPath(); ctx.arc(x, y, 9, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = '#e8fbff'; ctx.beginPath(); ctx.arc(x, y, 3.6, 0, 2 * Math.PI); ctx.fill();
    }
  }

  /* ================================================================= */
  /* Zoom : de l'atome (0,1 nm) au noyau (quelques fm)                   */
  /* ================================================================= */
  var R_ATOME = 0.7e-10;                          // rayon du nuage du carbone (ordre de grandeur 10⁻¹⁰ m)
  var R_NUCLEON = 0.85e-15;                       // rayon d'un nucléon
  var NOYAU_C = nucleons(6, 6, 12);
  var PREF = [[-9, 'nm'], [-12, 'pm'], [-15, 'fm']];

  function longueur(m) {                          // 2e-11 m → « 20 pm »
    var e = Math.floor(Math.log10(m) + 1e-9), best = null;
    PREF.forEach(function (p) { if (e >= p[0] && (!best || p[0] > best[0])) best = p; });
    if (!best) best = PREF[2];
    var v = m / Math.pow(10, best[0]);
    return (Math.round(v * 100) / 100).toLocaleString('fr-FR') + FIN + best[1];
  }
  function pasRond(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), u = x / p; return (u < 2 ? 1 : u < 5 ? 2 : 5) * p; }

  /* largeur : largeur de la fenêtre, en mètres */
  function scene(ctx, w, h, largeur, t) {
    ctx.clearRect(0, 0, w, h);
    var s = w / largeur, cx = w / 2, cy = h / 2;
    var Rn = R_NUCLEON * s;                                      // pixels par rayon de nucléon
    var Rnoyau = NOYAU_C.rayon * Rn * 1.75;
    var Ra = R_ATOME * s;
    // nuage : visible tant qu'il n'est pas démesuré
    var alpha = Ra < 4 * w ? 1 : Math.max(0, 1 - (Math.log10(Ra / (4 * w))) / 1.5);
    var Rv = Math.min(Ra, 60 * w);
    dessinNuage(ctx, cx, cy, Rv, 0, t, alpha);
    // noyau : un point lumineux tant qu'il est trop petit, puis les nucléons
    if (Rnoyau < 3) {
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 9);
      g.addColorStop(0, 'rgba(255,220,160,1)'); g.addColorStop(.3, 'rgba(255,140,90,.8)'); g.addColorStop(1, 'rgba(255,120,80,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 9, 0, 2 * Math.PI); ctx.fill();
    } else dessinNoyau(ctx, cx, cy, NOYAU_C, Rn);
    if (Ra < 3 * w) dessinNuage(ctx, cx, cy, Rv, 6, t, 0);         // les 6 électrons du carbone (hors champ une fois zoomé)
    // barre d'échelle
    var lm = pasRond(largeur * 0.22), lp = lm * s, x0 = w - 30 - lp, y0 = h - 26;
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + lp, y0);
    ctx.moveTo(x0, y0 - 7); ctx.lineTo(x0, y0 + 7); ctx.moveTo(x0 + lp, y0 - 7); ctx.lineTo(x0 + lp, y0 + 7); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '600 20px Outfit, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(longueur(lm), x0 + lp / 2, y0 - 14);
    return { Ra: Ra, Rnoyau: Rnoyau };
  }

  /* -------- page de titre : zoom automatique (aller-retour) -------- */
  SonW.def('heroatome', {
    build: function (el, I) {
      var cv = canvas(el, 620, 330); I.s.cv = cv; I.s.t0 = null;
      var lab = document.createElement('div'); lab.className = 'ha-lab'; el.appendChild(lab); I.s.lab = lab;
    },
    enter: function (el, I) { I.s.t0 = null; },
    tick: function (el, I, t) {
      var s = I.s; if (s.t0 === null) s.t0 = t;
      var T = 14, u = ((t - s.t0) % T) / T, k;                        // cycle : atome · zoom · noyau · dézoom
      if (u < .25) k = 0; else if (u < .5) k = ease((u - .25) / .25); else if (u < .75) k = 1; else k = 1 - ease((u - .75) / .25);
      var lmin = Math.log10(2.4e-10), lmax = Math.log10(2.6e-14);
      var larg = Math.pow(10, lmin + (lmax - lmin) * k);
      scene(s.cv.ctx, s.cv.w, s.cv.h, larg, t - s.t0);
      var txt = k < .02 ? 'l’atome : environ 10' + sup(-10) + ' m' : k > .98 ? 'son noyau : environ 10' + sup(-15) + ' m' : 'zoom × ' + Math.round(Math.pow(10, (lmin - Math.log10(larg)))).toLocaleString('fr-FR');
      if (txt !== s.txt) { s.txt = txt; s.lab.innerHTML = txt; }
    }
  });
  function ease(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }

  /* -------- zoom piloté par un curseur -------- */
  SonW.def('zoom', {
    build: function (el, I) {
      var s = I.s;
      el.innerHTML = '<div class="zm"><div class="zm-cv"></div>' +
        '<div class="w-ctrl long"><span class="w-lab">atome</span><input class="w-range zm-r" type="range" min="0" max="1000" value="0" aria-label="Zoom"><span class="w-lab">noyau</span></div>' +
        '<div class="zm-info"></div><div class="w-row">' + btn('▶ Zoom automatique', 'go', 'data-auto="1"') + btn('Atome', '', 'data-k="0"') + btn('Noyau', '', 'data-k="1000"') + '</div></div>';
      s.cv = canvas($('.zm-cv', el), 760, 360); s.r = $('.zm-r', el); s.info = $('.zm-info', el); s.anim = null;
      s.lmin = Math.log10(2.4e-10); s.lmax = Math.log10(2.6e-14);
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.getAttribute('data-k') != null) { s.anim = null; s.r.value = b.getAttribute('data-k'); }
        else if (b.getAttribute('data-auto')) { s.anim = { from: +s.r.value, to: +s.r.value > 500 ? 0 : 1000, t0: null }; }
      });
      s.r.addEventListener('input', function () { s.anim = null; });
    },
    tick: function (el, I, t) {
      var s = I.s;
      if (s.anim) {
        if (s.anim.t0 === null) s.anim.t0 = t;
        var u = Math.min(1, (t - s.anim.t0) / 4.5);
        s.r.value = s.anim.from + (s.anim.to - s.anim.from) * ease(u);
        if (u >= 1) s.anim = null;
      }
      var k = +s.r.value / 1000, larg = Math.pow(10, s.lmin + (s.lmax - s.lmin) * k);
      var d = scene(s.cv.ctx, s.cv.w, s.cv.h, larg, t);
      var z = Math.round(Math.pow(10, s.lmin - Math.log10(larg)));
      var html = 'largeur de la fenêtre : <b>' + longueur(larg) + '</b> · grossissement × ' + z.toLocaleString('fr-FR');
      if (html !== s.last) { s.last = html; s.info.innerHTML = html; }
    }
  });

  /* ================================================================= */
  /* Constructeur de noyau, d'atome ou d'ion                              */
  /* ================================================================= */
  // [symbole, nom, nombre de masse de l'isotope le plus abondant (ou courant pour les radioactifs)]
  var EL = [null,
    ['H', 'hydrogène', 1], ['He', 'hélium', 4], ['Li', 'lithium', 7], ['Be', 'béryllium', 9], ['B', 'bore', 11], ['C', 'carbone', 12], ['N', 'azote', 14], ['O', 'oxygène', 16], ['F', 'fluor', 19], ['Ne', 'néon', 20],
    ['Na', 'sodium', 23], ['Mg', 'magnésium', 24], ['Al', 'aluminium', 27], ['Si', 'silicium', 28], ['P', 'phosphore', 31], ['S', 'soufre', 32], ['Cl', 'chlore', 35], ['Ar', 'argon', 40], ['K', 'potassium', 39], ['Ca', 'calcium', 40],
    ['Sc', 'scandium', 45], ['Ti', 'titane', 48], ['V', 'vanadium', 51], ['Cr', 'chrome', 52], ['Mn', 'manganèse', 55], ['Fe', 'fer', 56], ['Co', 'cobalt', 59], ['Ni', 'nickel', 58], ['Cu', 'cuivre', 63], ['Zn', 'zinc', 64],
    ['Ga', 'gallium', 69], ['Ge', 'germanium', 74], ['As', 'arsenic', 75], ['Se', 'sélénium', 80], ['Br', 'brome', 79], ['Kr', 'krypton', 84], ['Rb', 'rubidium', 85], ['Sr', 'strontium', 88], ['Y', 'yttrium', 89], ['Zr', 'zirconium', 90],
    ['Nb', 'niobium', 93], ['Mo', 'molybdène', 98], ['Tc', 'technétium', 98], ['Ru', 'ruthénium', 102], ['Rh', 'rhodium', 103], ['Pd', 'palladium', 106], ['Ag', 'argent', 107], ['Cd', 'cadmium', 114], ['In', 'indium', 115], ['Sn', 'étain', 120],
    ['Sb', 'antimoine', 121], ['Te', 'tellure', 130], ['I', 'iode', 127], ['Xe', 'xénon', 132], ['Cs', 'césium', 133], ['Ba', 'baryum', 138], ['La', 'lanthane', 139], ['Ce', 'cérium', 140], ['Pr', 'praséodyme', 141], ['Nd', 'néodyme', 142],
    ['Pm', 'prométhium', 145], ['Sm', 'samarium', 152], ['Eu', 'europium', 153], ['Gd', 'gadolinium', 158], ['Tb', 'terbium', 159], ['Dy', 'dysprosium', 164], ['Ho', 'holmium', 165], ['Er', 'erbium', 166], ['Tm', 'thulium', 169], ['Yb', 'ytterbium', 174],
    ['Lu', 'lutécium', 175], ['Hf', 'hafnium', 180], ['Ta', 'tantale', 181], ['W', 'tungstène', 184], ['Re', 'rhénium', 187], ['Os', 'osmium', 192], ['Ir', 'iridium', 193], ['Pt', 'platine', 195], ['Au', 'or', 197], ['Hg', 'mercure', 202],
    ['Tl', 'thallium', 205], ['Pb', 'plomb', 208], ['Bi', 'bismuth', 209], ['Po', 'polonium', 209], ['At', 'astate', 210], ['Rn', 'radon', 222], ['Fr', 'francium', 223], ['Ra', 'radium', 226], ['Ac', 'actinium', 227], ['Th', 'thorium', 232],
    ['Pa', 'protactinium', 231], ['U', 'uranium', 238]];
  var NB_PRE = [['¹H', 1, 0, 1], ['¹²C', 6, 6, 6], ['¹⁴C', 6, 8, 6], ['¹⁵N', 7, 8, 7], ['¹⁶O', 8, 8, 8], ['Na⁺', 11, 12, 10], ['Cl⁻', 17, 18, 18], ['Cu²⁺', 29, 34, 27], ['⁶³Cu', 29, 34, 29], ['¹⁹⁷Au', 79, 118, 79]];
  function voyelle(nom) { return /^[aeiouyhéè]/i.test(nom) ? 'd’' : 'de '; }

  SonW.def('noyau', {
    build: function (el, I) {
      var s = I.s;
      s.Z = +(el.getAttribute('data-z') || 6); s.N = +(el.getAttribute('data-n') || 6); s.e = +(el.getAttribute('data-e') || s.Z);
      el.innerHTML = '<div class="nb">' +
        '<div class="nb-g"><div class="nb-cv"></div><div class="nb-leg"><span class="lp">● proton</span><span class="ln">● neutron</span><span class="le">● électron</span></div></div>' +
        '<div class="nb-d"><div class="nb-not"></div><div class="nb-nom"></div>' +
        '<div class="nb-cpt"></div>' +
        '<div class="nb-sl">' +
        '<label><span class="lp">Z</span><input class="w-range nb-z" type="range" min="1" max="92" step="1" aria-label="Nombre de protons Z"><b class="v vz"></b></label>' +
        '<label><span class="ln">N</span><input class="w-range nb-n" type="range" min="0" max="146" step="1" aria-label="Nombre de neutrons N"><b class="v vn"></b></label>' +
        '<label><span class="le">e⁻</span><span class="nb-pm">' + btn('−', '', 'data-de="-1"') + '<b class="v ve"></b>' + btn('+', '', 'data-de="1"') + '</span></label>' +
        '</div></div>' +
        '<div class="w-row nb-pre">' + NB_PRE.map(function (p, i) { return btn(p[0], '', 'data-p="' + i + '"'); }).join('') + '</div></div>';
      s.cv = canvas($('.nb-cv', el), 400, 380);
      var rz = $('.nb-z', el), rn = $('.nb-n', el);
      function maj(nouveauZ) {
        if (nouveauZ) { s.N = EL[s.Z][2] - s.Z; s.e = s.Z; }
        s.N = Math.max(0, Math.min(146, s.N)); s.e = Math.max(0, Math.min(s.Z + 3, s.e));
        rz.value = s.Z; rn.value = s.N;
        $('.vz', el).textContent = s.Z; $('.vn', el).textContent = s.N; $('.ve', el).textContent = s.e;
        s.nuc = nucleons(s.Z, s.N, s.Z * 31 + s.N);
        var E = EL[s.Z], A = s.Z + s.N, q = s.Z - s.e;
        var ch = q === 0 ? '' : (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : MOINS);
        $('.nb-not', el).innerHTML = '<span class="az"><span class="a">' + A + '</span><span class="z">' + s.Z + '</span></span><span class="x">' + E[0] + '</span>' + (ch ? '<span class="q">' + ch + '</span>' : '');
        var radio = s.Z === 43 || s.Z === 61 || s.Z >= 83 ? ' <span class="nb-rad">☢ radioactif</span>' : '';
        var type = q === 0 ? 'atome ' + voyelle(E[1]) + E[1] : q > 0 ? 'cation (ion positif) : ' + E[1] + ' qui a <b>perdu</b> ' + q + ' électron' + (q > 1 ? 's' : '') : 'anion (ion négatif) : ' + E[1] + ' qui a <b>gagné</b> ' + (-q) + ' électron' + (q < -1 ? 's' : '');
        $('.nb-nom', el).innerHTML = '<b>' + E[1] + ' ' + A + '</b>' + radio + '<br><span class="nb-type">' + type + '</span>';
        var m = (A * 1.67).toLocaleString('fr-FR', { maximumFractionDigits: 1 });
        $('.nb-cpt', el).innerHTML = '<span class="lp">' + s.Z + ' proton' + (s.Z > 1 ? 's' : '') + '</span> · <span class="ln">' + s.N + ' neutron' + (s.N > 1 ? 's' : '') + '</span> · <span class="le">' + s.e + ' électron' + (s.e > 1 ? 's' : '') + '</span>' +
          '<br>A = Z + N = ' + s.Z + ' + ' + s.N + ' = <b>' + A + '</b> nucléons · charge : <b>' + (q === 0 ? '0 (neutre)' : (q > 0 ? '+' : MOINS) + Math.abs(q) + ' e') + '</b>' +
          '<br>masse ≈ A × 1,67 × 10' + sup(-27) + ' kg ≈ ' + m + ' × 10' + sup(-27) + ' kg';
      }
      s.maj = maj;
      rz.addEventListener('input', function () { s.Z = +rz.value; maj(true); });
      rn.addEventListener('input', function () { s.N = +rn.value; maj(false); });
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.getAttribute('data-de')) { s.e += +b.getAttribute('data-de'); maj(false); }
        else if (b.getAttribute('data-p') != null) { var p = NB_PRE[+b.getAttribute('data-p')]; s.Z = p[1]; s.N = p[2]; s.e = p[3]; maj(false); }
      });
      maj(false);
    },
    tick: function (el, I, t) {
      var s = I.s, ctx = s.cv.ctx, w = s.cv.w, h = s.cv.h, cx = w / 2, cy = h / 2;
      ctx.clearRect(0, 0, w, h);
      var rr = s.nuc.rayon, rn = Math.max(2.2, Math.min(13, 70 / (rr * 1.75)));    // le noyau tient dans ~70 px de rayon
      // halo, puis noyau (pas à l'échelle : en vrai il est 100 000 fois plus petit que le nuage), puis électrons
      dessinNuage(ctx, cx, cy, 175, 0, t, 1);
      dessinNoyau(ctx, cx, cy, s.nuc, rn);
      dessinNuage(ctx, cx, cy, 175, s.e, t, 0);
    }
  });
})();
