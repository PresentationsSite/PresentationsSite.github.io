+++
title = "Forme de la Terre"
outputs = ["Reveal"]
[reveal_hugo]
theme = "black"
custom_css = "css/terre.css"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Forme de la Terre » (1ère enseignement scientifique, thème Terre, partie 1).
  Style : static/css/terre.css (qui reprend static/css/soleil.css) · Animations interactives : static/js/terre/*.js
  Socle commun (animations .sw, QCM) : static/js/soleil/core.js + geo.js (masque terre/mer)
  QCM : shortcode layouts/shortcodes/qcm.html (4 propositions numérotées 1 à 4, vote aux doigts).
  Chaque animation se place avec :  <div class="sw" data-w="nom" data-prevent-swipe></div>
-->

<div class="hero hero-terre">
<div class="sw hero-globe" data-w="hero-globe"></div>
<h1>Forme de la Terre</h1>
<p class="sub">Preuves de la rotondité, taille de la Terre,<br>repérage et cartes</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties</p>
</div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="num-aristote" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffc766"/><feComposite in2="ring" operator="in"/></filter><filter id="num-horizon" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter><filter id="num-erato" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter><filter id="num-reperage" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter><filter id="num-proj" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter></svg>
<i data-part="intro" hidden></i>

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>Les preuves d’Aristote</h2>
<p>La Terre est-elle ronde ? Trois observations à la portée des Grecs de l’Antiquité.</p>
</div>
<i data-part="aristote" hidden></i>

---

<h3>Trois indices que la Terre est courbe</h3>
<div class="cartes">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Le bateau</b>La coque d’un navire disparaît derrière l’horizon avant son mât.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>L’ombre</b>Lors d’une éclipse de Lune, l’ombre de la Terre est toujours un arc de cercle.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Les étoiles</b>Le ciel change quand on va vers le nord ou le sud.</div>
</div>
<p class="petit fragment fade-up">Aristote (IV<sup>e</sup> siècle av. J.-C.) rassemble ces arguments dans son traité <i>Du ciel</i>.</p>

---

<h3>① Le navire qui s’éloigne</h3>
<div class="sw" data-w="bateau" data-prevent-swipe></div>

---

<h3>② L’ombre de la Terre sur la Lune</h3>
<div class="sw" data-w="eclipse-lune" data-prevent-swipe></div>

---

<div class="photo"><img src="/photeclipse.jpg" alt="Photo composite de l’éclipse lunaire du 8 novembre 2022" style="max-height:470px"></div>
<p class="petit">Photo composite de l’éclipse lunaire du 8 novembre 2022 (Andrew McCarthy) :<br>le contraste a été augmenté sur l’image centrale pour mieux voir l’ombre.</p>

---

<h3>③ Les étoiles selon la latitude</h3>
<div class="sw" data-w="etoiles-lat" data-prevent-swipe></div>

---

{{< qcm
    q=`Laquelle de ces trois observations <b>reste compatible</b> avec une Terre <b>plate en forme de disque</b> ?`
    a1=`Le bateau dont la coque disparaît avant le mât`
    a2=`L’ombre ronde de la Terre sur la Lune`
    a3=`Les étoiles qui changent selon la latitude`
    a4=`Aucune : les trois imposent une Terre sphérique`
    bonne="2"
    expl=`Bonne réponse : 2.` >}}

---

<h3>Correction</h3>
<p style="font-size:.8em"><span class="imp">Bonne réponse : 2.</span></p>
<p style="font-size:.74em">Un disque <b>toujours de face</b> par rapport au Soleil donnerait aussi une ombre ronde. En revanche, la disparition progressive d’un bateau (quelle que soit la direction) et le changement de la hauteur des étoiles <b>imposent une surface courbe</b>.</p>


{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>Jusqu’où peut-on voir ?</h2>
<p>La distance à l’horizon, en fonction de la hauteur du regard et de celle de ce qu’on regarde.</p>
</div>
<i data-part="horizon" hidden></i>

---

<div class="photo white"><img src="/eolienneshoriz.png" alt="Éoliennes en mer dont seule la partie haute dépasse de l’horizon" style="max-height:440px"></div>
<p class="petit">Seules les pales et le haut des mâts dépassent de l’horizon : le bas est caché par la courbure de la mer.</p>

---

<h3>La géométrie de l’horizon</h3>
<div class="sw" data-w="horizon" data-prevent-swipe></div>

---

<div style="display:flex;align-items:center;justify-content:center;gap:40px">
<svg viewBox="0 0 420 300" style="width:420px;flex:none;overflow:visible" aria-label="Triangle rectangle formé par le centre de la Terre, l’œil et l’horizon">
<path d="M 144.7 73 A 200 200 0 0 1 303.2 218.2" fill="none" stroke="#5cc8ff" stroke-width="3.5"/>
<polygon points="110,270 210,96.8 278.2,136.2" fill="rgba(255,209,102,.14)"/>
<line x1="110" y1="270" x2="210" y2="96.8" stroke="#fff" stroke-width="2.4"/>
<line x1="110" y1="270" x2="278.2" y2="136.2" stroke="#ffd166" stroke-width="2.4"/>
<line x1="210" y1="96.8" x2="278.2" y2="136.2" stroke="#ff6fb5" stroke-width="3" stroke-dasharray="8 5"/>
<line x1="266.5" y1="145.5" x2="278.2" y2="136.2" stroke="#7dffb0" stroke-width="4"/>
<polygon points="204,107.2 214.4,113.2 220.4,102.8 210,96.8" fill="none" stroke="#fff" stroke-width="1.6" transform="translate(0,0)" opacity="0"/>
<polyline points="204,107.2 214.4,113.2 220.4,102.8" fill="none" stroke="#fff" stroke-width="1.8" transform="translate(0,0)"/>
<circle cx="110" cy="270" r="5.5" fill="#fff"/><circle cx="210" cy="96.8" r="5.5" fill="#ff6fb5"/><circle cx="278.2" cy="136.2" r="5.5" fill="#fff"/>
<g font-family="Outfit, sans-serif" font-size="21" fill="#eef1ff" font-style="italic">
<text x="150" y="178" text-anchor="end">R<tspan font-size="14" dy="5">T</tspan></text>
<text x="196" y="246" fill="#ffd166">R<tspan font-size="14" dy="5">T</tspan><tspan dy="-5"> + h</tspan></text>
<text x="256" y="104" fill="#ff6fb5">d</text>
<text x="294" y="168" fill="#7dffb0">h</text>
<text x="290" y="128" font-style="normal" font-size="17">œil</text>
<text x="186" y="66" font-style="normal" font-size="17" fill="#ff6fb5" text-anchor="end">horizon</text>
<text x="110" y="294" font-style="normal" font-size="17" text-anchor="middle">centre O</text>
</g>
</svg>
<div style="text-align:left;font-size:.82em">L’horizon est l’endroit où le rayon visuel est <span class="imp">tangent</span> à la surface.<br>Le rayon de la Terre est perpendiculaire à cette tangente&nbsp;: <span class="imp">triangle rectangle</span> !</div>
</div>
<div class="formule fragment fade-up">$(R_T+h)^2=R_T^2+d^2$</div>
<div class="formule fragment fade-up">$d=\sqrt{2R_Th+h^2}\;\approx\;\sqrt{2R_T\,h}$</div>
<p class="fragment fade-up" style="font-size:.7em">car $h\ll R_T$. Avec $R_T=6\,371$ km : $d\approx 3{,}57\,\sqrt{h}$ ($d$ en km, $h$ en m).</p>

---

<p style="font-size:.85em">Si l’on regarde un objet de hauteur $h_2$<br>depuis des yeux à la hauteur $h_1$,<br>on le voit tant que les deux horizons <span class="imp">se rejoignent</span> :</p>
<div class="formule">$D=d_1+d_2\approx\sqrt{2R_T}\,\left(\sqrt{h_1}+\sqrt{h_2}\right)$</div>
<p class="fragment fade-up" style="font-size:.7em">Exemple : yeux à $1{,}7$ m ($d_1\approx 4{,}7$ km) et éolienne de $150$ m ($d_2\approx 44$ km) : on la voit jusqu’à <span class="imp">≈ 49 km</span>.</p>

---

{{< qcm
    q=`Du haut d’un phare de <b>100 m</b>, jusqu’à quelle distance voit-on l’horizon ?<br><span style="font-size:.7em">($R_T=6\,371$ km)</span>`
    a1=`$3{,}6$ km`
    a2=`$11$ km`
    a3=`$36$ km`
    a4=`$113$ km`
    bonne="3"
    expl=`$d\approx\sqrt{2\times 6\,371\ \text{km}\times 0{,}1\ \text{km}}\approx 36$ km (ou $3{,}57\times\sqrt{100}$).` >}}

---

{{< qcm
    q=`Si je <b>double</b> la hauteur de mes yeux, la distance à l’horizon est multipliée par…`
    a1=`$2$`
    a2=`$\sqrt{2}\approx 1{,}4$`
    a3=`$4$`
    a4=`elle ne change pas`
    bonne="2"
    expl=`$d\approx\sqrt{2R_T h}$ : $d$ est proportionnelle à $\sqrt{h}$. Pour voir <b>deux fois plus loin</b>, il faut monter <b>quatre fois plus haut</b>.` >}}

---

<h3>Et si on voit plus loin que prévu ?</h3>
<p style="font-size:.8em">Quand l’air est plus froid près du sol qu’en altitude,<br>la lumière <span class="imp">se courbe</span> vers le sol : c’est un <span class="imp">mirage supérieur</span>.<br>On aperçoit alors des objets normalement cachés<br>par la courbure.</p>
<a class="lien" href="/1es/mirages/">Voir la présentation sur les mirages ↗</a>


{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>Mesurer la Terre</h2>
<p>Ératosthène, Anaxagore : les mêmes observations, deux modèles.</p>
</div>
<i data-part="erato" hidden></i>

---

<p style="font-size:.85em">Vers <span class="imp">−240</span>, à Alexandrie, <span class="imp">Ératosthène</span> apprend qu’à Syène (aujourd’hui Assouan), le jour du solstice d’été à midi,<br>le Soleil éclaire le <span class="imp">fond des puits</span> :<br>il est exactement au zénith.</p>
<p class="fragment fade-up" style="font-size:.85em">Le même jour, à Alexandrie, un bâton posé<br>verticalement projette <span class="imp">une ombre</span>.</p>
<p class="fragment fade-up" style="font-size:.85em">Comment en déduire la taille de la Terre ?</p>

---

<h3>Le calcul d’Ératosthène</h3>
<div class="sw" data-w="erato" data-prevent-swipe></div>

---

<div class="formule">$C=\dfrac{360^\circ}{\alpha}\times d$</div>
<p class="fragment fade-up" style="font-size:.8em">$\alpha\approx 7{,}2^\circ$ (soit $\tfrac{1}{50}$ de tour) et $d\approx 5\,000$ stades (≈ 800 km)<br>donnent <span class="imp">$C\approx 250\,000$ stades</span>, soit environ <span class="imp">40 000 km</span>.</p>
<p class="fragment fade-up petit">Le stade antique est mal connu (de 157 à 185 m selon les sources) : l’écart avec la valeur actuelle (40 075 km à l’équateur) est compris entre 2 % et 15 %.<br>Et le rayon : $R_T=C/2\pi\approx 6\,400$ km.</p>

---

{{< qcm
    q=`À Alexandrie, l’angle de l’ombre est $\alpha=7{,}2^\circ$, et Syène est à $d\approx800$ km au sud.<br>Quelle est la circonférence de la Terre ?`
    a1=`$4\,000$ km`
    a2=`$40\,000$ km`
    a3=`$400\,000$ km`
    a4=`$5\,760$ km`
    bonne="2"
    expl=`$\dfrac{360}{7{,}2}=50$ : la Terre fait 50 fois l’arc Syène–Alexandrie, donc $C\approx 50\times 800=40\,000$ km.` >}}

---

<h3>Anaxagore, deux siècles plus tôt</h3>
<div class="sw" data-w="modele" data-prevent-swipe></div>

---

{{< qcm
    q=`Une ombre à Alexandrie mais pas à Syène, au même instant.<br>Que <b>prouve</b> cette observation à elle seule ?`
    a1=`La Terre est sphérique`
    a2=`La Terre est plate`
    a3=`Rien, tant qu’on n’a pas fait d’hypothèse sur la distance du Soleil`
    a4=`Le Soleil est au zénith partout`
    bonne="3"
    expl=`Bonne réponse : 3.` >}}

---

<h3>Correction</h3>
<p style="font-size:.8em"><span class="imp">Bonne réponse : 3.</span></p>
<p style="font-size:.74em">Le résultat d’une théorie dépend du <b>modèle</b> dans lequel on l’interprète. Ératosthène <b>suppose</b> une Terre sphérique et un Soleil lointain ; Anaxagore, une Terre plate et un Soleil proche. Ce sont les <b>autres observations</b> (horizon, étoiles) qui imposent la sphère.</p>

---

<h3>Et le mètre dans tout ça ?</h3>
<p style="font-size:.8em">En 1791, on définit le <span class="imp">mètre</span> comme la <span class="imp">dix-millionième partie</span><br>du quart d’un méridien terrestre (du pôle Nord à l’équateur).</p>
<div class="formule fragment fade-up">$\text{méridien}=4\times 10\,000\ \text{km}$</div>
<p class="fragment fade-up" style="font-size:.7em">Delambre et Méchain mesurent l’arc Dunkerque–Barcelone par triangulation (1792–1799). C’est pour cela que la circonférence de la Terre vaut <span class="imp">presque exactement 40 000 km</span>.</p>

---

<h3>Comment mesurer 1 000 km ?</h3>
<p style="font-size:.78em">On ne peut pas dérouler une chaîne d’arpenteur<br>de Dunkerque à Barcelone…</p>
<div class="cartes">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Une base</b>Une <span class="imp">seule</span> distance est mesurée directement, sur un terrain plat, avec une précision extrême.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Des angles</b>Depuis chaque extrémité, on <span class="imp">vise</span> un point éloigné : un angle se mesure à distance, très précisément.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>La loi des sinus</b>$\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}$<br> on <span class="imp">calcule</span> tous les autres côtés.</div>
</div>

---

<h3>La triangulation</h3>
<div class="sw" data-w="triangulation" data-prevent-swipe></div>

---

{{< qcm
    q=`Pourquoi mesure-t-on <b>la base</b> avec une précision extrême ?`
    a1=`Les angles ne se mesurent pas précisément`
    a2=`Toutes les longueurs du réseau sont proportionnelles à la base`
    a3=`Une grande distance se mesure plus facilement qu’un angle`
    a4=`La base est le seul côté utile au calcul du méridien`
    bonne="2" >}}

---

<h3>Correction</h3>
<p style="font-size:.8em"><span class="imp">Bonne réponse : 2.</span></p>
<p style="font-size:.74em">Si les angles sont exacts, un réseau de triangles est une figure de <span class="imp">forme</span> connue : seule son <span class="imp">échelle</span> reste à fixer,<br>et c’est la base qui la donne.</p>
<p style="font-size:.74em" class="fragment fade-up">Une erreur de 1 / 10 000 sur la base se retrouve donc sur <span class="imp">toutes</span> les longueurs : 100 m d’erreur sur 1 000 km de méridien.</p>
<p style="font-size:.74em" class="fragment fade-up">À l’inverse, des erreurs d’angle (quelques secondes d’arc) se compensent en partie d’un triangle à l’autre : la base est mesurée avec un soin extrême, puis on <span class="imp">ne mesure plus que des angles</span>.</p>



{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">04</span><h2>Se repérer, se déplacer</h2>
<p>Latitude, longitude et plus court chemin sur une sphère.</p>
</div>
<i data-part="reperage" hidden></i>

---

<h3>Latitude et longitude</h3>
<div class="sw" data-w="coords" data-prevent-swipe></div>

---

<h3>Le plus court chemin entre deux points</h3>
<div class="sw" data-w="plus-court" data-prevent-swipe></div>

---

<div style="display:flex;justify-content:center"><div class="formule" style="max-width:760px;font-size:.78em;text-align:left;line-height:1.25">
Un <span class="imp">grand cercle</span> est l’intersection de la sphère avec<br>un plan passant par son <span class="imp">centre</span> (même centre, même rayon que la sphère).</div></div>
<p class="fragment fade-up" style="font-size:.75em">Exemples : l’équateur, les méridiens.<span class="fragment"><br>Contre-exemples : les autres parallèles,<br>les tropiques, les cercles polaires.</span></p>
<p class="fragment fade-up" style="font-size:.78em">Le trajet le plus court entre deux points d’une sphère<br>suit un <span class="imp">arc de grand cercle</span>.</p>

---

{{< qcm
    q=`Un avion relie deux villes situées à la <b>même latitude</b> (45° N).<br>Quel est le trajet le plus court ?`
    a1=`Le long du parallèle 45° N`
    a2=`Un arc de grand cercle, qui passe <b>plus près du pôle</b>`
    a3=`Un arc de grand cercle, qui passe <b>plus près de l’équateur</b>`
    a4=`Tous les trajets ont la même longueur`
    bonne="2"
    expl=`Bonne réponse : 2.` >}}

---

<h3>Correction</h3>
<p style="font-size:.8em"><span class="imp">Bonne réponse : 2.</span></p>
<p style="font-size:.74em">Un parallèle (autre que l’équateur) n’est <b>pas</b> un grand cercle. Le grand cercle qui relie les deux villes bombe vers le pôle : Bordeaux–Portland, c’est environ <b>8 470 km</b> contre 9 600 km le long du parallèle, en montant jusqu’à 64° N.</p>

---

<h3>Un voyage en avion : à midi, à midi ?</h3>
<p style="font-size:.78em">Peut-on décoller à midi de Bordeaux et atterrir à midi à Portland ?<br>Les durées de vol, les fuseaux horaires et la route la plus courte…</p>
<a class="lien" href="/1es/avion/">Voir l’activité « Avion » ↗</a>


{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">05</span><h2>Aplatir la sphère</h2>
<p>Pourquoi toute carte est infidèle, et quels compromis on choisit.</p>
</div>
<i data-part="proj" hidden></i>

---

<h3>Impossible sans déformer</h3>
<div class="sw" data-w="triangle" data-prevent-swipe></div>

---

<p style="font-size:.85em">Une carte plate ne peut pas conserver à la fois…</p>
<div class="cartes">
<div class="fragment fade-up"><b class="t"><span class="n"><svg viewBox="0 0 24 24" width="1em" height="1em" aria-label="angle" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 18H5L15 6"/><path d="M11.5 18a5 5 0 0 0-1.6-3.6" stroke-width="2"/></svg></span>les angles</b>projection <span class="imp">conforme</span> : les formes locales sont respectées.</div>
<div class="fragment fade-up"><b class="t"><span class="n">▣</span>les aires</b>projection <span class="imp">équivalente</span> : les surfaces sont proportionnelles.</div>
<div class="fragment fade-up"><b class="t"><span class="n">↔</span>les distances</b>projection <span class="imp">équidistante</span> (au mieux depuis un point ou le long de certaines lignes).</div>
</div>
<p class="fragment fade-up" style="font-size:.75em">On doit donc <span class="imp">choisir</span> ce qu’on sacrifie… ou chercher un <span class="imp">compromis</span>.</p>

---

<h3>Comparer les projections</h3>
<div class="sw" data-w="projections" data-prevent-swipe></div>

---

{{< qcm
    q=`La projection de <b>Mercator</b> est dite <b>conforme</b>. Elle conserve…`
    a1=`les aires`
    a2=`les angles`
    a3=`les distances`
    a4=`les aires et les distances`
    bonne="2"
    expl=`Les angles sont conservés : une route à <b>cap constant</b> est une droite, ce qui est très pratique pour naviguer. Mais les aires sont fortement exagérées vers les pôles : à 70° de latitude, elles sont multipliées par environ 8,5.` >}}

---

<h3>Pourquoi changer de carte ?</h3>
<div class="stats">
<div><b>30,4 M km²</b><span>Afrique</span></div>
<div><b>2,2 M km²</b><span>Groenland</span></div>
<div><b>× 14</b><span>rapport réel des aires</span></div>
</div>
<p class="fragment fade-up" style="font-size:.75em">Sur une carte de Mercator, le Groenland<br>paraît <span class="imp">presque aussi grand que l’Afrique</span>.<br>L’Union africaine soutient une campagne pour<br>utiliser une carte qui respecte les <span class="imp">aires</span>.</p>

---

<h3>La France adopte la projection Eckert IV</h3>
<p style="font-size:.8em">En <span class="imp">septembre 2026</span>, le ministère des Affaires étrangères annonce abandonner Mercator pour ses cartes du monde au profit de la projection <span class="imp">Eckert IV</span> (Max Eckert, 1906).</p>
<div class="cartes">
<div><b class="t">Pseudo-cylindrique</b>les parallèles sont des segments horizontaux ; les pôles sont des segments.</div>
<div class="fragment fade-up"><b class="t">Équivalente</b>les surfaces sont conservées : l’Afrique retrouve sa taille relative.</div>
<div class="fragment fade-up"><b class="t">Au prix des formes</b>les angles sont déformés, surtout près des bords et des pôles.</div>
</div>
<a class="lien fragment fade-up" href="https://www.diplomatie.gouv.fr/fr/presse-et-ressources/decouvrir-et-informer/actualites/cartographie-pourquoi-depasser-la-projection-de-mercator">Source : diplomatie.gouv.fr ↗</a>

---

{{< qcm
    q=`La projection <b>Eckert IV</b> est dite <b>équivalente</b>.<br>Qu’est-ce qui est conservé ?`
    a1=`les angles`
    a2=`les aires`
    a3=`les distances`
    a4=`la forme des continents`
    bonne="2"
    expl=`Une projection équivalente conserve les <b>rapports d’aires</b>, au prix d’une déformation des formes. Une projection de compromis (Robinson, Winkel tripel) ne conserve rien exactement, mais limite toutes les déformations.` >}}


{{% /section %}}

---

<h3>À retenir</h3>
<ul class="liste" style="font-size:.78em">
<li>Trois observations d’Aristote imposent une Terre <span class="imp">courbe</span>.</li>
<li>Distance à l’horizon : $d\approx\sqrt{2R_Th}$.</li>
<li>Ératosthène : $C=\dfrac{360^\circ}{\alpha}\times d\approx 40\,000$ km — le résultat dépend du <span class="imp">modèle</span>.</li>
<li>Latitude, longitude ; le plus court chemin est un arc de <span class="imp">grand cercle</span>.</li>
<li>Aucune carte plate n’est fidèle : on choisit un <span class="imp">compromis</span>.</li>
</ul>

---

<p><a href="https://coursphychi.github.io/1es/terre/terre1/">↩ Retour au site</a></p>

<script src="/js/soleil/core.js"></script>
<script src="/js/soleil/geo.js"></script>
<script src="/js/soleil/earth.js"></script>
<script src="/js/terre/geom.js"></script>
<script src="/js/terre/preuves.js"></script>
<script src="/js/terre/carte.js"></script>
<script src="/js/terre/metre.js"></script>
