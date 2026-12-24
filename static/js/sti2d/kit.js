/*
 * Présentations de Terminale STI2D : cadre et cartouche, outils de dessin, animations réglables.
 *
 *  D      : fonctions de dessin ; chacune renvoie un morceau de SVG (chaîne). Les couleurs sont celles de css/sti2d.css (D.E encre, D.A accent, D.R rouge…),
 *           si bien qu'un même dessin convient au papier clair et au bleu de plan.
 *           Dans les textes : _{indice}, ^{exposant}, ~variable en italique~.
 *  Sim(nom, {...}) : animation placée par {{< anim "nom" >}}
 *           vue       [largeur, hauteur] du dessin ; l : largeur affichée (940 px par défaut)
 *           reglages  { V: ['Volume', min, max, pas, valeur, 'mL', décimales],   curseur
 *                       eau: ['eau', 'huile'],                                    choix (s.eau vaut 0, 1…)
 *                       go: 'Lancer' }                                            bouton (appelle clic(s, 'go'))
 *           debut(s)      état de départ (facultatif)
 *           dessin(s)     renvoie le SVG, bilan(s) la phrase sous le dessin
 *           pas(s, dt)    si présent (s.t : temps écoulé, en s), appelé à chaque image tant que la diapo est affichée ; renvoyer false pour ne pas redessiner
 *           change(s, k)  un réglage vient de changer ; prise(s, x, y) : le dessin se manipule à la souris ou au doigt
 */
