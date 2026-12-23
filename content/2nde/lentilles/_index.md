+++
title = "Lentilles"
outputs = ["Reveal"]
deck_css = "css/lentilles.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Lentilles » (2nde), modernisée sur le modèle de « Lumière ».
  Style    : static/css/lentilles.css (feuille propre : ambiance par partie, cartes, widgets)
  Scripts  : static/js/son/core.js (boîte à outils, ambiance par partie)
             static/js/lentilles/widgets.js (liste des widgets en tête de fichier)
             chargés par le shortcode lentilles-scripts
  Widgets  : <div class="sw" data-w="nom"></div>
  Couleurs : <span class="obj"> objet, <span class="ima"> image, r1 / r2 / r3 les trois rayons particuliers,
             droite / renv(ersée) / redu(ite) / agr(andie) pour les caractéristiques de l'image
  Réponses : <span class="fragment"><span class="arr">→</span> <span class="corr">…</span></span> (toujours en vert)
-->

<div class="hero">
<div class="sw" data-w="herolent"></div>
<h1>Lentilles</h1>
<p class="sub">Formation des images et lentilles convergentes</p>
<p class="topics">image · lentille convergente · distance focale · construction · grandissement · œil</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="image" hidden></i>
<span class="num">01</span>
<h2>Former une image</h2>
<p>Pourquoi un écran blanc ne montre-t-il pas ce qui est devant lui&nbsp;?</p>
</div>

---

<h3>Un arbre, un écran</h3>

<div class="sw" data-w="image"></div>

---

<div class="carte def">
<span class="ct">Définition</span>
<p>Former une image, c'est faire <span class="imp">correspondre</span><br><span class="ima">un point image</span> à <span class="obj">tout point objet</span>.</p>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="convergente" hidden></i>
<span class="num">02</span>
<h2>Lentilles convergentes</h2>
<p>Comment une lentille forme-t-elle une image&nbsp;?</p>
</div>

---

<p>Une lentille convergente permet bien de faire correspondre <span class="ima">un point image</span> à <span class="obj">tout point objet</span>…</p>

<p class="fragment fade-up">mais seulement à une <span class="imp">distance précise</span> de la lentille.</p>

---

<h3>Déplacer l'écran</h3>

<div class="sw" data-w="ecran"></div>

---

<p>La lentille convergente agit par <span class="imp">double réfraction</span>&nbsp;:</p>

<ul>
<li class="fragment fade-up">une sur la face d'entrée</li>
<li class="fragment fade-up">une autre sur la face de sortie</li>
</ul>

---

<h3>Double réfraction</h3>

<div class="sw" data-w="double"></div>

---

<p class="ask">Que devient l'image si on cache la moitié de la lentille&nbsp;?</p>

---

<h3>Cacher une partie de la lentille</h3>

<div class="sw" data-w="ecran" data-m="cache"></div>

---

<p class="ask">Comment déterminer la distance à laquelle se forme l'image, et sa taille&nbsp;?</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="focale" hidden></i>
<span class="num">03</span>
<h2>La distance focale</h2>
<p>Où se forme l'image d'un objet très lointain&nbsp;?</p>
</div>

---

<p class="ask">Que devient l'image si on éloigne de plus en plus l'objet de la lentille, le long de l'axe optique&nbsp;?</p>

---

<h3>Éloigner l'objet</h3>

<div class="sw" data-w="foyer" data-m="image"></div>

---

<p>Lorsqu'un objet est très loin de la lentille (on dit «&nbsp;à l'infini&nbsp;»), les rayons de l'objet qui parviennent à la lentille sont quasiment <span class="imp">parallèles</span>.</p>

<p class="fragment fade-up">Ils convergent alors tous en un point appelé <span class="imp">foyer image F'</span> de la lentille.</p>

---

<p>La distance entre le centre optique O de la lentille et le foyer image est appelée <span class="imp">distance focale f'</span>.</p>

<p class="fragment fade-up"><span class="formule">$f' = \text{OF}'$</span></p>

---

<p>Aucune image ne peut se former entre O et F'.</p>

<p class="fragment fade-up">La distance focale caractérise une lentille&nbsp;:<br>plus une distance focale est courte et plus la lentille est <span class="fragment imp">convergente.</span></p>

---

<p class="ask">Que se passe-t-il si on décale l'objet lointain par rapport à l'axe optique&nbsp;?</p>

