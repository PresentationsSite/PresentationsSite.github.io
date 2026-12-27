/* Chapitre « Lunette astronomique » : toutes les distances en unités de dessin ; angles exagérés */
import { C, ENCRE, encre, doux, part, large, pleine, trace, cercle, bille, lueur, vecteur, glisse, image, fmt, borne } from './outils.js';

const J = '#FFD84A';
function lentille(S, x, y, h, col, nom, al) { const k = S.k, a = al === undefined ? 1 : al, c = S.ctx; c.save(); c.globalAlpha = a; const g = c.createLinearGradient(x - 14 * k, 0, x + 14 * k, 0); g.addColorStop(0, 'rgba(150,210,255,.05)'); g.addColorStop(0.5, 'rgba(150,210,255,.35)'); g.addColorStop(1, 'rgba(150,210,255,.05)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, 13 * k, h, 0, 0, 7); c.fill(); S.fleche(x, y, x, y - h, col, 4); S.fleche(x, y, x, y + h, col, 4); c.restore(); if (nom) { c.save(); c.globalAlpha = a; S.texte(nom, x, y - h - 20 * k, 24, col, 'center', false); c.restore(); } }
function rayon(S, P, col, ep, al, fl) { trace(S, P, col, ep, { alpha: al, lueur: al > 0.6 ? 6 : 0 }); if (fl !== 0) for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d < 70 * S.k) continue; const u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], m = [a[0] + (b[0] - a[0]) * 0.5, a[1] + (b[1] - a[1]) * 0.5], q = 9 * S.k, c = S.ctx; c.save(); c.globalAlpha = al; c.fillStyle = col; c.beginPath(); c.moveTo(m[0] + u[0] * q, m[1] + u[1] * q); c.lineTo(m[0] - u[0] * q - u[1] * q * 0.7, m[1] - u[1] * q + u[0] * q * 0.7); c.lineTo(m[0] - u[0] * q + u[1] * q * 0.7, m[1] - u[1] * q - u[0] * q * 0.7); c.fill(); c.restore(); } }
const axe = (S, y, x0, x1) => S.fleche(x0, y, x1, y, encre(0.55), 1.8);
const foyer = (S, x, y, n, col, dy) => { S.ligne(x, y - 7 * S.k, x, y + 7 * S.k, col, 3); S.texte(n, x, y + (dy || 26) * S.k, 24, col, 'center'); };
const angleS = (S) => S.curseur(S.groupe(), { cle: 'a', label: 'Inclinaison', min: -14, max: 14, pas: 0.5, val: 7, fmt: (x) => fmt(x) + '°' });

/* Faisceau venu de l'infini : l'image se forme dans le plan focal */
function lent() {
  const L = {}, g = glisse(9), gm = glisse(4);
  return {
    alt: 'Une lentille convergente : des rayons parallèles convergent dans le plan focal image ; un point du plan focal objet donne des rayons parallèles', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.choix(S.groupe('Objet'), 'm', [{ cle: 'inf', html: 'à l\'infini' }, { cle: 'foc', html: 'dans le plan focal' }], 'inf'); angleS(S); },
    dessiner(S, t) {
      const z = pleine(S, 20), k = S.k, y = z.y + z.h / 2, O = z.x + z.w * 0.46, f = z.w * 0.27, h = z.h * 0.42, a = Math.tan(g(S.v.a, t) * Math.PI / 180), inf = S.v.m === 'inf', ye = f * a; axe(S, y, z.x, z.x + z.w); S.ligne(O + (inf ? f : -f), z.y + 6 * k, O + (inf ? f : -f), z.y + z.h - 6 * k, C.violet, 2.2, 0.8, 8); S.texte(inf ? 'plan focal image' : 'plan focal objet', O + (inf ? f : -f) + ((inf ? 12 : -12) * (large(S) ? 1 : -1)) * k, z.y + 18 * k, 22, C.violet, inf === large(S) ? 'left' : 'right', false);
      for (let i = -2; i <= 2; i++) { const d = i * h * 0.34, ep = i ? 3.2 : 5.5; if (inf) { const X = O + f, m = (ye - d) / f; rayon(S, [[z.x, y + d - (O - z.x) * a], [O, y + d], [X, y + ye], [z.x + z.w, y + ye + m * (z.x + z.w - X)]], J, ep, i ? 0.75 : 1); } else rayon(S, [[O - f, y + ye], [O, y + d], [z.x + z.w, y + d - a * (z.x + z.w - O)]], J, ep, i ? 0.75 : 1); }
      lentille(S, O, y, h, C.pos); foyer(S, O + f, y, 'F′', C.violet, ye > 0 ? -24 : 28); foyer(S, O - f, y, 'F', C.violet, !inf && ye > 0 ? -24 : 28); S.texte('O', O - 20 * k, y + 22 * k, 24, C.pos, 'center'); const p = [O + (inf ? f : -f), y + ye]; lueur(S, p[0], p[1], 30 * k, 'rgba(255,216,74,.8)', 1); S.disque(p[0], p[1], 8 * k, '#fff', J, 1, 3); S.texte(inf ? 'B′' : 'B', p[0] + (inf ? 24 : -24) * k, p[1] + (ye > 0 ? 24 : -20) * k, 28, ENCRE, 'center');
    }
  };
}

