+++
title = "Mécanique"
outputs = ["Reveal"]
deck_css = "css/sti2d.css"
[reveal_hugo]
theme = "white"
width = 1120
height = 700
margin = 0.09
center = false
transition = "slide"
highlight_theme = "atom-one-dark-reasonable"
+++

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/mecanique/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "mecanique" "mouvement" >}}

{{< titre titre="Mécanique" sous="Des forces au mouvement" dessin="mecanique/hero" l="450" >}}

---

{{%section%}}

{{< partie n="1" titre="Principe fondamental de la dynamique" sous="Ce que fait une force" dessin="mecanique/p1" >}}

---

<video controls loop data-autoplay muted style="height:610px;margin:0 auto" src="/inertietramp.mp4"></video>

{{%note%}}
Pourquoi retombent-ils sur le trampoline alors que le camion avance ?
{{%/note%}}

---

<h3>Pourquoi retombent-ils au bon endroit ?</h3>

{{< dessin "mecanique/inertie" 1000 >}}

<p class="fragment">Rien ne les pousse vers l'avant… et rien ne les freine. <span class="imp">Sans force horizontale, la vitesse horizontale ne change pas.</span></p>

---

{{< youtube-slide id="j1URC2G2qnc" ratio="16x9" >}}

---

<h3>À quoi sert alors une force ?</h3>

<p class="ask">Entretenir la vitesse ?</p>
<p class="ask fragment">Non : la <b>modifier</b> !</p>

{{< dessin "mecanique/trois" 960 "fragment" >}}

---

<h3>Trois accélérateurs dans une voiture</h3>

<img class="cadre-img" src="/normpeople.png" alt="Volant, frein et accélérateur sont tous des accélérateurs pour un physicien" style="height:530px">

---

<h3>Pousser, laisser aller, freiner</h3>

{{< anim "pousser" >}}

---

<h3>Plusieurs forces : une résultante</h3>

{{< dessin "mecanique/resultante" 1000 >}}

<p class="fragment">Seule compte la somme $\sum \vec{F}_{\text{ext}}$ des forces <b>extérieures</b> : la <span class="imp">résultante</span> $\vec{F}$.</p>

---

<h3>Principe fondamental de la dynamique</h3>

<p class="formule">$\vec{F} = m\,\vec{a}$</p>
<div class="leg">
<span>$F$</span><span>résultante des forces</span><span>N</span>
<span>$m$</span><span>masse</span><span>kg</span>
<span>$a$</span><span>accélération</span><span>m·s<sup>−2</sup></span>
</div>
<p class="fragment">$\vec{F}$ et $\vec{a}$ ont même direction et même sens. En ligne droite, on écrit simplement $F = ma$.</p>

---

<h3>Dans les deux sens</h3>

<div class="cases" style="font-size:.84em">
<div style="width:530px"><h2>Des forces au mouvement</h2><p>Une voiture de 1 200 kg reçoit une résultante de 3,0 kN.</p><p class="fragment">$a = \dfrac{F}{m} = \dfrac{3000}{1200} = \pu{2,5 m*s-2}$</p></div>
<div style="width:530px"><h2>Du mouvement aux forces</h2><p>Un train de 400 t gagne 0,50 m·s<sup>−1</sup> chaque seconde.</p><p class="fragment">$F = 4{,}0\times10^{5}\times 0{,}50$<br>$\phantom{F} = \pu{2,0E5 N}$</p></div>
</div>

---

{{< qcm-sti
    q=`Un cycliste roule en ligne droite à vitesse constante. La résultante des forces qui s'exercent sur lui est…`
    a1=`dirigée vers l'avant`
    a2=`dirigée vers l'arrière`
    a3=`nulle`
    a4=`égale à son poids`
    bonne="3"
    expl=`La vitesse ne change pas : a = 0, donc F = 0. La poussée de la route compense exactement les frottements.` >}}

---

<p class="ask">À vous</p>
<p><a class="bouton" href="/tsti/tdpfd/">TD : parachutiste, coup de poing, skieur</a></p>

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Chute libre" sous="Quand le poids est seul" dessin="mecanique/p2" >}}

---

<h3>Laquelle est une chute libre ?</h3>

<video controls loop style="height:520px;margin:0 auto" src="/ballon.mp4"></video>

{{%note%}}
Le parachutiste, malgré l'expression, n'est pas en chute libre : l'air le freine. Le ballon, lui, l'est presque, y compris quand il monte.
{{%/note%}}

---

<h3>Chute libre</h3>

