/*
 * Animations 2D du cours « Mouvement dans un champ uniforme » (remplacent l'applet GeoGebra
 * « Chute libre » et deux programmes VPython).
 *
 *   <link rel="stylesheet" href="/css/anim-plein-ecran.css">
 *   <div class="anim-pe" data-anim="chute-libre"></div>
 *   <script type="module" src="/js/anim-champ.js"></script>
 *
 * Scènes (data-anim) :
 *   chute-libre   la trajectoire M(t) d'une balle lancée (v₀, α, h réglables) : projections x(t) et y(t),
 *                 vecteurs vitesse initiale et vitesse à la date t (applet GeoGebra « Chute libre »)
 *   parabole      51 balles lancées à 10 m·s⁻¹ dans toutes les directions : toutes les trajectoires
 *                 sont des paraboles (programme parabole.py)
 *   energies      balle lancée à 15 m·s⁻¹ sous 60° : Ec, Epp et Em en fonction du temps (programme consem.py)
 *   service-volley  service au volley (v₀ réglable) : le ballon passe-t-il le filet ? retombe-t-il dans le terrain ?
 *                 (même situation que l'animation de la page de cours coursphychi.github.io/tspe/cours/champuni/)
 *
 *   equations-horaires  graphe de x(t) et z(t) avec le curseur de temps, les tangentes (pente = composante de la vitesse)
 *                 et les mêmes curseurs v₀, α, h (version interactive de l'image « equhoraires.png »)
 *
 *   linac         principe de l'accélérateur linéaire de l'exercice LINAC : proton au ralenti, u(t) en créneau,
 *                 branchement du générateur, tubes colorés selon leur borne, champ dans les cavités
 *
 * Les scènes 3D (champ de pesanteur de la Terre, condensateur plan) sont dans anim-champ-3d.js.
 * Le moteur (barre de commandes, curseur de temps, mise en page) est celui de anim-newton.js.
 */

import { creerScene, fmt, borne } from './anim-newton.js';

const G = 9.8;                                            // m·s⁻² (valeur utilisée par l'applet d'origine)

/* Couleurs du cours : position (bleu), vitesse (jaune), accélération (vert), forces (rose-rouge) */
const COUL = { pos: '#56C1FF', vit: '#FFF056', acc: '#61D836', force: '#FF968D', traj: '#EB53A0', texte: '#FFFFFF' };

/** Pas « rond » (1, 2, 5 × 10ⁿ) donnant à peu près `n` graduations sur l'étendue `etendue`. */
function pasRond(etendue, n) {
  const brut = etendue / n, p = Math.pow(10, Math.floor(Math.log10(brut))), u = brut / p;
  return (u < 1.5 ? 1 : u < 3.5 ? 2 : u < 7.5 ? 5 : 10) * p;
}
const nb = (x, d) => fmt(x, d).replace('−', '-');
const sgn = (x, d) => fmt(x, d);

/** Dimensions d'un panneau de graphe (à droite en format paysage, au-dessus sinon), en unités k. */
function panneau(S, ratio) {
  const Wk = S.W / S.k, large = Wk >= 760 && S.W / S.H >= 1.15;
  const w = large ? borne(0.34 * Wk, 300, 440) : borne(Wk - 40, 220, 440);
  return { large: large, w: w, h: Math.round(w * ratio) };
}

/* ====================================================================
 *  Scène 1 — Chute libre : applet GeoGebra « Chute libre » refait en JavaScript
 * ==================================================================== */

