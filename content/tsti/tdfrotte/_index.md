+++
title = "TD : frottements"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/tdfrotte/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "" "mouvement" >}}

{{< titre titre="Forces<br>de frottement" sous="TD" dessin="tdfrotte/hero" l="400" >}}

---

{{%section%}}

{{< partie n="A" titre="Une goutte dans l'huile" sous="Frottement d'un fluide sur un solide" dessin="tdfrotte/p1" >}}

---

<div class="cote">
<div>
<p>Une goutte d'eau colorée tombe dans de l'huile.</p>
<table class="t petit">
<tr><td>écart entre les traits rouges</td><td>3 cm</td></tr>
<tr><td>rayon de la goutte</td><td>2,0 mm</td></tr>
<tr><td>masse volumique de l'eau</td><td>1,0 × 10<sup>3</sup> kg·m<sup>−3</sup></td></tr>
<tr><td>masse volumique de l'huile</td><td>9,0 × 10<sup>2</sup> kg·m<sup>−3</sup></td></tr>
<tr><td>pesanteur</td><td>9,8 m·s<sup>−2</sup></td></tr>
</table>
</div>
<video controls muted style="height:610px" src="/huile.mp4"></video>
</div>

---

<h3>La vitesse</h3>

<p><b>1.</b> Que dire de la vitesse de la goutte au fur et à mesure de sa chute ?</p>
<p class="corr fragment">Elle reste à peu près constante.</p>

---

<h3>Les forces</h3>

<p>La <span class="imp">poussée d'Archimède</span> est le poids du fluide dont la goutte a pris la place :</p>
<p class="formule moy">$\pi_A = \rho_{\text{fluide}}\times V \times g$, &nbsp; vers le haut</p>
<p><b>2.</b> Faire le bilan des forces sur la goutte pendant sa chute.<br><b>3.</b> Calculer le poids et la poussée d'Archimède.</p>

---

<h3>Bilan</h3>

{{< dessin "tdfrotte/bilan" 700 >}}

---

<h3>Poids et poussée</h3>

<div class="calcul" style="font-size:.84em">
<p>$V = \dfrac{4}{3}\pi r^3 = \dfrac{4}{3}\pi\,(2{,}0\times10^{-3})^3 = \pu{3,35E-8 m3}$</p>
<p class="fragment">$P = \rho_{\text{goutte}}\,V g = 1{,}0\times10^{3}\times 3{,}35\times10^{-8}\times 9{,}8 = \pu{3,3E-4 N}$</p>
<p class="fragment">$\pi_A = \rho_{\text{huile}}\,V g = 9{,}0\times10^{2}\times 3{,}35\times10^{-8}\times 9{,}8 = \pu{3,0E-4 N}$</p>
</div>

---

<h3>Et le frottement ?</h3>

<p><b>4.</b> Que permet de conclure le principe fondamental ?<br><b>5.</b> En déduire la valeur du frottement.</p>
<div class="calcul">
<p class="fragment">Vitesse constante en ligne droite : $a = 0$, donc $\vec{P} + \vec{\pi_A} + \vec{f} = \vec{0}$</p>
<p class="fragment">$f = P - \pi_A = (\rho_{\text{goutte}} - \rho_{\text{huile}})\,V g$</p>
</div>
<p class="corr fragment">$f = 100\times 3{,}35\times10^{-8}\times 9{,}8 = \pu{3,3E-5 N}$</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="B" titre="Une pièce du haut<br>de la tour Eiffel" sous="Peut-elle tuer un passant ?" dessin="tdfrotte/p2" >}}

---

<h3>Le plan</h3>

<div class="etapes">
<div><span class="no">1</span><p>Des parachutistes de masses différentes : comment le frottement dépend-il de la <b>vitesse</b> ?</p></div>
<div><span class="no">2</span><p>Des parachutistes de surfaces différentes : comment dépend-il de la <b>surface</b> ?</p></div>
<div><span class="no">3</span><p>On applique à la pièce de 5 centimes.</p></div>
</div>

---

<h3>Des masses différentes</h3>

<iframe data-src="/tdfrotte-masses.html" style="display:block;margin:0 auto;width:1080px;height:480px;border:2px solid var(--encre);background:#fff"></iframe>
<p class="petit"><b>6.</b> Que dire des forces juste avant l'ouverture du parachute ?</p>

---

<h3>À vitesse constante</h3>

