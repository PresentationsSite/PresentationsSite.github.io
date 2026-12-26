+++
title = "Avancement"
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
  Dessins : static/avancement/ · Animations : static/js/premiere/avancement.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "avancement" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/avancement/titre.svg" alt="Un boulier dont les billes sont des ronds rouges, des carrés bleus, des triangles jaunes et des losanges verts">
<h1>Avancement</h1>
<p class="sub">Tenir les comptes d'une transformation chimique</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/avancement/p-compter.svg" alt="Un boulier">
<span class="num">1</span>
<h2>Une réaction,<br>encore une, encore une…</h2>
</div>

---

<p>Supposons qu'une transformation chimique est modélisée par la réaction&nbsp;:</p>
<p style="font-size:1.35em">2&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg> + 3&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg> ⟶ 1&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ffd84d" role="img" aria-label="triangle jaune"><path d="M15 2L29 27H1Z"/></svg> + 2&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#9be86a" role="img" aria-label="losange vert"><path d="M15 0L29 15L15 30L1 15Z"/></svg></p>
<div class="fragment fade-up"><p class="petit">Chaque fois que la réaction a lieu&nbsp;:</p>
<img class="dessin" style="width:560px" src="/avancement/unefois.svg" alt="Deux ronds et trois carrés disparaissent ; un triangle et deux losanges apparaissent"></div>

---

<p>Les quantités initiales sont&nbsp;:</p>
<img class="dessin" style="width:920px" src="/avancement/initial.svg" alt="Neuf ronds, neuf carrés, deux triangles et un losange">


{{%note%}}
Un élève dessine les quatre rangées au tableau, puis les met à jour à chaque fois que la réaction a lieu : 7, 6, 3, 3, puis 5, 3, 4, 5, puis 3, 0, 5, 7. L'animation de la diapo d'après suivante sert de vérification.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On part de 9&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg> et de <span class="nb">9&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>.</span> Lequel s'épuisera en premier&nbsp;?`
    a1=`<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg>`
    a2=`<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>`
    a3=`les deux en même temps`
    a4=`aucun des deux`
    img="/avancement/q-99.svg" alt="L’équation, neuf ronds et neuf carrés"
    bonne="2"
    expl=`À chaque fois, 3&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg> disparaissent, contre 2&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg> seulement.<br>À quantités égales, les <svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg> s'épuisent plus vite.` >}}

{{%note%}}
Conception visée : à quantités égales, les réactifs s'épuisent ensemble. Les coefficients de l'équation ne servent pas qu'à l'ajuster : ils disent dans quelles proportions les espèces réagissent.
{{%/note%}}

---

<div class="sw" data-w="pas" data-n="9,9"></div>

{{%note%}}
« 6 ● et 9 ■ » lance le second mélange : à garder pour la question sur le mélange stœchiométrique.
{{%/note%}}

---

<p class="ask">La réaction peut-elle continuer&nbsp;?</p>
<p class="corr fragment fade-up">Non&nbsp;: il n'y a plus de <svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>.</p>
<p class="ask fragment fade-up">Comment qualifie-t-on l'espèce <svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>&nbsp;?</p>
<p class="corr fragment fade-up">C'est le <b>réactif limitant</b>.</p>
<p class="petit fragment fade-up">Les <svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg>, dont il reste une partie, sont en <span class="imp">excès</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Avec quelles quantités les deux réactifs s'épuisent-ils <span class="nb">en même temps</span>&nbsp;?`
    a1=`6&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg> et 6&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>`
    a2=`5&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg> et 5&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>`
    a3=`9&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg> et 6&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>`
    a4=`6&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg> et 9&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>`
    img="/avancement/q-melange.svg" alt="L’équation"
    bonne="4"
    expl=`6&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg>, c'est 3 fois 2&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg>&nbsp;; 9&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>, c'est 3 fois 3&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>. La réaction a lieu exactement 3 fois.` >}}

{{%note%}}
Conceptions visées : des réactifs « bien dosés » sont en quantités égales ; ou proportions inversées (9 et 6).
{{%/note%}}

---

<img class="dessin" style="width:620px" src="/avancement/lots.svg" alt="Six ronds et neuf carrés se répartissent en trois lots complets de deux ronds et trois carrés">
<p>Que dit-on alors du mélange&nbsp;?</p>
<p class="fragment fade-up">Il est en <span class="imp">proportions stœchiométriques</span>.<br>Plus simplement&nbsp;: <span class="imp">le mélange est stœchiométrique</span>.</p>

{{%note%}}
Stœchiométrique qualifie le mélange de départ. Les réactifs ne s'épuisent ensemble que si la transformation est totale (partie 3).
{{%/note%}}

---

