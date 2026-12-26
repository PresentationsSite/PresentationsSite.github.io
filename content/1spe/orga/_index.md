+++
title = "Entités organiques"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo. Noms : préfixe en vert, radical en bleu, suffixe en rouge.
  Dessins : static/orga/ · Animations : static/js/premiere/orga.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "orga" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/orga/hero.svg" alt="Deux molécules organiques et un spectre infrarouge">
<h1>Entités organiques</h1>
<p class="sub">Les construire, les nommer, les reconnaître</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/orga/p-mol.svg" alt="Modèle moléculaire">
<span class="num">1</span>
<h2>Un jeu de construction</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Combien de liaisons un atome de carbone <span class="nb">forme-t-il&nbsp;?</span>`
    a1=`deux`
    a2=`trois`
    a3=`quatre`
    a4=`cela dépend de la molécule`
    bonne="3"
    expl=`Il a quatre électrons de valence, et il lui en manque quatre pour en avoir huit autour de lui, comme le néon.` >}}

{{%note%}}
Lien avec le schéma de Lewis. Une double liaison compte pour deux.
{{%/note%}}

---

<div><img class="dessin" style="width:960px" src="/orga/quatre.svg" alt="Méthane, éthane et éthanol : quatre liaisons par carbone"></div>
<p class="fragment fade-up">Une entité <span class="imp">organique</span> est construite sur un squelette<br>d'atomes de <b>carbone</b>, liés à des atomes H, souvent O, N…</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Le silicium forme aussi quatre liaisons. Pourquoi ne <span class="nb">trouve-t-on</span> pas de longues chaînes <span class="nb">d'atomes de silicium&nbsp;?</span>`
    a1=`le silicium est trop rare`
    a2=`la liaison $\ce{Si-Si}$ est plus fragile`
    a3=`le silicium est un métal`
    a4=`les atomes de silicium se repoussent`
    bonne="2"
    expl=`Le silicium est pourtant bien plus abondant que le carbone dans la croûte terrestre.` >}}

---

<div><img class="dessin" style="width:900px" src="/orga/energies.svg" alt="Énergies de liaison C–C, Si–Si, N–N et O–O"></div>

{{%note%}}
Pour les curieux. Petit atome, liaison courte ; pas de doublet non liant qui repousse ceux du voisin, contrairement à N et O.
{{%/note%}}

---

<h3>Écrire une molécule</h3>
<div><img class="dessin" style="width:1040px" src="/orga/ecritures.svg" alt="Formule brute, développée, semi-développée et modèle 3D de l’éthanol"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Deux flacons portent la même formule brute $\ce{C2H6O}$. Contiennent-ils <span class="nb">la même espèce&nbsp;?</span>`
    a1=`oui, forcément`
    a2=`oui, s'ils sont à la même température`
    a3=`pas forcément`
    a4=`non, c'est impossible`
    bonne="3"
    expl=`Les mêmes atomes peuvent être liés autrement.` >}}

---

<div><img class="dessin" style="width:960px" src="/orga/isomeres.svg" alt="L’éthanol et le méthoxyméthane"></div>
<p class="fragment fade-up">Des <span class="imp">isomères</span> ont la même formule brute,<br>mais leurs atomes sont liés <b>autrement</b>.</p>

{{%note%}}
Du grec isos, « même », et meros, « partie ». Au sens strict, ce sont des isomères de constitution : seul l'enchaînement des atomes change. Deux isomères sont deux espèces différentes : l'éthanol bout à 78 °C, le méthoxyméthane à −24 °C.
{{%/note%}}

---

<div class="sw" data-w="atelier"></div>

{{%note%}}
Défi en classe : trouver les 3 molécules C5H12, puis les 4 alcools C4H10O. Vérifier qu'une chaîne coudée redonne le même nom.
{{%/note%}}

---

<h3>Combien d'isomères&nbsp;?</h3>
<p><span class="imp">Alcane</span>&nbsp;: molécule faite seulement de C et de H,<br>avec des liaisons simples et sans cycle.</p>
<table class="or-t">
<tr><th>Alcane</th><td>$\ce{C4H10}$</td><td>$\ce{C5H12}$</td><td>$\ce{C6H14}$</td><td>$\ce{C10H22}$</td><td>$\ce{C20H42}$</td></tr>
<tr><th>Isomères</th><td>2</td><td>3</td><td>5</td><td>75</td><td>366&nbsp;319</td></tr>
</table>

---

