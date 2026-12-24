/* Every case page is built from this file. Text comes in pairs: [中文, English].
   Company names stay out on purpose: industry and role only. */
const CASES=[
{id:'agent-poc',group:'intern',form:'net',cols:'#08080b,#1c2b66,#3b1d52',dark:1,num:'≥98%',size:'wide',
 title:['企业数据与 AI Agent POC','Enterprise data and AI agent POC'],
 line:['两周验证通过验收，转为正式项目。','A two-week trial that became a full project.'],
 numNote:['任务调度成功率','task scheduling success'],
 role:['FDE 实习生','FDE intern'],org:['企业数据与 AI 服务商','Enterprise data and AI services'],time:['2026','2026'],where:['深圳','Shenzhen'],
 body:[
  {k:'lead',t:['客户不会为一场演示买单。两周里，要让他们看到自己的数据真的跑起来。','Nobody buys a demo. In two weeks, the client had to see their own data working.']},
  {k:'stats',items:[['2',['个核心经营场景','core business scenarios']],['30+',['张业务表被逐一探查','business tables examined']],['400+',['个字段理清含义','fields understood']],['8',['个前置数据问题闭环','upstream data issues closed']]]},
  {k:'points',items:[
   [['先说好，怎样算成功。','Agree what success means.'],['协助需求访谈，把验收口径变成可以量化的数字，再拆成 WBS 子任务。需求变了，先评估影响再动手。','Helped run the interviews, turned acceptance into measurable numbers, then split the work into WBS tasks. When scope moved, impact came first.']],
   [['让智能体听懂业务。','Teach the agent the business.'],['主导核心业务与治理实体的语义建模，并绑定到真实数据。参与构建的两套本体共 56 个实体、449 个属性、192 个动作。','Led semantic modelling of the core business and governance entities, bound to live data. The two ontologies I worked on hold 56 entities, 449 properties and 192 actions.']],
   [['不轻信它的回答。','Do not take its word for it.'],['自己写 SQL，从时间、口径、版本、来源四个角度交叉核验。推动修正 10 处偏差，回归验证后沉淀成标准模板。','Checked its answers with my own SQL on time, definition, version and source. Ten deviations fixed, retested, and turned into a standard template.']]]},
  {k:'grid',total:12,fill:9,num:'9 / 12',t:['12 个异常，9 个直接修好。','Twelve faults. Nine fixed directly.'],s:['其余 3 个用兜底方案规避，或转给产品优化。每一个都归因到调度依赖、权限、元数据或数据质量。','The other three were worked around or passed to the product team. Each was traced to scheduling, permissions, metadata or data quality.']},
  {k:'stats',items:[['20+',['个离线与实时任务','batch and real-time jobs']],['18',['条质量规则','quality rules']],['10',['条脱敏策略','masking policies']]]},
  {k:'grid',total:22,fill:19,num:'86%',t:['22 条反馈，闭环 19 条。','22 pieces of feedback. 19 closed.'],s:['剩下 3 条转为产品需求继续跟踪。最后留下 4 份文档，给新人培训和客户运维交接用。','The last three became product requests. Four documents stayed behind for training and handover.']},
  {k:'end',t:['通过验收，<br>转为正式项目。','Accepted.<br>Then made real.']}]},
{id:'order',group:'intern',form:'slabs',right:1,cols:'#eef3ff,#c3d8ff,#e6d9ff',num:'90%+',
 title:['订单到开票自动化','Order-to-invoice automation'],
 line:['5 分钟以上的手工活，变成约 30 秒。','Over five minutes by hand, now about 30 seconds.'],
 numNote:['单张处理时间下降','less time per invoice'],
 role:['IT 商业分析实习生','IT business analyst intern'],org:['全球工业设备企业','Global industrial equipment maker'],time:['2025.12 至 2026.02','Dec 2025 to Feb 2026'],where:['上海','Shanghai'],
 body:[
  {k:'lead',t:['知识锁在人身上，而不在系统里。懂那四张表的同事一请假，开票就停了。','The knowledge lived in people, not in the system. When they were away, invoicing stopped.']},
  {k:'bars',rows:[[['手工','By hand'],300,['5 分钟以上','5+ min']],[['自动化','Automated'],30,['约 30 秒','~30 s']]],s:['条形按真实时间比例绘制。','Bars are drawn to scale.']},
  {k:'merge',from:[['主销售','Sales'],['发运','Shipping'],['本地化','Localisation'],['账单','Billing']],a:['四张表','Four tables'],b:['一个订单号','One order number'],s:['用户只需要输入订单号或序列号，其余全部自动完成。','Type an order or serial number. Everything else happens by itself.']},
  {k:'points',items:[
   [['规则从来没人写下来。','Nobody had written the rules down.'],['从哪张表取值、目的地代码怎么对应、外贸公司名在哪里截断、代理商和终端用户谁优先，我一条条还原，再写进流程。','Which table wins, how destination codes map, where a trade name is cut, agent or end user first. I recovered each rule and put it in the flow.']],
   [['母版永远不会被改坏。','The template cannot be broken.'],['每次运行都先复制一份母版，填好数据后锁定成独立文件。每张发票都能单独追溯。','Every run copies the template, fills the copy and locks it. Each invoice can be traced on its own.']],
   [['去掉的是判断，不只是点击。','Remove decisions, not just clicks.'],['省时间只是表面。真正的变化是，开票不再需要一个“懂的人”。','Saving time is the surface. The real change is that invoicing no longer needs an expert.']]]},
  {k:'stats',items:[['200–400h',['每年节省，按日均 10 至 20 单估算','saved a year, estimated at 10 to 20 orders a day']]]},
  {k:'points',h:['同一段实习，还做了两件事','Two more things from the same internship'],items:[
   [['50 万+ 条历史数据，迁移无差异。','500k+ records moved, no differences.'],['参与全球 8 家工厂的遗留系统上云，用 SQL 清洗和迁移，前后逐项核对完整性与准确性。','Helped move legacy systems from eight factories to the cloud, cleaning and migrating with SQL and checking both sides item by item.']],
   [['3 张报表，终于说同一个数。','Three reports, finally one number.'],['例会上数字对不上。我排查取数逻辑，整理字段字典，把核心指标的口径统一下来。','Meetings kept disagreeing on figures. I traced the logic, wrote a field dictionary and settled one definition.']]]},
  {k:'end',t:['谁都能开票，<br>不用找懂的人。','Anyone can invoice.<br>No expert needed.']}]},
{id:'studio',group:'intern',form:'tiles',right:1,cols:'#f5f0ff,#dccbff,#c9e4ff',num:'160+',
 title:['建筑事务所网站','Architecture studio website'],
 line:['从第一次访谈，走到正式上线。','From the first interview to launch day.'],
 numNote:['个测试用例','test cases'],
 role:['产品经理实习生','Product manager intern'],org:['建筑设计事务所','Architecture studio'],time:['2025.03 至 2025.06','Mar to Jun 2025'],where:['墨尔本','Melbourne'],
 body:[
  {k:'lead',t:['客户说想要“有感觉”的网站。我的工作，是把感觉变成能验收的清单。','The client wanted a site with feeling. My job was to turn feeling into a list you can test.']},
  {k:'steps',items:[['45+',['项功能需求','feature requirements']],['8',['个需求模块','epics']],['90+',['个用户故事','user stories']],['160+',['个测试用例','test cases']]],s:['一层层拆下去，每个想法最后都有对应的测试。','Broken down step by step, until every idea had a test.']},
  {k:'points',items:[
   [['每周两次，给客户看真东西。','Show real work twice a week.'],['五人小组协作，用 Gantt 图定里程碑。每次汇报收回来的意见，当周就进入下一轮迭代。','A team of five with milestones on a Gantt chart. Feedback from each session went straight into the next round.']],
   [['搜得到，才算上线。','Launched means findable.'],['除了功能，还单独整理了 8 项 SEO 需求，目标是客户搜相关关键词时能找到这家公司。','Eight SEO requirements sat beside the features, so people searching for this kind of work could find the studio.']],
   [['客户自己就能改。','The client can change it.'],['搭了可视化的内容管理系统，增删页面不用碰代码。两份手册近万字，并给多位用户做了培训。','A visual content system means no code for page edits. Two manuals, close to ten thousand words, came with it, plus training for several users.']]]},
  {k:'end',t:['上线，<br>然后放手。','Launch it.<br>Then let go.']}]},
{id:'family',group:'intern',form:'bars',cols:'#fff3e8,#ffd3bd,#ffd0e2',num:'7.89%',size:'wide',
 title:['家庭记忆产品','Family memory app'],
 line:['两个产品方向上线后，付费转化率从 5.24% 升到这里。','Paid conversion after two proposed features shipped, up from 5.24%.'],
 numNote:['付费转化率','paid conversion'],
 role:['IT 商业分析实习生','IT business analyst intern'],org:['家庭记忆类应用','Family memory app'],time:['2025.01 至 2025.02','Jan to Feb 2025'],where:['墨尔本','Melbourne'],
 body:[
  {k:'lead',t:['大家都有想法。我先去看用户到底在做什么，再决定做哪一个。','Everyone had ideas. I looked at what people actually did before choosing one.']},
  {k:'bars',rows:[[['上线前','Before'],5.24,['5.24%','5.24%']],[['上线后','After'],7.89,['7.89%','7.89%']]],s:['相对提升约 51%。这是上线前后的对比，不是对照实验。','About 51% higher. This compares before and after launch, not a controlled test.']},
  {k:'stats',items:[['500',['名左右用户的行为数据','users’ behaviour, roughly']],['10+',['名内部成员访谈，外加创始人','team interviews, plus the founder']],['3',['个留存观察点：第 1、7、30 天','retention points: day 1, 7 and 30']]]},
  {k:'points',items:[
   [['记忆不该只有一个视角。','A memory has more than one side.'],['第一个方向：邀请亲友，从各自的视角补充同一段记忆。','First direction: invite family to add to the same memory, each from their own view.']],
   [['瞬间要能变成故事。','Moments should become stories.'],['第二个方向：把零散的瞬间组织成章节，再配上说明。','Second direction: gather loose moments into chapters, with words beside them.']],
   [['一句理念，被写进品牌。','One idea became the brand.'],['我提出“回忆承载情感联结”，被创始人采纳为品牌宗旨之一。','I proposed that memories carry emotional bonds. The founder adopted it as part of the brand purpose.']]]},
  {k:'end',t:['两个方向，<br>都上线了。','Two directions.<br>Both shipped.']}]},
{id:'moodle',group:'project',kind:['个人项目','Personal project'],form:'links',right:1,near:1,cols:'#effaf0,#c5efd6,#e3f0b4',num:'3h',size:'wide',
 title:['Moodle Agent','Moodle Agent'],
 line:['每 3 小时，课件自己下载、归类、变成可检索的文本。','Every 3 hours, course files collect, sort and turn into searchable text.'],
 numNote:['自动同步一次','between syncs'],
 role:['独立开发者','Solo developer'],org:['开源，已有同学在用','Open source, used by classmates'],time:['2026.06 至今','Jun 2026 to now'],where:['Python','Python'],
 body:[
  {k:'lead',t:['真正的问题从来不是下载太慢，而是这件事必须靠人记得去做。','The problem was never slow downloads. It was that someone had to remember.']},
  {k:'stats',items:[['0',['个密码被保存','passwords stored']],['8',['家 AI 服务商可选','AI providers to choose from']],['98',['项离线测试','offline tests']],['1',['个文件，无需安装','file, nothing to install']]]},
  {k:'points',items:[
   [['第一版，抓到 0 个文件。','The first version found 0 files.'],['我以为课程页是平的，其实每周下面还套着好几层。停下来读懂结构，才写出能用的版本。','I assumed a flat page. Each week hid several layers. It only worked once I stopped and read the structure.']],
   [['录播有四种藏法。','Recordings hide in four places.'],['链接、裸网址、嵌入播放器、包装页面。只处理最常见的一种，就会悄悄漏掉其余三种。','Links, bare addresses, embedded players, wrapper pages. Handle only the obvious one and you silently miss three.']],
   [['不需要持有的，就别持有。','If you need not hold it, don’t.'],['登录在学校自己的页面里完成，工具全程看不到密码。没有服务器，没有账号，没有埋点。','Sign-in happens on the university’s own page. The tool never sees a password. No server, no account, no tracking.']],
   [['失败也要说清楚。','Say why it failed.'],['每次跳过都写明原因，以及等一等有没有用。好几个 bug 就是这样被发现的。','Every skip gives its reason, and whether waiting will help. That is how several bugs were found.']]]},
  {k:'end',t:['要消灭的是任务，<br>不是点击。','Remove the chore,<br>not the clicks.'],links:[[['获取应用','Get the app'],['/zh/moodle-downloader','/moodle-downloader']],[['在 GitHub 上看源码','Source on GitHub'],'https://github.com/shaochen-jia/Moodle-Agent']]}]},
{id:'this-site',group:'project',kind:['个人项目','Personal project'],form:'ring',cols:'#f7f7fa,#e3e9ff,#ffe6f1',num:'SEO',
 title:['这个网站','This website'],
 line:['搜得到，也记得住。','Easy to find. Hard to forget.'],
 numNote:['搜索引擎优化','search engine optimisation'],
 role:['产品与设计决策','Product and design decisions'],org:['和 Claude 协作完成','Built together with Claude'],time:['2026.06 至今','Jun 2026 to now'],where:['WebGL','WebGL'],
 body:[
  {k:'lead',t:['招聘的人不会细读网站，他们会看简历。所以这里只做两件事：搜得到，记得住。','Recruiters read the résumé, not the website. So this has two jobs: be found, and be remembered.']},
  {k:'stats',items:[['#1',['Google 和 Bing 搜“贾少宸”的名次，2026.12.24','place for my Chinese name on Google and Bing, 24 Dec 2026']],['28',['个页面，各有自己的网址','pages, each with its own address']],['2',['种语言，每页只说一种','languages, one per page']]]},
  {k:'points',h:['SEO','SEO'],items:[
   [['搜索引擎不看动画。','Search engines skip the show.'],['画面再好看，它也只读文字。所以每一页都由服务器先写好正文、标题和描述，再交给动效。','However good it looks, they only read words. So the server writes each page’s text, title and description first. Motion comes after.']],
   [['一页只说一种语言。','One language per page.'],['中英文曾经挤在同一段搜索描述里。现在每页只发一种，另一种等你切换时才出现。','Search results once mixed Chinese and English in one line. Now each page sends one, and the other arrives when you switch.']],
   [['告诉它，我是谁。','Tell it who I am.'],['用结构化数据写明姓名、学校和主页，再提交站点地图。当天，Google 就换上了新标题。','Structured data states my name, university and profiles, and a sitemap lists every page. Google showed the new title the same day.']]]},
  {k:'points',h:['多端适配','Every screen'],items:[
   [['手机不是缩小的电脑。','A phone is not a small laptop.'],['手机有单独一套排版和画质。先显示静态图，玻璃准备好了再接上，不让人等。','Phones get their own layout and image quality. A still picture shows first, and the live glass takes over once it is ready.']],
   [['跑不动，就降一档。','Too slow? Step down.'],['标准、省电、静态，三档自动切换。再旧的手机，也能看完全部内容。','Standard, saver and still, chosen automatically. Even an old phone gets all of the content.']],
   [['改手机，不碰电脑。','Fix the phone, leave the desktop.'],['每次改动，都拿 35 张电脑截图逐像素比对，确认没有误伤。','After each change, 35 desktop screenshots are compared pixel by pixel to catch side effects.']]]},
  {k:'bars',rows:[[['一帧的时间上限','Time allowed per frame'],16.7,['16.7 毫秒','16.7 ms']],[['最重的一屏','Heaviest scene'],12.8,['约 13 毫秒','~13 ms']],[['多数画面','Most scenes'],8,['8 毫秒以内','under 8 ms']]],s:['在一台 Intel 集成显卡的笔记本上实测。','Measured on a laptop with Intel integrated graphics.']},
  {k:'points',h:['设计思路','Design thinking'],items:[
   [['推翻了两版。','Two versions thrown away.'],['第一版太淡，第二版的霓虹粒子太土。最后定下来的原则是：画面干净，动效高级。','The first was too pale, the second too neon. The rule that stayed: quiet screens, serious motion.']],
   [['滚一下，走一屏。','One scroll, one screen.'],['自由滚动会让人停在难看的中间状态。牺牲一点自由，换来每次停下都是完整画面。','Free scrolling left people between scenes. A little less freedom means every stop is a finished picture.']],
   [['画质只降不升。','Quality that only went down.'],['为了流畅，程序会自动降低清晰度，却忘了升回来，越看越糊。找到原因后，改成能自己恢复。','To stay smooth, it lowered sharpness and never raised it again. Once found, it learned to recover.']]]},
  {k:'end',t:['看完特效，<br>再看看项目。','Seen the glass.<br>Now see the work.']}]},
{id:'shopcli',group:'project',kind:['课程项目','Course project'],form:'tiers',cols:'#eefafc,#bfe8f2,#cdd8ff',num:'18',
 title:['ShopCLI 系统设计','ShopCLI system design'],
 line:['写代码之前，先把一个电商系统想清楚。','Thinking a shop system through before writing it.'],
 numNote:['个核心抽象','core abstractions'],
 role:['项目经理兼核心开发','Project manager and core developer'],org:['莫纳什大学小组项目','Monash University team project'],time:['2026.07','Jul 2026'],where:['UML','UML'],
 body:[
  {k:'lead',t:['好的架构图不是画给老师看的，是让下一个写代码的人不用猜。','A good diagram is not for the marker. It is so the next developer need not guess.']},
  {k:'stats',items:[['3',['层架构','layers']],['18',['个核心抽象','core abstractions']],['8',['个控制类的方法签名','control classes, fully signed']]]},
  {k:'points',items:[
   [['每个决定都写下理由。','Every decision has a reason.'],['为领域模型写了一份抽象词典，说明每个概念为什么存在、为什么这样划分。','A dictionary of abstractions records why each concept exists and why the lines fall where they do.']],
   [['评审之后，搬了一次家。','After review, the logic moved.'],['业务逻辑原本放在实体层。按评审意见移到控制层，并修正了多重性和跨层依赖。','Business logic began in the entity layer. After review it moved to control, with multiplicity and cross-layer links corrected.']],
   [['改了什么，为什么改，怎么测。','What, why, how to test.'],['每个合并请求都回答这三个问题。需求用 MoSCoW 标签排优先级，看板驱动迭代。','Every merge request answers these three. MoSCoW labels set priority and the board drives each sprint.']]]},
  {k:'end',t:['先想清楚，<br>再动手。','Think first.<br>Then build.']}]}
];
