+++
title = "Solutions"
outputs = ["Reveal"]
deck_css = "css/solutions.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Les solutions » (2nde), modernisée sur le modèle de « Son », « Maths », « Atome », « Électricité » et « Mélanges ».
  Style    : static/css/solutions.css (feuille propre : fond de cristaux, ambiance par partie, cartes, votes, widgets)
  Scripts  : static/js/son/core.js (votes aux doigts, boîte à outils, ambiance par partie)
             static/js/solutions/widgets.js (widgets) ; chargés par le shortcode solutions-scripts
  Widgets  : <div class="sw" data-w="herosol|dissolution|saturation|protdisso|menisque|protdilu|facteur|etalonnage|teinte"></div>
             protdisso, protdilu, etalonnage et teinte avancent avec les fragments .cpt de la diapo
  Votes    : shortcode qcm (touches 1-4 ou clic = un vote ; → = correction)
  Couleurs : <span class="so">soluté</span> · <span class="sv">solvant</span>
  Réponses : <span class="fragment"><span class="arr">→</span> <span class="corr">…</span></span> (toujours en vert)
-->

<div class="hero">
<div class="sw" data-w="herosol"></div>
<h1>Les solutions</h1>
<p class="sub">Que devient ce que l'on dissout ?</p>
<p class="topics">soluté, solvant · concentration en masse · saturation · dissolution · dilution · dosage par étalonnage</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="solution" hidden></i>
<span class="num">01</span>
<h2>Soluté, solvant, solution</h2>
<p>Un mélange homogène pas comme les autres</p>
</div>

---

<div class="eaumin">
<img class="bout" src="/eaumin.png" alt="Bouteille d'eau minérale">
<div>
<p><span class="ask">Où sont les<br>« minéraux » ?</span></p>
<p><span class="fragment"><span class="arr">→</span> <span class="corr">ils sont dissous !</span></span></p>
</div>
<img class="etiq" src="/eaumin.png" alt="Étiquette : composition de l'eau minérale en mg/L">
</div>

---

<div class="carte savoir">
<span class="ct">Définitions</span>
<p>Une <span class="imp">solution</span> est un <b>mélange homogène</b> obtenu par <b>dissolution</b> d'un <span class="so">soluté</span> dans un <span class="sv">solvant</span>.</p>
<p class="fragment fade-up">Le <span class="sv">solvant</span> est l'espèce <b>ultra majoritaire</b> dans laquelle les <span class="so">solutés</span> sont dissous.</p>
<p class="fragment fade-up">Si le <span class="sv">solvant</span> est l'eau, on parle de <span class="sv">solution aqueuse</span>.</p>
</div>

---

<div class="glass">
<p>Le <span class="so">soluté</span> peut être sous la forme :</p>
</div>

<ul>
<li class="fragment fade-up">de <b>molécules</b> : molécules de saccharose $\ce{C12H22O11}$ dans une eau sucrée</li>
<li class="fragment fade-up">d'<b>ions</b> : $\ce{Na+}$ et $\ce{Cl-}$ dans une eau salée</li>
</ul>

---

<h3>Dissoudre un cristal, vu de près</h3>

<div class="sw" data-w="dissolution"></div>

