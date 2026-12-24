+++
title = "Correction : DS"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/correc-meca/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "" "mouvement" >}}

{{< titre titre="Avion et VTT" sous="Correction du DS de mécanique" dessin="correc/hero" l="380" >}}

---

{{%section%}}

<h3>Exercice 1 : le taxiage d'un avion</h3>

<img class="cadre-img" src="/exoavion1.png" alt="Présentation : un A320 roule au sol grâce à des moteurs électriques" style="width:1040px">

---

<img class="cadre-img" src="/exoavion2.png" alt="Question 1 : limite de f en plus l'infini" style="width:900px">
<p class="corr fragment">L'exponentielle tend vers 0 : la limite est $A$.</p>

---

<img class="cadre-img" src="/exoavion3.png" alt="Question 2 : graphique de la vitesse, conjecturer A" style="height:500px">
<p class="corr fragment">La vitesse se stabilise vers $A = \pu{4,5 m*s-1}$.</p>

---

<img class="cadre-img" src="/exoavion4.png" alt="Question 3 : montrer que v' vaut 0,585 exponentielle moins 0,13 t" style="width:960px">
<div class="calcul">
<p class="fragment">$v'(t) = 4{,}5\times 0{,}13\,e^{-0{,}13t} = 0{,}585\,e^{-0{,}13t}$</p>
<p class="fragment">Accélération initiale : &nbsp; $v'(0) = \pu{0,585 m*s-2}$</p>
</div>

---

<img class="cadre-img" src="/exoavion5.png" alt="Question 4 : direction et sens de la force de traction" style="width:1000px">
<p class="corr fragment">Horizontale, vers l'avant.</p>

---

<img class="cadre-img" src="/exoavion7.png" alt="Question 5 : représenter les forces" style="width:900px">
<img class="cadre-img fragment" src="/exoavion6.png" alt="Schéma : traction vers l'avant, frottements vers l'arrière, poids vers le bas, réaction vers le haut" style="width:760px">

---

<img class="cadre-img" src="/exoavion8.png" alt="Question 6 : montrer que F_T = m a" style="width:960px">
<div class="calcul">
<p class="fragment">$m\vec{a} = \vec{F_T} + \vec{f} + \vec{P} + \vec{R}$</p>
<p class="fragment">Mouvement horizontal : &nbsp; $\vec{P} + \vec{R} = \vec{0}$<br>Frottements négligés : &nbsp; $\vec{f} = \vec{0}$</p>
</div>
<p class="corr fragment">$F_T = m \times a$</p>

---

<img class="cadre-img" src="/exoavion9.png" alt="Question 7 : force exercée par chacun des moteurs" style="width:960px">
<div class="calcul">
<p class="fragment">Avion le plus lourd, au décollage : &nbsp; $F_T = 73\,500 \times 0{,}585 = \pu{43,0 kN}$</p>
</div>
<p class="corr fragment">Deux moteurs : 21,5 kN chacun.</p>

{{%/section%}}

---

{{%section%}}

<h3>Exercice 2 : un VTT électrique</h3>

<img class="cadre-img" src="/exovtt1.png" alt="Présentation : montée du mont Macaron en 30 minutes" style="height:560px">

---

<img class="cadre-img" src="/exovtt2.png" alt="Données : k = 0,25, m = 85 kg, d = 7,54 km, dénivelé 580 m" style="width:1040px">

---

<img class="cadre-img" src="/exovtt3.png" alt="Question 1 : vitesse moyenne" style="width:1000px">
<div class="calcul fragment">
<p>$v = \dfrac{d}{\Delta t} = \dfrac{7{,}54\times10^{3}}{30\times60}$</p>
</div>
<p class="corr fragment">$v = \pu{4,2 m*s-1}$</p>

---

<img class="cadre-img" src="/exovtt4.png" alt="Question 2.1 : expression du travail du poids" style="width:1000px">
<p class="fragment">Le poids est vertical, dirigé vers le bas ; le vététiste monte.</p>
<p class="corr fragment">$W(\vec{P}) = -mg\,\Delta z$</p>

---

<img class="cadre-img" src="/exovtt5.png" alt="Question 2.2 : valeur et signe du travail du poids" style="width:1000px">
<div class="calcul fragment">
<p>$W(\vec{P}) = -85\times9{,}8\times5{,}8\times10^{2} = \pu{-4,8E5 J}$</p>
</div>
<p class="corr fragment">Négatif, donc résistant : le poids s'oppose à la montée.</p>

---

<img class="cadre-img" src="/exovtt7.png" alt="Modes d'assistance : standard, 160 %" style="height:500px">

---

<img class="cadre-img" src="/exovtt6.png" alt="Question 3.1 : puissance et énergie apportées" style="width:860px">
<div class="calcul">
<p class="fragment">$P_{\text{apportée}} = 111 + 111\times 160\,\% = \pu{289 W}$</p>
<p class="fragment">$E_{\text{apportée}} = P_{\text{apportée}}\times\Delta t$</p>
</div>

---

<img class="cadre-img" src="/exovtt8.png" alt="Question 3.2 : énergie dissipée par les frottements de l'air" style="width:1000px">
<p class="corr fragment">$E_{\text{air}} = P_{\text{air}}\times\Delta t = k\,v^3\,\Delta t$</p>

---

<img class="cadre-img" src="/exovtt9.png" alt="Question 3.3 : montrer qu'il parviendra à son but" style="width:1000px">
<div class="calcul">
<p class="fragment"><b class="vt">Apport</b> : &nbsp; $289\times1800 = \pu{5,20E5 J}$</p>
<p class="fragment"><b class="oc">Air</b> : &nbsp; $0{,}25\times4{,}2^3\times1800 = \pu{3,3E4 J}$</p>
<p class="fragment"><b class="bl">Pertes</b> : &nbsp; $3{,}3\times10^{4} + 4{,}83\times10^{5} = \pu{5,16E5 J}$</p>
</div>

---

<h3>De justesse</h3>

{{< dessin "correc/vtt" 960 >}}

<p class="corr">L'apport dépasse les pertes : le vététiste arrive en haut.</p>

---

<img class="cadre-img" src="/exovtt10.png" alt="Question 4 : expliquer l'écart, 35 min au lieu de 30" style="width:900px">
<img class="cadre-img" src="/exovtt11.png" alt="Rappel des données : résistance au roulement négligée" style="width:900px">
<p class="corr fragment">La résistance au roulement, négligée, explique les 5 minutes de plus.</p>

{{%/section%}}

---

{{< fin "mecanique" >}}
