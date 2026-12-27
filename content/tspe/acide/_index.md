+++
title = "Acide/Base"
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
</style>


# Acide/Base


---

{{%section%}}

{{< slide  background-image="/ptcomacide-sombre.png" background-size="contain" background-transition="concave">}}

---

Quel est le point commun de ces acides ?

{{%note%}}
La présence d'atome d'hydrogène ne fait pas systématiquement d'une molécule un acide !
Exemple du méthane ou de l'éthanol.
Il faut que la molécule puisse donner facilement cet atome d'hydrogène une fois dissoute dans l'eau.	
{{%/note%}}

---


<span>Définition d'un <span class="imp">acide</span><br>de <b>Brønsted</b> :</span>
<br>
<br>

<div class="fragment fade-up" style="position:relative;margin:auto;width:fit-content;">
<div style = "border:solid #FF968D 5px; border-radius:10px;padding: 20px 40px 30px 40px; font-size:1.1em">
 Espèce chimique capable de<br>
<span class="imp">céder un ion hydrogène $\ce{H+}$</span> 
</div></div>


---

<span>Définition d'une <b style="color:#56C1FF;">base</b><br>de <b>Brønsted</b> :</span>
<br>
<br>

<div class="fragment fade-up" style="position:relative;margin:auto;width:fit-content;">
<div style = "border:solid #56C1FF 5px; border-radius:10px;padding: 20px 40px 30px 40px; font-size:1.1em">
 Une espèce chimique capable de<br>
<span class="imp" style="color:#56C1FF;">capter un ion hydrogène $\ce{H+}$</span>
</div></div>



{{%/section%}}

---

{{% section %}}

## Couples acide-base

---

