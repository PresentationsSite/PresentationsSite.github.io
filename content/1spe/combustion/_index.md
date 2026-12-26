+++
title = "Combustions"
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
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/combustion/ · Animations : static/js/premiere/combustion.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "combustion" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/combustion/hero.svg" alt="Une flamme, et les molécules qu’elle consomme et produit">
<h1>Combustions</h1>
<p class="sub">Ce qui brûle, et d'où vient la chaleur</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/combustion/p-flamme.svg" alt="Une flamme">
<span class="num">1</span>
<h2>Qu'est-ce qui brûle&nbsp;?</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une bougie allumée raccourcit. Où passe <span class="nb">la cire&nbsp;?</span>`
    a1=`elle disparaît`
    a2=`elle se transforme en chaleur`
    a3=`elle part dans l'air, sous forme de gaz`
    a4=`elle coule et sèche`
    bonne="3"
    expl=`Elle devient du dioxyde de carbone et de la vapeur d'eau. Aucun atome ne disparaît.` >}}

{{%note%}}
Expériences rapides : un verre froid au-dessus de la flamme se couvre de buée ; l'eau de chaux s'y trouble.
{{%/note%}}

---

<div><img class="dessin" style="width:920px" src="/combustion/bougie.svg" alt="La cire fond, monte dans la mèche, s’évapore et brûle avec le dioxygène de l’air"></div>

{{%note%}}
Souffler la bougie et rallumer le filet blanc à quelques centimètres de la mèche : c'est la vapeur de cire qui brûle.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`1,0&nbsp;g de cire donne 3,1&nbsp;g de $\ce{CO2}$ et 1,3&nbsp;g d'eau. D'où vient <span class="nb">la masse en plus&nbsp;?</span>`
    a1=`de l'énergie de la flamme`
    a2=`du dioxygène de l'air`
    a3=`de la mèche`
    a4=`la mesure est fausse`
    bonne="2"
    expl=`$1{,}0 + 3{,}4 = 3{,}1 + 1{,}3$&nbsp;: la masse se conserve.` >}}

---

<div><img class="dessin" style="width:900px" src="/combustion/transfert.svg" alt="Le combustible cède des électrons au dioxygène"></div>

---

<h3>Combustion</h3>
<p class="fragment fade-up">Réaction d'<span class="imp">oxydoréduction</span> qui libère de l'énergie, entre&nbsp;:</p>
<ul>
<li class="fragment fade-up">un <span class="imp">combustible</span>, le réducteur&nbsp;;</li>
<li class="fragment fade-up">un <span class="imp">comburant</span>, l'oxydant, le plus souvent $\ce{O2}$.</li>
</ul>

---

<p class="ask">Le bois et l'air se côtoient sans s'enflammer.<br>Que manque-t-il&nbsp;?</p>
<div><img class="dessin" style="width:620px" src="/combustion/triangle.svg" alt="Triangle du feu : combustible, comburant, chaleur"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`De l'huile prend feu dans une poêle. <span class="nb">Que faire&nbsp;?</span>`
    a1=`jeter de l'eau`
    a2=`poser un couvercle`
    a3=`souffler dessus`
    a4=`la porter dehors`
    bonne="2"
    expl=`Sans dioxygène, plus de feu. L'eau, elle, se vaporiserait d'un coup et projetterait l'huile enflammée.` >}}

---

<h3>Combustibles usuels</h3>
<div><img class="dessin" style="width:960px" src="/combustion/usuels.svg" alt="Alcanes rangés selon leur nombre d’atomes de carbone"></div>
<p class="fragment fade-up">Et aussi&nbsp;: l'<b>éthanol</b>, le <b>bois</b>, le <b>charbon</b>, le <b>dihydrogène</b>.</p>

{{%note%}}
Pourquoi gaz, liquide puis solide ? Interactions de van der Waals : elles augmentent avec la longueur de la chaîne (chapitre Cohésion).
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/combustion/p-mol.svg" alt="Méthane et dioxygène donnent dioxyde de carbone et eau">
<span class="num">2</span>
<h2>Écrire l'équation</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Le méthane $\ce{CH4}$ brûle dans beaucoup d'air. Quels produits <span class="nb">obtient-on&nbsp;?</span>`
    a1=`$\ce{C}$ et $\ce{H2}$`
    a2=`$\ce{CO2}$ et $\ce{H2}$`
    a3=`$\ce{CO2}$ et $\ce{H2O}$`
    a4=`$\ce{CO}$ et $\ce{H2O}$`
    bonne="3"
    expl=`Le carbone finit en $\ce{CO2}$, l'hydrogène en $\ce{H2O}$.` >}}

