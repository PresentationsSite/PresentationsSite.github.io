+++
title = "De la structure à la polarité"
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
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo. Doublets liants en jaune, non liants en bleu, lacunes en rose.
  Dessins : static/lewis/ · Animations : static/js/premiere/lewis.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "lewis" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/lewis/hero.svg" alt="Une molécule d’eau, coudée, et une molécule de dioxyde de carbone, droite">
<h1>De la structure<br>à la polarité</h1>
<p class="sub">Deviner une forme en comptant des électrons</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/lewis/p-lewis.svg" alt="Schéma de Lewis du dioxyde de carbone">
<span class="num">1</span>
<h2>Le schéma de Lewis</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Deux noyaux d'hydrogène, positifs, se repoussent. Qu'est-ce qui les tient ensemble <span class="nb">dans $\ce{H2}$&nbsp;?</span>`
    a1=`la gravitation`
    a2=`les électrons placés entre eux`
    a3=`les deux noyaux finissent par s'attirer`
    a4=`rien&nbsp;: ils sont en contact`
    bonne="2"
    expl=`Les électrons, négatifs, attirent les deux noyaux à la fois.` >}}

{{%note%}}
Conception visée : la liaison comme un ressort ou un bâton entre deux boules. La gravitation est environ 10³⁶ fois trop faible.
{{%/note%}}

---

<p>Une liaison covalente&nbsp;: <span class="imp">un doublet d'électrons partagé</span>.</p>
<div class="fragment fade-up"><img class="dessin" style="width:880px" src="/lewis/doublet.svg" alt="Deux noyaux positifs attirés par le doublet placé entre eux"></div>
<p class="fragment fade-up">Chaque atome profite ainsi d'<b>un électron de plus</b>.</p>

---

<p>Combien de liaisons&nbsp;? Autant qu'il manque d'électrons<br>pour ressembler au <span class="imp">gaz noble</span> le plus proche.</p>
<div class="fragment fade-up"><img class="dessin" style="width:940px" src="/lewis/places.svg" alt="Hydrogène : 1 liaison ; carbone : 4 ; azote : 3 ; oxygène : 2 ; fluor : 1"></div>

{{%note%}}
Rappel de seconde. L'hydrogène vise l'hélium (2 électrons), les autres visent le néon (8 électrons). Faire retrouver le nombre d'électrons de valence à partir de la colonne.
{{%/note%}}

---

<h3>Le schéma de Lewis</h3>
<p>Il représente tous les <span class="imp">électrons de valence</span>, groupés par deux.<br>Un trait = un doublet = deux électrons.</p>
<ul>
<li class="fragment fade-up">Doublet <b style="color:#ffd84d">liant</b>&nbsp;: partagé entre deux atomes.</li>
<li class="fragment fade-up">Doublet <b style="color:#8fcdff">non liant</b>&nbsp;: sur un seul atome.</li>
</ul>

---

{{< qcm-ciel tag="À votre avis"
    q=`Le carbone a 4&nbsp;électrons de valence, l'oxygène 6. Combien de doublets faut-il placer pour <span class="nb">$\ce{CO2}$&nbsp;?</span>`
    a1=`4`
    a2=`8`
    a3=`10`
    a4=`16`
    bonne="2"
    expl=`$4 + 2 \times 6 = 16$&nbsp;électrons, soit 8&nbsp;doublets. Ni un de plus, ni un de moins.` >}}

{{%note%}}
Erreurs attendues : oublier le second oxygène (10 électrons) ; donner le nombre d'électrons au lieu du nombre de doublets (16).
{{%/note%}}

---

<p>8&nbsp;doublets à placer pour $\ce{CO2}$&nbsp;:</p>
<div><img class="dessin" style="width:1000px" src="/lewis/methode.svg" alt="Relier, compléter les bords, puis partager davantage"></div>
<p class="fragment fade-up">S'il manque des électrons à un atome,<br>un doublet non liant voisin devient une <span class="imp">liaison de plus</span>.</p>

---

<div class="sw" data-w="schema"></div>

