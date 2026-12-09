+++
title = "Son et musique"
outputs = ["Reveal"]
[reveal_hugo]
theme = "black"
custom_css = "css/terre.css"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Présentation « Son et musique » (1ère enseignement scientifique, thème « Son, musique et numérique », partie musique).
  Style : static/css/terre.css · Animations interactives (avec son, Web Audio) : static/js/son/son.js · socle : static/js/soleil/core.js
  Chaque animation se place avec :  <div class="sw" data-w="nom" data-prevent-swipe></div>
  Plan : 01 sons purs et composés · 02 d'où viennent les harmoniques (vibrations 1D et 2D) · 03 produire des notes (cordes, tuyaux, taille)
         04 consonance et battements (fil rouge : le recouvrement des harmoniques) · 05 quand la perception s'en mêle (illusion du triton).
  La numérisation du son fera l'objet d'une autre présentation.
-->

<div class="hero hero-terre">
<div class="sw hero-globe hero-son" data-w="hero-son"></div>
<h1>Son et musique</h1>
<p class="sub">Qu’est-ce qui rend un son musical ?</p>
<p class="hint">→ avancer &nbsp;·&nbsp; ↓ sous-parties &nbsp;·&nbsp; 🔊 mettez le son</p>
</div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="num-aristote" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffc766"/><feComposite in2="ring" operator="in"/></filter><filter id="num-horizon" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter><filter id="num-erato" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter><filter id="num-reperage" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter><filter id="num-proj" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter></svg>
<i data-part="intro" hidden></i>

---

{{% section %}}

<div class="part-title">
<span class="num">01</span><h2>Sons purs et sons composés</h2>
<p>Qu’y a-t-il dans un son musical ?</p>
</div>
<i data-part="aristote" hidden></i>

---

<h3>Un son est une vibration</h3>
{{< youtube-slide id="cK2-6cgqgYA" ratio="4x3" >}}

---

{{< youtube-slide id="1cCObZzGo3E" ratio="4x3" >}}

---

<h3>Un son musical…</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>est périodique</b>Un motif se répète toutes les <span class="imp">T</span> secondes. La <span class="imp">fréquence</span> f = 1/T s’exprime en hertz.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>a une hauteur</b>Fixée par la fréquence de son <span class="imp">fondamental</span> : fréquence élevée = note aiguë.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>a un timbre</b>Ce qui distingue un piano d’un violon jouant la même note : la <span class="imp">composition</span> du son.</div>
</div>

---

<h3>Quelques repères</h3>
<div class="stats">
<div class="fragment fade-up"><b>20 Hz – 20 kHz</b><span>domaine audible (l’aigu diminue avec l’âge)</span></div>
<div class="fragment fade-up"><b>440 Hz</b><span>le La₃ du diapason, note de référence</span></div>
<div class="fragment fade-up"><b>≈ 100 – 1 000 Hz</b><span>fondamental de la voix parlée et chantée</span></div>
<div class="fragment fade-up"><b>27,5 – 4 186 Hz</b><span>du La le plus grave au Do le plus aigu du piano</span></div>
</div>
<p class="petit fragment fade-up">En dessous de 20 Hz : <span class="imp">infrasons</span> ; au-dessus de 20 kHz : <span class="imp">ultrasons</span>.</p>

---

<h3>Son pur, son composé</h3>
<div class="sw" data-w="son-compose" data-prevent-swipe></div>

---

<h3>Fourier : une somme de sinusoïdes</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Son pur</b>Signal <span class="imp">sinusoïdal</span> : une seule fréquence.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Son composé</b>Somme de sons purs de fréquences <span class="imp">f₁, 2f₁, 3f₁…</span> : le fondamental et ses <span class="imp">harmoniques</span> (rang n : fₙ = n·f₁).</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Périodique ⇒ harmonique</b>Si le spectre n’est pas fait de multiples entiers de f₁, le signal n’est plus périodique (cloche, gong) : la hauteur devient moins nette.</div>
</div>

---

{{< qcm
    q=`Un son composé contient des sinusoïdes de fréquences <b>200 Hz, 400 Hz et 600 Hz</b>. Sa période vaut…`
    a1=`$1{,}7$ ms`
    a2=`$5$ ms`
    a3=`$2$ ms`
    a4=`$0{,}2$ s`
    bonne="2"
    expl=`Les fréquences sont multiples de $f_1=200$ Hz : le signal est périodique, de période $T=1/f_1=1/200=5$ ms. La hauteur perçue est celle de 200 Hz.` >}}

