/* Rotation permanente : les fonds avengers + licorne sont melanges aux fonds d'origine, sans date limite. */
(function(){
  var orig = window.BG_ALL;
  window.BG_ALL = function(){
    var base = orig();
    if (window.AV_BGS && window.AV_BGS.length) return base.concat(window.AV_BGS);
    return base;
  };
  var refresh = function(){ try { if (window.setBg) window.setBg(); } catch(e){} };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(refresh, 100); });
  else setTimeout(refresh, 300);
})();
