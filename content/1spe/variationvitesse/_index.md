+++
title = "Variation de vitesse"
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
  Dessins : static/variationvitesse/ · Animations : static/js/premiere/variationvitesse.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "variationvitesse" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/variationvitesse/hero.svg" alt="Balle lancée, positions successives et vecteurs variation de vitesse">
<h1>Variation de vitesse</h1>
<p class="sub">Soustraire des flèches, démasquer les forces</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/variationvitesse/p-decrire.svg" alt="Positions successives et vecteur vitesse">
<span class="num">1</span>
<h2>Décrire un mouvement</h2>
</div>

---

<p class="ask">Comment décrire le mouvement d'une voiture<br>sans parler de ses roues&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/variationvitesse/systeme.svg" alt="Une voiture remplacée par un seul point"></div>
<p class="fragment fade-up"><span class="imp">Système</span>&nbsp;: objet étudié, modélisé par un <span class="corr">point matériel</span>.</p>

{{%note%}}
Le point est placé au centre de masse et porte toute la masse du système.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Une balle est lâchée dans un train qui roule à vitesse constante. <span class="nb">Vue du quai, elle…</span>`
    a1=`tombe droit`
    a2=`décrit une courbe vers l'avant`
    a3=`décrit une courbe vers l'arrière`
    a4=`reste sur place`
    bonne="2"
    expl=`Pendant qu'elle tombe, elle continue d'avancer avec le train.` >}}

---

<div><img class="dessin" style="width:980px" src="/variationvitesse/referentiel.svg" alt="Verticale vue du train, courbe vue du quai"></div>
<p class="fragment fade-up"><span class="imp">Référentiel</span>&nbsp;: objet de référence, muni d'une horloge, par rapport auquel on décrit le mouvement.</p>

{{%note%}}
Référentiels usuels : terrestre (le sol), géocentrique (centre de la Terre), héliocentrique (centre du Soleil). La trajectoire dépend du référentiel.
{{%/note%}}

---

<h3>Trajectoire</h3>
<p>Ensemble des <span class="imp">positions</span> successives du point.</p>
<ul>
<li class="fragment fade-up"><span class="corr">rectiligne</span>&nbsp;: portion de droite</li>
<li class="fragment fade-up"><span class="corr">circulaire</span>&nbsp;: portion de cercle</li>
<li class="fragment fade-up"><span class="corr">curviligne</span>&nbsp;: toute autre courbe</li>
</ul>

---

<h3>Vecteur vitesse</h3>
<p>Entre M et M′, positions séparées d'une courte durée $\Delta t$&nbsp;:</p>
<p class="formule fragment fade-up">$\vec{v} \approx \dfrac{\overrightarrow{MM'}}{\Delta t}$</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Dans un virage, on calcule $\vec{v}$ avec une durée <span class="nb">de plus en plus courte. $\vec{v}$ devient…</span>`
    a1=`perpendiculaire à la trajectoire`
    a2=`tangent à la trajectoire`
    a3=`dirigé vers l'intérieur du virage`
    a4=`nul`
    bonne="2"
    expl=`Le déplacement devient minuscule, mais la durée aussi&nbsp;: leur rapport se stabilise.` >}}

---

<div class="sw" data-w="tangente"></div>

{{%note%}}
Déplacer M le long de la courbe, puis réduire Δt. La flèche pivote jusqu'à la tangente et sa longueur se stabilise.
{{%/note%}}

---

<h3>Vecteur vitesse</h3>
<ul>
<li class="fragment fade-up">direction&nbsp;: <span class="imp">tangente</span> à la trajectoire</li>
<li class="fragment fade-up">sens&nbsp;: celui du <span class="imp">mouvement</span></li>
<li class="fragment fade-up">valeur&nbsp;: en <span class="imp">$\pu{m*s-1}$</span></li>
</ul>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une position toutes les 0,1 s. <span class="nb">Ce mouvement est…</span>`
    a1=`rectiligne uniforme`
    a2=`rectiligne accéléré`
    a3=`rectiligne ralenti`
    a4=`curviligne`
    img="/variationvitesse/q-chrono.svg" alt="Six positions alignées de plus en plus serrées"
    bonne="3"
    expl=`Marques alignées et de plus en plus serrées&nbsp;: la vitesse diminue.` >}}

---

<div><img class="dessin" style="width:900px" src="/variationvitesse/mouvements.svg" alt="Rectiligne uniforme, accéléré, ralenti, circulaire uniforme"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Dans un mouvement circulaire uniforme, <span class="nb">le vecteur vitesse…</span>`
    a1=`est constant`
    a2=`change de valeur`
    a3=`change de direction`
    a4=`est nul`
    bonne="3"
    expl=`« Uniforme » ne concerne que la <b>valeur</b> de la vitesse.` >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/variationvitesse/p-soustraire.svg" alt="Deux vitesses et leur différence">
