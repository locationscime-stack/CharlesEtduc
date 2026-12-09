window.DATA6 = {
subjects: [
  {id:'francais', name:'Français', color:'#6366f1', ready:true},
  {id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true},
  {id:'anglais', name:'Anglais', color:'#10b981', ready:true},
  {id:'svt', name:'SVT', color:'#84cc16', ready:true},
  {id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:true}
],
modules: {
  francais: [
    {id:'grammaire6', title:'La phrase : sujet et verbe', desc:'Types de phrases, sujet, verbe, ponctuation', ic:'G', color:'#6366f1'}
  ],
  maths: [
    {id:'decimaux6', title:'Nombres décimaux et fractions', desc:'Lecture, comparaison, demi et quart', ic:'D', color:'#f59e0b'}
  ],
  anglais: [
    {id:'tobe6', title:'To be et présent simple', desc:'I am, he is, questions et réponses courtes', ic:'B', color:'#10b981'}
  ],
  svt: [
    {id:'vivant6', title:'Le vivant et son environnement', desc:'Caractères du vivant, chaînes alimentaires', ic:'V', color:'#84cc16'}
  ],
  histgeo: [
    {id:'antiquite6', title:'Grèce et Rome antiques', desc:'Démocratie athénienne, Empire romain', ic:'A', color:'#0ea5e9'}
  ]
},
fiches: {
  grammaire6: [
    '<h2>Fiche — la phrase</h2>',
    '<p>Une phrase correcte commence par une <b>majuscule</b> et se termine par un point, un point d’exclamation ou d’interrogation.</p>',
    '<p>Le <b>verbe</b> est le mot qui indique l’action ou l’état ; le <b>sujet</b> répond à la question « qui est-ce qui ? ».</p>'
  ],
  decimaux6: [
    '<h2>Fiche — décimaux et fractions</h2>',
    '<p>Un nombre décimal s’écrit avec une virgule : 3,5 se lit « trois virgule cinq ».</p>',
    '<p>Comparer : 0,7 < 1,2. Une moitié = 0,5 = 1/2 ; un quart = 0,25 = 1/4.</p>'
  ],
  tobe6: [
    '<h2>Fiche — to be</h2>',
    '<p><b>I am, you are, he/she is, we are, they are.</b></p>',
    '<p>Questions : <i>Are you ready? Is he tall?</i> Réponses courtes : <i>Yes, I am. No, he isn’t.</i></p>'
  ],
  vivant6: [
    '<h2>Fiche — le vivant</h2>',
    '<p>Un être vivant naît, grandit, se nourrit, se reproduit et meurt.</p>',
    '<p>Dans une chaîne alimentaire : producteur (herbe) → consommateur (sauterelle) → prédateur (oiseau).</p>'
  ],
  antiquite6: [
    '<h2>Fiche — l’Antiquité</h2>',
    '<p>Athènes (Ve siècle av. J.-C.) invente la <b>démocratie</b> : les citoyens votent les lois.</p>',
    '<p>Rome : l’Empire s’étend autour de la Méditerranée ; le latin est sa langue.</p>'
  ]
},
lessons: {
  grammaire6: [
    '<h2>Cours</h2>',
    '<p>Il y a trois types de phrases : déclarative (.), interrogative (?), exclamative (!).</p>',
    '<p>Pour trouver le sujet, encadre « qui est-ce qui + verbe » : <i>Le chat dort.</i> → <b>Le chat</b> est le sujet de <i>dort</i>.</p>'
  ],
  decimaux6: [
    '<h2>Cours</h2>',
    '<p>Position des chiffres : 12,34 = 1 dizaine + 2 unités + 3 dixièmes + 4 centièmes.</p>',
    '<p>1/2 = 0,5 ; 1/4 = 0,25 ; 3/4 = 0,75. Ranger du plus petit au plus grand : 0,25 < 0,5 < 0,75.</p>'
  ],
  tobe6: [
    '<h2>Cours</h2>',
    '<p>Négation : <i>I am not, he isn’t, we aren’t.</i></p>',
    '<p>Présent simple des autres verbes : <i>I play, he plays</i> (s à la 3e personne).</p>'
  ],
  vivant6: [
    '<h2>Cours</h2>',
    '<p>Respiration, alimentation et reproduction distinguent le vivant du non-vivant.</p>',
    '<p>Équilibre : si un maillon de la chaîne alimentaire disparaît, toute la chaîne est perturbée.</p>'
  ],
  antiquite6: [
    '<h2>Cours</h2>',
    '<p>Guerres médiques : les Grecs (Athènes et Sparte) repoussent les Perses (Marathon, 490 av. J.-C.).</p>',
    '<p>César conquiert la Gaule (52 av. J.-C., Alésia) ; l’Empire romain durera des siècles.</p>'
  ]
},
generic: {
  grammaire6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Dans « Le chat dort. », le sujet est :', opts:['Le chat','dort','Le'], a:0, e:'« Qui est-ce qui dort ? » Le chat.'},
      {q:'Une phrase interrogative se termine par :', opts:['un point','un point d’interrogation','une virgule'], a:1, e:'Le point d’interrogation (?) annonce une question.'},
      {q:'Le verbe de « Nous jouons dehors. » est :', opts:['Nous','jouons','dehors'], a:1, e:'Jouons indique l’action.'},
      {q:'« Es-tu prêt ? » est une phrase :', opts:['déclarative','interrogative','exclamative'], a:1, e:'Le ? l’indique.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {q:'La phrase commence par une {} et se termine par un point.', a:['majuscule'], e:'Toujours une majuscule en début de phrase.'},
      {q:'Le {} indique l’action ou l’état.', a:['verbe'], e:'Le verbe est le cœur de la phrase.'},
      {q:'Pour poser une question, la phrase se termine par un point d’{}.', a:['interrogation'], e:'Le point d’interrogation.'},
      {q:'Un demi, c’est aussi {}', a:['0,5','0.5'], e:'1/2 = 0,5.'}
    ]}
  ]},
  decimaux6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'0,7 se lit :', opts:['zéro sept','zéro virgule sept','sept dixièmes'], a:1, e:'On lit « zéro virgule sept ».'},
      {q:'Quel est le plus grand ?', opts:['0,25','0,5','0,75'], a:2, e:'0,75 > 0,5 > 0,25.'},
      {q:'1/2 = ', opts:['0,25','0,5','2'], a:1, e:'Un demi = 0,5.'},
      {q:'3/4 = ', opts:['0,75','0,34','0,43'], a:0, e:'Trois quarts = 0,75.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {q:'12,34 : le chiffre 3 est le chiffre des {}', a:['dixièmes'], e:'3 est le premier chiffre après la virgule : dixièmes.'},
      {q:'0,25 = un {}', a:['quart'], e:'Un quart = 0,25.'},
      {q:'Range : 0,5 {} 0,75 (signe < ou >)', a:['<'], e:'0,5 est plus petit que 0,75.'},
      {q:'Un dixième s’écrit {}', a:['0,1','0.1'], e:'1/10 = 0,1.'}
    ]}
  ]},
  tobe6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'I ___ a pupil.', opts:['am','is','are'], a:0, e:'I am.'},
      {q:'He ___ my brother.', opts:['am','is','are'], a:1, e:'He is.'},
      {q:'They ___ happy.', opts:['is','am','are'], a:2, e:'They are.'},
      {q:'___ you ready?', opts:['Is','Are','Am'], a:1, e:'Are you ready?'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {q:'She {} from London. (être)', a:['is'], e:'She is from London.'},
      {q:'We {} not tired. (être)', a:['are'], e:'We are not tired = we aren’t tired.'},
      {q:'Réponse courte : Yes, I {}', a:['am'], e:'Yes, I am.'},
      {q:'He isn’t = he {} not', a:['is'], e:'Contraction de is not.'}
    ]}
  ]},
  vivant6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Un être vivant :', opts:['respire et se nourrit','ne bouge jamais','ne grandit pas'], a:0, e:'Il naît, grandit, se nourrit, se reproduit, meurt.'},
      {q:'Dans « herbe → sauterelle → oiseau », l’oiseau est :', opts:['producteur','consommateur','décomposeur'], a:1, e:'Il mange la sauterelle : consommateur prédateur.'},
      {q:'L’herbe est un :', opts:['producteur','prédateur','consommateur'], a:0, e:'Les plantes produisent leur matière.'},
      {q:'Le vivant se caractérise par :', opts:['la reproduction','la rouille','le courant'], a:0, e:'Se reproduire est propre au vivant.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {q:'La chaîne alimentaire : herbe → sauterelle → {}', a:['oiseau'], e:'Le prédateur est souvent l’oiseau.'},
      {q:'Les {} produisent leur propre matière (plantes).', a:['producteurs'], e:'Producteurs = végétaux chlorophylliens.'},
      {q:'Un être vivant se {} pour grandir.', a:['nourrit'], e:'Se nourrir : besoin d’énergie.'},
      {q:'Naître, grandir, se reproduire puis {} : le cycle de la vie.', a:['mourir'], e:'Tout être vivant meurt.'}
    ]}
  ]},
  antiquite6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'La démocratie est née à :', opts:['Athènes','Rome','Paris'], a:0, e:'Athènes, Ve siècle av. J.-C.'},
      {q:'La bataille de Marathon oppose Grecs et :', opts:['Romains','Perses','Égyptiens'], a:1, e:'Les Perses, en 490 av. J.-C.'},
      {q:'La langue de Rome est :', opts:['le grec','le latin','l’italien'], a:1, e:'Le latin, ancêtre du français.'},
      {q:'Alésia (52 av. J.-C.) : César défait :', opts:['Vercingétorix','Cléopâtre','Hannibal'], a:0, e:'Vercingétorix, chef gaulois.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {q:'La démocratie athénienne : les {} votent les lois.', a:['citoyens'], e:'Citoyens : hommes libres nés de parents athéniens.'},
      {q:'L’Empire romain s’étend autour de la mer {}', a:['Méditerranée'], e:'« Mare nostrum », notre mer.'},
      {q:'La langue des Romains est le {}', a:['latin'], e:'Le latin.'},
      {q:'Vercingétorix se rend à {} à Alésia.', a:['César'], e:'Jules César, en 52 av. J.-C.'}
    ]}
  ]}
}
};
