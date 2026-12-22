+++
title = "Numérisation du son"
outputs = ["Reveal"]
[reveal_hugo]
theme = "black"
custom_css = "css/numerisation.css"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Numérisation du son » (1ère enseignement scientifique, thème « Son, musique et numérique », partie « Le son, une information à coder »).
  Style : static/css/numerisation.css (qui complète terre.css) · Animations et sons : static/js/son/numerisation.js · socle : static/js/soleil/core.js
  Chaque animation se place avec :  <div class="sw" data-w="nom" data-prevent-swipe></div>
  Plan : 01 analogique ou numérique · 02 échantillonnage · 03 quantification et binaire · 04 à l'oreille (studio) · 05 débit et compression.
  Le studio lit /numerisation/extrait.mp3 : remplacer ce fichier suffit pour changer d'extrait sonore.
-->

<div class="hero hero-terre">
<div class="sw hero-globe hero-son" data-w="hero-num"></div>
<h1>Numériser le son</h1>
<p class="sub">Comment une vibration devient-elle une suite de 0 et de 1 ?</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties &nbsp;·&nbsp; 🔊 mettre le son</p>
</div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="num-aristote" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffc766"/><feComposite in2="ring" operator="in"/></filter><filter id="num-horizon" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter><filter id="num-erato" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter><filter id="num-reperage" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter><filter id="num-proj" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter></svg>
<i data-part="intro" hidden></i>

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>Analogique ou numérique ?</h2>
<p>Deux façons de garder la trace d’un son</p>
</div>
<i data-part="aristote" hidden></i>

---

<h3>Deux façons de garder un son</h3>
<div class="encadre or fragment fade-up"><b>Analogique</b> : une grandeur physique varie <b>continûment</b>, à l’image du son.<span class="pt">Toutes les valeurs sont possibles, à tout instant.</span></div>
<div class="encadre menthe fragment fade-up"><b>Numérique</b> : le son est décrit<br>par une <b>suite de nombres</b>.<span class="pt">Un nombre fini de mesures, écrites avec des 0 et des 1.</span></div>
<p class="petit fragment fade-up">Presque tous les enregistrements étaient analogiques jusqu’aux années 1980. L’arrivée du CD (1982) fait basculer la musique dans le numérique.</p>

---

<h3>Quel type de support ?</h3>
<div class="sw" data-w="supports" data-prevent-swipe></div>

---

<h3>Pourquoi numériser ?</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Stocker</b>Une grande quantité d’information dans un <span class="imp">très petit volume</span> : des milliers de chansons sur une carte de la taille d’un ongle.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Copier</b>Une duplication facile, bon marché et <span class="imp">à l’identique</span> : la millième copie vaut l’original.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Diffuser</b>Une transmission rapide et à grande échelle sur les <span class="imp">réseaux</span> informatiques.</div>
</div>

---

<h3>La copie d’une copie d’une copie…</h3>
<div class="sw" data-w="copies" data-prevent-swipe></div>

