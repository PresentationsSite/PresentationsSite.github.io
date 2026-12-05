+++
title = "Lune"
outputs = ["Reveal"]
[reveal_hugo]
theme = "black"
custom_css = "css/terre.css"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Lune » (1ère enseignement scientifique, thème Terre, partie 2, seconde moitié).
  Style : static/css/terre.css (qui reprend static/css/soleil.css) · Animations : static/js/terre/lune.js
  (la distance Terre-Lune par parallaxe est dans la présentation « La Terre dans l'Univers » : static/js/terre/univers.js)
  Socle commun (animations .sw, QCM) : static/js/soleil/core.js
  Chaque animation se place avec :  <div class="sw" data-w="nom" data-prevent-swipe></div>
-->

<div class="hero">
<h1>La Lune</h1>
<p class="sub">Notre satellite, sa distance,<br>ses phases et sa face cachée</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties</p>
</div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="num-aristote" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffc766"/><feComposite in2="ring" operator="in"/></filter><filter id="num-horizon" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter><filter id="num-erato" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter><filter id="num-reperage" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter><filter id="num-proj" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter></svg>
<i data-part="intro" hidden></i>

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>Un satellite parmi d’autres</h2>
<p>La Terre est-elle la seule planète à avoir un satellite naturel&nbsp;?</p>
</div>
<i data-part="aristote" hidden></i>

---

<h3>Les satellites des planètes</h3>
<div class="stats">
<div class="fragment fade-up"><b>≈ 270</b><span>Saturne</span></div>
<div class="fragment fade-up"><b>&gt; 90</b><span>Jupiter</span></div>
<div class="fragment fade-up"><b>29</b><span>Uranus</span></div>
<div class="fragment fade-up"><b>16</b><span>Neptune</span></div>
<div class="fragment fade-up"><b>2</b><span>Mars</span></div>
<div class="fragment fade-up"><b>1</b><span>Terre</span></div>
</div>
<p class="petit fragment fade-up">Mars en a deux, mais elles sont très moches : voir <a class="lien" href="https://solarsystem.nasa.gov/resources/2358/phobos-3d-model/">Phobos</a> et <a class="lien" href="https://solarsystem.nasa.gov/resources/2434/deimos-3d-model/">Deimos</a>.<br>Nombres arrondis, en constante augmentation (2025).</p>

---

<h3>Au moins notre Lune est ronde</h3>
<p class="petit">Il suffit d’être assez gros : la gravité écrase les bosses.</p>
<div class="photo"><img src="https://images.prismic.io/sketchplanations/67ee6d8c-6aab-4331-85df-e95b3a9eff69_148941285091.jpg?auto=format&ixlib=react-9.0.3&h=1887.1794871794873&w=1600&q=75&dpr=1" alt="Les astres assez massifs sont sphériques" style="max-height:480px" onerror="this.parentNode.style.display='none'"></div>

---

<div style="display:flex;gap:28px;align-items:center;justify-content:center">
<div class="photo" style="flex:0 0 33%"><img src="/lunebasket.png" alt="Lune dans un panier de basket" style="max-height:520px"></div>
<div class="photo" style="flex:0 0 33%"><img src="/lunerouge.png" alt="Lune rouge pendant une éclipse totale" style="max-height:520px"></div>
</div>
<p class="petit fragment fade-up">La Lune orangée à l’horizon, la Lune rouge d’une éclipse totale :<br>toujours la même Lune.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>Que savons-nous de la Lune ?</h2>
<p>Missions Apollo, mesures et expériences</p>
</div>
<i data-part="horizon" hidden></i>

---

<h3>Une Lune bien connue</h3>
<div class="stats">
<div class="fragment fade-up"><b>1 737 km</b><span>rayon (0,27 R<sub>T</sub>)</span></div>
<div class="fragment fade-up"><b>1/81</b><span>de la masse de la Terre</span></div>
<div class="fragment fade-up"><b>1,62 m/s²</b><span>pesanteur à la surface (≈ g / 6)</span></div>
<div class="fragment fade-up"><b>aucune</b><span>atmosphère</span></div>
</div>

---

<div style="display:flex;gap:28px;align-items:center;justify-content:center">
<div class="photo" style="flex:0 0 36%"><img src="/landingsites.png" alt="Sites d’alunissage des missions Apollo" style="max-height:540px"></div>
<div style="flex:1;text-align:left;font-size:.78em">
<p class="fragment fade-up"><span class="imp">6 alunissages</span> habités : Apollo 11, 12, 14, 15, 16, 17 (1969-1972).</p>
<p class="fragment fade-up"><span class="imp">12 hommes</span> ont marché sur la Lune.</p>
<p class="fragment fade-up">Retour de <b>382 kg</b> d’échantillons de roches.</p>
</div></div>

---

<div class="photo"><img src="/lunarrover.png" alt="Le rover lunaire des missions Apollo" style="max-height:540px"></div>
<p class="petit">Le rover lunaire (missions Apollo 15 à 17).</p>

---

{{< youtube-slide id="bVNTNeNMH8Q" ratio="16x9" >}}

---

<h3>Le marteau et la plume (Apollo 15, 1971)</h3>
<div class="photo"><video src="/featherhammer.mp4" controls muted loop playsinline preload="metadata" data-autoplay style="width:min(760px,80vw);max-height:480px;background:#000"></video></div>
<p class="petit fragment fade-up">Sans atmosphère, pas de frottement : <span class="imp">tous les objets tombent de la même façon</span>.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>À quelle distance ?</h2>
<p>La télémétrie laser</p>
</div>
<i data-part="erato" hidden></i>

---

<div class="photo"><img src="/reflectlune1.png" alt="Station laser et réflecteurs sur la Lune" style="max-height:540px"></div>
<p class="petit">Des stations laser visent les <b>réflecteurs</b> déposés<br>par les missions Apollo (11, 14, 15) et soviétiques.</p>

---

<div style="display:flex;gap:28px;align-items:center;justify-content:center">
<div class="photo" style="flex:0 0 96%"><img src="/retroreflechissant.png" alt="Un réflecteur de la mission Apollo" style="max-height:480px"></div>
</div>
<p class="petit">Un réflecteur : des centaines de coins de cube qui renvoient<br>la lumière <b>exactement vers sa source</b>.</p>

---

{{< slide  background-image="/positionreflecteurs.png" background-size="contain" background-transition="concave">}}

---

<h3>Du temps de trajet à la distance</h3>
<p class="petit">L’impulsion laser revient après $\Delta t \approx 2{,}56$ s ; la lumière va à $c=3{,}00\times10^{8}$ m/s.</p>
<div class="formule fragment fade-up">$d=\dfrac{c\,\Delta t}{2}=\dfrac{3{,}00\times10^{8}\times 2{,}56}{2}\approx 3{,}84\times10^{8}\ \text{m}$</div>
<p class="petit fragment fade-up">Soit <b>384 000 km</b>. Précision actuelle : <span class="imp">environ 1 mm</span>.<br>
La Lune s’éloigne d’environ <b>3,8 cm par an</b>.</p>

---

{{< qcm
    q=`Un laser aller-retour Terre-Lune dure $\Delta t = 2{,}6$ s. La distance Terre-Lune est environ…`
    a1=`$7{,}8\times10^{8}$ m`
    a2=`$3{,}9\times10^{8}$ m`
    a3=`$3{,}9\times10^{5}$ m`
    a4=`$7{,}8\times10^{5}$ km`
    bonne="2"
    expl=`La lumière fait <b>l’aller-retour</b> : $d=c\Delta t/2=3{,}0\times10^{8}\times2{,}6/2\approx3{,}9\times10^{8}$ m.` >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">04</span><h2>Phases et face cachée</h2>
<p>Pourquoi la Lune change-t-elle d’aspect ?</p>
</div>
<i data-part="reperage" hidden></i>

---

<h3>Les phases, du croissant à la pleine Lune</h3>
<div class="photo"><img src="/exercicelune.png" alt="Phases de la Lune et schéma Soleil-Terre-Lune" style="max-height:540px"></div>

---

<h3>Les phases de la Lune : animation</h3>
<div class="sw" data-w="phases-lune" data-prevent-swipe></div>

---

<h3>Deux périodes, 27,3 jours et 29,5 jours</h3>
<div class="cartes">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Révolution sidérale</b>Retour devant la <span class="imp">même étoile</span> : <b>27,3 j</b>.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Mois synodique</b>Retour à la <span class="imp">même phase</span>&nbsp;: <b>29,5 j</b>. La Terre a avancé sur son orbite, il faut ≈ 2 jours de plus.</div>
</div>
<div class="formule fragment fade-up" style="font-size:.85em">$\dfrac{1}{T_\text{syn}}=\dfrac{1}{T_\text{sid}}-\dfrac{1}{T_\text{Terre}}\ \Rightarrow\ T_\text{syn}=\dfrac{1}{\frac{1}{27{,}3}-\frac{1}{365{,}25}}\approx 29{,}5\ \text{j}$</div>

{{%note%}}
période de révolution : 27,3 jours.
Mais il faut deux jours de plus pour que la Lune montre sa même phase : période synodique 29,5 jours.
{{%/note%}}


---

<h3>Pourquoi toujours la même face ?</h3>
<div class="sw" data-w="face-lune" data-prevent-swipe></div>

---

<h3>Un croissant à la tombée de la nuit</h3>
<div class="photo"><img src="/croissantlune.png" alt="Croissant de Lune au-dessus d’un temple grec" style="max-height:440px"></div>
<p class="petit">Pourquoi ne voit-on jamais un tel croissant <b>au milieu de la nuit</b> ?</p>
<p class="petit fragment fade-up">Un croissant est <span class="imp">proche du Soleil dans le ciel</span> :<br>il se couche (ou se lève) peu après (ou avant) lui.</p>

<!-----

<h3>La boulangerie</h3>
<div class="photo"><img src="/boulangerie.png" alt="Pancarte Boulanger authentique" style="height:430px;width:290px;object-fit:cover;object-position:100% 50%"></div>
<p class="petit">Pourquoi cette pancarte pose-t-elle problème <b>dans l’hémisphère nord</b> ?</p>
<p class="petit fragment fade-up">Ce croissant, éclairé à droite, est un <span class="imp">premier croissant</span> : visible le soir juste après le coucher du Soleil, pas la nuit ni au petit matin où travaille le boulanger.</p>
-->

---

<div style="display:flex;gap:28px;align-items:center;justify-content:center">
<div class="photo" style="flex:0 0 52%"><img src="/exolune2.png" alt="Un croissant de Lune éclairé à gauche" style="max-height:440px"></div>
<div style="flex:1;text-align:left;font-size:.72em">
<p>À quelle heure approximative se lève la Lune lorsqu’elle a cet aspect ?</p>
<p class="petit">3 h · 6 h · 9 h · 12 h<br>avant ou après le Soleil ?</p>
<p class="fragment fade-up">Éclairé à gauche : <span class="imp">dernier croissant</span>. Il se lève vers <b>3 h</b>, avant le Soleil.</p>
</div></div>

---

{{< qcm
    q=`Dans l’hémisphère nord, on voit un croissant <b>éclairé à droite</b> en début de soirée. La Lune est…`
    a1=`décroissante, elle se lève avant le Soleil`
    a2=`croissante, visible peu après le coucher du Soleil`
    a3=`pleine, elle culmine à minuit`
    a4=`nouvelle, elle est entre la Terre et le Soleil`
    bonne="2"
    expl=`Éclairé à droite : <b>premier croissant</b>. La Lune est proche du Soleil, elle se couche peu après lui : on la voit le soir, vers l’ouest.` >}}

{{% /section %}}

---

<h3>À retenir</h3>
<ul class="liste" style="font-size:.78em">
<li>La Lune est à <span class="imp">384 000 km</span> (≈ 60 rayons terrestres) : mesure par <b>télémétrie laser</b>, $d=c\Delta t/2$.</li>
<li>Les <span class="imp">phases</span> viennent de la position relative Soleil-Terre-Lune, pas de l’ombre de la Terre.</li>
<li>Révolution : <b>27,3 j</b> ; retour de la même phase : <b>29,5 j</b>.</li>
<li>La Lune présente toujours la <span class="imp">même face</span> : sa rotation propre dure autant que sa révolution.</li>
</ul>

---

<p><a class="lien" href="https://presentationssite.github.io/1es/terre2/">← La Terre dans l’Univers</a>&nbsp;&nbsp;<a class="lien" href="https://coursphychi.github.io/1es/terre/terre2/">↩ Retour au site</a></p>

<script src="/js/soleil/core.js"></script>
<script src="/js/terre/lune.js"></script>
