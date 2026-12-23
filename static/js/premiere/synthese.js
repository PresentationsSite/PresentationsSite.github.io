/*
 * Présentation « Synthèse » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "synthese" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   reflux     chauffer un ballon ouvert, avec réfrigérant (eau coupée ou froide), ou bouché : où vont les vapeurs
 *   recrist    recristallisation de l'acide benzoïque : volume d'eau et température réglables, courbe de solubilité
 *   distil     distillation cyclohexane-toluène sans colonne, ou avec : température en tête et composition des fractions
 *   ccm        chromatographie : chaque molécule alterne entre la silice et l'éluant
 *   legender   légender les cinq montages du chapitre
 *
 * La verrerie est dessinée par MONT.reflux, MONT.buchner, MONT.distil, MONT.ccm, MONT.ampoule.
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/synthese.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Synthèse : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Sy = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function bouton(c, d, t) { return '<button type="button" class="' + c + '" ' + d + '>' + t + '</button>'; }
  function f1(x) { return x.toFixed(1); }
  function txt(T, x, y, s, z, c, a, o) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (T.zt ? f1(z * T.zt) : z) + '" fill="' + (c || T.txt) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + T.gras + '"' + (o || '') + '>' + s + '</text>'; }
  function trait(x1, y1, x2, y2, c, w, o) { return '<path d="M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (o || '') + '/>'; }
  function fleche(x1, y1, x2, y2, c, w) { var d = Math.hypot(x2 - x1, y2 - y1), u, v, L = 4 + w * 2.6; if (d < L) { return ''; } u = (x2 - x1) / d; v = (y2 - y1) / d; return trait(x1, y1, x2 - u * L * .8, y2 - v * L * .8, c, w) + '<path d="M' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 - u * L - v * L * .5) + ' ' + f1(y2 - v * L + u * L * .5) + 'L' + f1(x2 - u * L + v * L * .5) + ' ' + f1(y2 - v * L - u * L * .5) + 'Z" fill="' + c + '"/>'; }

  function borne(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = borne(x); return x * x * (3 - 2 * x); }
  function normale() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.28318 * Math.random()); }
  function actif(el, a, v) { $$(el, '[data-' + a + ']').forEach(function (x) { var on = x.getAttribute('data-' + a) === String(v); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); }
  function choixDe(T, a, L) { return '<div class="' + T.seg + '">' + L.map(function (x, i) { return bouton('', 'data-' + a + '="' + i + '"', x); }).join('') + '</div>'; }

  /* ------------------------------------------------------------------ verrerie : chaque fonction rend un morceau de dessin SVG */
  function chem(d, f, c, w, o) { return '<path d="' + d + '" fill="' + f + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"' + (o || '') + '/>'; }
  function boite(x, y, w, h, f, c, e, r) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + (r || 0) + '" fill="' + f + '" stroke="' + (c || 'none') + '" stroke-width="' + (e || 0) + '"/>'; }
  function rond(x, y, r, f, c, e, o) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + f + '"' + (c ? ' stroke="' + c + '" stroke-width="' + e + '"' : '') + (o || '') + '/>'; }
  function niveau(cx, cy, r, n, f) { var y = cy + r - 2 * r * n, h; r -= 1.5; if (n <= .01) { return ''; } h = Math.sqrt(Math.max(0, r * r - (y - cy) * (y - cy))); return chem('M' + f1(cx - h) + ' ' + f1(y) + 'A' + r + ' ' + r + ' 0 ' + (n > .5 ? 1 : 0) + ' 0 ' + f1(cx + h) + ' ' + f1(y) + 'Z', f, 'none', 0); }
  function ballon(T, cx, cy, r, n, o) {   /* n : remplissage (fraction du diamètre) ; o.col : hauteur du haut du col */
    o = o || {}; var w = r * .23, y = cy - Math.sqrt(r * r - w * w), h = o.col || cy - r * 1.6;
    return chem('M' + f1(cx - w) + ' ' + f1(h) + 'V' + f1(y) + 'A' + r + ' ' + r + ' 0 1 0 ' + f1(cx + w) + ' ' + f1(y) + 'V' + f1(h), T.verre, 'none', 0) + niveau(cx, cy, r, n, o.liq || T.liq) + (o.nu ? '' : [[-.3, .82], [-.08, .9], [.16, .87], [.34, .8]].map(function (p) { return rond(cx + p[0] * r, cy + p[1] * r, r * .055, T.ponce, T.vtr, T.ep * .7); }).join(''))
      + chem('M' + f1(cx - w - 2) + ' ' + f1(h) + 'M' + f1(cx - w) + ' ' + f1(h) + 'V' + f1(y) + 'A' + r + ' ' + r + ' 0 1 0 ' + f1(cx + w) + ' ' + f1(y) + 'V' + f1(h), 'none', T.vtr, T.epd * .8);
  }
  function chauffe(T, cx, cy, r) { var R = r * 1.05, x = r * 1.36, y = cy + r * .12, b = cy + r * 1.36, k = r * .14, h = Math.sqrt(R * R - (y - cy) * (y - cy)); return chem('M' + f1(cx - x) + ' ' + f1(y) + 'H' + f1(cx - h) + 'A' + f1(R) + ' ' + f1(R) + ' 0 0 0 ' + f1(cx + h) + ' ' + f1(y) + 'H' + f1(cx + x) + 'V' + f1(b - k) + 'Q' + f1(cx + x) + ' ' + f1(b) + ' ' + f1(cx + x - k) + ' ' + f1(b) + 'H' + f1(cx - x + k) + 'Q' + f1(cx - x) + ' ' + f1(b) + ' ' + f1(cx - x) + ' ' + f1(b - k) + 'Z', T.chauffe, T.tchauffe, T.ep); }
  function elevateur(T, cx, y, l, h) { return trait(cx - l * .36, y + 6, cx + l * .36, y + h - 6, T.metal, T.eps) + trait(cx + l * .36, y + 6, cx - l * .36, y + h - 6, T.metal, T.eps) + rond(cx, y + h / 2, 3.2, T.metal) + boite(cx - l / 2, y, l, 7, T.metal, 'none', 0, 2) + boite(cx - l / 2, y + h - 7, l, 7, T.metal, 'none', 0, 2); }
  function potence(T, x, y0, y1, a, b) { return boite(x - 3, y0, 6, y1 - y0, T.metal, 'none', 0, 3) + boite(x - a, y1 - 8, a + b, 8, T.metal, 'none', 0, 3); }
  function pince(T, x, x1, y, w) { return boite(x - 8, y - 6, 16, 12, T.metal, 'none', 0, 3) + trait(x, y, x1 - w, y, T.metal, T.eps * 1.6) + chem('M' + f1(x1 - w - 3) + ' ' + (y - 6) + 'v12', 'none', T.metal, T.eps * 1.8) + chem('M' + f1(x1 - w - 3) + ' ' + (y - 5) + 'H' + f1(x1 + w + 2) + 'M' + f1(x1 - w - 3) + ' ' + (y + 5) + 'H' + f1(x1 + w + 2), 'none', T.metal, T.eps); }
  function boules(T, cx, y1, y2, haut, bas, eau) {   /* réfrigérant à boules vertical : manchon de y1 à y2, tube intérieur de haut à bas */
    var n = Math.floor((y2 - y1 - 14) / 24), y = (y1 + y2) / 2 - (n - 1) * 12, g = '', d = '', i, c;
    for (i = 0; i < n; i++) { c = y + i * 24; g += 'V' + f1(c - 9.8) + 'A11 11 0 0 0 ' + f1(cx - 5) + ' ' + f1(c + 9.8); } for (i = n - 1; i >= 0; i--) { c = y + i * 24; d += 'V' + f1(c + 9.8) + 'A11 11 0 0 0 ' + f1(cx + 5) + ' ' + f1(c - 9.8); }
    return chem('M' + (cx + 21) + ' ' + f1(y1 + 16) + 'h16v-9M' + (cx - 21) + ' ' + f1(y2 - 16) + 'h-16v9', 'none', T.vtr, T.epd * 2.6) + chem('M' + (cx + 21) + ' ' + f1(y1 + 16) + 'h16v-9M' + (cx - 21) + ' ' + f1(y2 - 16) + 'h-16v9', 'none', eau ? T.eauf : T.verre2, T.epd * 1.4) + boite(cx - 21, y1, 42, y2 - y1, eau ? T.eauf : T.verre, T.vtr, T.epd * .8, 9)
      + chem('M' + (cx - 5) + ' ' + haut + g + 'V' + bas + 'H' + (cx + 5) + d + 'V' + haut, T.verre2, T.vtr, T.eps * .8);
  }
  function gouttes(T, x, y, n) { var b = '', i; for (i = 0; i < n; i++) { b += chem('M' + x + ' ' + (y + i * 20) + 'q4.5 7 0 9q-4.5 -2 0 -9Z', T.liq, T.vtr, T.ep * .7); } return b; }
  function eprouvette(T, x, y, l, h, n, c) { return boite(x - l / 2 + 1, y + h - 2 - n * h, l - 2, n * h, c || T.liq, 'none', 0, 2) + chem('M' + (x - l / 2) + ' ' + y + 'V' + (y + h) + 'H' + (x + l / 2) + 'V' + y, 'none', T.vtr, T.epd * .8) + boite(x - l * .8, y + h, l * 1.6, 5, T.vtr, 'none', 0, 2) + [.25, .42, .59, .76].map(function (k) { return trait(x + l / 2 - 7, y + h * k, x + l / 2, y + h * k, T.vtr, T.ep); }).join(''); }

  /* ------------------------------------------------------------------ montages : { b: dessin, l: [[nom, x, y du point, x, y de l'étiquette, ancrage]…], w, h } */
  var MONT = {
    reflux: function (T, o) {
      o = o || {}; var b = '', x = 210; b += potence(T, 88, 24, 470, 40, 210) + elevateur(T, x, 416, 130, 46) + chauffe(T, x, 352, 46) + ballon(T, x, 352, 46, o.n === undefined ? .47 : o.n, { col: 280 });
      if (!o.seul) { b += boules(T, x, 78, 226, 44, 272, o.eau !== 0) + boite(x - 13, 264, 26, 20, T.verre2, T.vtr, T.epd * .7, 2) + pince(T, 88, x, 152, 24); } b += pince(T, 88, x, 292, 13);
      if (!o.seul && o.eau !== 0) { b += fleche(150, 258, 166, 232, T.eaufl, T.eps) + fleche(254, 70, 268, 46, T.eaufl, T.eps); }
      return { b: b, x: -52, w: 500, h: 480, l: [['réfrigérant à boules', x + 20, 170, 290, 170, 1], ['sortie de l\u2019eau', x + 38, 84, 290, 88, 1], ['entrée de l\u2019eau', x - 38, 222, 70, 232, 0], ['ballon', x + 40, 326, 290, 306, 1], ['mélange réactionnel', x + 18, 362, 290, 344, 1], ['pierre ponce', x + 12, 392, 290, 380, 1], ['chauffe-ballon', x + 58, 408, 290, 414, 1], ['support élévateur', x + 50, 446, 290, 448, 1], ['potence', 88, 120, 62, 120, 0]] };
    },
    buchner: function (T) {
      var b = '', x = 170, c = T.vtr, e = T.epd * .8; b += potence(T, 62, 40, 400, 34, 190) + pince(T, 62, x, 214, 16);
      b += chem('M214 262C270 252 290 268 352 258', 'none', T.tuyau, T.epd * 4) + chem('M' + (x - 14) + ' 196V240L' + (x - 62) + ' 372Q' + (x - 66) + ' 390 ' + (x - 48) + ' 390H' + (x + 48) + 'Q' + (x + 66) + ' 390 ' + (x + 62) + ' 372L' + (x + 14) + ' 240V196', T.verre, c, e) + chem('M' + (x + 17) + ' 257L216 262M' + (x + 20) + ' 266L216 270', 'none', c, e) + chem('M' + (x - 53) + ' 348H' + (x + 53) + 'L' + (x + 61) + ' 372Q' + (x + 64) + ' 388 ' + (x + 48) + ' 388H' + (x - 48) + 'Q' + (x - 64) + ' 388 ' + (x - 61) + ' 372Z', T.filtrat, 'none', 0);
      b += chem('M' + (x - 58) + ' 84V146H' + (x - 8) + 'V228H' + (x + 8) + 'V146H' + (x + 58) + 'V84', T.verre2, c, e) + chem('M' + (x - 21) + ' 192H' + (x + 21) + 'L' + (x + 14) + ' 208H' + (x - 14) + 'Z', T.joint, c, T.ep) + boite(x - 55, 137, 110, 5, T.papier, c, T.ep * .8) + chem('M' + (x - 52) + ' 136Q' + (x - 44) + ' 122 ' + (x - 30) + ' 126T' + (x + 4) + ' 122T' + (x + 34) + ' 125T' + (x + 52) + ' 136Z', T.cristal, T.tcristal, T.ep) + gouttes(T, x, 246, 4);
      b += boite(342, 160, 20, 22, T.metal, 'none', 0, 3) + chem('M344 180L346 250H358L360 180', T.verre2, c, e) + boite(338, 246, 28, 24, T.joint, c, T.ep, 4) + chem('M346 270V312H358V270', T.verre2, c, e) + chem('M348 312V392H356V312', T.eauf, 'none', 0) + chem('M300 160Q352 118 352 160', 'none', T.metal, T.epd * 4);
      return { b: b, x: -36, w: 536, h: 410, l: [['entonnoir Büchner', x + 58, 100, 262, 74, 1], ['filtre en papier', x + 54, 140, 262, 112, 1], ['solide', x - 38, 130, 48, 92, 0], ['joint conique', x + 18, 200, 216, 204, 1], ['fiole à vide', x + 44, 322, 262, 318, 1], ['filtrat', x + 34, 372, 262, 364, 1], ['trompe à eau', 360, 220, 392, 216, 1], ['tuyau épais', 250, 260, 232, 288, 1], ['potence', 62, 300, 40, 300, 0]] };
    },
    distil: function (T, o) {
      o = o || {}; var b = '', x = 176, c = T.vtr, e = T.epd * .8, i, co = ''; b += potence(T, 62, 60, 470, 38, 190) + potence(T, 392, 182, 470, 30, 22) + boite(384, 190, 16, 12, T.metal, 'none', 0, 3) + elevateur(T, x, 420, 124, 42) + chauffe(T, x, 360, 44) + ballon(T, x, 360, 44, o.n === undefined ? .46 : o.n, { col: 292, liq: o.liq });
      b += '<g transform="translate(214 116) rotate(24)">' + boite(26, -17, 176, 34, T.eauf, c, e, 8) + chem('M-28 -5H250M-28 5H250', 'none', c, T.eps * .8) + boite(-28, -5, 278, 10, T.verre2, 'none', 0) + chem('M44 -17v-14M184 17v14', 'none', c, T.epd * 2) + '</g>';
      b += chem('M440 214Q452 219 452 232V262H442V238Q442 228 434 224', T.verre2, c, T.eps * .8);
      b += chem('M' + (x - 13) + ' 82V296H' + (x + 13) + 'V126L' + (x + 34) + ' 121L' + (x + 38) + ' 109L' + (x + 13) + ' 104V82', T.verre2, c, e); for (i = 0; i < 6; i++) { co += 'M' + (x - 12) + ' ' + (146 + i * 22) + 'l13 9M' + (x + 12) + ' ' + (157 + i * 22) + 'l-13 9'; } b += chem(co, 'none', c, T.eps * .8);
      b += boite(x - 16, 286, 32, 18, T.verre2, c, T.epd * .7, 2) + boite(x - 15, 74, 30, 16, T.joint, c, T.ep, 3) + boite(x - 3, 20, 6, 92, T.fond, c, T.ep, 3) + trait(x, 50, x, 106, T.rouge, T.eps) + rond(x, 110, 5, T.rouge);
      b += pince(T, 62, x, 308, 13) + pince(T, 62, x, 214, 14) + eprouvette(T, 447, 292, 30, 168, o.d === undefined ? .3 : o.d, o.dc) + gouttes(T, 447, 268, 1);
      b += fleche(350, 246, 364, 226, T.eaufl, T.eps) + fleche(270, 98, 282, 76, T.eaufl, T.eps);
      return { b: b, x: -106, w: 740, h: 480, l: [['thermomètre', x + 3, 40, 214, 40, 1], ['colonne à distiller', x - 13, 180, 40, 166, 0], ['ballon', x + 36, 336, 256, 322, 1], ['mélange à séparer', x + 18, 372, 256, 356, 1], ['chauffe-ballon', x + 56, 412, 256, 412, 1], ['réfrigérant droit', 332, 152, 356, 118, 1], ['entrée de l\u2019eau', 369, 220, 360, 266, 0], ['sortie de l\u2019eau', 266, 106, 300, 72, 1], ['distillat', 456, 440, 486, 430, 1], ['éprouvette graduée', 461, 330, 486, 330, 1]] };
    },
    ccm: function (T, o) {
      o = o || {}; var b = '', c = T.vtr, e = T.epd * .8; b += boite(100, 60, 180, 250, T.verre, c, e, 8) + boite(102, 270, 176, 38, T.eluant, 'none', 0, 6) + boite(92, 44, 196, 20, T.verre2, c, e, 6) + boite(134, 92, 112, 204, T.plaque, c, T.eps * .8, 2) + boite(135, 270, 110, 25, T.eluant, 'none', 0) + '<rect x="135" y="118" width="110" height="152" fill="' + T.eluant + '" opacity=".35"/>' + trait(135, 118, 245, 118, T.eaufl, T.eps) + trait(135, 254, 245, 254, T.sombre, T.ep);
      b += [[162, 214, 1], [190, 214, 1], [190, 158, 2], [218, 158, 2]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="8" ry="10" fill="' + T.tache[p[2] - 1] + '"/>'; }).join('') + [162, 190, 218].map(function (x) { return trait(x - 3, 251, x + 3, 257, T.sombre, T.ep) + trait(x + 3, 251, x - 3, 257, T.sombre, T.ep); }).join('');
      return { b: b, x: 20, w: 420, h: 330, l: [['couvercle', 270, 54, 310, 40, 1], ['front de l\u2019éluant', 240, 118, 310, 112, 1], ['tache', 224, 158, 310, 154, 1], ['plaque', 240, 190, 310, 194, 1], ['ligne de dépôt', 240, 254, 310, 238, 1], ['éluant', 264, 288, 310, 288, 1], ['cuve', 101, 180, 76, 180, 0]] };
    },
    ampoule: function (T) {
      var b = '', x = 200, c = T.vtr, e = T.epd * .8, y = 172, g = 'M' + (x - 8) + ' 60V76C' + (x - 62) + ' 88 ' + (x - 62) + ' 170 ' + (x - 7) + ' 244V292H' + (x + 7) + 'V244C' + (x + 62) + ' 170 ' + (x + 62) + ' 88 ' + (x + 8) + ' 76V60'; b += potence(T, 88, 30, 440, 38, 190);
      b += '<clipPath id="sy-amp"><path d="' + g + '"/></clipPath>' + chem(g, T.verre, 'none', 0) + '<g clip-path="url(#sy-amp)">' + boite(x - 70, 112, 140, y - 112, T.organ, 'none') + boite(x - 70, y, 140, 90, T.liq, 'none') + trait(x - 70, y, x + 70, y, c, T.ep) + trait(x - 70, 112, x + 70, 112, c, T.ep) + '</g>' + chem(g, 'none', c, e) + boite(x - 11, 44, 22, 18, T.joint, c, T.ep, 3) + boite(x - 13, 262, 26, 12, T.rouge, c, T.ep, 4) + boite(x + 13, 259, 12, 18, T.rouge, c, T.ep, 3);
      b += chem('M88 196H' + (x - 40) + 'M' + (x - 40) + ' 196H' + (x + 40), 'none', T.metal, T.eps * 1.6) + boite(80, 190, 16, 12, T.metal, 'none', 0, 3) + chem('M' + (x - 34) + ' 340V426H' + (x + 34) + 'V340', T.verre, c, e) + boite(x - 33, 396, 66, 29, T.liq, 'none');
      return { b: b, x: -8, w: 440, h: 450, l: [['bouchon', x + 10, 52, 288, 46, 1], ['phase organique', x + 34, 134, 288, 124, 1], ['phase aqueuse', x + 22, 192, 288, 180, 1], ['ampoule à décanter', x + 13, 228, 288, 226, 1], ['robinet', x + 24, 268, 288, 272, 1], ['bécher', x + 34, 372, 288, 366, 1], ['potence', 88, 110, 62, 110, 0]] };
    }
  };
  function legende(T, m, num, vu, z) {   /* num : numéros à la place des noms ; vu : noms déjà trouvés */
    var b = m.b; z = z || 15; m.l.forEach(function (l, i) { var d = l[5] ? 1 : -1, tx = l[3], ty = l[4], montre = !num || (vu && vu[i]); b += trait(l[1], l[2], tx - d * 5, ty, T.gris, T.ep) + rond(l[1], l[2], 2.4, T.gris);
      if (montre) { b += txt(T, tx, ty + z * .34, l[0], z, T.txt, d > 0 ? 'start' : 'end'); } else { b += rond(tx + d * 10, ty, 12, num === i + 1 ? T.vif : T.fond, num === i + 1 ? T.vif : T.gris, T.ep) + txt(T, tx + d * 10, ty + 5, i + 1, 14, num === i + 1 ? T.surno : T.txt); } });
    return b;
  }
  /* ------------------------------------------------------------------ chauffer sans rien perdre : quatre montages, des molécules de vapeur, le niveau du ballon */
  Sy.reflux = function (el, T) {
    var N = ['ballon seul', 'réfrigérant, eau coupée', 'réfrigérant, eau froide', 'ballon bouché'], W = 500, H = 490, X = 210, YS = 352, q = 0, V = [], reste, t = 0, pr, perdu, stop, acc = 0, fin;
    el.innerHTML = choixDe(T, 'q', N) + '<svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Ballon chauffé : les molécules de vapeur s\u2019échappent, se condensent ou s\u2019accumulent"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-raz', 'Recommencer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), der = '';
    function raz() { V = []; reste = 1; t = 0; pr = 0; perdu = 0; stop = false; fin = false; acc = 0; der = ''; actif(el, 'q', q); dessin(); dire(); }
    function haut() { return q === 0 ? 282 : q === 3 ? 292 : 44; }
    function niv() { return .06 + .42 * reste; }
    function pas(dt) {
      if (stop || fin) { return true; } t += dt; var yl = YS + 46 - 92 * niv(), h = haut();
      acc += dt * (reste > .05 ? 15 : 0); while (acc > 1) { acc--; if (V.length < (q === 3 ? 90 : 70)) { V.push({ x: X + (Math.random() - .5) * 60, y: yl, u: (Math.random() - .5) * 30, v: -(30 + Math.random() * 30), g: false }); } }
      V = V.filter(function (p) {
        if (p.g) { p.v = Math.min(p.v + 420 * dt, 150); p.y += p.v * dt; p.x += (X - p.x) * dt * 2; return p.y < yl; }
        var col = p.y < 308, b = q === 0 || q === 3 ? 9 : 5; p.u += normale() * 260 * Math.sqrt(dt); p.u *= .96; p.v += (-(col ? 95 : 48) - p.v) * dt * 3; if (q === 3) { p.v += normale() * 160 * Math.sqrt(dt) + (p.y < 300 ? 140 * dt : 0); }
        p.x += p.u * dt; p.y += p.v * dt; var d = Math.hypot(p.x - X, p.y - YS), R = 42; if (!col && d > R) { p.x = X + (p.x - X) * R / d; if (Math.abs(p.x - X) > b || p.y > YS) { p.y = Math.max(YS + (p.y - YS) * R / d, 307); p.u += (X - p.x) * 1.6 * dt * 60 * .3; } } if (col) { if (Math.abs(p.x - X) > b) { if (p.y > 298) { p.y = 309; p.u = (X - p.x) * 2; } else { p.x = X + (p.x > X ? b : -b); p.u = -p.u * .4; } } }
        if (q === 3) { if (p.y < h + 4) { p.y = h + 4; p.v = Math.abs(p.v); } if (p.y > yl) { p.y = yl; p.v = -40; } return true; }
        if (q === 2 && p.y < 222 && p.y > 84 && Math.random() < dt * 2.6) { p.g = true; p.v = 20; return true; }
        if (p.y < h - 26) { perdu++; reste = Math.max(0, reste - .0042); return false; } return true;
      });
      if (q === 3) { pr = Math.min(1, pr + dt / 9); if (pr >= 1) { stop = true; } } if (reste < .03 || (q === 2 && t > 40)) { fin = true; }
      dessin(); dire(); return true;
    }
    function dire() {
      var s = q === 0 ? (reste < .5 ? '<b class="ko">Le ballon se vide.</b> Les vapeurs partent dans la pièce, avec les réactifs et le produit.' : 'Le mélange bout&nbsp;: les vapeurs s\u2019échappent par le col.') : q === 1 ? (reste < .6 ? '<b class="ko">Un simple tube ne suffit pas.</b> Sans eau froide, rien n\u2019oblige les vapeurs à redevenir liquides.' : 'Les vapeurs montent dans le tube, et finissent par sortir.') : q === 2 ? (t > 6 ? '<b class="ok">Rien ne se perd.</b> Au contact des parois froides, les vapeurs se condensent et retombent&nbsp;: c\u2019est le reflux.' : 'Les vapeurs atteignent la zone froide\u2026') : (stop ? '<b class="ko">Stop&nbsp;!</b> Le gaz s\u2019accumule, la pression monte&nbsp;: le bouchon saute, ou le ballon éclate. On ne chauffe jamais un montage fermé.' : 'Rien ne sort. Mais où vont les vapeurs&nbsp;?');
      if (s !== der) { der = s; msg.innerHTML = s; if (T.suite && ((q === 2 && t > 6) || stop)) { T.suite(); } }
    }
    function jauge(x, v, n, c, e) { return boite(x, 150, 24, 210, T.creux, T.bord, T.ep, 6) + boite(x, 150 + 210 * (1 - v), 24, 210 * v, c, 'none', 0, 6) + txt(T, x + 12, 382, n, 14, T.gris) + txt(T, x + 12, 138, e, 15, T.txt); }
    function dessin() {
      var m = MONT.reflux(T, { n: niv(), seul: q === 0 || q === 3, eau: q === 2 ? 1 : 0 }), b = m.b;
      if (q === 3) { b += boite(X - 13, 270 - (stop ? 26 : 0), 26, 18, T.joint, T.vtr, T.ep, 3); }
      V.forEach(function (p) { b += rond(p.x, p.y, p.g ? 3.6 : 3, p.g ? T.a : T.b); });
      b += jauge(330, reste, 'dans le ballon', T.fa, Math.round(100 * reste) + ' %'); if (q === 3) { b += jauge(436, pr, 'pression', pr > .7 ? T.ko : T.fb, ''); }
      svg.innerHTML = b;
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); if (T.reveil) { T.reveil(); } } raz(); });
    raz(); return { pas: pas, etat: function () { return N[q] + ' reste=' + reste.toFixed(2) + ' V=' + V.length + ' pr=' + pr.toFixed(2); }, choisir: function (i) { q = i; raz(); } };
  };

  /* sur un écran étroit, la moitié droite du dessin (d) passe sous la moitié gauche (g) */
  function pose2(svg, large, g, d, W, H, dx, dy, w, h) { svg.setAttribute('viewBox', '0 0 ' + (large ? W + ' ' + H : w + ' ' + h)); svg.innerHTML = g + (large ? d : '<g transform="translate(' + dx + ' ' + dy + ')">' + d + '</g>'); }
  function estLarge(el) { return !el.clientWidth || el.clientWidth > 480; }

  /* ------------------------------------------------------------------ recristallisation de l'acide benzoïque : 5,0 g de produit, 0,30 g d'impureté, volume d'eau et température réglables */
  var SOL = [[0, 1.7], [10, 2.1], [18, 2.7], [25, 3.4], [40, 5.5], [60, 12], [75, 21.5], [90, 42], [100, 56]];
  function solub(t) { var i = 1; while (i < SOL.length - 1 && t > SOL[i][0]) { i++; } var a = SOL[i - 1], b = SOL[i], k = (t - a[0]) / (b[0] - a[0]); return Math.exp(Math.log(a[1]) + k * (Math.log(b[1]) - Math.log(a[1]))); }
  function solimp(t) { return 5.5 + .28 * t; }
  Sy.recrist = function (el, T) {
    var W = 660, H = 380, V = 100, t = 20, vise = 20, prog = 0, P = [], MP = 5, MI = .3, tout = false, der = '', i, G = [];
    el.innerHTML = '<svg class="le-svg or-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Bécher contenant des cristaux d\u2019acide benzoïque et courbe de solubilité"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span data-et="v"></span><input type="range" min="40" max="300" step="10" value="100" data-r="v"></label><label class="le-cur"><span data-et="t"></span><input type="range" min="2" max="100" step="1" value="20" data-r="t"></label></div><div class="' + T.rang + '">' + bouton(T.go, 'data-auto', 'Chauffer puis refroidir') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), rv = $(el, '[data-r="v"]'), rt = $(el, '[data-r="t"]'), ev = $(el, '[data-et="v"]'), et = $(el, '[data-et="t"]');
    for (i = 0; i < 60; i++) { P.push({ x: 40 + Math.random() * 200, y: Math.random(), k: i < 50 ? 0 : 1, c: 1, f: Math.random() * 6 }); }
    /* place d'un cristal dans le tas */
    for (i = 0; i < 60; i++) { var r = i < 14 ? 0 : i < 27 ? 1 : i < 39 ? 2 : i < 50 ? 3 : 4, n0 = [0, 14, 27, 39, 50][r], nr = [14, 13, 12, 11, 10][r]; G.push([140 + (i - n0 - (nr - 1) / 2) * 13.6, 11.5 * r]); }
    function bilan(tt) { var dp = Math.min(MP, solub(tt) * V / 1000), di = Math.min(MI, solimp(tt) * V / 1000); return { cp: MP - dp, ci: MI - di }; }
    function pas(dt) {
      if (prog === 1) { vise = 100; if (t > 99.5) { prog = 1.5; } } else if (prog >= 1.5 && prog < 2) { prog += dt * .5; if (prog >= 2) { prog = 2; } } else if (prog === 2) { vise = 5; if (t < 5.6) { prog = 0; } }
      var d = vise - t, v = prog ? 26 : 90; t += Math.max(-v * dt, Math.min(v * dt, d)); if (Math.abs(t - vise) < .05) { t = vise; } if (prog) { rt.value = Math.round(t); }
      var B = bilan(t), np = Math.round(B.cp / MP * 50), ni = Math.round(B.ci / MI * 10), piege = !tout, j = 0, k = 0; if (B.cp < .02 && B.ci < .005) { tout = true; }
      /* tant que tout n'a pas été dissous, les cristaux de départ gardent leurs impuretés */
      if (piege) { ni = Math.max(ni, Math.round(10 * Math.min(1, B.cp / MP * 1.02))); }
      P.forEach(function (p) { var c = p.k ? k++ < ni : j++ < np; p.c += ((c ? 1 : 0) - p.c) * Math.min(1, dt * 5); p.f += dt * (.4 + t / 60); });
      dessin(B, np, ni); return true;
    }
    function dessin(B, np, ni) {
      var hl = 50 + V * .62, y0 = 330, b = '', i, x, X = function (z) { return 372 + z * 2.55; }, YY = function (g) { return 316 - Math.min(g, 8.2) * 32; }, d = '', q = 0, pl = {};
      b += boite(41, y0 - hl, 198, hl - 1, T.liq, 'none', 0, 4) + chem('M36 ' + (y0 - 262) + 'l4 6V' + y0 + 'H240V' + (y0 - 262), 'none', T.vtr, T.epd) + boite(24, y0 + 6, 232, 22, t > 21 || vise > 21 ? T.fb : T.eauf, T.vtr, T.ep, 5) + txt(T, 140, y0 + 22, Math.round(t) + ' °C', 15, T.sombre);
      P.map(function (p, i) { return [p, i]; }).sort(function (a, c) { return c[0].c - a[0].c; }).forEach(function (z) { var p = z[0], g = G[q++], x1 = 52 + (p.x - 40) * .88 + 9 * Math.sin(p.f), y1 = y0 - 14 - p.y * (hl - 26) + 6 * Math.cos(p.f * 1.3), k = doux(p.c), x = x1 + (g[0] - x1) * k, y = y1 + (y0 - 9 - g[1] - y1) * k, s = 2.8 + 3.6 * k;
        b += p.k ? rond(x, y, 3.2 + 1.4 * k, T.imp) : k > .3 ? chem('M' + f1(x - s) + ' ' + f1(y) + 'l' + f1(s * .5) + ' ' + f1(-s * .87) + 'h' + f1(s) + 'l' + f1(s * .5) + ' ' + f1(s * .87) + 'l' + f1(-s * .5) + ' ' + f1(s * .87) + 'h' + f1(-s) + 'Z', T.cristal, T.tcristal, T.ep) : rond(x, y, 2.8, T.a); });
      var g0 = b; b = trait(X(0), YY(0), X(103), YY(0), T.trait, T.ep) + trait(X(0), YY(0), X(0), 40, T.trait, T.ep); [0, 25, 50, 75, 100].forEach(function (z) { b += txt(T, X(z), 334, z, 13, T.gris); }); [2, 4, 6, 8].forEach(function (z) { b += trait(X(0), YY(z), X(100), YY(z), T.creux, 1) + txt(T, X(0) - 8, YY(z) + 4, z, 13, T.gris, 'end'); });
      b += txt(T, X(100), 354, 'température (°C)', 13, T.gris, 'end') + txt(T, X(0) - 20, 30, 'masse dissoute au maximum (g)', 13, T.gris, 'start');
      for (i = 0; i <= 100; i += 2) { var g = solub(i) * V / 1000; if (g > 8.2) { d += 'L' + f1(X(i - 2 + 2 * (8.2 - solub(i - 2) * V / 1000) / (g - solub(i - 2) * V / 1000))) + ' ' + f1(YY(8.2)); break; } d += (d ? 'L' : 'M') + f1(X(i)) + ' ' + f1(YY(g)); }
      b += '<path d="' + d + '" fill="none" stroke="' + T.courbe + '" stroke-width="' + T.epd + '"/>' + trait(X(0), YY(MP), X(100), YY(MP), T.b, T.eps, ' stroke-dasharray="6 5"') + txt(T, X(3), YY(MP) - 7, '5,0 g introduits', 13, T.b, 'start');
      var ds = MP - B.cp, c = X(t); b += rond(c, YY(ds), 5.5, T.a) + (B.cp > .02 ? trait(c, YY(ds) - 7, c, YY(MP), T.tcristal === '#17242b' ? T.cristal : T.tcristal, T.epd * 1.6) : ''); pose2(svg, estLarge(el), g0, b, W, H, -330, 350, 320, 720);
      ev.innerHTML = 'eau&nbsp;: ' + V + '&nbsp;mL'; et.innerHTML = Math.round(vise === 100 && !prog ? t : t) + '&nbsp;°C';
      var s = '', r = Math.round(100 * B.cp / MP);
      if (t > 97) { s = tout ? '<b class="ok">Tout est dissous</b>, le produit comme l\u2019impureté.' + (V > 130 ? ' Mais il y a beaucoup d\u2019eau\u2026' : '') : '<b class="ko">Pas assez d\u2019eau&nbsp;:</b> il reste des cristaux, qui gardent leurs impuretés.'; }
      else if (t < 12 && tout) { s = 'Cristaux <b>purs</b>&nbsp;: ' + dec(B.cp, 1) + '&nbsp;g, soit <b class="' + (r > 93 ? 'ok' : 'ko') + '">' + r + '&nbsp;%</b> du produit. L\u2019impureté est restée dans l\u2019eau.'; if (T.suite) { T.suite(); } }
      else if (tout && vise < t) { s = 'En refroidissant, l\u2019eau ne peut plus tout dissoudre&nbsp;: le produit cristallise. L\u2019impureté, trop peu abondante, reste dissoute.'; }
      else if (!tout) { s = t > 40 ? 'La solubilité augmente avec la température&nbsp;: les cristaux se dissolvent.' : 'Produit brut&nbsp;: des cristaux blancs, et une impureté <b style="color:' + T.imp + '">en rouge</b>.'; }
      else { s = 'Tout a été dissous. Il reste à refroidir.'; }
      if (s !== der) { der = s; msg.innerHTML = s; }
    }
    rv.addEventListener('input', function () { V = +rv.value; tout = false; prog = 0; if (t > 30) { vise = 20; rt.value = 20; } if (T.reveil) { T.reveil(); } }); rt.addEventListener('input', function () { prog = 0; vise = +rt.value; if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } prog = 1; tout = false; if (T.reveil) { T.reveil(); } });
    pas(.01); return { pas: pas, etat: function () { var B = bilan(t); return 'V=' + V + ' t=' + t.toFixed(0) + ' cristaux=' + B.cp.toFixed(2) + ' tout=' + tout; } };
  };

  /* ------------------------------------------------------------------ distillation d'un mélange cyclohexane (81 °C) – toluène (111 °C) ; o.n : nombre de vaporisations successives */
  function pvap(k, t) { var A = k ? [6.95464, 1344.8, 219.48] : [6.84498, 1203.526, 222.863]; return Math.pow(10, A[0] - A[1] / (t + A[2])); }
  function bulle(x) { var a = 78, b = 113, i, m; for (i = 0; i < 30; i++) { m = (a + b) / 2; if (x * pvap(0, m) + (1 - x) * pvap(1, m) > 760) { b = m; } else { a = m; } } return a; }
  function enrichi(x, n) { var i, t; for (i = 0; i < n; i++) { t = bulle(x); x = x * pvap(0, t) / 760; } return x; }
  function distille(n) { var L = [], z = .5, r = 1, k, y, dv = .005; for (k = 0; k <= 190; k++) { y = enrichi(Math.max(z, 0), n); L.push([k * dv, bulle(y), y, z]); z = (z * r - y * dv) / (r - dv); z = Math.max(0, Math.min(1, z)); r -= dv; } return L; }
  function melange(T, y) { function h(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); } var a = h(T.fa), b = h(T.fb); return 'rgb(' + a.map(function (v, i) { return Math.round(v * y + b[i] * (1 - y)); }).join() + ')'; }
  Sy.distil = function (el, T) {
    var W = 760, H = 440, NB = [1, 3, 10], L = NB.map(distille), q = 0, k = [0, 0, 0], va = false, G = [], acc = 0, der = '', f = 0;
    el.innerHTML = choixDe(T, 'q', ['sans colonne', 'petite colonne', 'grande colonne']) + '<svg class="le-svg sy-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Montage de distillation, température en tête de colonne et composition des fractions recueillies"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-go', 'Distiller') + bouton(T.bt, 'data-raz', 'Recommencer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), CO = [T.cour2, T.b, T.a];
    function X(v) { return 440 + v * 300; } function Y(t) { return 220 - (t - 75) * 4.6; }
    function pas(dt) {
      if (va) { k[q] = Math.min(190, k[q] + dt * 21); if (k[q] >= 190) { va = false; if (T.suite) { T.suite(); } } f += dt; acc += dt * 13; while (acc > 1) { acc--; var i = Math.floor(k[q]); G.push({ y: 0, x: Math.random() * 2 - 1, e: Math.random() < L[q][i][3], s: 60 + Math.random() * 40 }); } }
      var haut = q === 0 ? 60 : q === 1 ? 120 : 205; G = G.filter(function (g) { if (va || g.y > 0) { g.y += g.s * dt; } if (!g.t && g.y > haut * Math.pow(Math.random(), .55)) { g.t = 1; if (Math.random() < .3 / NB[q] + .05) { g.e = Math.random() < L[q][Math.floor(k[q])][2]; } } return g.y < haut; });
      dessin(); return true;
    }
    function dessin() {
      var b = '', i = Math.floor(k[q]), P = L[q][i], rest = 1 - P[0], x = 120, hc = q === 0 ? 60 : q === 1 ? 120 : 205, yt = 284 - hc, n = .5 * rest + .03, m, d, j, z;
      b += elevateur(T, x, 402, 110, 30) + chauffe(T, x, 344, 42) + ballon(T, x, 344, 42, n, { col: 284, liq: melange(T, P[3]) });
      b += chem('M' + (x - 14) + ' ' + (yt - 26) + 'V288H' + (x + 14) + 'V' + yt + 'L' + (x + 36) + ' ' + (yt + 6) + 'V' + (yt - 6) + 'L' + (x + 14) + ' ' + (yt - 12) + 'V' + (yt - 26), T.verre2, T.vtr, T.epd * .8); if (q) { d = ''; for (j = yt + 16; j < 274; j += 20) { d += 'M' + (x - 13) + ' ' + j + 'l13 8M' + (x + 13) + ' ' + (j + 10) + 'l-13 8'; } b += chem(d, 'none', T.vtr, T.eps * .8); }
      b += boite(x - 15, yt - 40, 30, 14, T.joint, T.vtr, T.ep, 3) + trait(x, yt - 52, x, yt - 8, T.rouge, T.eps) + rond(x, yt - 5, 4.5, T.rouge);
      b += '<g transform="translate(' + (x + 36) + ' ' + yt + ') rotate(16)">' + boite(10, -13, 116, 26, T.eauf, T.vtr, T.epd * .7, 7) + chem('M0 -5H146M0 5H146', T.verre2, T.vtr, T.eps * .7) + '</g>';
      z = Math.min(9, Math.floor(P[0] * 10)); var xb = x + 36 + 142, yb = yt + 41, large = estLarge(el);
      G.forEach(function (g) { b += rond(x + g.x * 8, 296 - g.y, 3.4, g.e ? T.a : T.b); });
      var g0 = b; b = '';
      /* dix flacons, remplis l'un après l'autre */
      for (j = 0; j < 10; j++) { var a = L[q][Math.min(190, Math.round(j * 20 + 10))][2], r = Math.max(0, Math.min(1, P[0] * 10 - j)), xx = X(j * .1 + .05); b += boite(xx - 12, 300 + 62 * (1 - r), 24, 62 * r, melange(T, a), 'none', 0, 3) + chem('M' + f1(xx - 12) + ' 294V362H' + f1(xx + 12) + 'V294', 'none', T.vtr, T.eps * .8) + (r > .99 || (j === 9 && P[0] > .94) ? txt(T, xx, 382, Math.round(100 * a), 12, T.txt) : ''); }
      b += txt(T, X(.5), 404, '% de cyclohexane dans chaque flacon', 13, T.gris);
      if (va && large) { b += chem('M' + f1(xb) + ' ' + f1(yb) + 'C' + f1(xb + 30) + ' ' + f1(yb + 30) + ' ' + f1(X(z * .1 + .05) - 60) + ' 250 ' + f1(X(z * .1 + .05)) + ' 290', 'none', melange(T, P[2]), T.eps, ' stroke-dasharray="2 8" stroke-dashoffset="' + f1(-f * 60 % 10) + '"'); }
      b += trait(X(0), 34, X(0), 236, T.trait, T.ep) + trait(X(0), 236, X(1), 236, T.trait, T.ep) + txt(T, X(0) + 6, 26, 'température en tête (°C)', 13, T.gris, 'start') + txt(T, X(1), 256, 'fraction distillée', 13, T.gris, 'end');
      [[81, 'cyclohexane'], [111, 'toluène']].forEach(function (h, u) { b += trait(X(0), Y(h[0]), X(1), Y(h[0]), u ? T.b : T.a, T.ep, ' stroke-dasharray="4 5"') + txt(T, X(0) - 7, Y(h[0]) + 5, h[0], 13, u ? T.b : T.a, 'end') + txt(T, u ? X(0) + 6 : X(1), Y(h[0]) + (u ? -6 : 17), h[1], 13, u ? T.b : T.a, u ? 'start' : 'end'); });
      [0, 1, 2].forEach(function (j) { var e = Math.floor(k[j]), p = '', i; if (!e) { return; } for (i = 0; i <= e; i += 2) { p += (p ? 'L' : 'M') + f1(X(L[j][i][0])) + ' ' + f1(Y(L[j][i][1])); } b += '<path d="' + p + '" fill="none" stroke="' + (j === q ? T.courbe : T.cour2) + '" stroke-width="' + (j === q ? T.epd * 1.2 : T.eps) + '" stroke-linejoin="round"/>'; });
      if (k[q]) { b += rond(X(P[0]), Y(P[1]), 5, T.rouge); } pose2(svg, large, g0, b, W, H, -395, 430, 360, 850);
      var s = !k[q] ? 'Mélange à parts égales de cyclohexane <b style="color:' + T.a + '">bleu</b> et de toluène <b style="color:' + T.b + '">orange</b>.' : k[q] < 190 ? (q === 2 ? (P[0] < .44 ? 'La température reste fixe&nbsp;: un <b>palier</b>. Une seule espèce arrive en haut.' : P[0] < .56 ? 'La température grimpe&nbsp;: on change de récipient.' : 'Second palier&nbsp;: c\u2019est le toluène.') : 'La température monte sans palier net&nbsp;: les deux espèces passent ensemble.') : ['<b class="ko">Mal séparé.</b> Les premiers flacons sont plus riches en cyclohexane, mais aucun n\u2019est pur.', 'C\u2019est mieux&nbsp;: les flacons du début et de la fin sont presque purs.', '<b class="ok">Séparé&nbsp;!</b> Deux paliers, deux espèces, recueillies l\u2019une après l\u2019autre.'][q];
      if (s !== der) { der = s; msg.innerHTML = s; } var g = $(el, '[data-go]'); g.disabled = va || k[q] >= 190;
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { if (va) { k[q] = 0; } q = +b.getAttribute('data-q'); va = false; G = []; actif(el, 'q', q); } if (b.hasAttribute('data-go')) { va = true; if (T.reveil) { T.reveil(); } if (CALME) { k[q] = 190; va = false; } } if (b.hasAttribute('data-raz')) { k = [0, 0, 0]; va = false; G = []; } dessin(); });
    actif(el, 'q', 0); dessin(); return { pas: pas, etat: function () { return q + ' k=' + k.join(); } };
  };

  /* ------------------------------------------------------------------ chromatographie sur couche mince : chaque molécule alterne entre la plaque (elle s'arrête) et l'éluant (elle avance avec lui) */
  Sy.ccm = function (el, T) {
    var ELU = ['éluant peu polaire', 'éluant intermédiaire', 'éluant très polaire'], RF = [[.04, .2], [.25, .62], [.82, .93]], W = 640, H = 410, Y0 = 350, HF = 280, q = 1, brut = 1, M, t, va = false, der = '', CYC = 13;
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'q', ELU) + choixDe(T, 'p', ['produit purifié', 'produit brut']) + '</div><svg class="le-svg or-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Plaque de chromatographie : trois dépôts montent avec l\u2019éluant"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-go', 'Tremper la plaque') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), LX = [120, 210, 300];
    function raz() { M = []; t = 0; va = false; der = ''; LX.forEach(function (x, l) { for (var i = 0; i < 30; i++) { var e = l === 0 ? 0 : l === 2 ? 1 : (brut && i % 3 === 0 ? 0 : 1); M.push({ l: l, e: e, x: x + normale() * 6, d: normale() * 3, m: Math.random() < RF[q][e] }); } }); actif(el, 'q', q); actif(el, 'p', brut); dessin(); }
    function front() { return HF * Math.sqrt(Math.min(1, t)); }
    function avance(dt) { var a = front(), df, n, i; t = Math.min(1, t + dt / 9); df = front() - a; n = Math.max(1, Math.ceil(df / 2)); df /= n; M.forEach(function (m) { var p = RF[q][m.e]; for (i = 0; i < n; i++) { if (Math.random() < df / CYC / (m.m ? p : 1 - p)) { m.m = !m.m; } if (m.m) { m.d += df; } } }); }
    function pas(dt) { if (va) { avance(dt); if (t >= 1) { va = false; if (T.suite) { T.suite(); } } dessin(); } return true; }
    function dessin() {
      var b = '', d = '', f = front(), c = T.sombre, fin = t >= 1; b += boite(20, 20, 380, 376, T.verre, T.vtr, T.epd * .8, 10) + boite(22, 366, 376, 28, T.eluant, 'none', 0, 8) + boite(70, 34, 280, 350, T.plaque, T.vtr, T.eps * .8, 3) + '<rect x="71" y="' + f1(Y0 - f) + '" width="278" height="' + f1(383 - Y0 + f) + '" fill="' + T.eluant + '" opacity="' + (t ? .5 : 0) + '"/>' + trait(71, Y0, 349, Y0, c, T.ep);
      ['A', 'P', 'E'].forEach(function (n, l) { b += trait(LX[l] - 4, Y0 - 4, LX[l] + 4, Y0 + 4, c, T.ep) + trait(LX[l] + 4, Y0 - 4, LX[l] - 4, Y0 + 4, c, T.ep) + txt(T, LX[l], Y0 + 28, n, 15, c); });
      if (t) { b += trait(71, Y0 - f, 349, Y0 - f, T.eaufl, T.eps); }
      M.forEach(function (m) { b += rond(m.x, Y0 - m.d, 4, m.m || fin ? T.tache[m.e] : T.plaque, T.tache[m.e], T.eps); });
      [['A', 'alcool de départ', 0], ['P', brut ? 'produit brut' : 'produit purifié', -1], ['E', 'ester de référence', 1]].forEach(function (z, i) { d += (z[2] < 0 ? '' : rond(432, 60 + 28 * i, 6, T.tache[z[2]])) + txt(T, 448, 65 + 28 * i, z[0] + '\u2002' + z[1], 15, T.txt, 'start'); });
      d += rond(432, 172, 5, T.tache[1]) + txt(T, 448, 177, 'emportée par l\u2019éluant', 14, T.gris, 'start') + rond(432, 198, 5, T.plaque, T.tache[1], T.eps) + txt(T, 448, 203, 'arrêtée sur la silice', 14, T.gris, 'start');
      if (fin) { [0, 1].forEach(function (e) { var L = M.filter(function (m) { return m.e === e && m.l === (e ? 2 : 0); }), h = L.reduce(function (s, m) { return s + m.d; }, 0) / L.length, x = 362 + e * 16; b += trait(x, Y0, x, Y0 - h, T.tache[e], T.eps) + trait(x - 4, Y0 - h, x + 4, Y0 - h, T.tache[e], T.eps) + trait(x - 4, Y0, x + 4, Y0, T.tache[e], T.eps); d += txt(T, 426, 262 + e * 28, (e ? 'ester' : 'alcool') + ' : h / H = ' + dec(h / HF, 2), 16, T.txt, 'start'); }); }
      pose2(svg, estLarge(el), b, d, W, H, -390, 380, 410, 690); $(el, '[data-go]').textContent = va ? 'Élution\u2026' : fin ? 'Recommencer' : 'Tremper la plaque'; $(el, '[data-go]').disabled = va;
      var s = !t ? 'Trois dépôts&nbsp;: l\u2019alcool de départ, le produit, l\u2019ester de référence.' : !fin ? 'L\u2019éluant monte. Chaque molécule fait des arrêts sur la silice&nbsp;: plus elle s\u2019arrête, moins elle monte.' : q === 0 ? '<b class="ko">Éluant trop peu polaire&nbsp;:</b> tout reste accroché près de la ligne de dépôt.' : q === 2 ? '<b class="ko">Éluant trop polaire&nbsp;:</b> tout est emporté près du front, les taches se confondent.' : brut ? 'Le produit brut donne <b>deux taches</b>&nbsp;: il contient encore de l\u2019alcool.' : '<b class="ok">Une seule tache</b>, à la hauteur de la référence&nbsp;: c\u2019est l\u2019ester, et il est pur.';
      if (s !== der) { der = s; msg.innerHTML = s; }
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); raz(); } if (b.hasAttribute('data-p')) { brut = +b.getAttribute('data-p'); raz(); } if (b.hasAttribute('data-go')) { if (t >= 1) { raz(); } else { va = true; if (CALME) { while (t < 1) { avance(.05); } va = false; dessin(); if (T.suite) { T.suite(); } } } } if (T.reveil) { T.reveil(); } });
    raz(); return { pas: pas, etat: function () { return 't=' + t.toFixed(2); } };
  };

  /* ------------------------------------------------------------------ légender les montages */
  Sy.legender = function (el, T) {
    var K = ['reflux', 'ampoule', 'buchner', 'distil', 'ccm'], N = ['reflux', 'ampoule', 'filtration', 'distillation', 'CCM'], q = 0, vu, ord, i, faux, prop;
    el.innerHTML = choixDe(T, 'q', N) + '<svg class="le-svg sy-mont" role="img" aria-label="Montage à légender"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + ' sy-prop"></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), bx = $(el, '.sy-prop');
    function mel(L) { var a = L.slice(), j, k, x; for (j = a.length - 1; j > 0; j--) { k = Math.floor(Math.random() * (j + 1)); x = a[j]; a[j] = a[k]; a[k] = x; } return a; }
    function charge(n) { q = n; vu = {}; faux = 0; i = 0; ord = MONT[K[q]](T).l.map(function (l, j) { return j; }); actif(el, 'q', q); msg.innerHTML = 'Que désigne le repère en couleur&nbsp;?'; pose(); }
    function pose() { var L = MONT[K[q]](T).l; if (i < L.length) { prop = mel([ord[i]].concat(mel(ord.filter(function (j) { return j !== ord[i]; })).slice(0, 3))); bx.innerHTML = prop.map(function (j) { return bouton(T.bt, 'data-c="' + j + '"', L[j][0]); }).join(''); } else { bx.innerHTML = bouton(T.go, 'data-re', 'Refaire'); msg.innerHTML = '<b class="ok">Montage légendé&nbsp;!</b> ' + (faux ? faux + ' erreur' + (faux > 1 ? 's' : '') + '.' : 'Sans faute.'); if (T.suite) { T.suite(); } } dessin(); }
    function dessin() { var m = MONT[K[q]](T); svg.setAttribute('viewBox', m.x + ' 0 ' + m.w + ' ' + m.h); svg.innerHTML = legende(T, m, i < m.l.length ? i + 1 : 99, vu, 16); }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'), j; if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { charge(+b.getAttribute('data-q')); } if (b.hasAttribute('data-re')) { charge(q); }
      if (b.hasAttribute('data-c')) { j = +b.getAttribute('data-c'); if (j === ord[i]) { vu[j] = 1; i++; msg.innerHTML = '<b class="ok">Exact.</b>'; pose(); } else { faux++; b.disabled = true; msg.innerHTML = '<b class="ko">Non.</b> Regardez à quoi le repère est relié.'; } } });
    charge(0); return { pas: function () { return true; } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['reflux', 'recrist', 'distil', 'ccm', 'legender'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'sy-' + nom); T.zt = nom === 'legender' ? 0 : 1.2; inst.s.a = Sy[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
