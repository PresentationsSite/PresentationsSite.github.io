/* Animations en pleine diapositive (shortcode « scene ») : nom de la scène → fichier qui la dessine.
   Chaque fichier exporte SCENES = { nom: (variables) => description } ; moteur : ../anim-newton.js, outils de dessin : outils.js */
import { creerScene } from '../anim-newton.js';

const FICHIERS = {
  mouvement: ['ref', 'vmoy', 'chrono', 'espace', 'frenet', 'hodo'],
  newton: ['cdm', 'gal', 'force', 'visco', 'react'],
  gravitation: ['orbite', 'ellipse', 'aires', 'aires2', 'frenet', 'kepler3', 'circ', 'canon'],
  champs: ['tours', 'condo', 'jet', 'accel', 'cyclo'],
  son: ['onde', 'rond', 'src', 'niveaux', 'dist', 'cone', 'fronts', 'bips', 'spectre', 'exo'],
  lumiere: ['fente', 'formes', 'croise', 'anneaux', 'signaux', 'coherence', 'chemins', 'ordres', 'sources', 'cuve', 'young'],
  optique: ['lentille', 'tuto', 'separ', 'oeil'],
  cinetique: ['tangente', 'ordre1', 'chocs', 'boltz'],
  acidebase: ['couples', 'echange', 'ph', 'dilution', 'distrib', 'diacide', 'indic', 'tampon', 'evol', 'evolution', 'titrage', 'tang', 'droites', 'cond'],
  chimie: ['pile', 'forcer', 'cuivre', 'capa', 'dyn', 'quotient', 'sens', 'couleur', 'ir', 'etal', 'kohl', 'rdt'],
  thermique: ['gaz', 'cap', 'conduction', 'convection', 'rayonnement', 'mur', 'refroid', 'equadiff', 'serre', 'influence'],
  fluide: ['dyna', 'lignes', 'venturi'],
  nucleaire: ['nz', 'decay', 'demivie', 'datation', 'isochrone', 'tep'],
  electricite: ['pe', 'ldr', 'pv', 'rc', 'rctau', 'capteur', 'filtre'],
  spectro: ['disque', 'colorants', 'chlorophylle', 'co2', 'resonance'],
  exercices: ['familles', 'reactions', 'exotau']
};

const OU = {};
Object.keys(FICHIERS).forEach((f) => FICHIERS[f].forEach((n) => { OU[n] = f; }));

function lancer() {
  document.querySelectorAll('.anim-pe[data-anim^="s:"]').forEach(function (h) {
    const nom = h.dataset.anim.slice(2), v = Object.fromEntries(new URLSearchParams(h.dataset.var || ''));
    if (!OU[nom]) { console.error('Animation inconnue : ' + nom); return; }
    import('./' + OU[nom] + '.js').then((m) => creerScene(h, () => m.SCENES[nom](v)));
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer); else lancer();
