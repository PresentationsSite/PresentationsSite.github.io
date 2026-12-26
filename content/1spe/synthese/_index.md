+++
title = "Synthèse"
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
  Dessins : static/synthese/ · Animations : static/js/premiere/synthese.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "synthese" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/synthese/hero.svg" alt="Montage à reflux, ampoule à décanter, cristaux et plaque de chromatographie">
<h1>Synthèse organique</h1>
<p class="sub">Fabriquer une espèce, la trier, la reconnaître</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/synthese/p-ballon.svg" alt="Ballon dans un chauffe-ballon">
<span class="num">1</span>
<h2>Transformer</h2>
</div>

---

<h3>L'odeur de banane</h3>
<p>C'est celle d'une seule molécule, l'<b>éthanoate de 3-méthylbutyle</b>.</p>
<p class="fragment fade-up">$\ce{C2H4O2 + C5H12O -> C7H14O2 + H2O}$</p>
<p class="petit fragment fade-up">acide éthanoïque + <span class="nb">3-méthylbutan-1-ol</span>,<br>avec quelques gouttes d'acide sulfurique, un <b>catalyseur</b>&nbsp;:<br>il accélère la réaction sans être consommé</p>

{{%note%}}
Fil rouge du chapitre. La même molécule est présente dans la banane et dans les bonbons. L'arôme est un ester : famille étudiée en terminale, comme la catalyse.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Après une heure de chauffage, que contient <span class="nb">le ballon&nbsp;?</span>`
    a1=`de l'arôme pur`
    a2=`de l'arôme et de l'eau`
    a3=`de l'arôme, de l'eau et un réactif en excès`
    a4=`au moins tout cela, et le catalyseur`
    bonne="4"
    expl=`Et si la réaction n'est pas totale, il reste un peu de chaque réactif.` >}}

---

<div><img class="dessin" style="width:900px" src="/synthese/brut.svg" alt="Le ballon contient produit, réactif en excès, solvant, catalyseur et impuretés"></div>
<p class="fragment fade-up">Fabriquer, c'est court. <span class="imp">Trier</span>, c'est long.</p>

---

<h3>Les quatre étapes d'une synthèse</h3>
<div><img class="dessin" style="width:980px" src="/synthese/etapes.svg" alt="Transformer, isoler, purifier, analyser"></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On fait bouillir longtemps le mélange. Que faire <span class="nb">des vapeurs&nbsp;?</span>`
    a1=`les laisser partir`
    a2=`boucher le ballon`
    a3=`les refroidir au-dessus du ballon`
    a4=`les aspirer`
    bonne="3"
    expl=`Refroidies, elles redeviennent liquides et retombent dans le ballon.` >}}

{{%note%}}
Faire argumenter chaque choix avant l'animation : perte de matière, danger de la surpression.
{{%/note%}}

---

<div class="sw" data-w="reflux"></div>

{{%note%}}
Dérouler les quatre montages dans l'ordre. Pour le réfrigérant sans eau : le verre s'échauffe vite et ne condense plus rien.
{{%/note%}}

---

<h3>Chauffage à reflux</h3>
<ul>
<li class="fragment fade-up">Le mélange <b>bout</b>&nbsp;: la transformation est rapide.</li>
<li class="fragment fade-up">Les vapeurs se <span class="imp">condensent</span> et retombent&nbsp;: aucune perte de matière.</li>
<li class="fragment fade-up">Tant que le mélange bout, sa température ne monte plus.</li>
</ul>

---

{{< qcm-ciel tag="À votre avis"
    q=`Par où l'eau entre-t-elle dans <span class="nb">le réfrigérant&nbsp;?</span>`
    a1=`par le haut`
    a2=`par le bas`
    a3=`peu importe`
    a4=`il n'y a pas d'eau`
    img="/synthese/q-reflux.svg" alt="Montage à reflux"
    bonne="2"
    expl=`L'enveloppe se remplit entièrement. Par le haut, l'eau s'écoulerait sans la remplir.` >}}

---

<div><img class="dessin" style="width:620px" src="/synthese/m-reflux.svg" alt="Montage à reflux légendé"></div>

---

