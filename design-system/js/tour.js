'use strict';
// Product chapters use the same sample ticket across both experiences.
const chapters=[
 ['Schedule Board','Drag a new ticket into a technician’s open time.','calendar','Anna Lee takes the 9 AM visit at Riverside Plaza.'],
 ['Customer appointments','Let the customer confirm a time from a link.','user','The site contact confirms Wednesday at 9 AM.'],
 ['Field map','Follow the technician’s route to the building.','route','Anna heads to Riverside Plaza. Dispatch can see the route.'],
 ['Invoicing','Send the bill and see when it’s paid.','file','The customer pays $1,240. The invoice balance drops to zero.'],
 ['Sales & proposals','Turn a signed estimate into a project.','sales','The customer approves an estimate for the next repair.'],
 ['Project calendar','Reserve a day for the repair crew.','calendar','The repair crew now has a time on Friday.'],
 ['Team chat','Discuss an issue with the office from the job.','chat','The office confirms which part Anna needs.'],
 ['Today','See the new assignment on the technician’s phone.','bell','Ticket #2236 appears in the technician’s list for today.'],
 ['Nearby tickets','Find the closest ticket and plan a route.','pin','The technician starts the trip to Riverside Plaza.'],
 ['Documents','Attach a photo to the work order.','camera','Three photos are attached to ticket #2236.'],
 ['Work order','Record labor and collect sign-off on site.','pen','Two hours of work and the customer’s signature are saved.'],
 ['Offline work','Save changes offline and sync after reconnecting.','offline','The office receives the work order when the phone reconnects.'],
 ['Purchase orders','Order the replacement part from a vendor.','file','PO #1082 for two door rollers is ready for the vendor.'],
 ['Inventory','Receive the parts against the purchase order.','layers','Two door rollers received. Four are now in stock.']
];
let tech=1;
const names=['Tom Park','Anna Lee','David Tran','Nina Ho'];
const portrait=key=>'<img class="avatar" src="assets/NL-'+key+'.webp" alt="">';
const roleAvatar=key=>'<span class="ess-avatar" data-nl="'+key+'"><span>'+portrait(key)+'</span></span>';
const avatar=i=>i===1?portrait('field-service'):'<span class="avatar initial">'+['TP','AL','DT','NH'][i]+'</span>';
const tick=()=>'<span class="tick">'+icon('check')+'</span>';
const gps=(key,route=true,worker=1)=>`<div class="gps">
<svg viewBox="0 0 600 230" preserveAspectRatio="none" class="roads" aria-hidden="true">
<defs><pattern id="blocks${key}" width="92" height="54" patternTransform="rotate(-17)" patternUnits="userSpaceOnUse"><rect width="92" height="54" fill="#e1e8ef"/><path d="M0 0H92V54H0ZM0 23H92M38 0V23M69 23V54" fill="none" stroke="white" stroke-width="4"/></pattern></defs>
<path fill="url(#blocks${key})" d="M0 0H600V230H0z"/><path d="M135 14l72-22 18 44-72 24zm287 120 60-18 18 46-61 19zM180 176l78-23 22 63-79 26z" fill="#b9e2c5"/>
<path d="M-5 34C98 42 136 180 261 140S408 0 610 113" fill="none" stroke="#a6d9fa" stroke-width="24"/>
<path d="M-20 205L625 14M29 -8L95 240M485 -30L565 230M155 245L330 -10M321 -12L408 250M-10 136L388 238" fill="none" stroke="#fff" stroke-width="8"/>
<path d="M-20 205L625 14M321 -12L408 250" fill="none" stroke="#fbe5af" stroke-width="3"/>
${route?'<path class="route" d="M128 174L207 151 190 94 324 54 345 109 456 75" stroke="#1962f5" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/>':''}</svg>
<span class="mpin start">${avatar(worker)}</span><span class="mpin finish">${icon('pin')}</span></div>`;
const roleData=[
 ['dispatch','Dispatch',0],['field-service','Field Service',7],['accounting','Accounting',3],['sales','Sales',4],['purchasing','Purchasing',12],['warehouse','Warehouse',13]
];
const isMS=i=>i>=7&&i<=11, officeScenes=[0,1,2,3,4,5,6,12,13],fieldScenes=[7,8,9,10,11];
const roleIndex=n=>isMS(n)?1:({3:2,4:3,12:4,13:5}[n]||0);
const speaker=n=>roleData[roleIndex(n)][0];
const roles=$('#roles');
roles.innerHTML=roleData.map(([k,r,i])=>'<button data-chapter="'+i+'">'+roleAvatar(k)+r+'</button>').join('');
const label=(name,day='Wed, Dec 16',role='dispatch')=>`<div class="bar"><strong>${icon('grid')}${name}</strong><span>${day}</span><div>${icon('calendar')} Today</div>${portrait(role)}</div>`;
function board(key='tour',manual=false){
 const jobs=[
 [[0,30,'Lakeside','sky'],[67,32,'Bayfront','lilac']],
 [[62,37,'North Pass','gray']],
 [[18,30,'Marble Hill','amber'],[55,35,'Harbor Point','lilac']],
 [[0,25,'Oakdale','mint'],[34,31,'Hilltop','sky']]
 ];
 const lanes=jobs.map((row,i)=>`<div class="worker">${avatar(i)}${names[i]}</div><div class="lane" data-row="${i}">${row.map(([left,width,n,c])=>'<span class="job '+c+'" style="left:'+left+'%;width:'+width+'%">'+n+'</span>').join('')}${i===1&&!manual?'<span class="slot" aria-hidden="true">9 AM – 11 AM</span><span class="job newjob">Riverside Plaza</span>':''}</div>`).join('');
 return `<div class="desk dispatch ${manual?'hands':''}">${label('Schedule Board')}<div class="workspace"><div class="plan"><div class="worker">Technicians</div><div class="hours">${['8 AM','9 AM','10 AM','11 AM','12 PM','1 PM'].map(s=>'<span>'+s+'</span>').join('')}</div>${lanes}</div><div class="queue"><b>Unassigned <span class="count">2</span></b><div class="pending" ${manual?'tabindex="0" role="button" draggable="true" aria-label="Select ticket 2236"':''}><b>#2236</b>Riverside Plaza<small>${icon('clock')} 2 hours</small></div><div class="later"><b>#2245</b>Union Square<small>${icon('clock')} 1 hour</small></div></div>
 ${gps(key)}<div class="maplabel">${icon('pin')} Field map</div></div></div>`
}
function office(n){
 const top=label(chapters[n][0],'Riverside Plaza',speaker(n));
 if(n===0)return board();
 if(n===12||n===13){
  const po=n===12;
  return '<div class="desk">'+top+'<div class="paper"><div class="paper-top"><b>PO #1082</b><span class="before badge">'+(po?'Draft':'On order')+'</span><span class="after badge">'+(po?'Issued':'Received')+'</span></div><h3>Door roller · 2 units</h3><p>Riverside Plaza · Elevator 2</p><div class="paper-line"><span>'+(po?'2 × $85.00':'In stock')+'</span><b>'+(po?'$170.00':'<span class="before">2 units</span><span class="after">4 units</span>')+'</b></div><div class="sim-action"><span class="before">'+(po?'Issue purchase order':'Receive items')+'</span><span class="after">✓ '+(po?'Purchase order issued':'Inventory updated')+'</span></div></div></div>'
 }
 if(n===2)return `<div class="desk mapped">${top}${gps('full')}<div class="route-card">${avatar(1)}<span><b>Anna Lee</b>Ticket #2236</span><strong class="before">Assigned</strong><strong class="after">On the way · 8 min</strong></div></div>`;
 if(n===5)return `<div class="desk projects">${top}<div class="week">${['Mon 14','Tue 15','Wed 16','Thu 17','Fri 18'].map((d,i)=>'<div><b>'+d+'</b><div class="task '+['sky','amber','mint','lilac','gray'][i]+'">'+['Lakeside','Hilltop','North Pass','Oakdale','Marble Hill'][i]+'</div>'+(i===4?'<div class="targetDay">Open</div>':'')+'</div>').join('')}<span class="project">Riverside Plaza<br>Repair crew</span></div></div>`;
 if(n===6)return `<div class="desk">${top}<div class="messages"><h3>Ticket #2236 · Door repair</h3><div>${avatar(1)}<span>Do we have the replacement roller for unit 2?</span></div><div class="answer"><span>Yes, there’s one in the truck.</span>${portrait('dispatch')}</div><div class="after">${avatar(1)}<span>Found it. Thanks!</span></div></div></div>`;
 const appt=n===1,invoice=n===3;
 return `<div class="desk">${top}<div class="paper"><div class="paper-top"><b>${appt?'Choose a visit time':invoice?'Invoice #4812':'Proposal #1048'}</b><span class="before badge">${appt?'Pending':invoice?'Sent':'In review'}</span><span class="after badge">${appt?'Confirmed':invoice?'Paid':'Signed'}</span></div>
 <h3>Riverside Plaza</h3><p>${appt?'Elevator service · Ticket #2236':invoice?'Door repair · Ticket #2236':'Elevator 2 · Door operator upgrade'}</p>
 ${appt?'<div class="slots"><span>Tue 15<br>1:00 PM</span><span class="targetDay">Wed 16<br>9:00 AM</span><span>Thu 17<br>8:00 AM</span></div>':'<div class="paper-line"><span>'+(invoice?'Balance due':'Proposal total')+'</span><b>'+(invoice?'<span class="before">$1,240.00</span><span class="after">$0.00</span>':'$7,800.00')+'</b></div>'}
 <div class="sim-action"><span class="before">${appt?'Confirm appointment':invoice?'Pay invoice':'Approve proposal'}</span><span class="after">✓ ${appt?'Visit booked':invoice?'Payment received':'Project created'}</span></div></div></div>`
}
const sig='<svg class="signature" viewBox="0 0 130 45"><path d="M6 37Q47 -11 33 12T25 34Q34 37 52 6Q40 55 61 19Q52 43 73 17Q58 42 85 24T101 19T122 19M24 42L101 31" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" pathLength="1"/></svg>';
const phones=n=>`<div class="phones">${phone(n===7?11:n-1,'left')}${phone(n===11?7:n+1,'right')}${phone(n)}</div>`;
const pointer=(role="dispatch")=>'<div class="pointer"><svg viewBox="0 0 36 36"><path d="M2 2L32 14L19 19L14 32Z" stroke="white" stroke-width="2.5" stroke-linejoin="round" fill="#1759ed"/></svg>'+portrait(role)+'</div>';
const player=$('#player'),screenEl=$('#screen'),wide=$('#wide'),progress=$('#progress'),caption=$('#caption'),features=$('#features');
let chapter=0, paused=reduceMotion.matches, manual=false, elapsed=0, duration=9000, frame=0, prev=0, visible=false, reduced=reduceMotion.matches;
let chosen=false,assigned=-1;
const chapterIcons=['schedule','customer','map','invoice','proposal','project','chat','today','route','photo','signature','offline','purchase','inventory'];
function drawPlayer(){
 if(chapter===0)tech=1;
 const mobile=isMS(chapter), offset=mobile?7:0,group=mobile?fieldScenes:officeScenes;
 $$('#roles button').forEach((b,i)=>b.setAttribute('aria-pressed',i===roleIndex(chapter)));
 const activeRole=$('#roles [aria-pressed=true]');
 if(roles.scrollWidth>roles.clientWidth){
 const idx=roleIndex(chapter);
 roles.scrollLeft=idx<=1?0:activeRole.offsetLeft-(roles.clientWidth-activeRole.offsetWidth)/2
}
 if(features.dataset.group!==String(offset)+isSkyC()){
  features.dataset.group=String(offset)+isSkyC();
  features.innerHTML=group.map(i=>{const [name,desc,ico]=chapters[i];return `<button data-chapter="${i}"><i>${isSkyC()?nlIcon(chapterIcons[i],22):icon(ico)}</i><span><b>${name}</b><small>${desc}</small></span></button>`}).join('');
 }
 $$('#features button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.chapter==chapter));
 $$('.switcher button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.product===(mobile?'ms':'nl')));
 screenEl.className=mobile?'mobile-stage':'';
 screenEl.innerHTML='<div class="scene scene'+chapter+'" aria-hidden="true">'+(mobile?phones(chapter):office(chapter))+(mobile?'<div class="finger"></div>':pointer(speaker(chapter)))+'</div>';
 progress.innerHTML=group.map(i=>'<button title="'+chapters[i][0]+'" aria-label="Play '+chapters[i][0]+'" data-chapter="'+i+'"><i></i></button>').join('');
 $('#try').hidden=chapter!==0;$('#try').textContent='Try dispatch';caption.textContent=chapters[chapter][1];
 syncPlay();renderFrame();
}
function syncPlay(){
 let b=$('#playing'); b.innerHTML=icon(paused?'play':'pause');b.title=manual?'Watch tour':paused?'Play':'Pause';b.setAttribute('aria-label',b.title);
}
function selectScene(i,autoplay=!reduced){
 const previous=chapter;manual=false;chapter=i;duration=i===0?9500:7200;elapsed=autoplay?0:duration*.87;paused=!autoplay;drawPlayer();if(isSkyC()&&previous!==i)pageIn(screenEl,i>previous?1:-1);runClock();
 if(matchMedia('(max-width: 900px)').matches){const b=$('#features [aria-pressed=true]');features.scrollLeft=b.offsetLeft-22}
}
function renderFrame(){
 if(manual)return;const scene=screenEl.firstChild,t=elapsed/duration;
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x),phase=(a,b)=>ease(clamp((t-a)/(b-a)));
 const done=t>=(chapter===0 ? .54 : .55);if(scene.classList.contains('done')!==done)caption.textContent=chapters[chapter][done?3:1];scene.classList.toggle('done',done);scene.classList.toggle('select',t>.23);scene.style.setProperty('--travel',phase(.22,.69));scene.style.setProperty('--stroke',1-phase(.25,.56));
 const hand=$('.pointer',scene);
 if(hand){
  let x,y;
  if(chapter===0){
    const pick=phase(.04,.22),drag=phase(.30,.54),leave=phase(.65,.85);
    x=53+34*pick-53*drag+29*phase(.59,.71)+10*phase(.72,.84);
    y=74-41*pick+4*drag-15*phase(.59,.71)-Math.sin(drag*Math.PI)*8;
    scene.style.setProperty('--length',(17+15*phase(.72,.84))+'%');
    if(t>.69 && t<.90)caption.textContent='The visit at Bayfront runs long. Drag its edge to extend it.';
    if(t>=.9)caption.textContent='Riverside Plaza is assigned and Bayfront now ends at 2 PM.';
    let ticket=$('.pending',scene);
    ticket.style.transform='translate('+(-261*drag)+'%,'+(drag*22-Math.sin(drag*Math.PI)*54)+'%) rotate('+(-5*Math.sin(drag*Math.PI))+'deg)';
    $('.route',scene).style.strokeDashoffset=1-phase(.58,.88);
  }else if(chapter===5){
    x=16+73*phase(.21,.55);y=78-26*phase(.21,.55);
    $('.project',scene).style.transform='translate('+418*phase(.21,.55)+'%,'+(-164*phase(.21,.55))+'%)'
  }else{
    x=80-28*phase(.05,.45);y=(chapter===2?76:44)+(chapter===2?-32:30)*phase(.05,.45);
    if(chapter===6){x=75-9*phase(.1,.55);y=32+25*phase(.1,.55)}
  }
  hand.style.left=x+'%';hand.style.top=y+'%';hand.style.opacity=reduced?0:1-phase(.74,.91);hand.style.scale=1-.28*Math.sin(Math.PI*phase(.49,.59));
 }else{
  let tap=$('.finger',scene);tap.style.opacity=reduced?0:phase(.21,.42)*(1-phase(.56,.69));tap.style.scale=1+1.5*phase(.46,.66);if(chapter===7){tap.style.left="50%";tap.style.top="41%"}if(chapter===10)tap.style.left=42+16*phase(.23,.56)+'%';
 }
 $$('#progress i').forEach((v,i)=>v.style.setProperty('--pct',clamp((isMS(chapter)?fieldScenes:officeScenes).indexOf(chapter)-i+t)*100+'%'))
}
function runClock(){
 cancelAnimationFrame(frame);prev=0;if(!visible||paused||manual||document.hidden||$('#popup').open)return;
 function step(ms){
  elapsed+=prev?Math.min(ms-prev,240):0;prev=ms;
  if(elapsed>=duration){const playlist=isMS(chapter)?fieldScenes:officeScenes;selectScene(playlist[(playlist.indexOf(chapter)+1)%playlist.length],true);return}
  renderFrame();frame=requestAnimationFrame(step);
 }
 frame=requestAnimationFrame(step);
}
function viewTour(i){
 if(!wide.open)$('#tour').scrollIntoView({block:'start'});
 selectScene(Number(i));
}
function togglePause(){if(manual)return selectScene(chapter,true);paused=!paused;syncPlay();runClock()}
$('#playing').onclick=togglePause;$('#replay').onclick=()=>selectScene(chapter,true);
$('#expand').onclick=()=>{
 if(wide.open)return wide.close();
 wide.append(player);wide.showModal();$('#expand').innerHTML=icon('close');$('#expand').setAttribute('aria-label','Close expanded view');$('#expand').focus();visible=true;runClock()
};
wide.onclose=()=>{$('.showcase').append(player);$('#expand').innerHTML=icon('expand');$('#expand').setAttribute('aria-label','Expand demo');$('#expand').focus({preventScroll:true});runClock()};
function tryIt(){
 manual=paused=true;chosen=false;assigned=-1;tech=1;runClock();syncPlay();$('#try').textContent='Watch tour';
 progress.innerHTML='';screenEl.innerHTML='<div class="scene">'+board('manual',true)+'</div>';const desk=$('.desk',screenEl),card=$('.pending',desk);
 const lanes=$$('.lane',desk);
 caption.textContent=matchMedia('(max-width:700px)').matches?'Tap #2236, then choose an open time.':'Select #2236, then choose a highlighted time. You can also drag the ticket.';
 function choose(){if(assigned>=0)return;chosen=true;desk.classList.add('select');caption.textContent='Pick an open time for the two-hour visit.'}
 function place(i){if(assigned>=0)return;if(!chosen)choose();
 assigned=i;tech=i;const time=[10,9,8,12][i];desk.classList.add('done');$('.count',desk).textContent='1';$('.route',desk).style.strokeDashoffset='0';$('.start',desk).innerHTML=avatar(i);
 $$('.free',desk).forEach((el,k)=>{if(k===i){el.className='job assigned';el.textContent='Riverside Plaza';el.disabled=true}else el.remove()});
 caption.textContent='Ticket #2236 assigned to '+names[i]+' at '+time+(time===12?' PM.':' AM.');$('#try').textContent='Undo';progress.innerHTML='<button class="handoff" data-chapter="7">'+icon('phone')+' View in MS7</button>';}
 card.onclick=choose;card.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();choose();$('.free',desk).focus()}};
 card.ondragstart=e=>{choose();e.dataTransfer.setData('text/plain','2236')};
 lanes.forEach((l,i)=>{
  if(i===2)return; // David has no contiguous two-hour window.
  let b=document.createElement('button');b.className='free';b.style.left=[33.333,16.667,0,66.667][i]+'%';b.textContent=['10 AM','9 AM','','12 PM'][i];b.setAttribute('aria-label','Assign to '+names[i]+' at '+b.textContent);l.append(b);
  b.onclick=()=>place(i);b.ondragover=e=>{e.preventDefault();b.classList.add('over')};b.ondragleave=()=>b.classList.remove('over');b.ondrop=e=>{e.preventDefault();place(i)}
 });
}
$('#try').onclick=()=>manual&&assigned===-1?selectScene(0,true):tryIt();
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-tour'))viewTour(b.dataset.tour);
 if(b.hasAttribute('data-chapter'))selectScene(+b.dataset.chapter);
 if(b.dataset.product)selectScene(b.dataset.product==='nl'?0:7);
});
new IntersectionObserver(es=>{visible=es[0].isIntersecting||wide.open;runClock()},{threshold:.12}).observe(screenEl);
document.addEventListener('visibilitychange',runClock);reduceMotion.addEventListener('change',()=>{reduced=reduceMotion.matches;selectScene(chapter)});
new IntersectionObserver(([e])=>$('#tour').classList.toggle('in-view',e.isIntersecting),{threshold:.35}).observe($('#tour'));
selectScene(0);
