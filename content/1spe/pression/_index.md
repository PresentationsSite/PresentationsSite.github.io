+++
title = "Pression"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/pression/ · Animations : static/js/premiere/pression.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "pression" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/pression/hero.svg" alt="Un plongeur et des bulles qui grossissent en montant">
<h1>Pression</h1>
<p class="sub">Pousser, comprimer, plonger</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/pression/p-gaz.svg" alt="Des molécules dans une boîte">
<span class="num">1</span>
<h2>Un fluide vu de près</h2>
</div>

---

<p class="ask">Qu'ont en commun l'eau et l'air&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/pression/etats.svg" alt="Dans un liquide les molécules se touchent, dans un gaz elles sont écartées"></div>
<p class="fragment fade-up"><span class="imp">Fluide</span>&nbsp;: corps qui coule et n'a pas de forme propre, <span class="corr">liquide</span> ou <span class="corr">gaz</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Un litre d'eau est… qu'un <span class="nb">litre d'air.</span>`
    a1=`2 fois plus lourd`
    a2=`10 fois plus lourd`
    a3=`800 fois plus lourd`
    a4=`un million de fois plus lourd`
    bonne="3"
    expl=`$\pu{1,0 kg}$ contre $\pu{1,2 g}$. Dans l'air, les molécules sont une dizaine de fois plus éloignées que dans l'eau.` >}}

{{%note%}}
Dix fois plus éloignées dans les trois directions : volume mille fois plus grand par molécule.
{{%/note%}}

---

<h3>Trois grandeurs pour des milliards de molécules</h3>
<div><img class="dessin" style="width:980px" src="/pression/trois.svg" alt="Masse volumique, température, pression"></div>
<ul>
<li class="fragment fade-up"><span class="imp">masse volumique</span>&nbsp;: entités proches et lourdes</li>
<li class="fragment fade-up"><span class="imp">température</span>&nbsp;: agitation des entités</li>
<li class="fragment fade-up"><span class="imp">pression</span>&nbsp;: chocs des entités contre les parois</li>
</ul>

---

{{< qcm-ciel tag="À votre avis"
    q=`À 20&nbsp;°C, la vitesse moyenne des molécules de <span class="nb">l'air est voisine de…</span>`
    a1=`5&nbsp;m/s`
    a2=`50&nbsp;m/s`
    a3=`500&nbsp;m/s`
    a4=`5000&nbsp;m/s`
    bonne="3"
    expl=`Environ $\pu{470 m/s}$ pour le diazote. À $\pu{1000 °C}$, presque $\pu{980 m/s}$.` >}}

{{%note%}}
Plus vite que le son. Un parfum met pourtant des minutes à traverser la salle : chaque molécule est déviée des milliards de fois par seconde.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On chauffe un gaz sans changer son volume. <span class="nb">Sa pression…</span>`
    a1=`augmente`
    a2=`diminue`
    a3=`ne change pas`
    bonne="1"
    expl=`Les molécules, plus rapides, frappent plus fort et plus souvent.` >}}

{{%note%}}
L'animation suivante permet de vérifier.
{{%/note%}}

---

<div class="sw" data-w="gaz"></div>

{{%note%}}
Quarante molécules : l'aiguille tremble. Chauffer, puis doubler le nombre de molécules, puis réduire le volume. Trois façons d'augmenter la pression.
{{%/note%}}

---

<p class="ask">Combien de molécules frappent $\pu{1 cm2}$ de vitre<br>chaque seconde&nbsp;?</p>
<p class="formule fragment fade-up">$\approx \pu{3E23}$</p>
<p class="fragment fade-up">Tant de chocs que l'aiguille d'un manomètre ne tremble plus.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/pression/p-force.svg" alt="Forces pressantes autour d’un ballon">
<span class="num">2</span>
<h2>La force pressante</h2>
</div>

---

<p class="ask">Une molécule arrive de biais.<br>Dans quelle direction pousse-t-elle la paroi&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/pression/rebond.svg" alt="Un choc oblique ne pousse la paroi que perpendiculairement"></div>

---

<p class="ask">Dans quelle direction l'eau jaillit-elle&nbsp;?</p>
<img class="ch-photo" data-src="/troustuyau.jpg" alt="Un tuyau percé de trous d’où jaillit l’eau" style="height:440px">
<p class="fragment fade-up"><span class="corr">Perpendiculairement</span> au tuyau, quel que soit le trou.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Quelle flèche représente la force exercée <span class="nb">par l'eau sur la paroi&nbsp;?</span>`
    a1=`la flèche 1`
    a2=`la flèche 2`
    a3=`la flèche 3`
    a4=`la flèche 4`
    img="/pression/q-force.svg" alt="Quatre flèches proposées sur la paroi inclinée d’un récipient d’eau"
    bonne="1"
    expl=`Perpendiculaire à la paroi, du fluide vers la paroi.` >}}

