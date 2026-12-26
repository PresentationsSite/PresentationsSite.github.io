+++
title = "Énergie mécanique"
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
  Dessins : static/egiemeca/ · Animations : static/js/premiere/egiemeca.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "egiemeca" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/egiemeca/hero.svg" alt="Montagnes russes et répartition des énergies">
<h1>Énergie mécanique</h1>
<p class="sub">Compter les joules pour prévoir les vitesses</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="rouge" hidden></i>
<img src="/egiemeca/p-cin.svg" alt="Une voiture lancée">
<span class="num">1</span>
<h2>L’énergie cinétique</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une bille tombe dans l'argile, puis une autre, <span class="nb">deux fois plus vite. Elle s'enfonce…</span>`
    a1=`autant`
    a2=`deux fois plus`
    a3=`trois fois plus`
    a4=`quatre fois plus`
    bonne="4"
    expl=`Expérience de 's Gravesande, reprise par Émilie du Châtelet au XVIIIᵉ siècle.` >}}

---

<div><img class="dessin" style="width:940px" src="/egiemeca/argile.svg" alt="Profondeurs 1, 4 et 9 pour des vitesses 1, 2 et 3"></div>
<p class="fragment fade-up">Ce que la bille transporte dépend du <span class="imp">carré</span> de sa vitesse.</p>

---

<p class="ask">Pourquoi un carré&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:960px" src="/egiemeca/pousser.svg" alt="Vitesse doublée, distance quadruplée"></div>

{{%note%}}
Deux fois plus longtemps, et en moyenne deux fois plus vite : quatre fois plus loin. F × d = m (v/Δt) × (v/2) Δt = ½ m v².
{{%/note%}}

---

<p class="formule fragment fade-up">$F \times d = m\,\dfrac{v}{\Delta t} \times \dfrac{v}{2}\,\Delta t = \dfrac{1}{2}\,m\,v^2$</p>
<p class="fragment fade-up">Pousser fort et peu, ou doucement et longtemps&nbsp;:<br>le prix de la vitesse est <span class="imp">le même</span>.</p>

---

<h3>Énergie cinétique</h3>
<p class="formule fragment fade-up">$E_c = \dfrac{1}{2}\,m\,v^2$</p>
<p class="fragment fade-up">$E_c$ en <span class="corr">$\pu{J}$</span> &emsp; $m$ en <span class="corr">$\pu{kg}$</span> &emsp; $v$ en <span class="corr">$\pu{m*s-1}$</span></p>

---

{{< youtube-slide id="3a2qOozWpr0" ratio="16x9" >}}

{{%note%}}
Sciencesilencieuse : pourquoi une vitesse au carré ?
{{%/note%}}

---

<p class="ask">Énergie cinétique d'une balle de tennis<br>de $\pu{58,5 g}$ à $\pu{200 km/h}$&nbsp;?</p>
<p class="fragment fade-up">$v = \dfrac{200}{3{,}6} = \pu{55,6 m*s-1}$</p>
<p class="formule moy fragment fade-up">$E_c = \dfrac{1}{2} \times 0{,}0585 \times 55{,}6^2 = \pu{90 J}$</p>

---

<div><img class="dessin" style="width:1000px" src="/egiemeca/ordres.svg" alt="Énergies cinétiques, du ballon au TGV"></div>

{{%note%}}
Balle de tennis 90 J ; ballon de foot (450 g, 100 km/h) 174 J ; balle de pistolet (8,10 g, 400 m/s) 650 J ; joueur de rugby (100 kg, 25 km/h) 2,4 kJ.
{{%/note%}}

---

<div class="sw" data-w="frein"></div>

{{%note%}}
Faire prévoir la distance de freinage à 100 km/h, puis à 150. Chaque pavé représente la distance d'arrêt à 50 km/h.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/egiemeca/p-trav.svg" alt="Une force et sa part utile">
<span class="num">2</span>
<h2>Le travail d’une force</h2>
</div>

