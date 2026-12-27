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

  /* Écriture d'une expression avec des vecteurs : morceaux [texte, largeur en em, italique, fléché, taille, décalage vertical, hauteur de la flèche en em, couleur].
     Les largeurs sont imposées, pour que la flèche tombe juste quelle que soit la police. anc : 'g' à gauche, 'd' à droite, sinon centré. */
  window.grapheAnime.ecrire = function (L, t, col, anc) {
    var w = L.reduce(function (s, m) { return s + m[1]; }, 0) * t, x = anc === 'g' ? 0 : anc === 'd' ? -w : -w / 2, h = '';
    L.forEach(function (m) {
      var l = m[1] * t, c = m[7] || col; if (m[0]) { h += '<text xml:space="preserve" x="' + x.toFixed(1) + '" y="0" fill="' + c + '" font-size="' + (m[4] || 1) * t + '"' + (m[5] ? ' dy="' + m[5] * t + '"' : '') + (m[2] ? ' font-style="italic"' : '') + ' textLength="' + l.toFixed(1) + '" lengthAdjust="spacingAndGlyphs">' + m[0] + '</text>'; }
      if (m[3]) { var y = -t * (m[6] || 0.82), f = Math.max(l, 0.44 * t), xc = x + l / 2 + (m[2] ? 0.05 * t : 0); h += '<path d="M' + (xc - f / 2 + 1) + ' ' + y + 'H' + (xc + f / 2) + 'm-7 -4.5l7 4.5l-7 4.5" fill="none" stroke="' + c + '" stroke-width="2"/>'; } x += l;
    });
    return '<g font-family="\'Times New Roman\', Times, \'Liberation Serif\', serif">' + h + '</g>';
  };
  /* pointe de flèche : t, taille en épaisseurs de trait ; r, abscisse où s'arrête le trait (la pointe finit à 10), toujours assez tôt pour qu'il ne dépasse pas des bords de la pointe */
  window.grapheAnime.pointe = function (id, c, t, r) { r = Math.min(r || 9, 9.7 - 10 / (t || 4.6)); return '<marker id="' + id + '" viewBox="0 0 10 10" refX="' + r.toFixed(2) + '" refY="5" markerWidth="' + (t || 4.6) + '" markerHeight="' + (t || 4.6) + '" orient="auto"><path d="M0 0L10 5L0 10L2.6 5Z" fill="' + c + '"/></marker>'; };
})();
