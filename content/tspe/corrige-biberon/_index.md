+++
title = "Corrigé — Contrôle de la qualité d'un biberon"
outputs = ["Reveal"]
son_css = "css/corrige.css"
[reveal_hugo]
theme = "black"
custom_css = "css/noir-moderne.css"
highlight_theme = "atom-one-dark-reasonable"
+++

<!--
  Corrigé animé du DS « Contrôle de la qualité d'un biberon » (TSPÉ).
  Style   : static/css/noir-moderne.css + static/css/corrige.css
  Script  : static/js/corrige.js (compteur de barème, chargé dans la 1re slide)
  Barème  : badges <span class="pts" data-pts="…"> ; total 14 points.
  Généré par gen_biberon.py (graphiques redessinés à partir des figures du sujet).
-->

{{< slide class="cg-sans-hud" >}}
<div class="cg-surtitre">Terminale spécialité · DS · corrigé animé</div>
<h2>Contrôle de la qualité<br>d'un biberon</h2>
<div class="cg">
<div class="cg-parties">
<div class="cg-partie" style="--c:#00A2FF"><b>A</b>Dosage spectrophotométrique des ions nitrate</div>
<div class="cg-partie" style="--c:#FEAE00"><b>B</b><br>Titrage indirect des ions nitrate</div>
<div class="cg-partie" style="--c:#61D836"><b>C</b><br>Contrôle de la fraîcheur du lait</div>
</div>
</div>
<script src="/js/corrige.js" defer></script>

---

{{% section %}}