---

<p class="ask">Comment faire varier l'énergie cinétique<br>d'un système&nbsp;?</p>
<p class="fragment fade-up">En faisant <span class="corr">travailler</span> une force.</p>
<p class="fragment fade-up">Le <span class="imp">travail</span> $W$ d'une force est l'énergie qu'elle transfère<br>quand le système se déplace.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Quelle force fournit le plus d'énergie <span class="nb">à la caisse&nbsp;?</span>`
    a1=`la force 1`
    a2=`la force 2`
    a3=`la force 3`
    a4=`la force 4`
    img="/egiemeca/q-angle.svg" alt="Quatre forces de même valeur sur une caisse qui avance vers la droite"
    bonne="2"
    expl=`Elle est entièrement dirigée dans le sens du déplacement.` >}}

---

<div><img class="dessin" style="width:980px" src="/egiemeca/valise.svg" alt="La part utile de la force est sa projection sur le déplacement"></div>
<p class="fragment fade-up">Seule la part de la force <span class="imp">couchée sur le déplacement</span> travaille.</p>

---

<h3>Travail d'une force constante</h3>
<p class="formule moy fragment fade-up">$W_{AB}\!\left(\vec{F}\right) = \vec{F} \cdot \overrightarrow{AB} = F \times AB \times \cos\alpha$</p>
<p class="fragment fade-up">$W$ en <span class="corr">$\pu{J}$</span> &emsp; $F$ en <span class="corr">$\pu{N}$</span> &emsp; $AB$ en <span class="corr">$\pu{m}$</span></p>
<p class="fragment fade-up">C'est un <span class="imp">produit scalaire</span>. $\pu{1 J} = \pu{1 N*m}$</p>

{{%note%}}
Seuls les points de départ et d'arrivée comptent si la force est constante, quel que soit le trajet.
{{%/note%}}

---

<div class="sw" data-w="travail"></div>

{{%note%}}
Tourner la force de 0 à 180°. S'arrêter à 90°.
{{%/note%}}

---

<div><img class="dessin" style="width:980px" src="/egiemeca/signes.svg" alt="Travail moteur, nul, résistant"></div>

{{%note%}}
W > 0 : la force donne de l'énergie. W < 0 : elle en retire.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Un satellite tourne sur une orbite circulaire. <span class="nb">Le travail de l'attraction terrestre est…</span>`
    a1=`moteur`
    a2=`résistant`
    a3=`nul`
    a4=`impossible à connaître`
    bonne="3"
    expl=`La force est toujours perpendiculaire au déplacement&nbsp;: la vitesse ne change pas.` >}}

---

<h3>Des forces qui ne travaillent pas</h3>
<div><img class="dessin" style="width:960px" src="/egiemeca/normale.svg" alt="Réaction normale et satellite"></div>
<p class="fragment fade-up">La <span class="imp">réaction normale</span> du support ne travaille <span class="corr">jamais</span> si le support est fixe.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`De A à B, sur quel chemin <span class="nb">le poids travaille-t-il le plus&nbsp;?</span>`
    a1=`le chemin 1`
    a2=`le chemin 2`
    a3=`le chemin 3`
    a4=`aucun, c'est pareil`
    img="/egiemeca/q-chemins.svg" alt="Trois chemins de A à B"
    bonne="4"
    expl=`Seule la hauteur descendue compte.` >}}

---

<div><img class="dessin" style="width:960px" src="/egiemeca/escalier.svg" alt="Un chemin découpé en marches"></div>

{{%note%}}
À plat, le poids ne travaille pas. À la verticale, il fournit mg multiplié par la hauteur descendue.
{{%/note%}}

---

<h3>Travail du poids</h3>
<p class="formule fragment fade-up">$W_{AB}\!\left(\vec{P}\right) = m\,g\,(z_A - z_B)$</p>
<p class="fragment fade-up">Positif à la <span class="corr">descente</span>, négatif à la <span class="corr">montée</span>.</p>