/* Construction de la lunette afocale, étape par étape */
function tuto() {
  const ET = ['objectif', 'oculaire : F′ob et Foc confondus', 'rayon par Oob : non dévié', 'image B₁ dans le plan focal', 'droite B₁Ooc : direction de sortie', 'le faisceau sort parallèle', 'α′ > α : l\'image paraît plus grande'], D = 1.9;
  return {
    alt: 'Tracé des rayons dans une lunette afocale, en sept étapes', duree: ET.length * D + 0.4, auto: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: (t) => 'étape ' + Math.min(ET.length, Math.floor(t / D) + 1) + ' / ' + ET.length,
    construire(S) { S.curseur(S.groupe(), { cle: 'g', label: 'f′ob / f′oc', min: 1.5, max: 5, pas: 0.1, val: 2.8, fmt: (x) => '× ' + fmt(x) }); },
    dessiner(S, t) {
      const z = pleine(S, 20), k = S.k, y = z.y + z.h * 0.5, G = S.v.g, x1 = z.x + z.w * 0.13, tot = z.w * 0.63, f2 = tot / (1 + G), f1 = tot - f2, F = x1 + f1, x2 = x1 + tot, a = 0.075, yb = f1 * a, h1 = z.h * 0.4, h2 = z.h * 0.34, X = z.x + z.w, e = (n) => doux(part(t, n * D, n * D + 0.9)), b = yb / f2, S1 = (x) => y + (x - x1) * a; axe(S, y, z.x, X);
      const col = (n) => (Math.floor(t / D) === n || t >= ET.length * D ? 1 : 0.8); S.texte(ET[Math.min(ET.length - 1, Math.floor(t / D))], S.W / 2, z.y + 14 * k, 26, encre(0.9), 'center', false);
      let u = e(0); if (u) { lentille(S, x1, y, h1 * u, C.pos, null, u); S.texte('objectif', x1, y + h1 + 14 * k, 22, C.pos, 'center', false); S.ligne(F, y - 7 * k, F, y + 7 * k, C.pos, 3); S.texte('F′ob', F - 22 * k, y - 28 * k, 24, C.pos, 'center'); } u = e(1); if (u) { lentille(S, x2, y, h2 * u, C.traj, null, u); S.texte('oculaire', x2, y + h2 + 14 * k, 22, C.traj, 'center', false); S.texte('= Foc', F + 40 * k, y - 28 * k, 24, C.traj, 'center'); }
      u = e(2); if (u) { const x = z.x + (F - z.x) * u; rayon(S, [[z.x, S1(z.x)], [x, S1(x)]], J, 5, col(2)); const r = 90 * k; S.ctx.save(); S.ctx.strokeStyle = J; S.ctx.lineWidth = 2.6 * k; S.ctx.beginPath(); S.ctx.arc(x1, y, (x1 - z.x) * 0.72, Math.PI, Math.PI + Math.atan(a)); S.ctx.stroke(); S.ctx.restore(); S.texte('α', z.x + 6 * k, y - 26 * k * 0.6 - (x1 - z.x) * a, 28, J, 'left'); void r; }
      u = e(3); if (u) { S.ligne(F, y - z.h * 0.3, F, y + z.h * 0.3, C.violet, 2, 0.6 * u, 7); S.fleche(F, y, F, y + yb * u, C.vert, 5); if (u > 0.8) S.texte('B₁', F + 20 * k, y + yb + 20 * k, 26, C.vert, 'left'); }
      u = e(4); if (u) { const p0 = [F, y + yb], p1 = [x2, y], x = X; S.ligne(p0[0], p0[1], p0[0] + (x - p0[0]) * u, p0[1] - b * (x - p0[0]) * u, ENCRE, 2.6, 0.85, 8); void p1; }
      u = e(5); if (u) [-0.55, 0, 0.42].forEach((q) => { const d = q * h1, yy = S1(x1) + d, m = (y + yb - yy) / f1, xo = y + yb + m * f2, P = [[z.x, S1(z.x) + d], [x1, yy], [F, y + yb], [x2, xo], [X, xo - b * (X - x2)]], n = u * 4, R = [P[0]]; for (let i = 0; i < 4; i++) { if (n >= i + 1) R.push(P[i + 1]); else { const v = n - i; if (v > 0) R.push([P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v]); break; } } rayon(S, R, J, 4, 0.95); });
      u = e(6); if (u) { const r = f2 * 0.62; S.ctx.save(); S.ctx.strokeStyle = C.orange; S.ctx.fillStyle = 'rgba(255,180,63,.25)'; S.ctx.lineWidth = 3.4 * k; S.ctx.beginPath(); S.ctx.moveTo(x2, y); S.ctx.arc(x2, y, r + 40 * k, -Math.atan(b) * u, 0); S.ctx.closePath(); S.ctx.fill(); S.ctx.beginPath(); S.ctx.arc(x2, y, r + 40 * k, -Math.atan(b) * u, 0); S.ctx.stroke(); S.ctx.restore(); S.texte('α′', x2 + (r + 66 * k), y - Math.tan(Math.atan(b) / 2) * (r + 66 * k), 32, C.orange, 'center'); S.texte('G = α′/α = f′ob/f′oc = ' + fmt(G), S.W / 2, z.y + z.h - 16 * k, 28, C.orange, 'center', false); }
    }
  };
}

