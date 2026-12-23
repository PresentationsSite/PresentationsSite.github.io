+++
title = "Horloge à iode"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Énoncé et corrigé de l'activité « Horloge à iode » (page Oxydo-réduction du site du cours)
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/oxydo/ (h-…) · Animation : static/js/premiere/horloge.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "horloge" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/oxydo/h-titre.svg" alt="Un bécher incolore, une horloge, un bécher bleu nuit">
<h1>L'horloge à iode</h1>
<p class="sub">Oxydo-réduction et avancement</p>
</div>

{{%/section%}}

---

{{%section%}}

<i data-part="violet" hidden></i>

{{< youtube-slide id="-OqPbuo1S_s" ratio="16x9" >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On verse un liquide incolore dans un autre. Rien&hellip; puis tout devient bleu d'un coup. Que s'est-il passé <span class="nb">pendant l'attente</span>&nbsp;?`
    a1=`rien&nbsp;: la réaction a mis du temps à démarrer`
    a2=`les deux liquides finissaient de se mélanger`
    a3=`des réactions avaient déjà lieu, sans se voir`
    a4=`l'air réagissait avec la surface`
    img="/oxydo/h-bleu.svg" alt="Un bécher incolore puis bleu"
    bonne="3"
    expl=`Des réactions ont lieu dès le début. Reste à comprendre pourquoi elles sont invisibles, et pourquoi la couleur apparaît brusquement.` >}}

{{%note%}}
Conceptions visées : pas de changement visible, donc pas de réaction ; ou une réaction qui « se déclenche » à retardement. On peut refaire voter après l'animation.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/oxydo/h-a.svg" alt="L’eau oxygénée est diluée, puis 15 mL sont versés dans le bécher A avec du thiodène">
<span class="num">1</span>
<h2>Solution A</h2>
</div>

---

<h3>Préparation de A</h3>
<div><img class="dessin" style="width:620px" src="/oxydo/h-a.svg" alt="L’eau oxygénée est diluée, puis 15 mL sont versés dans le bécher A avec du thiodène"></div>
<ul class="petit">
<li>A<sub>1</sub>&nbsp;: 16,0&nbsp;mL d'eau oxygénée à 110&nbsp;volumes, dilués dans une fiole jaugée de 100&nbsp;mL.</li>
<li>A&nbsp;: 15&nbsp;mL de A<sub>1</sub> et une pointe de <b>thiodène</b> (amidon et urée), qui forme un complexe bleu intense avec le <b>diiode</b>.</li>
</ul>

---

<h3>Question 1</h3>
<p class="ask">Quelle est la concentration en peroxyde d'hydrogène $\ce{H2O2}$ de la solution commerciale&nbsp;?</p>
<p class="fragment fade-up">«&nbsp;110&nbsp;volumes&nbsp;»&nbsp;: 1&nbsp;L de solution libère 110&nbsp;L de dioxygène.</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n(\ce{O2}) = \dfrac{V(\ce{O2})}{V_\text{m}} = \dfrac{\pu{110 L}}{\pu{24 L*mol-1}} = \pu{4,6 mol}$</p>
</div>

---

<h3>Question 1</h3>
<p>D'où vient ce dioxygène&nbsp;?</p>
<div class="fragment fade-up">
<table class="tav">
<tr class="eq"><th>État</th><th>Avancement<br>(mol)</th><th>2 H₂O₂</th><th><i class="op">⟶</i>2 H₂O</th><th><i class="op">+</i>O₂</th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td><i>n</i><sub>i</sub></td><td>0</td><td>0</td></tr>
<tr><th>final</th><th><i>x</i><sub>max</sub></th><td class="nul"><i>n</i><sub>i</sub> − 2<i>x</i><sub>max</sub> = 0</td><td>2<i>x</i><sub>max</sub></td><td><i>x</i><sub>max</sub></td></tr>
</table>
</div>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$x_\text{max} = n(\ce{O2}) = \pu{4,6 mol}$, donc $n_\text{i} = 2\,x_\text{max} = \pu{9,2 mol}$</p>
<p class="fragment fade-up">pour $\pu{1 L}$ de solution&nbsp;: $C = \pu{9,2 mol*L-1}$</p>
</div>

