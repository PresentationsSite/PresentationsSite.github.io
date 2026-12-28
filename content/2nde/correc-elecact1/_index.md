+++
title = "Correction : caractéristique d'une thermistance"
outputs = ["Reveal"]
deck_css = "css/elec.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Correction de l'activité elecact1.pdf (site du cours), question par question
  Style : static/css/elec.css · Scripts : static/js/elec/widgets.js (symboles) puis static/js/elec/thermistance.js (widgets th-…)
  Couleurs : <span class="ci">intensité</span> · <span class="cu">tension</span> · <span class="cr">résistance</span>
  <span class="fragment etape et"></span> : étape d'une animation (un clic)
-->

<div class="hero">
<i data-part="intro" hidden></i>
<div class="sw" data-w="th-montage" data-v="titre"></div>
<h1 style="font-size:2em">Caractéristique<br>d'une thermistance</h1>
<p class="sub">Correction de l'activité</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="intensite" hidden></i>
<span class="num">01</span>
<h2>Les mesures</h2>
<p>Questions 1 à 3</p>
</div>

---

<h3><span class="th-q">Question 1</span>Que faut-il mesurer&nbsp;?</h3>

<table class="fiche">
<tr><td>Grandeur</td><td><span class="cu">tension <i>U</i></span></td><td><span class="ci">intensité <i>I</i></span></td></tr>
<tr><td>Appareil</td><td><span class="fragment" data-fragment-index="1">voltmètre</span></td><td><span class="fragment" data-fragment-index="1">ampèremètre</span></td></tr>
<tr><td>Branchement</td><td><span class="fragment" data-fragment-index="2">en dérivation</span></td><td><span class="fragment" data-fragment-index="2">en série</span></td></tr>
</table>

<p class="petit fragment fade-up">Les deux <b>en même temps</b>&nbsp;: un couple (<i>I</i>&nbsp;; <i>U</i>) donne un point du graphique.</p>

---

<div class="qd">
<div class="sw" data-w="th-montage" data-v="choix"></div>
<div>

{{< qcm
    q=`<span class="nb">Quel montage donne la caractéristique&nbsp;?</span>`
    a1=`le montage 1`
    a2=`le montage 2`
    bonne="2"
    expl=`L'ampèremètre est en série, le voltmètre en dérivation.` >}}

</div>
</div>

---

<h3><span class="th-q">Question 2</span>Que se passe-t-il sous tension&nbsp;?</h3>

<div class="sw" data-w="th-montage" data-v="essai"></div>

{{%note%}}
Générateur réglé sur 2,00 V. Montage 1 : le voltmètre en série a une résistance énorme (environ 10 MΩ) ; l'intensité est inférieure au microampère et l'ampèremètre affiche 0. Presque toute la tension est aux bornes du voltmètre, qui affiche donc celle du générateur.
{{%/note%}}

---

<h3>Chaque appareil à sa place</h3>

<div class="duo">
<div class="carte" style="--k:#ffc43a"><span class="ct">Voltmètre</span><p>Très <b>grande</b> résistance.</p><p class="fragment fade-up" data-fragment-index="1">En série, il <b>bloque</b> le courant.</p></div>
<div class="carte" style="--k:#5fd0ff"><span class="ct">Ampèremètre</span><p>Très <b>petite</b> résistance.</p><p class="fragment fade-up" data-fragment-index="2">En dérivation, il <b>court-circuite</b> la thermistance&nbsp;: le courant passe par lui, pas par elle.</p></div>
</div>

{{%note%}}
Le plus dangereux est l'ampèremètre branché directement aux bornes d'un générateur : l'intensité devient très grande et le fusible fond.
{{%/note%}}

---

<h3><span class="th-q">Question 3</span>Un réglage, deux lectures, un point</h3>

<div class="sw" data-w="th-mesures"></div>

