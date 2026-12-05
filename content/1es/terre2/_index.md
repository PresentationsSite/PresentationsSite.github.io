+++
title = "La Terre dans l'Univers"
outputs = ["Reveal"]
[reveal_hugo]
theme = "black"
custom_css = "css/terre.css"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « La Terre dans l'Univers » (1ère enseignement scientifique, thème Terre, partie 2, première moitié) :
  Copernic, argument de la parallaxe, mesure des distances dans le système solaire. (La suite : présentation « Lune ».)
  Style : static/css/terre.css (qui reprend static/css/soleil.css) · Animations interactives : static/js/terre/univers.js
  Socle commun (animations .sw, QCM) : static/js/soleil/core.js
  Chaque animation se place avec :  <div class="sw" data-w="nom" data-prevent-swipe></div>
-->

<div class="hero">
<h1>La Terre dans l’Univers</h1>
<p class="sub">De Copernic à l’échelle du système solaire</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties</p>
</div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="num-aristote" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffc766"/><feComposite in2="ring" operator="in"/></filter><filter id="num-horizon" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter><filter id="num-erato" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter><filter id="num-reperage" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter><filter id="num-proj" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter></svg>
<i data-part="intro" hidden></i>

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>La révolution copernicienne</h2>
<p>La Terre est-elle immobile au centre de l’Univers ?</p>
</div>
<i data-part="aristote" hidden></i>

---

<h3>Un monde géocentrique</h3>
<div class="cartes">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Aristote</b>La Terre sphérique et immobile est au centre ; les astres sont portés par des sphères concentriques.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Hipparque</b>Pour expliquer la rétrogradation des planètes, il introduit les <span class="imp">épicycles</span>.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Ptolémée</b>Son <i>Almageste</i> (≈ 150) prévoit très bien les positions des astres : il fait référence pendant 14 siècles.</div>
</div>
<p class="petit fragment fade-up">Ce modèle s’accorde avec les observations <b>et</b> avec l’autorité des textes religieux.</p>

---

<h3>Pourquoi Mars semble-t-elle reculer ?</h3>
<div class="sw" data-w="retrograde" data-prevent-swipe></div>

---

<div style="display:flex;gap:28px;align-items:center;justify-content:center">
<div class="photo" style="flex:0 0 38%"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Jan_Matejko-Astronomer_Copernicus-Conversation_with_God.jpg/960px-Jan_Matejko-Astronomer_Copernicus-Conversation_with_God.jpg" alt="Copernic, tableau de Jan Matejko" style="max-height:520px" onerror="this.parentNode.style.display='none'"></div>
<div style="flex:1;text-align:left;font-size:.78em">
<p><span class="imp">Nicolas Copernic</span> (1473-1543), chanoine polonais passionné d’astronomie.</p>
<p class="fragment fade-up">1510 : le <i>Commentariolus</i>, diffusé anonymement, place le <span class="imp">Soleil au centre</span>.</p>
<p class="fragment fade-up">1543 : <i>De revolutionibus orbium coelestium</i>, avec 76 observations seulement mais beaucoup de calculs.</p>
<p class="fragment fade-up">1616 : le livre est mis à l’<b>Index</b> (jusqu’en 1835).</p>
</div></div>

---

{{< qcm
    q=`Dans le modèle de Copernic, la <b>rétrogradation de Mars</b> s’explique par…`
    a1=`un demi-tour réel de Mars sur son orbite`
    a2=`le fait que la Terre, plus rapide, double Mars`
    a3=`un épicycle décrit par Mars autour de la Terre`
    a4=`une variation de la luminosité de Mars`
    bonne="2"
    expl=`Vu depuis la Terre qui double Mars sur son orbite, Mars semble reculer pendant environ 70 jours : c’est un effet de <b>perspective</b>, pas un vrai recul.` >}}

---

<h3>De la théorie à la validation</h3>
<div class="cartes">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Galilée · 1609</b>Sa lunette révèle des montagnes sur la Lune, les satellites de Jupiter, les phases de Vénus.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Kepler · 1619</b>Orbites <span class="imp">elliptiques</span> : trois lois valables pour toutes les planètes, appuyées sur les mesures de Tycho Brahe.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Galilée · 1633</b>Condamné par l’Église, il doit abjurer l’idée que la Terre tourne.</div>
<div class="fragment fade-up"><b class="t"><span class="n">4</span>Newton · 1687</b>La gravitation universelle explique les lois de Kepler.</div>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>L’argument de la parallaxe</h2>
<p>Pourquoi Tycho Brahe n’a-t-il pas adopté le modèle de Copernic ?</p>
</div>
<i data-part="horizon" hidden></i>

---

