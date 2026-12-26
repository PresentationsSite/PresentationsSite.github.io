+++
title = "Mouvement"
outputs = ["Reveal"]
deck_css = "css/mouvement.css"
[reveal_hugo]
theme = "black"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Décrire un mouvement » (2nde), modernisée sur le modèle de « Atome », « Solutions » et « Lewis ».
  Style    : static/css/mouvement.css (feuille propre : fond de positions successives, ambiance par partie, cartes, votes, widgets)
  Scripts  : static/js/son/core.js (votes aux doigts, boîte à outils, ambiance par partie)
             static/js/mouvement/widgets.js (widgets, dont beaucoup viennent de la page de cours 2nde/cours/mouvement)
             chargés par le shortcode mouvement-scripts
  Widgets  : <div class="sw" data-w="heromvt|vitre|trains|parach|radeau|types|lancer|nounours|caracs|tracer|chrono|tramp|pickup"></div>
             <div class="sw" data-w="vecteur" data-mode="depl|question|instant"></div> ; trains accepte data-ref="1" (situation 3, choix du référentiel)
             parach, caracs et tracer avancent avec les fragments .cpt de la diapo
  Votes    : shortcode qcm (touches 1-4 ou clic = un vote ; → = correction)
  Couleurs : <span class="tra">trajectoire</span> · <span class="dep">déplacement</span> · <span class="vit">vitesse</span>
  Réponses : <span class="fragment"><span class="arr">→</span> <span class="corr">…</span></span> (toujours en vert)
-->

<div class="hero">
<div class="sw" data-w="heromvt"></div>
<h1>Décrire un mouvement</h1>
<p class="sub">Qu'est-ce qui bouge, par rapport à quoi, et comment ?</p>
<p class="topics">système · référentiel · trajectoire · translation, rotation · vecteur déplacement · vecteur vitesse</p>
<p class="hint">→ parties &nbsp;&nbsp;·&nbsp;&nbsp; ↓ sous-parties</p>
</div>

---

{{% section %}}

<div class="part-title">
<i data-part="relatif" hidden></i>
<span class="num">01</span>
<h2>Relativité du mouvement</h2>
<p>Systèmes et référentiels</p>
</div>

---

<div class="carte savoir">
<span class="ct">Système</span>
<p>En physique, un <span class="imp">système</span> est l'objet ou l'ensemble d'objets étudiés.</p>
<p class="fragment fade-up">Définir un système correspond donc à tracer une frontière entre ce qui nous intéresse et son environnement.</p>
</div>

<p class="fragment fade-up">Exemples : une balle, un marteau, une voiture, la Lune, le système solaire…</p>

---

<div class="glass">
<p>Une fois qu'on a défini le système, il manque encore quelque chose d'important pour pouvoir décrire son mouvement…</p>
</div>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">le référentiel !</span></span></p>

---

<h3>Assis dans un train</h3>

<div class="sw" data-w="vitre"></div>

{{% note %}}
Analyse peut-être la plus simple : on avance vers la droite puis on recule, l'autre train restant immobile.

Mais on peut aussi bien dire que c'est l'autre train qui bouge : il avance vers la gauche, puis il recule.

Mais c'est pas tout ! Si je vous dis que les deux vont dans la même direction...
{{% /note %}}

---

<p><span class="ask">Qui bouge ?</span></p>

<p class="fragment fade-up"><span class="ask">Par rapport à qui ?</span></p>

---

<h3>Que s'est-il passé dehors ?</h3>

<div class="sw" data-w="trains"></div>

{{% note %}}
Trois situations très différentes vues du sol, qui donnent exactement la même image par la fenêtre du train bleu : sans voir le sol, impossible de savoir qui bouge.
{{% /note %}}

---

<div class="glass">
<p>Pour décrire un mouvement de manière non ambiguë, il faut se placer dans un <span class="imp">référentiel</span>.</p>
</div>

<p class="fragment fade-up">Le référentiel, c'est l'<b>observateur</b> du mouvement.</p>

<p class="fragment fade-up">On le munit d'un <span class="imp">repère spatial</span> qui se déplace avec l'observateur et d'un <span class="imp">repère temporel</span> (une horloge).</p>

---

<h3>Exemples de référentiels</h3>

