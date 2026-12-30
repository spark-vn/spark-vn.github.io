// Industry solution pages. Vietnamese text here; English and Chinese text in industries-en.ts / industries-zh.ts. Content describes how Lark features fit each industry's daily work,
// based on demo systems Spark has built. No metrics, prices or customer names: only what Lark actually does.
export type Industry = {
  slug: string;
  name: string; // short name for cards and menus
  title: string; // H1
  seo: string; // <title>, under ~55 characters
  desc: string; // meta description
  lead: string;
  img: string; // official Lark solution image used in the hero (larksuite.com/solutions)
  imgAlt: string;
  shots: [string, string, string][]; // [image, title, text]: official Lark solution visuals
  pains: [string, string][];
  modules: [string, string][];
  tables: [string, string][];
  flow: [string, string][];
  autos: string[];
  faq: [string, string][];
  /** Vietnamese slug, the same in every language: keys flows and customer stories. */
  id?: string;
};
/** Translated text for one industry; images, flows and stories come from the Vietnamese entry. */
export type IndustryText = Pick<Industry, 'slug' | 'name' | 'title' | 'seo' | 'desc' | 'lead' | 'imgAlt' | 'pains' | 'modules' | 'tables' | 'faq'> & { shots: [string, string][] };

const sol = (n: string) => `/images/site/lark-official/solutions/${n}.webp`;

