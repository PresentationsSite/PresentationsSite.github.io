+++
title = "Signaux"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/signaux/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "signaux" "ondes" >}}

{{< titre titre="Signaux" sous="Les décomposer, les transmettre" dessin="signaux/hero" l="420" >}}

---

{{%section%}}

{{< partie n="1" titre="Signal périodique" sous="Un motif qui revient" dessin="signaux/p1" >}}

---

<h3>Période</h3>

{{< dessin "signaux/periode" 960 >}}

<p>Un <span class="imp">signal</span> est une grandeur qui dépend du temps. La <span class="imp">période</span> $T$ est la durée d'un motif.</p>

{{%note%}}
En langage mathématique : f(t + T) = f(t) pour tout t.
{{%/note%}}

---

<h3>Fréquence</h3>

<p>Nombre de motifs par seconde.</p>
<div class="deux">
<p class="formule">$f = \dfrac{1}{T}$</p>
<div class="leg">
<span>$f$</span><span>fréquence</span><span>Hz</span>
<span>$T$</span><span>période</span><span>s</span>
</div>
</div>
<p class="fragment">Un motif de 2,5 ms : &nbsp; $f = \dfrac{1}{2{,}5\times10^{-3}} = \pu{400 Hz}$</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Spectre d'amplitude" sous="La recette d'un signal" dessin="signaux/p2" >}}

---

<img class="cadre-img" src="/decomp.gif" alt="Un signal carré tracé par des cercles tournants" style="width:1000px">

{{%note%}}
Chaque cercle qui tourne donne une sinusoïde ; mis bout à bout, ils dessinent un signal presque carré.
{{%/note%}}

---

<h3>L'idée de Fourier</h3>

<p>Tout signal périodique est une <span class="imp">somme de sinusoïdes</span>.</p>
<p class="ask fragment">Combien de sinusoïdes ? de quelles fréquences ?<br>avec quelles amplitudes ?</p>

---

<h3>Fabriquer un signal</h3>

{{< anim "synth" >}}

---

<h3>Lire un spectre d'amplitude</h3>

{{< dessin "signaux/lecture" 960 >}}

---

<h3>Le vocabulaire</h3>

<table class="t" style="font-size:.88em">
<tr><td><b class="rg">fondamental</b></td><td style="text-align:left">premier pic de fréquence non nulle ; c'est la fréquence $f$ du signal</td></tr>
<tr class="fragment"><td><b class="vt">harmoniques</b></td><td style="text-align:left">pics aux multiples de $f$</td></tr>
<tr class="fragment"><td><b>rang</b> $n$</td><td style="text-align:left">harmonique de fréquence $f_n = n \times f$ ; le fondamental a le rang 1</td></tr>
<tr class="fragment"><td><b class="bl">composante continue</b></td><td style="text-align:left">pic en $f = 0$ : hauteur dont tout le signal est décalé</td></tr>
</table>
<p class="petit fragment">Un harmonique peut manquer sans que les suivants disparaissent.</p>

---

<h3>Sur un vrai son</h3>

<img class="cadre-img" src="/spectreweb.png" alt="Spectre et signal d'un son enregistré" style="height:450px">
<p><a class="bouton" href="https://www.compadre.org/osp/pwa/soundanalyzer/">Analyseur de sons</a></p>

---

{{< qcm-sti
    q=`Un signal a pour période 5,0 ms. Quelle est la fréquence de son harmonique de rang 3 ?`
    a1=`15 Hz`
    a2=`200 Hz`
    a3=`600 Hz`
    a4=`1 500 Hz`
    bonne="3"
    expl=`f = 1 / 0,0050 = 200 Hz, et f<sub>3</sub> = 3 × 200 = 600 Hz.` >}}

---

