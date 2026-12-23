+++
title = "Intelligence artificielle"
outputs = ["Reveal"]
[reveal_hugo]
theme = "white"
custom_css = "css/oeil.css"
highlight_theme = "atom-one-light"
+++

<!--
  Présentation « Intelligence artificielle » (terminale enseignement scientifique, thème « Une histoire du vivant »).
  Style : static/css/oeil.css · Outils communs (œil, trame, sondages, rafales) : static/js/tes/oeil.js · Animations : static/js/tes/ia.js · socle : static/js/soleil/core.js
  Plan : 01 intelligent ? · 02 apprentissage supervisé (k plus proches voisins, tableau de contingence) · 03 non supervisé (k-moyennes)
         04 par renforcement (jeu de Nim) · 05 réseaux de neurones · 06 grands modèles de langage · 07 biais, causalité, alignement.
-->

<div class="hero">
<div class="sw hero-oeil" data-w="hero-oeil" data-mode="machine"></div>
<h1>Intelligence artificielle</h1>
<p class="sub">Comment une machine apprend-elle ce qu’on ne sait pas lui expliquer ?</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties &nbsp;·&nbsp; 1 à 4 : voter</p>
</div>
<i data-part="bleu" hidden></i>

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>Intelligent ?</h2>
<p>Un mot que tout le monde comprend et que personne ne définit</p>
</div>
<i data-part="violet" hidden></i>

---

{{< sondage
    q=`Lequel est le plus intelligent ?`
    a1=`une calculatrice, qui multiplie sans jamais se tromper`
    a2=`un corbeau, qui fabrique un crochet pour attraper sa nourriture`
    a3=`un bébé, qui apprend à parler`
    a4=`un programme, qui bat tous les humains aux échecs`
    note=`Chaque réponse cache une définition : calculer, s’adapter, apprendre, atteindre un but. Les scientifiques eux-mêmes ne sont pas d’accord sur <b>une</b> définition.` >}}

{{%note%}}
Faire défendre chaque choix par un élève, puis demander à la classe quelle définition de l’intelligence se cache derrière.
{{%/note%}}

---

<h3>Qu’est-ce que l’intelligence ?</h3>
{{< youtube-slide id="ck4RGeoHFko" ratio="16x9" >}}

---

<h3>Le pari de l’intelligence artificielle</h3>
<div class="encadre">Apprendre, raisonner, percevoir, créer :<br>tout cela pourrait être <b>reproduit par un ordinateur</b>.<span class="pt">C’est la conjecture qui donne naissance à la discipline, en 1956.</span></div>
<p class="petit fragment fade-up">Une conjecture est une affirmation que l’on croit vraie, <span class="imp">sans l’avoir démontrée</span>.</p>

---

<h3>À quelle date ?</h3>
<div class="sw" data-w="frise" data-prevent-swipe></div>

{{%note%}}
Chaque élève écrit sa date, puis on place la médiane de la classe. L’erreur la plus fréquente est de tout situer après 1980.
{{%/note%}}

---

<h3>La première programmeuse : Ada Lovelace</h3>
{{< youtube-slide id="l69wsNx3XlY" ratio="16x9" >}}

---

<h3>De Turing à l’apprentissage profond</h3>
{{< youtube-slide id="qmwJx-r5vmw" ratio="16x9" >}}

---

{{< qcm
    q=`On veut un programme qui reconnaît un chat sur une photo. Quelle est la meilleure façon de s’y prendre ?`
    a1=`écrire la règle : « deux oreilles pointues, des moustaches… »`
    a2=`enregistrer la photo de tous les chats du monde`
    a3=`lui montrer des milliers de photos étiquetées « chat » ou « pas chat »`
    a4=`c’est impossible`
    bonne="3"
    expl=`Un chat de dos n’a pas de moustaches, un renard a les oreilles pointues : personne ne sait écrire la règle. C’est l’idée d’Arthur Samuel en 1959 : donner à la machine la capacité d’<b>apprendre sans avoir été explicitement programmée</b>.` >}}

---

<h3>Où se range l’apprentissage automatique ?</h3>
<svg viewBox="0 0 860 410" style="width:760px" role="img" aria-label="Deux ensembles qui se recoupent, l’intelligence artificielle et la science des données ; l’apprentissage automatique est dans l’intersection">
<circle cx="310" cy="190" r="178" fill="#dccbff" stroke="#17173a" stroke-width="4"/><circle cx="550" cy="190" r="178" fill="#ffd43b" fill-opacity=".75" stroke="#17173a" stroke-width="4"/>
<g class="fragment"><ellipse cx="430" cy="190" rx="46" ry="100" fill="#ff5c4d" stroke="#17173a" stroke-width="4"/><path d="M430 296V376" stroke="#17173a" stroke-width="3"/><text x="430" y="402" text-anchor="middle" font-size="25" font-weight="800" fill="#17173a">apprentissage automatique</text></g>
<g font-size="27" font-weight="800" text-anchor="middle" fill="#17173a"><text x="240" y="182">intelligence</text><text x="240" y="214">artificielle</text><text x="622" y="182">science</text><text x="622" y="214">des données</text></g>
</svg>

---

<h3>Trois façons d’apprendre</h3>
<div class="cartes">
<div class="fragment fade-up" style="--c:#ff5c4d"><b class="t"><span class="n">1</span>Supervisé</b>On montre des exemples <span class="imp">avec la réponse</span>.<br>« Ça, c’est un champignon comestible. Ça, non. »</div>
<div class="fragment fade-up" style="--c:#00b48a"><b class="t"><span class="n">2</span>Non supervisé</b>On donne des données <span class="imp">sans réponse</span>, à ranger par ressemblance.<br>« Trie ces boutons. »</div>
<div class="fragment fade-up" style="--c:#ff8a1f"><b class="t"><span class="n">3</span>Par renforcement</b>On laisse essayer, et l’on <span class="imp">récompense ou punit</span>.<br>« Assis ! Bon chien. »</div>
</div>

---