<h2>Partie A</h2>
<div class="cg">
<p class="cg-sous">Dosage spectrophotométrique des ions nitrate</p>
<p class="cg-rappel">Avec l'acide 2,4-phénoldisulfonique,<br>l'eau étudiée prend une teinte <span style="color:#FFE14D">jaune</span>.<br>Absorbance mesurée pour l'échantillon : $A = 0{,}48$.</p>
</div>

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 1</span><span class="cg-bareme">1 pt</span></div>
<p class="cg-enonce pas-question">Indiquer la longueur d'onde la plus adaptée pour réaliser ce dosage. Justifier.</p>
<div class="cg-cols g40">
<svg class="cg-svg" viewBox="-175 -160 350 325" style="width:100%;max-width:330px"><path d="M-0.9 -122.0A122 122 0 0 1 7.2 -121.8L4.2 -69.9A70 70 0 0 0 -0.5 -70.0Z" fill="hsl(0,88%,56%)"/><path d="M5.5 -121.9A122 122 0 0 1 13.6 -121.2L7.8 -69.6A70 70 0 0 0 3.2 -69.9Z" fill="hsl(3,88%,56%)"/><path d="M11.9 -121.4A122 122 0 0 1 19.9 -120.4L11.4 -69.1A70 70 0 0 0 6.8 -69.7Z" fill="hsl(6,88%,56%)"/><path d="M18.2 -120.6A122 122 0 0 1 26.2 -119.2L15.0 -68.4A70 70 0 0 0 10.5 -69.2Z" fill="hsl(9,88%,56%)"/><path d="M24.5 -119.5A122 122 0 0 1 32.4 -117.6L18.6 -67.5A70 70 0 0 0 14.1 -68.6Z" fill="hsl(12,88%,56%)"/><path d="M30.8 -118.1A122 122 0 0 1 38.5 -115.8L22.1 -66.4A70 70 0 0 0 17.6 -67.7Z" fill="hsl(15,88%,56%)"/><path d="M36.9 -116.3A122 122 0 0 1 44.5 -113.6L25.5 -65.2A70 70 0 0 0 21.2 -66.7Z" fill="hsl(18,88%,56%)"/><path d="M42.9 -114.2A122 122 0 0 1 50.4 -111.1L28.9 -63.7A70 70 0 0 0 24.6 -65.5Z" fill="hsl(21,88%,56%)"/><path d="M48.8 -111.8A122 122 0 0 1 56.1 -108.3L32.2 -62.1A70 70 0 0 0 28.0 -64.1Z" fill="hsl(24,88%,56%)"/><path d="M54.6 -109.1A122 122 0 0 1 61.7 -105.2L35.4 -60.4A70 70 0 0 0 31.3 -62.6Z" fill="hsl(27,88%,56%)"/><path d="M60.3 -106.1A122 122 0 0 1 67.2 -101.9L38.5 -58.4A70 70 0 0 0 34.6 -60.9Z" fill="hsl(30,88%,56%)"/><path d="M65.7 -102.8A122 122 0 0 1 72.4 -98.2L41.5 -56.3A70 70 0 0 0 37.7 -59.0Z" fill="hsl(33,88%,56%)"/><path d="M71.0 -99.2A122 122 0 0 1 77.4 -94.3L44.4 -54.1A70 70 0 0 0 40.7 -56.9Z" fill="hsl(36,88%,56%)"/><path d="M76.1 -95.3A122 122 0 0 1 82.3 -90.1L47.2 -51.7A70 70 0 0 0 43.7 -54.7Z" fill="hsl(39,88%,56%)"/><path d="M81.0 -91.2A122 122 0 0 1 86.9 -85.7L49.8 -49.2A70 70 0 0 0 46.5 -52.3Z" fill="hsl(42,88%,56%)"/><path d="M85.7 -86.9A122 122 0 0 1 91.2 -81.0L52.3 -46.5A70 70 0 0 0 49.2 -49.8Z" fill="hsl(45,88%,56%)"/><path d="M90.1 -82.3A122 122 0 0 1 95.3 -76.1L54.7 -43.7A70 70 0 0 0 51.7 -47.2Z" fill="hsl(48,88%,56%)"/><path d="M94.3 -77.4A122 122 0 0 1 99.2 -71.0L56.9 -40.7A70 70 0 0 0 54.1 -44.4Z" fill="hsl(51,88%,56%)"/><path d="M98.2 -72.4A122 122 0 0 1 102.8 -65.7L59.0 -37.7A70 70 0 0 0 56.3 -41.5Z" fill="hsl(54,88%,56%)"/><path d="M101.9 -67.2A122 122 0 0 1 106.1 -60.3L60.9 -34.6A70 70 0 0 0 58.4 -38.5Z" fill="hsl(57,88%,56%)"/><path d="M105.2 -61.7A122 122 0 0 1 109.1 -54.6L62.6 -31.3A70 70 0 0 0 60.4 -35.4Z" fill="hsl(60,88%,56%)"/><path d="M108.3 -56.1A122 122 0 0 1 111.8 -48.8L64.1 -28.0A70 70 0 0 0 62.1 -32.2Z" fill="hsl(63,88%,56%)"/><path d="M111.1 -50.4A122 122 0 0 1 114.2 -42.9L65.5 -24.6A70 70 0 0 0 63.7 -28.9Z" fill="hsl(66,88%,56%)"/><path d="M113.6 -44.5A122 122 0 0 1 116.3 -36.9L66.7 -21.2A70 70 0 0 0 65.2 -25.5Z" fill="hsl(69,88%,56%)"/><path d="M115.8 -38.5A122 122 0 0 1 118.1 -30.8L67.7 -17.6A70 70 0 0 0 66.4 -22.1Z" fill="hsl(72,88%,56%)"/><path d="M117.6 -32.4A122 122 0 0 1 119.5 -24.5L68.6 -14.1A70 70 0 0 0 67.5 -18.6Z" fill="hsl(75,88%,56%)"/><path d="M119.2 -26.2A122 122 0 0 1 120.6 -18.2L69.2 -10.5A70 70 0 0 0 68.4 -15.0Z" fill="hsl(78,88%,56%)"/><path d="M120.4 -19.9A122 122 0 0 1 121.4 -11.9L69.7 -6.8A70 70 0 0 0 69.1 -11.4Z" fill="hsl(81,88%,56%)"/><path d="M121.2 -13.6A122 122 0 0 1 121.9 -5.5L69.9 -3.2A70 70 0 0 0 69.6 -7.8Z" fill="hsl(84,88%,56%)"/><path d="M121.8 -7.2A122 122 0 0 1 122.0 0.9L70.0 0.5A70 70 0 0 0 69.9 -4.2Z" fill="hsl(87,88%,56%)"/><path d="M122.0 -0.9A122 122 0 0 1 121.8 7.2L69.9 4.2A70 70 0 0 0 70.0 -0.5Z" fill="hsl(90,88%,56%)"/><path d="M121.9 5.5A122 122 0 0 1 121.2 13.6L69.6 7.8A70 70 0 0 0 69.9 3.2Z" fill="hsl(93,88%,56%)"/><path d="M121.4 11.9A122 122 0 0 1 120.4 19.9L69.1 11.4A70 70 0 0 0 69.7 6.8Z" fill="hsl(96,88%,56%)"/><path d="M120.6 18.2A122 122 0 0 1 119.2 26.2L68.4 15.0A70 70 0 0 0 69.2 10.5Z" fill="hsl(99,88%,56%)"/><path d="M119.5 24.5A122 122 0 0 1 117.6 32.4L67.5 18.6A70 70 0 0 0 68.6 14.1Z" fill="hsl(102,88%,56%)"/><path d="M118.1 30.8A122 122 0 0 1 115.8 38.5L66.4 22.1A70 70 0 0 0 67.7 17.6Z" fill="hsl(105,88%,56%)"/><path d="M116.3 36.9A122 122 0 0 1 113.6 44.5L65.2 25.5A70 70 0 0 0 66.7 21.2Z" fill="hsl(108,88%,56%)"/><path d="M114.2 42.9A122 122 0 0 1 111.1 50.4L63.7 28.9A70 70 0 0 0 65.5 24.6Z" fill="hsl(111,88%,56%)"/><path d="M111.8 48.8A122 122 0 0 1 108.3 56.1L62.1 32.2A70 70 0 0 0 64.1 28.0Z" fill="hsl(114,88%,56%)"/><path d="M109.1 54.6A122 122 0 0 1 105.2 61.7L60.4 35.4A70 70 0 0 0 62.6 31.3Z" fill="hsl(117,88%,56%)"/><path d="M106.1 60.3A122 122 0 0 1 101.9 67.2L58.4 38.5A70 70 0 0 0 60.9 34.6Z" fill="hsl(120,88%,56%)"/><path d="M102.8 65.7A122 122 0 0 1 98.2 72.4L56.3 41.5A70 70 0 0 0 59.0 37.7Z" fill="hsl(123,88%,56%)"/><path d="M99.2 71.0A122 122 0 0 1 94.3 77.4L54.1 44.4A70 70 0 0 0 56.9 40.7Z" fill="hsl(126,88%,56%)"/><path d="M95.3 76.1A122 122 0 0 1 90.1 82.3L51.7 47.2A70 70 0 0 0 54.7 43.7Z" fill="hsl(129,88%,56%)"/><path d="M91.2 81.0A122 122 0 0 1 85.7 86.9L49.2 49.8A70 70 0 0 0 52.3 46.5Z" fill="hsl(132,88%,56%)"/><path d="M86.9 85.7A122 122 0 0 1 81.0 91.2L46.5 52.3A70 70 0 0 0 49.8 49.2Z" fill="hsl(135,88%,56%)"/><path d="M82.3 90.1A122 122 0 0 1 76.1 95.3L43.7 54.7A70 70 0 0 0 47.2 51.7Z" fill="hsl(138,88%,56%)"/><path d="M77.4 94.3A122 122 0 0 1 71.0 99.2L40.7 56.9A70 70 0 0 0 44.4 54.1Z" fill="hsl(141,88%,56%)"/><path d="M72.4 98.2A122 122 0 0 1 65.7 102.8L37.7 59.0A70 70 0 0 0 41.5 56.3Z" fill="hsl(144,88%,56%)"/><path d="M67.2 101.9A122 122 0 0 1 60.3 106.1L34.6 60.9A70 70 0 0 0 38.5 58.4Z" fill="hsl(147,88%,56%)"/><path d="M61.7 105.2A122 122 0 0 1 54.6 109.1L31.3 62.6A70 70 0 0 0 35.4 60.4Z" fill="hsl(150,88%,56%)"/><path d="M56.1 108.3A122 122 0 0 1 48.8 111.8L28.0 64.1A70 70 0 0 0 32.2 62.1Z" fill="hsl(153,88%,56%)"/><path d="M50.4 111.1A122 122 0 0 1 42.9 114.2L24.6 65.5A70 70 0 0 0 28.9 63.7Z" fill="hsl(156,88%,56%)"/><path d="M44.5 113.6A122 122 0 0 1 36.9 116.3L21.2 66.7A70 70 0 0 0 25.5 65.2Z" fill="hsl(159,88%,56%)"/><path d="M38.5 115.8A122 122 0 0 1 30.8 118.1L17.6 67.7A70 70 0 0 0 22.1 66.4Z" fill="hsl(162,88%,56%)"/><path d="M32.4 117.6A122 122 0 0 1 24.5 119.5L14.1 68.6A70 70 0 0 0 18.6 67.5Z" fill="hsl(165,88%,56%)"/><path d="M26.2 119.2A122 122 0 0 1 18.2 120.6L10.5 69.2A70 70 0 0 0 15.0 68.4Z" fill="hsl(168,88%,56%)"/><path d="M19.9 120.4A122 122 0 0 1 11.9 121.4L6.8 69.7A70 70 0 0 0 11.4 69.1Z" fill="hsl(171,88%,56%)"/><path d="M13.6 121.2A122 122 0 0 1 5.5 121.9L3.2 69.9A70 70 0 0 0 7.8 69.6Z" fill="hsl(174,88%,56%)"/><path d="M7.2 121.8A122 122 0 0 1 -0.9 122.0L-0.5 70.0A70 70 0 0 0 4.2 69.9Z" fill="hsl(177,88%,56%)"/><path d="M0.9 122.0A122 122 0 0 1 -7.2 121.8L-4.2 69.9A70 70 0 0 0 0.5 70.0Z" fill="hsl(180,88%,56%)"/><path d="M-5.5 121.9A122 122 0 0 1 -13.6 121.2L-7.8 69.6A70 70 0 0 0 -3.2 69.9Z" fill="hsl(183,88%,56%)"/><path d="M-11.9 121.4A122 122 0 0 1 -19.9 120.4L-11.4 69.1A70 70 0 0 0 -6.8 69.7Z" fill="hsl(186,88%,56%)"/><path d="M-18.2 120.6A122 122 0 0 1 -26.2 119.2L-15.0 68.4A70 70 0 0 0 -10.5 69.2Z" fill="hsl(189,88%,56%)"/><path d="M-24.5 119.5A122 122 0 0 1 -32.4 117.6L-18.6 67.5A70 70 0 0 0 -14.1 68.6Z" fill="hsl(192,88%,56%)"/><path d="M-30.8 118.1A122 122 0 0 1 -38.5 115.8L-22.1 66.4A70 70 0 0 0 -17.6 67.7Z" fill="hsl(195,88%,56%)"/><path d="M-36.9 116.3A122 122 0 0 1 -44.5 113.6L-25.5 65.2A70 70 0 0 0 -21.2 66.7Z" fill="hsl(198,88%,56%)"/><path d="M-42.9 114.2A122 122 0 0 1 -50.4 111.1L-28.9 63.7A70 70 0 0 0 -24.6 65.5Z" fill="hsl(201,88%,56%)"/><path d="M-48.8 111.8A122 122 0 0 1 -56.1 108.3L-32.2 62.1A70 70 0 0 0 -28.0 64.1Z" fill="hsl(204,88%,56%)"/><path d="M-54.6 109.1A122 122 0 0 1 -61.7 105.2L-35.4 60.4A70 70 0 0 0 -31.3 62.6Z" fill="hsl(207,88%,56%)"/><path d="M-60.3 106.1A122 122 0 0 1 -67.2 101.9L-38.5 58.4A70 70 0 0 0 -34.6 60.9Z" fill="hsl(210,88%,56%)"/><path d="M-65.7 102.8A122 122 0 0 1 -72.4 98.2L-41.5 56.3A70 70 0 0 0 -37.7 59.0Z" fill="hsl(213,88%,56%)"/><path d="M-71.0 99.2A122 122 0 0 1 -77.4 94.3L-44.4 54.1A70 70 0 0 0 -40.7 56.9Z" fill="hsl(216,88%,56%)"/><path d="M-76.1 95.3A122 122 0 0 1 -82.3 90.1L-47.2 51.7A70 70 0 0 0 -43.7 54.7Z" fill="hsl(219,88%,56%)"/><path d="M-81.0 91.2A122 122 0 0 1 -86.9 85.7L-49.8 49.2A70 70 0 0 0 -46.5 52.3Z" fill="hsl(222,88%,56%)"/><path d="M-85.7 86.9A122 122 0 0 1 -91.2 81.0L-52.3 46.5A70 70 0 0 0 -49.2 49.8Z" fill="hsl(225,88%,56%)"/><path d="M-90.1 82.3A122 122 0 0 1 -95.3 76.1L-54.7 43.7A70 70 0 0 0 -51.7 47.2Z" fill="hsl(228,88%,56%)"/><path d="M-94.3 77.4A122 122 0 0 1 -99.2 71.0L-56.9 40.7A70 70 0 0 0 -54.1 44.4Z" fill="hsl(231,88%,56%)"/><path d="M-98.2 72.4A122 122 0 0 1 -102.8 65.7L-59.0 37.7A70 70 0 0 0 -56.3 41.5Z" fill="hsl(234,88%,56%)"/><path d="M-101.9 67.2A122 122 0 0 1 -106.1 60.3L-60.9 34.6A70 70 0 0 0 -58.4 38.5Z" fill="hsl(237,88%,56%)"/><path d="M-105.2 61.7A122 122 0 0 1 -109.1 54.6L-62.6 31.3A70 70 0 0 0 -60.4 35.4Z" fill="hsl(240,88%,56%)"/><path d="M-108.3 56.1A122 122 0 0 1 -111.8 48.8L-64.1 28.0A70 70 0 0 0 -62.1 32.2Z" fill="hsl(243,88%,56%)"/><path d="M-111.1 50.4A122 122 0 0 1 -114.2 42.9L-65.5 24.6A70 70 0 0 0 -63.7 28.9Z" fill="hsl(246,88%,56%)"/><path d="M-113.6 44.5A122 122 0 0 1 -116.3 36.9L-66.7 21.2A70 70 0 0 0 -65.2 25.5Z" fill="hsl(249,88%,56%)"/><path d="M-115.8 38.5A122 122 0 0 1 -118.1 30.8L-67.7 17.6A70 70 0 0 0 -66.4 22.1Z" fill="hsl(252,88%,56%)"/><path d="M-117.6 32.4A122 122 0 0 1 -119.5 24.5L-68.6 14.1A70 70 0 0 0 -67.5 18.6Z" fill="hsl(255,88%,56%)"/><path d="M-119.2 26.2A122 122 0 0 1 -120.6 18.2L-69.2 10.5A70 70 0 0 0 -68.4 15.0Z" fill="hsl(258,88%,56%)"/><path d="M-120.4 19.9A122 122 0 0 1 -121.4 11.9L-69.7 6.8A70 70 0 0 0 -69.1 11.4Z" fill="hsl(261,88%,56%)"/><path d="M-121.2 13.6A122 122 0 0 1 -121.9 5.5L-69.9 3.2A70 70 0 0 0 -69.6 7.8Z" fill="hsl(264,88%,56%)"/><path d="M-121.8 7.2A122 122 0 0 1 -122.0 -0.9L-70.0 -0.5A70 70 0 0 0 -69.9 4.2Z" fill="hsl(267,88%,56%)"/><path d="M-122.0 0.9A122 122 0 0 1 -121.8 -7.2L-69.9 -4.2A70 70 0 0 0 -70.0 0.5Z" fill="hsl(270,88%,56%)"/><path d="M-121.9 -5.5A122 122 0 0 1 -121.2 -13.6L-69.6 -7.8A70 70 0 0 0 -69.9 -3.2Z" fill="hsl(273,88%,56%)"/><path d="M-121.4 -11.9A122 122 0 0 1 -120.4 -19.9L-69.1 -11.4A70 70 0 0 0 -69.7 -6.8Z" fill="hsl(276,88%,56%)"/><path d="M-120.6 -18.2A122 122 0 0 1 -119.2 -26.2L-68.4 -15.0A70 70 0 0 0 -69.2 -10.5Z" fill="hsl(279,88%,56%)"/><path d="M-119.5 -24.5A122 122 0 0 1 -117.6 -32.4L-67.5 -18.6A70 70 0 0 0 -68.6 -14.1Z" fill="hsl(282,88%,56%)"/><path d="M-118.1 -30.8A122 122 0 0 1 -115.8 -38.5L-66.4 -22.1A70 70 0 0 0 -67.7 -17.6Z" fill="hsl(285,88%,56%)"/><path d="M-116.3 -36.9A122 122 0 0 1 -113.6 -44.5L-65.2 -25.5A70 70 0 0 0 -66.7 -21.2Z" fill="hsl(288,88%,56%)"/><path d="M-114.2 -42.9A122 122 0 0 1 -111.1 -50.4L-63.7 -28.9A70 70 0 0 0 -65.5 -24.6Z" fill="hsl(291,88%,56%)"/><path d="M-111.8 -48.8A122 122 0 0 1 -108.3 -56.1L-62.1 -32.2A70 70 0 0 0 -64.1 -28.0Z" fill="hsl(294,88%,56%)"/><path d="M-109.1 -54.6A122 122 0 0 1 -105.2 -61.7L-60.4 -35.4A70 70 0 0 0 -62.6 -31.3Z" fill="hsl(297,88%,56%)"/><path d="M-106.1 -60.3A122 122 0 0 1 -101.9 -67.2L-58.4 -38.5A70 70 0 0 0 -60.9 -34.6Z" fill="hsl(300,88%,56%)"/><path d="M-102.8 -65.7A122 122 0 0 1 -98.2 -72.4L-56.3 -41.5A70 70 0 0 0 -59.0 -37.7Z" fill="hsl(303,88%,56%)"/><path d="M-99.2 -71.0A122 122 0 0 1 -94.3 -77.4L-54.1 -44.4A70 70 0 0 0 -56.9 -40.7Z" fill="hsl(306,88%,56%)"/><path d="M-95.3 -76.1A122 122 0 0 1 -90.1 -82.3L-51.7 -47.2A70 70 0 0 0 -54.7 -43.7Z" fill="hsl(309,88%,56%)"/><path d="M-91.2 -81.0A122 122 0 0 1 -85.7 -86.9L-49.2 -49.8A70 70 0 0 0 -52.3 -46.5Z" fill="hsl(312,88%,56%)"/><path d="M-86.9 -85.7A122 122 0 0 1 -81.0 -91.2L-46.5 -52.3A70 70 0 0 0 -49.8 -49.2Z" fill="hsl(315,88%,56%)"/><path d="M-82.3 -90.1A122 122 0 0 1 -76.1 -95.3L-43.7 -54.7A70 70 0 0 0 -47.2 -51.7Z" fill="hsl(318,88%,56%)"/><path d="M-77.4 -94.3A122 122 0 0 1 -71.0 -99.2L-40.7 -56.9A70 70 0 0 0 -44.4 -54.1Z" fill="hsl(321,88%,56%)"/><path d="M-72.4 -98.2A122 122 0 0 1 -65.7 -102.8L-37.7 -59.0A70 70 0 0 0 -41.5 -56.3Z" fill="hsl(324,88%,56%)"/><path d="M-67.2 -101.9A122 122 0 0 1 -60.3 -106.1L-34.6 -60.9A70 70 0 0 0 -38.5 -58.4Z" fill="hsl(327,88%,56%)"/><path d="M-61.7 -105.2A122 122 0 0 1 -54.6 -109.1L-31.3 -62.6A70 70 0 0 0 -35.4 -60.4Z" fill="hsl(330,88%,56%)"/><path d="M-56.1 -108.3A122 122 0 0 1 -48.8 -111.8L-28.0 -64.1A70 70 0 0 0 -32.2 -62.1Z" fill="hsl(333,88%,56%)"/><path d="M-50.4 -111.1A122 122 0 0 1 -42.9 -114.2L-24.6 -65.5A70 70 0 0 0 -28.9 -63.7Z" fill="hsl(336,88%,56%)"/><path d="M-44.5 -113.6A122 122 0 0 1 -36.9 -116.3L-21.2 -66.7A70 70 0 0 0 -25.5 -65.2Z" fill="hsl(339,88%,56%)"/><path d="M-38.5 -115.8A122 122 0 0 1 -30.8 -118.1L-17.6 -67.7A70 70 0 0 0 -22.1 -66.4Z" fill="hsl(342,88%,56%)"/><path d="M-32.4 -117.6A122 122 0 0 1 -24.5 -119.5L-14.1 -68.6A70 70 0 0 0 -18.6 -67.5Z" fill="hsl(345,88%,56%)"/><path d="M-26.2 -119.2A122 122 0 0 1 -18.2 -120.6L-10.5 -69.2A70 70 0 0 0 -15.0 -68.4Z" fill="hsl(348,88%,56%)"/><path d="M-19.9 -120.4A122 122 0 0 1 -11.9 -121.4L-6.8 -69.7A70 70 0 0 0 -11.4 -69.1Z" fill="hsl(351,88%,56%)"/><path d="M-13.6 -121.2A122 122 0 0 1 -5.5 -121.9L-3.2 -69.9A70 70 0 0 0 -7.8 -69.6Z" fill="hsl(354,88%,56%)"/><path d="M-7.2 -121.8A122 122 0 0 1 0.9 -122.0L0.5 -70.0A70 70 0 0 0 -4.2 -69.9Z" fill="hsl(357,88%,56%)"/><circle class="cg-pop fragment" data-fragment-index="2" cx="83.1" cy="-48.0" r="17" fill="none" stroke="#fff" stroke-width="2"/><text class="fragment" data-fragment-index="2" x="126.4" y="-73.0" text-anchor="start">jaune</text><path class="cg-trace fragment" data-fragment-index="3" pathLength="1" d="M65.8 -38.0L-65.8 38.0" stroke="#fff" stroke-width="1.6" fill="none"/><path class="fragment" data-fragment-index="3" style="transition-delay:1s" d="M-58.6 28.4L-65.8 38.0L-53.9 36.5" stroke="#fff" stroke-width="1.6" fill="none"/><circle class="cg-pop fragment" data-fragment-index="3" style="transition-delay:1s" cx="-83.1" cy="48.0" r="17" fill="none" stroke="#fff" stroke-width="2"/><text class="fragment" data-fragment-index="3" style="transition-delay:1s" x="-126.4" y="73.0" text-anchor="end">bleu</text><text class="petit" x="0" y="152" text-anchor="middle">couleurs complémentaires : diamétralement opposées</text></svg>
<div>
<div class="cg-step fragment fade-up" data-fragment-index="1"><span class="cg-txt">On règle le spectrophotomètre sur une longueur d'onde <span class="imp">absorbée</span> par la solution.</span></div>
<div class="cg-step fragment fade-up" data-fragment-index="2"><span class="cg-txt">La solution est <span style="color:#FFE14D">jaune</span>.</span></div>
<div class="cg-step fragment fade-up" data-fragment-index="3"><span class="cg-txt">Une solution colorée absorbe sa <span class="imp">couleur complémentaire</span> : ici le <span style="color:#6f9bff">bleu</span>,<br> entre 424 et 491 nm.</span></div>
</div>
</div>
<div class="cg-spectre fragment fade-up" data-fragment-index="4">
<div class="cg-spectre-barre"></div>
<span class="borne" style="left:0%">400 nm</span><span class="borne" style="left:100%">800 nm</span>
<div class="cg-bande fragment" data-fragment-index="4" style="left:6%;width:16.75%"><span>absorbé : 424 – 491 nm</span></div>
<div class="cg-tick choisi fragment" data-fragment-index="5" style="left:10%"><i></i>440</div>
<div class="cg-tick fragment" data-fragment-index="5" style="left:27.5%"><i></i>510</div>
<div class="cg-tick fragment" data-fragment-index="5" style="left:45%"><i></i>580</div>
<div class="cg-tick fragment" data-fragment-index="5" style="left:60%"><i></i>640</div>
<div class="cg-curseur fragment custom" data-fragment-index="6"></div>
</div>
<div class="cg-step fragment fade-up centre" data-fragment-index="6"><span class="cg-txt">Parmi les réglages possibles, seul <span class="cg-res">$\lambda = \pu{440 nm}$</span> est dans le bleu.</span><span class="pts" data-pts="1">+1 pt</span></div>
</div>

