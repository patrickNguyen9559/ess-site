'use strict';
const isSkyC=()=>document.documentElement.dataset.theme==='c' && document.documentElement.dataset.palette==='sky';
// Shared by the live site and the examples in the system.
const essEase='cubic-bezier(.22,1,.36,1)';
function pageIn(el,direction=1){
 if(reduceMotion.matches||!el||!el.animate)return;
 el.getAnimations().filter(a=>a.id==='ess-view').forEach(a=>a.cancel());
 el.animate([{opacity:0,transform:'translateX('+direction*16+'px)'},{opacity:1,transform:'none'}],{duration:320,easing:essEase,id:'ess-view'});
}
// Native summary click also covers Enter and Space. Reverse from the current height.
const expansions=new WeakMap();
document.addEventListener('click',e=>{
 const summary=e.target.closest('.answers summary,.other-themes summary');
 if(!summary||!isSkyC()||reduceMotion.matches||!summary.parentElement.animate)return;
 e.preventDefault();
 const d=summary.parentElement,prev=expansions.get(d),opening=prev?!prev.opening:!d.open;
 const from=d.getBoundingClientRect().height;
 prev?.anim.cancel();d.open=opening;
 const to=d.getBoundingClientRect().height;
 d.open=true;d.style.overflow='hidden';d.classList.toggle('closing',!opening);
 const anim=d.animate([{height:from+'px'},{height:to+'px'}],{duration:opening?260:200,easing:essEase});
 expansions.set(d,{anim,opening});
 anim.onfinish=()=>{d.open=opening;d.classList.remove('closing');d.style.overflow='';expansions.delete(d)};
});
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');if(!link||!isSkyC()||link.hash.length<2)return;
 const target=document.getElementById(link.hash.slice(1));if(target)pageIn(target.querySelector('h2')||target.querySelector('h1'));
});

// Keep each dialog independent of the page, including when its content is replaced.
function trackScrollPosition(scroller,indicator){
 const viewport=scroller===document.scrollingElement;
 let pending=false;
 function paint(){
  pending=false;
  const range=scroller.scrollHeight-scroller.clientHeight;
  const fraction=range>0?Math.min(1,Math.max(0,scroller.scrollTop/range)):0;
  indicator.style.setProperty('--ess-scroll',String(fraction));
 }
 function schedule(){
  if(!pending){pending=true;requestAnimationFrame(paint)}
 }
 (viewport?window:scroller).addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule,{passive:true});
 window.addEventListener('pageshow',schedule);
 if('ResizeObserver' in window){
  const size=new ResizeObserver(schedule);
  function observeContent(){
   size.disconnect();
   if(viewport)size.observe(document.body);
   else{
    size.observe(scroller);
    for(const child of scroller.children)size.observe(child);
   }
   schedule();
  }
  if(!viewport)new MutationObserver(observeContent).observe(scroller,{childList:true});
  observeContent();
 }
 schedule();
}
trackScrollPosition(document.scrollingElement,document.querySelector('.scroll-meter'));
document.querySelectorAll('dialog').forEach(d=>trackScrollPosition(d,d));