{{%note%}}
Commencer par H2O, puis CO2. Pour CO2, essayer aussi une liaison triple et une simple : chaque atome a ses 8 électrons, mais des charges formelles apparaissent. Les ions et BH3 serviront dans la suite.
{{%/note%}}

---

<p class="ask">Établir les schémas de Lewis de<br>$\ce{H2}$, $\ce{O2}$, $\ce{N2}$, $\ce{HCl}$, $\ce{H2O}$, $\ce{CO2}$, $\ce{NH3}$, $\ce{CH4}$.</p>
<div class="fragment fade-up"><img class="dessin" style="width:880px" src="/lewis/molecules.svg" alt="Schémas de Lewis des huit molécules"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Le bore a 3&nbsp;électrons de valence. Combien d'électrons entourent B <span class="nb">dans $\ce{BH3}$&nbsp;?</span>`
    a1=`3`
    a2=`6`
    a3=`8`
    a4=`10`
    bonne="2"
    expl=`Trois liaisons, donc trois doublets. Il en manque un pour atteindre 8&nbsp;électrons.` >}}

---

<div><img class="dessin" style="width:960px" src="/lewis/lacune.svg" alt="Borane : trois doublets et une lacune"></div>
<p class="fragment fade-up">Une <b style="color:#ff95ca">lacune électronique</b> signale un doublet manquant.</p>
<p class="fragment fade-up">L'entité est alors très <span class="imp">réactive</span>&nbsp;: elle accepte volontiers<br>le doublet non liant d'une autre.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/lewis/p-ion.svg" alt="Schéma de Lewis de l’ion oxonium">
<span class="num">2</span>
<h2>Charges formelles et ions</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Dans l'ion $\ce{H3O+}$, quel atome porte <span class="nb">la charge&nbsp;?</span>`
    a1=`le dernier hydrogène arrivé`
    a2=`l'oxygène`
    a3=`les trois hydrogènes, un tiers chacun`
    a4=`aucun&nbsp;: c'est l'ion entier`
    img="/lewis/q-ion.svg" alt="Ion oxonium entre crochets, avec la charge à l’extérieur"
    bonne="2"
    expl=`Coupons chaque liaison en deux&nbsp;: l'oxygène garde 5&nbsp;électrons, alors qu'il en avait 6. Chaque hydrogène en garde 1, comme au départ.` >}}

{{%note%}}
Conception visée : H+ est arrivé avec sa charge, il l'a donc gardée. Les trois hydrogènes sont en fait indiscernables. La charge formelle est une comptabilité : la répartition réelle des charges dépend aussi des électronégativités.
{{%/note%}}

---

<p>On coupe chaque liaison en deux&nbsp;: <span class="imp">un électron chacun</span>.</p>
<div class="fragment fade-up"><img class="dessin" style="width:960px" src="/lewis/partage.svg" alt="Dans l’eau, l’oxygène garde 6 électrons ; dans l’ion oxonium 5 ; dans l’ion hydroxyde 7"></div>

---

<h3>Charge formelle</h3>
<p>Électrons de l'atome isolé − électrons après partage</p>
<div class="formule fragment fade-up">$q = n_\text{v} - (\textcolor{#8a6200}{n_\text{liants}} + 2 \times \textcolor{#17609F}{n_\text{non liants}})$</div>
<p class="petit fragment fade-up">$n_\text{v}$&nbsp;: nombre d'électrons de valence<br>$n_\text{liants}$, $n_\text{non liants}$&nbsp;: nombres de doublets autour de l'atome</p>
<p class="fragment fade-up">La somme des charges formelles est la <span class="imp">charge de l'entité</span>.</p>

{{%note%}}
Faire expliquer la formule : pourquoi un 2 devant les non liants et pas devant les liants ?
{{%/note%}}

---

<p class="ask">Établir les schémas de Lewis des ions<br>$\ce{H+}$, $\ce{Na+}$, $\ce{Cl-}$, $\ce{O^2-}$, $\ce{HO-}$, $\ce{H3O+}$, $\ce{NH4+}$.</p>
<div class="fragment fade-up"><img class="dessin" style="width:940px" src="/lewis/ions.svg" alt="Schémas de Lewis des sept ions"></div>

{{%note%}}
Exemple à détailler : ion ammonium, 5 + 4 − 1 = 8 électrons, soit 4 doublets, tous liants. Azote : 5 − 4 = +1. Pour Na+, la dernière couche est vide : quatre lacunes. L'ion est pourtant stable, contrairement à BH3 ou à H+ : la couche du dessous est complète, comme celle du néon.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`L'ion $\ce{H+}$ n'a plus aucun électron. Que lui arrive-t-il <span class="nb">dans l'eau&nbsp;?</span>`
    a1=`il reste seul`
    a2=`il capte un électron libre`
    a3=`il se fixe sur une molécule d'eau`
    a4=`il repousse les molécules d'eau`
    bonne="3"
    expl=`Il porte une lacune, et l'oxygène de l'eau porte des doublets non liants.` >}}