<span class="num">2</span>
<h2>Soustraire deux vitesses</h2>
</div>

---

<p class="ask">J'avais 12&nbsp;€, j'ai 20&nbsp;€.<br>De combien ma fortune a-t-elle varié&nbsp;?</p>
<p class="fragment fade-up">De ce qu'il a fallu <span class="corr">ajouter</span>.</p>
<p class="ask fragment fade-up">Et avec des vitesses&nbsp;?</p>

---

<div><img class="dessin" style="width:980px" src="/variationvitesse/ajouter.svg" alt="Accélérer, freiner, tourner : ce qu’il faut ajouter à la vitesse"></div>

---

<h3>Vecteur variation de vitesse</h3>
<p class="formule fragment fade-up">$\overrightarrow{\Delta v}=\vec{v}\,' - \vec{v}$</p>
<p class="fragment fade-up">Ce qu'il faut <span class="imp">ajouter</span> à $\vec{v}$ pour obtenir $\vec{v}\,'$, entre deux instants voisins.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Quelle flèche représente <span class="nb">$\overrightarrow{\Delta v} = \vec{v_2} - \vec{v_1}$&nbsp;?</span>`
    a1=`la flèche 1`
    a2=`la flèche 2`
    a3=`la flèche 3`
    a4=`la flèche 4`
    img="/variationvitesse/q-dv.svg" alt="Deux vecteurs vitesse et quatre flèches proposées"
    bonne="3"
    expl=`De la pointe de $\vec{v_1}$ à la pointe de $\vec{v_2}$.` >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Une balle frappe un mur à 5&nbsp;m/s et repart à 4&nbsp;m/s. <span class="nb">$\Delta v$ vaut…</span>`
    a1=`1&nbsp;m/s`
    a2=`4&nbsp;m/s`
    a3=`5&nbsp;m/s`
    a4=`9&nbsp;m/s`
    bonne="4"
    expl=`Il faut annuler 5&nbsp;m/s, puis en donner 4 dans l'autre sens.` >}}

{{%note%}}
L'animation suivante permet de vérifier (bouton « rebondir »).
{{%/note%}}

---

<div class="sw" data-w="dv"></div>

{{%note%}}
Faire glisser les pointes des flèches. Insister sur « tourner » : mêmes valeurs, Δv non nul.
{{%/note%}}

---

<h3>Construire $\overrightarrow{\Delta v}$ au point $M_1$</h3>
<div><img class="dessin" style="width:800px" src="/variationvitesse/methode.svg" alt="Quatre étapes : v1, v2, reporter v2, joindre les pointes"></div>

---

<div class="sw" data-w="chrono"></div>

{{%note%}}
Avancer étape par étape sur le lancer, puis « Tous les points ». Faire prévoir la direction pour le virage avant de lancer.
{{%/note%}}

---

{{< youtube-slide id="fRNUbLc6U8s" ratio="16x9" >}}

---

<h3>Autre construction</h3>
<div><img class="dessin" style="width:860px" src="/variationvitesse/oppose.svg" alt="Joindre les pointes ou ajouter l’opposé de v"></div>

---

<p class="ask">Une voiture va vers le nord à 50&nbsp;km/h,<br>tourne, puis va vers l'est à 50&nbsp;km/h. $\overrightarrow{\Delta v}$&nbsp;?</p>
<p class="fragment fade-up">Vers le <span class="corr">sud-est</span>, l'intérieur du virage.</p>
<p class="formule moy fragment fade-up">$\Delta v = \sqrt{50^2 + 50^2} = \pu{71 km/h}$</p>
<p class="fragment fade-up">Et le compteur n'a pas bougé.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="rouge" hidden></i>
<img src="/variationvitesse/p-force.svg" alt="Une force pousse un palet">
<span class="num">3</span>
<h2>Qui fait varier la vitesse&nbsp;?</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Un palet glisse sur une glace parfaitement lisse. <span class="nb">Plus rien ne le pousse. Il…</span>`
    a1=`s'arrête aussitôt`
    a2=`ralentit doucement`
    a3=`garde sa vitesse`
    a4=`accélère`
    bonne="3"
    expl=`C'est le frottement qui arrête les objets, pas l'absence de poussée.` >}}

---

