+++
title = "Cohésion et solubilité"
outputs = ["Reveal"]
deck_css = "css/premiere.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Style de 1re spé (aplats, dessins naïfs) : static/css/premiere.css, où les briques sont décrites en tête de fichier (.tav : tableau d'avancement).
  Couleur d'une partie : <i data-part="…" hidden></i> dans sa première diapo. Charges + en rouge, − en bleu ; ponts hydrogène en rose ; graisses et queues en jaune.
  Dessins : static/cohesion/ · Animations : static/js/premiere/cohesion.js · Votes : shortcode qcm-ciel (clic ou touches 1 à 5 ; Maj retire un vote ; → révèle la réponse)
-->

{{< premiere-scripts "cohesion" >}}

{{%section%}}

<div class="hero">
<i data-part="intro" hidden></i>
<img src="/cohesion/hero.svg" alt="Un cristal ionique, des ions entourés de molécules d’eau et une micelle">
<h1>Cohésion et solubilité</h1>
<p class="sub">Ce qui retient les particules, et comment les séparer</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bleu" hidden></i>
<img src="/cohesion/p-cristal.svg" alt="Cristal ionique">
<span class="num">1</span>
<h2>La cohésion des solides</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Un cristal de sel contient autant d'ions $\ce{Na+}$ que d'ions $\ce{Cl-}$. Pourquoi <span class="nb">tient-il&nbsp;?</span>`
    a1=`les ions de même signe ne se repoussent pas dans un solide`
    a2=`chaque ion est surtout entouré d'ions de signe opposé`
    a3=`les ions partagent des électrons`
    a4=`la gravitation les rapproche`
    bonne="2"
    expl=`Attractions et répulsions coexistent, mais les voisins les plus proches comptent le plus.` >}}

{{%note%}}
Conceptions visées : liaison covalente entre Na et Cl ; attraction et répulsion qui s'annuleraient. Laisser formuler l'idée de distance.
{{%/note%}}

---

<p>L'interaction entre deux charges <span class="imp">faiblit avec la distance</span>.</p>
<div class="fragment fade-up"><img class="dessin" style="width:920px" src="/cohesion/signes.svg" alt="Répulsion entre charges de même signe, attraction entre charges de signes opposés, plus faible à grande distance"></div>
<p class="fragment fade-up">Les voisins les plus proches comptent le plus.</p>

---

<p>Dans un <span class="imp">solide ionique</span>, les ions sont empilés régulièrement.</p>
<div class="fragment fade-up"><img class="dessin" style="width:860px" src="/cohesion/cristal.svg" alt="Autour d’un ion, les plus proches voisins sont de signe opposé"></div>
<p class="fragment fade-up">Les attractions l'emportent&nbsp;: le sel ne fond qu'à <b>801&nbsp;°C</b>.</p>

{{%note%}}
En trois dimensions, chaque ion du chlorure de sodium a six plus proches voisins de signe opposé, puis douze voisins de même signe, 1,4 fois plus loin.
{{%/note%}}

---

<div class="sw" data-w="cristal"></div>

{{%note%}}
Faire prévoir avant d'agir : que se passe-t-il si un choc décale la moitié haute d'un rang ? Les flèches représentent la force moyenne sur un ion, calculée à partir de la loi en 1/d². Un métal, lui, se déforme sans casser : ses électrons libres suivent.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Le sucre est formé de molécules, <b>neutres</b>. Qu'est-ce qui les retient <span class="nb">entre elles&nbsp;?</span>`
    a1=`rien&nbsp;: elles sont posées les unes sur les autres`
    a2=`des liaisons covalentes`
    a3=`des attractions entre charges partielles`
    a4=`la pression de l'air`
    bonne="3"
    expl=`Neutre ne veut pas dire sans charges&nbsp;: une molécule polaire a un côté $\delta+$ et un côté $\delta-$.` >}}

---

