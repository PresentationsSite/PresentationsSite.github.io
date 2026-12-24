+++
title = "Combustions"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/combustion/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "combustion" "matiere" >}}

{{< titre titre="Combustions" sous="De la matière, du gaz et de la chaleur" dessin="combustion/hero" l="440" >}}

---

{{%section%}}

{{< partie n="1" titre="Que brûle-t-on ?" sous="Des chaînes de carbone et d'hydrogène" dessin="combustion/p1" >}}

---

<h3>Dans le réservoir : du SP95-E10</h3>

<table class="t" style="font-size:.86em">
<tr><th>alcanes</th><th>cycloalcanes</th><th>alcènes</th><th>hydrocarbures<br>aromatiques</th><th>éthanol<br>d'origine végétale</th></tr>
<tr><td>20 à 30 %</td><td>5 %</td><td>30 à 45 %</td><td>30 à 45 %</td><td>jusqu'à 10 %</td></tr>
</table>
<p class="petit mut">SP : sans plomb. E10 : 10 % d'éthanol en volume.</p>

---

<h3>Quatre molécules du SP95-E10</h3>

<img class="cadre-img" src="/molsp95.png" alt="Modèles de l'octane, du benzène, de l'éthanol et du pent-1-ène" style="width:960px">

<p class="ask">Quel est leur point commun ? Leur formule brute ?</p>

{{%note%}}
Toutes contiennent du carbone : ce sont des molécules organiques. De gauche à droite : octane C₈H₁₈ (alcane), benzène C₆H₆ (aromatique), éthanol C₂H₆O (alcool), pent-1-ène C₅H₁₀ (alcène).
{{%/note%}}

---

<h3>Reconnaître une famille</h3>

<table class="t" style="font-size:.8em">
<tr><th>famille</th><th>signe distinctif</th><th>formule brute</th></tr>
<tr><td><b>composé organique</b></td><td>contient du carbone</td><td></td></tr>
<tr><td><b>hydrocarbure</b></td><td>uniquement C et H</td><td>$\ce{C_xH_y}$</td></tr>
<tr class="fragment"><td><b>alcane</b></td><td>liaisons C–C simples : hydrocarbure saturé</td><td>$\ce{C_nH_{2n+2}}$</td></tr>
<tr class="fragment"><td><b>alcène</b></td><td>une double liaison C=C : hydrocarbure insaturé</td><td>$\ce{C_nH_{2n}}$</td></tr>
<tr class="fragment"><td><b>alcool</b></td><td>groupe hydroxyle –OH</td><td></td></tr>
</table>

---

<h3>D'où vient 2<i>n</i> + 2 ?</h3>

{{< dessin "combustion/alcane" 980 >}}

<p class="fragment">Une double liaison prend la place de deux H : l'alcène a pour formule $\ce{C_nH_{2n}}$.</p>

---

{{< qcm-sti
    q=`À quelle famille peut appartenir une molécule de formule C<sub>4</sub>H<sub>8</sub> ?`
    a1=`alcane`
    a2=`alcène`
    a3=`alcool`
    a4=`aucune`
    bonne="2"
    expl=`Un alcane à 4 carbones aurait 2 × 4 + 2 = 10 hydrogènes ; ici il en manque deux.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Écrire l'équation" sous="Les atomes se réarrangent, aucun ne se perd" dessin="combustion/p2" >}}

---

<h3>Combustion complète</h3>

<p>Avec assez de dioxygène, un composé fait de C, H et O donne toujours :</p>
<p class="formule fragment">combustible + $\ce{O2 -> CO2 + H2O}$</p>
<p class="fragment petit">Quand l'air manque, la combustion est incomplète : il se forme aussi du monoxyde de carbone CO, toxique, et de la suie C.</p>

---

<h3>Équilibrer : C, puis H, puis O</h3>

{{< anim "ajuster" >}}

---

<h3>À écrire</h3>

<table class="t" style="font-size:.95em">
<tr><td>octane</td><td><span class="fragment">$\ce{2 C8H18 + 25 O2 -> 16 CO2 + 18 H2O}$</span></td></tr>
<tr><td>pent-1-ène</td><td><span class="fragment">$\ce{2 C5H10 + 15 O2 -> 10 CO2 + 10 H2O}$</span></td></tr>
<tr><td>éthanol</td><td><span class="fragment">$\ce{C2H6O + 3 O2 -> 2 CO2 + 3 H2O}$</span></td></tr>
</table>

{{%note%}}
On accepte aussi $\ce{C8H18 + \frac{25}{2} O2 -> 8 CO2 + 9 H2O}$.
{{%/note%}}

---

<video controls loop style="width:1040px;margin:0 auto" src="/petitavancement.mp4"></video>

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Bilan de matière" sous="Combien de CO₂ pour un plein ?" dessin="combustion/p3" >}}

---

{{< qcm-sti
    tag="À votre avis"
    q=`On brûle 1 kg d'essence. Quelle masse de CO<sub>2</sub> obtient-on ?`
    a1=`moins de 1 kg`
    a2=`1 kg`
    a3=`environ 2 kg`
    a4=`environ 3 kg`
    bonne="4"
    expl=`Le CO<sub>2</sub> pèse plus lourd que l'essence brûlée : une bonne part de sa masse vient de l'air.` >}}

