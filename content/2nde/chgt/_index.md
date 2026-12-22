+++
title = "Changement d'état"
outputs = ["Reveal"]
deck_css = "css/chgt.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Les changements d'état » (2nde), modernisée sur le modèle de « La mole », « Mouvement » et « Solutions ».
  Style    : static/css/chgt.css (feuille propre : fond givré, ambiance par partie, cartes, votes, widgets)
  Scripts  : static/js/son/core.js (votes aux doigts, boîte à outils, ambiance par partie)
             static/js/chgt/widgets.js (widgets, dont plusieurs viennent de la page de cours 2nde/cours/chgt_etat)
             chargés par le shortcode chgt-scripts
  Widgets  : <div class="sw" data-w="heroetats|triangle|etat|sucre|chauffe|evapo|chaudiere|echelle|energie"></div>
             triangle et echelle avancent avec les fragments .cpt de la diapo
             triangle : data-m="micro" pour la version avec les molécules · etat : data-e="s|l|g" · sucre : data-m="fusion|dissolution"
  Images   : static/chgt/ (images d'origine allégées)
  Votes    : shortcode qcm (touches 1-4 ou clic = un vote ; → = correction)
  Couleurs : <span class="endo">endothermique</span> · <span class="exo">exothermique</span> · états : sol, liq, gaz
  Réponses : <span class="fragment"><span class="arr">→</span> <span class="corr">…</span></span> (toujours en vert)
-->

<div class="hero">
<div class="sw" data-w="heroetats"></div>
<h1>Les changements d'état</h1>
<p class="sub">Une transformation physique</p>
<p class="topics">fusion · vaporisation · sublimation · transferts thermiques · énergie massique</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="etats" hidden></i>
<span class="num">01</span>
<h2>Trois états, six changements</h2>
<p>Nommer et écrire un changement d'état</p>
</div>

---

<h3>Comment les appelle-t-on&nbsp;?</h3>

<div class="sw" data-w="triangle"></div>

<span class="fragment etape cpt"></span><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

---

{{< youtube-slide id="YH2Lfc1KLQE" ratio="16x9" >}}

---

{{< youtube-slide id="jX9pskbKSw0" ratio="16x9" >}}

---

<img class="photo" style="max-height:420px" src="/chgt/condiode.webp" alt="Aiguilles de diiode solide, formées sous une paroi froide au contact de vapeurs violettes">

<p class="ask">Quel changement d'état a formé ces cristaux de diiode&nbsp;?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">la condensation&nbsp;: $\ce{I2 (g) -> I2 (s)}$</span></span></p>

---

{{< youtube-slide id="oaDkph9yQBs" ratio="16x9" >}}

---

<h3>Équation d'un changement d'état</h3>

<div class="regle schema">
<span class="rb">espèce chimique <b>(état 1)</b> $\longrightarrow$ espèce chimique <b>(état 2)</b></span>
</div>

<p class="fragment fade-up">Avec comme états possibles&nbsp;:</p>

<ul>
<li class="fragment fade-up"><span class="sol">solide</span>&nbsp;: (s)</li>
<li class="fragment fade-up"><span class="liq">liquide</span>&nbsp;: ($\ell$)</li>
<li class="fragment fade-up"><span class="gaz">gazeux</span>&nbsp;: (g)</li>
</ul>

<p class="fragment fade-up petit" style="margin-top:1em"><u>Rq</u>&nbsp;: l'espèce chimique reste la même&nbsp;!</p>

---

<h3>Exemples</h3>

<p class="ask">Équation de la sublimation du $\ce{CO2}$</p>

<p class="fragment fade-up corr equation">$\ce{CO2 (s) -> CO2 (g)}$</p>

<p class="ask" style="margin-top:1.6em">Équation de la liquéfaction du méthane $\ce{CH4}$</p>

<p class="fragment fade-up corr equation">$\ce{CH4 (g) -> CH4 (\ell)}$</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="micro" hidden></i>
<span class="num">02</span>
<h2>Modélisation microscopique</h2>
<p>Ce que font les molécules</p>
</div>

---

<h3>Les trois états, vus de très près</h3>

<div class="sw" data-w="triangle" data-m="micro"></div>

---

<div class="cote etat">
<div class="sw" data-w="etat" data-e="s"></div>
<div>
<p>L'état <span class="sol">solide</span> est <span class="fragment corr">condensé</span> et <span class="fragment corr">ordonné</span>.</p>
<p class="fragment">Les entités ont des positions figées les unes par rapport aux autres (mais peuvent remuer autour de ces positions).</p>
<p class="fragment">L'énergie de liaison entre entités est <span class="fragment corr">grande</span>.</p>
</div>
</div>

---

<div class="cote etat">
<div class="sw" data-w="etat" data-e="l"></div>
<div>
<p>L'état <span class="liq">liquide</span> est <span class="fragment corr">condensé</span> et <span class="fragment corr">désordonné</span>.</p>
<p class="fragment">Les entités n'ont plus de positions figées.</p>
<p class="fragment">L'énergie de liaison entre entités est <span class="fragment corr">toujours grande, mais moins que pour l'état solide</span>.</p>
</div>
</div>

---

<div class="cote etat">
<div class="sw" data-w="etat" data-e="g"></div>
<div>
<p>L'état <span class="gaz">gazeux</span> est <span class="fragment corr">dispersé</span> et <span class="fragment corr">désordonné</span>.</p>
<p class="fragment">L'énergie de liaison entre entités est <span class="fragment corr">faible</span>.</p>
</div>
</div>

---

<img class="photo" style="max-height:440px" src="/chgt/sucrecafe.webp" alt="Un morceau de sucre trempé dans une tasse de café">

<p class="ask">Est-ce que le <a href="https://pubchem.ncbi.nlm.nih.gov/compound/5988">sucre</a> fond dans le café&nbsp;?</p>

{{% note %}}
Cliquer sur le lien (qui sert de source à wikipedia) et descendre.
Le melting point est à 185,5 °C. Conclusion ?
{{% /note %}}

---

<span class="danger">⚠&#xFE0E;</span>

<div class="carte piege">
<p>Ne pas confondre <b>fusion</b> et <b>dissolution</b>.</p>
</div>

---

<h3>Fusion</h3>

<div class="sw" data-w="sucre" data-m="fusion"></div>

<p class="fragment fade-up corr" style="font-size:.85em">$\ce{C12H22O11 (s) -> C12H22O11 (\ell)}$</p>

---

<h3>Dissolution</h3>

<div class="sw" data-w="sucre" data-m="dissolution"></div>

<p class="fragment fade-up corr" style="font-size:.85em">$\ce{C12H22O11 (s) -> C12H22O11 (aq)}$</p>

---

<div class="cote img-g">
<video class="film" style="height:600px;aspect-ratio:720/1280" data-src="/chgtetat.mp4" data-autoplay loop muted playsinline controls></video>
<div>
<p class="ask">Quel changement d'état montre cette simulation&nbsp;?</p>
<p><span class="fragment"><span class="arr">→</span> <span class="corr">la solidification de l'eau</span></span></p>
<p class="fragment petit">À gauche, l'eau <span class="liq">liquide</span>, désordonnée&nbsp;; à droite, la <span class="sol">glace</span>, ordonnée, qui gagne peu à peu du terrain.</p>
</div>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="thermique" hidden></i>
<span class="num">03</span>
<h2>Transferts thermiques</h2>
<p>lors d'un changement d'état</p>
</div>

---

<div class="carte methode">
<span class="ct">Expérience</span>
<p>On chauffe 1,0 kg d'eau glacée sortie du congélateur dans un micro-onde délivrant une puissance $P=\pu{800 W}$ à l'eau.</p>
<p>On mesure le temps $t$ et la température de l'eau $T$ pendant le chauffage.</p>
</div>

<p class="ask fragment fade-up" style="margin-top:1em">À quoi va ressembler la courbe $T=f(t)$&nbsp;?</p>

---

{{< qcm
    q=`Pendant que la glace fond, comment évolue la température de l'eau&nbsp;?`
    a1=`Elle augmente régulièrement`
    a2=`Elle reste à 0&nbsp;°C`
    a3=`Elle diminue`
    a4=`Elle augmente puis diminue`
    bonne="2"
    expl=`Vérifions avec l'expérience…` >}}

---

<div class="sw" data-w="chauffe"></div>

---

<div class="carte savoir">
<p>Pendant les changements d'état, l'énergie apportée n'augmente pas la température.</p>
<p class="fragment fade-up"><span class="arr">⇒</span> <span class="imp">Il faut de l'énergie pour changer d'état</span><br>(vers un état moins condensé).</p>
</div>

---

<p class="ask">Pourquoi a-t-on généralement froid en sortant de la mer ou de la douche&nbsp;?</p>

<p class="fragment fade-up corr">Le passage de l'eau de l'état liquide à l'état gazeux nécessite de l'énergie que l'eau prend à son environnement (ce qui le refroidit).</p>

<p class="fragment fade-up">On dit que ce changement d'état est <span class="endo">endothermique</span>.</p>

---

<h3>L'eau qui s'évapore refroidit la peau</h3>

<div class="sw" data-w="evapo"></div>

---

{{< youtube-slide id="YtsBFn2tv1o" ratio="16x9" >}}

{{% note %}}
De la même façon, on peut refroidir une boisson en la mettant dans un linge mouillé, le tout laissé au soleil (pour que ça s'évapore).
{{% /note %}}

---

<h3 class="ns">Changements d'état <span class="endo" style="-webkit-text-fill-color:#94b1ff">endothermiques</span></h3>

<p class="petit">Ils nécessitent de l'énergie pour se faire, refroidissant ainsi l'environnement<br>en récupérant son énergie thermique&nbsp;:</p>

<ul class="endo-l">
<li class="fragment fade-up">vaporisation</li>
<li class="fragment fade-up">fusion</li>
<li class="fragment fade-up">sublimation</li>
</ul>

---

<p class="ask">Qu'ont en commun les 3&nbsp;changements d'état endothermiques&nbsp;?</p>

<p class="fragment fade-up">Une explication microscopique&nbsp;?</p>

<p class="fragment fade-up corr">Ils correspondent au passage vers un état moins lié (où les énergies de liaison entre entités sont moins grandes).</p>

<p class="fragment fade-up corr">Or il faut de l'énergie pour libérer les entités de leurs chaînes.</p>

---

{{< qcm
    q=`À l'inverse, que se passe-t-il (en termes d'énergie) lors d'une liquéfaction ou d'une solidification&nbsp;?`
    a1=`De l'énergie thermique est absorbée`
    a2=`De l'énergie thermique est libérée`
    a3=`Aucune énergie n'est échangée`
    bonne="2"
    expl=`De l'énergie thermique est libérée&nbsp;! Cette fois&#8209;ci, la transformation est <span class="exo">exothermique</span>.` >}}

---

<h3>La chaudière à condensation</h3>

<div class="sw" data-w="chaudiere"></div>

<p class="petit">Récupérer l'énergie libérée lors de la condensation de la vapeur d'eau permet d'améliorer le rendement.</p>

{{% note %}}
« Condensation » est employé ici au sens courant : en physique, le passage de l'état gazeux à l'état liquide est une liquéfaction.
{{% /note %}}

---

<div class="cote img-g">
<img class="photo libre" style="max-height:560px;max-width:430px" src="/chgt/bouillottes.webp" alt="Quatre bouillottes magiques de couleurs différentes, avec leur pastille métallique">
<div>
<p>Et cela explique aussi comment les bouillottes «&nbsp;magiques&nbsp;» chauffent.</p>
<p><span class="fragment"><span class="arr">→</span> <span class="corr">le liquide qu'elles contiennent se solidifie&nbsp;: de l'énergie est libérée</span></span></p>
</div>
</div>

{{% note %}}
Le liquide est de l'acétate de sodium surfondu : il est encore liquide à température ambiante alors que sa température de solidification est de 58 °C. Plier la pastille métallique déclenche la solidification.
Pour « recharger » la bouillotte, on la plonge dans l'eau bouillante, ce qui fait fondre l'acétate de sodium.
{{% /note %}}

---

<video class="film" style="width:960px;aspect-ratio:16/9" data-src="/chgt/bouillotte.mp4" data-autoplay loop muted playsinline controls></video>
<p class="credit">Vidéo : <a href="https://commons.wikimedia.org/wiki/File:Heating_pad_in_action.ogv">Amada44, Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/3.0/deed.fr">CC BY 3.0</a>, convertie en MP4</p>

---

<h3 class="ns">Changements d'état <span class="exo" style="-webkit-text-fill-color:#ff8576">exothermiques</span></h3>

<p class="petit">Ils fournissent de l'énergie, réchauffant ainsi l'environnement<br>en lui cédant de l'énergie thermique&nbsp;:</p>

<ul class="exo-l">
<li class="fragment fade-up">liquéfaction</li>
<li class="fragment fade-up">solidification</li>
<li class="fragment fade-up">condensation</li>
</ul>

---

<h3>En résumé</h3>

<div class="sw" data-w="echelle"></div>

<span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="massique" hidden></i>
<span class="num">04</span>
<h2>Énergie massique<br>de changement d'état</h2>
<p>Calculer l'énergie échangée</p>
</div>

---

<div class="carte savoir">
<span class="ct">Définition</span>
<p>L'<span class="imp">énergie massique de changement d'état $L$</span> d'une espèce chimique est l'énergie <span class="endo">absorbée</span> (si elle est positive) ou <span class="exo">cédée</span> (si négative) lorsque 1&nbsp;kg de cette espèce chimique change d'état.</p>
</div>

<p class="fragment fade-up" style="margin-top:1em">unité&nbsp;: <span class="fragment corr">$\pu{J*kg-1}$</span></p>

---

<p><span class="formule">$L_{\text{état 1}\rightarrow\text{état 2}} = -L_{\text{état 2}\rightarrow\text{état 1}}$</span></p>

<p class="fragment fade-up" style="margin-top:1.2em">Exemple, pour une espèce chimique donnée&nbsp;:</p>

<p class="fragment fade-up">$L_{\text{vaporisation}} = -L_{\text{liquéfaction}}$</p>

---

<h3>Pour l'eau</h3>

<ul>
<li>$L_{\text{fus}} = \pu{334 kJ*kg-1}$</li>
<li>$L_{\text{vap}} = \pu{2265 kJ*kg-1}$</li>
</ul>

<p class="ask fragment fade-up" style="margin-top:1.2em">Que vaut $L_{\text{sol}}$&nbsp;?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">$\pu{-334 kJ*kg-1}$</span></span></p>

---

<p>Un échantillon de masse $m$ d'une espèce chimique change d'état. L'énergie massique du changement d'état vaut $L$.</p>

<p class="ask fragment fade-up">Que vaut l'énergie thermique $Q$ échangée&nbsp;?</p>

<p class="fragment fade-up" style="margin-top:1em"><span class="formule">$Q = m\times L$</span></p>

<p class="legende fragment fade-up"><span>$Q$ en J</span><span>$m$ en kg</span><span>$L$ en $\pu{J*kg-1}$</span></p>

---

<h3>Combien d'énergie&nbsp;?</h3>

<div class="sw" data-w="energie"></div>

---

<div class="carte methode">
<span class="ct">Exemple</span>
<p>Que vaut l'énergie thermique échangée $Q$ lorsque 500 g de fer fondu se solidifient à 1538 °C&nbsp;?</p>
<p>Donnée&nbsp;: $L_{\text{fus}} = \pu{247 kJ*kg-1}$</p>
</div>

<div class="correction" style="margin-top:.8em">
<div class="calc">
<span class="g fragment">$Q$</span>
<span class="fragment">${}= m\times L_{\text{sol}}$</span>
<span class="fragment">${}= m\times(-L_{\text{fus}})$</span>
<span class="fragment">${}= - 0{,}500\times 247$</span>
<span class="fragment">${}\approx \pu{-124 kJ}$</span>
</div>
</div>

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
    q=`De la buée se forme sur une vitre froide. C'est une&nbsp;:`
    a1=`vaporisation`
    a2=`condensation`
    a3=`liquéfaction`
    a4=`solidification`
    bonne="3"
    expl=`La vapeur d'eau de l'air devient liquide. Dans la vie courante, on dit « condensation »&nbsp;; en physique, ce mot désigne le passage de gaz à solide.` >}}