<p>Pour une réaction $\ce{a A + b B -> ...}$, quelle relation<br>lie les quantités initiales $n_\text{A}$ et $n_\text{B}$ d'un mélange stœchiométrique&nbsp;?</p>
<div class="formule fragment fade-up">$\dfrac{n_\text{A}}{a} = \dfrac{n_\text{B}}{b}$</div>
<p class="petit fragment fade-up">$\dfrac{n_\text{A}}{a}$ est le nombre de fois que la réaction peut avoir lieu avec le réactif $\text{A}$.<br>Dans l'exemple&nbsp;: $\dfrac{6}{2} = \dfrac{9}{3} = 3$ fois.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/avancement/p-avance.svg" alt="Une piste graduée de 0 à x max, et un repère x">
<span class="num">2</span>
<h2>L'avancement</h2>
</div>

---

<p>Une goutte d'eau contient plus de 10<sup>21</sup> molécules&nbsp;:<br>impossible de dessiner. Il faut <span class="imp">tenir les comptes</span> autrement.</p>
<div class="fragment fade-up"><img class="dessin" style="width:860px" src="/avancement/paquets.svg" alt="Une fois : 2 ronds et 3 carrés. Seize fois : 32 ronds et 48 carrés. 6,02 × 10²³ fois : 2 moles de ronds et 3 moles de carrés"></div>
<p class="petit fragment fade-up">On compte les réactions comme les entités&nbsp;: par <b class="imp">moles</b>.</p>

---

<div class="cote">
<div>
<p>On note $x$ le nombre de fois que la réaction a lieu, exprimé en <span class="imp">moles</span>.</p>
<p class="fragment fade-up">$x$ est l'<span class="imp">avancement</span> de la réaction.</p>
<ul class="petit">
<li class="fragment fade-up">Au début, $x = 0$.</li>
<li class="fragment fade-up">$x$ augmente tant que la transformation se poursuit.</li>
</ul>
</div>
<img src="/avancement/p-avance.svg" alt="Une piste graduée de 0 à x max, et un repère x" style="width:430px">
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`L'avancement vaut 2&nbsp;mol. Quelle quantité de&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg> a disparu&nbsp;?`
    a1=`1&nbsp;mol`
    a2=`2&nbsp;mol`
    a3=`4&nbsp;mol`
    a4=`6&nbsp;mol`
    img="/avancement/q-x2.svg" alt="L’équation, et x = 2 mol"
    bonne="3"
    expl=`La réaction a eu lieu 2&nbsp;mol de fois, et chaque fois consomme 2&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg>&nbsp;: 2&nbsp;×&nbsp;2&nbsp;mol. Il a aussi disparu 6&nbsp;mol de&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>.` >}}

{{%note%}}
Conception visée : l'avancement serait la quantité de matière consommée. C'est un compteur commun à toutes les espèces ; les coefficients font le reste.
{{%/note%}}

---

<p>Comment évoluent les quantités de matière en fonction de <i>x</i>&nbsp;?</p>
<div class="calcul">
<p class="fragment fade-up"><i>n</i><span class="ind"><svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg></span> = <i>n</i><span class="ind"><svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg>, initial</span> − 2<i>x</i></p>
<p class="fragment fade-up"><i>n</i><span class="ind"><svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg></span> = <i>n</i><span class="ind"><svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>, initial</span> − 3<i>x</i></p>
<p class="fragment fade-up"><i>n</i><span class="ind"><svg class="fm" viewBox="0 0 30 30" fill="#ffd84d" role="img" aria-label="triangle jaune"><path d="M15 2L29 27H1Z"/></svg></span> = <i>n</i><span class="ind"><svg class="fm" viewBox="0 0 30 30" fill="#ffd84d" role="img" aria-label="triangle jaune"><path d="M15 2L29 27H1Z"/></svg>, initial</span> + <i>x</i></p>
<p class="fragment fade-up"><i>n</i><span class="ind"><svg class="fm" viewBox="0 0 30 30" fill="#9be86a" role="img" aria-label="losange vert"><path d="M15 0L29 15L15 30L1 15Z"/></svg></span> = <i>n</i><span class="ind"><svg class="fm" viewBox="0 0 30 30" fill="#9be86a" role="img" aria-label="losange vert"><path d="M15 0L29 15L15 30L1 15Z"/></svg>, initial</span> + 2<i>x</i></p>
</div>
<p class="petit fragment fade-up">Signe <b class="imp">−</b> pour les réactifs, <b class="imp">+</b> pour les produits, et le coefficient devant <i>x</i>.</p>

---

<p>Comment se représenter cette évolution graphiquement&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:740px" src="/avancement/graphe-x.svg" alt="Quantités en fonction de l’avancement : quatre segments de droite. Ronds et carrés décroissent depuis 9 et 12 mol ; triangles et losanges croissent depuis 5 et 3 mol"></div>
<p class="petit fragment fade-up">Des droites, d'autant plus <b class="imp">inclinées</b> que le coefficient est grand.</p>

{{%note%}}
Quantités initiales : 9 mol, 12 mol, 5 mol et 3 mol. Le coefficient directeur est −2, −3, +1 et +2.
{{%/note%}}

---

