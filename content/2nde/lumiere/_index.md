+++
title = "Lumière"
outputs = ["Reveal"]
deck_css = "css/lumiere.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Lumière » (2nde), modernisée sur le modèle de « La réaction chimique », « Les changements d'état » et « La mole ».
  Style    : static/css/lumiere.css (feuille propre : fond « optique », ambiance par partie, cartes, votes, widgets)
  Scripts  : static/js/son/core.js (votes aux doigts, boîte à outils, ambiance par partie)
             static/js/lumiere/widgets.js (liste des widgets en tête de fichier ; certains viennent de la page de cours 2nde/cours/lumiere)
             chargés par le shortcode lumiere-scripts
  Widgets  : <div class="sw" data-w="nom"></div> ; certains avancent avec les fragments .cpt de la diapo
  Images   : static/lumiere/ (images d'origine allégées)
  Votes    : shortcode qcm (touches 1-4 ou clic = un vote ; → = correction)
  Couleurs : <span class="inc"> incident, <span class="ref"> réfléchi, <span class="rfr"> réfracté, <span class="nor"> normale
  Réponses : <span class="fragment"><span class="arr">→</span> <span class="corr">…</span></span> (toujours en vert)
-->

<div class="hero">
<div class="sw" data-w="herolum"></div>
<h1>Lumière</h1>
<p class="sub">Propagation, couleurs, réflexion et réfraction</p>
<p class="topics">vitesse · spectres · indice optique · lois de Snell-Descartes · réflexion totale · mirages</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="propagation" hidden></i>
<span class="num">01</span>
<h2>Propagation</h2>
<p>Quel chemin suit la lumière, et à quelle vitesse&nbsp;?</p>
</div>

---

<p class="ask">Comment se propage la lumière dans un milieu transparent <span class="imp">homogène</span> (partout pareil)&nbsp;?</p>

---

<img class="photo plein" src="https://i.pinimg.com/originals/1e/8a/37/1e8a37bb7374207a582df3ef2921c808.jpg" alt="Faisceaux de lumière">

---

<img class="photo plein" src="https://cdn.eso.org/images/screen/potw1136a.jpg" alt="Faisceau laser au-dessus d’un observatoire de l’ESO">

---

<img class="photo plein" src="https://cdn.britannica.com/95/7595-050-9B4938DC/rays-clouds.jpg" alt="Rayons de soleil à travers les nuages">

---

<img class="photo plein" src="https://birthingforlife.com/wp-content/uploads/2020/06/dusty-attic-old-1024x685.jpg" alt="Rayons de lumière dans un grenier poussiéreux">

---

<img class="photo plein" src="https://s1.1zoom.me/big0/200/Forests_Rays_of_light_474821.jpg" alt="Rayons de lumière dans une forêt">

---

<div class="carte loi">
<span class="ct">À retenir</span>
<p>La lumière se déplace <span class="imp">en ligne droite</span><br>dans un milieu transparent homogène.</p>
</div>

---

<p class="ask">En temps normal, peut-on voir un faisceau lumineux&nbsp;?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">non</span></span></p>

<p class="fragment fade-up ask">Qu'est-ce qui les rend alors visibles dans les photos précédentes&nbsp;?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">des objets diffusants&nbsp;: poussière, gouttelettes d'eau…</span></span></p>

<p class="fragment fade-up">On ne voit pas le faisceau de lumière&nbsp;: on voit la poussière ou les gouttelettes d'eau éclairées.</p>

{{% note %}}
Le prouver avec un laser dans la salle.

Le « en temps normal » n'est pas clair. Dans une pièce avec que de l'air. Ou dans le vide.
{{% /note %}}

---

<h3>Rendre visible un faisceau laser</h3>

<div class="sw" data-w="faisceau"></div>

---

<p class="ask">À quelle vitesse se propage la lumière&nbsp;?</p>

---

<p>La vitesse (ou célérité) $c$ de la lumière dans le vide ou dans l'air vaut&nbsp;:</p>

<p class="fragment fade-up"><span class="formule">$c = \pu{3,0E8 m*s-1}$</span></p>

<p class="fragment fade-up">Soit environ $\pu{300000 km/s}$.</p>

<p class="fragment fade-up">C'est environ <span class="fragment corr">un million</span> de fois plus rapide que la vitesse du son dans l'air&nbsp;!</p>

---

<div class="carte savoir">
<span class="ct">Remarque</span>
<p>La valeur de $c$ dans le vide est une des <b>constantes fondamentales</b> de l'univers (avec $G$, $h$, $e$, etc.).</p>
<p>On a décidé de fixer sa valeur en 1983 pour définir le mètre à partir d'elle.</p>
<p>Sa valeur exacte vaut&nbsp;: $\pu{299792458 m*s-1}$.</p>
</div>

{{% note %}}
BIPM Bureau International des Poids et Mesures

Organisation intergouvernementale créée en 1889

https://www.bipm.org/fr/

Organisme qui fixe les unités
{{% /note %}}

---

<p class="ask">Comment l'a-t-on mesurée&nbsp;?</p>

---

{{< youtube-slide id="kkUdOE5G9Ls" ratio="4x3" >}}

---

{{< youtube-slide id="aLeWyoaPw3s" ratio="4x3" >}}

---

<h3>Mesure de Fizeau</h3>

{{< youtube-slide id="Sck_bIocv5g" ratio="4x3" >}}

{{% note %}}
il trouve 315 000 km/s
{{% /note %}}

---

{{< youtube-slide id="FY_6TmIbQt4" ratio="4x3" >}}

---

<h3>La roue dentée de Fizeau</h3>

<div class="sw" data-w="fizeau"></div>

---

<h3>Mesure de Foucault</h3>

{{< youtube-slide id="QV0YZRVXnYE" ratio="16x9" >}}

{{% note %}}
il trouve 298 000 km/s
{{% /note %}}

---

{{< youtube-slide id="nqWBd-ukvmA" ratio="4x3" >}}

---

{{< youtube-slide id="ZCeXHP5-skM" ratio="4x3" >}}

---

<p>Comme on va le voir plus loin,<br>la vitesse de la lumière <span class="imp">dépend du milieu</span>.</p>

---

<h3>La course de la lumière</h3>

<div class="sw" data-w="course"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="couleurs" hidden></i>
<span class="num">02</span>
<h2>Lumière blanche, lumières colorées</h2>
<p>De quoi est faite la lumière du Soleil&nbsp;?</p>
</div>

---

<p>On peut décomposer la lumière blanche venant du Soleil à l'aide d'un <span class="imp">prisme</span>.</p>

---

{{< youtube-slide id="yrRkJMHEcYE" ratio="16x9" >}}

---

<img class="photo plein" src="/lumiere/prismfaux.webp" alt="Un faisceau blanc traverse un prisme et ressort en éventail de couleurs">

{{% note %}}
L'image est trompeuse : dans le prisme, les couleurs sont déjà séparées (voir l'animation suivante).
{{% /note %}}

