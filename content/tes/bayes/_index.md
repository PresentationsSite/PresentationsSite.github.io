+++
title = "Inférence bayésienne"
outputs = ["Reveal"]
[reveal_hugo]
theme = "white"
custom_css = "css/bayes.css"
highlight_theme = "atom-one-light"
+++

<!--
  Présentation « Inférence bayésienne » (terminale enseignement scientifique, thème « Une histoire du vivant »).
  Style : static/css/bayes.css (tapis de jeu) · Animations : static/js/tes/bayes.js · sondages et rafales : static/js/tes/oeil.js · socle : static/js/soleil/core.js
  Convention : rouge = l'hypothèse H est vraie, bleu = elle est fausse.
  Plan : 01 déduire, induire · 02 mettre à jour · 03 deux paradoxes · 04 diagnostiquer · 05 le cerveau · 06 l'Apocalypse.
-->

<div class="hero">
<div class="sw hero-jetons" data-w="hero-jetons"></div>
<h1>Inférence bayésienne</h1>
<p class="sub">Changer d’avis, mais de combien ?</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties</p>
</div>
<i data-part="vert" hidden></i>

---

{{%section%}}

<div class="part-title"><span class="num">1</span><h2>Déduire, induire</h2><p>Deux façons de raisonner, une seule est sûre.</p></div>
<i data-part="vert" hidden></i>

---

<h3>Le poulet de Russell</h3>
<div class="sw" data-w="poulet" data-prevent-swipe></div>

{{%note%}}
Faire voter avant chaque série de jours : « que va faire la main demain ? ». L’histoire vient du philosophe Bertrand Russell. La courbe est la règle de succession de Laplace : après n repas en n jours, probabilité (n + 1)/(n + 2) d’être nourri le lendemain.
{{%/note%}}

---

Mais...

<div style="position:relative;margin-left:auto;margin-right:auto;width:700px;max-width:100%;margin-bottom:-1em;margin-top:-1em;">
<img src="/pouletroti.png" style="box-shadow:none;background:none;">
</div>



---

<h3>Une boîte et un tirage</h3>
<div class="sw" data-w="boites" data-prevent-swipe></div>

{{%note%}}
Déduire : on connaît la boîte, on calcule le tirage. Induire : on voit le tirage, on devine la boîte. Faire parier la classe après chaque boule, puis ouvrir.
{{%/note%}}

---

<h3>Descendre ou monter</h3>
<div class="cartes deux">
<div class="fragment fade-up" style="--c:#1f7a55"><b class="t">▼ Raisonnement déductif</b>Du général au particulier.<br>Il part d’énoncés supposés vrais, les <b>prémisses</b>, et en tire les conséquences.<br><span class="imp">Si les prémisses sont vraies,<br>la conclusion l’est aussi.</span></div>
<div class="fragment fade-up" style="--c:#f2b632"><b class="t">▲ Raisonnement inductif</b>Du particulier au général.<br>Il part de quelques observations et en tire une loi, une cause, un coupable.<br><span class="imp">La conclusion peut être fausse, même si tout ce qu’on a vu est vrai.</span></div>
</div>

---

<h3>Une déduction</h3>
<div class="syllo">
<div>Tous les hommes sont mortels.</div>
<div class="fragment fade-up">Socrate est un homme.</div>
<div class="fragment fade-up">Socrate est mortel.</div>
</div>

---

<h3>Une déduction un peu plus longue</h3>
<div class="photo"><img src="/preuvehartshorne.png" alt="Une page de démonstration mathématique" style="max-height:470px"></div>
<p class="petit">Les mathématiques sont faites de cela : des axiomes, puis des conséquences.</p>

---

{{< qcm
    q=`« Tous les chats sont mortels. Socrate est mortel. Donc Socrate est un chat. » Où est l’erreur ?`
    a1=`tous les chats ne sont pas mortels`
    a2=`Socrate n’est pas mortel`
    a3=`on a retourné la règle`
    a4=`il n’y a pas d’erreur`
    bonne="3"
    expl=`« Tous les chats sont mortels » ne dit pas « tous les mortels sont des chats ». De $A\Rightarrow B$, on ne peut pas tirer $B\Rightarrow A$. L’exemple est d’Eugène Ionesco, dans <i>Rhinocéros</i>.` >}}

---

<h3>Le petit disque dans le grand</h3>
<div class="sw" data-w="implication" data-prevent-swipe></div>

{{%note%}}
A ⇒ B équivaut à sa contraposée (non B ⇒ non A), jamais à sa réciproque (B ⇒ A). Lien avec le test de Wason : vouloir retourner la carte 4, c’est croire que B ⇒ A.
{{%/note%}}

---

{{< qcm
    q=`Chaque carte a une lettre d’un côté, un nombre de l’autre. Quatre cartes : <b>A, D, 4, 7</b>. On affirme : « si une carte porte un A, elle porte un 4 derrière ». Quelles cartes faut-il retourner pour le vérifier ?`
    a1=`A seulement`
    a2=`A et 4`
    a3=`A et 7`
    a4=`les quatre`
    bonne="3"
    expl=`Derrière le <b>7</b>, un A ruinerait la règle : c’est la contraposée. Derrière le 4, n’importe quelle lettre convient. Retourner le 4, c’est chercher à avoir raison : le <b>biais de confirmation</b>.` >}}

