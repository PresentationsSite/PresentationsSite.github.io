/* Chapitre « Mécanique des fluides » */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, lueur, vecteur, phase, glisse, fmt, borne } from './outils.js';

/* Poussée d'Archimède : le dynamomètre « perd » exactement le poids du liquide déplacé */
function dyna() {
  const L = { eau: ['Eau', 1000, 'rgba(70,150,255,.45)'], sel: ['Eau très salée', 1200, 'rgba(90,200,230,.45)'], huile: ['Huile', 900, 'rgba(255,200,70,.45)'], alcool: ['Éthanol', 790, 'rgba(200,170,255,.42)'] }, V = 1e-4, P0 = 2.65, G = 9.8, T = 6;
  return {
    alt: 'Un objet suspendu à un dynamomètre descend dans un vase plein : la force lue diminue du poids du liquide qui déborde', duree: T, auto: 1, garder: 1, haut: 10, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { S.choix(S.groupe(), 'l', Object.keys(L).map((n) => ({ cle: n, html: L[n][0] })), 'eau'); },
    dessiner(S, t) {
      const z = pleine(S, 16), k = S.k, q = L[S.v.l], c = S.ctx, W = Math.min(z.w, z.h * 1.5), x = S.W / 2 - W * 0.14, sol = z.y + z.h - 6 * k, hv = z.h * 0.46, wv = W * 0.34, ho = hv * 0.42, wo = wv * 0.4, yl = sol - hv * 0.86, u = doux(part(t, 0.6, T - 0.9)), yo = yl - ho * 1.35 + u * (ho * 1.35 + hv * 0.16), im = borne((yo + ho - yl) / ho, 0, 1), pa = q[1] * V * im * G, F = P0 - pa, cc = q[2].replace(/[\d.]+\)$/, ''); S.ligne(z.x, sol, z.x + z.w, sol, ENCRE, 3, 0.7);
      const cyl = () => { const g = c.createLinearGradient(x - wo / 2, 0, x + wo / 2, 0); g.addColorStop(0, '#6E7B88'); g.addColorStop(0.35, '#EDF2F6'); g.addColorStop(1, '#5D6975'); S.rect(x - wo / 2, yo, wo, ho, g, null, 5 * k); }; const hD = z.h * 0.34, yd = z.y + 2 * k, wd = 44 * k; S.ligne(x, yd + hD, x, yo, ENCRE, 3); cyl(); S.rect(x - wv / 2, yl, wv, sol - yl, q[2]); trace(S, [[x - wv / 2, sol - hv], [x - wv / 2, sol], [x + wv / 2, sol], [x + wv / 2, yl + 14 * k], [x + wv / 2 + W * 0.12, yl + 40 * k]], ENCRE, 4, { lueur: 0 }); trace(S, [[x + wv / 2, sol - hv], [x + wv / 2, yl], [x + wv / 2 + W * 0.13, yl + 27 * k]], ENCRE, 4, { lueur: 0 });
      S.rect(x - wd / 2, yd, wd, hD, 'rgba(20,24,28,.75)', ENCRE, 8 * k); const Y = (f) => yd + 20 * k + f / 3 * (hD - 34 * k); for (let i = 0; i <= 6; i++) { S.ligne(x + wd / 2 - 3 * k, Y(i / 2), x + wd / 2 - (i % 2 ? 11 : 18) * k, Y(i / 2), ENCRE, 2); if (i % 2 === 0) S.texte(String(i / 2), x + wd / 2 + 16 * k, Y(i / 2), 21, encre(0.9), 'left', false); } S.rect(x - wd / 2 + 4 * k, Y(F) - 3 * k, wd - 8 * k, 7 * k, C.force); S.ligne(x, Y(F), x, yd + hD, C.force, 4); S.texte(fmt(F, 2) + ' N', x - wd / 2 - 16 * k, Y(F), 38, C.force, 'right', false);
      const xb = x + wv / 2 + W * 0.21, wb = W * 0.2, hb = hv * 0.5, nv = im * 0.62; S.rect(xb - wb * 0.62, sol - 24 * k, wb * 1.24, 24 * k, '#4B5A6C', ENCRE, 5 * k); const yb = sol - 26 * k; if (nv > 0.01) S.rect(xb - wb / 2, yb - hb * nv, wb, hb * nv, q[2]); trace(S, [[xb - wb / 2, yb - hb], [xb - wb / 2, yb], [xb + wb / 2, yb], [xb + wb / 2, yb - hb]], ENCRE, 4, { lueur: 0 }); if (im > 0.01 && im < 0.995) for (let i = 0; i < 3; i++) { const v = (t * 2 + i / 3) % 1; S.disque(xb - wb * 0.18, yl + 40 * k + (yb - hb * nv - yl - 40 * k) * v * v, 6 * k, cc + '.95)'); } S.texte(fmt(pa, 2) + ' N', xb, yb - hb * 0.32, 38, C.vit, 'center', false); S.texte('liquide débordé', xb, yb - hb - 24 * k, 23, C.vit, 'center', false);
      if (im > 0.05) vecteur(S, x - wo * 0.95, yo + ho / 2 + pa * 24 * k, 0, pa * 60 * k, C.pos, null, { ep: 7 }); if (large(S)) { S.texte('perdu : ' + fmt(P0 - F, 2) + ' N', z.x + z.w * 0.02, z.y + z.h * 0.12, 30, C.force, 'left', false); }
    }
  };
}