{{%note%}}
Exemple de mesures. On règle la tension du générateur, on lit U et I, on place le point. La tension reste inférieure ou égale à 2,5 V : la raison apparaît à la question 11.
{{%/note%}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="carac" hidden></i>
<span class="num">02</span>
<h2>La caractéristique</h2>
<p>Questions 4 à 6</p>
</div>

---

<h3><span class="th-q">Question 4</span>Placer un point</h3>

<div class="th-2">
<div class="sw" data-w="th-point"></div>
<div>
<p>On trace <span class="cu"><i>U</i></span> en fonction de <span class="ci"><i>I</i></span>.</p>
<p>Exemple&nbsp;: <span class="nb"><span class="cu">1,5 V</span> et <span class="ci">0,99 mA</span>.</span></p>
<p class="fragment et"><span class="ci"><i>I</i> en abscisse</span>, en ampères&nbsp;:<br>$\pu{0,99 mA} = \pu{0,00099 A}$</p>
<p class="fragment et"><span class="cu"><i>U</i> en ordonnée</span>, en volts.</p>
<p class="fragment et">Et ainsi de suite pour chaque mesure.</p>
</div>
</div>

---

<h3><span class="th-q">Question 5</span>À quel dipôle cela ressemble-t-il&nbsp;?</h3>

<div class="sw" data-w="th-quatre"></div>

<p class="fragment et">Une <span class="corr">droite qui passe par l'origine</span>&nbsp;: la thermistance se comporte comme un <span class="corr">dipôle ohmique</span>.</p>

{{%note%}}
Les points ne sont pas parfaitement alignés : ce sont des mesures. On regarde s'ils se répartissent de part et d'autre d'une droite, sans tendance à s'en écarter toujours du même côté.
Attention, la caractéristique de la DEL donne I en fonction de U.
{{%/note%}}

---

<h3><span class="th-q">Question 6</span>Pourquoi «&nbsp;par l'origine&nbsp;»&nbsp;?</h3>

<div class="sw" data-w="th-prop"></div>

---

<div class="carte savoir">
<span class="ct">Réponse à la question 6</span>
<p>Les points sont alignés sur une droite <b>passant par l'origine</b>.</p>
<p class="fragment fade-up">Donc la tension <span class="cu"><i>U</i></span> est <b>proportionnelle</b> à l'intensité <span class="ci"><i>I</i></span>.</p>
</div>

<div class="carte piege fragment fade-up">
<span class="ct">Piège</span>
<p>«&nbsp;C'est une droite&nbsp;» ne suffit pas.</p>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="resistance" hidden></i>
<span class="num">03</span>
<h2>Le modèle</h2>
<p>Questions 7 à 10</p>
</div>

---

<h3><span class="th-q">Question 7</span>La droite la plus proche des points</h3>

<div class="sw" data-w="th-pente"></div>

{{%note%}}
Faire pivoter la droite autour de l'origine : les écarts verticaux (en orange) diminuent puis augmentent. L'ordinateur choisit la valeur de a pour laquelle la somme des carrés des écarts est la plus petite. Avec les mesures de l'exemple : a = 1 500.
{{%/note%}}

---

<h3>Que cachent <i>x</i> et <i>y</i>&nbsp;?</h3>

<div class="th-eq">
<i>y</i><span>=</span><span>1500</span><span>×</span><i>x</i>
<span class="fragment" data-fragment-index="1">↓</span><span></span><span class="fragment" data-fragment-index="2">↓</span><span></span><span class="fragment" data-fragment-index="1">↓</span>
<span class="cu fragment" data-fragment-index="1"><i>U</i></span><span class="fragment" data-fragment-index="1">=</span><span class="cr fragment" data-fragment-index="2"><i>a</i></span><span class="fragment" data-fragment-index="1">×</span><span class="ci fragment" data-fragment-index="1"><i>I</i></span>
</div>

<p class="petit fragment fade-up"><span class="cu"><i>U</i></span> est en ordonnée, <span class="ci"><i>I</i></span> en abscisse.</p>

---

{{< qcm
    q=`<span class="th-q">Question 8</span>Quelle est l'unité du coefficient directeur $a$&nbsp;?`
    a1=`le volt`
    a2=`l'ampère`
    a3=`l'ohm`
    a4=`il n'en a pas`
    bonne="3"
    expl=`$a = \dfrac{U}{I}$ s'exprime en volts par ampère&nbsp;: ce sont des ohms.` >}}

---

<div class="carte piege">
<span class="ct">Piège&nbsp;: les milliampères</span>
<p>Entre l'origine et le point (<span class="ci">1,00 mA</span>&nbsp;; <span class="cu">1,50 V</span>)&nbsp;:</p>
<p class="fragment fade-up">$a = \dfrac{\pu{1,50 V}}{\pu{1,00 mA}} = \pu{1,50}$ &nbsp;V/<b>mA</b>, et non 1,50&nbsp;Ω.</p>
<p class="fragment fade-up">$a = \dfrac{\pu{1,50 V}}{\pu{0,00100 A}} = 1500$ &nbsp;V/<b>A</b> <span class="corr">= 1500&nbsp;Ω</span></p>
</div>

---

<h3><span class="th-q">Question 9</span>Mesure à l'ohmmètre</h3>

<div class="sw" data-w="th-ohm"></div>

<p class="petit fragment fade-up">Calibre 2k&nbsp;: l'écran donne des <b>kilo-ohms</b>. <span class="nb"><span class="cr"><i>R</i></span> = 1,500 kΩ = <span class="corr">1500 Ω</span></span></p>
<p class="petit fragment fade-up">C'est le <b>coefficient directeur</b> de la droite.</p>

{{%note%}}
Un écart de quelques pour cent entre les deux valeurs est normal. La résistance d'une thermistance dépend de la température : ne pas la tenir entre les doigts pendant la mesure.
{{%/note%}}

---

<h3><span class="th-q">Question 10</span>La loi d'Ohm</h3>

<div class="rcard r" style="font-size:1.5em">$U = R \times I$</div>

<p class="fragment fade-up">La tension <span class="cu"><i>U</i></span> aux bornes d'un dipôle ohmique<br>est <b>proportionnelle</b> à l'intensité <span class="ci"><i>I</i></span> du courant qui le traverse.</p>

<p class="petit fragment fade-up"><span class="cu"><i>U</i></span> en volts, <span class="cr"><i>R</i></span> en ohms, <span class="ci"><i>I</i></span> en ampères</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="exos" hidden></i>
<span class="num">04</span>
<h2>Les limites du modèle</h2>
<p>Question 11</p>
</div>

---

<h3>Et pour des intensités plus grandes&nbsp;?</h3>

<div class="sw" data-w="th-complet"></div>

{{%note%}}
Points relevés sur le graphique de l'énoncé. En pointillés : la droite qui convient aux petites intensités. Sa pente (environ 1 700 V/A) n'est pas exactement celle des mesures de la question 7 : autre série de mesures, et la résistance dépend de la température.
{{%/note%}}

---

<h3>Pourquoi la courbe s'infléchit-elle&nbsp;?</h3>

<div class="th-chaine">
<div><span>L'<span class="ci">intensité</span> augmente</span></div>
<div class="fragment fade-up"><span>Le courant <b>échauffe</b> la thermistance</span></div>
<div class="fragment fade-up"><span>Sa <span class="cr">résistance</span> diminue</span></div>
<div class="fragment fade-up"><span>La <span class="cu">tension</span> augmente moins vite</span></div>
</div>

<p class="fragment fade-up" style="margin-top:1em">D'où la limite de <b>2,5 V</b> pendant les mesures.</p>

---

<div class="carte savoir">
<span class="ct">Réponse à la question 11</span>
<p><b>Non.</b> Pour les grandes intensités, <span class="cu"><i>U</i></span> n'est plus proportionnelle à <span class="ci"><i>I</i></span>.</p>
<p class="fragment fade-up">Pour cette thermistance, la loi d'Ohm n'est valable que pour les <b>petites intensités</b>.</p>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="tension" hidden></i>
<span class="num">05</span>
<h2>Association de deux dipôles</h2>
<p>Questions 12 et 13</p>
</div>

---

{{< qcm
    q=`<i>U</i> est en ordonnée. La caractéristique d'un générateur idéal est une droite…`
    a1=`horizontale`
    a2=`verticale`
    a3=`passant par l'origine`
    a4=`qui descend`
    bonne="1"
    expl=`Sa tension reste la même quelle que soit l'intensité.` >}}

---

<h3><span class="th-q">Question 12</span>Ajouter le générateur</h3>

<div class="sw" data-w="th-pf" data-v="droite"></div>

<span class="fragment etape et"></span>

---

<h3><span class="th-q">Question 13</span>Se mettre d'accord</h3>

<div class="sw" data-w="th-pf" data-v="recherche"></div>

{{%note%}}
Les deux dipôles sont reliés par les mêmes bornes : ils ont la même tension. Ils forment un circuit à une seule boucle : ils sont traversés par la même intensité. Un seul point du graphique convient aux deux.
{{%/note%}}

---

<div class="carte ok">
<span class="ct">Point de fonctionnement</span>
<p><span class="cu"><i>U</i> = 5,6 V</span> <span class="fragment">&nbsp;imposée par le générateur</span></p>
<p><span class="ci"><i>I</i> ≈ 3,6 mA</span> <span class="fragment">&nbsp;lue sur l'axe des abscisses</span></p>
</div>

<p class="petit fragment fade-up">Avec <span class="cr">1500 Ω</span> et la loi d'Ohm, on aurait trouvé $\dfrac{\pu{5,6 V}}{1500~\Omega} \approx \pu{3,7 mA}$.</p>

{{%note%}}
Toute lecture comprise entre 3,5 et 3,6 mA convient. La valeur obtenue avec la loi d'Ohm est un peu différente : à cette intensité, le modèle linéaire n'est plus exact.
{{%/note%}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/elec/">Retour au site</a>

{{< elec-scripts "widgets" "thermistance" >}}