---

<div><img class="dessin" style="width:1000px" src="/lewis/proton.svg" alt="Un doublet de l’eau comble la lacune de l’ion hydrogène : il se forme un ion oxonium"></div>
<p class="fragment fade-up">Dans l'eau, on trouve donc des ions <span class="imp">oxonium</span> $\ce{H3O+}$.</p>

---

<div class="cote">
<div>
<p class="ask">Pyridine N-oxyde</p>
<p>Quels atomes portent une charge formelle&nbsp;?<br>Est-ce un ion&nbsp;?</p>
<p class="fragment fade-up">N&nbsp;: $5 - 4 = +1$<br>O&nbsp;: $6 - (1 + 2 \times 3) = -1$</p>
<p class="fragment fade-up"><span class="corr">Charge totale nulle&nbsp;: c'est une molécule</span></p>
</div>
<div class="r-stack"><img src="/lewis/noxyde.svg" alt="Schéma de Lewis de la pyridine N-oxyde" style="width:520px"><img class="fragment" src="/lewis/noxyde2.svg" alt="Charge +1 sur l’azote, −1 sur l’oxygène" style="width:520px"></div>
</div>

{{%note%}}
Une molécule neutre peut porter des charges formelles, à condition qu'elles se compensent.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/lewis/p-tetra.svg" alt="Molécule de méthane">
<span class="num">3</span>
<h2>La forme des molécules</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Voici le schéma de Lewis du méthane. Comment les hydrogènes sont-ils placés <span class="nb">en réalité&nbsp;?</span>`
    a1=`en croix, comme sur le schéma`
    a2=`aux sommets d'un tétraèdre`
    a3=`tous du même côté`
    a4=`ils changent sans cesse de place`
    img="/lewis/q-ch4.svg" alt="Schéma de Lewis du méthane, en croix"
    bonne="2"
    expl=`Les quatre doublets se repoussent, et rien ne les oblige à rester dans un plan.` >}}

{{%note%}}
Conception visée : le schéma de Lewis montre la forme. Il ne montre que les doublets.
{{%/note%}}

---

<p>Les doublets sont tous négatifs&nbsp;: ils se <span class="imp">repoussent</span>.</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/lewis/croix.svg" alt="À plat, 90° ; en tétraèdre, 109,5°"></div>

---

<div class="sw" data-w="nuages"></div>

{{%note%}}
« Bousculer » replace les doublets au hasard : la forme finale est toujours la même. Faire tourner la molécule à la souris. Pour NH3 et H2O, cacher les nuages : que voit-on si l'on ne regarde que les atomes ?
{{%/note%}}

---

<h3>Le principe</h3>
<p>Autour d'un atome, les groupes d'électrons<br>se placent <span class="imp">le plus loin possible</span> les uns des autres.</p>
<ul>
<li class="fragment fade-up">Un doublet <b style="color:#8fcdff">non liant</b> prend de la place comme les autres.</li>
<li class="fragment fade-up">Une liaison double ou triple compte pour <b>un seul</b> groupe.</li>
</ul>

---

