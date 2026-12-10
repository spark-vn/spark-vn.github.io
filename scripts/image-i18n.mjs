// Text overlays that turn the original site's Chinese diagrams into English and Vietnamese pictures.
// Coordinates are in "display" pixels (image scaled to `w` wide); the render is upscaled back to the original size.
// Each box: [x1, y1, x2, y2, style, en, vi]  (\n = line break; for multi-line boxes the first line is the title).
// `clear`: rectangles made transparent first (for labels that sit on transparent background).

const ink = 'color:#1f2329;';
const S = {
  white: 'background:#fff;' + ink,
  unit: 'background:#fff;color:#8f959e;font-weight:400;',
  cyan: 'background:#cdf0fb;' + ink,
  mint: 'background:#a6f0b4;' + ink,
  pillBlue: 'background:linear-gradient(180deg,#3170ff,#1240e8);color:#fff;border-radius:999px;box-shadow:0 8px 22px -6px #2457ff99;',
  pillGreen: 'background:linear-gradient(180deg,#22d070,#0eae4f);color:#fff;border-radius:999px;box-shadow:0 8px 22px -6px #10b95a99;',
  label: ink,
  circle: 'background:#fff;border-radius:50%;line-height:1.15;',
  orb: 'background:linear-gradient(165deg,#1f7cff 15%,#bcb3ff 100%);color:#fff;border-radius:50%;',
  center: 'background:#eef5fc;' + ink + 'font-weight:400;',
  blue: 'background:#1846f0;color:#fff;',
  grey: 'background:#f2f3f7;' + ink + 'font-weight:400;',
  violet: 'background:#4a20d6;color:#fff;',
  txt: 'background:#fff;' + ink + 'font-weight:400;justify-content:flex-start;text-align:left;padding-left:22px;',
  disc: 'background:#fff;border-radius:46%;' + ink + 'font-weight:400;',
  purpleText: 'color:#5a2bd8;',
  panel: 'background:#eef6ff;' + ink + 'font-weight:500;',
  panel2: 'background:#f7fbff;' + ink + 'font-weight:400;justify-content:flex-start;text-align:left;',
  card: 'background:#fff;' + ink + 'font-weight:500;justify-content:flex-start;text-align:left;',
};

