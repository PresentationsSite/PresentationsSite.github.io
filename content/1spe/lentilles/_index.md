+++
title = "Image"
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
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/lentilles/ · Animations : static/js/premiere/lentilles.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "lentilles" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/lentilles/hero.svg" alt="Une lentille rassemble des faisceaux de lumière en un point">
<h1>Image</h1>
<p class="sub">Une lentille convergente, un objet, un écran</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/lentilles/p-pli.svg" alt="Un rayon plié par une lentille">
<span class="num">1</span>
<h2>Plier la lumière</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On regarde un paysage lointain <span class="nb">à travers une loupe tenue à bout de bras. On le voit…</span>`
    a1=`grand et à l'endroit`
    a2=`petit et à l'endroit`
    a3=`petit et à l'envers`
    a4=`flou, forcément`
    bonne="3"
    expl=`La même loupe, posée près d'un texte, le montre grand et à l'endroit.` >}}

---

<div><img class="dessin" style="width:900px" src="/lentilles/loupe.svg" alt="Une loupe devant un paysage, puis près d’un texte"></div>
<p class="fragment fade-up">Le même verre. Seule change la <span class="imp">distance de l'objet</span>.</p>

{{%note%}}
Faire l'expérience si des loupes sont disponibles.
{{%/note%}}

---

<h3 data-short="Trois rayons">Trois rayons pour trouver l'image</h3>
<div><img class="dessin" style="width:820px" src="/lentilles/rayons.svg" alt="Les trois rayons particuliers issus de B"></div>
<ul>
<li class="fragment fade-up"><b>①</b> par O&nbsp;: <span class="corr">pas dévié</span></li>
<li class="fragment fade-up"><b>②</b> parallèle à l'axe&nbsp;: ressort par <span class="corr">F′</span></li>
<li class="fragment fade-up"><b>③</b> par F&nbsp;: ressort <span class="corr">parallèle à l'axe</span></li>
</ul>

{{%note%}}
Rappel de seconde.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Le rayon jaune arrive à la <span class="nb">hauteur $h$.</span> <span class="nb">À la hauteur $2h$, le rayon rouge est…</span>`
    a1=`moins dévié`
    a2=`dévié pareil`
    a3=`deux fois plus dévié`
    a4=`quatre fois plus dévié`
    img="/lentilles/q-pli.svg" alt="Deux rayons parallèles à l’axe, l’un deux fois plus haut que l’autre"
    bonne="3"
    expl=`Les deux doivent passer par F′.` >}}

---

<div><img class="dessin" style="width:860px" src="/lentilles/prismes.svg" alt="La lentille découpée en tranches"></div>
<p class="fragment fade-up">Plus haut, les faces sont plus inclinées&nbsp;: <span class="imp">le pli est plus fort</span>.</p>

{{%note%}}
La tranche du centre a deux faces parallèles, comme une vitre.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/lentilles/pli.svg" alt="Le même pli pour trois rayons"></div>
<p class="fragment fade-up">À une hauteur donnée, le pli est <span class="corr">le même</span> pour tous les rayons.</p>

{{%note%}}
Rayons peu inclinés, passant près du centre : conditions de Gauss, hors programme.
{{%/note%}}

---

<div class="sw" data-w="pli"></div>

{{%note%}}
Faire prévoir : si A se rapproche, où va son image ? Puis montrer plusieurs rayons, et descendre sous 10 cm.
{{%/note%}}

---

<p class="ask">Le rayon monte de $h$, puis redescend de $h$.<br>Que vaut le pli&nbsp;?</p>
<div><img class="dessin" style="width:780px" src="/lentilles/pente.svg" alt="Le rayon monte sur AO puis descend sur OA′"></div>
<p class="formule moy fragment fade-up">$\dfrac{h}{AO} + \dfrac{h}{OA'} = \dfrac{h}{f'}$</p>

{{%note%}}
Le pli annule la montée, puis crée la descente. Pour un rayon parallèle à l'axe, il vaut h/f′.
{{%/note%}}

---

<div><img class="dessin" style="width:800px" src="/lentilles/foisonne.svg" alt="Tous les rayons issus de A se croisent en A′"></div>
<p class="formule moy fragment fade-up">$\dfrac{1}{AO} + \dfrac{1}{OA'} = \dfrac{1}{f'}$</p>
<p class="fragment fade-up">$h$ a disparu&nbsp;: <span class="imp">tous</span> les rayons issus de A se croisent en A′.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/lentilles/p-signe.svg" alt="Une flèche vers la droite et une vers la gauche">
<span class="num">2</span>
<h2>Mesures algébriques</h2>
</div>

---

<h3>Une longueur avec un signe</h3>
<div><img class="dessin" style="width:840px" src="/lentilles/algebrique.svg" alt="Mesures algébriques sur un axe horizontal et un axe vertical"></div>
<p class="fragment fade-up">$\overline{BA} = -\,\overline{AB}$</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Que vaut $\overline{OA}$&nbsp;? `
    a1=`$\pu{-30 cm}$`
    a2=`$\pu{-3 cm}$`
    a3=`$\pu{3 cm}$`
    a4=`$\pu{30 cm}$`
    img="/lentilles/q-signe.svg" alt="Un objet A situé trois graduations avant la lentille"
    bonne="1"
    expl=`De O vers A, on recule.` >}}

