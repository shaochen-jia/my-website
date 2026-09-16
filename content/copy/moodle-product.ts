/** Moodle Agent — product landing page copy, both languages. */

export const productEn = {
  meta: {
    title: "Moodle Agent — collects your course material and reads it for you",
    description:
      "A free, open-source Windows agent for Monash students. Slides, worksheets, solutions and assignment briefs land in weekly folders on their own, lecture recordings become text, grades are logged as they post — and the whole folder is ready to paste into whichever AI you use. It never sees your password.",
    ogDescription:
      "Collects every file. Reads every lecture. Hands it to your AI. Free and open source, for Monash students.",
  },

  productName: "Moodle Agent",
  nav: { caseStudy: "Case study", github: "GitHub" },

  hero: {
    kicker: "For Monash students · Windows",
    title: ["Collects every file.", "Reads every lecture.", "Hands it to your AI."] as [string, string, string],
    lead: "It runs the weekly chore without you: material filed into the right week, recordings turned into text you can search, grades logged as they post. What you are left with is a folder you can paste straight into whichever model you already use.",
    windowTitle: "MoodleAgent — auto-sync",
  },

  /* The hero window replays a real run. `kind` drives the glyph and colour;
     file paths stay verbatim in both languages because they are what the app
     actually writes to disk. */
  syncLog: [
    ["dim", "waking up — scheduled run"],
    ["dim", "restoring saved session…"],
    ["ok", "signed in, no prompt needed"],
    ["dim", "FIT5163 — crawling sections"],
    ["add", "Week 08/Cryptanalysis.pdf"],
    ["add", "Week 08/Tutorial 8 solutions.pdf"],
    ["dim", "3 recordings found — reading captions"],
    ["add", "Week 08/Transcripts/Attacks.docx"],
    ["warn", "Zoom recording — no captions, named in note"],
    ["dim", "FIT5234 — new result posted"],
    ["add", "Grades — Applied 2 recorded"],
    ["dim", "writing week notes…"],
    ["ok", "done — 4 new files, 1 transcript"],
  ] as [string, string][],

  download: { label: "Download for Windows", sub: "Free and open source · 75 MB · nothing to install" },

  numbers: [
    ["0", "passwords the app ever sees"],
    ["3h", "between unattended runs"],
    ["8", "AI providers you can plug in"],
    ["$0", "to download and to run"],
  ] as [string, string][],

  features: {
    title: "It runs the whole chore, and hands you something a model can read.",
    items: [
      { title: "Runs without you", body: "Starts at login, wakes every few hours, stays out of the way. Nothing to remember, nothing to click — you only see it if your Monash login genuinely expired." },
      { title: "Collects what you missed", body: "Every unit, every nested section, every week. Solutions posted three days after class arrive on their own, and nothing is ever downloaded twice." },
      { title: "Reads every recording", body: "No video is downloaded — only its captions, written out as a document. A week of lectures becomes text you can search instead of scrub through." },
      { title: "Feeds your own AI", body: "Transcripts and notes ship as Word and plain text, so you can paste a week into any chatbot. Optional summaries use your own key, from any of eight providers." },
      { title: "Tracks your grades", body: "Results are recorded per unit as they post, so the same folder tells you what landed, what was said, and how you did." },
      { title: "Never sees your password", body: "Login happens in a real browser on Monash’s own page, with MFA. The app watches for success and keeps only the session." },
    ],
  },

  folders: {
    label: "What you end up with",
    title: "A folder that is always already correct.",
    body1: "Every unit gets the same shape: thirteen week folders, an Assignments folder with briefs and rubrics, and ",
    body2: " for anything that matched no week. Open it in week eight and week eight is there — slides, transcripts and all.",
    windowTitle: "Desktop / Monash 2026",
    madeForYou: "made for you",
  },

  shotsLabel: "The app",
  shots: [
    "One button, a live sync log, and per-unit file counts.",
    "Courses are found for you; ★ marks the ones you starred on Moodle.",
    "Week 00–12, Assignments and _Other, kept current.",
    "A weekly note: what landed, what was recorded, what is due.",
  ],

  transcripts: {
    label: "Recordings → text → your AI",
    title: "Half the lecture is said out loud.",
    body: "Slides only carry so much. Each recording is read into a document — no video downloaded, only the captions — so a week becomes something you can search, and something you can hand to a model.",
    note: "Which model is your call. Paste the transcript into whatever you already use, or add your own API key and let the agent summarise it for you. With no key, nothing is ever sent anywhere.",
    clipTitle: "Lecture 8 — Substitution ciphers",
    arrow: "captions → text → any model",
    docPath: "Week 08 / Transcripts / Substitution ciphers.docx",
    transcript:
      "So the key idea with a substitution cipher is that every letter maps to exactly one other letter, which means the frequency profile survives — and that is precisely what makes it breakable.",
  },

  trust: {
    label: "Your account, your model",
    title: "It never asks for your password.",
    body: "A real browser window opens on Monash’s own sign-in page. You type there, including MFA, exactly as you always would. The app waits for it to succeed and keeps the resulting session — never a credential.",
    items: [
      ["No server", "There isn’t one. Your files never leave your machine, because there is nowhere to send them."],
      ["No account", "You never sign up for anything. There is no user of this app except you."],
      ["Open source", "MIT licensed. Every line is on GitHub, including how the login is handled."],
      ["Your key, your model", "No key is bundled. Add one of eight providers if you want summaries; with none, nothing is sent to a model and the transcripts still land."],
    ] as [string, string][],
  },

  faq: {
    title: "Before you download",
    items: [
      ["Do I need an AI subscription?", "No. Collecting files, reading captions and logging grades all work with no key at all. A key only adds the optional summaries, and it is your key with your provider."],
      ["Windows only?", "Yes, for the ready-made download. The source runs on macOS and Linux with Python 3.10+, but those are not regularly tested."],
      ["Windows says “unknown publisher”.", "That is normal for free unsigned software — a code-signing certificate costs money this project does not have. Choose More info → Run anyway. The source is public if you would rather build it yourself."],
      ["Is this allowed?", "It downloads material from units you are enrolled in, through your own login, for your own study — the same files you could click one at a time."],
      ["Does it work at other universities?", "No. It is written against Monash’s Moodle, Panopto and single sign-on, including a course layout that is specific to Monash."],
      ["What does it cost to run?", "Nothing. The optional AI summaries use your own key if you add one, and on the default provider’s free tier a full semester stays inside the free allowance."],
    ] as [string, string][],
  },

  cta: {
    title: "Set it up once. Then stop thinking about it.",
    body: "Two screens of setup, and the rest of the semester collects, reads and files itself.",
    howBuilt: "How it was built",
    source: "Source",
  },
};

