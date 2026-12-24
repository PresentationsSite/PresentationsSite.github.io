+++
title = "Puissance en régime sinusoïdal"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/puisselec/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "puisselec" "energie" >}}

{{< titre titre="Puissance en régime sinusoïdal" sous="Quand le courant et la tension ne sont pas d'accord" dessin="puisselec/hero" l="430" >}}

---

{{%section%}}

{{< partie n="1" titre="Valeurs efficaces" sous="Résumer une tension qui change sans cesse" dessin="puisselec/p1" >}}

---

<h3>Que mesure le voltmètre ?</h3>

<p class="ask">On branche un voltmètre sur une prise de courant.</p>
<div class="fragment">
{{< dessin "puisselec/multimetre" 960 >}}
</div>

{{%note%}}
En continu : la valeur moyenne, nulle pour une sinusoïde. En alternatif : la valeur efficace. De même pour l'ampèremètre.
{{%/note%}}

---

<h3>La tension efficace</h3>

{{< anim "efficace" >}}

{{%note%}}
La puissance dissipée par une résistance vaut u²/R : c'est u² qui compte, et sa moyenne vaut Umax²/2. D'où U² = Umax²/2.
{{%/note%}}

---

<h3>En régime sinusoïdal</h3>

<div class="deux">
<p class="formule">$U = \dfrac{U_{\text{max}}}{\sqrt{2}}$</p>
<p class="formule">$I = \dfrac{I_{\text{max}}}{\sqrt{2}}$</p>
</div>
<p>$U$ et $I$ : valeurs efficaces, celles qu'indiquent les étiquettes et les appareils.</p>
<p class="fragment">Prise de courant : $U = \pu{230 V}$, donc $U_{\text{max}} = 230 \times \sqrt{2} = \pu{325 V}$</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Déphasage" sous="Bobines et condensateurs" dessin="puisselec/p2" >}}

---

<h3>Des bobines</h3>

<img class="cadre-img" src="/bobines.png" alt="Bobines sur un circuit et dans un moteur" style="height:530px">

---

<h3>Des condensateurs</h3>

<img class="cadre-img" src="/condensateurs.png" alt="Condensateurs de tailles variées" style="height:530px">

---

<h3>Leurs symboles</h3>

{{< dessin "puisselec/symboles" 960 >}}

<p class="fragment">Leur particularité : ils <span class="imp">déphasent</span> l'intensité par rapport à la tension.</p>

---

<h3>Le déphasage</h3>

{{< anim "phase" >}}

---

<h3>Qui est en retard ?</h3>

{{< dessin "puisselec/avance" 960 >}}

<p class="petit fragment"><b>Bobine</b> : comme un volant lourd, le courant met du temps à s'établir.<br><b>Condensateur</b> : comme un réservoir, il faut que le courant l'ait rempli pour que la tension monte.</p>

