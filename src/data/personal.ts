export const siteConfig = {
  name: "Dawson",
  title: "「Dawson聊AI提效」主理人 ｜ AI FDE",
  location: "深圳",
  email: "dawsondx@foxmail.com",
  wechat: "dawsondx00",
} as const;

export const hero = {
  title: "以前我找工具，",
  intro: "我是 Dawson，「Dawson聊AI提效」主理人。",
  background: "我教过 Office，也在 ima 分享效率工具。",
  focus: "现在专注 AI 开发，帮你少做重复的事。",
  proof: [
    { value: "800", suffix: "+", label: "款效率工具", href: "#ima" },
    { value: "1", suffix: "万+", label: "人加入 ima 知识库", href: "#ima" },
    { value: "7", suffix: "期", label: "秋叶 Office 核心助教", href: "#office" },
  ],
} as const;

export const about = {
  story: [
    "我做过从 0 到 1 的互联网产品，也管理过三个大型机场的运维项目。六年里换了三次跑道，每次都得从头学一套工具。",
    "后来我发现，大家卡住的地方很像。比如做一轮内训，制度文件就在手边，出题、核对出处、排版却要一遍遍重来。我做了题印，让 AI 先起草，最后由人逐题确认。",
    "如今我在深圳做 AI 产品和工作流，也通过公众号、社群和开源项目分享实践。",
  ],
  office:
    "我连续 7 期担任秋叶 Office 打卡营核心助教，服务过 100 多个学员群。期间参与了两轮课程研发升级，也执笔了《秒懂 Word》的部分章节。",
  teaching: "以前答疑，我会把一个难题拆成几步。现在做 AI 工具，我想看看其中哪几步可以直接省掉。",
} as const;

export const featured = [
  {
    id: "doc2exam",
    title: "题印",
    en: "Doc2Exam",
    tag: "企业内训",
    summary:
      "把制度文档变成试卷。AI 起草，你逐题核对原文，再分别导出试题和答案解析两份 Word 文件。",
    caption: "文档转试卷",
    action: "免 Key 模拟体验",
    link: "免 Key 体验",
  },
  {
    id: "dawson-skills-radar",
    title: "Skill 指北",
    en: "Skills Radar",
    tag: "工具发现",
    summary:
      "从要交付的成果出发，找适合的 Agent Skill。做课件、处理表格、写报告，都可以从这里开始。",
    caption: "按任务找 Skill",
    action: "打开指北",
    link: "在线体验",
  },
  {
    id: "dawson-skill-checkup",
    title: "Skill 深度体检",
    en: "Skill Checkup",
    tag: "本地诊断",
    summary: "装过的 Skill，哪些重复，哪些闲置？生成一份本地体检报告，由你决定去留。",
    caption: "查重与清理",
    action: "查看用法",
    link: "快速开始",
  },
] as const;

export const credentials = [
  { value: "PMP", label: "项目管理认证" },
  { value: "3", label: "大型机场运维项目" },
  { value: "100+", label: "服务学员群" },
  { value: "¥1万+", label: "设计定制变现" },
] as const;

export const vision = {
  words: [
    { index: "A.", en: "CRAFT", zh: "匠心", note: "AI 写初稿，人核对出处、把关结果" },
    {
      index: "B.",
      en: "EFFICIENCY",
      zh: "效率",
      note: "把高频重复工作封装成可复用的工具、工作流与工程系统",
    },
    {
      index: "C.",
      en: "GROWTH",
      zh: "成长",
      note: "用 AI 打破信息差，让非技术背景的人也能低门槛上手",
    },
  ],
} as const;

export const portfolio = {
  pdfHref: "https://xyrr6q2wpo.feishu.cn/wiki/CQryw8TndidRKSkHs1KcEz18nfg",
  cases: [
    {
      id: "office-camp",
      no: "03",
      category: "教育培训 / 助教",
      title: "秋叶 Office 打卡营",
      description: "连续 7 期核心助教，日均答疑数十条。把「不会」拆成可以照着做的步骤。",
    },
    {
      id: "ppt-template",
      no: "04",
      category: "设计 / 模板",
      title: "51PPT 模板设计",
      description: "单套免费模板下载 5500+，用可复用的版式把内容放进专业框架。",
    },
    {
      id: "course-development",
      no: "05",
      category: "出版 / 课研",
      title: "《秒懂 Word》书稿",
      description: "参与书稿撰写与 Excel 课件制作，把经验写成可复用的教材。",
    },
  ],
  also: [
    { title: "职场加速器", detail: "认证讲师 · 2 期 · 线下 ToB 助教" },
    { title: "定制设计", detail: "PPT / 海报 · 变现 ¥1 万+ · 教育 / 互联网 / 传统企业" },
  ],
} as const;

