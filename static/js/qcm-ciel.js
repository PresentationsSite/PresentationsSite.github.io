/*
 * Comportement du shortcode qcm-ciel (voir layouts/shortcodes/qcm-ciel.html) : QCM pour voter aux doigts.
 *
 *  - un vote = un clic sur la proposition, ou la touche 1 à 5 ; il s'ajoute au décompte, la barre de progression
 *    de la proposition grandit en proportion et un compteur s'affiche ;
 *  - Maj ou Alt + clic (ou Maj + touche) retire un vote ; le bouton « ↺ votes » remet tout à zéro ;
 *  - → (ou le bouton « Voir la réponse ») révèle la bonne réponse : l'explication est un fragment reveal.js.
 */
(function () {
  'use strict';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function majVotes(q) {
    var opts = $$('.qc-opt', q), tot = 0;
    opts.forEach(function (o) { tot += (o._v || 0); });
    opts.forEach(function (o) {
      var v = o._v || 0, b = $('.qc-votes', o);
      if (!b) { b = document.createElement('span'); b.className = 'qc-votes'; o.appendChild(b); }
      b.textContent = v;
      o.classList.toggle('voted', v > 0);
      o.style.setProperty('--p', tot ? (v / tot).toFixed(3) : 0);
    });
    q.classList.toggle('has-votes', tot > 0);
  }
  function voter(q, i, delta) {
    var o = $$('.qc-opt', q)[i];
    if (!o) return;
    o._v = Math.max(0, (o._v || 0) + delta);
    majVotes(q);
  }

  function init(q) {
    if (q.dataset.pret) return;
    q.dataset.pret = '1';
    var tag = $('.qc-tag', q);
    if (tag && !$('.qc-reset', tag)) {
      var r = document.createElement('button');
      r.type = 'button'; r.className = 'qc-reset'; r.textContent = '↺ votes';
      r.title = 'Remettre le décompte à zéro';
      tag.appendChild(r);
    }
    var bonne = parseInt(q.dataset.bonne, 10) || 0;
    $$('.qc-opt', q).forEach(function (o) { o.classList.toggle('ok', parseInt(o.dataset.n, 10) === bonne); });
    majVotes(q);
  }

  function lancer() {
    $$('.qc').forEach(init);

    // touches 1 à 5 : vote (Maj : retire un vote) ; capture pour devancer les raccourcis de reveal.js
    window.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var n = parseInt(e.key, 10);
      if (!(n >= 1 && n <= 5) || !window.Reveal) return;
      var s = Reveal.getCurrentSlide(), q = s && $('.qc', s);
      if (!q || !$$('.qc-opt', q)[n - 1]) return;
      e.stopImmediatePropagation(); e.preventDefault();
      voter(q, n - 1, e.shiftKey ? -1 : 1);
    }, true);

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t.closest) return;
      var rs = t.closest('.qc-reset');
      if (rs) {
        var q0 = rs.closest('.qc');
        $$('.qc-opt', q0).forEach(function (o) { o._v = 0; });
        majVotes(q0);
        return;
      }
      var c = t.closest('.qc-opt');
      if (c) {
        var q = c.closest('.qc');
        voter(q, $$('.qc-opt', q).indexOf(c), e.altKey || e.shiftKey ? -1 : 1);
        setTimeout(function () { c.blur(); }, 0);                 // rend le clavier à reveal.js
        return;
      }
      var go = t.closest('.qc-go');
      if (go && window.Reveal) { Reveal.next(); setTimeout(function () { go.blur(); }, 0); }
    });

    // l'explication est un fragment : quand elle apparaît, la réponse est révélée
    function sync(e, on) {
      var f = e.fragment;
      if (!f || !f.classList.contains('qc-expl')) return;
      var q = f.closest('.qc');
      if (q) q.classList.toggle('revele', on);
    }
    if (window.Reveal) {
      Reveal.on('fragmentshown', function (e) { sync(e, true); });
      Reveal.on('fragmenthidden', function (e) { sync(e, false); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer); else lancer();
})();