{{%note%}}
Axe z orienté vers le haut. Équivalent à −mg(z_B − z_A).
{{%/note%}}

---

<p class="ask">Travail du poids d'un objet de $\pu{100 g}$<br>sur chacun de ces trajets&nbsp;?</p>
<div><img class="dessin" style="width:800px" src="/egiemeca/trajets.svg" alt="Cinq trajets entre 25 m et 15 m"></div>
<p class="fragment fade-up">$0{,}100 \times 9{,}8 \times (25 - 15) = \pu{9,8 J}$ pour <span class="corr">les cinq</span>.</p>

---

<h3>Travail d'un frottement</h3>
<p>Valeur constante $f$, opposé au mouvement, trajectoire rectiligne&nbsp;:</p>
<p class="formule moy fragment fade-up">$W_{AB}\!\left(\vec{f}\right) = f \times AB \times \cos 180^\circ = -f \times AB$</p>
<p class="fragment fade-up">Un frottement qui s'oppose au mouvement est <span class="corr">résistant</span>.</p>

{{%note%}}
Contre-exemple : une caisse posée sur un camion qui démarre. Le frottement du plateau l'entraîne vers l'avant : son travail est moteur.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/egiemeca/p-tec.svg" alt="Un travail s’ajoute à l’énergie cinétique">
<span class="num">3</span>
<h2>Le théorème de l’énergie cinétique</h2>
</div>

---

<h3>Un bilan de compte</h3>
<div><img class="dessin" style="width:960px" src="/egiemeca/tec.svg" alt="Énergie initiale, travaux, énergie finale"></div>

---

<h3>Théorème de l'énergie cinétique</h3>
<p class="formule fragment fade-up">$\Delta E_c = E_{c,B} - E_{c,A} = \sum W_{AB}\!\left(\vec{F}\right)$</p>
<p class="fragment fade-up">Dans le référentiel terrestre, la variation d'énergie cinétique entre A et B<br>est la <span class="imp">somme des travaux</span> de toutes les forces.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Entre A et B, la somme des travaux est nulle. <span class="nb">En B, le système…</span>`
    a1=`est arrêté`
    a2=`va aussi vite qu'en A`
    a3=`va plus vite qu'en A`
    a4=`a la même altitude qu'en A`
    bonne="2"
    expl=`$\Delta E_c = 0$. Entre les deux, la vitesse a pu varier.` >}}

---

<div class="cote">
<div>
<p class="ask">Samson rattrape une personne<br>tirée par un canon.</p>
<p>$\pu{50 kg}$, $\pu{10 m*s-1}$, arrêt en $\pu{1,0 m}$</p>
</div>
<img class="ch-photo" data-src="/egiemeca/samson.jpg" alt="Alexander Zass, dit Samson, portant un cheval sur ses épaules" style="height:470px">
</div>

{{%note%}}
Alexander Zass (1888-1962), hercule de cirque.
{{%/note%}}

---

<video class="ch-photo" data-src="/canon.mp4" data-autoplay loop muted playsinline style="width:900px" aria-label="Un canon tire une personne, qu’une autre rattrape"></video>

---

<p class="ask">Quelle force, constante et horizontale,<br>Samson doit-il exercer&nbsp;?</p>
<div><img class="dessin" style="width:760px" src="/egiemeca/canon.svg" alt="50 kg à 10 m/s, arrêt en un mètre"></div>
<p class="fragment fade-up">$0 - \dfrac{1}{2} \times 50 \times 10^2 = -F \times 1{,}0$</p>
<p class="formule moy fragment fade-up">$F = \pu{2,5E3 N}$</p>

{{%note%}}
Cinq fois le poids de la personne.
{{%/note%}}

---