/* Écoulement autour d'un cylindre : les lignes se resserrent, le fluide accélère */
function lignes() {
  const P = []; for (let i = 0; i < 260; i++) P.push([Math.random(), (i + 0.5) / 260 * 2 - 1]); let t0 = 0; const A = 1;
  const vit = (x, y) => { const r2 = Math.max(x * x + y * y, 1e-3), r4 = r2 * r2; return [1 - A * (x * x - y * y) / r4, -2 * A * x * y / r4]; };
  return {
    alt: 'Des particules de fluide contournent un cylindre ; elles vont plus vite là où les lignes de courant se resserrent', auto: 1, duree: 3600, sansTemps: 1, garder: 1, haut: 8, monde: { w: 10, h: 5 },
    construire(S) { const g = S.groupe(); S.bascule(g, 'l', 'Lignes de courant', true); S.bascule(g, 'v', 'Vitesses', false); this.Q = null; },
    dessiner(S, t) {
      const z = S.zone, k = S.k, R = Math.min(z.h, S.W) * 0.2, cx = S.W / 2, cy = z.y + z.h / 2, X = S.W / 2 / R + 0.3, Hy = z.h / 2 / R, dt = borne(t - t0, 0, 0.05), c = S.ctx; t0 = t; c.save(); c.beginPath(); c.rect(0, z.y, S.W, z.h); c.clip(); const g = c.createLinearGradient(0, z.y, 0, z.y + z.h); g.addColorStop(0, 'rgba(40,110,200,.10)'); g.addColorStop(0.5, 'rgba(40,110,200,.28)'); g.addColorStop(1, 'rgba(40,110,200,.10)'); S.rect(0, z.y, S.W, z.h, g);
      const ligne = (psi) => { const L = []; for (let i = 0; i <= 120; i++) { const x = -X + 2 * X * i / 120; let a = Math.abs(psi), lo = a, hi = a + 2.2; for (let n = 0; n < 24; n++) { const m = (lo + hi) / 2, r = x * x + m * m; if (m * (1 - A / r) < a || r < 1) lo = m; else hi = m; } L.push([cx + x * R, cy - Math.sign(psi) * lo * R]); } return L; }; if (S.v.l) for (let i = 0; i < 9; i++) { const p = (i + 0.35) * Hy / 9; [1, -1].forEach((s) => trace(S, ligne(s * p), C.vert, 2.4, { alpha: 0.5, lueur: 0 })); }
      if (!this.Q || this.Q.H !== Hy) { this.Q = P.map((p) => { let x = -X + 2 * X * p[0], y = p[1] * Hy; if (x * x + y * y < 1.1) x += 2.4; return { x, y }; }); this.Q.H = Hy; } this.Q.forEach((p) => { const v = vit(p.x, p.y), f = Math.min(1, 1); p.x += v[0] * dt * 0.95 * f; p.y += v[1] * dt * 0.95 * f; if (p.x > X || p.x * p.x + p.y * p.y < 1.0) { p.x = -X; p.y = (Math.random() * 2 - 1) * Hy; } const n = Math.hypot(v[0], v[1]), u = borne(n / 2, 0, 1), col = u > 0.55 ? 'rgb(255,' + Math.round(240 - 140 * (u - 0.55) / 0.45) + ',86)' : 'rgb(' + Math.round(86 + 169 * u / 0.55) + ',' + Math.round(193 + 47 * u / 0.55) + ',' + Math.round(255 - 169 * u / 0.55) + ')', x = cx + p.x * R, y = cy - p.y * R; if (S.v.v) { if (Math.abs(p.y) < Hy) S.ligne(x, y, x + v[0] * 22 * k, y - v[1] * 22 * k, col, 3, 0.9); } S.disque(x, y, 4.6 * k, col); }); c.restore(); bille(S, cx, cy, R, '#8795A5');
    }
  };
}

