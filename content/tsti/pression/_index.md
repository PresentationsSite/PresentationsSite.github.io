+++
title = "Pression"
outputs = ["Reveal"]
deck_css = "css/sti2d.css"
[reveal_hugo]
theme = "white"
width = 1120
height = 700
margin = 0.09
center = false
transition = "slide"
highlight_theme = "atom-one-dark-reasonable"
+++

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/pression/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "pression" "mouvement" >}}

{{< titre titre="Pression" sous="Dans l'air, dans l'eau, dans les tuyaux" dessin="pression/hero" l="460" >}}

---

{{%section%}}

{{< partie n="1" titre="Force pressante et pression" sous="Répartie sur une surface" dessin="pression/p1" >}}

---

{{< youtube-slide id="b1NbsR2xKKk" ratio="16x9" >}}

---

<h3>Une pluie de chocs</h3>

{{< anim "chocs" >}}

---

<h3>Force pressante</h3>

<div class="cote">
<ul>
<li>perpendiculaire à la surface,</li>
<li>dirigée du fluide vers la surface,</li>
<li class="fragment">de valeur <span class="imp">proportionnelle à la surface</span> : deux fois plus de paroi, deux fois plus de chocs.</li>
</ul>
<div class="fig" style="width:560px">{{< dessin "pression/chocs" 560 >}}</div>
</div>

---

<h3>Même poids, effets différents</h3>

{{< dessin "pression/surface" 960 >}}

---

<h3>Pression</h3>

<div class="deux">
<p class="formule">$P = \dfrac{F}{S}$</p>
<div class="leg">
<span>$P$</span><span>pression</span><span>Pa</span>
<span>$F$</span><span>force pressante</span><span>N</span>
<span>$S$</span><span>surface</span><span>m<sup>2</sup></span>
</div>
</div>
<p class="fragment">$\pu{1 Pa} = \pu{1 N*m-2}$ : une petite pomme étalée sur une table. C'est très peu !</p>

---

<h3>Raquettes ou talons aiguilles</h3>

{{< anim "appui" >}}

---

<h3>Les unités</h3>

<table class="t">
<tr><td>1 bar</td><td>10<sup>5</sup> Pa</td><td></td></tr>
<tr class="fragment"><td>1 atm</td><td>1,013 bar</td><td>pression de l'air au niveau de la mer</td></tr>
<tr class="fragment"><td>1 psi</td><td>?</td><td>poids d'une livre sur un pouce carré</td></tr>
</table>
<p class="ask fragment">À convertir : 1 psi en pascals</p>
<p class="petit mut">1 lb = 0,4536 kg &nbsp; et &nbsp; 1 in = 2,54 cm</p>

---

<h3>Un psi</h3>

<div class="calcul">
<p>$F = 0{,}4536 \times 9{,}81 = \pu{4,45 N}$</p>
<p class="fragment">$S = (2{,}54\times10^{-2})^2 = \pu{6,45E-4 m2}$</p>
<p class="fragment">$P = \dfrac{4{,}45}{6{,}45\times10^{-4}} = \pu{6,9E3 Pa}$</p>
</div>
<p class="corr fragment">$\pu{1 psi} = \pu{6,9 kPa}$ : un pneu à 32 psi est à 2,2 bar.</p>

---

<h3>L'air pèse sur nous</h3>

<p>Pression atmosphérique : &nbsp; 10<sup>5</sup> N sur chaque mètre carré.</p>
<p class="fragment">Soit le poids d'<b>1 kg sur chaque cm²</b>, ou de <b>10 tonnes sur chaque m²</b>.</p>
<p class="ask fragment">Pourquoi ne sommes-nous pas écrasés ?</p>
<p class="fragment">L'intérieur du corps est à la même pression : les forces se compensent.</p>

---

<h3>Que lit-on sur un gonfleur ?</h3>

<div class="cote">
<div>
<p class="ask">Nom de l'appareil ?</p>
<p class="fragment">Un <b>manomètre</b>.</p>
<p class="ask fragment">Que marque-t-il quand le pneu est crevé ?</p>
<p class="fragment">Zéro, alors que l'air y est à 1 bar : il mesure la pression <span class="imp">relative</span>.</p>
</div>
<img src="/gonfleur.png" alt="Gonfleur à manomètre" style="height:560px">
</div>

---

<h3>Absolue ou relative</h3>

{{< dessin "pression/relative" 1040 >}}

<p class="formule moy">$P_{\text{relative}} = P_{\text{absolue}} - P_{\text{atm}}$</p>

---