<h3>La bille de Galilée</h3>
<div><img class="dessin" style="width:920px" src="/variationvitesse/galilee.svg" alt="La bille remonte à la hauteur de départ ; sur le plat, elle ne s’arrête jamais"></div>

---

<h3>Principe d'inertie</h3>
<p><span class="imp">Première loi de Newton</span>, dans le référentiel terrestre&nbsp;:</p>
<p class="fragment fade-up">$\sum \vec{F}=\vec{0} \iff$ mouvement rectiligne uniforme</p>
<p class="formule fragment fade-up">$\sum \vec{F}=\vec{0} \iff \overrightarrow{\Delta v}=\vec{0}$</p>
<p class="petit fragment fade-up">Le <b>repos</b> en est un cas particulier&nbsp;: $\vec{v}=\vec{0}$.</p>

{{%note%}}
Le repos dépend du référentiel : dans un train qui roule en ligne droite à vitesse constante, un passager assis est au repos par rapport au wagon, et en mouvement rectiligne uniforme par rapport au sol. Aucune expérience ne distingue les deux.
Valable pour les expériences courantes à la surface de la Terre. Pour les satellites, on prend le référentiel géocentrique.
{{%/note%}}

---

<div><img class="dessin" style="width:920px" src="/variationvitesse/compense.svg" alt="Forces compensées ou non"></div>
<p class="fragment fade-up">La vitesse varie, en valeur <b>ou</b> en direction&nbsp;: les forces <span class="corr">ne se compensent pas</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une bille sort d'un tube courbé posé à plat. <span class="nb">Quel chemin suit-elle&nbsp;?</span>`
    a1=`le chemin 1`
    a2=`le chemin 2`
    a3=`le chemin 3`
    a4=`aucun des trois`
    img="/variationvitesse/q-tube.svg" alt="Une bille à la sortie d’un tube courbé et trois chemins"
    bonne="2"
    expl=`À la sortie, plus rien ne la pousse de côté.` >}}

{{%note%}}
Beaucoup choisissent 1 : la bille « continuerait à tourner ». À tester avec un bout de tuyau d'arrosage.
{{%/note%}}

---

<div><img class="dessin" style="width:620px" src="/variationvitesse/r-tube.svg" alt="La bille sort en ligne droite"></div>
<p class="fragment fade-up">Le tube la poussait vers l'<span class="imp">intérieur</span>. Sans lui, elle file tout droit.</p>

---

<div class="sw" data-w="palet"></div>

{{%note%}}
Aucune force, en avant, en arrière, de côté. Puis poser le doigt sur la glace : le palet est tiré vers le doigt. Recommencer avec 2 kg, puis 4 kg.
{{%/note%}}

---

<p class="ask">$\overrightarrow{\Delta v}$ a la direction et le sens de la force.<br>Et sa valeur&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/variationvitesse/facteurs.svg" alt="Force double, durée double, masse double"></div>

---

<h3>Force et variation de vitesse</h3>
<p class="formule fragment fade-up">$\sum \vec{F} \approx m\,\dfrac{\overrightarrow{\Delta v}}{\Delta t}$</p>
<p class="fragment fade-up">$F$ en <span class="corr">$\pu{N}$</span> &emsp; $m$ en <span class="corr">$\pu{kg}$</span> &emsp; $\Delta v$ en <span class="corr">$\pu{m*s-1}$</span> &emsp; $\Delta t$ en <span class="corr">$\pu{s}$</span></p>
<p class="fragment fade-up">Accord d'autant meilleur que $\Delta t$ est <span class="imp">petit</span>.</p>

{{%note%}}
1 N = 1 kg·m·s⁻².
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Balle lancée vers le haut, en train de monter, sans frottements. <span class="nb">Quelles forces subit-elle&nbsp;?</span>`
    a1=`schéma 1`
    a2=`schéma 2`
    a3=`schéma 3`
    a4=`schéma 4`
    img="/variationvitesse/q-lancer.svg" alt="Quatre bilans de forces proposés"
    bonne="2"
    expl=`La main ne la touche plus&nbsp;: il ne reste que le poids.` >}}

---

<div><img class="dessin" style="width:860px" src="/variationvitesse/montee.svg" alt="La vitesse suit la trajectoire, le poids reste vertical"></div>
<p class="fragment fade-up">La force ne donne pas la direction du <b>mouvement</b>,<br>mais celle de sa <span class="corr">variation</span>.</p>

---

<p class="ask">Chariot de $\pu{20 kg}$ à l'arrêt, poussé avec $\pu{30 N}$<br>pendant $\pu{0,50 s}$. Vitesse atteinte&nbsp;?</p>
<p class="fragment fade-up">$\Delta v \approx \dfrac{F \times \Delta t}{m} = \dfrac{30 \times 0{,}50}{20}$</p>
<p class="formule fragment fade-up">$\Delta v \approx \pu{0,75 m*s-1}$</p>
<p class="fragment fade-up">Chargé à $\pu{60 kg}$&nbsp;: <span class="corr">trois fois moins</span>.</p>

{{%note%}}
La masse mesure la résistance au changement de vitesse.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On tombe moins durement sur un matelas <span class="nb">parce que…</span>`
    a1=`$\Delta v$ est plus petit`
    a2=`$\Delta t$ est plus grand`
    a3=`la masse diminue`
    a4=`le poids diminue`
    bonne="2"
    expl=`Dans les deux cas, la vitesse devient nulle. Sur le matelas, cela prend plus de temps.` >}}

