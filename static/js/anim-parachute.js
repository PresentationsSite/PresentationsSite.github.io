/*
 * Animations de l'exercice « Parachutiste » (remplacent les programmes VPython).
 *
 *   <link rel="stylesheet" href="/css/anim-plein-ecran.css">
 *   <div class="anim-pe" data-anim="parachute"></div>
 *   <script type="module" src="/js/anim-parachute.js"></script>
 *
 * Scènes (data-anim) :
 *   parachute          la chute (parachutiste en fil de fer, ciel, lignes de niveau
 *                      tous les 10 m) avec le graphe y(t) qui se trace
 *   parachute-graphes  les trois graphes y(t), v_y(t) et a_y(t) qui se tracent
 *   parachute-forces   la chute avec le poids, la force de frottement et, à
 *                      l'arrivée, la réaction du sol ; graphes à côté
 *
 * Même modèle que le programme VPython d'origine (masse : 80 kg, comme dans l'énoncé) : poids + frottement quadratique
 * −½ cx ρ A v² (intégration d'Euler, pas de 1 ms) ; la voile s'ouvre à partir de
 * t = 25 s (cx passe de 0,52 à 1,35 et la surface de 1 m² à 81 m² en 6 s, voir surface()). Pic d'accélération ≈ +60 m/s².
 * Le moteur (barre de commandes, curseur de temps, mise en page) est celui de
 * anim-newton.js : une scène est une fonction pure du temps t.
 */

import { creerScene, fmt, borne } from './anim-newton.js';

/* ====================== Modèle physique ====================== */

const M = 80, G0 = 9.81, RHO = 1.2, Y0 = 1200;          // kg, m·s⁻², kg·m⁻³, m
const T_OUV = 25, A_FIN = 81;                           // début de l'ouverture (s) ; surface finale (m²)
const V_OUV = (A_FIN - 1) / 5.5;                        // vitesse d'ouverture de la voile (m²/s) : 5 s à vitesse constante + 1 s de fin adoucie
const CX0 = 0.52;                                       // coefficient de traînée du parachutiste en chute libre (v limite ≈ 50 m/s)
const PIED = 1.85;                                      // altitude du centre de masse quand les pieds touchent le sol (m)
const DT = 0.001, ECH = 0.01;                           // pas de calcul ; pas d'enregistrement (s)
const POIDS = M * G0;                                   // N

/**
 * Surface frontale (m²) pendant l'ouverture : elle croît à vitesse constante (≈ 14,5 m²/s)
 * pendant 5 s, puis la fin de l'ouverture est adoucie sur 1 s jusqu'à 81 m²
 * (la pente ne s'annule pas brutalement : pas de cassure sur les graphes à la fin de l'ouverture).
 */
function surface(t) {
  const u = t - T_OUV;
  if (u <= 0) return 1;
  if (u <= 5) return 1 + V_OUV * u;
  if (u <= 6) { const w = u - 5; return 1 + V_OUV * (5 + w - w * w / 2); }
  return A_FIN;
}

let SIM = null;
function simuler() {
  if (SIM) return SIM;
  const y = [], v = [], a = [], A = [], fz = [];
  let yy = Y0, vv = 0, cx = CX0, S = 1, n = 0;
  while (yy > PIED) {
    const t = n * DT;
    if (t > T_OUV) { cx = 1.35; S = surface(t); }
    const f = -0.5 * cx * RHO * S * Math.abs(vv) * vv;    // frottement, vers le haut quand on descend (N)
    const acc = (f - POIDS) / M;
    if (n % Math.round(ECH / DT) === 0) { y.push(yy); v.push(vv); a.push(acc); A.push(S); fz.push(f); }
    vv += acc * DT; yy += vv * DT; n++;
  }
  SIM = { y: y, v: v, a: a, A: A, fz: fz, T: n * DT, fmax: Math.max.apply(null, fz) };
  return SIM;
}

