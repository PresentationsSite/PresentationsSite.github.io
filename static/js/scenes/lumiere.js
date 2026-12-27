/* Chapitre « Diffraction et interférences » */
import { C, ENCRE, encre, doux, part, large, deux, pleine, trace, cercle, bille, lueur, vecteur, graphe, phase, glisse, spectre as teinte, rvb, image, fmt, borne, CLAIR as CLAIR_ } from './outils.js';

const sinc2 = (x) => (Math.abs(x) < 1e-6 ? 1 : Math.pow(Math.sin(x) / x, 2));
/* Laser, obstacle, écran vu de profil : figure sur l'écran et courbe d'intensité à côté */
function montage(S, o) {
  const z = pleine(S, 26), k = S.k, c = S.ctx, lg = large(S), H = z.h, cy = z.y + H / 2, col = teinte(o.l), xo = z.x + z.w * (lg ? 0.17 : 0.16), xe = xo + z.w * (lg ? 0.46 : 0.42) * (0.45 + 0.55 * o.D / 3), le = Math.min(84 * k, z.w * 0.13), Y = (y) => cy - y / o.ym * H * 0.48;   // y en cm sur l'écran
  const g = c.createLinearGradient(z.x, 0, xo, 0); S.rect(z.x, cy - 19 * k, z.w * 0.075, 38 * k, '#46566A', ENCRE, 6 * k); S.rect(z.x + z.w * 0.075, cy - 4 * k, xo - z.x - z.w * 0.075, 8 * k, rvb(col, 0.95)); lueur(S, xo, cy, 40 * k, rvb(col, 0.6), 1); void g;
  const n = 90; c.save(); c.globalCompositeOperation = CLAIR_ ? 'source-over' : 'lighter'; for (let i = 0; i < n; i++) { const y0 = -o.ym + 2 * o.ym * i / n, y1 = y0 + 2 * o.ym / n, I = o.env((y0 + y1) / 2); if (I < 0.004) continue; c.fillStyle = rvb(col, 0.5 * Math.pow(I, 0.6)); c.beginPath(); c.moveTo(xo, cy); c.lineTo(xe, Y(y0)); c.lineTo(xe, Y(y1) - 0.6); c.closePath(); c.fill(); } c.restore();
  S.rect(xe, z.y + H * 0.02, le, H * 0.96, '#07090c', encre(0.7), 4 * k); const m = Math.round(H * 0.96 / 1.5); for (let i = 0; i < m; i++) { const y = o.ym - 2 * o.ym * (i + 0.5) / m, I = o.I(y); if (I > 0.002) { c.fillStyle = rvb(col, Math.pow(I, 0.55)); c.fillRect(xe + 2 * k, Y(y) - 1, le - 4 * k, H * 0.96 / m + 1); } }
  const xc = xe + le + 16 * k, wc = Math.min(z.x + z.w - xc - 34 * k, 340 * k), P = []; for (let i = 0; i <= 420; i++) { const y = -o.ym + 2 * o.ym * i / 420; P.push([xc + wc * 0.92 * o.I(y), Y(y)]); } S.ligne(xc, z.y + H * 0.02, xc, z.y + H * 0.98, ENCRE, 1.8, 0.6); trace(S, P, rvb(col.map((v) => Math.round(v * 0.75 + 64))), 3.6);
  return { xo, xe, cy, Y, le, xc, wc, z, k };
}
const cote = (S, x, y0, y1, txt, col, ancre) => { const k = S.k; S.fleche(x, (y0 + y1) / 2, x, y0, col, 2.4); S.fleche(x, (y0 + y1) / 2, x, y1, col, 2.4); if (txt) S.texte(txt, x + (ancre === 'right' ? -10 : 10) * k, (y0 + y1) / 2, 28, col, ancre || 'left'); };
const nm = (S, v) => S.curseur(S.groupe(), { cle: 'l', label: 'λ', min: 400, max: 750, pas: 5, val: v, fmt: (x) => x + ' nm' });

