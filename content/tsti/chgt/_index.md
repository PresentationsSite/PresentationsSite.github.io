+++
title = "Changements d'état"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/chgt/ ; animations : static/js/sti2d/chgt.js -->

{{< sti2d-scripts "chgt" "matiere" >}}

{{< titre titre="Changements<br>d'état" sous="Où passe l'énergie quand la température ne monte plus ?" dessin="chgt/hero" l="500" >}}

---

{{%section%}}

{{< partie n="1" titre="Température et énergie interne" sous="Des molécules qui s'agitent et s'attirent" dessin="chgt/p1" >}}

---

<h3>La température mesure l'agitation</h3>

{{< anim "agite" >}}

---

<h3>Le zéro absolu</h3>

{{< dessin "chgt/kelvin" 1060 >}}

<p class="formule moy fragment">$T(\pu{K}) = \theta(\pu{°C}) + 273$</p>
<p class="fragment petit">Un écart de 1 K est un écart de 1 °C.</p>

{{%note%}}
Plus précisément 273,15.
{{%/note%}}

---

<h3>Énergie interne</h3>

{{< dessin "chgt/interne" 1040 >}}

---

<h3>Chauffer sans changer d'état</h3>

<div class="deux">
<p class="formule">$\Delta U = m\,c\,\Delta\theta$</p>
<div class="leg">
<span>$m$</span><span>masse</span><span>kg</span>
<span>$c$</span><span>capacité thermique massique</span><span>J·kg<sup>−1</sup>·K<sup>−1</sup></span>
<span>$\Delta\theta$</span><span>variation de température</span><span>K ou °C</span>
</div>
</div>
<p class="fragment">1 L d'eau, de 20 °C à 100 °C, avec $c = \pu{4180 J*kg-1*K-1}$ :</p>
<p class="fragment">$\Delta U = 1{,}0 \times 4180 \times 80 = \pu{3,3E5 J} = \pu{330 kJ}$</p>

---

<h3>Six changements d'état</h3>