const T_AXE = simuler().T;                              // l'axe des temps des graphes s'arrête à l'atterrissage (s)

/** État à la date t (interpolé). Après l'atterrissage : à l'arrêt, plus de frottement. */
function lire(t) {
  const D = simuler();
  if (t >= D.T) return { y: PIED, v: 0, a: 0, fz: 0, A: A_FIN, sol: true };
  const x = t / ECH, i = Math.floor(x), u = x - i, n = D.y.length - 1, j = Math.min(i + 1, n), i0 = Math.min(i, n);
  const L = (T) => T[i0] * (1 - u) + T[j] * u;
  return { y: L(D.y), v: L(D.v), a: L(D.a), fz: L(D.fz), A: L(D.A), sol: false };
}

/* ====================== Couleurs ====================== */

const C = {
  y: '#5AA9FF', v: '#FF7A5C', a: '#7BE04F',                 // graphes (comme les images de la correction)
  poids: '#F2B600', frott: '#E0449A', reac: '#2F7BE5',      // forces (teintes soutenues : lisibles sur le ciel clair)
  voile: '#14A592', trait: '#0B1830', cdm: '#FF5E99'
};

const lisse = (x) => x * x * (3 - 2 * x);
const alea = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const melange = (a, b, u) => a + (b - a) * u;

/* ====================== Décor : ciel, nuages, lignes de niveau, sol ====================== */

/**
 * Peint toute la fenêtre. gy : ordonnée écran du centre de masse, alt : son altitude (m).
 * Les lignes de niveau sont tracées tous les 10 m (plus marquées toutes les 50 m).
 */
function decor(S, gy, alt) {
  const ctx = S.ctx, k = S.k, s = S.s, W = S.W, H = S.H;
  const Y = (h) => gy + (alt - h) * s;                      // altitude → ordonnée écran
  const hHaut = alt + gy / s, hBas = alt - (H - gy) / s;    // altitudes des bords haut et bas de la fenêtre

  /* ciel du thème de la présentation : bleu soutenu en altitude, bleu très pâle près du sol */
  const ciel = (h) => {
    const u = borne(h / 1400, 0, 1), A = [230, 244, 255], B = [168, 212, 248], Cc = [93, 166, 234];
    const [p, q, w] = u < 0.5 ? [A, B, u / 0.5] : [B, Cc, (u - 0.5) / 0.5];
    return 'rgb(' + Math.round(melange(p[0], q[0], w)) + ',' + Math.round(melange(p[1], q[1], w)) + ',' + Math.round(melange(p[2], q[2], w)) + ')';
  };
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, ciel(hHaut)); g.addColorStop(1, ciel(hBas));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  /* nuages : repères fixes dans le décor, qui défilent quand on descend */
  const j0 = Math.floor(hBas / 45) - 1, j1 = Math.ceil(hHaut / 45) + 1;
  for (let j = j0; j <= j1; j++) {
    const h = j * 45 + alea(j) * 30;
    if (h < 90) continue;
    const cx = (0.08 + 0.84 * alea(j + 50)) * W, r = (2.5 + 3 * alea(j + 90)) * s;
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    [[0, 0, 1.4, 0.5], [-0.9, 0.12, 1, 0.38], [0.95, 0.1, 1.1, 0.4], [0.2, -0.22, 0.9, 0.38]].forEach(function (b) {
      ctx.beginPath(); ctx.ellipse(cx + b[0] * r, Y(h) + b[1] * r, b[2] * r, b[3] * r, 0, 0, 2 * Math.PI); ctx.fill();
    });
  }

  /* lignes de niveau tous les 10 m */
  ctx.save();
  ctx.textBaseline = 'bottom'; ctx.textAlign = 'left';
  for (let h = Math.max(10, Math.ceil(hBas / 10) * 10); h <= hHaut; h += 10) {
    const y = Y(h), fort = h % 50 === 0;
    ctx.strokeStyle = 'rgba(11,24,48,' + (fort ? 0.38 : 0.2) + ')'; ctx.lineWidth = (fort ? 1.8 : 1.2) * k;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    ctx.fillStyle = 'rgba(11,24,48,' + (fort ? 0.9 : 0.7) + ')';
    ctx.font = (fort ? '700 ' : '') + 16 * k + 'px system-ui, sans-serif';
    ctx.fillText(h + ' m', 12 * k, y - 4 * k);
  }
  ctx.restore();

  /* sol */
  const ys = Y(0);
  if (ys < H) {
    const sol = ctx.createLinearGradient(0, ys, 0, H);
    sol.addColorStop(0, '#5BAA5E'); sol.addColorStop(0.25, '#3F8A4A'); sol.addColorStop(1, '#2A5E36');
    ctx.fillStyle = sol; ctx.fillRect(0, ys, W, H - ys);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2.4 * k;
    ctx.beginPath(); ctx.moveTo(0, ys); ctx.lineTo(W, ys); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.font = '700 ' + 16 * k + 'px system-ui, sans-serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText('0 m (sol)', 12 * k, ys + 6 * k);
  }
}

