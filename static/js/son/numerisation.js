/* Numérisation du son : animations interactives (supports, copies, chaîne, échantillonnage, binaire, quantification,
   studio d'écoute, débits, compression). Socle : static/js/soleil/core.js. Style : static/css/numerisation.css.
   Tous les sons sont calculés dans le navigateur à partir de /numerisation/extrait.mp3 (ou du micro) ; rien n'est envoyé. */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, TAU = U.TAU;
  var INK = '#eef1ff', MUT = '#a9b2d6', GOLD = '#ffd166', BLUE = '#5cc8ff', ROSE = '#ff6fb5', MINT = '#38f0c4', VIOL = '#a794ff', ORG = '#ffb36b', RED = '#ff7f8f';
  function txt(g, s, x, y, col, size, al, w, halo) { return U.rich(g, s, x, y, col || INK, size || 16, al || 'left', w || 400, halo); }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r == null ? 16 : r); }
  function fond(g, x, y, w, h) { g.fillStyle = 'rgba(6,10,36,.6)'; rr(g, x, y, w, h, 18); g.fill(); }
  function card(g, x, y, w, h, col) { g.fillStyle = 'rgba(255,255,255,.05)'; rr(g, x, y, w, h, 12); g.fill(); g.fillStyle = col; rr(g, x, y + 6, 4, h - 12, 2); g.fill(); }
  function line(g, x1, y1, x2, y2, col, lw, dash) { g.save(); g.strokeStyle = col; g.lineWidth = lw || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
  function disc(g, x, y, r, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  function fleche(g, x1, y1, x2, y2, col, lw) { var a = Math.atan2(y2 - y1, x2 - x1), h = 9; line(g, x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), col, lw || 2.5); g.fillStyle = col; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - h * Math.cos(a - .5), y2 - h * Math.sin(a - .5)); g.lineTo(x2 - h * Math.cos(a + .5), y2 - h * Math.sin(a + .5)); g.fill(); }
  function courbe(g, x0, x1, pas, f, col, lw) { g.beginPath(); g.lineWidth = lw; g.strokeStyle = col; g.lineJoin = 'round'; for (var x = x0; x <= x1 + .01; x += pas) { var y = f(x); if (x > x0) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }
  function fr(v, d) { return U.fr(v, d == null ? 1 : d); }
  function sig3(v) { var a = Math.abs(v); return fr(v, a >= 100 || Math.abs(v - Math.round(v)) < 1e-9 ? 0 : a >= 10 ? 1 : 2); }
  function unite(v, u) { var p = [[1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, '']]; for (var i = 0; i < p.length; i++) if (v >= p[i][0] * .9995) return sig3(v / p[i][0]) + ' ' + p[i][1] + u; return sig3(v) + ' ' + u; }
  function hz(f) { return f >= 1000 ? fr(f / 1000, f % 1000 === 0 ? 0 : f % 100 === 0 ? 1 : 2) + ' kHz' : fr(f, 0) + ' Hz'; }
  function duree(s) {
    if (s < 1) return s < .001 ? '< 1 ms' : fr(s * 1000, 0) + ' ms'; if (s < 60) return fr(s, s < 10 ? 1 : 0) + ' s';
    if (s < 3600) return fr(s / 60, s < 600 ? 1 : 0) + ' min'; if (s < 86400) return fr(s / 3600, 1) + ' h'; if (s < 86400 * 365) return fr(s / 86400, 0) + ' jours'; return fr(s / 86400 / 365.25, 1) + ' ans';
  }
  function hasard(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

  /* ------------------------------------------------------------------ audio */
  var SR = 48000, Au = { ctx: null, out: null };
  Au.init = function () {
    if (!Au.ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; Au.ctx = new C(); Au.out = Au.ctx.createGain(); Au.out.gain.value = .85; Au.out.connect(Au.ctx.destination); }
    if (Au.ctx.state === 'suspended') Au.ctx.resume();
    return Au.ctx;
  };
  /* décodage ramené à 48 kHz, sans attendre de clic (contexte hors ligne) */
  function decode(ab) { var C = window.OfflineAudioContext || window.webkitOfflineAudioContext, c = new C(1, 1, SR); return new Promise(function (ok, ko) { var r = c.decodeAudioData(ab, ok, ko); if (r && r.catch) r.catch(ko); }).then(function (b) { return normalise(b.getChannelData(0).slice()); }); }
  function normalise(x) { var m = 1e-6, i; for (i = 0; i < x.length; i++) m = Math.max(m, Math.abs(x[i])); for (i = 0; i < x.length; i++) x[i] *= .92 / m; return x; }
  var extraitP = null;
  function extrait() { if (!extraitP) { extraitP = fetch('/numerisation/extrait.mp3').then(function (r) { if (!r.ok) throw new Error('extrait introuvable'); return r.arrayBuffer(); }).then(decode); extraitP.catch(function () { extraitP = null; }); } return extraitP; }
  /** lecteur en boucle : set(données) remplace le son sans perdre la position de lecture */
  function Lecteur() {
    var src = null, gn = null, t0 = 0, len = 1, L = { on: false };
    function coupe() { if (!src) return; var s = src, g2 = gn, t = Au.ctx.currentTime; g2.gain.setTargetAtTime(0, t, .008); s.stop(t + .06); src = null; }
    L.set = function (x) {
      if (!L.on) return; var c = Au.ctx, b = c.createBuffer(1, x.length, SR), pos = L.pos(); b.copyToChannel(x, 0); coupe();
      len = x.length / SR; pos = pos % len; src = c.createBufferSource(); gn = c.createGain(); src.buffer = b; src.loop = true; src.connect(gn); gn.connect(Au.out);
      gn.gain.setValueAtTime(0, c.currentTime); gn.gain.linearRampToValueAtTime(1, c.currentTime + .02); src.start(0, pos); t0 = c.currentTime - pos;
    };
    L.pos = function () { return src ? (Au.ctx.currentTime - t0) % len : 0; };
    L.play = function (x) { if (!Au.init()) return; L.on = true; L.set(x); };
    L.stop = function () { coupe(); L.on = false; };
    return L;
  }
  function Ton() { // sinusoïde soutenue
    var o = null, a = null, T = { on: false };
    T.set = function (f) { if (o) { o.frequency.setTargetAtTime(Math.max(f, 1), Au.ctx.currentTime, .01); a.gain.setTargetAtTime(f < 20 ? 0 : .28, Au.ctx.currentTime, .02); } };
    T.play = function (f) { var c = Au.init(); if (!c) return; if (!o) { o = c.createOscillator(); a = c.createGain(); a.gain.value = 0; o.connect(a); a.connect(Au.out); o.start(); } T.on = true; T.set(f); };
    T.stop = function () { if (o) { a.gain.setTargetAtTime(0, Au.ctx.currentTime, .02); o.stop(Au.ctx.currentTime + .2); o = null; } T.on = false; };
    return T;
  }

  /* ------------------------------------------------------------------ numérisation d'un signal (échantillonner, quantifier, restituer) */
  function noyau(hw) { // sinus cardinal fenêtré (Hann), tabulé
    var R = 256, t = new Float32Array(hw * R + 2); t[0] = 1;
    for (var i = 1; i < t.length; i++) { var x = i / R, u = Math.PI * x; t[i] = x >= hw ? 0 : Math.sin(u) / u * (.5 + .5 * Math.cos(u / hw)); }
    return function (x) { x = Math.abs(x); return x >= hw ? 0 : t[(x * R + .5) | 0]; };
  }
  var HW = 14, K = noyau(HW);
  function quant(v, p) { if (p >= 20) return v; var N = Math.pow(2, p), k = Math.floor((v + 1) / 2 * N); return ((k < 0 ? 0 : k > N - 1 ? N - 1 : k) + .5) * 2 / N - 1; }
  /** échantillons de x (à 48 kHz) prélevés à la fréquence fe ; filtre = suppression préalable des fréquences > fe/2 */
  function preleve(x, fe, filtre) {
    var pas = SR / fe, n = Math.floor((x.length - 1) / pas), s = new Float32Array(n), k, i;
    for (k = 0; k < n; k++) {
      var t = k * pas, i0 = Math.floor(t);
      if (filtre && pas > 1) { var c = .94 / pas, h = Math.ceil(HW / c), a = Math.max(0, i0 - h + 1), b = Math.min(x.length - 1, i0 + h), v = 0; for (i = a; i <= b; i++) v += x[i] * K((i - t) * c); s[k] = v * c; }
      else s[k] = x[i0] + (t - i0) * (x[i0 + 1] - x[i0]);
    }
    return s;
  }
  function restitue(s, fe, n) {
    var y = new Float32Array(n), r = fe / SR;
    for (var i = 0; i < n; i++) { var t = i * r, k0 = Math.floor(t), v = 0; for (var k = Math.max(0, k0 - HW + 1), e = Math.min(s.length - 1, k0 + HW); k <= e; k++) v += s[k] * K(t - k); y[i] = v; }
    return y;
  }
  function eff(x) { var s = 0; for (var i = 0; i < x.length; i++) s += x[i] * x[i]; return Math.sqrt(s / Math.max(1, x.length)); }
  function numerise(x, fe, p, filtre) {
    var y, i;
    if (fe >= SR * .98) { y = new Float32Array(x.length); for (i = 0; i < x.length; i++) y[i] = quant(x[i], p); }
    else { var s = preleve(x, fe, filtre); for (i = 0; i < s.length; i++) s[i] = quant(s[i], p); y = restitue(s, fe, x.length); }
    // sur très peu de bits, le bruit de quantification est bien plus fort que le son : volume limité pour les oreilles
    var k = Math.min(1, 2 * eff(x) / Math.max(1e-6, eff(y))); if (k < 1) for (i = 0; i < y.length; i++) y[i] *= k;
    return y;
  }

  /* ====================================================== Page de titre */
  S.register('hero-num', function (root) {
    var st = S.stage(root, 900, 500), g = st.g, tt = 0, acc = 1;
    return { frame: function (t, dt) {
      if (!st.fit()) return; tt += dt; acc += dt; if (acc < .04) return; acc = 0; g.clearRect(0, 0, 900, 500);
      function f(x) { var u = x / 900; return 250 - Math.sin(Math.PI * u) * (105 * Math.sin(TAU * (1.6 * u - .07 * tt)) + 45 * Math.sin(TAU * (3.7 * u + .05 * tt))); }
      courbe(g, 0, 900, 5, f, 'rgba(92,200,255,.45)', 3);
      var n = 45, w = 900 / n, xs = 200 + 600 * (.5 + .5 * Math.sin(tt * .25)), q = 26;
      g.lineWidth = 3; g.strokeStyle = 'rgba(255,209,102,.75)'; g.beginPath(); var dep = false;
      for (var k = 0; k < n; k++) { var x = k * w; if (x > xs) break; var y = 250 + Math.round((f(x + w / 2) - 250) / q) * q; if (!dep) { g.moveTo(x, y); dep = true; } else g.lineTo(x, y); g.lineTo(x + w, y); }
      g.stroke();
      for (k = 0; k < n; k++) { if (k * w > xs) break; var v = Math.round((250 - f(k * w + w / 2)) / q) + 8; txt(g, ('000' + U.clamp(v, 0, 15).toString(2)).slice(-4).split('')[k % 4], k * w + w / 2, 446, 'rgba(56,240,196,.55)', 17, 'center', 700); }
    } };
  });

  /* ====================================================== Analogique ou numérique ? */
  var SUP = [
    ['vinyle', 'Disque vinyle', 1948, 'a', 'La <b>forme du sillon</b> reproduit celle de la vibration sonore : la pointe de lecture suit le relief, sans aucun nombre.'],
    ['cd', 'CD', 1982, 'n', 'Une piste de <b>creux et de plats</b> lue par un laser. Elle code des <b>0 et des 1</b> : 44 100 nombres par seconde et par voie.'],
    ['cassette', 'Cassette audio', 1963, 'a', 'L’<b>aimantation</b> de la bande varie <b>continûment</b>, comme la tension électrique délivrée par le micro.'],
    ['disquette', 'Disquette', 1971, 'n', 'Le même principe magnétique que la cassette ! Mais l’aimantation n’y code que <b>deux états, 0 ou 1</b>. Le matériau ne dit donc rien : c’est le <b>codage</b> qui compte.'],
    ['cinema', 'Pellicule de cinéma', 1895, 'a', 'Les <b>teintes varient continûment</b> sur le film. Le son aussi y est analogique : à gauche des images, la <b>largeur de la piste claire</b> suit la vibration (fin des années 1920).'],
    ['disquedur', 'Disque dur', 1956, 'n', 'Des milliards de <b>petites zones aimantées</b> dans un sens ou dans l’autre : 0 ou 1.'],
    ['microfilm', 'Microfilm', 1859, 'a', 'Une <b>photographie très réduite</b> du document, que l’on lit avec une simple loupe : aucun code à déchiffrer. En 1870, des pigeons en transportaient vers Paris assiégé.'],
    ['microsd', 'Carte microSD', 2005, 'n', '<b>Mémoire flash</b> : les bits sont des charges électriques piégées dans des cellules microscopiques. (Ici, la carte se glisse dans son adaptateur.)'],
    ['pellicule', 'Pellicule photo', 1889, 'a', 'La <b>quantité de lumière</b> reçue en chaque point fixe la teinte du film, avec toutes les nuances possibles. Ici un négatif : le clair et le sombre sont inversés.'],
    ['vhs', 'Cassette vidéo VHS', 1976, 'a', 'Image et son sont enregistrés sous forme de <b>signaux magnétiques continus</b>. À chaque copie, l’image se dégrade.'],
    ['usb', 'Clé USB', 2000, 'n', 'De la <b>mémoire flash</b> également. 4 Go, c’est 32 milliards de bits, soit environ 6 h de musique de qualité CD.'],
    ['cylindre', 'Cylindre de phonographe', 1877, 'a', 'L’ancêtre du disque, inventé par Edison : une aiguille grave dans la cire un <b>sillon dont la profondeur suit la vibration</b> de la voix.']
  ];
  /* pastilles : onde pour l'analogique, 01 pour le numérique */
  var ICO = {
    a: '<i class="sup-ico a"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16 C6 5 10 5 13 16 S20 27 23 16 S28 8 30 12"/></svg></i>',
    n: '<i class="sup-ico n"><svg viewBox="0 0 32 32" aria-hidden="true"><text x="16" y="22" text-anchor="middle">01</text></svg></i>'
  }, NOM = { a: 'Analogique', n: 'Numérique' };
  S.register('supports', function (root) {
    var i = 0, rep = [], box = document.createElement('div'); root.appendChild(box);
    SUP.forEach(function (s) { var im = new Image(); im.src = '/numerisation/' + s[0] + '.jpg'; });
    function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
    function question() {
      var s = SUP[i]; box.innerHTML = ''; var d = el('div', 'sup'), im = el('div', 'sup-img', '<img alt="' + s[1] + '" src="/numerisation/' + s[0] + '.jpg">'), r = el('div', 'sup-txt');
      r.appendChild(el('h4', '', s[1])); r.appendChild(el('p', 'sup-q', 'Analogique ou numérique ?'));
      var b = el('div', 'sup-b'), ba = el('button', 'a', ICO.a + '<span>' + NOM.a + '</span>'), bn = el('button', 'n', ICO.n + '<span>' + NOM.n + '</span>'), ex = el('div', 'sup-e'), f = el('div', 'sup-f'), pts = el('div', 'sup-pts'), nx = el('button', '', i === SUP.length - 1 ? 'Bilan ▸' : 'Suivant ▸');
      nx.hidden = true; ba.type = bn.type = nx.type = 'button'; b.appendChild(ba); b.appendChild(bn); r.appendChild(b); r.appendChild(ex); f.appendChild(pts); f.appendChild(nx); r.appendChild(f); d.appendChild(im); d.appendChild(r); box.appendChild(d);
      function points() { pts.innerHTML = ''; SUP.forEach(function (_, k) { pts.appendChild(el('i', (rep[k] === undefined ? '' : rep[k] ? 'ok' : 'ko') + (k === i ? ' cur' : ''))); }); }
      function choix(c, btn) { if (!nx.hidden) return; rep[i] = c === s[3]; btn.classList.add(rep[i] ? 'ok' : 'ko'); (s[3] === 'a' ? ba : bn).classList.add('ok'); ba.disabled = bn.disabled = true; ex.innerHTML = '<span class="sup-tag ' + s[3] + '">' + ICO[s[3]] + NOM[s[3]] + '</span><span class="sup-an">' + s[2] + '</span><br>' + s[4]; nx.hidden = false; points(); }
      ba.onclick = function (e) { e.stopPropagation(); choix('a', ba); }; bn.onclick = function (e) { e.stopPropagation(); choix('n', bn); };
      nx.onclick = function (e) { e.stopPropagation(); i++; if (i < SUP.length) question(); else bilan(); }; points();
    }
    function bilan() {
      box.innerHTML = ''; var d = el('div', 'sup-bilan');
      [['a', NOM.a, ORG, 'une grandeur qui varie continûment, à l’image de l’original'], ['n', NOM.n, MINT, 'une suite de nombres, écrits avec des 0 et des 1']].forEach(function (c) {
        var k = el('div', '', '<h4 style="color:' + c[2] + '">' + ICO[c[0]] + c[1] + '</h4>'), v = el('div', 'v'); SUP.filter(function (s) { return s[3] === c[0]; }).sort(function (a, b) { return a[2] - b[2]; }).forEach(function (s) { v.appendChild(el('figure', '', '<img alt="" src="/numerisation/' + s[0] + '.jpg"><figcaption>' + s[1] + '<br>' + s[2] + '</figcaption>')); });
        k.appendChild(v); k.appendChild(el('p', 'sup-q', c[3])); d.appendChild(k);
      });
      box.appendChild(d); var f = el('div', 'sup-f'); f.style.cssText = 'max-width:900px;margin:12px auto 0;font-size:18px;color:#a9b2d6'; f.appendChild(el('span', '', rep.filter(Boolean).length + ' / ' + SUP.length + ' bonnes réponses')); var b = el('button', '', '↺ Recommencer'); b.type = 'button'; b.onclick = function (e) { e.stopPropagation(); i = 0; rep = []; question(); }; f.appendChild(b); box.appendChild(f);
    }
    question(); return {};
  });

  /* ====================================================== Copie de copie de copie… */
  S.register('copies', function (root) {
    var W = 900, H = 372, st = S.stage(root, W, H), g = st.g, n = 0, L = Lecteur(), quoi = null, src = null, BIN = [0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1];
    var r = hasard(77), NB = 432, B1 = [], B2 = [], i; for (i = 0; i < NB; i++) { B1.push(r() + r() + r() - 1.5); B2.push(r() + r() + r() - 1.5); }
    var c = UI.row(root), sl = UI.slider(c, { label: 'copies successives', min: 0, max: 30, step: 1, value: 0, color: GOLD, w: 5, fmt: function (v) { return fr(v, 0); }, oninput: function (v) { n = v; maj(); } });
    UI.btn(c, '⧉ Copier la copie', function () { n = Math.min(30, n + 1); sl.set(n); maj(); }, 'main');
    var ba = UI.btn(c, '♪ Analogique', function () { joue('a'); }), bn = UI.btn(c, '♪ Numérique', function () { joue('n'); });
    function bruit() { return .012 * Math.sqrt(n); }
    function son() { if (quoi !== 'a') return src; var y = src.slice(), q = hasard(5), s = bruit() * 2.2; for (var k = 0; k < y.length; k++) y[k] += s * (q() + q() + q() - 1.5); return y; }
    function maj() { if (L.on && quoi === 'a') { clearTimeout(maj.t); maj.t = setTimeout(function () { L.set(son()); }, 120); } }
    function lab() { ba.classList.toggle('on', L.on && quoi === 'a'); bn.classList.toggle('on', L.on && quoi === 'n'); }
    function joue(q) { if (L.on && quoi === q) { L.stop(); lab(); return; } Au.init(); quoi = q; extrait().then(function (x) { src = x; if (quoi === q) { L.play(son()); lab(); } }); }
    return { hide: function () { L.stop(); lab(); }, frame: function () {
      if (!st.fit()) return; g.clearRect(0, 0, W, H); fond(g, 0, 0, 444, H); fond(g, 456, 0, 444, H);
      txt(g, 'Support analogique', 222, 28, ORG, 18, 'center', 800); txt(g, 'Support numérique', 678, 28, MINT, 18, 'center', 800);
      function sg(x) { var u = x / 420; return 52 * Math.sin(TAU * 2.6 * u) + 18 * Math.sin(TAU * 7.8 * u + 1); }
      txt(g, 'original', 16, 58, MUT, 12, 'left', 600); courbe(g, 12, 432, 2, function (x) { return 104 - .62 * sg(x - 12); }, 'rgba(255,255,255,.75)', 2);
      txt(g, n ? 'copie n° ' + n : 'pas encore de copie', 16, 180, GOLD, 13, 'left', 700); var amp = bruit() * 62 * 2.6;
      if (n) courbe(g, 12, 432, 1, function (x) { return 246 - sg(x - 12) * .95 - amp * B1[Math.round(x - 12)]; }, ORG, 2);
      txt(g, n === 0 ? 'Chaque copie ajoute son propre bruit.' : 'Le bruit s’ajoute à chaque copie : la perte est définitive.', 222, 350, n ? ORG : MUT, 13, 'center', 600);
      var w = 420 / BIN.length, X = 468;
      function bits(y0, h, br) { courbe(g, X, X + 419, 1, function (x) { var k = Math.min(BIN.length - 1, Math.floor((x - X) / w)); return y0 - BIN[k] * h - br * B2[Math.round(x - X)]; }, br ? MINT : 'rgba(255,255,255,.75)', 2); }
      txt(g, 'original', 472, 58, MUT, 12, 'left', 600); bits(126, 44, 0); BIN.forEach(function (b, k) { txt(g, String(b), X + (k + .5) * w, 150, INK, 15, 'center', 700); });
      txt(g, n ? 'copie n° ' + n + ' : signal lu, un peu bruité…' : 'pas encore de copie', 472, 180, GOLD, 13, 'left', 700);
      if (n) { bits(268, 60, 12); line(g, X, 238, X + 420, 238, 'rgba(255,209,102,.8)', 1.4, [6, 5]); txt(g, 'au-dessus : 1, en dessous : 0', X + 418, 292, GOLD, 11, 'right', 600); BIN.forEach(function (b, k) { txt(g, String(b), X + (k + .5) * w, 318, MINT, 17, 'center', 800); }); }
      txt(g, n ? '… mais les 0 et les 1 restent reconnaissables : copie parfaite.' : 'Il suffit de distinguer deux états.', 678, 350, n ? MINT : MUT, 13, 'center', 600);
    } };
  });

  /* ====================================================== De la vibration au fichier */
  S.register('chaine', function (root) {
    var W = 900, H = 330, st = S.stage(root, W, H), g = st.g, k = 0, tt = 0, c = UI.row(root), read;
    var E = [
      ['Vibration', 'l’air vibre', BLUE, 'La <b>pression de l’air</b> varie au cours du temps : c’est le son.'],
      ['Microphone', 'tension (V)', ROSE, 'Le <b>microphone</b> convertit la vibration en une <b>tension électrique</b> de même forme : c’est un signal <b>analogique</b>.'],
      ['Échantillonner', 'à intervalles réguliers', GOLD, 'On <b>mesure</b> la tension à intervalles de temps réguliers : on garde quelques instants, on oublie le reste.'],
      ['Quantifier', 'valeurs permises', VIOL, 'On <b>arrondit</b> chaque mesure à la valeur permise la plus proche, parmi un nombre limité.'],
      ['Coder', 'en binaire', MINT, 'Chaque valeur est écrite en <b>binaire</b>. Le son est devenu une suite de 0 et de 1 : un <b>fichier</b>.']];
    var bs = UI.btn(c, 'Étape suivante ▸', function () { k = (k + 1) % 5; maj(); }, 'main'); read = UI.readout(root);
    function maj() { read.innerHTML = E[k][3]; bs.textContent = k === 4 ? '↺ Recommencer' : 'Étape suivante ▸'; } maj();
    S.pointer(st, { down: function (x) { k = U.clamp(Math.floor(x / 180), 0, 4); maj(); } });
    return { frame: function (t, dt) {
      if (!st.fit()) return; tt += dt; g.clearRect(0, 0, W, H);
      if (k >= 2) { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.5; g.setLineDash([7, 6]); rr(g, 363, 4, 534, 300, 22); g.stroke(); g.setLineDash([]); txt(g, 'convertisseur analogique-numérique (CAN)', 630, 322, INK, 14, 'center', 700); }
      for (var i = 0; i < 5; i++) {
        var x = i * 180 + 12, w = 156, y = 16, h = 276, vu = i <= k, e = E[i]; g.globalAlpha = vu ? 1 : .22;
        g.fillStyle = i === k ? 'rgba(255,255,255,.12)' : 'rgba(6,10,36,.6)'; rr(g, x, y, w, h, 16); g.fill(); if (i === k) { g.strokeStyle = e[2]; g.lineWidth = 2; g.stroke(); }
        txt(g, e[0], x + w / 2, y + 30, e[2], 17, 'center', 800); txt(g, vu ? e[1] : '', x + w / 2, y + 50, MUT, 12, 'center', 500);
        if (vu) {
          var ym = 180, f = function (u) { return 44 * Math.sin(TAU * 1.15 * u + .5) + 14 * Math.sin(TAU * 3.4 * u); }, N = 11, dx = (w - 28) / (N - 1), x0 = x + 14, j, q = 15;
          if (i < 2) { var ph = i === 0 ? tt * .35 : 0; line(g, x0, ym, x0 + w - 28, ym, 'rgba(255,255,255,.25)', 1); if (i === 0) { for (var m = 0; m < 34; m++) { var u0 = m / 33, d = 5 * Math.cos(TAU * (1.15 * u0 + ph)); for (var l = 0; l < 4; l++) disc(g, x0 + u0 * (w - 28) + d, 232 + l * 12, 1.7, 'rgba(92,200,255,.8)'); } courbe(g, x0, x0 + w - 28, 2, function (xx) { return 160 - .8 * f((xx - x0) / (w - 28) + ph / 1.15); }, e[2], 2.6); } else courbe(g, x0, x0 + w - 28, 2, function (xx) { return ym - f((xx - x0) / (w - 28)); }, e[2], 2.6); }
          else if (i < 4) {
            line(g, x0, ym, x0 + w - 28, ym, 'rgba(255,255,255,.25)', 1); courbe(g, x0, x0 + w - 28, 2, function (xx) { return ym - f((xx - x0) / (w - 28)); }, 'rgba(255,255,255,.25)', 1.6);
            if (i === 3) for (j = -4; j < 4; j++) line(g, x0 - 6, ym - (j + .5) * q, x0 + w - 22, ym - (j + .5) * q, 'rgba(167,148,255,.35)', 1);
            for (j = 0; j < N; j++) { var v = f(j / (N - 1)); if (i === 3) v = (U.clamp(Math.floor(v / q), -4, 3) + .5) * q; line(g, x0 + j * dx, ym, x0 + j * dx, ym - v, e[2], 1.6); disc(g, x0 + j * dx, ym - v, 3.6, e[2]); }
          } else for (j = 0; j < 9; j++) { var v2 = U.clamp(Math.floor(f(j / (N - 1)) / q), -4, 3) + 4; txt(g, ('00' + v2.toString(2)).slice(-3), x + w / 2 + (j % 3 - 1) * 44, 138 + Math.floor(j / 3) * 44, e[2], 20, 'center', 700); }
        }
        g.globalAlpha = 1; if (i && vu) fleche(g, x - 24, 154, x - 1, 154, INK, 2.4);
      }
    } };
  });

  /* ====================================================== Échantillonnage et critère de Shannon-Nyquist */
  S.register('echantillonnage', function (root) {
    var W = 900, H = 386, st = S.stage(root, W, H), g = st.g, f = 440, fe = 8000, rec = false, T1 = Ton(), T2 = Ton(), FI = .7;
    var c = UI.row(root);
    UI.slider(c, { label: 'son : f', min: 100, max: 1500, step: 20, value: f, color: BLUE, w: 4.2, fmt: function (v) { return fr(v, 0) + ' Hz'; }, oninput: function (v) { f = v; maj(); } });
    var sfe = UI.slider(c, { label: 'échantillonnage : fₑ', min: 400, max: 8000, step: 20, value: fe, color: GOLD, w: 4.6, fmt: function (v) { return fr(v, 0) + ' Hz'; }, oninput: function (v) { fe = v; maj(); } });
    var c2 = UI.row(root), bd = UI.btn(c2, 'fₑ = 2 f', function () { fe = 2 * f; sfe.set(fe); maj(); });
    var br = UI.btn(c2, '〰 Relier les points', function () { rec = !rec; br.classList.toggle('on', rec); });
    var b1 = UI.btn(c2, '♪ Son original', function () { T2.stop(); T1.on ? T1.stop() : T1.play(f); lab(); }), b2 = UI.btn(c2, '♪ Son restitué', function () { T1.stop(); T2.on ? T2.stop() : T2.play(rest()); rec = true; br.classList.add('on'); lab(); });
    function lab() { b1.classList.toggle('on', T1.on); b2.classList.toggle('on', T2.on); }
    function rest() { return Math.abs(f - fe * Math.round(f / fe)); }
    function maj() { T1.set(f); if (T2.on) T2.set(rest()); }
    return { hide: function () { T1.stop(); T2.stop(); lab(); }, frame: function () {
      if (!st.fit()) return; g.clearRect(0, 0, W, H); fond(g, 0, 0, 640, H); fond(g, 650, 0, 250, H);
      var X = 26, WW = 590, D = .01, Y = 178, A = 116, tx = function (t) { return X + t / D * WW; }, Te = 1 / fe, lim = Math.abs(fe - 2 * f) < 1, ok = fe > 2 * f && !lim, fa = f - fe * Math.round(f / fe), k;
      line(g, X, Y, X + WW, Y, 'rgba(255,255,255,.3)', 1.2); for (k = 0; k <= 10; k += 2) txt(g, k + (k === 10 ? ' ms' : ''), X + k / 10 * WW, H - 18, MUT, 11, k === 10 ? 'right' : 'center', 500);
      courbe(g, X, X + WW, 1.5, function (x) { return Y - A * Math.sin(TAU * f * (x - X) / WW * D + FI); }, 'rgba(92,200,255,' + (rec ? .45 : .9) + ')', 2.4);
      if (rec && !lim) courbe(g, X, X + WW, 1.5, function (x) { return Y - A * Math.sin(TAU * fa * (x - X) / WW * D + FI); }, ok ? MINT : RED, 3);
      if (rec && lim) { g.beginPath(); g.strokeStyle = ORG; g.lineWidth = 3; for (k = 0; k * Te <= D + 1e-9; k++) { var yy = Y - A * Math.sin(TAU * f * k * Te + FI); if (k) g.lineTo(tx(k * Te), yy); else g.moveTo(tx(0), yy); } g.stroke(); }
      for (k = 0; k * Te <= D + 1e-9; k++) { var v = A * Math.sin(TAU * f * k * Te + FI); line(g, tx(k * Te), Y, tx(k * Te), Y - v, 'rgba(255,209,102,.75)', 1.4); disc(g, tx(k * Te), Y - v, fe > 5000 ? 3.4 : 5, GOLD); }
      if (Te / D * WW > 14) { line(g, tx(0), 322, tx(Te), 322, GOLD, 2); line(g, tx(0), 316, tx(0), 328, GOLD, 2); line(g, tx(Te), 316, tx(Te), 328, GOLD, 2); txt(g, 'Tₑ', tx(Te / 2), 344, GOLD, 14, 'center', 800); }
      txt(g, '— son', X, 24, BLUE, 13, 'left', 700); txt(g, '● échantillons', X + 60, 24, GOLD, 13, 'left', 700); if (rec) txt(g, '— son restitué', X + 170, 24, lim ? ORG : ok ? MINT : RED, 13, 'left', 700);
      card(g, 660, 14, 230, 82, GOLD); txt(g, 'Période d’échantillonnage', 676, 36, MUT, 12, 'left', 500); txt(g, 'Tₑ = 1/fₑ = ' + fr(Te * 1000, 3) + ' ms', 676, 60, GOLD, 17, 'left', 800); txt(g, fr(fe, 0) + ' mesures par seconde', 676, 84, INK, 12, 'left', 600);
      card(g, 660, 106, 230, 66, BLUE); txt(g, 'Points par période du son', 676, 128, MUT, 12, 'left', 500); txt(g, fr(fe / f, 1), 676, 158, BLUE, 24, 'left', 800);
      var col = ok ? MINT : lim ? ORG : RED; card(g, 660, 182, 230, 86, col); txt(g, 'Critère : fₑ > 2 f', 676, 206, col, 16, 'left', 800); txt(g, fr(fe, 0) + (ok ? ' > ' : lim ? ' = ' : ' < ') + fr(2 * f, 0), 676, 230, INK, 15, 'left', 700); txt(g, ok ? '✓ respecté' : lim ? 'cas limite' : '✗ non respecté', 676, 254, col, 14, 'left', 800);
      card(g, 660, 278, 230, 94, col); txt(g, 'Son restitué', 676, 300, MUT, 12, 'left', 500); txt(g, lim ? '?' : fr(Math.abs(fa), 0) + ' Hz', 676, 330, col, 24, 'left', 800); txt(g, ok ? 'la bonne note' : lim ? 'fréquence juste, amplitude fausse' : 'un autre son, plus grave !', 676, 356, INK, 13, 'left', 600);
    } };
  });

  /* ====================================================== Écriture binaire */
  S.register('binaire', function (root) {
    var W = 900, H = 330, st = S.stage(root, W, H), g = st.g, p = 8, v = 77, signe = false, but = null, gagne = false, hz_ = hasard(1 + Date.now() % 99999);
    var c = UI.row(root); UI.chips(c, [{ id: '1', label: '1 bit' }, { id: '2', label: '2' }, { id: '3', label: '3' }, { id: '4', label: '4' }, { id: '8', label: '8 bits = 1 octet' }], { value: '8', color: GOLD, onchange: function (id) { p = +id; v = v % (1 << p); but = null; } });
    UI.btn(c, '+ 1', function () { v = (v + 1) % (1 << p); test(); }, 'main'); UI.btn(c, '🎯 Défi', function () { do { but = Math.floor(hz_() * (1 << p)) - (signe ? 1 << (p - 1) : 0); } while (but === val()); gagne = false; });
    UI.btn(c, '± Nombres négatifs', function (e, b) { signe = !signe; b.classList.toggle('on', signe); but = null; });
    function poids(i) { var w = 1 << (p - 1 - i); return signe && i === 0 ? -w : w; }
    function bit(i) { return v >> (p - 1 - i) & 1; }
    function val() { var s = 0; for (var i = 0; i < p; i++) s += bit(i) * poids(i); return s; }
    function test() { if (but !== null && val() === but) gagne = true; }
    function geo() { var w = Math.min(92, 800 / p); return { w: w, x: 450 - w * p / 2 }; }
    S.pointer(st, { down: function (x, y) { var q = geo(), i = Math.floor((x - q.x) / q.w); if (i >= 0 && i < p && y > 40 && y < 190) { v ^= 1 << (p - 1 - i); test(); } } });
    return { frame: function () {
      if (!st.fit()) return; g.clearRect(0, 0, W, H); fond(g, 0, 0, W, H); var q = geo(), t = [], i;
      txt(g, 'Cliquer sur un bit pour le changer', 450, 24, MUT, 13, 'center', 600);
      for (i = 0; i < p; i++) {
        var x = q.x + i * q.w, b = bit(i), w = poids(i); txt(g, String(w).replace('-', '−'), x + q.w / 2, 62, w < 0 ? ROSE : GOLD, 19, 'center', 800); txt(g, p - 1 - i === 0 ? '2^0' : (w < 0 ? '−' : '') + '2^' + (p - 1 - i), x + q.w / 2, 82, MUT, 12, 'center', 500);
        g.save(); if (b) { g.shadowColor = MINT; g.shadowBlur = 22; } g.fillStyle = b ? 'rgba(56,240,196,.9)' : 'rgba(255,255,255,.08)'; rr(g, x + 7, 94, q.w - 14, 92, 14); g.fill(); g.restore(); txt(g, String(b), x + q.w / 2, 156, b ? '#06102a' : MUT, 44, 'center', 800); if (b) t.push(String(w).replace('-', '−'));
      }
      var som = (t.length ? t.join(' + ') : '0') + ' =', res = String(val()).replace('-', '−'); g.font = '600 20px Outfit, sans-serif'; var l1 = g.measureText(som).width; g.font = '800 38px Outfit, sans-serif'; var gx = 450 - (l1 + 12 + g.measureText(res).width) / 2;
      txt(g, som, gx, 234, INK, 20, 'left', 600); txt(g, res, gx + l1 + 12, 238, MINT, 38, 'left', 800);
      var N = 1 << p; txt(g, p + (p > 1 ? ' bits' : ' bit') + ' : 2^' + p + ' = ' + N + ' valeurs possibles, de ' + (signe ? '−' + N / 2 + ' à ' + (N / 2 - 1) : '0 à ' + (N - 1)), 450, 278, GOLD, 17, 'center', 700);
      if (but !== null) txt(g, gagne ? '✓ Bravo !' : '🎯 Écrire ' + String(but).replace('-', '−') + ' en binaire', 450, 310, gagne ? MINT : ROSE, 17, 'center', 800);
      else txt(g, signe ? 'Complément à deux : le premier bit compte négativement.' : 'Un bit de plus : deux fois plus de valeurs.', 450, 310, MUT, 14, 'center', 600);
    } };
  });

  /* ====================================================== Quantification */
  S.register('quantification', function (root) {
    var W = 900, H = 386, st = S.stage(root, W, H), g = st.g, p = 3, ne = 24, err = false, sel = 5, c = UI.row(root);
    UI.slider(c, { label: 'nombre de bits p', min: 1, max: 8, step: 1, value: p, color: VIOL, w: 4.4, fmt: function (v) { return fr(v, 0); }, oninput: function (v) { p = v; } });
    UI.slider(c, { label: 'échantillons', min: 10, max: 80, step: 1, value: ne, color: GOLD, w: 3.6, fmt: function (v) { return fr(v, 0); }, oninput: function (v) { ne = v; sel = Math.min(sel, ne - 1); } });
    var be = UI.btn(c, '⇕ Erreur d’arrondi', function () { err = !err; be.classList.toggle('on', err); });
    function s(u) { return .72 * Math.sin(TAU * 1.5 * u + .3) + .24 * Math.sin(TAU * 4.5 * u + 1.1); }
    var X = 74, WW = 552, Y = 192, A = 160;
    S.pointer(st, { down: function (x) { pick(x); }, drag: function (x) { pick(x); } }); function pick(x) { if (x > X - 20 && x < X + WW + 20) sel = U.clamp(Math.floor((x - X) / WW * ne), 0, ne - 1); }
    return { frame: function () {
      if (!st.fit()) return; g.clearRect(0, 0, W, H); fond(g, 0, 0, 640, H); fond(g, 650, 0, 250, H); var N = 1 << p, k, dx = WW / ne, q = 2 / N;
      function niv(v) { return U.clamp(Math.floor((v + 1) / q), 0, N - 1); } function yv(v) { return Y - A * v; } function bin(n) { return ('00000000' + n.toString(2)).slice(-p); }
      if (N <= 64) for (k = 0; k < N; k++) { var y = yv(-1 + (k + .5) * q); line(g, X, y, X + WW, y, 'rgba(167,148,255,' + (N <= 16 ? .35 : .16) + ')', 1); if (N <= 16) txt(g, bin(k), X - 8, y + 4, VIOL, N <= 8 ? 13 : 11, 'right', 700); }
      courbe(g, X, X + WW, 2, function (x) { return yv(s((x - X) / WW)); }, 'rgba(92,200,255,.75)', 2.2);
      g.beginPath(); g.strokeStyle = GOLD; g.lineWidth = 2.4;
      for (k = 0; k < ne; k++) { var yq = yv(-1 + (niv(s((k + .5) / ne)) + .5) * q); if (k) g.lineTo(X + k * dx, yq); else g.moveTo(X, yq); g.lineTo(X + (k + 1) * dx, yq); } g.stroke();
      for (k = 0; k < ne; k++) { var u = (k + .5) / ne, xx = X + (k + .5) * dx, y0 = yv(s(u)), y1 = yv(-1 + (niv(s(u)) + .5) * q); if (err) line(g, xx, y0, xx, y1, RED, 3); disc(g, xx, y1, ne > 50 ? 2.4 : 3.6, k === sel ? '#fff' : GOLD); }
      var us = (sel + .5) / ne, n = niv(s(us)); line(g, X + (sel + .5) * dx, 14, X + (sel + .5) * dx, H - 14, 'rgba(255,255,255,.4)', 1.2, [4, 4]);
      card(g, 660, 14, 230, 84, VIOL); txt(g, 'Valeurs permises', 676, 36, MUT, 12, 'left', 500); txt(g, '2^' + p + ' = ' + N, 676, 66, VIOL, 24, 'left', 800); txt(g, 'codées sur ' + p + ' bit' + (p > 1 ? 's' : ''), 676, 88, INK, 12, 'left', 600);
      card(g, 660, 108, 230, 118, GOLD); txt(g, 'Échantillon choisi (cliquer)', 676, 130, MUT, 12, 'left', 500); txt(g, 'mesuré : ' + fr(s(us), 3), 676, 154, BLUE, 14, 'left', 700); txt(g, 'arrondi à : ' + fr(-1 + (n + .5) * q, 3), 676, 176, GOLD, 14, 'left', 700); txt(g, 'code : ' + bin(n), 676, 206, INK, 20, 'left', 800);
      card(g, 660, 236, 230, 62, RED); txt(g, 'Erreur d’arrondi maximale', 676, 258, MUT, 12, 'left', 500); txt(g, fr(q / 2, 4) + ' (demi-pas)', 676, 284, RED, 16, 'left', 800);
      card(g, 660, 308, 230, 66, MINT); txt(g, 'Fichier obtenu pour ce signal', 676, 330, MUT, 12, 'left', 500); txt(g, ne + ' × ' + p + ' = ' + ne * p + ' bits', 676, 358, MINT, 18, 'left', 800);
    } };
  });

  /* ====================================================== Studio : choisir fréquence et nombre de bits, écouter, comparer aux standards */
  var STD = [ // nom, fréquence (Hz), bits, voies, année, commentaire, position de l'étiquette (dx, dy, alignement)
    ['Téléphone', 8000, 8, 1, '1972', 'conçu pour la voix : rien au-dessus de 4 kHz', -14, -15, 'center'],
    ['Game Boy', 8192, 4, 1, '1989', '16 niveaux seulement, comme le Commodore 64 (1982)', 0, 22, 'center'],
    ['Game Boy Advance', 13379, 8, 2, '2001', 'réglage courant, par exemple celui de Pokémon', 6, 22, 'center'],
    ['Amiga', 28000, 8, 2, '1985', 'ordinateur de jeu : 4 voix, 28 kHz au plus', 14, -11, 'center'],
    ['Super Nintendo', 32000, 16, 2, '1990', 'sortie du processeur sonore', -10, -11, 'right'],
    ['Voix HD', 16000, 14, 1, 'années 2010', 'appels 4G et visioconférence', -8, -11, 'center'],
    ['CD', 44100, 16, 2, '1982', 'fₑ un peu supérieure à 2 × 20 kHz', 10, 22, 'center'],
    ['Studio, cinéma', 48000, 24, 2, 'depuis les années 1990', 'marge de travail pour le mixage', -10, 5, 'right'],
    ['Hi-Res', 192000, 24, 2, 'années 2000', 'au-delà de l’audition humaine', -4, 22, 'right']];
  S.register('studio', function (root) {
    var W = 900, H = 388, st = S.stage(root, W, H), g = st.g, fe = 8000, p = 8, voies = 1, iStd = 0, filtre = true, orig = false, L = Lecteur(), src = null, nomSrc = 'extrait', out = null, cle = '', etat = '', loupe = null, t0 = 0, rec = null;
    var c = UI.row(root), ch = UI.chips(c, [{ id: 'extrait', label: '🎬 Extrait' }, { id: 'pur', label: '∿ La 440 Hz' }, { id: 'sirene', label: '↗ Sirène' }, { id: 'voix', label: '🎙 Ma voix (5 s)' }], { value: 'extrait', color: BLUE, onchange: function (id) { charge(id); } });
    var c2 = UI.row(root), bp = UI.btn(c2, '▶ Écouter', function () { if (L.on) { L.stop(); lab(); } else { Au.init(); if (src) { L.play(orig ? src : sortie()); lab(); } } }, 'main');
    var bo = UI.btn(c2, '⇄ Original', function () { orig = !orig; lab(); if (L.on) L.set(orig ? src : sortie()); });
    var bf = UI.btn(c2, '✓ Filtre anti-repliement', function () { filtre = !filtre; lab(); change(); }); bf.classList.add('on');
    var read = UI.readout(root); read.innerHTML = 'Cliquer sur un <b>standard</b>, ou glisser le point n’importe où sur la carte.';
    function lab() { bp.textContent = L.on ? '■ Arrêter' : '▶ Écouter'; bp.classList.toggle('on', L.on); bo.classList.toggle('on', orig); bo.textContent = orig ? '⇄ Original (en cours)' : '⇄ Original'; bf.classList.toggle('on', filtre); bf.textContent = (filtre ? '✓' : '✗') + ' Filtre anti-repliement'; }
    function sortie() { var k = nomSrc + '|' + fe + '|' + p + '|' + filtre + '|' + src.length; if (k !== cle) { out = numerise(src, fe, p, filtre); cle = k; } return out; }
    function change() { calcLoupe(); clearTimeout(change.t); if (L.on && !orig) { etat = 'calcul…'; change.t = setTimeout(function () { if (L.on && !orig) L.set(sortie()); etat = ''; }, 140); } }
    function calcLoupe() { // 6 ms de signal autour de t0
      if (!src) return; var a = Math.max(0, t0 - 2400), seg = src.subarray(a, Math.min(src.length, t0 + 2700)), f = Math.min(fe, 192000), n0 = t0 - a, s, k, pts = [], M = 0;
      if (f < SR * .98) { s = preleve(seg, f, filtre); for (k = 0; k < s.length; k++) { var t = k * SR / f - n0; if (t >= 0 && t <= 288) pts.push([t / 288, quant(s[k], p)]); } }
      else for (k = 0; k <= 288 * f / SR; k++) { var u = n0 + k * SR / f, i0 = Math.floor(u); pts.push([k * SR / f / 288, quant(seg[i0] + (u - i0) * ((seg[i0 + 1] || 0) - seg[i0]), p)]); }
      var o = []; for (k = 0; k <= 288; k++) { o.push(seg[n0 + k] || 0); M = Math.max(M, Math.abs(o[k])); } loupe = { o: o, pts: pts, M: Math.max(.25, M) };
    }
    function pose(x, id) { src = x; nomSrc = id; var h = 480, best = -1; t0 = 0; for (var i = 2400; i + 3000 < x.length; i += h) { var e = 0; for (var k = 0; k < 288; k += 3) e += x[i + k] * x[i + k]; if (e > best) { best = e; t0 = i; } } if (id === 'sirene') t0 = Math.round(x.length * .34); etat = ''; calcLoupe(); if (L.on) L.set(orig ? src : sortie()); }
    function charge(id) {
      if (id === 'voix') { enregistre(); return; } etat = 'chargement…';
      if (id === 'extrait') { extrait().then(function (x) { if (ch.get() === id) pose(x, id); }, function () { etat = 'extrait sonore introuvable'; }); return; }
      var n = SR * (id === 'pur' ? 3 : 6), x = new Float32Array(n), ph = 0; for (var i = 0; i < n; i++) { var f = id === 'pur' ? 440 : 200 * Math.pow(60, i / n), e = Math.min(1, i / 900, (n - i) / 900); ph += TAU * f / SR; x[i] = .55 * e * Math.sin(ph); } pose(x, id);
    }
    function enregistre() {
      if (rec) return; if (!navigator.mediaDevices || !window.MediaRecorder) { etat = 'micro indisponible sur cet appareil'; return; } L.stop(); lab(); etat = 'autoriser le micro…';
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } }).then(function (flux) {
        var m = new MediaRecorder(flux), bl = [], fin = Date.now() + 5000; rec = m; m.ondataavailable = function (e) { bl.push(e.data); };
        var iv = setInterval(function () { etat = '🎙 parlez ! ' + Math.max(0, Math.ceil((fin - Date.now()) / 1000)) + ' s'; }, 100);
        m.onstop = function () { clearInterval(iv); flux.getTracks().forEach(function (t) { t.stop(); }); rec = null; etat = 'lecture…'; new Blob(bl).arrayBuffer().then(decode).then(function (x) { if (ch.get() === 'voix') { pose(x, 'voix' + fin); L.play(orig ? src : sortie()); lab(); } }).catch(function () { etat = 'enregistrement illisible'; }); };
        m.start(); setTimeout(function () { if (m.state !== 'inactive') m.stop(); }, 5000);
      }).catch(function () { etat = 'accès au micro refusé'; });
    }
    // carte fréquence / bits
    var MX = 52, MW = 384, MY = 34, MH = 304, F0 = 2000, F1 = 200000;
    function fx(f) { return MX + Math.log(f / F0) / Math.log(F1 / F0) * MW; } function py(b) { return MY + MH - (b - 1) / 23 * MH; }
    function regle(x, y) {
      for (var i = 0; i < STD.length; i++) if (Math.hypot(x - fx(STD[i][1]), y - py(STD[i][2])) < 13) { fe = STD[i][1]; p = STD[i][2]; voies = STD[i][3]; iStd = i; change(); return; }
      var f = F0 * Math.pow(F1 / F0, U.clamp((x - MX) / MW, 0, 1)), d = Math.pow(10, Math.floor(Math.log(f) / Math.LN10) - 1); fe = U.clamp(Math.round(f / d) * d, 2000, 192000); p = U.clamp(Math.round(1 + (MY + MH - y) / MH * 23), 1, 24); if (iStd >= 0) voies = 1; iStd = -1; change();
    }
    var prise = false; S.pointer(st, { down: function (x, y) { prise = x < 446; if (prise) regle(x, y); }, drag: function (x, y) { if (prise) regle(x, y); }, up: function () { prise = false; } });
    return { show: function () { if (!src) charge('extrait'); }, hide: function () { L.stop(); if (rec) rec.stop(); lab(); }, frame: function () {
      if (!st.fit()) return; g.clearRect(0, 0, W, H); fond(g, 0, 0, 446, H); fond(g, 456, 0, 444, H); var i;
      txt(g, 'nombre de bits', 12, 20, VIOL, 12, 'left', 700); txt(g, 'fréquence d’échantillonnage', 436, H - 8, GOLD, 12, 'right', 700);
      [1, 4, 8, 12, 16, 20, 24].forEach(function (b) { line(g, MX, py(b), MX + MW, py(b), 'rgba(255,255,255,.1)', 1); txt(g, String(b), MX - 10, py(b) + 4, VIOL, 12, 'right', 600); });
      [2000, 4000, 8000, 16000, 44100, 96000, 192000].forEach(function (f) { line(g, fx(f), MY, fx(f), MY + MH, 'rgba(255,255,255,.1)', 1); txt(g, fr(f / 1000, f === 44100 ? 1 : 0), fx(f), MY + MH + 18, GOLD, 11, 'center', 600); }); txt(g, 'kHz', MX - 8, MY + MH + 18, GOLD, 11, 'right', 600);
      g.fillStyle = 'rgba(56,240,196,.07)'; g.fillRect(fx(40000), MY, MX + MW - fx(40000), MY + MH); txt(g, 'tout l’audible', fx(40000) + 6, py(1.6), 'rgba(56,240,196,.8)', 11, 'left', 600);
      STD.forEach(function (s, k) { var a = k === iStd, x = fx(s[1]), y = py(s[2]); disc(g, x, y, a ? 7 : 5.5, a ? GOLD : BLUE); txt(g, s[0], x + s[6], y + s[7], a ? GOLD : INK, 13.5, s[8], a ? 800 : 600, 'rgba(4,6,20,.9)'); });
      var x0 = fx(fe), y0 = py(p); line(g, x0, y0 + 11, x0, MY + MH, 'rgba(255,209,102,.6)', 1.2, [4, 4]); line(g, MX, y0, x0 - 11, y0, 'rgba(167,148,255,.7)', 1.2, [4, 4]); g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.beginPath(); g.arc(x0, y0, 10.5, 0, TAU); g.stroke();
      // loupe
      txt(g, 'Loupe : 6 ms de signal', 470, 22, MUT, 12, 'left', 600); txt(g, '— original', 720, 22, BLUE, 12, 'left', 700); txt(g, '● numérisé', 800, 22, GOLD, 12, 'left', 700);
      var LX = 470, LW = 416, LY = 104, LA = 68; line(g, LX, LY, LX + LW, LY, 'rgba(255,255,255,.2)', 1);
      if (loupe) {
        var k = LA / loupe.M, ec = loupe.pts, N = Math.pow(2, p); g.save(); g.beginPath(); g.rect(LX - 2, 30, LW + 4, 150); g.clip();
        if (N * LA / k <= 1e9 && 2 / N * k > 5) for (i = 0; i < N; i++) { var yn = LY - k * ((i + .5) * 2 / N - 1); if (yn > 30 && yn < 180) line(g, LX, yn, LX + LW, yn, 'rgba(167,148,255,.28)', 1); }
        courbe(g, 0, 288, 1, function (j) { return LY - k * loupe.o[j]; }, 'rgba(0,0,0,0)', 1);
        g.beginPath(); g.strokeStyle = BLUE; g.lineWidth = 1.8; loupe.o.forEach(function (v, j) { if (j) g.lineTo(LX + j / 288 * LW, LY - k * v); else g.moveTo(LX, LY - k * v); }); g.stroke();
        g.beginPath(); g.strokeStyle = 'rgba(255,209,102,.9)'; g.lineWidth = 1.8; ec.forEach(function (e, j) { var X = LX + e[0] * LW, Y = LY - k * e[1]; if (j) { g.lineTo(X, LY - k * ec[j - 1][1]); g.lineTo(X, Y); } else g.moveTo(X, Y); }); g.stroke();
        if (ec.length < 110) ec.forEach(function (e) { disc(g, LX + e[0] * LW, LY - k * e[1], ec.length > 60 ? 2 : 3.2, GOLD); }); g.restore();
      }
      if (etat) { g.fillStyle = 'rgba(6,10,36,.85)'; rr(g, 560, 84, 236, 38, 19); g.fill(); txt(g, etat, 678, 109, GOLD, 15, 'center', 700); }
      // résultats
      var s = iStd >= 0 ? STD[iStd] : null, D = fe * p * voies; txt(g, s ? s[0] : 'Réglage libre', 470, 206, GOLD, 19, 'left', 800); txt(g, s ? s[4] : '', 886, 206, MUT, 13, 'right', 600); txt(g, s ? s[5] : 'à comparer avec les standards voisins', 470, 226, INK, 13, 'left', 500);
      card(g, 470, 238, 203, 62, GOLD); txt(g, 'fₑ = ' + hz(fe), 484, 262, GOLD, 17, 'left', 800); txt(g, 'sons restitués jusqu’à ' + hz(fe / 2), 484, 286, INK, 12, 'left', 600);
      card(g, 683, 238, 203, 62, VIOL); txt(g, p + ' bit' + (p > 1 ? 's' : ''), 697, 262, VIOL, 17, 'left', 800); txt(g, fr(Math.pow(2, p), 0) + ' valeurs permises', 697, 286, INK, 12, 'left', 600);
      card(g, 470, 310, 416, 66, MINT); txt(g, 'Débit : ' + fr(fe / 1000, fe % 1000 ? (fe % 100 ? 2 : 1) : 0) + ' kHz × ' + p + (voies > 1 ? ' × 2 voies' : '') + ' = ' + unite(D, 'bit/s'), 484, 336, MINT, 16, 'left', 800); txt(g, 'soit ' + unite(D * 60 / 8, 'o') + ' par minute' + (voies > 1 ? ' (écoute en mono ici)' : ''), 484, 362, INK, 13, 'left', 600);
    } };
  });

  /* ====================================================== Débits et tailles */
  S.register('debits', function (root) {
    var W = 900, H = 384, st = S.stage(root, W, H), g = st.g, id = 'cd', mn = 4;
    var FMT = { tel: ['Téléphone', 64e3, '8 000 × 8 × 1'], mp3: ['MP3 / streaming courant', 128e3, 'compressé'], mp3h: ['MP3 / streaming haute qualité', 320e3, 'compressé'], cd: ['CD', 1411200, '44 100 × 16 × 2'], hr: ['Hi-Res', 9216e3, '192 000 × 24 × 2'] };
    var RES = [['Morse (20 mots/min)', 17], ['Modem (années 1990)', 56e3], ['Bluetooth, audio courant', 328e3], ['ADSL (débit maximal)', 8e6], ['4G de bonne qualité', 30e6], ['Fibre', 1e9]];
    var c = UI.row(root); UI.chips(c, [{ id: 'tel', label: 'Téléphone' }, { id: 'mp3', label: 'MP3 128' }, { id: 'mp3h', label: 'MP3 320' }, { id: 'cd', label: 'CD' }, { id: 'hr', label: 'Hi-Res' }], { value: 'cd', color: GOLD, onchange: function (v) { id = v; } });
    var c2 = UI.row(root); UI.slider(c2, { label: 'durée du morceau', min: 1, max: 135, step: 1, value: mn, color: MINT, w: 5.5, fmt: function (v) { return v < 60 ? v + ' min' : Math.floor(v / 60) + ' h ' + ('0' + v % 60).slice(-2); }, oninput: function (v) { mn = v; } });
    return { frame: function () {
      if (!st.fit()) return; g.clearRect(0, 0, W, H); fond(g, 0, 0, 300, H); fond(g, 310, 0, 590, H); var F = FMT[id], D = F[1], T = D * mn * 60 / 8;
      card(g, 12, 14, 276, 112, GOLD); txt(g, F[0], 28, 38, GOLD, 15, 'left', 800); txt(g, 'débit : ' + F[2], 28, 62, INK, 13, 'left', 600); txt(g, unite(D, 'bit/s'), 28, 100, GOLD, 27, 'left', 800);
      card(g, 12, 138, 276, 112, MINT); txt(g, 'Taille du fichier', 28, 162, MINT, 15, 'left', 800); txt(g, 'débit × durée ÷ 8', 28, 186, INK, 13, 'left', 600); txt(g, unite(T, 'o'), 28, 224, MINT, 27, 'left', 800);
      card(g, 12, 262, 276, 108, VIOL); txt(g, 'Sur une clé de 64 Go', 28, 286, VIOL, 15, 'left', 800); txt(g, fr(Math.floor(64e9 / T), 0) + ' fichiers', 28, 320, VIOL, 24, 'left', 800); txt(g, 'soit ' + duree(64e9 * 8 / D) + ' de musique', 28, 350, INK, 13, 'left', 600);
      txt(g, 'Durée du transfert', 326, 26, MUT, 13, 'left', 700); txt(g, 'écoute en direct ?', 886, 26, MUT, 13, 'right', 700);
      RES.forEach(function (r, k) { var y = 44 + k * 55, d = T * 8 / r[1], ok = r[1] >= D, lg = U.clamp((Math.log(d) / Math.LN10 + 4) / 13.5, .02, 1) * 340; g.fillStyle = 'rgba(255,255,255,.05)'; rr(g, 326, y + 22, 340, 18, 9); g.fill(); g.fillStyle = ok ? MINT : RED; rr(g, 326, y + 22, lg, 18, 9); g.fill(); txt(g, r[0], 326, y + 15, INK, 14, 'left', 700); txt(g, unite(r[1], 'bit/s'), 666, y + 15, MUT, 13, 'right', 600); txt(g, duree(d), 680, y + 37, ok ? MINT : RED, 18, 'left', 800); txt(g, ok ? '✓ oui' : '✗ non', 886, y + 37, ok ? MINT : RED, 15, 'right', 800); });
      txt(g, 'barres en échelle logarithmique', 666, 378, MUT, 11, 'right', 500);
    } };
  });

  /* ====================================================== Compression avec perte : garder les composantes les plus fortes */
  var MD = (function () { // transformée en cosinus modifiée (MDCT), la même famille d'outils que dans le MP3
    var N = 1024, M = 2 * N, n0 = .5 + N / 2, i, win = new Float32Array(M), c = new Float32Array(N), s = new Float32Array(N), rev = new Uint16Array(M), re = new Float32Array(M), im = new Float32Array(M);
    for (i = 0; i < M; i++) { win[i] = Math.sin(Math.PI * (i + .5) / M); var r = 0; for (var b = 0; b < 11; b++) r |= (i >> b & 1) << (10 - b); rev[i] = r; } for (i = 0; i < N; i++) { c[i] = Math.cos(TAU * i / M); s[i] = Math.sin(TAU * i / M); }
    function fft(sg) { var a, k, t; for (a = 0; a < M; a++) { k = rev[a]; if (k > a) { t = re[a]; re[a] = re[k]; re[k] = t; t = im[a]; im[a] = im[k]; im[k] = t; } } for (var h = 1; h < M; h *= 2) { var st = N / h; for (a = 0; a < M; a += 2 * h) for (k = 0; k < h; k++) { var wr = c[k * st], wi = sg * s[k * st], p = a + k, q = p + h, xr = re[q] * wr - im[q] * wi, xi = re[q] * wi + im[q] * wr; re[q] = re[p] - xr; im[q] = im[p] - xi; re[p] += xr; im[p] += xi; } } }
    return { N: N,
      avant: function (x) { var nf = Math.ceil(x.length / N) + 1, F = []; for (var f = 0; f < nf; f++) { var o = (f - 1) * N, X = new Float32Array(N), n; for (n = 0; n < M; n++) { var v = (x[o + n] || 0) * win[n], a = Math.PI * n / M; re[n] = v * Math.cos(a); im[n] = -v * Math.sin(a); } fft(-1); for (n = 0; n < N; n++) { var b = Math.PI * n0 * (n + .5) / N; X[n] = re[n] * Math.cos(b) + im[n] * Math.sin(b); } F.push(X); } return F; },
      arriere: function (F, seuils, garde, len) { var y = new Float32Array(len); for (var f = 0; f < F.length; f++) { var o = (f - 1) * N, X = F[f], n; for (n = 0; n < M; n++) { var v = n < N && (Math.abs(X[n]) >= seuils[f]) === garde ? X[n] : 0, a = Math.PI * n0 * n / N; re[n] = v * Math.cos(a); im[n] = v * Math.sin(a); } fft(1); for (n = 0; n < M; n++) { var b = Math.PI * (n + n0) / M, i2 = o + n; if (i2 >= 0 && i2 < len) y[i2] += (re[n] * Math.cos(b) - im[n] * Math.sin(b)) * win[n] * 2 / N; } } return y; } };
  })();
  S.register('compression', function (root) {
    var W = 900, H = 372, st = S.stage(root, W, H), g = st.g, L = Lecteur(), src = null, F = null, pc = 100, seuils = null, mode = 'garde', etat = 'chargement…', PC = [100, 50, 30, 20, 10, 5, 3, 2, 1], fi = 60, acc = 0, cache = {};
    var c = UI.row(root), bp = UI.btn(c, '▶ Écouter', function () { if (L.on) L.stop(); else if (F) { Au.init(); L.play(son()); } lab(); }, 'main');
    UI.slider(c, { label: 'composantes conservées', min: 0, max: PC.length - 1, step: 1, value: 0, color: MINT, w: 5, fmt: function (v) { return PC[v] + ' %'; }, oninput: function (v) { pc = PC[v]; maj(); } });
    var c2 = UI.row(root); UI.chips(c2, [{ id: 'orig', label: 'Original' }, { id: 'garde', label: 'Son conservé' }, { id: 'jete', label: 'Ce qui a été supprimé' }], { value: 'garde', color: GOLD, onchange: function (id) { mode = id; if (L.on) L.set(son()); } });
    function lab() { bp.textContent = L.on ? '■ Arrêter' : '▶ Écouter'; bp.classList.toggle('on', L.on); }
    function calcSeuils() { seuils = F.map(function (X) { if (pc === 100) return 0; var a = new Float32Array(X.length); for (var i = 0; i < a.length; i++) a[i] = Math.abs(X[i]); a.sort(); return Math.max(1e-9, a[a.length - Math.max(1, Math.round(a.length * pc / 100))]); }); }
    function son() { if (mode === 'orig') return src; var k = mode + pc; if (!cache[k]) cache[k] = MD.arriere(F, seuils, mode === 'garde', src.length); return cache[k]; }
    function maj() { if (!F) return; clearTimeout(maj.t); maj.t = setTimeout(function () { calcSeuils(); if (L.on) L.set(son()); }, 90); }
    return { show: function () { if (!src) extrait().then(function (x) { src = x; setTimeout(function () { F = MD.avant(x); calcSeuils(); etat = ''; }, 30); }, function () { etat = 'extrait sonore introuvable'; }); }, hide: function () { L.stop(); lab(); }, frame: function (t, dt) {
      if (!st.fit()) return; g.clearRect(0, 0, W, H); fond(g, 0, 0, 640, H); fond(g, 650, 0, 250, H); acc += dt; if (L.on && acc > .12) { acc = 0; fi = Math.min(F.length - 1, Math.round(L.pos() * SR / MD.N)); }
      var X = 40, WW = 584, B = 326, HH = 270, FM = 16000; txt(g, 'Composantes du son à un instant donné (échelle en dB)', 332, 24, MUT, 13, 'center', 600);
      if (F && seuils) {
        var nb = 146, m = Math.floor(FM / (SR / 2) * MD.N), C = F[fi], sl = seuils[fi], k, mx = 1e-3; for (k = 0; k < m; k++) mx = Math.max(mx, Math.abs(C[k]));
        var db = function (v) { return U.clamp(1 + 20 * Math.log(v / mx + 1e-9) / Math.LN10 / 75, 0, 1); }, w = WW / nb;
        for (k = 0; k < nb; k++) { var a = Math.floor(k * m / nb), b = Math.floor((k + 1) * m / nb), v = 0; for (var j = a; j < b; j++) v = Math.max(v, Math.abs(C[j])); var h = db(v) * HH, on = v >= sl; g.fillStyle = on ? MINT : 'rgba(255,127,143,.42)'; if (mode === 'jete') g.fillStyle = on ? 'rgba(56,240,196,.25)' : RED; g.fillRect(X + k * w, B - h, w - 1, h); }
        if (pc < 100) { var ys = B - db(sl) * HH; line(g, X, ys, X + WW, ys, GOLD, 1.6, [6, 5]); txt(g, 'seuil', X + WW, ys - 6, GOLD, 12, 'right', 700, 'rgba(4,6,20,.9)'); }
      } else txt(g, etat, 332, 190, GOLD, 16, 'center', 700);
      line(g, X, B, X + WW, B, 'rgba(255,255,255,.4)', 1.3); [0, 2, 4, 6, 8, 10, 12, 14, 16].forEach(function (f) { txt(g, f + (f === 16 ? ' kHz' : ''), X + f / 16 * WW, B + 18, MUT, 11, f === 16 ? 'right' : 'center', 500); }); txt(g, '■ conservées', X, B + 38, MINT, 12, 'left', 700); txt(g, '■ supprimées', X + 100, B + 38, RED, 12, 'left', 700);
      card(g, 660, 14, 230, 92, MINT); txt(g, 'On garde', 676, 38, MUT, 13, 'left', 500); txt(g, pc + ' %', 676, 74, MINT, 30, 'left', 800); txt(g, 'des composantes', 676, 96, INK, 12, 'left', 600);
      card(g, 660, 118, 230, 92, GOLD); txt(g, 'Données divisées par environ', 676, 142, MUT, 12, 'left', 500); txt(g, fr(100 / pc, pc === 30 || pc === 3 ? 1 : 0), 676, 180, GOLD, 30, 'left', 800); txt(g, 'MP3 à 128 kbit/s : 11', 676, 202, INK, 12, 'left', 600);
      card(g, 660, 222, 230, 138, VIOL); txt(g, 'À chercher en classe', 676, 246, VIOL, 14, 'left', 800); ['À partir de quand', 'entend-on la différence ?', 'À quoi ressemble ce qui', 'a été supprimé ?'].forEach(function (s, i) { txt(g, s, 676, 272 + i * 22, INK, 13, 'left', 500); });
    } };
  });

  window.Numerisation = { numerise: numerise, preleve: preleve, quant: quant, MD: MD }; // pour les tests
})();
