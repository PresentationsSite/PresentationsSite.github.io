+++
title = "Énergie électrique"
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
  Dessins : static/elec/ · Animations : static/js/premiere/elec.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "elec" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/elec/hero.svg" alt="Circuit : source réelle, électrons et lampe allumée">
<h1>Énergie électrique</h1>
<p class="sub">Compter les charges, puis compter les joules</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/elec/p-charges.svg" alt="Électrons traversant la section d’un fil">
<span class="num">1</span>
<h2>Compter les charges</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Dans un fil de cuivre parcouru par un courant ordinaire, <span class="nb">les électrons avancent à environ…</span>`
    a1=`300&nbsp;000&nbsp;km/s`
    a2=`100&nbsp;km/h`
    a3=`1&nbsp;m/s`
    a4=`0,1&nbsp;mm/s`
    bonne="4"
    expl=`Moins vite qu'un escargot. Et pourtant, la lampe s'allume aussitôt.` >}}

---

<div><img class="dessin" style="width:980px" src="/elec/plein.svg" alt="Le tuyau est déjà plein : une bille entre, une autre sort"></div>

{{%note%}}
Ordre de grandeur pour 1 A dans un fil de 1 mm² : 0,07 mm/s.
{{%/note%}}

---

<h3>Porteurs de charge</h3>
<div><img class="dessin" style="width:980px" src="/elec/conduc.svg" alt="Électrons dans un métal, ions dans une solution"></div>
<p class="fragment fade-up">Un courant est un mouvement de <span class="imp">porteurs de charge</span>.</p>

{{%note%}}
Charge de l'électron : −e = −1,60 × 10⁻¹⁹ C. Le sens conventionnel du courant est celui des charges positives.
{{%/note%}}

---

<h3>Intensité</h3>
<p>C'est le <span class="imp">débit de charge</span> à travers une section du conducteur&nbsp;:</p>
<p class="formule fragment fade-up">$I = \dfrac{\Delta q}{\Delta t}$</p>
<p class="fragment fade-up">$I$ en <span class="corr">$\pu{A}$</span> &emsp; $\Delta q$ en <span class="corr">$\pu{C}$</span> &emsp; $\Delta t$ en <span class="corr">$\pu{s}$</span></p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Les cations vont à droite, <span class="nb">les anions à gauche. Leurs effets…</span>`
    a1=`se compensent`
    a2=`s'ajoutent`
    a3=`dépendent de leur masse`
    a4=`sont nuls`
    img="/elec/q-ions.svg" alt="Cations vers la droite, anions vers la gauche"
    bonne="2"
    expl=`Gagner une charge + ou perdre une charge −, c'est pareil.` >}}

---

<div class="sw" data-w="debit"></div>

{{%note%}}
Laisser compter une dizaine de secondes, puis changer l'intensité. Passer à la solution ionique : les deux types d'ions contribuent.
{{%/note%}}

---

<p class="ask">Combien d'électrons traversent la section<br>d'un fil en $\pu{1 s}$ si $I = \pu{1,0 A}$&nbsp;?</p>
<p class="fragment fade-up">$\Delta q = I \times \Delta t = \pu{1,0 C}$</p>
<p class="formule fragment fade-up">$\dfrac{\Delta q}{e} = \dfrac{1{,}0}{1{,}60 \times 10^{-19}} = 6{,}3 \times 10^{18}$</p>
<p class="fragment fade-up">Six milliards de milliards.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une batterie de téléphone affiche $\pu{5000 mA*h}$. <span class="nb">C'est…</span>`
    a1=`une énergie`
    a2=`une puissance`
    a3=`une charge`
    a4=`une intensité`
    bonne="3"
    expl=`Intensité × durée&nbsp;: $\pu{1 A*h} = \pu{3600 C}$.` >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/elec/p-source.svg" alt="Source idéale et résistance interne">
<span class="num">2</span>
<h2>Une source qui fatigue</h2>
</div>

---

