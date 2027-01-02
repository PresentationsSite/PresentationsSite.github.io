+++
title = "Soleil"
outputs = ["Reveal"]
[reveal_hugo]
theme = "black"
custom_css = "css/soleil.css"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Soleil » (1ère enseignement scientifique).
  Style : static/css/soleil.css · Animations interactives : static/js/soleil/*.js
  QCM : shortcode layouts/shortcodes/qcm.html (4 propositions numérotées 1 à 4, vote aux doigts ;
  → ou « Voir la réponse » pour révéler, touches 1-4 pour surligner une proposition).
  Chaque animation se place avec :  <div class="sw" data-w="nom" data-prevent-swipe></div>
-->

<div class="hero">
<div class="hero-sun"></div>
<h1>Le Soleil</h1>
<p class="sub">Rayonnement, couleur des étoiles<br>et bilan radiatif de la Terre</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties</p>
</div>
<svg width="0" height="0" style="position:absolute;color:var(--acc)" aria-hidden="true"><filter id="num-outline" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="currentColor"/><feComposite in2="ring" operator="in"/></filter></svg>
<i data-part="intro" hidden></i>

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>Rayonnement solaire</h2>
<p>D’où vient la puissance phénoménale du Soleil ?</p>
</div>
<i data-part="intro" hidden></i>

---

<h3>Le Soleil, à l’échelle</h3>
<div class="sw" data-w="echelle" data-prevent-swipe></div>

---

<h3>Une étoile à 150 millions de kilomètres</h3>
<div class="sw" data-w="distance" data-prevent-swipe></div>

---

<h3>La fusion de l’hydrogène</h3>
<div class="sw" data-w="ppchain" data-prevent-swipe></div>

---

<h3>La puissance rayonnée par le Soleil</h3>
<div class="sw" data-w="puissance" data-prevent-swipe></div>

---

<p>L’<span class="imp">énergie</span> $E$ mesure la capacité<br>à chauffer et à bouger un objet.</p>
<p class="fragment fade-up">La <span class="imp">puissance</span> $P$, c’est le taux de conversion<br>de l’énergie $E$, sa vitesse de variation.</p>
<div class="formule fragment fade-up">$E=P\times t$</div>
<p class="fragment fade-up" style="font-size:.7em">où $E$ est en joules (J) si $P$ est en watts (W)<br>et $t$ en secondes (s).</p>

---

{{< qcm
    q=`La puissance du Soleil est $P\approx 3{,}85\times10^{26}\ \mathrm{W}$.<br>Quelle énergie libère-t-il en <b>une microseconde</b> (<span style="white-space:nowrap">$10^{-6}$ s</span>) ?`
    a1=`$3{,}85\times10^{17}$ J`
    a2=`$3{,}85\times10^{20}$ J`
    a3=`$3{,}85\times10^{26}$ J`
    a4=`$3{,}85\times10^{32}$ J`
    bonne="2"
    expl=`$E=P\times t=3{,}85\times10^{26}\times10^{-6}=3{,}85\times10^{20}$ J, soit environ <b>les deux tiers de la consommation énergétique annuelle de l’humanité</b> ($\approx 6\times10^{20}$ J) en un millionième de seconde !` >}}

---

<div style="display:flex;align-items:center;justify-content:center;gap:40px;max-width:900px;margin:0 auto">
<img src="/einstein.png" alt="Albert Einstein" style="height:260px;flex:none;filter:invert(1);mix-blend-mode:screen;-webkit-mask-image:radial-gradient(ellipse at center,#000 55%,transparent 100%);mask-image:radial-gradient(ellipse at center,#000 55%,transparent 100%);border:none;background:none;box-shadow:none;margin:0">
<div style="text-align:left;font-size:.78em;width:540px;flex:none">Grâce à la fameuse formule d’Einstein <span class="imp">$E=mc^2$</span> qui lie la masse<br>à l’énergie, on déduit que l’énergie libérée par le Soleil pendant une microseconde correspond à une <span class="imp">perte de masse</span> de $E/c^2=\ldots$</div>
</div>

---

{{< qcm
    q=`Cette énergie ($3{,}85\times10^{20}$ J) correspond à une perte de masse $m=E/c^2$.<br>Avec $c\approx3\times10^{8}$ m/s, on trouve environ…`
    a1=`4,3 g`
    a2=`4,3 kg`
    a3=`4,3 tonnes`
    a4=`4,3 kilotonnes`
    bonne="3"
    expl=`$m=\dfrac{E}{c^2}=\dfrac{3{,}85\times10^{20}}{(3\times10^{8})^2}\approx4{,}3\times10^{3}$ kg. Le Soleil perd donc <b>≈ 4,3 millions de tonnes de masse chaque seconde</b> (et il en a $2\times10^{30}$ kg : pas d’inquiétude pour quelques milliards d’années).` >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>Couleur des étoiles</h2>
<p>La température d’une étoile se lit dans sa lumière.</p>
</div>
<i data-part="etoiles" hidden></i>

---

<p>Dans l’espace, deux corps peuvent<br>échanger de l’énergie à distance<br>via un <span class="imp">transfert thermique radiatif</span>.</p>
<p class="fragment fade-up">Tout corps ayant une température supérieure au zéro absolu (0 K = −273,15 °C) <span class="imp">rayonne</span> :<br>
c’est le rayonnement de <span class="imp">corps noir</span>.</p>

---

{{< qcm
    q=`Quand on <b>augmente la température</b> d’un corps noir, la longueur d’onde $\lambda_{max}$ du maximum de son spectre d’émission…`
    a1=`augmente`
    a2=`diminue`
    a3=`reste constante`
    a4=`augmente puis diminue`
    bonne="2"
    expl=`Plus le corps est chaud, plus son maximum d’émission se décale vers les <b>courtes longueurs d’onde</b> : il passe du rouge au jaune, puis au blanc-bleuté. Vérifions avec l’animation suivante.` >}}

---

<h3>Spectre d’un corps noir</h3>
<div class="sw" data-w="planck" data-prevent-swipe></div>

---

<p>La <span class="imp">loi de Wien</span> dit même que ces deux grandeurs sont inversement proportionnelles :</p>
<div class="formule">$$\lambda_{max}\propto \frac{1}{T}$$</div>
<p class="fragment fade-up" style="font-size:.7em">plus précisément : $\lambda_{max}\times T\approx 2{,}89\times10^{6}\ \text{nm}\cdot\text{K}$</p>

---

<h3>La constellation d’Orion</h3>
<div class="sw" data-w="orion" data-prevent-swipe></div>

{{%note%}}
Bételgeuse (supergéante rouge située à environ 500 al) en haut à gauche et Rigel (supergéante bleue environ 70 fois plus grosse que le Soleil et 40 000 fois plus lumineuse) en bas à droite.<br>
Betelgeuse est une des plus grandes étoiles connues. Son rayon s'étendrait entre l'orbite de Mars et Jupiter (mille fois plus grande que le Soleil !). Quand elle explosera, elle sera visible en plein jour pendant plusieurs jours avec une brillance comparable à celle de la Lune.
{{%/note%}}

---

<h3>Rigel et Bételgeuse : spectres observés</h3>
<div class="sw" data-w="spectres-etoiles" data-prevent-swipe></div>

{{%note%}}
Données : spectres observés de supergéantes de même type spectral que Rigel (B8 I) et Bételgeuse (M2 I), bibliothèque stellaire de Pickles (1998), flux de l'UV à 2,5 µm.<br>
Activité des élèves (spectre de Rigel tronqué, ≈ 360-780 nm) : on lit un maximum vers 385 nm, ce qui donne T = 2,89×10⁶ / 385 ≈ 7 500 K par la loi de Wien. La température de surface réelle de Rigel est plus élevée (≈ 12 100 K).<br>
Le bouton « Fenêtre 350–850 nm » reproduit cette situation. Le maximum vers 380 nm est bien réel (il apparaît aussi sur le spectre complet) : juste après le saut de Balmer (365 nm), le flux UV est fortement absorbé dans l'atmosphère de l'étoile (hydrogène, raies métalliques). Rigel n'est donc pas un corps noir parfait : appliquée au maximum du spectre observé, la loi de Wien sous-estime sa température (de même pour Bételgeuse : ≈ 3 200 K trouvés pour ≈ 3 600 K réels).
{{%/note%}}

---

<p>La loi de Wien sera toujours donnée&nbsp;:</p>
<div class="formule">$$T(\text{en K}) = \frac{2{,}89\times10^6}{\lambda_{max}(\text{en nm})}$$</div>

---

{{< qcm
    q=`D'après la loi de Wien, quelle est approximativement la température<br>de surface de Rigel ?`
    a1=`750 K`
    a2=`3 900 K`
    a3=`7 500 K`
    a4=`75 000 K`
    bonne="3"
    expl=`$T=\dfrac{2{,}89\times10^{6}}{385}\approx7\,500$ K. C’est une <b>estimation</b> : la température réelle de Rigel (≈ 12 000 K) est plus élevée, car l’étoile n’est pas un corps noir parfait (absorption dans l’UV). Bételgeuse, avec un maximum vers 900 nm, est bien plus froide (≈ 3 200 K trouvés pour ≈ 3 600 K réels).` >}}

---

<p>Avec sa température de surface de $5778\ \text{K}$,<br>le spectre du Soleil est centré<br>sur le rayonnement <span class="imp">visible</span> (sur le <span class="imp">vert</span>).</p>

---

<h3>Le spectre électromagnétique</h3>
<div class="sw" data-w="spectre-em" data-prevent-swipe></div>

---

<p>Le <span class="imp">blanc</span> du Soleil correspond au mélange des radiations visibles (toutes les couleurs du spectre).</p>
<p class="fragment fade-up">Il apparaît légèrement jaune (jusqu’à rouge) le matin et le soir à cause du filtre atmosphérique.</p>

---

<p>La Terre, elle, rayonne dans l’<span class="imp">infrarouge</span>,<br>à une longueur d’onde maximale d’environ 10 μm.</p>

---

<h3>Soleil et Terre : deux corps noirs</h3>
<div class="sw" data-w="planck2" data-prevent-swipe></div>

---

<p>On apprend plein de choses en<br>analysant la <span class="imp">lumière des étoiles</span> :</p>
<ul class="liste">
<li class="fragment fade-up">leur <span class="imp">température</span> de surface,<br>comme on l’a vu</li>
<li class="fragment fade-up">leur <span class="imp">composition chimique</span><br>(raies d’absorption dans le spectre)</li>
<li class="fragment fade-up">leur <span class="imp">mouvement</span> par rapport à la Terre<br>(décalage Doppler)</li>
<li class="fragment fade-up">la présence d’<span class="imp">exoplanètes</span><br>(transit ou effet Doppler)</li>
</ul>

---

<h3>Composition chimique : les raies</h3>
<div class="sw" data-w="raies" data-prevent-swipe></div>

---

{{< qcm
    q=`Le spectre d’une étoile présente une raie d’absorption sombre à <b>656 nm</b>.<br>Quel élément est présent dans son atmosphère ?`
    a1=`Le sodium`
    a2=`L’hydrogène`
    a3=`Le calcium`
    a4=`Le fer`
    bonne="2"
    expl=`656 nm est la raie <b>Hα de l’hydrogène</b>. Le sodium absorbe vers 589 nm, le calcium vers 394 et 397 nm.` >}}

---

<h3>Mouvement : l’effet Doppler</h3>
<div class="sw" data-w="doppler" data-prevent-swipe></div>

---

{{< qcm
    q=`Le spectre d’une galaxie lointaine est <b>décalé vers le rouge</b> par rapport au spectre de référence.<br>Cela signifie qu’elle…`
    a1=`se rapproche de nous`
    a2=`s’éloigne de nous`
    a3=`est plus chaude que le Soleil`
    a4=`est immobile`
    bonne="2"
    expl=`Un décalage vers les grandes longueurs d’onde (rouge) traduit un <b>éloignement</b> : $\Delta\lambda/\lambda=v/c$. Vers le bleu, ce serait un rapprochement.` >}}

---

<h3>Exoplanètes : transit et vitesses radiales</h3>
<div class="sw" data-w="transit" data-prevent-swipe></div>

---

{{< qcm
    q=`Une planète géante comme <b>Jupiter</b> (rayon ≈ 1/10 de celui du Soleil) passe devant son étoile. De combien la luminosité de l’étoile baisse-t-elle ?`
    a1=`0,01 %`
    a2=`0,1 %`
    a3=`1 %`
    a4=`10 %`
    bonne="3"
    expl=`La baisse est le rapport des surfaces des disques : $\left(\dfrac{R_p}{R_\star}\right)^2\approx\left(\dfrac1{10}\right)^2=1\,\%$. Pour la Terre, ce n’est que 0,008 % : bien plus difficile à détecter !` >}}

---

{{< youtube-slide id="B-oZYm3L1JE" ratio="16x9" >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>Bilan radiatif 1</h2>
<p>L’énergie avec laquelle le Soleil arrose la Terre</p>
</div>
<i data-part="terre" hidden></i>

---

Comment pourrait-on trouver la valeur de la puissance que nous envoie le Soleil à tout moment&nbsp;?

<p class="fragment fade-up">Rappel : un panneau d'$\pu{1 m2}$ face au Soleil reçoit 1361 W en dehors de l'atmosphère (constante solaire $K$).</p>

---

<h3>La Terre intercepte un disque de rayons</h3>
<div class="sw" data-w="disque" data-prevent-swipe></div>

---

<p>La puissance solaire totale absorbée<br>par la Terre (sol et atmosphère) vaut alors :</p>
<div class="formule fragment fade-up">$\displaystyle 70\%\times K\times\pi R_T^2\approx \pu{1,2E17 W}$</div>
<p class="fragment fade-up">En un an, la Terre reçoit donc une énergie de :</p>
<div class="fragment fade-up formule">$\pu{3,8E24 J}=\pu{3,8 YJ}$</div>

---

À votre avis, comment se compare cette valeur par rapport aux autres sources d'énergie ?


---

<h3>Le Soleil face aux autres sources</h3>
<div class="sw" data-w="energies" data-prevent-swipe></div>


---

<div class="energies">
<svg viewBox="0 0 960 650" role="img" aria-label="Sphères de volume proportionnel à l’énergie : énergie solaire reçue en un an 3 800 ZJ ; charbon 26, pétrole 11, gaz naturel 6,9, uranium 5,8 (réserves totales estimées) ; vent 3,2, biomasse 0,13, hydraulique 0,11, marées 0,09 (par an) ; consommation mondiale annuelle 0,6 ZJ">
<defs><radialGradient id="ecl-halo"><stop offset=".62" stop-color="#ffab3a" stop-opacity=".62"/><stop offset=".72" stop-color="#ff8a24" stop-opacity=".26"/><stop offset=".86" stop-color="#ff7a1a" stop-opacity=".08"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient></defs>
<circle class="halo" cx="165" cy="325" r="455" fill="url(#ecl-halo)"/>
<image class="sol" href="/soleil/energies/soleil.webp" x="-135" y="25" width="600" height="600"/>
<g class="s"><text x="165" y="250" font-size="25">Énergie solaire reçue<tspan x="165" dy="31">par la Terre en un an</tspan></text><text x="165" y="350" font-size="62" font-weight="800">3 800 ZJ</text><text x="165" y="396" font-size="25">= 3,8 × 10<tspan font-size="17" dy="-9">24</tspan><tspan dy="9"> J = 3,8 YJ</tspan></text></g>
<text class="t" x="505" y="34">Réserves totales estimées</text>
<image class="sp" style="animation-delay:0.24s" href="/soleil/energies/charbon.webp" x="506.0" y="61.0" width="113.9" height="113.9"/>
<text class="n" x="563" y="204">charbon</text><text class="v" x="563" y="228">26 ZJ</text>
<image class="sp" style="animation-delay:0.33s" href="/soleil/energies/petrole.webp" x="647.2" y="75.2" width="85.5" height="85.5"/>
<text class="n" x="690" y="204">pétrole</text><text class="v" x="690" y="228">11 ZJ</text>
<image class="sp" style="animation-delay:0.42s" href="/soleil/energies/gaz.webp" x="762.4" y="81.4" width="73.2" height="73.2"/>
<text class="n" x="799" y="204">gaz naturel</text><text class="v" x="799" y="228">6,9 ZJ</text>
<image class="sp" style="animation-delay:0.51s" href="/soleil/energies/uranium.webp" x="868.5" y="83.5" width="69.1" height="69.1"/>
<text class="n" x="903" y="204">uranium</text><text class="v" x="903" y="228">5,8 ZJ</text>
<text class="t" x="505" y="302">Ressources renouvelables, par an</text>
<image class="sp" style="animation-delay:0.60s" href="/soleil/energies/vent.webp" x="534.7" y="323.7" width="56.7" height="56.7"/>
<text class="n" x="563" y="406">vent</text><text class="v" x="563" y="430">3,2 ZJ</text>
<image class="sp" style="animation-delay:0.69s" href="/soleil/energies/biomasse.webp" x="680.3" y="342.3" width="19.5" height="19.5"/>
<text class="n" x="690" y="406">biomasse</text><text class="v" x="690" y="430">0,13 ZJ</text>
<image class="sp" style="animation-delay:0.78s" href="/soleil/energies/hydro.webp" x="789.8" y="342.8" width="18.4" height="18.4"/>
<text class="n" x="799" y="406">hydraulique</text><text class="v" x="799" y="430">0,11 ZJ</text>
<image class="sp" style="animation-delay:0.87s" href="/soleil/energies/marees.webp" x="894.4" y="343.4" width="17.2" height="17.2"/>
<text class="n" x="903" y="406">marées</text><text class="v" x="903" y="430">0,09 ZJ</text>
<rect class="c" x="505" y="480" width="455" height="84" rx="20"/>
<image class="sp" style="animation-delay:0.96s" href="/soleil/energies/terre.webp" x="536.8" y="505.8" width="32.4" height="32.4"/>
<text class="v g" x="592" y="515">Consommation mondiale en un an</text><text class="v g b" x="592" y="545">0,6 ZJ</text>
<text class="p" x="505" y="606">Le volume de chaque sphère est proportionnel à l’énergie.<tspan x="505" dy="22">1 ZJ (zettajoule) = 10<tspan font-size="11" dy="-6">21</tspan><tspan dy="6"> J</tspan></tspan></text>
</svg>
</div>

---

On remarque que l’énergie solaire reçue par la Terre en un an est environ <span class="imp fragment">$6\\,000$</span> fois supérieure à la consommation énergétique mondiale annuelle&nbsp;! 

<p class="fragment fade-up">Le 1<sup>er</sup> janvier à 1 h 30 du matin, la Terre a déjà<br>reçu du Soleil autant d'énergie que l'humanité en consomme en une année entière...</p>

---

Parmi les différentes sources d'énergie utilisées par l'humanité, la plupart sont en fait une conversion de l'énergie solaire. 

<p class="fragment fade-up">Pour lesquelles n'est-ce pas le cas ?</p>

---

<h3>Le Soleil, source cachée de nos énergies</h3>
<div class="sw" data-w="origine-solaire" data-prevent-swipe></div>

{{% note %}}
Film d’environ 1 min 25, sans son. Pause : bouton ou clic sur l’image. Les boutons mènent directement à chaque partie ; la barre du bas permet d’avancer ou de reculer.

Biomasse : la photosynthèse ne stocke qu’une petite part de l’énergie lumineuse reçue (de l’ordre de 1 % pour les cultures).

Énergies fossiles : le charbon vient surtout de végétaux terrestres (beaucoup datent du Carbonifère, il y a environ 300 millions d’années), le pétrole et le gaz surtout de plancton marin, souvent plus récent (quelques dizaines à quelques centaines de millions d’années). L’horloge du film est donc un ordre de grandeur. La fossilisation est bien trop lente pour que ces énergies se renouvellent à notre échelle.

Éolien : l’exemple est la brise de mer (le jour). À grande échelle, le moteur est le même (équateur plus chauffé que les pôles), mais la rotation de la Terre dévie les vents (effet de Coriolis).

Réponse à la question précédente : le nucléaire (noyaux d’uranium, formés dans des étoiles avant la naissance du Soleil), la géothermie (chaleur interne de la Terre, en grande partie d’origine radioactive) et les marées (gravitation de la Lune et du Soleil : le Soleil y participe, mais pas par son rayonnement).
{{% /note %}}

---

<h3>Irradiance et distance au Soleil</h3>
<p class="irr-def"><b class="imp">Irradiance $I$</b> : puissance reçue par un panneau de <b>1 m²</b> orienté face au Soleil (en W/m²).</p>
<div class="sw" data-w="irradiance-distance" data-prevent-swipe></div>
<div class="irr-loi fragment fade-up"><span>L’irradiance est <b class="imp">inversement proportionnelle<br>au carré de la distance</b> au Soleil :</span><span class="formule">$\displaystyle I\propto\frac{1}{d^2}$</span></div>

{{% note %}}
Faire prévoir avant de cliquer : « si on double la distance, que devient la puissance reçue par le panneau ? » (beaucoup répondent ÷ 2). Chaque carte déplace le panneau puis affiche la réponse ; on peut aussi faire glisser le panneau.

Valeurs hors atmosphère : 1 u.a. → 1361 W ; 2 u.a. → 340 W (÷ 4) ; 3 u.a. → 151 W (÷ 9) ; 0,5 u.a. → 5444 W (× 4).

Vignette de droite : deux fois plus loin, le Soleil paraît deux fois moins large et deux fois moins haut, donc sa surface apparente est divisée par 4, comme l’irradiance. L’explication par l’étalement de la lumière est sur la diapositive suivante.

1 u.a. (unité astronomique) = distance moyenne Terre-Soleil, environ 150 millions de km.
{{% /note %}}

---

<h3>Pourquoi 1/d² ?</h3>
<div class="sw" data-w="carre-inverse" data-prevent-swipe></div>

---

<p>La trajectoire de la Terre autour du Soleil n’est pas tout à fait circulaire ; elle est <span class="imp">elliptique</span>.</p>
<p class="fragment fade-up">L’excentricité de cette ellipse<br>est néanmoins très faible.</p>

---

{{< qcm
    q=`Selon vous, à quelle période de l’année la Terre est-elle <b>au plus proche</b> du Soleil ?`
    a1=`En janvier`
    a2=`En avril`
    a3=`En juillet`
    a4=`En octobre`
    bonne="1"
    expl=`<b>Début janvier</b> (périhélie : 147 millions de km), alors que c’est l’hiver dans l’hémisphère nord ! L’aphélie a lieu début juillet (152 millions de km).` >}}

---

<h3>Faisons varier l’excentricité</h3>
<div class="sw" data-w="excentricite" data-prevent-swipe></div>

---

<p><b class="imp">On ne peut donc pas expliquer les saisons par la variation de la distance Terre-Soleil !</b></p>
<p class="fragment fade-up">Comment les expliquer alors ?</p>
<p class="fragment fade-up">Les saisons sont dues à l’<span class="imp">inclinaison de l'axe de rotation de la Terre</span> !</p>

<p class="fragment fade-up">Mais n'allons pas trop vite... Étudions d'abord l'effet de la sphéricité de la Terre sur la répartition du rayonnement solaire.</p>

---

Pourquoi fait-il plus froid aux pôles qu'à l'équateur ?


<p class="fragment fade-up">Les rayons du Soleil y sont en moyenne plus <span class="imp">rasants</span> (le Soleil est moins haut dans le ciel)&nbsp;!</p>

---

<h3>Irradiance et inclinaison</h3>
<p class="fragment fade-up" style="font-size:.7em">Le rayonnement solaire ne touche pas aussi efficacement toute la surface terrestre : l’<span class="imp">inclinaison des rayons</span> par rapport à la surface<br>modifie la puissance par m² reçue.</p>

---

<h3>Inclinaison des rayons et irradiance</h3>
<div class="sw" data-w="inclinaison" data-prevent-swipe></div>

---

<p>Quand le Soleil est à <span class="imp">30°</span> au-dessus de l’horizon,<br>un faisceau de 1 m² de section éclaire au sol<br>une surface de <span class="imp">2 m²</span>, alors que la même section<br>n’éclaire que 1 m² lorsque le Soleil est à la verticale.</p>
<p class="fragment fade-up">Conséquence : plus le Soleil est <span class="imp">bas</span>, plus son énergie s’étale sur le sol, et <span class="imp">moins le sol est chauffé</span>.</p>


---

<h3>Éclairement moyen selon la latitude</h3>
<div class="sw" data-w="globe-insol" data-mode="annuel" data-prevent-swipe></div>

---

<p>Sans surprise, on retrouve un <span class="imp">maximum</span> d’énergie reçue au niveau de l’équateur et un <span class="imp">minimum</span><br>au niveau des pôles.</p>
<p class="fragment fade-up">Les températures moyennes au sol suivent logiquement (mais pas parfaitement)<br>ce gradient de l’équateur aux pôles.</p>

---

<div class="photo"><img src="/tempglobe.png" alt="Températures moyennes annuelles au sol" style="max-height:600px"></div>

---

<p>Plutôt qu’une moyenne annuelle,<br>regardons maintenant l’évolution<br>de l’éclairement <span class="imp">au cours de l’année</span>.</p>

---

<h3>L’éclairement au fil de l’année</h3>
<div class="sw" data-w="globe-insol" data-play="1" data-prevent-swipe></div>

{{% note %}}
Question probable : pourquoi l’éclairement monte-t-il autant aux pôles, bien au-delà du double de la moyenne annuelle (pointillés) ?

Le facteur 2 est juste, mais pour la moyenne des six mois de jour. Au pôle, l’élévation du Soleil reste presque constante pendant 24 h, égale à la déclinaison δ : l’éclairement moyen du jour vaut S₀ × sin δ. Sur l’année, c’est à peu près une sinusoïde dont on ne garde que la partie positive (redressement simple alternance). Pour un maximum M : moyenne sur les six mois de jour = 2M/π, moyenne annuelle = M/π. Le maximum vaut donc environ π fois la moyenne annuelle.

Pôle Nord : moyenne annuelle 172 W/m² ; moyenne des six mois de jour 338 W/m² (× 2) ; 21 juin 524 W/m² (× 3).

Le 21 juin, le pôle Nord dépasse même l’équateur (385 W/m²) : Soleil à 23,4° seulement, mais pendant 24 h, contre 12 h à l’équateur avec un maximum de 66,6°.

Pourquoi fait-il froid quand même ? Ces valeurs sont prises au sommet de l’atmosphère. Au sol, les rayons rasants traversent plus d’air, la glace en réfléchit une grande partie, et il y a six mois de nuit.

Pôle Sud le 21 décembre : environ 559 W/m², davantage que le pôle Nord en juin, car la Terre est alors plus proche du Soleil (périhélie début janvier).
{{% /note %}}

---

<p>Comment expliquer ces variations saisonnières ?</p>
<p class="fragment fade-up">C’est là que l’<span class="imp">inclinaison de l’axe de rotation</span><br>de la Terre entre en jeu.</p>

---

<h3>Orbite, axe incliné et saisons</h3>
<div class="sw" data-w="saisons" data-prevent-swipe></div>

---

<p>L’<span class="imp">élévation</span> (ou hauteur)<br>du Soleil est l’angle<br>(compris entre 0° et 90°)<br>entre les rayons du Soleil et le sol.</p>

---

<p>Au cours d’une journée, l’élévation du Soleil<br>est bien sûr maximale à <span class="fragment" style="font-weight:normal">midi</span>.</p>
<p class="fragment fade-up">On parle ici du <span class="imp">midi solaire</span> qui peut être décalé<br>par rapport au midi administratif.</p>

---

<p>Et on l'a vu, <span class="imp">l’élévation du Soleil à midi</span><br>dépend de la <span class="imp">latitude</span> : en moyenne sur l’année,<br>plus on s’approche des pôles, plus elle est faible.</p>

---

Ce que l'<span class="imp">inclinaison de l'axe de rotation</span> ajoute, c'est une <span class="imp">variation</span> de l'élévation du Soleil à midi <span class="imp">au cours de l'année</span>, et cette variation est opposée d'un hémisphère à l'autre.

---


<h3>Trajectoire du Soleil et élévation</h3>
<div class="sw" data-w="trajectoire" data-prevent-swipe></div>


---

<p>Au cours de l’année, l’élévation du Soleil<br>est maximale dans l’hémisphère Nord le jour<br><span class="fragment" style="font-weight:normal">du <span class="imp">solstice d’été</span> (autour du 21 juin).</span></p>
<p class="fragment fade-up">Et minimale le jour <span class="fragment" style="font-weight:normal">du <span class="imp">solstice d’hiver</span><br>(autour du 21 décembre).</span></p>

---

<p>Cette inclinaison donne aussi tout leur sens<br>à des <span class="imp">cercles particuliers</span> du globe :<br>l’<span class="imp">équateur</span>, les <span class="imp">tropiques</span>, les <span class="imp">cercles polaires</span>.</p>
<p class="fragment fade-up" style="font-size:.6em">On reprend ici l’activité <a href="https://coursphychi.github.io/act-hauteur.pdf" target="_blank" rel="noopener">« Saisons et hauteur du Soleil »</a>.</p>

---

<h3>Tropiques et cercles polaires</h3>
<div class="sw" data-w="cercles" data-prevent-swipe></div>

{{% note %}}
Vue « de côté » : l’œil (vignette) regarde la Terre perpendiculairement à la direction du Soleil, les rayons arrivent donc horizontalement de la gauche.
Faire défiler l’année : l’axe garde la même direction dans l’espace, donc, vu d’ici, il penche vers le Soleil en juin, s’en écarte en décembre et penche vers nous / loin de nous aux équinoxes.
Le rayon central arrive perpendiculairement au sol (Soleil au zénith à midi) : ce point se déplace entre les deux tropiques, jamais au-delà.
Les zones colorées sont celles qui restent entièrement du côté jour (ou nuit) pendant toute une rotation : leurs limites atteignent les cercles polaires aux solstices.
{{% /note %}}

---

{{< qcm
    q=`En quels lieux le Soleil peut-il passer <b>au zénith</b> (rayons perpendiculaires au sol) à midi, au moins un jour dans l’année ?`
    a1=`Uniquement sur l’équateur`
    a2=`Entre les deux tropiques`
    a3=`Entre les deux cercles polaires`
    a4=`Partout sur Terre, si on choisit bien le jour`
    bonne="2"
    expl=`Le point où les rayons arrivent à la verticale du sol se déplace au fil de l’année entre <b>23,5° N</b> (solstice de juin) et <b>23,5° S</b> (solstice de décembre) : ce sont les tropiques. En France métropolitaine, le Soleil n’est donc jamais au zénith.` >}}

---

{{< qcm
    q=`Le <b>21 décembre</b>, que se passe-t-il au nord du <b>cercle polaire arctique</b> (66,5° N) ?`
    a1=`Le Soleil ne se couche pas de la journée`
    a2=`Le Soleil ne se lève pas de la journée`
    a3=`Le Soleil passe au zénith à midi`
    a4=`Il y a 12 h de jour et 12 h de nuit`
    bonne="2"
    expl=`Ce jour-là, le pôle Nord est incliné à l’opposé du Soleil : toute la calotte située au-delà de 90° − 23,5° = <b>66,5° N</b> reste dans l’ombre pendant une rotation complète. C’est la <b>nuit polaire</b> ; au même moment, il fait jour 24 h sur 24 au-delà de 66,5° S.` >}}

---

{{< qcm
    q=`Si l’axe de rotation de la Terre était incliné de <b>30°</b> (au lieu de 23,5°), à quelles latitudes seraient les <b>tropiques</b> et les <b>cercles polaires</b> ?`
    a1=`Tropiques : 23,5° · cercles polaires : 66,5°`
    a2=`Tropiques : 30° · cercles polaires : 60°`
    a3=`Tropiques : 30° · cercles polaires : 70°`
    a4=`Tropiques : 60° · cercles polaires : 30°`
    bonne="2"
    expl=`Les tropiques sont à une latitude égale à l’inclinaison de l’axe (30°) et les cercles polaires à <b>90° − 30° = 60°</b>. Ces cercles ne sont pas des conventions arbitraires : ils découlent directement de la géométrie de la Terre inclinée.` >}}

---

<h3>À retenir : les cercles particuliers</h3>
<div class="recap">
<div class="fragment fade-up" style="--c:#ffa53c"><b>Tropiques</b><span>23,5° N et 23,5° S</span><p>Les rayons du Soleil n’arrivent <span class="imp">perpendiculairement au sol</span> (Soleil au zénith à midi) qu’<b>entre les tropiques</b>. Sur les tropiques, cela n’arrive qu’une fois par an, au solstice.</p></div>
<div class="fragment fade-up" style="--c:#5adcff"><b>Cercles polaires</b><span>66,5° = 90° − 23,5°</span><p>Au-delà, il y a au moins un jour par an où le Soleil <span class="imp">ne se lève pas</span> (nuit polaire) et un jour où il <span class="imp">ne se couche pas</span> (jour polaire).</p></div>
<div class="fragment fade-up" style="--c:#ffffff"><b>Équateur</b><span>0°</span><p>Le Soleil y est au zénith aux <span class="imp">équinoxes</span>. Ces jours-là, il fait <span class="imp">12 h de jour partout</span> sur Terre.</p></div>
</div>
<p class="fragment fade-up" style="font-size:.6em">Leurs latitudes découlent de l’<span class="imp">inclinaison de 23,5°</span> de l’axe de rotation de la Terre.</p>

---

<h3>L’élévation à midi, géométriquement</h3>
<div class="sw" data-w="elevation-midi" data-prevent-swipe></div>

{{% note %}}
Même construction que dans la correction de l’activité : coupe de la Terre dans le plan qui contient l’axe et les rayons du Soleil (le méridien où il est midi).
B : point où les rayons sont perpendiculaires au sol (latitude δ) ; on prolonge ce rayon en pointillés jusqu’au centre.
P : le lieu étudié (latitude φ) ; on prolonge le rayon OP hors de la Terre (verticale du lieu) et on trace la tangente (horizon).
Les deux angles verts sont égaux (angles correspondants) : |φ − δ|. L’élévation h est son complémentaire : h = 90° − |φ − δ|.
Glisser le point P directement sur le globe, ou utiliser les boutons.
{{% /note %}}

---

{{< qcm
    q=`À <b>La Rochelle</b> (latitude ≈ 46° N), quelle est l’élévation du Soleil à midi le <b>21 juin</b> ?<br><span class="mut">(on prendra 23,5° pour l’inclinaison de l’axe de rotation de la Terre)</span>`
    a1=`23,5°`
    a2=`44°`
    a3=`67,5°`
    a4=`90°`
    bonne="3"
    expl=`Le 21 juin, les rayons sont perpendiculaires au sol sur le tropique du Cancer ($\delta=23{,}5^\circ$) : $h=90^\circ-|46^\circ-23{,}5^\circ|=67{,}5^\circ$. Le 21 décembre ($\delta=-23{,}5^\circ$), ce n’est plus que $90^\circ-69{,}5^\circ=20{,}5^\circ$.` >}}

---

<p>La <span class="imp">durée du jour</span> au cours de l’année est en lien direct avec l’élévation du Soleil.</p>

---

<h3>Durée du jour selon la latitude et la date</h3>
<div class="sw" data-w="duree-carte" data-prevent-swipe></div>

---

{{< qcm
    q=`Vrai ou faux ? À <b>La Rochelle</b> (46° N), le jour le plus long de l’année est celui du <b>solstice de juin</b> (21 juin).`
    a1=`Vrai`
    a2=`Faux`
    bonne="1"
    expl=`<b>Vrai</b> : le 21 juin, l’hémisphère Nord est incliné vers le Soleil ; à La Rochelle, le jour dure alors environ 15 h 35 (sans compter la réfraction atmosphérique, qui l’allonge un peu).` >}}

---

{{< qcm
    q=`Vrai ou faux ? À <b>Santiago du Chili</b> (33° S), le jour le plus long de l’année est aussi celui du <b>21 juin</b>.`
    a1=`Vrai`
    a2=`Faux`
    bonne="2"
    expl=`<b>Faux</b> : dans l’hémisphère Sud, le 21 juin est le jour le <b>plus court</b> de l’année (environ 9 h 45 à Santiago) ; c’est le début de l’hiver austral.` >}}

---

{{< qcm
    q=`Vrai ou faux ? À <b>Sydney</b> (34° S), la durée du jour est <b>minimale</b> le jour du <b>solstice de décembre</b> (21 décembre).`
    a1=`Vrai`
    a2=`Faux`
    bonne="2"
    expl=`<b>Faux</b> : le 21 décembre, l’hémisphère Sud est incliné vers le Soleil ; c’est le jour le <b>plus long</b> de l’année à Sydney (environ 14 h 15). C’est à La Rochelle que le jour est alors le plus court (environ 8 h 25).` >}}

---

<div class="qcm">
<div class="qcm-tag"><span class="qcm-hand">✍</span> Question</div>
<div class="qcm-q">Quelle est la durée du jour à <b>Reykjavik</b> (Islande, 64° N) le jour de l’<b>équinoxe de mars</b> (20 ou 21 mars) ?</div>
<div class="qcm-expl fragment"><b>12 h</b>, comme partout sur Terre ce jour-là ! À l’équinoxe, l’axe de rotation ne penche ni vers le Soleil ni à l’opposé : la limite entre le jour et la nuit passe par les deux pôles et coupe chaque parallèle en deux moitiés égales.</div>
<button type="button" class="qcm-go">Voir la réponse ▸</button>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">04</span><h2>Bilan radiatif 2</h2>
<p>Ce qui repart dans l’espace… et l’effet de serre</p>
</div>
<i data-part="serre" hidden></i>

---

{{< slide  background-video="/solarinsol.mp4" background-size="contain" background-transition="concave" background-video-loop="true">}}

---

<p>La vidéo précédente montre l’irradiation<br>solaire <span class="imp">au niveau du sol</span>.</p>
<p class="fragment fade-up">Comment expliquer la différence par rapport à l’irradiation au niveau des hautes couches atmosphériques (beaucoup plus symétrique) ?</p>

---

<p>L’<span class="imp">albédo</span> est la proportion de rayonnement renvoyée par une surface.</p>
<div class="formule fragment fade-up">$$A = \frac{P_{diff}}{P_{inc}}$$</div>

---

<h3>L’albédo de quelques surfaces</h3>
<div class="sw" data-w="albedo" data-prevent-swipe></div>

---

{{< qcm
    q=`Une surface de <b>neige fraîche</b> (albédo $A=0{,}85$) reçoit 1 000 W/m². Quelle puissance <b>absorbe</b>-t-elle par m² ?`
    a1=`85 W`
    a2=`150 W`
    a3=`850 W`
    a4=`1 000 W`
    bonne="2"
    expl=`$P_{abs}=(1-A)\times P_{inc}=0{,}15\times1\,000=150$ W/m² : la neige renvoie $850$ W/m² et reste froide.` >}}

---

<p>Grâce à sa couverture nuageuse, l’albédo de la Terre est relativement élevé (de 30 à 35 %)<br>quand celui de la Lune vaut 7 %…</p>

---

<div class="photo"><img src="/albedofeuille.jpeg" alt="Feuille sombre dans la glace" style="max-height:560px"></div>

---

{{< slide  background-video="/ceres.mp4" background-size="contain" background-transition="concave" background-video-loop="true">}}

---

<h3>Effet de serre</h3>
<p style="font-size:.75em">La Terre, chauffée par le Soleil, rayonne dans l’infrarouge.<br>Il se trouve que certains gaz atmosphériques,<br>les <span class="imp">gaz à effet de serre</span> (comme le dioxyde de carbone,<br>le méthane ou la vapeur d’eau), sont opaques<br>à ces longueurs d’onde.</p>

---

<h3>Quels gaz absorbent l’infrarouge ?</h3>
<div class="sw" data-w="fenetre" data-prevent-swipe></div>

---

<h3>Le bilan radiatif de la Terre</h3>
<div class="sw" data-w="bilan" data-prevent-swipe></div>

---

{{< qcm
    q=`L’effet de serre est dû à des gaz qui…`
    a1=`absorbent le rayonnement solaire visible`
    a2=`absorbent le rayonnement infrarouge émis par la Terre et en renvoient une partie vers le sol`
    a3=`réfléchissent tout le rayonnement solaire`
    a4=`produisent eux-mêmes de la chaleur`
    bonne="2"
    expl=`Les gaz à effet de serre sont <b>transparents au visible</b> mais <b>opaques à l’infrarouge</b> : ils <span class="imp">renvoient vers la surface</span> une partie du rayonnement infrarouge émis par la Terre (le « contre-rayonnement », 333 W/m²).` >}}

---

{{< qcm
    q=`Quand la quantité de gaz à effet de serre <b>augmente</b>, la température moyenne de surface…`
    a1=`diminue`
    a2=`reste constante`
    a3=`augmente jusqu’à un nouvel équilibre`
    a4=`augmente indéfiniment`
    bonne="3"
    expl=`Le déséquilibre ($N>0$) réchauffe la surface ; comme elle émet alors davantage ($\sigma T^4$), le déséquilibre diminue jusqu’à s’annuler : un <b>nouvel équilibre</b>, plus chaud.` >}}

---

<p>Si la quantité de gaz à effet de serre augmente,<br>une partie du budget radiatif est déséquilibré<br>(il y a plus d’énergie entrante que sortante).<br>On parle de <span class="imp">forçage radiatif</span>.</p>
<p class="fragment fade-up">La température de surface augmente alors (entraînant un plus fort flux sortant)<br>jusqu’à ce que l’équilibre soit rétabli.</p>

---

<h3>Un modèle simple d’effet de serre</h3>
<p style="font-size:.8em">L’atmosphère absorbe une fraction <span class="imp">$\varepsilon$</span> du rayonnement infrarouge<br>émis par la surface, puis réémet l’énergie absorbée :<br>moitié vers l’espace, moitié vers le sol.</p>
<div class="formule fragment fade-up">$\varepsilon=\dfrac{\text{puissance IR absorbée par l’atmosphère}}{\text{puissance IR émise par la surface}}$</div>
<p class="fragment fade-up" style="font-size:.8em">Valeur actuelle : <span class="imp">$\varepsilon\approx0{,}78$</span>,<br>celle qui redonne la température moyenne de <span class="imp">288 K</span> (15 °C).<br>Sans effet de serre ($\varepsilon=0$) : 255 K (−18 °C).</p>

---

<h3>Un modèle d’effet de serre</h3>
<div class="sw" data-w="serre" data-prevent-swipe></div>

{{% /section %}}

---

<p><a href="https://coursphychi.github.io/1es/soleil/">↩ Retour au site</a></p>

<script src="/js/soleil/core.js"></script>
<script src="/js/soleil/geo.js"></script>
<script src="/js/soleil/data-spectres.js"></script>
<script src="/js/soleil/astro1.js"></script>
<script src="/js/soleil/astro2.js"></script>
<script src="/js/soleil/spectre.js"></script>
<script src="/js/soleil/terre.js?v=20270102"></script>
<script src="/js/soleil/terre2.js?v=20261219"></script>
<script src="/js/soleil/terre3.js?v=20261219"></script>
<script src="/js/soleil/climat.js"></script>
<script src="/js/soleil/origine.js?v=20270102b"></script>
