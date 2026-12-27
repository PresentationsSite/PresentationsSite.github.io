/* Présentations de terminale : prépare les cadres pour qu'ils se dessinent (voir css/vivant.css).
   Un cadre est un élément dont le style en ligne porte une bordure pleine d'au moins 4 px ; sa couleur et son arrondi sont conservés. */
(function () {
  'use strict';
  if (/print-pdf/.test(location.search) || !window.CSS || !CSS.supports('color', 'color-mix(in srgb, red 50%, transparent)')) { return; }
  Array.prototype.forEach.call(document.querySelectorAll('.reveal .slides section [style*="border"]'), function (e) {
    if (!/border\s*:[^;]*solid/.test(e.getAttribute('style')) || /^(IMG|IFRAME|VIDEO|TABLE|TD|TH|svg)$/i.test(e.tagName)) { return; }
    var c = getComputedStyle(e), b = parseFloat(c.borderTopWidth); if (!(b >= 4) || c.borderTopWidth !== c.borderBottomWidth) { return; }
    e.style.setProperty('--vb', b + 'px'); e.style.setProperty('--vc', c.borderTopColor); e.style.setProperty('--vr', Math.max(0, (parseFloat(c.borderTopLeftRadius) || 0) - b / 2) + 'px');
    if (c.position === 'static') { e.style.position = 'relative'; }
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    s.setAttribute('class', 'vv-trait'); s.setAttribute('aria-hidden', 'true'); r.setAttribute('pathLength', '2.04'); s.appendChild(r); e.appendChild(s); e.classList.add('vv-cadre');
  });
  /* Mots importants (.imp) : une balise par lettre, regroupées par mot pour que les retours à la ligne ne changent pas. Fait après MathJax, qui lit le texte des formules. */
  function lettres(e) {
    if (e.parentElement.closest('.imp')) { return; }
    var L = [], N = [], n, t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, function (x) {
      if (x.nodeType === 3) { return x.data.trim() ? 1 : 3; }
      if (/^mjx-container$/i.test(x.tagName)) { var g = x.querySelector('svg'); if (g) { N.push(g); } return 2; }
      return /^(svg|script|style|iframe|canvas|button|select)$/i.test(x.tagName) ? 2 : 3;
    });
    while ((n = t.nextNode())) { N.push(n); }
    N.forEach(function (x) {
      if (x.nodeType === 1) { x.classList.add('vv-c'); L.push(x); return; }
      if (x.data.indexOf('$') >= 0) { return; }                                            /* formule non composée : on n'y touche pas */
      var f = document.createDocumentFragment();
      x.data.split(/([ \t\r\n]+)/).forEach(function (m) {
        if (!m || /^[ \t\r\n]/.test(m)) { f.appendChild(document.createTextNode(m)); return; }
        var o = document.createElement('span'); o.className = 'vv-m';
        Array.from(m).forEach(function (c) { if (c === '\u00a0' || c === '\u202f') { o.appendChild(document.createTextNode(c)); return; } var a = document.createElement('span'); a.className = 'vv-c'; a.textContent = c; o.appendChild(a); L.push(a); });
        f.appendChild(o);
      });
      x.parentNode.replaceChild(f, x);
    });
    L.forEach(function (a, i) { a.style.setProperty('--i', i); }); e.style.setProperty('--d', Math.min(22, 650 / Math.max(1, L.length)).toFixed(1) + 'ms');
  }
  function toutes() { Array.prototype.forEach.call(document.querySelectorAll('.reveal .slides section .imp'), lettres); }
  var essais = 0;
  (function attendre() {
    var M = window.MathJax && MathJax.startup && MathJax.startup.promise;
    if (M) { M.then(toutes, toutes); } else if (essais++ < 40) { setTimeout(attendre, 150); } else { toutes(); }
  })();
})();
