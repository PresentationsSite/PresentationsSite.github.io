+++
title = "Électricité"
outputs = ["Reveal"]
deck_css = "css/elec.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Électricité » (2nde), modernisée sur le modèle de « Son », « Maths » et « Atome ».
  Style    : static/css/elec.css (feuille propre : fond de circuit imprimé, ambiance par partie, cartes, votes, widgets)
  Scripts  : static/js/son/core.js (votes aux doigts, boîte à outils, ambiance par partie)
             static/js/elec/widgets.js (widgets) ; chargés par le shortcode elec-scripts
  Widgets  : <div class="sw" data-w="heroelec|serie|derivation|calibre|ohm"></div>
  Votes    : shortcode qcm (touches 1-4 ou clic = un vote ; → = correction)
  Couleurs : <span class="ci">intensité</span> · <span class="cu">tension</span> · <span class="cr">résistance</span>
-->

<div class="hero">
<div class="sw" data-w="heroelec"></div>
<h1>Électricité</h1>
<p class="sub">Intensité, tension, résistance et caractéristiques</p>
<p class="topics">intensité · tension · résistance · lois des nœuds et des mailles · loi d'Ohm · point de fonctionnement</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="intensite" hidden></i>
<span class="num">01</span>
<h2>L'intensité <i>I</i></h2>
<p>Le débit des charges électriques</p>
</div>

---

<p><span class="grand"><i>I</i> intensité</span></p>

<table class="fiche">
<tr><td>Définition</td><td>débit de charges électriques</td></tr>
<tr><td>Unité</td><td><span class="fragment val">ampère (A)</span></td></tr>
<tr><td>Appareil de mesure</td><td><span class="fragment val">ampèremètre</span></td></tr>
<tr><td>Branchement</td><td><span class="fragment val">en série</span></td></tr>
</table>

---

{{< qcm
    q=`Circuit en série : on mesure l'intensité $I_1$ avant une lampe<br>et $I_2$ après la lampe. Que peut-on dire&nbsp;?`
    a1=`$I_1 > I_2$`
    a2=`$I_1 = I_2$`
    a3=`$I_1 < I_2$`
    a4=`ça dépend de la lampe`
    bonne="2"
    expl=`Le courant n'est pas « consommé » : en série, l'intensité est la même partout.` >}}

---

<h3>En série, le courant n'est pas consommé</h3>

<div class="sw" data-w="serie"></div>

{{%note%}}
Les trois ampèremètres affichent toujours la même valeur, quelles que soient les résistances. Les points représentent les charges : leur vitesse est proportionnelle à l'intensité. On peut aussi y lire la loi des mailles (U₁ + U₂ = E), reprise dans la partie 02.
{{%/note%}}

---

{{< slide background-image="/commentmesi.png" background-size="contain" background-transition="concave" >}}

<br><br><br><br><br>
<p class="sur-image">Comment effectuer les branchements<br>pour mesurer $I$ ?</p>

---

{{< slide background-image="/commentmesi.png" background-size="contain" >}}

<br><br><br><br><br>
<p class="sur-image">Il faut « casser » le circuit ! Retirer un fil<br>et mettre l'ampèremètre à la place<br>(l'ampèremètre doit être <b>traversé</b> par le courant).</p>

---

{{< slide background-image="/commentmesi2.png" background-size="contain" >}}

<br><br><br><br><br>
<p class="sur-image">Il faut « casser » le circuit ! Retirer un fil<br>et mettre l'ampèremètre à la place<br>(l'ampèremètre doit être <b>traversé</b> par le courant).</p>

---

<a href="https://www.edumedia.com/fr/media/94-quiz-multimetre?auth=db28a827883c07c3dcb80248bcdad8dc/27824"><span class="grand">Quiz multimètre ↗</span></a>

---

<div class="carte alerte">
<span class="ct">Attention aux bornes de l'ampèremètre</span>
<p>Pour la borne A, il y a souvent deux choix possibles. Il faut <b>toujours commencer par celle protégée par un gros fusible</b> (10 ou 20 A) et régler le calibre en conséquence.</p>
<p class="fragment fade-up">Si la valeur lue est inférieure au calibre qui précède, on peut passer sur la borne moins protégée et descendre le calibre.</p>
</div>

---

<div class="glass">
<p>Exemple : on lit <b>0,25 A</b> sur le calibre 10 A.<br>Le calibre qui précède indique « 200m ».<br><span class="ask">Peut-on changer de borne de branchement ?</span></p>
<p class="fragment fade-up">$\pu{0,25 A} = \pu{250 mA}$ et $\pu{250 mA} > \pu{200 mA}$ :<br><span class="corr">donc non !</span></p>
</div>

---

