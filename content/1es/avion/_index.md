+++
title = "Un voyage en avion"
outputs = ["Reveal"]
[reveal_hugo]
theme = "black"
custom_css = "css/terre.css"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Activité projetée « Un voyage en avion » (1ère enseignement scientifique, thème Terre, partie 1).
  Style : static/css/terre.css (qui reprend static/css/soleil.css) · Animations : static/js/terre/avion.js (midi-midi, grand-cercle, gnomonique)
  et static/js/terre/carte.js (plus-court, hero-globe). Socle commun : static/js/soleil/core.js + geo.js.
-->

<div class="hero hero-terre">
<div class="sw hero-globe" data-w="hero-globe"></div>
<h1>Un voyage en avion</h1>
<p class="sub">Décoller à midi, atterrir à midi…<br>et le plus court chemin sur une sphère</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties</p>
</div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="num-aristote" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffc766"/><feComposite in2="ring" operator="in"/></filter><filter id="num-horizon" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter><filter id="num-erato" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter><filter id="num-reperage" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter><filter id="num-proj" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter></svg>
<i data-part="intro" hidden></i>

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>Midi à midi</h2>
<p>Peut-on rester sous le Soleil pendant tout un voyage ?</p>
</div>
<i data-part="erato" hidden></i>

---

<p style="max-width:850px;margin:0 auto">Comment faire pour <span class="imp">décoller à midi</span> (heure locale) d’un endroit et <span class="imp">atterrir à midi</span> (heure locale) à une autre longitude, mais sur la <span class="imp">même latitude</span> ?</p>

---

<p>Supposons que le départ soit à <b>Bordeaux</b><br>et l’arrivée à <b>Portland</b> (Oregon).</p>
<div class="stats">
<div>Bordeaux<br><b>45° N · 0,6° O</b></div>
<div>Portland<br><b>45,5° N · 122,7° O</b></div>
<div class="fragment fade-up">Écart de longitude<br><b>≈ 120°</b></div>
</div>

---

<h3>Le Soleil « avance » de 15° par heure</h3>
<div class="formule fragment fade-up">$\dfrac{360^\circ}{24\ \text{h}} = 15^\circ/\text{h}$</div>
<div class="formule fragment fade-up">$\Delta t=\dfrac{120^\circ}{15^\circ/\text{h}} = 8\ \text{h}$</div>
<p class="petit fragment fade-up">Il faut donc parcourir <b>120° de longitude en 8 h</b> pour que Portland soit à midi à l’arrivée.</p>

---

<h3>La longueur du parallèle</h3>
<div class="formule fragment fade-up">$L=\dfrac{1}{3}\times 2\pi R_T\cos 45^\circ\approx 9\,435\ \text{km}$</div>
<div class="formule fragment fade-up">$v=\dfrac{L}{8\ \text{h}}\approx 1\,179\ \text{km/h}$</div>
<p class="petit fragment fade-up">Un tiers de tour, car $120^\circ=\frac13\times 360^\circ$ ; le rayon du parallèle est $R_T\cos 45^\circ$ (et non $R_T$).</p>

---

<h3>À quelle vitesse voler ?</h3>
<div class="sw" data-w="midi-midi" data-prevent-swipe></div>

---

{{< qcm
    q=`Un avion de ligne (≈ 880 km/h) relie Bordeaux à Portland <b>en suivant le 45<sup>e</sup> parallèle</b>. Il décolle à midi (heure solaire). Il arrive à Portland…`
    a1=`avant midi`
    a2=`à midi`
    a3=`après midi (vers 14 h)`
    a4=`ça dépend du jour de l’année`
    bonne="3"
    expl=`Le vol dure $\frac{9\,435}{880}\approx 10{,}7$ h (10 h 40) alors que le Soleil ne met que 8 h à rejoindre Portland : l’avion arrive <b>2 h 40 trop tard</b>, vers 14 h 40.` >}}

---

