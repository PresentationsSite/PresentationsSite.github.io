+++
title = "Acide-base"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/acide/ ; animations : static/js/sti2d/acide.js -->

{{< sti2d-scripts "acide" "matiere" >}}

{{< titre titre="Acide-base" sous="Un proton qui change de mains" dessin="acide/hero" l="460" >}}

---

{{%section%}}

{{< partie n="1" titre="Donner, capter" sous="Les acides, les bases et le proton" dessin="acide/p1" >}}

---

<h3>Quatre acides</h3>

{{< dessin "acide/quatre" 1040 >}}

<p class="ask">Quel est leur point commun ?</p>

{{%note%}}
Un atome d'hydrogène que la molécule cède facilement dans l'eau. La présence d'hydrogène ne suffit pas : le méthane ou l'éthanol ne sont pas des acides dans l'eau.
{{%/note%}}

---

<h3>Selon Brønsted</h3>

<div class="cases">
<div style="width:500px;border-color:var(--rouge);border-width:4px"><h2 class="rg">Acide</h2><p>espèce chimique capable de <b>céder</b> un proton $\ce{H+}$</p></div>
<div class="fragment" style="width:500px;border-color:var(--bleu);border-width:4px"><h2 class="bl">Base</h2><p>espèce chimique capable de <b>capter</b> un proton $\ce{H+}$</p></div>
</div>
<p class="fragment petit">Un atome d'hydrogène qui perd son unique électron : il ne reste que le proton du noyau.</p>

---

<h3>Couple acide-base</h3>

{{< dessin "acide/couple" 900 >}}

<p class="formule moy fragment">$\ce{AH <=> A- + H+}$ &nbsp; couple $\ce{AH / A-}$</p>

---

<h3>Compléter les couples</h3>

<table class="t" style="font-size:1em">
<tr><th>acide</th><th>base</th></tr>
<tr><td>$\ce{CH3COOH}$</td><td><span class="fragment">$\ce{CH3COO-}$</span></td></tr>
<tr><td><span class="fragment">$\ce{NH4+}$</span></td><td>$\ce{NH3}$</td></tr>
<tr><td>$\ce{HNO3}$</td><td><span class="fragment">$\ce{NO3-}$</span></td></tr>
<tr><td><span class="fragment">$\ce{HCO3-}$</span></td><td>$\ce{CO3^2-}$</td></tr>
</table>
<p class="petit mut">On enlève ou on ajoute un H et une charge +.</p>

---

<h3>L'eau joue sur les deux tableaux</h3>

{{< dessin "acide/eau" 1040 >}}

<p class="fragment">Une espèce à la fois acide et base est dite <span class="imp">amphotère</span>.</p>

---

<h3>Réaction acido-basique</h3>

<p>L'acide d'un couple donne son proton à la base d'un <span class="imp">autre</span> couple.</p>
<p class="formule fragment">$\ce{AH + B- -> A- + BH}$</p>
<p class="fragment petit">Couples $\ce{AH/A-}$ et $\ce{BH/B-}$</p>

---

{{< anim "proton" >}}

---

<h3>À écrire</h3>

<table class="t" style="font-size:.78em">
<tr><th>couples</th><th>réaction</th></tr>
<tr><td>$\ce{NH4+/NH3}$<br>$\ce{CH3COOH/CH3COO-}$</td><td><span class="fragment">$\ce{CH3COOH + NH3 -> CH3COO- + NH4+}$</span></td></tr>
<tr><td>$\ce{NH4+/NH3}$<br>$\ce{H2O/HO-}$</td><td><span class="fragment">$\ce{NH3 + H2O -> NH4+ + HO-}$</span></td></tr>
<tr><td>$\ce{CH3COOH/CH3COO-}$<br>$\ce{H3O+/H2O}$</td><td><span class="fragment">$\ce{CH3COOH + H2O -> CH3COO- + H3O+}$</span></td></tr>
</table>

{{%note%}}
Face à l'ammoniac, l'eau joue l'acide ; face à l'acide éthanoïque, elle joue la base.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Solution acide, solution basique" sous="Qui l'emporte, H₃O⁺ ou HO⁻ ?" dessin="acide/p2" >}}

---

<h3>Trois situations</h3>

{{< dessin "acide/balance" 1000 >}}

---

{{< anim "ph" >}}

{{%note%}}
Faire remarquer que le produit $[\ce{H3O+}]\times[\ce{HO-}]$ reste égal à $10^{-14}$.
{{%/note%}}

