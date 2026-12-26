+++
title = "Incertitudes"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Cours commun à la première et à la terminale
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/incertitudes/ · Animations : static/js/premiere/incertitudes.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "incertitudes" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/incertitudes/hero.svg" alt="Une cible, des mesures empilées, un intervalle">
<h1>Incertitudes</h1>
<p class="sub">Un nombre, et à combien près</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/incertitudes/p-erreurs.svg" alt="Une cible et des impacts décalés">
<span class="num">1</span>
<h2>Jamais deux fois le même nombre</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On chronomètre trois fois <span class="nb">la même oscillation d'un pendule.</span> <span class="nb">Les trois durées seront…</span>`
    a1=`identiques`
    a2=`un peu différentes`
    a3=`de plus en plus justes`
    a4=`impossibles à prévoir`
    bonne="2"
    expl=`À vérifier tout de suite.` >}}

---

<div class="sw" data-w="chrono"></div>

{{%note%}}
Faire venir plusieurs élèves. Cliquer quand la bille passe devant le repère, puis au passage suivant dans le même sens. Cinq ou six mesures suffisent. Garder le mode « cinq oscillations » pour plus tard, ou pour la présentation sur la répétition des mesures.
{{%/note%}}

---

<p class="ask">Huit élèves cherchent la position <span class="nb">où l'image est la plus nette.</span></p>
<div><img class="dessin" style="width:980px" src="/incertitudes/serie.svg" alt="Huit distances entre 12,3 et 16,4 cm"></div>
<p class="fragment fade-up">Même lentille, même écran. <span class="nb">Quelle valeur annoncer&nbsp;?</span></p>

{{%note%}}
Distances lentille-écran pour un objet très éloigné : elles donnent la distance focale. Cette série sert dans toute la présentation.
{{%/note%}}

---

<h3>L'erreur de mesure</h3>
<div><img class="dessin" style="width:940px" src="/incertitudes/erreur.svg" alt="L’écart entre la valeur mesurée et la valeur vraie"></div>
<p class="fragment fade-up">On ne la connaît <span class="corr">jamais</span><span class="nb">&nbsp;: sinon, pourquoi mesurer&nbsp;?</span></p>

---

<div class="sw" data-w="cible"></div>

{{%note%}}
Faire jouer les deux curseurs. Faire nommer les quatre cas. Puis « cible cachée » : au laboratoire, on ne connaît pas le centre.
{{%/note%}}

---

<h3>Deux sortes d'erreurs</h3>
<table class="sy-t">
<tr><th></th><td>ce qu'elles font</td><td>si elles sont faibles</td></tr>
<tr><th>aléatoires</th><td><span class="corr">dispersent</span> les résultats</td><td>mesure <span class="corr">fidèle</span></td></tr>
<tr><th>systématiques</th><td><span class="corr">décalent</span> tous les résultats</td><td>mesure <span class="corr">juste</span></td></tr>
</table>

{{%note%}}
Aléatoires : réflexes, appréciation de la netteté, lecture entre deux graduations. Systématiques : balance mal tarée, zéro mal placé, chronomètre qui avance.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Une balance mal tarée affiche toujours <span class="nb">$\pu{3 g}$ de trop. Ses mesures sont…</span>`
    a1=`justes et fidèles`
    a2=`justes, pas fidèles`
    a3=`fidèles, pas justes`
    a4=`ni l'un ni l'autre`
    img="/incertitudes/q-cible.svg" alt="Des impacts groupés loin du centre"
    bonne="3"
    expl=`Bien groupées, et toutes fausses.` >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Avec cette même balance, <span class="nb">on pèse cent fois l'objet.</span> <span class="nb">Que découvre-t-on&nbsp;?</span>`
    a1=`le décalage de $\pu{3 g}$`
    a2=`la dispersion`
    a3=`les deux`
    a4=`rien`
    img="/incertitudes/q-cachee.svg" alt="Des impacts groupés, sans la cible"
    bonne="2"
    expl=`Répéter ne révèle jamais une erreur systématique.` >}}

{{%note%}}
Pour débusquer un décalage : changer d'appareil ou de méthode, ou mesurer un objet connu.
{{%/note%}}

