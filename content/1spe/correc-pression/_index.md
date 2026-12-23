+++
title = "Correction fosse de plongée"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Corrigé de l'activité « Plongée sous-marine en fosse » (act-pression1.pdf du site du cours)
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/pression/ · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/pression/hero.svg" alt="Un plongeur et des bulles qui grossissent en montant">
<h1>Plongée sous-marine en fosse</h1>
<p class="sub">Correction</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/pression/p-eau.svg" alt="Forces plus grandes en profondeur">
<span class="num">1</span>
<h2>Pression à une profondeur donnée</h2>
</div>

---

<h3>Question 1.1</h3>
<p class="ask">Comment évolue la pression quand le plongeur descend&nbsp;?</p>
<p class="fragment fade-up">Elle <span class="imp">augmente</span> régulièrement avec la profondeur&nbsp;:<br>à chaque mètre, la même quantité s'ajoute.</p>

{{%note%}}
Attention au vocabulaire : la pression n'est pas proportionnelle à la profondeur, puisqu'elle n'est pas nulle à la surface. C'est l'augmentation de pression qui l'est.
{{%/note%}}

---

<h3>Question 1.2</h3>
<p class="ask">À 20&nbsp;mètres, la pression est-elle bien le triple<br>de la pression atmosphérique&nbsp;?</p>
<div class="cote">
<div>
<ul style="font-size:.86em">
<li class="fragment fade-up">B à la surface&nbsp;: $z_B = 0$<br>$P_B = \pu{1,013E5 Pa}$</li>
<li class="fragment fade-up">A au fond&nbsp;: $z_A = \pu{-20 m}$<br>$P_A$ inconnue</li>
</ul>
</div>
<img src="/pression/c-axe.svg" alt="B à la surface, A au fond, axe des altitudes vers le haut" style="width:400px">
</div>

---

<h3>Question 1.2</h3>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$P_B - P_A = \rho g (z_A - z_B)$</p>
<p class="fragment fade-up">$P_A = P_B - \rho g (z_A - z_B)$</p>
<p class="fragment fade-up">$P_A = \pu{1,013E5} - \pu{1,0E3} \times 9{,}81 \times (-20 - 0)$</p>
</div>
<div class="formule moy fragment fade-up">$P_A = \pu{3,0E5 Pa}$</div>
<p class="fragment fade-up">$\dfrac{P_A}{P_B} = \dfrac{3{,}0}{1{,}0}$&nbsp;: environ <span class="corr">trois fois</span> la pression atmosphérique.</p>

---

<h3>Question 1.3</h3>
<p class="ask">Que représente $P_0$, la pression pour $h = 0$&nbsp;?</p>
<p class="fragment fade-up">$P_0 = \pu{101,3E3 Pa} = \pu{1,013E5 Pa}$</p>
<p class="fragment fade-up">À la surface, le liquide touche l'air&nbsp;: c'est la <span class="imp">pression atmosphérique</span>.</p>

---

<h3>Question 1.4</h3>
<p class="ask">Les mesures sont-elles compatibles avec la loi&nbsp;?</p>
<div class="cases">
<div class="fragment fade-up"><b>mesures</b><br>$P = \pu{9,771E3} \times h + \pu{101,3E3}$</div>
<div class="fragment fade-up"><b>loi</b><br>$P = \rho g \times h + P_0$</div>
</div>
<p class="fragment fade-up">$\rho g = \pu{1,0E3} \times 9{,}81 = \pu{9,81E3 Pa/m}$</p>
<p class="fragment fade-up">Écart entre les pentes&nbsp;: <span class="corr">$0{,}4\,\%$</span>. Les mesures sont compatibles avec la loi.</p>

{{%note%}}
La loi s'écrit P_A = P_B − ρg(z_A − z_B) ; avec z_A = −h, z_B = 0 et P_B = P0, on obtient P = ρ g h + P0. Écart : (9,81 − 9,771) / 9,81 = 0,4 %.
{{%/note%}}

---

<h3>Question 1.5</h3>
<p class="ask">Quelles sources d'erreurs&nbsp;?</p>
<ul>
<li class="fragment fade-up">Lecture de la <b>profondeur</b>.</li>
<li class="fragment fade-up">Précision du <b>capteur</b> de pression.</li>
<li class="fragment fade-up">Eau entrée dans le tube&nbsp;: la profondeur à compter est celle du niveau <b>dans</b> le tube.</li>
</ul>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/pression/p-seringue.svg" alt="De l’air comprimé">
<span class="num">2</span>
<h2>Autonomie d'un plongeur</h2>
</div>

---

