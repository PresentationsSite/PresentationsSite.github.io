+++
title = "Croissances exponentielles"
outputs = ["Reveal"]
[reveal_hugo]
theme = "black"
custom_css = "css/exponentielle.css"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Croissances exponentielles » (terminale enseignement scientifique, thème « Une histoire du vivant », modèles démographiques).
  Style : static/css/exponentielle.css (qui complète terre.css) · Animations et quiz : static/js/tes/exponentielle.js · socle : static/js/soleil/core.js
  Chaque animation se place avec :  <div class="sw" data-w="nom" data-prevent-swipe></div>
  Plan : 01 l'échiquier (doubler) · 02 additionner ou multiplier (offres, épidémie, suites) · 03 taux constant et temps de doublement
         04 quand l'intuition se trompe (bactéries, vampires, arbre généalogique) · 05 un monde fini (réserves, pétrole, vers le modèle logistique).
-->

<div class="hero hero-terre">
<div class="sw hero-globe hero-son" data-w="hero-expo"></div>
<h1 class="deux">Croissances<br>exponentielles</h1>
<p class="sub">Que se passe-t-il quand on double, encore et encore ?</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties &nbsp;·&nbsp; 1 à 4 : voter</p>
</div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="num-aristote" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffc766"/><feComposite in2="ring" operator="in"/></filter><filter id="num-horizon" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter><filter id="num-erato" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter><filter id="num-reperage" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter><filter id="num-proj" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter></svg>
<i data-part="intro" hidden></i>

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>La récompense<br>de l’inventeur</h2>
<p>Une légende, un échiquier et des pièces de 1 centime</p>
</div>
<i data-part="aristote" hidden></i>

---

<h3>La légende du jeu d’échecs</h3>
<ul class="liste" style="font-size:.74em">
<li class="fragment fade-up">Un roi, ravi du jeu qu’on vient de lui inventer : « Choisis ta récompense ! »</li>
<li class="fragment fade-up">« <span class="imp">1 grain</span> de riz sur la première case, <span class="imp">2</span> sur la deuxième, <span class="imp">4</span> sur la troisième, et ainsi de suite en doublant à chaque case. »</li>
<li class="fragment fade-up">Le roi trouve cela bien modeste, et accepte.</li>
<li class="fragment fade-up">Au moment de payer, <span class="imp">tout le riz du royaume n’y suffit pas</span>.</li>
</ul>
<div class="encadre or fragment fade-up" style="font-size:.7em">Remplaçons chaque grain de riz par une pièce de <b>1 centime</b>.</div>

---

{{< qcm
    q=`1 centime sur la première case, puis on double à chaque case. À partir de quelle case l’inventeur est-il <b>millionnaire</b> ?`
    a1=`la case 27`
    a2=`la case 40`
    a3=`la case 52`
    a4=`la case 64, la dernière`
    bonne="1"
    expl=`Un million d’euros, c’est 100 millions de pièces. En 10 doublements on multiplie par 1 024, soit environ 1 000. Il en faut donc un peu moins de 27 : dès la case 27, le total atteint 1,34 million d’euros.` >}}

---

<h3>L’échiquier</h3>
<div class="sw" data-w="echiquier" data-prevent-swipe></div>

{{%note%}}
Faire annoncer par la classe, avant chaque jalon, la case où il sera atteint. Les jalons restent masqués (« ? ») tant qu’ils ne sont pas franchis. Un clic sur une case y mène directement.
Ordres de grandeur utilisés : environ 40 milliards de pièces de 1 ct en circulation (BCE), PIB mondial d’environ 100 000 milliards d’euros par an.
{{%/note%}}

---

{{< qcm
    q=`On empile toutes les pièces de la <b>dernière case</b> (1,67 mm par pièce). Jusqu’où monte la tour ?`
    a1=`plus haut que l’Everest`
    a2=`jusqu’à la Lune`
    a3=`jusqu’au Soleil`
    a4=`à plus d’une année-lumière`
    bonne="4"
    expl=`$2^{63}\times1{,}67$ mm $\approx1{,}5\times10^{16}$ m, soit environ <b>1,6 année-lumière</b>. La Lune est dépassée dès la case 39.` >}}

---

<h3>La tour de pièces</h3>
<div class="sw" data-w="tour" data-prevent-swipe></div>

---

