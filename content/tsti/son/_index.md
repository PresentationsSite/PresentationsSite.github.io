+++
title = "Ondes sonores"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/son/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "son" "ondes" >}}

{{< titre titre="Ondes sonores" sous="Hauteur, timbre et décibels" dessin="son/hero" l="400" >}}

---

{{%section%}}

{{< partie n="1" titre="Qu'est-ce qu'un son ?" sous="Une vibration qui se propage" dessin="son/p1" >}}

---

<h3>L'air se comprime et se détend</h3>

<img src="/ondesonore.gif" alt="Tranches d'air comprimées et dilatées" style="height:480px;margin:0 auto">
<p>Les points rouges oscillent sur place : l'onde avance, pas l'air.</p>

---

<h3>Onde mécanique</h3>

<ul>
<li>Il lui faut un <span class="imp">milieu matériel</span> : pas de son dans le vide.</li>
<li class="fragment">Elle est <span class="imp">longitudinale</span> : la matière oscille dans la direction de propagation.</li>
<li class="fragment">Elle avance grâce à l'élasticité du milieu : 340 m·s<sup>−1</sup> dans l'air, 1 500 m·s<sup>−1</sup> dans l'eau.</li>
</ul>

---

{{< youtube-slide id="aDrs6EieFCM" ratio="16x9" >}}

---

{{< youtube-slide id="BYe4x3x35is" ratio="16x9" >}}

---

<video controls style="height:600px;margin:0 auto" src="/note.mp4"></video>

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Le spectre d'un son" sous="Voir les fréquences" dessin="son/p2" >}}

---

<h3>Sons périodiques</h3>

<video controls loop style="width:1080px;margin:0 auto" src="/compspecperfort.mp4"></video>

---

<h3>Note ou claquement ?</h3>

<video controls loop style="width:1060px;margin:0 auto" src="/pernonper.mp4"></video>

---

<h3>Deux familles de spectres</h3>

{{< dessin "son/periodique" 1000 >}}

---

<h3>Son pur, son complexe</h3>

{{< dessin "son/purcomplexe" 1000 >}}

<p class="fragment petit">Un son pur n'a qu'une fréquence. Un son complexe est une somme de sons purs.</p>

---

<iframe data-src="https://teropa.info/harmonics-explorer/" style="display:block;margin:0 auto;width:1000px;height:600px;border:2px solid var(--encre);background:#fff"></iframe>

---

<video controls style="height:600px;margin:0 auto" src="/analysefreq.mp4"></video>

---

