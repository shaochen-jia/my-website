/** Moodle Agent — case-study copy, both languages. */

export const moodleCaseEn = {
  meta: {
    title: "Moodle Agent — Shaochen Jia",
    description:
      "An agent that runs the weekly course-material chore end to end: every file collected into weekly folders, every lecture recording turned into text, and the result handed to whichever model you point it at.",
  },

  headerRight: "Open Source · 2026",
  cta: "Get the app",

  sections: [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem" },
    { id: "discovery", label: "Discovery" },
    { id: "recordings", label: "Recordings" },
    { id: "ai", label: "AI Workflow" },
    { id: "product", label: "Product" },
    { id: "security", label: "Security" },
    { id: "results", label: "Results" },
    { id: "learnings", label: "Learnings" },
  ],

  hero: {
    kicker: "Independent product — design, build & release — Jul 2026 →",
    title: "Moodle",
    italic: "Agent",
    lead: "An agent that runs the whole weekly chore unattended: every slide, worksheet and assignment brief filed into the right week, every lecture recording read into text, and results logged as they post — so what is waiting for you is a folder a language model can actually work from.",
  },

  problem: {
    mark: "Problem",
    title: "Course material\narrives late, and\nnever in one place.",
    body: "Every unit publishes files across a dozen nested sections, and rarely all at once — slides before class, worksheets during the week, solutions days later. Keeping a clean local copy means revisiting every unit, every week, and remembering what was already downloaded.",
    note: "Existing browser extensions only shortened the clicking: the student still had to open each course page and decide what to grab. The real problem was never download speed — it was that the task depended on a person remembering to do it at all, and that half of each lecture was locked inside a video nothing could read.",
    facts: [
      { term: "Staggered publishing", desc: "Solutions and extra reading appear days after the lecture — one pass over a unit is never enough." },
      { term: "Deeply nested structure", desc: "Weeks are sub-sections of a parent section, each holding further sub-sections; nothing sits on the course home page." },
      { term: "Authentication friction", desc: "Any automation has to survive single sign-on and multi-factor authentication without ever holding a password." },
      { term: "Unreadable by machine", desc: "The richest material is spoken, inside a recording — useless to any tool until it becomes text." },
    ],
  },

  discovery: {
    mark: "Discovery",
    title: "Reading the system\nbefore automating it",
    body1: "The first crawler returned nothing. The course home page carries no file links at all: this Moodle runs a custom format where weeks are sub-sections of a",
    bodyEm: " Learning ",
    body2: "section, and each week holds further sub-sections that actually contain the material.",
    note: "Mapping it meant fetching real pages and reading the markup. The crawler now walks section links breadth-first, builds a parent tree, and lets a child inherit its parent’s week. Course discovery uses the same AJAX endpoint the Moodle dashboard calls — which also exposes which courses the student has starred, so the tool offers a list instead of asking anyone to copy an ID.",
    assumedLabel: "Assumed — flat",
    actualLabel: "Actual — nested",
    assumed: ["course/view.php", "Week 1", "Week 2"],
    assumedFoot: "0 files found",
    actual: ["course/view.php", "section 3 · Learning", "section 7 · Week 1", "Own-time / Real-time / Wrap-up", "section 11 · Week 2"],
    actualFoot: "Section numbers are not sequential. Children inherit their parent’s week.",
  },

  recordings: {
    mark: "Recordings",
    title: "Turning the spoken\nhalf into text",
    body: "Slides are only half of what a lecture contains; the rest is said out loud. Each recording is read into a document — no video is ever downloaded, only its captions — which is the step that makes everything downstream possible.",
    note1: "The hard part was never the download. Staff publish recordings four different ways and all four are in use, so anything handling only the obvious one silently missed the rest. Panopto then authorises each recording",
    noteEm: " separately ",
    note2: "— a recording whose viewer was never opened reports no captions at all rather than an error. That single behaviour is why videos labelled “with subtitles” were being reported as having none.",
    waysLabel: "Four ways one recording arrives",
    ways: [
      "A link on the section page",
      "A bare URL typed into the page text",
      "An iframe embedded inside a page",
      "A page or url activity wrapping one of the above",
    ],
    skipLabel: "When it can’t — say why",
    skips: [
      { term: "No captions", desc: "Named in the week note, so you know it exists." },
      { term: "Rate-limited", desc: "Will retry on a later sync." },
      { term: "Needs sign-in", desc: "Asks for one extra sign-on, once." },
      { term: "Queued", desc: "Held back deliberately to stay under the limit." },
    ],
  },

  ai: {
    mark: "AI Workflow",
    title: "The output is\nsomething a model\ncan read",
    body: "A transcript is not the end of the job — it is the input to whatever the student actually wants to do: ask about a concept, build a revision sheet, find where a topic was covered. The agent’s real product is a week of material already in a form you can paste into a model.",
    note: "Which model is deliberately not the tool’s decision. Summaries are off until you supply a key, any of eight providers is accepted, and with no key the pipeline still runs — you simply get the transcripts instead of the summaries. Nobody’s key is bundled, so nobody pays for anybody else’s usage, and a student who wants no model involved keeps a tool that works.",
    stepsLabel: "The loop, end to end",
    steps: [
      { title: "Collect", desc: "Every nested section crawled; only what is new is fetched." },
      { title: "Read", desc: "Each recording’s captions pulled and written out as a document." },
      { title: "Summarise — optional", desc: "Your key, your provider, your call. Off by default." },
      { title: "Hand over", desc: "A week folder of plain text and Word files, ready to paste into any model." },
    ],
    byokLabel: "Whose model, whose bill",
    byok: [
      { term: "Bring your own key", desc: "Eight providers accepted; nothing is bundled and nothing is resold." },
      { term: "Off by default", desc: "With no key configured, not a byte is sent to any model." },
      { term: "Degrades, never breaks", desc: "No key means no summaries — the transcripts still land." },
      { term: "Formats people paste", desc: "Word and plain text, because that is what chat tools accept." },
    ],
  },

  product: {
    mark: "Product",
    title: "Two screens,\nthen never again",
    body: "Distribution was treated as part of the design, not an afterthought. The whole product is a single 75 MB file: no runtime to install, no admin rights, no command line. Setup asks two questions and shows a tick-list of courses it found by itself; afterwards the window exists only to answer “is it working?” Everything else — collecting, reading, logging results — happens while nobody is watching.",
    before: {
      head: "As-is · manual",
      foot: "Weekly, per unit · easy to forget · lectures stay unreadable",
      steps: ["Remember to check Moodle", "Log in, open each unit", "Expand every week section", "Compare against local folder", "Download the new files", "Scrub a 47-minute video"],
    },
    after: {
      head: "To-be · agentic",
      foot: "Every 3 hours · nothing to remember · material arrives machine-readable",
      steps: ["App wakes on its own", "Session restored silently", "Every section crawled", "Manifest diffed", "Recordings read into text", "Filed, logged, ready for a model"],
    },
    shots: [
      "Dashboard — one button, a live sync log, and per-unit file counts.",
      "Setup — courses are discovered automatically; ★ marks units starred on Moodle.",
      "Every unit gets Week 00–12, Assignments and _Other, kept current.",
      "Assignment briefs and rubrics, one folder each, plus a generated index.",
    ],
  },

  security: {
    mark: "Security",
    title: "Never hold what\nyou don't need\nto hold",
    body: "Asking students for their university password would have made the tool trivial to build and impossible to trust. Instead the login runs where it belongs: a real browser window on the institution’s own sign-on page, complete with multi-factor authentication. The application never sees a credential.",
    note: "What it does keep is the resulting session, stored locally outside the project directory so it can never be committed or synced to the cloud. Nothing leaves the machine unless you explicitly configure a model key — no server, no telemetry, no account. Console output prints paths relative to the download folder, so a shared screenshot never leaks a username.",
    steps: [
      { title: "University SSO + MFA", desc: "Runs in a real browser — the user types, the app only watches for completion." },
      { title: "Session cookies", desc: "Stored locally, outside the repo and outside cloud-synced folders." },
      { title: "Silent headless sync", desc: "Re-injected on the next run. No window, no password, no server." },
      { title: "Model calls are opt-in", desc: "The only outbound traffic beyond Moodle is one you switched on with your own key." },
    ],
  },

  results: {
    mark: "Results",
    spreadLabel: "Passwords stored or transmitted — login never leaves university SSO",
    spreadNote: "and zero duplicate downloads across runs, on a manifest-tracked incremental sync",
    figuresA: [
      { value: "4", label: "Ways a recording gets found", note: "link · bare URL · iframe · wrapper activity" },
      { value: "3h", label: "Unattended sync interval", note: "plus one run at every logon" },
      { value: "13", label: "Week folders per unit", note: "plus Assignments and _Other" },
    ],
    figuresB: [
      { value: "8", label: "AI providers you can plug in", note: "your key — and it runs fine with none" },
      { value: "1", label: "File to download, nothing to install", note: "no Python, no admin rights" },
      { value: "2", label: "Documentation languages", note: "English and Simplified Chinese" },
    ],
    deliverablesLabel: "Deliverables",
    deliverables: [
      "Course-structure reverse engineering",
      "Breadth-first section crawler",
      "SSO session persistence",
      "Incremental manifest sync",
      "Assignment & assessment capture",
      "Grade tracking, per unit",
      "Desktop GUI — setup and dashboard",
      "Background auto-sync service",
      "Panopto & YouTube transcript pipeline",
      "Multi-provider AI layer, bring-your-own-key",
      "Weekly summary notes, per unit",
      "Word and plain-text document output",
    ],
    repoLink: "Source code and releases",
  },

  learnings: {
    mark: "Learnings",
    lead: "What the project actually taught me, as opposed to what it shipped.",
    items: [
      { title: "Remove the task, not the clicks", body: "Faster downloading still leaves a chore with the student. Only running unattended solves the problem the chore represents — that was a product decision, not a technical one." },
      { title: "The useful output is machine-readable", body: "Filing a video changes nothing; reading it into text changes what the student can do next. The transcript, not the download, is what made an AI workflow possible at all." },
      { title: "Read the system first", body: "The initial crawler failed because I automated an assumed structure. Fetching the real markup and mapping how weeks nest is what made everything downstream possible." },
      { title: "Let the user own the model", body: "Bundling a key would have meant paying for strangers’ usage and choosing their provider for them. Bring-your-own-key costs a settings screen and removes both problems." },
      { title: "Trust is a design constraint", body: "Keeping credentials out of the tool made it harder to build and is the reason it can be handed to a stranger. Security decided the architecture, not the other way round." },
      { title: "Silent skipping hides bugs", body: "Recordings that failed were quietly passed over, so a whole class of breakage stayed invisible for weeks. Every skip now reports a reason and says whether it is final or will be retried — which is how several of them were found at all." },
    ],
  },
};

