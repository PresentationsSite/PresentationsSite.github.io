+++
title = "Spectrophotométrie"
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
  Dessins : static/spectro/ · Animations : static/js/premiere/spectro.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "spectro" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/spectro/titre.svg" alt="Un spectrophotomètre à côté de cuves de solutions colorées, sous un spectre de la lumière visible">
<h1>Spectrophotométrie</h1>
<p class="sub">Mesurer une couleur pour connaître une concentration</p>
</div>

---

<div class="cote">
<div>
<p>On peut déterminer la concentration d'une <span class="imp">solution colorée</span> à partir de la mesure de son <span class="imp fragment">absorbance $A_\lambda$</span></p>
<p class="petit fragment fade-up">à une certaine longueur d'onde $\lambda$, donc pour une radiation donnée du spectre.</p>
</div>
<img src="/spectro/p-loi.svg" alt="Un spectrophotomètre affiche l’absorbance A = 0,61 ; à côté, trois cuves de plus en plus foncées" style="width:500px">
</div>

---

<p>On utilise un <span class="imp fragment">spectrophotomètre</span></p>
<img class="dessin" style="width:900px" src="/spectro/montage.svg" alt="La lumière blanche d’une lampe est décomposée par un prisme ; une fente ne laisse passer qu’une radiation, qui traverse la cuve et atteint le détecteur">
<p class="petit fragment fade-up">La technique s'appelle la <b class="imp">spectrophotométrie UV-visible</b> (ultraviolet-visible).</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/spectro/p-spectre.svg" alt="Le spectre d’absorption d’une solution rose et une cuve de cette solution">
<span class="num">1</span>
<h2>Spectre d’absorption</h2>
</div>

---

<div class="cote">
<div>
<p>L'<span class="imp fragment">absorbance $A_\lambda$</span> d'une solution indique à quel point elle absorbe une radiation.</p>
<p class="petit fragment fade-up">On compare l'intensité transmise $I$ à l'intensité incidente $I_0$.</p>
</div>
<img src="/spectro/cuve.svg" alt="Un faisceau d’intensité I₀ entre dans une cuve de largeur ℓ contenant une solution de concentration C ; il en ressort avec une intensité I plus faible" style="width:480px">
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une cuve laisse passer la moitié de la lumière. Quelle part traverse deux cuves identiques à la suite&nbsp;?`
    a1=`50&nbsp;%`
    a2=`25&nbsp;%`
    a3=`10&nbsp;%`
    a4=`rien`
    img="/spectro/q-deux.svg" alt="Un faisceau traverse une cuve, puis deux cuves à la suite"
    bonne="2"
    expl=`La deuxième cuve laisse passer la moitié de ce qui reste&nbsp;: la moitié de la moitié.` >}}

{{%note%}}
Conception visée : l'absorption s'additionne (50 % + 50 %, il ne reste rien). Chaque cuve retire une fraction de ce qu'elle reçoit, pas une quantité fixe.
{{%/note%}}

---

<p>Plus l'absorbance est grande,<br>moins la lumière traverse.</p>
<img class="dessin" style="width:880px" src="/spectro/echelle.svg" alt="Sur 100 grains de lumière envoyés, 100 traversent si A = 0, 50 si A = 0,3, 10 si A = 1 et 1 seul si A = 2">
<p class="fragment fade-up">Quand $A$ augmente de 1, la lumière transmise est <span class="imp">divisée par 10</span>.</p>

{{%note%}}
L'absorbance n'est pas une proportion : elle n'a pas d'unité et peut dépasser 1. Pour information, A = log(I₀/I) ; le logarithme n'est vu qu'en terminale.
{{%/note%}}

---

<div class="cote">
<div>
<p class="ask">Comment varie l'absorbance si $\ell$ augmente&nbsp;?</p>
<p class="corr fragment fade-up">Elle augmente ➚</p>
<p class="petit fragment fade-up">Pour comparer des mesures, on utilise donc des <b class="imp">cuves identiques</b>.</p>
</div>
<img src="/spectro/epaisseur.svg" alt="Le même faisceau est peu affaibli par une cuve étroite et beaucoup par une cuve large" style="width:480px">
</div>

---

<p>En faisant varier $\lambda$, on obtient une courbe<br>appelée <span class="imp fragment">spectre d'absorption</span></p>
<div class="fragment fade-up"><img class="dessin" style="width:870px" src="/spectro/colorants.svg" alt="Spectres d’absorption de la tartrazine, jaune, maximum à 422 nm ; de l’érythrosine, rose, maximum à 520 nm ; du carmin d’indigo, bleu, maximum à 606 nm"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Cette solution paraît jaune. Que <span class="nb">fait-elle</span> à la lumière blanche qui la traverse&nbsp;?`
    a1=`elle y ajoute du jaune`
    a2=`elle absorbe surtout le jaune`
    a3=`elle absorbe surtout le bleu et le violet`
    a4=`elle absorbe tout sauf le jaune`
    img="/spectro/q-blanche.svg" alt="De la lumière blanche arrive sur une cuve de solution jaune ; un point d’interrogation à la sortie"
    bonne="3"
    expl=`Elle n'ajoute rien, elle retire. Le vert, le jaune et le rouge passent&nbsp;: leur mélange est perçu&nbsp;jaune.` >}}

