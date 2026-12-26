+++
title = "Interactions et champs"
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
  Dessins : static/champs/ · Animations : static/js/premiere/champs.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "champs" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/champs/hero.svg" alt="Lignes de champ entre une charge positive et une charge négative">
<h1>Interactions et champs</h1>
<p class="sub">Agir à distance, sans se toucher</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/champs/p-ballon.svg" alt="Un ballon chargé attire des morceaux de papier">
<span class="num">1</span>
<h2>Des charges qui s'attirent et se repoussent</h2>
</div>

---

<p class="ask">Que se passe-t-il ici&nbsp;?</p>
<img class="ch-photo" data-src="/chattribo.jpeg" alt="Un chat couvert de billes de polystyrène" style="height:470px">

{{%note%}}
Laisser les élèves proposer. Frotté contre le polystyrène, le pelage se charge ; les morceaux, neutres pour la plupart, viennent s'y coller. On explique pourquoi dans cette partie.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On décolle deux rubans adhésifs de la table, d'un coup sec, puis <span class="nb">on les rapproche.</span>`
    a1=`ils s'attirent`
    a2=`ils se repoussent`
    a3=`rien ne se passe`
    bonne="2"
    expl=`Préparés de la même façon, ils portent la même charge.` >}}

{{%note%}}
À faire en classe : 15 cm de ruban par élève. Replier un bout pour le tenir.
{{%/note%}}

---

<div><img class="dessin" style="width:980px" src="/champs/scotch.svg" alt="Deux rubans décollés de la table se repoussent, deux rubans séparés l’un de l’autre s’attirent"></div>
<p class="fragment fade-up">Même préparation&nbsp;: <span class="corr">répulsion</span>. Il existe donc au moins deux sortes de charges… et on n'en a jamais trouvé trois.</p>

---

<h3>Charges électriques</h3>
<ul>
<li class="fragment fade-up">Même signe&nbsp;: elles se <span class="imp">repoussent</span>.</li>
<li class="fragment fade-up">Signes contraires&nbsp;: elles s'<span class="imp">attirent</span>.</li>
</ul>
<p class="formule fragment fade-up">$e = \pu{1,6E-19 C}$</p>
<p class="fragment fade-up">Proton&nbsp;: $+e$ &emsp; Électron&nbsp;: $-e$</p>

{{%note%}}
Le mot « électricité » vient du grec êlektron, l'ambre : frotté, il attire les objets légers.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On frotte un ballon sur un pull. Le ballon devient négatif. <span class="nb">Pourquoi&nbsp;?</span>`
    a1=`le frottement crée des électrons`
    a2=`le ballon a pris des électrons au pull`
    a3=`le ballon a donné des protons au pull`
    a4=`le pull devient négatif aussi`
    bonne="2"
    expl=`Des électrons changent d'objet. La charge totale, elle, ne change pas.` >}}

---

<div><img class="dessin" style="width:980px" src="/champs/frottement.svg" alt="Des électrons passent du pull au ballon"></div>
<p class="fragment fade-up">Ce que l'un perd, l'autre le <span class="corr">gagne</span>.</p>

{{%note%}}
Les protons, enfermés dans les noyaux, ne bougent jamais.
{{%/note%}}

---

<div><img class="dessin" style="width:1000px" src="/champs/tribo.svg" alt="Matériaux classés selon leur tendance à céder ou à capter des électrons"></div>

{{%note%}}
Classement expérimental, variable selon l'état des surfaces et l'humidité. Le mécanisme est encore étudié aujourd'hui.
{{%/note%}}

---

<p class="ask">Un ballon porte $q = \pu{-50 nC}$.<br>Combien d'électrons a-t-il captés&nbsp;?</p>
<p class="fragment fade-up">$N = \dfrac{|q|}{e} = \dfrac{50 \times 10^{-9}}{1{,}6 \times 10^{-19}}$</p>
<p class="formule fragment fade-up">$N = \pu{3,1E11}$</p>
<p class="fragment fade-up">Il en contenait déjà environ $10^{24}$.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Un ballon négatif attire des bouts de papier neutres. <span class="nb">Un ballon positif…</span>`
    a1=`les repousse`
    a2=`les attire aussi`
    a3=`n'a aucun effet`
    bonne="2"
    expl=`Dans les deux cas, l'objet neutre présente au ballon son côté de signe contraire.` >}}