{{%note%}}Glisser jusqu'à 30 copies puis comparer à l'oreille. Pour le numérique, chaque lecture est elle aussi un peu bruitée, mais il suffit de décider « 0 ou 1 » : le bruit est effacé à chaque copie. (Il existe en plus des codes correcteurs d'erreurs.){{%/note%}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>Échantillonner</h2>
<p>Combien de mesures par seconde ?</p>
</div>
<i data-part="horizon" hidden></i>

---

<h3>De la vibration au fichier</h3>
<div class="sw" data-w="chaine" data-prevent-swipe></div>

---

<h3>L’échantillonnage</h3>
<div class="encadre">Mesurer le signal à <b>intervalles de temps réguliers</b>.</div>
<div class="formule fragment fade-up">$$f_e=\frac{1}{T_e}$$</div>
<p class="petit fragment fade-up">$f_e$ : <span class="imp">fréquence d’échantillonnage</span> (en Hz), c’est-à-dire le nombre de mesures par seconde. $T_e$ : <span class="imp">période d’échantillonnage</span> (en s).</p>
<p class="petit fragment fade-up">Exemple : sur un CD, $f_e=44\,100$ Hz. Une mesure toutes les $1/44\,100\approx 23$ µs !</p>

---

<h3>Combien de points faut-il ?</h3>
<div class="sw" data-w="echantillonnage" data-prevent-swipe></div>

{{%note%}}Avec un son de 440 Hz, faire diminuer fₑ et demander à partir de quand les points ne permettent plus de retrouver le son. Bouton « fₑ = 2 f » : on obtient bien une alternance haut/bas de même fréquence, mais son amplitude dépend de l'instant de la première mesure (elle peut même être nulle). Il faut donc une fréquence strictement supérieure. En dessous : comparer à l'oreille le son original et le son restitué.{{%/note%}}

---

<h3>Le critère de Shannon-Nyquist</h3>
<div class="encadre">Pour restituer fidèlement un son, il faut l’échantillonner à une fréquence <b>supérieure au double</b> de la plus haute fréquence qu’il contient.</div>
<div class="formule fragment fade-up">$$f_e>2\,f_{\max}$$</div>
<p class="petit fragment fade-up"><span class="imp">L’intuition :</span> il faut au moins deux mesures par oscillation, une « en haut » et une « en bas ». Sinon l’oscillation passe inaperçue, ou se déguise en une autre plus lente : c’est le <span class="imp">repliement</span>.</p>

---

{{< qcm
    q=`Un La₃ pur ($440$ Hz) doit être numérisé. Quelle fréquence d’échantillonnage convient ?`
    a1=`$440$ Hz`
    a2=`$600$ Hz`
    a3=`$800$ Hz`
    a4=`$1\,000$ Hz`
    bonne="4"
    expl=`Il faut $f_e>2\times 440=880$ Hz. À 600 Hz, on entendrait un son de $600-440=160$ Hz ; à 440 Hz, tous les échantillons seraient identiques : plus de son du tout !` >}}

---

{{< qcm
    q=`L’oreille humaine perçoit les sons jusqu’à $20\,000$ Hz. Quelle fréquence d’échantillonnage permet de restituer tout ce qu’elle entend ?`
    a1=`$10$ kHz`
    a2=`$20$ kHz`
    a3=`$32$ kHz`
    a4=`$44{,}1$ kHz`
    bonne="4"
    expl=`Il faut plus de $2\times 20=40$ kHz. Le CD (<b>44,1 kHz</b>) garde une petite marge, nécessaire au filtre qui élimine les ultrasons avant la mesure.` >}}

---

{{< qcm
    q=`Le téléphone classique échantillonne à $8\,000$ Hz seulement. Pourquoi est-ce suffisant ?`
    a1=`La voix s’arrête à $1\,000$ Hz`
    a2=`L’essentiel de la parole est sous $4\,000$ Hz`
    a3=`L’oreille est moins sensible au téléphone`
    a4=`Le signal est analogique`
    bonne="2"
    expl=`On restitue les sons jusqu’à $8\,000/2=4\,000$ Hz. Les sons plus aigus de la voix, dans les « s » ou les « f », sont perdus : d’où les confusions quand on épelle un nom.` >}}

---

<h3>À vous : lire un échantillonnage</h3>
<img class="graphe" src="/numerisation/exo_ech.svg" alt="Échantillons d’un son pur en fonction du temps, en millisecondes">
<p class="petit">Quelle est la fréquence $f$ de ce son pur ? Et la fréquence d’échantillonnage $f_e$ ?</p>
<p class="petit fragment fade-up"><span class="imp">Le son :</span> $T=4$ ms entre deux maximums, donc $f=1/T=250$ Hz.</p>
<p class="petit fragment fade-up"><span class="imp">L’échantillonnage :</span> quatre mesures par milliseconde, $T_e=0{,}25$ ms, donc $f_e=4\,000$ Hz.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>Quantifier et coder</h2>
<p>Avec quelle précision noter chaque mesure ?</p>
</div>
<i data-part="reperage" hidden></i>

---

<h3>Compter autrement, avec les Shadoks</h3>
{{< youtube-slide id="lP9PaDs2xgQ" ratio="4x3" >}}

{{%note%}}Les Shadoks comptent en base 4 (Ga, Bu, Zo, Meu). L'ordinateur, lui, n'a que deux « mots » : 0 et 1.{{%/note%}}

---

<h3>Compter avec deux chiffres : le binaire</h3>
<div class="sw" data-w="binaire" data-prevent-swipe></div>

---

<h3>Combien de valeurs avec $p$ bits ?</h3>
<p class="petit">Chaque bit ajouté <span class="imp">double</span> le nombre de valeurs possibles.</p>
<div class="formule">$$N=2^{\,p}$$</div>
<table class="tab fragment fade-up">
<tr><th>Nombre de bits</th><td>1</td><td>2</td><td>3</td><td>4</td><td>8</td><td>10</td><td>16</td><td>24</td></tr>
<tr><th>Valeurs possibles</th><td>2</td><td>4</td><td>8</td><td>16</td><td><b>256</b></td><td>1 024</td><td><b>65 536</b></td><td>16 777 216</td></tr>
</table>
<p class="petit fragment fade-up">Un groupe de 8 bits est un <span class="imp">octet</span> (symbole : o, ou B pour <i>byte</i> en anglais).</p>

---

<h3>La quantification</h3>
<div class="sw" data-w="quantification" data-prevent-swipe></div>

{{%note%}}La quantification arrondit chaque échantillon à la valeur permise la plus proche. L'erreur d'arrondi ne dépasse pas un demi-pas ; chaque bit supplémentaire la divise par deux. À l'oreille, cette erreur est un bruit de fond.{{%/note%}}

---

{{< qcm
    q=`On passe d’un codage sur $8$ bits à un codage sur $16$ bits. Le nombre de valeurs possibles est…`
    a1=`multiplié par $2$`
    a2=`multiplié par $8$`
    a3=`multiplié par $256$`
    a4=`multiplié par $65\,536$`
    bonne="3"
    expl=`$2^{16}=2^8\times 2^8$ : <b>256 fois plus</b> de valeurs… mais un fichier seulement 2 fois plus lourd. Ajouter des bits est très rentable !` >}}

---

<h3>À vous : retrouver le nombre de bits</h3>
<img class="graphe" src="/numerisation/exo_num.svg" alt="Signal numérisé en marches d’escalier">
<p class="petit">Le signal précédent a été quantifié. Sur combien de bits, au minimum, ses valeurs sont-elles codées ?</p>
<p class="petit fragment fade-up"><span class="imp">Le pas</span> est le plus petit écart entre deux niveaux : de 1,25 à 1,75, il vaut $0{,}5$.</p>
<p class="petit fragment fade-up">De $-3{,}75$ à $3{,}75$ par pas de $0{,}5$ : $7{,}5/0{,}5+1=16=2^4$ niveaux, donc <span class="imp">4 bits</span>.</p>

---

<h3>Plus loin : les nombres négatifs</h3>
<div class="encadre"><b>Complément à deux</b> : le premier bit compte <b>négativement</b>.<span class="pt">Sur 3 bits, les poids sont −4, 2 et 1.</span></div>
<table class="tab">
<tr><th>Code</th><td>100</td><td>101</td><td>110</td><td>111</td><td>000</td><td>001</td><td>010</td><td>011</td></tr>
<tr><th>Valeur</th><td>−4</td><td>−3</td><td><span class="fragment">−2</span></td><td><span class="fragment">−1</span></td><td>0</td><td>1</td><td>2</td><td>3</td></tr>
</table>
<p class="petit">Exemple : $101 \rightarrow -4+0+1=-3$. Que valent 110 et 111 ?</p>
<p class="petit fragment fade-up">Sur $p$ bits, on code les entiers de $-2^{p-1}$ à $2^{p-1}-1$. Sur 16 bits : de −32 768 à 32 767.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">04</span><h2>À l’oreille !</h2>
<p>Du téléphone à la haute résolution</p>
</div>
<i data-part="erato" hidden></i>

---

<h3>Le studio de numérisation</h3>
<div class="sw" data-w="studio" data-prevent-swipe></div>

{{%note%}}Pistes : 1) garder 16 bits et diminuer fₑ : les aigus disparaissent, le son devient sourd. 2) Garder 44,1 kHz et diminuer le nombre de bits : un bruit de fond grésillant apparaît. 3) Choisir « Sirène », 8 kHz, 16 bits, et retirer le filtre anti-repliement : la sirène monte puis redescend, alors que l'original ne fait que monter ! 4) Enregistrer la voix d'un élève et l'écouter au téléphone ou sur Game Boy.
À savoir : l'extrait ne contient rien au-dessus de 16 kHz environ, donc aucune différence à attendre au-delà de 32 kHz. Un réglage simulé donne le format, pas le timbre exact de chaque machine : le téléphone, par exemple, répartit ses 256 niveaux de façon logarithmique, ce qui réduit le souffle. En dessous de 4 bits, le volume est limité. Les tout premiers jeux vidéo (Pong, Space Invaders…) ne rejouaient pas de sons enregistrés : des circuits électroniques fabriquaient directement les « bips ».{{%/note%}}