export const enterpriseCases = [
  {
    id: "doc2exam",
    name: "非标制度文档转标准化题库系统",
    description:
      "Dawson 题印（dawson-doc2exam）：考点抽取、程序级 SourceBlock 防幻觉溯源、固定槽位与选项平衡、人工全量复核门禁，一键生成题目版与答案解析版双 Word。",
    tags: ["SSE 断点续传", "Idempotency-Key 幂等", "BYOK 浏览器直连"],
    link: { label: "查看源码", href: "https://github.com/dawsondx/dawson-doc2exam" },
  },
  {
    id: "bid-sandbox",
    name: "工程与运维招投标价格策略沙盘",
    description:
      "投标价格优势判断器 Pro v6.6：零依赖单文件量化决策系统，内置 4 类基准价规则、竞对随机扰动与二维敏感性热力图，辅助锁定稳健报价区间。",
    tags: ["4 类基准价规则", "蒙特卡洛式扰动", "8%—22% 敏感性矩阵"],
    link: null,
  },
  {
    id: "report-automation",
    name: "问卷结果自动化生成测评报告",
    description: "打通数据采集与结构化排版链路，实现千人千面长文本深度测评报告的自动化渲染与交付。",
    tags: ["数据采集", "长文本渲染", "批量交付"],
    link: null,
  },
] as const;