<h3>À quoi servent-ils&nbsp;?</h3>
<ul>
<li class="fragment fade-up">La <b>pierre ponce</b>&nbsp;: <span class="corr">régulariser l'ébullition</span>.</li>
<li class="fragment fade-up">Le <b>support élévateur</b>&nbsp;: <span class="corr">retirer vite le chauffage</span>.</li>
<li class="fragment fade-up">Les <b>boules</b> du réfrigérant&nbsp;: <span class="corr">augmenter la surface froide</span>.</li>
<li class="fragment fade-up">Le <b>sommet ouvert</b>&nbsp;: <span class="corr">éviter une surpression</span>.</li>
</ul>

---

{{< youtube-slide id="gRBG7RdY00I" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/synthese/p-amp.svg" alt="Ampoule à décanter">
<span class="num">2</span>
<h2>Isoler</h2>
</div>

---

<p class="ask">Le produit est un solide, en suspension dans l'eau froide.<br>Comment le récupérer vite, et presque sec&nbsp;?</p>
<p class="fragment fade-up">Par <span class="corr">filtration sous vide</span>.</p>

{{%note%}}
Exemple : l'acide benzoïque, conservateur E210, synthétisé en TP.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On aspire l'air sous le filtre. Qu'est-ce qui pousse le liquide <span class="nb">à travers&nbsp;?</span>`
    a1=`son poids seul`
    a2=`le vide, qui l'attire`
    a3=`la pression de l'air, au-dessus`
    a4=`la chaleur`
    bonne="3"
    expl=`Le vide n'attire rien. C'est l'air ambiant qui pousse, comme quand on boit à la paille.` >}}

---

<div><img class="dessin" style="width:960px" src="/synthese/pression.svg" alt="Filtration simple et filtration sous vide"></div>

---

<div><img class="dessin" style="width:700px" src="/synthese/m-buchner.svg" alt="Filtration sous vide légendée"></div>

{{%note%}}
À la fin : débrancher le tuyau AVANT de fermer le robinet, sinon l'eau remonte dans la fiole.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Avec quoi rincer les cristaux <span class="nb">sur le filtre&nbsp;?</span>`
    a1=`beaucoup d'eau chaude`
    a2=`un peu d'eau glacée`
    a3=`rien, c'est inutile`
    a4=`du filtrat`
    bonne="2"
    expl=`Le produit est un peu soluble&nbsp;: à froid et en petite quantité, on en perd le moins possible.` >}}

---

{{< youtube-slide id="2XkwYikTxao" ratio="16x9" >}}

---

<p class="ask">Le produit est dissous&nbsp;: il traverse le filtre.<br>Comment le récupérer&nbsp;?</p>
<p class="fragment fade-up">En lui offrant un solvant qu'il préfère&nbsp;: <span class="corr">extraction liquide-liquide</span>.</p>

---

<div><img class="dessin" style="width:620px" src="/synthese/m-ampoule.svg" alt="Ampoule à décanter légendée"></div>

{{%note%}}
Rappel du chapitre Cohésion : le solvant extracteur dissout mieux le produit et n'est pas miscible à l'eau.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`La phase organique contient encore un peu d'acide éthanoïque, très soluble dans l'eau. <span class="nb">On l'ôte&nbsp;:</span>`
    a1=`en filtrant`
    a2=`en ajoutant de l'eau et en agitant`
    a3=`en chauffant`
    a4=`en ajoutant du sulfate de magnésium`
    bonne="2"
    expl=`C'est un <b>lavage</b>&nbsp;: l'acide passe dans l'eau, que l'on jette.` >}}

---

<h3>Après l'extraction</h3>
<div><img class="dessin" style="width:860px" src="/synthese/apres.svg" alt="Laver, sécher, évaporer"></div>
<ul class="petit">
<li class="fragment fade-up"><span class="imp">Laver</span>&nbsp;: les impuretés passent dans l'eau.</li>
<li class="fragment fade-up"><span class="imp">Sécher</span>&nbsp;: un solide anhydre capte l'eau.</li>
<li class="fragment fade-up"><span class="imp">Évaporer</span>&nbsp;: le solvant, très volatil, s'en va.</li>
</ul>

---

