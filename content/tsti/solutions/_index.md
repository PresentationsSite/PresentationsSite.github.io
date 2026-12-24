+++
title = "Solutions"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/solutions/ ; animations : static/js/sti2d/solutions.js -->

{{< sti2d-scripts "solutions" "matiere" >}}

{{< titre titre="Solutions" sous="Compter, dissoudre, diluer" dessin="solutions/hero" l="430" >}}

---

{{%section%}}

{{< partie n="1" titre="Compter en moles" sous="De la balance au nombre de molécules" dessin="solutions/p1" l="860" >}}

---

<h3>Compter sans compter</h3>

<p class="ask">Combien de grains de riz dans une poignée ?</p>

{{< dessin "solutions/riz" 860 "fragment" >}}

<p class="fragment">On pèse le tout, puis on divise par la masse d'un grain.</p>

---

<h3>La mole</h3>

<p>Les atomes sont trop petits pour être comptés un par un.<br>On les compte par <span class="imp">paquets</span>.</p>
<p class="formule fragment">1 mol = $\pu{6,02E23}$ entités</p>
<p class="fragment">Pourquoi ce nombre-là ?</p>
<p class="fragment">Parce qu'une mole de <span class="imp">nucléons</span> pèse <span class="corr">1 g</span></p>

{{%note%}}
602 mille milliards de milliards. Le proton et le neutron ont pratiquement la même masse, $1{,}67\times10^{-24}$ g ; l'inverse vaut $6\times10^{23}$.
{{%/note%}}

---

<h3>Masse molaire d'un atome</h3>

<p>Presque toute la masse est dans le noyau : il suffit de compter les nucléons.</p>

{{< dessin "solutions/atomes" 960 "fragment" >}}

---

{{< qcm-sti
    q=`Quelle est la masse molaire de l'eau, H<sub>2</sub>O ?`
    a1=`17 g·mol<sup>−1</sup>`
    a2=`18 g·mol<sup>−1</sup>`
    a3=`33 g·mol<sup>−1</sup>`
    a4=`3 g·mol<sup>−1</sup>`
    bonne="2"
    expl=`2 × 1 + 16 = 18 : on ajoute les masses des atomes de la molécule.` >}}

---

<h3>De la masse à la quantité de matière</h3>

<div class="cote egal">
<div>
<p>Une mole d'eau pèse 18 g.<br>Dans 54 g d'eau, il y a donc</p>
<p class="fragment">$\dfrac{54}{18} = 3$ moles</p>
</div>
<div class="fragment">
<p class="formule">$n = \dfrac{m}{M}$</p>
<div class="leg">
<span>$n$</span><span>quantité de matière</span><span>mol</span>
<span>$m$</span><span>masse</span><span>g</span>
<span>$M$</span><span>masse molaire</span><span>g·mol<sup>−1</sup></span>
</div>
</div>
</div>

---

{{< anim "mole" >}}

{{%note%}}
Même nombre d'entités, masses et volumes différents : comparer 1 mol de fer et 1 mol d'eau.
{{%/note%}}

---

<h3>Du volume à la masse</h3>

<p>Pour l'eau, tout est simple :</p>

{{< dessin "solutions/volumes" 1000 >}}

---

<h3>Pour un autre corps que l'eau</h3>

<div class="deux">
<p class="formule">$m = \rho \times V$</p>
<div class="leg">
<span>$m$</span><span>masse</span><span>kg</span>
<span>$\rho$</span><span>masse volumique</span><span>kg·m<sup>−3</sup></span>
<span>$V$</span><span>volume</span><span>m<sup>3</sup></span>
</div>
</div>
<p class="fragment">Densité : combien de fois plus lourd que l'eau, à volume égal ?</p>
<p class="formule moy fragment">$d = \dfrac{\rho}{\rho_\text{eau}}$ <span class="petit">&nbsp; sans unité</span></p>
<p class="fragment petit">Fer : $\rho = \pu{7,9E3 kg*m-3}$, donc $d = 7{,}9$</p>

---

<h3>Un verre d'eau</h3>

<div class="cote">
<div>
<p class="ask">Combien de moles d'eau dans ce verre ?</p>
<div class="calcul fragment">
<p>20 cL = 200 mL → 200 g</p>
<p>$n = \dfrac{m}{M} = \dfrac{200}{18}$</p>
<p>$n \approx \pu{11 mol}$</p>
</div>
</div>
{{< dessin "solutions/verre" 300 >}}
</div>

