+++
title = "Correction avancement"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Corrigé de la feuille « 3 exercices » (exos-avancement.pdf du site du cours)
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/corrections/ · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/corrections/titre-exos.svg" alt="Trois cuves de l’orangé au vert, un chameau et un flacon d’eau oxygénée">
<h1>Avancement&nbsp;: 3 exercices</h1>
<p class="sub">Correction</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/corrections/p-alcool.svg" alt="Du sang et du dichromate donnent un mélange">
<span class="num">1</span>
<h2>Taux d'alcoolémie</h2>
</div>

---

<p class="nb" style="font-size:.82em">$\ce{3 C2H6O + 2 Cr2O7^2- + 16 H+ -> 3 C2H4O2 + 4 Cr^3+ + 11 H2O}$</p>
<div><img class="dessin" style="width:560px" src="/corrections/p-alcool.svg" alt="Du sang et du dichromate donnent un mélange"></div>
<p class="fragment fade-up">L'<span class="imp">éthanol</span> du sang consomme du <span class="imp">dichromate</span>, orangé.<br>Le dichromate disparu renseigne donc sur l'alcool présent.</p>

---

<h3>Question 1</h3>
<p class="ask">Pourquoi peut-on suivre la réaction par spectrophotométrie&nbsp;?</p>
<div class="cote">
<div>
<ul style="font-size:.86em">
<li class="fragment fade-up">Les ions $\ce{Cr2O7^2-}$ sont <b>colorés</b>&nbsp;: ils absorbent à la longueur d'onde de travail.</li>
<li class="fragment fade-up">Quand l'avancement augmente, leur concentration diminue.</li>
<li class="fragment fade-up">L'absorbance, qui lui est <b>proportionnelle</b>, diminue aussi.</li>
</ul>
</div>
<img src="/corrections/couleurs.svg" alt="La solution passe de l’orangé au vert ; l’absorbance passe de 2,50 à 0" style="width:430px">
</div>

{{%note%}}
Le document 3 de l'énoncé indique 420 mm : lire 420 nm. À cette longueur d'onde, on admet que seul le dichromate absorbe (c'est ce que suppose la relation A = k × [Cr2O7²⁻]). Valeurs du dessin : cas où tout le dichromate disparaîtrait, ce qui ne sera pas le cas ici.
{{%/note%}}

---

<h3>Question 2</h3>
<div class="fragment fade-up">
<table class="tav serre" style="font-size:.54em">
<tr class="eq"><th>État</th><th>Avancement<br>(mol)</th><th>3 C₂H₆O</th><th><i class="op">+</i>2 Cr₂O₇²⁻</th><th><i class="op">+</i>16 H⁺</th><th><i class="op">⟶</i>3 C₂H₄O₂</th><th><i class="op">+</i>4 Cr³⁺</th><th><i class="op">+</i>11 H₂O</th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td><i>n</i><sub>1</sub></td><td><i>n</i><sub>2</sub></td><td>excès</td><td>0</td><td>0</td><td>excès</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td><i>n</i><sub>1</sub> − 3<i>x</i></td><td><i>n</i><sub>2</sub> − 2<i>x</i></td><td>excès</td><td>3<i>x</i></td><td>4<i>x</i></td><td>excès</td></tr>
</table>
</div>
<p class="petit fragment fade-up"><i>n</i><sub>1</sub>&nbsp;: éthanol dans les 2,0&nbsp;mL de sang<br><i>n</i><sub>2</sub>&nbsp;: dichromate introduit</p>

---

<h3>Question 3</h3>
<p class="ask">Quelle quantité de dichromate a-t-on introduite&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n_2 = [\ce{Cr2O7^2-}]_0 \times V_2$</p>
<p class="fragment fade-up">$n_2 = \pu{2,0E-2 mol*L-1} \times \pu{10,0E-3 L}$</p>
<p class="fragment fade-up">$n_2 = \pu{2,0E-4 mol}$</p>
</div>

---

<h3>Question 4</h3>
<p class="ask">Et si le dichromate était limitant&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">Il serait épuisé&nbsp;: $n_2 - 2\,x_\text{max} = 0$</p>
<p class="fragment fade-up">$x_\text{max} = \dfrac{n_2}{2} = \dfrac{\pu{2,0E-4 mol}}{2}$</p>
<p class="fragment fade-up">$x_\text{max} = \pu{1,0E-4 mol}$</p>
</div>

---

<h3>Question 5</h3>
<p class="ask">Relier $[\ce{Cr2O7^2-}]$ à l'avancement.</p>
<p class="fragment fade-up">À l'avancement $x$, il reste $n_2 - 2\,x$ de dichromate,<br>dans le volume <b>total</b> $V = V_1 + V_2 = \pu{12,0 mL}$.</p>
<div class="formule fragment fade-up">$[\ce{Cr2O7^2-}] = \dfrac{n_2 - 2\,x}{V}$</div>

---

<h3>Question 6</h3>
<p class="ask">Montrer que $x = (10 - 4 \times A_{420}) \times 10^{-5}\ \pu{mol}$.</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$A_{420} = k \times [\ce{Cr2O7^2-}] = k \times \dfrac{n_2 - 2\,x}{V}$</p>
<p class="fragment fade-up">$n_2 - 2\,x = \dfrac{V}{k} \times A_{420}$</p>
<p class="fragment fade-up">$x = \dfrac{n_2}{2} - \dfrac{V}{2\,k} \times A_{420}$</p>
</div>

---

<h3>Question 6</h3>
<p>Il reste à calculer les deux coefficients de $x = \dfrac{n_2}{2} - \dfrac{V}{2\,k} \times A_{420}$&nbsp;:</p>
<div class="cases">
<div class="fragment fade-up">$\dfrac{n_2}{2} = \pu{1,0E-4 mol}$<br>$= \pu{10E-5 mol}$</div>
<div class="fragment fade-up">$\dfrac{V}{2\,k} = \dfrac{\pu{12,0E-3 L}}{2 \times \pu{150 L*mol-1}}$<br>$= \pu{4,0E-5 mol}$</div>
</div>
<div class="formule moy fragment fade-up">$x = (10 - 4 \times A_{420}) \times 10^{-5}\ \pu{mol}$</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`À la fin, la solution est encore orangée&nbsp;: <span class="nb">$A_{420} = 2{,}39$.</span> La transformation étant totale, quel est le réactif limitant&nbsp;?`
    a1=`le dichromate`
    a2=`l'éthanol`
    a3=`les deux`
    a4=`on ne peut pas savoir`
    bonne="2"
    expl=`La transformation est totale&nbsp;: un réactif au moins est épuisé. Ce n'est pas le dichromate, puisqu'il en reste&nbsp;: c'est donc l'éthanol.` >}}

