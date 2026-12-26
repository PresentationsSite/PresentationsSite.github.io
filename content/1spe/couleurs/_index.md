+++
title = "Couleurs"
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
  Dessins : static/couleurs/ · Animations : static/js/premiere/couleurs.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "couleurs" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/couleurs/hero.svg" alt="Une nature morte éclairée par trois projecteurs, rouge, vert et bleu">
<h1>Couleurs</h1>
<p class="sub">Ajouter des lumières, en retirer</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/couleurs/p-voir.svg" alt="Un œil et trois points de couleur">
<span class="num">1</span>
<h2>Voir les couleurs</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Un téléphone affiche un carré jaune. <span class="nb">À la loupe, on voit des points…</span>`
    a1=`jaunes`
    a2=`jaunes et blancs`
    a3=`rouges et verts`
    a4=`jaunes, rouges, verts et bleus`
    bonne="3"
    expl=`Aucun point jaune&nbsp;: l'écran n'en possède pas.` >}}

---

<div><img class="dessin" style="width:880px" src="/couleurs/loupe-ecran.svg" alt="Un carré jaune sur un écran, puis à la loupe"></div>

{{%note%}}
À essayer : une loupe ou une minuscule goutte d'eau posée sur l'écran d'un téléphone.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/couleurs/jaunes.svg" alt="Le spectre d’une lampe au sodium et celui d’un écran"></div>
<p class="fragment fade-up">Deux lumières <span class="imp">différentes</span>, une même sensation.</p>

{{%note%}}
La différence se perd dans l'œil.
{{%/note%}}

---

<h3>Trois sortes de cônes</h3>
<div><img class="dessin" style="width:860px" src="/couleurs/cones.svg" alt="Réponses des cônes S, M et L"></div>

{{%note%}}
Cellules de la rétine. S, M, L : short, medium, long. Les courbes M et L se recouvrent beaucoup.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/couleurs/compte.svg" alt="Quatre lumières et les réponses des trois cônes"></div>
<p class="fragment fade-up">Un cône seul ne voit aucune couleur.<br>Le cerveau <span class="imp">compare les trois réponses</span>.</p>

{{%note%}}
Un cône M répond autant à un peu de vert qu'à beaucoup de rouge.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Avec une lampe rouge et une lampe verte, <span class="nb">peut-on imiter une lampe jaune&nbsp;?</span>`
    a1=`non, il manque le jaune`
    a2=`oui, en dosant bien`
    a3=`oui, mais seulement de loin`
    a4=`oui, en ajoutant du bleu`
    bonne="2"
    expl=`Il suffit que les trois sortes de cônes répondent pareil.` >}}

---

<div class="sw" data-w="imite"></div>

{{%note%}}
Amener chaque barre au trait. Jaune : environ 60 % de rouge et 57 % de vert. Orange : 88 et 21. Blanc : 46, 68 et 67.
{{%/note%}}

---

<p class="retiens fragment fade-up">La vision humaine des couleurs est<br><span class="imp">trichromatique</span>.</p>
<p class="fragment fade-up">Toute couleur perçue correspond à trois réponses.<br>On peut l'imiter avec trois lumières&nbsp;: <b style="color:#ff8a7d">rouge</b>, <b style="color:#7df08a">vert</b> et <b style="color:#9db4ff">bleu</b>.</p>

{{%note%}}
La plupart des mammifères autres que les grands singes sont dichromates (bleu et vert). Oiseaux et beaucoup de reptiles : tétrachromates, le quatrième cône étant souvent sensible aux ultraviolets. Quelques femmes seraient tétrachromates (gène porté par le chromosome X).
{{%/note%}}

---

