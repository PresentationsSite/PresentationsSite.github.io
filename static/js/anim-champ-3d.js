/*
 * Animations 3D du cours « Mouvement dans un champ uniforme » (three.js) : remplacent les programmes
 * VPython champg.py et condensateur.py.
 *
 *   <link rel="stylesheet" href="/css/anim-plein-ecran.css">
 *   <div class="anim-pe" data-anim="terre"></div>
 *   <script type="importmap"> … three … </script>
 *   <script type="module" src="/js/anim-champ-3d.js"></script>
 *
 * Scènes (data-anim) :
 *   terre          champ de pesanteur de la Terre : 20 000 vecteurs \vec{g} (longueur ∝ 1/r²) autour du globe ;
 *                  un clic sur la Terre (ou le bouton) pose l'observateur à sa surface : le champ y paraît uniforme
 *   condensateur   champ électrique d'un condensateur plan, calculé en sommant les champs de charges ponctuelles
 *                  réparties sur les deux plaques : uniforme entre les plaques, déformé près des bords
 *
 * Commandes : glisser pour tourner, molette (ou pincement) pour zoomer.
 * Même habillage et même mise en page « pleine slide » que les animations 2D (anim-newton.js).
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function creer(tag, classe, parent, html) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (html !== undefined) e.innerHTML = html;
  if (parent) parent.appendChild(e);
  return e;
}
const borne = (x, a, b) => Math.max(a, Math.min(b, x));

/** Flèche unité : fût (rayon 1/40) puis pointe (3/20 de long, rayon 1/20), de y = 0 à y = 1. */
function geometrieFleche() {
  const fut = new THREE.CylinderGeometry(1 / 40, 1 / 40, 0.85, 8, 1, false);
  fut.translate(0, 0.425, 0);
  const pointe = new THREE.ConeGeometry(1 / 20, 0.15, 10, 1, false);
  pointe.translate(0, 0.925, 0);
  return mergeGeometries([fut, pointe]);
}

const Y_AXE = new THREE.Vector3(0, 1, 0);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _d = new THREE.Vector3();
/** Place l'instance i : flèche d'origine `o`, de direction unitaire `d`, de longueur `L` ; fût et pointe grossissent avec L. */
function placerFleche(mesh, i, o, d, L, epaisseur) {
  _q.setFromUnitVectors(Y_AXE, d);
  const e = epaisseur === undefined ? L : epaisseur;
  _s.set(e, L, e);
  _m.compose(o, _q, _s);
  mesh.setMatrixAt(i, _m);
}

/* ====================================================================
 *  Moteur d'une scène 3D « pleine slide » (barre de commandes, mise en page, boucle de rendu)
 * ==================================================================== */

