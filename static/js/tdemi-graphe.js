/* Temps de demi-réaction (shortcode tdemi-graphe). T : 0→1 la courbe et sa valeur de référence, 1→2 la moitié, puis t1/2. */
(function () {
  'use strict';
  var CAS = {                                                                              /* f(t) : t et valeur entre 0 et 1 ; tm : date de la moitié */
    x: { f: function (t) { return (1 - Math.exp(-Math.pow(t / 0.3144, 1.6))) / 0.99829; }, h: 1, axe: 'avancement', ref: ['x', 'f'], tm: 0.25 },
    r: { f: function (t) { return Math.pow(1 - t, 2.41); }, h: 1, axe: '[R]', ref: ['[R]', '0'], tm: 0.25, grille: 1, haut: 470 },
    p: { f: function (t) { return 1 - Math.pow(1 - Math.pow(t, 0.6), 2.396); }, h: 0.89, axe: '[P]', ref: ['[P]', 'f'], tm: 0.1, grille: 1, haut: 470 }
  };
  var V = '#73FDEA', J = '#FFF056', M = '#F59AC4';
  var doux = function (x) { return x * x * (3 - 2 * x); }, part = function (p, a, b) { return Math.max(0, Math.min(1, (p - a) / (b - a))); }, ps = function (p, a, b) { return doux(part(p, a, b)); };
  function dessiner(el, n) {
    var g = el.dataset.g, k = CAS[g]; if (!k) { return null; }
    var W = 960, H = k.haut || 600, X0 = 120, X1 = 850, Y0 = H - 62, Y1 = 62, f = k.f, X = function (t) { return X0 + (X1 - X0) * t; }, Y = function (y) { return Y0 - (Y0 - Y1) * y * k.h; };
    var i, gr = '', d = ''; if (k.grille) { for (i = 0; i <= 20; i++) { gr += '<path d="M' + X(i / 20) + ' ' + Y0 + 'V' + Y1 + '" opacity="' + (i % 2 ? 0.35 : 0.7) + '"/>'; } for (i = 0; i <= 18; i++) { var yy = Y0 - (Y0 - Y1) * i / 18; gr += '<path d="M' + X0 + ' ' + yy + 'H' + X1 + '" opacity="' + (i % 2 ? 0.35 : 0.7) + '"/>'; } }
    for (i = 0; i <= 240; i++) { d += (i ? 'L' : 'M') + X(i / 240).toFixed(1) + ' ' + Y(f(i / 240)).toFixed(1); }
    var nom = function (x, y, col, t, a) { return '<text x="' + x + '" y="' + y + '" fill="' + col + '" font-size="' + t + '" text-anchor="' + (a || 'end') + '" font-family="Georgia, \'Times New Roman\', serif"><tspan' + (g === 'x' ? ' font-style="italic"' : '') + '>' + k.ref[0] + '</tspan><tspan font-size="' + t * 0.68 + '" dy="' + t * 0.24 + '"' + (k.ref[1] === 'f' ? ' font-style="italic"' : '') + '>' + k.ref[1] + '</tspan></text>'; };
    var fl = function (id, c) { return '<marker id="' + id + n + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="' + c + '"/></marker>'; };
    var ym = Y(0.5), xm = X(k.tm), yr = Y(1), lx = X0 - 24;
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Lecture graphique du temps de demi-réaction : la moitié de la valeur de référence donne t½ sur l\'axe des temps"><defs>' + fl('tda', '#fff') + fl('tdv', V) + fl('tdj', J) + '</defs>' +
      '<g stroke="#8b9094" stroke-width="1">' + gr + '</g><g stroke="#fff" stroke-width="2"><path d="M' + (X0 - 12) + ' ' + Y0 + 'H' + (X1 + 50) + '" marker-end="url(#tda' + n + ')"/><path d="M' + X0 + ' ' + (Y0 + 12) + 'V' + (Y1 - 26) + '" marker-end="url(#tda' + n + ')"/></g>' +
      '<g fill="#fff" font-size="24"><text x="' + X0 + '" y="22" text-anchor="middle">' + k.axe + '</text><text x="' + (X1 + 50) + '" y="' + (Y0 + 34) + '" text-anchor="end">temps (s)</text></g>' +
      '<path data-e="courbe" d="' + d + '" pathLength="1" fill="none" stroke="' + M + '" stroke-width="4" stroke-linecap="round"/><circle data-e="crayon" r="7" fill="#fff"/>' +
      '<path data-e="ref" fill="none" stroke="' + V + '" stroke-width="3" stroke-dasharray="8 6"/><g data-e="nref">' + nom(lx, yr + 9, g === 'x' ? V : '#fff', 34) + '</g>' +
      '<path data-e="b1" fill="none" stroke="' + V + '" stroke-width="9" stroke-linecap="butt"/><path data-e="b2" fill="none" stroke="' + V + '" stroke-width="9"/><path data-e="tic" d="M' + (X0 - 14) + ' ' + ym + 'h28" stroke="#fff" stroke-width="3.5"/>' +
      '<g data-e="moitie">' + nom(lx - 27, ym - 14, g === 'x' ? V : '#fff', 34, 'middle') + '<path d="M' + (lx - 58) + ' ' + ym + 'h62" stroke="' + (g === 'x' ? V : '#fff') + '" stroke-width="2.5"/><text x="' + (lx - 27) + '" y="' + (ym + 35) + '" fill="' + (g === 'x' ? V : '#fff') + '" font-size="34" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif">2</text></g>' +
      '<path data-e="hor" fill="none" stroke="' + V + '" stroke-width="3.4" stroke-dasharray="8 6"/><path data-e="ver" fill="none" stroke="' + J + '" stroke-width="3.4" stroke-dasharray="8 6"/><circle data-e="onde" cx="' + xm + '" cy="' + ym + '" fill="none" stroke="' + J + '" stroke-width="3"/><circle data-e="pt" cx="' + xm + '" cy="' + ym + '" fill="' + J + '"/>' +
      '<g data-e="td"><text x="' + xm + '" y="' + (Y0 + 42) + '" fill="' + J + '" font-size="38" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic">t<tspan font-size="25" dy="9" font-style="normal">1/2</tspan></text></g></svg>';
    var E = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-e]'), function (x) { E[x.dataset.e] = x; });
    var at = function (e, o) { for (var q in o) { E[e].setAttribute(q, o[q]); } }, op = function (e, v) { at(e, { opacity: v }); };
    var seg = function (e, a, b, c2, d2, u, id) { at(e, { d: 'M' + a + ' ' + b + 'L' + (a + (c2 - a) * u) + ' ' + (b + (d2 - b) * u), 'marker-end': u > 0.12 ? 'url(#' + id + n + ')' : 'none' }); op(e, u > 0 ? 1 : 0); };
    return function (T) {
      var a = Math.min(1, T), b = Math.max(0, T - 1), u = ps(a, 0, g === 'r' ? 1 : 0.72);
      at('courbe', { 'stroke-dasharray': u >= 1 ? 'none' : u + ' 2' }); op('courbe', u > 0 ? 1 : 0); if (u > 0 && u < 1) { var pt = E.courbe.getPointAtLength(E.courbe.getTotalLength() * u); at('crayon', { cx: pt.x, cy: pt.y }); } op('crayon', u > 0 && u < 1 ? 1 : 0);
      if (g === 'r') { op('ref', 0); op('nref', 1); } else { seg('ref', X1, yr, X0 + 3, yr, ps(a, 0.72, 0.96), 'tdv'); op('nref', ps(a, 0.9, 1)); }
      /* la valeur de référence, partagée en deux moitiés égales */
      var h = ps(b, 0, 0.14), e = 5 * ps(b, 0.14, 0.24), fin = 1 - 0.75 * ps(b, 0.42, 0.55); at('b1', { d: 'M' + X0 + ' ' + Y0 + 'V' + (Y0 + (ym + e - Y0) * Math.min(1, h * 2)) }); at('b2', { d: 'M' + X0 + ' ' + (ym - e) + 'V' + (ym - e + (yr - ym + e) * Math.max(0, h * 2 - 1)) });
      op('b1', h > 0 ? 0.9 * fin : 0); op('b2', h > 0.5 ? 0.9 * fin : 0); op('tic', ps(b, 0.16, 0.24)); u = ps(b, 0.2, 0.32); op('moitie', u); at('moitie', { transform: 'translate(' + -16 * (1 - u) + ' 0)' });
      seg('hor', X0, ym, xm - 9, ym, ps(b, 0.34, 0.56), 'tdv'); u = ps(b, 0.55, 0.62); at('pt', { r: 8.5 * u }); u = part(b, 0.56, 0.76); at('onde', { r: 8 + 34 * u }); op('onde', u > 0 && u < 1 ? 1 - u : 0);
      seg('ver', xm, ym, xm, Y0 - 3, ps(b, 0.64, 0.86), 'tdj'); u = ps(b, 0.84, 0.95); op('td', u); var z = 0.6 + 0.4 * u + 0.18 * Math.sin(Math.PI * part(b, 0.86, 1)); at('td', { transform: 'translate(' + xm + ' ' + (Y0 + 32) + ') scale(' + z + ') translate(' + -xm + ' ' + -(Y0 + 32) + ')' });
    };
  }
  grapheAnime('.tdg', dessiner, [2100, 4200]);
})();