export const products = [
  {
    id: "doc2exam",
    category: "企业内训 / 标准化出题",
    name: "dawson-doc2exam · AI 出题精灵",
    description: "Dawson 题印：把非标制度文档变成「AI 初稿 + 人工复核」的标准化题库系统。",
    highlights: [
      "用 SourceBlock 记录原文出处和页码，分两阶段抽取、去重，再按题型配平",
      "统一状态机 + SSE / Last-Event-ID + Idempotency-Key，支持断点续传与崩溃恢复",
      "题目版 / 答案解析版双 Word 校验导出，支持免 Key 模拟体验与桌面自托管",
      "网页版 BYOK 在浏览器本地解析文件，出题时将所需文本发送至所选 AI 服务端点",
    ],
    tech: "Python 3.14 · FastAPI · SQLAlchemy 2.0 · React 19 · TS 6 · Vite 8 · Tailwind CSS 4",
    links: [
      { label: "在线体验", href: "https://doc2exam.dawsondx.top/" },
      { label: "免 Key 体验", href: "https://doc2exam.dawsondx.top/demo/" },
      { label: "查看源码", href: "https://github.com/dawsondx/dawson-doc2exam" },
    ],
  },
  {
    id: "dawson-skills-radar",
    category: "Agent Skills 导航库",
    name: "dawson-skills-radar · Skill 指北",
    description: "为 AI Agent 开发者与高阶玩家整理的开源 Skills 精选导航库。",
    highlights: [
      "按交付成果分类精选开源 Skills，一键复制 npx skills add 指令",
      "真实演示图 / 逐仓插画双视图，为缺少演示图的仓库生成封面",
      "构建期 node:vm 预渲染与上游元数据离线快照，支持 / 搜索与 D 键主题切换",
    ],
    tech: "Vanilla JS · HTML5 · CSS3 · Node.js 构建预渲染 · 零运行时依赖",
    links: [
      { label: "在线体验", href: "https://skills.dawsondx.top/" },
      { label: "查看源码", href: "https://github.com/dawsondx/dawson-skills-radar" },
    ],
  },
  {
    id: "dawson-skill-checkup",
    category: "Agent Skill 体检与瘦身",
    name: "dawson-skill-checkup · Skill 深度体检工作台",
    description:
      "跨工具扫描隐藏关闭配置与真实调用频次，生成离线交互 HTML 体检工作台并交回 AI 自动瘦身。",
    highlights: [
      "覆盖 Claude Code、Codex、Cursor、Antigravity、Trae、Kiro、Skillshare 等 7 类环境",
      "提供百分制健康分仪表、重复膨胀诊断、异常关闭排查与衣柜暂存唤醒",
      "勾选去留后一键复制自然语言指令，交回 AI 自动完成备份、瘦身与验收",
    ],
    tech: "离线交互 HTML · 零外部依赖 · 跨 7 类 Agent 工具诊断",
    links: [
      { label: "查看源码", href: "https://github.com/dawsondx/dawson-skill-checkup" },
      { label: "快速开始", href: "https://github.com/dawsondx/dawson-skill-checkup#快速开始" },
    ],
  },
  {
    id: "bid-sandbox",
    category: "招投标 / 报价决策",
    name: "投标价格优势判断器 Pro v6.6",
    description: "工程与运维招投标阶段的报价得分测算与敏感性博弈沙盘。",
    highlights: [
      "基准值法、条件去极值、均值下浮、最低价基准等 4 类规则",
      "竞对报价随机扰动，生成我方 8%—22% 下浮率的二维得分差热力图",
      "单 HTML 零依赖离线运行，支持万元/元切换、拖拽排序与 localStorage 持久化",
    ],
    tech: "原生 HTML5 · CSS3 · ES6 · 单文件零依赖",
    links: [{ label: "咨询同类系统", href: "#contact" }],
  },
  {
    id: "emoji-clip",
    category: "新媒体 / 本地图像处理",
    name: "Emoji Clip",
    description: "表情包制作一站搞定的免费在线素材处理工具集。",
    highlights: [
      "GIF 智能压缩保留透明通道，精准压至微信 500KB 限制内",
      "一键打包 240×240 主图、750×400 横幅与 50×50 缩略图 ZIP",
      "本地 AI 批量抠图与 1×2 至 10×10 自由矩阵裁切，素材 100% 不上传",
    ],
    tech: "纯前端 Client-side · 本地浏览器 AI 引擎 · Cloudflare Pages",
    links: [{ label: "在线体验", href: "https://emoji-clip.pages.dev/" }],
  },
  {
    id: "auto-interview",
    category: "求职 / 招聘评估",
    name: "全自动模拟面试系统",
    description: "面向求职打磨与企业招聘评估的多角色 AI 协同面试系统。",
    highlights: [
      "招聘专家、模拟面试官、模拟候选人、Bar Raiser 四大角色协同",
      "覆盖人岗匹配、简历解析、多轮模拟面试与结构化复盘六大闭环模块",
      "基于 Trae 多 Agent / Multi-Skill 协同工作流架构",
    ],
    tech: "Trae 多 Agent · Multi-Skill 协同工作流",
    links: [{ label: "咨询同类系统", href: "#contact" }],
  },
  {
    id: "homepage",
    category: "个人数字主页",
    name: "view.dawsondx.top",
    description: "这是我的个人站。你可以在这里试用 AI 工具，查找教学作品，也可以联系我一起做项目。",
    highlights: [
      "从题印、Skill 指北和 Skill 深度体检直接进入体验或源码",
      "收录两个 ima 知识库和 Office 教学作品",
      "提供企业案例、工作流定制和年度陪伴群介绍",
    ],
    tech: "Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Three.js",
    links: [{ label: "在线访问", href: "https://view.dawsondx.top/" }],
  },
] as const;

export const resources = {
  knowledgeBases: [
    {
      id: "tool-trove",
      title: "《工具神器搜罗》",
      description:
        "我把搜集的 800 多款工具按用途整理进腾讯 ima 和语雀「哆啦口袋」。下次要处理表格、做设计，或找一个好用的 AI 助手，直接在库里搜就行。",
      feature: "已有 1 万多人加入，入选腾讯 ima 官方每周精选。",
      href: "https://ima.qq.com/wiki/?shareId=07061007500c6201187ddb696ec0b8417b2d3a74dc33a558bdf9f6d070410ef9",
      members: "1W+",
      qr: "/qrcode-ima.webp",
      qrAlt: "《工具神器搜罗》ima 知识库二维码",
    },
    {
      id: "ai-tools",
      title: "《AI 工具与实战库》",
      description: "AI 工具与实战方法合集，从入门操作到自动化落地，按主题整理，持续更新。",
      feature: "从入门到自动化落地",
      href: "https://ima.qq.com/wiki/?shareId=faa040dae70a54e5f8b8695c459e4c0ee2bdecca7c1b89eaffde1d54888b1247",
      members: null,
      qr: "/qrcode-ima-ai-tools.png",
      qrAlt: "《AI 工具与实战库》ima 知识库二维码",
    },
  ],
  collaborate: {
    description: "企业级 AI Agent / 工作流定制 / 年度陪伴群 / PPT 与海报定制。深圳，可远程协作。",
    wechatQr: "/qrcode-wechat.webp",
  },
  channels: [
    { name: "公众号", desc: "「Dawson聊AI提效」· AI 工作流", qr: "/qrcode-gzh-square.png" },
    { name: "小红书", desc: "设计日常 & 干货笔记", qr: "/qrcode-xhs-square.png" },
  ],
} as const;

