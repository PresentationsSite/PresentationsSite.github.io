/* Notes d'intensités différentes, jouées quand elles s'affichent et rejouées d'un clic.
   Bloc : <div class="ecoute"> ; note : <button class="note fragment" data-f="523.25" data-i="10000"> (fréquence en Hz, intensité relative).
   Même timbre, même durée, même enveloppe : seules la hauteur et l'intensité changent. L'amplitude suit la racine carrée de l'intensité ; la plus intense du bloc joue à FORT. */
(function () {
  'use strict';
  const FORT = 0.6, DUREE = 1.8, HARMO = [0, 1, 0.32, 0.14, 0.05, 0.02];
  function jouer(ac, sortie, f, ampl, t) {
    const o = ac.createOscillator(), g = ac.createGain(); o.setPeriodicWave(ac.createPeriodicWave(new Float32Array(HARMO.length), new Float32Array(HARMO))); o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(ampl, t + 0.06); g.gain.setValueAtTime(ampl, t + DUREE - 0.45); g.gain.linearRampToValueAtTime(0, t + DUREE);
    o.connect(g); g.connect(sortie); o.start(t); o.stop(t + DUREE + 0.02);
    return function () { const u = ac.currentTime; try { g.gain.cancelScheduledValues(u); g.gain.setValueAtTime(g.gain.value, u); g.gain.linearRampToValueAtTime(0, u + 0.05); o.stop(u + 0.07); } catch (e) { /* déjà arrêtée */ } };
  }
  function brancher() {
    const blocs = [].slice.call(document.querySelectorAll('.ecoute')); if (!blocs.length || !window.Reveal) return;
    let ac = null, arret = null, minuteur = 0;
    function taire() { if (arret) { arret(); arret = null; } clearTimeout(minuteur); document.querySelectorAll('.note.sonne').forEach(function (n) { n.classList.remove('sonne'); }); }
    function sonner(n) {
      taire(); const max = Math.max.apply(null, [].map.call(n.closest('.ecoute').querySelectorAll('.note'), function (x) { return +x.dataset.i; })), a = FORT * Math.sqrt(+n.dataset.i / max); n.classList.add('sonne'); minuteur = setTimeout(taire, DUREE * 1000 + 60);
      try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const go = function () { arret = jouer(ac, ac.destination, +n.dataset.f, a, ac.currentTime + 0.03); }; if (ac.state === 'suspended') ac.resume().then(go); else go(); } catch (e) { /* pas de son sur cet appareil */ }
    }
    blocs.forEach(function (b) { b.querySelectorAll('.note').forEach(function (n) { n.addEventListener('click', function (e) { e.stopPropagation(); sonner(n); n.blur(); }); }); });
    Reveal.on('fragmentshown', function (e) { (e.fragments || [e.fragment]).forEach(function (f) { if (f.classList && f.classList.contains('note')) sonner(f); }); });
    Reveal.on('fragmenthidden', taire); Reveal.on('slidechanged', taire);
  }
  window.deuxNotes = { jouer: jouer, FORT: FORT };
  if (window.Reveal && Reveal.isReady && Reveal.isReady()) brancher(); else window.addEventListener('load', function () { if (!window.Reveal) return; if (Reveal.isReady && Reveal.isReady()) brancher(); else Reveal.on('ready', brancher); });
})();
