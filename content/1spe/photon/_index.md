+++
title = "Photons"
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
  Dessins : static/photon/ · Animations : static/js/premiere/photon.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "photon" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/photon/hero.svg" alt="Un atome émet un photon ; à côté, un spectre de raies">
<h1>Photons</h1>
<p class="sub">La lumière, onde et grains</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/photon/p-onde.svg" alt="Une onde dont la longueur diminue">
<span class="num">1</span>
<h2>Une lumière qui ondule</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`La lumière d'un laser traverse <span class="nb">deux fentes très fines et très proches.</span> <span class="nb">Sur l'écran, on voit…</span>`
    a1=`deux taches`
    a2=`une seule tache uniforme`
    a3=`des bandes claires et sombres`
    a4=`rien`
    bonne="3"
    expl=`De la lumière ajoutée à de la lumière peut donner de l'obscurité.` >}}

---

<div><img class="dessin" style="width:860px" src="/photon/fentes.svg" alt="Deux fentes éclairées donnent des franges"></div>
<p class="fragment fade-up">Des crêtes qui se renforcent, une crête et un creux qui s'annulent&nbsp;:<br>c'est la signature d'une <span class="imp">onde</span>.</p>

{{%note%}}
Interférences et diffraction : décrites en terminale.
{{%/note%}}

---