<p>Pour tenir les comptes, on classe tout<br>dans un <span class="imp">tableau d'avancement</span>.</p>
<div class="fragment fade-up">
<table class="tav">
<tr class="eq"><th colspan="2">Équation</th><th>2 <svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg></th><th><i class="op">+</i>3 <svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg></th><th><i class="op">⟶</i>1 <svg class="fm" viewBox="0 0 30 30" fill="#ffd84d" role="img" aria-label="triangle jaune"><path d="M15 2L29 27H1Z"/></svg></th><th><i class="op">+</i>2 <svg class="fm" viewBox="0 0 30 30" fill="#9be86a" role="img" aria-label="losange vert"><path d="M15 0L29 15L15 30L1 15Z"/></svg></th></tr>
<tr><th>État</th><th>Avancement (mol)</th><th colspan="4">Quantités de matière (mol)</th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td>9</td><td>12</td><td>5</td><td>3</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td>9 − 2<i>x</i></td><td>12 − 3<i>x</i></td><td>5 + <i>x</i></td><td>3 + 2<i>x</i></td></tr>
</table>
</div>
<p class="petit fragment fade-up">Une colonne par espèce, une ligne par état.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/avancement/p-final.svg" alt="Un drapeau à damier au bout de la piste graduée">
<span class="num">3</span>
<h2>L'état final</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une transformation est terminée&nbsp;: plus rien ne change. Que <span class="nb">reste-t-il</span> des réactifs&nbsp;?`
    a1=`plus rien, ils ont tous disparu`
    a2=`il en manque toujours au moins un`
    a3=`cela dépend de la transformation`
    a4=`autant que de produits`
    bonne="3"
    expl=`Souvent, un réactif au moins est épuisé. Mais certaines transformations s'arrêtent avant&nbsp;: tous les réactifs sont encore là.` >}}

{{%note%}}
Conceptions visées : tous les réactifs disparaissent toujours ; une transformation va forcément au bout ; il se forme autant de produits qu'il disparaît de réactifs (en quantité de matière).
{{%/note%}}

---

<div class="cote">
<div>
<p>L'avancement en fin de transformation est l'<span class="imp">avancement final</span> $x_\text{f}$.</p>
<p class="fragment fade-up">L'<span class="imp">avancement maximal</span> $x_\text{max}$ est celui qui correspond à la disparition totale du <b>réactif limitant</b>.</p>
</div>
<img src="/avancement/p-final.svg" alt="Un drapeau à damier au bout de la piste graduée" style="width:400px">
</div>

---

<div class="cote">
<div>
<p>La disparition totale d'un réactif n'est pas systématique&nbsp;:</p>
<div class="formule fragment fade-up">$x_\text{f} \leqslant x_\text{max}$</div>
<ul class="petit">
<li class="fragment fade-up">Transformation <b class="imp">totale</b>&nbsp;: $x_\text{f} = x_\text{max}$</li>
<li class="fragment fade-up">Transformation <b class="imp">non totale</b>&nbsp;: $x_\text{f} \lt x_\text{max}$</li>
</ul>
</div>
<img src="/avancement/jauges.svg" alt="Transformation totale : la jauge est remplie jusqu’à x max. Non totale : elle s’arrête avant" style="width:420px">
</div>