---

<h3>Spectre et signal de vrais instruments</h3>
<div class="sw" data-w="instruments" data-prevent-swipe></div>

---

<h3>À vous : analysez votre voix</h3>
<div class="sw" data-w="micro" data-prevent-swipe></div>

---

{{< qcm
    q=`Une flûte et un violon jouent <b>la même note</b>. Sur leurs spectres…`
    a1=`tous les pics sont identiques`
    a2=`le premier pic est à la même fréquence, les autres pics diffèrent`
    a3=`le premier pic est à des fréquences différentes`
    a4=`il n’y a qu’un seul pic pour chaque instrument`
    bonne="2"
    expl=`Même note = même <b>hauteur</b> = même fondamental (premier pic). Le <b>timbre</b> vient des harmoniques : leur nombre et leurs amplitudes relatives diffèrent.` >}}

---

<h3>Ce qu’il faut retenir sur le spectre</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Périodique</b>Un son périodique a un spectre en <span class="imp">pics</span> régulièrement espacés de f₁.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Même hauteur</b>Le <span class="imp">premier pic</span> (fondamental) est à la même fréquence.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Timbre</b>Les <span class="imp">autres pics</span> diffèrent d’un instrument à l’autre : nombre et amplitudes relatives.</div>
</div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">02</span><h2>D’où viennent les harmoniques ?</h2>
<p>Les vibrations qui produisent les sons</p>
</div>
<i data-part="horizon" hidden></i>

---

<h3>Pourquoi des multiples entiers ?</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Modes propres</b>Une corde, une colonne d’air, une plaque ne peuvent osciller que de <span class="imp">certaines façons</span> : leurs <span class="imp">modes propres</span>.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Ondes stationnaires</b>Les ondes qui vont et viennent entre les extrémités se superposent en une forme qui reste <span class="imp">en place</span>, avec des <span class="imp">nœuds</span> immobiles.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Une fréquence par mode</b>Chaque mode vibre à sa propre fréquence : plus il y a de nœuds, plus elle est élevée.</div>
</div>

---

<h3>Les modes d’une corde</h3>
<div class="sw" data-w="corde-modes" data-prevent-swipe></div>

---

<h3>Une corde de violon au ralenti</h3>
{{< youtube-slide id="6JeyiM0YNo4" ratio="4x3" >}}

---

{{< qcm
    q=`Une corde a pour fondamental $f_1=110$ Hz. Quelle est la fréquence du mode à <b>4 ventres</b> (3 nœuds entre les extrémités) ?`
    a1=`$220$ Hz`
    a2=`$330$ Hz`
    a3=`$440$ Hz`
    a4=`$1\,760$ Hz`
    bonne="3"
    expl=`Les fréquences des modes sont $f_n=n\times f_1$ : pour $n=4$, $f_4=4\times110=440$ Hz, soit deux octaves au-dessus du fondamental.` >}}

---

<h3>La corde de Melde : résonance</h3>
<div class="sw" data-w="melde" data-prevent-swipe></div>

---

<h3>Un pont de singe et ses modes propres</h3>
{{< youtube-slide id="uWoiMMLIvco" ratio="4x3" >}}

{{%note%}}
Un pont de singe (pont de cordes) : en sautant ou en se balançant en cadence, à différentes fréquences, les personnes excitent différents modes propres du pont (un ventre au milieu, puis deux ventres avec un nœud au centre…). C’est exactement la corde de Melde à grande échelle : le pont répond fortement seulement quand on l’excite à l’une de ses fréquences propres.
{{%/note%}}

---

<h3>Le Millennium Bridge de Londres</h3>
{{< youtube-slide id="eAXVa__XWZ8" ratio="4x3" >}}