/* Diffraction par une fente : plus elle est étroite, plus la lumière s'étale */
function fente(o) {
  const ga = glisse(9), gl = glisse(9), gd = glisse(9);
  return {
    alt: 'Un faisceau laser traverse une fente ; plus la fente est étroite, plus la tache centrale est large', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'Fente a', min: 25, max: 200, pas: 5, val: 80, fmt: (x) => x + ' µm' }); nm(S, 635); S.curseur(S.groupe(), { cle: 'D', label: 'Distance D', min: 0.6, max: 3, pas: 0.1, val: 2, fmt: (x) => fmt(x) + ' m' }); if (o.sans !== 'L') { this.s = S.sortie(S.groupe()); this.s.style.minWidth = '11ch'; } },
    dessiner(S, t) {
      const a = ga(S.v.a, t), l = gl(S.v.l, t), D = gd(S.v.D, t), k0 = Math.PI * a * 1e-6 / (l * 1e-9 * D * 100), I = (y) => sinc2(k0 * y), m = montage(S, { l, D, ym: 9, I, env: I }), k = S.k, L = 2 * l * 1e-9 * D / (a * 1e-6) * 100, h = borne(a / 200, 0.1, 1) * 46 * k; S.rect(m.xo - 5 * k, m.z.y + m.z.h * 0.12, 10 * k, m.cy - h / 2 - m.z.y - m.z.h * 0.12, '#8696A8'); S.rect(m.xo - 5 * k, m.cy + h / 2, 10 * k, m.z.y + m.z.h * 0.88 - m.cy - h / 2, '#8696A8');
      const y = Math.min(L / 2, 9); if (L / 2 < 9 && o.sans !== 'L') { cote(S, m.xc + m.wc * 0.55, m.Y(y), m.Y(-y), 'L', C.vit); S.ligne(m.xe + m.le, m.Y(y), m.xc + m.wc * 0.55, m.Y(y), C.vit, 1.6, 0.6, 5); S.ligne(m.xe + m.le, m.Y(-y), m.xc + m.wc * 0.55, m.Y(-y), C.vit, 1.6, 0.6, 5); }
      S.ligne(m.xo, m.cy, m.xe, m.cy, ENCRE, 1.6, 0.5, 7); const r = (m.xe - m.xo) * 0.5, an = Math.atan2(m.cy - m.Y(y), m.xe - m.xo); S.ctx.save(); S.ctx.strokeStyle = C.vit; S.ctx.lineWidth = 3 * k; S.ctx.beginPath(); S.ctx.arc(m.xo, m.cy, r, -an, 0); S.ctx.stroke(); S.ctx.restore(); S.texte('θ', m.xo + (r + 20 * k) * Math.cos(an / 2), m.cy - (r + 20 * k) * Math.sin(an / 2), 30, C.vit); if (this.s) this.s.innerHTML = '<b>L = ' + fmt(L, 1) + ' cm</b>';
    }
  };
}

/* Trous d'Young */
function young() {
  const ga = glisse(9), gl = glisse(9), gd = glisse(9);
  return {
    alt: 'Deux trous éclairés par un laser donnent des franges d\'interférences ; l\'interfrange dépend de la longueur d\'onde, de l\'écart des trous et de la distance à l\'écran', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'a', label: 'Écart des trous a', min: 0.15, max: 0.6, pas: 0.01, val: 0.25, fmt: (x) => fmt(x, 2) + ' mm' }); nm(S, 635); S.curseur(S.groupe(), { cle: 'D', label: 'Distance D', min: 0.6, max: 3, pas: 0.1, val: 2, fmt: (x) => fmt(x) + ' m' }); this.s = S.sortie(S.groupe()); this.s.style.minWidth = '11ch'; },
    dessiner(S, t) {
      const a = ga(S.v.a, t), l = gl(S.v.l, t), D = gd(S.v.D, t), i = l * 1e-9 * D / (a * 1e-3) * 1000, ym = 2.4, env = (y) => sinc2(Math.PI * 60e-6 * y * 0.01 / (l * 1e-9 * D)), I = (y) => env(y) * Math.pow(Math.cos(Math.PI * y * 10 / i), 2), m = montage(S, { l, D, ym, I, env }), k = S.k, h = borne(a / 0.6, 0.2, 1) * 60 * k;
      S.rect(m.xo - 5 * k, m.z.y + m.z.h * 0.12, 10 * k, m.z.h * 0.76, '#8696A8'); [-1, 1].forEach((q) => S.rect(m.xo - 6 * k, m.cy + q * h / 2 - 4 * k, 12 * k, 8 * k, rvb(teinte(l)))); S.ligne(m.xo, m.cy, m.xe, m.cy, ENCRE, 1.6, 0.4, 7); cote(S, m.xo - 24 * k, m.cy - h / 2, m.cy + h / 2, 'a', C.orange, 'right'); const n = i > 7 ? 0 : 1, x = m.xc + m.wc * 0.98, y0 = m.Y(n * i / 10), y1 = m.Y((n + 1) * i / 10); if (y1 > m.z.y) { cote(S, x, y0, y1, 'i', C.vit, 'left'); S.ligne(m.xc + m.wc * 0.8, y0, x, y0, C.vit, 1.6, 0.6, 5); S.ligne(m.xc + m.wc * 0.8, y1, x, y1, C.vit, 1.6, 0.6, 5); }
      this.s.innerHTML = '<b>i = ' + fmt(i, 1) + ' mm</b>';
    }
  };
}