{{< qcm-sti
    q=`Un manomètre indique 7 bar sur une bouteille d'air comprimé. La pression absolue de l'air est d'environ…`
    a1=`6 bar`
    a2=`7 bar`
    a3=`8 bar`
    a4=`70 bar`
    bonne="3"
    expl=`On ajoute la pression atmosphérique : 7 + 1 = 8 bar.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Pression dans un liquide" sous="Hydrostatique" dessin="pression/p2" >}}

---

{{< youtube-slide id="K5g6P8-GmBg" ratio="16x9" >}}

---

<h3>Descendre sous l'eau</h3>

{{< anim "plongee" >}}

---

<h3>L'eau porte l'eau</h3>

{{< dessin "pression/colonne" 900 >}}

<p class="fragment">Colonne immobile : la poussée du dessous porte le poids de l'eau, plus la poussée du dessus.</p>

---

<h3>Le calcul</h3>

<div class="calcul">
<p>Équilibre : &nbsp; $P_{\text{bas}}\,S = P_{\text{haut}}\,S + \rho\,S\,h\,g$</p>
<p class="fragment">On divise par $S$ : la surface de la colonne disparaît.</p>
</div>
<p class="formule fragment">$P_{\text{bas}} - P_{\text{haut}} = \rho\,g\,h$</p>
<div class="leg fragment">
<span>$\rho$</span><span>masse volumique du fluide</span><span>kg·m<sup>−3</sup></span>
<span>$g$</span><span>pesanteur</span><span>9,8 N·kg<sup>−1</sup></span>
<span>$h$</span><span>dénivelé</span><span>m</span>
</div>

---

<h3>Principe fondamental de l'hydrostatique</h3>

{{< dessin "pression/chateau" 860 >}}

<p class="formule moy">$P_A + \rho g z_A = P_B + \rho g z_B$ &nbsp; (axe vers le haut)</p>
<p class="fragment petit">$\Delta P = \rho g h = 1000 \times 9{,}8 \times 30 = \pu{2,9E5 Pa}$ : environ 3 bar au robinet.</p>

---

<div class="carte piege">
<h2>Plus ou moins ?</h2>
<p>Le signe dépend du sens choisi pour l'axe. Une seule question suffit :<br><b>quel point est le plus bas ? C'est là que la pression est la plus grande.</b></p>
</div>

---

<h3>Quatre récipients reliés</h3>

{{< dessin "pression/vases" 960 >}}

<p class="ask">Aux points rouges, où la pression est-elle la plus grande ?</p>

---

{{< qcm-sti
    q=`Quel récipient subit la plus grande pression à sa base ?`
    a1=`celui de gauche, tout droit`
    a2=`celui qui s'évase vers le haut`
    a3=`celui qui s'élargit vers le bas`
    a4=`aucun, elle est la même partout`
    bonne="4"
    tag="À votre avis"
    expl=`Seule la hauteur de liquide compte, ni la forme, ni la quantité.` >}}

---

{{< youtube-slide id="6zeHWVUiXoc" ratio="16x9" >}}

---

<h3>Le crève-tonneau de Pascal</h3>

{{< youtube-slide id="EJHrr21UvY8" ratio="16x9" >}}

---

<h3>Multiplier une force</h3>

{{< dessin "pression/verin" 860 >}}

<p class="fragment petit">En contrepartie, le grand piston monte dix fois moins : l'énergie, elle, n'est pas multipliée.</p>

---

{{< youtube-slide id="uYIzWI12T8g" ratio="4x3" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="De l'eau dans les étages" sous="Exercice" dessin="pression/p3" >}}

---

<h3>La machine à laver</h3>

<div class="cote">
<div style="font-size:.88em">
<p>Le réseau de la rue, enterré à 1 m de profondeur, délivre l'eau sous 3 bar.</p>
<p>Un lave-linge exige au moins 1,5 bar.</p>
<p class="ask">À partir de quel étage ne peut-on plus le brancher ?</p>
</div>
<div class="fig" style="width:620px">{{< dessin "pression/immeuble" 620 >}}</div>
</div>

---

<h3>La hauteur maximale</h3>

<div class="calcul">
<p>Perte de pression autorisée : &nbsp; $3 - 1{,}5 = \pu{1,5 bar} = \pu{1,5E5 Pa}$</p>
<p class="fragment">$h = \dfrac{\Delta P}{\rho g} = \dfrac{1{,}5\times10^{5}}{1000\times9{,}8} = \pu{15 m}$ &nbsp; au-dessus de la conduite</p>
<p class="fragment">soit 14 m au-dessus de la rue ; à 3 m par étage, le 4<sup>e</sup> est à 12 m, le 5<sup>e</sup> à 15 m</p>
</div>
<p class="corr fragment">À partir du 5<sup>e</sup> étage, il faut un surpresseur.</p>
<p class="petit fragment mut">Sans compter les pertes dans les tuyaux quand l'eau circule.</p>

{{%/section%}}

---

{{< fin "pression" >}}