{{%note%}}
Histoire à raconter sur la vidéo :
- Passerelle piétonne suspendue au-dessus de la Tamise, inaugurée le 10 juin 2000 : une foule (jusqu’à ≈ 2 000 personnes sur le pont en même temps) l’emprunte le premier jour.
- Le pont se met à osciller latéralement (de l’ordre de 1 Hz), de plus en plus fort. Les piétons s’écartent les jambes, se tiennent à la rambarde… et marchent « en cadence » avec le pont, sans s’en rendre compte.
- Le pont est fermé deux jours plus tard (12 juin 2000), surnommé « Wobbly Bridge ».
- Explication : une fréquence propre latérale du pont est voisine de la fréquence latérale d’une marche normale. Quand le pont bouge, chaque piéton ajuste son pas pour garder l’équilibre, donc se synchronise : la force exercée devient périodique et en phase avec le mouvement, ce qui amplifie les oscillations (rétroaction : « synchronous lateral excitation »).
- Solution : ne pas raidir le pont (cela changerait son aspect) mais l’amortir et le réaccorder : environ 90 amortisseurs (37 amortisseurs visqueux, 52 masses accordées sur les fréquences propres du pont), travaux de 2001 à début 2002, coût ≈ 5 millions de livres. Réouverture le 22 février 2002, après essais avec des centaines de volontaires.
{{%/note%}}

---

<h3>Millennium Bridge : une résonance</h3>
<ul class="liste" style="font-size:.7em">
<li class="fragment fade-up"><b>10 juin 2000</b> : inauguration. La foule fait osciller le pont latéralement.</li>
<li class="fragment fade-up"><b>12 juin 2000</b> : fermeture, deux jours seulement après l’ouverture.</li>
<li class="fragment fade-up"><span class="imp">Cause</span> : une fréquence propre du pont est proche de celle de la marche ; les piétons se <span class="imp">synchronisent</span> avec le pont, qui oscille de plus en plus.</li>
<li class="fragment fade-up"><span class="imp">Réaccordage</span> : amortisseurs et masses accordées sur les fréquences propres du pont (≈ 90 dispositifs), puis réouverture en <b>février 2002</b>.</li>
</ul>

---

<h3>Sur une surface : figures de Chladni</h3>
<div class="sw" data-w="chladni" data-prevent-swipe></div>

---

{{< youtube-slide id="1yaqUI4b974" ratio="16x9" >}}

---

