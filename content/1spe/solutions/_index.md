+++
title = "solutions"
outputs = ["Reveal"]
deck_css = "css/qcm-lune.css"
[reveal_hugo]
theme = "moon"
highlight_theme = "atom-one-dark-reasonable"
+++


<style>
img {border: none !important}

.imp {font-weight:bold;color:#FF968D;}

span {font-weight:normal;color:#93a1a1;}

ul {
margin-left: auto;
margin-right: auto;
text-align: left;
width: fit-content;
list-style-position: inside;
color:#93a1a1;
}

ul li {
text-indent: -1em;
padding-left: 1em;
}

</style>

<!-- Bilan : votes avec le shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse). Images : static/quantite/ -->
<script src="/js/qcm-ciel.js" defer></script>


# Les grandeurs à connaître en chimie des solutions

---

{{%section%}}


## Masse volumique

---

À partir de la masse $m$ et du volume $V$ d'un échantillon de matière, on peut déterminer sa <span class="imp">masse volumique $\rho$</span>.

<p class="fragment fade-up">$\rho$ est la masse par unité de volume de l'échantillon.</p>

<p class="fragment fade-up">À température et pression données,<br>la masse volumique caractérise un corps pur.</p>

---

<span class="imp">Masse volumique</span> $\rho$ d'un échantillon de matière :

<br>

<div class="fragment fade-up" style="position: relative; margin: auto; width:fit-content;">
<div style="color:#FF968D; padding:0px 50px 10px 50px; font-size:1.5em; border: 5px solid #FF968D; border-radius : 20px;">
$$\rho = \frac{m}{V}$$
</div>
</div>

<br>

<p class="fragment fade-up">Unité : <b class="fragment" style="color:#FFF056">$\pu{kg*m-3}$</b></p>

---

Conversions :

<br>

<div style="display: flex; justify-content: center; align-items: center; height: 100%;">
<div style="background-color:#0076BA; padding:30px 20px 40px 0px; width:fit-content; color:white; border-radius:15px;">
<ul style="color:white">
<li class="fragment fade-up"> 1 $\pu{kg*L-1}$ = <span class="fragment" style="color:white">1</span> $\pu{kg*dm-3}$ <span class="fragment" style="color:white">=  <span class="fragment" style="color:white">$10^3$</span> $\pu{kg*m-3}$ </span></li><br>
<li class="fragment fade-up"> 1 $\pu{kg*L-1}$ = <span class="fragment" style="color:white">1</span> $\pu{t*m-3}$ </li><br>
<li class="fragment fade-up"> 1 $\pu{kg*L-1}$ = <span class="fragment" style="color:white">1</span> $\pu{g*mL-1}$ <span class="fragment" style="color:white">=  <span class="fragment" style="color:white">1</span> $\pu{g*cm-3}$</span></li>
</ul>
</div>
</div>


---

La masse volumique d'un échantillon peut permettre de l'identifier en comparant aux valeurs<br>répertoriées dans les tables.

---

Quelle est la masse volumique de l'eau pure ?

<br>

1 litre d'eau a une masse de <span class="fragment"> 1 </span> kilogramme.

<br>

<div class = "fragment fade-up" style="display: flex; justify-content: center; align-items: center; height: 100%;">
<div style="background-color:#017100; padding:10px 20px 20px 20px; width:fit-content; color:white; border-radius:15px;">

<span class="fragment" style="color:white">Donc $\rho\_{eau} = $ <span class="fragment" style="color:white"> 1</span> $\pu{kg\*L-1}$ </span><br>
<span class="fragment" style="color:white">soit $\rho\_{eau}=$<span class="fragment" style="color:white"> 1000</span> $\pu{kg\*m-3}$ </span><br>
<span class="fragment" style="color:white">ou encore $\rho\_{eau} = $<span class="fragment" style="color:white"> 1</span> $\pu{g\*cm-3}$ </span>

</div>
</div>

---

Et la masse volumique approximative de l'air à 20 °C ?

<br>

<div class="fragment fade-up" style="display: flex; justify-content: center; align-items: center; height: 100%;">
<div style="background-color:#F27200; padding:10px 20px 20px 20px; width:fit-content; color:white; border-radius:15px;">

<span class="fragment" style="color:white"><span class="fragment" style="color:white"> $\approx$ 1,2</span>  $\pu{g\*L-1}$ </span><br>
<span class="fragment" style="color:white">soit <span class="fragment" style="color:white"> $\approx$ 1,2</span> $\pu{kg\*m-3}$ </span>

</div>
</div>

{{%/section%}}

---

{{%section%}}

## Densité

---

La densité $d$ d'une espèce chimique est le rapport de sa masse volumique $\rho$ à la masse volumique de l'eau $\rho_{\text{eau}}$.

<br>

<div class="fragment fade-up" style="position: relative; margin: auto; width:fit-content;">
<div style="color:#FF968D; padding:0px 50px 10px 50px; font-size:1.2em; border: 5px solid #FF968D; border-radius : 20px;">
$$d = \frac{\rho}{\rho_{\text{eau}}}$$
</div>
</div>

---

Unité ?

<p class="fragment fade-up">⚠️‼️⚠️‼️⚠️<br>
La densité n'a pas d'unité.</p>

<p class="fragment fade-up">Mais il faut faire attention à faire correspondre<br>les unités de $\rho$ et de $\rho_{\text{eau}}$.</p>

{{%/section%}}

---

{{%section%}}

## Concentration en masse

---

La <span class="imp">concentration en masse $C_m$</span> d'un soluté (espèce chimique dissoute) dans une solution est<br>la masse du soluté par litre de solution.

<br>

<div class="fragment fade-up" style="position: relative; margin: auto; width:fit-content;">
<div style="color:#FF968D; padding:0px 50px 10px 50px; font-size:1.1em; border: 5px solid #FF968D; border-radius : 20px;">
$$C_m = \frac{m_{soluté}}{V_{solution}}$$
</div>
</div>

<br>

<p class="fragment fade-up">Unité : <b class="fragment" style="color:#FFF056">g/L</b></p>


{{%/section%}}

---

{{%section%}}

## Quantité de matière

---

Les <span class="imp">moles</span> sont l'unité de comptage adaptée pour compter des entités microscopiques comme les atomes ou molécules dans un échantillon macroscopique.

<p class="fragment fade-up">Dans une mole, il y a environ <span class="imp">$\pu{6,02E23}$</span> entités (602 mille milliards de milliards).</p>

<p class="fragment fade-up"><span class="imp">$N_A\approx \pu{6,02E23 mol-1}$</span> est la constante d'Avogadro.</p>

---

![](/molexemple.png)

---

{{< slide  background-image="/molexemple2.png" background-size="contain" background-transition="concave">}}



{{%/section%}}

---

{{%section%}}

## Masse molaire

---

La <span class="imp">masse molaire atomique $M$</span> d'un élément<br>est la masse d'une mole d'atomes de cet élément.

<br>

<p class="fragment fade-up">Unité de $M$ :<br><span class="fragment imp">gramme par mole<br>$\pu{g*mol-1}$</span></p>

---


![](/molexemple.png)

{{%note%}}
Que remarque-t-on sur la classification périodique ? Ce sont les valeurs indiquées !
{{%/note%}}

---

La masse molaire de $\text{X}$ s'obtient en multipliant la masse de l'entité $m_\text{X}$ par la constante d'Avogadro : $M(X)=N_A\times m_\text{X}$

<p class="fragment fade-up">Mais en pratique, les masses molaires atomiques<br>seront toujours données (à part peut-être les plus courantes comme celles de l'hydrogène,<br>du carbone et de l'oxygène).</p>

---

La masse molaire atomique est généralement indiquée<br>dans la classification périodique des éléments. 

<ul>
<li class="imp">$M(\ce H)=$<span class="fragment imp"> $\pu{1,0 g*mol-1}$</span></li>
<li class="imp">$M(\ce C)=$<span class="fragment imp"> $\pu{12,0 g*mol-1}$</span></li>
<li class="imp">$M(\ce O)=$<span class="fragment imp"> $\pu{16,0 g*mol-1}$</span></li>
<li>$M(\ce Cl)=$<span class="fragment"> $\pu{35,5 g*mol-1}$</span></li>
<li>$M(\ce S)=$<span class="fragment"> $\pu{32,1 g*mol-1}$</span></li>
</ul>

---

Les masses molaires des ions monoatomiques<br>se déduisent des masses molaires atomiques :

<br>

<ul class="fragment fade-up">
<li>$M(\ce{H+})=$<span class="fragment"> $\pu{1,0 g*mol-1}$</span></li>
<br>
<li>$M(\ce{Cl-})=$<span class="fragment"> $\pu{35,5 g*mol-1}$</span></li>
</ul>

{{%note%}}
Rappel : la masse d'un électron est 2000 fois plus faible que celle d'un nucléon.
{{%/note%}}

---

De même, les masses molaires des molécules<br>et ions moléculaires se déduisent de celles<br>des atomes qui les constituent :

---

<ul>
<li>$M(\ce{H2O})=$<span class="fragment"> $M(\ce O) + 2\times M(\ce H) $<br>
</span><span class="fragment"> $\phantom{M(\ce{H2O})} = \pu{18,0 g*mol-1}$</span></li>
<br>
<li>$M(\ce{C3H8})=$<span class="fragment"> $ 3\times M(\ce C) + 8\times M(\ce H)$</span><br>
<span class="fragment"> $\phantom{M(\ce{C3H8})} = \pu{44,0 g*mol-1}$</span></li>
<br>
<li>$M(\ce{SO4^2-})=$<span class="fragment"> $ M(\ce S) + 4\times M(\ce O)$</span><br>
<span class="fragment"> $\phantom{M(\ce{SO4^2-})} = \pu{96,1 g*mol-1}$</span></li>
</ul>

{{%/section%}}

---

{{%section%}}

## Volume molaire

---

Le <span class="imp">volume molaire</span> d'un gaz<br>est le volume occupé par une mole de ce gaz.

<p class="fragment fade-up">Unité de $V_m$ :<br><span class="fragment imp">le litre par mole<br>$\pu{L*mol-1}$</span></p>

---

⚠️<br> 
Le volume molaire dépend<br>de la température
et de la pression.

<br>

<p class="fragment fade-up">
⚠️ ⚠️ ⚠️<br> 
Le volume molaire ne dépend pas<br>
de la nature du gaz !!!</p>

---

Exemple :

<ul>
<li>à une température de 0°C et à pression atmosphérique ($P_{atm}=\pu{1,013 bar}$), ce qu'on appelle les conditions normales de température<br>et de pression (CNTP), $V_m = \pu{22,4 L*mol-1}$.</li>
<br>
<li class="fragment fade-up">à 20°C et pression atmosphérique, $V_m = \pu{24 L*mol-1}$</li>
</ul>

---

On peut obtenir le volume molaire d'un gaz<br>par la relation suivante :

<p class="fragment fade-up">
$$
V_m = \frac{M}{\rho}
$$
</p>

---

Pourquoi le résultat ne dépend-il pas du gaz ?

<p class="fragment fade-up">À température et pression données, un gaz de masse molaire deux fois plus grande a une masse volumique deux fois plus grande : le rapport est le même pour tous les gaz.</p>

<br>

<p class="fragment fade-up">À 20 °C, pour l'hélium : $\displaystyle \frac{4{,}0}{0{,}166} \approx \pu{24 L*mol-1}$<br>
et pour le dioxyde de carbone : $\displaystyle \frac{44{,}0}{1{,}83} \approx \pu{24 L*mol-1}$</p>

{{%/section%}}

---

{{%section%}}

## Concentration en quantité de matière

---

On peut définir la <span class="imp">concentration en quantité<br>de matière $C$</span> d'un soluté sur le modèle<br>de la concentration en masse $C_m$ :

<div class="fragment fade-up" style="position: relative; margin: auto; width:fit-content;">
<div style="color:#FF968D; padding:0px 50px 10px 50px; font-size:1.2em; border: 5px solid #FF968D; border-radius : 20px;">
$$C = \frac{n_{\text{soluté}}}{V_{\text{solution}}}$$
</div>
</div>


<p class="fragment fade-up">Unité de $C$ :<br><span class="fragment imp">mole par litre<br>$\pu{mol*L-1}$</span></p>


{{%note%}}
On dira seulement concentration la plupart du temps puisque l'unité permet de lever toute ambigüité.
{{%/note%}}

---

On note $C_X$ ou $[X]$ la concentration<br>en quantité de matière d'une espèce X.

<p class="fragment fade-up">On utilise généralement $C$ lorsqu'on parle de la concentration apportée en soluté et $[X]$ lorsqu'il s'agit de la concentration de l'espèce dissoute.</p>

---

Exemple : 
imaginons que l'on dissolve $n=\pu{1,2 mol}$ de chlorure de cuivre(II) $\ce{CuCl2}$ dans de l'eau distillée pour obtenir un volume $V=\pu{0,50 L}$ de solution.

<p class="fragment fade-up">Que vaut $C_{\ce{CuCl2}}$ ?</p>
<div style="position:relative;margin-left:auto;margin-right:auto;width:fit-content;">
<p class="fragment fade-up" style="text-align:left;">
$\displaystyle C_{\ce{CuCl2}} =\frac{n}{V}$<br>
$\displaystyle \phantom{C_{\ce{CuCl2}}}=\frac{1{,}2}{0{,}50}$<br>
$\displaystyle \phantom{C_{\ce{CuCl2}}}=\pu{2,4 mol*L-1}$
</p>
</div>

---

<p class="fragment fade-up">Supposons que le sel se dissolve complètement<br>
$\ce{CuCl2 (s) -> Cu^2+ (aq) + 2 Cl- (aq)}$</p>

<p class="fragment fade-up">Les concentrations en quantité de matière<br>des ions en solution s'écriront alors :</p>

<p class="fragment fade-up">$\displaystyle [\ce{Cu^2+}] = \pu{2,4 mol*L-1}$</p>

<p class="fragment fade-up">et $\displaystyle [\ce{Cl-}] = \pu{4,8 mol*L-1}$</p>


{{%note%}}
On reviendra sur les dissolutions des solides ioniques dans un prochain chapitre
{{%/note%}}

---

Si on connait la masse de soluté dissoute $m$ dans<br>un volume de solution $V$, on peut déterminer<br>la concentration en quantité de matière en<br>calculant la quantité de matière dissoute :

<p class="fragment fade-up imp">$\displaystyle n=\frac{m}{M}$</p>

<p class="fragment fade-up">
Et on détermine ensuite<br>la concentration en quantité de matière :
</p>

<p class="fragment fade-up imp">$\displaystyle C=\frac{n}{V}$</p>

---

Mais on peut aussi passer de la <b style="color:#FFD932">concentration en masse</b> à la <span class="imp">concentration en quantité de matière</span> :

<br>

<div class="fragment fade-up" style="position: relative; margin: auto; width:fit-content;">
<div style="color:white; padding:0px 50px 10px 50px; font-size:1.2em; border:5px solid #FF968D; border-radius:20px;">
$${\color{#FF968D}C} = \frac{\color{#FFD932}C_m}{M}$$
</div>
</div>

---


<a href="https://phet.colorado.edu/sims/html/concentration/latest/concentration_fr.html">
<div style="display: flex; justify-content: center; align-items: center; height: 100%;">
<div style="background-color:#0076BA;padding:20px 10px 30px 10px;width:50%;color:white; font-size:1em; border-radius:15px;">
Simulation
</div>
</div>
</a>

<br>

<ul>
<li>Comment varie $C$ si on ouvre le robinet du bas ?</li>
<li>Comment augmenter $C$ ?</li>
<li>Comment diminuer $C$ ?</li>
<li>Déterminer la masse $m$ de soluté présent.</li>
</ul>

{{%note%}}
On peut afficher la masse en cliquant sur les réglages en bas à droite. Masse molaire du sulfate de cuivre : 159,6 g/mol
{{%/note%}}

{{%/section%}}


---

{{%section%}}

## Bilan

---

{{< qcm-ciel
    q=`De quoi cette couronne est-elle faite&nbsp;?<small>$\rho_{\text{or}} = \pu{19,3 g*cm-3}$<br>$\rho_{\text{argent}} = \pu{10,5 g*cm-3}$<br>$\rho_{\text{fer}} = \pu{7,9 g*cm-3}$</small>`
    a1=`d'or pur`
    a2=`d'argent pur`
    a3=`d'un alliage d'or et d'argent`
    a4=`de fer`
    img="/quantite/archimede.webp" alt="Deux éprouvettes graduées en cL, posées sur des balances : eau seule (65 cL, 770 g), puis eau et couronne (74 cL, 2507 g)" img_clair="true"
    bonne="1"
    expl=`$m = 2507 - 770 = \pu{1737 g}$ et $V = 74 - 65 = \pu{9 cL} = \pu{90 cm3}$, donc $\rho = \dfrac{1737}{90} \approx \pu{19,3 g*cm-3}$. Un alliage donnerait une valeur entre 10,5 et 19,3.` >}}

---

{{< qcm-ciel
    q=`L'huile d'olive a une densité de 0,92. On peut en déduire que&nbsp;:`
    a1=`sa masse volumique vaut $\pu{0,92 kg*m-3}$`
    a2=`sa masse volumique vaut $\pu{0,92 g*mL-1}$`
    a3=`un litre d'huile est plus lourd qu'un litre d'eau`
    a4=`l'huile coule dans l'eau`
    img="/quantite/huile.svg" alt="Une couche d'huile flotte sur de l'eau"
    bonne="2"
    expl=`$\rho = d \times \rho_{\text{eau}} = 0{,}92 \times \pu{1,00 g*mL-1}$, soit $\pu{920 kg*m-3}$. Comme $d < 1$, l'huile est moins dense que l'eau&nbsp;: elle flotte.` >}}

---

{{< qcm-ciel
    q=`On prépare $\pu{50 mL}$ de liquide physiologique en dissolvant $\pu{0,45 g}$ de sel. Quelle est sa concentration en masse&nbsp;?`
    a1=`$\pu{0,11 L*g-1}$`
    a2=`$\pu{22,5 g*L-1}$`
    a3=`$\pu{9,0 g*L-1}$`
    a4=`$\pu{90 g*L-1}$`
    img="/quantite/physio.svg" alt="Flacon de sérum physiologique"
    bonne="3"
    expl=`$C_m = \dfrac{m}{V} = \dfrac{\pu{0,45 g}}{\pu{0,050 L}} = \pu{9,0 g*L-1}$. Un litre contient 20 fois $\pu{50 mL}$&nbsp;: $20 \times 0{,}45 = \pu{9,0 g}$.` >}}

---

{{< qcm-ciel
    q=`Combien y a-t-il d'<b>atomes</b> dans $\pu{0,50 mol}$ d'eau $\ce{H2O}$&nbsp;?`
    a1=`$\pu{0,50}$`
    a2=`$\pu{3,0E23}$`
    a3=`$\pu{6,0E23}$`
    a4=`$\pu{9,0E23}$`
    bonne="4"
    expl=`Il y a $0{,}50 \times \pu{6,02E23} \approx \pu{3,0E23}$ molécules, et chaque molécule compte 3 atomes.` >}}

---

{{< qcm-ciel
    q=`Quelle est la masse molaire de l'éthanol $\ce{C2H5OH}$&nbsp;?<small>$M(\ce{H}) = \pu{1,0 g*mol-1}$<br>$M(\ce{C}) = \pu{12,0 g*mol-1}$<br>$M(\ce{O}) = \pu{16,0 g*mol-1}$</small>`
    a1=`$\pu{45,0 g*mol-1}$`
    a2=`$\pu{46,0 g*mol-1}$`
    a3=`$\pu{45,0 mol*g-1}$`
    a4=`$\pu{46,0 mol*g-1}$`
    img="/quantite/ethanol.svg" alt="Formule développée de l'éthanol"
    bonne="2"
    expl=`$2 \times 12{,}0 + 6 \times 1{,}0 + 16{,}0 = \pu{46,0 g*mol-1}$. Il ne faut pas oublier l'hydrogène du groupe $\ce{OH}$.` >}}

---

{{< qcm-ciel
    q=`La masse molaire du magnésium vaut $\pu{24,3 g*mol-1}$. Celle de l'ion $\ce{Mg^2+}$ vaut&nbsp;:`
    a1=`$\pu{12,2 g*mol-1}$`
    a2=`$\pu{22,3 g*mol-1}$`
    a3=`$\pu{24,3 g*mol-1}$`
    a4=`$\pu{26,3 g*mol-1}$`
    img="/quantite/magnesium.svg" alt="L'atome de magnésium a douze électrons, l'ion Mg2+ en a dix"
    bonne="3"
    expl=`L'ion a perdu deux électrons, mais un électron est environ 2000 fois plus léger qu'un nucléon&nbsp;: leur masse est négligeable.` >}}

---

{{< qcm-ciel
    q=`Quelle est la masse molaire du sulfate de cuivre pentahydraté $\ce{CuSO4,5H2O}$&nbsp;?<small>$M(\ce{Cu}) = \pu{63,5 g*mol-1}$<br>$M(\ce{S}) = \pu{32,1 g*mol-1}$</small>`
    a1=`$\pu{159,6 g*mol-1}$`
    a2=`$\pu{177,6 g*mol-1}$`
    a3=`$\pu{249,6 g*mol-1}$`
    img="/quantite/sulfate.svg" alt="Cristaux bleus de sulfate de cuivre dans une coupelle"
    bonne="3"
    expl=`Chaque motif $\ce{CuSO4}$ est accompagné de <b>cinq</b> molécules d'eau&nbsp;: $M = 63{,}5 + 32{,}1 + 4 \times 16{,}0 + 5 \times 18{,}0 = \pu{249,6 g*mol-1}$.` >}}

---

{{< qcm-ciel
    q=`Lequel de ces deux ballons contient la plus grande quantité de matière de gaz&nbsp;?`
    a1=`le ballon d'hélium`
    a2=`le ballon de dioxyde de carbone`
    a3=`autant dans les deux`
    img="/quantite/ballons.svg" alt="Deux ballons de même volume, l'un d'hélium, l'autre de dioxyde de carbone"
    bonne="3"
    expl=`À température et pression données, le volume molaire est le même pour tous les gaz&nbsp;: même volume, donc même quantité de matière. Seules les masses diffèrent.` >}}

---

{{< qcm-ciel
    q=`On chauffe un gaz enfermé sous un piston libre de coulisser (la pression reste constante). Son volume molaire&nbsp;:`
    a1=`augmente`
    a2=`diminue`
    a3=`ne change pas`
    img="/quantite/piston.svg" alt="Gaz chauffé dans un cylindre fermé par un piston libre"
    bonne="1"
    expl=`Le gaz se dilate alors que sa quantité de matière ne change pas&nbsp;: chaque mole occupe plus de place. $V_m$ passe de $\pu{22,4 L*mol-1}$ à $\pu{0 °C}$ à $\pu{24 L*mol-1}$ à $\pu{20 °C}$.` >}}

---

{{< qcm-ciel
    q=`On veut $\pu{1,0 L}$ de solution à $\pu{0,10 mol*L-1}$. Le soluté est dans la fiole. Il faut maintenant&nbsp;:`
    a1=`ajouter $\pu{1,0 L}$ d'eau`
    a2=`ajouter $\pu{0,10 L}$ d'eau`
    a3=`ajouter de l'eau jusqu'au trait de jauge`
    img="/quantite/fiole.svg" alt="Fiole jaugée de 1,0 L contenant 0,10 mol de soluté solide"
    bonne="3"
    expl=`Dans $C = \dfrac{n}{V}$, $V$ est le volume de la <b>solution</b>, soluté compris, et non le volume d'eau ajouté.` >}}

---

{{< qcm-ciel
    q=`On verse la moitié d'une solution de concentration $C$ dans un second bécher. Quelle y est la concentration&nbsp;?`
    a1=`$\dfrac{C}{2}$`
    a2=`$C$`
    a3=`$2\,C$`
    img="/quantite/moitie.svg" alt="La moitié d'une solution colorée est versée dans un second bécher"
    bonne="2"
    expl=`On a moitié moins de soluté, mais aussi moitié moins de volume&nbsp;: le rapport $\dfrac{n}{V}$ ne change pas. La couleur non plus.` >}}

---

{{< qcm-ciel
    q=`Une solution de glucose a une concentration en masse $C_m = \pu{36 g*L-1}$. Que vaut sa concentration en quantité de matière&nbsp;?<small>$M(\text{glucose}) = \pu{180 g*mol-1}$</small>`
    a1=`$\pu{0,20 mol*L-1}$`
    a2=`$\pu{5,0 mol*L-1}$`
    a3=`$\pu{36 mol*L-1}$`
    a4=`$\pu{6,5E3 mol*L-1}$`
    bonne="1"
    expl=`$C = \dfrac{C_m}{M} = \dfrac{36}{180} = \pu{0,20 mol*L-1}$. Avec les unités&nbsp;: $\dfrac{\pu{g*L-1}}{\pu{g*mol-1}} = \pu{mol*L-1}$.` >}}

---

{{< qcm-ciel
    q=`On dissout du chlorure de fer(III) $\ce{FeCl3}$. La concentration apportée vaut $C = \pu{0,20 mol*L-1}$. Que vaut $\ce{[Cl-]}$&nbsp;?`
    a1=`$\pu{0,067 mol*L-1}$`
    a2=`$\pu{0,20 mol*L-1}$`
    a3=`$\pu{0,60 mol*L-1}$`
    a4=`$\pu{0,80 mol*L-1}$`
    img="/quantite/ions.svg" alt="Une solution contenant des ions fer(III) et des ions chlorure"
    bonne="3"
    expl=`$\ce{FeCl3 (s) -> Fe^3+ (aq) + 3 Cl- (aq)}$&nbsp;: chaque motif libère trois ions chlorure, donc $\ce{[Cl-]} = 3\,C = \pu{0,60 mol*L-1}$ et $\ce{[Fe^3+]} = C$.` >}}

{{%/section%}}

---

[Retour site](https://coursphychi.github.io/1spe/moles/)
