+++
title = "Calculette"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Moyenne et écart-type expérimental à la calculatrice (TI, NumWorks, Casio) ; liée depuis les pages Incertitudes de 1re et de terminale
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/calculette/ · Animation : static/js/premiere/calculette.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "calculette" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/calculette/hero.svg" alt="Une calculatrice ; à côté, des mesures empilées autour de leur moyenne">
<h1>Calculette</h1>
<p class="sub">Moyenne et écart-type expérimental</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/calculette/p-serie.svg" alt="Des mesures dispersées autour de leur moyenne">
<span class="num">1</span>
<h2>Une série, deux nombres</h2>
</div>

---

<p class="ask">On prélève $\pu{100 mL}$ d'eau à l'éprouvette, <span class="nb">puis on pèse. On recommence.</span></p>
<div><img class="dessin" style="width:900px" src="/calculette/serie.svg" alt="Quatre masses sur un axe : 98,6 ; 99,8 ; 100,2 et 101,3 g"></div>
<p class="fragment fade-up">Quelle valeur annoncer&nbsp;? Avec quelle confiance&nbsp;?</p>

{{%note%}}
Quatre mesures : 100,2 ; 99,8 ; 98,6 ; 101,3 g. Elles servent d'exemple dans toute la présentation : les faire noter.
{{%/note%}}

---

<h3>La moyenne</h3>
<div><img class="dessin" style="width:900px" src="/calculette/balance.svg" alt="La moyenne est le point d’équilibre des mesures"></div>
<p class="fragment fade-up">Le <span class="corr">point d'équilibre</span> des mesures.</p>

{{%note%}}
Quatre billes de même masse sur une règle : la règle tient en équilibre sur la moyenne.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Deux séries ont la même moyenne. <span class="nb">Laquelle inspire le plus confiance&nbsp;?</span>`
    a1=`la série A`
    a2=`la série B`
    a3=`les deux autant`
    a4=`aucune`
    img="/calculette/deux.svg" alt="Série A resserrée, série B étalée, même moyenne"
    bonne="1"
    expl=`Ses mesures sont moins dispersées.` >}}

---

<h3>L'écart-type expérimental</h3>
<div><img class="dessin" style="width:820px" src="/calculette/ecarts.svg" alt="Écarts de chaque mesure à la moyenne"></div>
<p class="fragment fade-up">Un écart <span class="corr">typique</span> à la moyenne, noté $s$.</p>

{{%note%}}
La somme des écarts est nulle : c'est la définition du point d'équilibre. On ne peut donc pas prendre leur moyenne ; on passe par les carrés. La bande verte s'étend de x̄ − s à x̄ + s.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On n'a fait qu'une seule mesure. <span class="nb">Que vaut $s$&nbsp;?</span>`
    a1=`$0$`
    a2=`la mesure elle-même`
    a3=`on ne peut pas le calculer`
    a4=`$1$`
    img="/calculette/une.svg" alt="Une seule mesure, 100,2 g"
    bonne="3"
    expl=`Une mesure seule ne renseigne pas sur la dispersion.` >}}

---

<div class="formule">$s = \sqrt{\dfrac{(x_1 - \bar{x})^2 + \dots + (x_n - \bar{x})^2}{n - 1}}$</div>
<ul>
<li class="fragment fade-up">$n$&nbsp;: nombre de mesures</li>
<li class="fragment fade-up">$\bar{x}$&nbsp;: moyenne</li>
<li class="fragment fade-up">$n = 1$&nbsp;: $\dfrac{0}{0}$, calcul <span class="corr">impossible</span>.</li>
</ul>

{{%note%}}
Autres notations rencontrées : σ indice exp, s indice n−1. Avec quatre mesures, trois écarts suffisent : le quatrième s'en déduit, puisque leur somme est nulle. D'où n − 1.
{{%/note%}}

---

<div class="sw" data-w="releve"></div>

{{%note%}}
Commencer mesure par mesure, puis dix par dix. L'écart-type expérimental ne tend pas vers zéro : il décrit la dispersion des mesures, qui ne dépend pas de leur nombre.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`La calculatrice affiche deux écarts-types. <span class="nb">Lequel relever&nbsp;?</span>`
    a1=`$\sigma x$`
    a2=`$sx$`
    a3=`leur moyenne`
    a4=`le plus petit`
    img="/calculette/q-ecran.svg" alt="Écran affichant la moyenne, σx, sx et n"
    bonne="2"
    expl=`$sx$ divise par $n - 1$, et $\sigma x$ par $n$.` >}}

