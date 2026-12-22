'use strict';
function showOptionC(){
 updateHistory(true);
 const t=skyC;
 const swatch=(name,value,use,large=false)=>`<button class="ds-chip ${large?'large':''}" data-copy="${value}" title="Sao chép ${value}"><i style="background:${value}"></i><b>${name}</b><span>${value}</span><small>${use}</small></button>`;
 const mainColors=[['ESS Sky',t.brand,'Nhận diện ESS, tab và icon'],['Neon Orange',t.primary,'Nút chính trên nền trắng'],['Graphite',t.headline,'Tiêu đề, nội dung và icon trên trắng']];
 const colors=[['Màu kính',t.glass.button.default,'Độ đục 82%'],['Nền trang',t.background,'Nền chuẩn'],['Chữ phụ',t.onDisabled,'Nút vô hiệu'],['Focus',t.focus,'Quầng Sky'],['Hover',t.hover,'Rê chuột'],['Pressed',t.pressed,'Nhấn giữ'],['Chữ trên nút',t.onPrimary,'Nút đặt demo'],['Nền phụ',t.surface,'Các khối nội dung'],['Đang chọn',t.selected,'Tab và nhãn'],['Đường viền',t.border,'Khung, phân cách'],['Vô hiệu',t.disabled,'Chữ '+t.onDisabled]];
 const states=[['Mặc định','',t.primary],['Rê chuột','is-hover',t.hover],['Nhấn giữ','is-pressed',t.pressed],['Focus','is-focus','Quầng cam · 16 px'],['Vô hiệu','is-disabled',t.disabled]];
 const exportLinks=`<div class="ds-downloads"><a href="css/ess-sky.css" download>${icon('download')} CSS</a><a href="option-c.json" download>${icon('download')} JSON</a><a href="ESS-Palettes.png" download>${icon('download')} PNG</a><a class="kit-link" href="ess-ui-kit.zip" download>${icon('download')} UI kit</a></div>`;
 modal('ESS Design System',`
 <div class="ds-index" role="group" aria-label="Các phần trong Design System">${dsPages.map(([id,n])=>'<button data-jump="'+id+'">'+n+'</button>').join('')}</div>
 <section id="overview">
 <div class="ds-intro">
 <div><span class="ds-kicker">ESS &nbsp; / &nbsp; OPTION C</span><h3>ESS Sky</h3><p>Thiết kế cho Next Level ERP và Mobile Service 7. Nền Sky, kính mờ và nút cam chữ trắng.</p>
 <button class="btn primary" data-close>Xem Option C</button></div>
 <div class="ds-cover" role="img" aria-label="Kỹ thuật viên dùng MS7"></div>
 </div>
 <div class="ds-tools"><b>Tài nguyên cho thiết kế và lập trình</b>${exportLinks}</div>
 <div class="ds-overview">
 <button data-jump="colors"><i class="tone-demo"><i></i><i></i><i></i></i><b>Color system</b><small>Màu gốc và độ tương phản</small></button>
 <button data-jump="type"><i class="font-demo">Aa</i><b>Font system</b><small>Poppins và Inter trên desktop, mobile</small></button>
 <button data-jump="components"><i class="cta-demo">Book a demo</i><b>Component system</b><small>Nút, tab, ô nhập và trạng thái</small></button>
 <button data-jump="icons"><i>${nlIcon('schedule',34)} ${nlIcon('signature',34)} ${nlIcon('inventory',34)}</i><b>42 icon Next Level</b><small>SVG hai màu và đơn sắc</small></button>
 <button data-jump="motion"><i class="line-demo"><span></span></i><b>Motion</b><small>Hover, chuyển trang, mở và thu gọn</small></button>
 <button data-jump="product"><i class="avatars-demo">${roleAvatar('dispatch')}${roleAvatar('field-service')}${roleAvatar('accounting')}</i><b>Next Level và MS7</b><small>Hình sản phẩm và nhân vật</small></button>
 </div>
 <details class="other-themes"><summary>So sánh với các bảng màu trước</summary><div class="palette-grid">${schemeList()}</div></details>
 </section>
 <section id="ds-colors"><h3>Bảng màu chủ đạo</h3><p>Chọn một ô màu để sao chép mã HEX.</p>
 <div class="ds-chips ds-big">${mainColors.map(d=>swatch(...d,true)).join('')}</div>
 <div class="ds-chips">${colors.map(d=>swatch(...d)).join('')}</div>
 <p>Nút chính dùng màu cam ESS ${t.primary}, nền đặc, giữ đúng màu cam của site ESS. Chữ trắng đậm 19 px có độ tương phản ${t.ratio.replace('.',',')}∶1. Với nhãn nhỏ, dùng chữ Graphite trên kính Sky.</p>
 <div class="ds-fill"><button class="btn primary" data-book>Book a demo</button><div><b>Cam ESS</b><code>#EF6C17 · blur(4px)</code></div></div>
 </section>
 <section id="components"><h3>Nút và trạng thái</h3>
 <div class="ds-states">${states.map(([label,state,hex])=>`<div><span class="ds-action ${state}">Book a demo</span><b>${label}</b><small>${hex}</small></div>`).join('')}</div>
 <p>Nút chính dùng chữ trắng đậm 19 px. Nút cao 44 px trên thanh điều hướng, 52 px ở phần mở đầu và 48 px trên điện thoại. Nút phụ và tab dùng kính Sky với chữ Graphite.</p>
 <div class="button-glass-example"><div class="ds-sandbox"><button class="btn primary" data-book>Book a demo</button><button class="btn secondary" data-tour="0"><i>${icon('play')}</i> Try the board</button><button class="btn primary" disabled>Continue</button></div>
 <div class="ds-role" role="group" aria-label="Trạng thái tab">${crew.slice(0,3).map((c,i)=>`<button data-demo-role="${i}" aria-pressed="${i===0}">${c[1]}</button>`).join('')}</div>
 <p id="ds-role-label" aria-live="polite">Dispatch · Gán ticket cho kỹ thuật viên trong Next Level.</p></div>
 <button class="ds-back" data-jump="glass">Thử độ mờ của nút và thẻ</button><h3>Nhập liệu</h3><button class="ds-back" data-jump="fields">Xem tất cả Form fields</button><div class="ds-form"><div><label for="email-demo">Work email</label><input class="ess-input" id="email-demo" type="email" aria-describedby="email-help" placeholder="name@company.com" autocomplete="off"><small id="email-help" aria-live="polite">Dùng địa chỉ mẫu để thử, ví dụ demo@example.com.</small></div><div><label for="interest-demo">Main focus</label><select class="ess-input" id="interest-demo"><option>Dispatch &amp; scheduling</option><option>Mobile work orders</option><option>Invoicing &amp; payments</option></select><small>Chọn một chủ đề cho buổi demo.</small></div></div>
 <div class="answers"><details><summary>Quy tắc cho thẻ, hộp thoại và thông báo</summary><p>Thẻ dùng nền trắng 54% và làm mờ phần nền phía sau 4 px. Giữ nguyên màu và độ nét của ảnh NL và MS7, không lót kính dưới ảnh. Hộp thoại có tiêu đề và nút đóng, hỗ trợ phím Esc. Thông báo trạng thái đi kèm icon, kết quả và mã ticket.</p><button class="link" data-jump="glass">Xem mẫu kính mờ</button></details></div>
 </section>
 <section id="type"><h3>Kiểu chữ</h3>
 <div class="type-lines">
 <div><small>H1 · Poppins 400<br>36–56 px / 1.15<br>Mobile từ 24 px</small><span>One ticket from<br>dispatch to payment.</span></div>
 <div><small>H2 · Poppins 400<br>32–48 px / 1.16</small><span>Explore the workflow.</span></div>
 <div class="h3-sample"><small>H3 · Poppins 700<br>24 px / 1.2</small><span>Schedule Board</span></div>
 <div><small>Body · Poppins 400<br>18 px / 1.55</small><span>Assign a technician in Next Level and capture the repair in Mobile Service 7.</span></div>
 <div class="label-sample"><small>Label · Inter 400<br>14 px / 1.4</small><span>Next Level ERP · Ticket #2236</span></div>
 <div><small>Primary · Inter 700<br>19 px / 1.25</small><span>Book a demo</span></div>
 </div>
 <h3>Khoảng cách và kích thước</h3><div class="ds-ruler">${t.spacing.map(n=>`<span><i style="height:${n}px"></i>${n}</span>`).join('')}</div>
 <div class="values"><div><b>Khung trang</b>Rộng tối đa 1.240 px<small>Lề 20–84 px. Xếp dọc từ 940 px trở xuống.</small></div><div><b>Điện thoại</b>Đến 700 px<small>H1 từ 24 px, nội dung 16 px, nút chính 48 px.</small></div><div><b>Bo góc</b>Khung 20 px · ô nhập 12 px<small>Nút bo tròn hai đầu.</small></div></div></section>
 <section id="glass"><h3>Nút và thẻ kính mờ</h3>
 <p>Nút và thẻ dùng kính mờ 4 px trên nền ESS Sky chuyển nhẹ từ phải sang trái. Chọn ảnh MS7 để thấy rõ sự khác biệt khi thay đổi độ mờ.</p>
 <div class="glass-choices"><div class="ds-role" role="group" aria-label="Nền thử kính">
 <button data-glass-bg="sky" aria-pressed="true">ESS Sky</button><button data-glass-bg="ms7" aria-pressed="false">Ảnh MS7</button></div>
 <button class="ds-back" id="reset-frost">Đặt lại ${t.glass.card.blurPx} px</button></div>
 <div id="glass-demo">
  <button class="ess-card frost-card" data-tour="11">
   <strong>Working offline</strong><span>Changes saved on this device</span>
   <span class="frost-foot"><small>Mobile Service 7</small><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M5 5h14v14"/></svg></i></span>
  </button>
  <div class="frost-actions"><button class="btn primary" data-book>Book a demo</button><button class="btn secondary" data-tour="0"><i>${icon('play')}</i> Try the board</button></div>
 </div>
 <div class="frost-tune"><label for="blur-demo">Độ mờ sau nút và thẻ</label><input type="range" min="0" max="32" value="${t.glass.card.blurPx}" id="blur-demo"><output id="blur-value" for="blur-demo">${t.glass.card.blurPx} px</output></div>
 <div class="values"><div><b>Nút chính</b>Cam ESS đặc<small>Dùng chữ trắng Inter 700, cỡ 19 px. Giữ màu đều đến cạnh dưới.</small></div><div><b>Nút phụ và tab</b>Kính Sky 46%<small>Blur 4 px. Tăng độ đục lên 66% khi đặt nút phụ trên ảnh tương phản cao.</small></div><div><b>Thẻ thông tin</b>Trắng 54%<small>Blur 4 px, viền trắng 1 px, bo góc 20 px. Đặt thẻ ở vùng ít chi tiết của ảnh.</small></div></div>
 <button class="ds-back" data-jump="components">Xem trạng thái nút</button></section>
 <section id="avatars">
 <h3>Avatar Next Level</h3><p>Khi đứng riêng, phần đầu nhô lên khoảng 20% đường kính. Vai nằm gọn trong khung kính mờ 4 px. Khi xếp nhóm, các ảnh tròn chồng lên nhau 10 px.</p>
 <div class="avatar-stage">
  <div class="avatar-feature" aria-live="polite"></div>
  <div class="avatar-variants"><b>Kích thước hiển thị</b><div class="avatar-sizes"></div><b>Nhóm nhân vật</b><div class="ess-avatar-stack" role="img" aria-label="Sáu vai trò của Next Level">${crew.map(([k])=>roleAvatar(k)).join('')}</div></div>
 </div>
 <div class="avatar-picker" role="group" aria-label="Chọn nhân vật">${crew.map(([k,name],i)=>`<button data-avatar="${i}" aria-pressed="${i===0}">${roleAvatar(k)}<b>${name}</b></button>`).join('')}</div>
 </section>
 ${fieldSection()}${iconSection()}${motionSection()}
 <section id="product"><h3>Hình sản phẩm</h3><p>Giữ đúng màu thanh công cụ, trạng thái và dữ liệu mẫu trong ảnh hướng dẫn. Không phủ màu ESS hoặc hiệu ứng mờ lên màn hình ứng dụng.</p>
 <div class="ds-photos"><figure>${guideShot('schedule')}<figcaption>Next Level ERP · Schedule Board</figcaption></figure><figure>${guideShot('today')}<figcaption>MS7 · Today</figcaption></figure><figure>${guideShot('sign')}<figcaption>MS7 · Close-out</figcaption></figure></div>
 <div class="ds-downloads"><a href="https://newmom-wbranch.nextlevelerp.ai/help" target="_blank" rel="noopener">Next Level Help Center</a><a href="https://newmom-wbranch.nextlevelerp.ai/help/mobile" target="_blank" rel="noopener">Mobile Service 7 Help Center</a></div>
 <p>Các ảnh đến từ những ví dụ khác nhau trong Help Center. Bản thử tương tác dùng dữ liệu mô phỏng riêng.</p>
 ${roleSection()}</section>`,'ds');
 pop.setAttribute('data-option-c','');
 $$('[data-jump]',pop).forEach(btn=>btn.onclick=()=>selectPanel(btn.dataset.jump));
 selectPanel('overview',false);startGallery();motionLab();initFields(pop);
 const selectAvatar=index=>{
  const [key,name,animal,description]=crew[index];
  $('.avatar-feature',pop).innerHTML=roleAvatar(key)+'<b>'+name+'</b><small>'+animal+' · '+description+'</small>';
  $('.avatar-sizes',pop).innerHTML=[32,48,64].map(size=>'<div style="--avatar-size:'+size+'px">'+roleAvatar(key)+'<small>'+size+' px</small></div>').join('');
  $$('[data-avatar]',pop).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.avatar===index));
 };
 $$('[data-avatar]',pop).forEach(b=>b.onclick=()=>selectAvatar(+b.dataset.avatar));
 selectAvatar(0);
 const title=$('#dialog-title',pop);title.tabIndex=-1;title.focus({preventScroll:true});
 $('.modal-head',pop).append($('.ds-index',pop));
 $$('[data-demo-role]',pop).forEach(btn=>btn.onclick=()=>{
   $$('[data-demo-role]',pop).forEach(el=>el.setAttribute('aria-pressed',el===btn));
   $('#ds-role-label',pop).textContent=['Dispatch · Gán ticket cho kỹ thuật viên trong Next Level.','Field Service · Xác nhận công việc và lấy chữ ký trên MS7.','Accounting · Gửi hóa đơn và theo dõi thanh toán trong Next Level.'][+btn.dataset.demoRole];
 });
}

