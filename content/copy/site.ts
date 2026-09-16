/**
 * Chrome and home-page copy, in both languages.
 *
 * `en` is written first and `zh` is typed against it, so a key that exists in
 * one and not the other is a compile error rather than a blank space on the
 * live site. Tool names, stack names and numbers are deliberately *not*
 * translated — "Power Automate" is the name of a product, and a reader looking
 * for it on a CV wants to see it spelled the way the vendor spells it.
 */

export const siteEn = {
  /** What the toggle offers when you are on this language's pages. */
  toggle: { label: "中文", aria: "切换到中文 · Switch to Chinese" },

  name: "Shaochen Jia",

  nav: {
    about: "About",
    skills: "Skills",
    projects: "Projects",
    writing: "Writing",
    contact: "Contact",
  },

  foot: {
    rights: "All Rights Reserved",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
  },

  /** Case-study and article chrome. */
  chrome: {
    index: "Index",
    caseStudy: "Case Study",
  },

  meta: {
    title: "Shaochen Jia",
    description: "Business Analyst — portfolio of Shaochen Jia",
  },

  home: {
    kicker: "Business Analyst  ·  Melbourne",
    /** Two lines, the second set in italic. */
    display: ["Shaochen", "Jia"] as [string, string],
    lead: [
      "Translating messy enterprise systems into decisions people can act on.",
      "BA with a bias toward analysis before automation.",
    ] as [string, string],
    stats: [
      { n: "93%", l: "Time reduction" },
      { n: "500k+", l: "Records migrated" },
      { n: "3×", l: "BA placements" },
    ],
    scroll: "Scroll",

    aboutHead: ["Hi, I’m", "Shaochen."] as [string, string],
    aboutP1:
      "I’m a business analyst who cares about the work that happens before any tool gets opened. Understanding why a process fails, where requirements break down, and what stakeholders actually need — that’s where I spend most of my energy.",
    aboutP2:
      "I’ve worked across enterprise ERP rollouts, product teams, and architecture firms — always as the person connecting what the business wants with what can actually be built. Currently completing a Master of IT (Cyber Security) at Monash while looking for my next BA role.",

    eduLabel: "Education",
    edu: [
      {
        title: "Master of Cyber Security",
        sub: "In Progress",
        meta: "Monash University · Mar 2026 – Nov 2027",
      },
      {
        title: "Bachelor of Information Technology",
        sub: "Business Information Systems",
        meta: "Monash University · Feb 2023 – Nov 2025 · WAM: Distinction",
      },
    ] as [{ title: string; sub: string; meta: string }, { title: string; sub: string; meta: string }],

    locationLabel: "Location",
    location: "Melbourne, Australia",

    skillCategories: ["Analysis & Design", "Delivery & Testing", "Data & Automation"] as [
      string,
      string,
      string,
    ],

    contactTitle: "Let’s talk.",
    contactBody:
      "Open to BA roles, graduate programs, and interesting problems. Drop me a line — I reply promptly.",
  },
};

export type SiteCopy = typeof siteEn;

export const siteZh: SiteCopy = {
  toggle: { label: "EN", aria: "Switch to English · 切换到英文" },

  name: "贾少宸",

  nav: {
    about: "关于",
    skills: "能力",
    projects: "项目",
    /* The essays themselves are still English; the label is not, because the
       label belongs to this page's navigation rather than to their content. */
    writing: "文章",
    contact: "联系",
  },

  foot: {
    rights: "保留所有权利",
    email: "邮箱",
    linkedin: "领英",
    github: "GitHub",
  },

  chrome: {
    index: "首页",
    caseStudy: "案例研究",
  },

  meta: {
    title: "贾少宸",
    description: "商业分析师 — 贾少宸的个人作品集",
  },

  home: {
    kicker: "商业分析师  ·  墨尔本",
    display: ["贾", "少宸"],
    lead: [
      "把混乱的企业系统，翻译成可以直接拿去行动的决策。",
      "一个坚持先做分析、再谈自动化的商业分析师。",
    ],
    stats: [
      { n: "93%", l: "耗时下降" },
      { n: "500k+", l: "迁移数据" },
      { n: "3×", l: "BA 岗位经历" },
    ],
    scroll: "向下滚动",

    aboutHead: ["你好，我是", "少宸。"],
    aboutP1:
      "我是一名商业分析师，真正在意的是打开任何工具之前的那部分工作。一个流程为什么会失效、需求从哪一步开始走样、干系人真正需要的到底是什么 —— 我的精力大多花在这里。",
    aboutP2:
      "我做过企业 ERP 上线、产品团队和建筑事务所的项目，扮演的始终是把业务想要的东西、和真正能被做出来的东西连起来的那个人。目前在莫纳什大学攻读信息技术硕士（网络安全方向），同时在找下一份 BA 的工作。",

    eduLabel: "教育经历",
    edu: [
      {
        title: "网络安全硕士",
        sub: "在读",
        meta: "莫纳什大学 · 2026年3月 – 2027年11月",
      },
      {
        title: "信息技术学士",
        sub: "商业信息系统方向",
        meta: "莫纳什大学 · 2023年2月 – 2025年11月 · WAM：Distinction",
      },
    ],

    locationLabel: "所在地",
    location: "澳大利亚，墨尔本",

    skillCategories: ["分析与设计", "交付与测试", "数据与自动化"],

    contactTitle: "聊一聊。",
    contactBody:
      "欢迎 BA 岗位、毕业生项目，以及任何有意思的问题。给我发封邮件 —— 我回复很快。",
  },
};
