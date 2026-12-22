+++
title = "solutions"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier.
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/quantite/ · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts >}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/quantite/titre-solutions.svg" alt="Verrerie, balance et ballon posés sur une étagère">
<h1>Les grandeurs à connaître<br>en chimie des solutions</h1>
<div class="pastilles"><span style="--k:#9ad6ff">masse volumique</span><span style="--k:#7eead9">densité</span><span style="--k:#ffb0d8">concentration en masse</span><span style="--k:#ffae9c">quantité de matière</span><span style="--k:#ffdd55">masse molaire</span><span style="--k:#ffba73">volume molaire</span><span style="--k:#aeea8e">concentration en quantité de matière</span></div>
</div>

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/quantite/p-rho.svg" alt="Un bloc de plomb et un bloc de liège de même volume sur une balance qui penche du côté du plomb">
<span class="num">1</span>
<h2>Masse volumique</h2>
<p>Même volume, mais pas la même masse</p>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On coupe une barre de fer en deux. La masse volumique de chaque moitié est&nbsp;:`
    a1=`deux fois plus petite`
    a2=`la même`
    a3=`deux fois plus grande`
    img="/quantite/q-moitie-fer.svg" alt="Une barre de fer coupée en deux moitiés"
    bonne="2"
    expl=`Chaque moitié a deux fois moins de masse, mais aussi deux fois moins de volume. Une masse par unité de volume ne dépend pas de la taille du morceau.` >}}

{{%note%}}
Conception visée : masse volumique et masse confondues.
{{%/note%}}

---

<p>À partir de la masse $m$ et du volume $V$ d'un échantillon de matière, on peut déterminer sa <span class="imp">masse volumique $\rho$</span>.</p>
<p class="fragment fade-up">$\rho$ est la masse par unité de volume de l'échantillon.</p>
<div class="fragment fade-up"><img class="dessin" style="width:500px" src="/quantite/un-litre.svg" alt="Un litre de bois a une masse de 0,7 kg, un litre d'eau 1,0 kg, un litre de fer 7,9 kg"></div>
<p class="fragment fade-up">À température et pression données,<br>la masse volumique caractérise un corps pur.</p>

---

<p><span class="imp">Masse volumique</span> $\rho$ d'un échantillon de matière&nbsp;:</p>
<div class="formule fragment fade-up">$\displaystyle \rho = \frac{m}{V}$</div>
<p class="fragment fade-up" style="margin-top:1em">Unité&nbsp;: <span class="unite fragment">$\pu{kg*m-3}$</span></p>

---

<h3>Conversions</h3>
<div class="calcul">
<p class="fragment fade-up">$\pu{1 kg*L-1}$ = <span class="fragment">$\pu{1 kg*dm-3}$</span> <span class="fragment">= $\pu{E3 kg*m-3}$</span></p>
<p class="fragment fade-up">$\pu{1 kg*L-1}$ = <span class="fragment">$\pu{1 t*m-3}$</span></p>
<p class="fragment fade-up">$\pu{1 kg*L-1}$ = <span class="fragment">$\pu{1 g*mL-1}$</span> <span class="fragment">= $\pu{1 g*cm-3}$</span></p>
</div>

---

<div class="cote">
<div>
<p>La masse volumique d'un échantillon peut permettre de <b>l'identifier</b>, en la comparant aux valeurs répertoriées dans les tables.</p>
</div>
<img src="/quantite/table-rho.svg" alt="Une table de masses volumiques et une loupe posée sur la valeur de l'or" style="width:400px">
</div>

---

<div class="cote">
<div>
<p class="ask">Quelle est la masse volumique de l'eau pure&nbsp;?</p>
<p>1 litre d'eau a une masse de <span class="fragment"><b>1 kilogramme</b>.</span></p>
<div class="calcul">
<p class="fragment fade-up">$\rho_{\text{eau}} = \pu{1 kg*L-1}$</p>
<p class="fragment fade-up">$\rho_{\text{eau}} = \pu{1000 kg*m-3}$</p>
<p class="fragment fade-up">$\rho_{\text{eau}} = \pu{1 g*cm-3}$</p>
</div>
</div>
<img src="/quantite/eau-kg.svg" alt="Une bouteille d'un litre d'eau équivaut à un poids d'un kilogramme" style="width:400px">
</div>

---

<div class="cote">
<div>
<p class="ask">Et la masse volumique approximative de l'air à $\pu{20 °C}$&nbsp;?</p>
<div class="calcul">
<p class="fragment fade-up">$\rho_{\text{air}} \approx \pu{1,2 g*L-1}$</p>
<p class="fragment fade-up">$\rho_{\text{air}} \approx \pu{1,2 kg*m-3}$</p>
</div>
</div>
<img src="/quantite/air.svg" alt="Un cube d'air d'un mètre cube" style="width:390px">
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/quantite/p-d.svg" alt="Un morceau de bois flotte sur l'eau, une pierre coule">
<span class="num">2</span>
<h2>Densité</h2>
<p>Plus ou moins dense que l'eau&nbsp;?</p>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On verse un peu d'eau sur beaucoup d'huile. Où va l'eau&nbsp;?`
    a1=`elle reste au-dessus`
    a2=`elle descend au fond`
    a3=`elle se mélange à l'huile`
    img="/quantite/q-eau-huile.svg" alt="Un petit bécher d’eau versé dans un grand récipient d’huile"
    bonne="2"
    expl=`Il y a bien plus d'huile, mais ce n'est pas la masse totale qui compte&nbsp;: à volume égal, l'eau est plus lourde que l'huile.` >}}

