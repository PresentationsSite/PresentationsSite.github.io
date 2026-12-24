+++
title = "Répéter les mesures"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Approfondissement : pourquoi la moyenne, pourquoi √n
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/incertitudes/ · Animations : static/js/premiere/incertitudes.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "incertitudes" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/incertitudes/hero-moyenne.svg" alt="Des mesures dispersées, des moyennes groupées">
<h1>Répéter les mesures</h1>
<p class="sub">Pourquoi la moyenne&nbsp;? Pourquoi $\sqrt{n}$&nbsp;?</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/incertitudes/p-moyenne.svg" alt="Un damier de cases claires et foncées">
<span class="num">1</span>
<h2>La moyenne bouge peu</h2>
</div>

---

<p class="ask">Cent mesures tombent au hasard <span class="nb">entre $67$ et $93$.</span><br><span class="nb">Chacune devient une case de couleur.</span></p>
<div><img class="dessin" style="width:860px" src="/incertitudes/damier.svg" alt="Un damier de cent cases et la couleur de sa moyenne"></div>

{{%note%}}
Valeurs tirées uniformément entre 67 et 93, soit 80 ± 13.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On recommence avec cent autres mesures. <span class="nb">Le damier change. Et la couleur moyenne&nbsp;?</span>`
    a1=`elle change autant`
    a2=`elle ne change presque pas`
    a3=`elle devient grise`
    a4=`impossible à dire`
    bonne="2"
    expl=`Vérifions.` >}}

---

<div><img class="dessin" style="width:980px" src="/incertitudes/damiers.svg" alt="Cinq damiers et leurs moyennes"></div>
<p class="fragment fade-up">Les cases vont de $67$ à $93$. <span class="nb">Les moyennes, de <span class="corr">$78$ à $82$</span>.</span></p>
<p class="fragment fade-up">Un excès ici compense un défaut là.</p>

---

<div class="sw" data-w="moyennes"></div>

{{%note%}}
Choisir 1, puis 4, 16 et 100 mesures par série, avec 500 séries chaque fois. Noter l'écart-type des moyennes : 7,5 ; 3,75 ; 1,9 ; 0,75. Faire deviner la loi avant de l'écrire.
{{%/note%}}

---

<h3>Ce que l'on observe</h3>
<table class="sy-t">
<tr><th>mesures par série</th><td>1</td><td>4</td><td>16</td><td>100</td></tr>
<tr><th>dispersion des moyennes</th><td>$7{,}5$</td><td><span class="corr">$3{,}8$</span></td><td><span class="corr">$1{,}9$</span></td><td><span class="corr">$0{,}75$</span></td></tr>
<tr><th>divisée par</th><td>$1$</td><td><span class="corr">$2$</span></td><td><span class="corr">$4$</span></td><td><span class="corr">$10$</span></td></tr>
</table>
<div class="formule fragment fade-up">$u(\bar{x}) = \dfrac{s}{\sqrt{n}}$</div>

{{%note%}}
L'écart-type des mesures vaut 13/√3 = 7,5, celui d'une répartition uniforme.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/incertitudes/p-angle.svg" alt="Un triangle rectangle">
<span class="num">2</span>
<h2>D'où vient la racine&nbsp;?</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Deux mesures ont chacune <span class="nb">une erreur typique $s$.</span> <span class="nb">Et leur somme&nbsp;?</span>`
    a1=`$0$, elles se compensent`
    a2=`$2s$, elles s'ajoutent`
    a3=`entre les deux`
    a4=`$s$, comme avant`
    bonne="3"
    expl=`Parfois l'un, parfois l'autre.` >}}

---

<div><img class="dessin" style="width:980px" src="/incertitudes/angles.svg" alt="Même sens, sens contraires, ou perpendiculaires"></div>
<p class="fragment fade-up">Indépendantes = ni alliées, ni ennemies&nbsp;:<br><span class="corr">perpendiculaires</span>.</p>

{{%note%}}
Image exacte : la covariance de deux variables aléatoires se comporte comme un produit scalaire. Covariance nulle, vecteurs orthogonaux. Et l'écart-type est la longueur du vecteur.
{{%/note%}}

---

<h3>Pythagore</h3>
<div class="formule fragment fade-up">$s_{\text{somme}}^2 = s^2 + s^2 = 2s^2$</div>
<p class="fragment fade-up">$s_{\text{somme}} =$ <span class="corr">$\sqrt{2}\,s$</span></p>

{{%note%}}
En mathématiques : pour des variables indépendantes, V(X + Y) = V(X) + V(Y).
{{%/note%}}

---

<h3>Une troisième mesure</h3>
<div class="cote">
<div>
<p class="fragment fade-up">Un troisième axe, perpendiculaire aux deux autres.</p>
<p class="fragment fade-up">$s_{\text{somme}} =$ <span class="corr">$\sqrt{3}\,s$</span></p>
</div>
<img src="/incertitudes/cube.svg" alt="La diagonale d’un cube" style="width:480px">
</div>

