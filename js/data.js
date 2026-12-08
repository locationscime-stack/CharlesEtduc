window.DATA = {
subjects: [
  {id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true},
  {id:'francais', name:'Français', color:'#6366f1', ready:true},
  {id:'anglais', name:'Anglais', color:'#10b981', ready:true},
  {id:'espagnol', name:'Espagnol', color:'#ef4444', ready:true},
  {id:'svt', name:'SVT', color:'#84cc16', ready:true},
  {id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:false}
],
modules: {
  maths: [
    {id:'triangles', title:'Les triangles', desc:'Somme des angles, types de triangles, inégalité triangulaire', ic:'T', color:'#f59e0b'},
    {id:'unites', title:'Unités et conversions', desc:'Longueurs, masses, capacités, aires, durées', ic:'U', color:'#f59e0b'},
    {id:'angles', title:'Les angles', desc:'Aigus, obtus, complémentaires, supplémentaires, bissectrice', ic:'A', color:'#f59e0b'}
  ],
  espagnol: [
    {id:'colores', title:'Los colores', desc:'Vocabulaire des couleurs et accord avec le nom', ic:'C', color:'#ef4444'},
    {id:'presente', title:'Le présent de l’indicatif', desc:'Verbes en -ar, -er, -ir et irréguliers fréquents', ic:'P', color:'#ef4444'}
  ],
  anglais: [
    {id:'thanksgiving', title:'Thanksgiving et les verbes', desc:'La fête, le vocabulaire du repas et les verbes essentiels', ic:'T', color:'#10b981'}
  ],
  svt: [
    {id:'volcanes', title:'Les volcans', desc:'Magma et lave, éruptions, roches volcaniques', ic:'V', color:'#84cc16'}
  ],
  francais: [
    {id:'discours', title:'Discours direct et indirect', desc:'Cours complet + transformations de phrases dans les deux sens', ic:'D', color:'#6366f1'},
    {id:'conjugaison', title:'Passé simple / imparfait', desc:'Quand utiliser quel temps, conjugaison, 3 séries d’exercices', ic:'T', color:'#8b5cf6'}
  ]
},
fiches: {
  triangles: [
    '<h2>Fiche synthétique — les triangles</h2>',
    '<p><b>Somme des angles = 180°</b>, dans tout triangle.</p>',
    '<table><tr><th>Type</th><th>Côtés</th><th>Angles</th></tr>',
    '<tr><td>Équilatéral</td><td>3 côtés égaux</td><td>3 angles de 60°</td></tr>',
    '<tr><td>Isocèle</td><td>2 côtés égaux</td><td>2 angles égaux</td></tr>',
    '<tr><td>Rectangle</td><td>le plus long côté est l’hypoténuse</td><td>1 angle droit (90°)</td></tr></table>',
    '<p><b>Inégalité triangulaire</b> : chaque côté est <b>plus petit</b> que la somme des deux autres.</p>',
    '<div class="tip"><b>Droite des milieux</b> : le segment qui joint les milieux de deux côtés mesure la <b>moitié</b> du troisième côté et lui est <b>parallèle</b>.</div>'
  ],
  unites: [
    '<h2>Fiche synthétique — unités et conversions</h2>',
    '<table><tr><th>Préfixe</th><th>Valeur</th></tr>',
    '<tr><td>kilo (k)</td><td>× 1 000</td></tr>',
    '<tr><td>hecto (h)</td><td>× 100</td></tr>',
    '<tr><td>déca (da)</td><td>× 10</td></tr>',
    '<tr><td>déci (d)</td><td>÷ 10</td></tr>',
    '<tr><td>centi (c)</td><td>÷ 100</td></tr>',
    '<tr><td>milli (m)</td><td>÷ 1 000</td></tr></table>',
    '<p><b>Longueur</b> : 1 km = 1 000 m ; 1 m = 100 cm ; 1 cm = 10 mm.</p>',
    '<p><b>Masse</b> : 1 t = 1 000 kg ; 1 kg = 1 000 g.</p>',
    '<p><b>Capacité</b> : 1 L = 1 000 mL.</p>',
    '<p><b>Aire</b> : 1 m² = 100 dm² ; 1 dm² = 100 cm².</p>',
    '<p><b>Durée</b> : 1 h = 60 min = 3 600 s.</p>'
  ],
  angles: [
    '<h2>Fiche synthétique — les angles</h2>',
    '<table><tr><th>Angle</th><th>Mesure</th></tr>',
    '<tr><td>aigu</td><td>moins de 90°</td></tr>',
    '<tr><td>droit</td><td>90°</td></tr>',
    '<tr><td>obtus</td><td>entre 90° et 180°</td></tr>',
    '<tr><td>plat</td><td>180°</td></tr></table>',
    '<p><b>Complémentaires</b> : somme = 90°. <b>Supplémentaires</b> : somme = 180°.</p>',
    '<p><b>Opposés par le sommet</b> : toujours égaux.</p>',
    '<div class="tip"><b>Bissectrice</b> : la demi-droite qui partage l’angle en deux angles égaux.</div>'
  ],
  colores: [
    '<h2>Fiche synthétique — los colores</h2>',
    '<table><tr><th>Français</th><th>Espagnol</th></tr>',
    '<tr><td>rouge</td><td>rojo / roja</td></tr>',
    '<tr><td>bleu</td><td>azul</td></tr>',
    '<tr><td>vert</td><td>verde</td></tr>',
    '<tr><td>jaune</td><td>amarillo / amarilla</td></tr>',
    '<tr><td>noir</td><td>negro / negra</td></tr>',
    '<tr><td>blanc</td><td>blanco / blanca</td></tr>',
    '<tr><td>orange</td><td>naranja</td></tr>',
    '<tr><td>violet</td><td>morado / morada</td></tr>',
    '<tr><td>rose</td><td>rosa</td></tr>',
    '<tr><td>gris</td><td>gris</td></tr>',
    '<tr><td>marron</td><td>marrón</td></tr></table>',
    '<div class="tip">L’adjectif de couleur se place <b>après le nom</b> : un gato negro (un chat noir). Il s’accorde en genre : una casa roja.</div>'
  ],
  presente: [
    '<h2>Fiche synthétique — el presente de indicativo</h2>',
    '<table><tr><th>Pronom</th><th>-ar (hablar)</th><th>-er (comer)</th><th>-ir (vivir)</th></tr>',
    '<tr><td>yo</td><td>hablo</td><td>como</td><td>vivo</td></tr>',
    '<tr><td>tú</td><td>hablas</td><td>comes</td><td>vives</td></tr>',
    '<tr><td>él/ella</td><td>habla</td><td>come</td><td>vive</td></tr>',
    '<tr><td>nosotros</td><td>hablamos</td><td>comemos</td><td>vivimos</td></tr>',
    '<tr><td>vosotros</td><td>habláis</td><td>coméis</td><td>vivís</td></tr>',
    '<tr><td>ellos/ellas</td><td>hablan</td><td>comen</td><td>viven</td></tr></table>',
    '<p><b>Irréguliers</b> : ser (soy, eres, es, somos, sois, son) — ir (voy, vas, va, vamos, vais, van) — tener (tengo, tienes, tiene...).</p>'
  ],
  volcanes: [
    '<h2>Fiche synthétique — les volcans</h2>',
    '<p><b>Magma</b> : roche en fusion sous terre. <b>Lave</b> : le magma une fois sorti à la surface.</p>',
    '<table><tr><th>Éruption effusive</th><th>Éruption explosive</th></tr>',
    '<tr><td>lave fluide, éruption calme</td><td>cendres, projectiles, explosions</td></tr>',
    '<tr><td>exemple : Piton de la Fournaise</td><td>exemple : Mont Saint Helens</td></tr></table>',
    '<p><b>Vocabulaire</b> : chambre magmatique, cheminée volcanique, cratère.</p>',
    '<div class="tip"><b>Roches volcaniques</b> : basalte (effusif), pierre ponce (flotte : pleine de pores de gaz), obsidienne (verre volcanique noir).</div>'
  ],
  thanksgiving: [
    '<h2>Fiche synthétique — Thanksgiving</h2>',
    '<p>Célébré le <b>quatrième jeudi de novembre</b> aux États-Unis. Origine : la fête des récoltes des <b>Pilgrims</b> (Pèlerins) à <b>Plymouth</b> en <b>1621</b>.</p>',
    '<p><b>Repas</b> : turkey (dinde), stuffing, cranberries, corn, pumpkin pie.</p>',
    '<p><b>Verbes</b> : to gather (se réunir), to be thankful (être reconnaissant), to celebrate (célébrer), to cook (cuisiner), to share (partager).</p>',
    '<div class="tip">Le lendemain est le <b>Black Friday</b>, début des promotions de Noël.</div>'
  ],
  discours: [
    '<h2>Fiche synthétique — discours direct / indirect</h2>',
    '<p><b>Discours direct</b> : les paroles exactes, entre guillemets « », après un verbe de parole et deux points.</p>',
    '<p><b>Discours indirect</b> : paroles transformées, sans guillemets, introduites par <b>que</b> (affirmation) ou <b>si</b> (question).</p>',
    '<table><tr><th>Direct</th><th>Indirect</th></tr>',
    '<tr><td>je, tu, nous, vous</td><td>il/elle, ils/elles</td></tr>',
    '<tr><td>présent</td><td>imparfait</td></tr>',
    '<tr><td>passé composé</td><td>plus-que-parfait</td></tr>',
    '<tr><td>futur</td><td>conditionnel</td></tr>',
    '<tr><td>aujourd’hui</td><td>ce jour-là</td></tr>',
    '<tr><td>hier</td><td>la veille</td></tr>',
    '<tr><td>demain</td><td>le lendemain</td></tr>',
    '<tr><td>maintenant / ici</td><td>alors / là</td></tr></table>',
    '<div class="tip"><b>Règle d’or :</b> si le verbe introducteur est au passé, tout recule d’un cran (temps, pronoms, indicateurs).</div>'
  ],
  conjugaison: [
    '<h2>Fiche synthétique — passé simple / imparfait</h2>',
    '<table><tr><th>Imparfait</th><th>Passé simple</th></tr>',
    '<tr><td>description, décor</td><td>action ponctuelle</td></tr>',
    '<tr><td>action qui dure</td><td>actions successives</td></tr>',
    '<tr><td>habitude (chaque été...)</td><td>événement daté (en 1515...)</td></tr></table>',
    '<p><b>Imparfait</b> : radical de « nous » au présent + <b>-ais, -ais, -ait, -ions, -iez, -aient</b> (identique pour tous les groupes).</p>',
    '<p><b>Passé simple</b> : 1er groupe <b>-ai, -as, -a, -âmes, -âtes, -èrent</b> ; 2e groupe <b>-is, -it, -irent</b>.</p>',
    '<p><b>Irréguliers</b> : il <b>fut</b> (être), il <b>eut</b> (avoir), il <b>fit</b> (faire), il <b>prit</b> (prendre), il <b>vint</b> (venir), il <b>put</b> (pouvoir), il <b>vit</b> (voir), il <b>dit</b> (dire).</p>',
    '<div class="tip"><b>Astuce image :</b> imparfait = la pelouse (le décor) ; passé simple = les buts du match (les actions qui comptent).</div>'
  ]
},
lessons: {
  triangles: [
    '<h2>1. La somme des angles</h2>',
    '<p>Dans tout triangle, la somme des trois angles vaut <b>180°</b>. Exemple : si deux angles mesurent 50° et 60°, le troisième mesure 180 − 110 = <b>70°</b>.</p>',
    '<h2>2. Les types de triangles</h2>',
    '<p><b>Équilatéral</b> : trois côtés égaux, trois angles de 60°. <b>Isocèle</b> : deux côtés égaux, et les deux angles opposés à ces côtés sont égaux. <b>Rectangle</b> : un angle droit ; le côté opposé à l’angle droit s’appelle l’<b>hypoténuse</b>.</p>',
    '<h2>3. L’inégalité triangulaire</h2>',
    '<p>Un triangle n’existe que si <b>chaque côté est plus petit que la somme des deux autres</b>. Exemple : 3 cm, 4 cm et 8 cm : 3 + 4 = 7, donc plus petit que 8 : impossible.</p>',
    '<h2>4. La droite des milieux</h2>',
    '<p>Dans un triangle, le segment qui joint les milieux de deux côtés mesure la <b>moitié</b> du troisième côté et lui est <b>parallèle</b>. Exemple : triangle équilatéral de 6 cm, segment des milieux = 3 cm.</p>',
    '<div class="tip"><b>Astuce</b> : pour trouver un angle manquant, fais 180° moins la somme des deux autres.</div>'
  ],
  unites: [
    '<h2>1. Les préfixes</h2>',
    '<p>kilo (× 1 000), hecto (× 100), déca (× 10), déci (÷ 10), centi (÷ 100), milli (÷ 1 000). On convertit en déplaçant la virgule ou avec le tableau de conversion.</p>',
    '<h2>2. Exemples commentés</h2>',
    '<ul>',
    '<li>3 m = 300 cm (× 100) ; 5 km = 5 000 m (× 1 000) ; 700 mm = 70 cm (÷ 10).</li>',
    '<li>2,5 kg = 2 500 g ; 2 t = 2 000 kg.</li>',
    '<li>1,5 L = 1 500 mL.</li>',
    '<li>Durées : 1 h 30 min = 90 min ; 45 min = 2 700 s (45 × 60).</li>',
    '</ul>',
    '<h2>3. Les unités d’aire</h2>',
    '<p>1 m² = 100 dm² et 1 dm² = 100 cm². Attention : on passe de m² à cm² en multipliant par 10 000 (100 × 100).</p>',
    '<div class="warn"><b>Attention</b> : les durées ne vont pas de 10 en 10. 1 h = 60 min, 1 min = 60 s.</div>'
  ],
  angles: [
    '<h2>1. Nature d’un angle</h2>',
    '<p><b>Aigu</b> : moins de 90°. <b>Droit</b> : 90°. <b>Obtus</b> : entre 90° et 180°. <b>Plat</b> : 180°.</p>',
    '<h2>2. Angles particuliers</h2>',
    '<p><b>Complémentaires</b> : leur somme vaut 90° (exemple : 35° et 55°). <b>Supplémentaires</b> : leur somme vaut 180° (exemple : 75° et 105°). <b>Opposés par le sommet</b> : deux angles qui ont le même sommet et des côtés dans le prolongement l’un de l’autre : ils sont <b>égaux</b>.</p>',
    '<h2>3. La bissectrice</h2>',
    '<p>La <b>bissectrice</b> d’un angle est la demi-droite qui le partage en deux angles de même mesure. Exemple : la bissectrice d’un angle de 80° forme deux angles de 40°.</p>',
    '<div class="tip"><b>Astuce</b> : complémentaires = 90° (un angle droit) ; supplémentaires = 180° (un angle plat).</div>'
  ],
  colores: [
    '<h2>1. La position de l’adjectif</h2>',
    '<p>En espagnol, l’adjectif de couleur se place <b>après le nom</b>, comme en anglais : un gato negro (un chat noir), una casa blanca.</p>',
    '<h2>2. L’accord</h2>',
    '<p>L’adjectif s’accorde en genre et en nombre avec le nom : rojo devient roja, amarillo devient amarilla, negro devient negras. Certaines couleurs sont <b>invariables</b> : azul, verde, gris, rosa, naranja.</p>',
    '<h2>3. Exemples</h2>',
    '<ul>',
    '<li>un coche rojo : une voiture rouge.</li>',
    '<li>unas flores amarillas : des fleurs jaunes.</li>',
    '<li>el cielo azul : le ciel bleu.</li>',
    '</ul>',
    '<div class="tip"><b>Astuce</b> : nom d’abord, couleur ensuite.</div>'
  ],
  presente: [
    '<h2>1. Les trois groupes</h2>',
    '<p>Les verbes espagnols se classent en trois groupes selon leur infinitif : <b>-ar</b> (hablar), <b>-er</b> (comer), <b>-ir</b> (vivir). On prend le radical et on ajoute la terminaison.</p>',
    '<table><tr><th>Pronom</th><th>-ar</th><th>-er</th><th>-ir</th></tr>',
    '<tr><td>yo</td><td>-o</td><td>-o</td><td>-o</td></tr>',
    '<tr><td>tú</td><td>-as</td><td>-es</td><td>-es</td></tr>',
    '<tr><td>él / elle</td><td>-a</td><td>-e</td><td>-e</td></tr>',
    '<tr><td>nosotros</td><td>-amos</td><td>-emos</td><td>-imos</td></tr>',
    '<tr><td>vosotros</td><td>-áis</td><td>-éis</td><td>-ís</td></tr>',
    '<tr><td>ellos / ellas</td><td>-an</td><td>-en</td><td>-en</td></tr></table>',
    '<p>Remarque : -er et -ir ne diffèrent qu’aux personnes <b>nosotros</b> (-emos / -imos) et <b>vosotros</b> (-éis / -ís).</p>',
    '<h2>2. Les irréguliers à connaître</h2>',
    '<p><b>ser</b> : soy, eres, es, somos, sois, son. <b>ir</b> : voy, vas, va, vamos, vais, van. <b>tener</b> : tengo, tienes, tiene, tenemos, tenéis, tienen. <b>estar</b> : estoy, estás, está, estamos, estáis, están.</p>',
    '<div class="tip"><b>Astuce</b> : récite les terminaisons en rythme : o, as, a, amos, áis, an.</div>'
  ],
  volcanes: [
    '<h2>1. Qu’est-ce qu’un volcan ?</h2>',
    '<p>Un volcan est une <b>ouverture de la croûte terrestre</b> par laquelle du magma remonte. Le <b>magma</b> est la roche en fusion située en profondeur, dans la <b>chambre magmatique</b> ; il monte par la <b>cheminée volcanique</b> et sort par le <b>cratère</b>. Hors du volcan, le magma s’appelle la <b>lave</b>.</p>',
    '<h2>2. Deux types d’éruptions</h2>',
    '<p><b>Éruption effusive</b> : lave très fluide qui s’écoule calmement. Exemple : le <b>Piton de la Fournaise</b> (La Réunion).</p>',
    '<p><b>Éruption explosive</b> : lave visqueuse qui bouche la cheminée ; la pression provoque des explosions de cendres et de projectiles. Exemple : le <b>Mont Saint Helens</b> (États-Unis), le <b>Merapi</b> (Indonésie).</p>',
    '<h2>3. Les roches volcaniques</h2>',
    '<ul>',
    '<li>le <b>basalte</b> : roche noire issue de lave fluide ;</li>',
    '<li>la <b>pierre ponce</b> : légère, pleine de pores de gaz, elle <b>flotte</b> ;</li>',
    '<li>l’<b>obsidienne</b> : verre volcanique noir ;</li>',
    '<li>les <b>cendres</b> et les <b>projections</b> : fragments expulsés lors des éruptions explosives.</li>',
    '</ul>',
    '<h2>4. Un exemple historique</h2>',
    '<p>En <b>79 après J.-C.</b>, l’éruption du <b>Vésuve</b> (Italie) a enseveli les villes de <b>Pompéi</b> et d’<b>Herculanum</b> sous les cendres.</p>',
    '<div class="tip"><b>Astuce</b> : magma sous terre, lave à la surface.</div>'
  ],
  thanksgiving: [
    '<h2>1. L’histoire</h2>',
    '<p>En <b>1620</b>, les <b>Pilgrims</b> (Pèlerins) débarquent du Mayflower en Amérique, à <b>Plymouth</b>. Après une première récolte difficile, ils célèbrent en <b>1621</b> un grand repas d’actions de grâce avec les Amérindiens <b>Wampanoag</b>, qui les avaient aidés à cultiver le maïs.</p>',
    '<h2>2. Thanksgiving aujourd’hui</h2>',
    '<p>Le <b>quatrième jeudi de novembre</b>, les familles américaines <b>gather</b> (se réunissent) autour d’une <b>turkey</b> (dinde) farcie, avec du <b>stuffing</b>, de la <b>cranberry sauce</b>, du <b>corn</b> et une <b>pumpkin pie</b>. On dit <b>to be thankful</b> : être reconnaissant pour l’année écoulée.</p>',
    '<h2>3. Vocabulaire et verbes essentiels</h2>',
    '<table><tr><th>Français</th><th>Anglais</th></tr>',
    '<tr><td>une dinde</td><td>a turkey</td></tr>',
    '<tr><td>une tarte à la citrouille</td><td>a pumpkin pie</td></tr>',
    '<tr><td>des canneberges</td><td>cranberries</td></tr>',
    '<tr><td>le maïs</td><td>corn</td></tr>',
    '<tr><td>les Pèlerins</td><td>the Pilgrims</td></tr>',
    '<tr><td>se réunir</td><td>to gather</td></tr>',
    '<tr><td>être reconnaissant</td><td>to be thankful</td></tr>',
    '<tr><td>célébrer</td><td>to celebrate</td></tr>',
    '<tr><td>cuisiner</td><td>to cook</td></tr>',
    '<tr><td>partager</td><td>to share</td></tr></table>',
    '<div class="tip"><b>Black Friday</b> : le vendredi qui suit Thanksgiving, première grande journée de promotions de Noël.</div>'
  ],
  discours: [
    '<h2>1. Quest-ce que le discours direct ?</h2>',
    '<p>Au <b>discours direct</b>, on rapporte les paroles <b>exactement</b> comme elles ont été dites. Les paroles sont encadrées par des guillemets français « » et introduites par un <b>verbe de parole</b> (dire, demander, répondre, crier, murmurer, annoncer...) suivi de <b>deux points</b>.</p>',
    '<p>Exemple : <i>Paul affirma : « Je suis fatigué. »</i></p>',
    '<div class="tip"><b>À retenir :</b> verbe de parole + <b>deux points</b> + <b>guillemets « »</b> + paroles exactes. Si la phrase continue après les guillemets, on n’oublie pas la ponctuation finale avant de les fermer.</div>',
    '<h2>2. Quest-ce que le discours indirect ?</h2>',
    '<p>Au <b>discours indirect</b>, on rapporte les paroles <b>après les avoir transformées</b>. Il n’y a plus de guillemets : la proposition est introduite par <b>que</b> (affirmation) ou <b>si</b> (question), et elle dépend du verbe de parole.</p>',
    '<p>Exemple : <i>Paul affirma qu’il était fatigué.</i></p>',
    '<h2>3. Les 4 transformations à connaître</h2>',
    '<h3>a) Les mots de liaison</h3>',
    '<table><tr><th>Phrase directe</th><th>Phrase indirecte</th></tr>',
    '<tr><td>deux points « ... »</td><td><b>que</b> (affirmation) ou <b>si</b> (question)</td></tr>',
    '<tr><td>« Es-tu prêt ? »</td><td>Il demanda <b>si</b> j’étais prêt.</td></tr></table>',
    '<h3>b) Les pronoms personnels</h3>',
    '<p>Les pronoms changent de point de vue : on ne parle plus à la 1re ou 2e personne, tout est ramené à la 3e personne.</p>',
    '<table><tr><th>Direct</th><th>Indirect</th></tr>',
    '<tr><td>je, tu, nous, vous</td><td>il / elle, ils / elles</td></tr>',
    '<tr><td>me, te</td><td>lui</td></tr>',
    '<tr><td>mon, ton, notre</td><td>son, leur</td></tr></table>',
    '<h3>c) La concordance des temps</h3>',
    '<p>Quand le verbe introducteur est au passé (il affirma, elle demanda...), les temps de la phrase directe reculent dun cran :</p>',
    '<table><tr><th>Temps au direct</th><th>Temps à l’indirect</th></tr>',
    '<tr><td>présent</td><td><b>imparfait</b></td></tr>',
    '<tr><td>passé composé</td><td><b>plus-que-parfait</b></td></tr>',
    '<tr><td>futur simple</td><td><b>conditionnel présent</b></td></tr></table>',
    '<h3>d) Les indicateurs de temps et de lieu</h3>',
    '<table><tr><th>Direct</th><th>Indirect</th></tr>',
    '<tr><td>aujourd’hui</td><td>ce jour-là</td></tr>',
    '<tr><td>hier</td><td>la veille</td></tr>',
    '<tr><td>demain</td><td>le lendemain</td></tr>',
    '<tr><td>maintenant</td><td>alors</td></tr>',
    '<tr><td>ici</td><td>là</td></tr>',
    '<tr><td>la semaine prochaine</td><td>la semaine suivante</td></tr>',
    '<tr><td>le prochain match</td><td>le match suivant</td></tr></table>',
    '<div class="warn"><b>Attention :</b> si le verbe introducteur est au présent (Elle dit que...), les temps ne changent généralement pas. C’est quand il est au passé quil faut tout reculer dun cran.</div>',
    '<div class="tip"><b>Méthode en 5 étapes :</b> 1) supprimer guillemets et deux points, 2) ajouter que ou si, 3) changer les pronoms, 4) reculer les temps dun cran, 5) transformer les indicateurs de temps et de lieu. Et pour passer de l’indirect au direct : linverse, étape par étape !</div>'
  ],
  conjugaison: [
    '<h2>1. Les deux temps du récit au passé</h2>',
    '<p>Le <b>passé simple</b> et l<b>imparfait</b> sont les deux temps du récit écrit au passé (contes, romans, textes d’histoire).</p>',
    '<h3>L’imparfait : le décor, larrière-plan</h3>',
    '<ul>',
    '<li>une <b>description</b> : <i>Le soleil brillait, les oiseaux chantaient.</i></li>',
    '<li>une <b>action qui dure</b> ou se répète (habitude) : <i>Chaque été, nous allions à la plage.</i></li>',
    '<li>une action <b>en cours</b> quand autre chose se produit : <i>Je dormais quand le téléphone sonna.</i></li>',
    '</ul>',
    '<h3>Le passé simple : les événements</h3>',
    '<ul>',
    '<li>une action <b>ponctuelle</b> (brève, achevée) : <i>Soudain, la porte s ouvrit.</i></li>',
    '<li>des actions <b>successives</b> qui font avancer le récit : <i>Le voleur prit le sac et s enfuit.</i></li>',
    '<li>un <b>événement daté</b> : <i>En 1515, les Français remportèrent la bataille de Marignan.</i></li>',
    '</ul>',
    '<div class="tip"><b>Astuce images :</b> imparfait = la pelouse, le décor, le ciel (tout ce qui dure) ; passé simple = les buts du match (les actions qui comptent). Si tu supprimes le verbe et que la phrase continue davancer, c’était du décor (imparfait).</div>',
    '<h2>2. Former l’imparfait</h2>',
    '<p>Radical de la 1re personne du pluriel au présent (nous) + terminaisons <b>-ais, -ais, -ait, -ions, -iez, -aient</b> (les mêmes pour tous les groupes).</p>',
    '<table><tr><th>chanter (nous chant<b>ons</b>)</th><th>finir (nous fin<b>iss</b>ons)</th></tr>',
    '<tr><td>je chant<b>ais</b></td><td>je fin<b>issais</b></td></tr>',
    '<tr><td>tu chant<b>ais</b></td><td>tu fin<b>issais</b></td></tr>',
    '<tr><td>il chant<b>ait</b></td><td>il fin<b>issait</b></td></tr>',
    '<tr><td>nous chant<b>ions</b></td><td>nous fin<b>issions</b></td></tr>',
    '<tr><td>vous chant<b>iez</b></td><td>vous fin<b>issiez</b></td></tr>',
    '<tr><td>ils chant<b>aient</b></td><td>ils fin<b>issaient</b></td></tr></table>',
    '<h2>3. Former le passé simple</h2>',
    '<table><tr><th>Groupe</th><th>Terminaisons</th><th>Exemple</th></tr>',
    '<tr><td>1er (-er)</td><td>-ai, -as, -a, -âmes, -âtes, -èrent</td><td>il chant<b>a</b>, ils chant<b>èrent</b></td></tr>',
    '<tr><td>2e (-ir)</td><td>-is, -is, -it, -îmes, -îtes, -irent</td><td>il fin<b>it</b>, ils fin<b>irent</b></td></tr>',
    '<tr><td>3e</td><td>-is / -us / -ins (selon le verbe)</td><td>il pr<b>it</b>, il v<b>int</b>, il p<b>ut</b></td></tr></table>',
    '<h3>Les irréguliers à connaître par cœur</h3>',
    '<table><tr><th>Verbe</th><th>Passé simple (il / ils)</th></tr>',
    '<tr><td>être</td><td>il <b>fut</b> / ils <b>furent</b></td></tr>',
    '<tr><td>avoir</td><td>il <b>eut</b> / ils <b>eurent</b></td></tr>',
    '<tr><td>faire</td><td>il <b>fit</b> / ils <b>firent</b></td></tr>',
    '<tr><td>prendre</td><td>il <b>prit</b> / ils <b>prirent</b></td></tr>',
    '<tr><td>venir</td><td>il <b>vint</b> / ils <b>vinrent</b></td></tr>',
    '<tr><td>pouvoir</td><td>il <b>put</b> / ils <b>purent</b></td></tr>',
    '<tr><td>voir</td><td>il <b>vit</b> / ils <b>virent</b></td></tr>',
    '<tr><td>dire</td><td>il <b>dit</b> / ils <b>dirent</b></td></tr></table>',
    '<div class="warn"><b>Attention :</b> le passé simple est un temps exclusivement <b>écrit</b> (récits). À l’oral, on utilise le passé composé à sa place.</div>'
  ]
},
exos: {
  discours: {
    ddi: [
      {q:'Paul affirma : « Je suis fatigué. »', a:"Paul affirma qu’il était fatigué.", alts:["Paul affirma qu’il était fatigué."], hint:'présent à imparfait, je à il'},
      {q:"Marie annonça : « J’ai perdu mes clés. »", a:"Marie annonça qu’elle avait perdu ses clés.", hint:'passé composé à plus-que-parfait'},
      {q:'Le narrateur précisa : « Il pleuvra demain. »', a:'Le narrateur précisa qu’il pleuvrait le lendemain.', hint:'futur à conditionnel, demain à le lendemain'},
      {q:"Le guide expliqua : « Nous avons visité ce château hier. »", a:'Le guide expliqua qu’ils avaient visité ce château la veille.', hint:'nous à ils, hier à la veille'},
      {q:"Luc s’écria : « Je viendrai ici demain ! »", a:"Luc s’écria qu’il viendrait là le lendemain.", hint:'ici à là'},
      {q:"La voisine murmura : « Je t’apporte le livre aujourd’hui. »", a:"La voisine murmura qu’elle lui apportait le livre ce jour-là.", hint:"t’à lui, aujourd’hui à ce jour-là"},
      {q:'Le coach lança : « Vous jouerez mieux au prochain match. »', a:'Le coach lança qu’ils joueraient mieux au match suivant.', hint:'vous à ils, prochain à suivant'},
      {q:'Anna confia : « Je fais mes devoirs maintenant. »', a:'Anna confia qu’elle faisait ses devoirs alors.', hint:'maintenant à alors'},
      {q:"Le médecin répondit : « Ton frère va mieux. »", a:'Le médecin répondit que son frère allait mieux.', hint:'ton à son'},
      {q:'Elle demanda : « Es-tu prêt’pour l’examen ? »', a:'Elle demanda si j’étais prêt’pour l’examen.', alts:["Elle demanda si tu étais prêt’pour l’examen."], hint:'question avec si, présent à imparfait'}
    ],
    idd: [
      {q:'Lucas affirma qu’il était malade.', a:'Lucas affirma : « Je suis malade. »', hint:'imparfait à présent, il à je'},
      {q:'Julie annonça qu’elle avait gagné le concours.', a:'Julie annonça : « J’ai gagné le concours. »', hint:'plus-que-parfait à passé composé'},
      {q:'Le pilote prévint que l’avion arriverait le lendemain.', a:'Le pilote prévint : « L’avion arrivera demain. »', hint:'conditionnel à futur, le lendemain à demain'},
      {q:'Elle demanda si la bibliothèque fermait à dix-huit heures.', a:'Elle demanda : « Est-ce que la bibliothèque ferme à dix-huit heures ? »', alts:['Elle demanda : « La bibliothèque ferme-t-elle à dix-huit heures ? »'], hint:'imparfait à présent, si à deux points guillemets'},
      {q:'Le père rappela qu’ils partaient ce jour-là.', a:'Le père rappela : « Nous partons aujourd’hui. »', hint:'ils à nous, ce jour-là à aujourd’hui'},
      {q:'La voisine raconta que sa fille était née la veille.', a:'La voisine raconta : « Ma fille est née hier. »', hint:'plus-que-parfait à passé composé, la veille à hier'}
    ]
  },
  conjugaison: {
    choix: [
      {s:'Le soleil se couchait doucement sur la mer.', t:'imparfait', e:'Description du décor : une action qui dure (le coucher de soleil).'},
      {s:'Soudain, la porte s ouvrit.', t:'passé simple', e:'« Soudain » signale une action brève et ponctuelle qui fait avancer le récit.'},
      {s:'Chaque été, nous allions chez notre grand-mère.', t:'imparfait', e:'« Chaque été » signale une habitude qui se répète.'},
      {s:'Le voleur prit le sac et s enfuit.', t:'passé simple', e:'Deux actions ponctuelles successives qui font avancer l’histoire.'},
      {s:'Elle portait une robe rouge et chantait gaiement.', t:'imparfait', e:'Description : elle explique comment était la personne pendant le récit.'},
      {s:'En 1515, les Français remportèrent la bataille de Marignan.', t:'passé simple', e:'Événement historique daté et achevé.'}
    ],
    fill: [
      {s:'Quand nous {être} petits, nous jouions tous les jours au parc.', a:['étions'], e:'Arrière-plan de l’enfance (quand... : description), imparfait.'},
      {s:'L’artisan {terminer} son chef-d’œuvre en trois jours.', a:['termina'], e:'Action ponctuelle et achevée (en trois jours, c’est un événement).'},
      {s:'Pendant que maman préparait le dîner, je {faire} mes devoirs.', a:['faisais'], e:'Action en cours pendant une autre action : imparfait.'},
      {s:'Louis XIV {régner} longuement sur la France.', a:['régna'], e:'Événement daté, achevé, du récit historique : passé simple.'},
      {s:'Tous les hivers, il {neiger} abondamment dans les Vosges.', a:['neigeait'], e:'« Tous les hivers » : habitude répétée, imparfait.'},
      {s:'Le magicien agita sa baguette et les enfants {disparaître}.', a:['disparurent'], e:'Action ponctuelle, conséquence immédiate : passé simple.'},
      {s:'Elle {vouloir} sortir, mais la porte {être} fermée.', a:['voulait','était'], e:'Arrière-plan : deux états qui durent (imparfait) quand le récit commence.'},
      {s:'Nous {arriver} au sommet à midi précis.', a:['arrivâmes'], e:'Action ponctuelle datée : passé simple.'}
    ],
    verbs: {
      imparfait: {
        'être': ['étais','étais','était','étions','étiez','étaient'],
        'avoir': ['avais','avais','avait','avions','aviez','avaient'],
        'chanter': ['chantais','chantais','chantait','chantions','chantiez','chantaient'],
        'finir': ['finissais','finissais','finissait','finissions','finissiez','finissaient'],
        'aller': ['allais','allais','allait','allions','alliez','allaient'],
        'faire': ['faisais','faisais','faisait','faisions','faisiez','faisaient'],
        'prendre': ['prenais','prenais','prenait','prenions','preniez','prenaient'],
        'venir': ['venais','venais','venait','venions','veniez','venaient'],
        'pouvoir': ['pouvais','pouvais','pouvait','pouvions','pouviez','pouvaient'],
        'voir': ['voyais','voyais','voyait','voyions','voyiez','voyaient'],
        'dire': ['disais','disais','disait','disions','disiez','disaient']
      },
      'passe simple': {
        'être': ['fus','fus','fut','fûmes','fûtes','furent'],
        'avoir': ['eus','eus','eut','eûmes','eûtes','eurent'],
        'chanter': ['chantai','chantas','chanta','chantâmes','chantâtes','chantèrent'],
        'finir': ['finis','finis','finit','finîmes','finîtes','finirent'],
        'aller': ['allai','allas','alla','allâmes','allâtes','allèrent'],
        'faire': ['fis','fis','fit','fîmes','fîtes','firent'],
        'prendre': ['pris','pris','prit','prîmes','prîtes','prirent'],
        'venir': ['vins','vins','vint','vînmes','vîntes','vinrent'],
        'pouvoir': ['pus','pus','put','pûmes','pûtes','purent'],
        'voir': ['vis','vis','vit','vîmes','vîtes','virent'],
        'dire': ['dis','dis','dit','dîmes','dîtes','dirent']
      }
    }
  }
}
,
generic: {
  triangles: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Que vaut la somme des angles d’un triangle ?', opts:['90°','180°','360°'], a:1, e:'Dans tout triangle, la somme des trois angles vaut 180°.'},
      {q:'Chaque angle d’un triangle équilatéral mesure :', opts:['30°','60°','90°'], a:1, e:'3 × 60° = 180°.'},
      {q:'Un triangle isocèle possède :', opts:['trois côtés égaux','deux côtés de même longueur','un angle droit'], a:1, e:'Isocèle : deux côtés égaux, et deux angles égaux.'},
      {q:'Un triangle peut-il avoir deux angles droits ?', opts:['Oui','Non','Seulement les triangles plats'], a:1, e:'Deux angles droits = 180°, il resterait 0° pour le troisième.'},
      {q:'Dans un triangle ABC isocèle en A, les angles :', opts:['B et C sont égaux','A et B sont égaux','sont tous différents'], a:0, e:'Les angles opposés aux côtés égaux sont égaux.'},
      {q:'Un triangle rectangle possède :', opts:['trois angles droits','deux angles aigus et un angle droit','un angle obtus'], a:1, e:'Un angle droit (90°) et deux angles aigus (somme 90°).'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'Dans un triangle, deux angles mesurent 50° et 60°. Le troisième mesure {réponse en °}°.', a:['70'], e:'180 − (50 + 60) = 70°.'},
      {s:'Un triangle équilatéral a des côtés de 6 cm. Le segment qui joint les milieux de deux côtés mesure {réponse en cm} cm.', a:['3'], e:'Droite des milieux : la moitié du troisième côté, 6 ÷ 2 = 3 cm.'},
      {s:'Un triangle a pour côtés 3 cm, 4 cm et 8 cm. Ce triangle est-il possible ? Écris oui ou non : {oui / non}', a:['non'], e:'3 + 4 = 7, plus petit que 8 : l’inégalité triangulaire n’est pas respectée.'},
      {s:'Un triangle possède un angle droit et un angle de 35°. Le troisième angle mesure {réponse en °}°.', a:['55'], e:'180 − (90 + 35) = 55°.'}
    ]}
  ]},
  unites: { lists: [
    {type:'fill', title:'Convertis', items:[
      {s:'3 m = {en cm} cm', a:['300'], e:'1 m = 100 cm.'},
      {s:'5 km = {en m} m', a:['5000'], e:'1 km = 1 000 m.'},
      {s:'2,5 kg = {en g} g', a:['2500'], e:'1 kg = 1 000 g.'},
      {s:'700 mm = {en cm} cm', a:['70'], e:'1 cm = 10 mm.'},
      {s:'1,5 L = {en mL} mL', a:['1500'], e:'1 L = 1 000 mL.'},
      {s:'45 min = {en s} s', a:['2700'], e:'45 × 60 = 2 700 s.'},
      {s:'3 m² = {en dm²} dm²', a:['300'], e:'1 m² = 100 dm².'},
      {s:'2 t = {en kg} kg', a:['2000'], e:'1 tonne = 1 000 kg.'}
    ]},
    {type:'choice', title:'Question de cours', items:[
      {q:'1 hm correspond à :', opts:['10 m','100 m','1 000 m'], a:1, e:'hecto = × 100, donc 1 hm = 100 m.'},
      {q:'L’unité de longueur du Système international est :', opts:['le kilomètre','le mètre','le centimètre'], a:1, e:'Toutes les autres unités en découlent.'},
      {q:'1 h 30 min correspond à :', opts:['80 min','90 min','130 min'], a:1, e:'1 h = 60 min, donc 60 + 30 = 90 min.'}
    ]}
  ]},
  angles: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Un angle aigu mesure :', opts:['moins de 90°','plus de 90°','exactement 90°'], a:0, e:'Aigu : moins de 90°.'},
      {q:'Deux angles complémentaires ont une somme de :', opts:['90°','180°','360°'], a:0, e:'Complémentaires = 90° (ils forment un angle droit).'},
      {q:'Deux angles supplémentaires ont une somme de :', opts:['90°','180°','360°'], a:1, e:'Supplémentaires = 180° (un angle plat).'},
      {q:'La bissectrice d’un angle :', opts:['le partage en deux angles égaux','double sa mesure','le prolonge'], a:0, e:'Deux angles de même mesure.'},
      {q:'Deux angles opposés par le sommet sont :', opts:['complémentaires','égaux','supplémentaires'], a:1, e:'Ils sont toujours de même mesure.'},
      {q:'Un angle obtus mesure :', opts:['moins de 90°','entre 90° et 180°','exactement 180°'], a:1, e:'Obtus : entre 90° et 180°. À 180°, c’est un angle plat.'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'Le complémentaire d’un angle de 35° mesure {réponse en °}°.', a:['55'], e:'90 − 35 = 55°.'},
      {s:'Le supplémentaire d’un angle de 75° mesure {réponse en °}°.', a:['105'], e:'180 − 75 = 105°.'}
    ]}
  ]},
  colores: { lists: [
    {type:'transform', title:'Traduis en espagnol', items:[
      {q:'rouge', a:'rojo', hint:'deux syllabes, ro-'},
      {q:'bleu', a:'azul'},
      {q:'vert', a:'verde'},
      {q:'jaune', a:'amarillo', hint:'commence par ama-'},
      {q:'noir', a:'negro'},
      {q:'blanc', a:'blanco'},
      {q:'orange', a:'naranja', hint:'comme le fruit'},
      {q:'violet', a:'morado'},
      {q:'rose', a:'rosa'},
      {q:'gris', a:'gris'},
      {q:'marron', a:'marrón'}
    ]},
    {type:'transform', title:'Traduis les groupes de mots', items:[
      {q:'un chat noir', a:'un gato negro', hint:'l’adjectif se place après le nom'},
      {q:'une maison blanche', a:'una casa blanca', hint:'la couleur s’accorde au féminin'},
      {q:'une voiture rouge', a:'un coche rojo'},
      {q:'des fleurs jaunes', a:'unas flores amarillas', hint:'attention au pluriel et au féminin'}
    ]}
  ]},
  presente: { lists: [
    {type:'fill', title:'Conjugue au présent de l’indicatif', items:[
      {s:'Yo {hablar} español.', a:['hablo'], e:'-ar avec yo : -o.'},
      {s:'Tú {comer} una manzana.', a:['comes'], e:'-er avec tú : -es.'},
      {s:'Nosotros {vivir} en Madrid.', a:['vivimos'], e:'-ir avec nosotros : -imos.'},
      {s:'Ellos {estudiar} mucho.', a:['estudian'], e:'-ar avec ellos : -an.'},
      {s:'Yo {ser} alto.', a:['soy'], e:'ser est irrégulier : soy, eres, es...'},
      {s:'Nosotros {ir} al cine.', a:['vamos'], e:'ir est irrégulier : voy, vas, va, vamos...'}
    ]},
    {type:'choice', title:'Les terminaisons', items:[
      {q:'La terminaison de nosotros pour un verbe en -er :', opts:['-amos','-emos','-imos'], a:1, e:'comer : comemos.'},
      {q:'Yo avec un verbe en -ir :', opts:['vivo','vive','viva'], a:0, e:'vivir : vivo.'},
      {q:'Le présent de tener avec yo :', opts:['teno','tengo','ten'], a:1, e:'tener est irrégulier : tengo, tienes, tiene...'},
      {q:'La terminaison de ellos pour un verbe en -ar :', opts:['-an','-en','-on'], a:0, e:'hablar : hablan.'}
    ]}
  ]},
  volcanes: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'La roche en fusion située sous la surface s’appelle :', opts:['la lave','le magma','la cendre'], a:1, e:'Sous terre : magma. Sortie à la surface : lave.'},
      {q:'Un volcan effusif émet :', opts:['une lave fluide, éruptions calmes','des explosions de cendres','uniquement des gaz'], a:0, e:'Exemple : le Piton de la Fournaise (La Réunion).'},
      {q:'Un volcan explosif se caractérise par :', opts:['une lave très fluide','des cendres et des projectiles','des éruptions silencieuses'], a:1, e:'Lave visqueuse qui bouche la cheminée : explosions violentes (Mont Saint Helens).'},
      {q:'La pierre ponce flotte parce que :', opts:['elle est pleine de pores de gaz','elle est très petite','elle contient du sel'], a:0, e:'Les gaz piégés au refroidissement créent des pores : la roche est très légère.'},
      {q:'Le Vésuve est célèbre pour avoir détruit :', opts:['Pompéi en 79 après J.-C.','Paris en 1789','la Martinique en 1902'], a:0, e:'L’éruption de 79 a enseveli Pompéi et Herculanum.'},
      {q:'La structure qui relie la chambre magmatique au cratère est :', opts:['la cheminée volcanique','le dôme','la fissure'], a:0, e:'Le magma monte par la cheminée volcanique.'}
    ]},
    {type:'fill', title:'Complète avec le mot juste', items:[
      {s:'Le réservoir de magma situé en profondeur s’appelle la chambre {mot attendu}.', a:['magmatique'], e:'La chambre magmatique alimente la cheminée.'},
      {s:'L’ouverture du volcan au sommet s’appelle le {mot attendu}.', a:['cratère'], e:'Le cratère est l’ouverture du volcan au sommet.'}
    ]}
  ]},
  thanksgiving: { lists: [
    {type:'transform', title:'Traduis en anglais', items:[
      {q:'une dinde', a:'a turkey'},
      {q:'une tarte à la citrouille', a:'a pumpkin pie'},
      {q:'des canneberges', a:'cranberries'},
      {q:'le maïs', a:'corn'},
      {q:'les Pèlerins', a:'the pilgrims', alts:['the Pilgrims']},
      {q:'être reconnaissant', a:'to be thankful'},
      {q:'se réunir', a:'to gather', alts:['to gather together']},
      {q:'célébrer', a:'to celebrate'}
    ]},
    {type:'choice', title:'Question de cours', items:[
      {q:'Thanksgiving est célébré aux États-Unis :', opts:['le 4 juillet','le quatrième jeudi de novembre','le premier lundi de septembre'], a:1, e:'Toujours le quatrième jeudi de novembre.'},
      {q:'En 1621, les Pèlerins fêtent la première récolte à :', opts:['Plymouth','New York','Boston'], a:0, e:'La colonie de Plymouth, avec les Amérindiens Wampanoag.'},
      {q:'Le plat traditionnel principal est :', opts:['le poulet','la dinde','le poisson'], a:1, e:'The turkey, souvent farci avec du stuffing.'},
      {q:'Le vendredi qui suit Thanksgiving s’appelle :', opts:['Black Friday','Cyber Monday','Boxing Day'], a:0, e:'C’est la première grande journée de promotions de Noël.'}
    ]}
  ]}
}
};