{{< slide background-image="/photon/papillon.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Morphos. Leurs ailes ne contiennent pas de pigment bleu : la couleur vient d'interférences sur des lamelles microscopiques.
{{%/note%}}

---

{{< slide background-image="/photon/cd.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Les pistes du disque, très serrées, renvoient chaque couleur dans une direction différente.
{{%/note%}}

---

{{< youtube-slide id="WTxDyYHaYAI" ratio="16x9" >}}

{{%note%}}
Interférences dans un film de savon : la couleur dépend de l'épaisseur du film.
{{%/note%}}

---

{{< slide background-image="/photon/diffraction.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Une source de lumière vue à travers un tissu fin ou une grille : diffraction.
{{%/note%}}

---

{{< slide background-image="/photon/jwst.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Image du télescope James Webb (NASA, ESA, CSA, STScI). Les branches autour des étoiles viennent de la diffraction par les bords des miroirs hexagonaux et par les bras du télescope.
{{%/note%}}

---

<h3>Onde électromagnétique</h3>
<p>Un champ électrique et un champ magnétique oscillent.<br>Aucun milieu matériel n'est nécessaire.</p>
<p class="formule fragment fade-up">$c = \pu{3,00E8 m*s-1}$</p>
<p class="fragment fade-up">Même célérité dans le vide <span class="corr">pour toutes</span>.</p>

---

<div><img class="dessin" style="width:860px" src="/photon/periode.svg" alt="Pendant une période, l’onde avance d’une longueur d’onde"></div>
<p class="fragment fade-up">En une période, l'onde avance d'<span class="corr">une longueur d'onde</span>.</p>

---

<h3>Longueur d'onde et fréquence</h3>
<p class="formule fragment fade-up">$\lambda = \dfrac{c}{\nu}$</p>
<p class="fragment fade-up">$\lambda$ en <span class="corr">$\pu{m}$</span> &emsp; $c$ en <span class="corr">$\pu{m*s-1}$</span> &emsp; $\nu$ en <span class="corr">$\pu{Hz}$</span></p>
<p class="fragment fade-up">Radio FM, $\pu{100 MHz}$&nbsp;: $\lambda = \dfrac{\pu{3,00E8}}{\pu{100E6}} =$ <span class="corr">$\pu{3,00 m}$</span></p>

{{%note%}}
ν se lit « nu ». On utilise aussi la lettre f.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Une lumière passe de l'air à l'eau. <span class="nb">Qu'est-ce qui ne change pas&nbsp;?</span>`
    a1=`sa célérité`
    a2=`sa longueur d'onde`
    a3=`sa fréquence`
    a4=`rien ne change`
    bonne="3"
    expl=`La source impose le rythme.` >}}

---

<div><img class="dessin" style="width:900px" src="/photon/milieu.svg" alt="De l’air à l’eau, la longueur d’onde raccourcit"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`La longueur d'onde du wifi <span class="nb">est de l'ordre de la taille…</span>`
    a1=`d'un atome`
    a2=`d'une bactérie`
    a3=`d'une main`
    a4=`d'une ville`
    bonne="3"
    expl=`$\nu = \pu{2,4 GHz}$, donc $\lambda = \pu{12 cm}$.` >}}

---

<div class="sw" data-w="echelle"></div>

{{%note%}}
Partir de la radio FM et augmenter la fréquence. Faire nommer les domaines avant de les atteindre.
{{%/note%}}

---

<div><img class="dessin" style="width:980px" src="/photon/spectre.svg" alt="Domaines du spectre électromagnétique"></div>

---

<h3>Des ordres de grandeur</h3>
<table class="sy-t">
<tr><th>radio FM, IRM</th><td>$\nu \approx \pu{E8 Hz}$</td><td>$\lambda \approx \pu{3 m}$</td></tr>
<tr><th>wifi, micro-ondes</th><td>$\nu \approx \pu{E9}$ à $\pu{E10 Hz}$</td><td>$\lambda \approx \pu{10 cm}$</td></tr>
<tr><th>télécommande</th><td>infrarouge</td><td>$\lambda \approx \pu{1 µm}$</td></tr>
<tr><th>lumière visible</th><td><span class="corr">$\pu{400}$ à $\pu{800 nm}$</span></td><td>$\nu \approx \pu{5E14 Hz}$</td></tr>
<tr><th>radiographie</th><td>rayons X</td><td>$\lambda \approx \pu{E-11 m}$</td></tr>
</table>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/photon/p-grain.svg" alt="Trois photons">
<span class="num">2</span>
<h2>Une lumière faite de grains</h2>
</div>

---

<p class="ask">Pourquoi n'attrape-t-on jamais de coup de soleil <span class="nb">devant un radiateur&nbsp;?</span></p>
<div><img class="dessin" style="width:900px" src="/photon/lampes.svg" alt="Un radiateur infrarouge et une lampe ultraviolette"></div>

{{%note%}}
La puissance ne suffit pas à expliquer. Laisser chercher.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Une lampe UV de $\pu{1 W}$ arrache des électrons au zinc. <span class="nb">Une lampe rouge de $\pu{1000 W}$…</span>`
    a1=`en arrache mille fois plus`
    a2=`en arrache autant`
    a3=`en arrache un peu`
    a4=`n'en arrache aucun`
    img="/photon/q-lampes.svg" alt="Une lampe rouge puissante et une lampe ultraviolette faible"
    bonne="4"
    expl=`La puissance ne remplace pas la fréquence.` >}}

---

{{< youtube-slide id="oYnp0WZDhYQ" ratio="16x9" >}}

{{%note%}}
Passer la vidéo sans le son. Première lampe : visible, très lumineuse, de plus en plus. Puis une lampe noire (sans doute UV-A). Puis une lampe de désinfection UV-C, qui produit de l'ozone et oblige à quitter la pièce. Approfondissement de l'effet photoélectrique en terminale.
{{%/note%}}

---

<div class="sw" data-w="plaque"></div>

{{%note%}}
Commencer en rouge, puissance maximale. Puis UV-C, puissance minimale. Terminer par l'UV-A : 3,4 eV, toujours insuffisant.
{{%/note%}}

---

<div><img class="dessin" style="width:860px" src="/photon/pluie.svg" alt="Beaucoup de petits grains, ou peu de gros grains"></div>

---

<img class="ch-photo" data-src="/photon/einstein.webp" alt="Portrait d’Albert Einstein jeune" style="height:400px">
<p class="fragment fade-up">1905&nbsp;: la lumière arrive par grains.</p>

{{%note%}}
En 1900, Max Planck avait introduit des échanges d'énergie par paquets pour expliquer le rayonnement des corps chauds. Einstein attribue ces paquets à la lumière elle-même. Prix Nobel 1921 pour l'effet photoélectrique, et non pour la relativité.
{{%/note%}}

---

{{< slide background-image="/photon/corpsnoir.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Facultatif. Le rayonnement d'un corps chaud : la théorie classique prévoit une énergie infinie du côté de l'ultraviolet. Planck, en 1900, suppose que les échanges d'énergie se font par paquets proportionnels à la fréquence.
{{%/note%}}

---

<h3>Le photon</h3>
<ul>
<li class="fragment fade-up">Un <span class="corr">grain d'énergie</span> lumineuse.</li>
<li class="fragment fade-up">Masse <span class="corr">nulle</span>.</li>
<li class="fragment fade-up">Célérité $c$ dans le vide.</li>
</ul>

---

<h3>Énergie d'un photon</h3>
<p class="formule fragment fade-up">$E = h\nu = \dfrac{hc}{\lambda}$</p>
<p class="fragment fade-up">$E$ en <span class="corr">$\pu{J}$</span> &emsp; $\nu$ en <span class="corr">$\pu{Hz}$</span> &emsp; $\lambda$ en <span class="corr">$\pu{m}$</span></p>
<p class="fragment fade-up">$h = \pu{6,63E-34 J*s}$, constante de Planck</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`On double la puissance d'un laser rouge. <span class="nb">Il y a…</span>`
    a1=`deux fois plus de photons`
    a2=`des photons deux fois plus énergétiques`
    a3=`des photons deux fois plus rapides`
    a4=`des photons moins rouges`
    bonne="1"
    expl=`Chaque photon garde la même énergie $h\nu$.` >}}

---

<p class="fragment fade-up">Lumière plus intense&nbsp;: <span class="corr">plus de photons</span>.</p>
<p class="fragment fade-up">Fréquence plus grande&nbsp;: <span class="corr">photons plus énergétiques</span>.</p>

---

<h3>L'électronvolt</h3>
<p class="formule fragment fade-up">$\pu{1 eV} = \pu{1,60E-19 J}$</p>
<p class="fragment fade-up">Photon à $\pu{500 nm}$&nbsp;: $E = \pu{3,98E-19 J} =$ <span class="corr">$\pu{2,49 eV}$</span></p>
<p class="fragment fade-up">Visible&nbsp;: de $\pu{1,6}$ à $\pu{3,1 eV}$</p>

{{%note%}}
Énergie gagnée par un électron accéléré sous une tension de 1 V.
{{%/note%}}

---

<div><img class="dessin" style="width:960px" src="/photon/echelle-ev.svg" alt="Énergie d’un photon selon le domaine"></div>

{{%note%}}
Rayonnements ionisants : ultraviolets lointains, X et gamma. Une onde radio ou wifi intense peut chauffer, mais aucun de ses photons ne peut rompre une liaison.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/photon/p-niveaux.svg" alt="Des niveaux d’énergie et une transition">
<span class="num">3</span>
<h2>L'escalier des atomes</h2>
</div>

---

{{< youtube-slide id="9Uf_LNULgeo" ratio="16x9" >}}

{{%note%}}
Synchrotron SOLEIL : l'électron dans tous ses états.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/photon/escalier.svg" alt="Une rampe et un escalier"></div>
<p class="fragment fade-up">L'énergie d'un atome est <span class="corr">quantifiée</span>.<br>Elle ne prend que certaines valeurs.</p>

---

<div><img class="dessin" style="width:900px" src="/photon/diag.svg" alt="Diagramme de niveaux d’énergie"></div>

{{%note%}}
Énergie nulle : électron arraché et immobile. Un électron lié a donc une énergie négative : il faut lui en fournir pour le libérer.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Le premier niveau excité <span class="nb">est à $\pu{2 eV}$.</span> <span class="nb">Un photon de $\pu{3 eV}$ arrive.</span> <span class="nb">L'atome…</span>`
    a1=`l'absorbe en entier`
    a2=`en absorbe 2&nbsp;eV et rend le reste`
    a3=`ne l'absorbe pas`
    a4=`est ionisé`
    img="/photon/q-ajuste.svg" alt="Un photon de 3 eV arrive sur un atome"
    bonne="3"
    expl=`Un photon ne se partage pas, et il n'y a pas de niveau à $\pu{3 eV}$.` >}}