{{% note %}}
- Fragments : 1 objectif, 2 couleur de la solution, 3 couleur complémentaire (flèche sur le cercle), 4 bande absorbée sur le spectre, 5 réglages disponibles, 6 curseur sur 440 nm.
- Erreur fréquente : choisir la longueur d'onde de la couleur perçue (jaune, 580 nm), où la solution absorbe très peu.
{{% /note %}}

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 2</span><span class="cg-bareme">1 pt</span></div>
<p class="cg-enonce pas-question">Utiliser la figure 1 pour déterminer la concentration en masse<br> en ions nitrate $t_1$ de l'eau analysée.</p>
<svg class="cg-svg" viewBox="0 0 900 400" style="width:96%"><line class="grille-maj" x1="78.0" y1="350" x2="78.0" y2="22"/><line class="grille" x1="104.4" y1="350" x2="104.4" y2="22"/><line class="grille" x1="130.8" y1="350" x2="130.8" y2="22"/><line class="grille" x1="157.2" y1="350" x2="157.2" y2="22"/><line class="grille" x1="183.6" y1="350" x2="183.6" y2="22"/><line class="grille-maj" x1="210.0" y1="350" x2="210.0" y2="22"/><line class="grille" x1="236.4" y1="350" x2="236.4" y2="22"/><line class="grille" x1="262.8" y1="350" x2="262.8" y2="22"/><line class="grille" x1="289.2" y1="350" x2="289.2" y2="22"/><line class="grille" x1="315.6" y1="350" x2="315.6" y2="22"/><line class="grille-maj" x1="342.0" y1="350" x2="342.0" y2="22"/><line class="grille" x1="368.4" y1="350" x2="368.4" y2="22"/><line class="grille" x1="394.8" y1="350" x2="394.8" y2="22"/><line class="grille" x1="421.2" y1="350" x2="421.2" y2="22"/><line class="grille" x1="447.6" y1="350" x2="447.6" y2="22"/><line class="grille-maj" x1="474.0" y1="350" x2="474.0" y2="22"/><line class="grille" x1="500.4" y1="350" x2="500.4" y2="22"/><line class="grille" x1="526.8" y1="350" x2="526.8" y2="22"/><line class="grille" x1="553.2" y1="350" x2="553.2" y2="22"/><line class="grille" x1="579.6" y1="350" x2="579.6" y2="22"/><line class="grille-maj" x1="606.0" y1="350" x2="606.0" y2="22"/><line class="grille" x1="632.4" y1="350" x2="632.4" y2="22"/><line class="grille" x1="658.8" y1="350" x2="658.8" y2="22"/><line class="grille" x1="685.2" y1="350" x2="685.2" y2="22"/><line class="grille" x1="711.6" y1="350" x2="711.6" y2="22"/><line class="grille-maj" x1="738.0" y1="350" x2="738.0" y2="22"/><line class="grille" x1="764.4" y1="350" x2="764.4" y2="22"/><line class="grille" x1="790.8" y1="350" x2="790.8" y2="22"/><line class="grille" x1="817.2" y1="350" x2="817.2" y2="22"/><line class="grille" x1="843.6" y1="350" x2="843.6" y2="22"/><line class="grille-maj" x1="870.0" y1="350" x2="870.0" y2="22"/><line class="grille-maj" x1="78" y1="350.0" x2="870" y2="350.0"/><line class="grille" x1="78" y1="342.7" x2="870" y2="342.7"/><line class="grille" x1="78" y1="335.4" x2="870" y2="335.4"/><line class="grille" x1="78" y1="328.1" x2="870" y2="328.1"/><line class="grille" x1="78" y1="320.8" x2="870" y2="320.8"/><line class="grille-maj" x1="78" y1="313.6" x2="870" y2="313.6"/><line class="grille" x1="78" y1="306.3" x2="870" y2="306.3"/><line class="grille" x1="78" y1="299.0" x2="870" y2="299.0"/><line class="grille" x1="78" y1="291.7" x2="870" y2="291.7"/><line class="grille" x1="78" y1="284.4" x2="870" y2="284.4"/><line class="grille-maj" x1="78" y1="277.1" x2="870" y2="277.1"/><line class="grille" x1="78" y1="269.8" x2="870" y2="269.8"/><line class="grille" x1="78" y1="262.5" x2="870" y2="262.5"/><line class="grille" x1="78" y1="255.2" x2="870" y2="255.2"/><line class="grille" x1="78" y1="248.0" x2="870" y2="248.0"/><line class="grille-maj" x1="78" y1="240.7" x2="870" y2="240.7"/><line class="grille" x1="78" y1="233.4" x2="870" y2="233.4"/><line class="grille" x1="78" y1="226.1" x2="870" y2="226.1"/><line class="grille" x1="78" y1="218.8" x2="870" y2="218.8"/><line class="grille" x1="78" y1="211.5" x2="870" y2="211.5"/><line class="grille-maj" x1="78" y1="204.2" x2="870" y2="204.2"/><line class="grille" x1="78" y1="196.9" x2="870" y2="196.9"/><line class="grille" x1="78" y1="189.6" x2="870" y2="189.6"/><line class="grille" x1="78" y1="182.4" x2="870" y2="182.4"/><line class="grille" x1="78" y1="175.1" x2="870" y2="175.1"/><line class="grille-maj" x1="78" y1="167.8" x2="870" y2="167.8"/><line class="grille" x1="78" y1="160.5" x2="870" y2="160.5"/><line class="grille" x1="78" y1="153.2" x2="870" y2="153.2"/><line class="grille" x1="78" y1="145.9" x2="870" y2="145.9"/><line class="grille" x1="78" y1="138.6" x2="870" y2="138.6"/><line class="grille-maj" x1="78" y1="131.3" x2="870" y2="131.3"/><line class="grille" x1="78" y1="124.0" x2="870" y2="124.0"/><line class="grille" x1="78" y1="116.8" x2="870" y2="116.8"/><line class="grille" x1="78" y1="109.5" x2="870" y2="109.5"/><line class="grille" x1="78" y1="102.2" x2="870" y2="102.2"/><line class="grille-maj" x1="78" y1="94.9" x2="870" y2="94.9"/><line class="grille" x1="78" y1="87.6" x2="870" y2="87.6"/><line class="grille" x1="78" y1="80.3" x2="870" y2="80.3"/><line class="grille" x1="78" y1="73.0" x2="870" y2="73.0"/><line class="grille" x1="78" y1="65.7" x2="870" y2="65.7"/><line class="grille-maj" x1="78" y1="58.4" x2="870" y2="58.4"/><line class="grille" x1="78" y1="51.2" x2="870" y2="51.2"/><line class="grille" x1="78" y1="43.9" x2="870" y2="43.9"/><line class="grille" x1="78" y1="36.6" x2="870" y2="36.6"/><line class="grille" x1="78" y1="29.3" x2="870" y2="29.3"/><line class="grille-maj" x1="78" y1="22.0" x2="870" y2="22.0"/><path class="axe" d="M78 14L78 350L878 350"/><text x="78.0" y="372" text-anchor="middle">0</text><text x="210.0" y="372" text-anchor="middle">0,02</text><text x="342.0" y="372" text-anchor="middle">0,04</text><text x="474.0" y="372" text-anchor="middle">0,06</text><text x="606.0" y="372" text-anchor="middle">0,08</text><text x="738.0" y="372" text-anchor="middle">0,10</text><text x="870.0" y="372" text-anchor="middle">0,12</text><text x="68" y="355.0" text-anchor="end">0</text><text x="68" y="318.6" text-anchor="end">0,2</text><text x="68" y="282.1" text-anchor="end">0,4</text><text x="68" y="245.7" text-anchor="end">0,6</text><text x="68" y="209.2" text-anchor="end">0,8</text><text x="68" y="172.8" text-anchor="end">1</text><text x="68" y="136.3" text-anchor="end">1,2</text><text x="68" y="99.9" text-anchor="end">1,4</text><text x="68" y="63.4" text-anchor="end">1,6</text><text x="68" y="27.0" text-anchor="end">1,8</text><text class="var" x="26" y="34">A</text><text x="866" y="398" text-anchor="end"><tspan font-style="italic">t</tspan><tspan baseline-shift="sub" font-size="11">NO₃⁻</tspan> (g·L⁻¹)</text><line class="tendance" x1="142.7" y1="325.5" x2="741.3" y2="62.6"/><circle class="mesure" cx="144.0" cy="322.7" r="5.5"/><text x="118.0" y="308.7">S<tspan baseline-shift="sub" font-size="11">1</tspan></text><circle class="mesure" cx="210.0" cy="295.3" r="5.5"/><text x="196.0" y="279.3">S<tspan baseline-shift="sub" font-size="11">2</tspan></text><circle class="mesure" cx="408.0" cy="211.5" r="5.5"/><text x="418.0" y="233.5">S<tspan baseline-shift="sub" font-size="11">3</tspan></text><circle class="mesure" cx="573.0" cy="149.6" r="5.5"/><text x="583.0" y="171.6">S<tspan baseline-shift="sub" font-size="11">4</tspan></text><circle class="mesure" cx="738.0" cy="58.4" r="5.5"/><text x="750.0" y="48.4">S<tspan baseline-shift="sub" font-size="11">5</tspan></text><path class="lecture cg-trace fragment" data-fragment-index="1" pathLength="1" d="M78.0 262.5L85.0 262.5M90.0 262.5L97.0 262.5M102.0 262.5L109.0 262.5M114.0 262.5L121.0 262.5M126.0 262.5L133.0 262.5M138.0 262.5L145.0 262.5M150.0 262.5L157.0 262.5M162.0 262.5L169.0 262.5M174.0 262.5L181.0 262.5M186.0 262.5L193.0 262.5M198.0 262.5L205.0 262.5M210.0 262.5L217.0 262.5M222.0 262.5L229.0 262.5M234.0 262.5L241.0 262.5M246.0 262.5L253.0 262.5M258.0 262.5L265.0 262.5M270.0 262.5L277.0 262.5M282.0 262.5L286.1 262.5"/><text class="ambre fragment" data-fragment-index="1" x="86" y="253.5">A = 0,48</text><circle class="point-ambre cg-pop fragment" data-fragment-index="2" cx="286.1" cy="262.5" r="6"/><path class="lecture cg-trace fragment" data-fragment-index="2" style="transition-delay:.35s" pathLength="1" d="M286.1 262.5L286.1 269.5M286.1 274.5L286.1 281.5M286.1 286.5L286.1 293.5M286.1 298.5L286.1 305.5M286.1 310.5L286.1 317.5M286.1 322.5L286.1 329.5M286.1 334.5L286.1 341.5M286.1 346.5L286.1 350.0"/><circle class="point-ambre cg-pop fragment" data-fragment-index="3" cx="286.1" cy="350" r="4.5"/><text class="ambre fragment" data-fragment-index="3" x="296.1" y="340"><tspan font-style="italic">t</tspan><tspan baseline-shift="sub" font-size="11">1</tspan> ≈ 0,032 g·L⁻¹</text></svg>
<div class="cg-step fragment fade-up centre" data-fragment-index="3"><span class="cg-txt">On reporte $A = 0{,}48$ sur la droite d'étalonnage, puis on lit l'abscisse :<br><span class="cg-res">$t_1 \approx \pu{0,032 g*L-1}$</span></span><span class="pts" data-pts="1">+1 pt</span>
</div>
</div>

