/* Animations des pages de cours dans une présentation (shortcode anim-cours) :
   - chargement seulement quand la diapo approche, à la bonne définition ;
   - cadre transparent étendu à tout l'écran, question d'abord ;
   - touches transmises par l'animation (télécommande, flèches). */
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
          if (f.offsetWidth > 0) { f.src = f.getAttribute('data-ac') + '&ech=' + Math.max(1, Reveal.getScale()).toFixed(2) + '&k=' + Math.max(1, Math.min(3, 0.8 / Reveal.getScale())).toFixed(2); } else if (d === 0) { encore = true; }
        } else if (d === 0) { f.contentWindow.postMessage({ type: 'cours-visible' }, '*');   /* retour sur la diapo : l'animation se remet à la bonne taille */
        } else if (Math.abs(d) > 10 && f.getAttribute('src')) { f.removeAttribute('src'); }   /* on libère la mémoire loin de la diapo */
      });
      if (encore) { att = setTimeout(charger, 100); }
    }
    function bientot() { clearTimeout(att); att = setTimeout(charger, 80); }   /* le temps que la diapo soit mise en page */
    cadres.forEach(function (f) { f.addEventListener('load', function () { if (f.getAttribute('src') && !f.offsetWidth) { f.removeAttribute('src'); } }); });   /* masquée pendant le chargement : à refaire au retour */
    Reveal.on('slidechanged', bientot); bientot();
    window.addEventListener('message', function (e) {
      if (e.data && e.data.type === 'cours-balayage' && /^(left|right|up|down)$/.test(e.data.sens) && cadres.some(function (f) { return f.contentWindow === e.source; })) { Reveal[e.data.sens](); return; }
      if (!e.data || e.data.type !== 'cours-touche' || !cadres.some(function (f) { return f.contentWindow === e.source; })) { return; }
      var t = e.data.key;
      if (t === 'ArrowRight' || t === 'PageDown') { Reveal.next(); } else if (t === 'ArrowLeft' || t === 'PageUp') { Reveal.prev(); }
      else if (t === 'ArrowDown') { Reveal.down(); } else if (t === 'ArrowUp') { Reveal.up(); } else if (t === 'Escape' && !document.fullscreenElement) { Reveal.toggleOverview(); }
      window.focus();
    });
    /* le cadre couvre tout l'écran, quelle que soit l'échelle de la présentation */
    var acs = Array.prototype.slice.call(document.querySelectorAll('.ac')), R = Reveal.getRevealElement ? Reveal.getRevealElement() : document.querySelector('.reveal');
    acs.forEach(function (a) { var x = a.closest('section'); if (!x.hasAttribute('data-transition')) { x.setAttribute('data-transition', 'fade'); } });
    function etendre() { var k = Reveal.getScale() || 1, w = R.offsetWidth / k + 'px', h = R.offsetHeight / k + 'px'; acs.forEach(function (a) { a.style.setProperty('--ac-w', w); a.style.setProperty('--ac-h', h); }); }
    function ici() {
      var c = Reveal.getCurrentSlide(), a = c && c.querySelector('.ac'); R.classList.toggle('ac-ici', !!a);
      if (a) { var q = a.querySelector('.ac-q'); a.classList.toggle('ac-vue', !q || q.classList.contains('visible')); }
    }
    /* question : on ne coupe pas la ligne après un petit mot (article, préposition…), ni avant le dernier ; chaque phrase assez longue commence une ligne */
    var PETITS = /(^|[ \u00a0(])(le|la|les|un|une|des|du|de|d|à|au|aux|en|et|ou|où|par|pour|sur|sous|dans|avec|sans|que|qui|se|sa|son|ses|ce|cet|cette|ne|n|y|on|il|elle|plus|moins|très|est|sont|deux|trois|quel|quelle|quels|quelles|vers|chez|entre|leur|nos|mon|ma|\d+) (?=\S|$)/gi;
    document.querySelectorAll('.ac-q p').forEach(function (p) {
      p.innerHTML = p.innerHTML.replace(/([^\s<]{2,}(?:<\/b>)?(?:\u00a0|&nbsp;)?[.?!])\s+(?=(?:<b>)?[A-ZÀÉÊŒ])/g, function (m, a, i, tout) {
        var av = tout.slice(0, i).split('\u0001').pop().replace(/<[^>]+>|&nbsp;/g, ' ').length, ap = tout.slice(i + m.length).replace(/<[^>]+>|&nbsp;/g, ' ').length; return a + (av > 16 && ap > 22 ? '\u0001' : ' ');
      }).split('\u0001').map(function (x) { return '<span class="ac-ph">' + x + '</span>'; }).join('');
      for (var tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), tn; (tn = tw.nextNode());) { for (var z = 0; z < 3; z++) { tn.data = tn.data.replace(PETITS, '$1$2\u00a0'); } }
    });
    /* une balise par mot, pour qu'ils apparaissent l'un après l'autre */
    document.querySelectorAll('.ac-q p').forEach(function (p) {
      var i = 0, t = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), L = [], n; while ((n = t.nextNode())) { L.push(n); }
      L.forEach(function (x) { var f = document.createDocumentFragment(), b = x.parentElement.closest('b'); if (b && b.style.getPropertyValue('--i') === '') { b.style.setProperty('--i', i); }
        x.data.split(/([ \t\r\n]+)/).forEach(function (m) { if (!m || /^[ \t\r\n]/.test(m)) { f.appendChild(document.createTextNode(m)); return; } var s = document.createElement('span'); s.className = 'ac-m'; s.style.setProperty('--i', i++); s.textContent = m; f.appendChild(s); }); x.parentNode.replaceChild(f, x); });
    });
    etendre(); ici(); Reveal.on('resize', etendre); window.addEventListener('resize', function () { setTimeout(etendre, 60); });
    ['slidechanged', 'fragmentshown', 'fragmenthidden'].forEach(function (n) { Reveal.on(n, ici); });
  }
  pret();
})();