---

<div><img class="dessin" style="width:900px" src="/variationvitesse/amortir.svg" alt="Même variation de vitesse, durée plus longue, force plus petite"></div>
<p class="fragment fade-up">Airbag, genoux pliés, mains qui reculent&nbsp;: <span class="imp">allonger $\Delta t$</span>.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/variationvitesse/p-prevoir.svg" alt="Trajectoire construite pas à pas">
<span class="num">4</span>
<h2>Prévoir et expliquer</h2>
</div>

---

<div><img class="dessin" style="width:980px" src="/variationvitesse/sens.svg" alt="Des forces au mouvement, du mouvement aux forces"></div>

---

<p class="ask">Position, vitesse et forces connues maintenant.<br>Et ensuite&nbsp;?</p>
<ul>
<li class="fragment fade-up">avancer de $\vec{v} \times \Delta t$</li>
<li class="fragment fade-up">ajouter $\overrightarrow{\Delta v} \approx \dfrac{\sum \vec{F}}{m} \times \Delta t$ à la vitesse</li>
<li class="fragment fade-up">recommencer</li>
</ul>

---

<div class="sw" data-w="pas"></div>

{{%note%}}
Quelques pas à la main avec Δt = 0,40 s, puis « Jusqu'au sol ». Réduire ensuite Δt.
{{%/note%}}

---

<p class="ask">Balle de $\pu{58 g}$, arrivée à $\pu{30 m/s}$, renvoyée à $\pu{25 m/s}$.<br>Contact de $\pu{5,0 ms}$. Force de la raquette&nbsp;?</p>
<p class="fragment fade-up">$\Delta v = 30 + 25 = \pu{55 m*s-1}$</p>
<p class="formule moy fragment fade-up">$F \approx 0{,}058 \times \dfrac{55}{5{,}0 \times 10^{-3}} = \pu{6,4E2 N}$</p>
<p class="fragment fade-up">Le poids d'une personne de <span class="corr">$\pu{65 kg}$</span>.</p>

---

<h3>Au laboratoire</h3>
<div><img class="dessin" style="width:900px" src="/variationvitesse/tp-chute.svg" alt="Filmer un lancer, règle dans le plan du mouvement"></div>

{{%note%}}
Téléphone fixe, règle dans le plan du mouvement, pointage après le lâcher.
{{%/note%}}

---

<div><img class="dessin" style="width:800px" src="/variationvitesse/mesures.svg" alt="Mesures : tous les Δv sont verticaux et de longueurs voisines"></div>
<p class="fragment fade-up">$\dfrac{\Delta v}{\Delta t} \approx \pu{9,8 m*s-2}$&nbsp;: la valeur de $g$.</p>

{{%note%}}
Le programme Python est sur la page de cours et sur la page Python.
{{%/note%}}

---

