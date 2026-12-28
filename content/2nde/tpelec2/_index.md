+++
title = "Courbe d'étalonnage d'une thermistance"
outputs = ["Reveal"]
deck_css = "css/elec.css"
[reveal_hugo]
theme = "black"
width = 1120
height = 700
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Traceur de l'activité elecact2.pdf : tableau de mesures et graphique, mis à jour à chaque saisie
  Style : static/css/elec.css (bloc « Traceur ») · Script : static/js/elec/traceur.js (data-v="etalonnage")
-->

<i data-part="resistance" hidden></i>

<h3 class="tr-titre">Courbe d'étalonnage d'une thermistance</h3>

<div class="sw" data-w="traceur" data-v="etalonnage"></div>

{{< elec-scripts "traceur" >}}