<img class="ch-photo" data-src="/egiemeca/camion.jpg" alt="Un camion dans une descente de montagne" style="height:400px">
<p>Un camion de 20 tonnes dévale une pente à 72&nbsp;km/h.<br>Il freine et s'arrête 500&nbsp;m plus loin, 40&nbsp;m plus bas.<br><span class="imp">Force de freinage&nbsp;?</span></p>

---

<h3>1. Système et forces</h3>
<div><img class="dessin" style="width:860px" src="/egiemeca/camion.svg" alt="Poids, réaction normale, freinage"></div>

{{%note%}}
Système : le camion. Référentiel terrestre. A : début du freinage ; B : arrêt.
{{%/note%}}

---

<h3>2. Énergies cinétiques</h3>
<p class="formule moy fragment fade-up">$E_{c,A} = \dfrac{1}{2} \times \pu{2,0E4} \times \left(\dfrac{72}{3{,}6}\right)^2 = \pu{4,0E6 J}$</p>
<p class="fragment fade-up">$E_{c,B} =$ <span class="corr">$\pu{0 J}$</span></p>

---

<h3>3. Travaux</h3>
<p class="fragment fade-up">$W_{AB}\!\left(\vec{N}\right) =$ <span class="corr">$0$</span></p>
<p class="fragment fade-up">$W_{AB}\!\left(\vec{P}\right) = \pu{2,0E4} \times 9{,}8 \times 40 =$ <span class="corr">$\pu{7,8E6 J}$</span></p>
<p class="fragment fade-up">$W_{AB}\!\left(\vec{F}\right) = F \times 500 \times \cos 180^\circ =$ <span class="corr">$-500\,F$</span></p>

---

<h3>4. Bilan</h3>
<p class="fragment fade-up">$0 - \pu{4,0E6} = 0 + \pu{7,8E6} - 500\,F$</p>
<p class="formule fragment fade-up">$F = \dfrac{\pu{11,8E6}}{500} = \pu{2,4E4 N}$</p>

{{%note%}}
Les deux tiers de l'énergie à dissiper viennent de la descente : d'où l'échauffement des freins en montagne.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/egiemeca/p-pot.svg" alt="Une caisse soulevée">
<span class="num">4</span>
<h2>L’énergie potentielle</h2>
</div>

---

<p class="ask">On soulève une valise, puis on la lâche.<br>Où était passée l'énergie&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:960px" src="/egiemeca/reserve.svg" alt="Monter, tenir, lâcher"></div>
<p class="fragment fade-up">En <span class="corr">réserve</span>.</p>

---

<div class="sw" data-w="chemins"></div>

{{%note%}}
Parcourir les trois chemins, puis comparer les barres. Le travail du poids ne dépend que de A et B ; celui du frottement grandit avec la longueur.
{{%/note%}}

---

<h3>Force conservative</h3>
<p>Son travail entre A et B <span class="imp">ne dépend pas du chemin suivi</span>.</p>
<ul>
<li class="fragment fade-up">le poids&nbsp;: <span class="corr">conservatif</span></li>
<li class="fragment fade-up">les frottements&nbsp;: <span class="corr">non conservatifs</span></li>
</ul>

---

<div><img class="dessin" style="width:960px" src="/egiemeca/nonco.svg" alt="Le détour coûte plus cher en frottement"></div>

---

<p class="ask">Et si monter coûtait 10&nbsp;J par un chemin<br>et que redescendre par un autre en rendait 12&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:880px" src="/egiemeca/boucle.svg" alt="Une boucle qui fournirait de l’énergie gratuite"></div>

{{%note%}}
Argument de Feynman : une force permanente comme le poids doit être conservative, sinon on pourrait construire un mouvement perpétuel.
{{%/note%}}

---

<h3>Énergie potentielle</h3>
<p>Quand la force conservative travaille, la réserve <span class="imp">se vide</span> d'autant&nbsp;:</p>
<p class="formule moy fragment fade-up">$\Delta E_{pp} = -W_{AB}\!\left(\vec{P}\right) = m\,g\,z_B - m\,g\,z_A$</p>