---

<h3>Question 2</h3>
<p class="ask">Quelle est la concentration de A<sub>1</sub>&nbsp;?</p>
<p class="fragment fade-up">Le soluté prélevé se retrouve en entier dans la fiole&nbsp;:<br>$C_\text{fille} \times V_\text{fille} = C_\text{mère} \times V_\text{mère}$</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$C_\text{fille} = C_\text{mère} \times \dfrac{V_\text{mère}}{V_\text{fille}} = \pu{9,2 mol*L-1} \times \dfrac{\pu{16,0 mL}}{\pu{100 mL}}$</p>
<p class="fragment fade-up">$C_\text{fille} = \pu{1,5 mol*L-1}$</p>
</div>

---

<h3>Question 3</h3>
<p class="ask">Quelle quantité $n_\text{A}$ de $\ce{H2O2}$ y a-t-il dans A&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n_\text{A} = C_\text{fille} \times V = \pu{1,5 mol*L-1} \times \pu{15E-3 L}$</p>
<p class="fragment fade-up">$n_\text{A} = \pu{2,2E-2 mol}$</p>
</div>

{{%note%}}
Calcul sans arrondi intermédiaire : C = 1,47 mol/L, donc 2,20 × 10⁻² mol. En partant de la valeur arrondie 1,5 mol/L, on trouve 2,3 × 10⁻² mol : à accepter.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/oxydo/h-b.svg" alt="Mélange de diiode et de vitamine C">
<span class="num">2</span>
<h2>Solution B</h2>
</div>

---

<h3>Première étape&nbsp;: B<sub>1</sub></h3>
<p>En diluant 20&nbsp;fois une solution de Bétadine, on obtient<br>une solution B<sub>1</sub> de concentration en diiode $C_\text{B1} = \pu{2,1E-3 mol*L-1}$.</p>
<p class="ask"><b>Question 4.</b> Quelle quantité de diiode dans 10&nbsp;mL de B<sub>1</sub>&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n_\text{B1} = C_\text{B1} \times V_\text{B1} = \pu{2,1E-3 mol*L-1} \times \pu{10E-3 L}$</p>
<p class="fragment fade-up">$n_\text{B1} = \pu{2,1E-5 mol}$</p>
</div>

---

<h3>Deuxième étape&nbsp;: B<sub>2</sub></h3>
<p>On broie 8,80&nbsp;g de cachets de <b>vitamine&nbsp;C</b> pure ($\ce{C6H8O6}$)<br>et on les dissout dans une fiole jaugée de 250&nbsp;mL.</p>
<p class="ask"><b>Question 5.</b> Quelle quantité de vitamine C dans 3,0&nbsp;mL de B<sub>2</sub>&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n = \dfrac{m}{M} = \dfrac{\pu{8,80 g}}{\pu{176 g*mol-1}} = \pu{5,00E-2 mol}$ dans la fiole</p>
<p class="fragment fade-up">$n_\text{B2} = \pu{5,00E-2 mol} \times \dfrac{\pu{3,0 mL}}{\pu{250 mL}} = \pu{6,0E-4 mol}$</p>
</div>
<p class="petit fragment fade-up">On peut aussi passer par la concentration&nbsp;: $C_\text{B2} = \pu{0,200 mol*L-1}$.</p>

{{%note%}}
M(C6H8O6) = 6 × 12 + 8 × 1 + 6 × 16 = 176 g/mol.
{{%/note%}}

---

<h3>Dernière étape&nbsp;: B</h3>
<p>On verse 3,0&nbsp;mL de B<sub>2</sub> dans 10&nbsp;mL de B<sub>1</sub>.</p>
<div><img class="dessin" style="width:720px" src="/oxydo/h-b.svg" alt="10 mL de B1 brun et 3,0 mL de B2 incolore donnent B, incolore"></div>
<p class="fragment fade-up">La solution se <span class="imp">décolore</span> aussitôt.<br>La vitamine C a réagi avec le diiode.</p>

