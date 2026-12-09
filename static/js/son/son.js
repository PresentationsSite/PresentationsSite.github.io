/* Son et musique : animations interactives (sons purs et composés, modes de vibration, plaques de Chladni, cordes, tuyaux,
   consonance, battements, illusions de hauteur de Shepard). Socle : static/js/soleil/core.js.
   Le son est produit par Web Audio (synthèse additive) ; il ne démarre qu'après un clic. */
(function () {
  'use strict';
  var S = window.Soleil, U = S.util, UI = S.ui, TAU = U.TAU, D2R = U.D2R;
  var INK = '#eef1ff', MUT = '#a9b2d6', GOLD = '#ffd166', BLUE = '#5cc8ff', ROSE = '#ff6fb5', MINT = '#38f0c4', VIOL = '#a794ff', ORG = '#ffb36b';
  function txt(g, s, x, y, col, size, al, w, halo, hw) { return U.rich(g, s, x, y, col || INK, size || 16, al || 'left', w || 400, halo, hw); }
  function tw(g, s, size, wt) { g.font = (wt || 600) + ' ' + size + 'px Outfit, sans-serif'; return g.measureText(s).width; }
  function pill(g, s, x, y, col, size, al, wt) {
    size = size || 14; var w = tw(g, s, size, wt || 600) + 18, h = size + 11, x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x;
    g.save(); g.fillStyle = 'rgba(8,12,40,.8)'; g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1; g.beginPath(); g.roundRect(x0, y - h / 2, w, h, h / 2); g.fill(); g.stroke(); g.restore();
    txt(g, s, x0 + 9, y + size * .35, col || '#fff', size, 'left', wt || 600);
  }
  function panel(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r || 16); }
  function card(g, x, y, w, h, col) { g.fillStyle = 'rgba(255,255,255,.05)'; panel(g, x, y, w, h, 12); g.fill(); g.fillStyle = col; panel(g, x, y + 6, 4, h - 12, 2); g.fill(); }
  function fr(v, d) { return U.fr(v, d == null ? 1 : d); }
  function dot(g, x, y, r, col, glow) { g.save(); g.shadowColor = glow || col; g.shadowBlur = r * 2.2; g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
  function line(g, x1, y1, x2, y2, col, lw, dash) { g.save(); g.strokeStyle = col; g.lineWidth = lw || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
  var NOTES = ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
  function noteName(f) { // notation française : La3 = 440 Hz
    var m = 69 + 12 * Math.log(f / 440) / Math.LN2, r = Math.round(m), c = Math.round((m - r) * 100);
    return { name: NOTES[((r % 12) + 12) % 12] + (Math.floor(r / 12) - 2), cents: c };
  }
  var STARS = (function () { var a = [], sd = 11; function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } for (var i = 0; i < 60; i++) a.push([r(), r(), .6 + r() * 1.1]); return a; })();

  /* ------------------------------------------------------------------ moteur audio (synthèse additive) */
  var Au = { ctx: null, out: null };
  Au.init = function () {
    if (!Au.ctx) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      Au.ctx = new C(); var comp = Au.ctx.createDynamicsCompressor();
      Au.out = Au.ctx.createGain(); Au.out.gain.value = .32; Au.out.connect(comp); comp.connect(Au.ctx.destination);
    }
    if (Au.ctx.state === 'suspended') Au.ctx.resume();
    return Au.ctx;
  };
  /** voix soutenue : set([[fréquence, amplitude], …]) puis on() / off() */
  Au.voice = function () {
    var ctx = Au.init(); if (!ctx) return null;
    var g = ctx.createGain(); g.gain.value = 0; g.connect(Au.out);
    var parts = [], on = false, v = {};
    function ensure(n) { while (parts.length < n) { var o = ctx.createOscillator(), a = ctx.createGain(); o.type = 'sine'; a.gain.value = 0; o.connect(a); a.connect(g); o.start(); parts.push({ o: o, a: a }); } }
    v.set = function (list) {
      ensure(list.length); var t = ctx.currentTime;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (i < list.length && list[i][0] > 15 && list[i][0] < 18000) { p.o.frequency.setTargetAtTime(list[i][0], t, .012); p.a.gain.setTargetAtTime(list[i][1], t, .02); }
        else p.a.gain.setTargetAtTime(0, t, .02);
      }
    };
    v.on = function () { on = true; g.gain.setTargetAtTime(1, ctx.currentTime, .04); };
    v.off = function () { on = false; g.gain.setTargetAtTime(0, ctx.currentTime, .06); };
    v.isOn = function () { return on; };
    return v;
  };
  /** note brève : amplitudes des harmoniques, durée (s), type d'enveloppe « pluck » (décroissance) ou « blow » */
  Au.note = function (f, amps, dur, kind) {
    var ctx = Au.init(); if (!ctx) return; var t = ctx.currentTime, g = ctx.createGain(), tot = 0;
    amps.forEach(function (a) { tot += Math.abs(a); });
    g.connect(Au.out);
    if (kind === 'blow') { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .05); g.gain.setValueAtTime(1, t + dur - .12); g.gain.linearRampToValueAtTime(0, t + dur); }
    else { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .006); g.gain.exponentialRampToValueAtTime(.001, t + dur); }
    amps.forEach(function (a, i) {
      if (!a || f * (i + 1) > 16000) return; var o = ctx.createOscillator(), ga = ctx.createGain(); o.type = 'sine'; o.frequency.value = f * (i + 1); ga.gain.value = a / Math.max(1, tot);
      o.connect(ga); ga.connect(g); o.start(t); o.stop(t + dur + .05);
    });
  };
  function soundBtn(ctrl, label, voice, state) { // bouton ▶/⏹ générique
    var b = UI.btn(ctrl, '♪ ' + label, function () {
      if (!state.v) state.v = Au.voice(); if (!state.v) return;
      if (state.v.isOn()) { state.v.off(); b.classList.remove('on'); b.textContent = '♪ ' + label; }
      else { state.update && state.update(); state.v.on(); b.classList.add('on'); b.textContent = '■ Arrêter le son'; }
    });
    state.btn = b; state.label = label; return b;
  }
  function stopVoice(state) { if (state.v && state.v.isOn()) state.v.off(); if (state.btn) { state.btn.classList.remove('on'); state.btn.textContent = '♪ ' + state.label; } }

  /* ====================================================== Page de titre : ondes qui s'additionnent */
  S.register('hero-son', function (root) {
    var st = S.stage(root, 900, 500), g = st.g, tt = 0, acc = 1;
    var cols = ['rgba(92,200,255,', 'rgba(255,111,181,', 'rgba(255,209,102,', 'rgba(56,240,196,'];
    return {
      frame: function (t, dt) {
        if (!st.fit()) return; tt += dt; acc += dt; if (acc < .04) return; acc = 0;
        g.clearRect(0, 0, 900, 500);
        var cy = 250;
        for (var k = 0; k < 4; k++) {
          g.beginPath(); g.lineWidth = 2; g.strokeStyle = cols[k] + (.22 - k * .02) + ')';
          for (var x = 0; x <= 900; x += 6) { var u = x / 900, env = Math.sin(Math.PI * u), y = cy + env * (50 / (k + 1)) * 2.4 * Math.sin(TAU * ((k + 1) * 1.15 * u - .09 * (k + 1) * tt + k * .4)); if (x) g.lineTo(x, y); else g.moveTo(x, y); }
          g.stroke();
        }
        g.beginPath(); g.lineWidth = 3.4; g.strokeStyle = 'rgba(255,255,255,.5)';
        for (var x2 = 0; x2 <= 900; x2 += 4) { var u2 = x2 / 900, e2 = Math.sin(Math.PI * u2), s = 0; for (var kk = 0; kk < 4; kk++) s += (2.4 * 50 / (kk + 1)) * Math.sin(TAU * ((kk + 1) * 1.15 * u2 - .09 * (kk + 1) * tt + kk * .4)); var y2 = cy + e2 * s * .5; if (x2) g.lineTo(x2, y2); else g.moveTo(x2, y2); }
        g.stroke();
      }
    };
  });

  /* ====================================================== Son pur, son composé */
  S.register('son-compose', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, N = 8, f0 = 220, mode = 'harm', showC = false;
    var amps = [1, 0, 0, 0, 0, 0, 0, 0], sgn = [1, 1, 1, 1, 1, 1, 1, 1], preset = 'pur', snd = {};
    var PRE = {
      pur: [1, 0, 0, 0, 0, 0, 0, 0], carre: [1, 0, 1 / 3, 0, 1 / 5, 0, 1 / 7, 0], dent: [1, 1 / 2, 1 / 3, 1 / 4, 1 / 5, 1 / 6, 1 / 7, 1 / 8],
      tri: [1, 0, 1 / 9, 0, 1 / 25, 0, 1 / 49, 0], libre: null
    };
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'pur', label: 'Son pur' }, { id: 'carre', label: 'Signal carré' }, { id: 'dent', label: 'Dent de scie' }, { id: 'tri', label: 'Triangle' }, { id: 'libre', label: '✎ Libre' }], { value: 'pur', color: GOLD, onchange: function (id) { preset = id; if (PRE[id]) { amps = PRE[id].slice(); sgn = id === 'tri' ? [1, 1, -1, 1, 1, 1, -1, 1] : [1, 1, 1, 1, 1, 1, 1, 1]; } sync(); } });
    soundBtn(ctrl, 'Écouter', null, snd);
    UI.btn(ctrl, '〰 Sinusoïdes', function (e, b) { showC = !showC; b.classList.toggle('on', showC); });
    var ctrl2 = UI.row(root);
    var sl = UI.slider(ctrl2, { label: 'fréquence f₁', min: 110, max: 440, step: 1, value: f0, color: BLUE, w: 4.4, fmt: function (v) { return fr(v, 0) + ' Hz'; }, oninput: function (v) { f0 = v; sync(); } });
    UI.chips(ctrl2, [{ id: 'harm', label: 'Harmoniques exacts' }, { id: 'cloche', label: 'Partiels non multiples' }], { value: 'harm', color: ROSE, onchange: function (id) { mode = id; sync(); } });
    var read = UI.readout(root);
    function ratio(n) { return mode === 'harm' ? n + 1 : (n + 1) + .37 * n; } // rang 0 = fondamental
    function parts() { var tot = 0, i; for (i = 0; i < N; i++) tot += amps[i]; var k = .55 / Math.max(1, tot * .8); return amps.map(function (a, i) { return [f0 * ratio(i), a * k]; }); }
    function sync() { if (snd.v) snd.v.set(parts()); }
    snd.update = sync;
    var X0 = 24, WW = 512, YM = 98, AMP = 62, BASE = 392, BH = 130;
    function sig(t) { var s = 0; for (var i = 0; i < N; i++) if (amps[i]) s += sgn[i] * amps[i] * Math.sin(TAU * f0 * ratio(i) * t); return s; }
    function barX(i) { return X0 + 24 + (ratio(i)) / (mode === 'harm' ? 8.6 : 11.2) * (WW - 60); }
    S.pointer(st, {
      down: function (x, y) { set([x, y]); }, drag: function (x, y) { set([x, y]); }
    });
    function set(p) {
      if (p[1] < 205 || p[0] > 560) return;
      var best = 0, bd = 1e9; for (var i = 0; i < N; i++) { var d = Math.abs(barX(i) - p[0]); if (d < bd) { bd = d; best = i; } }
      amps[best] = U.clamp((BASE - p[1]) / BH, 0, 1); if (amps[best] < .03) amps[best] = 0;
      preset = 'libre'; sync();
    }
    return {
      hide: function () { stopVoice(snd); },
      frame: function (t, dt) {
        if (!st.fit()) return; g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        var T = 1 / f0, win = .025, tx = function (s) { return X0 + s / win * WW; }, tot = 0, i;
        for (i = 0; i < N; i++) tot += amps[i]; var norm = Math.max(1, tot * .72);
        txt(g, 'Signal sonore (pression en fonction du temps)', 280, 20, MUT, 13, 'center', 600);
        line(g, X0, YM, X0 + WW, YM, 'rgba(255,255,255,.22)', 1);
        // lignes de période
        if (mode === 'harm') for (var k = 0; k * T < win; k++) line(g, tx(k * T), YM - 78, tx(k * T), YM + 78, 'rgba(255,209,102,.5)', 1, [4, 5]);
        if (showC) for (i = 0; i < N; i++) if (amps[i]) { g.beginPath(); g.lineWidth = 1.2; g.strokeStyle = 'hsla(' + (200 + i * 38) + ',90%,70%,.65)'; for (var x = 0; x <= WW; x += 3) { var y = YM - sgn[i] * amps[i] / norm * AMP * Math.sin(TAU * f0 * ratio(i) * (x / WW * win)); if (x) g.lineTo(X0 + x, y); else g.moveTo(X0 + x, y); } g.stroke(); }
        g.beginPath(); g.lineWidth = 2.8; g.strokeStyle = '#fff'; g.lineJoin = 'round';
        for (var x2 = 0; x2 <= WW; x2 += 2) { var y2 = YM - sig(x2 / WW * win) / norm * AMP; if (x2) g.lineTo(X0 + x2, y2); else g.moveTo(X0 + x2, y2); } g.stroke();
        if (mode === 'harm') { line(g, tx(0), YM + 80, tx(T), YM + 80, GOLD, 2); line(g, tx(0), YM + 74, tx(0), YM + 86, GOLD, 2); line(g, tx(T), YM + 74, tx(T), YM + 86, GOLD, 2); txt(g, 'T = ' + fr(T * 1000, 2) + ' ms', (tx(0) + tx(T)) / 2, YM + 98, GOLD, 13, 'center', 700, 'rgba(4,6,20,.9)'); }
        txt(g, '0', X0, YM + 98, MUT, 11, 'center', 500); txt(g, '25 ms', X0 + WW, YM + 98, MUT, 11, 'right', 500);
        // spectre
        txt(g, 'Spectre : amplitude de chaque sinusoïde (cliquer-glisser sur une barre)', 280, 218, MUT, 13, 'center', 600);
        line(g, X0, BASE, X0 + WW, BASE, 'rgba(255,255,255,.4)', 1.4);
        for (i = 0; i < N; i++) {
          var bx = barX(i), h = amps[i] * BH, hue = 200 + i * 38;
          g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(bx - 12, BASE - BH, 24, BH);
          if (h > 0) { g.save(); g.shadowColor = 'hsl(' + hue + ',90%,65%)'; g.shadowBlur = 10; g.fillStyle = 'hsl(' + hue + ',90%,66%)'; g.fillRect(bx - 12, BASE - h, 24, h); g.restore(); }
          txt(g, mode === 'harm' ? (i === 0 ? 'f₁' : (i + 1) + 'f₁') : fr(ratio(i), 2) + 'f₁', bx, BASE + 16, amps[i] ? INK : MUT, 11, 'center', 600);
          txt(g, fr(f0 * ratio(i), 0), bx, BASE + 30, MUT, 10, 'center', 400);
        }
        // cartes
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        card(g, X, 14, w, 92, BLUE); txt(g, 'Fréquence fondamentale', X + 16, 36, MUT, 13, 'left', 500); txt(g, 'f₁ = ' + fr(f0, 0) + ' Hz', X + 16, 70, BLUE, 26, 'left', 800); txt(g, 'T = 1 / f₁ = ' + fr(T * 1000, 2) + ' ms', X + 16, 94, INK, 14, 'left', 600);
        var per = mode === 'harm', act = []; for (i = 0; i < N; i++) if (amps[i]) act.push(i + 1);
        card(g, X, 118, w, 104, per ? MINT : ROSE);
        txt(g, per ? 'Signal périodique' : 'Pas de motif qui se répète', X + 16, 142, per ? MINT : ROSE, 18, 'left', 800);
        txt(g, per ? 'même forme toutes les ' + fr(T * 1000, 2) + ' ms : c’est un son musical,' : 'les partiels ne sont pas multiples de f₁ :', X + 16, 166, INK, 13, 'left', 500);
        txt(g, per ? 'on lui attribue la hauteur de f₁.' : 'le son est « sourd » ou métallique, sans hauteur nette.', X + 16, 186, INK, 13, 'left', 500);
        txt(g, act.length === 1 && per ? 'Son pur : une seule sinusoïde.' : act.length + ' sinusoïde' + (act.length > 1 ? 's' : '') + ' dans le signal.', X + 16, 208, MUT, 12, 'left', 500);
        card(g, X, 234, w, 100, GOLD); txt(g, 'Fourier (1822)', X + 16, 256, GOLD, 15, 'left', 800);
        txt(g, 'tout signal périodique est une somme', X + 16, 278, INK, 13, 'left', 500); txt(g, 'de sinusoïdes de fréquences f₁, 2f₁, 3f₁…', X + 16, 296, INK, 13, 'left', 500); txt(g, '(multiples entiers de la fréquence fondamentale).', X + 16, 314, INK, 13, 'left', 500);
        card(g, X, 346, w, 80, VIOL); txt(g, 'Hauteur ↔ f₁  ·  Timbre ↔ amplitudes', X + 16, 372, VIOL, 14, 'left', 700); txt(g, 'même f₁, harmoniques différents : autre timbre', X + 16, 396, MUT, 12, 'left', 500);
        read.innerHTML = 'Glissez sur les barres du spectre et écoutez : la <b>hauteur</b> reste celle de f<sub>1</sub>, le <b>timbre</b> change. Avec des partiels non multiples, plus de motif qui se répète.';
      }
    };
  });

  /* ====================================================== Modes de vibration d'une corde (1D) */
  S.register('corde-modes', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, F1 = 110, nm = 3, view = 'mode', p = 1 / 3, tt = 0, tp = 0, snd = {};
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'mode', label: 'Un mode propre' }, { id: 'pince', label: 'Corde pincée (tous les modes)' }], { value: 'mode', color: GOLD, onchange: function (id) { view = id; tp = 0; vis(); sync(); } });
    var ctrl2 = UI.row(root);
    var sn = UI.slider(ctrl2, { label: 'ventres n', min: 1, max: 8, step: 1, value: nm, color: BLUE, w: 1.2, fmt: function (v) { return fr(v, 0); }, oninput: function (v) { nm = v; sync(); } });
    var sp = UI.slider(ctrl2, { label: 'point pincé x/L', min: 0.1, max: 0.5, step: 0.01, value: p, color: ROSE, w: 2.6, fmt: function (v) { return fr(v, 2); }, oninput: function (v) { p = v; tp = 0; } });
    var bsnd = soundBtn(ctrl2, 'Écouter', null, snd);
    var bp = UI.btn(ctrl2, '♪ Pincer', function () { tp = 0; Au.note(F1, pluckAmps(), 3, 'pluck'); });
    function vis() { sn.el.style.display = view === 'mode' ? '' : 'none'; sp.el.style.display = view === 'pince' ? '' : 'none'; bsnd.style.display = view === 'mode' ? '' : 'none'; bp.style.display = view === 'pince' ? '' : 'none'; }
    vis();
    var read = UI.readout(root);
    function bk(k) { return Math.sin(k * Math.PI * p) / (k * k); }
    function pluckAmps() { var a = [], m = 0, k; for (k = 1; k <= 10; k++) { a.push(Math.abs(bk(k))); } return a; }
    function sync() { if (snd.v) snd.v.set(view === 'mode' ? [[nm * F1, .6]] : []); }
    snd.update = sync;
    var X0 = 50, L = 460, CY = 112, A = 66;
    return {
      hide: function () { stopVoice(snd); },
      frame: function (t, dt) {
        if (!st.fit()) return; tt += dt; tp += dt; g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        txt(g, view === 'mode' ? 'Corde fixée aux deux extrémités : mode n = ' + nm : 'Corde pincée à x = ' + fr(p, 2) + ' L : somme des modes', 280, 22, MUT, 13, 'center', 600);
        line(g, X0 - 14, CY - 70, X0 - 14, CY + 70, 'rgba(255,255,255,.5)', 5); line(g, X0 + L + 14, CY - 70, X0 + L + 14, CY + 70, 'rgba(255,255,255,.5)', 5);
        var damp = view === 'pince' ? Math.exp(-tp / 7) : 1, k, i;
        if (view === 'mode') {
          g.save(); g.strokeStyle = 'rgba(167,148,255,.35)'; g.setLineDash([4, 5]); g.lineWidth = 1.2;
          [1, -1].forEach(function (sg) { g.beginPath(); for (var x = 0; x <= L; x += 4) { var y = CY - sg * A * Math.sin(nm * Math.PI * x / L); if (x) g.lineTo(X0 + x, y); else g.moveTo(X0 + x, y); } g.stroke(); }); g.restore();
        }
        g.beginPath(); g.lineWidth = 3.4; g.strokeStyle = '#fff'; g.lineCap = 'round';
        var w1 = TAU * .42, yy = [];
        for (var x2 = 0; x2 <= L; x2 += 4) {
          var u = x2 / L, y2;
          if (view === 'mode') y2 = Math.sin(nm * Math.PI * u) * Math.cos(w1 * nm * tt);
          else { y2 = 0; for (k = 1; k <= 24; k++) y2 += 2 / (k * k * Math.PI * Math.PI * p * (1 - p)) * Math.sin(k * Math.PI * p) * Math.sin(k * Math.PI * u) * Math.cos(w1 * k * tp * .8); y2 *= .85 * damp; }
          y2 = CY - A * y2; if (x2) g.lineTo(X0 + x2, y2); else g.moveTo(X0 + x2, y2);
        }
        g.stroke();
        if (view === 'mode') {
          for (i = 0; i <= nm; i++) { var xn = X0 + L * i / nm; dot(g, xn, CY, i === 0 || i === nm ? 4 : 6, i === 0 || i === nm ? '#8890b8' : ROSE); }
          for (i = 0; i < nm; i++) txt(g, '', 0, 0, INK, 1);
          txt(g, (nm - 1) + ' nœud' + (nm > 2 ? 's' : '') + ' (●) entre les extrémités · ' + nm + ' ventre' + (nm > 1 ? 's' : ''), 280, CY + 92, ROSE, 13, 'center', 700, 'rgba(4,6,20,.9)');
        } else { dot(g, X0 + L * p, CY - A * (.85 * damp) * 0, 5, ROSE); line(g, X0 + L * p, CY + 62, X0 + L * p, CY + 84, ROSE, 2); txt(g, 'pincée ici', X0 + L * p, CY + 98, ROSE, 12, 'center', 700, 'rgba(4,6,20,.9)'); }
        // échelle des fréquences
        var BY = 392, BH = 130, bx = function (n) { return 62 + (n - .5) / 8 * 470; };
        txt(g, 'Fréquences des modes : f' + 'ₙ = n × f₁ (progression entière)', 280, 232, MUT, 13, 'center', 600);
        line(g, 40, BY, 540, BY, 'rgba(255,255,255,.4)', 1.4);
        var pa = pluckAmps(), pmax = 0; for (i = 0; i < 8; i++) pmax = Math.max(pmax, pa[i]);
        for (k = 1; k <= 8; k++) {
          var hh = view === 'mode' ? (k === nm ? 1 : .08) : pa[k - 1] / pmax, hue = 200 + k * 38, c = 'hsl(' + hue + ',90%,66%)';
          g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(bx(k) - 14, BY - BH, 28, BH);
          g.save(); g.shadowColor = c; g.shadowBlur = hh > .2 ? 12 : 0; g.fillStyle = c; g.globalAlpha = view === 'mode' && k !== nm ? .35 : 1; g.fillRect(bx(k) - 14, BY - hh * (BH - 2), 28, hh * (BH - 2)); g.restore();
          txt(g, k + ' f₁', bx(k), BY + 17, k === nm && view === 'mode' ? '#fff' : MUT, 12, 'center', 700); txt(g, fr(k * F1, 0) + ' Hz', bx(k), BY + 32, MUT, 10, 'center', 400);
        }
        // cartes
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        if (view === 'mode') {
          var nn = noteName(nm * F1);
          card(g, X, 14, w, 92, BLUE); txt(g, 'Mode n = ' + nm, X + 16, 38, MUT, 13, 'left', 500); txt(g, fr(nm * F1, 0) + ' Hz = ' + nm + ' × f₁', X + 16, 72, BLUE, 24, 'left', 800); txt(g, 'proche de ' + nn.name + (Math.abs(nn.cents) > 8 ? ' (' + (nn.cents > 0 ? '+' : '') + nn.cents + ' cents)' : ''), X + 16, 96, INK, 13, 'left', 600);
          card(g, X, 118, w, 106, GOLD); txt(g, 'Pourquoi des multiples entiers ?', X + 16, 140, GOLD, 14, 'left', 800);
          txt(g, 'Extrémités fixes : il faut un nombre entier', X + 16, 162, INK, 13, 'left', 500); txt(g, 'de demi-longueurs d’onde sur la corde :', X + 16, 180, INK, 13, 'left', 500); txt(g, 'L = n·λ/2  ⇒  f = v/λ = n·v/(2L)', X + 16, 206, GOLD, 15, 'left', 800);
          card(g, X, 236, w, 92, MINT); txt(g, 'n = ' + nm + ' : λ = 2L/' + nm, X + 16, 260, MINT, 16, 'left', 800); txt(g, nm + ' ventres : fréquence ' + nm + ' fois plus grande ;', X + 16, 284, INK, 13, 'left', 500); txt(g, 'le mode 2 est à l’octave du mode 1.', X + 16, 304, INK, 13, 'left', 500);
          card(g, X, 340, w, 86, VIOL); txt(g, 'Une corde réelle vibre sur plusieurs', X + 16, 364, INK, 13, 'left', 600); txt(g, 'modes à la fois : c’est son spectre ', X + 16, 384, INK, 13, 'left', 500); txt(g, '(voir « Corde pincée »).', X + 16, 404, MUT, 12, 'left', 500);
        } else {
          var gone = []; for (k = 1; k <= 8; k++) if (Math.abs(Math.sin(k * Math.PI * p)) < .06) gone.push(k);
          card(g, X, 14, w, 106, ROSE); txt(g, 'Position du pincement', X + 16, 38, MUT, 13, 'left', 500); txt(g, 'x = ' + fr(p, 2) + ' L', X + 16, 72, ROSE, 26, 'left', 800);
          txt(g, gone.length ? 'harmonique' + (gone.length > 1 ? 's' : '') + ' ' + gone.join(', ') + ' absent' + (gone.length > 1 ? 's' : '') + ' : nœud en x !' : 'tous les harmoniques sont présents', X + 16, 100, gone.length ? GOLD : INK, 13, 'left', 700);
          card(g, X, 132, w, 100, BLUE); txt(g, 'Amplitude du mode k ≈ sin(kπx/L) / k²', X + 16, 156, BLUE, 14, 'left', 800); txt(g, 'les modes graves dominent ; un mode dont un', X + 16, 180, INK, 13, 'left', 500); txt(g, 'nœud tombe sur le point pincé n’est pas excité.', X + 16, 200, INK, 13, 'left', 500);
          card(g, X, 244, w, 90, MINT); txt(g, 'Pincer près du chevalet (x petit) :', X + 16, 268, INK, 13, 'left', 600); txt(g, 'beaucoup d’harmoniques, son brillant.', X + 16, 288, INK, 13, 'left', 500); txt(g, 'Pincer au milieu : son rond, plus pauvre.', X + 16, 308, INK, 13, 'left', 500);
          card(g, X, 346, w, 80, VIOL); txt(g, 'La forme initiale se décompose en modes ;', X + 16, 372, INK, 13, 'left', 600); txt(g, 'chacun oscille à sa fréquence propre.', X + 16, 392, INK, 13, 'left', 500);
        }
        read.innerHTML = view === 'mode'
          ? 'Extrémités fixes : seules les <b>ondes stationnaires</b> à <b>nombre entier de ventres</b> sont possibles. Le mode n a <b>n − 1 nœuds</b> et une fréquence <b>n fois</b> celle du fondamental : voilà les harmoniques !'
          : 'Une corde pincée vibre sur <b>tous les modes à la fois</b> : le spectre (donc le <b>timbre</b>) dépend de <b>l’endroit où l’on pince</b>.';
      }
    };
  });

  /* ====================================================== Plaque de Chladni (vibrations 2D) */
  S.register('chladni', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, NP = 3200, px = new Float32Array(NP), py = new Float32Array(NP), mode = 2, tt = 0, snd = {}, shake = 0;
    var MODES = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]];
    var ctrl = UI.row(root);
    UI.chips(ctrl, MODES.map(function (m, i) { return { id: i, label: '(' + m[0] + ', ' + m[1] + ')' }; }), { value: String(mode), color: GOLD, onchange: function (id) { mode = +id; scatter(); sync(); } });
    var ctrl2 = UI.row(root);
    UI.btn(ctrl2, '⟳ Secouer le sable', function () { scatter(); });
    soundBtn(ctrl2, 'Écouter', null, snd);
    var read = UI.readout(root);
    read.innerHTML = 'Le sable rebondit là où la plaque vibre et s’accumule sur les <b>lignes nodales</b> immobiles. En 2D, <b>les fréquences ne sont plus des multiples entiers</b>.';
    function scatter() { for (var i = 0; i < NP; i++) { px[i] = Math.random(); py[i] = Math.random(); } }
    scatter();
    function fm(i) { return 40 * (MODES[i][0] * MODES[i][0] + MODES[i][1] * MODES[i][1]); }
    function u(x, y, m, n) { return Math.cos(m * Math.PI * x) * Math.cos(n * Math.PI * y) - Math.cos(n * Math.PI * x) * Math.cos(m * Math.PI * y); }
    function sync() { if (snd.v) snd.v.set([[fm(mode), .55]]); }
    snd.update = sync;
    var cv = document.createElement('canvas'), R = 80; cv.width = cv.height = R; var cx = cv.getContext('2d'), im = cx.createImageData(R, R);
    var PX = 90, PY = 20, PS = 400;
    return {
      hide: function () { stopVoice(snd); },
      frame: function (t, dt) {
        if (!st.fit()) return; tt += dt; g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        var m = MODES[mode][0], n = MODES[mode][1], ph = Math.cos(TAU * 1.1 * tt), d = im.data, i, j;
        for (j = 0; j < R; j++) for (i = 0; i < R; i++) {
          var v = u((i + .5) / R, (j + .5) / R, m, n) * ph * .5, o = (j * R + i) * 4, a = Math.min(1, Math.abs(v)) * 150;
          if (v > 0) { d[o] = 92; d[o + 1] = 200; d[o + 2] = 255; } else { d[o] = 255; d[o + 1] = 111; d[o + 2] = 181; }
          d[o + 3] = a;
        }
        cx.putImageData(im, 0, 0);
        g.save(); panel(g, PX, PY, PS, PS, 14); g.clip(); g.fillStyle = '#15183a'; g.fillRect(PX, PY, PS, PS); g.imageSmoothingEnabled = true; g.drawImage(cv, PX, PY, PS, PS);
        // sable : agitation proportionnelle à |u|
        var step = Math.min(1, dt * 60);
        for (i = 0; i < NP; i++) {
          var a2 = Math.abs(u(px[i], py[i], m, n));
          px[i] += (Math.random() - .5) * .05 * a2 * step * 2.2; py[i] += (Math.random() - .5) * .05 * a2 * step * 2.2;
          if (px[i] < 0) px[i] = -px[i]; if (px[i] > 1) px[i] = 2 - px[i]; if (py[i] < 0) py[i] = -py[i]; if (py[i] > 1) py[i] = 2 - py[i];
        }
        g.fillStyle = 'rgba(255,244,214,.95)';
        for (i = 0; i < NP; i++) g.fillRect(PX + px[i] * PS - 1, PY + py[i] * PS - 1, 2, 2);
        g.restore();
        g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1.5; panel(g, PX, PY, PS, PS, 14); g.stroke();
        txt(g, 'plaque carrée (modèle idéalisé), vue de dessus', 290, 436, MUT, 11, 'center', 500);
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        card(g, X, 14, w, 90, GOLD); txt(g, 'Mode (' + m + ', ' + n + ')', X + 16, 38, MUT, 13, 'left', 500); txt(g, fr(fm(mode), 0) + ' Hz', X + 16, 72, GOLD, 26, 'left', 800); txt(g, 'fréquence ∝ m² + n² = ' + (m * m + n * n), X + 16, 96, INK, 13, 'left', 600);
        card(g, X, 116, w, 120, ROSE); txt(g, 'Fréquences relatives des modes (m²+n²) :', X + 16, 138, ROSE, 13, 'left', 700);
        var lst = MODES.map(function (q) { return q[0] * q[0] + q[1] * q[1]; }); txt(g, lst.join(' : '), X + 16, 164, INK, 14, 'left', 600);
        txt(g, 'pas de multiples entiers d’un fondamental', X + 16, 190, INK, 13, 'left', 500); txt(g, '⇒ spectre non harmonique, sons de cloches,', X + 16, 208, INK, 13, 'left', 500); txt(g, 'de gongs, de cymbales : peu de hauteur nette.', X + 16, 226, INK, 13, 'left', 500);
        card(g, X, 248, w, 84, BLUE); txt(g, 'Corde (1D) : n nœuds → f = n·f₁', X + 16, 272, BLUE, 14, 'left', 800); txt(g, 'Plaque (2D) : des courbes nodales', X + 16, 296, INK, 13, 'left', 500); txt(g, 'et des fréquences irrégulières.', X + 16, 314, INK, 13, 'left', 500);
        card(g, X, 344, w, 82, MINT); txt(g, 'Ernst Chladni (1787)', X + 16, 368, MINT, 14, 'left', 800); txt(g, 'sable sur une plaque excitée par un archet :', X + 16, 390, INK, 12, 'left', 500); txt(g, 'les « figures acoustiques ».', X + 16, 408, INK, 12, 'left', 500);
      }
    };
  });

  /* ====================================================== Corde : longueur, tension, masse linéique */
  S.register('corde-params', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, L = .65, Tn = 60, mu = 1, tt = 0, target = null, snd = {}, lastP = '';
    var TARGETS = [['Mi1', 82.41], ['La1', 110], ['Ré2', 146.83], ['Sol2', 196], ['La2', 220], ['Ré3', 293.66], ['Mi3', 329.63], ['La3', 440]];
    var ctrl = UI.row(root);
    var sL = UI.slider(ctrl, { label: 'longueur L', min: .3, max: 1.2, step: .01, value: L, color: BLUE, w: 4, fmt: function (v) { return fr(v, 2) + ' m'; }, oninput: function (v) { L = v; lastP = 'L'; sync(); } });
    var sT = UI.slider(ctrl, { label: 'tension T', min: 10, max: 200, step: 1, value: Tn, color: ROSE, w: 3.4, fmt: function (v) { return fr(v, 0) + ' N'; }, oninput: function (v) { Tn = v; lastP = 'T'; sync(); } });
    var sM = UI.slider(ctrl, { label: 'masse linéique μ', min: .3, max: 6, step: .1, value: mu, color: MINT, w: 4.6, fmt: function (v) { return fr(v, 1) + ' g/m'; }, oninput: function (v) { mu = v; lastP = 'M'; sync(); } });
    var ctrl2 = UI.row(root);
    soundBtn(ctrl2, 'Écouter', null, snd);
    UI.btn(ctrl2, '🎯 Défi : accorder la corde', function () { var t = TARGETS[Math.floor(Math.random() * TARGETS.length)]; target = t; });
    UI.btn(ctrl2, '✕ Sans défi', function () { target = null; });
    var read = UI.readout(root);
    function f1() { return Math.sqrt(Tn / (mu / 1000)) / (2 * L); }
    function sync() { if (snd.v) snd.v.set([[f1(), .5], [2 * f1(), .22], [3 * f1(), .1]]); }
    snd.update = sync;
    return {
      hide: function () { stopVoice(snd); },
      frame: function (t, dt) {
        if (!st.fit()) return; var f = f1(); tt += dt * (.7 + .7 * Math.sqrt(f / 110)); g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        var Lp = 90 + (L - .3) / .9 * 350, X0 = 50, CY = 150, th = 1.5 + Math.sqrt(mu) * 1.6;
        line(g, X0, CY - 60, X0, CY + 60, 'rgba(255,255,255,.6)', 6); line(g, X0 + Lp, CY - 60, X0 + Lp, CY + 60, 'rgba(255,255,255,.6)', 6);
        g.beginPath(); g.lineWidth = th; g.strokeStyle = '#fff'; g.lineCap = 'round'; var amp = 40 * Math.min(1, 1.3 / Math.sqrt(Math.sqrt(f / 110)));
        for (var x = 0; x <= Lp; x += 4) { var y = CY - amp * Math.sin(Math.PI * x / Lp) * Math.cos(TAU * tt * .8); if (x) g.lineTo(X0 + x, y); else g.moveTo(X0 + x, y); } g.stroke();
        // longueur
        line(g, X0, CY + 76, X0 + Lp, CY + 76, BLUE, 2); line(g, X0, CY + 70, X0, CY + 82, BLUE, 2); line(g, X0 + Lp, CY + 70, X0 + Lp, CY + 82, BLUE, 2); txt(g, 'L = ' + fr(L, 2) + ' m', X0 + Lp / 2, CY + 98, BLUE, 14, 'center', 700, 'rgba(4,6,20,.9)');
        // tension (flèche vers l'extérieur)
        var ta = 18 + Tn / 200 * 60; g.save(); g.strokeStyle = ROSE; g.fillStyle = ROSE; g.lineWidth = 4; g.beginPath(); g.moveTo(X0 + Lp + 12, CY); g.lineTo(X0 + Lp + 12 + ta, CY); g.stroke(); g.beginPath(); g.moveTo(X0 + Lp + 12 + ta + 10, CY); g.lineTo(X0 + Lp + 12 + ta - 2, CY - 7); g.lineTo(X0 + Lp + 12 + ta - 2, CY + 7); g.fill(); g.restore();
        txt(g, 'T = ' + fr(Tn, 0) + ' N', X0 + Lp + 12 + ta / 2 + 6, CY - 18, ROSE, 13, 'center', 700, 'rgba(4,6,20,.9)');
        txt(g, 'épaisseur : μ = ' + fr(mu, 1) + ' g/m', 280, 36, MINT, 13, 'center', 700);
        // lois
        var nn = noteName(f), by = 282;
        txt(g, 'f₁ = (1 / 2L) · √(T / μ)', 280, by, INK, 20, 'center', 800);
        var items = [['L', BLUE, 'f₁ ∝ 1/L', 'longue → grave', lastP === 'L'], ['T', ROSE, 'f₁ ∝ √T', 'tendue → aiguë', lastP === 'T'], ['μ', MINT, 'f₁ ∝ 1/√μ', 'épaisse → grave', lastP === 'M']];
        items.forEach(function (it, i) { var x0 = 20 + i * 180; g.fillStyle = it[4] ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.04)'; panel(g, x0, 298, 168, 62, 12); g.fill(); g.fillStyle = it[1]; panel(g, x0, 304, 4, 50, 2); g.fill(); txt(g, it[2], x0 + 16, 324, it[1], 16, 'left', 800); txt(g, it[3], x0 + 16, 346, MUT, 13, 'left', 500); });
        txt(g, 'doubler L : octave plus grave   ·   multiplier T par 4 : octave plus aiguë   ·   multiplier μ par 4 : octave plus grave', 280, 382, MUT, 11, 'center', 500);
        // défi
        if (target) { var dc = 1200 * Math.log(f / target[1]) / Math.LN2, ok = Math.abs(dc) < 12; pill(g, '🎯 Obtenez ' + target[0] + ' (' + fr(target[1], 0) + ' Hz) : ' + (ok ? 'bravo !' : dc > 0 ? 'trop aigu' : 'trop grave'), 280, 414, ok ? MINT : GOLD, 14, 'center', 700); }
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        card(g, X, 14, w, 104, GOLD); txt(g, 'Fréquence du fondamental', X + 16, 38, MUT, 13, 'left', 500); txt(g, fr(f, 1) + ' Hz', X + 16, 74, GOLD, 28, 'left', 800); txt(g, '≈ ' + nn.name + (Math.abs(nn.cents) > 5 ? '  (' + (nn.cents > 0 ? '+' : '') + nn.cents + ' cents)' : ''), X + 16, 100, INK, 15, 'left', 700);
        card(g, X, 130, w, 96, BLUE); txt(g, 'Vitesse des ondes sur la corde', X + 16, 154, MUT, 12, 'left', 500); txt(g, 'v = √(T/μ) = ' + fr(Math.sqrt(Tn / (mu / 1000)), 0) + ' m/s', X + 16, 182, BLUE, 17, 'left', 800); txt(g, 'λ₁ = 2L = ' + fr(2 * L, 2) + ' m  ⇒  f₁ = v / λ₁', X + 16, 208, INK, 13, 'left', 600);
        card(g, X, 238, w, 86, ROSE); txt(g, 'Instruments à cordes', X + 16, 262, ROSE, 14, 'left', 800); txt(g, 'on joue sur L (doigts), T (chevilles)', X + 16, 284, INK, 12, 'left', 500); txt(g, 'et μ (cordes graves filées, plus lourdes).', X + 16, 302, INK, 12, 'left', 500);
        card(g, X, 336, w, 90, VIOL); txt(g, 'Même loi que les modes : f = n·v/(2L)', X + 16, 360, VIOL, 13, 'left', 800); txt(g, 'la hauteur ne dépend pas de l’amplitude :', X + 16, 382, INK, 12, 'left', 500); txt(g, 'pincer plus fort rend le son plus fort.', X + 16, 400, INK, 12, 'left', 500);
        read.innerHTML = 'Longueur, tension, masse linéique : <b>à vous d’accorder la corde</b> ! Lancez le <b>défi</b> et retrouvez la note demandée.';
      }
    };
  });

  /* ====================================================== Colonne d'air (tuyau ouvert / fermé) */
  S.register('tuyau', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, L = .5, th = 20, kind = 'open', k = 1, tt = 0, snd = {};
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 'open', label: 'Ouvert (flûte, orgue)' }, { id: 'closed', label: 'Fermé (clarinette)' }], { value: 'open', color: GOLD, onchange: function (id) { kind = id; k = 1; sk.set(1); sync(); } });
    soundBtn(ctrl, 'Mode', null, snd);
    UI.btn(ctrl, '♪ Son complet', function () { var a = [], j; for (j = 1; j <= 8; j++) a.push(kind === 'open' || j % 2 ? 1 / j : 0); Au.note(f1(), a, 1.8, 'blow'); });
    var ctrl2 = UI.row(root);
    var sl = UI.slider(ctrl2, { label: 'L', min: .1, max: 2, step: .01, value: L, color: BLUE, w: 3.6, fmt: function (v) { return fr(v, 2) + ' m'; }, oninput: function (v) { L = v; sync(); } });
    var sk = UI.slider(ctrl2, { label: 'mode', min: 1, max: 6, step: 1, value: 1, color: ROSE, w: 1.2, fmt: function (v) { return fr(v, 0); }, oninput: function (v) { k = v; sync(); } });
    var sth = UI.slider(ctrl2, { label: 'θ', min: 0, max: 40, step: 1, value: th, color: ORG, w: 3.2, fmt: function (v) { return fr(v, 0) + ' °C'; }, oninput: function (v) { th = v; sync(); } });
    var read = UI.readout(root);
    function vs() { return 331.3 * Math.sqrt(1 + th / 273.15); }
    function f1() { return vs() / (kind === 'open' ? 2 * L : 4 * L); }
    function rank() { return kind === 'open' ? k : 2 * k - 1; }
    function sync() { if (snd.v) snd.v.set([[rank() * f1(), .55]]); }
    snd.update = sync;
    var NR = 4;
    return {
      hide: function () { stopVoice(snd); },
      frame: function (t, dt) {
        if (!st.fit()) return; tt += dt; g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        var Lp = 80 + (L - .1) / 1.9 * 410, X0 = 34, TY = 56, TH = 84, n = rank(), F = f1(), r = rank();
        // paroi du tuyau
        g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(X0, TY); g.lineTo(X0 + Lp, TY); g.moveTo(X0, TY + TH); g.lineTo(X0 + Lp, TY + TH); if (kind === 'closed') { g.moveTo(X0, TY); g.lineTo(X0, TY + TH); } g.stroke();
        if (kind === 'closed') line(g, X0 - 5, TY - 2, X0 - 5, TY + TH + 2, 'rgba(255,255,255,.8)', 6);
        // déplacement s(x,t) : ouvert  → cos(nπx/L) ; fermé (nœud à gauche) → sin(nπx/2L), n impair
        var prof = function (u) { return kind === 'open' ? Math.cos(r * Math.PI * u) : Math.sin(r * Math.PI * u / 2); };
        var amp = 8, ph = Math.cos(TAU * .9 * tt * (.8 + .25 * Math.log(r + .5)));
        var NC = Math.max(10, Math.floor(Lp / 10));
        for (var j = 0; j < NR; j++) for (var i = 0; i < NC; i++) {
          var u = (i + .5) / NC, xx = X0 + u * Lp + amp * prof(u) * ph, yy = TY + (j + .5) / NR * TH;
          var comp = -prof(u) * ph; var col = comp > .15 ? 'rgba(255,111,181,.95)' : comp < -.15 ? 'rgba(92,200,255,.95)' : 'rgba(230,236,255,.8)';
          g.fillStyle = col; g.beginPath(); g.arc(xx, yy, 2.2, 0, TAU); g.fill();
        }
        // profil d'amplitude du déplacement
        var py0 = 218; txt(g, 'amplitude du déplacement des molécules d’air', 280, py0 - 40, MUT, 12, 'center', 600);
        line(g, X0, py0, X0 + Lp, py0, 'rgba(255,255,255,.25)', 1);
        [1, -1].forEach(function (sg) { g.beginPath(); g.strokeStyle = 'rgba(167,148,255,.7)'; g.lineWidth = 1.6; for (var x = 0; x <= Lp; x += 3) { var y = py0 - sg * 22 * Math.abs(prof(x / Lp)); if (x) g.lineTo(X0 + x, y); else g.moveTo(X0 + x, y); } g.stroke(); });
        // nœuds / ventres
        for (var q = 0; q <= 40; q++) { /* repères */ }
        var nodes = []; for (var m = 0; m <= r * 2; m++) { var uu = kind === 'open' ? (m + .5) / r : m * 2 / r; if (uu >= -1e-6 && uu <= 1 + 1e-6 && m <= r * 2) { if (kind === 'open' && Math.abs(Math.cos(r * Math.PI * uu)) < 1e-6) nodes.push(uu); if (kind === 'closed' && Math.abs(Math.sin(r * Math.PI * uu / 2)) < 1e-6) nodes.push(uu); } }
        nodes.forEach(function (u) { dot(g, X0 + u * Lp, py0, 5, ROSE); });
        txt(g, nodes.length + ' nœud' + (nodes.length > 1 ? 's' : '') + ' de déplacement (●)' + (kind === 'open' ? ' · ventres aux deux extrémités' : ' · fermé = nœud, ouvert = ventre'), 280, py0 + 42, ROSE, 12, 'center', 700, 'rgba(4,6,20,.9)');
        // spectre autorisé
        var BY = 392, BH = 80, bx = function (j) { return 52 + (j - .5) / 12 * 480; };
        txt(g, 'Harmoniques possibles de ce tuyau (rang × f₁)', 280, 292, MUT, 12, 'center', 600); line(g, 40, BY, 540, BY, 'rgba(255,255,255,.4)', 1.4);
        for (var h = 1; h <= 12; h++) {
          var ok = kind === 'open' || h % 2 === 1, sel = h === r, hue = 200 + h * 24, c = 'hsl(' + hue + ',90%,66%)';
          g.fillStyle = 'rgba(255,255,255,.04)'; g.fillRect(bx(h) - 14, BY - BH, 28, BH);
          if (ok) { g.save(); g.shadowColor = c; g.shadowBlur = sel ? 14 : 0; g.fillStyle = c; g.globalAlpha = sel ? 1 : .5; g.fillRect(bx(h) - 14, BY - BH * (1 / Math.sqrt(h)), 28, BH / Math.sqrt(h)); g.restore(); }
          txt(g, h + ' f₁', bx(h), BY + 15, ok ? (sel ? '#fff' : MUT) : 'rgba(169,178,214,.3)', 11, 'center', 700);
          if (!ok) txt(g, '✕', bx(h), BY - BH / 2, 'rgba(169,178,214,.4)', 14, 'center', 700);
        }
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        var nn = noteName(F), nr = noteName(r * F);
        card(g, X, 14, w, 104, GOLD); txt(g, 'Fondamental du tuyau', X + 16, 38, MUT, 13, 'left', 500); txt(g, 'f₁ = ' + fr(F, 1) + ' Hz', X + 16, 74, GOLD, 26, 'left', 800); txt(g, '≈ ' + nn.name + '   ·   mode choisi : ' + fr(r * F, 0) + ' Hz (' + nr.name + ')', X + 16, 100, INK, 12, 'left', 600);
        card(g, X, 130, w, 90, BLUE); txt(g, kind === 'open' ? 'Ouvert : f₁ = v / (2L)' : 'Fermé : f₁ = v / (4L)', X + 16, 156, BLUE, 17, 'left', 800); txt(g, kind === 'open' ? 'tous les harmoniques n·f₁ existent' : 'seulement les harmoniques impairs (1, 3, 5…)', X + 16, 180, INK, 13, 'left', 500); txt(g, kind === 'open' ? 'λ₁ = 2L' : 'λ₁ = 4L : octave plus grave que l’ouvert', X + 16, 200, INK, 13, 'left', 500);
        card(g, X, 232, w, 90, ORG); txt(g, 'Célérité du son : ' + fr(vs(), 0) + ' m/s', X + 16, 256, ORG, 15, 'left', 800); txt(g, 'v = 331,3·√(1 + θ/273,15)', X + 16, 278, INK, 13, 'left', 500); txt(g, '+10 °C ⇒ environ +30 cents : l’orchestre « monte ».', X + 16, 300, MUT, 12, 'left', 500);
        card(g, X, 334, w, 92, MINT); txt(g, 'Timbre différent à longueur égale :', X + 16, 358, MINT, 14, 'left', 800); txt(g, 'flûte (tous les harmoniques) et clarinette', X + 16, 380, INK, 12, 'left', 500); txt(g, '(impairs seulement) n’ont pas le même spectre.', X + 16, 398, INK, 12, 'left', 500);
        read.innerHTML = 'Les molécules d’air oscillent : <b>nœud</b> de déplacement contre une paroi, <b>ventre</b> à une extrémité ouverte. La hauteur dépend de la <b>longueur</b> (et de la température).';
      }
    };
  });

  /* ====================================================== Taille et hauteur : une flûte de Pan */
  S.register('flute-pan', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, oct = 4, kind = 'open', sel = -1, flash = [];
    var ctrl = UI.row(root);
    UI.chips(ctrl, [{ id: 3, label: 'Do3 → Do4 (grave)' }, { id: 4, label: 'Do4 → Do5' }, { id: 5, label: 'Do5 → Do6 (aigu)' }], { value: '4', color: GOLD, onchange: function (id) { oct = +id; } });
    UI.chips(ctrl, [{ id: 'open', label: 'Tuyaux ouverts' }, { id: 'closed', label: 'Tuyaux bouchés' }], { value: 'open', color: ROSE, onchange: function (id) { kind = id; } });
    UI.btn(ctrl, '▶ Jouer la gamme', function () { for (var i = 0; i < 13; i++) (function (i) { setTimeout(function () { play(i); }, i * 330); })(i); });
    var read = UI.readout(root);
    read.innerHTML = 'Cliquez sur les tuyaux ! <b>Plus le tuyau est long, plus la note est grave</b> : une octave plus bas = tuyau <b>deux fois plus long</b>. Les extrémités dessinent une exponentielle.';
    var V = 343;
    function fq(i) { return 261.63 * Math.pow(2, (oct - 4) + i / 12); }
    function len(i) { return V / ((kind === 'open' ? 2 : 4) * fq(i)); }
    function play(i) { sel = i; flash[i] = 1; Au.note(fq(i), kind === 'open' ? [1, .35, .15, .07, .03] : [1, 0, .4, 0, .15], 1.3, 'blow'); }
    var PX = 28, PW = 36, GAP = 4, TOP = 66, SC = 250;
    S.pointer(st, { down: function (x, y) { var i = Math.floor((x - PX) / (PW + GAP)); if (i >= 0 && i < 13 && y > TOP - 10 && y < 430) play(i); } });
    return {
      frame: function (t, dt) {
        if (!st.fit()) return; g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        txt(g, 'tuyaux de longueur L = v / (2f), v = 343 m/s · échelle : 1 m = 250 px', 280, 24, MUT, 12, 'center', 600);
        var i; g.beginPath(); g.strokeStyle = 'rgba(255,209,102,.5)'; g.lineWidth = 1.4; g.setLineDash([4, 5]);
        for (i = 0; i < 13; i++) { var xc = PX + i * (PW + GAP) + PW / 2, yb = TOP + len(i) * SC; if (i) g.lineTo(xc, yb); else g.moveTo(xc, yb); } g.stroke(); g.setLineDash([]);
        for (i = 0; i < 13; i++) {
          var x0 = PX + i * (PW + GAP), Lp = len(i) * SC, black = [1, 3, 6, 8, 10].indexOf(i) >= 0, fl = flash[i] || 0, hue = 28 + i * 6;
          if (fl > 0) flash[i] = Math.max(0, fl - dt * 1.6);
          g.save(); g.shadowColor = 'hsl(' + hue + ',90%,60%)'; g.shadowBlur = 16 * fl; g.fillStyle = 'hsl(' + hue + ',55%,' + (black ? 34 : 46) + '%)'; if (i === sel) g.fillStyle = 'hsl(' + hue + ',75%,58%)';
          panel(g, x0, TOP, PW, Lp, 8); g.fill(); g.restore();
          g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x0 + PW / 2, TOP + 3, PW / 2 - 6, 3.5, 0, 0, TAU); g.fill();
          if (kind === 'closed') { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x0 + 3, TOP + Lp - 6, PW - 6, 4); }
          txt(g, NOTES[(i) % 12].replace('♯', '#'), x0 + PW / 2, 52, black ? MUT : INK, 10, 'center', 700);
        }
        if (sel >= 0) { var yy = TOP + len(sel) * SC + 22; pill(g, 'L = ' + fr(len(sel) * 100, 1) + ' cm  ·  f = ' + fr(fq(sel), 1) + ' Hz', 280, Math.min(yy, 420), GOLD, 13, 'center', 700); }
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        card(g, X, 14, w, 98, GOLD); txt(g, 'Plus long = plus grave', X + 16, 38, GOLD, 15, 'left', 800); txt(g, sel >= 0 ? NOTES[sel % 12] + (oct - 1) + ' : ' + fr(fq(sel), 1) + ' Hz' : 'cliquez sur un tuyau', X + 16, 70, INK, 22, 'left', 800); txt(g, sel >= 0 ? 'L = ' + fr(len(sel) * 100, 1) + ' cm  (' + (kind === 'open' ? 'v / 2f' : 'v / 4f') + ')' : '', X + 16, 98, MUT, 13, 'left', 600);
        card(g, X, 124, w, 94, BLUE); txt(g, 'Une octave plus haut :', X + 16, 148, BLUE, 14, 'left', 800); txt(g, 'fréquence × 2  ⇒  longueur ÷ 2', X + 16, 172, INK, 15, 'left', 700); txt(g, 'f et L sont inversement proportionnels', X + 16, 196, MUT, 12, 'left', 500);
        card(g, X, 230, w, 90, ROSE); txt(g, 'Tuyau bouché : f = v / (4L)', X + 16, 254, ROSE, 14, 'left', 800); txt(g, 'pour la même note, deux fois plus court', X + 16, 276, INK, 13, 'left', 500); txt(g, '(mais spectre : harmoniques impairs seuls)', X + 16, 296, MUT, 12, 'left', 500);
        card(g, X, 332, w, 94, VIOL); txt(g, 'Même idée pour tous les instruments :', X + 16, 356, VIOL, 13, 'left', 800); txt(g, 'violon < alto < violoncelle < contrebasse,', X + 16, 378, INK, 12, 'left', 500); txt(g, 'piccolo < flûte < flûte basse, grandes orgues…', X + 16, 396, INK, 12, 'left', 500);
      }
    };
  });

  /* ====================================================== Consonance : recouvrement des harmoniques */
  var FA = 220, HN = 10;
  function harmA(n) { return Math.pow(.88, n - 1); }
  function roughness(r) { // modèle de Plomp-Levelt (formule de Sethares), 7 harmoniques par note
    var p = [], i, j, s = 0; for (i = 1; i <= 7; i++) { p.push([FA * i, harmA(i)]); p.push([FA * r * i, harmA(i)]); }
    for (i = 0; i < p.length; i++) for (j = i + 1; j < p.length; j++) {
      var f1 = Math.min(p[i][0], p[j][0]), d = Math.abs(p[i][0] - p[j][0]), sx = .24 / (.0207 * f1 + 18.96);
      s += p[i][1] * p[j][1] * (Math.exp(-3.5 * sx * d) - Math.exp(-5.75 * sx * d));
    }
    return s;
  }
  var CONS = { marks: [] }; // notes retenues à l'aveugle, partagées avec l'animation « consonance »
  var RMAX = 2.2;
  var CURVE = (function () { var a = [], m = 0, i; for (i = 0; i <= 240; i++) { var r = 1 + i * .005, d = roughness(r); a.push([r, d]); m = Math.max(m, d); } return { pts: a, max: m }; })();
  var NAMES = [[1, 1, 'unisson'], [6, 5, 'tierce mineure'], [5, 4, 'tierce majeure'], [4, 3, 'quarte'], [3, 2, 'quinte'], [5, 3, 'sixte majeure'], [2, 1, 'octave']];
  function nearFrac(r) { var best = null; for (var q = 1; q <= 6; q++) for (var p = q; p <= 2 * q; p++) { if (Math.abs(p / q - r) < .0035 && (!best || q < best[1])) best = [p, q]; } return best; }

  S.register('consonance', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, r = 1.12, marks = CONS.marks, reveal = false, snd = {};
    var ctrl = UI.row(root);
    var sl = UI.slider(ctrl, { label: 'rapport f₂ / f₁', min: 1, max: RMAX, step: .005, value: r, color: ROSE, w: 3.6, fmt: function (v) { return fr(v, 3); }, oninput: function (v) { r = v; sync(); } });
    sl.el.querySelector('.sw-sl-t').innerHTML = 'rapport f<sub>2</sub> / f<sub>1</sub>';
    var ctrl2 = UI.row(root);
    soundBtn(ctrl2, 'Écouter les deux notes', null, snd);
    UI.btn(ctrl2, '★ Retenir ce rapport', function () { if (marks.length < 8) marks.push(r); });
    UI.btn(ctrl2, '✕ Effacer', function () { marks.length = 0; });
    UI.btn(ctrl2, '👁 Révéler les rapports simples', function (e, b) { reveal = !reveal; b.classList.toggle('on', reveal); });
    var read = UI.readout(root);
    read.innerHTML = 'Vos notes choisies à l’aveugle (●) sont placées sur la courbe. Déplacez <b style="color:#ff6fb5">f<sub>2</sub></b> pour les retrouver et comparer avec le La <b style="color:#5cc8ff">f<sub>1</sub></b> (220 Hz) : <b>plus les harmoniques se recouvrent, plus c’est consonant</b>.';
    function parts() { var a = [], i; for (i = 1; i <= 8; i++) { a.push([FA * i, .16 * harmA(i)]); a.push([FA * r * i, .16 * harmA(i)]); } return a; }
    function sync() { if (snd.v) snd.v.set(parts()); }
    snd.update = sync;
    var AX0 = 28, AX1 = 540, FMAX = 2000, fx = function (f) { return AX0 + f / FMAX * (AX1 - AX0); };
    var CX0 = 44, CX1 = 540, CY0 = 252, CY1 = 396, rx = function (v) { return CX0 + (v - 1) / (RMAX - 1) * (CX1 - CX0); };
    return {
      hide: function () { stopVoice(snd); },
      frame: function (t, dt) {
        if (!st.fit()) return; g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        // peignes de raies
        var YM = 112, HB = 64, i, j, common = 0, cp = [], fB = FA * r, best = null;
        txt(g, 'Spectres des deux notes (harmoniques)', 280, 20, MUT, 13, 'center', 600);
        line(g, AX0, YM, AX1, YM, 'rgba(255,255,255,.35)', 1.4);
        for (i = 1; i <= HN; i++) { var fa = FA * i; if (fa > FMAX) break; var ha = HB * harmA(i); g.fillStyle = BLUE; g.fillRect(fx(fa) - 2, YM - ha, 4, ha); }
        for (j = 1; j <= HN * 2; j++) { var fb = fB * j; if (fb > FMAX) break; var hb = HB * harmA(j); g.fillStyle = ROSE; g.fillRect(fx(fb) - 2, YM, 4, hb); }
        for (i = 1; i <= HN; i++) for (j = 1; j <= HN * 2; j++) {
          var d = Math.abs(FA * i - fB * j), fm = FA * i; if (fm > FMAX) continue;
          if (d < .6) { common++; cp.push(fm); line(g, fx(fm), YM - HB * harmA(i) - 2, fx(fm), YM + HB * harmA(j) + 2, GOLD, 2); dot(g, fx(fm), YM, 5, GOLD); }
          else if (d < 40 && i <= 8 && j <= 8) { var w2 = harmA(i) * harmA(j); if (!best || w2 > best[2]) best = [FA * i, fB * j, w2, d]; }
        }
        txt(g, 'f_1 = ' + FA + ' Hz', AX0 + 4, YM - HB - 6, BLUE, 12, 'left', 700); txt(g, 'f_2 = ' + fr(fB, 0) + ' Hz', AX0 + 4, YM + HB + 16, ROSE, 12, 'left', 700);
        txt(g, '0', AX0, YM + HB + 30, MUT, 10, 'center', 400); txt(g, '2000 Hz', AX1, YM + HB + 30, MUT, 10, 'right', 400);
        // courbe de consonance
        txt(g, 'Consonance en fonction du rapport (modèle de recouvrement / battements)', 280, 224, MUT, 13, 'center', 600);
        line(g, CX0, CY1, CX1, CY1, 'rgba(255,255,255,.4)', 1.4);
        g.beginPath(); g.lineWidth = 2.6; g.strokeStyle = GOLD; g.lineJoin = 'round';
        CURVE.pts.forEach(function (p, k) { var x = rx(p[0]), y = CY1 - (1 - p[1] / CURVE.max) * (CY1 - CY0 - 6); if (k) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke();
        var cv = function (v) { var k = Math.round((v - 1) / .005), p = CURVE.pts[U.clamp(k, 0, 240)]; return CY1 - (1 - p[1] / CURVE.max) * (CY1 - CY0 - 6); };
        marks.forEach(function (m, k) { var x = rx(m); dot(g, x, cv(m), 5, MINT); txt(g, String(k + 1), x, cv(m) - 11, MINT, 12, 'center', 800, 'rgba(4,6,20,.9)'); });
        if (reveal) NAMES.forEach(function (n) { var v = n[0] / n[1], x = rx(v); line(g, x, CY0 + 2, x, CY1, 'rgba(255,209,102,.55)', 1, [3, 4]); txt(g, n[0] + '/' + n[1], x, CY1 + 14, GOLD, 12, 'center', 800); });
        var xr = rx(r); line(g, xr, CY0 - 4, xr, CY1, ROSE, 1.6, [5, 4]); dot(g, xr, cv(r), 7, ROSE);
        txt(g, 'consonant', 14, CY0 + 6, MUT, 10, 'left', 500); txt(g, 'rugueux', 14, CY1 - 6, MUT, 10, 'left', 500);
        if (!reveal) for (var q = 1; q <= 2; q += .5) txt(g, fr(q, 1), rx(q), CY1 + 14, MUT, 11, 'center', 500);
        // cartes
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        var fz = nearFrac(r), nm = null; if (fz) NAMES.forEach(function (n) { if (n[0] === fz[0] && n[1] === fz[1]) nm = n[2]; });
        card(g, X, 14, w, 92, ROSE); txt(g, 'Rapport f_2 / f_1', X + 16, 36, MUT, 13, 'left', 500); txt(g, fr(r, 3), X + 16, 70, ROSE, 26, 'left', 800);
        txt(g, fz ? '≈ ' + fz[0] + '/' + fz[1] + (nm ? ' (' + nm + ')' : '') : 'pas de rapport simple', X + 16, 94, fz ? GOLD : MUT, 14, 'left', 800);
        card(g, X, 118, w, 84, GOLD); txt(g, 'Harmoniques en commun (jusqu’à 2 kHz)', X + 16, 140, MUT, 12, 'left', 500); txt(g, String(common), X + 16, 178, GOLD, 30, 'left', 800);
        txt(g, common ? cp.slice(0, 4).map(function (f) { return fr(f, 0); }).join(', ') + (cp.length > 4 ? '…' : '') + ' Hz' : 'aucun recouvrement', X + 56, 176, INK, 12, 'left', 600);
        card(g, X, 214, w, 90, best ? VIOL : MINT);
        if (best) { txt(g, 'Harmoniques presque confondus :', X + 16, 238, MUT, 12, 'left', 500); txt(g, fr(best[0], 0) + ' Hz et ' + fr(best[1], 0) + ' Hz', X + 16, 262, VIOL, 15, 'left', 800); txt(g, '⇒ battements de ' + fr(best[3], 1) + ' Hz : inconfort', X + 16, 286, INK, 13, 'left', 600); }
        else { txt(g, 'Aucun harmonique voisin sans être confondu :', X + 16, 238, MUT, 12, 'left', 500); txt(g, 'pas de battement gênant', X + 16, 266, MINT, 16, 'left', 800); }
        card(g, X, 316, w, 110, BLUE); txt(g, 'Vos notes : ' + (marks.length ? marks.map(function (m) { return fr(m, 2); }).join(' · ') : 'aucune'), X + 16, 340, BLUE, 13, 'left', 700);
        txt(g, 'octave : f_1 et f_2 partagent un harmonique sur deux ;', X + 16, 364, INK, 12, 'left', 500); txt(g, 'quinte : un sur trois… Pour f_2/f_1 = p/q,', X + 16, 382, INK, 12, 'left', 500); txt(g, 'un harmonique sur p de la note 1 est commun.', X + 16, 400, INK, 12, 'left', 500);
      }
    };
  });


  /* ====================================================== Consonance à l'aveugle : bouton circulaire */
  S.register('consonance-aveugle', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, r = 1.0, snd = {}, drag = false, grabbed = false, nbtn = null;
    var CXk = 280, CYk = 232, RK = 128, A0 = 135, SW = 270;
    var ctrl = UI.row(root);
    soundBtn(ctrl, 'Écouter f₁ + f₂', null, snd);
    UI.btn(ctrl, '◀ affiner', function () { nudge(-.004); }); UI.btn(ctrl, 'affiner ▶', function () { nudge(.004); });
    UI.btn(ctrl, '★ Sélectionner cette note', function () { if (CONS.marks.length < 8) CONS.marks.push(r); });
    UI.btn(ctrl, '↶ Annuler', function () { CONS.marks.pop(); });
    UI.btn(ctrl, '✕ Tout effacer', function () { CONS.marks.length = 0; });
    var read = UI.readout(root);
    read.innerHTML = 'Un <b style="color:#5cc8ff">La (f<sub>1</sub> = 220 Hz)</b> sonne en permanence. Tournez le bouton pour déplacer la <b style="color:#ff6fb5">note f<sub>2</sub></b> (de f<sub>1</sub> à 2,2 f<sub>1</sub>) et <b>sélectionnez à l’oreille</b> toutes celles qui « sonnent bien » avec le La. Aucune valeur n’est affichée !';
    function parts() { var a = [], i; for (i = 1; i <= 8; i++) { a.push([FA * i, .16 * harmA(i)]); a.push([FA * r * i, .16 * harmA(i)]); } return a; }
    function sync() { if (snd.v) snd.v.set(parts()); }
    snd.update = sync;
    function ensureOn() { if (!snd.v) snd.v = Au.voice(); if (!snd.v) return; sync(); if (!snd.v.isOn()) { snd.v.on(); snd.btn.classList.add('on'); snd.btn.textContent = '■ Arrêter le son'; } }
    function tOf(v) { return (v - 1) / (RMAX - 1); }
    function ang(v) { return (A0 + SW * tOf(v)) * D2R; }
    function nudge(d) { r = U.clamp(r + d, 1, RMAX); ensureOn(); sync(); }
    function setFrom(x, y) {
      var u = ((Math.atan2(y - CYk, x - CXk) / D2R - A0) % 360 + 360) % 360, t;
      if (u <= SW) t = u / SW; else t = tOf(r) > .5 ? 1 : 0;
      r = 1 + t * (RMAX - 1); sync();
    }
    S.pointer(st, {
      down: function (x, y) { if (Math.hypot(x - CXk, y - CYk) < RK + 46) { drag = true; setFrom(x, y); ensureOn(); } },
      drag: function (x, y) { if (drag) setFrom(x, y); },
      up: function () { drag = false; }
    });
    return {
      hide: function () { stopVoice(snd); },
      frame: function (t, dt) {
        if (!st.fit()) return; g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        txt(g, 'Bouton de réglage de la note f_2 (glisser en tournant)', 280, 24, MUT, 13, 'center', 600);
        var a0 = A0 * D2R, a1 = (A0 + SW) * D2R, ac = ang(r), i, k;
        // piste, graduations, arc actif
        g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 12; g.beginPath(); g.arc(CXk, CYk, RK, a0, a1); g.stroke();
        g.strokeStyle = ROSE; g.lineWidth = 6; g.beginPath(); g.arc(CXk, CYk, RK, a0, ac); g.stroke();
        for (i = 0; i <= 48; i++) { var ai = a0 + (a1 - a0) * i / 48, l0 = RK + 14, l1 = RK + (i % 4 === 0 ? 26 : 20); line(g, CXk + l0 * Math.cos(ai), CYk + l0 * Math.sin(ai), CXk + l1 * Math.cos(ai), CYk + l1 * Math.sin(ai), 'rgba(255,255,255,' + (i % 4 === 0 ? .5 : .25) + ')', 1.4); }
        // corps du bouton
        var gr = g.createRadialGradient(CXk - 30, CYk - 36, 10, CXk, CYk, RK - 18); gr.addColorStop(0, '#4a4f86'); gr.addColorStop(.7, '#252a58'); gr.addColorStop(1, '#161a3c');
        g.save(); g.shadowColor = 'rgba(255,111,181,.35)'; g.shadowBlur = 28; g.fillStyle = gr; g.beginPath(); g.arc(CXk, CYk, RK - 18, 0, TAU); g.fill(); g.restore();
        g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2; g.beginPath(); g.arc(CXk, CYk, RK - 18, 0, TAU); g.stroke();
        // repère
        line(g, CXk + 40 * Math.cos(ac), CYk + 40 * Math.sin(ac), CXk + (RK - 24) * Math.cos(ac), CYk + (RK - 24) * Math.sin(ac), '#fff', 5);
        dot(g, CXk + RK * Math.cos(ac), CYk + RK * Math.sin(ac), 9, ROSE);
        txt(g, 'f_2', CXk, CYk - 4, ROSE, 30, 'center', 800); txt(g, '?', CXk, CYk + 28, MUT, 24, 'center', 700);
        // extrémités
        txt(g, 'f_2 = f_1', CXk + (RK + 6) * Math.cos(a0) - 8, CYk + (RK + 6) * Math.sin(a0) + 34, MUT, 13, 'center', 700);
        txt(g, '2,2 f_1', CXk + (RK + 6) * Math.cos(a1) + 8, CYk + (RK + 6) * Math.sin(a1) + 34, MUT, 13, 'center', 700);
        // notes sélectionnées : repères numérotés autour du bouton (sans valeur)
        CONS.marks.forEach(function (m, n) { var am = ang(m), rr = RK + 44; dot(g, CXk + rr * Math.cos(am), CYk + rr * Math.sin(am), 11, MINT); txt(g, String(n + 1), CXk + rr * Math.cos(am), CYk + rr * Math.sin(am) + 5, '#06102a', 13, 'center', 800); });
        if (!grabbed && !drag && !snd.v) txt(g, 'tournez le bouton…', CXk, CYk + RK + 66, GOLD, 14, 'center', 700);
        // cartes
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        card(g, X, 14, w, 126, BLUE); txt(g, 'La note de référence', X + 16, 38, MUT, 13, 'left', 500); txt(g, 'f_1 = 220 Hz (La)', X + 16, 70, BLUE, 22, 'left', 800);
        txt(g, 'Cherchez les réglages de f_2 qui', X + 16, 98, INK, 13, 'left', 500); txt(g, '« sonnent bien » avec f_1, ou dont on a', X + 16, 116, INK, 13, 'left', 500); txt(g, 'envie de dire que c’est aussi un La.', X + 16, 134, INK, 13, 'left', 500);
        var nm = CONS.marks.length;
        card(g, X, 152, w, 130, MINT); txt(g, 'Notes sélectionnées : ' + nm + ' / 8', X + 16, 176, MINT, 16, 'left', 800);
        for (k = 0; k < 8; k++) { var cx2 = X + 28 + k * 36; g.fillStyle = k < nm ? MINT : 'rgba(255,255,255,.08)'; g.beginPath(); g.arc(cx2, 214, 14, 0, TAU); g.fill(); txt(g, k < nm ? String(k + 1) : '', cx2, 219, '#06102a', 13, 'center', 800); }
        txt(g, 'Les valeurs resteront cachées jusqu’à', X + 16, 248, MUT, 12, 'left', 500); txt(g, 'la diapo suivante.', X + 16, 266, MUT, 12, 'left', 500);
        card(g, X, 294, w, 132, VIOL); txt(g, 'Mode d’emploi', X + 16, 318, VIOL, 14, 'left', 800);
        txt(g, '1. Tournez le bouton en écoutant.', X + 16, 342, INK, 12, 'left', 500); txt(g, '2. « Sélectionner » à chaque note qui', X + 16, 362, INK, 12, 'left', 500); txt(g, '   convient (jusqu’à 8). Comparez en classe !', X + 16, 380, INK, 12, 'left', 500); txt(g, '3. « Affiner » pour régler au plus juste.', X + 16, 400, INK, 12, 'left', 500);
      }
    };
  });

  /* ====================================================== Battements */
  S.register('battements', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, F1 = 220, df = 4, tt = 0, snd = {};
    var ctrl = UI.row(root);
    UI.chips(ctrl, [0, 1, 2, 4, 8, 15, 30, 60].map(function (v) { return { id: v, label: v + ' Hz' }; }), { value: '4', color: GOLD, onchange: function (id) { df = +id; sd.set(df); sync(); } });
    soundBtn(ctrl, 'Écouter', null, snd);
    var ctrl2 = UI.row(root);
    var sd = UI.slider(ctrl2, { label: 'écart Δf = f₂ − f₁', min: 0, max: 80, step: .5, value: df, color: ROSE, w: 3.8, fmt: function (v) { return fr(v, 1) + ' Hz'; }, oninput: function (v) { df = v; sync(); } });
    var read = UI.readout(root);
    read.innerHTML = '<b>Expérience</b> (deux diapasons ou deux générateurs de fréquences) : deux sons très proches font <b>pulser</b> l’intensité : ce sont des <b>battements</b>, de fréquence <b>|f₂ − f₁|</b>.';
    function sync() { if (snd.v) snd.v.set([[F1, .34], [F1 + df, .34]]); }
    snd.update = sync;
    var X0 = 24, WW = 512, WIN = .4;
    return {
      hide: function () { stopVoice(snd); },
      frame: function (t, dt) {
        if (!st.fit()) return; tt += dt; g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        var f2 = F1 + df, x;
        function plot(y0, A, fn, col, lw) { g.beginPath(); g.lineWidth = lw; g.strokeStyle = col; for (x = 0; x <= WW; x += 1.5) { var y = y0 - A * fn(x / WW * WIN); if (x) g.lineTo(X0 + x, y); else g.moveTo(X0 + x, y); } g.stroke(); }
        txt(g, 'Son 1 : ' + F1 + ' Hz', X0, 28, BLUE, 12, 'left', 700); plot(52, 16, function (t0) { return Math.sin(TAU * F1 * t0); }, BLUE, 1.4);
        txt(g, 'Son 2 : ' + fr(f2, 1) + ' Hz', X0, 94, ROSE, 12, 'left', 700); plot(118, 16, function (t0) { return Math.sin(TAU * f2 * t0); }, ROSE, 1.4);
        txt(g, 'Somme (ce que l’on entend)', X0, 160, INK, 12, 'left', 700);
        var YS = 252, AS = 56; line(g, X0, YS, X0 + WW, YS, 'rgba(255,255,255,.2)', 1);
        if (df > 0) { [1, -1].forEach(function (sg) { g.beginPath(); g.lineWidth = 1.6; g.strokeStyle = GOLD; g.setLineDash([5, 4]); for (x = 0; x <= WW; x += 2) { var y = YS - sg * AS * Math.abs(Math.cos(Math.PI * df * (x / WW * WIN))); if (x) g.lineTo(X0 + x, y); else g.moveTo(X0 + x, y); } g.stroke(); g.setLineDash([]); }); }
        plot(YS, AS / 2, function (t0) { return Math.sin(TAU * F1 * t0) + Math.sin(TAU * f2 * t0); }, '#fff', 1.8);
        var cur = (tt % WIN), cx = X0 + cur / WIN * WW; line(g, cx, 170, cx, 330, 'rgba(255,255,255,.55)', 1.5, [3, 4]);
        txt(g, '0', X0, 346, MUT, 11, 'center', 500); txt(g, fr(WIN * 1000, 0) + ' ms', X0 + WW, 346, MUT, 11, 'right', 500);
        if (df > 0) { var Tb = 1 / df; if (Tb < WIN) { line(g, X0, 360, X0 + Tb / WIN * WW, 360, GOLD, 2); txt(g, 'T_b = 1/Δf = ' + fr(Tb * 1000, 0) + ' ms', X0 + Tb / WIN * WW / 2, 378, GOLD, 12, 'center', 700, 'rgba(4,6,20,.9)'); } else txt(g, 'T_b = ' + fr(Tb, 2) + ' s (plus long que la fenêtre)', X0, 378, GOLD, 12, 'left', 700); }
        // haut-parleur pulsant
        var amp = df > 0 ? Math.abs(Math.cos(Math.PI * df * tt)) : 1, spx = 470, spy = 392;
        g.save(); g.fillStyle = 'rgba(255,255,255,.06)'; g.beginPath(); g.arc(spx, spy, 30, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,209,102,' + (.25 + .65 * amp) + ')'; g.shadowColor = GOLD; g.shadowBlur = 24 * amp; g.beginPath(); g.arc(spx, spy, 8 + 20 * amp, 0, TAU); g.fill(); g.restore();
        txt(g, 'intensité', spx, spy + 48, MUT, 11, 'center', 500);
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        card(g, X, 14, w, 100, GOLD); txt(g, 'Fréquence des battements', X + 16, 38, MUT, 13, 'left', 500); txt(g, 'Δf = ' + fr(df, 1) + ' Hz', X + 16, 74, GOLD, 26, 'left', 800); txt(g, df > 0 ? fr(df, 1) + ' maximum' + (df >= 2 ? 's' : '') + ' d’intensité par seconde' : 'sons identiques : pas de battement', X + 16, 100, INK, 13, 'left', 600);
        var cat = df === 0 ? ['Unisson', 'les deux ondes sont en phase', MINT] : df < 12 ? ['Battements lents', 'le son pulse : on les compte', BLUE] : df < 50 ? ['Rugosité', 'trop rapide pour être comptée : inconfort', ROSE] : ['Deux sons distincts', 'l’oreille sépare les deux hauteurs', VIOL];
        card(g, X, 126, w, 90, cat[2]); txt(g, cat[0], X + 16, 152, cat[2], 20, 'left', 800); txt(g, cat[1], X + 16, 178, INK, 13, 'left', 500); txt(g, df > 0 ? 'moyenne : ' + fr((F1 + f2) / 2, 1) + ' Hz (hauteur perçue)' : '', X + 16, 200, MUT, 12, 'left', 500);
        card(g, X, 228, w, 96, VIOL); txt(g, 'sin a + sin b = 2 cos((a−b)/2) sin((a+b)/2)', X + 16, 252, VIOL, 13, 'left', 800); txt(g, 'onde à f ≈ (f₁+f₂)/2 d’amplitude 2|cos(πΔf t)|', X + 16, 274, INK, 12, 'left', 500); txt(g, '⇒ intensité maximale Δf fois par seconde.', X + 16, 294, INK, 12, 'left', 500);
        card(g, X, 336, w, 90, ROSE); txt(g, 'Lien avec la consonance :', X + 16, 360, ROSE, 14, 'left', 800); txt(g, 'des harmoniques presque confondus battent', X + 16, 382, INK, 12, 'left', 500); txt(g, 'vite : c’est l’inconfort de la dissonance.', X + 16, 400, INK, 12, 'left', 500);
      }
    };
  });

  /* ====================================================== Illusion du triton (sons de Shepard) */
  S.register('shepard', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, pc = 0, pcf = 0, mode = 'pair', phase = 0, votes = [0, 0], v = null, timers = [], scale = false, pcAnim = null;
    var C0 = 16.352, CEN = Math.log(523.25) / Math.LN2, SIG = 1.5;
    var ctrl = UI.row(root);
    var sp = UI.slider(ctrl, { label: 'première note', min: 0, max: 11, step: 1, value: 0, color: BLUE, w: 3, fmt: function (x) { return NOTES[x]; }, oninput: function (x) { pc = x; } });
    var ctrl2 = UI.row(root);
    var bplay = UI.btn(ctrl2, '▶ Jouer la paire (triton)', function () { stopAll(); playPair(); });
    UI.btn(ctrl2, '∞ Gamme sans fin', function (e, b) { if (scale) { stopAll(); b.classList.remove('on'); b.textContent = '∞ Gamme sans fin'; } else { stopAll(); startScale(); b.classList.add('on'); b.textContent = '■ Arrêter'; } });
    UI.btn(ctrl2, '↑ monte', function () { votes[0]++; }); UI.btn(ctrl2, '↓ descend', function () { votes[1]++; }); UI.btn(ctrl2, '✕ Effacer les votes', function () { votes = [0, 0]; });
    var read = UI.readout(root);
    read.innerHTML = 'Sons de Shepard : sinusoïdes d’<b>octaves</b> différentes sous une cloche d’amplitude. À un <b>triton</b> d’écart (6 demi-tons), la 2<sup>e</sup> note est-elle <b>plus haute</b> ou <b>plus basse</b> ? Votez !';
    function parts(x) { var a = [], k; for (k = 0; k < 10; k++) { var f = C0 * Math.pow(2, k + x / 12), lg = Math.log(f) / Math.LN2, am = Math.exp(-.5 * Math.pow((lg - CEN) / SIG, 2)); if (f > 25 && f < 14000) a.push([f, .24 * am]); } return a; }
    function stopAll() { timers.forEach(clearTimeout); timers = []; scale = false; mode = 'pair'; if (v && v.isOn()) v.off(); }
    function playPair() {
      if (!v) v = Au.voice(); if (!v) return; var p2 = (pc + 6) % 12, T0 = 0;
      v.set(parts(pc)); v.on(); phase = 1;
      timers.push(setTimeout(function () { v.off(); }, 520));
      timers.push(setTimeout(function () { v.set(parts(p2)); v.on(); phase = 2; }, 640));
      timers.push(setTimeout(function () { v.off(); phase = 0; }, 1160));
    }
    function startScale() { if (!v) v = Au.voice(); if (!v) return; scale = true; mode = 'scale'; pcf = pc; v.set(parts(pcf)); v.on(); }
    var lastSet = 0;
    var LX0 = 30, LX1 = 540, lx = function (lg) { return LX0 + (lg - 4) / 10 * (LX1 - LX0); };
    return {
      hide: function () { stopAll(); },
      frame: function (t, dt) {
        if (!st.fit()) return; g.clearRect(0, 0, W, Hh);
        if (scale) { pcf += dt / .55; if (v && t - lastSet > .04) { v.set(parts(pcf % 12)); lastSet = t; } }
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        var shown = scale ? pcf % 12 : (phase === 2 ? (pc + 6) % 12 : pc), k;
        // spectre en échelle logarithmique
        txt(g, 'Spectre d’un son de Shepard (fréquence en échelle logarithmique)', 280, 20, MUT, 13, 'center', 600);
        var BY = 178, BH = 110; line(g, LX0, BY, LX1, BY, 'rgba(255,255,255,.4)', 1.4);
        g.beginPath(); g.lineWidth = 1.6; g.strokeStyle = 'rgba(255,209,102,.7)'; g.setLineDash([4, 4]);
        for (var xx = LX0; xx <= LX1; xx += 4) { var lgv = 4 + (xx - LX0) / (LX1 - LX0) * 10, y = BY - BH * Math.exp(-.5 * Math.pow((lgv - CEN) / SIG, 2)); if (xx > LX0) g.lineTo(xx, y); else g.moveTo(xx, y); } g.stroke(); g.setLineDash([]);
        var pa = parts(shown); pa.forEach(function (p, i) { var lg = Math.log(p[0]) / Math.LN2, h = p[1] / .24 * BH, c = 'hsl(' + (210 + i * 22) + ',90%,66%)'; g.save(); g.shadowColor = c; g.shadowBlur = 8; g.fillStyle = c; g.fillRect(lx(lg) - 3, BY - h, 6, h); g.restore(); });
        [27.5, 110, 440, 1760, 7040].forEach(function (f) { txt(g, fr(f, 0), lx(Math.log(f) / Math.LN2), BY + 14, MUT, 10, 'center', 500); }); txt(g, 'Hz', LX1 + 4, BY + 14, MUT, 10, 'left', 500);
        // cercle des classes de hauteur
        var CX = 132, CY = 318, RR = 74;
        txt(g, 'Cercle des notes', 300, 236, MUT, 13, 'left', 700); txt(g, '(mêmes noms à l’octave)', 300, 254, MUT, 12, 'left', 500);
        g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1.4; g.beginPath(); g.arc(CX, CY, RR, 0, TAU); g.stroke();
        for (k = 0; k < 12; k++) { var a = -Math.PI / 2 + k / 12 * TAU, px = CX + RR * Math.cos(a), py = CY + RR * Math.sin(a); dot(g, px, py, 3.5, 'rgba(255,255,255,.5)'); txt(g, NOTES[k].replace('♯', '#'), CX + (RR + 22) * Math.cos(a), CY + (RR + 22) * Math.sin(a) + 4, MUT, 11, 'center', 600); }
        function pt(x, r2) { var a2 = -Math.PI / 2 + x / 12 * TAU; return [CX + (r2 || RR) * Math.cos(a2), CY + (r2 || RR) * Math.sin(a2)]; }
        if (!scale) {
          var A = pt(pc), B = pt((pc + 6) % 12);
          g.save(); g.lineWidth = 3; g.strokeStyle = 'rgba(92,200,255,.8)'; g.beginPath(); g.arc(CX, CY, RR + 0, -Math.PI / 2 + pc / 12 * TAU, -Math.PI / 2 + (pc + 6) / 12 * TAU, false); g.stroke(); g.strokeStyle = 'rgba(255,111,181,.8)'; g.beginPath(); g.arc(CX, CY, RR - 8, -Math.PI / 2 + pc / 12 * TAU, -Math.PI / 2 + (pc + 6) / 12 * TAU, true); g.stroke(); g.restore();
          dot(g, A[0], A[1], 8, BLUE); txt(g, '1', A[0], A[1] + 4, '#06102a', 11, 'center', 800); dot(g, B[0], B[1], 8, ROSE); txt(g, '2', B[0], B[1] + 4, '#06102a', 11, 'center', 800);
          txt(g, 'Deux trajets possibles,', 300, 290, INK, 13, 'left', 600); txt(g, 'tous deux de 6 demi-tons :', 300, 310, INK, 13, 'left', 600); txt(g, '↻ en montant', 300, 340, BLUE, 13, 'left', 700); txt(g, '↺ en descendant', 300, 360, ROSE, 13, 'left', 700);
        } else { var P = pt(shown); dot(g, P[0], P[1], 9, GOLD); txt(g, 'monte…', CX, CY + 4, GOLD, 12, 'center', 700); txt(g, 'La note tourne sans jamais sortir', 300, 300, INK, 13, 'left', 600); txt(g, 'de la plage grave-aigu : montée sans fin.', 300, 320, INK, 13, 'left', 600); }
        if (phase) pill(g, phase === 1 ? 'note 1' : 'note 2', 470, 250, phase === 1 ? BLUE : ROSE, 14, 'center', 700);
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        var tot = votes[0] + votes[1]; card(g, X, 14, w, 116, GOLD); txt(g, 'Votes de la classe', X + 16, 36, MUT, 13, 'left', 500);
        [['↑ monte', votes[0], MINT], ['↓ descend', votes[1], ROSE]].forEach(function (vv, i) { var y = 54 + i * 34; txt(g, vv[0], X + 16, y + 16, vv[2], 14, 'left', 700); g.fillStyle = 'rgba(255,255,255,.08)'; panel(g, X + 100, y + 4, 190, 16, 8); g.fill(); if (tot) { g.fillStyle = vv[2]; panel(g, X + 100, y + 4, Math.max(8, 190 * vv[1] / tot), 16, 8); g.fill(); } txt(g, String(vv[1]), X + 296, y + 17, INK, 13, 'right', 700); });
        card(g, X, 142, w, 104, BLUE); txt(g, 'Le paradoxe du triton (Deutsch, 1986)', X + 16, 166, BLUE, 13, 'left', 800); txt(g, 'les deux notes sont diamétralement opposées', X + 16, 188, INK, 12, 'left', 500); txt(g, 'sur le cercle : rien n’impose « monte » ou', X + 16, 206, INK, 12, 'left', 500); txt(g, '« descend ». Chacun tranche… à sa façon.', X + 16, 224, INK, 12, 'left', 500);
        card(g, X, 258, w, 90, VIOL); txt(g, 'Selon Deutsch, la réponse dépend de', X + 16, 282, VIOL, 13, 'left', 800); txt(g, 'l’auditeur : langue ou dialecte d’origine', X + 16, 304, INK, 12, 'left', 500); txt(g, '(Californie / sud de l’Angleterre : inverse).', X + 16, 322, INK, 12, 'left', 500);
        card(g, X, 360, w, 66, MINT); txt(g, 'La perception musicale n’est pas', X + 16, 384, INK, 13, 'left', 600); txt(g, 'qu’une affaire de physique du signal.', X + 16, 404, INK, 13, 'left', 500);
      }
    };
  });

  /* ====================================================== Corde de Melde : résonance (simulation de l'équation des ondes) */
  S.register('melde', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, mass = 120, fx = 30, LL = 1.2, MU = .5e-3, A = .003, QF = 40;
    var N = 100, DX = LL / N, DT = 1e-4, y = new Float64Array(N + 1), v = new Float64Array(N + 1), lo = new Float64Array(N + 1), hi = new Float64Array(N + 1);
    var slow = 30, paused = false, phase = 0, acc = 0, target = 0, dirty = true, SC = 1200, pulse = 0, curve = null, curveMass = -1;
    var ctrl = UI.row(root);
    var sm = UI.slider(ctrl, { label: 'masse suspendue', min: 20, max: 300, step: 1, value: mass, color: ROSE, w: 3.6, fmt: function (q) { return fr(q, 0) + ' g'; }, oninput: function (q) { mass = q; dirty = true; } });
    var sf = UI.slider(ctrl, { label: 'fréquence du vibreur', min: 8, max: 160, step: .1, value: fx, color: BLUE, w: 4.4, fmt: function (q) { return fr(q, 1) + ' Hz'; }, oninput: function (q) { fx = q; dirty = true; } });
    var ctrl2 = UI.row(root);
    UI.chips(ctrl2, [1, 2, 3, 4, 5].map(function (n) { return { id: n, label: 'mode ' + n }; }), { color: GOLD, onchange: function (id) { fx = +id * f1(); sf.set(fx); dirty = true; } });
    UI.chips(ctrl2, [{ id: 'real', label: 'Temps réel (flou)' }, { id: 10, label: 'Ralenti ×1/10' }, { id: 30, label: 'Ralenti ×1/30' }, { id: 100, label: 'Ralenti ×1/100' }], { value: '30', color: MINT, onchange: function (id) { slow = id === 'real' ? 1 : +id; } });
    var ctrl3 = UI.row(root);
    var bpa = UI.btn(ctrl3, '⏸ Pause', function () { paused = !paused; bpa.textContent = paused ? '⏯ Reprendre' : '⏸ Pause'; });
    UI.btn(ctrl3, '↺ Repartir de zéro (voir la mise en résonance)', function () { y.fill(0); v.fill(0); dirty = false; });
    UI.btn(ctrl3, '🎯 Défi', function () { var t0 = 1 + Math.floor(Math.random() * 4); target = t0 === lastN() ? t0 + 1 : t0; });
    var read = UI.readout(root);
    read.innerHTML = 'Le vibreur secoue le bout gauche de la corde ; l’autre bout est fixé. <b>Simulation de l’équation des ondes</b> : hors résonance la corde reste presque immobile ; aux <b>fréquences de résonance f = n·f<sub>1</sub></b> elle se met à osciller largement, avec n ventres.';
    function T() { return mass / 1000 * 9.81; }
    function cw() { return Math.sqrt(T() / MU); }
    function f1() { return cw() / (2 * LL); }
    function b0() { return TAU * f1() / QF; } // amortissement : même facteur de qualité Q₁ = 40 quelle que soit la masse
    function lastN() { return Math.round(fx / f1()); }
    // régime forcé : Y(x) = a sin(k(L−x)) / sin(kL), k = (ω² − i b ω)^{1/2} / c ; amplitude maximale sur la corde
    function csin(a, b) { return [Math.sin(a) * Math.cosh(b), Math.cos(a) * Math.sinh(b)]; }
    function maxRatio(f) {
      var w = TAU * f, c = cw(), re = w * w, im = -b0() * w, m = Math.hypot(re, im), kr = Math.sqrt((m + re) / 2) / c, ki = -Math.sqrt((m - re) / 2) / c;
      var d = csin(kr * LL, ki * LL), dd = Math.hypot(d[0], d[1]), best = 0, i;
      for (i = 0; i <= 60; i++) { var x = LL * i / 60, n = csin(kr * (LL - x), ki * (LL - x)); best = Math.max(best, Math.hypot(n[0], n[1])); }
      return best / dd;
    }
    function buildCurve() { curve = []; for (var f = 8; f <= 160; f += .5) curve.push(maxRatio(f)); curveMass = mass; }
    function steps(n, track) {
      var c2 = cw() * cw() / (DX * DX), bb = b0(), dw = TAU * fx * DT, i, k;
      for (k = 0; k < n; k++) {
        phase += dw; y[0] = A * Math.cos(phase); v[0] = -A * TAU * fx * Math.sin(phase);
        for (i = 1; i < N; i++) v[i] += DT * (c2 * (y[i + 1] - 2 * y[i] + y[i - 1]) - bb * v[i]);
        for (i = 1; i < N; i++) y[i] += DT * v[i];
        y[N] = 0; v[N] = 0;
        if (track && k % 20 === 19) for (i = 0; i <= N; i++) { if (y[i] < lo[i]) lo[i] = y[i]; if (y[i] > hi[i]) hi[i] = y[i]; }
      }
    }
    var X0 = 96, LP = 380, CY = 128, ampSm = A, onSm = 0;
    return {
      frame: function (t, dt) {
        if (!st.fit()) return;
        var i;
        if (curveMass !== mass) buildCurve();
        if (dirty) { steps(Math.min(90000, Math.round(11 / b0() / DT)), false); dirty = false; } // régime établi immédiat après un réglage
        var simdt = paused ? 0 : (slow === 1 ? dt : dt / slow);
        for (i = 0; i <= N; i++) { lo[i] = y[i]; hi[i] = y[i]; }
        acc += simdt; var ns = Math.min(4000, Math.floor(acc / DT)); acc -= ns * DT; if (ns > 0) steps(ns, true);
        var mx = 0; for (i = 1; i < N; i++) mx = Math.max(mx, slow === 1 ? Math.max(Math.abs(lo[i]), Math.abs(hi[i])) : Math.abs(y[i]));
        ampSm += (Math.max(mx, 1e-5) - ampSm) * Math.min(1, dt * 4);
        var strength = maxRatio(fx), on = strength > 12 && lastN() >= 1 && Math.abs(fx / f1() - lastN()) < .06, nn = lastN();
        onSm += ((on ? 1 : 0) - onSm) * Math.min(1, dt * 6); pulse += dt;
        g.clearRect(0, 0, W, Hh);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        if (onSm > .02) { var hg = g.createRadialGradient(X0 + LP / 2, CY, 20, X0 + LP / 2, CY, 260); hg.addColorStop(0, 'rgba(56,240,196,' + (.22 * onSm) + ')'); hg.addColorStop(1, 'rgba(56,240,196,0)'); g.fillStyle = hg; g.fillRect(0, 0, 560, 262); }
        var F1 = f1(), sy = function (q) { return CY - 88 * Math.tanh(q * SC / 88); }, y0 = sy(y[0]) - CY;
        // vibreur : le bloc, la tige et le premier point de la corde bougent ensemble
        g.fillStyle = '#5b6490'; panel(g, X0 - 78, CY + y0 - 30, 54, 60, 8); g.fill(); g.fillStyle = '#7e89bd'; panel(g, X0 - 70, CY + y0 - 22, 38, 44, 5); g.fill();
        line(g, X0 - 24, CY + y0, X0, CY + y0, '#c9d1f5', 4); dot(g, X0, CY + y0, 4.5, '#fff');
        txt(g, 'vibreur', X0 - 51, CY + 66, MUT, 11, 'center', 600);
        // corde : trait net (ralenti) ou enveloppe floue (temps réel) ; lumineuse et épaisse à la résonance
        var col = onSm > .5 ? '#c8fff0' : '#fff', lw = 2.2 + 2.6 * onSm;
        g.save(); if (onSm > .02) { g.shadowColor = MINT; g.shadowBlur = 22 * onSm; }
        if (slow === 1) {
          g.beginPath(); for (i = 0; i <= N; i++) { var xx = X0 + i * LP / N; if (i) g.lineTo(xx, sy(hi[i])); else g.moveTo(xx, sy(hi[i])); } for (i = N; i >= 0; i--) g.lineTo(X0 + i * LP / N, sy(lo[i])); g.closePath(); g.fillStyle = onSm > .3 ? 'rgba(120,255,225,' + (.18 + .22 * onSm) + ')' : 'rgba(255,255,255,.22)'; g.fill();
          g.lineWidth = lw; g.strokeStyle = col; [hi, lo].forEach(function (arr) { g.beginPath(); for (var q = 0; q <= N; q++) { var x2 = X0 + q * LP / N; if (q) g.lineTo(x2, sy(arr[q])); else g.moveTo(x2, sy(arr[q])); } g.stroke(); });
        } else {
          g.beginPath(); g.lineWidth = lw; g.strokeStyle = col; g.lineJoin = 'round'; g.lineCap = 'round';
          for (i = 0; i <= N; i++) { var x3 = X0 + i * LP / N; if (i) g.lineTo(x3, sy(y[i])); else g.moveTo(x3, sy(y[i])); } g.stroke();
        }
        g.restore();
        line(g, X0, CY, X0 + LP, CY, 'rgba(255,255,255,.12)', 1, [3, 5]);
        // nœuds (à la résonance)
        if (onSm > .3) for (var k2 = 1; k2 < nn; k2++) { var xn = X0 + LP * k2 / nn, rp = 6 + 3 * Math.sin(pulse * 5); g.strokeStyle = 'rgba(255,111,181,' + onSm + ')'; g.lineWidth = 2; g.beginPath(); g.arc(xn, CY, rp, 0, TAU); g.stroke(); }
        if (onSm > .3) pill(g, 'RÉSONANCE · mode ' + nn + ' · ' + nn + ' ventre' + (nn > 1 ? 's' : ''), X0 + LP / 2, 26, MINT, 15, 'center', 800); else txt(g, 'hors résonance : la corde reste (presque) immobile', X0 + LP / 2, 26, 'rgba(169,178,214,.8)', 13, 'center', 600);
        // poulie et masse
        var yp = CY; g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 3; g.beginPath(); g.arc(X0 + LP + 14, yp + 12, 13, 0, TAU); g.stroke(); line(g, X0 + LP, yp, X0 + LP + 14, yp - 1, '#fff', 3);
        line(g, X0 + LP + 27, yp + 12, X0 + LP + 27, yp + 40 + mass / 12, '#fff', 2); g.fillStyle = ROSE; panel(g, X0 + LP + 11, yp + 40 + mass / 12, 32, 12 + mass / 14, 4); g.fill(); txt(g, fr(mass, 0) + ' g', X0 + LP + 27, yp + 80 + mass / 12 + mass / 14, ROSE, 12, 'center', 700);
        // courbe de résonance (théorique, même amortissement que la simulation)
        var RX0 = 40, RX1 = 530, RY = 396, RH = 100, FM = 160, rx = function (f) { return RX0 + f / FM * (RX1 - RX0); };
        txt(g, 'Amplitude maximale de la corde / amplitude du vibreur, selon la fréquence', 285, 270, MUT, 12, 'center', 600);
        line(g, RX0, RY, RX1, RY, 'rgba(255,255,255,.4)', 1.4);
        g.beginPath(); g.lineWidth = 1.8; g.strokeStyle = GOLD; curve.forEach(function (q, k) { var xx = rx(8 + k * .5), yy = RY - Math.min(1, q / 30) * RH; if (k) g.lineTo(xx, yy); else g.moveTo(xx, yy); }); g.stroke();
        for (var n = 1; n * F1 <= FM; n++) { line(g, rx(n * F1), RY, rx(n * F1), RY + 6, MINT, 2); txt(g, n + 'f_1', rx(n * F1), RY + 18, MINT, 11, 'center', 700); }
        line(g, rx(fx), RY - RH - 4, rx(fx), RY, ROSE, 1.6, [4, 4]); dot(g, rx(fx), RY, 5, ROSE);
        // cartes
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        card(g, X, 14, w, 100, on ? MINT : BLUE); txt(g, 'Fréquence du vibreur', X + 16, 38, MUT, 13, 'left', 500); txt(g, fr(fx, 1) + ' Hz', X + 16, 72, on ? MINT : BLUE, 26, 'left', 800);
        txt(g, on ? 'RÉSONANCE : mode ' + nn + ' (' + nn + ' ventre' + (nn > 1 ? 's' : '') + ')' : 'f / f_1 = ' + fr(fx / F1, 2) + ' : pas de résonance', X + 16, 98, on ? MINT : MUT, 13, 'left', 800);
        card(g, X, 126, w, 88, GOLD); txt(g, 'Fréquence propre de la corde', X + 16, 150, MUT, 12, 'left', 500); txt(g, 'f_1 = ' + fr(F1, 1) + ' Hz', X + 16, 178, GOLD, 22, 'left', 800); txt(g, 'v = √(T/μ) = ' + fr(cw(), 1) + ' m/s · L = 1,2 m', X + 16, 202, INK, 12, 'left', 500);
        card(g, X, 226, w, 100, on ? MINT : MUT);
        txt(g, 'Amplitude max : ' + fr(ampSm * 100, 1) + ' cm', X + 16, 250, on ? MINT : INK, 15, 'left', 800); g.fillStyle = 'rgba(255,255,255,.1)'; panel(g, X + 16, 260, w - 36, 12, 6); g.fill(); g.fillStyle = on ? MINT : '#8890b8'; panel(g, X + 16, 260, Math.max(6, (w - 36) * Math.min(1, ampSm / .08)), 12, 6); g.fill();
        txt(g, 'vibreur : ' + fr(A * 1000, 0) + ' mm (jauge : 8 cm)', X + 16, 292, MUT, 11, 'left', 500);
        txt(g, slow === 1 ? 'Temps réel : ' + fr(fx, 0) + ' oscillations/s, trop rapide pour l’œil' : 'Ralenti ×1/' + slow + ' : ' + fr(fx / slow, 2) + ' oscillation' + (fx / slow >= 2 ? 's' : '') + '/s vue' + (fx / slow >= 2 ? 's' : ''), X + 16, 314, INK, 11, 'left', 600);
        if (target) { var ok = on && nn === target; card(g, X, 338, w, 88, ok ? MINT : VIOL); txt(g, ok ? 'Bravo !' : 'Défi', X + 16, 364, ok ? MINT : VIOL, 16, 'left', 800); txt(g, ok ? target + ' ventres obtenus.' : 'Obtenez ' + target + ' ventre' + (target > 1 ? 's' : '') + ' sur la corde.', X + 16, 388, INK, 13, 'left', 600); if (!ok) txt(g, 'Réglez la fréquence ou la masse.', X + 16, 408, MUT, 12, 'left', 500); }
        else { card(g, X, 338, w, 88, VIOL); txt(g, 'Comme une balançoire : on excite', X + 16, 362, VIOL, 13, 'left', 800); txt(g, 'à la bonne fréquence pour que l’amplitude', X + 16, 384, INK, 12, 'left', 500); txt(g, 'croisse (voir les ponts, les verres…).', X + 16, 402, INK, 12, 'left', 500); }
      }
    };
  });

  /* ====================================================== Le fondamental absent */
  S.register('fondamental-absent', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, F = 200, NH = 10, on = [1, 1, 1, 1, 1, 1, 1, 1, 0, 0], v = null, timers = [], label = '', playing = false, pureOn = false;
    var ctrl = UI.row(root);
    var chips = UI.chips(ctrl, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return { id: n, label: n === 1 ? 'f₁' : n + 'f₁' }; }), { multi: true, value: ['1', '2', '3', '4', '5', '6', '7', '8'], color: GOLD, onchange: function (id, sel) { setFrom(sel); } });
    var sf = UI.slider(ctrl, { label: 'f₁', min: 100, max: 400, step: 1, value: F, color: BLUE, w: 3.4, fmt: function (q) { return fr(q, 0) + ' Hz'; }, oninput: function (q) { F = q; sync(); } });
    var ctrl2 = UI.row(root);
    var bsnd = UI.btn(ctrl2, '♪ Écouter', function () { if (playing && !pureOn) stopAll(); else { stopAll(); start(); } });
    UI.btn(ctrl2, '⇄ Pur f₁ / sans f₁', function () { compare(); });
    UI.btn(ctrl2, '✂ Retirer un à un', function () { strip(); });
    UI.btn(ctrl2, 'Complet', function () { setList([1, 2, 3, 4, 5, 6, 7, 8]); });
    UI.btn(ctrl2, 'Sans f₁', function () { setList([2, 3, 4, 5, 6, 7, 8]); });
    UI.btn(ctrl2, '4, 5, 6', function () { setList([4, 5, 6]); });
    UI.btn(ctrl2, '3, 5, 7', function () { setList([3, 5, 7]); });