---

<h3>Énergie potentielle de pesanteur</h3>
<p class="formule fragment fade-up">$E_{pp} = m\,g\,z$</p>
<p class="fragment fade-up">$E_{pp}$ en <span class="corr">$\pu{J}$</span> &emsp; $m$ en <span class="corr">$\pu{kg}$</span> &emsp; $g$ en <span class="corr">$\pu{N*kg-1}$</span> &emsp; $z$ en <span class="corr">$\pu{m}$</span></p>
<p class="fragment fade-up">Axe vers le <span class="imp">haut</span>, $E_{pp} = 0$ en $z = 0$.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`On place l'origine des altitudes sur la table <span class="nb">plutôt qu'au sol. Ce qui ne change pas, c'est…</span>`
    a1=`$E_{pp}$`
    a2=`$\Delta E_{pp}$`
    a3=`$z$`
    a4=`rien`
    bonne="2"
    expl=`Seules les variations ont un sens physique.` >}}

---

<div><img class="dessin" style="width:960px" src="/egiemeca/origine.svg" alt="Deux origines, une même variation"></div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/egiemeca/p-mec.svg" alt="Pendule et ses énergies">
<span class="num">5</span>
<h2>L’énergie mécanique</h2>
</div>

---

<h3>Énergie mécanique</h3>
<p class="formule fragment fade-up">$E_m = E_c + E_{pp}$</p>
<p class="fragment fade-up">Si seul le poids travaille&nbsp;: $\Delta E_c = W_{AB}\!\left(\vec{P}\right) = -\Delta E_{pp}$</p>
<p class="fragment fade-up">$\Delta E_m =$ <span class="corr">$0$</span>&nbsp;: elle <span class="imp">se conserve</span>.</p>

---

<img class="ch-photo" data-src="/egiemeca/xkcd.png" alt="Dessin xkcd : un professeur s’apprête à lâcher une lourde boule tenue contre le visage d’une personne" style="height:520px">
<p class="credit">xkcd.com, Randall Munroe, CC BY-NC 2.5</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`On lâche la boule au ras du menton, sans élan. <span class="nb">Elle revient…</span>`
    a1=`avant le menton`
    a2=`au menton, au mieux`
    a3=`un peu plus loin`
    a4=`cela dépend de sa masse`
    bonne="2"
    expl=`Pour aller plus loin, il lui faudrait plus d'énergie qu'au départ.` >}}

---

{{< youtube-slide id="77ZF50ve6rs" ratio="16x9" >}}

{{%note%}}
Walter Lewin, professeur au MIT.
{{%/note%}}

---

<div><img class="dessin" style="width:960px" src="/egiemeca/positions.svg" alt="En haut, en route, en bas"></div>

---

<div class="sw" data-w="pendule"></div>

{{%note%}}
Sans frottement, puis avec. Demander l'allure des trois courbes avant de lâcher.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Deux billes partent ensemble&nbsp;: l'une par un creux, <span class="nb">l'autre par une pente douce. La première arrivée…</span>`
    a1=`celle du creux`
    a2=`celle de la pente douce`
    a3=`les deux ensemble`
    a4=`la plus lourde`
    bonne="1"
    expl=`Son chemin est plus long, mais elle va plus vite en bas.` >}}

---

{{< youtube-slide id="88NZStgiIt0" ratio="16x9" start="190" >}}

{{%note%}}
Bruce Yeany, Homemade Science.
{{%/note%}}

---

<div class="sw" data-w="piste"></div>

{{%note%}}
À l'arrivée, les vitesses sont égales : même dénivelé.
{{%/note%}}

---

<p class="ask">Vitesse en D, en E, en B, en C&nbsp;?</p>
<div><img class="dessin" style="width:860px" src="/egiemeca/piste-ex.svg" alt="Altitudes des points des deux pistes"></div>
<p class="fragment fade-up">$v = \sqrt{2\,g\,(z_A - z)}$&nbsp;: $\pu{10,8}$ ; $\pu{10,8}$ ; $\pu{9,4}$ ; $\pu{7,7 m*s-1}$</p>