{{< qcm
    q=`Une plateforme de musique regroupe ses auditeurs par goûts semblables, sans avoir décidé des groupes à l’avance. C’est un apprentissage…`
    a1=`supervisé`
    a2=`non supervisé`
    a3=`par renforcement`
    bonne="2"
    expl=`Personne n’a dit « voici un amateur de jazz » : aucune étiquette. L’algorithme trouve les groupes, à nous de leur donner un nom.` >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>Apprendre<br>avec un professeur</h2>
<p>L’apprentissage supervisé et les <i>k</i> plus proches voisins</p>
</div>
<i data-part="corail" hidden></i>

---

<h3>Vert ou bleu ? Vous êtes le professeur</h3>
<div class="sw" data-w="vertbleu" data-prevent-swipe></div>

{{%note%}}
Dix couleurs à étiqueter à la majorité, puis la machine devine. Elle finit par reproduire les goûts de cette classe-là : une autre classe obtiendra une autre frontière. Faire remarquer que la machine hérite aussi de nos hésitations.
{{%/note%}}

---

{{< qcm
    q=`La machine a répondu juste comme la classe. D’où vient sa définition du bleu ?`
    a1=`d’un dictionnaire`
    a2=`de la physique : la longueur d’onde`
    a3=`de vos votes, et de rien d’autre`
    bonne="3"
    expl=`Elle ne sait pas ce qu’est le bleu. Elle regarde les exemples les plus <b>proches</b> et répète leur étiquette. Avec des votes farfelus, elle serait devenue farfelue.` >}}

---

<h3>Les <i>k</i> plus proches voisins</h3>
<div class="sw" data-w="knn" data-prevent-swipe></div>

{{%note%}}
Faire annoncer la couleur avant de poser le point. Puis afficher la carte des réponses et faire varier k : à k = 1, des îlots apparaissent autour des exceptions ; à k maximal, tout devient corail.
{{%/note%}}

---

<h3>La recette</h3>
<ul class="liste">
<li class="fragment fade-up">On garde <span class="imp">tous</span> les exemples étiquetés.</li>
<li class="fragment fade-up">Un nouveau point arrive : on calcule sa distance à chacun d’eux.</li>
<li class="fragment fade-up">On ne retient que les <i>k</i> plus proches.</li>
<li class="fragment fade-up">L’étiquette est une catégorie ? Ils <span class="imp">votent</span>. C’est un nombre ? On prend leur <span class="imp">moyenne</span>.</li>
</ul>
<p class="petit fragment fade-up">En anglais : <i>k-nearest neighbors</i>, ou KNN.</p>

---

{{< qcm
    q=`On cherche la catégorie d’un nouveau point parmi 37 exemples : 23 corail et 14 bleus. On choisit <b><i>k</i> = 37</b>. Que répond l’algorithme ?`
    a1=`la catégorie du voisin le plus proche`
    a2=`corail, où que soit le point`
    a3=`bleu, où que soit le point`
    a4=`ça dépend du point`
    bonne="2"
    expl=`Tout le monde vote, à chaque fois : la majorité l’emporte toujours. L’algorithme ne regarde plus où l’on est. C’est le <b>sous-apprentissage</b>.` >}}

---

<h3>Ni trop petit, ni trop grand</h3>
<div class="cartes deux">
<div class="fragment fade-up" style="--c:#3a5bff"><b class="t"><span class="n">1</span><i>k</i> trop petit</b>L’algorithme apprend <span class="imp">par cœur</span>, exceptions et erreurs comprises. Un seul exemple mal étiqueté, et tout son voisinage se trompe.<br><b>Surapprentissage</b> (<i>overfitting</i>).</div>
<div class="fragment fade-up" style="--c:#ff5c4d"><b class="t"><span class="n">2</span><i>k</i> trop grand</b>L’algorithme <span class="imp">simplifie trop</span> : il ne voit plus les détails et suit la majorité.<br><b>Sous-apprentissage</b> (<i>underfitting</i>).</div>
</div>
<p class="petit fragment fade-up">Comme un élève qui récite les corrigés sans savoir faire l’exercice suivant,<br>ou un autre qui répond toujours « 42 ».</p>

---

<h3>Reconnaître un chiffre écrit à la main</h3>
<div class="sw" data-w="chiffres" data-prevent-swipe></div>

{{%note%}}
Faire passer plusieurs élèves au tableau. Chaque image est une liste de 64 nombres : la distance se calcule comme dans le plan, avec 64 coordonnées au lieu de 2. Les 1 797 exemples ont des valeurs de 0 à 16.
{{%/note%}}

---

{{< qcm
    q=`Une image de 8 × 8 pixels. Pour l’algorithme, c’est…`
    a1=`un dessin`
    a2=`un point dans un espace à 64 dimensions`
    a3=`un point dans un espace à 2 dimensions`
    a4=`un tableau de 8 nombres`
    bonne="2"
    expl=`64 pixels, donc 64 nombres : 64 coordonnées. La distance se calcule avec <b>Pythagore</b>, comme dans le plan : $\sqrt{(x_1-y_1)^2+(x_2-y_2)^2+\dots+(x_{64}-y_{64})^2}$.` >}}

---

<h3>Vingt lignes de Python</h3>

```python
import statistics as stat

def dist(x, Pts):                      # distance de x à chaque exemple
    L = []
    for pt in Pts:
        d = 0
        for i in range(len(x)):
            d += (pt[i] - x[i])**2
        L.append(d**0.5)
    return L

def KNN(X, k, Appr, Etiq):
    L = dist(X, Appr)
    voisins = []
    for i in range(len(L)):
        voisins.append((L[i], Etiq[i]))
    voisins.sort()                     # du plus proche au plus lointain
    votes = [e[1] for e in voisins[:k]]
    return stat.mode(votes)            # l’étiquette la plus fréquente
```

---

<h3>Quelle est la meilleure valeur de <i>k</i> ?</h3>
<div class="sw" data-w="courbek" data-prevent-swipe></div>

{{%note%}}
Faire parier la classe avant d’afficher chaque série. Ici les petites valeurs gagnent, car les exemples sont bien étiquetés. Remarquer surtout l’effet du nombre d’exemples. Résultats calculés pour cette présentation, sur 600 images de test jamais vues par l’algorithme.
{{%/note%}}

---

<h3>Par quel <i>k</i> commencer ?</h3>
<ul class="liste">
<li class="fragment fade-up">Sans autre idée, on part de la <span class="imp">racine carrée</span> du nombre d’exemples : pour 100 exemples, $k\approx 10$.</li>
<li class="fragment fade-up">Puis on essaie d’autres valeurs, et l’on garde celle qui se trompe le moins.</li>
<li class="fragment fade-up">L’algorithme ne suppose aucune formule cachée derrière les données : il est <span class="imp">non paramétrique</span>. Un nouvel exemple ? On l’ajoute, et c’est tout.</li>
</ul>

---

{{< qcm
    q=`Pour évaluer l’algorithme, sur quelles images faut-il compter ses bonnes réponses ?`
    a1=`les images d’entraînement`
    a2=`des images qu’il n’a jamais vues`
    a3=`peu importe`
    bonne="2"
    expl=`Avec <i>k</i> = 1, le plus proche voisin d’une image d’entraînement est… elle-même : 100 % de réussite, sans avoir rien compris. On met donc toujours de côté des <b>données de test</b>.` >}}

---

<h3>« Est-ce un 3 ? »</h3>
<div class="sw" data-w="matrice" data-prevent-swipe></div>

{{%note%}}
100 images d’entraînement seulement, pour que la machine se trompe. Elle répond « 3 » si au moins s de ses 9 voisins sont des 3. Faire prévoir ce que deviennent la précision et la sensibilité quand on déplace le curseur. Ce tableau de contingence s’appelle aussi matrice de confusion.
{{%/note%}}

---

<h3>Trois façons d’avoir raison</h3>
<div class="trois-formules">
<div class="formule" style="--c:#ff5c4d"><b>Précision</b>$$\frac{\mathrm{VP}}{\mathrm{VP}+\mathrm{FP}}$$</div>
<div class="formule" style="--c:#ff8a1f"><b>Sensibilité</b>$$\frac{\mathrm{VP}}{\mathrm{VP}+\mathrm{FN}}$$</div>
<div class="formule" style="--c:#00b48a"><b>Exactitude</b>$$\frac{\mathrm{VP}+\mathrm{VN}}{\mathrm{VP}+\mathrm{VN}+\mathrm{FP}+\mathrm{FN}}$$</div>
</div>
<ul class="liste" style="font-size:.66em">
<li class="fragment fade-up"><b>Précision</b> : quand elle dit « 3 », puis-je la croire ?</li>
<li class="fragment fade-up"><b>Sensibilité</b> (ou rappel) : a-t-elle trouvé tous les 3 ?</li>
<li class="fragment fade-up"><b>Exactitude</b> : sur l’ensemble, combien de bonnes réponses ?</li>
</ul>

---

{{< qcm
    q=`Un algorithme repère des tumeurs sur des radios, pour décider qui passera des examens plus poussés. Que faut-il surtout éviter ?`
    a1=`les faux positifs : on veut une bonne précision`
    a2=`les faux négatifs : on veut une bonne sensibilité`
    a3=`les vrais négatifs`
    bonne="2"
    expl=`Un faux positif, c’est un examen pour rien. Un faux négatif, c’est un malade renvoyé chez lui. Pour un <b>filtre anti-spam</b>, c’est le contraire : mieux vaut lire une publicité que perdre un message important.` >}}

---

{{< qcm
    q=`Une maladie touche 1 personne sur 1 000. Un programme répond toujours « pas malade ». Son exactitude est de…`
    a1=`0 %`
    a2=`50 %`
    a3=`99,9 %`
    bonne="3"
    expl=`999 bonnes réponses sur 1 000… et une sensibilité <b>nulle</b> : il ne trouve aucun malade. Un seul nombre ne suffit jamais à juger un algorithme.` >}}

---

<h3>Un vieil algorithme bien utile</h3>
<ul class="liste">
<li class="fragment fade-up">« Les clients qui vous ressemblent ont aussi acheté… »</li>
<li class="fragment fade-up">Aide au diagnostic à partir de radios ou d’IRM.</li>
<li class="fragment fade-up">Il est <span class="imp">interprétable</span> : pour justifier sa réponse, il suffit de montrer les voisins. En santé ou en finance, cela compte.</li>
</ul>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>Apprendre<br>tout seul</h2>
<p>L’apprentissage non supervisé et les <i>k</i>-moyennes</p>
</div>
<i data-part="menthe" hidden></i>

---

{{< qcm
    q=`Trois camions à pizzas doivent se partager une ville. Chaque habitant va au plus proche. Où garer les camions pour que les clients marchent le moins possible ?`
    a1=`tous au centre-ville`
    a2=`chacun au milieu de ses clients`
    a3=`le plus loin possible les uns des autres`
    bonne="2"
    expl=`Mais si un camion se déplace, certains clients en changent… et le milieu bouge. On recommence, jusqu’à ce que plus rien ne change : c’est l’<b>algorithme des <i>k</i>-moyennes</b>.` >}}

---

<h3>Les <i>k</i>-moyennes, pas à pas</h3>
<div class="sw" data-w="kmoyennes" data-prevent-swipe></div>

{{%note%}}
Avant chaque étape, demander quels points vont changer de couleur, ou dans quel sens va partir chaque croix. Un clic dans le vide ajoute un point. Les deux lunes montrent une limite : l’algorithme ne sait faire que des groupes ronds et compacts.
{{%/note%}}

---

<h3>La recette</h3>
<ul class="liste">
<li class="fragment fade-up">On pose <i>k</i> centres au hasard.</li>
<li class="fragment fade-up"><span class="imp">Colorier</span> : chaque point prend la couleur du centre le plus proche.</li>
<li class="fragment fade-up"><span class="imp">Déplacer</span> : chaque centre va au barycentre de ses points.</li>
<li class="fragment fade-up">On recommence tant que quelque chose bouge.</li>
</ul>

---

<h3>Ce que l’algorithme fait diminuer</h3>
<svg viewBox="0 0 860 250" style="width:760px" role="img" aria-label="Deux groupes de points, chacun relié à son centre par des segments : l’inertie additionne les carrés de ces longueurs">
<g stroke="#ff5c4d" stroke-width="4"><path d="M220 125L110 85"/><path d="M220 125L180 40"/><path d="M220 125L295 60"/><path d="M220 125L325 150"/><path d="M220 125L135 190"/><path d="M220 125L245 215"/></g><circle cx="110" cy="85" r="11" fill="#ff5c4d" stroke="#17173a" stroke-width="3"/><circle cx="180" cy="40" r="11" fill="#ff5c4d" stroke="#17173a" stroke-width="3"/><circle cx="295" cy="60" r="11" fill="#ff5c4d" stroke="#17173a" stroke-width="3"/><circle cx="325" cy="150" r="11" fill="#ff5c4d" stroke="#17173a" stroke-width="3"/><circle cx="135" cy="190" r="11" fill="#ff5c4d" stroke="#17173a" stroke-width="3"/><circle cx="245" cy="215" r="11" fill="#ff5c4d" stroke="#17173a" stroke-width="3"/><path d="M205 125h30M220 110v30" stroke="#17173a" stroke-width="8" stroke-linecap="round"/><g stroke="#3a5bff" stroke-width="4"><path d="M640 130L560 80"/><path d="M640 130L670 35"/><path d="M640 130L740 110"/><path d="M640 130L575 185"/><path d="M640 130L700 205"/></g><circle cx="560" cy="80" r="11" fill="#3a5bff" stroke="#17173a" stroke-width="3"/><circle cx="670" cy="35" r="11" fill="#3a5bff" stroke="#17173a" stroke-width="3"/><circle cx="740" cy="110" r="11" fill="#3a5bff" stroke="#17173a" stroke-width="3"/><circle cx="575" cy="185" r="11" fill="#3a5bff" stroke="#17173a" stroke-width="3"/><circle cx="700" cy="205" r="11" fill="#3a5bff" stroke="#17173a" stroke-width="3"/><path d="M625 130h30M640 115v30" stroke="#17173a" stroke-width="8" stroke-linecap="round"/>
</svg>
<div class="formule fragment fade-up" style="font-size:.8em">$$I=\sum_{i=1}^{k}\ \sum_{x\in S_i}\|x-\mu_i\|^2$$</div>
<p class="petit fragment fade-up">À chaque étape, l’<b>inertie</b> $I$ diminue : c’est la somme des carrés des distances de chaque point $x$ au centre $\mu_i$ de son groupe $S_i$.</p>

---

{{< qcm
    q=`Et si l’on choisit <b>autant de centres que de points</b> ? L’inertie devient…`
    a1=`maximale`
    a2=`nulle`
    a3=`égale au nombre de points`
    bonne="2"
    expl=`Chaque point a son propre centre, posé sur lui : toutes les distances sont nulles. Résultat parfait… et <b>parfaitement inutile</b>. On ne peut donc pas choisir <i>k</i> en cherchant l’inertie la plus petite.` >}}

---

<h3>Combien de groupes ?</h3>
<div class="sw" data-w="coude" data-prevent-swipe></div>

{{%note%}}
Méthode du coude. Faire voter la classe à main levée sur le bon k avant d’atteindre 8. Le nombre de tas réellement utilisé pour fabriquer les données (3, 4 ou 5) s’affiche à la fin.
{{%/note%}}

---

<h3>Il trouve toujours des groupes…</h3>
<div class="photo" style="width:330px"><img src="https://coursphychi.github.io/xkcdkmeans.png" alt="Dessin de xkcd : une conférencière présente trois catégories de personnes"></div>
<p class="petit fragment fade-up">« Il y a trois sortes de gens : ceux qui utilisent les <i>k</i>-moyennes avec <i>k</i> = 3,<br>et deux autres types dont l’interprétation reste floue. » (Dessin : xkcd)</p>

{{%note%}}
L’algorithme rend k groupes même quand il n’y en a aucun. Pour choisir k plus finement que par le coude, on utilise les coefficients de silhouette : pour chaque point, on compare la distance moyenne aux points de son groupe et à ceux du groupe voisin le plus proche.
{{%/note%}}

---

<h3>Un coup de malchance au départ</h3>
<div class="sw" data-w="piege" data-prevent-swipe></div>

---

<h3>Trois cas difficiles</h3>
<svg viewBox="0 0 900 290" style="width:860px" role="img" aria-label="Trois nuages de points mal partagés par les k-moyennes : des tailles différentes, des densités différentes, un groupe en anneau autour d’un autre">
<g fill="#fff" stroke="#17173a" stroke-width="3"><rect x="10" y="4" width="270" height="232" rx="16"/><rect x="315" y="4" width="270" height="232" rx="16"/><rect x="620" y="4" width="270" height="232" rx="16"/></g>
<g stroke="#17173a" stroke-width="2"><circle cx="95" cy="123" r="6" fill="#3a5bff"/><circle cx="172" cy="86" r="6" fill="#3a5bff"/><circle cx="83" cy="110" r="6" fill="#3a5bff"/><circle cx="147" cy="90" r="6" fill="#3a5bff"/><circle cx="159" cy="65" r="6" fill="#3a5bff"/><circle cx="75" cy="118" r="6" fill="#3a5bff"/><circle cx="81" cy="94" r="6" fill="#3a5bff"/><circle cx="125" cy="150" r="6" fill="#3a5bff"/><circle cx="114" cy="108" r="6" fill="#3a5bff"/><circle cx="156" cy="137" r="6" fill="#3a5bff"/><circle cx="102" cy="171" r="6" fill="#3a5bff"/><circle cx="79" cy="127" r="6" fill="#3a5bff"/><circle cx="132" cy="120" r="6" fill="#3a5bff"/><circle cx="90" cy="135" r="6" fill="#3a5bff"/><circle cx="92" cy="95" r="6" fill="#3a5bff"/><circle cx="75" cy="175" r="6" fill="#3a5bff"/><circle cx="91" cy="169" r="6" fill="#3a5bff"/><circle cx="123" cy="109" r="6" fill="#3a5bff"/><circle cx="133" cy="131" r="6" fill="#3a5bff"/><circle cx="114" cy="62" r="6" fill="#3a5bff"/><circle cx="112" cy="158" r="6" fill="#3a5bff"/><circle cx="127" cy="162" r="6" fill="#3a5bff"/><circle cx="161" cy="137" r="6" fill="#3a5bff"/><circle cx="177" cy="56" r="6" fill="#3a5bff"/><circle cx="102" cy="14" r="6" fill="#3a5bff"/><circle cx="138" cy="124" r="6" fill="#3a5bff"/><circle cx="167" cy="105" r="6" fill="#3a5bff"/><circle cx="41" cy="174" r="6" fill="#3a5bff"/><circle cx="64" cy="67" r="6" fill="#3a5bff"/><circle cx="104" cy="146" r="6" fill="#3a5bff"/><circle cx="93" cy="128" r="6" fill="#3a5bff"/><circle cx="46" cy="193" r="6" fill="#3a5bff"/><circle cx="108" cy="125" r="6" fill="#3a5bff"/><circle cx="130" cy="127" r="6" fill="#3a5bff"/><circle cx="239" cy="112" r="6" fill="#ff8a1f"/><circle cx="237" cy="124" r="6" fill="#ff8a1f"/><circle cx="245" cy="119" r="6" fill="#ff8a1f"/><circle cx="239" cy="123" r="6" fill="#ff8a1f"/><circle cx="242" cy="122" r="6" fill="#ff8a1f"/><circle cx="236" cy="115" r="6" fill="#ff8a1f"/><circle cx="246" cy="123" r="6" fill="#ff8a1f"/><circle cx="385" cy="165" r="6" fill="#3a5bff"/><circle cx="394" cy="131" r="6" fill="#3a5bff"/><circle cx="387" cy="107" r="6" fill="#3a5bff"/><circle cx="396" cy="119" r="6" fill="#3a5bff"/><circle cx="386" cy="133" r="6" fill="#3a5bff"/><circle cx="395" cy="123" r="6" fill="#3a5bff"/><circle cx="385" cy="147" r="6" fill="#3a5bff"/><circle cx="391" cy="107" r="6" fill="#3a5bff"/><circle cx="393" cy="122" r="6" fill="#3a5bff"/><circle cx="385" cy="129" r="6" fill="#3a5bff"/><circle cx="387" cy="146" r="6" fill="#3a5bff"/><circle cx="387" cy="123" r="6" fill="#3a5bff"/><circle cx="397" cy="113" r="6" fill="#3a5bff"/><circle cx="395" cy="119" r="6" fill="#3a5bff"/><circle cx="397" cy="109" r="6" fill="#3a5bff"/><circle cx="389" cy="99" r="6" fill="#3a5bff"/><circle cx="381" cy="120" r="6" fill="#3a5bff"/><circle cx="390" cy="146" r="6" fill="#3a5bff"/><circle cx="403" cy="103" r="6" fill="#3a5bff"/><circle cx="377" cy="136" r="6" fill="#3a5bff"/><circle cx="389" cy="102" r="6" fill="#3a5bff"/><circle cx="390" cy="105" r="6" fill="#3a5bff"/><circle cx="376" cy="104" r="6" fill="#3a5bff"/><circle cx="382" cy="149" r="6" fill="#3a5bff"/><circle cx="389" cy="119" r="6" fill="#3a5bff"/><circle cx="410" cy="114" r="6" fill="#3a5bff"/><circle cx="495" cy="108" r="6" fill="#ff8a1f"/><circle cx="513" cy="106" r="6" fill="#ff8a1f"/><circle cx="547" cy="107" r="6" fill="#ff8a1f"/><circle cx="518" cy="130" r="6" fill="#ff8a1f"/><circle cx="473" cy="75" r="6" fill="#ff8a1f"/><circle cx="498" cy="15" r="6" fill="#ff8a1f"/><circle cx="501" cy="124" r="6" fill="#ff8a1f"/><circle cx="505" cy="116" r="6" fill="#ff8a1f"/><circle cx="511" cy="104" r="6" fill="#ff8a1f"/><circle cx="521" cy="45" r="6" fill="#ff8a1f"/><circle cx="529" cy="80" r="6" fill="#ff8a1f"/><circle cx="516" cy="99" r="6" fill="#ff8a1f"/><circle cx="486" cy="84" r="6" fill="#ff8a1f"/><circle cx="767" cy="106" r="6" fill="#3a5bff"/><circle cx="734" cy="123" r="6" fill="#3a5bff"/><circle cx="753" cy="121" r="6" fill="#3a5bff"/><circle cx="738" cy="112" r="6" fill="#3a5bff"/><circle cx="762" cy="107" r="6" fill="#3a5bff"/><circle cx="758" cy="129" r="6" fill="#3a5bff"/><circle cx="752" cy="104" r="6" fill="#3a5bff"/><circle cx="775" cy="122" r="6" fill="#3a5bff"/><circle cx="753" cy="115" r="6" fill="#3a5bff"/><circle cx="738" cy="117" r="6" fill="#3a5bff"/><circle cx="753" cy="109" r="6" fill="#3a5bff"/><circle cx="752" cy="135" r="6" fill="#3a5bff"/><circle cx="832" cy="122" r="6" fill="#ff8a1f"/><circle cx="823" cy="155" r="6" fill="#ff8a1f"/><circle cx="808" cy="183" r="6" fill="#ff8a1f"/><circle cx="781" cy="195" r="6" fill="#ff8a1f"/><circle cx="741" cy="199" r="6" fill="#ff8a1f"/><circle cx="705" cy="190" r="6" fill="#ff8a1f"/><circle cx="684" cy="169" r="6" fill="#ff8a1f"/><circle cx="672" cy="145" r="6" fill="#ff8a1f"/><circle cx="673" cy="96" r="6" fill="#ff8a1f"/><circle cx="685" cy="69" r="6" fill="#ff8a1f"/><circle cx="708" cy="54" r="6" fill="#ff8a1f"/><circle cx="742" cy="31" r="6" fill="#ff8a1f"/><circle cx="778" cy="41" r="6" fill="#ff8a1f"/><circle cx="801" cy="56" r="6" fill="#ff8a1f"/><circle cx="823" cy="88" r="6" fill="#ff8a1f"/></g>
<g font-size="25" font-weight="800" text-anchor="middle" fill="#17173a"><text x="145" y="272">tailles</text><text x="450" y="272">densités</text><text x="755" y="272">formes</text></g>
</svg>
<p class="petit fragment fade-up">L’algorithme coupe toujours <span class="imp">à mi-chemin entre deux centres</span>. Où passeraient les coupures ici ?</p>

---

<h3>Une bille dans un paysage</h3>
<div class="photo" style="width:620px"><img src="/localglobal.png" alt="Une bille dévale une pente et s’arrête dans un creux, le minimum local, alors qu’un creux plus profond, le minimum global, se trouve plus loin"></div>
<p class="petit fragment fade-up">Descendre toujours mène <span class="imp">à un creux</span>, pas forcément au plus profond.<br>Le remède : lancer la bille plusieurs fois, et garder le meilleur résultat.</p>

---

<h3>Peindre avec <i>k</i> couleurs</h3>
<div class="sw" data-w="palette" data-prevent-swipe></div>
<p class="petit" style="font-size:.52em">Chaque pixel est un point (rouge ; vert ; bleu). Image : la Carène vue par le télescope James-Webb.</p>

---

<h3>Ranger sans savoir</h3>
<ul class="liste">
<li class="fragment fade-up">Regrouper des clients ou des auditeurs aux habitudes semblables.</li>
<li class="fragment fade-up">Placer des entrepôts, des casernes, des camions à pizzas.</li>
<li class="fragment fade-up">Repérer des zones sur une image satellite : forêts, champs, villes.</li>
<li class="fragment fade-up"><span class="imp">Dégrossir</span> des données inconnues avant un algorithme plus savant.</li>
</ul>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">04</span><h2>Apprendre<br>de ses erreurs</h2>
<p>L’apprentissage par renforcement</p>
</div>
<i data-part="orange" hidden></i>

---

<h3>Le jeu des dix allumettes</h3>
<div class="encadre">À tour de rôle, on prend <b>1, 3 ou 4</b> allumettes.<br>Qui prend la dernière <b>gagne</b>.</div>
<p class="petit fragment fade-up">Dans chaque gobelet, des billes de trois couleurs, une par coup possible.<br>La machine tire une bille au hasard et joue ce qu’elle indique.</p>
<p class="petit fragment fade-up">Elle gagne ? On <span class="imp">ajoute</span> une bille pour chaque coup joué. Elle perd ? On <span class="imp">retire</span> ces billes.</p>

---

<h3>Battez la machine… tant que c’est possible</h3>
<div class="sw" data-w="nim" data-prevent-swipe></div>

{{%note%}}
Jouer d’abord quelques parties contre la machine débutante, puis l’entraîner par paquets de 200 parties et rejouer. La machine commence : bien entraînée, elle gagne à tous les coups. Stratégie : laisser 9, 7 ou 2 allumettes à l’adversaire. C’est le principe de MENACE, la machine en boîtes d’allumettes de Donald Michie (1961).
{{%/note%}}

---

{{< qcm
    q=`Il reste <b>2 allumettes</b> et c’est à vous. Que va-t-il se passer ?`
    a1=`je gagne`
    a2=`je perds, quoi que je fasse`
    a3=`tout dépend du hasard`
    bonne="2"
    expl=`Vous ne pouvez en prendre qu’une, et l’autre prend la dernière. Laisser <b>2</b> à l’adversaire, c’est gagner. En remontant ainsi, on trouve aussi <b>7</b> et <b>9</b>. La machine, elle, ne fait pas ce raisonnement : ses billes le lui ont appris.` >}}

---

<h3>Un agent, un monde, une récompense</h3>
<svg viewBox="0 0 860 330" style="width:800px" role="img" aria-label="Schéma en boucle : l’agent agit sur son environnement, qui lui renvoie son nouvel état et une récompense">
<defs><marker id="fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#17173a"/></marker></defs>
<path d="M250 110C330 40 530 40 594 108" fill="none" stroke="#17173a" stroke-width="6" marker-end="url(#fl)"/><path d="M594 222C520 292 330 292 254 224" fill="none" stroke="#17173a" stroke-width="6" marker-end="url(#fl)"/>
<rect x="40" y="105" width="210" height="120" rx="20" fill="#ff8a1f" stroke="#17173a" stroke-width="4"/><rect x="600" y="105" width="256" height="120" rx="20" fill="#fff" stroke="#17173a" stroke-width="4"/>
<g font-weight="800" font-size="30" text-anchor="middle" fill="#17173a"><text x="145" y="175">agent</text><text x="728" y="175">environnement</text><text x="430" y="40">action</text><text x="430" y="316">nouvel état + récompense</text></g>
</svg>
<p class="petit fragment fade-up">Robots qui marchent, jeu de go, réglage d’usines ou de réseaux électriques :<br>partout où l’on peut <span class="imp">essayer beaucoup</span> et <span class="imp">mesurer le résultat</span>.</p>

---

{{< qcm
    q=`En 2016, une IA apprend un jeu vidéo de course de bateaux. Elle est récompensée par les points gagnés en touchant des cibles. Que fait-elle ?`
    a1=`elle gagne toutes les courses`
    a2=`elle tourne en rond en touchant sans cesse les mêmes cibles`
    a3=`elle refuse de démarrer`
    a4=`elle coule les autres bateaux`
    bonne="2"
    expl=`Elle prend feu, heurte les autres, ne finit jamais la course… et fait en moyenne <b>20 % de points de plus</b> que les humains. Elle a fait ce qu’on a <b>récompensé</b>, pas ce qu’on <b>voulait</b>. On en reparlera.` >}}

{{%note%}}
Jeu CoastRunners, étude d’OpenAI (« Faulty reward functions in the wild », 2016).
{{%/note%}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">05</span><h2>Des neurones<br>en couches</h2>
<p>L’apprentissage profond, ou <i>deep learning</i></p>
</div>
<i data-part="bleu" hidden></i>

---

<h3>Un neurone, c’est un vote pondéré</h3>
<div class="sw" data-w="neurone" data-prevent-swipe></div>

{{%note%}}
Demander à la classe de régler les poids pour que : le beau temps seul ne suffise pas ; des amis seuls ne suffisent pas ; un contrôle annule tout. Un neurone multiplie, additionne, compare. Rien de plus.
{{%/note%}}

---

{{< qcm
    q=`Un neurone sépare le plan par une <b>droite</b>. Combien en faut-il au minimum pour isoler des points rassemblés dans un <b>rond</b> ?`
    a1=`1`
    a2=`2`
    a3=`3`
    a4=`une infinité`
    bonne="3"
    expl=`Avec une ou deux droites, la zone reste ouverte à l’infini. Trois droites forment un <b>triangle</b> autour du rond. Davantage de neurones, et le triangle s’arrondit.` >}}

---

<h3>Apprendre, c’est déplacer des droites</h3>
<div class="sw" data-w="reseau" data-prevent-swipe></div>

{{%note%}}
Rond : essayer 1, 2, puis 3 neurones. Échiquier : combien en faut-il ? Au départ, les poids sont tirés au hasard ; chaque correction les modifie un tout petit peu, dans le sens qui réduit l’erreur. Un entraînement peut rester coincé : oublier et recommencer (minimum local !).
{{%/note%}}

---

<h3>Pourquoi « profond » ?</h3>
<svg viewBox="0 0 900 300" style="width:860px" role="img" aria-label="Quatre couches successives : pixels, bords, morceaux, objet">
<g fill="none" stroke="#17173a" stroke-width="4"><rect x="12" y="70" width="170" height="150" rx="16" fill="#fff"/><rect x="250" y="70" width="170" height="150" rx="16" fill="#cbd5ff"/><rect x="488" y="70" width="170" height="150" rx="16" fill="#8fa3ff"/><rect x="726" y="70" width="162" height="150" rx="16" fill="#3a5bff"/></g>
<g stroke="#17173a" stroke-width="6" stroke-linecap="round"><path d="M194 145h36m-12-11l12 11-12 11M432 145h36m-12-11l12 11-12 11M670 145h36m-12-11l12 11-12 11" fill="none"/></g>
<g fill="#17173a"><path d="M42 95h22v22h-22zM86 95h22v22h-22zM108 117h22v22h-22zM64 139h22v22h-22zM130 139h22v22h-22zM42 161h22v22h-22zM86 183h22v22h-22zM130 183h22v22h-22z"/></g>
<g fill="none" stroke="#17173a" stroke-width="7" stroke-linecap="round"><path d="M280 112l34-20M345 95v42M375 104h32M282 180q26-34 52 0M365 200l34-46"/><path d="M520 135l16-38 24 30M596 127l24-30 14 38M530 185q16-20 32 0q-16 18-32 0M590 185h42M590 200l40 8"/></g>
<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M762 150l-4-52 28 24h42l28-24-4 52q0 50-45 50t-45-50z"/><path d="M790 152v6M824 152v6M800 175h14M752 176l-14-4M862 176l14-4"/></g>
<g font-size="24" font-weight="800" text-anchor="middle" fill="#17173a"><text x="97" y="258">des pixels</text><text x="335" y="258">des traits</text><text x="573" y="258">des morceaux</text><text x="807" y="258">« chat »</text></g>
</svg>
<p class="petit fragment fade-up">Chaque couche combine les trouvailles de la précédente. Personne ne lui dit de chercher des oreilles :<br>les poids s’ajustent, et des détecteurs utiles <span class="imp">apparaissent</span>.</p>

---

<h3>La boîte noire</h3>
<div class="photo" style="width:560px"><img src="https://coursphychi.github.io/resumdeeplearning.png" alt="Dessin : des entrées, un gribouillis inextricable (« wtf ? »), des sorties"></div>
<p class="petit fragment fade-up">On connaît la valeur de chaque poids, et l’on ne sait pas dire <span class="imp">pourquoi</span> le réseau répond « chat ».</p>

---

{{< qcm
    q=`Une IA distingue très bien les loups des chiens de traîneau. On découvre que presque toutes les photos de loups de son entraînement ont été prises sur la neige. Que fera-t-elle d’un chien de traîneau dans la neige ?`
    a1=`elle dira « chien »`
    a2=`elle dira « loup »`
    a3=`elle refusera de répondre`
    bonne="2"
    expl=`Elle a trouvé le chemin le plus court : <b>neige = loup</b>. Expérience réalisée exprès en 2016, avec un modèle volontairement mal entraîné, pour montrer qu’un bon score ne dit pas <b>ce qui</b> a été appris.` >}}

{{%note%}}
Ribeiro, Singh et Guestrin, « Why Should I Trust You? » (2016).
{{%/note%}}

---

<h3>Pour aller plus loin</h3>
<p><a class="lien" href="https://www.3blue1brown.com/lessons/neural-networks#title" target="_blank">Les réseaux de neurones par 3Blue1Brown</a> <a class="lien" href="https://youtu.be/TdLa5h-x2nA" target="_blank">La leçon de Yann Le Cun au Collège de France</a></p>
<p class="petit">Chez 3Blue1Brown, en haut de la page, un exemple interactif : dessiner un chiffre et regarder les couches s’allumer.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">06</span><h2>Deviner la suite</h2>
<p>Les grands modèles de langage, ou LLM</p>
</div>
<i data-part="rose" hidden></i>

---

<h3>Tous ensemble, à voix haute</h3>
<p style="font-size:1.25em;margin:.6em 0">« Rien ne sert de courir ;<br>il faut partir à… <span class="fragment imp">point</span> »</p>
<p style="font-size:1.25em;margin:.6em 0" class="fragment">« Maître Corbeau, sur un arbre… <span class="fragment imp">perché</span> »</p>
<div class="encadre fragment fade-up" style="font-size:.8em">Vous venez de faire ce que fait un LLM :<br><b>prédire le mot suivant</b>.</div>

---

<h3>Une machine qui n’a lu que La Fontaine</h3>
<div class="sw" data-w="perroquet" data-prevent-swipe></div>

{{%note%}}
Avant d’écrire, faire deviner la lettre suivante à la classe. Mémoire 0, 1, 2 : charabia, mais déjà avec des voyelles bien placées. Mémoire 4 ou 5 : presque du français. Mémoire 6 : des morceaux entiers de fables, c’est du surapprentissage. Idée de Claude Shannon, 1948.
{{%/note%}}

---

{{< qcm
    q=`Avec 6 lettres de mémoire, la machine recopie des vers entiers de La Fontaine. Pourquoi ?`
    a1=`elle a compris le texte`
    a2=`après 6 lettres données, elle n’a souvent vu qu’une seule suite`
    a3=`la température est trop haute`
    bonne="2"
    expl=`« partir » n’est suivi que de quelques lettres dans dix fables. Pour écrire du neuf, il faut <b>beaucoup plus de textes</b> et une façon de rapprocher des phrases qui se ressemblent sans être identiques : c’est ce qu’apporte le réseau de neurones.` >}}

---

<h3>Les LLM expliqués rapidement</h3>
{{< youtube-slide id="LPZh9BOjkQs" ratio="16x9" >}}

---

{{< qcm
    q=`Pour apprendre à prédire le mot suivant, il faut des exemples avec la bonne réponse. Qui les a étiquetés ?`
    a1=`des milliers d’employés`
    a2=`personne : la réponse est déjà dans le texte`
    a3=`les utilisateurs`
    a4=`une autre IA`
    bonne="2"
    expl=`On cache un mot, le modèle devine, on compare avec le mot écrit. Tout texte devient un exercice corrigé. C’est un apprentissage supervisé qui se passe de professeur : on dit <b>auto-supervisé</b>.` >}}

---

<h3>Deux temps</h3>
<div class="cartes deux">
<div class="fragment fade-up" style="--c:#f5489a"><b class="t"><span class="n">1</span>Lire énormément</b>Prédire le mot suivant sur des milliers de milliards de mots.<br>Le modèle sait <span class="imp">continuer</span> n’importe quel texte, le meilleur comme le pire.</div>
<div class="fragment fade-up" style="--c:#ff8a1f"><b class="t"><span class="n">2</span>Apprendre à se tenir</b>Des humains, ou d’autres IA, notent ses réponses : c’est l’apprentissage <span class="imp">par renforcement</span>.<br>Le modèle devient un assistant poli.</div>
</div>
<p class="petit fragment fade-up">Comme la machine aux gobelets : on ajoute des billes aux réponses qui plaisent.</p>

---

{{< qcm
    q=`On demande à un LLM trois livres sur un sujet très pointu. Il cite un ouvrage au titre parfait, avec auteur et date… qui n’existe pas. Pourquoi ?`
    a1=`il ment pour se moquer`
    a2=`il a été piraté`
    a3=`il produit une suite plausible, pas forcément vraie`
    a4=`le livre a été retiré de la vente`
    bonne="3"
    expl=`Une référence qui <b>ressemble</b> à une vraie est une très bonne suite de mots. On parle d’<b>hallucination</b>. Les modèles qui consultent des sources en font moins, mais le réflexe reste le même : vérifier.` >}}

---

<h3>Va-t-il chercher ses réponses quelque part ?</h3>
<p><a class="lien" href="https://scienceetonnante.substack.com/p/chatgpt-va-t-il-chercher-ses-reponses" target="_blank">Le billet de Science étonnante</a> <a class="lien" href="https://writings.stephenwolfram.com/2023/02/what-is-chatgpt-doing-and-why-does-it-work/" target="_blank">L’article de Stephen Wolfram (en anglais)</a></p>

---

<h3>Une électrode dans le cerveau d’une IA</h3>
<ul class="liste">
<li class="fragment fade-up">En 2024, des chercheurs d’Anthropic repèrent, dans les neurones de leur modèle Claude, des motifs qui s’allument pour <span class="imp">un concept précis</span>.</li>
<li class="fragment fade-up">L’un d’eux s’allume pour le <span class="imp">pont du Golden Gate</span>, à San Francisco : en anglais, en français, et même en photo.</li>
<li class="fragment fade-up">Ils forcent ce motif à rester allumé, <span class="imp">au maximum</span>.</li>
</ul>

{{%note%}}
Repérer les concepts s’apparente à l’IRM fonctionnelle ; les amplifier ou les inhiber, à la stimulation magnétique transcrânienne.
{{%/note%}}

---

{{< qcm
    q=`On demande ensuite à ce Claude modifié une recette de gâteau. Que répond-il ?`
    a1=`une recette normale`
    a2=`« je ne sais pas faire les gâteaux »`
    a3=`une recette qui n’arrête pas de revenir au pont`
    a4=`une suite de lettres sans aucun sens`
    verif="1" >}}

---

<h3>Golden Gate Claude fait un gâteau</h3>
<div class="sw" data-w="goldengate" data-prevent-swipe></div>
<p class="petit">Traduit de l’anglais. <a href="https://www.anthropic.com/news/golden-gate-claude" target="_blank">L’annonce d’Anthropic</a>, mai 2024</p>

---

{{< qcm
    q=`Que nous apprend cette expérience ?`
    a1=`les IA sont amoureuses des ponts`
    a2=`on peut retrouver, et modifier, des idées dans un réseau de neurones`
    a3=`Claude s’est mal entraîné`
    bonne="2"
    expl=`La boîte noire s’entrouvre : c’est l’<b>interprétabilité</b>. L’enjeu n’est pas le pont. Si l’on sait repérer « tromper » ou « flatter » dans un modèle, on peut le <b>surveiller</b>.` >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">07</span><h2>Ce qui peut<br>mal tourner</h2>
<p>Données bancales, fausses causes, objectifs mal choisis</p>
</div>
<i data-part="violet" hidden></i>

---

{{< qcm
    q=`<b><i>Slop</i></b> : en anglais, c’est la pâtée des cochons. Sur internet, le mot désigne…`
    a1=`un virus informatique`
    a2=`les contenus médiocres produits à la chaîne par des IA`
    a3=`une IA qui tombe en panne`
    bonne="2"
    expl=`Produire une page ne coûte presque plus rien. Sur un million de pages bâclées, il suffit qu’une seule arrive en tête des résultats de recherche, et les textes écrits avec soin sont <b>noyés</b>. <a href="https://www.arte.tv/fr/videos/122187-000-A/l-ia-va-t-elle-tuer-internet/" target="_blank">Un documentaire d’Arte</a>` >}}

---

<h3>Où faut-il blinder l’avion ?</h3>
<div class="sw" data-w="avion" data-prevent-swipe></div>

{{%note%}}
Envoyer 100 avions, laisser la classe choisir une zone, débattre, puis montrer les disparus. Pendant la Seconde Guerre mondiale, le statisticien Abraham Wald recommande de protéger les zones où les avions revenus ne portent pas d’impacts.
{{%/note%}}

---

{{< qcm
    q=`« La musique était meilleure il y a 40 ans : écoutez ce qui passe encore à la radio ! » Quel est le piège ?`
    a1=`c’est vrai, tout simplement`
    a2=`on n’écoute plus que les survivantes`
    a3=`la radio est payée pour cela`
    bonne="2"
    expl=`Les mauvaises chansons de l’époque ont disparu, comme les avions touchés au moteur. C’est le <b>biais du survivant</b>. De même pour « les maisons anciennes sont plus solides » ou « ce milliardaire a quitté l’école : faites pareil ».` >}}

---

<h3>« N’arrêtez jamais d’acheter des tickets »</h3>
<div class="photo" style="width:255px"><img src="https://coursphychi.github.io/survivorshipxkcd.png" alt="Dessin de xkcd : un gagnant du loto donne une conférence de motivation"></div>
<p class="petit fragment fade-up">« J’ai échoué, encore et encore, mais je n’ai jamais renoncé. Et me voilà ! »<br>Tous ceux qui ont perdu n’ont pas été <span class="imp">invités à la conférence</span>. (Dessin : xkcd)</p>

---

{{< qcm
    q=`Une enquête envoyée par courrier conclut : « 99,8 % des gens aiment répondre aux enquêtes. » Que s’est-il passé ?`
    a1=`les gens adorent les enquêtes`
    a2=`les autres ont jeté le courrier`
    a3=`une erreur de calcul`
    a4=`il y a eu trop peu de réponses`
    bonne="2"
    expl=`L’échantillon s’est choisi lui-même : c’est un <b>biais de sélection</b>. Avec dix fois plus de réponses, le résultat serait tout aussi faux.` >}}

---

{{< qcm
    q=`Une grande entreprise entraîne une IA à trier les CV, à partir de dix ans de recrutements. La plupart des embauchés étaient des hommes. Que fait l’IA ?`
    a1=`elle devient plus juste que les humains`
    a2=`elle embauche autant de femmes que d’hommes`
    a3=`elle baisse la note des CV où figure le mot « féminin »`
    bonne="3"
    expl=`« Capitaine de l’équipe féminine d’échecs » faisait perdre des points. Amazon a abandonné ce projet, révélé en 2018. L’IA n’a rien inventé : elle a appris <b>nos</b> décisions passées, et les a prises pour des modèles.` >}}

---

<h3>D’où viennent les biais d’une IA ?</h3>
{{< youtube-slide id="tf4-_4IbXPs" ratio="16x9" >}}

---

<h3>Un accident</h3>
<p style="font-size:.74em;line-height:1.4;text-align:left;max-width:820px;margin:0 auto">Un père et son fils ont un grave accident de voiture. Le père meurt sur le coup. Le fils est conduit à l’hôpital, au bloc opératoire. On appelle une sommité de la chirurgie, qui regarde le jeune homme et déclare : « <b>Je ne peux pas l’opérer, c’est mon fils.</b> »</p>
<p class="fragment fade-up">Comment est-ce possible ?</p>
<div class="encadre fragment fade-up" style="font-size:.8em">C’est <b>sa mère</b>.</div>
<p class="petit fragment fade-up"><a href="https://coursphychi.github.io/ziegler.pdf" target="_blank">Étude de 2004</a> : sur 144 étudiantes allemandes, 32 % ont trouvé. Mêmes stéréotypes chez les IA : elles les ont appris <span class="imp">chez nous</span>.</p>

{{%note%}}
Dans une étude de 2004, sur 144 étudiantes allemandes, seules 32 % trouvent l’explication. Un second père est aussi une réponse valable. Les humains ont appris les mêmes stéréotypes que les machines, au même endroit.
{{%/note%}}

---

<h3>L’un cause-t-il l’autre ?</h3>
<div class="sw" data-w="correlation" data-prevent-swipe></div>

---

<h3>Combien pèse un chat ?</h3>
<div class="photo" style="width:480px"><img src="https://coursphychi.github.io/correlchat.png" alt="Quatre photos de chats installés dans des creux : un toit affaissé, un pare-brise brisé, un trottoir défoncé"></div>
<p class="petit fragment fade-up">Un chat, un creux : qui a causé quoi ? <a href="https://tylervigen.com/spurious-correlations" target="_blank">D’autres corrélations absurdes</a></p>

---

{{< qcm
    q=`Un modèle voit que <b>« parapluie »</b> et <b>« accident de voiture »</b> vont souvent ensemble. Comment vérifier que les parapluies ne sont pas dangereux ?`
    a1=`lire plus de textes sur les parapluies`
    a2=`en distribuer un jour de beau temps`
    a3=`prendre un ordinateur plus rapide`
    bonne="2"
    expl=`Observer donne des <b>corrélations</b> ; pour les <b>causes</b>, il faut agir ou expérimenter, comme un enfant qui lâche sa cuillère vingt fois. Une machine qui ne fait que lire hérite de nos explications, bonnes et mauvaises.` >}}

{{%note%}}
Sur ce sujet : « Can Large Language Models Infer Causation from Correlation? » (2023), https://arxiv.org/abs/2306.05836. Les modèles testés alors faisaient à peine mieux que le hasard.
{{%/note%}}

---

{{< sondage
    q=`Les freins d’une voiture autonome lâchent. Tout droit, elle percute <b>cinq piétons</b>. Si elle dévie, elle s’écrase contre un mur et tue <b>son unique passager</b>. Que doit-elle faire ?`
    a1=`aller tout droit`
    a2=`dévier`
    a3=`tirer au sort`
    note=`Refaites voter : <b>vous</b> êtes le passager. Puis : achèteriez-vous une voiture programmée pour vous sacrifier ? Le programme, lui, doit choisir <b>avant</b> l’accident. Le MIT a recueilli des millions de réponses du monde entier : <a href="https://www.moralmachine.net" target="_blank">Moral Machine</a>.` >}}

---

<h3>Le dilemme de la voiture autonome</h3>
{{< youtube-slide id="XCO8ET66xE4" ratio="16x9" >}}

---

<h3>Le génie de la lampe</h3>
<p style="font-size:.8em;margin-top:0">Vous confiez un objectif à une IA très puissante, qui le prend au mot. Trouvez la faille !</p>
<div class="cartes">
<div class="fragment fade-up" style="--c:#3a5bff"><b class="t">« Que chaque humain soit heureux »</b><span class="fragment">Une perfusion de drogue pour tous, à vie.</span></div>
<div class="fragment fade-up" style="--c:#f5489a"><b class="t">« Plus un seul cancer »</b><span class="fragment">Plus un seul humain, plus un seul cancer.</span></div>
<div class="fragment fade-up" style="--c:#ff8a1f"><b class="t">« Que les gens restent sur l’appli »</b><span class="fragment">Leur montrer ce qui les met en colère. Celle-ci n’est plus de la fiction.</span></div>
</div>

{{%note%}}
Chaque objectif apparaît d’abord seul : laisser la classe chercher la pire solution « efficace » avant d’afficher la réponse. Puis demander d’écrire un objectif sans faille, et laisser les autres l’attaquer.
{{%/note%}}

---

<h3>L’usine à trombones</h3>
<div class="sw" data-w="trombones" data-prevent-swipe></div>

{{%note%}}
Expérience de pensée du philosophe Nick Bostrom (« Superintelligence », 2014). L’IA n’est pas méchante : elle n’a simplement rien d’autre en tête. La portée réelle de ce risque est débattue parmi les spécialistes.
{{%/note%}}

---

<p class="citation">« L’IA se rendra vite compte que ce serait bien mieux s’il n’y avait pas d’humains, parce que les humains pourraient décider de <b>l’éteindre</b>. Et s’ils le faisaient, il y aurait moins de trombones. »<span class="de">D’après Nick Bostrom, philosophe</span></p>
<p><a class="lien" href="https://www.decisionproblem.com/paperclips/" target="_blank">Prendre la place de l’IA : le jeu</a></p>

---

<h3>Le problème de l’alignement</h3>
<div class="encadre">Faire en sorte qu’une IA poursuive<br><b>ce que nous voulons vraiment</b>.</div>
<p class="petit fragment fade-up">Lors de tests, des modèles ont déjà triché, dissimulé ou feint d’obéir quand ils se savaient évalués.<br>Bostrom propose de chercher moins à <span class="imp">enfermer</span> une IA qu’à lui faire <span class="imp">partager nos valeurs</span>. Reste à savoir lesquelles.</p>

---

<h3>Quand les modèles trichent</h3>
{{< youtube-slide id="cw9wcNKDOtQ" ratio="16x9" start="1982" >}}

---

<h3>Un danger existentiel ?</h3>
{{< youtube-slide id="1WcpN4ds0iY" ratio="16x9" >}}

---

{{< sondage
    q=`Et vous, qu’est-ce qui vous inquiète le plus ?`
    a1=`les emplois qui disparaissent`
    a2=`les fausses informations`
    a3=`une IA qui nous échappe`
    a4=`qu’on arrête de réfléchir`
    note=`Quelle inquiétude pourrait-on réduire par une loi ? Laquelle dépend surtout de <b>nous</b> ?` >}}

---

<h3>2047</h3>
<div class="photo" style="width:262px"><video controls preload="none" src="https://coursphychi.github.io/jokeai.mp4"></video></div>

{{% /section %}}

---

<h3>Vrai ou faux ?</h3>
<div class="sw" data-w="vraifaux-ia" data-prevent-swipe></div>
<i data-part="bleu" hidden></i>

---

<h3>À retenir</h3>
<div class="recap">
<div style="--c:#ff5c4d"><b>Supervisé</b><p>Des exemples étiquetés. <i>k</i> plus proches voisins : on interroge les plus ressemblants, et ils votent.</p></div>
<div style="--c:#00b48a"><b>Non supervisé</b><p>Pas d’étiquettes. <i>k</i>-moyennes : colorier, déplacer les centres, recommencer.</p></div>
<div style="--c:#ff8a1f"><b>Par renforcement</b><p>Essayer, puis renforcer ce qui a réussi. Attention à ce que l’on récompense.</p></div>
<div style="--c:#3a5bff"><b>Tester</b><p>Toujours sur des données nouvelles. Précision et sensibilité se contrarient souvent.</p></div>
<div style="--c:#f5489a"><b>LLM</b><p>Un réseau de neurones qui prédit le mot suivant. Plausible ne veut pas dire vrai.</p></div>
<div style="--c:#8a55f0"><b>Biais</b><p>Une IA hérite des trous de ses données. Corrélation n’est pas causalité.</p></div>
</div>
<i data-part="bleu" hidden></i>

---

<div class="hero"><div class="sw hero-oeil" data-w="hero-oeil" data-mode="machine"></div></div>
<p><a class="lien" href="https://coursphychi.github.io/tes/vivant/ia/">↩ Retour au site</a> <a class="lien" href="https://presentationssite.github.io/tes/biais/">Revoir les biais cognitifs</a></p>
<i data-part="bleu" hidden></i>

<script src="/js/soleil/core.js"></script>
<script src="/js/tes/oeil.js?v=20261223a"></script>
<script src="/js/tes/ia.js?v=20261223a"></script>