{{%note%}}
Test de Wason. Pour voter en ligne : https://app.wooclap.com/events/DFJPPC/questions/68fe3cd9722b5164b8498910
{{%/note%}}

---

<h3>Valide ou pas ?</h3>
<div class="sw" data-w="raf-logique" data-prevent-swipe></div>

---

<h3>Remonter de l’effet à la cause</h3>
<div class="cartes">
<div class="fragment fade-up" style="--c:#e04a35"><b class="t">🩺 En médecine</b>On voit une fièvre, une toux.<br>On cherche la <b>maladie</b>.</div>
<div class="fragment fade-up" style="--c:#2f73d6"><b class="t">🔍 Au tribunal</b>On voit une empreinte, un mobile.<br>On cherche le <b>coupable</b>.</div>
<div class="fragment fade-up" style="--c:#1f7a55"><b class="t">🔭 En sciences</b>On voit une pomme tomber.<br>On cherche la <b>loi</b>.</div>
</div>
<div class="encadre fragment fade-up" style="font-size:.76em">Aucune de ces conclusions n’est logiquement certaine.<br>Il n’y a pourtant pas d’autre moyen de connaître le monde.</div>

---

<h3>Que faire d’une théorie ?</h3>
<div class="syllo">
<div>Si la théorie est juste, telle expérience donnera tel résultat.</div>
<div class="fragment fade-up">L’expérience donne un autre résultat.</div>
<div class="fragment fade-up">La théorie est fausse.</div>
</div>
<p class="petit fragment fade-up">Mille succès ne la prouvent pas, un seul échec la renverse.<br>On essaie donc de la <b>détruire</b>, et on la garde tant qu’elle résiste.</p>

{{%note%}}
On déduit de la théorie des conséquences vérifiables, puis on expérimente. Au mieux, on échoue à l’invalider. C’est l’idée de Karl Popper : une théorie qu’aucune observation ne pourrait contredire n’est pas scientifique.
{{%/note%}}

---

<h3>Peut-on lui donner tort ?</h3>
<div class="sw" data-w="raf-refutable" data-prevent-swipe></div>

---

