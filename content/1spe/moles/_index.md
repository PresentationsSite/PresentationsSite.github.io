+++
title = "quantité de matière"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier.
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/quantite/ · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts >}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/quantite/titre-moles.svg" alt="Des sacs d'une mole, une balance, de la verrerie et un ballon posés sur une étagère">
<h1>Déterminer<br>une quantité de matière</h1>
<p class="sub">Compter les moles sans jamais compter les entités</p>
</div>

---

{{%section%}}

<div class="part-title">
<i data-part="jaune" hidden></i>
<img src="/quantite/p-masse.svg" alt="Trois sacs de masse M sur une balance qui affiche la masse m">
<span class="num">1</span>
<h2>À partir de la masse</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`La balance est en équilibre. De quel côté <span class="nb">y a-t-il</span> le plus d'atomes&nbsp;?<small>$M(\ce{Al}) = \pu{27,0 g*mol-1}$<br>$M(\ce{Pb}) = \pu{207,2 g*mol-1}$</small>`
    a1=`du côté de l'aluminium`
    a2=`du côté du plomb`
    a3=`autant des deux côtés`
    img="/quantite/balance.svg" alt="Un bloc d'aluminium et un bloc de plomb, plus petit, s'équilibrent sur une balance"
    bonne="1"
    expl=`Les atomes d'aluminium sont près de 8 fois plus légers&nbsp;: pour faire la même masse, il en faut près de 8 fois plus.` >}}

{{%note%}}
Conceptions visées : même masse, donc même nombre d'atomes ; ou bien le métal le plus dense en contient le plus.
{{%/note%}}

---

<p class="ask">Comment déterminer la quantité de matière $n$<br>d'un échantillon à partir de sa masse $m$&nbsp;?</p>
<img class="dessin" style="width:400px" src="/quantite/tas.svg" alt="Un tas de grains posé sur une balance qui affiche m : combien de moles ?">

---

<p>En seconde, on partait de la masse de l'entité $m_{\text{entité}}$.</p>
<img class="dessin" style="width:430px" src="/quantite/deux-etapes.svg" alt="On compte d'abord N entités, puis on divise par la constante d'Avogadro pour obtenir n paquets">
<div class="cases">
<div class="fragment fade-up">$\displaystyle N = \frac{m}{m_{\text{entité}}}$<small>nombre d'entités</small></div>
<div class="fragment fade-up">$\displaystyle n = \frac{N}{N_A}$<small>conversion en moles</small></div>
</div>

---

<p>En première, on va combiner ces deux étapes<br>en une seule en utilisant la <span class="imp">masse molaire $M$</span>.</p>
<img class="dessin" style="width:330px" src="/quantite/p-m.svg" alt="Un sac d'une mole sur une balance qui affiche M">

---

<p>Déterminer la quantité de matière $n$ d'une espèce chimique connaissant la masse de l'échantillon $m$ devient alors très simple&nbsp;:</p>
<div class="formule fragment fade-up">$\displaystyle n = \frac{m}{M}$</div>

---

<div class="cote">
<div>
<p>$m$ est la masse</p>
<p class="fragment fade-up">$M$ est la masse d'un paquet (une mole)</p>
<p class="fragment fade-up">$n$ est le nombre de paquets (nombre de moles)</p>
<p class="retiens fragment fade-up" style="margin-top:.8em">Le nombre de paquets s'obtient en divisant la masse par la masse d'un paquet.</p>
</div>
<img src="/quantite/p-masse.svg" alt="Trois sacs de masse M sur une balance qui affiche la masse m" style="width:360px">
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/quantite/p-volume.svg" alt="Une éprouvette graduée contenant un volume V">
<span class="num">2</span>
<h2>À partir du volume</h2>
<p>d'un liquide ou d'un solide pur</p>
</div>

---

<ul>
<li>On détermine la masse $m$ à partir du volume $V$<br>et de la masse volumique $\rho$&nbsp;:<div class="formule moy fragment fade-up">$m = \rho \times V$</div></li>
<li class="fragment fade-up">On détermine la quantité de matière $n$<br>comme précédemment&nbsp;:<div class="formule moy fragment fade-up">$\displaystyle n = \frac{m}{M} = \frac{\rho \times V}{M}$</div></li>
</ul>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/quantite/laiton.svg" alt="Une clé en laiton, et sa composition en masse : 62 % de cuivre, 38 % de zinc">
<span class="num">3</span>
<h2>Dans un mélange</h2>
<p>liquide ou solide</p>
</div>