---

<h3>L'incertitude-type $u(x)$</h3>
<div><img class="dessin" style="width:900px" src="/incertitudes/intervalle.svg" alt="Intervalle de x − u(x) à x + u(x)"></div>
<p class="fragment fade-up">Elle estime <span class="corr">la dispersion</span> des valeurs plausibles.</p>
<p class="fragment fade-up">Même <span class="corr">unité</span> que $x$.</p>

{{%note%}}
u comme uncertainty. L'intervalle n'est pas une certitude : la valeur vraie peut se trouver un peu au-delà.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/incertitudes/p-evaluer.svg" alt="Des mesures empilées">
<span class="num">2</span>
<h2>Plusieurs mesures : le type A</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On passe de 10 à 100 mesures. <span class="nb">L'écart-type des mesures…</span>`
    a1=`est divisé par 10`
    a2=`est divisé par 2`
    a3=`reste à peu près le même`
    a4=`tend vers zéro`
    bonne="3"
    expl=`Les expérimentateurs ne deviennent pas plus adroits.` >}}

---

<div class="sw" data-w="releve"></div>

{{%note%}}
Dix mesures, puis cent, puis encore cent. Vert : dispersion des mesures. Orange : ce que l'on ignore encore de la moyenne.
{{%/note%}}

---

<h3>Évaluation de type A</h3>
<div class="formule fragment fade-up">$u(\bar{x}) = \dfrac{s}{\sqrt{n}}$</div>
<ul>
<li class="fragment fade-up">$s$&nbsp;: écart-type expérimental</li>
<li class="fragment fade-up">$n$&nbsp;: nombre de mesures</li>
</ul>
<p class="fragment fade-up">Quatre fois plus de mesures&nbsp;: incertitude <span class="corr">deux fois plus petite</span>.</p>

---

