+++
title = "Énergie transportée par la lumière"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/lumiere/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "lumiere" "ondes" >}}

{{< titre titre="Énergie transportée<br>par la lumière" sous="Des grains de lumière aux panneaux solaires" dessin="lumiere/hero" l="400" >}}

---

{{%section%}}

{{< partie n="1" titre="La lumière est une onde" sous="Longueur d'onde et fréquence" dessin="lumiere/p1" >}}

---

<h3>Longueur d'onde et fréquence</h3>

{{< anim "onde" >}}

---

<h3>Une relation à connaître</h3>

<div class="deux">
<p class="formule">$\lambda = \dfrac{c}{f}$</p>
<div class="leg">
<span>$\lambda$</span><span>longueur d'onde</span><span>m</span>
<span>$f$</span><span>fréquence</span><span>Hz</span>
<span>$c$</span><span>célérité de la lumière</span><span>3,0×10<sup>8</sup> m·s<sup>−1</sup></span>
</div>
</div>
<p class="fragment">Pendant une période $T = 1/f$, l'onde avance d'une longueur d'onde.</p>

---

<h3>Le visible, une mince fenêtre</h3>

{{< dessin "lumiere/spectre" 1060 >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="La lumière est faite de photons" sous="Une expérience que l'onde n'explique pas" dessin="lumiere/p2" >}}

---

{{< youtube-slide id="v-1zjdUTu0o" ratio="16x9" >}}

{{%note%}}
Effet photoélectrique : découvert par Heinrich Hertz en 1887. (En 1839, Edmond Becquerel avait observé l'effet photovoltaïque : une tension apparaît sous l'effet de la lumière.)
{{%/note%}}

---

<h3>Un comportement étrange</h3>

{{< dessin "lumiere/paradoxe" 1040 >}}

<p class="fragment">Si la lumière n'était qu'une onde, une lumière rouge assez intense<br>finirait bien par arracher des électrons.</p>

---

{{< slide background="#12304d" >}}

<div class="cote">
<div>
<p>1905. Einstein propose une idée révolutionnaire :</p>
<p class="ask">la lumière est constituée de grains,<br>les photons.</p>
<p class="fragment">Un électron n'absorbe qu'<b>un</b> photon à la fois.<br>Si ce photon est trop faible, il reste dans le métal.</p>
</div>
<img src="/einsteinjeune.png" alt="Albert Einstein" style="height:520px;object-fit:cover;object-position:right;width:420px;filter:brightness(2.4)">
</div>

---

<h3>Énergie d'un photon</h3>

<div class="deux">
<p class="formule">$E = h \times f$</p>
<div class="leg">
<span>$E$</span><span>énergie du photon</span><span>J</span>
<span>$f$</span><span>fréquence</span><span>Hz</span>
<span>$h$</span><span>constante de Planck</span><span>6,63×10<sup>−34</sup> J·s</span>
</div>
</div>
<p class="fragment">Lumière jaune, $f = \pu{5,1E14 Hz}$ :<br>$E = 6{,}63\times10^{-34} \times 5{,}1\times10^{14} = \pu{3,4E-19 J}$</p>
<p class="petit fragment">Une unité plus commode, l'électronvolt : &nbsp; $\pu{1 eV} = \pu{1,60E-19 J}$, donc $E = \pu{2,1 eV}$</p>

---

<h3>Couleur ou intensité ?</h3>

{{< anim "photo" >}}

---

<h3>Le compte est bon</h3>

{{< dessin "lumiere/bilanphoton" 900 >}}

<p class="formule moy fragment">$E_c = h f - W$</p>
<p class="ask fragment">Quelle courbe attend-on pour $E_c$ en fonction de $f$ ?</p>

---

<h3>Une droite de pente $h$</h3>

{{< dessin "lumiere/millikan" 900 >}}

{{%note%}}
Courbe pour le zinc. On mesure l'énergie cinétique en cherchant la tension qui arrête les électrons.
{{%/note%}}

---

{{< slide background="#12304d" >}}

<div class="cote">
<div>
<p>Robert Millikan n'aime pas cette théorie. Il passe dix ans à monter une expérience pour la démolir.</p>
<p class="ask fragment">Elle la confirme en tout point.</p>
<p class="fragment">Nobel 1921 : Einstein. &nbsp; Nobel 1923 : Millikan.</p>
<p class="petit fragment">Une bonne expérience ne donne pas raison à celui qui la mène : elle tranche.</p>
<p class="fragment"><a class="bouton" href="https://applets.kcvs.ca/photoelectricEffect/PhotoElectric.html">Simulation de l'expérience de Millikan</a></p>
</div>
<img src="/einsteinlangue.png" alt="Albert Einstein tirant la langue" style="height:400px;filter:brightness(2.4)">
</div>

---