<p class="ask">Pourquoi les phares faiblissent-ils<br>quand la voiture démarre&nbsp;?</p>
<p class="fragment fade-up">La batterie de 12&nbsp;V donne-t-elle toujours 12&nbsp;V&nbsp;?</p>

{{%note%}}
Un générateur branché au labo est une alimentation, comme un chargeur de téléphone : il transforme la tension du secteur en tension continue.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`À quoi ressemble la caractéristique <span class="nb">d'une pile qui débite&nbsp;?</span>`
    a1=`graphique 1`
    a2=`graphique 2`
    a3=`graphique 3`
    a4=`graphique 4`
    img="/elec/q-carac.svg" alt="Quatre caractéristiques possibles"
    bonne="3"
    expl=`La mesure va trancher.` >}}

---

<h3>Le montage</h3>
<div><img class="dessin" style="width:880px" src="/elec/montage.svg" alt="Pile, rhéostat, ampèremètre en série, voltmètre aux bornes de la pile"></div>

{{%note%}}
Faire proposer le schéma avant de l'afficher. Le rhéostat règle l'intensité.
{{%/note%}}

---

<div class="sw" data-w="pile"></div>

{{%note%}}
Pile neuve : noter cinq mesures, modéliser. Recommencer avec la pile usée. Pour tracer les mesures de la classe : presentationssite.github.io/1spe/caract/
{{%/note%}}

---

<p>Pour tracer les mesures de la classe&nbsp;:</p>
<p><a class="retour" href="../caract/">Traceur de caractéristique</a></p>

---

<div><img class="dessin" style="width:900px" src="/elec/carac.svg" alt="La droite coupe l’axe en E et descend avec la pente −r"></div>
<p class="formule fragment fade-up">$U = E - r \times I$</p>

---

<h3>Que représente $r$&nbsp;?</h3>
<p class="formule fragment fade-up">$[r] = \dfrac{[U]}{[I]}$</p>
<p class="fragment fade-up">Une tension divisée par une intensité&nbsp;: <span class="corr">une résistance</span>.</p>

---

<h3>Modèle d'une source réelle</h3>
<div><img class="dessin" style="width:940px" src="/elec/modele.svg" alt="Source idéale en série avec une résistance"></div>
<p class="fragment fade-up">$E$&nbsp;: <span class="corr">tension à vide</span> &emsp; $r$&nbsp;: <span class="corr">résistance interne</span></p>

---

<div><img class="dessin" style="width:900px" src="/elec/ideal.svg" alt="Source idéale : horizontale ; source réelle : décroissante"></div>

---

<h3>Conséquences de $r$</h3>
<ul>
<li class="fragment fade-up">la tension <span class="imp">baisse</span> quand la source débite davantage</li>
<li class="fragment fade-up">la source <span class="imp">s'échauffe</span></li>
<li class="fragment fade-up">l'intensité est <span class="imp">limitée</span> à $\dfrac{E}{r}$</li>
</ul>

{{%note%}}
E/r est l'intensité de court-circuit : U = 0.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Huit piles de 1,5&nbsp;V en série font 12&nbsp;V. <span class="nb">Peuvent-elles démarrer une voiture&nbsp;?</span>`
    a1=`oui, comme la batterie`
    a2=`oui, mais une seule fois`
    a3=`non, la tension est trop faible`
    a4=`non, leur résistance interne est trop grande`
    bonne="4"
    expl=`Le démarreur demande environ 200&nbsp;A.` >}}

---

<div><img class="dessin" style="width:980px" src="/elec/demarreur.svg" alt="Même tension à vide, résistances internes très différentes"></div>
<p class="fragment fade-up">Batterie, à $\pu{200 A}$&nbsp;: <span class="nb">$U = 12 - 0{,}008 \times 200 = \pu{10,4 V}$</span></p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/elec/p-puiss.svg" alt="Une lampe, sa tension et son intensité">
<span class="num">3</span>
<h2>Énergie et puissance</h2>
</div>

