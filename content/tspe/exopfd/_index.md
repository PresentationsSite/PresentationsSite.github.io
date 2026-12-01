+++
title = "Exercices pfd"
outputs = ["Reveal"]
[reveal_hugo]
theme = "sky"
highlight_theme = "atom-one-dark-reasonable"
custom_css = "css/ciel-moderne.css"
+++


<style>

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

<!-- Animations du parachutiste et du pèse-personne (static/js/anim-parachute.js, anim-balance.js ; moteur : static/js/anim-newton.js) ; QCM : static/js/qcm-ciel.js -->
<link rel="stylesheet" href="/css/anim-plein-ecran.css">
<script type="module" src="/js/anim-parachute.js"></script>
<script type="module" src="/js/anim-balance.js"></script>
<script src="/js/qcm-ciel.js" defer></script>

## Quatre exercices sur<br>les lois<br>de Newton

---

{{%section%}}

## Parachutiste {.exo data-n="1"}

<div style="position:relative;margin-left:auto;margin-right:auto;width:350px;max-width:100%;margin-bottom:-1em;margin-top:1em;">
<img src="/newtonparachute.png" style="box-shadow:none;background:none;border:none;">
</div>

---

<div class="anim-pe" data-anim="parachute"></div>

---

{{< slide  background-image="/pospara.png" background-size="contain" background-transition="concave">}}

---

1. Tracer l'évolution de la vitesse

2. Tracer l'évolution de l'accélération

---


<div class="anim-pe" data-anim="parachute-graphes"></div>

---

{{< slide  background-image="/vitpara.png" background-size="contain" background-transition="concave">}}

---

{{< slide  background-image="/accpara.png" background-size="contain" background-transition="concave">}}

---

{{< slide  background-image="/superpyva.png" background-size="contain" background-transition="concave">}}

---

3. Décomposer le mouvement en 4 phases.

---

4. Représenter les forces qui s'appliquent<br>sur le parachutiste lors de chaque phase.

---


5. Que vaut la résultante des forces<br>au moment du saut ?<br>
<small class="note">La masse du parachutiste avec son parachute est de 80 kg.</small>
<div class="corr fragment fade-up">On a au départ : $a_y\approx\pu{-10 m*s-2}$<br>Donc d'après la 2<sup>e</sup> loi de Newton,<br>en appelant $\vec{F}$ la résultante des forces :<br> 
$\vec{F}=m\,\vec{a}\Rightarrow$ <span class="cle fragment">$F \approx 80\times 10 \approx \pu{800 N}$</span>
</div>

<div class="corr corr-rq fragment fade-up"><u>Rq</u> : on retrouve qu'au départ,<br>l'unique force subie est <span class="cle fragment">le poids</span> <br>(puisque $m\times g=\pu{800 N}$).</div>

---

6. Que vaut la force de frottement $f$ au moment de l'ouverture du parachute ?
<br><br>
<div class="corr fragment fade-up">d'après le graphique, <span class="cle fragment">$a_y \approx\pu{+60 m*s-2}$</span><br>(soit environ $6g$).</div>

<div class="corr fragment fade-up">
L'utilisation du PFD nous donne alors :<br>(en appelant $\vec{f}$ la force de frottement et $\vec{u}_y$<br>le vecteur unitaire vertical dirigé vers le haut) :</div>

---

<div class="corr">
$$
\begin{aligned}
\vec{P}+\vec{f} &=m\,\vec{a}\\
-m\,g\,\vec{u}_y+f\,\vec{u}_y &=m \, a_y\,\vec{u}_y\\
f\,\vec{u}_y &= (m \,a_y + m\, g)\vec{u}_y\\
\Rightarrow f &\approx  80\times 60  + 80\times 10\\
f &\approx  \pu{5,6E3 N}
\end{aligned}
$$
</div>

<div class="corr corr-rq fragment fade-up">
Au moment de l'ouverture du parachute,<br>les frottements produisent une force<br>d'environ <span class="cle fragment">5,6 kN</span> vers le haut (<span class="cle fragment">7 fois</span><br>plus importante que le poids).
</div>

---

<div class="anim-pe" data-anim="parachute-forces"></div>

---

{{< slide  background-image="/paraforces.png" background-size="contain" background-transition="concave">}}


{{%/section%}}

---

{{%section%}}

## Coup de poing {.exo data-n="2"}

<div style="position:relative;margin-left:auto;margin-right:auto;width:400px;max-width:100%;margin-bottom:-1em;margin-top:1em;">
<img src="/newtonpoing.png" style="box-shadow:none;background:none;border-radius:10px;border:none;">
</div>


---


On tient fermement son téléphone dans la main pendant qu'on envoie un coup de poing<br>dans le vide.

---