{{% note %}}
- L'intersection tombe à 0.0315 g/L : accepter 0,031 à 0,032 g/L (lecture à une petite division près).
- Fragments : 1 report de A, 2 intersection et descente, 3 lecture et barème.
{{% /note %}}

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 3</span><span class="cg-bareme">1 pt</span></div>
<p class="cg-enonce pas-question">Écrire, en conservant un seul chiffre significatif pour l'incertitude-type, le résultat de la mesure de la concentration en masse en ions nitrate $t_1$.</p>
<div class="cg-step fragment fade-up" data-fragment-index="1"><span class="cg-txt">$u(t_1) = 15\,\% \times t_1 = 0{,}15 \times \pu{0,032 g*L-1} = \pu{4,8E-3 g*L-1}$</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<div class="cg-step fragment fade-up" data-fragment-index="2"><span class="cg-txt"><span class="gris">Un seul chiffre significatif :</span> $u(t_1) \approx \pu{0,5E-2 g*L-1}$</span></div>
<div class="cg-step fragment fade-up centre" data-fragment-index="3"><span class="cg-txt"><span class="cg-res">$t_1 = (3{,}2 \pm 0{,}5) \times 10^{-2}\ \mathrm{g \cdot L^{-1}}$</span></span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<div class="cg-intervalle fragment fade-up" data-fragment-index="4">
<div class="axe-h"></div>
<span class="grad" style="left:0.00%">2,5</span><span class="grad" style="left:33.33%">3,0</span><span class="grad" style="left:66.67%">3,5</span><span class="grad" style="left:100.00%">4,0</span>
<div class="plage fragment" data-fragment-index="4" style="left:13.33%;width:66.67%"></div>
<span class="valeur" style="left:46.67%"></span>
<span class="legende" style="left:46.67%">valeurs raisonnablement attribuables à $t_1$ (×10⁻² g·L⁻¹)</span>
</div>
<p class="cg-note fragment" data-fragment-index="4">La valeur s'arrête au même rang que le chiffre de l'incertitude-type.</p>
</div>

{{% note %}}
- Arrondi de l'incertitude-type : par excès ou au plus proche, les deux sont acceptés ici (4,8 → 5).
{{% /note %}}