<h3>Les huit distances</h3>
<div><img class="dessin" style="width:860px" src="/incertitudes/bandes.svg" alt="Les huit mesures, la bande ± s et la bande ± u"></div>
<p class="fragment fade-up"><span class="nb">$\bar{f'} = \pu{14,375 cm}$</span> &emsp; <span class="nb">$s = \pu{1,324 cm}$</span></p>
<p class="fragment fade-up">$u(f') = \dfrac{\pu{1,324}}{\sqrt{8}} =$ <span class="corr">$\pu{0,468 cm}$</span></p>

{{%note%}}
Faire le calcul à la calculatrice. Lire Sx ou s, pas σ.
{{%/note%}}

---

<h3>Pour en savoir plus</h3>
<div class="ca-choix in-choix">
<a href="/1spe/calculette/"><img src="/incertitudes/p-evaluer.svg" alt="">À la calculatrice</a>
<a href="/1spe/incertitudes-moyenne/"><img src="/incertitudes/p-moyenne.svg" alt="">Répéter&nbsp;: à quoi bon&nbsp;?</a>
<a href="/1spe/incertitudes-ecart-type/"><img src="/incertitudes/p-population.svg" alt="">Pourquoi <i>n</i>&nbsp;−&nbsp;1&nbsp;?</a>
</div>

{{%note%}}
Calculette : tutoriels TI, NumWorks et Casio.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="jaune" hidden></i>
<img src="/incertitudes/p-lecture.svg" alt="Une règle graduée">
<span class="num">3</span>
<h2>Une seule mesure : le type B</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On lit <span class="nb">$\pu{76 mm}$.</span> <span class="nb">Que peut-on affirmer&nbsp;?</span>`
    a1=`la tige mesure exactement $\pu{76 mm}$`
    a2=`elle mesure entre $75$ et $\pu{77 mm}$`
    a3=`elle mesure entre $75{,}5$ et $\pu{76,5 mm}$`
    a4=`rien`
    img="/incertitudes/q-regle.svg" alt="Le bout d’une tige entre deux graduations"
    bonne="3"
    expl=`Le bout est plus proche de 76 que de ses voisines.` >}}

---

<div class="sw" data-w="arrondi"></div>

{{%note%}}
Quelques tiges une par une, puis 200. L'histogramme est plat : aucune erreur n'est plus probable qu'une autre.
{{%/note%}}

---

<h3>Évaluation de type B</h3>
<div><img class="dessin" style="width:860px" src="/incertitudes/demi.svg" alt="Une demi-graduation de part et d’autre de la lecture"></div>
<div class="formule fragment fade-up">$u(x) = \dfrac{a}{\sqrt{3}}$</div>
<p class="fragment fade-up">$a$&nbsp;: <span class="corr">demi-étendue</span> de l'intervalle</p>

{{%note%}}
Écart-type d'une répartition uniforme de demi-largeur a. Démonstration sur la page de cours.
{{%/note%}}

---

<h3>Verrerie jaugée</h3>
<div class="cote">
<div>
<p class="fragment fade-up">$a$ = la <span class="corr">tolérance</span> gravée.</p>
<p class="fragment fade-up">$u(V) = \dfrac{\pu{0,030}}{\sqrt{3}} =$ <span class="corr">$\pu{0,018 mL}$</span></p>
</div>
<img src="/incertitudes/pipette.svg" alt="Une pipette jaugée et sa tolérance" style="width:500px">
</div>

{{%note%}}
Arrondi par excès : 0,0173 devient 0,018.
{{%/note%}}

---

<h3>Appareil numérique</h3>
<div><img class="dessin" style="width:720px" src="/incertitudes/affiche.svg" alt="Un multimètre affiche 124,46 V"></div>
<p class="fragment fade-up">Notice&nbsp;: <span class="nb">$a = 0{,}3\,\%$ de la lecture + 30 digits</span></p>
<p class="fragment fade-up"><span class="nb">$a = \pu{0,003} \times \pu{124,46} + 30 \times \pu{0,01} =$ <span class="corr">$\pu{0,67 V}$</span></span></p>
<p class="fragment fade-up">$u(U) = \dfrac{\pu{0,67}}{\sqrt{3}} =$ <span class="corr">$\pu{0,39 V}$</span></p>

{{%note%}}
Les centièmes affichés n'ont pas grand sens. Lire la notice : si elle donne directement une incertitude-type, ne pas diviser par racine de 3.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Pour mesurer $\pu{1,5 V}$, <span class="nb">le meilleur calibre est…</span>`
    a1=`$\pu{2 V}$`
    a2=`$\pu{20 V}$`
    a3=`$\pu{200 V}$`
    a4=`peu importe`
    bonne="1"
    expl=`Le digit y est le plus petit.` >}}

---

<div class="sw" data-w="multimetre"></div>

{{%note%}}
Comparer les trois calibres, puis monter la tension jusqu'à dépasser 2 V.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/incertitudes/p-angle.svg" alt="Un triangle rectangle">
<span class="num">4</span>
<h2>Un résultat calculé</h2>
</div>

{{%note%}}
Au programme de terminale. Les formules sont fournies aux élèves.
{{%/note%}}

---

<p class="ask"><span class="nb">$d = \pu{1,982 m}$,</span> <span class="nb">$u(d) = \pu{0,021 m}$</span><br><span class="nb">$\Delta t = \pu{0,51 s}$,</span> <span class="nb">$u(\Delta t) = \pu{0,10 s}$</span><br>Laquelle est la mieux mesurée&nbsp;?</p>
<p class="fragment fade-up">Des mètres et des secondes ne se comparent pas.<br>Des <span class="corr">pourcentages</span>, si.</p>
<p class="fragment fade-up">$\dfrac{u(d)}{d} =$ <span class="corr">$1{,}1\,\%$</span> &emsp; $\dfrac{u(\Delta t)}{\Delta t} =$ <span class="corr">$20\,\%$</span></p>

---

{{< qcm-ciel tag="À votre avis"
    q=`<span class="nb">$1{,}1\,\%$ sur la distance, $20\,\%$ sur la durée.</span> <span class="nb">Et sur la vitesse&nbsp;?</span>`
    a1=`environ $1\,\%$`
    a2=`environ $10\,\%$`
    a3=`environ $20\,\%$`
    a4=`plus de $30\,\%$`
    bonne="3"
    expl=`La plus grande l'emporte presque toujours.` >}}

---