export type MoodleCaseCopy = typeof moodleCaseEn;

export const moodleCaseZh: MoodleCaseCopy = {
  meta: {
    title: "Moodle Agent — 贾少宸",
    description:
      "一个把每周课程材料这件杂事从头跑到尾的 agent：文件自动收进按周划分的文件夹，录播自动读成文字，最后交给你指定的那个模型。",
  },

  headerRight: "开源项目 · 2026",
  cta: "获取应用",

  sections: [
    { id: "overview", label: "概览" },
    { id: "problem", label: "问题" },
    { id: "discovery", label: "调研" },
    { id: "recordings", label: "录播" },
    { id: "ai", label: "AI 工作流" },
    { id: "product", label: "产品" },
    { id: "security", label: "安全" },
    { id: "results", label: "结果" },
    { id: "learnings", label: "收获" },
  ],

  hero: {
    kicker: "独立产品 — 设计、开发与发布 — 2026年7月 →",
    title: "Moodle",
    italic: "Agent",
    lead: "一个无人值守跑完整件事的 agent：每一份课件、习题和作业说明被归进正确的周，每一节录播被读成文字，成绩一发布就被记下 —— 于是等着你的，是一个语言模型可以直接拿来干活的文件夹。",
  },

  problem: {
    mark: "问题",
    title: "课程材料总是\n来得晚，而且\n从不集中在一处。",
    body: "每门课都把文件发布在十几个层层嵌套的板块里，而且很少一次性发完 —— 课件在上课前、习题在本周内、答案在几天之后。想在本地保留一份干净的副本，就意味着每周重新点开每门课，还得记住哪些已经下过了。",
    note: "现有的浏览器插件只是把点击变少了：学生仍然要打开每一个课程页面，自己决定抓哪些东西。真正的问题从来不是下载速度 —— 而是这件事必须靠人记得去做，而且每节课有一半内容被锁在一段没有任何工具读得了的视频里。",
    facts: [
      { term: "分批发布", desc: "答案和补充材料在课后几天才出现 —— 一门课只扫一遍永远不够。" },
      { term: "深度嵌套的结构", desc: "「周」是某个父板块下的子板块，其下还有更深的子板块；课程主页上什么都没有。" },
      { term: "认证摩擦", desc: "任何自动化都必须扛住单点登录和多因素认证，同时绝不持有密码。" },
      { term: "机器读不了", desc: "最有价值的内容是讲出来的，藏在录播里 —— 在它变成文字之前，对任何工具都没用。" },
    ],
  },

  discovery: {
    mark: "调研",
    title: "先读懂系统，\n再去自动化它",
    body1: "第一版爬虫什么也没抓到。课程主页上根本没有文件链接：这套 Moodle 用的是自定义版式，「周」是",
    bodyEm: " Learning ",
    body2: "板块下的子板块，而每一周下面还有更深的子板块，材料真正放在那里。",
    note: "把结构摸清楚，靠的是真的去抓页面、读 HTML。现在的爬虫按广度优先遍历板块链接，构建父子树，让子节点继承父节点的周次。课程发现则复用了 Moodle 面板自己调用的那个 AJAX 接口 —— 它顺便还暴露了学生标星了哪些课，所以工具可以直接列出清单，而不是让人去复制课程 ID。",
    assumedLabel: "假设中 — 扁平",
    actualLabel: "实际上 — 嵌套",
    assumed: ["course/view.php", "Week 1", "Week 2"],
    assumedFoot: "抓到 0 个文件",
    actual: ["course/view.php", "section 3 · Learning", "section 7 · Week 1", "Own-time / Real-time / Wrap-up", "section 11 · Week 2"],
    actualFoot: "板块编号并不连续。子节点继承父节点的周次。",
  },

  recordings: {
    mark: "录播",
    title: "把讲出来的那一半\n变成文字",
    body: "课件只承载了一节课的一半，剩下的一半是讲出来的。每一份录播都会被读成一份文档 —— 全程不下载视频，只取它的字幕 —— 而正是这一步，让后面所有事情成为可能。",
    note1: "难点从来不是下载。老师发布录播有四种不同方式，而且四种都有人在用，所以只处理最显眼那一种的程序，会悄无声息地漏掉其余三种。Panopto 还会对每一份录播",
    noteEm: " 单独 ",
    note2: "授权 —— 一份从未被打开过播放器的录播，会报告「没有字幕」，而不是报错。正是这一个行为，导致那些明明标着「含字幕」的视频被判定成没有字幕。",
    waysLabel: "一份录播出现的四种方式",
    ways: [
      "板块页面上的一个链接",
      "直接写在页面正文里的裸 URL",
      "嵌在页面中的 iframe",
      "包着以上任意一种的 page 或 url 活动",
    ],
    skipLabel: "抓不到的时候 —— 说明原因",
    skips: [
      { term: "没有字幕", desc: "会写进当周的说明里，让你知道它存在。" },
      { term: "被限流", desc: "会在之后的同步中重试。" },
      { term: "需要登录", desc: "只多要一次登录，且只要一次。" },
      { term: "已排队", desc: "刻意押后，以免超出接口限制。" },
    ],
  },

  ai: {
    mark: "AI 工作流",
    title: "产出的东西，\n是模型\n读得懂的",
    body: "一份文字稿不是终点，而是学生真正想做的那件事的输入：问一个概念、拼一份复习提纲、找某个知识点讲在哪儿。这个 agent 真正的产物，是一整周已经处理成「可以直接粘给模型」的材料。",
    note: "用哪个模型，刻意不由工具替你决定。不填密钥就不生成摘要，八家服务商任选，而且不填密钥整条管线照样跑 —— 你拿到的只是文字稿而不是摘要。工具里不内置任何人的密钥，所以没人替别人付账；而一个完全不想让模型介入的学生，手上仍然是一个能用的工具。",
    stepsLabel: "完整的一圈",
    steps: [
      { title: "收集", desc: "遍历每一个嵌套板块；只抓新增的部分。" },
      { title: "读取", desc: "取出每份录播的字幕，写成一份文档。" },
      { title: "摘要 — 可选", desc: "你的密钥、你的服务商、你说了算。默认关闭。" },
      { title: "交付", desc: "一个装着纯文本和 Word 文件的周文件夹，可以直接粘进任何模型。" },
    ],
    byokLabel: "谁的模型，谁的账单",
    byok: [
      { term: "自带密钥", desc: "支持八家服务商；不内置、也不转售任何额度。" },
      { term: "默认关闭", desc: "没有配置密钥时，不会有一个字节被发给任何模型。" },
      { term: "只降级，不罢工", desc: "没有密钥就没有摘要 —— 文字稿照样到位。" },
      { term: "用人会粘贴的格式", desc: "Word 和纯文本，因为那才是聊天工具真正接受的东西。" },
    ],
  },

  product: {
    mark: "产品",
    title: "两屏设置，\n然后不用再管",
    body: "分发方式被当成设计的一部分，而不是事后才考虑的事。整个产品就是一个 75 MB 的文件：不装运行时、不要管理员权限、不碰命令行。设置过程只问两个问题，并给出一份它自己找到的课程勾选清单；之后这个窗口存在的唯一意义，就是回答「它还在跑吗」。其余的事 —— 收集、读取、记录成绩 —— 都发生在没人盯着的时候。",
    before: {
      head: "现状 · 人工",
      foot: "每周、每门课 · 很容易忘 · 录播始终读不了",
      steps: ["记得去看 Moodle", "登录，逐门课打开", "展开每一个周板块", "和本地文件夹比对", "下载新增文件", "拖着看 47 分钟视频"],
    },
    after: {
      head: "目标 · agent 化",
      foot: "每 3 小时一次 · 什么都不用记 · 材料到手即机器可读",
      steps: ["应用自行唤醒", "静默恢复会话", "遍历每一个板块", "比对清单差异", "录播被读成文字", "归档、记录，随时可喂给模型"],
    },
    shots: [
      "主面板 —— 一个按钮、一份实时同步日志，以及每门课的文件数。",
      "设置页 —— 课程自动被发现；★ 标记你在 Moodle 上星标过的课。",
      "每门课都得到 Week 00–12、Assignments 和 _Other，并保持最新。",
      "作业说明与评分标准各占一个文件夹，外加一份自动生成的索引。",
    ],
  },

  security: {
    mark: "安全",
    title: "不需要持有的\n东西，就别\n持有",
    body: "向学生索要学校密码，会让这个工具变得非常好写，同时变得不可能被信任。所以登录被放回它该在的地方：一个真实的浏览器窗口，打开学校自己的登录页，多因素认证照走不误。应用自始至终看不到任何凭据。",
    note: "它保留的是登录之后的会话，存放在项目目录之外的本地位置，因此绝不会被提交进仓库或同步到云端。除非你自己明确配置了模型密钥，否则没有任何东西离开这台机器：没有服务器、没有埋点、没有账号。控制台输出的是相对于下载目录的路径，所以随手分享的截图也不会泄露用户名。",
    steps: [
      { title: "学校 SSO + MFA", desc: "跑在真实浏览器里 —— 用户自己输入，应用只负责等待完成。" },
      { title: "会话 Cookie", desc: "存在本地，位于仓库之外，也位于云同步目录之外。" },
      { title: "静默无头同步", desc: "下次运行时重新注入。没有窗口、没有密码、没有服务器。" },
      { title: "模型调用需手动开启", desc: "除 Moodle 之外唯一的外发流量，是你自己用密钥打开的那一条。" },
    ],
  },

  results: {
    mark: "结果",
    spreadLabel: "被存储或传输的密码数量 —— 登录全程不离开学校 SSO",
    spreadNote: "以及基于清单追踪的增量同步，跨多次运行零重复下载",
    figuresA: [
      { value: "4", label: "一份录播被找到的方式", note: "链接 · 裸 URL · iframe · 包装活动" },
      { value: "3h", label: "无人值守同步间隔", note: "外加每次登录时运行一次" },
      { value: "13", label: "每门课的周文件夹", note: "外加 Assignments 与 _Other" },
    ],
    figuresB: [
      { value: "8", label: "可接入的 AI 服务商", note: "用你自己的密钥 —— 一个都不填也能跑" },
      { value: "1", label: "只需下载一个文件，无需安装", note: "不装 Python，不要管理员权限" },
      { value: "2", label: "文档语言", note: "英文与简体中文" },
    ],
    deliverablesLabel: "交付物",
    deliverables: [
      "课程结构逆向分析",
      "广度优先板块爬虫",
      "SSO 会话持久化",
      "增量清单同步",
      "作业与考核信息抓取",
      "按课程的成绩记录",
      "桌面 GUI —— 设置页与主面板",
      "后台自动同步服务",
      "Panopto 与 YouTube 字幕管线",
      "多服务商 AI 层，自带密钥",
      "每门课的每周摘要笔记",
      "Word 与纯文本文档输出",
    ],
    repoLink: "源码与发布版本",
  },

  learnings: {
    mark: "收获",
    lead: "这个项目真正教会我的东西 —— 而不是它交付了什么。",
    items: [
      { title: "要消灭的是任务，不是点击", body: "下载得更快，这件苦差事依然留在学生身上。只有无人值守地跑起来，才真正解决了这件苦差事所代表的问题 —— 这是产品决策，不是技术决策。" },
      { title: "有用的产出必须是机器可读的", body: "把一段视频归好档，什么也没改变；把它读成文字，才改变了学生接下来能做什么。让 AI 工作流成为可能的是文字稿，而不是下载。" },
      { title: "先读懂系统", body: "第一版爬虫失败，是因为我自动化了一个自己假设出来的结构。真的去抓 HTML、把周次的嵌套关系画清楚，才让后面的一切成为可能。" },
      { title: "把模型的选择权交给用户", body: "内置一个密钥，意味着替陌生人付账、还替他们选了服务商。自带密钥只多花一个设置页，却同时消掉了这两个问题。" },
      { title: "信任是一条设计约束", body: "把凭据挡在工具之外让开发变难了，也正是因为这一点，它才能放心交给一个陌生人。是安全决定了架构，而不是反过来。" },
      { title: "静默跳过会藏住 Bug", body: "失败的录播被悄悄略过，于是一整类故障连续几周都没被发现。现在每一次跳过都会说明原因，并标明它是最终结论还是会重试 —— 其中好几个问题正是这样才被找出来的。" },
    ],
  },
};