{{% /section %}}

---

{{% section %}}

<h2>Partie B</h2>
<div class="cg">
<p class="cg-sous">Un titrage indirect des ions nitrate</p>
</div>

---

<div class="cg">
<p class="question" style="font-size:1.15em">Pourquoi ne pas titrer directement les ions nitrate ?</p>
<p class="fragment fade-up" data-fragment-index="1">La réaction support d'un titrage doit être :</p>
<div class="cg-parties" style="margin-top:.4em">
<div class="cg-partie fragment fade-up" data-fragment-index="1" style="--c:#61D836"><b>totale</b>pour que tout le réactif titré soit consommé</div>
<div class="cg-partie fragment fade-up" data-fragment-index="1" style="--c:#61D836"><b>unique</b>pour que la stœchiométrie soit connue</div>
<div class="cg-partie fragment fade-up" data-fragment-index="1" style="--c:#61D836"><b>rapide</b>pour repérer l'équivalence pendant l'ajout</div>
</div>
<p class="fragment fade-up" data-fragment-index="2">La réaction entre $\ce{NO3^-}$ et $\ce{Fe^2+}$ est <span style="color:#FF7A66">lente</span> : en versant goutte à goutte,<br>on ne pourrait pas repérer l'équivalence.</p>
<div class="cg-cle fragment fade-up" data-fragment-index="3" data-etiq="L'idée">On laisse les ions nitrate réagir <span class="ambre">complètement</span> avec un <span class="ambre">excès connu</span> d'ions $\ce{Fe^2+}$,<br>puis on titre l'excès par une réaction rapide : c'est un <span class="ambre">titrage indirect</span>.</div>
</div>

{{% note %}}
- On parle aussi de titrage « en retour ». Le principe est le même pour le dosage de la vitamine C par excès de diiode, par exemple.
{{% /note %}}

---

<div class="cg">
<p style="margin-bottom:.5em">Le bilan en quantités de matière <span class="gris">(proportions réelles)</span></p>
<div class="cg-cols etire" style="width:88%;margin-bottom:.6em">
<div class="cg-carte fragment fade-up" data-fragment-index="1"><span class="cg-etiq">Étape 1 · lente, totale</span>Les ions $\ce{NO3^-}$ consomment une partie des ions $\ce{Fe^2+}$ introduits.</div>
<div class="cg-carte fragment fade-up" data-fragment-index="2"><span class="cg-etiq">Étape 2 · titrage rapide</span>Les ions $\ce{Fe^2+}$ restants sont titrés par $\ce{Cr2O7^2-}$ suivi conductimétrique.</div>
</div>
<div class="cg-stock">
<div class="cg-stock-titre">$n(\ce{Fe^2+})_\text{totale} = \pu{4,0E-3 mol}$ <span class="gris">introduits</span></div>
<div class="etiq-haut fragment" data-fragment-index="1"><span class="fil" style="background:#ff8a73"></span>consommés par les ions nitrate : $3 \times n(\ce{NO3^-})$</div>
<div class="cg-stock-barre">
<div class="cg-seg no3 fragment custom" data-fragment-index="1" style="--w:10%"></div>
<div class="cg-seg exces fragment custom" data-fragment-index="2" style="--w:90%"></div>
</div>
<div class="etiq-bas fragment" data-fragment-index="2" style="--x:10%"><span class="fil" style="background:#2aa3f0"></span>$n(\ce{Fe^2+})_\text{excès}$ : déterminée par le titrage</div>
</div>
<div class="cg-cle fragment fade-up" data-fragment-index="3" data-etiq="Relation">$n(\ce{NO3^-}) = \dfrac{n(\ce{Fe^2+})_\text{totale} - n(\ce{Fe^2+})_\text{excès}}{3}$</div>
</div>

{{% note %}}
- Les longueurs sont à l'échelle : 0,4 mmol consommés pour 4,0 mmol introduits.
- Conséquence pour la question 8 : la quantité cherchée est une petite différence entre deux grandes quantités (voir la remarque en notes de la question 9).
{{% /note %}}

{{% /section %}}

---

