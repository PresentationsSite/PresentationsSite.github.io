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
  Dessins : static/dilution/ · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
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

{{< qcm-ciel tag="À votre avis"
    q=`Dans quel récipient faut-il préparer une solution diluée de concentration <b>précise</b>&nbsp;?`
    a1=`le bécher`
    a2=`l'erlenmeyer`
    a3=`l'éprouvette graduée`
    a4=`la fiole jaugée`
    img="/dilution/q-verrerie.svg" alt="Un bécher, un erlenmeyer, une éprouvette graduée et une fiole jaugée"
    bonne="4"
    expl=`Le trait est sur un col très étroit&nbsp;: se tromper d'un millimètre de hauteur n'ajoute presque rien au volume. Dans un bécher large, le même millimètre compte beaucoup plus.` >}}

{{%note%}}
Conception visée : toute verrerie graduée donne un volume précis.
{{%/note%}}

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
<div><img src="/dilution/etape1.svg" alt="La pipette plonge dans le bécher et se remplit jusqu'au trait de jauge" style="height:278px"><span class="no">1</span>prélever la solution mère</div>
<div class="fragment fade-up"><img src="/dilution/etape2.svg" alt="La pipette, verticale, se vide le long de la paroi de la fiole penchée" style="height:278px"><span class="no">2</span>verser dans la fiole</div>
<div class="fragment fade-up"><img src="/dilution/etape3.svg" alt="La fiole bouchée est agitée" style="height:278px"><span class="no">3</span>ajouter de l'eau et agiter à mi-chemin</div>
<div class="fragment fade-up"><img src="/dilution/etape4.svg" alt="On complète avec la pissette, l'œil à la hauteur du trait de jauge : le bas du ménisque touche le trait" style="height:278px"><span class="no">4</span>compléter jusqu'au trait de jauge</div>
<div class="fragment fade-up"><img src="/dilution/etape5.svg" alt="La fiole pleine, bouchée, est retournée puis redressée" style="height:278px"><span class="no">5</span>reboucher et retourner plusieurs fois</div>
</div>

{{%note%}}
À l'étape 4, l'œil est à la hauteur du trait de jauge et le bas du ménisque doit toucher le trait.

À l'étape 5, demander pourquoi agiter encore : l'eau ajoutée en dernier est restée dans le col, la solution n'est pas encore homogène. Tenir le bouchon avec la paume.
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

{{< qcm-ciel tag="À votre avis"
    q=`On verse le contenu de la pipette dans la fiole, puis on complète avec de l'eau. Qu'est-ce qui n'a <b>pas</b> changé&nbsp;?`
    a1=`la quantité de matière de soluté`
    a2=`le volume de la solution`
    a3=`la concentration en soluté`
    a4=`la couleur de la solution`
    bonne="1"
    expl=`On n'a ajouté que de l'eau&nbsp;: tout le soluté versé est encore là. Il occupe plus de place, donc la concentration baisse et la couleur pâlit.` >}}

{{%note%}}
Conception visée : diluer, c'est enlever du soluté.
{{%/note%}}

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

{{< qcm-ciel tag="À votre avis"
    q=`On mélange 1 volume de sirop et 7 volumes d'eau. Combien de fois le sirop est-il dilué&nbsp;?`
    a1=`6 fois`
    a2=`7 fois`
    a3=`8 fois`
    img="/dilution/q-sirop.svg" alt="Un verre de sirop et sept verres d'eau"
    bonne="3"
    expl=`Le sirop se répartit dans tout le volume final, qui le compte aussi&nbsp;: $1 + 7 = 8$ volumes. Il est donc 8 fois moins concentré.` >}}

{{%note%}}
Conception visée : le facteur de dilution est le nombre de volumes d'eau ajoutés.
{{%/note%}}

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

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<img src="/quantite/p-bilan.svg" alt="Trois mains levées qui montrent un, deux et trois doigts">
<span class="num">★</span>
<h2>Bilan</h2>
<p>On vote avec les doigts !</p>
</div>

---

{{< qcm-ciel
    q=`On dilue 4 fois la solution mère, puis on reprend le <b>même volume</b> de solution. Qu'y trouve-t-on&nbsp;?`
    a1=`A`
    a2=`B`
    a3=`C`
    a4=`D`
    img="/dilution/q-billes.svg" alt="Un bécher de solution mère contient 8 billes. Quatre propositions pour le même volume de solution diluée : A, 8 billes ; B, 4 billes ; C, 2 billes ; D, 1 bille"
    bonne="3"
    expl=`Le soluté de 1 bécher s'est réparti dans un volume 4 fois plus grand. Un seul bécher n'en contient plus que le quart&nbsp;: $8 \div 4 = 2$ billes.` >}}

