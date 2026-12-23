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
  Votes    : shortcode qcm ; ceux placés avant une animation (verif="1") font émerger les conceptions initiales relevées par Éduscol,
             sans donner la réponse : l'animation qui suit permet de trancher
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

{{< qcm
    q=`Le Soleil éclaire un arbre. Dans quelle direction un point du tronc renvoie-t-il de la lumière&nbsp;?`
    a1=`vers l'avant, horizontalement`
    a2=`vers les yeux qui le regardent`
    a3=`dans toutes les directions`
    bonne="3"
    expl=`On peut voir ce point de partout&nbsp;: il diffuse donc de la lumière dans toutes les directions.` >}}

---

{{< qcm
    q=`Un écran blanc fait face à cet arbre, sans rien entre les deux. Sur l'écran, on voit&nbsp;:`
    a1=`l'arbre à l'endroit`
    a2=`l'arbre à l'envers`
    a3=`l'arbre, mais flou`
    a4=`aucune image`
    bonne="4"
    verif="1" >}}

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

{{< qcm
    q=`L'image de l'arbre est nette sur l'écran. On rapproche l'écran de la lentille. Sur l'écran, l'arbre apparaît&nbsp;:`
    a1=`net et plus petit`
    a2=`net et plus grand`
    a3=`net, inchangé`
    a4=`de plus en plus flou`
    bonne="4"
    verif="1" >}}

---

<p>Une lentille convergente permet bien de faire correspondre <span class="ima">un point image</span> à <span class="obj">tout point objet</span>…</p>

<p class="fragment fade-up">mais seulement à une <span class="imp">distance précise</span> de la lentille.</p>

---

<h3>Déplacer l'écran</h3>

<div class="sw" data-w="ecran"></div>

---

{{< qcm
    q=`L'image de l'arbre est nette sur l'écran. On retire la lentille. Sur l'écran, on voit&nbsp;:`
    a1=`l'arbre à l'endroit`
    a2=`l'arbre à l'envers, mais flou`
    a3=`l'arbre, moins lumineux`
    a4=`plus aucune image`
    bonne="4"
    verif="1" >}}

---

<h3>Sans la lentille</h3>

<div class="sw" data-w="retirer" data-m="lentille"></div>

---

{{< qcm
    q=`L'image de l'arbre se forme sur l'écran. On retire l'écran. L'image&nbsp;:`
    a1=`n'existe plus`
    a2=`existe toujours, au même endroit`
    a3=`continue sa route jusqu'au mur`
    bonne="2"
    verif="1" >}}

---

<h3>Sans l'écran</h3>

<div class="sw" data-w="retirer" data-m="ecran"></div>

---

<div class="carte def">
<span class="ct">Définition</span>
<p>Une image est <span class="imp">réelle</span> si on peut la recueillir sur un écran, placé là où les rayons se croisent.</p>
</div>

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

<h3>Le modèle de la lentille mince</h3>

<div class="sw" data-w="mince"></div><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

---

{{< qcm
    q=`Que devient l'image si on cache la moitié de la lentille&nbsp;?`
    a1=`la moitié de l'image disparaît`
    a2=`elle reste entière, mais moins lumineuse`
    a3=`elle reste entière, mais deux fois plus petite`
    a4=`rien ne change`
    bonne="2"
    verif="1" >}}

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

---

{{< qcm
    q=`Les trois rayons particuliers permettent de placer B'. On cache les endroits de la lentille par où ils passent. L'image de B&nbsp;:`
    a1=`disparaît`
    a2=`se forme toujours en B'`
    a3=`se forme ailleurs`
    bonne="2"
    expl=`Une infinité d'autres rayons issus de B traversent le reste de la lentille et convergent aussi en B'. L'image est seulement moins lumineuse.` >}}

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

<h3>Avec le théorème de Thalès</h3>

<div class="sw" data-w="thales"></div><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

<p class="fragment fade-up petite-f"><span class="formule haute">$\dfrac{\text{A}'\text{B}'}{\text{AB}} = \dfrac{\text{OA}'}{\text{OA}} = \dfrac{\text{OB}'}{\text{OB}}$</span></p>

---

