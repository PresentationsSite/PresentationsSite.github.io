+++
title = "Correction : refuge"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/correc-lumiere/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "" "energie" >}}

{{< titre titre="Refuge<br>de montagne" sous="Correction, panneaux hybrides, bac 2022" dessin="correc/hero" l="380" >}}

---

<h3>1.1. Longueur d'onde du photon</h3>

<div class="calcul">
<p>$\Delta E = h f$ &nbsp; et &nbsp; $\lambda = \dfrac{c}{f}$, &nbsp; donc &nbsp; $\lambda = \dfrac{h\,c}{\Delta E}$</p>
<p class="fragment">$\Delta E = 1{,}1 \times 1{,}60\times10^{-19} = \pu{1,8E-19 J}$</p>
<p class="fragment">$\lambda = \dfrac{6{,}63\times10^{-34}\times 3{,}0\times10^{8}}{1{,}8\times10^{-19}} = \pu{1,1E-6 m}$</p>
</div>
<p class="corr fragment">1 100 nm, plus que 800 nm : <b>infrarouge</b>.</p>

---

<h3>1.2.1. Puissance maximale</h3>

<div class="calcul">
<p>$P_{\text{max}} = U \times I = 30{,}7 \times 8{,}15$</p>
</div>
<p class="corr fragment">$P_{\text{max}} = \pu{250 W}$</p>

---

<h3>1.2.2. Rendement</h3>

<div class="calcul">
<p>Surface : &nbsp; $S = 1{,}677 \times 0{,}990 = \pu{1,66 m2}$</p>
<p class="fragment">Puissance reçue : &nbsp; $1000 \times 1{,}66 = \pu{1,66E3 W}$</p>
<p class="fragment">$\eta = \dfrac{P_{\text{max}}}{P_{\text{reçue}}} = \dfrac{250}{1{,}66\times10^{3}}$</p>
</div>
<p class="corr fragment">$\eta = 15{,}1\ \%$ pour la seule partie électrique.</p>

---

<h3>1.2.3. Énergie d'une journée</h3>

<div class="calcul">
<p>Sud-est : 8 panneaux pendant 7 h</p>
<p>Ouest : 4 panneaux pendant 6 h</p>
<p class="fragment">$E = (8\times7 + 4\times6)\times 250 = 80 \times 250$</p>
</div>
<p class="corr fragment">$E = \pu{2,0E4 W*h} = \pu{20 kW*h}$</p>

---

<h3>1.2.4. Est-ce suffisant ?</h3>

<ul>
<li>Électricité : a priori oui, pour un refuge de 70 personnes.</li>
<li class="fragment">Chauffage : non. Il faut au moins 100 W par m² ; les 5 kW thermiques chauffent 50 m², bien trop peu pour loger 70 personnes.</li>
</ul>

---

{{< fin "lumiere" >}}