{{%note%}}
Conceptions visées : une solution colorée teinte la lumière ; elle absorbe sa propre couleur ; elle ne laisse passer que sa couleur.
{{%/note%}}

---

<div class="cote">
<div>
<p class="ask">Comment relier un spectre d'absorption à la couleur perçue de la solution&nbsp;?</p>
<p class="corr fragment fade-up">La solution agit comme un filtre&nbsp;: on perçoit la couleur <b>complémentaire</b> de la couleur absorbée.</p>
</div>
<img src="/spectro/filtre.svg" alt="La lumière blanche entre dans une solution jaune, qui absorbe le bleu ; l’œil reçoit le reste et voit du jaune" style="width:540px">
</div>

---

<img class="dessin" style="width:690px" src="/spectro/cercle.svg" alt="Cercle chromatique à douze couleurs ; deux couleurs diamétralement opposées sont complémentaires">

{{%note%}}
Deux couleurs opposées sont complémentaires. Exemple : la tartrazine absorbe vers 420 nm (violet, bleu indigo) ; la solution est jaune.
{{%/note%}}

---

<h3>Sept solutions, sept spectres</h3>
<div class="sw" data-w="spectres"></div>

{{%note%}}
Un clic sur un nom isole son spectre et affiche λmax ; un clic sur un autre nom l'ajoute. La souris déplace un repère vertical. Le sulfate de cuivre absorbe surtout dans l'infrarouge : on ne le voit bleu que parce qu'il absorbe aussi un peu de rouge.

Pas de colorant vert sur le graphe : ils ont surtout un pic très haut dans le rouge et un petit pic à peine visible dans le bleu, ce qui prête à confusion. La chlorophylle est un bien meilleur exemple.
{{%/note%}}

---

<p class="ask">Quel devrait être le spectre d'un colorant vert&nbsp;?</p>
<p class="corr fragment fade-up">Il doit absorber le magenta,<br>donc à la fois le rouge et le bleu.</p>

---

<h3>La chlorophylle</h3>
<img class="dessin" style="width:900px" src="/spectro/chlorophylle.svg" alt="Allure des spectres des chlorophylles a et b : un maximum dans le bleu, un autre dans le rouge, presque rien dans le vert">

{{%note%}}
Allure des spectres. Chlorophylle a : maximums vers 430 et 662 nm ; chlorophylle b : vers 453 et 642 nm (dans un solvant organique).
{{%/note%}}

---

