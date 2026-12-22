'use strict';
// Native text controls and custom ESS date, time, list and suggestion pickers.
function fieldSection(){
 const field=(id,label,control,hint='')=>`<div class="field-item"><label for="sample-${id}">${label}</label>${control}${hint?'<small id="hint-'+id+'">'+hint+'</small>':''}</div>`;
 const input=(id,label,type,attrs,hint='')=>field(id,label,`<input class="ess-input" id="sample-${id}" type="${type}" ${attrs} ${hint?'aria-describedby="hint-'+id+'"':''}>`,hint);
 const pick=(label,type,attrs='')=>`<label class="ess-choice"><input type="${type}" ${attrs}><span>${label}</span></label>`;
 return `<section id="fields">
  <div class="field-head"><h3>Form fields</h3><button type="button" class="ds-back" id="fields-reset">Đặt lại mẫu</button></div>
  <p>Bấm vào ô để mở bảng chọn. Dùng phím mũi tên để di chuyển, Enter để chọn và Esc để đóng.</p>
  <form class="ess-fields" id="sample-fields" autocomplete="off" novalidate>
   <fieldset><legend>Nhập liệu</legend><div class="field-grid">
    ${input('name','Text · Customer','text','placeholder="Customer name" maxlength="80"')}
    ${input('lookup','Search · Work order','search','list="ticket-options" placeholder="Search tickets"')}
    <datalist id="ticket-options"><option value="#2236 · Door repair"></option><option value="#2241 · Inspection"></option><option value="#2245 · Maintenance"></option></datalist>
    ${input('email','Email','email','placeholder="name@example.com"','Dùng email mẫu để thử.')}
    ${input('phone','Phone','tel','placeholder="(555) 010-2236"')}
    ${input('qty','Number · Technicians','number','value="2" min="1" max="99" step="1"')}
    ${field('pass','Password',`<div class="field-secret"><input class="ess-input" type="password" id="sample-pass" autocomplete="new-password" placeholder="Sample only"><button type="button" aria-controls="sample-pass" aria-pressed="false" aria-label="Hiển thị mật khẩu mẫu" id="show-pass">Hiện</button></div>`)}
   </div></fieldset>
   <fieldset><legend>Lựa chọn</legend><div class="field-grid">
    ${field('topic','Dropdown list · Service','<select class="ess-input" id="sample-topic"><option>Dispatch</option><option>Field Service</option><option>Accounting</option><option>Sales</option><option>Purchasing</option><option>Warehouse</option></select>')}
    ${input('date','Date · Visit','date','')}
    ${input('time','Time · Start','time','value="09:00"')}
    <div role="group" aria-labelledby="check-label" class="pick-group"><b id="check-label">Checkbox · Notify</b>${pick('Dispatcher','checkbox','checked')}${pick('Technician','checkbox')}</div>
    <div role="radiogroup" aria-labelledby="priority-label" class="pick-group"><b id="priority-label">Radio · Priority</b>${pick('Standard','radio','name="sample-priority" checked')}${pick('Urgent','radio','name="sample-priority"')}</div>
    <div role="group" aria-labelledby="switch-label" class="pick-group"><b id="switch-label">Switch · Mobile Service 7</b>${pick('Sync work orders','checkbox','role="switch" checked')}${pick('Offline mode','checkbox','role="switch"')}</div>
   </div></fieldset>
   <fieldset><legend>Ghi chú và tệp</legend><div class="field-grid field-extra">
    ${field('notes','Textarea · Notes','<textarea class="ess-input" id="sample-notes" rows="4" maxlength="240" placeholder="Add a service note"></textarea><output id="note-count" for="sample-notes">0 / 240</output>')}
    <div>${input('file','File · Attachment','file','accept="image/*,.pdf"','Chỉ hiện tên tệp trên thiết bị.')}
    ${field('range','Range · Time on site','<div class="field-range"><input id="sample-range" type="range" min="15" max="240" step="15" value="45"><output for="sample-range" id="range-minutes">45 min</output></div>')}</div>
   </div></fieldset>
   <fieldset><legend>Trạng thái</legend><div class="field-grid">
   ${input('ref','Read only','text','readonly value="NL-2236"')}
   ${input('off','Disabled','text','disabled value="Not available"')}
   ${input('error','Error · Email','email','value="demo@" required aria-invalid="true"','Nhập địa chỉ email đầy đủ.')}
   </div></fieldset>
  </form>
  <p>Trường cao 48 px, bo góc 12 px, nền kính mờ 4 px. Dùng quầng Sky cho trường đang nhập và quầng cam cho lỗi kèm hướng dẫn sửa. Mẫu này chỉ chạy trên thiết bị.</p>
 </section>`;
}
function initFields(panel){
 const form=panel.querySelector('#sample-fields');
 const byId=id=>panel.querySelector('#'+id);
 const password=byId('sample-pass'),reveal=byId('show-pass');
 function showPassword(show){
  password.type=show?'text':'password';
  reveal.textContent=show?'Ẩn':'Hiện';
  reveal.setAttribute('aria-pressed',String(show));
 }
 function syncCounters(){
  byId('note-count').value=byId('sample-notes').value.length+' / 240';
  byId('range-minutes').value=byId('sample-range').value+' min';
 }
 function validate(input){
  const valid=input.validity.valid;
  input.setAttribute('aria-invalid',String(!valid));
  const hint=byId(input.getAttribute('aria-describedby'));
  hint.textContent=valid?(input.value?'Email hợp lệ.':'Dùng email mẫu để thử.'):'Nhập địa chỉ email đầy đủ.';
 }
 const emails=Array.from(form.querySelectorAll('[type=email]'));
 emails.forEach(el=>{
  byId(el.getAttribute('aria-describedby')).setAttribute('aria-live','polite');
  el.oninput=el.onblur=()=>validate(el);
 });
 reveal.onclick=()=>showPassword(password.type==='password');
 form.onsubmit=e=>e.preventDefault();
 form.addEventListener('input',syncCounters);
 byId('fields-reset').onclick=()=>{
  form.reset();showPassword(false);syncCounters();emails.forEach(validate);
 };
}
