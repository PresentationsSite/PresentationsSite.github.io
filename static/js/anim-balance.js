/*
 * Animations de l'exercice « Pèse-personne » : qu'indique l'aiguille quand on s'accroupit ?
 *
 *   <link rel="stylesheet" href="/css/anim-plein-ecran.css">
 *   <div class="anim-pe" data-anim="balance"></div>
 *   <script type="module" src="/js/anim-balance.js"></script>
 *
 * Scènes (data-anim) :
 *   balance           le bonhomme (fil de fer) debout sur le pèse-personne, puis qui s'accroupit
 *   balance-graphe    la même scène, avec le tracé de la hauteur y_G du centre de masse
 *                     (zones d'accélération en bleu puis en rouge)
 *   balance-aiguille  la même scène, avec l'aiguille du pèse-personne et le tracé de l'indication ;
 *                     s'accroupir / se relever, forces au choix
 *
 * Modèle : le centre de masse G, à la hauteur y_G, descend de 1,00 m à 0,50 m. Mouvement en trois
 * temps : accélération vers le bas (a_y = −2,5 m·s⁻², zone bleue), vitesse constante, accélération
 * vers le haut (a_y = +2,5 m·s⁻², zone rouge), précédés et suivis de 0,6 s de repos.
 * 2e loi : F_pp/b = m (g + a_y) ; indication = ‖F_b/pp‖ / g = m (1 + a_y / g), pour m = 70 kg.
 * Le moteur (barre de commandes, curseur de temps, mise en page) est celui de anim-newton.js.
 */

import { creerScene, fmt, borne } from './anim-newton.js';

/* ====================== Modèle ====================== */

const M = 70, G0 = 9.81;                                   // kg, m·s⁻²
const A_Z = 2.5, TAU = 0.3, DROP = 0.5, Y_HAUT = 1.0, T_REPOS = 0.6;   // m·s⁻², s, m, m, s
const V_C = A_Z * TAU, D_ACC = 0.5 * A_Z * TAU * TAU;      // vitesse de croisière ; distance parcourue en accélérant
const T_CRO = (DROP - 2 * D_ACC) / V_C;                    // durée de la descente à vitesse constante
const T1 = T_REPOS, T2 = T1 + TAU, T3 = T2 + T_CRO, T4 = T3 + TAU, T_FIN = T4 + T_REPOS;

/**
 * Cinématique du centre de masse à la date t. sens = −1 : on s'accroupit ; sens = +1 : on se relève
 * (mouvement inverse : y, v_y et a_y sont changés de signe par rapport à la descente).
 */
function cinemat(t, sens) {
  let y, v, a;
  if (t <= T1) { y = Y_HAUT; v = 0; a = 0; }
  else if (t <= T2) { const u = t - T1; y = Y_HAUT - 0.5 * A_Z * u * u; v = -A_Z * u; a = -A_Z; }
  else if (t <= T3) { y = Y_HAUT - D_ACC - V_C * (t - T2); v = -V_C; a = 0; }
  else if (t <= T4) { const u = t - T3; y = Y_HAUT - D_ACC - V_C * T_CRO - V_C * u + 0.5 * A_Z * u * u; v = -V_C + A_Z * u; a = A_Z; }
  else { y = Y_HAUT - DROP; v = 0; a = 0; }
  if (sens > 0) { y = 2 * Y_HAUT - DROP - y; v = -v; a = -a; }
  return { y: y, v: v, a: a, I: M * (1 + a / G0), N: M * (G0 + a) };
}

/* ====================== Couleurs ====================== */

const C = {
  trait: '#F4FAFF', nuit: '#0B1830', cdm: '#FF5E99', aiguille: '#FF5E99',
  bleu: '#4C9AFF', rouge: '#FF6B6B', voile: '#5EEAD4',
  poids: '#FFD21F', reac: '#2F7BE5', presse: '#F0609F'      // P, F_pp/b, F_b/pp
};
const zoneCoul = (a) => a < -1e-9 ? C.bleu : (a > 1e-9 ? C.rouge : C.trait);
const lisse = (x) => x * x * (3 - 2 * x);

