+++
title = "Frottements fluides"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Travail dirigé « Frottements fluides » (chapitre Énergie mécanique), questions et corrigé
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo.
  Dessins : static/tdfrottement/ · Animation synchronisée avec la vidéo : static/js/premiere/tdfrottement.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "tdfrottement" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/tdfrottement/titre.svg" alt="Une goutte colorée descend dans une éprouvette d’huile">
<h1>Frottements fluides</h1>
<p class="sub">Une goutte d'eau colorée tombe dans l'huile</p>
</div>

{{%/section%}}

---

{{%section%}}

{{< qcm-ciel tag="À votre avis"
    q=`On lâche une goutte d'eau colorée dans l'huile. <span class="nb">Une fois lancée, elle…</span>`
    a1=`accélère jusqu'au fond`
    a2=`garde la même vitesse`
    a3=`ralentit jusqu'à s'arrêter`
    a4=`remonte à la surface`
    bonne="2"
    expl=`La vidéo permet de le vérifier.` >}}

---

<video class="ch-photo" data-src="/tdfrottement/goutte.mp4" controls muted playsinline style="height:620px" aria-label="Une goutte noire descend lentement dans une éprouvette d’huile, devant des traits rouges"></video>

{{%note%}}
Vidéo en temps réel, 37 secondes. Les traits rouges sont espacés de 3 cm.
{{%/note%}}

---

<h3>Données</h3>
<div class="cote">
<div>
<ul>
<li>rayon de la goutte&nbsp;:<br>$r = \pu{2,0 mm}$</li>
<li>eau colorée&nbsp;:<br>$\rho_\text{goutte} = \pu{1,0E3 kg*m-3}$</li>
<li>huile&nbsp;:<br>$\rho_\text{huile} = \pu{9,0E2 kg*m-3}$</li>
<li>pesanteur&nbsp;:<br>$g = \pu{9,8 N*kg-1}$</li>
</ul>
</div>
<img src="/tdfrottement/donnees.svg" alt="Éprouvette à traits rouges espacés de 3 cm et goutte de rayon 2,0 mm" style="width:360px">
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/tdfrottement/p-forces.svg" alt="Une goutte et ses forces">
<span class="num">A</span>
<h2>Mouvement et forces</h2>
</div>

---

<h3>Question 1</h3>
<p class="ask">Décrire le mouvement de la goutte.</p>

---

<div class="sw" data-w="goutte" data-m="x"></div>

{{%note%}}
Lancer la vidéo : un point est relevé toutes les 2 secondes. Mesures faites image par image sur la vidéo.
{{%/note%}}

---

<img class="ch-photo" data-src="/tdfrottement/chrono.jpg" alt="La même éprouvette toutes les 2 secondes : les gouttes s’alignent sur une droite" style="height:480px">
<p class="fragment fade-up">Trajectoire droite, distances égales&nbsp;: mouvement <span class="corr">rectiligne uniforme</span>.</p>

{{%note%}}
La même vidéo, une image toutes les 2 s, recalée sur les traits rouges.
{{%/note%}}

---

<h3>Question 1</h3>
<p>La goutte parcourt 3 intervalles, soit $\pu{9,0 cm}$, en $\pu{10,6 s}$.</p>
<p class="formule moy fragment fade-up">$v = \dfrac{\pu{9,0E-2 m}}{\pu{10,6 s}} = \pu{8,5E-3 m*s-1}$</p>
<p class="fragment fade-up">Moins d'un centimètre par seconde.</p>

---

<h3>La poussée d'Archimède</h3>
<p>Le fluide pousse la goutte <span class="imp">vers le haut</span>.<br>La valeur de cette force est le poids du fluide déplacé&nbsp;:</p>
<p class="formule fragment fade-up">$\pi_A = \rho_\text{fluide} \times V_\text{objet} \times g$</p>

---

<h3>Question 2</h3>
<p class="ask">Faire le bilan des forces qui s'appliquent<br>sur la goutte pendant sa chute.</p>

---

<h3>Question 2</h3>
<div class="cote">
<div>
<ul>
<li class="fragment fade-up"><span class="imp">poids</span> $\vec{P}$&nbsp;:<br>vertical, vers le bas</li>
<li class="fragment fade-up"><span class="imp">poussée d'Archimède</span> $\overrightarrow{\pi_A}$&nbsp;:<br>verticale, vers le haut</li>
<li class="fragment fade-up"><span class="imp">frottement fluide</span> $\vec{f}$&nbsp;:<br>opposé au mouvement, donc vers le haut</li>
</ul>
</div>
<img class="fragment fade-up" src="/tdfrottement/forces.svg" alt="Poids vers le bas, poussée d’Archimède et frottement vers le haut" style="width:400px">
</div>