<div class="sw" data-w="compo"></div>

{{%note%}}
Deux erreurs indépendantes se composent à angle droit. Partir de 9 % et 3 %, réduire la petite : presque rien ne change.
{{%/note%}}

---

<div><img class="dessin" style="width:820px" src="/incertitudes/domine.svg" alt="Les incertitudes relatives de la distance, de la durée et de la vitesse"></div>
<p class="fragment fade-up"><span class="nb">$v = \pu{3,89 m*s-1}$</span> &emsp; <span class="nb">$u(v) =$ <span class="corr">$\pu{0,76 m*s-1}$</span></span></p>
<p class="fragment fade-up">À améliorer en premier&nbsp;: <span class="corr">la durée</span>.</p>

---

<h3>Les deux formules</h3>
<p>Produit $X = YZ$ ou quotient $X = \dfrac{Y}{Z}$&nbsp;:</p>
<p class="fragment fade-up">$\dfrac{u(X)}{|X|} = \sqrt{\left(\dfrac{u(Y)}{Y}\right)^2 + \left(\dfrac{u(Z)}{Z}\right)^2}$</p>
<p class="fragment fade-up">Somme ou différence, $X = Y \pm Z$&nbsp;:</p>
<p class="fragment fade-up">$u(X) = \sqrt{u(Y)^2 + u(Z)^2}$</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/incertitudes/p-ecrire.svg" alt="14,38 et sa dernière décimale">
<span class="num">5</span>
<h2>Écrire le résultat</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`<span class="nb">$f' = \pu{14,375 cm}$ et $u(f') = \pu{0,468 cm}$.</span> <span class="nb">Combien de chiffres garder&nbsp;?</span>`
    a1=`tous`
    a2=`un ou deux pour $u$`
    a3=`trois pour chacun`
    a4=`le moins possible pour $f'$`
    bonne="2"
    expl=`L'incertitude est elle-même mal connue.` >}}

---

<div><img class="dessin" style="width:900px" src="/incertitudes/arrondi.svg" alt="14,375 devient 14,38 ; 0,468 devient 0,47"></div>
<ul>
<li class="fragment fade-up">$u$&nbsp;: un ou deux chiffres, <span class="corr">par excès</span></li>
<li class="fragment fade-up">valeur&nbsp;: <span class="corr">même dernière décimale</span></li>
<li class="fragment fade-up">une <span class="corr">unité</span></li>
</ul>

{{%note%}}
Par excès, pour ne pas annoncer mieux que ce que l'on sait.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`<span class="nb">$m = \pu{25,3047 g}$ et $u(m) = \pu{0,1127 g}$.</span> <span class="nb">On écrit…</span>`
    a1=`<span class="nb">$\pu{25,3 g}$ et $\pu{0,113 g}$</span>`
    a2=`<span class="nb">$\pu{25,30 g}$ et $\pu{0,12 g}$</span>`
    a3=`<span class="nb">$\pu{25,3047 g}$ et $\pu{0,12 g}$</span>`
    a4=`<span class="nb">$\pu{25,31 g}$ et $\pu{0,11 g}$</span>`
    bonne="2"
    expl=`Deux décimales pour les deux.` >}}

---

<h3>Et sans incertitude&nbsp;?</h3>
<div class="ca-choix in-choix">
<a href="/1spe/chiffres-significatifs/"><img src="/incertitudes/p-regles.svg" alt="">Chiffres significatifs</a>
</div>

