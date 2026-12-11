/* Révi — compteur de connexions (1 par appareil et par jour)
   - Local : total par mois dans localStorage, affiché sur la page Connexion.
   - Global : compteurs distants Abacus (revi-charlesetduc/visits-AAAA-MM et visits-total),
     consultables par le parent, silencieux en cas d'échec réseau. */
(function(){
'use strict';
var NS = 'revi-charlesetduc';
var DK = 'revi5-visit-day';
var LK = 'revi5-visits-local-v1';
function pad(x){ return ('0' + x).slice(-2); }
function monthStr(){ var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1); }
function dayStr(){ var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
window.visitsThisMonth = function(){
  try { return (JSON.parse(localStorage.getItem(LK) || '{}')[monthStr()]) || 0; } catch (e) { return 0; }
};
window.countVisit = function(){
  var today = null;
  try { today = localStorage.getItem(DK); } catch (e) { return; }
  if (today === dayStr()) return;
  try { localStorage.setItem(DK, dayStr()); } catch (e) {}
  try {
    var v = JSON.parse(localStorage.getItem(LK) || '{}');
    v[monthStr()] = (v[monthStr()] || 0) + 1;
    localStorage.setItem(LK, JSON.stringify(v));
  } catch (e) {}
  try {
    fetch('https://abacus.jasoncameron.dev/hit/' + NS + '/visits-' + monthStr()).catch(function () {});
    fetch('https://abacus.jasoncameron.dev/hit/' + NS + '/visits-total').catch(function () {});
  } catch (e) {}
};
window.countVisit();
})();