{{%note%}}
Une transformation peut être non totale parce qu'on l'interrompt, ou parce qu'elle s'arrête d'elle-même avant l'épuisement d'un réactif. L'équilibre chimique est au programme de terminale.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On mélange 9&nbsp;mol de&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg> et 12&nbsp;mol de&nbsp;<span class="nb"><svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>.</span> Quel est le réactif limitant&nbsp;?`
    a1=`<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg>, le moins abondant`
    a2=`<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>`
    a3=`les deux`
    a4=`aucun&nbsp;: il y en a assez`
    img="/avancement/q-limitant.svg" alt="L’équation, 9 mol de ronds et 12 mol de carrés"
    bonne="2"
    expl=`Les <svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg> sont plus nombreux, mais ils partent plus vite&nbsp;: 3 par 3, contre 2 par 2.` >}}

{{%note%}}
Conception visée : le réactif limitant est celui dont la quantité est la plus petite. La diapo suivante explique pourquoi.
{{%/note%}}

---

<p>Combien de fois la réaction <span class="nb">peut-elle</span> avoir lieu&nbsp;?</p>
<img class="dessin" style="width:960px" src="/avancement/portions.svg" alt="9 mol de ronds se partagent en 4,5 parts de 2 mol ; 12 mol de carrés se partagent en 4 parts de 3 mol">
<p class="fragment fade-up">Le premier réactif épuisé arrête tout&nbsp;:<br><span class="imp">on garde le plus petit des deux</span>.</p>

---

<p>Si la transformation est <span class="imp">totale</span>&nbsp;:</p>
<div class="calcul">
<p class="fragment fade-up"><b class="imp">1.</b> on suppose tour à tour chaque réactif limitant&nbsp;;</p>
<p class="fragment fade-up"><b class="imp">2.</b> on calcule à chaque fois l'avancement qui l'épuise&nbsp;;</p>
<p class="fragment fade-up"><b class="imp">3.</b> $x_\text{max}$ est la <b>plus petite</b> des valeurs trouvées.</p>
</div>

---

<p>Exemple</p>
<table class="tav">
<tr class="eq"><th>État</th><th>Avancement<br>(mol)</th><th>2 <svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg></th><th><i class="op">+</i>3 <svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg></th><th><i class="op">⟶</i>1 <svg class="fm" viewBox="0 0 30 30" fill="#ffd84d" role="img" aria-label="triangle jaune"><path d="M15 2L29 27H1Z"/></svg></th><th><i class="op">+</i>2 <svg class="fm" viewBox="0 0 30 30" fill="#9be86a" role="img" aria-label="losange vert"><path d="M15 0L29 15L15 30L1 15Z"/></svg></th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td>9</td><td>12</td><td>5</td><td>3</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td>9 − 2<i>x</i></td><td>12 − 3<i>x</i></td><td>5 + <i>x</i></td><td>3 + 2<i>x</i></td></tr>
</table>
<div class="cases">
<div class="fragment fade-up">Si <svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg> est limitant&nbsp;:<br>$9 - 2\,x = 0$<br>$x = \dfrac{9}{2} = \pu{4,5 mol}$</div>
<div class="fragment fade-up">Si <svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg> est limitant&nbsp;:<br>$12 - 3\,x = 0$<br>$x = \dfrac{12}{3} = \pu{4 mol}$</div>
</div>

---

<div class="formule moy">$x_\text{max} = \min(\pu{4,5 mol}\,;\pu{4 mol}) = \pu{4 mol}$</div>
<p class="fragment fade-up">Le réactif limitant est donc <svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>.</p>
<div class="fragment fade-up"><p>On ajoute l'état final au tableau&nbsp;:</p>
<table class="tav">
<tr class="eq"><th>État</th><th>Avancement<br>(mol)</th><th>2 <svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg></th><th><i class="op">+</i>3 <svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg></th><th><i class="op">⟶</i>1 <svg class="fm" viewBox="0 0 30 30" fill="#ffd84d" role="img" aria-label="triangle jaune"><path d="M15 2L29 27H1Z"/></svg></th><th><i class="op">+</i>2 <svg class="fm" viewBox="0 0 30 30" fill="#9be86a" role="img" aria-label="losange vert"><path d="M15 0L29 15L15 30L1 15Z"/></svg></th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td>9</td><td>12</td><td>5</td><td>3</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td>9 − 2<i>x</i></td><td>12 − 3<i>x</i></td><td>5 + <i>x</i></td><td>3 + 2<i>x</i></td></tr>
<tr><th>final</th><th><i>x</i><sub>max</sub> = 4</th><td>1</td><td class="nul">0</td><td>9</td><td>11</td></tr>
</table></div>

---

<p>On le retrouve sur le graphe.</p>
<img class="dessin" style="width:800px" src="/avancement/graphe-final.svg" alt="Le graphe des quantités jusqu’à x max = 4 mol : la droite des carrés atteint zéro">

---

<div class="cote">
<div>
<p class="ask">On mesure à la fin 8&nbsp;mol de&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ffd84d" role="img" aria-label="triangle jaune"><path d="M15 2L29 27H1Z"/></svg>, au lieu des 9&nbsp;mol attendues. La transformation <span class="nb">est-elle</span> totale&nbsp;?</p>
<div class="calcul">
<p class="fragment fade-up">$5 + x_\text{f} = 8$, donc $x_\text{f} = \pu{3 mol}$</p>
<p class="fragment fade-up">$\pu{3 mol} \lt \pu{4 mol}$&nbsp;: <span class="imp">non totale</span></p>
</div>
<p class="petit fragment fade-up">Il reste alors 3&nbsp;mol de&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#ff7a66" role="img" aria-label="rond rouge"><circle cx="15" cy="15" r="14"/></svg> et 3&nbsp;mol de&nbsp;<svg class="fm" viewBox="0 0 30 30" fill="#62baff" role="img" aria-label="carré bleu"><rect x="1.5" y="1.5" width="27" height="27" rx="3"/></svg>.</p>
</div>
<img src="/avancement/jauges.svg" alt="Transformation totale : la jauge est remplie jusqu’à x max. Non totale : elle s’arrête avant" style="width:380px">
</div>

{{%note%}}
On remonte à l'avancement final à partir d'une seule quantité mesurée dans l'état final, puis on le compare à l'avancement maximal.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="jaune" hidden></i>
<img src="/avancement/p-iode.svg" alt="Quatre béchers de solution de diiode, de la plus foncée à une solution incolore">
<span class="num">4</span>
<h2>Le diiode et les ions thiosulfate</h2>
</div>

---

<p>Le diiode colore la solution en brun ou en jaune.<br>Les autres espèces sont incolores.</p>
<img class="dessin" style="width:470px" src="/avancement/iode-reaction.svg" alt="Une solution brune devient incolore">
<p>$\ce{I2(aq) + 2 S2O3^2-(aq) -> 2 I-(aq) + S4O6^2-(aq)}$</p>

{{%note%}}
Ions thiosulfate, iodure et tétrathionate. La couleur renseigne directement sur le réactif limitant : c'est l'idée des titrages colorimétriques.
{{%/note%}}

---

<h3>Situation 1</h3>
<div class="cases">
<div><b style="color:#ffab40">I₂</b><br>4,0&nbsp;mmol</div>
<div><b style="color:#62baff">S₂O₃²⁻</b><br>5,0&nbsp;mmol</div>
<div><b style="color:#9be86a">I⁻</b><br>0</div>
<div><b style="color:#ff9ed2">S₄O₆²⁻</b><br>0</div>
</div>
<p class="ask">Dresser le tableau d'avancement.</p>
<div class="fragment fade-up">
<table class="tav">
<tr class="eq"><th>État</th><th>Avancement<br>(mmol)</th><th><span style="color:#ffab40">I₂</span></th><th><i class="op">+</i>2 <span style="color:#62baff">S₂O₃²⁻</span></th><th><i class="op">⟶</i>2 <span style="color:#9be86a">I⁻</span></th><th><i class="op">+</i><span style="color:#ff9ed2">S₄O₆²⁻</span></th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td>4,0</td><td>5,0</td><td>0</td><td>0</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td>4,0 − <i>x</i></td><td>5,0 − 2<i>x</i></td><td>2<i>x</i></td><td><i>x</i></td></tr>
</table>
</div>

---

<p>On suppose la transformation <span class="imp">totale</span>. Quel est le réactif limitant&nbsp;?</p>
<div class="cases">
<div class="fragment fade-up">Si $\ce{I2}$ est limitant&nbsp;:<br>$4{,}0 - x = 0$<br>$x = \pu{4,0 mmol}$</div>
<div class="fragment fade-up">Si $\ce{S2O3^2-}$ est limitant&nbsp;:<br>$5{,}0 - 2\,x = 0$<br>$x = \pu{2,5 mmol}$</div>
</div>
<p class="fragment fade-up">La plus petite valeur&nbsp;: $x_\text{max} = \pu{2,5 mmol}$.<br>Les ions $\ce{S2O3^2-}$ sont <span class="imp">limitants</span>.</p>

---

<p class="ask">Déterminer l'état final.</p>
<div class="fragment fade-up">
<table class="tav">
<tr class="eq"><th>État</th><th>Avancement<br>(mmol)</th><th><span style="color:#ffab40">I₂</span></th><th><i class="op">+</i>2 <span style="color:#62baff">S₂O₃²⁻</span></th><th><i class="op">⟶</i>2 <span style="color:#9be86a">I⁻</span></th><th><i class="op">+</i><span style="color:#ff9ed2">S₄O₆²⁻</span></th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td>4,0</td><td>5,0</td><td>0</td><td>0</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td>4,0 − <i>x</i></td><td>5,0 − 2<i>x</i></td><td>2<i>x</i></td><td><i>x</i></td></tr>
<tr><th>final</th><th><i>x</i><sub>max</sub> = 2,5</th><td>1,5</td><td class="nul">0</td><td>5,0</td><td>2,5</td></tr>
</table>
</div>
<p class="fragment fade-up">Il reste $\pu{1,5 mmol}$ de diiode&nbsp;: la solution est encore <span class="imp">colorée</span>.</p>

---

<div class="sw" data-w="iode" data-sit="0"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Au départ, il n'y a plus que $\pu{2,0 mmol}$ de diiode. De quelle couleur sera la solution à la fin&nbsp;?`
    a1=`aussi foncée qu'au début`
    a2=`colorée, mais plus claire`
    a3=`incolore`
    a4=`impossible à prévoir`
    img="/avancement/q-iode2.svg" alt="2,0 mmol de diiode et 5,0 mmol d’ions thiosulfate"
    bonne="3"
    expl=`2,0&nbsp;mmol de diiode réagissent avec 4,0&nbsp;mmol de thiosulfate&nbsp;: il y en a assez. Tout le diiode disparaît.` >}}