{{%note%}}
Règles des chiffres significatifs et leur justification.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/incertitudes/p-comparer.svg" alt="Un intervalle à côté d’une référence">
<span class="num">6</span>
<h2>Comparer à une référence</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Quel résultat est compatible <span class="nb">avec la référence&nbsp;?</span>`
    a1=`A seulement`
    a2=`B seulement`
    a3=`les deux`
    a4=`aucun`
    img="/incertitudes/q-deuxmes.svg" alt="Deux résultats et une référence"
    bonne="1"
    expl=`B est plus près, mais son incertitude n'explique pas l'écart.` >}}

---

<h3>Compter en incertitudes-types</h3>
<div class="formule fragment fade-up">$z = \dfrac{|x - x_{\text{réf}}|}{u(x)}$</div>
<p class="fragment fade-up">$z \leqslant 2$&nbsp;: <span class="corr">compatible</span></p>
<p class="fragment fade-up">$z &gt; 2$&nbsp;: <span class="corr">incompatible</span>, chercher pourquoi</p>

{{%note%}}
Au-delà de 2, le hasard seul n'y arrive qu'environ une fois sur vingt.
{{%/note%}}

---

<p class="ask">Le fabricant annonce <span class="nb">$\pu{15,0 cm}$.</span> <span class="nb">Nos élèves se sont-ils trompés&nbsp;?</span></p>
<p class="fragment fade-up">$z = \dfrac{|\pu{14,38} - \pu{15,0}|}{\pu{0,47}} =$ <span class="corr">$1{,}3$</span></p>
<p class="fragment fade-up">Résultat <span class="corr">compatible</span> avec l'annonce du fabricant.</p>

---

<div class="sw" data-w="zscore"></div>

{{%note%}}
D'abord réduire l'incertitude sans changer la valeur : une meilleure mesure peut devenir incompatible. Puis augmenter l'incertitude : tout devient compatible.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/incertitudes/zscore.svg" alt="Trois résultats et leur écart à la référence"></div>

---

<p class="ask">2011&nbsp;: des neutrinos plus rapides que la lumière&nbsp;?</p>
<div><img class="dessin" style="width:820px" src="/incertitudes/neutrinos.svg" alt="Des neutrinos de Genève au Gran Sasso"></div>
<p class="fragment fade-up">$z = \dfrac{61}{10} \approx 6$&nbsp;: le hasard ne l'explique pas.</p>
<p class="fragment fade-up"><span class="corr">Erreur systématique</span><span class="nb">&nbsp;: une fibre optique mal branchée.</span></p>

{{%note%}}
Expérience OPERA. L'erreur a été trouvée quelques mois plus tard.
{{%/note%}}

---

<h3>Au bac&nbsp;: données ou à connaître&nbsp;?</h3>
<table class="sy-t">
<tr><th>formule</th><td>dans l'énoncé</td></tr>
<tr><th>incertitude composée</th><td><span class="corr">toujours donnée</span></td></tr>
<tr><th><span class="nb">écart à une référence</span></th><td><span class="corr">presque toujours rappelé</span></td></tr>
<tr><th>$\dfrac{a}{\sqrt{3}}$</th><td><span class="corr">donnée si besoin</span></td></tr>
<tr><th>$\dfrac{s}{\sqrt{n}}$</th><td><span class="corr">souvent rappelée, sans garantie</span></td></tr>
</table>
<p class="fragment fade-up">À savoir par cœur&nbsp;: <span class="corr">diviser $s$ par $\sqrt{n}$</span>.</p>

{{%note%}}
Le programme ne garantit une « formule fournie » que pour les incertitudes composées. Dans les sujets de spécialité avec une série de mesures, s/√n est souvent rappelée. La calculatrice donne s, jamais u.
{{%/note%}}

---

<h3>Pour en savoir plus</h3>
<div class="ca-choix in-choix">
<a href="/1spe/incertitudes-intervalle/"><img src="/incertitudes/p-segments.svg" alt="">Que dit l'intervalle&nbsp;?</a>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

{{< qcm-ciel
    q=`Dix élèves mesurent la même longueur. <span class="nb">$s = \pu{0,63 cm}$. Que vaut $u(\bar{x})$&nbsp;?</span>`
    a1=`$\pu{0,63 cm}$`
    a2=`$\pu{0,20 cm}$`
    a3=`$\pu{0,063 cm}$`
    a4=`$\pu{6,3 cm}$`
    bonne="2"
    expl=`$\dfrac{\pu{0,63}}{\sqrt{10}} = \pu{0,20 cm}$` >}}

---

{{< qcm-ciel
    q=`Un thermomètre est gradué <span class="nb">tous les $\pu{0,2 °C}$.</span> <span class="nb">L'incertitude-type de lecture vaut…</span>`
    a1=`$\pu{0,2 °C}$`
    a2=`$\pu{0,1 °C}$`
    a3=`$\pu{0,06 °C}$`
    a4=`$\pu{0,02 °C}$`
    bonne="3"
    expl=`$a = \pu{0,1 °C}$, puis $\dfrac{\pu{0,1}}{\sqrt{3}}$.` >}}

