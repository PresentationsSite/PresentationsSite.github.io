+++
title = "Mélanges"
outputs = ["Reveal"]
deck_css = "css/melanges.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Corps purs et mélanges » (2nde), modernisée sur le modèle de « Son », « Maths », « Atome » et « Électricité ».
  Style    : static/css/melanges.css (feuille propre : fond de gouttelettes, ambiance par partie, cartes, votes, widgets)
  Scripts  : static/js/son/core.js (votes aux doigts, boîte à outils, ambiance par partie)
             static/js/melanges/widgets.js (widgets) ; chargés par le shortcode melanges-scripts
  Widgets  : <div class="sw" data-w="heromel|echelle|lait|air|fusion|kofler|rho|chromato"></div>
             echelle, lait et air avancent avec les fragments .cpt de la diapo
  Votes    : shortcode qcm (touches 1-4 ou clic = un vote ; → = correction)
  Réponses : <span class="arr">→</span> puis <span class="fragment corr">…</span> (toujours en vert)
-->

<div class="hero">
<div class="sw" data-w="heromel"></div>
<h1>Corps purs et mélanges</h1>
<p class="sub">Une ou plusieurs espèces chimiques ?</p>
<p class="topics">échelles de description · homogène, hétérogène · identification · changement d'état · masse volumique · chromatographie</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="echelles" hidden></i>
<span class="num">01</span>
<h2>Les échelles de description<br>de la matière</h2>
<p>Ce que l'on voit, et ce qu'il y a dedans</p>
</div>

---

<h3>Deux échelles pour un verre d'eau</h3>

<p><span class="imp">Échelle macroscopique</span> <span class="fragment cpt">&nbsp;·&nbsp; <span class="imp" style="color:#b69cff">échelle microscopique</span></span></p>

<div class="sw" data-w="echelle"></div>

{{% note %}}
Est-ce qu'une loupe est suffisante ? Que faut-il ?
{{% /note %}}

---

<img class="photo" src="/mgmacromicro.png" alt="Bobines de magnésium (espèce chimique) et image au microscope électronique de ses atomes (entités chimiques), échelle 5 nm">

{{% note %}}
Le mot micro n'est pas vraiment adapté à la physique (plus à la biologie), mais on le garde quand même. On devrait plutôt dire l'échelle nano...
{{% /note %}}

---

<img class="photo" src="/tem.png" alt="Microscopes électroniques en transmission">

{{% note %}}
L'image des atomes de magnésium a été prise par ce genre de bêtes là : un microscope électronique en transmission. Prix : plusieurs millions d'euros.
{{% /note %}}

---

<div class="glass">
<p>À l'échelle microscopique,<br>on parle d'<span class="imp">entités chimiques</span>.</p>
</div>

<p class="fragment fade-up"><span class="ask">Exemples d'entités chimiques ?</span></p>

<ul>
<li class="fragment fade-up">les <b>atomes</b></li>
<li class="fragment fade-up">les <b>molécules</b> <span class="fragment"><span class="arr">→</span> <span class="corr">assemblages d'atomes</span></span></li>
<li class="fragment fade-up">les <b>ions</b> <span class="fragment"><span class="arr">→</span> <span class="corr">entités électriquement chargées</span></span></li>
</ul>

---

<div class="glass">
<p>À l'échelle macroscopique, on parle d'<span class="imp">espèce chimique</span> pour désigner une grande collection d'entités identiques.</p>
</div>

<p class="fragment fade-up">Exemple : l'espèce chimique eau est constituée<br>d'une multitude de molécules d'eau.</p>

{{% note %}}
Plus tard dans l'année, on apprendra à dénombrer cette multitude.
{{% /note %}}

---

<div class="carte savoir">
<span class="ct">Échelle macroscopique</span>
<p>Elle sert à la description globale d'un échantillon de matière.</p>
<p class="fragment fade-up">Certaines grandeurs (une grandeur est quelque chose de mesurable) ne peuvent être définies qu'à cette échelle.</p>
</div>

<p class="fragment fade-up"><span class="ask">Exemples ?</span><br><span class="fragment"><span class="arr">→</span> <span class="corr">la pression, la température,<br>la masse volumique</span></span></p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="melanges" hidden></i>
<span class="num">02</span>
<h2>Corps purs et mélanges</h2>
<p>Une ou plusieurs espèces, une ou plusieurs phases</p>
</div>

---

