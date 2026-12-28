/*
 * Traceur de graphique : l'élève remplit le tableau, chaque colonne complète place un point.
 * Chargé par {{< elec-scripts "traceur" >}}, placé par <div class="sw" data-w="traceur" data-v="…"></div>.
 *
 *   data-v="carac"       tension U en fonction de l'intensité I (saisie en mA, tracée en A) ; modèle linéaire y = a x
 *   data-v="etalonnage"  résistance R en fonction de la température θ ; courbe lissée et lecture graphique de θ
 *
 * Les valeurs saisies survivent à un rechargement de la page (sessionStorage), pas à la fermeture de l'onglet.
 */
(function () {
  'use strict';
  var L = 1060, H = 424, G = 92, D = 34, HT = 46, B = 62;            // dimensions et marges du graphique
  var VAR = {
    carac: {
      lignes: [{ s: 'U', u: 'V', v: ['0', '', '', '', '', '', '', '', '2,5'] }, { s: 'I', u: 'mA', v: [] }],
      x: { s: 'I', u: 'A', l: 1, k: .001 }, y: { s: 'U', u: 'V', l: 0, k: 1 }, modele: true
    },
    etalonnage: {
      lignes: [{ s: 'θ', u: '°C', v: ['5', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55', '60', '65', '70', '75', '80'] }, { s: 'R', u: 'Ω', v: [] }],
      x: { s: 'θ', u: '°C', l: 0, k: 1 }, y: { s: 'R', u: 'Ω', l: 1, k: 1 }, courbe: true
    }
  };

  function nombre(t) { t = String(t).replace(/[\s\u00a0\u202f]/g, '').replace(',', '.').replace('−', '-'); return t === '' ? null : /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t) ? +t : NaN; }
  function fr(x, d) { return x.toLocaleString('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: d == null ? 6 : d }).replace('-', '−'); }
  function sig(x) { return Math.abs(x) >= 100 ? fr(Math.round(x), 0) : fr(+x.toPrecision(3), 6); }

  // graduations « rondes » couvrant [a ; b]
  function axe(a, b, n) {
    var e = b - a || 1, p = Math.pow(10, Math.floor(Math.log10(e / n))), q = e / n / p, pas = p * (q <= 1 ? 1 : q <= 2 ? 2 : q <= 5 ? 5 : 10);
    var lo = Math.floor(a / pas + 1e-9) * pas, hi = Math.ceil(b / pas - 1e-9) * pas, t = [], i;
    for (i = 0; i <= Math.round((hi - lo) / pas); i++) { t.push(+(lo + i * pas).toPrecision(12)); }
    return { lo: lo, hi: hi, pas: pas, t: t };
  }

  // interpolation cubique monotone (Fritsch-Carlson) : la courbe passe par les points sans osciller
  function lisse(P) {
    var X = [], Y = [], n, i, d = [], m = [], h;
    P.slice().sort(function (a, b) { return a.x - b.x; }).forEach(function (p) {
      var k = X.length - 1;
      if (k >= 0 && X[k] === p.x) { Y[k].push(p.y); } else { X.push(p.x); Y.push([p.y]); }
    });
    Y = Y.map(function (v) { return v.reduce(function (a, b) { return a + b; }, 0) / v.length; });
    n = X.length;
    if (n < 2) { return null; }
    for (i = 0; i < n - 1; i++) { d.push((Y[i + 1] - Y[i]) / (X[i + 1] - X[i])); }
    m.push(d[0]);
    for (i = 1; i < n - 1; i++) { m.push(d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])); }
    m.push(d[n - 2]);
    return { a: X[0], b: X[n - 1], f: function (x) {
      for (i = 0; i < n - 2 && x > X[i + 1]; i++) { /* intervalle contenant x */ }
      h = X[i + 1] - X[i]; var t = (x - X[i]) / h, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * Y[i + 1] + (t3 - t2) * h * m[i + 1];
    } };
  }
  // première abscisse où la courbe passe par la valeur y
  function antecedent(c, y) {
    var n = 600, i, x0 = c.a, y0 = c.f(x0) - y, x1, y1, m, k;
    for (i = 1; i <= n; i++) {
      x1 = c.a + (c.b - c.a) * i / n; y1 = c.f(x1) - y;
      if (y0 === 0) { return x0; }
      if (y0 * y1 <= 0) { for (k = 0; k < 40; k++) { m = (x0 + x1) / 2; if ((c.f(m) - y) * y0 > 0) { x0 = m; } else { x1 = m; } } return x1; }
      x0 = x1; y0 = y1;
    }
    return null;
  }

  function trait(x1, y1, x2, y2, c) { return '<path class="' + c + '" d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/>'; }
  function texte(x, y, s, c) { return '<text class="' + c + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '">' + s + '</text>'; }

  window.SonW.def('traceur', {
    build: function (el) {
      var v = el.getAttribute('data-v'), V = VAR[v], cle = 'traceur-' + v, N = V.lignes[0].v.length, modele = false, vus = {}, ecran = null;
      el.classList.add('tr', 'tr-' + v);
      el.innerHTML = '<div class="tr-tab"></div><svg class="tr-g" viewBox="0 0 ' + L + ' ' + H + '" role="img" aria-label="Graphique de ' + V.y.s + ' en fonction de ' + V.x.s + '"></svg><div class="tr-bar">' +
        (V.modele ? '<button type="button" class="w-btn go tr-mod">Modéliser par une fonction linéaire</button><span class="tr-eq" aria-live="polite"></span>' : '') +
        (V.courbe ? '<label class="tr-lec">Résistance mesurée&nbsp;: <input type="text" inputmode="decimal" autocomplete="off" aria-label="Résistance mesurée, en ohms">&nbsp;Ω</label><span class="tr-eq" aria-live="polite"></span>' : '') +
        '<button type="button" class="w-btn tr-eff">Effacer</button></div>';
      var tab = el.querySelector('.tr-tab'), g = el.querySelector('.tr-g'), eq = el.querySelector('.tr-eq'), mod = el.querySelector('.tr-mod'), lec = el.querySelector('.tr-lec input');

      function table(vals) {
        N = Math.max(vals[0].length, vals[1].length);
        tab.innerHTML = '<table>' + V.lignes.map(function (l, i) {
          var c = '', j;
          for (j = 0; j < N; j++) { c += '<td><input type="text" inputmode="decimal" autocomplete="off" data-l="' + i + '" data-c="' + j + '" aria-label="' + l.s + ' en ' + l.u + ', mesure ' + (j + 1) + '" value="' + String(vals[i][j] || '').replace(/[&<>"]/g, '') + '"></td>'; }
          return '<tr><th><i>' + l.s + '</i> (' + l.u + ')</th>' + c + '</tr>';
        }).join('') + '</table>' + '<button type="button" class="w-btn tr-plus" aria-label="Ajouter une colonne" title="Ajouter une colonne">+</button>';
        [].forEach.call(tab.querySelectorAll('input'), function (n) { n.setAttribute('data-prevent-swipe', ''); });
        el.classList.toggle('dense', N > 11); el.classList.toggle('plein', N >= 20);
      }
      function cellule(l, c) { return tab.querySelector('[data-l="' + l + '"][data-c="' + c + '"]'); }
      function valeurs() { return [0, 1].map(function (l) { var r = [], c; for (c = 0; c < N; c++) { r.push(cellule(l, c).value); } return r; }); }
      function depart() { return V.lignes.map(function (l) { return l.v.slice(); }); }
      function points() {
        var P = [], c, a, b;
        for (c = 0; c < N; c++) {
          a = nombre(cellule(V.x.l, c).value); b = nombre(cellule(V.y.l, c).value);
          cellule(V.x.l, c).classList.toggle('faux', a !== a); cellule(V.y.l, c).classList.toggle('faux', b !== b);
          if (a !== null && b !== null && a === a && b === b) { P.push({ c: c, x: a * V.x.k, y: b * V.y.k }); }
        }
        return P;
      }
      function pente(P) { var n = 0, d = 0; P.forEach(function (p) { n += p.x * p.y; d += p.x * p.x; }); return d ? n / d : null; }

      function dessin() {
        var P = points(), a = pente(P), c = V.courbe ? lisse(P) : null, xs = P.map(function (p) { return p.x; }), ys = P.map(function (p) { return p.y; }), s = '', i, r;
        if (V.modele) { mod.disabled = P.length < 2 || a === null; if (mod.disabled) { modele = false; } }
        // sans aucun point, des axes déjà gradués sur l'étendue attendue
        var x1 = P.length ? Math.max.apply(null, xs) : 0, x0 = P.length ? Math.min.apply(null, xs) : 0, y1 = P.length ? Math.max.apply(null, ys) : 0, y0 = P.length ? Math.min.apply(null, ys) : 0;
        if (V.courbe) { x1 = Math.max(80, x1); }
        if (x1 <= 0 && x0 >= 0) { x1 = V.modele ? .002 : 80; }
        if (y1 <= 0 && y0 >= 0) { y1 = V.modele ? 2.5 : 1000; }
        if (modele) { y1 = Math.max(y1, a * x1); y0 = Math.min(y0, a * x0); }
        var bas = y0 > .5 * y1 && V.courbe && P.length > 1 ? y0 - .15 * (y1 - y0) : Math.min(0, y0);
        var ax = axe(Math.min(0, x0), x1, 8), ay = axe(bas, y1, 5);
        var X = function (x) { return G + (L - G - D) * (x - ax.lo) / (ax.hi - ax.lo); }, Y = function (y) { return H - B - (H - B - HT) * (y - ay.lo) / (ay.hi - ay.lo); };
        for (i = 0; i <= Math.round((ax.hi - ax.lo) / ax.pas * 5); i++) { r = X(ax.lo + i * ax.pas / 5); s += trait(r, HT, r, H - B, i % 5 ? 'g1' : 'g2'); }
        for (i = 0; i <= Math.round((ay.hi - ay.lo) / ay.pas * 5); i++) { r = Y(ay.lo + i * ay.pas / 5); s += trait(G, r, L - D, r, i % 5 ? 'g1' : 'g2'); }
        var ox = X(Math.max(ax.lo, Math.min(0, ax.hi))), oy = Y(Math.max(ay.lo, Math.min(0, ay.hi)));
        s += trait(G, oy, L - D + 16, oy, 'ax') + trait(ox, H - B, ox, HT - 16, 'ax') + '<path class="ap" d="M' + (L - D + 26) + ' ' + oy + 'l-15 -7v14zM' + ox + ' ' + (HT - 26) + 'l-7 15h14z"/>';
        ax.t.forEach(function (t) { s += texte(X(t), H - B + 24, fr(t), 'gr mi'); });
        ay.t.forEach(function (t) { s += texte(G - 12, Y(t) + 6, fr(t), 'gr fi'); });
        s += texte(L - D + 10, H - 10, '<tspan class="it">' + V.x.s + '</tspan> (' + V.x.u + ')', 'no fi') + texte(ox + 18, 30, '<tspan class="it">' + V.y.s + '</tspan> (' + V.y.u + ')', 'no');
        if (c) { r = ''; for (i = 0; i <= 200; i++) { var xx = c.a + (c.b - c.a) * i / 200; r += (i ? 'L' : 'M') + X(xx).toFixed(1) + ' ' + Y(c.f(xx)).toFixed(1); } s += '<path class="co" d="' + r + '"/>'; }
        if (modele) { s += '<path class="mo" pathLength="1" d="M' + X(ax.lo).toFixed(1) + ' ' + Y(a * ax.lo).toFixed(1) + 'L' + X(Math.min(ax.hi, a > 0 ? ay.hi / a : ax.hi)).toFixed(1) + ' ' + Y(a * Math.min(ax.hi, a > 0 ? ay.hi / a : ax.hi)).toFixed(1) + '"/>'; }
        // construction : de la résistance mesurée à la courbe, puis de la courbe à l'axe des températures
        if (V.courbe) {
          var m = nombre(lec.value), t = m !== null && m === m && c ? antecedent(c, m) : null, msg = '';
          lec.classList.toggle('faux', m !== m);
          if (t !== null) {
            s += '<path class="le" d="M' + G + ' ' + Y(m).toFixed(1) + 'H' + X(t).toFixed(1) + 'V' + (H - B) + '"/><path class="lp" d="M' + X(t).toFixed(1) + ' ' + (H - B) + 'l-7 -14h14z"/><circle class="lc" cx="' + X(t).toFixed(1) + '" cy="' + Y(m).toFixed(1) + '" r="6"/>';
            msg = 'Température à lire sur l\'axe';
          } else if (m !== null && m === m) { msg = c ? 'Hors de la courbe tracée' : 'Il faut d\'abord tracer la courbe'; }
          eq.textContent = msg; eq.classList.toggle('on', t !== null);
        }
        var nv = {};
        P.forEach(function (p) {
          var k = p.c + '|' + p.x + '|' + p.y; nv[k] = 1;
          s += '<g class="pt' + (vus[k] ? '' : ' neuf') + '" data-p="' + p.c + '" transform="translate(' + X(p.x).toFixed(1) + ' ' + Y(p.y).toFixed(1) + ')"><circle r="20"/><path d="M-9 0H9M0 -9V9"/></g>';
        });
        vus = nv;
        if (!P.length) { s += '<text class="vide" x="' + ((G + L - D) / 2) + '" y="' + ((H - B + HT) / 2) + '">Chaque colonne remplie place un point.</text>'; }
        g.innerHTML = s + '<g class="bulle"></g>';
        ecran = { P: P, X: X, Y: Y };
        if (V.modele) { mod.classList.toggle('fait', modele); mod.textContent = modele ? 'Masquer le modèle' : 'Modéliser par une fonction linéaire'; eq.innerHTML = modele ? '<i>y</i> = ' + sig(a) + ' <i>x</i>' : ''; eq.classList.toggle('on', modele); }
        try { sessionStorage.setItem(cle, JSON.stringify(valeurs())); } catch (e) { /* stockage indisponible */ }
      }

      // coordonnées du point survolé ou touché ; la colonne correspondante s'éclaire dans le tableau
      function bulle(k) {
        var b = g.querySelector('.bulle'), p = null;
        [].forEach.call(tab.querySelectorAll('td.vise'), function (d) { d.classList.remove('vise'); });
        if (!b) { return; }
        ecran.P.forEach(function (q) { if (String(q.c) === k) { p = q; } });
        if (!p) { b.innerHTML = ''; return; }
        [0, 1].forEach(function (l) { cellule(l, p.c).parentNode.classList.add('vise'); });
        var x = Math.min(L - 180, Math.max(180, ecran.X(p.x))), y = ecran.Y(p.y), h = y < 90 ? y + 22 : y - 58;
        b.innerHTML = '<rect x="' + (x - 150) + '" y="' + h + '" width="300" height="38" rx="12"/><text x="' + x + '" y="' + (h + 26) + '">' + V.x.s + ' = ' + fr(p.x) + ' ' + V.x.u + ' ; ' + V.y.s + ' = ' + fr(p.y) + ' ' + V.y.u + '</text>';
      }
      g.addEventListener('pointerover', function (e) { var p = e.target.closest('.pt'); bulle(p ? p.getAttribute('data-p') : null); });
      g.addEventListener('pointerdown', function (e) { var p = e.target.closest('.pt'); bulle(p ? p.getAttribute('data-p') : null); });
      g.addEventListener('pointerleave', function () { bulle(null); });

      el.addEventListener('input', dessin);
      // Entrée : case suivante de la ligne ; flèches haut et bas : autre ligne
      tab.addEventListener('keydown', function (e) {
        var l = +e.target.getAttribute('data-l'), c = +e.target.getAttribute('data-c'), n = null;
        if (e.target.tagName !== 'INPUT') { return; }
        if (e.key === 'Enter') { n = cellule(l, c + 1) || cellule(1 - l, 0); } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { n = cellule(1 - l, c); }
        if (n) { e.preventDefault(); n.focus(); n.select(); }
      });
      // une série collée (tableur, ou valeurs séparées par des espaces) se répartit dans les cases
      tab.addEventListener('paste', function (e) {
        var t = (e.clipboardData || window.clipboardData).getData('text').trim(), S = t.split(/[\s;]+/), l = +e.target.getAttribute('data-l'), c = +e.target.getAttribute('data-c');
        if (S.length < 2 || e.target.tagName !== 'INPUT') { return; }
        e.preventDefault();
        var v2 = valeurs(); S.slice(0, 20 - c).forEach(function (x, i) { v2[l][c + i] = x; });
        table(v2); dessin();
      });
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'), w;
        if (!b) { return; }
        if (b === mod) { modele = !modele; dessin(); }
        if (b.classList.contains('tr-plus') && N < 20) { w = valeurs(); w[0].push(''); w[1].push(''); table(w); dessin(); cellule(0, N - 1).focus(); }
        if (b.classList.contains('tr-eff')) { modele = false; if (lec) { lec.value = ''; } table(depart()); dessin(); }
      });

      var garde = null;
      try { garde = JSON.parse(sessionStorage.getItem(cle)); } catch (e) { /* stockage indisponible */ }
      table(Array.isArray(garde) && garde.length === 2 && Array.isArray(garde[0]) && Array.isArray(garde[1]) && garde[0].length ? garde : depart());
      dessin();
    }
  });
})();