{{%note%}}
Conception visée : ce qui est léger flotte, ce qui est lourd coule, sans comparer à volume égal.
{{%/note%}}

---

<p>La <span class="imp">densité $d$</span> d'une espèce chimique est le rapport de sa masse volumique $\rho$ à la masse volumique de l'eau $\rho_{\text{eau}}$.</p>
<div class="formule fragment fade-up">$\displaystyle d = \frac{\rho}{\rho_{\text{eau}}}$</div>

---

<p class="ask">Et son unité&nbsp;?</p>
<div class="carte piege fragment fade-up"><span class="ct">La densité n'a pas d'unité&nbsp;!</span>
<p>Mais il faut faire attention à faire correspondre<br>les unités de $\rho$ et de $\rho_{\text{eau}}$.</p></div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="rose" hidden></i>
<img src="/quantite/p-cm.svg" alt="Des morceaux de sucre tombent dans un bécher">
<span class="num">3</span>
<h2>Concentration en masse</h2>
<p>Combien de grammes par litre&nbsp;?</p>
</div>

---

<p>La <span class="imp">concentration en masse $C_m$</span> d'un soluté (espèce chimique dissoute) dans une solution est la masse du soluté par litre de solution.</p>
<div class="formule fragment fade-up">$\displaystyle C_m = \frac{m_{\text{soluté}}}{V_{\text{solution}}}$</div>
<p class="fragment fade-up" style="margin-top:1em">Unité&nbsp;: <span class="unite fragment">$\pu{g*L-1}$</span></p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="rouge" hidden></i>
<img src="/quantite/p-n.svg" alt="Une boîte de douze œufs, et un sac d'une mole">
<span class="num">4</span>
<h2>Quantité de matière</h2>
<p>Compter par paquets</p>
</div>

---

<p>Les <span class="imp">moles</span> sont l'unité de comptage adaptée pour compter des entités microscopiques, comme les atomes ou les molécules, dans un échantillon macroscopique.</p>
<div class="carte fragment fade-up"><p>Dans une mole, il y a environ <span class="imp">$\pu{6,02E23}$</span> entités<br>(602 mille milliards de milliards).</p></div>
<p class="fragment fade-up"><span class="imp">$N_A \approx \pu{6,02E23 mol-1}$</span> est la constante d'Avogadro.</p>

---