{{< qcm-ciel tag="À votre avis"
    q=`L'oxygène de l'eau est entouré de deux liaisons et de deux doublets non liants. La molécule <span class="nb">est donc…</span>`
    a1=`droite`
    a2=`coudée`
    a3=`carrée`
    a4=`tétraédrique`
    img="/lewis/q-eau.svg" alt="Schéma de Lewis de l’eau"
    bonne="2"
    expl=`Les quatre doublets pointent vers les sommets d'un tétraèdre, mais deux de ces sommets sont inoccupés.` >}}

{{%note%}}
« Tétraédrique » est vrai des doublets, pas des atomes : la géométrie d'une molécule se décrit à partir des atomes.
{{%/note%}}

---

<div class="sw" data-w="formes">
<figure><p>CO<sub>2</sub></p><canvas width="420" height="380" role="img" aria-label="Molécule CO₂ en trois dimensions, linéaire ; faire glisser pour tourner"></canvas><figcaption><b>linéaire</b><span>2 groupes&ensp;180°</span></figcaption></figure>
<figure><p>CH<sub>2</sub>O</p><canvas width="420" height="380" role="img" aria-label="Molécule CH₂O en trois dimensions, triangulaire ; faire glisser pour tourner"></canvas><figcaption><b>triangulaire</b><span>3 groupes&ensp;≈&nbsp;120°</span></figcaption></figure>
<figure><p>CH<sub>4</sub></p><canvas width="420" height="380" role="img" aria-label="Molécule CH₄ en trois dimensions, tétraédrique ; faire glisser pour tourner"></canvas><figcaption><b>tétraédrique</b><span>4 doublets liants&ensp;109,5°</span></figcaption></figure>
<figure><p>NH<sub>3</sub></p><canvas width="420" height="380" role="img" aria-label="Molécule NH₃ en trois dimensions, pyramidale à base triangulaire ; faire glisser pour tourner"></canvas><figcaption><b>pyramidale à base triangulaire</b><span>3 liants, 1 non liant&ensp;≈&nbsp;107°</span></figcaption></figure>
<figure><p>H<sub>2</sub>O</p><canvas width="420" height="380" role="img" aria-label="Molécule H₂O en trois dimensions, coudée ; faire glisser pour tourner"></canvas><figcaption><b>coudée</b><span>2 liants, 2 non liants&ensp;≈&nbsp;104,5°</span></figcaption></figure>
</div>

{{%note%}}
Les doublets non liants, retenus par un seul noyau, s'étalent davantage : ils resserrent les liaisons, de 109,5° à 107° puis 104,5°.
{{%/note%}}

---

