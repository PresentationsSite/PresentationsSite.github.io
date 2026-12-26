+++
title = "Oxydo-réduction"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier.
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo. Oxydants en rouge, réducteurs en bleu, électrons en jaune.
  Dessins : static/oxydo/ · Animations : static/js/premiere/oxydo.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "oxydo" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/oxydo/titre.svg" alt="Un atome de cuivre souriant tend un électron à un ion argent">
<h1>Oxydo-réduction</h1>
<p class="sub">Une histoire d'électrons</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="turquoise" hidden></i>
<img src="/oxydo/p-arbre.svg" alt="Un fil de cuivre couvert de cristaux d’argent dans une solution bleue">
<span class="num">1</span>
<h2>L'arbre de Diane</h2>
</div>

---

<div class="cote">
<div>
<p>On place un fil de cuivre $\ce{Cu(s)}$ dans une solution de nitrate d'argent $\left(\ce{Ag+(aq) + NO3-(aq)}\right)$.</p>
</div>
<img src="/oxydo/arbre-avant.svg" alt="Un fil de cuivre enroulé dans une solution incolore" style="width:330px">
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Que va-t-il se passer&nbsp;?`
    a1=`rien du tout`
    a2=`le cuivre fond comme du sucre`
    a3=`un solide pousse sur le cuivre`
    a4=`le fil devient plus brillant`
    img="/oxydo/arbre-avant.svg" alt="Un fil de cuivre dans une solution incolore"
    bonne="3"
    expl=`Regardons&nbsp;!` >}}

{{%note%}}
Laisser les élèves justifier leur choix, puis lancer la vidéo.
{{%/note%}}

---

{{< youtube-slide id="1NKI0gxbQZA" ratio="16x9" start="119" >}}

---

<p class="ask">Quelles preuves a-t-on d'une transformation chimique&nbsp;?</p>
<ul>
<li class="fragment fade-up">La solution change de couleur.</li>
<li class="fragment fade-up">Un solide apparaît.</li>
</ul>
<div class="fragment fade-up"><img class="dessin" style="width:640px" src="/oxydo/arbre.svg" alt="Au début, un fil de cuivre dans une solution incolore ; plus tard, des cristaux gris et une solution bleue"></div>

---

<p class="ask">D'où peut venir la couleur bleue de la solution&nbsp;?</p>
<p class="corr fragment fade-up">des ions cuivre&nbsp;II $\ce{Cu^2+(aq)}$</p>
<div style="height:.6em"></div>
<p class="ask">Quel est le solide qui apparaît sur le cuivre&nbsp;?</p>
<p class="corr fragment fade-up">de l'argent métallique $\ce{Ag(s)}$</p>

---

<ul>
<li>Des ions argent sont devenus des atomes d'argent&nbsp;: $\ce{Ag+} \longrightarrow \ce{Ag}$</li>
<li class="fragment fade-up">Des atomes de cuivre sont devenus des ions cuivre&nbsp;II&nbsp;: $\ce{Cu} \longrightarrow \ce{Cu^2+}$</li>
</ul>
<p class="ask fragment fade-up">Que se sont-ils échangé&nbsp;?</p>
<p class="corr fragment fade-up">Des électrons&nbsp;!</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Pour devenir un ion $\ce{Cu^2+}$, un atome de cuivre a…`
    a1=`gagné 2 protons`
    a2=`gagné 2 électrons`
    a3=`perdu 2 électrons`
    a4=`perdu 2 protons`
    bonne="3"
    expl=`Un électron porte une charge négative. En perdre deux donne une charge $+2$. Le noyau, lui, ne change pas.` >}}

{{%note%}}
Conception visée : le « + » signalerait un gain (« 2+ = deux de plus »). Rappeler que le nombre de protons définit l'élément.
{{%/note%}}

---

