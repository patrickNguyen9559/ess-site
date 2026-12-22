'use strict';
// Next Level icon master. Each glyph separates the contour and its meaningful detail.
// All coordinates are on a 24-unit grid. Rounded strokes also work as mask paths.
const nlGroups=['Dispatch','Sales','Inventory','Finance','MS7','Workspace','ESS','Contracts & projects','Records','Platform'];
const nlGlyphs=[
 ['schedule','Schedule board','lịch điều phối','M7 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8l-4-4H7ZM3 9h18M8 9v11','M11 12.5h4M14 16.5h4'],
 ['ticket','Service ticket','phiếu dịch vụ','M3 5h14l4 4v1a2.6 2.6 0 0 0 0 5v4H3v-4a2.6 2.6 0 0 0 0-5ZM15 5v1M15 18v1','M7 12h5M9.5 9.5v5',1],
 ['assign','Assign','giao việc kỹ thuật viên','M13.5 7.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2.5 20v-1a6 5 0 0 1 6-5h2q1.2 0 2 .35','M14 17l2.5 2.5 5-5.5',1],
 ['map','Field map','bản đồ vị trí hiện trường','M3 6l6-3 4 2M9 3v16l-6 2V6M9 19l6 2 6-2v-4M15 21v-4','M21.4 8.4c0 3-4.4 6.3-4.4 6.3s-4.4-3.3-4.4-6.3a4.4 4.4 0 1 1 8.8 0ZM17 8.3v.15'],
 ['route','Route','lộ trình gps','M8 6h9a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h8','M8 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM15 15l6 3-6 3Z'],
 ['elevator','Elevator','thang máy thiết bị','M3 21V5q0-2 2-2h12l4 4v14ZM7 21V10h10v11M12 10v11','M7 7l1.5-1.5L10 7m2-1.5L13.5 7 15 5.5'],
 ['customer','Customer','khách hàng liên hệ','M19 18v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5q0-2 2-2h9l4 4v3M2.5 8h3m-3 8h3M17 14h4','M13.8 9a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 1 1 4.6 0ZM8 16.5a3.5 3 0 0 1 7 0'],
 ['opportunity','Opportunity','cơ hội bán hàng','M15 3.5A9 9 0 1 0 20.5 9M12 7a5 5 0 1 0 5 5','M12 12l9-9m-4 .5 4-.5-.5 4',1],
 ['estimate','Estimate','báo giá dự toán','M5 21V5a2 2 0 0 1 2-2h9l4 4v12a2 2 0 0 1-2 2ZM5 11h15M9 7h6','M9 14h1m4 0h2m-7 3.5h1m4 0h2'],
 ['proposal','Proposal','đề xuất gửi duyệt','M12 21H6a2 2 0 0 1-2-2V5q0-2 2-2h9l4 4v3M14 3v5h5M8 9h2M8 13h3','M13 17l8-4-3.5 8-1.1-3Z',1],
 ['contract','Contract','hợp đồng định kỳ','M6 5h11l3 3v11q0 2-2 2H6q-2 0-2-2V7q0-2 2-2ZM8 3v4m6-4v4','M16 14.5a4 4 0 1 1-4-4c1.12 0 2.19.44 3 1.22l1 1M16 10.5v2.2h-2.2'],
 ['project','Project','dự án lịch thi công','M2.5 18V6q0-2 2-2H9l3 3h7.5q2 0 2 2v9q0 2-2 2h-15q-2 0-2-2Z','M7 11.5h5.5M10.5 15.5H17'],
 ['purchase','Purchase order','đơn mua hàng po','M2.5 4H6l2.5 11h10l3-9h-4M10.5 19a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 1 1 2.6 0ZM19.5 19a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 1 1 2.6 0Z','M12.5 3v8M9.5 8l3 3 3-3',1],
 ['receive','Receive parts','nhận hàng nhập kho grni','M3 14l4-7h1M16 7h1l4 7v5q0 2-2 2H5q-2 0-2-2V14M3 14h5l2 3h4l2-3h5','M12 2.5V12M8.5 8.5 12 12l3.5-3.5'],
 ['inventory','Inventory','tồn kho vật tư hàng hóa','M3 7l9-4.5L21 7v10l-9 4.5L3 17ZM3 7l9 4.5L21 7M12 11.5v10','M7.5 4.75l9 4.5v4'],
 ['warehouse','Warehouse','kho hàng','M3 21V8l9-5 9 5v13H3ZM7 21V10h10v11','M10 13.5h4M10 17h4'],
 ['transfer','Transfer','chuyển kho','M3 7h17l-4-4M21 17H4l4 4','M3 11v2m4-2v2m10-2v2m4-2v2'],
 ['parts','Parts','phụ tùng thiết bị','M3.5 9V7L12 2.5 20.5 7v10L12 21.5 3.5 17v-2','M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM3 12h.5'],
 ['invoice','Invoice','hóa đơn xuất hóa đơn','M5 21V5q0-2 2-2h9l3 3v15l-3.5-2-3.5 2-3.5-2ZM8 7h3','M14 10h-3.3a1.35 1.35 0 1 0 0 2.7h2.6a1.4 1.4 0 0 1 0 2.8H10m2-7V10m0 5.5V17'],
 ['payment','Payment','thanh toán thu tiền','M21.5 10V7a2 2 0 0 0-2-2h-15a2 2 0 0 0-2 2v10q0 2 2 2h7M2.5 9h19M6 14h3','M14.5 16.5l2.5 2.5 4.5-5',1],
 ['bill','AP bill','hóa đơn phải trả chi phí','M4 18V5q0-2 2-2h10l4 4v4M8 8h5m-5 4h3M4 18l3 3h5','M14 17h7m-3.5-3.5L21 17l-3.5 3.5'],
 ['bank','Banking','ngân hàng tài khoản','M3 8l9-5 9 5v1H3ZM3 21h18M5 18h14','M6 12v3m6-3v3m6-3v3'],
 ['reconcile','Reconciliation','đối chiếu đối soát','M3 10a9 9 0 0 1 15.8-3.8L21 9m0-5v5h-5M21 14a9 9 0 0 1-15.8 3.8L3 15m0 5v-5h5','M8.5 12l2.2 2.2 4.8-4.8'],
 ['reports','Reports','báo cáo tài chính','M4 3v16q0 2 2 2h15M8 17v-3m5 3v-6m5 6v-3','M8 10l5-5 4 3 4-5'],
 ['today','Today','hôm nay lịch làm việc','M7 3h8l4 4v12q0 2-2 2H7q-2 0-2-2V5q0-2 2-2ZM10 18h4M9 6h3','M8.8 11.5l2.1 2.1 4.3-4.3'],
 ['time','Time entry','giờ làm chấm công','M20.5 13.5A8.5 8.5 0 1 1 12 5a8.5 8.5 0 0 1 8.5 8.5ZM10 2h4m-2 0v3m6.5 2.5L20 6','M12 9v4.5l3 1.5'],
 ['photo','Site photo','chụp ảnh tài liệu','M3 9q0-2 2-2h2.5l2-3h5l2 3H19q2 0 2 2v9q0 2-2 2H5q-2 0-2-2ZM17.5 10h.15','M15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z'],
 ['signature','Signature','chữ ký ký nhận','M4 14l10-10q2-2 4 0t0 4L8 18l-5 1ZM12 6l4 4','M10 21q4-7 5-3t6-1',1],
 ['offline','Offline','ngoại tuyến không mạng','M3 3l18 18M7 7a17 17 0 0 0-5 3M11 6a16 16 0 0 1 11 4M5 14q2-2 6-3m7 1 1 1','M8.5 17a5 5 0 0 1 7 0M12 20h.1'],
 ['sync','Cloud sync','đồng bộ dữ liệu','M7 18H6a4 4 0 0 1-.6-7.95 6.5 6.5 0 0 1 12.8-1.5A4.8 4.8 0 0 1 19 18h-2','M9 14l3-3 3 3M12 11v10'],
 ['dashboard','Dashboard','tổng quan trang chủ','M3 5q0-2 2-2h5v10H3ZM3 17h7v4H5q-2 0-2-2ZM14 12h7v7q0 2-2 2h-5Z','M14 3h4l3 3v2h-7Z'],
 ['chat','Team chat','tin nhắn trò chuyện','M3 6q0-2 2-2h12l4 4v8q0 2-2 2H9l-6 3Z','M7.5 9.5h8m-8 4h5'],
 ['alert','Notification','thông báo nhắc nhở','M11 4q-6 1-6 8l-2 5h18l-2-5m-9 8q2 2 4 0','M20.5 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',1],
 ['search','Search','tìm kiếm','M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0ZM16 16l5 5','M7 10.5A3.5 3.5 0 0 1 10.5 7'],
 ['filter','Filter','lọc','M3 6h3m6 0h9M3 12h9m6 0h3M3 18h3m6 0h9','M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM11 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z'],
 ['export','Export','xuất file tải xuống','M13 3H6q-2 0-2 2v14q0 2 2 2h12q2 0 2-2v-6M8 15h3M8 18h6','M12 11l8-8m-5 0h5v5',1],
 // ESS: the products and the trades the marketing site names.
 ['mobile','Mobile Service','ứng dụng hiện trường điện thoại','M8 2h6l4 4v14q0 2-2 2H8q-2 0-2-2V4q0-2 2-2ZM10.5 19h3','M15 10.2c0 2.1-3 4.3-3 4.3s-3-2.2-3-4.3a3 3 0 1 1 6 0ZM12 10.1v.15'],
 ['portal','Customer Portal','cổng khách hàng tự phục vụ','M21 9v9q0 2-2 2H5q-2 0-2-2V6q0-2 2-2h12l4 4ZM3 9h18','M13.8 13a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 1 1 3.6 0ZM8.8 18a3.2 2.8 0 0 1 6.4 0'],
 ['escalator','Escalator','thang cuốn','M1.5 15.5H3L19 3.5h3M3 15.5V21M19 3.5V9','M3 21h4v-3h4v-3h4v-3h4v-3h3'],
 ['door','Overhead door','cửa cuốn cửa garage','M3 21V5q0-2 2-2h12l4 4v14ZM6.5 21V9h11v12','M6.5 13h11M6.5 17h11'],
 ['fire','Fire & life safety','phòng cháy an toàn','M12 21.5a7 7 0 0 0 7-7c0-4.5-3.5-6.5-4.5-11-2.2 2-3.2 4-3 6.5-1-.6-2-1.8-2.3-3.5C6.3 8.8 5 11.3 5 14.5a7 7 0 0 0 7 7Z','M12 18.5a2.6 2.6 0 0 0 2.6-2.6c0-1.9-1.6-2.6-2.1-4.4-1.4 1-3.1 2.6-3.1 4.4a2.6 2.6 0 0 0 2.6 2.6Z',1],
 ['industries','All industries','tất cả ngành nghề','M3 5q0-2 2-2h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2ZM3 16q0-2 2-2h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2ZM14 16q0-2 2-2h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2Z','M14 3h4l3 3v4h-7Z'],
 // Contracts, records and platform: the screens the all-features page names. The repeat arrow marks what recurs.
 ['recur-ticket','Recurring ticket','phiếu định kỳ bảo trì','M3 5h14l4 4v1a2.6 2.6 0 0 0 0 5v4H3v-4a2.6 2.6 0 0 0 0-5ZM15 5v1M15 18v1','M12.5 12a3 3 0 1 1-3-3c.84 0 1.64.33 2.25.91l.75.75M12.5 9v1.7h-1.7'],
 ['recur-invoice','Recurring invoice','hóa đơn định kỳ','M5 21V5q0-2 2-2h9l3 3v15l-3.5-2-3.5 2-3.5-2ZM8 7h3','M15.4 12.5a3.4 3.4 0 1 1-3.4-3.4c.95 0 1.86.38 2.55 1.04l.85.85M15.4 9.1V11h-1.9'],
 ['escalate','Renew & escalate','gia hạn tăng giá hợp đồng','M5 21V5a2 2 0 0 1 2-2h9l4 4v12a2 2 0 0 1-2 2ZM8.5 7.5h4','M8.5 17l3-3 2 2 3.5-3.5M14.5 12.5H17V15',1],
 ['pipeline','Sales board','bảng bán hàng theo giai đoạn','M7 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8l-4-4H7Z','M7.5 8.5v7M12 8.5v4M16.5 9.5v5'],
 ['template','Template','mẫu dự án sao chép','M8.5 7V5q0-2 2-2h5.5l4 4v8q0 2-2 2h-2M4 11q0-2 2-2h5l4 4v6q0 2-2 2H6q-2 0-2-2Z','M9.5 13.5v5M7 16h5'],
 ['costing','Job costing','giá thành ngân sách công việc','M6 19.5a8.5 8.5 0 1 1 12 0ZM7.5 13.5h1M12 9v1M16.5 13.5h-1','M13.2 13.5a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 1 1 2.4 0ZM12.8 12.6l2.9-3.6',1],
 ['progress','Progress billing','hóa đơn theo tiến độ phần trăm','M5 21V5q0-2 2-2h9l3 3v15l-3.5-2-3.5 2-3.5-2ZM8 7h3','M14.5 9.5l-5 6M11 10.25a1 1 0 1 1-2 0 1 1 0 1 1 2 0ZM15 14.75a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z'],
 ['statement','Financial statement','báo cáo tài chính bảng cân đối','M5 21V5a2 2 0 0 1 2-2h9l4 4v12a2 2 0 0 1-2 2ZM8.5 7.5h4','M11.5 11.5V15H15a3.5 3.5 0 1 1-3.5-3.5ZM13 10a3.5 3.5 0 0 1 3.5 3.5H13Z'],
 ['count','Physical count','kiểm kê quét mã vạch','M3 8V6q0-2 2-2h2M17 4h1l3 3v1M21 16v2q0 2-2 2h-2M7 20H5q-2 0-2-2v-2','M7.5 8.5v7M10.5 8.5v7M13.5 8.5v7M16.5 8.5v7'],
 ['history','Audit trail','nhật ký chỉnh sửa lịch sử','M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5','M12 7.5V12l3.5 2'],
 ['documents','Document library','thư viện tài liệu lưu trữ','M3 6q0-2 2-2h12l4 4v1H3ZM4.5 9v10q0 2 2 2h11q2 0 2-2V9','M10 13h4'],
 ['branches','Branches & sites','chi nhánh nhiều địa điểm','M3 21V5q0-2 2-2h5l3 3v15M13 9h6q2 0 2 2v10M2 21h20','M6.5 8h3M6.5 12h3M6.5 16h3M16 13h2M16 17h2'],
 ['ai','AI assistant','trợ lý ai cora','M3 6q0-2 2-2h12l4 4v8q0 2-2 2H9l-6 3Z','M12 7.5q.6 2.9 3.5 3.5-2.9.6-3.5 3.5-.6-2.9-3.5-3.5 2.9-.6 3.5-3.5Z',1],
 ['api','API','tích hợp lập trình api','M3 6q0-2 2-2h12l4 4v10q0 2-2 2H5q-2 0-2-2Z','M9 10l-2.5 2.5L9 15m6-5 2.5 2.5L15 15m-2-6-2 7'],
 ['sms','SMS','tin nhắn sms điện thoại','M8 2h6l4 4v14q0 2-2 2H8q-2 0-2-2V4q0-2 2-2ZM10.5 19h3','M8.5 9q0-1.5 1.5-1.5h4q1.5 0 1.5 1.5v2.5q0 1.5-1.5 1.5h-2.5l-2 1.5V13q-1 0-1-1.5Z'],
];
function nlIcon(id,size=24,mono=false,asset=false){
 const g=nlGlyphs.find(row=>row[0]===id);
 if(!g)throw new Error('Unknown NL glyph '+id);
 const line=mono?'currentColor':'#3C3C3C',tip=mono?line:g[5]?'#FF901F':'#60C0E4';
 return '<svg xmlns="http://www.w3.org/2000/svg" '+(asset?'role="img" aria-label="'+g[1]+'"':'aria-hidden="true" class="nl-glyph"')+' width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="'+line+'" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+g[3]+'"/><path stroke="'+tip+'" d="'+g[4]+'"/></svg>';
}
