/* Loi d'ordre 1 : l'exponentielle devient une droite quand on prend le logarithme (shortcode ordre1-graphe).
   T : 0→1 la courbe [A](t) et ses points ; 1→2 chaque point passe par ln et se range à droite ; 2→3 le triangle et la pente −k. */
(function () {
  'use strict';
  var K = 4.2, W = 1080, H = 610, G = { x0: 96, x1: 476 }, D = { x0: 660, x1: 1040 }, Y0 = 530, Y1 = 66, NP = 9;
  var M = '#F59AC4', J = '#FFF056', V = '#86E565', O = '#FFB43F', S = "Georgia, 'Times New Roman', serif";
  var doux = function (x) { return x * x * (3 - 2 * x); }, part = function (p, a, b) { return Math.max(0, Math.min(1, (p - a) / (b - a))); }, ps = function (p, a, b) { return doux(part(p, a, b)); };
  var gx = function (t) { return G.x0 + (G.x1 - G.x0) * t; }, gy = function (t) { return Y0 - (Y0 - Y1) * Math.exp(-K * t); }, dx = function (t) { return D.x0 + (D.x1 - D.x0) * t; }, dy = function (t) { return Y0 - (Y0 - Y1) * (0.8 - 0.62 * t); };
  function dessiner(el, n) {
    var g = '', i, d = '', pts = ''; [G, D].forEach(function (q) { for (i = 0; i <= 20; i++) { var x = q.x0 + (q.x1 - q.x0) * i / 20; g += '<path d="M' + x + ' ' + Y0 + 'V' + Y1 + '" opacity="' + (i % 2 ? 0.3 : 0.65) + '"/>'; } for (i = 0; i <= 18; i++) { var y = Y0 - (Y0 - Y1) * i / 18; g += '<path d="M' + q.x0 + ' ' + y + 'H' + q.x1 + '" opacity="' + (i % 2 ? 0.3 : 0.65) + '"/>'; } });
    for (i = 0; i <= 160; i++) { d += (i ? 'L' : 'M') + gx(i / 160).toFixed(1) + ' ' + gy(i / 160).toFixed(1); }
    for (i = 0; i < NP; i++) { pts += '<circle data-p="' + i + '" cx="' + gx(i / (NP - 1)) + '" cy="' + gy(i / (NP - 1)) + '" fill="' + M + '" stroke="#fff" stroke-width="1.5"/><circle data-q="' + i + '" fill="' + J + '" stroke="#fff" stroke-width="1.5"/>'; }
    var axes = ''; [G, D].forEach(function (q) { axes += '<path d="M' + (q.x0 - 12) + ' ' + Y0 + 'H' + (q.x1 + 26) + '" marker-end="url(#o1a' + n + ')"/><path d="M' + q.x0 + ' ' + (Y0 + 12) + 'V' + (Y1 - 26) + '" marker-end="url(#o1a' + n + ')"/>'; });
    var ta = 0.36, tb = 0.64, xa = dx(ta), xb = dx(tb), ya = dy(ta), yb = dy(tb);
    var fl = function (id, c) { return '<marker id="' + id + n + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="' + c + '"/></marker>'; };
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="À gauche, la concentration décroît exponentiellement ; à droite, son logarithme décroît selon une droite de pente moins k"><defs>' + fl('o1a', '#fff') + fl('o1t', O) + fl('o1c', V) + fl('o1f', J) + '</defs>' +
      '<g stroke="#8b9094" stroke-width="1">' + g + '</g><g stroke="#fff" stroke-width="2">' + axes + '</g>' +
      '<g fill="#fff" font-size="22"><text x="' + (G.x1 + 26) + '" y="' + (Y0 + 36) + '" text-anchor="end">temps (s)</text><text x="' + (D.x1 + 26) + '" y="' + (Y0 + 36) + '" text-anchor="end">temps (s)</text></g>' +
      '<g fill="#fff" font-size="29" font-family="' + S + '"><text x="' + G.x0 + '" y="26" text-anchor="middle">[A]</text><text x="' + D.x0 + '" y="26" text-anchor="middle">ln([A])</text><text x="' + (G.x0 - 14) + '" y="' + (gy(0) + 9) + '" text-anchor="end">[A]<tspan font-size="19" dy="6">0</tspan></text>' +
      '<text data-e="l0" x="' + (D.x0 - 14) + '" y="' + (dy(0) + 9) + '" text-anchor="end">ln([A]<tspan font-size="19" dy="6">0</tspan><tspan dy="-6">)</tspan></text></g>' +
      '<path data-e="aire" d="M' + xa + ' ' + ya + 'V' + yb + 'H' + xb + 'Z" fill="#6FC1FF"/><path data-e="courbe" d="' + d + '" pathLength="1" fill="none" stroke="' + M + '" stroke-width="4" stroke-linecap="round"/><path data-e="droite" fill="none" stroke="' + J + '" stroke-width="4" stroke-linecap="round"/>' +
      '<g data-e="ln"><path d="M' + (G.x1 + 34) + ' 300Q' + (G.x1 + 80) + ' 262 ' + (G.x1 + 126) + ' 296" fill="none" stroke="' + J + '" stroke-width="3.4" marker-end="url(#o1f' + n + ')"/><text x="' + (G.x1 + 80) + '" y="262" fill="' + J + '" font-size="38" text-anchor="middle" font-family="' + S + '">ln</text></g>' + pts +
      '<path data-e="vc" fill="none" stroke="' + V + '" stroke-width="4"/><path data-e="vt" fill="none" stroke="' + O + '" stroke-width="4"/>' +
      '<g font-size="21" font-weight="700" paint-order="stroke" stroke="#2b2f32" stroke-width="6" stroke-linejoin="round"><text data-e="tc" x="' + (xa - 12) + '" y="' + ((ya + yb) / 2 + 7) + '" text-anchor="end" fill="' + V + '">Δ ln([A])</text><text data-e="tt" x="' + ((xa + xb) / 2) + '" y="' + (yb + 28) + '" text-anchor="middle" fill="' + O + '">Δt</text></g>' +
      '<g data-e="fin"><rect x="' + (D.x0 + 14) + '" y="' + (Y0 - 98) + '" width="284" height="82" rx="13" fill="#1d2124" fill-opacity=".92" stroke="' + J + '" stroke-width="2.5"/><text x="' + (D.x0 + 32) + '" y="' + (Y0 - 49) + '" font-size="25" fill="#fff">pente =</text><g font-size="21" text-anchor="middle"><text x="' + (D.x0 + 165) + '" y="' + (Y0 - 64) + '" fill="' + V + '">Δ ln([A])</text><path d="M' + (D.x0 + 122) + ' ' + (Y0 - 57) + 'h86" stroke="#fff" stroke-width="2"/><text x="' + (D.x0 + 165) + '" y="' + (Y0 - 32) + '" fill="' + O + '">Δt</text></g></g>' +
      '<g data-e="k"><text x="' + (D.x0 + 214) + '" y="' + (Y0 - 49) + '" font-size="27" font-weight="700" fill="' + J + '">= −<tspan font-style="italic" font-family="' + S + '">k</tspan></text></g></svg>';
    var E = {}, P = [], Q = []; Array.prototype.forEach.call(el.querySelectorAll('[data-e]'), function (x) { E[x.dataset.e] = x; }); Array.prototype.forEach.call(el.querySelectorAll('[data-p]'), function (x) { P.push(x); }); Array.prototype.forEach.call(el.querySelectorAll('[data-q]'), function (x) { Q.push(x); });
    var at = function (e, o) { for (var q in o) { E[e].setAttribute(q, o[q]); } }, op = function (e, v) { at(e, { opacity: v }); };
    var seg = function (e, a, b, c2, d2, u, id) { at(e, { d: 'M' + a + ' ' + b + 'L' + (a + (c2 - a) * u) + ' ' + (b + (d2 - b) * u), 'marker-end': u > 0.2 ? 'url(#' + id + n + ')' : 'none' }); op(e, u > 0 ? 1 : 0); };
    return function (T) {
      var a = Math.min(1, T), b = Math.max(0, Math.min(1, T - 1)), c = Math.max(0, T - 2), u = doux(a), j;
      at('courbe', { 'stroke-dasharray': u >= 1 ? 'none' : u + ' 2' }); op('courbe', u > 0 ? 1 : 0);
      for (j = 0; j < NP; j++) {
        var t = j / (NP - 1), r = 6.5 * ps(u * 1.12, t, t + 0.1); P[j].setAttribute('r', r);
        var v = ps(b, 0.06 + 0.055 * j, 0.34 + 0.055 * j), x = gx(t) + (dx(t) - gx(t)) * v, y = gy(t) + (dy(t) - gy(t)) * v - 90 * Math.sin(Math.PI * v) * (0.4 + 0.6 * t);
        Q[j].setAttribute('cx', x); Q[j].setAttribute('cy', Math.max(30, y)); Q[j].setAttribute('r', v > 0 ? 6.5 + 2.5 * Math.sin(Math.PI * v) : 0);
      }
      u = ps(b, 0, 0.1); op('ln', u); op('l0', ps(b, 0.3, 0.42)); u = ps(b, 0.8, 1); at('droite', { d: 'M' + dx(0) + ' ' + dy(0) + 'L' + dx(u) + ' ' + dy(u) }); op('droite', u > 0 ? 1 : 0);
      seg('vt', xa, yb, xb, yb, ps(c, 0, 0.2), 'o1t'); op('tt', ps(c, 0.12, 0.24)); seg('vc', xa, ya, xa, yb, ps(c, 0.24, 0.44), 'o1c'); op('tc', ps(c, 0.36, 0.48)); op('aire', 0.75 * ps(c, 0.44, 0.58)); u = ps(c, 0.58, 0.74); op('fin', u); at('fin', { transform: 'translate(0 ' + 14 * (1 - u) + ')' });
      u = ps(c, 0.8, 1); op('k', u); var z = 1 + 0.35 * Math.sin(Math.PI * part(c, 0.8, 1)), kx = D.x0 + 236, ky = Y0 - 56; at('k', { transform: 'translate(' + kx + ' ' + ky + ') scale(' + z + ') translate(' + -kx + ' ' + -ky + ')' });
    };
  }
  grapheAnime('.o1g', dessiner, [2000, 5200, 3600]);
})();
