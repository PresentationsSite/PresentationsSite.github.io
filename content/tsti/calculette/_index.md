+++
title = "Calculatrice"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/calculette/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "" "mesure" >}}

{{< titre titre="Moyenne<br>et écart-type" sous="À la calculatrice" dessin="incertitudes/hero" l="380" >}}

---

<h3>Choisir son modèle</h3>

<div class="cases" style="font-size:.8em">
<a href="#/ti" style="width:320px;text-decoration:none"><h2>TI</h2><p>s<sub>x</sub></p></a>
<a href="#/numworks" style="width:320px;text-decoration:none"><h2>NumWorks</h2><p>écart-type échantillon</p></a>
<a href="#/casio" style="width:320px;text-decoration:none"><h2>Casio</h2><p>s<sub>x</sub> ou xσ<sub>n−1</sub></p></a>
</div>
<p class="petit fragment">Toujours l'écart-type <b>expérimental</b>, celui divisé par $n-1$, et non σ<sub>x</sub>.</p>

---

{{< slide id="ti" >}}

{{< youtube-slide id="iUNu9YcjHk4" ratio="16x9" >}}

---

{{< slide id="numworks" >}}

{{< youtube-slide id="45-osdvFW28" ratio="4x3" >}}

---

{{< slide id="casio" >}}

{{< youtube-slide id="aj9g4rbQHl4" ratio="16x9" >}}

---

<h3>Casio, version épurée</h3>

<video controls style="height:530px;margin:0 auto" src="/casio.mp4"></video>

---

{{< fin "incertitudes" >}}
