// All page content, in English, taken from the original site (sparktech.top).
// Vietnamese and Chinese come from the original site's translation table via t() - see src/i18n.

export const contact = {
  phone: '0908 958 993',
  phoneIntl: '+84908958993',
  email: 'anniebui@sparklark.group',
  hours: { en: 'Mon-Fri, 8:00-17:00', vi: 'Thứ 2 - Thứ 6, 8:00-17:00', zh: '周一至周五 8:00-17:00' },
  founded: '2024',
  wechat: '0908 958 993',
  address: 'Tầng 1, Số 140 Đường B2, Phường An Khánh, Thành phố Hồ Chí Minh, Việt Nam',
  legalVi: 'CÔNG TY TNHH CÔNG NGHỆ SPARK',
  legalEn: 'SPARK TECHNOLOGY COMPANY LIMITED',
  taxCode: '0318871464',
  tiktok: 'https://www.tiktok.com/@sparktech.larkpartner',
  linkedin: 'https://www.linkedin.com/company/sparktech-lark-platinum-partner/',
  facebook: 'https://www.facebook.com/sparktechnology.vn',
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('140 Đường B2, Phường An Khánh, Thành phố Hồ Chí Minh, Việt Nam'),
  site: 'https://sparklarkgroup.com',
  form: 'https://y0z8ee0s0xq.feishu.cn/share/base/form/shrcnEXTYQjgQoMVqieukEACXKc',
  // Lark Base workflow "Webhook": adds a row to table "Yêu cầu tư vấn" (Spark Lark客户跟进看板).
  webhook: 'https://y0z8ee0s0xq.feishu.cn/base/workflow/webhook/event/RBq5aNG2NwrZY3ht0D0cw4Ton6c',
  qr: [
    { img: '/images/qr-weng-jia-jun.png', label: 'Weng Jia Jun', via: 'Lark' },
    { img: '/images/qr-annie.png', label: 'Annie', via: 'Lark' },
    { img: '/images/qr-zalo-ngoc-anh.png', label: 'Ngọc Ánh', via: 'Zalo' },
  ],
};