{{< qcm-sti
    q=`On éclaire un métal en rouge : aucun électron ne sort. Que faire pour en arracher ?`
    a1=`augmenter l'intensité de la lumière rouge`
    a2=`éclairer plus longtemps`
    a3=`essayer une lumière bleue`
    a4=`essayer une lumière infrarouge`
    bonne="3"
    expl=`Il faut des photons plus énergiques, donc une fréquence plus élevée.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Lumière et atomes" sous="Des niveaux d'énergie" dessin="lumiere/p3" >}}

---

{{< slide background="#0d1620" >}}

<h3>Des raies noires dans la lumière du Soleil</h3>

<img src="/fraunhof.png" alt="Spectre solaire et raies de Fraunhofer" style="width:1080px;height:360px;object-fit:cover;object-position:bottom;background:#dfe7ec;padding:0 14px 10px">

<p class="ask">Pourquoi certaines couleurs manquent-elles ?</p>

---

{{< youtube-slide id="9Uf_LNULgeo" ratio="16x9" >}}

---

<h3>Monter ou descendre d'un niveau</h3>

{{< dessin "lumiere/niveaux" 1060 >}}

<p class="fragment">Dans un atome, un électron n'a accès qu'à certaines énergies.<br>Il n'absorbe ou n'émet que le photon qui comble exactement l'écart.</p>

---

<h3>La condition</h3>

<p class="formule">$\Delta E = h \times f$</p>
<p>$\Delta E$ : écart entre les deux niveaux, en joules.</p>
<p class="fragment">Chaque atome a ses niveaux, donc ses couleurs :<br>un spectre est une <span class="imp">carte d'identité</span>.</p>

---

<h3>L'atome d'hydrogène</h3>

{{< anim "niveaux" >}}

---

<h3>De quelle couleur est ce photon ?</h3>

<div class="cote inv">
{{< dessin "lumiere/exoniveaux" 540 >}}
<div class="calcul" style="font-size:.64em">
<p class="fragment">$\Delta E = -1{,}21 - (-3{,}47) = \pu{2,26 eV}$</p>
<p class="fragment">$\phantom{\Delta E} = 2{,}26 \times 1{,}60\times10^{-19} = \pu{3,62E-19 J}$</p>
<p class="fragment">$f = \dfrac{\Delta E}{h} = \pu{5,45E14 Hz}$</p>
<p class="fragment">$\lambda = \dfrac{c}{f} = \pu{5,5E-7 m} = \pu{550 nm}$</p>
</div>
</div>
<p class="fragment"><span class="corr">vert</span></p>

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Conversion photovoltaïque" sous="De la lumière à l'électricité" dessin="lumiere/p4" >}}

---

<h3>Quelle est la chaîne énergétique ?</h3>

<img src="/panneauxpv.png" alt="Panneaux photovoltaïques" style="height:480px;margin:0 auto">

---

<h3>Chaîne énergétique d'un panneau photovoltaïque</h3>

{{< dessin "lumiere/chainepv" 1080 >}}

---

<h3>Quelle puissance peut-il donner ?</h3>

<p>En court-circuit : &nbsp; $I$ maximale, mais $U = 0$ : &nbsp; $P = 0$.</p>
<p class="fragment">À vide : &nbsp; $U$ maximale, mais $I = 0$ : &nbsp; $P = 0$.</p>
<p class="ask fragment">Entre les deux, il y a forcément un maximum.</p>

---

<h3>Tracer la caractéristique</h3>

<img src="/montagepv.png" alt="Cellule, rhéostat, ampèremètre, voltmètre et wattmètre solaire" style="height:520px;margin:0 auto">

{{%note%}}
On fait varier la résistance de charge et on relève U et I. Autre simulation : https://www.geogebra.org/m/u27ch5v7
{{%/note%}}

---

<h3>Chercher le point de fonctionnement optimal</h3>

{{< anim "pv" >}}

---

<h3>Rendement photovoltaïque</h3>

<div class="deux">
<p class="formule">$\eta = \dfrac{P_\text{élec}}{P_\text{rad}}$</p>
<p class="formule moy">$P_\text{rad} = \text{irradiance} \times S$</p>
</div>
<p>Irradiance : puissance lumineuse reçue par mètre carré, en $\pu{W*m-2}$.</p>
<div class="calcul fragment">
<p>Panneau de 1,6 m² sous $\pu{1000 W*m-2}$ : &nbsp; $P_\text{rad} = \pu{1600 W}$</p>
<p>Il fournit 320 W : &nbsp; $\eta = \dfrac{320}{1600} = 0{,}20$, soit 20 %</p>
</div>

{{%/section%}}

---

{{%section%}}

{{< partie n="5" titre="Conversion photothermique" sous="De la lumière à la chaleur" dessin="lumiere/p5" >}}

---

<h3>Un capteur solaire thermique</h3>

{{< dessin "lumiere/capteur" 1040 >}}

---

{{< slide class="plein" background-image="/panneauth2.png" background-size="cover" >}}

---

<h3>Chauffe-eau solaires</h3>

<img class="cadre-img" src="/panneauth.png" alt="Rangée de chauffe-eau solaires" style="width:1100px">

---

{{< slide class="plein" background-image="/centresol3.png" background-size="cover" >}}

{{%note%}}
Centrale solaire à tour : des milliers de miroirs concentrent la lumière sur un récepteur.
{{%/note%}}

---

{{< slide class="plein" background-image="/centresol1.png" background-size="cover" >}}

---

<h3>Chaîne énergétique d'un panneau thermique</h3>

{{< dessin "lumiere/chaineth" 1080 >}}

<p class="formule fragment">$\eta = \dfrac{P_\text{thermique utile}}{P_\text{rad}}$</p>

---

{{< qcm-sti
    q=`Un capteur thermique de 2,0 m² reçoit 800 W·m<sup>−2</sup> et transmet 1 000 W à l'eau. Son rendement vaut…`
    a1=`0,40`
    a2=`0,63`
    a3=`0,80`
    a4=`1,25`
    bonne="2"
    expl=`P<sub>rad</sub> = 800 × 2,0 = 1 600 W, η = 1 000 / 1 600 = 0,63 : trois fois mieux qu'un panneau photovoltaïque.` >}}

{{%/section%}}

---

{{< fin "lumiere" >}}
