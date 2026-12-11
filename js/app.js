(function(){
var R5_VERSION = '2026-12-11.6';
window.R5_VERSION = R5_VERSION;
var PRONOUNS = ['je','tu','il/elle','nous','vous','ils/elles'];
var PROFILES_KEY = 'revi5-profiles-v1';
var ACTIVE_KEY = 'revi5-active-v1';
var MAXES = { 'fr.discours.ddi':10, 'fr.discours.idd':6, 'fr.discours.type':6, 'fr.conj.choix':6, 'fr.conj.fill':8, 'fr.trainer':22 };
var LEVEL_KEY = 'revi5-level-v1';
window.getLevel = function(){ try { return localStorage.getItem(LEVEL_KEY) || '5'; } catch(e){ return '5'; } };
window.setLevel = function(l){
  l = (l === '6' || l === '4' || l === '3' || l === 'cm2' || l === 'daron') ? l : '5';
  try { localStorage.setItem(LEVEL_KEY, l); } catch(e){}
  try { window.applyLevelData(); window.setBg(); window.updateLevelUI(); } catch(e){} location.hash = '#/'; route();
};
/* ---- Saison 2 : onglet teaser, sortie le 31-12-2026 ---- */
var S2_RELEASE = '2026-12-31T00:00:00';
window.saison2 = function(){
  if (Date.now() < new Date(S2_RELEASE).getTime()) {
    alert('Saison 2 arrive le 31 décembre 2026 ! Encore un peu de révisions avant le grand saut.');
    return;
  }
  alert('Saison 2 est lancée ! Ouvre l\'app pour découvrir la suite.');
};
(function(){
  try {
    var b = document.getElementById('saison2-btn');
    if (!b) return;
    var rel = new Date(S2_RELEASE).getTime();
    var update = function(){
      var d = Math.ceil((rel - Date.now()) / 86400000);
      if (d > 0) { b.textContent = 'Saison 2 · J-' + d; b.classList.add('s2-lock'); }
      else { b.textContent = 'Saison 2'; b.classList.remove('s2-lock'); }
    };
    update();
    setInterval(update, 3600000);
  } catch(e){}
})();
window.applyLevelData = function(){
  var l = window.getLevel();
  if(l === '4' && window.DATA4){ window.DATA5 = window.DATA; window.DATA = window.DATA4; }
  else if(l === '6' && window.DATA6){ window.DATA5 = window.DATA; window.DATA = window.DATA6; }
  else if(l === '3' && window.DATA3){ window.DATA5 = window.DATA; window.DATA = window.DATA3; }
  else if(l === 'daron' && window.DATAD){ window.DATA5 = window.DATA; window.DATA = window.DATAD; }
  else if(l === 'cm2' && window.DATACM2){ window.DATA5 = window.DATA; window.DATA = window.DATACM2; }
  else if(window.DATA5){ window.DATA = window.DATA5; }
};
window.applyLevelData();
/* ---- Fond d'ecran aleatoire : change a chaque chargement de page / changement de niveau ---- */
window.setBg = function(){
  var pool = window.BG_ALL ? window.BG_ALL() : [];
  if(!pool.length) return;
  var bg = pool[Math.floor(Math.random() * pool.length)];
  try {
    document.body.style.backgroundImage = 'linear-gradient(rgba(244,245,251,.20),rgba(244,245,251,.30)),url("' + bg + '")';
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center center';
    document.body.style.backgroundAttachment = 'fixed';
    document.body.style.backgroundRepeat = 'no-repeat';
  } catch(e){}
};
window.setBg();

/* ---- Révi Créatif : modules personnels (photo du cours -> fiche + exercices) ---- */
function creaModsKey(){ return 'revi5-custom-mods-v1-' + (getActiveId() || 'invite'); }
window.loadCustomMods = function(){
  try {
    if(!getActiveProfile()) return;
    if(!window.DATA.modules.mesrevis) window.DATA.modules.mesrevis = [];
    var raw = localStorage.getItem(creaModsKey());
    if(!raw) return;
    var mods = JSON.parse(raw);
    if(!mods || !mods.length) return;
    for(var i=0;i<mods.length;i++){
      var m = mods[i];
      m.lists = creaNormalize(m.lists || []);
      if(!m.lists.length) continue;
      window.DATA.modules.mesrevis.push({id:m.id, title: creaText(m.title), desc: creaText(m.desc), ic: m.ic || '📸', color:'#ec4899'});
      var fichesS = [];
      for(var fi=0; fi<(m.fiche || []).length; fi++) fichesS.push(creaSan(m.fiche[fi]));
      window.DATA.fiches[m.id] = fichesS;
      window.DATA.lessons[m.id] = fichesS;
      window.DATA.generic[m.id] = { lists: m.lists };
    }
  } catch(e){}
};
window.loadCustomMods();
function $(id){ return document.getElementById(id); }
function app(){ return $('app'); }
function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function norm(s){
  return (s||'').toLowerCase()
    .replace(/clés\b/g, 'clefs')
    .replace(/^(le |la |les |l |un |une |des |du |d )/, '')
    .replace(/[\u2019\u2018]/g, "'")
    .replace(/^l'/, '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u00AB\u00BB\u201C\u201D\"'?!.,;:\u2013\u2014-]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function looseEq(v, ref){ var a = norm(v), b = norm(ref); if(!a || !b) return false; if(a === b) return true; var x = a.replace(/(es|e|s)$/, ''), y = b.replace(/(es|e|s)$/, ''); return x === y && x.length >= 4; }
function match(v, item){
  var n = norm(v);
  if(!n) return false;
  var pool = [];
  if(Array.isArray(item.a)){ pool = pool.concat(item.a); } else { pool.push(item.a); }
  var alts = item.alts || [];
  pool = pool.concat(alts);
  var i;
  for(i=0;i<pool.length;i++){ if(n === norm(pool[i])) return true; }
  for(i=0;i<pool.length;i++){ if(looseEq(n, pool[i])) return true; }
  return false;
}
/* ---------- profils ---------- */
function loadProfiles(){ try { return JSON.parse(localStorage.getItem(PROFILES_KEY)) || []; } catch(e){ return []; } }
function saveProfiles(l){ try { localStorage.setItem(PROFILES_KEY, JSON.stringify(l)); } catch(e){} }
function getActiveId(){ try { return localStorage.getItem(ACTIVE_KEY) || ''; } catch(e){ return ''; } }
function setActive(id){ try { localStorage.setItem(ACTIVE_KEY, id); } catch(e){} }
function getActiveProfile(){
  var id = getActiveId();
  if(!id || id === 'invite') return null;
  var l = loadProfiles();
  for(var i=0;i<l.length;i++){ if(String(l[i].id) === id) return l[i]; }
  return null;
}
function genCode(){
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', c = '';
  for(var i=0;i<4;i++) c += chars.charAt(Math.floor(Math.random()*chars.length));
  return 'R5-' + c;
}
var DEFAULT_PIN = 'R56667';
var ALT_PINS = []; // R5-6677 : code Mode Daron uniquement, jamais accepté comme code parental
function normPin(p){ return String(p||'').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
function hashPin(p){ p = String(p||''); var h = 5381; for(var i=0;i<p.length;i++){ h = ((h << 5) + h + p.charCodeAt(i)) >>> 0; } return h.toString(16); }
function getPin(){
  var v = null;
  try { v = localStorage.getItem('revi5-pin'); } catch(e){}
  if(v && /^[0-9a-f]+$/.test(v)) return v;
  if(v){ try { localStorage.setItem('revi5-pin', hashPin(normPin(v))); } catch(e){} return hashPin(normPin(v)); }
  return hashPin(normPin(DEFAULT_PIN));
}
function setPin(p){ try { localStorage.setItem('revi5-pin', hashPin(normPin(p))); } catch(e){} }
window.askPin = function(onDone, creating){
  var pin = getPin();
  if(!pin){
    var p1 = prompt('Aucun code parental n\u2019est défini. Choisis un code à 4 chiffres (il protégera la création et la suppression des profils) :');
    if(!p1 || p1.length < 4){ onDone(false, 'Code trop court : 4 chiffres minimum.'); return; }
    var p2 = prompt('Confirme le code parental :');
    if(normPin(p1) !== normPin(p2)){ onDone(false, 'Les deux codes ne correspondent pas.'); return; }
    setPin(normPin(p1));
    onDone(true, '');
    return;
  }
  var tried = prompt('Entre le code parental :');
  if(tried === null){ onDone(false, 'Annulé.'); return; }
  var n = normPin(tried);
  var hh = hashPin(n), okPin = (hh === pin) || ALT_PINS.some(function(x){ return hashPin(normPin(x)) === hh; });
  if(okPin){ onDone(true, ''); }
  else { onDone(false, 'Code parental incorrect.'); }
};
function pkey(){ return 'revi5-progress-' + (getActiveId() || 'invite'); }
function avatarHtml(p, size){
  if(p && p.photo) return '<img class="avatar" src="' + p.photo + '" alt="" style="width:' + size + 'px;height:' + size + 'px">';
  var n = p ? esc(p.name.charAt(0).toUpperCase()) : '?';
  return '<span class="avatar av-txt" style="width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size*0.45) + 'px;line-height:' + size + 'px">' + n + '</span>';
}
function refreshChip(){
  var chip = document.getElementById('prof-chip');
  if(!chip) return;
  var p = getActiveProfile();
  if(p){ chip.innerHTML = avatarHtml(p, 26) + '<span>' + esc(p.name) + '</span>'; }
  else if(getActiveId() === 'invite'){ chip.innerHTML = '<span class="avatar av-txt" style="width:26px;height:26px;line-height:26px;font-size:12px">G</span><span>Invité</span>'; }
  else { chip.innerHTML = '<span class="avatar av-txt" style="width:26px;height:26px;line-height:26px;font-size:16px">+</span><span>Profil</span>'; }
}
/* ---------- points (par profil) ---------- */
function loadScore(){ try { return JSON.parse(localStorage.getItem(pkey())) || {}; } catch(e){ return {}; } }
function saveScore(s){ try { localStorage.setItem(pkey(), JSON.stringify(s)); } catch(e){} }
function addPoint(id, val){
  var s = loadScore();
  if(!s[id]){
    var before = countPoints('');
    s[id] = val || 1; saveScore(s);
    window.levelUpToast(before);
    return true;
  }
  return false;
}
function countPoints(prefix){
  var s = loadScore(), n = 0;
  for(var k in s){ if(k.indexOf(prefix) === 0) n += s[k]; }
  return n;
}
function moduleMax(subj, modId){
  if(window.DATA.generic && window.DATA.generic[modId]){
    var L = window.DATA.generic[modId].lists, t = 0;
    for(var i=0;i<L.length;i++) t += L[i].items.length;
    return t;
  }
  if(modId === 'discours') return 22;
  if(modId === 'conjugaison') return 36;
  return 0;
}
function totalMax(){
  var t = 0, Ms = window.DATA.modules;
  for(var s in Ms){ var arr = Ms[s]; for(var i=0;i<arr.length;i++) t += moduleMax(s, arr[i].id); }
  return t;
}
function noteGlobale(){
  var pts = countPoints('');
  var total = totalMax();
  var note = Math.min(20, Math.round(pts / total * 20 * 2) / 2);
  return { pts: pts, total: total, note: note, minutes: Math.min(pts, 120) };
}
/* ---------- niveaux d’expérience (style Pokémon) ---------- */
var RANKS = [
  {n:1,  t:'Œuf',        e:'🥚'},
  {n:3,  t:'Jeune',      e:'🌱'},
  {n:4,  t:'Bronze',     e:'🥉'},
  {n:5,  t:'Argent',     e:'🥈'},
  {n:6,  t:'Or',         e:'🥇'},
  {n:7,  t:'Cristal',    e:'💎'},
  {n:8,  t:'Élite',      e:'⭐'},
  {n:9,  t:'Champion',   e:'🏟️'},
  {n:10, t:'Maître',     e:'🏆'},
  {n:11, t:'Légende',    e:'🐉'}
];
function xpForLevel(n){ return Math.ceil(Math.pow(Math.max(0, n - 1), 3) / 3); }
function levelInfo(pts){
  var lvl = 1;
  while (lvl < 12 && pts >= xpForLevel(lvl + 1)) lvl++;
  var rank = RANKS[RANKS.length - 1];
  for (var i = 0; i < RANKS.length; i++){ if (lvl <= RANKS[i].n){ rank = RANKS[i]; break; } }
  var cur = xpForLevel(lvl), next = lvl < 12 ? xpForLevel(lvl + 1) : null;
  var pct = next ? Math.min(100, Math.round((pts - cur) / (next - cur) * 100)) : 100;
  return { level: lvl, rank: rank, xp: pts, cur: cur, next: next, pct: pct };
}
function xpBarHtml(pts){
  var L = levelInfo(pts);
  var label = L.next
    ? 'Niveau ' + L.level + ' — ' + L.xp + ' / ' + L.next + ' XP (encore ' + Math.max(0, L.next - L.xp) + ' XP pour le niveau ' + (L.level + 1) + ')'
    : 'Niveau ' + L.level + ' — NIVEAU MAXIMUM atteint !';
  return '<div class="xpline"><span class="rank">' + L.rank.e + ' Niv. ' + L.level + '</span><span class="rankt">' + L.rank.t + '</span></div>' +
    '<div class="xpbar" title="' + L.xp + ' XP"><span style="width:' + L.pct + '%"></span></div>' +
    '<p class="s" style="margin:.2rem 0 0">' + label + '</p>';
}
window.levelUpToast = function(oldPts){
  var before = levelInfo(oldPts), after = levelInfo(oldPts + 1);
  if (after.level <= before.level) return;
  var d = document.createElement('div');
  d.className = 'lvlup';
  d.innerHTML = '<div>' + after.rank.e + '</div><b>NIVEAU SUPÉRIEUR !</b><br>Tu passes niveau ' + after.level + '<br><span class="rankt">' + after.rank.t + '</span>';
  document.body.appendChild(d);
  setTimeout(function(){ if (d.parentNode) d.parentNode.removeChild(d); }, 4000);
};
/* ---------- easter egg : question bonus doublement comptee, une seule tentative par question ---------- */
var eggOpen = false;
function actionsKey(){ return 'revi5-actions-' + (getActiveId() || 'invite'); }
function eggTriedKey(){ return 'revi5-eggtried-' + (getActiveId() || 'invite'); }
function loadEggTried(){
  try { var v = JSON.parse(localStorage.getItem(eggTriedKey()) || '[]'); return Array.isArray(v) ? v : []; } catch(e){ return []; }
}
function markEggTried(id){
  var t = loadEggTried();
  if (t.indexOf(id) < 0){
    t.push(id);
    try { localStorage.setItem(eggTriedKey(), JSON.stringify(t)); } catch(e){}
  }
}
function eggTried(id){ return loadEggTried().indexOf(id) >= 0; }
window.bumpAction = function(){
  try { localStorage.setItem(actionsKey(), String(parseInt(localStorage.getItem(actionsKey()) || '0', 10) + 1)); } catch(e){}
};
function eggAnyLeft(){
  var pool = window.DATA.eggs || [];
  for (var k = 0; k < pool.length; k++) if (!eggTried('egg.' + k)) return true;
  return false;
}
window.goAdvent = function(){
  var q = document.getElementById('daily-quest');
  if (q && q.scrollIntoView) q.scrollIntoView({behavior:'smooth'});
  else alert('Fenêtre déjà ouverte aujourd’hui — reviens demain à 7h !');
};
window.openEgg = function(){
  if (eggOpen) return;
  if (eggAnyLeft()) window.showEgg();
  else alert('Tous les Easter Eggs ont déjà été joués — une seule tentative par question !');
};
window.showEgg = function(){
  var pool = window.DATA.eggs || [];
  var free = [];
  for (var k = 0; k < pool.length; k++) if (!eggTried('egg.' + k)) free.push(k);
  if (!free.length) return;
  eggOpen = true;
  var i = free[Math.floor(Math.random() * free.length)];
  var it = pool[i];
  var d = document.createElement('div');
  d.className = 'lvlup egg';
  d.id = 'egg-overlay';
  var h = '<div>🥚</div><b>EASTER EGG !</b><br>Question bonus maths — points comptés <u>double</u> !<br><span class="rankt eggq">' + it.q + '</span><br><div class="eggopts">';
  for (var o = 0; o < it.opts.length; o++) h += '<button onclick="eggPick(' + i + ',' + o + ')">' + it.opts[o] + '</button>';
  h += '</div><span class="s eggfb" id="egg-fb"></span>';
  d.innerHTML = h;
  document.body.appendChild(d);
};
window.eggPick = function(i, o){
  var it = window.DATA.eggs[i];
  markEggTried('egg.' + i);
  var fb = $('egg-fb');
  var good = it.a === o;
  if (good) {
    addPoint('egg.' + i, 2);
    fb.innerHTML = 'Bravo ! +2 Révi points (+2 min de jeu)';
  } else {
    fb.innerHTML = 'Raté ! ' + it.e;
  }
  var ov = $('egg-overlay');
  if (ov) {
    var bs = ov.querySelectorAll('button');
    for (var b = 0; b < bs.length; b++) bs[b].disabled = true;
    setTimeout(function(){ if (ov.parentNode) ov.parentNode.removeChild(ov); eggOpen = false; route(); }, 2500);
  } else { eggOpen = false; }
};
/* ---------- certificat d'etudes ---------- */
function countEggs(){
  var s = loadScore(), n = 0;
  for(var k in s){ if(k.indexOf('egg.') === 0) n += 1; }
  return n;
}
/* ---------- Temps de jeu : minutes utilisables, points conserves ---------- */
function usedTimeKey(){ return 'revi5-time-used-' + (getActiveId() || 'invite'); }
function loadUsedMinutes(){ try { return parseInt(localStorage.getItem(usedTimeKey()) || '0', 10) || 0; } catch(e){ return 0; } }
function minutesLeft(){ return Math.max(0, Math.min(countPoints(''), 120) - loadUsedMinutes()); }
window.useMyTime = function(){
  var avail = minutesLeft();
  if (avail <= 0){ alert('Aucune minute à utiliser pour l\'instant : révise d\'abord pour gagner du temps de jeu !'); return; }
  var m;
  if (loadUsedMinutes() <= 0){
    m = Math.min(20, avail);
    if (!confirm('Première utilisation : valider ' + m + ' minutes de jeu ?')) return;
  } else {
    var t = prompt('Temps supplémentaire : combien de minutes utiliser ? (par tranches de 10, il te reste ' + avail + ' min)', '10');
    if (t === null) return;
    m = parseInt(t, 10);
    if (isNaN(m) || m <= 0 || m % 10 !== 0){ alert('Choisis un multiple de 10 minutes.'); return; }
    if (m > avail){ alert('Il ne te reste que ' + avail + ' min.'); return; }
  }
  var code = prompt('Entre le code parent pour valider les ' + m + ' minutes :');
  if (code === null) return;
  var nc = normPin(code); if (nc !== 'R56667'){ alert('Code parent incorrect : temps non validé.'); return; }
  try { localStorage.setItem(usedTimeKey(), String(loadUsedMinutes() + m)); } catch(e){}
  alert('🎉 ' + m + ' minutes de jeu validées ! Amuse-toi bien.');
  renderCertificate();
};
function renderCertificate(){
  var p = getActiveProfile();
  var g = noteGlobale();
  var L = levelInfo(g.pts);
  var eg = countEggs();
  var name = p ? p.name : 'Invité';
  var h = '<h1>Certificat d’Études</h1>' +
    '<section class="cert">' +
      '<div class="cert-head"><span class="cert-seal">🎓</span><div><b>ACADÉMIE RÉVI5</b><br><span class="s">Certificat de réussite — ' + frenchDate(todayStr()) + '</span></div></div>' +
      '<p class="cert-deco">✦ ✦ ✦</p>' +
      '<h2 class="cert-name">' + esc(name) + '</h2>' +
      '<p class="cert-sub">a suivi avec succès le programme de révisions de l’Académie, et il est honoré de ce certificat.</p>' +
      '<div class="cert-stats">' +
        '<div class="cstat"><b>' + g.pts + '</b><span>Révi points</span></div>' +
        '<div class="cstat"><b>' + L.rank.e + ' ' + L.rank.t + '</b><span>Niveau ' + L.level + '</span></div>' +
        '<div class="cstat"><b>' + minutesLeft() + ' min</b><span>Temps de jeu dispo</span></div>' +
        '<div class="cstat"><b>' + eg + ' 🥚</b><span>Easter Eggs trouvés</span></div>' +
      '</div>' +
      '<div class="cert-actions" style="text-align:center; margin:.8rem 0"><button class="btn" onclick="useMyTime()">🎮 Utiliser mon temps (' + minutesLeft() + ' min)</button></div>' +
      '<p class="cert-sign">Signature de l’Académie — <i>Révi</i></p>' +
    '</section>';
  document.getElementById('app').innerHTML = h;
}
/* ---------- Révi Créatif : photo du cours -> page personnelle ---------- */
function creaText(s){ s = String(s || ''); s = s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'"); return esc(s); }
function creaSan(str){ return String(str || '').replace(/<\s*script[\s\S]*?<\s*\/\s*script\s*>/gi, '').replace(/<\s*\/?\s*script[^>]*>/gi, '').replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '').replace(/javascript:/gi, ''); }
function creaNormalize(lists){
  var out = [];
  for(var li=0; li<lists.length; li++){
    var L = lists[li];
    if(!L || !L.items || !L.items.length) continue;
    var items = [];
    if(L.type === 'fill'){
      for(var k=0; k<L.items.length; k++){
        var it = L.items[k];
        var src = creaText(it.s || it.q || '').replace(/\{\s*\}/g, '{...}');
        var marks = src.match(/\{[^}]*\}/g) || [];
        if(!marks.length) continue;
        var ans = it.a;
        if(typeof ans === 'string') ans = [ans];
        if(!Array.isArray(ans) || !ans.length) continue;
        while(ans.length < marks.length) ans.push(ans[ans.length - 1]);
        items.push({ s: src, a: ans, e: creaText(it.e) });
      }
    } else if(L.type === 'choice'){
      for(var c=0; c<L.items.length; c++){
        var ct = L.items[c];
        if(!ct.q || !ct.opts || !ct.opts.length) continue;
        var ai = ct.a;
        if(typeof ai === 'string') ai = parseInt(ai, 10);
        if(typeof ai !== 'number' || ai < 0 || ai >= ct.opts.length) ai = 0;
        var optE = [];
        for(var oe=0; oe<ct.opts.length; oe++) optE.push(creaText(ct.opts[oe]));
        items.push({ q: creaText(ct.q), opts: optE, a: ai, e: creaText(ct.e) });
      }
    } else if(L.type === 'transform'){
      for(var t=0; t<L.items.length; t++){
        var tt = L.items[t];
        if(!tt.q || (!tt.a && !tt.alts)) continue;
        items.push({ q: creaText(tt.q), a: creaSan(tt.a || ''), alts: (tt.alts || []).map(creaSan), hint: creaText(tt.hint) });
      }
    }
    if(items.length) out.push({ type: L.type, title: creaText(L.title || 'Exercice'), items: items });
  }
  return out;
}
function creativData(){ try { return JSON.parse(localStorage.getItem(creaModsKey()) || '[]'); } catch(e){ return []; } }
function creativSave(list){ try { localStorage.setItem(creaModsKey(), JSON.stringify(list)); } catch(e){ alert('Stockage plein : supprime une ancienne révi.'); } }
window.creaKey = function(){
  var el = $('crea-key');
  if(!el) return;
  var v = (el.value || '').trim();
  if(!v) return;
  var st = $('crea-status');
  try { localStorage.setItem('revi5-api-key', v); }
  catch(e){
    st.className = 'fb bad show';
    st.innerHTML = 'Impossible d’enregistrer : le navigateur bloque le stockage (mode privé ?). Sors du mode privé et réessaie.';
    return;
  }
  st.className = 'fb info show';
  st.innerHTML = '⏳ Vérification de la clé…';
  fetch('https://api.mistral.ai/v1/models', { headers: { 'Authorization': 'Bearer ' + v } })
    .then(function(r){
      if(!r.ok) throw new Error('HTTP ' + r.status);
      st.className = 'fb ok show';
      st.innerHTML = '✅ Clé API enregistrée et validée sur cet appareil. Tu peux photographier ton cours !';
    })
    .catch(function(e){
      st.className = 'fb bad show';
      st.innerHTML = '❌ La clé a été refusée (' + String(e.message || e) + '). Vérifie-la sur console.mistral.ai (clés La Plateforme).';
    });
};
window.creaKeyForget = function(){
  if(!confirm('Effacer la clé API enregistrée ?')) return;
  try { localStorage.removeItem('revi5-api-key'); } catch(e){}
  renderCreatif();
};
window.creaPhotoChange = function(input){
  var f = input.files && input.files[0];
  if(!f) return;
  var rd = new FileReader();
  rd.onload = function(){
    var img = new Image();
    img.onload = function(){
      var max = 1100, sc = Math.min(1, max / Math.max(img.width, img.height));
      var cv = document.createElement('canvas');
      cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      window.__creaImg = cv.toDataURL('image/jpeg', 0.8);
      $('crea-preview').src = window.__creaImg;
      $('crea-preview').style.display = 'block';
    };
    img.src = String(rd.result);
  };
  rd.readAsDataURL(f);
};
window.analyzeCreatif = function(){
  var key = null;
  try { key = localStorage.getItem('revi5-api-key'); } catch(e){}
  if(!key){ $('crea-status').className = 'fb bad show'; $('crea-status').innerHTML = 'Configure d’abord la clé API (demande à un parent).'; return; }
  if(!window.__creaImg){ $('crea-status').className = 'fb bad show'; $('crea-status').innerHTML = 'Prends d’abord une photo de ton cours.'; return; }
  $('crea-status').className = 'fb info show'; $('crea-status').innerHTML = '⏳ Analyse de la photo en cours…';
  var prompt = 'Tu es un professeur. À partir de cette photo de cours ou d’exercice, crée une fiche de révision et des exercices. Réponds UNIQUEMENT avec un JSON valide, sans texte autour, au format exact : ' +
    '{"titre":"...","desc":"...","fiche":["<p>...</p>","<p>...</p>"],"lists":[' +
    '{"type":"choice","title":"Question de cours","items":[{"q":"...","opts":["...","...","..."],"a":0,"e":"explication"}]},' +
    '{"type":"fill","title":"À retenir","items":[{"q":"phrase avec un {} à compléter","a":["mot attendu"],"e":"explication"}]}]} ' +
    'Règles IMPÉRATIVES : fiche COURTE (3 à 5 lignes max, HTML <p>/<b>/<i> uniquement) ; ENSUITE obligatoirement une liste "choice" avec exactement 5 QCM (a = index 0/1/2 de la bonne réponse, 3 options) et une liste "fill" avec exactement 5 champs à trous (un seul {} par question, a = tableau de variantes acceptées) ; en français. La clé "lists" du JSON doit contenir les DEUX listes remplies. Ne réponds RIEN d’autre que le JSON.';
  fetch('https://api.mistral.ai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
    body: JSON.stringify({
      model: 'mistral-medium-latest',
      messages: [{ role: 'user', content: [
        { type: 'text', text: prompt },
        { type: 'image_url', image_url: window.__creaImg }
      ]}],
      temperature: 0.3,
      max_tokens: 4000
    })
  }).then(function(r){
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }).then(function(j){
    var txt = j.choices[0].message.content;
    var a = txt.indexOf('{'), b = txt.lastIndexOf('}');
    var data = JSON.parse(txt.slice(a, b + 1));
    data.lists = creaNormalize(data.lists || []);
    var saveMod = function(d){
      var list = creativData();
      list.push({ id: 'crea' + Date.now(), title: creaText(d.titre || 'Mon cours'), desc: creaText(d.desc || 'Fiche et exercices créés depuis une photo'), ic: '📸', fiche: (d.fiche || []).map(creaSan), lists: d.lists });
      creativSave(list);
      location.hash = '#/mesrevis';
      location.reload();
    };
    if(data.lists.length){ saveMod(data); return; }
    $('crea-status').innerHTML = '⏳ Cours lu. Génération des exercices…';
    var ficheTxt = (data.fiche || [txt.slice(0, 800)]).join('\n').replace(/<[^>]+>/g, ' ');
    fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
      body: JSON.stringify({
        model: 'mistral-medium-latest',
        messages: [{ role: 'user', content: 'Voici une fiche de cours. Crée des exercices de révision. Réponds UNIQUEMENT avec un JSON valide, sans texte autour, au format exact : ' +
          '{"lists":[{"type":"choice","title":"Question de cours","items":[{"q":"...","opts":["...","...","..."],"a":0,"e":"explication"}]},' +
          '{"type":"fill","title":"À retenir","items":[{"q":"phrase avec un {} à compléter","a":["mot attendu"],"e":"explication"}]}]} ' +
          'Règles IMPÉRATIVES : exactement 5 QCM (a = index de la bonne réponse, 3 options) et 5 champs à trous (un seul {} par question, a = tableau de variantes) ; en français ; basés sur ce cours.\n\nCours : ' + ficheTxt }],
        temperature: 0.4,
        max_tokens: 2500
      })
    }).then(function(r2){ if(!r2.ok) throw new Error('HTTP ' + r2.status); return r2.json(); })
    .then(function(j2){
      var t2 = j2.choices[0].message.content;
      var a2 = t2.indexOf('{'), b2 = t2.lastIndexOf('}');
      data.lists = creaNormalize(JSON.parse(t2.slice(a2, b2 + 1)).lists || []);
      if(!data.lists.length) throw new Error('pas d’exercices générés');
      saveMod(data);
    }).catch(function(e2){
      $('crea-status').className = 'fb bad show';
      $('crea-status').innerHTML = 'Échec de la génération des exercices : ' + String(e2.message || e2) + '. Réessaie.';
    });
  }).catch(function(e){
    $('crea-status').className = 'fb bad show';
    $('crea-status').innerHTML = 'Échec de l’analyse : ' + String(e.message || e) + '. Vérifie la clé API et ta connexion.';
  });
};
window.deleteCreativ = function(id){
  if(!confirm('Supprimer cette révi personnelle ?')) return;
  var list = creativData().filter(function(m){ return m.id !== id; });
  creativSave(list);
  renderCreatif();
};
function renderCreatif(){
  var key = null;
  try { key = localStorage.getItem('revi5-api-key'); } catch(e){}
  var mods = creativData();
  var h = '<h1>📸 Révi Créatif</h1>' +
    '<section class="exo"><h2>Photographie ton cours</h2>' +
    '<p class="s">Prends en photo une page de cours ou d’exercice : une fiche de révision et des exercices sur mesure sont créés automatiquement, dans la matière « Mes Révis ».</p>' +
    (key
      ? '<p class="fb ok show">✅ Clé API configurée sur cet appareil — pas besoin d’autre chose, photographie ton cours ! <button class="btn sec" onclick="creaKeyForget()">Modifier la clé</button></p>'
      : '<p class="fb bad show">Première utilisation : un parent entre une clé API Mistral (gratuite sur console.mistral.ai). Elle reste uniquement sur cet appareil.</p><div class="row"><input type="password" id="crea-key" placeholder="Clé API Mistral" style="flex:1" onchange="creaKey()"><button class="btn" onclick="creaKey()">Enregistrer</button></div>') +
    '<label class="btn">📷 Prendre une photo<input type="file" accept="image/*" capture="environment" style="display:none" onchange="creaPhotoChange(this)"></label>' +
    '<img id="crea-preview" class="crea-preview" alt="Photo du cours" style="display:none">' +
    '<div class="row" style="margin-top:.6rem"><button class="btn" onclick="analyzeCreatif()">✨ Créer mes révisions</button></div>' +
    '<div class="fb" id="crea-status"></div></section>';
  if(mods.length){
    h += '<section class="exo"><h2>Mes révis créées</h2>';
    for(var i=0;i<mods.length;i++){
      h += '<div class="prof-line"><span class="avatar av-txt" style="background:#ec4899;color:#fff">📸</span><div style="flex:1"><b>' + esc(mods[i].title) + '</b><br><span class="s">' + esc(mods[i].desc || '') + '</span></div>' +
        '<a class="btn sec" style="text-decoration:none" href="#/mesrevis/' + mods[i].id + '">Ouvrir</a> ' +
        '<button class="btn sec" onclick="deleteCreativ(\'' + mods[i].id + '\')">🗑</button></div>';
    }
    h += '</section>';
  }
  document.getElementById('app').innerHTML = h;
}
/* ---------- confidentialite ---------- */
function renderPrivacy(){
  var h = '<h1>Confidentialité</h1>' +
    '<section class="exo"><h2>Ce que Révi collecte</h2>' +
    '<p><b>Rien.</b> Révi ne possède ni serveur ni base de données : le prénom du profil, l’avatar, les scores, les Révi points et le calendrier de l’Avent sont stockés uniquement dans le stockage local de <b>ton propre appareil</b> (localStorage du navigateur).</p>' +
    '<p>Aucun cookie, aucun traceur, aucune statistique, aucune donnée envoyée à un tiers.</p></section>' +
    '<section class="exo"><h2>Qui peut voir mes données ?</h2>' +
    '<p>Seul cet appareil. Désinstaller le navigateur, vider les données de navigation ou utiliser la réinitialisation ci-dessous supprime tout, définitivement.</p>' +
    '<p>L’hébergement (GitHub Pages) ne reçoit aucune donnée personnelle de l’application ; il journalise uniquement les adresses IP des visites, en qualité d’hébergeur.</p></section>' +
    '<section class="exo"><h2>Réinitialiser mes données</h2>' +
    '<p>Efface profils, progression, points et réglages de cet appareil. Action irréversible.</p>' +
    '<button class="btn" onclick="wipeData()">Tout effacer</button></section>';
  document.getElementById('app').innerHTML = h;
}
window.wipeData = function(){
  if(!confirm('Effacer toutes tes données Révi sur cet appareil ? Action irréversible.')) return;
  try {
    var kill = [];
    for(var i=0;i<localStorage.length;i++){ var k = localStorage.key(i); if(k.indexOf('revi5-') === 0) kill.push(k); }
    for(var j=0;j<kill.length;j++) localStorage.removeItem(kill[j]);
  } catch(e){}
  location.hash = '#/';
  location.reload();
};
/* ---------- vues ---------- */
function renderProfiles(){
  var h = '<h1>Connexion</h1>';
  var act = getActiveProfile();
  var list = loadProfiles();
  h += '<p class="s" style="text-align:center">Connexions ce mois (cet appareil) : ' + (window.visitsThisMonth ? window.visitsThisMonth() : 0) + '</p>';
  if(act){
    var g = { pts: countPoints(''), total: totalMax() };
    h += '<section class="exo prof-card"><h2>Profil actif</h2>' +
      '<div class="prof-line">' + avatarHtml(act, 56) +
      '<div><b>' + esc(act.name) + '</b><br><span class="s">Code attribué : <b>' + esc(act.code) + '</b></span><br>' +
      '<span class="s">' + g.pts + ' / ' + g.total + ' points</span><br><span class="s">' + (function(){ var L = levelInfo(g.pts); return L.rank.e + ' Niveau ' + L.level + ' — ' + L.rank.t; })() + '</span>' +
      (act.fav && act.fav.length ? '<br><span class="s">Matières préférées : ' + obSubjNames(act.fav) + '</span>' : '') +
      (act.weak && act.weak.length ? '<br><span class="s">À travailler : ' + obSubjNames(act.weak) + '</span>' : '') +
      '</div></div>' +
      '<div class="row"><a class="btn" style="text-decoration:none" href="#/">Continuer</a>' +
      '<button class="btn sec" onclick="deleteProfile(\'' + act.id + '\')">Supprimer ce profil</button></div></section>';
  } else if(getActiveId() === 'invite'){
    h += '<section class="exo"><p>Mode invité actif. <a href="#" onclick="logoutProfile();return false">Créer un profil</a></p></section>';
  }
  h += '<p style="text-align:center; margin:.8rem 0 .3rem"><button class="btn" onclick="startOnboarding()" style="width:100%">Créer un profil</button></p>';
  h += '<p style="text-align:center; margin:.3rem 0 .6rem"><button class="btn" onclick="inviteMode()" style="width:100%">Continuer sans profil (mode invité)</button></p>';
  app().innerHTML = h;
  window.newCaptcha();
}
var capA = 0, capB = 0;
window.newCaptcha = function(){
  capA = 2 + Math.floor(Math.random()*8);
  capB = 2 + Math.floor(Math.random()*8);
  var q = $('pf-cap-q');
  if(q) q.innerHTML = 'Vérification « je suis un humain » : combien font <b>' + capA + ' + ' + capB + '</b> ?';
};
window.previewPhoto = function(input){
  if(!input.files || !input.files[0]) return;
  resizeImage(input.files[0], function(dataUrl){
    window._pfPhoto = dataUrl;
    $('pf-preview').innerHTML = '<img class="avatar" src="' + dataUrl + '" alt="" style="width:56px;height:56px">';
  });
};
function resizeImage(file, cb){
  var fr = new FileReader();
  fr.onload = function(){
    var img = new Image();
    img.onload = function(){
      var c = document.createElement('canvas');
      c.width = 160; c.height = 160;
      var ctx = c.getContext('2d');
      var s = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - s)/2, (img.height - s)/2, s, s, 0, 0, 160, 160);
      cb(c.toDataURL('image/jpeg', 0.8));
    };
    img.src = fr.result;
  };
  fr.readAsDataURL(file);
}
/* ---------- onboarding création de profil ---------- */
var OB = { step: 1, name: '', fav: ['', '', ''], weak: ['', ''] };
window.startOnboarding = function(){
  OB = { step: 1, name: '', fav: ['', '', ''], weak: ['', ''] };
  window._pfPhoto = '';
  renderOnboarding();
};
function obSubjNames(ids){
  var S = window.DATA.subjects, out = [];
  for(var i=0;i<ids.length;i++){
    if(!ids[i]) continue;
    var nm = ids[i];
    for(var j=0;j<S.length;j++){ if(S[j].id === ids[i]){ nm = S[j].name; break; } }
    if(out.indexOf(nm) === -1) out.push(nm);
  }
  return out.length ? out.join(', ') : '—';
}
function obDots(){
  var h = '<div class="row" style="justify-content:center; margin:.4rem 0">';
  for(var i=1;i<=3;i++) h += '<span style="width:28px;height:6px;border-radius:3px;background:' + (i <= OB.step ? 'var(--primary)' : '#e2e8f0') + '"></span>';
  return h + '</div>';
}
function obSubjectOptions(sel){
  var S = window.DATA.subjects;
  var h = '<option value="">— Choisir —</option>';
  for(var i=0;i<S.length;i++){
    if(!S[i].ready) continue;
    h += '<option value="' + S[i].id + '"' + (S[i].id === sel ? ' selected' : '') + '>' + esc(S[i].name) + '</option>';
  }
  return h;
}
function renderOnboarding(){
  var h = '<a class="back" href="#/profil">← Connexion</a><h1>Créer un profil</h1>' + obDots();
  if(OB.step === 1){
    h += '<section class="exo"><h2>Bienvenue ! Crée ton profil</h2>' +
      '<p class="s">Ton profil garde ta progression, tes Révi points et ton temps de jeu, sur cet appareil uniquement.</p>' +
      '<div class="prof-line" style="align-items:flex-start"><div id="pf-preview">' +
      '<span class="avatar av-txt" style="width:56px;height:56px;line-height:56px;font-size:24px">?</span></div>' +
      '<div style="flex:1">' +
      '<p><input type="text" id="pf-name" placeholder="Nom du profil" style="width:100%"></p>' +
      '<p><label class="btn sec" style="display:inline-block">Choisir une photo<input type="file" id="pf-file" accept="image/*" style="display:none" onchange="previewPhoto(this)"></label></p>' +
      '<p class="s" id="pf-cap-q"></p>' +
      '<p><input type="text" id="pf-cap-in" inputmode="numeric" placeholder="Ta réponse" style="width:100%"></p>' +
      '<p id="pf-msg" class="fb"></p>' +
      '</div></div>' +
      '<p style="text-align:center; margin-top:.6rem"><button class="btn" onclick="obNext()" style="width:100%">Continuer</button></p></section>';
  } else if(OB.step === 2){
    h += '<section class="exo"><h2>Quelles matières tu préfères ?</h2>' +
      '<p class="s">Choisis tes matières préférées. On les mettra en avant sur ton écran d’accueil.</p>';
    for(var i=0;i<3;i++){
      h += '<p><label class="s" style="font-weight:700; display:block; margin:.5rem 0 .25rem">Matière préférée n°' + (i+1) + '</label>' +
        '<select id="ob-fav' + i + '" style="width:100%">' + obSubjectOptions(OB.fav[i]) + '</select></p>';
    }
    h += '<p id="pf-msg" class="fb"></p>' +
      '<div class="row" style="margin-top:.6rem"><button class="btn sec" onclick="obBack()">Retour</button><button class="btn" onclick="obNext()" style="flex:1">Continuer</button></div></section>';
  } else {
    h += '<section class="exo"><h2>Tu veux progresser dans quoi ?</h2>' +
      '<p class="s">Choisis les matières où tu veux t’améliorer. Révi te proposera plus d’exercices dessus et suivra tes progrès.</p>';
    for(var w=0;w<2;w++){
      h += '<p><label class="s" style="font-weight:700; display:block; margin:.5rem 0 .25rem">À travailler n°' + (w+1) + '</label>' +
        '<select id="ob-weak' + w + '" style="width:100%">' + obSubjectOptions(OB.weak[w]) + '</select></p>';
    }
    h += '<p class="s" style="margin-top:.6rem">Dernière étape : le parent valide le profil avec son code.</p>' +
      '<p id="pf-msg" class="fb"></p>' +
      '<div class="row" style="margin-top:.6rem"><button class="btn sec" onclick="obBack()">Retour</button><button class="btn" onclick="obFinish()" style="flex:1">Créer mon profil</button></div></section>';
  }
  app().innerHTML = h;
  if(OB.step === 1) window.newCaptcha();
}
window.obNext = function(){
  var msg = $('pf-msg');
  if(OB.step === 1){
    var name = ($('pf-name').value || '').trim();
    if(!name){ msg.className = 'fb bad show'; msg.innerHTML = 'Choisis un nom.'; return; }
    var cap = parseInt($('pf-cap-in').value, 10);
    if(cap !== capA + capB){
      msg.className = 'fb bad show';
      msg.innerHTML = 'Vérification humaine ratée. Nouvelle question.';
      $('pf-cap-in').value = '';
      window.newCaptcha();
      return;
    }
    var l = loadProfiles();
    for(var i=0;i<l.length;i++){
      if(l[i].name.toLowerCase() === name.toLowerCase()){
        msg.className = 'fb bad show'; msg.innerHTML = 'Ce nom existe déjà.'; return;
      }
    }
    OB.name = name;
  } else if(OB.step === 2){
    OB.fav = [$('ob-fav0').value, $('ob-fav1').value, $('ob-fav2').value];
    var uniq = {}, n = 0;
    for(var f=0;f<3;f++){ if(OB.fav[f] && !uniq[OB.fav[f]]){ uniq[OB.fav[f]] = 1; n++; } }
    if(n === 0){ msg.className = 'fb bad show'; msg.innerHTML = 'Choisis au moins une matière préférée.'; return; }
  }
  OB.step++;
  renderOnboarding();
};
window.obBack = function(){ if(OB.step > 1) OB.step--; renderOnboarding(); };
window.obFinish = function(){
  OB.weak = [$('ob-weak0').value, $('ob-weak1').value];
  askPin(function(ok, err){
    var msg = $('pf-msg');
    if(!ok){ msg.className = 'fb bad show'; msg.innerHTML = err || 'Annulé.'; return; }
    var l = loadProfiles();
    var p = { id: String(Date.now()) + Math.floor(Math.random()*999), name: OB.name, photo: window._pfPhoto || '', code: genCode(), fav: OB.fav, weak: OB.weak, created: Date.now() };
    l.push(p);
    saveProfiles(l);
    setActive(p.id);
    window._pfPhoto = '';
    location.hash = '#/';
    route();
  });
};
window.deleteProfile = function(id){
  askPin(function(ok, err){
    if(!ok){ alert(err || 'Annulé.'); return; }
    reallyDeleteProfile(id);
  });
};
function reallyDeleteProfile(id){
  var l = loadProfiles();
  var out = [];
  for(var i=0;i<l.length;i++){ if(String(l[i].id) !== String(id)) out.push(l[i]); }
  saveProfiles(out);
  try {
    localStorage.removeItem('revi5-progress-' + id);
    localStorage.removeItem('revi5-actions-' + id);
    localStorage.removeItem('revi5-custom-mods-v1-' + id);
    localStorage.removeItem('revi5-photo-' + id);
  } catch(e){}
  if(getActiveId() === id) setActive('');
  refreshChip();
  route();
};
window.logoutProfile = function(){
  setActive('');
  refreshChip();
  route();
};
function adventNow(){ return new Date(Date.now() + 3600000 - 7 * 3600000); }
function todayStr(){
  var d = adventNow();
  return d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth()+1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2);
}
var MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
window.frenchDate = function(str){
  var p = String(str).split('-');
  return parseInt(p[2], 10) + ' ' + MOIS[parseInt(p[1], 10) - 1];
};
window.adventWindow = function(){
  var d = adventNow();
  var m = d.getUTCMonth() + 1, day = d.getUTCDate();
  return (m === 12 && day >= 1 && day <= 24) ? day : 0;
};
window.dailyIndex = function(){
  return Math.floor((Date.now() + 3600000 - 7 * 3600000) / 86400000) % window.DATA.daily.items.length;
};
window.adventLog = function(dateStr, idx, ok){
  try {
    var k = 'revi5-advent-' + (getActiveId() || 'invite');
    var log = {};
    try { log = JSON.parse(localStorage.getItem(k) || '{}'); } catch(e){}
    log[dateStr] = { i: idx, ok: ok ? 1 : 0, mod: (window.DATA.daily.items[idx] || {}).mod || '' };
    localStorage.setItem(k, JSON.stringify(log));
  } catch(e){}
};
window.adventDone = function(){
  try { return JSON.parse(localStorage.getItem('revi5-advent-' + (getActiveId() || 'invite')) || '{}'); } catch(e){ return {}; }
};
var MEDALS = [
  { n:'Œuf', ic:'\u{1F95A}', c:'#9ca3af', at:0 },
  { n:'Jeune', ic:'\u{1F331}', c:'#16a34a', at:1 },
  { n:'Bronze', ic:'\u{1F949}', c:'#b45309', at:9 },
  { n:'Argent', ic:'\u{1F948}', c:'#64748b', at:22 },
  { n:'Or', ic:'\u{1F947}', c:'#d97706', at:42 },
  { n:'Cristal', ic:'\u{1F48E}', c:'#0891b2', at:72 },
  { n:'Élite', ic:'\u{2B50}', c:'#7c3aed', at:115 },
  { n:'Champion', ic:'\u{1F3DF}', c:'#2563eb', at:171 },
  { n:'Maître', ic:'\u{1F3C6}', c:'#dc2626', at:243 },
  { n:'Légende', ic:'\u{1F409}', c:'#0f172a', at:444 }
];
function badgesHtml(pts){
  var cur = 0;
  for(var i=0;i<MEDALS.length;i++){ if(pts >= MEDALS[i].at) cur = i; }
  var h = '';
  for(var j=0;j<MEDALS.length;j++){
    var t = MEDALS[j], got = pts >= t.at;
    h += '<span class="medal' + (got ? ' got' : '') + (j === cur ? ' cur' : '') + '" style="--mc:' + t.c + '">' + t.ic + ' ' + t.n + '</span>';
  }
  var nx = MEDALS[cur + 1];
  h += '<span class="medal-next">' + (nx ? nx.ic + ' Prochaine : ' + nx.n + ' à ' + nx.at + ' Révi points' : '\u{1F409} Légende atteinte !') + '</span>';
  return h;
}
window.dailyPick = function(o){
  window.bumpAction();
  var it = window.DATA.daily.items[window.dailyIndex()];
  var wrap = $('daily-choice');
  var buttons = wrap.querySelectorAll('button');
  var good = it.a === o;
  for(var b=0;b<buttons.length;b++){ buttons[b].className = b === it.a ? 'good' : ''; }
  if(!good){ buttons[o].className += ' badpick'; }
  window.adventLog(todayStr(), window.dailyIndex(), good);
  var fb = $('daily-fb');
  fb.className = 'fb ' + (good ? 'ok' : 'bad');
  if(good){
    var isNew = addPoint('bonus' + getLevel() + '.' + todayStr(), window.DATA.daily.bonus);
    fb.innerHTML = isNew ? 'Bravo, fenêtre ouverte : +2 Révi points bonus ! Nouvelle fenêtre demain matin à 7h.' : 'Bonus déjà gagné aujourd’hui.';
  } else {
    for(var w=0;w<buttons.length;w++){ buttons[w].disabled = true; }
    fb.innerHTML = 'Raté, réponse figée — aucun point pour cette fenêtre. ' + it.e + ' Reviens demain à 7h !';
  }
  setTimeout(function(){ route(); }, 3500);
};
/* ---------- Mes Révis : page dédiée (plus une matière sur l'accueil) ---------- */
function renderMesRevis(){
  var h = '<h1 class="banner" style="--bc:#ec4899">MES RÉVIS 📸</h1>';
  var mods = window.DATA.modules.mesrevis || [];
  if(!mods.length){
    h += '<section class="exo"><p>Aucune révi créée pour l’instant. Prends une page de cours en photo depuis <a href="#/creatif">Révi Créatif</a> : Révi génère la fiche et les exercices automatiquement.</p></section>';
  } else {
    for(var i=0;i<mods.length;i++){
      var m = mods[i];
      h += '<a class="mod" href="#/mesrevis/' + m.id + '">' +
        '<span class="ic" style="background:#ec4899">📸</span>' +
        '<span><span class="mt">' + creaText(m.title) + '</span><br><span class="md">' + creaText(m.desc) + '</span></span></a>';
    }
  }
  app().innerHTML = h;
}
/* ---------- Mon quizz du jour : personnalisé avec les matières du profil ---------- */
window.mqDone = function(){ return !!loadScore()['monquizz' + getLevel() + '.' + todayStr()]; };
function mqPool(){
  var p = getActiveProfile(); if(!p) return [];
  var prefs = (p.fav || []).concat(p.weak || []);
  var seen = {}, subjs = [];
  for(var i=0;i<prefs.length;i++){ if(prefs[i] && !seen[prefs[i]]){ seen[prefs[i]] = 1; subjs.push(prefs[i]); } }
  var pool = [];
  for(var s=0;s<subjs.length;s++){
    var mods = window.DATA.modules[subjs[s]] || [];
    for(var m=0;m<mods.length;m++){
      var g = window.DATA.generic[mods[m].id]; if(!g) continue;
      for(var l=0;l<g.lists.length;l++){
        if(g.lists[l].type !== 'choice') continue;
        for(var q=0;q<g.lists[l].items.length;q++){
          var it = g.lists[l].items[q];
          if(it.q && it.opts && it.opts.length) pool.push({ it: it, weak: (p.weak || []).indexOf(subjs[s]) >= 0 });
        }
      }
    }
  }
  return pool;
}
function mqItems(){
  var pool = mqPool(); if(pool.length < 3) return [];
  var rnd = 5381, ds = todayStr() + getLevel();
  for(var i=0;i<ds.length;i++){ rnd = ((rnd << 5) + rnd + ds.charCodeAt(i)) >>> 0; }
  var weak = [], others = [];
  for(var w=0;w<pool.length;w++){ (pool[w].weak ? weak : others).push(pool[w]); }
  var out = [], guard = 0, n = Math.min(5, pool.length);
  while(out.length < n && guard < 600){
    guard++;
    var useWeak = weak.length && (out.length % 2 === 0);
    var src = useWeak ? weak : (others.length ? others : weak);
    rnd = (1103515245 * rnd + 12345) >>> 0;
    var c = src[rnd % src.length], dup = false;
    for(var d=0;d<out.length;d++){ if(out[d].it.q === c.it.q) dup = true; }
    if(!dup) out.push(c);
  }
  return out;
}
function renderMonQuizz(){
  var items = mqItems();
  var h = '<h1 class="banner">Mon quizz du jour</h1>';
  if(!items.length){
    h += '<section class="exo"><p>Il faut un profil avec des matières choisies pour avoir un quizz personnalisé. Va sur <a href="#/profil">Connexion</a> !</p></section>';
    app().innerHTML = h; return;
  }
  h += '<section class="exo"><p class="s">Questions piochées dans tes matières préférées et celles à travailler. Première bonne réponse du jour : +2 Révi points.</p></section>';
  for(var i=0;i<items.length;i++){
    var it = items[i].it;
    h += '<section class="exo"><p class="q">' + (i+1) + '. ' + esc(it.q) + '</p><div class="choice" id="mq-choice-' + i + '">';
    for(var o=0;o<it.opts.length;o++){
      h += '<button' + (window.mqDone() ? ' disabled' : '') + ' onclick="mqPick(' + i + ',' + o + ')">' + esc(it.opts[o]) + '</button>';
    }
    h += '</div><div class="fb" id="mq-fb-' + i + '"></div></section>';
  }
  app().innerHTML = h;
}
window.mqPick = function(i, o){
  window.bumpAction();
  var items = mqItems(), it = items[i] && items[i].it;
  if(!it) return;
  var wrap = $('mq-choice-' + i), buttons = wrap.querySelectorAll('button');
  for(var b=0;b<buttons.length;b++){ buttons[b].className = (b === it.a) ? 'good' : ''; buttons[b].disabled = true; }
  if(o !== it.a){ buttons[o].className += ' badpick'; }
  var fb = $('mq-fb-' + i);
  fb.className = 'fb ' + (o === it.a ? 'ok' : 'bad');
  fb.innerHTML = (o === it.a ? 'Bravo ! ' : 'Raté — ') + (it.e || '');
  if(o === it.a){
    var isNew = addPoint('monquizz' + getLevel() + '.' + todayStr(), 2);
    fb.innerHTML += isNew ? ' +2 Révi points !' : ' Points déjà gagnés aujourd’hui.';
  }
};
function home(){
  var g = noteGlobale();
  var pct = Math.round(g.pts / g.total * 100);
  var p = getActiveProfile();
  var h = '<section class="hero"><span class="hero-tag">SAISON 1 — NOUVELLES QUÊTES</span><h1>Bienvenue sur Révi</h1>' +
    '<p>Ta nouvelle appli de révisions !!<br>Choisis ta classe ici <svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" aria-hidden=\"true\" style=\"vertical-align:middle\"><circle cx=\"5\" cy=\"5\" r=\"2.2\" fill=\"#fff\"/><circle cx=\"5\" cy=\"12\" r=\"2.2\" fill=\"#fff\"/><circle cx=\"5\" cy=\"19\" r=\"2.2\" fill=\"#fff\"/><path d=\"M10.5 5h10M10.5 12h10M10.5 19h10\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg><br>1 bonne réponse = 1 min de temps de jeu gagné.</p></section>';
  var _pq = getActiveProfile();
  if(_pq && (((_pq.fav || []).filter(Boolean).length) || ((_pq.weak || []).filter(Boolean).length))){
    h += '<p style="text-align:center; margin:.6rem 0"><a class="btn" href="#/monquizz" style="display:inline-block; text-decoration:none; width:100%; background:#fff; color:var(--primary-dark); border:1.5px solid var(--primary)">🎯 Mon quizz du jour — tes matières' + (window.mqDone() ? ' (déjà gagné aujourd’hui)' : '') + '</a></p>';
  }
  h += '<section class="exo"><h2>Ma progression</h2>' +
    '<div class="pbar"><span style="width:' + pct + '%"></span></div>' +
    '<p class="score">' + g.pts + ' / ' + g.total + ' Révi points' +
    (g.pts ? ' — note globale : <b>' + g.note + ' / 20</b> — <b>' + minutesLeft() + ' min</b> de jeu utilisables' : ' — commence à réviser pour gagner du temps de jeu !') +
    '</p>' +
    '<div class="medals">' + badgesHtml(g.pts) + '</div>' + xpBarHtml(g.pts) +
    '<p style="font-size:.8rem; color:var(--muted); margin:.2rem 0 0">' + (function(){
    var det = [];
    var SS = window.DATA.subjects;
    for(var d=0; d<SS.length; d++){
      var sp = countPoints('g.' + SS[d].id + '.') + (SS[d].id === 'francais' ? countPoints('fr.') : 0);
      if(sp > 0) det.push(SS[d].name + ' : ' + sp);
    }
    return det.length ? 'Révi points par matière — ' + det.join(' · ') : 'Des points à gagner dans toutes les matières';
  })() + '</p></section>';
  var _now = new Date();
  var _adLog = window.adventDone ? window.adventDone() : null;
  var _advPlayed = !!loadScore()['bonus' + getLevel() + '.' + todayStr()] || (!!_adLog && !!_adLog[todayStr()]);
  var advOk = window.DATA.daily && ((_now.getHours() * 60 + _now.getMinutes()) >= 420) && !_advPlayed;
  h += '<div class="home-banner">';
  if (advOk) h += '<span class="adv-banner">🎁 Calendrier de l’Avent — fenêtre du jour <a href="#/" onclick="goAdvent(); return false">Y accéder</a></span>';
  if (eggAnyLeft()) h += '<span class="egg-banner">🐣 Easter Egg — question bonus surprise, points comptés double ! <a href="#/" onclick="openEgg(); return false">Tenter 🎯</a></span>';
  h += '</div>';
  if(window.DATA.daily){
    var dIt = window.DATA.daily.items[window.dailyIndex()];
    var dLog0 = window.adventDone();
    var dTried = dLog0 && dLog0[todayStr()];
    var dAlready = !!loadScore()['bonus' + getLevel() + '.' + todayStr()] || !!dTried;
    var aw = window.adventWindow();
    var dLog = window.adventDone();
    var dDone = 0; for(var dkk in dLog){ if(dLog[dkk].ok) dDone++; }
    if(!dAlready) h += '<section class="exo quest" id="daily-quest"><h2><span class="qnew">' + (aw ? 'AVENT !' : 'NOUVELLE QUÊTE !') + '</span>' + (aw ? 'Calendrier de l’Avent — fenêtre n°' + aw : 'Exercice du jour') + ' — ' + frenchDate(todayStr()) + ' — ' + dIt.mod + '</h2>' +
      '<p class="q">' + dIt.q + '</p><div class="choice" id="daily-choice">';
    for(var dq=0; dq<dIt.opts.length; dq++){
      h += '<button' + (dAlready ? ' disabled' : '') + ' onclick="dailyPick(' + dq + ')">' + dIt.opts[dq] + '</button>';
    }
    h += '</div><div class="' + (dAlready ? 'fb info show' : 'fb') + '" id="daily-fb">' + (dAlready ? (dTried && !dTried.ok ? 'Fenêtre jouée aujourd’hui — réponse figée, aucun point. Reviens demain à 7h !' : 'Fenêtre déjà ouverte aujourd’hui — reviens demain à 7h !') : '') + '</div>' +
      '<p style="font-size:.8rem; color:var(--muted)">Aujourd’hui : ' + frenchDate(todayStr()) + '. Nouvelle fenêtre chaque matin à 7h. Réponse juste : +2 Révi points bonus. Quêtes réussies : ' + dDone + '.</p></section>';
  }
  h += '<div class="grid">';
  var S = window.DATA.subjects;
  for(var i=0;i<S.length;i++){
    var s = S[i];
    h += '<a class="card" href="#/' + s.id + '">' +
      '<span class="bar" style="background:' + s.color + '"></span>' +
      '<span class="t">' + s.name + '</span>' +
      '<span class="s">' + (s.ready ? '<span class="badge on">' + window.DATA.modules[s.id].length + ' modules</span>' : '<span class="badge off">Bientôt</span>') + '</span></a>';
  }
  h += '</div>';
  app().innerHTML = h;
}
function subject(id){
  var S = window.DATA.subjects, subj = null;
  for(var i=0;i<S.length;i++){ if(S[i].id===id) subj=S[i]; }
  if(!subj){ home(); return; }
  var h = '<h1 class="banner" style="--bc:' + subj.color + '">' + subj.name.toUpperCase() + '</h1>';
  if(subj.ready && window.DATA.modules[id]){
    var M = window.DATA.modules[id];
    for(var j=0;j<M.length;j++){
      var m = M[j];
      var mx = moduleMax(id, m.id), got = 0;
      if(window.DATA.generic && window.DATA.generic[m.id]){
        var L = window.DATA.generic[m.id].lists;
        for(var li=0; li<L.length; li++){ for(var ii=0; ii<L[li].items.length; ii++){ if(loadScore()[genKey(id, m.id, li, ii)]) got++; } }
      }
      var frPts = 0;
      if(id === 'francais'){
        if(m.id === 'discours') frPts = countPoints('fr.discours.');
        else if(m.id === 'conjugaison') frPts = countPoints('fr.conj.') + countPoints('fr.trainer.');
      }
      if(!got && frPts) got = frPts;
      else if(frPts && got) got = got + frPts;
      var tot = mx || 1;
      var lab = got + '/' + tot + (got >= tot && tot > 1 ? ' — tout est fait !' : (got > 0 && got < tot ? '' : ''));
      h += '<a class="mod" href="#/' + id + '/' + m.id + '">' +
        '<span class="ic" style="background:' + m.color + '">' + m.ic + '</span>' +
        '<span><span class="mt">' + m.title + '</span><br><span class="md">' + m.desc + '</span></span>' +
        '<span class="mod-prog' + (got >= tot && mx > 1 ? ' done' : (got > 0 ? ' half' : '')) + '">' + lab + '</span></a>';
    }
  } else {
    h += '<div class="soon"><p><b>' + subj.name + '</b></p><p>Les modules de cette matière arrivent bientôt.</p></div>';
  }
  app().innerHTML = h;
}
var currentModule = null;
function modulePage(subj, modId){
  var M = window.DATA.modules[subj], m = null;
  for(var i=0;i<M.length;i++){ if(M[i].id===modId) m=M[i]; }
  if(!m){ home(); return; }
  currentModule = m;
  var max = moduleMax(subj, modId);
  var pts = countPoints('g.' + subj + '.' + modId + '.');
  if(subj === 'francais'){
    if(modId === 'discours') pts += countPoints('fr.discours.');
    else pts += countPoints('fr.conj.') + countPoints('fr.trainer.');
  }
  var h = '<a class="back" href="#/' + subj + '">← ' + m.title + '</a>' +
    '<h1 class="banner" style="--bc:' + m.color + '">' + m.title.toUpperCase() + '</h1>' +
    '<p class="score">' + pts + ' / ' + max + ' Révi points gagnés dans ce module</p>' +
    '<div class="tabs"><button id="tab-cours" class="act" onclick="showTab(\'cours\')">Cours</button>' +
    '<button id="tab-exos" onclick="showTab(\'exos\')">Exercices</button></div>' +
    '<div id="view-cours"></div><div id="view-exos" style="display:none"></div>';
  app().innerHTML = h;
  $('view-cours').innerHTML = '<section class="lesson">' +
    window.DATA.fiches[modId].join('') +
    '<details class="big"><summary>📖 Cours détaillé</summary><div>' +
    window.DATA.lessons[modId].join('') +
    '</div></details></section>';
  renderExos(subj, modId);
}
window.showTab = function(t){
  $('tab-cours').className = t==='cours' ? 'act' : '';
  $('tab-exos').className = t==='exos' ? 'act' : '';
  $('view-cours').style.display = t==='cours' ? 'block' : 'none';
  $('view-exos').style.display = t==='exos' ? 'block' : 'none';
};
function exoCard(title, inner){
  return '<section class="exo"><h2>' + title + '</h2>' + inner + '</section>';
}
function transformExo(key, title){
  var list = window.DATA.exos.discours[key];
  var h = '<p class="score" id="sc-' + key + '">0 / ' + list.length + ' réussies</p>';
  for(var i=0;i<list.length;i++){
    var it = list[i];
    h += '<div class="exo" style="box-shadow:none; border:1.5px solid #e2e8f0; margin:.5rem 0">' +
      '<p class="q">' + (i+1) + '. ' + it.q + '</p>' +
      '<div class="row"><input type="text" id="' + key + '-in-' + i + '" placeholder="Écris la phrase transformée">' +
      '<button class="btn" id="' + key + '-btn-' + i + '" onclick="checkTransform(\'' + key + '\',' + i + ')">Vérifier</button></div>' +
      '<div class="fb" id="' + key + '-fb-' + i + '"></div>' +
      '<p style="margin:.4rem 0 0"><button class="btn sec" onclick="revealTransform(\'' + key + '\',' + i + ')">Indice + correction</button></p></div>';
  }
  return exoCard(title, h);
}
window.checkTransform = function(key, i){
  window.bumpAction();
  var it = window.DATA.exos.discours[key][i];
  var v = $(key + '-in-' + i).value;
  var fb = $(key + '-fb-' + i);
  var ok = match(v, it);
  fb.className = 'fb ' + (ok ? 'ok' : 'bad');
  if(ok){
    var isNew = addPoint('fr.discours.' + key + '.' + i);
    fb.innerHTML = 'Bravo, c’est exactement ça !' + (isNew ? ' +1 Révi point (+1 min de jeu)' : '');
  } else if(norm(v)){
    fb.innerHTML = 'Raté, réponse figée. Vérifie : mots de liaison, pronoms, temps, indicateurs de temps et de lieu.';
  } else {
    fb.innerHTML = 'Écris la phrase transformée puis valide.';
    updateScore(key); return;
  }
  var inpT = $(key + '-in-' + i), btnT = $(key + '-btn-' + i);
  if(inpT) inpT.readOnly = true;
  if(btnT) btnT.disabled = true;
  updateScore(key);
};
window.revealTransform = function(key, i){
  var it = window.DATA.exos.discours[key][i];
  var fb = $(key + '-fb-' + i);
  fb.className = 'fb info';
  fb.innerHTML = '<b>Indice :</b> ' + it.hint + '<br><b>Correction :</b> ' + it.a;
  updateScore(key);
};
function typeExo(){
  var list = window.DATA.exos.discours.type;
  var h = '<p class="score" id="sc-type">0 / ' + list.length + ' réussies</p>' +
    '<p style="font-size:.85rem; color:var(--muted)">Direct, discours direct, le discours direct… toutes les façons de le dire sont acceptées.</p>';
  for(var i=0;i<list.length;i++){
    var it = list[i];
    h += '<div class="exo" style="box-shadow:none; border:1.5px solid #e2e8f0; margin:.5rem 0">' +
      '<p class="q">' + (i+1) + '. ' + it.s + '</p>' +
      '<div class="row"><input type="text" id="type-in-' + i + '" placeholder="direct ou indirect ?">' +
      '<button class="btn" id="type-btn-' + i + '" onclick="checkType(' + i + ')">Vérifier</button></div>' +
      '<div class="fb" id="type-fb-' + i + '"></div></div>';
  }
  return exoCard('Exercice 3 : direct ou indirect ?', h);
}
window.checkType = function(i){
  window.bumpAction();
  var it = window.DATA.exos.discours.type[i];
  var v = $('type-in-' + i).value;
  var fb = $('type-fb-' + i);
  var ok = match(v, it);
  fb.className = 'fb ' + (ok ? 'ok' : 'bad');
  if(ok){
    var isNew = addPoint('fr.discours.type.' + i);
    fb.innerHTML = 'Parfait ! ' + it.e + (isNew ? ' +1 Révi point (+1 min de jeu)' : '');
  } else if(norm(v)){
    fb.innerHTML = 'Raté, réponse figée. Réponse : <b>' + it.a + '</b><br><i>' + it.e + '</i>';
  } else {
    fb.innerHTML = 'Écris « direct » ou « indirect » puis valide.';
    updateScore('type'); return;
  }
  var inpC = $('type-in-' + i), btnC = $('type-btn-' + i);
  if(inpC) inpC.readOnly = true;
  if(btnC) btnC.disabled = true;
  updateScore('type');
};
function updateScore(key){
  var list = window.DATA.exos.discours[key], done = 0;
  for(var i=0;i<list.length;i++){
    var fb = $(key + '-fb-' + i);
    if(fb && fb.className.indexOf('ok') >= 0) done++;
  }
  $('sc-' + key).innerHTML = done + ' / ' + list.length + ' réussies' + (done===list.length ? ' — parfait !' : '');
}
function renderExos(subj, modId){
  if(window.DATA.generic && window.DATA.generic[modId]){ renderGenericExos(subj, modId); return; }
  var v = $('view-exos'), h = '';
  if(modId === 'discours'){
    h += transformExo('ddi', 'Exercice 1 : du discours direct au discours indirect');
    h += transformExo('idd', 'Exercice 2 : du discours indirect au discours direct');
    h += typeExo();
  }
  if(modId === 'conjugaison'){
    h += choiceExo();
    h += fillExo();
    h += trainerExo();
  }
  v.innerHTML = h;
  if(modId === 'conjugaison'){
    window.buildTrainer();
    var L = window.DATA.exos.conjugaison.fill;
    for(var z=0;z<L.length;z++){
      var hd = $('fill-inputs-' + z);
      var it = L[z];
      var segs = it.s.split(/\{[^}]*\}/);
      var marks = it.s.match(/\{[^}]*\}/g);
      var hh = '';
      for(var y=0;y<marks.length;y++){
        hh += '<div class="trainer-row"><span style="flex:1; font-size:.95rem">' + segs[y].trim() + '</span></div><div class="trainer-row"><span class="pn" style="width:auto">' + (marks[y].length > 2 ? '(' + marks[y].replace(/[{}]/g,'') + ')' : '') + '</span><input type="text" class="f-in" placeholder="verbe conjugué"></div>';
      }
      hh += '<div class="trainer-row"><span style="flex:1; font-size:.95rem">' + segs[segs.length-1].trim() + '</span></div>';
      hd.innerHTML = hh;
    }
  }
}
function choiceExo(){
  var list = window.DATA.exos.conjugaison.choix;
  var h = '<p class="score" id="sc-choix">0 / ' + list.length + ' réussies</p>';
  for(var i=0;i<list.length;i++){
    h += '<div class="exo" style="box-shadow:none; border:1.5px solid #e2e8f0; margin:.5rem 0">' +
      '<p class="q">' + (i+1) + '. ' + list[i].s + '</p>' +
      '<div class="choice"><button onclick="pickChoice(' + i + ',\'imparfait\')">Imparfait</button>' +
      '<button onclick="pickChoice(' + i + ',\'passé simple\')">Passé simple</button></div>' +
      '<div class="expl" id="expl-' + i + '"></div></div>';
  }
  return exoCard('Exercice 1 : imparfait ou passé simple ?', h);
}
window.pickChoice = function(i, t){
  var it = window.DATA.exos.conjugaison.choix[i];
  var exo = $('expl-' + i).parentNode;
  var buttons = exo.querySelectorAll('.choice button');
  var good = it.t === t;
  buttons[0].className = it.t === 'imparfait' ? 'good' : '';
  buttons[1].className = it.t === 'passé simple' ? 'good' : '';
  if(!good){ buttons[t==='imparfait'?0:1].className += ' badpick'; }
  var ex = $('expl-' + i);
  ex.className = 'expl show';
  var gained = '';
  if(good){
    var isNew = addPoint('fr.conj.choix.' + i);
    gained = isNew ? ' +1 Révi point (+1 min de jeu)' : '';
  }
  ex.innerHTML = (good ? '<b>Correct !</b> ' : '<b>Raté.</b> ') + it.e + gained;
  var done = 0, all = window.DATA.exos.conjugaison.choix;
  for(var k=0;k<all.length;k++){
    var e = $('expl-' + k);
    if(e && e.className.indexOf('show')>=0 && e.innerHTML.indexOf('Correct')>=0) done++;
  }
  $('sc-choix').innerHTML = done + ' / ' + all.length + ' réussies' + (done===all.length ? ' — parfait !' : '');
};
function fillExo(){
  var list = window.DATA.exos.conjugaison.fill;
  var h = '<p class="score" id="sc-fill">0 / ' + list.length + ' phrases réussies</p>' +
    '<p style="font-size:.85rem; color:var(--muted)">Conjugue le verbe entre parenthèses au temps qui convient (imparfait ou passé simple).</p>';
  for(var i=0;i<list.length;i++){
    var it = list[i];
    h += '<div class="exo" style="box-shadow:none; border:1.5px solid #e2e8f0; margin:.5rem 0">' +
      '<p class="q">' + (i+1) + '. ' + it.s.replace(/\{([^}]*)\}/g, function(m, g){ return g ? '… (<i>' + g + '</i>)' : '…'; }) + '</p>' +
      '<div id="fill-inputs-' + i + '"></div>' +
      '<div class="row" style="margin-top:.5rem"><button class="btn" id="fill-btn-' + i + '" onclick="checkFill(' + i + ')">Vérifier</button></div>' +
      '<div class="fb" id="fill-fb-' + i + '"></div></div>';
  }
  return exoCard('Exercice 2 : conjugue au bon temps', h);
}
window.checkFill = function(i){
  window.bumpAction();
  var it = window.DATA.exos.conjugaison.fill[i];
  var holder = $('fill-inputs-' + i);
  var inputs = holder.querySelectorAll('.f-in');
  var allOk = true, details = '';
  for(var n=0;n<inputs.length;n++){
    var ok = norm(inputs[n].value) === norm(it.a[n]);
    inputs[n].style.borderColor = ok ? 'var(--ok)' : 'var(--bad)';
    if(!ok){ details += '<br>Réponse ' + (n+1) + ' : <b>' + it.a[n] + '</b>'; allOk = false; }
  }
  var fb = $('fill-fb-' + i);
  fb.className = 'fb ' + (allOk ? 'ok' : 'bad');
  if(allOk){
    var isNew = addPoint('fr.conj.fill.' + i);
    var btnOk = $('fill-btn-' + i);
    if(btnOk) btnOk.disabled = true;
    for(var q2=0;q2<inputs.length;q2++){ inputs[q2].readOnly = true; }
    fb.innerHTML = 'Parfait ! ' + it.e + (isNew ? ' +1 Révi point (+1 min de jeu)' : '');
  } else {
    var anyVal = false;
    for(var z=0;z<inputs.length;z++){ if(norm(inputs[z].value)) anyVal = true; }
    if(anyVal){
      var btnF = $('fill-btn-' + i);
      if(btnF) btnF.disabled = true;
      for(var y=0;y<inputs.length;y++){ inputs[y].readOnly = true; }
      fb.innerHTML = 'Raté, réponse figée.' + details + '<br><i>' + it.e + '</i>';
    } else {
      fb.innerHTML = 'Remplis les champs puis valide.';
    }
  }
  var done = 0, L = window.DATA.exos.conjugaison.fill;
  for(var q=0;q<L.length;q++){
    var f = $('fill-fb-' + q);
    if(f && f.className.indexOf('ok')>=0) done++;
  }
  $('sc-fill').innerHTML = done + ' / ' + L.length + ' phrases réussies' + (done===L.length ? ' — parfait !' : '');
};
function trainerExo(){
  var verbs = Object.keys(window.DATA.exos.conjugaison.verbs['imparfait']);
  var opt = '';
  for(var i=0;i<verbs.length;i++){ opt += '<option>' + verbs[i] + '</option>'; }
  return exoCard('Exercice 3 : entraîneur de conjugaison',
    '<p style="font-size:.85rem; color:var(--muted)">Choisis un verbe et un temps, puis écris les six formes. Un tableau sans faute = 1 point (chaque tableau ne compte qu\u2019une fois).</p>' +
    '<div class="row" style="margin:.4rem 0"><select id="tr-verb">' + opt + '</select>' +
    '<select id="tr-tense"><option>imparfait</option><option>passe simple</option></select>' +
    '<button class="btn" onclick="buildTrainer()">Charger</button></div>' +
    '<div id="tr-grid"></div>' +
    '<div class="row" style="margin-top:.6rem"><button class="btn" onclick="checkTrainer()">Vérifier</button>' +
    '<button class="btn sec" onclick="showTrainerAnswers()">Voir le tableau</button></div>' +
    '<div class="fb" id="tr-fb"></div>');
}
window.buildTrainer = function(){
  var g = $('tr-grid'); if(!g) return;
  var h = '';
  for(var i=0;i<6;i++){
    h += '<div class="trainer-row"><span class="pn">' + PRONOUNS[i] + '</span>' +
      '<input type="text" class="tr-in" data-i="' + i + '" autocapitalize="off"></div>';
  }
  g.innerHTML = h;
  $('tr-fb').className = 'fb';
};
window.checkTrainer = function(){
  var verb = $('tr-verb').value, tense = $('tr-tense').value;
  var forms = window.DATA.exos.conjugaison.verbs[tense][verb];
  var inputs = document.querySelectorAll('.tr-in');
  var ok = 0;
  for(var i=0;i<6;i++){
    var good = norm(inputs[i].value) === norm(forms[i]);
    inputs[i].style.borderColor = good ? 'var(--ok)' : 'var(--bad)';
    if(good) ok++;
  }
  var fb = $('tr-fb');
  if(ok===6){
    var isNew = addPoint('fr.trainer.' + tense + '.' + verb);
    fb.className = 'fb ok';
    fb.innerHTML = 'Sans faute, bravo !' + (isNew ? ' +1 Révi point (+1 min de jeu)' : ' (point déjà gagné sur ce tableau)');
  } else {
    fb.className = 'fb bad';
    fb.innerHTML = ok + ' / 6 formes correctes. Les encadrées en rouge sont à revoir.';
  }
};
window.showTrainerAnswers = function(){
  var verb = $('tr-verb').value, tense = $('tr-tense').value;
  var forms = window.DATA.exos.conjugaison.verbs[tense][verb];
  var fb = $('tr-fb');
  fb.className = 'fb info';
  var h = tense.charAt(0).toUpperCase() + tense.slice(1) + ' du verbe <b>' + verb + '</b> :<br>';
  for(var i=0;i<6;i++){ h += PRONOUNS[i] + ' <b>' + forms[i] + '</b><br>'; }
  fb.innerHTML = h;
};
function renderGenericExos(subj, modId){
  var lists = window.DATA.generic[modId].lists;
  var _RANK = { choice: 0, fill: 1, transform: 2 };
  var order = [];
  for(var oi=0; oi<lists.length; oi++) order.push({ li: oi, L: lists[oi] });
  order.sort(function(x, y){ return (_RANK[x.L.type] !== undefined ? _RANK[x.L.type] : 3) - (_RANK[y.L.type] !== undefined ? _RANK[y.L.type] : 3); });
  var v = $('view-exos'), h = '';
  for(var d=0; d<order.length; d++){
    var li = order[d].li, L = order[d].L;
    h += exoCard(L.title, '<p class="score" id="gsc-' + li + '">0 / ' + L.items.length + ' réussies</p>' + genItems(subj, modId, li, L));
  }
  v.innerHTML = h;
  for(var f=0; f<lists.length; f++){
    if(lists[f].type === 'fill') genBuildFillInputs(modId, f);
  }
  var sc = loadScore();
  for(var a=0; a<lists.length; a++){
    for(var b=0; b<lists[a].items.length; b++){
      if(sc[genKey(subj, modId, a, b)]) window.genLock(subj, modId, a, b);
    }
  }
}
function genItems(subj, modId, li, L){
  var h = '';
  for(var i=0;i<L.items.length;i++){
    var it = L.items[i];
    h += '<div class="exo" style="box-shadow:none; border:1.5px solid #e2e8f0; margin:.5rem 0">';
    if(L.type === 'transform'){
      h += '<p class="q">' + (i+1) + '. ' + it.q + '</p>' +
        '<div class="row"><input type="text" id="gin-' + li + '-' + i + '" placeholder="Ta réponse">' +
        '<button class="btn" id="gbtn-' + li + '-' + i + '" onclick="checkGenTransform(\'' + subj + '\',\'' + modId + '\',' + li + ',' + i + ')">Vérifier</button></div>' +
        '<div class="fb" id="gfb-' + li + '-' + i + '"></div>';
    } else if(L.type === 'choice'){
      h += '<p class="q">' + (i+1) + '. ' + it.q + '</p><div class="choice" id="gch-' + li + '-' + i + '">';
      for(var o=0;o<it.opts.length;o++){
        h += '<button onclick="checkGenChoice(\'' + subj + '\',\'' + modId + '\',' + li + ',' + i + ',' + o + ')">' + it.opts[o] + '</button>';
      }
      h += '</div><div class="expl" id="gex-' + li + '-' + i + '"></div>';
    } else {
      h += '<p class="q">' + (i+1) + '. ' + it.s.replace(/\{([^}]*)\}/g, function(m, g){ return g ? '… (<i>' + g + '</i>)' : '…'; }) + '</p>' +
        '<div id="gin-' + li + '-' + i + '"></div>' +
        '<div class="row" style="margin-top:.5rem"><button class="btn" id="gbtn-' + li + '-' + i + '" onclick="checkGenFill(\'' + subj + '\',\'' + modId + '\',' + li + ',' + i + ')">Vérifier</button></div>' +
        '<div class="fb" id="gfb-' + li + '-' + i + '"></div>';
    }
    h += '</div>';
  }
  return h;
}
function genBuildFillInputs(modId, li){
  var L = window.DATA.generic[modId].lists[li];
  for(var i=0;i<L.items.length;i++){
    var it = L.items[i];
    var holder = $('gin-' + li + '-' + i);
    if(!holder || holder.hasChildNodes()) continue;
    var segs = it.s.split(/\{[^}]*\}/);
    var marks = it.s.match(/\{[^}]*\}/g);
    var hh = '';
    for(var y=0;y<marks.length;y++){
      hh += '<div class="trainer-row"><span style="flex:1; font-size:.95rem">' + segs[y].trim() + '</span></div>' +
        '<div class="trainer-row"><span class="pn" style="width:auto">' + (marks[y].length > 2 ? '(' + marks[y].replace(/[{}]/g,'') + ')' : '') + '</span>' +
        '<input type="text" class="gf-in" placeholder="ta réponse"></div>';
    }
    hh += '<div class="trainer-row"><span style="flex:1; font-size:.95rem">' + segs[segs.length-1].trim() + '</span></div>';
    holder.innerHTML = hh;
  }
}
function genKey(subj, modId, li, i){ return 'g.' + subj + '.' + modId + '.' + li + '.' + i; }
window.genLock = function(subj, modId, li, i){
  var it = window.DATA.generic[modId].lists[li].items[i];
  var btn = $('gbtn-' + li + '-' + i);
  if(btn) btn.disabled = true;
  var inp = $('gin-' + li + '-' + i);
  if(inp){
    var ins = inp.tagName === 'INPUT' ? [inp] : (inp.querySelectorAll ? inp.querySelectorAll('.gf-in') : []);
    for(var k=0;k<ins.length;k++){ ins[k].readOnly = true; ins[k].style.borderColor = 'var(--ok)'; }
  }
  var ch = $('gch-' + li + '-' + i);
  if(ch){
    var bs = ch.querySelectorAll('button');
    for(var b=0;b<bs.length;b++){ bs[b].disabled = true; if(b === it.a) bs[b].className = 'good'; }
    var ex = $('gex-' + li + '-' + i);
    if(ex && ex.className.indexOf('show') < 0){ ex.className = 'expl show'; ex.innerHTML = '<b>Réussie !</b> ' + it.e; }
  }
  var fb = $('gfb-' + li + '-' + i);
  if(fb && fb.className.indexOf('ok') < 0){ fb.className = 'fb ok show'; fb.innerHTML = 'Question verrouillée — déjà réussie. ' + (it.e || ''); }
  genUpdateScore(modId, li);
};
window.checkGenTransform = function(subj, modId, li, i){
  window.bumpAction();
  var it = window.DATA.generic[modId].lists[li].items[i];
  var v = $('gin-' + li + '-' + i).value;
  var fb = $('gfb-' + li + '-' + i);
  var ok = match(v, it);
  fb.className = 'fb ' + (ok ? 'ok' : 'bad');
  if(ok){
    var isNew = addPoint(genKey(subj, modId, li, i));
    window.genLock(subj, modId, li, i);
    fb.innerHTML = 'Bravo !' + (isNew ? ' +1 Révi point (+1 min de jeu)' : '') + (it.e ? ' ' + it.e : '');
  } else if(norm(v)){
    window.genFail(subj, modId, li, i);
    fb.innerHTML = 'Raté, réponse figée.' + (it.hint ? ' <i>Indice : ' + it.hint + '</i>' : '');
  } else {
    fb.innerHTML = 'Écris ta réponse puis valide.';
  }
  genUpdateScore(modId, li);
};
window.checkGenChoice = function(subj, modId, li, i, o){
  window.bumpAction();
  var it = window.DATA.generic[modId].lists[li].items[i];
  var ex = $('gex-' + li + '-' + i);
  var buttons = ex.parentNode.querySelectorAll('.choice button');
  var good = it.a === o;
  for(var b=0;b<buttons.length;b++){
    buttons[b].className = b === it.a ? 'good' : '';
  }
  if(!good){ buttons[o].className += ' badpick'; }
  ex.className = 'expl show';
  var gained = '';
  if(good){
    var isNew = addPoint(genKey(subj, modId, li, i));
    window.genLock(subj, modId, li, i);
    gained = isNew ? ' +1 Révi point (+1 min de jeu)' : '';
  } else {
    window.genFail(subj, modId, li, i);
  }
  ex.innerHTML = (good ? '<b>Correct !</b> ' : '<b>Raté, réponse figée.</b> ') + it.e + gained;
  genUpdateScore(modId, li);
};
window.genFail = function(subj, modId, li, i){
  var it = window.DATA.generic[modId].lists[li].items[i];
  var btn = $('gbtn-' + li + '-' + i);
  if(btn) btn.disabled = true;
  var inp = $('gin-' + li + '-' + i);
  if(inp){
    var ins = inp.tagName === 'INPUT' ? [inp] : (inp.querySelectorAll ? inp.querySelectorAll('.gf-in') : []);
    for(var k=0;k<ins.length;k++){ ins[k].readOnly = true; }
  }
  var ch = $('gch-' + li + '-' + i);
  if(ch){
    var bs = ch.querySelectorAll('button');
    for(var b=0;b<bs.length;b++){ bs[b].disabled = true; }
  }
  var fb = $('gfb-' + li + '-' + i);
  if(fb && fb.className.indexOf('ok') < 0){ fb.className = 'fb bad show'; }
  var ex = $('gex-' + li + '-' + i);
  if(ex && ex.className.indexOf('show') < 0){ ex.className = 'expl show'; }
  ex = ex || fb;
  if(ex && ex.innerHTML.indexOf('Correct') < 0){ ex.innerHTML = '<b>Raté, réponse figée.</b> ' + it.e; }
};
window.checkGenFill = function(subj, modId, li, i){
  window.bumpAction();
  var it = window.DATA.generic[modId].lists[li].items[i];
  var holder = $('gin-' + li + '-' + i);
  var inputs = holder.querySelectorAll('.gf-in');
  var allOk = true, details = '';
  for(var n=0;n<inputs.length;n++){
    var acc = it.a[n];
    if(inputs.length === 1) acc = it.a;
    if(!Array.isArray(acc)) acc = [acc];
    var ok = false;
    for(var v=0;v<acc.length;v++){ if(looseEq(inputs[n].value, acc[v])){ ok = true; break; } }
    inputs[n].style.borderColor = ok ? 'var(--ok)' : 'var(--bad)';
    if(!ok){ details += '<br>Réponse : <b>' + (Array.isArray(it.a[n]) ? it.a[n] : it.a[0]) + '</b>'; allOk = false; }
  }
  var fb = $('gfb-' + li + '-' + i);
  fb.className = 'fb ' + (allOk ? 'ok' : 'bad');
  if(allOk){
    var isNew = addPoint(genKey(subj, modId, li, i));
    window.genLock(subj, modId, li, i);
    fb.innerHTML = 'Parfait ! ' + it.e + (isNew ? ' +1 Révi point (+1 min de jeu)' : '');
  } else {
    var anyVal = false;
    for(var z=0;z<inputs.length;z++){ if(norm(inputs[z].value)) anyVal = true; }
    if(anyVal){
      window.genFail(subj, modId, li, i);
      fb.innerHTML = 'Raté, réponse figée.' + details + '<br><i>' + it.e + '</i>';
    } else {
      fb.innerHTML = 'Remplis les champs puis valide.';
    }
  }
  genUpdateScore(modId, li);
};
function genUpdateScore(modId, li){
  var L = window.DATA.generic[modId].lists[li];
  var done = 0;
  for(var i=0;i<L.items.length;i++){
    var fb = $('gfb-' + li + '-' + i);
    var ex = $('gex-' + li + '-' + i);
    if((fb && fb.className.indexOf('ok') >= 0) || (ex && ex.className.indexOf('show') >= 0 && ex.innerHTML.indexOf('Correct') >= 0)) done++;
  }
  $('gsc-' + li).innerHTML = done + ' / ' + L.items.length + ' réussies' + (done === L.items.length ? ' — parfait !' : '');
}
function route(){
  window.scrollTo(0,0);
  var h = location.hash.replace(/^#\/?/, '');
  var parts = h.split('/');
  refreshChip();
  if(parts[0] === 'confidentialite'){ renderPrivacy(); return; }
  if(parts[0] === 'certificat'){ renderCertificate(); return; }
  if(parts[0] === 'creatif'){
    if(!getActiveProfile()){ home(); return; }
    renderCreatif(); return;
  }
  if(parts[0] === 'profil'){ renderProfiles(); return; }
  if(parts[0] === 'monquizz'){
    if(!getActiveProfile()){ renderProfiles(); return; }
    renderMonQuizz(); return;
  }
  if(parts[0] === 'mesrevis'){
    if(!getActiveId()){ renderProfiles(); return; }
    if(!window.DATA.modules.mesrevis) window.DATA.modules.mesrevis = [];
    if(parts.length === 1){ renderMesRevis(); return; }
    modulePage('mesrevis', parts[1]); return;
  }
  if(!getActiveId()){
    if(parts[0] === 'invite'){ setActive('invite'); }
    renderProfiles();
    if(getActiveId() === 'invite' && parts[0] === 'invite'){ home(); }
    if(!getActiveId()){ return; }
  }
  if(!parts[0]) { home(); return; }
  if(parts.length === 1){ subject(parts[0]); return; }
  modulePage(parts[0], parts[1]);
}
window.inviteMode = function(){ setActive('invite'); location.hash = '#/'; route(); };
window.addEventListener('hashchange', route);
window.lvlDrawerClose = function(){
  var dr = document.getElementById('lvl-drawer');
  if(dr) dr.classList.remove('open');
};
document.addEventListener('click', function(ev){
  var dr = document.getElementById('lvl-drawer');
  if(dr && dr.classList.contains('open') && !dr.contains(ev.target)) dr.classList.remove('open');
}, true);
window.updateLevelUI = function(){
  var _lvl = getLevel();
  var _ls = document.getElementById('lvl-drawer');
  if(_ls){
    var _bs = _ls.querySelectorAll('button');
    for(var _i=0; _i<_bs.length; _i++){
      var _b = _bs[_i];
      if(!_b.getAttribute('data-lvl')) continue;
      _b.className = (_b.getAttribute('data-lvl') === _lvl) ? 'on' : '';
      if(_b.getAttribute('data-lvl') === 'daron'){ _b.style.display = (_lvl === 'daron') ? '' : 'none'; }
    }
  }
  var _sub = document.querySelector('.brand-sub');
  if(_sub){ _sub.textContent = (_lvl === '4') ? 'Révisions 4e' : (_lvl === '6') ? 'Révisions 6e' : (_lvl === '3') ? 'Révisions 3e' : (_lvl === 'daron' ? 'Mode Daron' : (_lvl === 'cm2' ? 'CM2' : 'Révisions 5e')); }
  document.title = (_lvl === 'daron') ? 'Révi — Mode Daron' : 'Saison 1 — Révi';
  document.body.className = (document.body.className || '').replace(' daron', '') + (_lvl === 'daron' ? ' daron' : '');
  var _creaBtn = document.getElementById('bar-crea');
  if(_creaBtn && !getActiveProfile()){ _creaBtn.classList.add('crea-guest'); }
};
route();
try { window.updateLevelUI(); } catch(e){}
try {
  if(!window._brandTapHook){
    window._brandTapHook = true;
    var _brand = document.querySelector('.brand');
    if(_brand){
      var _taps = 0, _tt = null;
      _brand.addEventListener('click', function(){
        _taps++;
        clearTimeout(_tt);
        _tt = setTimeout(function(){ _taps = 0; }, 1200);
        if(_taps >= 5){
          _taps = 0;
          var _c = prompt('Code parental requis pour ouvrir le Mode Daron :');
          if(_c && normPin(_c) === 'R56677'){ setLevel('daron'); }
        }
      });
    }
  }
} catch(e){}

/* ---------- auto-refresh : toujours la derniere version ---------- */
try {
  if (window.fetch && sessionStorage.getItem('revi5-checked') !== R5_VERSION){
    window.fetch('js/app.js?_v=' + Date.now(), { cache: 'no-store' })
      .then(function(r){ return r.text(); })
      .then(function(txt){
        var m = txt.match(/var R5_VERSION = '([^']+)'/);
        var dist = m && m[1];
        if (dist && dist !== R5_VERSION && sessionStorage.getItem('revi5-checked') !== dist){
          sessionStorage.setItem('revi5-checked', dist);
          if (window.caches && caches.keys){
            caches.keys().then(function(ks){
              var ps = [];
              for (var ci = 0; ci < ks.length; ci++){ ps.push(caches.delete(ks[ci])); }
              return Promise.all(ps);
            }).then(function(){ location.reload(); }, function(){ location.reload(); });
          } else { location.reload(); }
        } else {
          sessionStorage.setItem('revi5-checked', R5_VERSION);
        }
      })
      .catch(function(){});
  }
} catch(e){}
})();