<h3>Le squelette carboné</h3>
<div><img class="dessin" style="width:760px" src="/orga/squelettes.svg" alt="Squelettes linéaire, ramifié, cyclique, insaturé"></div>
<p class="fragment fade-up"><span class="imp">Saturé</span>&nbsp;: uniquement des liaisons simples entre les carbones.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/orga/p-fam.svg" alt="Groupe carboxyle">
<span class="num">2</span>
<h2>Groupes caractéristiques</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Le propane bout à −42&nbsp;°C. On remplace un H par un groupe $\ce{-OH}$. La température <span class="nb">d'ébullition devient…</span>`
    a1=`−60&nbsp;°C`
    a2=`−40&nbsp;°C`
    a3=`0&nbsp;°C`
    a4=`97&nbsp;°C`
    bonne="4"
    expl=`Un seul atome d'oxygène suffit&nbsp;: les molécules forment des ponts hydrogène.` >}}

---

<div><img class="dessin" style="width:900px" src="/orga/bouts.svg" alt="Températures d’ébullition de cinq molécules à trois carbones"></div>

---

<h3>Groupe et famille</h3>
<ul>
<li class="fragment fade-up">Un <span class="imp">groupe caractéristique</span> est un groupe d'atomes qui donne à la molécule des propriétés particulières.</li>
<li class="fragment fade-up">Les molécules qui portent le même groupe forment une <span class="imp">famille</span>.</li>
</ul>

---

<div><img class="dessin" style="width:940px" src="/orga/familles.svg" alt="Alcool, aldéhyde, cétone, acide carboxylique"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`À quelle famille appartient <span class="nb">cette molécule&nbsp;?</span>`
    a1=`alcool`
    a2=`aldéhyde`
    a3=`cétone`
    a4=`acide carboxylique`
    img="/orga/q-fam.svg" alt="CH3–CH2–CHO"
    bonne="2"
    expl=`$\ce{C=O}$ en bout de chaîne&nbsp;: son carbone porte un hydrogène.` >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Et <span class="nb">celle-ci&nbsp;?</span>`
    a1=`alcool`
    a2=`cétone`
    a3=`alcool et cétone`
    a4=`acide carboxylique`
    img="/orga/q-fam2.svg" alt="CH3–CH2–COOH"
    bonne="4"
    expl=`$\ce{=O}$ et $\ce{-OH}$ sur le <b>même</b> carbone&nbsp;: un seul groupe, le groupe carboxyle.` >}}

---

<div><img class="dessin" style="width:1040px" src="/orga/poly.svg" alt="Acide lactique et acide citrique"></div>
<p class="fragment fade-up">Plusieurs groupes caractéristiques&nbsp;: molécule <span class="imp">polyfonctionnelle</span>.</p>

---

<h3>Du vin au vinaigre</h3>
<div><img class="dessin" style="width:1040px" src="/orga/vinaigre.svg" alt="Éthanol, éthanal, acide éthanoïque"></div>
<p class="fragment fade-up">$\ce{C2H6O = C2H4O + 2H+ + 2e-}$</p>
<p class="fragment fade-up">L'alcool cède des électrons&nbsp;: c'est une <span class="imp">oxydation</span>.</p>

{{%note%}}
Le dioxygène de l'air est l'oxydant ; des bactéries catalysent la transformation.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/orga/p-nom.svg" alt="Butan-2-ol">
<span class="num">3</span>
<h2>Nommer</h2>
</div>

---

<div><img class="dessin" style="width:860px" src="/orga/nom.svg" alt="3-éthylpentan-2-one : préfixe, radical, suffixe"></div>

---

<h3>Les trois morceaux du nom</h3>
<table class="or-t">
<tr><th>Carbones</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr>
<tr><th><b class="or-r">Radical</b></th><td><b class="or-r">méthan</b></td><td><b class="or-r">éthan</b></td><td><b class="or-r">propan</b></td><td><b class="or-r">butan</b></td><td><b class="or-r">pentan</b></td><td><b class="or-r">hexan</b></td></tr>
</table>
<table class="or-t">
<tr><th>Famille</th><td>alcane</td><td>alcool</td><td>aldéhyde</td><td>cétone</td><td>acide carbox.</td></tr>
<tr><th><b class="or-s">Suffixe</b></th><td><b class="or-s">-e</b></td><td><b class="or-s">-ol</b></td><td><b class="or-s">-al</b></td><td><b class="or-s">-one</b></td><td><b class="or-s">acide …-oïque</b></td></tr>
</table>
<table class="or-t">
<tr><th>Branche</th><td>$\ce{-CH3}$</td><td>$\ce{-CH2-CH3}$</td></tr>
<tr><th><b class="or-p">Préfixe</b></th><td><b class="or-p">méthyl</b></td><td><b class="or-p">éthyl</b></td></tr>
</table>

---

{{< qcm-ciel tag="À votre avis"
    q=`Combien de carbones compte la <span class="nb">chaîne principale&nbsp;?</span>`
    a1=`4`
    a2=`6`
    a3=`7`
    a4=`8`
    img="/orga/q-chaine.svg" alt="Molécule dont la chaîne principale est coudée"
    bonne="3"
    expl=`La plus longue chaîne tourne&nbsp;: ce n'est pas la ligne la plus droite. La molécule est <span class="nb">le 3-méthylheptane.</span>` >}}

