/*
 * Présentation « Avancement » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "avancement" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   pas      2 ● + 3 ■ → 1 ▲ + 2 ◆, une réaction à la fois ; deux mélanges de départ (data-n="9,9" ou "6,9")
 *   iode     I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻ : couleur du mélange, quantités et graphe en fonction de x ; quatre situations (data-sit="0" à "3")
 *   outil    coefficients et quantités au choix : tableau d'avancement et graphe
 */
(function () {
  'use strict';
  var SonW = window.SonW, ROUGE = '#ff7a66', BLEU = '#62baff', JAUNE = '#ffd84d', VERT = '#9be86a', ORANGE = '#ffab40', ROSE = '#ff9ed2';
  function $(s, r) { return r.querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); }
  function nb(v, d) { return SonW.fmt(v, d === undefined ? 1 : d).replace('-', '−'); }
  function lit(v) { return String(Math.round(v * 1e6) / 1e6).replace('.', ',').replace('-', '−'); }   // sans zéro inutile
  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.t || 19) + '" fill="' + (o.c || 'var(--txt)') + '" text-anchor="' + (o.a || 'middle') + '" font-weight="800"' + (o.i ? ' font-style="italic"' : '') + '>' + s + '</text>';
  }
  /* axes fléchés, étiquettes au bout des flèches */
  function axes(x, y, w, h, nx, ny) {
    var e = x + w, t = y - h;
    return '<path d="M' + x + ' ' + (t + 10) + 'V' + y + 'H' + (e - 10) + '" fill="none" stroke="var(--txt)" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 8) + ' ' + (t + 14) + 'L' + x + ' ' + t + 'L' + (x + 8) + ' ' + (t + 14) + 'ZM' + (e - 14) + ' ' + (y - 8) + 'L' + e + ' ' + y + 'L' + (e - 14) + ' ' + (y + 8) + 'Z" fill="var(--txt)" stroke="var(--txt)" stroke-width="2" stroke-linejoin="round"/>' +
      txt(x + 16, t + 14, ny, { t: 21, a: 'start' }) + txt(e, y - 15, nx, { t: 21, a: 'end' });
  }
  function forme(k, x, y, r) {
    if (k === 0) return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + ROUGE + '"/>';
    if (k === 1) return '<rect x="' + (x - r * .92) + '" y="' + (y - r * .92) + '" width="' + r * 1.84 + '" height="' + r * 1.84 + '" rx="3" fill="' + BLEU + '"/>';
    if (k === 2) return '<path d="M' + x + ' ' + (y - r) + 'L' + (x + r * 1.1) + ' ' + (y + r * .9) + 'H' + (x - r * 1.1) + 'Z" fill="' + JAUNE + '" stroke="' + JAUNE + '" stroke-width="3" stroke-linejoin="round"/>';
    return '<path d="M' + x + ' ' + (y - r * 1.15) + 'L' + (x + r * 1.05) + ' ' + y + 'L' + x + ' ' + (y + r * 1.15) + 'L' + (x - r * 1.05) + ' ' + y + 'Z" fill="' + VERT + '" stroke="' + VERT + '" stroke-width="2" stroke-linejoin="round"/>';
  }

  /* ------------------------------------------------------------------ pas à pas */
  SonW.def('pas', {
    build: function (el) {
      var DEP = [[9, 9, 2, 1], [6, 9, 2, 1]], C = [-2, -3, 1, 2], cas = el.dataset.n === '6,9' ? 1 : 0, n, fois, occupe = 0;
      el.innerHTML = '<div class="w-pas"><svg viewBox="0 0 1060 250"></svg><div class="w-rang"><button type="button" class="w-go" data-go>La réaction a lieu une fois</button><button type="button" class="w-ann" data-raz>Recommencer</button><span class="w-seg"><button type="button" data-c="0">9 ● et 9 ■</button><button type="button" data-c="1">6 ● et 9 ■</button></span></div><p class="w-bilan"></p></div>';
      var svg = $('svg', el), go = $('[data-go]', el), dit = $('.w-bilan', el);
      function dessin(part, neuf) {
        var b = '';
        [[0, 16, 'réactifs', 580], [2, 626, 'produits', 434]].forEach(function (g) {
          b += '<rect x="' + g[1] + '" y="34" width="' + g[3] + '" height="206" rx="26" fill="var(--fond2)"/>' + txt(g[1] + 26, 24, g[2], { a: 'start', t: 22, c: 'var(--acc)' });
          [0, 1].forEach(function (j) {
            var k = g[0] + j, y = 88 + 96 * j, i, v = n[k];
            for (i = 0; i < v; i++) {
              var cl = part && k < 2 && i >= v + C[k] ? 'w-part' : (neuf && k > 1 && i >= v - C[k] ? 'w-neuf' : '');
              b += '<g class="' + cl + '" style="transform-origin:' + (g[1] + 42 + 51 * i) + 'px ' + y + 'px">' + forme(k, g[1] + 42 + 51 * i, y, 19) + '</g>';
            }
            b += txt(g[1] + g[3] - 28, y + 13, v, { t: 38, c: [ROUGE, BLEU, JAUNE, VERT][k] });
          });
        });
        svg.innerHTML = b;
      }
      function maj() {
        var fin = n[0] < 2 || n[1] < 3, x = 'x = ' + fois;
        go.disabled = fin; go.style.opacity = fin ? .35 : 1;
        $$('[data-c]', el).forEach(function (p) { p.classList.toggle('on', +p.dataset.c === cas); });
        dit.innerHTML = !fois ? 'État initial' : (!fin ? 'La réaction a eu lieu <b>' + fois + ' fois</b>.' :
          'La réaction a eu lieu <b>' + fois + ' fois</b>, et ne peut plus avoir lieu&nbsp;: ' + (n[0] ? 'il n\u2019y a plus de <b style="color:' + BLEU + '">■</b>.' : 'les deux réactifs sont épuisés.'));
      }
      function raz() { clearTimeout(occupe); occupe = 0; n = DEP[cas].slice(); fois = 0; dessin(); maj(); }
      el.addEventListener('click', function (e) {
        var p = e.target.closest('button'); if (!p) return; p.blur();
        if (p.dataset.c) { cas = +p.dataset.c; raz(); }
        if (p.hasAttribute('data-raz')) raz();
        if (p.hasAttribute('data-go') && !occupe && n[0] >= 2 && n[1] >= 3) {
          dessin(true);
          occupe = setTimeout(function () { occupe = 0; n = n.map(function (v, k) { return v + C[k]; }); fois++; dessin(false, true); maj(); }, 520);
        }
      });
      raz();
    }
  });

  /* ------------------------------------------------------------------ diiode et thiosulfate */
  SonW.def('iode', {
    build: function (el, inst) {
      var SIT = [[4, 5, 0, 0], [2, 5, 0, 0], [2.5, 5, 0, 0], [2.5, 5, 0, 2]], C = [-1, -2, 2, 1], COL = [ORANGE, BLEU, VERT, ROSE],
        NOM = ['I₂', 'S₂O₃²⁻', 'I⁻', 'S₄O₆²⁻'], sit = +(el.dataset.sit || 0), x = 0, marche = false;
      el.innerHTML = '<div class="w-iode"><svg viewBox="0 0 1060 430"></svg><div class="w-rang"><button type="button" class="w-go" data-go></button><label><span class="w-et"><i>x</i> = <b class="vx"></b> mmol</span><input type="range" min="0" max="100" step="1" value="0" aria-label="Avancement"></label><span class="w-seg"><em>situation</em>' +
        SIT.map(function (_, i) { return '<button type="button" data-s="' + i + '">' + (i + 1) + '</button>'; }).join('') + '</span></div></div>';
      var svg = $('svg', el), cur = $('input', el), go = $('[data-go]', el);
      function xm() { return Math.min(SIT[sit][0], SIT[sit][1] / 2); }
      function q(k, v) { return Math.max(0, SIT[sit][k] + C[k] * v); }
      function teinte(u) {   // u : quantité de diiode, de 0 à 4 mmol
        var P = [[0, 226, 243, 250], [.25, 250, 226, 130], [1, 242, 170, 50], [2, 205, 100, 24], [4, 120, 44, 16]], i = 0; while (i < 3 && u > P[i + 1][0]) i++;
        var f = Math.min(1, (u - P[i][0]) / (P[i + 1][0] - P[i][0])); return 'rgb(' + [1, 2, 3].map(function (j) { return Math.round(P[i][j] + f * (P[i + 1][j] - P[i][j])); }).join(',') + ')';
      }
      function dessin() {
        var m = xm(), fin = x >= m - 1e-9, b = '', k, i, X = function (v) { return 610 + 125 * v; }, Y = function (v) { return 376 - 56 * v; };
        /* bécher */
        b += '<path d="M26 196H186V354Q186 366 174 366H38Q26 366 26 354Z" fill="' + teinte(q(0, x)) + '"/><path d="M14 120Q26 122 26 136V354Q26 366 38 366H174Q186 366 186 354V130" fill="none" stroke="#dff1fa" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
        b += txt(106, 404, q(0, x) > 1e-9 ? 'solution colorée' : 'solution incolore', { t: 20, c: 'var(--mut)' });
        /* barres */
        for (k = 0; k < 4; k++) {
          var xb = 238 + 76 * k, v = q(k, x), h = 56 * v;
          b += '<rect x="' + xb + '" y="' + (376 - 56 * SIT[sit][k]) + '" width="56" height="' + 56 * SIT[sit][k] + '" rx="6" fill="' + COL[k] + '" fill-opacity=".18"/><rect x="' + xb + '" y="' + (376 - h) + '" width="56" height="' + h + '" rx="6" fill="' + COL[k] + '"/>' +
            txt(xb + 28, 366 - Math.max(h, 56 * SIT[sit][k]), nb(v), { t: 21, c: COL[k] }) + txt(xb + 28, 404, NOM[k], { t: 19 });
        }
        b += '<path d="M228 376H532" stroke="var(--txt)" stroke-width="4" stroke-linecap="round"/>';
        /* graphe */
        for (i = 1; i <= 5; i++) b += '<path d="M610 ' + Y(i) + 'H' + X(3.1) + '" stroke="var(--txt)" stroke-opacity=".13" stroke-width="2"/>' + txt(598, Y(i) + 6, i, { t: 17, a: 'end', c: 'var(--mut)' });
        for (i = 0; i <= 3; i++) b += txt(X(i), 400, i, { t: 17, c: 'var(--mut)' });
        for (k = 0; k < 4; k++) {
          b += '<path d="M' + X(0) + ' ' + Y(q(k, 0)) + 'L' + X(m) + ' ' + Y(q(k, m)) + '" stroke="' + COL[k] + '" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" stroke-opacity=".5"/>';
          if (x > 0) b += '<path d="M' + X(0) + ' ' + Y(q(k, 0)) + 'L' + X(x) + ' ' + Y(q(k, x)) + '" stroke="' + COL[k] + '" stroke-width="5" stroke-linecap="round"/>';
        }
        b += '<path d="M' + X(x) + ' ' + Y(5.3) + 'V' + Y(0) + '" stroke="var(--txt)" stroke-width="2.5"' + (fin ? ' stroke-dasharray="8 6"' : '') + '/>';
        b += axes(610, 376, 440, 346, '<tspan font-style="italic">x</tspan> (mmol)', '<tspan font-style="italic">n</tspan> (mmol)');
        for (k = 0; k < 4; k++) b += '<circle cx="' + X(x) + '" cy="' + Y(q(k, x)) + '" r="7.5" fill="' + COL[k] + '" stroke="var(--fond)" stroke-width="2.5"/>';
        if (fin) b += txt(X(x) + 12, Y(5.3) + 14, '<tspan font-style="italic">x</tspan><tspan font-size="15" dy="5">max</tspan><tspan dy="-5"> = ' + nb(m) + '</tspan>', { t: 21, a: 'start', c: 'var(--acc)' });
        svg.innerHTML = b;
        $('.vx', el).textContent = nb(x); cur.value = 100 * x / m; go.textContent = marche ? 'Pause' : (fin ? 'Revoir' : 'Lancer');
        $$('[data-s]', el).forEach(function (p) { p.classList.toggle('on', +p.dataset.s === sit); });
      }
      inst.s.tick = function (dt) { if (!marche) return; x = Math.min(xm(), x + .7 * dt); if (x >= xm()) marche = false; dessin(); };
      inst.s.stop = function () { marche = false; dessin(); };
      cur.addEventListener('input', function () { marche = false; x = xm() * cur.value / 100; dessin(); });
      cur.addEventListener('change', function () { cur.blur(); });
      el.addEventListener('click', function (e) {
        var p = e.target.closest('button'); if (!p) return; p.blur();
        if (p.dataset.s) { sit = +p.dataset.s; x = 0; marche = false; }
        if (p.hasAttribute('data-go')) { if (!marche && x >= xm() - 1e-9) x = 0; marche = !marche; }
        dessin();
      });
      dessin();
    },
    tick: function (el, inst, t, dt) { inst.s.tick(dt); },
    leave: function (el, inst) { inst.s.stop(); }
  });

  /* ------------------------------------------------------------------ outil de calcul */
  SonW.def('outil', {
    build: function (el) {
      var L = ['A', 'B', 'C', 'D'], COL = [ROUGE, BLEU, JAUNE, VERT], a = [2, 3, 1, 2], n = [9, 12, 5, 3];
      el.innerHTML = '<div class="w-outil"><table class="tav"><tr class="eq"><th colspan="2">Équation</th>' + L.map(function (l, k) {
        return '<th>' + (k ? '<i class="op">' + (k === 2 ? '⟶' : '+') + '</i>' : '') + '<select data-a="' + k + '" aria-label="Coefficient de ' + l + '">' + [1, 2, 3, 4, 5, 6].map(function (v) { return '<option' + (v === a[k] ? ' selected' : '') + '>' + v + '</option>'; }).join('') + '</select> <b style="color:' + COL[k] + '">' + l + '</b></th>';
      }).join('') + '</tr><tr><th>initial</th><th><i>x</i> = 0</th>' + L.map(function (l, k) { return '<td><input type="text" inputmode="decimal" data-n="' + k + '" value="' + n[k] + '" aria-label="Quantité initiale de ' + l + '"></td>'; }).join('') +
        '</tr><tr class="ec"><th>en cours</th><th><i>x</i></th><td></td><td></td><td></td><td></td></tr><tr class="fin"><th>final</th><th class="xm"></th><td></td><td></td><td></td><td></td></tr></table><svg viewBox="0 0 1060 340"></svg></div>';
      var svg = $('svg', el);
      function pas(m) { var p = Math.pow(10, Math.floor(Math.log(m) / Math.LN10)), r = m / p; return p * (r > 5 ? 2 : (r > 2 ? 1 : .5)); }
      function dessin() {
        var m = Math.min(n[0] / a[0], n[1] / a[1]), s = [-1, -1, 1, 1], f = n.map(function (v, k) { var r = v + s[k] * a[k] * m; return Math.abs(r) < 1e-9 ? 0 : r; }), b = '', i;
        $$('.ec td', el).forEach(function (c, k) { c.innerHTML = '<span class="nb">' + (n[k] || k < 2 ? lit(n[k]) + (k < 2 ? ' − ' : ' + ') : '') + (a[k] > 1 ? a[k] + '\u202F' : '') + '<i>x</i></span>'; });
        $('.xm', el).innerHTML = '<span class="nb"><i>x</i><sub>max</sub> = ' + lit(+m.toPrecision(3)) + '</span>';
        $$('.fin td', el).forEach(function (c, k) { c.textContent = lit(+f[k].toPrecision(3)); c.classList.toggle('nul', f[k] === 0 && k < 2); });
        var M = Math.max.apply(null, n.concat(f)) || 1, XM = m > 0 ? m * 1.12 : 1, X = function (v) { return 120 + 760 * v / XM; }, Y = function (v) { return 296 - 236 * v / M; }, px = pas(XM), py = pas(M);
        for (i = 1; i * py <= M * 1.001; i++) b += '<path d="M120 ' + Y(i * py) + 'H880" stroke="var(--txt)" stroke-opacity=".13" stroke-width="2"/>' + txt(108, Y(i * py) + 6, lit(i * py), { t: 17, a: 'end', c: 'var(--mut)' });
        for (i = 0; i * px <= XM * 1.001; i++) b += txt(X(i * px), 320, lit(i * px), { t: 17, c: 'var(--mut)' });
        if (m > 0) b += '<path d="M' + X(m) + ' 48V296" stroke="var(--txt)" stroke-width="2.5" stroke-dasharray="8 6"/>' + txt(X(m) + 12, 60, '<tspan font-style="italic">x</tspan><tspan font-size="15" dy="5">max</tspan>', { t: 21, a: 'start', c: 'var(--acc)' });
        b += axes(120, 296, 830, 272, '<tspan font-style="italic">x</tspan> (mol)', '<tspan font-style="italic">n</tspan> (mol)');
        var pris = [];
        for (i = 0; i < 4; i++) {
          b += '<path d="M' + X(0) + ' ' + Y(n[i]) + 'L' + X(m) + ' ' + Y(f[i]) + '" stroke="' + COL[i] + '" stroke-width="5" stroke-linecap="round"/><circle cx="' + X(m) + '" cy="' + Y(f[i]) + '" r="7" fill="' + COL[i] + '"/>';
          var yl = Y(f[i]) + (f[i] ? 7 : -8), d = pris.filter(function (p) { return Math.abs(p - yl) < 16; }).length; pris.push(yl); b += txt(X(m) + 18 + 24 * d, yl, L[i], { t: 22, a: 'start', c: COL[i] });
        }
        svg.innerHTML = b;
      }
      el.addEventListener('input', lire); el.addEventListener('change', function (e) { lire(e); e.target.blur(); });
      function lire(e) {
        var t = e.target; if (t.dataset.a) a[+t.dataset.a] = +t.value;
        if (t.dataset.n) { var v = parseFloat(t.value.replace(',', '.')); if (!(v >= 0) || v > 1e6) { t.classList.add('faux'); return; } t.classList.remove('faux'); n[+t.dataset.n] = v; }
        dessin();
      }
      dessin();
    }
  });
})();