<div style="display:flex;gap:28px;align-items:center;justify-content:center">
<div class="photo" style="flex:0 0 40%"><img src="/tycho.jpg" alt="Le système du monde de Tycho Brahe" style="max-height:480px"><div style="font-size:.4em;line-height:1.3;padding:6px 10px;color:#aab">Le système de Tycho (<i>De mundi aetherei…</i>, 1588)</div></div>
<div style="flex:1;text-align:left;font-size:.78em">
<p><span class="imp">Tycho Brahe</span> (1546-1601), astronome danois, observatoire d’Uraniborg.</p>
<p class="fragment fade-up">Des mesures à l’œil nu <b>dix fois plus précises</b> que celles de ses prédécesseurs.</p>
<p class="fragment fade-up">Séduit par Copernic, mais il <span class="imp">n’adopte pas</span> l’héliocentrisme complet.</p>
</div></div>

---

<h3>Trois systèmes du monde</h3>
<div class="sw" data-w="systemes" data-prevent-swipe></div>

---

<h3>L’objection : on ne voit pas de parallaxe</h3>
<div class="citation fragment fade-up" style="font-size:.7em;max-width:860px;margin:.4em auto">
« Si la Terre possédait le mouvement annuel, les observateurs d’une étoile proche devraient constater que sa position par rapport aux étoiles « fixes » varie au cours du temps. »
</div>
<p class="petit fragment fade-up">Aucun astronome n’a pu détecter ce déplacement. Galilée (<i>Dialogue</i>, 1632) répond : <span class="imp">les étoiles sont tellement lointaines</span> que l’effet est inobservable<br>avec les instruments de l’époque.</p>

---

<h3>La parallaxe d’une étoile</h3>
<div class="sw" data-w="parallaxe-etoile" data-prevent-swipe></div>

---

{{< qcm
    q=`Pourquoi n’a-t-on mesuré <b>aucune parallaxe stellaire</b> avant 1838 ?`
    a1=`Parce que la Terre ne tourne pas autour du Soleil`
    a2=`Parce que les étoiles sont si lointaines que p est bien plus petite que la précision des instruments`
    a3=`Parce que les étoiles se déplacent comme la Terre`
    a4=`Parce que les étoiles sont plus proches que le Soleil`
    bonne="2"
    expl=`Pour 61 Cygni, p ≈ 0,29″ : environ <b>200 fois moins</b> que les 1′ de précision de Tycho. Bessel y parvient en 1838.` >}}

---

<h3>Une pièce de 1 € sous un angle de 1″</h3>
<p class="petit">Diamètre de la pièce : $D=23{,}25$ mm.  Petits angles : $\alpha\approx \dfrac{D}{d}$, avec $1''=\left(\dfrac{1}{3600}\right)^\circ=\dfrac{2\pi}{360\times3600}\approx 4{,}85\times10^{-6}$ rad.</p>
<div class="formule fragment fade-up">$d=\dfrac{D}{\alpha}=\dfrac{23{,}25\times10^{-3}\ \text{m}}{4{,}85\times10^{-6}}\approx 4{,}8\ \text{km}$</div>
<p class="petit fragment fade-up">Une seconde d’arc est un angle <span class="imp">minuscule</span>.</p>

---

<h3>Le parsec</h3>
<p class="petit">Distance à laquelle on voit la distance<br>Terre-Soleil (1 ua $=1{,}496\times10^{11}$ m) sous un angle de 1″ :</p>
<div class="formule fragment fade-up" style="font-size:.85em">$1\ \text{pc}=\dfrac{1\ \text{ua}}{\tan 1''}\approx\dfrac{1{,}496\times10^{11}}{4{,}85\times10^{-6}}\approx 3{,}09\times10^{16}\ \text{m}$</div>
<div class="formule fragment fade-up">$1\ \text{pc}\approx\dfrac{3{,}09\times10^{16}}{9{,}46\times10^{15}}\approx 3{,}26\ \text{a.l.}$</div>
<div class="formule fragment fade-up">$d\,(\text{pc})=\dfrac{1}{p\,('')}$</div>

---