function sceneChuteLibre() {
  const L = {};
  let sortie;

  /** Grandeurs du lancer (g = 9,8 m·s⁻²), comme dans la construction GeoGebra. */
  function lancer(S) {
    const v0 = S.v.v0, al = S.v.alpha * Math.PI / 180, h = S.v.h;
    const vx = v0 * Math.cos(al), vy = v0 * Math.sin(al);
    const tvol = (vy + Math.sqrt(vy * vy + 2 * G * h)) / G;                 // date où la balle touche le sol
    const portee = vx * tvol;
    const hmax = Math.max(0.5, h + (vy > 0 ? vy * vy / (2 * G) : 0));
    /* Plus grandes portée et hauteur possibles pour CE v₀ et CE h, quel que soit l'angle :
       la fenêtre est calculée avec elles, donc l'échelle ne bouge pas quand on fait varier α
       (on voit directement l'effet de l'angle sur la flèche et sur la portée). */
    const porteeMax = v0 / G * Math.sqrt(v0 * v0 + 2 * G * h);           // portée maximale depuis la hauteur h
    const hauteurMax = Math.max(0.5, h + v0 * v0 / (2 * G));              // flèche d'un lancer vertical
    return { v0: v0, vx: vx, vy: vy, h: h, tvol: Math.max(tvol, 0.05), portee: portee, hmax: hmax, porteeMax: porteeMax, hauteurMax: hauteurMax };
  }

  return {
    alt: 'Trajectoire parabolique d\'une balle lancée avec une vitesse initiale réglable : position M(t), projections x(t) et y(t) sur les axes, vecteur vitesse initiale et vecteur vitesse à la date t.',
    get duree() { return Math.max(0.2, this._tvol || 1); },
    haut: 14,
    monde: { w: 10, h: 6 },
    construire: function (S) {
      const self = this;
      S.aide('Chute libre : accélération → g, vers le bas · vecteurs vitesse représentés au quart de leur norme');
      S.curseur(S.groupe(), { cle: 'v0', label: 'Vitesse v₀', nom: 'Vitesse initiale v zéro en mètres par seconde', min: 0, max: 20, pas: 0.1, val: 6.4, fmt: (x) => fmt(x) + ' m·s⁻¹' });
      S.curseur(S.groupe(), { cle: 'alpha', label: 'Angle α', nom: 'Angle de lancer alpha en degrés', min: 0, max: 90, pas: 1, val: 58, fmt: (x) => Math.round(x) + '°' });
      S.curseur(S.groupe(), { cle: 'h', label: 'Hauteur h', nom: 'Hauteur de lancer h en mètres', min: 0, max: 5, pas: 0.1, val: 1, fmt: (x) => fmt(x) + ' m' });
      const g = S.groupe();
      S.bascule(g, 'proj', 'x(t), y(t)', true, 'Afficher les projections de M sur les axes');
      S.bascule(g, 'vec', 'Vecteurs', true, 'Afficher les vecteurs vitesse');
      sortie = S.sortie(S.groupe());
      sortie.style.minWidth = '34ch';
      sortie.textContent = 'x = 0,0 m · y = 1,0 m · v = 6,4 m·s⁻¹';
      L.M = S.etiquette('\\mathrm{M}(t)', COUL.pos, 30, 'M(t)');
      L.x = S.etiquette('x(t)', COUL.pos, 28, 'x(t)');
      L.y = S.etiquette('y(t)', COUL.pos, 28, 'y(t)');
      L.v0 = S.etiquette('\\vec{v}_0', COUL.vit, 32, 'v₀');
      L.v = S.etiquette('\\vec{v}(t)', COUL.vit, 32, 'v(t)');
      L.i = S.etiquette('x\\ (\\mathrm{m})', 'rgba(255,255,255,0.85)', 24, 'x (m)');
      L.j = S.etiquette('y\\ (\\mathrm{m})', 'rgba(255,255,255,0.85)', 24, 'y (m)');
      // la durée dépend des curseurs : on la met à jour à chaque dessin (le moteur lit this.duree)
      this._S = S;
      Object.defineProperty(this, '_tvol', { get: function () { return self._S ? lancer(self._S).tvol : 1; } });
    },
    dessiner: function (S, t) {
      const ctx = S.ctx, k = S.k, P = lancer(S), tt = Math.min(t, P.tvol);
      /* --- fenêtre : elle ne dépend que de v₀ et de h (pas de l'angle α), pour comparer les lancers --- */
      const xMin = P.porteeMax < 5 ? -0.5 : -0.1 * P.porteeMax, xMax = P.porteeMax < 5 ? 5 : 1.1 * P.porteeMax;
      const yMin = -0.3 * P.hauteurMax, yMax = 1.2 * P.hauteurMax, z = S.zone;
      const ml = 44 * k, mb = 30 * k, zw = z.w - ml - 14 * k, zh = z.h - mb;
      const s = Math.min(zw / (xMax - xMin), zh / (yMax - yMin));       // même échelle en x et en y
      const ox = ml + (zw - (xMax - xMin) * s) / 2 - xMin * s, oy = z.y + (zh - (yMax - yMin) * s) / 2 + yMax * s;
      const X = (x) => ox + x * s, Y = (y) => oy - y * s;
      const x0 = X(xMin), x1 = X(xMax), y0 = Y(yMax), y1 = Y(yMin);

      /* --- sol, quadrillage, axes gradués --- */
      const gS = ctx.createLinearGradient(0, Y(0), 0, y1);
      gS.addColorStop(0, 'rgba(120,170,110,0.28)'); gS.addColorStop(1, 'rgba(120,170,110,0.04)');
      S.rect(x0, Y(0), x1 - x0, y1 - Y(0), gS, null, 0);
      const pas = pasRond(Math.max((xMax - xMin) / 9, (yMax - yMin) / 6), 1);
      for (let gx = Math.ceil(xMin / pas) * pas; gx <= xMax + 1e-9; gx += pas) S.ligne(X(gx), y0, X(gx), y1, '#fff', 1, 0.10);
      for (let gy = Math.ceil(yMin / pas) * pas; gy <= yMax + 1e-9; gy += pas) S.ligne(x0, Y(gy), x1, Y(gy), '#fff', 1, 0.10);
      S.ligne(x0, Y(0), x1, Y(0), '#fff', 2.4, 0.85);
      S.ligne(X(0), y0, X(0), y1, '#fff', 2.4, 0.85);
      for (let gx = Math.ceil(xMin / pas) * pas; gx <= xMax + 1e-9; gx += pas) {
        if (Math.abs(gx) < 1e-9) continue;
        S.ligne(X(gx), Y(0) - 5 * k, X(gx), Y(0) + 5 * k, '#fff', 1.6, 0.85);
        S.texte(nb(gx, pas < 1 ? 1 : 0), X(gx), Y(0) + 16 * k, 16, 'rgba(255,255,255,0.8)', 'center', false);
      }
      for (let gy = Math.ceil(yMin / pas) * pas; gy <= yMax + 1e-9; gy += pas) {
        if (Math.abs(gy) < 1e-9) continue;
        S.ligne(X(0) - 5 * k, Y(gy), X(0) + 5 * k, Y(gy), '#fff', 1.6, 0.85);
        S.texte(nb(gy, pas < 1 ? 1 : 0), X(0) - 9 * k, Y(gy), 16, 'rgba(255,255,255,0.8)', 'right', false);
      }
      S.place(L.i, x1 - 22 * k, Y(0) - 20 * k, 'r');
      S.place(L.j, X(0) + 12 * k, y0 + 14 * k, 'l');

      /* --- trajectoire : parabole complète (estompée), partie déjà parcourue (vive) --- */
      const pos = (u) => [P.vx * u, -0.5 * G * u * u + P.vy * u + P.h];
      const NB = 120;
      ctx.save();
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.strokeStyle = COUL.traj; ctx.lineWidth = 4.5 * k; ctx.globalAlpha = 0.28;
      ctx.beginPath();
      for (let i = 0; i <= NB; i++) { const q = pos(P.tvol * i / NB); i ? ctx.lineTo(X(q[0]), Y(q[1])) : ctx.moveTo(X(q[0]), Y(q[1])); }
      ctx.stroke();
      ctx.globalAlpha = 1; ctx.lineWidth = 4.5 * k; ctx.shadowColor = COUL.traj; ctx.shadowBlur = 8 * k;
      ctx.beginPath();
      const nbp = Math.max(2, Math.ceil(NB * tt / P.tvol));
      for (let i = 0; i <= nbp; i++) { const q = pos(tt * i / nbp); i ? ctx.lineTo(X(q[0]), Y(q[1])) : ctx.moveTo(X(q[0]), Y(q[1])); }
      ctx.stroke();
      ctx.restore();

      const M = pos(tt), mx = X(M[0]), my = Y(M[1]), vxt = P.vx, vyt = P.vy - G * tt;

      /* --- projections x(t) et y(t) --- */
      if (S.v.proj) {
        S.ligne(mx, my, mx, Y(0), COUL.pos, 2, 0.8, 7);
        S.ligne(mx, my, X(0), my, COUL.pos, 2, 0.8, 7);
        S.disque(mx, Y(0), 4.5 * k, COUL.pos, '#fff', 1, 1.4);
        S.disque(X(0), my, 4.5 * k, COUL.pos, '#fff', 1, 1.4);
        S.place(L.x, mx, Y(0) + 34 * k, 'c');
        if (X(0) > 96 * k) S.place(L.y, X(0) - 38 * k, my - 15 * k, 'r');
        else S.place(L.y, X(0) + 16 * k, my - 20 * k, 'l');      // écran étroit : à droite de l'axe
      } else { L.x.vu = false; L.y.vu = false; }

      /* --- vecteurs vitesse (au quart de leur norme, comme dans l'applet) --- */
      if (S.v.vec) {
        const a0 = [X(0), Y(P.h)], e0 = [X(P.vx / 4), Y(P.h + P.vy / 4)];
        S.fleche(a0[0], a0[1], e0[0], e0[1], COUL.vit, 4.5);
        const ux = e0[0] - a0[0], uy = e0[1] - a0[1], un = Math.hypot(ux, uy) || 1;
        S.place(L.v0, e0[0] + ux / un * 30 * k - 6 * k, e0[1] + uy / un * 24 * k, 'c');
        S.fleche(mx, my, X(M[0] + vxt / 4), Y(M[1] + vyt / 4), COUL.vit, 4.5);
        const tx = X(M[0] + vxt / 4) - mx, ty = Y(M[1] + vyt / 4) - my, tn = Math.hypot(tx, ty) || 1;
        S.place(L.v, mx + tx + tx / tn * 38 * k, my + ty + ty / tn * 22 * k, 'c');
      } else { L.v0.vu = false; L.v.vu = false; }

      /* --- point M et point de départ --- */
      S.disque(X(0), Y(P.h), 4.5 * k, '#fff', COUL.pos, 1, 2);
      S.disque(mx, my, 8 * k, COUL.pos, '#fff', 1, 2.4);
      S.place(L.M, mx + 16 * k, my + 30 * k, 'l');
      sortie.textContent = 'x = ' + fmt(M[0], 1) + ' m · y = ' + fmt(M[1], 1) + ' m · v = ' + fmt(Math.hypot(vxt, vyt), 1) + ' m·s⁻¹';
    }
  };
}

/* ====================================================================
 *  Scène 2 — 51 balles lancées dans toutes les directions : des paraboles
 * ==================================================================== */

function sceneParabole() {
  const V0 = 10, N = 50, R = 0.1, Y0 = 0.1, T_DEPART = 0.2, DUREE = 5;
  /** Position de la balle d'angle θ à la date t (chute libre ; elle reste collée au sol une fois tombée). */
  function balle(th, t) {
    const u = Math.max(0, t - T_DEPART), vy = V0 * Math.sin(th), vx = V0 * Math.cos(th);
    // date de contact avec le sol : y(τ) = Y0 + vy τ − g τ²/2 = 0
    const tc = (vy + Math.sqrt(vy * vy + 2 * G * Y0)) / G, tau = Math.min(u, tc);
    return [vx * tau, tau === tc ? 0 : Y0 + vy * tau - 0.5 * G * tau * tau];
  }
  return {
    alt: 'Cinquante et une balles sont lancées à 10 m par seconde dans toutes les directions : chacune décrit une parabole, et l\'ensemble des trajectoires dessine une gerbe de paraboles.',
    duree: DUREE,
    haut: 14,
    monde: { w: 24, h: 9, x0: -12 },
    construire: function (S) {
      S.aide('51 balles lancées à la même vitesse (10 m·s⁻¹), à partir du même point, dans des directions réparties tous les 7,2°');
      S.vitesse(S.groupe(), [0.5, 1, 2], 1);
    },
    dessiner: function (S, t) {
      const ctx = S.ctx, k = S.k, X = S.X, Y = (y) => S.Y(y + 1.2);
      /* sol : dalle brune, règle graduée au mètre */
      const gy = Y(0), pxm = S.L(1);
      S.rect(X(-11), gy, S.L(22), S.L(0.45), '#9C5A3A', null, 3 * k);
      S.ligne(X(-11), gy, X(11), gy, '#E8B48C', 2, 0.9);
      for (let x = -10; x <= 10; x++) {
        S.ligne(X(x), gy, X(x), gy + (x % 5 === 0 ? 10 : 5) * k, '#fff', 1.4, 0.55);
        if (x % 5 === 0) S.texte(x + ' m', X(x), gy + 24 * k, 15, 'rgba(255,255,255,0.7)', 'center', false);
      }
      /* trajectoires (traces) puis balles */
      const dt = 0.02;
      ctx.save();
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      for (let i = 0; i <= N; i++) {
        const th = 2 * Math.PI * i / N;
        ctx.strokeStyle = 'rgba(255,204,128,0.78)'; ctx.lineWidth = 1.6 * k;
        ctx.beginPath();
        for (let tau = 0; tau < t; tau += dt) { const q = balle(th, tau); tau ? ctx.lineTo(X(q[0]), Y(q[1])) : ctx.moveTo(X(q[0]), Y(q[1])); }
        const q1 = balle(th, t); ctx.lineTo(X(q1[0]), Y(q1[1]));
        ctx.stroke();
      }
      ctx.restore();
      const r = Math.max(3.2 * k, pxm * R * 1.1);
      for (let i = 0; i <= N; i++) {
        const q = balle(2 * Math.PI * i / N, t);
        S.disque(X(q[0]), Y(q[1]), r, '#FFCC80', 'rgba(255,255,255,0.9)', 1, 0.8 * k);
      }
      S.disque(X(0), Y(Y0), 3.2 * k, '#FFFFFF');                  // point de lancer
    }
  };
}