---

<p>La <span class="imp">composition</span> du mélange donne<br>la part de chaque espèce.</p>
<p class="fragment fade-up">On commence donc par déterminer<br>la masse (ou le volume) de <b>l'espèce seule</b>.</p>
<p class="fragment fade-up">On détermine ensuite sa quantité de matière<br>comme pour un corps pur.</p>

---

<p>Exemple&nbsp;: une clé en laiton de $\pu{10,0 g}$ contient,<br>en masse, 62&nbsp;% de cuivre et 38&nbsp;% de zinc.</p>
<img class="dessin" style="height:180px" src="/quantite/laiton.svg" alt="Une clé en laiton et sa composition en masse">
<div class="cases" style="font-size:.84em">
<div class="fragment fade-up">$m(\ce{Cu}) = 0{,}62 \times 10{,}0 = \pu{6,2 g}$<br><span class="imp fragment">$\displaystyle n(\ce{Cu}) = \frac{6{,}2}{63{,}5} \approx \pu{0,098 mol}$</span></div>
<div class="fragment fade-up">$m(\ce{Zn}) = 0{,}38 \times 10{,}0 = \pu{3,8 g}$<br><span class="imp fragment">$\displaystyle n(\ce{Zn}) = \frac{3{,}8}{65{,}4} \approx \pu{0,058 mol}$</span></div>
</div>

---

<div class="cote">
<div>
<p>Exemple&nbsp;: $\pu{100 mL}$ d'alcool à 70° contiennent $\pu{70 mL}$ d'éthanol pur.<br><span class="petit mut">$\rho = \pu{0,79 g*mL-1}$ &nbsp; $M = \pu{46,0 g*mol-1}$</span></p>
<div class="calcul">
<p class="fragment fade-up">$m = \rho \times V = 0{,}79 \times 70 \approx \pu{55 g}$</p>
<p class="fragment fade-up">$\displaystyle n = \frac{m}{M} = \frac{55}{46{,}0} \approx \pu{1,2 mol}$</p>
</div>
</div>
<img src="/quantite/alcool.svg" alt="Un flacon d'alcool à 70° : 70 mL d'éthanol pour 100 mL de mélange" style="width:390px">
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/quantite/p-c.svg" alt="Des entités de soluté réparties dans un bécher">
<span class="num">4</span>
<h2>À partir du volume</h2>
<p>d'une solution</p>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Quel bécher contient la plus grande quantité de matière de soluté&nbsp;?`
    a1=`le bécher A`
    a2=`le bécher B`
    a3=`autant dans les deux`
    img="/quantite/q-deux-bechers.svg" alt="Bécher A : 100 mL à 0,20 mol/L, foncé ; bécher B : 400 mL à 0,10 mol/L, plus clair"
    bonne="2"
    expl=`B est deux fois moins concentré, mais son volume est quatre fois plus grand&nbsp;: il contient $\pu{0,040 mol}$ de soluté, contre $\pu{0,020 mol}$ pour A.` >}}

{{%note%}}
Conception visée : la solution la plus concentrée contient le plus de soluté.
{{%/note%}}

---

<p>Si on connait la concentration en quantité de matière $[\text{X}]$ d'une espèce dissoute X, alors un volume $V$ de solution contiendra une quantité de matière $n$ donnée par&nbsp;:</p>
<div class="formule fragment fade-up">$n = [\text{X}] \times V$</div>

---