<h3>Prévoir une géométrie</h3>
<ul>
<li class="fragment fade-up">Établir le <b>schéma de Lewis</b>.</li>
<li class="fragment fade-up">Compter les <b>groupes d'électrons</b> autour de l'atome central.</li>
<li class="fragment fade-up">Les écarter&nbsp;: 2 sur une droite, 3 à 120° dans un plan, 4 en tétraèdre.</li>
<li class="fragment fade-up">Ne regarder que les <b>atomes</b>, et nommer la forme.</li>
</ul>
<p class="petit fragment fade-up"><a href="https://molview.org/?cid=2519">Voir des molécules en 3D sur MolView</a></p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/lewis/p-pol.svg" alt="Molécule d’eau et ses charges partielles">
<span class="num">4</span>
<h2>La polarité</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Dans la molécule $\ce{HCl}$, où se trouve le doublet <span class="nb">partagé&nbsp;?</span>`
    a1=`exactement au milieu`
    a2=`plutôt du côté de H`
    a3=`plutôt du côté de Cl`
    a4=`entièrement sur Cl`
    img="/lewis/q-hcl.svg" alt="Molécule de chlorure d’hydrogène"
    bonne="3"
    expl=`Le chlore attire davantage les électrons, mais il ne les arrache pas.` >}}

---

<p>L'<span class="imp">électronégativité</span> mesure la tendance d'un atome<br>à attirer à lui les électrons d'une liaison.</p>
<div class="fragment fade-up"><img class="dessin" style="width:820px" src="/lewis/tableau.svg" alt="Électronégativités des trois premières lignes du tableau périodique"></div>
<p class="petit fragment fade-up">Le <b>fluor</b> l'emporte sur tous, juste devant l'<b>oxygène</b>.</p>

{{%note%}}
Vers la droite, le noyau porte plus de protons. Vers le bas, le doublet est plus loin du noyau. Les gaz nobles, qui ne forment presque pas de liaisons, ne figurent pas dans ce tableau.
{{%/note%}}

---

<div class="sw" data-w="corde"></div>

{{%note%}}
Chaque point est une position possible d'un électron du doublet. Comparer H–H, H–Cl, H–O, H–F, puis C–H et Na–Cl. Les seuils 0,5 et 1,7 sont des repères : HF les dépasse et reste une molécule.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/lewis/partages.svg" alt="Partage équitable dans H₂, inégal dans HCl, plus de partage dans NaCl"></div>
<p class="fragment fade-up">Liaison <span class="imp">polarisée</span>&nbsp;: les électronégativités sont différentes.<br>Le plus électronégatif porte la charge partielle <b>δ−</b>, l'autre <b>δ+</b>.</p>
<p class="petit mut fragment fade-up">La liaison $\ce{C-H}$ (écart 0,35) est considérée comme apolaire.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Les deux liaisons $\ce{C=O}$ de $\ce{CO2}$ sont polarisées. Un champ électrique fait-il tourner <span class="nb">la molécule&nbsp;?</span>`
    a1=`oui, comme une aiguille de boussole`
    a2=`non, elle reste indifférente`
    a3=`oui, mais seulement un tour`
    a4=`seulement si elle est chargée`
    img="/lewis/q-co2.svg" alt="Dioxyde de carbone et ses charges partielles"
    bonne="2"
    expl=`Les deux oxygènes sont de part et d'autre du carbone&nbsp;: les effets se compensent exactement.` >}}

{{%note%}}
Conception visée : liaisons polarisées, donc molécule polaire. L'animation suivante permet de plier CO2 pour voir ce que la forme change.
{{%/note%}}

---

<div class="sw" data-w="plier"></div>

{{%note%}}
Commencer par l'eau, puis CO2 à 180°, puis plier CO2 : dès que la molécule est coudée, les deux centres se séparent. Ce sont les vraies formes qui comptent : bouton « Angle réel ».
{{%/note%}}

---

<p>Molécule <span class="imp">polaire</span>&nbsp;: le centre des charges <b>+</b> et celui des charges <b>−</b> sont <b>séparés</b>.</p>
<div><img class="dessin" style="width:900px" src="/lewis/centres.svg" alt="Eau et ammoniac polaires, dioxyde de carbone apolaire"></div>
<p class="fragment fade-up">Il faut des <b>liaisons polarisées</b>, et une <b>forme</b> qui ne les compense pas.</p>

---

<p class="ask">Ces deux molécules sont-elles polaires&nbsp;?</p>
<div><img class="dessin" style="width:700px" src="/lewis/chlore.svg" alt="Chloroforme et tétrachlorométhane"></div>
<p class="petit ">$\chi(\ce{H}) = 2{,}20 \quad \chi(\ce{C}) = 2{,}55 \quad \chi(\ce{Cl}) = 3{,}16$</p>
<p class="fragment fade-up"><span class="corr">$\ce{CHCl3}$ est polaire, $\ce{CCl4}$ est apolaire</span></p>

{{%note%}}
Les liaisons C–Cl sont polarisées (écart 0,61), les liaisons C–H presque pas. Dans CCl4, le centre des quatre chlores est sur le carbone.
{{%/note%}}

---

<p class="ask">Pourquoi l'eau chauffe-t-elle plus vite que l'huile&nbsp;?</p>
<div><img class="dessin" style="width:560px" src="/lewis/ondes.svg" alt="Au four à micro-ondes, l’eau devient brûlante, l’huile reste tiède"></div>
<p class="fragment fade-up">Le champ électrique, qui change de sens sans cesse,<br>fait pivoter les molécules d'<b>eau</b>, <span class="imp">polaires</span>.<br>Elles bousculent leurs voisines.</p>
<p class="fragment fade-up">Les molécules d'huile sont presque apolaires&nbsp;: le champ a peu de prise.</p>