---

<p class="ask">Qu'est-ce que l'énergie&nbsp;?</p>
<p class="fragment fade-up">Une grandeur qui <span class="imp">se conserve</span>&nbsp;:<br>elle change de forme ou de propriétaire, jamais de total.</p>
<p class="fragment fade-up">On la repère à ce qu'elle permet&nbsp;: chauffer, mettre en mouvement, éclairer…</p>

---

{{< youtube-slide id="BKfufXnupMA" ratio="16x9" >}}

{{%note%}}
CEA : qu'est-ce que l'énergie ?
{{%/note%}}

---

<h3>Puissance</h3>
<p>Le <span class="imp">débit d'énergie</span>&nbsp;: des joules par seconde.</p>
<p class="formule fragment fade-up">$E = P \times \Delta t$</p>
<p class="fragment fade-up">$E$ en <span class="corr">$\pu{J}$</span> &emsp; $P$ en <span class="corr">$\pu{W}$</span> &emsp; $\Delta t$ en <span class="corr">$\pu{s}$</span></p>
<p class="petit mut fragment fade-up">Attention&nbsp;: $E$ désigne maintenant une énergie, et non plus la tension à vide.</p>

---

{{< youtube-slide id="S4O5voOCqAQ" ratio="16x9" >}}

{{%note%}}
Un champion olympique de cyclisme sur piste tente d'alimenter un grille-pain de 700 W.
{{%/note%}}

---

<p class="ask">Un kilowattheure en joules&nbsp;?</p>
<p class="fragment fade-up">$\pu{1 kW*h} = \pu{1E3 W} \times \pu{3600 s}$</p>
<p class="formule fragment fade-up">$\pu{1 kW*h} = \pu{3,6E6 J}$</p>

---

<div><img class="dessin" style="width:980px" src="/elec/kwh.svg" alt="Un radiateur pendant une heure, une lampe pendant cent heures, une voiture hissée"></div>
<p class="fragment fade-up">Pour une vingtaine de centimes.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Le kilowattheure est une unité <span class="nb">de…</span>`
    a1=`puissance`
    a2=`énergie`
    a3=`durée`
    a4=`tension`
    bonne="2"
    expl=`Une puissance <b>multipliée</b> par une durée. « kW/h » n'a pas de sens ici.` >}}

---

<div><img class="dessin" style="width:1000px" src="/elec/puissances.svg" alt="Échelle des puissances"></div>

{{%note%}}
Demander quelques valeurs avant d'afficher : lampe, corps humain, bouilloire, TGV, réacteur. Point commun des appareils domestiques les plus puissants : ils chauffent.
{{%/note%}}

---

<p class="ask">12&nbsp;V, qu'est-ce que cela veut dire&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:980px" src="/elec/volt.svg" alt="Chaque coulomb dépose douze joules dans la lampe"></div>
<p class="fragment fade-up">Un volt, c'est <span class="corr">un joule par coulomb</span>.</p>

---

<h3>Puissance électrique</h3>
<p class="formule fragment fade-up">$P = U \times I$</p>
<p class="fragment fade-up">$P$ en <span class="corr">$\pu{W}$</span> &emsp; $U$ en <span class="corr">$\pu{V}$</span> &emsp; $I$ en <span class="corr">$\pu{A}$</span></p>

---

<p class="ask">Bouilloire «&nbsp;230&nbsp;V, 2000&nbsp;W&nbsp;», eau chaude en 3&nbsp;min.<br>Intensité&nbsp;? Énergie consommée&nbsp;?</p>
<p class="fragment fade-up">$I = \dfrac{P}{U} = \dfrac{2000}{230} = \pu{8,7 A}$</p>
<p class="formule moy fragment fade-up">$E = 2{,}0 \times \dfrac{3}{60} = \pu{0,10 kW*h}$</p>
<p class="fragment fade-up">Environ deux centimes.</p>

---

