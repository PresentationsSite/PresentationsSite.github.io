+++
title = "Incertitudes"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/incertitudes/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "incertitudes" "mesure" >}}

{{< titre titre="Incertitudes" sous="Que vaut une mesure ?" dessin="incertitudes/hero" l="400" >}}

---

{{%section%}}

{{< partie n="1" titre="Mesurer deux fois" sous="Et trouver deux résultats" dessin="incertitudes/p1" >}}

---

<h3>Votre temps de réaction</h3>

{{< anim "reflexe" >}}

{{%note%}}
Faire au moins 10 mesures, les noter dans un tableau. Comparer ensuite les résultats de deux élèves : qui est vraiment le plus rapide ?
{{%/note%}}

---

<h3>Qui est le plus rapide ?</h3>

<div class="cases">
<div style="width:500px"><h2>Ana</h2><p>0,29 s &nbsp; 0,34 s &nbsp; 0,27 s</p></div>
<div style="width:500px"><h2>Bilal</h2><p>0,31 s &nbsp; 0,28 s &nbsp; 0,33 s</p></div>
</div>
<p class="ask fragment">Impossible à dire tant qu'on ne sait pas<br>de combien les mesures varient !</p>

---

<h3>Deux sortes d'erreurs</h3>

{{< dessin "incertitudes/cibles" 860 >}}

---