<p>Le cuivre a <span class="imp">cédé</span> deux électrons.</p>
<p class="fragment fade-up">On dit qu'il a été <span class="imp">oxydé</span>.</p>
<div class="fragment fade-up"><p class="petit">Demi-équation d'<b class="imp">oxydation</b> du cuivre&nbsp;:</p>
<p class="grand">$\textcolor{#8fcdff}{\ce{Cu(s)}} = \textcolor{#ff9b8a}{\ce{Cu^2+(aq)}} + \textcolor{#ffe27a}{\ce{2 e-}}$</p></div>

---

<p>L'ion argent, lui, a <span class="imp">capté</span> un électron.</p>
<p class="fragment fade-up">On dit qu'il a été <span class="imp">réduit</span>.</p>
<div class="fragment fade-up"><p class="petit">Demi-équation de <b class="imp">réduction</b> de l'ion argent&nbsp;:</p>
<p class="grand">$\textcolor{#ff9b8a}{\ce{Ag+(aq)}} + \textcolor{#ffe27a}{\ce{e-}} = \textcolor{#8fcdff}{\ce{Ag(s)}}$</p></div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Combien d'ions $\ce{Ag+}$ faut-il pour capter les électrons d'un atome de cuivre&nbsp;?`
    a1=`un`
    a2=`deux`
    a3=`trois`
    a4=`autant qu'on veut`
    bonne="2"
    expl=`Le cuivre cède 2&nbsp;électrons, et chaque ion argent n'en capte qu'un.` >}}

{{%note%}}
Conception visée : « un pour un ». Les électrons n'existent pas libres en solution aqueuse : tous ceux qui sont cédés sont captés.
{{%/note%}}

---

<div class="sw" data-w="arbre"></div>

---