{{< youtube-slide id="UrBZsUBibtk" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Hauteur et timbre" sous="La note et l'instrument" dessin="son/p3" >}}

---

<video controls loop style="height:600px;margin:0 auto" src="/hauteursfilm.mp4"></video>

---

<h3>Hauteur</h3>

{{< dessin "son/hauteur" 860 >}}

<p>La hauteur d'un son est la <span class="imp">fréquence de son fondamental</span>.</p>

---

<h3>Une même note, quatre instruments</h3>

<div class="cases" style="font-size:1.05em">
<div style="width:235px;cursor:pointer" onclick="this.querySelector('audio').play()"><audio src="/trumpet-G5.wav" preload="auto"></audio><p style="font-size:2.6em;margin:0">🎺</p><p>trompette</p></div>
<div style="width:235px;cursor:pointer" onclick="this.querySelector('audio').play()"><audio src="/piano-G5.wav" preload="auto"></audio><p style="font-size:2.6em;margin:0">🎹</p><p>piano</p></div>
<div style="width:235px;cursor:pointer" onclick="this.querySelector('audio').play()"><audio src="/violin-G5.wav" preload="auto"></audio><p style="font-size:2.6em;margin:0">🎻</p><p>violon</p></div>
<div style="width:235px;cursor:pointer" onclick="this.querySelector('audio').play()"><audio src="/flute-G5.wav" preload="auto"></audio><p style="font-size:2.6em;margin:0">🪈</p><p>flûte</p></div>
</div>
<p class="ask">Qu'est-ce qui reste identique ? Qu'est-ce qui change ?</p>

---

<video controls loop style="width:1080px;margin:0 auto" src="/comptimbrefort.mp4"></video>

---

<h3>Leurs spectres</h3>

<img class="cadre-img" src="/differentspectres.png" alt="Signaux et spectres d'un sol joué par plusieurs instruments" style="height:560px">

---

<h3>Timbre</h3>

<table class="t">
<tr><td><b>même note</b></td><td style="text-align:left">même fréquence du fondamental, mêmes positions des pics</td></tr>
<tr class="fragment"><td><b>timbre différent</b></td><td style="text-align:left">nombre d'harmoniques et amplitudes relatives</td></tr>
</table>
<p class="fragment">Le <span class="imp">timbre</span> distingue deux sons de même hauteur.</p>

---

{{< anim "timbre" >}}

---

<h3>L'enveloppe compte aussi</h3>

{{< dessin "son/enveloppe" 960 >}}

<p>Deux sons de même spectre peuvent sonner différemment : l'<span class="imp">attaque</span>, au début du son, signe l'instrument.</p>

---

{{< qcm-sti
    q=`Deux sons ont leurs premiers pics à 220 Hz et 440 Hz. On peut affirmer qu'ils n'ont pas…`
    a1=`la même hauteur`
    a2=`le même timbre`
    a3=`le même niveau sonore`
    a4=`la même durée`
    bonne="1"
    expl=`Le premier pic est le fondamental, qui fixe la hauteur : le second son est plus aigu, d'une octave.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Intensité et niveau sonore" sous="Des watts aux décibels" dessin="son/p4" >}}

---

<h3>Intensité acoustique</h3>

<p>Puissance sonore reçue par <span class="imp">mètre carré</span>.</p>
<p class="formule fragment">$I = \dfrac{P}{S}$ &nbsp; en $\pu{W*m-2}$</p>
<p class="fragment">Les intensités s'ajoutent : dix sources identiques, dix fois plus d'intensité.</p>

---

<h3>Une plage vertigineuse</h3>

<p>Son le plus faible audible : &nbsp; $I_0 = \pu{1E-12 W*m-2}$</p>
<p>Son douloureux : &nbsp; $I = \pu{1 W*m-2}$</p>
<p class="ask fragment">Mille milliards de fois plus !</p>
<p class="fragment">L'oreille ne compte pas les watts, elle compte les <b>zéros</b> :<br>multiplier l'intensité par 10 donne toujours la même impression d'augmentation.</p>

---

<h3>De une à cent trompettes</h3>

{{< anim "niveau" >}}

---

<h3>Niveau sonore</h3>

<div class="deux">
<p class="formule">$L = 10 \log\left(\dfrac{I}{I_0}\right)$</p>
<div class="leg">
<span>$L$</span><span>niveau sonore</span><span>dB</span>
<span>$I$</span><span>intensité acoustique</span><span>W·m<sup>−2</sup></span>
<span>$I_0$</span><span>seuil d'audibilité</span><span>10<sup>−12</sup> W·m<sup>−2</sup></span>
</div>
</div>
<p class="fragment petit">$\log$ compte les puissances de 10 : &nbsp; $\log(1000) = 3$. &nbsp; $I = 10^{-4}$ donne $I/I_0 = 10^{8}$, donc $L = 10 \times 8 = \pu{80 dB}$.</p>
<p class="formule moy fragment">$I = I_0 \times 10^{\,L/10}$</p>

---

<h3>Multiplier, ajouter</h3>

<table class="t">
<tr><th>intensité $I$</th><th>niveau $L$</th></tr>
<tr><td>× 2</td><td><span class="fragment">+ 3 dB</span></td></tr>
<tr><td>× 10</td><td><span class="fragment">+ 10 dB</span></td></tr>
<tr><td>× 100</td><td><span class="fragment">+ 20 dB</span></td></tr>
<tr><td>× 1 000</td><td><span class="fragment">+ 30 dB</span></td></tr>
</table>

---

{{< qcm-sti
    q=`Une machine produit 70 dB. On en installe une seconde, identique, à côté. Le niveau sonore devient…`
    a1=`70 dB`
    a2=`73 dB`
    a3=`80 dB`
    a4=`140 dB`
    bonne="2"
    expl=`Les intensités s'ajoutent, pas les décibels : I double, L augmente de 10 log 2 = 3 dB.` >}}

---

<h3>En s'éloignant</h3>

{{< dessin "son/inverse" 760 >}}

<p>La même puissance s'étale sur une surface qui croît comme $d^2$.</p>

---

<h3>Au sonomètre</h3>

{{< anim "distance" >}}

---

<h3>Loi de l'inverse du carré</h3>

<table class="t">
<tr><th>distance</th><th>intensité</th><th>niveau</th></tr>
<tr><td>× 2</td><td><span class="fragment">÷ 4</span></td><td><span class="fragment">− 6 dB</span></td></tr>
<tr><td>× 10</td><td><span class="fragment">÷ 100</span></td><td><span class="fragment">− 20 dB</span></td></tr>
</table>
<p class="petit mut">Pour une source qui rayonne dans toutes les directions, loin des murs.</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="5" titre="L'oreille humaine" sous="Tout n'est pas audible" dessin="son/p5" >}}

---

<h3>Le champ auditif</h3>

{{< dessin "son/audition" 960 >}}

---

<h3>Repères</h3>

{{< dessin "son/echelle" 1100 >}}

---

{{< qcm-sti
    q=`D'après le diagramme, quelle fréquence l'oreille perçoit-elle le mieux ?`
    a1=`30 Hz`
    a2=`300 Hz`
    a3=`3 000 Hz`
    a4=`30 000 Hz`
    bonne="3"
    expl=`Le seuil d'audibilité y est au plus bas. À 30 Hz, il faut environ 60 dB pour commencer à entendre.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="6" titre="Absorption et transmission" sous="Quand le son rencontre un mur" dessin="son/p6" >}}

---

<h3>Trois destins</h3>

{{< dessin "son/paroi" 860 >}}

<p class="fragment petit">Paroi lourde : transmet peu, isole le voisin. &nbsp; Matériau poreux : absorbe, supprime l'écho dans la pièce.</p>

---

{{< youtube-slide id="mVLKQWImJH8" ratio="16x9" >}}

---

<h3>Un ballon qui éclate en chambre anéchoïque</h3>

<video controls style="width:960px;margin:0 auto" src="/anechoique.mp4"></video>

{{%/section%}}

---

{{< fin "son" >}}
