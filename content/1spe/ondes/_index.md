+++
title = "Ondes mécaniques"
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
  Dessins : static/ondes/ · Animations : static/js/premiere/ondes.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "ondes" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/ondes/hero.svg" alt="Des vagues portent un voilier et une bouée">
<h1>Ondes mécaniques</h1>
<p class="sub">Quand le mouvement voyage et que la matière reste</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/ondes/p-onde.svg" alt="Une secousse sur une corde">
<span class="num">1</span>
<h2>Onde mécanique progressive</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une vague passe sous un bouchon qui flotte. <span class="nb">Une fois la vague partie, le bouchon…</span>`
    a1=`est parti avec elle`
    a2=`a un peu avancé`
    a3=`est à peu près à sa place`
    a4=`a reculé`
    bonne="3"
    expl=`Ce n'est pas l'eau qui voyage.` >}}

---

<div><img class="dessin" style="width:960px" src="/ondes/bouchon.svg" alt="Un bouchon à quatre instants successifs"></div>
<p class="fragment fade-up">La vague avance, le bouchon <span class="imp">monte et descend sur place</span>.</p>

{{%note%}}
En pleine mer, il décrit de petits cercles.
{{%/note%}}

---

<video class="ch-photo" data-src="/ondemilitaire.mp4" data-autoplay loop muted playsinline style="width:900px" aria-label="Une rangée de personnes en uniforme s’affaissent puis se relèvent l’une après l’autre"></video>

---

<div><img class="dessin" style="width:980px" src="/ondes/ola.svg" alt="Une ola à deux instants"></div>
<p class="fragment fade-up">Chacun fait comme son voisin, <span class="imp">un peu plus tard</span>.</p>

{{%note%}}
Une ola avance à 12 m/s environ, soit une vingtaine de sièges par seconde (Farkas et al., Nature, 2002).
{{%/note%}}

---

<p class="ask">Et dans la matière, qui donne la consigne&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/ondes/zoom.svg" alt="Trois boules reliées par des ressorts"></div>
<p class="fragment fade-up">Une <span class="corr">liaison</span> qui transmet, une <span class="corr">inertie</span> qui retarde.</p>

{{%note%}}
La boule rouge est tirée par sa voisine de gauche, déjà partie. Elle a une masse : elle ne répond pas instantanément.
{{%/note%}}

---

<div class="sw" data-w="chaine"></div>

{{%note%}}
Faire prévoir où sera la boule rouge après le passage de l'onde. Puis passer en longitudinal.
{{%/note%}}

---

<h3>Onde mécanique progressive</h3>
<p>Propagation d'une <span class="imp">perturbation</span> dans un <span class="imp">milieu matériel</span>.</p>
<ul>
<li class="fragment fade-up">transport d'<span class="corr">énergie</span> (et d'information)&nbsp;: <span class="corr">oui</span></li>
<li class="fragment fade-up">transport de <span class="corr">matière</span>&nbsp;: <span class="corr">non</span></li>
</ul>

---

<h3>Quelle grandeur varie&nbsp;?</h3>
<div><img class="dessin" style="width:960px" src="/ondes/familles.svg" alt="Corde, eau, air, sol"></div>

---

<div><img class="dessin" style="width:980px" src="/ondes/deux-sens.svg" alt="Onde transversale et onde longitudinale"></div>

{{%note%}}
Vocabulaire utile pour l'activité sur les séismes. Un liquide ne transmet pas les ondes S.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Une cloche sonne sous une cloche à vide. <span class="nb">Quand on retire l'air, le son…</span>`
    a1=`devient plus grave`
    a2=`devient plus aigu`
    a3=`s'éteint peu à peu`
    a4=`va plus vite`
    bonne="3"
    expl=`Sans milieu matériel, plus rien à pousser. La lumière, elle, passe&nbsp;: ce n'est pas une onde mécanique.` >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/ondes/p-cel.svg" alt="Deux points d’une corde et la distance qui les sépare">
<span class="num">2</span>
<h2>Célérité et retard</h2>
</div>

---