<div class="cote">
<div>
<p>Le spectre donne <span class="imp fragment">$\lambda_{max}$</span>, la longueur d'onde pour laquelle l'absorbance est maximale.</p>
<p class="petit fragment fade-up">C'est sur $\lambda_{max}$ que l'on règle le spectrophotomètre pour déterminer une concentration avec la loi de Beer-Lambert.</p>
</div>
<img src="/spectro/lambdamax.svg" alt="Spectre d’un colorant bleu : l’absorbance est maximale à 628 nm" style="width:520px">
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="rose" hidden></i>
<img src="/spectro/p-loi.svg" alt="Un spectrophotomètre et des cuves de plus en plus foncées">
<span class="num">2</span>
<h2>Loi de Beer-Lambert</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Même solution, mais la cuve 2 est remplie à ras bord. Son absorbance est&nbsp;:`
    a1=`plus grande`
    a2=`la même`
    a3=`plus petite`
    img="/spectro/q-remplie.svg" alt="Le même faisceau traverse deux cuves de même largeur, l’une à moitié pleine, l’autre remplie à ras bord"
    bonne="2"
    expl=`Le faisceau traverse la même épaisseur de la même solution. Seul compte le soluté rencontré en chemin&nbsp;: il dépend de la largeur de la cuve et de la concentration.` >}}

{{%note%}}
Conception visée : l'absorbance dépend de la quantité totale de soluté ou du volume de solution.
{{%/note%}}

---

<div class="retiens">
<p>Pour une longueur d'onde $\lambda$ donnée et une largeur de cuve fixée, <span class="imp">l'absorbance $A_\lambda$</span> d'une espèce chimique en solution diluée est <span class="imp">proportionnelle à sa concentration $C$</span>.</p>
</div>
<div class="fragment fade-up">
<p class="formule">$A = k \times C$</p>
<p class="petit">$A$ n'a pas d'unité&nbsp;; si $C$ est en mol·L<sup>−1</sup>, $k$ est en L·mol<sup>−1</sup>.</p>
</div>

---

<div class="cote">
<div>
<p>Deux fois plus de soluté,<br>deux fois plus d'absorbance&nbsp;:<br><span class="fragment">la courbe $A = f(C)$ est<br>une <span class="imp">droite qui passe par l'origine</span>.</span></p>
</div>
<img src="/spectro/loi.svg" alt="Cinq cuves de plus en plus foncées et les cinq points correspondants, alignés avec l’origine" style="width:500px">
</div>

---

<h3>Pourquoi se placer à $\lambda_{max}$&nbsp;?</h3>
<ul>
<li class="fragment fade-up">L'absorbance y est la plus grande&nbsp;: une petite variation de concentration se voit mieux (<b class="imp">sensibilité</b>).</li>
<li class="fragment fade-up">La courbe y est presque plate&nbsp;: un léger décalage de $\lambda$ ne change presque rien (<b class="imp">précision</b>).</li>
</ul>

{{%note%}}
Souvent demandé aux évaluations. Si une autre espèce absorbe aussi à λmax, on choisit une autre longueur d'onde, où seule l'espèce à doser absorbe.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Pour la cuve de droite, l'appareil affichera&nbsp;:`
    a1=`$25 \times 0{,}52 = 13$`
    a2=`nettement moins que 13`
    a3=`nettement plus que 13`
    img="/spectro/q-loin.svg" alt="Une solution à 4,0 µmol/L a une absorbance de 0,52 ; une autre, à 100 µmol/L, a une absorbance inconnue"
    bonne="2"
    expl=`$A = 13$ voudrait dire qu'un grain de lumière sur dix mille milliards traverse. L'appareil ne le distingue pas de l'obscurité&nbsp;: il sature bien avant.` >}}

{{%note%}}
Conception visée : une loi de proportionnalité est valable quelle que soit la valeur. La diapo des mesures réelles montre où chaque appareil sature.
{{%/note%}}

---

<div class="cote">
<div>
<h3>Domaine de validité</h3>
<p>La loi n'est valable que si la concentration, donc l'absorbance, <span class="imp">reste modérée</span>.</p>
<p class="petit"><a href="https://hal.science/hal-03885627/document">En savoir plus&nbsp;: un article sur les limites de la loi</a></p>
</div>
<img src="/spectro/limite.svg" alt="Les points s’alignent aux faibles concentrations, puis passent sous la droite quand la solution est trop concentrée" style="width:540px">
</div>