/** Traits de vent : de courts segments verticaux, d'autant plus longs que la chute est rapide. */
function vent(S, gx, gy, alt, v) {
  const u = borne(-v / 50, 0, 1.1);
  if (u < 0.1) return;
  const ctx = S.ctx, k = S.k, s = S.s, W = S.W, H = S.H, Y = (h) => gy + (alt - h) * s;
  const hHaut = alt + gy / s, hBas = alt - (H - gy) / s;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 1.6 * k;
  for (let j = Math.floor(hBas / 3); j <= Math.ceil(hHaut / 3); j++) {
    const h = j * 3 + alea(j + 7) * 2.4, dx = (alea(j + 3) - 0.5) * 14 * s;
    if (Math.abs(dx) < 2.2 * s) continue;                   // on évite le parachutiste lui-même
    const x = gx + dx, y = Y(h);
    ctx.strokeStyle = 'rgba(255,255,255,' + (0.30 * u).toFixed(2) + ')';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 2.0 * u * s); ctx.stroke();
  }
  ctx.restore();
}

/* ====================== Parachutiste en fil de fer ====================== */

/**
 * Dessine le parachutiste (centre de masse en (gx, gy)) et sa voile, en fil de fer
 * façon xkcd : un rond pour la tête, des traits pour le reste. t : date (s).
 * Taille : 3,6 m (agrandi) ; voile : diamètre déduit de la surface A (m²).
 */
