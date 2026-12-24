+++
title = "Pourquoi n − 1 ?"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Approfondissement : l’écart-type expérimental
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/incertitudes/ · Animations : static/js/premiere/incertitudes.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "incertitudes" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/incertitudes/hero-ecart.svg" alt="Des points, dont quelques-uns seulement sont connus">
<h1>Pourquoi $n - 1$&nbsp;?</h1>
<p class="sub">L'écart-type expérimental</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/incertitudes/p-population.svg" alt="Des points éparpillés">
<span class="num">1</span>
<h2>Deviner à partir de peu</h2>
</div>

---

<h3>Tout connaître</h3>
<div><img class="dessin" style="width:760px" src="/incertitudes/population.svg" alt="Cinquante points et leur centre"></div>
<p class="fragment fade-up">$\sigma^2$&nbsp;: moyenne des carrés des distances au centre $\mu$.</p>

{{%note%}}
Variance σ², écart-type σ. Population entière : on divise par N, sans discussion.
{{%/note%}}

---

<h3>N'en connaître que cinq</h3>
<div><img class="dessin" style="width:760px" src="/incertitudes/echantillon.svg" alt="Cinq points connus et leur centre"></div>
<p class="fragment fade-up">Mesurer, c'est tirer quelques valeurs parmi <span class="nb">toutes celles possibles.</span></p>

---

{{< qcm-ciel tag="À votre avis"
    q=`<span class="nb">On ne connaît pas $\mu$.</span> <span class="nb">On compte les distances depuis…</span>`
    a1=`l'origine`
    a2=`le centre des points connus`
    a3=`le point le plus proche`
    a4=`un point au hasard`
    img="/incertitudes/coin.svg" alt="Cinq points et leur centre"
    bonne="2"
    expl=`On n'a rien de mieux.` >}}

---

<div class="sw" data-w="population"></div>

{{%note%}}
Quelques échantillons un par un : où tombe le point vert ? Puis 2000. Refaire avec n = 3, 5 et 10. En divisant par n, on trouve la moitié, les deux tiers, les quatre cinquièmes…
{{%/note%}}

---

<h3>Trop petit, toujours du même facteur</h3>
<table class="sy-t">
<tr><th>taille $n$</th><td>2</td><td>3</td><td>5</td><td>10</td></tr>
<tr><th>trouvé / vrai</th><td><span class="corr">$50\,\%$</span></td><td><span class="corr">$67\,\%$</span></td><td><span class="corr">$80\,\%$</span></td><td><span class="corr">$90\,\%$</span></td></tr>
<tr><th>soit</th><td>$\dfrac{1}{2}$</td><td>$\dfrac{2}{3}$</td><td>$\dfrac{4}{5}$</td><td><span class="corr in-fr">$\dfrac{9}{10}$</span></td></tr>
</table>
<p class="fragment fade-up">Facteur&nbsp;: <span class="corr in-fr">$\dfrac{n-1}{n}$</span><span class="nb">.</span></p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/incertitudes/p-ncarres.svg" alt="Une parabole et son minimum">
<span class="num">2</span>
<h2>D'où vient le défaut&nbsp;?</h2>
</div>

---

<div><img class="dessin" style="width:800px" src="/incertitudes/coin.svg" alt="Les distances au centre de l’échantillon sont plus courtes que les distances au vrai centre"></div>
<p class="fragment fade-up">Si tous les points tombent du même côté, <span class="nb">leur centre les suit.</span></p>

---

{{< qcm-ciel tag="À votre avis"
    q=`De quel point la moyenne des carrés <span class="nb">des distances est-elle la plus petite&nbsp;?</span>`
    a1=`de $\mu$`
    a2=`de la moyenne des mesures`
    a3=`du plus petit des points`
    a4=`cela dépend`
    bonne="2"
    expl=`À vérifier.` >}}

---

<div class="sw" data-w="centre"></div>

{{%note%}}
Chercher le minimum avec le curseur. Changer les mesures : le minimum suit toujours la moyenne verte, jamais μ.
{{%/note%}}

---

<h3>Trois écarts libres sur quatre</h3>
<div><img class="dessin" style="width:780px" src="/incertitudes/libres.svg" alt="Quatre écarts dont la somme est nulle"></div>
<p class="fragment fade-up">La somme des écarts est nulle&nbsp;: le dernier est <span class="corr">imposé</span>.</p>
<p class="fragment fade-up">$n$ écarts, <span class="corr">$n - 1$</span> informations.</p>