function creerScene3D(hote, fabrique) {
  if (hote.dataset.pret) return;
  hote.dataset.pret = '1';
  const section = hote.closest('section');
  const scene = creer('div', 'pe-scene', hote);
  scene.setAttribute('data-prevent-swipe', '');          // reveal.js : pas de changement de slide au toucher
  scene.setAttribute('role', 'img');

  // Export PDF ou WebGL indisponible : simple message
  const repli = (msg) => { scene.replaceChildren(); creer('div', 'pe-repli', scene, msg); };
  if (/print-pdf/.test(location.search)) { repli('Animation interactive 3D : voir la version en ligne de la présentation.'); return; }
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { repli('Votre navigateur ne gère pas WebGL : cette animation 3D n\'est pas disponible.'); return; }
  renderer.setClearColor(0x000000, 0);
  scene.appendChild(renderer.domElement);

  const aide = creer('div', 'pe-aide', scene);
  aide.style.textShadow = '0 0 6px #000, 0 0 12px #000';
  const barre = creer('div', 'pe-barre', scene);
  barre.setAttribute('data-prevent-swipe', '');

  const monde = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.01, 200);
  const controles = new OrbitControls(camera, renderer.domElement);
  controles.enableDamping = true;
  controles.dampingFactor = 0.09;

  const rendreFocus = (b) => b.addEventListener('pointerup', function () { setTimeout(function () { b.blur(); }, 0); });
  const S = {
    THREE: THREE, monde: monde, camera: camera, controles: controles, renderer: renderer, domElement: renderer.domElement,
    aide: function (html) { aide.innerHTML = html; },
    groupe: function (titre) {
      const g = creer('div', 'pe-groupe', barre);
      if (titre) creer('span', 'pe-titre', g, titre);
      return g;
    },
    bouton: function (g, html, classe, fn, titre) {
      const b = creer('button', classe || '', g, html);
      b.type = 'button'; if (titre) b.title = titre;
      b.addEventListener('click', fn);
      rendreFocus(b);
      return b;
    },
    demande: function () { /* le rendu a lieu à chaque image tant que la slide est affichée */ }
  };
  const spec = fabrique(S);
  scene.setAttribute('aria-label', spec.alt);
  spec.construire(S);

  /* --- taille et mise à l'échelle reveal.js (même principe que les scènes 2D) --- */
  let echelle = 1, actif = false, derniere = 0;
  function mettreALaTaille() {
    const reveal = hote.closest('.reveal'), slides = reveal && reveal.querySelector('.slides');
    if (!slides || !section || !section.offsetParent) return;
    echelle = (window.Reveal && Reveal.getScale && Reveal.getScale()) || 1;
    const R = reveal.getBoundingClientRect();
    const W = Math.round(R.width / echelle), H = Math.round(R.height / echelle);
    if (W < 10 || H < 10) return;
    let ox = 0, oy = 0;
    for (let n = hote; n && n !== slides; n = n.offsetParent) { ox += n.offsetLeft; oy += n.offsetTop; }
    scene.style.width = W + 'px';
    scene.style.height = H + 'px';
    scene.style.left = Math.round(slides.offsetWidth / 2 - W / 2 - ox) + 'px';
    scene.style.top = Math.round(slides.offsetHeight / 2 - H / 2 - oy) + 'px';
    const k = Math.min(3, Math.max(1, 0.8 / echelle));
    scene.style.setProperty('--k', k);
    const etroit = R.width < 700;
    scene.style.setProperty('--bas', (etroit ? 118 / echelle : 22) + 'px');
    scene.style.setProperty('--marge', etroit ? '24px' : '250px');
    renderer.setPixelRatio(Math.min(window.devicePixelRatio * echelle, 2.5));
    renderer.setSize(W, H);
    camera.aspect = W / H;
    // en portrait, on élargit le champ pour garder l'objet entier dans le cadre
    camera.fov = W / H < 1 ? 2 * Math.atan(Math.tan(36 * Math.PI / 360) / (W / H) * 0.9) * 180 / Math.PI : 36;
    camera.setViewOffset(W, H, 0, Math.round(H * 0.05), W, H);     // image remontée : la barre ne cache pas le bas
    camera.updateProjectionMatrix();
    controles.rotateSpeed = 1 / echelle;
    controles.panSpeed = 1 / echelle;
    // légende juste au-dessus de la barre de commandes
    const bas = etroit ? 118 / echelle : 22;
    aide.style.top = (H - bas * 1 - barre.offsetHeight * k - 34 * k) + 'px';
  }

  function image(maintenant) {
    const dt = Math.min(0.05, (maintenant - derniere) / 1000);
    derniere = maintenant;
    if (spec.tick) spec.tick(S, dt);
    controles.update();
    renderer.render(monde, camera);
  }
  function majVisibilite() {
    const voulu = !!(window.Reveal && Reveal.getCurrentSlide && Reveal.getCurrentSlide() === section);
    if (voulu && !actif) {
      actif = true;
      mettreALaTaille();
      derniere = performance.now();
      renderer.setAnimationLoop(image);
    } else if (!voulu && actif) {
      actif = false;
      renderer.setAnimationLoop(null);
    }
  }
  renderer.domElement.addEventListener('webglcontextlost', function (e) { e.preventDefault(); repli('Le contexte WebGL a été perdu : rechargez la page.'); });
  function brancher() {
    Reveal.on('slidechanged', majVisibilite);
    Reveal.on('slidetransitionend', function () { if (actif) mettreALaTaille(); });
    Reveal.on('resize', function () { if (actif) mettreALaTaille(); });
    majVisibilite();
  }
  if (window.Reveal && Reveal.isReady && Reveal.isReady()) brancher();
  else if (window.Reveal) Reveal.on('ready', brancher);
}