function parachutiste(S, gx, gy, t, A) {
  const ctx = S.ctx, k = S.k, s = S.s;
  const P = (x, y) => [gx + x * s, gy - y * s];
  const p = lisse(borne((t - T_OUV) / 2.5, 0, 1));          // 0 : chute libre, 1 : suspendu sous la voile
  const dir = (sg, deg) => [sg * Math.sin(deg * Math.PI / 180), -Math.cos(deg * Math.PI / 180)];   // 0° : vers le bas, 90° : vers l'extérieur
  const pts = (q) => q.map(function (c) { return P(c[0], c[1]); });
  const ligne = (q) => { const c = pts(q); ctx.beginPath(); c.forEach(function (u, i) { if (i) ctx.lineTo(u[0], u[1]); else ctx.moveTo(u[0], u[1]); }); ctx.stroke(); };

  /* --- articulations : bras partant d'un même point du tronc, jambes d'un même point --- */
  const epaule = [0, 0.95], hanche = [0, -0.3];
  const bras = [melange(95, 135, p), melange(140, 160, p)];             // épaule→coude, coude→main (en V sous la voile)
  const jambes = [melange(26, 12, p), melange(14, 5, p)];               // hanche→genou, genou→pied
  const membres = [], mains = [];
  [-1, 1].forEach(function (sg) {
    const d1 = dir(sg, bras[0]), d2 = dir(sg, bras[1]);
    const co = [epaule[0] + 0.55 * d1[0], epaule[1] + 0.55 * d1[1]], ma = [co[0] + 0.6 * d2[0], co[1] + 0.6 * d2[1]];
    const e1 = dir(sg, jambes[0]), e2 = dir(sg, jambes[1]);
    const ge = [hanche[0] + 0.77 * e1[0], hanche[1] + 0.77 * e1[1]], pi = [ge[0] + 0.77 * e2[0], ge[1] + 0.77 * e2[1]];
    membres.push([epaule, co, ma], [hanche, ge, pi]);
    mains.push(ma);
  });

  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';

  /* --- voile : dôme, bord festonné, nervures ; suspentes jusqu'aux mains --- */
  if (t > T_OUV) {
    const L = 0.2 + 6.0 * lisse(borne((t - T_OUV) / 1.3, 0, 1));           // longueur des suspentes (m)
    const hy = (mains[0][1] + mains[1][1]) / 2;
    const W = 2 * Math.sqrt(A / Math.PI), rx = W / 2 * s, ry = 0.55 * rx;
    const bx = gx, by = gy - (hy + L) * s, N = 6, xs = [];
    for (let i = 0; i <= N; i++) xs.push(bx - rx + i * 2 * rx / N);
    const sag = Math.min(0.9 * s, rx / N * 0.45);
    const mg = P(mains[0][0], mains[0][1]), md = P(mains[1][0], mains[1][1]), mc = P(0, hy);
    ctx.strokeStyle = 'rgba(11,24,48,0.6)'; ctx.lineWidth = 1.4 * k;
    xs.forEach(function (x, i) {
      const m = i < N / 2 ? mg : (i > N / 2 ? md : mc);
      ctx.beginPath(); ctx.moveTo(x, by); ctx.lineTo(m[0], m[1]); ctx.stroke();
    });
    ctx.beginPath();
    ctx.ellipse(bx, by, rx, ry, 0, Math.PI, 2 * Math.PI);
    for (let i = N - 1; i >= 0; i--) ctx.quadraticCurveTo((xs[i] + xs[i + 1]) / 2, by + sag, xs[i], by);
    ctx.closePath();
    ctx.fillStyle = 'rgba(43,183,163,0.22)'; ctx.fill();
    ctx.strokeStyle = C.voile; ctx.lineWidth = 2.6 * k; ctx.shadowColor = C.voile; ctx.shadowBlur = 6 * k; ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 1.5 * k; ctx.strokeStyle = 'rgba(14,140,122,0.85)';
    for (let i = 1; i < N; i++) {
      const dx = Math.abs(xs[i] - bx);
      ctx.beginPath();
      if (dx < 1) { ctx.moveTo(bx, by); ctx.lineTo(bx, by - ry); }
      else ctx.ellipse(bx, by, dx, ry, 0, xs[i] < bx ? Math.PI : 1.5 * Math.PI, xs[i] < bx ? 1.5 * Math.PI : 2 * Math.PI);
      ctx.stroke();
    }
  }

  /* --- bonhomme : traits de même épaisseur, sans articulations ni volume --- */
  ctx.strokeStyle = C.trait; ctx.lineWidth = 3.2 * k;
  ctx.shadowColor = 'rgba(255,255,255,0.85)'; ctx.shadowBlur = 4 * k;
  ligne([[0, 0.98], hanche]);                                // tronc
  membres.forEach(ligne);
  const tete = P(0, 1.28);
  ctx.beginPath(); ctx.arc(tete[0], tete[1], 0.3 * s, 0, 2 * Math.PI); ctx.stroke();
  ctx.restore();
}