{{%note%}}
On parle de degrés de liberté.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Avec une seule mesure, <span class="nb">que peut-on dire de la dispersion&nbsp;?</span>`
    a1=`elle est nulle`
    a2=`elle vaut $1$`
    a3=`rien`
    a4=`elle est infinie`
    bonne="3"
    expl=`$\dfrac{0}{0}$&nbsp;: la formule avec $n - 1$ le dit honnêtement.` >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="rouge" hidden></i>
<img src="/incertitudes/p-angle.svg" alt="Un triangle rectangle">
<span class="num">3</span>
<h2>La preuve</h2>
</div>

{{%note%}}
Pour les élèves de terminale curieux. Se lit aussi sans les espérances, en disant « en moyenne ».
{{%/note%}}

---

<h3>Changer de point de départ</h3>
<div class="formule in-long fragment fade-up">$\dfrac{1}{n}\sum (x_i - \mu)^2 = \dfrac{1}{n}\sum (x_i - \bar{x})^2 + (\bar{x} - \mu)^2$</div>
<p class="fragment fade-up">depuis $\mu$ &ensp;=&ensp; depuis $\bar{x}$ &ensp;+&ensp; <span class="corr">ce que l'on a oublié</span></p>

{{%note%}}
On écrit x_i − μ = (x_i − x̄) + (x̄ − μ), on développe le carré : le double produit s'annule, car la somme des écarts à la moyenne est nulle.
{{%/note%}}

---

<h3>Que vaut l'oubli, en moyenne&nbsp;?</h3>
<p class="fragment fade-up">L'écart typique entre $\bar{x}$ et $\mu$ est <span class="corr in-fr">$\dfrac{\sigma}{\sqrt{n}}$</span><span class="nb">.</span></p>
<p class="fragment fade-up">Donc $(\bar{x} - \mu)^2$ vaut en moyenne <span class="corr in-fr">$\dfrac{\sigma^2}{n}$</span><span class="nb">.</span></p>

{{%note%}}
C'est le résultat de la présentation « Répéter les mesures ».
{{%/note%}}

---

<h3>On rassemble</h3>
<div class="calcul" style="font-size:.86em">
<p>$\sigma^2 = \mathrm{E}(S_n^2) + \dfrac{\sigma^2}{n}$</p>
<p class="fragment fade-up">$\mathrm{E}(S_n^2) = \sigma^2 - \dfrac{\sigma^2}{n} = \dfrac{n-1}{n}\,\sigma^2$</p>
<p class="fragment fade-up">$\dfrac{n}{n-1}\,S_n^2 = \dfrac{1}{n-1}\sum (x_i - \bar{x})^2$ <span class="corr">vaut $\sigma^2$ en moyenne</span>.</p>
</div>

{{%note%}}
S_n² : variance calculée en divisant par n. E : espérance, moyenne sur tous les échantillons possibles.
{{%/note%}}

---

<h3>Un petit reste</h3>
<p>La correction est exacte pour $s^2$.</p>
<p class="fragment fade-up">Pour $s$, la racine carrée en laisse un peu&nbsp;:<br>environ <span class="corr">$3\,\%$</span> de moins que $\sigma$ pour dix mesures.</p>

{{%note%}}
La racine carrée est concave : la moyenne des racines est inférieure à la racine de la moyenne. Pour une loi normale et n = 10 : 2,7 %. Négligeable devant l'imprécision de s lui-même.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

<h3>L'écart-type expérimental</h3>
<div class="formule">$s = \sqrt{\dfrac{\sum (x_i - \bar{x})^2}{n - 1}}$</div>
<p class="fragment fade-up">Touche <span class="corr">$Sx$</span> (TI, Casio) ou <span class="corr">$s$</span> (NumWorks).</p>

---

{{< qcm-ciel
    q=`On connaît les tailles <span class="nb">de <b>tous</b> les élèves d'une classe.</span> <span class="nb">Pour l'écart-type de la classe, on divise par…</span>`
    a1=`$n$`
    a2=`$n - 1$`
    a3=`$\sqrt{n}$`
    a4=`$n + 1$`
    bonne="1"
    expl=`La moyenne est la vraie&nbsp;: rien à corriger.` >}}

---

{{< qcm-ciel
    q=`Avec 1000 mesures, <span class="nb">choisir $n$ ou $n - 1$…</span>`
    a1=`change tout`
    a2=`ne change presque rien`
    a3=`est interdit`
    a4=`dépend de l'unité`
    bonne="2"
    expl=`$\dfrac{999}{1000}$&nbsp;: un millième sur la variance.` >}}

---

{{< qcm-ciel
    q=`Pourquoi l'écart-type naïf <span class="nb">est-il trop petit&nbsp;?</span>`
    a1=`les mesures sont trop rares`
    a2=`on compte les écarts depuis $\bar{x}$, au milieu des mesures`
    a3=`la calculatrice arrondit`
    a4=`$\mu$ est trop grand`
    bonne="2"
    expl=`Vus de $\mu$, les écarts seraient plus grands.` >}}

---

{{< youtube-slide id="bEDXykqj6o4" ratio="16x9" >}}

---

<i data-part="bilan" hidden></i>

<p><a class="bouton" href="/1spe/incertitudes/">Le cours en diapos</a></p>

<p><a class="bouton" href="https://coursphychi.github.io/1spe/cours/incertitudes/">Le cours sur une page</a></p>

{{%/section%}}