{{< qcm
    q=`On réunit toutes les pièces des cases 1 à 10. On a…`
    a1=`beaucoup moins que sur la case 11`
    a2=`juste une pièce de moins que sur la case 11`
    a3=`autant que sur la case 11`
    a4=`beaucoup plus que sur la case 11`
    bonne="2"
    expl=`$1+2+4+\dots+512=1\,023$, et la case 11 contient $2^{10}=1\,024$ pièces.` >}}

---

<h3>Une case contre toutes les autres</h3>
<div class="sw" data-w="somme" data-prevent-swipe></div>

---

<h3>Le programme du comptable</h3>
{{< runpython lang="python" mode="toggle" width="900" height="380" >}}
somme = 0.01
nb_pieces = 1
for i in range(2, 65):
    nb_pieces *= 2
    somme += nb_pieces*0.01
    print(f"À la case {i}, on possède {somme:_.2f} €")
{{< /runpython >}}
<p class="petit fragment fade-up">Quelle est la ligne qui rend la croissance <span class="imp">exponentielle</span> ?</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>Ajouter<br>ou multiplier ?</h2>
<p>Deux façons de grandir</p>
</div>
<i data-part="horizon" hidden></i>

---

{{< qcm
    q=`Un mois de travail (30 jours), deux contrats possibles. Lequel signez-vous ?`
    a1=`<b>A</b> : 1 000 € chaque jour`
    a2=`<b>B</b> : 1 centime le premier jour, puis le double chaque jour`
    verif="1" >}}

---

<h3>Deux contrats</h3>
<div class="sw" data-w="offres" data-prevent-swipe></div>

{{%note%}}
Refaire voter au jour 10 (A : 10 000 € ; B : 10,23 €), puis au jour 20 (A : 20 000 € ; B : 10 486 €). B passe devant le jour 22 et termine à 10,7 millions d’euros.
{{%/note%}}

---

<h3>Avancer en ajoutant,<br>avancer en multipliant</h3>
<div class="sw" data-w="course" data-prevent-swipe></div>

---

<h3>Sur des durées égales…</h3>
<div class="duel">
<div class="fragment fade-up" style="--c:#5cc8ff"><span class="op">+</span><b class="t">évolution linéaire</b><p>On <b>ajoute</b> toujours le même nombre.</p><p>La vitesse est constante.</p></div>
<div class="fragment fade-up" style="--c:#ff7f8f"><span class="op">×</span><b class="t">évolution exponentielle</b><p>On <b>multiplie</b> toujours par le même nombre.</p><p>La vitesse elle-même croît de façon exponentielle.</p></div>
</div>

---

<h3>Le même nombre a, ajouté ou multiplié</h3>
<div class="sw" data-w="suites" data-prevent-swipe></div>

---

<h3>Suite ou fonction ?</h3>
<div class="cartes">
<div class="fragment fade-up" style="max-width:400px;flex:1 1 380px"><b class="t"><span class="n">1</span>Suite géométrique</b>On compte des étapes : case 1, case 2, case 3… L’indice $n$ est un <span class="imp">entier</span>.<br>$u_{n+1}=q\times u_n$ &nbsp;donc&nbsp; $u_n=u_0\times q^n$<br>Le nombre $q$ est la <span class="imp">raison</span>. Exemple : $u_n=2^n$.</div>
<div class="fragment fade-up" style="max-width:400px;flex:1 1 380px"><b class="t"><span class="n">2</span>Fonction exponentielle</b>Le temps s’écoule sans à-coups : la variable $x$ est un <span class="imp">réel</span>.<br>$f(x)=2^x$ relie les points de la suite par une courbe continue.<br>On a par exemple $2^{1/2}=\sqrt2\approx1{,}41$ entre $2^0=1$ et $2^1=2$.</div>
</div>
<p class="petit fragment fade-up">Dans les deux cas, on parle de <span class="imp">croissance exponentielle</span>.</p>

---

<h3>Linéaire, exponentielle ou autre ?</h3>
<div class="sw" data-w="detective" data-prevent-swipe></div>

---

<h3>Le début d’une épidémie</h3>
<div class="encadre" style="font-size:.8em"><b>R₀</b>, nombre de reproduction de base :<br>nombre moyen de personnes qu’un malade contamine<span class="pt">quand personne n’est encore immunisé</span></div>
<p class="petit fragment fade-up">À chaque maillon de la chaîne de contamination,<br>le nombre de nouveaux cas est <span class="imp">multiplié</span> par R₀.</p>

---

