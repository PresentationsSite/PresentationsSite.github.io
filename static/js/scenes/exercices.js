/* Exercices au tableau : deux quiz de chimie organique, et la lecture d'une constante de temps */
import { C, ENCRE, encre, doux, part, large, pleine, trace, lueur, graphe, glisse, bloc, fmt, borne } from './outils.js';
import { FAMILLES, REACTIONS } from './molecules-donnees.js';

const melange = (n) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ATOME = { O: '#FF6B6B', N: '#6FA8FF', C: '#7FE36A', B: '#FFB43F' };
/** Formule topologique tracée trait par trait (u de 0 à 1), centrée en (x, y), à l'échelle e ; v : mise en valeur du groupe caractéristique. */
function molecule(S, m, x, y, e, u, v, cc) {
  const k = S.k, X = (a) => x + (a - m.w / 2) * e, Y = (b) => y + (b - m.h / 2) * e, n = m.l.length, grp = m.t.filter((t) => t[2][0] !== 'H');
  if (v) grp.forEach((t) => lueur(S, X(t[0]), Y(t[1]), 30 * e, 'rgba(255,240,86,.30)', v));
  const dbl = (l, i) => cc && m.l.some((q, j) => j !== i && Math.hypot(l[0] + l[2] - q[0] - q[2], l[1] + l[3] - q[1] - q[3]) < 18 && Math.abs((l[2] - l[0]) * (q[3] - q[1]) - (l[3] - l[1]) * (q[2] - q[0])) < 60);   /* C=C : deux traits parallèles voisins */
  m.l.forEach((l, i) => { const f = part(u * (n + 2), i, i + 1.6); if (!f) return; const pres = v && dbl(l, i) || v && grp.some((t) => Math.min(Math.hypot(l[0] - t[0], l[1] - t[1]), Math.hypot(l[2] - t[0], l[3] - t[1])) < 17); trace(S, [[X(l[0]), Y(l[1])], [X(l[0] + (l[2] - l[0]) * f), Y(l[1] + (l[3] - l[1]) * f)]], pres ? C.vit : ENCRE, (pres ? 5.4 : 4.2), { lueur: pres ? 10 : 0 }); });
  S.ctx.save(); S.ctx.globalAlpha = part(u, 0.55, 1); m.t.forEach((t) => { const h = t[2][0] === 'H' && m.t.find((q) => q !== t && q[2][0] !== 'H' && Math.hypot(q[0] - t[0], q[1] - t[1]) < 20); S.texte(t[2], X(t[0]), Y(t[1]), 17 * e / k, ATOME[(h || t)[2][0]] || ENCRE, t[3] ? (t[3] > 0 ? 'left' : 'right') : 'center', false); }); S.ctx.restore();
}
/* Déroulement commun aux deux quiz */
function quiz(o) {
  let ordre = melange(o.n), i = 0, rep = null, bons = 0, faits = [], t0 = 0, tr = 0, neuf = true, B = [], suite, sortie;
  const peindre = () => { B.forEach((b, j) => { const juste = rep !== null && o.choix[j] === o.bon(ordre[i]), faux = rep === j && !juste; b.style.background = juste ? 'rgba(97,216,54,.35)' : faux ? 'rgba(255,107,107,.30)' : ''; b.style.borderColor = juste ? '#61D836' : faux ? '#FF6B6B' : ''; b.style.color = '#fff'; b.style.opacity = rep !== null && !juste && !faux ? 0.45 : 1; b.style.display = i >= o.n ? 'none' : ''; }); suite.innerHTML = i >= o.n ? 'Recommencer' : i === o.n - 1 && rep !== null ? 'Voir le score' : 'Suivante'; suite.style.background = rep !== null || i >= o.n ? '#FF5E99' : ''; suite.style.borderColor = rep !== null || i >= o.n ? '#FF5E99' : ''; suite.style.color = '#fff'; sortie.innerHTML = '<b>' + bons + ' / ' + faits.length + '</b>'; };
  return {
    alt: o.alt, vivant: 1, haut: 10, monde: { w: 10, h: 5 },
    construire(S) {
      const g = S.groupe(); B = o.choix.map((c, j) => S.bouton(g, c, () => { if (rep !== null || i >= o.n) return; rep = j; tr = S.t; const ok = c === o.bon(ordre[i]); if (ok) bons++; faits.push(ok); peindre(); }));
      const h = S.groupe(); suite = S.bouton(h, 'Suivante', () => { if (i >= o.n) { ordre = melange(o.n); i = 0; bons = 0; faits = []; } else { if (rep === null) faits.push(null); i++; } rep = null; neuf = true; peindre(); }); sortie = S.sortie(h); sortie.style.minWidth = '4ch'; peindre();
    },
    dessiner(S, t) {
      if (neuf) { neuf = false; t0 = t; } if (t < t0) { t0 = t; tr = t; } const z = pleine(S, 24), k = S.k, d = Math.min(24 * k, z.w / o.n); for (let j = 0; j < o.n; j++) { const x = S.W / 2 + (j - (o.n - 1) / 2) * d; S.disque(x, z.y + 10 * k, (j === i ? 7.5 : 5.5) * k, faits[j] === true ? C.acc : faits[j] === false ? C.rouge : j === i ? C.vit : encre(0.25)); }
      const q = { x: z.x, y: z.y + 28 * k, w: z.w, h: z.h - 28 * k }; if (i >= o.n) { const u = doux(part(t, t0, t0 + 0.7)), p = bons / o.n; S.texte(bons + ' / ' + o.n, S.W / 2, q.y + q.h * 0.42, 40 + 90 * u, p > 0.75 ? C.acc : p >= 0.5 ? C.vit : C.orange, 'center', false); S.texte(p === 1 ? 'Sans faute !' : p >= 0.75 ? 'Très bien !' : p >= 0.5 ? 'Bon début : revoyez les cas manqués.' : 'À revoir, puis à recommencer.', S.W / 2, q.y + q.h * 0.72, 34, encre(0.9), 'center', false); return; }
      const u = part(t, t0 + 0.1, t0 + 1.2), v = rep === null ? 0 : doux(part(t, tr, tr + 0.5)), ok = rep !== null && o.choix[rep] === o.bon(ordre[i]); o.dessin(S, q, ordre[i], u, v, ok);
    }
  };
}

