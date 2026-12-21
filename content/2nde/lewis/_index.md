+++
title = "Cortège"
outputs = ["Reveal"]
deck_css = "css/lewis.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Cortège électronique et stabilité » (2nde), modernisée sur le modèle de « Atome », « Mélanges » et « Solutions ».
  Style    : static/css/lewis.css (feuille propre : fond de couches électroniques, ambiance par partie, cartes, votes, widgets)
  Scripts  : static/js/son/core.js (votes aux doigts, boîte à outils, ambiance par partie)
             static/js/lewis/widgets.js (widgets) ; chargés par le shortcode lewis-scripts
  Widgets  : <div class="sw" data-w="herolewis|couches|remplissage|tabper|ion|liaison|trois"></div>
             <div class="sw" data-w="tableau" data-mode="conf|blocs|valence|familles|cond|periodes|gaz|ions|liaisons|vide" data-cible="ligne,colonne;…"></div>
             <div class="sw" data-w="mol" data-mol="fluor|chlore" data-h="hauteur"></div>
             tabper, tableau (ions, liaisons, vide), liaison, mol et trois avancent avec les fragments .cpt de la diapo
  Votes    : shortcode qcm (touches 1-4 ou clic = un vote ; → = correction)
  Couleurs : <span class="cs">sous-couche s</span> · <span class="cp">sous-couche p</span> · <span class="val">électrons de valence</span>
             <span class="dl">doublet liant</span> · <span class="dnl">doublet non liant</span>
  Réponses : <span class="fragment"><span class="arr">→</span> <span class="corr">…</span></span> (toujours en vert)
-->

<div class="hero">
<div class="sw" data-w="herolewis"></div>
<h1>Cortège électronique<br>et stabilité</h1>
<p class="sub">Pourquoi les atomes s'assemblent-ils ?</p>
<p class="topics">couches et sous-couches · tableau périodique · ions monoatomiques · liaisons covalentes · schémas de Lewis</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="cortege" hidden></i>
<span class="num">01</span>
<h2>Le cortège électronique</h2>
<p>Comment les électrons se répartissent</p>
</div>

---

<div class="glass">
<p>L'atome de noyau $\ce{_ZX}$ possède $Z$ électrons.</p>
</div>

<p class="fragment fade-up">Ces $Z$ électrons forment le <span class="imp">cortège électronique</span>.</p>

<p class="fragment fade-up">Ils se répartissent en <span class="imp">couches</span> concentriques autour du noyau, repérées par le nombre quantique principal <span class="imp">$n$</span>.</p>

---

<h3>Les couches</h3>

<div class="sw" data-w="couches"></div>

---

<div class="glass">
<p>Ces couches sont elles-mêmes divisées en <span class="imp">sous-couches $s$, $p$, $d$ et $f$</span>.</p>
</div>

<p class="fragment fade-up">En seconde, on se concentre sur les 18&nbsp;premiers éléments <span class="ns">($Z≤18$)</span> :<br>seules les sous-couches <span class="cs">$s$</span> et <span class="cp">$p$</span> sont occupées.</p>

---

<h3>Combien d'électrons par sous-couche ?</h3>

<ul>
<li>une sous-couche <span class="cs">$s$</span> est saturée avec <span class="fragment"><span class="arr">→</span> <span class="corr">2 électrons</span></span></li>
<li class="fragment fade-up">une sous-couche <span class="cp">$p$</span> est saturée avec <span class="fragment"><span class="arr">→</span> <span class="corr">6 électrons</span></span></li>
</ul>

---

