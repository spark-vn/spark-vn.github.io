// English and Chinese text for the process diagrams in industry-flows.ts. Same order: steps are [title, who, tool, text],
// autos follow the order of the Vietnamese list, apps and images come from the Vietnamese entry.
export type FlowText = { steps: [string, string, string, string][]; autos: string[]; out: [string, string]; note?: string };

export const flowsEn: Record<string, FlowText> = {
  'san-xuat': {
    steps: [
      ['Plan production orders', 'Planning team', 'Base: table + Gantt', 'Create orders, assign lines, standards and deadlines; follow progress in Gantt view.'],
      ['Shift report', 'Line leader', 'Base form', 'Enter output, defects and downtime on the phone.'],
      ['Quality check', 'QC', 'Base checklist', 'Inspect by checklist with photos; failed items become corrective tasks.'],
      ['Fix and approve', 'Workshop manager', 'Approval', 'Material and equipment repair requests go through multi-level approval.'],
    ],
    autos: [
      'A new order notifies the line leader with the standard and deadline.',
      'Alert the workshop group when the defect rate in a shift report passes the threshold.',
      'Assign the corrective task to the right team and remind them when it is overdue.',
      'Once approved, the requester and the warehouse are notified right away.',
    ],
    out: ['Board of directors', 'Plant dashboard: output, defect rate, downtime and order progress by day.'],
    note: 'Plants with an ERP keep it for accounting and warehouse; Lark covers shop-floor reports, quality, approvals and coordination, and can connect to the ERP through API.',
  },
  'khach-san': {
    steps: [
      ['Check-in and check-out', 'Front desk', 'Base: room board', 'Update room status as guests arrive and leave; the whole team sees one board (grid or Kanban).'],
      ['Room cleaning', 'Housekeeping', 'Base + Messenger', 'Receive rooms to clean on the phone; marking one done updates the room status.'],
      ['Report a fault', 'Any department', 'Base form', 'Send the issue with a photo and priority; maintenance takes it and updates when done.'],
      ['Close the day', 'Night front desk', 'Base + Dashboard', 'Close the day\'s revenue; numbers roll up to week and month.'],
    ],
    autos: [
      'A room set to "Checked out" sends a message to the housekeeping group.',
      'When housekeeping marks a room clean, the front desk is told it is ready.',
      'Remind maintenance when an issue is overdue.',
      'Send revenue and occupancy to the management group every morning.',
    ],
    out: ['Hotel manager', 'Dashboard of occupancy, revenue and issues by day, week and month.'],
    note: 'Hotels with a property management system (PMS) keep it for bookings; Lark covers coordination between departments, issues and reports.',
  },
  'nha-hang-fnb': {
    steps: [
      ['Opening', 'Morning shift manager', 'Base checklist', 'Opening checklist with photos: hygiene, equipment, ingredients.'],
      ['During the shift', 'Store staff', 'Base form', 'Log deliveries, waste and equipment issues as they happen.'],
      ['Closing', 'Shift manager', 'Base form', 'Enter revenue and the end-of-shift stocktake.'],
      ['Requests and orders', 'Store manager', 'Approval', 'Ingredient orders, new suppliers and repairs go to the area for approval.'],
    ],
    autos: [
      'A failed item becomes a corrective task for its owner.',
      'An equipment issue reaches maintenance and the shift manager right away.',
      'When the stocktake shows an ingredient below minimum, the store manager is reminded to order.',
      'Once approved, the store and purchasing are notified.',
    ],
    out: ['Area managers and owners', 'Dashboard of revenue, waste and stock for each branch.'],
  },
  'ban-le': {
    steps: [
      ['Start of shift', 'Sales staff', 'Attendance + Task', 'Clock in at the store and receive the shift\'s task list.'],
      ['Display check', 'Store manager', 'Base checklist', 'Photograph shelves and score them against the chain\'s standard.'],
      ['Sales report', 'Sales staff', 'Base form', 'Log sales, customer feedback and low stock during the shift.'],
      ['Store support', 'Area manager', 'Messenger + Announcements', 'Follow up with stores behind target, send new campaigns and see who has read them.'],
    ],
    autos: [
      'If a shift starts and nobody has clocked in, Lark reminds the staff member.',
      'A failed display creates a corrective task for the store.',
      'Managers are told right away about high-severity customer feedback.',
      'Send the daily sales report to each area\'s group.',
    ],
    out: ['Head office and directors', 'Dashboard of sales, targets and inspection scores by store and area.'],
    note: 'Detailed sales from the POS can be brought into Base by file import or API connection.',
  },
  'thuong-mai-dien-tu': {
    steps: [
      ['Schedule lives', 'Operations team', 'Base: calendar view', 'Schedule live sessions, pick products and hosts.'],
      ['Live session report', 'Host', 'Base form', 'Send results right after the session: orders, revenue, views.'],
      ['Consolidate orders', 'Operations, accounting', 'Lark Base', 'Marketplace orders go into one table (file import or API sync), with profit calculated by formula.'],
      ['After-sales care', 'Customer care', 'Tickets in Base', 'Returns and complaints become tickets, tracked until closed.'],
    ],
    autos: [
      'Remind the host before the livestream.',
      'When the host submits the report, the session summary goes to the group.',
      'An order set to "Return" creates an after-sales ticket.',
      'Assign the ticket to the right agent and remind them near the deadline.',
    ],
    out: ['Shop owner and channel leads', 'Dashboard of revenue by channel, live session and product, and return rate.'],
    note: 'Automatic order sync from marketplaces needs an API or AnyCross connection; until then, daily export files from the marketplace can be imported.',
  },
  'phong-kham-nha-khoa': {
    steps: [
      ['Book appointments', 'Reception', 'Base: calendar view', 'Create appointments and see each doctor\'s free slots in calendar view.'],
      ['Examination and treatment', 'Doctor', 'Lark Base', 'Update the treatment plan and the steps done for each patient.'],
      ['Payment', 'Cashier', 'Lark Base', 'Record payments by instalment; a formula calculates the balance due.'],
      ['Care and follow-up', 'Patient care', 'Base + Messenger', 'Call patients and book follow-ups according to the treatment plan.'],
    ],
    autos: [
      'Remind reception to confirm the next day\'s appointments.',
      'When a treatment session is done, the cashier is told what to collect.',
      'Remind the cashier when an instalment is due and still unpaid.',
      'On the follow-up date, patient care is asked to call the patient.',
    ],
    out: ['Clinic owner', 'Dashboard of appointments, revenue by doctor, receivables and follow-up rate.'],
    note: 'Clinical medical records should stay in certified medical software; Lark manages appointments, internal operations and patient care.',
  },
  'du-an-xay-dung': {
    steps: [
      ['Plan', 'Project manager', 'Base: Gantt', 'Split work packages, assign owners and milestones.'],
      ['Construction', 'Site manager', 'Base form', 'Send the daily site diary with photos from the phone.'],
      ['Materials and payments', 'Site, accounting', 'Approval', 'Material and payment requests go through multi-level approval.'],
      ['Handover', 'Project board', 'Docs + Wiki', 'Minutes and documents are filed by project, easy for anyone to find.'],
    ],
    autos: [
      'Remind the owner when a work package is close to its deadline.',
      'A diary reporting an issue or delay alerts the project manager.',
      'When a payment is approved, accounting is notified right away.',
      'A work package set to "Accepted" tells accounting to prepare the progress payment.',
    ],
    out: ['Board of directors', 'Dashboard of progress and cost against budget for every project; a summary goes to the board group every week.'],
  },
};