{{%note%}}
σx est l'écart-type d'une population entièrement connue, celui du cours de mathématiques. Ici, les mesures sont un échantillon. σx est toujours un peu plus petit ; l'écart se réduit quand n augmente.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<i data-part="intro" hidden></i>
<h2>Quelle calculatrice&nbsp;?</h2>
<div class="ca-choix">
<a href="#/3"><img src="/calculette/m-ti.svg" alt="">TI</a>
<a href="#/4"><img src="/calculette/m-nw.svg" alt="">NumWorks</a>
<a href="#/5"><img src="/calculette/m-ca.svg" alt="">Casio</a>
</div>

{{%note%}}
Cliquer sur un modèle. À droite pour les voir tous.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img style="height:300px" src="/calculette/m-ti.svg" alt="TI">
<h2>TI</h2>
<p class="sub">TI-83 Premium CE et TI-82 Advanced</p>
</div>

---

<h3>TI</h3>
<div class="etapes ca-pas">
<div class="fragment fade-up"><img src="/calculette/ti1.svg" alt="Touches stats puis 1 ; liste L1 remplie"><span class="no">1</span>Entrer les valeurs dans <b>L1</b>.</div>
<div class="fragment fade-up"><img src="/calculette/ti2.svg" alt="Touches stats, flèche droite, 1 ; menu CALC"><span class="no">2</span>Onglet <b>CALC</b>, puis <b>Calculer</b>.</div>
<div class="fragment fade-up"><img src="/calculette/ti3.svg" alt="Touche entrer ; écran de résultats, moyenne et écart-type expérimental encadrés"><span class="no">3</span>Lire <b>x̄</b> et <b>Sx</b>.</div>
</div>
<p class="ca-suite"><a href="#/6">Exploiter les résultats</a></p>

{{%note%}}
Laisser ListeFréq vide. Si une autre liste est proposée : 2nde puis 1 pour L1. Vider une liste : stats, 4 (EffListe), puis L1. Colonne L1 disparue : stats, 5 (ÉditeurConfig).
{{%/note%}}

---

{{< youtube-slide id="iUNu9YcjHk4" ratio="16x9" >}}

{{%note%}}
Richard Escudé. TI-83 Premium, jusqu'au calcul de l'incertitude-type.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="jaune" hidden></i>
<img style="height:300px" src="/calculette/m-nw.svg" alt="NumWorks">
<h2>NumWorks</h2>
<p class="sub">Tous les modèles</p>
</div>

---

<h3>NumWorks</h3>
<div class="etapes ca-pas">
<div class="fragment fade-up"><img src="/calculette/nw1.svg" alt="Application Statistiques ; colonne V1 remplie, effectifs à 1"><span class="no">1</span>Entrer les valeurs dans <b>V1</b>.</div>
<div class="fragment fade-up"><img src="/calculette/nw2.svg" alt="Flèches vers le haut puis à droite, OK ; onglet Stats"><span class="no">2</span>Remonter jusqu'aux onglets&nbsp;: <b>Stats</b>.</div>
<div class="fragment fade-up"><img src="/calculette/nw3.svg" alt="Flèche vers le bas ; écran de résultats, moyenne et écart-type expérimental encadrés"><span class="no">3</span>Descendre&nbsp;: <b>x̄</b> et <b>s</b>.</div>
</div>
<p class="ca-suite"><a href="#/6">Exploiter les résultats</a></p>

{{%note%}}
Les effectifs se remplissent seuls avec 1. Lire « Écart type échantillon », noté s, plus bas que « Écart type », noté σ.
{{%/note%}}

---

{{< youtube-slide id="45-osdvFW28" ratio="4x3" >}}

{{%note%}}
S. Roques. Exemple : quinze mesures d'une distance focale.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img style="height:300px" src="/calculette/m-ca.svg" alt="Casio">
<h2>Casio</h2>
<p class="sub">Graph 25+E, 35+E, 35+E II et 90+E</p>
</div>

---

<h3>Casio</h3>
<div class="etapes ca-pas">
<div class="fragment fade-up"><img src="/calculette/ca1.svg" alt="Touches MENU puis 2 ; liste 1 remplie"><span class="no">1</span>Entrer les valeurs dans <b>List 1</b>.</div>
<div class="fragment fade-up"><img src="/calculette/ca2.svg" alt="Touches F2 puis F1"><span class="no">2</span><b>CALC</b>, puis <b>1VAR</b>.</div>
<div class="fragment fade-up"><img src="/calculette/ca3.svg" alt="Résultats ; écran de résultats, moyenne et écart-type expérimental encadrés"><span class="no">3</span>Lire <b>x̄</b> et <b>sx</b>.</div>
</div>
<p class="ca-suite"><a href="#/6">Exploiter les résultats</a></p>