---

<h3>Question 6</h3>
<p class="ask">Écrire l'équation de la réaction entre le diiode et la vitamine C.</p>
<p class="petit">Couples&nbsp;: $\textcolor{#ff9b8a}{\ce{I2}} / \textcolor{#8fcdff}{\ce{I-}}$ et $\textcolor{#ff9b8a}{\ce{C6H6O6}} / \textcolor{#8fcdff}{\ce{C6H8O6}}$</p>
<table class="somme ">
<tr class="fragment fade-up"><td>$\textcolor{#ff9b8a}{\ce{I2}} + \textcolor{#ffe27a}{\ce{2 e-}} = \textcolor{#8fcdff}{\ce{2 I-}}$</td></tr>
<tr class="fragment fade-up"><td>$\textcolor{#8fcdff}{\ce{C6H8O6}} = \textcolor{#ff9b8a}{\ce{C6H6O6}} + \ce{2 H+} + \textcolor{#ffe27a}{\ce{2 e-}}$</td></tr>
<tr class="tot fragment fade-up"><td>$\ce{I2 + C6H8O6 -> 2 I- + C6H6O6 + 2 H+}$</td></tr>
</table>
<p class="petit fragment fade-up">Le diiode, oxydant, est réduit&nbsp;; la vitamine C, réducteur, est oxydée.</p>

---

<h3>Question 7</h3>
<p class="ask">La réaction est totale. Quel est l'état final&nbsp;?</p>
<p class="petit">Les deux réactifs disparaissent au même rythme&nbsp;:<br>le moins abondant s'épuise en premier.</p>
<div class="fragment fade-up">
<table class="tav serre" style="font-size:.6em">
<tr class="eq"><th>État</th><th>Avancement<br>(10⁻⁵ mol)</th><th>I₂</th><th><i class="op">+</i>C₆H₈O₆</th><th><i class="op">⟶</i>2 I⁻</th><th><i class="op">+</i>C₆H₆O₆</th><th><i class="op">+</i>2 H⁺</th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td>2,1</td><td>60</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td>2,1 − <i>x</i></td><td>60 − <i>x</i></td><td>2<i>x</i></td><td><i>x</i></td><td>2<i>x</i></td></tr>
<tr><th>final</th><th><i>x</i><sub>max</sub> = 2,1</th><td class="nul">0</td><td>58</td><td>4,2</td><td>2,1</td><td>4,2</td></tr>
</table>
</div>
<p class="fragment fade-up">Le <span class="imp">diiode</span> est limitant&nbsp;: B est incolore.</p>
<p class="petit fragment fade-up">Il y reste presque toute la vitamine C, et des ions iodure.</p>

{{%note%}}
Quantités en 10⁻⁵ mol : nB1 = 2,1 × 10⁻⁵ mol ; nB2 = 6,0 × 10⁻⁴ mol = 60 × 10⁻⁵ mol.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/oxydo/h-cycle.svg" alt="L’iode passe de l’état d’ions iodure à celui de diiode, lentement, et inversement, très vite">
<span class="num">3</span>
<h2>On mélange A et B</h2>
</div>

---

<h3>Question 8</h3>
<p class="ask">Le peroxyde d'hydrogène réagit avec les ions iodure. Écrire l'équation.</p>
<p class="petit">Couples&nbsp;: $\textcolor{#ff9b8a}{\ce{H2O2}} / \textcolor{#8fcdff}{\ce{H2O}}$ et $\textcolor{#ff9b8a}{\ce{I2}} / \textcolor{#8fcdff}{\ce{I-}}$</p>
<table class="somme ">
<tr class="fragment fade-up"><td>$\textcolor{#ff9b8a}{\ce{H2O2}} + \ce{2 H+} + \textcolor{#ffe27a}{\ce{2 e-}} = \textcolor{#8fcdff}{\ce{2 H2O}}$</td></tr>
<tr class="fragment fade-up"><td>$\textcolor{#8fcdff}{\ce{2 I-}} = \textcolor{#ff9b8a}{\ce{I2}} + \textcolor{#ffe27a}{\ce{2 e-}}$</td></tr>
<tr class="tot fragment fade-up"><td>$\ce{H2O2 + 2 I- + 2 H+ -> 2 H2O + I2}$</td></tr>
</table>
<p class="fragment fade-up">Cette réaction <span class="imp">reforme du diiode</span>, qui devrait bleuir avec le thiodène.</p>

---

<h3>Question 9</h3>
<p class="ask">Le peroxyde d'hydrogène est-il limitant&nbsp;?</p>
<div class="cases" style="font-size:.92em">
<div><b>H₂O₂</b><br>$\pu{2200E-5 mol}$</div>
<div><b>vitamine C</b><br>$\pu{58E-5 mol}$</div>
<div><b>ions I⁻</b><br>$\pu{4,2E-5 mol}$</div>
</div>
<p class="fragment fade-up">Non&nbsp;: il est en <span class="imp">large excès</span>.</p>
<p class="fragment fade-up">Même si la vitamine C reforme sans cesse des ions iodure,<br>elle sera épuisée bien avant lui.</p>

{{%note%}}
Bilan des deux réactions : H2O2 + C6H8O6 → 2 H2O + C6H6O6. Il faut une molécule de peroxyde d'hydrogène par molécule de vitamine C : il y en a près de 40 fois plus. L'iode n'apparaît pas dans ce bilan.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Le peroxyde d'hydrogène forme du diiode dès le mélange. Pourquoi la solution <span class="nb">ne bleuit-elle</span> pas aussitôt&nbsp;?`
    a1=`le diiode formé est aussitôt détruit`
    a2=`le thiodène agit lentement`
    a3=`il se forme trop peu de diiode pour qu'on le voie`
    a4=`le peroxyde d'hydrogène décolore le thiodène`
    bonne="1"
    expl=`Il reste de la vitamine C&nbsp;: elle retransforme en ions iodure chaque molécule de diiode, à peine formée.` >}}

{{%note%}}
C'est la question 10 de l'activité.
{{%/note%}}

---

<h3>Question 10</h3>
<div><img class="dessin" style="width:600px" src="/oxydo/h-cycle.svg" alt="L’iode passe de l’état d’ions iodure à celui de diiode, lentement, et inversement, très vite"></div>
<p class="fragment fade-up">Le diiode disparaît <b>plus vite qu'il ne se forme</b>&nbsp;: il ne peut pas s'accumuler.</p>
<p class="fragment fade-up">À chaque tour, une molécule de <span class="imp">vitamine C</span> est consommée.</p>

---

<div class="sw" data-w="horloge"></div>

{{%note%}}
Lancer une première fois sans rien changer, puis faire prévoir l'effet de chaque réglage avant de l'essayer. Avec deux fois plus de vitamine C, l'attente double à peu près (il faut ajouter le temps de former la première molécule de diiode qui reste). Durées et nombres d'entités n'ont rien de réaliste : seul le mécanisme est représenté.
{{%/note%}}

---

<p>Quand la dernière molécule de vitamine C a disparu,<br>le diiode n'est plus détruit&nbsp;: il <span class="imp">s'accumule</span>.</p>
<p class="fragment fade-up">Avec le thiodène, la solution devient bleue <b>d'un coup</b>.</p>
<p class="retiens fragment fade-up">La vitamine C est le <span class="imp">sablier</span> de cette horloge.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Comment faire durer l'attente <span class="nb">deux fois plus longtemps</span>&nbsp;?`
    a1=`mettre deux fois plus de thiodène`
    a2=`mettre deux fois plus de vitamine C`
    a3=`mettre deux fois plus de peroxyde d'hydrogène`
    a4=`agiter moins fort`
    bonne="2"
    expl=`Il y a deux fois plus de vitamine C à consommer, au même rythme. Doubler le peroxyde d'hydrogène accélérerait au contraire la formation du diiode.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/oxydo/">Retour au site</a>