<p>Mouvement d'un système soumis à <span class="imp">son seul poids</span>.</p>
<table class="t">
<tr class="fragment"><td>ballon de basket, en montant comme en descendant</td><td><b class="vt">presque libre</b></td></tr>
<tr class="fragment"><td>parachutiste, même avant l'ouverture</td><td><b class="rg">pas libre</b> : l'air freine</td></tr>
<tr class="fragment"><td>station spatiale en orbite</td><td><b class="vt">libre</b></td></tr>
</table>

---

<h3>Boule et plume</h3>

{{< anim "chute" >}}

---

<h3>Pourquoi ensemble ?</h3>

{{< dessin "mecanique/masses" 820 >}}

<p class="fragment">Dix fois plus attiré, dix fois plus dur à mettre en mouvement. &nbsp; $a = \dfrac{mg}{m} = g$</p>

---

<h3>Et si on le lance ?</h3>

{{< anim "lancer" >}}

---

{{< youtube-slide id="fqBpRkrvcl0" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="La chute, preuves en images" sous="Un dinosaure, une boule et un athlète" dessin="mecanique/p5" >}}

---

<video controls loop data-autoplay muted style="width:1080px;margin:0 auto" src="/dinochutelibre.mp4"></video>

---

<h3>Combien d'images par seconde ?</h3>

<img class="cadre-img" src="/dinochutelibre.png" alt="Chute de la figurine : 113 points en 140 images, la figurine mesure 20 cm soit 527 points" style="height:560px">

---

<h3>La caméra</h3>

<div class="calcul">
<p class="fragment">Hauteur de chute : &nbsp; $h = \dfrac{113}{527}\times 20 = \pu{4,3 cm}$</p>
<p class="fragment">Durée : &nbsp; $\Delta t = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2\times0{,}043}{9{,}8}} = \pu{0,094 s}$</p>
<p class="fragment">Cadence : &nbsp; $\dfrac{140}{0{,}094} \approx$ <b>1 500 images par seconde</b></p>
</div>

---

<h3>De quelle hauteur tombe la boule ?</h3>

<img class="cadre-img" src="/dinochutelibre2.png" alt="Chute de la boule : 246 points en 8 images, la boule mesure 30 cm soit 511 points" style="height:560px">

---

<h3>La boule</h3>

<div class="calcul">
<p class="fragment">Distance parcourue : &nbsp; $d = \dfrac{246}{511}\times 30 = \pu{14 cm}$</p>
<p class="fragment">Durée : &nbsp; $\dfrac{8}{1500} = \pu{5,3 ms}$</p>
<p class="fragment">Vitesse : &nbsp; $v = \dfrac{0{,}144}{5{,}3\times10^{-3}} = \pu{27 m*s-1}$</p>
<p class="fragment">Hauteur : &nbsp; $h = \dfrac{v^2}{2g} = \dfrac{27^2}{2\times 9{,}8} \approx$ <b>37 m</b></p>
</div>

---

<h3>Le saut de DK Metcalf</h3>

<div class="cote">
<div>
<p>Joueur de football américain :<br>103 kg, 1,91 m.</p>
<p>Saut vertical mesuré lors de son recrutement : <b>1,03 m</b>.</p>
<p class="ask">Que vaut le saut<br>de cette vidéo ?</p>
</div>
<video controls loop style="height:560px" src="/sauttwitter.mp4"></video>
</div>

---

<h3>Pointage image par image</h3>

<video controls loop data-autoplay muted style="height:440px;margin:0 auto" src="/analysesaut.mp4"></video>
<p><a class="bouton" href="https://physlets.org/tracker/trackerJS/">Tracker en ligne</a></p>

---

<h3>Est-ce bien une chute libre ?</h3>

<img class="cadre-img" src="/resulsaut.png" alt="Hauteur en fonction du temps et ajustement parabolique" style="width:900px">
<p class="fragment">Pendant le vol, les points suivent une parabole : l'accélération est constante.</p>

---

<h3>Quelle valeur de g ?</h3>

<p>Accélération constante : &nbsp; $y(t) = \dfrac{1}{2}a\,t^2 + v_0\,t + y_0$</p>
<div class="calcul">
<p class="fragment">Ajustement : &nbsp; $y = -5{,}27\,t^2 + 8{,}8\,t - 3{,}55$</p>
<p class="fragment">$\dfrac{1}{2}a = -5{,}27$, &nbsp; donc &nbsp; $g = \pu{10,5 m*s-2}$</p>
</div>
<p class="ask fragment">7 % de trop : que faut-il corriger ?</p>

---

<h3>L'échelle !</h3>

<img class="cadre-img" src="/resulsaut4.png" alt="Même ajustement avec une échelle de 1,78 m" style="width:880px">
<p>Le joueur n'est pas bien droit : avec 1,78 m au lieu de 1,91 m, &nbsp; $g = 2\times4{,}91 = \pu{9,82 m*s-2}$.</p>

