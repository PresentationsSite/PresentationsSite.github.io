+++
title = "Modèles démographiques"
outputs = ["Reveal"]
[reveal_hugo]
theme = "black"
custom_css = "css/demographie.css"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Modèles démographiques » (terminale enseignement scientifique, thème « Une histoire du vivant »).
  Reprend le texte de la page coursphychi.github.io/tes/vivant/demographie et corrige ses trois activités (actdemo1.pdf, actdemo2.pdf, actdemo3.pdf).
  Style : static/css/demographie.css (qui complète exponentielle.css) · Animations et quiz : static/js/tes/demographie.js · Données : static/js/tes/demographie-data.js
  Plan : 01 activité 1, maths et croissance · 02 activité 2, Malthus · 03 activité 3, le Japon et Verhulst · 04 la transition démographique · 05 et demain ?
  Les liens « corrigé animé » de la page visent les parties 1, 2 et 3 (#/1, #/2, #/3) : garder cet ordre.
-->

{{% section %}}

<div class="hero hero-terre">
<div class="sw hero-globe hero-son" data-w="hero-demo"></div>
<h1 class="deux">Modèles<br>démographiques</h1>
<p class="sub">Une population peut-elle croître indéfiniment ?</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties</p>
</div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="num-aristote" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffc766"/><feComposite in2="ring" operator="in"/></filter><filter id="num-horizon" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter><filter id="num-erato" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter><filter id="num-reperage" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter><filter id="num-proj" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter></svg>
<i data-part="intro" hidden></i>

---

<h3>En ce moment même</h3>
<div class="sw" data-w="compteur" data-prevent-swipe></div>

{{%note%}}
Compteur interpolé à partir des projections de l’ONU (World Population Prospects 2024) : environ 132 millions de naissances et 63 millions de décès par an. L’incertitude sur la population mondiale est de l’ordre de 1 à 2 %, soit une centaine de millions de personnes : les derniers chiffres affichés n’ont donc rien de réel.
{{%/note%}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>Deux façons<br>de grandir</h2>
<p>Activité 1 : mathématiques et croissance</p>
</div>
<i data-part="aristote" hidden></i>

---

<h3>Ajouter ou multiplier</h3>
<div class="sw" data-w="duo" data-prevent-swipe></div>

---

<h3>Deux suites, deux constantes</h3>
<div class="duel">
<div class="fragment fade-up" style="--c:#5cc8ff"><b class="t">Suite arithmétique</b><p>La <b>variation absolue</b> est constante :<br>$u(n+1)-u(n)=r$</p><p>$u(n)=u(0)+n\times r$</p><p>Les points sont alignés sur une <b>droite</b>.</p></div>
<div class="fragment fade-up" style="--c:#ff7f8f"><b class="t">Suite géométrique</b><p>La <b>variation relative</b> est constante :<br>$\dfrac{u(n+1)-u(n)}{u(n)}=q-1$</p><p>$u(n)=u(0)\times q^{\,n}$</p><p>Les points sont sur une <b>exponentielle</b>.</p></div>
</div>
<p class="petit fragment fade-up">Dans les deux cas, le nombre constant $r$ ou $q$ s’appelle la <span class="imp">raison</span> de la suite.</p>

---

<p>« Un accroissement d’une population<br>de 2 % par an peut sembler bien faible, il correspond pourtant à un <b>doublement en 35 ans</b>, donc à un <b>quadruplement en 70 ans</b>, à une <b>multiplication par 7 en moins d’un siècle</b>. »</p>
<p class="de" style="font-size:0.9em;">Albert Jacquard, <i>Voici le temps du monde fini</i></p>

---

{{< qcm
    q=`Les trois affirmations d’Albert Jacquard sont-elles exactes ?`
    a1=`oui, toutes les trois`
    a2=`non : en 35 ans,<br>on gagne 70 %`
    a3=`non : il faut 105 ans<br>pour quadrupler`
    a4=`cela dépend de l’effectif initial`
    verif="1" >}}

---

<h3>Partons de 100 individus</h3>
<div class="sw" data-w="jacquard" data-prevent-swipe></div>

{{%note%}}
Question 1 de l’activité. Faire lire 35, 70 puis 99 ans. Changer ensuite l’effectif initial : la courbe est étirée verticalement, mais la largeur des marches ne bouge pas.
{{%/note%}}

---

<h3>La vérification par le calcul</h3>
<div class="calcul">
<div class="fragment fade-up">Augmenter de 2 %, c’est multiplier par 1,02. Après $n$ années : $u(n)=u(0)\times1{,}02^{\,n}$</div>
<div class="fragment fade-up">$1{,}02^{35}\approx2{,}00$ : la population a <span class="imp">doublé</span></div>
<div class="fragment fade-up">$1{,}02^{70}=\left(1{,}02^{35}\right)^2\approx2^2=4$ : elle a <span class="imp">quadruplé</span></div>
<div class="fragment fade-up">$1{,}02^{98}\approx6{,}96$ et $1{,}02^{99}\approx7{,}10$ : multipliée par 7 <span class="imp">en 99 ans</span></div>
</div>
<p class="petit fragment fade-up">Albert Jacquard a raison… de justesse pour le « moins d’un siècle ».</p>

---

{{< qcm
    q=`Le temps de doublement dépend-il de l’effectif initial ?`
    a1=`oui : une foule double plus vite`
    a2=`oui : une foule double moins vite`
    a3=`non : seul le taux compte`
    bonne="3"
    expl=`On cherche $n$ tel que <span class="sec">$u(0)\times q^{\,n}=2\,u(0)$.</span><br>L’effectif initial <b>se simplifie</b> : <span class="sec">$q^{\,n}=2$.</span>` >}}

---

<div class="enonce"><b>Question 2.</b> En admettant un accroissement de la population de 2 % par an, combien serions-nous en 2050 ?</div>
<div class="sw" data-w="an2050" data-prevent-swipe></div>

{{%note%}}
Calcul de référence : 8,09 milliards en 2023, puis 27 années à 2 % : 8,09 × 1,02^27 ≈ 13,8 milliards (13,7 en partant de 8 milliards tout ronds). L’ONU en prévoit 9,7 : le taux réel n’est plus que de 0,9 % et il continue de baisser.
{{%/note%}}

---

<h3>Le même calcul en Python</h3>
{{< runpython lang="python" mode="toggle" width="900" height="400" theme="dark">}}
r = 2/100        # taux de croissance annuel
pop = 100        # effectif initial : le changer ne change rien au doublement
n = 0
while pop < 2*100:
    pop = pop*(1 + r)
    n = n + 1
print(f"Doublement en {n} ans : {pop:.1f} individus")

pop = 8          # milliards, en 2023
for annee in range(2023, 2050):
    pop = pop*(1 + r)
print(f"En 2050 : {pop:.2f} milliards d'habitants")
{{< /runpython >}}
<p class="petit">Pourquoi le programme annonce-t-il 36 ans, et non 35 ?</p>
<p class="petit fragment fade-up">Parce que $1{,}02^{35}=1{,}9999$ : il manque <span class="imp">un cheveu</span>.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>Le pronostic<br>de Malthus</h2>
<p>Activité 2 : modéliser une croissance</p>
</div>
<i data-part="erato" hidden></i>

---

<h3>Un pasteur inquiet</h3>
<ul class="liste" style="font-size:.74em">
<li class="fragment fade-up">1798 : Thomas Malthus publie son <i>Essai sur le principe de population</i>.</li>
<li class="fragment fade-up">Si rien ne la freine, écrit-il, toute population croît selon une <span class="imp">progression géométrique</span>.</li>
<li class="fragment fade-up">Les moyens de subsistance, eux, ne peuvent suivre qu’une <span class="imp">progression arithmétique</span>.</li>
<li class="fragment fade-up">Il en conclut qu’une misère générale est inévitable, à moins de restreindre les naissances.</li>
</ul>

---

<div class="texte"><p>« Comptons pour <b>11 millions</b> la population de la Grande-Bretagne et supposons que le produit actuel de son sol suffit pour la maintenir. Au bout de <b>vingt-cinq ans</b>, la population sera de 22 millions ; et la nourriture ayant également doublé, elle suffira encore à l’entretenir. Après une seconde période de vingt-cinq ans, la population sera portée à <b>44 millions</b>, mais les moyens de subsistance ne pourront plus nourrir que <b>33 millions</b> d’habitants. Dans la période suivante, la population – arrivée à 88 millions – ne trouvera des moyens de subsistance que pour la moitié de ce nombre […].</p><p>La race humaine croîtra selon la progression 1, 2, 4, 8, 16, 32, 64, 128, 256… tandis que les moyens de subsistance croîtront selon la progression 1, 2, 3, 4, 5, 6, 7, 8, 9 […]. »</p><span class="de">Thomas Malthus, <i>Essai sur le principe de population</i>, 1798</span></div>

---

{{< qcm
    q=`Quels modèles Malthus utilise-t-il ?`
    a1=`population exponentielle, subsistances linéaires`
    a2=`population linéaire, subsistances exponentielles`
    a3=`deux exponentielles de taux différents`
    a4=`deux droites de pentes différentes`
    bonne="1"
    expl=`Population : <b>× 2</b> tous les 25 ans, suite géométrique. Subsistances : <b>+ 11 millions</b> tous les 25 ans, suite arithmétique.` >}}

---

{{< qcm
    q=`Selon Malthus, combien d’habitants en Grande-Bretagne en 1923 ?`
    a1=`66 millions`
    a2=`110 millions`
    a3=`176 millions`
    a4=`352 millions`
    verif="1" >}}

---

<h3>Vingt-cinq ans par vingt-cinq ans</h3>
<div class="sw" data-w="malthus" data-prevent-swipe></div>

{{%note%}}
Questions 1, 2 et 4 de l’activité. Avant chaque clic, faire annoncer les deux prochaines valeurs, puis le nombre de silhouettes rouges.
{{%/note%}}

---

<h3>De 1798 à 1923</h3>
<table class="valeurs">
<tr><th>année</th><th>1798</th><th>1823</th><th>1848</th><th>1873</th><th>1898</th><th>1923</th></tr>
<tr><th>population (millions)</th><td class="r">11</td><td class="r">22</td><td class="r">44</td><td class="r">88</td><td class="r">176</td><td class="r">352</td></tr>
<tr class="fragment"><th>nourris (millions)</th><td class="v">11</td><td class="v">22</td><td class="v">33</td><td class="v">44</td><td class="v">55</td><td class="v">66</td></tr>
<tr class="fragment"><th>part nourrie</th><td class="o">100 %</td><td class="o">100 %</td><td class="o">75 %</td><td class="o">50 %</td><td class="o">31 %</td><td class="o">19 %</td></tr>
</table>
<div class="calcul">
<div class="fragment fade-up">De 1798 à 1923, il y a $125\div25=5$ périodes.</div>
<div class="fragment fade-up">Population : $11\times2^5=352$ millions<br>Subsistances : $11+5\times11=66$ millions</div>
</div>

---

<h3>Le tableau en Python</h3>
{{< runpython lang="python" mode="toggle" width="900" height="400" theme="dark">}}
population = 11     # millions
nourris = 11        # millions
annee = 1798

while annee <= 1923:
    part = nourris/population*100
    print(f"{annee} : {population} M d'habitants, {nourris} M nourris ({part:.0f} %)")
    population = population*2      # suite géométrique
    nourris = nourris + 11         # suite arithmétique
    annee = annee + 25
{{< /runpython >}}

---

<h3>Construire un modèle</h3>
<div class="pas">
<div class="fragment fade-up" style="--c:#5cc8ff"><span class="n">1</span><b class="t">Choisir</b><p>Quel type de modèle ? Variation absolue presque constante : <b>linéaire</b>. Variation relative presque constante : <b>exponentiel</b>.</p></div>
<div class="fragment fade-up" style="--c:#ffd166"><span class="n">2</span><b class="t">Régler</b><p>Quelles valeurs pour ses paramètres ? Ici, 11 millions au départ et un doublement en 25 ans.</p></div>
<div class="fragment fade-up" style="--c:#ff6fb5"><span class="n">3</span><b class="t">Confronter</b><p>Que disent les observations ? Elles peuvent réduire le domaine de validité du modèle, ou le condamner.</p></div>
</div>
<p class="petit fragment fade-up">Malthus s’est arrêté à l’étape 2. À nous de faire <span class="imp">la troisième</span>.</p>

---

<h3>Les recensements répondent</h3>
<div class="sw" data-w="anglais" data-prevent-swipe></div>

{{%note%}}
Recensements de la Grande-Bretagne (Angleterre, pays de Galles et Écosse), de 10,5 millions en 1801 à 42,8 millions en 1921. Entre 1801 et 1851, la population a presque doublé en 50 ans : la croissance est bien proche d’une exponentielle, mais deux fois plus lente que ne le supposait Malthus. Agrandir le bas du graphique pour le voir. L’émigration a aussi joué.
{{%/note%}}

---

{{< qcm
    q=`En 1960, environ 66 % de l’humanité souffrait de malnutrition. Et en 2000, avec deux fois plus d’habitants ?`
    a1=`environ 13 %`
    a2=`environ 33 %`
    a3=`environ 66 %`
    a4=`environ 85 %`
    verif="1" >}}

---

<h3>Une prédiction démentie</h3>
<div class="sw" data-w="faim" data-prevent-swipe></div>

{{%note%}}
1960 : 3 milliards d’habitants, 2 milliards mal nourris. 2000 : 6 milliards d’habitants, 800 millions. 2024 : 673 millions de personnes sous-alimentées selon la FAO (SOFI 2025). Les définitions et les méthodes ont changé entre ces dates : retenir la tendance plutôt que les décimales.
{{%/note%}}

---

<h3>Qu’est-ce que Malthus n’avait pas vu ?</h3>
<div class="pas">
<div class="fragment fade-up" style="--c:#6fe3a0"><span class="n">× 3,4</span><b class="t">la récolte de céréales</b><p>Depuis 1961, elle a augmenté plus vite que la population, multipliée par 2,6.</p></div>
<div class="fragment fade-up" style="--c:#ffd166"><span class="n">+ 14 %</span><b class="t">les surfaces cultivées</b><p>Presque tout vient des <b>rendements</b> : engrais, irrigation, sélection des plantes, machines.</p></div>
<div class="fragment fade-up" style="--c:#ff6fb5"><span class="n">÷ 2</span><b class="t">les enfants par femme</b><p>Les familles se sont mises à avoir moins d’enfants <b>sans y être forcées par la faim</b>.</p></div>
</div>

{{%note%}}
Ordres de grandeur d’après la FAO, de 1961 à 2020 environ, pour les céréales (production et surfaces récoltées). Fécondité mondiale : 5 enfants par femme en 1965, 2,25 en 2024 (ONU).
{{%/note%}}

---

<h3>Rassurés ?</h3>
<p style="font-size:.8em">Est-ce que cela nous assure pour autant que les ressources resteront suffisantes ?</p>
<ul class="liste" style="font-size:.74em">
<li class="fragment fade-up">Le réchauffement climatique menace les rendements.</li>
<li class="fragment fade-up">Les engrais dépendent du gaz et des mines de phosphate.</li>
<li class="fragment fade-up">Les cultures perdent leur diversité génétique, les sols et les nappes s’épuisent.</li>
</ul>
<div class="encadre or fragment fade-up" style="font-size:.7em">Ce qui pèse sur la planète :<br><b>combien nous sommes × ce que chacun consomme</b></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>Le Japon<br>à l’épreuve</h2>
<p>Activité 3 : au-delà du modèle de Malthus</p>
</div>
<i data-part="proj" hidden></i>

---

<div class="enonce"><b>Question 1.</b> Représenter le nuage de points de la population du Japon, de 1900 à 2010.</div>
<div class="sw" data-w="japon" data-prevent-swipe></div>

---

<div class="ouverte">
<div class="qcm-tag"><span class="qcm-hand">💬</span> Question ouverte</div>
<div class="qcm-q">Comment expliquer la baisse entre 1940 et 1945 ?</div>
<svg class="creux" viewBox="0 0 860 326" font-size="21" role="img" aria-label="Population du Japon en millions d’habitants : 73,1 en 1940, 72,4 en 1945, 83,6 en 1950"><text x="90" y="22" font-size="19" fill="#aab2d8">millions d’habitants</text><line x1="90" x2="830" y1="284.0" y2="284.0" stroke="#fff" stroke-opacity=".14"/><text x="78" y="291.0" text-anchor="end" fill="#aab2d8">60</text><line x1="90" x2="830" y1="203.0" y2="203.0" stroke="#fff" stroke-opacity=".14"/><text x="78" y="210.0" text-anchor="end" fill="#aab2d8">70</text><line x1="90" x2="830" y1="122.0" y2="122.0" stroke="#fff" stroke-opacity=".14"/><text x="78" y="129.0" text-anchor="end" fill="#aab2d8">80</text><line x1="90" x2="830" y1="41.0" y2="41.0" stroke="#fff" stroke-opacity=".14"/><text x="78" y="48.0" text-anchor="end" fill="#aab2d8">90</text><text x="90" y="314" text-anchor="middle" fill="#aab2d8">1930</text><text x="232" y="314" text-anchor="middle" fill="#aab2d8">1935</text><text x="374" y="314" text-anchor="middle" fill="#aab2d8">1940</text><text x="516" y="314" text-anchor="middle" fill="#aab2d8">1945</text><text x="658" y="314" text-anchor="middle" fill="#aab2d8">1950</text><text x="800" y="314" text-anchor="middle" fill="#aab2d8">1955</text><rect x="374" y="41" width="142" height="243" fill="#ff7f8f" fill-opacity=".16"/><text x="445" y="122" text-anchor="middle" font-size="64" font-weight="800" fill="#ff7f8f">?</text><polyline points="90,247.6 232,208.7 374,177.9 516,183.6 658,92.8 800,58.0" fill="none" stroke="#ff8ac4" stroke-width="4" stroke-linejoin="round"/><circle cx="90" cy="247.6" r="8" fill="#ff8ac4"/><text x="90" y="231.6" text-anchor="middle" font-weight="700" fill="#fff">64,5</text><circle cx="232" cy="208.7" r="8" fill="#ff8ac4"/><text x="232" y="192.7" text-anchor="middle" font-weight="700" fill="#fff">69,3</text><circle cx="374" cy="177.9" r="8" fill="#ff8ac4"/><text x="374" y="211.9" text-anchor="middle" font-weight="700" fill="#ffd166">73,1</text><circle cx="516" cy="183.6" r="8" fill="#ff8ac4"/><text x="516" y="217.6" text-anchor="middle" font-weight="700" fill="#ffd166">72,4</text><circle cx="658" cy="92.8" r="8" fill="#ff8ac4"/><text x="658" y="76.8" text-anchor="middle" font-weight="700" fill="#fff">83,6</text><circle cx="800" cy="58.0" r="8" fill="#ff8ac4"/><text x="800" y="42.0" text-anchor="middle" font-weight="700" fill="#fff">87,9</text></svg>
<div class="pas">
<div class="fragment fade-up" style="--c:#ff7f8f"><b class="t">La guerre</b><p>Environ 3 millions de morts.</p></div>
<div class="fragment fade-up" style="--c:#ffd166"><b class="t">Moins de naissances</b><p>Les couples sont séparés.</p></div>
<div class="fragment fade-up" style="--c:#6fe3a0"><b class="t">Puis le rebond</b><p>Les soldats rentrent :<br>c’est le <b>baby-boom</b>.</p></div>
</div>
</div>

{{%note%}}
Relances possibles : que se passe-t-il dans le monde à ces dates ? Une population ne baisse-t-elle que parce qu’on meurt davantage ? Et pourquoi un tel bond juste après ? Entre 1945 et 1950 : + 11 millions en cinq ans, avec le retour des soldats et des colons, puis le baby-boom.
{{%/note%}}

---

<div class="enonce"><b>Question 3.</b> De 1950 à 1980, on choisit une suite géométrique telle que $v_0=83{,}6$ et $v_{30}=116{,}8$. Quelle est sa raison ?</div>
<div class="sw" data-w="ajuste" data-prevent-swipe></div>

---

<h3>La raison, puis 1973</h3>
<div class="calcul">
<div class="fragment fade-up">Suite géométrique : $v_{30}=v_0\times q^{30}$</div>
<div class="fragment fade-up">donc $q^{30}=\dfrac{116{,}8}{83{,}6}\approx1{,}397$</div>
<div class="fragment fade-up">et $q=\left(\dfrac{116{,}8}{83{,}6}\right)^{\frac1{30}}\approx$ <span class="imp">1,0112</span>, soit + 1,12 % par an</div>
<div class="fragment fade-up">En 1973, $n=23$ : $v_{23}=83{,}6\times1{,}0112^{23}\approx$ <span class="imp">108 millions</span></div>
</div>
<p class="petit fragment fade-up">Pour « défaire » une puissance 30, on prend la puissance $\frac1{30}$, comme la racine carrée défait le carré.</p>

---

{{< qcm
    q=`Ce modèle convient-il encore entre 1980 et 2010 ?`
    a1=`oui, il suffit de prolonger`
    a2=`oui, avec une autre raison`
    a3=`non, il s’envole : 163 millions en 2010`
    a4=`non, il prévoit une baisse trop rapide`
    bonne="3"
    expl=`En 2010, les Japonais sont <b>128,6 millions</b>. Un modèle réglé sur une période n’est fiable que <b>sur cette période</b>.` >}}

---

<h3>Le Japon en Python</h3>
{{< runpython lang="python" mode="toggle" width="900" height="400" theme="dark">}}
q = (116.8/83.6)**(1/30)
print(f"raison de la suite : {q:.4f}")

reel = {1950: 83.6, 1960: 92.5, 1970: 104.7, 1980: 116.8,
        1990: 123.5, 2000: 126.9, 2010: 128.6}

for annee in reel:
    modele = 83.6*q**(annee - 1950)
    ecart = modele - reel[annee]
    print(f"{annee} : modèle {modele:.1f} M, réalité {reel[annee]} M, écart {ecart:+.1f} M")
{{< /runpython >}}

---

<div class="texte"><p>« Il paraît incontestable que la population croîtrait selon une progression géométrique, s’il ne se présentait aucun obstacle à son développement. […] Quand une population, dans son développement, est parvenue au niveau de ses moyens de subsistance, elle doit <b>s’arrêter à cette limite par la prévoyance des hommes</b> ; ou si elle a le malheur de la franchir, elle s’y trouve <b>forcément ramenée par un excès de mortalité</b>.</p><p>Les obstacles à la population peuvent donc être rangés sous deux chefs. Les uns agissent en prévenant l’accroissement de la population, et les autres en la détruisant à mesure qu’elle se forme. La somme des premiers compose ce que l’on peut appeler l’<b>obstacle privatif</b> ; celle des seconds l’<b>obstacle destructif</b>… »</p><span class="de">Adolphe Quételet, mathématicien belge du XIX<sup>e</sup> siècle</span></div>

---

<h3>Privatif ou destructif ?</h3>
<div class="sw" data-w="obstacles" data-prevent-swipe></div>

---

<h3>Un frein dans l’équation</h3>
<div class="calcul">
<div class="fragment fade-up">Malthus : le taux de croissance est constant.<br>$\dfrac{u(n+1)-u(n)}{u(n)}=r$</div>
<div class="fragment fade-up">Verhulst : au-delà d’une population $b$, un freinage apparaît, d’autant plus fort qu’on la dépasse.<br>$\dfrac{u(n+1)-u(n)}{u(n)}=r-a\times\big(u(n)-b\big)$</div>
</div>
<p class="petit fragment fade-up">C’est une <span class="imp">suite logistique</span> : plus on est nombreux, moins on grandit vite.</p>

---

{{< qcm
    q=`On part de 100 personnes, avec r = 2 %, a = 0,0001 et b = 300. Vers quel effectif la population évolue-t-elle ?`
    a1=`300`
    a2=`400`
    a3=`500`
    a4=`elle croît indéfiniment`
    verif="1" >}}

---

<h3>La courbe et son frein</h3>
<div class="sw" data-w="verhulst" data-prevent-swipe></div>

{{%note%}}
À droite, le taux de croissance diminue quand la population augmente : le point glisse le long de la droite et s’arrête là où elle coupe l’axe. Partir ensuite de u(0) = 800 : le taux est négatif, la population redescend vers la même limite.
{{%/note%}}

---

<h3>La limite, sans ordinateur</h3>
<div class="calcul">
<div class="fragment fade-up">La population ne change plus quand son taux de croissance est <span class="imp">nul</span> :</div>
<div class="fragment fade-up">$r-a\,(u-b)=0\quad$ donc $\quad u=b+\dfrac{r}{a}$</div>
<div class="fragment fade-up">$u=300+\dfrac{0{,}02}{0{,}0001}=300+200=$ <span class="imp">500 personnes</span></div>
<div class="fragment fade-up">En notant $K$ cette limite, la même suite s’écrit $\dfrac{u(n+1)-u(n)}{u(n)}=r'\left(\dfrac{K-u(n)}{K}\right)$</div>
</div>
<p class="petit fragment fade-up">$K$ est la <span class="imp">capacité d’accueil</span> du milieu.<br>Le taux est proportionnel à la place qui reste.</p>

{{%note%}}
Identification : r − a(u − b) = (r + ab) − au = a(K − u) avec K = b + r/a. En posant r' = aK = r + ab, on obtient r'(K − u)/K. Ici r' = 0,05.
{{%/note%}}

---

<h3>La suite logistique en Python</h3>
{{< runpython lang="python" mode="toggle" width="900" height="400" theme="dark" >}}
pop = 100
r = 2/100
a = 0.0001
b = 300

for n in range(201):
    if n % 20 == 0:
        print(f"n = {n} : {pop:.0f} personnes")
    pop = pop + pop*(r - a*(pop - b))
{{< /runpython >}}

---

<div class="enonce"><b>Question 5.</b> D’après Quételet, comment finit par évoluer une population ? Le Japon lui donne-t-il raison ?</div>
<div class="sw" data-w="japon2" data-prevent-swipe></div>

{{%note%}}
La population du Japon a bien cessé de croître, et par un obstacle privatif : on y a moins d’enfants. Mais ni la nourriture ni la place n’y sont pour quelque chose, et la courbe ne se stabilise pas : elle redescend depuis 2010 environ, ce que le modèle logistique ne prévoit pas.
{{%/note%}}

---

<h3>Quételet avait-il raison ?</h3>
<div class="duel">
<div class="fragment fade-up" style="--c:#6fe3a0"><b class="t">Oui</b><p>La croissance du Japon s’est arrêtée, par un obstacle <b>privatif</b> : la baisse des naissances.</p></div>
<div class="fragment fade-up" style="--c:#ff7f8f"><b class="t">Mais</b><p>La nourriture n’y est pour rien, et la population ne se stabilise pas : <b>elle diminue</b>.</p></div>
</div>
<p class="petit fragment fade-up">Il manque donc quelque chose à tous ces modèles :<br><span class="imp">pourquoi fait-on moins d’enfants ?</span></p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">04</span><h2 style="font-size:1.45em">La fin<br>de l’exponentielle</h2>
<p>Pourquoi la croissance ralentit partout</p>
</div>
<i data-part="reperage" hidden></i>

---

{{< qcm
    q=`Quand le taux de croissance de la population mondiale a-t-il été le plus élevé ?`
    a1=`vers 1800`
    a2=`vers 1920`
    a3=`vers 1963`
    a4=`aujourd’hui`
    verif="1" >}}

---

<h3>Trois siècles d’humanité</h3>
<div class="sw" data-w="taux" data-prevent-swipe></div>

{{%note%}}
Le creux de 1959-1961 correspond à la grande famine chinoise du « Grand Bond en avant ». Entre 1700 et 1963, le taux lui-même augmente : la croissance est alors plus rapide qu’une exponentielle.
Sources : HYDE et Gapminder réunis par Our World in Data avant 1950, ONU (World Population Prospects 2024) ensuite.
{{%/note%}}

---

<h3>Naître et mourir</h3>
<div class="sw" data-w="transition" data-prevent-swipe></div>

{{%note%}}
Faire d’abord décrire le schéma, puis chercher à quelle phase se trouve chaque pays. Le Niger est encore en phase 2, l’Inde en phase 3, la France et le Japon sont au-delà de la phase 4 : la natalité du Japon est passée sous la mortalité, ce que le schéma classique n’avait pas prévu.
{{%/note%}}

---

{{< qcm
    q=`Aujourd’hui, combien d’enfants une femme a-t-elle en moyenne dans le monde ?`
    a1=`5,2`
    a2=`4,1`
    a3=`3,2`
    a4=`2,2`
    bonne="4"
    expl=`Elle en avait <b>5</b> dans les années 1960. En Inde, on est déjà passé sous <b>2 enfants</b> par femme.` >}}

---

<h3>D’une génération à la suivante</h3>
<div class="sw" data-w="fecondite" data-prevent-swipe></div>

{{%note%}}
Pourquoi 2,1 et non 2 ? Il naît environ 105 garçons pour 100 filles, et toutes les filles n’atteignent pas l’âge d’avoir des enfants. Là où la mortalité des enfants est forte, comme au Niger, le seuil est plus élevé : l’animation surestime alors un peu la croissance.
{{%/note%}}

---

<h3>Pourquoi moins d’enfants ?</h3>
<div class="pas">
<div class="fragment fade-up" style="--c:#38f0c4"><b class="t">Ils survivent</b><p>Vers 1800, 43 % des enfants mouraient avant 5 ans. Aujourd’hui, moins de 4 %.</p></div>
<div class="fragment fade-up" style="--c:#5cc8ff"><b class="t">Les filles étudient</b><p>Plus d’années d’école, un métier, un premier enfant plus tard.</p></div>
<div class="fragment fade-up" style="--c:#ffd166"><b class="t">On peut choisir</b><p>La contraception permet d’avoir le nombre d’enfants que l’on souhaite.</p></div>
</div>
<p class="petit fragment fade-up">Aucun rapport avec une pénurie de nourriture :<br>c’est l’<span class="imp">obstacle privatif</span>, mais choisi et non subi.</p>

---

{{< qcm
    q=`Si, dès demain, chaque femme n’avait plus que 2,1 enfants, la population mondiale…`
    a1=`cesserait aussitôt d’augmenter`
    a2=`augmenterait encore pendant des décennies`
    a3=`diminuerait aussitôt`
    bonne="2"
    expl=`Les enfants déjà nés auront à leur tour des enfants, et ils sont bien plus nombreux que leurs grands-parents : c’est l’<b>inertie démographique</b>.` >}}

---

<h3>La pyramide des âges</h3>
<div class="sw" data-w="pyramide" data-prevent-swipe></div>

{{%note%}}
Une base large annonce une forte croissance : ces enfants seront des parents. Suivre le « ventre » de la Chine né dans les années 1960, le baby-boom français qui atteint 65 ans vers 2010, et le Japon dont la pyramide se retourne.
{{%/note%}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">05</span><h2>Et demain ?</h2>
<p>Ce que l’on sait déjà, ce que l’on ignore</p>
</div>
<i data-part="horizon" hidden></i>

---

{{< qcm
    q=`Selon l’ONU, combien serons-nous en 2100 ?`
    a1=`environ 5 milliards`
    a2=`environ 10 milliards`
    a3=`environ 16 milliards`
    a4=`environ 25 milliards`
    verif="1" >}}

---

<h3>Un demi-enfant de plus ou de moins</h3>
<div class="sw" data-w="avenir" data-prevent-swipe></div>

{{%note%}}
Scénario médian : maximum de 10,3 milliards vers 2084, puis lente décrue. Les scénarios « haut » et « bas » supposent un demi-enfant de plus ou de moins par femme partout et tout de suite : ils montrent la sensibilité du modèle, bien au-delà de la fourchette jugée probable.
{{%/note%}}

---

{{< qcm
    q=`En 2100, sur 10 humains, combien vivront en Afrique ?`
    a1=`1`
    a2=`2`
    a3=`4`
    a4=`6`
    verif="1" >}}

---

<h3>Où vivrons-nous ?</h3>
<div class="sw" data-w="continents" data-prevent-swipe></div>

---

{{< qcm
    q=`De tous les humains qui ont existé, quelle part est vivante aujourd’hui ?`
    a1=`environ 1 %`
    a2=`environ 7 %`
    a3=`environ 25 %`
    a4=`plus de la moitié`
    verif="1" >}}

---

<h3>Le sablier de l’humanité</h3>
<div class="sw" data-w="sablier" data-prevent-swipe></div>

{{%note%}}
Estimation du Population Reference Bureau (117 milliards de naissances depuis l’origine de l’espèce), reprise par Our World in Data. Elle repose sur des hypothèses très incertaines pour la préhistoire. Environ la moitié des humains du passé sont morts enfants.
{{%/note%}}

{{% /section %}}

---

<h3>Vrai ou faux ?</h3>
<div class="sw" data-w="vraifaux-demo" data-prevent-swipe></div>
<i data-part="intro" hidden></i>

---

<h3>À retenir</h3>
<div class="recap">
<div style="--c:#5cc8ff"><b>Linéaire</b><span>variation absolue constante</span><p>Suite arithmétique :<br>$u(n)=u(0)+n\,r$<br>Les points sont alignés.</p></div>
<div style="--c:#ff7f8f"><b>Exponentiel</b><span>variation relative constante</span><p>Suite géométrique :<br>$u(n)=u(0)\,q^{\,n}$<br>Modèle de Malthus.</p></div>
<div style="--c:#ffd166"><b>Logistique</b><span>le taux diminue avec l’effectif</span><p>La population tend vers $K$.<br>Modèle de Verhulst.</p></div>
<div style="--c:#ff6fb5"><b>Un domaine de validité</b><span>choisir, régler, confronter</span><p>Un bon modèle sur 30 ans peut être très mauvais dix ans plus tard.</p></div>
<div style="--c:#38f0c4"><b>La transition</b><span>la mort recule, puis les naissances</span><p>Entre les deux, la population explose. Ensuite, elle se stabilise ou diminue.</p></div>
<div style="--c:#b69cff"><b>10,3 milliards</b><span>maximum prévu vers 2084</span><p>Le taux de croissance mondial baisse depuis 1963.</p></div>
</div>
<i data-part="intro" hidden></i>

---

<p><a class="lien" href="https://coursphychi.github.io/tes/vivant/demographie/">↩ Retour au site</a></p>
<i data-part="intro" hidden></i>

<script src="/js/soleil/core.js?v=20261224a"></script>
<script src="/js/tes/demographie-data.js?v=20261223e"></script>
<script src="/js/tes/demographie.js?v=20261223e"></script>
