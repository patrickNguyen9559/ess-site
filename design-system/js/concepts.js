'use strict';
const palettes={
 "sky": {
  "name": "ESS Sky",
  "title": "Xanh gốc trên nền sáng",
  "primary": "#60C0E4",
  "onPrimary": "#102D39",
  "hover": "#54A8CC",
  "pressed": "#469FC5",
  "secondary": "#08688B",
  "headline": "#102D39",
  "background": "#F1FBFF",
  "accent": "#08688B",
  "surface": "#EDF9FE",
  "ratio": "6.97",
  "secondaryRatio": "5.94"
 },
 "ocean": {
  "name": "Deep Ocean",
  "title": "Nút xanh đậm, chữ trắng",
  "primary": "#08688B",
  "onPrimary": "#FFFFFF",
  "hover": "#074F6B",
  "pressed": "#063F56",
  "secondary": "#0D3549",
  "headline": "#0D3549",
  "background": "#F8FDFF",
  "accent": "#08688B",
  "surface": "#E1F4FB",
  "ratio": "6.24",
  "secondaryRatio": "12.63"
 },
 "graphite": {
  "name": "Graphite",
  "title": "Trung tính, tập trung vào UI",
  "primary": "#3C3C3C",
  "onPrimary": "#FFFFFF",
  "hover": "#25292B",
  "pressed": "#171A1C",
  "secondary": "#186781",
  "headline": "#3C3C3C",
  "background": "#FFFFFF",
  "accent": "#186781",
  "surface": "#F1F6F8",
  "ratio": "11.03",
  "secondaryRatio": "6.37"
 },
 "night": {
  "name": "Midnight",
  "title": "Nền tối, xanh sáng",
  "primary": "#9CD8F0",
  "onPrimary": "#102D39",
  "hover": "#60C0E4",
  "pressed": "#54A8CC",
  "secondary": "#60C0E4",
  "headline": "#FFFFFF",
  "background": "#102D39",
  "accent": "#60C0E4",
  "surface": "#E9F6FA",
  "ratio": "9.27",
  "secondaryRatio": "6.97"
 }
};
const skyC = {
 "name": "ESS Sky",
 "title": "ESS Sky · Neon Orange",
 "primary": "#EF6C17",
 "onPrimary": "#FFFFFF",
 "hover": "#D85A08",
 "pressed": "#C95008",
 "secondary": "#3C3C3C",
 "headline": "#3C3C3C",
 "background": "#FFFFFF",
 "accent": "#3C3C3C",
 "surface": "#EFFAFF",
 "ratio": "3.08",
 "secondaryRatio": "11.03",
 "brand": "#60C0E4",
 "orange": "#EF6C17",
 "text": "#3C3C3C",
 "border": "#DDE8EB",
 "disabled": "#E9EFF1",
 "onDisabled": "#596366",
 "focus": "#60C0E4",
 "selected": "#CDF0FD",
 "type": {
  "heading": {
   "family": "Poppins",
   "weight": 400,
   "size": "clamp(2.25rem, 3.95vw, 3.5rem)",
   "tracking": "-0.048em",
   "leading": 1.15
  },
  "h2": {
   "family": "Poppins",
   "weight": 400,
   "size": "clamp(2rem, 3.2vw, 3rem)",
   "leading": 1.16
  },
  "body": {
   "family": "Poppins",
   "weight": 400,
   "size": "18px",
   "leading": 1.55
  },
  "button": {
   "family": "Inter",
   "weight": 700,
   "size": "19px"
  },
  "h3": {
   "family": "Poppins",
   "weight": 700,
   "size": "24px",
   "leading": 1.2
  },
  "label": {
   "family": "Inter",
   "size": "14px",
   "weight": 400,
   "leading": 1.4
  },
  "mobile": {
   "heading": "clamp(1.5rem, 8.4vw, 3.12rem)",
   "body": "16px",
   "leading": 1.5
  },
  "secondaryButton": {
   "family": "Inter",
   "weight": 700,
   "size": "16px"
  },
  "tab": {
   "family": "Poppins",
   "weight": 400,
   "size": "14px"
  }
 },
 "spacing": [
  4,
  8,
  12,
  16,
  24,
  32,
  48,
  64
 ],
 "radius": {
  "button": 999,
  "card": 20,
  "control": 12
 },
 "buttonHeight": {
  "header": 44,
  "hero": 52,
  "mobile": 48
 },
 "breakpoints": {
  "stack": 940,
  "mobile": 700
 },
 "motion": {
  "feedbackMs": 180,
  "swapMs": 480,
  "dispatchMs": 5300,
  "fieldMs": 4700,
  "accountingMs": 5400,
  "reduced": "static result",
  "fadeMs": 340,
  "pageMs": 320,
  "pageDistancePx": 16,
  "underlineMs": 220,
  "expandMs": 260,
  "collapseMs": 200,
  "ease": "cubic-bezier(.22, 1, .36, 1)",
  "pressScale": 0.98,
  "scrollProgress": {
   "color": "#EF6C17",
   "heightPx": 3,
   "edge": "top",
   "nativeScrollbar": false,
   "timing": "scroll"
  }
 },
 "glass": {
  "header": {
   "white": 0.84,
   "blurPx": 4
  },
  "menu": {
   "white": 0.77,
   "blurPx": 4,
   "saturation": 1.55
  },
  "fallback": "#FFFFFF",
  "button": {
   "opacity": 0.82,
   "blurPx": 4,
   "saturation": 1.4,
   "default": "#FF3900",
   "hover": "#FF3000",
   "pressed": "#F92800",
   "base": "#FFFFFF"
  },
  "tab": {
   "blurPx": 4,
   "saturation": 1.4,
   "default": "rgb(249 253 255 / .46)",
   "selected": "rgb(96 207 249 / .39)",
   "hover": "rgb(200 240 255 / .55)",
   "onImage": "rgb(249 253 255 / .66)"
  },
  "card": {
   "white": 0.54,
   "blurPx": 4,
   "saturation": 1.55,
   "border": "rgb(255 255 255 / .88)",
   "radiusPx": 20
  },
  "backdrop": {
   "hero": "linear-gradient(to left,#95e0fb,#bbedff 58%,#e9faff)",
   "panel": "linear-gradient(255deg,#b2ecff,#ddf6ff 47%,#f4fcff)",
   "coverage": "hero and industry strip"
  }
 },
 "icon": {
  "viewBox": "0 0 24 24",
  "strokeWidth": 1.75,
  "caps": "round",
  "join": "round",
  "sizes": [
   16,
   20,
   24,
   32,
   48
  ],
  "variants": [
   "duo",
   "mono"
  ]
 },
 "ratioByState": {
  "primary": 3.08,
  "hover": 3.19,
  "pressed": 3.37
 },
 "focusRing": {
  "default": "#35ADDD",
  "action": "#EF6C17",
  "error": "#EF6C17",
  "widthPx": 2,
  "haloPx": 5,
  "shadowBlurPx": 16
 },
 "fields": {
  "heightPx": 48,
  "radiusPx": 12,
  "fontSizePx": 16,
  "blurPx": 4,
  "controls": [
   "text",
   "email",
   "search",
   "tel",
   "number",
   "password",
   "select",
   "date",
   "time",
   "checkbox",
   "radio",
   "switch",
   "textarea",
   "file",
   "range"
  ],
  "states": [
   "default",
   "hover",
   "focus",
   "invalid",
   "readonly",
   "disabled"
  ],
  "pickers": {
   "surface": "frosted",
   "blurPx": 4,
   "dateDisplay": "DD/MM/YYYY",
   "timeDisplay": "hh:mm A",
   "weekStartsOn": "Monday",
   "selectRadiusPx": 16,
   "panelRadiusPx": 20,
   "gapPx": 8
  }
 },
 "avatar": {
  "blurPx": 4,
  "rimPx": 1,
  "headAboveCircle": 0.2,
  "stackOverlapPx": 10,
  "sizesPx": [
   32,
   48,
   64
  ]
 }
};
const originalSky=palettes.sky;
const schemes={...palettes};