<h3>Bilan de puissance</h3>
<div><img class="dessin" style="width:880px" src="/elec/bilan.svg" alt="Puissance fournie, puissances reçues"></div>
<p class="fragment fade-up">Puissance fournie = <span class="corr">somme</span> des puissances reçues.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`On ajoute une seconde lampe, identique, en dérivation. <span class="nb">La puissance fournie par le générateur (idéal)…</span>`
    a1=`ne change pas`
    a2=`est divisée par deux`
    a3=`double`
    a4=`quadruple`
    bonne="3"
    expl=`Même tension, deux fois plus d'intensité au total.` >}}

---

<div class="sw" data-w="bilan"></div>

{{%note%}}
Comparer série et dérivation avec le générateur idéal, puis avec le générateur réel : la résistance interne est un récepteur de plus.
{{%/note%}}

---

<h3>Et avec la résistance interne&nbsp;?</h3>
<p class="formule fragment fade-up">$\underbrace{E\,I}_{\text{source idéale}} = \underbrace{U\,I}_{\text{circuit}} + \underbrace{r\,I^2}_{\text{chaleur}}$</p>

{{%note%}}
On multiplie U = E − rI par I.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="rouge" hidden></i>
<img src="/elec/p-joule.svg" alt="Un conducteur ohmique dégage de la chaleur">
<span class="num">4</span>
<h2>L’effet Joule</h2>
</div>

---

<p class="ask">Pourquoi un fil parcouru par un courant chauffe-t-il&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:960px" src="/elec/choc.svg" alt="Les électrons heurtent les ions du métal"></div>
<p class="fragment fade-up">C'est l'<span class="imp">effet Joule</span>.</p>

---

<div><img class="dessin" style="width:820px" src="/elec/ohm.svg" alt="Conducteur ohmique"></div>
<p class="formule fragment fade-up">$P_J = U \times I = R\,I^2 = \dfrac{U^2}{R}$</p>
<p class="fragment fade-up">$R$ en <span class="corr">ohms (Ω)</span></p>

{{%note%}}
Un conducteur ohmique convertit toute l'énergie électrique reçue en énergie thermique.
{{%/note%}}

---

<h3>Énergie dissipée</h3>
<p class="formule fragment fade-up">$E_J = R\,I^2\,\Delta t$</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`L'intensité double dans un radiateur. <span class="nb">La puissance dissipée est…</span>`
    a1=`inchangée`
    a2=`doublée`
    a3=`triplée`
    a4=`quadruplée`
    bonne="4"
    expl=`Deux fois plus d'électrons, qui cèdent chacun deux fois plus d'énergie.` >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`$\pu{2 \Omega}$ et $\pu{8 \Omega}$ sont branchées en dérivation <span class="nb">sur la même pile. Laquelle chauffe le plus&nbsp;?</span>`
    a1=`$\pu{2 \Omega}$`
    a2=`$\pu{8 \Omega}$`
    a3=`les deux autant`
    a4=`aucune`
    bonne="1"
    expl=`Même tension&nbsp;: $P = \dfrac{U^2}{R}$.` >}}

---

<div class="sw" data-w="joule"></div>

{{%note%}}
Faire prévoir ce qui change quand on passe en série. Puis faire varier R2.
{{%/note%}}

---

<div><img class="dessin" style="width:980px" src="/elec/serie-der.svg" alt="En série, la grande chauffe ; en dérivation, la petite"></div>

---

<p class="ask">Pourquoi des lignes à 400&nbsp;000&nbsp;V&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:860px" src="/elec/ligne.svg" alt="Vingt fois plus de tension, quatre cents fois moins de pertes"></div>

{{%note%}}
Ligne de 4 Ω, 100 MW livrés, traitée comme en courant continu. À 20 kV, il faudrait fournir 200 MW pour en livrer 100.
{{%/note%}}

---