<h3>Distances des étoiles proches</h3>
<table class="tab-etoiles" style="font-size:.8em">
<thead><tr><th>Étoile</th><th>parallaxe p</th><th>d (pc)</th><th>d (a.l.)</th></tr></thead>
<tbody>
<tr><td>α Cen</td><td>0,769″</td><td>1,3</td><td>4,2</td></tr>
<tr><td>Sirius (α CMa)</td><td>0,379″</td><td>2,6</td><td>8,6</td></tr>
<tr><td>61 Cygni</td><td>0,287″</td><td>3,5</td><td>11,4</td></tr>
<tr><td>α Lyr (Véga)</td><td>0,129″</td><td>7,8</td><td>25,3</td></tr>
<tr><td>Arcturus (α Boo)</td><td>0,089″</td><td>11,2</td><td>36,6</td></tr>
<tr><td>Polaire (α UMi)</td><td>0,0076″</td><td>132</td><td>430</td></tr>
</tbody>
</table>
<p class="petit">Mesures du satellite Hipparcos.<br>Première parallaxe stellaire : 61 Cygni par Bessel (1838).</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>Mesurer le système solaire</h2>
<p>Terre-Lune, Terre-Soleil, Soleil-planètes.</p>
</div>
<i data-part="reperage" hidden></i>

---

<h3>Trois distances à déterminer</h3>
<div class="cartes">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Terre-Lune</b>Parallaxe lunaire, puis télémétrie laser.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Terre-Soleil</b>Aristarque et son triangle rectangle ; aujourd’hui le radar.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Soleil-planètes</b>Copernic : élongation maximale et quadrature.</div>
</div>
<p class="petit fragment fade-up">Chaque distance sert à mesurer la suivante : c’est l’« échelle des distances ».</p>

---

<h3>① La distance Terre-Lune</h3>
<div class="sw" data-w="lune-distance" data-prevent-swipe></div>

---

<h3>② La distance Terre-Soleil</h3>
<div class="sw" data-w="aristarque" data-prevent-swipe></div>

---

<h3>L’unité astronomique aujourd’hui</h3>
<div class="stats">
<div class="fragment fade-up"><b>1 ua</b><span>distance Terre-Soleil moyenne</span></div>
<div class="fragment fade-up"><b>149 597 870 700 m</b><span>valeur fixée par définition (2012)</span></div>
<div class="fragment fade-up"><b>8 min 19 s</b><span>durée de trajet de la lumière du Soleil</span></div>
</div>
<p class="petit fragment fade-up">Mesures par <span class="imp">radar</span> sur Vénus, par les sondes spatiales,<br>après les passages de Vénus devant le Soleil (1761, 1769).</p>

---

<h3>③ La distance des planètes au Soleil</h3>
<div class="sw" data-w="planetes-soleil" data-prevent-swipe></div>

---

{{< qcm
    q=`L’élongation maximale de <b>Vénus</b> vaut environ $46^\circ$. Sa distance au Soleil est…`
    a1=`$0{,}35$ ua`
    a2=`$0{,}72$ ua`
    a3=`$1{,}39$ ua`
    a4=`$1{,}44$ ua`
    bonne="2"
    expl=`À l’élongation maximale le triangle Soleil-Vénus-Terre est rectangle en Vénus : $d=\sin 46^\circ\times 1\ \text{ua}\approx 0{,}72$ ua.` >}}

---

<h3>Une échelle des distances</h3>
<div class="stats">
<div class="fragment fade-up"><b>384 400 km</b><span>Terre-Lune · 1,3 s-lumière</span></div>
<div class="fragment fade-up"><b>1 ua</b><span>Terre-Soleil · 8 min 19 s</span></div>
<div class="fragment fade-up"><b>1,52 ua</b><span>Soleil-Mars · 12 min 41 s</span></div>
<div class="fragment fade-up"><b>5,2 ua</b><span>Soleil-Jupiter · 43 min</span></div>
<div class="fragment fade-up"><b>30 ua</b><span>Soleil-Neptune · 4 h 10 min</span></div>
<div class="fragment fade-up"><b>4,2 a.l.</b><span>Proxima du Centaure</span></div>
</div>

{{% /section %}}

---

<h3>À retenir</h3>
<ul class="liste" style="font-size:.78em">
<li>La <span class="imp">rétrogradation</span> des planètes est une apparence due au mouvement de la Terre.</li>
<li>La <span class="imp">parallaxe</span> d’une étoile est si faible (p &lt; 1″) qu’elle n’a été mesurée qu’en 1838 : d (pc) = 1 / p (″).</li>
<li>Terre-Lune : $d=R_T/\sin\pi\approx 384\,000$ km ; Terre-Soleil : $1\ \text{ua}\approx 1{,}5\times10^{8}$ km.</li>
<li>Copernic mesure les distances des planètes au Soleil <b>en ua</b> à partir d’angles observés depuis la Terre.</li>
</ul>

---

<p><a class="lien" href="https://presentationssite.github.io/1es/lune/">→ Séance Lune</a>&nbsp;&nbsp;<a class="lien" href="https://coursphychi.github.io/1es/terre/terre2/">↩ Retour au site</a></p>

<script src="/js/soleil/core.js"></script>
<script src="/js/terre/univers.js"></script>
