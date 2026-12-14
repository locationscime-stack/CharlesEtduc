/* Override temporaire : fonds avengers uniquement jusqu'au 17/12/2026 23:59 (heure de Paris). */
window.AV_CUTOFF = new Date('2026-12-17T23:59:59+01:00').getTime();
(function(){
  var orig = window.BG_ALL;
  window.BG_ALL = function(){
    if (Date.now() < window.AV_CUTOFF && window.AV_BGS && window.AV_BGS.length) return window.AV_BGS.slice();
    return orig();
  };
  var refresh = function(){ try { if (window.setBg) window.setBg(); } catch(e){} };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(refresh, 100); });
  else setTimeout(refresh, 300);
})();