<p class="ask">Le tonnerre suit l'éclair de 6 secondes.<br>À quelle distance est l'orage&nbsp;?</p>
<div><img class="dessin" style="width:900px" src="/ondes/orage.svg" alt="Trois secondes par kilomètre"></div>
<p class="fragment fade-up">Environ <span class="corr">2 kilomètres</span>&nbsp;: trois secondes par kilomètre.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`A et B sont deux points d'une corde. <span class="nb">Quel est le retard de B sur A&nbsp;?</span>`
    a1=`1&nbsp;s`
    a2=`2&nbsp;s`
    a3=`3&nbsp;s`
    a4=`4&nbsp;s`
    img="/ondes/q-retard.svg" alt="Enregistrements des mouvements de A et de B"
    bonne="2"
    expl=`$t_B - t_A = 3 - 1$` >}}

---

<h3>Retard</h3>
<p>L'onde atteint A à l'instant $t_A$, puis B à l'instant $t_B$.</p>
<p class="formule fragment fade-up">$\Delta t = t_B - t_A$</p>
<p class="fragment fade-up">B refait le mouvement de A, <span class="imp">avec le retard $\Delta t$</span>.</p>

---

<h3>Célérité</h3>
<p class="formule fragment fade-up">$c = \dfrac{d}{\Delta t}$</p>
<p class="fragment fade-up">$c$ en <span class="corr">$\pu{m*s-1}$</span> &emsp; $d = AB$ en <span class="corr">$\pu{m}$</span> &emsp; $\Delta t$ en <span class="corr">$\pu{s}$</span></p>

{{%note%}}
Célérité plutôt que vitesse : aucun objet ne se déplace.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Pour que la secousse arrive plus tôt <span class="nb">au bout de la corde, il faut…</span>`
    a1=`secouer plus fort`
    a2=`secouer plus brièvement`
    a3=`tendre davantage la corde`
    a4=`prendre une corde plus lourde`
    bonne="3"
    expl=`La célérité dépend du milieu.` >}}

---

<div class="sw" data-w="retard"></div>

{{%note%}}
Comparer d'abord petite et grande secousse, puis changer la tension.
{{%/note%}}

---

<div><img class="dessin" style="width:960px" src="/ondes/celerites.svg" alt="Quelques célérités"></div>
<p class="fragment fade-up">Milieu plus <span class="imp">raide</span>&nbsp;: plus rapide. Plus <span class="imp">lourd</span>&nbsp;: plus lent.</p>

{{%note%}}
Chaque graduation multiplie par dix. L'eau est 800 fois plus dense que l'air, mais 15 000 fois plus difficile à comprimer : le son y va 4 fois plus vite.
{{%/note%}}

---

<p class="ask">Le sonar reçoit l'écho après $\pu{0,20 s}$.<br>Quelle est la profondeur&nbsp;?</p>
<div><img class="dessin" style="width:700px" src="/ondes/sonar.svg" alt="Aller et retour du son"></div>
<p class="fragment fade-up">Aller et retour&nbsp;: $2\,h = c \times \Delta t$</p>
<p class="formule moy fragment fade-up">$h = \dfrac{1500 \times 0{,}20}{2} = \pu{1,5E2 m}$</p>

---

<p class="ask">Une station reçoit les ondes P, puis les ondes S.<br>Que lui apprend l'écart entre les deux&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:920px" src="/ondes/coureurs.svg" alt="L’écart grandit avec la distance"></div>
<p class="fragment fade-up">La <span class="corr">distance</span> du séisme.</p>

---

<p class="formule moy fragment fade-up">$\Delta t_S - \Delta t_P = \dfrac{d}{c_S} - \dfrac{d}{c_P} = d \times \left(\dfrac{1}{c_S} - \dfrac{1}{c_P}\right)$</p>
<p class="fragment fade-up">Écart de $\pu{60 s}$, $c_P = \pu{8,0 km*s-1}$, $c_S = \pu{4,5 km*s-1}$&nbsp;:</p>
<p class="fragment fade-up">$d = \dfrac{60}{\frac{1}{4{,}5} - \frac{1}{8{,}0}} =$ <span class="corr">$\pu{6,2E2 km}$</span></p>

---

<div class="sw" data-w="epicentre"></div>

{{%note%}}
Le premier séisme est celui du 22 février 2019 en Équateur, étudié dans l'activité. Les suivants sont tirés au hasard. Ondes P à 8,7 km/s, ondes S à 4,7 km/s.
{{%/note%}}

---

<p class="ask">Mesurer la célérité du son<br>avec deux téléphones&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/ondes/phones.svg" alt="Deux chronomètres sonores"></div>
<p class="fragment fade-up">$t_1 - t_2 = \dfrac{2\,d}{c}$</p>

{{%note%}}
Application phyphox, chronomètre sonore. Pour 5,00 m, l'écart est d'environ 29 ms. Aucune synchronisation nécessaire.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/ondes/p-per.svg" alt="Une onde périodique et sa longueur d’onde">
<span class="num">3</span>
<h2>Onde périodique</h2>
</div>

---

<h3>Période</h3>
<p>La source répète son mouvement&nbsp;: chaque point le répète aussi.</p>
<p class="fragment fade-up">$T$&nbsp;: plus petite <span class="corr">durée</span> entre deux répétitions à l'identique.</p>
<p class="formule fragment fade-up">$f = \dfrac{1}{T}$</p>
<p class="fragment fade-up">$T$ en <span class="corr">$\pu{s}$</span> &emsp; $f$ en <span class="corr">$\pu{Hz}$</span></p>

---

<h3>Longueur d'onde</h3>
<p>Sur une photographie, le motif se répète aussi.</p>
<p class="fragment fade-up">$\lambda$&nbsp;: plus petite <span class="corr">distance</span> entre deux répétitions à l'identique.</p>
<p class="fragment fade-up">$\lambda$ en <span class="corr">$\pu{m}$</span></p>

---

<div><img class="dessin" style="width:900px" src="/ondes/photofilm.svg" alt="Photographie et film"></div>

{{%note%}}
Lire l'axe horizontal avant de mesurer : mètres ou secondes.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Que vaut la longueur d'onde&nbsp;? `
    a1=`2&nbsp;m`
    a2=`4&nbsp;m`
    a3=`8&nbsp;m`
    a4=`12&nbsp;m`
    img="/ondes/q-lambda.svg" alt="Photographie d’une corde, abscisses graduées tous les deux mètres"
    bonne="2"
    expl=`Trois motifs occupent 12&nbsp;m.` >}}