<div class="cote">
<div>
<p>Et si on connait plutôt la concentration en masse $C_m$&nbsp;?</p>
<ul style="font-size:.92em">
<li>On détermine la masse $m$ de soluté&nbsp;:<div class="formule moy fragment fade-up">$m = C_m \times V$</div></li>
<li class="fragment fade-up">On détermine la quantité de matière $n$ comme précédemment&nbsp;:<div class="formule moy fragment fade-up">$\displaystyle n = \frac{m}{M} = \frac{C_m \times V}{M}$</div></li>
</ul>
</div>
<img src="/quantite/perfusion.svg" alt="Une poche de perfusion de glucose à 50 g/L" style="width:220px">
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/quantite/p-vm.svg" alt="Un ballon d'une mole de gaz occupe le même volume que vingt-quatre briques d'un litre">
<span class="num">5</span>
<h2>À partir du volume</h2>
<p>d'un gaz</p>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On dispose de $\pu{10 g}$ d'hélium et de $\pu{10 g}$ de dioxyde de carbone, tous deux gazeux, à la même température et à la même pression. Lequel occupe le plus grand volume&nbsp;?<small>$M(\ce{He}) = \pu{4,0 g*mol-1}$ ; $M(\ce{CO2}) = \pu{44,0 g*mol-1}$</small>`
    a1=`l'hélium`
    a2=`le dioxyde de carbone`
    a3=`le même pour les deux`
    a4=`on ne peut pas savoir`
    bonne="1"
    expl=`$\pu{10 g}$ d'hélium font $\pu{2,5 mol}$, contre $\pu{0,23 mol}$ pour le dioxyde de carbone&nbsp;: 11 fois plus de moles, donc un volume 11 fois plus grand.` >}}

{{%note%}}
Conceptions visées : même masse, donc même volume ; ou bien le gaz le plus lourd prend le plus de place.
{{%/note%}}

---

<p>On utilise le <span class="imp">volume molaire $V_m$</span>.</p>
<img class="dessin" style="width:560px" src="/quantite/trois-ballons.svg" alt="Une mole de dihydrogène, de dioxygène ou de dioxyde de carbone occupe 24 L à 20 °C">

---

<p>Pour déterminer la quantité de matière $n$<br>à partir du volume de gaz $V$&nbsp;:</p>
<div class="formule fragment fade-up">$\displaystyle n = \frac{V}{V_m}$</div>

---

<img class="dessin" style="width:520px" src="/quantite/p-gaz.svg" alt="Un volume V de gaz fait trois paquets de volume molaire">
<p class="retiens" style="margin-top:1em">Le nombre de paquets s'obtient en divisant<br>le volume par le volume d'un paquet.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<img src="/quantite/p-bilan.svg" alt="Trois mains levées qui montrent un, deux et trois doigts">
<span class="num">★</span>
<h2>Bilan</h2>
<p>On vote avec les doigts !</p>
</div>

---

{{< qcm-ciel
    q=`On verse un volume $V$ d'acétone, un <b>liquide pur</b>. Quelle relation donne sa quantité de matière&nbsp;?`
    a1=`$n = \dfrac{V}{V_m}$`
    a2=`$n = \dfrac{\rho\,V}{M}$`
    a3=`$n = C \times V$`
    a4=`$n = \dfrac{V}{M}$`
    bonne="2"
    expl=`On passe par la masse&nbsp;: $m = \rho\,V$, puis $n = \dfrac{m}{M}$. La relation avec $V_m$ est réservée aux gaz, celle avec $C$ aux solutions.` >}}

---

{{< qcm-ciel
    q=`Un morceau de sucre (saccharose) a une masse de $\pu{6,0 g}$. Quelle est sa quantité de matière&nbsp;?<small>$M(\text{saccharose}) = \pu{342 g*mol-1}$</small>`
    a1=`$\pu{18 mmol}$`
    a2=`$\pu{0,18 mol}$`
    a3=`$\pu{57 mol}$`
    a4=`$\pu{2,1E3 mol}$`
    img="/quantite/sucre.svg" alt="Un morceau de sucre sur une balance qui affiche 6,0 g"
    bonne="1"
    expl=`$n = \dfrac{m}{M} = \dfrac{6{,}0}{342} \approx \pu{0,018 mol}$. Une mole de saccharose a une masse de $\pu{342 g}$&nbsp;: $\pu{6,0 g}$ n'en font qu'une petite fraction.` >}}

---

{{< qcm-ciel
    q=`Combien un diamant de 0,15 carat contient-il de moles de carbone&nbsp;?<small>1 carat = $\pu{0,20 g}$<br>$M(\ce{C}) = \pu{12,0 g*mol-1}$</small>`
    a1=`quelques-unes`
    a2=`environ $\pu{0,36 mol}$`
    a3=`environ $\pu{13 mmol}$`
    a4=`environ $\pu{2,5 mmol}$`
    img="/quantite/diamant.svg" alt="Un diamant taillé"
    bonne="4"
    expl=`$m = 0{,}15 \times 0{,}20 = \pu{0,030 g}$, donc $n = \dfrac{0{,}030}{12{,}0} = \pu{2,5E-3 mol}$. Cela fait tout de même $\pu{1,5E21}$ atomes&nbsp;!` >}}