{{< youtube-slide id="CdUoFIZSuX0" ratio="4x3" >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>Produire des notes</h2>
<p>Quels paramètres fixent la hauteur ?</p>
</div>
<i data-part="erato" hidden></i>

---

<h3>Des ondes stationnaires dans l’instrument</h3>
<iframe width="800" height="600" data-src="https://www.edumedia.com/media/frame/fr/369/?auth=38d173deaf17cc0296268cc434cb75d4/27824" frameborder="0" style="border-radius:10px;"></iframe>

---

<h3>Les cordes : L, T et μ</h3>
<div class="sw" data-w="corde-params" data-prevent-swipe></div>

---

{{< qcm
    q=`On <b>double</b> la longueur d’une corde (même tension, même masse linéique). La note devient…`
    a1=`une octave plus aiguë`
    a2=`une octave plus grave`
    a3=`deux fois plus forte`
    a4=`inchangée`
    bonne="2"
    expl=`$f_1=\dfrac{1}{2L}\sqrt{T/\mu}$ : si $L$ double, la fréquence est divisée par 2, soit une octave plus grave. (Doubler la <i>fréquence</i> donne une octave plus aiguë.)` >}}

---

<h3>Instruments à vent : colonne d’air</h3>
<div class="sw" data-w="tuyau" data-prevent-swipe></div>

---

<h3>Taille et registre</h3>
<div class="grille-videos">
<iframe data-src="https://www.youtube.com/embed/wh-pBxeHE3U" allowfullscreen></iframe>
<iframe data-src="https://www.youtube.com/embed/QXi1kyUclhg" allowfullscreen></iframe>
<iframe data-src="https://www.youtube.com/embed/5q7YJhVmE08" allowfullscreen></iframe>
<iframe data-src="https://www.youtube.com/embed/RYDQmqsW9tA" allowfullscreen></iframe>
<iframe data-src="https://www.youtube.com/embed/3EFLa5dK-nU" allowfullscreen></iframe>
<iframe data-src="https://www.youtube.com/embed/NEzSJW8s-V8" allowfullscreen></iframe>
<iframe data-src="https://www.youtube.com/embed/_t2q0lsUl4k" allowfullscreen></iframe>
<iframe data-src="https://www.youtube.com/embed/QgNoTOgVxSg" allowfullscreen></iframe>
</div>

---

<h3>Taille et hauteur d’une note</h3>
<div class="sw" data-w="flute-pan" data-prevent-swipe></div>

---

<h3>La forme du piano</h3>
<div class="photo"><img src="/pianoexp.png" alt="Forme d’un piano à queue" style="max-height:440px"></div>
<p class="petit fragment fade-up">Idéalement, <span class="imp">la longueur des cordes serait divisée par 2 à chaque octave</span> vers l’aigu : d’où la courbe exponentielle.<br>Les cordes graves seraient alors bien trop longues : on les <span class="imp">alourdit</span> (cordes filées de cuivre, μ plus grand) et on règle leur tension.</p>

---

{{< qcm
    q=`Un tuyau <b>ouvert</b> de longueur $L$ et un tuyau <b>fermé</b> à un bout ont la même fréquence fondamentale. Le tuyau fermé a pour longueur…`
    a1=`$L$`
    a2=`$2L$`
    a3=`$L/2$`
    a4=`$4L$`
    bonne="3"
    expl=`Ouvert : $f_1=v/2L$ ; fermé : $f_1=v/4L'$. À fréquence égale, $4L'=2L$ donc $L'=L/2$ : le tuyau fermé est <b>deux fois plus court</b>.` >}}

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">04</span><h2>Quand des sons s’accordent</h2>
<p>Consonance, dissonance et recouvrement des harmoniques</p>
</div>
<i data-part="reperage" hidden></i>

---

<h3>Un défi</h3>
<p class="petit" style="max-width:820px;margin:.6em auto">On joue un <span class="imp">La</span> : la note $f_1=220$ Hz.<br>Et on fait sonner une deuxième note de fréquence $f_2$.</p>
<div class="encadre or fragment fade-up" style="font-size:.78em;max-width:820px;margin:.6em auto">Trouvons les notes qui « sonnent bien » avec le La, au point d’avoir envie de les appeler La elles aussi…<br>ou de les écouter ensemble.</div>
<p class="petit fragment fade-up">À l’aveugle, à l’oreille seulement : <b>quel critère « physique »</b><br>pourrait expliquer ce qu’on entend ?</p>

---

<h3>Cherchons à l’aveugle</h3>
<div class="sw" data-w="consonance-aveugle" data-prevent-swipe></div>

---

<h3>Vos notes et la consonance</h3>
<div class="sw" data-w="consonance" data-prevent-swipe></div>

---

<h3>Le recouvrement des harmoniques</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Octave · 2 : 1</b>$f_2=2f_1$ : <span class="imp">un harmonique sur deux</span> de la note 1 est aussi un harmonique de la note 2. Les deux notes se ressemblent tant qu’elles portent le même nom.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Quinte · 3 : 2</b>$f_2=\tfrac32 f_1$ : un harmonique sur <span class="imp">trois</span> de la note 1 est commun. Notes distinctes mais très consonantes.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Rapport simple</b>Plus le rapport $p/q$ est simple, plus il y a d’harmoniques communs : <span class="imp">plus le recouvrement est grand, plus l’accord est consonant</span>.</div>
</div>

---

{{< qcm
    q=`La note la plus basse d’un piano a pour fréquence $27{,}5$ Hz, la plus haute $4\,186$ Hz. Combien y a-t-il d’octaves environ ?`
    a1=`$152$`
    a2=`$7$`
    a3=`$4$`
    a4=`$12$`
    bonne="2"
    expl=`Chaque octave multiplie la fréquence par 2 : $4186/27{,}5\approx152\approx2^{7{,}25}$. Il y a un peu plus de 7 octaves.` >}}

---

<h3>Les battements</h3>
<div class="sw" data-w="battements" data-prevent-swipe></div>

---

{{< qcm
    q=`Deux diapasons de fréquences $440$ Hz et $444$ Hz vibrent ensemble. On entend…`
    a1=`deux notes bien distinctes`
    a2=`un son à 884 Hz`
    a3=`un son qui pulse 4 fois par seconde`
    a4=`un son qui pulse 444 fois par seconde`
    bonne="3"
    expl=`Les fréquences sont très proches : on entend des <b>battements</b> de fréquence $|f_2-f_1|=444-440=4$ Hz, autour d’une hauteur moyenne de 442 Hz. C’est ainsi qu’on accorde un instrument : on supprime les battements.` >}}

---

<h3>Battements et dissonance</h3>
<div class="stats">
<div class="fragment fade-up" data-beat="4"><b>🔊 Δf petit</b><span>battements lents : le son pulse (ex. 4 Hz)</span></div>
<div class="fragment fade-up" data-beat="30"><b>🔊 Δf ≈ 20-40 Hz</b><span>rugosité : le plus inconfortable (ex. 30 Hz)</span></div>
<div class="fragment fade-up" data-beat="100"><b>🔊 Δf grand</b><span>deux sons distincts (ex. 100 Hz)</span></div>
</div>
<p class="petit">Cliquez sur chaque case pour entendre un exemple (La à 220 Hz + un second son).</p>
<p class="petit fragment fade-up">Deux notes dissonantes ont des <span class="imp">harmoniques voisins sans être confondus</span> : ils battent rapidement, d’où la sensation de rugosité.<br>Les notes consonantes ont des harmoniques soit <span class="imp">confondus</span>, soit <span class="imp">éloignés</span>.</p>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">05</span><h2>Quand la perception s’en mêle</h2>
<p>Le physique ne dit pas tout</p>
</div>
<i data-part="proj" hidden></i>

---

<h3>Le fondamental absent</h3>
<div class="sw" data-w="fondamental-absent" data-prevent-swipe></div>

{{%note%}}
Déroulé possible : 1) « Son pur f₁ puis sans fondamental » : les élèves comparent les deux hauteurs (même note, timbre différent). 2) « Retirer les harmoniques un à un » : la hauteur ne bouge pas alors que le spectre se vide par le bas ; seul le timbre devient plus aigu, plus « nasillard ». 3) Faire voter avant de révéler. Avec les haut-parleurs d’un vidéoprojecteur, les basses fréquences sont de toute façon mal reproduites : c’est déjà l’effet en action !
{{%/note%}}