const all: Industry[] = [
  {
    slug: 'san-xuat',
    name: 'Sản xuất',
    title: 'Lark cho doanh nghiệp sản xuất: theo dõi sản xuất, chất lượng, SOP và tồn kho',
    seo: 'Lark cho sản xuất: tiến độ, chất lượng, SOP, tồn kho',
    desc: 'Cách doanh nghiệp sản xuất dùng Lark để theo dõi sản xuất theo thời gian thực, kiểm tra chất lượng, chuẩn hóa SOP, quản lý tồn kho và phê duyệt yêu cầu sản xuất.',
    lead: 'Nhà máy có nhiều ca, nhiều chuyền và rất nhiều biểu mẫu giấy. Lark đưa báo cáo sản xuất, kiểm tra chất lượng, SOP và yêu cầu sản xuất lên một nền tảng, để văn phòng và xưởng cùng nhìn một số liệu.',
    img: sol('mfg-monitor'),
    imgAlt: 'Dashboard sản xuất trong Lark Base',
    shots: [
      ['mfg-qc', 'Kiểm tra chất lượng bằng biểu mẫu', 'Checklist kiểm tra theo nhà xưởng và chuyền, lỗi phát hiện được giao người xử lý và cảnh báo ngay.'],
      ['mfg-sop', 'SOP và quy định an toàn tập trung', 'Hướng dẫn công việc, quy trình an toàn lao động lưu trong Wiki, công nhân xem lại trên điện thoại.'],
      ['mfg-inventory', 'Tồn kho và chỉ số bán hàng', 'Dashboard tồn kho, đơn hàng và cảnh báo nguyên vật liệu sắp hết để lên kế hoạch kịp thời.'],
    ].map(([f, t, d]) => [sol(f), t, d]) as [string, string, string][],
    pains: [
      ['Báo cáo sản xuất bằng giấy', 'Sản lượng, lỗi và thời gian dừng máy ghi tay, cuối ngày mới tổng hợp được.'],
      ['Kiểm tra chất lượng thiếu nhất quán', 'Mỗi ca kiểm tra một kiểu, lỗi lặp lại mà không truy được nguyên nhân.'],
      ['SOP nằm trong file và tủ hồ sơ', 'Công nhân mới khó tìm hướng dẫn, quy trình cập nhật không đến đủ người.'],
      ['Tồn kho cập nhật chậm', 'Nguyên vật liệu sắp hết mới biết, ảnh hưởng kế hoạch sản xuất.'],
    ],
    modules: [
      ['Báo cáo sản xuất theo ca', 'Tổ trưởng nhập sản lượng, lỗi, thời gian dừng máy bằng biểu mẫu trên điện thoại.'],
      ['Kiểm tra chất lượng', 'Checklist QC theo công đoạn, ảnh lỗi và việc khắc phục được theo dõi đến khi đóng.'],
      ['SOP trên Lark Wiki', 'Hướng dẫn công việc, an toàn lao động và đào tạo công nhân mới lưu một nơi.'],
      ['Yêu cầu sản xuất và phê duyệt', 'Yêu cầu sản xuất, mua vật tư, sửa chữa thiết bị đi qua luồng duyệt nhiều cấp.'],
      ['Tồn kho nguyên vật liệu', 'Nhập xuất, tồn tối thiểu và cảnh báo trên Lark Base.'],
      ['Dashboard nhà máy', 'Sản lượng, tỷ lệ lỗi, công suất và tồn kho theo xưởng, theo ngày.'],
    ],
    tables: [
      ['Lệnh sản xuất', 'Sản phẩm, số lượng, chuyền, ngày bắt đầu, trạng thái.'],
      ['Báo cáo ca', 'Ca, chuyền, sản lượng, lỗi, thời gian dừng máy.'],
      ['Kiểm tra chất lượng', 'Công đoạn, hạng mục, kết quả, ảnh, người kiểm tra.'],
      ['Thiết bị và bảo trì', 'Máy, lịch bảo trì, sự cố, người xử lý.'],
      ['Nguyên vật liệu', 'Mã, tồn kho, mức tối thiểu, nhập xuất.'],
    ],
    flow: [
      ['Lên lệnh', 'Kế hoạch tạo lệnh sản xuất, giao chuyền và thời hạn.'],
      ['Sản xuất', 'Tổ trưởng báo cáo sản lượng và lỗi theo ca.'],
      ['Kiểm tra', 'QC kiểm tra theo checklist, lỗi tự tạo việc khắc phục.'],
      ['Tổng hợp', 'Ban giám đốc xem dashboard nhà máy mỗi ngày.'],
    ],
    autos: [
      'Cảnh báo vào nhóm xưởng khi tỷ lệ lỗi vượt ngưỡng đặt trước.',
      'Nhắc bảo trì thiết bị theo lịch định kỳ.',
      'Thông báo cho bộ phận mua hàng khi nguyên vật liệu dưới mức tối thiểu.',
    ],
    faq: [
      ['Lark có thay phần mềm ERP hoặc MES không?', 'Lark không thay ERP hay MES chuyên dụng. Doanh nghiệp thường giữ các hệ thống này và dùng Lark cho giao tiếp, báo cáo ca, kiểm tra chất lượng, SOP và phê duyệt, có thể kết nối dữ liệu qua AnyCross hoặc API.'],
      ['Công nhân không dùng máy tính có dùng được không?', 'Được. Công nhân dùng ứng dụng Lark trên điện thoại để chấm công, xem SOP và gửi báo cáo.'],
      ['Có quản lý nhiều nhà máy không?', 'Có. Dữ liệu chia theo nhà máy và xưởng, phân quyền để mỗi quản lý chỉ thấy phạm vi của mình.'],
    ],
  },
  {
    slug: 'khach-san',
    name: 'Khách sạn và lưu trú',
    title: 'Lark cho khách sạn: quản lý lễ tân, buồng phòng và vận hành trên một nền tảng',
    seo: 'Lark cho khách sạn: lễ tân, buồng phòng, báo cáo',
    desc: 'Cách khách sạn dùng Lark để quản lý lễ tân, buồng phòng, bảo trì, ca làm và báo cáo doanh thu theo ngày trên Lark Base, kèm quy trình triển khai cùng Spark.',
    lead: 'Lễ tân, buồng phòng, bảo trì và quản lý thường trao đổi qua nhiều nhóm chat và file Excel riêng. Lark gom việc nhận phòng, dọn phòng, báo hỏng và báo cáo cuối ngày về một chỗ, ai cũng thấy đúng phần việc của mình trên điện thoại.',
    img: sol('fl-rolechat'),
    imgAlt: 'Nhóm chat theo bộ phận trong Lark',
    shots: [
      ['fl-tasks', 'Giao việc buồng phòng', 'Phòng trả xong tự thành việc cần dọn, nhân viên đánh dấu hoàn thành ngay trên điện thoại.'],
      ['fl-broadcast', 'Thông báo ca có theo dõi đã đọc', 'Quy định mới, lịch đoàn khách lớn hay lưu ý trong ca gửi đến cả đội, quản lý biết ai đã đọc.'],
      ['fl-visibility', 'Quản lý thấy tiến độ theo thời gian thực', 'Dashboard tổng hợp việc đã xong, việc tồn và phân quyền xem theo từng bộ phận.'],
      ['fl-sop', 'Quy trình chuẩn ngay trong công việc', 'Checklist nhận phòng, dọn phòng, kiểm tra an toàn hiện ngay trong biểu mẫu nhân viên đang làm.'],
    ].map(([f, t, d]) => [sol(f), t, d]) as [string, string, string][],
    pains: [
      ['Thông tin phòng rời rạc', 'Lễ tân, buồng phòng và quản lý mỗi bên giữ một danh sách, khó biết phòng nào đã dọn, phòng nào đang hỏng.'],
      ['Báo hỏng qua tin nhắn', 'Sự cố gửi trong nhóm chat dễ bị trôi, không biết ai nhận việc và đã xử lý xong chưa.'],
      ['Chốt doanh thu thủ công', 'Cuối ngày phải cộng tay từ nhiều file để có số phòng bán, doanh thu và công suất.'],
      ['Ca làm khó theo dõi', 'Lịch ca, đổi ca và chấm công nằm ở nhiều nơi, mất thời gian đối chiếu khi tính lương.'],
    ],
    modules: [
      ['Lark Base cho lễ tân', 'Bảng đặt phòng, nhận và trả phòng, trạng thái từng phòng theo ngày, xem dạng lưới, lịch hoặc Kanban.'],
      ['Biểu mẫu báo hỏng', 'Nhân viên quét mã hoặc mở biểu mẫu trên điện thoại, chụp ảnh sự cố, hệ thống tự giao cho bộ phận kỹ thuật.'],
      ['Phê duyệt (Approval)', 'Đề nghị mua vật tư, thanh toán nhà cung cấp, giảm giá đặc biệt được duyệt trên điện thoại, có lịch sử rõ ràng.'],
      ['Chấm công và xếp ca', 'Xếp ca theo bộ phận, chấm công bằng GPS hoặc Wi-Fi, dữ liệu chuyển thẳng sang bảng tính công.'],
      ['Dashboard quản lý', 'Số phòng bán, doanh thu, công suất phòng và sự cố tồn đọng theo ngày, tuần, tháng.'],
      ['Nhóm chat theo ca', 'Nhóm lễ tân, buồng phòng, kỹ thuật; tin nhắn được dịch tự động khi làm việc với khách hoặc đồng nghiệp nước ngoài.'],
    ],
    tables: [
      ['Phòng', 'Số phòng, loại phòng, tầng, trạng thái sẵn sàng, đang dọn, bảo trì.'],
      ['Đặt phòng và lưu trú', 'Khách, ngày nhận, ngày trả, kênh đặt, giá, tiền đã thu.'],
      ['Buồng phòng', 'Phòng cần dọn trong ngày, người phụ trách, giờ hoàn thành, kiểm tra lại.'],
      ['Sự cố và bảo trì', 'Vị trí, ảnh, mức độ, người xử lý, thời gian khắc phục.'],
      ['Chốt đêm', 'Tổng hợp doanh thu và công suất theo ngày, cộng dồn sang tuần và tháng.'],
    ],
    flow: [
      ['Nhận phòng', 'Lễ tân cập nhật đặt phòng một lần, trạng thái phòng đổi ngay cho cả đội.'],
      ['Trả phòng và dọn phòng', 'Khi khách trả phòng, buồng phòng nhận thông báo phòng cần dọn.'],
      ['Báo hỏng', 'Sự cố gửi qua biểu mẫu, kỹ thuật nhận việc và cập nhật khi xong.'],
      ['Chốt đêm', 'Cuối ngày đánh dấu chốt, dashboard tự cộng doanh thu theo tuần và tháng.'],
    ],
    autos: [
      'Thông báo cho buồng phòng khi một phòng chuyển sang trạng thái trả phòng.',
      'Nhắc kỹ thuật khi sự cố quá hạn mà chưa được xử lý.',
      'Gửi báo cáo doanh thu và công suất hằng sáng vào nhóm quản lý.',
    ],
    faq: [
      ['Lark có thay được phần mềm quản lý khách sạn (PMS) không?', 'Lark không phải PMS chuyên dụng. Khách sạn nhỏ có thể quản lý đặt phòng trực tiếp trên Lark Base. Khách sạn đang dùng PMS thường giữ PMS cho đặt phòng và dùng Lark cho giao tiếp, buồng phòng, bảo trì, phê duyệt và báo cáo.'],
      ['Nhân viên buồng phòng có cần máy tính không?', 'Không. Nhân viên dùng ứng dụng Lark trên điện thoại để nhận việc, cập nhật trạng thái và gửi ảnh.'],
      ['Có xem được báo cáo của nhiều cơ sở không?', 'Có. Dữ liệu có thể chia theo cơ sở và phân quyền để mỗi quản lý chỉ thấy cơ sở của mình, còn ban giám đốc xem tổng.'],
    ],
  },
  {
    slug: 'nha-hang-fnb',
    name: 'Nhà hàng, cà phê và chuỗi F&B',
    title: 'Lark cho nhà hàng và chuỗi F&B: vận hành cửa hàng, kho và nhân sự đồng bộ',
    seo: 'Lark cho nhà hàng, chuỗi F&B: cửa hàng, kho, ca làm',
    desc: 'Cách nhà hàng, quán cà phê và chuỗi F&B dùng Lark để kiểm tra cửa hàng, quản lý nguyên liệu, xếp ca, phê duyệt chi phí và báo cáo doanh thu theo chi nhánh.',
    lead: 'Mỗi chi nhánh F&B có ca làm, nguyên liệu, chi phí và báo cáo riêng. Lark giúp văn phòng và cửa hàng dùng chung một hệ thống: cửa hàng cập nhật trên điện thoại, quản lý vùng và chủ chuỗi xem số liệu theo từng chi nhánh.',
    img: sol('fnb-shift'),
    imgAlt: 'Nhân viên F&B nhận việc đầu ca trên Lark',
    shots: [
      ['fnb-ops', 'Checklist và phê duyệt tại cửa hàng', 'Biểu mẫu kiểm tra, đề nghị mua hàng và việc cần làm của cửa hàng nằm chung một chỗ.'],
      ['fnb-issue', 'Báo hỏng thiết bị trong vài thao tác', 'Máy móc gặp sự cố được báo kèm ảnh và tự chuyển cho người phụ trách sửa chữa.'],
      ['fnb-wrap', 'Báo cáo cuối ca', 'Nhân viên gửi báo cáo cuối ca, quản lý nhận tóm tắt việc đã làm và việc còn tồn.'],
      ['fnb-comm', 'Văn phòng và cửa hàng luôn đồng bộ', 'Thông báo, công thức món và quyền xem tài liệu được cập nhật cùng lúc cho mọi chi nhánh.'],
    ].map(([f, t, d]) => [sol(f), t, d]) as [string, string, string][],
    pains: [
      ['Báo cáo cửa hàng gửi rời rạc', 'Doanh thu, hao hụt, kiểm tra vệ sinh gửi qua ảnh và tin nhắn, khó tổng hợp theo chi nhánh.'],
      ['Nguyên liệu khó kiểm soát', 'Tồn kho, nhập hàng và hao hụt ghi tay, không biết chi nhánh nào sắp hết hàng.'],
      ['Xếp ca và chấm công thủ công', 'Nhân viên part-time nhiều, đổi ca thường xuyên, tính công mất thời gian.'],
      ['Chính sách khó truyền đạt', 'Công thức món, quy chuẩn phục vụ và thông báo mới không đến đủ mọi cửa hàng.'],
    ],
    modules: [
      ['Checklist kiểm tra cửa hàng', 'Mở cửa, đóng cửa, vệ sinh, an toàn thực phẩm làm bằng biểu mẫu có ảnh, quản lý xem theo ngày.'],
      ['Lark Base nguyên liệu và kho', 'Nhập hàng, xuất dùng, kiểm kê và cảnh báo tồn thấp theo từng chi nhánh.'],
      ['Xếp ca và chấm công', 'Lịch ca theo cửa hàng, đổi ca qua phê duyệt, chấm công bằng GPS hoặc Wi-Fi tại quán.'],
      ['Phê duyệt chi phí', 'Đề nghị mua hàng, tạm ứng, thanh toán nhà cung cấp duyệt nhanh trên điện thoại.'],
      ['Wiki công thức và quy chuẩn', 'Công thức món, quy trình pha chế, kịch bản phục vụ lưu một nơi, cập nhật một lần cho mọi cửa hàng.'],
      ['Dashboard theo chi nhánh', 'Doanh thu, số đơn, chi phí nguyên liệu và kết quả kiểm tra của từng cửa hàng.'],
    ],
    tables: [
      ['Cửa hàng', 'Chi nhánh, địa chỉ, quản lý, khu vực.'],
      ['Báo cáo ngày', 'Doanh thu, số đơn, tiền mặt, chuyển khoản theo ca và theo cửa hàng.'],
      ['Nguyên liệu', 'Mã, đơn vị, định mức, tồn tối thiểu.'],
      ['Nhập xuất kho', 'Phiếu nhập, phiếu xuất, kiểm kê, hao hụt.'],
      ['Kiểm tra cửa hàng', 'Hạng mục, kết quả, ảnh, người kiểm tra, việc cần khắc phục.'],
    ],
    flow: [
      ['Mở cửa', 'Ca sáng làm checklist mở cửa trên điện thoại.'],
      ['Trong ca', 'Ghi nhận nhập hàng, hao hụt và sự cố ngay khi phát sinh.'],
      ['Đóng ca', 'Nhập doanh thu và kiểm kê cuối ca theo biểu mẫu.'],
      ['Tổng hợp', 'Quản lý vùng và chủ chuỗi xem dashboard theo từng chi nhánh.'],
    ],
    autos: [
      'Cảnh báo vào nhóm chi nhánh khi một nguyên liệu xuống dưới mức tồn tối thiểu.',
      'Nhắc cửa hàng chưa gửi báo cáo cuối ngày.',
      'Tạo việc khắc phục khi một hạng mục kiểm tra không đạt.',
    ],
    faq: [
      ['Lark có thay máy POS bán hàng không?', 'Không. Doanh nghiệp vẫn dùng POS để bán hàng. Lark dùng cho vận hành nội bộ: báo cáo, kho, ca làm, phê duyệt và giao tiếp. Dữ liệu từ POS có thể đưa vào Lark Base để làm báo cáo.'],
      ['Nhân viên part-time có dùng được không?', 'Được. Nhân viên chỉ cần ứng dụng Lark trên điện thoại, quản trị viên phân quyền để mỗi người chỉ thấy cửa hàng và việc của mình.'],
      ['Mới có một quán thì có nên dùng Lark?', 'Có thể bắt đầu với gói Starter miễn phí (tối đa 20 người) cho nhắn tin, ca làm và vài bảng Base, rồi mở rộng khi có thêm chi nhánh.'],
    ],
  },
  {
    slug: 'ban-le',
    name: 'Chuỗi bán lẻ',
    title: 'Lark cho chuỗi bán lẻ: quản lý cửa hàng, nhân viên bán hàng và báo cáo điểm bán',
    seo: 'Lark cho chuỗi bán lẻ: điểm bán, nhân viên, doanh số',
    desc: 'Cách chuỗi bán lẻ dùng Lark để quản lý cửa hàng và nhân viên bán hàng, báo cáo doanh số theo điểm bán, trưng bày, tồn kho và phản hồi khách hàng.',
    lead: 'Chuỗi bán lẻ cần biết mỗi ngày cửa hàng nào bán tốt, nhân viên nào đạt chỉ tiêu và điểm bán nào cần hỗ trợ. Lark giúp nhân viên bán hàng báo cáo ngay trên điện thoại, quản lý khu vực theo dõi theo thời gian thực và văn phòng có số liệu đầy đủ.',
    img: sol('retail-shift'),
    imgAlt: 'Nhân viên bán lẻ chấm công và nhận việc trên Lark',
    shots: [
      ['retail-issue', 'Kiểm tra trưng bày bằng ảnh', 'Nhân viên gửi ảnh trưng bày theo biểu mẫu, quản lý khu vực xem và phản hồi ngay.'],
      ['retail-ops', 'Lịch kiểm tra cửa hàng', 'Bảng kiểm tra theo cửa hàng, người phụ trách và ngày kiểm tra, tự nhắc khi chưa thực hiện.'],
      ['retail-impact', 'Kết quả kinh doanh trong một màn hình', 'Doanh số, chương trình và các điểm cần chú ý được tổng hợp cho quản lý mỗi ngày.'],
      ['retail-engage', 'Gắn kết đội ngũ bán hàng', 'Thông báo chương trình mới, vinh danh nhân viên giỏi và chia sẻ kinh nghiệm bán hàng.'],
    ].map(([f, t, d]) => [sol(f), t, d]) as [string, string, string][],
    pains: [
      ['Báo cáo doanh số chậm', 'Nhân viên gửi số qua tin nhắn hoặc Excel, văn phòng phải gom lại mỗi tối.'],
      ['Khó quản lý nhân viên tại điểm bán', 'Không biết ai đang ở cửa hàng nào, đã đạt chỉ tiêu tới đâu.'],
      ['Trưng bày và chương trình khó kiểm tra', 'Ảnh trưng bày gửi rải rác, không đối chiếu được với tiêu chuẩn.'],
      ['Phản hồi khách hàng thất lạc', 'Góp ý và khiếu nại tại cửa hàng không được ghi nhận và xử lý đến cùng.'],
    ],
    modules: [
      ['Báo cáo bán hàng trên điện thoại', 'Nhân viên nhập doanh số, sản phẩm bán ra theo ca bằng biểu mẫu Lark Base.'],
      ['Quản lý cửa hàng và nhân sự', 'Danh sách điểm bán, khu vực, nhân viên phụ trách và chỉ tiêu từng người.'],
      ['Chấm công tại điểm bán', 'Chấm công bằng GPS đúng vị trí cửa hàng, xếp ca theo điểm bán.'],
      ['Kiểm tra trưng bày', 'Gửi ảnh trưng bày theo checklist, quản lý khu vực chấm điểm và phản hồi.'],
      ['Phản hồi khách hàng', 'Biểu mẫu ghi nhận góp ý, tự giao người xử lý và theo dõi đến khi đóng.'],
      ['Dashboard khu vực', 'Doanh số theo cửa hàng, khu vực, sản phẩm và tỷ lệ đạt chỉ tiêu.'],
    ],
    tables: [
      ['Điểm bán', 'Cửa hàng, khu vực, quản lý khu vực, trạng thái.'],
      ['Nhân viên bán hàng', 'Tên, cửa hàng, chỉ tiêu tháng, quản lý trực tiếp.'],
      ['Báo cáo bán hàng', 'Ngày, ca, sản phẩm, số lượng, doanh thu.'],
      ['Kiểm tra trưng bày', 'Cửa hàng, ảnh, điểm, nhận xét.'],
      ['Phản hồi khách hàng', 'Nội dung, cửa hàng, mức độ, người xử lý, kết quả.'],
    ],
    flow: [
      ['Đầu ca', 'Nhân viên chấm công tại cửa hàng trên điện thoại.'],
      ['Trong ca', 'Ghi nhận bán hàng và phản hồi khách ngay khi phát sinh.'],
      ['Cuối ngày', 'Báo cáo tự tổng hợp theo cửa hàng và khu vực.'],
      ['Quản lý', 'Quản lý khu vực xem dashboard, nhắc cửa hàng chưa đạt và hỗ trợ kịp thời.'],
    ],
    autos: [
      'Gửi báo cáo doanh số hằng ngày vào nhóm từng khu vực.',
      'Nhắc nhân viên chưa nộp báo cáo cuối ca.',
      'Thông báo cho quản lý khi có phản hồi khách hàng mức độ cao.',
    ],
    faq: [
      ['Lark có quản lý được hàng trăm điểm bán không?', 'Được. Lark Base chia dữ liệu theo khu vực và cửa hàng, phân quyền để quản lý khu vực chỉ thấy điểm bán của mình. Với hệ thống lớn, Spark cũng có giải pháp quản lý điểm bán riêng tích hợp cùng Lark.'],
      ['Có kết nối với phần mềm bán hàng đang dùng không?', 'Có thể kết nối qua AnyCross hoặc API để đưa dữ liệu bán hàng vào Lark Base, tùy hệ thống hiện có.'],
      ['Nhân viên có cần cài thêm ứng dụng nào khác?', 'Không. Mọi thao tác báo cáo, chấm công và nhận thông báo đều trong ứng dụng Lark.'],
    ],
  },
  {
    slug: 'thuong-mai-dien-tu',
    name: 'Thương mại điện tử và livestream',
    title: 'Lark cho thương mại điện tử: quản lý đơn đa kênh, livestream và chăm sóc khách hàng',
    seo: 'Lark cho TMĐT: đơn đa kênh, livestream, CSKH',
    desc: 'Cách doanh nghiệp thương mại điện tử dùng Lark để quản lý sản phẩm, đơn hàng đa sàn, lịch livestream, KPI người dẫn, chăm sóc khách hàng và báo cáo lợi nhuận.',
    lead: 'Bán trên nhiều sàn và livestream mỗi ngày tạo ra rất nhiều dữ liệu: đơn hàng, phiên live, khách hàng, đổi trả. Lark Base gom các dữ liệu này về một nơi để đội vận hành, đội live và chăm sóc khách hàng làm việc trên cùng một số liệu.',
    img: sol('crm-dash'),
    imgAlt: 'Dashboard bán hàng trong Lark Base',
    shots: [
      ['crm-nocode', 'Tự động hóa không cần code', 'Đơn mới, khách mới hoặc ticket mới tự kích hoạt thông báo và giao việc theo quy tắc.'],
      ['crm-auto', 'Phê duyệt giảm giá và chương trình', 'Đề nghị giảm giá, ngân sách quảng cáo được duyệt nhanh, trao đổi ngay trong nhóm chat.'],
      ['crm-mobile', 'Theo dõi khách hàng trên điện thoại', 'Nhân viên cập nhật trao đổi với khách và lịch hẹn ngay trên ứng dụng Lark.'],
    ].map(([f, t, d]) => [sol(f), t, d]) as [string, string, string][],
    pains: [
      ['Đơn hàng nằm ở nhiều sàn', 'Mỗi sàn một file xuất, khó xem tổng doanh thu và lợi nhuận theo sản phẩm.'],
      ['Livestream khó đo hiệu quả', 'Lịch live, người dẫn, doanh số mỗi phiên ghi tay, khó tính KPI.'],
      ['Chăm sóc khách hàng rời rạc', 'Đổi trả, khiếu nại xử lý qua tin nhắn, không biết trạng thái từng yêu cầu.'],
      ['Phối hợp nhiều đội', 'Kho, marketing, live và CSKH dùng công cụ riêng, thông tin cập nhật chậm.'],
    ],
    modules: [
      ['Lark Base sản phẩm và đơn hàng', 'Danh mục sản phẩm, giá vốn, đơn hàng theo kênh và tính lợi nhuận bằng công thức.'],
      ['Lịch livestream', 'Lịch phiên live dạng lịch hoặc Kanban, người dẫn, sản phẩm chạy, doanh số từng phiên.'],
      ['KPI và ca làm', 'Chỉ tiêu theo người dẫn và theo kỳ, báo cáo sau mỗi ca live.'],
      ['Ticket chăm sóc khách hàng', 'Yêu cầu đổi trả, khiếu nại có người phụ trách, hạn xử lý và lịch sử trao đổi.'],
      ['Dola và Lark AI', 'Tóm tắt phản hồi khách hàng, gợi ý câu trả lời, phân loại ticket bằng AI ngay trong Base.'],
      ['Dashboard kinh doanh', 'Doanh thu, lợi nhuận theo kênh, sản phẩm bán chạy và hiệu quả từng phiên live.'],
    ],
    tables: [
      ['Sản phẩm', 'SKU, tên, giá vốn, giá bán, tồn kho.'],
      ['Đơn hàng', 'Kênh bán, sản phẩm, số lượng, doanh thu, phí sàn, lợi nhuận.'],
      ['Lịch livestream', 'Phiên, thời gian, người dẫn, sản phẩm, doanh số.'],
      ['Báo cáo ca live', 'Lượt xem, đơn chốt, doanh thu, ghi chú.'],
      ['Chăm sóc khách hàng', 'Khách, loại yêu cầu, mức độ, người xử lý, trạng thái.'],
    ],
    flow: [
      ['Lên lịch', 'Đội vận hành lên lịch live và chọn sản phẩm trong Base.'],
      ['Livestream', 'Người dẫn báo cáo kết quả ngay sau phiên bằng biểu mẫu.'],
      ['Đơn hàng', 'Đơn từ các kênh đưa vào Base, tự tính lợi nhuận.'],
      ['Sau bán', 'Yêu cầu đổi trả và khiếu nại thành ticket, theo dõi đến khi đóng.'],
    ],
    autos: [
      'Nhắc người dẫn trước giờ livestream.',
      'Tự tính KPI theo kỳ khi có báo cáo ca live mới.',
      'Giao ticket cho nhân viên CSKH và nhắc khi gần quá hạn.',
    ],
    faq: [
      ['Lark có lấy đơn tự động từ các sàn không?', 'Tùy sàn và hệ thống hiện có. Có thể nhập file định kỳ vào Lark Base hoặc kết nối qua AnyCross, API. Spark sẽ khảo sát để chọn cách phù hợp.'],
      ['Có tính được lợi nhuận từng đơn không?', 'Có. Trường công thức trong Lark Base tính lợi nhuận từ giá bán, giá vốn, phí sàn và chi phí khác.'],
      ['Đội livestream ít người có cần Lark không?', 'Có thể bắt đầu với gói Starter miễn phí cho lịch live, báo cáo ca và nhóm chat, rồi nâng cấp khi đội lớn hơn.'],
    ],
  },
  {
    slug: 'phong-kham-nha-khoa',
    name: 'Phòng khám và nha khoa',
    title: 'Lark cho phòng khám và nha khoa: lịch hẹn, hồ sơ điều trị và chăm sóc khách hàng',
    seo: 'Lark cho phòng khám, nha khoa: lịch hẹn, tái khám',
    desc: 'Cách phòng khám và nha khoa dùng Lark để quản lý lịch hẹn, hồ sơ khách hàng, kế hoạch điều trị, nhắc tái khám, vật tư và báo cáo doanh thu theo bác sĩ.',
    lead: 'Phòng khám cần một nơi để lễ tân, bác sĩ và chăm sóc khách hàng cùng theo dõi lịch hẹn, kế hoạch điều trị và tái khám. Lark Base gom các thông tin này lại, tự nhắc lịch và cho quản lý thấy doanh thu theo bác sĩ, theo dịch vụ.',
    img: sol('crm-mobile'),
    imgAlt: 'Cập nhật thông tin khách hàng trên điện thoại',
    shots: [
      ['fl-broadcast', 'Thông báo nội bộ có theo dõi đã đọc', 'Quy trình mới, lịch trực và lưu ý chuyên môn gửi đến toàn bộ nhân viên, biết ai đã đọc.'],
      ['fl-training', 'Đào tạo nhân viên trực tuyến', 'Buổi đào tạo quy trình, kỹ năng chăm sóc khách hàng tổ chức qua họp video Lark.'],
      ['crm-auto', 'Phê duyệt chi phí và ưu đãi', 'Đề nghị mua vật tư và ưu đãi cho khách được duyệt trên điện thoại, có lịch sử rõ ràng.'],
    ].map(([f, t, d]) => [sol(f), t, d]) as [string, string, string][],
    pains: [
      ['Lịch hẹn quản lý bằng sổ hoặc Excel', 'Dễ trùng lịch, khó biết bác sĩ nào còn trống.'],
      ['Quên nhắc tái khám', 'Khách đang điều trị dở dang không được nhắc đúng hẹn.'],
      ['Hồ sơ phân tán', 'Thông tin điều trị, ảnh, thanh toán nằm ở nhiều nơi.'],
      ['Vật tư khó kiểm soát', 'Không nắm được vật tư sắp hết hoặc đã dùng cho ca nào.'],
    ],
    modules: [
      ['Lịch hẹn trên Lark Base', 'Lịch theo bác sĩ và ghế điều trị, xem dạng lịch, tránh trùng giờ.'],
      ['Hồ sơ khách hàng', 'Thông tin khách, lịch sử điều trị, kế hoạch điều trị và thanh toán theo từng đợt.'],
      ['Nhắc lịch tự động', 'Nhắc lễ tân gọi xác nhận lịch hẹn và nhắc tái khám đúng hẹn.'],
      ['Chăm sóc sau điều trị', 'Ghi nhận phản hồi, khiếu nại và theo dõi đến khi xử lý xong.'],
      ['Vật tư và phê duyệt', 'Theo dõi nhập xuất vật tư, đề nghị mua hàng duyệt trên điện thoại.'],
      ['Dashboard phòng khám', 'Số ca, doanh thu theo bác sĩ, theo dịch vụ, tỷ lệ khách quay lại.'],
    ],
    tables: [
      ['Khách hàng', 'Thông tin liên hệ, nguồn khách, ghi chú.'],
      ['Lịch hẹn', 'Ngày giờ, bác sĩ, ghế, dịch vụ, trạng thái.'],
      ['Kế hoạch điều trị', 'Các bước điều trị, chi phí, đã thanh toán, còn lại.'],
      ['Bác sĩ và ghế', 'Lịch làm việc, chuyên môn.'],
      ['Vật tư', 'Mã, tồn kho, mức tối thiểu, nhập xuất.'],
    ],
    flow: [
      ['Đặt lịch', 'Lễ tân tạo lịch hẹn, xem lịch trống của bác sĩ trên chế độ xem lịch.'],
      ['Điều trị', 'Bác sĩ cập nhật kế hoạch và các bước đã làm.'],
      ['Thanh toán', 'Ghi nhận thanh toán theo đợt, công nợ tự tính.'],
      ['Tái khám', 'Hệ thống nhắc chăm sóc khách hàng liên hệ đúng hẹn.'],
    ],
    autos: [
      'Nhắc lễ tân xác nhận lịch hẹn của ngày hôm sau.',
      'Tạo việc gọi tái khám khi đến hạn trong kế hoạch điều trị.',
      'Cảnh báo khi vật tư xuống dưới mức tối thiểu.',
    ],
    faq: [
      ['Dữ liệu khách hàng có an toàn không?', 'Lark có chứng nhận bảo mật quốc tế như ISO 27001 và SOC 2. Quản trị viên phân quyền theo vai trò để mỗi người chỉ xem đúng dữ liệu cần thiết.'],
      ['Có quản lý nhiều chi nhánh phòng khám không?', 'Có. Dữ liệu chia theo chi nhánh, mỗi chi nhánh có dashboard riêng và ban giám đốc xem tổng.'],
      ['Lark có thay phần mềm bệnh án chuyên dụng không?', 'Lark phù hợp cho lịch hẹn, chăm sóc khách hàng, vận hành và báo cáo. Nếu phòng khám bắt buộc dùng phần mềm bệnh án riêng, Lark có thể chạy song song cho phần vận hành.'],
    ],
  },
  {
    slug: 'du-an-xay-dung',
    name: 'Dự án và xây dựng',
    title: 'Lark cho công ty dự án và xây dựng: tiến độ, công trường, vật tư và phê duyệt',
    seo: 'Lark cho xây dựng: tiến độ, công trường, chi phí',
    desc: 'Cách công ty dự án, xây dựng và nội thất dùng Lark để quản lý tiến độ dự án, báo cáo công trường, vật tư, hồ sơ, phê duyệt chi phí và họp với khách hàng.',
    lead: 'Dự án có nhiều bên, nhiều hạng mục và rất nhiều hồ sơ. Lark giúp văn phòng, công trường và khách hàng làm việc trên cùng một nơi: tiến độ cập nhật từ công trường, hồ sơ lưu theo dự án, chi phí được duyệt có lịch sử.',
    img: sol('pm-plan'),
    imgAlt: 'Theo dõi tiến độ dự án dạng Kanban trong Lark',
    shots: [
      ['pm-kickoff', 'Khởi động dự án', 'Họp khởi động, lịch họp định kỳ và tài liệu dự án gắn với nhau trong một nơi.'],
      ['pm-approval', 'Phê duyệt ngân sách dự án', 'Đề nghị ngân sách và chi phí đi qua luồng duyệt, người duyệt hỏi lại ngay trong nhóm chat.'],
      ['pm-dash', 'Dashboard nhiều dự án', 'Số dự án, tiến độ chung và việc theo từng người phụ trách trên một màn hình.'],
    ].map(([f, t, d]) => [sol(f), t, d]) as [string, string, string][],
    pains: [
      ['Tiến độ cập nhật chậm', 'Báo cáo công trường gửi qua ảnh và tin nhắn, văn phòng khó nắm tình hình thực tế.'],
      ['Hồ sơ dự án thất lạc', 'Bản vẽ, hợp đồng, biên bản nằm rải rác trong máy cá nhân và nhóm chat.'],
      ['Chi phí khó kiểm soát', 'Đề nghị mua vật tư, tạm ứng duyệt qua giấy hoặc tin nhắn, khó đối chiếu ngân sách.'],
      ['Phối hợp nhiều bên', 'Chủ đầu tư, thầu phụ, nhà cung cấp trao đổi ở nhiều kênh khác nhau.'],
    ],
    modules: [
      ['Quản lý dự án trên Lark Base', 'Hạng mục, người phụ trách, mốc tiến độ, xem dạng Gantt và Kanban.'],
      ['Nhật ký công trường', 'Báo cáo ngày bằng biểu mẫu có ảnh, nhân lực, khối lượng và vấn đề phát sinh.'],
      ['Phê duyệt chi phí', 'Đề nghị mua vật tư, tạm ứng, thanh toán thầu phụ theo luồng duyệt nhiều cấp.'],
      ['Hồ sơ theo dự án', 'Lark Drive và Wiki lưu bản vẽ, hợp đồng, biên bản theo từng dự án, phân quyền rõ.'],
      ['Họp và ghi biên bản', 'Họp video với khách hàng, AI ghi chú và tóm tắt nội dung cuộc họp.'],
      ['Dashboard dự án', 'Tiến độ, chi phí thực tế so với ngân sách và vấn đề tồn đọng của từng dự án.'],
    ],
    tables: [
      ['Dự án', 'Tên, khách hàng, giá trị, ngày bắt đầu, ngày hoàn thành.'],
      ['Hạng mục', 'Công việc, người phụ trách, tiến độ, mốc thời gian.'],
      ['Nhật ký công trường', 'Ngày, nhân lực, khối lượng, ảnh, vấn đề.'],
      ['Vật tư', 'Yêu cầu, số lượng, nhà cung cấp, trạng thái giao hàng.'],
      ['Chi phí', 'Khoản chi, dự án, số tiền, trạng thái duyệt.'],
    ],
    flow: [
      ['Lập kế hoạch', 'Chia hạng mục, giao người phụ trách và mốc tiến độ.'],
      ['Thi công', 'Công trường gửi nhật ký ngày bằng điện thoại.'],
      ['Chi phí', 'Đề nghị vật tư và thanh toán đi qua luồng phê duyệt.'],
      ['Nghiệm thu', 'Biên bản, hồ sơ lưu theo dự án, dashboard cập nhật tiến độ.'],
    ],
    autos: [
      'Nhắc người phụ trách khi hạng mục sắp đến hạn.',
      'Thông báo cho kế toán khi một khoản chi được duyệt.',
      'Gửi tổng hợp tiến độ các dự án vào nhóm ban giám đốc mỗi tuần.',
    ],
    faq: [
      ['Đối tác bên ngoài có dùng chung được không?', 'Có. Lark cho phép mời khách hàng, thầu phụ vào nhóm chat hoặc chia sẻ tài liệu, Base với quyền giới hạn.'],
      ['Công trường sóng yếu có dùng được không?', 'Ứng dụng Lark trên điện thoại chỉ cần kết nối di động thông thường để gửi báo cáo, ảnh và nhận việc.'],
      ['Có xem được tiến độ dạng Gantt không?', 'Có. Lark Base có chế độ xem Gantt để theo dõi tiến độ và phụ thuộc giữa các hạng mục.'],
    ],
  },
];