---

<div class="sw" data-w="nommer"></div>

{{%note%}}
Faire deviner chaque étape avant de cliquer. Molécule 1 : la chaîne principale est coudée. Molécule 2 : l'acide, numéroté depuis le groupe. Molécule 3 : sans groupe caractéristique. Molécule 4 : cétone.
{{%/note%}}

---

<h3>Dans quel sens numéroter&nbsp;?</h3>
<div><img class="dessin" style="width:1000px" src="/orga/sens.svg" alt="hexan-5-ol, incorrect, et hexan-2-ol, correct"></div>
<p class="fragment fade-up">Depuis le bout le plus proche du <span class="imp">groupe caractéristique</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Quel est le nom de <span class="nb">cette molécule&nbsp;?</span>`
    a1=`2-méthylpentan-4-one`
    a2=`4-méthylpentan-2-one`
    a3=`4-méthylpentan-2-ol`
    a4=`méthylpentanone`
    img="/orga/q-nom.svg" alt="CH3–CO–CH2–CH(CH3)–CH3"
    bonne="2"
    expl=`Le groupe reçoit le plus petit numéro&nbsp;: 2. La branche est alors sur le&nbsp;4.` >}}

---

<h3>Faut-il écrire le numéro&nbsp;?</h3>
<ul>
<li class="fragment fade-up"><b>Propan-1-ol</b>, <b>propan-2-ol</b>&nbsp;: oui, ce sont deux espèces différentes.</li>
<li class="fragment fade-up"><b>Propanal</b>, <b>acide propanoïque</b>&nbsp;: non, le carbone du groupe est toujours au bout, il porte le numéro&nbsp;1.</li>
<li class="fragment fade-up"><b>Propanone</b>&nbsp;: non, une seule position est possible.</li>
</ul>

---

<h3>Du nom à la formule</h3>
<div><img class="dessin" style="width:900px" src="/orga/inverse.svg" alt="Dessiner l’acide 2-méthylpropanoïque en quatre étapes"></div>

---

<div class="sw" data-w="dessiner"></div>

{{%note%}}
Un élève au tableau. Tant que la molécule n'est pas la bonne, l'animation indique le nom de celle qui est dessinée.
{{%/note%}}

---

<p class="ask">Le «&nbsp;2-éthylpropan-1-ol&nbsp;» porte mal son nom.<br>Quel est son vrai nom&nbsp;?</p>
<p class="fragment fade-up">$\ce{HO-CH2-CH(CH3)-CH2-CH3}$</p>
<p class="fragment fade-up">La plus longue chaîne compte 4&nbsp;carbones&nbsp;: <span class="corr">2-méthylbutan-1-ol</span>.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/orga/p-ir.svg" alt="Spectre infrarouge">
<span class="num">4</span>
<h2>Spectroscopie infrarouge</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Deux atomes liés se comportent comme deux masses reliées par un ressort. Laquelle de ces liaisons vibre <span class="nb">le plus vite&nbsp;?</span>`
    a1=`$\ce{C-O}$`
    a2=`$\ce{C=O}$`
    a3=`$\ce{O-H}$`
    a4=`toutes au même rythme`
    bonne="3"
    expl=`L'hydrogène est très léger&nbsp;: une petite masse oscille vite.` >}}

{{%note%}}
On peut montrer deux oscillateurs masse-ressort de masses différentes.
{{%/note%}}

---

<div><img class="dessin" style="width:1040px" src="/orga/ressorts.svg" alt="Rythme de vibration de C–O, C=O et C–H"></div>
<p class="fragment fade-up">Ressort raide, atomes légers&nbsp;: vibration <span class="imp">rapide</span>.</p>

---

<div><img class="dessin" style="width:980px" src="/orga/balancoire.svg" alt="Pousser une balançoire trop lentement, au bon rythme, trop vite"></div>
<p class="fragment fade-up">Un rayonnement infrarouge fait vibrer une liaison<br>s'il oscille <span class="imp">au rythme propre</span> de cette liaison.</p>

