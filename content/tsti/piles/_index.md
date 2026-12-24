+++
title = "Piles et accumulateurs"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/piles/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "piles" "matiere" >}}

{{< titre titre="Piles et accumulateurs" sous="Des électrons à emporter" dessin="piles/hero" l="400" >}}

---

{{%section%}}

{{< partie n="1" titre="Oxydoréduction" sous="Des électrons qui changent de mains" dessin="piles/p1" >}}

---

<h3>Céder, capter</h3>

{{< dessin "piles/echange" 960 >}}

<p class="fragment">Couple oxydant/réducteur : $\ce{Ox / Red}$, relié par la demi-équation</p>
<p class="formule moy fragment">$\ce{Ox} + n\,\ce{e-} = \ce{Red}$</p>

{{%note%}}
Échange d'électrons ici ; échange de protons dans les réactions acide-base.
{{%/note%}}

---

<h3>Du fer dans une solution d'ions cuivre</h3>

<p>Couples : $\ce{Cu^2+/Cu}$ et $\ce{Fe^2+/Fe}$. &nbsp; Les réactifs sont $\ce{Cu^2+}$ et $\ce{Fe}$.</p>
<div class="calcul">
<p class="fragment">$\ce{Fe = Fe^2+ + 2 e-}$ &nbsp; le fer cède : <b class="bl">oxydation</b></p>
<p class="fragment">$\ce{Cu^2+ + 2 e- = Cu}$ &nbsp; les ions cuivre captent : <b class="rg">réduction</b></p>
</div>
<p class="formule moy fragment">$\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$</p>

---

<h3>Autant d'électrons cédés que captés</h3>

{{< anim "bilan" >}}

---

<video controls style="width:1000px;margin:0 auto" src="/animoxydo.mp4"></video>

{{%note%}}
Action du diiode sur l'aluminium.
{{%/note%}}

---

<h3>Quand il y a de l'oxygène</h3>

<p>Couple $\ce{MnO4- / Mn^2+}$, en milieu acide :</p>
<ol>
<li class="fragment">équilibrer O avec de l'eau : &nbsp; $\ce{MnO4- = Mn^2+ + 4 H2O}$</li>
<li class="fragment">équilibrer H avec des $\ce{H+}$ : &nbsp; $\ce{MnO4- + 8 H+ = Mn^2+ + 4 H2O}$</li>
<li class="fragment">équilibrer les charges avec des $\ce{e-}$ :</li>
</ol>
<p class="formule moy fragment">$\ce{MnO4- + 8 H+ + 5 e- = Mn^2+ + 4 H2O}$</p>

{{%note%}}
Dans l'écriture du couple, on ne note ni H⁺, ni HO⁻, ni H₂O : pour NiOOH + H₂O + e⁻ = Ni(OH)₂ + HO⁻, le couple est NiOOH/Ni(OH)₂.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Générateurs électrochimiques" sous="Obliger les électrons à passer par le circuit" dessin="piles/p2" >}}

---

<h3>L'idée de la pile</h3>

<p>Zinc et ions cuivre en contact : les électrons passent directement,<br>l'énergie se perd en chaleur.</p>
<p class="ask">Comment les forcer à traverser une lampe ?</p>
<p class="fragment">Séparer les réactifs dans <span class="imp">deux demi-piles</span> :<br>le fil devient leur seul chemin.</p>

---

{{< anim "pile" >}}

{{%note%}}
Le pont salin laisse passer des ions : il ferme le circuit et garde les solutions neutres. En décharge, la lame de zinc s'amincit, celle de cuivre s'épaissit.
{{%/note%}}

---

{{< youtube-slide id="GT4yJjJ9OKE" ratio="16x9" >}}

---

<h3>Aux électrodes</h3>

<div class="cases">
<div style="width:500px"><h2 class="rg"><u>c</u>athode</h2><p><b><u>r</u>éduction</b></p><p>$\ce{Ox_1} + n_1\,\ce{e-} = \ce{Red_1}$</p></div>
<div style="width:500px"><h2 class="bl"><u>a</u>node</h2><p><b><u>o</u>xydation</b></p><p>$\ce{Red_2} = \ce{Ox_2} + n_2\,\ce{e-}$</p></div>
</div>
<p class="fragment">En charge comme en décharge. Seules les <span class="imp">bornes</span> s'échangent :</p>
<table class="t fragment">
<tr><th></th><th>décharge</th><th>charge</th></tr>
<tr><td>borne <b class="rg">+</b></td><td>cathode</td><td>anode</td></tr>
<tr><td>borne <b class="bl">−</b></td><td>anode</td><td>cathode</td></tr>
</table>

