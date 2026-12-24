+++
title = "Transport de l'électricité"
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

<!-- Style de Terminale STI2D : briques, couleurs et shortcodes décrits en tête de static/css/sti2d.css ; dessins : static/sti2d/transport/ ; animations : static/js/sti2d/ -->

{{< sti2d-scripts "transport" "energie" >}}

{{< titre titre="Transport de l'électricité" sous="Pourquoi 400 000 volts au&#8209;dessus de nos têtes ?" dessin="transport/hero" l="430" >}}

---

{{%section%}}

{{< partie n="1" titre="Le réseau" sous="De la centrale à la prise" dessin="transport/p1" >}}

---

<h3>Du 400 kV au 230 V</h3>

{{< dessin "transport/reseau" 1100 >}}

---

<h3>Comme un réseau routier</h3>

<table class="t">
<tr><td><b>réseau de transport</b></td><td>autoroutes et nationales</td><td>400 kV, 225 kV, 90 kV, 63 kV</td></tr>
<tr class="fragment"><td><b>réseau de distribution</b></td><td>routes départementales</td><td>20 kV, puis 400 V et 230 V</td></tr>
<tr class="fragment"><td><b>postes de transformation</b></td><td>échangeurs</td><td></td></tr>
</table>

{{%note%}}
Transport : RTE. Distribution : Enedis.
{{%/note%}}

---

<h3>Les acteurs</h3>

<img class="cadre-img" src="/transpdistr.png" alt="Production, transport, distribution et fourniture d'électricité" style="width:1080px">

---

<iframe data-src="https://arcg.is/1jmLKL0" style="width:1080px;height:590px;display:block;margin:0 auto;border:2px solid var(--encre);background:#fff" allowfullscreen></iframe>

---

<p class="ask">Pourquoi de si hautes tensions sur les grandes distances ?</p>
<p class="ask fragment">Et comment change-t-on une tension ?</p>

{{%/section%}}

---

{{%section%}}

{{< partie n="2" titre="Pertes en ligne" sous="Un câble chauffe" dessin="transport/p2" >}}

---

<h3>Effet Joule</h3>

<p>Un conducteur de résistance $R$ parcouru par un courant dissipe de la chaleur.</p>
<div class="deux">
<p class="formule">$P_J = R \times I^2$</p>
<div class="leg">
<span>$P_J$</span><span>puissance dissipée</span><span>W</span>
<span>$R$</span><span>résistance</span><span>Ω</span>
<span>$I$</span><span>intensité efficace</span><span>A</span>
</div>
</div>
<p class="fragment">Deux fois plus de courant : <span class="corr">quatre fois plus de pertes</span></p>

---

<h3>La même puissance, plusieurs tensions</h3>

{{< anim "ligne" >}}

---

<h3>Le raisonnement</h3>

<div class="etapes">
<div><span class="no">1</span><p>La ville réclame une puissance $P = U \times I$, imposée.</p></div>
<div class="fragment"><span class="no">2</span><p>Si $U$ augmente, $I = P/U$ diminue.</p></div>
<div class="fragment"><span class="no">3</span><p>Les pertes $R\,I^2$ diminuent comme le <b>carré</b> de $I$.</p></div>
</div>
<p class="fragment">Tension × 100 : &nbsp; intensité ÷ 100, &nbsp; pertes <span class="corr">÷ 10 000</span></p>

---

<h3>Pourtant, $P_J = \dfrac{U_R^{\,2}}{R}$…</h3>

<p class="petit ask">Faudrait-il donc baisser la tension ?</p>

{{< dessin "transport/chute" 900 >}}

<p class="petit fragment">$U_R$ est la tension aux bornes du <b class="oc">câble</b>, pas celle de la <b class="bl">ligne</b>. Pertes : $\dfrac{10^2}{1} = \pu{100 W}$ sur $\pu{10 kW}$.</p>

---

<h3>On élève la tension d'un facteur 100</h3>

<table class="t">
<tr><th></th><th>1 000 V</th><th>100 000 V</th></tr>
<tr><td>intensité $I$</td><td>10 A</td><td><span class="fragment">0,10 A</span></td></tr>
<tr><td>chute de tension $U_R = R\,I$</td><td>10 V</td><td><span class="fragment">0,10 V</span></td></tr>
<tr><td>pertes $U_R^{\,2}/R$</td><td>100 W</td><td><span class="fragment">0,010 W</span></td></tr>
</table>
<p class="fragment">Les deux formules disent la même chose : <span class="imp">il faut augmenter $U$</span>.</p>

---

<h3>Et le facteur de puissance ?</h3>

<p>Pour une puissance utile $P$, la ligne transporte $S = \dfrac{P}{k}$.</p>
<p class="formule moy fragment">$I = \dfrac{S}{U} = \dfrac{P}{k \times U}$</p>
<p class="fragment">$k$ faible : plus d'intensité pour le même service, donc plus de pertes.</p>

---

{{< qcm-sti
    q=`Une ligne de 0,45 Ω·km<sup>−1</sup>, longue de 4,0 km, est parcourue par 100 A. Elle dissipe…`
    a1=`180 W`
    a2=`1,8 kW`
    a3=`4,5 kW`
    a4=`18 kW`
    bonne="4"
    expl=`R = 0,45 × 4,0 = 1,8 Ω ; P<sub>J</sub> = 1,8 × 100² = 18 000 W.` >}}