---

<h3>Combustion complète</h3>
<p class="fragment fade-up">Un alcane ou un alcool, et assez de dioxygène&nbsp;:</p>
<p class="fragment fade-up"><span class="imp">deux produits</span> seulement.</p>
<p class="formule fragment fade-up">$\ce{CO2} \quad \text{et} \quad \ce{H2O}$</p>

---

<div class="sw" data-w="ajuster"></div>

{{%note%}}
Faire au tableau méthane, puis propane. Le carbone d'abord, puis l'hydrogène, enfin l'oxygène. Butane : 13 atomes d'oxygène, on double tout.
{{%/note%}}

---

<h3>Le propane $\ce{C3H8}$</h3>
<div><img class="dessin" style="width:880px" src="/combustion/methode.svg" alt="Carbone, puis hydrogène, puis oxygène"></div>
<p class="fragment fade-up">$\ce{C3H8 + 5 O2 -> 3 CO2 + 4 H2O}$</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Combustion complète de l'éthanol&nbsp;: $\ce{C2H6O}$ + … $\ce{O2}$ → 2&nbsp;$\ce{CO2}$ + 3&nbsp;$\ce{H2O}$. <span class="nb">Combien de $\ce{O2}$&nbsp;?</span>`
    a1=`2`
    a2=`3`
    a3=`3,5`
    a4=`7`
    bonne="2"
    expl=`Il faut 7 atomes d'oxygène, mais l'éthanol en apporte déjà un&nbsp;: 6 atomes, soit 3 molécules.` >}}

---

<p class="ask">Retrouver l'équation de combustion du méthane<br>avec les couples $\ce{CO2}/\ce{CH4}$ et $\ce{O2}/\ce{H2O}$.</p>
<p class="fragment fade-up">$\ce{CH4 + 2 H2O = CO2 + 8 H+ + 8 e-}$</p>
<p class="fragment fade-up">$\ce{O2 + 4 H+ + 4 e- = 2 H2O}$ &emsp; <span class="corr">× 2</span></p>
<p class="formule fragment fade-up">$\ce{CH4 + 2 O2 -> CO2 + 2 H2O}$</p>

{{%note%}}
Aucun ion H+ libre dans la flamme : les demi-équations servent ici à compter les électrons.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On réduit l'arrivée d'air d'un bec de gaz. <span class="nb">La flamme…</span>`
    a1=`rétrécit, toujours bleue`
    a2=`devient jaune et fume`
    a3=`s'éteint aussitôt`
    a4=`ne change pas`
    bonne="2"
    expl=`Le jaune vient de particules de suie chauffées.` >}}

---

<div class="sw" data-w="air"></div>

{{%note%}}
Descendre lentement le curseur. En dessous de 20 O2 : CO. En dessous de 15 : suie.
{{%/note%}}

---

<h3>Quand l'air manque</h3>
<p class="fragment fade-up">Combustion <span class="imp">incomplète</span>&nbsp;: il se forme aussi</p>
<ul>
<li class="fragment fade-up">du <b>monoxyde de carbone</b> <span class="nb">$\ce{CO}$,</span> invisible, inodore et mortel&nbsp;;</li>
<li class="fragment fade-up">du <b>carbone</b>, la suie.</li>
</ul>
<p class="petit fragment fade-up">En France&nbsp;: environ 3&nbsp;000 intoxications par an, une centaine de morts.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="jaune" hidden></i>
<img src="/combustion/p-canette.svg" alt="Canette d’eau chauffée par une flamme">
<span class="num">3</span>
<h2>Combien d'énergie&nbsp;?</h2>
</div>

---

<h3>Pouvoir calorifique massique</h3>
<p class="fragment fade-up">Énergie libérée par la combustion complète d'<span class="imp">un kilogramme</span> de combustible, en $\pu{MJ/kg}$.</p>
<p class="formule fragment fade-up">$E = m \times PC$</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Quel combustible libère le plus d'énergie <span class="nb">par kilogramme&nbsp;?</span>`
    a1=`le charbon`
    a2=`l'essence`
    a3=`le bois`
    a4=`le méthane`
    bonne="4"
    expl=`Seul le dihydrogène fait mieux.` >}}