---

<div class="sw" data-w="niveaux"></div>

{{%note%}}
Augmenter lentement l'énergie : 10,2 puis 12,1 puis 12,75 eV sont absorbés. Au-delà de 13,6 eV, l'atome est ionisé. Puis passer en émission. La raie 3 → 2 est laissée à calculer : elle fait l'objet de l'activité Laniakea.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/photon/ajuste.svg" alt="Trop peu, trop, exactement"></div>

---

<div><img class="dessin" style="width:900px" src="/photon/absem.svg" alt="Absorption et émission"></div>

---

<h3>Transition entre deux niveaux</h3>
<p class="formule fragment fade-up">$|\Delta E| = h\nu = \dfrac{hc}{\lambda}$</p>
<ul>
<li class="fragment fade-up">Absorption&nbsp;: l'atome <span class="corr">monte</span>.</li>
<li class="fragment fade-up">Émission&nbsp;: l'atome <span class="corr">descend</span>.</li>
</ul>

---

<h3>De $\Delta E$ à $\lambda$</h3>
<div><img class="dessin" style="width:960px" src="/photon/chaine.svg" alt="Des électronvolts à la longueur d’onde"></div>

---

<p class="ask">Un atome passe <span class="nb">de $\pu{-1,21 eV}$ à $\pu{-3,47 eV}$.</span> <span class="nb">Quelle est la couleur émise&nbsp;?</span></p>
<p class="fragment fade-up">$|\Delta E| = |\pu{-3,47} - (\pu{-1,21})| = \pu{2,26 eV}$</p>
<p class="fragment fade-up">$|\Delta E| = \pu{2,26} \times \pu{1,60E-19} = \pu{3,62E-19 J}$</p>
<p class="formule moy fragment fade-up">$\lambda = \dfrac{hc}{|\Delta E|} = \pu{5,50E-7 m}$</p>
<p class="fragment fade-up">$\pu{550 nm}$&nbsp;: <span class="corr">du vert</span>.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/photon/p-raies.svg" alt="Un spectre de raies">
<span class="num">4</span>
<h2>Lire une lumière</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Quelle transition émet <span class="nb">la plus grande longueur d'onde&nbsp;?</span>`
    a1=`A`
    a2=`B`
    a3=`C`
    a4=`les trois émettent la même`
    img="/photon/q-saut.svg" alt="Trois transitions A, B et C"
    bonne="1"
    expl=`Le plus petit saut donne le photon le moins énergétique.` >}}