/* Pouvoir séparateur : la rétine est une mosaïque, un détail plus petit qu'une case ne se voit pas */
function separ() {
  const EPS = 3e-4, O = { sat: { n: 'Saturne', a: 2.2e-4 }, lune: { n: 'Cratère de la Lune', a: 2.4e-4 }, avion: { n: 'Avion à 10 km', a: 6e-3 }, hub: { n: 'Hublot de l\'avion', a: 3e-5 } }, g = glisse(6), pt = document.createElement('canvas'), gr = document.createElement('canvas');
  const dessin = (c, o, r) => { c.save(); if (o === 'sat') { c.rotate(-0.35); const q = c.createLinearGradient(0, -r * 0.45, 0, r * 0.45); q.addColorStop(0, '#F5DFA8'); q.addColorStop(0.5, '#D9B36A'); q.addColorStop(1, '#F0D090'); const an = (a, b) => { c.beginPath(); c.ellipse(0, 0, r, r * 0.3, 0, a, b); c.lineWidth = r * 0.2; c.strokeStyle = '#E8D9B0'; c.stroke(); }; an(Math.PI, 2 * Math.PI); c.beginPath(); c.arc(0, 0, r * 0.46, 0, 7); c.fillStyle = q; c.fill(); an(0, Math.PI); } else if (o === 'lune') { c.fillStyle = '#A7A9AD'; c.fillRect(-9 * r, -9 * r, 18 * r, 18 * r); [[0, 0, 1], [1.7, 0.9, 0.5], [-1.6, 1.1, 0.62], [-1.2, -1.4, 0.4], [1.4, -1.5, 0.7]].forEach((v) => { c.beginPath(); c.arc(v[0] * r, v[1] * r, v[2] * r, 0, 7); c.fillStyle = '#D9DADD'; c.fill(); c.beginPath(); c.arc(v[0] * r + 0.07 * r, v[1] * r + 0.07 * r, v[2] * r * 0.84, 0, 7); c.fillStyle = '#6E7176'; c.fill(); }); } else if (o === 'avion' || o === 'hub') { const e = o === 'hub' ? r * 100 : r; c.fillStyle = '#E9EEF3'; c.beginPath(); c.roundRect(-e, -e * 0.09, 2 * e, e * 0.18, e * 0.09); c.fill(); c.beginPath(); c.moveTo(-e * 0.1, 0); c.lineTo(e * 0.25, 0); c.lineTo(-e * 0.3, e * 0.42); c.lineTo(-e * 0.42, e * 0.42); c.fill(); c.beginPath(); c.moveTo(-e * 0.95, -e * 0.05); c.lineTo(-e * 0.7, -e * 0.05); c.lineTo(-e * 0.92, -e * 0.38); c.lineTo(-e * 1.02, -e * 0.38); c.fill(); if (o === 'avion') { c.fillStyle = '#2B3A4B'; for (let i = 0; i < 16; i++) { c.beginPath(); c.arc(-e * 0.6 + i * e * 0.085, -e * 0.025, e * 0.014, 0, 7); c.fill(); } } else { c.fillStyle = '#2B3A4B'; for (let i = -6; i <= 6; i++) { c.beginPath(); c.ellipse(i * r * 5, -0.0, r * 0.8, r, 0, 0, 7); c.fill(); } } } c.restore(); };
  return {
    alt: 'Ce que voit l\'œil à travers une lunette : quand l\'angle dépasse le pouvoir séparateur de l\'œil, les détails apparaissent', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.choix(S.groupe(), 'o', Object.keys(O).filter((n) => n !== 'hub').map((n) => ({ cle: n, html: O[n].n })), 'sat'); S.curseur(S.groupe(), { cle: 'G', label: 'Grossissement', min: 0, max: 2.3, pas: 0.02, val: 0, fmt: (x) => (x ? '× ' + Math.round(Math.pow(10, x)) : 'œil nu') }); },
    dessiner(S, t) {
      const z = pleine(S, 30), k = S.k, lg = large(S), R = lg ? Math.min(z.h * 0.49, z.w * 0.32) : Math.min(z.w * 0.48, z.h * 0.36), cx = lg ? z.x + R + z.w * 0.06 : S.W / 2, cy = lg ? z.y + z.h / 2 : z.y + R, G = Math.pow(10, g(S.v.G, t)), th = O[S.v.o].a * G, n = 56, pas = EPS * 0.8, champ = n * pas, r = th / 2 / champ * n;   /* n cases de rétine sur le champ */
      gr.width = gr.height = n * 8; let c = gr.getContext('2d'); c.fillStyle = S.v.o === 'avion' ? '#3E7FC4' : '#05070c'; c.fillRect(0, 0, n * 8, n * 8); c.translate(n * 4, n * 4); dessin(c, S.v.o, r * 8); pt.width = pt.height = n; c = pt.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(gr, 0, 0, n, n); const x = S.ctx; x.save(); x.beginPath(); x.arc(cx, cy, R, 0, 7); x.clip(); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(pt, cx - R, cy - R, 2 * R, 2 * R); x.restore(); S.disque(cx, cy, R, null, encre(0.7), 1, 5);
      const net = th > EPS, xa = lg ? cx + R + 70 * k : z.x + 30 * k, xb = z.x + z.w - 24 * k, ya = lg ? cy + 10 * k : cy + R + (z.y + z.h - cy - R) * 0.55, X = (a) => xa + (Math.log10(a) + 4.3) / 3.2 * (xb - xa), h = 30 * k; S.rect(xa, ya, X(EPS) - xa, h, C.force, null, 6 * k, 0.55); S.rect(X(EPS), ya, xb - X(EPS), h, C.vert, null, 6 * k, 0.55); if (lg) { S.texte('un simple point', xa + 2 * k, ya + h + 22 * k, 21, C.force, 'left', false); S.texte('détails visibles', xb, ya + h + 22 * k, 21, C.vert, 'right', false); } S.ligne(X(EPS), ya - 10 * k, X(EPS), ya + h + 10 * k, ENCRE, 3); S.texte('3 × 10⁻⁴ rad', X(EPS), ya + h + (lg ? 52 : 26) * k, 22, encre(0.9), 'center', false); const xt = borne(X(th), xa, xb); S.fleche(xt, ya - 62 * k, xt, ya - 4 * k, net ? C.vert : C.force, 6); S.texte('angle vu : G × α', borne(xt, xa + 80 * k, xb - 80 * k), ya - 82 * k, 26, net ? C.vert : C.force, 'center', false);
    }
  };
}