/* Figure de diffraction d'une ouverture quelconque (transformée de Fourier rapide 2D) */
function formes() {
  const N = 256, re = new Float64Array(N * N), im = new Float64Array(N * N), rev = new Uint16Array(N), cs = [], sn = [], tr = new Float64Array(N), ti = new Float64Array(N), R3 = Math.sqrt(3); for (let i = 0; i < N; i++) { let r = 0; for (let b = 0; b < 8; b++) r = (r << 1) | ((i >> b) & 1); rev[i] = r; cs.push(Math.cos(2 * Math.PI * i / N)); sn.push(-Math.sin(2 * Math.PI * i / N)); }
  const fft = (o, p) => { for (let i = 0; i < N; i++) { tr[rev[i]] = re[o + i * p]; ti[rev[i]] = im[o + i * p]; } for (let z = 2; z <= N; z <<= 1) { const h = z >> 1, s = N / z; for (let q = 0; q < N; q += z) for (let j = 0; j < h; j++) { const wr = cs[j * s], wi = sn[j * s], a = q + j, b = a + h, x = tr[b] * wr - ti[b] * wi, y = tr[b] * wi + ti[b] * wr; tr[b] = tr[a] - x; ti[b] = ti[a] - y; tr[a] += x; ti[a] += y; } } for (let i = 0; i < N; i++) { re[o + i * p] = tr[i]; im[o + i * p] = ti[i]; } };
  const hexa = (x, y, r) => { x = Math.abs(x); y = Math.abs(y); return y <= R3 / 2 * r && x <= r - y / R3; }, F = {
    fente: (x, y) => Math.abs(x) <= 2.6 && Math.abs(y) <= 26, carre: (x, y) => Math.abs(x) <= 11 && Math.abs(y) <= 11, disque: (x, y) => Math.hypot(x, y) <= 13, hexa: (x, y) => hexa(x, y, 14), grille: (x, y) => Math.abs(x) < 27 && Math.abs(y) < 27 && ((x + 270) % 9) < 4.5 && ((y + 270) % 9) < 4.5,
    hubble: (x, y) => { const r = Math.hypot(x, y); return r <= 27 && r >= 8.5 && Math.abs(x) > 0.9 && Math.abs(y) > 0.9; }, webb: (x, y) => { if (Math.hypot(x, y) > 44) return false; let ok = false; for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) { const m = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)); if (m && m <= 2 && hexa(x - 9.4 * 1.5 * q, y - 9.4 * R3 * (r + q / 2), 9.15)) ok = true; } if (!ok) return false; const d = (a) => Math.abs(-y * Math.cos(a) - x * Math.sin(a)); return !((y < 0 && x > 0 && d(Math.PI / 3) < 0.7) || (y < 0 && x < 0 && d(2 * Math.PI / 3) < 0.7) || (y > 0 && Math.abs(x) < 0.7)); } };
  let memo = '', ap = {}, fi = {}, val; const calcul = (n) => { memo = n; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let v = 0; for (let a = 0; a < 4; a++) if (F[n](i - N / 2 + (a & 1 ? 0.25 : -0.25), j - N / 2 + (a & 2 ? 0.25 : -0.25))) v += 0.25; re[j * N + i] = v; im[j * N + i] = 0; } val = Float32Array.from(re); for (let j = 0; j < N; j++) fft(j * N, 1); for (let i = 0; i < N; i++) fft(i, N); let m = 0; for (let q = 0; q < N * N; q++) { re[q] = re[q] * re[q] + im[q] * im[q]; if (re[q] > m) m = re[q]; } for (let q = 0; q < N * N; q++) re[q] = borne(1 + Math.log10(re[q] / m + 1e-9) / 4.3, 0, 1); };
  return {
    alt: 'À gauche, une ouverture ; à droite, sa figure de diffraction', statique: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.choix(S.groupe(), 'f', [['fente', 'Fente'], ['carre', 'Carré'], ['disque', 'Disque'], ['hexa', 'Hexagone'], ['grille', 'Pixels d\'écran'], ['hubble', 'Hubble'], ['webb', 'Webb']].map((q) => ({ cle: q[0], html: q[1] })), 'carre'); },
    dessiner(S) {
      if (memo !== S.v.f) { calcul(S.v.f); ap = {}; fi = {}; } const [A, B] = deux(S, 0.42, 40), k = S.k, d = Math.min(B.w, B.h - 30 * k), da = Math.min(d * 0.8, A.w, A.h - 30 * k), za = S.v.f === 'webb' || S.v.f === 'hubble' || S.v.f === 'grille' || S.v.f === 'fente' ? 100 : 64, xa = A.x + (A.w - da) / 2, ya = A.y + (A.h - 30 * k - da) / 2 + (large(S) ? 0 : 0), xb = B.x + (B.w - d) / 2, yb = B.y;
      image(S, ap, za * 4, za * 4, xa, ya, da, da, (i, j, D, q) => { const v = val[(N / 2 - za / 2 + (j >> 2)) * N + N / 2 - za / 2 + (i >> 2)]; D[q] = 20 + 235 * v; D[q + 1] = 26 + 229 * v; D[q + 2] = 34 + 221 * v; D[q + 3] = 255; }); const zb = S.v.f === 'webb' || S.v.f === 'hubble' ? 72 : 176; image(S, fi, zb, zb, xb, yb, d, d, (i, j, D, q) => { const v = re[((j - zb / 2 + N) % N) * N + (i - zb / 2 + N) % N]; D[q] = 255 * borne(v * 2.1 - 0.55, 0, 1); D[q + 1] = 255 * borne(v * 1.9 - 0.75, 0, 1); D[q + 2] = 255 * borne(v * 1.7 - 0.9, 0, 1); D[q + 3] = 255; });
      S.rect(xa, ya, da, da, null, encre(0.5), 3 * k); S.rect(xb, yb, d, d, null, encre(0.5), 3 * k); S.texte('ouverture', xa + da / 2, ya + da + 20 * k, 23, encre(0.85), 'center', false); S.texte('sur l\'écran, au loin', xb + d / 2, yb + d + 20 * k, 23, encre(0.85), 'center', false);
    }
  };
}