/* À quelle famille appartient cette molécule ? */
function familles() {
  const ART = { alcool: 'un alcool', 'aldéhyde': 'un aldéhyde', 'cétone': 'une cétone', 'acide carboxylique': 'un acide carboxylique', 'halogénoalcane': 'un halogénoalcane', amine: 'une amine', ester: 'un ester', amide: 'un amide' };
  return quiz({ n: FAMILLES.length, choix: Object.keys(ART), bon: (i) => FAMILLES[i][1], alt: 'Quiz : reconnaître la famille d\'une molécule d\'après sa formule topologique',
    dessin(S, z, i, u, v, ok) { const m = FAMILLES[i][0], k = S.k, e = Math.min((z.w * 0.8) / m.w, (z.h - 84 * k) / Math.max(m.h, 100), 3.6 * k); molecule(S, m, S.W / 2, z.y + (z.h - 74 * k) / 2, e, u, v); if (v) { S.ctx.save(); S.ctx.globalAlpha = v; S.texte((ok ? 'Oui, ' : 'Non : ') + 'c\'est ' + ART[FAMILLES[i][1]], S.W / 2, z.y + z.h - 34 * k, 40, ok ? C.acc : C.rouge, 'center', false); S.ctx.restore(); } } });
}
/* De quel type est cette réaction ? */
function reactions() {
  return quiz({ n: REACTIONS.length, choix: ['oxydoréduction', 'acide-base', 'substitution', 'addition', 'élimination'], bon: (i) => REACTIONS[i][4], alt: 'Quiz : reconnaître le type d\'une réaction d\'après les formules du réactif et du produit',
    dessin(S, z, i, u, v, ok) {
      const [a, b, haut, bas, ty, expl] = REACTIONS[i], cc = ty === 'addition' || ty === 'élimination', k = S.k, lg = large(S), hb = lg ? 92 * k : 128 * k, h = z.h - hb, cy = z.y + h / 2, ec = 190 * k, e = lg ? Math.min((z.w - ec) * 0.94 / (a.w + b.w), h / Math.max(a.h, b.h, 100), 3 * k) : Math.min(z.w * 0.82 / Math.max(a.w, b.w), (h - 120 * k) / (a.h + b.h), 3 * k), ua = part(u, 0, 0.6), ub = part(u, 0.55, 1), al = part(u, 0.3, 0.7);
      if (lg) { const t = (a.w + b.w) * e + ec, x0 = S.W / 2 - t / 2, xf = x0 + a.w * e; molecule(S, a, x0 + a.w * e / 2, cy, e, ua, v, cc); S.ctx.save(); S.ctx.globalAlpha = al; S.fleche(xf + 12 * k, cy, xf + ec - 12 * k, cy, encre(0.95), 4); S.texte(haut, xf + ec / 2, cy - 28 * k, 28, C.orange, 'center', false); S.texte(bas, xf + ec / 2, cy + 28 * k, 23, encre(0.8), 'center', false); S.ctx.restore(); molecule(S, b, xf + ec + b.w * e / 2, cy, e, ub, v, cc); }
      else { const t = (a.h + b.h) * e + 120 * k, y0 = z.y + (h - t) / 2, yf = y0 + a.h * e; molecule(S, a, S.W / 2, y0 + a.h * e / 2, e, ua, v, cc); S.ctx.save(); S.ctx.globalAlpha = al; S.fleche(S.W / 2, yf + 12 * k, S.W / 2, yf + 108 * k, encre(0.95), 4); S.texte(haut, S.W / 2 + 26 * k, yf + 44 * k, 28, C.orange, 'left', false); S.texte(bas, S.W / 2 + 26 * k, yf + 78 * k, 23, encre(0.8), 'left', false); S.ctx.restore(); molecule(S, b, S.W / 2, yf + 120 * k + b.h * e / 2, e, ub, v, cc); }
      if (v) { S.ctx.save(); S.ctx.globalAlpha = v; S.texte((ok ? 'Oui : ' : 'Non : ') + REACTIONS[i][4], S.W / 2, z.y + z.h - hb + (lg ? 16 : 14) * k, 36, ok ? C.acc : C.rouge, 'center', false); bloc(S, expl, S.W / 2, z.y + z.h - (lg ? 34 : 50) * k, 25, encre(0.95), z.w * 0.94); S.ctx.restore(); }
    } });
}