var read = UI.readout(root);
    read.innerHTML = 'Sans le <b>fondamental</b>, on entend… <b>la même hauteur</b> : le signal reste <b>périodique de période T = 1/f<sub>1</sub></b>.';
    function list() { var a = []; for (var n = 1; n <= NH; n++) if (on[n - 1]) a.push(n); return a; }
    function parts(arr) { return arr.map(function (n) { return [F * n, .2 * Math.pow(.92, n - 1)]; }); }
    function sync() { if (v && playing && !pureOn) v.set(parts(list())); }
    function setFrom(sel) { for (var n = 1; n <= NH; n++) on[n - 1] = sel.indexOf(String(n)) >= 0 ? 1 : 0; sync(); }
    function setList(arr) { for (var n = 1; n <= NH; n++) { on[n - 1] = arr.indexOf(n) >= 0 ? 1 : 0; chips.set(String(n), !!on[n - 1]); } sync(); }
    function ensure() { if (!v) v = Au.voice(); return v; }
    function start() { if (!ensure()) return; pureOn = false; v.set(parts(list())); v.on(); playing = true; label = ''; bsnd.textContent = '■ Arrêter'; bsnd.classList.add('on'); }
    function stopAll() { timers.forEach(clearTimeout); timers = []; if (v) v.off(); playing = false; pureOn = false; label = ''; bsnd.textContent = '♪ Écouter'; bsnd.classList.remove('on'); }
    function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
    function compare() {
      stopAll(); if (!ensure()) return; var miss = list().filter(function (n) { return n > 1; }); if (!miss.length) miss = [2, 3, 4, 5, 6, 7, 8];
      [0, 2600].forEach(function (t0) {
        later(t0, function () { pureOn = true; playing = true; label = 'son pur à f₁'; v.set([[F, .32]]); v.on(); });
        later(t0 + 1100, function () { v.off(); });
        later(t0 + 1300, function () { pureOn = false; label = 'sans le fondamental'; v.set(parts(miss)); v.on(); });
        later(t0 + 2400, function () { v.off(); });
      });
      later(5100, function () { playing = false; label = ''; });
    }
    function strip() {
      stopAll(); setList([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); start(); label = 'tous les harmoniques';
      for (var k = 1; k <= 6; k++) (function (k) { later(1400 * k, function () { var arr = []; for (var n = k + 1; n <= NH; n++) arr.push(n); setList(arr); label = 'on retire ' + (k === 1 ? 'le fondamental' : 'l’harmonique ' + k); }); })(k);
      later(1400 * 7 + 600, function () { stopAll(); });
    }
    var X0 = 30, X1 = 540, FMAX = 11, BY = 392, BH = 120, bx = function (r) { return X0 + 18 + r / FMAX * (X1 - X0 - 30); };
    return {
      hide: function () { stopAll(); },
      frame: function (t, dt) {
        if (!st.fit()) return; g.clearRect(0, 0, W, Hh); var n, x, arr = pureOn ? [1] : list();
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        // signal temporel : il reste périodique de période T = 1/f₁
        var YM = 104, AM = 62, win = 3.2 / F, tot = 0; arr.forEach(function (m) { tot += Math.pow(.92, m - 1); });
        txt(g, 'Signal (3 périodes de f_1)', 280, 22, MUT, 13, 'center', 600);
        for (var k = 0; k <= 3; k++) line(g, X0 + k / F / win * (X1 - X0), YM - 76, X0 + k / F / win * (X1 - X0), YM + 76, 'rgba(255,209,102,.45)', 1, [4, 5]);
        g.beginPath(); g.lineWidth = 2.4; g.strokeStyle = '#fff';
        for (x = 0; x <= X1 - X0; x += 2) { var tt = x / (X1 - X0) * win, yv = 0; arr.forEach(function (m) { yv += Math.pow(.92, m - 1) * Math.sin(TAU * F * m * tt + m * .7); }); yv /= Math.max(1, tot * .62); if (x) g.lineTo(X0 + x, YM - yv * AM); else g.moveTo(X0 + x, YM - yv * AM); } g.stroke();
        line(g, X0, YM + 84, X0 + 1 / F / win * (X1 - X0), YM + 84, GOLD, 2); txt(g, 'T = 1/f_1 = ' + fr(1000 / F, 2) + ' ms', X0 + .5 / F / win * (X1 - X0), YM + 102, GOLD, 13, 'center', 700, 'rgba(4,6,20,.9)');
        // spectre
        txt(g, 'Spectre (cliquez les harmoniques au-dessous pour les ajouter ou les retirer)', 280, 236, MUT, 12, 'center', 600);
        line(g, X0, BY, X1, BY, 'rgba(255,255,255,.4)', 1.4);
        for (n = 1; n <= NH; n++) {
          var xx = bx(n), pres = arr.indexOf(n) >= 0, h = BH * Math.pow(.92, n - 1), c = 'hsl(' + (200 + n * 26) + ',90%,66%)';
          if (pres) { g.save(); g.shadowColor = c; g.shadowBlur = 10; g.fillStyle = c; g.fillRect(xx - 9, BY - h, 18, h); g.restore(); }
          else { g.save(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.setLineDash([3, 4]); g.strokeRect(xx - 9, BY - h, 18, h); g.restore(); }
          txt(g, n === 1 ? 'f_1' : n + 'f_1', xx, BY + 16, pres ? INK : 'rgba(169,178,214,.5)', 11, 'center', 700); txt(g, fr(F * n, 0), xx, BY + 30, MUT, 9, 'center', 500);
        }
        if (arr.indexOf(1) < 0 && arr.length) { var x1 = bx(1); pill(g, 'hauteur perçue ici… sans rien dans le spectre !', x1 - 12, BY - BH - 16, ROSE, 12, 'left', 700); dot(g, x1, BY - 4, 5, ROSE); }
        // espacement entre pics
        if (arr.length >= 2 && !pureOn) { var a0 = bx(arr[arr.length - 2]), a1 = bx(arr[arr.length - 1]), yy = BY - BH * Math.pow(.92, arr[arr.length - 1] - 1) - 14; line(g, a0, yy, a1, yy, MINT, 2); txt(g, 'espacement f_1', (a0 + a1) / 2, yy - 6, MINT, 11, 'center', 700, 'rgba(4,6,20,.9)'); }
        if (label) pill(g, '♪ ' + label, 280, 54, GOLD, 13, 'center', 700);
        // cartes
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        var miss = arr.indexOf(1) < 0;
        card(g, X, 14, w, 100, miss ? ROSE : BLUE); txt(g, 'Hauteur perçue', X + 16, 38, MUT, 13, 'left', 500); txt(g, '≈ ' + fr(F, 0) + ' Hz (' + noteName(F).name + ')', X + 16, 72, miss ? ROSE : BLUE, 24, 'left', 800);
        txt(g, miss ? 'alors qu’aucune sinusoïde n’est à ' + fr(F, 0) + ' Hz !' : 'le fondamental est présent', X + 16, 98, INK, 12, 'left', 600);
        card(g, X, 126, w, 104, GOLD); txt(g, 'Pourquoi ?', X + 16, 150, GOLD, 15, 'left', 800);
        txt(g, 'Les harmoniques restants sont tous', X + 16, 174, INK, 12, 'left', 500); txt(g, 'multiples de f_1 : le signal se répète', X + 16, 192, INK, 12, 'left', 500); txt(g, 'toujours toutes les T = 1/f_1.', X + 16, 210, INK, 12, 'left', 500);
        card(g, X, 242, w, 88, MINT); txt(g, 'L’oreille mesure la période,', X + 16, 266, MINT, 14, 'left', 800); txt(g, 'pas seulement le premier pic : le cerveau', X + 16, 288, INK, 12, 'left', 500); txt(g, '« reconstruit » le fondamental manquant.', X + 16, 306, INK, 12, 'left', 500);
        card(g, X, 342, w, 84, VIOL); txt(g, 'Au quotidien', X + 16, 366, VIOL, 14, 'left', 800); txt(g, 'téléphone (rien sous ≈ 300 Hz), petits', X + 16, 388, INK, 12, 'left', 500); txt(g, 'haut-parleurs : on reconnaît la voix grave.', X + 16, 406, INK, 12, 'left', 500);
      }
    };
  });

  /* ====================================================== Gammes du monde : écouter, comparer, deviner */
  var SCALES = [
    { id: 'majeure', n: 'Majeure (tempérée)', o: 'Europe, depuis le XVIIIᵉ s.', c: [0, 200, 400, 500, 700, 900, 1100], d: '7 notes : 5 tons et 2 demi-tons, tous égaux (piano).' },
    { id: 'pytha', n: 'Majeure de Pythagore', o: 'Grèce antique, Moyen Âge', c: [0, 204, 408, 498, 702, 906, 1110], d: 'Construite par quintes pures (3/2) : tierces un peu « hautes ».' },
    { id: 'penta', n: 'Pentatonique', o: 'Chine, Écosse, Afrique de l’Ouest, Andes…', c: [0, 200, 400, 700, 900], d: '5 notes, sans demi-ton : les touches noires du piano.' },
    { id: 'slendro', n: 'Slendro', o: 'Gamelan de Java et Bali', c: [0, 240, 480, 720, 960], d: '5 notes presque équidistantes (≈ 240 cents) : aucune ne tombe sur le piano. Chaque gamelan a son propre accord.' },
    { id: 'pelog', n: 'Pelog', o: 'Gamelan de Java et Bali', c: [0, 120, 270, 540, 670, 785, 950], d: '7 notes d’intervalles très inégaux (valeurs typiques, variables d’un gamelan à l’autre).' },
    { id: 'rast', n: 'Maqâm Rast', o: 'Musiques arabe et turque', c: [0, 200, 350, 500, 700, 900, 1050], d: 'Tierce et septième « neutres » : des quarts de ton, entre les touches du piano.' },
    { id: 'hijaz', n: 'Maqâm Hijaz', o: 'Musiques arabe, turque, klezmer, flamenco', c: [0, 100, 400, 500, 700, 800, 1000], d: 'Seconde augmentée (300 cents) entre la 2ᵉ et la 3ᵉ note : couleur « orientale ».' },
    { id: 'tons', n: 'Gamme par tons', o: 'Debussy, début du XXᵉ s.', c: [0, 200, 400, 600, 800, 1000], d: '6 notes séparées par des tons égaux : pas de quinte, sonorité flottante.' },
    { id: 'blues', n: 'Gamme blues', o: 'États-Unis, XXᵉ s.', c: [0, 300, 500, 600, 700, 1000], d: 'Pentatonique mineure plus la « blue note » (quarte augmentée).' }
  ];
  S.register('gammes', function (root) {
    var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, cur = SCALES[0], quiz = null, hidden = false, timers = [], flash = {}, BASE = 261.63, tt = 0, vote = {};
    var ctrl = UI.row(root);
    var chips = UI.chips(ctrl, SCALES.map(function (q) { return { id: q.id, label: q.n.replace(' (tempérée)', '') }; }), { value: 'majeure', color: GOLD, onchange: function (id) { stopAll(); quiz = null; hidden = false; cur = SCALES.filter(function (q) { return q.id === id; })[0]; } });
    var ctrl2 = UI.row(root);
    UI.btn(ctrl2, '▶ Monter et descendre', function () { playScale(); });
    UI.btn(ctrl2, '♫ Improviser', function () { improvise(); });
    UI.btn(ctrl2, '■ Stop', function () { stopAll(); });
    UI.btn(ctrl2, '🎲 Gamme mystère', function () { stopAll(); var pool = SCALES.filter(function (q) { return q !== cur; }); cur = pool[Math.floor(Math.random() * pool.length)]; quiz = cur; hidden = true; vote = {}; setTimeout(playScale, 200); });
    UI.btn(ctrl2, '👁 Révéler', function () { hidden = false; if (quiz) chips.set(quiz.id); });
    var read = UI.readout(root);
    read.innerHTML = 'Chaque culture découpe l’octave à sa façon : <b>cliquez sur les notes</b>, comparez au piano, devinez la <b>gamme mystère</b> !';
    function fq(c) { return BASE * Math.pow(2, c / 1200); }
    function play(c, at, k) { timers.push(setTimeout(function () { Au.note(fq(c), [1, .45, .25, .12, .06, .03], 1.1, 'pluck'); flash[k] = 1; }, at * 1000)); }
    function stopAll() { timers.forEach(clearTimeout); timers = []; }
    function playScale() { stopAll(); var cs = cur.c.concat([1200]), i, t = 0; for (i = 0; i < cs.length; i++) play(cs[i], t += .34, i % cur.c.length); for (i = cs.length - 2; i >= 0; i--) play(cs[i], t += .34, i); }
    function improvise() {
      stopAll(); var n = cur.c.length, idx = 0, t = 0, oct = 0, i, rh = [.3, .3, .6, .3, .3, .3, .3, .9];
      for (i = 0; i < 24; i++) { var stp = [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)]; idx += stp; if (idx < 0) { idx += n; oct--; } if (idx >= n) { idx -= n; oct++; } if (oct < -1) oct = -1; if (oct > 1) oct = 1; if (i === 23) { idx = 0; oct = 0; } play(cur.c[idx] + 1200 * oct, t, idx); t += rh[i % rh.length]; }
    }
    var CX = 280, CY = 178, R = 124;
    function ang(c) { return -Math.PI / 2 + TAU * c / 1200; }
    S.pointer(st, { down: function (x, y) { if (hidden) return; cur.c.forEach(function (c, k) { var a = ang(c); if (Math.hypot(x - (CX + R * Math.cos(a)), y - (CY + R * Math.sin(a))) < 18) { stopAll(); play(c, 0, k); } }); } });
    var TET = ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
    return {
      hide: function () { stopAll(); },
      frame: function (t, dt) {
        if (!st.fit()) return; tt += dt; g.clearRect(0, 0, W, Hh); var k;
        for (k in flash) flash[k] = Math.max(0, flash[k] - dt * 2.2);
        g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
        // cercle : 12 demi-tons du piano
        g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1.5; g.beginPath(); g.arc(CX, CY, R, 0, TAU); g.stroke();
        for (k = 0; k < 12; k++) { var a = ang(k * 100); line(g, CX + (R - 8) * Math.cos(a), CY + (R - 8) * Math.sin(a), CX + (R + 8) * Math.cos(a), CY + (R + 8) * Math.sin(a), 'rgba(255,255,255,.35)', 1.4); txt(g, TET[k], CX + (R + 26) * Math.cos(a), CY + (R + 26) * Math.sin(a) + 4, MUT, 11, 'center', 600); }
        txt(g, 'octave = un tour', CX, CY + 4, MUT, 12, 'center', 600);
        if (hidden) { txt(g, '?', CX, CY - 22, GOLD, 52, 'center', 800); }
        else {
          g.beginPath(); cur.c.forEach(function (c, i) { var a2 = ang(c), x = CX + R * Math.cos(a2), y = CY + R * Math.sin(a2); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); g.fillStyle = 'rgba(255,209,102,.1)'; g.fill(); g.strokeStyle = 'rgba(255,209,102,.6)'; g.lineWidth = 1.6; g.stroke();
          cur.c.forEach(function (c, i) { var a3 = ang(c), x = CX + R * Math.cos(a3), y = CY + R * Math.sin(a3), off = Math.abs(c - 100 * Math.round(c / 100)) > 15, fl = flash[i] || 0; dot(g, x, y, 11 + 7 * fl, off ? ROSE : GOLD); txt(g, String(i + 1), x, y + 4, '#06102a', 12, 'center', 800); });
        }
        // règle des cents
        var X0 = 30, X1 = 540, RY = 396, cx = function (c) { return X0 + c / 1200 * (X1 - X0); };
        txt(g, 'Position des notes dans l’octave (en cents ; 100 cents = 1 demi-ton du piano)', 285, 366, MUT, 11, 'center', 600);
        line(g, X0, RY, X1, RY, 'rgba(255,255,255,.4)', 1.4);
        for (k = 0; k <= 12; k++) { line(g, cx(k * 100), RY - 7, cx(k * 100), RY + 7, 'rgba(255,255,255,.45)', 1.2); if (k % 2 === 0) txt(g, String(k * 100), cx(k * 100), RY + 20, MUT, 9, 'center', 500); }
        if (!hidden) cur.c.forEach(function (c, i) { var off = Math.abs(c - 100 * Math.round(c / 100)) > 15; dot(g, cx(c), RY, 6 + 4 * (flash[i] || 0), off ? ROSE : GOLD); });
        // cartes
        var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
        if (hidden) {
          card(g, X, 14, w, 112, GOLD); txt(g, 'Gamme mystère', X + 16, 40, GOLD, 20, 'left', 800); txt(g, 'Écoutez, puis votez : laquelle est-ce ?', X + 16, 68, INK, 13, 'left', 600); txt(g, cur.c.length + ' notes par octave', X + 16, 92, MUT, 13, 'left', 600); txt(g, '(indice gratuit)', X + 16, 112, MUT, 11, 'left', 500);
          card(g, X, 138, w, 288, VIOL); txt(g, 'Pistes d’écoute', X + 16, 162, VIOL, 14, 'left', 800);
          ['Combien de notes avant l’octave ?', 'Y a-t-il des demi-tons (notes très proches) ?', 'Des intervalles plus petits que le demi-ton ?', 'Des intervalles réguliers ou très inégaux ?', 'Une « couleur » connue (Asie, Orient, blues) ?'].forEach(function (l, i) { txt(g, '• ' + l, X + 16, 192 + i * 26, INK, 12, 'left', 500); });
          txt(g, 'Puis « Révéler ».', X + 16, 330, MUT, 12, 'left', 600);
        } else {
          card(g, X, 14, w, 104, GOLD); txt(g, cur.n, X + 16, 40, GOLD, 19, 'left', 800); txt(g, cur.o, X + 16, 64, MUT, 12, 'left', 600);
          txt(g, cur.c.length + ' notes par octave', X + 16, 92, INK, 14, 'left', 700); if (quiz) txt(g, '← c’était la gamme mystère', X + 16, 110, MINT, 11, 'left', 700);
          card(g, X, 130, w, 104, BLUE); txt(g, 'Écarts entre notes successives (cents)', X + 16, 152, BLUE, 12, 'left', 700);
          var cs = cur.c.concat([1200]), bx = X + 16, bw = w - 36;
          for (k = 0; k < cur.c.length; k++) { var st0 = cs[k + 1] - cs[k], x0 = bx + cs[k] / 1200 * bw, ww = st0 / 1200 * bw; g.fillStyle = 'hsl(' + (40 + st0 * .5) + ',85%,62%)'; panel(g, x0 + 1, 164, ww - 2, 26, 5); g.fill(); if (ww > 26) txt(g, String(st0), x0 + ww / 2, 182, '#06102a', 11, 'center', 800); }
          txt(g, '1 demi-ton = 100 · 1 ton = 200', X + 16, 214, MUT, 11, 'left', 500);
          var off = cur.c.filter(function (c) { return Math.abs(c - 100 * Math.round(c / 100)) > 15; }).length;
          txt(g, off ? off + ' note' + (off > 1 ? 's' : '') + ' hors du clavier du piano (●)' : 'toutes les notes sont (presque) sur le piano', X + 16, 228, off ? ROSE : MINT, 11, 'left', 700);
          card(g, X, 246, w, 180, VIOL); txt(g, 'À écouter', X + 16, 270, VIOL, 14, 'left', 800);
          var words = cur.d.split(' '), line_ = '', yy = 294; words.forEach(function (wd) { var test = line_ ? line_ + ' ' + wd : wd; if (tw(g, test, 13, 500) > w - 36) { txt(g, line_, X + 16, yy, INK, 13, 'left', 500); line_ = wd; yy += 20; } else line_ = test; }); txt(g, line_, X + 16, yy, INK, 13, 'left', 500);
          txt(g, 'Point commun : presque toutes gardent l’octave.', X + 16, 410, MUT, 11, 'left', 600);
        }
      }
    };
  });

  /* ====================================================== Analyse du son : spectre et signal temporel (instruments, micro) */
  var SAMPLES = { flute: ['Flûte', '/flute-G5.wav'], trompette: ['Trompette', '/trumpet-G5.wav'], violon: ['Violon', '/violin-G5.wav'], piano: ['Piano', '/piano-G5.wav'] };
  var bufCache = {};
  function loadSample(key, cb) {
    var ctx = Au.init(); if (!ctx) return; if (bufCache[key]) { cb(bufCache[key]); return; }
    fetch(SAMPLES[key][1]).then(function (r) { return r.arrayBuffer(); }).then(function (ab) { return new Promise(function (res, rej) { ctx.decodeAudioData(ab, res, rej); }); }).then(function (b) { bufCache[key] = b; cb(b); });
  }
  function yin(x, sr) { // estimation de la fréquence fondamentale (méthode de type YIN)
    var N = 2048, tmin = Math.floor(sr / 1500), tmax = Math.min(1200, Math.floor(sr / 70)), d = new Float32Array(tmax + 1), tau, i, sum = 0, e = 0;
    for (i = 0; i < N; i++) e += x[i] * x[i]; if (e / N < 1e-6) return 0;
    d[0] = 1; var cm = 0;
    for (tau = 1; tau <= tmax; tau++) { var s = 0; for (i = 0; i < N; i++) { var df = x[i] - x[i + tau]; s += df * df; } cm += s; d[tau] = s * tau / cm; }
    for (tau = tmin; tau < tmax; tau++) { if (d[tau] < .12) { while (tau + 1 < tmax && d[tau + 1] < d[tau]) tau++; var a = d[tau - 1], b = d[tau], c = d[tau + 1], sh = (a - c) / (2 * (a - 2 * b + c) || 1); return sr / (tau + sh); } }
    return 0;
  }
  function analyseur(kind) {
    return function (root) {
      var W = 900, Hh = 440, st = S.stage(root, W, Hh), g = st.g, an = null, src = null, mic = null, key = 'flute', playing = false, freeze = false, ghost = null, showGhost = false, f0 = 0, f0s = 0, dbMax = -30, tick = 0, status = '', last = null;
      var ctrl = UI.row(root), bplay;
      if (kind === 'instr') {
        UI.chips(ctrl, [{ id: 'pur', label: 'Son pur' }, { id: 'flute', label: 'Flûte' }, { id: 'trompette', label: 'Trompette' }, { id: 'violon', label: 'Violon' }, { id: 'piano', label: 'Piano' }], { value: 'flute', color: GOLD, onchange: function (id) { if (last) ghost = last.slice(); key = id; if (playing) { stop(); start(); } } });
        bplay = UI.btn(ctrl, '▶ Jouer (même note : sol)', function () { if (playing) stop(); else start(); });
        UI.btn(ctrl, '⇄ Comparer au précédent', function (e, b) { showGhost = !showGhost; b.classList.toggle('on', showGhost); });
      } else {
        bplay = UI.btn(ctrl, '🎙 Activer le micro', function () { if (playing) stop(); else start(); });
        UI.btn(ctrl, '⏸ Figer', function (e, b) { freeze = !freeze; b.classList.toggle('on', freeze); b.textContent = freeze ? '▶ Reprendre' : '⏸ Figer'; });
      }
      var read = UI.readout(root);
      read.innerHTML = kind === 'instr' ? '<b>Même note</b> : le premier pic (<b>fondamental</b>) est à la même fréquence, donc même <b>hauteur</b>. Les autres pics (<b>harmoniques</b>) diffèrent en nombre et en amplitude : c’est le <b>timbre</b>.' : 'Chantez, sifflez, jouez d’un instrument… Un son <b>périodique</b> donne un spectre en <b>pics</b> régulièrement espacés de f₁. Le micro n’est pas enregistré : l’analyse reste dans votre navigateur.';
      function ensure() { var ctx = Au.init(); if (!an) { an = ctx.createAnalyser(); an.fftSize = 8192; an.smoothingTimeConstant = .5; an.minDecibels = -110; if (kind === 'instr') an.connect(Au.out); } return ctx; }
      function stop() {
        playing = false; if (src) { try { src.stop(); } catch (e) { } try { src.disconnect(); } catch (e) { } src = null; }
        if (mic) { mic.getTracks().forEach(function (t) { t.stop(); }); mic = null; }
        bplay.classList.remove('on'); bplay.textContent = kind === 'instr' ? '▶ Jouer (même note : sol)' : '🎙 Activer le micro'; f0 = 0;
      }
      function start() {
        var ctx = ensure(); if (!ctx) { status = 'audio indisponible'; return; }
        if (kind === 'instr') {
          playing = true;
          if (key === 'pur') { var o = ctx.createOscillator(), gg = ctx.createGain(); o.frequency.value = 784; gg.gain.value = .5; o.connect(gg); gg.connect(an); o.start(); src = o; }
          else loadSample(key, function (b) { if (playing === false) return; var s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.connect(an); s.start(); src = s; });
          bplay.classList.add('on'); bplay.textContent = '■ Arrêter';
        } else {
          if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { status = 'micro indisponible (connexion sécurisée https requise)'; return; }
          navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(function (stm) {
            mic = stm; var s = ctx.createMediaStreamSource(stm); s.connect(an); src = s; playing = true; status = ''; bplay.classList.add('on'); bplay.textContent = '■ Arrêter le micro';
          }).catch(function () { status = 'accès au micro refusé'; });
        }
      }
      var td = new Float32Array(8192), fd = new Float32Array(4096);
      var SP0 = 24, SPW = 512, FMAX = 5500;
      return {
        hide: function () { stop(); },
        frame: function (t, dt) {
          if (!st.fit()) return; g.clearRect(0, 0, W, Hh);
          g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 0, 0, 560, Hh, 18); g.fill();
          var sr = Au.ctx ? Au.ctx.sampleRate : 44100, active = an && playing && !freeze, i;
          if (active) { an.getFloatTimeDomainData(td); an.getFloatFrequencyData(fd); tick++; if (tick % 3 === 0) { var e = 0; for (i = 0; i < 2048; i++) e += td[i] * td[i]; if (e / 2048 > 1e-7) { var ff = yin(td, sr); f0 = ff ? (f0 ? f0 * .6 + ff * .4 : ff) : 0; } else f0 = 0; } }
          // --- signal temporel
          txt(g, 'Signal (pression en fonction du temps)', 280, 20, MUT, 13, 'center', 600);
          var YM = 98, AM = 62, win = .025, ns = Math.floor(win * sr), s0 = 0;
          for (i = 1; i < 3500; i++) if (td[i - 1] < 0 && td[i] >= 0) { s0 = i; break; }
          var pk = 1e-4; for (i = 0; i < ns; i++) pk = Math.max(pk, Math.abs(td[s0 + i]));
          line(g, SP0, YM, SP0 + SPW, YM, 'rgba(255,255,255,.2)', 1);
          if (active || (!playing && last)) { if (active) { g.beginPath(); g.lineWidth = 2.2; g.strokeStyle = '#fff'; for (var x = 0; x < SPW; x += 2) { var yv = td[s0 + Math.floor(x / SPW * ns)] / pk; if (x) g.lineTo(SP0 + x, YM - yv * AM); else g.moveTo(SP0 + x, YM - yv * AM); } g.stroke(); } }
          else if (freeze && an) { g.beginPath(); g.lineWidth = 2.2; g.strokeStyle = '#fff'; for (var x2 = 0; x2 < SPW; x2 += 2) { var yv2 = td[s0 + Math.floor(x2 / SPW * ns)] / pk; if (x2) g.lineTo(SP0 + x2, YM - yv2 * AM); else g.moveTo(SP0 + x2, YM - yv2 * AM); } g.stroke(); }
          if (f0) { var T = 1 / f0; for (var k = 0; k * T < win; k++) line(g, SP0 + k * T / win * SPW, YM - 76, SP0 + k * T / win * SPW, YM + 76, 'rgba(255,209,102,.5)', 1, [4, 5]); line(g, SP0, YM + 82, SP0 + T / win * SPW, YM + 82, GOLD, 2); txt(g, 'T = ' + fr(T * 1000, 2) + ' ms', SP0 + T / win * SPW / 2, YM + 100, GOLD, 13, 'center', 700, 'rgba(4,6,20,.9)'); }
          txt(g, '25 ms', SP0 + SPW, YM + 100, MUT, 11, 'right', 500);
          // --- spectre
          var BY = 392, BH = 150, bw = sr / 8192, nb = Math.floor(FMAX / bw);
          txt(g, 'Spectre : amplitude (dB) en fonction de la fréquence', 280, 214, MUT, 13, 'center', 600); line(g, SP0, BY, SP0 + SPW, BY, 'rgba(255,255,255,.4)', 1.4);
          if (active) { var mx = -200; for (i = 3; i < nb; i++) mx = Math.max(mx, fd[i]); dbMax = dbMax * .9 + mx * .1; last = Array.prototype.slice.call(fd, 0, nb).map(function (v) { return isFinite(v) ? v : -200; }); }
          var src2 = (active || (freeze && last)) ? last : null;
          function drawSp(arr, col, fill) { g.beginPath(); for (var j = 0; j < arr.length; j++) { var xx = SP0 + (j * bw) / FMAX * SPW, yy = BY - U.clamp((arr[j] - (dbMax - 60)) / 60, 0, 1) * BH; if (j) g.lineTo(xx, yy); else g.moveTo(xx, yy); } if (fill) { g.lineTo(SP0 + SPW, BY); g.lineTo(SP0, BY); g.closePath(); g.fillStyle = fill; g.fill(); } g.lineWidth = 1.6; g.strokeStyle = col; g.stroke(); }
          if (showGhost && ghost) drawSp(ghost, 'rgba(255,111,181,.8)', 'rgba(255,111,181,.12)');
          if (src2) drawSp(src2, BLUE, 'rgba(92,200,255,.22)');
          [0, 1000, 2000, 3000, 4000, 5000].forEach(function (f) { var xx = SP0 + f / FMAX * SPW; line(g, xx, BY, xx, BY + 5, MUT, 1); txt(g, fr(f / 1000, 0) + (f === 5000 ? ' kHz' : ''), xx, BY + 18, MUT, 10, 'center', 500); });
          var amps = [];
          if (f0 && src2) for (var n = 1; n * f0 < FMAX; n++) {
            var fn = n * f0, xx2 = SP0 + fn / FMAX * SPW, bi = Math.round(fn / bw), pm = -200; for (i = Math.max(3, bi - 2); i <= bi + 2 && i < src2.length; i++) pm = Math.max(pm, src2[i]);
            amps.push(pm); line(g, xx2, BY, xx2, BY - BH - 4, n === 1 ? GOLD : 'rgba(255,209,102,.3)', n === 1 ? 2 : 1, [3, 4]);
            if (n <= 8) txt(g, n === 1 ? 'f₁' : n + 'f₁', xx2, BY - BH - 8, n === 1 ? GOLD : MUT, 11, 'center', 700);
          }
          if (!playing && !freeze) txt(g, status || (kind === 'instr' ? 'cliquez sur « Jouer »' : 'cliquez sur « Activer le micro »'), 280, 300, GOLD, 15, 'center', 700);
          // --- cartes
          var X = 576, w = 316; g.fillStyle = 'rgba(6,10,36,.6)'; panel(g, 568, 0, 332, Hh, 18); g.fill();
          var nm = f0 ? noteName(f0) : null;
          card(g, X, 14, w, 96, BLUE); txt(g, kind === 'instr' ? (key === 'pur' ? 'Son pur' : SAMPLES[key][0]) : 'Votre voix / instrument', X + 16, 36, MUT, 13, 'left', 500);
          txt(g, f0 ? 'f₁ ≈ ' + fr(f0, 0) + ' Hz' : '—', X + 16, 72, BLUE, 26, 'left', 800); txt(g, f0 ? '≈ ' + nm.name + (Math.abs(nm.cents) > 8 ? ' (' + (nm.cents > 0 ? '+' : '') + nm.cents + ' cents)' : '') + '  ·  T = ' + fr(1000 / f0, 2) + ' ms' : (playing ? 'pas de son périodique détecté' : ''), X + 16, 98, INK, 13, 'left', 600);
          card(g, X, 122, w, 78, GOLD); txt(g, 'Son périodique = pics', X + 16, 146, GOLD, 15, 'left', 800); txt(g, 'espacés de f₁, la fréquence du fondamental.', X + 16, 168, INK, 12, 'left', 500); txt(g, 'Même hauteur = premier pic au même endroit.', X + 16, 186, INK, 12, 'left', 500);
          // diagramme des harmoniques
          card(g, X, 212, w, 214, VIOL); txt(g, 'Amplitude des harmoniques (rel. à f₁)', X + 16, 236, VIOL, 13, 'left', 800);
          if (amps.length) { var a1 = amps[0], nbar = Math.min(8, amps.length); for (i = 0; i < nbar; i++) { var rel = U.clamp((amps[i] - a1 + 60) / 60, 0, 1.15), bx = X + 18 + i * 36, bh = Math.min(1, rel) * 110; g.fillStyle = 'hsl(' + (200 + i * 28) + ',90%,66%)'; g.fillRect(bx, 392 - bh, 26, bh); txt(g, String(i + 1), bx + 13, 408, MUT, 11, 'center', 700); } txt(g, 'rang n de l’harmonique', X + 158, 422, MUT, 10, 'center', 500); }
          else txt(g, playing ? 'en attente d’un son périodique…' : 'lancez le son', X + 16, 300, MUT, 12, 'left', 500);
          txt(g, kind === 'instr' ? 'nombre et hauteurs relatives des pics ⇒ timbre' : 'les harmoniques dépendent de votre voix', X + 16, 258, INK, 11, 'left', 500);
        }
      };
    };
  }
  S.register('instruments', analyseur('instr'));
  S.register('micro', analyseur('micro'));

  /* ====================================================== Exemples sonores à la demande (cases cliquables du diaporama) */
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-beat]'); if (!el) return;
    var d = parseFloat(el.getAttribute('data-beat')), ctx = Au.init(); if (!ctx) return;
    var t = ctx.currentTime, g2 = ctx.createGain(); g2.connect(Au.out); g2.gain.setValueAtTime(0, t); g2.gain.linearRampToValueAtTime(.8, t + .05); g2.gain.setValueAtTime(.8, t + 3.2); g2.gain.linearRampToValueAtTime(0, t + 3.6);
    [220, 220 + d].forEach(function (f) { [1, .5, .25].forEach(function (a, i) { var o = ctx.createOscillator(), ga = ctx.createGain(); o.frequency.value = f * (i + 1); ga.gain.value = a / 3; o.connect(ga); ga.connect(g2); o.start(t); o.stop(t + 3.7); }); });
    el.classList.add('playing'); setTimeout(function () { el.classList.remove('playing'); }, 3600);
    e.stopPropagation();
  }, true);
})();