/* Deux ondes se croisent : leurs amplitudes s'additionnent, puis chacune continue */
function croise() {
  return {
    alt: 'Une bosse et un creux se croisent sur une corde : au croisement la corde est presque plate, puis les deux ondes repartent intactes', duree: 7, auto: 1, boucle: 1, garder: 1, haut: 14, monde: { w: 10, h: 5 }, lectureT: () => '',
    construire(S) { S.choix(S.groupe(), 's', [{ cle: '-1', html: 'Bosse et creux' }, { cle: '1', html: 'Deux bosses' }], '-1'); S.bascule(S.groupe(), 'c', 'Chaque onde seule', true); },
    dessiner(S, t) {
      const z = pleine(S, 20), k = S.k, cy = z.y + z.h / 2, h = z.h * (S.v.s === '1' ? 0.23 : 0.4), y0 = S.v.s === '1' ? z.y + z.h * 0.68 : cy, u = t / 7, X = (x) => z.x + (x + 6) / 12 * z.w, f = (x) => Math.exp(-Math.pow(x - (-7 + 14 * u), 2) / 0.62), g = (x) => +S.v.s * 0.86 * Math.exp(-Math.pow(x - (7 - 14 * u), 2) / 0.62), P = (q) => { const L = []; for (let i = 0; i <= 320; i++) { const x = -6 + 12 * i / 320; L.push([X(x), y0 - q(x) * h]); } return L; };
      S.ligne(z.x, y0, z.x + z.w, y0, ENCRE, 1.6, 0.25, 8); trace(S, P((x) => f(x) + g(x)), C.vit, 8); if (S.v.c) { trace(S, P(f), C.pos, 3.2, { dash: 9 }); trace(S, P(g), C.force, 3.2, { dash: 9 }); } [[-7 + 14 * u, 1, 1, C.pos], [7 - 14 * u, -1, +S.v.s * 0.86, C.force]].forEach((q) => { if (Math.abs(q[0]) < 5.4 && Math.abs(q[0]) > 1.2) S.fleche(X(q[0]) - q[1] * 34 * k, y0 - q[2] * h - Math.sign(q[2]) * 28 * k, X(q[0]) + q[1] * 34 * k, y0 - q[2] * h - Math.sign(q[2]) * 28 * k, q[3], 5); });
    }
  };
}