/* ====================== Décor, pèse-personne, bonhomme ====================== */

/** Peint toute la fenêtre : ciel du thème, sol. floorY : ordonnée écran du dessus du sol. */
function fond(S, floorY) {
  const ctx = S.ctx, k = S.k, W = S.W, H = S.H;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#5FA8EC'); g.addColorStop(0.6, '#A8D4F8'); g.addColorStop(1, '#E4F3FF');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  [[0.14, 0.2, 0.2, 0.07], [0.8, 0.12, 0.24, 0.08], [0.55, 0.3, 0.16, 0.05]].forEach(function (c) {
    const grad = ctx.createRadialGradient(W * c[0], H * c[1], 0, W * c[0], H * c[1], W * c[2]);
    grad.addColorStop(0, 'rgba(255,255,255,0.35)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save(); ctx.translate(W * c[0], H * c[1]); ctx.scale(1, c[3] / c[2]); ctx.translate(-W * c[0], -H * c[1]);
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(W * c[0], H * c[1], W * c[2], 0, 2 * Math.PI); ctx.fill(); ctx.restore();
  });
  const sol = ctx.createLinearGradient(0, floorY, 0, H);
  sol.addColorStop(0, '#DCEBF8'); sol.addColorStop(1, '#8FB1D3');
  ctx.fillStyle = sol; ctx.fillRect(0, floorY, W, H - floorY);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2.4 * k;
  ctx.beginPath(); ctx.moveTo(0, floorY); ctx.lineTo(W, floorY); ctx.stroke();
}

/** Pèse-personne : plateau mince (dessus en y = 0) et petite fenêtre sur le devant. */
function pese(S, X, Y) {
  const ctx = S.ctx, k = S.k;
  const x0 = X(-0.42), x1 = X(0.52), y0 = Y(0), y1 = Y(-0.07);
  ctx.save();
  ctx.shadowColor = 'rgba(11,24,48,0.35)'; ctx.shadowBlur = 14 * k; ctx.shadowOffsetY = 5 * k;
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#C5D4E6');
  S.rect(x0, y0, x1 - x0, y1 - y0, g, C.nuit, 5 * k);
  ctx.restore();
  S.rect(X(0.34), Y(-0.02), X(0.47) - X(0.34), Y(-0.05) - Y(-0.02), C.nuit, null, 3 * k);   // fenêtre
}

/**
 * Bonhomme en fil de fer (vu de profil, regardant vers la droite), les pieds fixes sur le pèse-personne.
 * yG : hauteur du centre de masse (m). La posture se déduit de la profondeur : 0 debout, 1 accroupi.
 * Retourne la position écran du centre de masse.
 */