/* ====================================================================
 *  Scène « terre » : le champ de pesanteur autour du globe
 * ==================================================================== */

function sceneTerre() {
  const R = 1, N_FLECHES = 20000, K_LONG = 0.08 * R;
  const R_MIN = R + K_LONG, R_MAX = 2 * R;
  const A4 = Math.pow(R_MIN, -4), B4 = Math.pow(R_MAX, -4);          // tirage du rayon selon la loi en 1/r⁴
  const POLE = new THREE.Vector3(0, R * 1.02, 0);                    // observateur « au sol » : près du pôle Nord
  const VUE_ESPACE = { pos: new THREE.Vector3(3.2, 1.9, 4.2), cible: new THREE.Vector3(0, 0, 0) };
  const AVANT = new THREE.Vector3(1, 0, 0);                          // au sol, on regarde vers l'horizon (+x)
  const AIDE_ESPACE = 'Glisser : tourner · Maj + glisser : déplacer la vue · molette : zoomer · cliquer sur la Terre (ou sur le bouton) pour se poser dessus';
  const AIDE_SOL = 'Vue depuis la surface : sur de petites distances, les vecteurs sont tous parallèles et de même longueur (champ uniforme) · glisser : regarder autour · Maj + glisser : se déplacer';
  let terre, bAller, Sref = null, etat = 'espace', transition = null, enfonce = null;

  /** Orientation de la caméra regardant `cible` depuis `pos` (up = +y). */
  function orientation(pos, cible) {
    const m = new THREE.Matrix4().lookAt(pos, cible, new THREE.Vector3(0, 1, 0));
    return new THREE.Quaternion().setFromRotationMatrix(m);
  }

  return {
    alt: 'Le globe terrestre entouré de milliers de vecteurs champ de pesanteur, dirigés vers son centre et d\'autant plus courts que l\'on s\'éloigne ; vu de la surface, ces vecteurs sont tous parallèles et de même longueur.',
    construire: function (S) {
      Sref = S;
      const { monde, camera, controles } = S;
      S.aide(AIDE_ESPACE);

      /* globe texturé, éclairé de biais */
      const tex = new THREE.TextureLoader().load('/textures/terre.jpg');
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      terre = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), new THREE.MeshLambertMaterial({ map: tex }));
      monde.add(terre);
      monde.add(new THREE.AmbientLight(0xffffff, 1.15));
      const soleil = new THREE.DirectionalLight(0xffffff, 1.7);
      soleil.position.set(4, 3, 5);
      monde.add(soleil);
      // fine atmosphère
      monde.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.012, 64, 48),
        new THREE.MeshBasicMaterial({ color: 0x7fc6ff, transparent: true, opacity: 0.12, side: THREE.BackSide })));

      /* nuage de vecteurs : rayon ∝ loi en 1/r⁴, direction uniforme, longueur ∝ 1/r², dirigés vers le centre */
      const fleches = new THREE.InstancedMesh(geometrieFleche(), new THREE.MeshBasicMaterial({ color: 0x00e5ff }), N_FLECHES);
      const o = new THREE.Vector3(), d = new THREE.Vector3();
      for (let i = 0; i < N_FLECHES; i++) {
        const u = Math.random(), r = Math.pow(A4 - u * (A4 - B4), -1 / 4);
        const phi = 2 * Math.PI * Math.random(), cosT = 2 * Math.random() - 1, sinT = Math.sqrt(1 - cosT * cosT);
        d.set(sinT * Math.cos(phi), cosT, sinT * Math.sin(phi));       // r̂ (axe des pôles : y)
        o.copy(d).multiplyScalar(r);
        const L = K_LONG / (r * r);
        placerFleche(fleches, i, o, d.negate(), L);                    // dirigée vers le centre
      }
      fleches.instanceMatrix.needsUpdate = true;
      fleches.frustumCulled = false;
      monde.add(fleches);

      /* caméra et contrôles */
      controles.minDistance = 1.4;
      controles.maxDistance = 14;
      camera.position.copy(VUE_ESPACE.pos);
      controles.target.copy(VUE_ESPACE.cible);
      controles.update();

      /* commandes */
      const g = S.groupe();
      bAller = S.bouton(g, 'Se poser sur la Terre', 'pe-lancer', basculer);
      bAller.style.minWidth = '14em';

      /* à la surface, Maj + glisser déplace l'observateur (OrbitControls ne sait pas translater à si faible distance) */
      let derniere = null;
      const dr = new THREE.Vector3(), hr = new THREE.Vector3();
      S.domElement.addEventListener('pointerdown', function (e) { derniere = e.shiftKey ? [e.clientX, e.clientY] : null; });
      S.domElement.addEventListener('pointermove', function (e) {
        if (etat !== 'sol' || transition || !derniere || !(e.buttons & 1)) return;
        const dx = e.clientX - derniere[0], dy = e.clientY - derniere[1];
        derniere = [e.clientX, e.clientY];
        dr.set(1, 0, 0).applyQuaternion(camera.quaternion);                         // droite de l'écran
        hr.set(0, 1, 0).applyQuaternion(camera.quaternion);                         // haut de l'écran
        const pas = 0.0007 * (controles.rotateSpeed ? 1 : 1);
        const d = new THREE.Vector3().addScaledVector(dr, -dx * pas).addScaledVector(hr, dy * pas);
        camera.position.add(d); controles.target.add(d);
        if (camera.position.length() < R * 1.004) {                                  // jamais sous la surface
          const c = camera.position.clone().setLength(R * 1.004).sub(camera.position);
          camera.position.add(c); controles.target.add(c);
        }
      });
      window.addEventListener('pointerup', function () { derniere = null; });

      /* clic (sans glissement) sur le globe : on se pose */
      const cv = S.domElement, ray = new THREE.Raycaster(), p = new THREE.Vector2();
      cv.addEventListener('pointerdown', function (e) { enfonce = [e.clientX, e.clientY]; });
      cv.addEventListener('pointerup', function (e) {
        if (!enfonce || etat !== 'espace' || transition) { enfonce = null; return; }
        const bouge = Math.hypot(e.clientX - enfonce[0], e.clientY - enfonce[1]) > 5; enfonce = null;
        if (bouge) return;
        const r = cv.getBoundingClientRect();
        p.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(p, camera);
        if (ray.intersectObject(terre).length) basculer();
      });
    },
    tick: function (S, dt) {
      if (!transition) return;
      const { camera, controles } = S;
      transition.t = Math.min(1, transition.t + dt / transition.duree);
      const u = transition.t, w = u * u * (3 - 2 * u);
      // position : interpolation sphérique autour du centre (la caméra ne traverse jamais le globe)
      const r = transition.r0 + (transition.r1 - transition.r0) * w;
      const dir = new THREE.Vector3().copy(transition.d0).lerp(transition.d1, w).normalize();
      camera.position.copy(dir).multiplyScalar(r);
      const cible = new THREE.Vector3().copy(transition.c0).lerp(transition.c1, w);
      camera.quaternion.copy(transition.q0).slerp(transition.q1, w);
      controles.target.copy(cible);
      if (u >= 1) {
        const fin = transition.fin;
        transition = null;
        etat = fin;
        controles.enabled = true;
        configurerControles(S);
      }
    }
  };

  function configurerControles(S) {
    const { camera, controles } = S;
    if (etat === 'sol') {
      // « regard autour de soi » : la cible est juste devant la caméra, sans zoom
      controles.minDistance = 0.001; controles.maxDistance = 0.02;
      controles.enableZoom = false; controles.enablePan = false;
      controles.target.copy(camera.position).addScaledVector(AVANT, 0.01);
      camera.lookAt(controles.target);
      controles.rotateSpeed = -Math.abs(controles.rotateSpeed || 1) * 0.5;
      bAller.textContent = 'Retour dans l’espace';
      S.aide(AIDE_SOL);
    } else {
      controles.minDistance = 1.4; controles.maxDistance = 14;
      controles.enableZoom = true; controles.enablePan = true;
      controles.rotateSpeed = Math.abs(controles.rotateSpeed || 1) * 2;
      bAller.textContent = 'Se poser sur la Terre';
      S.aide(AIDE_ESPACE);
    }
    controles.update();
  }

  function basculer() {
    if (transition) return;
    const S = Sref;
    const { camera, controles } = S;
    controles.enabled = false;
    const vers = etat === 'espace' ? 'sol' : 'espace';
    const pos1 = vers === 'sol' ? POLE.clone() : VUE_ESPACE.pos.clone();
    const cible1 = vers === 'sol' ? POLE.clone().add(AVANT) : VUE_ESPACE.cible.clone();
    if (etat === 'sol') { controles.minDistance = 0; controles.maxDistance = 1000; }
    transition = {
      t: 0, duree: 1.6, fin: vers,
      r0: camera.position.length(), r1: pos1.length(),
      d0: camera.position.clone().normalize(), d1: pos1.clone().normalize(),
      c0: controles.target.clone(), c1: cible1,
      q0: camera.quaternion.clone(), q1: orientation(pos1, cible1)
    };
  }
}