{{%note%}}
2,45 GHz : le champ change de sens environ 5 milliards de fois par seconde. L'huile n'est pas tout à fait apolaire, et elle est chauffée aussi par le récipient.
{{%/note%}}

---

<div class="cote">
<div>
<h3>Moment dipolaire</h3>
<p>Un vecteur $\vec{p}$ qui va du centre des charges <b>−</b> vers celui des charges <b>+</b>.</p>
<p class="fragment fade-up">Celui de la molécule est la <b>somme</b> de ceux des liaisons.</p>
<p class="fragment fade-up">Dans $\ce{CO2}$, les deux flèches s'annulent.</p>
</div>
<img src="/lewis/p-moment.svg" alt="Moment dipolaire de l’eau, de l’oxygène vers les hydrogènes" style="width:400px">
</div>

{{%note%}}
Hors programme en tant que tel, mais présent dans beaucoup de documents. Sens de la flèche : du − vers le +.
{{%/note%}}

---

{{< youtube-slide id="_xfd8fXE4dE" ratio="16x9" >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Une règle frottée dévie un filet d'eau, mais pas un filet d'hexane. <span class="nb">Pourquoi&nbsp;?</span>`
    a1=`les molécules d'eau, polaires, se tournent vers la règle, qui les attire`
    a2=`l'eau contient des ions&nbsp;: le jet se charge`
    a3=`l'eau est plus légère que l'hexane`
    a4=`la règle aimante l'eau`
    bonne="2"
    expl=`La première réponse, donnée par de nombreux manuels, est un <b>mythe</b>.` >}}

{{%note%}}
Laisser défendre la réponse 1, la plus tentante après l'étude de la polarité. Les diapos suivantes la réfutent.
{{%/note%}}

---

<h3>Le mythe du filet d'eau</h3>
<p>Dans un champ uniforme, les deux forces sont <b>opposées</b>&nbsp;:</p>
<div><img class="dessin" style="width:760px" src="/lewis/forces.svg" alt="Les forces exercées sur le côté positif et sur le côté négatif d’une molécule d’eau sont opposées"></div>
<p class="fragment fade-up">la molécule <span class="imp">pivote</span>, mais n'avance pas.</p>

{{%note%}}
Près de la règle, le champ n'est pas tout à fait uniforme, mais il varie à peine à l'échelle d'une molécule : la force résultante est imperceptible.
{{%/note%}}

---

<p class="ask">Deux expériences pour trancher</p>
<div><img class="dessin" style="width:900px" src="/lewis/essais.svg" alt="Champ uniforme : le jet est dévié ; robinet protégé : il ne l’est plus"></div>
<p class="fragment fade-up">Tout se joue <span class="imp">à la sortie du robinet</span>.</p>

{{%note%}}
Ziaei-Moayyed, Goodman et Williams, J. Chem. Educ., 2000, 77, 1520. Dans un champ uniforme, un dipôle ne subit aucune force résultante : le jet est donc chargé. Avec la sortie de la burette protégée par un tube métallique, aucune déviation n'est décelable, même dans un champ très inhomogène.
{{%/note%}}

---

<div><img class="dessin" style="width:840px" src="/lewis/jet.svg" alt="La règle négative repousse les ions négatifs vers le robinet ; le jet emporte un excès d’ions positifs"></div>
<p class="fragment fade-up">La règle trie les <span class="imp">ions</span> de l'eau&nbsp;: le jet part <b>chargé</b>, et il est attiré.</p>
<p class="petit mut fragment fade-up">L'hexane, apolaire, dissout très mal les ions&nbsp;: rien à trier.</p>

{{%note%}}
La polarité joue donc un rôle, mais indirect : c'est elle qui permet à l'eau de contenir des ions. Même principe que la machine de Kelvin à gouttes d'eau (1867).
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
    q=`Dans un schéma de Lewis, un trait représente…`
    a1=`un électron`
    a2=`deux électrons`
    a3=`un proton et un électron`
    a4=`une paire d'atomes`
    bonne="2"
    expl=`Liant ou non liant, un doublet contient deux électrons.` >}}