{{%note%}}
Les voix se partagent souvent en deux. L'animation suivante tranche.
{{%/note%}}

---

<div class="sw" data-w="influence"></div>

{{%note%}}
Approcher le ballon négatif de la boule métallique, puis changer de signe. Refaire avec le polystyrène : aucun électron libre, mais des molécules qui se déforment.
{{%/note%}}

---

<h3>Influence électrostatique</h3>
<p class="fragment fade-up"><span class="imp">Déplacement</span> des charges dans un objet, provoqué par un objet chargé placé à proximité, <span class="imp">sans contact</span>.</p>
<p class="fragment fade-up">L'objet influencé reste neutre. Son côté le plus proche est attiré, l'autre est repoussé, mais <b>moins fort</b>.</p>

---

<p class="ask">Le bâton ne touche pas l'appareil. Pourquoi les feuilles s'écartent-elles&nbsp;?</p>
<div><img class="dessin" style="width:760px" src="/champs/electroscope.svg" alt="Électroscope au repos, puis à l’approche d’un bâton chargé"></div>
<p class="petit fragment fade-up">Les électrons du plateau sont chassés vers les feuilles&nbsp;: <span class="corr">même signe</span>.</p>

---

<p class="ask">Attirée, puis repoussée&nbsp;: pourquoi&nbsp;?</p>
<div><img class="dessin" style="width:940px" src="/champs/pendule.svg" alt="Boule attirée, en contact, puis repoussée"></div>
<p class="fragment fade-up"><b>Influence</b>, puis <b>contact</b>, puis <b>répulsion</b> entre charges de même signe.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une boule suspendue est attirée par une tige positive. <span class="nb">La boule est…</span>`
    a1=`forcément négative`
    a2=`forcément neutre`
    a3=`négative ou neutre`
    a4=`positive`
    bonne="3"
    expl=`Une boule neutre est attirée aussi, par influence. Seule la répulsion prouve qu'un objet est chargé.` >}}

---

{{< youtube-slide id="Vrh5FeGUTJA" ratio="16x9" >}}

---

{{< youtube-slide id="ILK_JWl-uW0" ratio="4x3" >}}

{{%note%}}
Les techniciens qui travaillent sur les lignes à haute tension portent une combinaison tissée de fils métalliques : elle leur sert de cage de Faraday.
{{%/note%}}

---

{{< youtube-slide id="m7SWW1FWsPI" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/champs/p-coulomb.svg" alt="Deux charges positives se repoussent">
<span class="num">2</span>
<h2>La loi de Coulomb</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On double la charge A, puis on double aussi la charge B. La force est <span class="nb">multipliée par…</span>`
    a1=`2`
    a2=`3`
    a3=`4`
    a4=`8`
    bonne="3"
    expl=`Elle est proportionnelle à chacune des deux charges&nbsp;: $2 \times 2$.` >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On double la distance entre deux charges. <span class="nb">La force est…</span>`
    a1=`divisée par 2`
    a2=`divisée par 4`
    a3=`diminuée de moitié`
    a4=`inchangée`
    bonne="2"
    expl=`L'influence se répartit sur une surface quatre fois plus grande.` >}}

---

<div><img class="dessin" style="width:980px" src="/champs/carre.svg" alt="La même influence se répartit sur 1, 4 puis 9 carreaux"></div>

{{%note%}}
Image de la bombe de peinture : même quantité de peinture, surface multipliée par 4 puis par 9.
{{%/note%}}

---

<h3>Un vecteur pour dire «&nbsp;de A vers B&nbsp;»</h3>
<div><img class="dessin" style="width:900px" src="/champs/unitaire.svg" alt="Vecteur unitaire de A vers B, et deux de ses multiples"></div>
<p class="fragment fade-up">Il donne une direction et un sens. Sa norme vaut <span class="corr">1</span>, sans unité.</p>

---