export const services = [
  {
    name: "企业 AI Agent 与工作流定制",
    action: "聊业务场景",
    description:
      "从业务边界和人工复核点开始设计。为关键步骤设置状态记录、有限次重试和重复请求保护，让任务中断后可以继续。",
    meta: "Coze / 飞书多维表 / 独立前后端系统 / 工程化改造",
    points: [
      "企业级 AI Agent 架构开发",
      "复杂业务工作流定制",
      "出处锁定与防幻觉溯源",
      "状态记录、崩溃恢复与人工复核",
      "私有化 / 本地化处理与交付",
    ],
  },

  {
    name: "年度 AI 实战陪伴群",
    action: "咨询年度陪伴群",
    description:
      "公众号「Dawson聊AI提效」持续输出一线实测过的 AI 工具工作流、独立开发复盘与提效指南；年度陪伴群提供工具答疑和项目实践指导。",
    meta: "Dawson 年度陪伴群 · 59 元/年 · 即日起 — 2027.12.31",
    points: [
      "高价值信息差筛选",
      "AI 工作流实战与开源代码",
      "定制设计福利与 Office 兜底",
      "工具实操答疑",
      "适合职场人 / AI 学习者 / 副业行动派",
    ],
  },
  {
    meta: "",
    name: "Office 教学与视觉设计",
    action: "咨询培训与设计",
    description: "面向团队和个人，提供 PPT、海报和 Word 文档的设计交付与 Office 实操培训。",
    points: [
      "课程与课件设计",
      "文档排版、图表与模板制作",
      "Office 疑难解答",
      "印刷与屏幕双场景输出",
    ],
  },
  {
    meta: "",
    name: "效率咨询与工具开源",
    action: "聊聊提效需求",
    description: "结合实际业务选择工具，或把高频任务做成可复用的小程序。",
    points: [
      "工具选型与工作流梳理",
      "智能体、番茄钟、浏览器扩展",
      "问卷、报告和题库自动化",
      "开源产品与源码分享",
    ],
  },
] as const;

export const skills = [
  { name: "Excel", note: "函数 / 数据分析 / VBA" },
  { name: "Word", note: "《秒懂 Word》书稿撰写 / 文档排版" },
  { name: "PowerPoint", note: "定制设计 / 模板制作 / 培训教学" },
  { name: "Photoshop", note: "图像处理 / 海报 / 视觉设计" },
  { name: "Premiere / 剪映", note: "视频剪辑 / 短视频" },
  { name: "AI 工具应用", note: "智能体开发 / 效率提升" },
  { name: "AI Agent 架构", note: "Coze / 多 Skill 协同 / 人工复核门禁" },
  { name: "全栈工程", note: "React 19 / FastAPI / 状态机 / 幂等性" },
  { name: "工作流自动化", note: "飞书多维表 / 问卷 / 测评报告生成" },
  { name: "AI 编程", note: "番茄钟 / 浏览器扩展 / 单文件工具" },
  { name: "VBA 开发", note: "Excel 自动化 / Office 插件" },
  { name: "项目管理", note: "PMP / 3 个大型机场运维项目全周期管理" },
] as const;

export const contactRows = [
  { key: "邮箱", value: "dawsondx@foxmail.com", href: "mailto:dawsondx@foxmail.com" },
  { key: "微信", value: "dawsondx00（备注来意）", href: "#collaborate" },
  { key: "GitHub", value: "github.com/dawsondx", href: "https://github.com/dawsondx" },
  {
    key: "知乎",
    value: "zhihu.com/people/dawsondx",
    href: "https://www.zhihu.com/people/dawsondx",
  },
  {
    key: "小红书",
    value: "@Dawson",
    href: "https://www.xiaohongshu.com/user/profile/6303a620000000001200d7bd",
  },
  { key: "语雀", value: "yuque.com/dawsondx", href: "https://www.yuque.com/dawsondx" },
] as const;

export const beian = {
  icp: "粤ICP备2025454561号-1",
  police: "粤公网安备44030002007584号",
  policeUrl: "https://beian.mps.gov.cn/#/query/webSearch?code=44030002007584",
  icpUrl: "https://beian.miit.gov.cn/#/Integrated/recordQuery",
} as const;