---

{{< qcm-ciel
    q=`Quel est le facteur de dilution&nbsp;?`
    a1=`9`
    a2=`10`
    a3=`90`
    a4=`100`
    img="/dilution/q-facteur.svg" alt="Une pipette de 10 mL et une fiole jaugée de 100 mL"
    bonne="2"
    expl=`$F = \dfrac{V_{\text{fiole}}}{V_{\text{pipette}}} = \dfrac{100}{10} = 10$. Un facteur de dilution est toujours plus grand que 1.` >}}

---

{{< qcm-ciel
    q=`Quel dessin montre une fiole correctement remplie&nbsp;?`
    a1=`A`
    a2=`B`
    a3=`C`
    img="/dilution/q-menisque.svg" alt="Trois cols de fiole : en A, le ménisque est sous le trait ; en B, le bas du ménisque touche le trait ; en C, le bas du ménisque est au-dessus du trait"
    bonne="2"
    expl=`Le <b>bas</b> du ménisque doit toucher le trait de jauge, avec l'œil à la même hauteur que le trait.` >}}

---

{{< qcm-ciel
    q=`On a dépassé le trait de jauge. Que faire&nbsp;?`
    a1=`retirer le surplus avec une pipette`
    a2=`tout recommencer`
    a3=`ajouter un peu de solution mère`
    a4=`attendre que l'eau s'évapore`
    img="/dilution/q-depasse.svg" alt="Une fiole jaugée dont le niveau dépasse le trait de jauge"
    bonne="2"
    expl=`La solution est déjà trop diluée. Retirer du liquide enlève de l'eau <b>et</b> du soluté&nbsp;: la concentration reste trop faible.` >}}

---

{{< qcm-ciel
    q=`La solution mère a une concentration $C = \pu{0,50 mol*L-1}$. Quelle est celle de la solution fille&nbsp;?`
    a1=`$\pu{0,10 mol*L-1}$`
    a2=`$\pu{0,40 mol*L-1}$`
    a3=`$\pu{2,5 mol*L-1}$`
    a4=`$\pu{10 mol*L-1}$`
    img="/dilution/q-fille.svg" alt="On verse 20 mL de solution mère dans une fiole jaugée de 100 mL"
    bonne="1"
    expl=`$F = \dfrac{100}{20} = 5$, donc $C_{\text{fille}} = \dfrac{0{,}50}{5} = \pu{0,10 mol*L-1}$. Les valeurs 2,5 et 10 sont impossibles&nbsp;: une dilution ne peut pas augmenter la concentration.` >}}

---

{{< qcm-ciel
    q=`On veut $\pu{200 mL}$ d'une solution diluée 10 fois. Quelle pipette jaugée choisir&nbsp;?`
    a1=`$\pu{10 mL}$`
    a2=`$\pu{20 mL}$`
    a3=`$\pu{25 mL}$`
    a4=`$\pu{50 mL}$`
    img="/dilution/q-choix.svg" alt="Quatre pipettes jaugées de 10, 20, 25 et 50 mL et une fiole jaugée de 200 mL"
    bonne="2"
    expl=`$V_{\text{mère}} = \dfrac{V_{\text{fille}}}{F} = \dfrac{200}{10} = \pu{20 mL}$.` >}}

---

{{< qcm-ciel
    q=`Quel volume de solution mère faut-il prélever&nbsp;?`
    a1=`$\pu{25 mL}$`
    a2=`$\pu{40 mL}$`
    a3=`$\pu{50 mL}$`
    a4=`$\pu{75 mL}$`
    img="/dilution/q-mere.svg" alt="Solution mère à 2,0 mol/L ; on veut 100 mL de solution fille à 0,50 mol/L"
    bonne="1"
    expl=`$F = \dfrac{2{,}0}{0{,}50} = 4{,}0$, donc $V_{\text{mère}} = \dfrac{100}{4{,}0} = \pu{25 mL}$. On complète avec environ $\pu{75 mL}$ d'eau.` >}}

---

{{< qcm-ciel
    q=`On dilue une solution 10 fois, puis on dilue 5 fois la solution obtenue. Au total, elle est diluée&nbsp;:`
    a1=`2 fois`
    a2=`5 fois`
    a3=`15 fois`
    a4=`50 fois`
    img="/dilution/q-suite.svg" alt="Une solution mère, puis une première solution fille diluée 10 fois, puis une deuxième diluée 5 fois"
    bonne="4"
    expl=`La concentration est divisée par 10, puis encore par 5&nbsp;: $10 \times 5 = 50$. Les facteurs de dilution se multiplient.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/moles/">Retour au site</a>