---

<div class="sw" data-w="spirale"></div>

{{%note%}}
Au-delà de trois mesures, on ne peut plus dessiner les axes, mais on peut enrouler les triangles : c'est la spirale de Théodore.
{{%/note%}}

---

<h3>De la somme à la moyenne</h3>
<div class="calcul" style="font-size:.86em">
<p>$\bar{x} = \dfrac{x_1 + x_2 + \dots + x_n}{n}$</p>
<p class="fragment fade-up">$u(\bar{x}) = \dfrac{\sqrt{n}\,s}{n}$</p>
<p class="fragment fade-up">$u(\bar{x}) =$ <span class="corr in-fr">$\dfrac{s}{\sqrt{n}}$</span></p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/incertitudes/p-evaluer.svg" alt="Des mesures empilées">
<span class="num">3</span>
<h2>Un progrès qui coûte cher</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Avec 4 mesures, $u = \pu{2 mm}$. <span class="nb">Pour obtenir $\pu{1 mm}$, il en faut…</span>`
    a1=`5`
    a2=`8`
    a3=`16`
    a4=`40`
    bonne="3"
    expl=`Deux fois mieux&nbsp;: quatre fois plus de mesures.` >}}

---

<div><img class="dessin" style="width:940px" src="/incertitudes/cout.svg" alt="Le nombre de mesures pour diviser l’incertitude"></div>
<p class="fragment fade-up">Cent fois plus de mesures pour gagner <span class="nb"><span class="corr">un chiffre significatif</span>.</span></p>

---

{{< qcm-ciel tag="À votre avis"
    q=`On répète mille fois une mesure <span class="nb">avec une règle mal graduée.</span> <span class="nb">L'erreur…</span>`
    a1=`disparaît`
    a2=`est divisée par 32`
    a3=`est divisée par 1000`
    a4=`reste la même`
    bonne="4"
    expl=`Une erreur systématique ne se compense pas.` >}}

---

<h3>Et pour un phénomène périodique&nbsp;?</h3>
<div><img class="dessin" style="width:900px" src="/incertitudes/dix.svg" alt="Une ou dix oscillations, même erreur de déclenchement"></div>
<p class="fragment fade-up">Dix oscillations d'un coup&nbsp;: incertitude <span class="corr">divisée par 10</span>.</p>

{{%note%}}
Et non par racine de 10 : l'erreur de déclenchement n'est commise qu'une fois, puis partagée.
{{%/note%}}

---

<div class="sw" data-w="chrono"></div>

{{%note%}}
Mesurer cinq fois une oscillation, puis cinq fois cinq oscillations. Comparer les dispersions.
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
    q=`Neuf mesures, <span class="nb">$s = \pu{0,6 s}$. Que vaut $u(\bar{x})$&nbsp;?</span>`
    a1=`$\pu{0,6 s}$`
    a2=`$\pu{0,2 s}$`
    a3=`$\pu{0,07 s}$`
    a4=`$\pu{1,8 s}$`
    bonne="2"
    expl=`$\dfrac{\pu{0,6}}{\sqrt{9}}$` >}}

---

{{< qcm-ciel
    q=`De 1 à 100 mesures, <span class="nb">l'écart-type expérimental $s$…</span>`
    a1=`est divisé par 100`
    a2=`est divisé par 10`
    a3=`ne change pas vraiment`
    a4=`n'existe pas avec 100 mesures`
    bonne="3"
    expl=`Il décrit les mesures, pas la moyenne. Il n'est défini qu'à partir de deux mesures.` >}}

---

{{< qcm-ciel
    q=`Une oscillation seule&nbsp;: <span class="nb">$u = \pu{0,06 s}$.</span> <span class="nb">Vingt d'un coup&nbsp;: sur la période, $u$ vaut…</span>`
    a1=`$\pu{1,2 s}$`
    a2=`$\pu{0,06 s}$`
    a3=`$\pu{0,013 s}$`
    a4=`$\pu{0,003 s}$`
    bonne="4"
    expl=`$\dfrac{\pu{0,06}}{20}$` >}}

---

<p class="fragment fade-up">Des erreurs indépendantes s'ajoutent <span class="corr">à angle droit</span>.</p>
<p class="fragment fade-up">Leur somme grandit comme <span class="corr">$\sqrt{n}$</span><span class="nb">.</span></p>
<p class="fragment fade-up">Leur moyenne diminue comme <span class="corr in-fr">$\dfrac{1}{\sqrt{n}}$</span><span class="nb">.</span></p>

---

{{< youtube-slide id="g5kIh7sjPwQ" ratio="16x9" >}}

---

<i data-part="bilan" hidden></i>

<p><a class="bouton" href="/1spe/incertitudes/">Le cours en diapos</a></p>

<p><a class="bouton" href="https://coursphychi.github.io/1spe/cours/incertitudes/">Le cours sur une page</a></p>

{{%/section%}}