---

<div><img class="dessin" style="width:900px" src="/photon/raies.svg" alt="Trois sauts, trois raies"></div>
<p class="fragment fade-up">Chaque élément a ses niveaux, donc <span class="corr">ses propres raies</span>.</p>

---

{{< slide background-image="/photon/lampes-photo.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Deux lampes à décharge et leurs spectres : hélium à gauche, mercure à droite.
{{%/note%}}

---

<div class="sw" data-w="mercure"></div>

{{%note%}}
Raie verte : de −2,71 à −4,98 eV. Bleue : de −2,71 à −5,55. Violette : de −2,71 à −5,77. Jaune : de −1,59 à −3,73. La raie jaune est en fait double, 577 et 579 nm.
{{%/note%}}

---

<h3>Interpréter un spectre</h3>
<div><img class="dessin" style="width:700px" src="/photon/spectroscope.svg" alt="Lampe spectrale, spectroscope et spectre"></div>
<ul>
<li class="fragment fade-up">Relever $\lambda$ pour chaque raie.</li>
<li class="fragment fade-up">Calculer $E = \dfrac{hc}{\lambda}$ en <span class="corr">électronvolts</span>.</li>
<li class="fragment fade-up">Chercher deux niveaux séparés <span class="corr">de cette énergie</span>.</li>
</ul>

---

{{< youtube-slide id="7u3rRy97m9Y" ratio="16x9" >}}

{{%note%}}
Raies d'absorption du sodium. On retrouve souvent ce spectre dans les flammes, surtout près de la mer.
{{%/note%}}

---

{{< youtube-slide id="uUGzrS5tpLc" ratio="short" >}}

{{%note%}}
Une flamme noire : éclairée par une lampe au sodium, une flamme salée absorbe la lumière jaune au lieu de paraître brillante.
{{%/note%}}

---

<video class="ch-photo" data-src="https://www.physik.uni-konstanz.de/fileadmin/physik/vorlesungsdemonstrationen/fileserver/Atome%20und%20Quanten/vle-155_Na-Doppellinie_2K.mp4" data-autoplay loop muted playsinline controls style="width:960px" aria-label="La raie jaune du sodium se dédouble"></video>

{{%note%}}
Université de Constance. La raie jaune du sodium est double : deux niveaux très proches.
{{%/note%}}

---

{{< youtube-slide id="0ijsRfsilQ4" ratio="16x9" >}}

{{%note%}}
À ne surtout pas reproduire : très dangereux. Pourquoi les deux vis à l'intérieur du cornichon ne doivent-elles pas se toucher ? Certains cornichons sont conservés dans une saumure. Le cornichon devient une lampe à vapeur de sodium. On y trouve un quatrième état de la matière, le plasma.
{{%/note%}}

---

<p class="ask">Pourquoi le cornichon <span class="nb">présente-t-il</span> <span class="nb">le spectre du sodium&nbsp;?</span></p>
<p class="fragment fade-up">Il a trempé dans une <span class="corr">eau salée</span>.<br>Elle contient des ions $\ce{Na+}$.</p>

{{%note%}}
Dans la décharge, des ions Na⁺ captent un électron : ce sont les atomes de sodium formés qui émettent la lumière jaune.
{{%/note%}}

---

{{< slide background-image="/photon/sodium.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Spectre du sodium, zoom sur le doublet, spectre du cornichon électrique.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Un gaz froid est éclairé en lumière blanche. <span class="nb">Ses raies sombres sont…</span>`
    a1=`aux mêmes longueurs d'onde que ses raies d'émission`
    a2=`entre ses raies d'émission`
    a3=`toutes dans le rouge`
    a4=`placées au hasard`
    bonne="1"
    expl=`Ce sont les mêmes marches, montées au lieu d'être descendues.` >}}

---

<div><img class="dessin" style="width:960px" src="/photon/emabs.svg" alt="Émission et absorption d’un même gaz"></div>

---

<p class="ask">L'atome réémet pourtant ces photons. <span class="nb">Pourquoi la raie reste-t-elle sombre&nbsp;?</span></p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/photon/disparu.svg" alt="Les photons sont réémis dans toutes les directions"></div>
<p class="fragment fade-up">Ils repartent <span class="corr">dans toutes les directions</span>.</p>

---

<h3>La lumière du Soleil</h3>
<div><img class="dessin" style="width:980px" src="/photon/soleil.svg" alt="Spectre du Soleil et ses raies sombres"></div>

{{%note%}}
Raies de Fraunhofer, 1814. Les raies O₂ sont dues à l'atmosphère terrestre : elles sont absentes d'un spectre pris depuis l'espace.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/photon/p-dual.svg" alt="Une onde qui devient des points">
<span class="num">5</span>
<h2>Onde ou grains&nbsp;?</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Des photons traversent les deux fentes <span class="nb">un par un. Au bout d'une heure, on voit…</span>`
    a1=`deux taches`
    a2=`des franges`
    a3=`une tache uniforme`
    a4=`un seul point`
    bonne="2"
    expl=`Chacun fait un point, et les points se rangent en franges.` >}}