---

{{< qcm-sti
    q=`Dans une pile qui débite, les électrons sortent de…`
    a1=`la borne +, siège d'une oxydation`
    a2=`la borne −, siège d'une oxydation`
    a3=`la borne +, siège d'une réduction`
    a4=`la borne −, siège d'une réduction`
    bonne="2"
    expl=`Le réducteur cède ses électrons à la borne − : c'est l'anode. Le courant, lui, sort par la borne +.` >}}

---

<h3>Pile, accumulateur, batterie, pile à combustible</h3>

<table class="t">
<tr><td><b>pile</b></td><td style="text-align:left">décharge spontanée, non rechargeable</td></tr>
<tr class="fragment"><td><b>accumulateur</b></td><td style="text-align:left">rechargeable : un générateur force la réaction inverse</td></tr>
<tr class="fragment"><td><b>batterie</b></td><td style="text-align:left">association d'accumulateurs</td></tr>
<tr class="fragment"><td><b>pile à combustible</b></td><td style="text-align:left">réactifs apportés en continu : un combustible ($\ce{H2}$, $\ce{CH3OH}$…) et le plus souvent $\ce{O2}$</td></tr>
</table>
<p class="fragment">Tous délivrent un courant et une tension <span class="imp">continus</span>.</p>

---

<h3>Chaîne énergétique d'une pile</h3>

{{< dessin "piles/chaine" 1080 >}}

---

<h3>Un accumulateur fonctionne dans les deux sens</h3>

{{< dessin "piles/chaines" 980 >}}

---