---

<h3>L'énergie mécanique se conserve</h3>

{{< dessin "mecanique/barres" 940 >}}

<p class="fragment">Sans frottement : &nbsp; $\dfrac{1}{2}mv_0^2 = mgh$, &nbsp; donc &nbsp; $h = \dfrac{v_0^2}{2g}$</p>

---

<h3>Un saut de 1,4 m ?</h3>

<img class="cadre-img" src="/resulsaut3.png" alt="Vitesse initiale 5,6 m/s et hauteur 1,4 m lues sur le pointage" style="width:1090px">
<p class="fragment">$h = \dfrac{5{,}6^2}{2\times9{,}8} = \pu{1,6 m}$ : l'énergie suffit… mais le record du monde sans élan est de 1,17 m !</p>

---

<h3>D'où vient l'erreur ?</h3>

<ul>
<li class="fragment">Le centre de gravité est difficile à suivre : les bras et les jambes bougent.</li>
<li class="fragment">L'échelle dépend de la posture.</li>
<li class="fragment">À l'instant choisi, les pieds touchaient encore le sol : le vol n'avait pas commencé.</li>
</ul>
<p class="fragment">La durée du vol, elle, ne dépend d'aucune échelle. Parabole de 0,37 s à 1,30 s :</p>
<p class="fragment corr">$h = \dfrac{1}{2}g\left(\dfrac{0{,}93}{2}\right)^2 = \pu{1,06 m}$</p>

---

<h3>La poussée des jambes</h3>

<div class="cote inv">
<img class="cadre-img" src="/resulsaut2.png" alt="Ajustement parabolique pendant l'impulsion" style="width:560px">
<div style="font-size:.88em">
<p>Pendant l'impulsion : &nbsp; $y = 11{,}7\,t^2 + \ldots$</p>
<p class="fragment">$a = 2 \times 11{,}7 = \pu{23 m*s-2}$</p>
<p class="fragment">PFD : &nbsp; $F_{\text{sol}} - mg = ma$</p>
<p class="fragment corr">$F_{\text{sol}} = 103 \times (9{,}8 + 23)$<br>$F_{\text{sol}} = \pu{3,4 kN}$</p>
<p class="fragment petit">Plus de trois fois son poids.</p>
</div>
</div>

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Énergie cinétique et travail" sous="Ce qu'il faut pour lancer ou arrêter" dessin="mecanique/p3" >}}

---

<h3>Freiner deux fois plus vite</h3>

{{< anim "frein" >}}

---

<h3>Énergie cinétique</h3>

<div class="deux">
<p class="formule">$E_c = \dfrac{1}{2}\,m\,v^2$</p>
<div class="leg">
<span>$E_c$</span><span>énergie cinétique</span><span>J</span>
<span>$m$</span><span>masse</span><span>kg</span>
<span>$v$</span><span>vitesse</span><span>m·s<sup>−1</sup></span>
</div>
</div>
<p class="fragment petit">Convertir la vitesse : &nbsp; $\pu{1 m*s-1} = \pu{3,6 km*h-1}$</p>

---

<h3>Du court au stade</h3>

<table class="t">
<tr><th></th><th>masse</th><th>vitesse</th><th>énergie cinétique</th></tr>
<tr><td>balle de tennis</td><td>58,5 g</td><td>200 km/h</td><td><span class="fragment">90 J</span></td></tr>
<tr><td>ballon de foot</td><td>450 g</td><td>100 km/h</td><td><span class="fragment">174 J</span></td></tr>
<tr><td>balle de pistolet</td><td>8,10 g</td><td>400 m/s</td><td><span class="fragment">650 J</span></td></tr>
<tr><td>rugbyman</td><td>100 kg</td><td>25 km/h</td><td><span class="fragment">2,4 kJ</span></td></tr>
</table>

---

{{< youtube-slide id="3a2qOozWpr0" ratio="16x9" >}}

---

<h3>Le travail d'une force</h3>

{{< anim "travail" >}}

---

<h3>Travail d'une force constante</h3>

<div class="cote">
<div>
<p class="formule moy">$W = \vec{F}\cdot\overrightarrow{AB} = F \times AB \times \cos\alpha$</p>
<div class="leg">
<span>$W$</span><span>travail</span><span>J</span>
<span>$F$</span><span>force</span><span>N</span>
<span>$AB$</span><span>déplacement</span><span>m</span>
</div>
</div>
<div class="fig" style="width:520px">{{< dessin "mecanique/alpha" 520 >}}</div>
</div>

---

<h3>Le signe du travail</h3>

{{< dessin "mecanique/cas" 1000 >}}

---

<h3>La réaction normale ne travaille pas</h3>