export const products = [
  {
    slug: 'terminal-management',
    icon: '/images/product-icon-1.png',
    title: 'Terminal Management',
    short:
      'We provide management tools for retail stores and staff to sales-oriented companies. The system supports end-to-end deployment across the distribution network covering brands, distributors and retailers, and can also be independently deployed for individual enterprises.',
    intro:
      'We provide management tools for retail stores and personnel tailored to sales-oriented enterprises. The system supports end-to-end deployment across the distribution system covering brands, distributors and retailers, and can also be deployed independently for individual companies.',
    features: [
      ['Flexible Customizable Operation Units', 'Break the constraints of traditional human resource organizational structures. Freely construct operation units based on business demands and build your own architecture system. This grants operation teams greater flexibility and autonomy, ensuring organizational structures perfectly align with business development.'],
      ['Refined Zoned Task Management', 'Realizes precise regional division and task distribution for different work assignments to match real business scenarios. Management requirements can be flexibly adjusted to guarantee efficient and adaptable workflows.'],
      ['Multi-Role Permission Configuration', 'Supports permission configuration for multiple roles to realize hierarchical role and permission management. Granular permission settings define the scope of data visibility for different employees, safeguarding information security while boosting work efficiency.'],
      ['Integration of Sales Regional Architecture and Enterprise HR System', 'Build sales regional architecture and seamlessly integrate with the enterprise’s native HR system and WeCom contact structure to realize real-time synchronization of organizational information, enhancing team collaboration and information flow.'],
      ['Native Unitized Store Management for Enterprises', 'Conduct operation and management with stores as the basic units to ensure all operational activities revolve closely around the actual demands of stores. This store-centric management model helps improve management precision and boost store autonomy. Meanwhile, it facilitates the effective allocation and utilization of corporate resources, comprehensively elevating the overall operational efficiency of the enterprise.'],
    ],
  },
  {
    slug: 'hr-system',
    icon: '/images/product-icon-3.png',
    title: 'HR System',
    short: 'Full-process, all-in-one digital human resources platform is committed to supporting enterprises in achieving digital transformation of human resources.',
    intro:
      'An end-to-end and integrated digital human resources platform empowers enterprises to complete HR digital transformation. Equipped with OA approval workflows, employee self-service, data dashboards and other functions, it boosts HR work efficiency and employee satisfaction.',
    features: [
      ['All-Round Integrated HR Platform', 'We provide full-stack HR SaaS services. Featuring standardized product design and modular functions that can be activated on demand, we deliver a flexible and efficient HR management experience for enterprises.'],
      ['User-friendly & Low Entry Barriers', 'Enable online operations for all staff to effectively cut labor costs. The product is designed with user experience as a priority, featuring a concise and intuitive interface with simple operations, creating a comfortable working environment for employees.'],
      ['Full-process HR Management', 'Leverage advanced technologies to optimize management workflows and drive business growth through management upgrading. The functional modules cover the entire lifecycle from resume submission to employee resignation, satisfying all business scenario demands of human resource management.'],
      ['Global-ready HR Services', 'Product supports multiple languages, adapts to time zones and currency units of different countries and regions, meets the global human resource management needs of multinational enterprises, and helps companies expand into international markets.'],
    ],
  },
  {
    slug: 'erp-system',
    icon: '/images/product-icon-2.png',
    title: 'ERP System',
    short: 'We provide enterprises with full-lifecycle merchandise management covering the entire workflow of procurement, warehousing, sales and outbound delivery.',
    intro:
      'Provide enterprises with full-lifecycle goods management covering the entire process from procurement, warehousing, sales to outbound delivery. Supports refined inventory management and connects all circulation data of each inventory item from warehousing to outbound transfer.',
    features: [
      ['Flexible Inbound, Outbound & Transfer Management', 'System supports manual entry and QR code scanning to easily complete goods inbound, outbound and transfer operations. Inventory data is synchronized in real time to guarantee accurate information and improve the precision and efficiency of inventory management. One-click operations make inventory management more convenient and efficient.'],
      ['Multi-dimensional Sales Statistics & Analysis', 'System provides sales statistics and analysis across three dimensions: products, stores and the overall market, enabling real-time monitoring of sales trends and inventory status. This comprehensive data view helps you accurately grasp market dynamics, conduct efficient management and decision-making, optimize resource allocation, and drive sustainable business growth.'],
      ['Data-Driven Dashboard & Store Monitoring', 'Adopt data-based management tools to track sales performance of the overall business and all stores in real time, and gain in-depth insights into store operation results. With precise data feedback, you can quickly capture market trends, provide scientific support for store operations, assist management in making timely and effective decisions, and drive steady growth in sales performance.'],
      ['Real-time Inventory Management & Data Insights', 'Efficiently integrate inventory information of all product SKUs and monitor real-time inventory dynamics across all stores. The data dashboard clearly presents statistics on inventory levels, sales volumes and inventory costs of each outlet, enabling you to grasp inventory fluctuations at a glance. Leveraging intelligent data analysis, the system supports decision-making, optimizes inventory structure and improves operational efficiency.'],
    ],
  },
  {
    slug: 'bi-system',
    icon: '/images/icon-digitalization.png',
    title: 'BI System',
    short: 'We build simple, intelligent and professional data visualization tools that display analytical results through intuitive charts, reports and other forms.',
    intro:
      'We build simple, intelligent and professional data visualization tools that display analytical results through intuitive charts, reports and other forms. We deliver outstanding data analysis and decision-support solutions, empowering enterprises to gain competitive edges in the data-driven era.',
    features: [
      ['Data Integration and Management', 'It supports multi-source data integration and seamlessly connects internal and external enterprise data sources to achieve efficient data consolidation and unified management. Equipped with intelligent data cleaning and preprocessing functions, it guarantees high-quality and consistent data, laying a solid data foundation for corporate decision-making.'],
      ['Data Analysis and Visualization', 'Equipped with robust data analysis tools, the platform supports multi-dimensional data analysis. Through an intuitive visual interface, users can effortlessly build various charts and dashboards, monitor key business metrics in real time, and deeply explore the trends and rules behind data.'],
      ['Self-Service Data Analysis', 'Empower business staff to independently conduct data queries and analysis without relying on the IT department. Users can flexibly build customized reports and analysis views as needed, and access required business insights anytime and anywhere.'],
    ],
  },
  {
    slug: 'data-low-code',
    icon: '/images/icon-digitalization.png',
    title: 'Data & Low-code',
    short: 'Simplify data docking among multiple systems: acquire, process and output cross-system data via visual configuration.',
    intro:
      'Committed to simplifying the complexity of data docking among multiple systems, it enables rapid acquisition, processing and output of cross-system data effortlessly via visual configuration. This significantly lowers technical barriers and boosts data integration efficiency.',
    features: [
      ['Database Integration', 'It boasts robust database integration capabilities, supporting direct connections to external APIs and a wide range of database types to ensure flexible and convenient data interaction.'],
      ['Business Orchestration', 'Provides visual editing tools for easy configuration of backend logic. Supports combining multiple APIs and database tables to orchestrate complex business processes. Data can be retrieved via various methods including APIs and SQL to meet diverse scenario requirements. Parallel and serial calls are available to improve data processing efficiency. Process controls such as loops and branches are supported to fulfill varied business demands. Custom extensions via scripts are allowed to enhance platform functionality.'],
      ['Business Process', 'Adopt permission control to ensure each node can only view and edit authorized data. Equipped with workflow judgment logic to automatically execute subsequent steps based on business rules. Support workflow rollback, allowing users to revert to the previous node or any earlier node. Provide real-time workflow notifications to relevant responsible persons for smooth process execution.'],
      ['Permission Control', 'Resource control based on roles enables precise permission management. Supports component-level access control within pages, for example, hiding specific buttons from designated users. All operations are logged to facilitate audit and traceability.'],
      ['Private Deployment', 'Supports on-premises deployment to meet enterprises’ demands for data security and privacy protection. There is no limit on instance quantity, enabling flexible scaling according to business scale. Deployment is streamlined with only Docker, MySQL and Redis required, cutting operation and maintenance costs. It supports OAuth 2.0 authentication as well as customized login protocols to satisfy diverse security authentication requirements. The platform can integrate with existing enterprise organizational structures to realize synchronized management of organizational information.'],
    ],
  },
  {
    slug: 'instant-messaging',
    icon: '/images/product-icon-1.png',
    title: 'Instant Messaging',
    short: 'A professional instant messaging solution designed to deliver efficient, secure and multi-functional communication services.',
    intro:
      'A professional instant messaging solution designed to deliver efficient, secure and multi-functional communication services. The platform supports end-to-end encryption and cross-platform compatibility, catering to diverse demands of enterprises and individual users while guaranteeing convenient communication and data security.',
    features: [
      ['Full-link encryption safeguards communication security', "The platform adopts cutting-edge end-to-end encryption technology to protect users' communication privacy and data security. It delivers a safe and reliable operating environment, providing robust security guarantee for every communication."],
      ['Cross-platform Coverage, Meet All Diverse Needs', 'The platform supports cross-platform access including Android, iOS, Web, H5 and mini-programs, enabling seamless connection across multiple terminals. It fits a wide range of business scenarios such as e-commerce customer service, social interaction and remote corporate office work, ensuring users receive a consistent service experience on all devices.'],
      ['Group-level deployment to optimize organizational management', 'The platform supports multi-level corporate organizational structures and personnel management, making it suitable for large group enterprises. It breaks down information silos and facilitates efficient internal management and team collaboration within the enterprise.'],
      ['Customizable card messages to enrich interactive forms', 'Users can freely create and send personalized card messages, and leverage various formats including graphics, buttons and links to boost information transmission efficiency and interactivity.'],
      ['Intelligent customer service robot to boost service efficiency', 'Integrated with an efficient intelligent customer service robot, the system can automatically identify user intentions and deliver instant responses to reduce the workload of customer service staff. When necessary, the robot can seamlessly transfer conversations to human agents to ensure users receive professional solutions, thus improving customer satisfaction and service efficiency.'],
      ['Customizable operations for conversation scenarios to enhance user experience', 'Users may customize operation buttons according to different conversation scenarios, such as quick replies and shortcut operations, to improve communication efficiency and user experience.'],
    ],
  },
  {
    slug: 'fixed-assets',
    icon: '/images/product-icon-4.png',
    title: 'Fixed Assets',
    short: 'Full-process management of fixed assets, covering procurement, warehousing, collection, maintenance, inventory checking, transfer and scrap disposal',
    intro:
      'Realize closed-loop full-process management of fixed assets covering procurement, warehousing, requisition, maintenance, inventory checking, transfer and scrap disposal.',
    features: [
      ['Multi-terminal application with seamless data interconnection', 'The platform adopts cutting-edge end-to-end encryption technology to protect the privacy of user communications and data security. It delivers a secure and reliable operating environment, providing robust safety guarantees for every communication.'],
      ['QR Code Inventory Check, Efficient Asset Management', 'Supports asset inventory scanning via mobile phones and infrared barcode scanning on handheld data terminals, streamlining asset management significantly. With simple scanning operations, a single staff member can easily manage hundreds of assets, greatly cutting down the time and manpower required for physical stocktaking.'],
      ['Print Asset Labels with One Click to Streamline Operations', 'The platform automatically generates asset barcodes and seamlessly connects to printing devices to enable one-click batch printing of asset labels. It streamlines the label creation workflow and improves the accuracy and efficiency of asset identification.'],
      ['Data Isolation for Branches to Ensure Information Security', 'Under the group organizational structure, each subsidiary and branch company can maintain its own asset data independently to achieve data isolation. This design not only improves the efficiency of data management, but also safeguards the security and privacy of information for all branches.'],
    ],
  },
  {
    slug: 'evaluation-system',
    icon: '/images/product-icon-5.png',
    title: 'Evaluation System',
    short: 'We are committed to delivering outstanding assessment and training solutions for enterprises, helping them achieve remarkable results in talent selection, employee development and performance improvement.',
    intro:
      'We are committed to delivering outstanding assessment and training solutions for enterprises, helping businesses achieve remarkable results in talent selection, employee development and performance improvement.',
    features: [
      ['Exam Paper Services', 'We offer comprehensive professional question banks and intelligent paper generation functions to meet assessment requirements covering vocational skills, professional expertise, management capabilities and more. Our services include but are not limited to pre-employment tests, training effectiveness evaluation and regular staff assessments. We can customize exam papers tailored to corporate demands and deliver in-depth analytical reports, helping enterprises accurately identify and effectively develop talents, and continuously upgrade overall workforce competency.'],
      ['Assessment Services', 'With scientific and rigorous assessment tools such as MBTI personality test and career anchor evaluation, we help enterprises gain in-depth insights into employees’ personality traits, career inclinations and potential capabilities. These assessment tools play a vital role in staff recruitment, selection, career planning and team building, supporting companies to achieve optimal person-job fit and rational allocation of organizational structure'],
      ['360-Degree Assessment', "Based on the 360-degree feedback system, we comprehensively collect employees' self-evaluations, peer feedback and supervisors' assessments to deliver a full-spectrum view of staff performance for enterprises. Through 360-degree assessment, companies can conduct all-round leadership evaluation, optimize performance management and improve team collaboration, driving continuous corporate progress and achieving outstanding development."],
    ],
  },
  {
    slug: 'senke-employment',
    icon: '/images/product-icon-6.png',
    title: 'Senke Employment',
    short: 'An innovative, efficient and professional recruitment platform designed to build a seamless connection between enterprises and job seekers. It facilitates optimal matching for both parties to help them achieve their respective development goals',
    intro:
      'Senke Lingong is an innovative, efficient and professional recruitment and job-seeking platform. Integrating cutting-edge technology and human-centered design, it builds a seamless connection bridge between enterprises and job seekers, helping both sides achieve optimal talent matching and fulfill their respective development goals.',
    features: [
      ['Mass pool of high-quality talents gathered', 'The platform boasts a large, wide-sourced and professionally segmented talent database. You can find all types of talents here, ranging from innovative professionals in emerging industries and senior specialists in traditional sectors to entry-level staff and middle & senior management personnel.'],
      ['Intelligent Precision Matching System', "Backed by powerful algorithms and in-depth big data analysis, the system can precisely match job requirements posted by enterprises with job seekers' resumes. It takes into account basic job criteria such as education background, work experience and professional skills, while further digging into latent job demands and candidates' career aspirations to deliver truly accurate talent matching."],
      ['Abundant and Diverse Job Resources', 'The platform gathers numerous job vacancies from enterprises of all sectors and sizes. Whether you aim to display your talent in large corporations or grow alongside startups, whether you are looking for full-time roles, part-time positions or internships, you can find your ideal match here.'],
      ['Personalized Job Recommendation Service', 'Based on your resume, job preferences and career goals, our system intelligently recommends highly-matched positions for you. You will no longer get lost in massive recruitment information and can easily discover opportunities tailored to you.'],
      ['Real-time Job Application Progress Tracking', 'You can track your job application progress in real time and view information including resume delivery status, interview schedules and employment results. Stay proactive throughout your job hunt and never miss any opportunity.'],
      ['Online Career Chat Support', 'The platform supports one-on-one chat between individuals and enterprises. Job seekers can communicate in real time directly with recruiters from target companies to learn in depth about job details, corporate culture, working environment and more. Meanwhile, enterprises can gain a more direct understanding of candidates’ capabilities and career intentions, greatly boosting the efficiency and success rate of recruitment and job hunting.'],
    ],
  },
] as const;

