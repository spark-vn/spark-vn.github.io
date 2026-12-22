/**
 * Full Lark plan comparison, copied row by row from Lark's official plans page
 * https://www.larksuite.com/en_us/plans ("Compare plans and features", full feature list), checked 22/12/2026.
 * Columns: Starter, Basic, Pro, Enterprise. 'Y' = included, '-' = not included.
 * Cell text is English; VALUES below gives its Vietnamese and Chinese. Text not in VALUES (numbers, sizes) is the same in every language.
 */
type T = { en: string; vi: string; zh: string };
export type PlanRow = { k: T; v: [string, string, string, string] };
export type PlanGroup = { g: T; d: T; rows: PlanRow[] };

const r = (en: string, vi: string, zh: string, ...v: [string, string, string, string]): PlanRow => ({ k: { en, vi, zh }, v });
const Y = 'Y';
const N = '-';

export const VALUES: Record<string, { vi: string; zh: string }> = {
  Unlimited: { vi: 'Không giới hạn', zh: '不限' },
  '5 TB (expandable)': { vi: '5 TB (mở rộng được)', zh: '5 TB（可扩容）' },
  '15 TB (expandable)': { vi: '15 TB (mở rộng được)', zh: '15 TB（可扩容）' },
  '15 TB + 30 GB per user (expandable)': { vi: '15 TB + 30 GB mỗi người dùng (mở rộng được)', zh: '15 TB + 每用户 30 GB（可扩容）' },
  '18 months': { vi: '18 tháng', zh: '18 个月' },
  Permanent: { vi: 'Vĩnh viễn', zh: '永久' },
  'Supergroups with 5,000 or more': { vi: 'Siêu nhóm từ 5.000 người trở lên', zh: '5,000 人及以上超大群' },
  '24 hours': { vi: '24 giờ', zh: '24 小时' },
  '1-on-1 only': { vi: 'Chỉ họp 1-1', zh: '仅限 1 对 1' },
  '5 million minutes per year (expandable)': { vi: '5 triệu phút mỗi năm (mở rộng được)', zh: '每年 500 万分钟（可扩容）' },
  '10 million minutes/year + 2,000 minutes/year per user (expandable)': { vi: '10 triệu phút/năm + 2.000 phút/năm mỗi người dùng (mở rộng được)', zh: '每年 1,000 万分钟 + 每用户每年 2,000 分钟（可扩容）' },
  'Available as an add-on': { vi: 'Mua thêm', zh: '可加购' },
  'Limited trial': { vi: 'Dùng thử giới hạn', zh: '有限试用' },
  '1,000 runs per month': { vi: '1.000 lượt mỗi tháng', zh: '每月 1,000 次' },
  '1,000 runs per month (expandable)': { vi: '1.000 lượt mỗi tháng (mở rộng được)', zh: '每月 1,000 次（可扩容）' },
  '50,000 runs per month (expandable)': { vi: '50.000 lượt mỗi tháng (mở rộng được)', zh: '每月 50,000 次（可扩容）' },
  '500,000 runs per month (expandable)': { vi: '500.000 lượt mỗi tháng (mở rộng được)', zh: '每月 500,000 次（可扩容）' },
  '20 + Number of users': { vi: '20 + số người dùng', zh: '20 + 用户数' },
  '30 + Number of users': { vi: '30 + số người dùng', zh: '30 + 用户数' },
  '10,000 calls per month': { vi: '10.000 lượt gọi mỗi tháng', zh: '每月 10,000 次调用' },
  '2,000 runs per month': { vi: '2.000 lượt mỗi tháng', zh: '每月 2,000 次' },
  '2,000 runs per month (expandable)': { vi: '2.000 lượt mỗi tháng (mở rộng được)', zh: '每月 2,000 次（可扩容）' },
  '20,000 runs per month (expandable)': { vi: '20.000 lượt mỗi tháng (mở rộng được)', zh: '每月 20,000 次（可扩容）' },
  '100,000 runs per month (expandable)': { vi: '100.000 lượt mỗi tháng (mở rộng được)', zh: '每月 100,000 次（可扩容）' },
  '17 x 7 (00:00-17:00 UTC)': { vi: '17 x 7 (00:00-17:00 UTC)', zh: '17 x 7（UTC 00:00-17:00）' },
  '8 x 5 (02:00-04:00 & 05:00-11:00 UTC)': { vi: '8 x 5 (02:00-04:00 và 05:00-11:00 UTC)', zh: '8 x 5（UTC 02:00-04:00 与 05:00-11:00）' },
};

const ST = '17 x 7 (00:00-17:00 UTC)';
const TS = '8 x 5 (02:00-04:00 & 05:00-11:00 UTC)';

