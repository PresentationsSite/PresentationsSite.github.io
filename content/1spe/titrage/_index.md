+++
title = "Titrage"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo. Réactif titré en jaune, réactif titrant en rose.
  Dessins : static/titrage/ · Animations : static/js/premiere/titrage.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "titrage" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/titrage/titre.svg" alt="Trois erlenmeyers sous trois burettes, de l’incolore au violet">
<h1>Titrage</h1>
<p class="sub">Compter sans voir</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/titrage/sac.svg" alt="Un sac opaque plein de vis, des écrous qui trouvent leur vis et un écrou seul">
<span class="num">1</span>
<h2>Le premier qui reste seul</h2>
</div>

---

<div class="cote">
<div>
<p>Cette ampoule <span class="nb">contient-elle</span> vraiment 80&nbsp;mg de fer&nbsp;?</p>
<p class="fragment fade-up">Les ions fer sont trop petits pour être vus, et trop nombreux pour être comptés.</p>
<p class="fragment fade-up">On peut pourtant les <span class="imp">compter</span>.</p>
</div>
<img src="/titrage/p-ampoule.svg" alt="Une ampoule de complément alimentaire : fer, 80 mg" style="width:250px">
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Un sac opaque contient des vis. On y glisse des écrous un par un, et chacun se fixe sur une vis. Le 43<sup>e</sup> reste libre. Combien de vis dans <span class="nb">le sac</span>&nbsp;?`
    a1=`42`
    a2=`43`
    a3=`44`
    a4=`on ne peut pas savoir sans ouvrir`
    bonne="1"
    expl=`Les 42&nbsp;premiers écrous ont chacun trouvé une vis. Le 43<sup>e</sup> n'en trouve plus.` >}}

{{%note%}}
L'idée du titrage : on ne compte pas ce que l'on cherche, on compte ce que l'on ajoute. L'écrou de trop annonce l'équivalence avec une unité de retard : c'est la précision « à une goutte près ».
{{%/note%}}

---

