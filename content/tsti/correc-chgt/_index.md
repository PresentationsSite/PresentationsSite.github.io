+++
title = "Correction : réchaud"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/correc-chgt/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "" "matiere" >}}

{{< titre titre="Randonner léger" sous="Correction, bac 2021, exercice 4A" dessin="correc/hero" l="380" >}}

---

<h3>1. Équations de combustion</h3>

<div class="calcul">
<p>Hexamine : &nbsp; $\ce{C6H12N4 + 9 O2 -> 2 N2 + 6 H2O + 6 CO2}$</p>
<p class="fragment">Éthanol : &nbsp; $\ce{C2H6O + 3 O2 -> 3 H2O + 2 CO2}$</p>
</div>

---

<h3>2. Énergie libérée par deux tablettes</h3>

<div class="calcul">
<p>$E_{\text{comb}} = m \times PC = 2\times 4\times10^{-3}\times 30\times10^{6}$</p>
</div>
<p class="corr fragment">$E_{\text{comb}} = \pu{2,4E5 J} = \pu{2,4E2 kJ}$</p>
<p class="petit mut fragment">La masse n'est donnée qu'avec un chiffre significatif, mais la question 4 en demande plutôt deux.</p>

---

<h3>3.1. Chauffer l'eau</h3>

<div class="calcul">
<p>$E_{\text{chauff}} = m\,c_{\text{eau}}\,(T_2 - T_1)$ &nbsp; avec &nbsp; $m = \mu_{\text{eau}}V = 1{,}0\times0{,}25 = \pu{0,25 kg}$</p>
<p class="fragment">$E_{\text{chauff}} = 0{,}25 \times 4{,}2\times10^{3}\times(100 - 20)$</p>
</div>
<p class="corr fragment">$E_{\text{chauff}} = \pu{8,4E4 J} = \pu{84 kJ}$</p>

---

<h3>3.2. Avec une bouilloire</h3>

<div class="calcul">
<p>$E = P\,\Delta t$, &nbsp; donc &nbsp; $\Delta t = \dfrac{E}{P} = \dfrac{8{,}4\times10^{4}}{1500}$</p>
</div>
<p class="corr fragment">$\Delta t = \pu{56 s}$, contre 5 minutes sur le réchaud.</p>

---

<h3>4. Rendement</h3>

<div class="calcul">
<p>$\eta = \dfrac{E_{\text{utile}}}{E_{\text{totale}}} = \dfrac{E_{\text{chauff}}}{E_{\text{comb}}} = \dfrac{8{,}4\times10^{4}}{2{,}4\times10^{5}}$</p>
</div>
<p class="corr fragment">$\eta = 35\ \%$ : les deux tiers de l'énergie partent dans l'air.</p>

---

<h3>5. Peut-on oublier le récipient ?</h3>

<div class="calcul">
<p>$E_{\text{inox}} = 0{,}223 \times 502 \times 80 = \pu{9,0E3 J} = \pu{9,0 kJ}$</p>
<p class="fragment">$\dfrac{9{,}0}{84} = 11\ \%$ de l'énergie reçue par l'eau</p>
</div>
<p class="corr fragment">Pas tout à fait négligeable, mais acceptable pour un ordre de grandeur.</p>

---

<h3>6. Vaporiser l'eau</h3>

<div class="calcul">
<p>$E = m\,\ell_v$, &nbsp; donc &nbsp; $m = \dfrac{84}{2{,}3\times10^{3}} = \pu{3,7E-2 kg}$</p>
</div>
<p class="corr fragment">37 g d'eau, soit 37 mL.</p>
<p class="fragment">Ce qui porte 250 mL de 20 °C à 100 °C n'en vaporise même pas un sixième : vaporiser coûte bien plus cher que chauffer.</p>

---

<h3>7. Pictogrammes</h3>

<table class="t">
<tr><th>hexamine</th><th>éthanol</th></tr>
<tr><td>inflammable</td><td>inflammable</td></tr>
<tr><td>nocif, irritant ou allergisant</td><td>—</td></tr>
</table>
<p class="fragment">À pouvoirs calorifiques voisins, le gel éthanol présente moins de danger pour la santé.</p>

---

{{< fin "chgmtetat" >}}
