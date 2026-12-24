+++
title = "Correction : robot"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/correc-pile/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "" "energie" >}}

{{< titre titre="Batterie<br>d'un robot" sous="Correction, extrait d'un sujet de 2022" dessin="correc/hero" l="380" >}}

---

<h3>1. Le pack</h3>

<p class="petit">Un accumulateur : 3,2 V et 1 100 mA·h. On veut 48 V et 3 300 mA·h.</p>
<div class="calcul">
<p class="fragment">En série, les tensions s'ajoutent : &nbsp; $\dfrac{48}{3{,}2} = 15$ accumulateurs</p>
<p class="fragment">En parallèle, les capacités s'ajoutent : &nbsp; $\dfrac{3300}{1100} = 3$ branches</p>
</div>

---

<h3>15 en série, 3 en parallèle</h3>

{{< dessin "correc/pack" 1100 >}}

---

<h3>2. Masse</h3>

<div class="calcul"><p>$m = 45 \times 38{,}8$</p></div>
<p class="ask">Combien de chiffres significatifs ?</p>
<p class="corr fragment">$m = \pu{1,75 kg}$ : trois, comme 38,8. Le nombre 45 est exact.</p>

---

<h3>3. Énergie</h3>

<p class="formule moy">$E = Q \times U$</p>
<div class="calcul">
<p class="fragment">$E = 3{,}300 \times 48 = \pu{1,6E2 W*h}$ &nbsp; avec $Q$ en A·h</p>
<p class="fragment">$E = 158 \times 3600 = \pu{5,7E5 J}$</p>
</div>

---

<h3>4. Quel accumulateur choisir ?</h3>

<p>Celui qui a la plus grande <span class="imp">énergie massique</span>, pour un robot léger, et le plus grand nombre de <span class="imp">cycles</span>, pour un robot durable.</p>

---

<h3>5. Autonomie</h3>

<div class="calcul">
<p>$t = \dfrac{Q}{I} = \dfrac{3{,}300}{2{,}8}$</p>
</div>
<p class="corr fragment">$t = \pu{1,2 h}$, environ 70 minutes.</p>
<p class="fragment petit">C'est peu : le robot ne peut pas aider une personne plusieurs heures de suite.</p>

---

<h3>6. Équation de la décharge</h3>

<div class="calcul">
<p>$\ce{FePO4(s) + Li+ + e- -> LiFePO4(s)}$</p>
<p>$\ce{LiC6(s) -> 6 C(s) + Li+ + e-}$</p>
</div>
<p class="corr fragment">$\ce{FePO4(s) + LiC6(s) -> LiFePO4(s) + 6 C(s)}$</p>

---

<h3>7. À la borne négative</h3>

<p>Les électrons en sortent, libérés par l'<span class="imp">oxydation</span> du réducteur.</p>

---

<h3>8. Quantité d'électrons</h3>

<p class="formule moy">$Q = n(\ce{e-}) \times F$</p>
<div class="calcul">
<p class="fragment">$Q$ en coulombs ! &nbsp; $Q = 1{,}100 \times 3600 = \pu{3960 C}$</p>
<p class="fragment">$n(\ce{e-}) = \dfrac{Q}{F} = \dfrac{3960}{9{,}65\times10^{4}}$</p>
</div>
<p class="corr fragment">$n(\ce{e-}) = \pu{4,10E-2 mol}$</p>

---

<h3>9. Masses des électrodes</h3>

<p>Une mole de $\ce{FePO4}$ et une mole de $\ce{LiC6}$ pour chaque mole d'électrons :</p>
<p class="formule moy">$n(\ce{FePO4}) = n(\ce{LiC6}) = \pu{4,10E-2 mol}$</p>
<div class="calcul fragment" style="font-size:.9em">
<p>$M(\ce{FePO4}) = 55{,}8 + 31{,}0 + 4\times16{,}0 = \pu{150,8 g*mol-1}$</p>
<p>$M(\ce{LiC6}) = 6{,}9 + 6\times12{,}0 = \pu{78,9 g*mol-1}$</p>
</div>

---

<h3>9. Masses minimales</h3>

<div class="calcul">
<p>$m = n \times M$</p>
<p class="fragment">$m(\ce{FePO4}) = 4{,}10\times10^{-2}\times150{,}8 = \pu{6,18 g}$</p>
<p class="fragment">$m(\ce{LiC6}) = 4{,}10\times10^{-2}\times78{,}9 = \pu{3,23 g}$</p>
</div>
<p class="fragment petit">Moins de 10 g sur les 38,8 g de l'accumulateur : le reste, c'est l'enveloppe, l'électrolyte et les conducteurs.</p>

---

{{< fin "piles" >}}
