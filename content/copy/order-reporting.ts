/** Order Reporting Automation — case-study copy, both languages. */

export const orderEn = {
  meta: {
    title: "Order Reporting Automation — Shaochen Jia",
    description:
      "A reporting task that depended on staff who understood how four enterprise tables connected — rebuilt so anyone can produce the same report from a single order number.",
  },

  headerRight: "Global Enterprise · 2025–2026",

  sections: [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem" },
    { id: "process", label: "Process" },
    { id: "data-design", label: "Data Design" },
    { id: "architecture", label: "Architecture" },
    { id: "governance", label: "Governance" },
    { id: "results", label: "Results" },
    { id: "learnings", label: "Learnings" },
  ],

  hero: {
    kicker: "Business Analyst Intern — Global Fortune 500 Enterprise — Dec 2025 → Feb 2026",
    title: "Order Reporting",
    italic: "Automation System",
    lead: "A reporting task that depended on staff who understood how four enterprise tables connected — rebuilt so that anyone can produce the same report from a single order number, in about thirty seconds.",
    ndaLabel: "NDA notice",
    nda: "To comply with non-disclosure obligations, all corporate entities, internal ERP schemas and system identifiers have been generalised and anonymised. The methodologies, architectures and performance outcomes remain fully representative of the actual engagement.",
  },

  problem: {
    mark: "Problem",
    title: "Knowledge locked\ninside people,\nnot systems.",
    body: "Generating a single customer order report required staff to navigate across multiple related Dataverse tables by hand. Although foreign-key relationships existed in the system, users still had to open each record, trace the relationships, and copy data into Excel one field at a time.",
    note: "The process was slow, inconsistent, and entirely dependent on experienced staff who understood how the underlying data connected. When those staff were unavailable, reporting stopped. The challenge was never generating the report — it was making complex enterprise data understandable without requiring users to understand the database structure themselves.",
    facts: [
      { term: "Fragmented data", desc: "Related records spread across four Dataverse tables — no unified view." },
      { term: "Manual FK resolution", desc: "Users mentally traced PK/FK links between the master sales table and three transactional sub-tables." },
      { term: "Undocumented logic", desc: "Business rules — coalesce fallbacks, field mappings, country codes — lived only in experienced staff." },
      { term: "Repetitive Excel work", desc: "Final report assembly done by hand, every single time." },
    ],
  },

  process: {
    mark: "Process",
    title: "As-Is → To-Be",
    body: "The same report, before and after. What changed is not the number of steps but who performs them, and how much a person has to know before they can start.",
    ratioLabel: "Time to produce one report — drawn to scale",
    ratio: [
      { label: "Manual process", display: "5 min" },
      { label: "Automated flow", display: "~30 s" },
    ] as [{ label: string; display: string }, { label: string; display: string }],
    ratioNote:
      "Ten to one. The bar is the value, so a tenth of the length means a tenth of the time — a 93% reduction.",
    before: {
      head: "As-is · manual",
      foot: "Avg 5+ minutes · inconsistent output · knowledge-dependent",
      steps: [
        "Search Dataverse manually",
        "Open related record",
        "Navigate another table",
        "Copy field by field",
        "Assemble in Excel",
        "Customer report",
      ],
    },
    after: {
      head: "To-be · automated",
      foot: "Avg ~30 seconds · consistent output · no expertise needed",
      steps: [
        "Order number input",
        "Power Automate triggered",
        "Dataverse PK/FK resolved",
        "Business rules applied",
        "Office Script formats",
        "Customer report",
      ],
    },
  },

  dataDesign: {
    mark: "Data Design",
    title: "Abstracting database\ncomplexity from\nthe user",
    body: "Behind a single order number sat records spread across four Dataverse tables — an enterprise master sales table plus three transactional sub-tables for shipping, localisation and billing — connected by PK/FK relationships with multi-table coalesce fallback logic.",
    note: "The resolution order checks the shipping sub-table first, falls back to billing, then to the master table — handling fields that exist only in specific sub-tables. Additional encoding covers shipping destination codes, foreign trade name truncation, and agency versus end-user name fallback.",
    rules: ["510 → USA  ·  520 → UK", "truncate at “ for ”", "agency name → end-user fallback"],
    beforeLabel: "Manual — before",
    afterLabel: "Automated — after",
    tables: ["Shipping", "Billing", "Localisation", "Master Sales"],
    byHand: "opened by hand",
    resolved: "resolved by PK/FK",
    input: "order number  →  one input",
    coalesce: "coalesce",
    output: "Customer report",
  },

  architecture: {
    mark: "Architecture",
    title: "How one report\ngets built",
    body: "Six stages, one of which the user touches. Everything the experienced staff used to hold in their heads is encoded between stages two and four.",
    steps: [
      { title: "User input", desc: "A single order number — the only thing the user ever touches." },
      { title: "Relationship resolution", desc: "Power Automate queries Dataverse using the existing PK/FK structure to fetch all related records automatically." },
      { title: "Business rule application", desc: "Coalesce logic, country code mapping, name truncation and agency/end-user fallback, all encoded in the flow." },
      { title: "Data aggregation", desc: "Records from all four tables merged into a single unified structure." },
      { title: "Template instantiation", desc: "The master template is copied into a new transaction-specific file, protecting the original." },
      { title: "Frozen report output", desc: "Office Script runs formatting rules, locks the output, and delivers a standalone customer-ready report." },
    ],
  },

  governance: {
    mark: "Governance",
    title: "Template isolation\nas a design\nprinciple",
    body: "Rather than writing data straight into a shared master template — which risks corruption or accidental modification — the solution copies the master for each run, injects data into the copy, runs the Office Script, and freezes the result as a standalone file.",
    note: "Separating configuration from runtime data is a standard principle in maintainable enterprise systems. It ensures the master can never be corrupted by an individual report run, and every output is independently auditable.",
    steps: [
      { title: "Template.xlsx", desc: "Master — never modified by a report run." },
      { title: "Template_[OrderID].xlsx", desc: "A per-transaction instance, copied fresh each time." },
      { title: "Frozen_[OrderID].xlsx", desc: "Standalone read-only output, independently auditable." },
    ],
  },

  results: {
    mark: "Results",
    spreadLabel: "Reduction in report generation time — five minutes down to about thirty seconds",
    spreadNote: "across a dataset of 500,000+ historical records from eight global factories",
    figures: [
      { value: "1", label: "User action to generate a report", note: "a single order number" },
      { value: "0", label: "Manual data queries needed", note: "lookup fully automated" },
      { value: "4", label: "Tables resolved automatically", note: "master + three sub-tables" },
    ],
    deliverablesLabel: "Deliverables",
    deliverables: [
      "Business problem analysis",
      "As-Is & To-Be process mapping",
      "Root cause analysis",
      "Data relationship design",
      "Solution architecture",
      "Power Automate workflow",
      "Governance design",
      "Office Script + Excel output",
    ],
  },

  learnings: {
    mark: "Learnings",
    lead: "What the engagement actually taught me, as opposed to what it shipped.",
    items: [
      { title: "Analysis before automation", body: "The right process came from understanding why the manual process existed and what it was trying to achieve — not from jumping to a technical solution." },
      { title: "Remove decisions, not just clicks", body: "The best automation shifts cognitive burden from the user to the system. Users no longer needed to understand how the data connected." },
      { title: "Reliable data, reliable output", body: "Correctly resolving PK/FK relationships across all four tables was the foundational design decision. Everything downstream depended on it." },
      { title: "Maintainability over complexity", body: "Separating the template from runtime data was a deliberate governance choice that makes the system auditable, recoverable, and safe to iterate on." },
    ],
  },
};

