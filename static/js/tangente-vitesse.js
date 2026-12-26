/* Lire une vitesse volumique sur une courbe (shortcode tangente-vitesse).
   Tout le dessin dépend d'un seul nombre T : 0→1 la courbe, 1→2 la tangente, 2→3 le calcul.
   Avancer ou reculer dans la présentation fait simplement glisser T. */
(function () {
  'use strict';
  /* courbe d'apparition : date (s), concentration (×10⁻² mol/L), pente ; la disparition est 2,7 moins cette courbe */
  var PTS = [[0, 0, 0.02], [30, 0.6, 0.02], [120, 1.95, 0.01], [180, 2.4, 0.005], [300, 2.7, 0]];
  /* tri : triangle sur la tangente (t1, c1, t2, c2) ; loin : où part la sécante ; lt, lc : étiquettes des côtés (t, c) */
  var CAS = {
    'apparition-120': { tri: [45, 1.2, 90, 1.65], loin: 150, dt: '45', dc: '0,45', res: ['1,0', '-4'], lt: [77, 1.07], lc: [93, 1.38] },
    'apparition-180': { tri: [60, 1.8, 120, 2.1], loin: 110, dt: '60', dc: '0,30', res: ['5,0', '-5'], lt: [76, 1.67], lc: [123, 1.83] },
    'apparition-0': { tri: [60, 1.2, 90, 1.8], loin: 165, dt: '30', dc: '0,60', res: ['2,0', '-4'], lt: [77, 1.07], lc: [93, 1.4] },
    'disparition-30': { tri: [75, 1.2, 105, 0.6], loin: 150, dt: '30', dc: '−0,60', res: ['2,0', '-4'], lt: [90, 0.47], lc: [72, 0.87] }
  };
  var X0 = 92, X1 = 846, Y0 = 572, Y1 = 78, CMAX = 2.7;
  var C = { axe: '#fff', grille: '#8b9094', monte: '#F59AC4', descend: '#4DA3FF', tan: '#FF968D', date: '#FFF056', dt: '#FFB43F', dc: '#86E565', aire: '#6FC1FF' };
  var X = function (t) { return X0 + (X1 - X0) * t / 300; }, Y = function (c) { return Y0 - (Y0 - Y1) * c / CMAX; };
  var born = function (x) { return Math.max(0, Math.min(1, x)); };
  var part = function (p, a, b) { return born((p - a) / (b - a)); };                       /* avancement entre a et b */
  var doux = function (x) { return x * x * (3 - 2 * x); };
  var ps = function (p, a, b) { return doux(part(p, a, b)); };
  function apparu(t) {
    for (var i = 0; i < PTS.length - 1; i++) {
      var a = PTS[i], b = PTS[i + 1];
      if (t <= b[0]) { var h = b[0] - a[0], u = (t - a[0]) / h, v = 1 - u; return v * v * (1 + 2 * u) * a[1] + u * v * v * h * a[2] + u * u * (3 - 2 * u) * b[1] - u * u * v * h * b[2]; }
    }
    return CMAX;
  }
  var exp = function (n) { return '<tspan dy="-.42em" font-size=".68em">' + n.replace('-', '−') + '</tspan><tspan dy=".29em">&#8203;</tspan>'; };
  var MOL = '&#8239;mol·L' + exp('-1');

  function dessiner(el, n) {
    var bas = el.dataset.sens === 'disparition', t0 = +el.dataset.t, k = CAS[el.dataset.sens + '-' + t0]; if (!k) { return null; }
    var conc = function (t) { return bas ? CMAX - apparu(t) : apparu(t); }, pente = (k.tri[3] - k.tri[1]) / (k.tri[2] - k.tri[0]), c0 = conc(t0);
    var i, g = '', d = 'M' + X(0) + ' ' + Y(conc(0));
    for (i = 0; i <= 20; i++) { g += '<path d="M' + X(i * 15) + ' ' + Y0 + 'V' + Y1 + '" opacity="' + (i % 2 ? 0.45 : 0.85) + '"/>'; }
    for (i = 0; i <= 18; i++) { g += '<path d="M' + X0 + ' ' + Y(i * 0.15) + 'H' + X1 + '" opacity="' + (i % 2 ? 0.45 : 0.85) + '"/>'; }
    var num = '';
    for (i = 0; i <= 10; i++) { num += '<text x="' + X(i * 30) + '" y="' + (Y0 + 27) + '" text-anchor="middle">' + i * 30 + '</text>'; }
    for (i = 0; i <= 9; i++) { num += '<text x="' + (X0 - 16) + '" y="' + (Y(i * 0.3) + 6) + '" text-anchor="end">' + (i * 0.3).toFixed(1).replace('.', ',') + '</text>'; }
    for (i = 0; i < PTS.length - 1; i++) {                                                 /* mêmes arcs, en courbes de Bézier exactes */
      var a = PTS[i], b = PTS[i + 1], h = (b[0] - a[0]) / 3, s = function (c) { return Y(bas ? CMAX - c : c); };
      d += 'C' + X(a[0] + h) + ' ' + s(a[1] + h * a[2]) + ' ' + X(b[0] - h) + ' ' + s(b[1] - h * b[2]) + ' ' + X(b[0]) + ' ' + s(b[1]);
    }
    /* panneau du calcul */
    var px = bas ? 414 : 556, py = bas ? 122 : 306, pl = bas ? 430 : 400, fx = px + (bas ? 158 : 138), fl = bas ? 254 : 236, nx = fx + (bas ? 77 : 70), dx = fx + fl / 2;
    var t = k.tri, coin = bas ? [t[0], t[3]] : [t[2], t[1]];
    var halo = ' paint-order="stroke" stroke="#2b2f32" stroke-width="6" stroke-linejoin="round"';
    var fleche = function (id, c) { return '<marker id="' + id + n + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="' + c + '"/></marker>'; };
    el.innerHTML = '<svg viewBox="0 0 960 620" role="img" aria-label="Concentration en fonction du temps, tangente à t = ' + t0 + ' s et calcul de la vitesse volumique de ' + el.dataset.sens + '">' +
      '<defs><clipPath id="tgv' + n + '"><rect x="' + X0 + '" y="' + Y1 + '" width="' + (X1 - X0) + '" height="' + (Y0 - Y1) + '"/></clipPath>' + fleche('fa', C.axe) + fleche('ft', C.dt) + fleche('fc', C.dc) + '</defs>' +
      '<g stroke="' + C.grille + '" stroke-width="1" fill="none">' + g + '</g>' +
      '<g stroke="' + C.axe + '" stroke-width="1.8"><path d="M' + (X0 - 8) + ' ' + Y0 + 'H' + (X1 + 34) + '" marker-end="url(#fa' + n + ')"/><path d="M' + X0 + ' ' + (Y0 + 8) + 'V' + (Y1 - 26) + '" marker-end="url(#fa' + n + ')"/></g>' +
      '<g fill="#e9ecee" font-size="18">' + num + '</g>' +
      '<g fill="#fff" font-size="20"><text x="' + X0 + '" y="16" text-anchor="middle">concentration</text><text x="' + X0 + '" y="42" text-anchor="middle">(×10' + exp('-2') + MOL + ')</text><text x="' + (X1 + 44) + '" y="' + (Y0 - 2) + '">temps</text><text x="' + (X1 + 44) + '" y="' + (Y0 + 21) + '">(s)</text></g>' +
      '<path data-e="aire" d="M' + X(t[0]) + ' ' + Y(t[1]) + 'L' + X(coin[0]) + ' ' + Y(coin[1]) + 'L' + X(t[2]) + ' ' + Y(t[3]) + 'Z" fill="' + C.aire + '"/>' +
      '<path data-e="courbe" d="' + d + '" pathLength="1" fill="none" stroke="' + (bas ? C.descend : C.monte) + '" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle data-e="crayon" r="6" fill="#fff"/>' +
      (t0 ? '<path data-e="date" fill="none" stroke="' + C.date + '" stroke-width="3" stroke-dasharray="7 5"/>' : '') +
      '<rect data-e="rond" x="' + (X(t0) - (t0 ? 25 : 14)) + '" y="' + (Y0 + 8) + '" width="' + (t0 ? 50 : 28) + '" height="26" rx="13" fill="none" stroke="' + C.date + '" stroke-width="2.4"/>' +
      '<g clip-path="url(#tgv' + n + ')"><path data-e="droite" fill="none" stroke="' + C.tan + '" stroke-width="3"/></g>' +
      '<circle data-e="N" r="6.5" fill="#fff" stroke="' + C.tan + '" stroke-width="2.5"/><circle data-e="onde" fill="none" stroke="' + C.date + '" stroke-width="2.5"/><circle data-e="M" cx="' + X(t0) + '" cy="' + Y(c0) + '" fill="' + C.date + '"/>' +
      '<path data-e="ct" fill="none" stroke="' + C.dt + '" stroke-width="4"/><path data-e="cc" fill="none" stroke="' + C.dc + '" stroke-width="4"/>' +
      '<text data-e="lt" x="' + X(k.lt[0]) + '" y="' + (Y(k.lt[1]) + 7) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + C.dt + '"' + halo + '>' + k.dt + '&#8239;s</text>' +
      '<text data-e="lc" x="' + X(k.lc[0]) + '" y="' + (Y(k.lc[1]) + 7) + '" text-anchor="' + (bas ? 'end' : 'start') + '" font-size="22" font-weight="700" fill="' + C.dc + '"' + halo + '>' + k.dc + '</text>' +
      '<g data-e="panneau" font-size="25" fill="#fff"><rect x="' + px + '" y="' + py + '" width="' + pl + '" height="172" rx="16" fill="#1d2124" fill-opacity=".9" stroke="#fff" stroke-opacity=".22"/>' +
      '<text x="' + (px + 16) + '" y="' + (py + 66) + '"><tspan font-style="italic">v</tspan><tspan font-style="italic" dy=".28em" font-size=".7em">' + (bas ? 'd' : 'a') + '</tspan><tspan dy="-.2em">(' + t0 + ')</tspan></text>' +
      '<text x="' + (fx - (bas ? 40 : 12)) + '" y="' + (py + 66) + '" text-anchor="end">=</text>' + (bas ? '<text x="' + (fx - 22) + '" y="' + (py + 66) + '" text-anchor="middle" font-weight="700" fill="' + C.aire + '">−</text>' : '') +
      '<path data-e="barre" fill="none" stroke="#fff" stroke-width="2"/></g>' +
      (bas ? '<text data-e="par" x="' + (nx - 65) + '" y="' + (py + 44) + '" text-anchor="end" font-size="25" fill="' + C.dc + '">(</text>' : '') +
      '<text data-e="unite" x="' + nx + '" y="' + (py + 44) + '" font-size="25" fill="' + C.dc + '">×10' + exp('-2') + MOL + (bas ? ')' : '') + '</text>' +
      '<text data-e="vt" font-size="25" text-anchor="middle" fill="' + C.dt + '">' + k.dt + '&#8239;s</text><text data-e="vc" font-size="25" text-anchor="end" fill="' + C.dc + '">' + k.dc + '</text>' +
      '<g data-e="res" font-size="25" fill="#fff"><text x="' + (fx - 12) + '" y="' + (py + 144) + '" text-anchor="end">=</text><text x="' + (fx + 2) + '" y="' + (py + 144) + '" font-weight="700">' + k.res[0] + '×10' + exp(k.res[1]) + MOL + '·s' + exp('-1') + '</text></g></svg>';

    var E = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-e]'), function (x) { E[x.dataset.e] = x; });
    var at = function (e, o) { if (E[e]) { for (var q in o) { E[e].setAttribute(q, o[q]); } } }, op = function (e, v) { at(e, { opacity: v }); };
    var trait = function (e, a, b, u, id) { at(e, { d: 'M' + X(a[0]) + ' ' + Y(a[1]) + 'L' + X(a[0] + (b[0] - a[0]) * u) + ' ' + Y(a[1] + (b[1] - a[1]) * u), 'marker-end': u > 0.15 ? 'url(#' + id + n + ')' : 'none' }); op(e, u > 0 ? 1 : 0); };
    var vol = function (e, u, x1, y1, x2, y2) { at(e, { x: x1 + (x2 - x1) * u, y: y1 + (y2 - y1) * u - 46 * Math.sin(Math.PI * u) }); };

    return function (T) {
      var a = doux(born(T)), b = born(T - 1), c = born(T - 2), u, tt;
      at('courbe', { 'stroke-dasharray': a >= 1 ? 'none' : a + ' 2' }); tt = 300 * a; op('courbe', a > 0 ? 1 : 0);
      if (a > 0 && a < 1) { var pt = E.courbe.getPointAtLength(E.courbe.getTotalLength() * a); at('crayon', { cx: pt.x, cy: pt.y }); } op('crayon', a > 0 && a < 1 ? 1 : 0);
      /* la date et la tangente */
      op('rond', ps(b, 0, 0.08)); u = ps(b, 0.06, 0.26);
      at('date', { d: 'M' + X(t0) + ' ' + Y0 + 'V' + (Y0 + (Y(c0) - Y0) * u) }); op('date', u > 0 ? 1 : 0);
      u = ps(b, 0.24, 0.32); at('M', { r: 7 * u }); u = part(b, 0.26, 0.42); at('onde', { cx: X(t0), cy: Y(c0), r: 7 + 26 * u }); op('onde', u > 0 && u < 1 ? 1 - u : 0);
      u = ps(b, 0.44, 0.94); tt = t0 + k.loin * (1 - u); var m = tt - t0 < 0.5 ? pente : (conc(tt) - c0) / (tt - t0), v = ps(b, 0.32, 0.44);
      var ta = t0 - t0 * v, tb = tt + (300 - tt) * v; if (v === 0) { ta = tb = t0; }
      at('droite', { d: 'M' + X(ta) + ' ' + Y(c0 + m * (ta - t0)) + 'L' + X(tb) + ' ' + Y(c0 + m * (tb - t0)), 'stroke-dasharray': b < 0.94 ? '10 6' : 'none', 'stroke-width': 3 + 2.5 * Math.sin(Math.PI * part(b, 0.92, 1)) }); op('droite', v > 0 ? 1 : 0);
      at('N', { cx: X(tt), cy: Y(conc(tt)) }); op('N', Math.min(ps(b, 0.3, 0.38), 1 - ps(b, 0.9, 0.96)));
      /* le triangle, puis ses deux valeurs dans la fraction */
      if (bas) { trait('cc', [t[0], t[1]], coin, ps(c, 0, 0.13), 'fc'); trait('ct', coin, [t[2], t[3]], ps(c, 0.17, 0.3), 'ft'); } else { trait('ct', [t[0], t[1]], coin, ps(c, 0, 0.13), 'ft'); trait('cc', coin, [t[2], t[3]], ps(c, 0.17, 0.3), 'fc'); }
      op(bas ? 'lc' : 'lt', ps(c, 0.08, 0.15)); op(bas ? 'lt' : 'lc', ps(c, 0.25, 0.32)); op('aire', 0.8 * ps(c, 0.28, 0.38));
      op('panneau', ps(c, 0.38, 0.46)); u = ps(c, 0.4, 0.5); at('barre', { d: 'M' + fx + ' ' + (py + 58) + 'h' + fl * u });
      u = ps(c, 0.46, 0.62); vol('vc', u, X(k.lc[0]) + (bas ? 0 : 46), Y(k.lc[1]) + 7, nx, py + 44); op('vc', u > 0 ? 1 : 0); op('unite', ps(c, 0.6, 0.67)); op('par', ps(c, 0.6, 0.67));
      u = ps(c, 0.66, 0.8); vol('vt', u, X(k.lt[0]), Y(k.lt[1]) + 7, dx, py + 88); op('vt', u > 0 ? 1 : 0);
      u = ps(c, 0.88, 1); op('res', u); at('res', { transform: 'translate(0 ' + 12 * (1 - u) + ')' });
    };
  }

  function pret() {
    if (!window.Reveal || !Reveal.isReady || !Reveal.isReady()) { setTimeout(pret, 120); return; }
    var calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, papier = /print-pdf/.test(location.search);
    var L = Array.prototype.map.call(document.querySelectorAll('.tgv'), function (el, n) { return { s: el.closest('section'), f: dessiner(el, n), T: 0, but: 0, id: 0 }; }).filter(function (o) { return o.f; });
    var DUREE = [1500, 3400, 5200], RETOUR = 450;                                           /* ms par étape, à l'aller et au retour */
    function aller(o, but, saut) {
      o.but = but; cancelAnimationFrame(o.id);
      if (saut || calme) { o.T = but; o.f(o.T); return; }
      var av = performance.now();
      (function pas(t) {
        var dt = Math.min(60, Math.max(0, t - av)); av = t;
        if (o.T < o.but) { o.T = Math.min(o.but, o.T + dt / DUREE[Math.min(2, Math.floor(o.T + 1e-9))]); } else { o.T = Math.max(o.but, o.T - dt / RETOUR); }
        o.f(o.T); if (o.T !== o.but) { o.id = requestAnimationFrame(pas); }
      })(av);
    }
    var vus = function (o) { return 1 + o.s.querySelectorAll('.tgv-f.visible').length; };
    function entree(attente) {
      var ici = Reveal.getCurrentSlide();
      L.forEach(function (o) {
        if (o.s !== ici) { cancelAnimationFrame(o.id); return; }
        var v = vus(o); if (v > 1) { aller(o, v, true); return; }
        aller(o, 0, true); clearTimeout(o.att); o.att = setTimeout(function () { if (Reveal.getCurrentSlide() === o.s && o.T === 0) { aller(o, vus(o)); } }, attente);
      });
    }
    L.forEach(function (o) { o.f(papier ? 3 : 0); });
    if (papier) { return; }
    Reveal.on('slidechanged', function () { entree(450); }); entree(300);
    function clic() {
      var s = Reveal.getCurrentSlide(); L.forEach(function (o) {
        if (o.s !== s) { return; }
        var v = vus(o); if (v > o.but && o.T < o.but) { aller(o, o.but, true); }              /* clic pressé : l'étape en cours se termine d'un coup */
        aller(o, v);
      });
    }
    Reveal.on('fragmentshown', clic); Reveal.on('fragmenthidden', clic);
  }
  pret();
})();
