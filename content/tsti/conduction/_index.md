+++
title = "Conduction thermique"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/conduction/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "conduction" "energie" >}}

{{< titre titre="Conduction<br>thermique" sous="Ce qui passe à travers les murs" dessin="conduction/hero" l="420" >}}

---

{{%section%}}

{{< partie n="1" titre="Transferts thermiques" sous="Trois façons de voyager" dessin="conduction/p1" >}}

---

<h3>Trois modes de transfert</h3>

{{< dessin "conduction/modes" 1080 >}}

---

{{< youtube-slide id="LxJoLeeqk88" ratio="16x9" >}}

{{%note%}}
Quel mode de transfert ? La conduction. Que se passerait-il avec un autre métal ? Diapo suivante.
{{%/note%}}

---

{{< youtube-slide id="RHQ17S72ON4" ratio="16x9" >}}

{{%note%}}
Plus la conductivité thermique du métal est élevée, plus la chaleur progresse vite.
{{%/note%}}

---

<h3>Et ici ?</h3>

<div class="cote inv">
<video controls muted loop data-autoplay style="height:500px" src="/sti2d/conduction/convection.mp4"></video>
<div class="fragment">
<p>L'air chaud, moins dense, monte : c'est de la <span class="imp">convection</span>.</p>
<p>Sans pesanteur, plus de convection :</p>
<img src="/sti2d/conduction/flammespace.png" alt="Flamme sur Terre et en impesanteur" style="width:480px">
</div>
</div>

---

<h3>Un glaçon fond moins vite dans l'eau salée</h3>

<p class="ask">Pourquoi ?</p>
<div class="fragment">
{{< dessin "conduction/glacon" 960 >}}
</div>

{{%note%}}
L'eau de fusion, douce, est moins dense que l'eau salée : elle stagne en haut, froide, autour du glaçon. Dans l'eau douce, l'eau froide coule et la convection renouvelle l'eau au contact du glaçon.
{{%/note%}}

---

{{< youtube-slide id="vqDbMEdLiCs" ratio="16x9" >}}

{{%note%}}
Le métal paraît plus froid que le livre, à la même température : la main est sensible au flux, pas à la température.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Flux thermique" sous="Un débit de chaleur" dessin="conduction/p2" >}}

---

<h3>Que nous apprend cette image ?</h3>

<img class="cadre-img" src="/infrarimm.png" alt="Deux immeubles vus en infrarouge" style="width:900px">

{{%note%}}
L'immeuble au premier plan est bien mieux isolé que celui en arrière-plan : sa façade est plus froide, le flux qui la traverse est plus faible.
{{%/note%}}

---

<h3>Le flux thermique</h3>

<p>Énergie qui traverse une paroi <span class="imp">chaque seconde</span>.</p>
<p class="formule fragment">$\Phi = \dfrac{\Delta E}{\Delta t}$</p>
<p class="fragment">C'est une puissance : elle se mesure en watts.</p>
<p class="fragment">Il va toujours du <b class="rg">chaud</b> vers le <b class="bl">froid</b>.</p>

---

<h3>De quoi dépend-il ?</h3>

{{< anim "paroi" >}}

---

<h3>Loi du flux</h3>

<div class="deux">
<p class="formule">$\Phi = \dfrac{S \times \Delta\theta}{R_{th}}$</p>
<div class="leg">
<span>$\Phi$</span><span>flux thermique</span><span>W</span>
<span>$S$</span><span>surface de la paroi</span><span>m²</span>
<span>$\Delta\theta$</span><span>écart $\theta_\text{chaud} - \theta_\text{froid}$</span><span>K ou °C</span>
<span>$R_{th}$</span><span>résistance thermique</span><span>m²·K·W<sup>−1</sup></span>
</div>
</div>
<p class="fragment">Mur de 20 m², $R_{th} = \pu{2,0 m2*K*W-1}$, 20 °C dedans, 5 °C dehors :<br>$\Phi = \dfrac{20 \times 15}{2{,}0} = \pu{150 W}$</p>

---

<h3>En hiver, chauffer</h3>

<div class="cote inv">
{{< dessin "conduction/hiver" 560 >}}
<div>
<p>La chaleur s'échappe.</p>
<p class="fragment">Pour garder 19 °C, le chauffage doit rendre à chaque seconde ce qui s'en va :</p>
<p class="formule moy fragment">$P = \Phi$</p>
</div>
</div>

---

<h3>En été, refroidir</h3>

<div class="cote inv">
{{< dessin "conduction/ete" 560 >}}
<div>
<p>Le flux s'inverse : la chaleur entre.</p>
<p class="fragment">Le climatiseur doit l'évacuer au même rythme.</p>
</div>
</div>

---

<h3>Diminuer Φ</h3>