/** Centre de masse : cible rose et blanche (code du cours). */
function cible(S, gx, gy) {
  const ctx = S.ctx, k = S.k;
  ctx.save();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(gx, gy, 6.5 * k, 0, 2 * Math.PI); ctx.fill();
  ctx.fillStyle = C.cdm; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.arc(gx, gy, 6.5 * k, 0, Math.PI / 2); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(gx, gy); ctx.arc(gx, gy, 6.5 * k, Math.PI, 1.5 * Math.PI); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = C.cdm; ctx.lineWidth = 1.6 * k; ctx.beginPath(); ctx.arc(gx, gy, 6.5 * k, 0, 2 * Math.PI); ctx.stroke();
  ctx.restore();
}

/**
 * Flèche trop longue pour l'écran : on l'interrompt par un signe de coupure (deux
 * petits traits obliques), puis elle reprend jusqu'à la pointe (ytip, en haut).
 */
function flecheCoupee(S, x, y0, ytip, couleur) {
  const k = S.k, L = y0 - ytip, a = y0 - 0.5 * L, b = y0 - 0.5 * L - 16 * k;
  S.ligne(x, y0, x, a, couleur, 6);
  S.ligne(x - 11 * k, a + 4 * k, x + 11 * k, a - 4 * k, couleur, 3);
  S.ligne(x - 11 * k, b + 4 * k, x + 11 * k, b - 4 * k, couleur, 3);
  S.fleche(x, b, x, ytip, couleur, 6);
}

/* ====================== Graphes ====================== */

/** Titre d'axe « v_y (m/s) » : lettre en italique, indice, unité. */
function titreAxe(S, x, y, base, sub, unite, couleur) {
  const ctx = S.ctx, f = 19 * S.k;
  ctx.save(); ctx.fillStyle = couleur; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.font = 'italic ' + f + 'px "Times New Roman", serif'; ctx.fillText(base, x, y);
  let w = ctx.measureText(base).width;
  if (sub) { ctx.font = 'italic ' + f * 0.65 + 'px "Times New Roman", serif'; ctx.fillText(sub, x + w, y + f * 0.2); w += ctx.measureText(sub).width; }
  ctx.font = f + 'px "Times New Roman", serif'; ctx.fillText(' (' + unite + ')', x + w, y);
  ctx.restore();
}

/**
 * Un graphe f(t) dans le rectangle r (px écran) : fond, quadrillage, axes, courbe tracée
 * jusqu'à la date t, point mobile.
 *   o : { titre:[base,indice,unité], couleur, ticks:[…], ymin, ymax, f(tt), t, tfin, axeX }
 */
