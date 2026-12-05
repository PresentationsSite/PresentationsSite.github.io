+++
title = "Mirages"
outputs = ["Reveal"]
[reveal_hugo]
theme = "black"
custom_css = "css/terre.css"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Mirages » (1ère enseignement scientifique, thème Terre) : même habillage que « Un voyage en avion ».
  Style : static/css/terre.css (qui reprend static/css/soleil.css) · Socle : static/js/soleil/core.js (ambiance par partie, QCM).
  Simulations : static/js/terre/mirage.js (widgets « mirage-rayons » et « mirage-guide », ancien programme VPython : static/programmes/mirage.py).
-->

<div class="hero">
<h1>Mirages</h1>
<p class="sub">Quand la lumière ne va plus en ligne droite</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties</p>
</div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="num-aristote" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffc766"/><feComposite in2="ring" operator="in"/></filter><filter id="num-horizon" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter><filter id="num-erato" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter><filter id="num-reperage" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter><filter id="num-proj" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter></svg>
<i data-part="intro" hidden></i>

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>La flaque sur la route</h2>
<p>Pourquoi voit-on de l’eau là où il n’y en a pas ?</p>
</div>
<i data-part="erato" hidden></i>

---

<div class="photo"><img src="/mirageroute.jpg" alt="Route chaude : une flaque apparaît au loin" style="max-height:520px"></div>
<p class="petit">Par temps chaud, la route semble inondée au loin.</p>

---

<p style="max-width:850px;margin:0 auto">Comment <span class="imp">expliquer</span> ce qu’on voit ?</p>

---

<div class="photo"><img src="/mirage1.png" alt="Schéma : air froid au-dessus, air chaud près du sol, indice de réfraction plus faible dans l’air chaud" style="max-height:520px"></div>
<p class="petit">Au-dessus d’une route chauffée par le Soleil, l’air chaud (près du sol) a un indice plus faible que l’air froid.</p>

---

<div class="photo"><img src="/mirage1expl.png" alt="Trajet courbé du rayon lumineux dans l’air dont l’indice varie avec l’altitude" style="max-height:520px"></div>
<p class="petit fragment fade-up">Le rayon se courbe peu à peu vers le haut : l’observateur voit le <span class="imp">ciel « sous » l’horizon</span>, comme un reflet sur de l’eau.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>Mirages au-dessus de la mer</h2>
<p>Et comment expliquer les mirages suivants ?</p>
</div>
<i data-part="horizon" hidden></i>

---

{{< youtube-slide id="epeOGJcR2dE" ratio="4x3" >}}

---

<div class="photo"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Fata_morgana_archipel_des_Glénan.jpg/1280px-Fata_morgana_archipel_des_Glénan.jpg" alt="Fata Morgana : archipel des Glénan" style="max-height:480px"></div>
<p class="petit">Fata Morgana, archipel des Glénan (Wikimedia Commons).</p>

---

<div class="photo"><img src="/mirboyart.jpg" alt="Mirage en mer : le fort semble surélevé" style="max-height:520px"></div>

---

<div class="photo"><img src="/mirildere.jpg" alt="Mirage au coucher du soleil : l’horizon est déformé" style="max-height:480px"></div>

---

<div class="photo"><img src="/mirildere2.jpg" alt="Mirage au coucher du soleil : l’horizon est déformé" style="max-height:480px"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>Simulation</h2>
<p>Le trajet de la lumière dans une atmosphère dont l’indice varie.</p>
</div>
<i data-part="reperage" hidden></i>

---

<h3>Où passe la lumière ?</h3>
<div class="sw" data-w="mirage-rayons" data-prevent-swipe></div>

---

<h3>Peut-on piéger la lumière autour de la Terre ?</h3>
<div class="fragment fade-up">Un rayon est courbé <span class="imp">vers les forts indices</span> :
$$\frac{1}{\rho}=-\frac{1}{n}\,\frac{\mathrm{d}n}{\mathrm{d}z}$$</div>
<div class="fragment fade-up">Il suit la courbure de la Terre si $\rho\le R_T$ :
$$-\frac{\mathrm{d}n}{\mathrm{d}z}\ \ge\ \frac{n}{R_T}\approx 1{,}6\times10^{-7}\ \mathrm{m^{-1}}$$</div>
<div class="fragment fade-up">Pour l’air, $n-1\propto \dfrac{P}{T}$ : un air plus chaud est moins dense, donc
$\dfrac{\mathrm{d}n}{\mathrm{d}T}\approx-\dfrac{n-1}{T}\approx-10^{-6}\ \mathrm{K^{-1}}$ et il faut
<span class="imp">$\dfrac{\mathrm{d}T}{\mathrm{d}z}\gtrsim +0{,}13\ \mathrm{K/m}$</span>
(l’atmosphère normale : $-0{,}0065\ \mathrm{K/m}$).</div>

---

<h3>Un guide d’onde autour de la Terre</h3>
<div class="sw" data-w="mirage-guide" data-prevent-swipe></div>

{{% /section %}}

---

<p><a class="lien" href="https://coursphychi.github.io/1es/terre/terre1/">↩ Retour au site</a></p>

<script src="/js/soleil/core.js"></script>
<script src="/js/soleil/geo.js"></script>
<script src="/js/soleil/earth.js"></script>
<script src="/js/terre/geom.js"></script>
<script src="/js/terre/mirage.js"></script>
