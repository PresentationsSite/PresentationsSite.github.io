/*
 * Comportement du shortcode qcm-ciel (voir layouts/shortcodes/qcm-ciel.html).
 * Clic sur une proposition : elle est choisie. Bouton « Voir la réponse » : la bonne réponse est
 * mise en évidence, une erreur éventuelle est signalée, l'explication s'affiche.
 */
(function () {
  'use strict';
  function init(qc) {
    if (qc.dataset.pret) return;
    qc.dataset.pret = '1';
    var bonne = parseInt(qc.dataset.bonne, 10) || 0;
    var opts = Array.prototype.slice.call(qc.querySelectorAll('.qc-opt'));
    var go = qc.querySelector('.qc-go');
    var choisie = 0;
    function blur(el) { setTimeout(function () { el.blur(); }, 0); }      // rend le clavier à reveal.js
    opts.forEach(function (o) {
      o.addEventListener('click', function () {
        if (qc.classList.contains('revele')) { blur(o); return; }
        choisie = parseInt(o.dataset.n, 10);
        opts.forEach(function (x) { x.classList.toggle('choisi', x === o); });
        blur(o);
      });
    });
    if (go) {
      go.addEventListener('click', function () {
        qc.classList.add('revele');
        opts.forEach(function (o) {
          var n = parseInt(o.dataset.n, 10);
          o.classList.toggle('ok', n === bonne);
          o.classList.toggle('ko', n === choisie && n !== bonne);
        });
        go.hidden = true;
        blur(go);
      });
    }
  }
  function lancer() { Array.prototype.forEach.call(document.querySelectorAll('.qc'), init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer); else lancer();
})();