/* ====================================================================
 *  Scène « condensateur » : champ électrique d'un condensateur plan
 * ==================================================================== */

/** Repère physique (x, y, z ; z vers le haut) → three.js (x, z, −y). */
const V = (x, y, z) => new THREE.Vector3(x, z, -y);

/** Étiquette (sprite) : un texte dessiné sur un canevas. */
function etiquetteSprite(texte, couleur, taille, police) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const x = c.getContext('2d');
  x.font = (police || '700 200px Georgia, serif'); x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineWidth = 14; x.strokeStyle = 'rgba(0,0,0,0.55)'; x.strokeText(texte, 128, 138);
  x.fillStyle = couleur; x.fillText(texte, 128, 138);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false }));
  sp.scale.set(taille, taille, 1);
  sp.renderOrder = 10;
  return sp;
}

function sceneCondensateur() {
  const L_PLAQUE = 4, W_PLAQUE = 4, SEP = 2, EP = 0.06, Q = 1e-9, KC = 8.988e9;
  const MAX_LONG = 0.3, ECH_E = 3e-4;
  const VUE_3D = { pos: new THREE.Vector3(6.4, 3.4, 7.2), cible: new THREE.Vector3(0, 0, 0) };
  const VUE_COTE = { pos: new THREE.Vector3(0.001, 0.3, 11.5), cible: new THREE.Vector3(0, 0, 0) };
  let vers = null;

  return {
    alt: 'Condensateur plan : deux plaques parallèles, l\'une chargée positivement (rouge) et l\'autre négativement (bleu). Des flèches jaunes représentent le champ électrique : il est uniforme entre les plaques et déformé près des bords.',
    construire: function (S) {
      const { monde, camera, controles } = S;
      S.aide('Glisser : tourner · molette : zoomer · flèches jaunes : vecteurs champ électrique <i>E</i>');

      /* plaques : positive en bas (z = −d/2, rouge), négative en haut (z = +d/2, bleue) */
      const plaque = (z, coul, coulBord) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(L_PLAQUE, EP, W_PLAQUE), new THREE.MeshBasicMaterial({ color: coul }));
        m.position.copy(V(0, 0, z));
        const bord = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: coulBord }));
        m.add(bord);
        monde.add(m);
        return m;
      };
      plaque(-SEP / 2, 0xe53935, 0xffb4ad);
      plaque(+SEP / 2, 0x2f6bff, 0xa9c4ff);
      const plus = etiquetteSprite('+', '#ff9a94', 1.1); plus.position.set(-L_PLAQUE / 2 - 0.45, -SEP / 2, W_PLAQUE / 2 + 0.45); monde.add(plus);
      const moins = etiquetteSprite('−', '#9db9ff', 1.1); moins.position.set(-L_PLAQUE / 2 - 0.45, SEP / 2, W_PLAQUE / 2 + 0.45); monde.add(moins);

      /* charges ponctuelles réparties sur les deux plaques (20 × 20 chacune) */
      const nx = 20, ny = 20, ch = [];
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const x = -L_PLAQUE / 2 + (i + 0.5) * L_PLAQUE / nx, y = -W_PLAQUE / 2 + (j + 0.5) * W_PLAQUE / ny;
        ch.push([x, y, -SEP / 2, +Q], [x, y, +SEP / 2, -Q]);
      }

      /* champ échantillonné sur une grille 15 × 15 × 12 (avec une marge autour des plaques) */
      const gn = [15, 15, 12], marge = 1;
      const x0 = -L_PLAQUE / 2 - marge, x1 = L_PLAQUE / 2 + marge, y0 = -W_PLAQUE / 2 - marge, y1 = W_PLAQUE / 2 + marge;
      const z0 = -SEP / 2 - marge, z1 = SEP / 2 + marge;
      const fleches = new THREE.InstancedMesh(geometrieFleche(), new THREE.MeshBasicMaterial({ color: 0xffd932 }), gn[0] * gn[1] * gn[2]);
      let n = 0;
      const o = new THREE.Vector3(), d = new THREE.Vector3();
      for (let ix = 0; ix < gn[0]; ix++) for (let iy = 0; iy < gn[1]; iy++) for (let iz = 0; iz < gn[2]; iz++) {
        const x = x0 + ix * (x1 - x0) / (gn[0] - 1), y = y0 + iy * (y1 - y0) / (gn[1] - 1), z = z0 + iz * (z1 - z0) / (gn[2] - 1);
        let Ex = 0, Ey = 0, Ez = 0, trop = false;
        for (let c = 0; c < ch.length; c++) {
          const rx = x - ch[c][0], ry = y - ch[c][1], rz = z - ch[c][2], r2 = rx * rx + ry * ry + rz * rz;
          if (r2 < 1e-10) { trop = true; break; }
          const f = KC * ch[c][3] / (r2 * Math.sqrt(r2));
          Ex += f * rx; Ey += f * ry; Ez += f * rz;
        }
        const E = Math.hypot(Ex, Ey, Ez);
        if (trop || E === 0) continue;
        const long = Math.min(MAX_LONG, E * ECH_E);
        o.copy(V(x, y, z));
        d.copy(V(Ex, Ey, Ez)).normalize();
        placerFleche(fleches, n++, o, d, long, long * 1.33);           // épaisseur du fût : longueur / 15
      }
      fleches.count = n;
      fleches.instanceMatrix.needsUpdate = true;
      fleches.frustumCulled = false;
      monde.add(fleches);

      /* caméra et contrôles */
      controles.minDistance = 3;
      controles.maxDistance = 30;
      camera.position.copy(VUE_3D.pos);
      controles.target.copy(VUE_3D.cible);
      controles.update();

      /* commandes : deux points de vue */
      const g = S.groupe('Point de vue');
      const aller = (v) => () => { vers = { pos: v.pos.clone(), cible: v.cible.clone(), t: 0, p0: camera.position.clone(), c0: controles.target.clone() }; };
      S.bouton(g, 'Vue 3D', 'pe-bascule pe-choix', aller(VUE_3D), 'Vue en perspective');
      S.bouton(g, 'Vue de côté', 'pe-bascule pe-choix', aller(VUE_COTE), 'Vue de côté : les plaques sont vues par la tranche');
    },
    tick: function (S, dt) {
      if (!vers) return;
      vers.t = Math.min(1, vers.t + dt / 0.9);
      const w = vers.t * vers.t * (3 - 2 * vers.t);
      S.camera.position.lerpVectors(vers.p0, vers.pos, w);
      S.controles.target.lerpVectors(vers.c0, vers.cible, w);
      if (vers.t >= 1) vers = null;
    }
  };
}

/* ---------- Lancement ---------- */

const SCENES = { terre: sceneTerre, condensateur: sceneCondensateur };

function lancer() {
  document.querySelectorAll('.anim-pe').forEach(function (h) {
    const f = SCENES[h.dataset.anim];
    if (f) creerScene3D(h, f);
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer);
else lancer();