---

<h3>Force pressante</h3>
<ul>
<li class="fragment fade-up">direction&nbsp;: <span class="imp">perpendiculaire</span> à la paroi</li>
<li class="fragment fade-up">sens&nbsp;: du <span class="imp">fluide</span> vers la <span class="imp">paroi</span></li>
</ul>
<div class="fragment fade-up"><img class="dessin" style="width:820px" src="/pression/normales.svg" alt="Les forces pressantes sont perpendiculaires à la paroi"></div>

---

<p class="ask">Et si la surface est deux fois plus grande&nbsp;?</p>
<div><img class="dessin" style="width:860px" src="/pression/surface.svg" alt="Même pression, surface double : force double"></div>
<p class="fragment fade-up">Deux fois plus de chocs&nbsp;: la force est <span class="corr">proportionnelle</span> à la surface.</p>

---

<h3>Pression</h3>
<p class="formule fragment fade-up">$F = P \times S$</p>
<p class="fragment fade-up">$F$ en <span class="corr">newtons</span>, $S$ en <span class="corr">mètres carrés</span>, $P$ en <span class="corr">pascals</span></p>
<p class="fragment fade-up">$\pu{1 Pa} = \pu{1 N/m2}$</p>

{{%note%}}
Coefficient de proportionnalité entre la force et la surface : une force par unité de surface.
{{%/note%}}

---

<h3>D'autres unités</h3>
<table class="sy-t">
<tr><th>hectopascal</th><td>$\pu{1 hPa} = \pu{100 Pa}$</td><td>météo</td></tr>
<tr><th>bar</th><td>$\pu{1 bar} = \pu{E5 Pa}$</td><td>pneus, plongée</td></tr>
<tr><th>atmosphère</th><td>$\pu{1 atm} = \pu{1013 hPa}$</td><td>niveau de la mer</td></tr>
</table>

---

<div><img class="dessin" style="width:1000px" src="/pression/echelle.svg" alt="Quelques pressions sur une échelle où chaque graduation multiplie par dix"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`L'air appuie sur $\pu{1 cm2}$ de votre peau comme <span class="nb">une masse posée de…</span>`
    a1=`1&nbsp;g`
    a2=`10&nbsp;g`
    a3=`100&nbsp;g`
    a4=`1&nbsp;kg`
    bonne="4"
    expl=`La diapo suivante fait le calcul.` >}}

---

<p class="ask">Force exercée par l'air sur $\pu{1 cm2}$&nbsp;?</p>
<p class="fragment fade-up">$\pu{1 cm2} = (\pu{1E-2 m})^2 = \pu{1E-4 m2}$</p>
<p class="formule moy fragment fade-up">$F = \pu{1,013E5 Pa} \times \pu{1E-4 m2} = \pu{10 N}$</p>
<div class="fragment fade-up"><img class="dessin" style="width:620px" src="/pression/kilo.svg" alt="L’air pousse sur 1 cm² comme une masse de 1 kg"></div>

{{%note%}}
Piège : 1 cm² n'est pas 0,01 m².
{{%/note%}}

---

<p class="ask">Dix tonnes sur chaque mètre carré de vitre.<br>Pourquoi ne casse-t-elle pas&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/pression/vitre.svg" alt="Une vitre poussée des deux côtés ne bouge pas ; d’un seul côté, elle cède"></div>

---

{{< youtube-slide id="JsoE4F2Pb20" ratio="4x3" >}}

{{%note%}}
Faire prévoir ce qui va se passer, puis demander qui a écrasé le fût : pas le vide, l'air extérieur.
{{%/note%}}