<div class="carte savoir">
<span class="ct">Ordre de remplissage</span>
<p>Pour obtenir la configuration la plus stable, l'ordre de remplissage des couches et sous-couches est le suivant :</p>
<p class="fragment fade-up" style="text-align:center">$\color{#ffb84a}1\text{s}\color{white}\rightarrow \color{#ffb84a}2\text{s}\color{white}\rightarrow \color{#6fe08f}2\text{p}\color{white}\rightarrow \color{#ffb84a}3\text{s}\color{white}\rightarrow \color{#6fe08f}3\text{p}$</p>
</div>

---

<h3>Remplir les sous-couches</h3>

<div class="sw" data-w="remplissage"></div>

{{% note %}}
« Remplir » ajoute les électrons un par un, de l'hydrogène à l'argon ; le curseur ou les boutons − et + permettent de s'arrêter sur un élément.
{{% /note %}}

---

<p><span class="ask">Donner la configuration électronique :</span></p>

<ul>
<li>du carbone <span class="ns">($Z=6$)</span> <span class="fragment"><span class="arr">→</span> <span class="corr">$1\text{s}^2\, 2\text{s}^2\,2\text{p}^2$</span></span></li>
<li class="fragment fade-up">de l'aluminium <span class="ns">($Z=13$)</span> <span class="fragment"><span class="arr">→</span> <span class="corr">$1\text{s}^2\, 2\text{s}^2\, 2\text{p}^6\, 3\text{s}^2\, 3\text{p}^1$</span></span></li>
</ul>

---

<h3>Configurations des 18 premiers éléments</h3>

<div class="sw" data-w="tableau" data-mode="conf"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="tableau" hidden></i>
<span class="num">02</span>
<h2>Le tableau périodique</h2>
<p>Des colonnes, des lignes, et des électrons de valence</p>
</div>

---

<h3>Deux blocs</h3>

<p class="exo-l">En fonction de la sous-couche en cours de remplissage, <span class="cs">$s$</span> ou <span class="cp">$p$</span>, on fait apparaître deux blocs dans ce début de tableau périodique.</p>

<div class="sw" data-w="tableau" data-mode="blocs"></div>

---

<h3>Le tableau entier</h3>

<p class="exo-l">On voit apparaître les deux autres blocs, associés aux sous-couches <span class="fragment cpt" style="color:#6fb0ff;font-weight:700">$d$</span> <span class="fragment cpt">et <span style="color:#ff7fbb;font-weight:700">$f$</span></span>.</p>

<div class="sw" data-w="tabper"></div>

---

<div class="carte savoir">
<span class="ct">Électrons de valence</span>
<p>Les <span class="val">électrons de valence</span> sont les électrons appartenant à la couche de nombre $n$ le plus élevé, ainsi que les électrons appartenant à des sous-couches partiellement remplies.</p>
</div>

<p class="fragment fade-up">Ce sont les électrons les plus <b>périphériques</b> : c'est à travers eux qu'un atome interagit avec d'autres entités.</p>

<p class="fragment fade-up">Ils sont donc responsables de ses <b>propriétés chimiques</b>.</p>

---

{{< qcm
    q=`Le soufre a pour numéro atomique $Z = 16$. Combien possède-t-il d'électrons de valence&nbsp;?`
    a1=`2`
    a2=`4`
    a3=`6`
    a4=`16`
    bonne="3"
    expl=`$1\text{s}^2\, 2\text{s}^2\, 2\text{p}^6\, \color{#ff8596}3\text{s}^2\, 3\text{p}^4$ : 6 électrons sur la couche $n = 3$.` >}}

---

<h3>Les électrons de valence</h3>

<div class="sw" data-w="tableau" data-mode="valence"></div>

---

<p>Cela explique la «&nbsp;périodicité&nbsp;» du tableau périodique :</p>

<div class="rcard b fragment fade-up">
<p>on place dans une même colonne les éléments ayant la même configuration électronique de leurs <span class="val">électrons de valence</span>.</p>
</div>

---

<h3>Les familles chimiques</h3>

<div class="sw" data-w="tableau" data-mode="familles"></div>

<p class="exo-l fragment fade-up">Les <b>propriétés chimiques</b> des éléments d'une colonne sont <b>similaires</b> :<br>une colonne est une <span class="imp">famille chimique</span>.</p>

---

<div class="carte methode">
<span class="ct">Écriture condensée</span>
<p>On écrit seulement la configuration des <span class="val">électrons de valence</span>, précédée de l'élément ayant la configuration des électrons intérieurs (les électrons de cœur).</p>
<p class="fragment fade-up">Il s'agit toujours de l'élément de la dernière colonne (la famille des <span class="imp">gaz nobles</span>) qui précède.</p>
</div>

---

<h3>Configurations condensées</h3>

<div class="sw" data-w="tableau" data-mode="cond"></div>

---

<h3>Les périodes</h3>

<p class="exo-l">Les <span class="imp">lignes</span> du tableau, appelées <span class="imp">périodes</span>, correspondent au <span class="imp">$n$</span> le plus élevé parmi les sous-couches remplies ou en cours de remplissage.</p>

<div class="sw" data-w="tableau" data-mode="periodes"></div>

---

<div class="carte savoir">
<span class="ct">1<sup>re</sup> colonne : les métaux alcalins</span>
<p>Une période commence toujours par $n\text{s}^1$ : les éléments de la première colonne forment la famille des <span class="imp">métaux alcalins</span> (à l'exception de l'hydrogène).</p>
</div>

---

{{< youtube-slide id="uixxJtJPVXk" ratio="16x9" >}}

---

<div class="carte savoir">
<span class="ct">17<sup>e</sup> colonne : les halogènes</span>
<p>L'avant-dernière colonne, juste avant la 18<sup>e</sup> des gaz nobles, correspond à la famille des <span class="imp">halogènes</span>.</p>
</div>

---

{{< youtube-slide id="saLvwX3_p1s" ratio="16x9" >}}

---

{{< youtube-slide id="u2ogMUDBaf4" ratio="16x9" >}}

---

<h3>Trouver la place d'un élément</h3>

<p>À partir de la configuration des électrons de valence,<br>si elle est de la forme <span class="cs">$n\text{s}^1$</span> ou <span class="cs">$n\text{s}^2$</span> :</p>

<ul>
<li class="fragment fade-up">$n$ donne la ligne</li>
<li class="fragment fade-up">$n\text{s}^1$ est sur la 1<sup>re</sup> colonne</li>
<li class="fragment fade-up">$n\text{s}^2$ est sur la 2<sup>e</sup> colonne, <span class="fragment">sauf si $n=1$ <span class="arr">→</span> <span class="corr">18<sup>e</sup> colonne (hélium)</span></span></li>
</ul>

---

<p>L'hydrogène ($1\text{s}^1$) et l'hélium ($1\text{s}^2$) :</p>

<div class="sw" data-w="tableau" data-mode="vide" data-cible="1,1;1,18"></div>

---

<h3>Trouver la place d'un élément</h3>

<p>Si la configuration des électrons de valence est de la forme <span class="cp">$n\text{s}^2\,n\text{p}^i$</span> :</p>

<ul>
<li class="fragment fade-up">$n$ donne toujours la ligne</li>
<li class="fragment fade-up">$i+12$ donne le numéro de la colonne</li>
</ul>

---

<p><span class="ask">Placer l'élément dont les électrons de valence sont $2\text{s}^2$</span></p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">$n=2$ : 2<sup>e</sup> ligne</span></span> <span class="fragment corr">, $\text{s}^2$ : 2<sup>e</sup> colonne</span></p>

<div class="sw" data-w="tableau" data-mode="vide" data-cible="2,2"></div>

<span class="fragment cpt"></span>

---

<p><span class="ask">Et l'emplacement correspondant à $3\text{s}^2\,3\text{p}^4$ ?</span></p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">$n=3$ : 3<sup>e</sup> ligne</span></span> <span class="fragment corr">, $\text{p}^4$ : $12+4 =$ 16<sup>e</sup> colonne</span></p>

<div class="sw" data-w="tableau" data-mode="vide" data-cible="3,16"></div>

<span class="fragment cpt"></span>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="ions" hidden></i>
<span class="num">03</span>
<h2>Vers la stabilité :<br>les ions</h2>
<p>Perdre ou gagner des électrons</p>
</div>

---

<h3>La stabilité des gaz nobles</h3>

<p>Les configurations les plus <span class="imp">stables</span> sont celles des <span class="imp">gaz nobles</span> :<br>leur couche de valence est remplie.</p>

<div class="sw" data-w="tableau" data-mode="gaz"></div>

---

<div class="carte methode">
<span class="ct">Et l'hélium ?</span>
<p>Sa couche 1 saturée lui confère une grande stabilité, qui l'apparente aux autres gaz nobles.</p>
<p class="fragment fade-up">C'est ce qui explique sa position décalée, en 18<sup>e</sup> colonne.</p>
</div>

---

<div class="glass">
<p>Les autres éléments vont chercher à obtenir la configuration électronique du <span class="imp">gaz noble le plus proche</span> d'eux.</p>
</div>

<p class="fragment fade-up"><span class="ask">Comment ?</span></p>

<ul class="exo-l">
<li class="fragment fade-up">en perdant ou en gagnant des électrons, pour devenir des <span class="imp">ions monoatomiques</span></li>
<li class="fragment fade-up">en gagnant des électrons par formation de <span class="imp">liaisons covalentes</span>, pour bâtir des <span class="imp">molécules</span></li>
</ul>

---

<h3>Former des ions monoatomiques</h3>

<p><span class="ask">Quels éléments vont chercher à gagner des électrons, ceux qui précèdent ou ceux qui suivent les gaz nobles ? Quel type d'ions auront-ils tendance à former ?</span></p>

<p class="fragment fade-up"><span class="ask">Et quels éléments vont chercher à perdre des électrons ? Pour former quel type d'ion ?</span></p>

---

<h3>Cations et anions</h3>

<div class="sw" data-w="tableau" data-mode="ions"></div>

<span class="fragment cpt"></span>
<span class="fragment cpt"></span>

---

<h3>D'un atome à son ion</h3>

<div class="sw" data-w="ion"></div>

{{% note %}}
Choisir un élément puis « Former l'ion ». Les électrons de valence sont en rose, les électrons gagnés en bleu clair.
{{% /note %}}

---

{{< qcm
    q=`Quel ion monoatomique le magnésium <span class="ns">($Z = 12$)</span> a-t-il tendance à former&nbsp;?`
    a1=`$\ce{Mg+}$`
    a2=`$\ce{Mg^2+}$`
    a3=`$\ce{Mg^2-}$`
    a4=`$\ce{Mg^6-}$`
    bonne="2"
    expl=`$1\text{s}^2\, 2\text{s}^2\, 2\text{p}^6\, \color{#ff8596}3\text{s}^2$ : en perdant ses 2 électrons de valence, il prend la configuration du néon.` >}}

---

<div class="carte methode">
<span class="ct">Exemple</span>
<p>L'ion $\ce{X^{2-}}$ a pour configuration électronique $1\text{s}^2\, 2\text{s}^2\, 2\text{p}^6$.</p>
<p>Déterminer le nom et le symbole de cet ion grâce à la classification périodique.</p>
</div>

<div class="correction exo-l">
<p class="fragment fade-up">Un anion doublement chargé a 2 électrons en plus par rapport à l'atome.</p>
<p class="fragment fade-up">L'atome $\ce{X}$ possède donc $10-2=8$ électrons : $Z = 8$.</p>
<p class="fragment fade-up phrase">Il s'agit de l'ion oxyde $\ce{O^{2-}}$.</p>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="liaisons" hidden></i>
<span class="num">04</span>
<h2>Vers la stabilité :<br>les molécules</h2>
<p>Liaisons covalentes et schémas de Lewis</p>
</div>

---

<div class="carte savoir">
<span class="ct">Liaison covalente</span>
<p>Si deux atomes mettent en commun chacun un de leurs <span class="val">électrons de valence</span>, ils forment une <span class="imp">liaison covalente</span>.</p>
<p class="fragment fade-up">Résultat : l'électron mis en commun par l'autre s'ajoute à la configuration électronique.</p>
<p class="fragment fade-up">Chaque participant à la liaison a donc <b>gagné un électron</b> dans son cortège.</p>
</div>

---

<h3>Mettre des électrons en commun</h3>

<div class="sw" data-w="liaison"></div>

<span class="fragment cpt"></span>
<span class="fragment cpt"></span>

{{% note %}}
Trois temps (→) : les deux atomes séparés, la mise en commun, puis le schéma de Lewis. Les boutons changent de molécule.
{{% /note %}}

---

<h3>Qui forme des liaisons covalentes ?</h3>

<p><span class="ask">Ceux qui précèdent ou ceux qui suivent les gaz nobles ?</span></p>

<div class="sw" data-w="tableau" data-mode="liaisons"></div>

<span class="fragment cpt"></span>

---

<div class="carte savoir">
<span class="ct">Schéma de Lewis d'une molécule</span>
<p>On y représente tous les <span class="val">électrons de valence</span> de tous les atomes qui la constituent.</p>
<p class="fragment fade-up">Ces électrons s'organisent en <span class="dl">doublets liants</span>, appartenant aux deux atomes liés (ils représentent la liaison covalente),</p>
<p class="fragment fade-up">et en <span class="dnl">doublets non liants</span>, appartenant uniquement à l'atome sur lequel ils sont situés.</p>
</div>

---

<p>Vérifier que ce schéma de Lewis contient bien tous les électrons de valence apportés par les 6 atomes :</p>

<div class="sw" data-w="mol" data-mol="fluor" data-h="330"></div>

---

<ul class="exo-l">
<li>Donner la configuration électronique de chaque élément et entourer les électrons de valence.</li>
<li class="fragment fade-up">Quel est le nombre d'électrons de valence dans cette molécule ?</li>
<li class="fragment fade-up">Chaque doublet (<span class="dl">liant</span> ou <span class="dnl">non liant</span>) représente deux électrons. Combien d'électrons sont représentés dans ce schéma de Lewis ? Le compte est-il bon ?</li>
</ul>

<div class="sw" data-w="mol" data-mol="fluor" data-h="210"></div>

---

<h3>Configurations électroniques</h3>

<ul>
<li>H <span class="fragment"><span class="arr">→</span> <span class="corr">$\color{#ff8596}1\text{s}^1$</span></span></li>
<li>C <span class="fragment"><span class="arr">→</span> <span class="corr">$1\text{s}^2\,\color{#ff8596}2\text{s}^2\,2\text{p}^2$</span></span></li>
<li>O <span class="fragment"><span class="arr">→</span> <span class="corr">$1\text{s}^2\,\color{#ff8596}2\text{s}^2\,2\text{p}^4$</span></span></li>
<li>F <span class="fragment"><span class="arr">→</span> <span class="corr">$1\text{s}^2\,\color{#ff8596}2\text{s}^2\,2\text{p}^5$</span></span></li>
</ul>

<p class="fragment fade-up"><span class="arr">→</span> <span class="corr">$1\times 3 + 4 + 6 +7=20$ électrons de valence</span></p>

---

<h3>Compter les doublets</h3>

<div class="sw" data-w="mol" data-mol="fluor" data-h="310"></div>

<p><span class="fragment cpt"><span class="dnl">5 doublets non liants</span></span> <span class="fragment cpt">et <span class="dl">5 doublets liants</span></span></p>

<p class="fragment fade-up"><span class="arr">→</span> <span class="corr">10 doublets, donc $10\times 2 = 20$ électrons : le compte est bon</span></p>

---

<p>Reprendre les questions en remplaçant <b>F</b> par le chlore <b>Cℓ</b>, <b>C</b> par le silicium <b>Si</b> et <b>O</b> par le soufre <b>S</b>.</p>

<div class="sw" data-w="mol" data-mol="chlore" data-h="300"></div>

<p class="fragment fade-up"><span class="arr">→</span> <span class="corr">mêmes colonnes, donc autant d'électrons de valence : 20</span></p>

---

<p class="exo-l"><span class="ask">À part l'hydrogène, de combien de doublets doit être entouré un atome pour avoir le même nombre d'électrons de valence que le gaz noble qui le suit ?</span></p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">4 doublets (pour avoir 8 électrons de valence)</span></span></p>

<p class="fragment fade-up"><span class="ask">Et pour l'hydrogène ?</span></p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">un seul (pour avoir les 2 électrons de l'hélium),<br>et il s'agit toujours d'un doublet liant</span></span></p>

---

<div class="carte methode">
<span class="ct">Exemple</span>
<p>L'acide méthanoïque, de formule $\ce{HCOOH}$, est utilisé par les abeilles, les fourmis ou encore les orties.</p>
<p class="fragment fade-up">Combien d'électrons de valence sont apportés par les 5 atomes ?</p>
</div>

<div class="correction">
<p class="fragment fade-up">$2\times 1$ pour les hydrogènes, $4$ pour le carbone<br>et $2\times 6$ pour les oxygènes</p>
<p class="fragment fade-up phrase">18 électrons, soit 9 doublets</p>
</div>

---

<p class="exo-l">Avec ces 9 doublets, on peut envisager différents édifices.<br>Choisir celui conférant un gain de stabilité à chacun des atomes (c'est bien sûr celui que la nature choisit).</p>

<div class="sw" data-w="trois"></div>

<p class="exo-l fragment cpt"><span class="arr">→</span> <span class="corr">C'est le seul qui donne bien 4 doublets pour le C et les deux O,<br>et un seul doublet pour les deux H.</span></p>

---

<div class="carte savoir">
<span class="ct">Énergie de liaison</span>
<p>L'<span class="imp">énergie de la liaison</span> entre deux atomes dans une molécule correspond à l'<span class="imp">énergie nécessaire pour rompre cette liaison</span>.</p>
</div>

{{% note %}}
C'est un peu enfoncer une porte ouverte (qu'est-ce que ça pourrait être d'autre une énergie de liaison ?) mais c'est au programme...
{{% /note %}}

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
    q=`Quelle est la configuration électronique de l'azote <span class="ns">($Z = 7$)</span>&nbsp;?`
    a1=`$1\text{s}^2\,2\text{s}^5$`
    a2=`$1\text{s}^2\,2\text{s}^2\,2\text{p}^3$`
    a3=`$1\text{s}^2\,2\text{p}^5$`
    a4=`$1\text{s}^2\,2\text{s}^2\,3\text{s}^3$`
    bonne="2"
    expl=`On remplit 1s (2 électrons), puis 2s (2 électrons) ; les 3 derniers vont sur 2p.` >}}

---

{{< qcm
    q=`Combien d'électrons de valence possède le chlore, $1\text{s}^2\,2\text{s}^2\,2\text{p}^6\,3\text{s}^2\,3\text{p}^5$&nbsp;?`
    a1=`2`
    a2=`5`
    a3=`7`
    a4=`17`
    bonne="3"
    expl=`Tous les électrons de la couche $n = 3$ : $2 + 5 = 7$.` >}}

---

{{< qcm
    q=`Où se trouve l'élément dont les électrons de valence sont $2\text{s}^2\,2\text{p}^3$&nbsp;?`
    a1=`2<sup>e</sup> ligne, 3<sup>e</sup> colonne`
    a2=`2<sup>e</sup> ligne, 15<sup>e</sup> colonne`
    a3=`3<sup>e</sup> ligne, 12<sup>e</sup> colonne`
    a4=`3<sup>e</sup> ligne, 15<sup>e</sup> colonne`
    bonne="2"
    expl=`$n = 2$ : 2<sup>e</sup> ligne ; $3 + 12 = 15$ : 15<sup>e</sup> colonne. C'est l'azote.` >}}

---

{{< qcm
    q=`Quel ion l'aluminium <span class="ns">($Z = 13$)</span> a-t-il tendance à former&nbsp;?`
    a1=`$\ce{Al+}$`
    a2=`$\ce{Al^3+}$`
    a3=`$\ce{Al^3-}$`
    a4=`$\ce{Al^5-}$`
    bonne="2"
    expl=`$1\text{s}^2\,2\text{s}^2\,2\text{p}^6\,\color{#ff8596}3\text{s}^2\,3\text{p}^1$ : il perd ses 3 électrons de valence et prend la configuration du néon.` >}}

---

{{< qcm
    q=`Dans l'ammoniac $\ce{NH3}$, l'azote (5 électrons de valence) forme 3 liaisons. Combien porte-t-il de doublets non liants&nbsp;?`
    a1=`0`
    a2=`1`
    a3=`2`
    a4=`3`
    bonne="2"
    expl=`Il doit être entouré de 4 doublets : 3 liants et donc 1 non liant.` >}}

---

{{< qcm
    q=`Combien de doublets compte le schéma de Lewis du dioxyde de carbone $\ce{CO2}$&nbsp;?`
    a1=`4`
    a2=`6`
    a3=`8`
    a4=`16`
    bonne="3"
    expl=`$4 + 2\times 6 = 16$ électrons de valence, soit 8 doublets.` >}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/lewis/">Retour au site</a>

{{< lewis-scripts >}}