---

<p class="ask">Pendant une période de la source,<br>de combien avance l'onde&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:760px" src="/ondes/avance.svg" alt="Cinq photographies tous les quarts de période"></div>
<p class="fragment fade-up">D'une <span class="corr">longueur d'onde</span>.</p>

---

<h3>La double périodicité</h3>
<p class="formule fragment fade-up">$c = \dfrac{\lambda}{T}$</p>
<p class="formule moy fragment fade-up">$\lambda = c \times T = \dfrac{c}{f}$</p>

{{%note%}}
Une onde est un phénomène dans l'espace et dans le temps. Ce n'est pas pour rien que l'espace-temps d'Einstein prend racine dans les ondes électromagnétiques de Maxwell.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On double la fréquence d'un son, <span class="nb">sans changer de milieu. La longueur d'onde…</span>`
    a1=`double`
    a2=`ne change pas`
    a3=`est divisée par deux`
    a4=`est divisée par quatre`
    bonne="3"
    expl=`$\lambda = \dfrac{c}{f}$ et, pour le son, $c$ ne dépend que du milieu.` >}}

---

<div class="sw" data-w="double"></div>

{{%note%}}
Doubler la fréquence, puis tendre la corde. λ/T ne change qu'avec la corde.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Dans l'air, un son aigu va… `
    a1=`plus vite qu'un son grave`
    a2=`aussi vite qu'un son grave`
    a3=`moins vite qu'un son grave`
    a4=`cela dépend du volume`
    bonne="2"
    expl=`Sinon, un orchestre entendu de loin serait une cacophonie.` >}}

---

<div class="sw" data-w="son"></div>

