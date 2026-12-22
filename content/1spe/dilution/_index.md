+++
title = "Dilution"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier.
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/dilution/
-->

{{< premiere-scripts >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/dilution/titre.svg" alt="Quatre fioles jaugées de plus en plus claires et une pissette d'eau">
<h1>Dilution</h1>
<p class="sub">Autant de soluté, plus d'eau</p>
</div>

---

<p>Une dilution a pour but de<br><span class="imp fragment">réduire la concentration</span><br>d'une solution.</p>
<img class="dessin" style="width:640px" src="/dilution/but.svg" alt="Dans un même volume, la solution diluée contient moins de soluté que la solution concentrée">

---

<p>Principe&nbsp;: on augmente la quantité de <span class="imp fragment">solvant</span>.</p>
<div class="fragment fade-up"><img class="dessin" style="width:680px" src="/dilution/principe.svg" alt="On ajoute de l'eau : les huit billes de soluté sont toujours là, mais réparties dans un plus grand volume"></div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/dilution/materiel.svg" alt="Une pipette jaugée, une fiole jaugée et une pissette d'eau distillée">
<span class="num">1</span>
<h2>Matériel et protocole</h2>
</div>

---

<h3>Matériel</h3>
<div class="etapes">
<div class="fragment fade-up"><img src="/dilution/mat-pipette.svg" alt=""><b class="imp">pipette jaugée<br>+ propipette</b><br>(poire à pipeter)</div>
<div class="fragment fade-up"><img src="/dilution/mat-fiole.svg" alt=""><b class="imp">fiole jaugée<br>+ bouchon</b></div>
<div class="fragment fade-up"><img src="/dilution/mat-pissette.svg" alt="" style="height:240px;padding:65px 0">pissette<br>d'eau distillée</div>
</div>

---

<h3>Protocole</h3>
<div class="etapes">
<div><img src="/dilution/etape1.svg" alt="La pipette plonge dans le bécher et se remplit jusqu'au trait de jauge"><span class="no">1</span>prélever la solution mère</div>
<div class="fragment fade-up"><img src="/dilution/etape2.svg" alt="La pipette se vide goutte à goutte dans la fiole"><span class="no">2</span>verser dans la fiole</div>
<div class="fragment fade-up"><img src="/dilution/etape3.svg" alt="La fiole bouchée est agitée"><span class="no">3</span>ajouter de l'eau et agiter à mi-chemin</div>
<div class="fragment fade-up"><img src="/dilution/etape4.svg" alt="On complète avec la pissette, l'œil à la hauteur du trait de jauge : le bas du ménisque touche le trait"><span class="no">4</span>compléter jusqu'au trait de jauge</div>
</div>

{{%note%}}
À l'étape 4, l'œil est à la hauteur du trait de jauge et le bas du ménisque doit toucher le trait. On bouche et on agite une dernière fois.
{{%/note%}}

---

<div class="cote">
<div>
<p>On pipette dans la solution mère le volume $V_{\text{mère}}$ qu'on verse dans la fiole de volume $V_{\text{fille}}$ avant de compléter d'eau.</p>
</div>
<img src="/dilution/volumes.svg" alt="Le volume de la pipette est V mère, celui de la fiole est V fille" style="width:460px">
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img style="height:320px" src="/dilution/theorie.svg" alt="Huit billes de soluté dans la pipette ; combien dans la fiole ?">
<span class="num">2</span>
<h2>Théorie</h2>
<p>Où est passé le soluté&nbsp;?</p>
</div>

---

<p>Lors d'une dilution,<br><span class="imp fragment">la quantité de matière de soluté se conserve</span>.</p>
<img class="dessin" style="height:440px" src="/dilution/conserve.svg" alt="Les huit billes de soluté de la pipette se retrouvent toutes dans la fiole">

---

<p>On a donc (en appelant $n$<br>la quantité de matière de soluté)&nbsp;:</p>
<div class="formule">$n_{\text{fille}} = n_{\text{mère}}$</div>

---

<p>Et donc, en utilisant concentration et volume&nbsp;:</p>
<div class="formule fragment fade-up">$C_{\text{fille}} \times V_{\text{fille}} = C_{\text{mère}} \times V_{\text{mère}}$</div>

---

<div class="cote">
<div>
<p>Le <span class="imp">facteur de dilution $F$</span> est le nombre de fois que la solution est diluée, <span class="nb">c'est-à-dire</span> le nombre par lequel sa concentration est divisée ($F > 1$).</p>
<p class="fragment fade-up" style="margin-top:1em">Déterminez $F$ en fonction<br>de $C_{\text{mère}}$ et $C_{\text{fille}}$,<br>puis de $V_{\text{mère}}$ et $V_{\text{fille}}$,<br>et enfin de $V_{\text{fiole}}$ et $V_{\text{pipette}}$.</p>
</div>
<img src="/dilution/facteur.svg" alt="Un volume de solution mère et quatre volumes d'eau donnent une solution cinq fois moins concentrée : F = 5" style="width:370px">
</div>

---

<div class="formule">$\displaystyle F = \frac{C_{\text{mère}}}{C_{\text{fille}}} = \frac{V_{\text{fille}}}{V_{\text{mère}}} = \frac{V_{\text{fiole}}}{V_{\text{pipette}}}$</div>

---

<div class="cote">
<div>
<p>On veut obtenir $\pu{250 mL}$ d'une solution diluée 5 fois ($F = 5$).</p>
<p class="ask">Quel matériel doit-on choisir et comment procède-t-on&nbsp;?</p>
</div>
<img src="/dilution/choix.svg" alt="Trois pipettes jaugées de 20, 25 et 50 mL, et une fiole jaugée de 250 mL" style="width:500px">
</div>

---

<div class="cote">
<div>
<p>$V_{\text{fille}} = \pu{250 mL}$ &nbsp;et&nbsp; $F = 5$</p>
<div class="calcul"><p class="fragment fade-up">$\displaystyle V_{\text{mère}} = \frac{V_{\text{fille}}}{F} = \frac{250}{5} = \pu{50 mL}$</p></div>
<p class="fragment fade-up">Il faut donc une <span class="imp">pipette jaugée de 50&nbsp;mL</span><br>et une <span class="imp">fiole jaugée de 250&nbsp;mL</span>.</p>
</div>
<img src="/dilution/fiole-250.svg" alt="Une fiole jaugée de 250 mL" style="width:270px">
</div>

---

<div class="cote">
<div>
<ul>
<li>On prélève la solution mère avec la pipette,</li>
<li class="fragment fade-up">on verse le contenu de la pipette dans la fiole vide,</li>
<li class="fragment fade-up">on complète par de l'eau distillée jusqu'au trait de jauge en pensant à agiter à mi-chemin.</li>
</ul>
</div>
<img src="/dilution/solution.svg" alt="Une pipette de 50 mL et une fiole de 250 mL contenant la solution diluée 5 fois" style="width:430px">
</div>

{{%/section%}}

---

<i data-part="intro" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/moles/">Retour au site</a>
