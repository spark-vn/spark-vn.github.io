// Lark customer stories, summarised in Vietnamese from the official pages on larksuite.com/customers.
// These are Lark's customers, not Spark projects. Figures are only those stated on the source page;
// quotes are Vietnamese translations of the quotes published there.
export type LarkCase = {
  key: string; // image file prefix in /images/site/lark-official/customers/
  name: string;
  meta: string; // country and business
  size?: string; // company size as stated by Lark
  stat: string; // headline figure, as stated by Lark
  text: string; // one-paragraph summary
  pains: string[]; // before Lark
  uses: [string, string][]; // [Lark product, how they use it]
  results: [string, string][]; // [figure or short label, explanation]
  quote?: [string, string]; // [quote, who]
  url: string;
};

const story = (s: string) => `https://www.larksuite.com/customer/stories/${s}`;

const c: Record<string, LarkCase> = {
  '7eleven': {
    key: '7eleven', name: '7-Eleven Philippines', meta: 'Philippines · Chuỗi cửa hàng tiện lợi', size: '5.000-9.999 nhân sự', stat: '4.000+ cửa hàng',
    text: 'Đơn vị nhượng quyền độc quyền 7-Eleven tại Philippines, vận hành hơn 4.000 cửa hàng (cả cửa hàng công ty và nhượng quyền) với hơn 5.000 nhân viên. Bài toán: giữ một chuẩn vận hành chung khi trụ sở không trực tiếp quản lý mọi cửa hàng.',
    pains: [
      'Báo cáo thăm cửa hàng của đội tư vấn vận hành nằm trong bảng tính, khó theo dõi việc khắc phục sau mỗi lần kiểm tra.',
      'Đề nghị mở cửa hàng mới và thay đổi nhân sự cửa hàng đi qua email; danh sách nhân sự là file offline, mỗi tháng mới cập nhật một lần.',
      'Đăng ký, điểm danh và góp ý các buổi giới thiệu sản phẩm nội bộ làm thủ công trên nhiều công cụ.',
    ],
    uses: [
      ['Lark Base', 'Đội tư vấn chấm điểm cửa hàng ngay trên điện thoại; điểm tự tổng hợp thành báo cáo và dashboard thời gian thực cho lãnh đạo.'],
      ['Biểu mẫu + Phê duyệt', 'Quét mã QR để gửi đề nghị thay đổi nhân sự, tự kích hoạt luồng phê duyệt; duyệt xong thì danh sách nhân sự cửa hàng tự cập nhật.'],
      ['Custom Workplace', 'Mỗi vai trò có trang làm việc riêng: trụ sở xem dashboard doanh số, cửa hàng chỉ thấy việc và công cụ cần dùng.'],
      ['Lark Wiki', 'Lưu quy trình và tài liệu đào tạo cho nhân viên mới.'],
    ],
    results: [
      ['30 ngày → 1 ngày', 'Thời gian xử lý đề nghị thay đổi nhân sự cửa hàng.'],
      ['Thời gian thực', 'Điểm kiểm tra chất lượng của từng cửa hàng hiển thị ngay trên dashboard.'],
      ['Không cần code', 'Các luồng tự động phức tạp được dựng mà không viết dòng code nào.'],
    ],
    quote: ['Với Lark, chúng tôi tự động hóa các quy trình phức tạp mà không phải viết một dòng code nào. Lark bảo mật, dùng tốt trên di động và hợp với cách chúng tôi làm việc hôm nay.', 'Arvin Reyes, Trưởng khối Công nghệ thông tin, 7-Eleven Philippines'],
    url: story('7eleven-4000-stores-powered-by-lark'),
  },
  aeon: {
    key: 'aeon', name: 'AEON MALL Bình Dương', meta: 'Việt Nam · Trung tâm thương mại', size: '1.000-4.999 nhân sự', stat: 'Khách hàng tại Việt Nam',
    text: 'Trung tâm thương mại AEON MALL Bình Dương làm việc hằng ngày với rất nhiều khách thuê mặt bằng và đối tác. Lark được Văn phòng đại diện AEONMALL tại TP.HCM giới thiệu và được khối Chiến lược kinh doanh mới của AEONMALL Việt Nam chấp thuận.',
    pains: [
      'Làm việc với khách thuê và đối tác chủ yếu bằng biểu mẫu giấy và quy trình thủ công.',
      'Khi cần giãn cách, các thủ tục gặp mặt trực tiếp không còn làm được như trước.',
    ],
    uses: [
      ['Phê duyệt', 'Mọi đề nghị của khách thuê đi qua một hệ thống phê duyệt tập trung, dùng được trên mọi thiết bị.'],
      ['Khảo sát', 'Thu ý kiến khách thuê trực tuyến thay cho phiếu giấy.'],
      ['Thông báo', 'Gửi thông báo nhanh đến khách thuê qua điện thoại và nhận phản hồi gọn trong một kênh.'],
    ],
    results: [
      ['Bỏ giấy tờ', 'Thay quy trình giấy bằng quy trình số.'],
      ['Một kênh', 'Phản hồi của khách thuê về một nơi, xử lý nhanh hơn.'],
      ['Dữ liệu tập trung', 'Ban quản lý theo dõi và phân tích dữ liệu dài hạn để ra quyết định.'],
    ],
    quote: ['Lark đã trở thành công cụ của AEON MALL Bình Dương, giúp chúng tôi làm tròn vai trò trong giai đoạn giãn cách. Chúng tôi mong được phát triển cùng nền tảng này.', 'Nguyễn Thị Huyền, Quản lý Chiến lược kinh doanh mới'],
    url: story('aeon-mall-binh-duong-top3'),
  },
  popmart: {
    key: 'popmart', name: 'POP MART', meta: 'Toàn cầu · Bán lẻ đồ chơi', size: '1.000-4.999 nhân sự', stat: '300 cửa hàng kiểm tra mỗi ngày',
    text: 'Thương hiệu đồ chơi nghệ thuật có mạng lưới cửa hàng và kênh online lớn. POP MART cần kiểm tra cửa hàng hằng ngày, đưa trải nghiệm "blind box" lên online và quản lý lịch livestream bán hàng.',
    pains: [
      'Kiểm tra hằng ngày 300 cửa hàng với hơn 20 tiêu chí: vệ sinh, phục vụ, quản lý hàng hóa, trưng bày.',
      'Đội R&D phải phối hợp nhanh để đưa trải nghiệm mua hàng tại cửa hàng lên kênh online.',
      'Cần sắp lịch và quản lý thông tin cho mạng lưới người làm nội dung livestream.',
    ],
    uses: [
      ['Lark Base', 'Ứng dụng kiểm tra cửa hàng tự dựng, không tốn thêm nguồn lực lập trình: nhân viên chấm trên điện thoại như điền khảo sát, tạo việc khắc phục ngay.'],
      ['Dashboard + Chat', 'Kết quả kiểm tra ghi nhận theo thời gian thực; các phòng ban liên quan theo dõi và xử lý tiếp.'],
      ['Lark Project', 'Chuẩn hóa quy trình R&D: thấy rõ tiến độ, người phụ trách từng yêu cầu, cập nhật đồng bộ vào nhóm chat.'],
    ],
    results: [
      ['Sớm hơn 70%', 'Đội R&D hoàn thành vòng cập nhật hàng trăm tính năng so với kế hoạch.'],
      ['8 ngày', 'Dựng xong hệ thống thương mại điện tử cho phòng livestream.'],
      ['300 cửa hàng', 'Được kiểm tra mỗi ngày trên cùng một hệ thống.'],
    ],
    quote: ['Điểm giá trị nhất của Lark Project là xác định và ghi lại rõ nhiệm vụ, mục tiêu ở từng mốc dự án. Nhờ vậy cả đội bớt phải trao đổi qua lại và làm song song mà không sai sót.', 'Hugo, Giám đốc sản phẩm, Trung tâm R&D công nghệ POP MART'],
    url: story('pop-mart-manages-300-store-inspections-cuts-research-development-lead-time'),
  },
  haidilao: {
    key: 'haidilao', name: 'Haidilao', meta: 'Toàn cầu · Chuỗi lẩu', size: '10.000+ nhân sự', stat: 'Hiệu suất vận hành +25%',
    text: 'Chuỗi lẩu thành lập năm 1994, vận hành hơn 1.000 nhà hàng trên thế giới. Haidilao dùng Lark để thống nhất tiêu chuẩn món ăn và phục vụ, thực thi đồng đều giữa các cửa hàng và đọc số liệu kinh doanh dễ dàng.',
    pains: [
      'Lỗi nguyên liệu phát hiện ở cửa hàng mất nhiều ngày mới liên hệ được nhà cung cấp và xử lý xong.',
      'Công thức và tiêu chuẩn chế biến nằm trong file Excel, Word, in ra để đào tạo, mỗi cửa hàng cập nhật một kiểu.',
      'Nhiều hệ thống riêng lẻ, muốn xem bức tranh doanh thu phải làm sạch và ghép dữ liệu thủ công.',
      'Nhân viên cửa hàng ở xa trụ sở, ít kênh để góp ý.',
    ],
    uses: [
      ['Workplace + Thông báo', 'Mọi nhân viên xem cùng một bộ tiêu chuẩn mới nhất; cập nhật quan trọng được đẩy đúng người và xác nhận đã đọc.'],
      ['Help Desk', 'Tự động trả lời câu hỏi thường gặp của nhân viên.'],
      ['Lark Base', 'Cửa hàng báo lỗi món ăn bằng biểu mẫu trên điện thoại, tự chuyển đến đội xử lý; báo cáo doanh thu có nhắc hạn và dashboard tự cập nhật.'],
      ['Moments', 'Bảng chủ đề để nhân viên ở mọi cửa hàng gửi ý tưởng, góp ý; có đội vận hành theo dõi và thực hiện.'],
    ],
    results: [
      ['2-3 ngày → 2 giờ', 'Thời gian xử lý lỗi món ăn.'],
      ['70%+', 'Câu hỏi nội bộ được trả lời tự động qua Help Desk.'],
      ['60.000+ giờ/năm', 'Thời gian bộ phận hành chính tiết kiệm được.'],
    ],
    quote: ['Lark giúp hiệu suất của chúng tôi tăng rõ rệt mà không phải xoay xở với giấy tờ và nhiều công cụ. Lark giúp chúng tôi giữ được chất lượng phục vụ mình tự hào, và mở đường cho các quản lý nhà hàng giải bài toán tăng trưởng bằng số hóa.', 'Yang Xibei, Giám đốc Thương hiệu và Marketing, Super Hi International'],
    url: story('haidilao-digital-transformation-lark-top3'),
  },
  zus: {
    key: 'zus', name: 'ZUS Coffee', meta: 'Malaysia, Philippines · Chuỗi cà phê', size: '1.000-4.999 nhân sự', stat: '400+ cửa hàng trong 3 năm',
    text: 'Chuỗi cà phê thành lập năm 2019, đặt mục tiêu mở ít nhất 30 cửa hàng mỗi tháng. Lark là nền tảng điều phối việc mở cửa hàng, giao tiếp nội bộ và văn hóa công ty trong giai đoạn tăng trưởng nhanh.',
    pains: [
      'Mở 30+ cửa hàng mỗi tháng cần theo dõi và phối hợp tiến độ chặt chẽ.',
      'Email, WhatsApp, Telegram ổn khi có 1-2 cửa hàng, nhưng với hơn 300 cửa hàng thì khó tìm thông tin và tìm đúng người.',
      'Cần giữ văn hóa gắn kết khi đội ngũ tăng nhanh.',
    ],
    uses: [
      ['Lark Base', 'Một nguồn dữ liệu chung cho dự án mở cửa hàng, phân quyền chặt, cảnh báo tự động (ví dụ trạng thái thanh toán) và dashboard thời gian thực.'],
      ['Messenger + Thông báo', 'Thay các nhóm chat rời rạc bằng kênh có tổ chức; nhân viên mới tự vào đúng nhóm, thông báo quan trọng đến mọi người.'],
      ['Phê duyệt', 'Duyệt bản vẽ thi công cửa hàng thay cho chuỗi email qua lại.'],
      ['Moments', 'Ghi nhận thành tích nhân viên và lời khen của khách hàng trên mạng nội bộ.'],
    ],
    results: [
      ['3 giờ → 15 phút', 'Thời gian làm báo cáo tuần, giảm hơn 90%.'],
      ['Vài ngày → vài giờ', 'Thời gian phê duyệt bản vẽ thi công.'],
      ['400+ cửa hàng', 'Mở trong 3 năm.'],
    ],
    quote: ['Quy trình từ đầu đến cuối rất dài và không được phép đứt gãy thông tin. Điểm mạnh của Lark là kết nối liền mạch mọi khâu của quy trình đó.', 'Eddie Goh, Tổng giám đốc, ZUS Coffee'],
    url: story('400-stores-3-years-zus-coffee-lark-expansion-journey'),
  },
  marrybrown: {
    key: 'marrybrown', name: 'Marrybrown', meta: 'Malaysia · Chuỗi đồ ăn nhanh nhượng quyền', size: '10.000+ nhân sự', stat: '500+ cửa hàng, 16 quốc gia',
    text: 'Thương hiệu đồ ăn nhanh Halal thành lập năm 1981 tại Johor Bahru, có hơn 500 cửa hàng ở 16 quốc gia. Trụ sở cần điều phối mạng lưới nhượng quyền trên nhiều khu vực.',
    pains: [
      'Dữ liệu cửa hàng nằm rải rác trong nhiều bảng tính và ở nhiều người.',
      'Phê duyệt giữa trụ sở và cửa hàng đi qua chat và email.',
      'SOP và tài liệu đào tạo phụ thuộc vào một số nhân viên lâu năm.',
    ],
    uses: [
      ['Lark Base', 'Một cơ sở dữ liệu sống cho mọi cửa hàng nhượng quyền; quản lý tài sản IT và cho mượn thiết bị có nhắc trả tự động.'],
      ['Phê duyệt', 'Phát hành voucher, đề nghị của bên nhượng quyền, đơn mua hàng đi theo luồng chuẩn.'],
      ['Lark Wiki', 'Một nguồn SOP và chính sách thống nhất, bên nhượng quyền mới tự học và bắt đầu.'],
      ['Dashboard + Lịch', 'Checklist chất lượng hằng ngày thành dashboard trực tiếp; lịch thăm cửa hàng hằng tháng dùng chung.'],
    ],
    results: [
      ['Vài tháng → vài giờ', 'Thời gian phê duyệt các đề nghị giữa trụ sở và cửa hàng.'],
      ['Một nguồn dữ liệu', 'Trụ sở tra cứu ngay thông tin mọi cửa hàng.'],
      ['Không xuất file', 'Quản lý xem chất lượng, dịch vụ trên dashboard lọc sẵn.'],
    ],
    quote: ['Lark đã thay đổi cách chúng tôi vận hành, mang lại sự rõ ràng, tốc độ và đồng bộ trong toàn tổ chức.', 'Dr. Liana, Quản lý IT, Marrybrown'],
    url: story('marrybrown'),
  },
  coconut: {
    key: 'coconut', name: 'Coconut&Co', meta: 'Singapore · Sản xuất và phân phối', size: '21-50 nhân sự', stat: 'Yêu cầu sản xuất: 30 phút còn 5 phút',
    text: 'Doanh nghiệp thành lập năm 2000, từ nhà cung cấp trở thành nhà nhập khẩu, sản xuất và phân phối sản phẩm dừa. Là doanh nghiệp nhỏ, Coconut&Co tự dựng quy trình trên Lark mà không cần lập trình hay thuê đơn vị IT.',
    pains: [
      'Quy trình sản xuất, tồn kho, giao hàng rời rạc; theo dõi đơn qua các nhóm WhatsApp, nhập liệu tay dễ sai.',
      'Không có dữ liệu để phân tích giá nhà cung cấp báo.',
      'Bộ phận tài chính đối soát, xử lý chi phí và phê duyệt bằng giấy.',
    ],
    uses: [
      ['Biểu mẫu Lark Base', 'Sales gửi yêu cầu sản xuất (ngày, mặt hàng, số lượng); trước khi sản xuất hệ thống nhắc công nhân nhập hạn dùng kèm ảnh.'],
      ['Cảnh báo tồn kho', 'Thông báo ngay khi hàng xuất nhập để phối hợp với tài xế lấy hàng.'],
      ['Gallery view', 'Kiểm kho trên điện thoại bằng hình ảnh thay cho chép tay rồi nhập Excel.'],
      ['Biểu mẫu báo giá', 'Nhà cung cấp gửi báo giá trực tiếp, lưu lịch sử để phân tích xu hướng giá.'],
    ],
    results: [
      ['30 → 5 phút', 'Thời gian tạo yêu cầu sản xuất, giảm 83%.'],
      ['1 giờ → 30 phút', 'Thời gian kiểm kho.'],
      ['1 ngày → 10 phút', 'Thời gian cập nhật giá từ nhà cung cấp.'],
    ],
    quote: ['Lark giúp một doanh nghiệp nhỏ như chúng tôi tự triển khai quy trình mà không cần biết lập trình hay phụ thuộc đơn vị IT.', 'Kelvin Ngian, Tổng giám đốc, Coconut&Co'],
    url: story('production-delivery-siam-coconut-co-supply-chain-shift-lark'),
  },
  pjparawood: {
    key: 'pjparawood', name: 'PJ Parawood', meta: 'Thái Lan · Sản xuất, xuất khẩu đồ gia dụng', size: '1.000-4.999 nhân sự', stat: '2.500+ tài liệu, 1.000+ SKU',
    text: 'Nhà sản xuất và xuất khẩu đồ gia dụng hàng đầu Thái Lan, cung cấp cho các nhà bán lẻ lớn trên thế giới. Công ty vừa sản xuất, vừa bán B2B, bán online và làm việc đa ngôn ngữ.',
    pains: [
      'Ban lãnh đạo cần xem báo cáo năng suất và hao hụt hai lần mỗi ngày nhưng phải đăng nhập ERP thủ công.',
      'Hơn 2.500 tài liệu cho hơn 1.000 SKU, phê duyệt qua email.',
      'Doanh số rải rác trên nhiều kênh bán, khó tổng hợp.',
      'Kiểm tra QC và báo cáo sự cố làm trên giấy; nhân viên ít kênh góp ý.',
    ],
    uses: [
      ['Bot + API', 'Bot Lark kết nối máy móc trên dây chuyền, gửi báo cáo và cảnh báo sự cố ngay lập tức.'],
      ['Phê duyệt + Wiki', 'Mỗi phòng có luồng duyệt tài liệu riêng; thông tin sản phẩm và SOP gom về Wiki.'],
      ['Lark Base', 'Doanh số các kênh tự đổ về qua API; QC, sự cố và yêu cầu khắc phục (CAR) quản lý trên máy tính và điện thoại.'],
      ['Moments + Workplace', 'Kênh hai chiều để lãnh đạo và nhân viên chia sẻ, phản hồi.'],
    ],
    results: [
      ['Thời gian thực', 'Theo dõi sản lượng máy và phát hiện sự cố nhanh hơn.'],
      ['Một nguồn', 'Doanh số mọi kênh trên cùng một bảng.'],
      ['Tiết kiệm chi phí', 'Bộ ứng dụng tích hợp thay cho nhiều phần mềm riêng lẻ.'],
    ],
    quote: ['Là công ty vừa sản xuất, bán B2B, thương mại điện tử và cần đa ngôn ngữ, Lark đóng vai trò quan trọng trong tăng trưởng của chúng tôi và giúp tiết kiệm đáng kể chi phí phần mềm.', 'Andrew De Jesus, CEO, PJ Parawood'],
    url: story('pj-parawood-story'),
  },
  sobanhang: {
    key: 'sobanhang', name: 'SoBanHang', meta: 'Việt Nam · Nền tảng bán hàng online', stat: '45 nhân viên chuyển sang Lark trong 3 ngày',
    text: 'Startup Việt Nam giúp hộ kinh doanh nhỏ mở cửa hàng online, bán cho nhiều khách hơn và quản lý dòng tiền ngay trên điện thoại.',
    pains: [
      'Đã thử DingTalk, Skype, Telegram nhưng chưa có công cụ nào thật sự "tất cả trong một".',
      'Khó làm quen, khó đưa nhân viên mới vào, thiếu tích hợp mở và thiếu hỗ trợ tiếng Việt.',
    ],
    uses: [
      ['Messenger + Docs', 'Toàn công ty làm việc trên một nền tảng, bỏ các ứng dụng rời rạc.'],
      ['Chấm công + Phê duyệt', 'Tự động hóa các việc nhân sự, hành chính ngay trong Lark.'],
      ['Nhóm và tài liệu bên ngoài', 'Cộng tác an toàn với đối tác mà không phải rời Lark.'],
    ],
    results: [
      ['3 ngày', 'Toàn bộ 45 nhân viên chuyển sang Lark.'],
      ['Một công cụ', 'Không phải duy trì nhiều phần mềm, nhiều tài khoản.'],
      ['Dịch tự động', 'Giúp các nhóm làm việc từ xa kết nối tốt hơn.'],
    ],
    quote: ['Lark đúng là giải pháp tất cả trong một mà chúng tôi tìm kiếm. Đưa đội ngũ vào dùng rất dễ, và các thành phần kết hợp với nhau trên cùng một nền tảng.', 'Bùi Hải Nam, CEO và đồng sáng lập, SoBanHang'],
    url: story('sobanhang-top3'),
  },
  desty: {
    key: 'desty', name: 'Desty', meta: 'Indonesia · Công cụ cho người bán online', size: '101-250 nhân sự', stat: 'Đội Trung Quốc và Indonesia trên một nền tảng',
    text: 'Startup cung cấp công cụ cho người bán online, KOL và nhà sáng tạo nội dung xây dựng hiện diện trực tuyến. Đội ngũ làm việc giữa Indonesia và Trung Quốc.',
    pains: [
      'Dùng WhatsApp, DingTalk, Slack riêng lẻ, thiếu tích hợp nên phải duy trì nhiều ứng dụng cho việc cơ bản.',
      'Cộng tác xuyên biên giới giữa hai văn phòng gặp nhiều trở ngại.',
    ],
    uses: [
      ['Messenger + Họp video', 'Giao tiếp và họp trực tuyến trong cùng một nền tảng, không cần VPN hay phần mềm dịch riêng.'],
      ['Nền tảng mở', 'Kết nối Google Drive, Trello, Google Analytics vào Lark.'],
      ['Phê duyệt', 'Tự động hóa các việc nhân sự.'],
    ],
    results: [
      ['Một phần mềm', 'Giảm chi phí duy trì công cụ.'],
      ['Liên vùng', 'Cộng tác giữa các đội khu vực tốt hơn.'],
      ['Ít lãng phí', 'Nhân viên hài lòng hơn vì bớt mất thời gian.'],
    ],
    quote: ['Chuyển từ Slack và DingTalk sang Lark, chúng tôi bất ngờ vì mọi thứ cần dùng đều có trong một ứng dụng đơn giản. Lark giúp các đội khu vực làm việc tốt hơn, tiết kiệm thời gian, chi phí và làm việc vui hơn.', 'Mulyono Xu, đồng sáng lập và CEO, Desty'],
    url: story('desty-top3'),
  },
  whitecoat: {
    key: 'whitecoat', name: 'WhiteCoat', meta: 'Singapore · Khám chữa bệnh từ xa', size: '51-100 nhân sự', stat: 'Trụ sở Singapore và đội ngũ tại Việt Nam',
    text: 'Nền tảng khám và điều trị từ xa qua ứng dụng di động, từ chẩn đoán, điều trị đến giao thuốc. WhiteCoat có trụ sở tại Singapore và một bộ phận lớn tại Việt Nam.',
    pains: [
      'Dùng nhiều ứng dụng khác nhau giữa các đội khu vực, gây nhầm lẫn và kém hiệu quả.',
      'Rào cản ngôn ngữ giữa trụ sở Singapore và đội ngũ Việt Nam, phải nhờ công cụ dịch bên ngoài.',
      'Cần tài liệu trên đám mây để nhiều văn phòng cùng soạn, hỗ trợ nhiều ngôn ngữ.',
    ],
    uses: [
      ['Lark Drive + Docs', 'Nơi chung để các đội khu vực chia sẻ và cùng chỉnh sửa tài liệu trên máy tính và điện thoại.'],
      ['Dịch bằng AI', 'Đội Singapore và Việt Nam nhắn tin, trao đổi dễ dàng hơn.'],
      ['Tất cả trong một', 'Lịch, lưu trữ và họp video trong cùng một ứng dụng.'],
    ],
    results: [
      ['Tiết kiệm chi phí', 'Bỏ các công cụ lịch, lưu trữ, họp video trả tiền riêng trước đây.'],
      ['Cộng tác tốt hơn', 'Các đội giao tiếp tốt và gắn kết hơn.'],
      ['Năng suất cao hơn', 'Nhân viên xử lý công việc từ bất cứ đâu bằng ứng dụng di động.'],
    ],
    quote: ['WhiteCoat rất thích việc có thể cộng tác ngay khi xem tài liệu hay bảng tính. Lark mang lại nhiều hơn hẳn công cụ soạn thảo cơ bản chúng tôi dùng trước đây.', 'Mario Nicolas, Giám đốc sản phẩm, WhiteCoat'],
    url: story('whitecoat'),
  },
  digiplus: {
    key: 'digiplus', name: 'DigiPlus', meta: 'Philippines · Giải trí số', size: '1.000-4.999 nhân sự', stat: 'Phê duyệt: 8 ngày còn 1 ngày',
    text: 'Doanh nghiệp giải trí số tại Philippines với mạng lưới khoảng 2.000 nhân sự từ nhiều quốc gia. DigiPlus dùng Lark và Meegle để giao tiếp, quản lý dự án và xử lý yêu cầu nội bộ.',
    pains: [
      'Nhân viên đến từ nhiều nước, muốn trao đổi bằng tiếng mẹ đẻ; nhiều ứng dụng chat gây rủi ro bảo mật.',
      'Cần công cụ quản lý dự án và yêu cầu công việc chuyên dụng.',
      'Phê duyệt và xử lý sự cố làm thủ công, dễ sót yêu cầu.',
    ],
    uses: [
      ['Messenger + Thông báo', 'Chat, email, họp trên một nền tảng có dịch; thông báo chính thức đến toàn công ty.'],
      ['Lark Wiki', 'Quy định và SOP gom về một nguồn thông tin tin cậy.'],
      ['Meegle', 'Quản lý dự án và yêu cầu công việc giữa các đội.'],
      ['Phê duyệt', 'Số hóa đề nghị nội bộ và theo dõi sự cố IT.'],
    ],
    results: [
      ['8 ngày → 1 ngày', 'Quy trình phê duyệt của bộ phận IT.'],
      ['1 ngày → 3 giờ', 'Thời gian xử lý sự cố IT.'],
      ['99,9%', 'Tỷ lệ hài lòng với hỗ trợ IT.'],
    ],
    quote: ['Nền tảng giao tiếp hợp nhất của Lark kết nối liền mạch đội ngũ đa dạng, toàn cầu của chúng tôi, vượt qua rào cản ngôn ngữ và tinh gọn quy trình. Hệ thống thông tin tập trung đóng vai trò then chốt trong cải thiện vận hành nội bộ.', 'Rick Li, Giám đốc Kỹ thuật số, DigiPlus'],
    url: story('digiplus-communication-project-management-success-with-lark'),
  },
};