<div class="carte loi">
<span class="ct">À retenir</span>
<p>Le grandissement se détermine aussi avec les <span class="imp">distances à la lentille</span>&nbsp;:</p>
<p class="fragment fade-up" style="text-align:center"><span class="formule haute">$\gamma = \dfrac{\text{A}'\text{B}'}{\text{AB}} = \dfrac{\text{OA}'}{\text{OA}}$</span></p>
<p class="fragment fade-up">Les deux longueurs d'un même rapport s'expriment dans la même unité, et $\gamma$ n'a pas d'unité.</p>
</div>

---

<h3>Exemple</h3>

<p class="dense">Une bougie haute de $\pu{8,0 cm}$ est placée à $\pu{30 cm}$ d'une lentille convergente. Son image nette se forme sur un écran placé à $\pu{15 cm}$ de la lentille.</p>

<p class="ask dense">Déterminer le grandissement, puis la taille de l'image.</p>

<div class="correction calcs">
<p class="fragment fade-up">$\gamma = \dfrac{\text{OA}'}{\text{OA}} = \dfrac{\pu{15 cm}}{\pu{30 cm}} = 0{,}50$ &nbsp;(image réduite)</p>
<p class="fragment fade-up">donc&nbsp; $\text{A}'\text{B}' = \gamma \times \text{AB} = 0{,}50 \times \pu{8,0 cm} = \pu{4,0 cm}$</p>
</div>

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

<h3>De l'œil réel à l'œil réduit</h3>

<div class="sw" data-w="reduit"></div><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

---

{{< qcm
    q=`Sur la rétine, l'image d'une fleur est&nbsp;:`
    a1=`à l'endroit`
    a2=`à l'envers`
    bonne="2"
    expl=`C'est une image réelle formée par une lentille convergente&nbsp;: elle est renversée. Le cerveau interprète ce que la rétine lui transmet.` >}}

---

{{< qcm
    q=`Une fleur s'approche. Pour continuer à la voir nette, l'œil&nbsp;:`
    a1=`éloigne la rétine`
    a2=`bombe le cristallin`
    a3=`ouvre la pupille`
    a4=`ne change rien`
    bonne="2"
    verif="1" >}}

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

{{% section %}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<span class="num">★</span>
<h2>Bilan</h2>
<p>Quelques questions pour vérifier l'essentiel</p>
</div>

---

{{< qcm
    q=`Une lentille de 5 cm de diamètre peut-elle former l'image entière d'un immeuble&nbsp;?`
    a1=`oui`
    a2=`non, seulement d'une partie large de 5 cm`
    a3=`non, seulement de sa moitié`
    bonne="1"
    expl=`Chaque point de l'immeuble envoie de la lumière sur toute la lentille&nbsp;: chacun a donc son point image.` >}}

---

{{< qcm
    q=`Un rayon arrive sur la lentille parallèlement à l'axe optique. Il ressort&nbsp;:`
    a1=`en passant par O`
    a2=`en passant par F`
    a3=`en passant par F'`
    a4=`parallèle à l'axe optique`
    bonne="3"
    expl=`C'est ce qui définit le foyer image F'. Un rayon issu de F, lui, ressort parallèle à l'axe optique.` >}}

---

{{< qcm
    q=`La lentille la plus convergente est celle de distance focale&nbsp;:`
    a1=`$f' = \pu{5 cm}$`
    a2=`$f' = \pu{10 cm}$`
    a3=`$f' = \pu{20 cm}$`
    bonne="1"
    expl=`Plus la distance focale est courte, plus les rayons convergent près de la lentille.` >}}

---

{{< qcm
    q=`L'image d'une étoile, objet très lointain, se forme&nbsp;:`
    a1=`sur la lentille`
    a2=`dans le plan passant par F'`
    a3=`dans le plan passant par F`
    a4=`à l'infini`
    bonne="2"
    expl=`Les rayons issus de l'étoile arrivent parallèles entre eux&nbsp;: ils convergent en un point du plan focal, qui passe par F'.` >}}

---

{{< qcm
    q=`Un objet est à $\pu{20 cm}$ d'une lentille et son image à $\pu{60 cm}$. Le grandissement vaut&nbsp;:`
    a1=`$0{,}33$`
    a2=`$3{,}0$`
    a3=`$\pu{40 cm}$`
    a4=`$\pu{3,0 cm}$`
    bonne="2"
    expl=`$\gamma = \dfrac{\text{OA}'}{\text{OA}} = \dfrac{\pu{60 cm}}{\pu{20 cm}} = 3{,}0$, sans unité. L'image est trois fois plus grande que l'objet.` >}}

---

{{< qcm
    q=`Dans le modèle de l'œil réduit, l'écran représente&nbsp;:`
    a1=`la cornée`
    a2=`le cristallin`
    a3=`l'iris`
    a4=`la rétine`
    bonne="4"
    expl=`L'iris devient un diaphragme, la cornée et le cristallin une lentille mince convergente.` >}}

---

{{< qcm
    q=`Une personne voit mal de loin. L'image d'un objet lointain se forme&nbsp;:`
    a1=`avant la rétine`
    a2=`sur la rétine`
    a3=`après la rétine`
    bonne="1"
    expl=`C'est la myopie, corrigée par des verres divergents.` >}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/lentille/">Retour au site</a>

{{< lentilles-scripts >}}