<h3>Molécules polaires</h3>
<p>Chaque côté <b>δ−</b> se place devant un côté <b>δ+</b> d'une voisine.</p>
<div class="fragment fade-up"><img class="dessin" style="width:780px" src="/cohesion/dipoles.svg" alt="Molécules polaires rangées, côtés de signes opposés face à face"></div>
<p class="fragment fade-up">Même principe que le cristal ionique, avec des charges<br>bien plus petites&nbsp;: l'attraction est <span class="imp">plus faible</span>.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Le diiode $\ce{I2}$ est apolaire. À 20&nbsp;°C, <span class="nb">c'est…</span>`
    a1=`forcément un gaz&nbsp;: rien ne retient ses molécules`
    a2=`un liquide`
    a3=`un solide`
    img="/cohesion/q-i2.svg" alt="Molécule de diiode"
    bonne="3"
    expl=`Même apolaires, des molécules voisines s'attirent.` >}}

{{%note%}}
Montrer un flacon de diiode. Conception visée : pas de polarité, donc pas d'attraction.
{{%/note%}}

---

<p>Les électrons bougent sans cesse&nbsp;: le nuage penche tantôt d'un côté, tantôt de l'autre.</p>
<div class="fragment fade-up"><img class="dessin" style="width:960px" src="/cohesion/fluctue.svg" alt="Le nuage d’une molécule penche, le nuage voisin penche avec lui"></div>
<p class="fragment fade-up">Le sens change sans arrêt, mais δ+ fait toujours face à δ−&nbsp;:<br>l'<span class="imp">attraction demeure</span>.</p>

---

<div class="sw" data-w="london"></div>

{{%note%}}
Comparer F2, Cl2, Br2, I2 : plus la molécule est grosse, plus son nuage se déforme. Puis « Éloigner » : les deux nuages fluctuent toujours, mais sans rapport l'un avec l'autre.
{{%/note%}}

---

<h3>Interactions de Van der Waals</h3>
<p>Attractions entre charges partielles, <span class="imp">permanentes ou passagères</span>.</p>
<ul>
<li class="fragment fade-up">Elles existent entre <b>toutes</b> les molécules, polaires ou non.</li>
<li class="fragment fade-up">Elles sont d'autant plus fortes que les nuages électroniques<br>sont <span class="imp">polarisables</span> (faciles à déformer).</li>
<li class="fragment fade-up">Les <b>grosses</b> molécules sont les plus polarisables.</li>
</ul>

{{%note%}}
Polaire n'est pas toujours synonyme de plus forte cohésion : I2, apolaire, fond à 114 °C, HCl, polaire, à −114 °C. La taille compte autant.
{{%/note%}}

---

<div><img class="dessin" style="width:860px" src="/cohesion/halogenes.svg" alt="À 20 °C, le difluor et le dichlore sont des gaz, le dibrome un liquide, le diiode un solide"></div>
<p class="fragment fade-up">Plus la molécule est grosse, plus l'attraction est forte.</p>

{{%note%}}
Pour voir le dibrome liquide et le diiode solide, deux vidéos, qui montrent surtout leur réaction avec l'aluminium : https://youtu.be/XrH7eJl1wQc et https://youtu.be/bnfLSGPbUEw
{{%/note%}}

---

{{< youtube-slide id="uhfXbSSrabw" ratio="16x9" >}}

{{%note%}}
Gecko : adhérence par interactions de Van der Waals, grâce à des milliards de lamelles microscopiques.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Ces trois molécules ont toutes 18&nbsp;électrons. Laquelle bout à la température <span class="nb">la plus haute&nbsp;?</span>`
    a1=`l'éthane $\ce{CH3-CH3}$`
    a2=`le fluorométhane $\ce{CH3-F}$`
    a3=`le méthanol $\ce{CH3-OH}$`
    a4=`toutes à la même`
    bonne="3"
    expl=`Et de loin&nbsp;: plus de 140&nbsp;°C d'écart avec les deux autres.` >}}

{{%note%}}
Même nombre d'électrons, donc des nuages de taille comparable : la différence vient d'ailleurs. Le fluorométhane, polaire, est tentant.
{{%/note%}}

---

<div><img class="dessin" style="width:960px" src="/cohesion/dixhuit.svg" alt="Éthane −89 °C, fluorométhane −78 °C, méthanol 65 °C"></div>
<p class="fragment fade-up">La polarité fait gagner 11&nbsp;°C. Le <span class="imp">pont hydrogène</span>, bien davantage.</p>

