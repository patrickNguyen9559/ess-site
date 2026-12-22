'use strict';
// The backing controls supply form values only. All visible menus are rendered by ESS.
const ESSPickers=(()=>{
 const two=n=>String(n).padStart(2,'0');
 const iso=d=>d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate());
 const asDate=value=>new Date(value+'T12:00:00');
 const displayDate=v=>v?v.split('-').reverse().join('/'):'dd/mm/yyyy';
 const displayTime=v=>{if(!v)return 'hh:mm AM';const [h,m]=v.split(':');return two(+h%12||12)+':'+m+' '+(+h>=12?'PM':'AM')};
 const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
 const icons={
  date:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M7.5 3v4M16.5 3v4M3 10h18M8 15h2M14 15h2',
  time:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
  list:'m6 9 6 6 6-6',prev:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',check:'m5 12 4 4 10-10'
 };
 const glyph=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
 function make(tag,cls,text){
  const el=document.createElement(tag);el.className=cls;
  if(text!=null)el.textContent=text;
  return el;
 }
 function button(cls,text,click){
  const el=make('button',cls,text);el.type='button';el.onclick=click;return el;
 }
 const focus=el=>el?.focus({preventScroll:true});
 const moveDate=(d,days)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+days,12);
 let active=null,serial=0;
 function close(restore=false){
  if(!active)return;
  const {anchor,panel,events}=active;
  active=null;events.abort();
  anchor.setAttribute('aria-expanded','false');
  anchor.removeAttribute('aria-activedescendant');
  anchor.removeAttribute('aria-controls');
  panel.remove();
  if(restore&&anchor.isConnected)focus(anchor);
 }
 function place(){
  if(!active)return;
  const {anchor,panel,kind}=active;
  const r=anchor.getBoundingClientRect();
  const bounds=anchor.closest('dialog')?.getBoundingClientRect();
  if(!r.width||!anchor.isConnected||(bounds&&(r.bottom<bounds.top||r.top>bounds.bottom))){close();return}
  const v=window.visualViewport,x=v?.offsetLeft||0,y=v?.offsetTop||0;
  const w=v?.width||innerWidth,h=v?.height||innerHeight;
  const width=Math.min(w-24,kind==='date'?348:kind==='time'?330:Math.max(210,r.width));
  const below=y+h-r.bottom-20,above=r.top-y-20;
  panel.style.width=width+'px';
  panel.style.maxHeight=Math.min(h-24,kind==='list'||kind==='search'?324:440)+'px';
  const ideal=panel.offsetHeight,up=below<ideal&&above>below;
  const room=Math.max(above,below);
  if(ideal>room&&room>=238)panel.style.maxHeight=room+'px';
  const height=panel.offsetHeight;
  const left=w<480&&width>r.width?x+(w-width)/2:Math.max(x+12,Math.min(r.left,x+w-width-12));
  const top=Math.max(y+12,Math.min(up?r.top-height-8:r.bottom+8,y+h-height-12));
  panel.style.left=Math.round(left)+'px';
  panel.style.top=Math.round(top)+'px';
  panel.style.transformOrigin=up?'center bottom':'center top';
 }
 function scrollToOption(el,center=false){
  if(!el)return;
  const box=el.closest('.esp-column')||active?.panel;
  if(!box)return;
  const a=el.getBoundingClientRect(),b=box.getBoundingClientRect();
  if(center)box.scrollTop+=(a.top+a.bottom-b.top-b.bottom)/2;
  else if(a.top<b.top+6)box.scrollTop+=a.top-b.top-6;
  else if(a.bottom>b.bottom-6)box.scrollTop+=a.bottom-b.bottom+6;
 }
 function open(ctx){
  if(active?.anchor===ctx.anchor){if(ctx.kind!=='search')close(true);return}
  close();
  const {anchor,kind,label}=ctx;
  const panel=make('div','ess-picker-panel esp-'+kind);
  const events=new AbortController(),opts={signal:events.signal,capture:true};
  active={...ctx,panel,events};
  panel.id=anchor.id+'-panel';
  panel.setAttribute('role',kind==='list'||kind==='search'?'listbox':'dialog');
  panel.setAttribute('aria-label',label);
  anchor.setAttribute('aria-expanded','true');
  anchor.setAttribute('aria-controls',panel.id);
  const owner=anchor.closest('dialog')||document.body;
  if(panel.showPopover)panel.setAttribute('popover','manual');
  owner.append(panel);
  if(panel.showPopover)panel.showPopover();
  const inside=node=>panel.contains(node)||anchor.contains(node);
  document.addEventListener('pointerdown',e=>{if(!inside(e.target))close()},opts);
  document.addEventListener('focusin',e=>{if(!inside(e.target))close()},opts);
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true);return}
   if(e.key==='Tab'&&panel.contains(e.target)){
    const stops=Array.from(panel.querySelectorAll('button:not(:disabled):not([tabindex="-1"])'));
    if(e.shiftKey?e.target===stops[0]:e.target===stops.at(-1)){close(true)}
   }
  },opts);
  owner.addEventListener('close',()=>close(),opts);
  owner.addEventListener('cancel',e=>{e.preventDefault();close(true)},opts);
  window.addEventListener('resize',place,opts);
  window.visualViewport?.addEventListener('resize',place,opts);
  window.visualViewport?.addEventListener('scroll',place,opts);
  document.addEventListener('scroll',e=>{if(!panel.contains(e.target))place()},opts);
  if(kind==='date')calendar(active);
  else if(kind==='time')clock(active);
  else options(active);
 }
 function options(ctx){
  const {source,panel,anchor,kind,choices,commit}=ctx;
  let current=-1,items=[],prefix='',last=0;
  function highlight(i){
   if(!items.length)return;
   current=(i+items.length)%items.length;
   items.forEach((b,j)=>b.classList.toggle('esp-current',current===j));
   anchor.setAttribute('aria-activedescendant',items[current].id);
   scrollToOption(items[current]);
  }
  function show(){
   const query=kind==='search'?source.value.trim().toLowerCase():'';
   panel.replaceChildren();current=-1;anchor.removeAttribute('aria-activedescendant');
   items=choices.filter(o=>!o.disabled&&o.label.toLowerCase().includes(query)).map((o,i)=>{
    const b=button('esp-row','',()=>commit(o.value));
    b.id=panel.id+'-'+i;b.tabIndex=-1;b.setAttribute('role','option');
    b.setAttribute('aria-selected',String(o.value===source.value));
    b.append(make('span','',o.label));
    if(o.value===source.value)b.insertAdjacentHTML('beforeend',glyph('check'));
    b.onpointermove=e=>{if(e.pointerType==='mouse'&&current!==i)highlight(i)};
    panel.append(b);return b;
   });
   if(!items.length)panel.append(make('div','esp-empty','No matching tickets'));
   place();
   let pos=items.findIndex(el=>el.getAttribute('aria-selected')==='true');
   if(pos>=0||kind==='list'||(query&&items.length===1))highlight(Math.max(0,pos));
  }
  panel.onmousedown=e=>e.preventDefault();
  ctx.filter=show;
  ctx.key=e=>{
   let i=current;
   if(e.key==='ArrowDown')i++;
   else if(e.key==='ArrowUp')i=current<0?items.length-1:current-1;
   else if(e.key==='Home'&&kind==='list')i=0;
   else if(e.key==='End'&&kind==='list')i=items.length-1;
   else if(e.key==='Enter'||(e.key===' '&&kind==='list')){
    e.preventDefault();if(current>=0)items[current].click();else close();return;
   }else if(kind==='list'&&e.key.length===1&&!e.ctrlKey&&!e.metaKey){
    const now=Date.now();prefix=(now-last<600?prefix:'')+e.key.toLowerCase();last=now;
    i=items.findIndex(b=>b.textContent.toLowerCase().startsWith(prefix));if(i<0)return;
   }else return;
   e.preventDefault();highlight(i);
  };
  show();
 }
 function calendar({source,panel,commit}){
  const today=iso(new Date()),min=source.min||'0001-01-01',max=source.max||'9999-12-31';
  const clamp=v=>v<min?min:v>max?max:v;
  let cursor=asDate(clamp(source.value||today)),overview=false;
  function setMonth(delta){
   const month=cursor.getMonth()+delta,year=cursor.getFullYear();
   const day=Math.min(cursor.getDate(),new Date(year,month+1,0).getDate());
   cursor=asDate(clamp(iso(new Date(year,month,day,12))));
  }
  function draw(restore='current'){
   const y=cursor.getFullYear(),m=cursor.getMonth(),first=new Date(y,m,1,12);
   const head=make('div','esp-head');
   const title=button('esp-title',overview?String(y):months[m]+' '+y,()=>{overview=!overview;draw()});
   title.insertAdjacentHTML('beforeend',glyph('list'));title.setAttribute('aria-expanded',String(overview));
   head.append(title);
   for(const dir of [-1,1]){
    const name=dir<0?'prev':'next',step=overview?12:1;
    const b=button('esp-nav esp-'+name,'',()=>{setMonth(dir*step);draw(name)});
    b.innerHTML=glyph(name);b.setAttribute('aria-label',(dir<0?'Previous ':'Next ')+(overview?'year':'month'));
    const start=new Date(y,overview?0:m,1,12),end=new Date(y,overview?12:m+1,0,12);
    b.disabled=dir<0?iso(start)<=min:iso(end)>=max;head.append(b);
   }
   const grid=make('div',overview?'esp-months':'esp-days');
   let selected;
   if(overview){
    months.forEach((month,i)=>{
     const b=button('esp-cell',month.slice(0,3),()=>{setMonth(i-m);overview=false;draw()});
     b.disabled=iso(new Date(y,i+1,0,12))<min||iso(new Date(y,i,1,12))>max;
     b.setAttribute('aria-label',month+' '+y);b.setAttribute('aria-pressed',String(i===m));
     b.tabIndex=i===m?0:-1;if(i===m)selected=b;grid.append(b);
    });
   }else{
    for(const day of ['Mo','Tu','We','Th','Fr','Sa','Su'])grid.append(make('span','esp-weekday',day));
    const offset=(first.getDay()+6)%7;
    for(let i=0;i<42;i++){
     const day=moveDate(first,i-offset),value=iso(day);
     const b=button('esp-cell',String(day.getDate()),()=>commit(value));
     b.setAttribute('aria-label',day.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}));
     b.classList.toggle('esp-other',day.getMonth()!==m);
     b.disabled=value<min||value>max;b.tabIndex=-1;
     if(value===today)b.setAttribute('aria-current','date');
     if(value===source.value)b.setAttribute('aria-pressed','true');
     if(value===iso(cursor)){selected=b;b.tabIndex=0}
     grid.append(b);
    }
   }
   grid.onkeydown=e=>{
    const steps={ArrowLeft:-1,ArrowRight:1,ArrowUp:overview?-3:-7,ArrowDown:overview?3:7};
    if(e.key in steps){
     if(overview)setMonth(steps[e.key]);
     else cursor=asDate(clamp(iso(moveDate(cursor,steps[e.key]))));
    }else if(e.key==='PageUp'||e.key==='PageDown')setMonth((e.key==='PageUp'?-1:1)*(overview||e.shiftKey?12:1));
    else if(!overview&&(e.key==='Home'||e.key==='End'))cursor=asDate(clamp(iso(moveDate(cursor,(e.key==='Home'?0:6)-(cursor.getDay()+6)%7))));
    else return;
    e.preventDefault();draw();
   };
   const foot=make('div','esp-foot');
   const currentDay=button('esp-action','Today',()=>commit(today));
   currentDay.disabled=today<min||today>max;
   foot.append(button('esp-subtle','Clear',()=>commit('')),currentDay);
   panel.replaceChildren(head,grid,foot);place();
   const nav=head.querySelector('.esp-'+restore);
   focus(nav&&!nav.disabled?nav:selected);
  }
  draw();
 }
 function clock({source,panel,commit}){
  let [h,m]=(source.value||'09:00').split(':').map(Number);
  const parts=[h%12||12,m,h<12?'AM':'PM'];
  const header=make('div','esp-head'),value=make('strong','esp-time-value');
  value.setAttribute('aria-live','polite');
  header.append(make('b','','Start time'),value);
  const body=make('div','esp-time-grid'),columns=[];
  function time(){return two(parts[0]%12+(parts[2]==='PM'?12:0))+':'+two(parts[1])}
  function setPart(col,i,move=true){
   const list=columns[col],buttons=Array.from(list.children);
   i=(i+buttons.length)%buttons.length;
   parts[col]=col===0?i+1:col===1?i:i?'PM':'AM';
   buttons.forEach((b,k)=>{b.setAttribute('aria-selected',String(k===i));b.tabIndex=i===k?0:-1});
   value.textContent=displayTime(time());
   if(move)focus(buttons[i]);
   scrollToOption(buttons[i],true);
  }
  ['Hour','Minute','Period'].forEach((name,col)=>{
   const group=make('div','esp-part'),list=make('div','esp-column');
   columns.push(list);list.setAttribute('role','listbox');list.setAttribute('aria-label',name);
   group.append(make('span','esp-unit',name),list);body.append(group);
   for(let i=0;i<[12,60,2][col];i++){
    const text=col===2?['AM','PM'][i]:two(i+(col===0?1:0));
    const b=button('esp-cell',text,()=>setPart(col,i));b.setAttribute('role','option');
    b.onkeydown=e=>{
     if(e.key==='ArrowUp'||e.key==='ArrowDown')setPart(col,i+(e.key==='ArrowUp'?-1:1));
     else if(e.key==='Home'||e.key==='End')setPart(col,e.key==='Home'?0:-1);
     else if(e.key==='ArrowLeft'||e.key==='ArrowRight')focus(columns[col+(e.key==='ArrowLeft'?-1:1)]?.querySelector('[aria-selected=true]'));
     else if(e.key==='Enter')commit(time());
     else return;
     e.preventDefault();
    };
    list.append(b);
   }
  });
  const foot=make('div','esp-foot');
  foot.append(button('esp-subtle','Clear',()=>commit('')),button('esp-action','Done',()=>commit(time())));
  panel.append(header,body,foot);place();
  [parts[0]-1,parts[1],parts[2]==='PM'?1:0].forEach((i,c)=>setPart(c,i,false));
  focus(columns[0].querySelector('[aria-selected=true]'));
 }
 function mount(root){
  close();
  const sources=root.querySelectorAll('select:not([multiple]),input[type="date"],input[type="time"],input[list]');
  for(const source of sources){
   if(source.dataset.essPicker)continue;
   const kind=source.list?'search':source.tagName==='SELECT'?'list':source.type;
   const choices=Array.from(source.list?.options||source.options||[],o=>({
    label:o.label||o.value,value:o.value,disabled:o.disabled
   }));
   const search=kind==='search',required=source.required,initialValue=source.value;
   const labelEl=source.labels?.[0];
   const label=labelEl?.textContent.trim()||source.getAttribute('aria-label')||'Choose value';
   const anchor=search?source:make('button','ess-input ess-picker-trigger');
   source.dataset.essPicker=kind;
   if(!source.id)source.id='ess-control-'+(++serial);
   if(search){
    source.removeAttribute('list');anchor.setAttribute('autocomplete','off');anchor.setAttribute('aria-autocomplete','list');
   }else{
    anchor.type='button';anchor.id=source.id+'-trigger';anchor.disabled=source.disabled;
    if(labelEl)labelEl.htmlFor=anchor.id;
    else anchor.setAttribute('aria-label',label);
    source.hidden=true;source.tabIndex=-1;source.required=false;
    if(kind!=='list')source.type='hidden';
    source.after(anchor);
    const visibleValue=make('span','esp-label');
    visibleValue.id=anchor.id+'-value';
    anchor.append(visibleValue);
    anchor.setAttribute('aria-describedby',[visibleValue.id,source.getAttribute('aria-describedby')].filter(Boolean).join(' '));
    anchor.insertAdjacentHTML('beforeend',glyph(kind));
   }
   const isList=kind==='list'||search;
   if(isList)anchor.setAttribute('role','combobox');
   if(required)anchor.setAttribute('aria-required','true');
   anchor.setAttribute('aria-expanded','false');anchor.setAttribute('aria-haspopup',isList?'listbox':'dialog');
   function refresh(){
    if(search)return;
    const v=source.value;
    anchor.querySelector('.esp-label').textContent=kind==='date'?displayDate(v):kind==='time'?displayTime(v):source.selectedOptions[0]?.label||'Choose';
    anchor.classList.toggle('esp-blank',!v&&kind!=='list');
    if(v){
     anchor.removeAttribute('aria-invalid');
     if(anchor.nextElementSibling?.classList.contains('esp-error'))anchor.nextElementSibling.remove();
    }
   }
   let committing=false;
   function commit(v){
    source.value=v;refresh();close(true);
    committing=true;
    try{
     source.dispatchEvent(new Event('input',{bubbles:true}));
     source.dispatchEvent(new Event('change',{bubbles:true}));
    }finally{committing=false}
   }
   const ctx={source,kind,choices,label,anchor,commit};
   anchor.addEventListener('click',()=>open(ctx));
   anchor.addEventListener('keydown',e=>{
    if(active?.anchor===anchor){active.key?.(e);return}
    if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();open(ctx)}
   });
   if(search)source.addEventListener('input',()=>{
    if(committing)return;
    if(active?.anchor===anchor)active.filter();else if(document.activeElement===anchor)open(ctx);
   });
   else source.addEventListener('change',refresh);
   source.form?.addEventListener('reset',()=>{
    close();queueMicrotask(()=>{
     if(kind==='date'||kind==='time')source.value=initialValue;
     refresh();
    });
   });
   if(required)source.form?.addEventListener('submit',e=>{
    if(source.value||source.disabled)return;
    e.preventDefault();e.stopImmediatePropagation();anchor.setAttribute('aria-invalid','true');
    if(!anchor.nextElementSibling?.classList.contains('esp-error')){
     const error=make('small','esp-error','Please select a date.');error.setAttribute('role','alert');anchor.after(error);
    }
    anchor.focus();open(ctx);
   },true);
   refresh();
  }
 }
 return {mount,close};
})();