---

<div class="sw" data-w="vibre"></div>

{{%note%}}
Balayer O–H, puis C–O, puis C=O : le spectre se construit bande après bande. Demander à chaque fois de prévoir la position.
{{%/note%}}

---

{{< slide background-video="/co2vib4.mp4" background-video-loop="true" background-video-muted="true" background-size="contain" background="#fff" >}}

<p class="or-co2">Les 4 modes de vibration de la molécule de $\ce{CO2}$<br><a href="https://ir.cheminfo.org">Simuler un spectre et visualiser les vibrations</a></p>

{{%note%}}
Seules les vibrations qui déplacent le barycentre des charges partielles absorbent l'infrarouge : l'élongation symétrique du CO2 est invisible. N2 et O2 n'absorbent pas : ils ne contribuent pas à l'effet de serre.
{{%/note%}}

---

{{< youtube-slide id="qFsmnTmS2sg" ratio="4x3" start="67" >}}

{{%note%}}
Juste pour les curieux. Lien vers la vidéo : https://archive.org/details/vibration_of_molecules
{{%/note%}}

---

{{< youtube-slide id="DDTIJgIh86E" ratio="4x3" >}}

---

<h3>Le spectre</h3>
<p>On trace la <span class="imp">transmittance</span> (en %)<br>en fonction du <span class="imp">nombre d'onde</span> $\sigma$ (en $\pu{cm^-1}$).</p>
<ul>
<li class="fragment fade-up">Transmittance faible&nbsp;: forte absorption. Une bande est un <b>creux</b>.</li>
<li class="fragment fade-up">Le nombre d'onde est l'inverse de la longueur d'onde&nbsp;: $\sigma = \dfrac{1}{\lambda}$.</li>
</ul>

---

<div><img class="dessin" style="width:900px" src="/orga/zones.svg" alt="Les zones d’un spectre infrarouge"></div>
<p class="fragment fade-up">L'axe des nombres d'onde est orienté vers la <span class="imp">gauche</span>&nbsp;!</p>

---

<h3>Valeurs de référence</h3>
<div><img class="dessin" style="width:980px" src="/orga/bandes.svg" alt="Position des principales bandes d’absorption"></div>

{{%note%}}
Ces valeurs sont toujours fournies.
{{%/note%}}

---

<div class="sw" data-w="spectre"></div>

{{%note%}}
Spectres simulés d'après les positions réelles des bandes. Le spectre précédent reste en pointillés : comparer propan-2-ol et propanone, puis propanone et butanal.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Pourquoi la bande $\ce{O-H}$ d'un alcool liquide <span class="nb">est-elle si large&nbsp;?</span>`
    a1=`la liaison $\ce{O-H}$ est très longue`
    a2=`il y a beaucoup d'atomes H`
    a3=`les ponts hydrogène, tous différents, modifient son rythme`
    a4=`l'appareil manque de précision`
    bonne="3"
    expl=`Dans un gaz, où les molécules sont isolées, la bande est fine.` >}}

---

<div><img class="dessin" style="width:980px" src="/orga/libre.svg" alt="Bande O–H fine d’un gaz, large d’un liquide"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Quelle espèce peut avoir <span class="nb">ce spectre&nbsp;?</span>`
    a1=`propan-2-ol`
    a2=`propanone`
    a3=`acide propanoïque`
    a4=`hexane`
    img="/orga/q-ir1.svg" alt="Spectre infrarouge d’un alcool"
    bonne="1"
    expl=`Large bande $\ce{O-H}$ vers 3350&nbsp;cm<sup>−1</sup>, aucune bande $\ce{C=O}$ vers 1700&nbsp;cm<sup>−1</sup>.` >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Et <span class="nb">celui-ci&nbsp;?</span>`
    a1=`éthanol`
    a2=`propanone`
    a3=`éthanal`
    a4=`acide éthanoïque`
    img="/orga/q-ir2.svg" alt="Spectre infrarouge d’un acide carboxylique"
    bonne="4"
    expl=`Bande $\ce{O-H}$ très large, de 2500 à 3300&nbsp;cm<sup>−1</sup>, et bande $\ce{C=O}$ vers 1700&nbsp;cm<sup>−1</sup>.` >}}

---