---

<h3>Le pont hydrogène</h3>
<div><img class="dessin" style="width:700px" src="/cohesion/pont.svg" alt="Un hydrogène lié à un oxygène, face au doublet non liant d’un autre oxygène"></div>
<p class="fragment fade-up">Attraction entre un <b>hydrogène</b> lié à <b style="color:#ff95ca">N, O ou F</b><br>et un <b style="color:#8fcdff">doublet non liant</b> d'un autre atome <b style="color:#ff95ca">N, O ou F</b>.</p>

{{%note%}}
L'unique électron de H est attiré par l'atome électronégatif : son noyau, presque nu, peut s'approcher très près du doublet voisin. Le pont est dix à vingt fois moins solide que la liaison covalente.
{{%/note%}}

---

<p>Chaque molécule d'eau peut former <span class="imp">quatre</span> ponts hydrogène.</p>
<div class="fragment fade-up"><img class="dessin" style="width:600px" src="/cohesion/eau.svg" alt="Une molécule d’eau reliée à quatre voisines"></div>

---

<div><img class="dessin" style="width:760px" src="/cohesion/anomalie.svg" alt="Températures d’ébullition de H₂O, H₂S, H₂Se et H₂Te"></div>
<p class="fragment fade-up">Sans eux, l'eau bouillirait vers −80&nbsp;°C.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`Quand l'eau bout, qu'est-ce qui <span class="nb">se rompt&nbsp;?</span>`
    a1=`les liaisons covalentes $\ce{O-H}$`
    a2=`les ponts hydrogène entre molécules`
    a3=`les deux`
    a4=`rien`
    bonne="2"
    expl=`La vapeur est encore faite de molécules $\ce{H2O}$, mais éloignées les unes des autres.` >}}

{{%note%}}
Conception visée : les bulles contiendraient du dihydrogène et du dioxygène.
{{%/note%}}

---

{{< youtube-slide id="sBZfPmIcS-E" ratio="16x9" >}}

---

{{< youtube-slide id="moITG5Q7zzI" ratio="16x9" >}}

---

<p class="ask">Pourquoi la glace flotte-t-elle&nbsp;?</p>
<div class="fragment fade-up"><img class="dessin" style="width:820px" src="/cohesion/glace.svg" alt="Hexagones creux dans la glace, molécules plus serrées dans l’eau liquide"></div>
<p class="fragment fade-up">À la fusion, des molécules comblent les trous&nbsp;:<br>l'eau liquide est <span class="imp">plus dense</span> que la glace.</p>

---

{{< youtube-slide id="zRUFzJrDtq0" ratio="16x9" >}}

---

{{< youtube-slide id="UukRgqzk-KE" ratio="16x9" >}}

---

<p>Les deux brins de l'<b>ADN</b> sont reliés par des ponts hydrogène.</p>
<div class="fragment fade-up"><img class="dessin" style="width:900px" src="/cohesion/bases.svg" alt="Deux ponts entre A et T, trois entre G et C"></div>
<p class="fragment fade-up">Assez solides pour tenir, assez faibles pour s'ouvrir.</p>

---

<p class="ask">Qu'est-ce qui assure la cohésion de ces solides&nbsp;?</p>
<table class="tav serre co-t">
<tr class="eq"><th>Solide</th><th>Fusion</th><th>Cohésion</th></tr>
<tr><th>sel $\ce{NaCl}$</th><td>801&nbsp;°C</td><td><span class="fragment fade-up">attraction entre ions</span></td></tr>
<tr><th>sucre $\ce{C12H22O11}$<br>8 groupes $\ce{O-H}$</th><td>186&nbsp;°C</td><td><span class="fragment fade-up">ponts hydrogène<br>et Van der Waals</span></td></tr>
<tr><th>naphtalène $\ce{C10H8}$<br>apolaire</th><td>80&nbsp;°C</td><td><span class="fragment fade-up">Van der Waals</span></td></tr>
</table>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="violet" hidden></i>
<img src="/cohesion/p-solv.svg" alt="Ion entouré de molécules d’eau">
<span class="num">2</span>
<h2>Dissoudre un solide ionique</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Une molécule d'eau s'approche d'un ion $\ce{Na+}$. Quel côté <span class="nb">lui présente-t-elle&nbsp;?</span>`
    a1=`ses hydrogènes`
    a2=`son oxygène`
    a3=`n'importe lequel`
    a4=`aucun&nbsp;: elle s'éloigne`
    img="/cohesion/q-na.svg" alt="Un ion Na⁺ et une molécule d’eau"
    bonne="2"
    expl=`L'oxygène porte la charge partielle $\delta-$&nbsp;: c'est lui que le cation attire.` >}}

