(function(){
var ROOT=document.documentElement,themeBtn=document.getElementById('theme-toggle'),animBtn=document.getElementById('anim-toggle');
try{var st=localStorage.getItem('theme')||'light';ROOT.setAttribute('data-theme',st);var sa=localStorage.getItem('anim')||'on';document.body.classList.toggle('an-off',sa==='off');}catch(e){}
function syncTheme(){if(themeBtn)themeBtn.setAttribute('aria-pressed',ROOT.getAttribute('data-theme')==='dark'?'true':'false');}
function syncAnim(){if(animBtn)animBtn.setAttribute('aria-pressed',document.body.classList.contains('an-off')?'false':'true');}
if(themeBtn)themeBtn.addEventListener('click',function(){var next=ROOT.getAttribute('data-theme')==='dark'?'light':'dark';ROOT.setAttribute('data-theme',next);try{localStorage.setItem('theme',next);}catch(e){}syncTheme();});
if(animBtn)animBtn.addEventListener('click',function(){var off=document.body.classList.toggle('an-off');try{localStorage.setItem('anim',off?'off':'on');}catch(e){}syncAnim();if(off){if(window.fxAmbientStop)window.fxAmbientStop();}else{if(window.fxAmbientStart)window.fxAmbientStart();}});
syncTheme();syncAnim();
})();
renderHero();
renderAbout();
renderHonors();
renderProjects();
renderFooter();