{{%note%}}
La couleur suffit à répondre à la seconde partie de la question 7 ; le calcul de la diapo suivante le confirme. L'eau et les ions H⁺ sont en excès.
{{%/note%}}

---

<h3>Question 7</h3>
<p class="ask">Calculer l'avancement final.</p>
<div class="cote">
<div>
<div class="calcul" style="font-size:.78em">
<p class="fragment fade-up">$x_\text{f} = (10 - 4 \times 2{,}39) \times 10^{-5}\ \pu{mol}$</p>
<p class="fragment fade-up">$x_\text{f} = \pu{4,4E-6 mol}$</p>
</div>
<p class="petit fragment fade-up">Le dichromate n'aurait été épuisé qu'à <span class="nb">$\pu{1,0E-4 mol}$&nbsp;:</span> on en est loin.</p>
<p class="nb fragment fade-up">Le réactif limitant est l'<span class="imp">éthanol</span>.</p>
</div>
<img src="/corrections/absorbance-x.svg" alt="L’absorbance décroît en ligne droite de 2,5 à 0 quand l’avancement passe de 0 à 10 × 10⁻⁵ mol ; l’état final est tout près du départ" style="width:470px">
</div>

{{%note%}}
10 − 9,56 = 0,44 : on soustrait deux nombres voisins. Une erreur de 0,01 sur l'absorbance change le résultat de près de 10 %.
{{%/note%}}

---

<h3>Question 8</h3>
<p class="ask">Quelle masse d'éthanol dans les 2,0&nbsp;mL de sang&nbsp;?</p>
<p class="petit">L'éthanol est épuisé&nbsp;: $n_1 - 3\,x_\text{f} = 0$</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n_1 = 3\,x_\text{f} = 3 \times \pu{4,4E-6 mol} = \pu{1,3E-5 mol}$</p>
<p class="fragment fade-up">$M(\ce{C2H6O}) = 2 \times 12 + 6 \times 1 + 16 = \pu{46 g*mol-1}$</p>
<p class="fragment fade-up">$m_1 = n_1 \times M(\ce{C2H6O}) = \pu{6,1E-4 g}$</p>
</div>

{{%note%}}
Les masses molaires atomiques ne sont pas données dans l'énoncé. On garde la valeur non arrondie de n1 (1,32 × 10⁻⁵ mol) pour le calcul de la masse.
{{%/note%}}

