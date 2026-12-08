window.DATA = {
subjects: [
  {id:'maths', name:'Mathématiques', color:'#f59e0b', ready:false},
  {id:'francais', name:'Français', color:'#6366f1', ready:true},
  {id:'anglais', name:'Anglais', color:'#10b981', ready:false},
  {id:'espagnol', name:'Espagnol', color:'#ef4444', ready:false},
  {id:'svt', name:'SVT', color:'#84cc16', ready:false},
  {id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:false}
],
modules: {
  francais: [
    {id:'discours', title:'Discours direct et indirect', desc:'Cours complet + transformations de phrases dans les deux sens', ic:'D', color:'#6366f1'},
    {id:'conjugaison', title:'Passé simple / imparfait', desc:'Quand utiliser quel temps, conjugaison, 3 séries d’exercices', ic:'T', color:'#8b5cf6'}
  ]
},
fiches: {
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
};