<h3>Loi de Coulomb</h3>
<p class="formule fragment fade-up">$\vec{F}_{A/B} = k\,\dfrac{q_A \times q_B}{d^2}\,\vec{u}_{AB}$</p>
<p class="fragment fade-up">$F$ en <span class="corr">newtons</span>, $q$ en <span class="corr">coulombs</span>, $d$ en <span class="corr">mètres</span></p>
<p class="fragment fade-up">$k = \pu{8,99E9 N*m^2*C^-2}$</p>

{{%note%}}
k = 1/(4πε0), où ε0 est la permittivité du vide.
{{%/note%}}

---

<p class="ask">Que devient le sens de la force<br>selon les signes des charges&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/champs/coulomb.svg" alt="Trois cas : ++, −−, +−"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`A porte trois fois plus de charge que B. Laquelle subit <span class="nb">la force la plus grande&nbsp;?</span>`
    a1=`A`
    a2=`B`
    a3=`aucune des deux`
    bonne="3"
    expl=`Actions réciproques&nbsp;: $\vec{F}_{B/A} = -\vec{F}_{A/B}$. Même valeur, sens opposés.` >}}

---

<div class="sw" data-w="coulomb"></div>

{{%note%}}
Faire varier une charge puis l'autre : les deux flèches changent ensemble. Changer un signe : elles se retournent. Rapprocher : la force grimpe.
{{%/note%}}

---

<p class="ask">Atome d'hydrogène&nbsp;: force exercée par le proton sur l'électron, à $\pu{53 pm}$&nbsp;?</p>
<p class="fragment fade-up">$\vec{F}_{A/B} = -k\,\dfrac{e^2}{d^2}\,\vec{u}_{AB}$ &emsp; <span class="corr">attraction</span></p>
<p class="fragment fade-up">$F = 8{,}99 \times 10^{9} \times \dfrac{(1{,}6 \times 10^{-19})^2}{(5{,}3 \times 10^{-11})^2}$</p>
<p class="formule fragment fade-up">$F = \pu{8,2E-8 N}$</p>

{{%note%}}
Pièges : convertir les picomètres, ne pas oublier les carrés.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="jaune" hidden></i>
<img src="/champs/p-lune.svg" alt="La Terre et la Lune s’attirent">
<span class="num">3</span>
<h2>La gravitation, sœur jumelle</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`La Terre attire la Lune. La Lune attire la Terre <span class="nb">avec une force…</span>`
    a1=`81 fois plus faible`
    a2=`de même valeur`
    a3=`nulle`
    a4=`plus forte`
    bonne="2"
    expl=`Même valeur. Mais la Terre, 81 fois plus lourde, est bien moins déviée.` >}}

---

<h3>Loi de gravitation de Newton</h3>
<div><img class="dessin" style="width:760px" src="/champs/gravite.svg" alt="Deux masses s’attirent"></div>
<p class="formule fragment fade-up">$\vec{F}_{A/B} = -G\,\dfrac{m_A \times m_B}{d^2}\,\vec{u}_{AB}$</p>
<p class="fragment fade-up">$G = \pu{6,67E-11 N*m^2*kg^-2}$</p>

---

<p class="ask">Pourquoi un signe «&nbsp;−&nbsp;» ici, et pas dans la loi de Coulomb&nbsp;?</p>
<p class="fragment fade-up">Une masse est toujours <span class="corr">positive</span>&nbsp;: le produit $m_A \times m_B$ ne peut pas donner le sens.</p>
<p class="fragment fade-up">On écrit donc une fois pour toutes que la force <span class="corr">ramène B vers A</span>.</p>

---

<h3>Points communs, différences</h3>
<table class="sy-t">
<tr><th></th><td>Coulomb</td><td>Gravitation</td></tr>
<tr><th>entre</th><td>des charges</td><td>des masses</td></tr>
<tr><th>proportionnelle à</th><td>$q_A \times q_B$</td><td>$m_A \times m_B$</td></tr>
<tr><th>distance</th><td>en $1/d^2$</td><td>en $1/d^2$</td></tr>
<tr><th>sens</th><td>attraction ou répulsion</td><td>attraction seulement</td></tr>
</table>