{{% section %}}

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 4</span><span class="cg-bareme">1 pt</span></div>
<p class="cg-enonce pas-question">Identifier le réactif titré et le réactif titrant lors du titrage de l'étape 2.</p>
<div class="cg-cols g40 haut" style="margin-top:.5em;width:94%">
<svg class="cg-svg" viewBox="-60 0 360 335" style="width:100%">
<rect x="50" y="312" width="180" height="14" rx="4" fill="rgba(255,255,255,0.05)" stroke="#c4c9d0" stroke-width="1.1"/><circle cx="212" cy="319" r="3" fill="none" stroke="#c4c9d0" stroke-width="1"/>
<path d="M131 14 L131 146 L137 170 L137 186 L143 186 L143 170 L149 146 L149 14" class="trait"/>
<path class="trait" d="M131 24 L138 24 M131 34 L135 34 M131 44 L138 44 M131 54 L135 54 M131 64 L138 64 M131 74 L135 74 M131 84 L138 84 M131 94 L135 94 M131 104 L138 104 M131 114 L135 114 M131 124 L138 124 M131 134 L135 134"/>
<path class="trait" d="M124 157 L156 157"/><circle class="trait" cx="140" cy="157" r="3.5"/>
<g class="fragment" data-fragment-index="2"><path d="M132 44 L148 44 L148 146 L143 170 L137 170 L132 146 Z" fill="rgba(254,174,0,0.38)"/><path d="M132 44 L148 44" stroke="#FEAE00" stroke-width="1.4"/><circle cx="137" cy="62" r="2.8" fill="#FEAE00"/><circle cx="144" cy="78" r="2.8" fill="#FEAE00"/><circle cx="138" cy="96" r="2.8" fill="#FEAE00"/><circle cx="143" cy="112" r="2.8" fill="#FEAE00"/><circle cx="137" cy="128" r="2.8" fill="#FEAE00"/><circle cx="141" cy="143" r="2.8" fill="#FEAE00"/>
<path d="M129 92 L106 92" stroke="#FEAE00" stroke-width="1" stroke-dasharray="2 3"/><text class="ambre" x="102" y="88" text-anchor="end">ions Cr<tspan baseline-shift="sub" font-size="11">2</tspan>O<tspan baseline-shift="sub" font-size="11">7</tspan><tspan baseline-shift="super" font-size="11">2−</tspan></text><text class="petit" x="102" y="106" text-anchor="end">dans la burette</text><text class="ambre" x="102" y="124" text-anchor="end">titrant</text>
<path class="cg-pop fragment" data-fragment-index="2" style="transition-delay:.5s" d="M140 192 Q135 200 140 206 Q145 200 140 192 Z" fill="#FEAE00"/></g>
<path class="trait" d="M54 208 Q62 208 64 216 L64 298 Q64 306 72 306 L208 306 Q216 306 216 298 L216 216 Q218 208 226 208"/>
<rect x="128" y="298" width="24" height="5" rx="2.5" fill="#c4c9d0"/>
<path class="trait" d="M184 118 L184 290 L196 290 L196 118"/><path d="M186 262 L186 290 M194 262 L194 290" stroke="#c4c9d0" stroke-width="2"/><text class="petit" x="202" y="150">sonde de</text><text class="petit" x="202" y="165">conductimétrie</text>
<g class="fragment" data-fragment-index="1"><path d="M65 250 L215 250 L215 298 Q215 305 208 305 L72 305 Q65 305 65 298 Z" fill="rgba(86,193,255,0.22)"/><path d="M65 250 L215 250" stroke="#56C1FF" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="82" cy="268" r="3.2" fill="#56C1FF"/><circle cx="100" cy="286" r="3.2" fill="#56C1FF"/><circle cx="108" cy="262" r="3.2" fill="#56C1FF"/><circle cx="122" cy="282" r="3.2" fill="#56C1FF"/><circle cx="150" cy="270" r="3.2" fill="#56C1FF"/><circle cx="162" cy="288" r="3.2" fill="#56C1FF"/><circle cx="170" cy="262" r="3.2" fill="#56C1FF"/><circle cx="92" cy="298" r="3.2" fill="#56C1FF"/><circle cx="136" cy="262" r="3.2" fill="#56C1FF"/><circle cx="76" cy="284" r="3.2" fill="#56C1FF"/>
<path d="M66 262 L36 244" stroke="#56C1FF" stroke-width="1" stroke-dasharray="2 3"/><text class="bleu" x="32" y="240" text-anchor="end">ions Fe<tspan baseline-shift="super" font-size="11">2+</tspan></text><text class="petit" x="32" y="257" text-anchor="end">restés en excès</text><text class="bleu" x="32" y="274" text-anchor="end">titré</text></g>
</svg>
<div class="cg-pile">
<div class="cg-carte fragment fade-up" data-fragment-index="1"><span class="cg-etiq">Réactif titré</span>les ions $\ce{Fe^2+}$ restés en excès, dans le bécher<div class="bas"><span class="pts" data-pts="0.5">+0,5 pt</span></div></div>
<div class="cg-carte fragment fade-up" data-fragment-index="2"><span class="cg-etiq" style="color:var(--cg-ambre)">Réactif titrant</span>les ions dichromate $\ce{Cr2O7^2-}$, dans la burette, de concentration $C$ connue<div class="bas"><span class="pts" data-pts="0.5">+0,5 pt</span></div></div>
</div>
</div>
</div>

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 5</span><span class="cg-bareme">1,5 pt</span></div>
<p class="cg-enonce pas-question">À partir de l'exploitation de la figure 2, montrer que $n(\ce{Fe^2+})_\text{excès}$ vaut environ 3,6 mmol.</p>
<svg class="cg-svg" viewBox="0 0 900 400" style="width:96%"><line class="grille-maj" x1="78.0" y1="340" x2="78.0" y2="22"/><line class="grille" x1="109.7" y1="340" x2="109.7" y2="22"/><line class="grille" x1="141.4" y1="340" x2="141.4" y2="22"/><line class="grille" x1="173.0" y1="340" x2="173.0" y2="22"/><line class="grille" x1="204.7" y1="340" x2="204.7" y2="22"/><line class="grille-maj" x1="236.4" y1="340" x2="236.4" y2="22"/><line class="grille" x1="268.1" y1="340" x2="268.1" y2="22"/><line class="grille" x1="299.8" y1="340" x2="299.8" y2="22"/><line class="grille" x1="331.4" y1="340" x2="331.4" y2="22"/><line class="grille" x1="363.1" y1="340" x2="363.1" y2="22"/><line class="grille-maj" x1="394.8" y1="340" x2="394.8" y2="22"/><line class="grille" x1="426.5" y1="340" x2="426.5" y2="22"/><line class="grille" x1="458.2" y1="340" x2="458.2" y2="22"/><line class="grille" x1="489.8" y1="340" x2="489.8" y2="22"/><line class="grille" x1="521.5" y1="340" x2="521.5" y2="22"/><line class="grille-maj" x1="553.2" y1="340" x2="553.2" y2="22"/><line class="grille" x1="584.9" y1="340" x2="584.9" y2="22"/><line class="grille" x1="616.6" y1="340" x2="616.6" y2="22"/><line class="grille" x1="648.2" y1="340" x2="648.2" y2="22"/><line class="grille" x1="679.9" y1="340" x2="679.9" y2="22"/><line class="grille-maj" x1="711.6" y1="340" x2="711.6" y2="22"/><line class="grille" x1="743.3" y1="340" x2="743.3" y2="22"/><line class="grille" x1="775.0" y1="340" x2="775.0" y2="22"/><line class="grille" x1="806.6" y1="340" x2="806.6" y2="22"/><line class="grille" x1="838.3" y1="340" x2="838.3" y2="22"/><line class="grille-maj" x1="870.0" y1="340" x2="870.0" y2="22"/><line class="grille-maj" x1="78" y1="340.0" x2="870" y2="340.0"/><line class="grille" x1="78" y1="329.4" x2="870" y2="329.4"/><line class="grille" x1="78" y1="318.8" x2="870" y2="318.8"/><line class="grille" x1="78" y1="308.2" x2="870" y2="308.2"/><line class="grille" x1="78" y1="297.6" x2="870" y2="297.6"/><line class="grille-maj" x1="78" y1="287.0" x2="870" y2="287.0"/><line class="grille" x1="78" y1="276.4" x2="870" y2="276.4"/><line class="grille" x1="78" y1="265.8" x2="870" y2="265.8"/><line class="grille" x1="78" y1="255.2" x2="870" y2="255.2"/><line class="grille" x1="78" y1="244.6" x2="870" y2="244.6"/><line class="grille-maj" x1="78" y1="234.0" x2="870" y2="234.0"/><line class="grille" x1="78" y1="223.4" x2="870" y2="223.4"/><line class="grille" x1="78" y1="212.8" x2="870" y2="212.8"/><line class="grille" x1="78" y1="202.2" x2="870" y2="202.2"/><line class="grille" x1="78" y1="191.6" x2="870" y2="191.6"/><line class="grille-maj" x1="78" y1="181.0" x2="870" y2="181.0"/><line class="grille" x1="78" y1="170.4" x2="870" y2="170.4"/><line class="grille" x1="78" y1="159.8" x2="870" y2="159.8"/><line class="grille" x1="78" y1="149.2" x2="870" y2="149.2"/><line class="grille" x1="78" y1="138.6" x2="870" y2="138.6"/><line class="grille-maj" x1="78" y1="128.0" x2="870" y2="128.0"/><line class="grille" x1="78" y1="117.4" x2="870" y2="117.4"/><line class="grille" x1="78" y1="106.8" x2="870" y2="106.8"/><line class="grille" x1="78" y1="96.2" x2="870" y2="96.2"/><line class="grille" x1="78" y1="85.6" x2="870" y2="85.6"/><line class="grille-maj" x1="78" y1="75.0" x2="870" y2="75.0"/><line class="grille" x1="78" y1="64.4" x2="870" y2="64.4"/><line class="grille" x1="78" y1="53.8" x2="870" y2="53.8"/><line class="grille" x1="78" y1="43.2" x2="870" y2="43.2"/><line class="grille" x1="78" y1="32.6" x2="870" y2="32.6"/><line class="grille-maj" x1="78" y1="22.0" x2="870" y2="22.0"/><path class="axe" d="M78 14L78 340L878 340"/><text x="78.0" y="362" text-anchor="middle">0</text><text x="236.4" y="362" text-anchor="middle">5</text><text x="394.8" y="362" text-anchor="middle">10</text><text x="553.2" y="362" text-anchor="middle">15</text><text x="711.6" y="362" text-anchor="middle">20</text><text x="870.0" y="362" text-anchor="middle">25</text><text x="68" y="345.0" text-anchor="end">5</text><text x="68" y="292.0" text-anchor="end">6</text><text x="68" y="239.0" text-anchor="end">7</text><text x="68" y="186.0" text-anchor="end">8</text><text x="68" y="133.0" text-anchor="end">9</text><text x="68" y="80.0" text-anchor="end">10</text><text x="68" y="27.0" text-anchor="end">11</text><text x="866" y="390" text-anchor="end">volume de solution de dichromate versé (mL)</text><text x="72" y="20" text-anchor="start" class="petit" dx="10">σ (mS·cm⁻¹)</text><path class="croix" d="M72.0 61.0L84.0 61.0M78.0 55.0L78.0 67.0"/><path class="croix" d="M103.7 80.3L115.7 80.3M109.7 74.3L109.7 86.3"/><path class="croix" d="M135.4 93.8L147.4 93.8M141.4 87.8L141.4 99.8"/><path class="croix" d="M167.0 107.8L179.0 107.8M173.0 101.8L173.0 113.8"/><path class="croix" d="M198.7 118.9L210.7 118.9M204.7 112.9L204.7 124.9"/><path class="croix" d="M230.4 135.7L242.4 135.7M236.4 129.7L236.4 141.7"/><path class="croix" d="M262.1 152.2L274.1 152.2M268.1 146.2L268.1 158.2"/><path class="croix" d="M293.8 162.0L305.8 162.0M299.8 156.0L299.8 168.0"/><path class="croix" d="M325.4 176.3L337.4 176.3M331.4 170.3L331.4 182.3"/><path class="croix" d="M357.1 189.1L369.1 189.1M363.1 183.1L363.1 195.1"/><path class="croix" d="M388.8 202.4L400.8 202.4M394.8 196.4L394.8 208.4"/><path class="croix" d="M420.5 212.0L432.5 212.0M426.5 206.0L426.5 218.0"/><path class="croix" d="M452.2 223.6L464.2 223.6M458.2 217.6L458.2 229.6"/><path class="croix" d="M483.8 222.5L495.8 222.5M489.8 216.5L489.8 228.5"/><path class="croix" d="M515.5 220.2L527.5 220.2M521.5 214.2L521.5 226.2"/><path class="croix" d="M547.2 218.2L559.2 218.2M553.2 212.2L553.2 224.2"/><path class="croix" d="M578.9 216.1L590.9 216.1M584.9 210.1L584.9 222.1"/><path class="croix" d="M610.6 214.1L622.6 214.1M616.6 208.1L616.6 220.1"/><path class="croix" d="M642.2 211.7L654.2 211.7M648.2 205.7L648.2 217.7"/><path class="croix" d="M673.9 209.6L685.9 209.6M679.9 203.6L679.9 215.6"/><path class="croix" d="M705.6 207.6L717.6 207.6M711.6 201.6L711.6 213.6"/><path class="croix" d="M737.3 205.5L749.3 205.5M743.3 199.5L743.3 211.5"/><path class="croix" d="M769.0 203.3L781.0 203.3M775.0 197.3L775.0 209.3"/><path class="croix" d="M800.6 201.2L812.6 201.2M806.6 195.2L806.6 207.2"/><path class="croix" d="M832.3 198.8L844.3 198.8M838.3 192.8L838.3 204.8"/><path class="croix" d="M864.0 196.9L876.0 196.9M870.0 190.9L870.0 202.9"/><path class="droite cg-trace fragment" data-fragment-index="1" pathLength="1" d="M78.0 69.2L527.9 255.9"/><path class="droite cg-trace fragment" data-fragment-index="2" pathLength="1" d="M870.0 196.9L299.8 235.3"/><circle class="point-ambre cg-pop fragment" data-fragment-index="3" cx="453.2" cy="224.9" r="6.5"/><path class="lecture cg-trace fragment" data-fragment-index="3" style="transition-delay:.35s" pathLength="1" d="M453.2 224.9L453.2 231.9M453.2 236.9L453.2 243.9M453.2 248.9L453.2 255.9M453.2 260.9L453.2 267.9M453.2 272.9L453.2 279.9M453.2 284.9L453.2 291.9M453.2 296.9L453.2 303.9M453.2 308.9L453.2 315.9M453.2 320.9L453.2 327.9M453.2 332.9L453.2 339.9"/><circle class="point-ambre cg-pop fragment" data-fragment-index="4" cx="453.2" cy="340" r="4.5"/><text class="ambre fragment" data-fragment-index="4" x="463.2" y="328"><tspan font-style="italic">V</tspan><tspan baseline-shift="sub" font-size="11">E</tspan> ≈ 12 mL</text></svg>
<div class="cg-step fragment fade-up centre" data-fragment-index="4"><span class="cg-txt">Les deux portions de droite se coupent à l'équivalence : $V_E \approx \pu{12 mL}$.</span></div>
</div>

<span class="pts fragment fade-up" data-pts="0.5">+0,5 pt</span>