<p>Mouvement rectiligne uniforme : les forces se compensent.</p>
<p class="formule moy">$F_{\text{frottement}} = P$</p>
<p class="fragment"><b>7.</b> Tracer le poids $P$ en fonction de $v_{\text{lim}}^2$. &nbsp; <a href="https://chart-studio.plotly.com/create/#/">Tableur Plotly</a><br><b>8.</b> En déduire comment le frottement dépend de la vitesse.</p>

---

<h3>Frottement et vitesse</h3>

{{< dessin "tdfrotte/pv2" 760 >}}

<p class="corr">Droite passant par l'origine : $F$ est proportionnel à $v^2$.</p>

---

<h3>Des surfaces différentes</h3>

<iframe data-src="/tdfrotte-aires.html" style="display:block;margin:0 auto;width:1080px;height:470px;border:2px solid var(--encre);background:#fff"></iframe>
<p class="petit">Même masse, 80 kg. &nbsp; <b>9.</b> Tracer l'aire $A$ en fonction de $1/v_{\text{lim}}^2$. &nbsp; <b>10.</b> Conclure.</p>

---

<h3>Frottement et surface</h3>

{{< dessin "tdfrotte/av2" 680 >}}

<p class="fragment petit">$A$ est proportionnelle à $1/v^2$ : le produit $A \times v^2$ ne change pas. Le frottement non plus, puisqu'il compense toujours le même poids.</p>
<p class="corr fragment">$F$ est proportionnel à $A \times v^2$.</p>

---

<h3>La pièce de 5 centimes</h3>

<p><b>11.</b> Estimer sa vitesse limite, en supposant que seules la masse et la surface comptent.</p>
<table class="t">
<tr><th></th><th>masse</th><th>aire</th><th>vitesse limite</th></tr>
<tr><td>parachutiste</td><td>80 kg</td><td>1 m<sup>2</sup></td><td>36 m·s<sup>−1</sup></td></tr>
<tr><td>pièce, à plat</td><td>3,92 g</td><td>$\pi\left(\dfrac{\pu{21,25 mm}}{2}\right)^2$</td><td>?</td></tr>
</table>

---

<h3>Verdict</h3>

<div class="calcul">
<p>À vitesse limite, le poids $mg$ compense un frottement en $A v^2$.<br>Le rapport $\dfrac{A v^2}{m}$ est donc le même pour tous.</p>
<p class="fragment">$A = \pi \times (10{,}6\times10^{-3})^2 = \pu{3,5E-4 m2}$</p>
<p class="fragment">$v^2 = \dfrac{3{,}92\times10^{-3}}{80}\times\dfrac{1}{3{,}5\times10^{-4}}\times 36^2 \approx \pu{180 m2*s-2}$</p>
</div>
<p class="corr fragment">$v \approx \pu{13 m*s-1}$, soit moins de 50 km/h : une bonne pichenette, rien de mortel.</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="C" titre="Le freinage d'un TGV" sous="Frottement entre deux solides" dessin="tdfrotte/p3" >}}

---

{{< slide class="plein" background-image="/tgvdalle.png" background-size="cover" >}}

---

<h3>Freinage d'urgence</h3>

<p>Un TGV de 400 tonnes lancé à 324 km/h s'arrête en <b>3,2 km</b>, sur une voie horizontale. La force de frottement est supposée constante.</p>
<ul>
<li><b>1.</b> Que dit le théorème de l'énergie cinétique ?</li>
<li><b>2.</b> Faire le bilan des forces.</li>
<li><b>3.</b> Lesquelles travaillent ?</li>
<li><b>4.</b> Déterminer la force $f$ des rails sur le train.</li>
</ul>

---

<h3>Bilan des forces</h3>

{{< dessin "tdfrotte/tgv" 860 >}}

<p class="fragment petit">Poids et réaction normale, perpendiculaires au déplacement, ne travaillent pas. Seul le frottement travaille, et son travail est résistant.</p>

---

<h3>Le calcul</h3>

<div class="calcul">
<p>$E_{c,\,finale} - E_{c,\,initiale} = \sum W$</p>
<p class="fragment">$0 - \dfrac{1}{2}mv^2 = -f\,d$</p>
<p class="fragment">$f = \dfrac{m v^2}{2d} = \dfrac{400\times10^{3}\times\left(\frac{324}{3{,}6}\right)^2}{2\times 3{,}2\times10^{3}}$</p>
</div>
<p class="corr fragment">$f = \pu{5,1E5 N}$, à peine 13 % du poids du train.</p>
<p class="petit fragment">Acier sur acier, ça glisse. D'où les trois kilomètres.</p>

{{%/section%}}

---

{{< fin "mecanique" >}}