/** The six products featured on the home page ("All Your Need, All In Lark"). */
export const homeProducts = ['terminal-management', 'erp-system', 'hr-system', 'fixed-assets', 'evaluation-system', 'senke-employment'];

export const home = {
  heroTitle: 'Intelligent Empowerment · Renew Everything', // the dot is dropped when shown (see index.astro)
  heroSub: 'Digital and intelligent technologies help enterprises explore new business areas',
  business: [
    {
      title: 'Lark',
      path: '/lark',
      icon: '/images/icon-lark.png',
      text: 'Lark is a global collaboration platform launched by ByteDance. As an official Lark partner, Spark integrates modules including instant messaging, audio & video conferencing, calendars, workflow approvals, task management, online documents, data management, project management, business management, lightweight no-code application development, cloud disk and an app center. It empowers enterprises to build a seamless all-in-one collaboration experience.',
    },
    {
      title: 'Enterprise Digitalization',
      path: '/digitalization',
      icon: '/images/icon-digitalization.png',
      text: 'We provide one-stop services covering all scenarios. Driven by real-time data for intelligent decision-making, customized process optimization solutions help enterprises cut costs and boost efficiency.',
    },
  ],
  servicesTitle: 'Our Services',
  servicesSub: 'Comprehensive Digitalized Office Application to Boost Corporate Efficiency',
  services: [
    ['Deeply engaged in the industry', 'We are deeply rooted in the retail industry. We provide one-stop operation and management solutions for enterprises through software systems including retail store staff management, online store, fixed asset management, collaborative office, and human resource management.'],
    ['System Integration', 'Integrated with data analytics and Business Intelligence tools, our system delivers real-time business insights and forecasting to empower enterprises to make more informed decisions. We also provide customized services tailored to each enterprise’s actual demands and operational conditions, helping businesses better manage their operations and workflows.'],
  ],
  larkTitle: 'Lark - Next-Generation Enterprise Collaboration Platform',
  larkText:
    'Lark is a global office system under TikTok Group. It integrates a full array of capabilities including instant messaging, audio & video conferences, calendars, workflow approvals, task management, online documents, data management, project management, business management, lightweight code application building, cloud Drive and an app center into one platform.',
  larkSlogan: 'All the apps you need, in one Lark',
  featuresTitle: 'Core Features',
  featuresSub: 'All Your Need, All In Lark',
  joinTitle: 'Join Us',
  joinSub: 'We’re looking for like-minded people to join us.',
  // Job openings come from src/data/jobs.json (generated by scripts/build-dict.mjs).
  teamUpTitle: 'Team up with Spark for mutual success',
  teamUpSub: 'Join our partnership program now and let’s unlock endless possibilities together.',
  teamUp: [
    ['Resource Sharing', 'Maximize Value & Empower Clients of Both Sides'],
    ['Business Blueprint', 'Hand in hand to create a shared business blueprint and achieve mutual benefit and win-win results.'],
  ],
  joinLarkTitle: 'Join Lark',
  joinLarkText: 'Join the Lark Partner Program, partner with the industry-leading collaboration platform to expand your business footprint and jointly drive customer success.',
};

export const lark = {
  intro:
    'As an official authorized Lark service partner, we deliver end-to-end premium services to enterprises across multiple countries. We facilitate seamless adoption of the Lark workspace through standardized pre-deployment download support, tailored in-depth operational training, and customized system architecture solutions aligned with each company’s unique business requirements.',
  title: 'The Next-Generation Enterprise Collaboration Platform',
  sub: 'An AI-powered all-in-one workplace platform, your cost-effective, high-efficiency ideal solution.',
  stat: ['100,000+', 'Globally Exceed over 100,000 The Preferred Choice of Enterprises'],
  why: [
    ['one-stop', 'Consolidate all your essential workplace functions in one place to streamline and optimize your workflows.'],
    ['Message-Centric', 'Fast Decision-Making via Instant Communication'],
    ['Mobile-Friendly', 'Work Anywhere for Greater Flexibility & Responsiveness'],
  ],
  features: [
    ['Messages', 'The essence of work lies in communication.', 'Messages are clearly categorized to reduce ineffective communication and highlight key content at a glance.'],
    ['Video Meetings', 'Deliver richer experience and greater information depth than offline meetings.', 'Real-time subtitles & translation, intelligent meeting minutes, and collaborative sharing double work efficiency.'],
    ['Calendar', 'The most direct and efficient tool for time management', 'Book meetings instantly, get automated reminders to avoid oversights, and schedule time efficiently.'],
    ['Docs', 'The aggregation of individual value and knowledge across an organization', 'Real-time collaborative editing for multiple users enables convenient knowledge management and eliminates version chaos.'],
    ['Task', 'Department Strategic Command Center', 'Quick task creation & real-time task status sync'],
    ['Approval', 'One of the most critical management practices for business operations', 'Unified approval, unified task management, unified personnel management, and unified business management'],
    ['Lark Wiki', 'A treasure chest for corporate knowledge accumulation', 'Customize knowledge bases to build enterprise and personal knowledge management systems'],
    ['Lark Base Form', 'Zero-code and zero-cost deployment turns everyone into a professional business manager.', 'Visual dashboards, smart forms, automated workflows and flexible permission control'],
    ['Lark & Ai', 'Equipped with state-of-the-art AI capabilities, it elevates your entire workplace experience', 'AI-powered meeting summaries, together with Base data extraction and analysis, help you accomplish twice the work with half the effort.'],
  ],
  build: ['Build Every System You Need', 'Build user-friendly business apps without coding', 'Integrate & Automate AI Solutions via Lark Base', 'Full Lifecycle Support System, Empower Your Business Success'],
  secureTitle: 'Trusted & Secure',
  secureText: 'Thanks to its all-in-one architecture, Lark delivers superior protection for all information and safeguards against data leaks.',
  certs: [
    'ISO 27001 Information Security Management System',
    'ISO/IEC 27018 Public Cloud Personal Identifiable Information Protection Management System',
    'ISO/IEC 27701 Privacy Information Management System',
    'ISO/IEC 27017 Cloud Information Security Management System',
    'ISO 14001 Environmental Management System',
    'ISO 22301 Business Continuity Management System',
    'ISO/IEC 20000 Information Technology Service Management System',
    'ISO 9001 Quality Management System',
    'CSA STAR Cloud Security Certification',
    'ISO 45001 Occupational Health and Safety Management System',
    'Independent Security Audits: SOC 1, SOC 2 & SOC 3',
    'Classified Protection of Cybersecurity Level 3',
    'Trusted Cloud Services Certification',
    'ITSS Cloud Service Capability Assessment (SaaS)',
    'CAICT Zhuji Initiative – Office Instant Messaging Software Security Capability Assessment, Excellent Level (Highest Grade)',
  ],
  trusted: 'Trusted by leading enterprises across 125+ countries and regions worldwide',
  storiesTitle: 'Customer Stories & Industry Solutions',
  stories: [
    {
      title: 'Catering Industry: Streamline Store Operations with Lark',
      items: [
        ['Simplify catering store operation inspections and reduce manual costs', 'Automatically manage store inspections, raw material inventory, daily supervision and more with a single spreadsheet.'],
        ['Service desk bots and approval workflows streamline financial management for catering stores.', 'Intelligent bots auto-match answers for inquiries; online approvals for store financial accounting deliver high efficiency and convenience.'],
        ['Official subscription accounts, attendance and scheduling tools facilitate information exchange between headquarters and stores.', 'Subscription accounts serve as a communication channel for headquarters to release corporate policies and stores to promote marketing campaigns. Flexible attendance and shift scheduling enable unobstructed information sharing.'],
      ],
    },
    {
      title: 'Consumer Electronics Industry: Lark Eliminates Value Chain Information Silos',
      items: [
        ['Associated Organizations Help Enterprises Integrate Upstream and Downstream Businesses', 'Create multiple enterprise and outsourced organizations via Lark to enable seamless communication across upstream and downstream partners.'],
        ['Build a professional management platform with Knowledge Base and Corporate Dictionary', 'Unify Knowledge Base & Dictionary to run the full knowledge lifecycle: creation, accumulation & sharing; deliver efficient information flow from single points to comprehensive networks.'],
        ['Diverse tools empower enterprises to conduct efficient cross-regional collaboration', 'Inline message translation, real-time meeting subtitles and multi-language tools simplify efficient asynchronous global teamwork.'],
      ],
    },
    {
      title: 'Advanced Manufacturing Industry: Lark Enables Flexible Enterprise Management',
      items: [
        ['Drive the upgrading of organizational management.', 'Linked Organizations enable cross-enterprise communication, OKR & performance tools align objectives for solid progress.'],
        ['Empower production and supply chain management.', 'Real-time production tracking, collaborative stock control and instant order sync eliminate hassles of multi-stage production, messy procurement and tedious order filling.'],
        ['Optimize approval workflows for production operations in advanced manufacturing.', 'One-stop processing for all production requests with real-time approval data to accelerate review workflows.'],
      ],
    },
    {
      title: 'Retail Industry: Lark Empowers Enterprises to Upgrade Customer-Goods-Scenario Operations & Management',
      items: [
        ['Elevate Member Operation & Customer Retention Management', 'Centralize members via Lark Groups; manage member data accurately with Lark Base form'],
        ['Optimize merchandise procurement and management.', 'Documented approvals resolve communication and archiving issues for qualification reviews, while Lark Base form streamline inventory management for merchandise libraries.'],
        ['Empower the operation and management of retail stores.', 'A variety of subscription content enables efficient user outreach, and Lark Live empowers retail store operational activities.'],
      ],
    },
  ],
  servicesTitle: '50+ Dedicated Empowerment Services for Lark',
  phases: [
    ['Full employees successfully launched the system', 'All employees are fully equipped to use Lark in daily operations.', 'Digital Collaborative Foundation: Full Lark Adoption Across the Enterprise'],
    ['Phase 2: Business Value Implementation', 'Full Lark Utilization Across the Enterprise', 'Business Scenario Enhancement: Improved Collaborative Efficiency'],
    ['Phase 3: Long-term Win-Win Partnership', 'Employees enjoy a smooth, efficient experience using Lark for daily work.', ''],
  ],
};

