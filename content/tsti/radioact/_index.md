+++
title = "Radioactivité"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/radioact/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "radioact" "matiere" >}}

{{< titre titre="Radioactivité" sous="Des noyaux qui se transforment" dessin="radioact/hero" l="450" >}}

---

{{%section%}}

{{< partie n="1" titre="Le noyau et ses isotopes" sous="Stable ou instable" dessin="radioact/p1" >}}

---

<h3>Un noyau minuscule</h3>

{{< dessin "radioact/atome" 980 >}}

---

<h3>La notation</h3>

{{< dessin "radioact/symbole" 860 >}}

<p class="fragment">Nombre de neutrons : &nbsp; $N = A - Z$</p>

---

<h3>Isotopes</h3>

{{< dessin "radioact/isotopes" 900 >}}

<p>Même nombre de protons, donc <b>même élément</b> ; nombre de neutrons différent.</p>

---

<h3>Composer un noyau</h3>

{{< anim "noyau" >}}

---

<h3>La vallée de la stabilité</h3>

<div class="cote">
<div>
<p>Chaque case : un noyau. En noir, les noyaux <b>stables</b>.</p>
<ul>
<li class="fragment">Noyaux légers : autant de neutrons que de protons.</li>
<li class="fragment">Noyaux lourds : il faut davantage de neutrons pour tenir ensemble des protons qui se repoussent.</li>
<li class="fragment">Au-delà du plomb (82 protons) : plus aucun noyau stable.</li>
</ul>
</div>
<img class="cadre-img" src="/stabilitenoyau.png" alt="Carte des noyaux selon le nombre de protons et de neutrons" style="height:560px">
</div>

---

{{< youtube-slide id="VZHpAwSGYZE" ratio="16x9" >}}

---

<h3>Radioactivité</h3>

<p>Transformation <span class="imp">spontanée</span> d'un noyau instable en un autre noyau, avec émission d'un <span class="imp">rayonnement</span>.</p>
<p class="fragment">Le noyau obtenu peut être lui-même instable : la <b>chaîne de désintégrations</b> continue jusqu'à un noyau stable.</p>

---

{{< youtube-slide id="clRcF7emyiM" ratio="16x9" >}}

---

<h3>Naturelle ou artificielle</h3>

<div class="cote">
<div>
<p><b>Naturelle</b> : uranium des roches, radon de l'air, potassium 40 de nos muscles.</p>
<p class="fragment"><b>Artificielle</b> : noyaux fabriqués en bombardant une cible, comme le fluor 18.</p>
<p class="fragment petit">Ce patient a reçu du glucose marqué au fluor 18 : le rayonnement révèle les organes qui consomment le plus de sucre, et les tumeurs.</p>
</div>
<img class="cadre-img" src="/pet.gif" alt="Tomographie par émission de positons" style="height:540px">
</div>

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Décroissance radioactive" sous="Imprévisible un par un, prévisible en foule" dessin="radioact/p2" >}}

---

<p class="ask">Et si la classe était un échantillon radioactif ?</p>
<p><a class="bouton" href="/tsti/expradioact/">Expérience : la classe se désintègre</a></p>

---

<h3>Une foule de noyaux</h3>

{{< anim "decr" >}}

---

<h3>Demi-vie</h3>

{{< dessin "radioact/demivie" 900 >}}

<p>Durée au bout de laquelle la <span class="imp">moitié</span> des noyaux radioactifs se sont désintégrés.</p>

---

<h3>Après n demi-vies</h3>

<div class="deux">
<p class="formule">$N = \dfrac{N_0}{2^{n}}$</p>
<table class="t">
<tr><th>demi-vies</th><th>reste</th></tr>
<tr><td>1</td><td>50 %</td></tr>
<tr class="fragment"><td>2</td><td>25 %</td></tr>
<tr class="fragment"><td>3</td><td>12,5 %</td></tr>
<tr class="fragment"><td>10</td><td>0,1 %</td></tr>
</table>
</div>