<h3>L'évaporateur rotatif</h3>
<div class="sy-duo">
<img class="sy-photo" src="/synthese/evaporotatif.webp" alt="Évaporateur rotatif">
<div>
<ul>
<li class="fragment fade-up">Bain tiède, <b>pression réduite</b>&nbsp;: le solvant bout plus bas.</li>
<li class="fragment fade-up">Le ballon tourne&nbsp;: un film mince s'évapore vite.</li>
<li class="fragment fade-up">Le solvant condensé peut resservir.</li>
</ul>
</div>
</div>

{{%note%}}
À la pression atmosphérique l'éthanol bout à 78 °C ; sous un dixième de cette pression, vers 30 °C.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/synthese/p-cristaux.svg" alt="Tas de cristaux">
<span class="num">3</span>
<h2>Purifier</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On dissout à chaud un solide impur, puis on laisse refroidir. Les cristaux obtenus <span class="nb">contiennent…</span>`
    a1=`le produit et l'impureté`
    a2=`surtout l'impureté`
    a3=`le produit, presque pur`
    a4=`rien, tout reste dissous`
    bonne="3"
    expl=`L'impureté, peu abondante, reste dissoute même à froid.` >}}

---

<div class="sw" data-w="recrist"></div>

{{%note%}}
5,0 g d'acide benzoïque et 0,3 g d'impureté. Essayer 60 mL (tout ne se dissout pas), 100 mL, puis 300 mL (on perd du produit). Le trait vertical représente la masse de cristaux.
{{%/note%}}

---

<h3>Recristallisation</h3>
<ul>
<li class="fragment fade-up">Dissoudre à chaud dans un <span class="imp">minimum</span> de solvant.</li>
<li class="fragment fade-up">Laisser refroidir <span class="imp">lentement</span>, puis dans la glace.</li>
<li class="fragment fade-up">Filtrer sous vide, rincer à froid, sécher.</li>
</ul>
<p class="fragment fade-up">Le bon solvant dissout très bien le produit <b>à chaud</b>, très mal <b>à froid</b>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Solubilité de l'acide benzoïque dans l'eau&nbsp;: 56&nbsp;g/L à 100&nbsp;°C. Volume minimal pour <span class="nb">5,0&nbsp;g&nbsp;?</span>`
    a1=`9&nbsp;mL`
    a2=`89&nbsp;mL`
    a3=`280&nbsp;mL`
    a4=`1,1&nbsp;L`
    bonne="2"
    expl=`$V = \dfrac{m}{s} = \dfrac{5{,}0}{56} = \pu{0,089 L}$. En pratique, on en met un peu plus.` >}}

---

{{< youtube-slide id="3wKTiLfnSNs" ratio="16x9" >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Deux liquides miscibles bouillent à 81&nbsp;°C et 111&nbsp;°C. On chauffe le mélange. <span class="nb">La vapeur contient…</span>`
    a1=`le premier seul`
    a2=`les deux, à parts égales`
    a3=`les deux, surtout le premier`
    a4=`le second seul`
    bonne="3"
    expl=`Les deux s'évaporent ensemble. Le plus volatil est seulement favorisé.` >}}

---

<p class="ask">La vapeur est un peu plus riche en espèce volatile.<br>Comment aller plus loin&nbsp;?</p>
<div><img class="dessin" style="width:940px" src="/synthese/etages.svg" alt="Part de l’espèce volatile après chaque vaporisation : 50, 71, 86, 94, 97 %"></div>
<p class="fragment fade-up">La condenser, la vaporiser de nouveau, <span class="corr">et recommencer</span>.</p>

---

<div><img class="dessin" style="width:860px" src="/synthese/m-distil.svg" alt="Distillation fractionnée légendée"></div>

{{%note%}}
Dans la colonne, les vapeurs se condensent et se vaporisent de nombreuses fois. Thermomètre à la hauteur de la sortie.
{{%/note%}}

---

<div class="sw" data-w="distil"></div>

{{%note%}}
Mélange cyclohexane-toluène. Lancer sans colonne, puis avec la grande : les courbes restent superposées. Un palier = une seule espèce.
{{%/note%}}

---

<h3>Distillation fractionnée</h3>
<ul>
<li class="fragment fade-up">Elle sépare des liquides <b>miscibles</b> de températures d'ébullition différentes.</li>
<li class="fragment fade-up">Le <span class="imp">distillat</span> contient d'abord l'espèce la plus <b>volatile</b>.</li>
<li class="fragment fade-up">Un <span class="imp">palier</span> de température&nbsp;: une seule espèce distille.</li>
</ul>

