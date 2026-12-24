+++
title = "Correction : MCP"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/correc-chgt2/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "" "matiere" >}}

{{< titre titre="Matériaux<br>à changement<br>de phase" sous="Correction" dessin="correc/hero" l="380" >}}

---

<h3>A.1.1. Matériau organique</h3>

<p>Un matériau organique est un matériau à base de <span class="imp">carbone</span>.</p>

---

<h3>A.1.2. Quand la pièce refroidit</h3>

<p>Le matériau se solidifie. Cette transformation est <span class="imp">exothermique</span> : elle libère de l'énergie dans la pièce.</p>
<p class="fragment">Le refroidissement est amorti. À l'inverse, sa fusion amortit un réchauffement.</p>

---

<h3>A.1.3.1. Côté molécules</h3>

<p>L'agitation des molécules devient trop faible face aux <span class="imp">liaisons intermoléculaires</span> : elles ne peuvent plus se déplacer librement.</p>
<p class="fragment">On passe d'un état compact <b>désordonné</b> à un état compact <b>ordonné</b>.</p>

---

<h3>A.1.3.2. Température de solidification</h3>

{{< dessin "correc/palier" 860 >}}

---

<h3>A.1.4. Bilan énergétique</h3>

<p>Calorimètre isolé : l'énergie cédée par l'eau est égale à celle reçue par l'heptadécane pour fondre. <span class="petit rg">(1 pt)</span></p>
<div class="calcul">
<p class="fragment">$\Delta U_{\text{eau}} = m \times \ell_f$ &nbsp; <span class="petit rg">(1 pt)</span></p>
<p class="fragment">$\ell_f = \dfrac{\Delta U_{\text{eau}}}{m} = \dfrac{3{,}52\times10^{3}}{15\times10^{-3}}$</p>
</div>
<p class="corr fragment">$\ell_f = \pu{2,35E5 J*kg-1} = \pu{235 kJ*kg-1}$ &nbsp; <span class="petit rg">(1 pt)</span></p>

---

<h3>A.1.5. Lequel choisir ?</h3>

<p>Les deux matériaux stockent à peu près la même énergie par kilogramme.</p>
<ul>
<li class="fragment">L'heptadécane change d'état à une température proche de celle d'un intérieur : à conseiller pour amortir les <b>refroidissements</b>.</li>
<li class="fragment">L'octadécane, un peu plus chaud, est utile contre les <b>fortes chaleurs</b>.</li>
</ul>
<p class="petit mut fragment">En pratique, on incorpore plusieurs matériaux différents.</p>

---

{{< fin "chgmtetat" >}}