{{< youtube-slide id="WqFWG7i-JC4" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Plusieurs mesures" sous="Évaluation de type A" dessin="incertitudes/p2" >}}

---

<h3>La moyenne ne suffit pas</h3>

{{< dessin "incertitudes/disp" 940 >}}

---

<h3>L'écart-type mesure la dispersion</h3>

{{< dessin "incertitudes/ecart" 960 >}}

<p class="petit fragment">$s$ : écart-type expérimental, donné par la calculatrice (<b>s<sub>x</sub></b> ou <b>σ<sub>n−1</sub></b>).</p>

---

<h3>Et la moyenne, elle, varie-t-elle ?</h3>

{{< anim "serie" >}}

---

<h3>Incertitude-type sur la moyenne</h3>

<div class="deux">
<p class="formule">$u(\overline{x}) = \dfrac{s}{\sqrt{n}}$</p>
<div class="leg">
<span>$u$</span><span>incertitude-type</span><span>unité de $x$</span>
<span>$s$</span><span>écart-type expérimental</span><span>unité de $x$</span>
<span>$n$</span><span>nombre de mesures</span><span>sans unité</span>
</div>
</div>
<p class="fragment">Les écarts vers le haut et vers le bas se compensent en partie dans la moyenne. Quatre fois plus de mesures : incertitude divisée par 2.</p>

---

<h3>Dix temps de réaction</h3>

<table class="t petit"><tr><td>0,31</td><td>0,28</td><td>0,35</td><td>0,30</td><td>0,27</td><td>0,33</td><td>0,29</td><td>0,32</td><td>0,30</td><td>0,36</td></tr></table>
<div class="calcul">
<p class="fragment">Moyenne : $\overline{t} = \pu{0,311 s}$</p>
<p class="fragment">Écart-type : $s = \pu{0,029 s}$</p>
<p class="fragment">Incertitude-type : $u(\overline{t}) = \dfrac{0{,}029}{\sqrt{10}} = \pu{0,009 s}$</p>
</div>
<p class="fragment corr">$t = \pu{0,311 s}$ &nbsp; avec &nbsp; $u(t) = \pu{0,009 s}$</p>
<p><a class="bouton" href="/tsti/calculette/">À la calculatrice</a></p>

---

{{< qcm-sti
    q=`Avec 25 mesures, l'incertitude-type sur la moyenne vaut 0,04 mm. Combien de mesures faut-il pour descendre à 0,02 mm ?`
    a1=`30`
    a2=`50`
    a3=`100`
    a4=`625`
    bonne="3"
    expl=`u est divisée par 2 quand √n est multiplié par 2, donc quand n est multiplié par 4.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Une seule mesure" sous="Évaluation de type B" dessin="incertitudes/p3" >}}

---

<h3>Entre deux graduations</h3>

{{< dessin "incertitudes/regle" 940 >}}

<p class="ask fragment">Que sait-on vraiment de la longueur ?</p>

---

<h3>Un intervalle, pas une valeur</h3>

{{< dessin "incertitudes/rect" 1000 >}}

---

<h3>Relations fournies</h3>

<table class="t">
<tr><th>ce que l'on connaît</th><th>incertitude-type</th></tr>
<tr><td>graduation ou dernier chiffre affiché : $a$</td><td>$u = \dfrac{a}{\sqrt{12}}$</td></tr>
<tr><td>tolérance du fabricant : ± $t$</td><td>$u = \dfrac{t}{\sqrt{3}}$</td></tr>
</table>
<p class="fragment petit">Règle graduée au millimètre : $u = \dfrac{1}{\sqrt{12}} = \pu{0,29 mm}$</p>
<p class="fragment petit">Thermomètre à ± 0,5 °C : $u = \dfrac{0{,}5}{\sqrt{3}} = \pu{0,29 °C}$</p>
<p class="fragment petit mut">Une tolérance ± $t$ est un intervalle de largeur $2t$ : c'est la même relation.</p>

---

<h3>Quelle erreur compte vraiment ?</h3>

<p>On chronomètre une chute à la main.</p>

{{< dessin "incertitudes/sources" 860 >}}

<p class="ask fragment">Que changer dans le protocole ?</p>

---

<h3>Améliorer un protocole</h3>

<p>S'attaquer à la <span class="imp">plus grande</span> source d'incertitude.</p>
<ul>
<li class="fragment">Un chronomètre au millième ne changerait rien : le pouce est 15 fois moins précis que l'affichage.</li>
<li class="fragment">Filmer ou utiliser une barrière optique supprime le temps de réaction.</li>
<li class="fragment">Chronométrer dix oscillations d'un pendule au lieu d'une divise l'erreur par 10.</li>
</ul>

---

{{< qcm-sti
    q=`On pèse 1 g de sel sur une balance au gramme, puis on complète à 100,0 mL dans une fiole jaugée. Pour mieux connaître la concentration, il faut d'abord…`
    a1=`changer de balance`
    a2=`changer de fiole`
    a3=`rajouter de l'eau`
    a4=`agiter plus longtemps`
    bonne="1"
    expl=`Sur la masse, u = 1 / √12 ≈ 0,3 g, soit 30 % de la valeur ! Celle de la fiole est de l'ordre de 0,1 %.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Écrire le résultat" sous="Ni trop de chiffres, ni trop peu" dessin="incertitudes/p4" >}}

---

<h3>Un chiffre écrit est un chiffre connu</h3>

<table class="t">
<tr><th>écriture</th><th>chiffres significatifs</th><th>ce qu'elle annonce</th></tr>
<tr><td>2 m</td><td>1</td><td>au mètre près</td></tr>
<tr class="fragment"><td>2,00 m</td><td>3</td><td>au centimètre près</td></tr>
<tr class="fragment"><td>0,0020 km</td><td>2</td><td>les zéros de gauche ne comptent pas</td></tr>
<tr class="fragment"><td>2,000 × 10<sup>3</sup> mm</td><td>4</td><td>au millimètre près</td></tr>
</table>

---

{{< youtube-slide id="KOvHirpl7vk" ratio="16x9" >}}

---

<h3>L'incertitude décide de l'arrondi</h3>

<div class="etapes">
<div><span class="no">1</span><p>La calculatrice affiche : &nbsp; $V = 19{,}8374$ mL &nbsp; et &nbsp; $u(V) = 0{,}1268$ mL</p></div>
<div class="fragment"><span class="no">2</span><p>Garder un ou deux chiffres significatifs pour l'incertitude : &nbsp; $u(V) = 0{,}13$ mL</p></div>
<div class="fragment"><span class="no">3</span><p>Arrondir la valeur au même rang décimal : &nbsp; $V = 19{,}84$ mL</p></div>
</div>
<p class="fragment corr">$V = \pu{19,84 mL}$ &nbsp; avec &nbsp; $u(V) = \pu{0,13 mL}$</p>

---

{{< qcm-sti
    q=`v = 343,268 m/s et u(v) = 2,31 m/s. Quelle écriture choisir ?`
    a1=`v = 343,268 m/s ; u(v) = 2,31 m/s`
    a2=`v = 343,3 m/s ; u(v) = 2,3 m/s`
    a3=`v = 343 m/s ; u(v) = 2,31 m/s`
    a4=`v = 340 m/s ; u(v) = 2 m/s`
    bonne="2"
    col="1"
    expl=`Deux chiffres significatifs pour u, donc une décimale ; et la même décimale pour v.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="5" titre="Comparer" sous="Ma mesure est-elle d'accord avec la référence ?" dessin="incertitudes/p5" >}}

---

<h3>Un même écart, deux verdicts</h3>

{{< dessin "incertitudes/zscore" 1080 >}}

---

<h3>L'écart, compté en incertitudes</h3>

<p class="formule">$z = \dfrac{|x_{\text{mes}} - x_{\text{ref}}|}{u(x)}$</p>
<table class="t fragment">
<tr><td>$z \leqslant 2$</td><td style="text-align:left">mesure <b class="vt">compatible</b> avec la référence</td></tr>
<tr><td>$z > 2$</td><td style="text-align:left"><b class="rg">désaccord</b> : erreur de protocole, incertitude sous-estimée ou référence inadaptée</td></tr>
</table>
<p class="petit fragment">Par hasard seul, on ne s'écarte de plus de 2 incertitudes-types qu'environ une fois sur 20.</p>

---

<h3>Pesanteur mesurée</h3>

{{< anim "ref" >}}

---

<h3>Selon le contexte</h3>

<p>Le seuil de 2 est une habitude, pas une loi.</p>
<ul>
<li class="fragment">Pièce d'avion, dosage d'un médicament : on peut exiger mieux.</li>
<li class="fragment">Découverte d'une particule : les physiciens attendent $z = 5$.</li>
<li class="fragment">Une incertitude énorme rend tout « compatible »… et ne prouve plus rien.</li>
</ul>

---

{{< qcm-sti
    q=`Une étiquette indique 25,0 g. On mesure 24,4 g avec u = 0,2 g. Conclusion ?`
    a1=`z = 0,6 : compatible`
    a2=`z = 1,5 : compatible`
    a3=`z = 3 : désaccord`
    a4=`on ne peut rien dire`
    bonne="3"
    expl=`z = 0,6 / 0,2 = 3 : l'écart dépasse 2 incertitudes-types.` >}}

{{%/section%}}

---

{{< fin "incertitudes" >}}