export type OrderCopy = typeof orderEn;

export const orderZh: OrderCopy = {
  meta: {
    title: "订单报表自动化 — 贾少宸",
    description:
      "一项原本只有「知道四张企业表怎么连起来」的老员工才做得了的报表工作 —— 被重建成任何人输入一个订单号就能完成。",
  },

  headerRight: "全球企业 · 2025–2026",

  sections: [
    { id: "overview", label: "概览" },
    { id: "problem", label: "问题" },
    { id: "process", label: "流程" },
    { id: "data-design", label: "数据设计" },
    { id: "architecture", label: "架构" },
    { id: "governance", label: "治理" },
    { id: "results", label: "结果" },
    { id: "learnings", label: "收获" },
  ],

  hero: {
    kicker: "商业分析实习生 — 全球财富 500 强企业 — 2025年12月 → 2026年2月",
    title: "订单报表",
    italic: "自动化系统",
    lead: "一项原本依赖「知道那四张企业表怎么连起来」的老员工才能完成的报表工作 —— 被重建成任何人只输入一个订单号、约三十秒就能产出同样的报表。",
    ndaLabel: "保密声明",
    nda: "为遵守保密义务，文中所有企业实体、内部 ERP 表结构与系统标识均已做泛化与匿名处理。方法论、架构设计与性能结果，与真实项目完全一致。",
  },

  problem: {
    mark: "问题",
    title: "知识锁在人身上，\n而不在系统里。",
    body: "生成一份客户订单报表，员工需要手动在多张相互关联的 Dataverse 表之间来回翻找。系统里明明存在外键关系，用户却仍要逐条打开记录、自己顺着关系追下去，再一个字段一个字段地复制进 Excel。",
    note: "这个流程慢、不一致，而且完全依赖那些清楚底层数据如何关联的资深员工。这些人一旦不在，报表就停摆。真正的难点从来不是「把报表做出来」，而是让复杂的企业数据变得可理解 —— 且不要求用户自己去理解数据库结构。",
    facts: [
      { term: "数据割裂", desc: "关联记录散落在四张 Dataverse 表中，没有统一视图。" },
      { term: "人工解析外键", desc: "用户要在脑子里追踪主销售表与三张交易子表之间的主外键关系。" },
      { term: "未被记录的逻辑", desc: "取值回退、字段映射、国家代码等业务规则，只存在于资深员工的经验里。" },
      { term: "重复的 Excel 工作", desc: "最终报表的拼装每一次都靠手工完成。" },
    ],
  },

  process: {
    mark: "流程",
    title: "现状 → 目标",
    body: "同一份报表的前后对比。真正改变的不是步骤数量，而是这些步骤由谁来执行、以及一个人在开始之前必须先懂多少东西。",
    ratioLabel: "生成一份报表所需时间 —— 按真实比例绘制",
    ratio: [
      { label: "人工流程", display: "5 分钟" },
      { label: "自动化流程", display: "约 30 秒" },
    ],
    ratioNote:
      "十比一。条形的长度就是数值本身，所以十分之一的长度就是十分之一的时间 —— 下降 93%。",
    before: {
      head: "现状 · 人工",
      foot: "平均 5 分钟以上 · 产出不一致 · 依赖个人经验",
      steps: [
        "手动检索 Dataverse",
        "打开关联记录",
        "跳转到另一张表",
        "逐字段复制",
        "在 Excel 中拼装",
        "客户报表",
      ],
    },
    after: {
      head: "目标 · 自动化",
      foot: "平均约 30 秒 · 产出一致 · 无需专业经验",
      steps: [
        "输入订单号",
        "触发 Power Automate",
        "解析 Dataverse 主外键",
        "应用业务规则",
        "Office Script 排版",
        "客户报表",
      ],
    },
  },

  dataDesign: {
    mark: "数据设计",
    title: "把数据库的复杂度\n从用户面前\n抽走",
    body: "一个订单号背后，是分散在四张 Dataverse 表里的记录 —— 一张企业主销售表，加上物流、本地化、账务三张交易子表 —— 由主外键关系连接，并带有跨表的取值回退逻辑。",
    note: "解析顺序先查物流子表，回退到账务表，再回退到主表 —— 以此处理那些只存在于特定子表里的字段。此外还编码了发运目的地代码、外贸名称截断，以及代理商名与最终用户名之间的回退规则。",
    rules: ["510 → 美国  ·  520 → 英国", "在 “ for ” 处截断", "代理商名称 → 回退到最终用户"],
    beforeLabel: "人工 — 之前",
    afterLabel: "自动化 — 之后",
    tables: ["物流子表", "账务子表", "本地化子表", "主销售表"],
    byHand: "手动逐一打开",
    resolved: "由主外键自动解析",
    input: "订单号  →  唯一输入",
    coalesce: "取值回退",
    output: "客户报表",
  },

  architecture: {
    mark: "架构",
    title: "一份报表\n是怎么生成的",
    body: "六个阶段，用户只碰其中一个。过去资深员工装在脑子里的全部知识，都被编码进了第二到第四阶段。",
    steps: [
      { title: "用户输入", desc: "一个订单号 —— 用户全程唯一需要接触的东西。" },
      { title: "关系解析", desc: "Power Automate 利用已有的主外键结构查询 Dataverse，自动取回全部关联记录。" },
      { title: "业务规则应用", desc: "取值回退、国家代码映射、名称截断、代理商与最终用户回退，全部编码在流程中。" },
      { title: "数据聚合", desc: "四张表的记录合并为一个统一结构。" },
      { title: "模板实例化", desc: "主模板被复制成一份针对该笔交易的新文件，原件受到保护。" },
      { title: "冻结输出", desc: "Office Script 执行排版规则、锁定输出，交付一份可直接给客户的独立报表。" },
    ],
  },

  governance: {
    mark: "治理",
    title: "把模板隔离\n当作一条\n设计原则",
    body: "方案没有把数据直接写进共享的主模板（那样有被污染或被误改的风险），而是每次运行都复制一份主模板，把数据注入副本，运行 Office Script，再把结果冻结成一个独立文件。",
    note: "把配置与运行时数据分离，是可维护企业系统的标准原则。它保证主模板永远不会被某一次报表运行破坏，而每一份产出都可以被独立审计。",
    steps: [
      { title: "Template.xlsx", desc: "主模板 —— 任何一次报表运行都不会修改它。" },
      { title: "Template_[OrderID].xlsx", desc: "按交易生成的实例，每次都重新复制。" },
      { title: "Frozen_[OrderID].xlsx", desc: "独立的只读产出，可被单独审计。" },
    ],
  },

  results: {
    mark: "结果",
    spreadLabel: "报表生成耗时下降 —— 从五分钟降到约三十秒",
    spreadNote: "基于来自八家全球工厂的 500,000+ 条历史记录",
    figures: [
      { value: "1", label: "生成一份报表所需的用户操作", note: "一个订单号" },
      { value: "0", label: "需要人工执行的数据查询", note: "查数已完全自动化" },
      { value: "4", label: "被自动解析的数据表", note: "主表 + 三张子表" },
    ],
    deliverablesLabel: "交付物",
    deliverables: [
      "业务问题分析",
      "现状与目标流程建模",
      "根因分析",
      "数据关系设计",
      "解决方案架构",
      "Power Automate 工作流",
      "治理方案设计",
      "Office Script + Excel 产出",
    ],
  },

  learnings: {
    mark: "收获",
    lead: "这个项目真正教会我的东西 —— 而不是它交付了什么。",
    items: [
      { title: "先分析，再自动化", body: "正确的流程来自于弄清楚人工流程为什么存在、它想达成什么 —— 而不是一上来就跳到技术方案。" },
      { title: "去掉的是判断，不只是点击", body: "好的自动化把认知负担从用户转移到系统。用户不再需要理解数据之间是怎么连起来的。" },
      { title: "数据可靠，产出才可靠", body: "正确解析四张表之间的主外键关系，是整个方案最底层的设计决策。下游的一切都建立在它之上。" },
      { title: "可维护性高于复杂度", body: "把模板与运行时数据分离是一个刻意的治理选择，它让系统可审计、可恢复，也可以放心地持续迭代。" },
    ],
  },
};