{{%note%}}
La molécule rouge oscille sur place. Les zones serrées avancent.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Un son passe de l'air dans l'eau. <span class="nb">Ce qui ne change pas, c'est…</span>`
    a1=`sa célérité`
    a2=`sa longueur d'onde`
    a3=`sa fréquence`
    a4=`rien`
    bonne="3"
    expl=`Aucune crête ne se perd à la frontière.` >}}

---

<div><img class="dessin" style="width:980px" src="/ondes/milieux.svg" alt="Même fréquence, longueur d’onde plus grande"></div>
<p class="fragment fade-up">Pour un son, <span class="nb">la source impose <span class="corr">$f$</span>,</span><br><span class="nb">le milieu impose <span class="corr">$c$</span>, et $\lambda$ suit.</span></p>

{{%note%}}
Vrai aussi le long d'une corde. À la surface de l'eau, la célérité dépend en plus de la longueur d'onde : les longues houles vont plus vite.
{{%/note%}}

---

<p class="ask">Longueur d'onde, période, célérité&nbsp;?</p>
<div><img class="dessin" style="width:940px" src="/ondes/lecture.svg" alt="Une onde en fonction de x, puis de t"></div>
<p class="fragment fade-up">$\lambda = \dfrac{4{,}0}{2} = \pu{2,0 m}$ &emsp; $T = \dfrac{1{,}0}{2} = \pu{0,50 s}$</p>
<p class="fragment fade-up">$c = \dfrac{2{,}0}{0{,}50} =$ <span class="corr">$\pu{4,0 m*s-1}$</span></p>

---

{{< qcm-ciel tag="À votre avis"
    q=`L'onde avance vers la droite. <span class="nb">À cet instant, le point M…</span>`
    a1=`monte`
    a2=`descend`
    a3=`avance`
    a4=`est immobile`
    img="/ondes/q-point.svg" alt="Le point M est juste à droite d’une crête"
    bonne="1"
    expl=`La crête arrive sur lui.` >}}

---

<div><img class="dessin" style="width:960px" src="/ondes/vers-ou.svg" alt="La même onde un instant plus tard"></div>
<p class="fragment fade-up">On décale un peu la courbe dans le sens de la propagation&nbsp;:<br>on voit où va chaque point.</p>

---

<h3>Onde sinusoïdale</h3>
<p>L'évolution dans le temps et la photographie<br>sont décrites par une fonction <span class="imp">sinus ou cosinus</span>.</p>
<p class="fragment fade-up">$y(t) = A\cos\!\left(2\pi\,\dfrac{t}{T} + \varphi\right)$</p>
<p class="fragment fade-up">Cas particulier d'onde périodique, de période <span class="corr">$T$</span>.</p>

{{%note%}}
Forme mathématique non exigible : ces fonctions du temps sont étudiées en terminale. En fonction de x, t/T devient x/λ.
{{%/note%}}

---

<h3>Points en phase</h3>
<div><img class="dessin" style="width:900px" src="/ondes/phase.svg" alt="Points séparés d’une longueur d’onde"></div>
<p class="fragment fade-up">Séparés d'un <span class="corr">nombre entier de longueurs d'onde</span>,<br>deux points vibrent <span class="imp">en phase</span>.</p>

---

<h3>Mesurer une longueur d'onde</h3>
<div><img class="dessin" style="width:900px" src="/ondes/montage.svg" alt="Émetteur, deux récepteurs, oscilloscope"></div>

{{%note%}}
Deuxième partie du TP.
{{%/note%}}

---

<div class="sw" data-w="phase"></div>

{{%note%}}
Repérer le premier retour en phase, puis compter les suivants. Pourquoi mesurer dix longueurs d'onde plutôt qu'une ?
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<h2>Pour les curieux</h2>
</div>

---

<div><img class="dessin" style="width:900px" src="/ondes/tsunami.svg" alt="La vague ralentit et grossit"></div>
<p class="fragment fade-up">Au large&nbsp;: 700&nbsp;km/h, 200&nbsp;km de longueur d'onde, à peine visible.<br>Près du bord, l'avant ralentit et l'arrière <span class="imp">le rattrape</span>.</p>