---

<div><img class="dessin" style="width:940px" src="/combustion/pc.svg" alt="Dihydrogène 120, méthane 50, butane 46, essence 44, charbon 30, éthanol 27, bois sec 18 MJ/kg"></div>

{{%note%}}
Pouvoirs calorifiques inférieurs : l'eau formée reste à l'état de vapeur. Une table qui donne 55 pour le méthane compte aussi l'énergie de condensation de l'eau.
{{%/note%}}

---

<p class="ask">Porter 1,0&nbsp;L d'eau de 20&nbsp;°C à 100&nbsp;°C demande 330&nbsp;kJ.<br>Quelle masse de butane faut-il au minimum&nbsp;?</p>
<p class="fragment fade-up">$m = \dfrac{E}{PC} = \dfrac{\pu{330 kJ}}{\pu{46 kJ/g}} = \pu{7,2 g}$</p>

{{%note%}}
Rappeler que 1 MJ/kg = 1 kJ/g.
{{%/note%}}

---

<p class="ask">Comment mesurer l'énergie qui sort d'une flamme&nbsp;?</p>
<p class="fragment fade-up">En chauffant de l'<span class="corr">eau</span>&nbsp;: il faut 4,18&nbsp;J par gramme et par degré.</p>
<p class="formule fragment fade-up">$Q = m_\text{eau}\,c_\text{eau}\,\Delta T$</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`On calcule $PC$ à partir de l'énergie reçue par l'eau d'une simple canette. <span class="nb">Le résultat est…</span>`
    a1=`trop petit`
    a2=`trop grand`
    a3=`juste`
    a4=`imprévisible`
    img="/combustion/q-canette.svg" alt="Bougie sous une canette d’eau"
    bonne="1"
    expl=`Une grande partie de la chaleur passe à côté de la canette.` >}}

---

<div class="sw" data-w="canette"></div>

{{%note%}}
Lancer d'abord la canette nue, puis avec un écran, puis dans un calorimètre. Comparer les trois combustibles.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/combustion/fuite.svg" alt="Sur 27 kJ, 9 entrent dans l’eau et 18 chauffent l’air et la canette"></div>

---

<h3>Au laboratoire</h3>
<ul>
<li class="fragment fade-up">Peser l'eau et le combustible, relever la température.</li>
<li class="fragment fade-up">Allumer sous la canette, entourée d'un écran.</li>
<li class="fragment fade-up">Éteindre après 20 à 30&nbsp;°C de plus, agiter, relever la température maximale.</li>
<li class="fragment fade-up">Peser de nouveau&nbsp;: $PC = \dfrac{Q}{m}$.</li>
</ul>

{{%note%}}
Peser la bougie avec son support. Laisser refroidir avant la seconde pesée : l'air chaud la fausse.
{{%/note%}}

---

<p class="ask">Comment connaît-on l'énergie contenue dans un aliment&nbsp;?</p>
<div class="cb-duo">
<img class="cb-photo" src="/etiquettenoix.png" alt="Étiquette de cerneaux de noix : 2920 kJ pour 100 g">
<div>
<p class="fragment fade-up">En le <span class="corr">brûlant</span> dans un calorimètre.</p>
<p class="fragment fade-up">2920&nbsp;kJ pour 100&nbsp;g, soit <span class="nb">$\pu{29 MJ/kg}$&nbsp;:</span> autant que du charbon.</p>
<p class="fragment fade-up">Une calorie réchauffe 1&nbsp;g d'eau de 1&nbsp;°C.</p>
</div>
</div>

---

{{< youtube-slide id="gx1J3FyaT7Y" ratio="short" >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="rouge" hidden></i>
<img src="/combustion/p-liaison.svg" alt="Deux atomes d’oxygène liés">
<span class="num">4</span>
<h2>D'où vient cette énergie&nbsp;?</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Dans une combustion, à quel moment l'énergie <span class="nb">est-elle libérée&nbsp;?</span>`
    a1=`quand les liaisons du combustible se rompent`
    a2=`quand de nouvelles liaisons se forment`
    a3=`aux deux moments`
    a4=`quand on craque l'allumette`
    bonne="2"
    expl=`Rompre une liaison coûte toujours de l'énergie.` >}}

