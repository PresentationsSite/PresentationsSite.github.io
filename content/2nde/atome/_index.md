+++
title = "Atome"
outputs = ["Reveal"]
deck_css = "css/atome.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « L'atome » (2nde), modernisée sur le modèle de « Son » et « Maths ».
  Style    : static/css/atome.css (feuille propre : fond de particules, ambiance par partie, cartes, votes, widgets)
  Scripts  : static/js/son/core.js (votes aux doigts, boîte à outils, ambiance par partie)
             static/js/atome/widgets.js (widgets) ; chargés par le shortcode atome-scripts
  Widgets  : <div class="sw" data-w="heroatome|zoom|noyau"></div>
             noyau accepte data-z, data-n, data-e (valeurs de départ)
  Votes    : shortcode qcm (touches 1-4 ou clic = un vote ; → = correction)
  Couleurs : <span class="cp">proton</span> · <span class="cn">neutron</span> · <span class="ce">électron</span> · <span class="cnoy">noyau</span>
  Réponses : <span class="arr">→</span> puis <span class="fragment corr">…</span> (toujours en vert)
-->

<div class="hero">
<div class="sw" data-w="heroatome"></div>
<h1>L'atome</h1>
<p class="sub">De quoi est faite la matière ?</p>
<p class="topics">taille · électrons, protons, neutrons · ions · molécules · élément chimique · écriture d'un noyau</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="taille" hidden></i>
<span class="num">01</span>
<h2>Taille de l'atome<br>et de son noyau</h2>
<p>Des ordres de grandeur vertigineux</p>
</div>

---

<div class="glass">
<p>À partir des informations données dans la vidéo qui suit, on peut déterminer l'<a href="../maths">ordre de grandeur</a> de la <span class="imp" style="color:#5fd0ff">taille d'un atome</span> et de la <span class="imp" style="color:#ffb84a">taille de son noyau</span>.</p>
<p class="fragment fade-up">Noter les informations utiles<br>et essayer de déterminer ces ordres de grandeur.</p>
</div>

---

{{< youtube-slide id="hWn0NOptFHU" ratio="16x9" >}}

---

<h3>Les ordres de grandeur</h3>

<ul>
<li>diamètre d'un cheveu <span class="arr">→</span> <span class="fragment corr">$\pu{10^{-4} m}$</span></li>
<li class="fragment fade-up">diamètre d'un <span class="ce">atome</span> <span class="arr">→</span> <span class="fragment corr">$\pu{10^{-10} m}$</span></li>
<li class="fragment fade-up">diamètre d'un <span class="cnoy">noyau</span> <span class="arr">→</span> <span class="fragment corr">$\pu{10^{-15} m}$</span></li>
</ul>

---

En utilisant des unités plus adaptées<br>grâce aux bons <a href="../maths">sous-multiples</a> :

<ul>
<li class="fragment fade-up">taille d'un <span class="ce">atome</span> <span class="arr">→</span> <span class="fragment corr">$\pu{0,1 nm}$</span></li>
<li class="fragment fade-up">taille d'un <span class="cnoy">noyau</span> <span class="arr">→</span> <span class="fragment corr">$\pu{1 fm}$</span></li>
</ul>

---

<h3>Plonger dans un atome</h3>

<div class="sw" data-w="zoom"></div>

{{%note%}}
Faire glisser le curseur (ou « Zoom automatique ») : on part d'un atome de carbone (nuage électronique, 6 électrons) et on zoome jusqu'à son noyau (6 protons, 6 neutrons). Le grossissement final est d'environ 20 000 : le noyau n'apparaît qu'au tout dernier moment, sous forme d'un point lumineux puis de ses nucléons.
{{%/note%}}

---

{{< qcm
    q=`Si le noyau d'un atome avait la taille d'une bille (1 cm),<br>quelle serait la taille de l'atome&nbsp;?`
    a1=`1 m`
    a2=`100 m`
    a3=`1 km`
    a4=`1 000 km`
    bonne="3"
    expl=`L'atome est environ 100 000 fois plus grand que son noyau : 1 cm × 100 000 = 100 000 cm = 1 km.` >}}

---

<div class="rcard b">
<p>L'atome est <span class="imp">100 000 fois</span> plus grand que son noyau :</p>
<p class="fragment fade-up">c'est essentiellement du <span class="imp">vide</span>&nbsp;!</p>
</div>

