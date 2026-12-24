+++
title = "Énergie et puissance"
outputs = ["Reveal"]
deck_css = "css/sti2d.css"
[reveal_hugo]
theme = "white"
width = 1120
height = 700
margin = 0.09
center = false
transition = "slide"
highlight_theme = "atom-one-dark-reasonable"
+++

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/egie/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "egie" "energie" >}}

{{< titre titre="Énergie et puissance" sous="Combien, et à quel rythme" dessin="egie/hero" l="400" >}}

---

<h3>Trouvez les erreurs</h3>

<video controls style="height:540px;margin:0 auto" src="/vidmetro.mp4"></video>

{{%note%}}
Récupérer l'énergie des tourniquets du métro : combien d'énergie par passage ? à quelle puissance ? L'énergie n'est pas gratuite, elle vient des passagers.
{{%/note%}}

---

{{%section%}}

{{< partie n="1" titre="Le stock et le débit" sous="Énergie, puissance, rendement" dessin="egie/p1" >}}

---

<h3>L'énergie</h3>

<p>Capacité à changer une température, un mouvement, une altitude…</p>
<p class="fragment">Une sorte de monnaie : elle change de forme et de mains,<br>le total ne varie jamais.</p>
<p class="imp fragment">L'énergie se conserve.</p>
<p class="fragment"><a class="bouton" href="https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_fr.html">Simulation : formes d'énergie</a></p>

---

{{< youtube-slide id="BKfufXnupMA" ratio="16x9" >}}

---

<h3>La puissance</h3>

{{< dessin "egie/debit" 880 >}}

---

<h3>Puissance moyenne</h3>

<div class="deux">
<p class="formule">$P = \dfrac{\Delta E}{\Delta t}$</p>
<p class="formule">$\Delta E = P \times \Delta t$</p>
</div>
<div class="leg">
<span>$\Delta E$</span><span>énergie échangée</span><span>J</span>
<span>$\Delta t$</span><span>durée</span><span>s</span>
<span>$P$</span><span>puissance moyenne</span><span>W</span>
</div>
<p class="fragment">Monter 10 kg de 6,0 m en 12 s : &nbsp; $P = \dfrac{10 \times 9{,}8 \times 6{,}0}{12} = \pu{49 W}$</p>

---

<h3>Du voyant au réacteur</h3>

{{< dessin "egie/echelle" 1110 >}}

---

{{< youtube-slide id="S4O5voOCqAQ" ratio="16x9" >}}

{{%note%}}
Un champion cycliste sur piste contre un grille-pain de 700 W.
{{%/note%}}

---

<h3>Le kilowattheure</h3>

{{< dessin "egie/kwh" 760 >}}

<p class="fragment">$\pu{1 kW*h} = \pu{1E3 W} \times \pu{3600 s} = \pu{3,6E6 J}$</p>

---

{{< qcm-sti
    q=`Un radiateur de 1 500 W fonctionne pendant 4 h. Quelle énergie consomme-t-il ?`
    a1=`375 W·h`
    a2=`6,0 kW·h`
    a3=`6,0 kJ`
    a4=`1 504 W·h`
    bonne="2"
    expl=`1,5 kW × 4 h = 6,0 kW·h, soit 6,0 × 3,6 = 22 MJ.` >}}

---

<h3>Rendement</h3>

{{< dessin "egie/rendement" 800 >}}

<p class="formule fragment">$\eta = \dfrac{P_\text{utile}}{P_\text{fournie}} = \dfrac{E_\text{utile}}{E_\text{fournie}}$</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="De l'énergie à la puissance" sous="Lire une pente" dessin="egie/p2" >}}

---

<h3>À quel rythme l'énergie augmente-t-elle maintenant ?</h3>

{{< anim "pente" >}}

---

<h3>Puissance instantanée</h3>

<p class="formule">$p(t) = \dfrac{\mathrm{d}E}{\mathrm{d}t}$</p>
<p>La puissance instantanée est la <span class="imp">dérivée</span> de l'énergie par rapport au temps :<br>la pente de la tangente à la courbe $E(t)$.</p>
<p class="fragment petit mut">$\mathrm{d}t$ : une durée $\Delta t$ aussi petite que l'on veut. $\mathrm{d}E$ : l'énergie échangée pendant cette durée.</p>

---

<h3>Un cycliste pendant 20 minutes</h3>

{{< dessin "egie/cycliste" 720 >}}

<p>Puissance à $t = \pu{5 min}$ ? à $t = \pu{18 min}$ ? &nbsp; Tracer $p(t)$.</p>

---

<h3>Trois segments, trois pentes</h3>

<div class="cote">
<div class="calcul" style="font-size:.86em">
<p>0 à 10 min : &nbsp; $\dfrac{\pu{120E3 J}}{10 \times \pu{60 s}} = \pu{200 W}$</p>
<p>10 à 15 min : &nbsp; $\dfrac{\pu{120E3 J}}{5 \times \pu{60 s}} = \pu{400 W}$</p>
<p>15 à 20 min : &nbsp; pente nulle, $\pu{0 W}$</p>
</div>
{{< dessin "egie/cycliste-p" 520 >}}
</div>

---

<h3>Avec un relevé de mesures</h3>

{{< anim "mesures" >}}

{{%note%}}
En pratique on ne dispose que de points. La pente au point i est à peu près celle du segment qui joint ses deux voisins. C'est le calcul demandé dans le TP Python.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="De la puissance à l'énergie" sous="Mesurer une aire" dessin="egie/p3" >}}

---

<h3>Puissance × durée : une aire</h3>

{{< anim "aire" >}}

---

<h3>Énergie échangée entre $t_1$ et $t_2$</h3>

<p>C'est l'<span class="imp">aire sous la courbe</span> $p(t)$ entre ces deux instants.</p>
<p class="formule fragment">$E = \displaystyle\int_{t_1}^{t_2} p(t)\,\mathrm{d}t$</p>
<p class="fragment petit">$\int$ est un S étiré, pour « somme » : on additionne tous les petits rectangles de hauteur $p(t)$ et de largeur $\mathrm{d}t$.</p>

---

<h3>Un dispositif de chauffage</h3>

{{< dessin "egie/chauffage" 720 >}}

<p>Énergie totale consommée entre 0 et 120 s ? &nbsp; Tracer $E(t)$.</p>

---

<h3>Deux rectangles</h3>

<div class="cote">
<div class="calcul">
<p>Un rectangle : &nbsp; $50 \times 30 = \pu{1,5 kJ}$</p>
<p>Au total : &nbsp; $E = \pu{3,0 kJ}$</p>
<p>Entre 30 et 90 s, $E$ reste constante.</p>
</div>
{{< dessin "egie/chauffage-e" 540 >}}
</div>

---

<h3>Avec un relevé de mesures</h3>

{{< anim "rect" >}}

---

<h3>Aller et retour</h3>

{{< dessin "egie/bilan" 980 >}}

---

{{< qcm-sti
    q=`La puissance reçue par une batterie baisse, tout en restant positive. L'énergie stockée…`
    a1=`diminue`
    a2=`reste constante`
    a3=`augmente de moins en moins vite`
    a4=`augmente de plus en plus vite`
    bonne="3"
    expl=`p &gt; 0 : l'aire continue de grandir. p diminue : la pente de E(t) s'adoucit.` >}}

{{%/section%}}

---

{{< fin "egiepuiss" >}}