<p class="ask">Recharger un ordinateur&nbsp;: $\pu{60 W}$ dans un câble de $\pu{0,20 \Omega}$.<br>5&nbsp;V ou 20&nbsp;V&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/elec/usb.svg" alt="À 5 V, 29 W perdus ; à 20 V, 1,8 W"></div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/elec/p-rend.svg" alt="Énergie fournie, utile, dissipée">
<span class="num">5</span>
<h2>Le rendement</h2>
</div>

---

<h3>Convertisseur</h3>
<div><img class="dessin" style="width:940px" src="/elec/conv.svg" alt="L’énergie fournie se partage"></div>
<p class="formule moy fragment fade-up">$E_\text{fournie} = E_\text{utile} + E_\text{dissipée}$</p>

---

<h3>Rendement</h3>
<p class="formule fragment fade-up">$\eta = \dfrac{E_\text{utile}}{E_\text{fournie}} = \dfrac{P_\text{utile}}{P_\text{fournie}}$</p>
<p class="fragment fade-up">Un nombre <span class="corr">sans unité</span>, compris entre <span class="corr">0 et 1</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une ampoule à filament convertit en lumière <span class="nb">environ…</span>`
    a1=`5&nbsp;% de l'énergie reçue`
    a2=`35&nbsp;%`
    a3=`60&nbsp;%`
    a4=`95&nbsp;%`
    bonne="1"
    expl=`Le reste chauffe la pièce.` >}}

---

<div><img class="dessin" style="width:900px" src="/elec/conv-ex.svg" alt="Rendements de quatre convertisseurs"></div>

---

<p class="ask">Un moteur ($\pu{6,0 V}$&nbsp;; $\pu{0,50 A}$) hisse $\pu{500 g}$ de $\pu{1,2 m}$<br>en $\pu{3,0 s}$. Rendement&nbsp;?</p>
<p class="fragment fade-up">$E_\text{utile} = m\,g\,h = 0{,}500 \times 9{,}8 \times 1{,}2 = \pu{5,9 J}$</p>
<p class="fragment fade-up">$E_\text{fournie} = U\,I\,\Delta t = 6{,}0 \times 0{,}50 \times 3{,}0 = \pu{9,0 J}$</p>
<p class="formule moy fragment fade-up">$\eta = \dfrac{5{,}9}{9{,}0} = 0{,}65$</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Trois convertisseurs de rendement 80&nbsp;% se suivent. <span class="nb">Le rendement total vaut…</span>`
    a1=`80&nbsp;%`
    a2=`environ 50&nbsp;%`
    a3=`40&nbsp;%`
    a4=`240&nbsp;%`
    bonne="2"
    expl=`$0{,}80 \times 0{,}80 \times 0{,}80 = 0{,}51$` >}}

---

<div class="sw" data-w="chaine"></div>

{{%note%}}
Les rendements se multiplient : chaque convertisseur ne travaille que sur ce que le précédent lui laisse.
{{%/note%}}

---

<h3>Produire de l'électricité</h3>
<div><img class="dessin" style="width:900px" src="/elec/mix.svg" alt="Parc installé et énergie produite en France en 2025"></div>

{{%note%}}
Données RTE, Bilan électrique 2025. Pourquoi les deux barres diffèrent-elles ?
{{%/note%}}

---

<p class="ask">Facteur de charge du nucléaire, de l'éolien, du solaire&nbsp;?</p>
<p class="fragment fade-up">Énergie produite / énergie produite à <span class="imp">pleine puissance</span> toute l'année.</p>
<p class="formule moy fragment fade-up">$\dfrac{\pu{373 TW*h}}{\pu{63,0 GW} \times \pu{8760 h}} = 68\,\%$</p>
<p class="fragment fade-up">Éolien&nbsp;: <span class="corr">22&nbsp;%</span> &emsp; Solaire&nbsp;: <span class="corr">12&nbsp;%</span></p>

{{%note%}}
Éolien : 49,6 TWh pour 25,8 GW. Solaire : 32,9 TWh pour 30,4 GW, dont une partie installée en cours d'année. Ce n'est pas un rendement.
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
    q=`$\pu{12 C}$ traversent une section d'un fil <span class="nb">en $\pu{4 s}$. L'intensité vaut…</span>`
    a1=`0,33&nbsp;A`
    a2=`3&nbsp;A`
    a3=`16&nbsp;A`
    a4=`48&nbsp;A`
    bonne="2"
    expl=`$I = \dfrac{\Delta q}{\Delta t} = \dfrac{12}{4}$` >}}

---

{{< qcm-ciel
    q=`Dans un métal, les porteurs de charge <span class="nb">sont…</span>`
    a1=`des ions`
    a2=`des protons`
    a3=`des électrons`
    a4=`des photons`
    bonne="3"
    expl=`Ils se déplacent en sens inverse du courant.` >}}

---

{{< qcm-ciel
    q=`Une source suit $U = 9{,}0 - 1{,}5 \times I$. <span class="nb">Sa résistance interne vaut…</span>`
    a1=`1,5&nbsp;Ω`
    a2=`6,0&nbsp;Ω`
    a3=`9,0&nbsp;Ω`
    a4=`13,5&nbsp;Ω`
    bonne="1"
    expl=`C'est l'opposé de la pente. La tension à vide vaut 9,0&nbsp;V.` >}}

---

{{< qcm-ciel
    q=`Quand une pile débite davantage, <span class="nb">la tension à ses bornes…</span>`
    a1=`augmente`
    a2=`diminue`
    a3=`reste constante`
    a4=`s'annule`
    bonne="2"
    expl=`$U = E - r\,I$` >}}

