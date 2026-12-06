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
<div class="fragment fade-up"><b class="t"><span class="n">2</span>a une hauteur</b>C’est la fréquence de son <span class="imp">fondamental</span> : f aiguë = note aiguë.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>a un timbre</b>Ce qui distingue un piano d’un violon jouant la même note : la <span class="imp">composition</span> du son.</div>
</div>

---

<h3>Son pur, son composé</h3>
<div class="sw" data-w="son-compose" data-prevent-swipe></div>

---

<h3>Fourier : tout signal périodique est une somme de sinusoïdes</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Son pur</b>Signal <span class="imp">sinusoïdal</span> : une seule fréquence.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Son composé</b>Somme de sons purs de fréquences <span class="imp">f₀, 2f₀, 3f₀…</span> : la fondamentale et ses <span class="imp">harmoniques</span>.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Périodique ⇒ harmonique</b>Si le spectre n’est pas fait de multiples entiers, le signal n’est plus périodique (cloche, gong).</div>
</div>

---

{{< qcm
    q=`Un son composé contient des sinusoïdes de fréquences <b>200 Hz, 400 Hz et 600 Hz</b>. Sa période vaut…`
    a1=`$1{,}7$ ms`
    a2=`$5$ ms`
    a3=`$2$ ms`
    a4=`$0{,}2$ s`
    bonne="2"
    expl=`Les fréquences sont multiples de $f_0=200$ Hz : le signal est périodique, de période $T=1/f_0=1/200=5$ ms. La hauteur perçue est celle de 200 Hz.` >}}

---

<h3>Le timbre : même note, spectres différents</h3>
<div style="display:flex;gap:26px;align-items:center;justify-content:center">
<div class="photo white" style="flex:0 0 56%"><img src="/differentspectres.png" alt="Spectres et signaux d’un son pur, d’une trompette, d’un violon, d’une flûte et d’un piano jouant la même note" style="max-height:520px"></div>
<div style="flex:1;text-align:left;font-size:.72em">
<p>Même note (un sol<sub>4</sub>), mêmes fréquences… mais pas les mêmes <span class="imp">amplitudes</span> des harmoniques.</p>
<p class="petit">Écoutez :</p>
<p style="font-size:2.2em;line-height:1.2;margin:0">
<audio id="s1" src="/trumpet-G5.wav" preload="auto"></audio><a onclick="document.getElementById('s1').play();" style="cursor:pointer">🎺</a>
<audio id="s2" src="/piano-G5.wav" preload="auto"></audio><a onclick="document.getElementById('s2').play();" style="cursor:pointer">🎹</a>
<audio id="s3" src="/violin-G5.wav" preload="auto"></audio><a onclick="document.getElementById('s3').play();" style="cursor:pointer">🎻</a>
<audio id="s4" src="/flute-G5.wav" preload="auto"></audio><a onclick="document.getElementById('s4').play();" style="cursor:pointer">🥂</a></p>
<p class="petit fragment fade-up">L’<span class="imp">enveloppe</span> du son (en particulier l’attaque) joue aussi sur le timbre.</p>
</div></div>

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
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Un objet qui vibre</b>Corde, colonne d’air, plaque : il ne peut osciller que de <span class="imp">certaines façons</span>, les <span class="imp">modes propres</span>.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Ondes stationnaires</b>Les ondes qui vont et viennent entre les extrémités se superposent en une forme qui reste <span class="imp">en place</span>, avec des <span class="imp">nœuds</span> immobiles.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Chaque mode, une fréquence</b>Plus il y a de nœuds, plus la fréquence est élevée.</div>
</div>

---

<h3>Les modes d’une corde</h3>
<div class="sw" data-w="corde-modes" data-prevent-swipe></div>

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

<h3>Sur une surface : figures de Chladni</h3>
<div class="sw" data-w="chladni" data-prevent-swipe></div>

{{% /section %}}

---

{{% section %}}

<div class="part-title">
<span class="num">03</span><h2>Produire des notes</h2>
<p>Quels paramètres fixent la hauteur ?</p>
</div>
<i data-part="erato" hidden></i>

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

<h3>Taille et hauteur</h3>
<div class="sw" data-w="flute-pan" data-prevent-swipe></div>

---