/* Deux réseaux d'anneaux concentriques superposés : les hyperboles apparaissent */
function anneaux() {
  let A = [-0.06, 0], B = [0.06, 0], pris = null; const ph = phase(), rayon = (S) => Math.min(S.zone.h * 0.485, S.zone.w * 0.36); let o1, o2;
  return {
    alt: 'Deux réseaux d\'anneaux concentriques décalés : leur superposition fait apparaître des bandes claires et sombres en forme d\'hyperboles', vivant: 1, haut: 10, monde: { w: 10, h: 6 },
    glisser: { prise(S, x, y, survol) { const R = rayon(S), cx = S.W / 2, cy = S.zone.y + S.zone.h / 2, d = [A, B].map((q) => Math.hypot(x - cx - q[0] * R, y - cy - q[1] * R)); if (Math.min(d[0], d[1]) > R) return false; if (!survol) { const q = d[0] < d[1] ? A : B; pris = [q, x - cx - q[0] * R, y - cy - q[1] * R]; } return true; }, deplacer(S, x, y) { const R = rayon(S); pris[0][0] = borne((x - pris[1] - S.W / 2) / R, -1, 1); pris[0][1] = borne((y - pris[2] - S.zone.y - S.zone.h / 2) / R, -0.5, 0.5); } },
    construire(S) { S.curseur(S.groupe(), { cle: 'l', label: 'Longueur d\'onde', min: 2.4, max: 8, pas: 0.1, val: 3, fmt: () => '' }); const g = S.groupe(); S.bascule(g, 'h', 'Hyperboles', false); S.bascule(g, 'm', 'Ondes en marche', false); S.bouton(g, 'Superposer', () => { A = [0, 0]; B = [0, 0]; }); },
    dessiner(S, t) {
      const c = S.ctx, k = S.k, R = rayon(S), l = S.v.l * R / 100, cx = S.W / 2, cy = S.zone.y + S.zone.h / 2, a = [cx + A[0] * R, cy + A[1] * R], b = [cx + B[0] * R, cy + B[1] * R], q = ph(t, S.v.m ? 0.8 : 0) % 1, e = c.canvas.width / S.W, W = c.canvas.width, H = c.canvas.height; if (!o1 || o1.width !== W || o1.height !== H) { o1 = document.createElement('canvas'); o1.width = W; o1.height = H; }
      const disque = (x, p, clair) => { for (let n = -1; n * l < R; n++) { const r0 = Math.max(0, (n + q + (clair ? 0 : 0.5)) * l), r1 = Math.min(R, (n + q + (clair ? 0.5 : 1)) * l); if (r1 <= r0) continue; x.globalAlpha = borne((R - r0) / (0.2 * R), 0, 1); x.lineWidth = r1 - r0; x.beginPath(); x.arc(p[0], p[1], (r0 + r1) / 2, 0, 7); x.stroke(); } x.globalAlpha = 1; };
      [[a, b], [b, a]].forEach((p) => { const x = o1.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); x.setTransform(e, 0, 0, e, 0, 0); x.strokeStyle = ENCRE; disque(x, p[0], true); x.globalCompositeOperation = 'destination-out'; disque(x, p[1], false); c.drawImage(o1, 0, 0, S.W, S.H); });
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (S.v.h && d > l * 0.3) { c.save(); [a, b].forEach((p) => { c.beginPath(); c.arc(p[0], p[1], R * 0.94, 0, 7); c.clip(); }); c.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); c.rotate(Math.atan2(b[1] - a[1], b[0] - a[0])); c.strokeStyle = C.orange; c.lineWidth = 3.4 * k; const m = Math.floor(d / l - 0.02); for (let n = -m; n <= m; n++) { const u = n * l / 2, v = Math.sqrt(Math.max(1, d * d / 4 - u * u)); c.beginPath(); for (let i = -50; i <= 50; i++) { const y = i / 50 * R * 1.1, x = u * Math.sqrt(1 + y * y / v / v); i > -50 ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.restore(); }
      S.disque(a[0], a[1], 6 * k, C.pos, '#fff', 1, 2); S.disque(b[0], b[1], 6 * k, C.traj, '#fff', 1, 2);
    }
  };
}