{{%note%}}
Conception très répandue : « l'énergie est stockée dans les liaisons, on la libère en les cassant ». Laisser débattre.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/combustion/aimants.svg" alt="Séparer deux aimants coûte de l’énergie, les laisser se rejoindre en libère"></div>

---

<h3>Énergie de liaison A–B</h3>
<p class="fragment fade-up">Énergie à fournir pour <span class="imp">rompre une mole</span> de liaisons <span class="nb">A–B</span> à l'état gazeux, chaque atome reprenant son électron.</p>
<p class="fragment fade-up">Former ces liaisons <span class="imp">libère</span> la même énergie.</p>

---

<div><img class="dessin" style="width:860px" src="/combustion/solidite.svg" alt="Énergies de liaison : C–C 346, C–O 351, C–H 412, O–H 464, O=O 502, C=O 795 kJ/mol"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`$E_{\ce{H-H}} = \pu{436 kJ/mol}$. Former deux moles de $\ce{H2}$ à partir <span class="nb">d'atomes H…</span>`
    a1=`coûte 436&nbsp;kJ`
    a2=`coûte 872&nbsp;kJ`
    a3=`libère 436&nbsp;kJ`
    a4=`libère 872&nbsp;kJ`
    bonne="4"
    expl=`Former libère, et il y a deux moles de liaisons.` >}}

---

<div class="sw" data-w="energie"></div>

{{%note%}}
Rompre d'abord toutes les liaisons, une par une, puis dérouler. Le bilan est la différence de hauteur entre produits et réactifs. Refaire avec l'éthanol.
{{%/note%}}

---

<h3>Le sens de l'échange</h3>
<div><img class="dessin" style="width:900px" src="/combustion/exoendo.svg" alt="Exothermique : le système cède de l’énergie. Endothermique : il en reçoit"></div>
<p class="fragment fade-up">Reçu par le système&nbsp;: <b>positif</b>. Cédé&nbsp;: <b>négatif</b>.</p>

---

<h3>Énergie molaire de réaction</h3>
<p class="fragment fade-up">Énergie échangée avec le milieu extérieur pour <span class="imp">une mole d'avancement</span>.</p>
<p class="fragment fade-up">Si toutes les espèces sont <b>gazeuses</b>&nbsp;:</p>
<p class="formule fragment fade-up">$E_\text{r} = \sum E_\text{rompues} - \sum E_\text{formées}$</p>
<p class="fragment fade-up">Combustion&nbsp;: $E_\text{r} < 0$, réaction <span class="corr">exothermique</span>.</p>

---

<p class="ask">$\ce{CH4 + 2 O2 -> CO2 + 2 H2O}$<br>Quelles liaisons sont rompues&nbsp;? formées&nbsp;?</p>
<p class="fragment fade-up">Rompues&nbsp;: 4 $\ce{C-H}$ et 2 $\ce{O=O}$</p>
<p class="fragment fade-up">$4 \times 412 + 2 \times 502 = \pu{2652 kJ/mol}$</p>
<p class="fragment fade-up">Formées&nbsp;: 2 $\ce{C=O}$ et 4 $\ce{O-H}$</p>
<p class="fragment fade-up">$2 \times 795 + 4 \times 464 = \pu{3446 kJ/mol}$</p>
<p class="formule fragment fade-up">$E_\text{r} = 2652 - 3446 = \pu{-794 kJ/mol}$</p>

---

<div><img class="dessin" style="width:880px" src="/combustion/bilan.svg" alt="Rompre coûte 2652 kJ, former libère 3446 kJ, bilan −794 kJ"></div>

---

<p class="ask">En déduire le pouvoir calorifique du méthane.<br>$M(\ce{CH4}) = \pu{16 g/mol}$</p>
<p class="fragment fade-up">16&nbsp;g libèrent 794&nbsp;kJ.</p>
<p class="formule fragment fade-up">$PC = \dfrac{794}{16} = \pu{50 kJ/g} = \pu{50 MJ/kg}$</p>
<p class="fragment fade-up">La valeur mesurée&nbsp;!</p>

---

