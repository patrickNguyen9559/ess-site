'use strict';
function iconSection(){
 return `<section id="icons"><div class="nl-heading"><div><span class="ds-kicker">NEXT LEVEL ERP &nbsp; / &nbsp; MS7</span><h3>42 icon Next Level</h3></div><div class="ds-downloads"><a download href="NL-Icons.zip">${icon('download')} NL-Icons.zip</a></div></div>
 <p>Lưới 24 × 24 px, nét 1,75 px, đầu và góc bo tròn. Bản hai màu dùng Graphite với một chi tiết Sky hoặc cam. Dùng bản đơn sắc theo màu chữ cho thanh công cụ và nút nhỏ.</p>
 <div class="nl-picker"><input type="search" id="nl-query" aria-label="Tìm icon" placeholder="Tìm icon, ví dụ hóa đơn…" autocomplete="off">
 <select id="nl-group" aria-label="Phân hệ"><option value="">Tất cả phân hệ</option>${nlGroups.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')}</select>
 <select id="nl-style" aria-label="Kiểu icon"><option value="duo">Hai màu</option><option value="mono">Đơn sắc</option></select>
 <select id="nl-size" aria-label="Kích thước"><option>16 px</option><option>20 px</option><option>24 px</option><option selected>32 px</option><option>48 px</option></select></div>
 <div class="nl-chosen"></div><div class="nl-info" role="status"></div><div class="nl-grid"></div>
 <p>Chọn một icon để xem chi tiết. Tệp ZIP có SVG riêng, sprite, danh mục JSON và hướng dẫn dùng trong Figma, HTML hoặc Blazor. Với nút chỉ có icon, đặt tên thao tác bằng aria-label.</p></section>`;
}
function startGallery(){
 const grid=$('.nl-grid',pop),detail=$('.nl-chosen',pop),note=$('.nl-info',pop);
 let selected='schedule',svg='',kind='duo';
 const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim();
 function choose(id){
  selected=id;
  $$('.nl-grid button',pop).forEach(b=>b.setAttribute('aria-pressed',b.dataset.glyph===id));
  detail.hidden=!id;
  if(!id)return;
  const g=nlGlyphs.find(row=>row[0]===id),mono=kind==='mono',size=parseInt($('#nl-size',pop).value);
  svg=nlIcon(id,size,mono,true);
  detail.innerHTML='<div class="nl-lens">'+nlIcon(id,54,mono)+'</div><div><b>'+g[1]+'</b><small>nl-'+id+' · '+size+' px</small></div><div class="ds-downloads"><button data-clip class="ds-back">Sao chép SVG</button><a href="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)+'" download="nl-'+id+'-'+kind+'.svg">'+icon('download')+' SVG</a></div>';
  $('[data-clip]',detail).onclick=async e=>{
   const b=e.currentTarget;
   try{await navigator.clipboard.writeText(svg);b.textContent='Đã sao chép';setTimeout(()=>b.textContent='Sao chép SVG',1600)}
   catch{const text=document.createElement('textarea');text.value=svg;text.setAttribute('aria-label','Mã SVG để sao chép');detail.append(text);text.select()}
  };
 }
 function render(){
  const query=plain($('#nl-query',pop).value),group=$('#nl-group',pop).value,size=parseInt($('#nl-size',pop).value);
  kind=$('#nl-style',pop).value;
  const results=nlGlyphs.filter((g,i)=>(!group||Math.floor(i/6)===+group)&&plain(g.slice(0,3).join(' ')+' '+nlGroups[Math.floor(i/6)]).includes(query));
  grid.innerHTML=results.map(([id,label])=>'<button data-glyph="'+id+'">'+nlIcon(id,size,kind==='mono')+'<span>'+label+'</span></button>').join('');
  note.textContent=results.length?results.length+' / 42 icon':'Không tìm thấy icon. Thử tên khác hoặc chọn tất cả phân hệ.';
  choose(results.some(r=>r[0]===selected)?selected:results[0]?.[0]);
 }
 grid.onclick=e=>{const b=e.target.closest('button');if(b){choose(b.dataset.glyph);if(detail.getBoundingClientRect().top<$('.modal-head',pop).getBoundingClientRect().bottom)pop.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'})}};
 $$('.nl-picker>*',pop).forEach(el=>el.oninput=render);render();
}
const dsPages=[['overview','Tổng quan'],['colors','Màu sắc'],['type','Kiểu chữ'],['components','Components'],['fields','Form fields'],['avatars','Avatar'],['glass','Kính mờ'],['icons','Icon NL'],['motion','Motion'],['product','NL & MS7']];
function selectPanel(id,animate=true){
 ESSPickers.close();
 if(id==='choose-colors')id='colors';
 const dest=dsPages.findIndex(d=>d[0]===id);if(dest<0)return;
 const prev=dsPages.findIndex(d=>d[0]===pop.dataset.section);
 pop.dataset.section=id;
 $$('.ds-index button',pop).forEach(b=>b.setAttribute('aria-pressed',b.dataset.jump===id));
 $$('.modal-body>section',pop).forEach(s=>{s.hidden=s.id!==(id==='colors'?'ds-colors':id)});
 pop.scrollTop=0;
 if(animate&&prev!==dest)pageIn($('#'+(id==='colors'?'ds-colors':id),pop),prev>dest?-1:1);
 if(location.protocol!=='file:'){const u=new URL(location.href);u.hash=id==='overview'?'':id;history.replaceState(null,'',u.href)}
}
function motionSection(){
 const rules=[
 ['Điều hướng','220 ms','Gạch chân chạy từ trái sang phải trên liên kết và mục điều hướng. Nút thao tác và tab kính chỉ đổi màu hoặc vị trí khi rê chuột.'],
 ['Tiến độ cuộn','3 px','Thanh cam sát mép trên cho biết phần nội dung đã cuộn. Mỗi hộp thoại có tiến độ riêng. Có thể cuộn bằng cảm ứng, chuột hoặc bàn phím.'],
 ['Nút và icon','180 ms','Nút thu còn 98% khi nhấn. Nút phụ nhích lên 1 px khi rê chuột.'],
 ['Focus','180 ms','Viền màu 2 px và bóng lan dần trong 16 px. Dùng Sky cho lựa chọn và trường nhập, cam cho nút chính hoặc trường báo lỗi.'],
 ['Chuyển trang','320 ms','Nội dung mới trượt 16 px từ bên phải và hiện dần. Quay lại thì đổi hướng. Giữ thanh điều hướng cố định.'],
 ['Mở và thu gọn','260 / 200 ms','Chiều cao thay đổi theo nội dung. Dấu cộng xoay 45°. Bấm lần nữa để đảo chiều ngay.'],
 ['Đổi ảnh sản phẩm','340 / 480 ms','Đổi độ trong suốt trong 340 ms và vị trí trong 480 ms. Giữ nguyên tiêu đề.']
 ];
 return `<section id="motion"><h3>Chuyển động và phản hồi</h3>
 <p>Thử rê chuột lên đường dẫn, đổi bước công việc và mở phần chi tiết bên dưới.</p>
 <div class="motion-lab"><div class="ds-role"><button data-step="0" aria-pressed="true">Dispatch</button><button data-step="1" aria-pressed="false">MS7</button><button data-step="2" aria-pressed="false">Accounting</button></div>
 <div id="motion-sample" aria-live="polite"></div>
 <div class="answers"><details><summary>Chi tiết chuyển động</summary><p>Khung nội dung thay đổi chiều cao trong 260 ms khi mở và 200 ms khi đóng. Tiêu đề giữ nguyên vị trí.</p></details></div></div>
 <div class="motion-rules">${rules.map(r=>'<div><b>'+r[0]+'</b><code>'+r[1]+'</code><span>'+r[2]+'</span></div>').join('')}</div>
 <p>Đường cong chuyển động <code>cubic-bezier(.22, 1, .36, 1)</code>. Khi bật giảm chuyển động, nội dung đổi tức thì, bản xem trước dừng ở kết quả và người xem tự chọn bước.</p>
 <div class="ds-timing"><span>Dispatch · 5,3 s</span><span>Field Service · 4,7 s</span><span>Accounting · 5,4 s</span></div><button class="ds-back" data-close>Xem chu kỳ 15,4 giây trên trang</button></section>`;
}
function motionLab(){
 let step=0;
 const samples=[['assign','Ticket assigned','Open Schedule Board',0],['signature','Work order signed','Open Mobile Service 7',10],['invoice','Invoice delivered','Open invoicing',3]];
 function jump(n,animate=true){
  const [id,title,label,to]=samples[n],el=$('#motion-sample',pop);
  el.innerHTML=nlIcon(id,38)+'<b>'+title+'</b><button class="ess-line" data-tour="'+to+'">'+label+'</button>';
  $$('[data-step]',pop).forEach((b,i)=>b.setAttribute('aria-pressed',n===i));
  if(animate)pageIn(el,n<step?-1:1);step=n;
 }
 $$('[data-step]',pop).forEach((b,i)=>b.onclick=()=>jump(i));
 jump(0,false);
 const slider=$('#blur-demo',pop),demo=$('#glass-demo',pop);
 slider.oninput=()=>{
  for(const token of ['--ess-button-blur','--ess-card-blur'])demo.style.setProperty(token,slider.value+'px');
  $('#blur-value',pop).textContent=slider.value+' px';
 };
 $('#reset-frost',pop).onclick=()=>{slider.value=slider.defaultValue;slider.oninput()};
 const backgrounds=$$('[data-glass-bg]',pop);
 for(const btn of backgrounds)btn.onclick=()=>{
  demo.classList.toggle('show-ms7',btn.dataset.glassBg==='ms7');
  for(const other of backgrounds)other.setAttribute('aria-pressed',String(btn===other));
 };
 const email=$('#email-demo',pop);
 const validate=()=>{const invalid=!email.validity.valid;email.setAttribute('aria-invalid',invalid);$('#email-help',pop).textContent=invalid?'Kiểm tra lại địa chỉ email.':'Dùng địa chỉ mẫu để thử, ví dụ demo@example.com.'};
 email.oninput=validate; email.onblur=validate;
}