---

<h3>Question 9</h3>
<p class="ask">Le conducteur est-il en infraction&nbsp;?</p>
<p class="fragment fade-up">Dans un litre, il y a $\dfrac{\pu{1000 mL}}{\pu{2,0 mL}} = 500$ fois plus d'éthanol&nbsp;:</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$500 \times \pu{6,1E-4 g} = \pu{0,30 g}$ par litre de sang</p>
</div>
<p class="fragment fade-up">$\pu{0,30 g*L-1} \lt \pu{0,5 g*L-1}$&nbsp;: <span class="corr">pas d'infraction</span></p>
<p class="petit mut fragment fade-up">En permis probatoire, la limite est de $\pu{0,2 g*L-1}$&nbsp;: il serait en infraction.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="jaune" hidden></i>
<img src="/corrections/p-chameau.svg" alt="Un chameau à une bosse">
<span class="num">2</span>
<h2>Chameaux</h2>
</div>

---

<h3>Question 1</h3>
<p class="ask">Équation de la combustion de la tristéarine&nbsp;?</p>
<p class="petit">$\ce{C57H110O6 + ?\,O2 -> ?\,CO2 + ?\,H2O}$</p>
<div class="calcul" style="font-size:.8em">
<p class="fragment fade-up"><b class="imp">C</b>&nbsp;: 57 à gauche, donc $\ce{57 CO2}$</p>
<p class="fragment fade-up"><b class="imp">H</b>&nbsp;: 110 à gauche, donc $\ce{55 H2O}$</p>
<p class="fragment fade-up"><b class="imp">O</b>&nbsp;: $2 \times 57 + 55 = 169$ à droite, dont 6 viennent de la graisse.<br>Il en manque 163, soit $\frac{163}{2}$&nbsp;molécules de $\ce{O2}$.</p>
</div>
<div class="formule moy fragment fade-up">$\ce{2 C57H110O6 + 163 O2 -> 114 CO2 + 110 H2O}$</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Le chameau brûle 1,0&nbsp;kg de graisse. Quelle masse d'eau <span class="nb">produit-il</span>&nbsp;?`
    a1=`environ 100&nbsp;g`
    a2=`environ 500&nbsp;g`
    a3=`exactement 1,0&nbsp;kg`
    a4=`un peu plus de 1,0&nbsp;kg`
    img="/corrections/p-chameau.svg" alt="Un chameau"
    bonne="4"
    expl=`L'eau formée contient l'hydrogène de la graisse, mais surtout de l'oxygène <b>pris dans l'air</b>. La suite le vérifie.` >}}

{{%note%}}
Conception visée : il ne peut pas se former plus d'eau qu'il n'y avait de graisse. On oublie la masse du dioxygène.
{{%/note%}}

---

<h3>Question 2</h3>
<div>
<table class="tav serre">
<tr class="eq"><th>État</th><th>Avancement<br>(mol)</th><th>2 C₅₇H₁₁₀O₆</th><th><i class="op">+</i>163 O₂</th><th><i class="op">⟶</i>114 CO₂</th><th><i class="op">+</i>110 H₂O</th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td><i>n</i><sub>1</sub></td><td><i>n</i><sub>2</sub></td><td>0</td><td>0</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td><i>n</i><sub>1</sub> − 2<i>x</i></td><td><i>n</i><sub>2</sub> − 163<i>x</i></td><td>114<i>x</i></td><td>110<i>x</i></td></tr>
</table>
</div>
<p class="fragment fade-up">Combien de tristéarine dans 1,0&nbsp;kg&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$M(\ce{C57H110O6}) = 57 \times 12 + 110 \times 1 + 6 \times 16 = \pu{890 g*mol-1}$</p>
<p class="fragment fade-up">$n_1 = \dfrac{m}{M} = \dfrac{\pu{1,0E3 g}}{\pu{890 g*mol-1}} = \pu{1,12 mol}$</p>
</div>

---

<h3>Question 2</h3>
<p>Toute la tristéarine réagit&nbsp;: $n_1 - 2\,x_\text{max} = 0$</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$x_\text{max} = \dfrac{n_1}{2} = \pu{0,562 mol}$</p>
</div>
<p class="fragment fade-up">Le dioxygène <b>nécessaire</b>, c'est la plus petite quantité qui suffit&nbsp;: lui aussi est alors tout juste épuisé, et le mélange est <span class="imp">stœchiométrique</span>.</p>

{{%note%}}
On garde un chiffre de plus dans les calculs intermédiaires ; les résultats sont donnés avec deux chiffres significatifs, comme la masse de 1,0 kg.
{{%/note%}}