---

{{< qcm-ciel
    q=`La dune du Pilat compte-t-elle plus de grains de sable qu'un diamant <span class="nb">d'$\pu{1 mm3}$</span> ne compte d'atomes&nbsp;?<small>densité du diamant&nbsp;: 3,51</small>`
    a1=`oui`
    a2=`non`
    a3=`jaune`
    img="/quantite/dune.svg" alt="La dune du Pilat ; un grain de sable et un diamant d'un millimètre cube chacun"
    bonne="2"
    expl=`Grains&nbsp;: $\pu{55E6 m3} = \pu{5,5E16 mm3}$. Atomes&nbsp;: $\pu{3,51 mg}$ de carbone, soit $\pu{0,29 mmol}$ ou $\pu{1,8E20}$ atomes, 3000 fois plus. Compter les grains, à un par seconde, prendrait pourtant 1,7 milliard d'années.` >}}

---

{{< qcm-ciel
    q=`Quelle quantité de matière <span class="nb">y a-t-il</span> dans $\pu{5,0 mL}$ d'éthanol pur&nbsp;?<small>$\rho = \pu{7,9E2 kg*m-3}$<br>$M = \pu{46 g*mol-1}$</small>`
    a1=`$\pu{86 mmol}$`
    a2=`$\pu{0,11 mol}$`
    a3=`$\pu{0,14 mol}$`
    a4=`$\pu{86 mol}$`
    img="/quantite/ethanol.svg" alt="Formule développée de l'éthanol"
    bonne="1"
    expl=`$\rho = \pu{0,79 g*mL-1}$, donc $m = 0{,}79 \times 5{,}0 = \pu{3,95 g}$ et $n = \dfrac{3{,}95}{46} \approx \pu{0,086 mol}$.` >}}

---

{{< qcm-ciel
    q=`Une bague en or 18 carats a une masse de <span class="nb">$\pu{4,0 g}$.</span> Quelle quantité de matière d'or contient-elle&nbsp;?<small>$M(\ce{Au}) = \pu{197 g*mol-1}$</small>`
    a1=`$\pu{5,1 mmol}$`
    a2=`$\pu{15 mmol}$`
    a3=`$\pu{20 mmol}$`
    a4=`$\pu{27 mmol}$`
    img="/quantite/bague.svg" alt="Une bague ; l'alliage contient, en masse, 75 % d'or et 25 % d'argent et de cuivre"
    bonne="2"
    expl=`La bague est un mélange&nbsp;: seuls 75&nbsp;% de sa masse sont de l'or. $m(\ce{Au}) = 0{,}75 \times 4{,}0 = \pu{3,0 g}$, donc $n = \dfrac{3{,}0}{197} \approx \pu{15 mmol}$.` >}}

---

{{< qcm-ciel
    q=`Quelle quantité de matière d'hélium contient ce ballon, à $\pu{20 °C}$ et à la pression atmosphérique&nbsp;?<small>$V_m = \pu{24 L*mol-1}$<br>$M(\ce{He}) = \pu{4,0 g*mol-1}$</small>`
    a1=`$\pu{0,10 mol}$`
    a2=`$\pu{0,60 mol}$`
    a3=`$\pu{10 mol}$`
    a4=`$\pu{58 mol}$`
    img="/quantite/ballon.svg" alt="Ballon contenant 2,4 L d'hélium"
    bonne="1"
    expl=`$n = \dfrac{V}{V_m} = \dfrac{2{,}4}{24} = \pu{0,10 mol}$. La masse molaire ne sert pas ici&nbsp;: le volume d'une mole est le même pour tous les gaz.` >}}

---