---

{{< qcm-ciel
    q=`La notice donne&nbsp;: <span class="nb">«&nbsp;incertitude-type&nbsp;: $0{,}5\,\%$ + 4 digits&nbsp;».</span> <span class="nb">L'écran affiche $\pu{28,02 V}$.</span>`
    a1=`$u = \pu{0,19 V}$`
    a2=`$u = \pu{0,11 V}$`
    a3=`$u = \pu{0,14 V}$`
    a4=`$u = \pu{4,2 V}$`
    bonne="1"
    expl=`$\pu{0,005} \times \pu{28,02} + 4 \times \pu{0,01}$, et rien à diviser&nbsp;: c'est déjà $u$.` >}}

{{%note%}}
0,1801 arrondi par excès : 0,19 ; un seul chiffre donnerait 0,2. Tiré d'un sujet de bac.
{{%/note%}}

---

{{< qcm-ciel
    q=`Pour déterminer $\rho = \dfrac{m}{V}$&nbsp;: <span class="nb">$0{,}2\,\%$ sur $m$ et $6\,\%$ sur $V$.</span> <span class="nb">Il faut améliorer…</span>`
    a1=`la balance`
    a2=`la mesure du volume`
    a3=`les deux`
    a4=`la calculatrice`
    bonne="2"
    expl=`Même une balance parfaite n'y changerait rien.` >}}

---

{{< qcm-ciel
    q=`Un programme affiche <span class="nb"><code>16.97888</code> et <code>0.96461</code>.</span> <span class="nb">Avec un chiffre pour $u$&nbsp;:</span>`
    a1=`$17$ et $1$`
    a2=`$16{,}98$ et $1$`
    a3=`$17{,}0$ et $0{,}9$`
    a4=`$16{,}97888$ et $1$`
    bonne="1"
    expl=`On arrondit $u$ d'abord, puis on aligne la valeur.` >}}

---

{{< qcm-ciel
    q=`<span class="nb">$g = \pu{9,74 m*s-2}$, $u(g) = \pu{0,02 m*s-2}$.</span> <span class="nb">La référence est $\pu{9,81 m*s-2}$.</span>`
    a1=`compatible, c'est très proche`
    a2=`compatible, $z = 0{,}07$`
    a3=`incompatible, $z = 3{,}5$`
    a4=`on ne peut rien dire`
    bonne="3"
    expl=`Une erreur systématique, ou une incertitude sous-estimée.` >}}

---

{{< qcm-ciel
    q=`Pour mieux mesurer un interfrange, <span class="nb">on peut…</span>`
    a1=`en mesurer plusieurs d'un coup`
    a2=`garder plus de décimales`
    a3=`rapprocher l'écran`
    a4=`mesurer deux fois le même`
    bonne="1"
    expl=`L'erreur de lecture se partage entre tous.` >}}

{{%/section%}}

---

{{< youtube-slide id="R6ogbpcuyH8" ratio="16x9" >}}

---

<h3>Pour aller plus loin</h3>
<div class="ca-choix in-choix">
<a href="/1spe/incertitudes-moyenne/"><img src="/incertitudes/p-moyenne.svg" alt="">Répéter&nbsp;: à quoi bon&nbsp;?</a>
<a href="/1spe/incertitudes-ecart-type/"><img src="/incertitudes/p-population.svg" alt="">Pourquoi <i>n</i>&nbsp;−&nbsp;1&nbsp;?</a>
<a href="/1spe/incertitudes-intervalle/"><img src="/incertitudes/p-segments.svg" alt="">Que dit l'intervalle&nbsp;?</a>
<a href="/1spe/chiffres-significatifs/"><img src="/incertitudes/p-regles.svg" alt="">Chiffres significatifs</a>
</div>

---

<i data-part="bilan" hidden></i>

<p><a class="bouton" href="https://coursphychi.github.io/1spe/incertitudes1spe/">Retour au site</a></p>