---

<div><img class="dessin" style="width:900px" src="/egiemeca/etages.svg" alt="50 km/h équivaut à une chute de 10 mètres"></div>

{{%note%}}
h = v²/2g : la masse n'intervient pas.
{{%/note%}}

---

<h3>Quand ça frotte</h3>
<p class="formule fragment fade-up">$\Delta E_m = \sum W_{AB}\!\left(\vec{F}_{nc}\right)$</p>
<p class="fragment fade-up">Somme des travaux des forces <span class="imp">non conservatives</span>.</p>
<p class="fragment fade-up">Un frottement <span class="corr">diminue</span> l'énergie mécanique.<br>La différence est dissipée en <span class="corr">chaleur</span>.</p>

---

<div><img class="dessin" style="width:980px" src="/egiemeca/conserve.svg" alt="Avec et sans frottement"></div>

---

<div><img class="dessin" style="width:900px" src="/egiemeca/bilan.svg" alt="Énergie mécanique en A et en B"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une balle rebondit sur le sol. <span class="nb">Son énergie mécanique suit le graphique…</span>`
    a1=`1`
    a2=`2`
    a3=`3`
    a4=`4`
    img="/egiemeca/q-graphes.svg" alt="Quatre évolutions de l’énergie mécanique"
    bonne="4"
    expl=`Constante en l'air, elle chute à chaque choc.` >}}

---

<div class="sw" data-w="rebond"></div>

{{%note%}}
Balle magique 85 %, balle de tennis 55 %, pâte à modeler 0 % de l'énergie conservée à chaque choc.
{{%/note%}}

---

<img class="ch-photo" data-src="/egiemeca/jetdeau.jpg" alt="Le jet d’eau de Genève" style="height:470px">
<p>Jet d'eau de Genève&nbsp;: 140&nbsp;m.<br><span class="imp">Vitesse minimale de l'eau à la sortie&nbsp;?</span></p>

---

<p class="fragment fade-up">$\dfrac{1}{2}\,m\,v^2 = m\,g\,h$</p>
<p class="formule moy fragment fade-up">$v = \sqrt{2\,g\,h} = \sqrt{2 \times 9{,}8 \times 140} = \pu{52 m*s-1}$</p>
<p class="fragment fade-up">Soit 190&nbsp;km/h. La vitesse réelle est de 200&nbsp;km/h&nbsp;: l'air freine l'eau.</p>

---

<p class="ask">Armand Duplantis court à $\pu{37 km/h}$.<br>À quelle hauteur peut-il espérer monter&nbsp;?</p>
<div><img class="dessin" style="width:800px" src="/egiemeca/perche.svg" alt="Courir, plier la perche, franchir"></div>

{{%note%}}
h = v²/2g = 5,4 m. Centre de masse au départ : 57 % de 1,81 m, soit 1,0 m. Total : 6,4 m environ. Record : 6,31 m, 12 mars 2026.
{{%/note%}}

---

<p class="fragment fade-up">Le centre de masse s'élève de $\dfrac{v^2}{2\,g} =$ <span class="corr">$\pu{5,4 m}$</span></p>
<p class="fragment fade-up">Il part de $\pu{1,0 m}$ environ&nbsp;: <span class="corr">$\pu{6,4 m}$</span></p>
<p class="ask fragment fade-up">À quoi sert la perche&nbsp;?</p>
<p class="fragment fade-up">À mettre l'énergie cinétique en réserve, puis à la rendre <span class="imp">vers le haut</span>.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<h2>Pour les curieux</h2>
</div>

---

{{< youtube-slide id="ivc3-Tt56Uo" ratio="16x9" >}}

{{%note%}}
Sciencesilencieuse : énergie cinétique et travail.
{{%/note%}}