{{%note%}}
Simulations : https://www.geogebra.org/m/tm5cx5qh (bobine), https://www.geogebra.org/m/dbkh3amr (condensateur).
{{%/note%}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Puissance instantanée, puissance moyenne" sous="Ce qui entre et ce qui ressort" dessin="puisselec/p3" >}}

---

<h3>À chaque instant</h3>

<p class="formule">$p(t) = u(t) \times i(t)$</p>
<p class="fragment">$u$ et $i$ de même signe : &nbsp; $p > 0$, le dipôle <b class="oc">reçoit</b> de l'énergie.</p>
<p class="fragment">$u$ et $i$ de signes contraires : &nbsp; $p < 0$, il en <b class="bl">rend</b>.</p>

---

{{< anim "puiss" >}}

---

<h3>Puissance moyenne</h3>

<p class="formule">$P = \dfrac{p_{\text{max}} + p_{\text{min}}}{2}$</p>
<p>$p(t)$ est une sinusoïde : sa moyenne est à mi-hauteur.</p>
<p class="petit mut fragment">En général : aire (algébrique) sous la courbe pendant une période, divisée par la période, $P = \dfrac{1}{T}\displaystyle\int_{t}^{t+T} p(t)\,\mathrm{d}t$</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Puissance active, puissance apparente" sous="Ce qui sert, ce qui circule" dessin="puisselec/p4" >}}

---

<h3>Puissance apparente $S$</h3>

<p>La puissance que recevrait le dipôle si $u$ et $i$ étaient en phase.</p>
<div class="deux">
<p class="formule">$S = U \times I$</p>
<div class="leg">
<span>$S$</span><span>puissance apparente</span><span>V·A</span>
<span>$U$</span><span>tension efficace</span><span>V</span>
<span>$I$</span><span>intensité efficace</span><span>A</span>
</div>
</div>
<p class="fragment">Elle fixe la taille des câbles, des transformateurs, des disjoncteurs :<br>c'est la <span class="imp">grandeur de dimensionnement</span>.</p>

---

<h3>Puissance active $P$</h3>

<p>La puissance moyenne : celle qui produit chaleur et travail.</p>
<div class="deux">
<p class="formule">$P = k \times U \times I$</p>
<div class="leg">
<span>$P$</span><span>puissance active</span><span>W</span>
<span>$k$</span><span>facteur de puissance</span><span class="unite">entre 0 et 1</span>
</div>
</div>
<p class="formule fragment">$k = \dfrac{P}{S}$</p>

---

<h3>Comme un embrayage</h3>

{{< dessin "puisselec/embrayage" 1060 >}}

<p class="petit">Le moteur tourne dans les trois cas. $k$ dit quelle part arrive aux roues.</p>

---

<h3>Deux cas extrêmes</h3>

<div class="cases">
<div style="width:500px"><h2>$k = 1$</h2><p>$u$ et $i$ en phase</p><p class="petit">dipôle purement résistif :<br>radiateur, bouilloire</p></div>
<div style="width:500px"><h2>$k = 0$</h2><p>$u$ et $i$ en quadrature</p><p class="petit">dipôle purement réactif :<br>bobine ou condensateur parfaits</p></div>
</div>

---

{{< qcm-sti
    q=`Un moteur traversé par 5,0 A sous 230 V consomme 920 W. Son facteur de puissance vaut…`
    a1=`0,20`
    a2=`0,80`
    a3=`1,25`
    a4=`4,0`
    bonne="2"
    expl=`S = 230 × 5,0 = 1 150 V·A, k = 920 / 1 150 = 0,80. Il ne peut pas dépasser 1.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="5" titre="Pourquoi s'en soucier ?" sous="Le point de vue du réseau" dessin="puisselec/p5" >}}

---

<h3>Sur la facture</h3>

<div class="cote inv">
<img src="/consoedf.png" alt="Contrat et consommation d'un foyer" style="height:530px;background:#fff" class="cadre-img">
<div>
<p>Puissance souscrite : 6 <b>kVA</b></p>
<p class="fragment">Énergie facturée : 2 003 <b>kWh</b></p>
<p class="ask fragment">Laquelle vient de $S$ ?<br>laquelle vient de $P$ ?</p>
</div>
</div>

{{%note%}}
Contrat : puissance apparente (dimensionnement). Énergie consommée : puissance active.
{{%/note%}}

---

<h3>Même puissance utile, deux courants</h3>

{{< dessin "puisselec/ligne" 1000 >}}

<p class="fragment">Courant doublé : pertes $R\,I^2$ <span class="corr">quatre fois plus grandes</span></p>

---

<h3>Cas limite : un condensateur seul</h3>

<p>1,0 A sous 230 V, déphasage de 90°.</p>
<table class="t">
<tr class="fragment"><td>facteur de puissance</td><td>0</td></tr>
<tr class="fragment"><td>puissance active, facturée</td><td>0 W</td></tr>
<tr class="fragment"><td>puissance apparente</td><td>230 V·A</td></tr>
</table>
<p class="fragment">Comme un ressort, il rend à chaque quart de période ce qu'il vient de recevoir. Mais 1,0 A circule bel et bien dans la ligne et la chauffe.</p>

---

<h3>Redresser le facteur de puissance</h3>

<p class="petit">Moteurs et bobines retardent le courant. Au-dessous de $k = 0{,}93$, une entreprise paie un supplément.</p>

{{< anim "comp" >}}

{{%note%}}
Comment compenser ce retard ? Avec des condensateurs, qui donnent de l'avance au courant.
{{%/note%}}

---

<h3>Exercice</h3>

{{< dessin "puisselec/exo" 940 >}}

<p>Puissance active ? Puissance apparente ? Facteur de puissance ?</p>

---

<h3>Correction</h3>

<div class="calcul">
<p>$P = \dfrac{p_{\text{max}} + p_{\text{min}}}{2} = \dfrac{2{,}8 - 1{,}2}{2} = \pu{0,80 W}$</p>
<p class="fragment">$S = U \times I = \dfrac{4{,}0}{\sqrt{2}} \times \dfrac{1{,}0}{\sqrt{2}} = \pu{2,0 V*A}$</p>
<p class="fragment">$k = \dfrac{P}{S} = 0{,}40$</p>
</div>

{{%/section%}}

---

{{< fin "puisselec" >}}
