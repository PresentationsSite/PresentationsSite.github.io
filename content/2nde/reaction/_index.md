+++
title = "Réaction chimique"
outputs = ["Reveal"]
deck_css = "css/reaction.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « La réaction chimique » (2nde), modernisée sur le modèle de « Les changements d'état », « La mole » et « Mouvement ».
  Style    : static/css/reaction.css (feuille propre : fond « paillasse », ambiance par partie, cartes, votes, widgets)
  Scripts  : static/js/son/core.js (votes aux doigts, boîte à outils, ambiance par partie)
             static/js/reaction/widgets.js (widgets, dont plusieurs viennent de la page de cours 2nde/cours/reaction)
             chargés par le shortcode reaction-scripts
  Widgets  : <div class="sw" data-w="herobal|ballons|chaux|bbt|limite|effet|thermo"></div>
             ballons : data-r="bic|mg" et data-m="avant|apres|recap" · limite : data-r="sandwich|propane|alu" · effet : data-e="exo|endo|ath"
             chaux et ballons (recap) avancent avec les fragments .cpt de la diapo
  Équations à équilibrer : shortcode ajuster (▲ ▼ pour essayer, → pour la solution)
  Images   : static/reaction/ (image d'origine allégée)
  Votes    : shortcode qcm (touches 1-4 ou clic = un vote ; → = correction)
  Couleurs : <span class="reactif">, <span class="produit">, <span class="limitant">, <span class="endo">, <span class="exo">
  Réponses : <span class="fragment"><span class="arr">→</span> <span class="corr">…</span></span> (toujours en vert)
-->

<div class="hero">
<div class="sw" data-w="herobal"></div>
<h1>La réaction chimique</h1>
<p class="sub">Modéliser une transformation chimique</p>
<p class="topics">réactifs · produits · réactif limitant · équation de réaction · effets thermiques</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="bicarbonate" hidden></i>
<span class="num">01</span>
<h2>Du bicarbonate dans du vinaigre</h2>
<p>Première transformation</p>
</div>

---

<p>On verse de l'<span class="imp">hydrogénocarbonate de sodium</span> (bicarbonate de soude) dans une solution d'<span class="imp">acide éthanoïque</span> (vinaigre), en variant la masse de poudre.</p>

{{% note %}}
Expérience décrite sur ce site : https://uwaterloo.ca/chem13-news-magazine/december-2015-january-2016/activities/sharing-chemistry-community-limiting-and-excess-reagents
{{% /note %}}

---

<h3>Le montage</h3>

<div class="sw" data-w="ballons" data-r="bic" data-m="avant"></div>

---

<p class="ask">Que va-t-on observer&nbsp;?</p>

---

{{< youtube-slide id="r3xXKiFdUdU" ratio="16x9" start="312" >}}

---

<h3>Résultat</h3>

<div class="sw" data-w="ballons" data-r="bic" data-m="apres"></div>

---

<p class="ask">Comment prouver que le gaz produit est du dioxyde de carbone $\ce{CO2 (g)}$&nbsp;?</p>

<div class="sw" data-w="chaux" style="margin-top:.5em"></div>

<p><span class="fragment cpt"><span class="arr">→</span> <span class="corr">avec de l'eau de chaux</span></span></p>

---

<p>En testant l'acidité des solutions, on se rend compte que&nbsp;:</p>

<ul>
<li class="fragment fade-up">les solutions 1 à 3 sont de moins en moins acides&nbsp;;</li>
<li class="fragment fade-up">les solutions 4 à 6 ne sont plus acides du tout (elles sont basiques).</li>
</ul>

---

<div class="carte trans">
<span class="ct">Définition</span>
<p>Une <span class="imp">transformation chimique</span> est une transformation au cours de laquelle des espèces chimiques sont <span class="reactif">consommées</span> et d'autres sont <span class="produit">produites</span>.</p>
</div>

---

<p>Les signes d'une transformation chimique peuvent être&nbsp;:</p>

<ul>
<li class="fragment fade-up">un changement de couleur,</li>
<li class="fragment fade-up">l'apparition ou la disparition d'un solide,</li>
<li class="fragment fade-up">un dégagement gazeux,</li>
<li class="fragment fade-up">un dégagement de chaleur,</li>
<li class="fragment fade-up">une odeur,</li>
<li class="fragment fade-up">etc.</li>
</ul>

---

{{< qcm
    q=`Lequel de ces phénomènes est une transformation chimique&nbsp;?`
    a1=`La glace qui fond`
    a2=`Le sucre qui se dissout dans l'eau`
    a3=`Le bois qui brûle`
    a4=`L'eau qui s'évapore`
    bonne="3"
    expl=`Seule la combustion produit de nouvelles espèces chimiques (dioxyde de carbone, eau…). Les autres sont des transformations physiques.` >}}

---

<p class="ask">La transformation étudiée est-elle une transformation chimique&nbsp;?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">oui</span></span></p>

<p class="fragment fade-up">Les indices sont&nbsp;:</p>

<ul>
<li class="fragment fade-up corr">la disparition totale ou partielle de l'hydrogénocarbonate de sodium,</li>
<li class="fragment fade-up corr">le dégagement gazeux,</li>
<li class="fragment fade-up corr">le changement d'acidité.</li>
</ul>

---

<div class="carte reac">
<span class="ct">Définition</span>
<p>Les <span class="reactif">réactifs</span> sont les espèces chimiques dont la quantité de matière <b>diminue</b> lors d'une transformation chimique.</p>
</div>

---

<p class="ask">Quels sont les réactifs de la transformation chimique étudiée&nbsp;?</p>

<ul class="reac-l">
<li class="fragment fade-up corr">acide éthanoïque</li>
<li class="fragment fade-up corr">hydrogénocarbonate de sodium</li>
</ul>

---

<div class="carte prod">
<span class="ct">Définition</span>
<p>Les <span class="produit">produits</span> sont les espèces chimiques dont la quantité de matière <b>augmente</b> lors d'une transformation chimique.</p>
</div>

---

<p class="ask">Citer un produit de la transformation chimique étudiée.</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">le dioxyde de carbone</span></span></p>

---

<div class="carte lim">
<span class="ct">Définition</span>
<p>Un <span class="limitant">réactif limitant</span> est un réactif qui <b>disparaît entièrement</b> lors de la transformation chimique, mettant ainsi fin à la transformation.</p>
</div>

<p class="fragment fade-up petit" style="margin-top:1em"><u>Rq</u>&nbsp;: la transformation doit être totale pour que la notion de réactif limitant ait un sens.</p>

---

<p class="ask">Quel est le réactif limitant pour chacune des expériences&nbsp;?</p>

<ul class="lim-l">
<li class="fragment fade-up">Transformations 1 à 3&nbsp;: <span class="fragment corr">l'hydrogénocarbonate de sodium</span></li>
<li class="fragment fade-up">Transformations 4 à 6&nbsp;: <span class="fragment corr">l'acide éthanoïque</span></li>
</ul>

---

<h3>Approche quantitative</h3>

<p>Calculer les quantités de matière des deux réactifs pour chacune des expériences.</p>

<div class="carte methode fragment fade-up">
<span class="ct">Données</span>
<p>Masse d'une entité&nbsp;: $m_{\ce{NaHCO3}} = \pu{1,4E-22 g}$ et $m_{\ce{CH3COOH}} = \pu{1,0E-22 g}$</p>
<p>Le vinaigre utilisé est une solution à 5&nbsp;% d'acide éthanoïque&nbsp;: pour 100&nbsp;g de solution, il y a 5&nbsp;g de $\ce{CH3COOH}$.</p>
<p>$\rho_{\text{vinaigre}} \approx \rho_{\text{eau}}$</p>
</div>

---

<h3>L'hydrogénocarbonate de sodium</h3>

<p>1<sup>re</sup> expérience&nbsp;: $m = \pu{2,0 g}$</p>

<div class="correction">
<p class="phrase fragment">Nombre d'entités&nbsp;:</p>
<p class="cal"><span class="fragment">$N = \dfrac{m}{m_{\ce{NaHCO3}}}$</span> <span class="fragment">$= \dfrac{\pu{2,0 g}}{\pu{1,4E-22 g}}$</span> <span class="fragment">$\approx \pu{1,4E22}$</span></p>
<p class="phrase fragment">Quantité de matière&nbsp;:</p>
<p class="cal"><span class="fragment">$n = \dfrac{N}{N_A}$</span> <span class="fragment">$= \dfrac{\pu{1,4E22}}{\pu{6,02E23 mol-1}}$</span> <span class="fragment">$\approx \pu{24 mmol}$</span></p>
</div>

---

<h3>Pour les six expériences</h3>

<table class="tbl exp">
<tr><th>expérience</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>masse</td><td>2,0&nbsp;g</td><td>4,0&nbsp;g</td><td>6,0&nbsp;g</td><td>8,0&nbsp;g</td><td>10&nbsp;g</td><td>12&nbsp;g</td></tr>
<tr><td class="reactif">$n_{\ce{NaHCO3}}$ (mmol)</td><td><span class="fragment corr">24</span></td><td><span class="fragment corr">47</span></td><td><span class="fragment corr">71</span></td><td><span class="fragment corr">95</span></td><td><span class="fragment corr">120</span></td><td><span class="fragment corr">140</span></td></tr>
</table>

---

<h3>L'acide éthanoïque</h3>

<p class="fragment fade-up">La masse volumique du vinaigre est proche de celle de l'eau&nbsp;: les $\pu{100 mL}$ de l'expérience ont une masse d'environ <span class="fragment corr">$\pu{100 g}$</span>.</p>

<p class="fragment fade-up">Mais il n'y a que 5&nbsp;% d'acide éthanoïque dans ces $\pu{100 g}$, soit environ <span class="fragment corr">$\pu{5,0 g}$</span>.</p>

<p class="fragment fade-up">Cela représente $n_{\ce{CH3COOH}} \approx$ <span class="fragment corr">$\pu{83 mmol}$</span>.</p>

---

<p>Mesurer la masse de dioxyde de carbone produit permet de déduire $n_{\ce{CO2}\text{ produit}}$.</p>

<p class="ask fragment fade-up" style="margin-top:1.2em">Comment mesure-t-on la masse de dioxyde de carbone produit dans l'expérience de la vidéo&nbsp;?</p>

---

<h3>Peser avant, peser après</h3>

<ul>
<li class="fragment fade-up"><span class="corr">Au début&nbsp;: erlenmeyer + vinaigre + ballon + poudre</span> &nbsp;<span class="arr">→</span> $m_{\text{début}}$</li>
<li class="fragment fade-up"><span class="corr">À la fin&nbsp;: erlenmeyer + mélange réactionnel + ballon vide</span> &nbsp;<span class="arr">→</span> $m_{\text{fin}}$</li>
</ul>

<p class="fragment fade-up">La masse qui manque est celle du dioxyde de carbone échappé&nbsp;:</p>

<p class="fragment fade-up"><span class="formule">$m_{\ce{CO2}} = m_{\text{début}} - m_{\text{fin}}$</span></p>

{{% note %}}
La masse se conserve : seul le dioxyde de carbone s'est échappé, la masse « manquante » est donc la sienne.

Pourquoi vider le ballon ? Gonflé, il subit la poussée d'Archimède de l'air : la balance indiquerait une masse trop faible, et la différence ne donnerait pas la masse du gaz.
{{% /note %}}

---

<h3>Dioxyde de carbone produit</h3>

<table class="tbl exp">
<tr><th>ballon</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td class="produit">$n_{\ce{CO2}}$ (mmol)</td><td><span class="fragment corr">24</span></td><td><span class="fragment corr">47</span></td><td><span class="fragment corr">71</span></td><td><span class="fragment corr">83</span></td><td><span class="fragment corr">83</span></td><td><span class="fragment corr">83</span></td></tr>
</table>

---

<h3>Récapitulatif</h3>

<div class="sw" data-w="ballons" data-r="bic" data-m="recap"></div>

<span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

---

<p class="ask">Lorsque l'hydrogénocarbonate de sodium est limitant, quelle relation a-t-on entre la quantité de matière d'hydrogénocarbonate de sodium consommé et la quantité de matière de dioxyde de carbone produit&nbsp;?</p>

<p class="fragment fade-up corr" style="margin-top:.8em">$n_{\ce{NaHCO3}\text{ consommé}} \approx n_{\ce{CO2}\text{ produit}}$</p>

<p class="ask fragment fade-up" style="margin-top:1.4em">Et lorsque c'est l'acide éthanoïque qui est limitant&nbsp;?</p>

<p class="fragment fade-up corr" style="margin-top:.8em">$n_{\ce{CH3COOH}\text{ consommé}} \approx n_{\ce{CO2}\text{ produit}}$</p>

---

<p>La notion de <span class="imp">réaction chimique</span> modélise tout ce qu'on a vu jusque-là et le résume dans l'<span class="imp">équation de la réaction</span>.</p>

<p class="fragment fade-up" style="margin-top:1em">Ici, on a&nbsp;:</p>

<div class="eqr longue fragment fade-up">$\ce{NaHCO3 (s) + CH3COOH (aq)}$<span class="p">$\longrightarrow \ce{CO2 (g) + Na+ (aq) + H2O (\ell) + CH3COO- (aq)}$</span></div>

---

<h3>Lire l'équation</h3>

<div class="eqr longue">$\ce{NaHCO3 (s) + CH3COOH (aq)}$<span class="p">$\longrightarrow \ce{CO2 (g) + Na+ (aq) + H2O (\ell) + CH3COO- (aq)}$</span></div>

<p class="fragment fade-up" style="margin-top:1em"><b>Une mole</b> d'hydrogénocarbonate de sodium réagit avec <b>une mole</b> d'acide éthanoïque…</p>

<p class="fragment fade-up">… pour donner <b>une mole</b> de dioxyde de carbone, <b>une mole</b> d'ions sodium, <b>une mole</b> d'eau et <b>une mole</b> d'ions éthanoate.</p>

{{% note %}}
Je dis une mole mais ça pourrait être n'importe quelle quantité du moment que les proportions relatives sont respectées.
{{% /note %}}

---

<p>Deux règles président à l'établissement d'une équation de réaction&nbsp;:</p>

<div class="regle fragment fade-up">
<span class="rb">la conservation des <b>éléments</b></span>
</div>

<div class="regle fragment fade-up">
<span class="rb">la conservation de la <b>charge</b></span>
</div>

---

<h3>Vérification</h3>

<div class="eqr longue">$\ce{NaHCO3 (s) + CH3COOH (aq)}$<span class="p">$\longrightarrow \ce{CO2 (g) + Na+ (aq) + H2O (\ell) + CH3COO- (aq)}$</span></div>

<table class="tbl exp" style="margin-top:1em">
<tr><th></th><th>Na</th><th>H</th><th>C</th><th>O</th><th>charge</th></tr>
<tr><td class="reactif">réactifs</td><td><span class="fragment" data-fragment-index="1">1</span></td><td><span class="fragment" data-fragment-index="2">1 + 4 = 5</span></td><td><span class="fragment" data-fragment-index="3">1 + 2 = 3</span></td><td><span class="fragment" data-fragment-index="4">3 + 2 = 5</span></td><td><span class="fragment" data-fragment-index="5">0</span></td></tr>
<tr><td class="produit">produits</td><td><span class="fragment corr" data-fragment-index="1">1</span></td><td><span class="fragment corr" data-fragment-index="2">2 + 3 = 5</span></td><td><span class="fragment corr" data-fragment-index="3">1 + 2 = 3</span></td><td><span class="fragment corr" data-fragment-index="4">2 + 1 + 2 = 5</span></td><td><span class="fragment corr" data-fragment-index="5">+1 − 1 = 0</span></td></tr>
</table>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="magnesium" hidden></i>
<span class="num">02</span>
<h2>Du magnésium dans un acide</h2>
<p>Deuxième transformation</p>
</div>

---

<p>On verse une certaine masse de poudre de <span class="imp">magnésium</span> dans une solution d'<span class="imp">acide chlorhydrique</span>.</p>

{{% note %}}
Expérience décrite sur ce site : https://www.colorado.edu/lab/lecture-demo-manual/general-reactions/s115-stoichiometry-limiting-reagents-mg-hcl
{{% /note %}}

---

{{< youtube-slide id="9oZZwdWvChw" ratio="4x3" start="95" >}}

---

<h3>Un indicateur coloré&nbsp;: le BBT</h3>

<div class="sw" data-w="bbt"></div>

---

<h3>Résultat</h3>

<div class="sw" data-w="ballons" data-r="mg" data-m="apres"></div>

---

<p>Le gaz dégagé est cette fois&#8209;ci du dihydrogène $\ce{H2 (g)}$.</p>

<p class="ask">Quel test aurait-on pu faire pour l'identifier&nbsp;?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">approcher une flamme&nbsp;: une légère détonation se produit</span></span></p>

---

{{< youtube-slide id="yMqYQKMmd3U" ratio="16x9" >}}

---

<video class="film" style="width:960px;aspect-ratio:16/9" data-src="/boom1.mp4" data-autoplay playsinline controls></video>

---

<video class="film" style="height:620px;aspect-ratio:9/16" data-src="/boom2.mp4" data-autoplay playsinline controls></video>

---

<h3>Les espèces chimiques présentes</h3>

<div class="split fin2">
<div>
<p>Au début&nbsp;:</p>
<ul>
<li>$\ce{H3O+ (aq)}$</li>
<li>$\ce{Cl- (aq)}$</li>
<li>$\ce{H2O (\ell)}$</li>
<li>$\ce{Mg (s)}$</li>
</ul>
</div>
<div>
<p class="fragment">À la fin&nbsp;:</p>
<ul class="fin">
<li class="fragment">$\ce{H3O+ (aq)}$ <small>n° 1 et 2 seulement</small></li>
<li class="fragment">$\ce{Cl- (aq)}$ <small>autant qu'au départ</small></li>
<li class="fragment">$\ce{H2O (\ell)}$ <small>plus qu'au départ</small></li>
<li class="fragment">$\ce{Mg (s)}$ <small>n° 4 seulement</small></li>
<li class="fragment">$\ce{Mg^2+ (aq)}$</li>
<li class="fragment">$\ce{H2 (g)}$</li>
</ul>
</div>
</div>

---

<p>L'ion chlorure $\ce{Cl- (aq)}$ n'est ni un réactif, ni un produit.</p>

<p>Il ne participe pas à la réaction.</p>

<p class="fragment fade-up" style="margin-top:1em">On parle d'<span class="corr">espèce spectatrice</span>.</p>

---

<div class="split">
<div>
<h3 class="reactif">Réactifs</h3>
<ul class="reac-l">
<li class="fragment fade-up">$\ce{H3O+ (aq)}$</li>
<li class="fragment fade-up">$\ce{Mg (s)}$</li>
</ul>
</div>
<div>
<h3 class="produit">Produits</h3>
<ul class="prod-l">
<li class="fragment fade-up">$\ce{H2 (g)}$</li>
<li class="fragment fade-up">$\ce{Mg^2+ (aq)}$</li>
<li class="fragment fade-up">$\ce{H2O (\ell)}$</li>
</ul>
</div>
</div>

---

<p class="ask">Quel est le réactif limitant&nbsp;?</p>

<ul class="lim-l">
<li class="fragment fade-up">Expériences 1, 2 et 3&nbsp;: <span class="fragment corr">$\ce{Mg (s)}$</span></li>
<li class="fragment fade-up">Expériences 3 et 4&nbsp;: <span class="fragment corr">$\ce{H3O+ (aq)}$</span></li>
</ul>

---

<p class="ask">L'expérience 3 est particulière. Pourquoi&nbsp;?</p>

<p class="fragment fade-up corr">Les deux réactifs ont été entièrement consommés. Ils sont donc tous les deux limitants.</p>

<p class="fragment fade-up" style="margin-top:1em">On dit qu'ils sont en <span class="limitant">proportions stœchiométriques</span> (car leurs proportions respectent la stœchiométrie de la réaction).</p>

---

<h3>Détermination de la stœchiométrie</h3>

<table class="tbl exp">
<tr><th>ballon</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
<tr><td class="produit">$n_{\ce{H2}}$ (mmol)</td><td><span class="fragment corr">13</span></td><td><span class="fragment corr">25</span></td><td><span class="fragment corr">50</span></td><td><span class="fragment corr">50</span></td></tr>
</table>

---

<h3>Récapitulatif</h3>

<div class="sw" data-w="ballons" data-r="mg" data-m="recap"></div>

<span class="fragment etape cpt"></span><span class="fragment etape cpt"></span>

---

<p class="ask">Quelle est la relation entre $n_{\ce{H2}\text{ produit}}$ et $n_{\ce{Mg}\text{ consommé}}$ lorsque le magnésium est limitant&nbsp;?</p>

<p class="fragment fade-up corr" style="margin-top:.8em">$n_{\ce{H2}\text{ produit}} = n_{\ce{Mg}\text{ consommé}}$</p>

<p class="ask fragment fade-up" style="margin-top:1.3em">Et entre $n_{\ce{H2}\text{ produit}}$ et $n_{\ce{H3O+}\text{ consommé}}$ lorsque l'ion oxonium est limitant&nbsp;?</p>

<p class="fragment fade-up corr" style="margin-top:.8em">$n_{\ce{H2}\text{ produit}} = \dfrac{1}{2}\,n_{\ce{H3O+}\text{ consommé}}$</p>

---

<p>Donc, pour <b>1</b> mole de $\ce{H2 (g)}$ produite,</p>

<p class="fragment fade-up">il y a <b>1</b> mole de $\ce{Mg (s)}$</p>

<p class="fragment fade-up">et <span class="fragment limitant" style="font-size:1.3em">2</span> moles de $\ce{H3O+ (aq)}$ consommées&nbsp;!</p>

---

<p>L'équation de la réaction modélisant tout ça s'écrit&nbsp;:</p>

<div class="eqr moy fragment fade-up">$\ce{Mg (s) + {\color{#ff8ac6}2} H3O+ (aq) -> Mg^2+ (aq) + H2 (g) + 2 H2O (\ell)}$</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="ajuster" hidden></i>
<span class="num">03</span>
<h2>Équilibrer une équation de réaction</h2>
<p>Autant d'atomes et de charges de chaque côté</p>
</div>

---

<h3>Rappel</h3>

<p>On doit avoir&nbsp;:</p>

<ul>
<li class="fragment fade-up">conservation des <b>éléments</b></li>
<li class="fragment fade-up">conservation de la <b>charge</b></li>
</ul>

<div class="carte piege fragment fade-up" style="margin-top:1em">
<p>Seuls les nombres placés <b>devant</b> les formules peuvent changer, jamais les formules elles-mêmes.</p>
</div>

{{% note %}}
Les entités dessinées dans les diapos suivantes ne servent qu'à compter les atomes : l'équation est un bilan à l'échelle macroscopique, elle ne décrit pas ce qui se passe entre les entités.
{{% /note %}}

---

{{< ajuster niveau="🐣" titre="Combustion du carbone" g=`C (s)|O2 (g)` d=`CO2 (g)` sol="1 1 1" >}}

---

{{< ajuster niveau="🐣" titre="Combustion du méthane" g=`CH4 (g)|O2 (g)` d=`CO2 (g)|H2O (g)` sol="1 2 1 2" >}}

---

{{< ajuster niveau="🐥" titre="Combustion du propane" g=`C3H8 (g)|O2 (g)` d=`CO2 (g)|H2O (g)` sol="1 5 3 4" >}}

---

{{< ajuster niveau="🐓" titre="Combustion du butane" g=`C4H10 (g)|O2 (g)` d=`CO2 (g)|H2O (g)` sol="2 13 8 10" >}}

---

{{< ajuster niveau="🐓" titre="Combustion de l'éthanol" g=`C2H6O (\ell)|O2 (g)` d=`CO2 (g)|H2O (g)` sol="1 3 2 3" >}}

---

{{< ajuster niveau="🐣" titre="Corrosion du zinc par un acide" g=`Zn (s)|H+ (aq)` d=`Zn^2+ (aq)|H2 (g)` sol="1 2 1 1" >}}

---

{{< ajuster niveau="🐥" titre="Corrosion du lithium par un acide" g=`Li (s)|H+ (aq)` d=`Li+ (aq)|H2 (g)` sol="2 2 2 1" >}}

---

{{< ajuster niveau="🐓" titre="Corrosion de l'aluminium par un acide" g=`Al (s)|H+ (aq)` d=`Al^3+ (aq)|H2 (g)` sol="2 6 2 3" >}}

---

{{< ajuster niveau="🐥" titre="Action d'un acide sur le calcaire" g=`CaCO3 (s)|H+ (aq)` d=`Ca^2+ (aq)|CO2 (g)|H2O (\ell)` sol="1 2 1 1 1" >}}

---

{{< ajuster niveau="🐥" titre="Un acide et une base en solution" sous=`acide chlorhydrique $\ce{(H3O+ (aq) + Cl- (aq))}$ et hydroxyde de sodium $\ce{(Na+ (aq) + OH- (aq))}$` g=`H3O+ (aq)|OH- (aq)` d=`H2O (\ell)` sol="1 1 2" >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="limitant" hidden></i>
<span class="num">04</span>
<h2>Trouver l'espèce<br>chimique limitante</h2>
<p>Qui sera épuisé le premier&nbsp;?</p>
</div>

---

<h3>Des sandwichs</h3>

<div class="sw" data-w="limite" data-r="sandwich"></div>

---

<div class="eqr moy">$\ce{C3H8 (g) + 5 O2 (g) -> 3 CO2 (g) + 4 H2O (g)}$</div>

<p class="ask">Quel est le réactif limitant si on mélange&nbsp;:</p>

<ul class="lim-l rep">
<li>5 moles de propane et 5 moles de dioxygène&nbsp;? <span class="fragment"><span class="arr">→</span> <span class="corr">le dioxygène</span></span></li>
<li>1 mole de propane et 5 moles de dioxygène&nbsp;? <span class="fragment"><span class="arr">→</span> <span class="corr">les deux</span></span></li>
<li>1 mole de propane et 10 moles de dioxygène&nbsp;? <span class="fragment"><span class="arr">→</span> <span class="corr">le propane</span></span></li>
</ul>

---

<h3>Combustion du propane</h3>

<div class="sw" data-w="limite" data-r="propane"></div>

---

<div class="eqr moy">$\ce{2 Al (s) + 6 H+ (aq) -> 2 Al^3+ (aq) + 3 H2 (g)}$</div>

<p class="ask">Quel est le réactif limitant si on mélange&nbsp;:</p>

<ul class="lim-l rep">
<li>6 moles d'aluminium et 6 moles d'ions hydrogène&nbsp;? <span class="fragment"><span class="arr">→</span> <span class="corr">$\ce{H+}$</span></span></li>
<li>1 mole d'aluminium et 3 moles d'ions hydrogène&nbsp;? <span class="fragment"><span class="arr">→</span> <span class="corr">les deux</span></span></li>
<li>5 moles d'aluminium et 14 moles d'ions hydrogène&nbsp;? <span class="fragment"><span class="arr">→</span> <span class="corr">$\ce{H+}$</span></span></li>
</ul>

{{% note %}}
5 moles d'aluminium nécessiteraient 15 moles d'ions hydrogène : il n'y en a que 14.
{{% /note %}}

---

<h3>Corrosion de l'aluminium</h3>

<div class="sw" data-w="limite" data-r="alu"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="thermique" hidden></i>
<span class="num">05</span>
<h2>Effets thermiques</h2>
<p>Quand une transformation réchauffe ou refroidit</p>
</div>

---

<div class="cote etat">
<div class="sw" data-w="effet" data-e="exo"></div>
<div>
<p>Une transformation chimique est <span class="exo">exothermique</span> si elle <b>libère</b> de l'énergie thermique, réchauffant ainsi son environnement.</p>
</div>
</div>

---

<div class="cote etat">
<div class="sw" data-w="effet" data-e="endo"></div>
<div>
<p>Une transformation chimique est <span class="endo">endothermique</span> si elle <b>récupère</b> de l'énergie thermique de son environnement (ce qui le refroidit).</p>
</div>
</div>

---

<p>Si la masse du réactif limitant <span class="imp">↗</span>,</p>

<p class="fragment fade-up">la quantité de produits formés <span class="fragment corr">↗</span>,</p>

<p class="fragment fade-up">et donc l'énergie absorbée ou libérée par la transformation <span class="fragment corr">↗</span>.</p>

<p class="fragment fade-up" style="margin-top:1.2em">Plus la masse du réactif limitant est élevée, plus la variation de température observée sera <span class="fragment corr">grande</span>.</p>

---

<h3>Suivre la température</h3>

<div class="sw" data-w="thermo"></div>

---

<p>Les dissolutions par exemple peuvent être <span class="exo">exothermiques</span> ou <span class="endo">endothermiques</span>…</p>

---

{{< youtube-slide id="o7adWQqvDUU" ratio="4x3" >}}

---

<p>La vidéo suivante montre comment une dissolution <span class="endo">endothermique</span> est utilisée dans les pochettes de froid et comment un changement d'état <span class="exo">exothermique</span> sert dans les «&nbsp;chaufferettes à main&nbsp;».</p>

<img class="photo libre" style="max-height:340px;margin-top:.8em" src="/reaction/chaufferettes.webp" alt="Une compresse froide instantanée et une bouillotte rouge sur laquelle est écrit « Concentré de chaleur »">

---

{{< youtube-slide id="_VYueePBvdw" ratio="16x9" >}}

---

<div class="cote etat">
<div class="sw" data-w="effet" data-e="ath"></div>
<div>
<p>S'il n'y a aucune variation de température au cours de la transformation, celle&#8209;ci est dite <span class="imp">athermique</span>.</p>
</div>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<span class="num">★</span>
<h2>Bilan</h2>
<p>Quelques questions pour vérifier l'essentiel</p>
</div>

---

{{< qcm
    q=`Au cours d'une transformation chimique, la quantité de matière d'une espèce spectatrice&nbsp;:`
    a1=`augmente`
    a2=`diminue`
    a3=`ne varie pas`
    bonne="3"
    expl=`Elle ne participe pas à la réaction et n'apparaît pas dans l'équation.` >}}

---

{{< qcm
    q=`Quelle équation est correctement équilibrée&nbsp;?`
    a1=`<span class="eq-s">$\ce{H2 + O2 -> H2O}$</span>`
    a2=`<span class="eq-s">$\ce{H2 + O2 -> H2O2}$</span>`
    a3=`<span class="eq-s">$\ce{2 H2 + O2 -> 2 H2O}$</span>`
    a4=`<span class="eq-s">$\ce{H2 + 2 O2 -> H2O}$</span>`
    bonne="3"
    expl=`Il faut 4 atomes d'hydrogène et 2 d'oxygène de chaque côté. L'eau oxygénée $\ce{H2O2}$ est une autre espèce que l'eau.` >}}

---

{{< qcm
    q=`Le réactif limitant est celui qui&nbsp;:`
    a1=`a la plus petite masse au départ`
    a2=`est entièrement consommé`
    a3=`a la plus petite quantité de matière au départ`
    a4=`a le plus petit coefficient`
    bonne="2"
    expl=`C'est lui qui met fin à la transformation.` >}}

---

{{< qcm
    q=`$\ce{N2 (g) + 3 H2 (g) -> 2 NH3 (g)}$<br>On mélange 2 moles de $\ce{N2}$ et 3 moles de $\ce{H2}$.<br>Le réactif limitant est&nbsp;:`
    a1=`le diazote`
    a2=`le dihydrogène`
    a3=`les deux`
    bonne="2"
    expl=`2 moles de diazote nécessiteraient 6 moles de dihydrogène&nbsp;: il n'y en a que 3.` >}}

---

{{< qcm
    q=`La température du mélange diminue pendant une transformation chimique. Celle&#8209;ci est&nbsp;:`
    a1=`exothermique`
    a2=`endothermique`
    a3=`athermique`
    bonne="2"
    expl=`Elle prend de l'énergie thermique à son environnement, qui se refroidit.` >}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/reaction/">Retour au site</a>

{{< reaction-scripts >}}