En cédant un <span style="color:#FFF056;font-weight:bold">proton</span>, un acide $\color{#FF968D}\ce{AH}$<br>se transforme en sa base conjuguée $\color{#56C1FF}\ce{A-}$&nbsp;:

$\ce{\color{#FF968D}AH\color{white} --> \color{#56C1FF}A- \color{white} + \color{#FFF056}H+}$


---

<span style = "border:solid #fff 5px;width:40%;padding: 20px 20px 25px 20px;">
$\ce{(\color{#FF968D}{AH}/\color{#56C1FF}{A-})}$ est un <span style="font-weight:bold">couple</span> <span style="color:#FF968D;">acide</span>-<span style="color:#56C1FF;">base</span></span>

---

Exemples : <br><br>

$($$\ce{\color{#FF968D}{CH3COOH}}$$/$<span class="fragment">$\color{#56C1FF}\ce{CH3COO-}$</span>$)$

<p class="fragment fade-up">acide éthanoïque / ion éthanoate</p>

<br>

<p class="fragment fade-up">
$($<span class="fragment">$\ce{\color{#FF968D}{NH4+}}$</span>$/$$\color{#56C1FF}\ce{NH3}$$)$
</p>

<p class="fragment fade-up">ion ammonium / ammoniac</p>

---

Les deux exemples précédents font partie<br>de deux familles chimiques ayant<br>des propriétés acidobasiques :
<br><br>
<ul>
<li class="fragment fade-up">acide carboxylique / ion carboxylate</li>
<br>
<li class="fragment fade-up">ion ammonium / amine</li>
</ul>


---

{{< slide  background-image="/couplecarbo.svg" background-size="contain" background-transition="concave">}}

---

{{< slide  background-image="/coupleamine.svg" background-size="contain" background-transition="concave">}}

---

Autre exemple :


<p class="fragment fade-up" style="margin-top:1em;">$($$\ce{\color{#FF968D}{H2CO3}}$$/$<span class="fragment">$\color{#56C1FF}\ce{HCO3-}$</span>$)$</p>
<span class="fragment">acide carbonique / ion hydrogénocarbonate</span>


<p class="fragment fade-up" style="margin-top:2em;">
$($<span class="fragment">$\ce{\color{#FF968D}{HCO3-}}$</span>$/$ <span>$\color{#56C1FF}\ce{CO3^2-}$</span>$)$</p>
<span class="fragment fade-up">ion hydrogénocarbonate / ion carbonate</span>

{{%note%}}
Le petit nom de l'ion hydrogénocarbonate est l'ion bicarbonate
{{%/note%}}

---

Que peut-on dire de l'acide carbonique $\ce{\color{#FF968D}H2CO3}$ ?

<br>

<div style="position:relative;margin-left:auto;margin-right:auto;width:400px;max-width:100%;margin-bottom:-2em;margin-top:-1.5em;">
<img src="/carbonique-sombre.png" style="box-shadow:none;background:none;">
</div>

<br>

<p class="fragment fade-up">C'est un <b style="color:#FF968D">diacide</b> !</p>

---

<u>Remarque</u>

l'acide carbonique est formé par la réaction<br>du dioxyde de carbone dissous avec l'eau :

<p class="fragment fade-up">
$$\ce{CO2 (aq) + H2O (\ell) -> H2CO3 (aq)}$$
</p>

<p class="fragment fade-up">Il est responsable de l'acidification des océans !</p>

---

Et que peut-on dire de l'ion bicarbonate $\ce{HCO3-}$ ?

<p class="fragment fade-up">C'est à la fois la base de l'acide carbonique<br>et l'acide de l'ion carbonate.</p>

<p class="fragment fade-up">On dit qu'il s'agit d'une espèce <b style="color:#61D836;">amphotère</b><br>
ou d'un  <b style="color:#61D836;">ampholyte</b>.

{{%note%}}
amphotère est l'adjectif associé au nom ampholyte
{{%/note%}}

---

<u>Remarque</u>

Le caractère amphotère de l'ion bicarbonate<br>lui permet de jouer un rôle de <b style="color:#61D836;">tampon</b>. 

<p class="fragment fade-up">
Une <b style="color:#61D836;">solution tampon</b> est une solution dont le pH varie peu lors de l'addition d'une petite quantité d'un acide, d'une base ou lors d'une légère dilution. 
</p>

<p class="fragment fade-up">
Dans le sang, l'ion bicarbonate participe<br>ainsi à la régulation du pH.
</p>


---

Dernier exemple :

<br>

<div class="cadre-apres" style="position:relative;margin:auto;border:solid 5px #FFF056;border-radius:10px;width:fit-content;padding:10px 40px 40px 40px">

<p class="fragment fade-up">$($$\ce{\color{#FF968D}{H3O+}}$$/$ <span class="fragment">$\color{#56C1FF}\ce{H2O}$</span>$)$</p>
<span class="fragment"><span class="imp">ion oxonium</span> / <u>eau</u></span>

<br>

<p class="fragment fade-up">
$($<span class="fragment">$\ce{\color{#FF968D}{H2O}}$</span> $/$ <span>$\color{#56C1FF}\ce{HO-}$</span>$)$</p>
<span class="fragment"><u>eau</u> / <b style="color:#56C1FF ;">ion hydroxyde</b></span>

</div>

---

Que peut-on dire de l'eau ?

<br>

<p class="fragment fade-up">L'eau est une espèce <b style="color:#61D836;">amphotère</b>.<p>

<p class="fragment fade-up">ou</p>

<p class="fragment fade-up">L'eau est un <b style="color:#61D836;">ampholyte</b>.<p>



{{% /section %}}


---

{{< scene nom="couples" q="Acide, base, ou <b>les deux</b>&nbsp;?" >}}

---

{{% section %}}

## Réaction acido-basique

---

C'est la réaction entre l'acide d'un couple<br> et la base d'un autre couple.

<p class="fragment fade-up">Il y a alors échange d'<b style="color:#FFF056 ;">un ion hydrogène $\color{#FFF056}\ce{H+}$</b><br>donné par l'acide et capté par la base.</p>

---

Soient les couples $\ce{({\color{#FF968D}A\color{#FFF056}H}/\ce{A-})}$ et $\ce{(BH/{\ce{\color{#56C1FF}B-}})}$,<br>
la réaction entre $\ce{\color{#FF968D}A\color{#FFF056}H}$ et $\color{#56C1FF}\ce{B-}$ s'écrit&nbsp;:

<br>

<div class="fragment fade-up" style="position:relative;margin:auto;width:fit-content;border:solid 6px #61D836;padding:0 50px 0 50px;border-radius:10px">
$$\ce{\color{#FF968D}A\color{#FFF056}H\color{white} + \color{#56C1FF}B^- \color{white}  ->A- + BH}$$
</div>




---

{{< scene nom="echange" >}}

---

Exemple :

Écrire la réaction entre l'ammoniac $\color{#56C1FF}\ce{NH_3}$<br>
et l'acide ethanoïque $\ce{\color{#FF968D}CH3COO\color{#FFF056}H}$.

Les deux couples acide-base mis en jeu&nbsp;: 
$\ce{(NH4+/{\color{#56C1FF}NH_3})}$ et $(\ce{\color{#FF968D}CH3COO\color{#FFF056}H}/\ce{CH_3COO-})$
<br><br>
<p class="fragment fade-up">$\ce{{\color{#FF968D}CH_3COO\color{#FFF056}H} +{\color{#56C1FF}NH_3}  -> CH_3COO- + NH4+}$</p>

---

{{< slide auto-animate="" >}}

Exemple :

Écrire la réaction entre<br>l'ammoniac $\ce{NH_3}$ et l'eau $\ce{H2O}$.

Les trois couples acide-base mis en jeu&nbsp;: 
$\ce{(NH4+/NH_3)}$, $(\ce{H3O+}/\ce{H2O})$ et $(\ce{H2O}/\ce{OH-})$

<br>

<div class="fragment fade-up" style="position:relative;margin:auto;width:fit-content;border:solid 6px #61D836;padding:0 50px 0 50px;border-radius:10px">
$$\ce{H2O + NH_3 -> OH- + NH4+}$$
</div>

---

Exemple :

Écrire la réaction entre l'acide éthanoïque $\ce{CH3COOH}$ et l'eau $\ce{H2O}$.

<div class="fragment fade-up" style="position:relative;margin:auto;width:fit-content;border:solid 6px #61D836;padding:0 50px 0 50px;border-radius:10px; font-size:0.9em">
$$\ce{CH3COOH + H2O -> CH3COO- + H3O+}$$
</div>


{{% /section %}}

---

{{% section %}}

## Le potentiel Hydrogène ($\text{pH}$)

---

{{< slide  background-image="/phscale.png" background-size="60%" background-transition="concave">}}

---

Lorsqu'une espèce acide $\ce{AH}$ est ajoutée à une solution aqueuse, l'acide cède un ion hydrogène<br>à l'eau qui forme un ion oxonium $\ce{H3O+}$.

<p class="fragment fade-up">ajout de $\ce{AH}$ $\Rightarrow$  $\ce{[H3O+]}$<span class="fragment"><b style="color:#FF968D">➚</b></span></p>

<br>

<div class="fragment fade-up"><span style="font-weight:normal">Et on sait aussi que si on ajoute<br>une espèce acide ($\ce{AH}$) en solution, $\text{pH}$</span><span class="fragment"><b style="color:#56C1FF">➘</b></span>
</div>


---

**Le $\text{pH}$ est lié à la concentration<br>en ions oxonium $\ce{[H3O+]}$.**

<p class="fragment fade-up">Quand l'un augmente, l'autre <span class="fragment">diminue</span>.</p>

---

Définition du pH :

<div class="fragment fade-up" style = "position:relative;margin:auto;border:solid #FF968D 5px;width:fit-content;padding: 20px 40px 20px 40px;border-radius:20px;margin-bottom:1em;">
$$\displaystyle\text{pH} = -\log\left(\frac{\ce{[H3O+]}}{c^\circ}\right)$$
</div>

<ul>
<li class="fragment fade-up"> le pH est sans unité</li>
<li class="fragment fade-up"> $c^\circ = \pu{1 mol*L-1}$<br>(concentration standard)</li>
</ul>

---

{{< slide  background-image="/logcalc-sombre.png" background-size="80%" background-transition="concave">}}


---

Si  $\ce{[H3O+]}=\pu{1E-8 mol * L-1}$, <br>

<p class="fragment fade-up" style="color:#61D836;">$\text{pH}=$ <span class="fragment">$8,0$</span></p>

<br>

<p class="fragment fade-up">Si  $\ce{[H3O+]}=\pu{1,0E-12 mol * L-1}$, </p>

<p class="fragment fade-up" style="color:#61D836;">$\text{pH}=$ <span class="fragment">$12,00$</span></p>


---

Si  $\ce{[H3O+]}=\pu{2,5E-2 mol * L-1}$,

<p class="fragment fade-up" style="color:#61D836;">$\text{pH}=$ <span class="fragment">$1,60$</span></p>

<br>

<p class="fragment fade-up">Si  $\ce{[H3O+]}=\pu{8,4E-13 mol * L-1}$,</p>

<p class="fragment fade-up" style="color:#61D836;">$\text{pH}=$ <span class="fragment" >$12,08$</span></p>

---

<u>Précision sur la précision</u> 🧐


<p class="fragment fade-up">Le nombre de chiffres significatifs de la concentration en ions oxonium correspond<br>au nombre de chiffres <b>après la virgule</b> du pH.</p>

<p class="fragment fade-up">En effet, la partie entière ne donne que<br>l'ordre de grandeur (la puissance de 10)<br>de la concentration (la mantisse de la notation scientifique reste donc indéterminée)</p>

---

Mais en pratique, les pH s'écrivent généralement avec <b>un seul chiffre après la virgule</b> car cela correspond à la précision des pH-mètres.

<p class="fragment fade-up">Or cela implique une concentration à un seul chiffre significatif&nbsp;! Mais c'est rarissime<br>que cela soit respecté dans les sujets...</p>

<p class="fragment fade-up">En pratique, lorsqu'on passe<br>de pH à concentration, on garde deux chiffres significatifs (à tort mais c'est comme ça).</p> 


---

{{< scene nom="ph" q="Le pH baisse d'<b>une</b> unité. Par combien la concentration en ions oxonium est-elle multipliée&nbsp;?" >}}

---

Pour obtenir $\ce{[H3O+]}$ à partir du $\text{pH}$ ?
<br><br>

<div class="fragment fade-up" style = "position:relative;margin:auto;border:solid #FF968D 5px;width:fit-content;padding: 20px 40px 20px 40px;border-radius:20px;">
$$\ce{[H3O+]} = c^\circ\times10^{-\text{pH}}$$
</div>

---

{{< slide  background-image="/10puisscalc-sombre.png" background-size="80%" background-transition="concave">}}


---

<p>Si  $\text{pH}=7,0$ </p>

<p class="fragment fade-up" style="color:#61D836;">$\ce{[H3O+]}=$ <span class="fragment">$\pu{1,0E-7 mol * L-1}$</span></p>

<br>


<p class="fragment fade-up">Si  $\text{pH}=1,0$ </p>

<p class="fragment fade-up" style="color:#61D836;">$\ce{[H3O+]}=$ <span class="fragment">$\pu{1,0E-1 mol * L-1}$</span></p>


---

<p>Si  $\text{pH}=9,8$ </span></p>

<p class="fragment fade-up" style="color:#61D836;">$\ce{[H3O+]}=$ <span class="fragment">$\pu{1,6E-10 mol * L-1}$</span></p>

<br>

<p class="fragment fade-up">Si  $\text{pH}=0,5$ </span></p>

<p class="fragment fade-up" style="color:#61D836;">$\ce{[H3O+]}=$ <span class="fragment">$\pu{3,2E-1 mol * L-1}$</span></p>


---

Comment mesure-t-on le pH ?

---

{{< slide  background-image="/phmetre.png" background-size="60%" background-transition="concave">}}
**pH-mètre** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
<br><br><br><br><br><br><br><br>

---

{{< slide  background-image="/papierph.png" background-size="20%" background-transition="concave">}}

{{% fragment %}} papier pH<br> bandelette test {{% /fragment %}}
<br>
<br>

---

<img src="/royalpH.png" width="60%">

---


{{< slide  background-image="/chourouge.png" background-size="50%" background-transition="concave">}}


Chou rouge


---
{{< slide  background-image="/hortensia.png" background-size="70%" background-transition="concave">}}

Hortensias
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>

{{% /section %}}

---
{{% section %}}
### Petit exercice

---

On fait barboter $n=\pu{5,0E-3 mol}$<br>de chlorure d'hydrogène $\ce{HC\ell (g)}$<br>dans $V=\pu{500 mL}$ d'eau.

La dissociation du chlorure d'hydrogène<br>est totale et l'équation de la réaction est :
$$\ce{HC\ell (g) + H2O (\ell) -> H3O+ (aq) + C\ell^- (aq)} $$

Que vaut le pH de la solution ?

---

Et si on dilue la solution 10 fois, que devient le pH ?

{{% /section %}}

---

[Retour site](https://coursphychi.github.io/tspe/acide/)