<ul class="exo-l">
<li class="fragment fade-up">le <span class="imp">référentiel terrestre</span>, lié au sol (dans l'exemple des trains, celui des arbres)</li>
<li class="fragment fade-up">le référentiel du train bleu (ce que voit un passager immobile dans ce train)</li>
<li class="fragment fade-up">le référentiel du train rouge (ce que voit un passager immobile dans l'autre train)</li>
<li class="fragment fade-up">le <span class="imp">référentiel géocentrique</span> (pour étudier le mouvement d'un satellite par exemple)</li>
</ul>

---

<h3>Changer de référentiel</h3>

<div class="sw" data-w="trains" data-ref="1"></div>

---

{{< qcm
    q=`Un passager est assis dans un train qui roule. Est-il en mouvement&nbsp;?`
    a1=`Oui`
    a2=`Non`
    a3=`Ça dépend du référentiel`
    bonne="3"
    expl=`Il est immobile par rapport au train, mais il avance par rapport au sol.` >}}

---

<div class="carte methode">
<span class="ct">Remarque</span>
<p>Un passager immobile par rapport au train n'est pas immobile dans le référentiel terrestre si le train avance…</p>
<p class="fragment fade-up"><span class="imp">Le mouvement est relatif !</span></p>
</div>

---

{{< youtube-slide id="1s8jrDC6eFY" ratio="16x9" start="1:51" end="2:11">}}

---

<p><span class="ask">Est-ce que le parachutiste remonte lorsqu'il ouvre son parachute ?</span></p>

<p class="fragment fade-up">La question est mal posée, car ambiguë :<br>par rapport à qui est-il censé remonter ?</p>

<p class="fragment fade-up">Meilleure question :<br><span class="ask">Dans quel référentiel le parachutiste <span class="ns">remonte-t-il ?</span></span></p>

---

<h3>Un saut, deux observateurs</h3>

<div class="sw" data-w="parach"></div>

<span class="fragment cpt"></span>

{{% note %}}
Nommer les deux référentiels (leurs noms s'affichent avec →).
{{% /note %}}

---

<h3>Petite énigme</h3>

<img class="photo" style="max-height:540px" src="/enigmeradeau.png" alt="Aquarelle : un bateau à moteur dépasse un radeau sur une rivière">

---

<div class="carte methode">
<span class="ct">Le bateau et le radeau</span>
<p>Une demi-heure après avoir dépassé le radeau, le bateau fait demi-tour.</p>
<p class="fragment fade-up">Il recroise le radeau 3 km en aval du premier croisement.</p>
<p class="fragment fade-up">On suppose que le bateau avance à vitesse constante par rapport à la rivière.</p>
</div>

---

{{< qcm
    q=`Quelle est la vitesse du courant&nbsp;?`
    a1=`1,5 km/h`
    a2=`3 km/h`
    a3=`6 km/h`
    a4=`Impossible sans la vitesse du bateau`
    bonne="2"
    expl=`Explication sur la diapo suivante, en changeant de référentiel…` >}}

---

<h3>Se placer dans le référentiel de l'eau</h3>

<div class="sw" data-w="radeau"></div>

---

<div class="correction">
<p class="don">Dans le référentiel de l'eau, le radeau est immobile et le bateau s'éloigne puis revient à la même vitesse.</p>
<p class="fragment fade-up">30 min aller, donc 30 min retour : le bateau recroise le radeau <b>1 h</b> après l'avoir dépassé.</p>
<p class="fragment fade-up">Pendant cette heure, le radeau a dérivé de 3 km avec le courant :</p>
<p class="fragment fade-up phrase">$v = \pu{3 km/h}$</p>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="decrire" hidden></i>
<span class="num">02</span>
<h2>Décrire un mouvement</h2>
<p>Trajectoires, translations et rotations</p>
</div>

---

<div class="glass">
<p>Une fois qu'on a choisi le système et le référentiel, il reste à décrire le mouvement.</p>
</div>

<p class="fragment fade-up">Pour ça, on a besoin de :</p>

<ul>
<li class="fragment fade-up">sa <span class="tra">trajectoire</span></li>
<li class="fragment fade-up">sa <span class="vit">vitesse</span></li>
</ul>

---

<div class="cote">
<div class="carte savoir">
<span class="ct">Trajectoire</span>
<p class="exo-l">La <span class="tra">trajectoire</span> d'un point, dans un référentiel d'étude donné, correspond à la courbe formée par l'<b>ensemble des positions successivement occupées</b> par ce point au cours de son mouvement.</p>
</div>
<img class="photo" src="/avionvoltige.png" alt="Avion de voltige : la fumée matérialise sa trajectoire dans le ciel">
</div>

---

<h3>Deux types de mouvements</h3>

<ul>
<li class="fragment fade-up"><span class="imp">translation</span> : tous les points du système ont une trajectoire identique (superposable)</li>
<li class="fragment fade-up"><span class="imp">rotation</span> autour d'un axe fixe : tous les points (sauf ceux situés sur l'axe) ont pour trajectoire un cercle centré sur l'axe</li>
</ul>

---

<h3>Translation ou rotation ?</h3>

<div class="sw" data-w="types"></div>

---

<div class="glass">
<p>La plupart des mouvements sont une combinaison des deux :</p>
</div>

<p><span class="fragment"><span class="arr">→</span> <span class="corr">une translation d'ensemble + une rotation propre</span></span></p>

<p class="fragment fade-up">La rotation d'un objet libre se fait toujours autour du <span class="imp">centre de masse</span> du système.</p>

---

<h3>Lancer un marteau</h3>

<div class="sw" data-w="lancer"></div>

---

<video class="film" data-src="/marteauvrai.mp4" data-autoplay loop muted playsinline controls></video>

{{% note %}}
On récupère une image sur 10
{{% /note %}}

---

<img class="photo" style="max-height:640px" src="/chronophmarteau.png" alt="Chronophotographie du marteau : trajectoire du centre de masse en rouge, du bout du manche en bleu">

---

<div class="carte savoir">
<span class="ct">Centre de masse</span>
<p>C'est le point du système qui a la trajectoire la plus simple : celle que tous les autres points auraient si le mouvement était une pure translation.</p>
</div>

<p class="fragment fade-up">Pour simplifier, on réduit souvent le système étudié à son centre de masse.</p>

<p class="fragment fade-up">Mais on perd alors l'information sur sa rotation<br>(c'est le prix à payer pour la simplicité).</p>

---

<div class="rcard b">
<p>Dorénavant, on étudiera surtout<br>des systèmes réduits à <b>un point</b>.</p>
</div>

---

<h3>Trajectoires particulières</h3>

<ul>
<li class="fragment fade-up"><span class="imp">rectiligne</span> si la trajectoire forme une droite</li>
<li class="fragment fade-up"><span class="imp">circulaire</span> si la trajectoire forme un cercle</li>
<li class="fragment fade-up"><span class="imp">curviligne</span> ou quelconque dans les autres cas</li>
</ul>

---

<h3>Nounours en mouvement</h3>

<div class="sw" data-w="nounours"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="vitesse" hidden></i>
<span class="num">03</span>
<h2>Déplacement et vitesse</h2>
<p>Une valeur, une direction et un sens</p>
</div>

---

<div class="glass">
<p>La vitesse est un élément essentiel de la description d'un mouvement.</p>
</div>

<p class="fragment fade-up"><span class="ask">Plutôt que de se contenter de sa seule valeur, ne pourrait-on pas aussi avoir accès à sa direction et son sens ?</span></p>

---

<p>On introduit alors</p>

<p><span class="play-drum" role="button" tabindex="0" aria-label="roulement de tambour">🥁</span></p>

<p class="fragment fade-up" style="font-size:1.3em">le <span class="vit">vecteur vitesse</span>.</p>

---

<h3>Le vecteur déplacement</h3>

<p class="exo-l">Pour définir le vecteur vitesse, on a besoin du <span class="dep">vecteur déplacement $\overrightarrow{\mathrm{MM'}}$</span>.</p>

<div class="sw" data-w="vecteur" data-mode="depl"></div>

---

<h3>Un vecteur, trois caractéristiques</h3>

<p class="exo-l">Le <span class="dep">vecteur déplacement $\overrightarrow{\mathrm{MM'}}$</span> est la flèche<br>qui va de $\mathrm M$ (<b>départ</b>) à $\mathrm M'$ (<b>arrivée</b>).</p>

<div class="sw" data-w="caracs"></div>

<span class="fragment cpt"></span>
<span class="fragment cpt"></span>
<span class="fragment cpt"></span>

{{% note %}}
→ fait apparaître la direction, puis le sens, puis la norme. Les boutons « changer » modifient une seule caractéristique à la fois : le vecteur de départ reste visible en transparence. Pour que deux vecteurs soient égaux, il faut que les trois caractéristiques soient identiques.
{{% /note %}}

---

<h3>Le vecteur vitesse moyenne</h3>

<div><span class="formule" style="padding-bottom:.5em">$\color{#ffd932}\overrightarrow{v_\mathrm{moy}} \color{white}= \dfrac{\color{#3ee0b5}\overrightarrow{\mathrm{MM'}}}{\Delta t}$</span></div>

<p class="fragment fade-up">où $\Delta t$ est la durée pour aller de $\mathrm M$ à $\mathrm M'$</p>

---

<div class="glass">
<p>Le <span class="vit">vecteur vitesse moyenne $\vec{v}_\mathrm{moy}$</span> est donc le vecteur :</p>
</div>

<ul class="mil">
<li class="fragment fade-up">de même <b>direction</b> que $\color{#3ee0b5}\overrightarrow{\mathrm{MM'}}$</li>
<li class="fragment fade-up">de même <b>sens</b> que $\color{#3ee0b5}\overrightarrow{\mathrm{MM'}}$</li>
<li class="fragment fade-up">et de <b>norme</b> $\color{#ffd932} v_\mathrm{moy}=\dfrac{\mathrm{MM'}}{\Delta t}$</li>
</ul>

---

<h3>Les unités du Système international</h3>

<ul>
<li>$\mathrm{MM'}$ est mesuré en <span class="fragment"><span class="arr">→</span> <span class="corr">$\pu{m}$</span></span></li>
<li class="fragment fade-up">$\Delta t$ est mesuré en <span class="fragment"><span class="arr">→</span> <span class="corr">$\pu{s}$</span></span></li>
<li class="fragment fade-up">et donc $v_\mathrm{moy}$ est donnée en <span class="fragment"><span class="arr">→</span> <span class="corr">$\pu{m*s-1}$</span></span></li>
</ul>

---

{{< qcm
    q=`Une coureuse boucle un tour de piste de 400&nbsp;m en 80&nbsp;s et revient à son point de départ. Que vaut la norme de son <b>vecteur vitesse moyenne</b>&nbsp;?`
    a1=`$\pu{5 m/s}$`
    a2=`$\pu{0 m/s}$`
    a3=`$\pu{80 m/s}$`
    a4=`$\pu{400 m/s}$`
    bonne="2"
    expl=`Son vecteur déplacement $\overrightarrow{\mathrm{MM'}}$ est nul : elle est revenue au départ ! (Le long du parcours, sa vitesse moyenne vaut bien 400 / 80 = 5 m/s.)` >}}

---

<h3>Tracer un vecteur vitesse</h3>

<div class="sw" data-w="tracer"></div>

<span class="fragment cpt"></span>
<span class="fragment cpt"></span>
<span class="fragment cpt"></span>
<span class="fragment cpt"></span>
<span class="fragment cpt"></span>
<span class="fragment cpt"></span>

{{% note %}}
Chaque appui sur → passe à l'étape suivante ; les numéros sous l'animation permettent d'aller directement à une étape, « Revoir l'étape » la rejoue.
{{% /note %}}

---

<h3>Un problème…</h3>

<p>Cette définition ne dit pas grand-chose<br>de la vitesse au point $\mathrm M$ à l'instant $t$.</p>

<div class="sw" data-w="vecteur" data-mode="question"></div>

{{% note %}}
Comment améliorer la définition pour avoir accès à la vitesse instantanée en M ?
{{% /note %}}

---

<h3>Rapprocher M' de M</h3>

<div class="sw" data-w="vecteur" data-mode="instant"></div>

---

<div class="carte savoir">
<span class="ct">Vecteur vitesse en M</span>
<p>Pour passer du vecteur vitesse moyenne entre $\mathrm M$ et $\mathrm M'$ au <span class="vit">vecteur vitesse $\vec{v}$ en $\mathrm M$</span>, on rapproche le plus possible $\mathrm M'$ de $\mathrm M$ le long de la trajectoire.</p>
</div>

---

<div class="carte savoir">
<span class="ct">Mouvement uniforme</span>
<p>Si la <span class="vit">vitesse $v$ est constante</span> le long de la trajectoire, le mouvement est dit <span class="vit">uniforme</span>.</p>
</div>

<p class="fragment fade-up">Si le mouvement est <span class="imp">rectiligne</span>, $\vec{v}$ reste colinéaire à $\vec{v}_\mathrm{moy}$.</p>

<p class="fragment fade-up">S'il est en plus <span class="vit">uniforme</span>, on a à tout instant <span class="fragment corr">$\vec{v} = \vec{v}_\mathrm{moy}$ (le vecteur vitesse est constant)</span></p>

<p class="fragment fade-up" style="font-size:.8em">Le <span class="imp">repos</span> en est un cas particulier&nbsp;: $\vec{v} = \vec{0}$ dans le référentiel choisi.</p>

---

<h3>Uniforme ou pas ?</h3>

<div class="sw" data-w="chrono"></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="refs" hidden></i>
<span class="num">04</span>
<h2>Tout dépend du référentiel</h2>
<p>La trajectoire comme la vitesse</p>
</div>

---

<video class="film" style="height:600px" data-src="/inertietramp.mp4" data-autoplay loop muted playsinline controls></video>

{{% note %}}
Ce sont des acrobates professionnels slovènes, les "Dunking Devils". La vidéo date de 2019.
{{% /note %}}

---

<p><span class="ask">Quelle est la trajectoire du «&nbsp;rebondeur&nbsp;» dans le référentiel du tracteur ?</span></p>

<p class="fragment fade-up"><span class="ask">Et dans le référentiel terrestre ?</span></p>

<p class="fragment fade-up"><span class="ask">Que peut-on dire de la composante horizontale de sa vitesse (la vitesse de son ombre sur le sol) dans ces deux référentiels ?</span></p>

---

<h3>Rebondir sur une remorque</h3>

<div class="sw" data-w="tramp"></div>

---

{{< youtube-slide id="BLuI118nhzc" ratio="16x9" >}}

---

<p><span class="ask">Quelle est la trajectoire du ballon dans le référentiel du pick-up ?</span></p>

<p class="fragment fade-up"><span class="ask">Et dans le référentiel terrestre ?</span></p>

<p class="fragment fade-up"><span class="ask">Que peut-on dire de la composante horizontale de sa vitesse (la vitesse de son ombre sur le sol) dans ces deux référentiels ?</span></p>

---

<h3>Tirer vers l'arrière d'un pick-up</h3>

<div class="sw" data-w="pickup"></div>

---

<div class="rcard g">
<p>La <span class="tra">trajectoire</span> et la <span class="vit">vitesse</span><br>dépendent du <b>référentiel</b>.</p>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<span class="num">★</span>
<h2>Bilan</h2>
<p>6 questions pour vérifier ce que l'on a retenu</p>
</div>

---

{{< qcm
    q=`Pour décrire un mouvement sans ambiguïté, il faut d'abord préciser&nbsp;:`
    a1=`la masse du système`
    a2=`le référentiel`
    a3=`la forme du système`
    a4=`l'heure de départ`
    bonne="2"
    expl=`Le mouvement est relatif : sa description dépend de l'observateur.` >}}

---

{{< qcm
    q=`La nacelle d'une grande roue reste toujours horizontale. Son mouvement est&nbsp;:`
    a1=`une rotation`
    a2=`une translation rectiligne`
    a3=`une translation circulaire`
    a4=`ni l'un ni l'autre`
    bonne="3"
    expl=`Tous ses points décrivent des cercles identiques, simplement décalés : elle ne tourne pas sur elle-même.` >}}

---

{{< qcm
    q=`Sur une chronophotographie, les positions sont alignées et de plus en plus espacées. Ce mouvement rectiligne est&nbsp;:`
    a1=`uniforme`
    a2=`accéléré`
    a3=`ralenti`
    bonne="2"
    expl=`Pendant des durées égales, le système parcourt des distances de plus en plus grandes.` >}}

---

{{< qcm
    q=`Entre M et M', distants de $\pu{6,0 m}$, il s'écoule $\Delta t = \pu{0,50 s}$. La norme de $\vec{v}_\mathrm{moy}$ vaut&nbsp;:`
    a1=`$\pu{3,0 m*s-1}$`
    a2=`$\pu{6,5 m*s-1}$`
    a3=`$\pu{12 m*s-1}$`
    a4=`$\pu{0,083 m*s-1}$`
    bonne="3"
    expl=`$v_\mathrm{moy} = \dfrac{\mathrm{MM'}}{\Delta t} = \dfrac{\pu{6,0 m}}{\pu{0,50 s}} = \pu{12 m*s-1}$` >}}

---

{{< qcm
    q=`Dans un mouvement circulaire uniforme, le vecteur vitesse&nbsp;:`
    a1=`est constant`
    a2=`change de norme`
    a3=`change de direction`
    a4=`est nul`
    bonne="3"
    expl=`Sa norme est constante, mais il reste tangent au cercle : sa direction change sans cesse.` >}}

---

{{< qcm
    q=`Un passager lâche une balle dans un train qui roule à vitesse constante. Vue du quai, sa trajectoire est&nbsp;:`
    a1=`une droite verticale`
    a2=`une courbe`
    a3=`un cercle`
    a4=`un point`
    bonne="2"
    expl=`Dans le train, elle tombe à la verticale ; vue du quai, elle avance en même temps qu'elle tombe.` >}}

{{% /section %}}

---

<i data-part="bilan" hidden></i>

<a href="https://coursphychi.github.io/2nde/mouvement/">Retour au site</a>

{{< mouvement-scripts >}}