---

{{< youtube-slide id="I9Ab8BLW3kA" ratio="16x9" >}}

{{%note%}}
Hamamatsu Photonics, 1982 : interférences avec des photons uniques.
{{%/note%}}

---

<div class="sw" data-w="grains"></div>

{{%note%}}
Un par un d'abord : position imprévisible. Puis en accéléré. Recommencer avec une seule fente.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/photon/dual.svg" alt="La lumière se propage comme une onde et agit grain par grain"></div>

---

<p class="retiens fragment fade-up">Dualité <span class="imp">onde-particule</span></p>
<p class="fragment fade-up">Propagation, franges&nbsp;: modèle <span class="corr">ondulatoire</span>.</p>
<p class="fragment fade-up">Échanges d'énergie avec la matière&nbsp;: modèle <span class="corr">particulaire</span>.</p>
<p class="fragment fade-up">$E = h\nu$ relie les deux.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

{{< qcm-ciel
    q=`Dans le vide, une onde radio et un rayon X <span class="nb">ont la même…</span>`
    a1=`fréquence`
    a2=`longueur d'onde`
    a3=`célérité`
    a4=`énergie par photon`
    bonne="3"
    expl=`$c = \pu{3,00E8 m*s-1}$ pour toutes.` >}}

---

{{< qcm-ciel
    q=`Une onde de $\pu{300 MHz}$ <span class="nb">a une longueur d'onde de…</span>`
    a1=`$\pu{1,00 m}$`
    a2=`$\pu{100 m}$`
    a3=`$\pu{1,00 km}$`
    a4=`$\pu{1,00 cm}$`
    bonne="1"
    expl=`$\lambda = \dfrac{\pu{3,00E8}}{\pu{3,00E8}} = \pu{1,00 m}$` >}}