export type ProductCopy = typeof productEn;

export const productZh: ProductCopy = {
  meta: {
    title: "Moodle Agent — 替你收齐课程材料，并且把它读完",
    description:
      "一个面向莫纳什学生的免费开源 Windows agent。课件、习题、答案和作业说明自己落进按周划分的文件夹，课程录播变成文字，成绩一发布就被记下 —— 整个文件夹可以直接粘给你在用的任何 AI。它永远看不到你的密码。",
    ogDescription: "收齐每个文件，读完每节课，交给你的 AI。免费开源，为莫纳什学生而做。",
  },

  productName: "Moodle Agent",
  nav: { caseStudy: "案例研究", github: "GitHub" },

  hero: {
    kicker: "面向莫纳什学生 · Windows",
    title: ["收齐每个文件。", "读完每节课。", "交给你的 AI。"],
    lead: "它替你跑完每周那件杂事：材料归进正确的周，录播变成可以搜索的文字，成绩一出来就被记下。最后留给你的，是一个可以直接粘进你已经在用的那个模型里的文件夹。",
    windowTitle: "MoodleAgent — 自动同步",
  },

  syncLog: [
    ["dim", "唤醒 — 定时任务"],
    ["dim", "正在恢复已保存的会话…"],
    ["ok", "已登录，无需任何操作"],
    ["dim", "FIT5163 — 正在遍历板块"],
    ["add", "Week 08/Cryptanalysis.pdf"],
    ["add", "Week 08/Tutorial 8 solutions.pdf"],
    ["dim", "发现 3 份录播 — 正在读取字幕"],
    ["add", "Week 08/Transcripts/Attacks.docx"],
    ["warn", "Zoom 录播 — 无字幕，已写入当周说明"],
    ["dim", "FIT5234 — 有新成绩发布"],
    ["add", "成绩 — Applied 2 已记录"],
    ["dim", "正在写入每周说明…"],
    ["ok", "完成 — 4 个新文件，1 份文字稿"],
  ],

  download: { label: "下载 Windows 版", sub: "免费开源 · 75 MB · 无需安装" },

  numbers: [
    ["0", "应用见过的密码数量"],
    ["3h", "两次自动运行的间隔"],
    ["8", "可接入的 AI 服务商"],
    ["¥0", "下载与使用的花费"],
  ],

  features: {
    title: "它替你跑完整件事，并交给你一份模型读得懂的东西。",
    items: [
      { title: "解放双手", body: "开机登录即启动，每隔几小时自己醒一次，平时完全不打扰你。什么都不用记、什么都不用点 —— 只有当你的莫纳什登录真的过期时，你才会看到它。" },
      { title: "自动下载课件", body: "每门课、每个嵌套板块、每一周。课后第三天才发的答案会自己到位，而且任何东西都不会下两遍。" },
      { title: "自动读取字幕", body: "不下载视频 —— 只取字幕，并写成一份文档。一周的课变成可以搜索的文字，而不是需要拖着进度条去找。" },
      { title: "投喂给你自己的 AI", body: "文字稿和笔记以 Word 和纯文本交付，所以你可以把一整周直接粘进任何聊天工具。可选的摘要用你自己的密钥，八家服务商任选。" },
      { title: "成绩自动记录", body: "成绩一发布就按课程记下来，于是同一个文件夹会告诉你：这周来了什么、讲了什么、你考得怎么样。" },
      { title: "永远看不到你的密码", body: "登录发生在真实浏览器里、在莫纳什自己的页面上，多因素认证照走。应用只等待登录成功，并只保留会话。" },
    ],
  },

  folders: {
    label: "你最后得到的东西",
    title: "一个永远已经是对的文件夹。",
    body1: "每门课都是同一个形状：十三个周文件夹、一个装着作业说明和评分标准的 Assignments 文件夹，还有一个 ",
    body2: " 用来放没有匹配到任何一周的东西。第八周打开它，第八周的内容就在那里 —— 课件、文字稿，一样不少。",
    windowTitle: "Desktop / Monash 2026",
    madeForYou: "自动生成",
  },

  shotsLabel: "应用界面",
  shots: [
    "一个按钮、一份实时同步日志，以及每门课的文件数。",
    "课程会被自动找到；★ 标记你在 Moodle 上星标过的课。",
    "Week 00–12、Assignments 和 _Other，始终保持最新。",
    "每周的说明：这周来了什么、录了什么、要交什么。",
  ],

  transcripts: {
    label: "录播 → 文字 → 你的 AI",
    title: "一节课有一半是讲出来的。",
    body: "课件能承载的东西有限。每一份录播都会被读成一份文档 —— 不下载视频，只取字幕 —— 于是一周的课既变成可以搜索的东西，也变成可以直接交给模型的东西。",
    note: "用哪个模型由你决定。把文字稿粘进你已经在用的那个，或者填上自己的 API 密钥，让 agent 替你生成摘要。不填密钥，就不会有任何东西被发出去。",
    clipTitle: "第 8 讲 — 替换密码",
    arrow: "字幕 → 文字 → 任意模型",
    docPath: "Week 08 / Transcripts / Substitution ciphers.docx",
    transcript:
      "替换密码的核心思路是：每一个字母都恰好映射到另一个固定的字母，这意味着字母频率的分布被完整保留了下来 —— 而这恰恰就是它可以被破解的原因。",
  },

  trust: {
    label: "你的账号，你的模型",
    title: "它从不向你索要密码。",
    body: "一个真实的浏览器窗口会打开莫纳什自己的登录页。你在那里输入，包括多因素认证，和平常完全一样。应用只等它成功，然后保留由此产生的会话 —— 而不是凭据。",
    items: [
      ["没有服务器", "根本就没有。你的文件不会离开这台机器，因为压根没有可以发过去的地方。"],
      ["没有账号", "你不需要注册任何东西。这个应用除了你之外没有别的用户。"],
      ["完全开源", "MIT 协议。每一行代码都在 GitHub 上，包括登录是怎么处理的。"],
      ["你的密钥，你的模型", "工具里不内置任何密钥。想要摘要就填一个（八家服务商任选）；一个都不填，就不会有东西被发给模型，而文字稿照样到位。"],
    ],
  },

  faq: {
    title: "下载之前",
    items: [
      ["必须有 AI 订阅才能用吗？", "不需要。收集文件、读取字幕、记录成绩，一个密钥都不填也全都能用。密钥只多出可选的摘要功能，而且用的是你自己的密钥、你自己的服务商。"],
      ["只支持 Windows 吗？", "现成的安装包是的。源码在 Python 3.10+ 下可以跑在 macOS 和 Linux 上，但这两个平台没有被定期测试。"],
      ["Windows 提示「未知发布者」。", "对免费的未签名软件来说这很正常 —— 代码签名证书要花钱，这个项目没有这笔预算。选择「更多信息 → 仍要运行」。如果你更愿意自己编译，源码是公开的。"],
      ["这样做被允许吗？", "它下载的是你自己已选课程里的材料，用的是你自己的登录，供你自己学习 —— 和你一个一个点开下载的是同一批文件。"],
      ["其他大学能用吗？", "不能。它是针对莫纳什的 Moodle、Panopto 和单点登录写的，包括一套莫纳什特有的课程版式。"],
      ["用起来要花钱吗？", "不花钱。可选的 AI 摘要用的是你自己填的密钥；在默认服务商的免费额度下，跑完一整个学期也不会超出免费范围。"],
    ],
  },

  cta: {
    title: "设置一次，然后就别再想它了。",
    body: "两屏设置，剩下的一整个学期它自己收集、自己读完、自己归档。",
    howBuilt: "它是怎么做出来的",
    source: "源码",
  },
};