<p class="ask">Qu'ont en commun ces huit échantillons&nbsp;?</p>
<img class="photo dessin" style="height:430px" src="/molexemple.png" alt="65,4 g de zinc, 12,0 g de carbone, 24,3 g de magnésium, 63,5 g de cuivre, 32,1 g de soufre, 28,1 g de silicium, 207 g de plomb, 118,7 g d'étain">
<p><span class="corr fragment fade-up">Chacun contient une mole d'atomes.</span></p>

---

{{< slide  background-image="/molexemple2.png" background-size="contain" background-transition="concave">}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="jaune" hidden></i>
<img src="/quantite/p-m.svg" alt="Un sac d'une mole sur une balance qui affiche M">
<span class="num">5</span>
<h2>Masse molaire</h2>
<p>La masse d'un paquet</p>
</div>

---

<p>La <span class="imp">masse molaire atomique $M$</span> d'un élément<br>est la masse d'une mole d'atomes de cet élément.</p>
<p class="fragment fade-up" style="margin-top:1em">Unité de $M$&nbsp;: <span class="fragment"><b>gramme par mole</b> &nbsp;<span class="unite">$\pu{g*mol-1}$</span></span></p>

---

<img class="photo dessin" style="height:540px" src="/molexemple.png" alt="Huit échantillons d'une mole d'atomes, avec leurs masses">

{{%note%}}
Que remarque-t-on sur la classification périodique ? Ce sont les valeurs indiquées !
{{%/note%}}

---

<p>La masse molaire de X s'obtient en multipliant la masse de l'entité $m_{\text{X}}$ par la constante d'Avogadro&nbsp;:</p>
<div class="formule moy">$M(\text{X}) = N_A \times m_{\text{X}}$</div>
<p class="fragment fade-up" style="margin-top:.9em">Mais en pratique, les masses molaires atomiques seront toujours données (à part peut-être les plus courantes, comme celles de l'hydrogène, du carbone et de l'oxygène).</p>

---

<p>La masse molaire atomique est généralement indiquée<br>dans la classification périodique des éléments.</p>
<div class="cases">
<div class="fort">$M(\ce H)$<br><b class="fragment">$\pu{1,0}$</b></div>
<div class="fort">$M(\ce C)$<br><b class="fragment">$\pu{12,0}$</b></div>
<div class="fort">$M(\ce O)$<br><b class="fragment">$\pu{16,0}$</b></div>
<div>$M(\ce{Cl})$<br><b class="fragment">$\pu{35,5}$</b></div>
<div>$M(\ce S)$<br><b class="fragment">$\pu{32,1}$</b></div>
</div>
<p>en <span class="unite">$\pu{g*mol-1}$</span></p>
<p class="petit fragment fade-up">Les trois premières sont à connaître.</p>

---

<div class="cote">
<div>
<p>Les masses molaires des <b>ions monoatomiques</b> se déduisent des masses molaires atomiques&nbsp;:</p>
<div class="calcul">
<p class="fragment fade-up">$M(\ce{H+}) =$ <span class="fragment">$\pu{1,0 g*mol-1}$</span></p>
<p class="fragment fade-up">$M(\ce{Cl-}) =$ <span class="fragment">$\pu{35,5 g*mol-1}$</span></p>
</div>
</div>
<img src="/quantite/magnesium.svg" alt="L'atome de magnésium et l'ion Mg2+, qui a deux électrons de moins" style="width:390px">
</div>

{{%note%}}
Rappel : la masse d'un électron est 2000 fois plus faible que celle d'un nucléon.
{{%/note%}}

---

<p>De même, les masses molaires des <b>molécules</b> et des <b>ions moléculaires</b> se déduisent de celles des atomes qui les constituent&nbsp;:</p>
<div class="cases">
<div><img src="/quantite/m-eau.svg" alt="Molécule d'eau">$\ce{H2O}$</div>
<div><img src="/quantite/m-propane.svg" alt="Molécule de propane">$\ce{C3H8}$</div>
<div><img src="/quantite/m-sulfate.svg" alt="Ion sulfate">$\ce{SO4^2-}$</div>
</div>

---

<div class="calcul">
<p>$M(\ce{H2O}) =$ <span class="fragment">$M(\ce O) + 2 \times M(\ce H)$</span> <span class="fragment">$= \pu{18,0 g*mol-1}$</span></p>
<p>$M(\ce{C3H8}) =$ <span class="fragment">$3 \times M(\ce C) + 8 \times M(\ce H)$</span> <span class="fragment">$= \pu{44,0 g*mol-1}$</span></p>
<p>$M(\ce{SO4^2-}) =$ <span class="fragment">$M(\ce S) + 4 \times M(\ce O)$</span> <span class="fragment">$= \pu{96,1 g*mol-1}$</span></p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/quantite/p-vm.svg" alt="Un ballon d'une mole de gaz occupe le même volume que vingt-quatre briques d'un litre">
<span class="num">6</span>
<h2>Volume molaire</h2>
<p>Le volume d'un paquet de gaz</p>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Même volume, même température, même pression. Lequel de ces deux ballons contient la plus grande quantité de matière&nbsp;?`
    a1=`le ballon d'hélium`
    a2=`le ballon de dioxyde de carbone`
    a3=`autant dans les deux`
    img="/quantite/ballons.svg" alt="Deux ballons de même volume, l'un d'hélium, l'autre de dioxyde de carbone"
    bonne="3"
    expl=`Dans un gaz, les entités sont si éloignées que leur taille ne compte pas&nbsp;: dans les mêmes conditions, même volume, même nombre d'entités. Seules les masses diffèrent.` >}}

