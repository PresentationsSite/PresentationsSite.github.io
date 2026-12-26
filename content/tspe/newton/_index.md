+++
title = "Lois de Newton"
outputs = ["Reveal"]
[reveal_hugo]
theme = "league"
highlight_theme = "atom-one-dark-reasonable"
+++


<style>
img {
border: none !important;
}

.imp {
font-weight:bold;color:#FF968D;
}

li {
color: #fff;
}

ul {
margin-left: auto;
margin-right: auto;
text-align: left;
width: fit-content;
list-style-position: outside;
color:#fff;
}

span {
font-weight:normal;
}

.video-container {
  height: 60vh; /* limite la hauteur à 80% de la fenêtre */
  width: calc(60vh * 9 / 16); /* largeur en fonction du ratio portrait */
  margin: 0 auto;
  position: relative;
}

.video-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 0;
  border-radius:10px;
}
</style>



# Lois de Newton

---

{{%section%}}

## Point matériel et centre de masse

---

On modélise un système mécanique<br>par un <span class="imp">point matériel</span>, point géométrique<br>auquel on associe la masse $m$ du système.

---

On situera le point matériel au <span class="imp">centre de masse</span><br>du système, position moyenne de la répartition<br>des masses du système.

<p class="fragment fade-up"><u>Rq</u> : on parle aussi de centre d'inertie, ou de centre de gravité dans le cas d'un champ de pesanteur uniforme.</p>



---

{{< anim-cours page="newton" anim="lab-cdm" q="On lance un marteau en le faisant tournoyer. Un seul de ses points décrit une <b>parabole</b>. Lequel&nbsp;?" >}}

{{%/section%}}

---

{{%section%}}

## Première loi de Newton<br>ou principe d'inertie<br>et référentiels galiléens

---

{{< slide  background-video="/inertierepos.mp4" background-size="contain" background-transition="concave" background-video-loop="false">}}

---

{{< youtube-slide id="wV2UTkkQ0Fg" ratio="16x9" start="15" >}}

---

{{< slide  background-video="/baseballcasque.mp4" background-size="contain" background-transition="concave" background-video-loop="true">}}


---

La <span class="imp">première loi de Newton</span> permet<br>de définir les <b style="color:#56C1FF">référentiels galiléens</b>.

---

<div style="position:relative;margin:auto;width:fit-content;border:solid 5px #FF968D;padding:20px 50px 20px 50px;border-radius:10px">
Il existe une famille de référentiels,<br>appelés <b style="color:#56C1FF">référentiels galiléens</b>, tels que tout point matériel <span class="imp">pseudo-isolé</span> (qui est soumis à<br>des forces extérieures dont la somme est nulle)<br>est animé d'un<br><b style="color:#FFF056">mouvement rectiligne uniforme</b><br>par rapport à chacun de ces référentiels.
</div>

<p class="fragment fade-up">Le <b style="color:#FFF056">repos</b> en est un cas particulier,<br>qui dépend du référentiel.</p>

<p class="fragment fade-up"><u>Rq</u> : on parle aussi de référentiels inertiels.</p>

---

<u>Rq</u> :

Sur des <span class="imp">durées suffisamment courtes</span> pour pouvoir négliger les effets de la rotation de la Terre, le <b style="color:#56C1FF">référentiel terrestre</b> peut être<br>considéré comme <b style="color:#56C1FF">galiléen</b>.


---

{{< anim-cours page="newton" anim="lab-gal" q="Un palet glisse sans frottement sur un manège qui tourne. Quelle trajectoire voit-on <b>depuis le sol</b>&nbsp;? Et <b>depuis le manège</b>&nbsp;?" >}}

---

La détermination d'un bon référentiel galiléen est expérimentale&nbsp;; seule la cohérence entre la théorie (première loi de Newton) et la mesure (mouvement rectiligne uniforme) valide le choix a posteriori.

---


Dans un <b style="color:#56C1FF">référentiel galiléen</b> :