---

<h3>Ce que l’oreille remarque</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Trop peu de mesures</b>Les <span class="imp">aigus disparaissent</span> : rien ne subsiste au-dessus de $f_e/2$. Le son devient sourd.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Trop peu de bits</b>Un <span class="imp">bruit de fond</span> s’ajoute : c’est l’erreur d’arrondi, surtout audible dans les passages faibles.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Sans filtre</b>Les sons trop aigus reviennent sous forme de <span class="imp">sons graves parasites</span> : le repliement.</div>
</div>

---

{{< qcm
    q=`Un sifflement de $5$ kHz est échantillonné à $8$ kHz, sans filtre. Que va-t-on entendre ?`
    a1=`Rien du tout`
    a2=`Le même sifflement`
    a3=`Un son plus grave, de $3$ kHz`
    a4=`Un son plus aigu, de $13$ kHz`
    bonne="3"
    expl=`$5>8/2$ : le critère n’est pas respecté. Les échantillons sont exactement ceux d’un son de $8-5=3$ kHz. À vérifier dans l’animation du critère, en plus grave : $f=500$ Hz et $f_e=800$ Hz donnent 300 Hz.` >}}

---

{{< qcm
    q=`Sur une vieille console, les bruitages « grésillent » mais gardent leurs aigus. Que faut-il augmenter en priorité ?`
    a1=`La fréquence d’échantillonnage`
    a2=`Le nombre de bits`
    a3=`Le volume`
    bonne="2"
    expl=`Le grésillement est du <b>bruit de quantification</b>. Chaque bit supplémentaire divise l’erreur d’arrondi par 2.` >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">05</span><h2>Débit et compression</h2>
<p>Combien pèse un son, et comment l’alléger ?</p>
</div>
<i data-part="proj" hidden></i>

---

<h3>Le débit binaire</h3>
<div class="encadre">Nombre de <b>bits par seconde</b> nécessaires pour décrire le son.</div>
<div class="formule fragment fade-up">$$D=f_e\times p\times n$$</div>
<p class="petit fragment fade-up">$D$ en bit/s ; $f_e$ : fréquence d’échantillonnage (Hz) ; $p$ : nombre de bits par échantillon ; $n$ : nombre de voies (1 en mono, 2 en stéréo).</p>
<p class="petit fragment fade-up">Taille du fichier, en octets, pour une durée $\Delta t$ : $\;\dfrac{D\times \Delta t}{8}$</p>

---

{{< qcm
    q=`Un CD est enregistré en stéréo, à $44\,100$ Hz et sur $16$ bits. Combien d’octets occupe une seconde de musique ?`
    a1=`$44\,100$ octets`
    a2=`$88\,200$ octets`
    a3=`$176\,400$ octets`
    a4=`$1\,411\,200$ octets`
    bonne="3"
    expl=`$D=44\,100\times 16\times 2=1\,411\,200$ bit/s, à diviser par 8 : <b>176 400 octets</b> par seconde. Le piège : confondre bits et octets !` >}}

---

<h3>Du son dans les tuyaux</h3>
<div class="sw" data-w="debits" data-prevent-swipe></div>

{{%note%}}Avant de cliquer, faire estimer : combien de temps pour un morceau de 4 min en qualité CD en Morse ? Avec un modem des années 1990 (d'où le succès du MP3) ? Débits indicatifs : 30 Mbit/s est le seuil le plus élevé utilisé par l'Arcep dans ses mesures de débit mobile.{{%/note%}}

---

<h3>Compresser sans rien perdre</h3>
<p class="petit">Un son varie peu d’un échantillon au suivant : on peut coder les <span class="imp">écarts</span> plutôt que les valeurs.</p>
<table class="tab">
<tr><th>Échantillons (8 bits)</th><td>100</td><td>102</td><td>105</td><td>107</td><td>108</td><td>108</td><td>107</td><td>105</td></tr>
<tr class="fragment"><th>Écarts (3 bits)</th><td>100</td><td>+2</td><td>+3</td><td>+2</td><td>+1</td><td>0</td><td>−1</td><td>−2</td></tr>
</table>
<p class="petit fragment fade-up">Avant : $8\times 8=64$ bits. Après : $8+7\times 3=$ <span class="imp">29 bits</span>, et on retrouve exactement les valeurs de départ.</p>
<p class="petit fragment fade-up">C’est l’idée (simplifiée) du format <span class="imp">FLAC</span> : le fichier pèse en général de 50 à 70 % de l’original.</p>

---

<h3>Compresser en supprimant l’inaudible</h3>
<div class="sw" data-w="compression" data-prevent-swipe></div>

{{%note%}}Principe voisin du MP3, en beaucoup plus simple : le son est découpé en tranches de quelques centièmes de seconde, décomposé en composantes de fréquences différentes, et on ne conserve que les plus fortes. Un vrai codeur MP3 utilise un modèle de l'oreille (seuil d'audition, effet de masque) pour choisir la précision accordée à chaque bande de fréquences.{{%/note%}}

---

<h3>Avec ou sans perte ?</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Sans perte</b>On exploite les <span class="imp">redondances</span>. L’original est retrouvé au bit près. <br>FLAC, ALAC : fichier réduit de 30 à 50 %.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Avec perte</b>On supprime ce que l’oreille <span class="imp">n’entend pas</span> ou peu. C’est irréversible. <br>MP3, AAC, Opus : fichier environ 5 à 10 fois plus petit.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Taux de compression</b>Taille après compression divisée par taille avant. <br>Plus il est <span class="imp">petit</span>, plus le fichier est réduit.</div>
</div>

---

{{< qcm
    q=`Un morceau de CD ($1\,411$ kbit/s) est converti en MP3 à $128$ kbit/s. Le fichier est environ…`
    a1=`$2$ fois plus petit`
    a2=`$5$ fois plus petit`
    a3=`$11$ fois plus petit`
    a4=`$128$ fois plus petit`
    bonne="3"
    expl=`$\tau=\dfrac{128}{1\,411}\approx 0{,}09\approx\dfrac{1}{11}$ : on ne garde que 9 % des données.` >}}

---

{{< qcm
    q=`On convertit un MP3 en FLAC, un format « sans perte ». Que se passe-t-il ?`
    a1=`La qualité d’origine revient`
    a2=`La qualité reste celle du MP3, mais le fichier grossit`
    a3=`La qualité baisse encore`
    bonne="2"
    expl=`Ce que le MP3 a supprimé est définitivement perdu. Le FLAC conserve fidèlement… un son déjà dégradé, dans un fichier plus lourd.` >}}

{{% /section %}}

---

<h3>À retenir</h3>
<ul class="liste" style="font-size:.66em">
<li>Un signal <b>analogique</b> varie continûment ; un signal <b>numérique</b> est une suite de nombres, que l’on peut copier à l’identique.</li>
<li><span class="imp">Échantillonner</span> : mesurer à intervalles réguliers. Il faut <b>fₑ > 2 f<sub>max</sub></b> ; pour tout l’audible, plus de 40 kHz (CD : 44,1 kHz).</li>
<li><span class="imp">Quantifier</span> : arrondir à l’une des <b>2<sup>p</sup></b> valeurs codables sur p bits. Plus il y a de bits, plus le bruit de fond est faible.</li>
<li><span class="imp">Débit binaire</span> : <b>D = fₑ × p × n</b>. La taille du fichier est D × Δt (÷ 8 pour l’obtenir en octets).</li>
<li><span class="imp">Compression</span> : sans perte (FLAC) ou avec perte (MP3), en supprimant ce que l’oreille perçoit peu. Taux = taille après / taille avant.</li>
</ul>

---

<p><a class="lien" href="https://coursphychi.github.io/1es/son/numerisation/">↩ Retour au site</a></p>

<script src="/js/soleil/core.js"></script>
<script src="/js/son/numerisation.js?v=20261222a"></script>