{{%note%}}
Conceptions visées : le gaz le plus lourd contient plus de matière ; des molécules plus grosses occupent plus de place, donc il y en a moins.
{{%/note%}}

---

<p>Le <span class="imp">volume molaire</span> d'un gaz<br>est le volume occupé par une mole de ce gaz.</p>
<p class="fragment fade-up" style="margin-top:1em">Unité de $V_m$&nbsp;: <span class="fragment"><b>litre par mole</b> &nbsp;<span class="unite">$\pu{L*mol-1}$</span></span></p>

---

<p>Le volume molaire <b>dépend</b> de la température et de la pression.</p>
<div class="carte piege fragment fade-up"><span class="ct">Il ne dépend pas de la nature du gaz&nbsp;!</span></div>
<div class="fragment fade-up"><img class="dessin" style="width:560px" src="/quantite/trois-ballons.svg" alt="Une mole de dihydrogène, de dioxygène ou de dioxyde de carbone occupe 24 L ; les masses valent 2, 32 et 44 g"></div>

---

<div class="cote">
<div>
<p>À la pression atmosphérique<br>($\pu{1,013 bar}$)&nbsp;:</p>
<ul>
<li>à $\pu{0 °C}$, $V_m = \pu{22,4 L*mol-1}$<br><span class="petit mut">conditions normales de température et de pression (CNTP)</span></li>
<li class="fragment fade-up">à $\pu{20 °C}$, $V_m = \pu{24 L*mol-1}$</li>
</ul>
</div>
<img src="/quantite/deux-temp.svg" alt="Le même ballon occupe 22,4 L à 0 °C et 24 L à 20 °C" style="width:400px">
</div>

---

<p>On peut obtenir le volume molaire d'un gaz<br>par la relation suivante&nbsp;:</p>
<div class="formule fragment fade-up">$\displaystyle V_m = \frac{M}{\rho}$</div>

---