export const digitalization = {
  intro: 'We are deeply rooted in the retail industry. We provide one-stop operation and management solutions for enterprises through software systems including retail store staff management, online store, fixed asset management, collaborative office, and human resource management.',
  strengthsTitle: 'Our Strengths',
  strengths: [
    ['Group & Global Operations', ['Supports independent deployment for each subsidiary with unified group-level governance.', 'Implementation and deployment across regions including Vietnam, Cambodia, Thailand, Colombia, the Philippines and more']],
    ['Integrated data & BI analytics', ['Unified visualization of integrated business workflows and data pipelines', 'Customize business performance reports according to management requirements']],
    ['Coding & Program', ['Build clean, maintainable webpage architecture with HTML5, and implement responsive designs via CSS3 Flexbox layout.', 'Capable of building and managing microservices architecture to deliver highly scalable and flexible systems.']],
    ['Comprehensive Security Assurance', ['Security Management System Covering the Full Data Lifecycle', 'Security measures including data confidentiality, disaster recovery mechanisms and resource-aligned data backups.']],
    ['Modular business functions', ['Business-oriented design with functional modules divided based on distinct business scenarios.', 'Subscribe to required functional modules on a paid basis to build a management system highly tailored to your business operations.']],
  ] as [string, string[]][],
  advisorTitle: 'Your Dedicated Software Advisor',
  advisorText: 'Our consultants provide professional guidance to spare you the trouble of figuring out the software on your own. We also deliver customized training for quick onboarding, supported by a professional operation and maintenance team available 24/7.',
  hrHighlights: [
    { title: 'Smart Payroll Calculation', tags: ['Preset Payroll Items', 'Custom Payroll Items', 'Payroll templates', 'Differentiated Solutions'], text: 'The system comes with over 30 preset payroll items and supports custom payroll item configuration, covering seniority pay, performance pay, annual leave cash-out, marriage allowance, birthday benefits, leave deductions, attendance deductions, individual income tax, social insurance and housing fund.' },
    { title: 'Carry out systematic talent inventory for enterprises', tags: ['Visualized Setup', 'Talent 9-box Grid', 'Talent Pipeline Development', 'Succession reserve & talent development'], text: 'Visualize talent data to facilitate internal talent deployment and decision-making; build an organizational key talent pool, establish a talent 9-box grid to identify high-priority talents; develop talent pipelines, including succession planning, talent reserve and development for key positions.' },
    { title: 'Full Lifecycle Recruitment Management', tags: ['Diversified Assessment Tools', 'Custom Configuration of Recruitment Workflows'], text: 'The system supports mainstream assessment tools including Career Anchor, MBTI, DISC, Belbin Team Roles and PDP. Assessment results are displayed in charts and graphs to provide HR teams with intuitive evaluation references. It also enables customized interview and written test workflows, facilitates collaboration between HR staff and interviewers, and optimizes the overall recruitment experience.' },
  ],
  teamTitle: 'Team Strengths',
  team: [
    ['Rigorous Review', 'PRD Review, UX Review, Technical Solution Review & Test Case Reviews'],
    ['Multi-Round Acceptance Checks', 'Test Acceptance, UX Acceptance, Product Acceptance & Customer Acceptance Stages'],
    ['Regular Follow-Up Visits', 'Customer Feedback Collection & User Satisfaction Surveys'],
    ['Continuous Iteration', 'We continuously optimize functional modules based on user feedback and release regular version updates.'],
    ['Robust Communication Framework', 'Weekly Project Meetings & Business Team Participation Reviews'],
    ['Business Customization Supported', 'Interface, Report, Business Logic & Workflow Customization'],
  ],
  casesTitle: 'Customer Cases',
  casesSub: 'Empower enterprises in digital transformation and safeguard your journey every step of the way.',
};