<p class="ask">Énergie libérée par mole de $\ce{O2}$ consommé&nbsp;?</p>
<table class="sy-t">
<tr><th>Combustible</th><td>$|E_\text{r}|$ (kJ/mol)</td><td>$\ce{O2}$</td><td>par mole de $\ce{O2}$</td></tr>
<tr><th>méthane</th><td>794</td><td>2</td><td>397&nbsp;kJ</td></tr>
<tr><th>propane</th><td>1984</td><td>5</td><td>397&nbsp;kJ</td></tr>
<tr><th>éthanol</th><td>1237</td><td>3</td><td>412&nbsp;kJ</td></tr>
</table>
<p class="fragment fade-up">Presque toujours 400&nbsp;kJ&nbsp;: c'est la liaison $\ce{O=O}$, <span class="corr">peu solide</span>, qui fait la différence.</p>

{{%note%}}
Pour aller plus loin. Les laboratoires du feu mesurent la puissance d'un incendie à partir du dioxygène disparu des fumées.
{{%/note%}}

---

{{< youtube-slide id="5fzc3wgAKks" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/combustion/p-arbre.svg" alt="Un arbre et une flamme">
<span class="num">5</span>
<h2>Et après&nbsp;?</h2>
</div>

---

<p class="ask">Où utilise-t-on des combustions&nbsp;?</p>
<ul>
<li class="fragment fade-up">Chauffage, eau chaude, cuisson</li>
<li class="fragment fade-up">Moteurs de voitures, de bateaux, d'avions</li>
<li class="fragment fade-up">Centrales électriques à gaz ou à charbon</li>
<li class="fragment fade-up">Industrie&nbsp;: acier, ciment, verre</li>
</ul>
<p class="fragment fade-up">Environ les quatre cinquièmes de l'énergie utilisée dans le monde.</p>

---

<p class="ask">Quels risques&nbsp;?</p>
<ul>
<li class="fragment fade-up"><b>Incendie</b>, <b>explosion</b></li>
<li class="fragment fade-up"><b>Intoxication</b> au monoxyde de carbone</li>
<li class="fragment fade-up"><b>Pollution</b> de l'air&nbsp;: particules, oxydes d'azote</li>
<li class="fragment fade-up"><b>Réchauffement climatique</b>&nbsp;: rejet de $\ce{CO2}$</li>
</ul>

---

{{< qcm-ciel tag="À votre avis"
    q=`Un litre d'essence a une masse de 0,75&nbsp;kg. Sa combustion rejette environ… <span class="nb">de $\ce{CO2}$.</span>`
    a1=`0,2&nbsp;kg`
    a2=`0,75&nbsp;kg`
    a3=`2,3&nbsp;kg`
    a4=`10&nbsp;kg`
    bonne="3"
    expl=`Chaque atome de carbone (12) emporte deux atomes d'oxygène (32) venus de l'air.` >}}

{{%note%}}
Octane : n = 750/114 = 6,6 mol ; 8 CO2 par molécule ; 53 mol × 44 g/mol = 2,3 kg.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/combustion/co2.svg" alt="Dioxyde de carbone rejeté par mégajoule obtenu"></div>

{{%note%}}
Plus un combustible contient d'hydrogène, moins il rejette de CO2 à énergie égale.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Le bois rejette autant de $\ce{CO2}$ que le charbon. Pourquoi le dit-on <span class="nb">renouvelable&nbsp;?</span>`
    a1=`son $\ce{CO2}$ est différent`
    a2=`l'arbre avait pris ce carbone dans l'air`
    a3=`il brûle plus lentement`
    a4=`il coûte moins cher`
    bonne="2"
    expl=`À condition de replanter autant que l'on brûle.` >}}

---

<div><img class="dessin" style="width:940px" src="/combustion/cycle.svg" alt="Carbone fossile : du sous-sol vers l’air. Carbone végétal : pris dans l’air, il y retourne"></div>

---

<h3>Des pistes</h3>
<ul>
<li class="fragment fade-up"><b>Agrocarburants</b>&nbsp;: éthanol, huiles&nbsp;; bientôt paille, déchets, algues</li>
<li class="fragment fade-up"><b>Méthanisation</b> des déchets et des lisiers</li>
<li class="fragment fade-up"><b>Dihydrogène</b> produit par électrolyse</li>
<li class="fragment fade-up"><b>Carburants de synthèse</b>, captage du $\ce{CO2}$</li>
<li class="fragment fade-up">Et brûler <span class="imp">moins</span>&nbsp;: isoler, électrifier</li>
</ul>

