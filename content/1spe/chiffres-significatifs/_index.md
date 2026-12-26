+++
title = "Chiffres significatifs"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Approfondissement : d’où viennent les règles
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/incertitudes/ · Animations : static/js/premiere/incertitudes.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "incertitudes" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/incertitudes/hero-chiffres.svg" alt="Un cornichon sur une balance qui affiche 12,1 g">
<h1>Chiffres significatifs</h1>
<p class="sub">Écrire ce que l'on sait, pas davantage</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/incertitudes/p-ecrire.svg" alt="14,38">
<span class="num">1</span>
<h2>Ce que dit une écriture</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`La masse de ce cornichon <span class="nb">est-elle de $\pu{12,100 g}$&nbsp;?</span>`
    a1=`oui, c'est pareil`
    a2=`non, elle est de $\pu{12,1 g}$`
    a3=`non, elle est de $\pu{12 g}$`
    a4=`cela dépend du cornichon`
    img="/incertitudes/cornichon.svg" alt="Une balance affiche 12,1 g"
    bonne="2"
    expl=`Pour les maths, $12{,}1 = 12{,}100$. Pour une mesure, non.` >}}

---

<div><img class="dessin" style="width:860px" src="/incertitudes/unite.svg" alt="De 12,05 à 12,15 g"></div>
<p class="fragment fade-up">$\pu{12,1 g}$&nbsp;: on ne sait rien <span class="corr">des centièmes</span>.</p>
<p class="fragment fade-up">$\pu{12,100 g}$&nbsp;: on affirme connaître <span class="corr">les milligrammes</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Combien de chiffres significatifs <span class="nb">dans $\pu{0,017 m}$&nbsp;?</span>`
    a1=`1`
    a2=`2`
    a3=`3`
    a4=`4`
    bonne="2"
    expl=`Changer d'unité ne rend pas une mesure plus précise.` >}}

---

<div><img class="dessin" style="width:760px" src="/incertitudes/zeros.svg" alt="17 mm, 0,017 m et 0,000 017 km"></div>
<p class="fragment fade-up">Zéros de tête&nbsp;: <span class="corr">ne comptent pas</span>.</p>
<p class="fragment fade-up">Zéros de queue&nbsp;: <span class="corr">comptent</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Lequel a le plus <span class="nb">de chiffres significatifs&nbsp;?</span>`
    a1=`$0{,}0050$`
    a2=`$3{,}20$`
    a3=`$0{,}7$`
    a4=`$41$`
    bonne="2"
    expl=`Trois. Les autres en ont 2, 1 et 2.` >}}

---

<h3>Et $\pu{1500 m}$&nbsp;?</h3>
<p>Deux, trois ou quatre chiffres&nbsp;? Impossible à dire.</p>
<p class="fragment fade-up">La notation scientifique tranche&nbsp;:</p>
<p class="fragment fade-up"><span class="nb">$\pu{1,5E3 m}$</span> &emsp; <span class="nb">$\pu{1,50E3 m}$</span> &emsp; <span class="nb">$\pu{1,500E3 m}$</span></p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="jaune" hidden></i>
<img src="/incertitudes/p-grains.svg" alt="Un tas de riz">
<span class="num">2</span>
<h2>Combien de grains de riz&nbsp;?</h2>
</div>

---

<p class="ask">Un tas de riz a une masse de <span class="nb">$\pu{435,5 g}$.</span> <span class="nb">Combien contient-il de grains&nbsp;?</span></p>
<p class="fragment fade-up">Peser un grain&nbsp;? La balance affiche $\pu{0,0 g}$.</p>
<p class="fragment fade-up">En peser <span class="corr">dix</span>, alors.</p>

{{%note%}}
Un grain a une masse d'environ 0,02 g.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`<span class="nb">$\dfrac{\pu{435,5}}{\pu{0,2}} \times 10 = 21\,775$ grains.</span> <span class="nb">Combien de chiffres faut-il croire&nbsp;?</span>`
    a1=`les cinq`
    a2=`trois`
    a3=`deux`
    a4=`un seul`
    img="/incertitudes/q-riz.svg" alt="Dix grains, 0,2 g"
    bonne="4"
    expl=`À peine le premier.` >}}

---

<div class="sw" data-w="grains"></div>

{{%note%}}
Partir de 10 grains. La balance affiche 0,2 g de 8 à 13 grains : le résultat pourrait aller de 17 000 à 29 000. Augmenter le nombre de grains pesés et observer la bande.
{{%/note%}}

---

<h3>La pesée commande</h3>
<table class="sy-t">
<tr><th>grains pesés</th><td>la balance affiche</td><td>nombre de grains du tas</td></tr>
<tr><th>$10$</th><td>$\pu{0,2 g}$</td><td><span class="corr">$2 \times 10^4$</span></td></tr>
<tr><th>$52$</th><td>$\pu{1,0 g}$</td><td><span class="corr">$2{,}3 \times 10^4$</span></td></tr>
<tr><th>$520$</th><td>$\pu{10,0 g}$</td><td><span class="corr">$2{,}26 \times 10^4$</span></td></tr>
</table>
<p class="fragment fade-up">Autant de chiffres que <span class="corr">la donnée la moins précise</span>.</p>

{{%note%}}
435,5 g a quatre chiffres significatifs, mais il ne sert à rien d'en avoir autant.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/incertitudes/p-regles.svg" alt="Plus et fois">
<span class="num">3</span>
<h2>Deux règles, deux raisons</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`<span class="nb">$\pu{5,23 cm} \times \pu{2,7 cm}$</span> <span class="nb">s'écrit…</span>`
    a1=`$\pu{14,121 cm2}$`
    a2=`$\pu{14,12 cm2}$`
    a3=`$\pu{14,1 cm2}$`
    a4=`$\pu{14 cm2}$`
    img="/incertitudes/aire.svg" alt="Un rectangle dont un côté est mal connu"
    bonne="4"
    expl=`Deux chiffres, comme $2{,}7$.` >}}

