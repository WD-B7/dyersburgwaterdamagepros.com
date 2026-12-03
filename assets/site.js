(function(){var b=document.querySelector('.menubtn'),n=document.getElementById('navlinks');if(!b||!n){return;}
function close(){n.classList.remove('open');document.documentElement.style.overflow='';b.setAttribute('aria-expanded','false');b.textContent='\u2630';b.setAttribute('aria-label','Open menu');}
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'\u2715':'\u2630';b.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.style.overflow=o?'hidden':'';});
window.addEventListener('resize',function(){if(window.innerWidth>900){close();}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();}});})();