---

{{< qcm
    q=`Quelle équation modélise la solidification de l'eau&nbsp;?`
    a1=`<span class="eq-s">$\ce{H2O (s) -> H2O (\ell)}$</span>`
    a2=`<span class="eq-s">$\ce{H2O (\ell) -> H2O (s)}$</span>`
    a3=`<span class="eq-s">$\ce{H2O (g) -> H2O (s)}$</span>`
    a4=`<span class="eq-s">$\ce{H2O (\ell) -> H2 (g)}$</span>`
    bonne="2"
    expl=`De l'état liquide à l'état solide, et l'espèce chimique reste la même.` >}}

---

{{< qcm
    q=`Dans quel état les entités sont-elles condensées, mais désordonnées&nbsp;?`
    a1=`solide`
    a2=`liquide`
    a3=`gazeux`
    bonne="2"
    expl=`Elles restent serrées, mais n'ont plus de positions figées.` >}}

---

{{< qcm
    q=`De l'eau bout dans une casserole. Si l'on chauffe plus fort, la température de l'eau&nbsp;:`
    a1=`augmente`
    a2=`reste la même`
    a3=`diminue`
    bonne="2"
    expl=`L'énergie supplémentaire vaporise l'eau plus vite, sans augmenter sa température.` >}}

---

{{< qcm
    q=`Quelle énergie thermique est échangée quand 2,0 kg d'eau se solidifient&nbsp;? ($L_{\text{fus}} = \pu{334 kJ*kg-1}$)`
    a1=`$\pu{668 kJ}$`
    a2=`$\pu{167 kJ}$`
    a3=`$\pu{-167 kJ}$`
    a4=`$\pu{-668 kJ}$`
    bonne="4"
    expl=`$Q = m \times L_{\text{sol}} = 2{,}0 \times (-334) = \pu{-668 kJ}$<br>La solidification est exothermique.` >}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/chgt_etat/">Retour au site</a>

{{< chgt-scripts >}}