<p>Les vis&nbsp;: des ions fer&nbsp;II $\textcolor{#ffe27a}{\ce{Fe^2+}}$, presque incolores.<br>Les écrous&nbsp;: des ions permanganate $\textcolor{#ffb0d8}{\ce{MnO4-}}$, violets.</p>
<div class="fragment fade-up"><img class="dessin" style="width:820px" src="/titrage/reaction.svg" alt="Un ion permanganate et cinq ions fer II donnent un ion manganèse II et cinq ions fer III"></div>
<p class="petit fragment fade-up">$\ce{MnO4- + 5 Fe^2+ + 8 H+ -> Mn^2+ + 5 Fe^3+ + 4 H2O}$<br>La solution est <b>acidifiée</b>&nbsp;: les ions $\ce{H+}$ sont en excès.</p>

{{%note%}}
Seuls les ions Fe2+ et MnO4- sont donc à compter. Sans acide, il se formerait du dioxyde de manganèse, un solide brun qui gênerait le repérage.
{{%/note%}}

---

<div class="sw" data-w="compte"></div>

{{%note%}}
Faire compter à voix haute, puis voter avant de cliquer sur une réponse. Erreurs attendues : oublier le coefficient 5 ; compter le dernier ion ajouté, qui n'a pas réagi.
{{%/note%}}

---

<p>C'est le principe d'un <span class="imp">titrage</span>&nbsp;: déterminer une <b>quantité de matière</b> à l'aide d'une <b>réaction chimique</b>.</p>
<ul>
<li class="fragment fade-up">Le <b class="nb" style="color:#ffe27a">réactif titré</b>&nbsp;: celui dont on cherche la quantité.</li>
<li class="fragment fade-up">Le <b class="nb" style="color:#ffb0d8">réactif titrant</b>&nbsp;: celui que l'on ajoute peu à peu, en quantité connue.</li>
</ul>
<p class="fragment fade-up">L'espèce titrée est consommée&nbsp;: la méthode est <span class="imp">destructive</span>.</p>

---

<h3>L'équivalence</h3>
<p>C'est l'état où les deux réactifs ont été introduits<br>dans les <span class="imp">proportions stœchiométriques</span>.</p>
<p class="fragment fade-up">Ils sont alors <b>tous deux épuisés</b>.</p>
<p class="fragment fade-up">À la goutte suivante, le <b class="nb" style="color:#ffb0d8">réactif titrant</b> «&nbsp;reste seul&nbsp;».</p>

---

<p class="ask">Quelles réactions ne conviennent pas&nbsp;?</p>
<div><img class="dessin" style="width:830px" src="/titrage/conditions.svg" alt="Trois réactions inutilisables : pas totale, lente, pas unique"></div>
<p class="fragment fade-up">La <b>réaction support</b> du titrage doit être<br><span class="imp">totale</span>, <span class="imp">rapide</span> et <span class="imp">unique</span>.</p>

{{%note%}}
Exemple : l'éthanol réagit totalement avec les ions permanganate, mais en une demi-heure à 60 °C. Voir l'activité « Détermination d'un degré alcoolique », où l'on titre l'excès d'ions permanganate.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/titrage/p-burette.svg" alt="Une burette au-dessus d’un erlenmeyer">
<span class="num">2</span>
<h2>L'expérience</h2>
</div>

---

<img class="dessin" style="width:745px" src="/titrage/montage.svg" alt="Montage de titrage légendé : burette graduée, solution titrante, robinet, solution titrée, barreau aimanté, agitateur magnétique">

{{%note%}}
En première, la réaction support est toujours une réaction d'oxydo-réduction, et l'équivalence est repérée par un changement de couleur.
{{%/note%}}

---

<p>Deux grandeurs doivent être connues avec précision&nbsp;:</p>
<ul>
<li class="fragment fade-up">la <b>concentration</b> $\textcolor{#ffb0d8}{C_\text{B}}$ de la solution <b style="color:#ffb0d8">titrante</b>&nbsp;;</li>
<li class="fragment fade-up">le <b>volume</b> $\textcolor{#ffe27a}{V_\text{A}}$ de solution <b style="color:#ffe27a">titrée</b>, prélevé à la <b>pipette jaugée</b>.</li>
</ul>

---

<h3>Protocole</h3>
<ul>
<li class="fragment fade-up">Acidifier la solution à titrer, si la réaction consomme des ions $\ce{H+}$.</li>
<li class="fragment fade-up">Verser <b>vite</b>, une première fois, pour encadrer l'équivalence.</li>
<li class="fragment fade-up">Recommencer&nbsp;: verser vite jusqu'à 1 ou 2&nbsp;mL avant, puis <b>goutte à goutte</b>.</li>
<li class="fragment fade-up">S'arrêter quand le changement de couleur <b>persiste</b>.</li>
<li class="fragment fade-up">Lire sur la burette le volume à l'équivalence $\textcolor{#ffb0d8}{V_\text{E}}$.</li>
</ul>

---

{{< youtube-slide id="8du_PjM7CE4" ratio="16x9" start="76" >}}

---

<h3>Lire la burette&nbsp;: œil à la hauteur du ménisque</h3>
<div class="bu-duo">
<figure><svg viewBox="0 0 330 288" role="img" aria-label="Burette sans bande : le ménisque"><image href="/titrage/lu-bas.webp" width="240" height="288"/><path d="M12 21.9h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 44.8h74" stroke="#1E293B" stroke-width="2.6"/><text x="176" y="53.8" font-size="27" font-weight="800" fill="#1E293B">12</text><path d="M12 67.7h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 90.6h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 113.5h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 136.4h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 159.4h56" stroke="#1E293B" stroke-width="1.7"/><path d="M12 182.3h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 205.2h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 228.1h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 251.0h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 273.9h74" stroke="#1E293B" stroke-width="2.6"/><text x="176" y="282.9" font-size="27" font-weight="800" fill="#1E293B">13</text><g class="fragment" data-fragment-index="1"><path d="M0 136.4H244" stroke="#E11D48" stroke-width="3.4"/><text x="250" y="144.4" font-size="27" font-weight="800" fill="#ffd84d">12,40</text></g></svg><figcaption>Sans bande<span class="fragment" data-fragment-index="1">au <b>bas</b> du ménisque</span></figcaption></figure>
<figure><svg viewBox="0 0 330 288" role="img" aria-label="Burette à bande bleue : deux pointes qui se touchent"><image href="/titrage/lu-pince.webp" width="240" height="288"/><path d="M12 21.9h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 44.8h74" stroke="#1E293B" stroke-width="2.6"/><text x="176" y="53.8" font-size="27" font-weight="800" fill="#1E293B">12</text><path d="M12 67.7h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 90.6h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 113.5h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 136.4h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 159.4h56" stroke="#1E293B" stroke-width="1.7"/><path d="M12 182.3h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 205.2h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 228.1h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 251.0h40" stroke="#1E293B" stroke-width="1.7"/><path d="M12 273.9h74" stroke="#1E293B" stroke-width="2.6"/><text x="176" y="282.9" font-size="27" font-weight="800" fill="#1E293B">13</text><g class="fragment" data-fragment-index="2"><path d="M0 122.9H244" stroke="#E11D48" stroke-width="3.4"/><text x="250" y="130.9" font-size="27" font-weight="800" fill="#ffd84d">12,34</text></g></svg><figcaption>Bande bleue au dos<span class="fragment" data-fragment-index="2">là où les deux pointes <b>se touchent</b></span></figcaption></figure>
</div>
<p class="petit fragment" data-fragment-index="3">Le même repère pour le zéro et pour la lecture finale.</p>

{{%note%}}
Faire proposer une lecture avant de révéler les traits. L'écart entre les deux repères (0,06 mL environ) disparaît par différence si l'on garde le même du début à la fin. Avec une solution très foncée, comme le permanganate, on ne voit ni la bande ni le bas du ménisque : on lit au haut du ménisque, zéro compris.
{{%/note%}}

---

<div class="sw" data-w="oeil"></div>

{{%note%}}
Images calculées en suivant la lumière à travers le verre et l'eau (tube de 10 mm de diamètre intérieur, œil à 30 cm). Œil trop haut ou trop bas : même erreur avec les deux repères, et le « x » reste net. Œil décalé sur le côté : le « x » se déforme. Lecture au contact des deux pointes : fiche « Utilisation de la burette graduée » de l'ENS (CultureSciences-Chimie).
{{%/note%}}

---

<div class="sw" data-w="burette"></div>

{{%note%}}
Faire d'abord dépasser l'équivalence avec « + 1 mL », puis recommencer goutte à goutte. Avec le diiode, comparer le repérage sans et avec thiodène. La loupe entraîne à lire la burette : le zéro est en haut.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Avant de titrer, on ajoute 20&nbsp;mL d'eau distillée dans l'erlenmeyer. Le volume à l'équivalence <span class="nb">$V_\text{E}$ va…</span>`
    a1=`augmenter`
    a2=`diminuer`
    a3=`rester le même`
    a4=`on ne peut pas savoir`
    img="/titrage/p-burette.svg" alt="Une burette au-dessus d’un erlenmeyer"
    bonne="3"
    expl=`L'eau dilue la solution, mais n'apporte ni ne retire aucun ion $\ce{Fe^2+}$. Or c'est leur <b>nombre</b> que l'on mesure.` >}}

{{%note%}}
Conception visée : plus de liquide dans l'erlenmeyer, donc plus de solution titrante à verser. Confusion entre concentration et quantité de matière.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/titrage/trois.svg" alt="Avant l’équivalence, à l’équivalence et après : trois béchers et leurs ions">
<span class="num">3</span>
<h2>Dans l'erlenmeyer</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On verse des ions $\ce{MnO4-}$ et le mélange reste incolore. Quel est le réactif <span class="nb">limitant&nbsp;?</span>`
    a1=`$\ce{Fe^2+}$, le réactif titré`
    a2=`$\ce{MnO4-}$, le réactif titrant`
    a3=`les deux`
    a4=`aucun des deux`
    img="/titrage/q-incolore.svg" alt="Un mélange incolore sous une burette de permanganate"
    bonne="2"
    expl=`Les ions $\ce{MnO4-}$ ont tous disparu, puisque le violet n'apparaît pas&nbsp;: ils sont limitants. Il reste des ions $\ce{Fe^2+}$.` >}}