---

{{< youtube-slide id="7WhRJV_bAiE" ratio="16x9" >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="modele" hidden></i>
<span class="num">02</span>
<h2>Modèle de l'atome</h2>
<p>Un nuage d'électrons autour d'un noyau</p>
</div>

---

{{< slide background-image="/atpres.png" background-size="contain" background-transition="concave" >}}

<p class="sur-image">L'atome est constitué d'un <span class="fragment ce">nuage électronique</span><br>entourant son <span class="fragment cnoy">noyau</span>.</p>
<br><br><br><br><br><br><br>

<p class="fragment fade-up sur-image">Le <span class="ce">nuage électronique</span> est entièrement<br>responsable de la <span class="fragment imp">taille</span> de l'atome.</p>

---

<div class="glass">
<p>Le nuage électronique est constitué <span class="fragment ce">d'électrons</span>,<br>particules élémentaires ponctuelles<br>portant une charge <span class="fragment ce">négative</span>.</p>
</div>

---

{{< slide background-image="/noypres.png" background-size="contain" background-transition="concave" >}}

<p class="sur-image">Le noyau est composé <span class="fragment cp">de protons</span>,<br>particules portant une charge <span class="fragment cp">positive</span>,<br>et de <span class="fragment cn">neutrons</span>, particules de charge <span class="fragment cn">nulle</span>.</p>
<p class="fragment fade-up sur-image">Protons et neutrons sont des <span class="fragment cnoy">nucléons</span>.</p>
<br><br><br><br><br><br><br>

---

<h3>Carte d'identité des particules</h3>

<table class="part">
<thead><tr><th>Particule</th><th>Charge</th><th>Masse</th></tr></thead>
<tbody>
<tr class="e"><td>électron</td><td>$\pu{-1,6E-19 C}$</td><td>$\pu{9,1E-31 kg}$</td></tr>
<tr class="p fragment fade-up"><td>proton</td><td>$\pu{+1,6E-19 C}$</td><td>$\pu{1,7E-27 kg}$</td></tr>
<tr class="n fragment fade-up"><td>neutron</td><td>$\pu{0 C}$</td><td>$\pu{1,7E-27 kg}$</td></tr>
</tbody>
</table>

<p class="fragment fade-up"><span class="ask">Que peut-on remarquer ?</span></p>

---

<div class="carte methode">
<span class="ct">Les charges</span>
<p class="fragment fade-up">La charge d'un <span class="cp">proton</span> est exactement <span class="imp">opposée</span> à celle d'un <span class="ce">électron</span>.</p>
<p class="fragment fade-up">Or un atome est électriquement <span class="cn">neutre</span> :<br>il y a donc dans un atome <b>autant <span class="ce">d'électrons</span> que de <span class="cp">protons</span></b>.</p>
</div>

---

<div class="carte savoir">
<span class="ct">Les masses</span>
<p class="fragment fade-up">Les <span class="cp">protons</span> et les <span class="cn">neutrons</span> ont quasiment la même masse,<br>environ <span class="imp">2 000 fois</span> plus grande que celle d'un <span class="ce">électron</span>.</p>
<p class="fragment fade-up">Le <span class="cnoy">noyau</span> porte donc la quasi-totalité de la <span class="imp">masse</span> de l'atome.</p>
</div>

---

{{< qcm
    q=`Où se trouve l'essentiel de la masse d'un atome&nbsp;?`
    a1=`dans le nuage électronique`
    a2=`dans le noyau`
    a3=`répartie à parts égales`
    a4=`dans le vide entre noyau et électrons`
    bonne="2"
    expl=`Un nucléon est environ 2 000 fois plus lourd qu'un électron : presque toute la masse est dans le noyau, qui est pourtant minuscule.` >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="ions" hidden></i>
<span class="num">03</span>
<h2>Ions</h2>
<p>Quand les électrons changent de nombre</p>
</div>

---

<div class="glass">
<p>Un <span class="imp">ion</span> est un atome ou un assemblage d'atomes<br>qui a <span class="fragment imp">gagné</span> ou <span class="fragment imp">perdu</span> un ou plusieurs <span class="fragment ce">électrons</span>.</p>
</div>

---

Comme les atomes et les molécules sont<br>électriquement <span class="cn">neutres</span>, les ions sont <span class="imp">chargés</span> :

<ul>
<li class="fragment fade-up"><span class="ce">négativement</span> pour les <b class="ce">anions</b>, qui ont <b>gagné</b> des électrons ;</li>
<li class="fragment fade-up"><span class="cp">positivement</span> pour les <b class="cp">cations</b>, qui ont <b>perdu</b> des électrons.</li>
</ul>

---

{{< qcm
    q=`Un atome de sodium $\ce{Na}$ perd un électron.<br>Que devient-il&nbsp;?`
    a1=`l'ion $\ce{Na+}$`
    a2=`l'ion $\ce{Na-}$`
    a3=`un atome de néon $\ce{Ne}$`
    a4=`un atome de magnésium $\ce{Mg}$`
    bonne="1"
    expl=`Il a perdu une charge négative : il devient le cation $\ce{Na+}$. Son noyau, lui, n'a pas changé : c'est toujours du sodium.` >}}

---

{{< qcm
    q=`Un atome de chlore $\ce{Cl}$ gagne un électron.<br>Que devient-il&nbsp;?`
    a1=`l'ion $\ce{Cl+}$`
    a2=`l'ion $\ce{Cl-}$`
    a3=`un atome d'argon $\ce{Ar}$`
    a4=`un atome de soufre $\ce{S}$`
    bonne="2"
    expl=`Il a gagné une charge négative : il devient l'anion chlorure $\ce{Cl-}$.` >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="molecules" hidden></i>
<span class="num">04</span>
<h2>Molécules</h2>
<p>Des atomes liés entre eux</p>
</div>

---

<div class="glass">
<p>Une <span class="imp">molécule</span> est une entité électriquement neutre<br>comprenant plus d'un atome.</p>
<p class="fragment fade-up">Exemple : le saccharose $\ce{C12H22O11}$</p>
</div>

---

{{< slide background-image="/saccharose.png" background-size="contain" background-transition="concave" >}}

---

{{< slide background-image="/sachareal.png" background-size="contain" background-transition="concave" >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="element" hidden></i>
<span class="num">05</span>
<h2>L'élément chimique</h2>
<p>L'identité de l'atome est dans son noyau</p>
</div>

---

<p class="imp">Le noyau renferme l'identité de l'atome :</p>

<ul>
<li class="fragment fade-up">son <span class="cnoy">nombre de nucléons</span>,<br>noté <span class="cnoy">$A$</span>, permet de déterminer approximativement sa masse ;<br><span class="mut">on appelle aussi $A$ le « nombre de masse ».</span></li>
<li class="fragment fade-up">son <span class="cp">nombre de protons</span>,<br>noté <span class="cp">$Z$</span> et appelé <span class="cp">numéro atomique</span>, conditionne le nombre d'électrons et ainsi toutes ses propriétés chimiques.</li>
</ul>

---

<div class="rcard r">
<p>À un numéro atomique $Z$ correspond un <span class="imp">symbole chimique</span> unique :<br>une majuscule, parfois suivie d'une minuscule.</p>
<p class="fragment fade-up">Il désigne l'<span class="imp">élément chimique</span>.</p>
</div>

---

{{< youtube-slide id="dyoVw-bjsU8" ratio="16x9" >}}

{{%note%}}
si pas le temps
évoque à la fin la raison du sang bleu de certaines bestioles
{{%/note%}}

---

{{< youtube-slide id="p6ek7RhZXv8" ratio="16x9" >}}

{{%note%}}
si du temps (mais faut quand même accélérer certaines phases)
Passage par le complexe en plus
{{%/note%}}

---

<img class="halo-img" src="/cyclecuivre.png" alt="Cycle du cuivre : Cu, Cu²⁺, Cu(OH)₂, CuO, Cu(NH₃)₄²⁺">

---

<div class="glass">
<p>Le cuivre n'a jamais disparu :<br>la preuve, on le retrouve à la fin.</p>
<p class="fragment fade-up">Jamais son <span class="cnoy">noyau</span> n'est modifié par les transformations chimiques : seul son <span class="ce">nuage électronique</span> l'est.</p>
<p class="fragment fade-up">L'identité de l'élément cuivre est gardée en son cœur,<br>dans les <span class="cp">29 protons</span> de son noyau.</p>
</div>

---

{{< slide background-image="/alchimiste.png" background-size="contain" background-transition="concave" >}}

<p class="sur-image">Le rêve des alchimistes de transformer<br>le plomb en or était donc voué à l'échec.</p>

<p class="fragment fade-up sur-image">Aucune réaction chimique ne pourra jamais modifier un élément.<br>Seules les réactions nucléaires (beaucoup plus énergétiques) le peuvent.</p>

---

Tous les éléments connus sont répertoriés<br>dans le <span class="imp">tableau périodique des éléments</span>.

<img src="/mendeleiev.png" style="width:36%; border-radius:20px">

<p class="fragment fade-up">La première version du tableau a été conçue<br>par le chimiste russe Mendeleïev en 1869.</p>

---


{{< slide  background-image="https://upload.wikimedia.org/wikipedia/commons/b/bb/Mendeleev%27s_1869_periodic_table.png" background-size="contain" background-transition="concave">}}

---

{{< slide background-image="/tabpersimple.png" background-size="contain" background-transition="none" >}}

---

{{< slide background-image="/tabperetat.png" background-size="contain" background-transition="none" >}}

---

{{< slide background-image="/tabperbloc.png" background-size="contain" background-transition="none" >}}

---

<div class="glass">
<p>Le tableau contient aujourd'hui <span class="imp">118 éléments</span>.</p>
<p class="fragment fade-up">À partir du bismuth $\ce{Bi}$ ($Z = 83$),<br>ils sont tous <span class="imp">radioactifs</span> (instables).</p>
</div>

---

{{< slide background-image="/tabperrad.png" background-size="contain" background-transition="concave" >}}

---

{{< slide background-image="/tabpertot.png" background-size="contain" background-transition="concave" >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="ecriture" hidden></i>
<span class="num">06</span>
<h2>Écriture conventionnelle<br>d'un noyau</h2>
<p>Tout dire en un symbole</p>
</div>

---

<h3>L'écriture conventionnelle d'un noyau</h3>

<div class="azx-sc">
<svg class="azx-fl" viewBox="0 0 820 420" aria-hidden="true">
<defs>
<marker id="pointe-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#ffb84a"/></marker>
<marker id="pointe-z" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#ff7b85"/></marker>
<marker id="pointe-x" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#ffffff"/></marker>
</defs>
<path class="fragment" data-fragment-index="1" d="M262 88 C 312 88, 336 112, 360 138" stroke="#ffb84a" marker-end="url(#pointe-a)"/>
<path class="fragment" data-fragment-index="2" d="M262 316 C 312 316, 336 296, 360 276" stroke="#ff7b85" marker-end="url(#pointe-z)"/>
<path class="fragment" data-fragment-index="3" d="M590 262 C 566 262, 550 246, 534 230" stroke="#ffffff" marker-end="url(#pointe-x)"/>
</svg>
<div class="azx-carte"><span class="a">A</span><span class="z">Z</span><span class="x">X</span></div>
<div class="azx-lab l1 fragment" data-fragment-index="1"><b class="cnoy">nombre de masse</b><br>= nombre de <span class="cnoy">nucléons</span></div>
<div class="azx-lab l2 fragment" data-fragment-index="2"><b class="cp">numéro atomique</b><br>= nombre de <span class="cp">protons</span></div>
<div class="azx-lab l3 fragment" data-fragment-index="3"><b>symbole chimique</b><br><span class="mut">(une majuscule, parfois suivie d'une minuscule)</span></div>
</div>

---

<div class="carte savoir">
<span class="ct">Remarque</span>
<p>Comme le numéro atomique n'est associé qu'à un unique symbole chimique, on peut se passer de $Z$ pour déterminer la composition du noyau.</p>
</div>

---

<span class="ask">Comment obtenir le nombre de neutrons $N$<br>si on connaît $Z$ et $A$ ?</span>

<p class="fragment fade-up"><span class="big">N = A − Z</span></p>

---

<h3>Composer un noyau, jouer avec les électrons</h3>

<div class="sw" data-w="noyau" data-z="6" data-n="6" data-e="6"></div>

{{%note%}}
Faire varier Z : l'élément change (nom, symbole) et le nombre de neutrons se règle sur l'isotope le plus abondant ; puis faire varier N : le symbole ne change pas, seul A change (isotopes, par exemple carbone 12 et carbone 14). Avec les boutons − et + des électrons, on fabrique des ions (Na⁺ en retirant un électron au sodium, Cl⁻ en en ajoutant un au chlore) : la charge apparaît dans l'écriture. Le dessin n'est pas à l'échelle : le noyau est en réalité 100 000 fois plus petit que le nuage.
{{%/note%}}

---

<h3>Petits exercices (1/2)</h3>

<p><span class="ask">Donner la composition de chacun de ces noyaux :</span></p>

<ul style="font-size:.85em">
<li class="fragment fade-up">$\ce{^{15}_{7}N}$ <span class="arr">→</span> <span class="fragment corr">$Z = 7$ : 7 protons<br>$N = 15 - 7 = 8$ neutrons</span></li>
<li class="fragment fade-up">$\ce{^{1}H}$ <span class="arr">→</span> <span class="fragment corr">$Z = 1$ : 1 proton<br>$N = 1 - 1 = 0$ neutron</span></li>
<li class="fragment fade-up">$\ce{^{63}Cu}$ <span class="arr">→</span> <span class="fragment corr">$Z = 29$ : 29 protons<br>$N = 63 - 29 = 34$ neutrons</span></li>
</ul>

---

<h3>Petits exercices (2/2)</h3>

<p><span class="ask">Donner l'écriture conventionnelle<br>de chacun de ces noyaux :</span></p>

<ul style="font-size:.85em">
<li class="fragment fade-up">6 protons et 8 neutrons <span class="arr">→</span> <span class="fragment corr">$Z = 6$ : carbone<br>$A = 6 + 8 = 14$ : $\ce{^{14}_{6}C}$ (carbone 14)</span></li>
<li class="fragment fade-up">79 protons et 118 neutrons <span class="arr">→</span> <span class="fragment corr">$Z = 79$ : or<br>$A = 79 + 118 = 197$ : $\ce{^{197}_{79}Au}$ (or 197)</span></li>
</ul>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<span class="num">★</span>
<h2>Bilan</h2>
<p>5 questions pour vérifier ce que l'on a retenu</p>
</div>

---

<blockquote class="cit">Les protons donnent<br>à l'élément son identité,<br>et les électrons sa personnalité.</blockquote>

---

{{< qcm
    q=`L'ordre de grandeur du diamètre d'un atome est&nbsp;:`
    a1=`$\pu{10^{-5} m}$`
    a2=`$\pu{10^{-10} m}$`
    a3=`$\pu{10^{-15} m}$`
    a4=`$\pu{10^{-20} m}$`
    bonne="2"
    expl=`Un atome mesure environ $\pu{0,1 nm} = \pu{10^{-10} m}$ ; son noyau environ $\pu{10^{-15} m}$.` >}}

---

{{< qcm
    q=`Le noyau $\ce{^{56}_{26}Fe}$ contient&nbsp;:`
    a1=`26 protons et 30 neutrons`
    a2=`26 protons et 56 neutrons`
    a3=`56 protons et 26 neutrons`
    a4=`30 protons et 26 neutrons`
    bonne="1"
    expl=`$Z = 26$ protons et $N = A - Z = 56 - 26 = 30$ neutrons.` >}}

---

{{< qcm
    q=`Combien d'électrons possède l'ion oxyde $\ce{O^{2-}}$ ($Z = 8$)&nbsp;?`
    a1=`6`
    a2=`8`
    a3=`10`
    a4=`16`
    bonne="3"
    expl=`L'atome d'oxygène a 8 électrons ; l'ion $\ce{O^{2-}}$ en a gagné 2 : il en a 10.` >}}

---

{{< qcm
    q=`Ce qui définit un élément chimique, c'est&nbsp;:`
    a1=`son nombre de neutrons`
    a2=`son nombre de protons $Z$`
    a3=`son nombre d'électrons`
    a4=`son nombre de nucléons $A$`
    bonne="2"
    expl=`Le numéro atomique $Z$ (nombre de protons) fixe l'élément : $\ce{^{12}C}$ et $\ce{^{14}C}$ sont tous deux du carbone.` >}}

---

{{< qcm
    q=`Lors d'une transformation chimique, qu'est-ce qui peut changer&nbsp;?`
    a1=`le noyau des atomes`
    a2=`le nombre de protons`
    a3=`le nuage électronique`
    a4=`l'élément chimique`
    bonne="3"
    expl=`Seul le nuage électronique est modifié : les noyaux, et donc les éléments, se conservent.` >}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/atome/">Retour au site</a>

{{< atome-scripts >}}