/* ====================================================================
 *  Scène 3 — Énergies d'une balle lancée (conservation de l'énergie mécanique)
 * ==================================================================== */

function sceneEnergies() {
  const M = 0.05, V0 = 15, AL = Math.PI / 3, G2 = 9.81, RB = 0.2;       // kg, m·s⁻¹, rad, m·s⁻², m
  const VX = V0 * Math.cos(AL), VY = V0 * Math.sin(AL);
  const T_VOL = 2 * VY / G2, PORTEE = VX * T_VOL, HMAX = VY * VY / (2 * G2) + RB;
  const T_ZOOM = 1.0, T_AXE = 3.0, E_MAX = 6;
  const L = {};
  let sortie, hPan = 0;
  const pos = (t) => { const u = Math.min(t, T_VOL); return [VX * u, -0.5 * G2 * u * u + VY * u + RB]; };
  const etat = (t) => {
    const u = Math.min(t, T_VOL), vy = VY - G2 * u, y = pos(t)[1];
    const Ec = 0.5 * M * (VX * VX + vy * vy), Epp = M * G2 * y;
    return { Ec: Ec, Epp: Epp, Em: Ec + Epp, vx: VX, vy: vy };
  };

  return {
    alt: 'Une balle est lancée à 15 mètres par seconde sous un angle de 60 degrés. À côté, les énergies cinétique, potentielle de pesanteur et mécanique se tracent en fonction du temps : l\'énergie mécanique reste constante.',
    duree: T_VOL + T_ZOOM,
    haut: 14,
    reserve: function (S) { const p = panneau(S, 0.95); hPan = Math.min(p.h * S.k, S.zone.h * 0.5 - 12 * S.k); return p.large ? 0 : hPan + 12 * S.k; },
    monde: { w: 10, h: 6 },
    construire: function (S) {
      S.aide('Balle de 50 g lancée à 15 m·s⁻¹ sous 60° · l\'énergie mécanique est conservée');
      S.vitesse(S.groupe(), [0.5, 1, 2], 1);
      sortie = S.sortie(S.groupe());
      sortie.style.minWidth = '40ch';
      sortie.textContent = 'Ec = 5,62 J · Epp = 0,10 J · Em = 5,72 J';
      L.c = S.etiquette('E_\\mathrm{c}', COUL.vit, 30, 'Ec');
      L.p = S.etiquette('E_\\mathrm{pp}', COUL.pos, 30, 'Epp');
      L.m = S.etiquette('E_\\mathrm{m}', COUL.force, 30, 'Em');
    },
    dessiner: function (S, t) {
      const ctx = S.ctx, k = S.k, p = panneau(S, 0.95), e = etat(t), z = S.zone;
      const pw = p.w * k, ph = p.large ? z.h : hPan;
      const px = p.large ? S.W - pw - 20 * k : (S.W - pw) / 2, py = p.large ? z.y : z.y - ph - 12 * k;
      /* --- région de la scène (à gauche du graphe en format paysage) --- */
      const rw = p.large ? px - 12 * k : S.W, rx = 0;
      const rcx = rx + rw / 2, rcy = z.y + z.h / 2;

      /* --- caméra : suit la balle ; après l'atterrissage, elle recule pour montrer toute la trajectoire --- */
      const u = borne((t - T_VOL) / T_ZOOM, 0, 1), w = u * u * (3 - 2 * u);
      const b = pos(t);
      const cx = b[0] + (PORTEE / 2 - b[0]) * w, cy = b[1] + (HMAX / 2 - b[1]) * w, range = 5 + 8 * w;
      const s = Math.min(rw, z.h) / (2 * range);
      const X = (x) => rcx + (x - cx) * s, Y = (y) => rcy - (y - cy) * s;

      /* --- quadrillage discret (mètres) qui défile : on perçoit le mouvement de la caméra --- */
      {
        ctx.save(); ctx.beginPath(); ctx.rect(rx, z.y, rw, z.h); ctx.clip();
        const gx0 = Math.floor(cx - rw / 2 / s) - 1, gx1 = Math.ceil(cx + rw / 2 / s) + 1;
        const gyA = Math.floor(cy - z.h / 2 / s) - 1, gyB = Math.ceil(cy + z.h / 2 / s) + 1;
        for (let x = gx0; x <= gx1; x++) S.ligne(X(x), z.y, X(x), z.y + z.h, '#fff', 1, x % 5 === 0 ? 0.13 : 0.05);
        for (let y = gyA; y <= gyB; y++) {
          if (y < 0) continue;
          S.ligne(rx, Y(y), rx + rw, Y(y), '#fff', 1, y % 5 === 0 ? 0.13 : 0.05);
          if (y % 5 === 0 && y > 0) S.texte(y + ' m', rx + 10 * k, Y(y) - 9 * k, 15, 'rgba(255,255,255,0.6)', 'left', false);
        }
        ctx.restore();
      }

      /* --- sol (plan teal), règle graduée au mètre --- */
      const gy = Y(0);
      if (gy < z.y + z.h + 40 * k) {
        const gS = ctx.createLinearGradient(0, gy, 0, gy + 160 * k);
        gS.addColorStop(0, 'rgba(0,150,140,0.55)'); gS.addColorStop(1, 'rgba(0,108,101,0.12)');
        ctx.save(); ctx.beginPath(); ctx.rect(rx, z.y, rw, z.h + 30 * k); ctx.clip();
        S.rect(rx, gy, rw, 400 * k, gS, null, 0);
        S.ligne(rx, gy, rx + rw, gy, '#7FE3D8', 2.4, 0.95);
        const x0 = Math.floor((cx - rw / 2 / s) / 1) - 1, x1 = Math.ceil(cx + rw / 2 / s) + 1, long = s < 24 ? 5 : 1;
        for (let x = x0; x <= x1; x++) {
          if (x % long) continue;
          S.ligne(X(x), gy, X(x), gy + (x % 5 === 0 ? 11 : 6) * k, '#fff', 1.6, 0.75);
          if (x % 5 === 0 && x >= 0) S.texte(x + ' m', X(x), gy + 28 * k, 16, 'rgba(255,255,255,0.78)', 'center', false);
        }
        ctx.restore();
      }
      /* --- trajectoire (trace), balle, vecteur vitesse --- */
      ctx.save();
      ctx.beginPath(); ctx.rect(rx, z.y, rw, z.h); ctx.clip();
      const tmax = Math.min(t, T_VOL);
      ctx.strokeStyle = '#FF7B6B'; ctx.lineWidth = 2.6 * k; ctx.lineJoin = 'round'; ctx.setLineDash([]);
      ctx.beginPath();
      for (let tau = 0; tau <= tmax + 1e-9; tau += 0.02) { const q = pos(tau); tau ? ctx.lineTo(X(q[0]), Y(q[1])) : ctx.moveTo(X(q[0]), Y(q[1])); }
      ctx.stroke();
      const bx = X(b[0]), by = Y(b[1]);
      const vn = Math.hypot(e.vx, e.vy), dx = e.vx / vn * 2, dy = e.vy / vn * 2;
      S.fleche(bx, by, bx + dx * s, by - dy * s, COUL.vit, 3.6);
      S.disque(bx, by, Math.max(5 * k, RB * s), '#FF4D4D', '#fff', 1, 2);
      ctx.restore();

      /* --- graphe des énergies --- */
      const fd = ctx.createLinearGradient(0, py, 0, py + ph);
      fd.addColorStop(0, 'rgba(10,22,42,0.84)'); fd.addColorStop(1, 'rgba(10,22,42,0.66)');
      S.rect(px, py, pw, ph, fd, 'rgba(255,255,255,0.22)', 12 * k);
      const ml = 52 * k, mt = 48 * k, mr = 22 * k, mb = 46 * k;
      const gx0 = px + ml, gy0 = py + mt, gw = pw - ml - mr, gh = ph - mt - mb;
      const GX = (tt) => gx0 + gw * tt / T_AXE, GY = (E) => gy0 + gh * (1 - E / E_MAX);
      S.texte('Énergie (J)', px + 14 * k, py + 20 * k, 19, '#E8F1FF', 'left', false);
      for (let tt = 0; tt <= T_AXE + 1e-9; tt += 0.5) {
        S.ligne(GX(tt), GY(0), GX(tt), GY(E_MAX), '#fff', 1, 0.14);
        S.texte(fmt(tt, tt % 1 ? 1 : 0), GX(tt), GY(0) + 16 * k, 16, 'rgba(255,255,255,0.85)', 'center', false);
      }
      for (let E = 0; E <= E_MAX; E++) {
        S.ligne(GX(0), GY(E), GX(T_AXE), GY(E), '#fff', 1, 0.14);
        S.texte(String(E), GX(0) - 8 * k, GY(E), 16, 'rgba(255,255,255,0.85)', 'right', false);
      }
      S.fleche(GX(0), GY(0), GX(T_AXE) + 15 * k, GY(0), 'rgba(255,255,255,0.85)', 2);
      S.fleche(GX(0), GY(0), GX(0), GY(E_MAX) - 15 * k, 'rgba(255,255,255,0.85)', 2);
      S.texte('t (s)', GX(T_AXE), GY(0) + 35 * k, 18, 'rgba(255,255,255,0.9)', 'right');
      const tf = Math.min(t, T_VOL);
      ctx.save();
      ctx.beginPath(); ctx.rect(gx0 - 2 * k, gy0 - 4 * k, gw + 4 * k, gh + 8 * k); ctx.clip();
      ctx.lineWidth = 3.6 * k; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      [['Ec', COUL.vit], ['Epp', COUL.pos], ['Em', COUL.force]].forEach(function (c) {
        ctx.strokeStyle = c[1]; ctx.beginPath();
        for (let tau = 0; tau <= tf + 1e-9; tau += 0.02) { const E = etat(tau)[c[0]]; tau ? ctx.lineTo(GX(tau), GY(E)) : ctx.moveTo(GX(tau), GY(E)); }
        ctx.stroke();
        S.disque(GX(tf), GY(e[c[0]]), 5 * k, c[1], '#fff', 1, 1.4);
      });
      ctx.restore();
      /* légende */
      S.place(L.c, px + pw * 0.56, py + 22 * k, 'l');
      S.place(L.p, px + pw * 0.70, py + 22 * k, 'l');
      S.place(L.m, px + pw * 0.86, py + 22 * k, 'l');
      S.disque(px + pw * 0.56 - 10 * k, py + 22 * k, 4 * k, COUL.vit);
      S.disque(px + pw * 0.70 - 10 * k, py + 22 * k, 4 * k, COUL.pos);
      S.disque(px + pw * 0.86 - 10 * k, py + 22 * k, 4 * k, COUL.force);
      sortie.textContent = 'Ec = ' + fmt(e.Ec, 2) + ' J · Epp = ' + fmt(e.Epp, 2) + ' J · Em = ' + fmt(e.Em, 2) + ' J';
    }
  };
}