{{< qcm-ciel
    q=`Quel volume occupent $\pu{2,0 mol}$ d'eau liquide à $\pu{20 °C}$&nbsp;?<small>$V_m = \pu{24 L*mol-1}$ ; $M(\ce{H2O}) = \pu{18,0 g*mol-1}$</small>`
    a1=`$\pu{9,0 mL}$`
    a2=`$\pu{36 mL}$`
    a3=`$\pu{12 L}$`
    a4=`$\pu{48 L}$`
    bonne="2"
    expl=`L'eau est liquide&nbsp;: le volume molaire des gaz ne s'applique pas. $m = n \times M = \pu{36 g}$, et $\pu{1 mL}$ d'eau a une masse de $\pu{1 g}$. À l'état gazeux, ces 2 moles occuperaient plus de 1000 fois ce volume.` >}}

---

{{< qcm-ciel
    q=`On prélève $\pu{20 mL}$ d'une solution de concentration $\pu{0,10 mol*L-1}$. Quelle quantité de matière de soluté <span class="nb">a-t-on</span> prélevée&nbsp;?`
    a1=`$\pu{0,10 mol}$`
    a2=`$\pu{2,0 mol}$`
    a3=`$\pu{5,0 mmol}$`
    a4=`$\pu{2,0 mmol}$`
    img="/quantite/pipette.svg" alt="Pipette jaugée de 20 mL plongée dans un bécher de solution"
    bonne="4"
    expl=`$n = C \times V = 0{,}10 \times \pu{0,020 L} = \pu{2,0E-3 mol}$. Le volume doit être en litres.` >}}

---

{{< qcm-ciel
    q=`Quelle quantité de matière de glucose contient cette poche de perfusion&nbsp;?<small>$M(\text{glucose}) = \pu{180 g*mol-1}$</small>`
    a1=`$\pu{0,14 mol}$`
    a2=`$\pu{0,28 mol}$`
    a3=`$\pu{7,2 mol}$`
    a4=`$\pu{25 mol}$`
    img="/quantite/perfusion.svg" alt="Poche de perfusion : glucose à 50 g/L, 500 mL"
    bonne="1"
    expl=`$m = C_m \times V = 50 \times 0{,}500 = \pu{25 g}$, puis $n = \dfrac{m}{M} = \dfrac{25}{180} \approx \pu{0,14 mol}$. En une fois&nbsp;: $n = \dfrac{C_m \times V}{M}$.` >}}

---

{{< qcm-ciel
    q=`$\pu{100 mL}$ de liquide physiologique contiennent $\pu{0,90 g}$ de sel $\ce{NaCl}$ dissous. Que vaut $\ce{[Cl-]}$&nbsp;?<small>$M(\ce{Na}) = \pu{23,0 g*mol-1}$<br>$M(\ce{Cl}) = \pu{35,5 g*mol-1}$</small>`
    a1=`$\pu{0,015 mol*L-1}$`
    a2=`$\pu{0,077 mol*L-1}$`
    a3=`$\pu{0,15 mol*L-1}$`
    a4=`$\pu{0,25 mol*L-1}$`
    img="/quantite/physio.svg" alt="Flacon de sérum physiologique"
    bonne="3"
    expl=`$n = \dfrac{0{,}90}{23{,}0 + 35{,}5} \approx \pu{0,015 mol}$ dans $\pu{0,100 L}$, soit $C \approx \pu{0,15 mol*L-1}$. $\ce{NaCl (s) -> Na+ (aq) + Cl- (aq)}$&nbsp;: un ion chlorure par motif, donc $\ce{[Cl-]} = C$.` >}}

---

{{< qcm-ciel
    q=`Lequel contient la plus grande quantité de matière&nbsp;?`
    a1=`l'eau`
    a2=`l'hélium`
    a3=`l'or`
    a4=`le soluté de la solution`
    img="/quantite/quatre.svg" alt="Un verre de 200 mL d'eau, un ballon de 100 L d'hélium, un lingot d'or de 1,0 kg, 10 L de solution"
    bonne="1"
    expl=`Eau&nbsp;: $\dfrac{200}{18{,}0} \approx \pu{11 mol}$ ; hélium&nbsp;: $\dfrac{100}{24} \approx \pu{4,2 mol}$ ; or&nbsp;: $\dfrac{1000}{197} \approx \pu{5,1 mol}$ ; soluté&nbsp;: $0{,}50 \times 10 = \pu{5,0 mol}$. Le simple verre d'eau l'emporte&nbsp;!` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/moles/">Retour au site</a>