---

<div><img class="dessin" style="width:700px" src="/titrage/trois.svg" alt="Avant l’équivalence, il reste des ions fer II ; à l’équivalence, plus aucun réactif ; après, des ions permanganate s’accumulent"></div>
<div class="cases" style="font-size:.8em">
<div class="fragment fade-up"><b>Avant</b><br>le titrant est limitant</div>
<div class="fragment fade-up"><b>À l'équivalence</b><br>les deux sont épuisés</div>
<div class="fragment fade-up"><b>Après</b><br>le titré est limitant</div>
</div>
<p class="fragment fade-up">À l'équivalence, on <span class="imp">change de réactif limitant</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`On verse les ions $\ce{MnO4-}$ régulièrement. Comment évolue leur quantité <span class="nb">dans l'erlenmeyer</span>&nbsp;?`
    a1=`elle augmente dès le début`
    a2=`elle reste nulle, puis augmente`
    a3=`elle augmente, puis reste constante`
    a4=`elle diminue`
    bonne="2"
    expl=`Tant qu'il reste des ions $\ce{Fe^2+}$, chaque ion $\ce{MnO4-}$ versé disparaît aussitôt. Après l'équivalence, ils s'accumulent.` >}}

{{%note%}}
Conception visée : ce que l'on verse est forcément présent dans le mélange. L'animation suivante tranche.
{{%/note%}}