---

<img class="photo" style="max-height:600px" src="/validitebeer.png" alt="Absorbance à 630 nm en fonction de la concentration, mesurée avec plusieurs spectrophotomètres : les courbes se confondent jusqu’à une absorbance d’environ 1,4, puis s’écartent de la droite">

---

<h3>$A$ est-elle proportionnelle à $C$&nbsp;?</h3>
<div class="sw" data-w="loi"></div>

{{%note%}}
Bleu brillant (E133). On relève une série de points en changeant seulement C : ils sont alignés avec l'origine et le quotient A ÷ C ne change pas. Puis on change la cuve ou la longueur d'onde : la droite change, pas la proportionnalité.
{{%/note%}}

---

<p>Un <span class="imp">dosage spectrophotométrique</span> permet de déterminer la concentration d'une espèce colorée en solution.</p>
<p class="fragment fade-up">Il repose sur la réalisation d'une <span class="imp">courbe d'étalonnage</span>&nbsp;:<br>on mesure d'abord des solutions connues,<br>puis on leur compare la solution inconnue.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/spectro/p-protocole.svg" alt="Une gamme de cuves de plus en plus foncées et un point d’interrogation">
<span class="num">3</span>
<h2>Protocole d’un dosage<br>spectrophotométrique</h2>
</div>

---

<h3>Préparer</h3>
<div class="etapes">
<div><img src="/spectro/p1.svg" alt="Spectre avec un maximum repéré" style="height:265px;padding:25px 0"><span class="no">1</span>on réalise le spectre d'absorption<br>et on repère $\lambda_{max}$</div>
<div class="fragment fade-up"><img src="/spectro/p2.svg" alt="Une pipette et quatre cuves de plus en plus foncées" style="height:265px;padding:25px 0"><span class="no">2</span>on prépare une gamme étalon<br>par dilution d'une solution mère</div>
<div class="fragment fade-up"><img src="/spectro/p3.svg" alt="Spectrophotomètre réglé sur 628 nm" style="height:265px;padding:25px 0"><span class="no">3</span>on règle l'appareil sur $\lambda_{max}$,<br>et le zéro avec le solvant</div>
</div>

{{%note%}}
La gamme étalon contient la même espèce colorée que la solution inconnue. Faire le « blanc » : on mesure une cuve de solvant seul et on appuie sur zéro.
{{%/note%}}

---

{{< youtube-slide id="aTcJy2S1eCs" ratio="16x9" >}}

---

<h3>Mesurer</h3>
<div class="etapes">
<div><img src="/spectro/p4.svg" alt="Quatre cuves et un spectrophotomètre" style="height:265px;padding:25px 0"><span class="no">4</span>on mesure $A$ pour chaque<br>solution de la gamme</div>
<div class="fragment fade-up"><img src="/spectro/p5.svg" alt="Droite d’étalonnage" style="height:265px;padding:25px 0"><span class="no">5</span>on trace la courbe<br>d'étalonnage $A = f(C)$</div>
<div class="fragment fade-up"><img src="/spectro/p6.svg" alt="Lecture de la concentration inconnue sur la droite" style="height:265px;padding:25px 0"><span class="no">6</span>on mesure $A_x$ et on lit<br>la concentration $C_x$</div>
</div>

{{%note%}}
On peut aussi calculer Cx = Ax / k, si la loi de Beer-Lambert est bien vérifiée.
{{%/note%}}

---

<p class="ask">Et si l'absorbance de la solution inconnue<br>dépasse la plus grande de la gamme&nbsp;?</p>
<p class="corr fragment fade-up">On <b>dilue</b> la solution, on refait la mesure,<br>puis on multiplie le résultat par le facteur de dilution.</p>

---

