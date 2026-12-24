+++
title = "Que dit l’intervalle ?"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Approfondissement : niveau de confiance
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/incertitudes/ · Animations : static/js/premiere/incertitudes.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "incertitudes" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/incertitudes/hero-intervalle.svg" alt="Des intervalles, dont certains manquent la référence">
<h1>Que dit l'intervalle&nbsp;?</h1>
<p class="sub">$[x - u\,;\,x + u]$</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="rose" hidden></i>
<img src="/incertitudes/p-segments.svg" alt="Des intervalles autour d’une ligne">
<span class="num">1</span>
<h2>Attraper la valeur cherchée</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`<span class="nb">$g = \pu{9,7 m*s-2}$, $u(g) = \pu{0,1 m*s-2}$.</span> <span class="nb">La valeur vraie est…</span>`
    a1=`entre $9{,}6$ et $9{,}8$, c'est sûr`
    a2=`probablement par là`
    a3=`au milieu, $9{,}7$`
    a4=`ailleurs`
    bonne="2"
    expl=`Probablement&nbsp;: reste à savoir combien.` >}}

---

<p class="ask">Pour le savoir, on triche&nbsp;:<br><span class="nb">on choisit la vraie valeur,</span> <span class="nb">et on simule des mesures.</span></p>
<p class="fragment fade-up">Méthode de <span class="corr">Monte-Carlo</span><span class="nb">&nbsp;: tirer au hasard, compter.</span></p>

{{%note%}}
Du nom du casino. Mise au point dans les années 1940 par Stanislaw Ulam et John von Neumann.
{{%/note%}}

---

<div class="sw" data-w="intervalles"></div>

{{%note%}}
Cinquante séries, plusieurs fois. Compter les traits rouges. Puis 1000. Changer le nombre de mesures, puis passer à ± 2u. Enfin cacher la référence.
{{%/note%}}

---

<h3>Ce que l'on compte</h3>
<div><img class="dessin" style="width:820px" src="/incertitudes/segments.svg" alt="Vingt intervalles autour d’une référence"></div>
<p class="fragment fade-up">$\pm u$&nbsp;: environ <span class="corr">$68\,\%$</span> contiennent la référence.</p>
<p class="fragment fade-up">$\pm 2u$&nbsp;: environ <span class="corr">$95\,\%$</span><span class="nb">.</span></p>

{{%note%}}
68 % est le niveau de confiance : la proportion d'intervalles réussis si l'on recommençait beaucoup de fois. Pour un intervalle donné, il contient la référence ou il ne la contient pas.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Vingt groupes mesurent $g$. <span class="nb">Combien d'intervalles $\pm u$</span> <span class="nb">manqueront la référence&nbsp;?</span>`
    a1=`aucun`
    a2=`1 environ`
    a3=`6 ou 7`
    a4=`la moitié`
    bonne="3"
    expl=`$32\,\%$ de 20. Et personne ne s'est trompé.` >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/incertitudes/p-evaluer.svg" alt="Des mesures empilées">
<span class="num">2</span>
<h2>Pourquoi 68 et 95&nbsp;?</h2>
</div>

---

<div><img class="dessin" style="width:860px" src="/incertitudes/cloche.svg" alt="La courbe en cloche"></div>
<p class="fragment fade-up">La moyenne de nombreuses mesures se répartit <span class="corr">en cloche</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Et si les mesures <span class="nb">elles-mêmes</span> <span class="nb">ne suivent pas une cloche&nbsp;?</span>`
    a1=`tout s'écroule`
    a2=`presque rien ne change`
    a3=`il faut diviser par 2`
    a4=`il faut changer d'appareil`
    img="/incertitudes/lois.svg" alt="Trois répartitions"
    bonne="2"
    expl=`Leur moyenne, elle, finit toujours en cloche.` >}}

---

<div><img class="dessin" style="width:820px" src="/incertitudes/lois.svg" alt="Répartitions uniforme, triangulaire et normale"></div>
<p class="fragment fade-up">Quelle que soit la répartition des mesures, <span class="nb">leur moyenne tend vers une cloche.</span></p>
<p class="fragment fade-up">C'est le <span class="corr">théorème central limite</span>.</p>

{{%note%}}
Hors programme sous cette forme. Valable si l'écart-type des mesures existe.
{{%/note%}}

---