L'accéléromètre du smartphone<br>a enregistré le graphe suivant&nbsp;:

<img class="graphe" src="/poing-acc.png" alt="Accélération du smartphone en fonction du temps pendant le coup de poing : positive puis fortement négative" style="display:block;margin:0 auto;max-height:480px;">

---

<div class="question fragment fade-up"><span class="qn">1</span><span>À quel instant le smartphone va-t-il le plus vite<br>(sachant qu'il est initialement immobile)&nbsp;?</span></div>

<div class="question fragment fade-up"><span class="qn">2</span><span>Que vaut au maximum la force reçue par le smartphone<br>vers l'avant (masse du smartphone&nbsp;: 200&nbsp;g)&nbsp;?</span></div>

<div class="question fragment fade-up"><span class="qn">3</span><span>Et vers l'arrière&nbsp;?</span></div>

---

<div class="question"><span class="qn">1</span><span>À quel instant le smartphone va-t-il le plus vite&nbsp;?</span></div>

<img class="graphe" src="/poing-acc-corr.png" alt="Graphe annoté : accélération maximale 35 m/s², minimale −90 m/s², vitesse maximale à t ≈ 0,5 s" style="display:block;margin:0 auto;max-height:250px;">

<div class="compact">

<div class="corr fragment fade-up">Départ au repos&nbsp;: $v$ augmente si $a\gt 0$, diminue si $a\lt 0$.</div>

<div class="corr fragment fade-up"><b>$v$ maximale</b> quand $a$ s'annule&nbsp;: <span class="cle fragment">$t\approx\pu{0,5 s}$</span></div>

</div>

---

<div class="question"><span class="qn">2</span><span>Force maximale vers l'avant&nbsp;?</span></div>

<img class="graphe" src="/poing-acc-corr.png" alt="Graphe annoté du coup de poing" style="display:block;margin:0 auto;max-height:250px;">

<div class="compact">

<div class="corr fragment fade-up">$\sum\vec{F}=m\,\vec{a}$ avec $a_{\max}\approx\pu{35 m*s-2}$</div>

<div class="corr fragment fade-up">$F_{\max}\approx 0{,}200\times 35$ $\Rightarrow$ <span class="cle fragment">$F\approx\pu{7 N}$ vers l'avant</span></div>

</div>

---

<div class="question"><span class="qn">3</span><span>Et vers l'arrière&nbsp;?</span></div>

<img class="graphe" src="/poing-acc-corr.png" alt="Graphe annoté du coup de poing" style="display:block;margin:0 auto;max-height:200px;">

<div class="compact">

<div class="corr fragment fade-up">$a_{\min}\approx\pu{-90 m*s-2}$, donc $|F|\approx 0{,}200\times 90$</div>

<div class="corr fragment fade-up"><span class="cle fragment">$F\approx\pu{18 N}$ vers l'arrière</span></div>

<div class="corr corr-rq fragment fade-up">soit environ <b>9 fois</b> le poids du smartphone ($m\,g\approx\pu{2 N}$)</div>

</div>

{{%/section%}}

---

{{%section%}}

## Skieur {.exo data-n="3"}

<div style="position:relative;margin-left:auto;margin-right:auto;width:400px;max-width:100%;margin-bottom:-1em;margin-top:1em;">
<img src="/newtonski.png" style="box-shadow:none;background:none;border-radius:10px;border:none;">
</div>

---


Un skieur de $m=\pu{80 kg}$<br>dévale une pente de $\alpha = 30°$.

---

<div class="question fragment fade-up"><span class="qn">1</span><span>Faire le bilan des forces s'exerçant<br>sur le skieur.</span></div>

<div class="question fragment fade-up"><span class="qn">2</span><span>Déterminer la valeur de ces forces.</span></div>

<div class="question fragment fade-up"><span class="qn">3</span><span>Déterminer l'accélération du skieur.</span></div>

{{%note%}}
On est dans la situation d'un plan incliné.
Galilée les utilisait beaucoup.
Permet de contrôler g.
Au final on a un mouvement uniformément accéléré d'accélération g sin α
{{%/note%}}

---

{{< youtube-slide id="1svxk26qvtY" ratio="16x9" >}}

{{%/section%}}

---

{{%section%}}

## Pèse-personne {.exo data-n="4"}

<svg viewBox="0 0 300 250" style="width:300px;max-width:100%;margin:0.4em auto 0;display:block;" role="img" aria-label="Un bonhomme en fil de fer debout sur un pèse-personne, désigné par une flèche portant l'étiquette Newton">
<g fill="none" stroke="#0b1830" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
<rect x="45" y="205" width="170" height="20" rx="8" fill="#fff"/>
<rect x="150" y="211" width="34" height="8" rx="3" fill="#0b1830" stroke="none"/>
<path d="M130 205 L148 130 L166 205"/>
<path d="M148 130 L148 62"/>
<path d="M148 78 L112 112 M148 78 L184 112"/>
<circle cx="148" cy="44" r="20"/>
<path d="M92 27 C106 23 116 30 124 41" stroke-width="4"/>
<path d="M113 40 L124 42 L121 29" stroke-width="4"/>
<path d="M215 215 C238 215 244 190 252 168"/>
</g>
<circle cx="252" cy="134" r="38" fill="#fff" stroke="#0b1830" stroke-width="6"/>
<path d="M252 134 L274 118" stroke="#ff5e99" stroke-width="6" stroke-linecap="round"/>
<circle cx="252" cy="134" r="5" fill="#0b1830"/>
<text x="0" y="33" font-family="Sora, Inter, sans-serif" font-size="23" font-weight="700" fill="#0b1830" stroke="none">Newton</text>
</svg>

---

Qu'indique l'aiguille d'un pèse-personne<br>lorsqu'on s'accroupit&nbsp;?

{{< qcm-ciel q=`Votre prédiction :` a1=`Elle monte` a2=`Elle descend` a3=`Elle ne bouge pas` a4=`Elle descend, puis monte` a5=`Elle monte, puis descend` >}}

<small class="note">On reviendra sur ce vote à la fin de l'exercice.</small>

---

<div class="anim-pe" data-anim="balance"></div>

---

{{< qcm-ciel q=`1. Que mesure le pèse-personne&nbsp;?<br><small style="font-weight:300;">b : le bonhomme · pp : le pèse-personne · $\vec{F}_{A/B}$ : force exercée par $A$ sur $B$</small>` a1=`Le poids du bonhomme` a2=`La force exercée par le bonhomme sur le pèse-personne, $\vec{F}_{\mathrm{b/pp}}$` a3=`La force exercée par le pèse-personne sur le bonhomme, $\vec{F}_{\mathrm{pp/b}}$` a4=`Le poids du pèse-personne` bonne="2" expl=`Le pèse-personne se déforme sous la force que le bonhomme exerce sur lui&nbsp;: $\vec{F}_{\mathrm{b/pp}}$. Plus précisément, il indique $\dfrac{\|\vec{F}_{\mathrm{b/pp}}\|}{g}$ (en kg).<br>Le poids s'exerce sur le bonhomme, pas sur l'appareil&nbsp;; $\vec{F}_{\mathrm{pp/b}}$ s'exerce aussi sur le bonhomme (elle a la même norme grâce à la 3<sup>e</sup> loi).` >}}

---

2. Montrer que, lorsque le bonhomme est immobile,<br>l'indication est égale à sa masse $m$.

<small class="note">Système : le bonhomme (réduit à son centre de masse) · référentiel terrestre, supposé galiléen · masse du plateau négligée</small>

---

Bonhomme immobile&nbsp;:

<div class="corr fragment fade-up"><b>1<sup>re</sup> loi</b> (bonhomme immobile)&nbsp;:<br>$\vec{P}+\vec{F}_{\mathrm{pp/b}}=\vec{0}$ <span class="cle fragment">$\Rightarrow\ F_{\mathrm{pp/b}}=m\,g$</span></div>

<div class="corr fragment fade-up"><b>3<sup>e</sup> loi</b>&nbsp;: $\vec{F}_{\mathrm{b/pp}}=-\vec{F}_{\mathrm{pp/b}}$<br>donc <span class="cle fragment">$\|\vec{F}_{\mathrm{b/pp}}\|=m\,g$</span></div>

<div class="corr fragment fade-up">Indication $=\dfrac{\|\vec{F}_{\mathrm{b/pp}}\|}{g}=$ <span class="cle fragment">$m$</span></div>

---

<div class="plus"><span class="plus-t">💡 Pour aller plus loin</span>
En toute rigueur, la 1<sup>re</sup> loi ne donne que l'implication $\sum\vec{F}=\vec{0}\Rightarrow$ MRU.<br>
Passer de «&nbsp;le bonhomme est immobile&nbsp;» à $\sum\vec{F}=\vec{0}$ est la réciproque,<br>apportée par la 2<sup>e</sup> loi.<br>
<small>Pour le bac, on peut considérer que c'est une équivalence.</small></div>

---

3. Que devient l'indication si le centre de masse<br>du bonhomme descend à vitesse constante&nbsp;?

<div class="corr fragment fade-up">Elle reste la même&nbsp;: <span class="cle fragment">$m$</span></div>

<div class="corr corr-rq fragment fade-up">Mouvement rectiligne uniforme $\Rightarrow\ \sum\vec{F}=\vec{0}$<br>(1<sup>re</sup> loi ou, plus rigoureusement,<br>2<sup>e</sup> loi avec $\vec{a}=\vec{0}$)&nbsp;: le bilan est celui de l'arrêt.</div>

---

4. Que devient $\|\vec{F}_{\mathrm{b/pp}}\|$ quand le centre de masse<br>du bonhomme accélère&nbsp;?

---

<div class="anim-pe" data-anim="balance-graphe"></div>

---

{{< slide  background-image="/squat-zones.png" background-size="contain" background-transition="concave">}}

---

5. Que peut-on dire de l'indication<br>sur les zones bleue et rouge&nbsp;?

---

Bilan avec la <b>2<sup>e</sup> loi</b>&nbsp;:

<div class="corr fragment fade-up">$\vec{P}+\vec{F}_{\mathrm{pp/b}}=m\,\vec{a}$</div>

<div class="corr fragment fade-up">Projection sur un axe vertical ascendant&nbsp;:<br>$-m\,g+F_{\mathrm{pp/b}}=m\,a_y$</div>

---

<div class="corr">3<sup>e</sup> loi&nbsp;: $\|\vec{F}_{\mathrm{b/pp}}\|=F_{\mathrm{pp/b}}=m\,(g+a_y)$</div>

<div class="corr fragment fade-up">Indication $=\dfrac{\|\vec{F}_{\mathrm{b/pp}}\|}{g}=m+\dfrac{m\,a_y}{g}$<br>$=$ <span class="cle fragment">$m\left(1+\dfrac{a_y}{g}\right)$</span></div>

---

6. Quel est le signe de $a_y$ sur la zone <b style="color:#2468c8">bleue</b>&nbsp;?<br>Que peut-on en déduire&nbsp;?

<div class="corr fragment fade-up">$v_y$ passe de $0$ à une valeur négative&nbsp;: elle diminue, donc <span class="cle fragment">$a_y\lt 0$</span></div>

<div class="corr fragment fade-up">Indication $=m\left(1+\dfrac{a_y}{g}\right)$ <span class="cle fragment">$\lt m$</span></div>

<div class="corr corr-rq fragment fade-up">Pire des cas&nbsp;: chute libre, $a_y=-g$, l'indication est nulle.</div>

---

7. Même question sur la zone <b style="color:#d43a2e">rouge</b>.

<div class="corr fragment fade-up">$v_y$ passe d'une valeur négative à $0$&nbsp;: elle augmente, donc <span class="cle fragment">$a_y\gt 0$</span></div>

<div class="corr fragment fade-up">Indication $=m\left(1+\dfrac{a_y}{g}\right)$ <span class="cle fragment">$\gt m$</span></div>

<div class="corr corr-rq fragment fade-up">Pour $m=\pu{70 kg}$ et $|a_y|=\pu{2,5 m*s-2}$&nbsp;:<br><span class="cle fragment">$\pu{52 kg}$</span> (zone bleue) puis <span class="cle fragment">$\pu{88 kg}$</span> (zone rouge).</div>

---

8. Tracer l'allure de l'indication en fonction du temps.<br>Que répondez-vous maintenant à la question initiale&nbsp;?

---

<div class="anim-pe" data-anim="balance-aiguille"></div>

---

<div class="corr">Lorsqu'on s'accroupit, l'aiguille<br><span class="cle fragment">descend</span> (indication $\lt m$),<br>revient à $m$ (vitesse constante),<br>puis <span class="cle fragment">monte</span> (indication $\gt m$)<br>avant de revenir à $m$.</div>

---

9. Que se passe-t-il lorsqu'on se relève&nbsp;?<br>Et dans un ascenseur qui démarre vers le haut&nbsp;?

<div class="corr fragment fade-up">On se relève&nbsp;: d'abord $a_y\gt 0$ (indication $\gt m$),<br>puis $a_y\lt 0$ (indication $\lt m$)&nbsp;: l'aiguille <b>monte</b> puis <b>descend</b>.</div>

<div class="corr corr-rq fragment fade-up">Ascenseur&nbsp;: au démarrage vers le haut $a_y\gt 0$ (indication $\gt m$),<br>à vitesse constante indication $=m$, à l'arrêt $a_y\lt 0$ (indication $\lt m$).</div>

---

<div class="plus"><span class="plus-t">💡 Pour aller plus loin</span>
Sur la courbe, l'aire bleue est égale à l'aire rouge.<br>
$$\begin{aligned}\int \left(\text{indication}-m\right)\mathrm{d}t&=\frac{m}{g}\int a_y\,\mathrm{d}t\\&=\frac{m}{g}\,\Delta v_y=0\end{aligned}$$
<small>Le bonhomme est immobile au début et à la fin&nbsp;: $\Delta v_y=0$.</small></div>

{{%/section%}}

---

[Retour site](https://coursphychi.github.io/tspe/newton/)