function graphe(S, r, o) {
  const ctx = S.ctx, k = S.k;
  const fond = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
  fond.addColorStop(0, 'rgba(10,22,42,0.80)'); fond.addColorStop(1, 'rgba(10,22,42,0.62)');
  S.rect(r.x, r.y, r.w, r.h, fond, 'rgba(255,255,255,0.22)', 12 * k);
  const ml = 52 * k, mt = 40 * k, mr = 20 * k, mb = (o.axeX ? 46 : 12) * k;
  const gx = r.x + ml, gy = r.y + mt, gw = r.w - ml - mr, gh = r.h - mt - mb;
  const GX = (tt) => gx + gw * tt / T_AXE, GY = (v) => gy + gh * (1 - (v - o.ymin) / (o.ymax - o.ymin));
  titreAxe(S, r.x + 14 * k, r.y + 18 * k, o.titre[0], o.titre[1], o.titre[2], o.couleur);
  for (let tt = 0; tt <= T_AXE; tt += 10) {
    S.ligne(GX(tt), GY(o.ymin), GX(tt), GY(o.ymax), '#fff', 1, 0.14);
    if (o.axeX) S.texte(String(tt), GX(tt), GY(o.ymin) + 15 * k, 16, 'rgba(255,255,255,0.85)', 'center', false);
  }
  let dernier = Infinity;                                   // graduations trop serrées : on n'écrit pas toutes les valeurs
  o.ticks.forEach(function (v) {
    S.ligne(GX(0), GY(v), GX(T_AXE), GY(v), '#fff', 1, v === 0 ? 0.45 : 0.14);
  });
  o.ticks.forEach(function (v) {
    if (Math.abs(GY(v) - dernier) < 15 * k) return;
    dernier = GY(v);
    S.texte(String(v), GX(0) - 8 * k, GY(v), 16, 'rgba(255,255,255,0.85)', 'right', false);
  });
  S.fleche(GX(0), GY(o.ymin), GX(T_AXE) + 15 * k, GY(o.ymin), 'rgba(255,255,255,0.85)', 2);
  S.fleche(GX(0), GY(o.ymin), GX(0), GY(o.ymax) - 5 * k, 'rgba(255,255,255,0.85)', 2);
  if (o.axeX) S.texte('t (s)', GX(T_AXE), GY(o.ymin) + 35 * k, 18, 'rgba(255,255,255,0.9)', 'right');
  /* courbe */
  const tf = Math.min(o.t, o.tfin);
  ctx.save();
  ctx.beginPath(); ctx.rect(gx - 2 * k, gy - 3 * k, gw + 4 * k, gh + 6 * k); ctx.clip();
  ctx.strokeStyle = o.couleur; ctx.lineWidth = 3.4 * k; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let tt = 0; tt < tf; tt += 0.1) { if (tt === 0) ctx.moveTo(GX(0), GY(o.f(0))); else ctx.lineTo(GX(tt), GY(o.f(tt))); }
  ctx.lineTo(GX(tf), GY(o.f(tf)));
  ctx.stroke();
  ctx.restore();
  S.disque(GX(tf), GY(o.f(tf)), 5.5 * k, o.couleur, '#fff', 1, 1.6);
}

/** Dimensions du panneau de graphes : à droite en format paysage, sinon au-dessus de la scène. */
function panneau(S, ratio) {
  const Wk = S.W / S.k, large = Wk >= 760 && S.W / S.H >= 1.15;
  const w = large ? borne(0.30 * Wk, 290, 400) : borne(Wk - 40, 220, 440);
  return { large: large, w: w, h: Math.round(w * ratio) };
}

const GRAPHES = {
  y: { titre: ['y', '', 'm'], couleur: C.y, ymin: 0, ymax: Y0, f: (tt) => lire(tt).y },
  v: { titre: ['v', 'y', 'm/s'], couleur: C.v, ymin: -60, ymax: 0, f: (tt) => lire(tt).v },
  a: { titre: ['a', 'y', 'm/s²'], couleur: C.a, ymin: -10, ymax: 70, f: (tt) => lire(tt).a }
};

/* ====================== Scène 1 : la chute et y(t) ====================== */

function sceneChute() {
  let sortie, hPan = 0;
  return {
    alt: 'Un parachutiste en fil de fer tombe au-dessus de lignes de niveau espacées de 10 m ; sa voile s\'ouvre en cours de chute. À côté, le graphe de son altitude y en fonction du temps se trace.',
    duree: simuler().T + 1.5,
    haut: 14,
    // format portrait : le graphe passe au-dessus ; sa hauteur est limitée à la place réservée
    reserve: function (S) { const p = panneau(S, 0.62); hPan = Math.min(p.h * S.k, S.zone.h * 0.5 - 12 * S.k); return p.large ? 0 : hPan + 12 * S.k; },
    monde: function (S) { return { w: borne(24 * S.zone.w / S.zone.h, 14, 60), h: 24 }; },
    construire: function (S) {
      S.aide('Lignes de niveau tous les 10 m · personnage agrandi');
      S.vitesse(S.groupe(), [1, 2, 4], 4);
      sortie = S.sortie(S.groupe());
      sortie.style.minWidth = '11ch';
      sortie.textContent = 'y = 1200 m';
    },
    dessiner: function (S, t) {
      const e = lire(t), k = S.k, p = panneau(S, 0.62);
      const gx = p.large ? (S.W - p.w * k - 20 * k) / 2 : S.W / 2;
      const gy = S.zone.y + 0.58 * S.zone.h;
      decor(S, gy, e.y);
      vent(S, gx, gy, e.y, e.v);
      parachutiste(S, gx, gy, t, e.A);
      const pw = p.w * k, ph = p.large ? S.zone.h : hPan;
      graphe(S, { x: p.large ? S.W - pw - 20 * k : (S.W - pw) / 2, y: p.large ? S.zone.y : S.zone.y - ph - 12 * k, w: pw, h: ph },
        Object.assign({ t: t, tfin: simuler().T, axeX: true, ticks: [0, 400, 800, 1200] }, GRAPHES.y));
      sortie.textContent = 'y = ' + Math.round(e.y) + ' m';
    }
  };
}