{{%note%}}
Soit $6{,}7\times10^{24}$ molécules : bien plus que de verres d'eau dans tous les océans (environ $7\times10^{21}$).
{{%/note%}}

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Concentration" sous="Combien de soluté dans chaque litre" dessin="solutions/p2" l="860" >}}

---

<h3>Quatre béchers</h3>

<img class="cadre-img" src="/diffconc.png" alt="Quatre béchers de sulfate de cuivre, du bleu pâle au bleu profond" style="width:640px">

<p class="ask">Même solvant, même soluté, même volume : qu'est-ce qui change ?</p>
<p class="fragment">La <span class="imp">quantité de soluté</span> dissoute. Le dernier est <span class="corr">saturé</span> : le solide ne se dissout plus.</p>

---

<h3>Soluté, solvant, solution</h3>

{{< anim "conc" >}}

---

{{< qcm-sti
    q=`On ajoute de l'eau dans un sirop. Qu'est-ce qui ne change pas ?`
    a1=`la concentration en sucre`
    a2=`la masse de sucre`
    a3=`la couleur`
    a4=`le volume`
    bonne="2"
    expl=`Le sucre se répartit dans un plus grand volume, mais il n'en disparaît pas un grain.` >}}

---

<h3>Concentration massique</h3>

<div class="deux">
<p class="formule">$C_m = \dfrac{m}{V}$</p>
<div class="leg">
<span>$m$</span><span>masse de <b>soluté</b></span><span>g</span>
<span>$V$</span><span>volume de la <b>solution</b></span><span>L</span>
<span>$C_m$</span><span>concentration massique</span><span>g·L<sup>−1</sup></span>
</div>
</div>
<p class="fragment">Eau de mer : 35 g de sel par litre. Dans 200 mL ?</p>
<p class="fragment">$m = C_m \times V = 35 \times 0{,}200 = \pu{7,0 g}$</p>

---

<h3>Concentration molaire</h3>

<div class="deux">
<p class="formule">$C = \dfrac{n}{V}$</p>
<div class="leg">
<span>$n$</span><span>quantité de soluté</span><span>mol</span>
<span>$V$</span><span>volume de la solution</span><span>L</span>
<span>$C$</span><span>concentration molaire</span><span>mol·L<sup>−1</sup></span>
</div>
</div>
<p class="fragment">Pour les ions, on écrit aussi $[\ce{Na+}]$.</p>
<p class="fragment">D'où la quantité de soluté dans un volume $V$ :</p>
<p class="formule moy fragment">$n = C \times V$</p>

---

<h3>D'une concentration à l'autre</h3>

<p>Un litre de solution contient $C$ moles de soluté.<br>Chaque mole pèse $M$ grammes.</p>
<p class="formule fragment">$C_m = C \times M$</p>
<p class="fragment">Sel, $C = \pu{0,10 mol*L-1}$ et $M = \pu{58,5 g*mol-1}$ :<br>$C_m = 0{,}10 \times 58{,}5 = \pu{5,9 g*L-1}$</p>

---

<h3>Deux grandeurs en g/L, deux idées différentes</h3>

{{< dessin "solutions/cmrho" 860 >}}

<p class="fragment">Eau de mer : $C_m = \pu{35 g*L-1}$, mais $\rho = \pu{1025 g*L-1}$</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Dissolution" sous="Partir d'un solide" dessin="solutions/p3" l="860" >}}

---

<h3>Quelle masse peser ?</h3>

<p>On veut 100 mL d'eau salée à $C = \pu{1,00 mol*L-1}$.<br>$M(\ce{NaCl}) = \pu{58,5 g*mol-1}$</p>
<div class="calcul">
<p class="fragment">Combien de moles ? &nbsp; $n = C \times V = 1{,}00 \times 0{,}100 = \pu{0,100 mol}$</p>
<p class="fragment">Quelle masse ? &nbsp; $m = n \times M = 0{,}100 \times 58{,}5 = \pu{5,85 g}$</p>
</div>
<p class="formule moy fragment">$m = C \times V \times M$</p>

---

<h3>Protocole de dissolution</h3>