export const company = {
  title: 'About Us',
  name: 'Spark Technology Company Limited (hereinafter referred to as Spark)',
  about: 'We are a high-tech Internet company engaged in cloud computing, integrating product management, design, R&D and operation. The core management team of the company all comes from technology enterprises including Tencent and vivo, and keeps absorbing advanced management concepts from leading tech firms. Adopting state-of-the-art product and research methodologies, it is committed to delivering comprehensive cloud computing services for traditional enterprises.',
  pillars: [
    ['Focus on Enterprise Needs', "The company focuses on enterprises' core demands and provides collaborative office products and services covering project management, customer management, supply chain management, retail management, financial management, fixed asset management and other fields, delivering one-stop solutions to management pain points in corporate operation."],
    ['Multi-regional Business Coverage', 'Relying on its professional service capabilities, Spark has achieved multi-regional business coverage and continuously empowers enterprises in various regions. Its service footprint spans regions and countries including China (Yunnan, Hunan, Hubei, Dalian, Jilin, Shandong), Vietnam, Myanmar, Singapore, Cambodia, Thailand, Malaysia, South Africa, Brazil, Bangladesh, India, Indonesia, and Colombia.'],
    ['Lark Partner', 'In 2024, Spark became an official partner of Lark under ByteDance. We specialize in developing professional Lark service solutions. We carefully design customized strategies tailored to clients’ specific needs and challenges to accommodate their diverse requirements.'],
  ],
  regions: ['China', 'Vietnam', 'Myanmar', 'Singapore', 'Cambodia', 'Thailand', 'Malaysia', 'South Africa', 'Brazil', 'Bangladesh', 'India', 'Indonesia', 'Colombia'],
  visionTitle: 'Vision & Mission',
  mission: ['Mission', 'Enable all stakeholders of enterprises to receive fair and reasonable returns and live fulfilling lives.'],
  vision: ['Vision', 'Become an industry leader in the region'],
  valuesTitle: 'Corporate Values',
  values: [
    ['Integrity & Down-to-Earth', ['Stay undisturbed by external distractions and maintain an unwavering calm mind.', 'Self-reflection mindset', 'Do the right things, and do things right.', 'Refuse to seek undue gains']],
    ['Integrity', ['Keep promises and deliver on every word']],
    ['Team', ['Integrate individuals into the team, trust one another and communicate openly.', 'Value every employee’s worth and pursue shared growth of staff and the company.']],
    ['Innovation', ['Innovation = New Ideas + Actions That Bring Improvements or Value', 'Encourage colleagues to adopt innovative thinking to create, improve and optimize.', 'Adopt a consumer-oriented approach, with improving user experience as our fundamental pursuit.']],
    ['Learning', ['Empty-cup mindset', 'Build a learning-oriented team']],
    ['Results-Oriented', ['Take initiative to shoulder responsibilities', 'Value lies only in delivered results.']],
  ] as [string, string[]][],
  founderTitle: 'Founder',
  founder: {
    name: 'Shou Min',
    role: 'General Manager & CEO',
    bio: 'Mr. Shou Min, Founder of Spark Technology, has 15 years of experience in the internet industry. He previously worked at renowned internet companies including Tencent, Sina and iQIYI, and has led multiple end-to-end business development projects from scratch. During his tenure at Tencent, he spearheaded projects such as brand upgrading and offline file transfer, which helped QQ achieve a milestone of 100 million concurrent online users.',
  },
  teamTitle: 'Team Profile',
  teamSub: 'Our business team is committed to delivering comprehensive, high-quality service experiences covering a wide range of professional fields and product lines.',
  team: [
    ['Product Promotion & Market Expansion', 'Team members have an in-depth grasp of the features and competitive edges of all the company’s products. They elaborate efficient marketing promotion plans and adopt diversified communication channels to ensure product information accurately reaches and influences target customer groups.'],
    ['Customer Development', 'We are dedicated to developing new customer resources. Through thorough market research, industry insights and active participation in various business exchanges, we have built an extensive network of potential clients. Meanwhile, we conduct in-depth exploration of existing customers to continuously tap into new cooperation opportunities and maximize long-term partnership value with clients.'],
    ['Solution Provision', 'Our team specializes in creating professional service solutions. We design customized strategies tailored to clients’ specific demands and challenges to accommodate their diverse needs and ultimately boost customer satisfaction.'],
    ['Communication & Negotiation Skills', 'Equipped with outstanding communication and negotiation capabilities, team members establish solid cooperative relationships with clients. We maintain close follow-up throughout the whole process from initial contact to contract signing to ensure smooth transactions. Adhering to the tenet of "Client First, Mutual Growth", the team takes meeting and exceeding clients’ expectations as the core of our work, and strives to deliver top-tier products and service experience.'],
  ],
  membersTitle: 'Core Team Members',
  members: [
    ['JiaMing Chen', 'Lark CSM', 'Has served large multinational enterprises including China Southern Power Grid.'],
    ['RuoWei Xu', 'Lark CSM', 'Has served major local Vietnamese enterprises including Vivo Vietnam.'],
    ['Nguyen Thu', 'Lark CSM', 'Served major local enterprises in Vietnam'],
  ],
  awardsTitle: 'Awards & Honors',
  awards: [
    ['2025', 'Won the V-Star Innovation Contribution Award'],
    ['2024', 'Won the Best Technical Partner Award from Xiaotiancai'],
    ['2023', 'Won the Best Technical Partner Award from vivo'],
  ],
};

export const partners = {
  title: 'Looking for local Lark partners',
  sub: 'Connect with our trusted local channel partners to streamline your Lark experience.',
  list: [
    ['HongKong', 'SAFEWAY (HONGKONG) CORPORATION LIMITED', '安路（香港）有限公司', 'hk'],
    ['Singapore', 'CHATUP TECHNOLOGY PTE. LTD.', '', 'sg'],
    ['Dubai', 'Anshun Consulting', '安顺咨询', 'ae'],
  ],
  ecoTitle: 'Join Our Partner Ecosystem',
  ecoSub: 'Your business success starts here.',
  benefits: [
    ['Revenue', 'Create new revenue streams to drive business growth.'],
    ['Customer Satisfaction', 'Improve satisfaction through personalized solutions.'],
    ['Market Exposure', 'Expand local markets leveraging Lark’s network.'],
    ['Grow', 'Grow with Lark, create lasting value and enduring success.'],
  ],
};

/** Partners page, co-branded Spark × Lark (layout inspired by Lark's official partner pages; text is ours). */
type L = { en: string; vi: string; zh: string };
export const partnerPage: {
  kicker: L; title: L; sub: L; checks: L[]; suiteTitle: L; suiteSub: L; servicesTitle: L; services: [string, L, L][];
  networkTitle: L; networkSub: L; securityTitle: L; securitySub: L; brought: L;
} = {
  kicker: { en: 'Lark Platinum Partner', vi: 'Đối tác Platinum của Lark', zh: 'Lark 白金合作伙伴' },
  title: { en: 'Official Lark Platinum Partner in Vietnam', vi: 'Đối tác Platinum chính thức của Lark tại Việt Nam', zh: 'Lark 越南官方白金合作伙伴' },
  sub: {
    en: 'Spark is an official Lark Platinum Partner and reseller in Vietnam, listed in Lark\'s partner directory. We help your company buy, roll out and get the most from Lark - the all-in-one workspace for chat, meetings, docs, Base and AI.',
    vi: 'Spark là Đối tác Platinum, đại lý chính thức của Lark tại Việt Nam, có tên trong danh bạ đối tác của Lark. Chúng tôi đồng hành cùng doanh nghiệp từ mua bản quyền, triển khai đến khai thác tối đa Lark - không gian làm việc tất cả trong một cho nhắn tin, họp, tài liệu, Base và AI.',
    zh: 'Spark 是 Lark 在越南的官方白金合作伙伴与经销商，已列入 Lark 官方合作伙伴名录，帮助企业完成 Lark 的采购、部署与深度使用-一个集即时沟通、视频会议、云文档、多维表格与 AI 于一体的协作平台。',
  },
  checks: [
    { en: 'Listed in Lark\'s official partner directory for Vietnam', vi: 'Có tên trong danh bạ đối tác chính thức của Lark tại Việt Nam', zh: '列入 Lark 官方越南合作伙伴名录' },
    { en: 'Official Lark licences at partner pricing', vi: 'Bản quyền Lark chính hãng với giá đối tác', zh: '官方授权 Lark 许可，享合作伙伴价格' },
    { en: 'Rollout, migration and training by a local team', vi: 'Đội ngũ tại Việt Nam triển khai, chuyển đổi dữ liệu và đào tạo', zh: '本地团队负责部署、迁移与培训' },
    { en: 'AI + human support, 24/7', vi: 'Hỗ trợ AI + chuyên viên 24/7', zh: 'AI + 人工 7×24 小时支持' },
  ],
  suiteTitle: { en: 'One workspace for every team', vi: 'Một không gian làm việc cho mọi phòng ban', zh: '一个平台，服务所有团队' },
  suiteSub: {
    en: 'Lark brings chat, meetings, calendar, docs, approvals, Base and AI together, so information and work stay in one place.',
    vi: 'Lark gom nhắn tin, họp trực tuyến, lịch, tài liệu, phê duyệt, Base và AI về một nơi, để thông tin và công việc không còn rời rạc.',
    zh: 'Lark 将即时沟通、视频会议、日历、云文档、审批、多维表格与 AI 整合在一起，让信息与工作集中在同一处。',
  },
  servicesTitle: { en: 'What Spark does for you', vi: 'Spark đồng hành cùng bạn', zh: 'Spark 为您提供' },
  services: [
    ['licence', { en: 'Licensing', vi: 'Bản quyền', zh: '许可采购' },
      { en: 'Choose the right Lark plan and buy official licences through Spark at partner pricing.', vi: 'Tư vấn gói Lark phù hợp và cung cấp bản quyền chính hãng với giá đối tác.', zh: '协助选择合适的 Lark 方案，通过 Spark 以合作伙伴价格购买官方许可。' }],
    ['rollout', { en: 'Rollout & migration', vi: 'Triển khai & chuyển đổi', zh: '部署与迁移' },
      { en: 'Set up your organisation, permissions and workflows, and move data over from the tools you use today.', vi: 'Thiết lập tổ chức, phân quyền, quy trình và chuyển dữ liệu từ các công cụ đang dùng sang Lark.', zh: '配置组织架构、权限与流程，并将现有工具的数据迁移至 Lark。' }],
    ['training', { en: 'Training', vi: 'Đào tạo', zh: '培训赋能' },
      { en: 'Hands-on training for admins and teams, plus Spark Library guides written in Vietnamese.', vi: 'Đào tạo thực hành cho quản trị viên và từng phòng ban, kèm thư viện hướng dẫn tiếng Việt Spark Library.', zh: '为管理员与各团队提供实操培训，并提供越南语 Spark Library 指南。' }],
    ['solutions', { en: 'Custom solutions', vi: 'Giải pháp riêng', zh: '定制方案' },
      { en: 'Lark Base apps, automations and integrations built around how your business works.', vi: 'Xây dựng ứng dụng Lark Base, tự động hóa và tích hợp theo đúng cách doanh nghiệp vận hành.', zh: '围绕企业业务搭建 Lark 多维表格应用、自动化与系统集成。' }],
  ],
  networkTitle: { en: 'Our regional partner network', vi: 'Mạng lưới đối tác khu vực', zh: '区域合作伙伴网络' },
  networkSub: { en: 'Trusted local channel partners who work with Spark to support Lark customers in their markets.', vi: 'Các đối tác kênh tại địa phương cùng Spark hỗ trợ khách hàng Lark tại thị trường của họ.', zh: '与 Spark 合作、在当地市场为 Lark 客户提供支持的可信渠道伙伴。' },
  securityTitle: { en: 'Enterprise-grade security and compliance', vi: 'Bảo mật và tuân thủ chuẩn doanh nghiệp', zh: '企业级安全与合规' },
  securitySub: { en: 'Lark holds ISO/IEC 27001, 27017, 27018, 27701, SOC 1/2/3, CSA STAR and more.', vi: 'Lark đạt các chứng nhận ISO/IEC 27001, 27017, 27018, 27701, SOC 1/2/3, CSA STAR và nhiều chứng nhận khác.', zh: 'Lark 已获 ISO/IEC 27001、27017、27018、27701、SOC 1/2/3、CSA STAR 等认证。' },
  brought: { en: 'Brought to you by Lark and Spark', vi: 'Lark và Spark đồng hành cùng bạn', zh: 'Lark 与 Spark 携手为您服务' },
};