{{< dessin "chgt/noms" 1010 >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Énergie de changement d'état" sous="Une expérience au micro-ondes" dessin="chgt/p2" >}}

---

<h3>Un kilogramme de glace au micro-ondes</h3>

<p>1,0 kg de glace sort du congélateur.<br>Le four lui apporte 800 W.</p>
<p class="ask">À quoi ressemble la courbe de la température en fonction du temps ?</p>
<p class="fragment">Tracer une prévision, de −18 °C jusqu'à la vapeur.</p>

---

{{< anim "chauffe" >}}

{{%note%}}
Glace : 47 s ; fusion : 7 min ; eau liquide : 8 min 40 ; vaporisation : 47 min.
{{%/note%}}

---

<h3>Deux paliers</h3>

<p>Pendant un changement d'état, l'énergie arrive toujours,<br>mais la température <span class="imp">ne bouge plus</span>.</p>
<p class="fragment">L'énergie sert à <span class="corr">séparer les molécules</span>, pas à les agiter.</p>

---

<h3>Énergie massique de changement d'état</h3>

<p>C'est l'énergie à fournir pour faire changer d'état <span class="imp">1 kg</span> du corps.</p>
<p class="formule fragment">$\Delta E = m \times l$</p>
<div class="leg fragment">
<span>$l_\text{fus}$</span><span>énergie massique de fusion</span><span>J·kg<sup>−1</sup></span>
<span>$l_\text{vap}$</span><span>énergie massique de vaporisation</span><span>J·kg<sup>−1</sup></span>
</div>
<p class="fragment">Eau : &nbsp; $l_\text{fus} = \pu{334 kJ*kg-1}$ &nbsp; et &nbsp; $l_\text{vap} = \pu{2,26E3 kJ*kg-1}$</p>

{{%note%}}
On parle aussi d'enthalpie massique ou de chaleur latente ; notations $l$, $L$, $\Delta h$, $h$, $H$.
{{%/note%}}

---

<h3>Retrouver la durée des paliers</h3>

<p>Un kilogramme d'eau reçoit 800 J par seconde.</p>
<div class="calcul">
<p class="fragment">Fusion : &nbsp; $\Delta t = \dfrac{334\times10^{3}}{800} = \pu{418 s} \approx \pu{7 min}$</p>
<p class="fragment">Vaporisation : &nbsp; $\Delta t = \dfrac{2{,}26\times10^{6}}{800} = \pu{2825 s} \approx \pu{47 min}$</p>
</div>

---

{{< qcm-sti
    q=`Qu'est-ce qui demande le plus d'énergie ?`
    a1=`faire fondre 1 kg de glace à 0 °C`
    a2=`chauffer 1 kg d'eau de 0 à 100 °C`
    a3=`vaporiser 1 kg d'eau à 100 °C`
    a4=`les trois à égalité`
    bonne="3"
    expl=`334 kJ, 418 kJ, 2 260 kJ : la vaporisation coûte plus de cinq fois le chauffage complet.` >}}

---

<h3>Mesurer l<sub>fus</sub> avec des glaçons</h3>

{{< dessin "chgt/calo" 940 >}}

<p class="petit">$c_\text{glace} = \pu{2,1 kJ*kg-1*K-1}$ &nbsp; $c_\text{eau} = \pu{4,2 kJ*kg-1*K-1}$ &nbsp; Le calorimètre n'échange rien.</p>

{{%note%}}
Calorimètre idéal : on néglige sa capacité thermique (que l'on pourrait mesurer en y versant de l'eau chaude) et les transferts vers l'extérieur.
{{%/note%}}

---

<h3>L'énergie perdue par l'eau est gagnée par la glace</h3>

<div class="calcul" style="font-size:.88em">
<p class="fragment">Cédée par l'eau : &nbsp; $0{,}400 \times 4{,}2 \times (20{,}0 - 7{,}9) = \pu{20,3 kJ}$</p>
<p class="fragment">Glace, de −5,0 à 0 °C : &nbsp; $0{,}055 \times 2{,}1 \times 5{,}0 = \pu{0,58 kJ}$</p>
<p class="fragment">Eau fondue, de 0 à 7,9 °C : &nbsp; $0{,}055 \times 4{,}2 \times 7{,}9 = \pu{1,82 kJ}$</p>
<p class="fragment">Reste pour la fusion : &nbsp; $20{,}3 - 0{,}58 - 1{,}82 = \pu{17,9 kJ}$</p>
</div>
<p class="formule moy fragment">$l_\text{fus} = \dfrac{17{,}9}{0{,}055} \approx \pu{3,3E2 kJ*kg-1}$</p>

---

<h3>Froid en sortant de l'eau</h3>

<div class="cote">
<div>
<p>Pour s'évaporer, l'eau prend de l'énergie à la peau.</p>
<p class="fragment">Changement d'état <span class="imp">endothermique</span> : il absorbe de l'énergie.</p>
<p class="fragment petit">Fusion, vaporisation, sublimation.</p>
</div>
{{< dessin "chgt/peau" 520 >}}
</div>

---

{{< youtube-slide id="YtsBFn2tv1o" ratio="16x9" >}}

{{%note%}}
Même principe pour rafraîchir une boisson entourée d'un linge mouillé, au soleil et au vent.
{{%/note%}}

---

<h3>Et dans l'autre sens ?</h3>

<p>Pour vaporiser 1 kg d'eau, on a fourni 2 260 kJ.</p>
<p class="ask">Que deviennent-ils quand la vapeur se liquéfie ?</p>
<p class="fragment">Ils sont <span class="corr">rendus</span> : le changement d'état est <span class="imp">exothermique</span>.</p>
<p class="fragment petit">Liquéfaction, solidification, condensation.</p>

---

<h3>Chaudière à condensation</h3>

{{< dessin "chgt/chaudiere" 1080 >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Ce qui retient les molécules" sous="Les liaisons hydrogène" dessin="chgt/p3" >}}

---

<h3>Une molécule chargée aux extrémités</h3>

<div class="cote">
<div>
<p>L'oxygène attire les électrons plus fort que l'hydrogène : il est plus <span class="imp">électronégatif</span>.</p>
<p class="fragment">Côté oxygène, un excès de charge négative ; côté hydrogène, un excès positif.</p>
<p class="fragment">Le + d'une molécule attire le − de sa voisine : c'est la <span class="corr">liaison hydrogène</span></p>
</div>
{{< dessin "chgt/liaisonh" 600 >}}
</div>

---

<h3>Changer d'état, c'est rompre des liaisons</h3>

{{< dessin "chgt/compteliaisons" 1060 >}}

<p class="fragment">La fusion rompt peu de liaisons, la vaporisation les rompt toutes :<br>$l_\text{vap}$ est bien plus grande que $l_\text{fus}$.</p>

---

{{< youtube-slide id="aZ8JxFwR_nY" ratio="16x9" >}}

---

{{< youtube-slide id="UukRgqzk-KE" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Diagramme d'état (P, T)" sous="La pression compte aussi" dessin="chgt/p4" >}}

---

{{< anim "diag" >}}

{{%note%}}
Le point se déplace à la souris. Everest : l'eau bout vers 71 °C ; autocuiseur (1,8 bar) : 117 °C ; Mars : pas d'eau liquide.
{{%/note%}}

---

{{< qcm-sti
    q=`Au sommet de l'Everest, les pâtes cuisent moins vite dans l'eau bouillante. Pourquoi ?`
    a1=`l'air y est plus froid`
    a2=`l'eau y bout à une température plus basse`
    a3=`l'eau y bout à une température plus haute`
    a4=`l'eau ne peut pas y bouillir`
    bonne="2"
    expl=`Pression plus faible, ébullition vers 71 °C : l'eau ne peut pas dépasser cette température tant qu'il en reste.` >}}

---

<h3>De la glace carbonique</h3>

<p class="ask">Dans la bouteille, le CO₂ est liquide à 20 °C. Que dire de la pression ?</p>
<p class="fragment">Au moins <span class="corr">57 bar</span> d'après le diagramme.</p>

---

{{< youtube-slide id="aM_07vahum0" ratio="16x9" >}}

{{%note%}}
Suivre le chemin du CO₂ sur le diagramme, de la bouteille à la chaussette : détente jusqu'à 1 bar, donc passage sous le point triple (5,2 bar) ; le liquide ne peut plus exister, il reste du gaz et du solide à −78 °C.
{{%/note%}}

---

<h3>Un glaçon sur Mars</h3>

<div class="cote inv">
<img src="/percy.png" alt="L'astromobile Perseverance" style="width:400px">
<div>
<p>Il fait −20 °C. La pression est 168 fois plus faible que sur Terre.</p>
<p class="ask">Percy réchauffe un glaçon. Que se passe-t-il ? À quelle température ?</p>
<p class="fragment">$P = \dfrac{1013}{168} = \pu{6,0 hPa} = \pu{603 Pa}$</p>
<p class="fragment">C'est juste sous le point triple (612 Pa) : la glace se <span class="corr">sublime</span> vers 0 °C.</p>
</div>
</div>

---

<h3>Diagramme de l'eau, aux basses pressions</h3>

<img class="cadre-img" src="/diagphmars.png" alt="Diagramme de l'eau de 1 Pa à 100 kPa" style="height:520px">

{{%/section%}}

---

{{< fin "chgmtetat" >}}