---

<h3>Un objet lointain, hors de l'axe</h3>

<div class="sw" data-w="planfocal"></div>

---

<p>Le point image se déplace sur le <span class="imp">plan focal</span><br>(plan orthogonal à l'axe optique passant par F').</p>

---

<p>Supposer maintenant qu'on joue le film à l'envers&nbsp;:</p>

<p class="fragment fade-up">à la place des rayons incidents parallèles qui convergent en un point, on voit maintenant des rayons émis par ce point qui <span class="imp">ressortent parallèles</span> de la lentille.</p>

---

<h3>Le film à l'envers</h3>

<div class="sw" data-w="foyer" data-m="film"></div>

---

<div class="carte loi">
<span class="ct">Conclusion</span>
<p class="fragment fade-up">Il existe un point, le <span class="imp">foyer objet F</span>, tel que les rayons qui passent par lui <span class="imp">ressortent tous parallèles à l'axe optique</span>.</p>
<p class="fragment fade-up">Le foyer objet F est le symétrique de F' par rapport à O.</p>
</div>

---

<h3>Les deux foyers</h3>

<div class="sw" data-w="foyer" data-m="complet"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="construction" hidden></i>
<span class="num">04</span>
<h2>Construction d'une image</h2>
<p>Les trois rayons particuliers</p>
</div>

---

<h3>Trois rayons particuliers</h3>

<div class="sw" data-w="construction"></div>

---

<p class="rayon3 r1">Un rayon qui arrive dans la lentille parallèle à l'axe optique ressort <span class="fragment suite">en direction du foyer image F'.</span></p>

<p class="rayon3 r2 fragment fade-up">Un rayon qui passe par le centre optique de la lentille <span class="fragment suite">n'est pas dévié.</span></p>

<p class="rayon3 r3 fragment fade-up">Un rayon qui arrive sur la lentille depuis le foyer objet F ressort <span class="fragment suite">parallèle à l'axe optique.</span></p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="grandissement" hidden></i>
<span class="num">05</span>
<h2>Grandissement</h2>
<p>L'image est-elle plus grande ou plus petite que l'objet&nbsp;?</p>
</div>

---

<h3>Un peu de vocabulaire</h3>

<ul>
<li class="fragment fade-up">Une image peut être <span class="droite">droite</span> ou <span class="renv">renversée</span></li>
<li class="fragment fade-up">Et elle peut être <span class="redu">réduite</span> ou <span class="agr">agrandie</span></li>
</ul>

---

<p>Le <span class="imp">grandissement</span> est le rapport entre la taille de l'image et la taille de l'objet&nbsp;:</p>

<p class="fragment fade-up"><span class="formule haute">$\gamma = \dfrac{\text{A}'\text{B}'}{\text{AB}}$</span></p>

---

<ul>
<li>Si l'image est <span class="agr">agrandie</span>, alors <span class="agr">$\gamma$ <span class="fragment">$> 1$</span></span></li>
<li class="fragment fade-up">Si l'image est <span class="redu">réduite</span>, alors <span class="redu">$\gamma$ <span class="fragment">$< 1$</span></span></li>
</ul>

---

<h3>Mesurer le grandissement</h3>

<div class="sw" data-w="grandissement"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="oeil" hidden></i>
<span class="num">06</span>
<h2>L'œil</h2>
<p>Accommodation, défauts et corrections</p>
</div>

---

<h3>Voir net, de loin et de près</h3>

<div class="sw" data-w="oeil"></div>

---

<h3>Les défauts de l'œil</h3>

<table class="tbl g def">
<thead><tr><th>défaut</th><th>vision floue</th><th>l'image se forme</th><th>correction</th></tr></thead>
<tbody>
<tr><td>myopie</td><td><span class="fragment">de loin</span></td><td><span class="fragment">avant la rétine</span></td><td><span class="fragment corr">verre divergent</span></td></tr>
<tr><td>hypermétropie</td><td><span class="fragment">surtout de près</span></td><td><span class="fragment">après la rétine</span></td><td><span class="fragment corr">verre convergent</span></td></tr>
<tr><td>presbytie</td><td><span class="fragment">de près</span></td><td><span class="fragment">après la rétine</span></td><td><span class="fragment corr">verre convergent</span></td></tr>
</tbody>
</table>

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/lentille/">Retour au site</a>

{{< lentilles-scripts >}}