---

{{< qcm-ciel
    q=`Un appareil de 500&nbsp;W fonctionne 2&nbsp;h. <span class="nb">Il consomme…</span>`
    a1=`0,25&nbsp;kWh`
    a2=`1&nbsp;kWh`
    a3=`250&nbsp;kWh`
    a4=`1000&nbsp;kWh`
    bonne="2"
    expl=`$0{,}5 \times 2 = 1$` >}}

---

{{< qcm-ciel
    q=`Une lampe reçoit 12&nbsp;V et 0,50&nbsp;A. <span class="nb">Sa puissance vaut…</span>`
    a1=`6&nbsp;W`
    a2=`12,5&nbsp;W`
    a3=`24&nbsp;W`
    a4=`60&nbsp;W`
    bonne="1"
    expl=`$P = U \times I$` >}}

---

{{< qcm-ciel
    q=`L'intensité est divisée par 10. <span class="nb">Les pertes par effet Joule sont divisées par…</span>`
    a1=`10`
    a2=`20`
    a3=`100`
    a4=`1000`
    bonne="3"
    expl=`$P_J = R\,I^2$` >}}

---

{{< qcm-ciel
    q=`Un générateur fournit 20&nbsp;W à un moteur et une lampe. <span class="nb">Le moteur reçoit 14&nbsp;W. La lampe reçoit…</span>`
    a1=`6&nbsp;W`
    a2=`14&nbsp;W`
    a3=`20&nbsp;W`
    a4=`34&nbsp;W`
    bonne="1"
    expl=`Les puissances reçues s'additionnent.` >}}

---

{{< qcm-ciel
    q=`Un moteur reçoit 50&nbsp;J et dissipe 10&nbsp;J. <span class="nb">Son rendement vaut…</span>`
    a1=`0,10`
    a2=`0,20`
    a3=`0,80`
    a4=`1,25`
    bonne="3"
    expl=`$\eta = \dfrac{50 - 10}{50}$` >}}

---

{{< qcm-ciel
    q=`Des rendements de 0,5 et 0,4 se suivent. <span class="nb">Le rendement total vaut…</span>`
    a1=`0,1`
    a2=`0,2`
    a3=`0,45`
    a4=`0,9`
    bonne="2"
    expl=`Ils se multiplient.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/elec/">Retour au site</a>