{{%note%}}
Si n est faux ou si une erreur s'affiche : voir le piège de 1Var Freq, deux diapos plus loin. CALC absent en bas de l'écran : appuyer sur F6 pour changer de page.
{{%/note%}}

---

<div class="sw ca-film" data-w="film">
<div class="cf-v">
<video data-src="/calculette/casio.mp4" poster="/calculette/casio-poster.webp" controls muted playsinline preload="metadata" aria-label="Saisie des quatre mesures et lecture des résultats sur une Casio Graph 35+E II"></video>
<button type="button" class="cf-play" aria-label="Lire la vidéo"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M38 28L74 50L38 72Z"/></svg></button>
</div>
<div class="cf-e">
<button type="button" data-t="3"><kbd>MENU</kbd><span>Choisir <b>STAT</b></span></button>
<button type="button" data-t="8.7"><kbd>EXE</kbd><span>Entrer chaque mesure dans <b>List 1</b></span></button>
<button type="button" data-t="26.8"><kbd>F2</kbd><span><b>CALC</b></span></button>
<button type="button" data-t="30.4"><kbd>F1</kbd><span><b>1VAR</b></span></button>
<button type="button" data-t="36.7" style="--k:#ffe94d"><kbd>x̄</kbd><span>moyenne</span></button>
<button type="button" data-t="38.2" style="--k:#7dff5a"><kbd>sx</kbd><span>écart-type expérimental</span></button>
</div>
</div>

{{%note%}}
Graph 35+E II, avec les quatre mesures de l'exemple. 44 secondes. Un clic sur une étape y mène directement dans la vidéo.
{{%/note%}}

---

<h3>Le piège de <span class="nb">1Var Freq</span></h3>
<p class="ca-freq">Combien de fois compter chaque valeur&nbsp;? <span class="nb">Pour des mesures&nbsp;: <span class="corr">1</span>.</span></p>
<div class="etapes ca-pas">
<div class="fragment fade-up"><img src="/calculette/cp1.svg" alt="Quatre valeurs dans List 1, deux dans List 2 ; message Erreur dimension"><span>Réglé sur <b>List 2</b>, plus courte&nbsp;: une <b>erreur</b>.</span></div>
<div class="fragment fade-up"><img src="/calculette/cp2.svg" alt="Résultats avec quatre valeurs dans chaque liste ; n vaut 50"><span>Même longueur&nbsp;: des <b>résultats faux</b>.</span></div>
<div class="fragment fade-up"><img src="/calculette/cp3.svg" alt="Touches F2, F6, flèche vers le bas, puis F1 ; écran SET, ligne 1Var Freq réglée sur 1"><span>Dans <b>SET</b>, régler <b>1Var Freq</b> sur <b>1</b>.</span></div>
</div>

{{%note%}}
Le réglage reste en mémoire d'une utilisation à l'autre : il a pu être changé en cours de maths, pour une série avec effectifs dans List 2.
Première carte : l'erreur apparaît dès que les deux listes n'ont pas la même longueur. Sur une calculatrice en anglais, le message est « Dimension ERROR ». AC/ON pour en sortir.
Deuxième carte : 100,2 est compté 12 fois, 99,8 quinze fois, etc. La moyenne (100,1) et sx (0,92) restent vraisemblables ; seul n = 50, au lieu de 4, trahit l'erreur.
Troisième carte : dans SET, descendre sur la ligne 1Var Freq, F1 pour choisir 1, puis EXIT.
{{%/note%}}

---

{{< youtube-slide id="aj9g4rbQHl4" ratio="16x9" >}}

{{%note%}}
S. Roques. Graph 35+, avec les quinze mesures de distance focale.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/calculette/p-u.svg" alt="Une valeur et son incertitude">
<span class="num">2</span>
<h2>Exploiter les résultats</h2>
</div>

---

<h3>Quel symbole lire&nbsp;?</h3>
<table class="sy-t ca-symb">
<tr><th></th><td>moyenne</td><td><span class="corr">écart-type expérimental</span></td><td>à ne pas prendre</td></tr>
<tr><th>TI</th><td>$\bar{x}$</td><td>$Sx$</td><td>$\sigma x$</td></tr>
<tr><th>NumWorks</th><td>$\bar{x}$</td><td>$s$</td><td>$\sigma$</td></tr>
<tr><th>Casio</th><td>$\bar{x}$</td><td>$sx$</td><td>$\sigma x$</td></tr>
</table>
<p class="fragment fade-up">Vérifier aussi que $n$ est <span class="corr">le nombre de mesures</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Seize mesures au lieu de quatre. <span class="nb">Qu'est-ce qui diminue nettement&nbsp;?</span>`
    a1=`la moyenne`
    a2=`l'écart-type expérimental`
    a3=`l'incertitude sur la moyenne`
    a4=`rien`
    bonne="3"
    expl=`La dispersion reste la même, mais la moyenne est mieux connue.` >}}

