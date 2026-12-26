+++
title = "Correction Bleu patenté"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Corrigé de l'évaluation « Colorant et DJA » (dsbeer1.pdf du site du cours)
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/corrections/ · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/corrections/titre-sirop.svg" alt="Un flacon de sirop de menthe, six cuves bleues et un verre">
<h1>Colorant et DJA</h1>
<p class="sub">Correction</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/corrections/spectre-bleu.svg" alt="Spectre du bleu patenté, maximal à 640 nm">
<span class="num">1</span>
<h2>Le spectre du bleu patenté</h2>
</div>

---

<h3>Question 1</h3>
<p class="ask">Relier le spectre au nom du colorant.</p>
<div class="cote">
<div>
<ul style="font-size:.86em">
<li class="fragment fade-up">Un grand pic à <b>640&nbsp;nm</b>&nbsp;: l'<b>orange</b> et le <b>rouge</b> sont absorbés.</li>
<li class="fragment fade-up">Un petit pic vers 410&nbsp;nm, dans le violet.</li>
<li class="fragment fade-up">Le <b>bleu</b> et le <b>vert</b> traversent presque sans perte.</li>
</ul>
<p class="petit fragment fade-up">Sur le cercle de l'énoncé, le bleu fait face à l'orange&nbsp;: la solution est <span class="imp">bleue</span>.</p>
</div>
<img src="/corrections/spectre-bleu.svg" alt="Spectre du bleu patenté" style="width:480px">
</div>

{{%note%}}
En synthèse additive, le bleu des écrans, proche du violet, a pour complémentaire le jaune. Un bleu plus clair, qui contient un peu de vert, a pour complémentaire l'orange.
640 nm est entre l'orange (620 nm) et le rouge (700 nm) : la couleur complémentaire est un bleu qui tire un peu vers le vert.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/corrections/dil-bleu.svg" alt="25,0 mL de S0 versés dans une fiole de 100,0 mL">
<span class="num">2</span>
<h2>Préparer S<sub>2</sub></h2>
</div>

---

<h3>Question 2</h3>
<p class="ask">Quel volume de S<sub>0</sub> prélever&nbsp;?</p>
<div class="cote">
<div>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$F = \dfrac{C_0}{C_2} = \dfrac{\pu{10 µmol*L-1}}{\pu{2,5 µmol*L-1}} = 4$</p>
<p class="fragment fade-up">$V_\text{mère} = \dfrac{V_\text{fille}}{F} = \dfrac{\pu{100,0 mL}}{4}$</p>
<p class="fragment fade-up">$V_\text{mère} = \pu{25,0 mL}$</p>
</div>
</div>
<img src="/corrections/dil-bleu.svg" alt="25,0 mL de S0 versés dans une fiole de 100,0 mL" style="width:430px">
</div>

---

<h3>Question 2</h3>
<div class="etapes">
<div><img src="/corrections/bleu-etape1.svg" alt="" style="height:300px"><span class="no">1</span>verser S<sub>0</sub> dans un bécher et en prélever 25,0&nbsp;mL à la pipette jaugée</div>
<div class="fragment fade-up"><img src="/corrections/bleu-etape2.svg" alt="" style="height:300px"><span class="no">2</span>verser dans une fiole jaugée de 100,0&nbsp;mL</div>
<div class="fragment fade-up"><img src="/corrections/bleu-etape3.svg" alt="" style="height:300px"><span class="no">3</span>ajouter de l'eau distillée et agiter à mi-chemin</div>
<div class="fragment fade-up"><img src="/corrections/bleu-etape4.svg" alt="" style="height:300px"><span class="no">4</span>compléter jusqu'au trait de jauge, boucher et agiter</div>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/corrections/p-sirop.svg" alt="Le sirop, dilué 10 fois, donne la solution S dont on mesure l’absorbance">
<span class="num">3</span>
<h2>Combien de verres&nbsp;?</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Combien de verres de sirop un adulte <span class="nb">peut-il</span> boire par jour sans dépasser la DJA du bleu patenté&nbsp;?`
    a1=`environ 3`
    a2=`environ 30`
    a3=`environ 300`
    a4=`environ 3&nbsp;000`
    bonne="3"
    expl=`C'est ce que donne le calcul qui suit.` >}}

{{%note%}}
Faire voter avant tout calcul, puis revenir au décompte à la fin.
{{%/note%}}

---

<p>Il faut comparer deux quantités de matière&nbsp;:</p>
<div class="cases">
<div class="fragment fade-up"><b class="imp">A</b><br>celle qu'un adulte<br>peut ingérer par jour<br><small>masse de l'adulte et DJA</small></div>
<div class="fragment fade-up"><b class="imp">B</b><br>celle que contient<br>un verre de sirop<br><small>concentration et volume</small></div>
</div>
<p class="fragment fade-up">Le nombre de verres est le quotient $\dfrac{\text{A}}{\text{B}}$.</p>

---

<h3>A. Ce qu'un adulte peut ingérer par jour</h3>
<p>La DJA est de 2,5&nbsp;mg par kilogramme de masse corporelle.<br>Prenons un adulte de <span class="imp">60&nbsp;kg</span>&nbsp;:</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$m_\text{max} = 60 \times \pu{2,5 mg} = \pu{150 mg} = \pu{0,15 g}$</p>
<p class="fragment fade-up">$n_\text{max} = \dfrac{m_\text{max}}{M} = \dfrac{\pu{0,15 g}}{\pu{560,7 g*mol-1}} = \pu{2,7E-4 mol}$</p>
</div>

