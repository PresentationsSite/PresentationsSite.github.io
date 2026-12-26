+++
title = "Inertie"
outputs = ["Reveal"]
deck_css = "css/inertie.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Principe d'inertie » (2nde), modernisée sur le modèle de « Mouvement », « Solutions » et « Lewis ».
  Style    : static/css/inertie.css (feuille propre : fond étoilé, points également espacés, ambiance par partie, cartes, votes, widgets)
  Scripts  : static/js/son/core.js (votes aux doigts, boîte à outils, ambiance par partie)
             static/js/inertie/widgets.js (widgets, dont beaucoup viennent de la page de cours 2nde/cours/inertie)
             chargés par le shortcode inertie-scripts
  Widgets  : <div class="sw" data-w="heroinertie|iss|boost|palet|velo|ourson|pousse|terrelune|uab|grav|poidsterre|verticale|mesures|alt|canon|chute|premier"></div>
             <div class="sw" data-w="doi" data-ex="para|seau|balle|moto" data-vue="doi|forces|tout"></div>
             <div class="sw" data-w="saut" data-choix="1"></div> ; <div class="sw" data-w="dv" data-mode="chute|cercle"></div>
             doi, ourson, terrelune et dv avancent avec les fragments .cpt de la diapo
  Votes    : shortcode qcm (touches 1-4 ou clic = un vote ; → = correction)
  Couleurs : <span class="act">action, force</span> · <span class="vit">vitesse</span> · <span class="dv">variation de vitesse</span>
  Réponses : <span class="fragment"><span class="arr">→</span> <span class="corr">…</span></span> (toujours en vert)
-->

<div class="hero">
<div class="sw" data-w="heroinertie"></div>
<h1>Principe d'inertie</h1>
<p class="sub">Que fait un objet quand rien n'agit sur lui ?</p>
<p class="topics">principe d'inertie · actions et forces · actions réciproques · gravitation et poids · variation de vitesse</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="principe" hidden></i>
<span class="num">01</span>
<h2>Principe d'inertie</h2>
<p>Ce que montre la station spatiale</p>
</div>

---

{{< youtube-slide id="W1lkeM6YoqU" ratio="16x9" >}}

---

<div class="glass">
<p class="ask">Comment décrire le mouvement de tous les objets qu'il lâche (en les assimilant à des points matériels) ?</p>
</div>

---

<h3>Des objets lâchés dans l'ISS</h3>

<div class="sw" data-w="iss"></div>

---

{{< youtube-slide id="DhPVhIzMaqg" ratio="16x9" >}}

---

<h3>Ping-pong spatial</h3>

<img class="photo" src="/pingpongspatial.png" alt="Positions successives d'une balle lancée dans l'ISS : alignées et également espacées">

---

<h3>Principe d'inertie</h3>

<div class="regle">
<span class="rb">Tout système persévère dans son<br><span class="vit">mouvement rectiligne uniforme</span>, à moins qu'il ne soit contraint, par des <span class="act">actions</span> s'exerçant sur lui, à en changer.</span>
</div>

<p class="fragment fade-up">Le <span class="vit">repos</span> en est un cas particulier&nbsp;: $\vec{v} = \vec{0}$.</p>

---

<h3>L'énoncé de Newton</h3>

<div class="regle">
<span class="rb"><i>«&nbsp;Tout corps persévère dans l'état de repos ou de mouvement uniforme en ligne droite dans lequel il se trouve, à moins que quelque force n'agisse sur lui, et ne le contraigne à changer d'état.&nbsp;»</i></span>
<span class="rw">Principes mathématiques de la philosophie naturelle, 1687<br>traduction d'Émilie du Châtelet, 1759</span>
</div>

---

C'est une équivalence qu'on peut réexprimer ainsi :

<div class="carte savoir fragment fade-up">
<p>Si <span class="act">aucune action non compensée</span> ne s'exerce sur un système, alors le <span class="vit">vecteur vitesse</span> de ce système <span class="vit">reste constant</span>.</p>
<p class="fragment">Et inversement, si le <span class="vit">vecteur vitesse reste constant</span>, alors <span class="act">aucune action non compensée</span> ne s'exerce.</p>
</div>

---

Et plus schématiquement :

<div class="fragment fade-up">
<div class="equiv"><span class="act barre">action</span><span>$\Leftrightarrow$</span><span class="vit">$\vec{v}=\overrightarrow{\mathrm{cst}}$</span></div>
</div>

<p class="fragment fade-up" style="margin-top:1.2em">Ce qu'on peut décomposer en :</p>

