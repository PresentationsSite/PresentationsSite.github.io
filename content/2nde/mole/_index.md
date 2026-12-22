+++
title = "Mole"
outputs = ["Reveal"]
deck_css = "css/mole.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « La mole » (2nde), modernisée sur le modèle de « Principe d'inertie », « Mouvement » et « Solutions ».
  Style    : static/css/mole.css (feuille propre : fond d'entités empilées, ambiance par partie, cartes, votes, widgets)
  Scripts  : static/js/son/core.js (votes aux doigts, boîte à outils, ambiance par partie)
             static/js/mole/widgets.js (widgets, dont plusieurs viennent de la page de cours 2nde/cours/mole)
             chargés par le shortcode mole-scripts
  Widgets  : <div class="sw" data-w="heromole|huitres|geant|nucleons|gouttes|micromacro|unemole|salle|piece"></div>
             huitres avance avec les fragments .cpt de la diapo
  Images   : static/mole/ (images d'origine recadrées et allégées)
  Votes    : shortcode qcm (touches 1-4 ou clic = un vote ; → = correction)
  Couleurs : <span class="mas">masse</span> · <span class="nbr">nombre d'entités</span> · <span class="qdm">quantité de matière</span>
  Réponses : <span class="fragment"><span class="arr">→</span> <span class="corr">…</span></span> (toujours en vert)
-->

<div class="hero">
<div class="sw" data-w="heromole"></div>
<h1>La mole</h1>
<p class="sub">Comment compter des entités invisibles ?</p>
<p class="topics">compter par paquets · mole · quantité de matière · constante d'Avogadro</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="mole" hidden></i>
<span class="num">01</span>
<h2>La quantité de matière</h2>
<p>Compter par paquets</p>
</div>

---

<img class="photo libre" style="max-height:400px;box-shadow:none!important" src="/mole/huitres.webp" alt="Un tas d'huîtres">

<p class="ask">On connaît la masse d'un sac d'huîtres et la masse d'une huître. Comment savoir combien de <span class="qdm">douzaines</span> d'huîtres contient le sac ?</p>

---

<h3>Compter… en pesant</h3>

<div class="sw" data-w="huitres"></div>

<span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

---

<h3>Le raisonnement</h3>

<div class="chaine">
<div class="ch"><b>masse</b>du sac</div>
<div class="op fragment" data-fragment-index="0"><span class="t"><span class="d">÷</span> masse<br>d'une huître</span></div>
<div class="ch n fragment" data-fragment-index="1"><b>nombre</b>d'huîtres</div>
<div class="op fragment" data-fragment-index="2"><span class="t"><span class="d">÷ 12</span></span></div>
<div class="ch q fragment" data-fragment-index="3"><b>nombre</b>de douzaines</div>
</div>

<p class="fragment fade-up" style="margin-top:1em">Pour des atomes ou des molécules, le raisonnement est le même… avec des paquets <span class="imp">bien plus gros</span>.</p>

---

<div class="carte savoir">
<p>Une <span class="imp">mole</span>, c'est comme une douzaine :<br>c'est une <b>unité de comptage</b>.</p>
<p class="fragment fade-up">Mais dans une mole, il y a beaucoup, beaucoup plus de 12 éléments…</p>
<p class="fragment fade-up">Il y en a <b>602 mille milliards de milliards</b> !</p>
</div>

---

Plus précisément, il y en a pile-poil :

<div class="sw" data-w="geant"></div>

<p class="fragment fade-up">soit <span class="imp">$\pu{6,02214076E23}$</span></p>

---

<p class="ask">Combien de temps faudrait-il pour compter une mole, en comptant un million d'éléments par seconde ?</p>

<p class="fragment fade-up">$\displaystyle \frac{\pu{6,02E23}}{\pu{1E6 s-1}} \approx \pu{6,0E17 s}$</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">environ 19 milliards d'années,<br>plus que l'âge de l'Univers (13,8 milliards) !</span></span></p>

---

<p class="ask">Pourquoi ce nombre ?</p>

<p class="fragment fade-up">L'idée est d'avoir <span class="imp">une mole de nucléons</span><br>dans <span class="imp">un gramme</span> de matière.</p>

<p class="fragment fade-up">Masse d'un nucléon : $\approx \pu{1,67E-24 g}$</p>

<p class="fragment fade-up">$\displaystyle \frac{\pu{1 g}}{\pu{1,67E-24 g}} \approx$ <span class="corr">$\pu{6,0E23}$</span></p>

---

<h3>A nucléons par atome,<br>A grammes par mole</h3>

<div class="sw" data-w="nucleons"></div>

---

<h3>De l'invisible au visible</h3>

<div class="sw" data-w="micromacro"></div>

<p class="petit">La mole est l'unité de comptage adaptée pour compter des entités <span class="nbr">microscopiques</span>, comme les atomes ou les molécules, dans un échantillon <span class="mas">macroscopique</span>.</p>

---

<h3>Une goutte de… combien de molécules ?</h3>

<div class="sw" data-w="gouttes"></div>

---

<p class="ask">Qu'ont en commun ces huit échantillons ?</p>

<img class="photo" style="max-height:470px" src="/molexemple.png" alt="65,4 g de zinc, 12,0 g de carbone, 24,3 g de magnésium, 63,5 g de cuivre, 32,1 g de soufre, 28,1 g de silicium, 207 g de plomb, 118,7 g d'étain">

<p><span class="fragment"><span class="arr">→</span> <span class="corr">chacun contient une mole d'atomes</span></span></p>

---

<div class="cote img-g">
<img class="photo" style="max-height:620px;max-width:510px" src="/mole/unemole.webp" alt="Un ballon jaune, une éprouvette d'eau, une boule de papier d'aluminium, des billes de cuivre, un bécher de sel et un bécher de morceaux de sucre">
<div>
<p class="ask">Une mole de… quoi ?</p>
<ul>
<li class="fragment">hélium</li>
<li class="fragment">eau</li>
<li class="fragment">aluminium</li>
<li class="fragment">cuivre</li>
<li class="fragment">sel</li>
<li class="fragment">saccharose</li>
</ul>
</div>
</div>

{{% note %}}
- hélium
- eau
- aluminium
- cuivre
- sel
- saccharose
{{% /note %}}

---

<h3>À quoi ressemble une mole de…</h3>

<div class="sw" data-w="unemole"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="eau" hidden></i>
<span class="num">02</span>
<h2>Une bouteille d'eau</h2>
<p>1<sup>er</sup> exercice</p>
</div>

---

<div class="cote img-g">
<img class="photo libre" style="max-height:610px" src="/mole/eaudistillee.webp" alt="Bouteille d'un litre d'eau distillée, étiquetée « ne pas injecter »">
<p class="ask">Combien y a-t-il de moles de molécules d'eau dans un litre d'eau pure ?</p>
</div>

{{% note %}}
Pourquoi ne pas injecter ?
Par osmolarité (équilibre des concentrations à l'intérieur et à l'extérieur des cellules), l'eau extérieure va entrer dans les cellules pour diluer l'intérieur jusqu'à ce que les cellules éclatent.
{{% /note %}}

---

{{< qcm
    q=`À votre avis, combien y a-t-il de moles de molécules d'eau dans un litre d'eau&nbsp;?`
    a1=`environ 1`
    a2=`environ 18`
    a3=`environ 50`
    a4=`environ $6\times10^{23}$`
    bonne="3"
    expl=`Vérifions par le calcul…` >}}

---

<div class="carte methode">
<span class="ct">Données</span>
<p>La molécule d'eau $\ce{H2O}$ est faite d'un atome d'oxygène et de deux atomes d'hydrogène.</p>
<p>Écriture conventionnelle des deux noyaux : $\ce{^1_1 H}$ et $\ce{^{16}_8 O}$</p>
<p>Masse d'un nucléon : $\approx \pu{1,7E-27 kg}$</p>
<p>Masse d'un litre d'eau : $\pu{1,0 kg}$</p>
</div>

---

<h3>Comme pour les huîtres</h3>

<div class="chaine">
<div class="ch"><b>masse</b>d'eau</div>
<div class="op fragment" data-fragment-index="0"><span class="t"><span class="d">÷</span> masse<br>d'une molécule</span></div>
<div class="ch n fragment" data-fragment-index="1"><b>nombre</b>de molécules</div>
<div class="op fragment" data-fragment-index="2"><span class="t"><span class="d">÷ 6,02×10<sup>23</sup></span></span></div>
<div class="ch q fragment" data-fragment-index="3"><b>nombre</b>de moles</div>
</div>

---

<div class="correction">
<p>On commence par déterminer la <span class="mas">masse</span> approximative de la molécule d'eau (en négligeant les électrons) :</p>
<div class="calc">
<span class="g fragment">$m_{\ce{H2O}}$</span>
<span class="fragment">${}\approx (2\times 1+16)\times \pu{1,7E-27 kg}$</span>
<span class="fragment">${}\approx \pu{3,1E-26 kg}$</span>
</div>
<p class="fragment fade-up">Puis le <span class="nbr">nombre</span> $N$ de ces molécules dans 1 kg d'eau :</p>
<p class="fragment fade-up">$\displaystyle N \approx \frac{\pu{1,0 kg}}{\pu{3,1E-26 kg}} \approx \pu{3,2E25}$</p>
</div>

---

<div class="correction">
<p>Enfin, on cherche le nombre $n$ de <span class="qdm">moles</span><br>que cela représente :</p>
<p class="fragment fade-up">$\displaystyle n \approx \frac{\pu{3,2E25}}{\pu{6,02E23 mol-1}} \approx \pu{53 mol}$</p>
</div>

<p class="fragment fade-up petit" style="margin-top:1.2em"><u>Rq</u> : la mole a pour symbole <b>mol</b>.</p>

{{% note %}}
Valeur plus précise : 55,5 mol. L'écart vient surtout des arrondis (masse du nucléon : 1,67E-27 kg plutôt que 1,7E-27 kg).
Vérification possible avec l'animation « À quoi ressemble une mole de… » : une mole d'eau occupe 18 mL, et 1000 / 18 ≈ 56.
{{% /note %}}

---

<div class="carte savoir">
<span class="ct">Définition</span>
<p>On appelle le nombre de moles d'une entité<br>sa <span class="qdm">quantité de matière $n$</span>.</p>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="air" hidden></i>
<span class="num">03</span>
<h2>L'air de la salle</h2>
<p>2<sup>e</sup> exercice</p>
</div>

---

<img class="photo" style="max-height:470px" src="/mole/salleclasse.webp" alt="Une salle de classe">

<p class="ask">Quelles sont les quantités de matière de dioxygène et de diazote dans l'air de la salle de cours ?</p>

---

<h3>Données</h3>

<ul class="don">
<li>masse volumique de l'air : <span class="fragment"><span class="arr">→</span> <span class="corr">$\rho_{\text{air}} = \pu{1,2 kg*m-3}$</span></span></li>
<li>masse d'une molécule de dioxygène : $m_{\ce{O2}} = \pu{5,3E-26 kg}$</li>
<li>masse d'une molécule de diazote : $m_{\ce{N2}} = \pu{4,7E-26 kg}$</li>
<li>composition massique de l'air : <span class="fragment"><span class="arr">→</span> <span class="corr">76 % de $\ce{N2}$ et 23 % de $\ce{O2}$</span></span></li>
</ul>

{{% note %}}
Censé savoir maintenant que l'air pèse à peu près 1 kg par mètre cube.
Pourquoi la proportion massique de l'air n'est pas à 80%/20% ?
{{% /note %}}

---

<div class="correction">
<p>Cherchons d'abord le volume approximatif de la pièce :</p>
<p class="fragment cal">$\pu{10 m} \times \pu{5 m} \times \pu{3 m} = \pu{150 m3}$</p>
<p class="fragment fade-up">On en déduit la <span class="mas">masse</span> d'air dans la pièce :</p>
<p class="fragment cal">$\pu{150 m3}\times \pu{1,2 kg*m-3} = \pu{180 kg}$</p>
<p class="fragment fade-up">Et ainsi la <span class="mas">masse</span> de dioxygène :</p>
<p class="fragment cal">$23\,\%\times \pu{180 kg} = \pu{41 kg}$</p>
<p class="fragment fade-up">Et celle de diazote :</p>
<p class="fragment cal">$76\,\%\times \pu{180 kg}  = \pu{137 kg}$</p>
</div>

---

<div class="correction">
<p>On est prêt pour le <span class="nbr">nombre de molécules</span> de dioxygène :</p>
<p class="fragment cal">$\displaystyle\frac{\pu{41 kg}}{\pu{5,3E-26 kg}}\approx \pu{7,7E26}$</p>
<p class="fragment fade-up">Et pour le <span class="nbr">nombre de molécules</span> de diazote :</p>
<p class="fragment cal">$\displaystyle\frac{\pu{137 kg}}{\pu{4,7E-26 kg}}\approx \pu{2,9E27}$</p>
</div>

---

<div class="correction">
<p>Déterminons enfin la <span class="qdm">quantité de matière</span> en dioxygène dans la pièce :</p>
<p class="fragment cal">$\displaystyle\frac{\pu{7,7E26}}{\pu{6,02E23 mol-1}}\approx \pu{1,3E3 mol}$</p>
<p class="fragment fade-up">Et la <span class="qdm">quantité de matière</span> en diazote dans la pièce :</p>
<p class="fragment cal">$\displaystyle\frac{\pu{2,9E27}}{\pu{6,02E23 mol-1}}\approx \pu{4,8E3 mol}$</p>
</div>

---

<h3>Et dans notre salle ?</h3>

<div class="sw" data-w="salle"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="piece" hidden></i>
<span class="num">04</span>
<h2>Une pièce de 50 centimes</h2>
<p>3<sup>e</sup> exercice</p>
</div>

---

<img class="photo libre" style="max-height:400px" src="/mole/50ct.webp" alt="Une pièce de 50 centimes d'euro">

<p class="ask">Quelles sont les quantités de matière des différents métaux présents dans une pièce de 50 centimes d'euro en or nordique ?</p>

---

<h3>Données</h3>

<p>Masse de la pièce : <span class="mas">$\pu{7,8 g}$</span></p>

<table class="tbl g">
<thead><tr><th>métal</th><th>part de la masse</th><th>masse d'un atome</th></tr></thead>
<tbody>
<tr><td>cuivre</td><td>89 %</td><td>$m_{\ce{Cu}} = \pu{1,1E-22 g}$</td></tr>
<tr><td>aluminium</td><td>5 %</td><td>$m_{\ce{Al}} = \pu{4,5E-23 g}$</td></tr>
<tr><td>zinc</td><td>5 %</td><td>$m_{\ce{Zn}} = \pu{1,1E-22 g}$</td></tr>
<tr><td>étain</td><td>1 %</td><td>$m_{\ce{Sn}} = \pu{2,0E-22 g}$</td></tr>
</tbody>
</table>

{{% note %}}
Même arrondi pour Zinc et Cuivre car proches dans la classification.
{{% /note %}}

---

<p class="correction">Cherchons d'abord les <span class="mas">masses</span> approximatives de chaque métal dans la pièce :</p>

<ul>
<li class="fragment fade-up">$\ce{Cu}$ : <span class="fragment corr">$89\,\%\times \pu{7,8 g} = \pu{6,9 g}$</span></li>
<li class="fragment fade-up">$\ce{Al}$ : <span class="fragment corr">$5\,\%\times \pu{7,8 g} = \pu{0,39 g}$</span></li>
<li class="fragment fade-up">$\ce{Zn}$ : <span class="fragment corr">$5\,\%\times \pu{7,8 g} = \pu{0,39 g}$</span></li>
<li class="fragment fade-up">$\ce{Sn}$ : <span class="fragment corr">$1\,\%\times \pu{7,8 g} = \pu{0,078 g}$</span></li>
</ul>

---

<p class="correction">On en déduit le <span class="nbr">nombre d'atomes</span> de chaque métal :</p>

<ul class="mil serre">
<li class="fragment fade-up">$\ce{Cu}$ : <span class="fragment corr">$\dfrac{\pu{6,9 g}}{\pu{1,1E-22 g}}\approx \pu{6,3E22}$</span></li>
<li class="fragment fade-up">$\ce{Al}$ : <span class="fragment corr">$\dfrac{\pu{0,39 g}}{\pu{4,5E-23 g}}\approx \pu{8,7E21}$</span></li>
<li class="fragment fade-up">$\ce{Zn}$ : <span class="fragment corr">$\dfrac{\pu{0,39 g}}{\pu{1,1E-22 g}}\approx \pu{3,5E21}$</span></li>
<li class="fragment fade-up">$\ce{Sn}$ : <span class="fragment corr">$\dfrac{\pu{0,078 g}}{\pu{2,0E-22 g}}\approx \pu{3,9E20}$</span></li>
</ul>

---

<h3>Même masse, même nombre d'atomes ?</h3>

<div class="sw" data-w="piece"></div>

---

<p class="correction">Déterminons enfin les <span class="qdm">quantités de matière</span> des différents métaux :</p>

<ul class="mil serre">
<li class="fragment fade-up">$n_{\ce{Cu}}=$ <span class="fragment corr">$\dfrac{\pu{6,3E22}}{\pu{6,02E23 mol-1}}\approx \pu{0,10 mol}$</span></li>
<li class="fragment fade-up">$n_{\ce{Al}}=$ <span class="fragment corr">$\dfrac{\pu{8,7E21}}{\pu{6,02E23 mol-1}}\approx \pu{14E-3 mol} = \pu{14 mmol}$</span></li>
<li class="fragment fade-up">$n_{\ce{Zn}}=$ <span class="fragment corr">$\dfrac{\pu{3,5E21}}{\pu{6,02E23 mol-1}}\approx \pu{5,8 mmol}$</span></li>
<li class="fragment fade-up">$n_{\ce{Sn}}=$ <span class="fragment corr">$\dfrac{\pu{3,9E20}}{\pu{6,02E23 mol-1}}\approx \pu{0,65 mmol}$</span></li>
</ul>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="avogadro" hidden></i>
<span class="num">05</span>
<h2>La constante d'Avogadro</h2>
<p>Donner un nom au nombre</p>
</div>

---

<div class="cote img-g">
<img class="portrait" src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Amedeo_Avogadro2.jpg" alt="Portrait d'Amedeo Avogadro">
<div>
<p>Le nombre d'éléments dans une mole s'appelle la <span class="imp">constante d'Avogadro</span>, en hommage à Amedeo Avogadro :</p>
<p style="text-align:center;margin-top:1em"><span class="formule">$N_\mathrm{A}=\pu{6,02E23 mol-1}$</span></p>
</div>
</div>

---

<h3>En une formule</h3>

<p><span class="formule haute">$\displaystyle n = \frac{N}{N_\mathrm{A}}$</span></p>

<div class="legende">
<span class="fragment"><span class="qdm">$n$</span> : quantité de matière (en mol)</span>
<span class="fragment"><span class="nbr">$N$</span> : nombre d'entités (sans unité)</span>
<span class="fragment"><span class="imp">$N_\mathrm{A}$</span> : constante d'Avogadro (en mol<sup>−1</sup>)</span>
</div>

---

<h3>Méthode</h3>

<ol class="etapes">
<li class="fragment fade-up"><span class="et-t">Masse d'une entité</span><p>Déterminer la masse $m_{\text{entité}}$ d'<b>un</b> atome ou d'<b>une</b> molécule, si elle n'est pas donnée.</p></li>
<li class="fragment fade-up"><span class="et-t">Nombre d'entités</span><p>Diviser la masse de l'échantillon par celle d'une entité, dans la même unité : $N = \dfrac{m}{m_{\text{entité}}}$</p></li>
<li class="fragment fade-up"><span class="et-t">Quantité de matière</span><p>Diviser le nombre d'entités par la constante d'Avogadro : $n = \dfrac{N}{N_\mathrm{A}}$</p></li>
</ol>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="molaire" hidden></i>
<span class="num">06</span>
<h2>Divulgâchage</h2>
<p>Pour certains, l'année prochaine</p>
</div>

---

La détermination du nombre d'entités :

$$N=\frac{m}{m_{\text{entité}}}$$

<div class="fragment fade-up">

suivie de la détermination de la quantité de matière :

$$n=\frac{N}{N_\mathrm{A}}$$

</div>

---

peut se résumer en un seul calcul en utilisant la <span class="imp">masse molaire $M$</span> de l'entité <span class="ns">(en $\pu{g*mol-1}$)</span>, c'est-à-dire la masse d'une mole de l'entité&nbsp;:

<p class="fragment fade-up"><span class="formule haute">$\displaystyle n=\frac{m}{M}$</span></p>

<p class="fragment fade-up" style="margin-top:1em">En effet, par définition : $M=N_\mathrm{A}\times m_{\text{entité}}$</p>

---

<p>À partir de l'année prochaine, les masses molaires seront toujours données.</p>

<div class="carte methode fragment fade-up">
<span class="ct">Exemple</span>
<p>Quelle est la quantité de matière d'eau présente dans un verre d'eau de $\pu{200 mL}$ (soit $\pu{200 g}$) ?</p>
<p>Donnée : $M(\ce{H2O})=\pu{18 g*mol-1}$</p>
</div>

<p class="fragment fade-up correction">$\displaystyle n = \frac{m}{M} = \frac{\pu{200 g}}{\pu{18 g*mol-1}} \approx \pu{11 mol}$</p>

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
    q=`Une mole de cuivre et une mole d'aluminium ont forcément&nbsp;:`
    a1=`la même masse`
    a2=`le même volume`
    a3=`le même nombre d'atomes`
    bonne="3"
    expl=`Une mole contient toujours $\pu{6,02E23}$ entités ; masse et volume dépendent de l'entité.` >}}