---

{{< qcm-ciel
    q=`Par longueur d'onde croissante&nbsp;:`
    a1=`X, visible, ultraviolet, infrarouge`
    a2=`infrarouge, visible, ultraviolet, X`
    a3=`ultraviolet, X, visible, infrarouge`
    a4=`X, ultraviolet, visible, infrarouge`
    bonne="4"
    expl=`Et par énergie de photon décroissante.` >}}

---

{{< qcm-ciel
    q=`Un photon violet et un photon rouge&nbsp;: <span class="nb">le plus énergétique est…</span>`
    a1=`le rouge`
    a2=`le violet`
    a3=`ils sont à égalité`
    a4=`cela dépend de la lampe`
    bonne="2"
    expl=`Sa longueur d'onde est plus petite.` >}}

---

{{< qcm-ciel
    q=`Deux lampes, une rouge et une bleue, <span class="nb">ont la même puissance lumineuse.</span> <span class="nb">Laquelle émet le plus de photons&nbsp;?</span>`
    a1=`la rouge`
    a2=`la bleue`
    a3=`autant l'une que l'autre`
    a4=`impossible à dire`
    bonne="1"
    expl=`Chaque photon rouge transporte moins d'énergie&nbsp;: il en faut davantage.` >}}

---

{{< qcm-ciel
    q=`$\pu{1 eV}$ est égal à…`
    a1=`$\pu{1,60E19 J}$`
    a2=`$\pu{6,63E-34 J}$`
    a3=`$\pu{1,60E-19 J}$`
    a4=`$\pu{1 V}$`
    bonne="3"
    expl=`C'est une unité d'énergie.` >}}

---

{{< qcm-ciel
    q=`Niveaux d'un atome&nbsp;: <span class="nb">$\pu{-6}$, $\pu{-4}$ et $\pu{-1 eV}$.</span> <span class="nb">Dans l'état fondamental, il peut absorber…</span>`
    a1=`$\pu{3 eV}$`
    a2=`$\pu{4 eV}$`
    a3=`$\pu{5 eV}$`
    a4=`$\pu{1 eV}$`
    bonne="3"
    expl=`De $\pu{-6}$ à $\pu{-1 eV}$. L'autre possibilité est $\pu{2 eV}$.` >}}

---

{{< qcm-ciel
    q=`En émettant un photon, un atome…`
    a1=`monte à un niveau supérieur`
    a2=`descend à un niveau inférieur`
    a3=`perd un électron`
    a4=`change d'élément`
    bonne="2"
    expl=`Il perd l'énergie que le photon emporte.` >}}

---

{{< qcm-ciel
    q=`Un saut de $\pu{2 eV}$ émet du rouge. <span class="nb">Un saut de $\pu{3 eV}$ émet…</span>`
    a1=`du violet`
    a2=`de l'infrarouge`
    a3=`du rouge plus intense`
    a4=`des ondes radio`
    bonne="1"
    expl=`Plus d'énergie, donc une longueur d'onde plus courte.` >}}

---

{{< qcm-ciel
    q=`Pour expliquer un spectre de raies, <span class="nb">on utilise…</span>`
    a1=`le modèle ondulatoire seul`
    a2=`les niveaux d'énergie de l'atome`
    a3=`la puissance de la lampe`
    a4=`la vitesse des photons`
    bonne="2"
    expl=`Une raie par transition.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/photon/">Retour au site</a>