{{%note%}}
Chaque piste a ses limites : terres agricoles, rendement, coût. Bon sujet d'exposé.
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
    q=`Dans une combustion, <span class="nb">le combustible…</span>`
    a1=`capte des électrons`
    a2=`cède des électrons`
    a3=`est un oxydant`
    a4=`est un catalyseur`
    bonne="2"
    expl=`C'est le réducteur.` >}}

---

{{< qcm-ciel
    q=`Combustion complète du butane $\ce{C4H10}$. Pour une molécule, <span class="nb">il se forme…</span>`
    a1=`4 $\ce{CO2}$ et 10 $\ce{H2O}$`
    a2=`4 $\ce{CO2}$ et 5 $\ce{H2O}$`
    a3=`5 $\ce{CO2}$ et 4 $\ce{H2O}$`
    a4=`8 $\ce{CO2}$ et 5 $\ce{H2O}$`
    bonne="2"
    expl=`Un $\ce{CO2}$ par atome C, un $\ce{H2O}$ pour deux atomes H.` >}}

---

{{< qcm-ciel
    q=`Combien de $\ce{O2}$ pour brûler complètement une molécule <span class="nb">de propane&nbsp;?</span>`
    a1=`3`
    a2=`4`
    a3=`5`
    a4=`10`
    img="/combustion/q-propane.svg" alt="Molécule de propane"
    bonne="3"
    expl=`$\ce{C3H8 + 5 O2 -> 3 CO2 + 4 H2O}$` >}}

---

{{< qcm-ciel
    q=`Le monoxyde de carbone se forme <span class="nb">quand…</span>`
    a1=`il y a trop d'air`
    a2=`l'air manque`
    a3=`la flamme est bleue`
    a4=`le combustible est humide`
    bonne="2"
    expl=`La combustion est alors incomplète.` >}}

---

{{< qcm-ciel
    q=`Une flamme brûle 2,0&nbsp;g d'éthanol ($PC = \pu{27 kJ/g}$). <span class="nb">Elle libère…</span>`
    a1=`13,5&nbsp;kJ`
    a2=`27&nbsp;kJ`
    a3=`54&nbsp;kJ`
    a4=`540&nbsp;kJ`
    bonne="3"
    expl=`$E = m \times PC$.` >}}

---

{{< qcm-ciel
    q=`100&nbsp;g d'eau passent de 20&nbsp;°C à 30&nbsp;°C. Énergie reçue <span class="nb">par l'eau&nbsp;?</span>`
    a1=`0,42&nbsp;kJ`
    a2=`4,2&nbsp;kJ`
    a3=`12,5&nbsp;kJ`
    a4=`42&nbsp;kJ`
    bonne="2"
    expl=`$100 \times 4{,}18 \times 10 = \pu{4,2E3 J}$.` >}}

---

{{< qcm-ciel
    q=`Rompre <span class="nb">une liaison…</span>`
    a1=`libère toujours de l'énergie`
    a2=`demande toujours de l'énergie`
    a3=`dépend de la liaison`
    a4=`ne change rien`
    bonne="2"
    expl=`Comme séparer deux aimants.` >}}

---

{{< qcm-ciel
    q=`Combien de liaisons $\ce{O-H}$ dans les produits de $\ce{C3H8 + 5 O2 -> 3 CO2 + 4 H2O}$<span class="nb">&nbsp;?</span>`
    a1=`4`
    a2=`6`
    a3=`8`
    a4=`12`
    bonne="3"
    expl=`Deux par molécule d'eau.` >}}

---

{{< qcm-ciel
    q=`Rompre coûte 4727&nbsp;kJ/mol, former libère 5964&nbsp;kJ/mol. <span class="nb">$E_\text{r}$ vaut…</span>`
    a1=`$+1237$ kJ/mol`
    a2=`$-1237$ kJ/mol`
    a3=`$+10691$ kJ/mol`
    a4=`$-10691$ kJ/mol`
    bonne="2"
    expl=`C'est la combustion de l'éthanol, exothermique.` >}}

---

{{< qcm-ciel
    q=`À énergie égale, quel combustible rejette <span class="nb">le moins de $\ce{CO2}$&nbsp;?</span>`
    a1=`le charbon`
    a2=`l'essence`
    a3=`le méthane`
    a4=`le bois`
    bonne="3"
    expl=`C'est le plus riche en hydrogène des quatre.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/combustion/">Retour au site</a>