---

<h3>Incertitude-type sur la moyenne</h3>
<div class="formule fragment fade-up">$u(\bar{x}) = \dfrac{s}{\sqrt{n}}$</div>
<p class="fragment fade-up">Quatre fois plus de mesures&nbsp;:<br>incertitude <span class="corr">deux fois plus petite</span>.</p>

{{%note%}}
Évaluation de type A : approche statistique.
{{%/note%}}

---

<div class="sw" data-w="releve" data-m="u"></div>

{{%note%}}
La bande orange s'étend de x̄ − u à x̄ + u. Comparer 10, 40 et 100 mesures.
{{%/note%}}

---

<p class="ask">Pour nos quatre pesées, <span class="nb">$\bar{x} = \pu{99,975 g}$ et $s = \pu{1,1147 g}$.</span><br>Comment écrire le résultat&nbsp;?</p>
<p class="fragment fade-up">$u(m) = \dfrac{\pu{1,1147}}{\sqrt{4}} = \pu{0,557 g}$, arrondi à <span class="corr">$\pu{0,6 g}$</span></p>
<p class="formule moy fragment fade-up"><span class="nb">$m = \pu{100,0 g}$ &emsp; $u(m) = \pu{0,6 g}$</span></p>
<p class="fragment fade-up">Même <span class="corr">dernière décimale</span> pour les deux.</p>

{{%note%}}
Un ou deux chiffres significatifs pour l'incertitude-type : m = 99,98 g avec u(m) = 0,56 g convient aussi.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
<p class="sub">Sortez votre calculatrice</p>
</div>

---

{{< qcm-ciel
    q=`Quatre durées&nbsp;: <span class="nb">$1{,}52$, $1{,}48$, $1{,}55$ et $\pu{1,45 s}$.</span> <span class="nb">L'écart-type expérimental vaut…</span>`
    a1=`$\pu{0,038 s}$`
    a2=`$\pu{0,044 s}$`
    a3=`$\pu{0,10 s}$`
    a4=`$\pu{1,50 s}$`
    bonne="2"
    expl=`$\pu{0,038 s}$ est la valeur de $\sigma x$, et $\pu{1,50 s}$ la moyenne.` >}}

---

{{< qcm-ciel
    q=`Pour ces quatre durées, <span class="nb">l'incertitude-type sur la moyenne vaut…</span>`
    a1=`$\pu{0,011 s}$`
    a2=`$\pu{0,022 s}$`
    a3=`$\pu{0,044 s}$`
    a4=`$\pu{0,088 s}$`
    bonne="2"
    expl=`$\dfrac{\pu{0,044}}{\sqrt{4}} = \pu{0,022 s}$` >}}

---

{{< qcm-ciel
    q=`Avec $u(t) = \pu{0,02 s}$, <span class="nb">on écrit…</span>`
    a1=`$t = \pu{1,5 s}$`
    a2=`$t = \pu{1,50 s}$`
    a3=`$t = \pu{1,500 s}$`
    a4=`$t = \pu{2 s}$`
    bonne="2"
    expl=`Deux décimales, comme l'incertitude.` >}}

---

{{< qcm-ciel
    q=`Quatre mesures, mais l'écran affiche $n = 5$. <span class="nb">Que faire&nbsp;?</span>`
    a1=`rien, c'est normal`
    a2=`lire $\sigma x$ à la place`
    a3=`effacer la valeur en trop dans la liste`
    a4=`diviser par 5`
    bonne="3"
    expl=`Souvent une ancienne valeur restée dans la liste.` >}}

---

{{< qcm-ciel
    q=`Quelle série a le plus grand <span class="nb">écart-type expérimental&nbsp;?</span>`
    a1=`10&nbsp;; 10&nbsp;; 10`
    a2=`9&nbsp;; 10&nbsp;; 11`
    a3=`5&nbsp;; 10&nbsp;; 15`
    a4=`100&nbsp;; 101&nbsp;; 102`
    bonne="3"
    expl=`Seuls comptent les écarts à la moyenne, pas la taille des valeurs.` >}}

---

<p class="fragment fade-up">$\bar{x}$&nbsp;: où sont les mesures.</p>
<p class="fragment fade-up">$s$&nbsp;: comment elles se dispersent.</p>
<p class="fragment fade-up">$u(\bar{x}) = \dfrac{s}{\sqrt{n}}$&nbsp;: ce que l'on ignore encore de la moyenne.</p>

{{%/section%}}