---

<p class="ask">Magdebourg, vers 1656&nbsp;: seize chevaux<br>contre l'air. Qui gagne&nbsp;?</p>
<div><img class="dessin" style="width:900px" src="/pression/magdebourg.svg" alt="Deux demi-sphères vides d’air, tirées par deux attelages"></div>
<p class="fragment fade-up">Diamètre $\pu{50 cm}$&nbsp;: <span class="nb">$F = P_\text{atm} \times \pi r^2 \approx \pu{2E4 N}$,</span> le poids de <span class="corr">deux tonnes</span>.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/pression/p-seringue.svg" alt="Seringue bouchée que l’on comprime">
<span class="num">3</span>
<h2>La loi de Mariotte</h2>
</div>

---

{{< youtube-slide id="LhDi9r6mmKk" ratio="16x9" start="58" >}}

{{%note%}}
Boyle's law en anglais. La vidéo se suit très bien en vitesse ×2 (réglage du lecteur).
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Seringue bouchée&nbsp;: on divise le volume par deux. <span class="nb">La pression de l'air…</span>`
    a1=`augmente un peu`
    a2=`est doublée`
    a3=`est divisée par deux`
    a4=`est multipliée par quatre`
    img="/pression/q-seringue.svg" alt="Seringue bouchée contenant de l’air"
    bonne="2"
    expl=`Les mêmes molécules, deux fois plus serrées, frappent deux fois plus souvent.` >}}

---

<div><img class="dessin" style="width:1000px" src="/pression/moitie.svg" alt="Volume divisé par deux : deux fois plus de chocs"></div>

---

<div class="sw" data-w="mariotte"></div>

{{%note%}}
Pousser le piston cran par cran : les points s'ajoutent. Surveiller le produit P × V. Passer ensuite à 1/V.
{{%/note%}}

---

<h3>Loi de Mariotte</h3>
<p>Même <span class="imp">quantité de gaz</span>, même <span class="imp">température</span>&nbsp;:</p>
<p class="formule fragment fade-up">$P \times V = \text{constante}$</p>
<p class="formule fragment fade-up">$P_1 V_1 = P_2 V_2$</p>

---

<p class="ask">Comment vérifier la loi sur un graphique&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/pression/courbes.svg" alt="P en fonction de V : une courbe ; P en fonction de 1/V : une droite"></div>

---

<h3>Au laboratoire</h3>
<div><img class="dessin" style="width:860px" src="/pression/tp-mariotte.svg" alt="Seringue reliée à un capteur, un microcontrôleur et un ordinateur"></div>
<p class="fragment fade-up">Pousser <span class="imp">lentement</span>&nbsp;: comprimer un gaz l'échauffe.</p>

{{%note%}}
Utiliser un tuyau court : l'air qu'il contient n'est pas compté dans V. Régler le piston avant de relier au capteur.
{{%/note%}}

---

<p class="ask">Bouteille de $\pu{12 L}$ à $\pu{200 bar}$.<br>Volume de cet air à $\pu{1,0 bar}$&nbsp;?</p>
<p class="fragment fade-up">$V_2 = \dfrac{P_1 V_1}{P_2} = \dfrac{200 \times 12}{1{,}0}$</p>
<p class="formule fragment fade-up">$V_2 = \pu{2,4E3 L}$</p>
<p class="fragment fade-up">Une douzaine de baignoires.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/pression/p-eau.svg" alt="Forces plus grandes en profondeur">
<span class="num">4</span>
<h2>La statique des fluides</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Deux récipients remplis à la même hauteur. La pression au fond est <span class="nb">la plus grande…</span>`
    a1=`dans A`
    a2=`dans B`
    a3=`égale dans les deux`
    a4=`on ne peut pas savoir`
    img="/pression/q-vases.svg" alt="Deux récipients A, large, et B, étroit, remplis à la même hauteur"
    bonne="3"
    expl=`Seule compte la hauteur d'eau. La largeur n'intervient pas.` >}}

{{%note%}}
Beaucoup répondent A : « plus d'eau, donc plus lourd ». Plus lourd, oui, mais réparti sur une surface plus grande. L'animation tranche.
{{%/note%}}

---

<div class="sw" data-w="plonge"></div>

{{%note%}}
Promener la sonde à une même profondeur : rien ne change. Changer la forme de la cuve : rien ne change. Changer le liquide : la pente change.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Un tube plein d'eau est percé de trous <span class="nb">à différentes hauteurs. Le jet le plus rapide sort…</span>`
    a1=`du trou du haut`
    a2=`du trou du milieu`
    a3=`du trou du bas`
    a4=`ils sont identiques`
    bonne="3"
    expl=`Plus bas, l'eau est à plus grande pression&nbsp;: elle est poussée plus fort.` >}}