/* ====================== Scène 2 : y(t), v(t), a(t) ====================== */

function sceneGraphes() {
  let sortie;
  return {
    alt: 'Trois graphes en fonction du temps se tracent : l\'altitude y, la vitesse v et l\'accélération a du parachutiste.',
    duree: simuler().T,
    haut: 12,
    monde: { w: 10, h: 6 },
    construire: function (S) {
      S.aide('Axe vertical dirigé vers le haut');
      S.vitesse(S.groupe(), [1, 2, 4], 4);
      sortie = S.sortie(S.groupe());
      sortie.style.minWidth = '30ch';
      sortie.textContent = 'y = 1200 m  ·  v = 0,0 m/s  ·  a = −9,8 m/s²';
    },
    dessiner: function (S, t) {
      const ctx = S.ctx, k = S.k, e = lire(t), z = S.zone, m = 16 * k;
      const fond = ctx.createLinearGradient(0, 0, 0, S.H);
      fond.addColorStop(0, '#5DA6EA'); fond.addColorStop(0.55, '#A8D4F8'); fond.addColorStop(1, '#E6F4FF');
      ctx.fillStyle = fond; ctx.fillRect(0, 0, S.W, S.H);
      const tfin = simuler().T, base = { t: t, tfin: tfin };
      if (S.W / S.H >= 1.1) {
        const wl = Math.round((z.w - 3 * m) * 0.46), wr = z.w - 3 * m - wl, hh = (z.h - m) / 2;
        graphe(S, { x: m, y: z.y, w: wl, h: z.h }, Object.assign({ axeX: true, ticks: [0, 200, 400, 600, 800, 1000, 1200] }, base, GRAPHES.y));
        graphe(S, { x: 2 * m + wl, y: z.y, w: wr, h: hh }, Object.assign({ axeX: false, ticks: [-60, -50, -40, -30, -20, -10, 0] }, base, GRAPHES.v));
        graphe(S, { x: 2 * m + wl, y: z.y + hh + m, w: wr, h: hh }, Object.assign({ axeX: true, ticks: [-10, 0, 10, 20, 30, 40, 50, 60, 70] }, base, GRAPHES.a));
      } else {
        const hh = (z.h - 2 * m) / 3;
        graphe(S, { x: m, y: z.y, w: z.w - 2 * m, h: hh }, Object.assign({ axeX: false, ticks: [0, 400, 800, 1200] }, base, GRAPHES.y));
        graphe(S, { x: m, y: z.y + hh + m, w: z.w - 2 * m, h: hh }, Object.assign({ axeX: false, ticks: [-60, -40, -20, 0] }, base, GRAPHES.v));
        graphe(S, { x: m, y: z.y + 2 * (hh + m), w: z.w - 2 * m, h: hh }, Object.assign({ axeX: true, ticks: [-10, 0, 20, 40, 60, 70] }, base, GRAPHES.a));
      }
      sortie.textContent = 'y = ' + Math.round(e.y) + ' m  ·  v = ' + fmt(e.v, 1) + ' m/s  ·  a = ' + fmt(e.a, 1) + ' m/s²';
    }
  };
}

/* ====================== Scène 3 : les forces ====================== */

