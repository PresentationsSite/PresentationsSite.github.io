+++
title = "Biais cognitifs"
outputs = ["Reveal"]
[reveal_hugo]
theme = "white"
custom_css = "css/oeil.css"
highlight_theme = "atom-one-light"
+++

<!--
  Présentation « Biais cognitifs » (terminale enseignement scientifique, thème « Une histoire du vivant », avant l'intelligence artificielle).
  Style : static/css/oeil.css · Outils communs (œil, trame, sondages, rafales) : static/js/tes/oeil.js · Animations : static/js/tes/biais.js · socle : static/js/soleil/core.js
  Expériences en deux moitiés de classe :  <div class="sw" data-w="moities" data-cas="onu|choco|baleine|produit|eco|visages|cadre" data-prevent-swipe></div>
  Plan : 01 percevoir · 02 estimer (ancrage) · 03 choisir (leurre, cadrage) · 04 raisonner (Wason, 2-4-6, Linda).
-->

<div class="hero">
<div class="sw hero-oeil" data-w="hero-oeil" data-mode="humain"></div>
<h1>Biais cognitifs</h1>
<p class="sub">Peut-on se fier à son cerveau ?</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties</p>
</div>
<i data-part="corail" hidden></i>

---

{{< qcm
    q=`Une raquette et une balle coûtent <b>1,10 €</b> en tout. La raquette coûte <b>1 € de plus</b> que la balle. Combien coûte la balle ?`
    a1=`10 centimes`
    a2=`5 centimes`
    a3=`1 centime`
    a4=`on ne peut pas savoir`
    bonne="2"
    expl=`Avec une balle à 10 centimes, la raquette coûterait 1,10 €, et le tout 1,20 €. Plus de la moitié des étudiants de Harvard, du MIT et de Princeton ont répondu 10 centimes.` >}}
<i data-part="corail" hidden></i>

{{%note%}}
Laisser cinq secondes, faire voter, puis laisser trente secondes de plus et refaire voter : le changement de réponses est le sujet du cours. Question de Shane Frederick (2005), reprise par Kahneman.
{{%/note%}}

---

<h3>Payer 1,10 €, ni plus ni moins</h3>
<div class="sw" data-w="raquette" data-prevent-swipe></div>
<i data-part="corail" hidden></i>

---

<h3>Deux façons de penser</h3>
<div class="cartes deux">
<div class="fragment fade-up" style="--c:#ff5c4d"><b class="t"><span class="n">1</span>Vite</b>Une réponse surgit, sans effort : « 10 centimes ! »<br>C’est ainsi qu’on reconnaît un visage, qu’on attrape un ballon.<br><span class="imp">Presque toujours utile.</span></div>
<div class="fragment fade-up" style="--c:#3a5bff"><b class="t"><span class="n">2</span>Lentement</b>On pose l’opération, on vérifie.<br>C’est fatigant : on s’en dispense dès que la première réponse paraît bonne.<br><span class="imp">Souvent paresseuse.</span></div>
</div>
<div class="encadre fragment fade-up"><b>Biais cognitif</b> : erreur <b>systématique</b> de jugement.<span class="pt">Pas une erreur au hasard : tout le monde dévie dans le même sens.</span></div>
<i data-part="corail" hidden></i>

---

<h3>Tversky et Kahneman</h3>
<div class="photo" style="width:460px"><img src="https://miro.medium.com/v2/resize:fit:1240/0*DxXi0sR7I6BuDdCz.jpg" alt="Amos Tversky et Daniel Kahneman, trinquant dans un jardin"></div>
<p class="petit" style="max-width:820px;margin:.8em auto 0">À partir de la fin des années 1960, ces deux psychologues montrent que nos décisions ne sont pas celles de l’acteur <span class="imp">parfaitement rationnel</span> des théories économiques.<br>Kahneman reçoit le prix Nobel d’économie en 2002, six ans après la mort de Tversky.</p>
<i data-part="corail" hidden></i>

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>Percevoir</h2>
<p>Voir et entendre, c’est déjà interpréter</p>
</div>
<i data-part="bleu" hidden></i>

---

{{< qcm
    q=`Voici un damier, avec un cylindre qui fait de l’ombre. Quelle case est la plus sombre, <b>A</b> ou <b>B</b> ? <span style="display:block;margin-top:.4em;font-size:.7em">(Regardez la diapo suivante, puis votez.)</span>`
    a1=`la case A`
    a2=`la case B`
    a3=`elles ont le même gris`
    verif="1" >}}

---

<h3>A ou B ?</h3>
<div class="sw" data-w="damier" data-prevent-swipe></div>

{{%note%}}
Faire voter sur l’image avant de toucher aux commandes. Puis masquer le décor, relier les deux cases, ou faire glisser un morceau de A sur B. D’après l’illusion d’Edward Adelson (1995).
{{%/note%}}

---

{{< qcm
    q=`Pourquoi notre cerveau s’obstine-t-il à voir B plus claire que A ?`
    a1=`nos yeux mesurent mal la lumière`
    a2=`il corrige l’effet de l’ombre`
    a3=`l’écran triche`
    a4=`il manque de concentration`
    bonne="2"
    expl=`Il se demande de quelle couleur est l’<b>objet</b>, pas combien de lumière arrive à l’œil. Dans l’ombre, une case qui renvoie autant de lumière doit être plus claire : dans la vraie vie, ce raisonnement est excellent. C’est pourquoi savoir ne suffit pas à ne plus voir.` >}}

---

<h3>Tout est relatif</h3>
<div class="sw" data-w="ebbinghaus" data-prevent-swipe></div>
<p class="petit fragment fade-up">On juge par <span class="imp">comparaison avec le voisinage</span> : c’est l’effet de contraste. Il vaut pour les tailles, les gris… et les prix.</p>

---

<h3>Comptez les passes de l’équipe en blanc</h3>
<div class="photo" style="width:600px"><video controls preload="metadata" width="640" height="480" style="width:100%;height:auto" src="/gorille.mp4"></video></div>

{{%note%}}
Promettre une récompense à qui trouve le bon nombre de passes (15). Exiger le silence jusqu’à la fin. Vidéo de Simons et Chabris (1999).
{{%/note%}}

---

{{< sondage
    q=`Le bon compte était 15. Et à part les passes, qu’avez-vous remarqué ?`
    a1=`rien de spécial`
    a2=`quelque chose de très étrange`
    note=`Un <b>gorille</b> traverse la scène et se frappe la poitrine. Environ la moitié des personnes qui comptent les passes ne le voient pas : c’est la <b>cécité d’inattention</b>. Regarder n’est pas voir.` >}}

---

{{< qcm
    q=`On vous montre des mots écrits en couleur. Il faut dire à voix haute la <b>couleur de l’encre</b>, le plus vite possible. Dans la liste 1, « rouge » est écrit en rouge. Dans la liste 2, « rouge » est écrit en bleu, en vert… La liste 2 prendra…`
    a1=`autant de temps`
    a2=`un peu plus de temps (moins de 20 %)`
    a3=`nettement plus de temps`
    a4=`moins de temps`
    verif="1" >}}

---

<h3>Dites la couleur de l’encre</h3>
<div class="sw" data-w="stroop" data-prevent-swipe></div>
<p class="petit fragment fade-up">On ne peut pas <span class="imp">s’empêcher de lire</span> : la réponse rapide gêne la réponse lente. (John Ridley Stroop, 1935) <a href="/stroop.html" target="_blank">Version individuelle</a></p>

---

{{< slide background-video="/mcgurk.mp4" background-size="contain" background-video-muted="true" background-video-loop="true" background-color="#17173a" >}}
<div class="encadre" style="position:absolute;left:0;right:0;bottom:-330px;font-size:.7em">Sans le son : quelle syllabe lit-on sur ses lèvres ?</div>

---

<h3>Le son, yeux fermés</h3>
<button type="button" class="son-btn" data-src="/mcgurk.mp3">♪ Écouter</button>
<p>Quelle syllabe entendez-vous ?</p>

---

{{< slide background-video="/mcgurk.mp4" background-size="contain" background-color="#17173a" >}}
<div class="encadre" style="position:absolute;left:0;right:0;bottom:-330px;font-size:.7em">Le son et l’image. Et maintenant ?</div>

---

{{< sondage
    q=`Son et image ensemble, qu’avez-vous entendu ?`
    a1=`la même syllabe que les yeux fermés`
    a2=`la syllabe lue sur les lèvres`
    a3=`une autre syllabe`
    note=`Dans l’expérience de McGurk et MacDonald (1976), un son « ba » posé sur des lèvres qui disent « ga » fait entendre « <b>da</b> » à presque tous les adultes. Le cerveau <b>mélange</b> les deux indices et ne nous livre que le résultat.` >}}

{{%note%}}
Revenir à la vidéo et faire fermer puis ouvrir les yeux pendant la lecture : la syllabe change.
{{%/note%}}

---

{{< qcm
    q=`Écoutez bien. <button type="button" class="son-btn" data-src="/shepard.mp3" style="font-size:.6em;margin:0 0 0 .6em">♪ Écouter</button><br>Où sera la note dans une heure ?`
    a1=`beaucoup trop aiguë pour être entendue`
    a2=`exactement au même endroit`
    a3=`redescendue au point de départ, d’un coup`
    bonne="2"
    expl=`C’est une <b>gamme de Shepard</b> : une boucle. L’oreille suit la montée et n’entend jamais le retour, comme l’œil suit les rayures d’une enseigne de barbier.` >}}

---

<h3>Monter sans jamais arriver</h3>
<div style="display:grid;grid-template-columns:110px 1fr;gap:22px;align-items:center;max-width:930px;margin:0 auto">
<div class="barbier"></div>
<div class="sw" data-w="shepard" data-prevent-swipe></div>
</div>

---

{{< sondage
    q=`Deux sons à la suite. <button type="button" class="son-btn" data-src="/triton.mp3" style="font-size:.6em;margin:0 0 0 .6em">♪ Écouter</button><br>Le deuxième est-il plus aigu ou plus grave ?`
    a1=`ça monte`
    a2=`ça descend`
    note=`Les deux réponses sont bonnes ! C’est le <b>paradoxe du triton</b> de Diana Deutsch : les deux sons sont à une demi-octave l’un de l’autre, aussi loin par le haut que par le bas. Chaque cerveau tranche, et croit que l’autre entend mal.` >}}

---

<h3>Un dessin, deux cubes</h3>
<div class="sw" data-w="necker" data-prevent-swipe></div>
<p class="petit fragment fade-up">Rien ne change dans le dessin, et pourtant le cube bascule. On ne voit jamais les deux à la fois : <span class="imp">percevoir, c’est choisir une interprétation</span>.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>Estimer</h2>
<p>Le premier nombre entendu pèse sur le suivant</p>
</div>
<i data-part="orange" hidden></i>

---

<h3>Des drapeaux et un pourcentage</h3>
<div class="sw" data-w="moities" data-cas="onu" data-prevent-swipe></div>

{{%note%}}
Une moitié de la classe ferme les yeux pendant que l’autre lit, puis on échange. Personne ne doit savoir que les deux questions diffèrent. Saisir ensuite les réponses des deux groupes, séparées par des espaces : les médianes s’affichent.
Résultats enregistrés : 45 élèves par variante.
{{%/note%}}

---

<h3>Une baleine</h3>
<div class="sw" data-w="moities" data-cas="baleine" data-prevent-swipe></div>

---

<h3>Une tablette de chocolat</h3>
<div class="sw" data-w="moities" data-cas="choco" data-prevent-swipe></div>

{{%note%}}
Une réponse à 50 € dans l’enquête : bonne occasion de montrer pourquoi on compare des médianes et non des moyennes.
{{%/note%}}

---

{{< qcm
    q=`Dans l’enquête sur le chocolat, un élève s’est dit prêt à payer 50 €. Qu’est-ce que cette réponse fait bouger ?`
    a1=`surtout la moyenne`
    a2=`surtout la médiane`
    a3=`les deux autant`
    a4=`ni l’une ni l’autre`
    bonne="1"
    expl=`Sur 45 réponses, elle ajoute à elle seule environ 1 € à la moyenne. La médiane, elle, ne regarde que le <b>rang</b> : 50 € ou 15 €, c’est toujours « la plus grande réponse ».` >}}

---

<h3>Cinq secondes pour estimer</h3>
<div class="sw" data-w="moities" data-cas="produit" data-prevent-swipe></div>

{{%note%}}
Tversky et Kahneman, 1974 : médianes de 512 (en commençant par 1) et de 2 250 (en commençant par 8). La vraie valeur est 40 320. On calcule les premiers produits, puis on extrapole à partir de cette ancre.
{{%/note%}}

---

<h3>L’effet d’ancrage</h3>
<div class="encadre">Le premier nombre rencontré sert de point de départ.<br>On s’en écarte, <b>mais pas assez</b>.</div>
<ul class="liste">
<li class="fragment fade-up">Il agit même quand on sait que le nombre est absurde.</li>
<li class="fragment fade-up">Il agit même quand il n’a rien à voir avec la question.</li>
</ul>

---

{{< qcm
    q=`Vous vendez votre vélo. Vous en espérez 100 €. Quelle est la meilleure entrée en matière ?`
    a1=`« Faites-moi une offre. »`
    a2=`« J’en veux 100 €. »`
    a3=`« Il vaut 160 €, mais on peut discuter. »`
    a4=`« J’en veux 5 000 €. »`
    bonne="3"
    expl=`Le premier prix annoncé devient l’<b>ancre</b> de la négociation. L’acheteur qui obtient 110 € croit faire une affaire. À 5 000 €, il s’en va : l’ancre doit rester crédible. Et si vous laissez l’autre parler d’abord, c’est lui qui jette l’ancre.` >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>Choisir</h2>
<p>Nos préférences dépendent de ce qu’on pose à côté</p>
</div>
<i data-part="rose" hidden></i>

---

<h3>S’abonner à un journal</h3>
<div class="sw" data-w="moities" data-cas="eco" data-prevent-swipe></div>

{{%note%}}
D’après une vraie publicité du journal The Economist, étudiée par Dan Ariely. Avec deux offres : 68 % choisissent le web seul et 32 % le papier + web. Avec trois : 16 %, 0 % et 84 %.
{{%/note%}}

---

{{< qcm
    q=`Personne ne choisit l’offre « papier seul à 125 $ ». Si on la supprime de la publicité…`
    a1=`rien ne change, puisque personne n’en voulait`
    a2=`le journal gagne moins d’argent`
    a3=`le journal gagne plus d’argent`
    bonne="2"
    expl=`Avec elle, 84 % des étudiants prennent l’offre à 125 $ ; sans elle, 32 %. Pour 100 clients : environ <b>11 400 $</b> avec, contre <b>8 000 $</b> sans. Une option que personne ne choisit peut tout changer.` >}}

---

<h3>L’effet de leurre</h3>
<div class="sw" data-w="leurre" data-prevent-swipe></div>

{{%note%}}
Le bon leurre est « asymétriquement dominé » : moins bon en tout que l’option à promouvoir, mais seulement en partie moins bon que l’autre.
{{%/note%}}

---

{{< qcm
    q=`Un logiciel est vendu en deux versions : <b>Simple</b> (10 €, 5 fonctions) et <b>Pro</b> (30 €, 20 fonctions). Quelle troisième offre ferait vendre plus de versions <b>Pro</b> ?`
    a1=`5 €, 2 fonctions`
    a2=`12 €, 4 fonctions`
    a3=`32 €, 15 fonctions`
    a4=`60 €, 50 fonctions`
    bonne="3"
    expl=`Plus chère et moins complète que Pro : elle est battue par Pro sur tout. Mais face à Simple, elle garde un avantage (15 fonctions). La 2 est battue par Simple seul : elle ferait vendre des versions Simple.` >}}

---

<h3>Et avec des visages ?</h3>
<div class="sw" data-w="moities" data-cas="visages" data-prevent-swipe></div>

{{%note%}}
Ne rien dire de Charles avant le vote. La moitié gauche voit un faux Louis, la moitié droite un faux Richard. Les quatre portraits sont générés par une IA : personne ne porte ces visages.
{{%/note%}}

---

<h3>Qui est Charles ?</h3>
<div class="portraits">
<div><img src="/biais-richard.jpg" alt="Richard"><b>Richard</b></div>
<div class="fragment" data-fragment-index="2"><img src="/biais-faux-richard.jpg" alt="Charles, faux Richard"><b>Faux Richard</b><span>Charles, à droite</span></div>
<div class="fragment" data-fragment-index="1"><img src="/biais-faux-louis.jpg" alt="Charles, faux Louis"><b>Faux Louis</b><span>Charles, à gauche</span></div>
<div><img src="/biais-louis.jpg" alt="Louis"><b>Louis</b></div>
</div>
<p class="petit fragment" data-fragment-index="3">Selon l’effet de leurre, qui devait gagner des voix dans chaque moitié ?</p>

{{%note%}}
Prédiction : le faux Louis est battu par Louis, il doit donc profiter à Louis (moitié gauche) ; le faux Richard doit profiter à Richard (moitié droite). Comparer avec les voix de la classe, puis passer à l’expérience de l’an dernier.
{{%/note%}}

---

<h3>La même expérience, en 2025-2026</h3>
<div class="ancien">
<div><img src="/biaisappat1.png" alt="Richard, Charles en faux Louis, Louis"><div class="fragment" data-fragment-index="1"><p style="--c:#6fb9f7;--p:29"><i></i><b>29</b></p><p style="--c:#f39c8d;--p:3"><i></i><b>3</b></p><p style="--c:#e36aa8;--p:13"><i></i><b>13</b></p></div></div>
<div><img src="/biaisappat2.png" alt="Richard, Charles en faux Richard, Louis"><div class="fragment" data-fragment-index="1"><p style="--c:#6fb9f7;--p:27"><i></i><b>27</b></p><p style="--c:#f39c8d;--p:15"><i></i><b>15</b></p><p style="--c:#e36aa8;--p:3"><i></i><b>3</b></p></div></div>
</div>
<p class="petit">Une centaine d’élèves, trois classes de terminale : 45 votes par version.<br>Richard et Louis étaient à égalité dans une étude de 2017.</p>

{{%note%}}
Portraits : DeBruine et Jones, Face Research Lab London Set, https://doi.org/10.6084/m9.figshare.5047666 : 102 adultes volontaires, photographiés à Londres en 2012, qui ont consenti à l’usage de leurs images pour la recherche et son illustration ; notes données par 2 513 personnes (ici, celles des votants de 17 à 20 ans). Charles est une copie modifiée par une IA.
Laisser la classe chercher ce qui colle à la théorie (Louis : 13 voix avec un faux Louis, 3 sans) et ce qui ne colle pas (Richard : 27 avec un faux Richard, 29 sans).
{{%/note%}}

---

{{< qcm
    q=`Avec le faux Louis, Louis obtient 13 voix ; avec le faux Richard, il n’en a que 3. Le faux Louis lui a-t-il fait <b>gagner</b> des voix ?`
    a1=`oui, dix voix`
    a2=`non, c’est le hasard`
    a3=`impossible à dire : il manque un vote sans Charles`
    a4=`non, c’est le faux Richard qui en a gagné dix`
    bonne="3"
    expl=`Le faux Louis lui en a peut-être fait gagner, le faux Richard lui en a peut-être pris : on compare deux situations truquées. Il fallait un <b>groupe témoin</b>, qui vote entre Richard et Louis seulement.` >}}

---

<h3>Et si c’était le hasard ?</h3>
<div class="sw" data-w="rebattre" data-prevent-swipe></div>

{{%note%}}
Si Charles n’avait aucun effet, le bulletin d’un élève serait le même dans les deux versions : on peut donc mélanger les 90 bulletins, refaire deux tas et regarder quel écart le hasard produit seul.
Louis : un écart de 10 voix sort environ une fois sur cent. Richard : un écart de 2 voix ou plus sort plus de huit fois sur dix. Avec 30 votants et les mêmes proportions, l’écart de Louis devient banal : on n’aurait rien pu conclure avec une seule classe.
{{%/note%}}

---

<h3>Ce qui a raté</h3>
<div class="cartes">
<div class="fragment fade-up" style="--c:#3a5bff"><b class="t"><span class="n">1</span>Le départ</b>À égalité en 2017, pas pour nous : Richard l’emporte <span class="imp">deux fois sur trois</span>.</div>
<div class="fragment fade-up" style="--c:#f5489a"><b class="t"><span class="n">2</span>Le leurre</b>15 voix pour le faux Richard : c’est un <span class="imp">concurrent</span>, pas un leurre.</div>
<div class="fragment fade-up" style="--c:#ff8a1f"><b class="t"><span class="n">3</span>Le témoin</b>Personne n’a voté <span class="imp">sans Charles</span> : à qui a-t-il pris des voix ?</div>
<div class="fragment fade-up" style="--c:#00b48a"><b class="t"><span class="n">4</span>L’échantillon</b>45 votes par version : assez pour voir un <span class="imp">gros écart</span>, pas un petit.</div>
<div class="fragment fade-up" style="--c:#8a55f0"><b class="t"><span class="n">5</span>Et après ?</b>Un raté se <span class="imp">raconte</span> aussi : sinon, on ne lit que les coups de chance.</div>
</div>

{{%note%}}
Le point 5 est le « biais de publication » : si vingt équipes testent un effet qui n’existe pas, l’une d’elles trouvera en moyenne un résultat « significatif » à 5 %. Si elle seule publie, tout le monde y croit.
Pour la prochaine fois : quel protocole la classe proposerait-elle ?
{{%/note%}}

---

<h3>Ce que cela contredit</h3>
<div class="encadre">Si vous préférez <b>A</b> à <b>B</b>,<br>l’arrivée d’une option <b>X</b> ne devrait rien y changer.<span class="pt">C’est l’<b>indépendance des alternatives non pertinentes</b>, un axiome de la théorie de la décision.</span></div>
<p class="petit fragment fade-up">« Je prends le poisson. — Il y a aussi du poulet. — Alors je prends le steak ! »<br>Au restaurant, on trouverait cela absurde. Devant trois abonnements, on le fait.</p>

---

<h3>Un virus, deux traitements</h3>
<div class="sw" data-w="moities" data-cas="cadre" data-prevent-swipe></div>

{{%note%}}
Dans l’étude originale, 72 % choisissent A dans le cadrage positif et 78 % choisissent B dans le cadrage négatif. L’enquête menée auprès de nos élèves n’a rien montré de tel (51 / 49 et 52 / 48) : occasion de parler de la taille des échantillons et de la reproduction des expériences.
{{%/note%}}

---

<h3>Les mêmes 600 personnes</h3>
<div class="sw" data-w="vies" data-prevent-swipe></div>

---

{{< sondage
    q=`On lance une pièce. Pile : vous gagnez <b>15 €</b>. Face : vous perdez <b>10 €</b>. Vous jouez ?`
    a1=`oui`
    a2=`non`
    note=`En moyenne, on gagne 2,50 € par partie : il faudrait jouer. Beaucoup refusent pourtant, car perdre 10 € fait plus mal que gagner 15 € ne fait plaisir. En général, il faut proposer <b>environ le double</b> de la perte. C’est l’<b>aversion à la perte</b>.` >}}

{{%note%}}
Refaire voter avec 20 €, puis 30 € de gain, pour situer le seuil de la classe.
{{%/note%}}

---

<h3>L’effet de cadrage</h3>
<div class="cartes deux">
<div class="fragment fade-up" style="--c:#00b48a"><b class="t"><span class="n">+</span>« 200 seront sauvées »</b>On regarde ce qu’on <b>gagne</b> : on préfère le tenir que le jouer.<br>On choisit le <span class="imp">certain</span>.</div>
<div class="fragment fade-up" style="--c:#ff5c4d"><b class="t"><span class="n">−</span>« 400 mourront »</b>On regarde ce qu’on <b>perd</b> : on tente le tout pour le tout pour l’éviter.<br>On choisit le <span class="imp">pari</span>.</div>
</div>
<p class="petit fragment fade-up">La phrase fixe le point zéro. Tout ce qui est en dessous devient une perte.</p>

---

{{< qcm
    q=`Part des habitants inscrits comme donneurs d’organes, selon une étude de 2003 : environ <b>12 %</b> en Allemagne, plus de <b>99 %</b> en Autriche. D’où vient l’écart ?`
    a1=`les Autrichiens sont plus généreux`
    a2=`de la religion`
    a3=`de la case déjà cochée`
    a4=`d’une grande campagne de publicité`
    bonne="3"
    expl=`En Autriche, on est donneur sauf si l’on s’y oppose. En Allemagne, il faut s’inscrire. Dans les deux pays, presque tout le monde garde le <b>choix par défaut</b>. En France aussi, on est donneur par défaut.` >}}

---

{{< qcm
    q=`Un même surcoût sur un billet d’avion est appelé tantôt « <b>taxe</b> carbone », tantôt « <b>compensation</b> carbone ». Aux États-Unis, la part d’électeurs républicains prêts à le payer passe de…`
    a1=`13 % à 15 %`
    a2=`13 % à 53 %`
    a3=`53 % à 13 %`
    a4=`rien ne change`
    bonne="2"
    expl=`Même prix, même usage : seul le <b>mot</b> change. Pour ces électeurs, « taxe » évoque une perte. De même, une viande « 80 % maigre » se vend plus cher que la même, « 20 % de gras ».` >}}

---

{{< qcm
    q=`Aux États-Unis, un accusé peut plaider coupable contre une peine réduite. Qui accepte le plus facilement ?`
    a1=`l’accusé qui attend son procès chez lui`
    a2=`l’accusé qui attend son procès en prison`
    a3=`les deux autant`
    bonne="2"
    expl=`En détention, la prison est devenue le <b>point zéro</b> : accepter, c’est sortir plus tôt, donc gagner. Chez soi, le même accord fait perdre la liberté.` >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">04</span><h2>Raisonner</h2>
<p>On cherche à avoir raison plutôt qu’à vérifier</p>
</div>
<i data-part="violet" hidden></i>

---

<h3>Quatre cartes</h3>
<p style="font-size:.7em;margin:0 0 .4em">Chaque carte porte une lettre d’un côté et un chiffre de l’autre.</p>
<div class="encadre" style="font-size:.76em;margin:.2em auto .5em">Règle : si une carte a une <b>voyelle</b> d’un côté, alors elle a un <b>nombre pair</b> de l’autre.</div>
<div class="sw" data-w="cartes" data-jeu="wason" data-prevent-swipe></div>
<p class="petit">Lesquelles faut-il retourner, et seulement celles-là, pour vérifier la règle ?</p>

{{%note%}}
Faire écrire les réponses avant d’en discuter. Moins de 10 % des personnes trouvent E et 7. La plupart répondent « E » ou « E et 4 ».
{{%/note%}}

---

<h3>Et au bar ?</h3>
<p style="font-size:.7em;margin:0 0 .4em">Quatre clients. Pour chacun, on connaît l’âge ou le contenu du verre.</p>
<div class="encadre" style="font-size:.76em;margin:.2em auto .5em">Règle : si on boit de l’<b>alcool</b>, alors on a <b>plus de 18 ans</b>.</div>
<div class="sw" data-w="cartes" data-jeu="bar" data-prevent-swipe></div>
<p class="petit">Qui faut-il contrôler ?</p>

---

{{< qcm
    q=`Au bar, presque tout le monde trouve. Avec les lettres, presque personne. Quelle est la différence de logique entre les deux problèmes ?`
    a1=`la règle du bar est plus simple`
    a2=`il n’y en a aucune`
    a3=`le bar a une seule bonne réponse, les cartes plusieurs`
    bonne="2"
    expl=`Bière ↔ E, 16 ans ↔ 7, 25 ans ↔ 4, jus de fruit ↔ K. C’est le même problème : <b>si P, alors Q</b>. Seul un cas « P sans Q » le contredit. Au bar, on pense tout de suite au <b>tricheur</b> ; devant les cartes, on oublie de le chercher.` >}}

---

<h3>Deux pièges dans les cartes</h3>
<div class="cartes deux">
<div class="fragment fade-up" style="--c:#8a55f0"><b class="t"><span class="n">1</span>Biais d’appariement</b>L’énoncé parle de voyelles et de nombres pairs : on prend la voyelle et le nombre pair.</div>
<div class="fragment fade-up" style="--c:#f5489a"><b class="t"><span class="n">2</span>Biais de confirmation</b>On retourne ce qui pourrait donner raison à la règle, pas ce qui pourrait lui donner <b>tort</b>.</div>
</div>
<div class="encadre fragment fade-up" style="font-size:.76em">Mille cygnes blancs ne prouvent pas que tous les cygnes sont blancs.<br><b>Un seul cygne noir</b> prouve le contraire.</div>

---

<h3>La règle secrète</h3>
<div class="sw" data-w="triplets" data-prevent-swipe></div>

{{%note%}}
Prendre les propositions de la classe à tour de rôle, et exiger une règle écrite avant de la dévoiler. Presque tous proposent d’abord des triplets « de deux en deux ». Peter Wason, 1960.
{{%/note%}}

---

{{< qcm
    q=`Linda a 31 ans, elle est célibataire, franche et très brillante. Étudiante en philosophie, elle militait contre les discriminations. Quel est le plus probable ?`
    a1=`Linda est guichetière dans une banque`
    a2=`Linda est guichetière dans une banque et militante féministe`
    bonne="1"
    expl=`Toutes les guichetières féministes sont des guichetières : ajouter une condition ne peut que <b>réduire</b> la probabilité. Environ 85 % des personnes interrogées répondent pourtant 2, car l’histoire sonne plus vraie. Un récit détaillé convainc plus et a moins de chances d’être exact.` >}}

{{% /section %}}

---

<h3>Quel biais est à l’œuvre ?</h3>
<div class="sw" data-w="quelbiais" data-prevent-swipe></div>
<i data-part="corail" hidden></i>

---

<h3>À retenir</h3>
<div class="recap">
<div style="--c:#ff5c4d"><b>Biais cognitif</b><p>Une erreur <b>systématique</b> : tout le monde se trompe dans le même sens.</p></div>
<div style="--c:#3a5bff"><b>Percevoir</b><p>Le cerveau interprète et corrige. L’attention laisse passer un gorille.</p></div>
<div style="--c:#ff8a1f"><b>Ancrage</b><p>Le premier nombre entendu tire les estimations vers lui.</p></div>
<div style="--c:#f5489a"><b>Leurre et contraste</b><p>Une option que personne ne choisit peut changer le choix des autres.</p></div>
<div style="--c:#00b48a"><b>Cadrage</b><p>Mêmes faits, autres mots, autre décision. Perdre pèse plus que gagner.</p></div>
<div style="--c:#8a55f0"><b>Confirmation</b><p>Pour tester une idée, il faut chercher ce qui pourrait lui donner <b>tort</b>.</p></div>
</div>
<i data-part="corail" hidden></i>

---

<h3>Et une machine, a-t-elle des biais ?</h3>
<p><a class="lien" href="https://presentationssite.github.io/tes/ia/">Intelligence artificielle ▸</a> <a class="lien" href="https://upload.wikimedia.org/wikipedia/commons/1/16/The_Cognitive_Bias_Codex_%28French%29_-_John_Manoogian_III_%28jm3%29.svg" target="_blank">Carte de tous les biais</a></p>
<p><a class="lien" href="https://coursphychi.github.io/tes/vivant/ia/">↩ Retour au site</a></p>
<i data-part="corail" hidden></i>

<script src="/js/soleil/core.js?v=20261223e"></script>
<script src="/js/tes/oeil.js?v=20261223e"></script>
<script src="/js/tes/biais.js?v=20261223e"></script>
