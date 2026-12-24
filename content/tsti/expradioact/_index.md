+++
title = "La classe se désintègre"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/expradioact/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "expradioact" "matiere" >}}

{{< titre titre="La classe<br>se désintègre" sous="Expérience" dessin="radioact/hero" l="430" >}}

---

<h3>La règle</h3>

<div class="etapes">
<div><span class="no">1</span><p>Tout le monde commence debout.</p></div>
<div><span class="no">2</span><p>À chaque tour, chacun lance deux pièces.</p></div>
<div><span class="no">3</span><p>Pile et pile : on s'assoit, définitivement.</p></div>
</div>
<p class="ask">Combien de personnes debout au fil des tours ?<br>Tracer la courbe attendue.</p>

---

<h3>Pièces virtuelles</h3>

{{< anim "sort" >}}

---

<h3>Une classe virtuelle</h3>

{{< anim "classe" >}}

---

<p class="ask">Et avec toutes les terminales ?<br>Et avec tout La Rochelle ?</p>
<p>Combien de tours pour que la moitié soit assise ?</p>

---

<h3>De la classe à la ville</h3>

{{< anim "tailles" >}}

---

<h3>En Python</h3>

{{< runpython lang="python" height="540" mode="toggle" >}}
from random import random

N0 = 2000
N = N0
t = 0
print("|{:^10}|{:^15}|{:^15}|".format("tour", "survivants", "proportion"))
print("-"*44)
while N != 0 :            # tant qu'il y a des survivants
    print("|{:^10}|{:^15}|{:^15.1f}|".format(t, N, N/N0*100))
    for i in range(N) :   # pour chaque survivant
        if random() < 0.5 and random() < 0.5 :
            N = N - 1     # pile et pile
    t = t + 1             # tour suivant
print("|{:^10}|{:^15}|{:^15.1f}|".format(t, 0, 0))
{{< /runpython >}}

---

<h3>Combien de tours pour perdre la moitié ?</h3>

{{< anim "moitie" >}}

---

<h3>De la classe au noyau</h3>

<table class="t">
<tr><th>la classe</th><th>un échantillon radioactif</th></tr>
<tr><td>élève debout</td><td>noyau instable</td></tr>
<tr class="fragment"><td>s'asseoir</td><td>se désintégrer</td></tr>
<tr class="fragment"><td>1 chance sur 4 à chaque tour</td><td>probabilité $\lambda$ chaque seconde</td></tr>
<tr class="fragment"><td>2,4 tours</td><td>demi-vie $t_{1/2}$</td></tr>
</table>
<p class="fragment">Impossible de prévoir <b>qui</b> ; facile de prévoir <b>combien</b>.</p>

---

<p><a class="bouton" href="/tsti/radioact/#/2">Décroissance radioactive</a></p>

{{< fin "radioact" >}}