---

{{< youtube-slide id="iVwT10cV84k" ratio="16x9" >}}

---

<h3>Choisir la méthode</h3>
<div><img class="dessin" style="width:900px" src="/synthese/choix.svg" alt="Choisir une méthode selon que le produit est dissous, solide ou liquide"></div>

---

<div class="sw" data-w="legender"></div>

{{%note%}}
À légender au tableau, sans document. Cinq montages.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/synthese/p-ccm.svg" alt="Plaque de chromatographie">
<span class="num">4</span>
<h2>Analyser</h2>
</div>

---

<p class="ask">Deux questions sur le produit obtenu&nbsp;:</p>
<ul>
<li class="fragment fade-up">Est-ce la bonne espèce&nbsp;? <span class="corr">Identification</span></li>
<li class="fragment fade-up">Est-elle seule&nbsp;? <span class="corr">Contrôle de pureté</span></li>
</ul>

---

{{< qcm-ciel tag="À votre avis"
    q=`L'acide benzoïque pur fond à 122&nbsp;°C. Contenant un peu d'impureté, <span class="nb">il fond…</span>`
    a1=`à 122&nbsp;°C aussi`
    a2=`plus haut`
    a3=`plus bas, et peu à peu`
    a4=`il ne fond plus`
    bonne="3"
    expl=`Comme la glace salée, qui fond en dessous de 0&nbsp;°C.` >}}

---

<div><img class="dessin" style="width:900px" src="/synthese/fusion.svg" alt="Empilement régulier d’un solide pur, désorganisé par des impuretés"></div>

---

<h3>Le banc Kofler</h3>
<div><img class="dessin" style="width:940px" src="/synthese/kofler.svg" alt="Des cristaux poussés vers le chaud fondent à 122 °C"></div>
<p class="fragment fade-up">Pousser les cristaux du <b>froid</b> vers le <b>chaud</b>, lire à la limite solide-liquide.</p>

---

<h3>Le banc Kofler</h3>
<img class="sy-kof" src="/synthese/banckofler.webp" alt="Banc Kofler légendé">

{{%note%}}
L'étalonner d'abord avec une espèce de température de fusion connue, proche de celle attendue.
{{%/note%}}

---

{{< youtube-slide id="p7g21N5oFLE" ratio="16x9" >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Sur une plaque de silice, polaire, on fait monter l'alcool de départ et l'arôme de banane, moins polaire. <span class="nb">Le plus haut sera…</span>`
    a1=`l'alcool`
    a2=`l'arôme`
    a3=`aucun&nbsp;: ils montent ensemble`
    a4=`le plus lourd`
    bonne="2"
    expl=`L'alcool, plus polaire, s'accroche davantage à la silice.` >}}

---

<div class="sw" data-w="ccm"></div>

{{%note%}}
Chaque molécule est soit emportée (pleine), soit arrêtée (vide). Faire varier l'éluant : trop peu polaire, rien ne monte ; trop polaire, tout monte.
{{%/note%}}

---

<div><img class="dessin" style="width:640px" src="/synthese/m-ccm.svg" alt="Chromatographie sur couche mince légendée"></div>

---

<h3>Le rapport frontal</h3>
<div class="sy-duo">
<div><img class="dessin" style="width:460px" src="/synthese/rf.svg" alt="Hauteur h de la tache et hauteur H du front"></div>
<div>
<p class="formule fragment fade-up">$R_\text{f} = \dfrac{h}{H}$</p>
<p class="fragment fade-up">Entre 0 et 1, sans unité.</p>
<p class="fragment fade-up">Même espèce, même plaque&nbsp;: <span class="imp">même hauteur</span>.</p>
</div>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`A&nbsp;: réactif, P&nbsp;: produit, E&nbsp;: espèce attendue. <span class="nb">Le produit est…</span>`
    a1=`l'espèce attendue, pure`
    a2=`l'espèce attendue, avec du réactif`
    a3=`du réactif`
    a4=`une autre espèce`
    img="/synthese/q-ccm.svg" alt="Chromatogramme A, P, E"
    bonne="2"
    expl=`Deux taches, aux hauteurs de A et de E.` >}}

---