/* La lunette devant l'œil : une image plus grande sur la rétine */
function oeil() {
  const ga = glisse(9), gg = glisse(9);
  return {
    alt: 'Une lunette afocale placée devant l\'œil agrandit l\'image formée sur la rétine', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.choix(S.groupe(), 'm', [{ cle: 'nu', html: 'Œil nu' }, { cle: 'lun', html: 'Avec la lunette' }], 'lun'); S.curseur(S.groupe(), { cle: 'g', label: 'Grossissement', min: 1.5, max: 4, pas: 0.1, val: 3, fmt: (x) => '× ' + fmt(x) }); S.curseur(S.groupe(), { cle: 'a', label: 'α', min: 1, max: 4, pas: 0.1, val: 2.6, fmt: (x) => fmt(x) + '°' }); },
    dessiner(S, t) {
      const z = pleine(S, 16), k = S.k, y = z.y + z.h / 2, lun = S.v.m === 'lun', G = gg(S.v.g, t), a = Math.tan(ga(S.v.a, t) * Math.PI / 180), X = z.x + z.w, ro = Math.min(z.h * 0.3, z.w * 0.1), xo = X - ro * 2.15, xr = xo + ro * 1.72, x1 = z.x + z.w * 0.09, x2 = xo - ro * 1.0, tot = x2 - x1, f2 = tot / (1 + G), f1 = tot - f2, F = x1 + f1, ap = lun ? a * G : a, R = (xr - xo) * ap; axe(S, y, z.x, X); const c = S.ctx, cx = xo + ro * 0.78;
      const g = c.createRadialGradient(cx, y, ro * 0.3, cx, y, ro); g.addColorStop(0, 'rgba(255,255,255,.04)'); g.addColorStop(1, 'rgba(255,255,255,.20)'); S.disque(cx, y, ro, g, encre(0.85), 1, 3); c.save(); c.strokeStyle = C.force; c.lineWidth = 7 * k; c.beginPath(); c.arc(cx, y, ro * 0.95, -0.95, 0.95); c.stroke(); c.restore(); S.texte('rétine', cx + ro * 0.55, y - ro - 16 * k, 22, C.force, 'center', false);
      const h1 = z.h * 0.42, h2 = z.h * 0.24, q = [-0.42, 0, 0.42]; if (lun) { q.forEach((v) => { const d = v * Math.min(h1, h2 * G) * 0.8, y0 = y + d - (x1 - z.x) * a, yB = y + f1 * a, yo = yB + (yB - y - d) / f1 * f2, yl = yo - ap * (xo - x2); rayon(S, [[z.x, y0], [x1, y + d], [F, yB], [x2, yo], [xo, yl], [xr, y - R]], J, v ? 3.2 : 5, v ? 0.7 : 1); }); lentille(S, x1, y, h1, C.pos, null); lentille(S, x2, y, h2, C.traj, null); S.fleche(F, y, F, y + f1 * a, C.vert, 5); S.texte('objectif', x1 + 12 * k, y + h1 + 16 * k, 22, C.pos, 'center', false); S.texte('oculaire', x2, y + h2 + 16 * k, 22, C.traj, 'center', false); }
      else q.forEach((v) => { const d = v * ro * 0.9; rayon(S, [[z.x, y + d - (xo - z.x) * a], [xo, y + d], [xr, y + R]], J, v ? 3.2 : 5, v ? 0.7 : 1); }); lentille(S, xo, y, ro * 0.62, C.pos, null); S.fleche(xr, y, xr, lun ? y - R : y + R, C.orange, 8); S.texte(lun ? 'image × ' + fmt(G) : 'image', cx, y + ro + 24 * k, 26, C.orange, 'center', false);
    }
  };
}
export const SCENES = { lentille: lent, tuto, separ, oeil };
