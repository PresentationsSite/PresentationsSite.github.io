/*
 * « Deux regards » : outils communs aux présentations « Biais cognitifs » et « Intelligence artificielle ».
 * À charger après /js/soleil/core.js et avant biais.js ou ia.js. Style : static/css/oeil.css.
 * Contenu : trame de points du fond, œil qui suit la souris, sondages (shortcode sondage), quiz en rafale, boutons sonores.
 */
(function () {
  'use strict';
  const S = window.Soleil, U = S.util, O = S.oeil = {};
  const C = O.C = { encre: '#17173a', mut: '#5d6083', gris: '#c9cde0', pale: '#f3f4fa', corail: '#ff5c4d', bleu: '#3a5bff', menthe: '#00b48a', violet: '#8a55f0', rose: '#f5489a', jaune: '#ffd43b', ciel: '#0a9fe0', orange: '#ff8a1f' };
  const FONT = "'Bricolage Grotesque', 'Source Sans Pro', sans-serif";

  /* ------------------------------------------------------------- dessin */
  /** texte : o = { c couleur, s taille, w graisse, a alignement, px police pixel, h halo } */
  O.txt = function (g, str, x, y, o) {
    o = o || {}; g.font = (o.w || 600) + ' ' + (o.s || 16) + 'px ' + (o.px ? "'Silkscreen', monospace" : FONT); g.textAlign = o.a || 'left'; g.textBaseline = o.b || 'alphabetic';
    if (o.h) { g.lineWidth = 5; g.lineJoin = 'round'; g.strokeStyle = o.h; g.strokeText(str, x, y); }
    g.fillStyle = o.c || C.encre; g.fillText(str, x, y); g.textBaseline = 'alphabetic';
  };
  O.disque = function (g, x, y, r, f, ep) { g.beginPath(); g.arc(x, y, r, 0, U.TAU); if (f) { g.fillStyle = f; g.fill(); } if (ep !== 0) { g.lineWidth = ep || 2.5; g.strokeStyle = C.encre; g.stroke(); } };
  O.boite = function (g, x, y, w, h, r, f, ep, s) { g.beginPath(); g.roundRect(x, y, w, h, r); if (f) { g.fillStyle = f; g.fill(); } if (ep) { g.lineWidth = ep; g.strokeStyle = s || C.encre; g.stroke(); } };
  O.ligne = function (g, x1, y1, x2, y2, c, ep, d) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineWidth = ep || 2; g.strokeStyle = c || C.encre; g.setLineDash(d || []); g.stroke(); g.setLineDash([]); };
  O.fleche = function (g, x1, y1, x2, y2, c, ep) { const a = Math.atan2(y2 - y1, x2 - x1), k = 5 + 2.4 * (ep || 3); O.ligne(g, x1, y1, x2 - Math.cos(a) * k * .7, y2 - Math.sin(a) * k * .7, c, ep || 3); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - k * Math.cos(a - .45), y2 - k * Math.sin(a - .45)); g.lineTo(x2 - k * Math.cos(a + .45), y2 - k * Math.sin(a + .45)); g.closePath(); g.fillStyle = c || C.encre; g.fill(); };
  O.plus = (a, b, dt, v) => a + (b - a) * (1 - Math.exp(-dt * (v || 6)));
  O.hasard = function (n) { let a = n >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  O.gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(U.TAU * r());
  O.mediane = function (v) { const s = v.slice().sort((a, b) => a - b), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : NaN; };
  /** nombre français : sans décimale inutile */
  O.nb = (x, d) => U.fr(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : (d == null ? 1 : d));
  const muet = e => e.stopPropagation();
  O.muet = el => { ['keydown', 'keyup', 'keypress'].forEach(k => el.addEventListener(k, muet)); return el; };
  O.bouton = function (p, html, cls, fn) { const b = O.muet(S.el('button', cls, html)); b.type = 'button'; b.addEventListener('click', e => { e.stopPropagation(); fn(b); }); p.appendChild(b); return b; };

  /* ---------------------------------------------------------- l'œil */
  /** œil : centre, demi-largeur, ouverture (0 à 1), regard (dx, dy de −1 à 1), couleur de l'iris */
  O.oeil = function (g, cx, cy, R, ouv, dx, dy, iris) {
    const h = R * .62 * Math.max(.02, ouv);
    const forme = () => { g.beginPath(); g.moveTo(cx - R, cy); g.quadraticCurveTo(cx, cy - 2 * h, cx + R, cy); g.quadraticCurveTo(cx, cy + 2 * h, cx - R, cy); g.closePath(); };
    g.save(); forme(); g.fillStyle = '#fff'; g.fill(); g.clip();
    const x = cx + dx * R * .38, y = cy + dy * R * .2, r = R * .46;
    g.beginPath(); g.arc(x, y, r, 0, U.TAU); g.fillStyle = iris || C.corail; g.fill();
    g.lineWidth = R * .022; g.strokeStyle = 'rgba(23,23,58,.45)';
    for (let i = 0; i < 28; i++) { const a = i / 28 * U.TAU; g.beginPath(); g.moveTo(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55); g.lineTo(x + Math.cos(a) * r * .93, y + Math.sin(a) * r * .93); g.stroke(); }
    g.beginPath(); g.arc(x, y, r, 0, U.TAU); g.lineWidth = R * .05; g.strokeStyle = C.encre; g.stroke();
    g.beginPath(); g.arc(x, y, r * .5, 0, U.TAU); g.fillStyle = C.encre; g.fill();
    g.beginPath(); g.arc(x - r * .22, y - r * .28, r * .17, 0, U.TAU); g.fillStyle = '#fff'; g.fill();
    g.restore(); forme(); g.lineWidth = R * .07; g.lineJoin = 'round'; g.strokeStyle = C.encre; g.stroke();
  };
  const petit = document.createElement('canvas');
  /** le même œil, vu par une machine : une grille de pixels */
  O.oeilPixels = function (g, cx, cy, R, ouv, dx, dy, iris, n) {
    n = n || 26; const m = Math.round(n * .7); petit.width = n * 4; petit.height = m * 4; const p = petit.getContext('2d', { willReadFrequently: true });
    p.clearRect(0, 0, n * 4, m * 4); O.oeil(p, n * 2, m * 2, n * 1.85, ouv, dx, dy, iris); const d = p.getImageData(0, 0, n * 4, m * 4).data, c = 2 * R * 1.08 / n, x0 = cx - n * c / 2, y0 = cy - m * c / 2;
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
      let r = 0, v = 0, b = 0, a = 0; for (let k = 0; k < 16; k++) { const q = ((j * 4 + (k >> 2)) * n * 4 + i * 4 + (k & 3)) * 4, w = d[q + 3]; r += d[q] * w; v += d[q + 1] * w; b += d[q + 2] * w; a += w; }
      if (a < 1600) continue; g.fillStyle = `rgb(${r / a | 0},${v / a | 0},${b / a | 0})`; g.fillRect(x0 + i * c + .7, y0 + j * c + .7, c - 1.4, c - 1.4);
    }
  };
  const souris = { x: innerWidth / 2, y: innerHeight / 2, t: -9 };
  addEventListener('pointermove', e => { souris.x = e.clientX; souris.y = e.clientY; souris.t = performance.now() / 1000; }, { passive: true });
  /* page de titre : deux yeux. data-mode="humain" | "machine" */
  S.register('hero-oeil', function (root) {
    const st = S.stage(root, 760, 250), g = st.g, mach = root.dataset.mode === 'machine'; let dx = 0, dy = 0, cl = 3, ouv = 1;
    return { frame(t, dt) {
      if (!st.fit()) return; const b = st.cv.getBoundingClientRect(), act = t - souris.t < 4;
      const vx = act ? U.clamp((souris.x - b.left - b.width / 2) / (innerWidth * .4), -1, 1) : Math.sin(t * .7) * .8, vy = act ? U.clamp((souris.y - b.top - b.height / 2) / (innerHeight * .4), -1, 1) : Math.sin(t * 1.1) * .4;
      dx = O.plus(dx, vx, dt, 7); dy = O.plus(dy, vy, dt, 7); if (t > cl) cl = t + 2.5 + Math.random() * 3.5; const f = cl - t; ouv = f < .22 ? Math.abs(f - .11) / .11 : 1;
      g.clearRect(0, 0, 760, 250); const œ = mach ? O.oeilPixels : O.oeil;
      œ(g, 215, 125, 150, ouv, dx, dy, mach ? C.bleu : C.corail); œ(g, 545, 125, 150, ouv, dx, dy, mach ? C.corail : C.bleu);
    } };
  });

  /* ---------------------------------------------------------- trame de points du fond */
  const tr = document.createElement('canvas'); tr.id = 'trame'; let etat = '', phase = 0, quand = -9, avant = 0;
  function trame(ms) {
    requestAnimationFrame(trame); if (document.hidden || ms - avant < 45) return; const dt = Math.min(.1, (ms - avant) / 1000); avant = ms;
    const cur = document.querySelector('.reveal .slides section.present:not(.stack)'); if (!cur) return;
    const titre = !!cur.querySelector('.part-title, .hero'), vote = !!cur.querySelector('.qcm, .sondage'), e = [cur.querySelector('.part-title') ? 't' : vote ? 'v' : 'n', document.documentElement.dataset.part, innerWidth, innerHeight].join();
    if (e !== etat) { etat = e; quand = ms; } if (!titre && ms - quand > 900) return; phase += dt;
    const W = tr.width = innerWidth, H = tr.height = innerHeight, g = tr.getContext('2d'), pas = Math.max(16, W / 52), cs = getComputedStyle(document.documentElement);
    g.fillStyle = e[0] === 't' ? 'rgba(255,255,255,.2)' : vote ? 'rgba(23,23,58,.09)' : cs.getPropertyValue('--doux'); const ap = U.ease(Math.min(1, (ms - quand) / 800 + .15));
    g.beginPath();
    for (let j = 0; j * pas * .87 < H + pas; j++) for (let i = 0; i * pas < W + pas; i++) {
      const x = (i + (j % 2) * .5) * pas, y = j * pas * .87, u = x / W, v = y / H; let k = e[0] === 't' ? (u - .42) * 1.5 : Math.hypot(u - .5, (v - .5) * 1.1) * 1.75 - .72;
      k = (k + .1 * Math.sin(u * 9 + v * 5 + phase * 1.3)) * ap; if (k <= .04) continue; const r = Math.min(.56, k * .62) * pas; g.moveTo(x + r, y); g.arc(x, y, r, 0, U.TAU);
    }
    g.fill();
  }
  function debut() { document.body.appendChild(tr); requestAnimationFrame(trame); }

  /* ---------------------------------------------------------- sondages : on compte les mains levées */
  function compte(box) {
    const L = [...box.querySelectorAll('.sond')], tot = L.reduce((s, l) => s + (+l.dataset.v || 0), 0);
    L.forEach(l => { const v = +l.dataset.v || 0, p = tot ? v / tot * 100 : 0; l.querySelector('.sond-b i').style.width = p + '%'; l.querySelector('.sond-b em').textContent = tot ? v + (v > 1 ? ' voix · ' : ' voix · ') + Math.round(p) + ' %' : ''; });
  }
  O.vote = function (box, i, d) { const l = box.querySelectorAll('.sond')[i]; if (!l) return; l.dataset.v = Math.max(0, (+l.dataset.v || 0) + d); compte(box); };
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.sondage .sond-v button'); if (!b) return; const l = b.closest('.sond'), box = b.closest('.sondage'); O.vote(box, [...box.querySelectorAll('.sond')].indexOf(l), +b.dataset.d); });
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; const m = /^(?:Digit|Numpad)([1-4])$/.exec(e.code); if (!m) return;
    const s = document.querySelector('.reveal .slides section.present:not(.stack) .sondage'); if (!s) return; e.preventDefault(); e.stopImmediatePropagation(); O.vote(s, m[1] - 1, e.shiftKey ? -1 : 1);
  }, true);
  function lier() {
    if (!window.Reveal || !Reveal.on) return setTimeout(lier, 100);
    const f = on => e => (e.fragments || [e.fragment]).forEach(x => { if (x && x.classList.contains('qcm-expl')) { const s = x.closest('.sondage'); if (s) s.classList.toggle('ref', on); } });
    Reveal.on('fragmentshown', f(true)); Reveal.on('fragmenthidden', f(false));
    Reveal.on('slidechanged', () => document.querySelectorAll('audio[data-son]').forEach(a => a.pause()));
  }

  /* ---------------------------------------------------------- boutons sonores : <button class="son-btn" data-son="/x.mp3">Écouter</button> */
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.son-btn'); if (!b) return;
    if (!b._a) { b._a = document.createElement('audio'); b._a.dataset.son = '1'; b._a.src = b.dataset.src; b.after(b._a); b._t = b.textContent; b._a.onplay = () => { b.classList.add('joue'); b.textContent = '❚❚ Arrêter'; }; b._a.onpause = b._a.onended = () => { b.classList.remove('joue'); b.textContent = b._t; }; }
    if (b._a.paused) { b._a.currentTime = 0; b._a.play(); } else b._a.pause();
  });

  /* ---------------------------------------------------------- quiz en rafale : une situation, un choix, une explication */
  O.rafale = function (root, items, choix) {
    let i = 0, rep = []; const box = S.el('div', 'raf'); root.appendChild(box);
    const points = () => items.map((_, k) => `<i class="${rep[k] === undefined ? '' : rep[k] ? 'ok' : 'ko'}${k === i ? ' cur' : ''}"></i>`).join('');
    function question() {
      const it = items[i]; box.innerHTML = ''; box.append(S.el('div', 'raf-n', (i + 1) + ' / ' + items.length), S.el('div', 'raf-q', '<div>' + U.typo(it.q) + '</div>'));
      const r = S.el('div', 'raf-b'), ex = S.el('div', 'raf-e', U.typo(it.e)), f = S.el('div', 'raf-f'), pts = S.el('div', 'raf-pts', points()), bs = {}; let nx;
      choix.forEach(c => { bs[c.id] = O.bouton(r, c.label, 'raf-c', b => { if (!nx.hidden) return; rep[i] = c.id === it.r; b.classList.add(rep[i] ? 'ok' : 'ko'); bs[it.r].classList.add('ok'); Object.values(bs).forEach(x => { x.disabled = true; }); ex.classList.add('vu'); nx.hidden = false; pts.innerHTML = points(); }); bs[c.id].style.setProperty('--c', c.color); });
      f.append(pts); nx = O.bouton(f, i === items.length - 1 ? 'Bilan ▸' : 'Suivant ▸', 'raf-s', () => { if (i === items.length - 1) bilan(); else { i++; question(); } }); nx.hidden = true; box.append(r, ex, f);
    }
    function bilan() {
      const s = rep.filter(Boolean).length; i = -1; box.innerHTML = ''; box.append(S.el('div', 'raf-score', `<b>${s}</b> / ${items.length}`), S.el('div', 'raf-pts', points()), S.el('div', 'raf-q', s === items.length ? 'Sans faute !' : s >= items.length * .7 ? 'Bien vu.' : 'À rejouer ?'));
      const f = S.el('div', 'raf-f milieu'); O.bouton(f, '↺ Recommencer', 'raf-s', () => { i = 0; rep = []; question(); }); box.append(f);
    }
    question(); return {};
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', debut); else debut();
  lier();
})();