{{< youtube-slide id="XuO9EPJcY7I" ratio="16x9" >}}

---

<h3>D'autres cartes d'identité</h3>
<ul>
<li class="fragment fade-up">Le <b>spectre infrarouge</b>&nbsp;: pour l'arôme, la bande $\ce{O-H}$ disparaît, la bande $\ce{C=O}$ apparaît.</li>
<li class="fragment fade-up">L'<b>indice de réfraction</b> d'un liquide&nbsp;: 1,400 pour l'arôme, 1,407 pour l'alcool.</li>
<li class="fragment fade-up">La <b>température d'ébullition</b> d'un liquide.</li>
</ul>

---

{{< youtube-slide id="1e27UfFGfBA" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="jaune" hidden></i>
<img src="/synthese/p-balance.svg" alt="Balance affichant 8,4 g">
<span class="num">5</span>
<h2>Rendement</h2>
</div>

---

<p class="ask">On pouvait espérer 12,0&nbsp;g d'arôme. On en obtient 8,4&nbsp;g.<br>Où est passé le reste&nbsp;?</p>
<p class="fragment fade-up">Réaction incomplète, pertes à chaque étape…</p>

---

<div><img class="dessin" style="width:920px" src="/synthese/pertes.svg" alt="De 12,0 g possibles à 8,4 g obtenus"></div>

---

<h3>Le rendement</h3>
<p class="formule fragment fade-up">$\eta = \dfrac{n_\text{exp}}{n_\text{max}} = \dfrac{m_\text{exp}}{m_\text{max}}$</p>
<p class="fragment fade-up">$n_\text{max}$&nbsp;: réaction <span class="imp">totale</span>, sans aucune perte.</p>
<p class="fragment fade-up">$\eta$ est compris entre 0 et 1. Ici&nbsp;: $\eta = \dfrac{8{,}4}{12{,}0} = 0{,}70 = 70\,\%$.</p>

---

<p class="ask">Quelle masse maximale d'arôme peut-on obtenir&nbsp;?</p>
<table class="sy-t">
<tr><th>Réactif</th><td>volume</td><td>masse volumique</td><td>masse molaire</td></tr>
<tr><th>alcool</th><td>10,0&nbsp;mL</td><td>0,81&nbsp;g/mL</td><td>88&nbsp;g/mol</td></tr>
<tr><th>acide éthanoïque</th><td>15,0&nbsp;mL</td><td>1,05&nbsp;g/mL</td><td>60&nbsp;g/mol</td></tr>
</table>
<p class="fragment fade-up">Alcool&nbsp;: $n = \dfrac{\rho V}{M} = \pu{9,2E-2 mol}$ &emsp; Acide&nbsp;: $\pu{0,26 mol}$</p>
<p class="fragment fade-up">L'alcool est <span class="corr">limitant</span>&nbsp;: $n_\text{max} = \pu{9,2E-2 mol}$</p>
<p class="fragment fade-up">$m_\text{max} = 9{,}2 \times 10^{-2} \times 130 = \pu{12 g}$ &emsp; ($M_\text{arôme} = \pu{130 g/mol}$)</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Un binôme trouve un rendement de 112&nbsp;%. <span class="nb">Pourquoi&nbsp;?</span>`
    a1=`la réaction a été plus que totale`
    a2=`le produit pesé est humide ou impur`
    a3=`ils ont perdu du produit`
    a4=`c'est un excellent résultat`
    bonne="2"
    expl=`La balance pèse aussi l'eau. On sèche à l'étuve jusqu'à ce que la masse ne varie plus.` >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Une synthèse compte 5&nbsp;étapes, chacune de rendement 80&nbsp;%. Le rendement <span class="nb">global vaut…</span>`
    a1=`80&nbsp;%`
    a2=`400&nbsp;%`
    a3=`33&nbsp;%`
    a4=`16&nbsp;%`
    bonne="3"
    expl=`$0{,}80^5 = 0{,}33$. D'où l'intérêt de synthèses courtes.` >}}

{{%note%}}
Enjeux : solvants, énergie, déchets. Pour un médicament, plusieurs dizaines de kilogrammes de matière sont souvent jetés par kilogramme de produit. Eau comme solvant, catalyseurs, recyclage des solvants.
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
    q=`«&nbsp;Dissoudre le solide brut dans un minimum d'éthanol bouillant, puis laisser refroidir.&nbsp;» <span class="nb">C'est une étape…</span>`
    a1=`de transformation`
    a2=`d'isolement`
    a3=`de purification`
    a4=`d'analyse`
    bonne="3"
    expl=`Une recristallisation.` >}}