export const flowsZh: Record<string, FlowText> = {
  'san-xuat': {
    steps: [
      ['下达生产订单', '计划部', '多维表格：表格 + 甘特图', '创建订单，分配产线、定额和完成期限；用甘特图查看进度。'],
      ['班次报告', '线长', '多维表格表单', '在手机上填写产量、不良和停机时间。'],
      ['质量检查', '质检', '多维表格检查清单', '按清单拍照检查；不合格项生成整改任务。'],
      ['整改与审批', '车间主任', '审批', '物料申请、设备维修走多级审批。'],
    ],
    autos: [
      '新订单下达后，线长收到带定额和期限的通知。',
      '班次报告中的不良率超过阈值时，提醒车间群。',
      '把整改任务分派给对应班组，逾期时提醒。',
      '审批通过后，申请人和仓库立即收到通知。',
    ],
    out: ['管理层', '工厂仪表盘：按天查看产量、不良率、停机和订单进度。'],
    note: '已有 ERP 的工厂继续用 ERP 处理财务和仓库；Lark 负责现场报告、质量、审批和协作，并可通过 API 与 ERP 对接。',
  },
  'khach-san': {
    steps: [
      ['入住与退房', '前台', '多维表格：房态表', '客人到店和离店时更新房态，全员看同一张表（表格或看板视图）。'],
      ['打扫客房', '客房部', '多维表格 + 消息', '在手机上接收待打扫房间，标记完成后房态立即更新。'],
      ['报修', '各部门', '多维表格表单', '拍照上报问题并设定优先级；工程部接单，完成后更新。'],
      ['日结', '夜班前台', '多维表格 + 仪表盘', '结算当日营收；数据自动累计到周和月。'],
    ],
    autos: [
      '房间改为"已退房"后，多维表格立即通知客房群。',
      '客房部标记打扫完成后，前台收到房间可用的通知。',
      '问题逾期未处理时提醒工程部。',
      '每天早上把营收和出租率发送到管理群。',
    ],
    out: ['酒店经理', '按日、周、月查看出租率、营收和问题的仪表盘。'],
    note: '已使用酒店管理系统（PMS）的酒店继续用 PMS 处理预订；Lark 负责部门协作、问题处理和报表。',
  },
  'nha-hang-fnb': {
    steps: [
      ['开店', '早班经理', '多维表格检查清单', '带照片的开店清单：卫生、设备、原料。'],
      ['班中', '门店员工', '多维表格表单', '随时记录进货、损耗和设备故障。'],
      ['交班', '班次经理', '多维表格表单', '填写营收和班末盘点。'],
      ['申请与订货', '店长', '审批', '原料订货、新供应商、维修提交给区域审批。'],
    ],
    autos: [
      '不合格项自动生成整改任务并分派负责人。',
      '设备故障上报后，工程组和班次经理立即收到通知。',
      '盘点发现原料低于最低库存时，提醒店长订货。',
      '审批通过后，门店和采购部收到通知。',
    ],
    out: ['区域经理与老板', '按分店查看营收、损耗和库存的仪表盘。'],
  },
  'ban-le': {
    steps: [
      ['开班', '导购', '考勤 + 任务', '在门店打卡，接收本班任务清单。'],
      ['陈列检查', '店长', '多维表格检查清单', '拍摄货架照片，按连锁标准打分。'],
      ['销售上报', '导购', '多维表格表单', '在班中记录销售额、顾客反馈和缺货商品。'],
      ['支持门店', '区域经理', '消息 + 公告', '提醒未达标门店、发布新活动并查看谁已读。'],
    ],
    autos: [
      '到点未打卡时，Lark 提醒员工。',
      '陈列不合格时为门店生成整改任务。',
      '出现高严重度顾客反馈时立即通知管理者。',
      '每天把销售报告发送到各区域群。',
    ],
    out: ['总部与管理层', '按门店和区域查看销售、目标和检查得分的仪表盘。'],
    note: 'POS 中的详细销售数据可通过文件导入或 API 对接进入多维表格。',
  },
  'thuong-mai-dien-tu': {
    steps: [
      ['直播排期', '运营团队', '多维表格：日历视图', '安排直播场次，选择商品和主播。'],
      ['直播场次报告', '主播', '多维表格表单', '直播结束后立即提交：订单、营收、观看量。'],
      ['汇总订单', '运营、财务', 'Lark 多维表格', '各平台订单汇入一张表（文件导入或 API 同步），公式自动计算利润。'],
      ['售后服务', '客服', '多维表格工单', '退换货和投诉生成工单，跟踪到关闭。'],
    ],
    autos: [
      '直播开始前提醒主播。',
      '主播提交报告后，场次总结立即发送到群。',
      '订单改为"退换货"后自动生成售后工单。',
      '把工单分派给对应客服，临近时限时提醒。',
    ],
    out: ['店主与渠道负责人', '按渠道、直播场次、商品查看营收和退货率的仪表盘。'],
    note: '从平台自动同步订单需要 API 或 AnyCross 对接；未对接前，可按天导入平台导出的文件。',
  },
  'phong-kham-nha-khoa': {
    steps: [
      ['预约', '前台', '多维表格：日历视图', '创建预约，在日历视图查看每位医生的空闲时段。'],
      ['检查与治疗', '医生', 'Lark 多维表格', '更新每位客户的治疗计划和已完成步骤。'],
      ['付款', '收银', 'Lark 多维表格', '按分期记录付款，公式自动计算待收金额。'],
      ['关怀与复诊', '客服', '多维表格 + 消息', '按治疗计划回访客户并预约复诊。'],
    ],
    autos: [
      '提醒前台确认次日的预约。',
      '治疗完成后，收银收到待收款项通知。',
      '分期款到期仍未收时提醒收银。',
      '到复诊日期时，通知客服致电客户。',
    ],
    out: ['诊所负责人', '预约、按医生的营收、应收款和复诊率仪表盘。'],
    note: '专业病历应保存在合规的医疗软件中；Lark 管理预约、内部运营和客户关怀。',
  },
  'du-an-xay-dung': {
    steps: [
      ['制定计划', '项目经理', '多维表格：甘特图', '拆分分项，分配负责人和里程碑。'],
      ['施工', '工地负责人', '多维表格表单', '用手机提交带照片的施工日志。'],
      ['物料与付款', '工地、财务', '审批', '物料和付款申请走多级审批。'],
      ['验收', '项目组', '云文档 + 知识库', '验收记录和资料按项目归档，谁需要都能找到。'],
    ],
    autos: [
      '分项临近截止时提醒负责人。',
      '日志上报问题或进度延误时，提醒项目经理。',
      '付款审批通过后，财务立即收到通知。',
      '分项改为"已验收"后，通知财务准备阶段付款资料。',
    ],
    out: ['管理层', '所有项目的进度、成本对比预算仪表盘；每周汇总发送到管理层群。'],
  },
};