---

<h3>Un prisme sur le trajet de la lumière</h3>

<div class="sw" data-w="prisme"></div>

---

<p>On retrouve dans la lumière blanche toutes les couleurs de l'<span class="imp">arc-en-ciel</span>.</p>

---

<img class="photo plein" src="https://www.farmersalmanac.com/wp-content/uploads/2020/11/rainbow-AdobeStock_2206323-1137x630.jpeg" alt="Un arc-en-ciel">

---

<p>On dit que le prisme <span class="imp">disperse</span> la lumière blanche en l'ensemble de ses composantes colorées.</p>

<p class="fragment fade-up">On obtient alors le <span class="imp">spectre de la lumière blanche</span>.</p>

<p class="fragment fade-up">À chaque lumière colorée de ce spectre (ou radiation) correspond une <span class="imp">longueur d'onde</span> $\lambda$, mesurée en nm.</p>

---

<h3>Le spectre de la lumière blanche</h3>

<div class="sw" data-w="spectre"></div>

---

<h3>Explication de la dispersion</h3>

<p class="fragment fade-up">Le prisme ou la goutte d'eau <span class="imp">réfracte</span> la lumière, lui faisant changer de direction. Or cette <span class="imp">réfraction dépend de la longueur d'onde</span>, et donc de la couleur.</p>

<p class="fragment fade-up">Résultat&nbsp;: chaque couleur suit un chemin différent après son passage dans le prisme.</p>

{{% note %}}
La réfraction qu'on verra plus loin est une déviation de la lumière lorsqu'elle change de milieu.
{{% /note %}}

---

<p class="ask">Est-ce que toutes les couleurs qu'on est capable de percevoir sont présentes dans le spectre de la lumière blanche&nbsp;?</p>

<div class="bande-sp"></div>

---

{{< slide background="#FF00FF" >}}

---

<p>Le <b style="color:#ff5cff">magenta</b> n'est nulle part dans le spectre&nbsp;: aucune radiation seule n'a cette couleur.</p>

<p class="fragment fade-up">On le perçoit quand l'œil reçoit <b>à la fois</b> du rouge et du bleu, sans vert.</p>

---

<div class="cote">
<div>
<p>La lumière blanche est <span class="imp">polychromatique</span>&nbsp;: elle est composée de différentes lumières colorées.</p>
<p class="fragment fade-up">La lumière d'un laser n'est composée que d'une seule radiation&nbsp;: elle est <span class="imp">monochromatique</span>.</p>
</div>
<img class="photo" style="max-width:380px" src="/lumiere/3lasers.webp" alt="Motifs projetés par des lasers vert, bleu et rouge">
</div>

