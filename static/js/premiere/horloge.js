/*
 * Présentation « Horloge à iode » (1re spé) : animation.
 * Chargée par {{< premiere-scripts "horloge" >}}, placée par <div class="sw" data-w="horloge"></div> (voir js/son/core.js).
 *
 * Trois paires d'atomes d'iode font la navette entre 2 I⁻ (à gauche) et I₂ (à droite) :
 *   aller, lent    : H2O2 oxyde 2 I⁻ en I₂ ;
 *   retour, rapide : une vitamine C réduit I₂ en 2 I⁻, et disparaît.
 * Quand il n'y a plus de vitamine C, le diiode ne peut plus repartir : la solution devient bleue.
 */
(function () {
  'use strict';
  var SonW = window.SonW, P0 = 2.7;      // durée d'une navette (s) pour la concentration de référence
  var ALLER = .8;                        // part de la navette occupée par l'aller
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }
  function mel(a, b, p) { return 'rgb(' + a.map(function (x, i) { return Math.round(x + (b[i] - x) * p); }).join(',') + ')'; }

  /* état à la date t : phase de chaque paire, vitamines C restantes, paires bloquées en diiode */
  function etat(t, N, P) {
    var paires = [0, 1, 2].map(function (j) {
      var ph = Math.max(0, t / P + ALLER - (j + 1) / 3), kb = Math.ceil(Math.max(0, N - j) / 3);  // kb : première arrivée sans vitamine C
      return ph >= kb + ALLER ? { p: ALLER, bloque: true, dep: ph - kb - ALLER } : { p: ph % 1, bloque: false };
    });
    return { paires: paires, reste: Math.max(0, N - Math.max(0, Math.floor(3 * t / P + 1e-9))), bleu: paires.filter(function (x) { return x.bloque; }).length };
  }

  SonW.def('horloge', {
    build: function (el, inst) {
      var s = inst.s; s.N = 8; s.v = 1; s.t = 0; s.va = false; s.fin = 0; s.essais = [];
      el.classList.add('w-horloge');
      el.innerHTML = '<svg viewBox="0 0 1060 420" role="img" aria-label="Le diiode formé lentement est aussitôt réduit par la vitamine C ; quand elle est épuisée, la solution devient bleue"></svg>' +
        '<div class="w-rang"><button type="button" class="w-go">Mélanger</button>' +
        '<div class="w-seg" data-c="N"><em>vitamine C</em><button type="button" data-v="4">÷ 2</button><button type="button" data-v="8" class="on">normale</button><button type="button" data-v="16">× 2</button></div>' +
        '<div class="w-seg" data-c="v"><em>H₂O₂</em><button type="button" data-v="0.5">÷ 2</button><button type="button" data-v="1" class="on">normal</button><button type="button" data-v="2">× 2</button></div></div>' +
        '<p class="w-essais petit" aria-live="polite"></p>';
      s.svg = $(el, 'svg'); s.go = $(el, '.w-go'); s.ess = $(el, '.w-essais');
      s.raz = function () { s.t = 0; s.va = false; s.fin = 0; s.go.textContent = 'Mélanger'; s.dessin(); };
      s.go.addEventListener('click', function () { if (s.va || s.t) { s.raz(); } else { s.va = true; s.go.textContent = 'Recommencer'; } });
      $$(el, '.w-seg').forEach(function (g) {
        $$(g, 'button').forEach(function (b) {
          b.addEventListener('click', function () { $$(g, 'button').forEach(function (x) { x.classList.toggle('on', x === b); }); s[g.getAttribute('data-c')] = +b.getAttribute('data-v'); s.raz(); });
        });
      });
      s.dessin = function () {
        var e = etat(s.t, s.N, P0 / s.v), b = '', i, x, y, bl = e.bleu ? Math.min(1, .55 + .225 * (e.bleu - 1)) : 0;
        function txt(x, y, t, z, c, a) { return '<text x="' + x + '" y="' + y + '" font-size="' + z + '" font-weight="800" fill="' + (c || '#fff8e8') + '" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }
        /* bécher */
        b += '<path d="M40 170H290V346Q290 360 276 360H54Q40 360 40 346Z" fill="' + mel([205, 226, 236], [26, 31, 122], bl) + '" fill-opacity="' + (s.t || s.va ? .35 + .65 * bl : .18) + '"/>' +
          '<path d="M28 90H40V346Q40 360 54 360H276Q290 360 290 346V90H302" fill="none" stroke="#dff1fa" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
        b += txt(165, 60, SonW.fmt(s.fin || s.t, 1) + ' s', 40, s.fin ? '#ffd84d' : '#fff8e8');
        b += txt(165, 275, bl ? 'bleu !' : (s.t ? 'incolore' : ''), 28);
        /* réserve de vitamine C */
        b += txt(690, 402, e.reste ? 'vitamine C' : 'plus de vitamine C', 24, '#9be86a');
        for (i = 0; i < s.N; i++) { x = 690 + (i - (s.N - 1) / 2) * 36; b += '<circle cx="' + x + '" cy="352" r="13" fill="' + (i < e.reste ? '#9be86a' : 'none') + '" stroke="#9be86a" stroke-opacity="' + (i < e.reste ? 1 : .35) + '" stroke-width="3"/>'; }
        /* navette */
        b += '<path d="M500 150Q690 10 880 150" fill="none" stroke="#ffd84d" stroke-opacity=".55" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"/><path d="M880 210Q690 340 500 210" fill="none" stroke="#9be86a" stroke-opacity="' + (e.reste ? .55 : .15) + '" stroke-width="6" stroke-linecap="round"/>';
        b += '<circle cx="450" cy="180" r="62" fill="#62baff" fill-opacity=".25"/><circle cx="930" cy="180" r="62" fill="#ff7a66" fill-opacity=".25"/>';
        b += txt(450, 100, 'ions iodure I⁻', 24, '#8fcdff') + txt(930, 100, 'diiode I₂', 24, '#ff9b8a') + txt(690, 38, 'oxydés par H₂O₂ : lent', 24, '#ffe27a') + txt(690, 238, 'réduit : très rapide', 24, e.reste ? '#9be86a' : '#9be86a66');
        e.paires.forEach(function (q, j) {
          var p, X, Y, dx, c = [[450, 145], [420, 200], [480, 200]][j], d = [[930, 145], [900, 200], [960, 200]][j], i2;
          if (q.bloque) { p = Math.min(1, q.dep * 6); X = 880 + (d[0] - 880) * p; Y = 150 + (d[1] - 150) * p; i2 = true; }
          else if (q.p < .3) { X = c[0]; Y = c[1]; i2 = false; }                 // attend un H2O2
          else if (q.p < ALLER) { p = (q.p - .3) / (ALLER - .3); X = (1 - p) * (1 - p) * c[0] + 2 * p * (1 - p) * 690 + p * p * 880; Y = (1 - p) * (1 - p) * c[1] + 2 * p * (1 - p) * 10 + p * p * 150; i2 = p > .5; }
          else { p = (q.p - ALLER) / (1 - ALLER); X = (1 - p) * (1 - p) * 880 + 2 * p * (1 - p) * 690 + p * p * c[0]; Y = (1 - p) * (1 - p) * 210 + 2 * p * (1 - p) * 340 + p * p * c[1]; i2 = false; }
          dx = i2 ? 11 : 15;
          [-1, 1].forEach(function (g) { b += '<circle cx="' + (X + g * dx).toFixed(1) + '" cy="' + Y.toFixed(1) + '" r="13" fill="' + (i2 ? '#ff7a66' : '#62baff') + '" stroke="#17242b" stroke-width="2"/>' + (i2 ? '' : '<text x="' + (X + g * dx).toFixed(1) + '" y="' + (Y + 6).toFixed(1) + '" font-size="19" font-weight="800" text-anchor="middle" fill="#17242b">−</text>'); });
        });
        s.svg.innerHTML = b;
        return e;
      };
      s.note = function () {
        var nom = { 4: 'vitamine C ÷ 2', 8: '', 16: 'vitamine C × 2' }[s.N], h = { '0.5': 'H₂O₂ ÷ 2', '1': '', '2': 'H₂O₂ × 2' }[s.v];
        var cle = [nom, h].filter(Boolean).join(', ') || 'référence';
        s.essais = s.essais.filter(function (x) { return x[0] !== cle; }); s.essais.push([cle, s.fin]); s.essais = s.essais.slice(-3);
        s.ess.innerHTML = s.essais.map(function (x) { return '<span class="nb">' + x[0] + '&nbsp;: <b class="imp">' + SonW.fmt(x[1], 1) + '&nbsp;s</b></span>'; }).join(' &nbsp;·&nbsp; ');
      };
      s.dessin();
    },
    leave: function (el, inst) { inst.s.raz(); },
    tick: function (el, inst, T, dt) {
      var s = inst.s, e; if (!s.va) { return; }
      s.t += dt; e = s.dessin();
      if (e.bleu && !s.fin) { s.fin = s.t; s.note(); }
      if (e.bleu === 3 && s.t > s.fin + 4) { s.va = false; }
    }
  });
})();