---

{{< qcm-sti
    q=`L'iode 131 a une demi-vie de 8 jours. Quelle fraction reste-t-il après 24 jours ?`
    a1=`rien`
    a2=`1/3`
    a3=`1/6`
    a4=`1/8`
    bonne="4"
    expl=`24 jours = 3 demi-vies : 1/2 × 1/2 × 1/2 = 1/8.` >}}

---

<h3>Comparer deux espèces</h3>

{{< anim "deux" >}}

---

<h3>Loi de décroissance</h3>

<p>Chaque seconde, un noyau a toujours la même probabilité $\lambda$ de se désintégrer.</p>
<p class="formule moy">$N(t) = N_0\,e^{-\lambda t}$</p>
<div class="leg">
<span>$N_0$</span><span>nombre initial de noyaux</span><span>sans unité</span>
<span>$\lambda$</span><span>constante radioactive</span><span>s<sup>−1</sup></span>
<span>$t_{1/2}$</span><span>demi-vie : $\dfrac{\ln 2}{\lambda}$</span><span>s</span>
</div>
<p class="petit mut fragment">On écrit aussi $N(t) = N_0\,e^{-t/\tau}$, où $\tau = 1/\lambda$ est la durée de vie moyenne d'un noyau.</p>

---

<h3>Activité</h3>

<p>Nombre de désintégrations <span class="imp">par seconde</span>, en becquerels (Bq).</p>
<table class="t">
<tr><td>1 kg de granite</td><td>1 000 Bq</td></tr>
<tr class="fragment"><td>vous</td><td>8 000 Bq</td></tr>
<tr class="fragment"><td>injection pour une scintigraphie</td><td>500 000 000 Bq</td></tr>
</table>
<p class="fragment petit">Proportionnelle au nombre de noyaux restants, $A(t) = \lambda\,N(t)$ : elle décroît avec la même demi-vie.</p>

---

<h3>Et la mousse de bière ?</h3>

<p>Dès qu'une <span class="imp">proportion constante</span> disparaît pendant des durées égales, la loi est la même :<br>bulles de mousse, noyaux, charge d'un condensateur.</p>

---