---

<img class="photo libre" src="/lumiere/lgdondelaser.webp" alt="Étiquettes de trois lasers, et position de leur longueur d'onde sur le spectre">

---

<p><a href="https://www.cea.fr/multimedia/Pages/videos/culture-scientifique/physique-chimie/spectres-composition-chimique-du-soleil.aspx" target="_blank" rel="noopener">Vidéo du CEA sur le spectre du Soleil</a></p>

---

<p>L'appareil de mesure permettant de produire et d'analyser les spectres est le <span class="imp">spectroscope</span>.</p>

---

<video class="film" style="width:960px;aspect-ratio:1920/1080" data-src="/spectroscope.mp4" data-autoplay playsinline controls></video>

---

<p>Il y a 3 types de spectres&nbsp;:</p>

<ul class="trois">
<li class="fragment fade-up"><span class="imp">spectre continu</span>, émis par un corps chaud&nbsp;;</li>
<li class="fragment fade-up"><span class="imp">spectre de raies d'émission</span>, constitué de quelques radiations émises par un gaz dans lequel on fait passer une décharge électrique&nbsp;;</li>
<li class="fragment fade-up"><span class="imp">spectre de raies d'absorption</span>, obtenu en faisant passer la lumière d'un corps chaud à travers un gaz. Le résultat est un spectre continu dont il manque quelques radiations.</li>
</ul>

---

<div class="sw" data-w="types"></div><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

---

<img class="photo libre" src="/lumiere/lampedecharge.webp" alt="Lampes à décharge à l'hélium et à la vapeur de mercure, avec leur spectre">

---

<p>Les raies d'émission apparaissent aux <span class="imp">mêmes longueurs d'onde</span> que les raies d'absorption s'il s'agit du même gaz.</p>

<p class="fragment fade-up">Les deux spectres sont donc complémentaires.</p>

---

<h3>Comparer émission et absorption</h3>

<div class="sw" data-w="elements"></div>

---

<p>Les longueurs d'onde de ces raies sont <span class="imp">caractéristiques</span> de l'élément qui émet ou qui absorbe la lumière.</p>

<p class="fragment fade-up">C'est une sorte de code-barres pour l'élément.</p>

---

<p>Un spectre reconnaissable qu'on rencontre souvent&nbsp;: le spectre du <span class="imp">sodium</span>, dominé par une raie jaune très brillante.</p>

{{% note %}}
Correspond à une transition 3p->3s, on parle des D lines du sodium
{{% /note %}}

---

<video class="film" style="width:960px;aspect-ratio:16/9" data-src="https://www.physik.uni-konstanz.de/fileadmin/physik/vorlesungsdemonstrationen/fileserver/Atome%20und%20Quanten/vle-155_Na-Doppellinie_2K.mp4" data-autoplay muted playsinline controls></video>

---

{{< youtube-slide id="7u3rRy97m9Y" ratio="16x9" >}}

---

{{< youtube-slide id="uUGzrS5tpLc" ratio="short" >}}

---

<p class="ask">Pourquoi retrouve-t-on souvent le spectre du sodium dans les flammes (surtout près de la mer)&nbsp;?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">l'air y contient un peu de sel, le chlorure de sodium $\ce{NaCl}$</span></span></p>

<p class="fragment fade-up">Dans la flamme, le sodium émet sa raie jaune.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="interface" hidden></i>
<span class="num">03</span>
<h2>Réflexion et réfraction de la lumière</h2>
<p>Que se passe-t-il à la surface de l'eau&nbsp;?</p>
</div>

---

<p class="ask">Que fait la lumière lorsqu'elle arrive à l'interface entre deux milieux transparents différents (comme l'air et l'eau)&nbsp;?</p>

---

<img class="photo plein" src="https://www.groundedlifetravel.com/wp-content/uploads/2020/11/37990984-O-Edit-scaled.jpg" alt="Paysage reflété à la surface de l'eau">

---

<p>Visiblement, elle peut être <span class="ref">réfléchie</span>…</p>

<p class="fragment fade-up">Mais elle peut aussi être <span class="rfr">transmise</span>.</p>

<p class="fragment fade-up ask">Quelle en est la preuve&nbsp;?</p>

---

<p>Et cette transmission est un peu particulière.</p>

<p class="fragment fade-up"><span class="imp">Expérience de la pièce</span></p>

---

{{< youtube-slide id="3EsLH95KQl4" ratio="16x9" >}}

---

<p>Au final, c'est comme si la pièce s'était rapprochée de la surface de l'eau.</p>