{{< slide background-image="/couleurs/fleursuv.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Des fleurs en lumière visible et en ultraviolet. Les abeilles sont trichromates : ultraviolet, bleu, vert. Les motifs guident les pollinisateurs.
{{%/note%}}

---

{{< slide background-image="/couleurs/dalto.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Planche du test d'Ishihara. 1 homme sur 12, 1 femme sur 200 : les gènes des opsines L et M sont sur le chromosome X. La forme la plus fréquente est une altération du cône M (deutéranomalie), dont la sensibilité se rapproche de celle du cône L. John Dalton, lui, n'avait pas de cônes M.
{{%/note%}}

---

{{< slide background-image="/couleurs/sidalto.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Planche inversée : le motif est plus facile à lire pour les personnes daltoniennes. Certaines distinguent mieux que les autres les nuances de kaki, et percent mieux certains camouflages.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/couleurs/p-add.svg" alt="Trois faisceaux superposés">
<span class="num">2</span>
<h2>Ajouter des lumières</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`On superpose une lumière rouge <span class="nb">et une lumière verte. On voit du…</span>`
    a1=`marron`
    a2=`jaune`
    a3=`gris`
    a4=`bleu`
    bonne="2"
    expl=`Le marron, c'est avec de la peinture.` >}}

---

<div class="sw" data-w="spots"></div>

{{%note%}}
Faire prévoir chaque superposition. Passer à l'écran : orange (100, 50, 0), marron (50, 25, 0), rose, gris.
{{%/note%}}

---

<h3>Synthèse additive</h3>
<div><img class="dessin" style="width:780px" src="/couleurs/disques.svg" alt="Trois faisceaux superposés"></div>
<p class="fragment fade-up">On <span class="corr">superpose des lumières</span> colorées.</p>

---

<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/couleurs/sommes.svg" alt="Sommes de lumières colorées"></div>
<p class="fragment fade-up">Aucune lumière&nbsp;: <span class="corr">noir</span>.</p>

---

<p class="ask">Et si l'on retire du blanc une seule des trois lumières&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:860px" src="/couleurs/moins.svg" alt="Blanc moins rouge, moins vert, moins bleu"></div>

---

<h3>Couleurs complémentaires</h3>
<p class="fragment fade-up">La superposition de leurs lumières donne du <span class="corr">blanc</span>.</p>
<ul>
<li class="fragment fade-up"><b style="color:#ff8a7d">rouge</b> et <span class="fragment"><b style="color:#5cf0f8">cyan</b></span></li>
<li class="fragment fade-up"><b style="color:#7df08a">vert</b> et <span class="fragment"><b style="color:#ff8cf5">magenta</b></span></li>
<li class="fragment fade-up"><b style="color:#9db4ff">bleu</b> et <span class="fragment"><b style="color:#ffe600">jaune</b></span></li>
</ul>

---

<div><img class="dessin" style="width:860px" src="/couleurs/roue.svg" alt="Cercle chromatique"></div>
<p class="fragment fade-up">Deux couleurs complémentaires sont <span class="corr">face à face</span>.</p>

{{%note%}}
Le magenta n'est pas dans l'arc-en-ciel : il excite les cônes L et S, mais peu les cônes M. Aucune radiation seule n'en est capable.
Sur d'autres cercles, le bleu fait face à l'orange : il s'agit d'un bleu plus clair, qui contient déjà un peu de vert.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Trois lampes éclairent un mur blanc. <span class="nb">Un crayon cache la lampe verte.</span> <span class="nb">Son ombre est…</span>`
    a1=`noire`
    a2=`verte`
    a3=`magenta`
    a4=`cyan`
    img="/couleurs/q-ombre.svg" alt="Trois lampes, un crayon et un mur"
    bonne="3"
    expl=`Le rouge et le bleu y arrivent encore.` >}}

---

<div class="sw" data-w="ombres"></div>

{{%note%}}
Éteindre une lampe, puis deux. Approcher le crayon du mur : les ombres se chevauchent.
{{%/note%}}

---

<video class="ch-photo" data-src="/couleursombres.mp4" data-autoplay loop muted playsinline controls style="height:640px" aria-label="Des ombres colorées obtenues avec plusieurs lampes"></video>

{{%note%}}
Vidéo de art.pete.repeat (Instagram).
{{%/note%}}

---

{{< slide background-image="/couleurs/darwininverse.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Fixer le centre de l'image pendant 20 à 30 secondes sans bouger les yeux, puis passer à la diapo suivante.
{{%/note%}}

---

{{< slide background-image="/couleurs/darwinnb.webp" background-size="contain" background="#000" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Cette image est en niveaux de gris. Les couleurs perçues sont les complémentaires de celles de la diapo précédente.
{{%/note%}}

---

<div class="sw" data-w="fatigue"></div>

{{%note%}}
Un drapeau en couleurs complémentaires, puis un paysage. L'image finale est blanche ou grise.
{{%/note%}}

---

<p class="ask">Pourquoi voit-on la couleur complémentaire&nbsp;?</p>
<ul>
<li class="fragment fade-up">On fixe du <b style="color:#5cf0f8">cyan</b>&nbsp;: les cônes S et M <span class="corr">répondent de moins en moins</span>.</li>
<li class="fragment fade-up">On regarde du <b style="color:#fff">blanc</b>&nbsp;: les cônes L <span class="corr">l'emportent</span>.</li>
<li class="fragment fade-up">On voit du <b style="color:#ff8a7d">rouge</b>.</li>
</ul>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/couleurs/p-objet.svg" alt="Une tomate éclairée en lumière blanche">
<span class="num">3</span>
<h2>La couleur des objets</h2>
</div>

---

<p class="ask">Que peut-il arriver à la lumière <span class="nb">qui rencontre un objet&nbsp;?</span></p>
<div class="fragment fade-up"><img class="dessin" style="width:860px" src="/couleurs/sorts.svg" alt="Lumière absorbée, diffusée ou transmise"></div>

---

<div><img class="dessin" style="width:860px" src="/couleurs/tomate.svg" alt="Une tomate diffuse le rouge"></div>
<p class="fragment fade-up">Un objet diffuse les lumières de «&nbsp;sa&nbsp;» couleur<br>et <span class="corr">absorbe les autres</span>.</p>

---

<p class="ask">Peut-on changer la couleur d'un objet <span class="nb">sans le repeindre&nbsp;?</span></p>
<div><img class="dessin" style="width:640px" src="/couleurs/mots.svg" alt="Une feuille où six couleurs sont écrites"></div>
<p class="fragment fade-up">Passons cette feuille devant des lumières colorées.</p>

{{%note%}}
Feuille à imprimer en couleur : feuillecouleurs.pdf, sur la page du chapitre. Les six diapos suivantes transforment le vidéoprojecteur en lampe colorée.
{{%/note%}}

---

{{< slide background="#f00" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : rouge.
{{%/note%}}

---

{{< slide background="#0f0" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : vert.
{{%/note%}}

---

{{< slide background="#00f" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : bleu.
{{%/note%}}

---

{{< slide background="#0ff" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : cyan.
{{%/note%}}

---

{{< slide background="#f0f" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : magenta.
{{%/note%}}

---

{{< slide background="#ff0" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : jaune.
{{%/note%}}

---

<div><img class="dessin" style="width:960px" src="/couleurs/resultats.svg" alt="La feuille sous six lumières"></div>
<p class="fragment fade-up">Un objet ne peut diffuser que des lumières <span class="corr">qu'il reçoit</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Un citron est éclairé <span class="nb">par une lumière bleue. Il paraît…</span>`
    a1=`bleu`
    a2=`vert`
    a3=`jaune`
    a4=`noir`
    img="/couleurs/q-citron.svg" alt="Une lampe bleue éclaire un citron"
    bonne="4"
    expl=`Un citron absorbe le bleu, et il ne reçoit rien d'autre.` >}}

---

<div class="sw" data-w="objet"></div>

{{%note%}}
Choisir une lumière, puis un objet. Faire prévoir avant de cliquer.
{{%/note%}}

---

<h3>Prévoir la couleur perçue</h3>
<ul>
<li class="fragment fade-up">Quelles lumières l'objet <span class="corr">reçoit-il</span>&nbsp;?</li>
<li class="fragment fade-up">Lesquelles <span class="corr">absorbe-t-il</span>&nbsp;?</li>
<li class="fragment fade-up">Additionner <span class="corr">ce qui reste</span>.</li>
</ul>
<p class="fragment fade-up">Citron en lumière magenta&nbsp;: <b style="color:#ff8a7d">rouge</b> + <b style="color:#9db4ff">bleu</b> − <b style="color:#9db4ff">bleu</b> = <span class="fragment"><b style="color:#ff8a7d">rouge</b></span></p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/couleurs/p-filtre.svg" alt="Une lumière blanche traverse deux filtres">
<span class="num">4</span>
<h2>Retirer des lumières</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une lumière blanche traverse un filtre cyan, <span class="nb">puis un filtre jaune. Il en sort…</span>`
    a1=`du blanc`
    a2=`du vert`
    a3=`du bleu`
    a4=`rien`
    img="/couleurs/q-filtre.svg" alt="Une lampe, un filtre cyan et un filtre jaune"
    bonne="2"
    expl=`Le cyan retire le rouge, le jaune retire le bleu.` >}}

---

<div class="sw" data-w="filtres"></div>

{{%note%}}
Essayer cyan puis magenta, magenta puis jaune, rouge puis vert. Échanger l'ordre des filtres.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/couleurs/filtre.svg" alt="Un filtre cyan absorbe le rouge"></div>
<p class="fragment fade-up">Un filtre <span class="corr">absorbe</span> la couleur complémentaire de la sienne<br>et <span class="corr">transmet</span> le reste.</p>

---

<div><img class="dessin" style="width:860px" src="/couleurs/deux-filtres.svg" alt="Cyan puis jaune, cyan puis rouge"></div>

---

<h3>Synthèse soustractive</h3>
<div><img class="dessin" style="width:780px" src="/couleurs/soustr.svg" alt="Trois filtres superposés"></div>
<p class="fragment fade-up">On part du blanc, puis on <span class="corr">absorbe</span> de plus en plus de lumières.</p>

---

<p class="ask">Que devient chacune de ces lumières <span class="nb">à travers un filtre coloré&nbsp;?</span></p>
<div><img class="dessin" style="width:560px" src="/couleurs/mots.svg" alt="Six couleurs sur fond blanc"></div>

{{%note%}}
Placer des filtres devant le vidéoprojecteur ou devant les yeux. Commencer par cette diapo, continuer avec les six suivantes.
{{%/note%}}

---

{{< slide background="#f00" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : rouge.
{{%/note%}}

---

{{< slide background="#0f0" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : vert.
{{%/note%}}

---

{{< slide background="#00f" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : bleu.
{{%/note%}}

---

{{< slide background="#0ff" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : cyan.
{{%/note%}}

---

{{< slide background="#f0f" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : magenta.
{{%/note%}}

---

{{< slide background="#ff0" >}}

<span class="co-vide">&nbsp;</span>

{{%note%}}
Lumière : jaune.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/couleurs/encre.svg" alt="La lumière traverse deux fois l’encre jaune"></div>
<p class="fragment fade-up">Une encre est un filtre <span class="imp">posé sur du papier</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Avec quelles encres <span class="nb">peut-on imprimer toutes les couleurs&nbsp;?</span>`
    a1=`rouge, vert, bleu`
    a2=`rouge, jaune, bleu`
    a3=`cyan, magenta, jaune`
    a4=`blanc et noir`
    bonne="3"
    expl=`Il faut partir des encres qui absorbent le moins.` >}}

