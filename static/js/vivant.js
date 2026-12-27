/* Présentations de terminale : prépare les cadres pour qu'ils se dessinent (voir css/vivant.css).
   Un cadre est un élément dont le style en ligne porte une bordure pleine d'au moins 4 px ; sa couleur et son arrondi sont conservés. */
(function () {
  'use strict';
  if (/print-pdf/.test(location.search) || !window.CSS || !CSS.supports('color', 'color-mix(in srgb, red 50%, transparent)')) { return; }
  /* .imp posé sur un paragraphe entier : on entoure son texte d'une balise en ligne, pour que le surligneur suive les lignes et non le bloc */
  Array.prototype.forEach.call(document.querySelectorAll('.reveal .slides section .imp'), function (e) {
    if (getComputedStyle(e).display === 'inline') { return; }
    e.classList.add('vv-bloc'); if (e.querySelector('div, p, ul, ol, table, svg, canvas, iframe') || /\$\$/.test(e.textContent)) { return; }
    var l = document.createElement('span'); l.className = 'vv-l'; while (e.firstChild) { l.appendChild(e.firstChild); } e.appendChild(l);
  });
  Array.prototype.forEach.call(document.querySelectorAll('.reveal .slides section [style*="border"]'), function (e) {
    if (!/border\s*:[^;]*solid/.test(e.getAttribute('style')) || /^(IMG|IFRAME|VIDEO|TABLE|TD|TH|svg)$/i.test(e.tagName)) { return; }
    var c = getComputedStyle(e), b = parseFloat(c.borderTopWidth); if (!(b >= 4) || c.borderTopWidth !== c.borderBottomWidth) { return; }
    e.style.setProperty('--vb', b + 'px'); e.style.setProperty('--vc', c.borderTopColor); e.style.setProperty('--vr', Math.max(0, (parseFloat(c.borderTopLeftRadius) || 0) - b / 2) + 'px');
    if (c.position === 'static') { e.style.position = 'relative'; }
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    s.setAttribute('class', 'vv-trait'); s.setAttribute('aria-hidden', 'true'); r.setAttribute('pathLength', '2.04'); s.appendChild(r); e.appendChild(s); e.classList.add('vv-cadre');
  });
})();
