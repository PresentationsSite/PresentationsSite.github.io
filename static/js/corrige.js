/*
 * Corrigés animés : compteur de barème.
 *
 * Chaque badge <span class="pts" data-pts="0.5">+0,5 pt</span> placé dans une
 * slide compte dans le total. Le compteur (en haut à droite) affiche les points
 * déjà « distribués » : ceux des slides précédentes et ceux de la slide
 * courante dont le fragment est visible. Il suit donc la navigation dans les
 * deux sens (avancer, reculer, sauter à une slide).
 *
 * Le compteur est masqué sur les slides de classe « cg-sans-hud »
 * ({{< slide class="cg-sans-hud" >}}), par exemple le titre et le récapitulatif.
 *
 * Utilisation (dans le contenu de la présentation) :
 *   <script src="/js/corrige.js" defer></script>
 */
(function () {
  'use strict';

  function fr(x) {
    var s = (Math.round(x * 100) / 100).toString();
    return s.replace('.', ',');
  }

  function init() {
    var badges = Array.prototype.slice.call(
      document.querySelectorAll('.reveal .slides .pts[data-pts]'));
    if (!badges.length) return;

    var total = badges.reduce(function (s, b) { return s + parseFloat(b.dataset.pts); }, 0);

    var hud = document.createElement('div');
    hud.className = 'cg-hud';
    hud.innerHTML = '<span class="lab">Barème</span>' +
      '<span class="val"><b>0</b> / ' + fr(total) + ' pts</span>' +
      '<span class="piste"><span class="jauge"></span></span>';
    document.querySelector('.reveal').appendChild(hud);
    var valeur = hud.querySelector('.val b');
    var jauge = hud.querySelector('.jauge');

    var slides = Reveal.getSlides();
    badges.forEach(function (b) {
      b._slide = slides.indexOf(b.closest('section'));
    });

    var dernier = null;

    function maj() {
      var courante = Reveal.getCurrentSlide();
      var ic = slides.indexOf(courante);
      var v = 0;
      badges.forEach(function (b) {
        var p = parseFloat(b.dataset.pts);
        if (b._slide < ic) v += p;
        else if (b._slide === ic && !b.closest('.fragment:not(.visible)')) v += p;
      });
      valeur.textContent = fr(v);
      jauge.style.width = (100 * v / total) + '%';
      if (dernier !== null && v > dernier) {
        hud.classList.remove('monte');
        void hud.offsetWidth;           // relance l'animation
        hud.classList.add('monte');
      }
      dernier = v;
      hud.classList.toggle('on', !(courante && courante.classList.contains('cg-sans-hud')));
    }

    Reveal.on('slidechanged', maj);
    Reveal.on('fragmentshown', maj);
    Reveal.on('fragmenthidden', maj);
    maj();
  }

  if (!window.Reveal) return;
  if (Reveal.isReady && Reveal.isReady()) init();
  else Reveal.on('ready', init);
})();
