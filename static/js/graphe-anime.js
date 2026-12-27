/* Moteur des graphiques animés d'une présentation (tangente-vitesse.js, tdemi-graphe.js).
   grapheAnime(sélecteur, dessiner, durées) : dessiner(élément, n) construit le dessin et renvoie f(T), qui le met dans l'état T.
   T va de 0 à 1 à l'arrivée sur la diapositive, puis avance d'une unité à chaque fragment (.tgv-f) ; il recule quand on revient en arrière. */
(function () {
  'use strict';
  window.grapheAnime = function (sel, dessiner, DUREE) {
  (function pret() {
    if (!window.Reveal || !Reveal.isReady || !Reveal.isReady()) { setTimeout(pret, 120); return; }
    var calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, papier = /print-pdf/.test(location.search);
    var L = Array.prototype.map.call(document.querySelectorAll(sel), function (el, n) { return { s: el.closest('section'), f: dessiner(el, n), T: 0, but: 0, id: 0 }; }).filter(function (o) { return o.f; });
    var RETOUR = 450, FIN = DUREE.length;                                                    /* DUREE : ms par étape, à l'aller */
    function aller(o, but, saut) {
      o.but = but; cancelAnimationFrame(o.id);
      if (saut || calme) { o.T = but; o.f(o.T); return; }
      var av = performance.now();
      (function pas(t) {
        var dt = Math.min(60, Math.max(0, t - av)); av = t;
        if (o.T < o.but) { o.T = Math.min(o.but, o.T + dt / DUREE[Math.min(FIN - 1, Math.floor(o.T + 1e-9))]); } else { o.T = Math.max(o.but, o.T - dt / RETOUR); }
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
    L.forEach(function (o) { o.f(papier ? FIN : 0); });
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
  })();
  };
})();