---

{{< qcm-ciel tag="À votre avis"
    q=`Entre le proton et l'électron d'un atome, la force électrique est… <span class="nb">que la gravitation.</span>`
    a1=`10 fois plus grande`
    a2=`un million de fois plus grande`
    a3=`$10^{39}$ fois plus grande`
    a4=`plus petite`
    bonne="3"
    expl=`$\pu{8,2E-8 N}$ contre $\pu{3,6E-47 N}$.` >}}

---

<p class="ask">Alors pourquoi est-ce la gravitation<br>qui règne sur les planètes&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:920px" src="/champs/neutre.svg" alt="Les forces électriques se compensent, la gravitation s’additionne"></div>

{{%note%}}
Les astres sont neutres. La gravitation n'a qu'un signe : tout s'ajoute. Feynman : deux personnes à un bras de distance, avec 1 % d'électrons en trop chacune, se repousseraient avec une force de l'ordre de 10^25 N.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/champs/p-champ.svg" alt="Champ autour d’une charge">
<span class="num">4</span>
<h2>Le champ</h2>
</div>

---

<p class="ask">La Terre retient la Lune à 384&nbsp;000&nbsp;km, à travers le vide.<br>Comment la Lune «&nbsp;sait&nbsp;»-elle que la Terre est là&nbsp;?</p>
<p class="fragment fade-up">Michael Faraday propose de couper le problème <span class="corr">en deux</span>.</p>

{{%note%}}
Newton lui-même avouait ne pas comprendre cette action à distance.
{{%/note%}}

---

<div><img class="dessin" style="width:980px" src="/champs/etapes.svg" alt="A crée un champ autour de lui, B subit le champ là où il se trouve"></div>

{{%note%}}
Image de la bouée sur l'étang : pour prévoir son mouvement, il suffit de regarder l'eau là où elle est, pas le caillou.
{{%/note%}}

---

<p class="ask">Que représente cette carte&nbsp;?</p>
<img class="ch-photo" data-src="/cartemeteo.png" alt="Carte mondiale des températures" style="height:370px">
<p class="fragment fade-up">Une température en chaque point&nbsp;: un champ <span class="corr">scalaire</span>.</p>

---

<p class="ask">Et celle-ci&nbsp;?</p>
<img class="ch-photo" data-src="/champs/vent.webp" alt="Carte du vent pendant la tempête Ciarán : des flèches tournent autour de la dépression, au large de la Bretagne" style="height:430px">
<p class="fragment fade-up">Une vitesse de vent en chaque point&nbsp;: un champ <span class="corr">vectoriel</span>.</p>

{{%note%}}
Tempête Ciarán, 2 novembre 2023 vers 4 h (heure de Paris), vent à 10 m du sol. La longueur des flèches est proportionnelle à la vitesse. Données : modèle GFS de la NOAA.
En direct : https://earth.nullschool.net/fr/
{{%/note%}}

---

<h3>Champ</h3>
<p class="fragment fade-up">Donnée d'une grandeur physique en <span class="imp">chaque point</span> de l'espace.</p>
<div class="fragment fade-up"><img class="dessin" style="width:880px" src="/champs/cartes.svg" alt="Champ scalaire des températures, champ vectoriel des vents"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`En un point, on remplace une charge d'essai par une autre, deux fois plus grande. <span class="nb">Le champ…</span>`
    a1=`double`
    a2=`ne change pas`
    a3=`est divisé par 2`
    a4=`s'inverse`
    bonne="2"
    expl=`La force double, mais le rapport force ÷ charge reste le même&nbsp;: c'est lui, le champ.` >}}

---

<div class="sw" data-w="essai"></div>

{{%note%}}
Déplacer la charge d'essai, changer sa valeur, puis son signe. Lire à chaque fois le rapport. « Partout » dessine la carte. Finir par la Terre.
{{%/note%}}

---