<p class="ask">Où est passée la masse&nbsp;?</p>
<p class="formule fragment fade-up">$m\,\vec{g} \approx m\,\dfrac{\overrightarrow{\Delta v}}{\Delta t}$</p>
<p class="fragment fade-up">Deux fois plus lourd&nbsp;: attiré deux fois plus fort,<br>mais deux fois plus <span class="corr">difficile à lancer</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Dans le vide, on lâche ensemble une boule de bowling <span class="nb">et une plume. La première au sol est…</span>`
    a1=`la boule`
    a2=`la plume`
    a3=`aucune&nbsp;: égalité`
    a4=`la plume ne tombe pas`
    bonne="3"
    expl=`La masse disparaît de la relation.` >}}

---

{{< youtube-slide id="E43-CfukEgs" ratio="16x9" >}}

{{%note%}}
BBC, Brian Cox dans la plus grande chambre à vide du monde. Aller directement au second lâcher si le temps manque.
{{%/note%}}

---

<p class="ask">Pourquoi le ballon finit-il par tomber<br>à vitesse constante&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/variationvitesse/baudruche.svg" alt="Au départ le poids l’emporte, ensuite les forces se compensent"></div>

---

<div><img class="dessin" style="width:900px" src="/variationvitesse/virage.svg" alt="Route sèche : les pneus sont poussés vers l’intérieur ; verglas : tout droit"></div>

---

<p class="ask">Pourquoi la Lune ne tombe-t-elle pas&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:860px" src="/variationvitesse/lune.svg" alt="Chaque Δv de la Lune pointe vers la Terre"></div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

{{< qcm-ciel
    q=`Le vecteur vitesse est toujours… <span class="nb">à la trajectoire.</span>`
    a1=`perpendiculaire`
    a2=`tangent`
    a3=`opposé`
    a4=`extérieur`
    bonne="2"
    expl=`Limite du déplacement pendant une durée très courte.` >}}

---

{{< qcm-ciel
    q=`Marques alignées, de plus en plus écartées. <span class="nb">Le mouvement est…</span>`
    a1=`rectiligne uniforme`
    a2=`rectiligne accéléré`
    a3=`circulaire uniforme`
    a4=`rectiligne ralenti`
    bonne="2"
    expl=`Même durée, distance de plus en plus grande.` >}}

---

{{< qcm-ciel
    q=`Un vélo passe de 8 à 5&nbsp;m/s en ligne droite. <span class="nb">$\overrightarrow{\Delta v}$ est…</span>`
    a1=`vers l'avant, 3&nbsp;m/s`
    a2=`vers l'arrière, 3&nbsp;m/s`
    a3=`vers l'arrière, 13&nbsp;m/s`
    a4=`nul`
    bonne="2"
    expl=`Il freine&nbsp;: il faut ajouter une vitesse vers l'arrière.` >}}

---

{{< qcm-ciel
    q=`Virage à vitesse constante&nbsp;: <span class="nb">$\overrightarrow{\Delta v}$ est…</span>`
    a1=`nul`
    a2=`vers l'avant`
    a3=`vers l'intérieur du virage`
    a4=`vers l'extérieur du virage`
    bonne="3"
    expl=`La valeur ne change pas, la direction si.` >}}

---

{{< qcm-ciel
    q=`Un train roule en ligne droite à vitesse constante. <span class="nb">La somme des forces est…</span>`
    a1=`nulle`
    a2=`vers l'avant`
    a3=`vers l'arrière`
    a4=`vers le bas`
    bonne="1"
    expl=`Principe d'inertie.` >}}

---

{{< qcm-ciel
    q=`$\sum \vec{F}$ a la même direction <span class="nb">et le même sens que…</span>`
    a1=`$\vec{v}$`
    a2=`$\overrightarrow{\Delta v}$`
    a3=`le déplacement`
    a4=`la trajectoire`
    bonne="2"
    expl=`$\sum \vec{F} \approx m\,\dfrac{\overrightarrow{\Delta v}}{\Delta t}$` >}}

---

{{< qcm-ciel
    q=`$\pu{10 N}$ pendant $\pu{0,2 s}$ sur $\pu{4 kg}$. <span class="nb">$\Delta v$ vaut environ…</span>`
    a1=`0,5&nbsp;m/s`
    a2=`2&nbsp;m/s`
    a3=`8&nbsp;m/s`
    a4=`200&nbsp;m/s`
    bonne="1"
    expl=`$\dfrac{10 \times 0{,}2}{4} = \pu{0,5 m*s-1}$` >}}

---

{{< qcm-ciel
    q=`Même force, même durée, masse triple. <span class="nb">$\Delta v$ est…</span>`
    a1=`trois fois plus grand`
    a2=`inchangé`
    a3=`trois fois plus petit`
    a4=`neuf fois plus petit`
    bonne="3"
    expl=`La masse résiste au changement de vitesse.` >}}

---

{{< qcm-ciel
    q=`Ballon au sommet de sa trajectoire. <span class="nb">La résultante des forces est…</span>`
    a1=`nulle`
    a2=`horizontale`
    a3=`verticale, vers le haut`
    a4=`verticale, vers le bas`
    bonne="4"
    expl=`Le poids agit toujours.` >}}

---

{{< qcm-ciel
    q=`La relation est d'autant plus exacte <span class="nb">que $\Delta t$ est…</span>`
    a1=`petit`
    a2=`grand`
    a3=`constant`
    a4=`nul`
    bonne="1"
    expl=`Les forces n'ont pas le temps de changer.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/variationvitesse/">Retour au site</a>