<p>La force d'un support, sans frottement, est toujours <span class="imp">perpendiculaire</span> au déplacement.</p>
<p class="formule moy fragment">$\cos 90^\circ = 0 \quad\Rightarrow\quad W(\vec{N}) = 0$</p>

---

<h3>Le travail du poids</h3>

{{< dessin "mecanique/poids" 900 >}}

<p class="formule moy">$W(\vec{P}) = mg\,(z_A - z_B)$</p>
<p class="fragment petit">Seul le dénivelé compte, pas le chemin. Moteur en descente, résistant en montée, nul à plat.</p>

---

<h3>Théorème de l'énergie cinétique</h3>

{{< dessin "mecanique/tec" 820 >}}

<p class="formule moy">$E_{c,\,finale} - E_{c,\,initiale} = \sum W$</p>
<p class="fragment petit">Sans travail, ou si les travaux se compensent, la vitesse est la même à l'arrivée qu'au départ.</p>

---

{{< youtube-slide id="ivc3-Tt56Uo" ratio="16x9" >}}

---

{{< qcm-sti
    q=`Une voiture freine avec la même force à 100 km/h qu'à 50 km/h. Sa distance de freinage est…`
    a1=`la même`
    a2=`2 fois plus grande`
    a3=`4 fois plus grande`
    a4=`50 fois plus grande`
    bonne="3"
    expl=`F × d = ½ m v² : la vitesse double, l'énergie quadruple, la distance aussi.` >}}

{{%/section%}}

---

{{%section%}}

{{< slide class="plein" background-image="/camionfreinage.png" background-size="cover" >}}

---

<h3>Freinage d'un camion</h3>

<p>Un camion de 20 tonnes descend une pente à 8 % à la vitesse de 72 km/h. Il freine et met 500 m pour s'arrêter.</p>
<p class="ask">Que vaut la force de freinage,<br>supposée constante ?</p>
<p class="petit mut">On néglige les autres frottements ; $g = \pu{10 m*s-2}$.</p>

---

<h3>Le schéma</h3>

{{< dessin "mecanique/camion" 900 >}}

<p class="petit">Dénivelé : $500 \times 8\,\% = \pu{40 m}$ &nbsp; (pente exagérée sur le dessin)</p>

---

<h3>Les énergies</h3>

<div class="calcul">
<p>Au départ : &nbsp; $E_{c,i} = \dfrac{1}{2}\times 20\times10^{3}\times\left(\dfrac{72}{3{,}6}\right)^2 = \pu{4,0E6 J}$</p>
<p class="fragment">À l'arrivée : &nbsp; $E_{c,f} = \pu{0 J}$</p>
</div>

---

<h3>Les travaux</h3>

<div class="calcul">
<p>Réaction de la route : &nbsp; $W(\vec{N}) = 0$ &nbsp; (perpendiculaire)</p>
<p class="fragment">Poids : &nbsp; $W(\vec{P}) = 20\times10^{3}\times 10\times 40 = \pu{8,0E6 J}$ &nbsp; (moteur)</p>
<p class="fragment">Freins : &nbsp; $W(\vec{F}) = F\times 500\times\cos180^\circ = -500\,F$ &nbsp; (résistant)</p>
</div>

---

<h3>Le théorème</h3>

<div class="calcul">
<p>$0 - 4{,}0\times10^{6} = 0 + 8{,}0\times10^{6} - 500\,F$</p>
<p class="fragment">$F = \dfrac{12\times10^{6}}{500}$</p>
</div>
<p class="corr fragment">$F = \pu{2,4E4 N} = \pu{24 kN}$</p>
<p class="fragment petit">Les freins absorbent l'énergie cinétique, et deux fois plus encore à cause de la descente : 12 MJ de chaleur.</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="5" titre="Forces de frottement" sous="Dans un fluide ou entre solides" dessin="mecanique/p4" >}}

---

<h3>Deux familles</h3>

<table class="t">
<tr><th></th><th>solide sur solide</th><th>solide dans un fluide</th></tr>
<tr><td>exemples</td><td>freins, semelle, ski</td><td>parachute, voiture, bateau</td></tr>
<tr class="fragment"><td>selon la vitesse</td><td>à peu près constant</td><td>augmente comme $v^2$ dans l'air</td></tr>
<tr class="fragment"><td>selon la surface</td><td>presque aucun effet</td><td>proportionnel à la surface de face</td></tr>
</table>
<p class="fragment"><a class="bouton" href="/tsti/tdfrotte/">TD : goutte d'huile, pièce de monnaie, TGV</a></p>

{{%/section%}}

---

<p class="ask">Et pour faire tourner ?</p>
<p><a class="bouton" href="/tsti/mecarot/">Forces et rotation</a></p>

---

{{< fin "mecanique" >}}