/** Line icons (SVG inner markup, 24×24) for Spark's services. */
export const svcIcons: Record<string, string> = {
  // one stroke set, 24px grid, 1.75 stroke: each glyph names the thing it sits next to
  licence: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 14.5l2 2 4-4"/>',
  rollout: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v3.5a2 2 0 0 0 2 2H14"/><path d="M11.5 13l2.5 2.5-2.5 2.5"/>',
  training: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/><path d="M7 12l3-3 2 2 4-4"/>',
  solutions: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 3v7M14 6.5h7"/>',
  revenue: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  smile: '<path d="M7 10v10H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z"/><path d="M7 10l4-7a2 2 0 0 1 2.9 2.2L13 9h5.6a2 2 0 0 1 2 2.4l-1.4 7A2 2 0 0 1 17.2 20H7"/>',
  growth: '<path d="M4 20h16"/><rect x="5" y="12" width="3" height="5" rx=".5"/><rect x="10.5" y="8" width="3" height="9" rx=".5"/><rect x="16" y="4" width="3" height="13" rx=".5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18"/>',
  handshake: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  focus: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>',
  partner: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M16 11l2 2 4-4"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5"/><path d="M16 4.5a3 3 0 0 1 0 6M18 14.8c1.6.7 2.7 2.4 3 5.2"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M19 19v2H6"/>',
  target: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
};

/** Home hero: headline + ecosystem diagram labels. */
export const homeHero = {
  title: { en: 'Official Lark Platinum Partner in Vietnam', vi: 'Đại lý, đối tác Lark tại Việt Nam', zh: 'Lark 越南官方白金合作伙伴' },
  lead: { en: 'Spark puts Lark to work in your business. As a Lark Platinum Partner based in Ho Chi Minh City, Spark covers licensing advice, setup, data migration, training and custom Lark Base apps: the Spark team stays with you until Lark runs smoothly every day.', vi: 'Spark là Lark Platinum Partner, văn phòng tại TP.HCM, đưa Lark vào vận hành thực tế của doanh nghiệp. Tư vấn mua Lark, thiết lập, chuyển đổi dữ liệu, đào tạo và xây dựng ứng dụng Lark Base: đội ngũ Spark đồng hành đến khi Lark chạy trơn tru mỗi ngày trong doanh nghiệp.', zh: 'Spark 是 Lark 在越南的白金合作伙伴，总部位于胡志明市，让 Lark 真正用进企业日常运营。从授权咨询、配置、数据迁移、培训到多维表格定制应用，Spark 团队全程陪伴，直到 Lark 在企业日常稳定运行。' },
  pill: { en: 'Consulting · Rollout · Training', vi: 'Tư vấn · Triển khai · Đào tạo', zh: '咨询 · 实施 · 培训' },
  dola: { en: 'AI agent in Lark: set the goal, get the finished work', vi: 'AI agent trong Lark: đặt mục tiêu, nhận thành phẩm', zh: 'Lark 内置 AI 智能体：设定目标，交付成果' },
  solTitle: { en: 'Industry management systems', vi: 'Hệ thống quản trị chuyên ngành', zh: '行业管理系统' },
  solBy: { en: "by L·Chuang Group, Spark's parent company", vi: 'phát triển bởi Tập đoàn L·Chuang, công ty mẹ của Spark', zh: '由 Spark 母公司亮创集团研发' },
  larkSub: { en: 'The all-in-one collaboration suite. Spark is an official Platinum Partner.', vi: 'Bộ công cụ cộng tác tất cả trong một. Spark là Đối tác Platinum chính thức.', zh: '一站式协作套件，Spark 为官方白金合作伙伴。' },
  sparkTitle: { en: 'L·Chuang Group solutions', vi: 'Giải pháp L·Chuang', zh: '亮创集团解决方案' },
  sparkSub: { en: "Management systems developed by L·Chuang Group (亮创集团), Spark's parent company.", vi: 'Các hệ thống quản trị do Tập đoàn L·Chuang (亮创集团), công ty mẹ của Spark, phát triển.', zh: '由 Spark 母公司亮创集团研发的企业管理系统。' },
  larkMore: { en: 'Explore Lark', vi: 'Tìm hiểu Lark', zh: '了解 Lark' },
  sparkMore: { en: 'All solutions', vi: 'Tất cả giải pháp', zh: '全部解决方案' },
};

