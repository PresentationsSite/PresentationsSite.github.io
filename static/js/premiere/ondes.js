/*
 * Présentation « Ondes mécaniques » (1re spé) : animations.
 * Chargées par {{< premiere-scripts "ondes" >}}, placées par <div class="sw" data-w="nom"></div> (voir js/son/core.js).
 *
 *   chaine      une secousse le long de boules et de ressorts, transversale ou longitudinale
 *   retard      deux points d'une corde, leur retard et la célérité
 *   epicentre   trois stations sismiques et trois cercles
 *   double      photographie de la corde et film d'un point
 *   son         molécules d'air et pression, son grave ou aigu
 *   phase       deux récepteurs d'ultrasons et l'oscilloscope
 *
 * Le même noyau anime la page de cours (coursphychi.github.io, content/1spe/cours/ondes.md).
 */
(function () {
  'use strict';
  var SonW = window.SonW;
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  /* =================== Ondes mécaniques : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var On = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function bouton(c, d, t) { return '<button type="button" class="' + c + '" ' + d + '>' + t + '</button>'; }
  function f1(x) { return x.toFixed(1); }
  function txt(T, x, y, s, z, c, a, o) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (T.zt ? f1(z * T.zt) : z) + '" fill="' + (c || T.txt) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + T.gras + '"' + (o || '') + '>' + s + '</text>'; }
  function trait(x1, y1, x2, y2, c, w, o) { return '<path d="M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (o || '') + '/>'; }
  function fleche(x1, y1, x2, y2, c, w) { var d = Math.hypot(x2 - x1, y2 - y1), u, v, L = 4 + w * 2.6; if (d < L) { return ''; } u = (x2 - x1) / d; v = (y2 - y1) / d; return trait(x1, y1, x2 - u * L * .8, y2 - v * L * .8, c, w) + '<path d="M' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 - u * L - v * L * .5) + ' ' + f1(y2 - v * L + u * L * .5) + 'L' + f1(x2 - u * L + v * L * .5) + ' ' + f1(y2 - v * L - u * L * .5) + 'Z" fill="' + c + '"/>'; }

  function borne(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = borne(x); return x * x * (3 - 2 * x); }
  function normale() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.28318 * Math.random()); }
  function actif(el, a, v) { $$(el, '[data-' + a + ']').forEach(function (x) { var on = x.getAttribute('data-' + a) === String(v); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); }
  function choixDe(T, a, L) { return '<div class="' + T.seg + '">' + L.map(function (x, i) { return bouton('', 'data-' + a + '="' + i + '"', x); }).join('') + '</div>'; }
  var TERRE = 'M-77.3 -18.5L-76.4 -18.2L-76.2 -17.9L-76.9 -18.0L-77.2 -17.8L-77.2 -17.7L-77.8 -17.9L-78.3 -18.3L-77.9 -18.5L-77.3 -18.5ZM-66.1 -18.4L-65.6 -18.4L-65.8 -18.1L-66.8 -18.0L-67.2 -18.0L-67.3 -18.4L-67.2 -18.5L-66.1 -18.4ZM-81.8 -23.2L-80.6 -23.1L-79.8 -22.9L-79.3 -22.4L-78.7 -22.4L-77.6 -21.8L-77.5 -21.9L-77.1 -21.6L-77.4 -21.6L-77.3 -21.5L-77.1 -21.6L-76.9 -21.3L-75.7 -21.1L-75.6 -21.0L-75.7 -20.7L-75.0 -20.7L-74.2 -20.3L-74.3 -20.1L-75.1 -19.9L-75.2 -20.0L-75.3 -19.9L-76.9 -19.9L-77.7 -19.9L-77.1 -20.5L-77.2 -20.6L-78.1 -20.8L-78.5 -21.1L-78.7 -21.6L-79.4 -21.6L-80.2 -21.9L-80.5 -22.1L-81.0 -22.1L-81.2 -22.3L-81.3 -22.1L-81.8 -22.2L-82.1 -22.4L-81.7 -22.5L-81.8 -22.7L-82.7 -22.7L-83.4 -22.2L-83.9 -22.2L-84.0 -21.9L-84.5 -21.8L-84.5 -21.9L-84.9 -21.9L-84.3 -22.1L-84.4 -22.4L-84.0 -22.7L-83.3 -23.0L-81.8 -23.2ZM-72.0 -19.7L-71.6 -19.9L-71.0 -19.9L-70.0 -19.7L-69.7 -19.3L-69.2 -19.3L-69.6 -19.1L-68.7 -18.9L-68.3 -18.6L-68.7 -18.2L-68.9 -18.4L-69.8 -18.4L-70.2 -18.3L-71.0 -18.3L-71.1 -18.1L-71.4 -17.6L-72.1 -18.2L-73.5 -18.2L-73.9 -18.0L-74.5 -18.4L-74.4 -18.6L-74.2 -18.7L-72.8 -18.4L-72.4 -18.6L-72.8 -19.1L-72.7 -19.4L-73.4 -19.7L-72.9 -19.9L-72.0 -19.7ZM-49.6 0.2L-49.1 0.2L-48.4 0.4L-48.8 1.4L-49.0 1.5L-49.2 1.4L-49.2 1.6L-49.4 1.6L-49.8 1.8L-50.5 1.8L-50.8 1.2L-50.6 1.1L-50.8 0.9L-50.6 0.3L-50.2 0.1L-49.6 0.2ZM-72.8 -18.8L-73.3 -19.0L-72.8 -18.8ZM-77.7 -24.2L-77.8 -24.2L-77.6 -24.2L-77.5 -23.9L-77.6 -23.7L-77.8 -23.8L-78.0 -24.2L-77.7 -24.2ZM-77.2 -25.9L-77.4 -26.0L-77.2 -26.2L-77.2 -26.6L-77.5 -26.8L-77.9 -26.9L-77.5 -26.9L-77.1 -26.5L-77.2 -25.9ZM-73.0 -21.2L-73.2 -21.0L-73.4 -20.9L-73.7 -20.9L-73.7 -21.1L-73.2 -21.2L-73.1 -21.3L-73.0 -21.2ZM-74.2 -22.2L-73.9 -22.6L-74.0 -22.7L-73.8 -22.7L-73.8 -22.5L-74.2 -22.2ZM-76.7 -25.5L-76.1 -25.1L-76.2 -24.7L-76.3 -24.8L-76.2 -24.8L-76.2 -25.1L-76.8 -25.4L-76.7 -25.6L-76.7 -25.5ZM-74.8 -22.9L-75.2 -23.2L-75.1 -23.3L-75.3 -23.6L-74.8 -22.9ZM-75.3 -24.2L-75.5 -24.1L-75.4 -24.3L-75.6 -24.5L-75.7 -24.7L-75.7 -24.7L-75.3 -24.2ZM-77.7 -24.7L-77.7 -24.5L-78.0 -24.3L-78.3 -24.6L-78.2 -25.2L-77.7 -24.7ZM-82.6 -21.6L-83.0 -21.4L-83.2 -21.6L-83.0 -21.6L-83.0 -21.9L-82.7 -21.9L-82.6 -21.6ZM-78.5 -26.7L-77.9 -26.7L-78.7 -26.5L-79.0 -26.7L-78.8 -26.6L-78.6 -26.8L-78.5 -26.7ZM-86.9 -20.3L-87.0 -20.5L-86.8 -20.6L-86.9 -20.3ZM-60.9 -13.8L-61.0 -13.7L-61.1 -13.8L-61.0 -14.0L-60.9 -14.1L-60.9 -13.8ZM-60.8 -14.5L-61.1 -14.5L-61.0 -14.6L-61.2 -14.8L-60.9 -14.8L-60.8 -14.5ZM-61.0 -10.1L-61.9 -10.1L-61.5 -10.3L-61.6 -10.7L-60.9 -10.8L-61.0 -10.7L-61.0 -10.1ZM-59.5 -13.1L-59.6 -13.3L-59.4 -13.2L-59.5 -13.1ZM-63.8 -11.1L-63.9 -10.9L-64.4 -11.0L-63.8 -11.1ZM-61.3 -15.2L-61.4 -15.2L-61.5 -15.6L-61.3 -15.5L-61.3 -15.2ZM-61.3 -16.2L-61.5 -16.2L-61.5 -16.5L-61.2 -16.3L-61.3 -16.2ZM-61.6 -16.0L-61.8 -16.1L-61.7 -16.4L-61.6 -16.3L-61.6 -16.0ZM-68.8 -12.1L-69.0 -12.1L-69.1 -12.4L-68.8 -12.1ZM-80.1 3.0L-80.3 3.0L-80.1 2.7L-79.9 2.7L-80.1 3.0ZM-51.8 1.4L-51.9 1.5L-51.5 0.7L-51.3 0.5L-51.2 0.7L-51.3 1.0L-51.8 1.4ZM-49.7 -0.3L-49.8 -0.0L-50.3 -0.0L-50.3 -0.2L-49.7 -0.3ZM-50.3 -1.9L-50.5 -1.9L-50.4 -2.2L-50.3 -1.9ZM-50.7 0.1L-50.9 0.3L-51.0 0.1L-50.7 0.1ZM-49.4 0.1L-49.8 0.1L-49.6 -0.1L-49.4 -0.1L-49.4 0.1ZM-50.4 -0.1L-50.4 0.0L-50.6 -0.1L-50.4 -0.6L-50.3 -0.3L-50.4 -0.1ZM-50.2 -0.4L-50.3 -0.4L-50.3 -0.5L-50.1 -0.6L-50.2 -0.4ZM-90.3 0.8L-90.5 0.6L-90.3 0.5L-90.2 0.7L-90.3 0.8ZM-89.4 0.9L-89.6 0.9L-89.4 0.7L-89.3 0.7L-89.4 0.9ZM-81.6 -7.3L-81.9 -7.5L-81.8 -7.6L-81.6 -7.3ZM-91.4 0.5L-91.6 0.4L-91.6 0.3L-91.5 0.3L-91.4 0.5ZM-91.3 -0.0L-90.8 0.8L-90.9 0.9L-91.4 1.0L-91.5 0.9L-91.3 0.7L-91.1 0.6L-91.4 0.0L-91.6 -0.0L-91.4 -0.1L-91.3 -0.0ZM-90.6 0.3L-90.8 0.3L-90.8 0.2L-90.6 0.3ZM-80.1 -27.0L-80.1 -25.8L-80.4 -25.3L-81.0 -25.1L-81.1 -25.3L-80.9 -25.3L-81.4 -25.8L-81.8 -26.1L-82.0 -26.5L-81.8 -26.7L-82.0 -26.6L-82.0 -27.0L-82.2 -26.8L-82.4 -27.0L-95.0 -27.0L-95.0 -18.6L-94.5 -18.2L-92.9 -18.5L-92.4 -18.7L-92.0 -18.7L-91.9 -18.5L-91.5 -18.5L-91.3 -18.6L-91.4 -18.9L-90.7 -19.4L-90.7 -19.7L-90.5 -19.9L-90.4 -21.0L-89.8 -21.3L-88.5 -21.6L-87.3 -21.4L-87.2 -21.5L-87.4 -21.6L-87.0 -21.6L-86.8 -21.4L-86.8 -21.0L-87.4 -20.2L-87.4 -19.9L-87.7 -19.6L-87.4 -19.6L-87.7 -19.4L-87.5 -19.3L-87.9 -18.3L-88.1 -18.5L-88.0 -18.8L-88.4 -18.4L-88.1 -18.2L-88.3 -17.6L-88.3 -16.6L-88.9 -15.9L-88.6 -15.8L-88.6 -16.0L-88.1 -15.7L-87.7 -15.9L-86.9 -15.8L-86.4 -15.8L-86.0 -16.0L-85.5 -15.9L-85.0 -16.0L-84.3 -15.8L-83.8 -15.4L-84.1 -15.5L-84.1 -15.4L-83.8 -15.2L-83.5 -15.2L-83.6 -15.4L-83.4 -15.2L-83.2 -15.0L-83.4 -14.8L-83.2 -14.3L-83.5 -13.7L-83.5 -12.4L-83.6 -12.5L-83.6 -12.7L-83.8 -12.5L-83.7 -12.0L-83.8 -11.9L-83.7 -11.6L-83.9 -11.3L-83.3 -10.3L-82.8 -9.7L-82.4 -9.4L-82.3 -9.2L-82.2 -9.2L-82.2 -9.0L-82.1 -8.9L-81.8 -9.0L-81.9 -9.1L-81.5 -8.8L-81.1 -8.8L-79.6 -9.6L-79.1 -9.5L-77.8 -9.1L-76.8 -7.9L-76.8 -8.3L-76.9 -8.6L-76.3 -9.0L-76.0 -9.4L-75.6 -9.4L-75.5 -10.2L-75.7 -10.1L-75.4 -10.6L-74.8 -11.1L-74.3 -11.0L-74.5 -10.9L-74.4 -10.8L-74.1 -11.3L-73.3 -11.3L-72.3 -11.9L-72.1 -12.2L-71.6 -12.4L-71.3 -12.3L-71.1 -12.0L-71.4 -11.8L-72.0 -11.6L-71.6 -10.7L-72.1 -9.8L-71.6 -9.0L-71.2 -9.2L-71.1 -9.7L-71.5 -10.5L-71.5 -11.0L-70.1 -11.5L-69.8 -11.5L-69.8 -11.7L-70.2 -11.6L-70.3 -11.9L-70.0 -12.2L-69.6 -11.5L-68.8 -11.4L-68.4 -11.2L-68.1 -10.5L-66.2 -10.6L-65.9 -10.3L-65.1 -10.1L-64.2 -10.5L-63.7 -10.5L-64.3 -10.6L-61.9 -10.7L-62.4 -10.5L-62.9 -10.5L-62.7 -10.3L-62.7 -10.1L-62.5 -10.2L-62.3 -9.8L-62.1 -10.0L-61.7 -9.6L-61.8 -9.8L-61.6 -9.9L-60.8 -9.4L-61.0 -9.2L-61.2 -8.6L-61.6 -8.6L-61.3 -8.4L-60.3 -8.6L-59.7 -8.4L-58.8 -7.7L-58.5 -7.3L-58.7 -6.4L-58.4 -6.9L-58.0 -6.8L-57.2 -6.2L-57.2 -5.5L-57.0 -6.0L-55.9 -5.7L-55.8 -6.0L-54.4 -5.9L-54.1 -5.8L-54.2 -5.4L-53.8 -5.8L-52.9 -5.4L-52.3 -4.9L-52.3 -4.8L-52.2 -4.9L-52.1 -4.7L-52.0 -4.4L-51.8 -4.6L-51.7 -4.1L-51.5 -4.3L-51.2 -4.1L-50.7 -2.1L-50.5 -1.8L-50.0 -1.7L-49.9 -1.2L-50.8 -0.2L-51.3 0.1L-52.0 1.4L-52.7 1.6L-51.9 1.6L-50.9 0.9L-50.7 1.8L-50.4 2.0L-49.3 1.7L-49.6 2.7L-49.2 1.9L-48.7 1.5L-48.5 1.6L-48.4 1.5L-48.5 1.1L-48.0 0.7L-48.0 13.0L-76.5 13.0L-76.8 12.3L-77.2 12.1L-77.2 11.7L-77.6 11.3L-78.8 8.6L-79.4 7.8L-79.8 7.1L-80.1 6.7L-81.1 6.1L-81.2 5.9L-80.9 5.8L-80.9 5.6L-81.3 4.7L-81.2 4.2L-80.8 3.7L-80.0 3.2L-79.7 2.6L-79.8 2.1L-79.9 2.5L-80.0 2.6L-80.0 2.4L-80.3 2.7L-81.0 2.2L-80.8 2.1L-80.9 1.1L-80.6 0.8L-80.5 0.6L-80.3 0.6L-80.5 0.4L-80.0 -0.2L-80.1 -0.8L-78.9 -1.2L-78.9 -1.5L-79.0 -1.6L-78.8 -1.8L-78.6 -1.8L-78.6 -2.4L-77.8 -2.7L-77.1 -3.9L-77.3 -3.9L-77.3 -4.1L-77.4 -3.9L-77.4 -4.2L-77.5 -4.2L-77.3 -4.7L-77.4 -5.3L-77.5 -5.5L-77.2 -5.8L-77.5 -6.2L-77.4 -6.6L-78.2 -7.5L-78.4 -8.1L-78.1 -8.4L-77.8 -8.1L-78.1 -8.5L-78.2 -8.4L-78.4 -8.5L-78.4 -8.4L-78.6 -8.7L-79.2 -9.0L-79.5 -9.0L-79.7 -8.6L-80.5 -8.2L-80.0 -7.5L-80.4 -7.3L-80.8 -7.2L-81.1 -7.9L-81.3 -7.6L-81.5 -7.7L-81.7 -8.1L-82.2 -8.3L-82.8 -8.3L-82.9 -8.1L-83.3 -8.7L-83.5 -8.7L-83.3 -8.4L-83.6 -8.5L-83.7 -8.6L-83.6 -8.8L-83.7 -9.2L-84.6 -9.6L-84.7 -9.9L-85.0 -10.1L-85.3 -10.3L-84.9 -9.8L-85.1 -9.6L-85.7 -10.0L-85.8 -10.3L-85.7 -10.7L-85.9 -10.9L-85.7 -11.1L-87.7 -12.9L-87.6 -13.0L-87.3 -12.9L-87.5 -13.4L-87.8 -13.4L-88.0 -13.2L-88.7 -13.3L-88.5 -13.2L-90.5 -13.9L-91.4 -14.0L-92.3 -14.6L-93.9 -16.1L-94.4 -16.3L-94.0 -16.0L-94.7 -16.2L-94.6 -16.3L-94.8 -16.3L-94.9 -16.4L-95.0 -16.3L-94.8 -16.2L-95.0 -16.2L-95.0 -27.0Z';   /* contours simplifiés, d'après Natural Earth (domaine public) */
  function chem(d, f, s, w, o) { return '<path d="' + d + '" fill="' + f + '" stroke="' + s + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"' + (o || '') + '/>'; }
  function boite(x, y, w, h, f, s, e, r) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(Math.max(0, w)) + '" height="' + f1(Math.max(0, h)) + '" rx="' + (r || 0) + '" fill="' + f + '" stroke="' + (s || 'none') + '" stroke-width="' + (e || 0) + '"/>'; }
  function rond(x, y, r, f, s, e) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + e + '"' : '') + '/>'; }
  function estLarge(el) { return !el.clientWidth || el.clientWidth > 480; }
  function vect(T, x, y, l, i, c, z) { z = (z || 18) * (T.zt || 1); return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z) + '" fill="' + c + '" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + l + (i ? '<tspan font-size="' + f1(z * .68) + '" dy="' + f1(z * .22) + '">' + i + '</tspan>' : '') + '</text>' + fleche(x - z * (i ? .28 + i.length * .17 : .38), y - z * .92, x + z * (i ? .3 - i.length * .05 : .42), y - z * .92, c, T.ep * .9); }
  function bornes(x, a, b) { return Math.max(a, Math.min(b, x)); }
  /* glisser un point du dessin */
  function glisser(svg, prend, bouge, fin) {
    var k = null; function pt(e) { var m = svg.getScreenCTM(), p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; p = p.matrixTransform(m.inverse()); return [p.x, p.y]; }
    svg.addEventListener('pointerdown', function (e) { var p = pt(e); k = prend(p[0], p[1]); if (k !== null) { e.preventDefault(); svg.setPointerCapture(e.pointerId); bouge(k, p[0], p[1]); } });
    svg.addEventListener('pointermove', function (e) { if (k === null) { return; } var p = pt(e); bouge(k, p[0], p[1]); });
    ['pointerup', 'pointercancel'].forEach(function (n) { svg.addEventListener(n, function () { if (k !== null) { k = null; if (fin) { fin(); } } }); });
  }
  function lerp(a, b, k) { return a + (b - a) * k; }
  /* couleurs : temps et période orange (T.b), espace et longueur d'onde turquoise (lam), point suivi rouge (T.imp) */
  function lam(T) { return T.blur ? '#73fdea' : '#0E8F86'; }
  function it(T, x, y, s, z, c, a) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z * (T.zt || 1)) + '" fill="' + c + '" text-anchor="' + (a || 'middle') + '" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + s + '</text>'; }
  function tiret(T) { return ' stroke-dasharray="4 5"'; }
  function deuxf(x1, x2, y, c, w) { var m = (x1 + x2) / 2; return fleche(m, y, x1, y, c, w) + fleche(m, y, x2, y, c, w); }
  function ligne(P) { return 'M' + P.map(function (p) { return f1(p[0]) + ' ' + f1(p[1]); }).join('L'); }
  function bosse(u) { return u <= 0 || u >= 1 ? 0 : Math.pow(Math.sin(Math.PI * u), 2); }
  function clic(el, T, f) { el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } f(b); if (T.reveil) { T.reveil(); } }); }
  function montage(el, T, haut, alt, bas) { el.innerHTML = haut + '<svg class="le-svg on-large" role="img" aria-label="' + alt + '"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bas + '</div>'; }

  /* ---------- une chaîne de boules et de ressorts ---------- */
  On.chaine = function (el, T) {
    var m = 0, t = 9, go = 0, L, W, H, der = '', vu = 0, N = 21, C = 5.2, D = 1.1;
    montage(el, T, choixDe(T, 'm', ['de haut en bas', 'd\u2019avant en arrière']), 'Une chaîne de boules reliées par des ressorts, secouée à son extrémité gauche', bouton(T.go, 'data-n="1"', 'Secouer'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function s(i) { return bosse((t - i / C) / D); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 236 : 220; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', n = L ? N : 13, dx = (W - (L ? 80 : 50)) / (n - 1), x0 = L ? 40 : 25, y0 = 146, k = L ? 10 : 6, P = [], i, j, r = L ? 9 : 8;
      for (i = 0; i < n; i++) { P.push(m ? [x0 + i * dx + s(i) * dx * 1.05, y0] : [x0 + i * dx, y0 - 74 * s(i)]); }
      b += trait(14, y0, W - 14, y0, T.gris, T.ep, ' stroke-dasharray="2 7"');
      for (i = 1; i < n; i++) {
        var A = P[i - 1], B = P[i], d = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / d, uy = (B[1] - A[1]) / d, Z = [A], q;
        for (j = 1; j < 8; j++) { q = r + (d - 2 * r) * j / 8; Z.push([A[0] + ux * q - uy * (j % 2 ? 4.5 : -4.5), A[1] + uy * q + ux * (j % 2 ? 4.5 : -4.5)]); }
        Z.push(B); b += chem(ligne(Z), 'none', T.trait, T.ep);
      }
      if (m) { b += trait(P[k][0] * 0 + x0 + k * dx, y0 + 26, x0 + k * dx + dx * 1.05, y0 + 26, T.imp, T.eps); } else { b += trait(x0 + k * dx, y0, x0 + k * dx, y0 - 74, T.imp, T.ep, tiret(T)); }
      P.forEach(function (p, a) { b += rond(p[0], p[1], a === k ? r + 2 : r, a === k ? T.imp : T.blur ? T.fa : '#fff', T.blur ? T.surno : T.courbe, T.eps); });
      var f = t - .5 * D, X = x0 + f * C * dx; if (go && X > x0 + 10 && X < W - 40) { b += fleche(X - 24, m ? 96 : 40, X + 34, m ? 96 : 40, T.txt, T.epd) + txt(T, X, m ? 82 : 26, 'onde', 15, T.txt); }
      b += txt(T, x0 + k * dx, y0 + (m ? 52 : 40), s(k) > .02 ? 'elle bouge' : f * C > k && (go || t < 8) ? 'de retour à sa place' : 'au repos', 15, T.imp);
      svg.innerHTML = b;
      var g = !go && t > 8 ? 'Chaque boule n\u2019est reliée qu\u2019à ses deux voisines.' : f * C > k + 3 ? 'L\u2019onde s\u2019en va. La boule rouge, elle, est revenue <b>à sa place</b>.' : 'Chaque boule entraîne la suivante, un peu plus tard.';
      if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (estLarge(el) !== L) { dessin(); } if (!go) { return false; } t += CALME ? .4 : dt; var n = L ? N : 13; if (t > n / C + D) { go = 0; t = 7; if (!vu) { vu = 1; if (T.suite) { T.suite(); } } } dessin(); return !!go; }
    clic(el, T, function (b) { if (b.hasAttribute('data-m')) { m = +b.getAttribute('data-m'); actif(el, 'm', m); go = 0; t = 9; } if (b.hasAttribute('data-n')) { t = 0; go = 1; } dessin(); });
    actif(el, 'm', 0); dessin(); return { pas: pas, etat: function () { return m + ' ' + t.toFixed(2); } };
  };

  /* ---------- retard entre deux points d'une corde ---------- */
  On.retard = function (el, T) {
    var a = 0, m = 0, t = 0, go = 0, fini = 0, L, W, H, der = '', vu = {}, dit = 0, D = .36, CE = [2, 4], AB = 2, xA = .8;
    montage(el, T, choixDe(T, 'a', ['petite secousse', 'grande secousse']) + choixDe(T, 'm', ['corde peu tendue', 'corde très tendue']), 'Une secousse passe en A puis en B sur une corde, et les mouvements de A et B sont enregistrés', bouton(T.go, 'data-n="1"', 'Secouer'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function y(x, q) { return (a ? 1 : .42) * bosse((q - x / CE[m]) / D); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 346 : 380; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', x0 = 20, k = (W - 44) / 4, y0 = 100, P = [], i, X = function (x) { return x0 + x * k; }, xB = xA + AB, tA = xA / CE[m] + D / 2, tB = xB / CE[m] + D / 2, tm = 2.2, gx = L ? 92 : 48, gw = W - gx - 26, G = function (q) { return gx + q / tm * gw; }, c = [T.imp, T.a];
      for (i = 0; i <= 200; i++) { P.push([X(i / 50), y0 - 62 * y(i / 50, go || fini ? t : -1)]); }
      b += chem(ligne(P), 'none', T.courbe, T.epd * 1.3);
      [xA, xB].forEach(function (x, j) { b += trait(X(x), y0 + 12, X(x), y0 + 28, T.gris, T.ep) + rond(X(x), y0 - 62 * y(x, go || fini ? t : -1), 8, c[j], T.blur ? T.surno : '#fff', T.eps) + txt(T, X(x) + (j ? 14 : -14), y0 + 30, 'AB'[j], 18, c[j], j ? 'start' : 'end'); });
      b += deuxf(X(xA) + 2, X(xB) - 2, y0 + 22, lam(T), T.eps) + txt(T, (X(xA) + X(xB)) / 2, y0 + 44, 'd = 2,0 m', 16, lam(T));
      [xA, xB].forEach(function (x, j) {
        var yy = (L ? 228 : 244) + j * (L ? 78 : 84), Q = [], q, z = fini ? tm : t; b += fleche(gx, yy, W - 12, yy, T.trait, T.ep) + it(T, gx - (L ? 30 : 24), yy + 2, 'y<tspan font-size="68%" dy="4">' + 'AB'[j] + '</tspan>', 19, c[j]);
        if (go || fini) { for (q = 0; q <= Math.min(z, tm); q += .01) { Q.push([G(q), yy - 46 * y(x, q)]); } if (Q.length > 1) { b += chem(ligne(Q), 'none', c[j], T.epd); } }
        if (j) { b += txt(T, W - 14, yy + 22, 't', 15, T.gris, 'end'); }
      });
      var u = L ? 306 : 328; if ((go && t > tA) || fini) { b += trait(G(tA), u - 124 + (L ? 0 : -6), G(tA), u + 14, T.b, T.ep, tiret(T)); } if ((go && t > tB) || fini) { b += trait(G(tB), u - 60, G(tB), u + 14, T.b, T.ep, tiret(T)) + deuxf(G(tA) + 1, G(tB) - 1, u + 12, T.b, T.eps) + txt(T, (G(tA) + G(tB)) / 2, u + 34, '\u0394t = ' + dec(AB / CE[m], m ? 2 : 1) + ' s', 16, T.b); }
      svg.innerHTML = b;
      var g = fini ? (dit === 1 ? 'Secouer plus fort ne change rien au retard. Seule la <b>corde</b> compte.' : 'c = d / \u0394t = 2,0 / ' + dec(AB / CE[m], m ? 2 : 1) + ' = <b>' + dec(CE[m], 1) + '&nbsp;m/s</b>.') : go ? 'B refait le mouvement de A, plus tard.' : 'Deux points A et B de la corde sont enregistrés.';
      if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (estLarge(el) !== L) { dessin(); } if (!go) { return false; } t += CALME ? .5 : dt * .8; if (t > 2.3) { go = 0; fini = 1; vu[a + '' + m] = 1; dit = vu['0' + m] && vu['1' + m] && !vu['d' + m] ? 1 : 0; if (dit) { vu['d' + m] = 1; } if (dit === 1 && T.suite) { T.suite(); } } dessin(); return !!go; }
    clic(el, T, function (b) { if (b.hasAttribute('data-a')) { a = +b.getAttribute('data-a'); actif(el, 'a', a); go = fini = 0; } if (b.hasAttribute('data-m')) { m = +b.getAttribute('data-m'); actif(el, 'm', m); go = fini = 0; } if (b.hasAttribute('data-n')) { t = 0; go = 1; fini = 0; } dessin(); });
    actif(el, 'a', 0); actif(el, 'm', 0); dessin(); return { pas: pas, etat: function () { return t.toFixed(2) + ' ' + CE[m]; } };
  };

  /* ---------- localiser un séisme avec trois stations ---------- */
  On.epicentre = function (el, T) {
    var S = [['Venezuela', 10.49, -66.83], ['Haïti', 18.54, -72.32], ['Guadeloupe', 16.27, -61.5]], E, n = 0, r = 0, L, W, H, der = '', vu = 0, prem = T.blur ? 1 : 0, CP = 8.7, CS = 4.7;
    montage(el, T, '', 'Carte du nord de l\u2019Amérique du Sud avec trois stations sismiques', bouton(T.go, 'data-n="1"', 'Interroger une station') + bouton(T.bt, 'data-n="0"', 'Autre séisme'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), bt = $(el, '[data-n="1"]');
    function rad(x) { return x * Math.PI / 180; }
    function dist(a, b) { var u = Math.sin(rad(a[0])) * Math.sin(rad(b[0])) + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.cos(rad(a[1] - b[1])); return 6371 * Math.acos(Math.min(1, u)); }
    function tire() { var A = [[-2.2, -77], [8.4, -82.8], [13.2, -88.9], [-7.6, -74.4], [12.4, -71.5], [17.6, -83], [5.2, -76.2]], k; if (prem) { prem = 0; E = A[0]; } else { do { k = A[Math.floor(Math.random() * A.length)]; } while (k === E); E = k; } n = 0; r = 0; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 400 : 560; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var k = L ? 10.4 : 9.4, mw = 41 * k, mh = 36 * k, X = function (o) { return (o + 93) * k + 4; }, Y = function (q) { return (24 - q) * k + 4; }, id = 'on' + (L ? 'c' : 'd') + (T.blur ? 'p' : 'q'), b, co = [T.imp, T.a, T.b], j, D = S.map(function (s) { return dist([s[1], s[2]], E); });
      b = '<clipPath id="' + id + '"><rect x="4" y="4" width="' + f1(mw) + '" height="' + f1(mh) + '" rx="10"/></clipPath><g clip-path="url(#' + id + ')">' + boite(4, 4, mw, mh, T.blur ? '#2b6ea3' : '#E3F1FB', 'none', 0, 10) + '<g transform="translate(' + f1(X(0)) + ' ' + f1(Y(0)) + ') scale(' + k + ')"><path d="' + TERRE + '" fill="' + (T.blur ? '#e9d9a8' : '#F4EBD3') + '" stroke="' + (T.blur ? '#17242b' : '#B9A57A') + '" stroke-width="' + (T.blur ? .12 : .08) + '" stroke-linejoin="round"/></g>';
      S.forEach(function (s, i) {
        if (i < n) { var q = (i === n - 1 ? r : 1) * D[i] / 6371, P = [], a, la = rad(s[1]), lo = rad(s[2]), z; for (a = 0; a <= 72; a++) { z = rad(a * 5); var y = Math.asin(Math.sin(la) * Math.cos(q) + Math.cos(la) * Math.sin(q) * Math.cos(z)); P.push([X((lo + Math.atan2(Math.sin(z) * Math.sin(q) * Math.cos(la), Math.cos(q) - Math.sin(la) * Math.sin(y))) * 180 / Math.PI), Y(y * 180 / Math.PI)]); } b += chem(ligne(P) + 'Z', 'none', T.blur && i === 1 ? '#0b4f86' : T.blur ? ['#c8281a', '', '#a85000'][i] : co[i], T.epd * 1.1); }
      });
      if (n === 3 && r === 1) { var ex = X(E[1]), ey = Y(E[0]); b += '<path d="M' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var a = -Math.PI / 2 + i * Math.PI / 5, h = i % 2 ? 5.5 : 13; return f1(ex + h * Math.cos(a)) + ' ' + f1(ey + h * Math.sin(a)); }).join('L') + 'Z" fill="' + T.fl1 + '" stroke="' + (T.blur ? '#17242b' : '#334155') + '" stroke-width="1.6"/>'; }
      S.forEach(function (s, i) { var x = X(s[2]), y = Y(s[1]); b += '<path d="M' + f1(x) + ' ' + f1(y - 9) + 'l9 15h-18Z" fill="' + co[i] + '" stroke="' + (T.blur ? '#17242b' : '#fff') + '" stroke-width="1.6"/>' + txt({ zt: 1, gras: 700 }, x + (i === 2 ? -4 : i ? -16 : 0), y + (i === 0 ? 24 : i === 1 ? -14 : -14), i + 1, 16, T.blur && i ? '#fff8e8' : '#17242b'); });
      b += '</g>';
      var bx = L ? mw + 26 : 14, by = L ? 34 : mh + 40, pw = L ? W - bx - 14 : W - 32, ph = L ? 122 : 60, G = function (q) { return bx + 8 + q / 330 * (pw - 20); };
      S.forEach(function (s, i) {
        var y = by + i * ph, d = D[i] / CS - D[i] / CP, on = i < n, P = [], q, u, a0; b += txt(T, bx, y, (i + 1) + '. ' + s[0], 15, co[i], 'start');
        if (!on) { b += trait(bx, y + (L ? 36 : 22), bx + pw - 6, y + (L ? 36 : 22), T.gris, T.ep, tiret(T)); return; }
        a0 = L ? 15 : 10; var yy = y + (L ? 34 : 22);
        for (q = -14; q <= 316; q += 1.5) { u = q < 0 ? .04 : q < d ? .5 * Math.exp(-q / 60) + .1 : 1.0 * Math.exp(-(q - d) / 70) + .1; P.push([G(q + 14), yy - a0 * u * Math.sin(q * 1.9 + i) * (.65 + .35 * Math.sin(q * .73 + i))]); }
        b += chem(ligne(P), 'none', co[i], T.ep);
        if (L) { b += trait(G(14), yy + 8, G(14), yy + 30, T.gris, T.ep) + trait(G(14 + d), yy + 8, G(14 + d), yy + 30, T.gris, T.ep) + deuxf(G(14), G(14 + d), yy + 26, T.txt, T.ep) + txt(T, G(14 + d / 2), yy + 44, dec(d, 0) + ' s', 15, T.txt) + txt(T, bx + pw - 4, yy + 44, dec(D[i] / 10, 0) + '0 km', 15, co[i], 'end') + txt(T, G(14) - 1, yy - 17, 'P', 13, T.gris) + txt(T, G(14 + d) - 1, yy - 17, 'S', 13, T.gris); }
        else { b += txt(T, W - 18, y, dec(d, 0) + ' s, donc ' + dec(D[i] / 10, 0) + '0 km', 15, T.txt, 'end'); }
      });
      svg.innerHTML = b; bt.disabled = n === 3; bt.style.opacity = n === 3 ? .4 : 1;
      var g = ['Chaque station reçoit d\u2019abord les ondes P, puis les ondes S.', 'L\u2019écart entre P et S donne la <b>distance</b>, pas la direction&nbsp;: le séisme est quelque part sur ce cercle.', 'Deux cercles se coupent en deux points. Il en faut un de plus.', 'Un seul point est commun aux trois cercles&nbsp;: c\u2019est l\u2019<b>épicentre</b>.'][n];
      if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (estLarge(el) !== L) { dessin(); } if (!n || r >= 1) { return false; } r = Math.min(1, r + (CALME ? 1 : dt / 1.3)); if (r >= 1 && n === 3 && !vu) { vu = 1; if (T.suite) { T.suite(); } } dessin(); return r < 1; }
    clic(el, T, function (b) { if (b.getAttribute('data-n') === '1') { if (n < 3) { n++; r = 0; } } else { tire(); } dessin(); });
    tire(); dessin(); return { pas: pas, etat: function () { return n + ' ' + S.map(function (s) { var d = dist([s[1], s[2]], E); return d.toFixed(0) + '/' + (d / CS - d / CP).toFixed(0); }).join(' '); } };
  };

  /* ---------- photographie de la corde et film d'un point ---------- */
  On.double = function (el, T) {
    var f = .5, m = 0, t = 0, L, W, H, der = '', vu = 0, CE = [1, 2], xM = 1, TT = 4;
    montage(el, T, choixDe(T, 'm', ['corde peu tendue', 'corde très tendue']), 'En haut, la corde à un instant donné ; en bas, le mouvement du point rouge au cours du temps', '<label class="le-cur"><span>fréquence</span><input type="range" min="0.5" max="2" value="0.5" step="0.25" data-prevent-swipe aria-label="fréquence de la source"></label>');
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function y(x, q) { return Math.sin(2 * Math.PI * (f * q - x * f / CE[m])); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 372 : 400; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', x0 = L ? 60 : 30, w = W - x0 - 30, X = function (x) { return x0 + x / 5 * w; }, G = function (q) { return x0 + q / TT * w; }, yh = L ? 104 : 112, yb = L ? 290 : 308, A = 40, P = [], Q = [], R = [], i, la = CE[m] / f, pe = 1 / f, tc = t % TT, c;
      for (i = 0; i <= 260; i++) { P.push([X(i / 52), yh - A * y(i / 52, t)]); Q.push([G(i / 65), yb - A * y(xM, i / 65)]); if (i / 65 <= tc) { R.push([G(i / 65), yb - A * y(xM, i / 65)]); } }
      b += txt(T, x0 - 6, yh - A - (L ? 38 : 48), 'photographie de la corde', 15, lam(T), 'start') + fleche(x0, yh + A + 12, W - 8, yh + A + 12, T.trait, T.ep) + it(T, W - 14, yh + A + 32, 'x', 17, T.gris);
      for (i = 1; i <= 4; i++) { b += trait(X(i), yh + A + 8, X(i), yh + A + 16, T.gris, T.ep) + txt(T, X(i), yh + A + 32, i + ' m', 13, T.gris); }
      b += chem(ligne(P), 'none', T.blur ? '#73fdea' : T.courbe, T.epd * 1.2);
      /* crêtes de part et d'autre d'une longueur d'onde, qui avancent avec l'onde */
      c = ((f * t - .25) % 1 + 1) % 1 * la; while (c < 1.15) { c += la; } if (c + la <= 5.02) { b += trait(X(c), yh - A - 4, X(c), yh - A - 22, lam(T), T.ep) + trait(X(c + la), yh - A - 4, X(c + la), yh - A - 22, lam(T), T.ep) + deuxf(X(c), X(c + la), yh - A - 14, lam(T), T.eps) + it(T, X(c + la / 2), yh - A - 22, '\u03bb', 19, lam(T)); }
      b += trait(X(xM), yh - A - 4, X(xM), yh + A + 4, T.imp, T.ep, tiret(T)) + rond(X(xM), yh - A * y(xM, t), 8, T.imp, T.blur ? T.surno : '#fff', T.eps) + rond(X(0), yh - A * y(0, t), 6, T.gris);
      b += txt(T, x0 - 6, yb - A - (L ? 34 : 46), 'film du point rouge', 15, T.b, 'start') + fleche(x0, yb + A + 12, W - 8, yb + A + 12, T.trait, T.ep) + it(T, W - 14, yb + A + 32, 't', 17, T.gris);
      for (i = 1; i <= 3; i++) { b += trait(G(i), yb + A + 8, G(i), yb + A + 16, T.gris, T.ep) + txt(T, G(i), yb + A + 32, i + ' s', 13, T.gris); }
      b += chem(ligne(Q), 'none', T.b, T.ep, ' opacity=".35"') + (R.length > 1 ? chem(ligne(R), 'none', T.b, T.epd * 1.2) : '') + rond(G(tc), yb - A * y(xM, tc), 8, T.imp, T.blur ? T.surno : '#fff', T.eps);
      c = (((.25 + xM * f / CE[m]) % 1 + 1) % 1) / f; if (c < pe * .02) { c += pe; } if (c + pe > TT) { c = 0; }
      while (L && G(c) < x0 + 170 && c + 2 * pe <= TT) { c += pe; }
      b += trait(G(c), yb - A - 4, G(c), yb - A - 22, T.b, T.ep) + trait(G(c + pe), yb - A - 4, G(c + pe), yb - A - 22, T.b, T.ep) + deuxf(G(c), G(c + pe), yb - A - 14, T.b, T.eps) + it(T, G(c + pe / 2), yb - A - 22, 'T', 18, T.b);
      svg.innerHTML = b;
      var g = '<span class="nb"><i>f</i> = ' + dec(f, 2) + '&nbsp;Hz</span>, <span class="nb"><i>T</i> = ' + dec(pe, 2) + '&nbsp;s</span>, <span class="nb"><i>\u03bb</i> = ' + dec(la, 2) + '&nbsp;m</span>&nbsp;: <span class="nb"><i>\u03bb</i> / <i>T</i> = <b>' + dec(CE[m], 1) + '&nbsp;m/s</b></span>';
      if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (CALME) { return false; } t += dt * .7; if (t > 40) { t -= 40; } dessin(); return true; }
    $(el, 'input').addEventListener('input', function (e) { f = +e.target.value; if (f >= 1 && !vu) { vu = 1; if (T.suite) { T.suite(); } } dessin(); if (T.reveil) { T.reveil(); } });
    clic(el, T, function (b) { m = +b.getAttribute('data-m'); actif(el, 'm', m); dessin(); });
    actif(el, 'm', 0); dessin(); return { pas: pas, etat: function () { return f + ' ' + CE[m] / f; } };
  };

  /* ---------- le son : des molécules qui oscillent ---------- */
  On.son = function (el, T) {
    var m = 0, t = 0, L, W, H, der = '', vu = 0, s0 = 0, M = [], i, g = 7; function R() { g = (g * 16807) % 2147483647; return g / 2147483647; }
    for (i = 0; i < 620; i++) { M.push([R(), R()]); }
    montage(el, T, choixDe(T, 'm', ['son grave', 'son aigu']), 'Un haut-parleur fait vibrer l\u2019air ; en dessous, la pression le long du tuyau', '');
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 300 : 304; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var la = (L ? 260 : 170) / (m ? 2 : 1), c = L ? 118 : 84, x0 = L ? 62 : 46, w = W - x0 - 14, A = la * .085, ph = function (x) { return 2 * Math.PI * (x - c * t) / la; }, u = function (x) { return A * Math.sin(ph(x)); }, b = '', y1 = 18, h = 118, k, P = [], hp = x0 + u(0);
      b += boite(x0 - 16, y1, w + 26, h, T.blur ? '#ffffff14' : '#F6FAFD', T.gris, T.ep, 6);
      M.forEach(function (p, j) { if (!L && j > 380) { return; } var x = p[0] * w, X = x0 + 6 + x + u(x); if (X < W - 6) { b += '<circle cx="' + f1(X) + '" cy="' + f1(y1 + 7 + p[1] * (h - 14)) + '" r="2.3" fill="' + T.gaz + '"/>'; } });
      b += boite(hp - 5, y1 + 6, 6, h - 12, T.txt, 'none', 0, 2) + chem('M12 ' + (y1 + 40) + 'h12l' + f1(hp - 30) + ' -30v98l-' + f1(hp - 30) + ' -30h-12Z', T.blur ? '#ffffff2e' : '#E2E8F0', T.courbe, T.eps);
      var xr = w * .56, xm = x0 + 6 + xr; b += trait(xm - A, y1 + h + 10, xm + A, y1 + h + 10, T.imp, T.epd) + rond(xm + u(xr), y1 + h / 2, 7, T.imp, T.blur ? T.surno : '#fff', T.eps);
      var yp = 226; b += fleche(x0, yp, W - 8, yp, T.trait, T.ep) + it(T, W - 14, yp + 20, 'x', 16, T.gris) + txt(T, x0, yp - 48, 'pression', 14, T.a, 'start');
      for (k = 0; k <= 200; k++) { P.push([x0 + k / 200 * (w - 10), yp + 32 * Math.cos(ph(k / 200 * (w - 10)))]); } b += chem(ligne(P), 'none', T.a, T.epd);
      k = c * t % la + la / 2; i = Math.max(0, Math.min(90, w - 2 * la - 4)); while (k < i) { k += la; } while (k > i + la) { k -= la; } b += trait(x0 + k, y1 + h - 2, x0 + k, yp - 34, lam(T), T.ep, tiret(T)) + trait(x0 + k + la, y1 + h - 2, x0 + k + la, yp - 34, lam(T), T.ep, tiret(T)) + deuxf(x0 + k, x0 + k + la, yp + 64, lam(T), T.eps) + it(T, x0 + k + la / 2, yp + 57, '\u03bb', 18, lam(T));
      svg.innerHTML = b;
      var q = m ? 'Deux fois plus de vibrations par seconde, une longueur d\u2019onde deux fois plus courte&nbsp;: les zones serrées avancent <b>à la même célérité</b>.' : 'Les zones serrées avancent. La molécule rouge oscille <b>sur place</b>.';
      if (q !== der) { der = q; msg.innerHTML = q; }
    }
    function pas(dt) { if (CALME) { return false; } t += dt; if (m && !vu) { s0 += dt; if (s0 > 2) { vu = 1; if (T.suite) { T.suite(); } } } dessin(); return true; }
    clic(el, T, function (b) { m = +b.getAttribute('data-m'); actif(el, 'm', m); dessin(); });
    actif(el, 'm', 0); dessin(); return { pas: pas, etat: function () { return m + ' ' + t.toFixed(1); } };
  };

  /* ---------- deux récepteurs d'ultrasons : retrouver la phase ---------- */
  On.phase = function (el, T) {
    var d = 0, t = 0, L, W, H, der = '', vu = 0, LA = 8.5;
    montage(el, T, '', 'Un émetteur d\u2019ultrasons, deux récepteurs et l\u2019écran de l\u2019oscilloscope', '<label class="le-cur"><span>distance <i>d</i></span><input type="range" min="0" max="36" value="0" step="0.5" data-prevent-swipe aria-label="distance entre les deux récepteurs en millimètres"></label>');
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 322 : 420; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', k = L ? 8 : 6.4, l = LA * k, x0 = 46, x1 = L ? 114 : 100, n = d / LA, e = Math.abs(n - Math.round(n)) < .045, N = Math.round(n), y0 = 96, i, r, c = [T.blur ? '#ffe27a' : '#C2590A', T.blur ? '#73fdea' : '#0E8F86'], xr = [x1 + 10, x1 + 10 + d * k], op = N * LA, tm = l * .25;
      /* fronts d'onde : des crêtes séparées d'une longueur d'onde */
      b += '<clipPath id="onph' + (T.blur ? 'p' : 'q') + '"><rect x="' + x0 + '" y="26" width="' + (W - x0 - 8) + '" height="116"/></clipPath><g clip-path="url(#onph' + (T.blur ? 'p' : 'q') + ')">';
      for (i = -1; i < 12; i++) { r = (i + (t * .5) % 1) * l + (x1 + 10 - x0) % l; if (r > 4) { var a = Math.min(1.2, Math.asin(Math.min(1, 62 / r))); b += '<path d="M' + f1(x0 + r * Math.cos(a)) + ' ' + f1(y0 - r * Math.sin(a)) + 'A' + f1(r) + ' ' + f1(r) + ' 0 0 1 ' + f1(x0 + r * Math.cos(a)) + ' ' + f1(y0 + r * Math.sin(a)) + '" fill="none" stroke="' + T.a + '" stroke-width="' + T.eps + '" opacity=".6"/>'; } }
      b += '</g>' + boite(10, y0 - 20, 34, 40, T.metal, T.blur ? T.surno : '#475569', T.eps, 5) + txt(T, 8, y0 + 40, 'émetteur', 14, T.gris, 'start');
      [0, 1].forEach(function (j) { var y = y0 + (j ? 24 : -24); b += boite(xr[j], y - 13, 30, 26, T.blur ? T.surno : '#fff', c[j], T.epd, 5) + rond(xr[j], y, 6, c[j]) + txt(T, xr[j] + 17, y + 6, j + 1, 14, c[j]); });
      if (d > 0) { b += trait(xr[0], y0 + 2, xr[0], y0 + 62, T.gris, T.ep, tiret(T)) + trait(xr[1], y0 + 40, xr[1], y0 + 62, T.gris, T.ep, tiret(T)) + (d * k > 20 ? deuxf(xr[0], xr[1], y0 + 56, lam(T), T.eps) : ''); } i = xr[1] + (T.zt ? 120 : 106) > W; b += txt(T, i ? (xr[0] + xr[1]) / 2 : xr[1] + 10, y0 + (i ? 77 : 62), 'd = ' + dec(d, 1) + ' mm', 16, lam(T), i ? 'middle' : 'start');
      var ox = L ? 150 : 20, oy = L ? 180 : 184, ow = L ? 400 : 360, oh = L ? 134 : 220, P, q; b += boite(ox, oy, ow, oh, T.blur ? '#0f2a22' : '#F4FAF6', T.blur ? '#dff1fa' : '#64748B', T.eps, 8);
      for (i = 1; i < 10; i++) { b += trait(ox + i * ow / 10, oy + 4, ox + i * ow / 10, oy + oh - 4, T.blur ? '#ffffff1f' : '#D5E5DB', 1); } for (i = 1; i < 6; i++) { b += trait(ox + 4, oy + i * oh / 6, ox + ow - 4, oy + i * oh / 6, T.blur ? '#ffffff1f' : '#D5E5DB', 1); }
      [0, 1].forEach(function (j) { P = []; for (i = 0; i <= 200; i++) { q = i / 200; P.push([ox + 6 + q * (ow - 12), oy + oh * (j ? .74 : .26) - oh * (j ? .15 : .18) * Math.sin(2 * Math.PI * (4 * q - (j ? n : 0)))]); } b += chem(ligne(P), 'none', c[j], T.epd) + txt(T, ox + (L ? -12 : 14), oy + oh * (j ? .74 : .26) + (L ? 6 : -oh * .19), j + 1, 15, c[j], L ? 'end' : 'middle'); });
      if (e) { for (i = 0; i < 4; i++) { q = (i + .25) / 4; b += trait(ox + 6 + q * (ow - 12), oy + 8, ox + 6 + q * (ow - 12), oy + oh - 8, T.ok, T.eps, tiret(T)); } }
      svg.innerHTML = b;
      var g = e && N === 0 ? 'Les deux récepteurs sont côte à côte&nbsp;: les signaux sont <b>en phase</b>.' : e ? 'De nouveau <b>en phase</b>&nbsp;: <i>d</i> = ' + (N > 1 ? N + ' <i>\u03bb</i>, donc <i>\u03bb</i> = ' + dec(d, 1) + ' / ' + N + ' = <b>' + dec(d / N, 1) + '&nbsp;mm</b>.' : '<i>\u03bb</i> = <b>' + dec(d, 1) + '&nbsp;mm</b>.') : 'Le récepteur 2 reçoit chaque crête plus tard&nbsp;: les signaux sont décalés.';
      if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (CALME) { return false; } t += dt; dessin(); return true; }
    $(el, 'input').addEventListener('input', function (z) { d = +z.target.value; if (Math.abs(d - LA) < .3 && !vu || d > LA && !vu) { vu = 1; if (T.suite) { T.suite(); } } dessin(); if (T.reveil) { T.reveil(); } });
    dessin(); return { pas: pas, etat: function () { return d + ' ' + (d / LA).toFixed(2); } };
  };

  /* habillage : aplats, traits épais ; zt : agrandissement des textes */
  var T = { txt: '#fff8e8', gris: '#c9d3d8', ok: '#9be86a', ko: '#ff7a66', fond: '#17242b', trait: '#dff1fa', bord: 'none', creux: '#ffffff26',
    ep: 1.6, eps: 2.6, epd: 3.2, gras: 800, police: 'Nunito, sans-serif', surno: '#17242b', sombre: '#17242b', vif: '#ffd84d',
    verre: '#ffffff1f', verre2: '#ffffff26', vtr: '#dff1fa', liq: '#62baff', eauf: '#62baff77', eaufl: '#8fcdff', metal: '#a9b7be', chauffe: '#c2553f', tchauffe: '#17242b', ponce: '#fff8e8', tuyau: '#ffab73', filtrat: '#b48ae6', joint: '#ff7a66', papier: '#fff8e8', cristal: '#ffe27a', tcristal: '#17242b', rouge: '#ff5a4a', eluant: '#9be86a77', plaque: '#fff8e8', organ: '#ffd84d', cp: '#ff6a5c', cm: '#5fb4ff', ch: '#dcc0ff', fch: '#8a5fd0', u: '#9be86a', mas: '#ffd84d', tmas: '#17242b', gaz: '#8fd0ff', gz2: '#ff9a8c', eau: '#4aa6f0', huile: '#e9c95a', miel: '#e08a2c', merc: '#b8c4cc', air: '#ffffff14', joi: '#17242b', mer: '#5fb4ff', ter2: '#8fd36a', cC: '#2f3d45', cH: '#fff8e8', cO: '#ff6a5c', cT: '#17242b', fl1: '#ffd84d', fl2: '#ff8a3c', fl3: '#5fb4ff', tache: ['#8a5fd0', '#e8702a'],
    a: '#8fcdff', fa: '#62baff', b: '#ffb86b', fb: '#ff9a4a', imp: '#ff5a4a', courbe: '#fff8e8', cour2: '#c9d3d8',
    go: 'w-go', bt: 'w-ann', seg: 'w-seg', rang: 'w-rang', msg: 'w-bilan le-m', blur: true };
  ['chaine', 'retard', 'epicentre', 'double', 'son', 'phase'].forEach(function (nom) { SonW.def(nom, { build: function (el, inst) { el.classList.add('le-w', 'on-' + nom); T.zt = 1.1; inst.s.a = On[nom](el, Object.assign({}, T)); }, tick: function (el, inst, t, dt) { inst.s.a.pas(Math.min(dt, .05)); } }); });
})();
