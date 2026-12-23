/*
 * Présentation « Inférence bayésienne » (terminale enseignement scientifique) : animations.
 * À charger après /js/soleil/core.js et /js/tes/oeil.js (sondages, quiz en rafale). Style : static/css/bayes.css.
 * Convention : rouge = l'hypothèse H est vraie, bleu = elle est fausse ; couleur vive = correspond à l'information reçue.
 */
(function () {
  'use strict';
  const S = window.Soleil, U = S.util, UI = S.ui, O = S.oeil, ease = U.ease, clamp = U.clamp, lerp = U.lerp;
  const C = { encre: '#22202b', mut: '#5a5562', R: '#e04a35', B: '#2f73d6', Rp: '#f8d5cc', Bp: '#d3e1f8', or: '#f2b632', vert: '#1f7a55', post: '#7a2f8f', sable: '#efe4cc', creme: '#fffaf0', gris: '#b9b0a0' };
  const nb = (x, d) => U.fr(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : d == null ? 1 : d);
  /** probabilité en %, avec juste ce qu'il faut de décimales */
  const pc = p => { const x = p * 100; return (x === 0 || x >= 99.995 ? U.fr(x) : x < .1 ? U.fr(x, 3) : x < 1 ? U.fr(x, 2) : x < 10 ? nb(Math.round(x * 10) / 10) : x > 99 ? U.fr(x, 2) : U.fr(x)) + ' %'; };
  /** effectif : entier dès qu'il dépasse une dizaine */
  const en = x => nb(x > 9.5 ? Math.round(x) : x);
  const dire = (el, h) => { el.innerHTML = U.typo(h); };
  /** texte : o = { s taille, w graisse, c couleur, a alignement, f police à empattement, h halo } */
  function T(g, str, x, y, o) { o = o || {}; g.font = (o.w || 600) + ' ' + (o.s || 18) + 'px ' + (o.f ? "'Fraunces', Georgia, serif" : "'Figtree', 'Source Sans Pro', sans-serif"); g.textAlign = o.a || 'left'; if (o.h) { g.lineWidth = 5; g.lineJoin = 'round'; g.strokeStyle = o.h; g.strokeText(str, x, y); } g.fillStyle = o.c || C.encre; g.fillText(str, x, y); }
  /** jeton de jeu ; ex : écrasement horizontal (pour le retourner) */
  function jeton(g, x, y, r, c, ex) {
    ex = ex == null ? 1 : Math.max(.04, Math.abs(ex)); g.beginPath(); g.ellipse(x, y, r * ex, r, 0, 0, U.TAU); g.fillStyle = c; g.fill(); if (r < 9) { g.lineWidth = 1; g.strokeStyle = 'rgba(34,32,43,.45)'; g.stroke(); return; }
    g.save(); g.translate(x, y); g.scale(ex, 1); g.lineWidth = r * .24; g.strokeStyle = '#fff4dc'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(0, 0, r * .87, i * U.TAU / 6 - .17, i * U.TAU / 6 + .17); g.stroke(); } g.lineWidth = r * .06; g.beginPath(); g.arc(0, 0, r * .62, 0, U.TAU); g.stroke(); g.lineWidth = 1.4; g.strokeStyle = 'rgba(34,32,43,.5)'; g.beginPath(); g.arc(0, 0, r, 0, U.TAU); g.stroke(); g.restore();
  }
  const boite = O.boite, ligne = O.ligne, fleche = O.fleche, plus = O.plus;
  /** barre partagée : part p en rouge, le reste en bleu */
  function barre(g, x, y, w, h, p, l1, l2) { const u = clamp(p, 0, 1) * w; g.save(); g.beginPath(); g.roundRect(x, y, w, h, 9); g.clip(); g.fillStyle = C.B; g.fillRect(x, y, w, h); g.fillStyle = C.R; g.fillRect(x, y, u, h); g.restore(); g.lineWidth = 2; g.strokeStyle = C.encre; g.beginPath(); g.roundRect(x, y, w, h, 9); g.stroke(); const s = Math.min(20, h * .55); g.font = '800 ' + s + "px 'Figtree', 'Source Sans Pro', sans-serif"; if (l1 && u > g.measureText(l1).width + 10) T(g, l1, x + u / 2, y + h / 2 + s * .36, { a: 'center', s, w: 800, c: '#fff' }); g.font = '800 ' + s + "px 'Figtree', 'Source Sans Pro', sans-serif"; if (l2 && w - u > g.measureText(l2).width + 10) T(g, l2, x + u + (w - u) / 2, y + h / 2 + s * .36, { a: 'center', s, w: 800, c: '#fff' }); }

  /* ================================================ page de titre : une croyance qui bascule */
  const souris = { x: 0, t: -9 }; addEventListener('pointermove', e => { souris.x = e.clientX; souris.t = performance.now() / 1000; }, { passive: true });
  S.register('hero-jetons', function (root) {
    const st = S.stage(root, 860, 236), g = st.g, r = O.hasard(5), N = 100, J = Array.from({ length: N }, (_, i) => ({ s: clamp(((i % 20) / 19) * .8 + r() * .2, .01, .99), a: 1 })); let p = .5;
    return { frame(t, dt) {
      if (!st.fit()) return; const v = t - souris.t < 4 ? clamp(souris.x / innerWidth, .02, .98) : .5 + .38 * Math.sin(t * .6); p = plus(p, v, dt, 5); g.clearRect(0, 0, 860, 236);
      J.forEach((j, i) => { j.a = plus(j.a, j.s < p ? 1 : -1, dt, 9); const x = 32 + (i % 20) * 41.9, y = 32 + (i / 20 | 0) * 43; g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.ellipse(x + 2, y + 5, 18, 18, 0, 0, U.TAU); g.fill(); jeton(g, x, y, 18, j.a > 0 ? C.R : C.B, j.a); });
    } };
  });

  /* ================================================ 1. déduire, induire */
  S.register('poulet', function (root) {
    const st = S.stage(root, 900, 330), g = st.g; let n, fin, mort, tN, H, file = 0;
    const row = UI.row(root), b1 = UI.btn(row, 'Un jour de plus', () => { file++; }, 'main'), b2 = UI.btn(row, '50 jours', () => { file += 50; }); UI.btn(row, '↺', zero); const rd = UI.readout(root);
    function zero() { n = 0; fin = 170 + Math.random() * 120 | 0; mort = false; tN = 9; H = [.5]; file = 0; b1.disabled = b2.disabled = false; txt(); }
    function jour() { if (mort) return; n++; tN = 0; if (n >= fin) { mort = true; file = 0; b1.disabled = b2.disabled = true; } else H.push((n + 1) / (n + 2)); txt(); }
    function txt() { dire(rd, mort ? `Jour ${n} : la main lui tord le cou. Jamais le poulet n’avait été <b>aussi confiant que la veille</b>.` : n ? `${n} jour${n > 1 ? 's' : ''}, ${n} repas. « Demain, cette main me nourrira » : confiance <b>${pc(H[n])}</b>.` : 'Un poulet voit arriver une main. Que va-t-elle faire ?'); }
    zero();
    return { frame(t, dt) {
      if (!st.fit()) return; if (file > 0) { const k = file > 5 ? 2 : 1; for (let i = 0; i < k && file > 0; i++) { file--; jour(); } } tN += dt; g.clearRect(0, 0, 900, 330); const u = clamp(tN / .5, 0, 1), sol = 282;
      boite(g, 10, 12, 370, 306, 14, mort ? '#d9d2c4' : '#e2f0d9', 0); g.fillStyle = mort ? '#a99f8c' : '#9dc48a'; g.beginPath(); g.roundRect(10, sol, 370, 36, [0, 0, 14, 14]); g.fill();
      if (!mort) { const bec = Math.abs(Math.sin(t * 6)) * (tN < 1.6 ? 1 : 0), y = sol - 78; g.lineCap = 'round'; ligne(g, 118, y + 40, 114, sol, '#e08a1e', 5); ligne(g, 146, y + 40, 150, sol, '#e08a1e', 5);
        g.beginPath(); g.moveTo(66, y - 34); g.quadraticCurveTo(70, y + 50, 132, y + 46); g.quadraticCurveTo(192, y + 40, 186, y - 14); g.lineTo(168, y - 52); g.quadraticCurveTo(140, y - 6, 66, y - 34); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 3; g.strokeStyle = C.encre; g.stroke();
        g.save(); g.translate(174, y - 40); g.rotate(bec * .75); [-10, 2, 14].forEach((x, i) => { g.beginPath(); g.arc(x, -26 - (i === 1 ? 4 : 0), 9, 0, U.TAU); g.fillStyle = C.R; g.fill(); }); g.beginPath(); g.arc(2, 0, 25, 0, U.TAU); g.fillStyle = '#fff'; g.fill(); g.stroke(); g.beginPath(); g.moveTo(25, -5); g.lineTo(46, 4); g.lineTo(24, 11); g.closePath(); g.fillStyle = '#f0a02e'; g.fill(); g.stroke(); g.beginPath(); g.arc(10, -5, 4, 0, U.TAU); g.fillStyle = C.encre; g.fill(); g.restore();
        g.beginPath(); g.moveTo(92, y); g.quadraticCurveTo(120, y + 40, 154, y + 6); g.stroke(); for (let i = 0; i < 9; i++) { const f = clamp(u * 1.6 - i * .06, 0, 1); if (n && tN < 1.8) O.disque(g, 262 + Math.sin(i * 9) * 26, lerp(112, sol - 4, f * f), 4, '#d99a2b', 1); } }
      else T(g, '✝', 130, sol - 14, { s: 84, a: 'center', c: '#6d665a', w: 400 });
      const mx = mort ? 292 : 262 + (1 - Math.min(1, u * 1.4)) * 70, my = mort ? 150 : 92 - (tN > 1.8 ? 40 : 0) * Math.min(1, (tN - 1.8) * 2); g.save(); g.translate(mx, my); g.fillStyle = mort ? C.R : '#3e6aa8'; g.fillRect(48, -20, 60, 40); g.fillStyle = '#efb891'; g.strokeStyle = C.encre; g.lineWidth = 3; g.beginPath(); g.roundRect(-14, -18, 66, 36, 16); g.fill(); g.stroke(); [-9, 3, 15].forEach(y => { g.beginPath(); g.roundRect(-34, y - 7, 34, 12, 6); g.fill(); g.stroke(); }); g.restore();
      const x0 = 446, x1 = 880, y0 = 280, y1 = 46, X = d => x0 + (x1 - x0) * d / Math.max(20, H.length + 4), Y = p => y0 - (y0 - y1) * p; T(g, 'confiance du poulet', x0 - 34, 26, { s: 17, w: 700 }); [0, .5, 1].forEach(p => { ligne(g, x0, Y(p), x1, Y(p), p ? '#ddd0b5' : C.encre, p ? 1.5 : 2.5); T(g, p * 100 + ' %', x0 - 8, Y(p) + 5, { s: 14, a: 'right', w: 400, c: C.mut }); }); T(g, 'jours', x1, y0 + 24, { s: 15, a: 'right', w: 400, c: C.mut });
      g.beginPath(); H.forEach((p, i) => i ? g.lineTo(X(i), Y(p)) : g.moveTo(X(i), Y(p))); if (mort) { g.lineTo(X(n), Y(0)); } g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = C.R; g.stroke(); const L = H.length - 1; O.disque(g, X(mort ? n : L), Y(mort ? 0 : H[L]), 7, C.R, 2);
    } };
  });

  /* une boîte connue et un tirage caché (déduire), une boîte fermée et un tirage visible (induire) */
  S.register('boites', function (root) {
    const st = S.stage(root, 900, 320), g = st.g; let mode = 'd', cont = 1, tir = [], a = [], ouvert = false, k = 0; const rnd = Math.random, R = O.hasard(9), pos = Array.from({ length: 40 }, (_, i) => [92 + (i % 8) * 35 + (R() - .5) * 8, 92 + (i / 8 | 0) * 37 + (R() - .5) * 8]);
    const row = UI.row(root); UI.chips(row, [{ id: 'd', label: 'Déduire' }, { id: 'i', label: 'Induire' }], { value: 'd', onchange: i => { mode = i; zero(); } }); const b1 = UI.btn(row, '', () => { if (tir.length < 8) { tir.push(rnd() < cont); a.push(0); maj(); } }, 'main'), b2 = UI.btn(row, '', () => { if (mode === 'd') { cont = cont === 1 ? .8 : 1; tir = []; a = []; } else if (ouvert) return zero(); else ouvert = true; maj(); }), rd = UI.readout(root);
    function zero() { tir = []; a = []; ouvert = false; cont = mode === 'd' ? 1 : [1, .8, .5, .5, .25][rnd() * 5 | 0]; maj(); }
    const nR = () => Math.round(40 * cont);
    function maj() { b1.textContent = 'Tirer une boule'; b1.disabled = tir.length >= 8 || ouvert; b2.textContent = mode === 'd' ? (cont === 1 ? 'Changer 8 boules' : 'Que des rouges') : ouvert ? 'Nouvelle boîte' : 'Ouvrir la boîte'; b2.disabled = mode === 'i' && !tir.length; const r = tir.filter(Boolean).length;
      dire(rd, mode === 'd' ? (cont === 1 ? 'La boîte ne contient que des rouges. La prochaine boule ? <b>Rouge, à coup sûr.</b>' : 'Une boule sur cinq est bleue. La prochaine ? Rouge avec une probabilité de <b>80 %</b> : là encore, un calcul exact.') : ouvert ? `La boîte contenait <b>${nR()} rouges sur 40</b>. Qui avait parié là-dessus ?` : tir.length ? `${r} rouge${r > 1 ? 's' : ''} sur ${tir.length}. Que contient la boîte ? <b>On ne peut que parier</b>, et chaque tirage aide.` : 'La boîte est fermée. Que contient-elle ?'); }
    zero();
    return { frame(t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 320); k = plus(k, mode === 'i' ? 1 : 0, dt, 6); const vu = mode === 'd' || ouvert; T(g, 'la boîte', 214, 34, { a: 'center', s: 22, f: 1, w: 700 }); T(g, 'le tirage', 676, 34, { a: 'center', s: 22, f: 1, w: 700 }); boite(g, 62, 56, 304, 236, 14, vu ? '#fff' : '#a8794a', 3.5);
      if (vu) pos.forEach((q, i) => jeton(g, q[0], q[1], 14, (i * 17) % 40 < nR() ? C.R : C.B)); else { for (let i = 1; i < 5; i++) ligne(g, 64, 56 + i * 47, 364, 56 + i * 47, '#8a5f36', 2); T(g, '?', 214, 212, { a: 'center', s: 110, f: 1, w: 800, c: '#fff4dc' }); }
      for (let i = 0; i < 8; i++) { const x = 560 + (i % 4) * 78, y = 122 + (i / 4 | 0) * 84; g.setLineDash([5, 6]); g.lineWidth = 2; g.strokeStyle = C.gris; g.beginPath(); g.arc(x, y, 27, 0, U.TAU); g.stroke(); g.setLineDash([]); if (i < tir.length) { a[i] = Math.min(1, a[i] + dt * 2.6); const f = ease(a[i]); jeton(g, lerp(214, x, f), lerp(60, y, f) - Math.sin(f * Math.PI) * 50, 27, tir[i] ? C.R : C.B); } }
      g.save(); g.translate(456, 170); g.scale(lerp(1, -1, ease(k)), 1); fleche(g, -56, 0, 56, 0, mode === 'd' ? C.vert : C.or, 9); g.restore(); T(g, mode === 'd' ? 'certain' : 'un pari', 456, 142, { a: 'center', s: 18, w: 800, c: mode === 'd' ? C.vert : '#a06f00' }); 
    } };
  });

  /* A implique B : le petit disque est dans le grand */
  S.register('implication', function (root) {
    const st = S.stage(root, 900, 350), g = st.g; let p = [214, 206], vu = false; const CX = 250, CY = 178; S.pointer(st, { down: m, drag: m }); function m(x, y) { p = [clamp(x, 16, 484), clamp(y, 16, 334)]; if (zone() === 1) vu = true; }
    const zone = () => Math.hypot(p[0] - 214, p[1] - 206) < 82 ? 2 : Math.hypot(p[0] - CX, p[1] - CY) < 152 ? 1 : 0, rd = UI.readout(root);
    return { frame() {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 350); boite(g, 8, 8, 484, 334, 14, '#f4ecda', 0); O.disque(g, CX, CY, 152, '#ffe9b8', 3); O.disque(g, 214, 206, 82, '#f8c9bd', 3); T(g, 'mortels', 300, 82, { s: 22, f: 1, w: 700, a: 'center' }); T(g, 'chats', 214, 170, { s: 22, f: 1, w: 700, a: 'center' }); const z = zone(), nom = ['un caillou', 'Socrate', 'Félix'][z];
      jeton(g, p[0], p[1], 15, [C.mut, C.or, C.R][z]); T(g, nom, p[0], p[1] + 36, { s: 18, w: 800, a: 'center', h: '#fffaf0' });
      const E = [['chat ⇒ mortel', 'la règle', 1], ['pas mortel ⇒ pas chat', 'la contraposée : la même règle', 1], ['mortel ⇒ chat', 'la réciproque', 0]]; E.forEach((e, i) => { const y = 18 + i * 110, faux = !e[2] && vu, act = [z === 2, z === 0, z > 0][i]; boite(g, 516, y, 374, 94, 12, faux ? '#fbdcd5' : act ? '#e0f3e6' : '#fff', act ? 3 : 1.5, faux ? C.R : act ? C.vert : C.gris); T(g, e[0], 536, y + 40, { s: 25, f: 1, w: 700 }); T(g, faux ? 'fausse : Socrate est un contre-exemple' : e[1], 536, y + 70, { s: 17, w: faux ? 700 : 400, c: faux ? '#b3301e' : C.mut }); T(g, faux ? '✗' : e[2] ? '✓' : '?', 868, y + 45, { s: 30, w: 800, a: 'right', c: faux ? C.R : e[2] ? C.vert : C.mut }); });
      const h = z === 2 ? 'Félix est un chat : il est <b>forcément</b> mortel.' : z === 1 ? 'Socrate est mortel, et ce n’est <b>pas un chat</b>.' : 'Un caillou n’est pas mortel : ce n’est <b>sûrement pas</b> un chat.'; if (rd._h !== h) { rd._h = h; dire(rd, 'Déplacez le jeton. ' + h); }
    } };
  });

  S.register('raf-logique', root => O.rafale(root, [
    { q: '« S’il pleut, le sol est mouillé. »<br>Il pleut. Donc le sol est mouillé.', r: 'v', e: 'On va de la cause à la conséquence : c’est la règle elle-même.' },
    { q: '« S’il pleut, le sol est mouillé. »<br>Le sol est mouillé. Donc il pleut.', r: 'n', e: 'On vient peut-être d’arroser. C’est la réciproque, et rien ne dit qu’elle soit vraie. Mais la pluie devient <b>plus probable</b>.' },
    { q: '« S’il pleut, le sol est mouillé. »<br>Le sol est sec. Donc il ne pleut pas.', r: 'v', e: 'C’est la contraposée : s’il pleuvait, le sol serait mouillé.' },
    { q: '« Tous les tricheurs évitent mon regard. »<br>Paul évite mon regard. Donc Paul triche.', r: 'n', e: 'Paul est peut-être timide. Combien de non-tricheurs évitent aussi votre regard ?' },
    { q: '« Un nombre divisible par 6 est pair. »<br>35 est impair. Donc 35 n’est pas divisible par 6.', r: 'v', e: 'Encore la contraposée. Elle sert tout le temps en mathématiques.' },
    { q: '« Si la théorie est juste, l’éclipse aura lieu à 11 h. »<br>Elle a lieu à 11 h. Donc la théorie est juste.', r: 'n', e: 'Une théorie fausse peut prédire la bonne heure : celle de Ptolémée, avec la Terre au centre, y arrivait assez bien.' },
    { q: '« Si la théorie est juste, l’éclipse aura lieu à 11 h. »<br>Elle n’a pas lieu. Donc la théorie est fausse.', r: 'v', e: 'Voilà le seul verdict définitif que rende une expérience, si la mesure est bonne.' }
  ], [{ id: 'v', label: 'Valide', color: C.vert }, { id: 'n', label: 'Pas valide', color: C.R }]));

  S.register('raf-refutable', root => O.rafale(root, [
    { q: 'Tous les cygnes sont blancs.', r: 'r', e: 'Un seul cygne noir suffit. On en a trouvé en Australie en 1697.' },
    { q: 'Il pleuvra demain, ou il ne pleuvra pas.', r: 'i', e: 'Toujours vrai, quoi qu’il arrive : la phrase ne dit rien du temps qu’il fera.' },
    { q: 'La lumière d’une étoile est déviée quand elle passe près du Soleil.', r: 'r', e: 'Prédiction d’Einstein, mise à l’épreuve pendant l’éclipse de 1919. La théorie a survécu.' },
    { q: 'Vous allez vivre une rencontre importante, si vous savez la reconnaître.', r: 'i', e: 'Aucune rencontre ? C’est que vous n’avez pas su la reconnaître. L’horoscope ne prend aucun risque.' },
    { q: 'Un dragon invisible, silencieux et sans chaleur habite mon garage.', r: 'i', e: 'Chaque test échoue d’avance. C’est l’exemple de l’astronome Carl Sagan.' },
    { q: 'L’eau pure bout toujours à 100 °C.', r: 'r', e: 'Réfutable, et réfutée : en haut du mont Blanc, elle bout vers 85 °C.' },
    { q: 'Le complot est si bien fait que l’absence de preuves le confirme.', r: 'i', e: 'Si tout confirme une idée, même son contraire, alors aucune observation n’en dit rien.' }
  ], [{ id: 'r', label: 'On peut la réfuter', color: C.vert }, { id: 'i', label: 'Rien ne peut la réfuter', color: C.R }]));

  /* ================================================ 2. mettre à jour */
  S.register('steve', function (root) {
    const st = S.stage(root, 900, 320), g = st.g; let et = 0; const N = 210, r = O.hasard(3), P = Array.from({ length: N }, (_, i) => ({ h: i < 10, x: 0, y: 0, a: 1, c: 0 })); const ordre = Array.from({ length: N }, (_, i) => i).sort(() => r() - .5);
    const row = UI.row(root), b0 = UI.btn(row, '◂', () => { et = Math.max(0, et - 1); maj(); }), b1 = UI.btn(row, '', () => { et = Math.min(3, et + 1); maj(); }, 'main'), r1 = UI.row(root), s1 = UI.slider(r1, { label: 'bibliothécaires concernés', min: 0, max: 100, step: 10, value: 40, color: C.R, fmt: v => v + ' %', oninput: maj }), s2 = UI.slider(r1, { label: 'agriculteurs concernés', min: 0, max: 50, step: 1, value: 5, color: C.B, fmt: v => v + ' %', oninput: maj }), rd = UI.readout(root); let a = 4, b = 10;
    function maj() { a = Math.round(s1.get() / 10); b = Math.round(s2.get() * 2); b0.disabled = !et; b1.disabled = et === 3; b1.textContent = ['Voir les métiers', 'Qui ressemble au portrait ?', 'Ne garder qu’eux', 'Ne garder qu’eux'][et]; [s1, s2].forEach(s => { s.el.style.visibility = et > 1 ? 'visible' : 'hidden'; });
      dire(rd, ['210 personnes, avec les mêmes proportions qu’aux États-Unis. Steve est l’une d’elles.', '<b class="H">10 bibliothécaires</b> pour <b class="nH">200 agriculteurs</b>.', `Le portrait convient à <b class="H">${a}</b> bibliothécaire${a > 1 ? 's' : ''} et à <b class="nH">${b}</b> agriculteur${b > 1 ? 's' : ''}.`, a + b ? `Steve est l’un de ces ${a + b} : bibliothécaire avec une probabilité de <b>${a}/${a + b} = ${pc(a / (a + b))}</b>.` : 'Le portrait ne convient à personne !'][et]); }
    maj();
    return { frame(t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 320); let ka = 0, kb = 0; const tot = a + b, cols = Math.min(14, Math.max(1, Math.ceil(Math.sqrt(tot * 3)))), pas = Math.min(56, 760 / cols, 250 / Math.ceil(tot / cols)); 
      P.forEach((q, i) => { const ok = q.h ? i < a : i - 10 < b; let X, Y, A = 1, R = 10; const melange = ordre[i]; if (et === 0) { X = 40 + (melange % 30) * 28.3; Y = 42 + (melange / 30 | 0) * 38; } else { X = q.h ? 40 + (i % 2) * 28 : 142 + ((i - 10) % 25) * 29.6; Y = q.h ? 62 + (i / 2 | 0) * 50 : 46 + ((i - 10) / 25 | 0) * 33; }
        if (et >= 2 && !ok) A = .13; if (et === 3) { if (ok) { const k = q.h ? ka++ : a + kb++; X = 450 + (k % cols - (Math.min(cols, tot) - 1) / 2) * pas; Y = 160 + ((k / cols | 0) - (Math.ceil(tot / cols) - 1) / 2) * pas; R = Math.min(24, pas * .43); } else A = 0; }
        q.x = q.x ? plus(q.x, X, dt, 6) : X; q.y = q.y ? plus(q.y, Y, dt, 6) : Y; q.a = plus(q.a, A, dt, 7); q.r = plus(q.r || R, R, dt, 6); q.c = plus(q.c, et ? 1 : 0, dt, 6); g.globalAlpha = q.a; jeton(g, q.x, q.y, q.r, q.c < .5 ? '#a9a08e' : q.h ? C.R : C.B); g.globalAlpha = 1; });
      if (et === 1 || et === 2) { T(g, 'bibliothécaires', 14, 24, { s: 16, w: 800, c: C.R }); T(g, 'agriculteurs', 142, 24, { s: 16, w: 800, c: C.B }); }
    } };
  });

  /* le carré de côté 1 : largeur = croyance de départ, hauteurs = vraisemblances, aires vives = ce qui reste une fois l'information connue */
  S.register('carre', function (root) {
    const st = S.stage(root, 900, 392), g = st.g, X0 = 34, Y0 = 34, L = 330; let h = .5, u = .8, v = .2, garde = 0, but = 0, pris = null, cible = null;
    const PRE = { avis: [.5, .8, .2], steve: [1 / 21, .4, .05], inutile: [.3, .6, .6], preuve: [.3, .5, 0] }, post = () => { const a = h * u, b = (1 - h) * v; return a + b ? a / (a + b) : NaN; };
    S.pointer(st, { down(x, y) { cible = null; const xs = X0 + h * L; if (x < X0 - 24 || x > X0 + L + 24) return; if (Math.abs(x - xs) < 13) pris = 'h'; else if (x < xs) pris = Math.abs(y - (Y0 + L - u * L)) < 40 ? 'u' : null; else pris = Math.abs(y - (Y0 + L - v * L)) < 40 ? 'v' : null; }, drag(x, y) { if (pris === 'h') h = clamp((x - X0) / L, .01, .99); if (pris === 'u') u = clamp((Y0 + L - y) / L, 0, 1); if (pris === 'v') v = clamp((Y0 + L - y) / L, 0, 1); }, up() { pris = null; }, move(x, y) { const xs = X0 + h * L; st.cv.style.cursor = Math.abs(x - xs) < 13 && y > Y0 ? 'ew-resize' : x > X0 && x < X0 + L && Math.abs(y - (Y0 + L - (x < xs ? u : v) * L)) < 16 ? 'ns-resize' : 'default'; } });
    const row = UI.row(root); UI.btn(row, 'On apprend I', (e, b) => { but = 1 - but; b.textContent = but ? 'Oublier I' : 'On apprend I'; }, 'main'); UI.chips(row, [{ id: 'avis', label: 'Sans avis' }, { id: 'steve', label: 'Steve' }, { id: 'inutile', label: 'Information inutile' }, { id: 'preuve', label: 'Preuve' }], { value: 'avis', onchange: i => { cible = PRE[i]; } }); const rd = UI.readout(root); let mem = '';
    return { frame(t, dt) {
      if (!st.fit()) return; if (cible) { h = plus(h, cible[0], dt, 7); u = plus(u, cible[1], dt, 7); v = plus(v, cible[2], dt, 7); if (Math.abs(h - cible[0]) + Math.abs(u - cible[1]) + Math.abs(v - cible[2]) < .002) { [h, u, v] = cible; cible = null; } } garde = plus(garde, but, dt, 6); const xs = X0 + h * L, p = post(), yu = Y0 + L - u * L, yv = Y0 + L - v * L, al = 1 - garde; g.clearRect(0, 0, 900, 392);
      g.globalAlpha = Math.max(.12, al); g.fillStyle = C.Rp; g.fillRect(X0, Y0, xs - X0, L); g.fillStyle = C.Bp; g.fillRect(xs, Y0, X0 + L - xs, L); g.globalAlpha = 1; g.fillStyle = C.R; g.fillRect(X0, yu, xs - X0, u * L); g.fillStyle = C.B; g.fillRect(xs, yv, X0 + L - xs, v * L);
      g.globalAlpha = Math.max(.25, al); g.lineWidth = 2.5; g.strokeStyle = C.encre; g.strokeRect(X0, Y0, L, L); g.globalAlpha = 1; ligne(g, xs, Y0, xs, Y0 + L, '#fff', 4); ligne(g, X0, yu, xs, yu, '#fff', 4); ligne(g, xs, yv, X0 + L, yv, '#fff', 4); O.boite(g, xs - 6, Y0 + L / 2 - 17, 12, 34, 6, '#fff', 2.5); if (xs - X0 > 36) O.boite(g, (X0 + xs) / 2 - 17, yu - 6, 34, 12, 6, '#fff', 2.5); O.boite(g, (xs + X0 + L) / 2 - 17, yv - 6, 34, 12, 6, '#fff', 2.5);
      T(g, 'H vraie : ' + pc(h), X0 - 12, 22, { s: 17, w: 800, c: '#b3301e' }); T(g, 'fausse : ' + pc(1 - h), X0 + L, 22, { s: 17, w: 800, c: '#1f56a8', a: 'right' });
      const x = 418; T(g, 'I se produit dans', x, 62, { s: 18, c: C.mut, w: 600 }); T(g, pc(u) + ' des cas si H est vraie', x, 90, { s: 21, w: 800, c: '#b3301e' }); T(g, pc(v) + ' des cas si H est fausse', x, 118, { s: 21, w: 800, c: '#1f56a8' });
      T(g, 'Avant : H vraie à ' + pc(h), x, 172, { s: 19, w: 700 }); barre(g, x, 184, 452, 40, h); g.globalAlpha = Math.max(0, garde * 1.2 - .2); T(g, isNaN(p) ? 'I ne se produit jamais' : 'Après : H vraie à ' + pc(p), x, 270, { s: 19, w: 700 }); if (!isNaN(p)) { barre(g, x, 282, 452, 56, p); T(g, 'aire rouge vif', x + 4, 364, { s: 16, w: 700, c: '#b3301e' }); T(g, 'aire bleu vif', x + 448, 364, { s: 16, w: 700, c: '#1f56a8', a: 'right' }); } g.globalAlpha = 1;
      const m = but ? (isNaN(p) ? '' : u > v + .005 ? `I s’explique mieux si H est vraie : la croyance <b class="H">monte</b> de ${pc(h)} à <b>${pc(p)}</b>.` : v > u + .005 ? `I s’explique mieux si H est fausse : la croyance <b class="nH">baisse</b> de ${pc(h)} à <b>${pc(p)}</b>.` : 'I est aussi fréquente dans les deux cas : <b>elle n’apprend rien</b>.') : 'Le carré contient tous les cas possibles. Déplacez ses trois poignées blanches.'; if (m !== mem) { mem = m; dire(rd, m); }
    } };
  });

  S.register('raf-sens', root => O.rafale(root, [
    { q: 'H : « il a plu cette nuit ».<br>On constate que la route est mouillée.', r: 'p', e: 'Une route mouillée est presque certaine s’il a plu, rare sinon.' },
    { q: 'H : « cette pièce est truquée ».<br>On obtient pile au premier lancer.', r: 'r', e: 'Tout dépend du truquage. Si l’on ignore de quel côté penche la pièce, <b>pile est aussi probable dans les deux cas</b>.' },
    { q: 'H : « le majordome est coupable ».<br>Il a un alibi, confirmé par trois témoins.', r: 'm', e: 'Trois témoins, c’est bien plus fréquent chez les innocents.' },
    { q: 'H : « cette personne est coupable ».<br>Elle transpire pendant l’interrogatoire.', r: 'r', e: 'Un innocent accusé transpire aussi. L’information ne départage presque pas les deux hypothèses.' },
    { q: 'H : « mon horoscope est fiable ».<br>Il annonçait des hauts et des bas, et j’en ai eu.', r: 'r', e: 'Tout le monde a des hauts et des bas : l’annonce se réalise autant si l’horoscope est vide.' },
    { q: 'H : « le bus est déjà passé ».<br>Il y a beaucoup de monde à l’arrêt.', r: 'm', e: 'Un arrêt plein est surtout le signe d’un bus qui n’est pas encore venu.' },
    { q: 'H : « Zoé sait jouer du piano ».<br>Elle vient de jouer une sonate sans faute.', r: 'p', e: 'Quasi impossible si H était fausse : <b>une seule observation</b> suffit presque à conclure.' }
  ], [{ id: 'p', label: 'H plus probable', color: C.R }, { id: 'r', label: 'Rien ne change', color: '#8a8272' }, { id: 'm', label: 'H moins probable', color: C.B }]));

  /* un dé équilibré, ou un dé qui donne 6 une fois sur deux ? */
  const PTS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]] };
  function de(g, x, y, c, n, f) { boite(g, x - c / 2, y - c / 2, c, c, c * .2, f || '#fff', 2.5); PTS[n].forEach(p => { g.beginPath(); g.arc(x + p[0] * c * .26, y + p[1] * c * .26, c * .09, 0, U.TAU); g.fillStyle = C.encre; g.fill(); }); }
  S.register('de', function (root) {
    const st = S.stage(root, 900, 330), g = st.g; let pipe, L, H, file = 0, att = 0, vu, tL = 9; const row = UI.row(root), b1 = UI.btn(row, 'Lancer', () => { file++; }, 'main'), b2 = UI.btn(row, '10 fois', () => { file += 10; }), b3 = UI.btn(row, 'Révéler', () => { vu = true; txt(); }); UI.btn(row, '↺ Autre dé', zero); const rd = UI.readout(root);
    function zero() { pipe = Math.random() < .5; L = []; H = [.5]; vu = false; file = 0; txt(); }
    function lance() { const s = Math.random(), n = pipe ? (s < .5 ? 6 : 1 + (Math.random() * 5 | 0)) : 1 + (s * 6 | 0), p = H[H.length - 1], o = p / (1 - p) * (n === 6 ? 3 : .6); L.push(n); H.push(o / (1 + o)); tL = 0; txt(); }
    function txt() { const p = H[H.length - 1], n = L.length, d = L[n - 1]; b3.disabled = !n || vu; dire(rd, vu ? `Le dé était <b class="${pipe ? 'H' : 'nH'}">${pipe ? 'pipé' : 'équilibré'}</b>. ${(p > .5) === pipe ? 'Bien parié !' : 'Le hasard nous a trompés : il fallait d’autres lancers.'}` : !n ? 'Ce dé est <b class="nH">équilibré</b>, ou <b class="H">pipé</b> : il donne alors 6 une fois sur deux. À vous de deviner.' : d === 6 ? 'Un 6 : trois fois plus fréquent avec le dé pipé, donc <b>cote × 3</b>.' : `Un ${d} : moins fréquent avec le dé pipé, donc <b>cote × 0,6</b>.`); }
    zero();
    return { frame(t, dt) {
      if (!st.fit()) return; att -= dt; if (file > 0 && att <= 0) { file--; att = file > 1 ? .1 : .05; lance(); } tL += dt; g.clearRect(0, 0, 900, 330); const n = L.length, p = H[n];
      if (n) { g.save(); g.translate(112, 118); g.rotate((1 - Math.min(1, tL * 4)) * 2); de(g, 0, 0, 118, L[n - 1], vu ? (pipe ? '#f8d5cc' : '#d3e1f8') : '#fff'); g.restore(); } else { boite(g, 53, 59, 118, 118, 22, '#fff', 2.5); T(g, '?', 112, 142, { s: 70, f: 1, w: 800, a: 'center' }); }
      const six = L.filter(x => x === 6).length; T(g, n ? `${six} six en ${n} lancer${n > 1 ? 's' : ''}` : 'dé mystère', 112, 214, { s: 18, w: 800, a: 'center' });
      const x0 = 268, x1 = 880, y0 = 214, y1 = 34, M = Math.max(20, n), X = i => x0 + (x1 - x0) * i / M, Y = q => y0 - (y0 - y1) * q; [0, .5, 1].forEach(q => { ligne(g, x0, Y(q), x1, Y(q), q === .5 ? '#ddd0b5' : C.gris, 1.5, q === .5 ? [6, 6] : null); T(g, q * 100 + ' %', x0 - 8, Y(q) + 5, { s: 14, a: 'right', w: 400, c: C.mut }); }); T(g, 'croyance : « le dé est pipé »', x0, 20, { s: 16, w: 700 });
      g.beginPath(); H.forEach((q, i) => i ? g.lineTo(X(i), Y(q)) : g.moveTo(X(i), Y(q))); g.lineWidth = 3.5; g.strokeStyle = C.encre; g.lineJoin = 'round'; g.stroke(); if (n <= 60) L.forEach((d, i) => O.disque(g, X(i + 1), Y(H[i + 1]), d === 6 ? 7 : 4.5, d === 6 ? C.R : C.B, 1.5));
      barre(g, 24, 262, 852, 52, p, 'pipé ' + pc(p), 'équilibré ' + pc(1 - p));
    } };
  });

  /* le CO₂ et le réchauffement : trois personnes, les mêmes données */
  S.register('avis', function (root) {
    const D = [['Le CO₂ de l’air a augmenté de moitié depuis 1850, et la température suit.', 90, 30], ['La haute atmosphère se refroidit pendant que le sol se réchauffe.', 90, 10], ['Depuis 1980, le Soleil ne brille pas davantage.', 80, 30], ['Les nuits se réchauffent plus vite que les jours.', 80, 30]].map(d => ({ t: d[0], a: d[1], b: d[2] })), Q = [['déjà convaincue', .9, C.R], ['sans avis', .5, C.vert], ['très sceptique', .05, C.B]];
    const st = S.stage(root, 900, 300), g = st.g; let n = 0, A = Q.map(q => D.map(() => q[1])); const tx = S.el('div', 'sw-read'); root.appendChild(tx); const r0 = UI.row(root), row = UI.row(root), b0 = UI.btn(r0, '◂', () => { n = Math.max(0, n - 1); maj(); }), s1 = UI.slider(row, { label: 'attendu si H est vraie', min: 1, max: 99, step: 1, value: 90, color: C.R, fmt: v => v + ' %', oninput: v => { if (n) D[n - 1].a = v; dit(); } }), s2 = UI.slider(row, { label: 'attendu si H est fausse', min: 1, max: 99, step: 1, value: 30, color: C.B, fmt: v => v + ' %', oninput: v => { if (n) D[n - 1].b = v; dit(); } }), b1 = UI.btn(r0, 'Donnée suivante ▸', () => { n = Math.min(4, n + 1); maj(); }, 'main');
    const val = (q, k) => { let o = q / (1 - q); for (let i = 0; i < k; i++) o *= D[i].a / D[i].b; return o / (1 + o); };
    function dit() { dire(tx, n ? `<b>Donnée ${n}</b> · ${D[n - 1].t}` : 'H : « le CO₂ est le principal responsable du réchauffement ». Trois personnes, trois avis de départ.'); }
    function maj() { b0.disabled = !n; b1.disabled = n === 4; [s1, s2].forEach(s => { s.el.style.visibility = n ? 'visible' : 'hidden'; }); if (n) { s1.set(D[n - 1].a); s2.set(D[n - 1].b); } dit(); }
    maj(); const aff = Q.map(q => [q[1], q[1], q[1], q[1], q[1]]);
    return { frame(t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 300); const x0 = 190, x1 = 800, y0 = 252, y1 = 26, X = i => x0 + (x1 - x0) * i / 4, Y = p => y0 - (y0 - y1) * p; [0, .5, 1].forEach(p => { ligne(g, x0, Y(p), x1, Y(p), '#ddd0b5', 1.5); T(g, p * 100 + ' %', x1 + 74, Y(p) + 5, { s: 14, a: 'right', w: 400, c: C.mut }); }); for (let i = 0; i <= 4; i++) { ligne(g, X(i), y1, X(i), y0, i <= n ? '#ddd0b5' : '#f1e9d6', 1.5); T(g, i ? 'donnée ' + i : 'au départ', X(i), y0 + 26, { s: 15, a: 'center', w: i === n ? 800 : 400, c: i <= n ? C.encre : C.gris }); }
      Q.forEach((q, k) => { for (let i = 0; i <= 4; i++) aff[k][i] = plus(aff[k][i], val(q[1], Math.min(i, n)), dt, 7); g.beginPath(); for (let i = 0; i <= n; i++) i ? g.lineTo(X(i), Y(aff[k][i])) : g.moveTo(X(0), Y(aff[k][0])); g.lineWidth = 4; g.strokeStyle = q[2]; g.lineJoin = 'round'; g.stroke(); for (let i = 0; i <= n; i++) O.disque(g, X(i), Y(aff[k][i]), 7, q[2], 2); T(g, q[0], x0 - 14, Y(q[1]) + 6, { s: 17, a: 'right', w: 800, c: q[2] }); });
      const E = Q.map((q, k) => ({ y: Y(aff[k][n]), v: aff[k][n], c: q[2] })).sort((a, b) => a.y - b.y); if (n) E.forEach((e, i) => { if (i) e.y = Math.max(e.y, E[i - 1].y + 19); T(g, pc(e.v), X(n) + 14, e.y + 6, { s: 17, w: 800, c: e.c, h: C.creme }); });
    } };
  });

  /* ================================================ 3. deux paradoxes */
  S.register('enfants', function (root) {
    const st = S.stage(root, 900, 330), g = st.g; let F = [], mode = 'tout', tot = [0, 0], k = 0; const COL = { F: '#7a4bb5', G: '#e39a1c' }; const row = UI.row(root), ch = UI.chips(row, [{ id: 'tout', label: 'Toutes' }, { id: 'une', label: '« Au moins une fille »' }, { id: 'jardin', label: 'Une fille au jardin' }], { value: 'tout', onchange: i => { mode = i; tot = [0, 0]; compte(); dit(); } }); UI.btn(row, 'Autres familles', () => { nais(); dit(); }, 'main'); UI.btn(row, '10 000 familles', () => { for (let i = 0; i < 104; i++) { nais(); } dit(); }); const rd = UI.readout(root);
    const garde = f => mode === 'tout' || (mode === 'une' ? f.e[0] === 'F' || f.e[1] === 'F' : f.e[f.j] === 'F');
    function nais() { F = Array.from({ length: 96 }, () => ({ e: [0, 1].map(() => Math.random() < .5 ? 'F' : 'G'), j: Math.random() < .5 ? 0 : 1 })); k = 0; compte(); }
    function compte() { const v = F.filter(garde); tot[0] += v.filter(f => f.e[0] === 'F' && f.e[1] === 'F').length; tot[1] += v.length; }
    function dit() { const p = tot[0] / tot[1] * 100, s = `<b>${nb(tot[0])}</b> ont deux filles, soit <b>${U.fr(p)} %</b>.`; dire(rd, mode === 'tout' ? `Sur ${nb(tot[1])} familles de deux enfants, ` + s : mode === 'une' ? `On écarte les familles de deux garçons. Sur les ${nb(tot[1])} qui restent, ` + s : `On écarte celles où c’est un garçon qui joue au jardin. Sur les ${nb(tot[1])} qui restent, ` + s); }
    nais(); dit();
    return { frame(t, dt) {
      if (!st.fit()) return; k += dt; g.clearRect(0, 0, 900, 330); F.forEach((f, i) => { const x = 14 + (i % 12) * 73, y = 8 + (i / 12 | 0) * 40, ok = garde(f), FF = f.e[0] === 'F' && f.e[1] === 'F'; f.a = plus(f.a == null ? 1 : f.a, ok ? 1 : .13, dt, 7); g.globalAlpha = f.a * clamp(k * 3 - i * .012, 0, 1); if (mode === 'jardin') { g.fillStyle = '#a9d68d'; g.beginPath(); g.roundRect(x + f.j * 32, y, 32, 35, 8); g.fill(); }
        f.e.forEach((e, q) => { O.disque(g, x + 16 + q * 32, y + 17, 13, COL[e], 1.5); T(g, e, x + 16 + q * 32, y + 23, { s: 16, w: 800, a: 'center', c: '#fff' }); }); if (ok && FF) { g.lineWidth = 3; g.strokeStyle = C.R; g.beginPath(); g.roundRect(x - 1, y - 1, 66, 37, 9); g.stroke(); } g.globalAlpha = 1; });
    } };
  });

  const chevre = new Image(); chevre.src = '/bayes-chevre.jpg';
  S.register('monty', function (root) {
    const st = S.stage(root, 900, 330), g = st.g, NB = { g: [0, 0], c: [0, 0] }; let n = 3, auto, choix, ouv, fini, lieu, garde, ang = [];
    const row = UI.row(root), bG = UI.btn(row, 'Garder ma porte', () => finir(true), 'main'), bC = UI.btn(row, 'Changer', () => finir(false), 'main'), bN = UI.btn(row, 'Nouvelle partie', neuf), bA = UI.btn(row, '1 000 parties de chaque', () => { for (let i = 0; i < 1000; i++) { NB.g[1]++; NB.c[1]++; if (Math.random() * n < 1) NB.g[0]++; if (Math.random() * n >= 1) NB.c[0]++; } }); UI.chips(row, [{ id: '3', label: '3 portes' }, { id: '10', label: '10 portes' }], { value: '3', onchange: i => { n = +i; NB.g = [0, 0]; NB.c = [0, 0]; neuf(); } }); const rd = UI.readout(root);
    function neuf() { auto = Math.random() * n | 0; choix = -1; ouv = []; fini = false; ang = Array(n).fill(0); boutons(); dire(rd, 'Une voiture, des chèvres. <b>Choisissez une porte.</b>'); }
    function boutons() { bG.disabled = bC.disabled = choix < 0 || fini; }
    function autre() { return Array.from({ length: n }, (_, i) => i).find(i => i !== choix && !ouv.includes(i)); }
    S.pointer(st, { down(x, y) { if (choix >= 0 || y > 240) return; const w = pas(), i = Math.floor((x - 12) / w); if (i < 0 || i >= n) return; choix = i; const reste = Array.from({ length: n }, (_, j) => j).filter(j => j !== i && j !== auto); if (i === auto) reste.splice(Math.random() * reste.length | 0, 1); ouv = reste; boutons(); dire(rd, `Monty, qui sait où est la voiture, ouvre ${n === 3 ? 'une porte' : n - 2 + ' portes'} : que des chèvres. <b>Gardez-vous la porte ${choix + 1}, ou prenez-vous la ${autre() + 1} ?</b>`); } });
    const pas = () => 876 / n;
    function finir(k) { garde = k; fini = true; const f = k ? choix : autre(), G = f === auto, z = k ? NB.g : NB.c; z[1]++; if (G) z[0]++; boutons(); dire(rd, `${G ? '<b class="nH">La voiture !</b>' : '<b class="H">Une chèvre…</b>'} ${k === G ? 'La voiture était derrière votre premier choix.' : 'Votre premier choix cachait une chèvre.'}`); }
    neuf();
    return { frame(t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 330); const w = pas(), L = Math.min(150, w - 14), y = 14, H = 208, last = fini ? (garde ? choix : autre()) : choix;
      for (let i = 0; i < n; i++) { const x = 12 + w * i + (w - L) / 2, o = ouv.includes(i) || fini; ang[i] = plus(ang[i], o ? 1 : 0, dt, 5); g.fillStyle = '#4b4036'; g.fillRect(x - 5, y - 5, L + 10, H + 5); g.fillStyle = i === auto ? '#bfe3f2' : '#dcebc9'; g.fillRect(x, y, L, H); if (ang[i] > .02) { g.save(); g.beginPath(); g.rect(x, y, L, H); g.clip(); if (i === auto) { const q = L / 150, cx = x + L / 2, cy = y + 152; g.save(); g.translate(cx, cy); g.scale(q, q); g.fillStyle = C.R; g.beginPath(); g.moveTo(-64, 18); g.lineTo(-64, -4); g.quadraticCurveTo(-44, -12, -34, -14); g.quadraticCurveTo(-22, -42, 4, -42); g.quadraticCurveTo(30, -42, 42, -12); g.quadraticCurveTo(64, -8, 64, 18); g.closePath(); g.fill(); g.lineWidth = 3; g.strokeStyle = C.encre; g.stroke(); g.fillStyle = '#e9f6fb'; g.beginPath(); g.moveTo(-22, -14); g.quadraticCurveTo(-14, -32, 2, -33); g.lineTo(2, -14); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(9, -14); g.lineTo(9, -33); g.quadraticCurveTo(24, -31, 31, -14); g.closePath(); g.fill(); g.stroke(); [-36, 36].forEach(d => { O.disque(g, d, 20, 14, C.encre, 0); O.disque(g, d, 20, 6, '#ddd', 0); }); g.restore(); } else if (chevre.naturalWidth) { const h = L * chevre.naturalHeight / chevre.naturalWidth, z = Math.max(1, H / h); g.drawImage(chevre, x + L / 2 - L * z / 2, y, L * z, h * z); } g.restore(); }
        const e = L * (1 - ang[i]); if (e > 1) { g.fillStyle = i === choix ? '#b98a2a' : '#8f3b2c'; g.fillRect(x, y, e, H); g.lineWidth = 2; g.strokeStyle = 'rgba(0,0,0,.35)'; if (e > 30) { g.strokeRect(x + e * .14, y + 16, e * .72, 74); g.strokeRect(x + e * .14, y + 108, e * .72, 82); } if (ang[i] < .3) { O.disque(g, x + L / 2, y + 100, Math.min(26, L * .3), '#fff4dc', 2); T(g, i + 1, x + L / 2, y + 108, { s: Math.min(26, L * .32), f: 1, w: 800, a: 'center' }); } } if (i === last) { g.lineWidth = 6; g.strokeStyle = C.or; g.strokeRect(x - 5, y - 5, L + 10, H + 8); T(g, fini ? 'choix final' : 'votre choix', x + L / 2, y + H + 28, { s: n > 5 ? 13 : 17, w: 800, a: 'center' }); } }
      [['en gardant', NB.g, 12], ['en changeant', NB.c, 462]].forEach(([l, z, x]) => { const p = z[1] ? z[0] / z[1] : 0; T(g, l + (z[1] ? ` : ${nb(z[0])} voiture${z[0] > 1 ? 's' : ''} sur ${nb(z[1])}` : ' : aucune partie'), x, 276, { s: 17, w: 700 }); boite(g, x, 288, 426, 30, 8, C.sable, 0); if (p) boite(g, x, 288, 426 * p, 30, 8, C.vert, 0); if (z[1]) T(g, U.fr(p * 100) + ' %', x + 416, 309, { s: 17, w: 800, a: 'right', c: p > .93 ? '#fff' : C.encre }); });
    } };
  });

  /* ================================================ 4. les cotes, le dépistage */
  S.register('balance', function (root) {
    const CAS = { libre: [1, 1, 1, 'H', 'pas H'], steve: [1, 20, 8, 'bibliothécaire', 'agriculteur'], filles: [1, 3, 1.5, 'deux filles', 'pas deux filles'], mammo: [1, 99, 10, 'malade', 'pas malade'] }, F = [.01, .05, .1, .2, .5, .667, 1, 1.5, 2, 3, 4, 5, 8, 10, 20, 50, 100], AV = [[1, 99], [1, 20], [1, 10], [1, 4], [1, 3], [1, 2], [1, 1], [2, 1], [4, 1], [10, 1], [99, 1]];
    const st = S.stage(root, 900, 322), g = st.g; let c = 'steve', a = 1, b = 20, f = 8, on = 0, ang = 0, k = 1; const row = UI.row(root); UI.chips(row, [{ id: 'steve', label: 'Steve' }, { id: 'filles', label: 'Deux filles' }, { id: 'mammo', label: 'Dépistage' }], { value: 'steve', onchange: i => { c = i; [a, b, f] = CAS[i]; sa.set(AV.findIndex(x => x[0] === a && x[1] === b)); sf.set(F.indexOf(f)); on = 0; maj(); } }); const bt = UI.btn(row, '', () => { on = 1 - on; maj(); }, 'main'), r2 = UI.row(root), sa = UI.slider(r2, { label: 'cote de départ', min: 0, max: AV.length - 1, step: 1, value: 1, color: C.or, fmt: i => AV[i].join(' contre '), w: 6.4, oninput: i => { [a, b] = AV[i]; maj(); } }), sf = UI.slider(r2, { label: 'facteur de Bayes', min: 0, max: F.length - 1, step: 1, value: F.indexOf(8), color: C.R, fmt: i => '× ' + nb(F[i], F[i] < .1 || F[i] === .667 ? 2 : 1), w: 3.6, oninput: i => { f = F[i]; maj(); } }), rd = UI.readout(root);
    function maj() { bt.textContent = on ? 'Retirer l’information' : 'Ajouter l’information'; const x = a * f, p = x / (x + b); dire(rd, on ? `Cote : ${a} contre ${b}, <b>× ${nb(f, f < .1 || f === .667 ? 2 : 1)}</b>, donc <b>${nb(x, x < .1 ? 2 : 1)} contre ${b}</b>, soit une probabilité de ${nb(x, x < .1 ? 2 : 1)}/(${nb(x, x < .1 ? 2 : 1)} + ${b}) = <b>${pc(p)}</b>.` : `Avant l’information : <b>${a} contre ${b}</b>, soit une probabilité de ${a}/(${a} + ${b}) = <b>${pc(a / (a + b))}</b>.`); }
    maj();
    return { frame(t, dt) {
      if (!st.fit()) return; k = plus(k, on ? f : 1, dt, 5); const q = a * k / b; ang = plus(ang, clamp(-Math.log10(q) * .17, -.34, .34), dt, 5); g.clearRect(0, 0, 900, 322); const cx = 450, cy = 78, R = 212; g.fillStyle = '#6d5a3a'; g.beginPath(); g.moveTo(cx - 9, cy); g.lineTo(cx + 9, cy); g.lineTo(cx + 20, 300); g.lineTo(cx - 20, 300); g.closePath(); g.fill(); boite(g, cx - 90, 296, 180, 16, 8, '#6d5a3a', 0);
      const jol = v => { const e = Math.abs(v - Math.round(v)) < .06 && v > .5 ? Math.round(v) : v; return nb(e, e < .1 ? 2 : 1); }, m = Math.max(a * k, b), aire = 15000, cote = v => Math.max(5, Math.sqrt(v / m * aire)); [[-1, a * k, C.R, CAS[c][3]], [1, b, C.B, CAS[c][4]]].forEach(([s, v, col, nom]) => { const x = cx + s * R * Math.cos(ang), y = cy + s * R * Math.sin(ang), py = y + 158; ligne(g, x, y, x - 82, py, C.gris, 2); ligne(g, x, y, x + 82, py, C.gris, 2); const L = Math.min(118, cote(v)); g.save(); g.beginPath(); g.rect(0, 0, 900, py); g.clip(); boite(g, x - L / 2, py - L, L, L + 6, 8, col, 2.5); g.restore(); if (L > 46) T(g, jol(v), x, py - L / 2 + 10, { s: 30, f: 1, w: 800, a: 'center', c: '#fff' }); else T(g, jol(v), x, py - L - 8, { s: 24, f: 1, w: 800, a: 'center', c: col }); g.beginPath(); g.moveTo(x - 90, py); g.quadraticCurveTo(x, py + 30, x + 90, py); g.closePath(); g.fillStyle = '#d6b25e'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = C.encre; g.stroke(); T(g, nom, x + s * 100, py - 8, { s: 18, w: 800, c: col, a: s < 0 ? 'right' : 'left' }); });
      g.save(); g.translate(cx, cy); g.rotate(ang); boite(g, -R - 8, -7, 2 * R + 16, 14, 7, '#d6b25e', 2.5); g.restore(); O.disque(g, cx, cy, 13, '#6d5a3a', 2.5); if (on) { T(g, '× ' + nb(f, f < .1 || f === .667 ? 2 : 1), 60, 60, { s: 40, f: 1, w: 800, c: C.R }); }
    } };
  });

  S.register('depistage', function (root) {
    const st = S.stage(root, 900, 340), g = st.g, N = 1000, r = O.hasard(12), P = Array.from({ length: N }, () => ({ u: r(), x: 0, y: 0 })), ordre = Array.from({ length: N }, (_, i) => i).sort(() => r() - .5); let et = 0; const PR = { a: [1, 90, 91], b: [10, 90, 91], c: [.1, 90, 91], d: [1, 90, 99] };
    const r0 = UI.row(root), bE = UI.btn(r0, '', () => { et = (et + 1) % 3; maj(); }, 'main'), ch = UI.chips(r0, [{ id: 'a', label: 'Mammographie' }, { id: 'b', label: 'Prévalence 10 %' }, { id: 'c', label: '0,1 %' }, { id: 'd', label: 'Spécificité 99 %' }], { value: 'a', onchange: i => { const q = PR[i]; sp.set(q[0]); ss.set(q[1]); sc.set(q[2]); maj(); } }), r1 = UI.row(root, 'serre'), sp = UI.slider(r1, { label: 'prévalence', min: .1, max: 20, step: .1, value: 1, color: C.or, fmt: v => nb(v) + ' %', oninput: maj }), ss = UI.slider(r1, { label: 'sensibilité', min: 50, max: 100, step: 1, value: 90, color: C.R, fmt: v => v + ' %', oninput: maj }), sc = UI.slider(r1, { label: 'spécificité', min: 50, max: 100, step: 1, value: 91, color: C.B, fmt: v => v + ' %', oninput: maj }), rd = UI.readout(root); let M, VP, FN, FP, VN;
    function maj() { M = N * sp.get() / 100; VP = M * ss.get() / 100; FN = M - VP; VN = (N - M) * sc.get() / 100; FP = N - M - VN; bE.textContent = ['Tout le monde passe le test', 'Voir les pourcentages', 'Avant le test'][et];
      dire(rd, et === 0 ? `1 000 femmes, dont <b class="H">${nb(M)}</b> malade${M >= 2 ? 's' : ''}.` : et === 1 ? `Test positif : <b class="H">${en(VP)}</b> malade${VP >= 2 ? 's' : ''} et <b class="nH">${en(FP)}</b> bien portantes.` : `Test positif : malade à <b class="H">${pc(VP / (VP + FP))}</b>. Test négatif : bien portante à <b class="nH">${pc(VN / (VN + FN))}</b>.`); }
    maj(); const quoi = i => { const nm = Math.round(M), vp = Math.round(VP), vn = Math.round(VN); return i < nm ? (i < vp ? 0 : 1) : (i - nm < vn ? 3 : 2); };
    return { frame(t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, 900, 340); const K = [0, 0, 0, 0], n = [0, 0, 0, 0]; for (let i = 0; i < N; i++) n[quoi(i)]++; const a0 = et ? 1 : 0;
      if (et) { boite(g, 8, 34, 300, 298, 12, '#fdeeda', 2.5, C.or); boite(g, 324, 34, 568, 298, 12, '#edf0ec', 2.5, C.gris); T(g, 'test positif', 20, 24, { s: 18, w: 800 }); T(g, 'test négatif', 336, 24, { s: 18, w: 800 }); }
      P.forEach((q, i) => { const z = quoi(i), m = z < 2; let X, Y, R; if (!et) { const o = ordre[i]; X = 22 + (o % 50) * 17.45; Y = 22 + (o / 50 | 0) * 15.6; R = m ? 7 : 5; } else { const k = K[z]++, pos = z === 0 || z === 2, x0 = pos ? 24 : 340, w = pos ? 20 : 41, pp = pos ? 14 : 13.6, dec = pos ? n[0] : n[1], j = m ? k : k + dec, li = pos ? Math.max(1, Math.ceil((n[0] + n[2]) / w)) : 25, py = Math.min(14, 250 / li); X = x0 + (j % w) * pp; Y = 82 + (j / w | 0) * (pos ? py : 10.2); R = pos ? 5.6 : 4; if (m) R += 1; }
        q.x = q.x ? plus(q.x, X, dt, 4 + q.u * 4) : X; q.y = q.y ? plus(q.y, Y, dt, 4 + q.u * 4) : Y; q.r = plus(q.r || R, R, dt, 6); q.m = m; });
      [false, true].forEach(m => P.forEach(q => { if (q.m !== m) return; g.beginPath(); g.arc(q.x, q.y, q.r, 0, U.TAU); g.fillStyle = m ? C.R : '#7fa8e6'; g.fill(); if (m) { g.lineWidth = 1.5; g.strokeStyle = C.encre; g.stroke(); } }));
      if (et) { const e = (s, v, x, c) => T(g, `${v} : ${en(s)}`, x, 62, { s: 16, w: 800, c }); e(VP, 'vrais positifs', 20, '#b3301e'); e(FP, 'faux positifs', 164, '#1f56a8'); e(FN, 'faux négatifs', 336, '#b3301e'); e(VN, 'vrais négatifs', 510, '#1f56a8'); }
      if (et === 2) { g.globalAlpha = .96; barre(g, 20, 268, 276, 44, VP / (VP + FP), pc(VP / (VP + FP)), pc(FP / (VP + FP))); barre(g, 340, 268, 536, 44, FN / (VN + FN), '', pc(VN / (VN + FN))); g.globalAlpha = 1; }
    } };
  });

  S.register('moustiques', function (root) {
    const M = ['Dengue', 'Chikungunya', 'Zika'], SY = [['Fièvre', 95, 75, 75], ['Courbatures', 75, 95, 50], ['Douleurs oculaires', 50, 25, 50], ['Déficit globules blancs', 50, 50, 25], ['Hémorragie', 25, 5, 5]], rep = ['x', 'x', 'x', 'x', 'x'], PRI = { egal: [1 / 3, 1 / 3, 1 / 3], chik: [.05, .9, .05] }; let pri = 'egal', vis = [1 / 3, 1 / 3, 1 / 3], but = vis;
    const tb = S.el('div', 'sympt', '<b></b>' + M.map(m => `<b style="text-align:center">${m}</b>`).join('') + '<b>chez ce patient</b>'), cel = []; root.appendChild(tb); SY.forEach((s, i) => { tb.appendChild(S.el('span', '', s[0])); cel[i] = [1, 2, 3].map(k => tb.appendChild(S.el('span', 'v', s[k] + ' %'))); UI.chips(tb, [{ id: 'o', label: 'oui', color: C.R }, { id: 'n', label: 'non', color: C.B }, { id: 'x', label: '?' }], { value: 'x', onchange: v => { rep[i] = v; maj(); } }); });
    const st = S.stage(root, 900, 124), g = st.g, row = UI.row(root); UI.chips(row, [{ id: 'egal', label: 'Pas d’épidémie' }, { id: 'chik', label: 'Retour d’un pays touché par le chikungunya' }], { value: 'egal', onchange: i => { pri = i; maj(); } });
    function maj() { const v = [0, 1, 2].map(k => SY.reduce((p, s, i) => p * (rep[i] === 'o' ? s[k + 1] / 100 : rep[i] === 'n' ? 1 - s[k + 1] / 100 : 1), PRI[pri][k])), t = v[0] + v[1] + v[2]; but = v.map(x => x / t); SY.forEach((s, i) => cel[i].forEach((c, k) => { c.classList.toggle('on', rep[i] !== 'x'); c.textContent = (rep[i] === 'n' ? 100 - s[k + 1] : s[k + 1]) + ' %'; })); }
    maj();
    return { frame(t, dt) { if (!st.fit()) return; g.clearRect(0, 0, 900, 124); const mx = Math.max(...but); M.forEach((m, k) => { vis = vis.slice(); vis[k] = plus(vis[k], but[k], dt, 7); const y = 10 + k * 38, w = 620 * vis[k]; T(g, m, 130, y + 22, { s: 18, w: 800, a: 'right' }); boite(g, 142, y, 620, 30, 8, C.sable, 0); if (w > 2) boite(g, 142, y, w, 30, 8, but[k] === mx && mx - Math.min(...but) > .01 ? C.R : '#a58bc4', 0); T(g, pc(but[k]), 776, y + 22, { s: 19, w: 800 }); }); } };
  });

  /* filtre antispam : chaque mot multiplie la cote */
  S.register('spam', function (root) {
    /* pour 100 messages : combien contiennent le mot, parmi les spams puis parmi les messages légitimes */
    const MOT = { 'félicitations': [12, 2], 'gagné': [20, 1], 'gratuit': [25, 2], 'cliquez': [30, 3], 'vite': [15, 5], 'iphone': [8, 1], 'bonjour': [40, 70], 'lycée': [1, 10], 'réunion': [1, 12], 'lundi': [3, 15], 'joyeux': [1, 6], 'anniversaire': [2, 6], 'cadeau': [15, 4], 'voyage': [10, 5], 'bises': [1, 12], 'photos': [6, 12] };
    const MSG = { a: 'Félicitations ! Vous avez gagné un iPhone gratuit, cliquez vite.', b: 'Bonjour, la réunion de lundi au lycée est annulée.', c: 'Joyeux anniversaire ! Ton cadeau : un voyage gratuit. Bises' }; let id = 'a', lus = [], cote = 1, vis = .5; const cle = w => w.toLowerCase().replace(/[^a-zà-ÿœ]/g, ''), box = S.el('div', 'msg'); const row0 = UI.row(root); UI.chips(row0, [{ id: 'a', label: 'Message 1' }, { id: 'b', label: 'Message 2' }, { id: 'c', label: 'Message 3' }], { value: 'a', onchange: i => { id = i; zero(); } }); UI.btn(row0, 'Tout lire', () => { box.querySelectorAll('button').forEach(b => { if (!b.classList.contains('lu')) lit(b); }); }, 'main'); root.appendChild(box);
    const st = S.stage(root, 900, 150), g = st.g, seuil = UI.slider(UI.row(root), { label: 'classer en spam au-delà de', min: 50, max: 99, step: 1, value: 90, color: C.R, fmt: v => v + ' %' }), rd = UI.readout(root);
    function lit(b) { const m = MOT[cle(b.textContent)]; b.classList.add('lu'); if (!m) { b.style.setProperty('--c', '#8a8272'); dire(rd, `« ${b.textContent.replace(/[.,!:]/g, '').trim()} » : le mot est partout, il n’apprend rien.`); return; } const f = m[0] / m[1]; cote *= f; b.style.setProperty('--c', f > 1 ? C.R : C.B); dire(rd, `« ${cle(b.textContent)} » : dans <b class="H">${m[0]} spam${m[0] > 1 ? 's' : ''}</b> sur 100 et <b class="nH">${m[1]} message${m[1] > 1 ? 's' : ''} légitime${m[1] > 1 ? 's' : ''}</b> sur 100. Cote <b>× ${nb(f, f < 1 ? 2 : 1)}</b>.`); }
    function zero() { cote = 1; box.innerHTML = ''; MSG[id].split(' ').reduce((L, w) => { if (/^[!:?]/.test(w) && L.length) L[L.length - 1] += '\u00a0' + w; else L.push(w); return L; }, []).forEach(w => O.bouton(box, w, '', b => { if (!b.classList.contains('lu')) lit(b); })); dire(rd, 'Un message sur deux est un spam. Cliquez sur les mots, un par un.'); }
    zero();
    return { frame(t, dt) { if (!st.fit()) return; const p = cote / (1 + cote), s = seuil.get() / 100; vis = plus(vis, p, dt, 6); g.clearRect(0, 0, 900, 150); barre(g, 20, 40, 860, 48, vis, 'spam ' + pc(p), 'légitime ' + pc(1 - p)); const x = 20 + 860 * s; ligne(g, x, 28, x, 100, C.encre, 4); T(g, 'seuil', x, 20, { s: 16, w: 800, a: 'center' }); T(g, p >= s ? '→ dossier « indésirables »' : '→ boîte de réception', 450, 134, { s: 22, f: 1, w: 700, a: 'center', c: p >= s ? '#b3301e' : '#1f56a8' }); } };
  });

  /* ================================================ 5. le cerveau */
  S.register('bebe', function (root) {
    const st = S.stage(root, 900, 340), g = st.g, r = O.hasard(21), pos = Array.from({ length: 45 }, (_, i) => [(i % 9) * 27 + (r() - .5) * 7, (i / 9 | 0) * 27 + (r() - .5) * 7]), T0 = [1, 1, 0, 1, 1]; let et = 0, cas = null, k = 0, reg = { r: 0, b: 0 }; const row = UI.row(root), b1 = UI.btn(row, 'Sortir cinq boules', () => { et = 1; k = 0; cas = null; maj(); }, 'main'), b2 = UI.btn(row, 'Ouvrir : surtout des rouges', () => { cas = 'r'; k = 0; maj(); }), b3 = UI.btn(row, 'Ouvrir : surtout des blanches', () => { cas = 'b'; k = 0; maj(); }), rd = UI.readout(root);
    function maj() { b2.disabled = b3.disabled = !et; dire(rd, !et ? 'Un bébé de huit mois regarde une boîte fermée.' : !cas ? 'Quatre rouges, une blanche. Le bébé ne sait pas compter. S’attend-il à quelque chose ?' : cas === 'r' ? 'Le contenu ressemble au tirage : le bébé <b>se lasse vite</b>.' : 'Tirer quatre rouges de cette boîte était très improbable : le bébé <b>regarde plus longtemps</b>.'); }
    maj();
    return { frame(t, dt) {
      if (!st.fit()) return; k += dt; g.clearRect(0, 0, 900, 340); if (cas) reg[cas] = plus(reg[cas], cas === 'r' ? .45 : 1, dt, 1.6); const large = cas === 'b' ? 1.28 : cas === 'r' && k > 1.6 ? .5 : 1, cx = 150, cy = 172; O.disque(g, cx, cy, 104, '#f6cfae', 3); O.disque(g, cx - 104, cy + 6, 17, '#f6cfae', 3); O.disque(g, cx + 104, cy + 6, 17, '#f6cfae', 3); O.disque(g, cx, cy, 102.5, '#f6cfae', 0); g.beginPath(); g.arc(cx + 6, cy - 98, 17, .3, 4.6); g.lineWidth = 5; g.strokeStyle = '#7b5a36'; g.stroke();
      const dx = cas === 'r' && k > 1.6 ? -.8 : .7; [-38, 38].forEach(d => { g.save(); g.beginPath(); g.ellipse(cx + d, cy - 14, 24, 24 * large, 0, 0, U.TAU); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 3; g.strokeStyle = C.encre; g.stroke(); g.clip(); O.disque(g, cx + d + dx * 9, cy - 12, 13, '#4b6fa8', 2.5); O.disque(g, cx + d + dx * 9, cy - 12, 6, C.encre, 0); g.restore(); if (cas === 'b') { g.beginPath(); g.arc(cx + d, cy - 40, 20, Math.PI * 1.2, Math.PI * 1.8); g.lineWidth = 4; g.strokeStyle = '#7b5a36'; g.stroke(); } }); if (cas === 'b') O.disque(g, cx, cy + 52, 13, '#8f2f2a', 2.5); else { g.beginPath(); g.arc(cx, cy + 40, 20, .25, Math.PI - .25); g.lineWidth = 4; g.strokeStyle = C.encre; g.stroke(); } O.disque(g, cx - 62, cy + 30, 13, 'rgba(224,74,53,.28)', 0); O.disque(g, cx + 62, cy + 30, 13, 'rgba(224,74,53,.28)', 0);
      const X = 330, Y = 128; boite(g, X, Y, 268, 176, 12, cas ? '#fff' : '#f2b632', 3.5); if (cas) pos.forEach((q, i) => { const ro = (i * 7) % 45 < (cas === 'r' ? 36 : 9); O.disque(g, X + 26 + q[0], Y + 30 + q[1], 12, ro ? C.R : '#fff', 2); }); else T(g, '?', X + 134, Y + 122, { s: 96, f: 1, w: 800, a: 'center', c: '#fff4dc' });
      for (let i = 0; i < 5; i++) { const f = et ? ease(clamp((cas ? 9 : k) * 1.3 - i * .45, 0, 1)) : 0; if (f > 0) O.disque(g, lerp(X + 134, X + 34 + i * 50, f), lerp(Y + 4, 68, f) - Math.sin(f * Math.PI) * 26, 19, T0[i] ? C.R : '#fff', 2.5); } if (et) T(g, 'boules sorties', X + 134, 28, { s: 17, w: 700, a: 'center' });
      T(g, 'temps d’attention', 750, 28, { s: 17, w: 700, a: 'center' }); ligne(g, 640, 296, 868, 296, C.encre, 2.5); [['r', 'surtout', 'rouges', 694, C.R], ['b', 'surtout', 'blanches', 812, '#fff']].forEach(([i, l, m, x, c]) => { const h = 230 * reg[i]; if (h > 1) boite(g, x - 34, 296 - h, 68, h, 4, c, 2.5); T(g, l + ' ' + m, x, 320, { s: 14.5, w: 600, a: 'center' }); });
    } };
  });

  S.register('bosses', function (root) {
    const st = S.stage(root, 900, 330), g = st.g; let but = 0, a = 0; const G = Array.from({ length: 24 }, (_, i) => ({ x: 170 + (i % 8) * 80, y: 74 + (i / 8 | 0) * 90, c: [2, 9, 10, 13, 19, 21].includes(i) })), row = UI.row(root); UI.btn(row, 'Tourner l’image d’un demi-tour', () => { but += Math.PI; vu++; txt(); }, 'main'); let vu = 0; const rd = UI.readout(root); function txt() { dire(rd, !vu ? 'Combien de <b>creux</b> ? Combien de bosses ?' : vu % 2 ? 'Les creux sont devenus des bosses. L’image n’a pourtant <b>aucun relief</b>.' : 'De nouveau six creux. Votre cerveau suppose que <b>la lumière vient d’en haut</b>, comme toujours depuis votre naissance.'); } txt();
    return { frame(t, dt) { if (!st.fit()) return; a = plus(a, but, dt, 2.6); g.clearRect(0, 0, 900, 330); g.save(); g.translate(450, 164); g.rotate(a); boite(g, -340, -146, 680, 292, 16, '#9b958c', 0); G.forEach(q => { const x = q.x - 450, y = q.y - 164, d = q.c ? -1 : 1, gr = g.createLinearGradient(0, y - d * 30, 0, y + d * 30); gr.addColorStop(0, '#f4f0e8'); gr.addColorStop(1, '#454038'); g.beginPath(); g.arc(x, y, 30, 0, U.TAU); g.fillStyle = gr; g.fill(); }); g.restore(); } };
  });

  /* ================================================ 6. l'argument de l'Apocalypse */
  S.register('dieu', function (root) {
    const st = S.stage(root, 900, 330), g = st.g; let pile = null, tP = 9, moi = -1, nn = { a: [0, 0], b: [0, 0] }, tot = 0, m = 'a'; const row = UI.row(root); UI.btn(row, 'Lancer la pièce', () => { un(); tP = 0; txt(); }, 'main'); UI.btn(row, '10 000 univers', () => { for (let i = 0; i < 10000; i++) un(); tP = 9; txt(); }); UI.chips(row, [{ id: 'a', label: 'Un habitant au hasard par univers' }, { id: 'b', label: 'Tous les habitants' }], { value: 'a', onchange: i => { m = i; txt(); } }); const rd = UI.readout(root);
    function un() { pile = Math.random() < .5; const N = pile ? 10 : 100; moi = Math.random() * N | 0; tot++; const j = pile ? 0 : 1; nn.b[j]++; if (moi === 8) nn.a[j]++; }
    function txt() { const z = nn[m], s = z[0] + z[1]; dire(rd, !tot ? 'Pile : 10 habitants, maisons 1 à 10. Face : 100 habitants, un par maison.' : !s ? `${nb(tot)} univers, et personne n’a encore été tiré au sort dans la maison\u00a09.` : `${nb(tot)} univers. ${m === 'a' ? 'Un habitant tiré au sort dans chacun' : 'Tous les habitants comptent'} : dans la maison\u00a09, ils sont <b>${nb(z[0])}</b> à vivre dans un univers « pile », soit <b>${U.fr(z[0] / s * 100)} %</b>.`); }
    txt();
    return { frame(t, dt) {
      if (!st.fit()) return; tP += dt; g.clearRect(0, 0, 900, 330); const f = clamp(tP / .7, 0, 1), ex = f < 1 ? Math.cos(f * Math.PI * 6) : 1; g.save(); g.translate(74, 104 - Math.sin(f * Math.PI) * 50); g.scale(Math.max(.05, Math.abs(ex)), 1); O.disque(g, 0, 0, 46, pile === null ? '#d8c9a4' : f < 1 ? C.or : pile ? C.R : C.B, 3); T(g, pile === null ? '?' : f < 1 ? '' : pile ? 'pile' : 'face', 0, 10, { s: 28, f: 1, w: 800, a: 'center', c: '#fff' }); g.restore();
      for (let i = 0; i < 100; i++) { const x = 160 + (i % 20) * 36.6, y = 14 + (i / 20 | 0) * 40, hab = pile !== null && f >= 1 && (!pile || i < 10), sel = m === 'a' && hab && i === moi; g.beginPath(); g.moveTo(x, y + 13); g.lineTo(x + 15, y); g.lineTo(x + 30, y + 13); g.lineTo(x + 30, y + 34); g.lineTo(x, y + 34); g.closePath(); g.fillStyle = hab ? (sel ? C.or : '#ffe9b8') : '#e3dccb'; g.fill(); g.lineWidth = i === 8 ? 3.5 : 1.5; g.strokeStyle = i === 8 ? C.encre : hab ? '#8b7a52' : '#c9bfa8'; g.stroke(); if (hab) { g.fillStyle = pile ? C.R : C.B; g.beginPath(); g.arc(x + 15, y + 18, 4.6, 0, U.TAU); g.fill(); g.beginPath(); g.arc(x + 15, y + 33, 8, Math.PI, 0); g.fill(); } else T(g, i + 1, x + 15, y + 28, { s: 12, w: i === 8 ? 800 : 400, a: 'center', c: i === 8 ? C.encre : '#a2977e' }); }
      const z = nn[m], s = z[0] + z[1]; T(g, 'Dans la maison 9, de quel univers viennent-ils ?', 20, 248, { s: 18, w: 700 }); if (s) barre(g, 20, 262, 860, 54, z[0] / s, 'pile (10 habitants) ' + U.fr(z[0] / s * 100) + ' %', 'face (100) ' + U.fr(z[1] / s * 100) + ' %'); else boite(g, 20, 262, 860, 54, 9, C.sable, 0);
    } };
  });

  S.register('humanite', function (root) {
    const st = S.stage(root, 900, 330), g = st.g, L = [.0001, .001, .01, .05, .1, .25, .5, .75, .9]; let m = 'a', vis = .01; const row = UI.row(root), s = UI.slider(row, { label: 'apocalypse précoce, a priori', min: 0, max: L.length - 1, step: 1, value: 3, color: C.R, fmt: i => pc(L[i]), w: 4, oninput: txt }); UI.chips(row, [{ id: 'a', label: 'Un humain au hasard' }, { id: 'b', label: 'Une existence plus probable dans une foule' }], { value: 'a', onchange: i => { m = i; txt(); } }); const rd = UI.readout(root), post = () => { const p = L[s.get()], o = p / (1 - p) * (m === 'a' ? 1000 : 1); return o / (1 + o); };
    function txt() { dire(rd, m === 'a' ? `Votre rang est mille fois moins surprenant dans le premier scénario : <b>cote × 1 000</b>. La probabilité passe de ${pc(L[s.get()])} à <b class="H">${pc(post())}</b>.` : 'Exister était mille fois plus probable avec mille fois plus d’humains : <b>× 1 000 et ÷ 1 000 se compensent</b>.'); } txt();
    return { frame(t, dt) {
      if (!st.fit()) return; vis = plus(vis, post(), dt, 6); g.clearRect(0, 0, 900, 330); const x0 = 20, W = 860; [['précoce : 200 milliards d’humains en tout', .5, C.R, 26], ['tardive : 200 000 milliards', .0005, C.B, 108]].forEach(([l, f, c, y]) => { T(g, l, x0, y, { s: 18, w: 800, c }); boite(g, x0, y + 10, W, 26, 6, c, 0); g.fillStyle = 'rgba(255,255,255,.62)'; g.fillRect(x0 + W * f, y + 10, W * (1 - f), 26); const x = Math.max(x0 + 2, x0 + W * f); ligne(g, x, y + 4, x, y + 42, C.encre, 4); T(g, 'vous, 100 milliardième', x + 10, y + 30, { s: 16, w: 800 }); });
      const p = L[s.get()]; T(g, 'avant de connaître votre rang', x0, 184, { s: 17, w: 700 }); barre(g, x0, 194, W, 36, p, p > .12 ? 'précoce ' + pc(p) : '', 'tardive ' + pc(1 - p)); T(g, 'après', x0, 262, { s: 17, w: 700 }); barre(g, x0, 272, W, 48, vis, post() > .12 ? 'précoce ' + pc(post()) : '', post() < .85 ? 'tardive ' + pc(1 - post()) : '');
    } };
  });
})();
