'use strict';
document.documentElement.classList.add('js');
const nav=document.querySelector('#nav');
const menu=document.querySelector('.menu-toggle');
const groups=[...document.querySelectorAll('.nav-group')];
function closeMenu(){document.documentElement.classList.remove('menu-open');nav?.classList.remove('is-open');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','Otevřít navigaci');groups.forEach(g=>g.open=false);}
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{nav.classList.add('is-open');document.documentElement.classList.add('menu-open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Zavřít navigaci');}});
groups.forEach(g=>g.addEventListener('toggle',()=>{if(g.open)groups.forEach(other=>{if(other!==g)other.open=false;});}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=groups.find(g=>g.open);if(active){active.open=false;active.querySelector('summary')?.focus();}else if(menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}}});
document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeMenu();});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
window.matchMedia('(min-width: 851px)').addEventListener('change',closeMenu);
const mapBtn=document.querySelector('.map-load');
mapBtn?.addEventListener('click',()=>{const frame=document.querySelector('.map-frame');if(frame){frame.src=frame.dataset.src;frame.hidden=false;mapBtn.closest('.map-consent').hidden=true;frame.focus();}});

document.addEventListener('keydown',e=>{if(e.key!=='Tab'||!nav?.classList.contains('is-open'))return;const items=[menu,...nav.querySelectorAll('a')];const i=items.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();items.at(-1)?.focus();}else if(!e.shiftKey&&(i===items.length-1||i===-1)){e.preventDefault();items[0]?.focus();}});

// Accessible slow review carousel; auto-rotation only while visible.
(()=>{
 const carousel=document.querySelector('.review-feature:has(.review-stack)');if(!carousel)return;
 const slides=[...carousel.querySelectorAll('.review-slide')],controls=carousel.querySelector('.review-controls'),pause=carousel.querySelector('.review-pause'),count=carousel.querySelector('.review-count'),stack=carousel.querySelector('.review-stack');
 if(slides.length<2)return;controls.hidden=false;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let index=0, timer=null, stopped=reduced.matches, visible=false, hover=false;
 const clear=()=>{clearTimeout(timer);timer=null;};
 const updatePause=()=>{pause.textContent=stopped?'Přehrát':'Pozastavit';pause.setAttribute('aria-label',stopped?'Spustit střídání recenzí':'Pozastavit střídání recenzí');stack.setAttribute('aria-live',stopped?'polite':'off');};
 function schedule(){clear();if(!stopped&&!hover&&visible&&!document.hidden)timer=setTimeout(()=>{show(index+1);schedule();},12000);}
 function show(n){index=(n+slides.length)%slides.length;slides.forEach((s,i)=>{const active=i===index;s.classList.toggle('is-active',active);s.inert=!active;if(active)s.removeAttribute('aria-hidden');else s.setAttribute('aria-hidden','true');});count.textContent=String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');}
 function manual(n){stopped=true;updatePause();show(n);schedule();}
 controls.querySelector('.review-prev').addEventListener('click',()=>manual(index-1));controls.querySelector('.review-next').addEventListener('click',()=>manual(index+1));
 pause.addEventListener('click',()=>{stopped=!stopped;updatePause();schedule();});
 carousel.addEventListener('mouseenter',()=>{hover=true;schedule();});carousel.addEventListener('mouseleave',()=>{hover=false;schedule();});
 carousel.addEventListener('focusin',e=>{if(e.target!==pause){stopped=true;updatePause();schedule();}});
 document.addEventListener('visibilitychange',schedule);reduced.addEventListener('change',()=>{if(reduced.matches){stopped=true;updatePause();schedule();}});
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();},{threshold:.35}).observe(carousel);updatePause();
})();