<p class="ask">Pourquoi le résultat ne dépend-il pas du gaz&nbsp;?</p>
<p class="fragment fade-up">À température et pression données, un gaz de masse molaire deux fois plus grande a une masse volumique deux fois plus grande&nbsp;:<br>le rapport est le même pour tous les gaz.</p>
<div class="calcul">
<p class="fragment fade-up">hélium, à $\pu{20 °C}$&nbsp;: $\displaystyle \frac{4{,}0}{0{,}166} \approx \pu{24 L*mol-1}$</p>
<p class="fragment fade-up">dioxyde de carbone, à $\pu{20 °C}$&nbsp;: $\displaystyle \frac{44{,}0}{1{,}83} \approx \pu{24 L*mol-1}$</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/quantite/p-c.svg" alt="Des entités de soluté réparties dans un bécher">
<span class="num">7</span>
<h2>Concentration<br>en quantité de matière</h2>
<p>Combien de moles par litre&nbsp;?</p>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On verse la moitié d'une solution de concentration $C$ dans un second bécher. Quelle y est la concentration&nbsp;?`
    a1=`$\dfrac{C}{2}$`
    a2=`$C$`
    a3=`$2\,C$`
    img="/quantite/moitie.svg" alt="La moitié d'une solution colorée est versée dans un second bécher"
    bonne="2"
    expl=`On a moitié moins de soluté, mais aussi moitié moins de volume&nbsp;: le rapport $\dfrac{n}{V}$ ne change pas. La couleur non plus.` >}}

{{%note%}}
Conception visée : la concentration se partage comme une quantité.
{{%/note%}}

---

<p>On peut définir la <span class="imp">concentration en quantité de matière $C$</span> d'un soluté sur le modèle de la concentration en masse $C_m$&nbsp;:</p>
<div class="formule fragment fade-up">$\displaystyle C = \frac{n_{\text{soluté}}}{V_{\text{solution}}}$</div>
<p class="fragment fade-up" style="margin-top:1em">Unité de $C$&nbsp;: <span class="fragment"><b>mole par litre</b> &nbsp;<span class="unite">$\pu{mol*L-1}$</span></span></p>

{{%note%}}
On dira seulement concentration la plupart du temps puisque l'unité permet de lever toute ambigüité.
{{%/note%}}

---

<p>On note $C_{\text{X}}$ ou $[\text{X}]$ la concentration<br>en quantité de matière d'une espèce X.</p>
<div class="cases fragment fade-up">
<div><b class="imp">$C$</b><small>concentration <b>apportée</b><br>en soluté</small></div>
<div><b class="imp">$[\text{X}]$</b><small>concentration de l'espèce<br><b>dissoute</b>, dans la solution</small></div>
</div>

---

