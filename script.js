'use strict';
document.documentElement.classList.add('js');
const nav=document.querySelector('#nav');
const menu=document.querySelector('.menu-toggle');
const groups=[...document.querySelectorAll('.nav-group')];
function closeMenu(){nav?.classList.remove('is-open');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','Otevřít navigaci');groups.forEach(g=>g.open=false);}
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{nav.classList.add('is-open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Zavřít navigaci');}});
groups.forEach(g=>g.addEventListener('toggle',()=>{if(g.open)groups.forEach(other=>{if(other!==g)other.open=false;});}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=groups.find(g=>g.open);if(active){active.open=false;active.querySelector('summary')?.focus();}else if(menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}}});
document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeMenu();});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
window.matchMedia('(min-width: 851px)').addEventListener('change',closeMenu);
const mapBtn=document.querySelector('.map-load');
mapBtn?.addEventListener('click',()=>{const frame=document.querySelector('.map-frame');if(frame){frame.src=frame.dataset.src;frame.hidden=false;mapBtn.closest('.map-consent').hidden=true;frame.focus();}});