{{%note%}}
Conception visée : il reste toujours un peu de chaque réactif. Ici, le diiode devient limitant.
{{%/note%}}

---

<h3>Situation 2</h3>
<p>On suppose la transformation <span class="imp">totale</span>. Quel est le réactif limitant&nbsp;?</p>
<div class="cases">
<div class="fragment fade-up">Si $\ce{I2}$ est limitant&nbsp;:<br>$2{,}0 - x = 0$<br>$x = \pu{2,0 mmol}$</div>
<div class="fragment fade-up">Si $\ce{S2O3^2-}$ est limitant&nbsp;:<br>$5{,}0 - 2\,x = 0$<br>$x = \pu{2,5 mmol}$</div>
</div>
<p class="fragment fade-up">$x_\text{max} = \pu{2,0 mmol}$&nbsp;: le <span class="imp">diiode</span> est limitant.</p>

---

<p class="ask">Déterminer l'état final.</p>
<div class="fragment fade-up">
<table class="tav">
<tr class="eq"><th>État</th><th>Avancement<br>(mmol)</th><th><span style="color:#ffab40">I₂</span></th><th><i class="op">+</i>2 <span style="color:#62baff">S₂O₃²⁻</span></th><th><i class="op">⟶</i>2 <span style="color:#9be86a">I⁻</span></th><th><i class="op">+</i><span style="color:#ff9ed2">S₄O₆²⁻</span></th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td>2,0</td><td>5,0</td><td>0</td><td>0</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td>2,0 − <i>x</i></td><td>5,0 − 2<i>x</i></td><td>2<i>x</i></td><td><i>x</i></td></tr>
<tr><th>final</th><th><i>x</i><sub>max</sub> = 2,0</th><td class="nul">0</td><td>1,0</td><td>4,0</td><td>2,0</td></tr>
</table>
</div>
<p class="fragment fade-up">Il reste des ions thiosulfate, mais plus de diiode&nbsp;: la solution est <span class="imp">incolore</span>.</p>

