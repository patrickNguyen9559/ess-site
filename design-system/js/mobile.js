'use strict';
// The ticket in MS7 belongs to the field technician. NL roles stay in the office tour.
function phone(n,key='ms'){
 const which=key==='hero'?1:tech,time=['10:00 AM','9:00 AM','8:00 AM','12:00 PM'][which];
 const title=['Today','Nearby tickets','Documents','Work Order','Riverside Plaza'][n-7];
 const start='<span class="before">',end='</span><span class="after">',swap=(a,b)=>start+a+end+b+'</span>';
 const action=(a,b)=>'<div class="ph-act">'+swap(a,'✓ '+b)+'</div>';
 const tag='<div class="phone-top"><small>'+(n===7?'Wed, Dec 16 · Main Branch':'‹　#2236 · RIVERSIDE PLAZA')+'</small>'+avatar(which)+'</div>';
 const foot='<div class="dock">'+['grid','file','calendar','bell','user'].map(icon).join('')+'</div>';
 let body='';
 switch(n){
 case 7:
 body='<div class="next-card"><small>UP NEXT · '+time+'</small><b>Riverside Plaza</b>#2236 · Elevator 2 · 2 h<div>'+icon('route')+' Navigate</div></div>'+
 '<div class="today-meter">1 of 5 done　 ·　1 in progress</div><b class="ph-label">Nearby open tickets</b><small>3 tickets within 2 miles</small>'+
 '<div class="ms-chart"><b>Total tickets</b><div><span class="donut">8</span><small>Unassigned　2<br>Assigned　　 3<br>En route　　 1<br>Completed　 2</small></div></div>'+foot;break;
 case 8:
 body='<div class="map-search">'+icon('pin')+' Search tickets or address</div>'+gps(key,true,which)+'<div class="map-summary"><b>Riverside Plaza</b><div>'+swap('Nearest · 2.4 miles','8 min · 2.4 miles')+'</div></div>'+action('Plan route','En route');break;
 case 9:
 body='<small>Photos, files and reports for this ticket</small><div class="doc-pair"><b>Before repair</b>　2 photos<div class="picture-row"><div class="snap"></div><div class="snap second"></div><span class="cam">'+icon('plus')+'</span></div><b>After repair</b>　'+swap('0 photos','1 photo')+'<div class="picture-row"><div class="snap third"></div><span class="cam">'+icon('plus')+'</span></div><b>Attached</b>　0 files<div class="picture-row"><span class="cam">'+icon('plus')+'</span></div></div>'+action('Done','3 photos saved');break;
 case 10:
 body='<div class="order-sheet"><strong>Riverside Plaza</strong><small>Service ticket #2236</small><hr>Elevator 2 · Door repair<p>Replaced door roller. Checked door travel.</p><hr><div class="ph-line">Labor <b>2.0 h</b></div><b class="ph-label">Customer signature</b><div class="signbox">'+sig+'</div></div>'+action('Done','Signed');break;
 case 11:
 body='<div class="sync-note">'+swap(icon('offline')+' Saved on this phone. Changes will send when you’re online.',icon('cloud')+' Back online. Changes sent to the office.')+'</div><div class="job-flow"><i>✓</i><i>✓</i><i>✓</i><i>✓</i></div><div class="job-steps"><span>Assigned</span><span>En route</span><span>Onsite</span><span>Complete</span></div><div class="queue-status">'+swap('Waiting to send','Synced with Next Level')+'</div><b class="ph-label">Job checklist</b><div class="task-box"><div class="ph-line">Job info '+tick()+'</div><div class="ph-line">3 photos '+tick()+'</div><div class="ph-line">Signature '+tick()+'</div></div>'+action('Saved on device','Sent to office');break;
 }
 return '<div class="handset ph'+n+'"><div class="glass"><div class="statusbar"><b>9:41</b><i></i><b>▴ ▮</b></div>'+tag+'<h3>'+title+(n===7?'<small>Edit</small>':'')+'</h3>'+body+'<div class="home-bar"></div></div></div>'
}