---

<div class="sw" data-w="dissoudre"></div>

{{%note%}}
Observer d'abord l'orientation des molécules au bord du cristal, puis les coins qui partent. Compter les ions avec CaCl2. Avec l'hexane, rien ne se passe. L'agitation réelle est bien plus rapide, et il y a beaucoup plus de molécules d'eau.
{{%/note%}}

---

<div><img class="dessin" style="width:900px" src="/cohesion/solvat.svg" alt="Oxygène vers le cation, hydrogènes vers l’anion"></div>

---

<p>La dissolution se fait en <span class="imp">trois étapes</span>.</p>
<div class="fragment fade-up"><img class="dessin" style="width:980px" src="/cohesion/etapes.svg" alt="Dissociation, solvatation, dispersion"></div>

---

{{< youtube-slide id="xdedxfhcpWo" ratio="16x9" >}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Compléter l'équation de dissolution du chlorure de calcium&nbsp;: <span class="nb">$\ce{CaCl2(s) ->}$ …</span>`
    a1=`$\ce{CaCl2(aq)}$`
    a2=`$\ce{Ca^2+(aq) + Cl2^2-(aq)}$`
    a3=`$\ce{Ca^2+(aq) + 2 Cl-(aq)}$`
    a4=`$\ce{Ca+(aq) + Cl-(aq)}$`
    bonne="3"
    expl=`Les ions chlorure restent séparés. Les charges se compensent&nbsp;: $+2 - 1 - 1 = 0$.` >}}

{{%note%}}
Erreur fréquente : garder l'indice 2 dans l'ion.
{{%/note%}}

---

<div><img class="dessin" style="width:820px" src="/cohesion/neutre.svg" alt="CaCl₂ donne un ion Ca²⁺ et deux ions Cl⁻"></div>
<p class="fragment fade-up">L'équation conserve les <b>éléments</b> et la <span class="imp">charge</span>.</p>

---

<p class="ask">Écrire les équations de dissolution de<br>$\ce{NaCl}$, $\ce{CuSO4}$, $\ce{Na2SO4}$, $\ce{FeCl3}$.</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}$</p>
<p class="fragment fade-up">$\ce{CuSO4(s) -> Cu^2+(aq) + SO4^2-(aq)}$</p>
<p class="fragment fade-up">$\ce{Na2SO4(s) -> 2 Na+(aq) + SO4^2-(aq)}$</p>
<p class="fragment fade-up">$\ce{FeCl3(s) -> Fe^3+(aq) + 3 Cl-(aq)}$</p>
</div>

---

<p>On dissout entièrement une quantité <i>n</i> de $\ce{CaCl2}$.</p>
<div class="fragment fade-up">
<table class="tav">
<tr class="eq"><th>État</th><th>Avancement<br>(mol)</th><th>CaCl₂ (s)</th><th><i class="op">⟶</i>Ca²⁺ (aq)</th><th><i class="op">+</i>2 Cl⁻ (aq)</th></tr>
<tr><th>initial</th><th><i>x</i> = 0</th><td><i>n</i></td><td>0</td><td>0</td></tr>
<tr><th>en cours</th><th><i>x</i></th><td><i>n</i> − <i>x</i></td><td><i>x</i></td><td>2<i>x</i></td></tr>
<tr><th>final</th><th><i>x</i><sub>max</sub> = <i>n</i></th><td class="nul">0</td><td><i>n</i></td><td>2<i>n</i></td></tr>
</table>
</div>
<div class="formule moy fragment fade-up">$[\ce{Ca^2+}] = \dfrac{n}{V} = C \qquad [\ce{Cl-}] = \dfrac{2\,n}{V} = 2\,C$</div>

