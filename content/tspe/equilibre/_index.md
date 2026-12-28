+++
title = "Équilibre chimique"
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




# Évolution spontanée d'un système chimique

---


{{%section%}}

## Transformation non totale&nbsp;: l'équilibre chimique

---

Que se passe-t-il en terme d'avancement $x$ si une transformation chimique est non totale ?

---

L'avancement final est inférieur<br>à l'avancement maximal.

<div style="position:relative;margin:auto;border:solid #FF968D 5px;border-radius:5px;width:fit-content;padding:20px;">
$x_\mathrm{f} < x_\mathrm{max}$
</div>

---

En appelant taux d'avancement<br>le ratio $\tau=\frac{x_\mathrm{f}}{x_\mathrm{max}}$, cela revient à :

<br>

<div class="fragment fade-up" style="position:relative;margin:auto;border:solid #FF968D 5px;border-radius:10px;width:fit-content;padding:20px;">
<b class="imp">transformation non totale</b><br>
$\Leftrightarrow$<br>
$\color{#FF968D}\tau < 1$
</div>

---

Que peut-on alors dire de l'état final du système ?

<br>

<p class="fragment fade-up imp">L’ensemble des réactifs et produits de la réaction coexistent et leurs quantités de matière<br>n’évoluent plus dans le temps.</p>

<p class="fragment fade-up">C'est la caractéristique<br>d'un état d'<span class="imp">équilibre chimique</span>.</p>

---

### Exercice

<br>

Le fluorure d'hydrogène $\ce{HF}$ réagit avec l'eau<br>selon la réaction d'équation :

$$\ce{HF(aq) + H2O(ℓ) <=> F-(aq) + H3O+(aq)}$$

Une solution d'acide fluorhydrique est préparée en ajoutant du fluorure d'hydrogène ($n_0=\pu{1,0 mmol}$) dans de l'eau distillée pour former une solution de volume $V=\pu{1,0 L}$. Le pH de la solution vaut 3,2.

---

Calculer le taux d'avancement final $\tau$<br>de cette transformation et en déduire<br>son caractère total ou non total.

---

<p style="color:#16E7CF;">
Dressons le tableau d'avancement de la réaction :
</p>

{{< image-lignes src="/tabavhf.png" n="4" alt="Tableau d'avancement de la réaction entre HF et l'eau" >}}

---

<p style="color:#16E7CF;">
Si la réaction était totale, $\ce{HF}$ serait<br>le réactif limitant et on aurait donc :
</p>

<p class="fragment fade-up" style="color:#16E7CF;">
$$n_0-x_{max} = 0 \Rightarrow x_{max}=n_0$$
</p>

<p class="fragment fade-up" style="color:#16E7CF;">
D'où $x_{max}=\pu{1,0E-3 mol}$
</p>

---

<p style="color:#16E7CF;">
D'autre part, on connaît $\ce{[H_3O+]}_f$<br>grâce au pH à l'équilibre :
</p>

<div  class="fragment fade-up"style="color:#16E7CF;">

$$
\begin{aligned}
\ce{[H_3O+]}_f&=c°\times 10^{-\mathrm{pH}}\\\\
&=\pu{6,3E-4 mol*L-1}
\end{aligned}
$$

</div>

---

<p style="color:#16E7CF;">
À partir de $\ce{[H_3O+]}_f$, on peut déterminer $n_f(\ce{H3O+})$ :
</p>

<p class="fragment fade-up" style="color:#16E7CF;">
$n_f(\ce{H3O+})=\ce{[H_3O+]}_f\times V = \pu{6,3E-4 mol}$
</p>

<p class="fragment fade-up" style="color:#16E7CF;">
Or, d'après le tableau d'avancement, la quantité de matière finale en ions oxonium est aussi<br>l'avancement final de la réaction !
</p>

---

<p style="color:#16E7CF;">
Donc $x_f = \pu{6,3E-4 mol*L-1}$
</p>

<p class="fragment fade-up" style="color:#16E7CF;">
On peut maintenant calculer le taux d'avancement :
</p>

<div class="fragment fade-up" style="color:#16E7CF;">

$$\tau = \frac{x_f}{x_{max}} = \frac{\pu{6,3E-4}}{\pu{1,0E-3}} = 63\\%$$
</div>

<p class="fragment fade-up" style="color:#16E7CF;">
Comme $\tau <1$, on peut affirmer que<br>la transformation n'est pas totale.
</p>

---

{{< youtube-slide id="hd3EAzJ_McA" ratio="16x9" >}}


{{%note%}}
La particularité de l'acide fluorhydrique est de dissoudre les os (!) et aussi le verre (!!) mais cela serait bien plus lent et dangereux que dans la série.
Une alternative à l'inhumation et la crémation est ainsi la liquéfaction par hydrolyse alcaline (moins de gaz à effet de serre produit) ! Le terme utilisé, moins flippant : aquamation funéraire. On l'utilise aussi industriellement pour disposer du bétail malade (serait plus sûr).
{{%/note%}}


---

Comment s'établit l'état d'équilibre final ?

<p class="fragment fade-up">Il est dû à la compensation entre<br>la réaction dans son sens direct :<br>
$\color{#FF968D}\ce{\text{réactifs} -> \text{produits}}$
</p>

<div class="fragment fade-up">
Et la réaction dans le sens opposé (indirect) :
$\color{#FF968D}\ce{\text{produits} -> \text{réactifs}}$
</div>

---

On modélise ce double sens de la réaction<br>par une double flèche à simple pointe :

$\ce{\text{réactifs} \color{#FF968D}{<=>} \text{produits}}$

---

{{< scene nom="dyn" q="Une fois l'équilibre atteint, les réactions sont-elles <b>arrêtées</b>&nbsp;?" >}}

---

Que peut-on dire des vitesses de formation<br>et de disparition d'une espèce chimique<br>intervenant dans la réaction lorsque<br>l'équilibre chimique est atteint ?

---

La vitesse volumique de disparition d’un réactif A dans le sens direct doit être égale à sa vitesse volumique<br>de formation dans le sens indirect :

<div class="fragment fade-up">
$$\frac{\mathrm{d[A]}}{\mathrm{dt}}=-v_\mathrm{direct} + v_\mathrm{indirect} = 0$$
</div>

<div class="fragment fade-up">
D'où  $\mathrm{[A]=cste}$


---

C'est pour cela qu'on parle d'<span class="imp">équilibre dynamique</span> :

<p class="fragment fade-up">
Microscopiquement, les deux réactions opposées continuent à se faire mais macroscopiquement,<br>les effets se compensent.
</p>

{{%/section%}}

---

{{%section%}}

## Quotient de réaction

---

Soit une transformation modélisée par la réaction :

$$\ce{\nu_A A + \nu_B B <=> \nu_C C + \nu_D D}$$

<p class="fragment fade-up">
Le <span class="imp">quotient de réaction $\mathrm{Q_r}$</span> est une grandeur<br>sans dimension définie par&nbsp;:</p>

<div class="fragment fade-up" style="position:relative;margin:auto;border:solid #FF968D 5px;border-radius:10px;width:fit-content;padding:20px;">
$\displaystyle Q_r = \frac{a_\mathrm{C}^{\nu_\mathrm{C}}\times a_\mathrm{D}^{\nu_\mathrm{D}}}{a_\mathrm{A}^{\nu_\mathrm{A}}\times a_\mathrm{B}^{\nu_\mathrm{B}}}$
</div>

---

La grandeur $a_\mathrm{X}$ est l'<span class="imp">activité</span> de l'espèce $\ce{X}$.

<p class="fragment fade-up">C'est une grandeur sans dimension telle que&nbsp;:</p>

<div class="fragment fade-up" style="position:relative;margin:auto;border:solid #FF968D 5px;border-radius:10px;width:fit-content;padding:20px;">
<ul>
<li>$\displaystyle a_\mathrm{X}=\frac{\ce{[X]}}{c°}$ si $\ce{X}$ est un soluté<br>où $c°$ est la <span class="imp">concentration standard</span><br>
$c°= \pu{1 mol*L-1}$</li>
<li class="fragment fade-up">$a_\mathrm{X}=1$ pour un solvant</li>
<li class="fragment fade-up">$a_\mathrm{X}=1$ pour un solide</li>
</ul>
</div>

---

### Petit exercice

<br>

Dans $V=\pu{200 mL}$ d'eau distillée, on dissout totalement $m_1=\pu{0,30 g}$ de iodure de potassium $\ce{KI}$<br>et $m_2=\pu{0,30 g}$ de nitrate de plomb $\ce{Pb(NO3)_2}$.

---

Les ions iodures et les ions plomb peuvent<br>précipiter selon la réaction d'équation&nbsp;:

$$\ce{Pb^2+(aq) + 2 I-(aq) <=> PbI2(s)}$$

<p class="fragment fade-up">
Exprimer et calculer<br>le quotient de réaction initial $Q_{r\text{i}}$.
</p>

<div class="fragment fade-up">
Données :<br>
$M(\ce{KI})=\pu{166 g*mol-1}$<br>
$M(\ce{Pb(NO3)_2})=\pu{331 g*mol-1}$
</div>

---

<p style="color:#16E7CF;">
dissolution de $\ce{KI}$ :
</p>

<p class="fragment fade-up" style="color:#16E7CF;">
$$\ce{KI(s)\xrightarrow{\ce{H2O}} K^+(aq) + I-(aq)}$$ 
</p>


<p class="fragment fade-up" style="color:#16E7CF;">
dissolution de $\ce{Pb(NO3)2}$ :
</p>

<p class="fragment fade-up" style="color:#16E7CF;">
$$\ce{Pb(NO3)2(s)\xrightarrow{\ce{H2O}} Pb^2+(aq) + 2NO3-(aq)}$$ 
</p>

---

<div class="calcul" style="color:#16E7CF;">
<div class="ligne"><span>$\ce{[I-]_i}$</span><span>$\displaystyle =C(\ce{KI})$</span></div>
<div class="ligne fragment fade-up"><span>$\phantom{\ce{[I-]_i}}$</span><span>$\displaystyle =\frac{n(\ce{ KI})}{V}$</span></div>
<div class="ligne fragment fade-up"><span>$\phantom{\ce{[I-]_i}}$</span><span>$\displaystyle =\frac{\frac{m(\ce{KI})}{M(\ce{KI})}}{V}$</span></div>
<div class="ligne fragment fade-up"><span>$\phantom{\ce{[I-]_i}}$</span><span>$\displaystyle =\frac{\frac{0,30}{166}}{0,200}$</span></div>
<div class="ligne fragment fade-up"><span>$\phantom{\ce{[I-]_i}}$</span><span>$\displaystyle =\pu{9,0E-3 mol*L-1}$</span></div>
</div>

---

<div class="calcul" style="color:#16E7CF;">
<div class="ligne"><span>$\ce{[Pb^2+]_i}$</span><span>$\displaystyle =C(\ce{Pb(NO3)2})$</span></div>
<div class="ligne fragment fade-up"><span>$\phantom{\ce{[Pb^2+]_i}}$</span><span>$\displaystyle =\frac{\frac{m(\ce{Pb(NO3)2})}{M(\ce{Pb(NO3)2})}}{V}$</span></div>
<div class="ligne fragment fade-up"><span>$\phantom{\ce{[Pb^2+]_i}}$</span><span>$\displaystyle =\frac{\frac{0,30}{331}}{0,200}$</span></div>
<div class="ligne fragment fade-up"><span>$\phantom{\ce{[Pb^2+]_i}}$</span><span>$\displaystyle =\pu{4,5E-3 mol*L-1}$</span></div>
</div>

---

<div style="color:#16E7CF;">
<u>Rq</u> : pour $\ce{[NO3-]}$, on aurait
</div>

<div class="fragment fade-up" style="color:#16E7CF;">
$$
\begin{aligned}
\ce{[NO3-]_i} &={\color{#FFF056}2\times}C(\ce{Pb(NO3)2})\\\\
\end{aligned}
$$
</div>

---

<div style="color:#16E7CF;">
Calcul de $Q_{r\text{i}}$ :
</div>

<div class="fragment fade-up" style="color:#16E7CF;">

$$
Q_{r\text{i}}=\frac{a(\ce{PbI2})\_\text{i}}{a(\ce{Pb^2+})\_\text{i}\times a(\ce{I-})_\text{i}^2}
$$

</div>


<div class="fragment fade-up" style="color:#16E7CF;">

$$
\phantom{Q_{r\text{i}}}=\frac{1}{\frac{\ce{[Pb^2+]\_i}}{c°}\times \left(\frac{\ce{[I-]_i}}{c°}\right)^2}
$$

</div>

---

<div style="color:#16E7CF;">

$$
\begin{aligned}
Q_{r\text{i}}&=\frac{1}{\pu{4,5E-3}\times (\pu{9,0E-3})^2}\\\\
&=\pu{2,7E6}
\end{aligned}
$$

</div>



{{%/section%}}


---

{{%section%}}

## Évolution spontanée

---

Lorsqu'un système atteint l'équilibre chimique,<br>son quotient de réaction prend une valeur indépendante de la composition initiale<br>appelée <span class="imp">constante d'équilibre $K(T)$</span>.

<p class="fragment fade-up">$K(T)$ est sans unité et ne dépend<br>que de la température</p>

---

À l'équilibre :

<br>

<div class="fragment grow" style="position:relative;margin:auto;border:solid #FF968D 5px;border-radius:10px;width:fit-content;padding:20px;">
$\displaystyle Q_{r\text{,eq}}=K(T)$
</div>

---

<span class="imp">Un système chimique hors équilibre évolue spontanément de manière à rapprocher<br>le quotient de réaction de la constante d'équilibre. </span>

---

Dans quel sens évoluera la réaction si $Q_r<K(T)$ ?

<p class="fragment fade-up">(aide : on veut que $Q_r \nearrow$)</p>


---

<div style="position:relative;margin-left:auto;margin-right:auto;width:500px;max-width:100%;margin-bottom:-40px;margin-top:-40px;">
<img src="/doublefleche1.png" style="box-shadow:none;background:none;">
</div>
<br>
<div style="position:relative;margin-left:auto;margin-right:auto;width:300px;max-width:100%;margin-bottom:-40px;margin-top:-40px;">
<img src="/doublefleche2.png" style="box-shadow:none;background:none;">
</div>

<br>

- Si <b style="color:#FF968D">$Q_r < K(T)$</b>, la réaction évolue spontanément dans le <b style="color:#FF968D">sens direct</b> (consommation des réactifs et formation des produits)

---

<div style="position:relative;margin-left:auto;margin-right:auto;width:300px;max-width:100%;margin-bottom:-40px;margin-top:-40px;">
<img src="/doublefleche1.png" style="box-shadow:none;background:none;">
</div>
<br>
<div  style="position:relative;margin-left:auto;margin-right:auto;width:500px;max-width:100%;margin-bottom:-40px;margin-top:-40px;">
<img src="/doublefleche2.png" style="box-shadow:none;background:none;">
</div>

<br>

- Si <b style="color:#56C1FF">$Q_r > K(T)$</b>, la réaction évolue spontanément dans le <b style="color:#56C1FF">sens indirect</b> (consommation des produits<br>et formation des réactifs)


---

{{< scene nom="sens" >}}

---

{{< slide  background-image="/equchim.png" background-size="contain" background-transition="concave">}}

---

{{< youtube-slide id="nyoOhWLwN_g" ratio="short" >}}


{{%/section%}}

---

{{%section%}}

## Description microscopique

----

<p style="textsize:50em;">
<b style="color:#4C9DFF">●</b> + <b style="color:#5FE3E6">●</b> $\ce{<=>}$ <b style="color:#FFB02E">●</b> + <b style="color:#FF7A5C">●</b> 
</p>

---

  {{< scene nom="quotient" >}}

---

<!---
<style>
  /* Appliquez ces styles à votre fragment personnalisé */
  .fragment.barre {
    position: relative;
    display: inline-block;
  }
  /* Le pseudo-élément qui représente la barre */
  .fragment.barre::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    width: 0;
    height: 2px;
    background-color: black; /* Vous pouvez adapter la couleur */
    transition: width 0.5s ease; /* Ajustez la durée et le timing */
  }
  /* Lorsque le fragment est visible, la barre s'étend sur toute la largeur */
  .fragment.strike.visible::after {
    width: 100%;
  }
</style>
Inutile ici car placé dans le CSS global
--->

Lors d'un choc, si l'énergie cinétique dépasse<br> un seuil d'activation, la réaction se fait. 

<p class="fragment fade-up">Sinon, il y a collision élastique.</p>

<p class="fragment fade-up" style="color:#FFF056;">$K$ mesure combien de fois la réaction est plus probable dans le sens direct que dans le sens indirect.</p>

<p class="fragment fade-up">Pour $K=3$ par exemple, un choc entre deux réactifs<br>a 3 fois plus de chance de donner lieu à une réaction qu'un choc entre deux produits.</p>

---

<p style="color:#56C1FF;">Le quotient de réaction mesure, lui, combien de fois<br>il est plus probable de se rencontrer pour les produits que pour les réactifs.</p>

<p class="fragment fade-up">Pour $Q_r=3$ par exemple, deux réactifs ont 3 fois moins de chance de s'entrechoquer que deux produits.</p>

---

À l'équilibre, la réaction directe et la réaction inverse doivent se faire au même rythme.

<p class="fragment fade-up" style="margin-bottom:0;">Donc :<br>
$\color{#56C1FF}(\text{proba que deux réactifs se rencontrent}) $</p>

<p class="fragment fade-up" style="margin:0;">$\times$<br>
$\color{#FFF056}(\text{proba que les réactifs réagissent})$</p>

<p class="fragment fade-up" style="margin:0;">$=$<br>
$\color{#56C1FF}(\text{proba que deux produits se rencontrent})$</p>

<p class="fragment fade-up" style="margin:0;">$\times$<br>
$\color{#FFF056}(\text{proba que les produits réagissent})$</p>

---

Ce qui peut se réécrire&nbsp;:

<p class="fragment fade-up" style="margin-bottom:0;">$\color{#56C1FF}\frac{\text{proba que deux produits se rencontrent}}{\text{proba que deux réactifs se rencontrent}}$</p>

<p class="fragment fade-up" style="margin:0;">$=$</p>

<p class="fragment fade-up" style="margin-top:0;">$\color{#FFF056}\frac{\text{proba que les réactifs réagissent}}{\text{proba que les produits réagissent}}$</p>

<div class="fragment fade-up">
On a retrouvé 

${\color{#56C1FF}Q_{r,\mathrm{eq}}} = \color{#FFF056}K$
</div>

{{%/section%}}

---

[Retour site](https://coursphychi.github.io/tspe/equilibre/)