/* Somme de deux signaux selon leur décalage */
function signaux() {
  const ph = phase(), g = glisse(6);
  return {
    alt: 'Deux signaux sinusoïdaux décalés et leur somme : maximale en phase, nulle en opposition de phase', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    construire(S) { S.curseur(S.groupe(), { cle: 'd', label: 'Décalage', min: 0, max: 1, pas: 0.01, val: 0.2, fmt: (x) => fmt(x, 2) + ' T' }); const q = S.groupe(); S.bouton(q, 'En phase', () => { S.v.i = false; S.regler('d', 0); }); S.bouton(q, 'En opposition', () => { S.v.i = false; S.regler('d', 0.5); }); S.bascule(q, 'i', 'Sources incohérentes', false); },
    dessiner(S, t) {
      const z = pleine(S, 26), k = S.k, x0 = z.x + 100 * k, w = z.w - 100 * k, q = ph(t, 1.7), alea = S.v.i ? (x) => 2.6 * Math.sin(1.7 * Math.floor((x * 3 + q / 6.2832) * 0.9) * 7.3) : () => 0, d = g(S.v.d, t) * 2 * Math.PI, n = 3 * 2 * Math.PI, A = z.h * 0.105, f1 = (u) => Math.cos(q - n * u), f2 = (u) => Math.cos(q - n * u - d + alea(u)), P = (f, y, a) => { const L = []; for (let i = 0; i <= 260; i++) L.push([x0 + w * i / 260, y - a * f(i / 260)]); return L; };
      [[f1, 0.13, C.pos, 'onde 1', 1], [f2, 0.4, C.force, 'onde 2', 1], [(u) => f1(u) + f2(u), 0.77, C.vit, 'somme', 1]].forEach((v, i) => { const y = z.y + z.h * v[1]; S.ligne(x0, y, x0 + w, y, ENCRE, 1.4, 0.3); trace(S, P(v[0], y, A), v[2], i === 2 ? 7 : 4.5); S.texte(v[3], x0 - 16 * k, y, 25, v[2], 'right', false); });
    }
  };
}