export const specs = {
  terminal_1: { w: 1324, font: 22, boxes: [
    [36, 220, 262, 304, 'pillBlue', 'By region', 'Theo khu vực', 26],
    [341, 222, 531, 302, 'cyan', 'Group HQ', 'Tổng công ty', 24],
    [660, 153, 835, 216, 'white', 'South China', 'Hoa Nam', 22],
    [660, 307, 835, 377, 'white', 'Southwest', 'Tây Nam', 22],
    [932, 123, 1043, 165, 'white', 'Guangdong', 'Quảng Đông', 18],
    [932, 199, 1043, 241, 'white', 'Guangxi', 'Quảng Tây', 18],
    [932, 282, 1043, 324, 'white', 'Yunnan', 'Vân Nam', 18],
    [932, 358, 1043, 400, 'white', 'Sichuan', 'Tứ Xuyên', 18],
    ...[122, 198, 282, 358].map((y, i) => [1075, y, 1298, y + 44, 'unit', `Private-domain unit ${'ABCD'[i]}`, `Đơn vị kinh doanh ${'ABCD'[i]}`, 18]),
    [98, 564, 326, 648, 'pillGreen', 'By brand', 'Theo thương hiệu', 24],
    [404, 566, 596, 645, 'mint', 'Sub-brand 1', 'Thương hiệu con 1', 21],
    [725, 490, 899, 561, 'white', 'Shanghai branch', 'CN Thượng Hải', 19],
    [725, 652, 899, 721, 'white', 'Yunnan branch', 'CN Vân Nam', 19],
    ...[466, 543, 626, 702].map((y, i) => [996, y, 1221, y + 44, 'unit', `Private-domain unit ${'ABCD'[i]}`, `Đơn vị kinh doanh ${'ABCD'[i]}`, 18]),
  ] },
  terminal_4: { w: 1244, font: 22, boxes: [
    [51, 187, 226, 257, 'cyan', 'South China', 'Hoa Nam', 22],
    [51, 346, 226, 417, 'cyan', 'Southwest', 'Tây Nam', 22],
    ...[[163, 'Guangdong', 'Quảng Đông'], [239, 'Guangxi', 'Quảng Tây'], [323, 'Yunnan', 'Vân Nam'], [398, 'Sichuan', 'Tứ Xuyên']]
      .map(([y, en, vi]) => [322, y, 434, y + 42, 'white', en, vi, 17]),
    ...[163, 239, 323, 398].map((y, i) => [464, y, 688, y + 42, 'unit', `Private-domain unit ${'ABCD'[i]}`, `Đơn vị kinh doanh ${'ABCD'[i]}`, 17]),
  ] },
  terminal_5: { w: 1176, font: 28, clear: [[180, 306, 400, 366], [780, 306, 1000, 366], [0, 646, 210, 706], [966, 646, 1176, 706], [180, 986, 400, 1046], [780, 986, 1000, 1046]], boxes: [
    [150, 300, 430, 372, 'label', 'Store image', 'Hình ảnh cửa hàng', 28],
    [750, 300, 1030, 372, 'label', 'Store inspection', 'Tuần tra cửa hàng', 28],
    [4, 640, 214, 716, 'label', 'Commission\nplans', 'Phương án\nhoa hồng', 26],
    [962, 640, 1172, 716, 'label', 'Task\nmanagement', 'Quản lý\nnhiệm vụ', 26],
    [150, 980, 430, 1052, 'label', 'Target plans', 'Phương án chỉ tiêu', 28],
    [750, 980, 1030, 1052, 'label', 'Training', 'Quản lý đào tạo', 28],
  ] },
  hr_3: { w: 1400, font: 16, boxes: [
    ...[[364, 97, '#1fb36b', 'Transfer', 'Điều\nchuyển'], [700, 97, '#f03e3e', 'Promotion', 'Thăng\nchức'], [1036, 97, '#1f2329', 'Resignation', 'Nghỉ\nviệc'],
      [99, 281, '#1a9be0', 'On-\nboarding', 'Hòa\nnhập'], [1300, 281, '#9aa0a6', 'Retire-\nment', 'Nghỉ\nhưu'],
      [364, 467, '#a320e0', 'Joining', 'Nhận\nviệc'], [700, 467, '#1640d9', 'Applying', 'Ứng\ntuyển'], [1036, 467, '#1fb36b', 'Rehire', 'Tái\ntuyển']]
      .map(([x, y, c, en, vi]) => [x - 46, y - 46, x + 46, y + 46, 'circle;color:' + c, en, vi, 16]),
    [470, 190, 930, 234, 'center', 'Employee lifecycle management', 'Quản lý vòng đời nhân viên', 24],
    [458, 257, 570, 369, 'orb', 'Manager', 'Quản lý', 20],
    [644, 257, 756, 369, 'orb', 'Employee', 'Nhân viên', 20],
  ] },
  hr_5: { w: 1400, font: 16, boxes: [
    [20, 36, 153, 124, 'blue', 'Multi-\nplatform', 'Đa nền\ntảng', 19],
    [20, 215, 153, 365, 'blue', 'Core HR', 'Nghiệp vụ\ncốt lõi', 19],
    [20, 456, 153, 543, 'blue', 'Value-\nadded', 'Dịch vụ\ngia tăng', 19],
    [172, 56, 400, 104, 'white', 'Web', 'Web', 19], [419, 56, 648, 104, 'white', 'App', 'App', 19], [666, 56, 894, 104, 'white', 'WeChat', 'WeChat', 19],
    ...[['Org & staff', 'Tổ chức nhân sự'], ['Recruiting', 'Tuyển dụng'], ['Attendance', 'Chấm công'], ['Pay & benefits', 'Lương & phúc lợi'], ['Self-service', 'Tự phục vụ']]
      .map(([en, vi], i) => [172 + i * 148.3, 232, 301 + i * 148.3, 280, 'white;font-weight:400', en, vi, 15]),
    ...[['Payroll', 'Quản lý lương'], ['Approvals', 'Phê duyệt'], ['Training', 'Đào tạo'], ['Performance', 'Đánh giá KPI'], ['Benefits', 'Phúc lợi']]
      .map(([en, vi], i) => [172 + i * 148.3, 299, 301 + i * 148.3, 347, 'white;font-weight:400', en, vi, 15]),
    ...[['E-payslips', 'Phiếu lương điện tử'], ['E-contracts', 'Hợp đồng điện tử'], ['Talent assessment', 'Đánh giá nhân tài'], ['Flexible benefits', 'Phúc lợi linh hoạt']]
      .map(([en, vi], i) => [172 + i * 185.3, 476, 339 + i * 185.3, 524, 'white;font-weight:400', en, vi, 15]),
    [1025, 36, 1360, 124, 'blue', 'Big data analytics', 'Phân tích dữ liệu lớn', 21],
    [1043, 143, 1341, 191, 'grey', 'Real-time dashboards', 'Dashboard thời gian thực', 17],
    [1043, 210, 1341, 258, 'grey', 'Smart data analysis', 'Phân tích dữ liệu thông minh', 17],
  ] },
  asset_5: { w: 1400, font: 14, clear: [[245, 292, 440, 375]], boxes: [
    [254, 48, 412, 170, 'disc', 'Stocktaking\nScan-code counts\nSelf-service counts', 'Kiểm kê\nKiểm kê quét mã\nNV tự kiểm kê', 14],
    [34, 282, 178, 384, 'disc', 'Procurement\nRequests / orders\nGoods receipt', 'Mua sắm\nĐề nghị / đơn mua\nNhận hàng nhập kho', 14],
    [497, 262, 675, 410, 'disc', 'Asset management\nAsset intake\nLifecycle visibility\nFlexible & connectable', 'Quản lý tài sản\nNhập kho tài sản\nTrực quan vòng đời\nLinh hoạt, dễ kết nối', 14],
    [268, 496, 422, 628, 'disc', 'Finance\nDepreciation\nAsset disposal\nReconciliation', 'Tài chính\nKhấu hao / phân bổ\nThanh lý tài sản\nĐối chiếu tài sản', 14],
    [245, 292, 440, 375, 'purpleText', 'Full-lifecycle smart\nasset platform', 'Nền tảng quản lý\ntài sản thông minh\ntrọn vòng đời', 19],
    [760, 213, 873, 312, 'violet', 'Asset\nintake', 'Nhập kho\ntài sản', 18],
    [760, 382, 873, 481, 'violet', 'Daily ops\nvisibility', 'Quản lý\nhằng ngày', 18],
    [890, 229, 1350, 296, 'txt', 'Bulk import, purchase intake\nAuto-generated asset intake forms', 'Nhập hàng loạt, nhập kho từ mua sắm\nTự động tạo phiếu nhập kho tài sản', 15],
    [890, 398, 1350, 466, 'txt', 'From intake, issue, change, repair and transfer to disposal\nClosed-loop management of the whole process', 'Từ nhập kho, cấp phát, thay đổi, sửa chữa, điều chuyển đến thanh lý\nQuản lý khép kín toàn bộ quy trình', 14.5],
  ] },
  code_1: { w: 1400, font: 22, boxes: [
    [500, 487, 718, 568, 'pillBlue', 'Database link', 'Kết nối CSDL', 24],
  ] },
  evaluation_1: { w: 1285, font: 24, boxes: [
    [160, 296, 330, 350, 'panel', 'Assessment', 'Bài đánh giá', 23],
    [380, 296, 545, 350, 'panel', '360° review', 'Đánh giá 360°', 23],
    [595, 296, 765, 350, 'panel', 'Exam', 'Bài thi', 23],
    [1052, 568, 1230, 612, 'card', 'Data analysis', 'Phân tích dữ liệu', 21],
  ] },
  evaluation_2: { w: 1354, font: 19, boxes: [
    [185, 240, 520, 294, 'panel;justify-content:flex-start;background:#f1f8ff;font-weight:600', 'Assessment tools', 'Công cụ đánh giá', 27],
    [185, 326, 350, 360, 'panel2', 'MBTI test', 'Trắc nghiệm MBTI', 17],
    [185, 382, 350, 416, 'panel2', 'Career anchors', 'Neo nghề nghiệp', 17],
    [185, 438, 350, 472, 'panel2', 'Other tests', 'Công cụ khác', 17],
    [690, 350, 1000, 400, 'card;font-weight:600', 'Multi-dimension setup', 'Cấu hình đa chiều', 26],
  ] },
};
export const styles = S;