<h3>Exemple</h3>
<p>Colorant E133&nbsp;: un étalon à $\pu{6,0 µmol*L-1}$ a une absorbance<br>de 0,78, une boisson a une absorbance de 0,52.<br>Quelle est sa concentration en E133&nbsp;?</p>
<div class="fragment fade-up"><p>$k = \dfrac{A}{C} = \dfrac{0{,}78}{\pu{6,0 µmol*L-1}} = \pu{0,13 L*µmol-1}$</p></div>
<div class="fragment fade-up"><p>$C_x = \dfrac{A_x}{k} = \dfrac{0{,}52}{\pu{0,13 L*µmol-1}} = \pu{4,0 µmol*L-1}$</p></div>

{{%note%}}
Un seul étalon suffit pour ce calcul, mais on en utilise plusieurs pour vérifier que les points sont alignés et pour réduire l'incertitude.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/spectro/p-conditions.svg" alt="Deux spectres d’absorption qui ne se recouvrent pas">
<span class="num">4</span>
<h2>À quelles conditions<br>peut-on doser une espèce ?</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une espèce n'absorbe que dans l'ultraviolet. Sa solution est&nbsp;:`
    a1=`violette`
    a2=`noire`
    a3=`incolore`
    a4=`jaune`
    img="/spectro/q-uv.svg" alt="Spectre d’absorption avec un seul pic, dans l’ultraviolet"
    bonne="3"
    expl=`Toutes les radiations visibles traversent la solution. L'œil reçoit de la lumière blanche.` >}}

{{%note%}}
Conception visée : une solution qui absorbe est forcément colorée. On peut pourtant la doser, en se plaçant dans l'ultraviolet.
{{%/note%}}

---

<ul>
<li>L'espèce doit <b class="imp">absorber dans le domaine UV-visible</b>.<br><span class="petit">Si c'est dans le visible, elle colore la solution.</span></li>
<li class="fragment fade-up">Elle doit être <b class="imp">la seule à absorber</b> à la longueur d'onde choisie.</li>
</ul>
<div class="fragment fade-up"><img class="dessin" style="width:730px" src="/spectro/conditions.svg" alt="À gauche, les spectres des deux espèces ne se recouvrent pas : le dosage est possible. À droite, ils se recouvrent : il est impossible"></div>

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
    q=`L'appareil affiche $A = 2{,}00$. Quelle part de la lumière traverse la cuve&nbsp;?`
    a1=`50&nbsp;%`
    a2=`20&nbsp;%`
    a3=`2&nbsp;%`
    a4=`1&nbsp;%`
    img="/spectro/q-a2.svg" alt="Un spectrophotomètre affiche A = 2,00"
    bonne="4"
    expl=`Quand $A$ augmente de 1, la lumière transmise est divisée par 10&nbsp;: 100&nbsp;%, puis 10&nbsp;%, puis 1&nbsp;%.` >}}

---

{{< qcm-ciel
    q=`Quelle est la couleur de cette solution&nbsp;?`
    a1=`verte`
    a2=`bleue`
    a3=`magenta`
    a4=`jaune`
    img="/spectro/q-535.svg" alt="Spectre d’absorption avec un maximum à 535 nm, et cercle chromatique"
    bonne="3"
    expl=`Elle absorbe vers 535&nbsp;nm, dans le vert. On voit la couleur opposée sur le cercle&nbsp;: le magenta. C'est le cas du permanganate de potassium.` >}}

---

{{< qcm-ciel
    q=`Sur quelle longueur d'onde régler l'appareil pour doser cette espèce&nbsp;?`
    a1=`$\pu{450 nm}$`
    a2=`$\pu{520 nm}$`
    a3=`$\pu{610 nm}$`
    a4=`$\pu{700 nm}$`
    img="/spectro/q-indigo.svg" alt="Spectre du carmin d’indigo, maximum vers 610 nm"
    bonne="3"
    expl=`On se place au maximum d'absorption&nbsp;: la mesure y est la plus sensible et la plus précise.` >}}

---