---

<h3>Question 2</h3>
<div class="cases" style="font-size:1.05em">
<div class="fragment fade-up"><b>dioxygène nécessaire</b><br>$n_2 - 163\,x_\text{max} = 0$<br>$n_2 = 163 \times \pu{0,562 mol}$<br><span class="imp">$n_2 = \pu{92 mol}$</span></div>
<div class="fragment fade-up"><b>eau libérée</b><br>$n(\ce{H2O}) = 110\,x_\text{max}$<br>$= 110 \times \pu{0,562 mol}$<br><span class="imp">$n(\ce{H2O}) = \pu{62 mol}$</span></div>
</div>

---

<h3>Question 3</h3>
<p class="ask">Quel volume d'eau cela représente-t-il&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$m(\ce{H2O}) = n(\ce{H2O}) \times M(\ce{H2O}) = \pu{62 mol} \times \pu{18 g*mol-1}$</p>
<p class="fragment fade-up">$m(\ce{H2O}) = \pu{1,1E3 g} = \pu{1,1 kg}$</p>
<p class="fragment fade-up">$V(\ce{H2O}) = \dfrac{m(\ce{H2O})}{\rho_\text{eau}} = \dfrac{\pu{1,1 kg}}{\pu{1,0 kg*L-1}} = \pu{1,1 L}$</p>
</div>

---

<div class="cote">
<div>
<p>Plus d'eau que de graisse&nbsp;?</p>
<p class="fragment fade-up">La masse est conservée&nbsp;: il faut compter le <span class="imp">dioxygène</span>, presque trois fois plus lourd que la graisse.</p>
</div>
<img src="/corrections/masses.svg" alt="1,0 kg de graisse et 2,9 kg de dioxygène donnent 1,1 kg d’eau et 2,8 kg de dioxyde de carbone : 3,9 kg des deux côtés" style="width:560px">
</div>

{{%note%}}
92 mol × 32 g/mol = 2,9 kg de dioxygène ; 114 × 0,562 = 64 mol de CO2, soit 64 × 44 g = 2,8 kg.
{{%/note%}}

---

<h3>Question 4</h3>
<p class="ask">De quel volume d'air a-t-il besoin&nbsp;?</p>
<div class="cote">
<div>
<p class="petit">L'air contient environ 20&nbsp;% de dioxygène&nbsp;:<br>il en faut <b>5&nbsp;fois plus</b> que de dioxygène pur.</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$V(\ce{O2}) = n_2 \times V_\text{m}$</p>
<p class="fragment fade-up">$V_\text{air} = 5 \times \pu{92 mol} \times \pu{24 L*mol-1}$</p>
<p class="fragment fade-up">$V_\text{air} = \pu{1,1E4 L} = \pu{11 m^3}$</p>
</div>
</div>
<img class="fragment fade-up" src="/corrections/onze-m3.svg" alt="Un cube de 2,2 m de côté à côté d’une personne" style="width:400px">
</div>

---

<p class="ask">La bosse est-elle une réserve d'eau&nbsp;?</p>
<p class="fragment fade-up">Pour inspirer tout cet air, le chameau doit aussi l'expirer… chargé de vapeur d'eau.</p>
<p class="fragment fade-up">Dans l'air sec du désert, il perd ainsi à peu près autant d'eau que la graisse lui en apporte.</p>
<p class="fragment fade-up">La bosse est surtout une <span class="imp">réserve d'énergie</span>.</p>

{{%note%}}
Ordre de grandeur : l'air expiré à 37 °C contient au plus 44 g de vapeur d'eau par m³, et l'animal ne prélève qu'une partie du dioxygène inspiré : il doit donc respirer plusieurs fois 11 m³. Le chameau limite cette perte en refroidissant l'air expiré dans ses fosses nasales.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/corrections/p-flacon.svg" alt="Un flacon d’eau oxygénée à 10 volumes">
<span class="num">3</span>
<h2>Eau oxygénée</h2>
</div>

---

<h3>Question 1</h3>
<p class="ask">Quel volume de dioxygène le flacon peut-il libérer&nbsp;?</p>
<p>«&nbsp;10&nbsp;volumes&nbsp;»&nbsp;: la solution libère <span class="imp">10&nbsp;fois son volume</span> de dioxygène.</p>
<div class="fragment fade-up"><img class="dessin" style="width:700px" src="/corrections/dix-volumes.svg" alt="Un flacon de 200 mL libère dix volumes de 200 mL de dioxygène"></div>
<div class="formule moy fragment fade-up">$V(\ce{O2}) = 10 \times \pu{200 mL} = \pu{2,0 L}$</div>

