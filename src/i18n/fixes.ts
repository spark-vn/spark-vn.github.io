// Corrections to the original site's translation table (src/i18n/dict.json), checked line by line on 2026-12-10.
// Keys are the English text exactly as used in the site. These win over dict.json and ui.ts.
// Why each one is here: the table's text had a wrong meaning, lost separators where a line break used to be,
// a typo (e.g. "IS0"), or a stray character.
export const fixes: Record<string, { vi?: string; zh?: string }> = {
  // ── Products page headline: these systems are not part of Lark (2026-12-17)
  'Industry management systems for your business': { vi: 'Hệ thống quản trị chuyên ngành cho doanh nghiệp', zh: '面向企业的行业管理系统' },
  'HR, ERP, BI, retail store, asset and competency management systems, with consulting and rollout by Spark.': { vi: 'Hệ thống quản trị nhân sự, ERP, BI, điểm bán, tài sản và đánh giá năng lực, do Spark tư vấn và triển khai.', zh: '人事、ERP、BI、门店、资产与能力评估管理系统，由 Spark 提供咨询与实施。' },
  // ── Lark licence and rollout pages (added 2026-12-17)
  'Buy Lark licences': { vi: 'Mua bản quyền Lark', zh: '购买 Lark 许可' },
  'Official licences, VND quotes and local invoices': { vi: 'Bản quyền chính hãng, báo giá VNĐ, hóa đơn trong nước', zh: '正版许可、越南盾报价与本地发票' },
  'Lark rollout': { vi: 'Triển khai Lark', zh: 'Lark 实施' },
  'Setup, data migration and training': { vi: 'Thiết lập, chuyển dữ liệu và đào tạo', zh: '配置、数据迁移与培训' },
  // ── wrong or weakened meaning (VI)
  'Intelligent Empowerment · Renew Everything': { vi: 'Số hóa thông minh · Đổi mới toàn diện' },
  'Your business success starts here.': { vi: 'Thành công của doanh nghiệp bạn bắt đầu từ đây.' },
  'Looking for local Lark partners': { vi: 'Tìm đối tác Lark tại địa phương' },
  'Connect with our trusted local channel partners to streamline your Lark experience.': {
    vi: 'Kết nối với các đối tác kênh địa phương uy tín của chúng tôi để trải nghiệm Lark thuận lợi hơn.',
    zh: '联系我们值得信赖的本地渠道合作伙伴，让您的 Lark 使用体验更加顺畅。',
  },
  'Team up with Spark for mutual success': { vi: 'Hợp tác cùng Spark, cùng nhau thành công' },
  'Focus on Enterprise Needs': { vi: 'Tập trung vào nhu cầu doanh nghiệp' },
  'Multi-regional Business Coverage': { vi: 'Hiện diện tại nhiều khu vực' },
  'Become an industry leader in the region': { vi: 'Trở thành doanh nghiệp dẫn đầu ngành trong khu vực' },
  'Integrity & Down-to-Earth': { vi: 'Ngay thẳng & Thực tế' },
  'Team': { vi: 'Tinh thần đồng đội' },
  'Core Team Members': { vi: 'Thành viên nòng cốt' },
  'Instant Messaging': { vi: 'Nhắn tin tức thời (IM)' },
  'Senke Employment': { vi: 'Nền tảng việc làm Senke' },
  'Data & Low-code': { vi: 'Nền tảng dữ liệu & Low-code' },
  'Evaluation System': { vi: 'Hệ thống đánh giá năng lực' },
  'Your Dedicated Software Advisor': { vi: 'Chuyên gia tư vấn phần mềm riêng' },
  'Carry out systematic talent inventory for enterprises': { vi: 'Đánh giá & quy hoạch nhân tài một cách hệ thống' },
  'Full Lifecycle Recruitment Management': { vi: 'Quản lý tuyển dụng toàn quy trình' },
  'The Next-Generation Enterprise Collaboration Platform': { vi: 'Nền tảng cộng tác doanh nghiệp thế hệ mới', zh: '下一代企业协作平台' },
  'Lark - Next-Generation Enterprise Collaboration Platform': { vi: 'Lark – Nền tảng cộng tác doanh nghiệp thế hệ mới' },
  'one-stop': { vi: 'Tất cả trong một' },
  'Group & Global Operations': { vi: 'Vận hành tập đoàn & toàn cầu' },
  'Team Strengths': { vi: 'Năng lực đội ngũ' },
  'One of the most critical management practices for business operations': { vi: 'Một trong những hoạt động quản lý quan trọng nhất của doanh nghiệp' },
  'Native Unitized Store Management for Enterprises': { vi: 'Quản lý theo đơn vị cửa hàng' },
  'Data-Driven Dashboard & Store Monitoring': { vi: 'Bảng điều khiển dữ liệu & giám sát cửa hàng' },
  'Real-time Inventory Management & Data Insights': { vi: 'Quản lý tồn kho thời gian thực & phân tích dữ liệu' },
  'Print Asset Labels with One Click to Streamline Operations': { vi: 'In nhãn tài sản chỉ với một chạm – Đơn giản hóa thao tác' },
  'Won the V-Star Innovation Contribution Award': { vi: 'Đạt giải Đóng góp Đổi mới V-Star' },
  'Won the Best Technical Partner Award from Xiaotiancai': { vi: 'Đạt giải Đối tác Kỹ thuật Xuất sắc nhất của Xiaotiancai' },
  'Won the Best Technical Partner Award from vivo': { vi: 'Đạt giải Đối tác Kỹ thuật Xuất sắc nhất của vivo' },
  'We’re looking for like-minded people to join us.': { vi: 'Chúng tôi tìm kiếm những người cùng chí hướng.' },
  'Empower enterprises in digital transformation and safeguard your journey every step of the way.': { vi: 'Đồng hành cùng doanh nghiệp trên hành trình chuyển đổi số, hỗ trợ bạn ở từng bước đi.' },
  'Employees enjoy a smooth, efficient experience using Lark for daily work.': { vi: 'Nhân viên làm việc hằng ngày trên Lark một cách mượt mà, hiệu quả.' },
  'A variety of subscription content enables efficient user outreach, and Lark Live empowers retail store operational activities.': {
    vi: 'Nội dung đa dạng từ kênh đăng ký giúp tiếp cận người dùng hiệu quả; Lark Live hỗ trợ các hoạt động vận hành tại cửa hàng.',
  },

  // ── separators lost where the source had a line break (VI)
  'Full-link encryption safeguards communication security': { vi: 'Mã hóa toàn trình, an toàn tuyệt đối cho mọi cuộc trò chuyện' },
  'Cross-platform Coverage, Meet All Diverse Needs': { vi: 'Bao phủ đa nền tảng, đáp ứng mọi nhu cầu' },
  'Group-level deployment to optimize organizational management': { vi: 'Triển khai cấp tập đoàn, tối ưu quản lý tổ chức' },
  'Customizable card messages to enrich interactive forms': { vi: 'Tin nhắn thẻ tùy chỉnh, tương tác phong phú hơn' },
  'Intelligent customer service robot to boost service efficiency': { vi: 'Chatbot AI chăm sóc khách hàng, nâng cao hiệu quả dịch vụ' },
  'Customizable operations for conversation scenarios to enhance user experience': { vi: 'Tùy chỉnh thao tác hội thoại, nâng cao trải nghiệm người dùng' },
  'Provides visual editing tools for easy configuration of backend logic. Supports combining multiple APIs and database tables to orchestrate complex business processes. Data can be retrieved via various methods including APIs and SQL to meet diverse scenario requirements. Parallel and serial calls are available to improve data processing efficiency. Process controls such as loops and branches are supported to fulfill varied business demands. Custom extensions via scripts are allowed to enhance platform functionality.': {
    vi: 'Thiết kế logic xử lý bằng giao diện trực quan. Kết hợp nhiều API và bảng dữ liệu để xây dựng quy trình nghiệp vụ phức tạp. Hỗ trợ API, SQL và nhiều phương thức truy xuất dữ liệu. Thực thi song song hoặc tuần tự để tối ưu hiệu suất. Hỗ trợ rẽ nhánh, vòng lặp và các điều kiện nghiệp vụ. Mở rộng chức năng linh hoạt bằng script tùy chỉnh.',
  },
  'Adopt permission control to ensure each node can only view and edit authorized data. Equipped with workflow judgment logic to automatically execute subsequent steps based on business rules. Support workflow rollback, allowing users to revert to the previous node or any earlier node. Provide real-time workflow notifications to relevant responsible persons for smooth process execution.': {
    vi: 'Kiểm soát quyền truy cập theo từng bước xử lý. Tự động điều hướng quy trình theo quy tắc nghiệp vụ. Cho phép trả quy trình về bước trước đó hoặc bất kỳ bước nào trước đó. Thông báo theo thời gian thực đến đúng người phụ trách.',
  },

  // ── typos and stray characters (ZH / VI)
  'Lark Partner': { zh: 'Lark 合作伙伴' },
  'Spark Technology Company Limited (hereinafter referred to as Spark)': { zh: 'Spark Technology Company Limited（以下简称 Spark）' },
  'Multi-Role Permission Configuration': { zh: '多角色权限配置' },
  'ISO 27001 Information Security Management System': { vi: 'ISO/IEC 27001 – Hệ thống Quản lý An toàn Thông tin' },
  'ISO/IEC 27017 Cloud Information Security Management System': { zh: 'ISO 27017 云安全管理体系' },
  'CSA STAR Cloud Security Certification': { zh: 'CSA STAR 云安全认证' },
  'ITSS Cloud Service Capability Assessment (SaaS)': { zh: 'ITSS 云服务能力评估（SaaS）' },
  'Grow': { zh: '成长' },
};