/* Placer la tangente à l'origine, lire τ, puis vérifier */
function exotau() {
  let q = null, p = 0, rep = false, tr = 0, n = 0, bons = 0, G = null, sortie, bV, lu = 0; const hasard = (a) => a[Math.floor(Math.random() * a.length)], gp = glisse(14);
  const u0 = () => (q.ch ? 0 : q.E), uf = () => (q.ch ? q.E : 0), nouveau = () => { const T = hasard([0.6, 0.8, 1.2, 1.5, 2, 2.4, 3, 3.5, 4]); q = { ch: Math.random() < 0.5, E: hasard([4, 5, 6, 8, 10]), T, u: hasard(['s', 'ms']), tm: [5, 10, 20].find((x) => x >= 4.8 * T) }; p = (uf() - u0()) / (T * hasard([0.55, 1.9])); rep = false; if (bV) bV.style.opacity = 1; };
  return {
    alt: 'Exercice : faire pivoter la tangente à l\'origine de la courbe d\'un circuit RC pour lire la constante de temps, puis vérifier', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    glisser: { prise(S, x, y) { if (rep || !G || !S.po) return false; return Math.hypot(x - S.po[0], y - S.po[1]) < 80 * S.k || (Math.abs((y - G.Y(u0())) * (S.po[0] - G.X(0)) - (x - G.X(0)) * (S.po[1] - G.Y(u0()))) / Math.max(1, Math.hypot(S.po[0] - G.X(0), S.po[1] - G.Y(u0()))) < 34 * S.k && x > G.X(0)); }, deplacer(S, x, y) { const t = (x - G.x0) / (G.x1 - G.x0) * q.tm, u = (G.y0 - y) / (G.y0 - G.y1) * q.uM; if (t < q.tm * 0.004) return; const s = q.ch ? 1 : -1; p = s * borne(s * (u - u0()) / t, q.E / q.tm * 1.02, q.E / (q.T * 0.18)); } },
    construire(S) { nouveau(); const g = S.groupe(); bV = S.bouton(g, 'Vérifier', () => { if (rep) return; rep = true; tr = S.t; n++; lu = (uf() - u0()) / p; if (Math.abs(lu - q.T) <= q.T * 0.08) bons++; bV.style.opacity = 0.45; sortie.innerHTML = '<b>' + bons + ' / ' + n + '</b>'; }); bV.style.background = bV.style.borderColor = '#FF5E99'; bV.style.color = '#fff'; S.bouton(g, 'Autre courbe', nouveau); sortie = S.sortie(g); sortie.style.minWidth = '4ch'; sortie.innerHTML = '<b>0 / 0</b>'; },
    dessiner(S, t) {
      const z = pleine(S), k = S.k, E = q.E, T = q.T, f = (x) => (q.ch ? E * (1 - Math.exp(-x / T)) : E * Math.exp(-x / T)); q.uM = Math.ceil(E * 1.18); const pas = q.tm / 10; G = graphe(S, z, { xm: 0, xM: q.tm, ym: 0, yM: q.uM, px: pas, py: q.uM > 7 ? 2 : 1, fx: (v) => (large(S) || Math.round(v / pas) % 2 === 0 ? fmt(v, q.tm < 10 ? 1 : 0) : ''), fy: (v) => String(v), nx: 't (' + q.u + ')', ny: 'uC (V)', cy: C.traj }); for (let i = 0; i <= 50; i++) if (i % 5) S.ligne(G.X(i * q.tm / 50), G.y0, G.X(i * q.tm / 50), G.y1, ENCRE, 0.8, 0.07);
      S.ligne(G.x0, G.Y(uf()), G.x1, G.Y(uf()), C.vert, 3, 0.85, 9); G.courbe(f, C.traj, 6.5); const pp = rep ? p : gp(p, t), ti = (uf() - u0()) / pp, xe = Math.min(q.tm, q.ch ? (q.uM * 0.99 - u0()) / pp : ti), al = rep ? 0.35 : 1; trace(S, [[G.X(0), G.Y(u0())], [G.X(xe), G.Y(u0() + pp * xe)]], C.vit, 5, { alpha: al }); S.disque(G.X(0), G.Y(u0()), 7 * k, C.vit, '#fff', 1, 2); if (ti < q.tm) { S.ctx.save(); S.ctx.globalAlpha = al; if (q.ch) S.ligne(G.X(ti), G.Y(uf()), G.X(ti), G.y0, C.vit, 3, al, 8); S.disque(G.X(ti), G.Y(uf()), 8 * k, C.vit, '#fff', al, 2.2); S.ctx.globalAlpha = rep ? 0.8 : 1; const bord = ti > q.tm * 0.84; S.texte(rep ? 'lu : ' + fmt(lu, 1) : 'τ ?', G.X(ti) + (bord ? -14 : 12) * k, G.y0 - (rep || bord ? 60 : 24) * k, rep ? 26 : 36, C.vit, bord ? 'right' : 'left', !rep); S.ctx.restore(); }
      if (!rep) { const x = ti * 0.62, m = [G.X(x), G.Y(u0() + pp * x)]; S.po = m; const u = 0.5 + 0.5 * Math.sin(t * 3); S.disque(m[0], m[1], (17 + 7 * u) * k, null, C.vit, 0.55 - 0.35 * u, 3); S.disque(m[0], m[1], 13 * k, C.vit, '#fff', 1, 3); }
      else { const a = doux(part(t, tr + 0.1, tr + 1)), b = doux(part(t, tr + 1, tr + 1.7)), c = doux(part(t, tr + 1.7, tr + 2.4)), ok = Math.abs(lu - T) <= T * 0.08; if (a) trace(S, [[G.X(0), G.Y(u0())], [G.X(T * a), G.Y(u0() + (uf() - u0()) * a)]], C.pos, 5); if (b) { S.ligne(G.X(T), G.Y(Math.max(uf(), f(T))), G.X(T), G.Y(Math.max(uf(), f(T))) + (G.y0 - G.Y(Math.max(uf(), f(T)))) * b, C.pos, 3.6, 1, 8); S.disque(G.X(T), G.Y(uf()), 9 * k, C.pos, '#fff', 1, 2.4); } if (c) { S.ligne(G.X(T), G.Y(f(T)), G.X(T) - (G.X(T) - G.x0) * c, G.Y(f(T)), C.orange, 3.4, 1, 8); G.point(T, f(T), C.orange, 10); S.texte((q.ch ? '63 %' : '37 %') + ' de E', G.X(T) + 20 * k, G.Y(f(T)) + (q.ch ? 24 : -18) * k, 28, C.orange, 'left', false); }
        if (b > 0.5) S.texte((ok ? 'Bravo : ' : '') + 'τ = ' + fmt(T, 1) + ' ' + q.u, G.x1 - 10 * k, (G.y0 + G.y1) / 2 + (q.ch ? 0.12 : -0.05) * (G.y0 - G.y1), 48, ok ? C.acc : C.pos, 'right', false); }
    }
  };
}
export const SCENES = { familles, reactions, exotau };