---

<h3>Échelle de pH</h3>

{{< dessin "acide/echelle" 1080 >}}

---

<h3>Des couleurs qui changent</h3>

<div class="deux">
<img class="photo" src="/hortensia.png" alt="Hortensias roses, mauves et bleus" style="width:560px">
<img src="/chourouge.png" alt="Jus de chou rouge à différents pH" style="height:380px">
</div>
<p>Hortensias, chou rouge : des <span class="imp">indicateurs colorés</span> naturels.</p>

---

<h3>Indicateurs colorés</h3>

{{< dessin "acide/indicateurs" 1000 >}}

---

{{< qcm-sti
    q=`Une solution colorée par le bleu de bromothymol est bleue. Ajoutée d'hélianthine, elle serait jaune. Que sait-on de son pH ?`
    a1=`il vaut 7`
    a2=`il est supérieur à 7,6`
    a3=`il est inférieur à 4,4`
    a4=`il est compris entre 4,4 et 7,6`
    bonne="2"
    expl=`Le bleu impose pH > 7,6 ; l'hélianthine jaune (pH > 4,4) n'apprend rien de plus.` >}}

---

<h3>Mesurer un pH</h3>

<div class="deux" style="gap:70px">
<div><img src="/papierph.png" alt="Papier pH et bandelettes" style="height:400px"><p>papier pH, bandelette<br><b>à 1 unité près</b></p></div>
<div><img src="/phmetre.png" alt="pH-mètre" style="height:400px"><p>pH-mètre<br><b>à 0,1 unité près</b></p></div>
</div>

---

<img class="photo" src="/royalpH.png" alt="Échelle de pH formée de photos de la reine Elizabeth II en tenues de toutes les couleurs" style="height:640px">

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Calculer un pH" sous="Compter les puissances de dix" dessin="acide/p3" >}}

---

<h3>Le pH compte les zéros</h3>

{{< dessin "acide/zeros" 860 >}}

<p class="fragment">Plus il y a d'ions oxonium, plus le pH est <span class="corr">petit</span></p>

---

<h3>Définition</h3>

<p class="formule">$\text{pH} = -\log [\ce{H3O+}]$</p>
<p>$[\ce{H3O+}]$ en $\pu{mol*L-1}$ ; le pH n'a pas d'unité.</p>
<p class="fragment">Et dans l'autre sens :</p>
<p class="formule fragment">$[\ce{H3O+}] = 10^{-\text{pH}}$</p>

{{%note%}}
$\log$ est la fonction qui, à $10^n$, associe $n$. Un pH se donne avec un seul chiffre après la virgule ; la concentration déduite d'un pH, avec deux chiffres significatifs.
{{%/note%}}

---

<h3>À la calculatrice : log</h3>

<img src="/logcalc.png" alt="Touche log sur trois calculatrices" style="width:900px;margin:0 auto">

---

<h3>À la calculatrice : 10<sup>x</sup></h3>

<img src="/10puisscalc.png" alt="Touche 10 puissance x sur trois calculatrices" style="width:1000px;margin:0 auto">

---

<h3>De la concentration au pH</h3>

<table class="t" style="font-size:1.05em">
<tr><th>$[\ce{H3O+}]$ ($\pu{mol*L-1}$)</th><th>pH</th></tr>
<tr><td>$1{,}0\times10^{-8}$</td><td><span class="fragment">8,0</span></td></tr>
<tr><td>$1{,}00\times10^{-12}$</td><td><span class="fragment">12,0</span></td></tr>
<tr><td>$2{,}5\times10^{-2}$</td><td><span class="fragment">1,6</span></td></tr>
<tr><td>$8{,}4\times10^{-13}$</td><td><span class="fragment">12,1</span></td></tr>
</table>
<p class="fragment">Un pH se donne avec <span class="imp">un chiffre après la virgule</span>.</p>

---

<h3>Du pH à la concentration</h3>

<table class="t" style="font-size:1.05em">
<tr><th>pH</th><th>$[\ce{H3O+}]$ ($\pu{mol*L-1}$)</th></tr>
<tr><td>7,0</td><td><span class="fragment">$1{,}0\times10^{-7}$</span></td></tr>
<tr><td>1,0</td><td><span class="fragment">$1{,}0\times10^{-1}$</span></td></tr>
<tr><td>9,8</td><td><span class="fragment">$1{,}6\times10^{-10}$</span></td></tr>
<tr><td>0,5</td><td><span class="fragment">$3{,}2\times10^{-1}$</span></td></tr>
</table>
<p class="fragment">Une concentration déduite d'un pH se donne avec <span class="imp">deux chiffres significatifs</span>.</p>