<div class="etapes">
<div><span class="no">1</span>{{< dessin "solutions/dis1" 190 >}}<div>Peser le soluté</div></div>
<div><span class="no">2</span>{{< dessin "solutions/dis2" 190 >}}<div>Le verser dans la <b>fiole jaugée</b>, rincer l'entonnoir</div></div>
<div><span class="no">3</span>{{< dessin "solutions/dis3" 190 >}}<div>Remplir d'eau distillée aux trois quarts</div></div>
<div><span class="no">4</span>{{< dessin "solutions/dis4" 190 >}}<div>Boucher et agiter jusqu'à dissolution complète</div></div>
<div><span class="no">5</span>{{< dessin "solutions/dis5" 190 >}}<div>Compléter au <b>trait de jauge</b>, homogénéiser</div></div>
</div>

---

{{< qcm-sti
    q=`Pourquoi ne pas remplir la fiole jusqu'au trait dès l'étape 3 ?`
    a1=`l'eau déborderait en agitant`
    a2=`on ne pourrait plus agiter, et le volume change pendant la dissolution`
    a3=`le verre pourrait casser`
    a4=`pour économiser l'eau distillée`
    bonne="2"
    col="1"
    expl=`Le trait repère le volume de la solution terminée : on ajuste donc en dernier.` >}}

---

<h3>Lire le trait de jauge</h3>

{{< dessin "solutions/menisque" 940 >}}

<p>Œil à hauteur du trait, <span class="imp">bas du ménisque</span> sur le trait.</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Dilution" sous="Partir d'une solution trop concentrée" dessin="solutions/p4" l="860" >}}

---

<h3>Ce que l'on prélève se retrouve</h3>

{{< dessin "solutions/merefille" 940 >}}

<p class="fragment">La quantité de soluté est la même dans la pipette et dans la fiole.</p>

---

{{< anim "dilution" >}}

---

<h3>Facteur de dilution</h3>

<p>La quantité prélevée se conserve : $\;C_\text{mère} \times V_\text{pipette} = C_\text{fille} \times V_\text{fiole}$</p>
<p class="formule fragment">$X = \dfrac{C_\text{mère}}{C_\text{fille}} = \dfrac{V_\text{fiole}}{V_\text{pipette}}$</p>
<p class="fragment">Diluer 10 fois : la fiole contient 10 fois le volume de la pipette.</p>

---

<h3>Choisir la verrerie</h3>

<p class="ask">On veut diluer 5 fois une solution. Quel matériel prendre ?</p>

<div style="position:relative;width:600px;margin:0 auto" class="cadre-img"><img src="/verrerie.png" alt="Verrerie disponible" style="width:100%;display:block"><img class="fragment" src="/verreriecorr.png" alt="Pipette et fiole à choisir" style="position:absolute;inset:10px;width:calc(100% - 20px)"></div>

---

<h3>Protocole de dilution</h3>

<div class="etapes">
<div><span class="no">1</span>{{< dessin "solutions/dil1" 190 >}}<div>Prélever la solution mère à la <b>pipette jaugée</b></div></div>
<div><span class="no">2</span>{{< dessin "solutions/dil2" 190 >}}<div>Verser dans la <b>fiole jaugée</b></div></div>
<div><span class="no">3</span>{{< dessin "solutions/dil3" 190 >}}<div>Remplir d'eau distillée aux trois quarts</div></div>
<div><span class="no">4</span>{{< dessin "solutions/dil4" 190 >}}<div>Boucher et agiter</div></div>
<div><span class="no">5</span>{{< dessin "solutions/dil5" 190 >}}<div>Compléter au <b>trait de jauge</b>, homogénéiser</div></div>
</div>

---

{{< youtube-slide id="8du_PjM7CE4" ratio="16x9" >}}

---

{{< qcm-sti
    q=`On veut 100 mL d'une solution à 0,020 mol·L<sup>−1</sup> à partir d'une solution à 0,10 mol·L<sup>−1</sup>. Quel volume prélever ?`
    a1=`5,0 mL`
    a2=`10 mL`
    a3=`20 mL`
    a4=`50 mL`
    bonne="3"
    expl=`X = 0,10 ÷ 0,020 = 5, donc V<sub>pipette</sub> = 100 ÷ 5 = 20 mL.` >}}

---

<h3>D'une grandeur à l'autre</h3>

{{< dessin "solutions/carte" 1080 >}}

{{%/section%}}

---

{{< fin "rappelschimie" >}}