<p class="fragment fade-up ask">Tenter au brouillon de dessiner les rayons lumineux qui expliquent ce qu'on observe.</p>

---

<h3>L'expérience de la pièce</h3>

<div class="sw" data-w="piece"></div><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

---

<h3>Un peu de vocabulaire</h3>

<div class="cote sch">
<ul class="vocab">
<li class="fragment fade-up cpt">on appelle <span class="inc">rayon incident</span> le rayon qui arrive sur l'interface entre deux milieux&nbsp;;</li>
<li class="fragment fade-up cpt"><span class="ref">rayon réfléchi</span>, le rayon qui «&nbsp;rebondit&nbsp;»&nbsp;;</li>
<li class="fragment fade-up cpt">et <span class="rfr">rayon réfracté</span>, le rayon qui traverse vers l'autre milieu.</li>
</ul>
<div class="sw" data-w="dioptre" data-m="rayons"></div>
</div>

---

<div class="cote sch">
<div>
<h3 style="text-align:left">La normale</h3>
<p>La <span class="nor">normale</span> est la droite <b>perpendiculaire</b> à la surface de séparation entre les deux milieux, qui passe par le point où le <span class="inc">rayon incident</span> rencontre la surface.</p>
</div>
<div class="sw" data-w="dioptre" data-m="normale"></div>
</div>

---

<h3>Les angles</h3>

<div class="cote sch">
<div>
<p>Ils sont tous définis entre la <span class="nor">normale</span> et un rayon&nbsp;:</p>
<ul class="vocab">
<li class="fragment fade-up cpt"><span class="inc">angle incident $i_1$</span>, avec le rayon incident&nbsp;;</li>
<li class="fragment fade-up cpt"><span class="ref">angle réfléchi $r$</span>, avec le rayon réfléchi&nbsp;;</li>
<li class="fragment fade-up cpt"><span class="rfr">angle réfracté $i_2$</span>, avec le rayon réfracté.</li>
</ul>
</div>
<div class="sw" data-w="dioptre" data-m="angles"></div>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="reflexion" hidden></i>
<span class="num">04</span>
<h2>Lois de la réflexion</h2>
<p>Snell et Descartes</p>
</div>

---

