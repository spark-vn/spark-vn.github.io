// English and Chinese text for the Lark customer stories in lark-cases.ts, from the official pages on larksuite.com/customers.
// Figures are only those stated on the source pages.
import type { LarkCase } from './lark-cases';

export type CaseText = Pick<LarkCase, 'meta' | 'size' | 'stat' | 'text' | 'pains' | 'uses' | 'results' | 'quote'>;

export const casesEn: Record<string, CaseText> = {
  '7eleven': {
    meta: 'Philippines · Convenience store chain', size: '5,000-9,999 employees', stat: '4,000+ stores',
    text: 'The exclusive 7-Eleven franchisee in the Philippines runs more than 4,000 stores, company-owned and franchised, with over 5,000 employees. The challenge: keep one operating standard when head office does not run every store directly.',
    pains: [
      'Store visit reports from operations consultants lived in spreadsheets, making follow-up after each inspection hard.',
      'New store and store staffing change requests went through email; the staff list was an offline file updated once a month.',
      'Registration, attendance and feedback for internal product briefings were handled by hand across several tools.',
    ],
    uses: [
      ['Lark Base', 'Consultants score stores on their phones; scores roll up into reports and real-time dashboards for leaders.'],
      ['Forms + Approval', 'Scanning a QR code submits a staffing change request and starts the approval flow; once approved, the store staff list updates itself.'],
      ['Custom Workplace', 'Each role gets its own workspace: head office sees sales dashboards, stores see only the tasks and tools they need.'],
      ['Lark Wiki', 'Stores procedures and training material for new staff.'],
    ],
    results: [
      ['30 days → 1 day', 'Time to process a store staffing change request.'],
      ['Real time', 'Each store\'s quality inspection score shows up on the dashboard immediately.'],
      ['No code', 'Complex automated flows built without writing a line of code.'],
    ],
    quote: ['With Lark, we automate complex processes without writing a single line of code. Lark is secure, works well on mobile and fits the way we work today.', 'Arvin Reyes, Head of IT, 7-Eleven Philippines'],
  },
  aeon: {
    meta: 'Vietnam · Shopping mall', size: '1,000-4,999 employees', stat: 'Lark customer in Vietnam',
    text: 'AEON MALL Binh Duong works every day with many tenants and partners. Lark was introduced by the AEONMALL representative office in Ho Chi Minh City and approved by the New Business Strategy division of AEONMALL Vietnam.',
    pains: [
      'Work with tenants and partners relied mostly on paper forms and manual procedures.',
      'During social distancing, face-to-face procedures could no longer run as before.',
    ],
    uses: [
      ['Approval', 'Every tenant request goes through one central approval system, usable on any device.'],
      ['Surveys', 'Tenant feedback collected online instead of on paper.'],
      ['Announcements', 'Quick notices to tenants on their phones, with replies gathered in one channel.'],
    ],
    results: [
      ['Paperless', 'Paper procedures replaced with digital ones.'],
      ['One channel', 'Tenant feedback in one place, handled faster.'],
      ['Central data', 'Management follows and analyses long-term data to make decisions.'],
    ],
    quote: ['Lark has become AEON MALL Binh Duong\'s tool, helping us fulfil our role during social distancing. We look forward to growing with this platform.', 'Nguyen Thi Huyen, New Business Strategy Manager'],
  },
  popmart: {
    meta: 'Global · Toy retail', size: '1,000-4,999 employees', stat: '300 stores inspected daily',
    text: 'An art toy brand with a large store network and online channels. POP MART needed daily store inspections, a way to bring the blind box experience online, and a schedule for livestream selling.',
    pains: [
      'Daily inspections of 300 stores against more than 20 criteria: hygiene, service, merchandise and display.',
      'The R&D team had to move fast to bring the in-store buying experience online.',
      'A network of livestream content creators needed scheduling and information management.',
    ],
    uses: [
      ['Lark Base', 'A self-built store inspection app with no extra development effort: staff score on their phones like filling a survey and create corrective tasks on the spot.'],
      ['Dashboard + Chat', 'Inspection results recorded in real time; related departments follow up and act.'],
      ['Lark Project', 'A standard R&D process: clear progress and owner for every request, synced to chat groups.'],
    ],
    results: [
      ['70% earlier', 'The R&D team finished an update round of hundreds of features ahead of plan.'],
      ['8 days', 'To build the e-commerce system for the livestream room.'],
      ['300 stores', 'Inspected every day on the same system.'],
    ],
    quote: ['The most valuable part of Lark Project is clearly defining and recording tasks and goals at every project milestone. The team needs less back-and-forth and works in parallel without mistakes.', 'Hugo, Product Director, POP MART Technology R&D Center'],
  },
  haidilao: {
    meta: 'Global · Hotpot chain', size: '10,000+ employees', stat: 'Operating efficiency +25%',
    text: 'A hotpot chain founded in 1994 with more than 1,000 restaurants worldwide. Haidilao uses Lark to unify food and service standards, apply them evenly across stores and read business data easily.',
    pains: [
      'Ingredient problems found in stores took days to reach the supplier and get resolved.',
      'Recipes and preparation standards lived in Excel and Word files printed for training, and each store updated them differently.',
      'Many separate systems meant revenue data had to be cleaned and combined by hand.',
      'Store staff far from head office had few channels to give feedback.',
    ],
    uses: [
      ['Workplace + Announcements', 'Everyone sees the same latest standards; important updates go to the right people with read confirmation.'],
      ['Help Desk', 'Answers common staff questions automatically.'],
      ['Lark Base', 'Stores report food issues in a mobile form routed to the right team; revenue reports have deadline reminders and self-updating dashboards.'],
      ['Moments', 'A topic board where staff from every store share ideas and feedback, followed up by an operations team.'],
    ],
    results: [
      ['2-3 days → 2 hours', 'Time to resolve food issues.'],
      ['70%+', 'Internal questions answered automatically through Help Desk.'],
      ['60,000+ hours/year', 'Saved by the administrative teams.'],
    ],
    quote: ['Lark clearly raised our efficiency without juggling paperwork and many tools. It helps us keep the service quality we are proud of and opens the way for restaurant managers to solve growth through digitalisation.', 'Yang Xibei, Brand and Marketing Director, Super Hi International'],
  },
  zus: {
    meta: 'Malaysia, Philippines · Coffee chain', size: '1,000-4,999 employees', stat: '400+ stores in 3 years',
    text: 'A coffee chain founded in 2019 that aims to open at least 30 stores a month. Lark coordinates store openings, internal communication and company culture during fast growth.',
    pains: [
      'Opening 30+ stores a month needs tight tracking and coordination.',
      'Email, WhatsApp and Telegram worked with one or two stores, but with more than 300 stores information and the right people were hard to find.',
      'Culture had to stay strong while the team grew quickly.',
    ],
    uses: [
      ['Lark Base', 'One shared source of data for store opening projects, with strict permissions, automatic alerts (such as payment status) and real-time dashboards.'],
      ['Messenger + Announcements', 'Organised channels replace scattered chat groups; new staff join the right groups and important notices reach everyone.'],
      ['Approval', 'Store fit-out drawings approved without long email chains.'],
      ['Moments', 'Staff achievements and customer compliments recognised on the internal network.'],
    ],
    results: [
      ['3 hours → 15 minutes', 'Time to prepare the weekly report, more than 90% less.'],
      ['Days → hours', 'Time to approve fit-out drawings.'],
      ['400+ stores', 'Opened in 3 years.'],
    ],
    quote: ['The end-to-end process is very long and information must never break along the way. Lark\'s strength is connecting every step of that process seamlessly.', 'Eddie Goh, CEO, ZUS Coffee'],
  },
  marrybrown: {
    meta: 'Malaysia · Fast-food franchise', size: '10,000+ employees', stat: '500+ stores, 16 countries',
    text: 'A Halal fast-food brand founded in 1981 in Johor Bahru, with more than 500 stores in 16 countries. Head office has to coordinate a franchise network across many regions.',
    pains: [
      'Store data was scattered across many spreadsheets and people.',
      'Approvals between head office and stores went through chat and email.',
      'SOPs and training material depended on a few long-serving staff.',
    ],
    uses: [
      ['Lark Base', 'A living database of every franchise store; IT asset and equipment loans managed with automatic return reminders.'],
      ['Approval', 'Voucher issuing, franchisee requests and purchase orders follow a standard flow.'],
      ['Lark Wiki', 'One source of SOPs and policies, so new franchisees can learn and start on their own.'],
      ['Dashboard + Calendar', 'Daily quality checklists turn into live dashboards; a shared calendar for monthly store visits.'],
    ],
    results: [
      ['Months → hours', 'Time to approve requests between head office and stores.'],
      ['One source of data', 'Head office looks up any store\'s information instantly.'],
      ['No exports', 'Managers see quality and service on filtered dashboards.'],
    ],
    quote: ['Lark has changed the way we operate, bringing clarity, speed and alignment across the organisation.', 'Dr. Liana, IT Manager, Marrybrown'],
  },
  coconut: {
    meta: 'Singapore · Manufacturing and distribution', size: '21-50 employees', stat: 'Production requests: 30 minutes to 5',
    text: 'Founded in 2000, the company grew from a supplier into an importer, manufacturer and distributor of coconut products. As a small business, Coconut&Co built its processes on Lark without coding or hiring an IT vendor.',
    pains: [
      'Production, stock and delivery were disconnected; orders were tracked in WhatsApp groups and manual entry caused errors.',
      'There was no data to analyse supplier quotes.',
      'Finance reconciled, processed expenses and approved on paper.',
    ],
    uses: [
      ['Lark Base forms', 'Sales submit production requests (date, item, quantity); before production the system reminds workers to enter expiry dates with photos.'],
      ['Stock alerts', 'Instant notices when goods move in or out, to coordinate with drivers.'],
      ['Gallery view', 'Stock checks on the phone with photos instead of writing by hand and typing into Excel.'],
      ['Quote form', 'Suppliers send quotes directly, with history kept to analyse price trends.'],
    ],
    results: [
      ['30 → 5 minutes', 'Time to create a production request, 83% less.'],
      ['1 hour → 30 minutes', 'Time for a stock check.'],
      ['1 day → 10 minutes', 'Time to update supplier prices.'],
    ],
    quote: ['Lark lets a small business like ours roll out processes ourselves, without knowing how to code or relying on an IT vendor.', 'Kelvin Ngian, Managing Director, Coconut&Co'],
  },
  pjparawood: {
    meta: 'Thailand · Home goods manufacturing and export', size: '1,000-4,999 employees', stat: '2,500+ documents, 1,000+ SKUs',
    text: 'A leading Thai manufacturer and exporter of home goods, supplying major retailers worldwide. The company manufactures, sells B2B and online, and works in several languages.',
    pains: [
      'Leaders needed productivity and waste reports twice a day but had to log in to the ERP by hand.',
      'More than 2,500 documents for over 1,000 SKUs, approved by email.',
      'Sales were spread across many channels and hard to combine.',
      'QC checks and incident reports were on paper, and staff had few channels for feedback.',
    ],
    uses: [
      ['Bot + API', 'A Lark bot connected to machines on the line sends reports and incident alerts instantly.'],
      ['Approval + Wiki', 'Each department has its own document approval flow; product information and SOPs gathered in Wiki.'],
      ['Lark Base', 'Sales from every channel flow in through API; QC, incidents and corrective action requests (CAR) managed on desktop and mobile.'],
      ['Moments + Workplace', 'A two-way channel for leaders and staff to share and respond.'],
    ],
    results: [
      ['Real time', 'Machine output tracked and incidents caught faster.'],
      ['One source', 'Sales from every channel in one table.'],
      ['Lower costs', 'An integrated suite instead of many separate tools.'],
    ],
    quote: ['As a company that manufactures, sells B2B and online, and needs several languages, Lark plays an important role in our growth and saves us a lot on software.', 'Andrew De Jesus, CEO, PJ Parawood'],
  },
  sobanhang: {
    meta: 'Vietnam · Online selling platform', stat: '45 staff moved to Lark in 3 days',
    text: 'A Vietnamese startup that helps small businesses open an online store, reach more customers and manage cash flow on their phones.',
    pains: [
      'They tried DingTalk, Skype and Telegram, but none was a real all-in-one tool.',
      'Tools were hard to learn and to onboard new staff, lacked open integration and had no Vietnamese support.',
    ],
    uses: [
      ['Messenger + Docs', 'The whole company works on one platform instead of scattered apps.'],
      ['Attendance + Approval', 'HR and admin work automated inside Lark.'],
      ['External groups and documents', 'Safe collaboration with partners without leaving Lark.'],
    ],
    results: [
      ['3 days', 'For all 45 staff to move to Lark.'],
      ['One tool', 'No more maintaining many apps and accounts.'],
      ['Auto translation', 'Helps remote teams connect better.'],
    ],
    quote: ['Lark is exactly the all-in-one solution we were looking for. Onboarding the team was easy, and everything works together on one platform.', 'Bui Hai Nam, CEO and co-founder, SoBanHang'],
  },
  desty: {
    meta: 'Indonesia · Tools for online sellers', size: '101-250 employees', stat: 'Chinese and Indonesian teams on one platform',
    text: 'A startup giving online sellers, KOLs and content creators tools to build their online presence. The team works between Indonesia and China.',
    pains: [
      'WhatsApp, DingTalk and Slack were used separately, with no integration, so basic work needed many apps.',
      'Cross-border collaboration between the two offices was difficult.',
    ],
    uses: [
      ['Messenger + Video meetings', 'Chat and meetings on one platform, without a VPN or separate translation tool.'],
      ['Open platform', 'Google Drive, Trello and Google Analytics connected to Lark.'],
      ['Approval', 'HR tasks automated.'],
    ],
    results: [
      ['One tool', 'Lower cost of maintaining software.'],
      ['Cross-region', 'Better collaboration between regional teams.'],
      ['Less waste', 'Happier staff who lose less time.'],
    ],
    quote: ['Moving from Slack and DingTalk to Lark, we were surprised that everything we needed was in one simple app. Lark helps our regional teams work better, saving time and money and making work more fun.', 'Mulyono Xu, co-founder and CEO, Desty'],
  },
  whitecoat: {
    meta: 'Singapore · Telehealth', size: '51-100 employees', stat: 'Singapore head office, team in Vietnam',
    text: 'A telehealth platform offering consultations and treatment through a mobile app, from diagnosis and treatment to medicine delivery. WhiteCoat is based in Singapore with a large team in Vietnam.',
    pains: [
      'Regional teams used different apps, causing confusion and inefficiency.',
      'A language barrier between the Singapore office and the Vietnam team, which relied on outside translation tools.',
      'Cloud documents were needed so several offices could write together in several languages.',
    ],
    uses: [
      ['Lark Drive + Docs', 'A shared place for regional teams to share and co-edit documents on desktop and mobile.'],
      ['AI translation', 'The Singapore and Vietnam teams message and talk more easily.'],
      ['All in one', 'Calendar, storage and video meetings in one app.'],
    ],
    results: [
      ['Lower costs', 'Separate paid calendar, storage and video tools dropped.'],
      ['Better collaboration', 'Teams communicate better and feel closer.'],
      ['Higher productivity', 'Staff handle work from anywhere with the mobile app.'],
    ],
    quote: ['WhiteCoat loves being able to collaborate right while viewing a document or spreadsheet. Lark offers far more than the basic editing tools we used before.', 'Mario Nicolas, Product Director, WhiteCoat'],
  },
  digiplus: {
    meta: 'Philippines · Digital entertainment', size: '1,000-4,999 employees', stat: 'Approvals: 8 days to 1',
    text: 'A digital entertainment company in the Philippines with about 2,000 people from many countries. DigiPlus uses Lark and Meegle for communication, project management and internal requests.',
    pains: [
      'Staff from many countries want to talk in their own language; many chat apps created security risks.',
      'A dedicated tool for projects and work requests was needed.',
      'Approvals and incident handling were manual and requests got missed.',
    ],
    uses: [
      ['Messenger + Announcements', 'Chat, email and meetings on one platform with translation; official notices reach the whole company.'],
      ['Lark Wiki', 'Policies and SOPs gathered into one trusted source.'],
      ['Meegle', 'Projects and work requests managed across teams.'],
      ['Approval', 'Internal requests digitised and IT incidents tracked.'],
    ],
    results: [
      ['8 days → 1 day', 'IT approval process.'],
      ['1 day → 3 hours', 'Time to resolve IT incidents.'],
      ['99.9%', 'Satisfaction with IT support.'],
    ],
    quote: ['Lark\'s unified communication platform connects our diverse, global team seamlessly, breaking language barriers and streamlining processes. A central information system has been key to improving internal operations.', 'Rick Li, Chief Digital Officer, DigiPlus'],
  },
};