---

<p class="ask">On dissout $\pu{3,5 mmol}$ de $\ce{CuCl2}$ pour obtenir $\pu{70 mL}$ de solution. Quelles sont les concentrations des ions&nbsp;?</p>
<div class="calcul" style="font-size:.86em">
<p class="fragment fade-up">$\ce{CuCl2(s) -> Cu^2+(aq) + 2 Cl-(aq)}$</p>
<p class="fragment fade-up">$C = \dfrac{n}{V} = \dfrac{\pu{3,5E-3 mol}}{\pu{70E-3 L}} = \pu{5,0E-2 mol*L-1}$</p>
<p class="fragment fade-up">$[\ce{Cu^2+}] = C = \pu{5,0E-2 mol*L-1}$</p>
<p class="fragment fade-up">$[\ce{Cl-}] = 2\,C = \pu{1,0E-1 mol*L-1}$</p>
</div>

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="vert" hidden></i>
<img src="/cohesion/p-amp.svg" alt="Ampoule à décanter contenant deux liquides">
<span class="num">3</span>
<h2>Solubilité et extraction</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Pourquoi l'huile et l'eau ne se <span class="nb">mélangent-elles pas&nbsp;?</span>`
    a1=`leurs molécules se repoussent`
    a2=`l'huile est moins dense`
    a3=`les molécules d'eau s'attirent trop bien entre elles`
    a4=`l'huile est plus visqueuse`
    bonne="3"
    expl=`Pour faire une place à l'huile, l'eau devrait rompre des ponts hydrogène, sans rien recevoir de comparable en échange.` >}}

{{%note%}}
Conceptions visées : répulsion entre huile et eau, rôle de la densité. L'éthanol, moins dense que l'eau, s'y mélange parfaitement.
{{%/note%}}

---

<p>Se mélanger, c'est <b>perdre</b> des attractions et en <b>gagner</b> d'autres.</p>
<div class="fragment fade-up"><img class="dessin" style="width:980px" src="/cohesion/melange.svg" alt="Eau et hexane non miscibles, eau et éthanol miscibles, diiode soluble dans l’hexane"></div>

---

<h3>Prévoir une solubilité</h3>
<p>Une espèce est bien soluble dans un solvant avec lequel<br>elle a des <span class="imp">interactions semblables</span> aux siennes.</p>
<ul>
<li class="fragment fade-up"><b style="color:#8fcdff">Eau</b>&nbsp;: espèces ioniques, ou capables de former des ponts hydrogène.</li>
<li class="fragment fade-up"><b style="color:#ffd84d">Solvant apolaire</b>&nbsp;: espèces apolaires.</li>
</ul>
<p class="petit fragment fade-up">Solubilité&nbsp;: masse maximale que l'on peut dissoudre dans un litre de solution, en $\pu{g*L-1}$.</p>
<p class="petit fragment fade-up">Deux liquides sont <b>miscibles</b> s'ils forment un mélange homogène.</p>

---

{{< youtube-slide id="BZJK4gWHQW0" ratio="16x9" >}}

---

<p class="ask">Vitamine A&nbsp;: longue chaîne de C et de H, un groupe $\ce{O-H}$.<br>Vitamine C&nbsp;: petite molécule, quatre groupes $\ce{O-H}$.</p>
<p>Laquelle se stocke dans les graisses&nbsp;?</p>
<p class="fragment fade-up">La vitamine <span class="corr">A</span>, dont la chaîne apolaire l'emporte.</p>
<p class="fragment fade-up">La vitamine C forme de nombreux ponts hydrogène avec l'eau&nbsp;:<br>l'excès est éliminé dans les urines.</p>

---

{{< qcm-ciel tag="À votre avis"
    q=`On ajoute de l'eau à une boisson anisée&nbsp;: elle <span class="nb">se trouble. Pourquoi&nbsp;?</span>`
    a1=`l'eau réagit avec l'anis`
    a2=`l'arôme est moins soluble dans le nouveau mélange`
    a3=`l'eau apporte de l'air`
    a4=`l'alcool s'évapore`
    bonne="2"
    expl=`L'anéthol est très soluble dans l'éthanol, très peu dans l'eau&nbsp;: il se sépare en minuscules gouttelettes.` >}}