{{% note %}}
Choisir le sel ou le sucre, puis « Dissoudre ». Les entités ne disparaissent pas : elles se dispersent parmi les molécules d'eau. Pour le sucre, ce sont des molécules entières ; pour le sel, des ions.
{{% /note %}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="conc" hidden></i>
<span class="num">02</span>
<h2>La concentration en masse</h2>
<p>Quelle quantité de soluté dans la solution ?</p>
</div>

---

<p>Même soluté (sulfate de cuivre),<br>même solvant (eau).</p>

<img class="photo moy" src="/diffconc.png" alt="Quatre béchers de solution de sulfate de cuivre, de plus en plus bleus ; un dépôt est visible dans le dernier">

<p><span class="ask">Qu'est-ce qui change&nbsp;?</span> <span class="fragment"><span class="arr">→</span> <span class="corr">la concentration</span></span></p>

<p class="fragment fade-up"><span class="ask">Et qu'arrive-t-il à la dernière ?</span> <span class="fragment"><span class="arr">→</span> <span class="corr">elle est saturée</span></span></p>

---

<div class="carte savoir">
<span class="ct">Concentration en masse</span>
<p>La <b>concentration en masse $C_m$</b> d'un soluté (espèce chimique dissoute) dans une solution est la masse du soluté par litre de solution.</p>
</div>

<div class="fragment fade-up"><span class="formule">$C_m = \dfrac{m_{\text{soluté}}}{V_{\text{solution}}}$</span></div>

<p class="fragment fade-up">Unité <span class="fragment"><span class="arr">→</span> <span class="corr">le g/L</span></span></p>

---

<div class="glass">
<p>On connaît la concentration en masse $C_m$ d'un soluté et le volume $V$ de la solution.</p>
</div>

<p class="fragment fade-up"><span class="ask">Comment obtenir la masse $m$ de soluté ?</span><br><span class="fragment"><span class="arr">→</span> <span class="corr">$m = C_m \times V$</span></span></p>

<p class="fragment fade-up"><span class="ask">Et le volume, si on connaît $m$ et $C_m$ ?</span><br><span class="fragment" style="display:inline-block;margin-top:.4em"><span class="arr">→</span> <span class="corr">$V = \dfrac{m}{C_m}$</span></span></p>

---

<div class="carte methode">
<span class="ct">Exemple 1</span>
<p>On dissout 25 g de dichlore gazeux dans 500 mL d'eau.</p>
<p class="fragment fade-up">Que vaut la concentration en masse en dichlore ?</p>
</div>

{{% note %}}
En réalité, la concentration max du dichlore (solubilité) est de 7 g/L. L'exemple est donc avant tout calculatoire mais non réaliste.
{{% /note %}}

---

<div class="correction">
<p class="don">$m = \pu{25 g}$ , $V= \pu{500 mL}$ , on cherche $C_m$.</p>
<div class="fragment fade-up">
$$\begin{align}
C_m &= \frac{m}{V}\\
&=\frac{\pu{25 g}}{\pu{500 mL}}\\
&=\frac{\pu{25 g}}{\pu{0,500 L}}\\
&=\pu{50 g/L}
\end{align}$$
</div>
</div>

---

<div class="carte methode">
<span class="ct">Exemple 2</span>
<p>Une piscine de $\pu{50 m3}$ doit posséder une concentration en masse en ion hypochlorite $\ce{ClO-}$ de $\pu{2,0 mg/L}$.</p>
<p class="fragment fade-up">Quelle masse d'ions hypochlorite doit-on verser dans la piscine pour obtenir cette concentration ?</p>
<p class="fragment fade-up mut">On fera l'hypothèse que l'ajout du soluté ne modifie pas le volume de la piscine.</p>
</div>

---

<div class="correction">
<p class="don">$V = \pu{50 m3}$ , $C_m= \pu{2,0 mg/L}$ , on cherche $m$.</p>
<div class="fragment fade-up">
$$\begin{align}
C_m = \frac{m}{V} \Rightarrow m &= C_m\times V\\
&=\pu{2,0 mg/L}\times\pu{50 m3}\\
&=\pu{2,0E-3 g/L}\times\pu{50E3 L}\\
&= \pu{100 g}\\
&=\pu{0,10 kg}
\end{align}$$
</div>
</div>

---

<div class="carte methode">
<span class="ct">Exemple 3</span>
<p>On veut réaliser le plus grand volume possible de sérum physiologique : une solution aqueuse de chlorure de sodium, de concentration en masse $\pu{9,0 g/L}$.</p>
<p>On a à disposition $\pu{4,5 kg}$ de sel.</p>
<p class="fragment fade-up">Quel volume de solution peut-on préparer ?</p>
</div>

---

<div class="correction">
<p class="don">$m = \pu{4,5 kg}$ , $C_m= \pu{9,0 g/L}$ , on cherche $V$.</p>
<div class="fragment fade-up">
$$\begin{align}
C_m = \frac{m}{V} \Rightarrow V &= \frac{m}{C_m}\\
&=\frac{\pu{4,5 kg}}{\pu{9,0 g/L}}\\
&=\frac{\pu{4,5E3 g}}{\pu{9,0 g/L}}\\
&=\pu{500 L}\\
&=\pu{0,50 m3}
\end{align}$$
</div>
</div>

---

<div class="carte piege">
<span class="ct">Piège</span>
<p>Une masse volumique est aussi une masse divisée par un volume, mais ce n'est pas la même masse !</p>
</div>

<p class="fragment fade-up"><span class="ask">Pour la masse volumique d'une solution, quelle masse utiliser ?</span><br><span class="fragment"><span class="arr">→</span> <span class="corr">$m_{\text{solution}}$</span></span> <span class="fragment corr">et pas $m_{\text{soluté}}$ !</span></p>

---

<p><span class="ask">Comment augmenter une concentration ?</span><br><span class="mut">(deux possibilités)</span></p>

<ul>
<li class="fragment fade-up"><span class="corr">dissoudre plus de soluté</span></li>
<li class="fragment fade-up"><span class="corr">évaporer une partie du solvant</span></li>
</ul>

---

<h3>Jusqu'où peut-on aller ?</h3>

<div class="sw" data-w="saturation"></div>

{{% note %}}
Ajouter du sel ou évaporer de l'eau : la concentration augmente jusqu'à 320 g/L, puis du sel se dépose. Ajouter de l'eau : elle diminue (dilution) et le dépôt peut se redissoudre.
{{% /note %}}

---

<img class="photo" src="/maraissalant.png" alt="Paludier au travail dans un marais salant ; des tas de sel au bord des bassins">

<p>Dans tous ces bassins, la concentration en masse du sel est la même. <span class="fragment ask">Pour quelle raison ?</span></p>

---

<div class="carte savoir">
<span class="ct">Concentration maximale d'un soluté</span>
<p>Masse maximale d'une espèce chimique qui peut être dissoute par litre de solution.</p>
<p class="fragment fade-up">La solution est alors dite <span class="imp">saturée</span>. Si on ajoute encore du soluté, il se dépose au fond sans se dissoudre.</p>
<p class="fragment fade-up">Pour le sel, elle vaut <b>320&nbsp;g/L</b> dans une eau à 20&nbsp;°C.</p>
</div>

{{% note %}}
Avec 1 L d'eau, on peut dissoudre 359 g de sel, mais la solution fait alors plus d'un litre.
Retour sur les marais salants : du sel se dépose dans tous les bassins, l'eau y est donc saturée partout.
{{% /note %}}

---

<div class="carte methode">
<span class="ct">Exemple 4</span>
<p>À 25 °C, la solubilité dans l'eau de l'aspirine $\ce{C9H8O4}$ est de $\pu{1,0 g}$ pour $\pu{300 mL}$.</p>
<p>On prépare $\pu{400 mL}$ de solution d'aspirine à 25 °C à partir de $\pu{1,20 g}$ de cristaux d'aspirine pure.</p>
<p class="fragment fade-up">Est-il possible de dissoudre l'intégralité de l'aspirine&nbsp;?</p>
</div>

---

<div class="correction">
<p class="don">$C_{\text{max}}= \dfrac{\pu{1,0 g}}{\pu{0,300 L}} = \pu{3,3 g/L}$ , $V = \pu{400 mL}$ et $m = \pu{1,20 g}$.</p>
<div class="fragment fade-up">
<p>Si on dissout les 1,20 g dans les 400 mL,<br>on atteint une concentration $C$ valant :</p>

$$C =  \frac{\pu{1,20 g}}{\pu{400 mL}} =  \frac{\pu{1,20 g}}{\pu{0,400 L}} = \pu{3,0 g/L}$$
</div>
<p class="fragment fade-up phrase">$C≤ C_{\text{max}}$ : toute l'aspirine peut être dissoute.</p>
</div>

---

<p><span class="ask">Quelle masse maximale d'aspirine<br>peut-on dissoudre dans ces 400 mL ?</span></p>

<div class="correction" style="font-size:.9em">
<p class="don fragment fade-up">$C_{\text{max}}= \pu{3,3 g/L}$ , $V = \pu{400 mL}$ , on cherche $m_{\text{max}}$.</p>
<div class="fragment fade-up">
$$
\begin{align}
C_{\text{max}} =  \frac{m_{\text{max}}}{V} \Rightarrow m_{\text{max}} &= C_{\text{max}}\times V\\
&= \pu{3,3 g/L}\times \pu{400 mL}\\
&= \pu{3,3 g/L}\times \pu{0,400 L}\\
&= \pu{1,3 g}
\end{align}
$$
</div>
<p class="fragment fade-up phrase">On peut dissoudre au maximum 1,3 g d'aspirine dans ce volume.</p>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="disso" hidden></i>
<span class="num">03</span>
<h2>Protocole d'une dissolution</h2>
<p>Préparer une solution à partir d'un solide</p>
</div>

---

<h3>Le matériel</h3>

<ul>
<li class="fragment fade-up"><span class="imp">balance</span></li>
<li class="fragment fade-up">sabot ou coupelle plastique</li>
<li class="fragment fade-up">pissette d'eau distillée</li>
<li class="fragment fade-up"><span class="imp">fiole jaugée</span> (+ bouchon)</li>
</ul>

---

<h3>Le protocole</h3>

<div class="sw" data-w="protdisso"></div>

<span class="fragment cpt"></span>
<span class="fragment cpt"></span>
<span class="fragment cpt"></span>
<span class="fragment cpt"></span>

{{% note %}}
Chaque appui sur → passe à l'étape suivante ; les numéros sous l'animation permettent d'aller directement à une étape, « Revoir l'étape » la rejoue.
{{% /note %}}

---

<div class="carte methode">
<span class="ct">À ne pas oublier</span>
<p>Penser à <span class="imp">faire la tare</span> avant d'ajouter le soluté sur la balance.</p>
<p class="fragment fade-up">Lors du remplissage de la fiole, il faut que le <span class="imp">bas du ménisque</span> affleure le <span class="imp">trait de jauge</span>.</p>
</div>

---

<h3>Bien lire le ménisque</h3>

<div class="sw" data-w="menisque"></div>

---

<p class="alerte"><i class="fas fa-exclamation-triangle"></i></p>

<p><span class="ask">Si on dépasse un peu le trait de jauge lors du remplissage, pourquoi ne peut-on pas retirer le trop-plein avec une pipette ?</span></p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">du soluté est dissous dedans !</span></span></p>

---

<p><span class="ask">Et pourquoi récupère-t-on l'eau de rinçage<br>de la coupelle ou du sabot dans la fiole ?</span></p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">du soluté est dissous dedans !</span></span></p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="dilu" hidden></i>
<span class="num">04</span>
<h2>La dilution</h2>
<p>Préparer une solution moins concentrée</p>
</div>

---

<p><span class="ask">Comment diminuer la concentration d'une solution ?</span></p>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">on ajoute du solvant</span></span> <span class="fragment corr">= on dilue</span></p>

---

<h3>Le matériel</h3>

<ul>
<li class="fragment fade-up"><span class="imp">pipette jaugée</span> + propipette (poire à pipeter)</li>
<li class="fragment fade-up"><span class="imp">fiole jaugée</span> + bouchon</li>
<li class="fragment fade-up">pissette d'eau distillée</li>
</ul>

---

<h3>Le protocole</h3>

<div class="sw" data-w="protdilu"></div>

<span class="fragment cpt"></span>
<span class="fragment cpt"></span>
<span class="fragment cpt"></span>
<span class="fragment cpt"></span>

{{% note %}}
Chaque appui sur → passe à l'étape suivante ; les numéros sous l'animation permettent d'aller directement à une étape, « Revoir l'étape » la rejoue.
{{% /note %}}

---

<div class="carte methode">
<span class="ct">En résumé</span>
<p>On pipette dans la <b>solution mère</b> le volume $V_{\text{mère}}$, qu'on verse dans la fiole de volume $V_{\text{fille}}$ avant de compléter d'eau.</p>
</div>

---

<div class="carte savoir">
<span class="ct">Facteur de dilution $F$</span>
<p>C'est le nombre de fois que la solution est diluée, c'est-à-dire le nombre par lequel sa concentration est divisée ($F>1$).</p>
</div>

<p class="fragment fade-up"><span class="ask">Déterminer $F$ en fonction :</span></p>

<ul>
<li class="fragment fade-up">de $C_{\text{mère}}$ et $C_{\text{fille}}$</li>
<li class="fragment fade-up">de $V_{\text{mère}}$ et $V_{\text{fille}}$</li>
<li class="fragment fade-up">de $V_{\text{fiole}}$ et $V_{\text{pipette}}$</li>
</ul>

---

<div><span class="formule">$F = \dfrac{C_{\text{mère}}}{C_{\text{fille}}}$ <span class="fragment">$= \dfrac{V_{\text{fille}}}{V_{\text{mère}}}$</span> <span class="fragment">$= \dfrac{V_{\text{fiole}}}{V_{\text{pipette}}}$</span></span></div>

---

<h3>Démonstration</h3>

<div class="correction">
<p class="don">La masse de soluté se conserve entre la solution mère et la solution fille, puisqu'on ne fait que rajouter de l'eau :</p>
<p class="fragment fade-up">$m_{\text{fille}}=m_{\text{mère}}$</p>
<p class="fragment fade-up">$\Leftrightarrow C_{\text{fille}}\times V_{\text{fille}}=C_{\text{mère}}\times V_{\text{mère}}$</p>
<p class="fragment fade-up">$\Leftrightarrow \dfrac{C_{\text{mère}}}{C_{\text{fille}}}=\dfrac{V_{\text{fille}}}{V_{\text{mère}}}=F$</p>
</div>

---

<h3>Choisir la verrerie</h3>

<div class="sw" data-w="facteur"></div>

{{% note %}}
Les grains jaunes représentent le soluté : il y en a autant dans la pipette que dans la fiole. Faire trouver plusieurs couples pipette / fiole donnant le même facteur (par exemple F = 10 : 5 et 50 mL, 10 et 100 mL, 25 et 250 mL, 50 et 500 mL).
{{% /note %}}

---

{{< qcm
    q=`On dilue 10 fois une solution de concentration en masse $\pu{5,0 g/L}$. Que vaut la concentration en masse de la solution fille&nbsp;?`
    a1=`$\pu{50 g/L}$`
    a2=`$\pu{5,0 g/L}$`
    a3=`$\pu{0,50 g/L}$`
    a4=`$\pu{0,050 g/L}$`
    bonne="3"
    expl=`$C_{\text{fille}} = \dfrac{C_{\text{mère}}}{F} = \dfrac{\pu{5,0 g/L}}{10} = \pu{0,50 g/L}$` >}}

---

<div class="carte methode">
<span class="ct">Exemple</span>
<p>On veut obtenir 250 mL d'une solution diluée 5 fois ($F=5$).</p>
<p class="fragment fade-up">Quel matériel choisir et comment procéder ?</p>
</div>

---

<div class="correction">
<p class="don">$V_{\text{fille}} = \pu{250 mL}$ , $F = 5$</p>
<p class="fragment fade-up">$V_{\text{mère}}=\dfrac{V_{\text{fille}}}{F}=\dfrac{\pu{250 mL}}{5} =\pu{50 mL}$</p>
<p class="fragment fade-up phrase">Il faut donc une <u>pipette jaugée de 50 mL</u><br>et une <u>fiole jaugée de 250 mL</u>.</p>
</div>

<ul style="font-size:.85em">
<li class="fragment fade-up">On prélève la solution mère avec la pipette ;</li>
<li class="fragment fade-up">on verse le contenu de la pipette dans la fiole vide ;</li>
<li class="fragment fade-up">on complète par de l'eau distillée jusqu'au trait de jauge, en pensant à agiter à la moitié.</li>
</ul>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="dosage" hidden></i>
<span class="num">05</span>
<h2>Dosage par étalonnage</h2>
<p>Déterminer une concentration inconnue</p>
</div>

---

<h3>Avec une courbe d'étalonnage</h3>

<div class="sw" data-w="etalonnage"></div>

<span class="fragment cpt"></span>
<span class="fragment cpt"></span>
<span class="fragment cpt"></span>

<p class="lien-tp">Voir le TP <a href="https://coursphychi.github.io/tpsucre.pdf" target="_blank">« Masse de sucre dans une boisson »</a></p>

{{% note %}}
Les valeurs du graphe sont des valeurs d'exemple, différentes de celles du TP. Étapes : points mesurés, courbe d'étalonnage, report de la mesure, lecture de l'abscisse.
{{% /note %}}

---

<h3>Avec une échelle de teinte</h3>

<div class="sw" data-w="teinte"></div>

<span class="fragment cpt"></span>

<p class="lien-tp">Voir le TP <a href="https://coursphychi.github.io/tpechelle.pdf" target="_blank">« Dosage du colorant d'une boisson par échelle de teinte »</a></p>

{{% note %}}
Valeurs d'exemple, différentes de celles du TP. L'échelle de teinte donne un encadrement de la concentration, pas une valeur.
{{% /note %}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<span class="num">★</span>
<h2>Bilan</h2>
<p>6 questions pour vérifier ce que l'on a retenu</p>
</div>

---

{{< qcm
    q=`Dans une eau salée, l'eau est&nbsp;:`
    a1=`le soluté`
    a2=`le solvant`
    a3=`la solution`
    bonne="2"
    expl=`Le solvant est l'espèce ultra majoritaire ; le sel est le soluté, et l'ensemble forme la solution.` >}}

---

{{< qcm
    q=`On dissout $\pu{10 g}$ de sucre pour obtenir $\pu{200 mL}$ de solution. La concentration en masse vaut&nbsp;:`
    a1=`$\pu{0,050 g/L}$`
    a2=`$\pu{20 g/L}$`
    a3=`$\pu{50 g/L}$`
    a4=`$\pu{2000 g/L}$`
    bonne="3"
    expl=`$C_m = \dfrac{m}{V} = \dfrac{\pu{10 g}}{\pu{0,200 L}} = \pu{50 g/L}$` >}}

---

{{< qcm
    q=`Dans une solution saturée, on ajoute encore du soluté. La concentration&nbsp;:`
    a1=`augmente`
    a2=`diminue`
    a3=`ne change pas`
    bonne="3"
    expl=`La concentration maximale est déjà atteinte : le soluté ajouté se dépose au fond.` >}}

---

{{< qcm
    q=`Pour réaliser une dilution précise, on utilise&nbsp;:`
    a1=`un bécher et une éprouvette`
    a2=`une balance et une fiole jaugée`
    a3=`une pipette jaugée et une fiole jaugée`
    a4=`un sabot de pesée et un bécher`
    bonne="3"
    expl=`La pipette jaugée prélève la solution mère, la fiole jaugée fixe le volume de la solution fille.` >}}

---

{{< qcm
    q=`On prélève $\pu{20 mL}$ de solution mère, versés dans une fiole de $\pu{100 mL}$ que l'on complète d'eau. Le facteur de dilution vaut&nbsp;:`
    a1=`$0,2$`
    a2=`$5$`
    a3=`$80$`
    a4=`$120$`
    bonne="2"
    expl=`$F = \dfrac{V_{\text{fiole}}}{V_{\text{pipette}}} = \dfrac{\pu{100 mL}}{\pu{20 mL}} = 5$` >}}

---

{{< qcm
    q=`Lors d'une dilution, qu'est-ce qui se conserve&nbsp;?`
    a1=`la concentration`
    a2=`le volume de la solution`
    a3=`la masse de soluté`
    a4=`la masse de solvant`
    bonne="3"
    expl=`On n'ajoute que de l'eau : tout le soluté prélevé se retrouve dans la solution fille.` >}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/solutions/">Retour au site</a>

{{< solutions-scripts >}}