skyC.colors=[skyC.brand,skyC.headline,skyC.orange,skyC.onPrimary];
for(const p of Object.values(schemes))p.colors=[p.primary,p.secondary,p.headline,p.background];
const crew=[
 ['dispatch','Dispatch','Ginger Tabby','Điều phối và gán ticket'],
 ['field-service','Field Service','German Shepherd','Làm việc trên MS7'],
 ['accounting','Accounting','Tuxedo Cat','Đối soát thanh toán'],
 ['sales','Sales','Golden Retriever','Gửi báo giá'],
 ['purchasing','Purchasing','Beagle','Đặt mua vật tư'],
 ['warehouse','Warehouse','Silver Tabby','Kiểm tra tồn kho']
];
const roleSection=()=>'<section><h3>Nhân vật Next Level</h3><p>Giữ nét nhân vật và đặt trên nền kính cùng tông màu. Lớp nền mờ 4 px, viền sáng 1 px. Khi chọn vai trò, avatar nâng lên nhẹ.</p><div class="cast">'+crew.map(([k,n,c,d])=>'<div>'+roleAvatar(k)+'<span><b>'+n+'</b><small>'+c+' · '+d+'</small></span></div>').join('')+'</div></section>';
const schemeList=()=>Object.entries(schemes).map(([k,s])=>'<button type="button" data-color="'+k+'" aria-pressed="'+(k===document.documentElement.dataset.palette)+'"><span><b>'+s.name+'</b><small>'+s.title+'</small><small>'+ (s.brand||s.primary)+' · '+(s.orange||s.secondary)+'</small></span><span class="chips">'+s.colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span></button>').join('');
function colorSection(){
 const s=schemes[root.dataset.palette];
 return '<section id="choose-colors"><h3>Màu gốc của logo ESS</h3><div class="swatches original">'+['blue','sky','ice','graphite'].map((k,i)=>'<span><i style="background:var(--ess-'+k+')"></i><b>ESS '+k+'</b>'+['#54A8CC','#60C0E4','#9CD8F0','#3C3C3C'][i]+'</span>').join('')+'</div><h3>Chọn bảng màu · Primary và Secondary</h3><div class="palette-grid">'+schemeList()+'</div><p>Nút chính <strong>'+s.name+'</strong> dùng nền và chữ '+s.primary+' / '+s.onPrimary+'. Độ tương phản chữ trên nút là '+s.ratio+'∶1. Nút phụ dùng viền và chữ '+s.secondary+' trên nền '+s.background+' ('+s.secondaryRatio+'∶1). Chữ trắng trên nền xanh gốc #60C0E4 chỉ đạt 2.07∶1, nên ESS Sky dùng chữ đậm màu.</p><button class="btn primary" data-close>Xem '+s.name+' trên trang</button></section>';
}
const colorList=$('#palette-list'),colorButton=$('#colors');
function refreshColors(){
 schemes.sky=root.dataset.theme==='c'?skyC:originalSky;
 colorList.innerHTML='<div class="palette-top"><strong>Bảng màu ESS</strong><button aria-label="Đóng bảng màu" data-hide-colors>'+icon('close')+'</button></div><div class="palette-grid">'+schemeList()+'</div><button data-system class="link">Xem Primary, Secondary và mã màu</button>';
 colorButton.title=schemes[root.dataset.palette].name;
}
function hideColors(){colorList.hidden=true;colorButton.setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{
 const target=e.target.closest('button');
 if(target===colorButton){colorList.hidden=!colorList.hidden;colorButton.setAttribute('aria-expanded',!colorList.hidden);return}
 if(target?.dataset.color){
  const key=target.dataset.color,inside=pop.open&&pop.classList.contains('ds');
  root.dataset.palette=key;setConcept(root.dataset.theme,true,inside);updateHistory(inside);
  if(inside){let offset=pop.scrollTop;showSystem();pop.scrollTop=offset;$('#popup [data-color="'+key+'"]').focus({preventScroll:true})}
  else{hideColors();colorButton.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})}
  return
 }
 if(target?.closest('#palette-list')&&target.hasAttribute('data-system'))requestAnimationFrame(showTokens);
 hideColors()
});
window.addEventListener('scroll',()=>{if(scrollY>260&&!colorList.hidden)hideColors()},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!colorList.hidden){hideColors();colorButton.focus()}});
const heroPanel=$('#product-hero');
let heroFrame=0,heroElapsed=0,heroLast=0,heroOn=false,heroPaused=reduceMotion.matches,heroStep=0;
const heroTimes=[0,5300,10000,15400];
function setHero(mode){
 cancelAnimationFrame(heroFrame);heroPanel.replaceChildren();$('.hero-copy .hero-controls')?.remove();
 if(mode!=='c')return;
 tech=1;
 heroPanel.innerHTML=(isSkyC()?screenStage():`<div class="product-visual" aria-hidden="true">${board('hero')}${phone(7,'hero')}${pointer()}
 <div class="hero-ticket"><strong>#2236</strong> Riverside Plaza</div>
 <div class="hero-invoice">${office(3)}</div>
 <div class="feedback"></div></div>`)+`<div class="hero-controls" role="group" aria-label="Explore by workflow">${crew.slice(0,3).map(([k,role],i)=>'<button aria-label="'+role+'" data-role-step="'+i+'">'+portrait(k)+'<span>'+role+'</span><i></i></button>').join('')}<button class="motion-toggle" aria-label="Pause hero animation"></button></div>`;
 $('.hero-copy .actions').before($('.hero-controls',heroPanel));
 heroElapsed=reduceMotion.matches?4200:0;heroLast=0;heroStep=-1;heroPaused=reduceMotion.matches;heroPaint();heroClock();
}
const steps=[['Ticket assigned','Anna Lee · 9:00 AM'],['Work order signed','Riverside Plaza · #2236'],['Invoice paid','$1,240.00 · #4812']];
function heroPaint(){
 if(isSkyC() && $('.screen-stage',heroPanel))return paintStage();
 const card=$('.product-visual',heroPanel);if(!card)return;
 const t=heroElapsed;const idx=t<heroTimes[1]?0:t<heroTimes[2]?1:2;
 const phase=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))),ease=p=>p*p*(3-2*p);
 if(idx!==heroStep){
  heroStep=idx;card.dataset.step=idx;
  $('.feedback',card).classList.remove('up');
  const phoneEl=$('.handset',card);
  phoneEl.outerHTML=phone(idx===1?10:7,'hero');
  $('.feedback',card).innerHTML=portrait(crew[idx][0])+'<span><b>'+steps[idx][0]+'</b><small>'+steps[idx][1]+'</small></span>'+tick();
  $$('.hero-controls [data-role-step]').forEach((b,i)=>b.setAttribute('aria-pressed',i===idx));
  $('.pointer img',card).src='assets/NL-'+crew[idx][0]+'.webp';
 }
 const drag=ease(phase(800,2600)),pick=ease(phase(0,800)),show=t>2600;
 const dropX=37,dropY=39;
 const x=57+7*pick-(64-dropX)*drag,y=2+3*pick+(dropY-5)*drag-7*Math.sin(drag*Math.PI);
 const ticket=$('.hero-ticket',card),hand=$('.pointer',card);
 ticket.style.left=(64-(64-dropX)*drag)+'%';ticket.style.top=(4+(dropY-4)*drag-7*Math.sin(drag*Math.PI))+'%';ticket.style.opacity=1-phase(2400,2650);
 hand.style.left=(idx===2?66-19*ease(phase(10350,12300)):x)+'%';
 hand.style.top=(idx===2?19+48*ease(phase(10350,12300)):y)+'%';
 hand.style.opacity=idx===0?1-phase(2800,3400):idx===2?phase(10200,10900)*(1-phase(12500,13000)):0;
 $('.dispatch',card).classList.toggle('done',show);$('.dispatch',card).classList.toggle('select',t>750);
 $('.handset',card).classList.toggle('done',idx===0?t>3140:idx===1?t>8000:true);
 $('.hero-invoice',card).classList.toggle('done',t>12450);
 card.style.setProperty('--travel',phase(2550,4120));card.style.setProperty('--stroke',1-phase(5950,7960));
 $('.feedback',card).classList.toggle('up',idx===0?t>3200:idx===1?t>8070:t>12500);
 const current=$('.hero-controls [aria-pressed=true] i');if(current)current.style.width=100*phase(heroTimes[idx],heroTimes[idx+1])+'%';
 const toggle=$('.motion-toggle'),name=heroPaused?'Play hero animation':'Pause hero animation';
 if(toggle.title!==name){toggle.title=name;toggle.setAttribute('aria-label',name);toggle.innerHTML=icon(heroPaused?'play':'pause')}
}
function heroClock(){
 cancelAnimationFrame(heroFrame);heroLast=0;
 if(!heroOn||heroPaused||document.hidden||$('#popup').open||!heroPanel.firstChild)return;
 function loop(ms){heroElapsed=(heroElapsed+(heroLast?Math.min(ms-heroLast,200):0))%heroTimes[3];heroLast=ms;heroPaint();heroFrame=requestAnimationFrame(loop)}
 heroFrame=requestAnimationFrame(loop)
}
$('.hero-copy').addEventListener('click',e=>{
 const b=e.target.closest('.hero-controls button');if(!b)return;
 if(b.hasAttribute('data-role-step')){let i=+b.dataset.roleStep;heroElapsed=heroTimes[i]+(heroPaused?3640:0)}
 else heroPaused=!heroPaused;
 heroPaint();heroClock();
});
document.addEventListener('visibilitychange',heroClock);
new IntersectionObserver(es=>{heroOn=es[0].isIntersecting;heroClock()},{threshold:.18}).observe(heroPanel);
reduceMotion.addEventListener('change',()=>{heroPaused=reduceMotion.matches;if(heroPaused)heroElapsed=heroTimes[Math.max(0,heroStep)]+3900;heroPaint();heroClock()});