---

<div class="sw" data-w="courbes"></div>

{{%note%}}
Mettre en pause avant l'équivalence et faire prolonger les courbes au tableau. Pourquoi la quantité d'ions Fe2+ chute-t-elle cinq fois plus vite que ne montera celle des ions MnO4- ? Seule une description qualitative est exigible.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Dans une autre réaction, seul un <b>produit</b> est coloré. Peut-on repérer l'équivalence <span class="nb">à l'œil&nbsp;?</span>`
    a1=`oui, la couleur apparaît d'un coup`
    a2=`oui, la couleur disparaît`
    a3=`difficilement`
    a4=`oui, la couleur change deux fois`
    bonne="3"
    expl=`Le produit se forme dès la première goutte&nbsp;: la couleur s'installe peu à peu. À l'équivalence, elle cesse seulement de s'intensifier.` >}}

---

<h3>Voir l'équivalence</h3>
<div><img class="dessin" style="width:900px" src="/titrage/couleurs.svg" alt="Titrant coloré : le mélange se colore à l’équivalence. Titré coloré : il se décolore. Produit coloré : aucun changement net"></div>
<p class="fragment fade-up">L'espèce colorée doit être l'un des deux <span class="imp">réactifs</span>.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/titrage/doses.svg" alt="Trois groupes de cinq ions fer II face à trois ions permanganate">
<span class="num">4</span>
<h2>La relation à l'équivalence</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`$\ce{MnO4- + 5 Fe^2+ + 8 H+ -> \dots}$<br>À l'équivalence, on a versé 1&nbsp;mmol d'ions $\ce{MnO4-}$.<br>Combien y avait-il d'ions $\ce{Fe^2+}$&nbsp;?`
    a1=`0,2&nbsp;mmol`
    a2=`1&nbsp;mmol`
    a3=`5&nbsp;mmol`
    a4=`6&nbsp;mmol`
    bonne="3"
    expl=`Chaque ion $\ce{MnO4-}$ a consommé cinq ions $\ce{Fe^2+}$.` >}}

{{%note%}}
Conceptions visées : « à l'équivalence, il y a autant de l'un que de l'autre » ; coefficient appliqué du mauvais côté.
{{%/note%}}

---

<p>Si la réaction a eu lieu 3&nbsp;fois sans rien laisser&nbsp;:</p>
<div><img class="dessin" style="width:780px" src="/titrage/doses.svg" alt="Trois groupes de cinq ions fer II, trois ions permanganate"></div>
<p class="fragment fade-up">En divisant chaque nombre par son coefficient, on retrouve <span class="imp">3</span> des deux côtés&nbsp;: c'est l'<b>avancement</b>.</p>

---

<p>Réaction support&nbsp;: $\textcolor{#ffe27a}{a\,\text{A}} + \textcolor{#ffb0d8}{b\,\text{B}} \longrightarrow \text{produits}$</p>
<p>À l'équivalence, les réactifs ont été introduits dans les proportions stœchiométriques&nbsp;:</p>
<div class="formule fragment fade-up">$\dfrac{n_\text{A}}{a} = \dfrac{n_\text{B,E}}{b}$</div>
<p class="petit fragment fade-up">$n_\text{A}$&nbsp;: quantité de A présente au <b>début</b><br>$n_\text{B,E}$&nbsp;: quantité de B <b>versée à l'équivalence</b></p>

---

<p class="ask">Exprimer la concentration $\textcolor{#ffe27a}{C_\text{A}}$ cherchée.</p>
<div class="calcul" style="font-size:.86em">
<p>$\dfrac{\textcolor{#ffe27a}{n_\text{A}}}{a} = \dfrac{\textcolor{#ffb0d8}{n_\text{B,E}}}{b}$</p>
<p class="fragment fade-up">$\dfrac{\textcolor{#ffe27a}{C_\text{A} \times V_\text{A}}}{a} = \dfrac{\textcolor{#ffb0d8}{C_\text{B} \times V_\text{E}}}{b}$</p>
<p class="fragment fade-up">$\textcolor{#ffe27a}{C_\text{A}} = \dfrac{a}{b} \times \dfrac{\textcolor{#ffb0d8}{C_\text{B} \times V_\text{E}}}{\textcolor{#ffe27a}{V_\text{A}}}$</p>
</div>

{{%note%}}
Ne pas faire apprendre la dernière ligne : elle se retrouve à partir de la première.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/titrage/p-ampoule.svg" alt="Une ampoule de complément alimentaire : fer, 80 mg">
<span class="num">5</span>
<h2>Le fer de l'ampoule</h2>
</div>

---

<div><img class="dessin" style="width:840px" src="/titrage/ampoule.svg" alt="L’ampoule est diluée dans une fiole de 100,0 mL ; on en titre 20,0 mL ; VE = 11,4 mL"></div>
<p>On titre par une solution de permanganate<br>à $\pu{5,00E-3 mol*L-1}$&nbsp;: $V_\text{E} = \pu{11,4 mL}$.</p>
<p class="petit">En milieu acide&nbsp;: $\ce{MnO4- + 5 Fe^2+ + 8 H+ -> Mn^2+ + 5 Fe^3+ + 4 H2O}$<br>$M(\ce{Fe}) = \pu{55,8 g*mol-1}$</p>
<p class="ask fragment fade-up">L'ampoule contient-elle 80&nbsp;mg de fer&nbsp;?</p>

---

<p>Ions permanganate versés à l'équivalence&nbsp;:</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$\textcolor{#ffb0d8}{n(\ce{MnO4-})} = \pu{5,00E-3 mol*L-1} \times \pu{11,4E-3 L}$</p>
<p class="fragment fade-up">$\textcolor{#ffb0d8}{n(\ce{MnO4-})} = \pu{5,70E-5 mol}$</p>
</div>
<p class="fragment fade-up">Relation à l'équivalence&nbsp;:</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$\dfrac{\textcolor{#ffe27a}{n(\ce{Fe^2+})}}{5} = \dfrac{\textcolor{#ffb0d8}{n(\ce{MnO4-})}}{1}$</p>
<p class="fragment fade-up">$\textcolor{#ffe27a}{n(\ce{Fe^2+})} = 5 \times \pu{5,70E-5 mol} = \pu{2,85E-4 mol}$</p>
</div>

---

<p>La fiole contient $\dfrac{100{,}0}{20{,}0} = 5$ prises d'essai&nbsp;:</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$n = 5 \times \pu{2,85E-4 mol} = \pu{1,43E-3 mol}$</p>
<p class="fragment fade-up">$m = \pu{1,43E-3 mol} \times \pu{55,8 g*mol-1} = \pu{7,95E-2 g}$</p>
</div>
<p class="fragment fade-up">Soit <span class="corr">79,5&nbsp;mg&nbsp;: l'étiquette dit vrai</span></p>
<p class="petit mut fragment fade-up">Une goutte de trop (0,05&nbsp;mL sur 11,4&nbsp;mL) ne changerait le résultat que de 0,4&nbsp;%.</p>

{{%note%}}
Calcul mené sans arrondi intermédiaire : 1,425 × 10⁻³ mol × 55,8 g/mol = 79,5 mg.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

{{< qcm-ciel
    q=`L'équivalence est l'état où…`
    a1=`la burette est vide`
    a2=`les quantités des deux réactifs sont égales`
    a3=`les réactifs ont été introduits dans les proportions stœchiométriques`
    a4=`le réactif titrant commence à réagir`
    bonne="3"
    expl=`Les deux réactifs sont alors épuisés. Les quantités introduites ne sont égales que si les coefficients le sont.` >}}

---

{{< qcm-ciel
    q=`Quel réactif place-t-on en général dans la burette&nbsp;?`
    a1=`le réactif titré`
    a2=`le réactif titrant`
    a3=`le produit`
    a4=`l'eau distillée`
    img="/titrage/p-burette.svg" alt="Une burette au-dessus d’un erlenmeyer"
    bonne="2"
    expl=`On l'ajoute peu à peu, et on lit le volume versé. Sa concentration est connue.` >}}