{{% note %}}
- Droites ajustées sur les points de 2 à 12 mL et de 13 à 25 mL ; intersection calculée à 11.84 mL, soit environ 12 mL (le point le plus bas est à 12 mL).
- Avant l'équivalence, des ions H3O+ très conducteurs sont consommés : la conductivité baisse. Après, on ajoute des ions sans en consommer : elle remonte.
{{% /note %}}

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 5</span><span class="cg-bareme">suite</span></div>
<p class="cg-enonce pas-question">${\color{#FEAE00}\ce{Cr2O7^2-}}\ce{(aq)} + {\color{#FEAE00}6}\,\ce{Fe^2+(aq) + 14 H3O+(aq) -> 2 Cr^3+(aq) + 6 Fe^3+(aq) + 21 H2O}\,(\ell)$</p>
<div class="cg-step fragment fade-up centre" data-fragment-index="1"><span class="cg-txt"><span class="cg-cle" data-etiq="Phrase clé" style="margin:.6em auto .2em">À l'équivalence, le mélange est stœchiométrique.</span></span></div>
<div class="cg-step fragment fade-up centre" data-fragment-index="2"><span class="cg-txt">$\dfrac{n(\ce{Fe^2+})_\text{excès}}{6} = \dfrac{n(\ce{Cr2O7^2-})_\text{versé}}{1} = [\ce{Cr2O7^2-}] \times V_E$</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<div class="cg-step fragment fade-up centre" data-fragment-index="3"><span class="cg-txt">$n(\ce{Fe^2+})_\text{excès} = 6 \times \pu{5,0E-2 mol*L-1} \times \pu{12E-3 L}$ $= $ <span class="cg-res">$\pu{3,6E-3 mol}$</span></span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<p class="cg-note fragment" data-fragment-index="2">Les nombres stœchiométriques 1 et 6 viennent de l'équation 2 :<br>une mole d'ions dichromate réagit avec six moles d'ions fer(II).</p>
</div>

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 6</span><span class="cg-bareme">1 pt</span></div>
<p class="cg-enonce pas-question">Justifier la relation $n(\ce{NO3^-}) = \dfrac{1}{3}\left[n(\ce{Fe^2+})_\text{totale} - n(\ce{Fe^2+})_\text{excès}\right]$.</p>
<div class="cg-stock" style="margin-top:.3em">
<div class="cg-stock-titre">$n(\ce{Fe^2+})_\text{totale}$</div>
<div class="etiq-haut fragment" data-fragment-index="1"><span class="fil" style="background:#ff8a73"></span>$n(\ce{Fe^2+})_\text{réagi}$</div>
<div class="cg-stock-barre">
<div class="cg-seg no3 fragment custom" data-fragment-index="1" style="--w:10%"></div>
<div class="cg-seg exces fragment custom" data-fragment-index="0" style="--w:90%"></div>
</div>
<div class="etiq-bas fragment" data-fragment-index="0" style="--x:10%"><span class="fil" style="background:#2aa3f0"></span>$n(\ce{Fe^2+})_\text{excès}$ (question 5)</div>
</div>
<div class="cg-step fragment fade-up" data-fragment-index="1"><span class="cg-txt">Les ions $\ce{Fe^2+}$ qui ont réagi avec les ions nitrate : $n(\ce{Fe^2+})_\text{réagi} = n(\ce{Fe^2+})_\text{totale} - n(\ce{Fe^2+})_\text{excès}$</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<div class="cg-stock fragment fade-up" data-fragment-index="2" style="width:70%;margin-top:.5em">
<div class="cg-stock-titre gris" style="font-size:.85em">Zoom sur $n(\ce{Fe^2+})_\text{réagi}$, partagé en trois</div>
<div class="cg-zoom">
<div class="fragment custom un-tiers" data-fragment-index="2"></div>
<div class="fragment custom" data-fragment-index="2" style="transition-delay:.25s"></div>
<div class="fragment custom" data-fragment-index="2" style="transition-delay:.5s"></div>
</div>
<div class="etiq-bas">un tiers $= n(\ce{NO3^-})$</div>
</div>
<div class="cg-step fragment fade-up" data-fragment-index="2"><span class="cg-txt">Équation 1 : une mole d'ions $\ce{NO3^-}$ réagit avec <span class="ambre">trois moles</span> d'ions $\ce{Fe^2+}$,<br>et les ions nitrate sont entièrement consommés (ions $\ce{Fe^2+}$ en excès),<br>d'où le facteur $\dfrac{1}{3}$.</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
</div>

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 7</span><span class="cg-bareme">1 pt</span></div>
<p class="cg-enonce pas-question">Calculer la quantité d'ions nitrate $n(\ce{NO3^-})$ présente dans l'échantillon d'eau.<br>En déduire que $t_2$ vaut environ 33 mg·L⁻¹.</p>
<div class="cg-step fragment fade-up centre" data-fragment-index="1"><span class="cg-txt">$n(\ce{NO3^-}) = \dfrac{\pu{4,0E-3 mol} - \pu{3,6E-3 mol}}{3} = \pu{1,3E-4 mol}$</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<div class="cg-step fragment fade-up centre" data-fragment-index="2"><span class="cg-txt">$t_2 = \dfrac{n(\ce{NO3^-})}{V} \times M(\ce{NO3^-}) = \dfrac{\pu{1,3E-4 mol}}{\pu{0,2500 L}} \times \pu{62,0 g*mol-1}$</span></div>
<div class="cg-step fragment fade-up centre" data-fragment-index="3"><span class="cg-txt">$t_2 = \pu{3,3E-2 g*L-1}$  <span class="cg-res">$= \pu{33 mg*L-1}$</span></span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<p class="cg-note fragment" data-fragment-index="3">Sans arrondir $n$ ($\pu{1,33E-4 mol}$), on trouve directement $\pu{33 mg*L-1}$ :<br>garder les valeurs non arrondies dans la calculatrice.</p>
</div>

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 8</span><span class="cg-bareme">1 pt</span></div>
<p class="cg-enonce pas-question">Calculer l'incertitude-type $u(t_2)$, puis donner un encadrement de $t_2$.</p>
<p class="fragment fade-up gris" data-fragment-index="1" style="margin:.2em 0">Part de chaque source dans $\left(\dfrac{u(t_2)}{t_2}\right)^2 = \sum \left(\dfrac{u(x_i)}{x_i}\right)^2$ :</p>
<div class="cg-contrib fragment fade-up" data-fragment-index="1">
<div class="ligne"><span>$\dfrac{u(C)}{C}$</span><span class="piste"><i class="fragment custom c1" data-fragment-index="1" style="--w:47.95%"></i></span><span><span class="gris">4,0 % → </span>48,0 %</span></div>
<div class="ligne"><span>$\dfrac{u(V_E)}{V_E}$</span><span class="piste"><i class="fragment custom c2" data-fragment-index="1" style="--w:52.03%;transition-delay:.2s"></i></span><span><span class="gris">4,2 % → </span>52,0 %</span></div>
<div class="ligne"><span>$\dfrac{u(V)}{V}$</span><span class="piste"><i class="fragment custom c3" data-fragment-index="1" style="--w:0.02%;transition-delay:.4s"></i></span><span><span class="gris">0,08 % → </span>0,02 %</span></div>
<div class="ligne total"><span>$\Sigma$</span><span class="piste cumul"><i class="fragment custom c1" data-fragment-index="1" style="--w:47.95%;transition-delay:.7s"></i><i class="fragment custom c2" data-fragment-index="1" style="--w:52.03%;transition-delay:1s"></i><i class="fragment custom c3" data-fragment-index="1" style="--w:0.02%;transition-delay:1.3s"></i></span><span>= 100 %</span></div>
</div>
<div class="cg-step fragment fade-up centre" data-fragment-index="2"><span class="cg-txt">$\begin{aligned}u(t_2) &= \pu{33 mg*L-1} \times \sqrt{\left(\dfrac{0{,}2}{5{,}0}\right)^2 + \left(\dfrac{0{,}5}{12}\right)^2 + \left(\dfrac{0{,}2}{250{,}0}\right)^2} \\ &= \pu{1,9 mg*L-1}\\ &\approx \pu{2 mg*L-1}\end{aligned}$</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<div class="cg-step fragment fade-up centre" data-fragment-index="3"><span class="cg-txt"><span class="cg-res">$\pu{31 mg*L-1} < t_2 < \pu{35 mg*L-1}$</span></span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<p class="cg-note fragment" data-fragment-index="1">Ce sont les <em>carrés</em> des incertitudes relatives qui s'additionnent : leurs parts font 100 %.<br>Le volume $V$ est mesuré très précisément : sa contribution est négligeable.</p>
</div>

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 9</span><span class="cg-bareme">1 pt</span></div>
<p class="cg-enonce pas-question">Conclure sur la potabilité de l'eau prélevée au regard<br>des résultats obtenus par les deux méthodes.</p>
<svg class="cg-svg" viewBox="0 0 900 215" style="width:96%"><g class="fragment" data-fragment-index="3"><rect x="728.3" y="18" width="141.7" height="157" fill="rgba(255,122,102,0.16)"/><line x1="728.3" y1="12" x2="728.3" y2="175" stroke="#FF7A66" stroke-width="1.6"/><text x="736.3" y="34" fill="#FF7A66">seuil OMS</text><text x="736.3" y="54" class="petit">non potable</text></g><path class="axe" d="M70 175L870 175"/><line class="axe" x1="70.0" y1="170" x2="70.0" y2="180"/><text x="70.0" y="201" text-anchor="middle">0</text><line class="axe" x1="201.7" y1="170" x2="201.7" y2="180"/><text x="201.7" y="201" text-anchor="middle">10</text><line class="axe" x1="333.3" y1="170" x2="333.3" y2="180"/><text x="333.3" y="201" text-anchor="middle">20</text><line class="axe" x1="465.0" y1="170" x2="465.0" y2="180"/><text x="465.0" y="201" text-anchor="middle">30</text><line class="axe" x1="596.7" y1="170" x2="596.7" y2="180"/><text x="596.7" y="201" text-anchor="middle">40</text><line class="axe" x1="728.3" y1="170" x2="728.3" y2="180"/><text x="728.3" y="201" text-anchor="middle">50</text><line class="axe" x1="860.0" y1="170" x2="860.0" y2="180"/><text x="860.0" y="201" text-anchor="middle">60</text><text x="870" y="163" text-anchor="end" class="petit">mg·L⁻¹</text><g class="fragment" data-fragment-index="1"><rect class="cg-pop fragment" data-fragment-index="1" x="425.5" y="71" width="131.7" height="14" rx="7" fill="#56C1FF" fill-opacity="0.3" stroke="#56C1FF" stroke-width="1.4"/><circle cx="491.3" cy="78" r="4.5" fill="#56C1FF"/><text x="413.5" y="83" text-anchor="end">méthode A : (32 ± 5) mg·L⁻¹</text></g><g class="fragment" data-fragment-index="2"><rect class="cg-pop fragment" data-fragment-index="2" x="478.2" y="125" width="52.7" height="14" rx="7" fill="#FEAE00" fill-opacity="0.3" stroke="#FEAE00" stroke-width="1.4"/><circle cx="504.5" cy="132" r="4.5" fill="#FEAE00"/><text x="466.2" y="137" text-anchor="end">méthode B : (33 ± 2) mg·L⁻¹</text></g></svg>
<div class="cg-step fragment fade-up" data-fragment-index="4"><span class="cg-txt">Dans les deux cas, la concentration en masse est inférieure à 50 mg·L⁻¹<br>avec un grand degré de confiance.</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<div class="cg-step fragment fade-up centre" data-fragment-index="5"><span class="cg-txt"><span class="cg-res vert">L'eau est potable</span> (vis-à-vis des ions nitrate).</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
</div>

{{% note %}}
- Les deux intervalles se recouvrent : les deux méthodes donnent des résultats compatibles.
- Pour aller plus loin : la formule de u(t2) fournie traite t2 comme un produit de C, VE et 1/V. Or t2 se calcule à partir d'une différence n(Fe2+)totale − 6 C VE (4,0 − 3,6 mmol) : une propagation correcte donne u(t2) ≈ 17 mg/L, soit environ 50 %. La conclusion ne tient alors vraiment qu'avec la méthode A.
{{% /note %}}

{{% /section %}}

---

{{% section %}}

<h2>Partie C</h2>
<div class="cg">
<p class="cg-sous">Contrôle de la fraîcheur du lait</p>
<p class="cg-rappel">1 °D correspond à 0,10 g d'acide lactique par litre de lait.<br>Un lait est frais si son acidité est inférieure à 18 °D.</p>
</div>

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 10</span><span class="cg-bareme">1 pt</span></div>
<p class="cg-enonce pas-question">Écrire l'équation de la réaction support du titrage.</p>
<div class="cg-cols etire fragment fade-up" data-fragment-index="1" style="width:80%">
<div class="cg-carte"><span class="cg-etiq">Couple AH / A⁻</span>$\ce{AH(aq)} = \ce{A^-(aq) + H^+}$</div>
<div class="cg-carte"><span class="cg-etiq">Couple H₂O / HO⁻</span>$\ce{HO^-(aq) + H^+} = \ce{H2O}\,(\ell)$</div>
</div>
<div class="cg-step fragment fade-up centre" data-fragment-index="2"><span class="cg-txt"><span class="cg-res">$\ce{AH(aq) + HO^-(aq) -> A^-(aq) + H2O}\,(\ell)$</span></span><span class="pts" data-pts="1">+1 pt</span></div>
<p class="cg-note fragment" data-fragment-index="2">Transfert d'un ion hydrogène de l'acide AH vers la base HO⁻ : la réaction est totale (simple flèche).</p>
</div>

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 11</span><span class="cg-bareme">1,5 pt</span></div>
<p class="cg-enonce pas-question">Déterminer la concentration en masse d'acide lactique dans le lait du biberon.</p>
<p class="gris" style="margin:.2em 0 .1em">Pendant le titrage :</p>
<div class="cg-titrage fragment custom" data-fragment-index="1">
<div class="ligne"><span>volume versé</span><span class="piste"><i class="vol"></i></span></div>
<div class="ligne"><span>$n(\ce{AH})$ restante</span><span class="piste"><i class="ah"></i></span></div>
<div class="ligne"><span>$n(\ce{HO^-})$ versée</span><span class="piste"><i class="ho"></i></span></div>
<p class="fin cg-note" style="text-align:center">À $\overline{V_{BE}} = \pu{12,2 mL}$ : tout l'acide a réagi et $n(\ce{HO^-})_\text{versée} = n(\ce{AH})_\text{initiale}$<br>(une mole pour une mole).</p>
</div>
<div class="cg-step fragment fade-up centre" data-fragment-index="2"><span class="cg-txt"><span class="cg-cle" data-etiq="Phrase clé" style="margin:.7em auto .1em">À l'équivalence, les réactifs sont en proportions stœchiométriques.</span></span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
</div>

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 11</span><span class="cg-bareme">suite</span></div>
<div class="cg-step fragment fade-up centre" data-fragment-index="1"><span class="cg-txt">$[\ce{AH}] \times V_L = c_B \times \overline{V_{BE}}$</span></div>
<div class="cg-step fragment fade-up centre" data-fragment-index="1"><span class="cg-txt">$[\ce{AH}] = \dfrac{c_B \times \overline{V_{BE}}}{V_L} = \dfrac{\pu{2,0E-2 mol*L-1} \times \pu{12,2 mL}}{\pu{40,0 mL}} = \pu{6,1E-3 mol*L-1}$</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<div class="cg-step fragment fade-up centre" data-fragment-index="2"><span class="cg-txt">$C_m(\ce{AH}) = [\ce{AH}] \times M = \pu{6,1E-3 mol*L-1} \times \pu{90,0 g*mol-1}$ $=$ <span class="cg-res">$\pu{0,55 g*L-1}$</span></span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<p class="cg-note fragment" data-fragment-index="1">Les volumes $\overline{V_{BE}}$ et $V_L$ sont dans la même unité : inutile de les convertir.</p>
</div>

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 12</span><span class="cg-bareme">1 pt</span></div>
<p class="cg-enonce pas-question">Justifier que le lait dosé peut être considéré comme frais.</p>
<div class="cg-step fragment fade-up" data-fragment-index="1"><span class="cg-txt">1 °D correspond à 0,10 g·L⁻¹, donc $\dfrac{\pu{0,55 g*L-1}}{\pu{0,10 g*L-1}} = 5{,}5$ :<br>l'acidité du lait est de <span class="ambre">5,5 °D</span>.</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<div class="cg-dornic">
<span class="zone" style="left:45%;color:#61D836">lait frais</span>
<span class="zone" style="left:95%;color:#FF7A66">acide</span>
<div class="piste"><span class="frais"></span><span class="acide"></span></div>
<span class="grad" style="left:0%">0</span><span class="grad" style="left:25%">5</span><span class="grad" style="left:50%">10</span><span class="grad" style="left:75%">15</span><span class="grad" style="left:90%">18</span><span class="grad" style="left:100%">20</span>
<div class="marque fragment" data-fragment-index="1" style="--x:27.5%"><span>5,5 °D</span></div>
</div>
<div class="cg-step fragment fade-up centre" data-fragment-index="2"><span class="cg-txt">5,5 °D &lt; 18 °D : <span class="cg-res vert">le lait est frais</span>.</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
</div>

---

<div class="cg">
<div class="cg-head"><span class="cg-num">Question 13</span><span class="cg-bareme">1 pt</span></div>
<p class="cg-enonce pas-question">Parmi le volume de lait $V_L$ et le volume d'eau distillée $V_\text{eau}$,<br>indiquer lequel a une incidence sur $V_{BE}$.</p>
<div class="cg-cols haut" style="width:92%">
<div class="fragment fade-up" data-fragment-index="1"><svg class="cg-svg" viewBox="0 0 250 215" style="width:88%;max-width:250px"><path class="trait" d="M22 30 Q30 30 32 38 L32 188 Q32 196 40 196 L150 196 Q158 196 158 188 L158 38 Q160 30 168 30"/><rect class="niveau fragment" data-fragment-index="1" style="--k:1.9" x="33" y="128" width="124" height="67" fill="rgba(235,232,215,0.32)"/><text class="petit" x="95" y="18" text-anchor="middle">on ajoute de l'eau distillée</text><rect x="190" y="56" width="22" height="140" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.3)"/><rect x="191" y="140" width="20" height="55" rx="5" fill="#ff8a73"/><text x="201" y="46" text-anchor="middle" class="petit"><tspan font-style="italic">n</tspan>(AH)</text></svg><p class="cg-note" style="margin-top:.1em">$n(\ce{AH})$ ne change pas :<br>$V_{BE}$ <span class="ambre">inchangé</span>.</p></div>
<div class="fragment fade-up" data-fragment-index="2"><svg class="cg-svg" viewBox="0 0 250 215" style="width:88%;max-width:250px"><path class="trait" d="M22 30 Q30 30 32 38 L32 188 Q32 196 40 196 L150 196 Q158 196 158 188 L158 38 Q160 30 168 30"/><rect class="niveau fragment" data-fragment-index="2" style="--k:1.9" x="33" y="128" width="124" height="67" fill="rgba(235,232,215,0.32)"/><text class="petit" x="95" y="18" text-anchor="middle">on prélève plus de lait</text><rect x="190" y="56" width="22" height="140" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.3)"/><rect class="niveau fragment" data-fragment-index="2" style="--k:1.9" x="191" y="140" width="20" height="55" rx="5" fill="#ff8a73"/><text x="201" y="46" text-anchor="middle" class="petit"><tspan font-style="italic">n</tspan>(AH)</text></svg><p class="cg-note" style="margin-top:.1em">$n(\ce{AH})$ augmente :<br>$V_{BE}$ <span class="ambre">augmente</span>.</p></div>
</div>
<div class="cg-step fragment fade-up" data-fragment-index="2"><span class="cg-txt">C'est le volume de lait $V_L$ qui a une incidence sur $V_{BE}$.</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
<div class="cg-step fragment fade-up" data-fragment-index="3"><span class="cg-txt">Il fixe la quantité de matière d'acide lactique titrée, alors que l'eau distillée ne modifie pas la quantité de matière du réactif titré.</span><span class="pts" data-pts="0.5">+0,5 pt</span></div>
</div>

{{% /section %}}

---

{{< slide class="cg-sans-hud" >}}
<h2>Barème</h2>
<br>
<div class="cg">
<div class="cg-recap"><div class="col" style="--c:#00A2FF"><div class="titre">Partie A</div><div class="q fragment fade-up" data-fragment-index="1"><span>Q1 · Choix de λ</span><span>1 pt</span></div><div class="q fragment fade-up" data-fragment-index="2"><span>Q2 · Lecture graphique</span><span>1 pt</span></div><div class="q fragment fade-up" data-fragment-index="3"><span>Q3 · Incertitude et résultat</span><span>1 pt</span></div></div><div class="col" style="--c:#FEAE00"><div class="titre">Partie B</div><div class="q fragment fade-up" data-fragment-index="4"><span>Q4 · Titré et titrant</span><span>1 pt</span></div><div class="q fragment fade-up" data-fragment-index="5"><span>Q5 · Équivalence</span><span>1,5 pt</span></div><div class="q fragment fade-up" data-fragment-index="6"><span>Q6 · Justifier la relation</span><span>1 pt</span></div><div class="q fragment fade-up" data-fragment-index="7"><span>Q7 · Calcul de $t_2$</span><span>1 pt</span></div><div class="q fragment fade-up" data-fragment-index="8"><span>Q8 · Incertitude $u(t_2)$</span><span>1 pt</span></div><div class="q fragment fade-up" data-fragment-index="9"><span>Q9 · Potabilité</span><span>1 pt</span></div></div><div class="col" style="--c:#61D836"><div class="titre">Partie C</div><div class="q fragment fade-up" data-fragment-index="10"><span>Q10 · Équation</span><span>1 pt</span></div><div class="q fragment fade-up" data-fragment-index="11"><span>Q11 · Concentration en masse</span><span>1,5 pt</span></div><div class="q fragment fade-up" data-fragment-index="12"><span>Q12 · Fraîcheur</span><span>1 pt</span></div><div class="q fragment fade-up" data-fragment-index="13"><span>Q13 · Paramètre influent</span><span>1 pt</span></div></div></div>
<div class="cg-total fragment zoom-in" data-fragment-index="14"><span class="cg-res vert">Total : 14 points</span></div>
</div>

---

{{< slide class="cg-sans-hud" >}}

[Retour site](https://coursphychi.github.io/tspe/titrages/)
