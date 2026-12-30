// Visual process diagrams for the Lark industry pages: who does what, in which Lark app,
// and what Lark does automatically at each step. Every step and automation uses a standard Lark feature:
// Base forms, views (grid, kanban, calendar, gallery, Gantt), dashboards, Base automations
// (trigger on new record, field change, condition or schedule -> send message, create or update record),
// the Approval app, Messenger, Task, Attendance, Docs and Wiki. No custom code is assumed.
// App keys match /images/site/lark-official/apps/; img keys match official Lark images in /images/site/lark-official/.
export type FlowApp = 'base' | 'approval' | 'messenger' | 'calendar' | 'docs' | 'wiki' | 'task' | 'meetings';
export type FlowStep = { t: string; who: string; app: FlowApp; tool: string; d: string; img?: string };
export type IndustryFlow = { steps: FlowStep[]; autos: [number, string][]; out: [string, string]; note?: string };

export const appIcon = (a: FlowApp) => `/images/site/lark-official/apps/${a}.${a === 'task' ? 'svg' : 'png'}`;
/** Official Lark product visual, trimmed of its empty margins (see src/data/sol-dims.json for sizes). */
export const flowImg = (k: string) => `/images/site/lark-official/solutions/${k}.webp`;

export const flows: Record<string, IndustryFlow> = {
  'san-xuat': {
    steps: [
      { t: 'Lên lệnh sản xuất', who: 'Phòng kế hoạch', app: 'base', tool: 'Base: bảng + Gantt', d: 'Tạo lệnh, giao chuyền, định mức và hạn hoàn thành; xem tiến độ dạng Gantt.', img: 'base-views' },
      { t: 'Báo cáo theo ca', who: 'Tổ trưởng chuyền', app: 'base', tool: 'Biểu mẫu Base', d: 'Nhập sản lượng, hàng lỗi, thời gian dừng máy ngay trên điện thoại.', img: 'mfg-monitor' },
      { t: 'Kiểm tra chất lượng', who: 'QC', app: 'base', tool: 'Checklist Base', d: 'Kiểm theo checklist có ảnh; hạng mục không đạt thành việc khắc phục.', img: 'mfg-qc' },
      { t: 'Khắc phục và duyệt', who: 'Quản đốc', app: 'approval', tool: 'Phê duyệt', d: 'Đề nghị vật tư, sửa chữa thiết bị đi qua luồng duyệt nhiều cấp.', img: 'tw-approval' },
    ],
    autos: [
      [0, 'Lệnh mới giao thì tổ trưởng chuyền nhận thông báo kèm định mức và hạn.'],
      [1, 'Cảnh báo vào nhóm xưởng khi tỷ lệ lỗi trong báo cáo ca vượt ngưỡng.'],
      [2, 'Giao việc khắc phục cho đúng tổ và nhắc khi quá hạn.'],
      [3, 'Duyệt xong, người đề nghị và kho nhận thông báo ngay.'],
    ],
    out: ['Ban giám đốc', 'Dashboard nhà máy: sản lượng, tỷ lệ lỗi, dừng máy và tiến độ lệnh theo ngày.'],
    note: 'Nhà máy đã có ERP vẫn giữ ERP cho kế toán, kho; Lark lo phần báo cáo hiện trường, chất lượng, phê duyệt và phối hợp, có thể kết nối với ERP qua API.',
  },
  'khach-san': {
    steps: [
      { t: 'Nhận, trả phòng', who: 'Lễ tân', app: 'base', tool: 'Base: sơ đồ phòng', d: 'Cập nhật trạng thái phòng khi khách đến và đi, cả đội xem cùng một bảng (dạng lưới hoặc kanban).', img: 'base-views' },
      { t: 'Dọn phòng', who: 'Buồng phòng', app: 'messenger', tool: 'Base + Messenger', d: 'Nhận phòng cần dọn trên điện thoại, báo xong là trạng thái phòng đổi ngay.', img: 'fl-tasks' },
      { t: 'Báo hỏng', who: 'Mọi bộ phận', app: 'base', tool: 'Biểu mẫu Base', d: 'Gửi sự cố kèm ảnh, mức ưu tiên; kỹ thuật nhận việc và cập nhật khi xong.', img: 'base-form-dashboard' },
      { t: 'Chốt cuối ngày', who: 'Lễ tân ca đêm', app: 'base', tool: 'Base + Dashboard', d: 'Chốt doanh thu ngày; số liệu tự cộng theo tuần và tháng.', img: 'base-dashboard' },
    ],
    autos: [
      [0, 'Phòng chuyển sang "Trả phòng" thì Base nhắn ngay vào nhóm buồng phòng.'],
      [1, 'Buồng phòng báo dọn xong thì lễ tân nhận tin phòng đã sẵn sàng.'],
      [2, 'Nhắc kỹ thuật khi sự cố quá hạn mà chưa xử lý.'],
      [3, 'Gửi báo cáo doanh thu và công suất phòng vào nhóm quản lý mỗi sáng.'],
    ],
    out: ['Quản lý khách sạn', 'Dashboard công suất, doanh thu và sự cố theo ngày, tuần, tháng.'],
    note: 'Khách sạn đã dùng phần mềm quản lý khách sạn (PMS) vẫn giữ PMS cho đặt phòng; Lark lo phối hợp giữa các bộ phận, sự cố và báo cáo.',
  },
  'nha-hang-fnb': {
    steps: [
      { t: 'Mở cửa', who: 'Quản lý ca sáng', app: 'base', tool: 'Checklist Base', d: 'Checklist mở cửa có ảnh: vệ sinh, thiết bị, nguyên liệu.', img: 'fnb-shift' },
      { t: 'Trong ca', who: 'Nhân viên cửa hàng', app: 'base', tool: 'Biểu mẫu Base', d: 'Ghi nhập hàng, hao hụt và báo sự cố thiết bị ngay khi phát sinh.', img: 'fnb-issue' },
      { t: 'Đóng ca', who: 'Quản lý ca', app: 'base', tool: 'Biểu mẫu Base', d: 'Nhập doanh thu và kiểm kê cuối ca.', img: 'fnb-wrap' },
      { t: 'Đề xuất, đặt hàng', who: 'Cửa hàng trưởng', app: 'approval', tool: 'Phê duyệt', d: 'Đặt nguyên liệu, nhà cung cấp mới, sửa chữa gửi về khu vực duyệt.', img: 'fnb-ops' },
    ],
    autos: [
      [0, 'Hạng mục không đạt tự thành việc khắc phục, giao người phụ trách.'],
      [1, 'Báo sự cố thiết bị là nhóm kỹ thuật và quản lý ca nhận tin ngay.'],
      [2, 'Kiểm kê thấy nguyên liệu dưới mức tối thiểu thì nhắc cửa hàng trưởng đặt hàng.'],
      [3, 'Duyệt xong, cửa hàng và bộ phận mua hàng nhận thông báo.'],
    ],
    out: ['Quản lý vùng, chủ chuỗi', 'Dashboard doanh thu, hao hụt, tồn kho theo từng chi nhánh.'],
  },
  'ban-le': {
    steps: [
      { t: 'Đầu ca', who: 'Nhân viên bán hàng', app: 'task', tool: 'Chấm công + Task', d: 'Chấm công tại cửa hàng, nhận danh sách việc trong ca.', img: 'retail-shift' },
      { t: 'Kiểm tra trưng bày', who: 'Cửa hàng trưởng', app: 'base', tool: 'Checklist Base', d: 'Chụp ảnh kệ hàng, chấm theo tiêu chí của chuỗi.', img: 'retail-issue' },
      { t: 'Báo cáo bán hàng', who: 'Nhân viên bán hàng', app: 'base', tool: 'Biểu mẫu Base', d: 'Ghi doanh số, phản hồi khách và hàng sắp hết ngay trong ca.', img: 'base-form-dashboard' },
      { t: 'Hỗ trợ cửa hàng', who: 'Quản lý khu vực', app: 'messenger', tool: 'Messenger + Thông báo', d: 'Nhắc cửa hàng chưa đạt, gửi chương trình mới, theo dõi ai đã đọc.', img: 'retail-engage' },
    ],
    autos: [
      [0, 'Quá giờ vào ca mà chưa chấm công thì Lark nhắc nhân viên.'],
      [1, 'Trưng bày không đạt thì tạo việc khắc phục cho cửa hàng.'],
      [2, 'Báo quản lý ngay khi có phản hồi khách mức độ cao.'],
      [3, 'Gửi báo cáo doanh số hằng ngày vào nhóm từng khu vực.'],
    ],
    out: ['Trụ sở, ban giám đốc', 'Dashboard doanh số, chỉ tiêu, điểm kiểm tra theo cửa hàng và khu vực.'],
    note: 'Doanh số chi tiết từ phần mềm bán hàng (POS) có thể đưa vào Base bằng nhập file hoặc kết nối API.',
  },
  'thuong-mai-dien-tu': {
    steps: [
      { t: 'Lên lịch live', who: 'Đội vận hành', app: 'base', tool: 'Base: chế độ lịch', d: 'Lên lịch phiên live, chọn sản phẩm và người dẫn.', img: 'base-views' },
      { t: 'Báo cáo phiên live', who: 'Người dẫn', app: 'base', tool: 'Biểu mẫu Base', d: 'Gửi kết quả ngay sau phiên: đơn, doanh thu, lượt xem.', img: 'base-form-dashboard' },
      { t: 'Tổng hợp đơn hàng', who: 'Vận hành, kế toán', app: 'base', tool: 'Lark Base', d: 'Đơn các sàn đưa về một bảng (nhập file hoặc đồng bộ qua API), công thức tự tính lợi nhuận.', img: 'crm-dash' },
      { t: 'Chăm sóc sau bán', who: 'CSKH', app: 'base', tool: 'Ticket trên Base', d: 'Đổi trả, khiếu nại thành ticket, theo dõi đến khi đóng.', img: 'base-automation' },
    ],
    autos: [
      [0, 'Nhắc người dẫn trước giờ livestream.'],
      [1, 'Người dẫn nộp báo cáo là tổng kết phiên gửi ngay vào nhóm.'],
      [2, 'Đơn chuyển sang "Đổi trả" thì tự tạo ticket chăm sóc sau bán.'],
      [3, 'Giao ticket cho CSKH phụ trách và nhắc khi gần quá hạn.'],
    ],
    out: ['Chủ shop, trưởng kênh', 'Dashboard doanh thu theo kênh, phiên live, sản phẩm và tỷ lệ đổi trả.'],
    note: 'Đồng bộ đơn tự động từ sàn cần kết nối API hoặc AnyCross; khi chưa kết nối, có thể nhập file xuất từ sàn theo ngày.',
  },
  'phong-kham-nha-khoa': {
    steps: [
      { t: 'Đặt lịch hẹn', who: 'Lễ tân', app: 'base', tool: 'Base: chế độ lịch', d: 'Tạo lịch hẹn, xem lịch trống của từng bác sĩ trên chế độ xem lịch.', img: 'base-views' },
      { t: 'Khám và điều trị', who: 'Bác sĩ', app: 'base', tool: 'Lark Base', d: 'Cập nhật kế hoạch điều trị và các bước đã làm cho từng khách.', img: 'base-form-dashboard' },
      { t: 'Thanh toán', who: 'Thu ngân', app: 'base', tool: 'Lark Base', d: 'Ghi nhận thanh toán theo đợt, công thức tự tính số còn phải thu.', img: 'base-dashboard' },
      { t: 'Chăm sóc, tái khám', who: 'CSKH', app: 'messenger', tool: 'Base + Messenger', d: 'Gọi hỏi thăm và hẹn tái khám đúng kế hoạch điều trị.', img: 'base-automation' },
    ],
    autos: [
      [0, 'Nhắc lễ tân xác nhận lịch hẹn của ngày hôm sau.'],
      [1, 'Hoàn tất buổi điều trị thì thu ngân nhận tin khoản cần thu.'],
      [2, 'Đến hạn đợt thanh toán mà chưa thu thì nhắc thu ngân.'],
      [3, 'Đến ngày tái khám thì nhắn CSKH gọi cho khách.'],
    ],
    out: ['Chủ phòng khám', 'Dashboard lịch hẹn, doanh thu theo bác sĩ, công nợ và tỷ lệ tái khám.'],
    note: 'Hồ sơ bệnh án chuyên môn nên lưu trên phần mềm y tế đạt chuẩn; Lark quản lý lịch hẹn, vận hành nội bộ và chăm sóc khách.',
  },
  'du-an-xay-dung': {
    steps: [
      { t: 'Lập kế hoạch', who: 'Quản lý dự án', app: 'base', tool: 'Base: Gantt', d: 'Chia hạng mục, giao người phụ trách và mốc tiến độ.', img: 'pm-plan' },
      { t: 'Thi công', who: 'Chỉ huy công trường', app: 'base', tool: 'Biểu mẫu Base', d: 'Gửi nhật ký ngày kèm ảnh bằng điện thoại.', img: 'base-form-dashboard' },
      { t: 'Vật tư, thanh toán', who: 'Công trường, kế toán', app: 'approval', tool: 'Phê duyệt', d: 'Đề nghị vật tư và thanh toán đi qua luồng duyệt nhiều cấp.', img: 'pm-approval' },
      { t: 'Nghiệm thu', who: 'Ban dự án', app: 'docs', tool: 'Docs + Wiki', d: 'Biên bản, hồ sơ lưu theo dự án, ai cần cũng tìm được.', img: 'tw-docs' },
    ],
    autos: [
      [0, 'Nhắc người phụ trách khi hạng mục sắp đến hạn.'],
      [1, 'Nhật ký báo sự cố hoặc chậm tiến độ thì quản lý dự án nhận cảnh báo.'],
      [2, 'Khoản chi được duyệt thì kế toán nhận thông báo ngay.'],
      [3, 'Hạng mục chuyển "Đã nghiệm thu" thì kế toán nhận tin để làm hồ sơ thanh toán đợt.'],
    ],
    out: ['Ban giám đốc', 'Dashboard tiến độ, chi phí so với ngân sách của mọi dự án; tổng hợp gửi nhóm ban giám đốc mỗi tuần.'],
  },
};

import { flowsEn, flowsZh } from './industry-flows-i18n';
/** Flow for one industry in one language; apps, images and step positions come from the Vietnamese entry. */
export const flowFor = (lang: 'vi' | 'en' | 'zh', id: string): IndustryFlow | undefined => {
  const f = flows[id];
  if (!f || lang === 'vi') return f;
  const o = (lang === 'en' ? flowsEn : flowsZh)[id];
  return {
    steps: f.steps.map((s, i) => ({ ...s, t: o.steps[i][0], who: o.steps[i][1], tool: o.steps[i][2], d: o.steps[i][3] })),
    autos: f.autos.map(([at], i) => [at, o.autos[i]]),
    out: o.out,
    note: o.note,
  };
};
