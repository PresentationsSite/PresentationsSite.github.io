/* Chapitre « Son » : 1, 2 puis 10 trompettes que l'on entend quand leur colonne s'affiche.
   Bloc : <div class="additif" data-son="trompettes">, colonnes .colonne.fragment avec --n (nombre de trompettes).
   Chaque instrumentiste a sa justesse, son attaque et son vibrato : les ondes ne sont pas synchrones, leurs intensités s'additionnent. */
(function () {
  'use strict';
  const NOTE = 466.16, DUREE = 1.7, NIVEAU = 0.22;                       // si bémol 4 ; amplitude d'une trompette, assez faible pour que dix ne saturent pas
  const HARMO = [0, 0.55, 0.85, 1, 0.92, 0.76, 0.56, 0.42, 0.31, 0.22, 0.15, 0.1, 0.07, 0.05];
  /* [écart de justesse (centièmes de demi-ton), retard à l'attaque (s), vibrato (Hz), place gauche-droite] */
  const JOUEURS = [[0, 0, 5.1, 0], [-7, 0.034, 5.6, 0.3], [6, 0.012, 4.8, -0.35], [-12, 0.05, 5.3, 0.6], [9, 0.022, 5.9, -0.6], [3, 0.061, 4.9, 0.15], [-4, 0.041, 5.5, -0.15], [13, 0.008, 5.2, 0.8], [-9, 0.055, 5.7, -0.8], [5, 0.028, 5, 0.45]];

  function salle(ac) {                                                    // réverbération légère, tirée au sort une fois
    const n = Math.floor(ac.sampleRate * 1.1), b = ac.createBuffer(2, n, ac.sampleRate); let g = 7;
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) { g = (g * 16807) % 2147483647; d[i] = (g / 1073741823.5 - 1) * Math.pow(1 - i / n, 3.2); } }
    const v = ac.createConvolver(); v.buffer = b; return v;
  }
  /** Fait jouer n trompettes à l'instant t0 vers la sortie ; renvoie une fonction qui les arrête. */
  function jouer(ac, sortie, n, t0) {
    const im = new Float32Array(HARMO), onde = ac.createPeriodicWave(new Float32Array(HARMO.length), im), maitre = ac.createGain(), piece = salle(ac), rev = ac.createGain(), fin = [];
    rev.gain.value = 0.2; maitre.connect(sortie); maitre.connect(piece); piece.connect(rev); rev.connect(sortie);
    JOUEURS.slice(0, n).forEach(function (q) {
      const t = t0 + q[1], o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), v = ac.createOscillator(), vg = ac.createGain();
      o.setPeriodicWave(onde); o.frequency.value = NOTE; o.detune.setValueAtTime(q[0] - 45, t); o.detune.linearRampToValueAtTime(q[0], t + 0.07);
      v.frequency.value = q[2]; vg.gain.setValueAtTime(0, t); vg.gain.setValueAtTime(0, t + 0.45); vg.gain.linearRampToValueAtTime(7, t + 0.9); v.connect(vg); vg.connect(o.detune);
      f.type = 'lowpass'; f.Q.value = 0.8; f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(5600, t + 0.075); f.frequency.exponentialRampToValueAtTime(3600, t + 0.35); f.frequency.setValueAtTime(3600, t + DUREE - 0.25); f.frequency.exponentialRampToValueAtTime(900, t + DUREE);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(NIVEAU * 1.15, t + 0.055); g.gain.linearRampToValueAtTime(NIVEAU, t + 0.22); g.gain.setValueAtTime(NIVEAU, t + DUREE - 0.25); g.gain.linearRampToValueAtTime(0, t + DUREE);
      o.connect(f); f.connect(g); if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = q[3] * 0.8; g.connect(p); p.connect(maitre); } else g.connect(maitre);
      o.start(t); v.start(t); o.stop(t + DUREE + 0.02); v.stop(t + DUREE + 0.02); fin.push(o, v);
    });
    return function () { const t = ac.currentTime; try { maitre.gain.cancelScheduledValues(t); maitre.gain.setValueAtTime(maitre.gain.value, t); maitre.gain.linearRampToValueAtTime(0, t + 0.06); fin.forEach(function (o) { o.stop(t + 0.08); }); } catch (e) { /* déjà arrêté */ } };
  }

  function brancher() {
    const blocs = [].slice.call(document.querySelectorAll('.additif[data-son="trompettes"]')); if (!blocs.length || !window.Reveal) return;
    let ac = null, arret = null, muet = false, minuteur = 0;
    function taire() { if (arret) { arret(); arret = null; } clearTimeout(minuteur); document.querySelectorAll('.additif .sonne').forEach(function (e) { e.classList.remove('sonne'); }); }
    function sonner(col) {
      taire(); const n = +getComputedStyle(col).getPropertyValue('--n') || 1; col.classList.add('sonne'); minuteur = setTimeout(function () { col.classList.remove('sonne'); }, DUREE * 1000); if (muet) return;
      try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const go = function () { arret = jouer(ac, ac.destination, n, ac.currentTime + 0.03); }; if (ac.state === 'suspended') ac.resume().then(go); else go(); } catch (e) { /* pas de son sur cet appareil */ }
    }
    blocs.forEach(function (b) {
      const s = document.createElement('button'); s.type = 'button'; s.className = 'additif-son'; s.setAttribute('aria-label', 'Son des trompettes'); s.setAttribute('aria-pressed', 'true'); s.innerHTML = '♪'; b.appendChild(s);
      s.addEventListener('click', function (e) { e.stopPropagation(); muet = !muet; document.querySelectorAll('.additif-son').forEach(function (x) { x.setAttribute('aria-pressed', String(!muet)); }); if (muet && arret) { arret(); arret = null; } s.blur(); });
      b.querySelectorAll('.colonne').forEach(function (c) { c.querySelector('.sources').addEventListener('click', function () { sonner(c); }); });      // un clic sur les trompettes les fait rejouer
    });
    Reveal.on('fragmentshown', function (e) { (e.fragments || [e.fragment]).forEach(function (f) { if (f.matches && f.matches('.additif[data-son="trompettes"] .colonne')) sonner(f); }); });
    Reveal.on('fragmenthidden', taire); Reveal.on('slidechanged', taire);
  }
  window.trompettes = { jouer: jouer };
  if (window.Reveal && Reveal.isReady && Reveal.isReady()) brancher(); else window.addEventListener('load', function () { if (!window.Reveal) return; if (Reveal.isReady && Reveal.isReady()) brancher(); else Reveal.on('ready', brancher); });
})();