---

{{< qcm-sti
    q=`Une solution A a un pH de 3, une solution B un pH de 5. Dans A, les ions oxonium sont…`
    a1=`1,7 fois moins concentrés`
    a2=`2 fois plus concentrés`
    a3=`20 fois plus concentrés`
    a4=`100 fois plus concentrés`
    bonne="4"
    expl=`10<sup>−3</sup> ÷ 10<sup>−5</sup> = 10<sup>2</sup> : deux unités de pH, un facteur 100.` >}}

---

<h3>Diluer une solution acide ou basique</h3>

{{< anim "dilue" >}}

---

<h3>Barbotage</h3>

<p>On fait barboter 5,0 mmol de chlorure d'hydrogène dans $\pu{500 mL}$ d'eau. Tout réagit.<br>Que vaut le pH ?</p>
<p>$\ce{HCl_{(g)} + H2O_{(l)} -> H3O+_{(aq)} + Cl^-_{(aq)}}$</p>
<div class="calcul petit" style="font-size:.86em">
<p class="fragment">Un HCl donne un $\ce{H3O+}$ : $n(\ce{H3O+}) = \pu{5,0E-3 mol}$</p>
<p class="fragment">$[\ce{H3O+}] = \dfrac{5{,}0\times10^{-3}}{0{,}500} = \pu{1,0E-2 mol*L-1}$</p>
<p class="fragment">$\text{pH} = -\log(1{,}0\times10^{-2}) = 2{,}0$</p>
</div>

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Le jet d'eau à l'ammoniac" sous="Une expérience à expliquer" >}}

---

{{< youtube-slide id="NO7V6TMQuBs" ratio="16x9" >}}

---

<h3>Ce que l'on voit</h3>

<div class="cote">
<ul>
<li class="fragment">Le ballon chauffe : la dissolution est <span class="corr">exothermique</span></li>
<li class="fragment">L'indicateur change de teinte : le pH <span class="corr">augmente</span></li>
<li class="fragment">L'ammoniac est donc <span class="corr">une base</span></li>
<li class="fragment">$\ce{NH3 + H2O -> NH4+ + HO-}$</li>
</ul>
{{< dessin "acide/jet" 560 >}}
</div>

---

{{< qcm-sti
    q=`Pourquoi l'eau jaillit-elle dans le ballon ?`
    a1=`l'ammoniac attire l'eau`
    a2=`le gaz se dissout : la pression chute dans le ballon et l'air pousse l'eau`
    a3=`l'eau se met à bouillir`
    a4=`le ballon se refroidit`
    bonne="2" col="1"
    expl=`Un litre d'eau dissout environ 700 L d'ammoniac : quelques gouttes suffisent à vider le ballon de son gaz. Pour la même raison, le ballon de baudruche se contracte.` >}}

---

<h3>À explorer</h3>

<p><a class="bouton" href="https://phet.colorado.edu/sims/html/ph-scale/latest/ph-scale_all.html?locale=fr" target="_blank" rel="noopener">Simulation : échelle de pH</a></p>
<ol class="petit">
<li>Quand on dilue, vers quelle valeur tend le pH ? Et le rapport $\frac{[\ce{H3O+}]}{[\ce{HO-}]}$ ?</li>
<li>Que vaut ce rapport à pH 4 ? à pH 10 ?</li>
<li>Que vaut le produit $K_e = [\ce{H3O+}]\times[\ce{HO-}]$ à pH 3, à pH 7, à pH 12 ?</li>
<li>Lire $[\ce{H3O+}]$ à pH 3,5, vérifier par le calcul, en déduire $[\ce{HO-}]$.</li>
<li>Trouver le pH pour $[\ce{H3O+}] = \pu{2E-9 mol*L-1}$, vérifier par le calcul.</li>
</ol>

{{%note%}}
1. 7 ; le rapport tend vers 1. 2. $10^{6}$ ; $10^{-6}$. 3. Toujours $10^{-14}$ (à 25 °C) : c'est le produit ionique de l'eau. 4. $3{,}2\times10^{-4}$ ; $3{,}2\times10^{-11}$ mol/L. 5. 8,7.
{{%/note%}}

{{%/section%}}

---

{{< fin "acide" >}}
