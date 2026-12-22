'use strict';
const root=document.documentElement, pop=$('#popup'),studio=$('#studio'),nav=$('nav'),menu=$('#navTrigger');
const directions={
 a:{name:'City',focus:'Minh họa thành phố',use:'Trang chủ ESS',desc:'Dùng thành phố và xe dịch vụ để nối lịch điều phối với hóa đơn. Hai thông báo mở thẳng vào cảnh tương ứng.',trade:'Khách cần bấm thêm một lần để thấy sản phẩm.',type:'DM Sans',size:'56–102',title:'Field service,<br>from <em>call to cash.<svg class="swoosh" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M5 15 Q186 -2 393 11" stroke="var(--ess-sky)" stroke-width="6" stroke-linecap="round" fill="none" pathLength="1"/></svg></em>',tag:'',intro:'Next Level ERP and Mobile Service 7 connect your office and field crews, from the first service call to the final invoice.',tour:'One ticket, two perspectives.'},
 b:{name:'Field',focus:'Minh họa Field Service',use:'Chiến dịch ngành thang máy',desc:'Nhân vật Field Service giới thiệu một ca sửa thang máy. Câu chuyện bắt đầu ở phòng máy mất sóng, sau đó mới đến điều phối.',trade:'Khi mở rộng ngành cần điều chỉnh bối cảnh minh họa.',type:'Barlow Condensed + Inter',size:'64–124',title:'Built for the<br><em>elevator trade.</em>',tag:'Expert Service Solutions',intro:'Dispatch repairs, track hours and get a signed work order back to the office, even when the machine room has no signal.',tour:'A day in the field.'},
 c:{name:'Product',focus:'Demo ngay đầu trang',use:'Khách đang so sánh ERP',desc:'Đặt Schedule Board cạnh điện thoại MS7, giúp đội sales giải thích ngay dữ liệu nào được chuyển giữa hai sản phẩm.',trade:'Trên màn hình nhỏ nên ưu tiên từng thao tác một.',type:'Poppins + Inter',size:'36–56',title:'One ticket from<br>dispatch to payment.',tag:'',intro:'Assign a technician in Next Level, capture the repair in Mobile Service 7 and bill from the same work order.',tour:'Explore the workflow.'}
};
const trades=[
 ['Elevators','elevator','Review the unit’s history, send a technician and record the repair from the machine room.',11],
 ['HVAC','wind','Coordinate seasonal maintenance, schedule visits and attach photos of the equipment.',9],
 ['Electrical','bolt','Assign a service call and keep the office up to date on parts and labor.',0],
 ['Plumbing','drop','Locate a technician near the site and share the next service address.',2],
 ['Construction','crane','Move an approved proposal into the project calendar and assign the crew.',5],
 ['Building management','grid','Schedule service across multiple buildings and keep work orders tied to each site.',1],
 ['Security & fire','bell','Coordinate recurring visits and keep the inspection record with each unit.',5],
 ['Inspections','file','Record findings, photos and customer sign-off on a mobile work order.',10],
 ['Medical equipment','plus','Keep service visits and equipment records together at each facility.',0],
 ['Landscaping','route','Plan a route for crews with multiple stops and send job notes to the office.',8],
 ['Pool maintenance','calendar','Schedule recurring visits and document the condition of the equipment.',9],
 ['Handyman services','pen','Collect a signature at the customer’s door and prepare the bill back in the office.',3]
];
function tradeLinks(all=false,cls=''){
 return trades.slice(0,all?12:5).map(([name,ico],i)=>'<button class="'+cls+'" data-trade="'+i+'">'+icon(ico)+name+'</button>').join('')+(all?'':'<button class="'+cls+'" data-trade="all">'+icon('grid')+'All industries</button>')
}
$('#trades').innerHTML=tradeLinks();$('#industriesNav').innerHTML=tradeLinks(false,'entry');
function closeMenus(except=null){$$('.flyout').forEach(s=>{if(s!==except)s.open=false})}
function mobileNav(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.innerHTML=icon(open?'close':'menu')}
menu.onclick=()=>mobileNav(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const fly=$('.flyout[open]');if(fly)$('summary',fly).focus();else if(nav.classList.contains('open'))menu.focus();closeMenus();mobileNav(false)}});
document.addEventListener('focusin',e=>{if(!nav.contains(e.target))closeMenus()});
function foldStudio(f){studio.classList.toggle('folded',f);const b=$('#fold');b.innerHTML=f?icon('swatch')+' Concepts':icon('close');b.setAttribute('aria-label',b.title=f?'Show concepts':'Collapse selector')};
let autoFolded=false,forceOpen=false;
$('#fold').onclick=()=>{forceOpen=studio.classList.contains('folded');autoFolded=false;foldStudio(!forceOpen)};
window.addEventListener('scroll',()=>{
 const below=scrollY>Math.max(90,$('.hero').offsetHeight*.4);
 if(!below){forceOpen=false;if(autoFolded){foldStudio(false);autoFolded=false}}
 else if(!forceOpen&&!studio.classList.contains('folded')&&!studio.contains(document.activeElement)){foldStudio(true);autoFolded=true}
},{passive:true});
let variant=root.dataset.theme;
function updateHistory(system=false){
 const u=new URL(location.href);u.hash='';u.searchParams.set('concept',variant);u.searchParams.set('palette',root.dataset.palette);if(system)u.searchParams.set('view','system');else u.searchParams.delete('view');if(location.protocol!=='file:')history.replaceState(null,'',u.href)
}
function setConcept(theme,first=false,ds=false){
 if(!Object.hasOwn(directions,theme))theme='c';
 variant=theme;root.dataset.theme=variant;const config=directions[theme];
 $('#title').innerHTML=config.title;$('#heroTag').innerHTML=config.tag;$('#intro').textContent=config.intro;$('#tourTitle').textContent=config.tour;
 const action=$('.hero-copy [data-tour]');action.dataset.tour=theme==='b'?7:0;
 action.innerHTML='<i>'+icon('play')+'</i>'+(theme==='c'?'Try the board':'See it in action');
 const picture=$('.why-photo');
 if(!picture.dataset.original)picture.dataset.original=picture.innerHTML;
 picture.innerHTML=isSkyC()?'':picture.dataset.original;
 if(isSkyC()){picture.setAttribute('role','img');picture.setAttribute('aria-label','Mobile Service 7 technician working offline')}
 else{picture.removeAttribute('role');picture.removeAttribute('aria-label')}
 $$('.flyout .entry[data-tour] i').forEach(el=>{el.innerHTML=isSkyC()?nlIcon(chapterIcons[el.parentElement.dataset.tour],22):icon(el.dataset.icon)});
 setHero(theme);
 $$('#studio [data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.themeChoice===variant));
 if(!first){updateHistory(ds);if(!ds&&isSkyC())pageIn(heroPanel);if(!ds){window.scrollTo({top:0,behavior:'instant'});if(!reduceMotion.matches)$('.hero-copy').animate([{opacity:.4,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:350})}}
 selectScene(theme==='b'?7:0);refreshColors()
}
function modal(title,content,kind=''){
 const changing=pop.open, reverse=document.activeElement?.hasAttribute('data-back'); pop.className=kind;pop.removeAttribute('data-option-c');
 pop.innerHTML='<div class="modal-head"><h2 id="dialog-title">'+title+'</h2>'+(kind==='ds'?'<div class="choices">'+Object.keys(directions).map(k=>'<button data-theme-choice="'+k+'" aria-pressed="'+(variant===k)+'">'+k.toUpperCase()+'</button>').join('')+'</div>':'')+'<button class="circle" aria-label="Close" data-close>'+icon('close')+'</button></div><div class="modal-body" '+(kind==='ds'?'lang="vi"':'')+'>'+content+'</div>';
 ESSPickers.mount(pop);
 if(!pop.open)pop.showModal();pop.scrollTop=0;if(changing&&isSkyC())pageIn($('.modal-body',pop),reverse?-1:1);runClock();heroClock()
}
pop.onclose=()=>{ESSPickers.close();if(pop.classList.contains('ds')){updateHistory(false);window.scrollTo({top:0,behavior:'instant'})}runClock();heroClock();draft={};pop.replaceChildren()};
pop.addEventListener('click',e=>{if(e.target===pop&&e.clientX<pop.getBoundingClientRect().left||e.target===pop&&e.clientX>pop.getBoundingClientRect().right)pop.close()});
function showSystem(){
 if(isSkyC())return showOptionC();
 updateHistory(true);const data=directions[variant],tokens=getComputedStyle(root),get=k=>tokens.getPropertyValue('--'+k).trim();

 const cards=Object.entries(directions).map(([k,d])=>`<button data-theme-choice="${k}" aria-pressed="${k===variant}"><b>${k.toUpperCase()} · ${d.name}</b>${d.desc}<small><strong>${d.use}.</strong> ${d.trade}</small></button>`).join('');

 modal('ESS Design system',`
 <div class="directions">${cards}</div>
 <div class="actions"><button class="btn primary" data-close>Xem concept ${variant.toUpperCase()}</button><a class="btn secondary" href="css/tokens.css" download="ess-tokens.css">${icon('download')} Tải CSS tokens</a><a class="link" style="margin:0" href="ess-ui-kit.zip" download="ess-ui-kit.zip">${icon('download')} Tải UI kit</a></div>
 ${colorSection()}${tokenGuide(get)}
 <section><h3>Kiểu chữ · ${data.type}</h3><div class="sample">Office to field. <em>And back.</em></div><div class="example">A technician signs off on site. The office can invoice the job.</div>
 <div class="values"><div><b>Display · 700</b>${data.size} px trên desktop<small>H1 hiện tại ${Math.round(parseFloat(getComputedStyle($('#title')).fontSize))} px</small></div><div><b>Section · 700</b>H2 theo chiều rộng<small>${get('h2')}</small></div><div><b>Body · 400</b>18 px / 1.55<small>Nhãn 14–16 px · tiêu đề tab 17 px</small></div></div></section>
 <section><h3>Khoảng cách và thành phần</h3><div class="values"><div><b>Khung nội dung</b>Rộng tối đa ${get('shell')}<small>Lề 20–84 px · menu mobile ≤ 940 px</small></div><div><b>Thang khoảng cách</b>4 · 8 · 12 · 16 · 24 · 32 · 48 · 64<small>Khoảng cách section 54–112 px</small></div><div><b>Bo góc</b>Panel ${get('radius')} · nút ${get('button-radius')}<small>Card nhỏ ${get('small-radius')}</small></div></div>
 <div class="actions"><button class="btn primary" data-book>Book a demo</button><button data-tour="0" class="btn secondary">${icon('play')} Product tour</button><button class="btn primary" disabled>Continue</button></div><p>Giữ một hành động chính trên mỗi màn hình. Tab sản phẩm đổi toàn bộ danh sách tính năng. Nút phụ mở đúng cảnh liên quan đến nội dung.</p></section>
 <section><h3>Chuyển động và tương tác</h3><div class="values"><div><b>Phản hồi</b>${get('fast')} · hover / focus<small>${get('swap')} · đổi cảnh</small></div><div><b>Next Level · 9,5 giây</b>Chọn ticket, kéo, thả, vẽ tuyến<small>9 cảnh · có chế độ tự gán</small></div><div><b>Mobile Service · 7,2 giây</b>Chạm, đổi trạng thái, xác nhận<small>5 cảnh · phóng to màn hình đang xem trên mobile</small></div></div><p>Chỉ chạy khi người xem thấy demo. Tạm dừng khi mở hộp thoại hoặc ẩn tab. Nếu người dùng bật giảm chuyển động, khởi đầu bằng khung kết quả tĩnh.</p></section>
 ${roleSection()}<section><h3>Áp dụng vào ess-site</h3><p>Giữ cấu trúc HTML, CSS và JS thuần của repo. Dùng <code>data-theme="${variant}" data-palette="${root.dataset.palette}"</code> cho concept này. Gắn demo ở <code>index.html</code> và <code>features.html</code>. Đổi menu qua <code>tools/nav-config.mjs</code>, chạy <code>node tools/sync-layout.mjs</code> và gọi hàm khởi tạo demo sau sự kiện <code>ess:contentswap</code>.</p><p>Giữ riêng các liên kết MOM và Mobile Service 6.0 cho khách cũ đến khi ESS xác nhận cách chuyển hướng. Duyệt tên sản phẩm, hình minh họa, link cửa hàng và lịch CRM trước khi phát hành. Dữ liệu demo chỉ là ví dụ.</p>
 <p><b>Nguồn thiết kế</b> · <a class="link" href="https://github.com/patrickNguyen9559/ess-site" target="_blank" rel="noopener">ESS repository</a></p>
 <p>ServiceTitan gợi ý cách đưa ngành nghề và nút đặt demo lên trước. monday.com và Webflow gợi ý cách cho từng nhóm người dùng khám phá sản phẩm. Acumatica là tham khảo cho cách nhóm chức năng ERP.</p>
 <div class="actions">${[['ServiceTitan','www.servicetitan.com'],['monday.com','monday.com'],['Acumatica','www.acumatica.com'],['Webflow','webflow.com']].map(([name,url])=>'<a class="link" href="https://'+url+'/" target="_blank" rel="noopener">'+name+'</a>').join('')}</div></section>`,'ds')
}
function showTrade(i){
 if(i==='all')return modal('Explore industries',tradeLinks(true,'entry'));
 const [name,,desc,id]=trades[i];modal(name,'<p>'+desc+'</p><button class="entry" data-tour="'+id+'">'+icon(chapters[id][2])+'<span><b>'+chapters[id][0]+'</b><small>Watch a sample service call</small></span></button><div class="actions"><button class="btn primary" data-book>Book a demo</button><button class="btn secondary" data-trade="all">All industries</button></div>')
}
function pricing(){
 modal('Pricing for your team','<p>Choose the office modules and field access your team needs. ESS prepares a quote based on your users and workflows.</p><h3>What to bring</h3><p>Your office headcount, the number of technicians and one work order that shows how you bill.</p><button class="btn primary" data-book>Plan a pricing demo</button>')
}
let draft={};
const safe=s=>String(s||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function book(step=0){
 let heads=['Who’s joining?','What should we cover?','Choose a time'];
 const choices=['Dispatch & scheduling','Mobile work orders','Invoicing & payments','Pricing & rollout'];
 const opts=(items,k)=>items.map(v=>'<option '+(draft[k]===v?'selected':'')+'>'+v+'</option>').join('');
 let d=new Date();const now=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 if(step===3){
  modal('Review your demo request','<div class="review"></div><p>This is a concept preview. No request was sent and no time is reserved. To arrange a demo, call ESS directly.</p><div class="actions"><a class="btn primary" href="tel:+18885969481">'+icon('call')+'1 (888) 596-9481</a><button class="btn secondary" data-edit>Edit</button></div>');
  $('.review',pop).textContent=[draft.name+' · '+draft.org,draft.email,draft.topic,draft.office+' office user'+(draft.office==='1'?'':'s')+' · '+draft.tech+' technician'+(draft.tech==='1'?'':'s'),draft.date.split('-').reverse().join('/')+' · '+draft.time+' Pacific time'].join('\n');$('[data-edit]',pop).onclick=()=>book(2);return
 }
 const body=[
  '<label for="name">Name</label><input id="name" name="name" autocomplete="name" maxlength="80" required value="'+safe(draft.name)+'"><label for="org">Company</label><input id="org" name="org" autocomplete="organization" maxlength="100" required value="'+safe(draft.org)+'"><label for="email">Work email</label><input type="email" name="email" id="email" autocomplete="email" required value="'+safe(draft.email)+'">',
  '<label for="topic">Main focus</label><select id="topic" name="topic">'+opts(choices,'topic')+'</select><label for="office">Office users</label><input id="office" type="number" min="1" name="office" required value="'+safe(draft.office||1)+'"><label for="tech">Field technicians</label><input type="number" id="tech" min="0" name="tech" required value="'+safe(draft.tech||5)+'">',
  '<label for="date">Preferred date</label><input type="date" min="'+now+'" name="date" id="date" required value="'+safe(draft.date)+'"><label for="time">Preferred time · Pacific time</label><select id="time" name="time">'+opts(['9:00 AM','10:30 AM','1:00 PM','3:00 PM'],'time')+'</select>'
 ];
 modal('Book a demo','<div class="eyebrow">Step '+(step+1)+' of 3 · 30 minutes</div><h3>'+heads[step]+'</h3><form autocomplete="off">'+body[step]+'<div class="actions">'+(step?'<button class="btn secondary" type="button" data-back>Back</button>':'')+'<button class="btn primary" type="submit">'+(step===2?'Review request':'Continue')+'</button></div><p class="fine">Preview only. Use sample details. This form doesn’t send or store your information.</p></form>');
 const form=$('form',pop);if(isSkyC()){form.classList.add('ess-fields');form.querySelectorAll('input,select').forEach(input=>input.classList.add('ess-input'))}const save=()=>Object.assign(draft,Object.fromEntries(new FormData(form)));
 form.onsubmit=e=>{e.preventDefault();save();book(step+1)};if(step)$('[data-back]',pop).onclick=()=>{save();book(step-1)}
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a,summary');closeMenus(e.target.closest('summary')?.parentElement);
 if(!e.target.closest('summary,#navTrigger'))mobileNav(false);
 if(!el)return;
 const d=el.dataset;
 if('themeChoice' in d){const system=pop.open&&pop.classList.contains('ds');setConcept(d.themeChoice,false,system);if(system)showSystem()}
 if('system' in d)showSystem();
 if('trade' in d)showTrade(d.trade);
 if('price' in d)pricing();
 if('book' in d){draft={};if(el.closest('#popup.ds'))updateHistory(false);if(el.closest('#popup')&&$('#dialog-title').textContent==='Pricing for your team')draft.topic='Pricing & rollout';book()}
 if('close' in d)pop.close();
 if('tour' in d){
  if(pop.open){pop.classList.remove('ds');updateHistory(false);pop.close()}
  if(variant==='c'&&el.closest('.hero-copy'))tryIt()
 }
});
setConcept(variant,true);
const entryURL=new URL(location.href);
if(entryURL.searchParams.get('view')==='system'){
 showSystem();
 if(isSkyC()&&entryURL.hash)selectPanel(entryURL.hash.slice(1),false);else if(entryURL.hash==='#colors')showTokens();
}else if(entryURL.hash==='#ms7'||entryURL.hash==='#offline'){
 requestAnimationFrame(()=>viewTour(entryURL.hash==='#ms7'?7:11))
}

window.addEventListener('hashchange',()=>{
 if(pop.open&&pop.hasAttribute('data-option-c'))selectPanel(location.hash.slice(1)||'overview',false);
});