function sceneForces() {
  const T_REAC = 2.5;
  let hPan = 0;
  return {
    alt: 'Le parachutiste en fil de fer tombe ; son poids (vers le bas) et la force de frottement de l\'air (vers le haut) sont représentés par des flèches proportionnelles à leurs valeurs. À l\'arrivée, la réaction du sol apparaît. Les graphes de y, v et a se tracent à côté.',
    duree: simuler().T + T_REAC,
    haut: 14,
    reserve: function (S) { const p = panneau(S, 1.05); hPan = Math.min(p.h * S.k, S.zone.h * 0.5 - 12 * S.k); return p.large ? 0 : hPan + 12 * S.k; },
    monde: function (S) { return { w: borne(24 * S.zone.w / S.zone.h, 14, 60), h: 24 }; },
    construire: function (S) {
      S.aide('Longueurs des flèches proportionnelles aux forces (coupure : flèche trop longue pour l\'écran) · personnage agrandi');
      S.vitesse(S.groupe(), [1, 2, 4], 4);
    },
    dessiner: function (S, t) {
      const e = lire(t), k = S.k, D = simuler(), p = panneau(S, 1.05);
      const gx = p.large ? (S.W - p.w * k - 20 * k) / 2 : S.W / 2;
      const lP = 0.19 * S.zone.h;                               // longueur de la flèche du poids
      const gy = S.zone.y + S.zone.h - lP - 12 * k;             // centre de masse bas : le poids tient en dessous, la place est au-dessus
      decor(S, gy, e.y);
      vent(S, gx, gy, e.y, e.v);
      parachutiste(S, gx, gy, t, e.A);

      /* forces, devant le personnage : toutes issues du centre de masse, échelle commune.
         Le poids mesure 19 % de la hauteur de la zone (plus de deux fois l'ancienne échelle) ; la force de frottement à l'ouverture
         (près de 7 fois plus grande) dépasse alors l'écran : sa flèche est coupée. */
      const ech = lP / POIDS, lf = e.fz * ech;
      const haut = (p.large ? 10 * k : S.zone.y) + 6 * k, place = gy - haut;
      S.fleche(gx, gy, gx, gy + lP, C.poids, 6);
      if (lf > place) flecheCoupee(S, gx, gy, haut, C.frott);
      else if (lf > 3) S.fleche(gx, gy, gx, gy - lf, C.frott, 6);
      if (e.sol) S.fleche(gx, gy, gx, gy - lP * (1 + 3 * Math.exp(-(t - D.T) / 0.4)), C.reac, 6);   // choc, puis la réaction compense le poids
      cible(S, gx, gy);

      /* graphes y, v, a empilés */
      const pw = p.w * k, ph = p.large ? S.zone.h : hPan, m = 8 * k, hh = (ph - 2 * m) / 3;
      const px = p.large ? S.W - pw - 20 * k : (S.W - pw) / 2, py = p.large ? S.zone.y : S.zone.y - ph - 12 * k;
      const base = { t: t, tfin: D.T };
      graphe(S, { x: px, y: py, w: pw, h: hh }, Object.assign({ axeX: false, ticks: [0, 400, 800, 1200] }, base, GRAPHES.y));
      graphe(S, { x: px, y: py + hh + m, w: pw, h: hh }, Object.assign({ axeX: false, ticks: [-60, -40, -20, 0] }, base, GRAPHES.v));
      graphe(S, { x: px, y: py + 2 * (hh + m), w: pw, h: hh }, Object.assign({ axeX: true, ticks: [0, 20, 40, 60] }, base, GRAPHES.a));
    }
  };
}

/* ---------- Lancement ---------- */

const SCENES = { 'parachute': sceneChute, 'parachute-graphes': sceneGraphes, 'parachute-forces': sceneForces };

function lancer() {
  document.querySelectorAll('.anim-pe').forEach(function (h) {
    const f = SCENES[h.dataset.anim];
    if (f) creerScene(h, f);
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer);
else lancer();
