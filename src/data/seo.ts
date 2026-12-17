// Search titles and descriptions per page (the "Spark Lark | " prefix is added by Layout).
// Keep titles under ~60 characters and descriptions around 120-160, with the words people search for.
// Only state facts that appear elsewhere on the site.
type L = { en: string; vi: string; zh: string };
export const seo: Record<string, { title: L; desc: L }> = {
  '/': {
    title: { en: 'Lark Vietnam Partner: official Lark Platinum Partner', vi: 'Đại lý, đối tác Lark tại Việt Nam (Platinum Partner)', zh: 'Lark 越南官方白金合作伙伴：采购·部署·培训' },
    desc: {
      en: 'Spark is the official Lark Vietnam Partner (Lark Platinum Partner) based in Ho Chi Minh City: buy Lark licences in VND, Lark pricing, rollout, data migration and training.',
      vi: 'Spark là đại lý, đối tác Lark tại Việt Nam (Lark Platinum Partner, văn phòng TP.HCM): mua Lark chính hãng, bảng giá Lark VNĐ, triển khai Lark, chuyển dữ liệu và đào tạo.',
      zh: 'Spark Lark（Spark 科技有限公司）是 Lark 在越南的官方白金合作伙伴与经销商，位于胡志明市：Lark 正版许可、部署、数据迁移、培训及多维表格定制。',
    },
  },
  '/lark': {
    title: { en: 'What is Lark? All-in-one workspace for business', vi: 'Lark là gì? Nền tảng làm việc hợp nhất', zh: 'Lark 是什么？一体化企业协作平台' },
    desc: {
      en: 'Lark brings chat, meetings, docs, Base, approvals and AI into one platform. Spark is an official Lark Platinum Partner for licensing, rollout and training.',
      vi: 'Lark gom nhắn tin, họp video, tài liệu, Base, phê duyệt và AI vào một nền tảng. Spark là Đối tác Platinum của Lark tại Việt Nam: bản quyền, triển khai, đào tạo.',
      zh: 'Lark 将消息、视频会议、云文档、多维表格、审批与 AI 整合在一个平台。Spark 是 Lark 官方白金合作伙伴，提供采购咨询、部署实施与培训。',
    },
  },
  '/spark-lib': {
    title: { en: 'Spark Library: Lark guides in Vietnamese', vi: 'Spark Library: Thư viện tài liệu Lark tiếng Việt', zh: 'Spark Library：越南语 Lark 资料库' },
    desc: {
      en: 'Free Lark guides for businesses in Vietnam: getting started, Lark Base, AI, admin, security, Base templates and Spark Academy training notes.',
      vi: 'Thư viện tài liệu Lark miễn phí cho doanh nghiệp Việt Nam: bắt đầu sử dụng, Lark Base, AI, quản trị, bảo mật, mẫu Base và tài liệu Spark Academy.',
      zh: '面向越南企业的免费 Lark 资料：快速上手、多维表格、AI、管理员、安全合规、Base 模板与 Spark Academy 培训资料。',
    },
  },
  '/pricing': {
    title: { en: 'Lark pricing in Vietnam: Starter, Basic, Pro, Enterprise', vi: 'Bảng giá Lark Việt Nam: Starter, Basic, Pro, Enterprise', zh: 'Lark 价格：Starter、Basic、Pro、Enterprise 套餐对比' },
    desc: {
      en: 'Lark list prices per user per month: Starter free, Basic from $6, Pro from $12, Enterprise on quote. Compare plans and buy official Lark licences through Spark.',
      vi: 'Giá Lark niêm yết theo người dùng/tháng: Starter miễn phí, Basic từ $6, Pro từ $12, Enterprise theo báo giá. So sánh các gói, nhận báo giá VNĐ và mua bản quyền Lark qua Spark.',
      zh: 'Lark 官方标价（每用户每月）：Starter 免费，Basic $6 起，Pro $12 起，Enterprise 按需报价。对比各套餐，通过 Spark 采购 Lark 正版许可。',
    },
  },
  '/company': {
    title: { en: 'About us, Lark partner in Ho Chi Minh City', vi: 'Giới thiệu - Đối tác Lark tại TP.HCM (Platinum Partner)', zh: '关于我们：Lark 白金合作伙伴（胡志明市）' },
    desc: {
      en: 'Spark Lark (Spark Technology Company Limited), founded in 2024 in Ho Chi Minh City, is a Lark Platinum Partner for Lark consulting, rollout, training and Lark Base solutions.',
      vi: 'Spark Lark (Công ty TNHH Công nghệ Spark), thành lập năm 2024 tại TP.HCM, là Đối tác Platinum của Lark: tư vấn, triển khai, đào tạo Lark và xây dựng giải pháp Lark Base.',
      zh: 'Spark Lark（Spark 科技有限公司）2024 年成立于胡志明市，是 Lark 白金合作伙伴，提供 Lark 咨询、部署、培训及多维表格定制方案。',
    },
  },
  '/partners': {
    title: { en: 'Lark Platinum Partner Vietnam: Spark partner ecosystem', vi: 'Đối tác Lark tại Việt Nam: Lark Platinum Partner', zh: 'Lark 越南白金合作伙伴：Spark 合作生态' },
    desc: {
      en: 'Spark is an official Lark Platinum Partner in Vietnam: official Lark licences at partner pricing, rollout, data migration and hands-on training for your teams.',
      vi: 'Spark là Đối tác Platinum chính thức của Lark tại Việt Nam: bản quyền Lark chính hãng với giá đối tác, triển khai, chuyển đổi dữ liệu và đào tạo cho đội ngũ.',
      zh: 'Spark 是 Lark 在越南的官方白金合作伙伴：以合作伙伴价格提供 Lark 正版许可，并负责部署实施、数据迁移和团队实操培训。',
    },
  },
  '/digitalization': {
    title: { en: 'Enterprise digital transformation: HR, ERP, BI', vi: 'Chuyển đổi số doanh nghiệp: HR, ERP, BI', zh: '企业数字化转型：人力、ERP、BI 等一站式方案' },
    desc: {
      en: 'One-stop digital transformation for enterprises: HR, ERP, BI, low-code data platform, fixed assets and terminal management, rolled out with Lark by Spark.',
      vi: 'Giải pháp chuyển đổi số trọn gói: nhân sự, ERP, BI, nền tảng dữ liệu low-code, quản lý tài sản và quản lý điểm bán, triển khai cùng Lark bởi Spark.',
      zh: '一站式企业数字化转型：人力资源、ERP、BI、低代码数据平台、固定资产与终端管理，由 Spark 结合 Lark 落地实施。',
    },
  },
  '/products': {
    title: { en: 'Products for enterprise digitalization', vi: 'Sản phẩm & dịch vụ chuyển đổi số cho doanh nghiệp', zh: '企业数字化产品与服务' },
    desc: {
      en: 'HR, ERP, BI, instant messaging, fixed assets, terminal management and low-code data products that Spark delivers alongside Lark for growing businesses.',
      vi: 'Các sản phẩm nhân sự, ERP, BI, nhắn tin nội bộ, quản lý tài sản, quản lý điểm bán và dữ liệu low-code mà Spark triển khai cùng Lark cho doanh nghiệp.',
      zh: 'Spark 结合 Lark 为企业交付的人力资源、ERP、BI、即时通讯、固定资产、终端管理与低代码数据产品。',
    },
  },
  '/insights': {
    title: { en: 'Lark insights, guides and news', vi: 'Kiến thức, hướng dẫn và tin tức về Lark', zh: 'Lark 资讯、指南与动态' },
    desc: {
      en: 'Articles on Lark, Dola Work, Lark Base and rollout experience from the Spark team, an official Lark Platinum Partner.',
      vi: 'Bài viết về Lark, Dola Work, Lark Base và kinh nghiệm triển khai từ đội ngũ Spark, Đối tác Platinum chính thức của Lark.',
      zh: '来自 Lark 官方白金合作伙伴 Spark 团队的文章：Lark、Dola Work、多维表格与实施经验。',
    },
  },
  '/lark-license': {
    title: { en: 'Buy Lark in Vietnam: official licences, VND quotes', vi: 'Mua Lark tại Việt Nam: bản quyền chính hãng, báo giá VNĐ', zh: '在越南购买 Lark 正版许可：越南盾报价与发票' },
    desc: {
      en: 'Buy official Lark licences in Vietnam through Spark, a Lark Platinum Partner: plan advice, quotes in VND, local invoices and no international card needed.',
      vi: 'Mua bản quyền Lark chính hãng tại Việt Nam qua Spark, Đối tác Platinum của Lark: tư vấn chọn gói, báo giá VNĐ, hóa đơn trong nước, không cần thẻ quốc tế.',
      zh: '通过 Lark 白金合作伙伴 Spark 在越南购买 Lark 正版许可：套餐建议、越南盾报价、本地发票，无需国际信用卡。',
    },
  },
  '/lark-rollout': {
    title: { en: 'Lark implementation in Vietnam: setup and training', vi: 'Triển khai Lark tại Việt Nam: thiết lập, chuyển dữ liệu, đào tạo', zh: '越南 Lark 实施：配置、迁移与培训' },
    desc: {
      en: 'Lark implementation in Vietnam by Spark, a Lark Platinum Partner: discovery, org and permission setup, data migration, Lark Base apps and training in Vietnamese.',
      vi: 'Dịch vụ triển khai Lark tại Việt Nam của Spark, Đối tác Platinum của Lark: khảo sát, thiết lập tổ chức và phân quyền, chuyển dữ liệu, ứng dụng Lark Base, đào tạo.',
      zh: 'Lark 白金合作伙伴 Spark 在越南提供 Lark 实施服务：调研、组织与权限配置、数据迁移、多维表格应用搭建及培训。',
    },
  },
};
