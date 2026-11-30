/* Theme toggle · from dodia.co.uk
   1. The tiny snippet in <head> applies a saved choice before first paint (no flash).
   2. This script wires the button and keeps its accessible name describing the action. */
(function(){
  var root=document.documentElement;
  var btn=document.querySelector('.pd-theme');
  if(!btn) return;

  function isLight(){ return root.getAttribute('data-theme')==='light'; }

  // The label says what pressing the button will do, so screen readers announce
  // "Switch to light mode, button" rather than a bare icon.
  function label(){
    btn.setAttribute('aria-label', isLight() ? 'Switch to dark mode' : 'Switch to light mode');
  }

  btn.addEventListener('click', function(){
    var light=!isLight();
    if(light) root.setAttribute('data-theme','light'); else root.removeAttribute('data-theme');
    // Storage can be blocked (private mode, strict settings): the toggle still works without it.
    try{ localStorage.setItem('pd-theme', light ? 'light' : 'dark'); }catch(e){}
    label();
  });

  label();
})();