---

{{< qcm-ciel
    q=`Après l'équivalence, le réactif limitant est…`
    a1=`le réactif titré`
    a2=`le réactif titrant`
    a3=`le plus coloré`
    a4=`toujours le même qu'avant`
    bonne="1"
    expl=`Il est épuisé. Le réactif titrant, lui, s'accumule.` >}}

---

{{< qcm-ciel
    q=`Du diiode, brun, est titré par des ions thiosulfate, incolores. À l'équivalence, le mélange…`
    a1=`devient brun`
    a2=`devient incolore`
    a3=`devient violet`
    a4=`ne change pas de couleur`
    bonne="2"
    expl=`Le diiode, seule espèce colorée, vient de disparaître.` >}}

---

{{< qcm-ciel
    q=`$\ce{I2 + 2 S2O3^2- -> 2 I- + S4O6^2-}$<br>$\ce{I2}$ est titré par $\ce{S2O3^2-}$. À l'équivalence&nbsp;:`
    a1=`$n(\ce{I2}) = n(\ce{S2O3^2-})$`
    a2=`$n(\ce{I2}) = 2\,n(\ce{S2O3^2-})$`
    a3=`$n(\ce{I2}) = \dfrac{n(\ce{S2O3^2-})}{2}$`
    a4=`$\dfrac{n(\ce{I2})}{2} = n(\ce{S2O3^2-})$`
    bonne="3"
    expl=`On divise chaque quantité par son coefficient&nbsp;: $\dfrac{n(\ce{I2})}{1} = \dfrac{n(\ce{S2O3^2-})}{2}$.` >}}