---

<h3>Question 3</h3>
<p class="ask">Calculer la valeur du poids<br>et de la poussée d'Archimède.<br>Les représenter sur un schéma.</p>

---

<h3>Question 3</h3>
<div class="calcul" style="font-size:.84em">
<p class="fragment fade-up">$V = \dfrac{4}{3}\,\pi\,r^3 = \dfrac{4}{3}\,\pi \times (\pu{2,0E-3})^3 = \pu{3,4E-8 m3}$</p>
<p class="fragment fade-up">$P = \rho_\text{goutte} \times V \times g = \pu{1,0E3} \times \pu{3,4E-8} \times 9{,}8$</p>
<p class="fragment fade-up">$P = \pu{3,3E-4 N}$</p>
<p class="fragment fade-up">$\pi_A = \rho_\text{huile} \times V \times g = \pu{9,0E2} \times \pu{3,4E-8} \times 9{,}8$</p>
<p class="fragment fade-up">$\pi_A = \pu{3,0E-4 N}$</p>
</div>

---

<h3>Question 3</h3>
<div><img class="dessin" style="width:600px" src="/tdfrottement/echelle.svg" alt="Poids et poussée d’Archimède à l’échelle"></div>

{{%note%}}
La poussée compense déjà neuf dixièmes du poids.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`La goutte descend à vitesse constante. <span class="nb">Comparée au poids, la somme des forces vers le haut est…</span>`
    a1=`plus petite`
    a2=`égale`
    a3=`plus grande`
    a4=`nulle`
    bonne="2"
    expl=`Si le poids l'emportait, la goutte accélérerait.` >}}

---

<h3>Question 4</h3>
<p class="ask">Déterminer la force de frottement fluide $\vec{f}$<br>de l'huile sur la goutte.</p>

---

<h3>Question 4</h3>
<p>Mouvement rectiligne uniforme&nbsp;:<br>les forces se compensent.</p>
<p class="fragment fade-up">$\vec{P} + \overrightarrow{\pi_A} + \vec{f} = \vec{0}$ &nbsp;donc&nbsp; $P = \pi_A + f$</p>
<div class="calcul" style="font-size:.92em">
<p class="fragment fade-up">$f = P - \pi_A = (\rho_\text{goutte} - \rho_\text{huile}) \times V \times g$</p>
<p class="fragment fade-up">$f = \pu{1,0E2} \times \pu{3,4E-8} \times 9{,}8$</p>
</div>
<p class="formule moy fragment fade-up">$f = \pu{3,3E-5 N}$</p>

{{%note%}}
Soustraire les valeurs arrondies (3,3 − 3,0) ne laisserait qu'un chiffre significatif : on factorise avant de calculer.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/tdfrottement/p-ener.svg" alt="La réserve d’énergie se vide en chaleur">
<span class="num">B</span>
<h2>Étude énergétique</h2>
</div>

---

<h3>Un poids apparent</h3>
<p>On additionne le poids et la poussée d'Archimède.<br>C'est le poids d'une goutte <span class="imp">plus légère</span> qu'elle ne l'est.</p>
<div><img class="dessin" style="width:560px" src="/tdfrottement/apparent.svg" alt="Poids et poussée remplacés par un poids apparent"></div>
<p class="fragment fade-up">$\vec{P}\,' = \vec{P} + \overrightarrow{\pi_A} = m' \times \vec{g}$</p>
<p class="fragment fade-up">$m' = (\rho_\text{goutte} - \rho_\text{huile}) \times V$</p>

---

<h3>Question 5</h3>
<p class="ask">Les forces qui agissent sur la goutte<br>sont-elles conservatives ou non conservatives&nbsp;?</p>

---

<h3>Question 5</h3>
<ul>
<li class="fragment fade-up">$\vec{P}\,'$ est constante, comme un poids&nbsp;: son travail ne dépend que de A et de B. Elle est <span class="corr">conservative</span>.</li>
<li class="fragment fade-up">$\vec{f}$ s'oppose au mouvement&nbsp;: son travail dépend du chemin suivi. Elle est <span class="corr">non conservative</span>.</li>
</ul>
<p class="fragment fade-up">On associe à $\vec{P}\,'$ une énergie potentielle&nbsp;: $E_{pp}' = m'\,g\,z$</p>