function showTokens(){if(isSkyC())return selectPanel('colors');const section=$('#choose-colors');if(section)pop.scrollTop+=section.getBoundingClientRect().top-$('.modal-head',pop).getBoundingClientRect().bottom}
function tokenGuide(get){
 const selected=schemes[root.dataset.palette];
 const row=(list)=>'<div class="swatches token-list">'+list.map(([label,k,desc])=>'<button type="button" data-copy="'+get(k)+'" title="Sao chép '+get(k)+'"><i style="background:'+get(k)+'"></i><b>'+label+'</b><span>'+get(k)+'</span><small>'+desc+'</small></button>').join('')+'</div>';
 return '<section><h3>Primary và Secondary · '+selected.name+'</h3><p>Chọn một màu để sao chép mã HEX. Mẫu bên dưới dùng nền hero của concept C.</p>'+
 '<div class="live-pair"><b>Office to field.</b><button class="btn primary" data-book>Book a demo</button><button class="btn secondary" data-tour="0">Try the board</button></div>'+
 row([['Primary','primary','Đặt demo'],['On primary','on-primary','Chữ trên nút chính'],['Secondary','secondary','Chữ và viền nút phụ'],['Accent','hero-accent','Điểm nhấn hero'],['Hover','primary-hover','Rê chuột'],['Pressed','primary-pressed','Nhấn giữ'],['Focus','focus','Bàn phím trên nền trắng'],['Disabled','disabled','Nút chưa khả dụng']])+
 '<h3>Chữ và bề mặt</h3>'+row([['Headline','hero-ink','Tiêu đề hero'],['Body','hero-copy','Đoạn văn hero'],['Hero','hero-bg','Nền mở đầu'],['Surface','surface','Nền phụ'],['Ink','ink','Tiêu đề trên trắng'],['Text','text','Nội dung trên trắng'],['Border','line','Đường phân cách'],['Paper','paper','Nền trang']])+
 '<h3>Trạng thái dùng chung</h3>'+row([['Success','success','Đã đồng bộ'],['Warning','warning','Chờ kết nối'],['Error','error','Gửi thất bại'],['Info','info','Có cập nhật']])+
 '<p>Đặt chữ hoặc biểu tượng trạng thái trên nền trắng, luôn kèm nhãn. Giữ màu chức năng của màn hình NL và MS7 khi đổi bảng màu ESS. Midnight dùng Secondary #08688B trên nền trắng.</p><a class="link export" href="ess-tokens.json" download>'+icon('download')+' Tải mã màu JSON</a></section>'
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-copy]');if(!b)return;
 const value=b.dataset.copy,feedback=$('span',b);
 try{await navigator.clipboard.writeText(value);feedback.textContent='Đã sao chép';setTimeout(()=>feedback.textContent=value,1400)}
 catch{const range=document.createRange();range.selectNodeContents(feedback);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range)}
});