export const GROUPS: PlanGroup[] = [
  {
    g: { en: 'Users & storage', vi: 'Người dùng & lưu trữ', zh: '用户与存储' },
    d: { en: 'Flexible options for teams', vi: 'Linh hoạt theo quy mô đội ngũ', zh: '灵活适配团队规模' },
    rows: [
      r('Maximum number of users', 'Số người dùng tối đa', '最大用户数', '20', '500', '500', 'Unlimited'),
      r('Storage', 'Dung lượng lưu trữ', '存储空间', '100 GB', '5 TB (expandable)', '15 TB (expandable)', '15 TB + 30 GB per user (expandable)'),
      r('Maximum upload size per file', 'Dung lượng tối đa mỗi file tải lên', '单文件上传上限', '250 MB', '250 MB', '50 GB', '100 GB'),
    ],
  },
  {
    g: { en: 'Messenger', vi: 'Nhắn tin (Messenger)', zh: '消息 (Messenger)' },
    d: { en: 'Focused team communication', vi: 'Trao đổi công việc tập trung', zh: '专注的团队沟通' },
    rows: [
      r('Message translation', 'Dịch tin nhắn', '消息翻译', Y, Y, Y, Y),
      r('Chat history storage', 'Lưu lịch sử tin nhắn', '聊天记录保存', '18 months', 'Permanent', 'Permanent', 'Permanent'),
      r('Group chat size', 'Số thành viên mỗi nhóm chat', '群聊人数', '20', '500', '500', 'Supergroups with 5,000 or more'),
    ],
  },
  {
    g: { en: 'Calendar events and meetings', vi: 'Lịch & họp trực tuyến', zh: '日历与视频会议' },
    d: { en: 'Hold meetings anytime, anywhere', vi: 'Họp mọi lúc, mọi nơi', zh: '随时随地开会' },
    rows: [
      r('Calendar management', 'Quản lý lịch', '日历管理', Y, Y, Y, Y),
      r('Single meeting duration', 'Thời lượng mỗi cuộc họp', '单场会议时长', '24 hours', '24 hours', '24 hours', '24 hours'),
      r('Maximum number of participants', 'Số người tham gia tối đa', '最大参会人数', '1-on-1 only', '1-on-1 only', '500', '500'),
      r('Meeting recording', 'Ghi hình cuộc họp', '会议录制', Y, Y, Y, Y),
      r('HD video conferencing usage', 'Thời lượng họp video HD', '高清视频会议用量', N, N, '5 million minutes per year (expandable)', '10 million minutes/year + 2,000 minutes/year per user (expandable)'),
      r('Webinar', 'Webinar', '网络研讨会', N, N, '500', '500'),
      r('AI Meeting Notes', 'AI Meeting Notes (biên bản họp AI)', 'AI 会议纪要', N, N, 'Available as an add-on', 'Available as an add-on'),
      r('Real-time multilingual subtitles', 'Phụ đề đa ngôn ngữ theo thời gian thực', '实时多语言字幕', N, N, Y, Y),
      r('Meeting transcription (Lark Minutes)', 'Chuyển giọng nói thành văn bản (Lark Minutes)', '会议转写（妙记）', N, N, Y, Y),
      r('Breakout rooms', 'Phòng họp nhóm nhỏ (breakout room)', '分组讨论', N, N, Y, Y),
      r('In-meeting voting', 'Biểu quyết trong cuộc họp', '会中投票', N, N, Y, Y),
      r('Meeting lobby', 'Phòng chờ cuộc họp', '会议等候室', N, N, Y, Y),
      r('Meeting room reservation administrators', 'Quản trị viên đặt phòng họp', '会议室预定管理员', N, N, Y, Y),
      r('Language interpretation', 'Phiên dịch ngôn ngữ', '同声传译', N, N, N, Y),
    ],
  },
  {
    g: { en: 'Lark Docs', vi: 'Tài liệu (Lark Docs)', zh: '云文档 (Lark Docs)' },
    d: { en: 'Powerful productivity tools for teams', vi: 'Công cụ soạn thảo mạnh mẽ cho đội ngũ', zh: '强大的团队生产力工具' },
    rows: [
      r('Docs, Sheets, Slides, and more', 'Docs, Sheets, Slides và nhiều hơn', '文档、表格、幻灯片等', Y, Y, Y, Y),
      r('Advanced features: synced blocks, boards, and mind maps', 'Tính năng nâng cao: khối đồng bộ, bảng trắng, sơ đồ tư duy', '高级功能：同步块、画板、思维导图', Y, Y, Y, Y),
      r('Automatic document translation', 'Tự động dịch tài liệu', '文档自动翻译', Y, Y, Y, Y),
    ],
  },
  {
    g: { en: 'Base', vi: 'Base', zh: '多维表格 (Base)' },
    d: { en: 'Build business systems with no code', vi: 'Xây hệ thống quản lý không cần code', zh: '零代码搭建业务系统' },
    rows: [
      r('Multiple views', 'Nhiều dạng xem', '多种视图', Y, Y, Y, Y),
      r('Dashboards with various chart blocks', 'Dashboard với nhiều loại biểu đồ', '多种图表的仪表盘', Y, Y, Y, Y),
      r('AI Toolkits', 'Bộ công cụ AI', 'AI 工具包', 'Limited trial', 'Limited trial', 'Limited trial', 'Limited trial'),
      r('Automation runs', 'Lượt chạy tự động hóa', '自动化运行次数', '1,000 runs per month', '1,000 runs per month (expandable)', '50,000 runs per month (expandable)', '500,000 runs per month (expandable)'),
      r('Maximum rows per table', 'Số dòng tối đa mỗi bảng', '每表最大行数', '2,000', '2,000', '20,000', '50,000'),
      r('Workflow loop limit', 'Giới hạn vòng lặp workflow', '工作流循环上限', '5', '5', '1000', '1000'),
      r('Advanced permissions', 'Phân quyền nâng cao', '高级权限', N, N, Y, Y),
      r('Sync data between bases', 'Đồng bộ dữ liệu giữa các Base', 'Base 间数据同步', N, N, Y, Y),
      r('Work Mini Apps', 'Work Mini Apps', '工作台小程序', N, N, N, Y),
    ],
  },
  {
    g: { en: 'Knowledge Management', vi: 'Quản lý tri thức', zh: '知识管理' },
    d: { en: 'Make business knowledge accessible anywhere', vi: 'Tra cứu tri thức doanh nghiệp ở mọi nơi', zh: '随时随地获取企业知识' },
    rows: [
      r('Custom Lingo entries', 'Số mục Lingo (từ điển nội bộ)', '自定义企业词典条目', '50', '50', '50,000', '1,000,000'),
      r('Wiki spaces', 'Số không gian Wiki', '知识空间数量', '10', '10', 'Unlimited', 'Unlimited'),
    ],
  },
  {
    g: { en: 'Approval', vi: 'Phê duyệt (Approval)', zh: '审批 (Approval)' },
    d: { en: 'Streamline processes for faster, smarter decisions', vi: 'Tinh gọn quy trình, ra quyết định nhanh hơn', zh: '简化流程，更快更好地决策' },
    rows: [
      r('No-code approval process building', 'Tạo quy trình phê duyệt không cần code', '零代码搭建审批流程', Y, Y, Y, Y),
      r('Approval center and data dashboard', 'Trung tâm phê duyệt và dashboard dữ liệu', '审批中心与数据看板', Y, Y, Y, Y),
    ],
  },
  {
    g: { en: 'Mail', vi: 'Email', zh: '邮箱' },
    d: { en: 'Enterprise-grade email collaboration', vi: 'Email doanh nghiệp', zh: '企业级邮件协作' },
    rows: [
      r('Maximum number of public mailboxes', 'Số hộp thư chung tối đa', '公共邮箱数量上限', '20', '20 + Number of users', '30 + Number of users', '30 + Number of users'),
      r('Ad-free email experience', 'Email không quảng cáo', '无广告邮件体验', Y, Y, Y, Y),
      r('Mail flow rules', 'Quy tắc luồng thư', '邮件流规则', N, Y, Y, Y),
      r('Email quarantine area', 'Khu vực cách ly email', '邮件隔离区', N, Y, Y, Y),
      r('Email routing', 'Định tuyến email', '邮件路由', N, N, Y, Y),
    ],
  },
  {
    g: { en: 'People management', vi: 'Quản lý nhân sự', zh: '人员管理' },
    d: { en: 'Track attendance, set goals, and keep teams aligned', vi: 'Chấm công, đặt mục tiêu, giữ đội ngũ cùng hướng', zh: '考勤、目标与团队对齐' },
    rows: [
      r('OKR', 'OKR', 'OKR', Y, Y, Y, Y),
      r('Tasks', 'Công việc (Tasks)', '任务', Y, Y, Y, Y),
      r('Attendance', 'Chấm công', '考勤', Y, Y, Y, Y),
    ],
  },
  {
    g: { en: 'Company culture', vi: 'Văn hóa doanh nghiệp', zh: '企业文化' },
    d: { en: 'Tailored tools for shaping brand and culture', vi: 'Công cụ xây dựng thương hiệu và văn hóa', zh: '塑造品牌与文化的工具' },
    rows: [
      r('Moments', 'Moments (bảng tin nội bộ)', '公司圈', N, Y, Y, Y),
      r('Custom Workplace', 'Tùy chỉnh Workplace', '自定义工作台', N, N, Y, Y),
      r('Organization customization', 'Tùy chỉnh tổ chức', '组织个性化', N, N, N, Y),
    ],
  },
  {
    g: { en: 'Security & compliance', vi: 'Bảo mật & tuân thủ', zh: '安全与合规' },
    d: { en: 'Protect your business and sensitive data', vi: 'Bảo vệ doanh nghiệp và dữ liệu nhạy cảm', zh: '保护企业与敏感数据' },
    rows: [
      r('Admin log', 'Nhật ký quản trị', '管理日志', Y, Y, Y, Y),
      r('Communication & collaboration permissions', 'Phân quyền liên lạc và cộng tác', '沟通与协作权限', N, N, Y, Y),
      r('File operation permissions', 'Phân quyền thao tác file', '文件操作权限', N, N, Y, Y),
      r('Global watermark', 'Watermark toàn hệ thống', '全局水印', N, N, Y, Y),
      r('Premium watermarks', 'Watermark nâng cao', '高级水印', N, N, N, Y),
      r('Restricted mode in group chats', 'Chế độ hạn chế trong nhóm chat', '群聊保密模式', N, N, N, Y),
      r('SSO (Single Sign-On)', 'Đăng nhập một lần (SSO)', '单点登录 (SSO)', N, N, N, Y),
      r('Advanced login management', 'Quản lý đăng nhập nâng cao', '高级登录管理', N, N, N, Y),
      r('Mobile file encryption', 'Mã hóa file trên di động', '移动端文件加密', N, N, N, Y),
      r('Permission auditing', 'Kiểm tra phân quyền', '权限审计', N, N, N, Y),
      r('Activity auditing', 'Kiểm tra hoạt động', '行为审计', N, N, N, Y),
      r('Secure labels', 'Nhãn bảo mật', '密级标签', N, N, N, Y),
    ],
  },
  {
    g: { en: 'Organization management', vi: 'Quản trị tổ chức', zh: '组织管理' },
    d: { en: 'Advanced settings', vi: 'Thiết lập nâng cao', zh: '高级设置' },
    rows: [
      r('Custom admin roles', 'Vai trò quản trị tùy chỉnh', '自定义管理员角色', '1', '30', '30', '300'),
      r('Number of trusted parties', 'Số tổ chức liên kết tin cậy', '可信关联组织数', '0', '0', '10', '10'),
      r('Dynamic groups', 'Nhóm người dùng động', '动态用户组', N, N, N, Y),
      r('Organizational structure management', 'Quản lý cơ cấu tổ chức', '组织架构管理', N, N, N, Y),
    ],
  },
  {
    g: { en: 'OpenAPI & integrations', vi: 'OpenAPI & tích hợp', zh: 'OpenAPI 与集成' },
    d: { en: 'Connect systems and empower your team', vi: 'Kết nối các hệ thống của doanh nghiệp', zh: '连接系统，赋能团队' },
    rows: [
      r('OpenAPI basic call limit', 'Giới hạn gọi OpenAPI cơ bản', 'OpenAPI 基础调用上限', '10,000 calls per month', 'Unlimited', 'Unlimited', 'Unlimited'),
      r('AnyCross workflow runs', 'Lượt chạy workflow AnyCross', 'AnyCross 流程运行次数', '2,000 runs per month', '2,000 runs per month (expandable)', '20,000 runs per month (expandable)', '100,000 runs per month (expandable)'),
      r('SSO-enabled applications', 'Số ứng dụng dùng SSO', '支持 SSO 的应用数', '0', '10', '20', '500'),
      r('Local proxy service', 'Dịch vụ proxy nội bộ', '本地代理服务', N, N, Y, Y),
      r('Custom connectors', 'Connector tùy chỉnh', '自定义连接器', N, N, Y, Y),
      r('Custom identity provider', 'Nhà cung cấp định danh tùy chỉnh', '自定义身份提供商', N, N, N, Y),
    ],
  },
  {
    g: { en: 'Services & Support', vi: 'Dịch vụ & hỗ trợ', zh: '服务与支持' },
    d: { en: 'Comprehensive assistance', vi: 'Hỗ trợ toàn diện', zh: '全面的支持' },
    rows: [
      r('Customer support specialist', 'Chuyên viên chăm sóc khách hàng', '客服专员', ST, ST, ST, ST),
      r('AI support assistant', 'Trợ lý hỗ trợ AI', 'AI 支持助手', '24 x 7', '24 x 7', '24 x 7', '24 x 7'),
      r('Technical support', 'Hỗ trợ kỹ thuật', '技术支持', TS, TS, TS, TS),
      r('Help Center', 'Trung tâm trợ giúp', '帮助中心', Y, Y, Y, Y),
      r('Professional services & consulting', 'Dịch vụ chuyên nghiệp & tư vấn', '专业服务与咨询', N, N, 'Available as an add-on', 'Available as an add-on'),
    ],
  },
];

/** Groups shown before "Show all features", as on Lark's page. */
export const OPEN_GROUPS = 3;
