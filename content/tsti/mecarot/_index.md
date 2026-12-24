+++
title = "Forces et rotation"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/mecarot/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "mecarot" "mouvement" >}}

{{< titre titre="Forces et rotation" sous="Moments, couples et équilibre" dessin="mecarot/hero" l="450" >}}

---

{{%section%}}

{{< partie n="1" titre="Moment d'une force" sous="La capacité à faire tourner" dessin="mecarot/p1" >}}

---

<h3>Pourquoi se suspendre dans le vide ?</h3>

<img class="cadre-img" src="/rappelbateau.png" alt="Deux équipiers d'un dériveur, l'un au trapèze à l'extérieur du bateau" style="height:520px">

{{%note%}}
Dans quel sens cherchent-ils à faire pivoter le bateau ? Pourquoi s'éloigner autant de la coque ?
{{%/note%}}

---

<h3>Où pousser une porte ?</h3>

{{< dessin "mecarot/porte" 980 >}}

<p class="fragment">Loin des gonds, et perpendiculairement à la porte.</p>

---

<h3>Force et moment</h3>

{{< dessin "mecarot/tr" 860 >}}

---

<h3>Serrer un écrou</h3>

{{< anim "levier" >}}

---

<h3>Moment d'une force</h3>

<div class="cote">
<div>
<p class="formule moy">$\mathcal{M}_\Delta(\vec{F}) = F \times d$</p>
<div class="leg">
<span>$\mathcal{M}$</span><span>moment</span><span>N·m</span>
<span>$F$</span><span>force</span><span>N</span>
<span>$d$</span><span>bras de levier</span><span>m</span>
</div>
</div>
<div class="fig" style="width:560px">{{< dessin "mecarot/bras" 560 >}}</div>
</div>
<p class="petit">Bras de levier : distance entre l'axe $\Delta$ et la <b>droite</b> qui porte la force.</p>

---

<h3>Bras de levier maximal</h3>

{{< dessin "mecarot/brasperp" 700 >}}

<p>Force perpendiculaire à la planche : &nbsp; $d$ est la distance entière jusqu'à l'axe.</p>

---

<h3>Couple de forces</h3>

<div class="cote">
<div>
<p>Deux forces opposées de même valeur, de part et d'autre de l'axe : elles ne déplacent rien, elles <span class="imp">font tourner</span>.</p>
<div class="calcul fragment"><p>$C = F\times\dfrac{d}{2} + F\times\dfrac{d}{2}$</p></div>
<p class="formule moy fragment">$C = F \times d$</p>
</div>
<div class="fig" style="width:500px">{{< dessin "mecarot/couple" 500 >}}</div>
</div>

---

{{< slide background="#12304d" >}}

<h3>Démonter une roue</h3>

<img src="/demontepneu.png" alt="Clé en croix sur une roue : deux forces opposées distantes de d" style="height:470px;margin:0 auto">

<p class="petit">Deux mains à 250 N, écartées de 40 cm : &nbsp; $C = 250 \times 0{,}40 = \pu{100 N*m}$</p>

---