---

{{< youtube-slide id="K5g6P8-GmBg" ratio="16x9" >}}

---

<p class="ask">Une colonne d'eau au milieu de l'eau&nbsp;:<br>pourquoi ne tombe-t-elle pas&nbsp;?</p>
<div><img class="dessin" style="width:860px" src="/pression/colonne.svg" alt="Une colonne d’eau immobile et les forces qu’elle subit"></div>

---

<h3>L'eau du dessous porte tout le reste</h3>
<div class="calcul" style="font-size:1em">
<p class="fragment fade-up">$P_2 S = P_1 S + m g$</p>
<p class="fragment fade-up">$P_2 S = P_1 S + \rho S h\,g$</p>
<p class="fragment fade-up">$P_2 = P_1 + \rho g h$</p>
</div>
<p class="fragment fade-up">La surface $S$ a <span class="corr">disparu</span>.</p>

{{%note%}}
m = ρ × volume = ρ S h.
{{%/note%}}

---

<h3>Loi fondamentale de la statique des fluides</h3>
<p class="formule fragment fade-up">$P_2 - P_1 = \rho g (z_1 - z_2)$</p>
<p class="fragment fade-up">Fluide <span class="imp">incompressible</span> et au <span class="imp">repos</span>.</p>
<p class="fragment fade-up">$P$ en <span class="corr">Pa</span> &emsp; $z$ en <span class="corr">m</span> &emsp; $\rho$ en <span class="corr">$\pu{kg/m3}$</span> &emsp; $g$ en <span class="corr">$\pu{N/kg}$</span></p>

{{%note%}}
Pourquoi « fluide incompressible » plutôt que « liquide » ? Sur une petite hauteur, l'air aussi peut être considéré comme incompressible : sa masse volumique varie très peu.
{{%/note%}}

---

<div><img class="dessin" style="width:860px" src="/pression/loi.svg" alt="Axe des altitudes vers le haut, pression croissante vers le bas"></div>
<p class="fragment fade-up">Indices <span class="imp">inversés</span>&nbsp;: plus bas, la pression est plus grande.</p>

---

<p class="ask">Pression à $\pu{20 m}$ de profondeur&nbsp;?</p>
<p class="fragment fade-up">$z_1 = 0$ &emsp; $P_1 = \pu{1,013E5 Pa}$ &emsp; $z_2 = \pu{-20 m}$</p>
<p class="fragment fade-up">$P_2 = P_1 + \rho g (z_1 - z_2)$</p>
<p class="formule fragment fade-up">$P_2 = \pu{3,0E5 Pa}$</p>
<p class="fragment fade-up">Dans l'eau, 10&nbsp;m de plus ajoutent environ <span class="corr">1&nbsp;bar</span>.</p>