{{%note%}}
Exemple de solubilité dans un solvant en mélange, au programme. Expérience possible avec un extrait d'anis alimentaire.
{{%/note%}}

---

{{< qcm-ciel tag="À votre avis"
    q=`Du diiode est dissous dans l'eau. On ajoute de l'hexane, on agite. Où se retrouve <span class="nb">le diiode&nbsp;?</span>`
    a1=`il reste dans l'eau`
    a2=`moitié-moitié`
    a3=`presque entièrement dans l'hexane`
    a4=`entre les deux liquides`
    bonne="3"
    expl=`Il y est des dizaines de fois plus soluble.` >}}

---

<div class="sw" data-w="ampoule"></div>

{{%note%}}
Hexane et diiode d'abord, puis les ions cuivre. Avec le dichlorométhane, les phases sont inversées : seule la densité a changé. Avec l'éthanol, plus rien à séparer.
{{%/note%}}

---

<h3>Extraction liquide-liquide</h3>
<p>Faire passer une espèce dissoute dans un <span class="imp">autre solvant</span>,<br>non miscible avec le premier, où elle est <b>plus soluble</b>.</p>
<p class="fragment fade-up">Le liquide de plus grande densité se place <span class="imp">en dessous</span>.</p>

---

<h3>Choisir un solvant extracteur</h3>
<p>Il doit&nbsp;:</p>
<ul>
<li class="fragment fade-up">dissoudre l'espèce <b>mieux</b> que le solvant de départ&nbsp;;</li>
<li class="fragment fade-up">n'être <b>pas miscible</b> avec lui&nbsp;;</li>
<li class="fragment fade-up">présenter le moins de <b>dangers</b> possible, et s'évaporer facilement.</li>
</ul>

---

<div><img class="dessin" style="width:1040px" src="/cohesion/extraction.svg" alt="Verser, agiter et dégazer, laisser décanter bouchon ôté, recueillir"></div>

{{%note%}}
Dégazer sous la hotte ou vers un endroit où il n'y a personne : l'agitation évapore un peu de solvant, et la pression monte. Ôter le bouchon avant de vider, sinon l'air ne peut pas entrer et l'écoulement s'arrête.
{{%/note%}}

---

{{< youtube-slide id="iHk2tV8KwUI" ratio="16x9" >}}

---

<p class="ask">Séparer le diiode et le sulfate de cuivre d'une solution aqueuse</p>
<div><img class="dessin" style="width:820px" src="/cohesion/donnees.svg" alt="Solubilités et couleurs du diiode et du sulfate de cuivre dans l’eau et dans l’hexane"></div>
<p class="fragment fade-up">On ajoute de l'<b>hexane</b>, moins dense que l'eau. On agite, on laisse décanter.</p>
<p class="fragment fade-up"><span class="corr">En haut, hexane et diiode, rose.<br>En bas, eau et sulfate de cuivre, bleue.</span></p>

{{%note%}}
L'eau et l'hexane ne sont pas miscibles. À faire en démonstration, sous la hotte.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="orange" hidden></i>
<img src="/cohesion/p-savon.svg" alt="Micelle">
<span class="num">4</span>
<h2>Les savons</h2>
</div>

---

{{< qcm-ciel tag="À votre avis"
    q=`Pour décrocher une tache de graisse avec de l'eau, quelle espèce <span class="nb">faut-il ajouter&nbsp;?</span>`
    a1=`une espèce très soluble dans l'eau`
    a2=`une espèce très soluble dans la graisse`
    a3=`une espèce qui a de l'affinité pour les deux`
    a4=`une espèce qui détruit la graisse`
    bonne="3"
    expl=`Une partie dans l'eau, l'autre dans la graisse&nbsp;: elle fait le lien.` >}}

---

<p>Un savon contient des ions <span class="imp">carboxylate</span> à longue chaîne.</p>
<p style="font-size:1.25em"><b style="color:#ffd84d">CH<sub>3</sub>–(CH<sub>2</sub>)<sub>16</sub></b>–<b style="color:#8fcdff">COO<sup>−</sup></b></p>
<div class="fragment fade-up"><img class="dessin" style="width:880px" src="/cohesion/stearate.svg" alt="Ion stéarate : une queue apolaire et une tête chargée"></div>