{{< youtube-slide id="w6kFzeR3m1Q" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Les rayonnements" sous="Alpha, bêta, gamma" dessin="radioact/p3" >}}

---

<h3>Deux comptes à tenir</h3>

<div class="cases">
<div style="width:500px"><h2 class="bl">Nucléons</h2><p>La somme des nombres du haut se conserve.</p></div>
<div style="width:500px"><h2 class="rg">Charge</h2><p>La somme des nombres du bas se conserve.</p></div>
</div>
<p class="formule moy fragment">${}^{238}_{\;92}\text{U} \;\rightarrow\; {}^{234}_{\;90}\text{Th} \;+\; {}^{\,?}_{\,?}\alpha$</p>
<p class="ask fragment">Qui est α ?</p>

---

<h3>Radioactivité alpha</h3>

{{< dessin "radioact/alpha" 900 >}}

<p>Un <span class="imp">noyau d'hélium</span> : $238 - 234 = 4$ nucléons, $92 - 90 = 2$ charges.</p>

---

<h3>Radioactivité bêta moins</h3>

<p class="formule moy">${}^{14}_{\;6}\text{C} \;\rightarrow\; {}^{14}_{\;7}\text{N} \;+\; {}^{\,?}_{\,?}\beta^-$</p>

{{< dessin "radioact/betam" 820 "fragment" >}}

<p class="fragment">Un <span class="imp">électron</span> : un neutron s'est transformé en proton.</p>

---

<h3>Radioactivité bêta plus</h3>

<p class="formule moy">${}^{18}_{\;9}\text{F} \;\rightarrow\; {}^{18}_{\;8}\text{O} \;+\; {}^{\,?}_{\,?}\beta^+$</p>

{{< dessin "radioact/betap" 820 "fragment" >}}

<p class="fragment">Un <span class="imp">positon</span>, antiparticule de l'électron : un proton s'est transformé en neutron.</p>

---

<h3>Rayonnement gamma</h3>

{{< dessin "radioact/gamma" 900 >}}

<p>Ni nucléon, ni charge : un <span class="imp">photon</span> de grande énergie.</p>

---

<h3>D'où vient ce photon ?</h3>

{{< dessin "radioact/niveaux" 860 >}}

<p class="petit">Comme un atome, un noyau a des niveaux d'énergie. Mais les écarts sont un million de fois plus grands.</p>

---

<h3>Qui arrête quoi ?</h3>

{{< dessin "radioact/ecrans" 980 >}}

---

{{< youtube-slide id="i15ef618DP0" ratio="16x9" >}}

---

{{< youtube-slide id="1_zwLuNJ5Ck" ratio="16x9" >}}

---

{{< qcm-sti
    q=`Le cobalt 60 (Z = 27) se désintègre en nickel 60 (Z = 28). Quelle particule est émise ?`
    a1=`un noyau d'hélium`
    a2=`un électron`
    a3=`un positon`
    a4=`un proton`
    bonne="2"
    expl=`Nucléons : 60 = 60 + 0. Charge : 27 = 28 + (−1). C'est un électron, donc du β⁻.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Fission et fusion" sous="Casser ou assembler" dessin="radioact/p4" >}}

---

<h3>Quel est le deuxième noyau ?</h3>

{{< dessin "radioact/fission" 900 >}}

<p class="formule moy">${}^{1}_{0}\text{n} + {}^{235}_{\;92}\text{U} \;\rightarrow\; {}^{92}_{36}\text{Kr} + {}^{\,?}_{\,?}\,? + 3\,{}^{1}_{0}\text{n}$</p>

---

<h3>Fission</h3>

<div class="calcul">
<p>Nucléons : &nbsp; $1 + 235 = 92 + A + 3$, &nbsp; donc &nbsp; $A = 141$</p>
<p class="fragment">Charge : &nbsp; $92 = 36 + Z$, &nbsp; donc &nbsp; $Z = 56$</p>
</div>
<p class="corr fragment">Baryum : ${}^{141}_{\;56}\text{Ba}$</p>
<p class="fragment">Un noyau lourd <span class="imp">se casse</span> en deux noyaux plus légers.</p>

---

<h3>Et les trois neutrons ?</h3>

{{< anim "chaine" >}}

---

{{< slide background="#12304d" >}}

<img src="/reactchainenoir.png" alt="Réaction en chaîne dans l'uranium 235" style="height:560px;margin:0 auto">

---

<h3>Maîtrisée ou non</h3>

<div class="deux">
<img class="cadre-img" src="/centrnucl.png" alt="Centrale nucléaire" style="height:310px">
<img class="cadre-img" src="/explosion-boom.gif" alt="Explosion nucléaire" style="height:310px">
</div>
<p>Des barres de contrôle absorbent les neutrons en trop : une fission en déclenche exactement une autre.</p>

---

<h3>L'autre voie</h3>

{{< dessin "radioact/fusion" 900 >}}

<p class="formule moy">${}^{2}_{1}\text{H} + {}^{3}_{1}\text{H} \;\rightarrow\; {}^{\,?}_{\,?}\,? + {}^{\,?}_{\,?}\,?$</p>
<p class="corr fragment">${}^{4}_{2}\text{He} + {}^{1}_{0}\text{n}$</p>

---

<h3>Fusion</h3>

<div class="cote">
<div>
<p>Deux noyaux légers <span class="imp">s'assemblent</span> en un noyau plus lourd.</p>
<p class="fragment">Tous deux positifs, ils se repoussent. Pour qu'ils se touchent, il faut 150 millions de degrés.</p>
<p class="fragment petit">Le tokamak retient ce plasma par des champs magnétiques, loin de toute paroi.</p>
</div>
<img class="cadre-img" src="/tokamak.png" alt="Plasma dans un tokamak" style="width:560px">
</div>

---

{{< youtube-slide id="n5cAi6-jrMs" ratio="16x9" >}}

---

{{< youtube-slide id="1MUcizMqVAc" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="5" titre="Défaut de masse" sous="D'où vient l'énergie ?" dessin="radioact/p5" >}}

---

<h3>Mêmes nucléons, masses différentes</h3>

{{< dessin "radioact/balance" 860 >}}

<p>Les produits sont <span class="imp">plus légers</span> que les réactifs.</p>

---

<h3>La masse qui manque</h3>

<p class="formule moy">$|\Delta m| = |m_{\text{produits}} - m_{\text{réactifs}}|$</p>
<div class="deux fragment">
<p class="formule">$E = |\Delta m|\,c^2$</p>
<div class="leg">
<span>$E$</span><span>énergie libérée</span><span>J</span>
<span>$\Delta m$</span><span>défaut de masse</span><span>kg</span>
<span>$c$</span><span>vitesse de la lumière</span><span>3,00 × 10<sup>8</sup> m·s<sup>−1</sup></span>
</div>
</div>

---

<h3>Énergie d'une fusion</h3>

<table class="t petit">
<tr><th>noyau</th><td>$^2_1\text{H}$</td><td>$^3_1\text{H}$</td><td>$^4_2\text{He}$</td><td>$^1_0\text{n}$</td></tr>
<tr><th>masse (10<sup>−27</sup> kg)</th><td>3,34358</td><td>5,00736</td><td>6,64466</td><td>1,67493</td></tr>
</table>
<div class="calcul" style="font-size:.9em">
<p class="fragment">Réactifs : $\pu{8,35094E-27 kg}$ &nbsp;&nbsp; Produits : $\pu{8,31959E-27 kg}$</p>
<p class="fragment">$|\Delta m| = \pu{3,135E-29 kg}$</p>
<p class="fragment">$E = 3{,}135\times10^{-29}\times(3{,}00\times10^{8})^2 = \pu{2,82E-12 J}$, &nbsp; soit 17,6 MeV</p>
</div>

---

<div class="carte piege">
<h2>Garder tous les chiffres</h2>
<p>Les masses ne diffèrent qu'à partir du troisième chiffre. Avec 3,3 + 5,0 et 6,6 + 1,7, le défaut de masse serait… nul !</p>
</div>
<p class="petit">On n'arrondit qu'à la toute fin.</p>

---

<h3>Ordres de grandeur</h3>

<table class="t">
<tr><th></th><th>fission de l'uranium</th><th>fusion D + T</th></tr>
<tr><td>par réaction</td><td>200 MeV</td><td>17,6 MeV</td></tr>
<tr class="fragment"><td>par nucléon</td><td>0,85 MeV</td><td>3,5 MeV</td></tr>
<tr class="fragment"><td>pour 1 g</td><td>2 tonnes de pétrole</td><td>8 tonnes de pétrole</td></tr>
</table>
<p class="petit mut">$\pu{1 MeV} = \pu{1,6E-13 J}$</p>

---

{{< qcm-sti
    q=`Le Soleil libère 3,8 × 10<sup>26</sup> J chaque seconde. Quelle masse perd-il chaque seconde ?`
    a1=`4 grammes`
    a2=`4 kilogrammes`
    a3=`4 tonnes`
    a4=`4 millions de tonnes`
    bonne="4"
    expl=`Δm = E / c² = 3,8 × 10<sup>26</sup> / 9 × 10<sup>16</sup> ≈ 4 × 10<sup>9</sup> kg.` >}}

{{%/section%}}

---

{{< fin "radioact" >}}
