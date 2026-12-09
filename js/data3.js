window.DATA3 = {
subjects: [
  {id:'francais', name:'Français', color:'#6366f1', ready:true},
  {id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true},
  {id:'anglais', name:'Anglais', color:'#10b981', ready:true},
  {id:'svt', name:'SVT', color:'#84cc16', ready:true},
  {id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:true}
],
modules: {
  francais: [
    {id:'argumentation3', title:'Argumenter et convaincre', desc:'Thèse, arguments, connecteurs logiques', ic:'A', color:'#6366f1'}
  ],
  maths: [
    {id:'thales3', title:'Thalès et trigonométrie', desc:'Triangles semblables, cosinus, situations concrètes', ic:'T', color:'#f59e0b'}
  ],
  anglais: [
    {id:'pasts3', title:'Past simple et present perfect', desc:'I went vs I have gone', ic:'P', color:'#10b981'}
  ],
  svt: [
    {id:'genetique3', title:'Génétique et immunité', desc:'ADN, chromosomes, défenses de l’organisme', ic:'G', color:'#84cc16'}
  ],
  histgeo: [
    {id:'guerres3', title:'Les deux guerres mondiales', desc:'1914-1918, 1939-1945, Shoah, ONU', ic:'G', color:'#0ea5e9'}
  ]
},
fiches: {
  argumentation3: [
    '<h2>Fiche — argumentation</h2>',
    '<p>Un texte argumentatif défend une <b>thèse</b> à l’aide d’<b>arguments</b>, illustrés par des <b>exemples</b>.</p>',
    '<p>Connecteurs : d’abord, ensuite, enfin, cependant, donc, parce que.</p>'
  ],
  thales3: [
    '<h2>Fiche — Thalès et trigonométrie</h2>',
    '<p>Si deux triangles ont leurs côtés proportionnels, leurs angles sont égaux : triangles semblables.</p>',
    '<p>Dans un triangle rectangle : <b>cos(angle) = adjacent / hypoténuse</b>.</p>'
  ],
  pasts3: [
    '<h2>Fiche — past tenses</h2>',
    '<p><b>Past simple</b> : action finie et datée (<i>I went to London in 2020</i>).</p>',
    '<p><b>Present perfect</b> : lien avec le présent (<i>I have been to London</i>, bilan d’une expérience).</p>'
  ],
  genetique3: [
    '<h2>Fiche — génétique et immunité</h2>',
    '<p>L’ADN porte l’information génétique ; les <b>chromosomes</b> en contiennent la copie. Chez l’humain : 23 paires.</p>',
    '<p>Défenses : barriures (peau), puis globules blancs et anticorps (immunité).</p>'
  ],
  guerres3: [
    '<h2>Fiche — les deux guerres mondiales</h2>',
    '<p>1914-1918 : guerre de tranchées, Verdun ; 1918 : armistice le 11 novembre.</p>',
    '<p>1939-1945 : Shoah (génocide des Juifs), bombardements, Hiroshima ; 1945 : création de l’ONU.</p>'
  ]
},
lessons: {
  argumentation3: [
    '<h2>Cours</h2>',
    '<p>Pour convaincre : présenter la thèse, puis les arguments du plus simple au plus fort, avec des exemples précis.</p>',
    '<p>Pour réfuter : exposer la thèse adverse puis la contredire ( Cependant, pourtant… ).</p>'
  ],
  thales3: [
    '<h2>Cours</h2>',
    '<p>Théorème de Thalès : points alignés et droites parallèles donnent des rapports égaux.</p>',
    '<p>cos(30°) ≈ 0,87 ; cos(60°) = 0,5. Toujours vérifier que la calculatrice est en degrés.</p>'
  ],
  pasts3: [
    '<h2>Cours</h2>',
    '<p>Past simple : verbes irréguliers ( go → went, see → saw ), marqueurs : yesterday, in 2010, last week.</p>',
    '<p>Present perfect : have/has + participe passé ; marqueurs : ever, never, just, already, since, for.</p>'
  ],
  genetique3: [
    '<h2>Cours</h2>',
    '<p>Chaque enfant reçoit un chromosome de chaque parent par paire : moitié du père, moitié de la mère.</p>',
    '<p>La vaccination entraîne la production d’anticorps sans contracter la maladie : mémoire immunitaire.</p>'
  ],
  guerres3: [
    '<h2>Cours</h2>',
    '<p>1916 : Verdun, 300 000 morts ou blessés. 11 novembre 1918 : armistice.</p>',
    '<p>6 juin 1944 : Débarquement en Normandie. 8 mai 1945 : capitulation de l’Allemagne. Août 1945 : Hiroshima et Nagasaki.</p>'
  ]
},
generic: {
  argumentation3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'L’idée défendue par un texte argumentatif s’appelle :', opts:['la thèse','l’exemple','le résumé'], a:0, e:'La thèse est le point de vue défendu.'},
      {q:'« Donc » est un connecteur :', opts:['logique de conséquence','d’opposition','de temps'], a:0, e:'Donc introduit une conséquence.'},
      {q:'« Cependant » exprime :', opts:['l’opposition','la cause','l’addition'], a:0, e:'Cependant = malgré cela.'},
      {q:'Un bon argument est illustré par :', opts:['un exemple précis','une répétition','un synonyme'], a:0, e:'L’exemple rend l’argument convaincant.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {q:'Le point de vue défendu s’appelle la {}', a:['thèse'], e:'La thèse.'},
      {q:'{} introduit une conséquence (connecteur).', a:['donc'], e:'Donc.'},
      {q:'Un argument doit être illustré par un {}', a:['exemple'], e:'Exemple précis et vérifiable.'},
      {q:'Pour marquer l’opposition : « {} » ou « pourtant ».', a:['cependant'], e:'Cependant exprime l’opposition.'}
    ]}
  ]},
  thales3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Deux triangles semblables ont :', opts:['des côtés proportionnels','la même aire','le même périmètre'], a:0, e:'Côtés proportionnels, angles égaux.'},
      {q:'cos(angle) = ', opts:['adjacent / hypoténuse','opposé / hypoténuse','adjacent / opposé'], a:0, e:'Cosinus = adjacent sur hypoténuse.'},
      {q:'cos(60°) = ', opts:['0,5','0,87','1'], a:0, e:'cos(60°) = 0,5.'},
      {q:'Thalès s’applique quand les droites sont :', opts:['parallèles','perpendiculaires','sécantes quelconques'], a:0, e:'Parallèles obligatoire.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {q:'cos(angle) = {} / hypoténuse', a:['adjacent'], e:'Côté adjacent sur hypoténuse.'},
      {q:'cos(60°) = {}', a:['0,5','0.5'], e:'0,5.'},
      {q:'Deux triangles avec côtés proportionnels sont {}', a:['semblables'], e:'Triangles semblables.'},
      {q:'Le théorème de Thalès exige des droites {}', a:['parallèles'], e:'Parallèles.'}
    ]}
  ]},
  pasts3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'I ___ to London in 2020.', opts:['went','have gone','go'], a:0, e:'Date précise : past simple.'},
      {q:'___ you ever been to Japan?', opts:['Did','Have','Are'], a:1, e:'Have you ever been : present perfect.'},
      {q:'Le participe passé de « go » :', opts:['went','gone','goed'], a:1, e:'go → went (past simple) → gone (participe).'},
      {q:'« since 2010 » accompagne le :', opts:['past simple','present perfect','futur'], a:1, e:'Since / for : present perfect.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {q:'I {} to Paris last year. (go, passé daté)', a:['went'], e:'Past simple : went.'},
      {q:'She has {} finished her homework. (just)', a:['just'], e:'Present perfect avec just.'},
      {q:'Participe passé de see : {}', a:['seen'], e:'see → saw → seen.'},
      {q:'Have you {} been to Rome? (jamais/jamais encore)', a:['ever'], e:'Ever dans les questions d’expérience.'}
    ]}
  ]},
  genetique3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'L’information génétique est portée par :', opts:['l’ADN','le sang','la peau'], a:0, e:'L’ADN, dans les chromosomes.'},
      {q:'Chez l’humain, nombre de chromosomes :', opts:['23 paires','46 paires','2 paires'], a:0, e:'23 paires, soit 46 chromosomes.'},
      {q:'Les anticorps sont produits par :', opts:['les globules blancs','les globules rouges','les plaquettes'], a:0, e:'Les lymphocytes (globules blancs).'},
      {q:'La vaccination crée :', opts:['une mémoire immunitaire','une maladie grave','un chromosome'], a:0, e:'Mémoire immunitaire : anticorps prêts.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {q:'L’{} porte l’information génétique.', a:['ADN','adn'], e:'Acide désoxyribonucléique.'},
      {q:'L’humain a {} paires de chromosomes.', a:['23'], e:'23 paires.'},
      {q:'Les {} blancs défendent l’organisme.', a:['globules'], e:'Globules blancs = leucocytes.'},
      {q:'La {} entraîne la production d’anticorps sans tomber malade.', a:['vaccination'], e:'La vaccination.'}
    ]}
  ]},
  guerres3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'La Première Guerre mondiale dure de :', opts:['1914 à 1918','1939 à 1945','1870 à 1871'], a:0, e:'1914-1918.'},
      {q:'L’armistice de 1918 est signé le :', opts:['11 novembre','8 mai','1er janvier'], a:0, e:'11 novembre 1918.'},
      {q:'La Shoah désigne :', opts:['le génocide des Juifs','le Débarquement','la conquête de la Gaule'], a:0, e:'Génocide de six millions de Juifs.'},
      {q:'L’ONU est créée en :', opts:['1945','1918','1957'], a:0, e:'1945, après la Seconde Guerre mondiale.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {q:'La bataille de {} (1916) a fait 300 000 morts ou blessés.', a:['Verdun'], e:'Verdun, symbole de 14-18.'},
      {q:'L’armistice du {} novembre 1918 met fin à la Grande Guerre.', a:['11'], e:'11 novembre.'},
      {q:'Le Débarquement a lieu le 6 juin {}', a:['1944'], e:'6 juin 1944 en Normandie.'},
      {q:'L’{} est créée en 1945 pour garantir la paix.', a:['ONU'], e:'Organisation des Nations Unies.'}
    ]}
  ]}
}
};
