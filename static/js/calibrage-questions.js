/*
 * Questions du questionnaire de calibrage (page /intro/). Une ligne : [affirmation, vraie (1) ou fausse (0), explication].
 * On peut ajouter, retirer ou modifier des lignes et des thèmes : le reste de la page s'adapte.
 */
window.CALIBRAGE = [
  { theme: 'Animaux', cle: 'animaux', questions: [
    ['L’éléphant est le plus gros des mammifères.', 0, 'C’est la baleine bleue, plus de vingt fois plus lourde.'],
    ['Les loutres se tiennent parfois la main en dormant.', 1, 'Les loutres de mer évitent ainsi de dériver chacune de son côté.'],
    ['Le mille-pattes est l’animal avec le plus de pattes.', 1, 'Le record est de 1 306 pattes, chez une espèce décrite en Australie en 2021.'],
    ['Les mammifères et les dinosaures ont coexisté.', 1, 'Pendant plus de 150 millions d’années. Les mammifères étaient alors petits pour la plupart.'],
    ['Les ours ne peuvent pas grimper aux arbres.', 0, 'L’ours noir, par exemple, grimpe très bien.'],
    ['Les dromadaires stockent l’eau dans leur bosse.', 0, 'La bosse est une réserve de graisse.'],
    ['Les flamants roses sont roses car ils mangent des crevettes.', 1, 'Leur couleur vient des pigments de leur nourriture : petites crevettes et algues.'],
    ['Les pandas géants mangent surtout du bambou.', 1, 'Le bambou forme presque toute leur alimentation.'],
    ['L’ornithorynque est le seul mammifère à pondre des œufs.', 0, 'Les échidnés pondent aussi.'],
    ['Une mule est le croisement entre un âne mâle et une jument.', 1, 'Le croisement inverse, entre un cheval et une ânesse, donne un bardot.']
  ] },
  { theme: 'Histoire', cle: 'histoire', questions: [
    ['Jules César est né avant Confucius.', 0, 'Confucius est né vers 551 av. J.-C., César vers 100 av. J.-C.'],
    ['Fidel Castro est né avant Gandhi.', 0, 'Gandhi est né en 1869, Castro en 1926.'],
    ['Nelson Mandela est né avant Anne Frank.', 1, 'Mandela est né en 1918, Anne Frank en 1929.'],
    ['Cléopâtre est née avant Mahomet.', 1, 'Cléopâtre est née vers 69 av. J.-C., Mahomet vers 570.'],
    ['Shakespeare est né avant Jeanne d’Arc.', 0, 'Jeanne d’Arc est née vers 1412, Shakespeare en 1564.'],
    ['George Washington est né avant Sun Tzu.', 0, 'Sun Tzu aurait vécu vers le VIe siècle av. J.-C. Washington est né en 1732.'],
    ['Genghis Khan est né avant Léonard de Vinci.', 1, 'Genghis Khan est né vers 1162, Léonard de Vinci en 1452.'],
    ['La reine Victoria est née avant Karl Marx.', 0, 'Un an d’écart : Marx est né en mai 1818, Victoria en mai 1819.'],
    ['Saddam Hussein est né avant Marilyn Monroe.', 0, 'Marilyn Monroe est née en 1926, Saddam Hussein en 1937.'],
    ['Albert Einstein est né avant Mao Zedong.', 1, 'Einstein est né en 1879, Mao en 1893.']
  ] },
  { theme: 'Géographie', cle: 'geographie', questions: [
    ['L’Allemagne est plus peuplée que la France.', 1, 'Environ 84 millions d’habitants contre 69.'],
    ['Le Japon est plus peuplé que la Corée du Sud.', 1, 'Environ 123 millions d’habitants contre 52.'],
    ['Le Brésil est plus peuplé que l’Argentine.', 1, 'Environ 213 millions d’habitants contre 46.'],
    ['L’Égypte est plus peuplée que le Botswana.', 1, 'Plus de 110 millions d’habitants contre 2,5.'],
    ['Le Mexique est plus peuplé que le Guatemala.', 1, 'Environ 130 millions d’habitants contre 18.'],
    ['Le Panama est plus peuplé que le Belize.', 1, 'Environ 4,5 millions d’habitants contre 0,4.'],
    ['La Jamaïque est plus peuplée que Haïti.', 0, 'Moins de 3 millions d’habitants contre près de 12.'],
    ['La Grèce est plus peuplée que la Norvège.', 1, 'Environ 10 millions d’habitants contre 5,6.'],
    ['La Chine est plus peuplée que l’Inde.', 0, 'L’Inde est passée devant en 2023.'],
    ['L’Irak est plus peuplé que l’Iran.', 0, 'Environ 46 millions d’habitants contre 92.']
  ] },
  { theme: 'Sciences', cle: 'sciences', questions: [
    ['Mars a une seule lune, comme la Terre.', 0, 'Elle en a deux : Phobos et Deimos.'],
    ['Le scorbut est dû à un déficit en vitamine C.', 1, 'Les marins l’évitaient en mangeant des agrumes.'],
    ['Le bronze est un alliage de cuivre et de fer.', 0, 'Le bronze associe le cuivre et l’étain.'],
    ['Une cuillère à café d’huile contient plus de calories qu’une de beurre.', 1, 'L’huile est entièrement grasse. Le beurre contient environ 16 % d’eau.'],
    ['L’hélium est l’élément le plus léger.', 0, 'C’est l’hydrogène.'],
    ['Le rhume est causé par une bactérie.', 0, 'Il est causé par des virus : les antibiotiques n’y font rien.'],
    ['L’endroit le plus profond sur Terre est dans l’océan Pacifique.', 1, 'C’est la fosse des Mariannes, à près de 11 km de profondeur.'],
    ['Les saisons sont causées par l’orbite elliptique de la Terre.', 0, 'Elles viennent de l’inclinaison de l’axe de la Terre. Elle est d’ailleurs au plus près du Soleil début janvier.'],
    ['Jupiter est la plus grosse planète du système solaire.', 1, 'Elle est plus massive que toutes les autres planètes réunies.'],
    ['Les atomes sont plus proches dans un solide que dans un gaz.', 1, 'Dans l’air ambiant, les molécules sont environ dix fois plus espacées que dans un solide.']
  ] }
];