<div class="cote">
<div>
<p>Exemple&nbsp;: on dissout $n = \pu{1,2 mol}$ de chlorure de cuivre(II) $\ce{CuCl2}$ dans de l'eau distillée pour obtenir un volume $V = \pu{0,50 L}$ de solution.</p>
<p class="ask fragment fade-up">Que vaut $C$&nbsp;?</p>
<div class="calcul"><p class="fragment fade-up">$\displaystyle C = \frac{n}{V} = \frac{1{,}2}{0{,}50} = \pu{2,4 mol*L-1}$</p></div>
</div>
<img src="/quantite/fiole-cucl2.svg" alt="Fiole jaugée de 0,50 L contenant 1,2 mol de chlorure de cuivre" style="width:290px">
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Le chlorure de cuivre(II) $\ce{CuCl2}$ s'est entièrement dissous. Que trouve-t-on dans l'eau&nbsp;?`
    a1=`des molécules $\ce{CuCl2}$`
    a2=`autant d'ions $\ce{Cu^2+}$ que d'ions $\ce{Cl-}$`
    a3=`deux fois plus d'ions $\ce{Cl-}$ que d'ions $\ce{Cu^2+}$`
    a4=`des atomes de cuivre et de chlore`
    bonne="3"
    expl=`Le solide est déjà formé d'ions&nbsp;: l'eau les sépare. Chaque motif $\ce{CuCl2}$ libère un ion $\ce{Cu^2+}$ et deux ions $\ce{Cl-}$.` >}}

{{%note%}}
Conceptions visées : le solide ionique reste sous forme de « molécules » dans l'eau ; tous les ions ont la même concentration.
{{%/note%}}

---

<div class="cote">
<div>
<p>Supposons que le sel se dissolve complètement&nbsp;:</p>
<p>$\ce{CuCl2 (s) -> Cu^2+ (aq) + 2 Cl- (aq)}$</p>
<p class="fragment fade-up">Les concentrations en quantité de matière des ions en solution s'écriront alors&nbsp;:</p>
<div class="calcul">
<p class="fragment fade-up">$\ce{[Cu^2+]} = \pu{2,4 mol*L-1}$</p>
<p class="fragment fade-up">$\ce{[Cl-]} = \pu{4,8 mol*L-1}$</p>
</div>
</div>
<img src="/quantite/cucl2.svg" alt="Une solution contenant trois ions cuivre et six ions chlorure" style="width:350px">
</div>

{{%note%}}
On reviendra sur les dissolutions des solides ioniques dans un prochain chapitre
{{%/note%}}

---

<h3>Dissoudre, puis diluer</h3>
{{< youtube-slide id="8du_PjM7CE4" end="1:14" >}}

{{%note%}}
Chaque bille représente 1 mmol. Solide moléculaire (0:10), solide ionique (0:23), dilution (0:45). La vidéo s'arrête avant le titrage.
{{%/note%}}

---

<p>Si on connait la masse de soluté dissoute $m$ dans un volume de solution $V$, on détermine d'abord la quantité de matière dissoute&nbsp;:</p>
<div class="formule moy fragment fade-up">$\displaystyle n = \frac{m}{M}$</div>
<p class="fragment fade-up" style="margin-top:.9em">puis la concentration en quantité de matière&nbsp;:</p>
<div class="formule moy fragment fade-up">$\displaystyle C = \frac{n}{V}$</div>

---

<p>Mais on peut aussi passer de la concentration en masse<br>à la concentration en quantité de matière&nbsp;:</p>
<img class="dessin" style="width:430px" src="/quantite/cm-c.svg" alt="On divise la concentration en masse par la masse molaire pour obtenir la concentration en quantité de matière">
<div class="formule fragment fade-up">$\displaystyle C = \frac{C_m}{M}$</div>

---

<p><a class="bouton" href="https://phet.colorado.edu/sims/html/concentration/latest/concentration_fr.html">Simulation</a></p>
<ul>
<li>Comment varie $C$ si on ouvre le robinet du bas&nbsp;?</li>
<li>Comment augmenter $C$&nbsp;?</li>
<li>Comment diminuer $C$&nbsp;?</li>
<li>Déterminer la masse $m$ de soluté présent.</li>
</ul>

{{%note%}}
On peut afficher la masse en cliquant sur les réglages en bas à droite. Masse molaire du sulfate de cuivre : 159,6 g/mol
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<img src="/quantite/p-bilan.svg" alt="Trois mains levées qui montrent un, deux et trois doigts">
<span class="num">★</span>
<h2>Bilan</h2>
<p>On vote avec les doigts !</p>
</div>

---

{{< qcm-ciel
    q=`De quoi cette couronne est-elle faite&nbsp;?<small>$\rho_{\text{or}} = \pu{19,3 g*cm-3}$<br>$\rho_{\text{argent}} = \pu{10,5 g*cm-3}$<br>$\rho_{\text{fer}} = \pu{7,9 g*cm-3}$</small>`
    a1=`d'or pur`
    a2=`d'argent pur`
    a3=`d'un alliage d'or et d'argent`
    a4=`de fer`
    img="/quantite/archimede.webp" alt="Deux éprouvettes graduées en cL, posées sur des balances : eau seule (65 cL, 770 g), puis eau et couronne (74 cL, 2507 g)" img_clair="true"
    bonne="1"
    expl=`$m = 2507 - 770 = \pu{1737 g}$ et $V = 74 - 65 = \pu{9 cL} = \pu{90 cm3}$, donc $\rho = \dfrac{1737}{90} \approx \pu{19,3 g*cm-3}$<br>Un alliage donnerait une valeur entre 10,5 et 19,3.` >}}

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
    q=`Combien <span class="nb">y a-t-il</span> d'<b>atomes</b> dans $\pu{0,50 mol}$ d'eau $\ce{H2O}$&nbsp;?`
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

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/moles/">Retour au site</a>