<table class="t">
<tr class="fragment"><td>$\Delta\theta$ ↘</td><td style="text-align:left">accepter un confort moindre</td></tr>
<tr class="fragment"><td>$S$ ↘</td><td style="text-align:left">bâtiment compact, petites ouvertures</td></tr>
<tr class="fragment"><td>$R_{th}$ ↗</td><td style="text-align:left"><b>isoler</b></td></tr>
</table>

---

{{< qcm-sti
    q=`On double la surface d'une baie vitrée et la résistance thermique du vitrage. Le flux…`
    a1=`est multiplié par 4`
    a2=`est multiplié par 2`
    a3=`ne change pas`
    a4=`est divisé par 4`
    bonne="3"
    expl=`Φ = S Δθ / R<sub>th</sub> : numérateur et dénominateur doublent tous les deux.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Résistance thermique" sous="Épaisseur et matériau" dessin="conduction/p3" >}}

---

<h3>Conductivité thermique</h3>

{{< dessin "conduction/lambda" 1100 >}}

<p>La conductivité $\lambda$ d'un matériau mesure sa facilité à conduire la chaleur.</p>

---

<h3>Et l'épaisseur ?</h3>

{{< dessin "conduction/epaisseur" 860 >}}

<p class="fragment">Deux couches font deux fois plus obstacle : $R_{th}$ est proportionnelle à $e$.</p>

---

<h3>Résistance d'une paroi homogène</h3>

<div class="deux">
<p class="formule">$R_{th} = \dfrac{e}{\lambda}$</p>
<div class="leg">
<span>$R_{th}$</span><span>résistance thermique</span><span>m²·K·W<sup>−1</sup></span>
<span>$e$</span><span>épaisseur</span><span>m</span>
<span>$\lambda$</span><span>conductivité</span><span>W·m<sup>−1</sup>·K<sup>−1</sup></span>
</div>
</div>
<p class="fragment">10 cm de polystyrène : &nbsp; $R_{th} = \dfrac{0{,}10}{0{,}035} = \pu{2,9 m2*K*W-1}$</p>

---

<h3>Valeurs usuelles</h3>

<img class="cadre-img" src="/valresth.png" alt="Conductivités et résistances thermiques de matériaux du bâtiment" style="width:1060px;background:#fff">

---

<h3>Le double vitrage</h3>

{{< dessin "conduction/vitrage" 860 >}}

<p class="fragment">L'obstacle, c'est l'air immobile, pas le verre.</p>

---

<h3>Couches superposées</h3>

{{< anim "couches" >}}

---

<h3>Les résistances s'ajoutent</h3>

<img src="/superprth.png" alt="Mur, isolant et finition superposés" style="height:480px;margin:0 auto">

---

{{< qcm-sti
    q=`Un mur a une résistance de 0,50 m²·K·W<sup>−1</sup>. On ajoute 14 cm de laine minérale (λ = 0,035 W·m<sup>−1</sup>·K<sup>−1</sup>). Le flux est divisé par…`
    a1=`4`
    a2=`5`
    a3=`8`
    a4=`9`
    bonne="4"
    expl=`La laine ajoute 0,14 / 0,035 = 4,0 : la résistance passe de 0,50 à 4,5 m²·K·W<sup>−1</sup>, neuf fois plus.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Évacuer ou retenir la chaleur" sous="Choisir la forme et le matériau" dessin="conduction/p4" >}}

---

<h3>Qu'est-ce que c'est ?</h3>

<img class="cadre-img" src="/sti2d/conduction/heatsinks.jpg" alt="Trois radiateurs de composants électroniques" style="width:1100px">

<p class="ask">Pourquoi cette forme ? ce matériau ? cette orientation ?</p>

{{%note%}}
Aluminium : bonne conductivité. Ailettes : grande surface d'échange. Orientation : l'air chaud s'élève librement et se renouvelle.
{{%/note%}}

---

<h3>Le point commun des bons isolants</h3>

<p>Laine, duvet, polystyrène, paille, liège…</p>
<p class="ask">Qu'est-ce qui isole ?</p>
<p class="fragment">L'<span class="imp">air emprisonné</span> : il conduit très mal,<br>et dans de petites cavités la convection ne démarre pas.</p>
<p class="fragment">Un isolant qui se tasse perd son air, donc son efficacité.</p>

---

{{< youtube-slide id="AeJ9q45PfD0" ratio="16x9" >}}

{{%note%}}
Aérogel : cavités de quelques nanomètres, la conduction y est plus difficile encore que dans l'air libre.
{{%/note%}}

---

{{< youtube-slide id="Pp9Yax8UNoM" ratio="4x3" >}}

{{%note%}}
Tuile de navette spatiale : le cœur est à plus de 1 200 °C, les coins à 35 °C environ. Très isolante, la tuile conduit si mal que le centre ne parvient pas à réchauffer les coins, qui rayonnent vite.
{{%/note%}}

{{%/section%}}

---

{{< fin "conduction" >}}
