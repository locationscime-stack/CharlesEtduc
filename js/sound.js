/* Révi — moteur audio (Web Audio API, zéro fichier externe)
   Sons synthétisés : tap, bonne réponse, mauvaise réponse, victoire.
   Musique de fond générative (pentatonique douce), désactivable.
   État persisté : localStorage 'revi5-sound-v1' → {sfx:true, music:false} */
(function(){
'use strict';
var KEY = 'revi5-sound-v1';
var st = { sfx: true, music: false };
try { var raw = localStorage.getItem(KEY); if (raw) { var o = JSON.parse(raw); if (o && typeof o.sfx === 'boolean') st = o; } } catch (e) {}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

var ctx = null, master = null, musicGain = null, musicTimer = null, step = 0;

function ac(){
  if (!ctx) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    musicGain = ctx.createGain();
    musicGain.gain.value = 0;
    musicGain.connect(master);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type, vol, dest, glideTo){
  var c = ac(); if (!c) return;
  var o = c.createOscillator(), g = c.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(freq, t0);
  if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(dest || master);
  o.start(t0); o.stop(t0 + dur + 0.05);
}
function now(){ var c = ac(); return c ? c.currentTime : 0; }

/* --- Effets --- */
function tap(){
  if (!st.sfx) return; var c = ac(); if (!c) return;
  tone(660, now(), 0.07, 'triangle', 0.12, null, 880);
}
function good(){
  if (!st.sfx) return; var c = ac(); if (!c) return; var t = now();
  tone(523.25, t, 0.12, 'sine', 0.22);
  tone(659.25, t + 0.09, 0.12, 'sine', 0.22);
  tone(783.99, t + 0.18, 0.22, 'sine', 0.24);
}
function bad(){
  if (!st.sfx) return; var c = ac(); if (!c) return; var t = now();
  tone(196, t, 0.18, 'sawtooth', 0.14, null, 150);
  tone(147, t + 0.14, 0.26, 'sawtooth', 0.12, null, 110);
}
function win(){
  if (!st.sfx) return; var c = ac(); if (!c) return; var t = now();
  [523.25, 659.25, 783.99, 1046.5].forEach(function (f, k){ tone(f, t + k * 0.09, 0.25, 'triangle', 0.2); });
}

/* --- Musique de fond générative --- */
var SCALE = [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33];
var CHORDS = [[110, 164.81, 220], [98, 146.83, 196], [123.47, 185, 246.94], [87.31, 130.81, 174.61]];
function musicStep(){
  var c = ac(); if (!c || !st.music) return;
  var t = now() + 0.05;
  var chord = CHORDS[Math.floor(step / 8) % CHORDS.length];
  if (step % 8 === 0) {
    chord.forEach(function (f){ tone(f, t, 3.6, 'sine', 0.05, musicGain); });
  }
  if (step % 2 === 0 || Math.random() < 0.3) {
    var n = SCALE[Math.floor(Math.random() * SCALE.length)];
    tone(n, t + (step % 4) * 0.18, 0.5, 'triangle', 0.045, musicGain);
  }
  step++;
}
function startMusic(){
  var c = ac(); if (!c || musicTimer) return;
  musicGain.gain.cancelScheduledValues(c.currentTime);
  musicGain.gain.setValueAtTime(0.0001, c.currentTime);
  musicGain.gain.exponentialRampToValueAtTime(0.5, c.currentTime + 1.5);
  musicStep();
  musicTimer = setInterval(musicStep, 720);
}
function stopMusic(){
  var c = ac();
  if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
  if (c && musicGain) {
    musicGain.gain.cancelScheduledValues(c.currentTime);
    musicGain.gain.setValueAtTime(musicGain.gain.value, c.currentTime);
    musicGain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.6);
  }
}
function setMusic(on){
  st.music = !!on; save();
  if (st.music) startMusic(); else stopMusic();
  updateToggle();
}
function setSfx(on){ st.sfx = !!on; save(); updateToggle(); }

/* --- Bouton de contrôle dans la barre du bas --- */
var SPK_ON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z" fill="#fff"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
var SPK_OFF = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z" fill="#fff"/><path d="M16 9l6 6M22 9l-6 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
function updateToggle(){
  var b = (typeof document.getElementById === 'function') ? document.getElementById('snd-toggle') : null;
  if (b) b.innerHTML = st.music ? SPK_ON : SPK_OFF;
}
function ensureToggle(){
  var bar = document.querySelector && document.querySelector('.bottombar');
  var already = (typeof document.getElementById === 'function') && document.getElementById('snd-toggle');
  if (!bar || already) return;
  var b = document.createElement('button');
  b.id = 'snd-toggle';
  b.setAttribute('aria-label', 'Musique');
  b.style.cssText = 'background:none; border:none; padding:4px; cursor:pointer; display:flex; align-items:center; opacity:.85';
  b.onclick = function (e){ e.stopPropagation(); setMusic(!st.music); if (st.sfx) tap(); };
  bar.appendChild(b);
  updateToggle();
}

/* --- Détection des réponses (texte de feedback inséré dans le DOM) --- */
var GOOD_RE = /(bien jou|bravo|parfait|exact|correct|super|gagn|c’est bien|bien !)/i;
var BAD_RE = /(presque|oups|incorrect|essaie encore|raté|faux|perdu|erreur|pas ça)/i;
function classify(text){
  if (BAD_RE.test(text)) return 'bad';
  if (GOOD_RE.test(text)) return 'good';
  return null;
}
function scanNode(node){
  if (node.nodeType !== 1) return;
  var text = (node.textContent || '').trim();
  if (!text || text.length > 220) return;
  var cls = classify(text);
  if (cls === 'good') good();
  else if (cls === 'bad') bad();
}
var obs = null;
function startObserver(){
  if (obs || !window.MutationObserver) return;
  obs = new MutationObserver(function (muts){
    muts.forEach(function (m){
      for (var k = 0; k < m.addedNodes.length; k++) scanNode(m.addedNodes[k]);
    });
  });
  obs.observe(document.body, { childList: true, subtree: true });
}

/* --- Déverrouillage audio (politique navigateurs) --- */
function unlock(){
  ac();
  if (st.music) startMusic();
  document.removeEventListener('touchend', unlock);
  document.removeEventListener('click', unlock);
}
document.addEventListener('touchend', unlock, { once: false, passive: true });
document.addEventListener('click', unlock, { once: false });

/* --- Tap global sur boutons et liens --- */
document.addEventListener('click', function (e){
  var t = e.target;
  while (t && t !== document.body) {
    if (t.tagName === 'BUTTON' || (t.tagName === 'A' && t.getAttribute('href'))) { tap(); break; }
    t = t.parentNode;
  }
}, true);

/* --- API globale --- */
window.SND = {
  tap: tap, good: good, bad: bad, win: win,
  setMusic: setMusic, setSfx: setSfx,
  isMusic: function (){ return !!st.music; },
  isSfx: function (){ return !!st.sfx; },
  init: function (){ ensureToggle(); startObserver(); }
};
document.addEventListener('DOMContentLoaded', function (){ SND.init(); });
if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(SND.init, 0);
})();