{{%note%}}
La contenance du flacon, 200 mL, se lit sur la photo de l'énoncé.
{{%/note%}}

---

<h3>Question 2</h3>
<p class="ask">Quelle quantité de dioxygène&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n(\ce{O2}) = \dfrac{V(\ce{O2})}{V_\text{m}}$</p>
<p class="fragment fade-up">$n(\ce{O2}) = \dfrac{\pu{2,0 L}}{\pu{24 L*mol-1}}$</p>
<p class="fragment fade-up">$n(\ce{O2}) = \pu{8,3E-2 mol}$</p>
</div>

---

<h3>Question 3</h3>
<p class="ask">Quelle quantité de peroxyde d'hydrogène y avait-il&nbsp;?</p>
<div class="fragment fade-up">
<table class="tav">
<tr class="eq"><th>État</th><th>Avancement<br>(mol)</th><th>2 H₂O₂</th><th><i class="op">⟶</i>2 H₂O</th><th><i class="op">+</i>O₂</th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td><i>n</i><sub>1</sub></td><td>0</td><td>0</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td><i>n</i><sub>1</sub> − 2<i>x</i></td><td>2<i>x</i></td><td><i>x</i></td></tr>
<tr><th>final</th><th><i>x</i><sub>max</sub></th><td class="nul">0</td><td>2<i>x</i><sub>max</sub></td><td><i>x</i><sub>max</sub></td></tr>
</table>
</div>
<p class="fragment fade-up">Pas d'autre réactif&nbsp;: si la transformation est totale,<br>le peroxyde d'hydrogène est forcément <span class="imp">limitant</span>.</p>

---

<h3>Question 3</h3>
<p>Le dioxygène formé donne l'avancement&hellip;</p>
<div class="calcul" style="font-size:.86em">
<p>$x_\text{max} = n(\ce{O2}) = \pu{8,3E-2 mol}$</p>
</div>
<p class="fragment fade-up">&hellip; et l'avancement donne le peroxyde d'hydrogène de départ&nbsp;:</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n_1 - 2\,x_\text{max} = 0$</p>
<p class="fragment fade-up">$n_1 = 2\,x_\text{max} = \pu{0,17 mol}$</p>
</div>

---

<h3>Question 4</h3>
<p class="ask">Quelles précautions prendre&nbsp;?</p>
<p>Il faut le pourcentage en masse.</p>
<div class="cases" style="font-size:.86em">
<div class="fragment fade-up"><b>peroxyde d'hydrogène</b><br>$m = n_1 \times M(\ce{H2O2})$<br>$= \pu{0,167 mol} \times \pu{34 g*mol-1}$<br><span class="imp">$= \pu{5,7 g}$</span></div>
<div class="fragment fade-up"><b>solution</b> (densité 1,0)<br>$m_\text{solution} = \rho \times V$<br>$= \pu{1,0 g*mL-1} \times \pu{200 mL}$<br><span class="imp">$= \pu{200 g}$</span></div>
</div>
<p class="petit fragment fade-up">$\dfrac{\pu{5,7 g}}{\pu{200 g}} \times 100 = 2{,}8\ \%$</p>
<p class="fragment fade-up">Moins de 5&nbsp;%&nbsp;: <span class="corr">aucune précaution particulière</span></p>

---

<h3>À quoi sert l'eau oxygénée&nbsp;?</h3>
<div class="cases" style="font-size:.78em">
<div class="fragment fade-up"><img src="/corrections/u-papier.svg" alt="">blanchir<br>la pâte à papier</div>
<div class="fragment fade-up"><img src="/corrections/u-cheveux.svg" alt="">décolorer<br>les cheveux</div>
<div class="fragment fade-up"><img src="/corrections/u-fusee.svg" alt="">propulser<br>des fusées</div>
<div class="fragment fade-up"><img src="/corrections/u-scarabee.svg" alt="">se défendre</div>
</div>
<p class="petit fragment fade-up">Le scarabée bombardier projette sur ses prédateurs un liquide à $\pu{100 °C}$, chauffé par la réaction du peroxyde d'hydrogène.</p>

{{%note%}}
Les fusées utilisent du peroxyde d'hydrogène très concentré : sa dismutation, catalysée, dégage de la vapeur d'eau et du dioxygène brûlants. Dans l'abdomen du scarabée bombardier, il réagit avec de l'hydroquinone.
{{%/note%}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/avancement/">Retour au site</a>