<h3>Du champ à la force</h3>
<div class="cases">
<div class="fragment fade-up">champ <b>électrostatique</b><br>$\vec{F} = q\,\vec{E}$<br><span class="petit">en $\pu{N/C}$ ou $\pu{V/m}$</span></div>
<div class="fragment fade-up">champ de <b>gravitation</b><br>$\vec{F} = m\,\vec{\mathcal{G}}$<br><span class="petit">en $\pu{N/kg}$ ou $\pu{m/s^2}$</span></div>
</div>
<p class="fragment fade-up">Le champ est la force que subirait une charge de <span class="imp">1&nbsp;C</span>, ou une masse de <span class="imp">1&nbsp;kg</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`$\vec{E}$ est dirigé vers la droite. Un électron placé là est poussé <span class="nb">vers…</span>`
    a1=`la droite`
    a2=`la gauche`
    a3=`le haut`
    a4=`nulle part`
    bonne="2"
    expl=`$\vec{F} = q\,\vec{E}$ avec $q = -e$&nbsp;: sens opposés.` >}}

---

<p class="ask">Champ créé en P par une charge $Q$ placée en O&nbsp;?</p>
<p class="fragment fade-up">$\vec{F} = k\,\dfrac{Q \times q}{d^2}\,\vec{u}_{OP} = q\,\vec{E}$</p>
<p class="formule fragment fade-up">$\vec{E} = k\,\dfrac{Q}{d^2}\,\vec{u}_{OP}$</p>
<p class="fragment fade-up">De même, pour une masse $M$&nbsp;: <span class="nb">$\vec{\mathcal{G}} = -G\,\dfrac{M}{d^2}\,\vec{u}_{OP}$</span></p>

---

<div><img class="dessin" style="width:1000px" src="/champs/trois.svg" alt="Champ autour d’une charge positive, d’une charge négative et de la Terre"></div>

---

<h3>Tracer un vecteur champ</h3>
<div><img class="dessin" style="width:880px" src="/champs/echelle.svg" alt="Direction, sens, longueur à l’échelle"></div>
<p class="fragment fade-up">$Q = \pu{+2,0 nC}$, $d = \pu{30 cm}$&nbsp;: <span class="corr">$E = \pu{200 N/C}$</span></p>

{{%note%}}
8,99e9 × 2,0e-9 / 0,30² = 200 N/C. À l'échelle 1 cm pour 100 N/C, la flèche mesure 2,0 cm et part de P.
{{%/note%}}

---

<p class="ask">Champ de gravitation à la surface de la Terre&nbsp;?<br>$M_\text{T} = \pu{5,97E24 kg}$ &emsp; $R_\text{T} = \pu{6370 km}$</p>
<p class="fragment fade-up">$\mathcal{G} = 6{,}67 \times 10^{-11} \times \dfrac{5{,}97 \times 10^{24}}{(6{,}37 \times 10^{6})^2}$</p>
<p class="formule fragment fade-up">$\mathcal{G} = \pu{9,81 N/kg}$</p>
<p class="fragment fade-up">C'est l'intensité de la <span class="corr">pesanteur</span> $g$&nbsp;!</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Les astronautes flottent dans la station spatiale, à 400&nbsp;km d'altitude. <span class="nb">Le champ y vaut…</span>`
    a1=`0&nbsp;N/kg`
    a2=`0,9&nbsp;N/kg`
    a3=`4,9&nbsp;N/kg`
    a4=`8,7&nbsp;N/kg`
    bonne="4"
    expl=`Presque autant qu'au sol. Ils flottent parce qu'ils tombent avec la station.` >}}

---

<div><img class="dessin" style="width:1000px" src="/champs/altitude.svg" alt="Champ de gravitation de la Terre à différentes distances"></div>

{{%note%}}
Dessin sans échelle. Les distances sont comptées depuis le centre de la Terre.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/champs/p-lignes.svg" alt="Lignes de champ de deux charges opposées">
<span class="num">5</span>
<h2>Les lignes de champ</h2>
</div>

---

<div><img class="dessin" style="width:900px" src="/champs/tangente.svg" alt="Le champ est tangent à la ligne ; il est intense là où les lignes se resserrent"></div>
<ul>
<li class="fragment fade-up"><span class="imp">Tangente</span> au champ en chaque point, et <span class="imp">orientée</span> dans son sens.</li>
<li class="fragment fade-up">Lignes <span class="imp">resserrées</span>&nbsp;: champ intense.</li>
</ul>

