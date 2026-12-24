+++
title = "Correction : glacier"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/correc-chutelibre/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "" "mouvement" >}}

{{< titre titre="Un caillou<br>dans le glacier" sous="Correction, sujet 2021" dessin="correc/hero" l="380" >}}

---

<h3>1. Valeur de g</h3>

<p>En chute libre, seul le poids agit :</p>
<div class="calcul">
<p>$ma = mg$, &nbsp; donc &nbsp; $a = g$</p>
</div>
<p class="corr fragment">L'enregistrement donne $g$ entre 9,4 et 10 m·s<sup>−2</sup>.</p>

---

<h3>2. Pourquoi une droite ?</h3>

<div class="calcul">
<p>$t_{ch} = \sqrt{\dfrac{2h}{g}}$, &nbsp; donc &nbsp; $t_{ch}^2 = \dfrac{2}{g}\times h$</p>
</div>
<p class="corr fragment">$t_{ch}^2$ est proportionnel à $h$, comme dans le modèle $t_{ch}^2 = k\times h$.</p>

---

<h3>3. g à partir de la pente</h3>

<div class="calcul">
<p>$k = \dfrac{2}{g}$, &nbsp; donc &nbsp; $g = \dfrac{2}{k} = \dfrac{2}{0{,}206}$</p>
</div>
<p class="corr fragment">$g = \pu{9,71 m*s-2}$</p>

---

<h3>4. Incertitude</h3>

<div class="calcul">
<p>$u(g) = 2g\,\dfrac{u(k)}{k} = 2\times9{,}71\times\dfrac{0{,}003}{0{,}206}$</p>
</div>
<p class="corr fragment">$u(g) = \pu{0,3 m*s-2}$</p>

---

<h3>5. Comparaison</h3>

<p class="formule moy">$g = \pu{9,7 m*s-2}$ &nbsp; avec &nbsp; $u(g) = \pu{0,3 m*s-2}$</p>
<p class="corr fragment">Compatible avec la première expérience.</p>

---

<h3>6. Durée de la chute</h3>

<div class="calcul">
<p>$t_{ch} = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2\times128}{9{,}80}}$</p>
</div>
<p class="corr fragment">$t_{ch} = \pu{5,11 s}$</p>

---

<h3>7. Et le retour du son</h3>

<p>À 4 300 m, le graphique donne $v_{\text{son}} = \pu{323 m*s-1}$.</p>
<div class="calcul">
<p>$t_{\text{totale}} = t_{ch} + \dfrac{h}{v_{\text{son}}} = 5{,}11 + \dfrac{128}{323} = 5{,}11 + 0{,}396$</p>
</div>
<p class="corr fragment">$t_{\text{totale}} = \pu{5,51 s}$</p>

---

<h3>8. En réalité</h3>

<p>Les frottements de l'air et les chocs sur la paroi ralentissent le caillou : la durée totale est plus grande.</p>

---

{{< fin "mecanique" >}}