export const casesZh: Record<string, CaseText> = {
  '7eleven': {
    meta: '菲律宾 · 便利店连锁', size: '5,000-9,999 人', stat: '4,000+ 家门店',
    text: '7-Eleven 在菲律宾的独家特许经营商，运营 4,000 多家直营和加盟门店，员工超过 5,000 人。难题在于：总部无法直接管理每家门店，却要保持统一的运营标准。',
    pains: [
      '运营顾问的巡店报告存在电子表格中，每次检查后的整改难以跟进。',
      '新店申请和门店人员变动走邮件；人员名单是离线文件，每月才更新一次。',
      '内部新品介绍会的报名、签到和反馈在多个工具中手工处理。',
    ],
    uses: [
      ['Lark 多维表格', '顾问在手机上为门店打分，分数自动汇总成报告和实时仪表盘供管理层查看。'],
      ['表单 + 审批', '扫码提交人员变动申请并自动触发审批；审批通过后门店人员名单自动更新。'],
      ['自定义工作台', '每个角色有专属工作台：总部看销售仪表盘，门店只看到需要的任务和工具。'],
      ['Lark 知识库', '存放新员工的流程和培训资料。'],
    ],
    results: [
      ['30 天 → 1 天', '门店人员变动申请的处理时间。'],
      ['实时', '每家门店的质检得分立即显示在仪表盘上。'],
      ['无需代码', '复杂的自动化流程无需编写任何代码即可搭建。'],
    ],
    quote: ['有了 Lark，我们无需写一行代码就能自动化复杂流程。Lark 安全、移动端好用，也契合我们今天的工作方式。', 'Arvin Reyes，7-Eleven 菲律宾 IT 负责人'],
  },
  aeon: {
    meta: '越南 · 购物中心', size: '1,000-4,999 人', stat: '越南客户',
    text: 'AEON MALL 平阳购物中心每天与众多租户和合作伙伴打交道。Lark 由 AEONMALL 胡志明市代表处引荐，并获得 AEONMALL 越南新业务战略部门批准。',
    pains: [
      '与租户和合作伙伴的工作主要依赖纸质表单和手工流程。',
      '社交隔离期间，面对面的手续无法照常进行。',
    ],
    uses: [
      ['审批', '所有租户申请通过统一的审批系统处理，任何设备都能使用。'],
      ['问卷', '在线收集租户意见，取代纸质问卷。'],
      ['公告', '通过手机向租户快速发送通知，并在一个渠道集中收集回复。'],
    ],
    results: [
      ['告别纸质', '用数字流程取代纸质流程。'],
      ['一个渠道', '租户反馈集中一处，处理更快。'],
      ['数据集中', '管理层跟踪和分析长期数据以做决策。'],
    ],
    quote: ['Lark 已成为 AEON MALL 平阳的工具，帮助我们在社交隔离期间履行职责。我们期待与这个平台共同成长。', 'Nguyen Thi Huyen，新业务战略经理'],
  },
  popmart: {
    meta: '全球 · 潮玩零售', size: '1,000-4,999 人', stat: '每天巡检 300 家门店',
    text: '拥有庞大门店网络和线上渠道的潮玩品牌。POP MART 需要每天巡检门店、把盲盒体验搬到线上，并管理直播带货排期。',
    pains: [
      '每天按卫生、服务、商品管理、陈列等 20 多项标准巡检 300 家门店。',
      '研发团队需要快速协作，把门店购物体验搬到线上。',
      '需要为直播内容创作者网络排期并管理信息。',
    ],
    uses: [
      ['Lark 多维表格', '自建巡店应用，无需额外开发资源：员工像填问卷一样在手机上打分，并当场创建整改任务。'],
      ['仪表盘 + 群聊', '巡检结果实时记录，相关部门跟进处理。'],
      ['飞书项目', '规范研发流程：每个需求的进度和负责人清晰可见，并同步到群聊。'],
    ],
    results: [
      ['提前 70%', '研发团队完成数百项功能的更新迭代，早于计划。'],
      ['8 天', '搭建完成直播间电商系统。'],
      ['300 家门店', '每天在同一系统上完成巡检。'],
    ],
    quote: ['飞书项目最有价值的地方，是在每个项目节点清楚地定义并记录任务和目标。团队减少了来回沟通，可以并行工作而不出错。', 'Hugo，POP MART 科技研发中心产品总监'],
  },
  haidilao: {
    meta: '全球 · 火锅连锁', size: '10,000+ 人', stat: '运营效率 +25%',
    text: '创立于 1994 年的火锅连锁品牌，在全球经营 1,000 多家餐厅。海底捞用 Lark 统一菜品和服务标准，在各门店一致执行，并轻松读懂经营数据。',
    pains: [
      '门店发现原料问题后，要好几天才能联系供应商并处理完毕。',
      '配方和制作标准存放在 Excel、Word 中，打印出来做培训，各门店更新方式不一。',
      '系统众多且分散，要看营收全貌需手工清洗和合并数据。',
      '门店员工远离总部，反馈渠道少。',
    ],
    uses: [
      ['工作台 + 公告', '全员查看同一套最新标准；重要更新推送给对应人员并确认已读。'],
      ['服务台', '自动回答员工常见问题。'],
      ['Lark 多维表格', '门店用手机表单上报菜品问题，自动转给处理团队；营收报告有截止提醒，仪表盘自动更新。'],
      ['飞书圈子', '主题版块让各门店员工提交想法和建议，由运营团队跟进落实。'],
    ],
    results: [
      ['2-3 天 → 2 小时', '菜品问题的处理时间。'],
      ['70%+', '内部问题通过服务台自动解答。'],
      ['每年 60,000+ 小时', '行政部门节省的时间。'],
    ],
    quote: ['Lark 让我们的效率明显提升，不必再在纸质文件和多个工具之间周旋。它帮助我们保持引以为傲的服务品质，也为餐厅管理者用数字化解决增长难题铺平了道路。', 'Yang Xibei，Super Hi International 品牌与市场总监'],
  },
  zus: {
    meta: '马来西亚、菲律宾 · 咖啡连锁', size: '1,000-4,999 人', stat: '3 年开出 400+ 家门店',
    text: '创立于 2019 年的咖啡连锁品牌，目标是每月至少开 30 家店。在快速扩张期，Lark 是协调开店、内部沟通和企业文化的平台。',
    pains: [
      '每月开 30 多家店，需要严密跟踪和协调进度。',
      '邮件、WhatsApp、Telegram 在只有一两家店时还行，超过 300 家店后很难找到信息和对的人。',
      '团队快速扩大时需要保持凝聚力。',
    ],
    uses: [
      ['Lark 多维表格', '开店项目的统一数据源，权限严格，自动预警（如付款状态）并提供实时仪表盘。'],
      ['消息 + 公告', '用有组织的频道取代零散群聊；新员工自动进入对应群，重要通知覆盖全员。'],
      ['审批', '审批门店施工图，取代来回往复的邮件。'],
      ['飞书圈子', '在内部社区表彰员工成绩和顾客好评。'],
    ],
    results: [
      ['3 小时 → 15 分钟', '制作周报的时间，减少 90% 以上。'],
      ['几天 → 几小时', '施工图审批时间。'],
      ['400+ 家门店', '3 年内开出。'],
    ],
    quote: ['从头到尾的流程非常长，信息不能出现断层。Lark 的优势是把流程的每个环节无缝连接起来。', 'Eddie Goh，ZUS Coffee 首席执行官'],
  },
  marrybrown: {
    meta: '马来西亚 · 快餐加盟连锁', size: '10,000+ 人', stat: '500+ 家门店，16 个国家',
    text: '1981 年创立于新山的清真快餐品牌，在 16 个国家拥有 500 多家门店。总部需要协调跨区域的加盟网络。',
    pains: [
      '门店数据分散在多个表格和多个人手中。',
      '总部与门店之间的审批靠聊天和邮件。',
      'SOP 和培训资料依赖少数资深员工。',
    ],
    uses: [
      ['Lark 多维表格', '所有加盟门店的动态数据库；管理 IT 资产和设备借用，并自动提醒归还。'],
      ['审批', '优惠券发放、加盟商申请、采购订单按标准流程处理。'],
      ['Lark 知识库', '统一的 SOP 和政策来源，新加盟商可自学上手。'],
      ['仪表盘 + 日历', '每日质量检查清单变为实时仪表盘；共享每月巡店日历。'],
    ],
    results: [
      ['几个月 → 几小时', '总部与门店之间申请的审批时间。'],
      ['统一数据源', '总部可即时查询每家门店的信息。'],
      ['无需导出', '管理者在筛选好的仪表盘上查看质量和服务。'],
    ],
    quote: ['Lark 改变了我们的运营方式，为整个组织带来清晰、速度和协同。', 'Dr. Liana，Marrybrown IT 经理'],
  },
  coconut: {
    meta: '新加坡 · 生产与分销', size: '21-50 人', stat: '生产申请：30 分钟缩短到 5 分钟',
    text: '创立于 2000 年，从供应商发展为椰子产品的进口商、生产商和分销商。作为小企业，Coconut&Co 无需编程或外包 IT，就在 Lark 上自建流程。',
    pains: [
      '生产、库存、配送环节割裂；订单靠 WhatsApp 群跟踪，手工录入容易出错。',
      '没有数据来分析供应商报价。',
      '财务部门的对账、费用处理和审批都靠纸质。',
    ],
    uses: [
      ['多维表格表单', '销售提交生产申请（日期、品项、数量）；生产前系统提醒工人拍照录入保质期。'],
      ['库存预警', '货物出入库时立即通知，方便与司机协调取货。'],
      ['画册视图', '在手机上用图片盘点库存，取代手抄再录入 Excel。'],
      ['报价表单', '供应商直接提交报价，保留历史记录以分析价格趋势。'],
    ],
    results: [
      ['30 → 5 分钟', '创建生产申请的时间，减少 83%。'],
      ['1 小时 → 30 分钟', '盘点时间。'],
      ['1 天 → 10 分钟', '更新供应商价格的时间。'],
    ],
    quote: ['Lark 让我们这样的小企业无需懂编程、也不依赖 IT 服务商，就能自己落地流程。', 'Kelvin Ngian，Coconut&Co 总经理'],
  },
  pjparawood: {
    meta: '泰国 · 家居用品生产与出口', size: '1,000-4,999 人', stat: '2,500+ 份文档，1,000+ 个 SKU',
    text: '泰国领先的家居用品制造和出口商，为全球大型零售商供货。公司同时做生产、B2B 销售和线上销售，并在多语言环境中工作。',
    pains: [
      '管理层每天需要看两次产能和损耗报告，却要手工登录 ERP。',
      '1,000 多个 SKU 的 2,500 多份文档通过邮件审批。',
      '销售分散在多个渠道，难以汇总。',
      '质检和事故报告靠纸质，员工反馈渠道少。',
    ],
    uses: [
      ['机器人 + API', 'Lark 机器人连接产线设备，即时发送报告和故障预警。'],
      ['审批 + 知识库', '各部门有独立的文档审批流；产品信息和 SOP 汇集到知识库。'],
      ['Lark 多维表格', '各渠道销售通过 API 自动汇入；在电脑和手机上管理质检、事故和纠正措施请求（CAR）。'],
      ['飞书圈子 + 工作台', '管理层与员工双向分享和反馈的渠道。'],
    ],
    results: [
      ['实时', '跟踪设备产量，更快发现故障。'],
      ['统一来源', '所有渠道的销售在同一张表上。'],
      ['节省成本', '一套集成应用取代多个独立软件。'],
    ],
    quote: ['作为一家同时做生产、B2B、电商并需要多语言的公司，Lark 在我们的增长中发挥了重要作用，并帮我们大幅节省了软件成本。', 'Andrew De Jesus，PJ Parawood 首席执行官'],
  },
  sobanhang: {
    meta: '越南 · 在线销售平台', stat: '3 天内 45 名员工全部切换到 Lark',
    text: '越南初创企业，帮助小商户开设线上店铺、触达更多顾客，并在手机上管理现金流。',
    pains: [
      '试过 DingTalk、Skype、Telegram，但没有一个真正做到一体化。',
      '上手难、新员工导入难，缺少开放集成，也缺少越南语支持。',
    ],
    uses: [
      ['消息 + 云文档', '全公司在一个平台上工作，告别零散应用。'],
      ['考勤 + 审批', '在 Lark 内自动化人事、行政工作。'],
      ['外部群与文档', '无需离开 Lark 即可与合作伙伴安全协作。'],
    ],
    results: [
      ['3 天', '45 名员工全部切换到 Lark。'],
      ['一个工具', '无需维护多个软件和账号。'],
      ['自动翻译', '帮助远程团队更好地连接。'],
    ],
    quote: ['Lark 正是我们寻找的一体化解决方案。团队上手非常容易，各个模块在同一平台上协同工作。', 'Bui Hai Nam，SoBanHang 首席执行官兼联合创始人'],
  },
  desty: {
    meta: '印度尼西亚 · 在线卖家工具', size: '101-250 人', stat: '中国和印尼团队在同一平台',
    text: '为在线卖家、KOL 和内容创作者提供工具、帮助其打造线上形象的初创企业。团队在印度尼西亚和中国之间协作。',
    pains: [
      '分别使用 WhatsApp、DingTalk、Slack，缺少集成，基础工作也要维护多个应用。',
      '两地办公室跨境协作困难重重。',
    ],
    uses: [
      ['消息 + 视频会议', '在同一平台上沟通和开会，无需 VPN 或单独的翻译软件。'],
      ['开放平台', '把 Google Drive、Trello、Google Analytics 接入 Lark。'],
      ['审批', '自动化人事工作。'],
    ],
    results: [
      ['一个软件', '降低工具维护成本。'],
      ['跨区域', '区域团队之间协作更顺畅。'],
      ['更少浪费', '员工少花冤枉时间，满意度更高。'],
    ],
    quote: ['从 Slack 和 DingTalk 切换到 Lark，我们惊喜地发现需要的一切都在一个简单的应用里。Lark 帮助区域团队更好地协作，节省时间和成本，工作也更愉快。', 'Mulyono Xu，Desty 联合创始人兼首席执行官'],
  },
  whitecoat: {
    meta: '新加坡 · 远程医疗', size: '51-100 人', stat: '新加坡总部与越南团队',
    text: '通过手机应用提供远程问诊和治疗的平台，从诊断、治疗到送药一站完成。WhiteCoat 总部在新加坡，并在越南设有大型团队。',
    pains: [
      '各区域团队使用不同应用，造成混乱和低效。',
      '新加坡总部与越南团队之间存在语言障碍，需要借助外部翻译工具。',
      '需要云端文档，让多个办公室用多种语言共同编写。',
    ],
    uses: [
      ['Lark 云空间 + 云文档', '区域团队在电脑和手机上共享、共同编辑文档的统一空间。'],
      ['AI 翻译', '新加坡和越南团队沟通更轻松。'],
      ['一体化', '日历、存储和视频会议集成在一个应用中。'],
    ],
    results: [
      ['节省成本', '停用此前单独付费的日历、存储和视频会议工具。'],
      ['协作更好', '团队沟通更顺畅、更有凝聚力。'],
      ['效率更高', '员工用手机应用随时随地处理工作。'],
    ],
    quote: ['WhiteCoat 很喜欢在查看文档或表格时就能直接协作。Lark 带来的远不止我们以前用的基础编辑工具。', 'Mario Nicolas，WhiteCoat 产品总监'],
  },
  digiplus: {
    meta: '菲律宾 · 数字娱乐', size: '1,000-4,999 人', stat: '审批：8 天缩短到 1 天',
    text: '菲律宾的数字娱乐企业，约 2,000 名员工来自多个国家。DigiPlus 用 Lark 和 Meegle 进行沟通、项目管理和内部请求处理。',
    pains: [
      '员工来自多个国家，希望用母语交流；多个聊天应用带来安全风险。',
      '需要专门的项目和工作请求管理工具。',
      '审批和故障处理靠手工，请求容易遗漏。',
    ],
    uses: [
      ['消息 + 公告', '聊天、邮件、会议在一个带翻译的平台上；正式公告覆盖全公司。'],
      ['Lark 知识库', '规章制度和 SOP 汇集成一个可信的信息源。'],
      ['Meegle', '管理跨团队的项目和工作请求。'],
      ['审批', '数字化内部申请并跟踪 IT 故障。'],
    ],
    results: [
      ['8 天 → 1 天', 'IT 部门的审批流程。'],
      ['1 天 → 3 小时', 'IT 故障处理时间。'],
      ['99.9%', 'IT 支持满意度。'],
    ],
    quote: ['Lark 的统一沟通平台无缝连接了我们多元化的全球团队，打破语言障碍并精简流程。集中的信息系统对改善内部运营起到了关键作用。', 'Rick Li，DigiPlus 首席数字官'],
  },
};