---

{{< qcm-ciel
    q=`Combien de doublets compte le schéma de Lewis <span class="nb">de $\ce{NH3}$&nbsp;?</span>`
    a1=`3`
    a2=`4`
    a3=`5`
    a4=`8`
    bonne="2"
    expl=`$5 + 3 \times 1 = 8$&nbsp;électrons, soit 4&nbsp;doublets&nbsp;: 3&nbsp;liants et 1&nbsp;non liant.` >}}

---

{{< qcm-ciel
    q=`Dans $\ce{N2}$, les deux azotes sont reliés par une liaison…`
    a1=`simple`
    a2=`double`
    a3=`triple`
    a4=`quadruple`
    bonne="3"
    expl=`Chaque azote a 5&nbsp;électrons de valence&nbsp;: il lui en manque 3.` >}}

---

{{< qcm-ciel
    q=`Un atome de carbone porte 3&nbsp;doublets liants et 1&nbsp;doublet non liant. Sa charge formelle <span class="nb">vaut…</span>`
    a1=`−1`
    a2=`0`
    a3=`+1`
    a4=`−2`
    bonne="1"
    expl=`Après partage, il a $3 + 2 = 5$&nbsp;électrons au lieu de 4.` >}}

---

{{< qcm-ciel
    q=`Une lacune électronique signale…`
    a1=`une charge positive`
    a2=`un doublet manquant`
    a3=`un atome manquant`
    a4=`un doublet non liant`
    bonne="2"
    expl=`L'ion $\ce{H+}$ porte une lacune et une charge&nbsp;; $\ce{BH3}$ porte une lacune, sans charge.` >}}

---

{{< qcm-ciel
    q=`Quelle est la géométrie de l'ammoniac $\ce{NH3}$&nbsp;?`
    a1=`triangulaire`
    a2=`tétraédrique`
    a3=`pyramidale à base triangulaire`
    a4=`coudée`
    bonne="3"
    expl=`Quatre doublets, dont un non liant&nbsp;: les trois hydrogènes forment la base, l'azote le sommet.` >}}

---

{{< qcm-ciel
    q=`Laquelle de ces liaisons est <b>la plus</b> polarisée&nbsp;?`
    a1=`$\ce{C-H}$`
    a2=`$\ce{N-H}$`
    a3=`$\ce{O-H}$`
    a4=`$\ce{H-H}$`
    bonne="3"
    expl=`L'électronégativité augmente du carbone à l'azote, puis à l'oxygène.` >}}

---

{{< qcm-ciel
    q=`Le borane $\ce{BH3}$ est triangulaire. L'ammoniac $\ce{NH3}$, lui, est pyramidal, à cause…`
    a1=`de la taille de l'azote`
    a2=`du doublet non liant de l'azote`
    a3=`de la charge de l'azote`
    a4=`des trois hydrogènes, plus gros`
    bonne="2"
    expl=`Il repousse les trois liaisons. Le bore, lui, n'a que trois doublets.` >}}

---

{{< qcm-ciel
    q=`Une molécule dont les liaisons sont polarisées est-elle polaire&nbsp;?`
    a1=`oui, toujours`
    a2=`non, jamais`
    a3=`cela dépend de sa forme`
    a4=`cela dépend de sa masse`
    bonne="3"
    expl=`$\ce{H2O}$ l'est, $\ce{CO2}$ ne l'est pas.` >}}

---

{{< qcm-ciel
    q=`Laquelle de ces molécules est <b>polaire</b>&nbsp;?`
    a1=`$\ce{O2}$`
    a2=`$\ce{CH4}$`
    a3=`$\ce{CCl4}$`
    a4=`$\ce{CH3Cl}$`
    bonne="4"
    expl=`Une seule liaison nettement polarisée, $\ce{C-Cl}$&nbsp;: rien ne la compense.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/lewis/">Retour au site</a>