/** Home: Lark use cases (layout after larksuite.com/vi_vn; images are Lark's own). */
export const homeLark = {
  rating: { en: '4.9 · 2,300+ reviews of Lark on the App Store', vi: '4.9 · Hơn 2.300 đánh giá về Lark trên App Store', zh: '4.9 · App Store 上 2,300+ 条 Lark 评价' },
  title: { en: 'How Lark helps every team work better', vi: 'Lark giúp mọi đội ngũ làm việc hiệu quả hơn', zh: 'Lark 如何助力每个团队高效协作' },
  sub: { en: 'AI built into chat, docs, meetings and workflows - in one app.', vi: 'AI có sẵn trong nhắn tin, tài liệu, họp và quy trình - trên cùng một ứng dụng.', zh: 'AI 内置于消息、文档、会议与流程，一个应用全搞定。' },
  cases: [
    { vi: 'vi-usecase-global-collab', alt: 'why-chat',
      h: { en: 'Global collaboration', vi: 'Cộng tác toàn cầu', zh: '全球协作' },
      d: { en: 'Work across offices and time zones, with messages auto-translated into 100+ languages.', vi: 'Làm việc liền mạch giữa các văn phòng và múi giờ, tin nhắn tự dịch sang hơn 100 ngôn ngữ.', zh: '跨办公室、跨时区协作，消息自动翻译为 100+ 种语言。' } },
    { vi: 'vi-usecase-ai-workflow', alt: 'base-automation',
      h: { en: 'AI-powered workflows', vi: 'Quy trình có AI hỗ trợ', zh: 'AI 驱动的工作流' },
      d: { en: 'Automate approvals, alerts and reports with Base and AI inside Lark.', vi: 'Tự động hoá phê duyệt, cảnh báo và báo cáo bằng Base và AI ngay trong Lark.', zh: '在 Lark 内用多维表格与 AI 自动化审批、提醒和报表。' } },
    { vi: 'vi-usecase-smart-meetings', alt: 'meetings-ai-notes',
      h: { en: 'Smarter meetings', vi: 'Cuộc họp thông minh hơn', zh: '更智能的会议' },
      d: { en: 'AI takes notes, summarises and assigns follow-ups after every meeting.', vi: 'AI ghi chú, tóm tắt và giao việc ngay sau mỗi cuộc họp.', zh: 'AI 自动记录、总结会议并分配待办事项。' } },
    { vi: 'vi-usecase-frontline', alt: 'ops-agent',
      h: { en: 'Frontline operations', vi: 'Vận hành tuyến đầu', zh: '一线运营' },
      d: { en: 'Push notices and SOPs to stores and sites, and collect feedback in seconds.', vi: 'Gửi thông báo, SOP tới cửa hàng, công trường và thu phản hồi chỉ trong vài giây.', zh: '向门店与一线即时推送通知和 SOP，并快速收集反馈。' } },
  ],
  stats: [
    ['10x', { en: 'operational efficiency', vi: 'hiệu quả vận hành', zh: '运营效率' }],
    ['39%', { en: 'more productive', vi: 'năng suất tăng thêm', zh: '生产力提升' }],
    ['70%', { en: 'lower tool costs', vi: 'tiết kiệm chi phí công cụ', zh: '工具成本节省' }],
  ] as [string, { en: string; vi: string; zh: string }][],
  statsTitle: { en: 'Fewer tools, lower costs', vi: 'Ít công cụ hơn, chi phí thấp hơn', zh: '更少工具，更低成本' },
  statsNote: { en: 'Figures published by Lark.', vi: 'Số liệu do Lark công bố.', zh: '数据来自 Lark 官方。' },
  duoTitle: { en: 'Lark, plus solutions for your industry', vi: 'Lark và các giải pháp chuyên sâu theo ngành', zh: 'Lark 与行业解决方案' },
};

/** Dola Work - Lark's AI agent (insight from Spark's Dola Hands-on workshop, HCMC). */
export const dola = {
  kicker: { en: 'New · Dola Work', vi: 'Mới · Dola Work', zh: '全新 · Dola Work' },
  title: { en: 'Dola: set the goal, get the finished work', vi: 'Dola: bạn đặt mục tiêu, Dola làm ra thành phẩm', zh: 'Dola：你定目标，Dola 交付成果' },
  sub: { en: 'Beyond AI Teammate, Lark now includes Dola Work - an AI agent built into Lark that plans the steps, pulls context from your chats, docs and Base, uses the right tools and delivers a ready-to-use result.', vi: 'Bên cạnh AI Teammate, Lark nay có Dola Work - AI agent nằm ngay trong Lark: tự lập kế hoạch, lấy bối cảnh từ tin nhắn, tài liệu, Base và dùng đúng công cụ để trả về kết quả dùng được ngay.', zh: '在 AI Teammate 之外，Lark 现已推出 Dola Work-内置于 Lark 的 AI 智能体：自动规划步骤，从消息、文档和多维表格获取上下文，调用合适的工具，直接交付可用成果。' },
  steps: [
    [{ en: 'Set the goal', vi: 'Đặt mục tiêu', zh: '设定目标' }, { en: '“Prepare the Q4 review for leadership.”', vi: '“Chuẩn bị buổi review quý 4 với ban lãnh đạo.”', zh: '“为管理层准备第四季度复盘。”' }],
    [{ en: 'Dola does the rest', vi: 'Dola làm phần còn lại', zh: 'Dola 完成其余工作' }, { en: 'Plans the steps, gathers context from Lark, uses the tools.', vi: 'Lên kế hoạch, lấy bối cảnh từ Lark, dùng công cụ phù hợp.', zh: '规划步骤、从 Lark 获取上下文、调用工具。' }],
    [{ en: 'Done', vi: 'Hoàn thành', zh: '完成' }, { en: 'A deck ready to present, saved to Drive.', vi: 'Bản trình bày sẵn sàng, lưu vào Drive của bạn.', zh: '可直接演示的文稿，已保存至云盘。' }],
  ] as [{ en: string; vi: string; zh: string }, { en: string; vi: string; zh: string }][],
  points: [
    [{ en: 'Delivers, not just suggests', vi: 'Làm ra thành phẩm', zh: '交付成果，而非建议' }, { en: 'Reports, decks, sheets and dashboards - not drafts to fix.', vi: 'Báo cáo, slide, bảng tính, dashboard - không phải bản nháp phải sửa lại.', zh: '报告、演示文稿、表格和仪表盘，而非待修改的草稿。' }],
    [{ en: 'Knows your business', vi: 'Hiểu doanh nghiệp của bạn', zh: '懂你的业务' }, { en: 'Works from your Docs, Wiki, Base and meeting notes.', vi: 'Làm việc dựa trên Docs, Wiki, Base và biên bản họp của chính công ty.', zh: '基于企业自己的文档、知识库、多维表格和会议纪要。' }],
    [{ en: 'Safe and governed', vi: 'An toàn, quản trị được', zh: '安全可管控' }, { en: 'Only sees what you can access; admins control it in the console.', vi: 'Chỉ thấy những gì bạn có quyền xem; quản trị viên kiểm soát trong Admin console.', zh: '仅可访问你有权限的内容，管理员可在后台统一管控。' }],
  ] as [{ en: string; vi: string; zh: string }, { en: string; vi: string; zh: string }][],
};

/** Home: closing call to action. */
export const homeCta = {
  title: { en: 'Ready to bring your team onto Lark?', vi: 'Sẵn sàng đưa đội ngũ của bạn lên Lark?', zh: '准备好让团队用上 Lark 了吗？' },
  sub: { en: 'Talk to Spark - we plan the rollout with you, from licences to training.', vi: 'Trao đổi với Spark - chúng tôi cùng bạn lên kế hoạch triển khai, từ bản quyền đến đào tạo.', zh: '联系 Spark，从许可采购到培训，我们与您一起规划部署。' },
};

/** Company page: headline and key facts (Spark's own figures from the original site). */
export const companyPage = {
  kicker: { en: 'About Spark', vi: 'Về Spark', zh: '关于 Spark' },
  title: { en: 'We help businesses run better on Lark', vi: 'Giúp doanh nghiệp vận hành hiệu quả hơn với Lark', zh: '助力企业借助 Lark 高效运营' },
  facts: [
    ['2024', { en: 'Official Lark partner since', vi: 'Trở thành đối tác chính thức của Lark', zh: '成为 Lark 官方合作伙伴' }],
    ['13', { en: 'Countries & regions served', vi: 'Quốc gia & khu vực phục vụ', zh: '服务国家和地区' }],
    ['50+', { en: 'Dedicated services', vi: 'Dịch vụ chuyên biệt', zh: '专项服务' }],
    ['15', { en: 'Years of founder experience in tech', vi: 'Năm kinh nghiệm công nghệ của nhà sáng lập', zh: '创始人互联网从业年限' }],
  ] as [string, { en: string; vi: string; zh: string }][],
  leadTitle: { en: 'Leadership & team', vi: 'Ban lãnh đạo & đội ngũ', zh: '管理团队' },
};