/* Deux chemins jusqu'à M : la différence de marche décide */
function chemins() {
  let M = [0.6, 0.62]; const L = {}, ph = phase(), zone = (S) => { const z = pleine(S, 60); return { z, h: z.h * 0.66 }; };
  return {
    alt: 'Deux sources envoient des ondes vers le point M : si la différence des distances est un nombre entier de longueurs d\'onde, elles arrivent en phase', vivant: 1, haut: 14, monde: { w: 10, h: 5 },
    glisser: { prise(S, x, y) { const q = zone(S); return Math.hypot(x - q.z.x - M[0] * q.z.w, y - q.z.y - M[1] * q.h) < 60 * S.k; }, deplacer(S, x, y) { const q = zone(S); M = [borne((x - q.z.x) / q.z.w, 0.3, 1), borne((y - q.z.y) / q.h, 0.02, 1)]; } },
    construire(S) { S.curseur(S.groupe(), { cle: 'l', label: 'λ', min: 30, max: 90, pas: 1, val: 56, fmt: (x) => fmt(x / 10, 1) + ' cm' }); this.s = S.sortie(S.groupe()); this.s.style.minWidth = '14ch'; L.d = S.etiquette('\\delta', C.orange, 38, 'δ'); },
    dessiner(S, t) {
      const { z, h } = zone(S), k = S.k, c = S.ctx, m = [z.x + M[0] * z.w, z.y + M[1] * h], s1 = [z.x, z.y + h * 0.2], s2 = [z.x, z.y + h * 0.72], l = S.v.l / 56 * z.w * 0.062, d1 = Math.hypot(m[0] - s1[0], m[1] - s1[1]), d2 = Math.hypot(m[0] - s2[0], m[1] - s2[1]), q = (d2 - d1) / l, p = ph(t, 3.2);
      const onde = (s, d, col, ex) => { const a = Math.atan2(m[1] - s[1], m[0] - s[0]), W = (u, v) => [s[0] + u * Math.cos(a) - v * Math.sin(a), s[1] + u * Math.sin(a) + v * Math.cos(a)]; if (ex > 1) { const e = W(d - ex, 0); c.save(); c.globalAlpha = 0.5; c.strokeStyle = C.orange; c.lineCap = 'round'; c.lineWidth = 26 * k; c.beginPath(); c.moveTo(e[0], e[1]); c.lineTo(m[0], m[1]); c.stroke(); c.restore(); const f = W(d - ex / 2, 40 * k * (s === s1 ? -1 : 1)); if (ex > 26 * k) S.place(L.d, f[0], f[1], 'c'); } const P = []; for (let u = 0; u <= d; u += 2) P.push(W(u, -10 * k * Math.cos(p - 2 * Math.PI * u / l))); trace(S, P, col, 3.6); };
      onde(s1, d1, C.pos, d1 - d2); onde(s2, d2, C.force, d2 - d1); [[s1, 'S₁', C.pos], [s2, 'S₂', C.force]].forEach((s) => { S.disque(s[0][0], s[0][1], 10 * k, s[2], '#fff', 1, 2); S.texte(s[1], s[0][0] - 18 * k, s[0][1], 27, s[2], 'right', false); });
      const f1 = 2 * Math.PI * d1 / l, f2 = 2 * Math.PI * d2 / l, som = Math.cos(p - f1) + Math.cos(p - f2), amp = Math.abs(2 * Math.cos((f1 - f2) / 2)); lueur(S, m[0], m[1], (24 + 26 * amp) * k, 'rgba(255,240,86,.7)', 0.25 + 0.375 * amp); S.disque(m[0], m[1], 12 * k, C.vit, '#fff', 1, 2.4); S.texte('M', m[0] + 26 * k, m[1] - 4 * k, 30, C.vit, 'left', false);
      const y = z.y + h + (z.h - h) * 0.58, A = (z.h - h) * 0.17, P = []; for (let i = 0; i <= 240; i++) { const u = p - (1 - i / 240) * 22; P.push([z.x + z.w * i / 240, y - A * (Math.cos(u - f1) + Math.cos(u - f2))]); } S.ligne(z.x, y, z.x + z.w, y, ENCRE, 1.4, 0.3); trace(S, P, C.vit, 6); S.disque(z.x + z.w, y - A * som, 7 * k, C.vit, '#fff', 1, 2); S.texte('en M', z.x - 10 * k, y, 24, C.vit, 'right', false); const r = Math.abs(Math.abs(q) - Math.round(Math.abs(q))); this.s.innerHTML = '<b>δ = ' + fmt(Math.abs(q), 2) + ' λ</b>' + (r < 0.08 ? ' : en phase' : r > 0.42 ? ' : en opposition' : '');
    }
  };
}

