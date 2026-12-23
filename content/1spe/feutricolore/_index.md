+++
title = "Feu tricolore"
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
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo. Noms : préfixe en vert, radical en bleu, suffixe en rouge.
  Dessins : static/orga/ · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/orga/carmin.svg" alt="Trois formes du carmin d’indigo : jaune, rouge, verte">
<h1>Feu tricolore</h1>
<p class="sub">Retour sur l'expérience du début d'année</p>
</div>

{{%/section%}}

---

{{%section%}}

<i data-part="bleu" hidden></i>

{{< youtube-slide id="sHvXoj1YvQU" ratio="16x9" >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On laisse la bouteille au repos&nbsp;: elle redevient jaune. On la secoue&nbsp;: rouge, puis verte. Qu'apporte <span class="nb">le secouage&nbsp;?</span>`
    a1=`de la chaleur`
    a2=`du dioxygène dans la solution`
    a3=`de l'énergie aux molécules de colorant`
    a4=`rien, c'est le temps qui compte`
    bonne="2"
    expl=`L'air de la bouteille se dissout dans la solution.` >}}

{{%note%}}
Pour trancher : une bouteille remplie à ras bord, sans air, reste jaune quand on la secoue.
{{%/note%}}

---

{{< slide background="/feutricolore.png" background-size="contain" >}}

{{%note%}}
Trois formes du carmin d'indigo. À gauche la plus réduite, à droite la plus oxydée (légendes en espagnol : reducido, oxidado).
{{%/note%}}

---

<p class="ask">Quels groupes caractéristiques et quelles familles<br>pouvez-vous identifier&nbsp;?</p>
<ul>
<li class="fragment fade-up">$\ce{-OH}$&nbsp;: groupe <span class="corr">hydroxyle</span>.</li>
<li class="fragment fade-up">$\ce{C=O}$ entre deux carbones&nbsp;: groupe <span class="corr">carbonyle</span>, famille des cétones.</li>
</ul>

{{%note%}}
Les OH sont ici portés par des carbones engagés dans une double liaison : ce ne sont pas, à strictement parler, des alcools. Le raisonnement sur l'oxydation reste le même. Autres groupes : N–H (amine) et SO3H.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/orga/carmin.svg" alt="Jaune : deux OH ; rouge : un OH et un C=O ; vert : deux C=O"></div>

---

<p class="ask">Justifier que le passage d'un alcool à une cétone est une oxydation.</p>
<p class="fragment fade-up">$\ce{R-CH(OH)-R' <=> R-CO-R' + 2H+ + 2e-}$</p>
<p class="fragment fade-up">L'alcool <span class="corr">cède des électrons</span>&nbsp;: il est oxydé.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Au moment du secouage, quel est <span class="nb">l'oxydant&nbsp;?</span>`
    a1=`le glucose`
    a2=`l'eau`
    a3=`le dioxygène`
    a4=`l'ion hydroxyde`
    bonne="3"
    expl=`Il capte les électrons cédés par le colorant.` >}}

---

<p class="ask">Quel est son réducteur conjugué&nbsp;?</p>
<p class="fragment fade-up">L'eau&nbsp;: couple $\ce{O2(g)}$ / $\ce{H2O(l)}$</p>
<p class="fragment fade-up">$\ce{O2 + 4H+ + 4e- <=> 2H2O}$</p>

---

<p class="ask">Et au repos, pourquoi le jaune revient-il&nbsp;?</p>
<p class="fragment fade-up">Le <b>glucose</b> réduit à son tour le colorant.</p>
<p class="fragment fade-up">Son groupe aldéhyde devient un groupe carboxyle&nbsp;:<br>il est <span class="corr">oxydé</span>.</p>
<p class="petit fragment fade-up">Quand tout le glucose est consommé, la bouteille reste verte.</p>

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/orga/">Retour au site</a>
