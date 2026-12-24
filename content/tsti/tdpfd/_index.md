+++
title = "TD : principe fondamental"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/tdpfd/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "" "mouvement" >}}

{{< titre titre="Du mouvement<br>aux forces" sous="TD sur le principe fondamental de la dynamique" dessin="tdpfd/skieur" l="440" >}}

---

{{%section%}}

{{< partie n="1" titre="Le parachutiste" sous="Lire les forces sur un graphique" dessin="tdpfd/p1" >}}

---

{{< runpython lang="vpython" mode="output" width="970" file="parachute.py" >}}
{{< /runpython >}}

---

<h3>L'altitude</h3>

{{< dessin "tdpfd/pos" 900 >}}

<p class="petit"><b>1.</b> Tracer l'allure de la vitesse. &nbsp; <b>2.</b> Tracer celle de l'accélération.</p>

---

{{< runpython lang="vpython" mode="output" width="960" height="650" file="parachutegraphes.py" >}}
{{< /runpython >}}

---

<h3>La vitesse</h3>

{{< dessin "tdpfd/vit" 900 >}}

<p class="petit">La pente de l'altitude ; négative puisqu'il descend.</p>

---

<h3>L'accélération</h3>

{{< dessin "tdpfd/acc" 900 >}}

<p class="petit">La pente de la vitesse ; positive quand il freine.</p>

---

<h3>Combien de phases ?</h3>

<p><b>3.</b> Décomposer le mouvement en 4 phases.</p>
<p><b>4.</b> Représenter, pour chacune, les forces qui s'exercent sur le parachutiste.</p>

---

<h3>Quatre phases</h3>

{{< dessin "tdpfd/phases" 860 >}}

---

{{< runpython lang="vpython" mode="output" width="970" file="parachuteforces.py" >}}
{{< /runpython >}}

---

<h3>Les forces</h3>

{{< dessin "tdpfd/forces" 960 >}}

---

<h3>Au moment du saut</h3>

<p><b>5.</b> Que vaut la résultante des forces ? <span class="petit mut">(masse avec le parachute : 80 kg)</span></p>
<div class="calcul">
<p class="fragment">On lit $a \approx \pu{10 m*s-2}$, vers le bas.</p>
<p class="fragment">$F = ma = 80\times 10 = \pu{800 N}$</p>
</div>
<p class="corr fragment">C'est le poids. Au départ, l'air ne freine pas encore.</p>

---

<h3>À l'ouverture</h3>

<p><b>6.</b> Que vaut la résultante quand le parachute s'ouvre ?</p>
<div class="calcul">
<p class="fragment">On lit $a \approx \pu{60 m*s-2}$, vers le haut : environ $6g$.</p>
<p class="fragment">$F = 80 \times 60 = \pu{4,8E3 N}$</p>
</div>
<p class="corr fragment">4,8 kN vers le haut. L'air exerce donc $4{,}8 + 0{,}8 = \pu{5,6 kN}$.</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Le coup de poing" sous="Un téléphone dans la main" dessin="tdpfd/p2" >}}

---

{{< slide class="plein" background-image="/poing.png" background-size="cover" >}}

---

<h3>L'accéléromètre a tout enregistré</h3>

<iframe data-src="/plotacc.html" style="display:block;margin:0 auto;width:1060px;height:490px;border:2px solid var(--encre);background:#fff"></iframe>
<p class="petit">On serre fermement le téléphone et on frappe dans le vide.</p>

---

<h3>Trois questions</h3>

<ul>
<li>À quel instant le téléphone va-t-il le plus vite, sachant qu'il part du repos ?</li>
<li>Quelle force maximale reçoit-il vers l'avant ? (masse : 200 g)</li>
<li>Et vers l'arrière ?</li>
</ul>

---

<h3>Réponses</h3>

<div class="calcul">
<p class="fragment">Tant que $a > 0$, la vitesse augmente. Maximum quand $a$ s'annule : vers $t = \pu{11,51 s}$, et non au sommet de la courbe.</p>
<p class="fragment">Vers l'avant : &nbsp; $F = ma = 0{,}200\times 35 = \pu{7,0 N}$</p>
<p class="fragment">Vers l'arrière : &nbsp; $F = 0{,}200\times 90 = \pu{18 N}$</p>
</div>
<p class="fragment">Le poing s'arrête plus brutalement qu'il ne part.</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Le skieur" sous="Une piste inclinée de 30°" dessin="tdpfd/p3" >}}

---

{{< slide background="#12304d" >}}

<img src="/skieur.png" alt="Skieur sur une pente de 30°" style="height:400px;margin:0 auto">

<p>Quelles forces s'exercent sur le skieur ? Que valent-elles ?<br>Quelle est son accélération ? <span class="petit mut">(sans frottement)</span></p>

---

<h3>La correction, pas à pas</h3>

<video controls style="width:1000px;margin:0 auto" src="/skieur.mp4"></video>

---

<h3>En résumé</h3>

<div class="cote inv">
<div class="fig" style="width:520px">{{< dessin "tdpfd/skieur" 520 >}}</div>
<div>
<p>La piste compense la part du poids qui appuie sur elle : &nbsp; $N = mg\cos\alpha$.</p>
<p>Reste la part <b>le long</b> de la pente : &nbsp; $F = mg\sin\alpha$.</p>
<p class="corr">$a = g\sin\alpha = \pu{4,9 m*s-2}$</p>
<p class="petit">La masse a disparu : léger ou lourd, même accélération.</p>
</div>
</div>

{{%/section%}}

---

{{< fin "mecanique" >}}
