/* Construction du vecteur vitesse (shortcode vecteur-vitesse).
   moyenne, T : 0→1 la trajectoire, le point M et OM(t) ; 1→2 M avance, le vecteur position le suit ; 2→3 ΔOM, puis la formule et le vecteur vitesse moyenne.
   tangente, T : 0→1 le point avance jusqu'à la date t, puis sa tangente ; 1→2 il finit son parcours. */
(function () {
  'use strict';
  var P = '#FF4FA0', B = '#56C1FF', C = '#1EE6C0', J = '#FFD932', S = "'Times New Roman', Times, 'Liberation Serif', serif", O = [120, 545], X1 = 285, X2 = 435;
  var CH = 'M165 262C200 214 250 184 305 182C370 180 410 203 480 205C590 207 625 142 695 124C755 108 805 88 850 30';
  var doux = function (x) { return x * x * (3 - 2 * x); }, part = function (p, a, b) { return Math.max(0, Math.min(1, (p - a) / (b - a))); }, ps = function (p, a, b) { return doux(part(p, a, b)); };
  /* écriture : morceaux [texte, largeur en em, italique, fléché] ; largeurs imposées, pour que la flèche tombe juste quelle que soit la police */
  var OM = ['OM', 1.61, 0, 1], D = ['Δ', 0.66], T0 = [['(', 0.33], ['t', 0.28, 1], [')', 0.33]], T1 = [['(', 0.33], ['t', 0.28, 1], [' + Δ', 1.72], ['t', 0.28, 1], [')', 0.33]];
  function ecrit(L, t, col, anc) {
    var w = L.reduce(function (s, m) { return s + m[1]; }, 0) * t, x = anc === 'g' ? 0 : anc === 'd' ? -w : -w / 2, h = '';
    L.forEach(function (m) {
      var l = m[1] * t; h += '<text xml:space="preserve" x="' + x.toFixed(1) + '" y="0" font-size="' + (m[4] || 1) * t + '"' + (m[5] ? ' dy="' + m[5] * t + '"' : '') + (m[2] ? ' font-style="italic"' : '') + ' textLength="' + l.toFixed(1) + '" lengthAdjust="spacingAndGlyphs">' + m[0] + '</text>';
      if (m[3]) { var y = -t * (m[6] || 0.82); h += '<path d="M' + (x + 1) + ' ' + y + 'H' + (x + l) + 'm-7 -4.5l7 4.5l-7 4.5" fill="none" stroke="' + col + '" stroke-width="2"/>'; } x += l;
    });
    return '<g fill="' + col + '" font-family="' + S + '">' + h + '</g>';
  }
  function pointe(id, c, t, r) { return '<marker id="' + id + '" viewBox="0 0 10 10" refX="' + (r || 9) + '" refY="5" markerWidth="' + (t || 4.6) + '" markerHeight="' + (t || 4.6) + '" orient="auto"><path d="M0 0L10 5L0 10L2.6 5Z" fill="' + c + '"/></marker>'; }
  function moyenne(el, n) {
    var fl = function (id, c, t, r) { return pointe('vm' + id + n, c, t, r); };
    el.innerHTML = '<svg viewBox="0 0 960 600" role="img" aria-label="Le vecteur position OM à la date t, puis à la date t + Δt ; leur différence, divisée par Δt, est le vecteur vitesse moyenne"><defs>' + fl('b', B) + fl('c', C) + fl('j', J, 3, 5) + '</defs>' +
      '<path data-e="traj" d="' + CH + '" fill="none" stroke="' + P + '" stroke-width="5" stroke-linecap="round"/><path data-e="sens" d="M-9 -9L4 0L-9 9" fill="none" stroke="' + P + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="' + O[0] + '" cy="' + O[1] + '" r="8" fill="' + B + '"/><g transform="translate(' + (O[0] - 22) + ' ' + (O[1] + 32) + ')">' + ecrit([['O', 0.72]], 36, B) + '</g>' +
      '<path data-e="v1" stroke="' + B + '" stroke-width="6"/><path data-e="v2" stroke="' + B + '" stroke-width="6"/><path data-e="vm" stroke="' + J + '" stroke-width="13"/><path data-e="dv" stroke="' + C + '" stroke-width="6"/>' +
      '<circle data-e="m1" r="8" fill="#fff" stroke="' + P + '" stroke-width="4"/><circle data-e="m2" r="8" fill="#fff" stroke="' + P + '" stroke-width="4"/>' +
      '<g data-e="n1"></g><g data-e="n2"></g><g data-e="t1"></g><g data-e="t2"></g><g data-e="nd">' + ecrit([D, OM].concat(T0), 36, C) + '</g><g data-e="nv">' + ecrit([['v', 0.46, 1, 1, 0, 0, 0.62], ['m', 0.5, 1, 0, 0.66, 0.2]], 38, J, 'g') + '</g>' +
      '<g data-e="f1" transform="translate(640 420)">' + ecrit([['v', 0.46, 1, 1, 0, 0, 0.62], ['m', 0.5, 1, 0, 0.66, 0.2]].concat(T0, [[' =', 0.95]]), 42, J, 'd') + '</g><path data-e="f2" stroke="' + J + '" stroke-width="2.5"/><g data-e="f3" transform="translate(742 456)">' + ecrit([['Δ', 0.66], ['t', 0.28, 1]], 42, J) + '</g><g data-e="fn">' + ecrit([D, OM].concat(T0), 42, C) + '</g></svg>';
    var E = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-e]'), function (x) { E[x.dataset.e] = x; });
    var at = function (e, o) { for (var q in o) { E[e].setAttribute(q, o[q]); } }, op = function (e, v) { at(e, { opacity: v }); };
    var L = E.traj.getTotalLength(), pt = function (s) { var p = E.traj.getPointAtLength(s); return [p.x, p.y]; }, ab = function (x) { var a = 0, b = L; for (var i = 0; i < 30; i++) { var m = (a + b) / 2; if (pt(m)[0] < x) { a = m; } else { b = m; } } return a; };
    var s1 = ab(X1), s2 = ab(X2), M1 = pt(s1), M2 = pt(s2), z = ab(690), Z = pt(z), Z2 = pt(z + 3);
    var vec = function (e, a, b, u, id) { var x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u, l = Math.hypot(x - a[0], y - a[1]); at(e, { d: 'M' + a[0] + ' ' + a[1] + 'L' + x + ' ' + y, 'marker-end': l > 24 ? 'url(#vm' + id + n + ')' : 'none' }); op(e, l > 3 ? 1 : 0); };
    /* étiquette le long d'un vecteur : k, position sur le vecteur ; d, écart (positif : en dessous) */
    var longer = function (e, a, b, k, d, u) { var A = Math.atan2(b[1] - a[1], b[0] - a[0]); at(e, { transform: 'translate(' + (a[0] + (b[0] - a[0]) * k - Math.sin(A) * d) + ' ' + (a[1] + (b[1] - a[1]) * k + Math.cos(A) * d) + ') rotate(' + A * 180 / Math.PI + ')' }); op(e, u); };
    E.n1.innerHTML = ecrit([OM].concat(T0), 36, B); E.n2.innerHTML = ecrit([OM].concat(T1), 36, B);
    E.t1.innerHTML = ecrit([['M', 0.89]].concat(T0), 29, '#fff', 'd'); E.t2.innerHTML = ecrit([['M', 0.89]].concat(T1), 29, '#fff', 'g');
    at('t1', { transform: 'translate(' + (M1[0] - 8) + ' ' + (M1[1] - 20) + ')' }); at('t2', { transform: 'translate(' + (M2[0] + 12) + ' ' + (M2[1] - 20) + ')' }); at('sens', { transform: 'translate(' + Z + ') rotate(' + Math.atan2(Z2[1] - Z[1], Z2[0] - Z[0]) * 180 / Math.PI + ')' });
    var F = [742, 398], V = [M1[0] + (M2[0] - M1[0]) * 1.75, M1[1] + (M2[1] - M1[1]) * 1.75], md = [(M1[0] + M2[0]) / 2 + 2, Math.min(M1[1], M2[1]) - 58];
    return function (T) {
      var a = Math.min(1, T), b = Math.max(0, Math.min(1, T - 1)), c = Math.max(0, T - 2), u = ps(a, 0, 0.5), v;
      at('traj', { 'stroke-dasharray': u >= 1 ? 'none' : L * u + ' ' + 2 * L }); op('traj', u > 0 ? 1 : 0); op('sens', ps(a, 0.36, 0.48));
      v = ps(a, 0.45, 0.72); var m = pt(s1 * v); at('m1', { cx: m[0], cy: m[1], r: 8 * ps(a, 0.42, 0.5) }); op('t1', ps(a, 0.72, 0.8));
      u = ps(a, 0.76, 0.94); vec('v1', O, M1, u, 'b'); longer('n1', O, M1, 0.55, -20, ps(a, 0.88, 1));
      v = ps(b, 0.05, 0.75); m = b > 0 ? pt(s1 + (s2 - s1) * v) : M1; at('m2', { cx: m[0], cy: m[1] }); op('m2', b > 0 ? 1 : 0); vec('v2', O, m, b > 0 ? 1 : 0, 'b'); longer('n2', O, m, 0.52, 50, ps(b, 0.3, 0.6)); op('t2', ps(b, 0.75, 0.95));
      u = ps(c, 0, 0.18); vec('dv', M1, M2, u, 'c'); v = ps(c, 0.12, 0.22); at('nd', { transform: 'translate(' + md[0] + ' ' + md[1] + ')' }); op('nd', v);
      v = ps(c, 0.3, 0.52); at('fn', { transform: 'translate(' + (md[0] + (F[0] - md[0]) * v) + ' ' + (md[1] + (F[1] - md[1]) * v) + ') scale(' + (36 / 42 + (1 - 36 / 42) * v) + ')' }); op('fn', c > 0.3 ? 1 : 0);
      u = ps(c, 0.5, 0.62); at('f2', { d: 'M' + (742 - 74 * u) + ' 411H' + (742 + 74 * u) }); op('f2', u > 0 ? 1 : 0); op('f3', ps(c, 0.56, 0.68)); op('f1', ps(c, 0.66, 0.78));
      u = ps(c, 0.78, 0.94); vec('vm', M1, V, u, 'j'); at('nv', { transform: 'translate(' + (V[0] - 14) + ' ' + (V[1] + 46) + ')' }); op('nv', ps(c, 0.9, 1));
    };
  }
  function tangente(el, n) {
    var CT = 'M110 285C150 190 215 150 300 140C402 128 500 215 590 243C625 253.5 655 256 700 252', V = [['v', 0.46, 1, 1, 0, 0, 0.62]].concat(T0);
    el.innerHTML = '<svg viewBox="0 0 800 330" role="img" aria-label="Un point parcourt sa trajectoire ; son vecteur vitesse reste porté par la tangente, dans le sens du mouvement"><defs>' + pointe('vt' + n, J) + '</defs>' +
      '<path data-e="traj" d="' + CT + '" fill="none" stroke="' + P + '" stroke-width="5.5" stroke-linecap="round"/><path data-e="sens" d="M-9 -9L4 0L-9 9" fill="none" stroke="' + P + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path data-e="tan" stroke="' + J + '" stroke-width="2.4" stroke-dasharray="6 6"/><path data-e="v" stroke="' + J + '" stroke-width="6.5" marker-end="url(#vt' + n + ')"/><circle data-e="m" r="8.5" fill="#fff" stroke="' + P + '" stroke-width="4"/>' +
      '<g data-e="nv">' + ecrit(V, 42, J) + '</g><g data-e="nm">' + ecrit([['M', 0.89]].concat(T0), 38, P) + '</g></svg>';
    var E = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-e]'), function (x) { E[x.dataset.e] = x; });
    var at = function (e, o) { for (var q in o) { E[e].setAttribute(q, o[q]); } }, op = function (e, v) { at(e, { opacity: v }); };
    var L = E.traj.getTotalLength(), pt = function (s) { return E.traj.getPointAtLength(Math.max(0, Math.min(L, s))); };
    /* longueur du vecteur : comme sur une piste sans frottement, le point ralentit en montant et accélère en descendant */
    var N = 300, tab = [0], lg = function (y) { return Math.sqrt(98 * 98 + 75 * Math.max(0, y - 138)); }, i, sm = 0;
    for (i = 1; i <= N; i++) { tab.push(tab[i - 1] + 1 / lg(pt(L * (i - 0.5) / N).y)); } while (pt(sm).x < 258) { sm += 1; }
    var duree = function (s) { return tab[Math.round(s / L * N)]; }, abs = function (t) { for (var k = 1; k < N && tab[k] < t; k++) { /* recherche */ } return L * (k - 1 + Math.max(0, Math.min(1, (t - tab[k - 1]) / (tab[k] - tab[k - 1])))) / N; }, tm = duree(sm), tf = duree(L * 0.93);
    var z = L * 0.74, Z = pt(z), Z2 = pt(z + 3); at('sens', { transform: 'translate(' + Z.x + ' ' + Z.y + ') rotate(' + Math.atan2(Z2.y - Z.y, Z2.x - Z.x) * 180 / Math.PI + ')' });
    return function (T) {
      var a = Math.min(1, T), b = Math.max(0, T - 1), u = ps(a, 0, 0.3), t = tm * part(a, 0.36, 0.7) + (tf - tm) * part(b, 0, 1);
      at('traj', { 'stroke-dasharray': u >= 1 ? 'none' : L * u + ' ' + 2 * L }); op('traj', u > 0 ? 1 : 0); op('sens', ps(a, 0.22, 0.32));
      var s = abs(t), m = pt(s), p = pt(s - 2), q = pt(s + 2), A = Math.atan2(q.y - p.y, q.x - p.x), c = Math.cos(A), d = Math.sin(A), l = lg(m.y), h = ps(a, 0.72, 0.86);
      u = ps(a, 0.3, 0.38); at('m', { cx: m.x, cy: m.y, r: 8.5 * u }); at('v', { d: 'M' + m.x + ' ' + m.y + 'L' + (m.x + c * l * Math.max(0.05, u)) + ' ' + (m.y + d * l * Math.max(0.05, u)) }); op('v', u);
      at('tan', { d: 'M' + (m.x - c * 170 * h) + ' ' + (m.y - d * 170 * h) + 'L' + (m.x + c * 230 * h) + ' ' + (m.y + d * 230 * h) }); op('tan', h > 0 ? 1 : 0);
      u = ps(a, 0.82, 0.95); at('nv', { transform: 'translate(' + (m.x + c * l * 0.45 + d * 24) + ' ' + (m.y + d * l * 0.45 - c * 24) + ')' }); op('nv', u); at('nm', { transform: 'translate(' + (m.x + 14 * c - d * 48) + ' ' + (m.y + 14 * d + c * 48) + ')' }); op('nm', u);
    };
  }
  grapheAnime('.vmg', moyenne, [3600, 2800, 5200]); grapheAnime('.vtg', tangente, [4600, 3800]);
})();