/* Effet Venturi : dans l'étranglement, la vitesse augmente et la pression baisse */
function venturi() {
  const N = []; for (let i = 0; i < 130; i++) N.push([(i * 0.6180339) % 1, ((i * 0.7548777) % 1) * 1.84 - 0.92]); let t0 = 0; const g = glisse(8);
  return {
    alt: 'L\'eau accélère dans la partie étroite d\'un tube, et la pression y est plus faible : le niveau dans le tube vertical y est le plus bas', auto: 1, duree: 3600, sansTemps: 1, garder: 1, haut: 10, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 's', label: 'Section S₂/S₁', min: 0.4, max: 1, pas: 0.02, val: 0.55, fmt: (x) => fmt(x, 2) }); S.curseur(S.groupe(), { cle: 'v', label: 'Vitesse v₁', min: 0.4, max: 1.5, pas: 0.05, val: 1, fmt: (x) => fmt(x, 2) + ' m·s⁻¹' }); this.s = S.sortie(S.groupe()); this.s.style.minWidth = '16ch'; },
    dessiner(S, t) {
      const z = S.zone, k = S.k, s = g(S.v.s, t), c = S.ctx, dt = borne(t - t0, 0, 0.05), W = S.W, y = z.y + z.h * 0.71, h1 = z.h * 0.24; t0 = t; const sec = (u) => 1 - (1 - s) * Math.exp(-Math.pow((u - 0.5) / 0.14, 4)), haut = (u) => h1 * sec(u), P = [], Q = []; for (let i = 0; i <= 160; i++) { const u = i / 160; P.push([u * W, y - haut(u)]); Q.unshift([u * W, y + haut(u)]); } const gr = c.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, 'rgba(60,140,255,.55)'); gr.addColorStop(0.5, 'rgba(120,200,255,.35)'); gr.addColorStop(1, 'rgba(60,140,255,.55)'); c.beginPath(); P.concat(Q).forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = gr; c.fill();
      const v1 = S.v.v, v2 = v1 / s, dp = 0.5 * 1000 * (v2 * v2 - v1 * v1), H0 = z.h * 0.35, tubes = [0.17, 0.5, 0.83], lv = [0, 0, 0].map((q, i) => (i === 1 ? borne(1 - dp / 3400, 0.03, 1) : 1)); tubes.forEach((u, i) => { const x = u * W, w = 30 * k, yb = y - haut(u) + 2 * k, hh = H0 * 0.95 * lv[i], top = y - h1 - H0; S.rect(x - w / 2, yb - hh - (i === 1 ? 0 : 0), w, hh + 3 * k, 'rgba(70,150,255,.75)'); S.ligne(x - w / 2, yb, x - w / 2, top, ENCRE, 4, 0.9); S.ligne(x + w / 2, yb, x + w / 2, top, ENCRE, 4, 0.9); S.ellipse && 0; S.texte(['P₁', 'P₂', 'P₁'][i], x + w / 2 + 14 * k, yb - hh, 32, i === 1 ? C.force : C.pos, 'left'); });
      const bord = (L) => { let seg = []; L.forEach((p) => { if (L === P && tubes.some((u) => Math.abs(p[0] - u * W) < 14 * k)) { trace(S, seg, ENCRE, 4.5, { lueur: 0 }); seg = []; } else seg.push(p); }); trace(S, seg, ENCRE, 4.5, { lueur: 0 }); }; bord(P); bord(Q); N.forEach((p) => { p[0] += v1 / sec(p[0]) * dt * 0.115; if (p[0] > 1) { p[0] -= 1; } S.disque(p[0] * W, y + p[1] * haut(p[0]), 5 * k, '#fff', null, 0.85); }); [[0.17, v1], [0.5, v2]].forEach((q, i) => { S.fleche(q[0] * W - q[1] * 26 * k, y, q[0] * W + q[1] * 26 * k, y, C.vit, 7); S.texte(i ? 'v₂' : 'v₁', q[0] * W, y + 30 * k, 30, C.vit, 'center'); }); this.s.innerHTML = '<b>v₂ = ' + fmt(v2, 2) + ' m·s⁻¹</b>';
    }
  };
}
export const SCENES = { dyna, lignes, venturi };