---

{{< qcm-ciel
    q=`Le réfrigérant d'un montage à reflux <span class="nb">sert à…</span>`
    a1=`refroidir le mélange réactionnel`
    a2=`condenser les vapeurs`
    a3=`recueillir le produit`
    a4=`accélérer la réaction`
    bonne="2"
    expl=`Elles retombent dans le ballon.` >}}

---

{{< qcm-ciel
    q=`Pourquoi ne jamais boucher un montage <span class="nb">que l'on chauffe&nbsp;?</span>`
    a1=`la pression monterait`
    a2=`l'air manquerait`
    a3=`le mélange refroidirait`
    a4=`le produit s'oxyderait`
    bonne="1"
    expl=`Le verre pourrait éclater.` >}}

---

{{< qcm-ciel
    q=`Pour ôter les traces d'eau d'une phase organique, <span class="nb">on ajoute…</span>`
    a1=`de l'eau salée`
    a2=`de la pierre ponce`
    a3=`du sulfate de magnésium anhydre`
    a4=`de l'éthanol`
    bonne="3"
    expl=`C'est le séchage.` >}}

---

{{< qcm-ciel
    q=`On recristallise avec trois fois trop de solvant. <span class="nb">Conséquence&nbsp;?</span>`
    a1=`le produit est moins pur`
    a2=`on perd plus de produit`
    a3=`rien ne se dissout`
    a4=`le solide fond`
    bonne="2"
    expl=`Il en reste davantage dissous à froid.` >}}

---

{{< qcm-ciel
    q=`En tête de colonne, la température reste stable <span class="nb">à 78&nbsp;°C.</span>`
    a1=`le chauffage est en panne`
    a2=`une seule espèce distille`
    a3=`tout est distillé`
    a4=`le mélange gèle`
    bonne="2"
    expl=`C'est un palier. Ici, c'est peut-être de l'éthanol.` >}}

---

{{< qcm-ciel
    q=`Un solide attendu à 122&nbsp;°C fond entre 112 et 118&nbsp;°C. <span class="nb">Il est…</span>`
    a1=`pur`
    a2=`impur`
    a3=`liquide`
    a4=`mal broyé`
    bonne="2"
    expl=`Fusion trop basse et étalée.` >}}

---

{{< qcm-ciel
    q=`E est l'espèce attendue. <span class="nb">Le produit P est…</span>`
    a1=`E, pure`
    a2=`un mélange de A et de E`
    a3=`une autre espèce`
    a4=`du réactif A`
    img="/synthese/q-ccm2.svg" alt="Chromatogramme : P plus haut que E"
    bonne="3"
    expl=`Une seule tache, mais pas à la hauteur de E&nbsp;: pur peut-être, mais ce n'est pas la bonne espèce.` >}}

---

{{< qcm-ciel
    q=`La tache est à 3,0&nbsp;cm du dépôt, le front à 7,5&nbsp;cm. <span class="nb">Le rapport frontal vaut…</span>`
    a1=`0,40`
    a2=`2,5`
    a3=`4,5&nbsp;cm`
    a4=`0,60`
    bonne="1"
    expl=`$R_\text{f} = \dfrac{3{,}0}{7{,}5} = 0{,}40$.` >}}

---

{{< qcm-ciel
    q=`On obtient 3,0&nbsp;g d'un produit de masse molaire 150&nbsp;g/mol, à partir de $\pu{4,0E-2 mol}$ de réactif limitant (coefficients égaux à 1). <span class="nb">Rendement&nbsp;?</span>`
    a1=`20&nbsp;%`
    a2=`50&nbsp;%`
    a3=`75&nbsp;%`
    a4=`200&nbsp;%`
    bonne="2"
    expl=`$n_\text{exp} = \dfrac{3{,}0}{150} = \pu{2,0E-2 mol}$, et $\eta = \dfrac{2{,}0}{4{,}0} = 50\,\%$.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/synthese/">Retour au site</a>