---

<div class="sw" data-w="iode" data-sit="1"></div>

---

<h3>Situation 3</h3>
<p>On suppose la transformation <span class="imp">totale</span>. Quel est le réactif limitant&nbsp;?</p>
<div class="cases">
<div class="fragment fade-up">Si $\ce{I2}$ est limitant&nbsp;:<br>$2{,}5 - x = 0$<br>$x = \pu{2,5 mmol}$</div>
<div class="fragment fade-up">Si $\ce{S2O3^2-}$ est limitant&nbsp;:<br>$5{,}0 - 2\,x = 0$<br>$x = \pu{2,5 mmol}$</div>
</div>
<p class="fragment fade-up">Les deux valeurs sont égales&nbsp;: $x_\text{max} = \pu{2,5 mmol}$.<br>Les deux réactifs sont limitants&nbsp;: <span class="imp">le mélange est stœchiométrique</span>.</p>

---

<p class="ask">Déterminer l'état final.</p>
<div class="fragment fade-up">
<table class="tav">
<tr class="eq"><th>État</th><th>Avancement<br>(mmol)</th><th><span style="color:#ffab40">I₂</span></th><th><i class="op">+</i>2 <span style="color:#62baff">S₂O₃²⁻</span></th><th><i class="op">⟶</i>2 <span style="color:#9be86a">I⁻</span></th><th><i class="op">+</i><span style="color:#ff9ed2">S₄O₆²⁻</span></th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td>2,5</td><td>5,0</td><td>0</td><td>0</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td>2,5 − <i>x</i></td><td>5,0 − 2<i>x</i></td><td>2<i>x</i></td><td><i>x</i></td></tr>
<tr><th>final</th><th><i>x</i><sub>max</sub> = 2,5</th><td class="nul">0</td><td class="nul">0</td><td>5,0</td><td>2,5</td></tr>
</table>
</div>
<p class="fragment fade-up">Il ne reste <span class="imp">que des produits</span>.</p>

---

<div class="sw" data-w="iode" data-sit="2"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Même mélange, mais il y a déjà $\pu{2,0 mmol}$ d'ions $\ce{S4O6^2-}$ au départ. L'avancement maximal est alors…`
    a1=`plus grand`
    a2=`plus petit`
    a3=`le même`
    a4=`nul`
    img="/avancement/q-iode4.svg" alt="2,5 mmol de diiode, 5,0 mmol d’ions thiosulfate et 2,0 mmol d’ions tétrathionate"
    bonne="3"
    expl=`Ce sont les <b>réactifs</b> qui fixent l'avancement maximal. Un produit déjà présent n'y change rien.` >}}

{{%note%}}
Conception visée : le produit déjà présent « compte » dans l'avancement, ou freine la transformation.
{{%/note%}}

---

<h3>Situation 4</h3>
<p class="ask">Quel est le nouvel état final&nbsp;?</p>
<div class="fragment fade-up">
<table class="tav">
<tr class="eq"><th>État</th><th>Avancement<br>(mmol)</th><th><span style="color:#ffab40">I₂</span></th><th><i class="op">+</i>2 <span style="color:#62baff">S₂O₃²⁻</span></th><th><i class="op">⟶</i>2 <span style="color:#9be86a">I⁻</span></th><th><i class="op">+</i><span style="color:#ff9ed2">S₄O₆²⁻</span></th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td>2,5</td><td>5,0</td><td>0</td><td>2,0</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td>2,5 − <i>x</i></td><td>5,0 − 2<i>x</i></td><td>2<i>x</i></td><td>2,0 + <i>x</i></td></tr>
<tr><th>final</th><th><i>x</i><sub>max</sub> = 2,5</th><td class="nul">0</td><td class="nul">0</td><td>5,0</td><td>4,5</td></tr>
</table>
</div>
<p class="fragment fade-up">Seule la quantité de $\ce{S4O6^2-}$ change&nbsp;: $2{,}0 + 2{,}5 = \pu{4,5 mmol}$.</p>

---

<div class="sw" data-w="iode" data-sit="3"></div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/avancement/p-outil.svg" alt="Un ordinateur affiche le graphe des quantités en fonction de l’avancement">
<span class="num">5</span>
<h2>Laisser l'ordinateur calculer</h2>
</div>

---

<div class="sw" data-w="outil"></div>

{{%note%}}
Coefficients et quantités initiales se modifient directement dans le tableau (point ou virgule). La transformation est supposée totale.
{{%/note%}}

---

<h3>Le même calcul en Python&nbsp;: les données</h3>

```python
import matplotlib.pyplot as plt