---

{{< qcm-ciel
    q=`$\ce{5 SO2 + 2 MnO4- + 2 H2O -> \dots}$<br>On a versé 0,20&nbsp;mmol d'ions $\ce{MnO4-}$ à l'équivalence.<br>Combien y avait-il de $\ce{SO2}$&nbsp;?`
    a1=`0,08&nbsp;mmol`
    a2=`0,20&nbsp;mmol`
    a3=`0,50&nbsp;mmol`
    a4=`1,0&nbsp;mmol`
    bonne="3"
    expl=`$n(\ce{SO2}) = \dfrac{5}{2} \times \pu{0,20 mmol} = \pu{0,50 mmol}$.` >}}

---

{{< qcm-ciel
    q=`Avec quoi prélève-t-on la prise d'essai&nbsp;?`
    a1=`un bécher gradué`
    a2=`une éprouvette graduée`
    a3=`une pipette jaugée`
    a4=`une pipette compte-gouttes`
    bonne="3"
    expl=`Le volume $V_\text{A}$ intervient dans le calcul&nbsp;: il faut l'instrument le plus précis.` >}}

---

{{< qcm-ciel
    q=`L'erlenmeyer a été rincé avec la solution à titrer. La concentration trouvée sera…`
    a1=`trop grande`
    a2=`trop petite`
    a3=`exacte`
    a4=`impossible à calculer`
    bonne="1"
    expl=`Les gouttes restées dans l'erlenmeyer s'ajoutent à la prise d'essai&nbsp;: $V_\text{E}$ est trop grand.` >}}

---

{{< qcm-ciel
    q=`On double la concentration de la solution titrante. Le volume à l'équivalence est…`
    a1=`doublé`
    a2=`inchangé`
    a3=`divisé par deux`
    a4=`divisé par quatre`
    bonne="3"
    expl=`Il faut la même quantité de réactif titrant, contenue dans deux fois moins de solution.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/titrage/">Retour au site</a>