{{< qcm
    q=`Un premier malade, $R_0=3$. Combien de <b>nouveaux cas</b> au 5<sup>e</sup> maillon de la chaîne ?`
    a1=`$15$`
    a2=`$125$`
    a3=`$243$`
    a4=`$729$`
    bonne="3"
    expl=`On multiplie 5 fois par 3 : $3^5=3\times3\times3\times3\times3=243$. (Répondre 15, c’est ajouter 3 à chaque fois.)` >}}

---

<h3>La chaîne de contamination</h3>
<div class="sw" data-w="epidemie" data-prevent-swipe></div>

{{%note%}}
Relancer plusieurs fois avec R₀ = 2, puis 3, puis 0,8. Les traits pointillés montrent la loi R₀ⁿ : les barres la suivent au début, puis décrochent quand les contacts tombent sur des personnes déjà immunisées.
{{%/note%}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>Un taux constant</h2>
<p>D’où vient la multiplication, et comment prévoir les doublements</p>
</div>
<i data-part="reperage" hidden></i>

---

<h3>Plus on est, plus on augmente</h3>
<div class="sw" data-w="proportion" data-prevent-swipe></div>

---

<h3>Le taux de croissance</h3>
<div class="formule" style="font-size:.9em">$$\frac{\Delta n}{n}=\text{constante}$$</div>
<ul class="liste" style="font-size:.7em">
<li class="fragment fade-up">$n$ : la population ; $\Delta n$ : son augmentation pendant une période (la lettre grecque $\Delta$, « delta », désigne une <span class="imp">différence</span>).</li>
<li class="fragment fade-up">Si $\dfrac{\Delta n}{n}=0{,}02$, alors la nouvelle population est $n+0{,}02\,n=1{,}02\times n$.</li>
<li class="fragment fade-up">Augmenter toujours du même <span class="imp">pourcentage</span>, c’est multiplier toujours par le même <span class="imp">nombre</span>.</li>
</ul>

---

{{< qcm
    q=`Une voyageuse dépose <b>1 €</b> à la banque, à 2,25 % d’intérêts par an, et s’endort pour <b>1 000 ans</b>. À son réveil, elle possède environ…`
    a1=`$23{,}50$ €`
    a2=`$2\,250$ €`
    a3=`4,6 millions d’euros`
    a4=`4,6 milliards d’euros`
    bonne="4"
    expl=`On multiplie 1 000 fois par 1,0225 : $1{,}0225^{1000}\approx4{,}6\times10^9$. Avec 2,25 centimes ajoutés chaque année, elle n’aurait que 23,50 €.` >}}

---

<h3>Mille ans de sommeil</h3>
<div class="sw" data-w="capsule" data-prevent-swipe></div>

---

{{< qcm
    q=`Un loyer augmente de <b>7 % par an</b>. Au bout de 10 ans, il a…`
    a1=`augmenté de 17 %`
    a2=`augmenté de 70 %`
    a3=`doublé`
    a4=`été multiplié par 7`
    bonne="3"
    expl=`$1{,}07^{10}\approx1{,}97$ : il a pratiquement <b>doublé</b>. Les 7 % de la dixième année portent sur un loyer déjà presque deux fois plus élevé qu’au départ.` >}}

---

<h3>Le temps de doublement</h3>
<div class="sw" data-w="doublement" data-prevent-swipe></div>

---

<h3>La règle des 70</h3>
<div class="formule" style="font-size:.95em">$$T_D\approx\frac{70}{p}$$</div>
<p class="petit">$T_D$ : temps de doublement (en années) ; $p$ : taux de croissance (en % par an)</p>
<div class="stats quatre">
<div class="fragment fade-up"><b>1 % par an</b><span>double en 70 ans</span></div>
<div class="fragment fade-up"><b>2 % par an</b><span>double en 35 ans</span></div>
<div class="fragment fade-up"><b>7 % par an</b><span>double en 10 ans</span></div>
<div class="fragment fade-up"><b>10 % par an</b><span>double en 7 ans</span></div>
</div>

---

<h3>Pourquoi 70 ?</h3>
<ul class="liste" style="font-size:.68em">
<li class="fragment fade-up">Sans les « intérêts sur les intérêts », il faudrait gagner 100 % : à 1 % par an, <span class="imp">100 ans</span>. Avec eux, on va plus vite : <span class="imp">70 ans</span>.</li>
<li class="fragment fade-up">On cherche $T_D$ tel que $\left(1+\dfrac{p}{100}\right)^{T_D}=2$.</li>
<li class="fragment fade-up">Le logarithme népérien $\ln$ transforme les puissances en produits : $T_D\times\ln\left(1+\dfrac{p}{100}\right)=\ln2$.</li>
<li class="fragment fade-up">Pour un petit $x$, $\ln(1+x)\approx x$. D’où $T_D\approx\dfrac{\ln2}{p/100}=\dfrac{100\times0{,}693}{p}\approx\dfrac{70}{p}$.</li>
</ul>

---

{{< qcm
    q=`Entre 1951 et 1988, la population mondiale a augmenté d’environ <b>1,9 % par an</b>. Pendant ces 37 ans, elle a…`
    a1=`augmenté de moitié`
    a2=`doublé`
    a3=`triplé`
    a4=`été multipliée par 19`
    bonne="2"
    expl=`$70\div1{,}9\approx37$ ans : c’est exactement un temps de doublement. Elle est passée de 2,5 à 5,1 milliards.` >}}

---

<h3>La population mondiale</h3>
<div class="sw" data-w="population" data-prevent-swipe></div>

---

{{< qcm
    q=`La population mondiale augmente d’environ <b>0,9 % par an</b> aujourd’hui. Est-ce exponentiel ?`
    a1=`oui, puisqu’elle augmente`
    a2=`oui, elle double en 78 ans`
    a3=`non, le taux diminue`
    a4=`non, elle est trop grande`
    bonne="3"
    expl=`Il faudrait un taux <b>constant</b>. Or il est passé d’environ 2 % à moins de 1 % : le doublement en 78 ans n’aurait lieu que si le taux cessait de baisser.` >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">04</span><h2>Quand l’intuition<br>se trompe</h2>
<p>Des bactéries, des vampires et vos ancêtres</p>
</div>
<i data-part="proj" hidden></i>

---

<h3>La boîte du professeur Bartlett</h3>
<ul class="liste" style="font-size:.76em">
<li class="fragment fade-up">Des bactéries se divisent en deux <span class="imp">chaque minute</span>.</li>
<li class="fragment fade-up">On en dépose une dans une boîte à <span class="imp">11 h 00</span>.</li>
<li class="fragment fade-up">À <span class="imp">midi</span>, la boîte est entièrement recouverte.</li>
</ul>

---

{{< qcm
    q=`La boîte est pleine au bout de 60 minutes. Quand était-elle <b>à moitié</b> pleine ?`
    a1=`au bout de 30 minutes`
    a2=`au bout de 45 minutes`
    a3=`au bout de 55 minutes`
    a4=`au bout de 59 minutes`
    bonne="4"
    expl=`Partons de la fin : si la population double quand une minute passe, <b>remonter le temps d’une minute la divise par 2</b>.` >}}

---

{{< qcm
    q=`Et au bout de <b>55 minutes</b>, quelle part de la boîte est encore libre ?`
    a1=`environ 8 %`
    a2=`environ 50 %`
    a3=`environ 83 %`
    a4=`environ 97 %`
    bonne="4"
    expl=`Il reste 5 doublements : la partie occupée vaut $\dfrac{1}{2^5}=\dfrac1{32}\approx3$ %. À cinq minutes de la fin, la boîte paraît presque vide.` >}}

---

<h3>La dernière heure</h3>
<div class="sw" data-w="bacteries" data-prevent-swipe></div>

---

{{< qcm
    q=`À midi, les bactéries découvrent une <b>deuxième boîte</b>, aussi grande que la première. Combien de temps gagnent-elles ?`
    a1=`1 minute`
    a2=`30 minutes`
    a3=`59 minutes`
    a4=`1 heure`
    bonne="1"
    expl=`À la 61<sup>e</sup> minute, la population a encore doublé : la deuxième boîte est pleine.` >}}

---

<h3>Une minute de plus</h3>
<div class="sw" data-w="boites" data-prevent-swipe></div>

---

<h3>Et si les vampires existaient ?</h3>
<ul class="liste" style="font-size:.76em">
<li class="fragment fade-up">1<sup>er</sup> janvier 1600 : <span class="imp">un vampire</span> apparaît parmi <span class="imp">500 millions</span> d’humains.</li>
<li class="fragment fade-up">À chaque repas, il mord un humain… qui devient vampire à son tour.</li>
<li class="fragment fade-up">Tous les vampires mangent au même rythme : <span class="imp">un repas par jour</span>.</li>
</ul>

---

{{< qcm
    q=`Au bout de combien de temps n’y a-t-il plus un seul humain ?`
    a1=`environ 1 mois`
    a2=`environ 1 an`
    a3=`environ 100 ans`
    a4=`environ 1 million d’années`
    bonne="1"
    expl=`Le nombre de vampires double à chaque repas, et $2^{29}\approx537$ millions : <b>29 jours</b> suffisent.` >}}

---

<h3>Le festin</h3>
<div class="sw" data-w="vampires" data-prevent-swipe></div>

{{%note%}}
Faire prévoir le résultat avant de changer de rythme : 29 repas dans tous les cas, donc 29 jours, 29 semaines ou 29 mois. Avec 2 % de natalité (le maximum atteint par l’humanité), il faut environ 11 ans entre deux repas pour que l’humanité soit encore là aujourd’hui.
{{%/note%}}

---

<h3>Une preuve par l’absurde</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Supposons</b>Il existe depuis 1600 un vampire qui mange <span class="imp">au moins une fois par an</span>.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Alors</b>Même avec 2 % de croissance par an, il ne reste plus un humain après <span class="imp">une trentaine d’années</span>.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Or</b>Nous sommes là pour en parler. La supposition de départ est donc <span class="imp">fausse</span>.</div>
</div>
<p class="petit fragment fade-up">Rejeter tout modèle incompatible avec notre propre existence :<br>c’est le <span class="imp">principe anthropique faible</span>.</p>

---

{{< qcm
    q=`2 parents, 4 grands-parents, 8 arrière-grands-parents… Et <b>40 générations</b> plus tôt, vers l’an 1000 ?`
    a1=`$80$`
    a2=`environ 1 million`
    a3=`environ 1 milliard`
    a4=`environ 1 000 milliards`
    bonne="4"
    expl=`$2^{40}=(2^{10})^4\approx1000^4=10^{12}$. La Terre comptait alors environ 300 millions d’habitants…` >}}

---

<h3>Remonter son arbre</h3>
<div class="sw" data-w="arbre" data-prevent-swipe></div>

---

<h3>L’arbre fait des boucles</h3>
<div class="sw" data-w="cousins" data-prevent-swipe></div>
<p class="petit fragment fade-up">Beaucoup de vos ancêtres étaient cousins, à un degré plus ou moins éloigné,<br>et beaucoup d’entre eux sont sans doute <span class="imp">communs à toute la classe</span>.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">05</span><h2>Un monde fini</h2>
<p>Combien de temps une croissance exponentielle peut-elle durer ?</p>
</div>
<i data-part="erato" hidden></i>

---

<div class="citation">« Les exponentielles ne peuvent pas durer éternellement, car elles finiraient par <span class="imp">tout engloutir</span>. »<span class="de">Carl Sagan, <i>Billions and Billions</i>, 1997</span></div>

---

<h3>Une matière première</h3>
<div class="stats">
<div><b>2 milliards de barils</b><span>consommés l’année dernière</span></div>
<div><b>2 000 milliards de barils</b><span>encore dans le sol</span></div>
</div>
<p class="petit fragment fade-up">Si la consommation reste <span class="imp">constante</span>, les réserves dureront $\dfrac{2\,000}{2}=1\,000$ ans.</p>

---

{{< qcm
    q=`Et si la consommation <b>augmente de 7 % par an</b> ?`
    a1=`environ 930 ans`
    a2=`environ 500 ans`
    a3=`environ 140 ans`
    a4=`environ 60 ans`
    bonne="4"
    expl=`La consommation double tous les 10 ans : ×64 en 60 ans. Les réserves sont épuisées au bout de <b>62 ans</b>.` >}}

---

{{< qcm
    q=`Bonne nouvelle : il y avait en fait <b>deux fois plus</b> de réserves. Toujours à 7 % par an, on gagne…`
    a1=`10 ans`
    a2=`62 ans`
    a3=`500 ans`
    a4=`1 000 ans`
    bonne="1"
    expl=`On retrouve la deuxième boîte des bactéries : doubler les réserves fait gagner <b>un temps de doublement</b>, soit 10 ans.` >}}

---

<h3>Combien de temps reste-t-il ?</h3>
<div class="sw" data-w="reserves" data-prevent-swipe></div>

---

<h3>Le calcul, année après année</h3>
{{< runpython lang="python" mode="toggle" width="900" height="420" >}}
def annees_restantes(conso, reserves, taux):
    conso_totale = 0
    an = 0
    while conso_totale < reserves:
        an += 1
        conso *= 1 + taux
        conso_totale += conso
    return an - 1

print(annees_restantes(2, 2000, 0.07), "ans")
print(annees_restantes(2, 4000, 0.07), "ans si les réserves doublent")
{{< /runpython >}}

---

<h3>7 % par an : c’est arrivé</h3>
<div class="citation" style="font-size:.85em">« Et dans chacune de ces décennies [1950 et 1960],<br>on a consommé <span class="imp">plus de pétrole que dans toute<br>l’histoire de l’humanité</span> auparavant. »<span class="de">Jimmy Carter, président des États-Unis, 18 avril 1977</span></div>

---

{{< qcm
    q=`Comment est-ce possible ?`
    a1=`C’est une exagération d’homme politique.`
    a2=`On venait d’inventer la voiture.`
    a3=`À 7 % par an, chaque décennie est une nouvelle case de l’échiquier.`
    a4=`La population mondiale avait doublé.`
    bonne="3"
    expl=`$T_D\approx70\div7=10$ ans : la consommation double à chaque décennie, et une case contient plus que <b>toutes les précédentes réunies</b>.` >}}

---

<h3>Et si on avait continué ?</h3>
<div class="sw" data-w="petrole" data-prevent-swipe></div>

{{%note%}}
Ordres de grandeur : environ 55 milliards de barils consommés avant 1950 (production de 3,8 milliards de barils en 1950, en croissance de 7 % par an) ; environ 150 milliards de 1950 à 1970, ce que le modèle retrouve à peu près (55 + 110). En réalité, le total consommé en 2020 est de l’ordre de 1 500 milliards de barils : la croissance a fortement ralenti après 1973.
{{%/note%}}

---

<h3>Quand la place vient à manquer</h3>
<div class="sw" data-w="logistique" data-prevent-swipe></div>

---

<h3>Deux modèles pour une population</h3>
<div class="duel">
<div class="fragment fade-up" style="--c:#ff7f8f"><b class="t">Modèle de Malthus (1798)</b><p>Le taux de croissance est <b>constant</b>.</p><p>La population croît de façon exponentielle. Bon modèle sur une durée limitée.</p></div>
<div class="fragment fade-up" style="--c:#ffd166"><b class="t">Modèle logistique (Verhulst, 1838)</b><p>Le taux de croissance <b>diminue</b> quand la place ou les ressources manquent.</p><p>La population tend vers une valeur limite.</p></div>
</div>
<p class="petit fragment fade-up">Pour l’humanité, le taux baisse depuis les années 1960…<br>mais surtout parce que l’on fait <span class="imp">moins d’enfants</span>, et non faute de nourriture.</p>

{{% /section %}}

---

<h3>Vrai ou faux ?</h3>
<div class="sw" data-w="vraifaux" data-prevent-swipe></div>
<i data-part="intro" hidden></i>

---

<h3>À retenir</h3>
<div class="recap">
<div style="--c:#ff7f8f"><b>Multiplier</b><span>ce qui définit l’exponentielle</span><p>Sur des durées égales, on <b>multiplie</b> toujours par le même nombre. En linéaire, on ajoute.</p></div>
<div style="--c:#ff6fb5"><b>Δn/n constant</b><span>le taux de croissance</span><p>L’augmentation est proportionnelle à la population : plus on est, plus on augmente.</p></div>
<div style="--c:#ffd166"><b>T<sub>D</sub> ≈ 70/p</b><span>le temps de doublement</span><p>À 1 % par an, on double en 70 ans ; à 7 % par an, en 10 ans.</p></div>
<div style="--c:#5cc8ff"><b>Une case &gt; toutes les autres</b><span>l’échiquier</span><p>Pendant un temps de doublement, on ajoute plus que tout ce qui existait avant.</p></div>
<div style="--c:#b69cff"><b>59 minutes</b><span>la boîte de bactéries</span><p>Juste avant la limite, tout paraît encore vide. Doubler l’espace ne fait gagner qu’un temps de doublement.</p></div>
<div style="--c:#38f0c4"><b>Un modèle provisoire</b><span>dans un monde fini</span><p>Une croissance exponentielle finit toujours par ralentir ou s’arrêter.</p></div>
</div>
<i data-part="intro" hidden></i>

---

<p><a class="lien" href="https://coursphychi.github.io/tes/vivant/demographie/">↩ Retour au site</a></p>
<i data-part="intro" hidden></i>

<script src="/js/soleil/core.js"></script>
<script src="/js/tes/exponentielle.js?v=20261223a"></script>