# coefficients stœchiométriques : aA A + aB B -> aC C + aD D
aA = 2
aB = 3
aC = 1
aD = 2

# quantités initiales (mol)
nA = 0.02
nB = 0.04
nC = 0.01
nD = 0
```

<p class="ask fragment fade-up">Quelle ligne de code donne l'avancement maximal&nbsp;?</p>

---

<h3>L'état final</h3>

```python
# avancement maximal : le plus petit des deux quotients
xmax = min(nA / aA, nB / aB)

# composition finale
print("xmax =", xmax, "mol")
print("A :", nA - aA * xmax, "mol")
print("B :", nB - aB * xmax, "mol")
print("C :", nC + aC * xmax, "mol")
print("D :", nD + aD * xmax, "mol")
```

<p class="petit fragment fade-up">Avec un tableur, la formule serait la même&nbsp;: <b class="imp">MIN</b>.</p>

{{%note%}}
Les réels sont arrondis par la machine : on peut lire 0.009999999999999998 au lieu de 0,01. On arrondit à l'affichage avec round(…, 4).
{{%/note%}}

---

<h3>Le graphe</h3>

```python
X = [0, xmax]      # deux points suffisent pour une droite

plt.plot(X, [nA, nA - aA * xmax], 'r-', label='nA')
plt.plot(X, [nB, nB - aB * xmax], 'b-', label='nB')
plt.plot(X, [nC, nC + aC * xmax], 'y-', label='nC')
plt.plot(X, [nD, nD + aD * xmax], 'g-', label='nD')
plt.grid(True)
plt.xlabel('x (mol)')
plt.ylabel('n (mol)')
plt.legend()
plt.show()
```

---

<p class="ask">Établir le tableau d'avancement qui correspond à ce graphe.</p>
<img class="dessin" style="width:800px" src="/avancement/graphe-python.svg" alt="Quantités en fonction de x : A de 0,02 à 0 ; B de 0,04 à 0,01 ; C de 0,01 à 0,02 ; D de 0 à 0,02, pour x allant de 0 à 0,01 mol">

---

<table class="tav">
<tr class="eq"><th>État</th><th>Avancement<br>(mol)</th><th>2 <span style="color:#ff7a66">A</span></th><th><i class="op">+</i>3 <span style="color:#62baff">B</span></th><th><i class="op">⟶</i>1 <span style="color:#ffd84d">C</span></th><th><i class="op">+</i>2 <span style="color:#9be86a">D</span></th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td>0,02</td><td>0,04</td><td>0,01</td><td>0</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td>0,02 − 2<i>x</i></td><td>0,04 − 3<i>x</i></td><td>0,01 + <i>x</i></td><td>2<i>x</i></td></tr>
<tr><th>final</th><th><i>x</i><sub>max</sub> = 0,01</th><td class="nul">0</td><td>0,01</td><td>0,02</td><td>0,02</td></tr>
</table>
<p class="fragment fade-up">Les quantités initiales se lisent sur l'axe vertical.<br>Les coefficients sont donnés par les <span class="imp">pentes</span>.</p>

{{%note%}}
Pente de A : (0 − 0,02)/0,010 = −2. Les pentes donnent les coefficients à un signe près.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<img src="/quantite/p-bilan.svg" alt="Trois mains levées qui montrent un, deux et trois doigts">
<span class="num">★</span>
<h2>Bilan</h2>
<p>On vote avec les doigts&nbsp;!</p>
</div>

---

{{< qcm-ciel
    q=`L'avancement s'exprime en…`
    a1=`mol`
    a2=`mol·L<sup>−1</sup>`
    a3=`%`
    a4=`il n'a pas d'unité`
    bonne="1"
    expl=`C'est un nombre de fois, compté en moles&nbsp;: il se combine aux quantités de matière dans les calculs.` >}}

---

{{< qcm-ciel
    q=`$\ce{N2 + 3 H2 -> 2 NH3}$<br>L'avancement vaut $\pu{2 mol}$. Quelle quantité de $\ce{H2}$ a été consommée&nbsp;?`
    a1=`$\pu{2 mol}$`
    a2=`$\pu{3 mol}$`
    a3=`$\pu{5 mol}$`
    a4=`$\pu{6 mol}$`
    bonne="4"
    expl=`$3\,x = 3 \times \pu{2 mol} = \pu{6 mol}$. Il s'est formé $2\,x = \pu{4 mol}$ de $\ce{NH3}$.` >}}

---