---

<h3>D'où vient cette masse ?</h3>

{{< dessin "combustion/masses" 1100 >}}

<p class="fragment">La masse totale se conserve : 1,0 + 3,5 = 3,1 + 1,4</p>

---

<h3>Trois étapes</h3>

<p class="petit">Un kilogramme d'octane, $\ce{C8H18 + \frac{25}{2} O2 -> 8 CO2 + 9 H2O}$</p>
<div class="calcul" style="font-size:.9em">
<p class="fragment"><b>Masse → moles</b> &nbsp; $n(\ce{C8H18}) = \dfrac{m}{M} = \dfrac{1000}{114} = \pu{8,77 mol}$</p>
<p class="fragment"><b>Coefficients</b> &nbsp; 1 octane donne 8 $\ce{CO2}$ : &nbsp; $n(\ce{CO2}) = 8 \times 8{,}77 = \pu{70,2 mol}$</p>
<p class="fragment"><b>Moles → masse</b> &nbsp; $m(\ce{CO2}) = n \times M = 70{,}2 \times 44 = \pu{3,1E3 g}$</p>
</div>
<p class="fragment">Un plein de 40 kg d'essence : plus de <span class="corr">120 kg de CO₂</span></p>

---

{{< anim "bilan" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Énergie dégagée" sous="Le pouvoir calorifique" dessin="combustion/p4" >}}

---

<h3>Pouvoir calorifique inférieur</h3>

<p>Énergie libérée par la combustion d'<span class="imp">un kilogramme</span> de combustible, l'eau partant en vapeur dans les fumées.</p>
<div class="deux">
<p class="formule">$Q = m \times PCI$</p>
<div class="leg">
<span>$Q$</span><span>énergie thermique</span><span>J</span>
<span>$m$</span><span>masse de combustible</span><span>kg</span>
<span>$PCI$</span><span>pouvoir calorifique</span><span>J·kg<sup>−1</sup></span>
</div>
</div>

---

<h3>Tous les combustibles ne se valent pas</h3>

{{< dessin "combustion/pci" 860 >}}

{{%note%}}
Le dihydrogène est champion par kilogramme, mais très mauvais par litre.
{{%/note%}}

---

<h3>Une énergie qui part en fumée</h3>

{{< dessin "combustion/pcipcs" 1000 >}}

---

<h3>Pouvoir calorifique supérieur</h3>

<p>On ajoute l'énergie rendue par la vapeur des fumées en se liquéfiant.</p>
<p class="formule moy">$Q = m_\text{comb} \times PCS = m_\text{comb} \times PCI + m_\text{eau} \times l_\text{vap}$</p>
<div class="calcul fragment" style="font-size:.88em">
<p>1,0 kg de méthane produit 2,25 kg d'eau.</p>
<p>$2{,}25 \times 2{,}26 = \pu{5,1 MJ}$ récupérés, en plus des 50 MJ : &nbsp; 10 % de gagnés.</p>
</div>

---

{{< qcm-sti
    q=`On brûle 3,0 kg de bois (PCI = 16 MJ·kg<sup>−1</sup>) dans un poêle de rendement 75 %. Quelle énergie utile obtient-on ?`
    a1=`12 MJ`
    a2=`36 MJ`
    a3=`48 MJ`
    a4=`64 MJ`
    bonne="2"
    expl=`Q = 3,0 × 16 = 48 MJ, dont 75 % chauffent la pièce : 36 MJ, soit 10 kW·h.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="5" titre="Et le CO₂ ?" sous="Un bilan qui n'est plus équilibré" >}}

---

<h3>Ce qui entre, ce qui sort</h3>

{{< dessin "combustion/serre" 900 >}}

<p>Davantage de CO₂ : l'infrarouge s'échappe moins bien, le sol se réchauffe.</p>

---

{{< slide class="plein" background-image="/bilanradiatif.png" background-size="contain" background="#12304d" >}}

{{%note%}}
Ce qui entre moins ce qui sort : 0,9 W/m², un bilan positif. La Terre n'est pas à l'équilibre, c'est le forçage radiatif. En se réchauffant, elle émet davantage et finira par retrouver l'équilibre, à une température plus élevée.
{{%/note%}}

---

{{< youtube-slide id="SD9yVca6hHI" ratio="16x9" >}}

{{%note%}}
Combien d'êtres vivants fossiles pour rouler de deux centimètres ?
{{%/note%}}

{{%/section%}}

---

{{< fin "combustion" >}}