<div class="fragment fade-up">
<div class="equiv">
<span class="act barre">action</span><span class="fragment">$\Rightarrow$</span><span class="vit fragment">$\vec{v}=\overrightarrow{\mathrm{cst}}$</span>
<span class="vit fragment">$\vec{v}=\overrightarrow{\mathrm{cst}}$</span><span class="fragment">$\Rightarrow$</span><span class="act barre fragment">action</span>
</div>
</div>

---

<div class="carte piege">
<span class="ct">Attention au référentiel</span>
<p>Le principe d'inertie n'est valable que dans un <span class="imp">référentiel galiléen</span>.</p>
<p class="fragment fade-up">Le référentiel terrestre peut être considéré comme galiléen sur des petites distances et des petites durées.</p>
<p class="fragment fade-up">Tout référentiel en mouvement rectiligne uniforme par rapport au référentiel terrestre peut être considéré comme galiléen.</p>
</div>

---

<ul>
<li>Exemple : <span class="fragment">le wagon d'un train avançant en ligne droite à vitesse constante.</span></li>
<li class="fragment fade-up">Contre-exemple : <span class="fragment">le wagon d'un train accélérant, freinant ou tournant.</span></li>
</ul>

---

<video class="film" style="width:496px;aspect-ratio:720/900" data-src="/drone.mp4" data-autoplay loop muted playsinline controls></video>

---

<p class="ask">Pourquoi le drone reste-t-il à côté du conducteur alors que la voiture avance ?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">En ligne droite et à vitesse constante, les actions exercées sur le drone se compensent : il est au repos par rapport à la voiture, et en mouvement rectiligne uniforme par rapport à la route.</span></span></p>

<p class="ask fragment fade-up" style="margin-top:1.2em">Et si la voiture freine brusquement ?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">La voiture n'est plus un référentiel galiléen : le drone continue sur sa lancée, vers le pare-brise.</span></span></p>

{{% note %}}
Par rapport à la route, le drone avance à la même vitesse que la voiture : il l'avait déjà en décollant, et il la conserve.

Verticalement, l'action de l'air sur les hélices compense le poids.

L'air de l'habitacle avance lui aussi avec la voiture : pas de « vent » qui repousserait le drone vers l'arrière. Fenêtres ouvertes, ce serait autre chose.
{{% /note %}}

---

La <span class="imp">contraposée du principe d'inertie</span> est tout aussi utile :

<div class="carte savoir">
<p class="fragment">Si le <span class="vit">vecteur vitesse</span> d'un système <span class="vit">n'est pas constant</span>, alors il y a au moins <span class="act">une action non compensée</span> qui s'exerce sur le système.</p>
<p class="fragment">Et inversement, s'il y a <span class="act">une action non compensée</span>, alors le <span class="vit">vecteur vitesse</span> de ce système <span class="vit">n'est pas constant</span>.</p>
</div>

---

<div class="equiv"><span class="vit">$\vec{v}\neq\overrightarrow{\mathrm{cst}}$</span><span>$\Leftrightarrow$</span><span class="act">action</span></div>

<p class="fragment fade-up" style="margin-top:1.2em">Ce qu'on peut décomposer en :</p>

<div class="fragment fade-up">
<div class="equiv">
<span class="vit">$\vec{v}\neq\overrightarrow{\mathrm{cst}}$</span><span class="fragment">$\Rightarrow$</span><span class="act fragment">action</span>
<span class="act fragment">action</span><span class="fragment">$\Rightarrow$</span><span class="vit fragment">$\vec{v}\neq\overrightarrow{\mathrm{cst}}$</span>
</div>
</div>

---

{{< youtube-slide id="gp5G1QG6cXc" ratio="16x9" >}}

---

<div class="glass">
<p>L'ISS se déplace à 28 000 km/h et pourtant ses moteurs sont quasiment toujours éteints.</p>
<p class="ask fragment fade-up">Comment est-ce possible ?</p>
</div>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">Presque rien ne la freine : nul besoin de moteur pour conserver sa vitesse.</span></span></p>

---

<video class="film" style="width:960px;aspect-ratio:1280/720" data-src="/inertie3.mp4" data-autoplay playsinline controls></video>

---

<video class="film" style="width:960px;aspect-ratio:1280/720" data-src="/inertie4.mp4" data-autoplay playsinline controls></video>

---

<video class="film" style="width:960px;aspect-ratio:1280/720" data-src="/skylab.mp4" data-autoplay playsinline controls></video>

---

<div class="carte piege">
<p>Une station spatiale ne peut être considérée comme un <span class="imp">référentiel galiléen</span> que lorsque ses moteurs sont éteints.</p>
</div>

<p class="ask fragment fade-up">Que se passe-t-il quand on allume les moteurs ?</p>

---

<video class="film" style="width:960px;aspect-ratio:1280/720" data-src="/inertie-reboost.mp4" data-autoplay playsinline controls></video>

---