<div class="carte savoir">
<span class="ct">Définitions</span>
<p>Un <span class="imp">mélange</span> est un échantillon de matière constitué de <b>plusieurs espèces chimiques</b>,</p>
<p>par opposition à un <span class="imp">corps pur</span>, constitué d'<b>une seule espèce chimique</b>.</p>
</div>

---

<div class="rcard g">
<p>Un mélange est dit <span class="imp">homogène</span><br>s'il ne présente qu'<b>une seule phase</b><br>(pas de frontière).</p>
</div>

<p class="fragment fade-up"><span class="ask">Exemples ?</span><br><span class="fragment"><span class="arr">→</span> <span class="corr">eau salée, eau sucrée, sirop dilué, air…</span></span></p>

---

<div class="rcard r">
<p>Un mélange est dit <span class="imp">hétérogène</span><br>s'il présente <b>plusieurs phases</b><br>(présence de frontières).</p>
</div>

<p class="fragment fade-up"><span class="ask">Exemples ?</span><br><span class="fragment"><span class="arr">→</span> <span class="corr">eau et huile, eau boueuse, jus d'orange avec pulpe…</span></span></p>

---

{{< qcm
    q=`Le lait est-il un mélange homogène&nbsp;?`
    a1=`Oui`
    a2=`Non`
    a3=`Ça dépend de l'échelle d'observation`
    bonne="3"
    expl=`À l'œil nu, une seule phase ; au microscope, des gouttelettes de matière grasse dispersées dans l'eau.` >}}

---

<div class="carte methode">
<span class="ct">Attention</span>
<p>La frontière entre mélange homogène et mélange hétérogène peut dépendre de l'<b>échelle de description</b>.</p>
</div>

---

<h3>Le lait, à l'œil et au microscope</h3>

<p><span class="imp">À l'œil nu</span> <span class="fragment cpt">&nbsp;·&nbsp; <span class="imp" style="color:#ffc84a">au microscope</span></span></p>

<div class="sw" data-w="lait"></div>