{{%note%}}
c = √(gH) quand la longueur d'onde est bien plus grande que la profondeur. La période (17 min) ne change pas.
{{%/note%}}

---

{{< youtube-slide id="DovunOxlY1k" ratio="4x3" >}}

{{%note%}}
AT&amp;T Archives, John Shive, Similarities of Wave Behavior (1959), en anglais. La machine à ondes, puis les changements de milieu.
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
    q=`Une onde mécanique progressive transporte… <span class="nb"></span>`
    a1=`de la matière`
    a2=`de l'énergie`
    a3=`les deux`
    a4=`rien`
    bonne="2"
    expl=`Chaque point revient à sa place.` >}}

---

{{< qcm-ciel
    q=`Une onde parcourt 12&nbsp;m en 3&nbsp;s. <span class="nb">Sa célérité vaut…</span>`
    a1=`0,25&nbsp;m/s`
    a2=`4&nbsp;m/s`
    a3=`15&nbsp;m/s`
    a4=`36&nbsp;m/s`
    bonne="2"
    expl=`$c = \dfrac{12}{3}$` >}}

---

{{< qcm-ciel
    q=`Un cri revient en écho après 2&nbsp;s. <span class="nb">La falaise est à environ…</span>`
    a1=`170&nbsp;m`
    a2=`340&nbsp;m`
    a3=`680&nbsp;m`
    a4=`1&nbsp;km`
    bonne="2"
    expl=`Le son a parcouru 680&nbsp;m, aller et retour.` >}}

---

{{< qcm-ciel
    q=`Plus l'écart entre ondes P et S est grand, <span class="nb">plus le séisme est…</span>`
    a1=`violent`
    a2=`profond`
    a3=`loin`
    a4=`ancien`
    bonne="3"
    expl=`L'écart est proportionnel à la distance.` >}}

---

{{< qcm-ciel
    q=`La célérité d'une onde dépend… <span class="nb"></span>`
    a1=`de son amplitude`
    a2=`de sa source`
    a3=`du milieu`
    a4=`du récepteur`
    bonne="3"
    expl=`Raideur et inertie du milieu.` >}}

---

{{< qcm-ciel
    q=`Une période se mesure… <span class="nb"></span>`
    a1=`en mètres`
    a2=`en secondes`
    a3=`en hertz`
    a4=`en m/s`
    bonne="2"
    expl=`C'est une durée.` >}}

---

{{< qcm-ciel
    q=`Une bouée oscille 5 fois en 20&nbsp;s. <span class="nb">La période vaut…</span>`
    a1=`0,25&nbsp;s`
    a2=`4&nbsp;s`
    a3=`20&nbsp;s`
    a4=`100&nbsp;s`
    bonne="2"
    expl=`$T = \dfrac{20}{5}$` >}}

---

{{< qcm-ciel
    q=`$\lambda = \pu{6 m}$ et $T = \pu{2 s}$. <span class="nb">La célérité vaut…</span>`
    a1=`3&nbsp;m/s`
    a2=`8&nbsp;m/s`
    a3=`12&nbsp;m/s`
    a4=`0,33&nbsp;m/s`
    bonne="1"
    expl=`$c = \dfrac{\lambda}{T}$` >}}

---

{{< qcm-ciel
    q=`Un son de 170&nbsp;Hz dans l'air <span class="nb">a une longueur d'onde de…</span>`
    a1=`0,5&nbsp;m`
    a2=`1&nbsp;m`
    a3=`2&nbsp;m`
    a4=`510&nbsp;m`
    bonne="3"
    expl=`$\lambda = \dfrac{340}{170}$` >}}

---

{{< qcm-ciel
    q=`Deux points séparés de $3\lambda$ vibrent… <span class="nb"></span>`
    a1=`en phase`
    a2=`en sens contraires`
    a3=`à des fréquences différentes`
    a4=`avec trois fois plus d'énergie`
    bonne="1"
    expl=`3 est un nombre entier.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/ondes/">Retour au site</a>