<p>Atterrissage à <b>14 h 40</b> (2 h 40 PM) heure solaire…<br>ou plutôt <b>13 h 40</b> en heure légale, puisqu’on « triche » d’une heure<br>sur notre fuseau horaire en France (d’où 9 h de décalage).</p>
<div class="photo white"><img src="/fuseaux.png" alt="Carte des fuseaux horaires" style="max-height:330px"></div>

---

<p>On a trouvé un vol d’un peu plus de <b>10 h</b>.</p>
<p class="fragment fade-up">Et pourtant, un calculateur donne seulement<br><span class="imp">≈ 9 h 35</span> pour un vol Bordeaux → Portland à 885 km/h… sur <span class="imp">≈ 8 500 km</span> seulement !</p>
<p class="fragment fade-up" style="font-size:1.2em">Comment l’expliquer ?</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>Le plus court chemin</h2>
<p>Pourquoi l’avion ne suit pas le parallèle : les grands cercles.</p>
</div>
<i data-part="reperage" hidden></i>

---

<h3>Parallèle ou grand cercle ?</h3>
<div class="sw" data-w="plus-court" data-prevent-swipe></div>

---

<h3>Qu’est-ce qu’un grand cercle ?</h3>
<div class="sw" data-w="grand-cercle" data-prevent-swipe></div>

---

<div style="display:flex;justify-content:center;align-items:center;min-height:60%">
<div style="background:#0076BA;padding:18px 26px 22px;border-radius:18px;color:white;font-size:.9em;box-shadow:0 0 40px -8px #0076BA">
Un <b>grand cercle</b> est l’intersection entre une sphère<br>et un plan passant par le centre de cette sphère<br><span style="font-size:.75em;opacity:.9">(il a même centre et même rayon que la sphère).</span>
</div></div>
<p class="fragment fade-up petit">Exemples : <span class="imp">l’équateur, les méridiens</span> (avec leur méridien opposé).</p>
<p class="fragment fade-up petit">Contre-exemples : <span class="imp">les tropiques, les cercles polaires, tous les parallèles sauf l’équateur</span>.</p>

---

<div style="display:flex;justify-content:center;align-items:center;min-height:55%">
<div style="background:#FF644E;padding:18px 26px 22px;border-radius:18px;color:white;font-size:.9em;box-shadow:0 0 40px -8px #FF644E">
Le trajet le plus court entre deux points<br>sur une sphère suit l’<b>arc de grand cercle</b><br>passant par ces deux points.
</div></div>

---

{{< qcm
    q=`Lequel de ces cercles tracés sur la Terre est un <b>grand cercle</b> ?`
    a1=`Le tropique du Cancer`
    a2=`Le 45<sup>e</sup> parallèle nord`
    a3=`Le méridien de Greenwich prolongé par son méridien opposé`
    a4=`Le cercle polaire arctique`
    bonne="3"
    expl=`Seuls l’<b>équateur</b> et les cercles formés par un <b>méridien et son opposé</b> ont pour centre le centre de la Terre. Tous les autres parallèles sont des <b>petits cercles</b>.` >}}

---

<h3>Distance Bordeaux → Portland</h3>
<p class="petit">Dans un repère centré sur la Terre, avec latitude $\varphi$ et longitude $\lambda$ :</p>
<div class="formule fragment fade-up" style="font-size:.85em">$\overrightarrow{OA}=R_T\begin{pmatrix}\cos\varphi_A\cos\lambda_A\\ \cos\varphi_A\sin\lambda_A\\ \sin\varphi_A\end{pmatrix}\qquad \overrightarrow{OB}=R_T\begin{pmatrix}\cos\varphi_B\cos\lambda_B\\ \cos\varphi_B\sin\lambda_B\\ \sin\varphi_B\end{pmatrix}$</div>

---

