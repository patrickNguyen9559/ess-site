'use strict';
// Exact viewport windows within unmodified ESS Help Center captures (1920 × 929).
const originals={
 schedule: [330,211,927,566,'Next Level · Schedule Board'],
 today: [977,214,238,504,'Mobile Service 7 · Today'],
 sign: [766,199,280,586,'Mobile Service 7 · Sign & close-out'],
 invoice: [330,211,927,566,'Next Level · Invoice #1997'],
 pay: [664,220,259,548,'Invoice #1997 · Pay Now']
};
function guideShot(id,cls=''){
 const [x,y,w,h,label]=originals[id];
 return '<div class="original-shot shot-'+id+' '+cls+'" style="aspect-ratio:'+w+'/'+h+'"><img draggable="false" decoding="async" alt="'+label+'" src="assets/guide-'+id+'.jpg" style="width:'+192000/w+'%;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%"></div>';
}
function screenStage(){
 return '<div class="screen-stage" role="group" aria-label="Next Level ERP and Mobile Service 7 product previews">'+
 '<div class="stage-scene" data-stage="0"><div class="screen-shell">'+guideShot('schedule').slice(0,-6)+
 '<div class="ticket-anim"><span>Seacloud Partners</span> #2236</div><div class="ticket-cursor">'+icon("pin")+'</div><div class="queue-mask" aria-hidden="true"><div></div></div><span aria-hidden="true" class="board-count queue-count">2</span><span aria-hidden="true" class="board-count new-count">2</span><span aria-hidden="true" class="board-count map-count">4 in field · 2 unassigned</span></div></div></div>'+
 '<div class="stage-scene" data-stage="1">'+guideShot('today')+guideShot('sign')+'</div>'+
 '<div class="stage-scene" data-stage="2"><div class="screen-shell">'+guideShot('invoice')+'</div>'+guideShot('pay')+'</div>'+
 '<div class="stage-toast"><i></i><div><strong></strong><small></small></div></div></div>';
}
const previewsC=[['calendar','Schedule Board','Next Level · #2236'],['phone','Work order','Mobile Service 7'],['file','Review invoice','Next Level · #1997']];
const messagesC=[['check','Ticket assigned','Anna Lee · #2236'],['pen','Sign & close-out','Mobile Service 7'],['file','Invoice delivered','Next Level · #1997']];
function paintStage(){
 const stage=$('.screen-stage',heroPanel);
 const t=heroElapsed, i=t<heroTimes[1]?0:t<heroTimes[2]?1:2;
 const clamp=x=>Math.min(1,Math.max(0,x)),phase=(a,b)=>clamp((t-a)/(b-a)),smooth=p=>p*p*(3-2*p);
 const feedback=$('.stage-toast',stage);
 if(i!==heroStep){
  heroStep=i;stage.dataset.show=i;
  $$('.stage-scene',stage).forEach((el,n)=>el.setAttribute('aria-hidden',n!==i));
  $$('.hero-controls [data-role-step]').forEach((el,n)=>el.setAttribute('aria-pressed',n===i));
 }
 const complete=t>[2680,7450,12200][i],status=String(i)+(complete?'done':'preview');
 if(feedback.dataset.status!==status){
  feedback.dataset.status=status;feedback.classList.add('visible');
  const [mark,label,detail]=(complete?messagesC:previewsC)[i];
  $('i',feedback).innerHTML=icon(mark);$('strong',feedback).textContent=label;$('small',feedback).textContent=detail;
 }
 const f=smooth(phase(700,2420));
 const ticket=$('.ticket-anim',stage);
 ticket.style.left=(75.51-41.42*f)+'%';ticket.style.top=(36.22-6.89*f-8*Math.sin(Math.PI*f))+'%';
 ticket.style.width=(22.44-.52*f)+'%';ticket.style.opacity=phase(380,650);
 const pointer=$('.ticket-cursor',stage);
 pointer.style.left=(89-41.3*f)+'%';pointer.style.top=(43-6.8*f-8*Math.sin(Math.PI*f))+'%';pointer.style.opacity=phase(120,470)*(1-phase(2600,3100));
 $('.queue-mask',stage).style.opacity=phase(680,880);
 stage.classList.toggle('dropped',t>=2400);
 stage.classList.toggle('signing',i===1&&t>6620);
 stage.classList.toggle('sent',i===2&&t>11550);
 const toggle=$('.motion-toggle'),name=heroPaused?'Play hero animation':'Pause hero animation';
 if(toggle.title!==name){
  toggle.title=name;toggle.setAttribute('aria-label',name);
  toggle.innerHTML=icon(heroPaused?'play':'pause')+'<svg aria-hidden="true" class="time-ring" viewBox="0 0 32 32" fill="none" stroke-width="1.6"><circle cx="16" cy="16" r="14.5" stroke="#60C0E439"/><circle cx="16" cy="16" r="14.5" stroke="currentColor" pathLength="1" stroke-dasharray="1" stroke-linecap="round"/></svg>';
 }
 $('.time-ring circle:last-child',toggle).style.strokeDashoffset=1-phase(heroTimes[i],heroTimes[i+1]);
}
