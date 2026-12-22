/*
 * Présentation « Spectrophotométrie » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "spectro" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   spectres   spectres d'absorption mesurés de sept solutions : clic sur un nom pour l'isoler, puis en ajouter ou en retirer ;
 *              la souris (ou le doigt) déplace un repère vertical
 *   loi        A en fonction de C : on règle la solution, la largeur de la cuve et la longueur d'onde, puis on relève les points
 */
(function () {
  'use strict';
  var SonW = window.SonW, fmt = SonW.fmt;
  function $(s, r) { return r.querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call(r.querySelectorAll(s)); }
  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.t || 19) + '" fill="' + (o.c || 'var(--txt)') + '" text-anchor="' + (o.a || 'middle') + '" font-weight="' + (o.w || 800) + '"' + (o.i ? ' font-style="italic"' : '') + '>' + s + '</text>';
  }
  /* axes fléchés : coin (x, y), longueurs w et h ; les étiquettes sont au bout des flèches */
  function axes(x, y, w, h, nx, ny) {
    var e = x + w, t = y - h;
    return '<path d="M' + x + ' ' + (t + 10) + 'V' + y + 'H' + (e - 10) + '" fill="none" stroke="var(--txt)" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 8) + ' ' + (t + 14) + 'L' + x + ' ' + t + 'L' + (x + 8) + ' ' + (t + 14) + 'ZM' + (e - 14) + ' ' + (y - 8) + 'L' + e + ' ' + y + 'L' + (e - 14) + ' ' + (y + 8) + 'Z" fill="var(--txt)" stroke="var(--txt)" stroke-width="2" stroke-linejoin="round"/>' +
      txt(x - 14, t + 16, ny, { t: 24, a: 'end', i: 1 }) + txt(e + 2, y - 15, nx, { t: 21, a: 'end' });
  }
  /* couleur d'une radiation */
  var RAD = [[380, .45, 0, .55], [420, .45, .1, .85], [440, .25, .15, .95], [465, .12, .35, .95], [490, .1, .75, .9], [510, .1, .8, .45], [535, .3, .82, .25], [560, .72, .88, .15], [580, 1, .87, .15], [605, 1, .58, .12], [640, .92, .22, .15], [700, .72, .08, .1], [780, .35, .02, .05]];
  function lam(l) {
    var i = 0; l = Math.min(779.9, Math.max(380, l)); while (l > RAD[i + 1][0]) i++;
    var a = RAD[i], b = RAD[i + 1], u = (l - a[0]) / (b[0] - a[0]);
    return 'rgb(' + [1, 2, 3].map(function (k) { return Math.round(255 * (a[k] + u * (b[k] - a[k]))); }).join(',') + ')';
  }
  /* spectres mesurés, en millièmes, de 380 à 900 nm tous les 4 nm */
  var SOL = [
    { nom: 'Tartrazine', max: 422, code: 'E102', trait: '#ffd84d', teinte: '#faff78',
      a: [424,423,413,399,395,401,414,427,436,443,447,446,440,430,417,398,375,347,317,286,255,225,195,165,135,107,79,58,42,30,21,16,13,10,9,9,8,8,8,8,8,6,6,6,6,6,5,6,6,6,6,5,3,2,2,3,3,4,5,5,5,5,6,6,6,6,5,5,5,4,5,5,6,6,6,6,6,6,6,6,7,7,6,6,5,5,5,5,5,4,4,3,3,2,2,2,2,2,3,3,4,4,3,3,2,2,2,2,2,2,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0] },
    { nom: 'Jaune orangé S', max: 476, code: 'E110', trait: '#ffa23a', teinte: '#ffd100',
      a: [258,247,239,246,255,263,270,278,289,300,312,327,346,370,398,430,465,503,538,572,603,633,655,671,676,669,657,642,629,612,586,550,505,443,370,291,217,155,107,73,52,40,30,22,18,16,16,14,13,11,9,9,10,12,11,10,9,9,10,11,11,11,10,9,7,7,6,6,7,6,5,5,4,4,4,4,4,4,4,2,2,1,2,2,2,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,2,3,4,5,5,6,7,7,8,7,7,8,9,10,12,12,13,14,15,15,15,17,19,21,23,24,27] },
    { nom: 'Rouge allura', max: 498, code: 'E129', trait: '#ff7a5c', teinte: '#ff8a7f',
      a: [218,215,204,180,158,148,147,152,156,160,166,171,175,181,191,207,230,260,293,327,361,394,427,461,495,530,562,588,605,616,623,622,614,603,589,571,547,517,482,440,392,337,283,233,187,146,112,88,69,54,43,33,23,17,15,13,12,12,11,11,11,11,11,12,12,11,11,11,10,10,10,10,11,11,11,11,11,11,11,12,13,12,11,10,10,9,9,9,9,8,7,7,7,7,7,7,6,6,6,6,5,6,5,5,4,3,2,2,2,2,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0] },
    { nom: 'Érythrosine', max: 520, code: 'E127', trait: '#ff6fb8', teinte: '#ffaed6',
      a: [9,5,4,7,9,11,13,16,19,23,25,27,30,34,38,44,49,55,62,71,82,97,117,142,170,197,223,246,267,293,328,377,440,512,577,614,602,538,436,322,220,141,88,55,36,26,21,17,15,12,9,8,9,9,9,8,7,6,7,7,6,5,4,3,3,3,3,4,4,4,3,4,4,3,3,2,3,3,2,2,2,1,2,1,1,2,2,1,1,1,0,1,1,0,0,1,1,0,0,0,0,0,0,0,0,1,1,2,2,2,3,3,3,3,4,4,4,4,5,5,7,7,7,7,7,10,10,10,10,10,11] },
    { nom: 'Carmin d’indigo', max: 606, code: 'E132', trait: '#a99bff', teinte: '#0092f2',
      a: [47,44,37,23,12,9,12,18,23,29,33,36,37,37,38,38,39,40,42,42,42,41,41,42,45,49,52,58,64,71,78,86,96,108,121,138,155,176,199,222,247,272,301,331,360,389,419,451,483,517,551,583,616,650,680,705,722,726,719,700,668,625,574,515,451,388,327,271,220,178,142,112,88,69,54,43,34,28,23,19,17,16,15,14,13,12,11,10,9,9,8,7,6,5,5,4,4,4,5,5,6,6,5,5,4,4,4,4,4,4,4,3,2,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0] },
    { nom: 'Bleu brillant', max: 628, code: 'E133', trait: '#5fbcff', teinte: '#00d5ff',
      a: [83,82,78,69,61,58,58,55,48,40,30,22,15,9,6,3,2,1,1,1,1,1,1,1,2,3,5,7,9,11,12,15,18,21,25,30,36,43,51,59,67,77,88,101,117,134,155,178,200,221,243,265,287,312,344,384,435,498,573,653,726,775,790,764,700,605,496,389,295,219,160,115,82,60,44,32,24,19,15,13,12,10,9,8,8,7,5,5,5,5,4,3,2,2,1,1,1,1,2,3,3,2,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0] },
    { nom: 'Sulfate de cuivre', max: 820, code: '', trait: '#fff8e8', teinte: '#d7f7fe',
      a: [0,0,0,0,0,0,0,0,0,0,1,3,4,6,8,9,10,11,11,10,8,9,10,11,12,13,13,14,14,14,15,16,18,19,20,21,23,25,25,26,28,31,33,35,37,40,44,48,52,56,59,64,71,77,82,87,94,102,112,123,133,145,157,170,185,200,217,235,254,272,292,312,331,351,373,395,419,445,471,497,524,551,579,607,635,662,689,714,736,757,777,796,817,836,853,869,884,898,914,929,939,952,962,971,981,992,1001,1008,1011,1013,1018,1018,1016,1013,1009,1007,1004,1003,999,991,984,981,974,963,956,950,941,934,926,919,916] }
  ];
  function absorb(s, l) { var u = Math.min(129.999, Math.max(0, (l - 380) / 4)), i = Math.floor(u); return (s.a[i] + (u - i) * (s.a[i + 1] - s.a[i])) / 1000; }

  /* ------------------------------------------------------------------ spectres */
  SonW.def('spectres', {
    build: function (el, o) {
      var X0 = 62, Y0 = 440, W = 730, H = 385, L0 = 380, L1 = 900, AM = 1.1;
      var X = function (l) { return X0 + W * (l - L0) / (L1 - L0); }, Y = function (a) { return Y0 - H * a / AM; };
      var vus = SOL.map(function () { return true; }), rep = null;
      var fixe = '', l;
      [.2, .4, .6, .8, 1].forEach(function (a) { fixe += '<path d="M' + X0 + ' ' + Y(a) + 'H' + (X0 + W) + '" stroke="var(--txt)" stroke-opacity=".13" stroke-width="2"/>' + txt(X0 - 11, Y(a) + 6, fmt(a, 1), { t: 17, a: 'end', c: 'var(--mut)' }); });
      for (l = 380; l < 750; l += 5) fixe += '<rect x="' + X(l).toFixed(1) + '" y="' + (Y0 + 3) + '" width="' + (W / 104 + .6).toFixed(1) + '" height="12" fill="' + lam(l + 2.5) + '"/>';
      fixe += txt(X(825), Y0 + 17, 'infrarouge', { t: 15, c: 'var(--mut)' });
      for (l = 400; l <= 800; l += 100) fixe += txt(X(l), Y0 + 38, l, { t: 17, c: 'var(--mut)' });
      el.innerHTML = '<div class="w-spectres"><svg viewBox="0 0 830 486" data-prevent-swipe><g>' + fixe + '</g><g class="mob"></g><g>' + axes(X0, Y0, W + 30, H + 24, '<tspan font-style="italic">λ</tspan> (nm)', 'A') + '</g></svg><div class="w-noms">' +
        SOL.map(function (s, i) {
          return '<button type="button" data-i="' + i + '" style="--k:' + s.trait + '"><svg viewBox="0 0 30 40"><path d="M4 11H26V33Q26 37 22 37H8Q4 37 4 33Z" fill="' + s.teinte + '"/><path d="M4 3V33Q4 37 8 37H22Q26 37 26 33V3" fill="none" stroke="#dff1fa" stroke-width="3" stroke-linecap="round"/></svg><span>' + s.nom + (s.code ? ' <small>' + s.code + '</small>' : '') + '</span></button>';
        }).join('') + '<button type="button" class="tous" data-tous>Tout afficher</button></div></div>';
      var svg = $('svg', el), mob = $('.mob', el);
      function dessin() {
        var n = vus.filter(Boolean).length, b = '';
        SOL.forEach(function (s, i) {
          if (!vus[i]) return;
          b += '<path d="M' + s.a.map(function (a, j) { return X(380 + 4 * j).toFixed(1) + ' ' + Y(a / 1000).toFixed(1); }).join('L') + '" fill="none" stroke="' + s.trait + '" stroke-width="' + (n === 1 ? 6 : 4.5) + '" stroke-linejoin="round" stroke-linecap="round"/>';
          if (n === 1) {
            var m = Math.max.apply(null, s.a), xm = X(380 + 4 * s.a.indexOf(m)), ym = Y(m / 1000);
            b += '<path d="M' + xm + ' ' + ym + 'V' + Y0 + '" stroke="' + s.trait + '" stroke-width="3.5" stroke-dasharray="8 7"/><circle cx="' + xm + '" cy="' + ym + '" r="8" fill="' + s.trait + '"/>';
            if (rep === null) b += txt(Math.max(xm, X0 + 90), ym - 16, 'λ<tspan dy="6" font-size="17">max</tspan><tspan dy="-6"> ≈ ' + s.max + ' nm</tspan>', { t: 24, c: s.trait });
          }
        });
        if (rep !== null) {
          var x = X(rep), d = x > X0 + W - 130 ? -1 : 1;
          b += '<path d="M' + x + ' ' + (Y0 - H - 4) + 'V' + Y0 + '" stroke="var(--txt)" stroke-width="2.5"/>' + txt(x + 10 * d, Y0 - H + 12, rep + ' nm', { t: 21, a: d > 0 ? 'start' : 'end' });
          SOL.forEach(function (s, i) {
            if (!vus[i]) return;
            var a = absorb(s, rep), y = Y(a); b += '<circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="6.5" fill="' + s.trait + '" stroke="var(--fond)" stroke-width="2"/>';
            if (n === 1) b += txt(x + 14 * d, Math.min(y - 10, Y0 - 40), 'A = ' + fmt(a, 2), { t: 21, a: d > 0 ? 'start' : 'end', c: s.trait });
          });
        }
        mob.innerHTML = b;
        $$('[data-i]', el).forEach(function (p) { p.classList.toggle('off', !vus[+p.dataset.i]); });
        $('[data-tous]', el).classList.toggle('off', n === SOL.length);
      }
      el.addEventListener('click', function (e) {
        var p = e.target.closest('button'); if (!p) return;
        if (p.hasAttribute('data-tous')) vus = vus.map(function () { return true; });
        else {
          var i = +p.dataset.i;
          if (vus.every(Boolean)) vus = vus.map(function (v, j) { return j === i; });
          else { vus[i] = !vus[i]; if (!vus.some(Boolean)) vus = vus.map(function () { return true; }); }
        }
        p.blur(); dessin();
      });
      function suivre(e) {
        var r = svg.getBoundingClientRect(), l = L0 + (L1 - L0) * ((e.clientX - r.left) / r.width * 830 - X0) / W;
        rep = l < L0 || l > L1 ? null : Math.round(l); dessin();
      }
      svg.addEventListener('pointermove', suivre); svg.addEventListener('pointerdown', suivre);
      svg.addEventListener('pointerleave', function () { rep = null; dessin(); });
      dessin();
    }
  });

  /* ---------------------------------------------------------------------- loi */
  SonW.def('loi', {
    build: function (el) {
      var BRI = SOL[5], K = 0.13, ref = absorb(BRI, 628);                 // bleu brillant : 0,13 L/µmol pour 1 cm, à 628 nm
      var st = { c: 4, l: 1, w: 628 }, pts = [];
      var TEINTES = { '1|628': '#ffd84d', '2|628': '#73fdea', '1|580': '#ff9d6b', '2|580': '#c9a6ff' };
      function A(c, l, w) { return K * c * l * absorb(BRI, w) / ref; }
      function bleu(u) {
        var P = [[232, 247, 253], [176, 230, 252], [98, 200, 246], [28, 150, 226], [12, 92, 184]], i = Math.min(3, Math.floor(u * 4)), f = u * 4 - i;
        return 'rgb(' + [0, 1, 2].map(function (k) { return Math.round(P[i][k] + f * (P[i + 1][k] - P[i][k])); }).join(',') + ')';
      }
      function seg(nom, vals) { return '<span class="w-seg">' + vals.map(function (v) { return '<button type="button" data-' + nom + '="' + v[0] + '">' + v[1] + '</button>'; }).join('') + '</span>'; }
      el.innerHTML = '<div class="w-loi"><svg viewBox="0 0 1040 402"></svg>' +
        '<div class="w-rang"><label><span class="w-et"><i>C</i> = <b class="vc"></b> µmol·L<sup>−1</sup></span><input type="range" min="0" max="8" step="1" value="4" aria-label="Concentration"></label>' +
        seg('l', [[1, 'cuve de 1 cm'], [2, 'cuve de 2 cm']]) + seg('w', [[628, '628 nm'], [580, '580 nm']]) + '</div>' +
        '<div class="w-rang"><button type="button" class="w-go" data-pt>Relever le point</button><button type="button" class="w-ann" data-raz>Effacer</button><span class="w-dit"></span></div></div>';
      var svg = $('svg', el), cur = $('input', el);
      function dessin() {
        var a = A(st.c, st.l, st.w), cle = st.l + '|' + st.w, col = lam(st.w), T = Math.pow(10, -a), e = 34, s = Math.max(1, e * T);
        var w = 76 * st.l, x1 = 236 - w / 2, x2 = x1 + w, yf = 200, b = '';
        /* source, faisceau aminci dans la solution, cuve, détecteur */
        b += '<rect x="8" y="160" width="76" height="80" rx="14" fill="#c9d5da"/><circle cx="46" cy="200" r="17" fill="' + col + '"/>' + txt(46, 268, 'source', { t: 19 });
        b += '<rect x="84" y="' + (yf - e / 2) + '" width="' + (x1 - 84) + '" height="' + e + '" fill="' + col + '"/><rect x="' + x2 + '" y="' + (yf - s / 2) + '" width="' + (396 - x2) + '" height="' + s + '" fill="' + col + '"/>';
        b += '<path d="M' + x1 + ' 130H' + x2 + 'V276Q' + x2 + ' 282 ' + (x2 - 6) + ' 282H' + (x1 + 6) + 'Q' + x1 + ' 282 ' + x1 + ' 276Z" fill="' + bleu(st.c / 8) + '"/>';
        b += '<path d="M' + x1 + ' ' + (yf - e / 2) + 'L' + x2 + ' ' + (yf - s / 2) + 'V' + (yf + s / 2) + 'L' + x1 + ' ' + (yf + e / 2) + 'Z" fill="' + col + '" fill-opacity=".6"/>';
        b += '<path d="M' + x1 + ' 104V276Q' + x1 + ' 282 ' + (x1 + 6) + ' 282H' + (x2 - 6) + 'Q' + x2 + ' 282 ' + x2 + ' 276V104" fill="none" stroke="#dff1fa" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
        b += '<path d="M' + (x1 + 2) + ' 306H' + (x2 - 2) + 'M' + (x1 + 10) + ' 299L' + (x1 + 2) + ' 306L' + (x1 + 10) + ' 313M' + (x2 - 10) + ' 299L' + (x2 - 2) + ' 306L' + (x2 - 10) + ' 313" fill="none" stroke="var(--txt)" stroke-width="3"/>' + txt(236, 338, st.l + ' cm', { t: 20 });
        b += '<rect x="394" y="150" width="120" height="100" rx="14" fill="#c9d5da"/><rect x="406" y="164" width="96" height="46" rx="6" fill="#17242b"/>' + txt(454, 196, fmt(a, 2), { t: 27, c: '#7ef0a0' }) + txt(454, 278, 'absorbance', { t: 19 });
        /* graphique */
        var X = function (c) { return 610 + 44 * c; }, Y = function (v) { return 350 - 132 * v; }, i;
        [.5, 1, 1.5, 2].forEach(function (v) { b += '<path d="M610 ' + Y(v) + 'H' + X(8) + '" stroke="var(--txt)" stroke-opacity=".13" stroke-width="2"/>' + txt(599, Y(v) + 6, fmt(v, 1), { t: 17, a: 'end', c: 'var(--mut)' }); });
        for (i = 0; i <= 8; i += 2) b += txt(X(i), 372, i, { t: 17, c: 'var(--mut)' });
        Object.keys(TEINTES).forEach(function (k) {
          var p = pts.filter(function (q) { return q.k === k; }), v = k.split('|'); if (!p.length) return;
          if (p.length > 1) b += '<path d="M' + X(0) + ' ' + Y(0) + 'L' + X(8) + ' ' + Y(A(8, +v[0], +v[1])) + '" stroke="' + TEINTES[k] + '" stroke-width="4" stroke-opacity=".75"/>';
          p.forEach(function (q) { b += '<circle cx="' + X(q.c) + '" cy="' + Y(q.a) + '" r="8" fill="' + TEINTES[k] + '" stroke="var(--fond)" stroke-width="2.5"/>'; });
        });
        b += axes(610, 350, 412, 336, '', 'A') + txt(1024, 392, '<tspan font-style="italic">C</tspan> (µmol·L⁻¹)', { t: 20, a: 'end' });
        b += '<circle cx="' + X(st.c) + '" cy="' + Y(a) + '" r="13" fill="none" stroke="var(--txt)" stroke-width="3"/>';
        svg.innerHTML = b;
        $('.vc', el).textContent = st.c; cur.value = st.c;
        $$('[data-l]', el).forEach(function (p) { p.classList.toggle('on', +p.dataset.l === st.l); });
        $$('[data-w]', el).forEach(function (p) { p.classList.toggle('on', +p.dataset.w === st.w); });
        $('.w-dit', el).innerHTML = st.c ? '<i>A</i> ÷ <i>C</i> = <b style="color:' + TEINTES[cle] + '">' + fmt(a / st.c, 3).replace(/\s/g, '') + '</b> L·µmol<sup>−1</sup>' : 'solvant seul : <i>A</i> = 0';
      }
      cur.addEventListener('input', function () { st.c = +cur.value; dessin(); });
      cur.addEventListener('change', function () { cur.blur(); });       // rend le clavier à reveal.js
      el.addEventListener('click', function (e) {
        var p = e.target.closest('button'); if (!p) return;
        if (p.dataset.l) st.l = +p.dataset.l;
        if (p.dataset.w) st.w = +p.dataset.w;
        if (p.hasAttribute('data-raz')) pts = [];
        if (p.hasAttribute('data-pt')) { var k = st.l + '|' + st.w; if (!pts.some(function (q) { return q.k === k && q.c === st.c; })) pts.push({ k: k, c: st.c, a: A(st.c, st.l, st.w) }); }
        p.blur(); dessin();
      });
      dessin();
    }
  });
})();