---

<h3>B. Ce que contient un verre</h3>
<div><img class="dessin" style="width:620px" src="/corrections/p-sirop.svg" alt="Le sirop, dilué 10 fois, donne la solution S dont l’absorbance vaut 0,75"></div>
<div class="calcul" style="font-size:.9em">
<p class="fragment fade-up"><b class="imp">1.</b> l'absorbance de S donne sa concentration&nbsp;;</p>
<p class="fragment fade-up"><b class="imp">2.</b> le sirop est 10&nbsp;fois plus concentré que S&nbsp;;</p>
<p class="fragment fade-up"><b class="imp">3.</b> le volume de sirop dans un verre donne la quantité de matière.</p>
</div>

---

<h3>B.1. La concentration de S</h3>
<div class="cote">
<div>
<p class="ask">A-t-on le droit d'utiliser la loi de Beer-Lambert&nbsp;?</p>
<ul>
<li class="fragment fade-up">Les points sont alignés avec l'<b>origine</b>&nbsp;: $A$ et $C$ sont proportionnelles sur la gamme.</li>
<li class="fragment fade-up">$0{,}75 \lt 1{,}6$&nbsp;: la solution S est <b>dans la gamme</b>.</li>
</ul>
</div>
<img src="/corrections/etalon-bleu.svg" alt="Droite d’étalonnage : absorbance en fonction de la concentration" style="width:520px">
</div>

---

<h3>B.1. La concentration de S, par lecture graphique</h3>
<div><img class="dessin" style="width:700px" src="/corrections/etalon-lecture.svg" alt="On reporte 0,75 sur l’axe des absorbances et on lit 4,7 µmol/L"></div>
<p class="fragment fade-up">$C_\text{S} = \pu{4,7 µmol*L-1}$</p>

---

<h3>B.1. La concentration de S, par le calcul</h3>
<p>S<sub>0</sub> est sur la droite, et c'est le point le plus <b>éloigné de l'origine</b>&nbsp;:<br>il fixe au mieux le coefficient directeur.</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$k = \dfrac{A_0}{C_0} = \dfrac{1{,}6}{\pu{10 µmol*L-1}} = \pu{0,16 L*µmol-1}$</p>
<p class="fragment fade-up">$C_\text{S} = \dfrac{A}{k} = \dfrac{0{,}75}{\pu{0,16 L*µmol-1}} = \pu{4,7 µmol*L-1}$</p>
</div>
<p class="petit fragment fade-up">Le calcul et la lecture graphique concordent&nbsp;: une seule des deux méthodes suffit.</p>

---

<h3>B.2. La concentration du sirop</h3>
<p>S a été obtenue en diluant le sirop 10&nbsp;fois&nbsp;:</p>
<div class="formule moy fragment fade-up">$C_\text{sirop} = 10 \times C_\text{S} = \pu{47 µmol*L-1}$</div>
<p class="fragment fade-up">soit $\pu{4,7E-5 mol*L-1}$</p>

---

<h3>B.3. La quantité dans un verre</h3>
<p>Un verre contient environ 20&nbsp;cL, dont <span class="imp">1&nbsp;volume de sirop pour 9&nbsp;volumes d'eau</span>&nbsp;: 2,0&nbsp;cL de sirop.</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n = C_\text{sirop} \times V_\text{sirop} = \pu{4,7E-5 mol*L-1} \times \pu{2,0E-2 L}$</p>
<p class="fragment fade-up">$n = \pu{9,4E-7 mol}$</p>
</div>
<p class="petit fragment fade-up">Autrement dit, le verre contient 20&nbsp;cL de solution S&nbsp;:<br>$\pu{4,7E-6 mol*L-1} \times \pu{0,20 L}$ donne le même résultat.</p>

---

<h3>Le nombre de verres</h3>
<div class="calcul" style="font-size:.86em">
<p>$\dfrac{n_\text{max}}{n} = \dfrac{\pu{2,7E-4 mol}}{\pu{9,4E-7 mol}} \approx 290$</p>
</div>
<div class="fragment fade-up"><img class="dessin" style="width:640px" src="/corrections/verres.svg" alt="285 petits verres rangés côte à côte"></div>
<p class="fragment fade-up">Un adulte de 60&nbsp;kg peut boire <span class="corr">près de 300 verres</span> par jour sans dépasser la DJA.</p>

{{%note%}}
Sans arrondi intermédiaire : 285 verres. Avec les estimations faites (masse, volume du verre, dilution), seul l'ordre de grandeur compte. Toute estimation raisonnable et justifiée est acceptée.
{{%/note%}}

---

<h3>Commentaire</h3>
<p>300&nbsp;verres de 20&nbsp;cL&hellip;</p>
<p class="fragment fade-up">font <span class="imp">60&nbsp;litres</span> par jour&nbsp;: personne n'atteindra la DJA en buvant du sirop.</p>
<p class="fragment fade-up">Bien avant le colorant, c'est le <b>sucre</b> qui poserait problème&nbsp;: 60&nbsp;litres de boisson en contiennent plusieurs kilogrammes.</p>

{{%note%}}
Le commentaire est demandé dans l'énoncé : il compte dans le barème. La DJA vaut pour une consommation quotidienne pendant toute la vie, toutes sources confondues : la dépasser un jour ne rend pas malade.
{{%/note%}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/spectro/">Retour au site</a>