{{< qcm-ciel
    q=`Même cuve, même longueur d'onde. Quelle est l'absorbance de la seconde solution&nbsp;?`
    a1=`0,18`
    a2=`0,35`
    a3=`0,70`
    a4=`1,35`
    img="/spectro/q-double.svg" alt="Une solution de concentration C a une absorbance de 0,35 ; la seconde a une concentration 2C"
    bonne="3"
    expl=`L'absorbance est proportionnelle à la concentration&nbsp;: $2 \times 0{,}35 = 0{,}70$.` >}}

---

{{< qcm-ciel
    q=`Une solution a une absorbance de 0,50. Quelle est sa concentration&nbsp;?`
    a1=`$\pu{0,50 mmol*L-1}$`
    a2=`$\pu{5,0 mmol*L-1}$`
    a3=`$\pu{6,0 mmol*L-1}$`
    a4=`$\pu{50 mmol*L-1}$`
    img="/spectro/q-lecture.svg" alt="Droite d’étalonnage : A = 1,0 pour C = 10 mmol/L"
    bonne="2"
    expl=`On part de 0,50 sur l'axe vertical, on rejoint la droite, puis on descend sur l'axe horizontal.` >}}

---

{{< qcm-ciel
    q=`L'absorbance de la solution inconnue vaut 1,8. Que faire&nbsp;?`
    a1=`prolonger la droite`
    a2=`diluer la solution`
    a3=`changer de longueur d'onde`
    a4=`prendre une cuve plus large`
    img="/spectro/q-hors.svg" alt="La droite d’étalonnage s’arrête à A = 1 ; l’inconnue a une absorbance de 1,8"
    bonne="2"
    expl=`Au-delà de la gamme, rien ne garantit que la loi reste valable. On dilue pour revenir dans la gamme.` >}}

---

{{< qcm-ciel
    q=`Après une dilution 10 fois, on mesure $\pu{4,0 µmol*L-1}$. Que vaut la concentration de départ&nbsp;?`
    a1=`$\pu{0,40 µmol*L-1}$`
    a2=`$\pu{4,0 µmol*L-1}$`
    a3=`$\pu{14 µmol*L-1}$`
    a4=`$\pu{40 µmol*L-1}$`
    img="/spectro/q-dilue.svg" alt="Une solution de concentration inconnue est diluée 10 fois ; la solution obtenue est à 4,0 µmol/L"
    bonne="4"
    expl=`La solution de départ était 10 fois plus concentrée&nbsp;: $10 \times 4{,}0 = \pu{40 µmol*L-1}$.` >}}

---

{{< qcm-ciel
    q=`Quelle est la concentration de la seconde solution&nbsp;?`
    a1=`$\pu{4,0 µmol*L-1}$`
    a2=`$\pu{4,6 µmol*L-1}$`
    a3=`$\pu{5,2 µmol*L-1}$`
    a4=`$\pu{9,0 µmol*L-1}$`
    img="/spectro/q-calcul.svg" alt="Une solution à 6,0 µmol/L a une absorbance de 0,78 ; la seconde a une absorbance de 0,52"
    bonne="1"
    expl=`$C = \pu{6,0 µmol*L-1} \times \dfrac{0{,}52}{0{,}78} = \pu{4,0 µmol*L-1}$.` >}}

---

{{< qcm-ciel
    q=`Un sirop vert contient ces deux colorants. À quelle longueur d'onde doser le bleu (E133)&nbsp;?`
    a1=`$\pu{425 nm}$`
    a2=`$\pu{500 nm}$`
    a3=`$\pu{628 nm}$`
    a4=`c'est impossible`
    img="/spectro/q-melange.svg" alt="Spectres du colorant jaune E102, maximum vers 425 nm, et du colorant bleu E133, maximum vers 628 nm"
    bonne="3"
    expl=`À 628&nbsp;nm, l'E133 absorbe beaucoup et l'E102 pas du tout&nbsp;: l'absorbance mesurée n'est due qu'au bleu.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/spectro/">Retour au site</a>