{{< qcm-sti
    q=`Sur un spectre, on lit des pics à 0, 440, 880 et 1 760 Hz. Quelle est la fréquence du signal ?`
    a1=`0 Hz`
    a2=`440 Hz`
    a3=`880 Hz`
    a4=`1 760 Hz`
    bonne="2"
    expl=`Le pic en 0 est la composante continue. Le fondamental est à 440 Hz ; l'harmonique de rang 3 est absent.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Bande passante" sous="Ce que le canal laisse passer" dessin="signaux/p3" >}}

---

<h3>Un canal ne transmet pas tout</h3>

{{< anim "bande" >}}

---

<h3>Bande passante nécessaire</h3>

<p>Intervalle de fréquences $[f_{\text{min}}\,;f_{\text{max}}]$ transmis par le canal.</p>
<p class="fragment">Si le dernier harmonique notable a le rang $n$ :</p>
<table class="t fragment">
<tr><td>sans composante continue</td><td>$[f\,;\,n \times f]$</td></tr>
<tr><td>avec composante continue</td><td>$[0\,;\,n \times f]$</td></tr>
</table>

---

<h3>Un signal de 200 Hz</h3>

{{< dessin "signaux/exo" 900 >}}

<p class="ask">Quelle bande passante faut-il ?</p>

---

<h3>Du premier au dernier pic</h3>

{{< dessin "signaux/exocorr" 900 >}}

---

{{< youtube-slide id="w7y-1eY0mcE" ratio="16x9" >}}

---

<h3>L'espace hertzien se partage</h3>

<img class="cadre-img" src="/freqcom.png" alt="Répartition des fréquences radio en France" style="width:1110px">
<p><a class="bouton" href="/freqcom.pdf">Affiche de l'ANFR (pdf)</a></p>

---

<h3>Voyager à une autre fréquence</h3>

{{< dessin "signaux/transpo" 980 >}}

<p class="fragment">On <span class="imp">transpose</span> chaque signal dans une bande qui lui est réservée.</p>

---

<h3>Moduler une porteuse</h3>

{{< anim "modul" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Antennes" sous="Une taille accordée à l'onde" dessin="signaux/p4" >}}

---

<h3>La bonne longueur</h3>

{{< dessin "signaux/antennes" 980 >}}

<p class="fragment">Trop courte ou trop longue, l'antenne perd en efficacité.</p>

---

<h3>De la radio au wifi</h3>

{{< anim "ant" >}}

---

<h3>Adaptées ?</h3>

<div class="deux">
<img class="cadre-img" src="/antennehelico.png" alt="Antenne le long de la queue d'un hélicoptère" style="height:270px">
<img class="cadre-img" src="/antennebateau.png" alt="Antenne fouet d'un bateau" style="height:270px">
</div>
<p>Hélicoptère : 2 à 23 MHz. &nbsp; Bateau : 2 à 26 MHz.</p>
<p class="fragment">À 2 MHz : &nbsp; $\lambda = \dfrac{3{,}0\times10^{8}}{2\times10^{6}} = \pu{150 m}$, &nbsp; $\dfrac{\lambda}{4} \approx \pu{38 m}$. &nbsp; <span class="corr">Bien trop courtes</span></p>

---

<h3>Rallonger sans allonger</h3>

<img class="cadre-img" src="/couplageantenne.png" alt="Coupleur relié à l'antenne long-fil d'un bateau" style="height:460px">
<p>Un <span class="imp">coupleur</span> « rallonge » électriquement l'antenne et l'accorde sur la fréquence voulue.</p>

---

<h3>Une antenne 4G</h3>

<div class="cote">
<div>
<p>Longueur : environ 30 cm. Fréquences : 700 à 2 700 MHz.</p>
<div class="calcul fragment" style="font-size:.86em">
<p>700 MHz : &nbsp; $\lambda = \pu{43 cm}$, &nbsp; $\lambda/2 = \pu{21 cm}$</p>
<p>2 700 MHz : &nbsp; $\lambda = \pu{11 cm}$, &nbsp; $\lambda/2 = \pu{5,6 cm}$</p>
</div>
<p class="fragment">Du bon ordre de grandeur, sans pouvoir être idéale pour toute la bande.</p>
</div>
<img src="/antenne4g.png" alt="Antenne 4G" style="height:530px">
</div>

---

{{< youtube-slide id="g3aETl-9dfw" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="5" titre="Supports de transmission" sous="Air, cuivre ou verre" dessin="signaux/p5" >}}

---

<h3>Trois supports</h3>

{{< dessin "signaux/medias" 1040 >}}

---

<h3>Câble coaxial</h3>

<div class="cote">
<div>
<p>A : gaine protectrice<br>B : blindage<br>C : isolant<br>D : âme en cuivre</p>
<p class="fragment">Réservé aux courtes distances, entre l'antenne et l'appareil : la fibre l'a remplacé ailleurs.</p>
</div>
<img class="cadre-img" src="/cablecoax.png" alt="Câble coaxial dénudé" style="width:600px">
</div>

---

<h3>Fibre optique</h3>

<img class="cadre-img" src="/fibreoptic.png" alt="Constitution d'une fibre optique" style="width:1040px">

---

<h3>Pourquoi la lumière ne sort-elle pas ?</h3>

{{< anim "fibre" >}}

---

{{< youtube-slide id="aFRnXB8DUm8" ratio="16x9" >}}

---

{{< youtube-slide id="Lic3gCS_bKo" ratio="16x9" >}}

---

{{< youtube-slide id="LEM_I3HbIU8" ratio="16x9" >}}

---

<h3>Au coin de la rue</h3>

<img class="cadre-img" src="/sacnoeudsfibre.png" alt="Armoire de raccordement de la fibre" style="height:560px">

{{%/section%}}

---

{{< fin "signaux" >}}