function bonhomme(S, X, Y, yG) {
  const ctx = S.ctx, k = S.k;
  const sd = borne((Y_HAUT - yG) / DROP, 0, 1);
  const L = 0.42, che = [0, 0.08];
  const hx = -0.34 * sd, hy = 0.91 - 0.47 * sd;                       // hanche
  const dx = hx - che[0], dy = hy - che[1], d = Math.hypot(dx, dy), hh = Math.sqrt(Math.max(0, L * L - d * d / 4));
  const gen = [che[0] + dx / 2 + hh * dy / d, che[1] + dy / 2 - hh * dx / d];   // genou, vers l'avant
  const phi = 0.61 * sd;                                              // inclinaison du buste (35° accroupi)
  const ep = [hx + 0.52 * Math.sin(phi), hy + 0.52 * Math.cos(phi)];
  const psi = 0.6 * phi, tete = [ep[0] + 0.18 * Math.sin(psi), ep[1] + 0.18 * Math.cos(psi)];
  const a1 = 0.21 + 1.22 * sd, a2 = a1 + 0.25;                        // bras : de la verticale vers l'avant
  const co = [ep[0] + 0.29 * Math.sin(a1), ep[1] - 0.29 * Math.cos(a1)];
  const ma = [co[0] + 0.27 * Math.sin(a2), co[1] - 0.27 * Math.cos(a2)];
  const P = (q) => [X(q[0]), Y(q[1])];
  const ligne = (pts) => { ctx.beginPath(); pts.forEach(function (q, i) { const c = P(q); if (i) ctx.lineTo(c[0], c[1]); else ctx.moveTo(c[0], c[1]); }); ctx.stroke(); };
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = C.trait; ctx.lineWidth = 3.4 * k;
  ctx.shadowColor = 'rgba(8,30,70,0.5)'; ctx.shadowBlur = 3 * k;
  ligne([[-0.06, 0], che, [0.17, 0]]);                                // pied
  ligne([che, gen, [hx, hy]]);                                        // jambe
  ligne([[hx, hy], ep]);                                              // tronc
  ligne([ep, co, ma]);                                                // bras
  const c = P(tete), r = 0.1 * S.s;
  ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, 2 * Math.PI); ctx.stroke();   // tête
  ctx.restore();
  const xG = hx + (yG - hy) * Math.tan(phi);
  return [X(xG), Y(yG)];
}

/** Centre de masse : cible rose et blanche (code du cours). */
function cible(S, gx, gy) {
  const ctx = S.ctx, k = S.k;
  ctx.save();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(gx, gy, 7 * k, 0, 2 * Math.PI); ctx.fill();
  ctx.fillStyle = C.cdm;
  ctx.beginPath(); ctx.moveTo(gx, gy); ctx.arc(gx, gy, 7 * k, 0, Math.PI / 2); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(gx, gy); ctx.arc(gx, gy, 7 * k, Math.PI, 1.5 * Math.PI); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = C.cdm; ctx.lineWidth = 1.6 * k; ctx.beginPath(); ctx.arc(gx, gy, 7 * k, 0, 2 * Math.PI); ctx.stroke();
  ctx.restore();
}

/** Cadran du pèse-personne : 0 à 120 kg sur 270°, repère de la masse m, aiguille rose, valeur numérique. */
function cadran(S, cx, cy, R, I) {
  const ctx = S.ctx, k = S.k;
  const ang = (v) => (135 + 270 * v / 120) * Math.PI / 180;
  ctx.save();
  ctx.shadowColor = 'rgba(11,24,48,0.4)'; ctx.shadowBlur = 16 * k; ctx.shadowOffsetY = 6 * k;
  ctx.fillStyle = '#FBFDFF'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = C.nuit; ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
  ctx.lineCap = 'round';
  for (let v = 0; v <= 120; v += 5) {
    const major = v % 10 === 0, a = ang(v), r1 = R * 0.9, r0 = R * (major ? 0.8 : 0.85);
    ctx.strokeStyle = C.nuit; ctx.lineWidth = (major ? 2.4 : 1.2) * k;
    ctx.beginPath(); ctx.moveTo(cx + r0 * Math.cos(a), cy + r0 * Math.sin(a)); ctx.lineTo(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)); ctx.stroke();
    if (v % 20 === 0) S.texte(String(v), cx + R * 0.66 * Math.cos(a), cy + R * 0.66 * Math.sin(a), 15, C.nuit, 'center', false);
  }
  // repère de la masse m (immobile)
  const am = ang(M);
  ctx.strokeStyle = '#1FA593'; ctx.lineWidth = 4 * k;
  ctx.beginPath(); ctx.moveTo(cx + R * 0.74 * Math.cos(am), cy + R * 0.74 * Math.sin(am)); ctx.lineTo(cx + R * 0.97 * Math.cos(am), cy + R * 0.97 * Math.sin(am)); ctx.stroke();
  S.texte('m', cx + R * 1.12 * Math.cos(am), cy + R * 1.12 * Math.sin(am), 17, '#0E6F61', 'center', true);
  // aiguille
  const a = ang(borne(I, 0, 120));
  ctx.save();
  ctx.shadowColor = 'rgba(11,24,48,0.35)'; ctx.shadowBlur = 5 * k;
  ctx.strokeStyle = C.aiguille; ctx.lineWidth = 4.4 * k;
  ctx.beginPath(); ctx.moveTo(cx - R * 0.16 * Math.cos(a), cy - R * 0.16 * Math.sin(a)); ctx.lineTo(cx + R * 0.86 * Math.cos(a), cy + R * 0.86 * Math.sin(a)); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = C.nuit; ctx.beginPath(); ctx.arc(cx, cy, R * 0.07, 0, 2 * Math.PI); ctx.fill();
  // valeur numérique
  S.rect(cx - R * 0.38, cy + R * 0.5, R * 0.76, R * 0.3, C.nuit, null, 6 * k);
  S.texte(fmt(I, 1) + ' kg', cx, cy + R * 0.65, 17, '#FFFFFF', 'center', false);
}

