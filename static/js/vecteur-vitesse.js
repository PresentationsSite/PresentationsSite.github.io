/* Vecteur position et construction du vecteur vitesse (shortcode vecteur-vitesse).
   position, T : 0→1 le repère, la trajectoire, le point M et OM(t) ; 1→2 les projections et les coordonnées x(t), y(t), z(t) ; 2→3 M avance, tout le suit.
   moyenne, T : 0→1 la trajectoire, le point M et OM(t) ; 1→2 M avance, le vecteur position le suit ; 2→3 ΔOM, puis la formule et le vecteur vitesse moyenne.
   tangente, T : 0→1 le point avance jusqu'à la date t, puis sa tangente ; 1→2 il finit son parcours. */
(function () {
  'use strict';
  var P = '#FF4FA0', B = '#56C1FF', C = '#1EE6C0', J = '#FFD932', O = [120, 545], X1 = 285, X2 = 435;
  var CH = 'M165 262C200 214 250 184 305 182C370 180 410 203 480 205C590 207 625 142 695 124C755 108 805 88 850 30';
  var doux = function (x) { return x * x * (3 - 2 * x); }, part = function (p, a, b) { return Math.max(0, Math.min(1, (p - a) / (b - a))); }, ps = function (p, a, b) { return doux(part(p, a, b)); };
  var ecrit = grapheAnime.ecrire, pointe = grapheAnime.pointe;
  var OM = ['OM', 1.61, 0, 1], D = ['Δ', 0.66], T0 = [['(', 0.33], ['t', 0.28, 1], [')', 0.33]], T1 = [['(', 0.33], ['t', 0.28, 1], [' + Δ', 1.72], ['t', 0.28, 1], [')', 0.33]];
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
  function position(el, n) {
    var U = '#6FB0FF', V = '#61D836', G = [340, 472], FL = function (id, c, t, r) { return pointe('vp' + id + n, c, t, r); }, S0 = 1, S1 = 3.72;
    /* points de passage dans l'espace (x vers l'avant, y à droite, z vers le haut), en unités du dessin */
    var K = [[206, 262, 392], [202, 409, 426], [172, 490, 384], [136, 590, 424], [104, 738, 446]];
    var axe = function (x1, y1, x2, y2) { return '<path data-e="ax" d="M' + G + 'L' + x2 + ' ' + y2 + '" stroke="#DDE4EA" stroke-width="3" stroke-linecap="round" marker-end="url(#vpa' + n + ')"/>'; };
    var co = function (l) { return ecrit([[l, 0.44, 1]].concat(T0), 40, U); }, un = function (l) { return ecrit([[l, 0.36, 1, 1, 0, 0, l === 'k' ? 0.92 : 0.86]], 40, U); };
    el.innerHTML = '<svg viewBox="0 0 1060 764" role="img" aria-label="Dans le repère orthonormé d\'origine O, le vecteur OM relie l\'origine au point mobile M ; ses projections sur les axes donnent les coordonnées x, y et z à la date t"><defs>' + FL('a', '#DDE4EA', 4, 8) + FL('u', U, 4) + FL('b', B) + '<linearGradient id="vpg' + n + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity=".07"/></linearGradient></defs>' +
      '<g data-e="axes">' + axe(0, 0, 1040, G[1]) + axe(0, 0, G[0], 14) + axe(0, 0, 62, G[1] + 278) + '</g><path data-e="plan" fill="url(#vpg' + n + ')"/><path data-e="angles" fill="' + V + '" fill-opacity=".5"/><path data-e="poi" fill="none" stroke="#C9D2DA" stroke-width="3" stroke-dasharray="7 7"/><path data-e="tics" fill="none" stroke="' + U + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path data-e="ui" stroke="' + U + '" stroke-width="5" marker-end="url(#vpu' + n + ')"/><path data-e="uj" stroke="' + U + '" stroke-width="5" marker-end="url(#vpu' + n + ')"/><path data-e="uk" stroke="' + U + '" stroke-width="5" marker-end="url(#vpu' + n + ')"/>' +
      '<path data-e="traj" fill="none" stroke="' + P + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path data-e="sens" d="M-10 -10L4 0L-10 10" fill="none" stroke="' + P + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path data-e="om" stroke="' + B + '" stroke-width="7"/><circle cx="' + G[0] + '" cy="' + G[1] + '" r="9" fill="' + B + '"/><circle data-e="m" r="9" fill="#fff" stroke="' + P + '" stroke-width="4.5"/>' +
      '<g transform="translate(' + (G[0] - 32) + ' ' + (G[1] + 4) + ')">' + ecrit([['O', 0.72]], 42, B) + '</g><g data-e="ni" transform="translate(' + (G[0] - 12) + ' ' + (G[1] + 92) + ')">' + un('i') + '</g><g data-e="nj" transform="translate(' + (G[0] + 148) + ' ' + (G[1] - 30) + ')">' + un('j') + '</g><g data-e="nk" transform="translate(' + (G[0] - 44) + ' ' + (G[1] - 136) + ')">' + un('k') + '</g>' +
      '<g data-e="cx">' + co('x') + '</g><g data-e="cy">' + co('y') + '</g><g data-e="cz">' + co('z') + '</g><g data-e="nom">' + ecrit([OM].concat(T0), 42, B) + '</g><g data-e="nm">' + ecrit([['M', 0.89]].concat(T0), 42, P, 'g') + '</g></svg>';
    var E = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-e]'), function (x) { if (x.dataset.e === 'ax') { (E.ax = E.ax || []).push(x); } else { E[x.dataset.e] = x; } });
    var at = function (e, o) { for (var q in o) { E[e].setAttribute(q, o[q]); } }, op = function (e, v) { at(e, { opacity: v }); };
    var pr = function (p) { return [G[0] + p[1] - p[0], G[1] + p[0] - p[2]]; }, cr = function (s) { var i = Math.min(K.length - 2, Math.max(0, Math.floor(s))), f = s - i, a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)]; return b.map(function (v, j) { return 0.5 * (2 * v + (c[j] - a[j]) * f + (2 * a[j] - 5 * v + 4 * c[j] - d[j]) * f * f + (3 * v - a[j] - 3 * c[j] + d[j]) * f * f * f); }); };
    var d = '', i; for (i = 0; i <= 160; i++) { d += (i ? 'L' : 'M') + pr(cr(i / 40)).map(function (v) { return v.toFixed(1); }).join(' '); } at('traj', { d: d });
    var L = E.traj.getTotalLength(), z1 = pr(cr(3.3)), z2 = pr(cr(3.34)); at('sens', { transform: 'translate(' + z1 + ') rotate(' + Math.atan2(z2[1] - z1[1], z2[0] - z1[0]) * 180 / Math.PI + ')' });
    var LA = E.ax.map(function (x) { return x.getTotalLength(); }), seg = function (e, a, b, u, id) { var x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u, l = Math.hypot(x - a[0], y - a[1]); at(e, { d: 'M' + a[0] + ' ' + a[1] + 'L' + x + ' ' + y }); if (id) { at(e, { 'marker-end': l > 24 ? 'url(#vp' + id + n + ')' : 'none' }); } op(e, l > 3 ? 1 : 0); };
    var coin = function (p, a, b) { var na = Math.hypot(a[0], a[1]) || 1, nb = Math.hypot(b[0], b[1]) || 1, t = 27, q = [a[0] / na * t, a[1] / na * t], w = [b[0] / nb * t, b[1] / nb * t]; return 'M' + p + 'l' + q + 'l' + w + 'l' + (-q[0]) + ' ' + (-q[1]) + 'z'; }, tr = function (a, b, u) { return u > 0 ? 'M' + a + 'L' + (a[0] + (b[0] - a[0]) * u) + ' ' + (a[1] + (b[1] - a[1]) * u) : ''; };
    return function (T) {
      var a = Math.min(1, T), b = Math.max(0, Math.min(1, T - 1)), c = Math.max(0, T - 2), u, v;
      u = ps(a, 0, 0.2); E.ax.forEach(function (x, j) { x.setAttribute('stroke-dasharray', u >= 1 ? 'none' : LA[j] * u + ' 2000'); x.setAttribute('marker-end', u > 0.97 ? 'url(#vpa' + n + ')' : 'none'); x.setAttribute('opacity', u > 0 ? 1 : 0); });
      seg('ui', G, [G[0] - 66, G[1] + 66], ps(a, 0.18, 0.28), 'u'); seg('uj', G, [G[0] + 172, G[1]], ps(a, 0.22, 0.32), 'u'); seg('uk', G, [G[0], G[1] - 172], ps(a, 0.26, 0.36), 'u'); op('ni', ps(a, 0.26, 0.34)); op('nj', ps(a, 0.3, 0.38)); op('nk', ps(a, 0.34, 0.42));
      u = ps(a, 0.42, 0.68); at('traj', { 'stroke-dasharray': u >= 1 ? 'none' : L * u + ' ' + 2 * L }); op('traj', u > 0 ? 1 : 0); op('sens', ps(a, 0.6, 0.68));
      var s = c > 0 ? S0 + (S1 - S0) * doux(Math.min(1, c)) : S0 * ps(a, 0.66, 0.8), p = cr(s), M = pr(p), X = pr([p[0], 0, 0]), Y = pr([0, p[1], 0]), Z = pr([0, 0, p[2]]), F = pr([p[0], p[1], 0]);
      at('m', { cx: M[0], cy: M[1], r: 9 * ps(a, 0.64, 0.7) }); at('nm', { transform: 'translate(' + (M[0] - 12) + ' ' + (M[1] - 24) + ')' }); op('nm', ps(a, 0.8, 0.87));
      seg('om', G, M, ps(a, 0.84, 0.96), 'b'); var A = Math.atan2(M[1] - G[1], M[0] - G[0]); at('nom', { transform: 'translate(' + (G[0] + (M[0] - G[0]) * 0.55 - Math.sin(A) * 50) + ' ' + (G[1] + (M[1] - G[1]) * 0.55 + Math.cos(A) * 50) + ') rotate(' + A * 180 / Math.PI + ')' }); op('nom', ps(a, 0.92, 1));
      /* projections : de M vers le sol, puis vers les axes */
      var e1 = ps(b, 0, 0.3), e2 = ps(b, 0.26, 0.56), e3 = ps(b, 0.52, 0.76); at('poi', { d: tr(M, F, e1) + tr(F, X, e2) + tr(F, Y, e2) + tr(F, G, e2) + tr(M, Z, e3) }); at('plan', { d: 'M' + G + 'L' + Z + 'L' + M + 'L' + F + 'z' }); op('plan', ps(b, 0.5, 0.8));
      v = ps(b, 0.6, 0.85); at('angles', { d: coin(X, [1, 0], [1, -1]) + coin(Y, [-1, 0], [-1, 1]) + coin(Z, [0, 1], [M[0] - Z[0], M[1] - Z[1]]) + coin(F, [0, -1], [G[0] - F[0], G[1] - F[1]]) }); op('angles', v);
      at('tics', { d: 'M' + (X[0] - 9) + ' ' + (X[1] - 9) + 'l9 9M' + Y[0] + ' ' + (Y[1] - 13) + 'v13M' + (Z[0] - 14) + ' ' + Z[1] + 'h14' }); op('tics', ps(b, 0.5, 0.65));
      at('cx', { transform: 'translate(' + (X[0] - 40) + ' ' + (X[1] - 28) + ')' }); at('cy', { transform: 'translate(' + (Y[0] + 4) + ' ' + (Y[1] - 28) + ')' }); at('cz', { transform: 'translate(' + (Z[0] - 58) + ' ' + (Z[1] + 12) + ')' }); op('cx', ps(b, 0.58, 0.72)); op('cy', ps(b, 0.66, 0.8)); op('cz', ps(b, 0.78, 0.92));
    };
  }
  grapheAnime('.vpg', position, [6400, 3200, 5600]); grapheAnime('.vmg', moyenne, [3600, 2800, 5200]); grapheAnime('.vtg', tangente, [4600, 3800]);
})();