{{< qcm-sti
    q=`Un écrou résiste avec une clé de 20 cm. On glisse un tube pour porter le bras de levier à 60 cm. À force égale, le moment est…`
    a1=`inchangé`
    a2=`3 fois plus grand`
    a3=`9 fois plus grand`
    a4=`3 fois plus petit`
    bonne="2"
    expl=`Le moment est proportionnel au bras de levier. C'est aussi un bon moyen de casser l'écrou !` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Équilibre" sous="Ni translation, ni rotation" dessin="mecarot/p2" >}}

---

<h3>Mettre la planche à l'horizontale</h3>

{{< anim "balance" >}}

---

<h3>Deux conditions</h3>

<div class="cases">
<div style="width:500px"><h2>Pas de translation</h2><p>La somme des <b>forces</b> est nulle.</p></div>
<div style="width:500px"><h2>Pas de rotation</h2><p>Les <b>moments</b> dans un sens compensent les moments dans l'autre.</p></div>
</div>
<p class="fragment petit">À l'équilibre, l'axe se choisit où l'on veut. Bon choix : là où s'applique une force inconnue, son moment devient nul.</p>

---

<h3>Bob ou Jack ?</h3>

{{< dessin "mecarot/bob" 900 >}}

<p class="ask">Qui porte le plus ? Combien chacun ?</p>

---

<h3>Moments par rapport à G</h3>

{{< dessin "mecarot/bobcorr" 760 >}}

<div class="calcul" style="font-size:.86em">
<p class="fragment">Rotation : &nbsp; $F_{\text{Bob}}\times 3 = F_{\text{Jack}}\times 2$ &nbsp;&nbsp;&nbsp; Translation : &nbsp; $F_{\text{Bob}} + F_{\text{Jack}} = 1000$</p>
<p class="fragment">$F_{\text{Bob}} = \pu{400 N}$ &nbsp; et &nbsp; $F_{\text{Jack}} = \pu{600 N}$ : le plus près de G porte le plus.</p>
</div>

---

<h3>Et dans l'escalier ?</h3>

{{< dessin "mecarot/penche" 900 >}}

<p class="ask">Qui porte le plus ?</p>

---

<h3>Personne</h3>

{{< dessin "mecarot/penchecorr" 860 >}}

<p>Forces verticales : seules comptent les distances <b>horizontales</b>. Elles sont égales, les forces aussi.</p>

---

<h3>Le chat pèse la planche</h3>

{{< dessin "mecarot/chat" 960 >}}

<p>Un poil plus loin, tout bascule. <span class="ask">Quelle est la masse de la planche ?</span></p>

---

<h3>À la limite du basculement</h3>

{{< dessin "mecarot/chatcorr" 960 >}}

<p class="petit fragment">L'appui de gauche ne porte plus rien. Moments par rapport à l'autre appui :</p>
<p class="corr fragment">$mg\times 1 = 5g\times 1{,}5$ &nbsp; donc &nbsp; $m = \pu{7,5 kg}$</p>

---

<h3>Où est votre centre de masse ?</h3>

<img class="cadre-img" src="/exobalance.png" alt="Personne allongée sur une planche posée sur deux balances, 380 N aux pieds, 280 N à la tête" style="width:1040px">

---

<h3>Deux balances, deux équations</h3>

<div class="cote">
<div class="calcul" style="font-size:.86em">
<p>$P = 380 + 280 - 49 = \pu{611 N}$</p>
<p class="fragment">$m = \dfrac{611}{9{,}8} = \pu{62 kg}$</p>
<p class="fragment">Moments, axe à gauche :<br>$280\times 2{,}50 = 49\times 1{,}25 + 611\,x$</p>
<p class="fragment">$x = \pu{1,05 m}$</p>
</div>
<div class="fig" style="width:600px">{{< dessin "mecarot/balancecorr" 600 >}}</div>
</div>
<p class="petit fragment">Le centre de masse se trouve à environ 1,05 m de la balance placée sous les pieds : un peu sous le nombril.</p>

---

<h3>Défi : toucher ses pieds, dos au mur</h3>

<img class="cadre-img" src="/defipiedmur.png" alt="Le centre de masse sort de la zone d'appui quand les jambes sont contre un mur" style="width:900px">

{{%note%}}
Le centre de masse doit rester au-dessus des pieds. Contre le mur, impossible de reculer les fesses.
{{%/note%}}

---

{{< youtube-slide id="2VpzHJ_R55I" ratio="4x3" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="L'échelle" sous="Jusqu'où Bob peut-il monter ?" dessin="mecarot/p5" >}}

---

<h3>Que peut-il se passer ?</h3>

{{< dessin "mecarot/echelle" 900 >}}

---

<img class="cadre-img" src="https://i.imgur.com/B5UNLuv.gif" alt="Un homme tombe avec son échelle, dont le pied glisse" style="width:900px">

---

<h3>Bilan des forces</h3>

{{< dessin "mecarot/echelleforces" 860 >}}

---

<h3>Mise en équations</h3>

<div class="calcul" style="font-size:.84em">
<p>Forces verticales : &nbsp; $F_N = (80 + 10)\,g = 90\,g$</p>
<p class="fragment">Forces horizontales : &nbsp; $F_T = F_{\text{mur}}$</p>
<p class="fragment">Moments par rapport au pied, Bob à la distance $x\,L$ :<br>$F_{\text{mur}}\,L\sin\theta = 80\,g\,xL\cos\theta + 10\,g\,\dfrac{L}{2}\cos\theta$ &nbsp;⇒&nbsp; $F_T = \dfrac{(80x + 5)\,g}{\tan\theta}$</p>
<p class="fragment">Pas de glissement tant que $F_T \leqslant \mu F_N$ : &nbsp; $80x + 5 \leqslant 0{,}6\times 90\times\tan50^\circ = 64$</p>
</div>
<p class="corr fragment">$x \leqslant 0{,}74$ : le pied glisse avant le septième barreau.</p>

---

<h3>Essai</h3>

{{< anim "echelle" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Quand le support accélère" sous="Se cabrer, basculer, se pencher" dessin="mecarot/p3" >}}

---

{{< qcm-sti
    q=`Une voiture accélère fort. Que se passe-t-il ?`
    a1=`elle pique du nez`
    a2=`elle se cabre`
    a3=`ni l'un ni l'autre`
    a4=`cela dépend si c'est une traction ou une propulsion`
    bonne="2"
    tag="À votre avis"
    expl=`La route pousse toujours vers l'avant, sous le centre de gravité.` >}}

---

<h3>La route pousse sous le centre de gravité</h3>

{{< dessin "mecarot/voiture" 820 >}}

<p>L'arrière est plus chargé, l'avant allégé. <span class="fragment">Au freinage, tout s'inverse.</span></p>

---

<h3>Une caisse dans un camion</h3>

{{< anim "camion" >}}

---

<h3>L'accélération limite</h3>

<div class="cote">
<div class="calcul" style="font-size:.84em">
<p>Au bord du basculement, tout l'appui est sur l'arête arrière.</p>
<p class="fragment">PFD : &nbsp; $R_T = ma$ &nbsp; et &nbsp; $R_N = mg$</p>
<p class="fragment">Moments par rapport à G :<br>$R_T \times H = R_N \times \dfrac{D}{2}$</p>
</div>
<div class="fig" style="width:480px">{{< dessin "mecarot/caisse" 480 >}}</div>
</div>
<p class="corr fragment">$a_{\text{max}} = \dfrac{gD}{2H}$</p>
<p class="petit fragment">Caisse de 1 m de large et 2 m de haut : G est à $H = \pu{1 m}$, donc $a_{\text{max}} = \pu{4,9 m*s-2}$.</p>

---

{{< slide background="#12304d" >}}

<h3>Un poids penché</h3>

<div class="deux">
<img src="/camionpoidsapp.png" alt="Poids apparent dans un camion qui accélère" style="height:360px">
<img src="/camionpente.png" alt="Même situation avec un camion garé en pente" style="height:360px">
</div>
<p>Pour la caisse, accélérer revient au même que stationner dans une montée.</p>

---

<img class="cadre-img" src="https://i.gifer.com/Gw9x.gif" alt="Une voiture part en tonneau dans un virage" style="width:960px">

---

{{< slide background="#12304d" >}}

<h3>Tourner, c'est accélérer</h3>

<img src="/accelvirage.png" alt="Dans un virage de rayon r pris à la vitesse v, l'accélération est dirigée vers le centre et vaut v²/r" style="height:510px;margin:0 auto">

---

<h3>Le tonneau</h3>

{{< anim "virage" >}}

---

{{< slide background="#12304d" >}}

<h3>Pourquoi une moto se penche</h3>

<img src="/motopoidsapp.png" alt="Poids apparent d'une moto penchée, dirigé vers le contact du pneu avec la route" style="height:480px;margin:0 auto">
<p class="petit">Le poids apparent doit pointer vers le contact des pneus avec la route : &nbsp; $\tan\theta = \dfrac{v^2}{rg}$</p>

---

{{< slide background="#12304d" >}}

<h3>La même chose avec les moments</h3>

<img src="/motocouple.png" alt="Moments par rapport au centre de gravité de la moto" style="height:520px;margin:0 auto">

{{%/section%}}

---

{{%section%}}

{{< partie n="5" titre="Moteurs" sous="Couple et vitesse de rotation" dessin="mecarot/p4" >}}

---

<h3>Vitesse angulaire</h3>

<div class="cote">
<div>
<p>Tous les points font un tour dans le même temps, mais ceux du bord vont plus vite.</p>
<p class="formule moy fragment">$v = R \times \omega$</p>
<div class="leg fragment">
<span>$v$</span><span>vitesse linéaire</span><span>m·s<sup>−1</sup></span>
<span>$R$</span><span>distance à l'axe</span><span>m</span>
<span>$\omega$</span><span>vitesse angulaire</span><span>rad·s<sup>−1</sup></span>
</div>
</div>
<div class="fig" style="width:400px">{{< dessin "mecarot/omega" 400 >}}</div>
</div>

---

<h3>Tours par minute</h3>

<p>Un tour, c'est $2\pi$ radians ; une minute, 60 secondes.</p>
<p class="formule moy">$\omega = \dfrac{2\pi \times n}{60}$ &nbsp; ($n$ en tr/min)</p>
<div class="calcul fragment">
<p>Éolienne : pales de 50 m, 15 tr/min</p>
<p>$\omega = \dfrac{2\pi\times15}{60} = \pu{1,6 rad*s-1}$, &nbsp; $v = 50\times1{,}57 = \pu{79 m*s-1}$, &nbsp; soit 280 km/h en bout de pale !</p>
</div>

---

<h3>Point de fonctionnement</h3>

{{< anim "moteur" >}}

---

<h3>Puissance d'un moteur</h3>

<div class="deux">
<p class="formule">$P = C \times \omega$</p>
<div class="leg">
<span>$P$</span><span>puissance mécanique</span><span>W</span>
<span>$C$</span><span>couple</span><span>N·m</span>
<span>$\omega$</span><span>vitesse angulaire</span><span>rad·s<sup>−1</sup></span>
</div>
</div>
<p class="fragment petit">Comme $P = F \times v$ en ligne droite : &nbsp; $F v = F R\,\omega = C\,\omega$.</p>

{{%/section%}}

---

{{< fin "mecanique" >}}