<div class="carte loi">
<span class="ct">Lois de la réflexion de Snell&#8209;Descartes</span>
<p>Le <span class="inc">rayon incident</span>, le <span class="ref">rayon réfléchi</span> et la <span class="nor">normale</span> sont dans un même plan.</p>
<p class="fragment fade-up">L'<span class="ref">angle réfléchi</span> est égal à l'<span class="inc">angle incident</span>&nbsp;: $\color{#ff62b4}r \color{white}= \color{#61D836}i_1$.</p>
</div>

---

<h3>Orienter le laser</h3>

<div class="sw" data-w="dioptre" data-m="reflexion"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="indice" hidden></i>
<span class="num">05</span>
<h2>Indice optique</h2>
<p>Un nombre pour chaque milieu transparent</p>
</div>

---

<div class="carte def">
<span class="ct">Définition</span>
<p>L'<span class="imp">indice optique</span> (ou indice de réfraction) est un nombre <u>sans dimension</u> qui caractérise un milieu transparent.</p>
</div>

---

<p>La lumière se propage à la vitesse $c$ dans le vide, mais va <b>moins vite</b> dans tout autre milieu transparent.</p>

<p class="fragment fade-up">L'indice optique est le rapport entre ces deux vitesses&nbsp;:</p>

<p class="fragment fade-up"><span class="formule haute">$n = \dfrac{c}{c_{\text{milieu}}}$ &nbsp;avec $n \geq 1$</span></p>

<p class="fragment fade-up">Dans le vide, $n =$ <span class="fragment corr">$1$</span> et dans l'air, $n \approx$ <span class="fragment corr">$1$</span>.</p>

---

<p class="ask">À quelle vitesse $c_{\text{verre}}$ se propage la lumière dans le verre&nbsp;?</p>

<p class="mut">indice optique du verre&nbsp;: $n_{\text{verre}} = 1{,}5$</p>

<div class="correction">
<div class="calc"><span class="g fragment">$c_{\text{verre}}$</span><span class="fragment">$= \dfrac{c}{n_{\text{verre}}}$</span><span class="fragment">$\approx \dfrac{\pu{3,0E8 m*s-1}}{1{,}5}$</span><span class="fragment">$= \pu{2,0E8 m*s-1}$</span></div>
</div>

---

<video class="film" style="width:960px;aspect-ratio:1280/720" data-src="/disappearingbeaker.mp4" data-autoplay playsinline controls></video>

---

<p class="ask">Qu'implique la vidéo précédente&nbsp;?</p>

<p class="fragment fade-up">Il y a réfraction (déviation des rayons lumineux) <b>seulement</b> s'il y a passage entre deux milieux transparents d'<span class="imp">indices optiques différents</span>.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="refraction" hidden></i>
<span class="num">06</span>
<h2>Lois de la réfraction</h2>
<p>Snell et Descartes</p>
</div>

---

<div class="carte loi">
<span class="ct">Lois de la réfraction de Snell&#8209;Descartes</span>
<p>Le <span class="inc">rayon incident</span>, le <span class="rfr">rayon réfracté</span> et la <span class="nor">normale</span> sont dans un même plan.</p>
<p class="fragment fade-up">L'<span class="rfr">angle réfracté $i_2$</span> est lié à l'<span class="inc">angle incident $i_1$</span> par la relation&nbsp;:</p>
<p class="fragment fade-up" style="text-align:center;font-size:1.1em">$\color{#61D836}n_1 \times \sin(i_1) \color{white}= \color{#FFD932}n_2 \times \sin(i_2)$</p>
</div>

<p class="fragment fade-up">$\color{#61D836}n_1$ et $\color{#FFD932}n_2$ sont les <span class="imp">indices optiques</span> des milieux 1 et 2.</p>

---

<h3>Changer de milieu, changer d'angle</h3>

<div class="sw" data-w="dioptre" data-m="refraction"></div>

---

<h3>Pourquoi la lumière est-elle déviée&nbsp;?</h3>

<div class="sw" data-w="voiture"></div>

---

<video class="film" style="width:960px;aspect-ratio:1920/1080" data-src="/caisseasavon.mp4" data-autoplay playsinline controls></video>

---

<h3>Un bord ralenti avant l'autre</h3>

<div class="sw" data-w="fronts"></div>

---

<p>Lorsqu'un rayon de lumière passe d'un milieu 1 à un milieu 2 d'<b style="color:#16E7CF">indice plus grand</b>, il se <span class="fragment corr">rapproche</span> de la normale (son angle par rapport à la normale <span class="fragment corr">diminue</span>).</p>

<p class="fragment fade-up">Lorsqu'un rayon de lumière passe d'un milieu 1 à un milieu 2 d'<b style="color:#16E7CF">indice plus petit</b>, il <span class="fragment corr">s'éloigne</span> de la normale (son angle par rapport à la normale <span class="fragment corr">augmente</span>).</p>

---

<div class="cote sch g">
<div class="sw" data-w="diamant"></div>
<div>
<p class="ask">Quel est l'indice optique du diamant&nbsp;?</p>
<div class="correction calcs">
<p class="fragment cpt">Les angles se mesurent par rapport à la <b>normale</b>&nbsp;:</p>
<p class="fragment">$i_1 = 90° - 59{,}6° = 30{,}4°$</p>
<p class="fragment">$i_2 = 90° - 77{,}9° = 12{,}1°$</p>
<p class="fragment">$n_1 \times \sin(i_1) = n_2 \times \sin(i_2)$</p>
<p class="fragment">$n_2 = n_1 \times \dfrac{\sin(i_1)}{\sin(i_2)}$</p>
<p class="fragment">$n_2 = 1{,}0 \times \dfrac{\sin(30{,}4°)}{\sin(12{,}1°)} \approx 2{,}4$</p>
</div>
</div>
</div>

{{% note %}}
L'indice optique du diamant est énorme.

Ça plus la manière spécifique de le tailler permet de maximiser les réflexions totales internes -> le diamant brille
{{% /note %}}

---

<video class="film" style="width:960px;aspect-ratio:1920/1080" data-src="/perchemoite.mp4" data-autoplay muted playsinline controls></video>

---

<p>Le bâton fait 1&nbsp;m de long et la partie peinte en jaune, 50&nbsp;cm.</p>

<p class="ask">Qu'observe-t-on&nbsp;? Comment l'expliquer&nbsp;?</p>

---

<h3>Un bâton qui raccourcit</h3>

<div class="sw" data-w="baton" data-m="taille"></div><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

---

<video class="film" style="width:960px;aspect-ratio:1920/1080" data-src="/casse.mp4" data-autoplay muted playsinline controls></video>

---

<p class="ask">Pourquoi le bâton apparaît-il cassé&nbsp;?</p>

---

<h3>Un bâton cassé</h3>

<div class="sw" data-w="baton" data-m="casse"></div><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

---

<h3>Où faut-il viser&nbsp;?</h3>

<div class="sw" data-w="poisson"></div>

---

<video class="film" style="width:960px;aspect-ratio:1920/1080" data-src="/pechelance.mp4" data-autoplay loop muted playsinline controls></video>

---

<video class="film" style="width:960px;aspect-ratio:1920/1080" data-src="/pechelance2.mp4" data-autoplay loop muted playsinline controls></video>

---

<p class="ask">Que remarque-t-on dans la vidéo suivante&nbsp;? Comment l'expliquer&nbsp;?</p>

{{% note %}}
Rangée de 7 -> rangée de 5

Avec un masque de plongée, on aurait le même effet, pour la même raison.
{{% /note %}}

---

<video class="film" style="width:960px;aspect-ratio:1920/1080" data-src="/carreaux.mp4" data-autoplay loop muted playsinline controls></video>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="totale" hidden></i>
<span class="num">07</span>
<h2>Réflexion totale interne</h2>
<p>Quand la lumière ne peut plus sortir</p>
</div>

---

<video class="film" style="width:960px;aspect-ratio:1920/1080" data-src="/refltot.mp4" data-autoplay muted playsinline controls></video>

---

<p class="ask">Comment expliquer ce qu'on voit (ou qu'on ne voit pas, plutôt)&nbsp;?</p>

---

{{< geogebra-slide id="k2Sz34cH" width="545" height="545" maxheight="600" rounded="true" >}}

---

<p class="ask">Quel phénomène peut-on observer seulement lorsque le rayon incident est dans un milieu d'indice plus grand que l'autre milieu&nbsp;?</p>

---

<h3>Augmenter l'angle incident</h3>

<div class="sw" data-w="dioptre" data-m="critique"></div>

---

<div class="carte def dense">
<span class="ct">Définition</span>
<p>Au-delà d'un certain angle, appelé <span class="imp">angle critique</span> $i_c$, il n'y a plus de rayon réfracté entre un milieu transparent d'indice $n_1$ et un milieu d'indice inférieur $n_2 < n_1$.</p>
</div>

<p class="fragment fade-up">On a alors <span class="imp">réflexion totale interne</span>&nbsp;:</p>

<ul>
<li class="fragment fade-up"><b>réflexion totale</b>, car toute la lumière est réfléchie&nbsp;;</li>
<li class="fragment fade-up"><b>interne</b>, car cela se passe à l'intérieur du milieu transparent d'indice supérieur.</li>
</ul>

---

<video class="film" style="width:750px;aspect-ratio:300/240" data-src="/anglelim.mp4" data-autoplay playsinline controls></video>

---

<img class="photo plein" src="/lumiere/totintrefl.webp" alt="Réflexions totales internes sous la surface de l'eau : tortue, poissons, piscine">

---

<p class="ask">Quelle est la formule de l'angle critique&nbsp;?</p>

---

<p>Le phénomène de réflexion totale interne se produit lorsque $i_2$ atteint 90°.</p>

<p class="fragment fade-up">On détermine donc $i_c$ pour $i_2 = 90°$.</p>

---

<div class="correction calcs">
<p class="fragment">$n_1 \times \sin(i_1) = n_2 \times \sin(i_2)$</p>
<p class="fragment">$\sin(i_1) = \dfrac{n_2}{n_1} \times \sin(i_2)$</p>
<p class="fragment">$i_1 = \sin^{-1}\left(\dfrac{n_2}{n_1} \times \sin(i_2)\right)$</p>
<p class="fragment">$i_c = \sin^{-1}\left(\dfrac{n_2}{n_1} \times \sin(90°)\right)$ &nbsp;avec $\sin(90°) = 1$</p>
</div>

<p class="fragment fade-up"><span class="formule haute">$i_c = \sin^{-1}\left(\dfrac{n_2}{n_1}\right)$</span></p>

---

<p>Déterminer l'angle critique pour une interface eau-air et pour une interface verre-air.</p>

<div class="correction">
<p class="fragment fade-up">eau ↔ air&nbsp;: $i_c = \sin^{-1}\left(\dfrac{1{,}0}{1{,}33}\right) \approx 49°$</p>
<p class="fragment fade-up">verre ↔ air&nbsp;: $i_c = \sin^{-1}\left(\dfrac{1{,}0}{1{,}5}\right) \approx 42°$</p>
</div>

---

<p class="ask">Que voit-on en regardant au&#8209;dessus de sa tête, dans l'eau&nbsp;?</p>

<p class="fragment fade-up corr">Seuls les rayons qui font avec la normale un angle inférieur à $i_c \approx 49°$ proviennent de l'extérieur. Au-delà, les rayons ont été réfléchis.</p>

<p class="fragment fade-up corr">Toute la lumière venant de l'extérieur tient donc dans un cône au-dessus de la tête&nbsp;: la fenêtre de Snell.</p>

---

<h3>La fenêtre de Snell</h3>

<div class="sw" data-w="fenetre"></div>

---

<img class="photo plein" src="/lumiere/snellswindow.webp" alt="Fenêtre de Snell photographiée en piscine et en mer">

---

<h3>Des applications</h3>

<ul>
<li class="fragment fade-up">Elle fait briller les <span class="imp">pierres précieuses</span>&nbsp;!</li>
</ul>

<p class="fragment fade-up dense">On taille ces cailloux transparents pour que la lumière qui y pénètre ressorte majoritairement vers l'avant, après des réflexions totales internes sur les facettes arrière.</p>

<p class="fragment fade-up dense">Plus l'indice optique est élevé, plus $i_c$ est <span class="ns"><span class="fragment strike">grand</span>/petit</span>, et donc plus la lumière est réfléchie.</p>

---

<h3>Diamant ou verre&nbsp;?</h3>

<div class="sw" data-w="taille"></div>

---

{{< youtube-slide id="Ws8d07vnA-I" ratio="short" >}}

---

<p class="ask">Que peut-on prédire quant à l'indice de réfraction de la moissanite&nbsp;?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">il doit être du même ordre que celui du diamant</span></span></p>

---

<div class="cote">
<div>
<p>Indice optique de la <span class="imp">moissanite</span>&nbsp;:<br>entre 2,6 et 2,8 environ.</p>
<p>Celui du diamant&nbsp;: 2,4.</p>
</div>
<img class="photo" style="max-height:640px" src="/lumiere/moissanite.webp" alt="Fiche de la moissanite : l'indice de réfraction est encadré">
</div>

---

<div class="cote">
<div>
<p>Autre application&nbsp;: les <span class="imp">catadioptres</span></p>
<p class="ask">Comment ces bouts de plastique transparent réfléchissent-ils la lumière&nbsp;?</p>
<p><span class="fragment"><span class="arr">→</span> <span class="corr">comme les diamants</span></span></p>
</div>
<img class="photo" style="max-width:300px" src="/lumiere/catadioptre.webp" alt="Catadioptre jaune fixé aux rayons d'une roue de vélo">
</div>

---

<h3>Dans un catadioptre</h3>

<div class="sw" data-w="cata"></div>

---

<p>Mais on n'a toujours pas vu l'application industrielle principale de la réflexion totale interne&nbsp;!</p>

<p class="ask">Quelle est-elle&nbsp;?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">les fibres optiques</span></span></p>

{{% note %}}
Insister sur le fait que quasiment toutes nos communications passent par elles.

Et quel est le chemin suivi par les signaux lors d'un appel téléphonique ?

onde radio jusqu'à l'antenne du relais le plus proche -> fibre optique jusqu'à l'antenne de l'interlocuteur -> onde radio jusqu'au téléphone
{{% /note %}}

---

<h3>Dans une fibre optique</h3>

<div class="sw" data-w="fibre"></div>

---

{{< youtube-slide id="aFRnXB8DUm8" ratio="16x9" >}}

---

{{< youtube-slide id="Lic3gCS_bKo" ratio="16x9" >}}

---

<video class="film" style="width:354px;aspect-ratio:720/1280" data-src="/fibrechinois.mp4" data-autoplay playsinline controls></video>

---

{{< youtube-slide id="XyYa0CLjoSs" ratio="short" >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="mirages" hidden></i>
<span class="num">08</span>
<h2>Mirages</h2>
<p>Quand l'air dévie la lumière</p>
</div>

---

<img class="photo plein" src="/lumiere/mirageroute.webp" alt="Route par temps chaud : le ciel et les voitures semblent s'y refléter">

---

<p class="ask">Comment expliquer ce qu'on voit&nbsp;?</p>

---

<h3>De l'air froid à l'air chaud</h3>

<div class="sw" data-w="couche"></div><span class="fragment etape cpt"></span>

---

<h3>Le mirage de la route</h3>

<div class="sw" data-w="mirage" data-t="chaud"></div>

---

<p class="ask">Et comment expliquer les mirages suivants&nbsp;?</p>

---

{{< youtube-slide id="epeOGJcR2dE" ratio="4x3" >}}

---

<img class="photo plein" src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Fata_morgana_archipel_des_Glénan.jpg/1280px-Fata_morgana_archipel_des_Glénan.jpg" alt="Fata morgana dans l’archipel des Glénan">

---

<img class="photo plein" src="/lumiere/mirboyart.webp" alt="Mirage en mer, près du fort Boyard">

---

<img class="photo plein" src="/lumiere/mirildere.webp" alt="Mirage au-dessus de l'horizon, au coucher du soleil">

---

<img class="photo plein" src="/lumiere/mirildere2.webp" alt="Le même mirage, de plus près">

---

<h3>Le mirage en mer</h3>

<div class="sw" data-w="mirage" data-t="froid"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="dispersion" hidden></i>
<span class="num">09</span>
<h2>Dispersion</h2>
<p>Le retour du prisme</p>
</div>

---

<p>On peut maintenant expliquer pourquoi le passage dans un prisme permet la <span class="imp">dispersion</span> de la lumière&nbsp;:</p>

<p class="fragment fade-up"><span class="formule">l'indice optique $n$ dépend de la longueur d'onde $\lambda$</span></p>

---

<p class="ask">Quelle en est la conséquence&nbsp;?</p>

---

<div class="carte def">
<span class="ct">Conséquence</span>
<p>L'angle de réfraction dépend de <span class="fragment imp">$n$</span>,</p>
<p>et <span class="fragment imp">$n$</span> dépend de <span class="fragment imp">$\lambda$</span>&nbsp;:</p>
<p>l'angle dépend donc de <span class="ns"><span class="fragment imp">$\lambda$</span>,</span> c'est-à-dire de la <span class="fragment imp">couleur</span>.</p>
</div>

---

<p>La double réfraction dans le prisme entraîne des angles suffisamment différents entre les couleurs pour que le spectre apparaisse.</p>

---

<video class="film" style="width:820px;aspect-ratio:1284/918" data-src="/prisme.mp4" data-autoplay loop muted playsinline controls></video>

---

<p>Et on a la même chose dans une goutte d'eau, avec une <span class="imp">réflexion interne</span> en plus.</p>

---

<video class="film" style="width:660px;aspect-ratio:860/798" data-src="/refrgoutte.mp4" data-autoplay loop muted playsinline controls></video>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="simulations" hidden></i>
<span class="num">10</span>
<h2>Simulations</h2>
<p>À manipuler</p>
</div>

---

{{< runpython lang="vpython" mode="output" width="800"  height="600" file="snell.py" >}}
{{< /runpython >}}

---

<p><a href="https://www.geogebra.org/m/wt6cpdwz" target="_blank" rel="noopener">Lien vers une appliquette GeoGebra</a></p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<span class="num">★</span>
<h2>Bilan</h2>
<p>Voter aux doigts</p>
</div>

---

{{< qcm
    q=`Le faisceau d'un laser devient visible dans la brume, car les gouttelettes&nbsp;:`
    a1=`émettent de la lumière`
    a2=`diffusent la lumière vers l'œil`
    a3=`ralentissent la lumière`
    a4=`dévient tout le faisceau`
    bonne="2"
    expl=`Chaque gouttelette éclairée renvoie la lumière dans toutes les directions, donc un peu vers l'œil.` >}}

---

{{< qcm
    q=`La lumière va à $\pu{2,0E8 m*s-1}$ dans un milieu transparent. L'indice optique de ce milieu vaut&nbsp;:`
    a1=`$0{,}67$`
    a2=`$1{,}0$`
    a3=`$1{,}5$`
    a4=`$6{,}0$`
    bonne="3"
    expl=`$n = \dfrac{c}{c_{\text{milieu}}} = \dfrac{\pu{3,0E8}}{\pu{2,0E8}} = 1{,}5$. Un indice inférieur à 1 est impossible.` >}}

---

{{< qcm
    q=`Un rayon fait un angle de 30° avec la <b>surface</b> de l'eau. L'angle incident vaut&nbsp;:`
    a1=`30°`
    a2=`60°`
    a3=`90°`
    bonne="2"
    expl=`L'angle incident se mesure par rapport à la normale&nbsp;: 90° − 30° = 60°.` >}}

---

{{< qcm
    q=`En passant de l'air à l'eau, le rayon réfracté&nbsp;:`
    a1=`se rapproche de la normale`
    a2=`s'éloigne de la normale`
    a3=`n'est jamais dévié`
    bonne="1"
    expl=`L'eau a un indice plus grand que l'air&nbsp;: l'angle réfracté est plus petit que l'angle incident.` >}}

---

{{< qcm
    q=`La réflexion totale interne est possible quand la lumière va&nbsp;:`
    a1=`de l'air vers le verre`
    a2=`de l'eau vers l'air`
    a3=`dans les deux cas`
    bonne="2"
    expl=`Il faut aller vers un milieu d'indice plus petit&nbsp;: $n_2 < n_1$.` >}}

---

{{< qcm
    q=`Dans le spectre du Soleil, une raie noire remplace la raie jaune du sodium. Donc&nbsp;:`
    a1=`le Soleil est jaune`
    a2=`le Soleil n'est fait que de sodium`
    a3=`le Soleil contient du sodium`
    a4=`le Soleil est sans sodium`
    bonne="3"
    expl=`Le sodium de l'atmosphère du Soleil absorbe la radiation qu'il sait émettre.` >}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/lumiere/">Retour au site</a>

{{< lumiere-scripts >}}