export const casesByIndustry: Record<string, LarkCase[]> = {
  'ban-le': [c['7eleven'], c.aeon, c.popmart],
  'nha-hang-fnb': [c.haidilao, c.zus, c.marrybrown],
  'san-xuat': [c.coconut, c.pjparawood],
  'thuong-mai-dien-tu': [c.sobanhang, c.desty, c.popmart],
  'phong-kham-nha-khoa': [c.whitecoat],
  'du-an-xay-dung': [c.digiplus, c.zus],
};

/** Logos for the strip on /lark/, Vietnamese customers first. */
export const caseLogos: LarkCase[] = [c.aeon, c.sobanhang, c['7eleven'], c.haidilao, c.popmart, c.zus, c.marrybrown, c.coconut, c.pjparawood, c.desty, c.digiplus];

export const caseImg = (k: string, part: 'cover' | 'logo') => `/images/site/lark-official/customers/${k}-${part}.webp`;

import { casesEn, casesZh } from './lark-cases-i18n';
/** Stories for one industry in one language (names, logos and links stay the same). */
export const casesFor = (lang: 'vi' | 'en' | 'zh', id: string): LarkCase[] =>
  (casesByIndustry[id] ?? []).map((x) => (lang === 'vi' ? x : { ...x, ...(lang === 'en' ? casesEn : casesZh)[x.key] }));
/** Logo strip in one language (only the hover title changes). */
export const caseLogosFor = (lang: 'vi' | 'en' | 'zh'): LarkCase[] =>
  caseLogos.map((x) => (lang === 'vi' ? x : { ...x, ...(lang === 'en' ? casesEn : casesZh)[x.key] }));