{{%note%}}
1,013e5 + 1000 × 9,81 × 20 = 2,98e5 Pa.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Classer les pressions aux <span class="nb">points A, B et C.</span>`
    a1=`$P_A = P_B < P_C$`
    a2=`$P_A < P_B < P_C$`
    a3=`$P_B < P_A < P_C$`
    a4=`$P_A = P_B = P_C$`
    img="/pression/q-points.svg" alt="Trois points A, B et C dans une piscine"
    bonne="1"
    expl=`A et B sont à la même altitude, dans la même eau au repos.` >}}

---

<div><img class="dessin" style="width:980px" src="/pression/vases.svg" alt="Vases communicants : même niveau, même pression au fond"></div>

---

<p class="ask">Pourquoi un barrage est-il plus épais en bas&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/pression/barrage.svg" alt="La poussée de l’eau grandit avec la profondeur"></div>

---

<h3>Au laboratoire</h3>
<div><img class="dessin" style="width:860px" src="/pression/tp-statique.svg" alt="Tube plongé dans une éprouvette, relié à un capteur de pression"></div>

{{%note%}}
Mesurer h jusqu'au niveau de l'eau dans le tube. Pente attendue : 9,81 × 10³ Pa/m.
{{%/note%}}

---

<p class="ask">Que devient le volume d'un ballon qu'on descend&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:820px" src="/pression/plongeur.svg" alt="Volume divisé par 2 à 10 m, par 3 à 20 m, par 4 à 30 m"></div>

{{%note%}}
Un plongeur qui a respiré de l'air au fond doit souffler en remontant : c'est près de la surface que le volume varie le plus vite.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/pression/p-paille.svg" alt="Un verre et une paille">
<span class="num">5</span>
<h2>L'océan d'air</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Quand on boit à la paille, qu'est-ce qui fait <span class="nb">monter la boisson&nbsp;?</span>`
    a1=`la bouche l'attire`
    a2=`l'air extérieur la pousse`
    a3=`le vide l'aspire`
    a4=`les parois la retiennent`
    bonne="2"
    expl=`La bouche ne fait que retirer l'air de la paille.` >}}

---

<div><img class="dessin" style="width:900px" src="/pression/paille.svg" alt="Boire à la paille : la bouche retire l’air, l’atmosphère pousse la boisson"></div>

---

{{< youtube-slide id="GgBE8_SyQCU" ratio="4x3" >}}

---

<p class="ask">Que vaut la pression en haut du tube&nbsp;?</p>
<p class="ask fragment fade-up">Comment évolue-t-elle le long du tube&nbsp;?</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Avec une pompe parfaite placée en haut d'un tuyau, l'eau peut <span class="nb">monter jusqu'à…</span>`
    a1=`1&nbsp;m`
    a2=`10&nbsp;m`
    a3=`100&nbsp;m`
    a4=`aussi haut qu'on veut`
    bonne="2"
    expl=`Même en retirant tout l'air, la poussée de l'atmosphère ne soutient pas davantage.` >}}

---

<div class="sw" data-w="paille"></div>

{{%note%}}
Pomper jusqu'au bout avec l'eau, puis avec le mercure : c'est le baromètre de Torricelli. Refaire à l'Everest, puis sur la Lune.
{{%/note%}}

---

<p class="ask">Hauteur maximale&nbsp;?</p>
<p class="fragment fade-up">$P_\text{atm} = 0 + \rho g h_\text{max}$</p>
<p class="formule fragment fade-up">$h_\text{max} = \dfrac{P_\text{atm}}{\rho g} = \pu{10,3 m}$</p>
<p class="fragment fade-up">Avec du mercure&nbsp;: <span class="corr">$\pu{76 cm}$</span>.</p>

---

{{< youtube-slide id="EkDhlzA-lwI" ratio="16x9" >}}

{{%note%}}
Quelle est l'erreur à 3'23'' ?
{{%/note%}}

---

<p class="ask">Alors comment l'eau atteint-elle<br>le sommet d'un arbre de cent mètres&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:860px" src="/pression/arbre.svg" alt="L’eau est tirée par les feuilles : les molécules se tiennent entre elles"></div>

---

{{< youtube-slide id="EV0E3pNkiDI" ratio="16x9" >}}

---

<p class="ask">Pourquoi l'eau s'arrête-t-elle de couler&nbsp;?</p>
<video class="ch-photo" data-src="https://coursphychi.github.io/faucet.mp4" controls playsinline style="height:470px" aria-label="Bouteille percée d’une paille jaune ; l’eau coule quand on relève la paille bleue"></video>

---

<div><img class="dessin" style="width:980px" src="/pression/robinet.svg" alt="La paille bleue au niveau de la jaune : l’eau ne coule pas ; relevée : l’eau coule"></div>

{{%note%}}
L'air n'entre que par la paille du bouchon. À son extrémité, la pression vaut P_atm ; plus bas, elle est plus grande.
{{%/note%}}

---

<p class="ask">Une fontaine qui jaillit plus haut que son réservoir&nbsp;?</p>
<p>La fontaine de Héron</p>

