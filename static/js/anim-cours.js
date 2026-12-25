/* Animations des pages de cours dans une présentation (shortcode anim-cours) :
   - chargement seulement quand la diapo approche, à la bonne définition ;
   - touches transmises par l'animation (télécommande, flèches) ; bouton plein écran. */
(function () {
  'use strict';
  function pret() {
    if (!window.Reveal || !Reveal.isReady || !Reveal.isReady()) { setTimeout(pret, 120); return; }
    var cadres = Array.prototype.slice.call(document.querySelectorAll('iframe[data-ac]')), slides = Reveal.getSlides();
    var att = null;
    function charger() {
      clearTimeout(att);
      var i = slides.indexOf(Reveal.getCurrentSlide()), encore = false;
      cadres.forEach(function (f) {
        var k = slides.indexOf(f.closest('section')), d = k - i;
        if (d >= 0 && d <= 1 && !f.getAttribute('src')) {
          /* une diapo encore masquée a une largeur nulle : l'animation s'y dessinerait mal, on attend */
          if (f.offsetWidth > 0) { f.src = f.getAttribute('data-ac') + '&ech=' + Math.max(1, Reveal.getScale()).toFixed(2); } else if (d === 0) { encore = true; }
        } else if (d === 0) { f.contentWindow.postMessage({ type: 'cours-visible' }, '*');   /* retour sur la diapo : l'animation se remet à la bonne taille */
        } else if (Math.abs(d) > 10 && f.getAttribute('src')) { f.removeAttribute('src'); }   /* on libère la mémoire loin de la diapo */
      });
      if (encore) { att = setTimeout(charger, 100); }
    }
    function bientot() { clearTimeout(att); att = setTimeout(charger, 80); }   /* le temps que la diapo soit mise en page */
    cadres.forEach(function (f) { f.addEventListener('load', function () { if (f.getAttribute('src') && !f.offsetWidth) { f.removeAttribute('src'); } }); });   /* masquée pendant le chargement : à refaire au retour */
    Reveal.on('slidechanged', bientot); bientot();
    window.addEventListener('message', function (e) {
      if (!e.data || e.data.type !== 'cours-touche' || !cadres.some(function (f) { return f.contentWindow === e.source; })) { return; }
      var t = e.data.key;
      if (t === 'ArrowRight' || t === 'PageDown') { Reveal.next(); } else if (t === 'ArrowLeft' || t === 'PageUp') { Reveal.prev(); }
      else if (t === 'ArrowDown') { Reveal.down(); } else if (t === 'ArrowUp') { Reveal.up(); } else if (t === 'Escape' && !document.fullscreenElement) { Reveal.toggleOverview(); }
      window.focus();
    });
    Array.prototype.forEach.call(document.querySelectorAll('.ac-pe'), function (b) {
      b.addEventListener('click', function () { var f = b.parentNode.querySelector('iframe'); if (document.fullscreenElement) { document.exitFullscreen(); } else if (f.requestFullscreen) { f.requestFullscreen(); } });
    });
  }
  pret();
})();