{{%/section%}}

---

{{%section%}}

{{< partie n="3" titre="Transformateurs" sous="Changer de tension sans contact" dessin="transport/p3" >}}

---

{{< slide class="plein" background-image="/transfopuissance.jpg" background-size="cover" >}}

---

<h3>Dans la rue, au laboratoire</h3>

<div class="deux">
<img class="cadre-img" src="/transfoligne.png" alt="Transformateur sur un poteau" style="height:370px">
<img class="cadre-img" src="/transfolycee.png" alt="Transformateur démontable de lycée" style="height:370px">
</div>

---

<h3>Comment ça marche ?</h3>

{{< dessin "transport/transfo" 900 >}}

<p class="fragment petit">Le courant alternatif du primaire crée un champ magnétique variable, qui fait naître une tension dans chaque spire du secondaire.<br>En continu, le champ ne varie pas : aucune tension.</p>

{{%note%}}
Expérience au lycée : https://vimeopro.com/user36345481/enseignement-scientifique-terminale-videos-dexperiences/video/420615225
{{%/note%}}

---

{{< anim "transfo" >}}

---

<h3>Rapport de transformation</h3>

<p class="formule">$m = \dfrac{N_2}{N_1} = \dfrac{U_2}{U_1} = \dfrac{I_1}{I_2}$</p>
<p class="fragment">Transformateur idéal : toute la puissance passe, $U_1 I_1 = U_2 I_2$.<br>Si la tension est multipliée par $m$, l'intensité est divisée par $m$.</p>

---

{{< qcm-sti
    q=`Pour passer de 20 kV à 230 V, avec 4 000 spires au primaire, il faut au secondaire…`
    a1=`46 spires`
    a2=`230 spires`
    a3=`4 600 spires`
    a4=`350 000 spires`
    bonne="1"
    expl=`m = 230 / 20 000 = 0,0115 ; N<sub>2</sub> = 0,0115 × 4 000 = 46.` >}}

---

<h3>Isoler sans changer la tension</h3>

<div class="cote">
<div>
<p>Aucun fil ne relie primaire et secondaire : c'est l'<span class="imp">isolation galvanique</span>.</p>
<p class="fragment">Avec $m = 1$, la tension reste la même, mais toucher un seul fil du secondaire ne ferme aucun circuit.</p>
<p class="fragment petit">Exemple : la prise « rasoir » des salles de bain.</p>
</div>
<img class="cadre-img" src="/giftransfoisolement.gif" alt="Transformateur d'isolement" style="width:520px">
</div>

{{%/section%}}

---

{{%section%}}

{{< partie n="4" titre="Se protéger" sous="Les personnes, puis le matériel" dessin="transport/p4" >}}

---

<h3>C'est l'intensité qui tue</h3>

{{< dessin "transport/seuils" 1100 >}}

<div class="calcul fragment" style="font-size:.88em">
<p>Corps humain, peau humide : environ $\pu{1000 \Omega}$</p>
<p>Sous 230 V : &nbsp; $I = \dfrac{230}{1000} = \pu{0,23 A}$</p>
</div>

{{%note%}}
Ordres de grandeur en courant alternatif 50 Hz, d'après l'INRS ; la durée du contact compte aussi.
{{%/note%}}

---

<h3>Protéger les personnes</h3>

<ul>
<li><b>Isolation</b> des conducteurs</li>
<li class="fragment"><b>Mise à la terre</b> des carcasses métalliques</li>
<li class="fragment"><b>Très basse tension</b> : moins de 50 V en milieu sec, 25 V en milieu humide</li>
<li class="fragment"><b>Disjoncteur différentiel</b></li>
</ul>

---

<h3>Le différentiel compare l'aller et le retour</h3>

{{< dessin "transport/differentiel" 940 >}}

<p class="fragment">S'il manque plus de 30 mA au retour, du courant s'échappe : il coupe tout.</p>

---

<h3>Protéger le matériel</h3>

<div class="cases">
<div style="width:500px"><h2>fusible</h2><p>Un fil qui fond quand l'intensité est trop grande.</p><p class="petit">À remplacer.</p></div>
<div style="width:500px"><h2>disjoncteur</h2><p>Un interrupteur qui s'ouvre seul en cas de surintensité.</p><p class="petit">À réenclencher.</p></div>
</div>
<p class="fragment">Ils évitent la surchauffe des câbles, donc l'incendie.<br>Ils ne protègent pas les personnes : ils ne réagissent qu'à plusieurs ampères.</p>

---

{{< qcm-sti
    q=`Une personne touche la phase. 40 mA la traversent. Qu'est-ce qui la sauve ?`
    a1=`le fusible de 16 A`
    a2=`le disjoncteur de 20 A`
    a3=`le différentiel de 30 mA`
    a4=`le compteur`
    bonne="3"
    expl=`40 mA ne représentent rien pour un fusible de 16 A, mais dépassent le seuil du différentiel.` >}}

{{%/section%}}

---

{{%section%}}

{{< youtube-slide id="paTSnR25r2Q" ratio="4x3" >}}

---

{{< youtube-slide id="9GeXkussHfw" ratio="16x9" >}}

{{%note%}}
Ouverture d'un sectionneur : l'arc électrique s'étire sur plusieurs mètres.
{{%/note%}}

{{%/section%}}

---

{{< fin "transport" >}}