---

<div class="cote">
<div>
<h3>Question 6</h3>
<p class="ask">Calculer la variation d'énergie mécanique<br>entre A et B et tracer son évolution.</p>
</div>
<img class="ch-photo" data-src="/tdfrottement/ab.jpg" alt="Éprouvette avec les points A et B, séparés de trois intervalles" style="height:620px">
</div>

---

<h3>Question 6</h3>
<div class="calcul" style="font-size:.92em">
<p class="fragment fade-up">A et B sont séparés de 3 intervalles&nbsp;: $z_A - z_B = \pu{9,0E-2 m}$</p>
<p class="fragment fade-up">La vitesse est constante&nbsp;: $\Delta E_c = 0$</p>
<p class="fragment fade-up">$\Delta E_m = \Delta E_{pp}' = m'\,g\,(z_B - z_A)$</p>
<p class="fragment fade-up">$m' = \pu{1,0E2} \times \pu{3,4E-8} = \pu{3,4E-6 kg}$</p>
</div>
<p class="formule moy fragment fade-up">$\Delta E_m = \pu{-3,0E-6 J}$</p>

{{%note%}}
Calcul sans arrondi intermédiaire : m′ = 3,35 × 10⁻⁶ kg ; ΔEm = −2,96 × 10⁻⁶ J.
{{%/note%}}

---

<div class="sw" data-w="goutte" data-m="e"></div>

{{%note%}}
La vidéo part de A et s'arrête en B. Énergie cinétique : ½ × 3,4 × 10⁻⁵ × (8,5 × 10⁻³)² = 1,2 × 10⁻⁹ J, environ 2 500 fois moins que l'énergie potentielle en A.
{{%/note%}}

---

<h3>Question 7</h3>
<p class="ask">Que vaut le travail des forces de frottement&nbsp;?</p>
<p class="fragment fade-up">$\Delta E_m = \sum W_{AB}\!\left(\vec{F}_{nc}\right) = W_{AB}\!\left(\vec{f}\right)$</p>
<p class="formule moy fragment fade-up">$W_{AB}\!\left(\vec{f}\right) = \pu{-3,0E-6 J}$</p>
<p class="fragment fade-up">Travail <span class="corr">résistant</span>&nbsp;: l'énergie chauffe l'huile et la goutte.</p>

---

<h3>Question 8</h3>
<p class="ask">Retrouver la valeur de la force de frottement.</p>
<p class="fragment fade-up">$W_{AB}\!\left(\vec{f}\right) = -f \times AB$</p>
<p class="formule moy fragment fade-up">$f = \dfrac{\pu{3,0E-6}}{\pu{9,0E-2}} = \pu{3,3E-5 N}$</p>
<p class="fragment fade-up">Les forces et l'énergie donnent <span class="corr">la même valeur</span>.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

{{< qcm-ciel
    q=`La goutte descend à vitesse constante. <span class="nb">Son énergie mécanique…</span>`
    a1=`augmente`
    a2=`est constante`
    a3=`diminue`
    a4=`est nulle`
    bonne="3"
    expl=`$E_c$ ne change pas, l'énergie potentielle diminue.` >}}

---

{{< qcm-ciel
    q=`Entre A et B, la distance est doublée. <span class="nb">Le travail du frottement est…</span>`
    a1=`divisé par 2`
    a2=`inchangé`
    a3=`multiplié par 2`
    a4=`multiplié par 4`
    bonne="3"
    expl=`$W = -f \times AB$, avec la même force $f$.` >}}

---

{{< qcm-ciel
    q=`Sans frottement, la goutte lâchée dans l'huile… <span class="nb"></span>`
    a1=`resterait immobile`
    a2=`descendrait à vitesse constante`
    a3=`accélérerait sans cesse`
    a4=`remonterait`
    bonne="3"
    expl=`Seul le poids apparent agirait, toujours vers le bas.` >}}

---

{{< qcm-ciel
    q=`Une goutte d'huile est placée au fond de l'eau. <span class="nb">Son poids apparent est dirigé…</span>`
    a1=`vers le bas`
    a2=`vers le haut`
    a3=`il est nul`
    a4=`dans le sens du frottement`
    bonne="2"
    expl=`L'huile est moins dense que l'eau&nbsp;: la goutte remonte.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/egiemeca/">Retour au site</a>
