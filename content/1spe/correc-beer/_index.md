+++
title = "Correction Bétadine"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Corrigé de l'activité « La Bétadine » (act-beer1.pdf du site du cours)
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/corrections/ · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/corrections/titre-betadine.svg" alt="Un flacon de Bétadine, sept cuves de plus en plus foncées et un spectrophotomètre">
<h1>La Bétadine</h1>
<p class="sub">Correction</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/corrections/dil-betadine.svg" alt="5,0 mL de solution mère S0 versés dans une fiole de 250,0 mL">
<span class="num">1</span>
<h2>Préparer les solutions</h2>
</div>

---

<h3>Question 1</h3>
<p class="ask">Quelle masse de diiode dissoudre&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n_0 = C_0 \times V = \pu{2,00E-2 mol*L-1} \times \pu{0,2500 L}$</p>
<p class="fragment fade-up">$n_0 = \pu{5,00E-3 mol}$</p>
<p class="fragment fade-up">$m_0 = n_0 \times M(\ce{I2}) = \pu{5,00E-3 mol} \times 2 \times \pu{126,9 g*mol-1}$</p>
<p class="fragment fade-up">$m_0 = \pu{1,27 g}$</p>
</div>

{{%note%}}
Le diiode est formé de molécules I2 : la masse molaire est 2 × 126,9 g/mol.
{{%/note%}}

---

<h3>Question 2</h3>
<p class="ask">Quelle verrerie choisir pour préparer S<sub>3</sub>&nbsp;?</p>
<div class="calcul" style="font-size:.8em">
<p class="fragment fade-up">$F = \dfrac{C_0}{C_3} = \dfrac{\pu{2,00E-2 mol*L-1}}{\pu{0,40E-3 mol*L-1}} = 50$</p>
<p class="fragment fade-up">Le soluté est conservé&nbsp;: $C_0 \times V_\text{mère} = C_3 \times V_\text{fille}$, donc $\dfrac{V_\text{fille}}{V_\text{mère}} = 50$</p>
</div>
<div class="cases" style="font-size:.8em">
<div class="fragment fade-up">fiole de 50,0&nbsp;mL<br>pipette de 1,0&nbsp;mL<br><small>absente de la liste</small></div>
<div class="fragment fade-up">fiole de 100,0&nbsp;mL<br>pipette de 2,0&nbsp;mL<br><small>absente de la liste</small></div>
<div class="fort fragment fade-up"><b>fiole de 250,0&nbsp;mL<br>pipette de 5,0&nbsp;mL</b><br>disponible</div>
</div>

---

<h3>Question 2</h3>
<div class="etapes">
<div><img src="/corrections/bet-etape1.svg" alt="" style="height:300px"><span class="no">1</span>verser S<sub>0</sub> dans un bécher et en prélever 5,0&nbsp;mL à la pipette jaugée</div>
<div class="fragment fade-up"><img src="/corrections/bet-etape2.svg" alt="" style="height:300px"><span class="no">2</span>verser dans la fiole jaugée de 250,0&nbsp;mL</div>
<div class="fragment fade-up"><img src="/corrections/bet-etape3.svg" alt="" style="height:300px"><span class="no">3</span>ajouter de l'eau distillée et agiter à mi-chemin</div>
<div class="fragment fade-up"><img src="/corrections/bet-etape4.svg" alt="" style="height:300px"><span class="no">4</span>compléter jusqu'au trait de jauge, boucher et agiter</div>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/corrections/spectre-i2.svg" alt="Spectre d’absorption du diiode, maximal vers 475 nm">
<span class="num">2</span>
<h2>Choisir la longueur d'onde</h2>
</div>

---

<h3>Question 3.1</h3>
<p class="ask">Pourquoi la solution est-elle jaune-orange&nbsp;?</p>
<div class="cote">
<div>
<ul style="font-size:.86em">
<li class="fragment fade-up">Le diiode absorbe surtout entre 400 et 500&nbsp;nm&nbsp;: le <b>violet</b> et le <b>bleu</b>.</li>
<li class="fragment fade-up">On voit ce qui n'est pas absorbé, donc la <span class="imp">couleur complémentaire</span>.</li>
<li class="fragment fade-up">Sur le cercle de l'énoncé, le <b>jaune</b> fait face au violet et l'<b>orange</b> fait face au bleu.</li>
</ul>
</div>
<img src="/corrections/spectre-i2.svg" alt="Spectre d’absorption du diiode" style="width:470px">
</div>

{{%note%}}
Le cercle est celui de l'énoncé : violet et jaune sont opposés, bleu et orange aussi.
{{%/note%}}

---

<h3>Question 3.2</h3>
<p class="ask">Sur quelle longueur d'onde régler l'appareil&nbsp;?</p>
<div class="cote">
<div>
<p class="fragment fade-up">Au maximum d'absorption&nbsp;:<br><span class="corr">$\lambda_\text{max} \approx \pu{475 nm}$</span></p>
<ul class="petit">
<li class="fragment fade-up">Un petit écart de concentration y produit le plus grand écart d'absorbance&nbsp;: la mesure est plus <b>précise</b>.</li>
<li class="fragment fade-up">Au sommet, la courbe est presque plate&nbsp;: un léger décalage du réglage change peu le résultat.</li>
</ul>
</div>
<img src="/corrections/spectre-i2.svg" alt="Spectre d’absorption du diiode" style="width:470px">
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/corrections/p-gamme.svg" alt="Un flacon de Bétadine et trois cuves étalons">
<span class="num">3</span>
<h2>Utiliser la loi de Beer-Lambert</h2>
</div>