---

{{< qcm-ciel tag="À votre avis"
    q=`Deux lignes de champ peuvent-elles <span class="nb">se croiser&nbsp;?</span>`
    a1=`oui, entre deux charges`
    a2=`oui, si le champ est intense`
    a3=`non, jamais`
    bonne="3"
    expl=`Au point de croisement, le champ aurait deux directions à la fois.` >}}

---

<p class="ask">Et si deux lignes se croisaient&nbsp;?</p>
<div><img class="dessin" style="width:720px" src="/champs/croise.svg" alt="Deux lignes qui se croiseraient : deux directions pour un même champ"></div>
<p class="fragment fade-up">En chaque point, le champ n'a qu'<span class="corr">une seule</span> direction.</p>

---

<div class="sw" data-w="lignes"></div>

{{%note%}}
Promener la sonde : le champ est toujours tangent. Placer un électron : la force part à l'envers. Déplacer les charges dans « + et − ».
{{%/note%}}

---

<div><img class="dessin" style="width:720px" src="/champs/motifs.svg" alt="Lignes de champ de quatre distributions"></div>

{{%note%}}
Charge + : les lignes sortent. Charge − ou masse : elles entrent.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Quelles charges portent <span class="nb">M et N&nbsp;?</span>`
    a1=`M positive, N négative`
    a2=`M négative, N positive`
    a3=`deux charges positives`
    a4=`deux charges négatives`
    img="/champs/q-m.svg" alt="Lignes de champ de deux charges M et N"
    bonne="1"
    expl=`Les lignes sortent de M et entrent dans N.` >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Où le champ est-il <span class="nb">le plus intense&nbsp;?</span>`
    a1=`en A`
    a2=`en B`
    a3=`en C`
    a4=`partout pareil`
    img="/champs/q-serre.svg" alt="Lignes qui s’écartent, points A, B, C"
    bonne="1"
    expl=`Là où les lignes sont le plus resserrées.` >}}

---

<h3>Champ uniforme</h3>
<div><img class="dessin" style="width:900px" src="/champs/uniforme.svg" alt="Champ entre deux plaques, pesanteur dans une rue"></div>
<p class="fragment fade-up">Même vecteur en tout point&nbsp;: lignes <span class="corr">parallèles</span> et régulièrement espacées.</p>

---

<p class="ask">Comment rendre le champ visible&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:620px" src="/champs/grains.svg" alt="Grains de semoule alignés entre deux électrodes"></div>
<p class="fragment fade-up">Chaque grain se polarise par <span class="corr">influence</span> et s'aligne sur le champ.</p>

{{%note%}}
Semoule dans l'huile, électrodes reliées à une machine de Wimshurst. Expérience faite par le professeur.
{{%/note%}}

---

<h3>Cartographier un champ</h3>
<div><img class="dessin" style="width:760px" src="/champs/cuve.svg" alt="Cuve, deux plaques, deux pointes et un voltmètre"></div>
<p class="fragment fade-up">Tension <span class="corr">maximale</span>&nbsp;: les pointes sont alignées avec $\vec{E}$, et <span class="nb">$E = U/\ell$.</span></p>

---

<p class="ask">Deux charges se déplacent. Que devient le champ&nbsp;?</p>
<div class="sw" data-w="mobiles"></div>

{{%note%}}
Plus une flèche est longue et jaune, plus le champ est intense. Quand les deux charges se rapprochent, leurs champs se compensent presque au loin.
{{%/note%}}

---

{{< youtube-slide id="DFIyXz6lO74" ratio="16x9" >}}

{{%note%}}
Pour aller plus loin, « 10 Ways to SEE the Electric Field » : https://www.youtube.com/watch?v=Y6YdC2UoDYY et https://www.youtube.com/watch?v=bOLd2KVK-Mo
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
    q=`Un objet chargé <span class="nb">positivement…</span>`
    a1=`a gagné des protons`
    a2=`a perdu des électrons`
    a3=`a gagné des électrons`
    a4=`n'a plus d'électrons`
    bonne="2"
    expl=`Seuls les électrons passent d'un objet à l'autre.` >}}