{{%note%}}
Ion stéarate, accompagné d'un ion Na+ ou K+. Dire « ion », et non « molécule de savon ».
{{%/note%}}

---

<h3>Une espèce amphiphile</h3>
<ul>
<li class="fragment fade-up"><b style="color:#8fcdff">Hydrophile</b>&nbsp;: qui a de l'affinité pour l'eau (≠ hydrophobe).</li>
<li class="fragment fade-up"><b style="color:#ffd84d">Lipophile</b>&nbsp;: qui a de l'affinité pour les graisses (≠ lipophobe).</li>
<li class="fragment fade-up"><span class="imp">Amphiphile</span>&nbsp;: les deux à la fois, dans deux parties différentes.</li>
</ul>

---

{{< qcm-ciel tag="À votre avis"
    q=`Sur quel schéma le savon est-il <span class="nb">bien placé&nbsp;?</span>`
    a1=`le a`
    a2=`le b`
    a3=`les deux`
    a4=`aucun`
    img="/cohesion/q-sens.svg" alt="Schéma a : têtes dans la graisse ; schéma b : queues dans la graisse"
    bonne="2"
    expl=`La queue, lipophile, se mêle à la graisse. La tête, hydrophile, reste dans l'eau.` >}}

---

<div class="sw" data-w="savon"></div>

{{%note%}}
Augmenter lentement la quantité de savon : la surface se couvre d'abord, puis la tache, qui s'arrondit et se décroche ; enfin des micelles apparaissent.
{{%/note%}}

---

<div><img class="dessin" style="width:860px" src="/cohesion/micelle.svg" alt="Film d’ions en surface, et micelle au cœur de l’eau"></div>
<p class="fragment fade-up">Dans les deux cas, les queues sont <span class="imp">à l'abri de l'eau</span>.</p>

---

<div><img class="dessin" style="width:960px" src="/cohesion/lavage.svg" alt="Les queues s’ancrent, la tache s’arrondit, puis se décroche"></div>
<p class="fragment fade-up">Les gouttelettes, couvertes de têtes négatives, se <span class="imp">repoussent</span>&nbsp;:<br>elles ne se rejoignent pas, et l'eau les emporte.</p>

---

{{< youtube-slide id="YnyYsEBJ80I" ratio="16x9" >}}

---

<h3>Les tensioactifs</h3>
<p>Espèces amphiphiles, qui se placent à la frontière entre deux milieux.</p>
<ul>
<li class="fragment fade-up"><b>Détergents</b>&nbsp;: lessives, liquides vaisselle, shampooings.</li>
<li class="fragment fade-up"><b>Émulsifiants</b>&nbsp;: mayonnaise, crèmes cosmétiques, peintures.</li>
<li class="fragment fade-up"><b>Agents moussants</b>&nbsp;: mousse à raser, extincteurs.</li>
</ul>

{{%note%}}
Dans la mayonnaise, c'est la lécithine du jaune d'œuf qui empêche l'huile et l'eau de se séparer.
{{%/note%}}

{{%/section%}}

---

{{%section%}}

<div class="part-title">
<i data-part="bilan" hidden></i>
<h2>Bilan</h2>
</div>

---

{{< qcm-ciel
    q=`La cohésion du chlorure de potassium $\ce{KCl}$ est due…`
    a1=`à des ponts hydrogène`
    a2=`à l'attraction entre ions de signes opposés`
    a3=`à des liaisons covalentes`
    a4=`à des interactions de Van der Waals`
    bonne="2"
    expl=`C'est un solide ionique&nbsp;: ions $\ce{K+}$ et $\ce{Cl-}$.` >}}

---

{{< qcm-ciel
    q=`Le butane $\ce{C4H10}$ est un gaz, la paraffine $\ce{C25H52}$ un solide. <span class="nb">Pourquoi&nbsp;?</span>`
    a1=`la paraffine est ionique`
    a2=`ses molécules, plus grandes, s'attirent davantage`
    a3=`elle forme des ponts hydrogène`
    a4=`ses liaisons covalentes sont plus fortes`
    bonne="2"
    expl=`Même type d'interaction, mais un nuage électronique bien plus grand.` >}}