<h3>Un piano à queue est une courbe exponentielle</h3>
<div class="photo"><img src="/pianoexp.png" alt="Forme d’un piano à queue" style="max-height:440px"></div>
<p class="petit fragment fade-up">Les cordes sont de plus en plus courtes (et fines) vers l’aigu : <span class="imp">à chaque octave, la longueur est divisée par 2</span> (en réalité un peu moins, la masse linéique variant aussi).</p>

---

{{< qcm
    q=`Un tuyau <b>ouvert</b> de longueur $L$ et un tuyau <b>fermé</b> à un bout donnent la même fondamentale. Le tuyau fermé a pour longueur…`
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
<p class="petit" style="max-width:820px;margin:.6em auto">Je joue un <span class="imp">La</span> (la note A). Vous pouvez faire sonner une deuxième note B.</p>
<div class="encadre or fragment fade-up" style="font-size:.78em;max-width:820px;margin:.6em auto">Trouvez les notes qui « sonnent bien » avec le La, au point d’avoir envie de les appeler La elles aussi… ou de les écouter ensemble.</div>
<p class="petit fragment fade-up">Notez vos réglages : <b>quel critère « physique »</b> pourrait expliquer ce que vous entendez ?</p>

---

<h3>À la recherche de la consonance</h3>
<div class="sw" data-w="consonance" data-prevent-swipe></div>

---

<h3>Le recouvrement des harmoniques</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Octave · 2 : 1</b>$f_B=2f_A$ : <span class="imp">un harmonique sur deux</span> de A est un harmonique de B. La note B est si semblable à A qu’on la nomme aussi La.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Quinte · 3 : 2</b>$f_B=\tfrac32 f_A$ : un harmonique sur <span class="imp">trois</span> en commun. Notes distinctes mais très consonantes.</div>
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

<h3>Battements et dissonance</h3>
<div class="stats">
<div class="fragment fade-up"><b>Δf petit</b><span>battements lents : le son pulse</span></div>
<div class="fragment fade-up"><b>Δf ≈ 20-40 Hz</b><span>rugosité : le plus inconfortable (ordre de grandeur)</span></div>
<div class="fragment fade-up"><b>Δf grand</b><span>deux sons distincts</span></div>
</div>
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

<h3>L’illusion du triton</h3>
<div class="sw" data-w="shepard" data-prevent-swipe></div>

---

<h3>L’écoute est aussi une affaire de culture</h3>
<div class="cartes trois">
<div class="fragment fade-up"><b class="t"><span class="n">1</span>Triton</b>Le même couple de sons est entendu <span class="imp">montant ou descendant</span> selon les personnes ; chez Deutsch, selon leur langue ou dialecte d’origine.</div>
<div class="fragment fade-up"><b class="t"><span class="n">2</span>Gamme pentatonique</b>Très répandue (Chine, Écosse, Afrique, Andes…) mais <span class="imp">pas universelle</span> : le public de McFerrin la complète parce qu’il la connaît.</div>
<div class="fragment fade-up"><b class="t"><span class="n">3</span>Consonance</b>L’octave et la quinte se retrouvent dans beaucoup de musiques, mais d’autres gammes existent : <span class="imp">slendro</span> et <span class="imp">pelog</span> (Java), <span class="imp">maqams</span>…</div>
</div>

{{% /section %}}

---

<h3>À retenir</h3>
<ul class="liste" style="font-size:.78em">
<li>Un son musical est <span class="imp">périodique</span> : somme de sinusoïdes de fréquences <b>f₀, 2f₀, 3f₀…</b> (Fourier). La <b>hauteur</b> est f₀, le <b>timbre</b> dépend des amplitudes.</li>
<li>Les harmoniques viennent des <span class="imp">modes propres</span> de l’instrument (ondes stationnaires) : corde f = n·v/2L, tuyau ouvert f = n·v/2L, fermé (impairs) f = (2k−1)·v/4L.</li>
<li>La hauteur dépend de la <span class="imp">taille</span> : corde f ∝ (1/L)√(T/μ). Octave plus haut : fréquence × 2, longueur ÷ 2.</li>
<li>Deux sons sont <span class="imp">consonants</span> si leurs spectres se recouvrent ; sinon, des harmoniques proches <span class="imp">battent</span> (dissonance).</li>
<li>La perception musicale mêle physique et <span class="imp">culture</span>.</li>
</ul>

---

<p><a class="lien" href="https://coursphychi.github.io/1es/son/">↩ Retour au site</a></p>

<script src="/js/soleil/core.js"></script>
<script src="/js/son/son.js"></script>
