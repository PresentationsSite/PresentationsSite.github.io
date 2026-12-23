/*
 * Animations et expériences de la présentation « Biais cognitifs » (content/tes/biais).
 * Socle : /js/soleil/core.js puis /js/tes/oeil.js.
 */
(function () {
  'use strict';
  const S = window.Soleil, U = S.util, UI = S.ui, O = S.oeil, C = O.C, fr = U.fr;

  /* ================================================ la raquette et la balle */
  S.register('raquette', function (root) {
    const st = S.stage(root, 900, 330), g = st.g; let b = .1;
    const r = UI.row(root); UI.slider(r, { label: 'prix de la balle', min: 0, max: .2, step: .01, value: .1, color: C.jaune, fmt: v => fr(v, 2) + ' €', oninput: v => { b = v; } }); const rd = UI.readout(root);
    return { frame() {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 330); const k = 540, x = 170;
      [['balle', b, C.jaune, 50], ['raquette', b + 1, C.bleu, 125]].forEach(([n, v, c, y]) => { O.txt(g, n, x - 14, y + 35, { a: 'right', s: 22 }); O.boite(g, x, y, Math.max(3, v * k * .9), 52, 8, c, 3); O.txt(g, fr(v, 2) + ' €', x + v * k * .9 + 12, y + 35, { s: 22, w: 800 }); });
      O.ligne(g, x + b * k * .9, 40, x + b * k * .9, 190, C.encre, 2, [6, 5]); const y = 225, ok = Math.abs(2 * b + 1 - 1.1) < .001;
      O.txt(g, 'total', x - 14, y + 35, { a: 'right', s: 22 }); O.boite(g, x, y, (b + 1) * k * .9, 52, 8, C.bleu, 3); O.boite(g, x + (b + 1) * k * .9, y, Math.max(3, b * k * .9), 52, 8, C.jaune, 3);
      const xc = x + 1.1 * k * .9; O.ligne(g, xc, y - 14, xc, y + 66, ok ? C.menthe : C.corail, 5); O.txt(g, '1,10 €', xc, y + 88, { a: 'center', s: 18, w: 800, c: ok ? C.menthe : C.corail });
      rd.innerHTML = ok ? '<b>0,05 € + 1,05 € = 1,10 €</b>, et l’écart est bien de 1 €.' : 'Raquette + balle = <b>' + fr(2 * b + 1, 2) + ' €</b>, alors qu’on doit payer 1,10 €.';
    } };
  });

  /* ================================================ percevoir */
  /* Damier à l'ombre (principe de l'illusion d'Adelson, 1995) : A est une case sombre au soleil, B une case claire à l'ombre, même gris */
  S.register('damier', function (root) {
    const st = S.stage(root, 900, 410), g = st.g, N = 6, ex = 60, ey = 31, ox = 440, oy = 26, CL = .8, SO = .42, KO = SO / CL, G = Math.round(SO * 255), gris = `rgb(${G},${G},${G})`;
    let pont = false, pv = 0, m = 0, mv = 0, P = null, prise = null, board = null;
    const xy = (i, j) => [ox + (i - j) * ex, oy + (i + j) * ey], cA = xy(1.5, 1.5), cB = xy(2.5, 3.5);
    const lum = (u, v) => { const a = u - 4.5, b = v - 1.5, s = -.6 * a + .8 * b, p = Math.abs(.8 * a + .6 * b); return 1 - (1 - KO) * (1 - U.smooth(1.15, 1.62, p)) * U.smooth(-.3, .2, s) * (1 - U.smooth(5, 6.2, s)); };
    const los = (c, i, j, d) => { const q = [xy(i, j), xy(i + d, j), xy(i + d, j + d), xy(i, j + d)]; c.beginPath(); q.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };
    function plateau() {
      board = document.createElement('canvas'); board.width = 1800; board.height = 820; const c = board.getContext('2d'); c.scale(2, 2);
      const a = xy(0, N), b = xy(N, N), d = xy(N, 0); c.fillStyle = '#7d7f8c'; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...d); c.lineTo(d[0], d[1] + 14); c.lineTo(b[0], b[1] + 14); c.lineTo(a[0], a[1] + 14); c.fill();
      const n = 14; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const r = (i + j) % 2 ? CL : SO, un = (i === 1 && j === 1) || (i === 2 && j === 3);
        if (un) { c.fillStyle = gris; los(c, i, j, 1); c.fill(); continue; }
        for (let p = 0; p < n; p++) for (let q = 0; q < n; q++) { const v = Math.round(255 * r * lum(i + (p + .5) / n, j + (q + .5) / n)); c.fillStyle = `rgb(${v},${v},${v})`; los(c, i + p / n, j + q / n, 1.06 / n); c.fill(); } }
      const [x, y] = xy(4.5, 1.5), l = c.createLinearGradient(x - 66, 0, x + 66, 0); l.addColorStop(0, '#0b6b4e'); l.addColorStop(.7, '#2fc48f'); l.addColorStop(1, '#19a577');
      c.fillStyle = l; c.beginPath(); c.ellipse(x, y, 66, 34, 0, 0, Math.PI); c.lineTo(x - 66, y - 118); c.ellipse(x, y - 118, 66, 34, 0, Math.PI, U.TAU, true); c.lineTo(x + 66, y); c.fill(); c.fillStyle = '#7ce3bd'; c.beginPath(); c.ellipse(x, y - 118, 66, 34, 0, 0, U.TAU); c.fill();
    }
    const r = UI.row(root); UI.slider(r, { label: 'masquer le décor', min: 0, max: 1, step: .01, value: 0, fmt: v => Math.round(v * 100) + ' %', oninput: v => { m = v; } }); const b = UI.btn(r, 'Relier A et B', () => { pont = !pont; b.textContent = pont ? 'Retirer le pont' : 'Relier A et B'; }, 'main'); UI.btn(r, 'Prélever un morceau de A', () => { P = [cA[0], cA[1]]; });
    const rd = UI.readout(root);
    S.pointer(st, { down(x, y) { if (P && Math.abs(x - P[0]) < 50 && Math.abs(y - P[1]) < 34) prise = [x - P[0], y - P[1]]; }, drag(x, y) { if (prise) P = [U.clamp(x - prise[0], 40, 860), U.clamp(y - prise[1], 30, 390)]; }, up() { prise = null; } });
    return { frame(t, dt) {
      if (!st.fit()) return; if (!board) plateau(); pv = O.plus(pv, pont ? 1 : 0, dt, 5); mv = O.plus(mv, m, dt, 9); g.fillStyle = '#e9ecf5'; g.fillRect(0, 0, 900, 410); g.drawImage(board, 0, 0, 900, 410);
      if (mv > .003) { g.fillStyle = `rgba(233,236,245,${mv})`; g.fillRect(0, 0, 900, 410); }
      [[1, 1], [2, 3]].forEach(([i, j]) => { g.fillStyle = gris; los(g, i, j, 1); g.fill(); });
      if (pv > .01) { g.lineWidth = 34; g.strokeStyle = gris; g.beginPath(); g.moveTo(...cA); g.lineTo(cA[0] + (cB[0] - cA[0]) * pv, cA[1] + (cB[1] - cA[1]) * pv); g.stroke(); }
      O.txt(g, 'A', cA[0], cA[1] + 9, { a: 'center', s: 27, w: 800, c: '#fff' }); O.txt(g, 'B', cB[0], cB[1] + 9, { a: 'center', s: 27, w: 800, c: '#fff' });
      if (P) { g.fillStyle = gris; g.beginPath(); g.moveTo(P[0], P[1] - 27); g.lineTo(P[0] + 52, P[1]); g.lineTo(P[0], P[1] + 27); g.lineTo(P[0] - 52, P[1]); g.closePath(); g.fill(); g.lineWidth = 2; g.setLineDash([5, 4]); g.strokeStyle = C.jaune; g.stroke(); g.setLineDash([]); }
      rd.innerHTML = pont || m > .85 ? `Gris de A : <b>${G}</b> sur 255. Gris de B : <b>${G}</b> sur 255. C’est exactement le même.` : P ? 'Faire glisser le morceau de A jusque sur B.' : 'Les deux cases ont-elles le même gris ?';
    } };
  });

  S.register('ebbinghaus', function (root) {
    const st = S.stage(root, 900, 360), g = st.g, R = 44; let r = 30, vu = false, v = 0;
    const row = UI.row(root), sl = UI.slider(row, { label: 'taille du disque de droite', min: 26, max: 62, step: .5, value: 30, color: C.corail, fmt: () => '', oninput: x => { r = x; vu = false; } });
    UI.btn(row, 'Vérifier', () => { vu = true; }, 'main'); UI.btn(row, '↺', () => { r = Math.random() < .5 ? 29 : 60; sl.set(r); vu = false; }); const rd = UI.readout(root);
    return { frame(t, dt) {
      if (!st.fit()) return; v = O.plus(v, vu ? 1 : 0, dt, 4); g.clearRect(0, 0, 900, 360); const x1 = U.lerp(250, 400, v), x2 = U.lerp(660, 500, v), y = 180; g.globalAlpha = 1 - v;
      for (let i = 0; i < 6; i++) { const a = i / 6 * U.TAU + .5; O.disque(g, x1 + Math.cos(a) * 118, y + Math.sin(a) * 118, 56, C.bleu); } for (let i = 0; i < 9; i++) { const a = i / 9 * U.TAU; O.disque(g, x2 + Math.cos(a) * (r + 24), y + Math.sin(a) * (r + 24), 12, C.bleu); } g.globalAlpha = 1;
      O.disque(g, x1, y, R, C.corail); O.disque(g, x2, y, r, C.corail); if (v > .5) { g.globalAlpha = v; [-R, R].forEach(d => O.ligne(g, 300, y + d, 600, y + d, C.encre, 1.5, [6, 5])); g.globalAlpha = 1; }
      const e = Math.round((r / R - 1) * 100); rd.innerHTML = vu ? (Math.abs(e) < 2 ? 'Réglage parfait : <b>même diamètre</b>.' : `Le disque de droite est <b>${Math.abs(e)} % trop ${e < 0 ? 'petit' : 'grand'}</b>.`) : 'Dites « stop ! » quand les deux disques corail vous semblent <b>de même taille</b>.';
    } };
  });

  S.register('stroop', function (root) {
    const COUL = [['rouge', '#e0261c'], ['bleu', '#1d4fe6'], ['vert', '#0a9450'], ['noir', '#111']], gr = S.el('div', 'stroop cache'), T = {}; let mode = 'ok', t0 = 0, tourne = false; root.appendChild(gr);
    const row = UI.row(root), ch = UI.chips(row, [{ id: 'ok', label: 'Liste 1' }, { id: 'ko', label: 'Liste 2' }], { value: 'ok', onchange: i => { mode = i; tourne = false; gr.classList.add('cache'); b.textContent = 'Départ'; dire(); } });
    const b = UI.btn(row, 'Départ', () => { if (tourne) { T[mode] = (performance.now() - t0) / 1000; tourne = false; b.textContent = 'Départ'; dire(); return; } let av = -1; gr.innerHTML = Array.from({ length: 20 }, () => { let i; do i = Math.random() * 4 | 0; while (i === av); av = i; const m = mode === 'ok' ? i : (i + 1 + (Math.random() * 3 | 0)) % 4; return `<span style="color:${COUL[i][1]}">${COUL[m][0]}</span>`; }).join(''); gr.classList.remove('cache'); t0 = performance.now(); tourne = true; b.textContent = 'Stop !'; }, 'main'), rd = UI.readout(root);
    function dire() { const n = ['ok', 'ko'].filter(k => T[k]).map(k => `Liste ${k === 'ok' ? 1 : 2} : <b>${fr(T[k], 1)} s</b>`); rd.innerHTML = n.length ? n.join(' &nbsp;·&nbsp; ') + (n.length === 2 ? ` &nbsp;·&nbsp; soit <b>${fr(Math.abs(T.ko / T.ok - 1) * 100)} %</b> de temps en ${T.ko > T.ok ? 'plus' : 'moins'}` : '') : 'Tous ensemble, à voix haute : dites la <b>couleur de l’encre</b> de chaque mot, sans le lire.'; }
    dire(); return { frame() { if (tourne) rd.innerHTML = '<b>' + fr((performance.now() - t0) / 1000, 1) + ' s</b>'; }, hide() { if (tourne) { tourne = false; b.textContent = 'Départ'; gr.classList.add('cache'); dire(); } } };
  });

  /* Gamme de Shepard : neuf sons à l'octave sous une cloche d'intensité ; quand l'un sort à droite, un autre entre à gauche */
  S.register('shepard', function (root) {
    const st = S.stage(root, 900, 330), g = st.g, N = 9; let ph = 0, sens = 1, ac = null, osc = null, m = null; const amp = x => Math.exp(-Math.pow((x - 4.3) / 1.65, 2));
    function stop() { if (!osc) return; const o = osc; osc = null; m.gain.setTargetAtTime(0, ac.currentTime, .05); setTimeout(() => o.forEach(q => q.o.stop()), 300); b.textContent = '♪ Écouter'; }
    const row = UI.row(root), b = UI.btn(row, '♪ Écouter', () => { if (osc) return stop(); ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); m = ac.createGain(); m.gain.value = 0; m.connect(ac.destination); m.gain.setTargetAtTime(.16, ac.currentTime, .1); osc = Array.from({ length: N }, () => { const o = ac.createOscillator(), a = ac.createGain(); a.gain.value = 0; o.connect(a); a.connect(m); o.start(); return { o, a }; }); b.textContent = '❚❚ Arrêter'; }, 'main');
    UI.chips(row, [{ id: '1', label: 'ça monte' }, { id: '-1', label: 'ça descend' }], { value: '1', onchange: i => { sens = +i; } }); UI.readout(root).innerHTML = 'Chaque barre est un son. Suivez-en une : elle devient plus aiguë, puis <b>s’éteint</b> pendant qu’une autre naît dans les graves.';
    return { hide: stop, frame(t, dt) {
      if (!st.fit()) return; ph = (ph + sens * dt * .11 + 1) % 1; g.clearRect(0, 0, 900, 330); const X = x => 50 + x / N * 800, y0 = 285; g.beginPath(); for (let x = 0; x <= N; x += .05) g.lineTo(X(x), y0 - 235 * amp(x)); g.lineTo(X(N), y0); g.lineTo(X(0), y0); g.fillStyle = '#e4e9ff'; g.fill(); O.ligne(g, 40, y0, 870, y0, C.encre, 3); O.txt(g, 'grave', 50, 316, { s: 18 }); O.txt(g, 'aigu', 850, 316, { s: 18, a: 'right' }); O.txt(g, 'intensité', 50, 40, { s: 18, c: C.mut });
      for (let i = 0; i < N; i++) { const x = (i + ph) % N, a = amp(x), h = 235 * a; O.boite(g, X(x) - 8, y0 - h, 16, h, 5, i === 4 ? C.corail : C.bleu, a > .02 ? 2.5 : 0); if (osc) { osc[i].o.frequency.setTargetAtTime(27.5 * Math.pow(2, x), ac.currentTime, .012); osc[i].a.gain.setTargetAtTime(a * .5, ac.currentTime, .02); } }
    } };
  });

  S.register('necker', function (root) {
    const st = S.stage(root, 900, 300), g = st.g; let m = 'n', a = 0; const row = UI.row(root); UI.chips(row, [{ id: 'n', label: 'Le cube seul' }, { id: 'b', label: 'Vu de dessous' }, { id: 'h', label: 'Vu de dessus' }], { value: 'n', onchange: i => { m = i; } });
    return { frame(t, dt) {
      if (!st.fit()) return; a = O.plus(a, m === 'n' ? 0 : 1, dt, 6); g.clearRect(0, 0, 900, 300); const L = 170, d = 72, x = 330, y = 104, f = (x, y, c) => { g.globalAlpha = a * .75; g.fillStyle = c; g.fillRect(x, y, L, L); g.globalAlpha = 1; };
      if (m === 'h') f(x, y, C.corail); if (m === 'b') f(x + d, y - d, C.bleu); g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = C.encre; g.strokeRect(x, y, L, L); g.strokeRect(x + d, y - d, L, L); [[0, 0], [L, 0], [0, L], [L, L]].forEach(([p, q]) => O.ligne(g, x + p, y + q, x + p + d, y + q - d, C.encre, 4));
    } };
  });

  /* ================================================ une moitié de la classe contre l'autre */
  const OEIL = o => o ? '<svg viewBox="0 0 150 84"><path d="M8 42Q75-22 142 42Q75 106 8 42Z" fill="#fff" stroke="#17173a" stroke-width="7"/><circle cx="75" cy="42" r="23" fill="#ff5c4d" stroke="#17173a" stroke-width="5"/><circle cx="75" cy="42" r="10" fill="#17173a"/></svg>' : '<svg viewBox="0 0 150 84"><path d="M8 34Q75 92 142 34" fill="none" stroke="#17173a" stroke-width="8" stroke-linecap="round"/><path d="M34 58l-10 14M75 66v16M116 58l10 14" stroke="#17173a" stroke-width="6" stroke-linecap="round"/></svg>';
  const REF = 'nos élèves de 2025-2026', REFL = 'une centaine d’élèves de trois classes de terminale, 2025-2026';
  const CAS = {
    onu: { g: '<div>Le pourcentage de pays africains à l’ONU est-il<br>supérieur ou inférieur à <b style="font-size:1.7em">10 %</b> ?</div>', d: '<div>Le pourcentage de pays africains à l’ONU est-il<br>supérieur ou inférieur à <b style="font-size:1.7em">65 %</b> ?</div>', tous: 'À votre avis, quel est exactement ce pourcentage ?', u: ' %', min: 0, max: 100, pas: 10, anc: [10, 65], vrai: 54 / 193 * 100, vt: '54 pays sur 193, soit <b>28 %</b>',
      ref: [{ b: [[0, 10, 15], [10, 20, 6], [20, 30, 13], [30, 40, 5], [40, 50, 5], [80, 90, 1]] }, { b: [[9, 18, 1], [18, 27, 4], [27, 36, 11], [36, 45, 6], [45, 54, 6], [54, 63, 5], [63, 73, 10], [82, 91, 1], [91, 100, 1]] }] },
    choco: { g: '<img src="/tabchoco.png" style="max-height:215px"><div>Achèteriez-vous cette tablette pour <b style="font-size:1.5em">2,90 €</b> ?</div>', d: '<img src="/tabchoco.png" style="max-height:215px"><div>Achèteriez-vous cette tablette pour <b style="font-size:1.5em">8,90 €</b> ?</div>', tous: 'Quel est le prix maximal que vous seriez prêt à payer pour cette tablette ?', u: ' €', min: 0, max: 15, pas: 2.5, anc: [2.9, 8.9],
      ref: [{ b: [[-.25, .25, 1], [.25, .75, 1], [.75, 1.25, 5], [1.25, 1.75, 5], [1.75, 2.25, 10], [2.25, 2.75, 3], [2.75, 3.25, 10], [3.25, 3.75, 3], [3.75, 4.25, 4], [4.25, 4.75, 1], [6.75, 7.25, 1]], med: 2.3 }, { b: [[0, 5, 32], [5, 10, 11], [10, 15, 1]], med: 4, note: 'plus une réponse à 50 €, hors du graphique' }] },
    baleine: { g: '<div>Une baleine bleue adulte mesure-t-elle<br>plus ou moins de <b style="font-size:1.7em">49 m</b> ?</div>', d: '<div style="font-size:1.3em">🐋</div><div>Imaginez une baleine bleue adulte.</div>', tous: 'Quelle est, selon vous, la longueur d’une baleine bleue adulte ?', u: ' m', min: 0, max: 125, pas: 25, anc: [49, null], vrai: 27, vt: 'environ <b>25 à 30 m</b>',
      ref: [{ b: [[-5, 5, 1], [5, 15, 3], [15, 25, 11], [25, 35, 5], [35, 45, 5], [45, 55, 4], [55, 65, 6], [65, 75, 6], [75, 85, 2]], med: 45 }, { b: [[-5, 5, 4], [5, 15, 13], [15, 25, 13], [25, 35, 5], [35, 45, 3], [65, 75, 1], [75, 85, 1], [85, 95, 2], [115, 125, 2]], med: 20 }] },
    produit: { g: '<div class="cons">5 secondes, sans calculatrice</div><div>Estimez le résultat :</div><div style="font-size:1.35em;font-weight:800">1 × 2 × 3 × 4 × 5 × 6 × 7 × 8</div>', d: '<div class="cons">5 secondes, sans calculatrice</div><div>Estimez le résultat :</div><div style="font-size:1.35em;font-weight:800">8 × 7 × 6 × 5 × 4 × 3 × 2 × 1</div>', tous: 'Notez votre estimation.', u: '', log: true, min: 10, max: 100000, anc: [null, null], vrai: 40320, vt: 'le même produit pour tous : <b>40 320</b>', etude: [512, 2250] },
    eco: { vote: true, tous: 'Vous vous abonnez à un journal pour un an. Quelle offre choisissez-vous ?', opts: [['Web seul : <b>59 $</b>', 'Papier + web : <b>125 $</b>'], ['Web seul : <b>59 $</b>', 'Papier seul : <b>125 $</b>', 'Papier + web : <b>125 $</b>']], ref: [[68, 32], [16, 0, 84]], src: 'étudiants de Dan Ariely' },
    /* Charles : un faux Louis pour la moitié gauche, un faux Richard pour la moitié droite (quatre portraits générés par une IA) */
    visages: { vote: true, img: [['richard', 'faux-louis', 'louis'], ['richard', 'faux-richard', 'louis']], tous: 'Lequel de ces trois visages trouvez-vous le plus attirant ?', opts: [['Richard', 'Charles', 'Louis'], ['Richard', 'Charles', 'Louis']] },
    cadre: { vote: true, intro: '600 personnes sont contaminées par un nouveau virus. Deux traitements sont possibles :', tous: 'Quel traitement choisissez-vous ?', opts: [['<b>A</b> : 200 personnes seront sauvées', '<b>B</b> : 1 chance sur 3 que les 600 soient sauvées, 2 chances sur 3 que personne ne le soit'], ['<b>A</b> : 400 personnes mourront', '<b>B</b> : 1 chance sur 3 que personne ne meure, 2 chances sur 3 que les 600 meurent']], court: ['Traitement A (certain)', 'Traitement B (pari)'], ref: [[72, 28], [22, 78]], src: 'Tversky et Kahneman, 1981', ref2: [[51, 49], [52, 48]] }
  };
  S.register('moities', function (root) {
    const K = CAS[root.dataset.cas], box = S.el('div', 'moit'), c = S.el('div', 'moit-c'), row = S.el('div', 'sw-ctrl'); root.appendChild(box); box.append(c, row); let e = 0, val = ['', ''], voix = [[], []], ref = 0, vrai = false, st = null;
    const opts = i => K.opts[i].map(o => `<div>${o}</div>`).join(''), q = i => K.vote ? (K.img ? `<div class="port">${K.img[i].map((n, k) => `<div><img src="/biais-${n}.jpg" alt=""><b>${K.opts[i][k]}</b></div>`).join('')}</div>` : K.intro ? `<div style="font-size:.9em">${K.intro}</div>` : '') + `<div>${K.tous}</div>` + (K.img ? '' : `<div class="opts">${opts(i)}</div>`) + '<div style="font-size:.7em;color:#5d6083">Notez votre choix, sans rien dire.</div>' : i ? K.d : K.g;
    const consigne = i => `<div class="cons">${i ? 'On échange !' : 'Une moitié de la classe après l’autre'}</div><div class="yeux"><div>${OEIL(!i)}<br>moitié gauche</div><div>${OEIL(!!i)}<br>moitié droite</div></div><div>La moitié <b>${i ? 'gauche' : 'droite'}</b> ferme les yeux,<br>la moitié <b>${i ? 'droite' : 'gauche'}</b> lit en silence.</div>`;
    const etapes = [() => consigne(0), () => q(0), () => consigne(1), () => q(1)]; if (!K.vote) etapes.push(() => `<div class="cons">Tout le monde ouvre les yeux</div><div>${K.tous}</div><div style="font-size:.7em;color:#5d6083">Chacun écrit sa réponse, sans se concerter.</div>`); const FIN = etapes.length;
    const lire = s => s.trim().split(/[\s;]+/).map(x => parseFloat(x.replace(',', '.'))).filter(x => isFinite(x));
    function dessine() {
      row.innerHTML = ''; c.innerHTML = ''; st = null; if (e) UI.btn(row, '◂', () => { e--; dessine(); }); if (e < FIN) { c.innerHTML = etapes[e](); UI.btn(row, e === 0 || e === 2 ? 'Afficher la question ▸' : e === FIN - 1 ? 'Résultats ▸' : 'Suite ▸', () => { e++; dessine(); }, 'main'); return; }
      if (K.vote) {
        const t = S.el('div', 'moit-t'); c.appendChild(t); const maj = [];
        [0, 1].forEach(i => { const d = S.el('div', '', `<b>${i ? 'Moitié droite' : 'Moitié gauche'}</b>`); t.appendChild(d); K.opts[i].forEach((o, k) => { const l = S.el('div', 'lg', `<span class="nm">${K.court ? K.court[k] : o}</span><span class="sond-b" style="--c:${[C.bleu, K.opts[i].length > 2 ? C.orange : C.rose, C.rose][k]}"><i></i><em></em><s></s></span><span class="sond-v"></span>`), v = l.lastChild; O.bouton(v, '−', '', () => { voix[i][k] = Math.max(0, (voix[i][k] || 0) - 1); maj.forEach(f => f()); }); O.bouton(v, '+', '', () => { voix[i][k] = (voix[i][k] || 0) + 1; maj.forEach(f => f()); }); d.appendChild(l);
          maj.push(() => { const s = K.opts[i].reduce((a, _, j) => a + (voix[i][j] || 0), 0), n = voix[i][k] || 0, R = ref === 1 ? K.ref : ref === 2 ? K.ref2 : null; l.querySelector('i').style.width = (s ? n / s * 100 : 0) + '%'; l.querySelector('em').textContent = s ? n + ' · ' + Math.round(n / s * 100) + ' %' : ''; const m = l.querySelector('s'); m.style.opacity = R ? 1 : 0; if (R) { const T = R[i].reduce((a, b) => a + b, 0); m.style.left = R[i][k] / T * 100 + '%'; l.querySelector('.nm').innerHTML = (K.court ? K.court[k] : o) + ` <span style="color:#5d6083">(${Math.round(R[i][k] / T * 100)} %)</span>`; } else l.querySelector('.nm').innerHTML = K.court ? K.court[k] : o; }); }); });
        const lg = S.el('div', 'sw-read'); c.appendChild(lg); const f = () => { lg.innerHTML = ref ? `Trait noir et parenthèses : ${(ref === 1 ? K.src : REF).replace(REF, REFL)}.` : 'Comptez les mains levées dans chaque moitié.'; maj.forEach(x => x()); };
        if (K.ref) UI.btn(row, 'Comparer : ' + K.src, () => { ref = ref === 1 ? 0 : 1; f(); }, 'main'); if (K.ref2) UI.btn(row, 'Comparer : ' + REF, () => { ref = ref === 2 ? 0 : 2; f(); }); f(); return;
      }
      const ins = S.el('div', 'moit-in'), z = S.el('div', 'moit-r'); ['Moitié gauche' + (K.anc[0] != null ? ' (a lu ' + O.nb(K.anc[0]) + K.u + ')' : ''), 'Moitié droite' + (K.anc[1] != null ? ' (a lu ' + O.nb(K.anc[1]) + K.u + ')' : '')].forEach((n, i) => { const l = S.el('label', '', n + ' : réponses séparées par des espaces'), p = O.muet(document.createElement('input')); p.type = 'text'; p.inputMode = 'decimal'; p.value = val[i]; p.addEventListener('input', () => { val[i] = p.value; }); l.appendChild(p); ins.appendChild(l); });
      c.append(ins, z); st = S.stage(z, 900, 292); if (K.ref) UI.btn(row, 'Comparer : ' + REF, () => { ref = ref ? 0 : 1; }); if (K.etude) UI.btn(row, 'Comparer : étude de 1974', () => { ref = ref ? 0 : 1; }); if (K.vrai) UI.btn(row, 'La vraie valeur', () => { vrai = !vrai; }, 'main');
    }
    function graphe() {
      const g = st.g, X = v => 60 + 800 * U.clamp(K.log ? Math.log(v / K.min) / Math.log(K.max / K.min) : (v - K.min) / (K.max - K.min), 0, 1); g.clearRect(0, 0, 900, 292);
      [0, 1].forEach(i => { const y = 122 + i * 126, coul = i ? C.rose : C.bleu, v = lire(val[i]).filter(x => !K.log || x > 0);
        if (ref && K.ref) { const R = K.ref[i], mx = Math.max(...R.b.map(b => b[2] / (b[1] - b[0]))); R.b.forEach(b => { const h = 84 * b[2] / (b[1] - b[0]) / mx, xa = X(Math.max(K.min, b[0])); O.boite(g, xa + 1, y - h, X(b[1]) - xa - 2, h, 3, i ? '#ffcbe2' : '#cbd5ff', 0); }); if (R.med) { O.ligne(g, X(R.med), y, X(R.med), y - 94, coul, 3, [6, 4]); O.txt(g, 'médiane ' + O.nb(R.med) + K.u, X(R.med) + 7, y - 86, { s: 16, w: 800, c: coul, h: '#fff' }); } if (R.note) O.txt(g, R.note, 870, y - 40, { s: 15, a: 'right', c: C.mut, w: 400 }); }
        if (ref && K.etude) { O.ligne(g, X(K.etude[i]), y, X(K.etude[i]), y - 84, coul, 5); O.txt(g, 'médiane de l’étude : ' + fr(K.etude[i]), X(K.etude[i]) + 9, y - 72, { s: 17, w: 800, c: coul }); }
        O.ligne(g, 50, y, 872, y, C.encre, 2.5); const pile = {}; v.forEach(x => { const px = Math.round(X(x) / 13) * 13, n = pile[px] = (pile[px] || 0) + 1; O.disque(g, px, y - 8 - (n - 1) * 13, 6, coul, 1.5); });
        if (v.length) { const m = O.mediane(v), x = X(m); O.fleche(g, x, y + 18, x, y + 2, C.encre, 3); O.txt(g, 'médiane : ' + O.nb(m) + K.u, x + 12, y + 18, { s: 16, w: 800, h: '#fff' }); }
        if (K.log) [10, 100, 1000, 10000, 100000].forEach(t => O.txt(g, fr(t), X(t), y + 20, { s: 14, a: 'center', c: C.mut })); else for (let t = K.min; t <= K.max; t += K.pas) if (!v.length || Math.abs(X(t) - X(O.mediane(v)) - 60) > 85) O.txt(g, O.nb(t), X(t), y + 20, { s: 14, a: 'center', c: C.mut, w: 400 });
        if (vrai) O.ligne(g, X(K.vrai), y + 2, X(K.vrai), y - 100, C.menthe, 5); });
      if (vrai) { const x = X(K.vrai), d = x > 600; O.txt(g, K.vt.replace(/<[^>]+>/g, ''), x + (d ? -10 : 10), 18, { s: 17, w: 800, c: '#008a69', a: d ? 'right' : 'left', h: '#fff' }); }
    }
    dessine(); return { frame() { if (st && st.fit()) graphe(); } };
  });

  /* ================================================ choisir */
  /* Et si Charles n'y était pour rien ? On mélange tous les bulletins, on refait deux tas au hasard, on note l'écart. */
  S.register('rebattre', function (root) {
    const st = S.stage(root, 900, 370), g = st.g, T = { l: ['Louis', 13, 3, 45], r: ['Richard', 29, 27, 45] }; let q = 'l', k = 1, H = {}, n = 0, anim = 9, tas = [], ec = null, file = 0;
    const A = () => Math.round(T[q][1] * k), B = () => Math.round(T[q][2] * k), N = () => Math.round(45 * k), obs = () => A() - B(), rnd = Math.random;
    function tirer() { const m = N(), v = Array.from({ length: 2 * m }, (_, i) => i < A() + B()); for (let i = 2 * m - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [v[i], v[j]] = [v[j], v[i]]; } let a = 0; for (let i = 0; i < m; i++) a += v[i]; ec = 2 * a - A() - B(); H[ec] = (H[ec] || 0) + 1; n++; return v; }
    function zero() { H = {}; n = 0; ec = null; file = 0; const m = N(); tas = Array.from({ length: 2 * m }, (_, i) => i < m ? i < A() : i - m < B()); anim = 9; dire(); }
    const row = UI.row(root); UI.chips(row, [{ id: 'l', label: 'Voix de Louis : 13 contre 3' }, { id: 'r', label: 'Voix de Richard : 29 contre 27' }], { value: 'l', onchange: i => { q = i; zero(); } });
    UI.chips(row, [{ id: '1', label: '90 votants' }, { id: '0.34', label: '30 votants' }], { value: '1', onchange: i => { k = +i; zero(); } });
    const r2 = UI.row(root); UI.btn(r2, 'Rebattre les bulletins', () => { tas = tirer(); anim = 0; dire(); }, 'main'); UI.btn(r2, '1 000 fois', () => { file += 1000; }); const rd = UI.readout(root);
    function dire() { const o = Math.abs(obs()); let s = 0; Object.keys(H).forEach(e => { if (Math.abs(+e) >= o) s += H[e]; }); const p = s / n * 100; rd.innerHTML = n < 100 ? `Écart observé en classe${k < 1 ? ' (mêmes proportions, trois fois moins de votants)' : ''} : <b>${o} voix</b>. Le hasard seul peut-il en faire autant ?` : `Sur ${fr(n)} mélanges, un écart d’au moins ${o} voix sort <b>${p >= 99.5 && p < 100 ? '99' : fr(p, p < 10 ? 1 : 0)} %</b> du temps${p < 5 ? ' : difficile d’accuser le hasard.' : p > 20 ? ' : le hasard suffit.' : ' : on ne peut pas trancher.'}`; }
    zero();
    return { frame(t, dt) {
      if (!st.fit()) return; if (file > 0) { const m = Math.min(file, 25); for (let i = 0; i < m; i++) tirer(); file -= m; dire(); } anim += dt; g.clearRect(0, 0, 900, 370); const m = N(), col = m > 20 ? 9 : 5, c = m > 20 ? 25 : 42;
      ['tas de gauche', 'tas de droite'].forEach((nom, i) => { const x0 = 30 + i * 270, y0 = 62, s = tas.slice(i * m, i * m + m), L = anim < .5 ? 0 : 1; O.txt(g, n ? nom : i ? 'avec un faux Richard' : 'avec un faux Louis', x0, 32, { s: 18, w: 800 });
        s.sort((a, b) => b - a).forEach((v, j) => { const f = U.ease(U.clamp(anim * 1.6 - j / m * .5, 0, 1)), x = x0 + (j % col) * c, y = y0 + (j / col | 0) * c, X = U.lerp(290 + Math.sin(j * 7 + i) * 60, x, f), Y = U.lerp(150 + Math.cos(j * 5) * 60, y, f); O.boite(g, X, Y, c - 5, c - 5, 4, f < .5 ? '#fff' : v ? (q === 'l' ? C.rose : C.bleu) : '#e6e9f4', 1.5); });
        if (L) O.txt(g, s.filter(Boolean).length + ' voix pour ' + T[q][0], x0, y0 + Math.ceil(m / col) * c + 26, { s: 19, w: 800, c: q === 'l' ? '#c21f6c' : C.bleu }); });
      const pas = 2, P = (A() + B()) % 2, M = Math.max(k < 1 ? 8 : 16, 2), X = e => 725 + e / M * 145, y0 = 300, mx = Math.max(12, ...Object.values(H)), larg = 145 / M * pas - 2; O.txt(g, 'écart entre les deux tas', 725, 32, { s: 18, w: 800, a: 'center' });
      Object.keys(H).forEach(e => { if (Math.abs(e) > M) return; const h = H[e] / mx * 215; O.boite(g, X(+e) - larg / 2, y0 - h, larg, h, 2, Math.abs(e) >= Math.abs(obs()) ? C.corail : '#c3ccec', 0); }); O.ligne(g, 570, y0, 882, y0, C.encre, 2.5);
      for (let e = -M + ((M + P) % 2); e <= M; e += M > 8 ? 4 : 2) O.txt(g, (e > 0 ? '+' : e < 0 ? '−' : '') + Math.abs(e), X(e), y0 + 20, { s: 14, w: 400, a: 'center', c: C.mut });
      [-1, 1].forEach(s => { if (s < 0 && !n) return; O.ligne(g, X(s * Math.abs(obs())), y0 + 4, X(s * Math.abs(obs())), 78, C.corail, 3, [6, 5]); }); O.txt(g, 'écart observé', U.clamp(X(Math.abs(obs())), 640, 800), 66, { s: 16, w: 800, c: '#d1382a', a: 'center' });
    } };
  });

  S.register('leurre', function (root) {
    const st = S.stage(root, 900, 400), g = st.g, X0 = 90, Y0 = 350, W = 740, H = 310, A = [.76, .32], B = [.3, .8]; let L = [.62, .62], p = 0;
    const px = q => [X0 + q[0] * W, Y0 - q[1] * H]; S.pointer(st, { down: b, drag: b }); function b(x, y) { L = [U.clamp((x - X0) / W, .02, .98), U.clamp((Y0 - y) / H, .02, .98)]; } const rd = UI.readout(root);
    return { frame(t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 400); const [xa, ya] = px(A), [xb, yb] = px(B), [x, y] = px(L), a = L[0] < A[0] && L[1] < A[1], bb = L[0] < B[0] && L[1] < B[1];
      g.fillStyle = a && !bb ? '#cbd5ff' : '#eef1ff'; g.fillRect(xb, ya, xa - xb, Y0 - ya); g.fillStyle = bb && !a ? '#ffcbe2' : '#fff0f7'; g.fillRect(X0, yb, xb - X0, ya - yb); g.fillStyle = a && bb ? '#d5d8e6' : '#f1f2f7'; g.fillRect(X0, ya, xb - X0, Y0 - ya);
      O.txt(g, 'battu par A seul', (xa + xb) / 2, Y0 - 14, { a: 'center', s: 17, c: C.bleu }); O.txt(g, 'battu par B seul', X0 + 10, yb + 26, { s: 17, c: C.rose }); O.txt(g, 'battu par les deux', X0 + 10, Y0 - 14, { s: 17, c: C.mut });
      O.fleche(g, X0, Y0, X0 + W + 40, Y0, C.encre, 3); O.fleche(g, X0, Y0, X0, 20, C.encre, 3); O.txt(g, 'de moins en moins cher', X0 + W + 30, Y0 + 32, { a: 'right', s: 19 }); g.save(); g.translate(58, 40); g.rotate(-Math.PI / 2); O.txt(g, 'de plus en plus complet', 0, 0, { a: 'right', s: 19 }); g.restore();
      const c = a && !bb ? [xa, ya, C.bleu] : bb && !a ? [xb, yb, C.rose] : null; p = O.plus(p, c ? 1 : 0, dt, 5); if (c) { const k = .72 * p; O.fleche(g, x, y, x + (c[0] - x) * k, y + (c[1] - y) * k, c[2], 6); }
      O.disque(g, xa, ya, 27 + (a && !bb ? 5 : 0), C.bleu, 3); O.txt(g, 'A', xa, ya + 9, { a: 'center', s: 26, w: 800, c: '#fff' }); O.disque(g, xb, yb, 27 + (bb && !a ? 5 : 0), C.rose, 3); O.txt(g, 'B', xb, yb + 9, { a: 'center', s: 26, w: 800, c: '#fff' }); O.disque(g, x, y, 21, C.jaune, 3); O.txt(g, 'X', x, y + 8, { a: 'center', s: 22, w: 800 });
      rd.innerHTML = a && bb ? 'X est moins bien que A <b>et</b> que B : personne n’est avantagé.' : a ? 'X est moins bien que A en tout, mais pas que B. <b>A devient la bonne affaire évidente.</b>' : bb ? 'X est moins bien que B en tout, mais pas que A. <b>B devient la bonne affaire évidente.</b>' : 'X n’est battu ni par A ni par B : c’est un vrai concurrent. <b>Faites glisser X</b> pour en faire un leurre.';
    } };
  });

  S.register('vies', function (root) {
    const st = S.stage(root, 900, 330), g = st.g, N = 600; let m = 's', tir = null, H = [], an = 1; const T = { s: ['200 personnes seront sauvées', 1, 0], d: ['400 personnes mourront', 0, 1] };
    const row = UI.row(root), ch = UI.chips(row, [{ id: 's', label: 'A : « 200 sauvées »' }, { id: 'd', label: 'A : « 400 morts »' }], { value: 's', onchange: i => { m = i; tir = null; } }); UI.btn(row, 'B : tirer au sort', () => { m = 'b'; ch.set('x'); tir = Math.random() < 1 / 3 ? 600 : 0; H.push(tir); an = 0; }, 'main'); UI.btn(row, 'B : 100 fois', () => { m = 'b'; ch.set('x'); for (let i = 0; i < 100; i++) H.push(tir = Math.random() < 1 / 3 ? 600 : 0); an = 0; }); const rd = UI.readout(root);
    return { frame(t, dt) {
      if (!st.fit()) return; an = Math.min(1, an + dt * 1.6); g.clearRect(0, 0, 900, 330); const v = m === 'b' ? tir : 200;
      for (let i = 0; i < N; i++) { const x = 38 + (i % 40) * 21.1, y = 24 + (i / 40 | 0) * 20.2, ok = i % 40 < v / 15; g.globalAlpha = m === 's' && !ok || m === 'd' && ok ? .32 : 1; if (m === 'b' && an < 1) g.globalAlpha = Math.random() < an ? 1 : .2; O.disque(g, x, y, 7.4, ok ? C.menthe : C.corail, 0); } g.globalAlpha = 1;
      const s = H.reduce((a, b) => a + b, 0) / H.length; rd.innerHTML = m === 'b' ? `Ce tirage : <b>${v} sauvées</b>. Moyenne sur ${H.length} tirage${H.length > 1 ? 's' : ''} : <b>${fr(s)}</b> sauvées (à la longue, 200).` : `« <b>${T[m][0]}</b> » : la situation dessinée est la même, seule la phrase change.`;
    } };
  });

  /* ================================================ raisonner */
  const CARTES = {
    wason: { f: ['E', 'K', '4', '7'], d: ['2', '6', 'M', 'A'], bon: [0, 3], casse: [3], fin: ['<b>E</b> : au dos, il faut un nombre pair. À vérifier.', '<b>K</b> : la règle ne dit rien des consonnes. Inutile.', '<b>4</b> : au dos, voyelle ou consonne, la règle tient. Inutile !', '<b>7</b> : au dos, une voyelle suffirait à casser la règle. À vérifier.'] },
    bar: { mots: true, f: ['boit une bière', '16 ans', '25 ans', 'boit un jus de fruit'], d: ['19 ans', 'boit une bière !', 'boit une bière', '15 ans'], bon: [0, 1], casse: [1], fin: ['Alcool : on vérifie l’<b>âge</b>.', 'Mineur : on vérifie le <b>verre</b>.', 'Majeur : il boit ce qu’il veut. Inutile.', 'Sans alcool : tous les âges conviennent. Inutile.'] }
  };
  S.register('cartes', function (root) {
    const K = CARTES[root.dataset.jeu], j = S.el('div', 'jeu' + (K.mots ? ' mots' : '')); root.appendChild(j); let vu = false; const L = K.f.map((f, i) => O.bouton(j, `<span>${f}</span><span>${K.d[i]}</span>`, '', b => { if (vu) { rd.innerHTML = K.fin[i]; return; } b.classList.toggle('choisi'); })); K.casse.forEach(i => L[i].classList.add('casse'));
    const row = UI.row(root), b = UI.btn(row, 'Retourner les cartes choisies', () => { if (vu) { vu = false; L.forEach(x => x.classList.remove('vu', 'choisi')); b.textContent = 'Retourner les cartes choisies'; rd.innerHTML = dep; return; } const c = L.map((x, i) => x.classList.contains('choisi') ? i : -1).filter(i => i >= 0); if (!c.length) return; vu = true; c.forEach(i => L[i].classList.add('vu')); b.textContent = '↺ Rejouer'; const ok = c.join() === K.bon.join(), oubli = K.bon.filter(i => !c.includes(i)).length, trop = c.filter(i => !K.bon.includes(i)).length;
      rd.innerHTML = (ok ? '<b>Exactement les bonnes cartes.</b>' : [oubli && 'Il manque une carte utile', trop && (trop > 1 ? trop + ' cartes retournées' : 'une carte retournée') + ' pour rien'].filter(Boolean).join(', et ').replace(/^./, x => x.toUpperCase()) + '.') + ' Cliquez sur une carte pour savoir pourquoi.'; }, 'main'); const rd = UI.readout(root), dep = 'Cliquez sur les cartes que la classe veut retourner.'; rd.innerHTML = dep; return {};
  });

  /* 2-4-6 (Wason, 1960) : la règle est simplement « trois nombres croissants » */
  S.register('triplets', function (root) {
    const b = S.el('div', 'trip'), g = S.el('div'), l = S.el('div', 'trip-l', '<div><span>2 ; 4 ; 6</span><span>oui</span></div>'); b.append(g, l); root.appendChild(b); let o = 1, n = 0;
    g.innerHTML = '<p style="margin:.3em 0 .8em">Une règle secrète accepte certains triplets. <b>2 ; 4 ; 6</b> la respecte. Proposez-en d’autres pour la découvrir.</p>'; const z = S.el('div', '', ''), I = [8, 10, 12].map(v => { const i = O.muet(document.createElement('input')); i.type = 'text'; i.inputMode = 'numeric'; i.placeholder = "?"; i.style.marginRight = '10px'; z.appendChild(i); return i; }); g.appendChild(z);
    const r = S.el('div', 'sw-ctrl'); r.style.justifyContent = 'flex-start'; g.appendChild(r); const m = S.el('div', '', ''); m.style.marginTop = '14px'; m.style.lineHeight = '1.4'; g.appendChild(m);
    const test = () => { const v = I.map(i => parseFloat(i.value.replace(',', '.'))); if (v.some(x => !isFinite(x))) { m.innerHTML = 'Il faut trois nombres.'; return; } const ok = v[0] < v[1] && v[1] < v[2]; ok ? o++ : n++; const d = S.el('div', ok ? '' : 'non', `<span>${v.map(x => O.nb(x, 3)).join(' ; ')}</span><span>${ok ? 'oui' : 'non'}</span>`); l.prepend(d); m.innerHTML = `<b>${o}</b> oui, <b>${n}</b> non.` + (o + n > 4 && !n ? '<br>Que des « oui » : avez-vous essayé de <b>casser</b> votre hypothèse ?' : ''); I.forEach(i => { i.value = ''; }); I[0].focus(); };
    UI.btn(r, 'Tester', test, 'main'); UI.btn(r, 'Dévoiler la règle', () => { m.innerHTML = 'La règle : <b>trois nombres dans l’ordre croissant</b>, tout simplement.<br>« 8 ; 10 ; 12 » donne « oui », mais ne départage pas « de deux en deux » et « croissants ». Seul un essai comme « 1 ; 2 ; 50 » le fait.'; }); I.forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') test(); })); return {};
  });

  S.register('quelbiais', function (root) {
    return O.rafale(root, [
      { q: 'Sur l’étiquette : <s>120 €</s> <b>59 €</b>.', r: 'anc', e: 'Le prix barré sert d’<b>ancre</b> : 59 € paraît peu à côté de 120 €, même si l’article ne les a jamais valus.' },
      { q: 'Au cinéma, le pop-corn : petit 4 €, moyen 7 €, <b>grand 7,50 €</b>.', r: 'leu', e: 'Le moyen est là pour être refusé : presque aussi cher que le grand, et moins bien. C’est un <b>leurre</b>.' },
      { q: 'Un chirurgien annonce « 90 % de survie » plutôt que « 10 % de décès ».', r: 'cad', e: 'Les deux phrases disent la même chose. Le <b>cadrage</b> positif rend l’opération plus acceptable.' },
      { q: 'Persuadé que la pleine lune agite les élèves, un professeur note chaque soir de pleine lune agité.', r: 'con', e: 'Il ne note ni les pleines lunes calmes, ni les autres soirs agités : il ne cherche qu’à <b>confirmer</b>.' },
      { q: 'Au téléphone, une conductrice regarde la route et ne voit pas le piéton.', r: 'att', e: 'Regarder ne suffit pas : l’attention est occupée ailleurs. C’est la <b>cécité d’inattention</b>, comme avec le gorille.' },
      { q: 'Un vendeur de voitures commence par vous montrer le modèle à 45 000 €.', r: 'anc', e: 'Il pose l’<b>ancre</b> haut. Le modèle à 28 000 € semblera raisonnable.' },
      { q: '« Ne perdez pas 200 € par an ! » marche mieux que « Gagnez 200 € par an ! »', r: 'cad', e: 'Même somme, deux <b>cadrages</b>. La version « perte » touche plus : nous détestons perdre.' }
    ], [{ id: 'anc', label: 'Ancrage', color: C.bleu }, { id: 'leu', label: 'Leurre', color: C.orange }, { id: 'cad', label: 'Cadrage', color: C.rose }, { id: 'con', label: 'Confirmation', color: C.violet }, { id: 'att', label: 'Inattention', color: C.menthe }]);
  });
})();