---

<h3>Question 4.1</h3>
<p class="ask">La loi est-elle vérifiée, sans tracer de graphique&nbsp;?</p>
<p class="petit">Si $A$ et $C$ sont proportionnelles, le quotient $\dfrac{A}{C}$ est le même pour toutes les solutions.</p>
<table class="tav serre" style="font-size:.66em">
<tr><th>Solution</th><th>S<sub>1</sub></th><th>S<sub>2</sub></th><th>S<sub>3</sub></th><th>S<sub>4</sub></th><th>S<sub>5</sub></th><th>S<sub>6</sub></th><th>S<sub>7</sub></th></tr>
<tr><th><i>C</i> (mmol·L⁻¹)</th><td>0,10</td><td>0,20</td><td>0,40</td><td>0,50</td><td>0,60</td><td>0,80</td><td>1,0</td></tr>
<tr><th><i>A</i></th><td>0,14</td><td>0,27</td><td>0,58</td><td>0,70</td><td>0,85</td><td>1,18</td><td>1,41</td></tr>
<tr class="fragment fade-up"><th><i>A</i> / <i>C</i> (L·mmol⁻¹)</th><td class="nul">1,40</td><td class="nul">1,35</td><td class="nul">1,45</td><td class="nul">1,40</td><td class="nul">1,42</td><td class="nul">1,48</td><td class="nul">1,41</td></tr>
</table>
<p class="petit fragment fade-up">Les quotients sont voisins, sans tendance à la hausse ni à la baisse&nbsp;:<br>la loi de Beer-Lambert est <span class="imp">vérifiée</span> sur cette gamme.</p>

{{%note%}}
Un chiffre de plus que ne le permettent les données, pour montrer la dispersion : environ 5 % de part et d'autre de la moyenne, ce qui reste compatible avec des mesures données à 0,01 près et des concentrations à deux chiffres significatifs.
{{%/note%}}

---

<h3>Question 4.2</h3>
<p class="ask">Retrouver $A = 1{,}42 \times 10^3 \times C$.</p>
<p>Le coefficient $k$ est la moyenne des quotients&nbsp;:</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$k = \dfrac{1{,}40 + 1{,}35 + 1{,}45 + 1{,}40 + 1{,}42 + 1{,}48 + 1{,}41}{7}$</p>
<p class="fragment fade-up">$k = \pu{1,42 L*mmol-1}$</p>
<p class="fragment fade-up">Avec $C$ en $\pu{mol*L-1}$&nbsp;: $k = \pu{1,42E3 L*mol-1}$</p>
</div>
<div class="formule fragment fade-up">$A = 1{,}42 \times 10^3 \times C$</div>

{{%note%}}
La moyenne des quotients arrondis vaut 1,416 ; sans arrondi intermédiaire, 1,415. La modélisation par une fonction linéaire à la calculatrice donne 1,43. La troisième décimale n'a pas de sens ici : les trois valeurs sont compatibles avec 1,42.
{{%/note%}}

---

<h3>Question 4.3</h3>
<p class="ask">Pourquoi ne pas mesurer directement la Bétadine&nbsp;?</p>
<p class="petit">L'étiquette annonce 10&nbsp;g de polyvidone iodée pour 100&nbsp;mL.</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n = \dfrac{m}{M} = \dfrac{\pu{10 g}}{\pu{2362,8 g*mol-1}} = \pu{4,2E-3 mol}$</p>
<p class="fragment fade-up">$C = \dfrac{n}{V} = \dfrac{\pu{4,2E-3 mol}}{\pu{0,100 L}} = \pu{42 mmol*L-1}$</p>
</div>
<p class="fragment fade-up">C'est 42&nbsp;fois plus que S<sub>7</sub>, la plus concentrée&nbsp;:<br>la Bétadine est <span class="imp">hors gamme</span>.</p>
<p class="petit fragment fade-up">Rien ne dit que la loi de Beer-Lambert y soit encore vérifiée.</p>

{{%note%}}
Une mole de polyvidone iodée apporte une mole de diiode : c'est ce que suppose l'énoncé.
{{%/note%}}

---

<h3>Question 4.4</h3>
<p class="ask">Quelle absorbance attendre après dilution&nbsp;?</p>
<div><img class="dessin" style="width:560px" src="/corrections/hors-gamme.svg" alt="La Bétadine, à 42 mmol/L, est hors de la gamme étalon ; diluée 200 fois, à 0,21 mmol/L, elle y entre"></div>
<div class="calcul" style="font-size:.78em">
<p class="fragment fade-up">$C' = \dfrac{\pu{42 mmol*L-1}}{200} = \pu{0,21 mmol*L-1}$, dans la gamme</p>
<p class="fragment fade-up">$A = 1{,}42 \times 10^3 \times 0{,}21 \times 10^{-3} = 0{,}30$</p>
</div>

---

<div class="formule moy">$A = 0{,}30$</div>
<p class="fragment fade-up">Une absorbance voisine de 0,30 confirmerait l'étiquette.</p>
<p class="petit fragment fade-up">C'est cohérent&nbsp;: à $\pu{0,20 mmol*L-1}$, la solution S<sub>2</sub> a une absorbance de 0,27.</p>

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/spectro/">Retour au site</a>