---

<div><img class="dessin" style="width:840px" src="/lentilles/signes.svg" alt="Signes des positions de l’objet, de l’image et du foyer"></div>
<p class="fragment fade-up">L'axe est orienté <span class="imp">dans le sens de la lumière</span>.</p>

---

<h3>Relation de conjugaison</h3>
<p class="formule fragment fade-up">$\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'}$</p>
<p class="fragment fade-up">$\overline{OA}$&nbsp;: objet &emsp; $\overline{OA'}$&nbsp;: image &emsp; $f'$&nbsp;: distance focale<br>Toutes dans la <span class="corr">même unité</span>.</p>

{{%note%}}
Pas à apprendre mais à savoir utiliser. Aussi appelée relation de Descartes. Ici AO = −OA (mesure algébrique).
{{%/note%}}

---

<p class="ask">Un objet est à $\pu{15 cm}$ d'une lentille, $f' = \pu{10 cm}$.<br>Où est l'image&nbsp;?</p>
<p class="fragment fade-up">$\overline{OA} =$ <span class="corr">$\pu{-15 cm}$</span></p>
<p class="fragment fade-up">$\dfrac{1}{\overline{OA'}} = \dfrac{1}{f'} + \dfrac{1}{\overline{OA}} = \dfrac{1}{10} - \dfrac{1}{15} = \dfrac{1}{30}$</p>
<p class="fragment fade-up">$\overline{OA'} =$ <span class="corr">$\pu{30 cm}$</span>, après la lentille</p>

{{%note%}}
Erreur fréquente : oublier de prendre l'inverse à la fin.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/lentilles/p-gamma.svg" alt="Une petite flèche droite et une grande flèche renversée">
<span class="num">3</span>
<h2>Grandissement</h2>
</div>

---

<h3>Grandissement</h3>
<p class="formule fragment fade-up">$\gamma = \dfrac{\overline{A'B'}}{\overline{AB}}$</p>
<ul>
<li class="fragment fade-up">$\gamma > 0$&nbsp;: image <span class="corr">droite</span></li>
<li class="fragment fade-up">$\gamma < 0$&nbsp;: image <span class="corr">renversée</span></li>
<li class="fragment fade-up">$|\gamma| > 1$&nbsp;: image <span class="corr">agrandie</span></li>
<li class="fragment fade-up">$|\gamma| < 1$&nbsp;: image <span class="corr">réduite</span></li>
</ul>

---

<p class="ask">Et si l'on ne connaît que les positions&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:800px" src="/lentilles/papillon.svg" alt="Deux triangles reliés par O"></div>
<p class="formule moy fragment fade-up">$\gamma = \dfrac{\overline{A'B'}}{\overline{AB}} = \dfrac{\overline{OA'}}{\overline{OA}}$</p>

{{%note%}}
Théorème de Thalès : AB et A′B′ sont parallèles, les triangles ont le sommet O en commun.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`$\overline{OA} = \pu{-15 cm}$ et $\overline{OA'} = \pu{30 cm}$. <span class="nb">L'image est…</span>`
    a1=`droite, deux fois plus grande`
    a2=`renversée, deux fois plus grande`
    a3=`droite, deux fois plus petite`
    a4=`renversée, deux fois plus petite`
    bonne="2"
    expl=`$\gamma = \dfrac{30}{-15} = -2$` >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/lentilles/p-image.svg" alt="Une image virtuelle derrière un objet">
<span class="num">4</span>
<h2>Caractéristiques de l'image</h2>
</div>

---

<h3>Image réelle</h3>
<div><img class="dessin" style="width:800px" src="/lentilles/reelle.svg" alt="Les rayons se croisent en B′"></div>
<p class="fragment fade-up">Les rayons <span class="corr">se croisent vraiment</span>&nbsp;:<br>on peut la recueillir sur un écran.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`L'objet est entre F et la lentille. <span class="nb">Son image est…</span>`
    a1=`réelle, après la lentille`
    a2=`en F′`
    a3=`à l'infini`
    a4=`ailleurs&nbsp;: les rayons ne se croisent plus`
    img="/lentilles/q-virt.svg" alt="Un objet placé entre F et la lentille"
    bonne="4"
    expl=`La lentille ne parvient plus à refermer le faisceau.` >}}

---

<h3>Image virtuelle</h3>
<div><img class="dessin" style="width:760px" src="/lentilles/virtuelle.svg" alt="L’œil prolonge les rayons jusqu’en B′"></div>
<p class="fragment fade-up">Seuls les <span class="corr">prolongements</span> des rayons se croisent&nbsp;:<br>on la voit à travers la lentille.</p>

{{%note%}}
C'est la loupe.
{{%/note%}}

---

<div class="sw" data-w="image"></div>

{{%note%}}
Faire prévoir le mouvement de l'image quand l'objet approche de F. Passer ensuite de l'autre côté de F.
{{%/note%}}

---

<h3>Construire une image virtuelle</h3>
<div><img class="dessin" style="width:700px" src="/lentilles/construction.svg" alt="Trois étapes de construction"></div>

{{%note%}}
Pointillés pour tout ce qui n'est pas parcouru par la lumière.
{{%/note%}}

---

<div><img class="dessin" style="width:960px" src="/lentilles/cas.svg" alt="Quatre positions de l’objet, quatre images"></div>

---

<table class="li-tab">
<tbody>
<tr><th>Objet</th><th>Image</th><th>$\gamma$</th></tr>
<tr><td>$\overline{OA} < -2f'$</td><td>réelle, renversée, réduite</td><td>$-1 < \gamma < 0$</td></tr>
<tr><td>$\overline{OA} = -2f'$</td><td>réelle, renversée, même taille</td><td>$\gamma = -1$</td></tr>
<tr><td>$-2f' < \overline{OA} < -f'$</td><td>réelle, renversée, agrandie</td><td>$\gamma < -1$</td></tr>
<tr><td>$-f' < \overline{OA} < 0$</td><td>virtuelle, droite, agrandie</td><td>$\gamma > 1$</td></tr>
</tbody></table>
<p class="fragment fade-up">En F, l'image est à <span class="corr">l'infini</span>.</p>

---

<div><img class="dessin" style="width:860px" src="/lentilles/courbe.svg" alt="Position de l’image en fonction de celle de l’objet"></div>

{{%note%}}
Suivre la courbe de gauche à droite : l'objet vient de l'infini vers la lentille.
{{%/note%}}

---

{{< youtube-slide id="zvWzX-wxseQ" ratio="16x9" >}}

{{%note%}}
Formation des images.
{{%/note%}}

---

{{< youtube-slide id="JX5SX7Y_oWc" ratio="16x9" >}}

{{%note%}}
Construction avec GeoGebra.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/lentilles/p-point.svg" alt="Un œil et un appareil photo">
<span class="num">5</span>
<h2>Mise au point</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une fleur s'approche d'un appareil photo. <span class="nb">Pour garder l'image nette, l'objectif doit…</span>`
    a1=`se rapprocher du capteur`
    a2=`s'éloigner du capteur`
    a3=`rester en place`
    a4=`se bomber`
    bonne="2"
    expl=`L'image d'un objet proche se forme plus loin.` >}}

---

<div class="sw" data-w="nettete"></div>

{{%note%}}
Appareil photo : on déplace la lentille. Œil : on change sa distance focale.
{{%/note%}}

---

<h3>Deux réglages</h3>
<div><img class="dessin" style="width:760px" src="/lentilles/point.svg" alt="On déplace la lentille ou on change la lentille"></div>
<p class="fragment fade-up">Modifier la <span class="corr">géométrie du montage</span> ou la <span class="corr">distance focale</span>.</p>

---

<h3>Lentille à focale variable</h3>
<div><img class="dessin" style="width:860px" src="/lentilles/liquide.svg" alt="Une membrane plus ou moins bombée"></div>
<p class="fragment fade-up">Plus la membrane est bombée, plus $f'$ est <span class="corr">petite</span>.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="rose" hidden></i>
<img src="/lentilles/p-banc.svg" alt="Un banc d’optique">
<span class="num">6</span>
<h2>Mesurer une distance focale</h2>
</div>

---

<p class="ask">Comment estimer $f'$ en dix secondes&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:860px" src="/lentilles/infini.svg" alt="L’image d’un arbre lointain sur un écran"></div>
<p class="fragment fade-up">Objet très loin&nbsp;: $\overline{OA'} \approx f'$</p>

{{%note%}}
Avec f′ = 10 cm et un objet à 5 m, l'image est à 10,2 cm : 2 % d'écart.
{{%/note%}}

---

<h3>Autocollimation</h3>
<div><img class="dessin" style="width:760px" src="/lentilles/autocol.svg" alt="Un miroir renvoie la lumière vers l’objet"></div>
<p class="fragment fade-up">Image nette <span class="imp">à côté de l'objet</span>&nbsp;: l'objet est à la distance $f'$.</p>

---

<h3>Tester la relation de conjugaison</h3>
<div><img class="dessin" style="width:880px" src="/lentilles/banc.svg" alt="Objet, lentille et écran sur un banc gradué"></div>
<p class="fragment fade-up">On relève $\overline{OA}$ et $\overline{OA'}$ pour cinq ou six positions.</p>

---

<p class="formule moy fragment fade-up">$\dfrac{1}{\overline{OA'}} = \dfrac{1}{\overline{OA}} + \dfrac{1}{f'}$</p>
<div><img class="dessin" style="width:640px" src="/lentilles/droite.svg" alt="Droite de pente 1"></div>
<p class="fragment fade-up">Droite de pente <span class="corr">1</span>, d'ordonnée à l'origine <span class="corr">$\dfrac{1}{f'}$</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`L'objet et l'écran sont fixes, <span class="nb">à $\pu{50 cm}$.</span> <span class="nb">On déplace une lentille de $\pu{10 cm}$ de focale. L'image est nette pour…</span>`
    a1=`aucune position`
    a2=`une position`
    a3=`deux positions`
    a4=`toutes les positions`
    bonne="3"
    expl=`La lumière peut faire le même chemin à l'envers.` >}}

---

<div class="sw" data-w="banc"></div>

{{%note%}}
Trouver les deux positions, puis essayer 40 cm et 35 cm.
{{%/note%}}

---

<h3>Méthode de Bessel</h3>
<div><img class="dessin" style="width:700px" src="/lentilles/bessel.svg" alt="Deux positions de la lentille, distantes de d"></div>
<p class="formule moy fragment fade-up">$f' = \dfrac{D^2 - d^2}{4\,D}$</p>

{{%note%}}
AO + OA′ = D et OA′ − AO = d. Avec D = 50 cm et d = 22,4 cm, f′ = 10,0 cm. Il faut D ≥ 4f′.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

{{< qcm-ciel
    q=`Un objet est à $\pu{20 cm}$ devant la lentille. <span class="nb">Alors $\overline{OA}$ vaut…</span>`
    a1=`$\pu{-20 cm}$`
    a2=`$\pu{20 cm}$`
    a3=`$\pu{0,05 cm}$`
    a4=`cela dépend de $f'$`
    bonne="1"
    expl=`La lumière va de A vers O.` >}}

---

{{< qcm-ciel
    q=`$f' = \pu{10 cm}$ et $\overline{OA} = \pu{-20 cm}$. <span class="nb">L'image est à…</span>`
    a1=`$\pu{-20 cm}$`
    a2=`$\pu{6,7 cm}$`
    a3=`$\pu{10 cm}$`
    a4=`$\pu{20 cm}$`
    bonne="4"
    expl=`$\dfrac{1}{10} - \dfrac{1}{20} = \dfrac{1}{20}$` >}}

---

{{< qcm-ciel
    q=`$\gamma = -0{,}5$. <span class="nb">L'image est…</span>`
    a1=`droite et réduite`
    a2=`droite et agrandie`
    a3=`renversée et réduite`
    a4=`renversée et agrandie`
    bonne="3"
    expl=`Signe&nbsp;: le sens. Valeur absolue&nbsp;: la taille.` >}}

---

{{< qcm-ciel
    q=`$\overline{OA} = \pu{-10 cm}$ et $\overline{OA'} = \pu{40 cm}$. <span class="nb">Un objet de $\pu{2 cm}$ a une image de…</span>`
    a1=`$\pu{-8 cm}$`
    a2=`$\pu{-0,5 cm}$`
    a3=`$\pu{4 cm}$`
    a4=`$\pu{8 cm}$`
    bonne="1"
    expl=`$\gamma = -4$` >}}

---

{{< qcm-ciel
    q=`Une image virtuelle… <span class="nb"></span>`
    a1=`se forme sur un écran`
    a2=`se voit à travers la lentille`
    a3=`est toujours renversée`
    a4=`n'est vue par personne`
    bonne="2"
    expl=`Les rayons semblent venir d'elle.` >}}

---

{{< qcm-ciel
    q=`Une loupe de $f' = \pu{5 cm}$ <span class="nb">s'utilise avec un objet placé à…</span>`
    a1=`$\pu{4 cm}$`
    a2=`$\pu{5,5 cm}$`
    a3=`$\pu{10 cm}$`
    a4=`$\pu{50 cm}$`
    bonne="1"
    expl=`Entre F et la lentille.` >}}

---

{{< qcm-ciel
    q=`Un objet est au foyer F. <span class="nb">Son image est…</span>`
    a1=`en F′`
    a2=`en O`
    a3=`à $2f'$`
    a4=`à l'infini`
    bonne="4"
    expl=`Les rayons ressortent parallèles.` >}}

---

{{< qcm-ciel
    q=`Quand on lit de près, <span class="nb">la distance focale de l'œil…</span>`
    a1=`augmente`
    a2=`diminue`
    a3=`ne change pas`
    a4=`devient négative`
    bonne="2"
    expl=`Le cristallin se bombe.` >}}

---

{{< qcm-ciel
    q=`L'image d'un immeuble lointain est nette <span class="nb">à $\pu{12 cm}$ de la lentille. Alors $f'$ vaut environ…</span>`
    a1=`$\pu{6 cm}$`
    a2=`$\pu{12 cm}$`
    a3=`$\pu{24 cm}$`
    a4=`on ne peut pas savoir`
    bonne="2"
    expl=`$\dfrac{1}{\overline{OA}} \approx 0$` >}}

---

{{< qcm-ciel
    q=`On cache la moitié haute de la lentille. <span class="nb">L'image…</span>`
    a1=`perd sa moitié haute`
    a2=`perd sa moitié basse`
    a3=`est entière, moins lumineuse`
    a4=`disparaît`
    bonne="3"
    expl=`Chaque point de l'image reçoit de la lumière de toute la lentille.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/lentilles/">Retour au site</a>