---

{{< qcm-ciel
    q=`Entre quelles molécules y a-t-il des ponts <span class="nb">hydrogène&nbsp;?</span>`
    a1=`$\ce{CH4}$`
    a2=`$\ce{H2S}$`
    a3=`$\ce{NH3}$`
    a4=`$\ce{CH3-O-CH3}$`
    bonne="3"
    expl=`Il faut un hydrogène <b>lié</b> à N, O ou F. Dans $\ce{CH3-O-CH3}$, tous les hydrogènes sont liés à des carbones.` >}}

---

{{< qcm-ciel
    q=`Autour d'un ion $\ce{Cl-}$ en solution, les molécules d'eau présentent…`
    a1=`leur oxygène`
    a2=`leurs hydrogènes`
    a3=`un côté au hasard`
    a4=`leurs doublets non liants`
    bonne="2"
    expl=`Les hydrogènes portent les charges partielles $\delta+$.` >}}

---

{{< qcm-ciel
    q=`Compléter&nbsp;: <span class="nb">$\ce{Al2(SO4)3(s) ->}$ …</span>`
    a1=`$\ce{2 Al^3+(aq) + 3 SO4^2-(aq)}$`
    a2=`$\ce{Al2^3+(aq) + 3 SO4^2-(aq)}$`
    a3=`$\ce{2 Al^3+(aq) + SO4^2-(aq)}$`
    a4=`$\ce{3 Al^3+(aq) + 2 SO4^2-(aq)}$`
    bonne="1"
    expl=`Charges&nbsp;: $2 \times 3 - 3 \times 2 = 0$.` >}}

---

{{< qcm-ciel
    q=`On dissout $\ce{MgCl2}$ à la concentration $C = \pu{0,10 mol*L-1}$. <span class="nb">$[\ce{Cl-}]$ vaut…</span>`
    a1=`$\pu{0,050 mol*L-1}$`
    a2=`$\pu{0,10 mol*L-1}$`
    a3=`$\pu{0,20 mol*L-1}$`
    a4=`$\pu{0,30 mol*L-1}$`
    bonne="3"
    expl=`Chaque mole de $\ce{MgCl2}$ libère deux moles d'ions $\ce{Cl-}$.` >}}

---

{{< qcm-ciel
    q=`Dans quel solvant l'huile se dissout-elle <span class="nb">le mieux&nbsp;?</span>`
    a1=`l'eau`
    a2=`l'eau salée`
    a3=`l'eau très chaude`
    a4=`le cyclohexane`
    bonne="4"
    expl=`L'huile et le cyclohexane sont tous deux apolaires, ou presque.` >}}

---

{{< qcm-ciel
    q=`Pour extraire une espèce dissoute dans l'eau, l'éthanol ne convient pas, <span class="nb">car il est…</span>`
    a1=`miscible avec l'eau`
    a2=`moins dense que l'eau`
    a3=`inflammable`
    a4=`trop volatil`
    bonne="1"
    expl=`Il n'y aurait qu'une seule phase, donc rien à séparer.` >}}

---

{{< qcm-ciel
    q=`Eau ($d = 1{,}00$) et cyclohexane ($d = 0{,}78$) dans une ampoule à décanter. Que recueille-t-on <span class="nb">en premier&nbsp;?</span>`
    a1=`l'eau`
    a2=`le cyclohexane`
    a3=`les deux mélangés`
    a4=`cela dépend du volume`
    bonne="1"
    expl=`Le liquide le plus dense est en bas, près du robinet.` >}}

---

{{< qcm-ciel
    q=`Dans une micelle, au cœur de l'eau, les queues des ions carboxylate sont…`
    a1=`à l'extérieur`
    a2=`à l'intérieur`
    a3=`absentes`
    a4=`alternées avec les têtes`
    bonne="2"
    expl=`Lipophiles et hydrophobes, elles se mettent à l'abri de l'eau.` >}}

{{%/section%}}

---

<i data-part="bilan" hidden></i>

<a class="bouton" href="https://coursphychi.github.io/1spe/cohesion/">Retour au site</a>