<div class="fragment fade-up" style="position:relative;margin:auto;width:fit-content;border:solid 5px #FF968D;padding:0px 50px 0px 50px;border-radius:10px">
$${\color{#FF968D}\sum \vec{F}_\mathrm{ext} = \vec{0}} \Leftrightarrow \color{#FFF056}{\vec{v}=\overrightarrow{\text{cte}}\text{ (MRU)}}$$
</div>

<p class="fragment fade-up">où $\vec{F}_\mathrm{ext}$ est une force extérieure<br>agissant sur le système.</p>

---

<!-- Animation : palet sur coussin d'air, ΣF = 0 donne un MRU (static/js/anim-newton.js) -->
<link rel="stylesheet" href="/css/anim-plein-ecran.css">

<div class="anim-pe" data-anim="inertie"></div>

<script type="module" src="/js/anim-newton.js"></script>

---

En toute rigueur, la première loi ne donne pas<br>une équivalence mais seulement<br>l'implication directe&nbsp;:

<div class="fragment fade-up">
$$
\begin{aligned}
&\exists\,\mathcal{R}_g,\ \forall\,\mathrm{M}\ : \\
&\big(\textstyle\sum\vec{F}_\mathrm{ext}(\mathrm{M})=\vec{0}\big)\ \Longrightarrow\ \big(\vec{v}_{\mathrm{M}/\mathcal{R}_g}=\overrightarrow{\text{cte}}\big)
\end{aligned}
$$
</div>

<p class="fragment fade-up">La réciproque est apportée par la 2<sup>e</sup> loi de Newton.</p>

{{%note%}}
La première loi définit les référentiels galiléens et postule qu'il en existe au moins un.
{{%/note%}}

---

💡Conseil pour le bac💡

<p class="fragment fade-up">Faites comme si c'était bien une équivalence.</p>

<p class="fragment fade-up">La 1<sup>re</sup> loi devient alors identique<br>au <span class="imp">principe d'inertie</span> appris en seconde.</p>


{{%/section%}}

---

{{%section%}}

## Deuxième loi de Newton

---

La deuxième loi de Newton lie la <b style="color:#FFF056">cinématique</b><br>à la <span class="imp">dynamique</span>, le <b style="color:#FFF056">mouvement</b> aux <span class="imp">forces</span>.

---

<div style="position:relative;margin:auto;width:fit-content;border:solid 5px #FF968D;padding:20px 50px 20px 50px;border-radius:10px">
Dans un <b style="color:#56C1FF">référentiel galiléen</b>, le produit de la masse par l'<b style="color:#FFF056">accélération</b> d'un point matériel<br>est égal à la <span class="imp">résultante des forces<br>extérieures</span> qu'il subit.
</div>

---

Dans un <b style="color:#56C1FF">référentiel galiléen</b> :


<div class="fragment fade-up" style="position:relative;margin:auto;width:fit-content;border:solid 5px #FF968D;padding:0px 50px 0px 50px;border-radius:10px">
$${\color{#FF968D}\sum \vec{F}_\mathrm{ext}} =  m\,\color{#FFF056}{\vec{a}}$$
</div>

<br>

<ul>
<li class="fragment fade-up">$F_\mathrm{ext}$ en <span class="fragment fade-up imp">$\pu{N}$</span></li>
<li class="fragment fade-up">$m$ en <span class="fragment fade-up imp">$\pu{kg}$</span></li>
<li class="fragment fade-up">$a$ en <span class="fragment fade-up imp">$\pu{m*s-2}$</span></li>
</ul>


---

{{< anim-cours page="newton" anim="lab-force" q="Un palet file vers la droite. On exerce sur lui une force <b>constante, vers le haut</b>. Dessinez sa trajectoire." >}}

---

<!-- Animation : ΣF = m a, graphe v(t) (static/js/anim-newton.js) -->
<link rel="stylesheet" href="/css/anim-plein-ecran.css">

<div class="anim-pe" data-anim="pfd"></div>

<script type="module" src="/js/anim-newton.js"></script>

---


{{< youtube-slide id="sPZ2bjW53c8" ratio="16x9" start="32" >}}


---

Qu'obtient-on dans le cas d'un <b style="color:#FFF056">MRU</b> ?

<p class="fragment fade-up" style="font-size:1.2em;">${\color{#FF968D} \sum \vec{F}_\mathrm{ext}} = \color{#FFF056}\vec{0}$</p>

---

On pourrait croire alors que la 2<sup>e</sup> loi rend la 1<sup>re</sup> inutile...

<p class="fragment fade-up">Mais la 1<sup>re</sup> loi définit le cadre<br>dans lequel la 2<sup>e</sup> loi est valide&nbsp;:<br>les <b style="color:#56C1FF">référentiels galiléens</b>.</p>

<p class="fragment fade-up">Et elle ne donne que l'implication ${\color{#FF968D} \sum \vec{F}_\mathrm{ext} = \vec{0}} \Rightarrow \color{#FFF056}\mathrm{MRU}$.</p>


<p class="fragment fade-up">La 2<sup>e</sup> loi apporte la réciproque ${\color{#FFF056}\mathrm{MRU}} \Rightarrow {\color{#FF968D} \sum \vec{F}_\mathrm{ext} = \vec{0}}$.</p>

---

💡Conseil pour le bac💡

<p class="fragment fade-up">Si on vous demande de déterminer<br>la <span class="imp">résultante des forces</span> sur un système en <b style="color:#FFF056">MRU</b>,</p>

<p class="fragment fade-up">il vaut mieux invoquer la première loi de Newton<br>que la deuxième (bien que logiquement,<br>il faudrait faire l'inverse...).</p>

---

<u>Rq</u> :

On appelle aussi la 2<sup>e</sup> loi de Newton<br>le <span class="imp">principe fondamental de la dynamique (PFD)</span>.


---

{{< anim-cours page="newton" anim="lab-visco" sans="tau" q="On lâche une bille dans du glycérol. Trois forces agissent&nbsp;: son poids, la poussée d'Archimède (vers le haut) et le frottement du liquide. Sa vitesse augmente-t-elle <b>sans fin</b>&nbsp;?" >}}

{{%/section%}}

---

{{%section%}}

## Troisième loi de Newton<br>ou principe des actions réciproques

---

{{< youtube-slide id="36keC5eDUWk" ratio="16x9" start="80" >}}

---

Si un système A agit sur un système B,<br>alors le système B agit sur le système A<br>avec une action <span class="imp">parfaitement opposée</span><br>à celle de A sur B.


<div class="fragment fade-up" style="position:relative;margin:auto;width:fit-content;border:solid 5px #FF968D;padding:0px 50px 0px 50px;border-radius:10px">
$$\vec{F}_{B/A} = -\vec{F}_{A/B}$$
</div>

{{%note%}}
Pour déduire la 3ᵉ loi à partir de la 2ᵉ, il faut ajouter au moins une hypothèse globale : la conservation de la quantité de mouvement pour un système isolé entier, ou l’homogénéité de l’espace (théorème de Noether).
Les trois lois forment ainsi un triptyque minimal : cadre, outil, symétrie. Supprimer l’une ou prétendre la déduire des deux autres ferait perdre soit la définition du référentiel, soit la conservation de la quantité de mouvement, deux piliers de la mécanique classique.
{{%/note%}}


---

{{< anim-cours page="newton" anim="lab-react" q="Un patineur en pousse un autre, deux fois plus lourd. Lequel exerce la plus grande <b>force</b>&nbsp;? Lequel part le plus <b>vite</b>&nbsp;?" >}}

---

{{< youtube-slide id="OnoNITE-CLc" ratio="16x9" start="80" >}}

{{%/section%}}

---

[Retour site](https://coursphychi.github.io/tspe/newton/)