{{< qcm
    q=`Une théorie a passé dix tests, une autre un seul. Aucune n’a échoué. Logiquement, elles sont à égalité : ni prouvées, ni réfutées. À laquelle vous fier ?`
    a1=`à aucune des deux`
    a2=`aux deux de la même façon`
    a3=`plutôt à la première`
    bonne="3"
    expl=`Tout le monde sent que dix tests valent mieux qu’un. La logique ne connaît que vrai et faux : il manque un outil pour dire <b>combien</b> on peut y croire.` >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title"><span class="num">2</span><h2>Mettre à jour<br>ses croyances</h2><p>Une information arrive : de combien change-t-on d’avis ?</p></div>
<i data-part="bleu" hidden></i>

---

{{< sondage
    q=`« Steve est très timide et réservé, toujours prêt à rendre service, mais sans vraiment s’intéresser aux gens. Docile et méticuleux, il a besoin d’ordre et se passionne pour les détails. » Quel est son métier, le plus probablement ?`
    a1=`bibliothécaire`
    a2=`agriculteur`
    note=`Presque toutes les salles répondent « bibliothécaire ». Personne ne demande <b>combien il y a de bibliothécaires</b>.` >}}

{{%note%}}
Expérience de Tversky et Kahneman, dans « Système 1 / Système 2 ». Steve a été rencontré aux États-Unis.
{{%/note%}}

---

<h3>Steve, au travail ?</h3>
<div class="r-stack">
<div class="photo fragment fade-out" data-fragment-index="1" style="width:820px"><img src="/bayes-steve.jpg" alt="Un bibliothécaire les bras chargés de livres, un agriculteur devant son tracteur"></div>
<div class="fragment" data-fragment-index="1">
<p class="annonce">ChatGPT 3.5 s’y est laissé prendre aussi :</p>
<div class="capture" data-prevent-swipe tabindex="0"><img src="/bayes-chatgpt.png" alt="Conversation avec ChatGPT 3.5. Question : le métier de Steve est-il plus probablement bibliothécaire ou agriculteur ? Réponse : « il semble plus probable qu’il exerce le métier de bibliothécaire », suivie de quatre arguments tirés du portrait."></div>
</div>
</div>

{{%note%}}
La capture défile à la molette : ChatGPT justifie sa réponse trait par trait, sans jamais parler du nombre d’agriculteurs. Rappeler qu’il s’agissait d’une IA qui produit un texte plausible, donc sensible aux mêmes stéréotypes que nous.
{{%/note%}}

---

<h3>Vingt fois plus d’agriculteurs</h3>
<div class="sw" data-w="steve" data-prevent-swipe></div>

{{%note%}}
Faire estimer les deux pourcentages par la classe avant de les régler. Les valeurs de l’activité 1 sont 40 % et 5 %.
{{%/note%}}

---

{{< qcm
    q=`Avec 20 agriculteurs pour un bibliothécaire, combien de fois mieux le portrait devrait-il convenir aux bibliothécaires pour que Steve ait <b>une chance sur deux</b> d’en être un ?`
    a1=`2 fois`
    a2=`8 fois`
    a3=`20 fois`
    a4=`40 fois`
    bonne="3"
    expl=`Il faut autant de jetons rouges que de bleus : le portrait doit compenser exactement le <b>déséquilibre de départ</b>. Avec 40 % contre 5 %, il ne convient que 8 fois mieux.` >}}

---

<h3>Trois ingrédients</h3>
<div class="cartes">
<div class="fragment fade-up" style="--c:#a8301f"><b class="t">Avant</b><b>P(H)</b> : ce qu’on pense de l’hypothèse avant l’information.<br><span class="imp">Probabilité <i>a priori</i></span></div>
<div class="fragment fade-up" style="--c:#e04a35"><b class="t">L’information</b><b>P(I | H)</b> : est-elle attendue si H est vraie ? Et si H est fausse ?<br><span class="imp">Vraisemblance</span></div>
<div class="fragment fade-up" style="--c:#7a2f8f"><b class="t">Après</b><b>P(H | I)</b> : ce qu’on pense de H une fois l’information connue.<br><span class="imp">Probabilité <i>a posteriori</i></span></div>
</div>
<p class="petit fragment">P(H | I) se lit « probabilité de H <b>sachant</b> I ».</p>

---

<h3>Le carré des possibles</h3>
<div class="sw" data-w="carre" data-prevent-swipe></div>

{{%note%}}
Largeur : croyance de départ. Hauteurs : vraisemblances. Les aires vives sont les cas où l’information se produit. Apprendre I, c’est jeter tout le reste. Remplace l’appliquette GeoGebra « Bayes géométriquement » : https://www.geogebra.org/m/jy5thkeg
{{%/note%}}

---

<h3>Le théorème de Bayes</h3>
<div class="bayes-f"><i class="p">P(H | I)</i> = <span class="fr"><span>aire rouge vif</span><span>aire rouge vif + aire bleu vif</span></span></div>
<div class="bayes-f fragment fade-up"><i class="p">P(H | I)</i> = <span class="fr"><span><i class="b">P(I | H)</i> × <i class="a">P(H)</i></span><span><i class="b">P(I | H)</i> × <i class="a">P(H)</i> + <i class="d">P(I | <span class="ov">H</span>)</i> × <i class="c">P(<span class="ov">H</span>)</i></span></span></div>
<p class="petit fragment fade-up">Le dénominateur vaut <b>P(I)</b> : tous les cas où l’information se produit,<br>que l’hypothèse H soit vraie ou qu’elle soit fausse (<b class="ov">H</b>).</p>

---

<h3>La preuve en dessins</h3>
<div class="photo"><img src="/preuvebayes.png" alt="Preuve visuelle du théorème de Bayes : des rapports d’aires entre deux formes A et B" style="max-height:540px"></div>

{{%note%}}
Écrire l’aire commune de deux façons : P(I | H) × P(H) = P(H et I) = P(H | I) × P(I). Le théorème en sort en divisant par P(I).
{{%/note%}}

---

<h3>Pour Steve</h3>
<div class="bayes-f" style="font-size:.86em"><i class="p">P(biblio | I)</i> = <span class="fr"><span><i class="b">0,40</i> × <i class="a">1/21</i></span><span><i class="b">0,40</i> × <i class="a">1/21</i> + <i class="d">0,05</i> × <i class="c">20/21</i></span></span></div>
<div class="bayes-f fragment fade-up">= <span class="fr"><span><i class="b">0,4</i></span><span><i class="b">0,4</i> + <i class="d">1</i></span></span> ≈ <i class="p">29 %</i></div>
<p class="petit fragment fade-up">Le portrait a fait passer Steve de 5 % à 29 %.<br>L’information compte beaucoup, mais elle part de loin.</p>

---

{{< qcm
    q=`« S’il pleut, le sol est mouillé. » Le sol est mouillé. Que peut-on en dire ?`
    a1=`il pleut`
    a2=`rien du tout`
    a3=`la pluie est devenue plus probable`
    a4=`la pluie est devenue moins probable`
    bonne="3"
    expl=`La réciproque reste fausse : on a peut-être arrosé. Mais un sol mouillé s’explique mieux s’il a plu que s’il n’a pas plu. Voilà ce que Bayes sauve de l’induction : pas une preuve, un <b>déplacement chiffré</b>.` >}}

---

<h3>Pour ou contre H ?</h3>
<div class="sw" data-w="raf-sens" data-prevent-swipe></div>

---

<h3>Le CO₂ est-il responsable ?</h3>
<div class="sw" data-w="avis" data-prevent-swipe></div>

{{%note%}}
H : le CO₂ est le principal responsable du réchauffement. Les pourcentages proposés ne sont pas des mesures : la classe les discute et les règle avec les curseurs. À remarquer : quel que soit l’avis de départ, chacun est tiré du même côté, celui de la plus grande vraisemblance. On multiplie les facteurs comme si les données étaient indépendantes, ce qui est une simplification.
{{%/note%}}

---

{{< qcm
    q=`Une personne est sûre à <b>100 %</b> que la Terre est plate. Quelle quantité de preuves<br>la fera changer d’avis, selon la formule de Bayes ?`
    a1=`une seule, si elle est excellente`
    a2=`une centaine`
    a3=`aucune quantité ne suffira`
    bonne="3"
    expl=`Avec P(H) = 1, l’aire bleue est nulle dès le départ : quoi qu’on apprenne, le résultat reste 1. Pour pouvoir apprendre, il faut garder <b>un doute</b>, même minuscule.` >}}

---

<h3>Le dé est-il pipé ?</h3>
<div class="sw" data-w="de" data-prevent-swipe></div>

{{%note%}}
Demander à chacun, avant de lancer, à partir de quel pourcentage il oserait parier. Un 6 multiplie la cote par 0,5 ÷ (1/6) = 3, un autre nombre par 0,1 ÷ (1/6) = 0,6.
{{%/note%}}

---

<h3 style="font-size:1.15em">« 95 % de chances que ce dé soit pipé »</h3>
<div class="cartes deux">
<div class="fragment fade-up" style="--c:#2f73d6"><b class="t">Fréquentiste</b>La phrase n’a pas de sens : ce dé est pipé ou il ne l’est pas.<br>La probabilité est la fréquence obtenue sur un très grand nombre d’essais.<br><span class="imp">« Un dé équilibré donnerait un tel résultat moins de 5 fois sur 100 : je rejette l’hypothèse. »</span></div>
<div class="fragment fade-up" style="--c:#e04a35"><b class="t">Bayésien</b>La phrase a un sens : c’est moi qui ignore la nature du dé.<br>La probabilité mesure un degré de croyance, corrigé à chaque information.<br><span class="imp">« J’y crois maintenant à 95 %. »</span></div>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title"><span class="num">3</span><h2>Deux paradoxes</h2><p>L’information compte, et la façon de l’obtenir aussi.</p></div>
<i data-part="bordeaux" hidden></i>

---

{{< sondage
    q=`Un couple a deux enfants. On vous dit que <b>l’un des deux au moins est une fille</b>. Quelle est la probabilité que les deux soient des filles ?`
    a1=`1/2`
    a2=`1/3`
    a3=`1/4`
    a4=`2/3`
    note=`Quatre familles possibles, aussi fréquentes : FF, FG, GF, GG.<br>L’information n’élimine que GG. Il en reste trois : <b>1/3</b>.` >}}

---

{{< sondage
    q=`Un autre couple a deux enfants. <b>Vous apercevez<br>une fille dans le jardin</b>. Quelle est la probabilité<br>que les deux enfants soient des filles ?`
    a1=`1/2`
    a2=`1/3`
    a3=`1/4`
    a4=`2/3`
    note=`Ce n’est pas la même information. Un des deux enfants a été <b>tiré au sort</b>, et une famille FF a deux fois plus de chances de montrer une fille. Réponse : <b>1/2</b>.` >}}

---

<h3>Quatre-vingt-seize familles</h3>
<div class="sw" data-w="enfants" data-prevent-swipe></div>

{{%note%}}
F : fille, G : garçon. Sur fond vert, l’enfant qui joue au jardin. Faire compter les familles FF restantes dans chaque cas avant de lire le résultat.
{{%/note%}}

---

<h3>Avec la formule</h3>
<div class="cartes deux">
<div style="--c:#7a4bb5"><b class="t">« Au moins une fille »</b>Une famille FF passe toujours.<br>P(I | H) = 1, P(H) = 1/4, P(I) = 3/4</div>
<div style="--c:#6ba04a"><b class="t">« Une fille au jardin »</b>Une famille FF montre toujours une fille.<br>P(I | H) = 1, P(H) = 1/4, P(I) = 1/2</div>
</div>
<div style="display:flex;justify-content:center;gap:60px">
<div class="bayes-f pt2 fragment"><span class="fr"><span>1 × 1/4</span><span>3/4</span></span> = <i class="p">1/3</i></div>
<div class="bayes-f pt2 fragment"><span class="fr"><span>1 × 1/4</span><span>1/2</span></span> = <i class="p">1/2</i></div>
</div>
<p class="petit fragment">H : « les deux enfants sont des filles ».<br>Pour le jardin, une chance sur deux de voir une fille : l’enfant aperçu est quelconque.</p>

{{%note%}}
Détail pour le jardin : P(I | non H) = 1/3 (il faut une famille mixte, 2 chances sur 3, puis que la fille soit dehors, 1 sur 2). Donc P(I) = 1 × 1/4 + 1/3 × 3/4 = 1/2.
{{%/note%}}

---

<h3>À vous de coder : au moins une fille</h3>

{{< runpython lang="python" mode="toggle" width="900" height="470" >}}
from random import randint

aumoinsunefille = 0
deuxfilles = 0
n = 100000

for i in range(n):
    enfant1 = randint(0,1)   # 1 : fille, 0 : garçon
    enfant2 = randint(0,1)
    if (enfant1 == 1) or (enfant2 == 1): # or n'exclut pas deux filles
        aumoinsunefille = aumoinsunefille + 1
        if enfant1 == enfant2:
            deuxfilles = deuxfilles + 1

P = ... # à compléter
print("Probabilité que l'autre enfant soit une fille :")
print(f"{P:.1f} %")
{{< /runpython >}}

{{%note%}}
P = deuxfilles / aumoinsunefille * 100. Question suivante : que faut-il changer pour la fille aperçue au jardin ?
{{%/note%}}

---

<h3>La fille au jardin</h3>

{{< runpython lang="python" mode="toggle" width="900" height="470" >}}
from random import randint

vufillejardin = 0
deuxfilles = 0
n = 100000
enfants = [None, None]

for i in range(n):
    enfants[0] = randint(0,1)
    enfants[1] = randint(0,1)
    if enfants[randint(0,1)] == 1: # l'enfant aperçu est tiré au sort
        vufillejardin += 1
        if enfants[0] == enfants[1]: # deux filles
            deuxfilles += 1

P = deuxfilles/vufillejardin*100
print("Probabilité que les parents aient deux filles")
print(f"sachant qu'on a vu une fille au jardin : {P:.1f} %")
{{< /runpython >}}

---

{{< sondage
    q=`Trois portes : une voiture, deux chèvres. Vous en choisissez une. Le présentateur, Monty Hall, sait où est la voiture : il ouvre <b>une autre porte, avec une chèvre</b>, et vous propose de changer. Que faites-vous ?`
    a1=`je garde ma porte`
    a2=`je change`
    a3=`peu importe, c’est une chance sur deux`
    note=`On va jouer pour voir. Gardez le compte des voix.` >}}

---

<h3>Le jeu de Monty Hall</h3>
<div class="sw" data-w="monty" data-prevent-swipe></div>

{{%note%}}
Jouer cinq ou six parties avec la classe, puis lancer les 1 000 parties. Avec dix portes, l’intuition vient toute seule : Monty en ouvre huit et en laisse une.
{{%/note%}}

---

{{< qcm
    q=`En changeant toujours de porte, dans quel cas <b>perd</b>-on ?`
    a1=`quand le premier choix était la voiture`
    a2=`quand le premier choix était une chèvre`
    a3=`une fois sur deux, au hasard`
    bonne="1"
    expl=`Le premier choix tombe sur la voiture une fois sur trois : changer perd une fois sur trois, et <b>gagne deux fois sur trois</b>. Monty n’ouvre jamais la porte de la voiture : son geste trahit ce qu’il sait.` >}}

---

<h3>Vous avez la porte 1, Monty ouvre la 2</h3>
<table class="tableau">
<tr><th>La voiture est…</th><th>porte 1</th><th>porte 2</th><th>porte 3</th></tr>
<tr><td><i>a priori</i></td><td>1/3</td><td>1/3</td><td>1/3</td></tr>
<tr class="fragment"><td>Monty ouvre la 2</td><td>1 fois sur 2</td><td>jamais</td><td>toujours</td></tr>
<tr class="fragment"><td>on multiplie</td><td>1/6</td><td>0</td><td>1/3</td></tr>
<tr class="fragment"><td><i>a posteriori</i></td><td><b>1/3</b></td><td><b>0</b></td><td><b>2/3</b></td></tr>
</table>
<p class="petit fragment">La dernière ligne est la précédente divisée par sa somme, P(I) = 1/2.</p>

---

<h3>L’avis de Randall Munroe</h3>
<div class="photo"><img src="https://imgs.xkcd.com/comics/monty_hall.png" alt="Dessin de xkcd sur le problème de Monty Hall : le candidat repart avec la chèvre" style="max-height:470px"></div>
<p class="petit"><a href="https://xkcd.com/1282/" target="_blank">xkcd.com/1282</a></p>

{{%/section%}}

---

{{%section%}}

<div class="part-title"><span class="num">4</span><h2>Diagnostiquer</h2><p>Un test positif, et après ?</p></div>
<i data-part="petrole" hidden></i>

---

{{< sondage
    q=`Une femme de 50 ans a une mammographie <b>positive</b>.<br>1 % des femmes de cet âge ont un cancer du sein.<br>Le test en détecte 90 %, et se trompe chez 9 % des autres.<br>Sur 10 femmes au test positif, combien sont malades ?`
    a1=`environ 9`
    a2=`environ 8`
    a3=`environ 1`
    a4=`moins d’une`
    note=`Environ <b>1 sur 10</b>. Sur les gynécologues interrogés par Gerd Gigerenzer, plus de la moitié ont répondu 9, un sur cinq a trouvé.` >}}

{{%note%}}
La patiente n’a aucun symptôme : on ne sait rien d’autre sur elle. Question posée lors d’un séminaire de statistique à des gynécologues en activité. La quatrième proposition d’origine était « 1 sur 100 ».
{{%/note%}}

---

<h3>Mille femmes passent le test</h3>
<div class="sw" data-w="depistage" data-prevent-swipe></div>

{{%note%}}
Reprendre les questions une à une : prévalence 10 %, puis 0,1 %, puis spécificité 99 %. Faire deviner avant chaque changement. Tests négatifs : 99,9 % des femmes sont bien portantes.
{{%/note%}}

---

<h3>Les mots du médecin</h3>
<div class="cartes">
<div class="fragment fade-up" style="--c:#f2b632"><b class="t">Prévalence</b>Part de malades dans la population.<br>C’est la probabilité <i>a priori</i>.</div>
<div class="fragment fade-up" style="--c:#e04a35"><b class="t">Sensibilité</b>Part des <b>malades</b> déclarés positifs.<br><span class="frac">$\dfrac{VP}{VP+FN}$</span></div>
<div class="fragment fade-up" style="--c:#2f73d6"><b class="t">Spécificité</b>Part des <b>bien portants</b> déclarés négatifs.<br><span class="frac">$\dfrac{VN}{VN+FP}$</span></div>
</div>
<p class="petit fragment">V : vrai, F : faux, P : positif, N : négatif.<br>Un faux négatif est un malade que le test a manqué.</p>

---

{{< qcm
    q=`Pour le premier contrôle d’un aéroport, on veut ne laisser passer <b>aucune arme</b>, quitte à fouiller des sacs pour rien. Que faut-il au portique ?`
    a1=`une grande sensibilité`
    a2=`une grande spécificité`
    a3=`une grande prévalence`
    bonne="1"
    expl=`On veut très peu de faux négatifs : c’est la <b>sensibilité</b>. Le prix à payer, ce sont des faux positifs. Un second contrôle, très spécifique, fera ensuite le tri.` >}}

---

{{< qcm
    q=`Obtenir un 5 ou un 6 au dé : 2 cas gagnants, 4 perdants.<br>La <b>cote</b> est de 2 contre 4, soit 1 contre 2.<br>À quelle cote correspond une probabilité de <b>50 %</b> ?`
    a1=`1 contre 1`
    a2=`1 contre 2`
    a3=`50 contre 100`
    a4=`2 contre 1`
    bonne="1"
    expl=`La cote compare les chances de gagner aux chances de perdre.<br>Une probabilité de 5 % donne 5 contre 95, soit <b>1 contre 19</b>. C’est la langue des paris en Angleterre.` >}}

---

<h3>Bayes, version parieur</h3>
<div class="bayes-f"><i class="p">cote après</i> = <span class="fr"><span><i class="b">P(I | H)</i></span><span><i class="d">P(I | <span class="ov">H</span>)</i></span></span> × <i class="a">cote avant</i></div>
<div class="encadre fragment fade-up" style="font-size:.78em">La fraction est le <b>facteur de Bayes</b> :<br>combien de fois l’information est plus fréquente si H est vraie.<span class="pt">Pour un test positif : sensibilité ÷ (1 − spécificité).</span></div>

---

<h3>Le poids d’une information</h3>
<div class="sw" data-w="balance" data-prevent-swipe></div>

{{%note%}}
Mammographie : 0,90 ÷ 0,09 = 10. La cote passe de 1 contre 99 à 10 contre 99, soit 9 %. Deux filles : l’information est certaine si H est vraie, vraie 2 fois sur 3 sinon, donc un facteur 1,5.
{{%/note%}}

---

{{< qcm
    q=`Le test est positif : la cote passe de 1 contre 99<br>à environ 1 contre 10. Un <b>second test</b>, indépendant,<br>est positif lui aussi. Que devient la cote ?`
    a1=`elle ne change pas`
    a2=`environ 2 contre 10`
    a3=`environ 1 contre 1`
    a4=`environ 100 contre 1`
    bonne="3"
    expl=`On multiplie encore par 10 : <b>10 contre 10</b>. Deux tests positifs font une chance sur deux.<br>L’<i>a posteriori</i> du premier test est l’<i>a priori</i> du second.` >}}

{{%note%}}
Et si le test est négatif ? Facteur (1 − 0,90) ÷ 0,91 ≈ 0,11 : la cote tombe de 1 contre 99 à environ 1 contre 900, puis à 1 contre 8 200 après un second test négatif. En pratique, refaire le même examen n’est pas indépendant du premier.
{{%/note%}}

---

<div class="encadre" style="font-size:.95em">Un test ne dit pas si l’on est malade.<br>Il ne donne même pas la probabilité de l’être.<br>Il la <b>met à jour</b>.</div>

---

<h3>Trois virus, un moustique</h3>
<div class="deux-col">
<div class="photo" style="width:430px"><img src="/bayes-moustique.jpg" alt="Un moustique tigre"></div>
<div><p>La <b class="imp">dengue</b>, le <b class="imp">chikungunya</b><br>et le <b class="imp">zika</b> se ressemblent.</p>
<p>Un patient a de la fièvre et mal aux yeux,<br>mais pas de courbatures.</p>
<p>Sur quelle maladie parieriez-vous ?</p></div>
</div>

---

<h3>L’aide au diagnostic</h3>
<div class="sw" data-w="moustiques" data-prevent-swipe></div>

{{%note%}}
Activité « Moustiques ». Fièvre oui, courbatures non, douleurs oculaires oui : zika 59 %, dengue 38 %, chikungunya 3 %. Au retour d’un pays en pleine épidémie de chikungunya (90 %, 5 %, 5 %) : zika 39 %, chikungunya 36 %, dengue 25 %. On suppose les symptômes indépendants chez une personne infectée.
{{%/note%}}

---

<h3>Diagnostiquer un courriel</h3>
<div class="sw" data-w="spam" data-prevent-swipe></div>

{{%note%}}
Les fréquences des mots sont inventées pour l’exemple. Le premier filtre bayésien, iFile, a été publié par Jason Rennie en 1996. Même calcul que pour les moustiques : les mots jouent le rôle des symptômes.
{{%/note%}}

---

<h3>Comment le filtre apprend</h3>
<div class="cartes">
<div class="fragment fade-up" style="--c:#1f7a55"><b class="t"><span class="n">1</span>Il compte</b>À chaque « signaler comme spam », il recompte les mots des deux dossiers.</div>
<div class="fragment fade-up" style="--c:#e04a35"><b class="t"><span class="n">2</span>Il multiplie</b>Chaque mot d’un nouveau message multiplie la cote.</div>
<div class="fragment fade-up" style="--c:#2f73d6"><b class="t"><span class="n">3</span>Il tranche</b>Au-delà d’un seuil, le message part aux indésirables.</div>
</div>

---

{{< qcm
    q=`On appelle ce filtre « bayésien <b>naïf</b> ».<br>Qu’a-t-il de naïf ?`
    a1=`il croit ce que dit le message`
    a2=`il prend les mots pour<br>des indices séparés`
    a3=`il ne lit que le premier mot`
    a4=`il ne se trompe jamais`
    bonne="2"
    expl=`Il traite les mots comme s’ils étaient <b>indépendants</b>. Or « joyeux » annonce souvent « anniversaire » : le même indice est compté deux fois. C’est faux, et cela marche pourtant très bien.` >}}

{{%/section%}}

---

{{%section%}}

<div class="part-title"><span class="num">5</span><h2>Un cerveau bayésien ?</h2><p>On parie sans le savoir, et depuis toujours.</p></div>
<i data-part="violet" hidden></i>

---

<h3>Des creux et des bosses</h3>
<div class="sw" data-w="bosses" data-prevent-swipe></div>

{{%note%}}
L’image est ambiguë : un disque clair en haut peut être une bosse éclairée d’en haut ou un creux éclairé d’en bas. L’œil tranche avec un a priori : la lumière vient d’en haut.
{{%/note%}}

---

<h3>À huit mois</h3>
<div class="sw" data-w="bebe" data-prevent-swipe></div>

{{%note%}}
Les hauteurs des barres sont schématiques. Avec 80 % de rouges, tirer 4 rouges et 1 blanche arrive 41 % du temps ; avec 20 % de rouges, 0,6 % : soixante-quatre fois moins.
{{%/note%}}

---

<h3>L’expérience</h3>
<div class="deux-col">
<div class="photo" style="width:390px"><img src="/bayes-bebes.jpg" alt="Une expérimentatrice sort des boules d’une boîte, puis en dévoile le contenu : inattendu à gauche, attendu à droite" style="max-height:510px"></div>
<div><p>À gauche, un contenu <b class="imp">inattendu</b> :<br>les bébés le regardent plus longtemps.</p>
<p>Ils avaient donc deviné la boîte à partir de cinq boules.</p>
<p class="petit" style="font-size:.52em">Alison Gopnik, « Scientific Thinking in Young Children »,<br><i>Science</i>, 2012. <a href="https://www.alisongopnik.com/Papers_Alison/Scientific%20Thinking%20in%20young%20Children.pdf" target="_blank">Lire l’article</a></p></div>
</div>

---

<div class="citation">« Étant donné des entrées ambiguës,<br>le cerveau en reconstruit l’interprétation la plus probable. »<span class="de">Stanislas Dehaene, Collège de France · <a href="https://www.college-de-france.fr/chaire/stanislas-dehaene-psychologie-cognitive-experimentale-chaire-statutaire/annual-summaries" target="_blank">ses cours</a></span></div>
<p class="petit fragment">Il combine ses <b><i>a priori</i></b>, issus de l’évolution et de la mémoire,<br>avec ce que lui envoient les sens.</p>

{{%note%}}
Revue récente des mécanismes neuronaux possibles : Hansem Sohn et Devika Narain, « Neural implementations of Bayesian inference », Current Opinion in Neurobiology, 2021. https://neuro.nl/content/uploads/docs/1_222506087_1635319077.pdf
{{%/note%}}

{{%/section%}}

---

{{< youtube-slide id="x-2uVNze56s" ratio="16x9" >}}
<i data-part="violet" hidden></i>

---

{{%section%}}

<div class="part-title"><span class="num">6</span><h2>L’argument de l’Apocalypse</h2><p>Le numéro de votre maison peut-il annoncer la fin du monde ?</p></div>
<i data-part="nuit" hidden></i>

---

{{< sondage
    q=`Cent personnes, chacune enfermée dans une boîte.<br>Dehors, 90 boîtes sont bleues et 10 sont rouges.<br><b>De quelle couleur est la vôtre ?</b>`
    a1=`bleue, à 90 %`
    a2=`une chance sur deux`
    a3=`impossible à dire`
    note=`Répondre 90 %, c’est se considérer comme <b>une personne prise au hasard</b> parmi les cent. Cela semble évident. Retenez votre réponse.` >}}

{{%note%}}
Première étape de l’argument de Nick Bostrom. Répondre 90 %, c’est accepter la « self-sampling assumption » (SSA). Bostrom est aussi l’auteur des trombones de l’IA et de l’hypothèse de la simulation : https://youtu.be/tlTKTTt47WE
{{%/note%}}

---

<h3>Un dieu bizarre crée cent maisons</h3>
<div class="photo"><img src="/bayes-maisons.jpg" alt="Une rangée de maisons numérotées" style="max-height:400px"></div>
<p class="petit"><b>Pile</b> : il crée 10 humains, dans les maisons 1 à 10.<br><b>Face</b> : il crée 100 humains, un dans chaque maison.</p>

---

{{< sondage
    q=`Vous prenez conscience dans une de ces maisons. On vous explique tout, mais vous n’avez pas vu votre numéro. Quelle est la probabilité que la pièce soit tombée sur <b>pile</b> ?`
    a1=`1/2`
    a2=`1/11`
    a3=`10/11`
    note=`Une pièce, donc <b>1/2</b> ? Gardez cette réponse pour l’instant. Celle à 1/11 a aussi ses défenseurs, on y reviendra.` >}}

---

<h3>Vous sortez : maison n° 9</h3>
<div class="photo"><img src="/bayes-maison9.jpg" alt="Un personnage en costume de clown devant la maison numéro 9" style="max-height:440px"></div>
<p class="petit fragment">Votre avis sur la pièce change-t-il ?</p>

---

<h3>Le calcul</h3>
<div class="bayes-f" style="font-size:.86em"><i class="p">P(pile | n° 9)</i> = <span class="fr"><span><i class="b">1/10</i> × <i class="a">1/2</i></span><span><i class="b">1/10</i> × <i class="a">1/2</i> + <i class="d">1/100</i> × <i class="c">1/2</i></span></span> = <i class="p">10/11</i></div>
<p class="petit fragment">Le numéro 9 est dix fois plus fréquent avec dix habitants qu’avec cent :<br>cote × 10, soit <b>91 %</b> pour pile.</p>

---

<h3>Dix mille univers</h3>
<div class="sw" data-w="dieu" data-prevent-swipe></div>

{{%note%}}
Les deux boutons du bas sont tout le débat. « Un habitant au hasard par univers » : 10/11 (SSA). « Tous les habitants » : 1/2, car chaque univers a exactement un habitant dans la maison 9.
{{%/note%}}

---

<h3>Et nous ?</h3>
<div class="cartes deux">
<div class="fragment fade-up" style="--c:#e04a35"><b class="t">🪦 Apocalypse précoce</b>L’humanité s’éteint bientôt.<br>En tout, elle aura compté <b>200 milliards</b> d’humains.</div>
<div class="fragment fade-up" style="--c:#2f73d6"><b class="t">🛸 Apocalypse tardive</b>L’humanité s’étend dans la galaxie.<br>En tout, elle comptera <b>200 000 milliards</b> d’humains.</div>
</div>
<p class="fragment fade-up" style="font-size:.8em">Vous êtes à peu près le <span class="imp">100 milliardième</span> humain.<br>C’est le numéro de votre maison.</p>

---

<h3>La fin du monde, chiffrée</h3>
<div class="sw" data-w="humanite" data-prevent-swipe></div>

{{%note%}}
Faire voter la classe pour l’a priori, puis régler le curseur. Avec 1 % seulement, on arrive à 91 %.
{{%/note%}}

---

{{< sondage
    q=`Alors, la fin du monde est-elle proche ?`
    a1=`oui, le calcul est juste`
    a2=`non, il y a une erreur quelque part`
    a3=`je ne sais plus`
    note=`Bayes ne dit rien des hypothèses qu’on lui donne. Suis-je un humain <b>tiré au hasard</b> ? Ou avais-je plus de chances d’exister dans un monde très peuplé ? Dans ce cas, tout se compense. Les philosophes en débattent encore.` >}}

{{%note%}}
Se considérer comme un habitant au hasard de son univers : SSA, et l’Apocalypse est proche. Penser que le fait d’exister favorise les univers peuplés : SIA (« self-indication assumption »), et l’on retrouve l’a priori. Avec les maisons : avant de voir le numéro, pile n’a plus qu’une probabilité de 1/11 ; après, 1/2.
{{%/note%}}

{{%/section%}}

---

<h3>À retenir</h3>
<div class="recap">
<div style="--c:#1f7a55"><b>Déduire</b><p>Du général au particulier. Sûr, mais on n’apprend rien de neuf sur le monde.</p></div>
<div style="--c:#f2b632"><b>Induire</b><p>Des observations à la loi, des symptômes à la maladie. C’est toujours un <b>pari</b>.</p></div>
<div style="--c:#7a2f8f"><b>Bayes</b><p>Une information ne crée pas une probabilité : elle la <b>met à jour</b>.</p></div>
<div style="--c:#a8301f"><b>L’<i>a priori</i></b><p>Combien y a-t-il de bibliothécaires, de malades ? L’oublier fausse tout.</p></div>
<div style="--c:#e04a35"><b>Le facteur</b><p>Combien de fois l’information est-elle plus fréquente si H est vraie ?</p></div>
<div style="--c:#2f73d6"><b>La méthode</b><p>La <b>façon</b> dont l’information a été obtenue en fait partie.</p></div>
</div>
<i data-part="vert" hidden></i>

---

<h3>Pour continuer</h3>
<p><a class="lien" href="https://presentationssite.github.io/tes/biais/">Biais cognitifs ▸</a> <a class="lien" href="https://presentationssite.github.io/tes/ia/">Intelligence artificielle ▸</a></p>
<p><a class="lien" href="https://coursphychi.github.io/tes/vivant/bayes/">↩ Retour au site</a></p>
<i data-part="vert" hidden></i>

<script src="/js/soleil/core.js?v=20261224a"></script>
<script src="/js/tes/oeil.js?v=20261223e"></script>
<script src="/js/tes/bayes.js?v=20261223e"></script>