<video class="film" style="width:827px;aspect-ratio:480/360" data-src="/inertie-boost-vieux.mp4" data-autoplay muted playsinline controls></video>

---

<h3>Moteurs allumés : deux observateurs</h3>

<div class="sw" data-w="boost"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="forces" hidden></i>
<span class="num">02</span>
<h2>Actions et forces</h2>
<p>Du système au diagramme objet-interaction</p>
</div>

---

<div class="regle">
<span class="rb">Une <span class="act">action</span> est ce qui permet à un système de modifier le mouvement<br>d'un autre système.</span>
</div>

<p class="fragment fade-up dense">On modélise une action par une <span class="act">force</span> représentée par un <span class="act">vecteur</span> ayant la direction et le sens de la modification du mouvement qu'aurait le système si la force était seule à agir sur lui.</p>

<p class="fragment fade-up">La norme du vecteur (l'intensité de la force) s'exprime en <span class="fragment act">newton (N)</span>.</p>

---

<div class="carte methode">
<span class="ct">Diagramme objet-interaction (DOI)</span>
<p>Pour savoir ce qui agit sur un système, on fait l'inventaire des objets en interaction avec lui dans un <span class="imp">diagramme objet-interaction</span>.</p>
</div>

<p class="fragment fade-up">Quelques exemples…</p>

---

<h3>Qu'est-ce qui agit sur un parachutiste ?</h3>
<p class="mut">système = parachutiste + parachute</p>

<div class="sw" data-w="doi" data-ex="para" data-vue="doi"></div>

<span class="fragment cpt"></span><span class="fragment cpt"></span>

---

<div class="carte methode">
<span class="ct">Du DOI aux forces</span>
<p>Maintenant, on va assimiler le système à un <span class="imp">point matériel</span> (un point concentrant toute la masse du système) et on va représenter les <span class="act">forces</span> par des vecteurs partant de ce point.</p>
</div>

---

<h3>Les forces exercées sur le parachutiste</h3>
<p class="mut">système = parachutiste + parachute</p>

<div class="sw" data-w="doi" data-ex="para" data-vue="forces"></div>

<span class="fragment cpt"></span>

---

{{< qcm
    q=`Parachute ouvert, le parachutiste descend <b>en ligne droite à vitesse constante</b>. Que dire de son poids $P$ et de la force $F$ de l'air&nbsp;?`
    a1=`$P > F$<br>puisqu'il descend`
    a2=`$P = F$`
    a3=`$P < F$<br>puisqu'il est freiné`
    a4=`Impossible à dire sans les valeurs`
    bonne="2"
    expl=`Vecteur vitesse constant : les forces se compensent.` >}}

---

Le vecteur vitesse est constant (mouvement <span class="vit">rectiligne uniforme</span>).

<p class="fragment fade-up">D'après le principe d'inertie, les forces qui s'exercent sur le système <span class="act">se compensent</span> : $P = F$.</p>

<div class="carte piege fragment fade-up">
<p>Pas besoin que le poids «&nbsp;l'emporte&nbsp;» pour descendre : sans action non compensée, le parachutiste continue simplement sur sa lancée.</p>
</div>

---

<h3>Et sur un seau posé par terre ?</h3>
<p class="mut">système = seau de peinture</p>

<div class="sw" data-w="doi" data-ex="seau"></div>

<span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span>

---

<h3>Et sur une balle qui se balance ?</h3>
<p class="mut">système = la balle seule, accrochée par une ficelle</p>

<div class="sw" data-w="doi" data-ex="balle"></div>

<span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span>

---

<h3>Et sur une moto en train d'accélérer ?</h3>
<p class="mut">système = moto + pilote</p>

<div class="sw" data-w="doi" data-ex="moto"></div>

<span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="poids" hidden></i>
<span class="num">03</span>
<h2>Le poids</h2>
<p>L'action de la Terre sur ce qui l'entoure</p>
</div>

---

<div class="regle">
<span class="rb">On appelle <span class="act">poids</span> l'action de la Terre<br>sur un système pas trop éloigné<br>de sa surface.</span>
</div>

<p class="fragment fade-up">C'est une action <span class="imp">à distance</span> : la Terre attire le système même sans le toucher.</p>

<p class="fragment fade-up">Comme toute action, on la modélise par une <span class="act">force</span>, notée <span class="act">$\overrightarrow{P}$</span>.</p>

---

<h3>Un vecteur : direction, sens et norme</h3>

<div class="sw" data-w="verticale"></div>

<ul class="exo-l">
<li>direction : <span class="fragment cpt"><span class="arr">→</span> <span class="corr">la verticale</span></span></li>
<li>sens : <span class="fragment cpt"><span class="arr">→</span> <span class="corr">vers le bas, donc vers le centre de la Terre</span></span></li>
<li>norme : <span class="fragment cpt"><span class="arr">→</span> <span class="corr">la valeur $P$ du poids, en newton (N)</span></span></li>
</ul>

---

<p>Un objet lourd a une grande <span class="vit">masse</span>… et un grand <span class="act">poids</span>.</p>

<p class="ask fragment fade-up">Quel est le lien entre ces deux grandeurs ?</p>

<p class="fragment fade-up">Pour le savoir : mesurer les deux, pour plusieurs objets !</p>

---

<h3>Mesurer la masse et le poids</h3>

<div class="sw" data-w="mesures"></div>

---

<p>Le poids d'un système est <span class="imp">proportionnel</span> à sa masse :</p>

<p class="fragment fade-up"><span class="formule">${\color{#ff9a8f}{P}}=m\times g$</span></p>

<ul>
<li class="fragment fade-up">$P$ : poids du système, en <span class="fragment"><span class="arr">→</span> <span class="corr">newton (N)</span></span></li>
<li class="fragment fade-up">$m$ : masse du système, en <span class="fragment"><span class="arr">→</span> <span class="corr">kilogramme (kg)</span></span></li>
<li class="fragment fade-up">$g = \pu{9,8 N*kg-1}$ : pesanteur terrestre</li>
</ul>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="quotidien" hidden></i>
<span class="num">04</span>
<h2>L'inertie au quotidien</h2>
<p>Le principe d'inertie dans la vie de tous les jours</p>
</div>

---

<div class="glass">
<p>Pas besoin de vivre dans l'ISS pour observer les effets du principe d'inertie.</p>
<p class="ask fragment fade-up">Des exemples ?</p>
</div>

---

Exemple le plus simple :

<div class="glass">
<p>un objet au repos a tendance à <span class="vit">rester au repos</span> si rien n'agit sur lui…</p>
</div>

---

Le <span class="act">poids</span> (force de la Terre sur l'objet) va toujours agir, empêchant les beaux mouvements rectilignes uniformes vus dans l'ISS, à moins que…

<p><span class="fragment"><span class="arr">→</span> <span class="corr">une autre force le compense.</span></span></p>

<p class="fragment fade-up">Et c'est le cas si l'objet repose sur un support horizontal.</p>

---

L'autre problème, ce sont les <span class="act">frottements</span> qui freinent l'objet en mouvement.

<p class="ask fragment fade-up">Y avait-il des frottements dans l'ISS ?</p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">Oui ! Mais les frottements de l'air sur un objet sont beaucoup plus faibles que ceux d'un support solide.</span></span></p>

---

Mais si on diminue ces frottements (sur de la glace par exemple, ou sur un coussin d'air), on illustre plutôt bien le principe d'inertie : le mouvement est conservé…

<p class="fragment fade-up">… du moins un certain temps.</p>

---

<div class="serre">

{{< qcm
    q=`Un palet glisse vers la droite sur une glace parfaitement lisse, à vitesse constante. Quelles actions s'exercent sur le palet&nbsp;?`
    a1=`Aucune`
    a2=`Poids et action de la glace, qui se compensent`
    a3=`Poids, action de la glace et une force vers la droite`
    a4=`Une force vers la droite seulement`
    bonne="2"
    expl=`Rien ne modifie son mouvement : il continue sur sa lancée.` >}}

</div>

---

Le palet avance… sans qu'aucune force ne le pousse vers la droite !

<p class="fragment fade-up">Le <span class="act">poids</span> et l'<span class="act">action de la glace</span> se compensent : rien ne modifie son mouvement, il continue sur sa lancée.</p>

<div class="carte piege fragment fade-up">
<p>Une force vers la droite non compensée le ferait <b>accélérer</b>.</p>
</div>

---

<video class="film" style="width:960px;aspect-ratio:1280/720" data-src="/airhockey.mp4" onloadedmetadata="if(!this.regle){this.regle=1;this.volume=.5}" data-autoplay playsinline controls></video>

---

<h3>Un air hockey géant</h3>

<img class="photo" src="/airhockey.png" alt="Positions successives d'un palet sur un air hockey géant">

{{% note %}}
Ils se sont amusés à construire un airhockey géant.
On voit que ce n'est pas parfait (freine un peu) sur un petit laps de temps/d'espace (comme entre les lignes rouges), c'est nickel.
{{% /note %}}

---

<div class="carte savoir">
<p>L'<span class="imp">échelle de temps</span> de l'observation est primordiale.</p>
<p class="fragment fade-up">Sur un tout petit laps de temps, on pourra facilement observer des mouvements rectilignes uniformes, alors que sur des temps plus longs, c'est beaucoup plus difficile.</p>
</div>

---

<h3>Changer de surface, de durée</h3>

<div class="sw" data-w="palet"></div>

---

<video class="film" style="width:960px;aspect-ratio:1280/720" data-src="/vraihockey.mp4" data-autoplay muted playsinline controls></video>

---

<h3>Sur la glace, pendant un court instant</h3>

<img class="photo" src="/hockeyinertie.png" alt="Positions successives d'un palet de hockey sur glace">

{{% note %}}
Là, ça dure suffisamment peu de temps pour être propre.
{{% /note %}}

---

Le principe d'inertie peut aussi se limiter à une <span class="imp">direction particulière</span>.

<p class="fragment fade-up">Le <span class="act">poids</span> étant vertical, un système qui n'est soumis qu'au poids ne subit aucune action dans la direction horizontale.</p>

<p class="fragment fade-up">Par conséquent, ce système <span class="vit">conserve sa vitesse horizontale</span>.</p>

---

<h3>Lâcher une balle à vélo</h3>

<div class="sw" data-w="velo"></div>

---

<video class="film" style="width:496px;aspect-ratio:384/480" data-src="/inertietramp.mp4" data-autoplay loop muted playsinline controls></video>

---

<video class="film" style="width:900px;aspect-ratio:480/270" data-src="/baseballcasque.mp4" data-autoplay loop muted playsinline controls></video>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="reciproque" hidden></i>
<span class="num">05</span>
<h2>Actions réciproques</h2>
<p>ou 3<sup>e</sup> loi de Newton</p>
</div>

---

{{< qcm
    q=`Une petite voiture percute un gros camion. Pendant le choc, quelle force est la plus grande&nbsp;?`
    a1=`Celle du camion sur la voiture`
    a2=`Celle de la voiture sur le camion`
    a3=`Elles sont égales`
    a4=`Ça dépend de leurs vitesses`
    bonne="3"
    expl=`Surprenant ! La suite va l'expliquer.` >}}

---

{{< youtube-slide id="36keC5eDUWk" ratio="16x9" >}}

---

<h3>Principe des actions réciproques</h3>

<div class="regle">
<span class="rb">Si un système A agit sur un système B,<br>alors le système B agit sur le système A<br>avec une action <span class="act">parfaitement opposée</span><br>à celle de A sur B.</span>
</div>

<p class="fragment fade-up"><span class="formule act">$\overrightarrow{F}_{\mathrm{A}\rightarrow \mathrm{B}} = -\overrightarrow{F}_{\mathrm{B}\rightarrow \mathrm{A}}$</span></p>

---

<h3>Un ourson pousse une voiture</h3>

<div class="sw" data-w="ourson"></div>

<span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span>

---

<p>La Terre agit sur nous autant qu'on agit sur la Terre…</p>

<p class="ask fragment fade-up">Pourquoi alors la Terre ne bouge-t-elle pas quand on saute ?</p>

---

<div class="sw" data-w="saut"></div>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">Elle bouge !</span></span></p>

---

<p>Appliquer la même force sur des objets de masses différentes n'a pas le même effet (pousser un vélo ou pousser un camion ne donne pas le même résultat).</p>

---

<h3>Même force, masses différentes</h3>

<div class="sw" data-w="pousse"></div>

---

<div class="glass">
<p>Il ne semble pas déraisonnable de supposer que les hauteurs des «&nbsp;sauts&nbsp;» du bonhomme et de la Terre sont <span class="imp">inversement proportionnelles</span> aux masses des deux corps.</p>
</div>

<p class="fragment fade-up">Plus la masse est grande, plus le saut est… <span class="fragment"><span class="arr">→</span> <span class="corr">petit.</span></span></p>

{{% note %}}
Justification : le centre de masse du système {Terre+bonhomme} ne doit pas bouger puisque ce système est isolé (aucune force n'agit sur lui) donc masse bonhomme * hauteur saut bonhomme = masse Terre * hauteur saut Terre
{{% /note %}}

---

<h3>Et si la planète avait la même masse ?</h3>

<div class="sw" data-w="saut" data-choix="1"></div>

<p>Masse de la Terre : <span class="fragment"><span class="arr">→</span> <span class="corr">environ $\pu{6E24 kg}$ !</span></span></p>

{{% note %}}
10 moles d'un truc de masse 1 kg et on a la masse de la Terre !
{{% /note %}}

---

«&nbsp;Inversement proportionnel&nbsp;» équivaut à «&nbsp;proportionnel à l'inverse&nbsp;» :

<table class="prop">
<tr><td>hauteur du saut<br>du bonhomme</td><td>$\dfrac{1}{\text{masse du bonhomme}}$</td></tr>
<tr><td>hauteur du saut<br>de la Terre</td><td>$\dfrac{1}{\text{masse de la Terre}}$</td></tr>
</table>

{{% note %}}
Et si on faisait sauter tous les humains au même moment (assez facile à faire si on les laisse où ils sont) mais les effets s'annulent. 
Et si on mettait tous les humains au même endroit avant de les faire sauter ?
$8\text{ milliards} \times \pu{70 kg} \approx \pu{6E11 kg}$.

Et $\pu{0,5 m}\times\frac{\pu{6E11 kg}}{\pu{6E24 kg}} = \pu{0,5 m}\times \pu{1E-13}= \pu{5E-14 m}$ soit environ 50 protons...
{{% /note %}}

---

{{< youtube-slide id="p2M8Y0z9Rl0" ratio="16x9" >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="gravitation" hidden></i>
<span class="num">06</span>
<h2>Gravitation et poids</h2>
<p>Force d'interaction gravitationnelle, chute libre</p>
</div>

---

<p class="ask">Ces deux forces ont-elles la même intensité ?</p>

<div class="sw" data-w="terrelune"></div>

<p><span class="fragment cpt"><span class="arr">→</span> <span class="corr">D'après la 3<sup>e</sup> loi de Newton, oui !</span></span></p>

---

<h3>De quoi dépend la force de gravitation ?</h3>

<div class="sw" data-w="grav"></div>

<p class="mut">Pour aller plus loin : <a href="https://phet.colorado.edu/sims/html/gravity-force-lab-basics/latest/gravity-force-lab-basics_all.html?locale=fr">la simulation PhET</a></p>

---

La force d'attraction gravitationnelle d'un système A de masse $m_\mathrm{A}$ sur un système B de masse $m_\mathrm{B}$ s'écrit vectoriellement :

<div class="sw" data-w="uab"></div>

<p class="fragment fade-up"><span class="formule haute act">$\displaystyle \overrightarrow{F}_{\mathrm{A}\rightarrow \mathrm{B}} = {\color{#73FDEA}{-}}\,G\,\frac{m_\mathrm{A}\times m_\mathrm{B}}{\mathrm{AB}^2}\; {\color{#73FDEA}{\overrightarrow{u}_{\mathrm{AB}}}}$</span></p>

---

<p><span class="formule haute act">$\displaystyle \overrightarrow{F}_{\mathrm{A}\rightarrow \mathrm{B}} = {\color{#73FDEA}{-}}\,G\,\frac{m_\mathrm{A}\times m_\mathrm{B}}{\mathrm{AB}^2}\; {\color{#73FDEA}{\overrightarrow{u}_{\mathrm{AB}}}}$</span></p>

<ul class="exo-l">
<li class="fragment fade-up">$G=\pu{6,67E-11 N*m2*kg-2}$ est la <span class="imp">constante de gravitation universelle</span></li>
<li class="fragment fade-up">$m_\mathrm{A}$ et $m_\mathrm{B}$ en <span class="vit fragment">kg</span></li>
<li class="fragment fade-up">$\mathrm{AB}$ en <span class="vit fragment">m</span></li>
<li class="fragment fade-up">$\overrightarrow{u}_{\mathrm{AB}}$ est le <span class="uni">vecteur unitaire</span> <span class="ns">($\lVert\overrightarrow{u}_{\mathrm{AB}}\rVert=1$)</span> de direction (AB) et orienté de A vers B</li>
</ul>

---

<p class="fl">Pour faire les calculs, donc lorsqu'on cherche la <span class="imp">norme</span> de la force,<br>on abandonne le ${\color{#73FDEA}{-}}$<br>et le vecteur unitaire ${\color{#73FDEA}{\overrightarrow{u}_{\mathrm{AB}}}}$ :</p>

<p class="fragment fade-up"><span class="formule haute act">$\displaystyle F_{\mathrm{A}\rightarrow \mathrm{B}} = F_{\mathrm{B}\rightarrow \mathrm{A}} = G\,\frac{m_\mathrm{A}\times m_\mathrm{B}}{\mathrm{AB}^2}$</span></p>

---

Appliquons cette définition à un système de masse $m$ posé sur la surface terrestre :

<div class="sw" data-w="poidsterre"></div>

---

<div class="calc">
<span class="g">$\displaystyle F_{\text{Terre}\rightarrow \text{nounours}}$</span>
<span class="fragment">$\displaystyle {}= G\,\frac{m\times M_\mathrm{T}}{R_\mathrm{T}^2}$</span>
<span class="fragment d">$\displaystyle {}= m\times {\color{#FFD932}{G\,\frac{M_\mathrm{T}}{R_\mathrm{T}^2}}}$</span>
<span class="fragment d">$\displaystyle {}= m\times {\color{#FFD932}{g}}$</span>
</div>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">C'est la formule du poids !</span></span></p>

---

Avec :

<div>
$$
g = 6{,}67\times10^{-11}\,{\color{#5fe08a}{\text{N}\!\cdot\!\text{m}^2\!\cdot\!\text{kg}^{-2}}}\times\frac{5{,}97\times10^{24}\,{\color{#5fe08a}{\text{kg}}}}{\left(6{,}37\times10^{6}\,{\color{#5fe08a}{\text{m}}}\right)^2}
$$
</div>

<p class="fragment fade-up">$\Rightarrow g = 9{,}81$ <span class="fragment">${\color{#5fe08a}{\text{N}\!\cdot\!\text{kg}^{-1}}}$</span></p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">On retrouve bien la valeur de la pesanteur terrestre !</span></span></p>

---

<p class="ask">Que vaut la pesanteur $g$ sur l'ISS ?</p>

<img class="photo" style="max-height:500px" src="/ISS.jpg" alt="La Station spatiale internationale en orbite">

---

{{< qcm
    q=`L'ISS orbite à environ 400 km d'altitude. Que vaut la pesanteur $g$ à cette altitude&nbsp;?`
    a1=`$0$ («&nbsp;apesanteur&nbsp;»)`
    a2=`environ $\pu{1 N*kg-1}$`
    a3=`environ $\pu{9 N*kg-1}$`
    a4=`$\pu{9,8 N*kg-1}$<br>comme au sol`
    bonne="3"
    expl=`400 km, c'est peu devant le rayon de la Terre (6 370 km).` >}}

---

<div class="calc">
<span class="g">$\displaystyle g_{\text{ISS}}$</span>
<span>$\displaystyle {}= G\,\frac{M_\mathrm{T}}{(R_\mathrm{T}+h)^2}$</span>
<span class="fragment d">$\displaystyle {}= 6{,}67\times10^{-11}\times\frac{5{,}97\times10^{24}}{\left(6{,}77\times10^{6}\right)^2}$</span>
<span class="fragment d">$\displaystyle {}\approx \pu{8,7 N*kg-1}$</span>
</div>

<p class="fragment fade-up">Le poids des astronautes n'a presque pas changé (environ 11 % de moins qu'au sol) !</p>

<p class="fragment fade-up">S'ils flottent, c'est que la station et eux <span class="imp">tombent ensemble</span> : tout est en <span class="imp">chute libre</span>.</p>

---

<h3>Monter encore…</h3>

<div class="sw" data-w="alt"></div>

---

<h3>Tomber sans jamais toucher le sol</h3>

<div class="sw" data-w="canon"></div>

---

<div class="regle">
<span class="rb">On parle de <span class="imp">chute libre</span> lorsqu'un système<br>n'est soumis qu'à son propre <span class="act">poids</span>.</span>
</div>

---

{{< youtube-slide id="E43-CfukEgs" ratio="16x9" >}}

---

<h3>Une boule de bowling et une plume</h3>

<div class="sw" data-w="chute"></div>

---

<p class="ask">Que peut-on dire du mouvement d'un objet en chute libre ?</p>

<ul>
<li><span class="fragment"><span class="arr">→</span> <span class="corr">il est accéléré vers le bas,</span></span></li>
<li><span class="fragment"><span class="arr">→</span> <span class="corr">il ne dépend pas de la masse.</span></span></li>
</ul>

---

<p class="ask">Comment expliquer ce que l'on voit dans le gif qui suit ?</p>

---

<!-- image utile du gif : 256 × 244 px à partir de (120 ; 8), le reste est noir -->
<div class="recadre" style="width:630px;height:600px"><img style="width:1224.6px;height:649.2px;left:-295.1px;top:-19.7px" src="https://media.tenor.com/kZh2R5EyEFQAAAAC/trampoline-fall.gif" alt="Un trampoline couvert de feuilles se dérobe : les feuilles semblent un instant immobiles en l'air"></div>

---

<h3>Les tout premiers instants</h3>

<div class="sw" data-w="premier"></div>

---

<video class="film" style="width:960px;aspect-ratio:728/408" data-src="/dinochutelibre.mp4" data-autoplay loop muted playsinline controls></video>

---

<img class="photo" style="height:600px;max-height:600px;aspect-ratio:250/193" src="https://gifdb.com/images/thumbnail/wile-e-coyote-oops-falling-off-cliff-edge-sliu9qrfcz7qlo84.gif" alt="Vil Coyote reste un instant suspendu au-dessus du vide avant de tomber">

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="variation" hidden></i>
<span class="num">07</span>
<h2>Force et variation de vitesse</h2>
<p>Le vecteur variation de vitesse</p>
</div>

---

<div class="carte savoir">
<p>Définissons le <span class="dv">vecteur variation de vitesse $\overrightarrow{\smash{\Delta v}\vphantom{v}}$</span> comme la variation de vitesse entre deux instants voisins.</p>
</div>

<p class="fragment fade-up"><span class="formule">${\color{#c3a6ff}{\overrightarrow{\smash{\Delta v}\vphantom{v}}}} = {\color{#FFD932}{\overrightarrow{v}_{\mathrm{M'}} - \overrightarrow{v}_\mathrm{M}}}$</span></p>

<p class="fragment fade-up">avec M' proche de M.</p>

---

<div class="sw" data-w="dv" data-mode="chute"></div>

<span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span>

---

<p>Comme le stipule la contraposée du principe d'inertie, si <span class="dv">$\overrightarrow{\smash{\Delta v}\vphantom{v}} \neq \vec{0}$</span>, alors la <span class="act">somme des forces</span> agissant sur le système est non nulle.</p>

<div class="regle fragment fade-up">
<span class="rb">La <span class="act">somme des forces</span> a même <span class="imp">direction</span><br>et même <span class="imp">sens</span> que <span class="dv">$\overrightarrow{\smash{\Delta v}\vphantom{v}}$</span>.</span>
</div>


---

{{< qcm
    q=`La Lune tourne autour de la Terre sur une trajectoire quasi circulaire, à vitesse de valeur constante. Subit-elle une action non compensée&nbsp;?`
    a1=`Non : sa vitesse est constante`
    a2=`Oui`
    a3=`Non : elle est trop loin de la Terre`
    a4=`Impossible à dire`
    bonne="2"
    expl=`La valeur de la vitesse ne change pas, mais sa direction, si !` >}}

---

<div class="sw" data-w="dv" data-mode="cercle"></div>

<span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span><span class="fragment cpt"></span>

---

<p>La valeur de la vitesse ne change pas, mais sa <span class="imp">direction</span> change sans cesse : <span class="dv">$\overrightarrow{\smash{\Delta v}\vphantom{v}} \neq \vec 0$</span>.</p>

<p class="fragment fade-up">Une action non compensée s'exerce donc : l'<span class="act">attraction gravitationnelle de la Terre</span>, dirigée vers le centre de la Terre… comme <span class="dv">$\overrightarrow{\smash{\Delta v}\vphantom{v}}$</span> !</p>

---

{{< youtube-slide id="fRNUbLc6U8s" ratio="16x9" >}}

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
    q=`Un système sur lequel les actions se compensent est&nbsp;:`
    a1=`forcément immobile`
    a2=`en mouvement rectiligne uniforme`
    a3=`en train de ralentir peu à peu`
    bonne="2"
    expl=`Son vecteur vitesse reste constant. S'il est nul, le système est au repos : ce n'est qu'un cas particulier.` >}}

---

{{< qcm
    q=`Une voiture prend un virage à 50&nbsp;km/h, sans accélérer ni freiner. Alors&nbsp;:`
    a1=`aucune action ne s'exerce sur elle`
    a2=`les actions se compensent`
    a3=`une action au moins n'est pas compensée`
    bonne="3"
    expl=`La direction du vecteur vitesse change : il n'est pas constant.` >}}

---

{{< qcm
    q=`Quel est le poids, sur Terre, d'un objet de $\pu{2,0 kg}$&nbsp;?`
    a1=`$\pu{2,0 kg}$`
    a2=`$\pu{2,0 N}$`
    a3=`$\pu{0,20 N}$`
    a4=`environ $\pu{20 N}$`
    bonne="4"
    expl=`$P = m\times g = \pu{2,0 kg}\times\pu{9,8 N*kg-1} \approx \pu{20 N}$` >}}

---

{{< qcm
    q=`Un ourson pousse une voiture avec une force de $\pu{3 N}$. La force de la voiture sur l'ourson vaut&nbsp;:`
    a1=`$\pu{0 N}$`
    a2=`$\pu{3 N}$, dans le sens opposé`
    a3=`moins de $\pu{3 N}$`
    a4=`plus de $\pu{3 N}$`
    bonne="2"
    expl=`Actions réciproques : même direction, même intensité, sens opposés.` >}}

---

{{< qcm
    q=`Si on double la distance entre deux astres, la force d'attraction gravitationnelle est&nbsp;:`
    a1=`multipliée par 2`
    a2=`inchangée`
    a3=`divisée par 2`
    a4=`divisée par 4`
    bonne="4"
    expl=`La distance intervient au carré, au dénominateur : $2^2 = 4$.` >}}

---

{{< qcm
    q=`Une balle lancée vers le haut est en chute libre. Pendant la montée, le vecteur $\overrightarrow{\smash{\Delta v}\vphantom{v}}$ est&nbsp;:`
    a1=`vertical, vers le haut`
    a2=`vertical, vers le bas`
    a3=`nul`
    bonne="2"
    expl=`Il a la direction et le sens de la seule force exercée : le poids.` >}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/inertie/">Retour au site</a>

{{< inertie-scripts >}}