/* ====================================================================
 *  Scène 4 — Le service au volley (même situation que sur la page de cours)
 * ==================================================================== */

function sceneServiceVolley() {
  const HH = 3.5, HN = 2.40, LC = 18, RB = 0.1;            // hauteur de frappe, hauteur du filet, longueur du terrain, rayon de la balle (m)
  let sortie;
  /** Grandeurs du service pour la vitesse v0 (vitesse initiale horizontale : z(x) = h − g x² / (2 v0²)). */
  function service(v0) {
    const z = (x) => HH - G / (2 * v0 * v0) * x * x;
    const zNet = z(LC / 2), xs = v0 * Math.sqrt(2 * (HH - RB) / G);
    const ok1 = zNet > HN + RB, ok2 = xs < LC;
    const xEnd = ok1 ? xs : LC / 2 - RB;                    // le ballon s'arrête au filet s'il le touche, sinon au sol
    return { z: z, zNet: zNet, xs: xs, ok1: ok1, ok2: ok2, xEnd: xEnd, T: xEnd / v0 };
  }
  return {
    alt: 'Un joueur de volley frappe la balle à 3,50 mètres de hauteur avec une vitesse horizontale réglable. Le ballon décrit une portion de parabole : il passe ou non au-dessus du filet de 2,40 mètres, situé à mi-terrain, et retombe ou non dans les limites du terrain de 18 mètres.',
    get duree() { return this._S ? service(this._S.v.v0).T : 1; },
    haut: 14,
    monde: { w: 22, h: 4.9, x0: -1.2 },
    construire: function (S) {
      this._S = S;
      S.aide('Service au volley : le ballon part de 3,50 m de haut, à l\'horizontale, du fond du terrain (18 m) · filet à 2,40 m · rayon du ballon : 10 cm');
      S.curseur(S.groupe(), { cle: 'v0', label: 'Vitesse du service v₀', nom: 'Vitesse du service v zéro en mètres par seconde', min: 12, max: 28, pas: 0.1, val: 17, fmt: (x) => fmt(x) + ' m·s⁻¹' });
      sortie = S.sortie(S.groupe());
      sortie.style.whiteSpace = 'normal'; sortie.style.maxWidth = '44em'; sortie.style.textAlign = 'center'; sortie.style.minWidth = '30em';
      sortie.textContent = ' ';
    },
    dessiner: function (S, t) {
      const ctx = S.ctx, k = S.k, v0 = S.v.v0, P = service(v0), X = S.X, Y = (y) => S.Y(y + 0.55), s = S.s;
      const COL_OK = '#61D836', COL_KO = '#FF968D';

      /* --- sol : parquet, aire de jeu (orange), lignes de fond et de fin de terrain --- */
      const gy = Y(0), bas = Math.min(S.zone.y + S.zone.h + 6 * k, gy + 96 * k);
      const parquet = ctx.createLinearGradient(0, gy, 0, bas);
      parquet.addColorStop(0, '#B07C3F'); parquet.addColorStop(1, '#5E3F20');
      S.rect(0, gy, S.W, Math.max(0, bas - gy), parquet, null, 0);
      ctx.save(); ctx.strokeStyle = 'rgba(255,220,160,0.14)'; ctx.lineWidth = 1 * k;
      for (let px = -20; px < S.W + 40; px += 46 * k) { ctx.beginPath(); ctx.moveTo(px, gy + 1); ctx.lineTo(px - 22 * k, bas); ctx.stroke(); }
      ctx.restore();
      S.rect(X(0), gy, LC * s, 4 * k, '#F97316', null, 0);
      [0, LC].forEach(function (xl) { S.rect(X(xl) - 2 * k, gy, 4 * k, 9 * k, '#FFFFFF', null, 0); });
      S.texte('ligne de fond', Math.max(60 * k, X(0)), gy + 26 * k, 15, 'rgba(255,240,215,0.9)', 'center', false);
      S.texte('fin du terrain (18 m)', Math.min(S.W - 80 * k, X(LC)), gy + 26 * k, 15, 'rgba(255,240,215,0.9)', 'center', false);

      /* --- filet : poteau, maillage, bande blanche (le haut de la bande est à 2,40 m) --- */
      const xn = X(LC / 2), ytop = Y(HN), ybot = Y(HN - 1.0);
      S.rect(xn - 2.5 * k, ytop, 5 * k, gy - ytop, '#94A3B8', null, 0);
      ctx.save(); ctx.strokeStyle = 'rgba(226,232,240,0.55)'; ctx.lineWidth = 0.9 * k;
      for (let yy = ybot; yy >= ytop; yy -= 5 * k) { ctx.beginPath(); ctx.moveTo(xn - 3.5 * k, yy); ctx.lineTo(xn + 3.5 * k, yy); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(xn - 3.5 * k, ytop); ctx.lineTo(xn - 3.5 * k, ybot); ctx.moveTo(xn + 3.5 * k, ytop); ctx.lineTo(xn + 3.5 * k, ybot); ctx.stroke();
      ctx.restore();
      S.rect(xn - 5 * k, ytop, 10 * k, 6 * k, '#F8FAFC', '#94A3B8', 0);

      /* --- cotes : 2,40 m (filet) et h = 3,50 m (frappe) --- */
      function cote(x, y0, y1, txt) {
        S.ligne(x, y0, x, y1, 'rgba(255,255,255,0.75)', 1.4);
        const sg = y1 < y0 ? -1 : 1;
        [[y0, sg], [y1, -sg]].forEach(function (p) {
          ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath();
          ctx.moveTo(x, p[0]); ctx.lineTo(x - 4 * k, p[0] + p[1] * 8 * k); ctx.lineTo(x + 4 * k, p[0] + p[1] * 8 * k); ctx.closePath(); ctx.fill();
        });
        ctx.save(); ctx.translate(x - 9 * k, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2);
        S.texte(txt, 0, 0, 16, 'rgba(255,255,255,0.92)', 'center', false);
        ctx.restore();
      }
      cote(xn - 16 * k, gy, ytop, '2,40 m');
      cote(X(-0.55), gy, Y(HH), 'h = 3,50 m');

      /* --- trajectoire (pointillés : verte si le service est réussi, rose sinon) --- */
      const bon = P.ok1 && P.ok2, coul = bon ? COL_OK : COL_KO;
      ctx.save();
      ctx.strokeStyle = coul; ctx.lineWidth = 2.4 * k; ctx.setLineDash([7 * k, 5 * k]); ctx.lineCap = 'round';
      ctx.beginPath();
      for (let x = 0; x <= P.xEnd + 1e-9; x += 0.1) x ? ctx.lineTo(X(x), Y(P.z(x))) : ctx.moveTo(X(x), Y(P.z(x)));
      ctx.lineTo(X(P.xEnd), Y(P.z(P.xEnd)));
      ctx.stroke(); ctx.restore();
      S.disque(X(P.xEnd), Y(P.ok1 ? 0 : P.z(P.xEnd)), 4 * k, coul);        // point d'arrivée : sol ou filet

      /* --- ballon (motif de volley qui tourne) et son ombre --- */
      const ts = Math.min(t, P.T), xb = v0 * ts, zb = P.z(xb), bx = X(xb), by = Y(zb), R = Math.max(7 * k, RB * s * 1.7);
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,' + (0.18 + 0.2 * (1 - zb / HH)) + ')';
      ctx.beginPath(); ctx.ellipse(bx, gy + 3 * k, R * (1.4 - 0.5 * zb / HH), R * 0.32, 0, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
      const bg = ctx.createRadialGradient(bx - R * 0.35, by - R * 0.35, R * 0.1, bx, by, R);
      bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(1, '#D5DEE9');
      S.disque(bx, by, R, bg);
      ctx.save(); ctx.beginPath(); ctx.arc(bx, by, R, 0, 2 * Math.PI); ctx.clip();
      const rot = xb * 1.8; ctx.lineWidth = R * 0.42;
      [['#FACC15', 0], ['#2563EB', 2.1]].forEach(function (c) {
        ctx.strokeStyle = c[0]; ctx.beginPath();
        ctx.arc(bx + R * Math.cos(rot + c[1]) * 0.9, by + R * Math.sin(rot + c[1]) * 0.9, R * 0.95, 0, 2 * Math.PI); ctx.stroke();
      });
      ctx.restore();
      S.disque(bx, by, R, null, '#475569', 1, 1.2);

      /* --- verdict --- */
      sortie.style.color = bon ? COL_OK : COL_KO;
      sortie.textContent = !P.ok1 ? 'Le ballon touche le filet : à 9 m, son centre est à ' + fmt(P.zNet, 2) + ' m (il faudrait plus de 2,50 m).'
        : (!P.ok2 ? 'Le ballon passe le filet mais sort du terrain : il touche le sol à ' + fmt(P.xs, 1) + ' m du serveur.'
          : 'Service réussi : le ballon passe le filet (centre à ' + fmt(P.zNet, 2) + ' m) et retombe à ' + fmt(P.xs, 1) + ' m.');
    }
  };
}

/* ====================================================================
 *  Scène 5 — Les équations horaires x(t) et z(t) en graphe, avec le curseur de temps
 *  (version interactive de l'image de la diapositive précédente)
 * ==================================================================== */

function sceneEquationsHoraires() {
  const COUL_X = COUL.pos, COUL_Z = '#6EE7C8';              // x(t) : bleu du cours ; z(t) : turquoise, comme sur l'image
  const L = {};
  let sortie;

  /** Grandeurs du lancer : x(t) = (v₀ cos α) t ; z(t) = −g t²/2 + (v₀ sin α) t + h. */
  function lancer(S) {
    const v0 = S.v.v0, al = S.v.alpha * Math.PI / 180, h = S.v.h;
    const vx = v0 * Math.cos(al), vz0 = v0 * Math.sin(al);
    const tvol = Math.max(0.05, (vz0 + Math.sqrt(vz0 * vz0 + 2 * G * h)) / G);
    const zmax = h + (vz0 > 0 ? vz0 * vz0 / (2 * G) : 0);
    return { vx: vx, vz0: vz0, h: h, tvol: tvol, portee: vx * tvol, zmax: zmax, ta: vz0 > 0 ? vz0 / G : 0 };
  }
  return {
    alt: 'Graphes des équations horaires d\'un lancer, l\'un au-dessus de l\'autre : l\'abscisse x(t) est une droite, la hauteur z(t) est une parabole tournée vers le bas. Un curseur de temps déplace un point sur chaque courbe, avec la tangente qui donne la composante de la vitesse.',
    get duree() { return this._S ? lancer(this._S).tvol : 1; },
    haut: 14,
    monde: { w: 10, h: 6 },
    construire: function (S) {
      this._S = S;
      S.aide('x(t) est une fonction affine (pente v₀ cos α) · z(t) est un polynôme du second degré (z(0) = h) · la pente de chaque tangente est la composante de la vitesse');
      S.curseur(S.groupe(), { cle: 'v0', label: 'Vitesse v₀', nom: 'Vitesse initiale v zéro en mètres par seconde', min: 0, max: 20, pas: 0.1, val: 6.4, fmt: (x) => fmt(x) + ' m·s⁻¹' });
      S.curseur(S.groupe(), { cle: 'alpha', label: 'Angle α', nom: 'Angle de lancer alpha en degrés', min: 0, max: 90, pas: 1, val: 58, fmt: (x) => Math.round(x) + '°' });
      S.curseur(S.groupe(), { cle: 'h', label: 'Hauteur h', nom: 'Hauteur de lancer h en mètres', min: 0, max: 5, pas: 0.1, val: 1, fmt: (x) => fmt(x) + ' m' });
      S.bascule(S.groupe(), 'tan', 'Tangentes', true, 'Afficher les tangentes aux courbes (leur pente est la composante de la vitesse)');
      sortie = S.sortie(S.groupe());
      sortie.style.whiteSpace = 'normal'; sortie.style.maxWidth = '44em'; sortie.style.textAlign = 'center'; sortie.style.minWidth = '30ch';
      sortie.textContent = 'x = 0,0 m · z = 1,0 m · vx = 3,4 m·s⁻¹ · vz = 5,4 m·s⁻¹';
      L.x = S.etiquette('x(t)', COUL_X, 32, 'x(t)');
      L.z = S.etiquette('z(t)', COUL_Z, 32, 'z(t)');
      L.h = S.etiquette('h', COUL_Z, 30, 'h');
    },
    dessiner: function (S, t) {
      const ctx = S.ctx, k = S.k, P = lancer(S), tt = Math.min(t, P.tvol), z = S.zone;
      /* --- deux graphes l'un sur l'autre, qui partagent l'axe des dates : x(t) en haut, z(t) en bas --- */
      const ml = 66 * k, mr = 34 * k, mt = 40 * k, mb = 46 * k, ecart = 36 * k;
      const gx0 = ml, gw = z.w - ml - mr, hGraph = (z.h - mt - mb - ecart) / 2;
      const TM = P.tvol * 1.08;
      const GX = (u) => gx0 + gw * u / TM;
      const xt = (u) => P.vx * u, zt = (u) => -0.5 * G * u * u + P.vz0 * u + P.h;
      const X1 = xt(tt), Z1 = zt(tt), vz = P.vz0 - G * tt;
      const pt = pasRond(TM, 6);
      const gH = { y0: z.y + mt, h: hGraph, YM: Math.max(P.portee, 0.5) * 1.12, f: xt, c: COUL_X, nom: 'x', v: X1, pente: P.vx, bas: false };
      const gB = { y0: z.y + mt + hGraph + ecart, h: hGraph, YM: Math.max(P.zmax, 0.5) * 1.12, f: zt, c: COUL_Z, nom: 'z', v: Z1, pente: vz, bas: true };

      function graphe(g) {
        const GY = (v) => g.y0 + g.h * (1 - v / g.YM), py = pasRond(g.YM, 3);
        /* quadrillage et graduations */
        for (let u = 0; u <= TM + 1e-9; u += pt) {
          S.ligne(GX(u), GY(0), GX(u), GY(g.YM), '#fff', 1, 0.12);
          if (g.bas && u > 1e-9) S.texte(nb(u, pt < 1 ? (pt < 0.1 ? 2 : 1) : 0), GX(u), GY(0) + 18 * k, 17, 'rgba(255,255,255,0.8)', 'center', false);
        }
        for (let v = 0; v <= g.YM + 1e-9; v += py) {
          S.ligne(GX(0), GY(v), GX(TM), GY(v), '#fff', 1, 0.12);
          if (v > 1e-9 && !(g.bas && P.h > 0.05 && Math.abs(v - P.h) < 0.4 * py)) S.texte(nb(v, py < 1 ? 1 : 0), GX(0) - 10 * k, GY(v), 17, 'rgba(255,255,255,0.8)', 'right', false);
        }
        S.fleche(GX(0), GY(0), GX(TM) + 18 * k, GY(0), 'rgba(255,255,255,0.85)', 2.4);
        S.fleche(GX(0), GY(0), GX(0), GY(g.YM) - 14 * k, 'rgba(255,255,255,0.85)', 2.4);
        S.texte(g.nom, GX(0) + 14 * k, GY(g.YM) - 10 * k, 24, g.c, 'left');
        S.texte('(m)', GX(0) + 34 * k, GY(g.YM) - 10 * k, 18, 'rgba(255,255,255,0.8)', 'left', false);
        if (g.bas) {
          S.texte('t (s)', GX(TM) + 18 * k, GY(0) + 30 * k, 20, 'rgba(255,255,255,0.9)', 'right');
          S.texte('O', GX(0) - 12 * k, GY(0) + 18 * k, 20, 'rgba(255,255,255,0.8)', 'center', false);
        }
        /* courbe : tracé complet estompé, partie déjà parcourue vive */
        const NB = 140;
        ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.rect(GX(0) - 2 * k, g.y0 - 6 * k, gw + 4 * k, g.h + 12 * k); ctx.clip();
        ctx.strokeStyle = g.c; ctx.lineWidth = 4.5 * k; ctx.globalAlpha = 0.28;
        ctx.beginPath();
        for (let i = 0; i <= NB; i++) { const u = P.tvol * i / NB; i ? ctx.lineTo(GX(u), GY(g.f(u))) : ctx.moveTo(GX(u), GY(g.f(u))); }
        ctx.stroke();
        ctx.globalAlpha = 1; ctx.shadowColor = g.c; ctx.shadowBlur = 8 * k;
        const n = Math.max(2, Math.ceil(NB * tt / P.tvol));
        ctx.beginPath();
        for (let i = 0; i <= n; i++) { const u = tt * i / n; i ? ctx.lineTo(GX(u), GY(g.f(u))) : ctx.moveTo(GX(u), GY(g.f(u))); }
        ctx.stroke();
        ctx.restore();
        /* projection du point sur l'axe des ordonnées */
        S.ligne(GX(0), GY(g.v), GX(tt), GY(g.v), g.c, 1.6, 0.55, 6);
        S.disque(GX(0), GY(g.v), 4 * k, g.c, '#fff', 1, 1.2);
        /* tangente : sa pente est la composante de la vitesse */
        if (S.v.tan) {
          const dt = TM * 0.14;
          ctx.save(); ctx.beginPath(); ctx.rect(GX(0), g.y0 - 6 * k, gw, g.h + 12 * k); ctx.clip();
          S.ligne(GX(tt - dt), GY(g.v - g.pente * dt), GX(tt + dt), GY(g.v + g.pente * dt), g.c, 2.6, 0.95);
          ctx.restore();
        }
        return GY;
      }
      const GYh = graphe(gH), GYb = graphe(gB);

      /* h : ordonnée à l'origine de z(t) */
      if (P.h > 0.05) {
        S.ligne(GX(0), GYb(P.h), GX(P.tvol * 0.12), GYb(P.h), COUL_Z, 1.6, 0.5, 6);
        S.place(L.h, GX(0) - 30 * k, GYb(P.h), 'c');
      }
      S.place(L.x, GX(P.tvol * 0.8), GYh(xt(P.tvol * 0.8)) - 26 * k, 'c');
      S.place(L.z, GX(P.tvol * 0.8) + 14 * k, GYb(zt(P.tvol * 0.8)) - 22 * k, 'c');

      /* curseur de temps : une seule verticale pointillée, d'un graphe à l'autre */
      S.ligne(GX(tt), GYh(xt(tt)), GX(tt), GYb(0), '#fff', 1.6, 0.7, 6);
      S.disque(GX(tt), GYb(0), 4.5 * k, '#fff', null);
      S.disque(GX(tt), GYh(X1), 7.5 * k, COUL_X, '#fff', 1, 2.2);
      S.disque(GX(tt), GYb(Z1), 7.5 * k, COUL_Z, '#fff', 1, 2.2);

      sortie.textContent = 'x = ' + fmt(X1, 1) + ' m · z = ' + fmt(Z1, 1) + ' m · vx = ' + fmt(P.vx, 1) + ' m·s⁻¹ · vz = ' + fmt(vz, 1) + ' m·s⁻¹';
    }
  };
}

/* ====================================================================
 *  Scène 6 — LINAC : principe de l'accélérateur linéaire (exercice LINAC)
 *  Données de l'exercice : U = 2,00 MV, f = 25,0 MHz (T/2 = 20,0 ns), d = 10,0 cm, proton parti au repos.
 *  Les longueurs des tubes sont calculées comme dans le corrigé (tube 1 : 19,2 cm).
 * ==================================================================== */

function sceneLinac() {
  const QE = 1.60e-19, MP = 1.67e-27, U = 2.00e6, D = 0.100, F = 25.0e6, T2 = 0.5 / F;   // T/2 = 20 ns
  const A = QE * U / (MP * D);                       // accélération dans une cavité (E = U/d)
  const NS = 4;                                      // ralenti : 1 s d'animation = 4 ns
  const T_FIN = 60;                                  // ns : après 3 accélérations, le proton arrive à la cavité 4
  const ROUGE = '#FF4D5E', BLEU = '#3D8BFF', CHAMP = '#3EE6B5', COUL_U = '#FFD166', PROTON = '#EB53A0';
  /* cavité i : de c[i] à c[i] + d ; tube i : de c[i] + d à c[i] + d + L[i] ; v[i] : vitesse dans le tube i */
  const c = [], L = [], v = [0], tc = [];
  let xx = 0;
  for (let i = 1; i <= 4; i++) {
    v[i] = Math.sqrt(v[i - 1] * v[i - 1] + 2 * QE * U / MP);       // théorème de l'énergie cinétique : +eU par cavité
    tc[i] = 2 * D / (v[i - 1] + v[i]);                              // durée de traversée de la cavité (vitesse affine)
    c[i] = xx; L[i] = v[i] * (T2 - tc[i]);                          // cavité + tube parcourus en T/2
    xx += D + L[i];
  }
  const XMIN = -0.72, XMAX = 1.86;                   // fenêtre du schéma (m)
  /** u(t) : +U sur [0 ; T/2[, −U sur [T/2 ; T[, etc. */
  const signeU = (tns) => (Math.floor(tns / 20 + 1e-9) % 2 === 0 ? 1 : -1);
  /** Position et vitesse du proton à la date t (ns). */
  function etat(tns) {
    const t = tns * 1e-9, k = Math.min(3, Math.floor(t / T2 + 1e-9)), tau = Math.max(0, t - k * T2), i = k + 1;
    if (tau < tc[i]) return { x: c[i] + v[k] * tau + 0.5 * A * tau * tau, v: v[k] + A * tau, ou: 'cav', i: i };
    return { x: c[i] + D + v[i] * (tau - tc[i]), v: v[i], ou: 'tube', i: i, reste: (T2 - tau) * 1e9 };
  }
  const Lb = { E: [] };
  let sortie;

  return {
    alt: 'Accélérateur linéaire : un générateur de tension alternative en créneau est relié alternativement aux tubes. Les tubes reliés à la borne positive sont en rouge, les autres en bleu. Dans chaque cavité, le champ électrique va du rouge vers le bleu. Le proton est accéléré dans les cavités, garde une vitesse constante dans les tubes, et la tension bascule chaque fois qu\'il sort d\'un tube.',
    duree: T_FIN / NS,
    haut: 50,
    monde: { w: 10, h: 6 },
    lectureT: (tS) => 't = ' + fmt(Math.min(T_FIN, tS * NS), 1) + ' ns',
    construire: function (S) {
      S.aide('Ralenti : 1 s d\'animation ≈ 4 ns · le proton part de la source au repos');
      S.vitesse(S.groupe(), [0.5, 1, 2], 1);
      sortie = S.sortie(S.groupe());
      sortie.style.minWidth = '30ch';
      sortie.textContent = 'v = 0,00×10⁷ m·s⁻¹ · Ec = 0,00 MeV';
      for (let i = 1; i <= 4; i++) Lb.E[i] = S.etiquette('\\vec{E}', CHAMP, 24, 'E');
      Lb.u = S.etiquette('u(t)', COUL_U, 24, 'u(t)');
      Lb.uG = S.etiquette('u(t)', COUL_U, 22, 'u(t)');
      Lb.v = S.etiquette('\\vec{v}', COUL.vit, 22, 'v');
    },
    dessiner: function (S, tS) {
      const ctx = S.ctx, z = S.zone, tns = Math.min(T_FIN, tS * NS), su = signeU(tns), e = etat(tns);
      // facteur des textes et traits : celui du moteur (téléphone), mais limité par la largeur, car le schéma est très large
      const k = Math.min(S.k, Math.max(1, S.W / 800));
      const col = (j) => (((j % 2) === 0) === (su > 0) ? ROUGE : BLEU);      // élément j : 0 = source, i = tube i
      const ANC = { c: '-50%,-50%', l: '0,-50%', r: '-100%,-50%' };
      const place = (et, x, y, anc) => { et.vu = true; et.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + k.toFixed(3) + ') translate(' + ANC[anc] + ')'; };
      const police = (t) => (t * k) + 'px "Times New Roman", serif';
      const largeur = (txt, t) => { ctx.save(); ctx.font = police(t); const w = ctx.measureText(txt).width; ctx.restore(); return w; };
      const titre = S.W < 900 * k ? 'Principe du LINAC (exercice)' : 'Principe de l’accélérateur linéaire de l’exercice LINAC';
      S.texte(titre, S.W / 2, z.y - 24 * S.k, 24 * k / S.k, '#fff', 'center', false);

      /* ---------------- chronogramme u(t) ---------------- */
      const hc = Math.min(160 * k, z.h * 0.3), pw = Math.min(z.w * 0.94, 980 * k), px = (S.W - pw) / 2, py = z.y;
      S.rect(px, py, pw, hc, 'rgba(10,22,42,0.78)', 'rgba(255,255,255,0.2)', 12 * k);
      const ml = 100 * k, mr = 34 * k, mt = 26 * k, mb = 40 * k, TMAX = 64;
      const gx0 = px + ml, gw = pw - ml - mr, gyc = py + mt + (hc - mt - mb) / 2, ga = (hc - mt - mb) / 2;
      const GX = (t) => gx0 + gw * t / TMAX, GY = (sg) => gyc - sg * ga;
      const T = (txt, x, y, t, coul, anc, ital) => S.texte(txt, x, y, t * k / S.k, coul, anc, ital);   // texte à l'échelle k
      for (let i = 1; i <= 4; i++) {                     // le proton est dans une cavité : bande verte
        const t0 = 20 * (i - 1), t1 = Math.min(TMAX, t0 + tc[i] * 1e9);
        S.rect(GX(t0), py + 8 * k, GX(t1) - GX(t0), hc - 8 * k - mb + 6 * k, CHAMP, null, 0, 0.16);
        T('cavité ' + i, GX(t0) + 4 * k, py + 17 * k, 13, CHAMP, 'left', false);
      }
      S.ligne(gx0, gyc, gx0 + gw + 14 * k, gyc, '#fff', 1.6 * k / S.k, 0.7);
      T('t', gx0 + gw + 22 * k, gyc, 18, '#fff', 'center');
      T('+U', gx0 - 10 * k, GY(1), 17, ROUGE, 'right', false);
      T('−U', gx0 - 10 * k, GY(-1), 17, BLEU, 'right', false);
      T('0', gx0 - 10 * k, gyc, 16, 'rgba(255,255,255,0.8)', 'right', false);
      place(Lb.u, px + 12 * k, py + 20 * k, 'l');
      [[20, 'T/2'], [40, 'T'], [60, '3T/2']].forEach(function (q) {
        S.ligne(GX(q[0]), GY(1), GX(q[0]), GY(-1) + 6 * k, '#fff', k / S.k, 0.25, 5);
        T(q[1], GX(q[0]), py + hc - mb + 14 * k, 16, '#fff', 'center');
        T(q[0] + ' ns', GX(q[0]), py + hc - mb + 31 * k, 13, 'rgba(255,255,255,0.6)', 'center', false);
      });
      function creneau(tA, tB, alpha, ep) {
        ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = COUL_U; ctx.lineWidth = ep * k; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(GX(tA), GY(signeU(tA)));
        for (let tb = 20 * Math.floor(tA / 20 + 1e-9) + 20; tb < tB; tb += 20) { ctx.lineTo(GX(tb), GY(signeU(tb - 0.01))); ctx.lineTo(GX(tb), GY(signeU(tb))); }
        ctx.lineTo(GX(tB), GY(signeU(Math.max(tA, tB - 1e-6)))); ctx.stroke(); ctx.restore();
      }
      creneau(0, TMAX, 0.28, 2.4);
      if (tns > 0) creneau(0, tns, 1, 3.4);
      S.ligne(GX(tns), py + 8 * k, GX(tns), py + hc - mb + 4 * k, '#fff', 1.6 * k / S.k, 0.85);
      S.disque(GX(tns), GY(su), 6 * k, COUL_U, '#fff', 1, 1.6 * k / S.k);

      /* ---------------- schéma de l'accélérateur ---------------- */
      const th = 34 * k, ep = 2.6 * k / S.k;
      const hTxt = 76 * k;                                // légende + explication (deux lignes) sous le schéma
      const libre = z.y + z.h - (py + hc) - 14 * k;
      const wo = Math.max(th + 34 * k, Math.min(118 * k, (libre - hTxt - 16 * k) / 2));
      const hBloc = 2 * wo + 16 * k + hTxt;
      const ym = py + hc + 14 * k + Math.max(0, (libre - hBloc) / 2) + wo;
      const s = z.w * 0.97 / (XMAX - XMIN), X = (m) => (S.W - (XMAX - XMIN) * s) / 2 + (m - XMIN) * s;
      const xg = X(-0.43), xs0 = X(-0.13), xs1 = X(-0.015), xfin = X(XMAX), rg = 24 * k;
      const att = (i, f) => X(c[i] + D + f * L[i]);     // point d'attache d'un fil sur le tube i
      const fil = (x1, y1, x2, y2, coul) => S.ligne(x1, y1, x2, y2, coul, ep, 0.95);
      /* fils : borne du haut → source, tube 2, tube 4 ; borne du bas → tubes 1 et 3 */
      const cH = col(0), cB = col(1), x4 = X(1.80), xp4 = X(1.83);
      fil(xg, ym - rg, xg, ym - wo, cH); fil(xg, ym - wo, xp4, ym - wo, cH); S.ligne(xp4, ym - wo, xfin, ym - wo, cH, ep, 0.6, 6);
      fil((xs0 + xs1) / 2, ym - wo, (xs0 + xs1) / 2, ym - th * 0.85, cH);
      fil(att(2, 0.75), ym - wo, att(2, 0.75), ym - th, cH);
      fil(x4, ym - wo, x4, ym - th, cH);
      fil(xg, ym + rg, xg, ym + wo, cB); fil(xg, ym + wo, xp4, ym + wo, cB); S.ligne(xp4, ym + wo, xfin, ym + wo, cB, ep, 0.6, 6);
      fil(att(1, 0.75), ym + wo, att(1, 0.75), ym + th, cB);
      fil(att(3, 0.75), ym + wo, att(3, 0.75), ym + th, cB);
      [[(xs0 + xs1) / 2, ym - wo], [att(2, 0.75), ym - wo], [x4, ym - wo], [att(1, 0.75), ym + wo], [att(3, 0.75), ym + wo]]
        .forEach(function (q) { S.disque(q[0], q[1], 3.6 * k, '#fff'); });
      /* générateur de tension alternative */
      S.disque(xg, ym, rg, '#0b1428', '#fff', 1, 2.4 * k / S.k);
      ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.4 * k; ctx.beginPath();
      for (let q = -1; q <= 1.0001; q += 0.05) { const xq = xg + q * rg * 0.6, yq = ym - Math.sin(q * Math.PI) * rg * 0.3; q > -1 ? ctx.lineTo(xq, yq) : ctx.moveTo(xq, yq); }
      ctx.stroke(); ctx.restore();
      const xa = xg - rg - 14 * k;
      S.fleche(xa, ym + rg, xa, ym - rg, COUL_U, 2.6 * k / S.k);
      place(Lb.uG, xa - 6 * k, ym - 11 * k, 'r');
      T(su > 0 ? '= +U' : '= −U', xa - 6 * k, ym + 14 * k, 16, su > 0 ? ROUGE : BLEU, 'right', false);
      T('générateur', xg + 6 * k, ym + rg + 15 * k, 14, 'rgba(255,255,255,0.75)', 'left', false);

      /* source */
      S.rect(xs0, ym - th * 0.85, xs1 - xs0, th * 1.7, col(0), null, 4 * k, 0.35);
      S.rect(xs0, ym - th * 0.85, xs1 - xs0, th * 1.7, null, col(0), 4 * k);
      T('source', xs0 - 6 * k, ym + th * 0.45, 14, 'rgba(255,255,255,0.8)', 'right', false);

      /* tubes (vus en coupe : le proton circule dans le canal central) */
      for (let i = 1; i <= 4; i++) {
        const xa1 = X(c[i] + D), xb1 = Math.min(xfin, X(c[i] + D + L[i])), w = xb1 - xa1, cl = col(i), pale = i === 4;
        const gr = ctx.createLinearGradient(0, ym - th, 0, ym + th);
        gr.addColorStop(0, cl); gr.addColorStop(0.5, 'rgba(10,16,34,0.9)'); gr.addColorStop(1, cl);
        S.rect(xa1, ym - th, w, 2 * th, gr, null, 6 * k, pale ? 0.4 : 0.55);
        S.rect(xa1, ym - th, w, 2 * th, null, cl, 6 * k, pale ? 0.6 : 1);
        S.rect(xa1 + 2 * k, ym - 6 * k, w - 4 * k, 12 * k, 'rgba(4,8,20,0.85)', null, 3 * k, pale ? 0.6 : 1);
        T('tube ' + i, pale ? xa1 + 26 * k : xa1 + w / 2, ym - th - 13 * k, 15, '#fff', 'center', false);
        if (!pale) T(fmt(L[i] * 100, 1) + ' cm', xa1 + w * 0.38, ym + 20 * k, 14, 'rgba(255,255,255,0.92)', 'center', false);
      }
      /* cavités : champ uniforme dirigé du tube rouge vers le tube bleu */
      for (let i = 1; i <= 4; i++) {
        const xa1 = X(c[i]), xb1 = X(c[i] + D), xm = (xa1 + xb1) / 2, sens = col(i - 1) === ROUGE ? 1 : -1;
        const ici = e.ou === 'cav' && e.i === i, lg = (xb1 - xa1) * 0.36;
        if (ici) S.rect(xa1, ym - th, xb1 - xa1, 2 * th, CHAMP, null, 0, 0.18);
        [-0.74, 0.74].forEach(function (f) { S.fleche(xm - sens * lg, ym + f * th, xm + sens * lg, ym + f * th, CHAMP, (ici ? 3 : 2.2) * k / S.k); });
        place(Lb.E[i], xm, ym - th - 14 * k, 'c');
        T(i === 1 ? 'cav. 1' : 'cavité ' + i, xm, ym + th + 15 * k, 14, 'rgba(255,255,255,0.8)', 'center', false);
      }

      /* proton : chronophotographie (une position par nanoseconde), vecteur vitesse */
      for (let q = 0; q <= tns + 1e-9; q += 1) S.disque(X(etat(q).x), ym, 2.6 * k, PROTON, null, 0.55);
      const xp = X(e.x);
      if (e.v > 1) {
        const lv = e.v / v[3] * 95 * k;
        S.fleche(xp, ym, xp + 8.5 * k + lv, ym, COUL.vit, 2.6 * k / S.k);         // part du centre du proton (dessiné par-dessus)
        place(Lb.v, xp + 8.5 * k + lv - 4 * k, ym - 17 * k, 'c');
      }
      S.disque(xp, ym, 8.5 * k, PROTON, '#fff', 1, 1.6 * k / S.k);
      T('+', xp, ym + 0.5 * k, 15, '#fff', 'center', false);

      /* légende des couleurs (centrée ; sur deux lignes si la place manque) */
      const l1 = 'tube relié à la borne + du générateur', l2 = 'tube relié à la borne −';
      const w1 = largeur(l1, 15) + 22 * k, w2 = largeur(l2, 15) + 22 * k, gap = 36 * k, yl = ym + wo + 24 * k;
      const uneLigne = w1 + gap + w2 < z.w * 0.94;
      const pose = (txt, x, y, cl) => { S.rect(x, y - 7 * k, 14 * k, 14 * k, cl, null, 3 * k); T(txt, x + 22 * k, y, 15, '#fff', 'left', false); };
      if (uneLigne) { const x0 = (S.W - w1 - gap - w2) / 2; pose(l1, x0, yl, ROUGE); pose(l2, x0 + w1 + gap, yl, BLEU); }
      else { pose(l1, (S.W - w1) / 2, yl, ROUGE); pose(l2, (S.W - w1) / 2, yl + 22 * k, BLEU); }

      /* explication de l'instant (texte qui passe à la ligne) */
      const Ec = 0.5 * MP * e.v * e.v / (QE * 1e6);
      sortie.textContent = 'v = ' + fmt(e.v / 1e7, 2) + '×10⁷ m·s⁻¹ · Ec = ' + fmt(Ec, 2) + ' MeV';
      let msg;
      if (tns <= 0) msg = 'La tension u vient de basculer à +U : dans la cavité 1, le champ va de la source (rouge) vers le tube 1 (bleu).';
      else if (tns >= T_FIN - 1e-6) msg = 'La tension u a de nouveau basculé : le proton entre dans la cavité 4, où il sera encore accéléré… Il faut 25 cavités pour atteindre 50,0 MeV.';
      else if (e.ou === 'cav') msg = 'Cavité ' + e.i + ' : le champ est dans le sens du mouvement, le proton est accéléré (+2,00 MeV par cavité).';
      else if (e.reste < 3.5) msg = 'Le proton sort du tube ' + e.i + ' juste quand la tension u bascule : le champ de la cavité ' + (e.i + 1) + ' change de sens.';
      else msg = 'Tube ' + e.i + ' : champ nul, le proton garde une vitesse constante. Dans la cavité ' + (e.i + 1) + ', le champ est pour l’instant dans le mauvais sens.';
      const mots = msg.split(' '), lignes = [], lmax = z.w * 0.9;
      let cur = '';
      mots.forEach(function (m) { const essai = cur ? cur + ' ' + m : m; if (largeur(essai, 18) > lmax && cur) { lignes.push(cur); cur = m; } else cur = essai; });
      if (cur) lignes.push(cur);
      const ym0 = yl + (uneLigne ? 34 : 56) * k;
      lignes.forEach(function (li, n) { T(li, S.W / 2, ym0 + n * 24 * k, 18, '#E8F1FF', 'center', false); });
    }
  };
}

/* ---------- Lancement ---------- */

const SCENES = { 'chute-libre': sceneChuteLibre, 'parabole': sceneParabole, 'energies': sceneEnergies, 'service-volley': sceneServiceVolley, 'equations-horaires': sceneEquationsHoraires, 'linac': sceneLinac };

function lancer() {
  document.querySelectorAll('.anim-pe').forEach(function (h) {
    const f = SCENES[h.dataset.anim];
    if (f) creerScene(h, f);
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer);
else lancer();