{{% note %}}
Le lait est une émulsion naturelle (dispersion d'un liquide dans un autre avec lequel il ne se mélange pas, ici matière grasse et eau).
Que se passe-t-il quand on fait une vinaigrette ? Comment la stabiliser (moutarde ou jaune d'oeuf -> mayonnaise).
{{% /note %}}


---

<div class="carte piege">
<span class="ct">Attention</span>
<p>Au microscope, les dimensions observées (supérieures au micromètre environ) sont largement supérieures aux dimensions des entités : pour la physique, on est donc encore à l'<b>échelle macroscopique</b>&nbsp;!</p>
<p class="fragment fade-up">Le terme « microscopique » n'est donc pas vraiment adapté : on devrait plutôt dire <span class="imp">nanoscopique</span> (les dimensions des entités sont de l'ordre du nanomètre).</p>
</div>

---

{{< youtube-slide id="NoMeoMygVy0" ratio="4x3" >}}

{{% note %}}
La majorité du lait entier vendu en France a été "homogénéisé" procédé consistant à le faire passer à travers des buses à haute pression (de l'ordre de la centaine de bars). Le lait n'est alors toujours pas à proprement parler homogène mais la taille des globules de graisse a diminué (divisé par 3 environ) rendant l'émulsion plus stable (il n'y a pas de couche de graisse se formant en surface).
{{% /note %}}

---

<p><span class="ask">Une vinaigrette : homogène ou hétérogène ?</span></p>

<img class="photo moy" src="/vinaigrette.png" alt="Vinaigrette dans une cuillère en bois au-dessus d'une salade">

{{% note %}}
Qu'est-ce que c'est ?
Homogène ou hétérogène ?
Pourquoi on doit agiter vigoureusement ? Plus les gouttelettes sont fines et donc la dispersion grande, plus l'huile est longue à remonter à la surface.
Est-ce que c'est stable ? Pourquoi l'huile remonte ?
Comment stabiliser une vinaigrette ?
{{% /note %}}

---

{{< youtube-slide id="vKVaOnBsiPY" ratio="16x9" >}}

{{% note %}}
Mayonnaise. Homogène ou hétérogène ?
Comme le lait, ça dépend de l'échelle.
{{% /note %}}

---

{{< qcm
    q=`L'air est&nbsp;:`
    a1=`un corps pur`
    a2=`un mélange homogène`
    a3=`un mélange hétérogène`
    bonne="2"
    expl=`L'air contient plusieurs espèces chimiques (diazote, dioxygène…) et ne présente qu'une seule phase : c'est un mélange homogène.` >}}

---

<h3>Composition de l'air</h3>

<p><span class="ask">Quelle est la composition volumique approximative de l'air ?</span></p>

<p class="fragment cpt" style="display:none"></p>

<div class="sw" data-w="air"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="identif" hidden></i>
<span class="num">03</span>
<h2>Identifier<br>des espèces chimiques</h2>
<p>Mesures physiques et tests chimiques</p>
</div>

---

<div class="glass">
<p>Pour identifier des espèces chimiques dans un échantillon de matière, on peut procéder à des <span class="imp">mesures physiques</span> ou à des <span class="imp">tests chimiques</span>.</p>
</div>

---

<h3>Les tests chimiques à connaître</h3>

<ul>
<li class="fragment fade-up"><a href="../testschimiques/#/1">test de présence d'eau ($\ce{H2O}$)</a></li>
<li class="fragment fade-up"><a href="../testschimiques/#/2">test de présence de dihydrogène ($\ce{H2}$)</a></li>
<li class="fragment fade-up"><a href="../testschimiques/#/3">test de présence de dioxygène ($\ce{O2}$)</a></li>
<li class="fragment fade-up"><a href="../testschimiques/#/4">test de présence de dioxyde de carbone ($\ce{CO2}$)</a></li>
</ul>

---

<h3>Deux mesures physiques<br>pour identifier une espèce chimique</h3>

<ul>
<li class="fragment fade-up">la mesure d'une <span class="imp">température de changement d'état</span></li>
<li class="fragment fade-up">la mesure de la <span class="imp">masse volumique</span></li>
</ul>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="fusion" hidden></i>
<span class="num">04</span>
<h2>Température<br>de changement d'état</h2>
<p>Caractériser une espèce chimique… et sa pureté</p>
</div>

---

<div class="glass">
<p>Les températures de changement d'état, comme la <span class="imp">température de fusion</span> et la <span class="imp">température d'ébullition</span>, peuvent aider à identifier un corps pur en comparant aux températures répertoriées dans les <b>tables</b>.</p>
</div>

---

<h3>Quelques températures de fusion</h3>

<ul>
<li class="fragment fade-up">eau <span class="arr">→</span> <span class="fragment corr">0 °C</span></li>
<li class="fragment fade-up">cyclohexane <span class="arr">→</span> <span class="fragment corr">6 °C</span></li>
<li class="fragment fade-up">fer <span class="arr">→</span> <span class="fragment corr">1 535 °C</span></li>
<li class="fragment fade-up">ammoniac <span class="arr">→</span> <span class="fragment corr">−77 °C</span></li>
<li class="fragment fade-up">aspirine <span class="arr">→</span> <span class="fragment corr">135 °C</span></li>
</ul>

---

<div class="rcard b">
<p>La mesure de la température de changement d'état permet aussi de distinguer<br>un <b>corps pur</b> d'un <b>mélange</b>&nbsp;!</p>
</div>

---

<h3>Chauffer un solide jusqu'à sa fusion</h3>

<div class="sw" data-w="fusion"></div>

---

<p><span class="ask">Que peut-on remarquer ?</span></p>

<ul>
<li class="fragment fade-up">corps pur <span class="arr">→</span> <span class="fragment corr">température de changement d'état fixe (palier)</span></li>
<li class="fragment fade-up">mélange <span class="arr">→</span> <span class="fragment corr">changement d'état étalé sur une plage de températures</span></li>
<li class="fragment fade-up">fusion du mélange <span class="arr">→</span> <span class="fragment corr">elle commence plus bas que pour le corps pur</span></li>
</ul>

---

<div class="carte piege">
<span class="ct">Ébullition : deux précautions</span>
<p class="fragment fade-up">Les températures d'ébullition dépendent bien plus de la <b>pression</b> que les températures de fusion : l'eau bout à 85 °C en haut du mont Blanc, et à plus de 360 °C à 2 000 m de profondeur dans l'océan.</p>
<p class="fragment fade-up">La température d'ébullition d'un mélange n'est pas toujours plus faible que celle d'un corps pur : plus faible pour un mélange d'eau et d'éthanol, mais plus <b>forte</b> pour de l'eau salée.</p>
</div>

---

<div class="glass">
<p>En laboratoire, on peut utiliser le <span class="imp">banc Kofler</span> pour tenter d'identifier un solide et s'assurer de sa pureté.</p>
</div>

---

{{< youtube-slide id="GC3a6cMenUU" ratio="16x9" start="5">}}

---

<p class="alerte"><i class="fas fa-exclamation-triangle"></i><br>Pourquoi ne met-il<br>pas de gants ?</p>

---

<h3>Le banc Kofler</h3>

<div class="sw" data-w="kofler"></div>

{{% note %}}
Le banc est chauffé d'un côté seulement : sa température varie d'environ 50 °C à 260 °C. On dépose une traînée de poudre, elle fond là où le banc est plus chaud que sa température de fusion. On amène l'index sur le front de fusion et on lit la température. Comparer l'aspirine pure et l'aspirine impure.
{{% /note %}}

---

<div class="carte savoir">
<span class="ct">Pureté</span>
<p>Un corps pur possède un <b>point de fusion précis</b> (moins de 1 °C d'écart).</p>
<p class="fragment fade-up">Un produit comportant des impuretés a un <b>intervalle de fusion plus étalé</b>, à une température différente (inférieure) de celle du corps pur.</p>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="rho" hidden></i>
<span class="num">05</span>
<h2>Masse volumique</h2>
<p>Caractériser une espèce chimique par sa masse volumique</p>
</div>

---

<div class="glass">
<p>La <span class="imp">masse volumique</span> $\rho$ d'un échantillon de matière est sa masse par unité de volume : on l'obtient en divisant sa masse par son volume.</p>
</div>

<div class="fragment fade-up"><span class="formule">$\rho = \dfrac{m}{V}$</span></div>

<p class="fragment fade-up">Unité SI : $\pu{kg/m3}$</p>

---

<h3>Conversions</h3>

<ul>
<li class="fragment fade-up">1 $\pu{kg/L}$ = <span class="fragment corr">1</span> $\pu{kg/dm3}$ <span class="fragment">= <span class="fragment corr">$10^3$</span> $\pu{kg/m3}$</span></li>
<li class="fragment fade-up">1 $\pu{kg/L}$ = <span class="fragment corr">1</span> $\pu{t/m3}$</li>
<li class="fragment fade-up">1 $\pu{kg/L}$ = <span class="fragment corr">1</span> $\pu{g/mL}$ <span class="fragment">= <span class="fragment corr">1</span> $\pu{g/cm3}$</span></li>
</ul>

---

<div class="glass">
<p>La masse volumique d'un échantillon peut permettre de l'<b>identifier</b> en comparant aux valeurs répertoriées dans les <b>tables</b>.</p>
</div>

---

<h3>Identifier un liquide</h3>

<div class="sw" data-w="rho"></div>

{{% note %}}
Choisir un échantillon : la balance (tarée) donne la masse du liquide, l'éprouvette son volume. Faire calculer ρ = m / V avant de cliquer sur « ρ = m / V », puis identifier le liquide dans la table.
{{% /note %}}

---

<p><span class="ask">Quelle est la masse volumique de l'eau pure ?</span></p>

<p class="fragment fade-up">1 litre d'eau a une masse de <span class="fragment corr">1 kilogramme</span>.</p>

<div class="rcard b fragment fade-up">
<p>donc $\rho_{\text{eau}} =$ <span class="fragment corr">$\pu{1 kg/L}$</span></p>
<p class="fragment">soit $\rho_{\text{eau}} =$ <span class="fragment corr">$\pu{1000 kg/m3}$</span></p>
<p class="fragment">ou encore $\rho_{\text{eau}} =$ <span class="fragment corr">$\pu{1 g/cm3}$</span></p>
</div>

---

<p><span class="ask">Et la masse volumique approximative de l'air ?</span></p>

<div class="rcard g fragment fade-up">
<p>$\rho_{\text{air}} \approx$ <span class="fragment corr">$\pu{1 g/L}$</span></p>
<p class="fragment">soit $\rho_{\text{air}} \approx$ <span class="fragment corr">$\pu{1 kg/m3}$</span></p>
</div>

<p class="fragment fade-up">L'air est environ <b>1 000 fois</b> moins dense que l'eau.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="chromato" hidden></i>
<span class="num">06</span>
<h2>Chromatographie</h2>
<p>Séparer et identifier les constituants d'un mélange</p>
</div>

---

<div class="glass">
<p>Pour séparer et identifier les constituants d'un mélange en phase homogène, on peut utiliser une <span class="imp">chromatographie</span>.</p>
</div>

---

{{< youtube-slide id="lj5OWzhZSac" ratio="16x9" start="0:57" >}}

---

<div class="carte methode">
<span class="ct">Les témoins</span>
<p>Pour identifier les différents constituants du mélange, on dépose aussi des <span class="imp">témoins</span> (espèces chimiques pures connues).</p>
<p class="fragment fade-up">Si la tache d'un constituant monte à la même hauteur que celle d'un témoin, le constituant est probablement ce témoin.</p>
</div>

---

<h3>Une chromatographie sur couche mince</h3>

<div class="sw" data-w="chromato"></div>

{{% note %}}
Lancer l'élution puis sortir la plaque à temps : M contient A et C. Recommencer en laissant le solvant atteindre le haut de la plaque : les taches s'y entassent, on ne peut plus rien comparer.
{{% /note %}}

---

<p><span class="ask">Pourquoi l'identification n'est-elle possible que si on enlève la plaque de la cuve avant que le solvant n'atteigne le haut de la plaque ?</span></p>

<p class="fragment fade-up"><span class="fragment"><span class="arr">→</span> <span class="corr">Sinon, toutes les espèces finissent par arriver en haut de la plaque : leurs taches se rejoignent et on ne peut plus comparer leurs hauteurs.</span></span></p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<span class="num">★</span>
<h2>Bilan</h2>
<p>6 questions pour vérifier ce que l'on a retenu</p>
</div>

---

{{< qcm
    q=`À l'échelle microscopique, on parle&nbsp;:`
    a1=`d'espèces chimiques`
    a2=`d'entités chimiques`
    a3=`de phases`
    a4=`de masse volumique`
    bonne="2"
    expl=`Atomes, molécules et ions sont des entités chimiques ; une espèce chimique est une grande collection d'entités identiques.` >}}

---

{{< qcm
    q=`Un mélange homogène est un mélange&nbsp;:`
    a1=`constitué d'une seule espèce chimique`
    a2=`qui ne présente qu'une seule phase`
    a3=`qui présente plusieurs phases`
    a4=`qui est un corps pur`
    bonne="2"
    expl=`Homogène : une seule phase, pas de frontière. Il contient pourtant plusieurs espèces chimiques.` >}}

---

{{< qcm
    q=`Pendant la fusion d'un corps pur, la température&nbsp;:`
    a1=`augmente`
    a2=`diminue`
    a3=`reste constante`
    a4=`augmente puis diminue`
    bonne="3"
    expl=`C'est le palier de fusion. Pour un mélange, la température continue d'augmenter pendant la fusion.` >}}

---

{{< qcm
    q=`Un liquide de volume $V = \pu{50 mL}$ a une masse $m = \pu{39,5 g}$. Sa masse volumique vaut&nbsp;:`
    a1=`$\pu{0,79 g/mL}$`
    a2=`$\pu{1,27 g/mL}$`
    a3=`$\pu{1975 g/mL}$`
    a4=`$\pu{89,5 g/mL}$`
    bonne="1"
    expl=`C'est l'éthanol : $\rho = \dfrac{m}{V} = \dfrac{\pu{39,5 g}}{\pu{50 mL}} = \pu{0,79 g/mL}$.` >}}

---

{{< qcm
    q=`$\pu{1 g/cm3}$ correspond à&nbsp;:`
    a1=`$\pu{1 kg/m3}$`
    a2=`$\pu{10 kg/m3}$`
    a3=`$\pu{1000 kg/m3}$`
    a4=`$\pu{1000000 kg/m3}$`
    bonne="3"
    expl=`C'est la masse volumique de l'eau : $\pu{1 g/cm3} = \pu{1 kg/L} = \pu{1 kg/dm3} = \pu{10^3 kg/m3}$.` >}}

---

{{< qcm
    q=`Une tache du mélange M monte aussi haut que celle du témoin B. Donc&nbsp;:`
    a1=`M contient sans doute B`
    a2=`M est un corps pur`
    a3=`B est un mélange`
    a4=`M ne contient pas B`
    bonne="1"
    expl=`Deux taches à la même hauteur : probablement la même espèce chimique.` >}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/melanges/">Retour au site</a>

{{< melanges-scripts >}}