---

{{< youtube-slide id="-Zq_fmPz9IU" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

{{< qcm-ciel
    q=`La pression d'un gaz traduit… <span class="nb">sur les parois.</span>`
    a1=`le poids de ses molécules`
    a2=`les chocs de ses molécules`
    a3=`la taille de ses molécules`
    a4=`l'attraction de ses molécules`
    bonne="2"
    expl=`Plus de chocs, ou des chocs plus violents&nbsp;: la pression augmente.` >}}

---

{{< qcm-ciel
    q=`La force pressante exercée par un fluide est… <span class="nb">à la paroi.</span>`
    a1=`parallèle`
    a2=`perpendiculaire`
    a3=`inclinée de 45°`
    a4=`opposée`
    bonne="2"
    expl=`Et dirigée du fluide vers la paroi.` >}}

---

{{< qcm-ciel
    q=`$\pu{2,0 bar}$ sur $\pu{10 cm2}$. La force pressante <span class="nb">vaut…</span>`
    a1=`20&nbsp;N`
    a2=`200&nbsp;N`
    a3=`2000&nbsp;N`
    a4=`$\pu{2E5 N}$`
    bonne="2"
    expl=`$2{,}0 \times 10^5 \times 10 \times 10^{-4} = \pu{200 N}$` >}}

---

{{< qcm-ciel
    q=`La même force s'exerce sur une surface <span class="nb">trois fois plus petite. La pression est…</span>`
    a1=`divisée par 3`
    a2=`multipliée par 3`
    a3=`inchangée`
    a4=`divisée par 9`
    bonne="2"
    expl=`$P = \dfrac{F}{S}$` >}}

---

{{< qcm-ciel
    q=`De l'air passe de 60&nbsp;mL à 20&nbsp;mL, à température constante. <span class="nb">Sa pression passe de 1000&nbsp;hPa à…</span>`
    a1=`333&nbsp;hPa`
    a2=`1040&nbsp;hPa`
    a3=`3000&nbsp;hPa`
    a4=`9000&nbsp;hPa`
    bonne="3"
    expl=`Volume divisé par 3, pression multipliée par 3.` >}}

---

{{< qcm-ciel
    q=`Pour vérifier la loi de Mariotte avec une droite, <span class="nb">on trace…</span>`
    a1=`$P$ en fonction de $V$`
    a2=`$P$ en fonction de $1/V$`
    a3=`$V$ en fonction de $P$`
    a4=`$PV$ en fonction de $1/P$`
    bonne="2"
    expl=`$P$ est proportionnelle à $1/V$.` >}}

---

{{< qcm-ciel
    q=`Quel point est à la plus <span class="nb">grande pression&nbsp;?</span>`
    a1=`A`
    a2=`B`
    a3=`C`
    a4=`ils sont à égalité`
    img="/pression/q-points.svg" alt="Trois points A, B et C dans une piscine"
    bonne="3"
    expl=`C est le plus bas.` >}}

---

{{< qcm-ciel
    q=`À 40&nbsp;m sous la mer, la pression <span class="nb">est voisine de…</span>`
    a1=`1&nbsp;bar`
    a2=`4&nbsp;bar`
    a3=`5&nbsp;bar`
    a4=`40&nbsp;bar`
    bonne="3"
    expl=`Quatre bars pour l'eau, un pour l'air.` >}}

---

{{< qcm-ciel
    q=`La loi $P_2 - P_1 = \rho g (z_1 - z_2)$ ne permet pas de calculer la pression <span class="nb">en haut de l'Everest, car…</span>`
    a1=`l'air est compressible`
    a2=`l'air n'est pas un fluide`
    a3=`$g$ y est nulle`
    a4=`il y fait trop froid`
    bonne="1"
    expl=`La masse volumique de l'air diminue avec l'altitude.` >}}

---

{{< qcm-ciel
    q=`Une ventouse tient au mur <span class="nb">grâce à…</span>`
    a1=`la colle`
    a2=`l'attraction du vide`
    a3=`la poussée de l'air extérieur`
    a4=`l'électricité statique`
    bonne="3"
    expl=`On a chassé l'air entre la ventouse et le mur.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/pression/">Retour au site</a>