{{< youtube-slide id="U0Hu3-J0igE" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

{{< qcm-ciel
    q=`Quelle est la formule brute de $\ce{CH3-CH(CH3)-CH2-OH}$<span class="nb">&nbsp;?</span>`
    a1=`$\ce{C4H9O}$`
    a2=`$\ce{C4H10O}$`
    a3=`$\ce{C3H8O}$`
    a4=`$\ce{C4H8O}$`
    bonne="2"
    expl=`$3 + 1 + 3 + 2 + 1 = 10$ atomes d'hydrogène.` >}}

---

{{< qcm-ciel
    q=`Un squelette carboné est saturé s'il…`
    a1=`n'est pas ramifié`
    a2=`ne porte pas d'oxygène`
    a3=`n'a que des liaisons simples entre carbones`
    a4=`compte plus de dix carbones`
    bonne="3"
    expl=`Il porte alors autant d'hydrogènes que possible.` >}}

---

{{< qcm-ciel
    q=`Qu'ont en commun les aldéhydes <span class="nb">et les cétones&nbsp;?</span>`
    a1=`le groupe hydroxyle`
    a2=`le groupe carbonyle`
    a3=`le groupe carboxyle`
    a4=`rien`
    bonne="2"
    expl=`$\ce{C=O}$ en bout de chaîne pour l'aldéhyde, entre deux carbones pour la cétone.` >}}

---

{{< qcm-ciel
    q=`Quelle molécule est un <span class="nb">acide carboxylique&nbsp;?</span>`
    a1=`$\ce{CH3-CH2-OH}$`
    a2=`$\ce{CH3-CO-CH3}$`
    a3=`$\ce{CH3-CHO}$`
    a4=`$\ce{CH3-COOH}$`
    bonne="4"
    expl=`C'est l'acide éthanoïque, celui du vinaigre.` >}}

---

{{< qcm-ciel
    q=`$\ce{CH3-CH2-CH(OH)-CH3}$ est le…`
    a1=`butan-3-ol`
    a2=`butan-2-ol`
    a3=`butan-2-one`
    a4=`propan-2-ol`
    bonne="2"
    expl=`On numérote depuis le bout le plus proche du groupe.` >}}

---

{{< qcm-ciel
    q=`Quelle est la formule du <span class="nb">2-méthylpropanal&nbsp;?</span>`
    a1=`$\ce{CH3-CH(CH3)-CHO}$`
    a2=`$\ce{CH3-CO-CH3}$`
    a3=`$\ce{CH3-CH2-CH2-CHO}$`
    a4=`$\ce{CH3-CH(CH3)-CH2-OH}$`
    bonne="1"
    expl=`Trois carbones dans la chaîne, celui de $\ce{CHO}$ compris, et une branche méthyl sur le deuxième.` >}}

---

{{< qcm-ciel
    q=`Sur un spectre infrarouge, une bande d'absorption est…`
    a1=`un maximum de transmittance`
    a2=`un minimum de transmittance`
    a3=`un maximum du nombre d'onde`
    a4=`une raie noire`
    bonne="2"
    expl=`Ce qui est absorbé n'est pas transmis.` >}}

---

{{< qcm-ciel
    q=`$\sigma = \pu{2000 cm^-1}$ <span class="nb">correspond à…</span>`
    a1=`$\lambda = \pu{5,0 μm}$`
    a2=`$\lambda = \pu{5,0 nm}$`
    a3=`$\lambda = \pu{2,0 μm}$`
    a4=`$\lambda = \pu{0,50 μm}$`
    bonne="1"
    expl=`$\lambda = \dfrac{1}{\sigma} = \pu{5,0E-4 cm} = \pu{5,0 μm}$.` >}}

---

{{< qcm-ciel
    q=`Un spectre présente une bande intense vers 1700&nbsp;cm<sup>−1</sup>, et aucune bande au-delà de 3000&nbsp;cm<sup>−1</sup>. L'espèce <span class="nb">peut être…</span>`
    a1=`l'éthanol`
    a2=`l'acide éthanoïque`
    a3=`la propanone`
    a4=`l'eau`
    bonne="3"
    expl=`$\ce{C=O}$ sans $\ce{O-H}$&nbsp;: une cétone, ou un aldéhyde.` >}}

---

{{< qcm-ciel
    q=`On oxyde le propan-2-ol en propanone. Sur le spectre infrarouge, quelle bande <span class="nb">disparaît&nbsp;?</span>`
    a1=`$\ce{C-H}$`
    a2=`$\ce{C=O}$`
    a3=`$\ce{O-H}$`
    a4=`aucune`
    bonne="3"
    expl=`Et la bande $\ce{C=O}$ apparaît.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/orga/">Retour au site</a>
