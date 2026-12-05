/*
 * Graphe interactif de l'accélération du smartphone pendant le coup de poing.
 * Données : accéléromètre du smartphone (121 mesures, une toutes les 10 ms). t = 0 à la première mesure.
 *
 *   <div class="gpoing" data-mode="base"></div>      graphe seul
 *   <div class="gpoing" data-mode="vmax"></div>      + instant de vitesse maximale (a s'annule)
 *   <div class="gpoing" data-mode="max"></div>       + accélération maximale (vers l'avant)
 *   <div class="gpoing" data-mode="min"></div>       + accélération minimale (vers l'arrière)
 *
 * Pour les modes vmax / max / min, le repère de la réponse est un fragment reveal.js : il apparaît à l'étape suivante.
 * En survolant (ou en touchant) la courbe, on lit la valeur du point le plus proche.
 */
(function () {
  'use strict';
  var D = [[0.0,-0.1],[0.01,-0.15],[0.02,-0.24],[0.03,-0.17],[0.04,0.0],[0.05,0.07],[0.06,-0.02],[0.07,-0.07],[0.08,-0.07],[0.09,0.14],[0.1,0.34],[0.11,0.43],[0.12,0.31],[0.13,0.24],[0.14,0.36],[0.15,0.52],[0.16,0.67],[0.17,0.82],[0.18,0.96],[0.19,1.13],[0.2,1.1],[0.209,0.94],[0.219,0.85],[0.229,0.81],[0.239,0.94],[0.249,1.27],[0.259,1.46],[0.269,1.68],[0.279,2.07],[0.289,2.63],[0.299,3.43],[0.309,4.62],[0.319,6.16],[0.329,7.92],[0.339,9.32],[0.349,10.14],[0.359,10.75],[0.369,11.81],[0.379,13.69],[0.389,15.68],[0.399,17.42],[0.409,19.92],[0.419,23.06],[0.429,26.41],[0.439,30.02],[0.449,33.01],[0.459,34.79],[0.469,34.47],[0.479,32.16],[0.489,26.12],[0.499,14.35],[0.509,-4.15],[0.519,-25.26],[0.529,-33.32],[0.539,-35.98],[0.549,-51.09],[0.559,-75.58],[0.569,-90.33],[0.579,-86.99],[0.589,-69.84],[0.599,-52.07],[0.609,-35.25],[0.619,-17.22],[0.628,-5.52],[0.638,-6.69],[0.648,-10.76],[0.658,-11.33],[0.668,-9.23],[0.678,-5.54],[0.688,-2.13],[0.698,-0.92],[0.708,-1.03],[0.718,-2.1],[0.728,-3.13],[0.738,-2.76],[0.748,-1.48],[0.758,-0.02],[0.768,1.86],[0.778,2.63],[0.788,3.37],[0.798,5.37],[0.808,7.21],[0.818,7.66],[0.828,7.14],[0.838,5.54],[0.848,5.29],[0.858,7.88],[0.868,10.71],[0.878,12.12],[0.888,11.91],[0.898,9.53],[0.908,6.61],[0.918,4.62],[0.928,3.56],[0.938,2.65],[0.948,1.52],[0.958,0.83],[0.968,1.62],[0.978,3.39],[0.988,5.07],[0.998,5.38],[1.008,4.35],[1.018,3.46],[1.028,2.6],[1.037,1.59],[1.047,0.51],[1.057,0.38],[1.067,0.98],[1.077,2.24],[1.087,3.02],[1.097,2.77],[1.107,2.6],[1.117,2.19],[1.127,0.93],[1.137,0.24],[1.147,0.12],[1.157,0.15],[1.167,0.58],[1.177,0.48],[1.187,0.07],[1.197,-0.29]];
  var NS = 'http://www.w3.org/2000/svg';
  var W = 940, H = 560, ML = 92, MR = 28, MT = 24, MB = 74, TMAX = 1.2, YMIN = -100, YMAX = 40;
  var GW = W - ML - MR, GH = H - MT - MB;
  var GX = function (t) { return ML + GW * t / TMAX; };
  var GY = function (a) { return MT + GH * (1 - (a - YMIN) / (YMAX - YMIN)); };
  var fr = function (v, n) { return v.toFixed(n).replace('.', ',').replace('-', '\u2212'); };

  var imax = 0, imin = 0;
  D.forEach(function (d, i) { if (d[1] > D[imax][1]) imax = i; if (d[1] < D[imin][1]) imin = i; });
  var iv = imax; while (D[iv][1] > 0) iv++;
  var tv = D[iv - 1][0] + (D[iv][0] - D[iv - 1][0]) * D[iv - 1][1] / (D[iv - 1][1] - D[iv][1]);   // a s'annule : v maximale

  function el(tag, attrs, parent, txt) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (txt !== undefined) e.textContent = txt;
    if (parent) parent.appendChild(e);
    return e;
  }

  function creer(host) {
    if (host.dataset.pret) return;
    host.dataset.pret = '1';
    var mode = host.dataset.mode || 'base';
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'gp-svg', role: 'img',
      'aria-label': 'Accélération du smartphone en fonction du temps pendant le coup de poing' }, host);

    for (var t = 0; t <= TMAX + 1e-9; t += 0.2) {
      el('line', { x1: GX(t), y1: MT, x2: GX(t), y2: MT + GH, class: 'gp-grid' }, svg);
      el('text', { x: GX(t), y: MT + GH + 34, class: 'gp-tick', 'text-anchor': 'middle' }, svg, fr(t, 1).replace(',0', ''));
    }
    for (var a = YMIN; a <= YMAX; a += 20) {
      el('line', { x1: ML, y1: GY(a), x2: ML + GW, y2: GY(a), class: 'gp-grid' }, svg);
      el('text', { x: ML - 14, y: GY(a) + 7, class: 'gp-tick', 'text-anchor': 'end' }, svg, fr(a, 0));
    }
    el('rect', { x: ML, y: MT, width: GW, height: GH, class: 'gp-cadre' }, svg);
    el('line', { x1: ML - 12, y1: GY(0), x2: ML + GW + 12, y2: GY(0), class: 'gp-zero' }, svg);
    el('text', { x: ML + GW / 2, y: H - 14, class: 'gp-axe', 'text-anchor': 'middle' }, svg, 't (s)');
    var ty = el('text', { transform: 'translate(24 ' + (MT + GH / 2) + ') rotate(-90)', class: 'gp-axe', 'text-anchor': 'middle' }, svg);
    ty.textContent = 'a (m/s\u00b2)';

    var d = D.map(function (p, i) { return (i ? 'L' : 'M') + GX(p[0]).toFixed(1) + ' ' + GY(p[1]).toFixed(1); }).join('');
    el('path', { d: d, class: 'gp-courbe' }, svg);

    // repères de la réponse : le graphe s'affiche d'abord seul ; ils apparaissent à l'étape suivante (fragment reveal.js)
    var ans = null;
    if (mode !== 'base') { ans = el('g', { class: 'fragment' }, svg); }
    if (mode === 'vmax') {
      el('line', { x1: GX(tv), y1: MT, x2: GX(tv), y2: MT + GH, class: 'gp-vmax' }, ans);
      el('circle', { cx: GX(tv), cy: GY(0), r: 11, class: 'gp-pt-vmax' }, ans);
      el('text', { x: GX(tv) + 16, y: MT + 36, class: 'gp-leg gp-leg-vmax' }, ans, 'v maximale : t \u2248 ' + fr(tv, 2) + ' s');
    } else if (mode === 'max') {
      el('line', { x1: ML, y1: GY(D[imax][1]), x2: GX(D[imax][0]), y2: GY(D[imax][1]), class: 'gp-guide gp-guide-max' }, ans);
      el('circle', { cx: GX(D[imax][0]), cy: GY(D[imax][1]), r: 12, class: 'gp-pt-max' }, ans);
      el('text', { x: GX(D[imax][0]) + 22, y: GY(D[imax][1]) + 8, class: 'gp-leg gp-leg-max' }, ans, 'a max \u2248 ' + fr(D[imax][1], 0) + ' m/s\u00b2');
    } else if (mode === 'min') {
      el('line', { x1: ML, y1: GY(D[imin][1]), x2: GX(D[imin][0]), y2: GY(D[imin][1]), class: 'gp-guide gp-guide-min' }, ans);
      el('circle', { cx: GX(D[imin][0]), cy: GY(D[imin][1]), r: 12, class: 'gp-pt-min' }, ans);
      el('text', { x: GX(D[imin][0]) + 22, y: GY(D[imin][1]) + 8, class: 'gp-leg gp-leg-min' }, ans, 'a min \u2248 ' + fr(D[imin][1], 0) + ' m/s\u00b2');
    }

    // lecture au survol : repère vertical, point, bulle
    var cur = el('g', { class: 'gp-cur', visibility: 'hidden' }, svg);
    var cv = el('line', { y1: MT, y2: MT + GH, class: 'gp-cur-v' }, cur);
    var cc = el('circle', { r: 8, class: 'gp-cur-c' }, cur);
    var tip = document.createElement('div');
    tip.className = 'gp-tip'; tip.hidden = true;
    host.appendChild(tip);

    function lire(ev) {
      var r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * W;
      var t = (x - ML) / GW * TMAX, best = 0, dm = 1e9;
      D.forEach(function (p, i) { var dd = Math.abs(p[0] - t); if (dd < dm) { dm = dd; best = i; } });
      var p = D[best], px = GX(p[0]), py = GY(p[1]);
      cur.setAttribute('visibility', 'visible');
      cv.setAttribute('x1', px); cv.setAttribute('x2', px);
      cc.setAttribute('cx', px); cc.setAttribute('cy', py);
      tip.hidden = false;
      tip.innerHTML = 't = <b>' + fr(p[0], 2) + '</b>\u00a0s<br>a = <b>' + fr(p[1], 1) + '</b>\u00a0m/s\u00b2';
      var left = px / W * r.width, top = py / H * r.height;
      tip.style.left = left + 'px'; tip.style.top = top + 'px';
      tip.classList.toggle('gauche', px > W * 0.62);
      tip.classList.toggle('bas', py < H * 0.3);
    }
    function cacher() { cur.setAttribute('visibility', 'hidden'); tip.hidden = true; }
    svg.addEventListener('pointermove', lire);
    svg.addEventListener('pointerdown', lire);
    svg.addEventListener('pointerleave', cacher);
  }

  function lancer() {
    Array.prototype.forEach.call(document.querySelectorAll('.gpoing'), creer);
    // les fragments ont été créés par ce script : reveal.js doit les (re)compter
    if (window.Reveal && Reveal.sync) {
      if (Reveal.isReady && Reveal.isReady()) Reveal.sync(); else Reveal.on('ready', function () { Reveal.sync(); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer); else lancer();
})();