{{%note%}}
Une encre rouge absorbe déjà le vert et le bleu. Ajouter une encre verte ne laisse rien.
{{%/note%}}

---

<h3>Quadrichromie</h3>
<div><img class="dessin" style="width:880px" src="/couleurs/trame.svg" alt="Une couleur imprimée vue à la loupe"></div>

{{%note%}}
CMJN : cyan, magenta, jaune, noir (CMYK en anglais, K pour key). L'encre noire évite de superposer trois encres et donne un noir plus profond.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Le soir, un écran peut émettre moins de bleu. <span class="nb">Une page blanche devient…</span>`
    a1=`bleutée`
    a2=`jaunâtre`
    a3=`grise`
    a4=`verdâtre`
    bonne="2"
    expl=`Du blanc avec moins de bleu&nbsp;: on se rapproche du jaune.` >}}

{{%note%}}
Une lumière riche en bleu, le soir, peut décaler l'horloge interne et retarder l'endormissement. L'effet dépend de la luminosité et de la durée ; celui des seuls écrans, peu lumineux, est discuté.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/couleurs/p-choix.svg" alt="Des lumières qui se rejoignent, une lumière qui perd des couleurs">
<span class="num">5</span>
<h2>Additif ou soustractif&nbsp;?</h2>
</div>