// ── Images from the original site (downloaded + converted to WebP by scripts/optimize-images.mjs) ──
/** Terminal management: the original site's after-sales panel (a picture with text), rebuilt as text. */
export const afterSales = {
  title: { en: 'After-sales operations support', vi: 'Tình hình hỗ trợ vận hành sau bán hàng', zh: '售后运维支持情况' },
  stats: [
    ['10,000+', { en: 'Sales staff served', vi: 'Nhân viên bán hàng đã phục vụ', zh: '已服务销售' }],
    ['16,000+', { en: 'Stores served', vi: 'Cửa hàng đã phục vụ', zh: '已服务门店' }],
    ['15', { en: 'Countries & regions served', vi: 'Quốc gia & khu vực đã phục vụ', zh: '已服务国家和地区' }],
  ] as [string, Record<string, string>][],
  supportedLabel: { en: 'Supported regions', vi: 'Khu vực đã hỗ trợ', zh: '已支持区域' },
  supported: {
    en: ['Hunan', 'Hubei', 'Guangxi', 'Shandong', 'Dalian', 'Jilin', 'Liaoning', 'Gansu', 'Shaanxi', 'Shanxi', 'Malaysia', 'India', 'Indonesia', 'Kenya', 'Philippines'],
    vi: ['Hồ Nam', 'Hồ Bắc', 'Quảng Tây', 'Sơn Đông', 'Đại Liên', 'Cát Lâm', 'Liêu Ninh', 'Cam Túc', 'Thiểm Tây', 'Sơn Tây', 'Malaysia', 'Ấn Độ', 'Indonesia', 'Kenya', 'Philippines'],
    zh: ['湖南', '湖北', '广西', '山东', '大连', '吉林', '辽宁', '甘肃', '陕西', '山西', '马来西亚', '印度', '印尼', '肯尼亚', '菲律宾'],
  } as Record<string, string[]>,
  expandingLabel: { en: 'Expanding to', vi: 'Khu vực đang mở rộng', zh: '推广中区域' },
  expanding: {
    en: ['Zhejiang', 'Thailand', 'Cambodia', 'Bangladesh', 'Mexico'],
    vi: ['Chiết Giang', 'Thái Lan', 'Campuchia', 'Bangladesh', 'Mexico'],
    zh: ['浙江', '泰国', '柬埔寨', '孟加拉', '墨西哥'],
  } as Record<string, string[]>,
  servicesLabel: { en: 'What we delivered', vi: 'Dịch vụ đã cung cấp', zh: '提供支持' },
  services: [
    { en: 'A payroll automation solution for vivo’s global agents, with multi-language support in 15 countries and regions (Simplified Chinese, English, Indian English, Thai, Indonesian, Spanish, Khmer, Russian, Arabic and more).',
      vi: 'Giải pháp tự động hóa tính lương cho các đại lý toàn cầu của vivo, hỗ trợ đa ngôn ngữ tại 15 quốc gia và khu vực (tiếng Trung giản thể, tiếng Anh, tiếng Anh Ấn Độ, tiếng Thái, tiếng Indonesia, tiếng Tây Ban Nha, tiếng Khmer, tiếng Nga, tiếng Ả Rập…).',
      zh: '为vivo全球代理提供薪酬自动化解决方案，支持15个国家和地区的多语言（简体中文、英语、印式英语、泰语、印尼语、西班牙语、柬埔寨语、俄语、阿拉伯语等）。' },
    { en: 'Hunan Junmei Group uses the target & commission module: after 2 months of fitting it covers every target and commission scenario with 100% calculation accuracy, cuts the calculation cycle by 50% and removes a manual error of about 0.3%.',
      vi: 'Tập đoàn Quân Mỹ (Hồ Nam) dùng mô-đun tính chỉ tiêu và hoa hồng: sau 2 tháng triển khai đã bao phủ mọi nghiệp vụ chỉ tiêu, hoa hồng với độ chính xác 100%, rút ngắn 50% chu kỳ tính toán và loại bỏ sai số thủ công khoảng 0,3%.',
      zh: '湖南君美集团使用目标提成计算模块，经过2个月适配，覆盖目标、提成全部业务场景，计算准确率达100%，计算周期缩短50%，并规避了约0.3%的人工计算误差。' },
  ],
};

/** Lark page: Spark's six support services (text of the original site's structure-img_01–06 cards). */
export const larkSupport: [string, string, string?][] = [
  ['Enterprise efficiency advisor', 'Identify organizational issues', 'Design efficiency improvement plans'],
  ['AI + human service', '24/7 online customer support'],
  ['Technical support', 'During business hours', '1:1 online support'],
  ['Help center', 'Employee self-service Q&A', 'Lower operating costs'],
  ['Consulting service', 'Organizational management upgrade consulting'],
  ['Migration service', 'A professional team with you all the way', 'Make full use of your existing digital infrastructure'],
];

export const img = (group: string, name: string) => `/images/site/${group}/${name}.webp`;

/**
 * Pictures with text baked in exist in several languages on the original site (see its JS bundle):
 * the default file is Chinese, a `_vn` copy sits in images/site/vn/. `both` = the `_vn` copy is in English
 * (Lark product shots), so English pages use it too; otherwise only Vietnamese pages do.
 */
const localized: Record<string, { vn: string; en?: string; both?: boolean }> = {
  // the original site's `_vn` copies of these three are only 380px wide (blurry), so EN/VI use sharp official Lark screenshots instead
  'lark/Lark-img_05': { vn: 'lark-official/all-in-one', both: true },
  'lark/Lark-img_06': { vn: 'lark-official/why-chat', both: true },
  'lark/Lark-img_07': { vn: 'lark-official/why-devices', both: true },
  'lark/lark-describe-bg': { vn: 'vn/lark-describe-bg_vn', both: true },
  'lark/system-bgc': { vn: 'vn/system-bgc_vn', both: true },
  // product diagrams: Chinese original on /zh, our own English and Vietnamese renders elsewhere (scripts/image-i18n.mjs)
  ...Object.fromEntries(['terminal_1', 'terminal_4', 'terminal_5', 'hr_3', 'hr_5', 'asset_5', 'code_1', 'evaluation_1', 'evaluation_2']
    .map((n) => [`products/${n}`, { vn: `i18n/${n}_vi`, en: `i18n/${n}_en` }])),
};
/** The picture in the page's language: Chinese → original file, Vietnamese → `vn`, English → `en` (or `vn` when that one is English). */
export function limg(group: string, name: string, lang: string) {
  const l = localized[`${group}/${name}`];
  const pick = !l ? undefined : lang === 'vi' ? l.vn : lang === 'en' ? (l.en ?? (l.both ? l.vn : undefined)) : undefined;
  if (pick) { const [g, n] = pick.split('/'); return img(g, n); }
  return img(group, name);
}
/** True when the picture is a full product screenshot (show whole, not cropped). */
export const isOfficial = (url: string) => url.includes('/lark-official/');
/** Customer case cards: one file per language. */
export const caseCard = (n: number, lang: string) =>
  lang === 'vi' ? img('vn', `custom_0${n}_vn`) : img('digitalization', `custom_0${n}_${lang === 'zh' ? 'zh' : 'en'}`);

/** Folder key and number of feature screenshots for each product on the original site. */
const shotKeys: Record<string, [string, number]> = {
  'terminal-management': ['terminal', 5], 'hr-system': ['hr', 5], 'erp-system': ['erp', 4], 'bi-system': ['bi', 3],
  'data-low-code': ['code', 5], 'instant-messaging': ['im', 6], 'fixed-assets': ['asset', 5], 'evaluation-system': ['evaluation', 3], 'senke-employment': ['job', 6],
};
export function productImages(slug: string, lang = 'en') {
  const [k, n] = shotKeys[slug];
  const order = slug === 'hr-system' ? [5, 2, 3, 4, 1] : Array.from({ length: n }, (_, i) => i + 1); // HR: match pictures to features
  return { banner: img('products', `${k}_banner`), shots: order.map((i) => limg('products', `${k}_${i}`, lang)) };
}
/** Best screenshot to represent each product on cards. */
export const productCover: Record<string, string> = {
  'terminal-management': img('products', 'terminal_1'), 'hr-system': img('products', 'hr_4'), 'erp-system': img('products', 'erp_2'),
  'bi-system': img('products', 'bi_2'), 'data-low-code': img('products', 'code_1'), 'instant-messaging': img('products', 'im_2'),
  'fixed-assets': img('products', 'asset_1'), 'evaluation-system': img('products', 'evaluation_1'), 'senke-employment': img('products', 'job_5'),
};
/** Product card picture in the page's language. */
export const cover = (slug: string, lang: string) => { const u = productCover[slug]; const n = u.split('/').pop()!.replace('.webp', ''); return limg('products', n, lang); };
