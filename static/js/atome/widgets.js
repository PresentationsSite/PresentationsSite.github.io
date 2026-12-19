/*
 * Présentation « L'atome » (2nde) : widgets interactifs.
 * Chaque widget se place avec :  <div class="sw" data-w="nom"></div>  (voir js/son/core.js).
 *
 *   heroatome    page de titre : zoom automatique du nuage électronique (densité d'orbitale qui varie)
 *                jusqu'au noyau (nucléons agglomérés en agitation thermique), et retour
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

  /* Noyau : nucléons AGGLOMÉRÉS. Empilement compact en 3D obtenu par relaxation (cohésion vers le centre +
     répulsion au contact), puis projeté en 2D ; résultat mis en cache pour chaque couple (Z, N).
     Unités : rayon d'un nucléon = 1. */
  var CACHE = {};
  function nucleons(Z, N, seed) {
    var key = Z + '/' + N; if (CACHE[key]) return CACHE[key];
    var A = Z + N, R = rnd(seed || 7), P = [], d = 1.62, i, j, it, R0 = 0.9 * Math.cbrt(A);
    for (i = 0; i < A; i++) {
      var th = 2 * Math.PI * R(), ph = Math.acos(2 * R() - 1), r = R0 * Math.cbrt(R());
      P.push([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)]);
    }
    for (it = 0; it < 90; it++) {
      for (i = 0; i < A; i++) { P[i][0] *= 0.985; P[i][1] *= 0.985; P[i][2] *= 0.985; }          // cohésion
      for (i = 0; i < A; i++) for (j = i + 1; j < A; j++) {                                        // contact
        var p = P[i], q = P[j], dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], dd = dx * dx + dy * dy + dz * dz;
        if (dd < d * d) {
          var dl = Math.sqrt(dd) || 1e-3, k = (d - dl) / dl * 0.5;
          if (dd === 0) { dx = R() - .5; dy = R() - .5; dz = R() - .5; }
          dx *= k; dy *= k; dz *= k; p[0] -= dx; p[1] -= dy; p[2] -= dz; q[0] += dx; q[1] += dy; q[2] += dz;
        }
      }
    }
    var kinds = []; for (i = 0; i < Z; i++) kinds.push('p'); for (i = 0; i < N; i++) kinds.push('n');
    for (i = kinds.length - 1; i > 0; i--) { j = Math.floor(R() * (i + 1)); var t = kinds[i]; kinds[i] = kinds[j]; kinds[j] = t; }
    var rmax = 0;
    var L = P.map(function (p, i) {
      rmax = Math.max(rmax, Math.hypot(p[0], p[1], p[2]));
      return { x: p[0], y: p[1], z: p[2], k: kinds[i], f1: 5 + 4 * R(), f2: 5 + 4 * R(), ph: 6.28 * R() };
    });
    L.sort(function (u, v) { return u.z - v.z; });                       // du plus éloigné au plus proche
    return (CACHE[key] = { list: L, rayon: rmax + 1 });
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

  /* Noyau dessiné (rn : pixels par rayon de nucléon) ; agitation thermique : chaque nucléon tremble */
  function dessinNoyau(ctx, cx, cy, nuc, rn, t) {
    var Rr = nuc.rayon, amp = 0.16;
    nuc.list.forEach(function (q) {
      var jx = amp * Math.sin(q.f1 * t + q.ph) + 0.06 * Math.sin(17 * t + q.ph * 3);
      var jy = amp * Math.cos(q.f2 * t + q.ph * 1.3) + 0.06 * Math.cos(19 * t + q.ph * 2);
      var zn = q.z / Rr, r = rn * (0.94 + 0.08 * zn), x = cx + (q.x + jx) * rn, y = cy + (q.y + jy) * rn;
      bille(ctx, x, y, r, C[q.k]);
      if (zn < 0) { ctx.fillStyle = 'rgba(5,6,15,' + (-zn * 0.45) + ')'; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); }
    });
  }

  /* Nuage électronique : seulement un nuage (aucun électron ponctuel). À chaque image, des « positions
     probables » sont tirées au hasard : la densité suit une orbitale (cœur sphérique + deux lobes) dont
     l'orientation tourne lentement et la forme respire (mélange s / p variable). */
  function nuage(ctx, cx, cy, R, t, alpha, W, H) {
    if (alpha <= 0.01 || R < 2) return;
    var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.15);
    g.addColorStop(0, 'rgba(95,208,255,' + (0.30 * alpha) + ')');
    g.addColorStop(.45, 'rgba(95,208,255,' + (0.13 * alpha) + ')');
    g.addColorStop(1, 'rgba(95,208,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.15, 0, 2 * Math.PI); ctx.fill();
    var a = R / 4.4, phi = 0.35 * t, k = 0.55 + 0.4 * Math.sin(0.5 * t), Np = 2200;
    ctx.fillStyle = 'rgba(170,232,255,' + (0.5 * alpha) + ')';
    for (var i = 0; i < Np; i++) {
      var r = -a * Math.log(Math.random() * Math.random() + 1e-9), th, n = 0;
      do { th = 2 * Math.PI * Math.random(); n++; } while (n < 8 && Math.random() > (1 - k) + k * Math.pow(Math.cos(th - phi), 2));
      var x = cx + r * Math.cos(th), y = cy + r * Math.sin(th);
      if (x < -2 || y < -2 || x > W + 2 || y > H + 2) continue;
      ctx.fillRect(x, y, 1.3, 1.3);
    }
  }

  /* Électrons ponctuels (constructeur d'atome / d'ion) : petits, mouvement erratique (marche au hasard),
     tenus dans une couronne assez loin du noyau. */
  /* Électrons du constructeur : ils ORBITENT autour du noyau, vite, chacun sur sa propre orbite inclinée
     (vue en perspective), dont l'orientation, le rayon et la vitesse changent sans cesse au hasard :
     ils « dansent » en tout sens sans jamais faire de petits allers-retours sur place.
     z < 0 : derrière le noyau (dessiné avant lui), z ≥ 0 : devant. */
  function majElectrons(st, ne, dt, Rc) {
    while (st.length < ne) {
      st.push({
        th: 6.28 * Math.random(), om: (Math.random() < .5 ? -1 : 1) * (2.6 + 2.6 * Math.random()),
        inc: 0.2 + 1.0 * Math.random(), nod: 6.28 * Math.random(), dinc: (Math.random() - .5) * 1.6, dnod: (Math.random() - .5) * 1.8,
        r: Rc * (0.55 + 0.4 * Math.random()), rc: Rc * (0.55 + 0.4 * Math.random()), tr: []
      });
    }
    st.length = ne;
    st.forEach(function (e) {
      // le plan de l'orbite tourne et bascule au hasard (en restant assez ouvert : cos i ≥ 0,35)
      if (Math.random() < dt * 1.5) { e.dinc = (Math.random() - .5) * 2.2; e.dnod = (Math.random() - .5) * 2.4; }
      if (Math.random() < dt * 0.8) e.rc = Rc * (0.55 + 0.42 * Math.random());
      if (Math.random() < dt * 0.6) e.om = Math.sign(e.om) * (2.4 + 3 * Math.random());
      e.inc += e.dinc * dt; e.nod += e.dnod * dt;
      if (e.inc > 1.21) { e.inc = 1.21; e.dinc = -Math.abs(e.dinc); } if (e.inc < 0) { e.inc = 0; e.dinc = Math.abs(e.dinc); }
      e.r += (e.rc - e.r) * Math.min(1, dt * 2.5);
      e.th += e.om * dt;
      var ct = Math.cos(e.th), sn = Math.sin(e.th), ci = Math.cos(e.inc), si = Math.sin(e.inc), cO = Math.cos(e.nod), sO = Math.sin(e.nod);
      e.x = e.r * (ct * cO - sn * ci * sO); e.y = e.r * (ct * sO + sn * ci * cO); e.z = e.r * sn * si;
    });
  }
  function dessinElectrons(ctx, cx, cy, st, devant) {
    st.forEach(function (e) {
      if ((e.z >= 0) !== devant) return;
      var x = cx + e.x, y = cy + e.y, k = 0.8 + 0.25 * (e.z / (e.r || 1));        // un peu plus gros quand il est devant
      e.tr.push([x, y]); if (e.tr.length > 9) e.tr.shift();
      ctx.strokeStyle = 'rgba(95,208,255,.32)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); e.tr.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke();
      ctx.fillStyle = 'rgba(95,208,255,.28)'; ctx.beginPath(); ctx.arc(x, y, 5 * k, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = '#e8fbff'; ctx.beginPath(); ctx.arc(x, y, 2.1 * k, 0, 2 * Math.PI); ctx.fill();
    });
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
    var sc = w / largeur, cx = w / 2, cy = h / 2;
    var Rn = R_NUCLEON * sc;                                     // pixels par rayon de nucléon
    var Rnoyau = NOYAU_C.rayon * Rn;
    var Ra = R_ATOME * sc;
    // nuage : il s'efface quand on zoome au-delà de sa taille
    var alpha = Ra < 4 * w ? 1 : Math.max(0, 1 - (Math.log10(Ra / (4 * w))) / 1.5);
    nuage(ctx, cx, cy, Math.min(Ra, 60 * w), t, alpha, w, h);
    // noyau : un point lumineux tant qu'il est trop petit, puis ses nucléons agglomérés
    if (Rnoyau < 4) {
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 9);
      g.addColorStop(0, 'rgba(255,220,160,1)'); g.addColorStop(.3, 'rgba(255,140,90,.8)'); g.addColorStop(1, 'rgba(255,120,80,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 9, 0, 2 * Math.PI); ctx.fill();
    } else dessinNoyau(ctx, cx, cy, NOYAU_C, Rn, t);
    // barre d'échelle
    var lm = pasRond(largeur * 0.22), lp = lm * sc, x0 = w - 30 - lp, y0 = h - 26;
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + lp, y0);
    ctx.moveTo(x0, y0 - 7); ctx.lineTo(x0, y0 + 7); ctx.moveTo(x0 + lp, y0 - 7); ctx.lineTo(x0 + lp, y0 + 7); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '600 20px Outfit, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(longueur(lm), x0 + lp / 2, y0 - 14);
    return { Ra: Ra, Rnoyau: Rnoyau };
  }

  /* -------- page de titre : zoom automatique (aller-retour) -------- */
  SonW.def('heroatome', {
    build: function (el, I) {
      var cv = canvas(el, 400, 400); I.s.cv = cv; I.s.t0 = null;
      var lab = document.createElement('div'); lab.className = 'ha-lab'; el.appendChild(lab); I.s.lab = lab;
    },
    enter: function (el, I) { I.s.t0 = null; },
    tick: function (el, I, t) {
      var s = I.s; if (s.t0 === null) s.t0 = t;
      var T = 14, u = ((t - s.t0) % T) / T, k;                        // cycle : atome · zoom · noyau · dézoom
      if (u < .25) k = 0; else if (u < .5) k = ease((u - .25) / .25); else if (u < .75) k = 1; else k = 1 - ease((u - .75) / .25);
      var lmin = Math.log10(2.4e-10), lmax = Math.log10(1.6e-14);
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
      s.cv = canvas($('.zm-cv', el), 430, 430); s.r = $('.zm-r', el); s.info = $('.zm-info', el); s.anim = null;
      s.lmin = Math.log10(2.4e-10); s.lmax = Math.log10(1.6e-14);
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
      s.cv = canvas($('.nb-cv', el), 400, 340);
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
        var type = q === 0 ? 'atome ' + voyelle(E[1]) + E[1] : q > 0 ? 'cation (ion positif) :<br>' + E[1] + ' qui a <b>perdu</b> ' + q + ' électron' + (q > 1 ? 's' : '') : 'anion (ion négatif) :<br>' + E[1] + ' qui a <b>gagné</b> ' + (-q) + ' électron' + (q < -1 ? 's' : '');
        $('.nb-nom', el).innerHTML = '<b>' + E[1] + ' ' + A + '</b>' + radio + '<br><span class="nb-type">' + type + '</span>';
        var m = (A * 1.67).toLocaleString('fr-FR', { maximumFractionDigits: 1 });
        $('.nb-cpt', el).innerHTML = '<span class="lp">' + s.Z + ' proton' + (s.Z > 1 ? 's' : '') + '</span> · <span class="ln">' + s.N + ' neutron' + (s.N > 1 ? 's' : '') + '</span> · <span class="le">' + s.e + ' électron' + (s.e > 1 ? 's' : '') + '</span>' +
          '<br>A = Z + N = ' + s.Z + ' + ' + s.N + ' = <b>' + A + '</b> nucléons<br> charge : <b>' + (q === 0 ? '0 (neutre)' : (q > 0 ? '+' : MOINS) + Math.abs(q) + ' e') + '</b>' +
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
      if (s.tp == null) s.tp = t;
      var dt = Math.min(0.05, Math.max(0, t - s.tp)); s.tp = t;
      if (!s.els) s.els = [];
      ctx.clearRect(0, 0, w, h);
      // halo très léger, noyau (pas à l'échelle : en vrai il est 100 000 fois plus petit que le nuage), électrons
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 185);
      g.addColorStop(0, 'rgba(95,208,255,.16)'); g.addColorStop(1, 'rgba(95,208,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 185, 0, 2 * Math.PI); ctx.fill();
      var rn = Math.max(2.4, Math.min(15, 58 / s.nuc.rayon));        // le noyau tient dans ~60 px de rayon
      majElectrons(s.els, s.e, dt, 165);
      dessinElectrons(ctx, cx, cy, s.els, false);                      // derrière le noyau
      dessinNoyau(ctx, cx, cy, s.nuc, rn, t);
      dessinElectrons(ctx, cx, cy, s.els, true);                       // devant
    }
  });
})();