---

{{< youtube-slide id="peCItLpo3f4" ratio="16x9" >}}

{{%note%}}
Sciencesilencieuse : énergie mécanique.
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
    q=`Une voiture passe de 30 à 90&nbsp;km/h. <span class="nb">Son énergie cinétique est multipliée par…</span>`
    a1=`2`
    a2=`3`
    a3=`6`
    a4=`9`
    bonne="4"
    expl=`$3^2 = 9$` >}}

---

{{< qcm-ciel
    q=`Un objet de 4&nbsp;kg va à 5&nbsp;m/s. <span class="nb">$E_c$ vaut…</span>`
    a1=`10&nbsp;J`
    a2=`20&nbsp;J`
    a3=`50&nbsp;J`
    a4=`100&nbsp;J`
    bonne="3"
    expl=`$\dfrac{1}{2} \times 4 \times 5^2$` >}}

---

{{< qcm-ciel
    q=`Une force de 10&nbsp;N, à 60° du déplacement, <span class="nb">agit sur 6&nbsp;m. Son travail vaut…</span>`
    a1=`0&nbsp;J`
    a2=`30&nbsp;J`
    a3=`60&nbsp;J`
    a4=`−60&nbsp;J`
    bonne="2"
    expl=`$10 \times 6 \times 0{,}5$` >}}

---

{{< qcm-ciel
    q=`La réaction normale d'une route <span class="nb">a un travail…</span>`
    a1=`moteur`
    a2=`résistant`
    a3=`nul`
    a4=`qui dépend de la pente`
    bonne="3"
    expl=`Elle est perpendiculaire au déplacement.` >}}

---

{{< qcm-ciel
    q=`Un ascenseur monte. Le travail de son poids <span class="nb">est…</span>`
    a1=`moteur`
    a2=`résistant`
    a3=`nul`
    a4=`égal à son énergie cinétique`
    bonne="2"
    expl=`Le poids est opposé au déplacement.` >}}

---

{{< qcm-ciel
    q=`$\Delta E_c$ est égale à la somme des travaux… <span class="nb"></span>`
    a1=`du poids`
    a2=`des frottements`
    a3=`des forces non conservatives`
    a4=`de toutes les forces`
    bonne="4"
    expl=`C'est le théorème de l'énergie cinétique.` >}}

---

{{< qcm-ciel
    q=`Une force conservative a un travail <span class="nb">qui ne dépend pas…</span>`
    a1=`du chemin suivi`
    a2=`de sa valeur`
    a3=`des points A et B`
    a4=`de la masse`
    bonne="1"
    expl=`Exemple&nbsp;: le poids.` >}}

---

{{< qcm-ciel
    q=`Un livre de 2&nbsp;kg monte de 1&nbsp;m. <span class="nb">$E_{pp}$ varie de…</span>`
    a1=`+2&nbsp;J`
    a2=`+20&nbsp;J environ`
    a3=`−20&nbsp;J environ`
    a4=`0&nbsp;J`
    bonne="2"
    expl=`$2 \times 9{,}8 \times 1$` >}}

---

{{< qcm-ciel
    q=`En chute libre, $E_{pp}$ perd 30&nbsp;J. <span class="nb">$E_c$…</span>`
    a1=`perd 30&nbsp;J`
    a2=`ne change pas`
    a3=`gagne 15&nbsp;J`
    a4=`gagne 30&nbsp;J`
    bonne="4"
    expl=`$E_m$ se conserve.` >}}

---

{{< qcm-ciel
    q=`$E_m$ passe de 100 à 60&nbsp;J sur 20&nbsp;m. <span class="nb">Le frottement constant vaut…</span>`
    a1=`2&nbsp;N`
    a2=`3&nbsp;N`
    a3=`5&nbsp;N`
    a4=`40&nbsp;N`
    bonne="1"
    expl=`$-f \times 20 = 60 - 100$` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/egiemeca/">Retour au site</a>