---

{{< qcm
    q=`On joue ensemble trois sons purs de fréquences <b>600 Hz, 800 Hz et 1 000 Hz</b>. Quelle hauteur entend-on ?`
    a1=`$600$ Hz`
    a2=`$800$ Hz`
    a3=`$200$ Hz`
    a4=`$2\,400$ Hz`
    bonne="3"
    expl=`Ce sont les harmoniques 3, 4 et 5 de $f_1=200$ Hz : le signal est périodique de période $1/200$ s $=5$ ms. On entend la hauteur de <b>200 Hz</b>, le fondamental absent (l’espacement entre les pics).` >}}

---

<h3>L’illusion du triton</h3>
<div class="sw" data-w="shepard" data-prevent-swipe></div>

---

<h3>Les gammes du monde</h3>
<div class="sw" data-w="gammes" data-prevent-swipe></div>

---

<h3>L’écoute est aussi une affaire de culture</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Triton</b>Le même couple de sons est entendu <span class="imp">montant ou descendant</span> selon les personnes ; d’après Diana Deutsch, cela dépend en partie de leur langue ou dialecte d’origine.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Pentatonique</b>Très répandue (Chine, Écosse, Afrique, Andes…) mais <span class="imp">pas universelle</span> : le public de McFerrin la complète parce qu’il la connaît.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Autres gammes</b>L’octave et la quinte se retrouvent dans beaucoup de musiques, mais d’autres systèmes existent : <span class="imp">slendro</span> et <span class="imp">pelog</span> (gamelan de Java et Bali), <span class="imp">maqâms</span> arabes et turcs…</div>
</div>

{{% /section %}}

---

<h3>À retenir</h3>
<ul class="liste" style="font-size:.68em">
<li>Un son musical est <span class="imp">périodique</span> : somme de sinusoïdes de fréquences <b>f₁, 2f₁, 3f₁…</b> (Fourier), d’où un spectre en pics. La <b>hauteur</b> est fixée par le fondamental f₁, le <b>timbre</b> par les harmoniques.</li>
<li>Les harmoniques viennent des <span class="imp">modes propres</span> de l’instrument (ondes stationnaires) : corde et tuyau ouvert fₙ = n·v/2L ; tuyau fermé : harmoniques impairs seulement, f₁ = v/4L.</li>
<li>La hauteur dépend de la <span class="imp">taille</span> : corde f ∝ (1/L)√(T/μ). Octave plus haut : fréquence × 2, longueur ÷ 2.</li>
<li>Deux sons sont <span class="imp">consonants</span> si leurs spectres se recouvrent (rapport de fréquences simple : 2/1, 3/2…) ; sinon, des harmoniques proches <span class="imp">battent</span> (dissonance).</li>
<li>La perception musicale mêle physique et <span class="imp">culture</span>.</li>
</ul>

---

<p><a class="lien" href="https://coursphychi.github.io/1es/son/">↩ Retour au site</a></p>

<script src="/js/soleil/core.js"></script>
<script src="/js/son/son.js?v=20261209c"></script>