---

<div><img class="dessin" style="width:900px" src="/couleurs/choix.svg" alt="Des lumières se rejoignent, une lumière perd des couleurs"></div>
<ul>
<li class="fragment fade-up">Des lumières se rejoignent&nbsp;: synthèse <span class="corr">additive</span>.</li>
<li class="fragment fade-up">Une lumière est absorbée en route&nbsp;: synthèse <span class="corr">soustractive</span>.</li>
</ul>

---

<div><img class="dessin" style="width:900px" src="/couleurs/etou.svg" alt="Additionner deux lumières, enchaîner deux filtres"></div>

{{%note%}}
Additif : une case est allumée si une lumière au moins la contient. Soustractif : elle reste allumée si tous les filtres la laissent passer.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Trois projecteurs sur une scène, puis un vitrail au soleil. <span class="nb">Quel modèle pour chacun&nbsp;?</span>`
    a1=`additif, additif`
    a2=`additif, soustractif`
    a3=`soustractif, additif`
    a4=`soustractif, soustractif`
    bonne="2"
    expl=`Les projecteurs s'ajoutent, le verre coloré absorbe.` >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

{{< qcm-ciel
    q=`Lumière bleue + lumière verte&nbsp;: <span class="nb">on voit du…</span>`
    a1=`cyan`
    a2=`magenta`
    a3=`jaune`
    a4=`blanc`
    bonne="1"
    expl=`Le blanc privé de rouge.` >}}