<h3>Question 2.1</h3>
<p class="ask">Relation entre $P_1$, $V_1$, $P_2$ et $V_2$&nbsp;?</p>
<p class="fragment fade-up">Même air, même température&nbsp;: loi de <span class="imp">Mariotte</span>.</p>
<div class="formule fragment fade-up">$P_1 \times V_1 = P_2 \times V_2$</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Le plongeur respire le même volume à chaque inspiration. Quand il descend, <span class="nb">son autonomie…</span>`
    a1=`augmente`
    a2=`diminue`
    a3=`ne change pas`
    bonne="2"
    expl=`La pression augmente, donc l'air de la bouteille offre un volume plus petit. Il est épuisé plus vite.` >}}

{{%note%}}
Question 2.2 de l'énoncé.
{{%/note%}}

---

<h3>Question 2.3</h3>
<p class="ask">Quel volume d'air à 20&nbsp;m de profondeur&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$V_2 = \dfrac{P_1 \times V_1}{P_2} = \dfrac{\pu{200 bar} \times \pu{12 L}}{\pu{3,0 bar}}$</p>
<p class="fragment fade-up">$V_2 = \pu{8,0E2 L}$</p>
</div>
<div class="fragment fade-up"><img class="dessin" style="width:620px" src="/pression/c-air.svg" alt="12 litres d’air à 200 bar occupent 800 litres à 3,0 bar"></div>

---

<h3>Question 2.3</h3>
<p class="ask">Combien de temps peut-il rester&nbsp;?</p>
<div class="formule fragment fade-up">$\Delta t = \dfrac{\pu{8,0E2 L}}{\pu{15 L*min-1}} = \pu{53 min}$</div>

{{%note%}}
Pour aller plus loin : quand la bouteille est à la pression de l'eau, 12 L y restent et ne sortent plus. Le volume réellement disponible est 788 L, ce qui donne encore 53 min.
{{%/note%}}

---

<h3>Question 2.4</h3>
<p class="ask">Et avec une réserve de 50&nbsp;bars&nbsp;?</p>
<p class="fragment fade-up">Une partie de l'air doit rester dans la bouteille&nbsp;:<br>la durée de la plongée est <span class="corr">réduite</span>.</p>

{{%note%}}
Avec le calcul : (200 − 50) × 12 / 3,0 = 600 L, soit 40 min.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/pression/p-force.svg" alt="Forces pressantes">
<span class="num">3</span>
<h2>La manœuvre de Valsalva</h2>
</div>

---

<h3>Question 3.1</h3>
<p class="ask">Relation entre $P$, $F$ et $S$&nbsp;?</p>
<div class="formule fragment fade-up">$F = P \times S$</div>

---

<h3>Question 3.2</h3>
<p class="ask">Force exercée par l'air sur le tympan&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$P = \pu{1,0 bar} = \pu{1,0E5 Pa}$</p>
<p class="fragment fade-up">$S = \pu{70 mm2} = \pu{70E-6 m2}$</p>
<p class="fragment fade-up">$F_1 = \pu{1,0E5 Pa} \times \pu{70E-6 m2}$</p>
</div>
<div class="formule moy fragment fade-up">$F_1 = \pu{7,0 N}$</div>

{{%note%}}
1 mm = 10⁻³ m, donc 1 mm² = 10⁻⁶ m².
{{%/note%}}

---

<h3>Question 3.3</h3>
<p class="ask">Représenter les deux forces, à l'échelle<br>1&nbsp;cm pour 7&nbsp;N.</p>
<p class="fragment fade-up">$F_1 = \pu{7,0 N}$&nbsp;: <span class="corr">1&nbsp;cm</span> &emsp; $F_2 = \pu{21 N}$&nbsp;: <span class="corr">3&nbsp;cm</span></p>
<div class="fragment fade-up"><img class="dessin" style="width:310px" src="/pression/tympan-a.svg" alt="L’eau pousse trois fois plus fort que l’air sur le tympan"></div>
<p class="fragment fade-up">Les forces ne se compensent pas&nbsp;: le tympan se déforme, d'où la <span class="imp">douleur</span>.</p>

---

<h3>Question 3.4</h3>
<p class="ask">Pourquoi la manœuvre soulage-t-elle&nbsp;?</p>
<div><img class="dessin" style="width:880px" src="/pression/tympan.svg" alt="Avant et après la manœuvre de Valsalva"></div>
<p class="fragment fade-up">L'air soufflé entre dans l'<span class="imp">oreille moyenne</span>. Les pressions s'égalisent, les deux forces se <span class="corr">compensent</span>.</p>

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/pression/">Retour au site</a>