<p>On combine les deux demi-équations pour que <span class="imp">tous les électrons cédés soient captés</span>.</p>
<table class="somme ">
<tr class="fragment fade-up"><td>$\textcolor{#8fcdff}{\ce{Cu(s)}} = \textcolor{#ff9b8a}{\ce{Cu^2+(aq)}} + \textcolor{#ffe27a}{\ce{2 e-}}$</td><td></td></tr>
<tr class="fragment fade-up"><td>$\textcolor{#ff9b8a}{\ce{Ag+(aq)}} + \textcolor{#ffe27a}{\ce{e-}} = \textcolor{#8fcdff}{\ce{Ag(s)}}$</td><td>× 2</td></tr>
<tr class="tot fragment fade-up"><td colspan="2">$\ce{Cu(s) + 2 Ag+(aq) -> Cu^2+(aq) + 2 Ag(s)}$</td></tr>
</table>
<p class="petit fragment fade-up">Les électrons n'apparaissent plus dans l'équation de la réaction.</p>

{{%note%}}
Vérifier la conservation de la charge : +2 de chaque côté.
{{%/note%}}

---

<p class="ask">Et les ions nitrate&nbsp;?</p>
<p class="corr fragment fade-up">Ils ne participent pas&nbsp;: ce sont des ions spectateurs.</p>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/oxydo/p-couple.svg" alt="Ox / Red">
<span class="num">2</span>
<h2>Oxydants et réducteurs</h2>
</div>

---

<p>La réaction met en jeu deux <span class="imp">couples oxydant-réducteur</span>.</p>
<div class="cote inv" style="justify-content:center;grid-template-columns:auto auto">
<img src="/oxydo/gamma-diane.svg" alt="Couples Ag⁺ / Ag et Cu²⁺ / Cu ; une flèche part de Ag⁺, passe par Cu et Cu²⁺, et arrive à Ag" style="width:430px">
<ul class="petit">
<li class="fragment fade-up"><b class="t-ox">Ag⁺</b> rencontre <b class="t-red">Cu</b>,</li>
<li class="fragment fade-up">il se forme <b class="t-ox">Cu²⁺</b> et <b class="t-red">Ag</b>.</li>
</ul>
</div>

---

<div class="cases roles">
<div class="fragment fade-up"><b class="t-ox">Ag⁺</b> est l'<b>oxydant</b><small>il oxyde le cuivre&nbsp;: il lui prend des électrons</small></div>
<div class="fragment fade-up"><b class="t-red">Ag</b> est son <b>réducteur conjugué</b><small>ce que devient $\ce{Ag+}$ une fois réduit</small></div>
<div class="fragment fade-up"><b class="t-ox">Cu²⁺</b> est son <b>oxydant conjugué</b><small>ce que devient $\ce{Cu}$ une fois oxydé</small></div>
<div class="fragment fade-up"><b class="t-red">Cu</b> est le <b>réducteur</b><small>il réduit l'ion argent&nbsp;: il lui cède des électrons</small></div>
</div>

---

<p>Un <b class="t-ox">oxydant</b> peut <span class="imp">capter</span> des électrons,<br>un <b class="t-red">réducteur</b> peut en <span class="imp">céder</span>.</p>
<img class="dessin" style="width:660px" src="/oxydo/couple.svg" alt="L’oxydant gagne n électrons et devient le réducteur : réduction. Le réducteur perd n électrons et devient l’oxydant : oxydation">

---

{{< qcm-ciel tag="À votre avis"
    q=`Au cours de la réaction, l'oxydant est…`
    a1=`oxydé`
    a2=`réduit`
    a3=`inchangé`
    a4=`les deux à la fois`
    bonne="2"
    expl=`L'oxydant <b>oxyde</b> l'autre réactif, et lui-même <b>est réduit</b>&nbsp;: il gagne des électrons.` >}}

{{%note%}}
Conception visée : l'oxydant serait celui qui est oxydé. Analogie : celui qui prête de l'argent en a moins à la fin.
{{%/note%}}

---

<div class="carte"><p>Une <span class="imp">réaction d'oxydo-réduction</span> modélise une transformation mettant en jeu un <span class="imp">transfert d'électrons</span> entre l'oxydant d'un couple et le réducteur d'un autre couple.</p></div>
<div class="fragment fade-up"><img class="dessin" style="width:400px" src="/oxydo/gamma.svg" alt="Couples Ox₁ / Red₁ et Ox₂ / Red₂ : l’oxydant 1 réagit avec le réducteur 2"></div>

---

<p class="ask">D'où viennent ces mots&nbsp;?</p>
<img class="dessin" style="width:640px" src="/oxydo/mots.svg" alt="160 g de rouille donnent 112 g de fer par réduction ; l’oxydation est la transformation inverse">
<p class="petit fragment fade-up">Les forgerons <b class="imp">réduisaient</b> la masse du minerai en lui prenant son <b class="imp">oxygène</b>.</p>

{{%note%}}
160 g d'oxyde de fer Fe₂O₃ (une mole) contiennent 112 g de fer. Dans l'oxyde, le fer est à l'état d'ions Fe³⁺ : réduire, c'est aussi rendre des électrons.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`On plonge une lame de cuivre dans une solution d'ions $\ce{Zn^2+}$. Que se passe-t-il&nbsp;?`
    a1=`du zinc se dépose`
    a2=`la solution bleuit`
    a3=`les deux`
    a4=`rien`
    img="/oxydo/q-cu-zn.svg" alt="Une lame de cuivre dans une solution d’ions Zn²⁺"
    bonne="4"
    expl=`Il y a bien un réducteur, $\ce{Cu}$, et un oxydant, $\ce{Zn^2+}$. Mais le cuivre ne cède pas ses électrons au zinc. Seule l'expérience permet de le savoir.` >}}

{{%note%}}
Conception visée : un oxydant et un réducteur mis en présence réagissent toujours.
{{%/note%}}

---

<div class="sw" data-w="tubes"></div>

{{%note%}}
Chaque case du tableau lance une expérience. On y retrouve les quatre essais du TP (fer et cuivre). Le tableau complet dessine un escalier : le zinc cède ses électrons le plus facilement, l'argent le moins facilement.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/oxydo/p-demi.svg" alt="Une balance en équilibre : l’oxydant et un électron d’un côté, le réducteur de l’autre">
<span class="num">3</span>
<h2>Écrire une demi-équation</h2>
</div>

---

<p>L'oxydant et les électrons sont toujours<br><span class="imp">du même côté</span>.</p>
<div class="cases">
<div class="fragment fade-up"><b>Réduction</b><br>$\textcolor{#ff9b8a}{\ce{Ox}} + n\,\textcolor{#ffe27a}{\ce{e-}} = \textcolor{#8fcdff}{\ce{Red}}$<small>l'oxydant gagne des électrons</small></div>
<div class="fragment fade-up"><b>Oxydation</b><br>$\textcolor{#8fcdff}{\ce{Red}} = \textcolor{#ff9b8a}{\ce{Ox}} + n\,\textcolor{#ffe27a}{\ce{e-}}$<small>le réducteur perd des électrons</small></div>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`$\ce{Cl2 = 2 Cl-}$&nbsp;: que manque-t-il&nbsp;?`
    a1=`rien, il y a deux Cl de chaque côté`
    a2=`un électron à gauche`
    a3=`deux électrons à gauche`
    a4=`deux électrons à droite`
    bonne="3"
    expl=`La charge vaut 0 à gauche et $-2$ à droite. Avec deux électrons à gauche, elle vaut $-2$ des deux côtés.` >}}

{{%note%}}
Conception visée : une équation est ajustée dès que les éléments sont conservés. La charge doit l'être aussi.
{{%/note%}}

---

<h3>1. L'élément commun</h3>
<p>On équilibre l'élément présent dans $\ce{Ox}$ et dans $\ce{Red}$.</p>
<div class="cases">
<div>$\textcolor{#ff9b8a}{\ce{Cl2}}\,/\,\textcolor{#8fcdff}{\ce{Cl-}}$<small>réduction</small>
<p class="fragment fade-up">$\ce{Cl2} \;\cdots\; \textcolor{#ffe27a}{\ce{2}}\,\ce{Cl-}$</p></div>
<div>$\textcolor{#ff9b8a}{\ce{NO3-}}\,/\,\textcolor{#8fcdff}{\ce{NO}}$<small>oxydation</small>
<p class="fragment fade-up">$\ce{NO} \;\cdots\; \ce{NO3-}$</p></div>
</div>

---

<h3>2. L'oxygène, avec de l'eau</h3>
<p>S'il manque des $\ce{O}$ d'un côté, on y ajoute des molécules $\ce{H2O}$.</p>
<p class="fragment fade-up">À droite, 3&nbsp;$\ce{O}$. À gauche, un seul.</p>
<p class="grand fragment fade-up">$\ce{NO} + \textcolor{#ffe27a}{\ce{2 H2O}} \;\cdots\; \ce{NO3-}$</p>

---

<h3>3. L'hydrogène, avec des ions H⁺</h3>
<p>S'il manque des $\ce{H}$ d'un côté, on y ajoute des ions $\ce{H+}$&nbsp;: la solution est supposée <b>acide</b>.</p>
<p class="fragment fade-up">L'eau a apporté 4&nbsp;$\ce{H}$ à gauche.</p>
<p class="grand fragment fade-up">$\ce{NO + 2 H2O} \;\cdots\; \ce{NO3-} + \textcolor{#ffe27a}{\ce{4 H+}}$</p>

---

<h3>4. La charge, avec des électrons</h3>
<p>À gauche, 0. À droite, $-1 + 4 = +3$.</p>
<div class="fragment fade-up"><img class="dessin" style="width:560px" src="/oxydo/charges-no.svg" alt="Sur un axe des charges, trois électrons font passer de +3 à 0"></div>
<p class="grand fragment fade-up">$\ce{NO + 2 H2O = NO3- + 4 H+} + \textcolor{#ffe27a}{\ce{3 e-}}$</p>
<p class="petit fragment fade-up">Et pour le dichlore&nbsp;: $\ce{Cl2} + \textcolor{#ffe27a}{\ce{2 e-}} = \ce{2 Cl-}$</p>

---

<p>Toujours dans le même ordre&nbsp;:</p>
<div class="calcul">
<p class="fragment fade-up"><b class="imp">1.</b> l'élément commun&nbsp;;</p>
<p class="fragment fade-up"><b class="imp">2.</b> les $\ce{O}$, avec $\ce{H2O}$&nbsp;;</p>
<p class="fragment fade-up"><b class="imp">3.</b> les $\ce{H}$, avec $\ce{H+}$&nbsp;;</p>
<p class="fragment fade-up"><b class="imp">4.</b> la charge, avec $\ce{e-}$.</p>
</div>
<p class="petit fragment fade-up">Chaque étape corrige ce que la précédente a déséquilibré.</p>

---

<div class="sw" data-w="demi"></div>

{{%note%}}
Laisser les élèves annoncer l'étape suivante. Le tableau vérifie la conservation des éléments et de la charge.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="jaune" hidden></i>
<img src="/oxydo/p-equation.svg" alt="Six électrons cédés par groupes de trois, captés par groupes de deux">
<span class="num">4</span>
<h2>Écrire l'équation de la réaction</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Un atome $\ce{Al}$ cède 3&nbsp;électrons. Une molécule $\ce{I2}$ en capte 2. Dans quelles proportions réagissent-ils&nbsp;?`
    a1=`1&nbsp;$\ce{Al}$ pour 1&nbsp;$\ce{I2}$`
    a2=`3&nbsp;$\ce{Al}$ pour 2&nbsp;$\ce{I2}$`
    a3=`2&nbsp;$\ce{Al}$ pour 3&nbsp;$\ce{I2}$`
    a4=`6&nbsp;$\ce{Al}$ pour 6&nbsp;$\ce{I2}$`
    bonne="3"
    expl=`$2 \times 3 = 3 \times 2 = 6$ électrons échangés.` >}}

{{%note%}}
Conception visée : reprendre les nombres dans l'ordre (« 3 et 2 »). La diapo suivante montre pourquoi ils se croisent.
{{%/note%}}

---

<p>Il y a forcément <span class="imp">autant d'électrons cédés que captés</span>.</p>
<img class="dessin" style="width:880px" src="/oxydo/electrons-al.svg" alt="2 atomes d’aluminium cèdent deux fois 3 électrons ; 3 molécules de diiode captent trois fois 2 électrons">

---

<p>Dans le cas général&nbsp;:</p>
<table class="somme ">
<tr class="fragment fade-up"><td>$\textcolor{#ff9b8a}{\ce{Ox_1}} + m\,\textcolor{#ffe27a}{\ce{e-}} = \textcolor{#8fcdff}{\ce{Red_1}}$</td><td><i>× n</i></td></tr>
<tr class="fragment fade-up"><td>$\textcolor{#8fcdff}{\ce{Red_2}} = \textcolor{#ff9b8a}{\ce{Ox_2}} + n\,\textcolor{#ffe27a}{\ce{e-}}$</td><td><i>× m</i></td></tr>
<tr class="tot fragment fade-up"><td colspan="2">$n\,\ce{Ox_1} + m\,\ce{Red_2} \longrightarrow n\,\ce{Red_1} + m\,\ce{Ox_2}$</td></tr>
</table>

{{%note%}}
Si m et n ont un diviseur commun, on simplifie : 4 et 6 électrons → 12 suffisent, au lieu de 24.
{{%/note%}}

---

<h3>Exemple</h3>
<p>Le monoxyde d'azote $\ce{NO}$ est oxydé par le dichlore $\ce{Cl2}$.</p>
<p>Couples&nbsp;: $\textcolor{#ff9b8a}{\ce{NO3-}}\,/\,\textcolor{#8fcdff}{\ce{NO}}$ et $\textcolor{#ff9b8a}{\ce{Cl2}}\,/\,\textcolor{#8fcdff}{\ce{Cl-}}$</p>
<div class="calcul">
<p class="fragment fade-up"><b class="t-ox">Cl₂</b> est l'oxydant&nbsp;: il est réduit.<br>$\textcolor{#ff9b8a}{\ce{Cl2}} + \textcolor{#ffe27a}{\ce{2 e-}} = \ce{2 Cl-}$</p>
<p class="fragment fade-up"><b class="t-red">NO</b> est le réducteur&nbsp;: il est oxydé.<br>$\textcolor{#8fcdff}{\ce{NO}} + \ce{2 H2O} = \ce{NO3- + 4 H+} + \textcolor{#ffe27a}{\ce{3 e-}}$</p>
</div>

---

<img class="dessin" style="width:700px" src="/oxydo/electrons-no.svg" alt="2 molécules NO cèdent deux fois 3 électrons ; 3 molécules Cl₂ captent trois fois 2 électrons">
<table class="somme ">
<tr class="fragment fade-up"><td>$\ce{Cl2} + \textcolor{#ffe27a}{\ce{2 e-}} = \ce{2 Cl-}$</td><td>× 3</td></tr>
<tr class="fragment fade-up"><td>$\ce{NO + 2 H2O} = \ce{NO3- + 4 H+} + \textcolor{#ffe27a}{\ce{3 e-}}$</td><td>× 2</td></tr>
<tr class="tot fragment fade-up"><td colspan="2">$\ce{3 Cl2 + 2 NO + 4 H2O -> 6 Cl- + 2 NO3- + 8 H+}$</td></tr>
</table>

---

<p>Si $\ce{H+}$ ou $\ce{H2O}$ figurent <span class="imp">des deux côtés</span>, on simplifie.</p>
<div class="calcul">
<p>Par exemple, $\ce{16 H+}$ à gauche et $\ce{20 H+}$ à droite</p>
<p class="fragment fade-up">→ il reste $\ce{4 H+}$ à droite.</p>
</div>
<p class="petit fragment fade-up">Puis on vérifie&nbsp;: mêmes éléments et <b class="imp">même charge</b> des deux côtés.</p>

---

<div class="sw" data-w="combine"></div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/oxydo/p-exemples.svg" alt="Un poussin sort de son œuf">
<span class="num">5</span>
<h2>À vous&nbsp;!</h2>
<p>Écrire l'équation de chaque réaction</p>
</div>

---

<p class="emo">🐣</p>
<p>Les ions fer&nbsp;III attaquent le cuivre.</p>
<div class="cases">
<div>$\textcolor{#ff9b8a}{\ce{Fe^3+(aq)}}\,/\,\textcolor{#8fcdff}{\ce{Fe^2+(aq)}}$</div>
<div>$\textcolor{#ff9b8a}{\ce{Cu^2+(aq)}}\,/\,\textcolor{#8fcdff}{\ce{Cu(s)}}$</div>
</div>
<p class="petit">C'est ainsi que l'on grave les circuits imprimés.</p>

---

<h3>🐣 Corrigé</h3>
<table class="somme ">
<tr class="fragment fade-up"><td>$\ce{Fe^3+} + \textcolor{#ffe27a}{\ce{e-}} = \ce{Fe^2+}$</td><td>× 2</td></tr>
<tr class="fragment fade-up"><td>$\ce{Cu} = \ce{Cu^2+} + \textcolor{#ffe27a}{\ce{2 e-}}$</td><td></td></tr>
<tr class="tot fragment fade-up"><td colspan="2">$\ce{2 Fe^3+(aq) + Cu(s) -> 2 Fe^2+(aq) + Cu^2+(aq)}$</td></tr>
</table>

{{%note%}}
Charge : +6 de chaque côté.
{{%/note%}}

---

<p class="emo">🐥</p>
<p>L'aluminium réagit avec le diiode.</p>
<div class="cases">
<div>$\textcolor{#ff9b8a}{\ce{Al^3+(aq)}}\,/\,\textcolor{#8fcdff}{\ce{Al(s)}}$</div>
<div>$\textcolor{#ff9b8a}{\ce{I2(aq)}}\,/\,\textcolor{#8fcdff}{\ce{I-(aq)}}$</div>
</div>

---

<h3>🐥 Corrigé</h3>
<table class="somme ">
<tr class="fragment fade-up"><td>$\ce{I2} + \textcolor{#ffe27a}{\ce{2 e-}} = \ce{2 I-}$</td><td>× 3</td></tr>
<tr class="fragment fade-up"><td>$\ce{Al} = \ce{Al^3+} + \textcolor{#ffe27a}{\ce{3 e-}}$</td><td>× 2</td></tr>
<tr class="tot fragment fade-up"><td colspan="2">$\ce{3 I2(aq) + 2 Al(s) -> 6 I-(aq) + 2 Al^3+(aq)}$</td></tr>
</table>

---

<p class="emo">🐥</p>
<p>Le dioxygène réagit avec le zinc.</p>
<div class="cases">
<div>$\textcolor{#ff9b8a}{\ce{O2(aq)}}\,/\,\textcolor{#8fcdff}{\ce{H2O(l)}}$</div>
<div>$\textcolor{#ff9b8a}{\ce{Zn^2+(aq)}}\,/\,\textcolor{#8fcdff}{\ce{Zn(s)}}$</div>
</div>

---

<h3>🐥 Corrigé</h3>
<table class="somme ">
<tr class="fragment fade-up"><td>$\ce{O2 + 4 H+} + \textcolor{#ffe27a}{\ce{4 e-}} = \ce{2 H2O}$</td><td></td></tr>
<tr class="fragment fade-up"><td>$\ce{Zn} = \ce{Zn^2+} + \textcolor{#ffe27a}{\ce{2 e-}}$</td><td>× 2</td></tr>
<tr class="tot fragment fade-up"><td colspan="2">$\ce{O2(aq) + 4 H+(aq) + 2 Zn(s) -> 2 H2O(l) + 2 Zn^2+(aq)}$</td></tr>
</table>

---

<p class="emo">🐓</p>
<p>Le dioxyde de soufre décolore l'ion permanganate.</p>
<div class="cases">
<div>$\textcolor{#ff9b8a}{\ce{SO4^2-(aq)}}\,/\,\textcolor{#8fcdff}{\ce{SO2(aq)}}$</div>
<div>$\textcolor{#ff9b8a}{\ce{MnO4-(aq)}}\,/\,\textcolor{#8fcdff}{\ce{Mn^2+(aq)}}$</div>
</div>
<p class="petit">Pensez à simplifier à la fin.</p>

---

<h3>🐓 Corrigé</h3>
<table class="somme ">
<tr class="fragment fade-up"><td>$\ce{MnO4- + 8 H+} + \textcolor{#ffe27a}{\ce{5 e-}} = \ce{Mn^2+ + 4 H2O}$</td><td>× 2</td></tr>
<tr class="fragment fade-up"><td>$\ce{SO2 + 2 H2O} = \ce{SO4^2- + 4 H+} + \textcolor{#ffe27a}{\ce{2 e-}}$</td><td>× 5</td></tr>
<tr class="tot fragment fade-up"><td colspan="2">$\ce{2 MnO4- + 5 SO2 + 2 H2O -> 2 Mn^2+ + 5 SO4^2- + 4 H+}$</td></tr>
</table>

{{%note%}}
Avant simplification : 16 H⁺ à gauche et 20 à droite ; 10 H₂O à gauche et 8 à droite. Charge : −2 de chaque côté.
{{%/note%}}

---

<p class="emo">🦚</p>
<p>L'éthanol réagit avec les ions dichromate.</p>
<div class="cases">
<div>$\textcolor{#ff9b8a}{\ce{Cr2O7^2-(aq)}}\,/\,\textcolor{#8fcdff}{\ce{Cr^3+(aq)}}$</div>
<div>$\textcolor{#ff9b8a}{\ce{CH3COOH(aq)}}\,/\,\textcolor{#8fcdff}{\ce{CH3CH2OH(aq)}}$</div>
</div>
<p class="petit">Les cristaux orange des premiers alcootests devenaient verts.</p>

---

<h3>🦚 Corrigé</h3>
<table class="somme serre">
<tr class="fragment fade-up"><td>$\ce{Cr2O7^2- + 14 H+} + \textcolor{#ffe27a}{\ce{6 e-}} = \ce{2 Cr^3+ + 7 H2O}$</td><td>× 2</td></tr>
<tr class="fragment fade-up"><td>$\ce{CH3CH2OH + H2O} = \ce{CH3COOH + 4 H+} + \textcolor{#ffe27a}{\ce{4 e-}}$</td><td>× 3</td></tr>
<tr class="tot fragment fade-up"><td colspan="2">$\ce{2 Cr2O7^2- + 3 CH3CH2OH + 16 H+ -> 4 Cr^3+ + 3 CH3COOH + 11 H2O}$</td></tr>
</table>

{{%note%}}
12 électrons échangés suffisent. Avant simplification : 28 H⁺ à gauche et 12 à droite ; 3 H₂O à gauche et 14 à droite. Charge : +12 de chaque côté.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<img src="/quantite/p-bilan.svg" alt="Trois mains levées qui montrent un, deux et trois doigts">
<span class="num">★</span>
<h2>Bilan</h2>
<p>On vote avec les doigts&nbsp;!</p>
</div>

---

{{< qcm-ciel
    q=`Un oxydant est une espèce capable de…`
    a1=`capter des électrons`
    a2=`céder des électrons`
    a3=`capter des protons`
    a4=`céder de l'oxygène`
    bonne="1"
    expl=`Il gagne des électrons, le réducteur en perd.` >}}

---

{{< qcm-ciel
    q=`Complétez&nbsp;: «&nbsp;Un oxydant… et un réducteur…&nbsp;»`
    a1=`réduit / oxyde`
    a2=`oxyde / réduit`
    a3=`est oxydé / est réduit`
    a4=`oxyde / est réduit`
    bonne="2"
    expl=`Un oxydant oxyde l'autre réactif, un réducteur réduit l'autre réactif.` >}}

---

{{< qcm-ciel
    q=`Au cours de la réaction, un oxydant <span class="nb">est réduit</span> et un réducteur est oxydé.`
    a1=`vrai`
    a2=`faux`
    bonne="1"
    expl=`L'oxydant gagne des électrons&nbsp;: c'est une réduction. Le réducteur en perd&nbsp;: c'est une oxydation.` >}}

---

{{< qcm-ciel
    q=`Une oxydation est…`
    a1=`un gain d'électrons`
    a2=`une perte d'électrons`
    a3=`un gain de protons`
    a4=`une perte de protons`
    bonne="2"
    expl=`Les électrons sont écrits à droite, du côté des produits. Une réduction est un gain d'électrons.` >}}

---

{{< qcm-ciel
    q=`$\ce{MnO4- + 8 H+ + 5 e- = Mn^2+ + 4 H2O}$<br>Il s'agit d'une…`
    a1=`oxydation`
    a2=`réduction`
    bonne="2"
    expl=`Les électrons sont à gauche&nbsp;: l'ion permanganate les capte.` >}}

---

{{< qcm-ciel
    q=`$\ce{H2(g) + 2 HO-(aq) = 2 H2O(l) + 2 e-}$<br>Quel est le couple oxydant-réducteur&nbsp;?`
    a1=`$\ce{H2 / H2O}$`
    a2=`$\ce{H2O / H2}$`
    a3=`$\ce{HO- / H2O}$`
    a4=`$\ce{H2 / HO-}$`
    bonne="2"
    expl=`$\ce{H2}$ cède des électrons&nbsp;: c'est le réducteur. L'oxydant $\ce{H2O}$ s'écrit en premier.` >}}

---

{{< qcm-ciel
    q=`La lame de fer se couvre d'un dépôt rouge. Quel est le <span class="nb">réducteur&nbsp;?</span>`
    a1=`$\ce{Fe}$`
    a2=`$\ce{Fe^2+}$`
    a3=`$\ce{Cu}$`
    a4=`$\ce{Cu^2+}$`
    img="/oxydo/q-fe-cu.svg" alt="Une lame de fer dans une solution bleue d’ions Cu²⁺"
    bonne="1"
    expl=`Le dépôt rouge est du cuivre&nbsp;: les ions $\ce{Cu^2+}$ ont capté des électrons cédés par le fer.` >}}

---

{{< qcm-ciel
    q=`$\ce{Cr2O7^2- + 14 H+} + {?}\;\ce{e- = 2 Cr^3+ + 7 H2O}$<br>Combien d'électrons&nbsp;?`
    a1=`2`
    a2=`3`
    a3=`6`
    a4=`12`
    bonne="3"
    expl=`La charge vaut $-2 + 14 = +12$ à gauche et $+6$ à droite&nbsp;: il faut 6&nbsp;électrons à gauche.` >}}

---

{{< qcm-ciel
    q=`Quelle équation est correctement ajustée&nbsp;?`
    a1=`$\ce{Al + Cu^2+ -> Al^3+ + Cu}$`
    a2=`$\ce{3 Al + 2 Cu^2+ -> 3 Al^3+ + 2 Cu}$`
    a3=`$\ce{2 Al + 3 Cu^2+ -> 2 Al^3+ + 3 Cu}$`
    a4=`$\ce{2 Al + Cu^2+ -> 2 Al^3+ + Cu}$`
    bonne="3"
    expl=`6&nbsp;électrons échangés, et la charge vaut $+6$ des deux côtés.` >}}

---

{{< qcm-ciel
    q=`Où sont passés les électrons dans l'équation d'une réaction d'oxydo-réduction&nbsp;?`
    a1=`ils restent dans la solution`
    a2=`ils sont détruits`
    a3=`ils passent tous du réducteur à l'oxydant`
    a4=`ils forment un gaz`
    bonne="3"
    expl=`Tous les électrons cédés sont captés&nbsp;: ils s'éliminent quand on additionne les demi-équations.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/oxydo/">Retour au site</a>