/** Câble courbe entre l'appareil et le cadran. */
function cable(S, x0, y0, x1, y1) {
  const ctx = S.ctx, k = S.k;
  ctx.save(); ctx.strokeStyle = 'rgba(11,24,48,0.55)'; ctx.lineWidth = 3 * k; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + 60 * k, y0 + 6 * k, x1 - 20 * k, y1 + 60 * k, x1, y1); ctx.stroke();
  ctx.restore();
}

/* ====================== Graphes ====================== */

function panneau(S, ratio) {
  const Wk = S.W / S.k, large = Wk >= 760 && S.W / S.H >= 1.15;
  const w = large ? borne(0.34 * Wk, 300, 440) : borne(Wk - 40, 220, 440);
  return { large: large, w: w, h: Math.round(w * ratio) };
}

/**
 * Graphe f(t) dans le rectangle r. o : { titre:[base, sous-indice, unité], ymin, ymax, ticks, f(tt) → valeur,
 * t, repere (ordonnée d'une ligne pointillée, ex. la masse m), remplissage (aires entre la courbe et le repère) }
 */
function graphe(S, r, o) {
  const ctx = S.ctx, k = S.k;
  const fd = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
  fd.addColorStop(0, 'rgba(10,22,42,0.84)'); fd.addColorStop(1, 'rgba(10,22,42,0.66)');
  S.rect(r.x, r.y, r.w, r.h, fd, 'rgba(255,255,255,0.22)', 12 * k);
  const ml = 56 * k, mt = 40 * k, mr = 22 * k, mb = 46 * k;
  const gx = r.x + ml, gy = r.y + mt, gw = r.w - ml - mr, gh = r.h - mt - mb;
  const GX = (tt) => gx + gw * tt / T_FIN, GY = (v) => gy + gh * (1 - (v - o.ymin) / (o.ymax - o.ymin));
  // titre
  const f = 19 * k;
  ctx.save(); ctx.fillStyle = '#E8F1FF'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.font = 'italic ' + f + 'px "Times New Roman", serif'; ctx.fillText(o.titre[0], r.x + 14 * k, r.y + 18 * k);
  let w = ctx.measureText(o.titre[0]).width;
  if (o.titre[1]) { ctx.font = 'italic ' + f * 0.65 + 'px "Times New Roman", serif'; ctx.fillText(o.titre[1], r.x + 14 * k + w, r.y + 18 * k + f * 0.2); w += ctx.measureText(o.titre[1]).width; }
  ctx.font = f + 'px "Times New Roman", serif'; ctx.fillText(' (' + o.titre[2] + ')', r.x + 14 * k + w, r.y + 18 * k);
  ctx.restore();
  // quadrillage et graduations
  [0, 0.5, 1, 1.5, 2].forEach(function (tt) {
    S.ligne(GX(tt), GY(o.ymin), GX(tt), GY(o.ymax), '#fff', 1, 0.14);
    S.texte(fmt(tt, tt % 1 ? 1 : 0), GX(tt), GY(o.ymin) + 16 * k, 16, 'rgba(255,255,255,0.85)', 'center', false);
  });
  o.ticks.forEach(function (v) {
    S.ligne(GX(0), GY(v), GX(T_FIN), GY(v), '#fff', 1, 0.14);
    S.texte(o.fmt ? o.fmt(v) : String(v), GX(0) - 8 * k, GY(v), 16, 'rgba(255,255,255,0.85)', 'right', false);
  });
  S.ligne(GX(0), GY(o.ymin), GX(T_FIN), GY(o.ymin), '#fff', 2, 0.8);
  S.ligne(GX(0), GY(o.ymin), GX(0), GY(o.ymax), '#fff', 2, 0.8);
  S.texte('t (s)', GX(T_FIN), GY(o.ymin) + 35 * k, 18, 'rgba(255,255,255,0.9)', 'right');
  if (o.repere !== undefined) {
    S.ligne(GX(0), GY(o.repere), GX(T_FIN), GY(o.repere), '#9DF0E1', 1.6, 0.9, 6);
    S.texte(o.repereLabel || '', GX(T_FIN) - 4 * k, GY(o.repere) - 11 * k, 17, '#9DF0E1', 'right', true);
  }
  ctx.save();
  ctx.beginPath(); ctx.rect(gx - 2 * k, gy - 4 * k, gw + 4 * k, gh + 8 * k); ctx.clip();
  const tf = Math.min(o.t, T_FIN), pas = 0.01;
  // aires entre la courbe et le repère : bleue sous le repère, rouge au-dessus
  if (o.remplissage) {
    for (let tt = 0; tt < tf; tt += pas) {
      const v = o.f(tt + pas / 2), dv = v - o.repere;
      if (Math.abs(dv) < 1e-6) continue;
      ctx.fillStyle = dv < 0 ? 'rgba(76,154,255,0.38)' : 'rgba(255,107,107,0.38)';
      const x0 = GX(tt), x1 = GX(Math.min(tt + pas, tf)), y0 = GY(o.repere), y1 = GY(v);
      ctx.fillRect(x0, Math.min(y0, y1), x1 - x0 + 0.6, Math.abs(y1 - y0));
    }
  }
  // courbe, colorée selon la zone d'accélération
  ctx.lineWidth = 3.8 * k; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  let prec = null, couleur = null;
  for (let tt = 0; tt <= tf + 1e-9; tt += pas) {
    const t2 = Math.min(tt, tf), c = zoneCoul(o.acc(Math.min(t2 + 1e-6, T_FIN - 1e-6)));
    const p = [GX(t2), GY(o.f(t2))];
    if (prec) {
      ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(prec[0], prec[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
    }
    prec = p; couleur = c;
  }
  ctx.restore();
  S.disque(GX(tf), GY(o.f(tf)), 5.5 * k, '#fff', zoneCoul(o.acc(Math.min(tf + 1e-6, T_FIN - 1e-6))), 1, 2.4);
}

/* ====================== Disposition commune ====================== */

/** Repères d'une scène : échelle (px/m), conversions monde → écran, position du sol. */
function repere(S, gxFrac, gauche) {
  const s = S.zone.h * 0.435, floorY = S.zone.y + S.zone.h * 0.80;      // du sol libre en dessous : place pour les flèches
  const gx = (gauche === undefined ? S.W : gauche) * gxFrac;
  return { s: s, floorY: floorY, gx: gx, X: (x) => gx + x * s, Y: (y) => floorY - (y + 0.07) * s };
}

/* ====================== Scène 1 : le bonhomme sur le pèse-personne ====================== */

function sceneBalance() {
  return {
    alt: 'Un bonhomme en fil de fer est debout sur un pèse-personne, puis il s\'accroupit. Son centre de masse descend de 1,00 m à 0,50 m.',
    duree: T_FIN + 0.5,
    haut: 14,
    monde: function (S) { return { w: borne(2.1 * S.zone.w / S.zone.h, 1.5, 9), h: 2.1 }; },
    construire: function (S) {
      S.aide('Le centre de masse G (cible rose) descend de 1,00 m à 0,50 m');
      S.vitesse(S.groupe(), [0.25, 0.5, 1], 0.5);
    },
    dessiner: function (S, t) {
      const e = cinemat(t, -1), R = repere(S, 0.5);
      fond(S, R.floorY);
      pese(S, R.X, R.Y);
      const g = bonhomme(S, R.X, R.Y, e.y);
      cible(S, g[0], g[1]);
    }
  };
}

/* ====================== Scène 2 : hauteur du centre de masse ====================== */

function sceneGraphe() {
  let sortie, hPan = 0;
  return {
    alt: 'Le bonhomme s\'accroupit sur le pèse-personne ; à côté, la hauteur y_G de son centre de masse se trace en fonction du temps : repos, accélération vers le bas (en bleu), descente à vitesse constante, accélération vers le haut (en rouge), repos.',
    duree: T_FIN + 0.5,
    haut: 14,
    reserve: function (S) { const p = panneau(S, 0.72); hPan = Math.min(p.h * S.k, S.zone.h * 0.5 - 12 * S.k); return p.large ? 0 : hPan + 12 * S.k; },
    monde: function (S) { return { w: borne(2.1 * S.zone.w / S.zone.h, 1.5, 9), h: 2.1 }; },
    construire: function (S) {
      S.aide('Les morceaux de parabole sont en couleur : bleu au départ, rouge à l\'arrivée');
      S.vitesse(S.groupe(), [0.25, 0.5, 1], 0.5);
      sortie = S.sortie(S.groupe());
      sortie.style.minWidth = '12ch';
      sortie.textContent = 'yG = 1,00 m';
    },
    dessiner: function (S, t) {
      const e = cinemat(t, -1), k = S.k, p = panneau(S, 0.72);
      const R = repere(S, 0.5, p.large ? S.W - p.w * k - 20 * k : S.W);
      fond(S, R.floorY);
      pese(S, R.X, R.Y);
      const g = bonhomme(S, R.X, R.Y, e.y);
      cible(S, g[0], g[1]);
      const pw = p.w * k, ph = p.large ? S.zone.h : hPan;
      graphe(S, { x: p.large ? S.W - pw - 20 * k : (S.W - pw) / 2, y: p.large ? S.zone.y : S.zone.y - ph - 12 * k, w: pw, h: ph },
        { titre: ['y', 'G', 'm'], ymin: 0.4, ymax: 1.1, ticks: [0.5, 0.75, 1], fmt: (v) => fmt(v, 2), t: t, f: (tt) => cinemat(tt, -1).y, acc: (tt) => cinemat(tt, -1).a });
      sortie.textContent = 'yG = ' + fmt(e.y, 2) + ' m';
    }
  };
}

/* ====================== Scène 3 : l'aiguille et l'indication ====================== */

function sceneAiguille() {
  const L = {};
  let hPan = 0;
  return {
    alt: 'Le bonhomme s\'accroupit (ou se relève) sur le pèse-personne ; l\'aiguille du cadran indique la masse apparente, qui est d\'abord inférieure à la masse du bonhomme, puis égale, puis supérieure, puis de nouveau égale. À côté, l\'indication se trace en fonction du temps. Les forces peuvent être affichées.',
    duree: T_FIN + 0.5,
    haut: 14,
    reserve: function (S) { const p = panneau(S, 0.72); hPan = Math.min(p.h * S.k, S.zone.h * 0.5 - 12 * S.k); return p.large ? 0 : hPan + 12 * S.k; },
    monde: function (S) { return { w: borne(2.1 * S.zone.w / S.zone.h, 1.5, 9), h: 2.1 }; },
    construire: function (S) {
      S.aide('Indication = norme de la force sur le pèse-personne divisée par g · aire bleue = aire rouge');
      S.vitesse(S.groupe(), [0.25, 0.5, 1], 0.5);
      S.choix(S.groupe('Mouvement'), 'sens', [
        { cle: 'bas', html: 'S\'accroupir', titre: 'Le centre de masse descend' },
        { cle: 'haut', html: 'Se relever', titre: 'Le centre de masse remonte' }
      ], 'bas');
      S.bascule(S.groupe(), 'forces', 'Forces', false, 'Afficher le poids et les forces du pèse-personne');
      L.P = S.etiquette('\\vec{P}', C.poids, 34, 'P');
      L.R = S.etiquette('\\vec{F}_{\\mathrm{pp/b}}', C.reac, 34, 'F pp/b');
      L.F = S.etiquette('\\vec{F}_{\\mathrm{b/pp}}', C.presse, 34, 'F b/pp');
    },
    dessiner: function (S, t) {
      const sens = S.v.sens === 'haut' ? 1 : -1, e = cinemat(t, sens), k = S.k, p = panneau(S, 0.72);
      const R = repere(S, 0.36, p.large ? S.W - p.w * k - 20 * k : S.W);
      fond(S, R.floorY);
      pese(S, R.X, R.Y);
      const rc = 0.42 * R.s;
      let cx = R.X(0.52) + 0.26 * R.s + rc, cy = R.Y(0.98);
      cx = Math.min(cx, (p.large ? S.W - p.w * k - 30 * k : S.W - 10 * k) - rc - 14 * k);
      cable(S, R.X(0.46), R.Y(-0.035), cx - rc * 0.7, cy + rc * 0.7);
      cadran(S, cx, cy, rc, e.I);
      const g = bonhomme(S, R.X, R.Y, e.y);

      if (S.v.forces) {                                         // P (jaune) et F_pp/b (bleu) sur le bonhomme ; F_b/pp (rose) sur le pèse-personne
        const lP = 0.13 * S.zone.h, lN = lP * e.N / (M * G0), xP = g[0] - 13 * k, xN = g[0] + 13 * k, xp = R.X(0.3);
        S.fleche(xP, g[1], xP, g[1] + lP, C.poids, 6);
        S.fleche(xN, g[1], xN, g[1] - lN, C.reac, 6);
        S.fleche(xp, R.Y(0), xp, R.Y(0) + lN, C.presse, 6);
        S.place(L.P, xP - 16 * k, g[1] + lP * 0.7, 'r');
        S.place(L.R, xN + 18 * k, g[1] - lN - 6 * k, 'l');
        S.place(L.F, xp + 20 * k, R.Y(0) + lN * 0.85, 'l');
      } else {
        [L.P, L.R, L.F].forEach(function (l) { l.vu = false; });
      }
      cible(S, g[0], g[1]);

      const pw = p.w * k, ph = p.large ? S.zone.h : hPan;
      graphe(S, { x: p.large ? S.W - pw - 20 * k : (S.W - pw) / 2, y: p.large ? S.zone.y : S.zone.y - ph - 12 * k, w: pw, h: ph },
        { titre: ['indication', '', 'kg'], ymin: 40, ymax: 100, ticks: [50, 70, 90], t: t, f: (tt) => cinemat(tt, sens).I, acc: (tt) => cinemat(tt, sens).a,
          repere: M, repereLabel: 'm', remplissage: true });
    }
  };
}

/* ---------- Lancement ---------- */

const SCENES = { 'balance': sceneBalance, 'balance-graphe': sceneGraphe, 'balance-aiguille': sceneAiguille };

function lancer() {
  document.querySelectorAll('.anim-pe').forEach(function (h) {
    const f = SCENES[h.dataset.anim];
    if (f) creerScene(h, f);
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer);
else lancer();