{{< qcm-ciel
    q=`$\ce{CH4 + 2 O2 -> CO2 + 2 H2O}$<br>On part de $\pu{5 mol}$ de $\ce{O2}$. Sa quantité au cours de la combustion s'écrit…`
    a1=`$5 - x$`
    a2=`$5 - 2\,x$`
    a3=`$5 + 2\,x$`
    a4=`$2\,x$`
    bonne="2"
    expl=`$\ce{O2}$ est un réactif&nbsp;: signe $-$. Son coefficient est 2.` >}}

---

{{< qcm-ciel
    q=`$\ce{4 Al + 3 O2 -> 2 Al2O3}$<br>Quelle quantité de $\ce{O2}$ rend le mélange stœchiométrique&nbsp;?`
    a1=`$\pu{3 mol}$`
    a2=`$\pu{6 mol}$`
    a3=`$\pu{8 mol}$`
    a4=`$\pu{10,7 mol}$`
    img="/avancement/q-al.svg" alt="8 mol d’aluminium et une quantité inconnue de dioxygène"
    bonne="2"
    expl=`$\dfrac{8}{4} = \dfrac{n}{3}$, donc $n = \pu{6 mol}$. Des quantités égales ne conviennent pas.` >}}

---

{{< qcm-ciel
    q=`$\ce{2 CO + O2 -> 2 CO2}$<br>Que vaut l'avancement maximal&nbsp;?`
    a1=`$\pu{1,0 mol}$`
    a2=`$\pu{1,5 mol}$`
    a3=`$\pu{2,0 mol}$`
    a4=`$\pu{3,0 mol}$`
    img="/avancement/q-co.svg" alt="3,0 mol de CO et 2,0 mol de dioxygène"
    bonne="2"
    expl=`$\dfrac{3{,}0}{2} = 1{,}5$ et $\dfrac{2{,}0}{1} = 2{,}0$&nbsp;: on garde la plus petite valeur. $\ce{CO}$ est limitant, bien qu'il soit le plus abondant.` >}}

---

{{< qcm-ciel
    q=`Même transformation, supposée totale. Que <span class="nb">contient</span> l'état final&nbsp;?`
    a1=`3,0&nbsp;mol de $\ce{CO2}$`
    a2=`3,0&nbsp;mol de $\ce{CO2}$ et 0,5&nbsp;mol de $\ce{O2}$`
    a3=`1,5&nbsp;mol de $\ce{CO2}$ et 0,5&nbsp;mol de $\ce{O2}$`
    a4=`5,0&nbsp;mol de $\ce{CO2}$`
    img="/avancement/q-co.svg" alt="3,0 mol de CO et 2,0 mol de dioxygène"
    bonne="2"
    expl=`$n(\ce{CO2}) = 2 \times 1{,}5 = \pu{3,0 mol}$ et $n(\ce{O2}) = 2{,}0 - 1{,}5 = \pu{0,5 mol}$.` >}}

---

{{< qcm-ciel
    q=`Quel est le réactif limitant&nbsp;?`
    a1=`A`
    a2=`B`
    a3=`C`
    a4=`D`
    img="/avancement/q-graphe.svg" alt="Quantités en fonction de l’avancement : A passe de 8 à 2 mol, B de 6 à 0 mol, C de 0 à 3 mol, D de 0 à 9 mol"
    bonne="2"
    expl=`C'est le réactif dont la quantité s'annule. C et D sont des produits&nbsp;: leurs quantités augmentent.` >}}

---

{{< qcm-ciel
    q=`Dans l'équation, quel est le coefficient de D&nbsp;?`
    a1=`1`
    a2=`2`
    a3=`3`
    a4=`9`
    img="/avancement/q-graphe.svg" alt="Quantités en fonction de l’avancement : A passe de 8 à 2 mol, B de 6 à 0 mol, C de 0 à 3 mol, D de 0 à 9 mol"
    bonne="3"
    expl=`D passe de 0 à 9&nbsp;mol quand $x$ passe de 0 à 3&nbsp;mol&nbsp;: la pente vaut 3.` >}}

---

{{< qcm-ciel
    q=`Tous les coefficients valent 1. Que dire de cette transformation&nbsp;?`
    a1=`elle est totale`
    a2=`elle n'est pas totale`
    a3=`elle est impossible`
    a4=`il manque des données`
    img="/avancement/q-ester.svg" alt="Au début, 1,0 mol de chaque réactif ; à la fin, 0,67 mol de produit"
    bonne="2"
    expl=`$x_\text{f} = \pu{0,67 mol}$, alors que $x_\text{max} = \pu{1,0 mol}$. Il reste 0,33&nbsp;mol de chaque réactif.` >}}

---

{{< qcm-ciel
    q=`Dans quel cas a-t-on $x_\text{f} \gt x_\text{max}$&nbsp;?`
    a1=`quand un produit est déjà présent`
    a2=`quand un réactif est en excès`
    a3=`quand le mélange est stœchiométrique`
    a4=`jamais`
    bonne="4"
    expl=`Au-delà de $x_\text{max}$, il faudrait une quantité négative de réactif limitant.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/avancement/">Retour au site</a>