// Lark's own industry solutions first (retail, F&B, manufacturing), then the others Spark has built for.
const order = ['ban-le', 'nha-hang-fnb', 'san-xuat', 'khach-san', 'thuong-mai-dien-tu', 'phong-kham-nha-khoa', 'du-an-xay-dung'];
export const industries: Industry[] = order.map((k) => ({ ...all.find((x) => x.slug === k)!, id: k }));

import { en } from './industries-en';
import { zh } from './industries-zh';
type L = 'vi' | 'en' | 'zh';
const tr: Record<'en' | 'zh', Record<string, IndustryText>> = { en, zh };
/** Industries in one language, same order and images as the Vietnamese list. */
export const industriesFor = (lang: L): Industry[] =>
  lang === 'vi' ? industries : industries.map((x) => {
    const o = tr[lang][x.id!];
    return { ...x, ...o, shots: x.shots.map(([src], i) => [src, ...o.shots[i]] as [string, string, string]) };
  });
/** Page address of an industry: /lark/giai-phap/<slug>/ in Vietnamese, /en|zh/lark/solutions/<slug>/ otherwise. */
export const indPath = (lang: L, slug: string) => (lang === 'vi' ? `/lark/giai-phap/${slug}/` : `/${lang}/lark/solutions/${slug}/`);
/** Short card label: "Lark cho chuỗi bán lẻ", "Lark for retail chains", "Lark 连锁零售方案". */
export const indLabel = (lang: L, name: string) =>
  lang === 'vi' ? `Lark cho ${name.charAt(0).toLowerCase() + name.slice(1)}` : lang === 'en' ? `Lark for ${name.charAt(0).toLowerCase() + name.slice(1)}` : `Lark ${name}方案`;