---

<div class="sw" data-w="aire"></div>

{{%note%}}
Affiner la longueur : la bande orange ne bouge presque pas. Affiner la largeur : elle s'effondre.
{{%/note%}}

---

<h3>Multiplier, diviser</h3>
<div><img class="dessin" style="width:760px" src="/incertitudes/facteur.svg" alt="Précision relative de trois facteurs"></div>
<p class="fragment fade-up">Ce sont les <span class="corr">pourcentages</span> qui se transmettent.</p>
<p class="fragment fade-up">Le nombre de chiffres significatifs donne une idée du pourcentage.</p>

{{%note%}}
0,017 : une demi-unité du dernier chiffre représente 3 %.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`<span class="nb">$\pu{52,1 g} + \pu{18,47 g}$</span> <span class="nb">s'écrit…</span>`
    a1=`$\pu{70,57 g}$`
    a2=`$\pu{70,6 g}$`
    a3=`$\pu{71 g}$`
    a4=`$\pu{70,570 g}$`
    bonne="2"
    expl=`On ignore les centièmes de l'un des deux.` >}}

---

<h3>Ajouter, soustraire</h3>
<div><img class="dessin" style="width:760px" src="/incertitudes/colonnes.svg" alt="Une addition posée avec un chiffre inconnu"></div>
<p class="fragment fade-up">Un chiffre inconnu plus un chiffre connu&nbsp;: <span class="corr">inconnu</span>.</p>

{{%note%}}
70,57 arrondi aux dixièmes : 70,6.
{{%/note%}}

---

<h3>Les deux règles</h3>
<p>Le résultat suit la donnée qui en a le moins.</p>
<table class="sy-t">
<tr><th></th><td><span class="nb">on compte…</span></td></tr>
<tr><th><span class="nb">$\times$ ou $\div$</span></th><td><span class="corr">les chiffres significatifs</span></td></tr>
<tr><th><span class="nb">$+$ ou $-$</span></th><td><span class="corr">les décimales</span></td></tr>
</table>
<p class="fragment fade-up">On n'arrondit qu'à <span class="corr">la fin</span> du calcul.</p>

{{%note%}}
Ce sont des règles grossières. Dès que l'on connaît les incertitudes-types, ce sont elles qui décident.
{{%/note%}}

---

<h3>Un calcul mélangé</h3>
<div class="calcul">
<p>$\dfrac{\pu{1,208} \times \pu{0,734}}{\pu{0,017}} + \pu{18,5}$</p>
<p class="fragment fade-up">$= \pu{52,157}\ldots + \pu{18,5}$</p>
<p class="fragment fade-up">$52$ est connu <span class="corr">à l'unité</span>, à cause de $\pu{0,017}$</p>
<p class="fragment fade-up">$= \pu{70,657}\ldots \to$ <span class="corr">$71$</span></p>
</div>

{{%note%}}
Contrôle : avec 0,0165 on trouve 72,2, avec 0,0175 on trouve 69,2. Même le 1 de 71 est douteux.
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
    q=`<span class="nb">$\dfrac{\pu{5,23} \times \pu{2,728}}{\pu{0,032}}$ s'écrit…</span>`
    a1=`$445{,}8575$`
    a2=`$446$`
    a3=`$4{,}5 \times 10^2$`
    a4=`$4 \times 10^2$`
    bonne="3"
    expl=`Deux chiffres significatifs, comme $0{,}032$.` >}}

---

{{< qcm-ciel
    q=`<span class="nb">$5{,}23 + 2{,}7 - 0{,}03$ s'écrit…</span>`
    a1=`$7{,}90$`
    a2=`$7{,}9$`
    a3=`$8$`
    a4=`$7{,}900$`
    bonne="2"
    expl=`Une décimale, comme $2{,}7$.` >}}

---

{{< qcm-ciel
    q=`Dix feuilles de papier <span class="nb">ont une épaisseur de $\pu{1,0 mm}$.</span> <span class="nb">Celle d'une feuille est de…</span>`
    a1=`$\pu{0,1 mm}$`
    a2=`$\pu{0,10 mm}$`
    a3=`$\pu{0,100 mm}$`
    a4=`$\pu{1 mm}$`
    bonne="2"
    expl=`$10$ est un nombre exact&nbsp;: il ne limite rien.` >}}

---

{{< qcm-ciel
    q=`<span class="nb">$u(\ell) = \pu{0,12 m}$ et $\ell = \pu{4,5678 m}$.</span> <span class="nb">On écrit…</span>`
    a1=`$\pu{4,6 m}$`
    a2=`$\pu{4,57 m}$`
    a3=`$\pu{4,568 m}$`
    a4=`$\pu{4,5678 m}$`
    bonne="2"
    expl=`Quand l'incertitude est connue, c'est elle qui décide.` >}}

---

{{< youtube-slide id="KOvHirpl7vk" ratio="16x9" >}}

---

<i data-part="bilan" hidden></i>

<p><a class="bouton" href="/1spe/incertitudes/">Le cours en diapos</a></p>

<p><a class="bouton" href="https://coursphychi.github.io/1spe/cours/incertitudes/">Le cours sur une page</a></p>

{{%/section%}}