---

{{< qcm-ciel
    q=`La couleur complémentaire <span class="nb">du bleu est le…</span>`
    a1=`rouge`
    a2=`jaune`
    a3=`cyan`
    a4=`orange`
    bonne="2"
    expl=`Bleu + (rouge + vert) = blanc.` >}}

---

{{< qcm-ciel
    q=`Un pixel a le code (255, 0, 255). <span class="nb">Il paraît…</span>`
    a1=`jaune`
    a2=`cyan`
    a3=`blanc`
    a4=`magenta`
    bonne="4"
    expl=`Rouge et bleu à fond, pas de vert.` >}}

---

{{< qcm-ciel
    q=`Deux lumières de même couleur <span class="nb">ont forcément le même spectre.</span>`
    a1=`vrai`
    a2=`faux`
    bonne="2"
    expl=`Il suffit que les trois sortes de cônes répondent pareil.` >}}

---

{{< qcm-ciel
    q=`Une feuille d'arbre est éclairée <span class="nb">par une lumière rouge. Elle paraît…</span>`
    a1=`verte`
    a2=`jaune`
    a3=`noire`
    a4=`rouge`
    bonne="3"
    expl=`Elle absorbe le rouge.` >}}

---

{{< qcm-ciel
    q=`Un tee-shirt magenta est éclairé <span class="nb">en lumière jaune. Il paraît…</span>`
    a1=`rouge`
    a2=`magenta`
    a3=`jaune`
    a4=`noir`
    bonne="1"
    expl=`Reçu&nbsp;: rouge et vert. Diffusé&nbsp;: rouge.` >}}

---

{{< qcm-ciel
    q=`Un objet paraît rouge en lumière rouge <span class="nb">et noir en lumière verte ou bleue. Il est…</span>`
    a1=`blanc`
    a2=`jaune`
    a3=`cyan`
    a4=`rouge`
    bonne="4"
    expl=`Il ne diffuse que le rouge.` >}}

---

{{< qcm-ciel
    q=`Un filtre magenta absorbe…`
    a1=`le rouge`
    a2=`le vert`
    a3=`le bleu`
    a4=`le rouge et le bleu`
    bonne="2"
    expl=`Sa couleur complémentaire.` >}}

---

{{< qcm-ciel
    q=`Filtre magenta, puis filtre cyan&nbsp;: <span class="nb">il sort du…</span>`
    a1=`bleu`
    a2=`vert`
    a3=`rouge`
    a4=`noir`
    bonne="1"
    expl=`Le vert, puis le rouge sont absorbés.` >}}

---

{{< qcm-ciel
    q=`Une ombre est jaune. Le mur est éclairé <span class="nb">par trois lampes, rouge, verte et bleue.</span> <span class="nb">Quelle lampe est cachée&nbsp;?</span>`
    a1=`la rouge`
    a2=`la verte`
    a3=`la bleue`
    a4=`les trois`
    bonne="3"
    expl=`Il reste le rouge et le vert.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/couleurs/">Retour au site</a>