<div class="carte savoir">
<span class="ct">Quel que soit l'appareil de mesure</span>
<p>On commence toujours par le plus <span class="fragment imp">gros</span> calibre.</p>
<p class="fragment fade-up">Puis on descend progressivement, tant que la valeur lue est inférieure au calibre qui précède.</p>
<p class="fragment fade-up">Si un <b>1</b> s'affiche seul à gauche de l'écran, on est <b>hors calibre</b>. C'est mal 💀</p>
</div>

---

<h3>Choisir le bon calibre</h3>

<div class="sw" data-w="calibre"></div>

{{%note%}}
Choisir une intensité « réelle » (ou 🎲 pour une valeur cachée), puis cliquer sur les calibres en partant du plus grand. L'écran affiche la lecture, ou un « 1 » seul à gauche quand on est hors calibre ; le message dit si l'on peut descendre d'un calibre.
{{%/note%}}

---

{{< slide background-image="/intensriviere.png" background-size="contain" background-transition="concave" >}}

<p class="sur-image">Analogie ? &nbsp;<span class="fragment ci">Le débit d'une rivière !</span></p>

<br><br><br><br><br><br><br>

---

<p><span class="imp">Loi des nœuds</span></p>
<p class="mut">(aussi appelée au collège « loi d'additivité des intensités »)</p>

<img src="/loidesnoeuds1.png" style="box-shadow:none;background:none;width:38%;">
<br>
<img class="fragment fade-up" src="/loidesnoeuds2.png" style="box-shadow:none;background:none;width:24%;">

---

<h3>Loi des nœuds : le courant se partage</h3>

<div class="sw" data-w="derivation"></div>

{{%note%}}
Faire varier R₁ et R₂ : le courant se partage davantage dans la branche la moins résistante, mais la somme I₁ + I₂ est toujours égale au courant principal I. Les tensions aux bornes des deux branches restent égales à E (partie 02).
{{%/note%}}

---

{{< geogebra-slide id="kp2qtnqx" width="919" height="680" maxheight="640" rounded="true" shadow="true" >}}

---

[Applet GeoGebra loi des nœuds](https://www.geogebra.org/m/kp2qtnqx)

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="tension" hidden></i>
<span class="num">02</span>
<h2>La tension <i>U</i></h2>
<p>Une différence de potentiel</p>
</div>

---

<p><span class="grand"><i>U</i> tension</span></p>

<table class="fiche">
<tr><td>Définition</td><td>différence de potentiel électrique<br>entre deux points du circuit</td></tr>
<tr><td>Unité</td><td><span class="fragment val">volt (V)</span></td></tr>
<tr><td>Appareil de mesure</td><td><span class="fragment val">voltmètre</span></td></tr>
<tr><td>Branchement</td><td><span class="fragment val">en dérivation</span></td></tr>
</table>

---

<div class="carte alerte">
<span class="ct">Mesurer la tension d'un générateur</span>
<p>Toujours s'assurer d'être bien branché sur la <b>borne V</b> du voltmètre.</p>
<p class="fragment fade-up">Si l'on se branche sur la borne A, on court-circuite le générateur 💀.</p>
</div>

---

{{< slide background-image="/tensionriviere.png" background-size="contain" background-transition="concave" >}}

<p class="sur-image">Analogie ? &nbsp;<span class="fragment cu">Le dénivelé d'une rivière !</span></p>

<br><br><br><br><br><br><br>

---

{{< slide background-image="/mesureu.png" background-size="contain" background-transition="concave" >}}

<p class="sur-image">On peut représenter une tension par une flèche.</p>

<p class="fragment fade-up sur-image">Par convention, la flèche pointe<br>vers la borne V du voltmètre.</p>

<br><br><br><br><br>

---

<p><span class="imp">Loi des mailles</span></p>
<p class="mut">(aussi appelée au collège « loi d'additivité des tensions »)</p>

<div class="r-stack">
<img src="/loidesmailles1.png" style="box-shadow:none;background:none;width:52%;max-height:none;">
<img src="/loidesmailles2-formule.png" class="fragment fade-in" style="box-shadow:none;background:none;width:52%;transition-duration:0.8s;transition-timing-function:ease-in-out;max-height:none;">
</div>

---

<div style="position:relative;margin-left:auto;margin-right:auto;width:230px;max-width:100%;margin-bottom:-.9em;margin-top:0;">
<img src="/tensder.png" style="box-shadow:none;background:none;">
</div>

{{< qcm
    q=`Que peut-on dire des tensions $U_1$ et $U_2$&nbsp;?`
    a1=`$U_2 = 3\times U_1$`
    a2=`$U_2 = U_1/3$`
    a3=`$U_1+U_2=0$`
    a4=`$U_2 = U_1$`
    bonne="4"
    expl=`La tension est identique aux bornes de deux branches en dérivation (même dénivelé).` >}}

---

<h3>Loi des mailles : les tensions s'ajoutent</h3>

<div class="sw" data-w="serie"></div>

{{%note%}}
En série, la tension du générateur se partage entre R₁ et R₂ (proportionnellement à leurs résistances) : U₁ + U₂ = E à tout moment.
{{%/note%}}

---

{{< geogebra-slide id="w7snw4aw" width="1050" height="809" maxheight="640" rounded="true" shadow="true" >}}

---

[Applet GeoGebra loi des mailles](https://www.geogebra.org/m/w7snw4aw)

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="resistance" hidden></i>
<span class="num">03</span>
<h2>La résistance <i>R</i></h2>
<p>Elle relie la tension et l'intensité</p>
</div>

---

<p><span class="grand"><i>R</i> résistance</span></p>

<table class="fiche">
<tr><td>Définition</td><td><span class="fragment">rapport de la tension et de l'intensité</span> <span class="fragment val">$\displaystyle R=\frac{U}{I}$</span></td></tr>
<tr><td>Unité</td><td><span class="fragment val">ohm (Ω)</span></td></tr>
<tr><td>Appareil de mesure</td><td><span class="fragment val">ohmmètre</span></td></tr>
</table>

---

<div class="carte alerte">
<span class="ct">Branchement de l'ohmmètre</span>
<p>Pour mesurer la résistance d'un dipôle, il faut <b>sortir le dipôle du circuit</b> et brancher l'ohmmètre à ses bornes.</p>
</div>

---

<span class="ask">Peut-on avoir une tension sans intensité ?</span>

<p class="fragment fade-up corr">OUI</p>

<p class="fragment fade-up">Où ?</p>

<p class="fragment fade-up corr">Aux bornes d'une pile non branchée,<br>d'un interrupteur ouvert relié à un générateur, etc.</p>

---

<span class="ask">Peut-on avoir une intensité sans tension ?</span>

<p class="fragment fade-up corr">OUI</p>

<p class="fragment fade-up">Où ?</p>

<p class="fragment fade-up corr">Aux bornes d'un fil, d'un interrupteur fermé, d'un très bon conducteur, etc.<br>Il faut juste que la résistance du dipôle soit nulle ou quasi nulle.</p>

{{%note%}}
La résistance n'est strictement nulle qu'aux bornes d'un fil idéal = parfaitement conducteur, ce qui n'est jamais le cas sauf si supraconducteur.
{{%/note%}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="exos" hidden></i>
<span class="num">04</span>
<h2>Exercices</h2>
<p>Appliquer les lois</p>
</div>

---

{{< slide background-image="/exoelec1.png" background-size="contain" background-transition="concave" >}}

---

{{< slide background-image="/exoelec2.png" background-size="contain" background-transition="concave" >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="carac" hidden></i>
<span class="num">05</span>
<h2>Caractéristique<br>d'un dipôle</h2>
<p>La relation entre <i>U</i> et <i>I</i></p>
</div>

---

<div class="rcard b">
<p>La <b>caractéristique</b> d'un dipôle électrique est la relation existant entre l'<span class="ci">intensité <i>I</i></span> du courant traversant le dipôle et la <span class="cu">tension <i>U</i></span> à ses bornes.</p>
</div>

---

Elle est généralement fournie sous la forme<br>d'un graphique représentant :

<ul>
<li class="fragment fade-up">soit la <span class="cu">tension</span> en fonction de l'<span class="ci">intensité</span> : $U = f(I)$ ;</li>
<li class="fragment fade-up">soit l'<span class="ci">intensité</span> en fonction de la <span class="cu">tension</span> : $I = g(U)$.</li>
</ul>

---

Deux montages possibles<br>pour tracer une caractéristique :

<ul>
<li class="fragment fade-up">soit avec un <b>générateur variable</b> ;</li>
<li class="fragment fade-up">soit avec une <b>résistance variable</b> (rhéostat) en série avec le dipôle.</li>
</ul>

---

{{< slide background-image="/montagecaracteristique.png" background-size="contain" background-transition="concave" >}}

---

Fonctionnement d'un rhéostat :

{{< youtube-slide id="MzIkKmHrtDc" ratio="16x9" >}}

---

{{< slide background-image="/exemplescarcteristiques.png" background-size="contain" background-transition="concave" >}}

---

<div class="glass">
<p>La caractéristique d'un <span class="imp">dipôle ohmique</span> a la particularité de pouvoir être modélisée par une <span class="imp">fonction linéaire</span>.</p>
<p class="fragment fade-up">La tension $U_R$ aux bornes d'un dipôle ohmique est donc <span class="imp">proportionnelle</span> à l'intensité $I_R$ qui le traverse.</p>
</div>

---

<h3>Tracez la caractéristique</h3>

<div class="sw" data-w="ohm"></div>

{{%note%}}
Le dipôle a une résistance cachée (🎲 pour en changer). Régler le générateur, « Mesurer » plusieurs fois avec des tensions différentes, puis « Modéliser » : les points sont alignés avec l'origine et la pente de la droite donne R. Les mesures ont une petite incertitude, comme en vrai.
{{%/note%}}

---

C'est la <span class="imp">loi d'Ohm</span> :

<div class="rcard r" style="font-size:1.4em">$U_R = R\times I_R$</div>

<p class="fragment fade-up">$R$ est la <span class="cr">résistance</span> (constante) du dipôle.</p>

<p class="fragment fade-up">Unité : <span class="cr">l'ohm (Ω)</span></p>

---

{{< qcm
    q=`Un dipôle ohmique de résistance $R = 100~\Omega$ est traversé<br>par un courant $I = \pu{20 mA}$. Que vaut la tension $U$ à ses bornes&nbsp;?`
    a1=`$\pu{2000 V}$`
    a2=`$\pu{5 V}$`
    a3=`$\pu{2 V}$`
    a4=`$\pu{0,2 V}$`
    bonne="3"
    expl=`$U = R\times I = 100\times 0{,}020 = \pu{2,0 V}$. Attention à convertir les mA en A !` >}}

---

<div class="carte savoir">
<span class="ct">Remarque</span>
<p>Un dipôle peut se comporter comme un dipôle ohmique sur une plage restreinte d'intensité, puis s'en éloigner lorsque l'intensité sort de cette plage (sa résistance varie alors).</p>
<p class="fragment fade-up mut">cf. fin de l'activité 1</p>
</div>

---

<div class="glass">
<p>La <b>superposition</b> sur un même graphique de la caractéristique d'un générateur et de celle d'un récepteur permet de prévoir l'<span class="ci">intensité</span> du courant délivré par le générateur et la <span class="cu">tension</span> aux bornes du récepteur.</p>
<p class="fragment fade-up">Ce sont les coordonnées du point d'intersection des deux courbes, appelé <span class="imp">point de fonctionnement du circuit</span>.</p>
</div>

---

{{< slide background-image="/ptfctnmt.png" background-size="contain" background-transition="concave" >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<span class="num">★</span>
<h2>Bilan</h2>
<p>4 questions pour vérifier ce que l'on a retenu</p>
</div>

---

{{< qcm
    q=`Pour mesurer une intensité, l'ampèremètre se branche&nbsp;:`
    a1=`en série`
    a2=`en dérivation`
    a3=`hors du circuit`
    a4=`aux bornes du générateur`
    bonne="1"
    expl=`L'ampèremètre doit être traversé par le courant : on « casse » le circuit pour l'insérer, en série.` >}}

---

{{< qcm
    q=`Dans le circuit principal circule $I = \pu{0,30 A}$. Une branche dérivée<br>est parcourue par $I_1 = \pu{0,12 A}$. Que vaut $I_2$ dans l'autre branche&nbsp;?`
    a1=`$\pu{0,42 A}$`
    a2=`$\pu{0,12 A}$`
    a3=`$\pu{0,18 A}$`
    a4=`$\pu{0,30 A}$`
    bonne="3"
    expl=`Loi des nœuds : $I = I_1 + I_2$, donc $I_2 = 0{,}30 - 0{,}12 = \pu{0,18 A}$.` >}}

---

{{< qcm
    q=`Un générateur de $\pu{6,0 V}$ alimente une lampe et un moteur en série.<br>La lampe a $\pu{2,5 V}$ à ses bornes. Et le moteur&nbsp;?`
    a1=`$\pu{2,5 V}$`
    a2=`$\pu{3,5 V}$`
    a3=`$\pu{6,0 V}$`
    a4=`$\pu{8,5 V}$`
    bonne="2"
    expl=`Loi des mailles : $6{,}0 = 2{,}5 + U_M$, donc $U_M = \pu{3,5 V}$.` >}}

---

{{< qcm
    q=`On mesure $U = \pu{4,5 V}$ et $I = \pu{30 mA}$ pour un dipôle ohmique.<br>Sa résistance vaut&nbsp;:`
    a1=`$\pu{0,15}\ \Omega$`
    a2=`$\pu{135}\ \Omega$`
    a3=`$\pu{150}\ \Omega$`
    a4=`$\pu{6,7}\ \Omega$`
    bonne="3"
    expl=`$R = \dfrac{U}{I} = \dfrac{4{,}5}{0{,}030} = 150~\Omega$ (intensité convertie en ampères).` >}}

{{% /section %}}

---

<a href="https://coursphychi.github.io/2nde/elec/">Retour au site</a>

{{< elec-scripts >}}