---

{{< qcm-ciel
    q=`Un mur neutre attire un ballon chargé <span class="nb">grâce à…</span>`
    a1=`la gravitation`
    a2=`l'influence électrostatique`
    a3=`la colle du ballon`
    a4=`un transfert de protons`
    bonne="2"
    expl=`Les charges du mur se déplacent un peu, sans le quitter.` >}}

---

{{< qcm-ciel
    q=`$q_A > 0$ et $q_B < 0$. La force $\vec{F}_{A/B}$ <span class="nb">est…</span>`
    a1=`de même sens que $\vec{u}_{AB}$`
    a2=`de sens opposé à $\vec{u}_{AB}$`
    a3=`perpendiculaire à $(AB)$`
    a4=`nulle`
    bonne="2"
    expl=`Le produit est négatif&nbsp;: B est attirée vers A.` >}}

---

{{< qcm-ciel
    q=`On divise la distance par 3. La force électrostatique <span class="nb">est…</span>`
    a1=`multipliée par 3`
    a2=`multipliée par 9`
    a3=`divisée par 3`
    a4=`divisée par 9`
    bonne="2"
    expl=`Elle varie en $1/d^2$.` >}}

---

{{< qcm-ciel
    q=`Deux charges de 10&nbsp;nC sont à 10&nbsp;cm. <span class="nb">La force vaut environ…</span>`
    a1=`$\pu{9E-5 N}$`
    a2=`$\pu{9E-6 N}$`
    a3=`$\pu{9E-9 N}$`
    a4=`$\pu{9E11 N}$`
    bonne="1"
    expl=`$9 \times 10^9 \times \dfrac{(10^{-8})^2}{(0{,}10)^2} = \pu{9E-5 N}$` >}}

---

{{< qcm-ciel
    q=`Ce que la loi de gravitation et la loi de Coulomb <span class="nb">n'ont pas en commun&nbsp;:</span>`
    a1=`la dépendance en $1/d^2$`
    a2=`un produit de deux grandeurs`
    a3=`la possibilité d'une répulsion`
    a4=`l'action à distance`
    bonne="3"
    expl=`La gravitation est toujours attractive.` >}}

---

{{< qcm-ciel
    q=`Une charge de 2&nbsp;nC subit une force de 6&nbsp;µN. <span class="nb">Le champ vaut…</span>`
    a1=`12&nbsp;N/C`
    a2=`3&nbsp;N/C`
    a3=`300&nbsp;N/C`
    a4=`3000&nbsp;N/C`
    bonne="4"
    expl=`$E = \dfrac{F}{q} = \dfrac{6 \times 10^{-6}}{2 \times 10^{-9}}$` >}}

---

{{< qcm-ciel
    q=`Le champ de gravitation à deux rayons terrestres <span class="nb">du centre de la Terre vaut…</span>`
    a1=`9,8&nbsp;N/kg`
    a2=`4,9&nbsp;N/kg`
    a3=`2,5&nbsp;N/kg`
    a4=`0`
    bonne="3"
    expl=`Distance doublée&nbsp;: champ divisé par quatre.` >}}

---

{{< qcm-ciel
    q=`Quels sont les signes <span class="nb">de M et N&nbsp;?</span>`
    a1=`deux charges positives`
    a2=`deux charges négatives`
    a3=`M positive, N négative`
    a4=`M négative, N positive`
    img="/champs/q-n.svg" alt="Lignes de champ de deux charges M et N"
    bonne="2"
    expl=`Toutes les lignes entrent.` >}}

---

{{< qcm-ciel
    q=`Un électron est lâché <span class="nb">entre ces plaques. Il part…</span>`
    a1=`vers la gauche`
    a2=`vers la droite`
    a3=`vers le haut`
    a4=`il ne bouge pas`
    img="/champs/q-electron.svg" alt="Électron entre deux plaques"
    bonne="1"
    expl=`La force est opposée au champ&nbsp;: il va vers la plaque positive.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/champs/">Retour au site</a>