(function (racine) {
  'use strict';
  var D = { E: 'var(--encre)', G: 'var(--gris)', A: 'var(--acc)', A2: 'var(--acc2)', R: 'var(--rouge)', B: 'var(--bleu)', V: 'var(--vert)', O: 'var(--ocre)', M: 'var(--violet)', C: 'var(--cyan)', W: 'var(--blanc)', P: 'var(--papier)', L: 'var(--clair)', EAU: 'var(--eau)', MU: 'var(--mut)' };
  function n(x) { return typeof x === 'number' ? +x.toFixed(2) : x; }
  D.n = n;
  D.fr = function (x, d) { var p = Number(x).toFixed(d || 0).split('.'); return (p[0].replace(/\B(?=(\d{3})+$)/g, '\u202f') + (p[1] ? ',' + p[1] : '')).replace('-', '\u2212'); };
  D.sci = function (x, d) { if (!x) { return '0'; } var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); if (+m.toFixed(d || 0) >= 10) { m /= 10; e++; } return D.fr(m, d || 0) + ' × 10<sup>' + String(e).replace('-', '\u2212') + '</sup>'; };
  function riche(s, z) {
    var it = false;
    return String(s).split(/(_\{[^}]*\}|\^\{[^}]*\}|~)/).map(function (m) {
      if (m === '~') { it = !it; return ''; } if (!m) { return ''; }
      var st = it ? ' font-style="italic"' : '';
      if (/^_\{/.test(m)) { return '<tspan font-size="' + n(z * .68) + '" dy="' + n(z * .24) + '">' + m.slice(2, -1) + '</tspan><tspan font-size="' + z + '" dy="' + n(-z * .24) + '">\u200b</tspan>'; }
      if (/^\^\{/.test(m)) { return '<tspan font-size="' + n(z * .68) + '" dy="' + n(-z * .36) + '">' + m.slice(2, -1) + '</tspan><tspan font-size="' + z + '" dy="' + n(z * .36) + '">\u200b</tspan>'; }
      return st ? '<tspan' + st + '>' + m + '</tspan>' : m;
    }).join('');
  }
  /* texte : o = {z taille, c couleur, a ancrage 'start'|'middle'|'end', w graisse, r rotation} */
  D.t = function (x, y, s, o) { o = o || {}; var z = o.z || 20; return '<text x="' + n(x) + '" y="' + n(y) + '" font-size="' + z + '" fill="' + (o.c || D.E) + '" text-anchor="' + (o.a || 'middle') + '"' + (o.w ? ' style="font-weight:' + o.w + '"' : '') + (o.r ? ' transform="rotate(' + o.r + ' ' + n(x) + ' ' + n(y) + ')"' : '') + '>' + riche(s, z) + '</text>'; };
  D.l = function (x1, y1, x2, y2, c, w, d) { return '<path d="M' + n(x1) + ' ' + n(y1) + 'L' + n(x2) + ' ' + n(y2) + '" stroke="' + (c || D.E) + '" stroke-width="' + (w || 2) + '" fill="none"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; };
  D.p = function (d, f, c, w, o) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (c === 0 ? '' : ' stroke="' + (c || D.E) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round" stroke-linecap="round"') + (o || '') + '/>'; };
  D.r = function (x, y, w, h, f, c, e, rx, o) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(Math.max(0, w)) + '" height="' + n(Math.max(0, h)) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (f || 'none') + '"' + (c === 0 ? '' : ' stroke="' + (c || D.E) + '" stroke-width="' + (e || 2) + '"') + (o || '') + '/>'; };
  D.c = function (x, y, r, f, c, e, o) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + (f || 'none') + '"' + (c === 0 ? '' : ' stroke="' + (c || D.E) + '" stroke-width="' + (e || 2) + '"') + (o || '') + '/>'; };
  /* flèche pleine ; étiquette facultative : {t, dx, dy, z, c} placée au milieu (m) ou au bout */
  D.f = function (x1, y1, x2, y2, c, w, d) {
    c = c || D.E; w = w || 3; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) { return ''; }
    var u = (x2 - x1) / L, v = (y2 - y1) / L, t = Math.min(L, 5 + w * 3.1), k = t * .42;
    return D.l(x1, y1, x2 - u * t * .85, y2 - v * t * .85, c, w, d) + '<path d="M' + n(x2) + ' ' + n(y2) + 'L' + n(x2 - u * t - v * k) + ' ' + n(y2 - v * t + u * k) + 'L' + n(x2 - u * t + v * k) + ' ' + n(y2 - v * t - u * k) + 'Z" fill="' + c + '"/>';
  };
  /* vecteur nommé : texte surmonté d'une flèche */
  D.vec = function (x, y, s, o) { o = o || {}; var z = o.z || 24, l = (o.l || .8) * z; return D.t(x, y, '~' + s + '~', o) + D.f(x - l * .5, y - z * .95, x + l * .55, y - z * .95, o.c, 1.6); };
  /* cote : ligne de cote avec deux attaches et sa valeur au-dessus */
  D.cote = function (x1, y1, x2, y2, s, o) {
    o = o || {}; var L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, c = o.c || D.E, z = o.z || 19, dec = o.d || 9, vert = Math.abs(v) > .7;
    var t = function (x, y) { return D.l(x - v * 8, y + u * 8, x + v * 8, y - u * 8, c, 1.6); }, a = 9;
    var p = function (x, y, s) { return '<path d="M' + n(x) + ' ' + n(y) + 'L' + n(x + s * (u * a) - v * 3.4) + ' ' + n(y + s * (v * a) + u * 3.4) + 'L' + n(x + s * (u * a) + v * 3.4) + ' ' + n(y + s * (v * a) - u * 3.4) + 'Z" fill="' + c + '"/>'; };
    return D.l(x1, y1, x2, y2, c, 1.6) + t(x1, y1) + t(x2, y2) + p(x1, y1, 1) + p(x2, y2, -1) + (s ? (vert ? D.t((x1 + x2) / 2 + (o.g ? -dec : dec), (y1 + y2) / 2 + z * .35, s, { z: z, c: c, a: o.g ? 'end' : 'start' }) : D.t((x1 + x2) / 2 - v * dec, (y1 + y2) / 2 + (o.b ? z + dec * .4 : -dec), s, { z: z, c: c })) : '');
  };
  D.g = function (tr, s, o) { return '<g transform="' + tr + '"' + (o || '') + '>' + s + '</g>'; };
  D.op = function (o, s) { return '<g opacity="' + n(o) + '">' + s + '</g>'; };
  /* hachures (sol, solide) */
  D.hach = function (x, y, w, h, c, p) { p = p || 12; var s = '', i, id; for (i = -h; i < w; i += p) { var a = Math.max(i, 0), b = Math.min(i + h, w); if (b > a) { s += 'M' + n(x + a) + ' ' + n(y + h - (a - i)) + 'L' + n(x + b) + ' ' + n(y + h - (b - i)); } } return '<path d="' + s + '" stroke="' + (c || D.G) + '" stroke-width="1.5" fill="none"/>'; };
  D.sol = function (x, y, w) { return D.hach(x, y, w, 13, D.E, 14) + D.l(x, y, x + w, y, D.E, 3); };
  /* repère : D.axes(x, y, w, h, {x:[a,b], y:[a,b], tx:[…], ty:[…], lx, ly, fx, fy, bas (axe horizontal en bas même si 0 est dans le cadre)}) ; (x, y) coin bas gauche ; .X() .Y() convertissent, .s est le dessin */
  D.axes = function (x, y, w, h, o) {
    var a = o.x, b = o.y, R = { X: function (v) { return x + (v - a[0]) / (a[1] - a[0]) * w; }, Y: function (v) { return y - (v - b[0]) / (b[1] - b[0]) * h; } }, z = o.z || 17, s = '', fx = o.fx || function (v) { return String(v).replace('.', ',').replace('-', '\u2212'); }, fy = o.fy || fx;
    var y0 = !o.bas && b[0] < 0 && b[1] > 0 ? R.Y(0) : y;
    (o.tx || []).forEach(function (v) { s += D.l(R.X(v), y, R.X(v), y - h, 'var(--quad2)', 1.2) + D.t(R.X(v), y + z * 1.25, fx(v), { z: z, c: D.MU }); });
    (o.ty || []).forEach(function (v) { s += D.l(x, R.Y(v), x + w, R.Y(v), 'var(--quad2)', 1.2) + D.t(x - 9, R.Y(v) + z * .35, fy(v), { z: z, c: D.MU, a: 'end' }); });
    s += D.f(x, y, x, y - h - 22, D.E, 2) + D.f(x, y0, x + w + 22, y0, D.E, 2);
    if (o.ly) { s += D.t(o.lyx === undefined ? x + 12 : o.lyx, y - h - 8, o.ly, { z: z + 2, a: 'start' }); } if (o.lx) { s += D.t(x + w + 20, y0 - 11, o.lx, { z: z + 2, a: 'end' }); }
    R.s = s; R.courbe = function (f, u, v, c, e, d, N) { var p = '', i, t, q; N = N || 120; for (i = 0; i <= N; i++) { t = u + (v - u) * i / N; q = f(t); p += (i ? 'L' : 'M') + n(R.X(t)) + ' ' + n(R.Y(q)); } return D.p(p, 'none', c || D.A, e || 3.5, d ? ' stroke-dasharray="' + d + '"' : ''); };
    R.pt = function (u, v, c, r) { return D.c(R.X(u), R.Y(v), r || 7, c || D.A, D.P, 2); };
    R.rap = function (u, v, c) { return D.l(R.X(u), y0, R.X(u), R.Y(v), c || D.A, 1.8, '6 5') + D.l(x, R.Y(v), R.X(u), R.Y(v), c || D.A, 1.8, '6 5'); };
    return R;
  };
  /* sinusoïde entre x1 et x2 autour de y : amplitude A, période T (px), phase f (rad) */
  D.sinus = function (x1, x2, y, A, T, f, c, w) { var p = '', x; for (x = x1; x <= x2 + .01; x += Math.min(3, T / 24)) { p += (p ? 'L' : 'M') + n(x) + ' ' + n(y - A * Math.sin(2 * Math.PI * (x - x1) / T + (f || 0))); } return D.p(p, 'none', c || D.A, w || 3); };
  /* boîte à étiquette (chaîne d'énergie, organigramme) */
  D.boite = function (x, y, w, h, s, o) { o = o || {}; var L = String(s).split('|'), z = o.z || 20; return D.r(x, y, w, h, o.f || D.W, o.c || D.E, o.e || 2.5, o.rx) + L.map(function (m, i) { return D.t(x + w / 2, y + h / 2 + z * .36 + (i - (L.length - 1) / 2) * z * 1.2, m, { z: z, c: o.tc, w: o.w }); }).join(''); };
  D.svg = function (w, h, s, titre) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img"' + (titre ? ' aria-label="' + titre + '"' : '') + '>' + s + '</svg>'; };
  D.borne = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  D.mel = function (a, b, t) { return a + (b - a) * t; };
  D.rgb = function (a, b, t) { t = D.borne(t, 0, 1); return 'rgb(' + a.map(function (u, i) { return Math.round(u + (b[i] - u) * t); }).join(',') + ')'; };
  /* couleur d'une lumière de longueur d'onde donnée (nm) ; gris hors du visible */
  D.onde = function (l) { var q = [[380, 110, 0, 150], [420, 110, 0, 235], [450, 20, 40, 255], [490, 0, 200, 245], [510, 0, 220, 90], [550, 110, 230, 0], [580, 255, 225, 0], [610, 255, 130, 0], [650, 245, 20, 0], [750, 130, 0, 0]], i; if (l < 380 || l > 750) { return '#8a97a3'; } for (i = 1; i < q.length - 1 && l > q[i][0]; i++) { } return D.rgb(q[i - 1].slice(1), q[i].slice(1), (l - q[i - 1][0]) / (q[i][0] - q[i - 1][0])); };
  /* suite de nombres pseudo-aléatoires reproductible */
  D.alea = function (g) { return function () { g = (g * 16807) % 2147483647; return g / 2147483647; }; };

  /* ------------------------------------------------------------ objets courants (réutilisés d'un chapitre à l'autre) */
  /* bécher : (x, y) coin bas gauche ; k = remplissage 0…1 */
  D.becher = function (x, y, w, h, k, f) { var e = h * .94 * (k || 0); return (k ? D.r(x + 3, y - e - 2, w - 6, e, f || D.EAU, 0) + D.l(x + 3, y - e - 2, x + w - 3, y - e - 2, D.E, 1.4) : '') + D.p('M' + n(x - 7) + ' ' + n(y - h - 4) + 'Q' + n(x) + ' ' + n(y - h) + ' ' + n(x) + ' ' + n(y - h + 10) + 'V' + n(y - 8) + 'Q' + n(x) + ' ' + n(y) + ' ' + n(x + 8) + ' ' + n(y) + 'H' + n(x + w - 8) + 'Q' + n(x + w) + ' ' + n(y) + ' ' + n(x + w) + ' ' + n(y - 8) + 'V' + n(y - h), 'none', D.E, 3) + [.25, .5, .75].map(function (q) { return D.l(x + w - 16, y - h * q, x + w - 2, y - h * q, D.E, 1.4); }).join(''); };
  /* fiole jaugée : (x, y) milieu du fond, h hauteur ; k = niveau : 0 vide, .7 panse presque pleine, 1 trait de jauge */
  D.fiole = function (x, y, h, k, f, o) {
    o = o || {}; var R = h * .26, col = h * .062, yc = y - R * .93, yj = y - h * .74, id = 'f' + Math.random().toString(36).slice(2, 8), niv = k >= 1 ? yj : k <= 0 ? y : k < .75 ? y - k / .75 * R * 1.75 : D.mel(y - R * 1.75, yj, (k - .75) / .25);
    var con = 'M' + n(x - col) + ' ' + n(y - h) + 'V' + n(yc - R * 1.12) + 'Q' + n(x - col) + ' ' + n(yc - R * .92) + ' ' + n(x - R * .42) + ' ' + n(yc - R * .82) + 'A' + n(R) + ' ' + n(R) + ' 0 0 0 ' + n(x - R * .55) + ' ' + n(y) + 'H' + n(x + R * .55) + 'A' + n(R) + ' ' + n(R) + ' 0 0 0 ' + n(x + R * .42) + ' ' + n(yc - R * .82) + 'Q' + n(x + col) + ' ' + n(yc - R * .92) + ' ' + n(x + col) + ' ' + n(yc - R * 1.12) + 'V' + n(y - h);
    return '<clipPath id="' + id + '"><path d="' + con + 'Z"/></clipPath>' + (k > 0 ? '<g clip-path="url(#' + id + ')">' + D.r(x - R * 1.2, niv, R * 2.4, y - niv + 2, f || D.EAU, 0) + D.l(x - R * 1.2, niv, x + R * 1.2, niv, D.E, 1.4) + '</g>' : '') + (o.dedans || '') + D.p(con, 'none', D.E, 3) + D.l(x - col - 5, yj, x + col + 5, yj, D.A, 3) + (o.bouchon ? D.p('M' + n(x - col * 1.2) + ' ' + n(y - h - h * .07) + 'H' + n(x + col * 1.2) + 'L' + n(x + col * .9) + ' ' + n(y - h + h * .03) + 'H' + n(x - col * .9) + 'Z', D.A, D.E, 2) : '');
  };
  /* pipette jaugée : (x, y) pointe, h hauteur, k 0/1 pleine */
  D.pipette = function (x, y, h, k, f) { var c = h * .016 + 1.5, R = h * .045 + 3; var con = 'M' + n(x - 1.5) + ' ' + n(y) + 'L' + n(x - c) + ' ' + n(y - h * .1) + 'V' + n(y - h * .36) + 'Q' + n(x - R) + ' ' + n(y - h * .39) + ' ' + n(x - R) + ' ' + n(y - h * .44) + 'V' + n(y - h * .6) + 'Q' + n(x - R) + ' ' + n(y - h * .65) + ' ' + n(x - c) + ' ' + n(y - h * .68) + 'V' + n(y - h) + 'H' + n(x + c) + 'V' + n(y - h * .68) + 'Q' + n(x + R) + ' ' + n(y - h * .65) + ' ' + n(x + R) + ' ' + n(y - h * .6) + 'V' + n(y - h * .44) + 'Q' + n(x + R) + ' ' + n(y - h * .39) + ' ' + n(x + c) + ' ' + n(y - h * .36) + 'V' + n(y - h * .1) + 'L' + n(x + 1.5) + ' ' + n(y) + 'Z'; return D.p(con, D.W, D.E, 2.4) + (k ? D.p('M' + n(x) + ' ' + n(y - 3) + 'L' + n(x - c + 1) + ' ' + n(y - h * .1) + 'V' + n(y - h * .36) + 'Q' + n(x - R + 1.5) + ' ' + n(y - h * .39) + ' ' + n(x - R + 1.5) + ' ' + n(y - h * .44) + 'V' + n(y - h * .6) + 'Q' + n(x - R + 1.5) + ' ' + n(y - h * .65) + ' ' + n(x - c + 1) + ' ' + n(y - h * .68) + 'V' + n(y - h * .8) + 'H' + n(x + c - 1) + 'V' + n(y - h * .68) + 'Q' + n(x + R - 1.5) + ' ' + n(y - h * .65) + ' ' + n(x + R - 1.5) + ' ' + n(y - h * .6) + 'V' + n(y - h * .44) + 'Q' + n(x + R - 1.5) + ' ' + n(y - h * .39) + ' ' + n(x + c - 1) + ' ' + n(y - h * .36) + 'V' + n(y - h * .1) + 'Z', f || D.EAU, 0) : '') + D.l(x - c - 4, y - h * .8, x + c + 4, y - h * .8, D.A, 2.5); };
  D.poire = function (x, y) { return D.r(x - 4, y - 14, 8, 16, D.R, D.E, 2) + D.c(x, y - 28, 17, D.R, D.E, 2.4); };
  /* balance : (x, y) milieu du bas, s = affichage */
  D.balance = function (x, y, w, s) { return D.p('M' + n(x - w / 2) + ' ' + n(y) + 'L' + n(x - w * .44) + ' ' + n(y - w * .24) + 'H' + n(x + w * .44) + 'L' + n(x + w / 2) + ' ' + n(y) + 'Z', D.L, D.E, 2.6) + D.r(x - w * .4, y - w * .31, w * .8, w * .05, D.G, D.E, 2) + D.r(x - w * .24, y - w * .19, w * .48, w * .13, D.W, D.E, 1.8) + D.t(x, y - w * .088, s, { z: n(w * .1), w: 700 }); };
  D.oeil = function (x, y, z, inv) { z = z || 1; var q = inv ? -1 : 1; return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + q * z + ' ' + z + ')">' + D.p('M-16 0Q0 -15 18 -3M-16 0Q0 12 14 8M18 -3Q12 3 14 8', D.W, D.E, 2.6) + D.c(9, 1, 5.5, D.E, 0) + '</g>'; };
  D.flamme = function (x, y, h, c1, c2) { return D.p('M' + n(x) + ' ' + n(y) + 'C' + n(x - h * .42) + ' ' + n(y) + ' ' + n(x - h * .36) + ' ' + n(y - h * .42) + ' ' + n(x - h * .12) + ' ' + n(y - h * .6) + 'C' + n(x - h * .06) + ' ' + n(y - h * .75) + ' ' + n(x - h * .1) + ' ' + n(y - h * .9) + ' ' + n(x) + ' ' + n(y - h) + 'C' + n(x + h * .04) + ' ' + n(y - h * .75) + ' ' + n(x + h * .4) + ' ' + n(y - h * .55) + ' ' + n(x + h * .32) + ' ' + n(y - h * .24) + 'C' + n(x + h * .27) + ' ' + n(y - h * .06) + ' ' + n(x + h * .12) + ' ' + n(y) + ' ' + n(x) + ' ' + n(y) + 'Z', c1 || '#f08a24', D.E, 2) + D.p('M' + n(x) + ' ' + n(y - 2) + 'C' + n(x - h * .2) + ' ' + n(y - 2) + ' ' + n(x - h * .14) + ' ' + n(y - h * .3) + ' ' + n(x) + ' ' + n(y - h * .5) + 'C' + n(x + h * .16) + ' ' + n(y - h * .3) + ' ' + n(x + h * .18) + ' ' + n(y - 2) + ' ' + n(x) + ' ' + n(y - 2) + 'Z', c2 || '#ffd45c', 0); };
  D.goutte = function (x, y, r, f) { return D.p('M' + n(x) + ' ' + n(y - r * 1.8) + 'C' + n(x + r * .3) + ' ' + n(y - r) + ' ' + n(x + r) + ' ' + n(y - r * .5) + ' ' + n(x + r) + ' ' + n(y) + 'A' + n(r) + ' ' + n(r) + ' 0 1 1 ' + n(x - r) + ' ' + n(y) + 'C' + n(x - r) + ' ' + n(y - r * .5) + ' ' + n(x - r * .3) + ' ' + n(y - r) + ' ' + n(x) + ' ' + n(y - r * 1.8) + 'Z', f || D.EAU, D.E, 1.8); };
  /* molécule : atomes [élément, x, y] et liaisons [i, j, ordre] ; couleurs CPK */
  D.CPK = { H: ['#ffffff', '#12263a', 15], C: ['#3a4650', '#ffffff', 22], O: ['#d9352b', '#ffffff', 21], N: ['#2f6fd6', '#ffffff', 21], S: ['#e8b400', '#12263a', 24], Cl: ['#2f9e5b', '#ffffff', 24] };
  D.mol = function (x, y, k, at, li, nu) {
    return D.g('translate(' + n(x) + ' ' + n(y) + ') scale(' + k + ')', (li || []).map(function (b) { var a = at[b[0]], c = at[b[1]], L = Math.hypot(c[1] - a[1], c[2] - a[2]), u = -(c[2] - a[2]) / L, v = (c[1] - a[1]) / L, o = b[2] || 1, i, s = ''; for (i = 0; i < o; i++) { var e = (i - (o - 1) / 2) * 9; s += D.l(a[1] + u * e, a[2] + v * e, c[1] + u * e, c[2] + v * e, D.E, 4.5); } return s; }).join('') + at.map(function (a) { var q = D.CPK[a[0]]; return D.c(a[1], a[2], q[2], q[0], '#12263a', 2) + (nu ? '' : D.t(a[1], a[2] + q[2] * .32, a[0], { z: n(q[2] * .95), c: q[1], w: 700 })); }).join(''));
  };
  D.H2O = function (x, y, k, nu) { return D.mol(x, y, k, [['H', -24, 15], ['H', 24, 15], ['O', 0, -5]], [], nu); };
  D.CO2 = function (x, y, k, nu) { return D.mol(x, y, k, [['O', -38, 0], ['O', 38, 0], ['C', 0, 0]], [[0, 2, 2], [1, 2, 2]], nu); };
  D.O2 = function (x, y, k, nu) { return D.mol(x, y, k, [['O', -16, 0], ['O', 16, 0]], [], nu); };
  /* lampe, pile, personnage schématique */
  D.lampe = function (x, y, r, on) { return (on ? D.c(x, y, r * 1.7, '#ffd45c55', 0) : '') + D.c(x, y, r, on ? '#ffd45c' : D.W, D.E, 3) + D.l(x - r * .7, y - r * .7, x + r * .7, y + r * .7, D.E, 2.4) + D.l(x - r * .7, y + r * .7, x + r * .7, y - r * .7, D.E, 2.4); };
  D.homme = function (x, y, h, c) { c = c || D.E; return D.c(x, y - h * .87, h * .115, D.W, c, 3) + D.p('M' + n(x) + ' ' + n(y - h * .75) + 'V' + n(y - h * .38) + 'M' + n(x - h * .19) + ' ' + n(y - h * .46) + 'L' + n(x) + ' ' + n(y - h * .68) + 'L' + n(x + h * .19) + ' ' + n(y - h * .46) + 'M' + n(x - h * .15) + ' ' + n(y) + 'L' + n(x) + ' ' + n(y - h * .38) + 'L' + n(x + h * .15) + ' ' + n(y), 'none', c, 3.4); };
  if (typeof module !== 'undefined' && module.exports) { module.exports = D; return; }
  racine.D = D;

  /* ------------------------------------------------------------ animations */
  var SonW = racine.SonW;
  racine.Sim = function (nom, o) {
    SonW.def(nom, {
      build: function (el, inst) {
        var s = { t: 0 }, cur = {}, h = '<div class="sim-des"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + o.vue[0] + ' ' + o.vue[1] + '" role="img" aria-label="' + (o.alt || 'Animation') + '"></svg></div>', R = o.reglages || {};
        if (Object.keys(R).length) {
          h += '<div class="sim-reg">' + Object.keys(R).map(function (k) {
            var r = R[k];
            if (typeof r === 'string') { return '<button type="button" class="sim-go" data-b="' + k + '">' + r + '</button>'; }
            if (typeof r[1] === 'number') { s[k] = r[4]; cur[k] = r; return '<label class="sim-cur"><span>' + r[0] + '</span><b data-v="' + k + '"></b><input type="range" data-k="' + k + '" min="' + r[1] + '" max="' + r[2] + '" step="' + r[3] + '" value="' + r[4] + '"></label>'; }
            s[k] = 0; return '<div class="sim-seg">' + r.map(function (t, i) { return '<button type="button" data-s="' + k + '" data-i="' + i + '" aria-pressed="' + !i + '"' + (i ? '' : ' class="on"') + '>' + t + '</button>'; }).join('') + '</div>';
          }).join('') + '</div>';
        }
        if (o.bilan) { h += '<p class="sim-bilan" aria-live="polite"></p>'; }
        el.classList.add('sim'); if (o.l) { el.style.setProperty('--l', o.l + 'px'); } el.innerHTML = h;
        var svg = el.querySelector('svg'), bil = el.querySelector('.sim-bilan'), der = '';
        function maj() {
          svg.innerHTML = o.dessin(s); var b = bil ? o.bilan(s) : ''; if (bil && b !== der) { bil.innerHTML = der = b; }
          Object.keys(cur).forEach(function (k) { var r = cur[k], e = el.querySelector('[data-v="' + k + '"]'), v = (r[7] ? r[7](s[k]) : D.fr(s[k], r[6] || 0) + (r[5] ? '\u00a0' + r[5] : '')); if (e.innerHTML !== v) { e.innerHTML = v; } });
        }
        s.regle = function (k, v) { s[k] = v; var e = el.querySelector('input[data-k="' + k + '"]'); if (e) { e.value = v; } el.querySelectorAll('[data-s="' + k + '"]').forEach(function (b) { var on = +b.getAttribute('data-i') === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
        s.nomme = function (k, t) { var b = el.querySelector('[data-b="' + k + '"]'); if (b && b.textContent !== t) { b.textContent = t; } };
        if (o.debut) { o.debut(s); Object.keys(R).forEach(function (k) { if (typeof R[k] !== 'string') { s.regle(k, s[k]); } }); }
        el.addEventListener('input', function (e) { var k = e.target.getAttribute('data-k'); if (!k) { return; } s[k] = +e.target.value; if (o.change) { o.change(s, k); } maj(); });
        el.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) { return; } setTimeout(function () { b.blur(); }, 0);
          if (b.hasAttribute('data-b')) { o.clic(s, b.getAttribute('data-b')); } else { var k = b.getAttribute('data-s'); s.regle(k, +b.getAttribute('data-i')); if (o.change) { o.change(s, k); } }
          maj();
        });
        if (o.prise) {
          svg.classList.add('prise'); svg.setAttribute('data-prevent-swipe', ''); var tient = false;
          var pt = function (e) { var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; p = p.matrixTransform(svg.getScreenCTM().inverse()); o.prise(s, p.x, p.y); maj(); };
          svg.addEventListener('pointerdown', function (e) { tient = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); pt(e); });
          svg.addEventListener('pointermove', function (e) { if (tient) { pt(e); } }); ['pointerup', 'pointercancel'].forEach(function (v) { svg.addEventListener(v, function () { tient = false; }); });
        }
        inst.s = s; inst.maj = maj; maj();
      },
      enter: function (el, inst) { if (o.arrive) { o.arrive(inst.s); inst.maj(); } },
      leave: function (el, inst) { if (o.quitte) { o.quitte(inst.s); } },
      tick: function (el, inst, t, dt) { if (o.pas) { inst.s.t += Math.min(dt, .05); if (o.pas(inst.s, Math.min(dt, .05), t) !== false) { inst.maj(); } } }
    });
  };

  /* ------------------------------------------------------------ cadre et cartouche */
  /* espace insécable avant : ; ? ! » et après « et entre un nombre et son unité (hors formules) */
  /* Appelée avant MathJax (voir body.html) : remanier le texte pendant la composition des formules la casserait. */
  var faits = false;
  function espaces() {
    if (faits) { return; } faits = true;
    document.querySelectorAll('.reveal .slides section').forEach(function (e) {
      if (e.classList.contains('stack')) { return; } var w = document.createTreeWalker(e, 4), t;
      while ((t = w.nextNode())) { if (/ [:;?!»]|« |\d /.test(t.data) && !t.parentElement.closest('svg, script, style')) { t.data = t.data.split(/(\$[^$]*\$)/).map(function (m, i) { return i % 2 ? m : m.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/(\d) (?=(?:[%°µΩ]|[a-zA-Z]{1,3}(?![a-zà-ÿ])))/g, '$1\u00a0'); }).join(''); } }
      /* une formule et la ponctuation qui la suit restent sur la même ligne */
      var l = []; w = document.createTreeWalker(e, 4); while ((t = w.nextNode())) { l.push(t); }
      l.forEach(function (n) {
        var m = n.data.split(/(\$[^$]+\$[ \u00a0]*[,.;:?!)»…]+)/); if (m.length < 2 || /\$\$/.test(n.data) || n.parentElement.closest('svg, script, style') || /flex|grid/.test(getComputedStyle(n.parentElement).display)) { return; }
        var f = document.createDocumentFragment(); m.forEach(function (x, i) { if (i % 2) { var s = document.createElement('span'); s.className = 'nb'; s.textContent = x; f.appendChild(s); } else if (x) { f.appendChild(document.createTextNode(x)); } }); n.parentNode.replaceChild(f, n);
      });
    });
  }

  function lancer() {
    if (!racine.Reveal) { setTimeout(lancer, 100); return; }
    var hote = document.querySelector('.reveal-viewport') || document.body, c = document.createElement('div'), k = document.createElement('div'), i, h = '';
    c.id = 'sti-cadre'; for (i = 1; i < 8; i++) { h += '<i class="h" style="left:' + i * 12.5 + '%;top:0"></i><i class="h" style="left:' + i * 12.5 + '%;bottom:0"></i>'; } for (i = 1; i < 4; i++) { h += '<i class="v" style="top:' + i * 25 + '%;left:0"></i><i class="v" style="top:' + i * 25 + '%;right:0"></i>'; }
    c.innerHTML = h; k.id = 'sti-cart'; k.innerHTML = '<span class="cl">Tle STI2D</span><span class="ch"></span><span class="pa"></span><span class="fo"></span>'; hote.appendChild(c); hote.appendChild(k);
    var h1 = document.querySelector('.reveal .hero h1'); k.children[1].textContent = h1 ? h1.innerHTML.replace(/<br>/g, ' ').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ') : document.title;
    var tops = Array.prototype.slice.call(document.querySelectorAll('.reveal .slides > section'));
    function maj() {
      var d = Reveal.getIndices(), p = '', j; for (j = 0; j <= d.h && j < tops.length; j++) { if (tops[j].querySelector('.hero')) { p = ''; } var q = tops[j].querySelector('.partie'); if (q) { p = q.querySelector('.num').textContent + ' · ' + q.querySelector('h2').textContent; } if (tops[j].querySelector('.fin')) { p = ''; } }
      k.children[2].textContent = p; k.children[3].textContent = (Reveal.getSlidePastCount() + 1) + ' / ' + Reveal.getTotalSlides();
    }
    Reveal.on('ready', maj); Reveal.on('slidechanged', maj); setTimeout(maj, 300); if (Reveal.isReady && Reveal.isReady()) { maj(); }
  }
  racine.stiEspaces = espaces;
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', function () { espaces(); lancer(); }); } else { espaces(); lancer(); }
})(typeof window !== 'undefined' ? window : this);