<h3>Le produit scalaire donne l’angle</h3>
<div class="formule fragment fade-up" style="font-size:.85em">$\overrightarrow{OA}\cdot\overrightarrow{OB}=R_T^2\cos\alpha$</div>
<div class="formule fragment fade-up" style="font-size:.85em">$\cos\alpha=\cos\varphi_A\cos\varphi_B\cos(\lambda_B-\lambda_A)+\sin\varphi_A\sin\varphi_B$</div>
<div class="formule fragment fade-up" style="font-size:.85em">$\varphi_A=\varphi_B=45^\circ,\ \Delta\lambda=120^\circ\ :\ \cos\alpha=\tfrac12\times\left(-\tfrac12\right)+\tfrac12=\tfrac14$</div>

---

<h3>La distance le long du grand cercle</h3>
<div class="formule fragment fade-up">$\alpha=\arccos\left(\tfrac14\right)\approx 75{,}5^\circ$</div>
<div class="formule fragment fade-up">$AB=R_T\,\alpha\approx 6\,371\times 1{,}318\approx 8\,400\ \text{km}$</div>
<p class="petit fragment fade-up">($\alpha$ en radians) contre <b>9 435 km</b> le long du parallèle : <span class="imp">1 000 km de moins</span>, soit plus d’une heure de vol.</p>

---

<p class="petit">Pour aller plus loin : explorer le calcul avec l’applet GeoGebra.</p>
<a class="lien" href="https://www.geogebra.org/m/r6j7kzpf" target="_blank" rel="noopener">Applet GeoGebra →</a>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>La projection gnomonique</h2>
<p>Une carte où les grands cercles deviennent des droites.</p>
</div>
<i data-part="proj" hidden></i>

---

<p style="max-width:860px;margin:0 auto">La <span class="imp">projection gnomonique</span> est une projection cartographique azimutale qui transforme les <span class="imp">grands cercles en lignes droites</span>.</p>
<p class="petit fragment fade-up">On projette depuis le <b>centre de la sphère</b> sur un plan tangent.</p>

---

<h3>Du globe à la carte</h3>
<div class="sw" data-w="gnomonique" data-prevent-swipe></div>

---

{{< qcm
    q=`Sur une carte en projection gnomonique, le trajet le plus court entre deux villes est…`
    a1=`une courbe qui s’approche du pôle`
    a2=`un segment de droite`
    a3=`un arc de parallèle`
    a4=`ça dépend des villes choisies`
    bonne="2"
    expl=`Le plan défini par le centre O et les deux villes coupe le plan tangent selon une <b>droite</b> : le grand cercle (trajet le plus court) devient un <b>segment</b>. En contrepartie, les distances et les formes sont très déformées loin du point de tangence.` >}}

---

<p style="max-width:860px;margin:0 auto">Cette projection aurait été développée par <b>Thalès</b> pour cartographier les étoiles :<br>ce serait ainsi la <span class="imp">plus ancienne projection cartographique</span>.</p>

{{% /section %}}

---

<h3>À retenir</h3>
<ul class="liste" style="font-size:.78em">
<li>La Terre tourne de $15^\circ$ par heure : rester à midi demande d’aller aussi vite que le Soleil ($\approx 1\,179$ km/h à 45° N).</li>
<li>Le parallèle n’est <span class="imp">pas</span> le plus court chemin : c’est un <span class="imp">petit cercle</span>.</li>
<li>Le plus court chemin suit un arc de <span class="imp">grand cercle</span> ($\approx 8\,400$ km au lieu de 9 435 km).</li>
<li>Sur une carte gnomonique, les grands cercles sont des <span class="imp">droites</span>.</li>
</ul>

---

<p><a href="https://coursphychi.github.io/1es/terre/terre1/#se-déplacer-sur-une-sphère">↩ Retour au site</a></p>

<script src="/js/soleil/core.js"></script>
<script src="/js/soleil/geo.js"></script>
<script src="/js/soleil/earth.js"></script>
<script src="/js/terre/geom.js"></script>
<script src="/js/terre/preuves.js"></script>
<script src="/js/terre/carte.js"></script>
<script src="/js/terre/avion.js"></script>