{{< anim "assoc" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Électrolyse" sous="Le courant force la réaction" dessin="piles/p3" >}}

---

<h3>Une réaction qui ne se ferait pas seule</h3>

<div class="cote">
<div>
<p>L'<span class="imp">électrolyse</span> est une réaction chimique imposée par un courant électrique.</p>
<p class="fragment">Charger un accumulateur, c'est faire une électrolyse.</p>
<ul class="petit fragment">
<li>dihydrogène, dichlore, ozone</li>
<li>aluminium, cuivre de haute pureté</li>
<li>anodisation de l'aluminium ou du titane</li>
<li>galvanoplastie : déposer une couche de métal</li>
</ul>
</div>
<video controls muted loop data-autoplay style="height:540px" src="/electrolyse.mp4"></video>
</div>

---

{{< youtube-slide id="-OspFfT3GrY" ratio="16x9" >}}

---

{{< youtube-slide id="AFZZoMc8PjU" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Bilan de matière et d'énergie" sous="Combien d'électrons la pile peut-elle débiter ?" dessin="piles/p4" >}}

---

<h3>La demi-équation est une recette</h3>

{{< dessin "piles/recette" 1080 >}}

<p class="fragment">Une mole d'électrons transporte toujours la même charge :<br>$F = \pu{96500 C*mol-1}$, la <span class="imp">constante de Faraday</span>.</p>

{{%note%}}
$F = N_A \times e = 6{,}02\times10^{23} \times 1{,}60\times10^{-19}$.
{{%/note%}}

---

<h3>Capacité</h3>

<div class="deux">
<p class="formule">$Q = n_{\ce{e-}} \times F$</p>
<div class="leg">
<span>$Q$</span><span>quantité d'électricité</span><span>C</span>
<span>$n_{\ce{e-}}$</span><span>quantité d'électrons</span><span>mol</span>
<span>$F$</span><span>constante de Faraday</span><span>C·mol<sup>−1</sup></span>
</div>
</div>
<div class="calcul fragment">
<p>6,5 g de zinc : &nbsp; $n(\ce{Zn}) = \dfrac{6{,}5}{65{,}4} = \pu{0,10 mol}$</p>
<p>2 électrons par atome : &nbsp; $n_{\ce{e-}} = \pu{0,20 mol}$</p>
<p>$Q = 0{,}20 \times 96500 = \pu{1,9E4 C}$</p>
</div>

---

<h3>Ampères-heures et coulombs</h3>

<p>Un ampère, c'est un coulomb par seconde.</p>
<p class="formule moy fragment">$\pu{1,0 A*h} = \pu{1 C*s-1} \times \pu{3600 s} = \pu{3,6E3 C}$</p>
<p class="fragment">$\pu{1,0 mA*h} = \pu{3,6 C}$</p>

---

{{< qcm-sti
    q=`Une batterie de téléphone indique 4 000 mA·h. Quelle charge peut-elle faire circuler ?`
    a1=`1,1 C`
    a2=`4,0 C`
    a3=`1 400 C`
    a4=`14 400 C`
    bonne="4"
    expl=`4,0 A × 3 600 s = 14 400 C.` >}}

---

<h3>Durée de décharge</h3>

{{< dessin "piles/reservoir" 860 >}}

---

{{< anim "duree" >}}

---

<h3>Énergie disponible</h3>

<div class="deux">
<p class="formule">$E = Q \times U$</p>
<table class="t">
<tr><th>$Q$</th><th>$U$</th><th>$E$</th></tr>
<tr><td>C</td><td>V</td><td>J</td></tr>
<tr><td>A·h</td><td>V</td><td>W·h</td></tr>
</table>
</div>
<p class="fragment">Téléphone : $4{,}0 \times 3{,}8 = \pu{15 W*h}$</p>
<p class="fragment">Voiture électrique : environ $\pu{50 kW*h}$, soit <span class="corr">3 300 téléphones</span></p>

---

<h3>Pile à combustible : rendement</h3>

<div class="deux">
<div><p>Énergie du combustible</p><p class="formule moy">$E_\text{chim} = m_\text{comb} \times PCI$</p></div>
<div><p>Énergie électrique</p><p class="formule moy">$E_\text{élec} = Q \times U$</p></div>
</div>
<p class="formule fragment">$\eta = \dfrac{E_\text{élec}}{E_\text{chim}}$</p>
<p class="petit fragment">$m_\text{comb}$ en kg, $PCI$ (pouvoir calorifique inférieur) en $\pu{J*kg-1}$, $\eta$ sans unité.</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="5" titre="Choisir un accumulateur" sous="Lire une étiquette" dessin="piles/p5" >}}

---

<h3>Des piles</h3>

<img src="/plsrspiles.png" alt="Piles de formats et de tensions différents" style="height:470px;margin:0 auto">

---

<h3>Des batteries</h3>

<img src="/plsrsbatteries.png" alt="Batteries d'outillage, de voiture et de téléphone" style="height:470px;margin:0 auto">

---

<h3>Tension nominale</h3>

<p>Tension à vide d'une pile neuve.</p>
<table class="t">
<tr><td>pile saline, alcaline</td><td>1,5 V</td></tr>
<tr><td>accumulateur NiMH</td><td>1,2 V</td></tr>
<tr><td>élément au plomb</td><td>2,1 V</td></tr>
<tr><td>pile ou accumulateur au lithium</td><td>3 à 3,7 V</td></tr>
</table>
<p class="ask">Combien d'éléments dans une pile de 9 V ? une batterie de voiture ?</p>
<p class="fragment">6 × 1,5 V &nbsp; et &nbsp; 6 × 2,1 V = 12,6 V</p>

{{%note%}}
Aussi appelée f.é.m. (force électromotrice). Piles salines et alcalines : même oxydation du zinc par MnO₂ ; seul l'électrolyte change (chlorure d'ammonium ou hydroxyde de potassium), l'alcaline est plus performante.
{{%/note%}}

---

<h3>Énergie massique</h3>

{{< dessin "piles/massique" 820 >}}

<p>$\dfrac{\text{énergie stockée}}{\text{masse}}$ : plus elle est grande, plus la batterie est légère.</p>

---

<h3>Et encore…</h3>

<ul>
<li><b>Énergie volumique</b> (W·h·L<sup>−1</sup>), décisive quand le réactif est un gaz, comme $\ce{H2}$</li>
<li class="fragment"><b>Nombre de cycles</b> de charge et de décharge : durée de vie de l'accumulateur</li>
<li class="fragment"><b>Courant maximal</b> : un démarreur demande plusieurs centaines d'ampères</li>
</ul>

---

<h3>L'étiquette d'une batterie de voiture</h3>

<img class="cadre-img" src="/decryptbattery.png" alt="Signification des inscriptions d'une batterie de voiture" style="height:560px">

---

{{< youtube-slide id="LwfPaUd274E" ratio="4x3" >}}

{{%note%}}
Court-circuit d'une batterie de voiture : l'intensité n'est limitée que par la très faible résistance interne.
{{%/note%}}

---

{{< youtube-slide id="tKki89sq0XY" ratio="16x9" >}}

{{%note%}}
Démarrer une voiture avec des supercondensateurs.
{{%/note%}}

{{%/section%}}

---

{{< fin "piles" >}}