<h3>Avec peu de mesures</h3>
<div><img class="dessin" style="width:800px" src="/incertitudes/courbe.svg" alt="Proportion d’intervalles réussis selon le nombre de mesures"></div>
<p class="fragment fade-up">$s$ est alors mal connu&nbsp;: <span class="nb"><span class="corr">$50\,\%$</span> pour 2 mesures,</span> <span class="nb"><span class="corr">$65\,\%$</span> pour 8.</span></p>

{{%note%}}
Valeurs exactes pour des mesures réparties normalement (loi de Student) : 50 % ; 57,7 % ; 60,9 % ; 62,6 % ; … 64,9 % pour 8 mesures. Avec une répartition uniforme, 66 % pour 8 mesures.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/incertitudes/p-comparer.svg" alt="Un intervalle à côté d’une référence">
<span class="num">3</span>
<h2>Réfuter</h2>
</div>

---

<div class="formule">$z = \dfrac{|x - x_{\text{réf}}|}{u(x)}$</div>
<table class="sy-t">
<tr><th>$z$ dépasse…</th><td>par hasard</td><td>on conclut</td></tr>
<tr><th>$2$</th><td><span class="corr">1 fois sur 20</span></td><td>incompatible</td></tr>
<tr><th>$3$</th><td><span class="corr">1 fois sur 370</span></td><td>indice sérieux</td></tr>
<tr><th>$5$</th><td><span class="corr">1 fois sur 1,7 million</span></td><td>découverte</td></tr>
</table>

{{%note%}}
En physique des particules, on compte souvent les écarts d'un seul côté : 5 écarts-types, une chance sur 3,5 millions.
{{%/note%}}

---

<div class="sw" data-w="zscore"></div>

{{%note%}}
Une mesure compatible ne prouve pas la théorie : elle ne l'a pas réfutée, avec cette précision.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Un résultat est compatible <span class="nb">avec la théorie. On a…</span>`
    a1=`prouvé la théorie`
    a2=`échoué à la réfuter`
    a3=`mesuré parfaitement`
    a4=`fait une découverte`
    bonne="2"
    expl=`Une mesure plus précise y parviendra peut-être.` >}}

---

<p class="ask">2011&nbsp;: $z \approx 6$.<br>Einstein avait-il tort&nbsp;?</p>
<div><img class="dessin" style="width:840px" src="/incertitudes/neutrinos.svg" alt="Des neutrinos de Genève au Gran Sasso"></div>

{{%note%}}
Laisser proposer des explications avant la suite.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Une fibre optique était mal branchée. <span class="nb">Pourquoi $z$ ne l'a-t-il pas montré&nbsp;?</span>`
    a1=`$u$ ne contient que les erreurs connues`
    a2=`le calcul était faux`
    a3=`il fallait plus de mesures`
    a4=`les neutrinos sont trop légers`
    bonne="1"
    expl=`Un oubli systématique ne se voit pas dans la dispersion.` >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

{{< qcm-ciel
    q=`$\pm u$ correspond à un niveau de confiance <span class="nb">d'environ…</span>`
    a1=`$50\,\%$`
    a2=`$68\,\%$`
    a3=`$95\,\%$`
    a4=`$100\,\%$`
    bonne="2"
    expl=`Dès que les mesures sont assez nombreuses.` >}}

---

{{< qcm-ciel
    q=`Pour passer à $95\,\%$, <span class="nb">on élargit l'intervalle à…</span>`
    a1=`$\pm 1{,}5\,u$`
    a2=`$\pm 2\,u$`
    a3=`$\pm 5\,u$`
    a4=`$\pm 10\,u$`
    bonne="2"
    expl=`D'où le critère $z \leqslant 2$.` >}}

---

{{< qcm-ciel
    q=`Avec 100 fois plus de mesures, <span class="nb">la proportion d'intervalles réussis…</span>`
    a1=`tend vers $100\,\%$`
    a2=`reste vers $68\,\%$`
    a3=`diminue`
    a4=`est multipliée par 10`
    bonne="2"
    expl=`Les intervalles rétrécissent, mais la moyenne se rapproche aussi.` >}}

---

{{< youtube-slide id="k1y9h7c3yDo" ratio="16x9" >}}

---

<i data-part="bilan" hidden></i>

<p><a class="bouton" href="/1spe/incertitudes/">Le cours en diapos</a></p>

<p><a class="bouton" href="https://coursphychi.github.io/1spe/cours/incertitudes/">Le cours sur une page</a></p>

{{%/section%}}