---

{{< qcm
    q=`Une molécule de dioxyde de carbone contient 44 nucléons. Une mole de ces molécules a une masse d'environ&nbsp;:`
    a1=`$\pu{44 g}$`
    a2=`$\pu{44 kg}$`
    a3=`$\pu{6,02E23 g}$`
    a4=`$\pu{1 g}$`
    bonne="1"
    expl=`Une mole de nucléons a une masse d'environ $\pu{1 g}$ ; ici, il y en a 44 moles.` >}}

---

{{< qcm
    q=`Un échantillon contient $\pu{1,2E24}$ molécules. Sa quantité de matière vaut environ&nbsp;:`
    a1=`$\pu{0,50 mol}$`
    a2=`$\pu{2,0 mol}$`
    a3=`$\pu{12 mol}$`
    a4=`$\pu{7,2E47 mol}$`
    bonne="2"
    expl=`$n = \dfrac{N}{N_\mathrm{A}} = \dfrac{\pu{1,2E24}}{\pu{6,02E23 mol-1}} \approx \pu{2,0 mol}$` >}}

---

{{< qcm
    q=`Un gramme d'or et un gramme d'aluminium&nbsp;: lequel contient le plus d'atomes&nbsp;?`
    a1=`le gramme d'or`
    a2=`le gramme d'aluminium`
    a3=`autant l'un que l'autre`
    bonne="2"
    expl=`Un atome d'aluminium est plus léger : il en faut davantage pour faire un gramme.` >}}

---

{{< qcm
    q=`Pour calculer le nombre d'entités d'un échantillon de masse $m$, il faut&nbsp;:`
    a1=`multiplier $m$ par la masse d'une entité`
    a2=`diviser $m$ par la masse d'une entité`
    a3=`diviser $m$ par $N_\mathrm{A}$`
    bonne="2"
    expl=`Comme pour les huîtres : $N = \dfrac{m}{m_{\text{entité}}}$` >}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/mole/">Retour au site</a>

{{< mole-scripts >}}