/* Cuve à ondes : deux sources synchrones */
function sources() {
  const mem = {}, ph = phase(); let M = [0.3, 0.3]; const L = {};
  return {
    alt: 'Cuve à ondes avec deux sources synchrones : certaines lignes restent immobiles', vivant: 1, haut: 10, monde: { w: 10, h: 5 },
    glisser: { prise(S, x, y) { const z = S.zone; return Math.hypot(x - M[0] * S.W, y - z.y - M[1] * z.h) < 60 * S.k; }, deplacer(S, x, y) { M = [borne(x / S.W, 0.03, 0.97), borne((y - S.zone.y) / S.zone.h, 0.04, 0.9)]; } },
    construire(S) { S.curseur(S.groupe(), { cle: 'l', label: 'λ', min: 0.8, max: 3, pas: 0.05, val: 1.6, fmt: (x) => fmt(x) + ' cm' }); S.curseur(S.groupe(), { cle: 'e', label: 'Écart des sources', min: 2, max: 10, pas: 0.2, val: 6, fmt: (x) => fmt(x) + ' cm' }); S.bascule(S.groupe(), 'n', 'Lignes immobiles', false); this.s = S.sortie(S.groupe()); this.s.style.minWidth = '11ch'; },
    dessiner(S, t) {
      const z = S.zone, k = S.k, u = z.h / 13, y = z.y + z.h * 0.94, xs = [S.W / 2 - S.v.e / 2 * u, S.W / 2 + S.v.e / 2 * u], p = ph(t, 4.6), K = 2 * Math.PI / (S.v.l * u), w = 300, h = Math.round(300 * z.h / S.W), f = S.W / w; image(S, mem, w, h, 0, z.y, S.W, z.h, (i, j, D, q) => { const x = i * f, yy = z.y + j * f, a = Math.hypot(x - xs[0], yy - y), b = Math.hypot(x - xs[1], yy - y), v = (Math.cos(p - K * a) + Math.cos(p - K * b)) / 2, s = 0.5 + 0.5 * v; D[q] = 12 + 150 * s * s; D[q + 1] = 34 + 190 * Math.pow(s, 1.4); D[q + 2] = 78 + 172 * Math.pow(s, 0.8); D[q + 3] = 235; });
      if (S.v.n) { const e = S.v.e * u, l = S.v.l * u; for (let n = -12; n < 12; n++) { const a = (n + 0.5) * l / 2, b2 = e * e / 4 - a * a; if (b2 <= 0) continue; const P = []; for (let i = 0; i <= 60; i++) { const h2 = i / 60 * z.h * 0.94; P.push([S.W / 2 + a * Math.sqrt(1 + h2 * h2 / b2), y - h2]); } trace(S, P.filter((q) => q[0] > 0 && q[0] < S.W), C.vit, 3.6); } }
      const m = [M[0] * S.W, z.y + M[1] * z.h], a = Math.hypot(m[0] - xs[0], m[1] - y), b = Math.hypot(m[0] - xs[1], m[1] - y), d = Math.abs(a - b) / (S.v.l * u); [[xs[0], C.traj], [xs[1], C.traj]].forEach((q, i) => { S.ligne(q[0], y, m[0], m[1], '#fff', 2.4, 0.85, 8); bille(S, q[0], y, 12 * k, q[1]); S.texte(i ? 'S₂' : 'S₁', q[0], y - 28 * k, 25, '#fff', 'center', false); }); const v = Math.cos(p - K * a) + Math.cos(p - K * b); S.disque(m[0], m[1], (12 + 4 * v) * k, C.orange, '#fff', 1, 2.6); S.texte('M', m[0] + 26 * k, m[1] - 18 * k, 29, '#fff', 'left', false); this.s.innerHTML = '<b>δ = ' + fmt(d, 2) + ' λ</b>';
    }
  };
}
export const SCENES = { fente, young, formes, croise, anneaux, signaux, chemins, sources };
