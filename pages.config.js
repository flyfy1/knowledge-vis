/* ============================================================
 * 知识索引配置 —— knowledge.integ.life 首页的卡片与分类筛选从这里生成。
 *
 * 新增一个知识页时（2026-11-16 起，站点模板 Phase 2）：
 *   1. 在 <分类>/<子主题>/ 下建页面目录（如 signal/systems/convolution/），放入该页的 index.html 等文件；
 *   2. 在该目录建 page.json（字段即下面的字段说明，外加 kind；status 设为 "live"），
 *      然后跑 node scripts/build-registry.cjs：文件末尾的 KNOWLEDGE_PAGES 由它生成，不要手改那一段；
 *      新分类、新子主题、精选与长文顺序仍在本文件上半部分手改；
 *   3. 重新部署即可，首页与筛选不用改。
 *   细则：AGENTS.md「登记页面」、specs/essays.md「Registering an essay」、specs/site-template.md §3b。
 *
 * 字段说明（UI-I18N-SPEC.md「分类与标签」一节为权威约定；page.json 里同名，另有 kind、order）：
 *   slug     唯一标识（通常与页面目录名一致；投资图谱为 atlas-investment）
 *   title    {zh, en} 双语标题（兼容旧格式：纯字符串）
 *   desc     {zh, en} 双语一句话说明（兼容旧格式：纯字符串）
 *   tags     双语细标签 [{zh, en}...]（兼容旧格式：字符串数组）
 *   category 分类 id（见下方 KNOWLEDGE_CATEGORIES，如 "signal"）
 *   subtopic 子主题 id（见下方 KNOWLEDGE_SUBTOPICS，如 "systems"）
 *   stage    学段 id（见下方 KNOWLEDGE_STAGES："primary" 小学 / "junior" 初中 / "senior" 高中 / "university" 大学；缺省按 "university"）
 *   status   "live" = 已上线（可点击） | "planned" = 筹备中（灰卡不可点）
 *   path     相对路径（live 时必填），格式 "<category>/<subtopic>/<slug>/"；入口页例外：atlas/、investment/atlas/、leetcode/
 * ============================================================ */

/* 分类注册表：数组顺序即索引页筛选 chips 的展示顺序。
 * 新增分类先在此注册（id + 双语名），条目的 category 引用 id。 */
window.KNOWLEDGE_CATEGORIES = [
  { id: "physics", name: { zh: "物理与电路", en: "Physics & Circuits" } },
  { id: "signal",      name: { zh: "信号与系统", en: "Signals & Systems" } },
  { id: "engineering", name: { zh: "工程与控制", en: "Engineering & Control" } },
  { id: "tech",        name: { zh: "技术原理", en: "How Things Work" } },
  { id: "probability", name: { zh: "概率与统计", en: "Probability & Statistics" } },
  { id: "computing",   name: { zh: "计算与智能", en: "Computing & AI" } },
  { id: "math",        name: { zh: "数学基础",   en: "Mathematical Foundations" } },
  { id: "chemistry",   name: { zh: "化学", en: "Chemistry" } },
  { id: "biology",     name: { zh: "生物", en: "Biology" } },
  { id: "health",      name: { zh: "健康与身体", en: "Health & the Body" } },
  { id: "psychology",  name: { zh: "心理与认知", en: "Psychology & Cognition" } },
  { id: "childhood",   name: { zh: "儿童成长与养育", en: "Childhood & Parenting" } },
  { id: "history",     name: { zh: "历史", en: "History" } },
  { id: "philosophy",  name: { zh: "哲学与思辨", en: "Philosophy & Reasoning" } },
  { id: "society",     name: { zh: "社会与公共选择", en: "Society & Collective Choice" } },
  { id: "language",    name: { zh: "语言与语言学", en: "Language & Linguistics" } },
  { id: "arts",        name: { zh: "艺术", en: "Arts" } },
  { id: "earth",       name: { zh: "地球与太空", en: "Earth & Space" } },
  { id: "leetcode",    name: { zh: "LeetCode 专区", en: "LeetCode" } },
  { id: "economics",   name: { zh: "经济与金钱", en: "Economics & Money" } },
  { id: "food",        name: { zh: "饮食与风味", en: "Food & Flavor" } },
  { id: "investment",  name: { zh: "投资", en: "Investment" } },
  { id: "demos",       name: { zh: "演示", en: "Demos" } }

];

/* 学段注册表（2026-10-16 增设）：与分类正交的第二维度，索引页有独立筛选行。
 * 条目可省略 stage，省略时按 "university" 呈现。 */
window.KNOWLEDGE_STAGES = [
  { id: "primary",    name: { zh: "小学", en: "Primary" } },
  { id: "junior",     name: { zh: "初中", en: "Junior High" } },
  { id: "senior",     name: { zh: "高中", en: "Senior High" } },
  { id: "university", name: { zh: "大学", en: "University" } }
];

/* 子主题注册表（2026-11-08 增设）：URL 为 /<category>/<subtopic>/<slug>/。
 * 每个分类下数组顺序即展示顺序；条目的 subtopic 引用这里的 id。 */
window.KNOWLEDGE_SUBTOPICS = {
  "math": [
    { id: "arithmetic", name: { zh: "数与运算", en: "Numbers & Operations" } },
    { id: "algebra", name: { zh: "代数与函数", en: "Algebra & Functions" } },
    { id: "geometry", name: { zh: "几何", en: "Geometry" } },
    { id: "calculus", name: { zh: "微积分与分析", en: "Calculus & Analysis" } },
    { id: "linear-algebra", name: { zh: "线性代数", en: "Linear Algebra" } },
    { id: "data", name: { zh: "统计图表", en: "Data & Charts" } },
    { id: "applied", name: { zh: "数学应用", en: "Applied Mathematics" } }
  ],
  "physics": [
    { id: "mechanics", name: { zh: "力学", en: "Mechanics" } },
    { id: "matter", name: { zh: "物质与流体", en: "Matter & Fluids" } },
    { id: "thermal", name: { zh: "热学", en: "Heat" } },
    { id: "waves", name: { zh: "波与声", en: "Waves & Sound" } },
    { id: "optics", name: { zh: "光学", en: "Optics" } },
    { id: "circuits", name: { zh: "电路", en: "Circuits" } },
    { id: "electromagnetism", name: { zh: "电磁", en: "Electromagnetism" } },
    { id: "modern", name: { zh: "近代物理", en: "Modern Physics" } }
  ],
  "signal": [
    { id: "transforms", name: { zh: "变换", en: "Transforms" } },
    { id: "systems", name: { zh: "系统", en: "Systems" } },
    { id: "sampling", name: { zh: "采样与调制", en: "Sampling & Modulation" } },
    { id: "control", name: { zh: "控制与估计", en: "Control & Estimation" } }
  ],
  "engineering": [
    { id: "control", name: { zh: "控制工程", en: "Control Engineering" } },
    { id: "structures", name: { zh: "结构工程", en: "Structural Engineering" } },
    { id: "flight", name: { zh: "飞行", en: "Flight" } },
    { id: "ships", name: { zh: "船舶", en: "Ships" } },
    { id: "machines", name: { zh: "机械", en: "Machines" } },
    { id: "materials", name: { zh: "材料", en: "Materials" } },
    { id: "rail", name: { zh: "铁路", en: "Rail" } },
    { id: "tunnels", name: { zh: "隧道", en: "Tunnels" } },
    { id: "making", name: { zh: "动手制造", en: "Making Things" } }
  ],
  "probability": [
    { id: "basics", name: { zh: "概率基础", en: "Probability Basics" } },
    { id: "everyday", name: { zh: "日常里的统计", en: "Everyday Statistics" } },
    { id: "statistics", name: { zh: "描述统计", en: "Descriptive Statistics" } },
    { id: "inference", name: { zh: "统计推断", en: "Inference" } },
    { id: "stochastic", name: { zh: "随机过程与信息", en: "Stochastic Processes & Information" } }
  ],
  "computing": [
    { id: "algorithms", name: { zh: "算法", en: "Algorithms" } },
    { id: "ml", name: { zh: "机器学习", en: "Machine Learning" } },
    { id: "systems", name: { zh: "系统与安全", en: "Systems & Security" } },
    { id: "graphics", name: { zh: "图形与机器人", en: "Graphics & Robotics" } },
    { id: "quantum", name: { zh: "量子计算", en: "Quantum Computing" } },
    { id: "software", name: { zh: "软件原理", en: "How Software Works" } },
    { id: "foundations", name: { zh: "计算基础", en: "Foundations of Computing" } }
  ],
  "chemistry": [
    { id: "matter", name: { zh: "物质构成", en: "Structure of Matter" } },
    { id: "reactions", name: { zh: "化学反应", en: "Reactions" } },
    { id: "solutions", name: { zh: "溶液与酸碱", en: "Solutions, Acids & Bases" } }
  ],
  "biology": [
    { id: "cells", name: { zh: "细胞与分子", en: "Cells & Molecules" } },
    { id: "body", name: { zh: "人体与神经", en: "Body & Nervous System" } },
    { id: "ecology", name: { zh: "生态与进化", en: "Ecology & Evolution" } }
  ],
  "tech": [
    { id: "devices", name: { zh: "身边的设备", en: "Everyday Devices" } },
    { id: "semiconductors", name: { zh: "半导体", en: "Semiconductors" } },
    { id: "energy", name: { zh: "能源与电网", en: "Energy & the Grid" } },
    { id: "networks", name: { zh: "网络与通信", en: "Networks & Communication" } },
    { id: "home", name: { zh: "家里的机器", en: "Machines at Home" } },
    { id: "medical", name: { zh: "医学影像与设备", en: "Medical Imaging & Devices" } },
    { id: "vehicles", name: { zh: "汽车", en: "Vehicles" } },
    { id: "water", name: { zh: "水", en: "Water" } }
  ],
  "economics": [
    { id: "money", name: { zh: "货币与银行", en: "Money & Banking" } },
    { id: "macro", name: { zh: "宏观经济与国民核算", en: "Macroeconomics & Measurement" } },
    { id: "markets", name: { zh: "市场", en: "Markets" } },
    { id: "public-finance", name: { zh: "公共财政", en: "Public Finance" } },
    { id: "trade", name: { zh: "贸易", en: "Trade" } },
    { id: "growth", name: { zh: "增长", en: "Growth" } },
    { id: "labour", name: { zh: "劳动", en: "Labour" } }
  ],
  "food": [
    { id: "flavor", name: { zh: "味道从哪来", en: "Where Flavor Comes From" } },
    { id: "cooking", name: { zh: "烹饪的物理", en: "The Physics of Cooking" } },
    { id: "drinks", name: { zh: "饮品", en: "Drinks" } },
    { id: "keeping", name: { zh: "保存", en: "Keeping Food" } }
  ],
  "society": [
    { id: "civics", name: { zh: "投票与规则", en: "Voting & Rules" } },
    { id: "networks", name: { zh: "网络与集体行为", en: "Networks & Collective Behaviour" } },
    { id: "inequality", name: { zh: "贫富与机会", en: "Inequality and Opportunity" } },
    { id: "cooperation", name: { zh: "合作与规则", en: "Cooperation and Rules" } },
    { id: "work", name: { zh: "工作", en: "Work" } },
    { id: "population", name: { zh: "人口与家庭", en: "Population & Family" } },
    { id: "religion", name: { zh: "宗教", en: "Religion" } },
    { id: "law", name: { zh: "法律", en: "Law" } },
    { id: "cities", name: { zh: "城市", en: "Cities" } }
  ],
  "earth": [
    { id: "astronomy", name: { zh: "天文", en: "Astronomy" } },
    { id: "geo", name: { zh: "地理与地质", en: "Geography & Geology" } },
    { id: "climate", name: { zh: "大气与气候", en: "Atmosphere & Climate" } }
  ],
  "investment": [
    { id: "basics", name: { zh: "入门", en: "Basics" } },
    { id: "rates", name: { zh: "利率与成本", en: "Rates & Costs" } },
    { id: "derivatives", name: { zh: "衍生品", en: "Derivatives" } },
    { id: "portfolio", name: { zh: "组合与定价", en: "Portfolios and Pricing" } },
    { id: "planning", name: { zh: "一生的钱", en: "Money over a Lifetime" } }
  ],
  "psychology": [
    { id: "cognition", name: { zh: "认知", en: "Cognition" } },
    { id: "ethics", name: { zh: "伦理", en: "Ethics" } },
    { id: "decision", name: { zh: "判断与决策", en: "Judgement & Decision-Making" } },
    { id: "behaviour", name: { zh: "行为", en: "Behaviour" } },
    { id: "emotion", name: { zh: "情绪与幸福", en: "Emotion & Well-being" } },
    { id: "social", name: { zh: "社会心理", en: "Social Psychology" } },
    { id: "motivation", name: { zh: "动力", en: "Motivation" } },
    { id: "individual", name: { zh: "个体差异", en: "Individual Differences" } }
  ],
  "health": [
    { id: "body", name: { zh: "身体", en: "The Body" } },
    { id: "evidence", name: { zh: "循证医学", en: "Medical Evidence" } },
    { id: "medicine", name: { zh: "药物", en: "Medicine" } }
  ],
  "history": [
    { id: "economy", name: { zh: "经济史", en: "Economic History" } },
    { id: "states", name: { zh: "国家与王朝", en: "States and Dynasties" } },
    { id: "technology", name: { zh: "技术史", en: "Technology" } },
    { id: "evidence", name: { zh: "史料与断代", en: "Evidence and Dating" } }
  ],
  "philosophy": [
    { id: "reasoning", name: { zh: "推理与论证", en: "Reasoning" } },
    { id: "mind", name: { zh: "心智", en: "Mind" } },
    { id: "ethics", name: { zh: "伦理学", en: "Ethics" } }
  ],
  "childhood": [
    { id: "mind", name: { zh: "孩子的心智", en: "How Children Think and Feel" } },
    { id: "learning", name: { zh: "语言、画画与玩", en: "Language, Drawing and Play" } },
    { id: "parenting", name: { zh: "养育与管教", en: "Raising and Teaching" } }
  ],
  "language": [
    { id: "phonology", name: { zh: "语音与音系", en: "Phonetics & Phonology" } },
    { id: "statistics", name: { zh: "语言统计", en: "Language Statistics" } },
    { id: "writing", name: { zh: "文字", en: "Writing" } },
    { id: "poetry", name: { zh: "诗歌", en: "Poetry" } },
    { id: "change", name: { zh: "语言变化", en: "Language Change" } },
    { id: "origins", name: { zh: "语言的本质与起源", en: "Nature & Origins of Language" } },
    { id: "learning", name: { zh: "语言学习", en: "Learning a Language" } }
  ],
  "arts": [
    { id: "film", name: { zh: "电影", en: "Film" } },
    { id: "music", name: { zh: "音乐", en: "Music" } },
    { id: "colour", name: { zh: "色彩", en: "Colour" } },
    { id: "visual", name: { zh: "绘画与图像", en: "Pictures & Drawing" } },
    { id: "craft", name: { zh: "工艺", en: "Craft" } },
    { id: "architecture", name: { zh: "建筑", en: "Architecture" } },
    { id: "story", name: { zh: "故事", en: "Story" } }
  ]
};

/* 首页精选（2026-11-11 增设）：首页默认视图「精选」区按此数组顺序展示这些页面。
 * 元素是 KNOWLEDGE_PAGES 里的 slug；找不到的 slug 静默跳过，不报错。
 * 选取原则：从小学到大学各有入口，优先最完整、最能代表本站的页面。
 * 改精选只动这个数组，不要改条目本身。 */
window.KNOWLEDGE_FEATURED = [
  "fractions", "day-night-rotation", "pinhole-camera", "pythagoras",
  "lens", "complex-numbers", "interference", "fourier",
  "sampling", "gradient-descent", "bayes-updating", "mandelbrot"
];

/* 首页长文区（2026-11-11 增设）：精选区之后、「更多入口」之前的「长文 · 一篇讲透一个领域」，按此顺序展示。
 * 元素是 KNOWLEDGE_PAGES 里的 slug；找不到的 slug 静默跳过。长文的标准与登记方法见 specs/essays.md。
 * 只有中文的长文在条目上写 languages: ["zh"]，英文模式下卡片会注明。 */
window.KNOWLEDGE_ESSAYS = [
  "numbers-lie", "body-in-balance", "inside-a-phone", "where-money-comes-from",
  "same-votes-different-winner", "switches-that-compute",
  "what-is-a-black-hole", "how-vaccines-work", "why-the-planet-warms", "why-the-sky-is-blue",
  "where-a-mortgage-payment-goes", "why-fermented-tofu-tastes-good",
  "how-soy-sauce-gets-its-flavor",
  "how-hybrid-attention-remembers",
  "why-compute-waits-for-memory",
  "why-nvme-is-fast",
  "what-a-drive-is-made-of",
  "how-sata-works",
  "how-sas-works",
  "how-usb-drives-talk",
  "storage-over-a-network",
  "how-pcie-works",
  "how-a-computer-is-wired",
  "how-thunderbolt-works",
  "how-cpu-caches-work",
  "how-a-cpu-runs-a-program",
  "how-virtual-memory-works",
  "how-a-cpu-guesses-ahead",
  "how-cores-share-memory",
  "how-a-cpu-does-math",
  "how-memory-talks",
  "coherent-interconnects",
  "how-a-gpu-computes",
  "how-a-computer-boots",
  "how-the-os-talks-to-hardware",
  "how-pixels-reach-a-screen",
  "how-power-reaches-the-cpu",
  "how-a-nic-moves-packets",
  "how-an-economy-is-measured",
  "how-a-chatbot-writes",
  "what-a-frontier-model-takes",
  "a-secret-in-public",
  "how-to-crack-an-encrypted-image",
  "what-quantum-computers-do",
  "why-chips-are-hard",
  "why-fusion-is-hard",
  "why-batteries-hold-so-little",
  "why-atoms-stick-together",
  "why-one-rate-moves-everything",
  "how-threejs-draws-a-scene",
  "how-git-stores-history",
  "how-react-updates-the-dom",
  "how-redis-answers-in-microseconds",
  "how-v8-runs-javascript",
  "how-postgresql-runs-a-query",
  "how-nginx-handles-ten-thousand-connections",
  "how-chromium-renders-a-web-page",
  "how-containers-isolate-a-process",
  "how-llvm-compiles-your-code",
  "a-fair-price-for-a-bet",
  "what-the-yield-curve-says",
  "when-buyers-cant-see-quality",
  "random-walks",
  "can-a-country-go-bankrupt",
  "what-sets-an-exchange-rate",
  "what-a-stock-is-worth",
  "why-some-countries-got-rich",
  "what-makes-prices-rise",
  "who-pays-a-tariff",
  "how-much-risk-is-worth-taking",
  "how-a-crisis-spreads",
  "where-taxes-fall",
  "where-wages-come-from",
  "why-banks-run",
  "what-makes-a-stablecoin-stable",
  "why-recessions-happen",
  "why-a-few-firms-win",
  "how-long-will-the-money-last",
  "why-markets-go-mad",
  "how-electricity-is-priced",
  "what-travels-through-empty-space",
  "what-magnitude-means",
  "why-notes-sound-good-together",
  "which-way-reactions-go",
  "how-electricity-reaches-you",
  "why-we-forget",
  "noise-into-pictures",
  "how-much-a-wire-can-carry",
  "how-we-know-what-causes-what",
  "how-much-is-in-a-table",
  "how-a-reactor-stays-critical",
  "how-a-solar-cell-works",
  "why-housing-costs-so-much",
  "how-small-choices-become-big-patterns",
  "the-best-under-constraints",
  "why-we-choose-badly",
  "what-carbon-should-cost",
  "why-bridges-stand",
  "why-a-few-words-do-most-of-the-work",
  "how-weather-is-forecast",
  "how-a-blockchain-agrees",
  "how-a-heat-pump-moves-heat",
  "what-colour-is",
  "what-the-wheel-earns",
  "why-children-melt-down",
  "discipline-that-works",
  "how-children-learn-to-talk",
  "how-pretraining-works",
  "what-the-greeks-measure",
  "what-volatility-is",
  "how-web-login-works",
  "how-tmux-keeps-sessions-alive",
  "how-sqlite-fits-a-database-in-one-file",
  "how-kafka-stores-a-stream",
  "how-kubernetes-keeps-a-cluster-running",
  "how-an-os-shares-a-cpu",
  "how-a-database-keeps-its-promises",
  "how-everything-becomes-bits",
  "how-a-transistor-becomes-a-gate",
  "what-computers-cannot-compute",
  "how-habits-form",
  "what-makes-people-happy",
  "why-we-go-along",
  "why-the-industrial-revolution-started-in-britain",
  "how-chinese-characters-work",
  "what-exercise-changes",
  "how-to-read-a-medical-study",
  "how-we-see-inside-the-body",
  "why-cooking-times-vary",
  "how-machines-agree",
  "why-browning-tastes-good",
  "why-weight-is-hard-to-lose",
  "why-we-age",
  "how-drugs-work",
  "index-or-active",
  "how-option-strategies-pay",
  "why-fewer-babies",
  "why-planes-fly",
  "what-a-neural-network-is",
  "from-truth-tables-to-an-alu",
  "how-the-immune-system-decides",
  "how-to-read-financial-statements",
  "what-stress-does",
  "why-concurrent-programs-break",
  "how-data-is-found-on-disk",
  "how-perspective-works",
  "why-dynasties-cycle",
  "how-languages-change",
  "how-stars-live-and-die",
  "how-the-brain-divides-its-work",
  "how-an-engine-moves-a-car",
  "what-the-black-death-changed",
  "how-evolution-works",
  "what-caused-the-great-depression",
  "why-the-rich-get-richer",
  "what-causes-tides",
  "how-bread-rises",
  "how-arguments-work",
  "why-probability-fools-us",
  "what-sleep-does",
  "why-spicy-is-not-a-taste",
  "why-farming-began",
  "why-we-believe-wrong-things",
  "how-science-decides",
  "how-noise-cancelling-works",
  "how-calendars-keep-time",
  "how-ocean-currents-work",
  "how-rockets-reach-orbit",
  "why-strangers-cooperate",
  "how-the-keju-selected-officials",
  "how-search-engines-rank-pages",
  "is-the-golden-ratio-real",
  "why-children-draw-that-way",
  "can-children-wait",
  "what-keeps-us-going",
  "what-a-smartwatch-can-measure",
  "why-projects-run-late",
  "how-online-ads-pay-a-page",
  "what-couples-arguments-predict",
  "why-3d-prints-fail",
  "why-performance-ratings-go-wrong",
  "what-switching-tasks-costs",
  "how-genes-become-traits",
  "how-negotiation-works",
  "how-gps-finds-you",
  "how-a-home-language-gets-lost",
  "what-consciousness-is",
  "how-prices-are-chosen",
  "why-some-things-go-viral",
  "will-anyone-want-it",
  "how-attachment-works",
  "what-tests-measure",
  "how-money-changed-shape",
  "how-tap-water-reaches-you",
  "how-courts-decide",
  "how-religions-spread",
  "how-bacteria-beat-antibiotics",
  "how-the-solar-system-formed",
  "how-rocks-form",
  "how-fluids-flow",
  "why-cities-grow",
  "where-wastewater-goes",
  "why-learning-a-language-is-hard",
  "why-inventions-spread-slowly",
  "why-rhythm-moves-us",
  "how-coffee-and-tea-extract",
  "how-a-camera-makes-a-picture",
  "what-plastic-is",
  "what-standard-deviation-means",
  "what-causes-the-northern-lights",
  "how-film-editing-works",
  "what-killed-the-dinosaurs",
  "what-is-eulers-number",
  "how-gravity-bends-time",
  "how-leverage-cuts-both-ways",
  "how-a-trade-gets-done",
  "what-dark-matter-is",
  "how-lost-scripts-are-read",
  "why-ships-float",
  "why-achilles-catches-the-tortoise",
  "how-qr-codes-work",
  "what-caused-the-french-revolution",
  "how-hurricanes-form",
  "how-carbon-dating-works",
  "where-is-everybody",
  "how-poems-keep-time",
  "what-causes-ice-ages",
  "why-oil-and-water-dont-mix",
  "why-volcanoes-erupt",
  "why-things-keep-spinning",
  "how-buildings-survive-earthquakes",
  "what-entanglement-is",
  "how-the-pyramids-were-built",
  "what-the-columbian-exchange-changed",
  "how-radar-works",
  "how-cells-divide",
  "how-cells-make-energy",
  "which-shapes-tile-a-floor",
  "how-trains-stay-on-track",
  "why-chocolate-turns-white",
  "why-concrete-hardens",
  "how-instruments-make-sound",
  "how-elevators-work",
  "how-many-languages-are-there",
  "why-bicycles-stay-upright",
  "how-lightning-forms",
  "do-animals-have-language",
  "is-time-travel-possible",
  "what-is-the-trolley-problem",
  "how-paint-colours-mix",
  "why-popcorn-pops",
  "why-onions-make-you-cry",
  "how-cheese-is-made",
  "how-paper-folds",
  "how-machine-translation-works",
  "why-english-spelling-is-strange",
  "how-animation-works",
  "are-we-living-in-a-simulation",
  "why-salt-melts-ice",
  "how-tunnels-are-built-underwater",
  "why-an-hour-has-sixty-minutes",
  "why-you-cannot-divide-by-zero",
  "is-pascals-wager-a-good-bet",
  "what-the-turing-test-shows",
  "which-came-first-chicken-or-egg",
  "how-vinyl-records-work",
  "why-we-cannot-remember-being-babies",
  "how-fake-paintings-are-caught",
  "does-birth-order-shape-personality",
  "how-porcelain-is-made",
  "how-children-learn-to-count",
  "how-brunelleschis-dome-was-built",
  "is-math-invented-or-discovered",
  "why-so-many-people-share-a-surname",
  "how-children-learn-to-read",
  "why-some-countries-drive-on-the-left",
  "how-jpeg-shrinks-a-photo",
  "why-the-tower-of-pisa-leans",
  "why-soda-fizzes",
  "how-braille-works",
  "why-food-goes-bad",
  "what-blood-pressure-means",
  "why-teeth-decay",
  "why-we-change-the-clocks",
  "how-sailors-found-longitude",
  "how-to-split-things-fairly",
  "what-is-newcombs-paradox",
  "why-jam-sets",
  "when-crowds-are-wise",
  "are-some-infinities-bigger",
  "what-is-common-knowledge",
  "how-kidneys-clean-blood",
  "how-digestion-works",
  "what-newborns-can-see",
  "why-babies-love-peekaboo",
  "how-babies-learn-to-walk",
  "how-children-read-minds",
  "why-people-are-taller-than-before",
  "is-sign-language-universal",
  "how-cancer-starts",
  "how-green-screen-works",
  "what-makes-a-story-suspenseful",
  "what-is-the-raven-paradox",
  "does-praise-help-children",
  "why-concert-halls-sound-good",
  "why-hair-turns-grey",
  "how-knitting-and-weaving-work",
  "do-job-interviews-predict-performance",
  "how-canal-locks-work",
  "how-roman-aqueducts-worked",
  "when-is-a-true-belief-knowledge",
  "how-a-young-brain-grows",
  "why-play-is-learning",
  "scarcity-moves"
];

/* 默认版本开关（2026-11-19 增设，Yangyu：「让 Claude Code 开发的版本都作为默认版本」；细则 specs/claude-code-editions.md「默认版本」）。
 *   "claude-code"  有 Claude Code 平行版（variants/claude-code/<slug>/）的课，页面级链接都指向平行版：
 *                  首页卡片、精选、分类/子主题视图（含 /<分类>/<子主题>/ 目录页）、首页搜索的页面结果和不带锚点的概念结果、
 *                  手写页上的《标题》自动链接、模板页里不带锚点的 [[slug]] 和「相关页面」。
 *   "original"     恢复原来的行为：所有链接都指向原版地址 <分类>/<子主题>/<slug>/。
 * 带锚点的链接（图谱概念与边、带锚点的搜索结果、[[slug#anchor]]、长文里的深链）和「被这些页面引用」始终指向原版，
 * 原版地址不重定向。某页不跟开关走：在它的 page.json 写 "defaultEdition": "original"（原版本身就是 Claude Code 写的页面，
 * 由 page-provenance.json 自动识别，也不跟）。哪些页有平行版由 scripts/build-registry.cjs 检测，写进下面生成的
 * KNOWLEDGE_PAGES（editions、defaultEdition 两个字段），不手写。
 * 改了这一行之后跑：node scripts/build-registry.cjs && node scripts/build-site-nav.cjs && node scripts/build-pages.cjs --all，
 * 并把首页 index.html 里 pages.config.js 的 ?v= 缓存键改新。 */
window.KNOWLEDGE_DEFAULT_EDITION = "claude-code";

/* 解析器：一个已登记页面的页面级链接该去哪（站点根目录下的相对路径）。page 是 KNOWLEDGE_PAGES 的一行，
 * edition 是开关的值。首页直接调用；scripts/lib/editions.cjs 在构建时调用同一个函数，
 * scripts/build-site-nav.cjs 把它原样写进 site-nav-data.js 给手写页的自动链接用。只在这里改。 */
window.knowledgeEditionPath = function (page, edition) {
  var alt = page && page.editions && edition && edition !== "original" ? page.editions[edition] : null;
  return alt && page.defaultEdition !== "original" ? alt : page.path;
};

/* ===== GENERATED: KNOWLEDGE_PAGES ===== written by scripts/build-registry.cjs from every page.json that has a "status".
 * Do not edit between this banner and the END marker: node scripts/build-registry.cjs --check fails on any hand edit.
 * To register a page, write <category>/<subtopic>/<slug>/page.json (AGENTS.md, specs/essays.md「Registering」),
 * then run node scripts/build-registry.cjs. A row already pasted here by hand: node scripts/build-registry.cjs --adopt
 * moves it into a page.json. Categories, subtopics, FEATURED and ESSAYS above stay hand-edited. */
window.KNOWLEDGE_PAGES = [
  {
    slug: "frozen-bubble",
    title: { zh: "冰冻泡泡怎么做，为什么会结出冰花", en: "How to Make Frozen Soap Bubbles, and Why They Freeze" },
    desc: { zh: "做冰冻泡泡，要远低于 −6.5°C 的静止空气、结冰的接触面，以及水、甘油和洗洁精的配方。照步骤动手，再看冰晶为什么会沿着膜漂动。", en: "Frozen soap bubbles need still air well below −6.5 °C, an icy surface and a water, glycerol and soap mix. Follow the steps, then see why the crystals drift." },
    tags: [{ zh: "相变", en: "Phase Change" }, { zh: "表面张力", en: "Surface Tension" }],
    category: "physics", subtopic: "thermal", stage: "junior", status: "live", path: "physics/thermal/frozen-bubble/", created: "2026-10-26"
  },
  {
    slug: "power-converters",
    title: { zh: "升压与降压 · 能量去哪了？", en: "Buck & Boost · Follow the Energy" },
    desc: { zh: "从电感、电容与开关出发，走完 Buck / Boost 的电流回路，推导电压比例并核对功率账本。", en: "Explore inductors, capacitors and switches; trace buck and boost current paths, derive voltage ratios and balance power." },
    tags: [{ zh: "电路", en: "Circuits" }, { zh: "能量守恒", en: "Energy Conservation" }],
    category: "physics", subtopic: "circuits", stage: "university", status: "live", path: "physics/circuits/power-converters/", created: "2026-10-18",
    editions: { "claude-code": "variants/claude-code/power-converters/" }, defaultEdition: "original"
  },
  {
    slug: "atlas",
    title: { zh: "知识地图 · 概念与联系", en: "Knowledge Atlas · Concepts & Connections" },
    desc: { zh: "搜一个不懂的词，直接打开讲它的那一步；或者从一个问题出发，沿着概念之间的联系走。覆盖数学、物理、化学、生命、地球与太空、计算与社会，每条关系都写明为什么相连，并附来源。", en: "Search a term you do not understand and open the step of a lesson that explains it, or start from a question and follow the connections between ideas — across mathematics, physics, chemistry, life, the Earth and space, computing and society. Every connection says why it holds, with its source." },
    tags: [{ zh: "概念搜索", en: "Concept Search" }, { zh: "概念关系", en: "Concept Connections" }, { zh: "探索路线", en: "Exploration Routes" }],
    category: "math", stage: "university", status: "live", path: "atlas/", created: "2026-10-18"
  },
  {
    slug: "leetcode",
    title: { zh: "LeetCode · 一步一步想出来", en: "LeetCode · Reason Your Way to the Solution" },
    desc: { zh: "从手算、猜测与反例出发，逐步推导算法，再用 Python 实现。首篇 2916：从子数组到区间更新、平方和与懒标记。", en: "Derive algorithms through small examples, predictions and counterexamples, then implement them in Python. First lesson: 2916, from subarrays to interval updates and lazy propagation." },
    tags: [{ zh: "算法推导", en: "Algorithm Derivation" }, { zh: "交互题解", en: "Interactive Lessons" }, { zh: "Python", en: "Python" }],
    category: "leetcode", stage: "university", status: "live", path: "leetcode/", created: "2026-10-17"
  },
  {
    slug: "fable-flight",
    title: { zh: "寓言乘风，梦在舞动", en: "Let Fable take Flight" },
    desc: { zh: "深夜的图书馆，两万四千页寓言乘风飞舞。Three.js 实时短片：建筑、纹理、钢琴与纸声全部由代码生成。", en: "A midnight library where 24,000 pages of fable take to the air. A real-time Three.js short film; architecture, textures, piano and paper sounds are all generated in code." },
    tags: [{ zh: "Three.js", en: "Three.js" }, { zh: "实时短片", en: "Real-time Film" }, { zh: "程序化生成", en: "Procedural" }],
    category: "demos", stage: "university", status: "live", path: "demos/fable-flight/", created: "2026-11-11"
  },
  {
    slug: "scarcity-moves",
    title: { zh: "稀缺会搬家", en: "Scarcity Moves" },
    desc: { zh: "十个经济学的基本道理，每个配一个可以动手的小模型；再用它们推演 AI 普及之后，工作、收入和稀缺会怎样变化。", en: "Ten core ideas of economics, each with a hands-on model, then applied to what happens to work, income and scarcity once AI is everywhere." },
    tags: [{ zh: "经济学", en: "Economics" }, { zh: "AI 与社会", en: "AI & Society" }, { zh: "交互长文", en: "Interactive Essay" }],
    category: "demos", stage: "university", status: "live", path: "demos/scarcity-moves/", created: "2026-11-11"
  },
  {
    slug: "numbers-lie",
    title: { zh: "数字没有说谎，结论却错了", en: "Every Number Was True, and the Conclusion Was Still Wrong" },
    desc: { zh: "九种让真数字推出假结论的方式：均值回归、小样本、幸存者、多重比较、辛普森悖论、基础比率、相对风险、长尾平均和古德哈特定律。每一种都配一个小模型，先亲手造出错觉，再亲手关掉它。", en: "Nine ways true numbers lead to false conclusions: regression to the mean, small samples, survivorship, many comparisons, Simpson's paradox, base rates, relative risk, long-tailed averages and Goodhart's law. Each comes with a small model: produce the illusion yourself, then switch it off." },
    tags: [{ zh: "统计陷阱", en: "Statistical Fallacies" }, { zh: "均值回归", en: "Regression to the Mean" }, { zh: "辛普森悖论", en: "Simpson's Paradox" }, { zh: "幸存者偏差", en: "Survivorship Bias" }, { zh: "长文", en: "Long-form Essay" }],
    category: "probability", subtopic: "everyday", stage: "senior", status: "live", path: "probability/everyday/numbers-lie/", created: "2026-11-11"
  },
  {
    slug: "body-in-balance",
    title: { zh: "身体是怎么稳住的", en: "How the Body Keeps Things Steady" },
    desc: { zh: "进和出一直在变，身体却把血糖、体温、药量守在很窄的范围里。九个可以拖动的模型：半衰期与平台、酒精、血糖反馈、发烧、治疗窗、心脏、抗生素和群体免疫。", en: "Inputs and outputs never stop changing, yet the body keeps glucose, temperature and drug levels in narrow ranges. Nine models you can push: half-life and plateau, alcohol, glucose feedback, fever, the therapeutic window, the heart, antibiotics and herd immunity." },
    tags: [{ zh: "稳态", en: "Homeostasis" }, { zh: "药代动力学", en: "Pharmacokinetics" }, { zh: "负反馈", en: "Negative Feedback" }, { zh: "长文", en: "Long-form Essay" }],
    category: "biology", subtopic: "body", stage: "senior", status: "live", path: "biology/body/body-in-balance/", created: "2026-11-11"
  },
  {
    slug: "inside-a-phone",
    title: { zh: "一部手机里的十个道理", en: "Ten Ideas Inside One Phone" },
    desc: { zh: "定位、朝向、触摸、拍照、显示、压缩、上网、纠错、切换、电量：每个功能都是一次对极小量的测量，加上一个把信号从噪声里分出来的办法。十章，十个可以动手的模型。", en: "Location, orientation, touch, camera, screen, compression, radio, error correction, handover and battery: each feature measures something tiny and uses one trick to pull signal out of noise. Ten chapters, each with a model you can push around." },
    tags: [{ zh: "GPS", en: "GPS" }, { zh: "传感器", en: "Sensors" }, { zh: "噪声", en: "Noise" }, { zh: "无线通信", en: "Wireless" }, { zh: "颜色视觉", en: "Colour vision" }, { zh: "电池", en: "Batteries" }, { zh: "手机", en: "Cell Phones" }, { zh: "手机是怎么工作的", en: "How Do Cell Phones Work" }],
    category: "tech", subtopic: "devices", stage: "senior", status: "live", path: "tech/devices/inside-a-phone/", created: "2026-11-11"
  },
  {
    slug: "where-money-comes-from",
    title: { zh: "钱是从哪里来的", en: "Where Money Comes From" },
    desc: { zh: "你账户里的数字不是金库里的钞票。它是谁的欠条、怎样被贷款造出来、为什么银行会被挤兑、为什么每年能买的东西少一点。八个可以拖动的模型。", en: "The number in your bank account is not a pile of notes in a vault. Whose IOU it is, how loans create it, why banks can be run, and why it buys a little less each year, in eight models you can push around." },
    tags: [{ zh: "货币", en: "Money" }, { zh: "银行", en: "Banking" }, { zh: "通货膨胀", en: "Inflation" }, { zh: "利率", en: "Interest rates" }, { zh: "汇率", en: "Exchange rates" }, { zh: "长文", en: "Long-form essay" }],
    category: "economics", subtopic: "money", stage: "senior", status: "live", path: "economics/money/where-money-comes-from/", created: "2026-11-11"
  },
  {
    slug: "same-votes-different-winner",
    title: { zh: "同一批选票，不同的赢家 · 投票规则与公平", en: "Same Ballots, Different Winner · Voting Rules and Fairness" },
    desc: { zh: "同一批选民的偏好，换一种数票的方法就换一个赢家。十一个可以动手的模型：搅局者、中位选民、多数循环、策略投票、阿罗定理、阿拉巴马悖论、画选区、陪审团定理。", en: "The same voters' preferences, counted another way, crown another winner. Eleven hands-on models: spoilers, the median voter, majority cycles, strategic voting, Arrow's theorem, the Alabama paradox, district lines and the jury theorem." },
    tags: [{ zh: "投票规则", en: "Voting Rules" }, { zh: "社会选择", en: "Social Choice" }, { zh: "阿罗定理", en: "Arrow's Theorem" }, { zh: "孔多塞悖论", en: "Condorcet Paradox" }, { zh: "选区划分", en: "Redistricting" }, { zh: "席位分配", en: "Apportionment" }],
    category: "society", subtopic: "civics", stage: "senior", status: "live", path: "society/civics/same-votes-different-winner/", created: "2026-11-11"
  },
  {
    slug: "switches-that-compute",
    title: { zh: "一堆开关是怎么学会算数的", en: "How a Pile of Switches Learned to Do Arithmetic" },
    desc: { zh: "只用一种开或关的开关，逐门搭出逻辑门、加法器、记忆、时钟，直到一台能照程序做乘法的 16 字节小机器；每个电路都在页面里逐门模拟。", en: "From one on/off switch, build gates, an adder, memory, a clock and finally a 16-byte machine that multiplies by following a program; every circuit is simulated gate by gate on the page." },
    tags: [{ zh: "逻辑门", en: "Logic Gates" }, { zh: "二进制", en: "Binary" }, { zh: "加法器", en: "Adder" }, { zh: "触发器与时钟", en: "Flip-Flops & Clocks" }, { zh: "计算机组成", en: "Computer Architecture" }, { zh: "浮点数", en: "Floating Point" }],
    category: "computing", subtopic: "systems", stage: "senior", status: "live", path: "computing/systems/switches-that-compute/", created: "2026-11-11"
  },
  {
    slug: "what-is-a-black-hole",
    title: { zh: "黑洞到底是什么", en: "What Is a Black Hole, Really?" },
    desc: { zh: "把一团质量压进 2GM/c² 以内会怎样？九个可以拖动的模型：逃逸速度追上光速、黑洞不会“吸”（除非你进到 3 r_s 以内）、相对论轨道、潮汐撕裂、时间变慢、比视界大的影子，以及恒星轨道和引力波这些证据。", en: "What happens when a mass is squeezed inside 2GM/c²? Nine models you can push: escape speed reaching light speed, why black holes don't suck (until you are within 3 r_s), relativistic orbits, tidal stretching, slowed clocks, a shadow bigger than the horizon, and the evidence from stellar orbits and gravitational waves." },
    tags: [{ zh: "黑洞", en: "Black Holes" }, { zh: "引力", en: "Gravity" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "astronomy", stage: "senior", status: "live", path: "earth/astronomy/what-is-a-black-hole/", created: "2026-11-11"
  },
  {
    slug: "how-vaccines-work",
    title: { zh: "疫苗是怎么保护人的", en: "How Vaccines Protect You and the People Around You" },
    desc: { zh: "疫苗里没有杀病毒的药，它凭什么让你少生病，又凭什么护住打不了针的婴儿？七个可以拖动的模型：和病毒赛跑、第二针为什么又快又多、防感染与防重症、“95% 有效”的算法、病例里为什么多数打过疫苗、需要多少人接种、保护消退。", en: "A vaccine contains no drug that kills the virus, so how does it keep you from getting ill, and how does it protect a baby too young for the jab? Seven models you can push: the race against the virus, why the second dose is faster and bigger, infection versus severe disease, what \"95% effective\" means, why most cases can be vaccinated people, the coverage needed, and waning." },
    tags: [{ zh: "疫苗", en: "Vaccines" }, { zh: "免疫应答", en: "Immune Response" }, { zh: "群体免疫", en: "Herd Immunity" }, { zh: "长文", en: "Long-form Essay" }],
    category: "biology", subtopic: "body", stage: "senior", status: "live", path: "biology/body/how-vaccines-work/", created: "2026-11-11"
  },
  {
    slug: "why-the-planet-warms",
    title: { zh: "一点点二氧化碳 · 地球为什么会变暖", en: "A Little CO₂ · Why the Planet Warms" },
    desc: { zh: "空气里每一万个分子只有四个多是二氧化碳，它怎么能让整个地球变暖？七个可以拖动的模型：能量收支、一层毯子、越高越冷、“已经饱和”、反馈、敏感度区间和海洋的拖延。只讲物理，不做预测。", en: "Only about four in every ten thousand air molecules are CO₂, so how can it warm a whole planet? Seven models you can push: the energy budget, one blanket layer, emitting from higher up, \"already saturated\", feedbacks, the sensitivity range and the ocean's lag. Physics only, no projections." },
    tags: [{ zh: "温室效应", en: "Greenhouse Effect" }, { zh: "能量平衡", en: "Energy Balance" }, { zh: "气候敏感度", en: "Climate Sensitivity" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "climate", stage: "senior", status: "live", path: "earth/climate/why-the-planet-warms/", created: "2026-11-11"
  },
  {
    slug: "why-the-sky-is-blue",
    title: { zh: "天为什么是蓝的", en: "Why Is the Sky Blue?" },
    desc: { zh: "天是蓝的，落日是红的，云是白的，火星的天是黄褐的。九个可以拖动的模型：光子穿过空气、1/λ⁴、天空光的光谱、眼睛为什么不认紫、落日、整片天空、从分子到云滴的颗粒、火星的天空，以及多次散射和臭氧。", en: "The sky is blue, sunsets are red, clouds are white and the Martian sky is butterscotch. Nine models you can push: photons crossing the air, 1/λ⁴, the skylight spectrum, why the eye doesn't see violet, sunset, the whole sky, particles from molecules to cloud drops, the sky of Mars, and multiple scattering and ozone." },
    tags: [{ zh: "瑞利散射", en: "Rayleigh Scattering" }, { zh: "米氏散射", en: "Mie Scattering" }, { zh: "色度学", en: "Colorimetry" }, { zh: "大气光学", en: "Atmospheric Optics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "physics", subtopic: "optics", stage: "senior", status: "live", path: "physics/optics/why-the-sky-is-blue/", created: "2026-11-11"
  },
  {
    slug: "where-a-mortgage-payment-goes",
    title: { zh: "每个月的房贷，钱到底还到哪儿去了", en: "Where Does Your Mortgage Payment Actually Go?" },
    desc: { zh: "一笔房贷每个月的钱，一部分付利息，一部分减本金。八个可以拖动的模型：名义利率与实际利率、月供公式、还款表、等额本金与等额本息、提前还款、利率变动、分期手续费的真实年利率、通胀与机会成本。", en: "Each month's mortgage payment splits into interest and principal. Eight models you can push: nominal and effective rates, the payment formula, the amortisation schedule, equal-principal versus equal-payment, prepaying, a rate change, the true annual rate of a flat-fee instalment plan, and inflation and opportunity cost." },
    tags: [{ zh: "房贷", en: "Mortgage" }, { zh: "利率", en: "Interest rates" }, { zh: "复利", en: "Compound interest" }, { zh: "年化利率", en: "APR" }, { zh: "长文", en: "Long-form essay" }],
    category: "economics", subtopic: "money", stage: "senior", status: "live", path: "economics/money/where-a-mortgage-payment-goes/", created: "2026-11-11"
  },
  {
    slug: "why-fermented-tofu-tastes-good",
    title: { zh: "酱豆腐为什么好吃", en: "Why Fermented Tofu Tastes Good" },
    desc: { zh: "豆腐几乎没有味道，长霉、加盐、放几个月却变得很鲜。松花蛋里没有微生物，为什么也走到了差不多的地方？七个可以拖动的模型：切链、两种酶、鲜味相乘、盐和水分活度、气味活度值、碱渗进蛋里、稀释后还剩什么味。", en: "Tofu has almost no taste, yet mould, salt and a few months make it rich and savoury. A century egg gets somewhere similar with no microbes at all. Seven models you can push: cutting protein chains, two kinds of enzyme, umami synergy, salt and water activity, odour activity values, alkali soaking into an egg, and what you still smell after dilution." },
    tags: [{ zh: "发酵", en: "Fermentation" }, { zh: "鲜味", en: "Umami" }, { zh: "食品化学", en: "Food Chemistry" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "flavor", stage: "senior", status: "live", path: "food/flavor/why-fermented-tofu-tastes-good/", created: "2026-11-12"
  },
  {
    slug: "how-soy-sauce-gets-its-flavor",
    title: { zh: "酱油是怎么酿出来的", en: "How Soy Sauce Gets Its Flavor" },
    desc: { zh: "黄豆、小麦、盐和水单独都不鲜、不香、不黑，放在一起半年却成了酱油。三关：两三天制曲养出酶、几个月盐水里乳酸菌和酵母接力、最后几十分钟加热。六个可以拖动的模型，还讲清瓶子上的氨基酸态氮怎么分等级、一勺里有多少钠。", en: "Soybeans, wheat, salt and water are each bland, pale and odourless, yet half a year together turns them into soy sauce. Three stages: two or three days of koji to grow the enzymes, months in brine as lactic bacteria hand over to yeast, and a final heating. Six models you can push, plus what the amino-acid nitrogen number on the label grades and how much sodium is in a spoonful." },
    tags: [{ zh: "发酵", en: "Fermentation" }, { zh: "酱油", en: "Soy Sauce" }, { zh: "食品化学", en: "Food Chemistry" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "flavor", stage: "senior", status: "live", path: "food/flavor/how-soy-sauce-gets-its-flavor/", created: "2026-11-12"
  },
  {
    slug: "how-hybrid-attention-remembers",
    title: { zh: "混合注意力是怎么“记住”长文的", en: "How Hybrid Attention Models Remember" },
    desc: { zh: "为什么标准大模型读得越长，内存账单就按长度线性变厚？从 KV Cache、矩阵结合律、快权重容量上限、Delta 擦写规则、Gated DeltaNet 遗忘门到 3:1 混合注意力与屋顶线吞吐，用九个可动手模型一路讲透。", en: "Why does a standard LLM memory bill grow linearly with context length? Walk through KV cache accounting, matrix associativity, fast-weight capacity limits, the delta rule, Gated DeltaNet, 3:1 hybrids, and roofline decode speed in nine live models." },
    tags: [{ zh: "混合注意力", en: "Hybrid Attention" }, { zh: "线性注意力", en: "Linear Attention" }, { zh: "KV Cache", en: "KV Cache" }, { zh: "Gated DeltaNet", en: "Gated DeltaNet" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/how-hybrid-attention-remembers/", created: "2026-11-13"
  },
  {
    slug: "why-compute-waits-for-memory",
    title: { zh: "为什么计算一直在等内存", en: "Why Compute Waits for Memory" },
    desc: { zh: "处理器每秒能算上千万亿次，为什么运行起来却常常大部分时间都在等内存？十个交互模型带你从五级流水线、缓存模拟器、矩阵分块、内存墙与利特尔法则，一路走到屋顶线模型、大模型推理和 HBM4 前沿。", en: "Processors can execute quadrillions of operations per second, yet spend most of their time waiting for memory. Ten interactive models trace the bottleneck from a 5-stage pipeline and set-associative cache to tiled matmul, Little's Law, the Roofline model, LLM inference, and HBM4." },
    tags: [{ zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "内存墙", en: "Memory Wall" }, { zh: "缓存与局部性", en: "Cache & Locality" }, { zh: "屋顶线模型", en: "Roofline Model" }, { zh: "HBM 与 AI 芯片", en: "HBM & AI Chips" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/why-compute-waits-for-memory/", created: "2026-11-13"
  },
  {
    slug: "why-nvme-is-fast",
    title: { zh: "NVMe 为什么这么快", en: "Why NVMe Is So Fast" },
    desc: { zh: "同样是闪存颗粒，为什么换上 NVMe 协议和 PCIe 通道就能快出好几倍？八个交互模型带你从延迟拆解、总线宽度、64K 并行队列、环形门铃、NAND 多通道、写放大与 Trim、轮询与中断，一路走到 PCIe 6.0 与 GPUDirect 前沿。", en: "Why does switching from SATA/AHCI to NVMe over PCIe multiply storage speed? Eight interactive models trace the shift from latency breakdown, bus lanes, and 64K parallel queues to ring buffers, NAND channels, write amplification, polling, and PCIe 6.0 GPUDirect." },
    tags: [{ zh: "NVMe", en: "NVMe" }, { zh: "存储系统", en: "Storage Systems" }, { zh: "PCIe", en: "PCIe" }, { zh: "SSD 原理", en: "SSD Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/why-nvme-is-fast/", created: "2026-11-14"
  },
  {
    slug: "what-a-drive-is-made-of",
    title: { zh: "硬盘里到底是什么", en: "What a Drive Is Made Of" },
    desc: { zh: "机械硬盘和固态硬盘里装的东西完全不同，电脑却用同一套方式读它们。八个可以拖动的模型：编了号的扇区、寻道和转动、叠瓦磁道、闪存单元里的电压层、纠错码和寿命、闪存翻译层、接口与协议的分层地图、一次读取的时间花在哪。", en: "A hard disk and a solid-state drive contain completely different things, yet the computer reads both the same way. Eight models you can push: numbered sectors, seek and rotation, shingled tracks, voltage levels in a flash cell, error correction and lifetime, the flash translation layer, a layered map of connectors and protocols, and where the time of one read goes." },
    tags: [{ zh: "存储系统", en: "Storage Systems" }, { zh: "机械硬盘", en: "Hard Disk Drives" }, { zh: "固态硬盘", en: "Solid-State Drives" }, { zh: "闪存", en: "NAND Flash" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/what-a-drive-is-made-of/", created: "2026-11-14"
  },
  {
    slug: "how-sata-works",
    title: { zh: "SATA 为什么用了二十多年", en: "Why SATA Has Lasted Over Twenty Years" },
    desc: { zh: "一根七针的数据线、一套 2004 年定下的主机接口，为什么到 2026 年还接在最大的机械硬盘上？七个可以拖动的模型：并行总线的时序预算、8b/10b 编码器、一条读命令的帧、旋转盘片上的 NCQ、链路省电、端口倍增器、机械硬盘和 6 Gb/s 的距离。", en: "Why is a seven-pin data cable, with a host interface fixed in 2004, still what the largest hard drives plug into in 2026? Seven models you can drag: the timing budget of a parallel bus, an 8b/10b encoder, the frames of one read command, NCQ on a spinning platter, link power states, a port multiplier, and how far a hard disk is from 6 Gb/s." },
    tags: [{ zh: "SATA", en: "SATA" }, { zh: "存储系统", en: "Storage Systems" }, { zh: "机械硬盘", en: "Hard Disk Drives" }, { zh: "串行链路", en: "Serial Links" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-sata-works/", created: "2026-11-14"
  },
  {
    slug: "how-sas-works",
    title: { zh: "服务器硬盘为什么用 SAS", en: "Why Server Drives Use SAS" },
    desc: { zh: "同样的盘片，SATA 版和 SAS 版装进机房，为什么服务器偏偏要 SAS？七个可以拖动的模型：一条 SCSI 命令的字节、一次读要开几次连接、两条路径的可用度、扩展器后面的扇出、宽端口的四条道、T10 PI 的 8 字节校验、24G 的纠错码。", en: "The same platters ship as SATA and as SAS drives; why do servers insist on SAS? Seven models you can drag: the bytes of one SCSI command, how many connections one read opens, the availability of two paths, fan-out behind an expander, the four lanes of a wide port, the 8-byte T10 PI check, and the error-correcting code of 24G." },
    tags: [{ zh: "SAS", en: "SAS" }, { zh: "SCSI", en: "SCSI" }, { zh: "存储系统", en: "Storage Systems" }, { zh: "串行链路", en: "Serial Links" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-sas-works/", created: "2026-11-14"
  },
  {
    slug: "how-usb-drives-talk",
    title: { zh: "移动硬盘为什么跑不满", en: "Why a USB Drive Never Hits Its Label" },
    desc: { zh: "一块能跑 7 GB/s 的 NVMe 固态装进 USB 硬盘盒，为什么只剩几百 MB/s 到两三 GB/s？包装上的 Gen 2×2、40Gbps 说的是什么？九个可以拖动的模型：USB 2.0 的微帧、从名字到线速、Bulk-Only 的一问一答、UASP 的队列、桥接链条上的瓶颈、发热降速、雷电与 USB4 的 PCIe 隧道、U 盘里的几颗闪存。", en: "Why does a 7 GB/s NVMe SSD in a USB enclosure measure a few hundred MB/s to two or three GB/s, and what do “Gen 2×2” and “40Gbps” on the box mean? Nine models you can drag: the USB 2.0 microframe, from a name to the line rate, Bulk-Only’s one-at-a-time exchange, UASP’s queue, the bottleneck along the bridge chain, thermal throttling, the PCIe tunnel of Thunderbolt and USB4, and the few dies inside a flash drive." },
    tags: [{ zh: "USB", en: "USB" }, { zh: "存储系统", en: "Storage Systems" }, { zh: "移动硬盘", en: "External Drives" }, { zh: "雷电与 USB4", en: "Thunderbolt and USB4" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-usb-drives-talk/", created: "2026-11-15"
  },
  {
    slug: "storage-over-a-network",
    title: { zh: "隔着网线的硬盘", en: "Drives Across a Wire" },
    desc: { zh: "硬盘插在别的机器里，你的电脑为什么能把它当成自己的盘？NAS 和 SAN 差在哪，数据中心为什么把 NVMe 搬到网线上？九个可以拖动的模型：改一个字节的三种代价、小文件和往返时间、iSCSI 的 R2T、光纤通道的信用、每一跳的延迟账、丢包的代价、NVMe-oF 的消息、两条路径的排队、三副本和纠删码。", en: "Why can your computer use a disk that sits in another machine as if it were its own? How do NAS and SAN differ, and why do data centres put NVMe on the network? Nine models you can drag: what changing one byte costs at three levels, small files and round trips, iSCSI's R2T, Fibre Channel credits, the latency of each hop, the cost of a lost packet, NVMe-oF's messages, queueing on two paths, and replication versus erasure coding." },
    tags: [{ zh: "网络存储", en: "Network Storage" }, { zh: "iSCSI", en: "iSCSI" }, { zh: "NVMe-oF", en: "NVMe-oF" }, { zh: "存储系统", en: "Storage Systems" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/storage-over-a-network/", created: "2026-11-15"
  },
  {
    slug: "how-pcie-works",
    title: { zh: "PCIe 为什么能一代一代翻倍", en: "Why PCIe Keeps Doubling" },
    desc: { zh: "显卡、固态、网卡都插在 PCIe 上。这条总线二十多年里速度翻了六次，靠的是什么？一次读写在线上到底发生了什么？十个可以拖动的模型：链路协商、TLP 包头、信用流控、ACK/NAK 重发、开机枚举、MSI 中断、走线损耗、PAM4 眼图、FEC 和 FLIT。", en: "Graphics cards, SSDs and network cards all plug into PCIe. Its speed has doubled six times in over twenty years: how, and what actually happens on the wire during one read or write? Ten models you can drag: link negotiation, TLP headers, credit flow control, ACK/NAK replay, enumeration, MSI interrupts, trace loss, PAM4 eyes, FEC and FLITs." },
    tags: [{ zh: "PCIe", en: "PCIe" }, { zh: "计算机总线", en: "Computer Buses" }, { zh: "信号完整性", en: "Signal Integrity" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-pcie-works/", created: "2026-11-15"
  },
  {
    slug: "how-a-computer-is-wired",
    title: { zh: "电脑里的零件是怎么连起来的", en: "How the Parts of a Computer Are Wired Together" },
    desc: { zh: "CPU、内存、显卡、硬盘、USB 口，各自走的是哪条路？为什么早年的电脑是一根大家共用的总线，今天却变成一张点对点的网？八个可以拖动的模型和八张结构图：PCI 总线的时间账、反射波与负载、北桥的汇合点、两路服务器的远近内存、芯片组上行链路、片上环形与网格、芯粒之间的能耗、I²C 上拉电阻。", en: "Which path do the CPU, memory, graphics card, drives and USB ports each take? Why were early computers built around one bus everyone shared, and why is today's machine a web of point-to-point links? Eight models you can drag and eight structure diagrams: the PCI bus's time budget, reflected waves and loading, the northbridge as a meeting point, near and far memory in a two-socket server, the chipset uplink, rings and meshes on a die, energy between chiplets, and I²C pull-up resistors." },
    tags: [{ zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "总线与互连", en: "Buses and Interconnects" }, { zh: "主板", en: "Motherboards" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-a-computer-is-wired/", created: "2026-11-15"
  },
  {
    slug: "how-thunderbolt-works",
    title: { zh: "雷电接口是怎么工作的", en: "How Thunderbolt Works" },
    desc: { zh: "一根 USB-C 线，为什么能同时带显示器、网卡、硬盘和充电，还能一台接一台串下去？雷电和 USB4 到底是什么关系？八个可以拖动的模型：CC 线上的分压、带校验的 4 字节包头、一条链路怎么分给几条隧道、菊花链、PAM3 与 3+1 非对称、显示器要多少带宽、PD 怎么谈出 140 瓦、IOMMU 按页开门。", en: "Why can one USB-C cable carry a monitor, a network adapter, a drive and charging at once, and chain one device after another? How do Thunderbolt and USB4 relate? Eight models you can drag: the CC divider, the 4-byte header with its check, how one link is shared among tunnels, the daisy chain, PAM3 and the 3+1 split, what a monitor needs, how PD negotiates 140 W, and the IOMMU's page-sized doors." },
    tags: [{ zh: "USB-C", en: "USB-C" }, { zh: "雷电与 USB4", en: "Thunderbolt and USB4" }, { zh: "接口与总线", en: "Interfaces and Buses" }, { zh: "USB PD 充电", en: "USB Power Delivery" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-thunderbolt-works/", created: "2026-11-15"
  },
  {
    slug: "how-cpu-caches-work",
    title: { zh: "CPU 的三级缓存是怎么工作的", en: "How a CPU's Three Levels of Cache Work" },
    desc: { zh: "内存要等几十纳秒，CPU 一纳秒能做好几件事。几十 KB 到几十 MB 的缓存怎样让它大部分时候不用等？为什么分三级、每级为什么是现在这个大小？十个在真实地址序列上跑的缓存模型：地址怎么拆、相联度与三种缺失、LRU 与 RRIP、写回与写缓冲、包含与排他、L1 的容量上限、预取、MESI 与伪共享、追指针的延迟台阶。", en: "Memory takes tens of nanoseconds and a CPU does several things every nanosecond. How do caches of tens of kilobytes to tens of megabytes keep it from waiting most of the time? Why three levels, and why is each the size it is? Ten cache models run on real address traces: splitting an address, associativity and the three kinds of miss, LRU and RRIP, write-back and write buffers, inclusive and exclusive levels, the limit on L1 size, prefetching, MESI and false sharing, and the latency staircase of a pointer chase." },
    tags: [{ zh: "CPU 缓存", en: "CPU Caches" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "内存层级", en: "Memory Hierarchy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-cpu-caches-work/", created: "2026-11-15"
  },
  {
    slug: "how-a-cpu-runs-a-program",
    title: { zh: "CPU 是怎么运行一个程序的", en: "How a CPU Runs a Program" },
    desc: { zh: "你写的一行代码，最后怎么变成 CPU 里一拍一拍的动作？同一个程序，为什么换一种写法、换一颗 CPU，速度能差好几倍？从指令集这份合同讲起：RISC-V 的寄存器和六种指令格式、把一个循环手工翻译成机器码、单周期数据通路和它的关键路径、五级流水线、数据冒险与转发、分支的代价、性能铁律、x86 怎么在内部拆成小操作，以及 RVA23、Armv9.8、APX 这些 2026 年的前沿。每个模型都是真的：汇编器、指令解释器、逐拍的流水线模拟器。", en: "How does a line of code become clock-by-clock work inside a CPU, and why can the same program run several times faster with different code or a different CPU? Starting from the instruction set as a contract: RISC-V registers and its six instruction formats, hand-compiling a loop to machine code, the single-cycle datapath and its longest path, the five-stage pipeline, data hazards and forwarding, the cost of branches, the iron law of performance, how x86 splits instructions into micro-ops, and the 2026 frontier (RVA23, Armv9.8, APX). Every model is real: an assembler, an instruction interpreter and a cycle-by-cycle pipeline simulator." },
    tags: [{ zh: "指令集", en: "Instruction Sets" }, { zh: "RISC-V", en: "RISC-V" }, { zh: "流水线", en: "Pipelining" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-a-cpu-runs-a-program/", created: "2026-11-15"
  },
  {
    slug: "how-virtual-memory-works",
    title: { zh: "虚拟内存是怎么工作的", en: "How Virtual Memory Works" },
    desc: { zh: "每个程序都以为自己独占一整块从 0 开始的内存，几十个程序却挤在同一条内存里。CPU 每读一个字节都要先翻译地址，为什么还不慢？十一个可以动手的模型：连续分配与外部碎片、页表的大小、x86-64 四级页表逐位走一遍、TLB 与它的覆盖范围、页表遍历缓存、大页、缺页的代价、FIFO 与 LRU 与时钟算法、写时复制、PCID 与 KPTI、虚拟机的二维页表。", en: "Every program believes it has a whole memory to itself, starting at address 0, while dozens of programs share the same physical memory. The CPU translates an address before every byte it reads; why is that not slow? Eleven hands-on models: contiguous allocation and external fragmentation, the size of a page table, an x86-64 four-level walk bit by bit, the TLB and its reach, the page-walk cache, huge pages, the cost of a page fault, FIFO, LRU and the clock algorithm, copy-on-write, PCID and KPTI, and the two-dimensional walk inside a virtual machine." },
    tags: [{ zh: "虚拟内存", en: "Virtual Memory" }, { zh: "操作系统", en: "Operating Systems" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-virtual-memory-works/", created: "2026-11-15"
  },
  {
    slug: "how-a-cpu-guesses-ahead",
    title: { zh: "CPU 是怎么猜着往前跑的", en: "How a CPU Guesses Ahead" },
    desc: { zh: "一条分支要等十几拍才知道往哪走，CPU 却不等：它先猜，猜对了白赚，猜错了推倒重来。它怎么猜得这么准？为什么一颗 CPU 能同时有几百条指令在路上？这种猜测又为什么会泄露秘密？十个模型：1 位与 2 位计数器、排序数组、gshare、TAGE、返回栈、超标量、寄存器重命名与重排序缓冲、窗口大小、Spectre 的玩具机器。", en: "A branch takes a dozen cycles to resolve, and a CPU does not wait: it guesses, gains when right and starts over when wrong. How does it guess so well? Why can one CPU have hundreds of instructions in flight? And why does the guessing leak secrets? Ten models: 1-bit and 2-bit counters, the sorted array, gshare, TAGE, the return stack, superscalar issue, renaming and the reorder buffer, window size, and a toy machine for Spectre." },
    tags: [{ zh: "分支预测", en: "Branch Prediction" }, { zh: "乱序执行", en: "Out-of-order Execution" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-a-cpu-guesses-ahead/", created: "2026-11-15"
  },
  {
    slug: "how-cores-share-memory",
    title: { zh: "多个核心怎么共用一块内存", en: "How Cores Share Memory" },
    desc: { zh: "八个核心各有自己的缓存，却要看到同一块内存。一个核心改了一个数，别的核心怎么知道？为什么两个线程各加一百万次，结果却不是两百万？为什么有的 CPU 上程序对，换一种 CPU 就错？九个可以动手的模型：缓存一致性的两条规矩，MSI、MESI 与 MOESI 的窥探模拟器，目录协议，丢失的更新，CAS 与原子加法，核心之间搬一行要多久，顺序一致性、x86-TSO 与弱内存模型的石蕊测试，以及四种自旋锁的扩展性。", en: "Eight cores each have their own caches, yet must see one memory. When one core changes a number, how do the others find out? Why do two threads that each add one a million times not end at two million? Why does a program that runs correctly on one CPU fail on another? Nine hands-on models: the two rules of cache coherence, a snooping simulator for MSI, MESI and MOESI, directory protocols, the lost update, CAS and fetch-and-add, how long a line takes to move between cores, litmus tests under sequential consistency, x86-TSO and a weak memory model, and how four spinlocks scale." },
    tags: [{ zh: "缓存一致性", en: "Cache Coherence" }, { zh: "内存模型", en: "Memory Models" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "并发", en: "Concurrency" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-cores-share-memory/", created: "2026-11-15"
  },
  {
    slug: "how-a-cpu-does-math",
    title: { zh: "CPU 是怎么算小数的，又怎么一次算一排", en: "How a CPU Does Math: Real Numbers, and Many at Once" },
    desc: { zh: "一块 CPU 每秒做几千亿次小数运算，却连 0.1 都存不准。这篇从 32 个位讲起：浮点数的位怎么排，ulp，舍入，次正规数，抵消，FMA，AI 带进硬件的 FP16、BF16、FP8 和块缩放格式，再到 SIMD、AVX-512、SVE 和矩阵单元。十几个可以动手的模型，数都是逐位算出来的。", en: "A CPU does hundreds of billions of arithmetic operations on fractions every second, yet it cannot even store 0.1 exactly. This essay starts from 32 bits: how the bits of a floating-point number are laid out, ulps, rounding, subnormals, cancellation, FMA, the FP16, BF16, FP8 and block-scaled formats AI brought into hardware, and then SIMD, AVX-512, SVE and matrix units. A dozen hands-on models, every number computed bit by bit." },
    tags: [{ zh: "浮点数", en: "Floating Point" }, { zh: "SIMD", en: "SIMD" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-a-cpu-does-math/", created: "2026-11-16"
  },
  {
    slug: "how-memory-talks",
    title: { zh: "内存是怎么和 CPU 说话的", en: "How Memory Talks to the CPU" },
    desc: { zh: "内存条上写着 DDR5-6400、CL32，频率越高延迟数字反而越大，它到底快了没有？CPU 要一个字节，内存条里发生了哪些事？为什么内存条这么多年还在用一大排并行的线？十个模型：刷新占掉多少时间、一个地址落进哪一行、一个按周期走的 DRAM 命令模拟器、CL 的周期与纳秒、带宽与行命中、bank 组、飞越式布线与训练、片上 ECC 与旁路 ECC、PAM3、行锤与防护。", en: "A DDR5-6400 CL32 module has a bigger latency number than DDR4: is it faster? What happens inside the module when the CPU asks for one byte? Why does memory still use a wide set of parallel wires? Ten models: how much time refresh takes, which row an address lands in, a cycle-by-cycle DRAM command simulator, CL in cycles and nanoseconds, bandwidth against row hits, bank groups, fly-by routing and training, on-die and side-band ECC, PAM3, and row hammer with its defences." },
    tags: [{ zh: "内存", en: "Memory" }, { zh: "内存条", en: "Memory Modules" }, { zh: "DRAM", en: "DRAM" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-memory-talks/", created: "2026-11-15"
  },
  {
    slug: "coherent-interconnects",
    title: { zh: "芯片之间怎么共用内存", en: "How Chips Share Memory" },
    desc: { zh: "一台服务器里的 CPU、GPU、加速卡和内存扩展卡各有各的内存，为什么现在都想共用一块？靠一根 PCIe 线怎么做到缓存一致？几十上百块 GPU 又怎么连成一台机器？九个可以动手的模型：复制还是共享、CXL 数据帧的槽位账、三类设备的消息、内存扩展与冷热分层、内存池、背向作废、一步步走的环形全归约、全归约要多久、纵向与横向扩展；另有 NVLink 对照表和封装里的一致性。", en: "A server's CPU, GPUs, accelerators and memory-expansion cards each have their own memory. Why do they all want to share one, how is a cache kept coherent across a PCIe wire, and how are dozens of GPUs joined into one machine? Nine hands-on models: copy or share, the slot accounting of CXL flits, the messages of the three device types, memory expansion and hot/cold tiering, memory pooling, back-invalidate, ring all-reduce step by step, how long an all-reduce takes, and scale-up versus scale-out; plus an NVLink table and coherence inside one package." },
    tags: [{ zh: "CXL", en: "CXL" }, { zh: "NVLink", en: "NVLink" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "互连", en: "Interconnects" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/coherent-interconnects/", created: "2026-11-15"
  },
  {
    slug: "how-a-gpu-computes",
    title: { zh: "GPU 是怎么算的", en: "How a GPU Computes" },
    desc: { zh: "一块 GPU 有上万个「核」，每个都比 CPU 的核笨得多。它是怎么把一张图、一次矩阵乘法拆给这么多笨核同时做的？为什么同一段代码，写法稍微一变，GPU 上能慢好几倍？十个可以动手的模型：缓存和多线程两种藏延迟的办法，把一张图映射到网格、线程块和线程束，线程束调度器逐拍模拟，H100 一个 SM 能养多少线程束，分支发散，合并访存，共享内存的 bank 冲突，分块矩阵乘法的两级屋顶，各种数字格式下张量核心的峰值，以及把三角形光栅化成 2×2 像素组。", en: "A GPU has tens of thousands of \"cores\", each far simpler than a CPU core. How does it split an image or a matrix multiply across so many of them at once? Why can the same code run several times slower on a GPU after a small change in how it is written? Ten hands-on models: caches versus more threads as two ways to hide latency, mapping an image onto a grid of blocks and warps, a cycle-by-cycle warp scheduler, how many warps one H100 SM can hold, branch divergence, memory coalescing, shared-memory bank conflicts, two roofs for a tiled matrix multiply, tensor-core peaks across number formats, and rasterising a triangle into 2×2 pixel quads." },
    tags: [{ zh: "GPU", en: "GPU" }, { zh: "CUDA", en: "CUDA" }, { zh: "并行计算", en: "Parallel Computing" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-a-gpu-computes/", created: "2026-11-15"
  },
  {
    slug: "how-a-computer-boots",
    title: { zh: "电脑是怎么开机的", en: "How a Computer Boots" },
    desc: { zh: "按下电源键到看到登录界面，大约十几秒。一颗刚上电、什么都不知道的 CPU，是怎么找到第一条指令、找到内存、找到硬盘、把操作系统请进来的？它又怎么确认请进来的不是恶意代码？十个可以动手的模型：ATX 电源的上电时序，复位向量的地址，SPI 闪存读一行要多久，开机每一段花多少时间，ACPI 表的校验和，GUID 分区表与 CRC32，安全启动的签名链，撤销一个签过名的引导程序要付什么代价，TPM 的 PCR 扩展，以及叫醒其余核心的时间。", en: "About a dozen seconds pass between pressing the power button and the login screen. How does a CPU that knows nothing find its first instruction, its memory, its disk and the operating system, and how does it make sure what it loads is not malicious? Ten hands-on models: ATX power-on timing, the reset-vector address, how long an SPI flash read takes, where boot time goes, an ACPI table checksum, the GUID partition table with CRC32, the Secure Boot signature chain, the cost of revoking a signed boot loader, TPM PCR extends, and how long it takes to wake the other cores." },
    tags: [{ zh: "开机", en: "Booting" }, { zh: "固件", en: "Firmware" }, { zh: "安全启动", en: "Secure Boot" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-a-computer-boots/", created: "2026-11-15"
  },
  {
    slug: "how-the-os-talks-to-hardware",
    title: { zh: "操作系统是怎么和硬件说话的", en: "How the OS Talks to Hardware" },
    desc: { zh: "程序里写一句 read()，几微秒后数据就从硬盘或网卡那里来了，可用户程序碰不到任何硬件。这句话怎么穿过那堵墙，找到对的驱动和设备，再把结果送回来？九个可以动手的模型：一条指令在哪个特权级会被拦下，系统调用的寄存器约定，一次进出内核要多少周期，读设备寄存器为什么贵，中断、轮询和 NAPI 各花多少 CPU，描述符环多大才不丢包，驱动怎么和设备配对，一次 read() 在每一层花多久，以及 epoll 和 io_uring 每次 I/O 要几次系统调用。", en: "A read() in your program brings data back from a disk or a network card within microseconds, yet a user program cannot touch any hardware. How does that one line cross the wall, find the right driver and device, and bring the result back? Nine hands-on models: which instruction traps at which privilege level, the system-call register convention, the cycles of one kernel crossing, why reading a device register is expensive, the CPU cost of interrupts, polling and NAPI, how large a descriptor ring must be not to drop packets, how drivers bind to devices, where one read() spends its time layer by layer, and how many system calls epoll and io_uring make per I/O." },
    tags: [{ zh: "操作系统", en: "Operating Systems" }, { zh: "驱动", en: "Device Drivers" }, { zh: "系统调用", en: "System Calls" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-the-os-talks-to-hardware/", created: "2026-11-15"
  },
  {
    slug: "how-pixels-reach-a-screen",
    title: { zh: "像素是怎么到屏幕上的", en: "How Pixels Reach a Screen" },
    desc: { zh: "一块 4K 屏每秒刷新 120 次，就是每秒要送出近十亿个像素，每个都得在对的时刻亮成对的颜色。它们怎么从显卡的一块内存，经过一根线，变成眼前的光？画面为什么会撕裂、卡顿？十一个可以动手的模型：一帧有多少字节，按真实时序表算像素时钟，撕裂与垂直同步的时间线，可变刷新率与低帧率补偿，颜色管线与查找表，一根线放不放得下一种画面，4:2:0 抽掉了什么，一行像素有多少时间充电，眼睛跟着看时的运动模糊，HDR 的 PQ 曲线，以及从点鼠标到屏幕变亮的延迟。", en: "A 4K screen refreshing 120 times a second has to deliver nearly a billion pixels a second, each lit the right colour at the right moment. How do they get from a block of GPU memory, through one cable, to light in front of your eyes, and why does the picture tear or stutter? Eleven hands-on models: how many bytes a frame takes, the pixel clock from real timing tables, a tearing and vsync timeline, variable refresh with low framerate compensation, the colour pipeline and its lookup tables, whether a cable fits a given mode, what 4:2:0 throws away, how long a row of pixels has to charge, motion blur when the eye tracks, the HDR PQ curve, and the latency from mouse click to light." },
    tags: [{ zh: "显示器", en: "Displays" }, { zh: "显卡", en: "Graphics Cards" }, { zh: "DisplayPort", en: "DisplayPort" }, { zh: "HDR", en: "HDR" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-pixels-reach-a-screen/", created: "2026-11-15"
  },
  {
    slug: "how-power-reaches-the-cpu",
    title: { zh: "电是怎么送进 CPU 的", en: "How Power Reaches the CPU" },
    desc: { zh: "一颗 CPU 只用一伏左右的电压，却能吃下两三百瓦，也就是两百安上下的电流，负载还会在十来纳秒里猛跳上百安。电是怎么从墙上的插座一路送进芯片的？芯片为什么会自己降频？八个可以动手的模型：从插座到晶粒每一段丢掉多少电，功率怎么随电压和频率涨，电源在什么负载下最省，多相稳压怎么把纹波抵掉，负载一跳电压往下掉多少，跑完一件事用多快的频率最省电，空闲时睡多深，以及功率墙和散热器怎么一起决定频率。", en: "A CPU runs on about one volt, yet it can draw 200 to 300 watts, roughly 200 amps, and its load can jump by a hundred amps in about ten nanoseconds. How does power get from the wall socket into the chip, and why does the chip slow itself down? Eight hands-on models: how much each stage from the wall to the die loses, how power grows with voltage and frequency, at what load a power supply is most efficient, how a multiphase regulator cancels its ripple, how far the voltage sags when the load jumps, which clock finishes a job on the least energy, how deep to sleep when idle, and how power limits and the cooler together set the clock." },
    tags: [{ zh: "供电", en: "Power Delivery" }, { zh: "电源管理", en: "Power Management" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-power-reaches-the-cpu/", created: "2026-11-15"
  },
  {
    slug: "how-a-nic-moves-packets",
    title: { zh: "网卡是怎么搬运数据包的", en: "How a Network Card Moves Packets" },
    desc: { zh: "一张 400G 网卡，每秒要收三千多万个包，平均每个包只有三十纳秒，比一次内存访问还短。它怎么在 CPU 几乎不插手的情况下，把包从光纤里搬进正确的那个程序的内存？十个可以动手的模型：一帧以太网和它的校验码，线速下每个包的时间，描述符为什么要提前取，PCIe 装不装得下 400G，RSS 的托普利茨哈希，几条大流怎么把队列压歪，分段和接收卸载省多少 CPU，DDIO 的缓存为什么会漏，发送环里排多少字节才合适，内核协议栈、XDP 和 DPDK 各要几个核，以及训练集群里 ECMP 和包喷洒的差别。", en: "A 400G network card receives more than thirty million packets a second, about thirty nanoseconds each, less than one memory access. How does it move them from the fibre into the memory of the right program with the CPU hardly involved? Ten hands-on models: one Ethernet frame and its check sequence, the time per packet at line rate, why descriptors are fetched ahead, whether PCIe can carry 400G, the Toeplitz hash behind RSS, how a few big flows skew the queues, how much CPU segmentation and receive offloads save, why DDIO leaks, how many bytes belong in the transmit ring, how many cores the kernel stack, XDP and DPDK need, and ECMP versus packet spraying in a training cluster." },
    tags: [{ zh: "网卡", en: "Network Cards" }, { zh: "网络硬件", en: "Network Hardware" }, { zh: "计算机体系结构", en: "Computer Architecture" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-a-nic-moves-packets/", created: "2026-11-15"
  },
  {
    slug: "how-an-economy-is-measured",
    title: { zh: "经济是怎样被计量的", en: "How an Economy Is Measured" },
    desc: { zh: "一个经济体“好不好”，到底是怎么量出来的？从 GDP 三面等价、物价指数与 CPI、增长率陷阱、PPP 与基尼系数、劳动力市场、周期与萨姆规则、索洛分解，到 GDP 边界与 2025 SNA 前沿。", en: "How do we measure how well an economy is doing? From the three-sided GDP identity, price indexes and CPI, growth-rate traps, PPP and Gini, labour markets, business cycles and the Sahm rule, and Solow growth accounting to GDP boundaries and the 2025 SNA frontier." },
    tags: [{ zh: "宏观经济", en: "Macroeconomics" }, { zh: "GDP", en: "GDP" }, { zh: "通胀与CPI", en: "Inflation & CPI" }, { zh: "国民核算", en: "National Accounts" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "macro", stage: "university", status: "live", path: "economics/macro/how-an-economy-is-measured/", created: "2026-11-14"
  },
  {
    slug: "fourier",
    title: { zh: "傅里叶变换 · 一步一交互", en: "The Fourier Transform · One Interaction at a Time" },
    desc: { zh: "任何波形、任何图形，都能拆成一堆旋转的圆。从一条正弦波开始，七步亲手拼出傅里叶变换，最后画任意图形让圆圈重画出来。", en: "Any waveform — any picture — can be taken apart into rotating circles. Start from a single sine wave, build the Fourier transform with your own hands in seven steps, then draw any shape and watch the circles redraw it." },
    tags: [{ zh: "频域", en: "Frequency Domain" }, { zh: "变换", en: "Transform" }, { zh: "旋转与圆", en: "Rotation & Circles" }],
    category: "signal", subtopic: "transforms", stage: "university", status: "live", path: "signal/transforms/fourier/", created: "2026-10-15",
    editions: { "claude-code": "variants/claude-code/fourier/" }
  },
  {
    slug: "convolution",
    title: { zh: "卷积 · 一步一交互", en: "Convolution · One Interaction at a Time" },
    desc: { zh: "把一张照片变糊、把声音加上回声、把抖动的数据变平滑，背后是同一台机器：卷积。七步亲手滑动、翻卷、相乘、求和，最后看它在频域里和傅里叶相遇。", en: "Blurring a photo, adding echo to a sound, smoothing jittery data — behind all of them sits the same machine: convolution. Slide, flip, multiply and sum your way through seven steps, then watch it meet the Fourier transform in the frequency domain." },
    tags: [{ zh: "滑动平均", en: "Moving Average" }, { zh: "图像处理", en: "Image Processing" }, { zh: "时域与频域", en: "Time & Frequency" }],
    category: "signal", subtopic: "systems", stage: "university", status: "live", path: "signal/systems/convolution/", created: "2026-10-15",
    editions: { "claude-code": "variants/claude-code/convolution/" }
  },
  {
    slug: "mandelbrot",
    title: { zh: "Mandelbrot 分形 · 无限放大", en: "The Mandelbrot Set · Zoom Without End" },
    desc: { zh: "一行幼儿园算术 z→z²+c，反复按下去，能长出无限复杂的图形。拖动放大一千亿倍细节还在生长，每个点背后还藏着一整张朱利亚集。", en: "One line of schoolchild arithmetic, z → z² + c, pressed over and over, grows a picture of endless complexity. Drag to zoom a hundred billion times and the detail is still growing — and behind every point hides an entire Julia set." },
    tags: [{ zh: "分形", en: "Fractals" }, { zh: "复数迭代", en: "Complex Iteration" }, { zh: "朱利亚集", en: "Julia Sets" }],
    category: "math", subtopic: "calculus", stage: "university", status: "live", path: "math/calculus/mandelbrot/", created: "2026-10-15",
    editions: { "claude-code": "variants/claude-code/mandelbrot/" }
  },
  {
    slug: "inverted-pendulum",
    title: { zh: "反馈与控制 · 双轮车为什么倒不下去", en: "Feedback & Control · Why the Two-Wheeled Bot Never Falls" },
    desc: { zh: "一辆双轮车天生站不住，让它站住的不是更强的电机，而是一个转得够快的圈。亲手当一回控制器、亲手调坏再调好一套 PID，再让延迟、噪声和饱和逐个来拆台。", en: "A two-wheeled balancing bot is born unable to stand. What keeps it up is not a stronger motor but a loop that spins fast enough. Take the controller's seat yourself, tune a PID badly then well, and let delay, noise and saturation each try to wreck it." },
    tags: [{ zh: "反馈控制", en: "Feedback Control" }, { zh: "PID", en: "PID" }, { zh: "倒立摆", en: "Inverted Pendulum" }],
    category: "signal", subtopic: "control", stage: "university", status: "live", path: "signal/control/inverted-pendulum/", created: "2026-10-15"
  },
  {
    slug: "sampling",
    title: { zh: "采样定理与混叠：奈奎斯特频率、算例与频谱图解", en: "Nyquist Sampling Theorem and Aliasing, with Examples" },
    desc: { zh: "采样定理：采样率必须高于信号最高频率的两倍，否则会发生混叠。用车轮倒转、录音和条纹图片看懂奈奎斯特频率、折叠公式、频谱复制和抗混叠滤波，附算例与常用采样率表。", en: "Sample at more than twice the highest frequency, or aliasing turns it into a false low one. See it in a backward wheel, a sound and a picture, with the folding formula, examples and a table." },
    tags: [{ zh: "采样定理", en: "Sampling Theorem" }, { zh: "混叠", en: "Aliasing" }, { zh: "奈奎斯特频率", en: "Nyquist Frequency" }],
    category: "signal", subtopic: "sampling", stage: "university", status: "live", path: "signal/sampling/sampling/", created: "2026-10-16"
  },
  {
    slug: "trigonometry",
    title: { zh: "单位圆：sin、cos、tan 的定义、数值表与图像", en: "Unit Circle Explained: Sin, Cos, Tan Chart and Graphs" },
    desc: { zh: "单位圆上，角 θ 对应的点坐标就是 (cos θ, sin θ)。附 0° 到 360° 的弧度与 sin、cos、tan 精确值表，可拖动的单位圆，以及正弦波、参考角和象限符号的讲解。", en: "On the unit circle, the point at angle θ is (cos θ, sin θ). Drag the point, read the full chart of radians and exact sin, cos and tan values, and see how the circle draws a sine wave." },
    tags: [{ zh: "单位圆", en: "Unit Circle" }, { zh: "三角函数", en: "Trigonometry" }, { zh: "弧度", en: "Radians" }],
    category: "math", subtopic: "geometry", stage: "university", status: "live", path: "math/geometry/trigonometry/", created: "2026-10-16"
  },
  {
    slug: "monte-carlo",
    title: { zh: "蒙特卡洛 · 撒豆子算 π", en: "Monte Carlo · Counting π with Scattered Beans" },
    desc: { zh: "算不出来的问题，可以撒豆子撒出来：随机撒点落在圆内的比例就是面积比，π 自己浮出来。误差按 1/√N 收缩——想多准一位，点要多撒一百倍。", en: "Some problems you can't solve, you can scatter your way to: the fraction of random points landing in a circle is an area ratio, and π surfaces on its own. Error shrinks like 1/√N — one more digit costs a hundred times the points." },
    tags: [{ zh: "蒙特卡洛", en: "Monte Carlo" }, { zh: "随机模拟", en: "Simulation" }, { zh: "大数定律", en: "Law of Large Numbers" }],
    category: "probability", subtopic: "stochastic", stage: "university", status: "live", path: "probability/stochastic/monte-carlo/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/monte-carlo/" }
  },
  {
    slug: "laplace",
    title: { zh: "拉普拉斯与 ROC · 给频率配一个寿命", en: "Laplace Transform & ROC · Giving Frequencies a Lifespan" },
    desc: { zh: "傅里叶假设每个音永远在响；拉普拉斯多问一句：它在衰减还是在增长？s 平面上的地形、极点与收敛域——同一页里装下傅里叶的切片和控制的战场。", en: "Fourier assumes every tone rings forever; Laplace also asks whether it is dying or exploding. Terrain, poles and regions of convergence on the s-plane — one map holding both the Fourier slice and the control battlefield." },
    tags: [{ zh: "拉普拉斯变换", en: "Laplace Transform" }, { zh: "收敛域", en: "Region of Convergence" }, { zh: "极点", en: "Poles" }],
    category: "signal", subtopic: "transforms", stage: "university", status: "live", path: "signal/transforms/laplace/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/laplace/" }
  },
  {
    slug: "bayes-updating",
    title: { zh: "贝叶斯 · 先查底子，再看证据", en: "Bayes · Check the Base Rate Before the Evidence" },
    desc: { zh: "检测说你阳性，你真中招的概率只有 9%——检测没骗你，是底子太薄。先验、似然比、证据连乘：信念更新其实是一本流水账。", en: "The test says positive, yet your chance of actually having it is 9% — the test didn't lie; the base rate is thin. Priors, likelihood ratios and chained evidence: belief updating as a running ledger." },
    tags: [{ zh: "贝叶斯更新", en: "Bayesian Updating" }, { zh: "先验与后验", en: "Prior & Posterior" }, { zh: "基础率", en: "Base Rate" }],
    category: "probability", subtopic: "inference", stage: "university", status: "live", path: "probability/inference/bayes-updating/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/bayes-updating/" }
  },
  {
    slug: "central-limit-theorem",
    title: { zh: "中心极限定理 · 平均值总会变成钟形", en: "Central Limit Theorem · Averages Always Turn Bell-Shaped" },
    desc: { zh: "单颗骰子毫无钟形可言，平均起来钟形却拔地而起。不管原料长什么样，均值的分布总是正态——只要方差有限：精度按 σ/√n 定价，民调的 ±3% 也从这里来。", en: "A single die has nothing bell-shaped about it, yet average enough dice and the bell rises. Whatever the raw material looks like, means turn normal — as long as the variance is finite. Precision is priced at σ/√n, and polling's ±3% is born here too." },
    tags: [{ zh: "中心极限定理", en: "Central Limit Theorem" }, { zh: "抽样分布", en: "Sampling Distribution" }, { zh: "正态逼近", en: "Normal Approximation" }],
    category: "probability", subtopic: "statistics", stage: "university", status: "live", path: "probability/statistics/central-limit-theorem/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/central-limit-theorem/" }
  },
  {
    slug: "z-transform",
    title: { zh: "Z 变换 · 把 s 平面卷成单位圆", en: "The Z-Transform · Rolling the s-Plane into the Unit Circle" },
    desc: { zh: "离散世界没有连续时间，它的拉普拉斯住在一个圆里：z = e^{sT} 把左半平面卷进单位圆内、虚轴卷成圆周。极点在圆内活、圆上鸣、圆外炸。", en: "The discrete world has no continuous time; its Laplace lives on a circle. z = e^{sT} rolls the left half-plane inside the unit circle and the axis onto its rim — poles live inside, sing on it, and explode outside." },
    tags: [{ zh: "Z 变换", en: "Z-Transform" }, { zh: "单位圆", en: "Unit Circle" }, { zh: "收敛域", en: "ROC" }],
    category: "signal", subtopic: "transforms", stage: "university", status: "live", path: "signal/transforms/z-transform/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/z-transform/" }
  },
  {
    slug: "gradient-descent",
    title: { zh: "梯度下降 · 摸黑下山", en: "Gradient Descent · Feeling Your Way Downhill" },
    desc: { zh: "训练模型，就是在看不见的地形上摸黑下山：坡度是唯一的信息，步子迈多大决定你走到谷底、原地打转还是飞出去。所有神经网络的训练，剥到底就是这一页的循环。", en: "Training a model is feeling your way down a landscape you cannot see: the slope is your only information, and your step size decides whether you reach the bottom, spin in place, or fly off. All of neural-network training, stripped down, is this page's loop." },
    tags: [{ zh: "梯度下降", en: "Gradient Descent" }, { zh: "学习率", en: "Learning Rate" }, { zh: "优化", en: "Optimization" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/gradient-descent/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/gradient-descent/" }
  },
  {
    slug: "eigenvectors",
    title: { zh: "特征值与特征向量 · 矩阵不转的那些方向", en: "Eigenvalues & Eigenvectors · The Directions a Matrix Cannot Turn" },
    desc: { zh: "矩阵把空间里的箭头普遍转走，只有少数方向例外：只被拉长、缩短或翻转。从捏圆的机器一路到 PCA 与谷歌的 PageRank，中间只隔一个问题：哪个方向不会被转走？", en: "A matrix turns almost every arrow in space — except a few directions it can only stretch, shrink, or flip. From a circle squeezed into an ellipse to PCA and Google's PageRank, it all comes down to one question: which directions refuse to turn?" },
    tags: [{ zh: "特征值", en: "Eigenvalues" }, { zh: "特征向量", en: "Eigenvectors" }, { zh: "主成分分析", en: "PCA" }],
    category: "math", subtopic: "linear-algebra", stage: "university", status: "live", path: "math/linear-algebra/eigenvectors/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/eigenvectors/" }
  },
  {
    slug: "entropy",
    title: { zh: "熵 · 惊讶的平均值", en: "Entropy · The Average of Surprise" },
    desc: { zh: "越意外的事，信息量越大；熵把一个随机源的整体不确定性压成一个数。它既是压缩的绝对极限，也是机器学习损失函数的老祖宗，还与热力学的熵同源同式。", en: "The more surprising an event, the more information it carries; entropy compresses a source's total uncertainty into a single number. It is the absolute limit of compression, the ancestor of ML loss functions, and kin to the entropy of thermodynamics." },
    tags: [{ zh: "熵", en: "Entropy" }, { zh: "信息量", en: "Information" }, { zh: "哈夫曼编码", en: "Huffman Coding" }],
    category: "probability", subtopic: "stochastic", stage: "university", status: "live", path: "probability/stochastic/entropy/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/entropy/" }
  },
  {
    slug: "lti-systems",
    title: { zh: "冲激与 LTI · 给系统一巴掌", en: "Impulse & LTI · Slap the System" },
    desc: { zh: "想认识一个系统，别逐个试输入——扇它一巴掌，把它对冲激的全部回答 h 录下来。只要它是线性时不变的，这份指纹就决定了它对一切输入的回答；公理垮掉的地方，魔法当场失效给你看。", en: "To know a system, don't test input after input — slap it once and record its full answer to an impulse. If it is linear and time-invariant, that fingerprint h decides its answer to everything; where the axioms break, watch the magic fail on the spot." },
    tags: [{ zh: "冲激响应", en: "Impulse Response" }, { zh: "LTI 系统", en: "LTI Systems" }, { zh: "线性时不变", en: "Linear Time-Invariant" }],
    category: "signal", subtopic: "systems", stage: "university", status: "live", path: "signal/systems/lti-systems/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/lti-systems/" }
  },
  {
    slug: "frequency-response",
    title: { zh: "频率响应与滤波 · 按频率挑食的盒子", en: "Frequency Response & Filters · A Box That Eats by Frequency" },
    desc: { zh: "频率响应说明系统对每个频率的正弦波放大多少、推迟多少。本页教你读波特图、找截止频率，用算例设计滤波器，并在图上亲手验证。", en: "Frequency response is how much a system scales and delays each frequency. Read a Bode plot, find the cutoff, work through RC examples and design a filter." },
    tags: [{ zh: "频率响应", en: "Frequency Response" }, { zh: "滤波器", en: "Filters" }, { zh: "波特图", en: "Bode Plot" }],
    category: "signal", subtopic: "systems", stage: "university", status: "live", path: "signal/systems/frequency-response/", created: "2026-10-16"
  },
  {
    slug: "modulation",
    title: { zh: "调制与频移 · 把信号搬上高频运走", en: "Modulation · Shipping Signals on a Carrier" },
    desc: { zh: "声音跑不远也挤不下——乘一个载波，频谱整体搬家。AM 搬幅度的形状、FM 搬频率的摆动；解调要对准频率与相位，串扰、过调制、抗噪差距，全由真采样与 FFT 现算给你看。", en: "Voices can't travel far or share one band — multiply by a carrier and the whole spectrum moves house. AM ships the shape of the amplitude, FM the wobble of frequency; demodulation, crosstalk, overmodulation, and the noise gap, all computed live from real samples and FFTs." },
    tags: [{ zh: "调制", en: "Modulation" }, { zh: "载波", en: "Carrier" }, { zh: "频谱搬移", en: "Spectrum Shifting" }],
    category: "signal", subtopic: "sampling", stage: "university", status: "live", path: "signal/sampling/modulation/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/modulation/" }
  },
  {
    slug: "kalman",
    title: { zh: "卡尔曼滤波原理：预测、更新与算例，一步步看懂", en: "Kalman Filter Explained: Predict, Update and an Example" },
    desc: { zh: "卡尔曼滤波先用运动模型预测，再用测量值修正，权重由两者的误差决定。含逐步数值算例、五个公式、Q 和 R 怎么选，以及它与移动平均的区别，图都可以动手调。", en: "A Kalman filter predicts, then corrects the prediction with a measurement, weighting each by its uncertainty. With a worked example, the equations, tuning Q and R, and interactive plots." },
    tags: [{ zh: "卡尔曼滤波", en: "Kalman Filter" }, { zh: "状态估计", en: "State Estimation" }, { zh: "传感器融合", en: "Sensor Fusion" }],
    category: "signal", subtopic: "control", stage: "university", status: "live", path: "signal/control/kalman/", created: "2026-10-16"
  },
  {
    slug: "sorting",
    title: { zh: "排序与大 O · 增长的形状", en: "Sorting & Big O · The Shape of Growth" },
    desc: { zh: "算法之间的差别不在能不能排，在比较次数如何随数据量增长。冒泡、选择、归并、快排、计数排序的每个计数都由真实代码当场数出——连大 O 的形状，都是从实测表里拟合出来的。", en: "Algorithms differ not in whether they sort, but in how their comparison counts grow with n. Bubble, selection, merge, quick and counting sort — every count produced live by real code, and the Big O shapes fitted from the measured table itself." },
    tags: [{ zh: "排序算法", en: "Sorting" }, { zh: "大 O", en: "Big O" }, { zh: "分而治之", en: "Divide & Conquer" }, { zh: "算法", en: "Algorithm" }],
    category: "computing", subtopic: "algorithms", stage: "university", status: "live", path: "computing/algorithms/sorting/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/sorting/" }
  },
  {
    slug: "fractions",
    title: { zh: "分数 · 把整体切开来数", en: "Fractions · Cutting the Whole to Count" },
    desc: { zh: "分数不是两个数上下摆，是一个数：先看 1/2 与 2/4 叠合得严丝合缝，再到等值、比大小、加法先通分、假分数长过一条——运算全部用精确有理数，循环小数老老实实写 ≈。本站第一个小学学段页面。", en: "A fraction is one number, not two stacked: watch 1/2 and 2/4 overlap pixel-perfectly, then equivalence, comparison, common denominators, and improper fractions longer than one bar — all arithmetic exact, repeating decimals honestly marked ≈. The site's first primary-school page." },
    tags: [{ zh: "等值分数", en: "Equivalent Fractions" }, { zh: "通分", en: "Common Denominators" }, { zh: "数轴", en: "Number Line" }],
    category: "math", subtopic: "arithmetic", stage: "primary", status: "live", path: "math/arithmetic/fractions/", created: "2026-10-16",
    editions: { "claude-code": "variants/claude-code/fractions/" }
  },
  {
    slug: "pythagoras",
    title: { zh: "勾股定理 · 一步一交互", en: "The Pythagorean Theorem · One Interaction at a Time" },
    desc: { zh: "a²+b²=c² 不是背出来的：3-4-5 先露馅，再用面积灌注和拼图把等式拼出来，拖着顶点怎么拖都等，最后反过来判角、算梯子，并撞见怎么也写不尽的 √2。", en: "a²+b²=c², earned rather than memorised: the 3-4-5 coincidence first, then area pouring and a jigsaw proof, dragging the vertex without breaking equality, classifying angles in reverse, a ladder problem, and finally √2 — the length no fraction can write." },
    tags: [{ zh: "拼图证明", en: "Jigsaw Proof" }, { zh: "直角三角形", en: "Right Triangles" }, { zh: "勾股数与 √2", en: "Triples & √2" }],
    category: "math", subtopic: "geometry", stage: "junior", status: "live", path: "math/geometry/pythagoras/", created: "2026-10-17",
    editions: { "claude-code": "variants/claude-code/pythagoras/" }
  },
  {
    slug: "area-model",
    title: { zh: "乘法是面积 · 点阵铺成一块地", en: "Multiplication Is Area · Arrays Become a Tiled Floor" },
    desc: { zh: "先不背口诀，把乘法看成面积：点阵铺成地砖、转个方向读出交换律；一块地切一刀，13×17 自己拆成四块相加——这就是分配律和竖式的来历；最后拿 24 块砖反着拼，反找因数对。", en: "Multiplication as area before memorised tables: dot arrays become tiled floors, a quarter-turn shows commutativity, and one cut through a plot splits 13×17 into four blocks that add back up — where the distributive law and the written algorithm come from; ends by factoring 24 tiles in reverse." },
    tags: [{ zh: "面积模型", en: "Area Model" }, { zh: "分配律", en: "Distributive Law" }, { zh: "因数对", en: "Factor Pairs" }],
    category: "math", subtopic: "arithmetic", stage: "primary", status: "live", path: "math/arithmetic/area-model/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/area-model/" }
  },
  {
    slug: "perimeter-area",
    title: { zh: "周长 vs 面积 · 一根绳子两种账", en: "Perimeter vs Area · One Rope, Two Ledgers" },
    desc: { zh: "一根 24 米的绳子围地：绳子账（周长）怎么围都不变，地砖账（面积）却从 11 一路变到 36——越接近正方形越大；再反过来，面积固定时细长形状最费绳子。两个最容易混的量，这次分得清清楚楚。", en: "Fence a plot with one 24-metre rope: the rope ledger (perimeter) never changes, but the tile ledger (area) runs from 11 all the way to 36 — the closer to a square, the bigger; then in reverse, fixed area costs the most rope when long and thin. Two quantities everyone mixes up, finally kept apart." },
    tags: [{ zh: "周长", en: "Perimeter" }, { zh: "面积比较", en: "Comparing Areas" }, { zh: "正方形最优", en: "The Square Wins" }],
    category: "math", subtopic: "geometry", stage: "primary", status: "live", path: "math/geometry/perimeter-area/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/perimeter-area/" }
  },
  {
    slug: "division-remainder",
    title: { zh: "除法与余数 · 分不完的那一点", en: "Division & Remainders · What Is Left Over" },
    desc: { zh: "分糖果分到最后总剩几颗：先动手一份一份发，再到数轴上一格一格跳——余数为什么必须比除数小，跳着跳着就明白了；然后是验算恒等式和星期几的循环，最后两道自测题收口。", en: "Sharing sweets until a few are left over: deal them out one share at a time, then hop along the number line — and see for yourself why the remainder must stay smaller than the divisor; then the check identity, weekday cycles, and a two-question self-test." },
    tags: [{ zh: "余数", en: "Remainders" }, { zh: "验算恒等式", en: "The Check Identity" }, { zh: "周期循环", en: "Cycles" }],
    category: "math", subtopic: "arithmetic", stage: "primary", status: "live", path: "math/arithmetic/division-remainder/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/division-remainder/" }
  },
  {
    slug: "linear-functions",
    title: { zh: "一次函数 · 斜率是陡缓，截距是起点", en: "Linear Functions · Slope Is Steepness, Intercept Is the Start" },
    desc: { zh: "y=kx+b 不背公式，先拖出来：落点一格一格等高抬升、连成直线，k 就是坡的陡缓；整条线上下平移，b 就是还没出发就站的高度；最后两条线相遇，交点同时满足两个方程——平行和重合两种特例也亲手摆得出来。", en: "y = kx + b, earned by dragging instead of rote: points rising by equal steps line up straight — k is the steepness; slide the whole line up or down and b is the height you start from before moving; and when two lines meet, their crossing point satisfies both equations at once, with parallel and coincident cases reachable by hand." },
    tags: [{ zh: "斜率", en: "Slope" }, { zh: "截距", en: "Intercept" }, { zh: "交点", en: "Intersection" }],
    category: "math", subtopic: "algebra", stage: "junior", status: "live", path: "math/algebra/linear-functions/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/linear-functions/" }
  },
  {
    slug: "symmetry-rotation",
    title: { zh: "对称与旋转 · 对折与转圈", en: "Symmetry & Rotation · Folding and Turning" },
    desc: { zh: "沿一条线对折、两边严丝合缝，那条线就是对称轴；转过一个角度又变回自己，那是旋转对称。正方形有 4 条轴，平行四边形一条都没有、却转半圈就重合——最后开一台万花筒，只画一小块，图案自己长满。", en: "Fold along a line and the two halves match exactly — that line is an axis of symmetry; turn through the right angle and the shape is itself again — rotational symmetry. A square has 4 axes; a parallelogram has none, yet matches itself after half a turn. At the end, a kaleidoscope grows a full pattern from one small wedge you draw." },
    tags: [{ zh: "对称轴", en: "Axes of Symmetry" }, { zh: "旋转对称", en: "Rotational Symmetry" }, { zh: "万花筒", en: "Kaleidoscope" }],
    category: "math", subtopic: "geometry", stage: "primary", status: "live", path: "math/geometry/symmetry-rotation/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/symmetry-rotation/" }
  },
  {
    slug: "parabola",
    title: { zh: "抛物线 · 投篮的弧线", en: "Parabolas · The Arc of a Shot" },
    desc: { zh: "投篮的弧线就是抛物线：a 管开口方向与胖瘦；写成顶点式，顶点和对称轴直接写在式子的脸上，随着滑杆搬家；球最后落在哪里，就是图与 x 轴的交点——两个、一个，还是一个都没有，拖一拖全摆得出来。", en: "A basketball's arc is a parabola: a sets the opening direction and width; written in vertex form, the curve wears its vertex and axis of symmetry on its face and moves house as you drag; and where the ball lands is exactly where the curve meets the x-axis — two crossings, one touch, or none at all, every case reachable by hand." },
    tags: [{ zh: "顶点式", en: "Vertex Form" }, { zh: "对称轴", en: "Axis of Symmetry" }, { zh: "与 x 轴交点", en: "X-Intercepts" }],
    category: "math", subtopic: "algebra", stage: "junior", status: "live", path: "math/algebra/parabola/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/parabola/" }
  },
  {
    slug: "velocity-vt",
    title: { zh: "v-t 图像怎么看？斜率是加速度，面积是位移", en: "Velocity–Time Graph: Slope, Area, Distance and Examples" },
    desc: { zh: "v-t 图像三步看懂：高度是速度，斜率是加速度，线下面积是位移。用公交车的例题算出加速度和路程，对比 x-t 图和 v-t 图，附各种图线形状的含义和自测题。", en: "Read a velocity–time graph: height is velocity, slope is acceleration and the area under the line is displacement. Includes a worked bus example, a table of line shapes and a short quiz." },
    tags: [{ zh: "v-t 图像", en: "Velocity–Time Graph" }, { zh: "位移与路程", en: "Distance" }, { zh: "加速度", en: "Acceleration" }],
    category: "physics", subtopic: "mechanics", stage: "junior", status: "live", path: "physics/mechanics/velocity-vt/", created: "2026-10-20"
  },
  {
    slug: "integral",
    title: { zh: "定积分 · 把小条加回整体", en: "The Definite Integral · Adding the Strips Back Up" },
    desc: { zh: "曲边围成的面积没有公式可套——那就切：把曲线下切成 1、2、4…32 条长方形，左和与右和从两边夹住真值，缝越切越窄；条无限细时两边贴到的那个数就是定积分。而求它有捷径：找到导数是它自己的那个函数，积分与导数就此接头。", en: "No formula fits an area under a curve — so slice it: cut the region into 1, 2, 4 … 32 rectangles, let the left and right sums squeeze the true value from both sides, and watch the gap narrow. The number both sides close in on is the definite integral — and there is a shortcut: find the function whose derivative it is, and integration shakes hands with differentiation." },
    tags: [{ zh: "黎曼和", en: "Riemann Sums" }, { zh: "左右夹逼", en: "Squeezing Sums" }, { zh: "原函数", en: "Antiderivative" }],
    category: "math", subtopic: "calculus", stage: "senior", status: "live", path: "math/calculus/integral/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/integral/" }
  },
  {
    slug: "reflection-refraction",
    title: { zh: "光的反射与折射：区别、定律和算例", en: "Reflection vs Refraction: Differences, Laws and Examples" },
    desc: { zh: "反射是光弹回原来的介质，折射是光进入另一种介质时改变方向。本页用对照表讲清两者的区别，再用斯涅尔定律算例题，并在光路图上验证。", en: "Reflection sends light back; refraction bends it as it enters another material. Compare the two in a table, then work through examples with Snell’s law." },
    tags: [{ zh: "反射定律", en: "Law of Reflection" }, { zh: "折射与斯涅尔定律", en: "Snell's Law" }, { zh: "全反射", en: "Total Internal Reflection" }],
    category: "physics", subtopic: "optics", stage: "junior", status: "live", path: "physics/optics/reflection-refraction/", created: "2026-10-20"
  },
  {
    slug: "derivative",
    title: { zh: "导数 · 把平均压成此刻", en: "The Derivative · Squeezing the Average into the Instant" },
    desc: { zh: "平均速度谁都会算，可「这一刻」有多快？把区间一点点缩向那一刻：割线从左右两侧靠拢成切线，斜率收敛到的那个数，就是导数。沿着曲线每一点都量一遍，导数们自己又排成一条新曲线——导函数出场。", en: "Anyone can compute an average speed — but how fast is it right now? Shrink the interval toward the instant: the secant line closes in from both sides into the tangent, and the number its slope settles on is the derivative. Measure it at every point along the curve and the derivatives line up into a new curve of their own — the derivative function." },
    tags: [{ zh: "割线逼近切线", en: "Secant to Tangent" }, { zh: "瞬时变化率", en: "Instantaneous Rate" }, { zh: "导函数", en: "Derivative Function" }],
    category: "math", subtopic: "calculus", stage: "senior", status: "live", path: "math/calculus/derivative/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/derivative/" }
  },
  {
    slug: "lens",
    title: { zh: "凸透镜成像规律：表格、光路图、公式与例题", en: "Convex Lens Images: Ray Diagrams, Table and Lens Formula" },
    desc: { zh: "凸透镜成像规律一张表看懂：物距大于 2f 倒立缩小，f 到 2f 之间倒立放大，小于 f 正立放大虚像。可拖动的光路图，附透镜公式 1/f = 1/u + 1/v 的例题和常见问题。", en: "See where a convex lens puts the image: beyond 2f reduced, between f and 2f enlarged, inside f virtual. Drag the candle in a live ray diagram, then use 1/f = 1/u + 1/v in worked examples." },
    tags: [{ zh: "凸透镜", en: "Convex Lens" }, { zh: "透镜成像", en: "Image Formation" }, { zh: "焦距", en: "Focal Length" }],
    category: "physics", subtopic: "optics", stage: "junior", status: "live", path: "physics/optics/lens/", created: "2026-10-20"
  },
  {
    slug: "interference",
    title: { zh: "波的干涉：加强与抵消的条件、公式和算例", en: "Wave Interference: Constructive vs Destructive, with Examples" },
    desc: { zh: "波的干涉是几列波相遇时位移相加的结果。本页用一张表说清加强和抵消的条件，再用路程差算三道例题，并在动画里亲手验证。", en: "Wave interference is what happens when waves meet and add up. See when they reinforce or cancel, use the path difference rule, and work through three examples." },
    tags: [{ zh: "叠加原理", en: "Superposition" }, { zh: "路程差", en: "Path Difference" }, { zh: "干涉图样", en: "Interference Pattern" }],
    category: "physics", subtopic: "waves", stage: "senior", status: "live", path: "physics/waves/interference/", created: "2026-10-20"
  },
  {
    slug: "exponents-logarithms",
    title: { zh: "指数与对数 · 翻倍与逆问", en: "Exponentials & Logarithms · Doubling and the Reverse Question" },
    desc: { zh: "每小时翻一倍，24 小时就是一千六百多万——指数增长为什么这么猛？反过来问「2 的几次方等于 6」，那个答案就是对数：它不是没算完的小数，而是一个准确的名字。在对数尺上，乘法会变成加法——这就是对数尺的本事。", en: "Doubling every hour gives over sixteen million in a day — why is exponential growth so fierce? Ask the question backwards — 2 to what power makes 6? — and the answer is a logarithm: not an unfinished decimal, but an exact name for the exponent. And on a log scale, multiplication turns into addition." },
    tags: [{ zh: "指数增长", en: "Exponential Growth" }, { zh: "对数", en: "Logarithms" }, { zh: "对数尺", en: "Log Scale" }],
    category: "math", subtopic: "algebra", stage: "senior", status: "live", path: "math/algebra/exponents-logarithms/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/exponents-logarithms/" }
  },
  {
    slug: "circle-angles",
    title: { zh: "圆周角定理：定义、证明、推论和算例", en: "Inscribed Angle Theorem: Definition, Proof and Examples" },
    desc: { zh: "圆周角的顶点在圆上，等于同弧所对圆心角的一半。一张表看清四种情形，拖动图形跟着证明走一遍，再做三道算例，看清直径、内接四边形和弦切角。", en: "An inscribed angle has its vertex on the circle and is half the central angle on the same arc. Drag the points, follow the proof, work through three examples." },
    tags: [{ zh: "圆周角", en: "Inscribed Angle" }, { zh: "圆心角", en: "Central Angle" }, { zh: "等腰三角形证明", en: "Isosceles Proof" }],
    category: "math", subtopic: "geometry", stage: "junior", status: "live", path: "math/geometry/circle-angles/", created: "2026-10-20"
  },
  {
    slug: "complex-numbers",
    title: { zh: "复数 · 平面上的旋转", en: "Complex Numbers · Rotation on the Plane" },
    desc: { zh: "复数不是硬凑出来的数：a+bi 就是平面上的一个点。乘以 i，是把这个点逆时针转 90°；一般的乘法是模相乘、角相加。代数算一遍、几何看一遍，两条路永远同一个答案。", en: "A complex number is not an invented patch: a+bi is a point on the plane. Multiplying by i rotates that point 90° counterclockwise; multiplication in general multiplies the moduli and adds the angles. Compute it algebraically, watch it geometrically — both roads always land on the same answer." },
    tags: [{ zh: "复数平面", en: "Complex Plane" }, { zh: "乘 i 是旋转", en: "Multiplying by i" }, { zh: "模与辐角", en: "Modulus & Argument" }],
    category: "math", subtopic: "algebra", stage: "senior", status: "live", path: "math/algebra/complex-numbers/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/complex-numbers/" }
  },
  {
    slug: "standing-wave",
    title: { zh: "驻波：形成、波节与波腹、公式和常见例子", en: "Standing Waves: Nodes, Antinodes, Equations and Examples" },
    desc: { zh: "驻波是两列相同的波迎面叠加形成的、只在原地起伏的波。看清波节、波腹怎样形成，附驻波公式表、弦和管的谐波频率、吉他弦算例、生活例子和共振。", en: "A standing wave forms when two identical waves meet head-on. See why nodes stay still, with the equations, harmonics of strings and pipes, a worked guitar example and everyday cases." },
    tags: [{ zh: "驻波", en: "Standing Wave" }, { zh: "波节与波腹", en: "Nodes & Antinodes" }, { zh: "共振", en: "Resonance" }],
    category: "physics", subtopic: "waves", stage: "senior", status: "live", path: "physics/waves/standing-wave/", created: "2026-10-20"
  },
  {
    slug: "negative-numbers",
    title: { zh: "负数 · 0 以下的世界", en: "Negative Numbers · The World Below Zero" },
    desc: { zh: "温度计掉到 0 以下、电梯下到 B1——负数记的是「在基准的另一边、还差多少」。放上数轴一比就懂：越往左越小，所以 −3 比 −7 暖和。这一页只讲现象和比较，不背法则。", en: "Thermometers drop below zero and lifts go down to B1 — negative numbers record 'on the other side of the reference point, and by how much'. Put them on a number line and it clicks: further left means smaller, so −3 is warmer than −7. This page is phenomena and comparison only — no rules to memorise." },
    tags: [{ zh: "数轴", en: "Number Line" }, { zh: "温度与楼层", en: "Temperature & Floors" }, { zh: "比大小", en: "Comparing" }],
    category: "math", subtopic: "arithmetic", stage: "primary", status: "live", path: "math/arithmetic/negative-numbers/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/negative-numbers/" }
  },
  {
    slug: "pinhole-camera",
    title: { zh: "小孔成像 · 一个孔的相机", en: "Pinhole Camera · A Camera With One Tiny Hole" },
    desc: { zh: "没有镜头，只有一个小孔，屏幕上却出现一幅倒过来的画：光沿直线走，物上每一点的光只能穿过小孔落到屏上一个地方。像高由物距、像距的比定死，孔大了画会糊成一片光斑。", en: "No lens, just a tiny hole — yet an upside-down picture appears on the screen: light travels straight, so light from each point of the object can pass the hole and land in exactly one place. Image height is fixed by the ratio of the two distances, and a bigger hole blurs the picture into a patch of light." },
    tags: [{ zh: "光的直线传播", en: "Straight-Line Light" }, { zh: "倒立的像", en: "Inverted Image" }, { zh: "相似三角形", en: "Similar Triangles" }],
    category: "physics", subtopic: "optics", stage: "primary", status: "live", path: "physics/optics/pinhole-camera/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/pinhole-camera/" }
  },
  {
    slug: "space-diagonal",
    title: { zh: "空间对角线 · 3D 里的两次勾股", en: "The Space Diagonal · Pythagoras Twice, in 3D" },
    desc: { zh: "长方体里最长的那条斜线有多长？把立体压回平面算两次：先在底面用勾股算出对角线，再拿它当一条直角边、竖起高来第二次勾股。拖动 3D 长方体转着看，两次勾股都写在真实的棱上。", en: "How long is the longest line inside a box? Flatten the solid back into planes and apply Pythagoras twice: first across the base, then using that diagonal as one leg of a vertical right triangle. Orbit the 3D cuboid and watch both applications drawn on the real edges." },
    tags: [{ zh: "3D 互动", en: "Interactive 3D" }, { zh: "勾股定理", en: "Pythagoras" }, { zh: "长方体", en: "Cuboid" }],
    category: "math", subtopic: "geometry", stage: "junior", status: "live", path: "math/geometry/space-diagonal/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/space-diagonal/" }
  },
  {
    slug: "coordinate-plane",
    title: { zh: "坐标系 · 点的地址", en: "The Coordinate Plane · Addresses for Points" },
    desc: { zh: "给平面定一个原点、两条轴，每个点就有了一个地址 (x, y)。换原点，点没动、地址全变；横纵一换位，点沿对角线翻到对面。这套地址系统，是所有函数图像的地基。", en: "Fix an origin and two axes, and every point on the plane gets an address (x, y). Move the origin and the points stay exactly where they are while every address shifts; swap the two coordinates and the point flips across the diagonal. This address system is the groundwork under every function graph." },
    tags: [{ zh: "原点与坐标轴", en: "Origin & Axes" }, { zh: "象限", en: "Quadrants" }, { zh: "坐标换位", en: "Swapping Coordinates" }],
    category: "math", subtopic: "algebra", stage: "junior", status: "live", path: "math/algebra/coordinate-plane/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/coordinate-plane/" }
  },
  {
    slug: "particles-states",
    title: { zh: "粒子与物态 · 热闹程度即温度", en: "Particles & States · Temperature Is How Wildly They Move" },
    desc: { zh: "把物质放大到一颗颗粒子：挤在一起原地抖的是固体，松开能流动的是液体，满屋乱飞的是气体。加热就是让粒子动得更野——温度不是另一样东西，它就是粒子平均动得有多快。升温到熔点、沸点还会各卡一段平台。", en: "Zoom into matter as individual particles: packed and jiggling in place is a solid, loosened and flowing is a liquid, flying everywhere is a gas. Heating just makes the particles move more wildly — temperature is not a separate thing, it is how fast they move on average. And at the melting and boiling points, the temperature stalls on a plateau." },
    tags: [{ zh: "粒子模型", en: "Particle Model" }, { zh: "固液气", en: "Solid, Liquid, Gas" }, { zh: "熔化与沸腾平台", en: "Melting & Boiling Plateaus" }],
    category: "chemistry", subtopic: "matter", stage: "junior", status: "live", path: "chemistry/matter/particles-states/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/particles-states/" }
  },
  {
    slug: "atomic-structure",
    title: { zh: "原子结构：质子、中子、电子和电子层排布", en: "Atomic Structure: Protons, Neutrons, Electrons, Shells" },
    desc: { zh: "原子由带正电的原子核和核外电子构成，核里有质子和中子。看懂质子数、质量数、电子层排布和离子电荷怎么算，附 1 到 20 号元素的排布表和例题。", en: "An atom is a tiny nucleus of protons and neutrons with electrons in shells around it. See what each part does, how to count them, and the electron arrangement of the first 20 elements." },
    tags: [{ zh: "原子结构", en: "Atomic Structure" }, { zh: "电子层", en: "Electron Shells" }, { zh: "离子", en: "Ions" }],
    category: "chemistry", subtopic: "matter", stage: "junior", status: "live", path: "chemistry/matter/atomic-structure/", created: "2026-10-20"
  },
  {
    slug: "lever-pulley",
    title: { zh: "杠杆与滑轮 · 支点挪一挪，省力见分晓", en: "Levers & Pulleys · Move the Fulcrum, Feel the Trade" },
    desc: { zh: "小力凭什么撬动大物？这一页算两本账。转动的账看力矩：力 × 力臂，两边相等就平衡——支点挪一挪，同样的重物要用的力立刻变。可省力从不是白省：功的账本两边永远相等，省几倍力就费几倍距离。到了滑轮组更干脆，不用算，数一数吊着重物的绳子段数，就知道省几倍力。全页 g 取 10 N/kg，力一律用牛顿（N）。", en: "How can a small force lift a huge weight? This page keeps two ledgers. The turning ledger is torque: force × lever arm — when both sides match, the lever balances, and sliding the fulcrum changes the force you need at once. But saved force is never free: the work ledger always balances, so every multiple of force saved costs the same multiple of distance. For pulley systems it is even simpler — do not compute, just count the rope segments holding the load. Throughout, g = 10 N/kg and forces are in newtons (N)." },
    tags: [{ zh: "力矩平衡", en: "Torque Balance" }, { zh: "功不省", en: "Work Is Never Saved" }, { zh: "数段数定倍数", en: "Count the Rope Segments" }],
    category: "physics", subtopic: "mechanics", stage: "junior", status: "live", path: "physics/mechanics/lever-pulley/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/lever-pulley/" }
  },
  {
    slug: "equation-scale",
    title: { zh: "方程天平 · 两边同做一件事", en: "Equations on a Balance · Do the Same to Both Sides" },
    desc: { zh: "等号不是「算出答案」的信号，是一架天平的指针：指针归零，两边一样重。这一页我们只学一招——不管做什么，对两边同时做相同的事——用这一招把 x 一个人留在天平左边。", en: "The equals sign is not a “compute the answer” button; it is the needle of a balance — at zero, both sides weigh the same. This page teaches one move only: whatever you do, do the same to both sides — and use it to leave x alone on the left." },
    tags: [{ zh: "等式性质", en: "Equality Properties" }, { zh: "解方程", en: "Solving Equations" }, { zh: "两步方程", en: "Two-Step Equations" }],
    category: "math", subtopic: "algebra", stage: "primary", status: "live", path: "math/algebra/equation-scale/", created: "2026-10-20",
    editions: { "claude-code": "variants/claude-code/equation-scale/" }
  },
  {
    slug: "day-night-rotation",
    title: { zh: "为什么有白天和黑夜？地球自转与昼夜交替的原因", en: "What Causes Day and Night? The Earth’s Rotation Explained" },
    desc: { zh: "白天黑夜是地球自转造成的：朝着太阳的一半是白天，背着的一半是黑夜，约 24 小时转一圈。动画演示昼夜交替、晨昏线、太阳东升西落、各地时刻和自转速度，附小测验。", en: "Day and night happen because the Earth spins once every 24 hours: the half facing the Sun has day, the other half night. Watch it turn, see why the Sun rises in the east, and take a quiz." },
    tags: [{ zh: "白天和黑夜", en: "Day and Night" }, { zh: "地球自转", en: "Earth’s Rotation" }, { zh: "晨昏线", en: "Terminator" }],
    category: "earth", subtopic: "astronomy", stage: "primary", status: "live", path: "earth/astronomy/day-night-rotation/", created: "2026-10-20"
  },
  {
    slug: "mass-conservation",
    title: { zh: "质量守恒定律：内容、原因、计算与敞口实验", en: "Law of Conservation of Mass: Definition, Examples and Math" },
    desc: { zh: "参加化学反应的各物质质量总和，等于生成的各物质质量总和，因为原子只是重新组合。用天平实验看懂密闭和敞口的区别，附计算例题、六个反应的质量表和常见问题。", en: "In a chemical reaction the total mass of the reactants equals the total mass of the products, because atoms are only rearranged. See it on a balance, then work through examples and a table." },
    tags: [{ zh: "质量守恒定律", en: "Conservation of Mass" }, { zh: "化学方程式", en: "Chemical Equations" }, { zh: "原子", en: "Atoms" }],
    category: "chemistry", subtopic: "reactions", stage: "junior", status: "live", path: "chemistry/reactions/mass-conservation/", created: "2026-10-21"
  },
  {
    slug: "cell-structure",
    title: { zh: "细胞 · 生命的最小单位间", en: "The Cell · Life's Smallest Workshop" },
    desc: { zh: "把一片叶子放大到单个细胞：膜划出边界，核是总控，线粒体供能，叶绿体造糖。点一点每个工位是干什么的，再把动物细胞和植物细胞并排，找齐三处不同。", en: "Zoom into a single cell: the membrane draws the boundary, the nucleus runs the place, mitochondria supply energy, chloroplasts make sugar. Tap each workstation to see its job, then put animal and plant cells side by side and find all three differences." },
    tags: [{ zh: "细胞器", en: "Organelles" }, { zh: "动植物对照", en: "Plant vs Animal" }, { zh: "结构与功能", en: "Structure & Function" }],
    category: "biology", subtopic: "cells", stage: "junior", status: "live", path: "biology/cells/cell-structure/", created: "2026-10-21",
    editions: { "claude-code": "variants/claude-code/cell-structure/" }
  },
  {
    slug: "photosynthesis",
    title: { zh: "光合作用 · 用光开工的糖厂", en: "Photosynthesis · A Sugar Factory Run by Light" },
    desc: { zh: "叶子用光把水和二氧化碳重排成糖和氧气：方程式逐项点开对原子账；速率随光强和二氧化碳先升后封顶，因为谁最缺谁说了算（限制因素）。", en: "A leaf uses light to rearrange water and carbon dioxide into sugar and oxygen: click through the equation and balance the atom ledger; then watch the rate rise with light and CO₂ — and cap out, because the scarcest input rules (the limiting factor)." },
    tags: [{ zh: "原子对账", en: "Atom Ledger" }, { zh: "光饱和", en: "Light Saturation" }, { zh: "限制因素", en: "Limiting Factor" }],
    category: "biology", subtopic: "cells", stage: "junior", status: "live", path: "biology/cells/photosynthesis/", created: "2026-10-21",
    editions: { "claude-code": "variants/claude-code/photosynthesis/" }, defaultEdition: "original"
  },
  {
    slug: "logistic-growth",
    title: { zh: "种群增长曲线：S 形曲线和 J 形曲线的区别", en: "S-Shaped Growth Curve: Logistic vs Exponential (J-Curve)" },
    desc: { zh: "资源不限时种群按 J 形曲线指数增长；资源有限时增长变慢，停在环境容纳量 K 附近，形成 S 形曲线。附对比表、公式算例、K/2 增长最快的原因和酵母实测数据。", en: "With no limits a population follows a J-shaped curve; with limited resources growth slows and levels off at the carrying capacity K, giving an S-curve. Formula, example and real yeast data." },
    tags: [{ zh: "S 形曲线", en: "S-Curve" }, { zh: "逻辑斯蒂增长", en: "Logistic Growth" }, { zh: "环境容纳量", en: "Carrying Capacity" }],
    category: "biology", subtopic: "ecology", stage: "senior", status: "live", path: "biology/ecology/logistic-growth/", created: "2026-10-21"
  },
  {
    slug: "chemical-equilibrium",
    title: { zh: "化学平衡 · 人数不变，人还在跑", en: "Chemical Equilibrium · Still Moving at Balance" },
    desc: { zh: "化学平衡是正、逆反应速率相等的状态。本页用粒子模拟看平衡怎样建立，用平衡常数 K 和反应商 Q 做算例，再看浓度、压强、温度和催化剂各有什么影响。", en: "Chemical equilibrium is when forward and reverse reactions run at equal rates. Watch it form, calculate with K and Q, and see what shifts it and what does not." },
    tags: [{ zh: "动态平衡", en: "Dynamic Equilibrium" }, { zh: "勒夏特列", en: "Le Chatelier" }, { zh: "速率相等", en: "Equal Rates" }],
    category: "chemistry", subtopic: "reactions", stage: "senior", status: "live", path: "chemistry/reactions/chemical-equilibrium/", created: "2026-10-21"
  },
  {
    slug: "acid-base-equilibrium",
    title: { zh: "酸碱平衡 · 分子在两边来回走", en: "Acid–Base Equilibrium · Molecules Move Both Ways" },
    desc: { zh: "从 HA ⇌ H⁺ + A⁻ 的粒子往返出发，拖动 Ka、稀释和共同离子，亲眼看解离比例与 pH 如何一起改写。", en: "Start with particles moving through HA ⇌ H⁺ + A⁻, then drag Ka, dilution and a common ion to see dissociation and pH change together." },
    tags: [{ zh: "酸碱平衡", en: "Acid–Base Equilibrium" }, { zh: "Ka", en: "Ka" }, { zh: "共同离子效应", en: "Common-Ion Effect" }],
    category: "chemistry", subtopic: "solutions", stage: "senior", status: "live", path: "chemistry/solutions/acid-base-equilibrium/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/acid-base-equilibrium/" }, defaultEdition: "original"
  },
  {
    slug: "reaction-rates",
    title: { zh: "反应速率 · 数一数成功碰撞", en: "Reaction Rates · Counting Successful Collisions" },
    desc: { zh: "反应快慢取决于成功碰撞的次数：碰得越勤、能量达标的比例越大，反应越快。温度、浓度、表面积、催化剂四种提速办法，全在模拟里数给你看。", en: "How fast a reaction runs comes down to successful collisions: collide more often, and get more collisions over the energy bar. Temperature, concentration, surface area and catalysts — all four speed-ups, counted live in the simulation." },
    tags: [{ zh: "有效碰撞", en: "Effective Collisions" }, { zh: "活化能", en: "Activation Energy" }, { zh: "催化剂", en: "Catalysts" }],
    category: "chemistry", subtopic: "reactions", stage: "senior", status: "live", path: "chemistry/reactions/reaction-rates/", created: "2026-10-21",
    editions: { "claude-code": "variants/claude-code/reaction-rates/" }
  },
  {
    slug: "bayes-diagnostics",
    title: { zh: "贝叶斯诊断 · 阳性结果说明什么？", en: "Bayes Diagnostics · What Does a Positive Mean?" },
    desc: { zh: "把先验、灵敏度、特异度和后验放进 1,000 人频数树，亲眼看见阳性结果的分母如何改变。", en: "Tune prevalence, sensitivity and specificity in a 1,000-person frequency tree and see how a positive result changes the denominator." },
    tags: [{ zh: "贝叶斯推断", en: "Bayesian Inference" }, { zh: "诊断测试", en: "Diagnostic Testing" }, { zh: "条件概率", en: "Conditional Probability" }],
    category: "probability", subtopic: "inference", stage: "senior", status: "live", path: "probability/inference/bayes-diagnostics/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/bayes-diagnostics/" }, defaultEdition: "original"
  },
  {
    slug: "population-ecology",
    title: { zh: "种群生态学 · 增长如何被反馈改变", en: "Population Ecology · Growth Reshaped by Feedback" },
    desc: { zh: "从内禀增长率 r 和承载力 K 走到捕食者—猎物耦合，拖动参数，追踪资源反馈如何把增长改写成波动。", en: "Move from intrinsic rate r and carrying capacity K to predator–prey coupling, then trace how resource feedback reshapes growth into waves." },
    tags: [{ zh: "逻辑斯蒂增长", en: "Logistic Growth" }, { zh: "承载力", en: "Carrying Capacity" }, { zh: "捕食者—猎物", en: "Predator–Prey" }],
    category: "biology", subtopic: "ecology", stage: "senior", status: "live", path: "biology/ecology/population-ecology/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/population-ecology/" }
  },
  {
    slug: "pid-control",
    title: { zh: "反馈控制 · 先看差多少，再决定推多少", en: "Feedback Control · See the Error, Then Act" },
    desc: { zh: "从设定值与误差走到 P、I、D：调参时同时看响应、超调、稳态误差和噪声代价。", en: "Trace setpoint and error into P, I and D, then tune while watching response, overshoot, steady-state error and noise cost." },
    tags: [{ zh: "P/I/D", en: "P/I/D" }, { zh: "动态系统", en: "Dynamic Systems" }, { zh: "稳定性", en: "Stability" }],
    category: "engineering", subtopic: "control", stage: "senior", status: "live", path: "engineering/control/pid-control/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/pid-control/" }
  },
  {
    slug: "step-response",
    title: { zh: "阶跃响应 · 阻尼比决定冲多远，固有频率决定多快", en: "Step Response · Damping Sets the Overshoot, Natural Frequency Sets the Speed" },
    desc: { zh: "给二阶系统一个阶跃：拖动阻尼比 ζ 看超调怎样只由它决定，拖动固有频率 ωn 看时间怎样整体伸缩，再在复平面上把两者读成极点。", en: "Give a second-order system a step: drag the damping ratio ζ to see overshoot depend on it alone, drag the natural frequency ωn to stretch time, then read both as poles in the complex plane." },
    tags: [{ zh: "阻尼比", en: "Damping Ratio" }, { zh: "超调", en: "Overshoot" }, { zh: "极点", en: "Poles" }],
    category: "engineering", subtopic: "control", stage: "senior", status: "live", path: "engineering/control/step-response/", created: "2026-11-08"
  },
  {
    slug: "genetics-probability",
    title: { zh: "孟德尔遗传定律：3:1 和 9:3:3:1 怎么算（遗传与概率）", en: "Punnett Squares and Probability: Why 3:1 and 9:3:3:1?" },
    desc: { zh: "用庞纳特方格（棋盘法）算遗传概率：基因分离定律为什么给出 3:1，自由组合定律为什么给出 9:3:3:1。附配子写法、测交、重组率、由表型倒推基因型和例题。", en: "Use a Punnett square to see why Aa × Aa gives a 3:1 ratio and two genes give 9:3:3:1. List gametes, run a test cross and work back from phenotype to genotype." },
    tags: [{ zh: "孟德尔遗传", en: "Mendelian Genetics" }, { zh: "庞纳特方格", en: "Punnett Squares" }, { zh: "条件概率", en: "Conditional Probability" }],
    category: "probability", subtopic: "basics", stage: "senior", status: "live", path: "probability/basics/genetics-probability/", created: "2026-10-29"
  },
  {
    slug: "supply-demand",
    title: { zh: "供需与市场均衡 · 价格线如何相交", en: "Supply & Demand · Where the Market Clears" },
    desc: { zh: "从 Qd = Qs 的交点出发，拖动税、补贴和曲线斜率，追踪楔子、弹性、剩余与无谓损失。", en: "Start at Qd = Qs, then tune taxes, subsidies and curve slopes to trace wedges, elasticity, surplus and deadweight loss." },
    tags: [{ zh: "市场均衡", en: "Market Equilibrium" }, { zh: "弹性", en: "Elasticity" }, { zh: "剩余", en: "Surplus" }],
    category: "math", subtopic: "applied", stage: "university", status: "live", path: "math/applied/supply-demand/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/supply-demand/" }
  },
  {
    slug: "binary-search",
    title: { zh: "二分查找 · 每次砍掉一半", en: "Binary Search · Halve the Candidates" },
    desc: { zh: "在有序数组里单步追踪 lo、mid、hi：每次比较排除一半候选，再用滑杆看 O(n) 与 O(log n) 的增长差距。", en: "Step through lo, mid and hi on a sorted array: each comparison removes half the candidates, then compare O(n) and O(log n) as n grows." },
    tags: [{ zh: "二分查找", en: "Binary Search" }, { zh: "不变量", en: "Invariants" }, { zh: "复杂度", en: "Complexity" }],
    category: "computing", subtopic: "algorithms", stage: "university", status: "live", path: "computing/algorithms/binary-search/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/binary-search/" }
  },
  {
    slug: "graph-algorithms",
    title: { zh: "图算法 · 让边带你走", en: "Graph Algorithms · Let Edges Lead" },
    desc: { zh: "在一张可编辑的小图上对比 BFS 队列与 DFS 栈，切换一条边，观察 frontier 和 O(V+E) 如何同步改变。", en: "Compare BFS queues and DFS stacks on an editable graph; toggle one edge and watch the frontier and O(V+E) accounting update together." },
    tags: [{ zh: "BFS", en: "BFS" }, { zh: "DFS", en: "DFS" }, { zh: "复杂度", en: "Complexity" }],
    category: "computing", subtopic: "algorithms", stage: "university", status: "live", path: "computing/algorithms/graph-algorithms/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/graph-algorithms/" }
  },
  {
    slug: "membrane-transport",
    title: { zh: "物质跨膜运输：自由扩散、协助扩散、主动运输与渗透作用", en: "Membrane Transport and Osmosis: Passive vs Active Transport" },
    desc: { zh: "物质怎样进出细胞：自由扩散、协助扩散、主动运输的区别（对比表），什么是渗透作用，红细胞为什么涨破，质壁分离怎样发生，生理盐水为什么是 0.9%。附八个可操作的模型。", en: "Passive vs active transport in one table, what osmosis is, why red blood cells burst and lettuce wilts, and how pumps and cotransport work. Eight labs, two worked examples." },
    tags: [{ zh: "扩散", en: "Diffusion" }, { zh: "渗透", en: "Osmosis" }, { zh: "主动运输", en: "Active Transport" }],
    category: "biology", subtopic: "cells", stage: "senior", status: "live", path: "biology/cells/membrane-transport/", created: "2026-10-29"
  },
  {
    slug: "action-potential",
    title: { zh: "神经动作电位 · 一次脉冲如何跑过神经元", en: "Action Potentials · How One Pulse Travels" },
    desc: { zh: "从静息电位推过阈值，跟着 Na⁺ 内流、K⁺ 外流和不应期走完一次尖峰，再数一秒最多能发几次。", en: "Push resting voltage past threshold, follow Na⁺ in, K⁺ out and refractoriness through one spike, then count the maximum spikes per second." },
    tags: [{ zh: "膜电位", en: "Membrane Voltage" }, { zh: "离子通道", en: "Ion Channels" }, { zh: "不应期", en: "Refractoriness" }],
    category: "biology", subtopic: "body", stage: "senior", status: "live", path: "biology/body/action-potential/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/action-potential/" }
  },
  {
    slug: "kepler-orbits",
    title: { zh: "开普勒三定律：椭圆轨道、面积、周期公式与算例", en: "Kepler Orbits: Kepler’s Three Laws with Worked Examples" },
    desc: { zh: "开普勒三定律：轨道是椭圆，相等时间扫过相等面积，周期平方与半长轴立方成正比。附公式、火星算例和八大行星数据表，图可以拖动，还能看行星凌日。", en: "Kepler’s three laws in plain words: orbits are ellipses, equal areas in equal times, T² = a³. With formulas, a worked example for Mars, a table of all eight planets and interactive orbits." },
    tags: [{ zh: "开普勒定律", en: "Kepler's Laws" }, { zh: "轨道速度", en: "Orbital Speed" }, { zh: "凌日", en: "Transits" }],
    category: "earth", subtopic: "astronomy", stage: "university", status: "live", path: "earth/astronomy/kepler-orbits/", created: "2026-10-29"
  },
  {
    slug: "plate-tectonics",
    title: { zh: "板块构造 · 三种边界与证据", en: "Plate Tectonics · Boundaries, Causes and Evidence" },
    desc: { zh: "板块构造认为地球外壳分成若干移动的板块。本页讲清三种板块边界及实例、板块为什么会动、移动有多快，以及磁条、地震和 GPS 等证据，并回答常见问题。", en: "Plate tectonics says the Earth’s outer shell is split into moving plates. See the three boundary types with examples, what drives them, and the evidence." },
    tags: [{ zh: "板块边界", en: "Plate Boundaries" }, { zh: "地质时间", en: "Geologic Time" }, { zh: "地震证据", en: "Earthquake Evidence" }],
    category: "earth", subtopic: "geo", stage: "senior", status: "live", path: "earth/geo/plate-tectonics/", created: "2026-10-29"
  },
  {
    slug: "climate-energy",
    title: { zh: "气候能量账本 · 太阳光如何变成温度", en: "Climate Energy Ledger · How Sunlight Becomes Temperature" },
    desc: { zh: "从纬度入射、表面反照到红外出射，沿着一束光走完整个气候能量链。", en: "Trace one beam through latitude, surface albedo and infrared escape to balance the climate energy ledger." },
    tags: [{ zh: "能量平衡", en: "Energy Balance" }, { zh: "反照率", en: "Albedo" }, { zh: "温室效应", en: "Greenhouse Effect" }],
    category: "earth", subtopic: "climate", stage: "senior", status: "live", path: "earth/climate/climate-energy/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/climate-energy/" }
  },
  {
    slug: "momentum-collision",
    title: { zh: "动量与碰撞 · 速度不是全部", en: "Momentum & Collisions · Speed Is Not the Whole Story" },
    desc: { zh: "从 p = m·v 到 J = F·Δt，拖动质量、速度、力和时间，追踪碰撞守恒与安全停下的力。", en: "From p = m·v to J = F·Δt, tune mass, speed, force and time to trace collision conservation and safer stopping." },
    tags: [{ zh: "动量", en: "Momentum" }, { zh: "冲量", en: "Impulse" }, { zh: "碰撞", en: "Collisions" }],
    category: "physics", subtopic: "mechanics", stage: "junior", status: "live", path: "physics/mechanics/momentum-collision/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/momentum-collision/" }
  },
  {
    slug: "tcp-congestion",
    title: { zh: "网络流 · 一封消息的旅程", en: "Network Flow · A Message’s Journey" },
    desc: { zh: "从分包、延迟与带宽，到路由、TCP 握手和拥塞控制：一封消息如何穿过不可靠的网络，逐层拼成可靠的字节流。", en: "From packetization, latency and bandwidth to routing, TCP handshakes and congestion control: watch an unreliable network become a reliable byte stream layer by layer." },
    tags: [{ zh: "计算机网络", en: "Computer Networks" }, { zh: "TCP", en: "TCP" }, { zh: "拥塞控制", en: "Congestion Control" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/tcp-congestion/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/tcp-congestion/" }
  },
  {
    slug: "phonemes",
    title: { zh: "语音与音位 · 从口腔到对立", en: "Speech Sounds & Phonemes · From Mouth to Contrast" },
    desc: { zh: "从发音动作、最小对立到音节槽位和复数同化，点击一个特征，追踪它怎样改变结构与意义。", en: "From articulation and minimal pairs to syllable slots and plural assimilation, change one feature and trace how structure and meaning move." },
    tags: [{ zh: "语音学", en: "Phonetics" }, { zh: "音位", en: "Phonemes" }, { zh: "音节结构", en: "Syllable Structure" }],
    category: "language", subtopic: "phonology", stage: "senior", status: "live", path: "language/phonology/phonemes/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/phonemes/" }
  },
  {
    slug: "vowel-space",
    title: { zh: "元音的共振峰：美式英语元音 F1、F2 对照表", en: "Vowel Formants: F1 and F2 Chart for American English Vowels" },
    desc: { zh: "共振峰是声道放大的频率，F1 和 F2 基本决定听到的是哪个元音。查男声、女声、童声十个美式英语元音的 F1、F2 对照表，再在图上看它们怎样分布。", en: "Formants are the frequencies the vocal tract boosts. See F1 and F2 for ten American English vowels, for men, women and children, on a chart you can explore." },
    tags: [{ zh: "共振峰", en: "Formants" }, { zh: "元音", en: "Vowels" }, { zh: "说话人归一化", en: "Speaker Normalisation" }],
    category: "language", subtopic: "phonology", stage: "senior", status: "live", path: "language/phonology/vowel-space/", created: "2026-11-08"
  },
  {
    slug: "climate-feedback",
    title: { zh: "气候反馈 · 一笔一笔对上能量账", en: "Climate Feedback · Balance the Energy Ledger" },
    desc: { zh: "从 CO₂ 辐射强迫到冰雪、水汽和碳循环反馈，拖动旋钮追踪一条可检验的变暖因果链。", en: "Trace a testable warming chain from CO₂ forcing through ice, water-vapour and carbon-cycle feedbacks." },
    tags: [{ zh: "辐射强迫", en: "Radiative Forcing" }, { zh: "气候反馈", en: "Climate Feedback" }, { zh: "碳循环", en: "Carbon Cycle" }],
    category: "earth", subtopic: "climate", stage: "senior", status: "live", path: "earth/climate/climate-feedback/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/climate-feedback/" }
  },
  {
    slug: "linear-transform",
    title: { zh: "线性变换（线性映射）：矩阵、行列式与算例", en: "Linear Map (Linear Transformation): Matrix and Examples" },
    desc: { zh: "线性变换保持向量的加法和数乘，在平面上等于乘一个 2 × 2 矩阵。拖动矩阵看网格变形，并用算例学会求像、行列式、逆矩阵和复合。", en: "A linear map, or linear transformation, keeps vector sums and multiples intact. Drag a 2 × 2 matrix, watch the grid move, and work out images and inverses." },
    tags: [{ zh: "矩阵", en: "Matrices" }, { zh: "行列式", en: "Determinants" }, { zh: "基向量", en: "Basis Vectors" }],
    category: "math", subtopic: "linear-algebra", stage: "university", status: "live", path: "math/linear-algebra/linear-transform/", created: "2026-10-29"
  },
  {
    slug: "probability-distribution",
    title: { zh: "概率分布 · 随机性也有形状", en: "Probability Distributions · Randomness Has a Shape" },
    desc: { zh: "在离散与连续分布之间切换，拖动参数，看概率质量、密度、均值与方差如何重排。", en: "Switch between discrete and continuous distributions, then tune parameters to see mass, density, mean and variance reorganize." },
    tags: [{ zh: "概率分布", en: "Probability Distributions" }, { zh: "均值与方差", en: "Mean & Variance" }, { zh: "随机变量", en: "Random Variables" }],
    category: "probability", subtopic: "basics", stage: "senior", status: "live", path: "probability/basics/probability-distribution/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/probability-distribution/" }
  },
  {
    slug: "thermodynamics",
    title: { zh: "热力学 · 一口气追踪能量", en: "Thermodynamics · Track Energy Through a Gas" },
    desc: { zh: "拖动活塞、切换等温与绝热过程，从 P–V 曲线面积走到第一定律和卡诺效率上限。", en: "Move the piston, compare isothermal and adiabatic paths, then connect P–V area to the first law and Carnot's efficiency ceiling." },
    tags: [{ zh: "第一定律", en: "First Law" }, { zh: "P–V 图", en: "P–V Diagram" }, { zh: "热机", en: "Heat Engines" }],
    category: "physics", subtopic: "thermal", stage: "university", status: "live", path: "physics/thermal/thermodynamics/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/thermodynamics/" }
  },
  {
    slug: "buffer-capacity",
    title: { zh: "缓冲溶液：原理、pH 计算公式和算例", en: "Buffer Solutions: How They Work, pH Formula and Examples" },
    desc: { zh: "缓冲溶液怎样稳住 pH：弱酸和共轭碱如何接住外来的酸碱，亨德森–哈塞尔巴尔赫公式怎样算 pH，缓冲容量和有效范围，附血液和磷酸盐算例。", en: "How a buffer solution holds its pH: what absorbs added acid or base, the Henderson–Hasselbalch formula, buffer capacity and range, with worked examples." },
    tags: [{ zh: "缓冲溶液", en: "Buffer Solutions" }, { zh: "pH", en: "pH" }, { zh: "共轭酸碱对", en: "Conjugate Pairs" }],
    category: "chemistry", subtopic: "solutions", stage: "senior", status: "live", path: "chemistry/solutions/buffer-capacity/", created: "2026-10-29"
  },
  {
    slug: "quantum-basics",
    title: { zh: "量子基础 · 可能性先于结果", en: "Quantum Basics · Possibility Before Outcome" },
    desc: { zh: "从振幅、测量、相位到干涉，拖动一个量子比特的状态，观察概率如何先于结果出现。", en: "From amplitudes and measurement to phase and interference, tune one qubit and watch probability appear before the outcome." },
    tags: [{ zh: "振幅", en: "Amplitudes" }, { zh: "测量", en: "Measurement" }, { zh: "量子干涉", en: "Quantum Interference" }],
    category: "physics", subtopic: "modern", stage: "university", status: "live", path: "physics/modern/quantum-basics/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/quantum-basics/" }
  },
  {
    slug: "number-combinatorics",
    title: { zh: "数论与组合 · 把结构算出来", en: "Number Theory & Counting · Compute the Structure" },
    desc: { zh: "用质因数分解、欧几里得算法、gcd/lcm 和 Pascal 行，把“数有多少种”变成可追踪的结构。", en: "Use prime factors, Euclid's algorithm, gcd/lcm and Pascal rows to turn counting into a traceable structure." },
    tags: [{ zh: "质因数", en: "Prime Factors" }, { zh: "最大公因数", en: "GCD" }, { zh: "组合数", en: "Combinations" }],
    category: "math", subtopic: "arithmetic", stage: "junior", status: "live", path: "math/arithmetic/number-combinatorics/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/number-combinatorics/" }
  },
  {
    slug: "materials-science",
    title: { zh: "材料科学 · 应力如何变成断裂", en: "Materials Science · When Stress Becomes Fracture" },
    desc: { zh: "比较钢、铝和工程塑料的应力–应变响应，追踪屈服、塑性、韧性和断裂的工程取舍。", en: "Compare steel, aluminium and polymer stress–strain responses, then trace the engineering trade-offs among yield, plasticity, toughness and fracture." },
    tags: [{ zh: "应力–应变", en: "Stress–Strain" }, { zh: "屈服", en: "Yield" }, { zh: "韧性", en: "Toughness" }],
    category: "physics", subtopic: "matter", stage: "university", status: "live", path: "physics/matter/materials-science/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/materials-science/" }
  },
  {
    slug: "game-theory",
    title: { zh: "博弈论 · 先看对手会怎么选", en: "Game Theory · Look at the Other Choice First" },
    desc: { zh: "在 2×2 收益矩阵里找最佳回应、占优策略和纳什均衡，再看混合策略如何把不确定性算出来。", en: "Use a 2×2 payoff matrix to find best responses, dominant strategies and Nash equilibria, then compute mixed-strategy uncertainty." },
    tags: [{ zh: "收益矩阵", en: "Payoff Matrix" }, { zh: "纳什均衡", en: "Nash Equilibrium" }, { zh: "最佳回应", en: "Best Response" }],
    category: "math", subtopic: "applied", stage: "university", status: "live", path: "math/applied/game-theory/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/game-theory/" }
  },
  {
    slug: "neuroscience-basics",
    title: { zh: "神经科学基础 · 从静息到脉冲", en: "Neuroscience Basics · From Rest to Spike" },
    desc: { zh: "从 K⁺/Na⁺ 漏通道和静息电位走到阈值、全或无尖峰与不应期频率上限。", en: "Trace K⁺/Na⁺ leak balance into resting potential, threshold, all-or-none spikes and the refractory firing ceiling." },
    tags: [{ zh: "静息电位", en: "Resting Potential" }, { zh: "阈值", en: "Threshold" }, { zh: "不应期", en: "Refractory Period" }],
    category: "biology", subtopic: "body", stage: "senior", status: "live", path: "biology/body/neuroscience-basics/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/neuroscience-basics/" }
  },
  {
    slug: "cosmology-expansion",
    title: { zh: "宇宙膨胀：哈勃定律、红移和宇宙年龄怎么算", en: "Cosmic Expansion: Hubble’s Law, Redshift and the Age of the Universe" },
    desc: { zh: "宇宙膨胀是什么意思：星系之间的距离按同一个比例变长。哈勃定律 v = H₀d 怎么来的、红移 1 + z = 1/a 怎么算、宇宙年龄约 138 亿年怎么推出来，附 z = 0.1 的算例、三种距离的区别和常见问答。", en: "What cosmic expansion means: every distance between galaxies grows by the same factor. Where Hubble’s law v = H₀d comes from, how redshift gives 1 + z = 1/a, how the age of the universe follows, with a worked example at z = 0.1, the three kinds of distance and a short Q&A." },
    tags: [{ zh: "哈勃定律", en: "Hubble Law" }, { zh: "红移", en: "Redshift" }, { zh: "宇宙年龄", en: "Age of the Universe" }],
    category: "earth", subtopic: "astronomy", stage: "university", status: "live", path: "earth/astronomy/cosmology-expansion/", created: "2026-10-29"
  },
  {
    slug: "distributed-systems",
    title: { zh: "分布式系统 · 多个副本如何像一个值", en: "Distributed Systems · How Replicas Behave Like One Value" },
    desc: { zh: "拖动副本数、读写 quorum 和网络分区，观察复制、一致性与可用性如何互相牵制。", en: "Tune replica count, read/write quorums and partitions to see replication, consistency and availability trade-offs." },
    tags: [{ zh: "副本", en: "Replication" }, { zh: "一致性", en: "Consistency" }, { zh: "Quorum", en: "Quorum" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/distributed-systems/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/distributed-systems/" }
  },
  {
    slug: "memory-attention",
    title: { zh: "心理与认知 · 注意、记忆与干扰", en: "Psychology & Cognition · Attention, Memory & Interference" },
    desc: { zh: "用工作记忆容量、注意瓶颈、提取线索和前摄/后摄干扰，理解“记不住”背后的可计算机制。", en: "Use working-memory capacity, attention bottlenecks, retrieval cues and proactive/retroactive interference to model why recall changes." },
    tags: [{ zh: "工作记忆", en: "Working Memory" }, { zh: "注意", en: "Attention" }, { zh: "提取", en: "Retrieval" }],
    category: "psychology", subtopic: "cognition", stage: "senior", status: "live", path: "psychology/cognition/memory-attention/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/memory-attention/" }
  },
  {
    slug: "signal-detection",
    title: { zh: "信号检测论 · 分得清，和愿意说“有”，是两回事", en: "Signal Detection Theory · Telling Apart vs. Willing to Say “Yes”" },
    desc: { zh: "两位检测者都对了 80%，谁更会分辨？用命中率和虚报率把敏感度 d' 与判据 c 拆开，在 ROC 曲线上比较，再按错误代价选判据。", en: "Two detectors are both 80% correct — who discriminates better? Separate sensitivity d' from criterion c with hit and false-alarm rates, compare on the ROC curve, then pick a criterion by the cost of errors." },
    tags: [{ zh: "敏感度 d'", en: "Sensitivity d'" }, { zh: "ROC 曲线", en: "ROC Curve" }, { zh: "决策判据", en: "Decision Criterion" }],
    category: "psychology", subtopic: "cognition", stage: "university", status: "live", path: "psychology/cognition/signal-detection/", created: "2026-11-08"
  },
  {
    slug: "music-theory",
    title: { zh: "音乐理论 · 从音程到终止", en: "Music Theory · From Intervals to Cadence" },
    desc: { zh: "从半音距离和频率比走到音阶级数、和弦功能与终止，建立可计算的听觉理论直觉。", en: "Move from semitone distance and frequency ratios to scale degrees, chord function and cadence with a computable theory intuition." },
    tags: [{ zh: "音程", en: "Intervals" }, { zh: "和弦功能", en: "Chord Function" }, { zh: "终止", en: "Cadence" }],
    category: "math", subtopic: "applied", stage: "senior", status: "live", path: "math/applied/music-theory/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/music-theory/" }
  },
  {
    slug: "ethics-decisions",
    title: { zh: "伦理决策 · 把取舍说清楚", en: "Ethical Decisions · Make the Trade-off Visible" },
    desc: { zh: "用后果、权利、公平与同意四个镜头拆开决策，不替你给出道德或政策答案。", en: "Use consequences, rights, fairness and consent to unpack a decision without pretending to supply a moral or policy verdict." },
    tags: [{ zh: "后果", en: "Consequences" }, { zh: "自主同意", en: "Consent" }, { zh: "公平", en: "Fairness" }],
    category: "psychology", subtopic: "ethics", stage: "senior", status: "live", path: "psychology/ethics/ethics-decisions/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/ethics-decisions/" }
  },
  {
    slug: "veil-of-ignorance",
    title: { zh: "无知之幕 · 不知道自己会是谁时，你选哪种社会", en: "The Veil of Ignorance · Choosing a Society Before You Know Who You Will Be" },
    desc: { zh: "先选社会再抽位置：比较海萨尼的平均原则和罗尔斯的最大最小原则，用风险态度旋钮把两者接起来，再看拉平有代价时各选多大的再分配。", en: "Choose a society, then draw your position: compare Harsanyi's average rule with Rawls's maximin, connect them with a risk-attitude knob, and see how much redistribution each picks when levelling has a cost." },
    tags: [{ zh: "罗尔斯", en: "Rawls" }, { zh: "最大最小原则", en: "Maximin" }, { zh: "风险态度", en: "Risk Attitude" }],
    category: "psychology", subtopic: "ethics", stage: "senior", status: "live", path: "psychology/ethics/veil-of-ignorance/", created: "2026-11-08"
  },
  {
    slug: "statistical-inference",
    title: { zh: "统计推断 · 从样本到判断", en: "Statistical Inference · From Sample to Judgment" },
    desc: { zh: "从抽样分布走到置信区间、z 分数和 p 值，区分“数据有多不确定”和“假设有多不寻常”。", en: "Move from sampling distributions to confidence intervals, z-scores and p-values, separating data uncertainty from how unusual a hypothesis looks." },
    tags: [{ zh: "抽样分布", en: "Sampling Distribution" }, { zh: "置信区间", en: "Confidence Interval" }, { zh: "p 值", en: "p-value" }],
    category: "probability", subtopic: "inference", stage: "senior", status: "live", path: "probability/inference/statistical-inference/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/statistical-inference/" }
  },
  {
    slug: "robot-kinematics",
    title: { zh: "高阶机器人学 · 从角度到末端", en: "Advanced Robotics · From Angles to the End Effector" },
    desc: { zh: "拖动平面二连杆的关节角，追踪正/逆运动学、Jacobian 速度映射与奇异位形。", en: "Tune a planar two-link arm and trace forward/inverse kinematics, Jacobian velocity mapping and singular configurations." },
    tags: [{ zh: "正运动学", en: "Forward Kinematics" }, { zh: "逆运动学", en: "Inverse Kinematics" }, { zh: "Jacobian", en: "Jacobian" }],
    category: "computing", subtopic: "graphics", stage: "university", status: "live", path: "computing/graphics/robot-kinematics/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/robot-kinematics/" }
  },
  {
    slug: "public-health",
    title: { zh: "公共卫生 · 从曲线到干预", en: "Public Health · From Curves to Interventions" },
    desc: { zh: "用传播曲线、R₀、检测指标与干预取舍，建立流行病学的教学模型直觉。", en: "Build an epidemiology intuition with epidemic curves, R₀, test metrics and intervention trade-offs." },
    tags: [{ zh: "传播曲线", en: "Epidemic Curves" }, { zh: "R₀ 与 Rₑ", en: "R₀ & Rₑ" }, { zh: "敏感度与特异度", en: "Sensitivity & Specificity" }],
    category: "biology", subtopic: "body", stage: "senior", status: "live", path: "biology/body/public-health/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/public-health/" }
  },
  {
    slug: "computer-graphics",
    title: { zh: "计算机图形学 · 从坐标到画面", en: "Computer Graphics · From Coordinates to Pixels" },
    desc: { zh: "拖动坐标变换、光栅化和漫反射，走完一条简化的 2D 渲染管线。", en: "Tune coordinate transforms, rasterization and diffuse shading through a compact 2D rendering pipeline." },
    tags: [{ zh: "坐标变换", en: "Coordinate Transforms" }, { zh: "光栅化", en: "Rasterization" }, { zh: "漫反射", en: "Diffuse Shading" }],
    category: "computing", subtopic: "graphics", stage: "university", status: "live", path: "computing/graphics/computer-graphics/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/computer-graphics/" }
  },
  {
    slug: "mechanism-design",
    title: { zh: "机制设计与拍卖 · 报价如何改变结果", en: "Mechanism Design & Auctions · How Bids Change Outcomes" },
    desc: { zh: "比较第一价与第二价拍卖，追踪赢家、付款和收益，理解规则如何塑造激励。", en: "Compare first- and second-price auctions, then trace winners, payments and utilities to see how rules shape incentives." },
    tags: [{ zh: "第一价拍卖", en: "First-Price Auction" }, { zh: "第二价拍卖", en: "Second-Price Auction" }, { zh: "激励", en: "Incentives" }],
    category: "math", subtopic: "applied", stage: "university", status: "live", path: "math/applied/mechanism-design/", created: "2026-10-29",
    editions: { "claude-code": "variants/claude-code/mechanism-design/" }
  },
  {
    slug: "activation-energy",
    title: { zh: "活化能是什么？定义、能量图与阿伦尼乌斯公式计算", en: "Activation Energy: Definition, Diagram and Arrhenius Equation" },
    desc: { zh: "活化能是反应物变成生成物必须越过的能量门槛 Eₐ。用能量图看懂 Eₐ 和 ΔH，用阿伦尼乌斯公式由两个温度的速率常数算出活化能，并讲清升温和催化剂的作用。", en: "Activation energy is the minimum energy a collision needs to turn reactants into products. See it on an energy diagram, calculate it with the Arrhenius equation, and see what heat and catalysts do." },
    tags: [{ zh: "活化能", en: "Activation Energy" }, { zh: "阿伦尼乌斯公式", en: "Arrhenius Equation" }, { zh: "催化剂", en: "Catalysts" }],
    category: "chemistry", subtopic: "reactions", stage: "senior", status: "live", path: "chemistry/reactions/activation-energy/", created: "2026-10-30"
  },
  {
    slug: "blood-circulation",
    title: { zh: "血液循环", en: "Blood Circulation" },
    desc: { zh: "一滴血从左心室出发，先去全身再回心脏，再去肺里换气——两个环路接在同一颗心脏上，红和蓝只代表含氧量多少。", en: "A drop of blood leaves the left ventricle, visits the whole body, returns to the heart, then goes to the lungs — two loops on one heart, with red and blue showing only oxygen content." },
    tags: [{ zh: "生物", en: "Biology" }],
    category: "biology", subtopic: "body", stage: "junior", status: "live", path: "biology/body/blood-circulation/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/blood-circulation/" }
  },
  {
    slug: "buoyancy-archimedes",
    title: { zh: "浮力与阿基米德原理：公式、算例与浮沉条件", en: "Buoyancy and Archimedes’ Principle: Formula and Examples" },
    desc: { zh: "浮力等于物体排开的液体受到的重力：F浮 = ρ液 g V排。用弹簧秤和溢水杯看懂阿基米德原理，附算例、浸没比例表和浮沉条件，并解释钢船为什么能浮。", en: "Buoyant force equals the weight of the fluid displaced: F = ρgV. See Archimedes’ principle with a spring scale and an overflow can, then use worked examples to tell what floats and why steel ships do." },
    tags: [{ zh: "浮力", en: "Buoyancy" }, { zh: "阿基米德原理", en: "Archimedes’ Principle" }, { zh: "浮沉条件", en: "Float or Sink" }],
    category: "physics", subtopic: "matter", stage: "junior", status: "live", path: "physics/matter/buoyancy-archimedes/", created: "2026-10-30"
  },
  {
    slug: "combustion-triangle",
    title: { zh: "燃烧三要素（火三角）：可燃物、氧气、温度与灭火原理", en: "The Fire Triangle: Fuel, Oxygen, Heat, and How to Break It" },
    desc: { zh: "燃烧三要素是可燃物、氧气和达到着火点的温度，缺一不可。动手看火怎样自己维持下去、罩住的蜡烛为什么灭，附常见物质着火点表和各类火灾的灭火方法。", en: "The fire triangle is fuel, oxygen and heat: take one away and the fire goes out. Try it in working models, with ignition points, which side to remove for each kind of fire, and FAQs." },
    tags: [{ zh: "燃烧三要素", en: "Fire Triangle" }, { zh: "火灾与安全", en: "Fire Safety" }, { zh: "化学", en: "Chemistry" }],
    category: "chemistry", subtopic: "reactions", stage: "junior", status: "live", path: "chemistry/reactions/combustion-triangle/", created: "2026-10-30"
  },
  {
    slug: "conic-sections",
    title: { zh: "圆锥曲线：椭圆、抛物线、双曲线的定义、方程与离心率", en: "Conic Sections: Ellipse, Parabola, Hyperbola, Equations" },
    desc: { zh: "圆、椭圆、抛物线、双曲线怎样从同一个圆锥切出来？一张表对照定义、标准方程和离心率 e，附焦点计算例题、用判别式 B² − 4AC 认曲线，以及可以动手拖的图。", en: "How one cone gives a circle, ellipse, parabola and hyperbola. A table of definitions, standard equations and eccentricity, worked examples, the B² − 4AC test, and figures you can drag." },
    tags: [{ zh: "圆锥曲线", en: "Conic Sections" }, { zh: "椭圆", en: "Ellipse" }, { zh: "离心率", en: "Eccentricity" }],
    category: "math", subtopic: "geometry", stage: "senior", status: "live", path: "math/geometry/conic-sections/", created: "2026-10-30"
  },
  {
    slug: "contour-lines",
    title: { zh: "等高线：怎么看懂，怎么判断坡陡坡缓", en: "Contour Lines: What They Are and How to Read Them" },
    desc: { zh: "等高线把海拔相同的点连起来。用一张表学会看坡陡坡缓、山谷、山脊、鞍部和陡崖，再算等高距、坡度和海拔，并在虚构的山上动手检验。", en: "A contour line joins points of equal height on a map. Learn to read steep slopes, hills, valleys and ridges, with a table, worked examples and a model." },
    tags: [{ zh: "地球与太空", en: "Earth & Space" }],
    category: "earth", subtopic: "geo", stage: "junior", status: "live", path: "earth/geo/contour-lines/", created: "2026-10-30"
  },
  {
    slug: "density",
    title: { zh: "密度是什么？公式、单位换算与常见物质密度表", en: "Density: Formula, Units, Table and How to Calculate It" },
    desc: { zh: "密度是单位体积的质量，ρ = m/V。讲清公式和 g/cm³ 与 kg/m³ 的换算，附常见物质密度表、算例，用排水法测不规则物体，并解释物体的浮沉。", en: "Density is mass per unit volume, ρ = m/V. Learn the formula and units, convert g/cm³ to kg/m³, look up common materials in a table, and measure an irregular object by displacement." },
    tags: [{ zh: "密度", en: "Density" }, { zh: "密度公式", en: "Density Formula" }, { zh: "排水法", en: "Displacement Method" }],
    category: "physics", subtopic: "matter", stage: "junior", status: "live", path: "physics/matter/density/", created: "2026-10-30"
  },
  {
    slug: "dissolution-saturation",
    title: { zh: "溶解与饱和", en: "Dissolution & Saturation" },
    desc: { zh: "一勺勺往水里加盐，开始全化掉，加到某个点再也不化——这个「装满」的状态叫饱和，它不是不动了，而是溶解和结晶一样快。", en: "Add salt to water spoon by spoon: at first it all disappears, then at some point it will not dissolve any more. That “full” state is saturation — not frozen, but dissolving and crystallising at the same speed." },
    tags: [{ zh: "化学", en: "Chemistry" }],
    category: "chemistry", subtopic: "solutions", stage: "junior", status: "live", path: "chemistry/solutions/dissolution-saturation/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/dissolution-saturation/" }
  },
  {
    slug: "dna-replication",
    title: { zh: "DNA 复制与翻译 · 拉链、抄写和流水线", en: "DNA Replication and Translation · A Zipper, a Copy and an Assembly Line" },
    desc: { zh: "碱基像拉链两两配对；复制时每条链都当模板，抄写出 mRNA，核糖体再按密码子一格一格造出蛋白质。", en: "Bases pair up like a zipper; in replication each strand is a template, transcription copies a gene into mRNA, and the ribosome builds a protein codon by codon." },
    tags: [{ zh: "生物", en: "Biology" }],
    category: "biology", subtopic: "cells", stage: "senior", status: "live", path: "biology/cells/dna-replication/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/dna-replication/" }
  },
  {
    slug: "doppler-effect",
    title: { zh: "多普勒效应：公式、原理、例题与救护车警笛", en: "Doppler Effect: Formula, Examples and Why Sirens Drop" },
    desc: { zh: "声源和听者彼此靠近时听到的频率变高，远离时变低：f′ = f(c ± u)/(c ∓ v)。用动画数波峰，附警笛例题、四种情况对照表、斜向运动、回声测速、马赫锥和常见问题。", en: "Moving closer raises the frequency you hear, moving apart lowers it: f′ = f(c ± u)/(c ∓ v). See why by counting wave crests, with a siren worked out, a table of cases, radar and sonic booms." },
    tags: [{ zh: "多普勒效应", en: "Doppler Effect" }, { zh: "声波", en: "Sound Waves" }, { zh: "马赫锥", en: "Mach Cone" }],
    category: "physics", subtopic: "waves", stage: "senior", status: "live", path: "physics/waves/doppler-effect/", created: "2026-10-30"
  },
  {
    slug: "electric-fields",
    title: { zh: "电场 · 看不见的力画成图", en: "Electric Fields · Drawing an Invisible Force" },
    desc: { zh: "从一个点电荷的场出发，叠加、画场线、画等势面，最后放一个电荷看它怎么动。", en: "Start with one point charge, then add fields, draw field lines and equipotentials, and finally release a charge to watch it move." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "electromagnetism", stage: "senior", status: "live", path: "physics/electromagnetism/electric-fields/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/electric-fields/" }
  },
  {
    slug: "electrochemistry",
    title: { zh: "电化学 · 电子沿导线跑，还是被电推着跑", en: "Electrochemistry · Electrons Running Down the Wire, or Pushed Along" },
    desc: { zh: "氧化还原反应被拆成两个半电池：自发时电子沿导线流出电流（原电池），外加电压反推时就是电解池。", en: "A redox reaction is split into two half-cells: spontaneously it drives a current through the wire (a galvanic cell), and an applied opposing voltage turns it into an electrolytic cell." },
    tags: [{ zh: "化学", en: "Chemistry" }],
    category: "chemistry", subtopic: "reactions", stage: "senior", status: "live", path: "chemistry/reactions/electrochemistry/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/electrochemistry/" }
  },
  {
    slug: "electromagnetic-induction",
    title: { zh: "电磁感应 · 磁通量一变，电压就来", en: "Electromagnetic Induction · Change the Flux, Get a Voltage" },
    desc: { zh: "让磁铁穿过线圈，看磁通量的变化率怎样变成电压，再看楞次定律如何定方向、转动线圈如何发电。", en: "Pass a magnet through a coil, see how the rate of change of flux becomes a voltage, then how Lenz's law sets the direction and a spinning coil makes a generator." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "electromagnetism", stage: "senior", status: "live", path: "physics/electromagnetism/electromagnetic-induction/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/electromagnetic-induction/" }
  },
  {
    slug: "energy-pyramid",
    title: { zh: "能量金字塔 · 为什么顶级捕食者那么少", en: "The Energy Pyramid · Why Top Predators Are Rare" },
    desc: { zh: "阳光的能量一级一级往上传，每上一级只剩一成左右；顶级食肉动物为什么稀有、人吃素为什么养得活更多人，都能算出来。", en: "Sunlight's energy passes up level by level and only about a tenth survives each step; why top carnivores are rare and why a plant-based diet feeds more people can all be calculated." },
    tags: [{ zh: "生物", en: "Biology" }],
    category: "biology", subtopic: "ecology", stage: "junior", status: "live", path: "biology/ecology/energy-pyramid/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/energy-pyramid/" }
  },
  {
    slug: "enzymes",
    title: { zh: "酶：怎样起作用，受什么影响，酶活力单位怎么算", en: "Enzymes: How They Work, What Affects Them, Enzyme Units" },
    desc: { zh: "酶怎样起作用，底物浓度、温度、pH 和抑制剂怎样改变它的速率；再讲酶活力单位 U 的定义，并用一道算例算出 U/mL 和比活力 U/mg。", en: "How enzymes work and what changes their speed: substrate, temperature, pH and inhibitors. Also what an enzyme unit (U) is, with a worked U/mL and U/mg example." },
    tags: [{ zh: "生物", en: "Biology" }],
    category: "biology", subtopic: "cells", stage: "senior", status: "live", path: "biology/cells/enzymes/", created: "2026-10-30"
  },
  {
    slug: "equation-balancing",
    title: { zh: "化学方程式配平：方法、步骤与例题", en: "How to Balance Chemical Equations: Steps and Examples" },
    desc: { zh: "化学方程式配平的步骤：数原子、只改系数、氧留到最后、奇数先用半个再乘 2，也可以列等式直接算。附甲烷、乙烷、丙烷、铁生锈例题和六道练习。", en: "Balance a chemical equation step by step: count atoms, change only coefficients, leave oxygen for last, and clear halves by doubling. Worked examples and six practice reactions." },
    tags: [{ zh: "化学方程式配平", en: "Balancing Equations" }, { zh: "系数", en: "Coefficients" }, { zh: "原子守恒", en: "Conservation of Atoms" }],
    category: "chemistry", subtopic: "reactions", stage: "junior", status: "live", path: "chemistry/reactions/equation-balancing/", created: "2026-10-30"
  },
  {
    slug: "food-web",
    title: { zh: "食物链和食物网：区别、箭头方向、营养级与能量传递", en: "Food Chain vs Food Web: Arrows, Trophic Levels, Energy" },
    desc: { zh: "食物链是一条线，食物网是许多条链交织成的网。箭头从被吃的指向吃它的。用一个池塘学会数食物链、排营养级、算能量传递，看少了一种生物会怎样，附例题和问答。", en: "A food chain is one path; a food web is many chains joined. Arrows point from the eaten to the eater. Count chains, find trophic levels and work out energy." },
    tags: [{ zh: "食物链", en: "Food Chain" }, { zh: "食物网", en: "Food Web" }, { zh: "营养级", en: "Trophic Level" }],
    category: "biology", subtopic: "ecology", stage: "junior", status: "live", path: "biology/ecology/food-web/", created: "2026-10-30"
  },
  {
    slug: "isomers",
    title: { zh: "同分异构体：定义、类型、判断方法与数目（附例题）", en: "Isomers: Definition, Types, Examples and How to Count" },
    desc: { zh: "同分异构体是分子式相同、结构不同的化合物。讲清碳链异构、位置异构、官能团异构和顺反异构，怎样判断两个结构是否同一种，C₄H₁₀ 到 C₈H₁₈ 各有几种，附例题。", en: "Isomers have the same molecular formula but different structures. See the types with examples, how to tell two drawings apart, and how many isomers C₄H₁₀ to C₈H₁₈ have." },
    tags: [{ zh: "同分异构体", en: "Isomers" }, { zh: "构造异构", en: "Structural Isomers" }, { zh: "顺反异构", en: "Cis–trans" }],
    category: "chemistry", subtopic: "matter", stage: "senior", status: "live", path: "chemistry/matter/isomers/", created: "2026-10-30"
  },
  {
    slug: "kinetic-theory",
    title: { zh: "气体压强的微观图景 · 撞墙的账本", en: "The Microscopic Picture of Gas Pressure · A Ledger of Wall Hits" },
    desc: { zh: "盒子里的粒子乱撞：压强是撞墙的冲量账，温度是平均动能，速率分布自己从碰撞里长出来。", en: "Particles in a box bounce around: pressure is a ledger of wall impulses, temperature is mean kinetic energy, and the speed distribution grows out of collisions." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "thermal", stage: "university", status: "live", path: "physics/thermal/kinetic-theory/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/kinetic-theory/" }
  },
  {
    slug: "latitude-longitude",
    title: { zh: "经度和纬度：怎么读、怎么写，一度有多少千米", en: "Latitude and Longitude: How to Read and Write Coordinates" },
    desc: { zh: "纬度说南北，经度说东西，坐标先写纬度。转动地球仪学会读经纬度，附城市坐标例子、负数坐标、度分秒换算、每度多少千米的表、地图变形和时差。", en: "Latitude is north–south, longitude is east–west, and latitude comes first. Learn to read coordinates on a globe, with examples, negative values, degree lengths and time zones." },
    tags: [{ zh: "经纬度", en: "Latitude & Longitude" }, { zh: "地图", en: "Maps" }, { zh: "地理", en: "Geography" }],
    category: "earth", subtopic: "geo", stage: "junior", status: "live", path: "earth/geo/latitude-longitude/", created: "2026-10-30"
  },
  {
    slug: "magnetic-force",
    title: { zh: "洛伦兹力：公式、左手定则、圆周运动半径与周期", en: "Magnetic Force on a Moving Charge: F = qvB and r = mv/qB" },
    desc: { zh: "洛伦兹力 F = qvB，方向用左手定则判断，始终垂直于速度，不做功。由它推出圆周运动半径 r = mv/(qB) 和周期 T = 2πm/(qB)，附质子、电子算例、速度选择器和质谱仪。", en: "The magnetic force on a moving charge is F = qvB, always at right angles to the velocity. See the right-hand rule, the circle r = mv/qB and its period, with worked examples and applications." },
    tags: [{ zh: "洛伦兹力", en: "Lorentz Force" }, { zh: "左手定则", en: "Right-Hand Rule" }, { zh: "质谱仪", en: "Mass Spectrometer" }],
    category: "physics", subtopic: "electromagnetism", stage: "senior", status: "live", path: "physics/electromagnetism/magnetic-force/", created: "2026-10-30"
  },
  {
    slug: "meiosis",
    title: { zh: "减数分裂：过程图解、各时期特点、与有丝分裂的区别", en: "Meiosis: Stages, Diagram and How It Differs from Mitosis" },
    desc: { zh: "减数分裂复制一次、分裂两次，把一个 2n 细胞变成四个 n 的配子。用可拖动的图看清各时期，附染色体与 DNA 数目表、与有丝分裂的对比，讲清交叉互换和不分离。", en: "Meiosis copies DNA once and divides twice, turning one diploid cell into four haploid gametes. Step through each stage, count chromosomes and DNA, compare it with mitosis, and see crossing over." },
    tags: [{ zh: "减数分裂", en: "Meiosis" }, { zh: "减数分裂与有丝分裂", en: "Meiosis vs Mitosis" }, { zh: "交叉互换", en: "Crossing Over" }],
    category: "biology", subtopic: "cells", stage: "senior", status: "live", path: "biology/cells/meiosis/", created: "2026-10-30"
  },
  {
    slug: "molecular-shapes",
    title: { zh: "VSEPR 模型与分子的空间构型：形状表、键角与判断方法", en: "Molecular Geometry: VSEPR Chart, Shapes and Bond Angles" },
    desc: { zh: "怎样判断分子的空间构型？先数电子域和孤对电子，再查表：直线形、平面三角形、四面体、三角锥、V 形等。附键角表、例题、可转动的 3D 模型和极性判断。", en: "Find a molecule’s shape with VSEPR: count bonds and lone pairs, then read the chart of shapes and bond angles. With worked examples, a 3D model and polarity." },
    tags: [{ zh: "分子构型", en: "Molecular Geometry" }, { zh: "VSEPR", en: "VSEPR" }, { zh: "键角", en: "Bond Angle" }, { zh: "分子极性", en: "Molecular Polarity" }],
    category: "chemistry", subtopic: "matter", stage: "senior", status: "live", path: "chemistry/matter/molecular-shapes/", created: "2026-10-30"
  },
  {
    slug: "molecules-atoms",
    title: { zh: "分子与原子", en: "Atoms and Molecules" },
    desc: { zh: "原子是元素的最小单位，分子是两个或更多原子连成的整体。本页用对照表和可动手的图讲清区别：读懂 H₂O 这样的分子式、数原子、判断物理变化与化学变化。", en: "An atom is the smallest unit of an element; a molecule is two or more atoms bonded together. Compare them, read formulas like H₂O and count the atoms." },
    tags: [{ zh: "化学", en: "Chemistry" }],
    category: "chemistry", subtopic: "matter", stage: "junior", status: "live", path: "chemistry/matter/molecules-atoms/", created: "2026-10-30"
  },
  {
    slug: "natural-selection",
    title: { zh: "自然选择 · 胡椒蛾的颜色为什么翻转", en: "Natural Selection · Why the Peppered Moth Flipped Colour" },
    desc: { zh: "同一种蛾有浅色和深色两种；鸟看得见的先被吃掉，剩下的繁殖——树皮颜色一变，几代之后种群的颜色比例就跟着翻转。", en: "One species of moth comes in light and dark forms; birds eat what they can see, the survivors breed, and when the bark colour changes the colour ratio flips within a few generations." },
    tags: [{ zh: "生物", en: "Biology" }],
    category: "biology", subtopic: "ecology", stage: "senior", status: "live", path: "biology/ecology/natural-selection/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/natural-selection/" }
  },
  {
    slug: "patterns-sequences",
    title: { zh: "找规律：怎样找出规律、算出第 n 个（图解和例题）", en: "Number Patterns: How to Find the Rule and the nth Term" },
    desc: { zh: "找规律的方法：先算相邻两个数的差，差不变就写成「差 × n + 一个数」。用拼桌子和火柴棒图解，算出第 100 个，附常见数列表、差会变的规律、例题和问答。", en: "Find the rule in a number pattern: subtract neighbours, and if the difference stays the same the rule is difference × n plus a number. With pictures, examples and a table." },
    tags: [{ zh: "找规律", en: "Number Patterns" }, { zh: "第 n 个", en: "nth Term" }, { zh: "等差", en: "Common Difference" }],
    category: "math", subtopic: "algebra", stage: "primary", status: "live", path: "math/algebra/patterns-sequences/", created: "2026-10-30"
  },
  {
    slug: "periodic-trends",
    title: { zh: "元素周期律：原子半径、电离能、电负性的变化规律", en: "Periodic Trends: Atomic Radius, Ionization, Electronegativity" },
    desc: { zh: "元素周期律：同一周期从左到右，原子半径变小，电离能和电负性变大；同一族从上到下相反。附汇总表、原因、例外和排序算例。", en: "Periodic trends in one table: how atomic radius, ionization energy and electronegativity change across a period and down a group, why, and the exceptions." },
    tags: [{ zh: "化学", en: "Chemistry" }],
    category: "chemistry", subtopic: "matter", stage: "senior", status: "live", path: "chemistry/matter/periodic-trends/", created: "2026-10-30"
  },
  {
    slug: "ph-scale",
    title: { zh: "pH 标度", en: "The pH Scale" },
    desc: { zh: "酸得多厉害、碱得多厉害，用一条 0 到 14 的刻度就能说清——pH 每差 1，酸碱的「劲」差 10 倍。", en: "How acidic or alkaline something is can be placed on one 0-to-14 ruler — and each step of 1 on it is a factor of 10." },
    tags: [{ zh: "化学", en: "Chemistry" }],
    category: "chemistry", subtopic: "solutions", stage: "junior", status: "live", path: "chemistry/solutions/ph-scale/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/ph-scale/" }
  },
  {
    slug: "photoelectric-effect",
    title: { zh: "光电效应 · 光是一份一份的", en: "The Photoelectric Effect · Light Comes in Packets" },
    desc: { zh: "光电效应是光照在金属上打出电子的现象。本页讲清截止频率、逸出功和方程 E = hf − φ，演示遏止电压怎样测，并用例题算出动能和截止波长，附常见错误。", en: "The photoelectric effect is light knocking electrons out of a metal. See the threshold frequency, the equation E = hf − φ, worked examples and common mistakes." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "modern", stage: "university", status: "live", path: "physics/modern/photoelectric-effect/", created: "2026-10-30"
  },
  {
    slug: "pressure",
    title: { zh: "压强", en: "Pressure" },
    desc: { zh: "穿雪鞋不陷、图钉尖头易摁——同样的力，作用面积越小，压得越狠。「每单位面积上的压力」就是压强。", en: "Snowshoes keep you on top; a thumbtack tip goes in easily. The same force pressed on a smaller area pushes harder: force per unit area is pressure." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "matter", stage: "junior", status: "live", path: "physics/matter/pressure/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/pressure/" }
  },
  {
    slug: "resonance",
    title: { zh: "共振 · 踩中节拍，小推也能荡高", en: "Resonance · Push in Time and a Small Force Goes a Long Way" },
    desc: { zh: "从弹簧的固有节拍出发，看阻尼怎样让振动衰减，再看周期性的推力在什么频率下把振幅推到最高。", en: "Start from a spring’s natural beat, see how damping makes oscillations die away, then find the driving frequency at which periodic pushes build the largest swing." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "waves", stage: "senior", status: "live", path: "physics/waves/resonance/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/resonance/" }
  },
  {
    slug: "seasons-orbit",
    title: { zh: "地轴倾斜 23.4° 与四季的成因：公转、昼长、太阳高度", en: "Earth’s Tilt (23.4°) and Orbit: What Causes the Seasons" },
    desc: { zh: "四季来自地轴倾斜约 23.4°，不是离太阳远近。拖动日期看地球公转、直射点、正午太阳高度和昼长，附二分二至表、各纬度昼长、算例和行星倾角对比。", en: "Earth is tilted about 23.4°, and that tilt, not distance, causes the seasons. See the orbit, noon Sun and day length by date, with solstice dates, a worked example and planet tilts." },
    tags: [{ zh: "四季", en: "Seasons" }, { zh: "地轴倾斜", en: "Axial Tilt" }, { zh: "地球公转", en: "Earth’s Orbit" }],
    category: "earth", subtopic: "astronomy", stage: "junior", status: "live", path: "earth/astronomy/seasons-orbit/", created: "2026-10-30"
  },
  {
    slug: "titration-curves",
    title: { zh: "酸碱滴定曲线：化学计量点、突跃范围、pKa 与指示剂选择", en: "Titration Curve Explained: Equivalence Point, pKa, Indicator" },
    desc: { zh: "滴定曲线怎么看？强酸的化学计量点 pH 是 7，弱酸大于 7，半中和点的 pH 等于 pKa。附可拖动的滴定图、pH 数据表、指示剂变色范围表、浓度计算例题和问答。", en: "How to read an acid–base titration curve: the equivalence point, the half-equivalence point (pH = pKa) and the right indicator, with interactive graphs and an example." },
    tags: [{ zh: "滴定曲线", en: "Titration Curve" }, { zh: "化学计量点", en: "Equivalence Point" }, { zh: "酸碱指示剂", en: "pH Indicator" }],
    category: "chemistry", subtopic: "solutions", stage: "senior", status: "live", path: "chemistry/solutions/titration-curves/", created: "2026-10-30"
  },
  {
    slug: "attention-mechanism",
    title: { zh: "注意力机制 · 每个词决定看谁", en: "Attention · Every Word Decides Where to Look" },
    desc: { zh: "从「查询与键的点积」到 softmax 权重、加权求和，再到整句的注意力矩阵：每个词怎样决定「看谁多一点」。", en: "From the dot product of query and key, through softmax weights and a weighted sum, to a whole-sentence attention matrix: how each word decides whom to look at." },
    tags: [{ zh: "计算与智能", en: "Computing & AI" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/attention-mechanism/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/attention-mechanism/" }
  },
  {
    slug: "averaging-leveling",
    title: { zh: "平均数 · 移多补少", en: "Averages · Level by Pouring" },
    desc: { zh: "高低不齐的水杯互相倒一倒，水位齐平的那个高度就是平均数。", en: "Pour water between uneven cups until they are level: the common level is the mean." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "data", stage: "primary", status: "live", path: "math/data/averaging-leveling/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/averaging-leveling/" }
  },
  {
    slug: "backpropagation",
    title: { zh: "反向传播 · 误差沿网络回流", en: "Backpropagation · Error Flows Back Through the Network" },
    desc: { zh: "输出错了，每个权重该负多少责任？用最小的网络，从「推一下看变化」走到链式法则、梯度下降，再看深层网络里梯度为什么会消失。", en: "When the output is wrong, how much blame does each weight carry? Use the smallest network to go from “nudge and see” to the chain rule and gradient descent, then see why gradients vanish in deep networks." },
    tags: [{ zh: "计算与智能", en: "Computing & AI" }, { zh: "神经网络训练", en: "Training Neural Networks" }, { zh: "损失函数", en: "Loss Function" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/backpropagation/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/backpropagation/" }
  },
  {
    slug: "bandit-arms",
    title: { zh: "多臂老虎机 · 探索还是利用", en: "Multi-Armed Bandits · Explore or Exploit" },
    desc: { zh: "五台看不出差别的机器，每台的中奖率你看不见：先亲手拉几次，再看贪心、ε-贪心、UCB 和汤普森采样怎样在「多试试」与「拉最好的」之间取舍。", en: "Five machines that look alike, each with a payout rate you cannot see: pull a few by hand, then watch greedy, ε-greedy, UCB and Thompson sampling trade off “try more” against “pull the best”." },
    tags: [{ zh: "概率与统计", en: "Probability & Statistics" }],
    category: "probability", subtopic: "stochastic", stage: "university", status: "live", path: "probability/stochastic/bandit-arms/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/bandit-arms/" }
  },
  {
    slug: "bar-charts",
    title: { zh: "条形图 · 让数字站成一排比高矮", en: "Bar Charts · Numbers Standing in a Row" },
    desc: { zh: "一排柱子把数字变成长度：读得出谁高谁矮，也看得出平均线把高出和不足补平。", en: "A row of bars turns numbers into lengths: see who is taller, and watch the average line balance the highs against the lows." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "data", stage: "primary", status: "live", path: "math/data/bar-charts/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/bar-charts/" }
  },
  {
    slug: "chicken-rabbit",
    title: { zh: "鸡兔同笼 · 先假设，差额会说话", en: "Chickens & Rabbits · Assume First, Let the Gap Speak" },
    desc: { zh: "知道头数和脚数，先假设“全是鸡”，多出来的脚恰好暴露了兔子有几只。", en: "Know the heads and the feet: assume they are all chickens, and the extra feet give away how many rabbits there are." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "arithmetic", stage: "primary", status: "live", path: "math/arithmetic/chicken-rabbit/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/chicken-rabbit/" }
  },
  {
    slug: "circle-intro",
    title: { zh: "圆的认识 · 圆规、半径与 π", en: "The Circle · Compass, Radius and π" },
    desc: { zh: "圆规一转画出圆；把圆周拉直量一量，周长总是直径的 3 倍多一点——这个倍数就是 π。", en: "A compass sweeps out a circle; unroll its edge and it is always a little over 3 diameters long: that multiple is π." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "geometry", stage: "primary", status: "live", path: "math/geometry/circle-intro/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/circle-intro/" }
  },
  {
    slug: "clock-angles",
    title: { zh: "时钟与角度 · 两根针的赛跑", en: "Clocks & Angles · A Race Between Two Hands" },
    desc: { zh: "分针每分钟转 6°，时针每分钟转 0.5°，两者之差就是夹角公式。从两针的转速算起：任意时刻的夹角、12 小时里成直角和重合各多少次、已知夹角反推是几点几分，附例题和可以拖动的钟面。", en: "The minute hand turns 6° a minute and the hour hand 0.5°, and the difference between them gives the formula. Starting from those two speeds: the angle at any time, how often the hands make a right angle or overlap in twelve hours, and how to find the time from a given angle, with worked examples and a clock you can drag." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "geometry", stage: "primary", status: "live", path: "math/geometry/clock-angles/", created: "2026-10-30"
  },
  {
    slug: "decision-trees",
    title: { zh: "决策树算法：信息增益怎么算，例题与图解", en: "Decision Tree Algorithm: Entropy, Information Gain, Example" },
    desc: { zh: "决策树怎样一步步长成：熵、基尼指数和信息增益的公式，「是否打球」经典例题的手算过程，怎样给新数据分类，树太深为什么会过拟合，附可拖动的图和问答。", en: "How a decision tree is built: entropy, Gini and information gain formulas, the play-tennis example worked by hand, classifying a new case, and why deep trees overfit." },
    tags: [{ zh: "决策树", en: "Decision Tree" }, { zh: "信息增益", en: "Information Gain" }, { zh: "熵", en: "Entropy" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/decision-trees/", created: "2026-10-30"
  },
  {
    slug: "embeddings",
    title: { zh: "词向量 · 把词摆成地图", en: "Word Embeddings · Words as a Map" },
    desc: { zh: "一个词怎样变成一串数字？数字怎样衡量相似、做类比，机器又怎样不靠手工特征，从「常和谁在一起」里学出它们。", en: "How does a word become a list of numbers? How do the numbers measure similarity and solve analogies, and how can a machine learn them from “who a word keeps company with” instead of hand-made features?" },
    tags: [{ zh: "计算与智能", en: "Computing & AI" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/embeddings/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/embeddings/" }
  },
  {
    slug: "float-sink",
    title: { zh: "浮与沉 · 排开的水托住了谁", en: "Float & Sink · What the Displaced Water Holds Up" },
    desc: { zh: "同一块橡皮泥，捏成球会沉、捏成船会浮：决定浮沉的，是它排开了多少水。", en: "The same plasticine sinks as a ball but floats as a boat: what decides it is how much water it pushes aside." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "matter", stage: "primary", status: "live", path: "physics/matter/float-sink/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/float-sink/" }
  },
  {
    slug: "inequalities",
    title: { zh: "不等式 · 天平倾斜，答案是一整段", en: "Inequalities · A Tilted Scale Has a Whole Range of Answers" },
    desc: { zh: "天平不平的时候，答案不是一个数而是一段范围：在数轴上涂阴影，乘负数时要把不等号翻过来。", en: "When the scale tilts, the answer is a range, not one number: shade it on the number line, and flip the sign when you multiply by a negative." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "algebra", stage: "junior", status: "live", path: "math/algebra/inequalities/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/inequalities/" }
  },
  {
    slug: "intervals-fences",
    title: { zh: "间隔与植树 · 段数和点数差一", en: "Intervals & Fences · Gaps and Posts Differ by One" },
    desc: { zh: "路边种树、锯木头、爬楼梯：数“点”和数“段”总是差一个，看清两头种不种就不会数错。", en: "Planting trees, sawing logs, climbing stairs: counting “points” and counting “gaps” differ by one, and checking the ends tells you which way." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "arithmetic", stage: "primary", status: "live", path: "math/arithmetic/intervals-fences/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/intervals-fences/" }
  },
  {
    slug: "inverse-proportion",
    title: { zh: "反比例函数：什么是成反比，公式 y = k/x、图像和例题", en: "Inversely Proportional: Meaning, Formula and Examples" },
    desc: { zh: "两个量的乘积不变就是成反比例：y = k/x，x 变成 2 倍，y 就变成一半。用一张表和正比例对照，再拖动图像、做两道例题，学会判断什么是反比例，什么不是。", en: "Inversely proportional means the product stays constant: y = k/x, so when x doubles, y halves. Compare it with direct proportion and work through examples." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "algebra", stage: "junior", status: "live", path: "math/algebra/inverse-proportion/", created: "2026-10-30"
  },
  {
    slug: "llm-sampling",
    title: { zh: "大语言模型如何逐词生成", en: "How an LLM Writes Word by Word" },
    desc: { zh: "每一步都是一张概率条：温度把它捏尖或摊平，top-k / top-p 砍掉长尾，再随机抽一个词，一个接一个写下去。", en: "Every step is a probability bar chart: temperature sharpens or flattens it, top-k and top-p trim the tail, then one word is drawn at random and appended, again and again." },
    tags: [{ zh: "计算与智能", en: "Computing & AI" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/llm-sampling/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/llm-sampling/" }
  },
  {
    slug: "magnets",
    title: { zh: "磁铁 · 铁屑显出看不见的线", en: "Magnets · Iron Filings Reveal Unseen Lines" },
    desc: { zh: "撒一层铁屑，磁感线自己显形：它们从 N 极出发、回到 S 极，同极相斥、异极相吸。", en: "Sprinkle iron filings and the field lines show themselves: they leave the N pole and return to the S pole; like poles repel, unlike poles attract." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "electromagnetism", stage: "primary", status: "live", path: "physics/electromagnetism/magnets/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/magnets/" }
  },
  {
    slug: "mean-median-mode",
    title: { zh: "平均数、中位数、众数之争 · 三个“平均”三个故事", en: "Mean, Median, Mode · Three “Averages”, Three Stories" },
    desc: { zh: "同一组工资，三个“平均”说出三种故事；极端值一进来，只有中位数不慌。", en: "The same list of salaries, three “averages” and three stories; once an extreme value arrives, only the median stays calm." },
    tags: [{ zh: "概率与统计", en: "Probability & Statistics" }],
    category: "probability", subtopic: "statistics", stage: "junior", status: "live", path: "probability/statistics/mean-median-mode/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/mean-median-mode/" }
  },
  {
    slug: "moon-phases",
    title: { zh: "月相变化图解：八种月相的名称、顺序、时间和成因", en: "Moon Phases: The 8 Phases in Order, Names and Causes" },
    desc: { zh: "月相是怎么形成的？八种月相按顺序是新月、蛾眉月、上弦月、盈凸月、满月、亏凸月、下弦月、残月，约 29.5 天一轮。附农历日期、升落时间表、可拖动的图和问答。", en: "What causes the phases of the Moon? See the eight phases in order, from new moon to waning crescent, with a chart of dates, moonrise times and an interactive diagram." },
    tags: [{ zh: "月相", en: "Moon Phases" }, { zh: "满月", en: "Full Moon" }, { zh: "朔望月", en: "Lunar Month" }],
    category: "earth", subtopic: "astronomy", stage: "primary", status: "live", path: "earth/astronomy/moon-phases/", created: "2026-10-30"
  },
  {
    slug: "overfitting",
    title: { zh: "过拟合", en: "Overfitting" },
    desc: { zh: "用多项式去拟合带噪声的点：曲线越灵活，训练误差越小，可没见过的数据上的误差却会先降后升。看清拐点，再看数据量、换批数据和正则化怎样改变它。", en: "Fit noisy points with a polynomial: the more flexible the curve, the smaller the training error, yet the error on unseen data first falls and then rises. Find the turning point, then see how data size, resampling and regularisation change it." },
    tags: [{ zh: "计算与智能", en: "Computing & AI" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/overfitting/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/overfitting/" }
  },
  {
    slug: "pagerank",
    title: { zh: "PageRank · 随机冲浪者最后停在哪", en: "PageRank · Where the Random Surfer Ends Up" },
    desc: { zh: "被链接得最多的网页就最重要吗？用一个随机冲浪者把「重要」变成概率，再用迭代算出来，看阻尼系数和一条新链接怎样改变排名。", en: "Is the most linked-to page the most important? Turn “important” into a probability with a random surfer, compute it by iteration, and see how the damping factor and one new link change the ranking." },
    tags: [{ zh: "计算与智能", en: "Computing & AI" }],
    category: "computing", subtopic: "algorithms", stage: "university", status: "live", path: "computing/algorithms/pagerank/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/pagerank/" }
  },
  {
    slug: "place-value",
    title: { zh: "位值与计数器 · 满十进一", en: "Place Value & the Counting Frame · Ten Makes One" },
    desc: { zh: "同一个数字站在不同的位置，代表的大小差十倍、百倍：计数器上每一列的珠子满十就换成下一列的一颗。", en: "The same digit stands for ten or a hundred times more one place to the left: on a counting frame, ten beads in a column trade for one bead in the next." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "arithmetic", stage: "primary", status: "live", path: "math/arithmetic/place-value/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/place-value/" }
  },
  {
    slug: "polygon-angles",
    title: { zh: "多边形内角和公式：(n − 2) × 180°，推导、例题与角度表", en: "Interior Angles of a Polygon: Sum Formula, Table, Examples" },
    desc: { zh: "n 边形内角和 = (n − 2) × 180°，外角和 = 360°。附三角形到十二边形的角度表、由内角求边数的例题，用动画看懂三种推导、凹多边形和正多边形铺地砖。", en: "The interior angles of an n-sided polygon add up to (n − 2) × 180°, the exterior angles to 360°. See why in moving pictures, with a table from triangle to 12-gon and worked examples." },
    tags: [{ zh: "多边形内角和", en: "Interior Angles" }, { zh: "外角和", en: "Exterior Angles" }, { zh: "正多边形", en: "Regular Polygons" }],
    category: "math", subtopic: "geometry", stage: "junior", status: "live", path: "math/geometry/polygon-angles/", created: "2026-10-30"
  },
  {
    slug: "probability-frequency",
    title: { zh: "概率与频率 · 转得越多，越贴近概率", en: "Probability & Frequency · The More Spins, the Closer to the Probability" },
    desc: { zh: "一次转盘结果说不准，但转的次数越多，红色出现的频率就越稳定地围着它的概率打转。", en: "One spin cannot be predicted, but with more spins the frequency of red settles ever more steadily around its probability." },
    tags: [{ zh: "概率与统计", en: "Probability & Statistics" }],
    category: "probability", subtopic: "basics", stage: "junior", status: "live", path: "probability/basics/probability-frequency/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/probability-frequency/" }
  },
  {
    slug: "real-number-line",
    title: { zh: "实数与数轴 · √2 落在哪一点", en: "Real Numbers & the Number Line · Where √2 Lands" },
    desc: { zh: "把单位正方形的对角线转到数轴上，√2 就落在一个确定的点；它不能写成分数，却可以越逼越近。", en: "Swing the diagonal of a unit square onto the number line and √2 lands at one definite point; it cannot be written as a fraction, yet we can close in on it forever." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "arithmetic", stage: "junior", status: "live", path: "math/arithmetic/real-number-line/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/real-number-line/" }
  },
  {
    slug: "recursion-divide",
    title: { zh: "递归与分治 · 把大问题劈成小问题", en: "Recursion and Divide-and-Conquer · Splitting a Big Problem Into Small Ones" },
    desc: { zh: "从函数调用自己，到汉诺塔、递归树和归并排序：为什么有的递归瞬间完成，有的一辈子也算不完。", en: "From a function calling itself to Towers of Hanoi, recursion trees and merge sort: why some recursions finish instantly and others could not finish in a lifetime." },
    tags: [{ zh: "计算与智能", en: "Computing & AI" }],
    category: "computing", subtopic: "algorithms", stage: "university", status: "live", path: "computing/algorithms/recursion-divide/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/recursion-divide/" }
  },
  {
    slug: "similarity-scaling",
    title: { zh: "相似与缩放 · 长度、面积、体积各变几倍", en: "Similarity & Scaling · Lengths, Areas and Volumes Each Change Differently" },
    desc: { zh: "投影仪把图像放大 k 倍：边长变 k 倍，面积变 k² 倍，体积变 k³ 倍，而形状和角度不变。", en: "A projector enlarges a picture k times: lengths grow k times, areas k² times, volumes k³ times, while shape and angles stay the same." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "geometry", stage: "junior", status: "live", path: "math/geometry/similarity-scaling/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/similarity-scaling/" }
  },
  {
    slug: "simple-circuits",
    title: { zh: "简单电路 · 电流要走一圈", en: "Simple Circuits · Current Must Go Round" },
    desc: { zh: "电池、开关和灯泡连成一个完整的圈，灯才会亮；断开一处，整圈的电流同时停下。", en: "A battery, a switch and a bulb joined into one complete loop make the bulb light; break it anywhere and the current stops all round at once." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "circuits", stage: "primary", status: "live", path: "physics/circuits/simple-circuits/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/simple-circuits/" }
  },
  {
    slug: "simultaneous-equations",
    title: { zh: "二元一次方程组 · 两条直线的交点", en: "Simultaneous Equations · Where Two Lines Meet" },
    desc: { zh: "一个方程有无数个解，再加一个方程就把解“钉”在两条直线的交点上；代入和加减是把它算出来的两种办法。", en: "One equation has endless solutions; a second equation pins the answer to where two lines cross. Substitution and elimination are two ways to calculate it." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "algebra", stage: "junior", status: "live", path: "math/algebra/simultaneous-equations/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/simultaneous-equations/" }
  },
  {
    slug: "sound-vibration",
    title: { zh: "声音从振动来 · 米粒会跳的鼓", en: "Sound from Vibration · A Drum with Jumping Rice" },
    desc: { zh: "敲一下鼓，鼓面来回振动，鼓面上的米粒跳起来：声音就是物体的振动通过空气传到耳朵。", en: "Strike a drum and the drumhead vibrates, tossing the rice on it: sound is an object’s vibration carried through the air to your ear." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "waves", stage: "primary", status: "live", path: "physics/waves/sound-vibration/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/sound-vibration/" }
  },
  {
    slug: "three-views",
    title: { zh: "三视图 · 三张影子拼回立体", en: "Three Views · Three Shadows Rebuild a Solid" },
    desc: { zh: "把积木从正面、侧面、上面各看一眼，得到三张平面图；三张图对齐起来，就能还原出立体的样子。", en: "Look at a stack of blocks from the front, the left and above to get three flat pictures; line them up and you can rebuild the solid." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "geometry", stage: "junior", status: "live", path: "math/geometry/three-views/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/three-views/" }
  },
  {
    slug: "water-cycle",
    title: { zh: "水循环：蒸发、凝结、降水、径流的过程和顺序", en: "The Water Cycle: Steps in Order, From Evaporation to Runoff" },
    desc: { zh: "水循环按顺序是蒸发、凝结、降水、径流和下渗。每一步都能动手试：晒干一滩水、造一朵云、长成雨滴，附步骤表、每年流量、温度的影响和常见问题。", en: "The water cycle in order: evaporation, condensation, precipitation, runoff and infiltration. Try each step yourself, with a table of steps, yearly amounts and the effect of temperature." },
    tags: [{ zh: "水循环", en: "Water Cycle" }, { zh: "天气", en: "Weather" }, { zh: "地球科学", en: "Earth Science" }],
    category: "earth", subtopic: "climate", stage: "primary", status: "live", path: "earth/climate/water-cycle/", created: "2026-10-30"
  },
  {
    slug: "wavelets",
    title: { zh: "小波 · 让窗口随频率伸缩", en: "Wavelets · Windows That Stretch With Frequency" },
    desc: { zh: "傅里叶谱说得出「有哪些频率」，说不出「何时」。从加窗口、到让窗口随频率伸缩，再到用最少的数描述突变。", en: "A Fourier spectrum says which frequencies are present, but not when. Add a window, let the window stretch with frequency, then describe sharp changes with very few numbers." },
    tags: [{ zh: "信号与系统", en: "Signals & Systems" }],
    category: "signal", subtopic: "transforms", stage: "university", status: "live", path: "signal/transforms/wavelets/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/wavelets/" }
  },
  {
    slug: "hashing",
    title: { zh: "哈希 · 把任意输入压成固定指纹", en: "Hashing · Squeezing Any Input Into a Fixed Fingerprint" },
    desc: { zh: "任意长度的输入变成固定长度的指纹：雪崩效应、哈希表里的冲突、生日悖论，以及指纹到底要多少位才够。", en: "Any-length input becomes a fixed-length fingerprint: the avalanche effect, collisions in hash tables, the birthday paradox, and how many bits a fingerprint really needs." },
    tags: [{ zh: "计算与智能", en: "Computing & AI" }],
    category: "computing", subtopic: "algorithms", stage: "university", status: "live", path: "computing/algorithms/hashing/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/hashing/" }
  },
  {
    slug: "limits-epsilon",
    title: { zh: "极限与 ε–δ · 你说多近，我就能多近", en: "Limits and ε–δ · Name How Close, and I Can Get That Close" },
    desc: { zh: "把“无限接近”变成一场有规则的博弈：对方先给出 ε（允许的误差），你要找出 δ（x 离 a 多近就够了）。", en: "Turn \"gets arbitrarily close\" into a game with rules: the opponent gives ε (the allowed error) and you must find δ (how close x must be to a)." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "calculus", stage: "university", status: "live", path: "math/calculus/limits-epsilon/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/limits-epsilon/" }
  },
  {
    slug: "atmospheric-circulation",
    title: { zh: "大气环流与季风 · 风从哪里来", en: "Atmospheric Circulation & Monsoons · Where Winds Come From" },
    desc: { zh: "大气环流把热带多余的热量送往两极。本页用可拖动的图讲清三圈环流、地转偏向力、信风与西风带，以及季风为什么随季节反向，附算例和常见误解。", en: "Atmospheric circulation moves heat from the tropics to the poles. See how three cells, the Coriolis effect and land–sea contrast make wind belts and monsoons." },
    tags: [{ zh: "地球与太空", en: "Earth & Space" }],
    category: "earth", subtopic: "climate", stage: "senior", status: "live", path: "earth/climate/atmospheric-circulation/", created: "2026-10-30"
  },
  {
    slug: "auction-basics",
    title: { zh: "维克里拍卖（第二价格拍卖）：为什么报真实价格最划算", en: "Vickrey Auction Explained: Second-Price vs First-Price Bids" },
    desc: { zh: "维克里拍卖里，报价最高者赢，只付第二高的报价，所以报真实估值不会吃亏。用算例和图看懂原因，再比较第一价格、英式、荷式拍卖与赢家诅咒。", en: "In a Vickrey auction the highest bidder wins but pays the second-highest bid, so bidding your true value is never worse. See why, with worked examples of all four auction types." },
    tags: [{ zh: "维克里拍卖", en: "Vickrey Auction" }, { zh: "第二价格拍卖", en: "Second-Price Auction" }, { zh: "博弈论", en: "Game Theory" }],
    category: "math", subtopic: "applied", stage: "senior", status: "live", path: "math/applied/auction-basics/", created: "2026-10-30"
  },
  {
    slug: "binomial-normal",
    title: { zh: "二项分布到正态 · 钉板上长出的钟形", en: "Binomial to Normal · The Bell Curve Growing on a Pegboard" },
    desc: { zh: "小球在钉板上一层层向左或向右，落点的柱状图随层数增加，越来越像那口钟。", en: "A ball goes left or right at every peg; as the rows increase, the histogram of landing bins looks more and more like the bell." },
    tags: [{ zh: "概率与统计", en: "Probability & Statistics" }],
    category: "probability", subtopic: "basics", stage: "senior", status: "live", path: "probability/basics/binomial-normal/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/binomial-normal/" }
  },
  {
    slug: "blackbody-radiation",
    title: { zh: "黑体辐射：普朗克定律、维恩位移定律与辐射曲线", en: "Blackbody Radiation: Planck’s Law, Wien’s Law and the Curve" },
    desc: { zh: "黑体辐射只由温度决定：峰值波长 λ = b/T，总功率 σT⁴，整条曲线由普朗克定律给出。拖动温度看曲线变化，附太阳、人体、灯丝的数值表和算例，讲清紫外灾难。", en: "Blackbody radiation depends only on temperature. Drag a slider to see the curve change, then use Wien’s law, σT⁴ and Planck’s law, with worked examples and a table from the human body to the Sun." },
    tags: [{ zh: "黑体辐射", en: "Blackbody Radiation" }, { zh: "普朗克定律", en: "Planck’s Law" }, { zh: "维恩位移定律", en: "Wien’s Law" }],
    category: "physics", subtopic: "modern", stage: "senior", status: "live", path: "physics/modern/blackbody-radiation/", created: "2026-10-30"
  },
  {
    slug: "carbon-cycle",
    title: { zh: "碳循环 · 大气里的碳去了哪里", en: "The Carbon Cycle · Where the Atmosphere’s Carbon Goes" },
    desc: { zh: "碳循环是碳在大气、陆地、海洋和岩石之间的流动。本页用可操作的账本看每个碳库有多大、流量有多少，并用算例说明排放的二氧化碳去了哪里、为什么降得慢。", en: "The carbon cycle moves carbon among air, land, ocean and rock. See how big each store is, work out where emitted CO₂ ends up, and why its level falls so slowly." },
    tags: [{ zh: "地球与太空", en: "Earth & Space" }],
    category: "earth", subtopic: "climate", stage: "senior", status: "live", path: "earth/climate/carbon-cycle/", created: "2026-10-30"
  },
  {
    slug: "carnot-cycle",
    title: { zh: "卡诺循环 · 热机的效率上限", en: "The Carnot Cycle · The Ceiling on Heat-Engine Efficiency" },
    desc: { zh: "卡诺循环给出两个温度之间热机效率的上限。本页在 p–V 图上走完等温与绝热四个过程，推出效率公式 1 − Tc/Th，并用例题算出热量、功和效率，附常见错误。", en: "No heat engine between two temperatures can beat the Carnot cycle. See its four steps on a P–V diagram, use the formula 1 − Tc/Th, and follow worked examples." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "thermal", stage: "university", status: "live", path: "physics/thermal/carnot-cycle/", created: "2026-10-30"
  },
  {
    slug: "chaos-threebody",
    title: { zh: "混沌与三体 · 初始差一丝，结果天壤", en: "Chaos and the Three-Body Problem · Tiny Differences, Huge Outcomes" },
    desc: { zh: "规则完全确定，结果却无法长期预测：从一个迭代公式，到洛伦兹的蝴蝶，再到三颗星的追逐。", en: "The rules are fully deterministic, yet long-term prediction fails: from a one-line map to Lorenz’s butterfly to three stars chasing each other." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "mechanics", stage: "university", status: "live", path: "physics/mechanics/chaos-threebody/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/chaos-threebody/" }
  },
  {
    slug: "cnn-feature-maps",
    title: { zh: "卷积神经网络的特征图 · 小窗口怎样“看”图", en: "CNN Feature Maps · How a Small Window “Sees” an Image" },
    desc: { zh: "一个 3×3 的小窗口在图上滑动，边缘、模糊、锐化各是一组数字；把它们堆起来，再让机器自己学出这组数字。", en: "A 3×3 window slides across an image; edges, blur and sharpening are just different sets of nine numbers. Stack them, then let the machine learn the numbers itself." },
    tags: [{ zh: "计算与智能", en: "Computing & AI" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/cnn-feature-maps/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/cnn-feature-maps/" }
  },
  {
    slug: "compound-interest",
    title: { zh: "复利与贴现 · 时间是钱的形状", en: "Compound Interest & Discounting · Time Is the Shape of Money" },
    desc: { zh: "利息也生利息，本金就按倍数增长。算清单利和复利差在哪、平息（flat rate）为什么看着便宜、「年利率 8% 按月计息」一年实际涨多少、翻倍要几年（72 法则准不准）、20 年后的 10000 元今天值多少。", en: "When interest earns interest, money grows by multiples. Work out how simple and compound interest differ, why a flat rate looks cheap, what \"8% a year, compounded monthly\" really pays, how long money takes to double and whether the rule of 72 holds, and what 10,000 twenty years from now is worth today." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "investment", subtopic: "rates", stage: "senior", status: "live", path: "investment/rates/compound-interest/", created: "2026-10-30"
  },
  {
    slug: "counting-permutations",
    title: { zh: "排列与组合 · 数清楚有多少种", en: "Permutations & Combinations · Counting How Many Ways" },
    desc: { zh: "分步计数画成树，排列与组合只差一句话：顺序算不算数。", en: "Count in steps and draw the tree; permutations and combinations differ by one sentence: does the order matter?" },
    tags: [{ zh: "概率与统计", en: "Probability & Statistics" }],
    category: "probability", subtopic: "basics", stage: "senior", status: "live", path: "probability/basics/counting-permutations/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/counting-permutations/" }
  },
  {
    slug: "double-slit",
    title: { zh: "双缝实验 · 一颗一颗的粒子，也走出干涉条纹", en: "The Double-Slit Experiment · Single Particles Still Build Fringes" },
    desc: { zh: "一颗一颗发射电子，条纹自己长出来；一旦知道它走了哪条缝，条纹就消失。", en: "Fire particles one at a time and fringes grow by themselves; the moment you know which slit one took, the fringes vanish." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "modern", stage: "university", status: "live", path: "physics/modern/double-slit/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/double-slit/" }
  },
  {
    slug: "expected-value",
    title: { zh: "期望 · 彩票、骰子、保险放在同一台秤上", en: "Expected Value · Lotteries, Dice and Insurance on One Scale" },
    desc: { zh: "期望是长期平均的公平价：用它判断一次下注值不值，也看清为什么买保险明知吃亏还值得。", en: "Expected value is the fair price of a long-run average: use it to judge a bet, and to see why insurance can be worth buying even at a loss on average." },
    tags: [{ zh: "概率与统计", en: "Probability & Statistics" }],
    category: "probability", subtopic: "basics", stage: "senior", status: "live", path: "probability/basics/expected-value/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/expected-value/" }
  },
  {
    slug: "externalities",
    title: { zh: "外部性与庇古税 · 账记在谁头上", en: "Externalities and Pigouvian Taxes · Who Pays the Bill" },
    desc: { zh: "工厂排污的代价落在别人身上，这叫外部成本，市场因此会多生产；庇古税、产权与协商是把这笔账拉回价格里的几种办法。", en: "When a factory’s pollution falls on others, that external cost makes the market produce too much; a Pigouvian tax, property rights and bargaining are ways to pull that bill back into the price." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "applied", stage: "university", status: "live", path: "math/applied/externalities/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/externalities/" }
  },
  {
    slug: "eye-vision",
    title: { zh: "近视为什么戴凹透镜？近视、远视、老花的原理与度数", en: "Myopia, Hyperopia and Presbyopia: How Glasses Correct Sight" },
    desc: { zh: "近视是光聚在视网膜前面，用凹透镜；远视和老花是聚在后面，用凸透镜。一张表分清三者，附远点与度数的换算例题、验光单怎么看，以及可以拖动的眼球图。", en: "Short sight focuses light in front of the retina and needs a concave lens; long sight and presbyopia need a convex one. A comparison table, dioptre examples and an eye you can adjust." },
    tags: [{ zh: "近视", en: "Myopia" }, { zh: "眼镜度数", en: "Glasses Prescription" }, { zh: "眼睛", en: "Eye" }],
    category: "physics", subtopic: "optics", stage: "junior", status: "live", path: "physics/optics/eye-vision/", created: "2026-10-30"
  },
  {
    slug: "gravitational-lensing",
    title: { zh: "引力透镜 · 宇宙里的凸透镜", en: "Gravitational Lensing · A Cosmic Convex Lens" },
    desc: { zh: "引力透镜是把背后天体的光弯折过来的大质量天体。本页用可拖动的图看双像、弧和爱因斯坦环怎样形成，并用算例求偏折角、环的大小和透镜质量。", en: "A gravitational lens is a mass that bends light from something behind it. Watch double images, arcs and rings form, then calculate ring size and lens mass." },
    tags: [{ zh: "地球与太空", en: "Earth & Space" }],
    category: "earth", subtopic: "astronomy", stage: "university", status: "live", path: "earth/astronomy/gravitational-lensing/", created: "2026-10-30"
  },
  {
    slug: "gravity-orbits",
    title: { zh: "万有引力与轨道 · 横着扔出去，会落下、绕圈还是飞走", en: "Gravity and Orbits · Throw It Sideways: Fall, Circle or Escape" },
    desc: { zh: "平方反比的引力加上一点横向速度：轨道从坠落变成椭圆、圆，再到逃逸；开普勒三定律从模拟里自己浮现。", en: "An inverse-square pull plus some sideways speed: the path turns from a crash into an ellipse, a circle, then an escape; Kepler’s three laws emerge from the simulation." },
    tags: [{ zh: "地球与太空", en: "Earth & Space" }],
    category: "earth", subtopic: "astronomy", stage: "senior", status: "live", path: "earth/astronomy/gravity-orbits/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/gravity-orbits/" }
  },
  {
    slug: "hypothesis-testing",
    title: { zh: "假设检验与 p 值 · 法庭模型判硬币冤不冤", en: "Hypothesis Testing & p-Values · A Courtroom for a Coin" },
    desc: { zh: "先假定硬币公平（无罪推定），再问“如果公平，出现这么极端的结果有多罕见”；显著性水平是愿意冤枉好人的预算。", en: "Presume the coin is fair (innocent until proven guilty), then ask how rare a result this extreme would be if it were; the significance level is the budget for convicting an innocent coin." },
    tags: [{ zh: "概率与统计", en: "Probability & Statistics" }],
    category: "probability", subtopic: "inference", stage: "university", status: "live", path: "probability/inference/hypothesis-testing/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/hypothesis-testing/" }
  },
  {
    slug: "markov-chains",
    title: { zh: "马尔可夫链：转移矩阵、稳态分布和例子", en: "Markov Chains Explained: Transition Matrix, Steady State, Examples" },
    desc: { zh: "马尔可夫链的下一步只取决于现在。用天气例子学会转移矩阵和两步概率，求稳态分布，看收敛快慢、不收敛的情形、赌徒破产和等待时间，附常见应用。", en: "In a Markov chain the next step depends only on the present. Learn the transition matrix with a worked weather example, find the steady state, and see gambler’s ruin and waiting times." },
    tags: [{ zh: "马尔可夫链", en: "Markov Chain" }, { zh: "转移矩阵", en: "Transition Matrix" }, { zh: "概率", en: "Probability" }],
    category: "probability", subtopic: "stochastic", stage: "university", status: "live", path: "probability/stochastic/markov-chains/", created: "2026-10-30"
  },
  {
    slug: "mechanical-energy",
    title: { zh: "机械能守恒 · 过山车的能量账本", en: "Conservation of Mechanical Energy · The Roller Coaster’s Energy Ledger" },
    desc: { zh: "动能和重力势能此消彼长、总数不变；一旦有摩擦，少掉的机械能变成热，账本照样是平的。", en: "Kinetic and gravitational potential energy trade off while the total stays fixed; add friction and the missing mechanical energy shows up as heat, so the ledger still balances." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "mechanics", stage: "junior", status: "live", path: "physics/mechanics/mechanical-energy/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/mechanical-energy/" }
  },
  {
    slug: "newton-laws",
    title: { zh: "牛顿运动定律 · F = ma 是调出来的", en: "Newton’s Laws of Motion · F = ma, Tuned by Hand" },
    desc: { zh: "在斜面和平地上推箱子：受力箭头与加速度实时对账，F=ma 不是背出来的，是调出来的。", en: "Push a box on ice, on a rough floor and on a ramp: the force arrows and the acceleration stay in step, so F = ma is something you tune, not memorise." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "mechanics", stage: "senior", status: "live", path: "physics/mechanics/newton-laws/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/newton-laws/" }
  },
  {
    slug: "newton-method",
    title: { zh: "牛顿法求根 · 沿切线一刀跳向零点", en: "Newton’s Method · Leap to the Root Along a Tangent" },
    desc: { zh: "用切线代替曲线，每一刀都把误差的位数翻倍；失败的几种情形也画给你看。", en: "Replace the curve by its tangent and jump to where the tangent hits zero; each jump roughly doubles the correct digits. The ways it fails are drawn too." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "calculus", stage: "university", status: "live", path: "math/calculus/newton-method/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/newton-method/" }
  },
  {
    slug: "ode-phase-portraits",
    title: { zh: "微分方程相图 · 捕食者与猎物的回路", en: "ODE Phase Portraits · Predators and Prey in a Loop" },
    desc: { zh: "兔子与狐狸此消彼长：时间曲线看过程，相平面看全貌，每条轨线是一种命运。", en: "Rabbits and foxes rise and fall together: time curves show the story, the phase plane shows the whole picture, and each trajectory is a fate." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "calculus", stage: "university", status: "live", path: "math/calculus/ode-phase-portraits/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/ode-phase-portraits/" }
  },
  {
    slug: "ohms-law",
    title: { zh: "欧姆定律 · 电流是调出来的", en: "Ohm’s Law · Current You Tune by Hand" },
    desc: { zh: "电压推、电阻挡：I = U/R 不是背的，是在滑杆上一格一格调出来的。", en: "Voltage pushes, resistance holds back: I = V/R isn’t something to memorise but something you tune on a slider." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "circuits", stage: "junior", status: "live", path: "physics/circuits/ohms-law/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/ohms-law/" }
  },
  {
    slug: "poisson-process",
    title: { zh: "泊松过程：定义、公式和算例", en: "Poisson Process: Definition, Formulas and Worked Examples" },
    desc: { zh: "泊松过程描述以稳定平均速率随机发生的事件。本页给出定义、公式表和三组算例，说明它和泊松分布、泊松抽样的区别，并可动手模拟。", en: "A Poisson process models events that arrive at random at a steady average rate. See the formulas, work through examples, and how Poisson sampling differs." },
    tags: [{ zh: "概率与统计", en: "Probability & Statistics" }],
    category: "probability", subtopic: "stochastic", stage: "university", status: "live", path: "probability/stochastic/poisson-process/", created: "2026-10-30"
  },
  {
    slug: "prisoners-dilemma",
    title: { zh: "囚徒困境与演化博弈 · 合作怎样活下来", en: "The Prisoner’s Dilemma & Evolutionary Games · How Cooperation Survives" },
    desc: { zh: "一次博弈里背叛划算；重复博弈、种群演化里，“以牙还牙”式的合作可以活下来——条件是什么，页面里一格一格调出来。", en: "In a one-shot game, defecting pays; in repeated games and evolving populations tit-for-tat style cooperation can survive — and the page lets you tune the conditions." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "applied", stage: "university", status: "live", path: "math/applied/prisoners-dilemma/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/prisoners-dilemma/" }
  },
  {
    slug: "projectile-circular",
    title: { zh: "抛体与圆周 · 一直在掉，但总掉不到地上", en: "Projectiles & Circular Motion · Always Falling, Never Landing" },
    desc: { zh: "把速度劈成水平、竖直两份，各走各的；圆周运动需要不停“拽向圆心”；卫星就是水平速度大到掉下去的曲线总绕着地球转的炮弹。", en: "Split velocity into a horizontal and a vertical part that do not disturb each other; circular motion needs a steady pull toward the centre; a satellite is a cannonball whose fall keeps curving round the Earth." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "mechanics", stage: "senior", status: "live", path: "physics/mechanics/projectile-circular/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/projectile-circular/" }
  },
  {
    slug: "quantum-tunneling",
    title: { zh: "量子隧穿 · 穿墙的是概率，不是子弹", en: "Quantum Tunnelling · What Passes Through the Wall Is a Probability" },
    desc: { zh: "波撞上能量更高的墙：大部分被反弹，一小撮穿了过去——扫描隧道显微镜就靠这一小撮。", en: "A wave hits a wall higher than its energy: most of it bounces back and a small share gets through — and the scanning tunnelling microscope runs on that small share." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "modern", stage: "university", status: "live", path: "physics/modern/quantum-tunneling/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/quantum-tunneling/" }
  },
  {
    slug: "regression-correlation",
    title: { zh: "回归与相关 · 散点云里拉一条最贴的线", en: "Regression & Correlation · The Best Line Through a Cloud" },
    desc: { zh: "一堆点，一条线，一个数：相关系数 r 说“多贴”，最小二乘线说“怎么贴最好”，还有几个让人上当的陷阱。", en: "A cloud of points, a line and a number: the correlation r says how tightly they follow, the least-squares line says how best to fit them, and a few traps that fool people." },
    tags: [{ zh: "概率与统计", en: "Probability & Statistics" }],
    category: "probability", subtopic: "statistics", stage: "senior", status: "live", path: "probability/statistics/regression-correlation/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/regression-correlation/" }
  },
  {
    slug: "relativity",
    title: { zh: "狭义相对论：时间膨胀、同时性与双生子悖论", en: "Special Relativity and Time Dilation, Explained Visually" },
    desc: { zh: "狭义相对论说：光速对谁都一样，所以运动的钟走慢 γ 倍。用光钟、时空图、缪子和双生子看懂时间膨胀，附 γ 数值表、算例，以及 GPS 为什么要校正时钟。", en: "Special relativity: light has the same speed for everyone, so moving clocks run slow. See time dilation with a light clock, muons and the twin paradox, with a table of γ and worked examples." },
    tags: [{ zh: "狭义相对论", en: "Special Relativity" }, { zh: "时间膨胀", en: "Time Dilation" }, { zh: "双生子悖论", en: "Twin Paradox" }],
    category: "physics", subtopic: "modern", stage: "university", status: "live", path: "physics/modern/relativity/", created: "2026-10-30"
  },
  {
    slug: "risk-pooling",
    title: { zh: "风险池化与保险 · 一万人各摊一点", en: "Risk Pooling & Insurance · Ten Thousand People Each Chip In" },
    desc: { zh: "个人遇到的是 0 或 10000 元的赌局；一万人合在一起，却变成一笔几乎可以预先算好的账——大数定律的商业形态，以及它失灵的地方。", en: "One person faces a gamble of $0 or $10,000; ten thousand together face an account that can be worked out ahead of time — the law of large numbers as a business, and where it fails." },
    tags: [{ zh: "概率与统计", en: "Probability & Statistics" }],
    category: "probability", subtopic: "stochastic", stage: "university", status: "live", path: "probability/stochastic/risk-pooling/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/risk-pooling/" }
  },
  {
    slug: "rsa-encryption",
    title: { zh: "RSA 公钥加密 · 乘起来容易，拆开来难", en: "RSA Public-Key Encryption · Easy to Multiply, Hard to Split" },
    desc: { zh: "把两个大质数相乘只要一步，从乘积倒推两个质数却要天文数字的步数——这种不对称，让“公开的锁、私藏的钥匙”成为可能。", en: "Multiplying two big primes takes one step; recovering them from the product takes an astronomical number — and that asymmetry makes a public lock and a private key possible." },
    tags: [{ zh: "计算与智能", en: "Computing & AI" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/rsa-encryption/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/rsa-encryption/" }
  },
  {
    slug: "seismic-waves",
    title: { zh: "地震波：P 波、S 波、面波（L 波）和地核影区", en: "Seismic Waves: P, S and L Waves, and What They Reveal" },
    desc: { zh: "地震波分 P 波、S 波和面波（L 波）。看它们怎样到达、怎样拐弯，用 S − P 时间差算震中距离，读地震图，比较震级与能量，并由影区量出液态外核。", en: "Seismic waves are P, S and surface (L) waves. Compare their motion and speed, use the S − P gap to find an epicentre, read a seismogram, and see how shadow zones reveal the core." },
    tags: [{ zh: "地震波", en: "Seismic Waves" }, { zh: "地球内部", en: "Earth’s Interior" }, { zh: "地震", en: "Earthquakes" }],
    category: "earth", subtopic: "geo", stage: "senior", status: "live", path: "earth/geo/seismic-waves/", created: "2026-10-30"
  },
  {
    slug: "sequences-series",
    title: { zh: "数列与求和 · 叠砖与棋盘麦粒", en: "Sequences & Series · Stacked Bricks and Chessboard Grains" },
    desc: { zh: "叠砖每层多一块是等差，棋盘麦粒每格翻倍是等比；倒序相加当场拼出求和公式，等比求和则告诉你“无限多项”能不能有尽头。", en: "Bricks with one more per layer are arithmetic, grains that double per square are geometric; add a row backwards to build the sum formula on the spot, and see whether infinitely many terms can add up." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "algebra", stage: "senior", status: "live", path: "math/algebra/sequences-series/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/sequences-series/" }
  },
  {
    slug: "series-parallel",
    title: { zh: "串联与并联 · 电流的分与合", en: "Series & Parallel · Splitting and Merging Current" },
    desc: { zh: "一条河上两个水闸首尾相接是串联，河水分成两条支流再汇合是并联——电流和电压分别怎样分？粒子流速画出来。", en: "Two sluice gates on one river end to end are in series; a river that splits into two branches and rejoins is in parallel — how do current and voltage divide? The flowing dots show it." },
    tags: [{ zh: "物理与电路", en: "Physics & Circuits" }],
    category: "physics", subtopic: "circuits", stage: "junior", status: "live", path: "physics/circuits/series-parallel/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/series-parallel/" }
  },
  {
    slug: "shortest-path",
    title: { zh: "最短路 · 从起点像洪水一样漫开", en: "Shortest Path · Flooding Out From the Start" },
    desc: { zh: "迪杰斯特拉算法每次“确认”离起点最近的那个点：最短路径是被“漫到”的顺序逼出来的；也看它怎样在带权地图上绕开泥地，以及什么时候会出错。", en: "Dijkstra’s algorithm “settles” the nearest node at a time: the shortest paths are forced out by the order in which the flood reaches things; see how it detours around mud on a weighted map and when it breaks." },
    tags: [{ zh: "计算与智能", en: "Computing & AI" }],
    category: "computing", subtopic: "algorithms", stage: "university", status: "live", path: "computing/algorithms/shortest-path/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/shortest-path/" }
  },
  {
    slug: "solid-geometry",
    title: { zh: "立体几何 · 转一转，再切一刀", en: "Solid Geometry · Turn It, Then Cut It" },
    desc: { zh: "立体几何研究三维图形。本页给出七种常见立体的体积和表面积公式，附逐步算例，再让你亲手转动、切开和展开一个立方体。", en: "Solid geometry studies 3D shapes. Get the volume and surface area formulas for seven solids, follow worked examples, then turn, slice and unfold a cube." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "geometry", stage: "junior", status: "live", path: "math/geometry/solid-geometry/", created: "2026-10-30"
  },
  {
    slug: "sound-waves",
    title: { zh: "声波是什么？声音的频率、波长、声速、响度和音色", en: "What Is a Sound Wave? Frequency, Wavelength, Speed, Loudness" },
    desc: { zh: "声波是一疏一密向外传播的图样，空气本身不跟着走。动手看频率、波长、声速和 v = fλ，算 440 Hz 的波长，附常见频率波长表、分贝、音色、拍和回声测距。", en: "A sound wave is a travelling pattern of squeezes and stretches; the air itself stays put. See frequency, wavelength, speed, loudness, timbre and beats, with v = fλ worked out." },
    tags: [{ zh: "声波", en: "Sound Waves" }, { zh: "波", en: "Waves" }, { zh: "物理", en: "Physics" }],
    category: "physics", subtopic: "waves", stage: "junior", status: "live", path: "physics/waves/sound-waves/", created: "2026-10-30"
  },
  {
    slug: "taylor-series",
    title: { zh: "泰勒级数（泰勒展开）：公式、常用展开式与误差", en: "Taylor Series Formula: Examples, Common Series and Error" },
    desc: { zh: "泰勒公式把函数写成多项式：系数是 f⁽ᵏ⁾(a)/k!。附 sin、cos、eˣ、ln(1+x) 等常用展开式，用算例和动图讲清误差估计、收敛半径，以及与傅里叶级数的区别。", en: "The Taylor series writes a function as a polynomial with coefficients f⁽ᵏ⁾(a)/k!. See a worked example, a table for sin, cos, eˣ and ln(1+x), the error bound and the radius of convergence." },
    tags: [{ zh: "泰勒级数", en: "Taylor Series" }, { zh: "麦克劳林级数", en: "Maclaurin Series" }, { zh: "收敛半径", en: "Radius of Convergence" }],
    category: "math", subtopic: "calculus", stage: "university", status: "live", path: "math/calculus/taylor-series/", created: "2026-10-30"
  },
  {
    slug: "vectors",
    title: { zh: "向量 · 有方向的量", en: "Vectors · Quantities With a Direction" },
    desc: { zh: "力的合成是箭头首尾相接，坐标里加法就是分量各自相加；点积让两个箭头“投影”出一个数。", en: "Combining forces is joining arrows head to tail; in coordinates, addition just adds the components; the dot product turns two arrows’ “projection” into a number." },
    tags: [{ zh: "数学基础", en: "Mathematical Foundations" }],
    category: "math", subtopic: "linear-algebra", stage: "senior", status: "live", path: "math/linear-algebra/vectors/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/vectors/" }
  },
  {
    slug: "stocks-bonds",
    title: { zh: "股票与债券 · 买到的到底是什么", en: "Stocks & Bonds · What Do You Actually Buy" },
    desc: { zh: "买股票是买下公司的一小份所有权，买债券是借钱给它收利息；公司出问题时，债主先、股东后。", en: "Buying a stock buys a small slice of ownership; buying a bond lends money for interest — and if the company fails, lenders are paid before shareholders." },
    tags: [{ zh: "投资", en: "Investment" }],
    category: "investment", subtopic: "basics", stage: "junior", status: "live", path: "investment/basics/stocks-bonds/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/stocks-bonds/" }
  },
  {
    slug: "risk-return",
    title: { zh: "风险与回报 · 为什么风险大承诺回报高", en: "Risk & Return · Why Do Riskier Things Usually Promise More" },
    desc: { zh: "波动大的东西必须承诺更高回报才有人愿意承担；但承诺不等于到手，分布比平均数更诚实。", en: "Volatile options must promise more to attract takers — but a promise is not a payout; the distribution is more honest than the average." },
    tags: [{ zh: "投资", en: "Investment" }],
    category: "investment", subtopic: "basics", stage: "junior", status: "live", path: "investment/basics/risk-return/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/risk-return/" }
  },
  {
    slug: "diversification",
    title: { zh: "分散投资 · 为什么不把鸡蛋放一个篮子里", en: "Diversification · Why Not Put All Eggs in One Basket" },
    desc: { zh: "组合波动看的是资产之间的相关性，不是数量；十只同涨同跌的资产约等于一只。", en: "A portfolio's wobble depends on how its assets move together, not how many there are; ten assets moving as one behave like one." },
    tags: [{ zh: "投资", en: "Investment" }],
    category: "investment", subtopic: "basics", stage: "junior", status: "live", path: "investment/basics/diversification/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/diversification/" }
  },
  {
    slug: "fees-compounding",
    title: { zh: "费率与复利 · 1% 的费率怎么吃掉回报", en: "Fees & Compounding · How Does a 1% Fee Eat Returns" },
    desc: { zh: "费率从收益率里扣，1% 乘上 30 年复利，能吃掉约四分之一终值。", en: "A fee comes out of the return every year; 1% compounded over 30 years eats roughly a quarter of the final value." },
    tags: [{ zh: "投资", en: "Investment" }],
    category: "investment", subtopic: "rates", stage: "senior", status: "live", path: "investment/rates/fees-compounding/", created: "2026-10-30",
    editions: { "claude-code": "variants/claude-code/fees-compounding/" }
  },
  {
    slug: "interest-rates-bonds",
    title: { zh: "利率与债券 · 利率升为什么债价跌", en: "Interest Rates & Bonds · Why Do Bond Prices Fall When Rates Rise" },
    desc: { zh: "债券是一串固定的未来现金流。市场利率升高，这些现金流折现得更重，现值就变小，旧债券只有降价才卖得掉。拖动利率看价格怎么走，算出利率到 8% 时这张债券值多少，并看清为什么期限越长跌得越多。", en: "A bond is a fixed stream of future cash. When market rates rise, that cash is discounted more heavily, its present value falls, and an older bond has to drop in price to sell. Drag the rate to watch the price move, work out what the bond is worth at 8%, and see why longer bonds fall further." },
    tags: [{ zh: "投资", en: "Investment" }],
    category: "investment", subtopic: "rates", stage: "senior", status: "live", path: "investment/rates/interest-rates-bonds/", created: "2026-10-30"
  },
  {
    slug: "atlas-investment",
    title: { zh: "投资知识地图", en: "Investment Atlas" },
    desc: { zh: "投资的 12 个概念、22 条联系、5 条问题路线：从基础概念、市场与工具、风险、估值到行为，沿问题链走进对应的交互讲解。", en: "12 investment concepts, 22 connections, 5 question routes across foundations, markets, risk, valuation, and behavior — follow a question into its interactive lesson." },
    tags: [{ zh: "概念关系", en: "Concept Connections" }, { zh: "探索路线", en: "Exploration Routes" }],
    category: "investment", stage: "university", status: "live", path: "investment/atlas/", created: "2026-10-30"
  },
  {
    slug: "how-brunelleschis-dome-was-built",
    title: { zh: "圣母百花大教堂的穹顶是怎么建成的？", en: "How Was Brunelleschi's Dome Built?" },
    desc: { zh: "四十多米的大口，没有从地面搭起的木拱架，布鲁内莱斯基的穹顶怎么一圈圈砌到顶？鱼骨纹、双层壳、牛拉吊机和裂缝，文书写了什么，哪些只是后人推想。五个可以动手的模型。", en: "How was Brunelleschi's dome built with no timber frame from the ground? Rings, herringbone brick, two shells and an ox hoist: what is documented, what is theory." },
    tags: [{ zh: "建筑", en: "Architecture" }, { zh: "穹顶", en: "Domes" }, { zh: "文艺复兴", en: "Renaissance" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "architecture", stage: "senior", status: "live", path: "arts/architecture/how-brunelleschis-dome-was-built/", created: "2026-12-24"
  },
  {
    slug: "why-concert-halls-sound-good",
    title: { zh: "音乐厅的声音为什么好听？混响、侧墙和鞋盒", en: "Why Do Concert Halls Sound Good? Reverberation and Side Walls" },
    desc: { zh: "混响是什么，混响时间怎么算，教堂和音乐厅各要多长？同一支乐队在不同的厅里为什么差这么多？从侧墙的反射、赛宾公式、坐满的观众讲到柏林、深圳和埃皮达鲁斯，五个可以动手的模型。", en: "Concert hall acoustics: why one hall sounds alive and another dead. How reverb works, Sabine's formula and its limits, side walls, and five models to try." },
    tags: [{ zh: "建筑声学", en: "Architectural Acoustics" }, { zh: "混响", en: "Reverberation" }, { zh: "音乐厅", en: "Concert Halls" }, { zh: "声学", en: "Acoustics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "architecture", stage: "senior", status: "live", path: "arts/architecture/why-concert-halls-sound-good/", created: "2026-12-25"
  },
  {
    slug: "how-paint-colours-mix",
    title: { zh: "什么颜色加什么颜色等于紫色、棕色？", en: "What Colors Make Brown or Purple?" },
    desc: { zh: "偏蓝的红加蓝，再加白，才调得出紫；棕色其实是暗下去的橙。为什么黄颜料加蓝颜料变绿，黄光加蓝光却不会？用实测的油画颜料光谱讲清混色，附六个可动手的模型和一张调色对照表。", en: "Purple needs a bluish red and a blue, plus white. Brown is a dark orange. Why yellow and blue paint give green when lights don't, with six labs to try." },
    tags: [{ zh: "色彩", en: "Colour" }, { zh: "颜料", en: "Paint" }, { zh: "光学", en: "Optics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "colour", stage: "senior", status: "live", path: "arts/colour/how-paint-colours-mix/", created: "2026-12-24"
  },
  {
    slug: "what-colour-is",
    title: { zh: "颜色到底是什么", en: "What Colour Is" },
    desc: { zh: "光只有波长，可“品红”没有对应的波长，那它是什么？这篇从眼睛里的三种视锥讲起：一整条光谱怎样被压成三个数，所有颜色怎样画进一张图，光为什么越加越亮、颜料为什么越混越暗，屏幕和打印机各能显示多少，亮度为什么不是线性的，同一条裙子为什么有人看成白金、有人看成蓝黑，以及颜料和肥皂泡的颜色从哪来。七个可以动手的模型，最后是广色域显示、色觉矫正和量子点的前沿。", en: "Light has only wavelengths, yet magenta has no wavelength of its own, so what is it? This essay starts from the three kinds of cone cell in the eye: how a whole spectrum is squeezed into three numbers, how every colour fits on one chart, why lights get brighter as you add them while paints get darker, how much a screen or a printer can show, why brightness is not linear, why the same dress looks white and gold to some people and blue and black to others, and where the colours of pigments and soap bubbles come from. Seven hands-on models, ending with the frontier: wide-gamut displays, correcting colour blindness and quantum dots." },
    tags: [{ zh: "色彩", en: "Colour" }, { zh: "色觉", en: "Colour Vision" }, { zh: "色度学", en: "Colorimetry" }, { zh: "显示与印刷", en: "Displays & Print" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "colour", stage: "senior", status: "live", path: "arts/colour/what-colour-is/", created: "2026-12-02"
  },
  {
    slug: "how-knitting-and-weaving-work",
    title: { zh: "针织和梭织有什么区别？T 恤为什么能拉长", en: "Knitting vs Weaving: Why T-Shirts Stretch and Jeans Don't" },
    desc: { zh: "梭织布的线几乎是直的，一拉就没有余量；针织布由线圈串成，拉它只是让线圈变形。从织布机、斜纹和缎纹讲到脱丝、卷边和打孔卡，附五个可以动手的模型。", en: "Woven threads run almost straight, so there is little to give. A knit is made of loops, and pulling only changes their shape. Five labs to try." },
    tags: [{ zh: "纺织", en: "Textiles" }, { zh: "工艺", en: "Craft" }, { zh: "材料", en: "Materials" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "craft", stage: "senior", status: "live", path: "arts/craft/how-knitting-and-weaving-work/", created: "2026-12-25"
  },
  {
    slug: "how-porcelain-is-made",
    title: { zh: "瓷器是怎么烧成的？陶和瓷有什么区别？", en: "How Is Porcelain Made, and How Is It Different from Pottery?" },
    desc: { zh: "陶的泥坯烧完仍有孔，会吸水；瓷里的长石化成玻璃，把孔填满，所以不吸水，薄处还透光。从高岭土、窑里每一段温度讲到青花、开片和迈森，附五个可以动手的模型。", en: "Fired pottery is still full of pores. In porcelain, melted feldspar fills them with glass, so it holds water and lets light through. Five labs to try." },
    tags: [{ zh: "陶瓷", en: "Ceramics" }, { zh: "工艺", en: "Craft" }, { zh: "材料", en: "Materials" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "craft", stage: "senior", status: "live", path: "arts/craft/how-porcelain-is-made/", created: "2026-12-24"
  },
  {
    slug: "how-animation-works",
    title: { zh: "动画的原理：静止的画为什么会动得像活的", en: "How Does Animation Work? The 12 Principles, Tried Out" },
    desc: { zh: "同一个圆，为什么有的动法像皮球，有的像铁球？从小球的间距讲到动画十二法则、压扁拉长、关键画和中间画、一拍二、定格与动作捕捉，再看 2026 年机器画中间画到了哪一步。六个可以动手的模型。", en: "How still drawings come to look alive: try the 12 principles of animation, with examples, then see keyframes, stop motion, motion capture and AI." },
    tags: [{ zh: "动画", en: "Animation" }, { zh: "动画十二法则", en: "12 Principles of Animation" }, { zh: "定格动画", en: "Stop Motion" }, { zh: "电影", en: "Film" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "film", stage: "senior", status: "live", path: "arts/film/how-animation-works/", created: "2026-12-24"
  },
  {
    slug: "how-film-editing-works",
    title: { zh: "蒙太奇是什么：剪辑为什么看着不跳", en: "Types of Cuts and the Kuleshov Effect: How Film Editing Works" },
    desc: { zh: "电影几秒就换一次画面，观众却常常没注意到。从一秒 24 张静止的画讲到剪辑的种类、180 度轴线、动作中剪、库里肖夫效应和蒙太奇，再看镜头百年来怎样先变长、再变短。七个可以动手的模型。", en: "Films change picture every few seconds, yet we rarely notice. Try the types of cuts, the 180-degree rule, match on action, montage and the Kuleshov effect." },
    tags: [{ zh: "电影", en: "Film" }, { zh: "电影剪辑", en: "Film Editing" }, { zh: "蒙太奇", en: "Montage" }, { zh: "注意力", en: "Attention" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "film", stage: "senior", status: "live", path: "arts/film/how-film-editing-works/", created: "2026-12-24"
  },
  {
    slug: "how-green-screen-works",
    title: { zh: "绿幕抠图的原理：为什么是绿色，头发丝怎么办", en: "How Does Green Screen Work, and Why Is It Green?" },
    desc: { zh: "绿幕怎样把人和背景分开？为什么用绿色，什么时候改用蓝色？头发丝、玻璃杯和脸上的绿光为什么难处理？六个模型在小画面上真的抠一遍，再讲没有电脑时电影怎么换背景，以及 LED 大屏和 AI 抠像走到了哪一步。", en: "How does a green screen separate a person from the wall? Try six working models of keying, hair, spill and LED walls, and see why green, and when blue." },
    tags: [{ zh: "电影", en: "Film" }, { zh: "绿幕", en: "Green Screen" }, { zh: "合成", en: "Compositing" }, { zh: "图像处理", en: "Image Processing" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "film", stage: "senior", status: "live", path: "arts/film/how-green-screen-works/", created: "2026-12-24"
  },
  {
    slug: "how-instruments-make-sound",
    title: { zh: "乐器发声原理：琴弦、笛子和鼓怎么发出声音", en: "How Do Instruments Make Sound? Strings, Pipes and Drums" },
    desc: { zh: "琴弦自己几乎不出声，笛子里振动的是空气，普通的鼓皮没有明确音高。从吉他、琵琶、钢琴讲到笛子、单簧管、小号和鼓，说清乐器怎么发声、音色为什么不同。五个可以动手、按了才响的模型，声音都由浏览器现场合成。", en: "A string alone is almost silent, a flute vibrates only its air, and most drums have no clear pitch. Hear how guitars, pianos, flutes and drums make sound." },
    tags: [{ zh: "乐器", en: "Musical Instruments" }, { zh: "声学", en: "Acoustics" }, { zh: "音色", en: "Timbre" }, { zh: "声音合成", en: "Sound Synthesis" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "music", stage: "senior", status: "live", path: "arts/music/how-instruments-make-sound/", created: "2026-12-24"
  },
  {
    slug: "how-vinyl-records-work",
    title: { zh: "黑胶唱片原理：唱片为什么能发出声音？", en: "How Do Vinyl Records Work? One Groove, a Whole Band" },
    desc: { zh: "一条塑料沟槽怎么存下一整支乐队，还分得出左右？从针尖、立体声沟槽、每分钟 33 转、内圈失真、RIAA 曲线讲到压片和磨损，也公平地回答黑胶是不是更好听。六个可以动手的模型，声音按了才响。", en: "How do vinyl records work? One groove holds a whole band in stereo. See the needle, the 33 rpm choice, the RIAA curve, and whether vinyl really sounds better." },
    tags: [{ zh: "黑胶唱片", en: "Vinyl Records" }, { zh: "声学", en: "Acoustics" }, { zh: "录音技术", en: "Sound Recording" }, { zh: "立体声", en: "Stereo Sound" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "music", stage: "senior", status: "live", path: "arts/music/how-vinyl-records-work/", created: "2026-12-24"
  },
  {
    slug: "why-notes-sound-good-together",
    title: { zh: "为什么有些音放在一起好听", en: "Why Some Notes Sound Good Together" },
    desc: { zh: "一个音其实是一叠泛音；两个音的泛音撞在一起会拍、会发糙。把粗糙加起来，简单的频率比自己冒出来；再把五度一个个叠上去，就明白钢琴为什么一个八度是十二个键。八个可以听、可以拖动的模型。", en: "A note is really a stack of harmonics, and when two notes' harmonics collide they beat and turn rough. Add up the roughness and the simple frequency ratios appear on their own; stack fifths one by one and you see why a piano has twelve keys to the octave. Eight models you can hear and drag." },
    tags: [{ zh: "泛音", en: "Harmonics" }, { zh: "协和与不协和", en: "Consonance & Dissonance" }, { zh: "律制", en: "Tuning Systems" }, { zh: "十二平均律", en: "Equal Temperament" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "music", stage: "senior", status: "live", path: "arts/music/why-notes-sound-good-together/", created: "2026-11-18"
  },
  {
    slug: "why-rhythm-moves-us",
    title: { zh: "节奏和节拍有什么区别：为什么听了想动", en: "Rhythm, Time Signatures and Syncopation: Why Music Makes Us Move" },
    desc: { zh: "节拍是你心里均匀的脉搏，节奏是声音实际落下的位置，两者错开一点，人就想动。从一下一下的拍子讲到拍号、切分、复节奏和摇摆，再看跟拍误差、想动的实验、会打拍子的动物和各地的数拍法。八个可以听、也可以静音看的模型。", en: "The beat is the even pulse you feel; the rhythm is where sounds fall. Hear time signatures, syncopation, polyrhythm and swing, and why music moves us." },
    tags: [{ zh: "节奏", en: "Rhythm" }, { zh: "节拍与拍号", en: "Metre and Time Signatures" }, { zh: "切分音", en: "Syncopation" }, { zh: "音乐心理学", en: "Music Psychology" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "music", stage: "senior", status: "live", path: "arts/music/why-rhythm-moves-us/", created: "2026-12-24"
  },
  {
    slug: "what-makes-a-story-suspenseful",
    title: { zh: "悬念是怎么造出来的？剧透会毁掉故事吗", en: "What Makes a Story Suspenseful, and Do Spoilers Ruin It?" },
    desc: { zh: "悬念是什么意思？它不等于“不知道”，而是心里的判断马上就要动了。这篇讲悬念和惊讶的区别、桌子底下的炸弹、“且听下回分解”，以及剧透实验到底发现了什么。五个可以动手的模型。", en: "What makes a story suspenseful? Not ignorance, but a belief about to move. Try five models, and see what experiments found when readers were given spoilers." },
    tags: [{ zh: "故事", en: "Storytelling" }, { zh: "写作", en: "Writing" }, { zh: "概率", en: "Probability" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "story", stage: "senior", status: "live", path: "arts/story/what-makes-a-story-suspenseful/", created: "2026-12-25"
  },
  {
    slug: "how-a-camera-makes-a-picture",
    title: { zh: "相机是怎么拍出一张照片的？", en: "How Does a Camera Make a Picture?" },
    desc: { zh: "光圈、快门决定有多少光进来，ISO 只决定这些光显示得多亮。从一个小孔讲起：对焦、景深、运动模糊、噪点、颜色、手机的计算摄影，以及算出来的照片还算不算记录。", en: "Aperture and shutter speed set how much light gets in; ISO only sets how bright it looks. Built up from a pinhole: focus, depth of field, blur, noise, colour, phones." },
    tags: [{ zh: "摄影", en: "Photography" }, { zh: "光学", en: "Optics" }, { zh: "图像", en: "Images" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "visual", stage: "senior", status: "live", path: "arts/visual/how-a-camera-makes-a-picture/", created: "2026-12-24"
  },
  {
    slug: "how-fake-paintings-are-caught",
    title: { zh: "名画造假是怎么被识破的？", en: "How Are Fake Paintings Caught?" },
    desc: { zh: "几粒颜料怎么证明一幅画比它的签名年轻？从梅赫伦（van Meegeren）的假维米尔讲起：铅 210、核试验留下的碳 14、不该出现的颜料、X 射线和裂纹，中国书画的临摹与印章，还有 AI。配六个能动手的模型。", en: "How can a few grains of paint show that a painting is younger than its signature? Van Meegeren’s fake Vermeers, lead-210, bomb carbon, pigments, X-rays and AI." },
    tags: [{ zh: "艺术品鉴定", en: "Art authentication" }, { zh: "赝品", en: "Forgery" }, { zh: "断代", en: "Dating methods" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "visual", stage: "senior", status: "live", path: "arts/visual/how-fake-paintings-are-caught/", created: "2026-12-24"
  },
  {
    slug: "how-paper-folds",
    title: { zh: "一张纸最多能对折几次：折纸里的数学", en: "How Many Times Can You Fold a Piece of Paper? The Math of Origami" },
    desc: { zh: "一张纸最多能对折几次？为什么常说七次，世界纪录十二次是怎么折出来的，对折 42 次真能到月亮吗。再看折纸的数学原理：哪些折痕能压平，地图怎么一拉就开。五个可以动手的模型。", en: "How many times can you fold a piece of paper? Why seven feels like the limit, how twelve was done, whether 42 folds reach the Moon, and the math of origami." },
    tags: [{ zh: "折纸", en: "Origami" }, { zh: "几何", en: "Geometry" }, { zh: "翻倍", en: "Doubling" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "visual", stage: "senior", status: "live", path: "arts/visual/how-paper-folds/", created: "2026-12-24"
  },
  {
    slug: "how-perspective-works",
    title: { zh: "一张平的画，为什么看着有远近？", en: "How Does Perspective Work?" },
    desc: { zh: "画面是平的，远近靠一条规则：离眼睛远一倍，画出来就小一半。这篇讲清消失点从哪来、一点两点三点透视有什么区别、长卷为什么不用一个视点、焦距改不改透视。", en: "Perspective works by one rule: twice as far from the eye, half the size. Where vanishing points come from, 1-, 2- and 3-point perspective, and focal length." },
    tags: [{ zh: "透视", en: "Perspective" }, { zh: "绘画", en: "Drawing" }, { zh: "摄影", en: "Photography" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "visual", stage: "senior", status: "live", path: "arts/visual/how-perspective-works/", created: "2026-12-23"
  },
  {
    slug: "which-shapes-tile-a-floor",
    title: { zh: "密铺：哪些图形能铺满地面，为什么只有 17 种花纹", en: "What Is a Tessellation? Which Shapes Tile, the 17 Patterns and the Tile That Never Repeats" },
    desc: { zh: "密铺是什么意思？哪些图形能铺满地面，为什么正五边形不行、任意四边形都行，花纹为什么只有 17 种，还有一块永远铺不出重复的砖。六个可以动手的模型。", en: "What a tessellation is, with examples: which shapes tile a floor, why there are 17 wallpaper patterns, and the hat, a single tile that never repeats. Six models to try." },
    tags: [{ zh: "密铺", en: "Tessellation" }, { zh: "对称", en: "Symmetry" }, { zh: "非周期铺砌", en: "Aperiodic Tiling" }, { zh: "长文", en: "Long-form Essay" }],
    category: "arts", subtopic: "visual", stage: "senior", status: "live", path: "arts/visual/which-shapes-tile-a-floor/", created: "2026-12-24"
  },
  {
    slug: "how-bacteria-beat-antibiotics",
    title: { zh: "细菌耐药性是怎么产生的", en: "How Antibiotic Resistance Works" },
    desc: { zh: "细菌耐药性是怎么产生的？超级细菌是什么？抗生素要不要吃完一个疗程？从细菌和病毒的区别讲到基因传抄、医院与农场、新药和噬菌体，配五个可以动手的模型。", en: "How do bacteria become resistant to antibiotics, and what is a superbug? Selection, shared genes, finishing the course, hospitals, farms and new drugs." },
    tags: [{ zh: "生物", en: "Biology" }, { zh: "细菌", en: "Bacteria" }, { zh: "抗生素", en: "Antibiotics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "biology", subtopic: "cells", stage: "senior", status: "live", path: "biology/cells/how-bacteria-beat-antibiotics/", created: "2026-12-24"
  },
  {
    slug: "how-cells-divide",
    title: { zh: "细胞是怎么分裂的", en: "How Cells Divide" },
    desc: { zh: "有丝分裂分哪几个时期？细胞为什么要分裂，而不是一直长大？46 条染色体怎样一条不多、一条不少地分到两边？用五个可以动手的模型讲清细胞周期、纺锤体和检查点，再讲减数分裂为什么会出错。", en: "The stages of mitosis in order, the phases of the cell cycle, why cells divide instead of growing, and how 46 chromosomes are shared without losing one." },
    tags: [{ zh: "生物", en: "Biology" }, { zh: "细胞", en: "The Cell" }, { zh: "有丝分裂", en: "Mitosis" }, { zh: "长文", en: "Long-form Essay" }],
    category: "biology", subtopic: "cells", stage: "senior", status: "live", path: "biology/cells/how-cells-divide/", created: "2026-12-24"
  },
  {
    slug: "how-cells-make-energy",
    title: { zh: "细胞呼吸：食物是怎么变成 ATP 的", en: "Cellular Respiration Explained: How Cells Turn Food into ATP" },
    desc: { zh: "吃下去的糖怎么变成肌肉能用的 ATP？从糖酵解、三羧酸循环、电子传递到会转的 ATP 合酶，讲清一个葡萄糖换几个 ATP、没有氧怎么办，以及“ATP 的能量存在键里”错在哪，附五个可动手的模型。", en: "Cellular respiration step by step: glycolysis, the Krebs cycle, electron transport and the spinning ATP synthase, and why books say 38, 32 or 30 ATP." },
    tags: [{ zh: "细胞呼吸", en: "Cellular Respiration" }, { zh: "线粒体", en: "Mitochondria" }, { zh: "生物化学", en: "Biochemistry" }, { zh: "长文", en: "Long-form Essay" }],
    category: "biology", subtopic: "cells", stage: "senior", status: "live", path: "biology/cells/how-cells-make-energy/", created: "2026-12-24"
  },
  {
    slug: "how-genes-become-traits",
    title: { zh: "基因是怎么决定性状的", en: "How Genes Become Traits" },
    desc: { zh: "基因是怎么决定性状的？亲手把一段真实的 DNA 译成蛋白质，再看基因开关、多基因遗传、身高的遗传率、全基因组关联分析和基因检测的风险分到底说明什么。", en: "How do genes determine traits? Translate real DNA by hand, then see gene expression, polygenic traits, how much of height is genetic, and what risk scores mean." },
    tags: [{ zh: "生物", en: "Biology" }, { zh: "遗传", en: "Genetics" }, { zh: "基因", en: "Genes" }, { zh: "长文", en: "Long-form Essay" }],
    category: "biology", subtopic: "cells", stage: "senior", status: "live", path: "biology/cells/how-genes-become-traits/", created: "2026-12-23"
  },
  {
    slug: "how-evolution-works",
    title: { zh: "进化是怎么发生的", en: "How Evolution Works" },
    desc: { zh: "没有设计者也没有目标，新物种是怎么冒出来的？人是猴子变的吗？从变异、选择、遗传漂变讲到物种形成、生命树、眼睛的来历和证据，配六个可以动手的模型。", en: "How does evolution work with no designer and no goal? Mutation, natural selection, genetic drift, new species, and whether humans evolved from monkeys." },
    tags: [{ zh: "生物", en: "Biology" }, { zh: "进化", en: "Evolution" }, { zh: "物种形成", en: "Speciation" }, { zh: "长文", en: "Long-form Essay" }],
    category: "biology", subtopic: "ecology", stage: "senior", status: "live", path: "biology/ecology/how-evolution-works/", created: "2026-12-23"
  },
  {
    slug: "what-killed-the-dinosaurs",
    title: { zh: "恐龙是怎么灭绝的：小行星、火山和五次大灭绝", en: "What Killed the Dinosaurs? Asteroid, Volcanoes and Mass Extinctions" },
    desc: { zh: "6600 万年前一颗小行星撞上墨西哥，天黑了几个月到两年，食物网从底层垮掉。证据是怎么找到的，火山占多大份，谁活了下来，五次大灭绝怎么比，今天算不算第六次。配六个能动手的模型。", en: "An asteroid hit Mexico 66 million years ago, the sky went dark and food webs failed. How we know, what volcanoes did, and whether a sixth extinction has begun." },
    tags: [{ zh: "恐龙", en: "Dinosaurs" }, { zh: "大灭绝", en: "Mass extinction" }, { zh: "小行星", en: "Asteroids" }, { zh: "长文", en: "Long-form Essay" }],
    category: "biology", subtopic: "ecology", stage: "senior", status: "live", path: "biology/ecology/what-killed-the-dinosaurs/", created: "2026-12-24"
  },
  {
    slug: "what-plastic-is",
    title: { zh: "塑料是什么做的，瓶底的数字是什么意思", en: "What Is Plastic Made Of, and What Do the Recycling Numbers Mean?" },
    desc: { zh: "塑料是什么做的？为什么有的一热就软、有的不会？瓶底三角里的数字是什么意思？“450 年才降解”从哪来？微塑料、回收和可降解塑料说到什么程度算可靠？", en: "What is plastic made of, why doesn't it decompose, and what do the recycling numbers mean? Long chains, the 450-year claim, microplastics and recycling." },
    tags: [{ zh: "化学", en: "Chemistry" }, { zh: "塑料", en: "Plastic" }, { zh: "回收", en: "Recycling" }, { zh: "长文", en: "Long-form Essay" }],
    category: "chemistry", subtopic: "matter", stage: "senior", status: "live", path: "chemistry/matter/what-plastic-is/", created: "2026-12-24"
  },
  {
    slug: "why-atoms-stick-together",
    title: { zh: "原子为什么会粘在一起", en: "Why Atoms Stick Together" },
    desc: { zh: "钻石硬、石墨滑、盐一敲就碎、铜能拉成丝、水到 100 °C 才开，原因都在同一件事里：电子在几个原子核之间怎么待着。这篇从盒子里的一个电子讲起，用真实的方程算出 H₂⁺ 的键、苯的能级、食盐的晶格能、能带和带隙、分子间力和一个会熔化会沸腾的小模拟，再到蛋白质折叠和 2026 年的前沿。", en: "Diamond is hard, graphite is slippery, salt shatters, copper draws into wire and water boils only at 100 °C, all for one reason: how electrons sit between atomic nuclei. This essay starts from one electron in a box and uses the real equations to compute the bond in H₂⁺, the levels of benzene, the lattice energy of table salt, bands and band gaps, the forces between molecules and a small simulation that melts and boils, then goes on to protein folding and the frontier as of 2026." },
    tags: [{ zh: "化学键", en: "Chemical Bonding" }, { zh: "材料", en: "Materials" }, { zh: "量子化学", en: "Quantum Chemistry" }, { zh: "长文", en: "Long-form Essay" }],
    category: "chemistry", subtopic: "matter", stage: "university", status: "live", path: "chemistry/matter/why-atoms-stick-together/", created: "2026-11-18"
  },
  {
    slug: "which-way-reactions-go",
    title: { zh: "一个反应往哪边走，能走多远", en: "Which Way a Reaction Goes, and How Far" },
    desc: { zh: "冰会自己化，铁会自己锈，氮气和氢气却要高温高压才肯变成氨。一个反应会不会发生、能走多远，由谁决定？这篇从数排法讲起：熵，玻尔兹曼因子，吉布斯自由能，化学势，平衡常数，催化剂为什么不改变终点，碳为什么炼得出铁却炼不出铝，合成氨的塔为什么又热又压，再到绿氨、电解水和从空气里捕集二氧化碳离热力学下限还有多远。十二个可以动手的模型，数据来自 NIST 的热化学表。", en: "Ice melts by itself and iron rusts by itself, yet nitrogen and hydrogen need heat and pressure to become ammonia. What decides whether a reaction goes, and how far? This essay starts from counting arrangements: entropy, the Boltzmann factor, Gibbs free energy, chemical potential, the equilibrium constant, why a catalyst does not move the end point, why carbon smelts iron but not aluminium, why an ammonia converter is hot and pressurised, and how far green ammonia, water electrolysis and direct air capture are from their thermodynamic minimum. Twelve hands-on models, with data from the NIST thermochemical tables." },
    tags: [{ zh: "化学热力学", en: "Chemical Thermodynamics" }, { zh: "吉布斯自由能", en: "Gibbs Free Energy" }, { zh: "化学平衡", en: "Chemical Equilibrium" }, { zh: "长文", en: "Long-form Essay" }],
    category: "chemistry", subtopic: "reactions", stage: "university", status: "live", path: "chemistry/reactions/which-way-reactions-go/", created: "2026-11-18"
  },
  {
    slug: "why-batteries-hold-so-little",
    title: { zh: "电池为什么就是装不下更多电", en: "Why Batteries Just Can't Hold More Charge" },
    desc: { zh: "从半反应、法拉第常数和能斯特方程出发，一路算到电芯的能量密度、快充、热失控、衰老和成本，最后看 2026 年的前沿：每一步都有可以推动的模型。", en: "Starting from half-reactions, the Faraday constant and the Nernst equation, we work all the way through a cell's energy density, fast charging, thermal runaway, aging and cost, and end with the 2026 frontier: every step has a model you can push around." },
    tags: [{ zh: "锂离子电池", en: "Lithium-ion Battery" }, { zh: "电化学", en: "Electrochemistry" }, { zh: "能量密度", en: "Energy Density" }, { zh: "长文", en: "Long-form Essay" }],
    category: "chemistry", subtopic: "reactions", stage: "university", status: "live", path: "chemistry/reactions/why-batteries-hold-so-little/", created: "2026-11-18"
  },
  {
    slug: "why-salt-melts-ice",
    title: { zh: "盐为什么能融化冰，又为什么能做冰淇淋", en: "Why Does Salt Melt Ice, and How Does It Make Ice Cream?" },
    desc: { zh: "盐不是把冰烤化的，它让水更难冻回去。撒盐融雪的原理、为什么冰加盐反而更冷、氯化钠和氯化钙冷到几度就不管用、冰淇淋为什么有冰碴，以及路上的盐最后去了哪里。配五个可以动手的模型。", en: "Salt does not heat ice; it stops meltwater freezing back. Why ice and salt get colder, when road salt stops working, and why homemade ice cream turns icy." },
    tags: [{ zh: "溶液", en: "Solutions" }, { zh: "凝固点", en: "Freezing Point" }, { zh: "冰淇淋", en: "Ice Cream" }, { zh: "长文", en: "Long-form Essay" }],
    category: "chemistry", subtopic: "solutions", stage: "senior", status: "live", path: "chemistry/solutions/why-salt-melts-ice/", created: "2026-12-24"
  },
  {
    slug: "how-babies-learn-to-walk",
    title: { zh: "宝宝是怎么学会走路的？一小时两千步和十几次摔跤", en: "How Do Babies Learn to Walk? Steps, Falls and Practice" },
    desc: { zh: "宝宝是怎么学会走路的？靠的是一小时两千多步、又短又弯的练习，外加十几次摔跤。这篇讲走路和爬、斜坡、长个子、新生儿的踏步反射，以及不同地方抱孩子的办法。四个可以动手的模型，没有月龄表，也不是测验。", en: "How do babies learn to walk? By practising: thousands of short, crooked steps an hour, and many falls. What studies show about slopes, growth and culture." },
    tags: [{ zh: "儿童发展", en: "Child Development" }, { zh: "婴儿", en: "Babies" }, { zh: "学习", en: "Learning" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "learning", stage: "senior", status: "live", path: "childhood/learning/how-babies-learn-to-walk/", created: "2026-12-25"
  },
  {
    slug: "how-children-learn-to-count",
    title: { zh: "孩子是怎么学会数数的？", en: "How Do Children Learn to Count?" },
    desc: { zh: "会背“一二三”为什么还拿不准三块积木？这篇讲孩子怎样学会数数：一眼认出三个以内，听懂“给我三个”，明白最后一个数就是总数，数手指有没有用，中文数词是不是更好学，以及哪些数数游戏真的有人试过。", en: "How do children learn to count? Why reciting to ten isn't counting, what \"give me three\" shows, whether finger counting helps, and which games were tested." },
    tags: [{ zh: "数感", en: "Number Sense" }, { zh: "发展心理学", en: "Developmental Psychology" }, { zh: "育儿", en: "Parenting" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "learning", stage: "senior", status: "live", path: "childhood/learning/how-children-learn-to-count/", created: "2026-12-24"
  },
  {
    slug: "how-children-learn-to-read",
    title: { zh: "孩子是怎么学会认字和阅读的？", en: "How Do Children Learn to Read?" },
    desc: { zh: "说话差不多自己就会，阅读为什么非教不可？这篇讲孩子怎样学会认字和阅读：字母怎么连上声音，自然拼读管不管用，学汉字走不走同一条路，拼音帮了什么忙，读得出为什么不等于读得懂，以及陪孩子读书有哪些做法真的有人试过。", en: "How do children learn to read, and why must reading be taught? What phonics is and what trials found, how Chinese characters are learnt, and what helps at home." },
    tags: [{ zh: "阅读", en: "Reading" }, { zh: "发展心理学", en: "Developmental Psychology" }, { zh: "育儿", en: "Parenting" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "learning", stage: "senior", status: "live", path: "childhood/learning/how-children-learn-to-read/", created: "2026-12-24"
  },
  {
    slug: "how-children-learn-to-talk",
    title: { zh: "孩子是怎么学会说话的", en: "How Children Learn to Talk" },
    desc: { zh: "没人教语法，也没人告诉孩子一串声音里哪里是词的边界，他却在三年里学会一门语言，有时候是两门。这篇从婴儿怎样在没有空格的语音里找出词、怎样把耳朵调成母语的形状讲起，看词汇为什么先慢后快、同龄孩子的差别有多大、“三千万词差距”经过重新检验还剩多少、双语孩子的词该怎么数、汉语孩子有什么不同、学语言的窗口什么时候关，六个可以动手的模型，最后是哪些说法站住了、前沿在哪，以及在家里能做什么。", en: "Nobody teaches a toddler grammar or tells them where one word ends and the next begins, yet within three years they learn a language, sometimes two. How babies find words in speech that has no spaces, how their ears tune to the home language, why vocabulary grows slowly and then fast, how far apart children of the same age are, what is left of the \"30-million-word gap\" after re-examination, how to count a bilingual child's words, what is different for children learning Chinese, and when the window for language closes. Six hands-on models, then which claims held up, where the frontier is, and what all this means at home." },
    tags: [{ zh: "儿童语言发展", en: "Child Language Development" }, { zh: "双语", en: "Bilingualism" }, { zh: "发展心理学", en: "Developmental Psychology" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "learning", stage: "senior", status: "live", path: "childhood/learning/how-children-learn-to-talk/", created: "2026-12-10"
  },
  {
    slug: "why-children-draw-that-way",
    title: { zh: "孩子的画为什么是那个样子？", en: "Why Do Children Draw That Way?" },
    desc: { zh: "四岁的孩子为什么把人画成一个大头长两条腿？这篇讲涂鸦、蝌蚪人到写实的大致年龄和出处，知道、看见、计划和手各起什么作用，画能不能看出智力和情绪，以及大人怎么说。", en: "Why do 4-year-olds draw people as a head with legs? Drawing stages by age, what children know and see, and what a drawing can't tell you about a child." },
    tags: [{ zh: "儿童画", en: "Children's Drawings" }, { zh: "发展心理学", en: "Developmental Psychology" }, { zh: "育儿", en: "Parenting" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "learning", stage: "senior", status: "live", path: "childhood/learning/why-children-draw-that-way/", created: "2026-12-23"
  },
  {
    slug: "why-play-is-learning",
    title: { zh: "玩真的是在学习吗？没人教的时候，孩子学到什么", en: "Is Play Really Learning? What Children Find Out When Nobody Teaches Them" },
    desc: { zh: "常听人说“玩就是学习”。这句话有多少证据？这篇讲孩子玩的时候怎样自己试出规则，示范为什么会让他们少试，假装游戏的研究说了什么，以及各地的孩子怎么玩。五个可以动手的模型。", en: "Is play really learning, and how important is it for child development? What children work out alone, why being shown makes them try less, and how weak some of the evidence is." },
    tags: [{ zh: "玩", en: "Play" }, { zh: "探索", en: "Exploration" }, { zh: "儿童发展", en: "Child Development" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "learning", stage: "senior", status: "live", path: "childhood/learning/why-play-is-learning/", created: "2026-12-25"
  },
  {
    slug: "can-children-wait",
    title: { zh: "棉花糖之后：孩子的自控力从哪来", en: "The Marshmallow Test and Self-Control: Can Children Learn to Wait?" },
    desc: { zh: "四岁时能不能忍住不吃那块棉花糖，预测得了一生吗？这篇从斯坦福的棉花糖实验讲起，看后来更大的研究重做出了什么、为什么有时候不等才合理、大人说话算不算数有多要紧、等待的本事怎样随年龄长、练习能不能迁移，以及在家里什么真的帮得上忙。五个可以动手的模型。", en: "What did the marshmallow test really show? Larger replications, trust, age, culture, training, and what helps a young child wait. With five interactive models." },
    tags: [{ zh: "儿童发展", en: "Child Development" }, { zh: "自控力", en: "Self-Control" }, { zh: "养育", en: "Parenting" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "mind", stage: "senior", status: "live", path: "childhood/mind/can-children-wait/", created: "2026-12-23"
  },
  {
    slug: "does-birth-order-shape-personality",
    title: { zh: "老大、老二、老三，性格真的不一样吗？", en: "Does Birth Order Affect Personality?" },
    desc: { zh: "出生顺序对性格的影响有多大？几项大研究几乎找不到，可在自己家里看着总是特别准。这篇讲年龄和家庭大小怎样造出这种错觉、智力测验上的小差别有多小、独生子女是不是真的不一样，以及到 2026 年还在争什么。五个可以动手的模型。", en: "Does birth order affect personality? Large studies find almost no link. Why it still looks true at home, and how small the gap in test scores really is." },
    tags: [{ zh: "儿童发展", en: "Child Development" }, { zh: "性格", en: "Personality" }, { zh: "研究方法", en: "Research Methods" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "mind", stage: "senior", status: "live", path: "childhood/mind/does-birth-order-shape-personality/", created: "2026-12-24"
  },
  {
    slug: "how-a-young-brain-grows",
    title: { zh: "小孩的大脑是怎么长的？", en: "How Does a Young Brain Grow?" },
    desc: { zh: "大脑到三岁约有最大体积的八成，但体积长得快，不等于窗口三岁就关。突触修剪、关键期、孤儿院研究、早教效果的消退和青春期的大脑，用五个可动手的模型讲清楚。", en: "A brain reaches about 80% of its full volume by age three, but no door shuts then. Synaptic pruning, critical periods, orphanage studies and the teenage brain." },
    tags: [{ zh: "大脑", en: "Brain" }, { zh: "儿童发展", en: "Child Development" }, { zh: "发展心理学", en: "Developmental Psychology" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "mind", stage: "senior", status: "live", path: "childhood/mind/how-a-young-brain-grows/", created: "2026-12-25"
  },
  {
    slug: "how-attachment-works",
    title: { zh: "依恋是怎么回事，它到底决定多少", en: "Attachment in Children: How It Works, and How Much It Decides" },
    desc: { zh: "孩子黏人正常吗？安全型依恋怎么来，又能决定多少？这篇讲陌生情境测的是什么、各国比例、父母敏感度的分量（相关约 0.25）、依恋会不会跟一辈子，以及托班、老人带、爸爸带、哭着睡会不会伤到依恋，把早期剥夺和普通家庭分开讲。六个可以动手的模型。", en: "What is secure attachment, where does it come from, and does it last? Attachment theory, day care and sleep training, with real effect sizes and six models." },
    tags: [{ zh: "儿童发展", en: "Child Development" }, { zh: "依恋", en: "Attachment" }, { zh: "养育", en: "Parenting" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "mind", stage: "senior", status: "live", path: "childhood/mind/how-attachment-works/", created: "2026-12-23"
  },
  {
    slug: "how-children-read-minds",
    title: { zh: "孩子什么时候懂得别人在想什么？从撒谎说起", en: "Theory of Mind: When Do Children Understand What Others Think?" },
    desc: { zh: "三岁的孩子为什么以为你知道他知道的事？这篇讲心理理论和错误信念测验、一百多项研究的年龄曲线、婴儿实验的争论，中国和西方孩子的顺序差别，以及小孩为什么会撒谎。", en: "Why does a three-year-old think you know what they know? Theory of mind, false belief and the Sally-Anne test, the baby debate, and why children lie." },
    tags: [{ zh: "心理理论", en: "Theory of Mind" }, { zh: "发展心理学", en: "Developmental Psychology" }, { zh: "育儿", en: "Parenting" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "mind", stage: "senior", status: "live", path: "childhood/mind/how-children-read-minds/", created: "2026-12-25"
  },
  {
    slug: "what-newborns-can-see",
    title: { zh: "新生儿能看见什么？", en: "What Can Newborns See?" },
    desc: { zh: "新生儿看得见，但只看得见粗大、对比强的东西：细节糊，颜色淡。他认得脸吗？黑白卡片有用吗？用实测数据做成滤镜，附六个可动手的模型。", en: "Newborns can see, but only what is big and bold: detail is blurred, colour is weak. Do they know a face? Real measurements turned into filters you can try." },
    tags: [{ zh: "婴儿", en: "Babies" }, { zh: "视觉", en: "Vision" }, { zh: "发展心理学", en: "Developmental Psychology" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "mind", stage: "senior", status: "live", path: "childhood/mind/what-newborns-can-see/", created: "2026-12-25"
  },
  {
    slug: "why-babies-love-peekaboo",
    title: { zh: "宝宝为什么爱玩躲猫猫？客体永久性是怎么回事", en: "Why Do Babies Like Peekaboo? Object Permanence Explained" },
    desc: { zh: "宝宝为什么爱玩躲猫猫？把脸藏起来，他会以为你不见了吗？这篇讲客体永久性、皮亚杰的布、“还去老地方找”的错误、看得久说明什么，以及研究者为什么争了几十年。五个可以动手的模型，不是给宝宝做的测验。", en: "Why do babies like peekaboo so much? They seem to expect you back. What object permanence means, how it is tested, and why researchers still disagree." },
    tags: [{ zh: "儿童发展", en: "Child Development" }, { zh: "婴儿", en: "Babies" }, { zh: "实验方法", en: "Experimental Method" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "mind", stage: "senior", status: "live", path: "childhood/mind/why-babies-love-peekaboo/", created: "2026-12-25"
  },
  {
    slug: "why-children-melt-down",
    title: { zh: "孩子为什么会崩溃大哭，大人能做什么", en: "Why Small Children Melt Down, and What an Adult Can Do" },
    desc: { zh: "一个两三岁的孩子为了一块切错的面包哭二十分钟，是脾气坏，还是这个年纪的脑子本来就这样运转？这篇从一次发脾气的常见形状讲起：怒气在开头最高、委屈一直拖到最后，大多数只有几分钟但尾巴很长；再看情绪调节怎样从靠大人慢慢变成靠自己、静止脸实验、失配与修复、天生的气质、大人的回应方式，五个可以动手的模型，最后是哪些说法站住了、前沿在哪，以及在家里这意味着什么。", en: "A two-year-old cries for twenty minutes because the bread was cut the wrong way. Is that a bad temper, or simply how a mind that age works? This essay starts from the typical shape of a tantrum: anger peaks at the start, distress lasts to the end, and most are over in minutes but the tail is long. Then how regulating emotion moves from the adult to the child, the still-face experiment, mismatch and repair, inborn temperament and how adults respond, with five hands-on models; then which popular claims held up, the research frontier, and what it means at home." },
    tags: [{ zh: "儿童发展", en: "Child Development" }, { zh: "情绪", en: "Emotion" }, { zh: "养育", en: "Parenting" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "mind", stage: "senior", status: "live", path: "childhood/mind/why-children-melt-down/", created: "2026-12-10"
  },
  {
    slug: "why-we-cannot-remember-being-babies",
    title: { zh: "为什么人不记得三岁以前的事？", en: "Why Can't We Remember Being Babies? Childhood Amnesia Explained" },
    desc: { zh: "为什么不记得三岁以前的事？婴儿其实会记，小孩也记得去年的事，可是三岁时的事，到八九岁大半讲不出来了。这篇讲最早的记忆是几岁、怎么量、海马体在做什么、语言和文化的影响，以及记忆是没了还是找不到了。五个可以动手的模型。", en: "Why can't we remember being a baby? Babies do form memories, and small children recall last year. When recall fades, why, and what is still unknown." },
    tags: [{ zh: "儿童发展", en: "Child Development" }, { zh: "记忆", en: "Memory" }, { zh: "大脑", en: "Brain" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "mind", stage: "senior", status: "live", path: "childhood/mind/why-we-cannot-remember-being-babies/", created: "2026-12-24"
  },
  {
    slug: "discipline-that-works",
    title: { zh: "管教：什么真的管用", en: "Discipline: What Actually Works" },
    desc: { zh: "孩子打人、不听话的时候，罚、讲道理、奖励、冷处理，哪一种有证据，证据有多强？这篇从均值回归、匹配律、强制循环和消退讲起，再读懂“效应量”这把尺子，用它量打屁股和权威型教养的证据，看父母课程里哪些成分起作用，最后是体罚禁令之后发生了什么的前沿。", en: "When a small child hits or won't listen, which works: punishment, reasoning, rewards or ignoring, and how strong is the evidence? This essay starts from regression to the mean, the matching law, the coercion cycle and extinction, builds a ruler for reading effect sizes, uses it to weigh the evidence on spanking and on authoritative parenting, asks which parts of parenting programmes do the work, and ends at the frontier: what happened after countries banned corporal punishment." },
    tags: [{ zh: "儿童成长", en: "Child Development" }, { zh: "养育与管教", en: "Parenting and Discipline" }, { zh: "行为与学习", en: "Behaviour and Learning" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "parenting", stage: "senior", status: "live", path: "childhood/parenting/discipline-that-works/", created: "2026-12-10"
  },
  {
    slug: "does-praise-help-children",
    title: { zh: "夸孩子有用吗？大试验之后的表扬和成长型思维", en: "Does Praise Help Children? The Growth Mindset After the Big Trials" },
    desc: { zh: "夸孩子聪明真的有害吗？成长型思维能提高成绩吗？这篇讲 1998 年的表扬实验、在中国的几次重做、美国和英国的大规模试验，两篇综述为什么吵起来，效果有多大、对谁有。", en: "Is praising a child for being clever harmful? Does a growth mindset raise grades? What the experiments and the big trials found, how large it is, and for whom." },
    tags: [{ zh: "表扬", en: "Praise" }, { zh: "成长型思维", en: "Growth Mindset" }, { zh: "育儿", en: "Parenting" }, { zh: "长文", en: "Long-form Essay" }],
    category: "childhood", subtopic: "parenting", stage: "senior", status: "live", path: "childhood/parenting/does-praise-help-children/", created: "2026-12-25"
  },
  {
    slug: "from-truth-tables-to-an-alu",
    title: { zh: "从一张真值表到一台运算器", en: "How an ALU Works: From a Truth Table to an Arithmetic Unit" },
    desc: { zh: "ALU 是怎么搭出来的？从布尔代数和德摩根律开始，把任意一张真值表变成电路，用卡诺图化简，用超前进位让加法变快，最后拼出一台 8 位运算器。五个可以动手的模型，每个门数都由页面算出。", en: "How does an ALU work? Turn any truth table into logic gates, shrink it with a Karnaugh map, speed up the carry, and build an 8-bit ALU you can test." },
    tags: [{ zh: "ALU", en: "ALU" }, { zh: "数字电路", en: "Digital Logic" }, { zh: "计算的基本原理", en: "Computing from First Principles" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "foundations", stage: "senior", status: "live", path: "computing/foundations/from-truth-tables-to-an-alu/", created: "2026-12-22"
  },
  {
    slug: "how-a-transistor-becomes-a-gate",
    title: { zh: "晶体管是怎么变成逻辑门的", en: "How a Transistor Becomes a Logic Gate" },
    desc: { zh: "逻辑门的课总是从“假设有一个与非门”开始。这篇打开门看里面：一个用电压控制的开关，一上一下两只晶体管组成的反相器，为什么输出总比输入更干净，与非门和或非门怎样用串联和并联搭出来，门为什么要等、为什么发热。六个可以动手的电路模型，最后是 FinFET 之后的晶体管，和一套推理功耗、频率与电压的办法。", en: "Lessons on logic gates always begin with \"suppose we have a NAND gate\". This essay opens the gate: a switch controlled by a voltage, the inverter built from one transistor above and one below, why its output is always cleaner than its input, how NAND and NOR are wired from switches in series and in parallel, and why a gate takes time and makes heat. Six circuit models to play with, then the transistors after FinFET, and a way to reason about power, frequency and voltage." },
    tags: [{ zh: "CMOS", en: "CMOS" }, { zh: "逻辑门", en: "Logic Gates" }, { zh: "计算的基本原理", en: "Computing from First Principles" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "foundations", stage: "senior", status: "live", path: "computing/foundations/how-a-transistor-becomes-a-gate/", created: "2026-12-10"
  },
  {
    slug: "how-everything-becomes-bits",
    title: { zh: "一切是怎么变成 0 和 1 的", en: "How Everything Becomes Zeros and Ones" },
    desc: { zh: "一张照片、一句“你好”、一首歌和数字 42，在机器里都是一串 0 和 1。这篇从一次二选一讲起：几个位能区分多少东西，二进制和十六进制，负数和小数，ASCII、GBK 和乱码，Unicode 与 UTF-8，像素和位深，采样和量化，再到文件头和“同一串位的不同读法”。六个可以动手的模型，每个字节都由页面上的代码算出。", en: "A photo, a hello, a song and the number 42 are all strings of zeros and ones inside a machine. Starting from a single yes-or-no, this essay covers how many things a handful of bits can name, binary and hexadecimal, negative numbers and fractions, ASCII, GBK and garbled text, Unicode and UTF-8, pixels and bit depth, sampling and quantisation, and file headers: the same bits read in different ways. Six hands-on models; every byte is computed by the page." },
    tags: [{ zh: "编码", en: "Encoding" }, { zh: "计算的基本原理", en: "Computing from First Principles" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "foundations", stage: "senior", status: "live", path: "computing/foundations/how-everything-becomes-bits/", created: "2026-12-10"
  },
  {
    slug: "what-computers-cannot-compute",
    title: { zh: "什么是“计算”，有什么是永远算不出来的", en: "What Computing Is, and What Can Never Be Computed" },
    desc: { zh: "前六层造出了一台机器。换一种造法能造出更强的吗？有没有一个问题，不是太慢，而是任何机器永远答不了？这篇从 1936 年图灵的纸带机器讲起：动手写几台图灵机，通用图灵机和“存储程序”，只有一条指令也能计算，丘奇–图灵论题，对角线法，停机问题的完整证明，莱斯定理和“为什么没有完美的杀毒软件”，忙碌海狸和 2024 年确定的 BB(5)，哥德尔，以及考拉兹猜想这样的未解之谜。六个可以动手的模型，每台机器都在页面上真的运行。", en: "Six rungs down, we have built a machine. Could a different design build a stronger one? Is there a question that is not merely slow but that no machine can ever answer? Starting from Turing's 1936 tape machine, this essay writes a few Turing machines by hand, then covers the universal machine and the stored program, a computer with a single instruction, the Church–Turing thesis, the diagonal argument, a complete proof that the halting problem has no solution, Rice's theorem and why no virus scanner can be perfect, the busy beaver and BB(5), settled in 2024, Gödel, and open puzzles such as the Collatz conjecture. Six hands-on models; every machine really runs on the page." },
    tags: [{ zh: "可计算性", en: "Computability" }, { zh: "计算的基本原理", en: "Computing from First Principles" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "foundations", stage: "senior", status: "live", path: "computing/foundations/what-computers-cannot-compute/", created: "2026-12-10"
  },
  {
    slug: "how-a-chatbot-writes",
    title: { zh: "聊天 AI 是怎么“写”出一句话的", en: "How a Chatbot Writes a Sentence" },
    desc: { zh: "一次只写一个 token：切字、数次数、把词变成数、注意力、温度采样和训练。八个在页面里真正运行的小模型，从零训练，不联网。", en: "One token at a time: cutting text, counting pairs, turning words into numbers, attention, temperature sampling, and training. Eight small models run for real on this page, trained from scratch in your browser with no network access." },
    tags: [{ zh: "大语言模型", en: "Large Language Models" }, { zh: "自然语言处理", en: "Natural Language Processing" }, { zh: "生成式 AI", en: "Generative AI" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "ml", stage: "senior", status: "live", path: "computing/ml/how-a-chatbot-writes/", created: "2026-11-18"
  },
  {
    slug: "how-pretraining-works",
    title: { zh: "大模型的预训练：它到底在学什么，为什么学完就“知道”东西", en: "What Pretraining Teaches a Language Model" },
    desc: { zh: "预训练只练一件事：猜下一个 token。这篇从数据怎么收集、清洗、去重和配比讲起，讲为什么“猜得准”就等于“压得小”，为什么这个练习会逼出语法、事实和推理的套路；训练怎么铺到几万张卡上，模型该多大、读多少；知识存在网络的哪里，为什么冷门的事记不牢；以及预训练之后还差什么，想给模型添新知识该用哪种办法。五个可以动手的小模型，最后是前沿和没有答案的问题。", en: "Pretraining practises one thing: guessing the next token. This essay starts with how the data is gathered, cleaned, deduplicated and mixed; then why predicting well is the same as compressing well, and why that one exercise forces a model to learn grammar, facts and patterns of reasoning; how training is spread over tens of thousands of chips, and how big a model should be for how much text; where knowledge sits inside the network and why rare facts are learned poorly; and what is still missing after pretraining, and which way to add new knowledge. Five small models you can run, then the frontier and the open questions." },
    tags: [{ zh: "大语言模型", en: "Large Language Models" }, { zh: "预训练", en: "Pretraining" }, { zh: "机器学习", en: "Machine Learning" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/how-pretraining-works/", created: "2026-12-10"
  },
  {
    slug: "noise-into-pictures",
    title: { zh: "AI 是怎么把一团噪声变成一张图的", en: "How a Machine Turns Noise into a Picture" },
    desc: { zh: "从“生成就是抽样”讲到扩散模型和流匹配：加噪、分数、去噪、DDPM 与 DDIM、概率流、流匹配与再拉直、无分类器引导、潜空间，以及截至 2026 年 11 月的前沿。每个模型都在页面里真的运行。", en: "From \"generating is sampling\" to diffusion and flow models: noising, the score, denoising, DDPM and DDIM, the probability-flow ODE, flow matching and reflow, classifier-free guidance, latent space, and the frontier as of November 2026. Every model really runs in the page." },
    tags: [{ zh: "扩散模型", en: "Diffusion Models" }, { zh: "生成模型", en: "Generative Models" }, { zh: "流匹配", en: "Flow Matching" }, { zh: "AI 绘图", en: "AI Image Generation" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/noise-into-pictures/", created: "2026-11-18"
  },
  {
    slug: "what-a-frontier-model-takes",
    title: { zh: "造出并运行一个最前沿的大语言模型，需要什么", en: "What It Takes to Build and Run a Frontier Large Language Model" },
    desc: { zh: "从一个当场能拆开的小 Transformer 出发：参数和算力怎么数、规模定律怎么分配算力、训练和推理的账单怎么算、KV 缓存、量化、专家混合，以及 2026 年前沿的真实数字。", en: "Starting from a small Transformer you can take apart on the spot: how to count parameters and compute, how scaling laws divide up compute, how to work out the bills for training and inference, the KV cache, quantisation, mixture of experts, and the real numbers at the 2026 frontier." },
    tags: [{ zh: "大语言模型", en: "Large Language Models" }, { zh: "Transformer", en: "Transformers" }, { zh: "AI 算力", en: "AI Compute" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "ml", stage: "university", status: "live", path: "computing/ml/what-a-frontier-model-takes/", created: "2026-11-18"
  },
  {
    slug: "what-a-neural-network-is",
    title: { zh: "神经网络到底是什么", en: "What Is a Neural Network?" },
    desc: { zh: "神经网络是一个带大量可调数字的公式：把输入相乘、相加、过一道门，再重复几层，数字由例子训练出来。这篇从一个神经元讲到隐藏层、训练、特征和大模型，每一步都能动手试。", en: "A neural network is a formula with many adjustable numbers, tuned from examples. See how neurons, hidden layers and training work, with live models to try." },
    tags: [{ zh: "神经网络", en: "Neural Networks" }, { zh: "机器学习", en: "Machine Learning" }, { zh: "深度学习", en: "Deep Learning" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "ml", stage: "senior", status: "live", path: "computing/ml/what-a-neural-network-is/", created: "2026-12-23"
  },
  {
    slug: "what-quantum-computers-do",
    title: { zh: "量子计算机到底能做什么", en: "What Quantum Computers Can Actually Do" },
    desc: { zh: "量子计算机到底能做什么普通计算机做不了的事？页面里有一台真的量子态模拟器：从一个量子比特、干涉、纠缠，到格罗弗搜索、肖尔分解、噪声和纠错，最后是标了日期和出处的 2026 年前沿。", en: "What can a quantum computer do that an ordinary computer cannot? The page includes a real quantum-state simulator: from one qubit, interference and entanglement, through Grover's search, Shor's factoring, noise and error correction, to the 2026 frontier with every date and source marked." },
    tags: [{ zh: "量子计算", en: "Quantum Computing" }, { zh: "量子算法", en: "Quantum Algorithms" }, { zh: "量子纠错", en: "Quantum Error Correction" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "quantum", stage: "university", status: "live", path: "computing/quantum/what-quantum-computers-do/", created: "2026-11-18"
  },
  {
    slug: "how-chromium-renders-a-web-page",
    title: { zh: "Chromium 如何把一个网页画上屏幕", en: "How Chromium Renders a Web Page" },
    desc: { zh: "在网页里执行一行 el.style.transform = 'translateX(120px)'，为什么主线程被 JavaScript 堵住两百毫秒它依然丝滑，而把同一个动画换成 left 或者给卡片底下塞一个阴影就会掉帧甚至吃爆显存？这篇对照 Chromium RenderingNG（Blink + cc + Viz，2026 年架构）的源码结构与规格，顺着字节流一路拆到底：多进程渲染地图、HTML 词法与预加载扫描、从右向左选择器与失效集、LayoutNG 不可变片段与强制同步回流、Pre-Paint 四棵属性树、PaintRecord 与层爆炸、TileManager 分块与棋盘格、Viz SurfaceAggregator 跨源聚合、120 Hz 帧隔离，以及 Skia Graphite 与投机预渲染前沿。九个交互模型，全部在页面里重现真实的算法账本。", en: "Run one line of code—el.style.transform = 'translateX(120px)'—and it glides cleanly at 120 Hz even when main-thread JavaScript stalls for 200 ms. Animate el.style.left instead, or tuck a moving badge behind overlapping cards, and frames drop or VRAM spikes. Tracing Chromium's RenderingNG pipeline (Blink + cc + Viz, 2026 architecture), this essay follows a byte stream all the way to display swap: multi-process isolation, HTML tokenization and preload scanning, right-to-left selector matching and InvalidationSets, LayoutNG immutable fragments and forced synchronous layout, the four Property Trees, PaintRecords and layer explosion, TileManager tiling and checkerboarding, Viz SurfaceAggregator across OOPIFs, compositor animation isolation, and the November 2026 frontier across Skia Graphite and Speculation Rules." },
    tags: [{ zh: "Chromium", en: "Chromium" }, { zh: "Blink 引擎", en: "Blink Engine" }, { zh: "渲染与合成", en: "Rendering & Compositing" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-chromium-renders-a-web-page/", created: "2026-11-21"
  },
  {
    slug: "how-containers-isolate-a-process",
    title: { zh: "容器是如何把一个进程关进沙盒的", en: "How Containers Isolate a Process" },
    desc: { zh: "一行 docker run 就能起一个看似独立的 Linux 系统，但 Linux 内核源码里根本没有「容器」这个结构体。这篇按 OCI Image 1.1 / Runtime 1.2 规范与 Linux 6.x 内核原语，把这一行命令拆开：OCI 镜像层与 SHA-256 ChainID 去重，OverlayFS 的写时复制与 .wh. 白化文件，八副 Namespaces 与 Rootless UserNS 映射，veth、bridge 与 NAT，cgroups v2 的 CPU 节流与统一内存 OOM，seccomp-bpf 与 Capabilities 边界，PID 1 信号与僵尸进程回收，以及截至 2026 年 11 月的 MicroVM、EROFS 与 WASI 0.3 前沿。九个可动手模型全部对照规范与 Node SHA-256 逐项验证。", en: "One docker run line spawns what looks like a fresh Linux box, yet there is no \"container\" struct anywhere in the Linux kernel. Following OCI Image 1.1 / Runtime 1.2 specs and Linux 6.x primitives, this essay takes that command apart: OCI layer SHA-256 ChainID deduplication, OverlayFS copy-up and .wh. whiteouts, eight Linux namespaces and Rootless UserNS UID mapping, veth bridges and NAT, cgroups v2 CPU throttling and unified memory OOM, seccomp-bpf and capabilities, PID 1 signals and zombie reaping, plus November 2026 frontiers in MicroVMs, EROFS, and WASI 0.3. Nine hands-on models cross-checked against Node crypto and exact spec arithmetic." },
    tags: [{ zh: "容器原理", en: "Container Internals" }, { zh: "Docker 与 OCI", en: "Docker & OCI" }, { zh: "Linux 隔离机制", en: "Linux Isolation" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-containers-isolate-a-process/", created: "2026-11-21"
  },
  {
    slug: "how-git-stores-history",
    title: { zh: "Git 如何存下全部历史", en: "How Git Stores All History" },
    desc: { zh: "每次敲下 git add 和 git commit，Git 并没有在 .git/ 里存一叠补丁，而是把整棵目录树写成了不可变的内容寻址对象。这篇按 Git 2.56.0 的真实字节格式与源码文档，从一条 git commit 往下追：.git 目录地图，blob 头与 SHA-1/SHA-256，tree 的二进制排布与子树共享，commit 有向无环图，index 的 stat 缓存与 Racy Git，分支、HEAD 与 reflog 的垃圾回收边界，Myers diff 与三方合并，packfile 的 COPY/INSERT 增量字节码与扇出索引，协议 v2 与部分克隆，以及 reftable、SHA-256 过渡和稀疏索引。九个可动手模型都在页面里重写算法，并与本机真实的 git 2.56.0 逐项对过数。", en: "Every time you run git add and git commit, Git does not store a stack of patches inside .git/—it writes an entire directory snapshot as immutable, content-addressed objects. Following Git 2.56.0 byte formats and primary documentation, this essay traces one commit all the way down: the .git/ map, blob headers and SHA-1/SHA-256, binary tree sorting and subtree sharing, the commit DAG, the index stat cache and Racy Git, refs, HEAD and reflog reachability, Myers diff and 3-way merge, packfile COPY/INSERT delta opcodes and fanout indices, wire protocol v2 and partial clones, and the reftable/SHA-256/sparse-index frontier. Nine hands-on models run the real algorithms rewritten in the page and crosschecked item by item against git 2.56.0." },
    tags: [{ zh: "Git", en: "Git" }, { zh: "版本控制原理", en: "Version Control Internals" }, { zh: "内容寻址", en: "Content Addressing" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-git-stores-history/", created: "2026-11-21"
  },
  {
    slug: "how-kafka-stores-a-stream",
    title: { zh: "Kafka 怎么把消息流存成一本日志", en: "How Kafka Turns a Stream into a Log" },
    desc: { zh: "一条消息 send() 之后，落在哪台机器、哪个文件、哪个字节？这篇按 Apache Kafka 4.x 拆开这条路：分区就是只追加的日志，segment 文件和稀疏索引，Record Batch v2 的字节与 murmur2 分区器，顺序写、页缓存与 sendfile，ISR、高水位与 leader epoch，acks 与 min.insync.replicas 在哪种故障下丢数据，消费者组与再均衡，幂等生产者与事务，保留与日志压实，以及 KRaft、分层存储和共享组。六个可动手的模型在页面里跑同一套算法。", en: "Where does a message go after send(): which machine, which file, which byte? Following Apache Kafka 4.x, this essay takes the path apart: a partition as an append-only log, segment files and the sparse index, the bytes of a v2 record batch and the murmur2 partitioner, sequential writes, the page cache and sendfile, ISR, high watermark and leader epochs, which acks and min.insync.replicas settings lose data under which failures, consumer groups and rebalancing, the idempotent producer and transactions, retention and log compaction, and KRaft, tiered storage and share groups. Six hands-on models run the same algorithms in the page." },
    tags: [{ zh: "Kafka", en: "Kafka" }, { zh: "日志", en: "Logs" }, { zh: "分布式系统", en: "Distributed Systems" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-kafka-stores-a-stream/", created: "2026-12-10"
  },
  {
    slug: "how-kubernetes-keeps-a-cluster-running",
    title: { zh: "Kubernetes 怎么让集群自己保持想要的样子", en: "How Kubernetes Keeps a Cluster the Way You Declared It" },
    desc: { zh: "kubectl apply 一份 YAML 之后，三个副本出现在三台机器上，挂掉一个又自己补上。背后没有总指挥，只有一群各管一段的控制循环：对象只写“想要什么”，API server 和 etcd 保存唯一的真相并推送变化，控制器补上差距，调度器先筛后打分，kubelet 把 Pod 变成进程，kube-proxy 把一个虚拟 IP 分给后端。按 Kubernetes v1.34 的设计讲清这场接力，五个可动手的模型：删 Pod、断节点、暂停控制器，看集群自己收敛。", en: "Run kubectl apply on a YAML file and three replicas appear on three machines; kill one and it comes back. No conductor makes this happen. A crowd of small control loops does, each minding one part: objects record only what you want, the API server and etcd keep the single source of truth and push every change, the Deployment and ReplicaSet controllers close the gap, the scheduler filters and then scores, the kubelet turns Pods into processes, and kube-proxy spreads one virtual IP across the backends. Following the design of Kubernetes v1.34, this essay walks through the relay, with five hands-on models running in the page: delete Pods, cut a node, pause a controller, and watch the cluster converge by itself." },
    tags: [{ zh: "Kubernetes", en: "Kubernetes" }, { zh: "分布式系统", en: "Distributed Systems" }, { zh: "控制循环", en: "Control Loops" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-kubernetes-keeps-a-cluster-running/", created: "2026-12-10"
  },
  {
    slug: "how-llvm-compiles-your-code",
    title: { zh: "LLVM 如何把源码编译成机器码", en: "How LLVM Compiles Your Code" },
    desc: { zh: "一行 clang -O2 sum.c 的背后，编译器到底做了什么？本文按宿主机 Apple Clang 21.0.0（LLVM 21）的实测中间表示、Pass 结构与 ARM64 / x86_64 汇编，把从源码到机器码的整条链拆开：三段式架构、-O0 的栈槽、SSA 与 mem2reg 的 phi 节点、Pass 不动点迭代、循环外提与 SIMD 向量化、未定义行为 nsw、指令选择、寄存器分配、ThinLTO 与 2026 年 11 月前沿。", en: "What actually happens inside clang -O2 sum.c between C syntax and AArch64 or x86_64 instructions? Verified directly against host Apple Clang 21.0.0 (LLVM 21), this essay traces the entire chain: the N+1+M decoupled pipeline, -O0 stack allocas, SSA phi insertion via dominance frontiers, fixed-point pass iteration, loop hoisting and SIMD vectorization, Undefined Behavior (nsw / poison), instruction selection, register allocation, ThinLTO, and the November 2026 frontier." },
    tags: [{ zh: "LLVM", en: "LLVM" }, { zh: "Clang", en: "Clang" }, { zh: "编译器优化", en: "Compiler Optimization" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-llvm-compiles-your-code/", created: "2026-11-21"
  },
  {
    slug: "how-nginx-handles-ten-thousand-connections",
    title: { zh: "Nginx 如何扛住上万并发", en: "How Nginx Handles Ten Thousand Connections" },
    desc: { zh: "十来行 nginx.conf 配置起一台服务器，紧接着上万个浏览器同时打开长连接。这篇对照 Nginx 1.28.0 稳定版的源码结构与核心算法，从 C10K 内存悬崖、Master-Worker 零停机热重载、epoll 事件循环、11 阶段 HTTP 状态机与 location 优先级、ngx_pool_t 内存池、平滑加权轮询 SWRR、limit_req 漏桶限流、红黑树定时器，一直讲到 sendfile 零拷贝与 proxy_buffering，并附上 2026 年 11 月的 HTTP/3 QUIC 与 Pingora / Envoy 前沿对照。九个可动手模型与九张结构示意图全部按同一套源码规则在页面里运行。", en: "A dozen lines of nginx.conf launch a web server, and moments later ten thousand browsers hold open keep-alive sockets against it. Following Nginx 1.28.0 stable internals and algorithms, this essay walks through the C10K memory cliff, Master-Worker zero-downtime hot reloads, the epoll event loop, the 11-phase HTTP state machine and location precedence, ngx_pool_t bump allocation, Smooth Weighted Round-Robin (SWRR), limit_req leaky-bucket pacing, red-black timer trees, sendfile zero-copy vs proxy_buffering, and November 2026 frontiers in HTTP/3 QUIC, io_uring, and Pingora / Envoy. Nine interactive models and nine schematic diagrams run the same underlying rules directly in the page." },
    tags: [{ zh: "Nginx", en: "Nginx" }, { zh: "反向代理", en: "Reverse Proxy" }, { zh: "事件驱动架构", en: "Event-Driven Architecture" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-nginx-handles-ten-thousand-connections/", created: "2026-11-21"
  },
  {
    slug: "how-postgresql-runs-a-query",
    title: { zh: "PostgreSQL 如何执行一条查询", en: "How PostgreSQL Runs a Query" },
    desc: { zh: "一条普通的 SELECT ... WHERE 或 UPDATE ... WHERE 发给 PostgreSQL，经过解析器、基于统计信息的代价优化器、8 KiB 分槽页与 HOT 链、MVCC 快照、VACUUM 与 32 位 XID 回卷时钟、shared_buffers 时钟扫描、Lehman & Yao B-Tree 分裂、work_mem 哈希连接溢出，到 WAL 预写日志与全页写落盘。按 PostgreSQL 17.6 / 18.0 源码数据结构与算法重写八个可动手模型，逐项拆解每一步。", en: "Send one ordinary SELECT ... WHERE or UPDATE ... WHERE to PostgreSQL, and trace it through the parser, cost-based planner, 8 KiB slotted pages and HOT chains, MVCC snapshots, VACUUM and the 32-bit XID wraparound clock, shared_buffers clock sweep, Lehman & Yao B-tree splits, work_mem hash-join spills, and WAL full-page writes to disk. Eight hands-on models reimplement the PostgreSQL 17.6 / 18.0 structures and algorithms step by step." },
    tags: [{ zh: "PostgreSQL", en: "PostgreSQL" }, { zh: "数据库内核", en: "Database Internals" }, { zh: "MVCC 与 WAL", en: "MVCC & WAL" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-postgresql-runs-a-query/", created: "2026-11-21"
  },
  {
    slug: "how-react-updates-the-dom",
    title: { zh: "React 如何更新网页", en: "How React Updates the DOM" },
    desc: { zh: "点一下按钮调用 setCount(c => c + 1)，React 并不是立刻去改网页上的 DOM 节点。这篇按 React 19.3.1 的源码，把这一行拆开：JSX 返回的不可变对象、Fiber 单链表和双缓冲、两轮 O(n) 列表 Diff 与 key、按调用顺序排队的 Hook 链表、子树脏标记冒泡、Commit 三阶段与 Effect 时机、根容器事件委托与微任务批处理、31 位 Lanes 优先级调度，以及 2026 年 11 月的 React Compiler、Server Components 与 Activity/ViewTransition 前沿。九个可以动手的模型，全部按同一套算法重写并和真正的 React 19.3.1 对过数。", en: "Clicking a button and calling setCount(c => c + 1) does not edit a single DOM node right away. Following the React 19.3.1 source, this essay unpacks that line: immutable JSX element objects, the Fiber linked list and double buffering, two-pass O(n) list diffing and keys, hooks as a call-ordered linked list, subtreeFlags bubbling, the three commit phases and effect timing, root event delegation and microtask batching, 31-bit Lane scheduling, and the November 2026 frontier across React Compiler, Server Components, Activity, and View Transitions. Nine hands-on models implement the same algorithms and check them against React 19.3.1 itself." },
    tags: [{ zh: "React", en: "React" }, { zh: "Fiber 架构", en: "Fiber Architecture" }, { zh: "前端原理", en: "Frontend Internals" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-react-updates-the-dom/", created: "2026-11-21"
  },
  {
    slug: "how-redis-answers-in-microseconds",
    title: { zh: "Redis 如何在微秒级响应", en: "How Redis Answers in Microseconds" },
    desc: { zh: "一条 SET user:42 \"alice\" 或 ZRANGEBYSCORE 请求发出去，Redis 的主事件循环几乎在微秒级把结果写回套接字。这篇按 Redis 8.0 的设计与源码规格，把这一趟往返拆开：单线程事件循环与锁竞争、RESP2/RESP3 与管道、redisObject 的 44 字节 embstr 与 listpack、渐进式双表 rehash、带跨度的 ZSET 跳表、Redis 8 多线程网络 I/O、BGSAVE 写时复制与多部分 AOF、采样过期与近似 LRU / Morris 计数器 LFU、16,384 集群槽位与逆二进制 SCAN 游标，以及 Vector Sets 与无共享前沿架构。十一个可动手模型都用页面里重写的同一套算法运行。", en: "Send one SET user:42 \"alice\" or ZRANGEBYSCORE request and Redis's main event loop writes the reply back to the socket in microseconds. Following Redis 8.0 internals and specs, this essay unpacks that round-trip: the lock-free event loop, RESP2/RESP3 and pipelining, redisObject's 44-byte embstr cliff and listpack, progressive two-table rehashing, span-indexed ZSET skiplists, Redis 8 threaded network I/O, BGSAVE fork copy-on-write and multi-part AOF, active expiration and approximate LRU / Morris-counter LFU, 16,384 cluster hash slots and reverse-binary SCAN cursors, plus Vector Sets and shared-nothing frontiers. Eleven hands-on models run the exact underlying algorithms in the page." },
    tags: [{ zh: "Redis", en: "Redis" }, { zh: "内存存储", en: "In-Memory Store" }, { zh: "事件循环", en: "Event Loop" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-redis-answers-in-microseconds/", created: "2026-11-21"
  },
  {
    slug: "how-search-engines-rank-pages",
    title: { zh: "搜索引擎怎样给网页排名：好文章为什么没人来", en: "How Search Engines Rank Pages, and Why a Good Page Gets No Visitors" },
    desc: { zh: "好文章发出去为什么没人来？从被发现、抓取、收录、匹配、排名到被点击，一步步讲网页在哪里丢掉，怎样从外面看出卡在哪一步，AI 答案又改变了什么。", en: "Why does a good page get no visitors? How search engines find, crawl, index, match and rank pages, how clicks fall by position, and what AI answers change." },
    tags: [{ zh: "搜索引擎", en: "Search Engines" }, { zh: "信息检索", en: "Information Retrieval" }, { zh: "互联网", en: "The Web" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "senior", status: "live", path: "computing/software/how-search-engines-rank-pages/", created: "2026-12-23"
  },
  {
    slug: "how-sqlite-fits-a-database-in-one-file",
    title: { zh: "SQLite 怎么把一整个数据库装进一个文件", en: "How SQLite Fits a Whole Database in One File" },
    desc: { zh: "一条 INSERT 之后，那个 .db 文件里到底改了哪些字节，断电为什么不会坏？这篇按 SQLite 的文件格式文档和本机 sqlite3 3.54.0 的实际输出，把一个数据库文件从第一个字节拆到最后一个：100 字节文件头与页、cell 与 varint 与 serial type、按 rowid 追加时的页分裂、EXPLAIN 打印出来的字节码、回滚日志与两次以上的 fsync、WAL 的帧与校验和与被长读事务卡住的检查点、五级文件锁与唯一的写者，以及它凭什么敢说可靠。五个可动手模型都用页面里重写的同一套格式运行，并逐字节对照真实的 sqlite3 输出。", en: "After one INSERT, which bytes of the .db file actually change, and why does a power cut not corrupt it? Following SQLite's file-format documents and the real output of a local sqlite3 3.54.0, this essay takes a database file apart from its first byte to its last: the 100-byte header and pages, cells, varints and serial types, the page split on rowid-order appends, the bytecode EXPLAIN prints, the rollback journal and its fsyncs, WAL frames, checksums and the checkpoint a long reader holds back, the five file locks and the single writer, and why SQLite can claim to be reliable. Five hands-on models run the same format in the page and are checked byte for byte against real sqlite3 output." },
    tags: [{ zh: "SQLite", en: "SQLite" }, { zh: "文件格式", en: "File Format" }, { zh: "日志与崩溃恢复", en: "Journals & Crash Recovery" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-sqlite-fits-a-database-in-one-file/", created: "2026-12-10"
  },
  {
    slug: "how-threejs-draws-a-scene",
    title: { zh: "Three.js 是怎么把一个场景画出来的", en: "How Three.js Draws a Scene" },
    desc: { zh: "二十行代码就能让一个立方体在网页里转起来，最后那一行 renderer.render(scene, camera) 每秒跑六十次。这篇按 three.js r187 的源码，把这一行拆开：场景树和矩阵，几何体的字节，相机和深度，剔除和排序，材质怎么变成着色器，一个像素的颜色，光栅化，纹理，阴影，draw call 的开销，拾取和四元数，以及 WebGPU。十几个可以动手的模型，都用页面里重写的同一套算法，并和 three.js 本身逐项对过数。", en: "A spinning cube in a web page takes twenty lines, and the last one, renderer.render(scene, camera), runs sixty times a second. Following the three.js r187 source, this essay takes that line apart: the scene tree and its matrices, the bytes of a geometry, the camera and depth, culling and sorting, how a material becomes a shader, the colour of one pixel, rasterisation, textures, shadows, what a draw call costs, picking and quaternions, and WebGPU. A dozen hands-on models run the same algorithms, rewritten in the page and checked number by number against three.js itself." },
    tags: [{ zh: "Three.js", en: "Three.js" }, { zh: "WebGL", en: "WebGL" }, { zh: "计算机图形学", en: "Computer Graphics" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-threejs-draws-a-scene/", created: "2026-11-20"
  },
  {
    slug: "how-tmux-keeps-sessions-alive",
    title: { zh: "tmux 为什么断了线还在", en: "How tmux Keeps Your Session Alive" },
    desc: { zh: "SSH 一断，shell 和它跑着的程序为什么会一起死？tmux 凭什么让它们活下来？从伪终端、行规程、会话和 SIGHUP 讲起，再拆 tmux 3.8a 的源码：脱离终端的服务器、交出终端的客户端、会话—窗口—窗格的对象树、把字节流演成格子表的解析器、按客户端尺寸的重画、对付慢客户端的事件循环。六个可以动手的模型，最后是它管不到的地方、前沿和使用建议。", en: "Why does a dropped SSH connection take your shell and everything it was running down with it, and how does tmux keep them alive? Starting from pseudo-terminals, the line discipline, sessions and SIGHUP, this essay takes tmux 3.8a apart from its source: a server with no terminal, clients that hand their terminal over, the session, window and pane object tree, a parser that turns a byte stream into a grid, redrawing for clients of different sizes, and an event loop that copes with slow clients. Six hands-on models, then the limits, the frontier and practical advice." },
    tags: [{ zh: "tmux", en: "tmux" }, { zh: "终端", en: "Terminal" }, { zh: "进程与信号", en: "Processes & Signals" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-tmux-keeps-sessions-alive/", created: "2026-12-10"
  },
  {
    slug: "how-v8-runs-javascript",
    title: { zh: "V8 是怎么跑起一段 JavaScript 的", en: "How V8 Runs JavaScript" },
    desc: { zh: "在终端敲下 node bench.js，动态类型的 JavaScript 没有提前编译成机器码，却能在热循环里跑出接近 C 的速度。这篇对照宿主机 V8 14.6.202.34-node.40（Node.js v26.12.1）的真实字节码、调试输出与参数阈值，从头拆解这条流水线：四级 JIT 与懒解析、指针标签与压缩、隐藏类与内联缓存、Ignition 累加器字节码、投机去优化、ElementsKind 单向格、Orinoco 分代垃圾回收、微任务接缝，以及 2026 年 11 月的前沿。", en: "Run node bench.js in a terminal and dynamically typed JavaScript, compiled with no ahead-of-time type annotations, hits near-C speed inside hot loops. Checked against the host V8 14.6.202.34-node.40 (Node.js v26.12.1) bytecode, native debug prints, and CLI thresholds, this essay traces the whole pipeline: the four JIT tiers and lazy parsing, pointer tagging and compression, hidden classes and inline caches, Ignition's accumulator bytecode, speculative deoptimization, the one-way ElementsKind lattice, Orinoco generational GC, the microtask seam, and the November 2026 frontier." },
    tags: [{ zh: "V8 引擎", en: "V8 Engine" }, { zh: "JavaScript", en: "JavaScript" }, { zh: "即时编译 JIT", en: "JIT Compilation" }, { zh: "垃圾回收 GC", en: "Garbage Collection" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-v8-runs-javascript/", created: "2026-11-21"
  },
  {
    slug: "how-web-login-works",
    title: { zh: "点一下“登录”之后发生了什么", en: "What Happens When You Click Sign In" },
    desc: { zh: "打开一个网站，登录框里有时是“用 Google 继续”，有时是邮箱验证码，有时手机直接弹出指纹。这些登录方式是怎么按需出现的，点下去之后浏览器、网站和身份提供方之间又来回传了什么，才让网站在后面每一次请求里都认得你？这篇从无状态的 HTTP 讲起：Cookie 与会话及其作用范围、密码怎么存才对、登录页怎样由配置和浏览器能力拼出来、OAuth 2.0 与 OpenID Connect 的授权码流程（state、PKCE、ID Token 与 JWKS）、多个产品共用一个登录中心、邮件验证码与通行密钥，以及退出、过期和常见攻击。六个可动手的模型都在页面里真实运行。", en: "Open a website and the sign-in box might offer \"Continue with Google\", a code sent to your email, or a fingerprint prompt on your phone. How do those options appear on demand, and what passes between the browser, the site and the identity provider so that the site recognises you on every request after that? Starting from stateless HTTP, this essay covers cookies, sessions and their scope; storing passwords properly; how a sign-in page is assembled from configuration and browser capabilities; the OAuth 2.0 and OpenID Connect authorization-code flow (state, PKCE, the ID token and JWKS); several products sharing one sign-in service; email codes and passkeys; and sign-out, expiry and the common attacks. Six hands-on models run for real in the page." },
    tags: [{ zh: "登录", en: "Sign-in" }, { zh: "网络安全", en: "Web Security" }, { zh: "身份认证", en: "Authentication" }, { zh: "软件原理", en: "How Software Works" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "software", stage: "university", status: "live", path: "computing/software/how-web-login-works/", created: "2026-12-10"
  },
  {
    slug: "a-secret-in-public",
    title: { zh: "当着所有人的面约定一个秘密", en: "Agreeing on a Secret in Plain Sight" },
    desc: { zh: "两个陌生人在所有人都能偷听的线路上，怎么约定一个只有他俩知道的秘密？单向函数、Diffie–Hellman、RSA、椭圆曲线、证书链、量子威胁和格密码，每一步都在页面里用真实的算术跑一遍。", en: "How can two strangers agree on a secret over a line that everyone can listen to? One-way functions, Diffie–Hellman, RSA, elliptic curves, certificate chains, the quantum threat and lattice cryptography: each step runs real arithmetic on this page." },
    tags: [{ zh: "公钥密码", en: "Public-key Cryptography" }, { zh: "后量子密码", en: "Post-quantum Cryptography" }, { zh: "数论", en: "Number Theory" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/a-secret-in-public/", created: "2026-11-18"
  },
  {
    slug: "how-a-blockchain-agrees",
    title: { zh: "没有人管账，账本怎么对得上", en: "How a Blockchain Agrees" },
    desc: { zh: "一群互不信任、随时可以加入和退出的机器，怎么对“谁先付的钱”达成一致？这篇从哈希链讲起：改一页账为什么要重做后面的每一页，默克尔证明怎样用几百字节证明一笔交易在块里，工作量证明在算什么、难度怎样自动调整，商家为什么要等几个确认（中本聪的追赶概率就是赌徒破产），权益证明和拜占庭容错为什么要三分之二，矿工为什么守规矩、什么时候不守，以及账本上的程序为什么让“排序”变成权力。八个可以动手的模型，最后是吞吐量、最终性时间和能耗的实测数字。只讲机制，不是投资建议。", en: "How can a crowd of machines that do not trust each other, and that may join or leave at any moment, agree on who paid first? This essay starts from the hash chain: why changing one page of the ledger means redoing every page after it, how a Merkle proof shows in a few hundred bytes that a transaction is in a block, what proof-of-work miners actually compute and how the difficulty adjusts itself, why merchants wait for confirmations (Nakamoto's catch-up probability is gambler's ruin), why proof of stake and Byzantine fault tolerance need two thirds, why miners follow the rules and when they don't, and why programs on the ledger turn ordering into power. Eight hands-on models, ending with measured throughput, finality times and energy use. Mechanisms only, not investment advice." },
    tags: [{ zh: "区块链", en: "Blockchain" }, { zh: "分布式共识", en: "Distributed Consensus" }, { zh: "密码学哈希", en: "Cryptographic Hashing" }, { zh: "博弈与激励", en: "Games and Incentives" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-a-blockchain-agrees/", created: "2026-12-02"
  },
  {
    slug: "how-a-database-keeps-its-promises",
    title: { zh: "数据库的事务到底保证了什么", en: "What a Database Transaction Actually Guarantees" },
    desc: { zh: "两个人同时转账、机器中途断电，账为什么还能对？隔离级别每降一级，放进来的是哪一种错？这篇不讲某一个数据库，讲所有数据库都要满足的那套理论：ACID 四个字母各自管什么，脏读、不可重复读、幻读、丢失更新和写偏斜，可串行化与冲突图，两阶段锁与死锁，多版本、快照隔离和可串行快照隔离，预写日志与 ARIES 式的崩溃恢复，持久性到底靠 fsync 和一块不撒谎的盘，跨机器的两阶段提交为什么会卡住，以及怎么为自己的业务挑隔离级别。六个可动手的模型：两事务引擎、冲突图、版本链、值班医生、断电恢复和两阶段提交，文中每个数字都由它们算出。", en: "Two people transfer money at the same moment, the power fails halfway through, and the books still balance: why? And each time you lower the isolation level, which kind of error gets in? This essay is not about one database but about the theory every database has to meet: what each letter of ACID promises; dirty reads, non-repeatable reads, phantoms, lost updates and write skew; serializability and the conflict graph; two-phase locking and deadlock; multiversioning, snapshot isolation and serializable snapshot isolation; write-ahead logging and ARIES-style crash recovery; why durability rests on fsync and a disk that does not lie; why two-phase commit across machines can block; and how to choose an isolation level for your own code. Six hands-on models (a two-transaction engine, a conflict graph, a version chain, an on-call rota, a crash-and-recover log and a two-phase commit) compute every number in the text." },
    tags: [{ zh: "数据库", en: "Databases" }, { zh: "事务与隔离", en: "Transactions & Isolation" }, { zh: "崩溃恢复", en: "Crash Recovery" }, { zh: "计算机基础", en: "CS Fundamentals" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "senior", status: "live", path: "computing/systems/how-a-database-keeps-its-promises/", created: "2026-12-10"
  },
  {
    slug: "how-an-os-shares-a-cpu",
    title: { zh: "一颗 CPU 怎么同时跑一百个程序", en: "How One CPU Runs a Hundred Programs at Once" },
    desc: { zh: "机器只有几颗核，却有几百个程序都觉得自己在独占 CPU。谁决定下一个轮到谁，凭什么？从进程、线程和把 CPU 抢回来的时钟中断讲起，到先来先服务、最短作业优先、时间片轮转、多级反馈队列、按份额分配、优先级反转和多核。六个可以动手的玩具调度器，最后是代价、前沿和一张判断机器为什么卡的清单。", en: "A machine has a few cores, yet hundreds of programs each behave as if the CPU were theirs. Who decides which one runs next, and by what rule? From processes, threads and the timer interrupt that takes the CPU back, through first-come-first-served, shortest job first, round robin, the multilevel feedback queue, proportional share, priority inversion and multicore. Six toy schedulers you can run, then the costs, the frontier and a checklist for telling why a machine feels slow." },
    tags: [{ zh: "操作系统", en: "Operating Systems" }, { zh: "调度", en: "Scheduling" }, { zh: "进程与线程", en: "Processes & Threads" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "senior", status: "live", path: "computing/systems/how-an-os-shares-a-cpu/", created: "2026-12-10"
  },
  {
    slug: "how-data-is-found-on-disk",
    title: { zh: "数据库索引怎么从一亿行里找到一行", en: "How Database Indexes Work: B-Trees vs LSM Trees" },
    desc: { zh: "数据库索引为什么能从一亿行里只读三四页就找到一行？从 B 树、页分裂、联合索引和覆盖索引，讲到 LSM 树、布隆过滤器、写放大与缓冲池，最后是怎么选引擎、该不该加索引。六个模型可以亲手试。", en: "How a database index finds one row in 100 million by reading three or four pages: B-trees, composite indexes, LSM trees, Bloom filters, and which to use." },
    tags: [{ zh: "数据库", en: "Databases" }, { zh: "索引", en: "Indexes" }, { zh: "存储引擎", en: "Storage Engines" }, { zh: "计算机基础", en: "CS Fundamentals" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "senior", status: "live", path: "computing/systems/how-data-is-found-on-disk/", created: "2026-12-23"
  },
  {
    slug: "how-machines-agree",
    title: { zh: "几台随时会坏的机器怎么说出同一个答案", en: "How Machines That Can Fail Agree on One Answer" },
    desc: { zh: "消息会丢会慢，机器会宕，谁也分不清对方是死了还是慢了。这篇讲两将军问题和 FLP 说明了什么做不到，多数派为什么必然相交，Paxos 和 Raft 怎样选主、复制日志、决定什么算“定了”；再讲线性一致与最终一致、CAP 和 PACELC 的准确说法，以及时钟和租约的危险。六个可动手的模型，包括一个可以宕机、断网、丢包的五台 Raft 集群。", en: "Messages drop or stall, machines crash, and nobody can tell dead from slow. This essay explains what Two Generals and FLP prove impossible, why majorities always intersect, how Paxos and Raft elect leaders, replicate logs and decide when a command is committed; then linearizability vs eventual consistency, what CAP and PACELC actually say, and the hazard of clocks and leases. Six hands-on models, including a five-node Raft cluster you can crash, partition and drop packets on." },
    tags: [{ zh: "分布式共识", en: "Distributed Consensus" }, { zh: "Raft 与 Paxos", en: "Raft and Paxos" }, { zh: "一致性模型", en: "Consistency Models" }, { zh: "计算机基础", en: "Computing Fundamentals" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-machines-agree/", created: "2026-12-10"
  },
  {
    slug: "how-to-crack-an-encrypted-image",
    title: { zh: "一张加密图片是怎么被解开的", en: "How an Encrypted Local Image Gets Decoded" },
    desc: { zh: "从磁盘上一份打不开的 .dat 字节流出发，一步步拆解混合加密容器、XOR 自反性、AES-ECB 与 CBC 破绽、已知明文校验、内存扫描时间窗、ARM64 调用约定、ADRP 寻址与 libc++ std::string 布局。八个可动手模型，全部基于真实排障过程脱敏整理。", en: "Starting from an unreadable .dat file on disk, trace hybrid encryption containers, XOR involution, AES-ECB vs CBC fingerprints, known-plaintext verification, ephemeral memory windows, ARM64 calling conventions, ADRP addressing, and libc++ std::string layout. Eight interactive models from a redacted real-world debugging session." },
    tags: [{ zh: "逆向工程", en: "Reverse Engineering" }, { zh: "密码学", en: "Cryptography" }, { zh: "ARM64", en: "ARM64" }, { zh: "系统与安全", en: "Systems & Security" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "university", status: "live", path: "computing/systems/how-to-crack-an-encrypted-image/", created: "2026-11-19"
  },
  {
    slug: "why-concurrent-programs-break",
    title: { zh: "两个线程为什么会把程序弄坏：竞态、锁与死锁", en: "Why Concurrent Programs Break: Race Conditions, Locks and Deadlock" },
    desc: { zh: "同一段代码单独跑永远对，两个线程一起跑却偶尔出错。错误来自步骤的交错。这篇文章数清所有交错，再讲互斥锁、条件变量、死锁、CAS 与 ABA、线性一致性、消息传递和 async/await，六个模型都可以动手。", en: "Why code that works in one thread fails in two: race conditions, mutexes, condition variables, deadlock, the ABA problem and async/await, with six labs to run." },
    tags: [{ zh: "并发", en: "Concurrency" }, { zh: "操作系统", en: "Operating Systems" }, { zh: "锁与死锁", en: "Locks & Deadlock" }, { zh: "长文", en: "Long-form Essay" }],
    category: "computing", subtopic: "systems", stage: "senior", status: "live", path: "computing/systems/why-concurrent-programs-break/", created: "2026-12-23"
  },
  {
    slug: "how-calendars-keep-time",
    title: { zh: "农历是怎么算的：闰年、闰月和二十四节气", en: "Why Do We Have Leap Years? How Solar and Lunar Calendars Work" },
    desc: { zh: "农历每月从朔日开始，闰月加在没有中气的月份。从一年为什么不是整数天讲起，说清公历闰年、伊斯兰历、希伯来历、二十四节气和 2033 年闰十一月，附 1929—2100 年公历农历换算。", en: "A year is 365.2422 days, so calendars add leap days or leap months. See how the Gregorian, Islamic, Hebrew and Chinese calendars and the 24 solar terms work." },
    tags: [{ zh: "历法", en: "Calendars" }, { zh: "闰年", en: "Leap Years" }, { zh: "二十四节气", en: "Solar Terms" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "astronomy", stage: "senior", status: "live", path: "earth/astronomy/how-calendars-keep-time/", created: "2026-12-23"
  },
  {
    slug: "how-stars-live-and-die",
    title: { zh: "恒星的一生", en: "The Life Cycle of a Star: How Stars Live and Die" },
    desc: { zh: "恒星是一团被自身引力往里压、又被炽热气体往外顶的气体球。燃料用完以后，出生时的质量决定它变成白矮星、中子星还是黑洞。这篇用五个能动手的模型，讲清恒星的一生。", en: "A star is gravity held off by hot gas. When the fuel runs out, its mass decides the ending: white dwarf, neutron star or black hole. With five working models." },
    tags: [{ zh: "恒星", en: "Stars" }, { zh: "天体物理", en: "Astrophysics" }, { zh: "恒星演化", en: "Stellar Evolution" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "astronomy", stage: "senior", status: "live", path: "earth/astronomy/how-stars-live-and-die/", created: "2026-12-23"
  },
  {
    slug: "how-the-solar-system-formed",
    title: { zh: "太阳系是怎么形成的：从一团气体到八颗行星", en: "How Did the Solar System Form? From Gas Cloud to Planets" },
    desc: { zh: "约 46 亿年前，一团冷气体塌缩、转快、摊成盘，盘里的尘埃一步步长成行星。六个能动手的模型，讲清雪线、行星搬家、月亮的来历，以及年龄怎么量。", en: "About 4.6 billion years ago a cold gas cloud collapsed, spun up and flattened into a disc, and its dust grew into planets. Six models you can run yourself." },
    tags: [{ zh: "太阳系", en: "Solar System" }, { zh: "行星形成", en: "Planet Formation" }, { zh: "天文", en: "Astronomy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "astronomy", stage: "senior", status: "live", path: "earth/astronomy/how-the-solar-system-formed/", created: "2026-12-24"
  },
  {
    slug: "what-causes-the-northern-lights",
    title: { zh: "极光是怎么形成的，太阳风暴有多危险", en: "What Causes the Northern Lights? Solar Storms and Earth's Magnetic Field" },
    desc: { zh: "太阳风把地球磁场拉出一条长尾巴，尾巴松手时把电子推进高空，空气就亮了。六个能动手的模型，讲清极光的颜色、位置和预报，以及太阳风暴对电网、卫星和导航的影响。", en: "The solar wind stretches Earth's magnetic field into a tail. When the tail lets go, electrons rush down and make the air glow. Six models you can run yourself." },
    tags: [{ zh: "极光", en: "Aurora" }, { zh: "太阳风暴", en: "Solar Storms" }, { zh: "天文", en: "Astronomy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "astronomy", stage: "senior", status: "live", path: "earth/astronomy/what-causes-the-northern-lights/", created: "2026-12-24"
  },
  {
    slug: "what-causes-tides",
    title: { zh: "潮汐是怎么形成的，为什么一天涨两次", en: "What Causes Tides, and Why Are There Two High Tides a Day?" },
    desc: { zh: "月亮只在一边，海水为什么一天涨两次？从两头的引力差讲到大潮小潮、旋转的潮波、芬迪湾、钱塘江和潮汐表，配六个能动手的模型。", en: "Tides come from the difference in the Moon’s pull across the Earth. See why there are two high tides a day, spring vs neap tides, and how tide tables work." },
    tags: [{ zh: "潮汐", en: "Tides" }, { zh: "月球", en: "The Moon" }, { zh: "海洋", en: "Oceans" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "astronomy", stage: "senior", status: "live", path: "earth/astronomy/what-causes-tides/", created: "2026-12-23"
  },
  {
    slug: "what-dark-matter-is",
    title: { zh: "暗物质是什么，和暗能量有什么区别", en: "What Is Dark Matter? Dark Matter vs Dark Energy" },
    desc: { zh: "看不见也摸不着，凭什么说暗物质在那里？六个能动手的模型，从称星系、称星系团讲到地下探测器和修正引力，分清哪些是定论、哪些在争、哪些没人知道，也讲清暗能量为什么是另一回事。", en: "What is dark matter made of, and how do we know it is there if nobody can see it? Six models you can run, what the searches rule out, and why dark energy differs." },
    tags: [{ zh: "暗物质", en: "Dark Matter" }, { zh: "暗能量", en: "Dark Energy" }, { zh: "天文", en: "Astronomy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "astronomy", stage: "senior", status: "live", path: "earth/astronomy/what-dark-matter-is/", created: "2026-12-24"
  },
  {
    slug: "where-is-everybody",
    title: { zh: "费米悖论：宇宙这么大，外星人在哪里", en: "The Fermi Paradox Explained: The Drake Equation and Where Everybody Is" },
    desc: { zh: "费米悖论的简单解释：星星那么多，为什么一个邻居都没听见？五个能动手的模型，讲清德雷克公式、大过滤器、黑暗森林各说了什么，哪些数量过，哪些只是猜。", en: "The Fermi paradox explained simply: so many stars, so why no neighbours? Five models you can run on the Drake equation, the great filter and how little we have searched." },
    tags: [{ zh: "费米悖论", en: "Fermi Paradox" }, { zh: "德雷克公式", en: "Drake Equation" }, { zh: "天文", en: "Astronomy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "astronomy", stage: "senior", status: "live", path: "earth/astronomy/where-is-everybody/", created: "2026-12-24"
  },
  {
    slug: "how-hurricanes-form",
    title: { zh: "台风是怎么形成的，和飓风有什么区别", en: "How Do Hurricanes Form? Hurricane vs Typhoon vs Cyclone" },
    desc: { zh: "台风、飓风、气旋是同一种风暴。一团雷雨怎样借温暖的海水长成旋涡，为什么会转，强度有没有上限，预测锥是什么意思，为什么水常常比风更危险。五个能动手的模型。", en: "Hurricanes, typhoons and cyclones are the same storm. How they form step by step, why they spin, what limits them, and what the forecast cone really means." },
    tags: [{ zh: "台风", en: "Hurricanes" }, { zh: "天气", en: "Weather" }, { zh: "气候", en: "Climate" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "climate", stage: "senior", status: "live", path: "earth/climate/how-hurricanes-form/", created: "2026-12-24"
  },
  {
    slug: "how-lightning-forms",
    title: { zh: "闪电是怎么形成的？雷声又是怎么来的", en: "How Does Lightning Form, and What Causes Thunder?" },
    desc: { zh: "云里的冰粒互相碰撞，把正负电分开，空气被击穿，就有了闪电；通道里的空气猛然受热膨胀，就有了雷声。打雷离你多远，为什么总打高的东西，车里为什么比较安全。六个能动手的模型。", en: "How lightning forms in clouds, step by step: how charge builds up, whether it strikes up or down, why thunder rumbles, and how far away lightning is." },
    tags: [{ zh: "闪电", en: "Lightning" }, { zh: "天气", en: "Weather" }, { zh: "电", en: "Electricity" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "climate", stage: "senior", status: "live", path: "earth/climate/how-lightning-forms/", created: "2026-12-24"
  },
  {
    slug: "how-ocean-currents-work",
    title: { zh: "洋流是怎么形成的，厄尔尼诺和拉尼娜有什么区别", en: "What Causes Ocean Currents? And How El Niño and La Niña Differ" },
    desc: { zh: "风拖着海面走，地球自转让水偏到一旁，冷而咸的水沉进深海。从黑潮、温盐环流讲到厄尔尼诺和拉尼娜的区别，配六个能动手的模型。", en: "What causes ocean currents? Wind, the Earth’s spin, and cold salty water that sinks. Then how El Niño and La Niña differ, with six models you can try." },
    tags: [{ zh: "洋流", en: "Ocean Currents" }, { zh: "厄尔尼诺", en: "El Niño" }, { zh: "海洋", en: "Oceans" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "climate", stage: "senior", status: "live", path: "earth/climate/how-ocean-currents-work/", created: "2026-12-23"
  },
  {
    slug: "how-weather-is-forecast",
    title: { zh: "天气预报是怎么算出来的", en: "How Weather Is Forecast" },
    desc: { zh: "三天后的雨能报准，三十天后的为什么永远报不准？这篇从风为什么绕着低压转讲起：冷暖空气相遇怎样长出温带气旋，怎样把大气切成格子一步步往前算，怎样把上千万个观测揉进模型得到“现在”，为什么初始误差两天翻一倍、预报推不过两周，五十个成员的集合预报怎样给出“降水概率 70%”，以及台风这台热机的能量从哪来。七个可以动手的模型，最后是机器学习预报模型和传统模型的成绩对比。", en: "Rain three days out can be forecast well, so why will rain thirty days out never be? This essay starts with why wind circles a low: how cyclones grow where warm and cold air meet, how the atmosphere is cut into grid cells and stepped forward, how tens of millions of observations are blended into the model to find out what 'now' is, why initial errors double in about two days so that forecasts cannot reach past two weeks, how a fifty-member ensemble produces '70% chance of rain', and where a typhoon's heat engine gets its energy. Seven hands-on models, ending with how machine-learning forecast models score against traditional ones." },
    tags: [{ zh: "天气", en: "Weather" }, { zh: "数值预报", en: "Numerical Prediction" }, { zh: "混沌与可预报性", en: "Chaos & Predictability" }, { zh: "概率预报", en: "Probabilistic Forecasting" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "climate", stage: "university", status: "live", path: "earth/climate/how-weather-is-forecast/", created: "2026-12-02"
  },
  {
    slug: "what-causes-ice-ages",
    title: { zh: "冰河时期是怎么来的：米兰科维奇循环", en: "What Caused the Ice Ages? Milankovitch Cycles Explained" },
    desc: { zh: "冰河时期形成的原因是什么，多少年一次，下一次什么时候来？从地球轨道的三种摇晃讲起，看冰、海洋和二氧化碳怎样把它放大，配六个能动手的模型。", en: "What caused the ice ages, what ended the last one, and is another coming? Milankovitch cycles explained step by step, with ice, oceans, CO2 and six models to try." },
    tags: [{ zh: "冰期", en: "Ice Ages" }, { zh: "米兰科维奇循环", en: "Milankovitch Cycles" }, { zh: "古气候", en: "Past Climate" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "climate", stage: "senior", status: "live", path: "earth/climate/what-causes-ice-ages/", created: "2026-12-24"
  },
  {
    slug: "how-rocks-form",
    title: { zh: "三大类岩石是怎么形成的，又怎么知道它几岁", en: "The Rock Cycle: Three Types of Rock and How We Know Their Age" },
    desc: { zh: "岩浆岩、沉积岩、变质岩各是怎么来的，花岗岩和玄武岩有什么区别，岩石循环为什么不是一个圈，又怎么用铀和铅算出石头的年龄。配六个能动手的模型。", en: "How igneous, sedimentary and metamorphic rocks form, why the rock cycle is not a circle, and how uranium and lead tell us how old a rock is." },
    tags: [{ zh: "岩石", en: "Rocks" }, { zh: "地质年代", en: "Geological time" }, { zh: "同位素测年", en: "Radiometric dating" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "geo", stage: "senior", status: "live", path: "earth/geo/how-rocks-form/", created: "2026-12-24"
  },
  {
    slug: "what-magnitude-means",
    title: { zh: "“7 级”到底是什么意思", en: "What “Magnitude 7” Really Means" },
    desc: { zh: "新闻里的“7 级”量的是断层滑了多大一块、滑了多远；你家晃得多厉害要看距离、深度和地基；地震可以算概率，却报不出日子。八个可以拖动的模型：弹簧木块、矩震级、烈度衰减、预警秒数、木块网格、古登堡—里克特定律、余震概率和一场预测游戏。", en: "The “7” in the news measures how much fault slipped and how far; how hard your home shakes depends on distance, depth and ground; earthquakes have probabilities but no dates. Eight models you can push: a spring and block, moment magnitude, intensity fall-off, warning seconds, a sheet of blocks, the Gutenberg–Richter law, aftershock odds and a prediction game." },
    tags: [{ zh: "地震", en: "Earthquakes" }, { zh: "震级", en: "Magnitude" }, { zh: "地震预测", en: "Earthquake Forecasting" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "geo", stage: "senior", status: "live", path: "earth/geo/what-magnitude-means/", created: "2026-11-18"
  },
  {
    slug: "why-volcanoes-erupt",
    title: { zh: "火山为什么会喷发，为什么有的流、有的炸", en: "Why Do Volcanoes Erupt? Magma, Gas and Types of Volcanoes" },
    desc: { zh: "岩浆从哪来，为什么会喷；同样是岩浆，为什么夏威夷的慢慢流，皮纳图博却炸了。讲清气体、黏稠度、火山类型、喷发指数，以及科学家能提前多久知道。配六个能动手的模型。", en: "Why volcanoes erupt, why some flow and others explode, the types of volcanoes, how eruptions are measured, and how far ahead scientists can warn." },
    tags: [{ zh: "火山", en: "Volcanoes" }, { zh: "岩浆", en: "Magma" }, { zh: "自然灾害", en: "Natural hazards" }, { zh: "长文", en: "Long-form Essay" }],
    category: "earth", subtopic: "geo", stage: "senior", status: "live", path: "earth/geo/why-volcanoes-erupt/", created: "2026-12-24"
  },
  {
    slug: "why-some-countries-got-rich",
    title: { zh: "为什么有的国家富", en: "Why Some Countries Got Rich" },
    desc: { zh: "1950 年韩国比阿根廷穷得多，七十年后反过来了。一个国家怎样变富？从人均产出和 70 法则出发，经过生产函数、索洛模型与收敛、增长核算和全要素生产率、罗默的“想法”、光伏的学习曲线、东亚和中国的追赶与中等收入陷阱，走到 AI 能把生产率提高多少：任务模型、J 曲线和最早的实证证据。十一个可以拖动的模型，九张示意图，真实数据来自 Maddison、宾大世界表和 IRENA。", en: "In 1950 South Korea was far poorer than Argentina; seventy years later the order was reversed. How does a country get rich? Starting from output per person and the rule of 70, through the production function, the Solow model and convergence, growth accounting and total factor productivity, Romer's ideas, the learning curve of solar power, the catch-up of East Asia and China and the middle-income trap, to how much AI could raise productivity: a task model, the J-curve and the earliest empirical evidence. Eleven models you can drag, nine diagrams, real data from Maddison, the Penn World Table and IRENA." },
    tags: [{ zh: "经济增长", en: "Economic Growth" }, { zh: "生产率", en: "Productivity" }, { zh: "索洛模型", en: "Solow Model" }, { zh: "学习曲线", en: "Learning Curves" }, { zh: "AI 与经济", en: "AI & the Economy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "growth", stage: "university", status: "live", path: "economics/growth/why-some-countries-got-rich/", created: "2026-11-25"
  },
  {
    slug: "where-wages-come-from",
    title: { zh: "工资是怎么定出来的，AI 会改什么", en: "Where Wages Come From, and What AI Changes" },
    desc: { zh: "同样干八小时，为什么不同的活工资差几十倍？最低工资会不会导致失业？AI 会让人失业吗？这篇从“多雇一个人多出多少”讲起：边际产出、买方垄断、最低工资的两种结果、教育和技术的赛跑、任务模型里的替代效应和新任务、瓶颈、鲍莫尔成本病和劳动份额，九个可以动手的模型，最后是到 2026 年 11 月为止 AI 与就业的证据。", en: "Eight hours of work, yet some jobs pay dozens of times more than others. Does the minimum wage cost jobs? Will AI put people out of work? Starting from what one more worker adds: marginal product, monopsony, the minimum wage in two kinds of market, the race between education and technology, displacement and new tasks in the task model, bottlenecks, Baumol's cost disease and the labour share, with nine hands-on models, ending with the evidence on AI and jobs up to November 2026." },
    tags: [{ zh: "劳动经济学", en: "Labour Economics" }, { zh: "最低工资", en: "Minimum Wage" }, { zh: "AI 与就业", en: "AI and Jobs" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "labour", stage: "university", status: "live", path: "economics/labour/where-wages-come-from/", created: "2026-11-25"
  },
  {
    slug: "what-makes-prices-rise",
    title: { zh: "物价为什么会涨，又为什么会跌", en: "What Makes Prices Rise, and Fall" },
    desc: { zh: "通胀和通缩是怎么来的：印钱为什么时灵时不灵，需求拉动和成本推动，菲利普斯曲线和预期，工资物价螺旋，财政与铸币税，债务通缩，日本和中国的低通胀，恶性通胀，以及 2021–2026 年两轮通胀的分解证据。六个可以拖动的模型和三张真实数据图。", en: "Where inflation and deflation come from: why printing money sometimes moves prices and sometimes does not, demand-pull and cost-push, the Phillips curve and expectations, wage–price spirals, deficits and seigniorage, debt deflation, low inflation in Japan and China, hyperinflation, and the evidence that decomposes the 2021–2026 inflations. Six models to drag and three charts of real data." },
    tags: [{ zh: "宏观经济", en: "Macroeconomics" }, { zh: "通胀", en: "Inflation" }, { zh: "通缩", en: "Deflation" }, { zh: "菲利普斯曲线", en: "Phillips Curve" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "macro", stage: "university", status: "live", path: "economics/macro/what-makes-prices-rise/", created: "2026-11-25"
  },
  {
    slug: "why-recessions-happen",
    title: { zh: "经济为什么会突然少生产一截", en: "Why the Economy Suddenly Produces Less" },
    desc: { zh: "工厂、工人和技术都还在，订单为什么会一起消失，又为什么过一两年自己回来？从节约悖论出发，经过加速数、乘数–加速数振荡、库存牛鞭效应、四类冲击、资产负债表衰退、自动稳定器与政策时滞、领先指标的命中率，走到 2020 年以来几次“该来没来”和“来了很短”的衰退。七个可以拖动的模型，八张示意图。", en: "Factories, workers and technology are all still there, so why do orders vanish together, and why do they come back on their own a year or two later? Starting from the paradox of thrift, we go through the accelerator, the multiplier–accelerator oscillation, the inventory bullwhip effect, four kinds of shock, balance-sheet recessions, automatic stabilisers and policy lags, and the hit rates of leading indicators, and arrive at the recessions since 2020 that were feared and never came, and the one that came and went very quickly. Seven models you can drag, eight diagrams." },
    tags: [{ zh: "宏观经济", en: "Macroeconomics" }, { zh: "经济周期", en: "Business Cycle" }, { zh: "衰退", en: "Recessions" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "macro", stage: "university", status: "live", path: "economics/macro/why-recessions-happen/", created: "2026-11-25"
  },
  {
    slug: "how-electricity-is-priced",
    title: { zh: "电价是怎么定出来的", en: "How Electricity Is Priced" },
    desc: { zh: "同一度电，中午可以是负的，傍晚可以是平时的好几倍。一种存不住的商品，价格怎么每隔几分钟定一次？从“每一秒都要平衡”出发，经过优先顺序与边际定价、统一出清和按报价付费之争、几乎不动的需求与稀缺电价、风光把中午电价压到零以下、储能低买高卖又把自己的利润压平、“缺失的钱”与容量电价、输电阻塞与节点电价，走到度电成本 LCOE 为什么不等于一座电站的价值，以及 2026 年的数据中心负荷与市场改革。九个可以拖动的模型，九张示意图。", en: "The same kilowatt-hour can be worth less than nothing at noon and several times the usual price at dusk. How is a good that cannot be stored priced every few minutes? From a grid that must balance every second, through the merit order and marginal pricing, uniform price against pay-as-bid, near-vertical demand and scarcity prices, wind and sun pushing midday prices below zero, storage that buys low, sells high and flattens its own profit, the missing money and capacity payments, congestion and nodal prices, to why LCOE is not the value of a plant, and the data-centre load and market reforms of 2026. Nine models you can drag, nine diagrams." },
    tags: [{ zh: "电力市场", en: "Electricity Markets" }, { zh: "边际定价", en: "Marginal Pricing" }, { zh: "储能", en: "Energy Storage" }, { zh: "能源转型", en: "Energy Transition" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "markets", stage: "university", status: "live", path: "economics/markets/how-electricity-is-priced/", created: "2026-12-02"
  },
  {
    slug: "how-online-ads-pay-a-page",
    title: { zh: "网站广告是怎么赚钱的：一次展示背后的竞价", en: "How Ad Auctions Work, and How Much AdSense Pays a Web Page" },
    desc: { zh: "打开网页的一瞬间，广告位怎样被拍卖？谁在出价，底价和中间商各起什么作用，网站能分到多少，一千次浏览的收入为什么差得很远。", en: "How does a web page earn from ads? How ad auctions work, how much AdSense pays per 1,000 views, who takes a cut on the way, and why earnings vary so widely." },
    tags: [{ zh: "网络广告", en: "Online Advertising" }, { zh: "拍卖", en: "Auctions" }, { zh: "互联网", en: "The Web" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "markets", stage: "senior", status: "live", path: "economics/markets/how-online-ads-pay-a-page/", created: "2026-12-23"
  },
  {
    slug: "how-prices-are-chosen",
    title: { zh: "商家是怎么定价的：分档、捆绑、浮动价和 9.9 元", en: "How Do Companies Set Prices? Dynamic Pricing, Versions, Bundles and $9.99" },
    desc: { zh: "同一件东西，为什么是这个价，为什么你和别人付的不一样？分三档、打包卖、机票浮动价、9.9 元、自动续费和个人定价，各有多少证据，附五个可以动手的模型。", en: "How do companies set prices? What tests show about three-tier plans, bundles, plane tickets, $9.99, free trials and personal prices, with five models to try." },
    tags: [{ zh: "定价", en: "Pricing" }, { zh: "消费", en: "Shopping" }, { zh: "市场", en: "Markets" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "markets", stage: "senior", status: "live", path: "economics/markets/how-prices-are-chosen/", created: "2026-12-23"
  },
  {
    slug: "when-buyers-cant-see-quality",
    title: { zh: "看不清质量的时候：柠檬市场与保险", en: "When Buyers Can't See Quality: Lemons and Insurance" },
    desc: { zh: "二手车市场为什么烂车多？保险为什么要免赔额、要体检？医保为什么要大家都参加？银行为什么宁可不借也不涨利率？这篇从期望和风险厌恶讲起：风险池化、柠檬市场、保险的死亡螺旋、免赔额菜单、信号、道德风险、信贷配给和信用分，八个可以动手的模型，最后是大数据定价、基因信息和医保参保规则的前沿。", en: "Why are used-car lots full of lemons? Why does insurance come with deductibles and medical exams? Why should everyone join public health insurance, and why will a bank refuse a loan rather than raise the rate? Starting from expected value and risk aversion: risk pooling, the market for lemons, the insurance death spiral, deductible menus, signalling, moral hazard, credit rationing and credit scores, with eight hands-on models, ending at the frontier of data-driven pricing, genetic information and enrolment rules." },
    tags: [{ zh: "信息经济学", en: "Information Economics" }, { zh: "保险市场", en: "Insurance Markets" }, { zh: "信贷与信用分", en: "Credit & Credit Scores" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "markets", stage: "university", status: "live", path: "economics/markets/when-buyers-cant-see-quality/", created: "2026-11-25"
  },
  {
    slug: "why-a-few-firms-win",
    title: { zh: "为什么总是少数几家公司拿走整个市场", en: "Why Do a Few Companies End Up Owning Whole Markets?" },
    desc: { zh: "从定价权、成本结构、寡头竞争、网络效应、双边平台、数据回路、捆绑与自我优待，到市场势力怎么测量、AI 产业链的市场结构与美国、欧盟、中国的反垄断现状。十二个可以拖动的产业组织模型，前沿事实都标了日期和出处。", en: "Pricing power, cost structure, oligopoly, network effects, two-sided platforms, data loops, tying and self-preferencing, then how market power is measured, the market structure of the AI stack, and antitrust in the US, EU and China. Twelve industrial-organisation models you can drag, with every frontier fact dated and sourced." },
    tags: [{ zh: "垄断", en: "Monopoly" }, { zh: "反垄断", en: "Antitrust" }, { zh: "产业组织", en: "Industrial Organization" }, { zh: "网络效应", en: "Network Effects" }, { zh: "平台经济", en: "Platform Economics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "markets", stage: "university", status: "live", path: "economics/markets/why-a-few-firms-win/", created: "2026-11-11"
  },
  {
    slug: "why-housing-costs-so-much",
    title: { zh: "房价为什么这么贵", en: "Why Housing Costs So Much" },
    desc: { zh: "盖一套房的成本在哪儿都差不多，为什么有的城市房价是收入的四倍，有的是二十倍？从“房价是地价加造价”讲起：单中心城市里离市中心越近地越贵，供给弹性决定同样的需求冲击变成房子还是变成价格，使用成本把房价和房租连起来，利率与首付给买家能出的价封顶，人口与城镇化决定每年要盖多少，房子作为抵押品让价格和信贷互相推，六个可以动手的模型，最后是放松管制、租金管制的新证据和 2020 年以来各国房价的走势。", en: "Building a home costs about the same everywhere, so why do homes cost four times income in some cities and twenty times in others? Starting from \"house price = land + construction\": in a monocentric city, land is dearer the closer it is to the centre; supply elasticity decides whether the same demand shock becomes more homes or higher prices; the user cost of housing ties prices to rents; interest rates and down payments cap what buyers can bid; population and urbanisation decide how much must be built each year; and housing as collateral lets prices and credit push each other. Six hands-on models, ending with the new evidence on zoning, rent control and house-price paths since 2020." },
    tags: [{ zh: "住房经济学", en: "Housing Economics" }, { zh: "城市经济学", en: "Urban Economics" }, { zh: "房贷与信贷", en: "Mortgages & Credit" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "markets", stage: "university", status: "live", path: "economics/markets/why-housing-costs-so-much/", created: "2026-12-02"
  },
  {
    slug: "will-anyone-want-it",
    title: { zh: "最小可行产品：做出来之前，怎么知道有没有人要", en: "Minimum Viable Products and A/B Tests: How to Tell If Anyone Wants Your Idea" },
    desc: { zh: "大家都说“好啊我会买”，为什么做出来没人买？说和做差多少，几个人的意见能说明什么，假门和预售测到了什么，要多少人、看几次才算数，创业训练的随机实验又说了什么。", en: "Everyone says they'd buy it, so why does nobody pay? What interviews, landing pages, pre-orders and A/B tests can tell you, and how many people you need." },
    tags: [{ zh: "创业", en: "Start-ups" }, { zh: "统计", en: "Statistics" }, { zh: "实验", en: "Experiments" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "markets", stage: "senior", status: "live", path: "economics/markets/will-anyone-want-it/", created: "2026-12-23"
  },
  {
    slug: "how-a-crisis-spreads",
    title: { zh: "一家出事，为什么全市场一起缺钱", en: "Why the Whole Market Runs Short of Cash When One Firm Fails" },
    desc: { zh: "没有储户排队，挤兑怎么发生？回购和折扣率是什么？为什么大家会同时抛售，连美国国债也卖？从交易商的资产负债表出发，经过折扣率螺旋、杠杆目标、共同持仓、2022 年英国养老金的追保螺旋、Eisenberg–Noe 清算网络、明斯基的信贷周期和证券化的分层，走到 2020 年 3 月的“抢现金”和 2026 年的非银行金融。八个可以拖动的模型，八张示意图。", en: "No depositors queue, yet a run still happens. What are repo and haircuts? Why does everyone sell at once, even US Treasuries? Starting from a dealer's balance sheet, through the haircut spiral, leverage targets, common holdings, the 2022 UK pension margin spiral, the Eisenberg–Noe clearing network, Minsky's credit cycle and securitisation tranches, to the March 2020 dash for cash and non-bank finance in 2026. Eight models you can drag, eight diagrams." },
    tags: [{ zh: "金融危机", en: "Financial Crises" }, { zh: "系统性风险", en: "Systemic Risk" }, { zh: "影子银行", en: "Shadow Banking" }, { zh: "金融监管", en: "Financial Regulation" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "money", stage: "university", status: "live", path: "economics/money/how-a-crisis-spreads/", created: "2026-12-02"
  },
  {
    slug: "what-makes-a-stablecoin-stable",
    title: { zh: "稳定币、数字人民币和“新钱”", en: "Stablecoins, CBDCs and New Kinds of Money" },
    desc: { zh: "一枚稳定币凭什么值 1 美元？从“什么东西算钱”和钱的几层讲起，到比特币为什么难当记账单位、储备型稳定币怎样靠套利守住锚、挤兑怎样打断它、UST 的死亡螺旋、发行人怎样靠国债利息赚钱、数字人民币和支付宝有什么不同，再到美国 GENIUS 法案、欧盟 MiCA 和香港《稳定币条例》，最后是 2026 年 11 月的现状。六个可以动手的模型，只讲机制，不是投资建议。", en: "What makes a stablecoin worth exactly one dollar? From what counts as money and its tiers, settlement and cross-border payments, why bitcoin is a poor unit of account, how reserve-backed stablecoins hold their peg through arbitrage, how runs break it, the UST death spiral and how issuers earn from Treasury bills, to how the e-CNY differs from Alipay, the US GENIUS Act, EU MiCA and Hong Kong's Stablecoins Ordinance, and where things stand in November 2026. Six hands-on models; mechanisms only, not investment advice." },
    tags: [{ zh: "货币", en: "Money" }, { zh: "稳定币", en: "Stablecoins" }, { zh: "央行数字货币", en: "CBDC" }, { zh: "支付与结算", en: "Payments & Settlement" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "money", stage: "university", status: "live", path: "economics/money/what-makes-a-stablecoin-stable/", created: "2026-11-25"
  },
  {
    slug: "what-sets-an-exchange-rate",
    title: { zh: "汇率是谁定的", en: "What Sets an Exchange Rate" },
    desc: { zh: "人民币为什么升值、贬值？美元为什么强？从“汇率是一种价格”出发，经过巨无霸指数和购买力平价、实际汇率、利率平价与远期、汇率超调、套息交易和它的崩盘、不可能三角、用储备守汇率、外币债、人民币中间价，走到美元为什么占主导和 2026 年底“去美元化”的证据。十二个可以拖动的模型，九张示意图，前沿事实都标了日期和出处。", en: "Why does the renminbi rise and fall, and why is the dollar so strong? Starting from \"an exchange rate is a price\", the essay runs through the Big Mac index and purchasing-power parity, the real exchange rate, interest parity and forwards, exchange-rate overshooting, the carry trade and its crashes, the impossible trinity, defending a peg with reserves, foreign-currency debt and the renminbi's central parity, and reaches why the dollar dominates and the evidence on \"de-dollarisation\" at the end of 2026. Twelve models you can drag, nine static diagrams, and every frontier fact dated and sourced." },
    tags: [{ zh: "汇率", en: "Exchange Rates" }, { zh: "国际金融", en: "International Finance" }, { zh: "人民币", en: "Renminbi" }, { zh: "美元", en: "US Dollar" }, { zh: "货币危机", en: "Currency Crises" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "money", stage: "university", status: "live", path: "economics/money/what-sets-an-exchange-rate/", created: "2026-11-25"
  },
  {
    slug: "why-banks-run",
    title: { zh: "银行为什么会挤兑", en: "Why Banks Run" },
    desc: { zh: "银行借短贷长：存款随时可以取走，贷款和债券却要很多年才收得回。从资产负债表和杠杆的算术讲起，分清「缺现金」和「资不抵债」，用 Diamond–Dybvig 模型看挤兑为什么是一场关于预期的博弈，再看利率上升怎样掏空硅谷银行的债券、甩卖与传染、2008 年的影子银行，以及存款保险、最后贷款人和资本规则这三道防线。", en: "Banks borrow short and lend long: deposits can leave at any moment, while loans and bonds take years to come back. From the balance sheet and the arithmetic of leverage, the essay separates a shortage of cash from insolvency, uses the Diamond–Dybvig model to show why a run turns on what everyone expects, then follows how rising rates hollowed out Silicon Valley Bank's bonds, fire sales and contagion, the shadow banks of 2008, and the three defences: deposit insurance, the lender of last resort and capital rules." },
    tags: [{ zh: "银行", en: "Banking" }, { zh: "金融危机", en: "Financial Crises" }, { zh: "存款保险", en: "Deposit Insurance" }, { zh: "金融监管", en: "Financial Regulation" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "money", stage: "university", status: "live", path: "economics/money/why-banks-run/", created: "2026-11-25"
  },
  {
    slug: "why-one-rate-moves-everything",
    title: { zh: "央行调一个利率，为什么所有东西的价格都跟着动", en: "Why One Central-Bank Rate Moves the Price of Everything" },
    desc: { zh: "从“明天的钱今天值多少”出发，一步步走到债券、收益率曲线、央行的准备金、泰勒规则、新凯恩斯模型、股票房价汇率、量化宽松和政府债务，最后是 2026 年底各大央行所处的位置与争论。十三个可以拖动的模型，八张示意图。", en: "Starting from “what tomorrow's money is worth today,” the essay walks through bonds, the yield curve, central-bank reserves, the Taylor rule, the New Keynesian model, stocks, houses, exchange rates, quantitative easing and government debt, and ends with where the major central banks stand at the end of 2026 and the debates still going on. Thirteen models you can drag, eight static diagrams." },
    tags: [{ zh: "货币政策", en: "Monetary Policy" }, { zh: "利率", en: "Interest Rates" }, { zh: "债券", en: "Bonds" }, { zh: "宏观经济", en: "Macroeconomics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "money", stage: "university", status: "live", path: "economics/money/why-one-rate-moves-everything/", created: "2026-11-18"
  },
  {
    slug: "can-a-country-go-bankrupt",
    title: { zh: "国家会破产吗", en: "Can a Country Go Bankrupt?" },
    desc: { zh: "美国欠了四十万亿美元，日本的债是 GDP 的两倍，养老金据说要发不出来了。一个国家到底会不会像公司那样破产？从家庭账和国家账的区别出发，经过赤字与债务、r − g 债务方程、本币与外币债、希腊阿根廷斯里兰卡的违约、现收现付养老金与延迟退休、财政乘数，走到 2026 年底美国、日本和中国的债务读数。七个可以拖动的模型，九张示意图。", en: "The United States owes about 40 trillion dollars, Japan's debt is twice its GDP, and pensions are said to be running out of money. Can a country go bankrupt the way a company does? Starting from the difference between a household's books and a state's books, through deficits and debt, the r − g debt equation, domestic-currency and foreign-currency debt, the defaults of Greece, Argentina and Sri Lanka, pay-as-you-go pensions and retirement-age reform, and fiscal multipliers, to the debt readings for the United States, Japan and China at the end of 2026. Seven models you can drag, nine diagrams." },
    tags: [{ zh: "公共财政", en: "Public Finance" }, { zh: "国债", en: "Government Debt" }, { zh: "养老金", en: "Pensions" }, { zh: "宏观经济", en: "Macroeconomics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "public-finance", stage: "university", status: "live", path: "economics/public-finance/can-a-country-go-bankrupt/", created: "2026-11-25"
  },
  {
    slug: "what-carbon-should-cost",
    title: { zh: "排一吨碳该付多少钱", en: "What a Tonne of Carbon Should Cost" },
    desc: { zh: "排放的代价落在别人身上、落在几十年后，怎么算成今天的一个价格？这篇从外部成本讲起：碳税和总量交易、边际减排成本曲线、碳的社会成本和决定一切的折现率、气候敏感度的肥尾、碳泄漏与边境调节，六个可以动手的模型，最后是各国碳市场的价格、覆盖率和实测减排效果。", en: "The harm from emissions falls on other people and on decades to come, so how does it become one price today? Starting from external cost: carbon taxes against cap and trade, the marginal abatement cost curve, the social cost of carbon and the discount rate that decides it, the fat tail of climate sensitivity, carbon leakage and border adjustment; six hands-on models, ending at the frontier of carbon prices, coverage and measured emission cuts around the world." },
    tags: [{ zh: "碳定价", en: "Carbon Pricing" }, { zh: "气候经济学", en: "Climate Economics" }, { zh: "公共财政", en: "Public Finance" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "public-finance", stage: "university", status: "live", path: "economics/public-finance/what-carbon-should-cost/", created: "2026-12-02"
  },
  {
    slug: "where-taxes-fall",
    title: { zh: "税和限价：写在谁头上，落在谁头上", en: "Where Taxes and Price Caps Really Fall" },
    desc: { zh: "一笔税写在卖家头上，为什么最后可能是买家付？把价格压住，东西为什么反而买不到？这篇从供需曲线之间的那道楔子讲起：税负怎么按弹性分、损失为什么随税率平方增长、税收的驼峰与拉弗曲线、个税的边际与平均税率和年终奖断崖、增值税的抵扣链、补贴、限价与房租管制的短期和长期、土地税与资本化、工资税与企业所得税最后落在谁身上，十个可以动手的模型，最后是 2026 年的证据。", en: "A tax written on the seller can end up paid by the buyer; hold a price down and the goods can vanish. Starting from the wedge between supply and demand: how elasticities split a tax, why the loss grows with the square of the rate, the revenue hump and the Laffer curve, marginal against average income-tax rates and the bonus cliff, the VAT credit chain, subsidies, price caps and rent control in the short and long run, land taxes and capitalisation, and who really bears payroll and corporate taxes, with ten hands-on models and the evidence as of 2026." },
    tags: [{ zh: "公共财政", en: "Public Finance" }, { zh: "税收", en: "Taxation" }, { zh: "价格管制", en: "Price Controls" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "public-finance", stage: "university", status: "live", path: "economics/public-finance/where-taxes-fall/", created: "2026-12-02"
  },
  {
    slug: "who-pays-a-tariff",
    title: { zh: "关税到底谁付", en: "Who Pays a Tariff" },
    desc: { zh: "关税的钱由进口商交给海关，最后却不一定是他出。这篇从需求弹性讲起，用可以拖动的模型讲关税负担怎么在买卖双方之间分、国家的账本上谁得谁失、比较优势为什么让双方都得利、贸易逆差为什么等于储蓄减投资，再讲汇率抵消、报复、贸易改道和出口管制，最后整理 2018 年以来关于“谁付了关税”的实证研究，截至 2026 年 11 月。九个可以动手的模型，只讲模型和证据，不替任何一方表态。", en: "A tariff is paid to customs by the importer, but that is not who ends up bearing it. Nine hands-on models, from elasticity and tariff incidence to comparative advantage, S − I = CA, exchange-rate offsets, retaliation, trade diversion and export controls, ending with the evidence on who paid the 2018–19 and 2025 US tariffs, as of November 2026. Models and evidence only; no position on any policy." },
    tags: [{ zh: "国际贸易", en: "International Trade" }, { zh: "关税", en: "Tariffs" }, { zh: "弹性", en: "Elasticity" }, { zh: "比较优势", en: "Comparative Advantage" }, { zh: "出口管制", en: "Export Controls" }, { zh: "长文", en: "Long-form Essay" }],
    category: "economics", subtopic: "trade", stage: "university", status: "live", path: "economics/trade/who-pays-a-tariff/", created: "2026-11-25"
  },
  {
    slug: "how-rockets-reach-orbit",
    title: { zh: "火箭原理：在太空怎么加速，为什么要分级", en: "How Do Rockets Work in Space? The Rocket Equation, Staging and Orbit" },
    desc: { zh: "火箭在太空没有空气可推，靠的是把自己带的东西往后扔。这篇从动量推出火箭方程，讲清为什么要分级、第一宇宙速度是什么、怎么回收，并用阿波罗 11 号的飞行数据检验模型。", en: "Rockets need no air to push on: they throw their own gas backwards. The rocket equation step by step, why rockets have stages, and how they reach orbit." },
    tags: [{ zh: "火箭", en: "Rockets" }, { zh: "航天", en: "Spaceflight" }, { zh: "入轨", en: "Reaching Orbit" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "flight", stage: "senior", status: "live", path: "engineering/flight/how-rockets-reach-orbit/", created: "2026-12-23"
  },
  {
    slug: "why-planes-fly",
    title: { zh: "飞机为什么能飞", en: "How Do Planes Fly?" },
    desc: { zh: "飞机能飞，是因为机翼不停地把空气往下推，空气也以同样大的力往上托机翼。这篇讲清“等时说”错在哪、升力从哪来、为什么会失速、没有动力能滑多远、航程由什么决定。", en: "Planes fly because their wings keep pushing air down, and the air pushes back up. What makes lift, why the equal-time story is wrong, and why planes stall." },
    tags: [{ zh: "空气动力学", en: "Aerodynamics" }, { zh: "飞行", en: "Flight" }, { zh: "流体", en: "Fluids" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "flight", stage: "senior", status: "live", path: "engineering/flight/why-planes-fly/", created: "2026-12-22"
  },
  {
    slug: "how-elevators-work",
    title: { zh: "电梯会突然坠落吗？", en: "Can an Elevator Fall?" },
    desc: { zh: "钢丝绳断了，是什么把电梯停住的？从配重、曳引轮到限速器和安全钳，动手试六个模型，看清跳起来有没有用、为什么总要等，以及被困时官方怎么说。", en: "If the cable snaps, what stops an elevator? Try six models of counterweights, grip and safety brakes, see if jumping helps, and read what to do when stuck." },
    tags: [{ zh: "电梯", en: "Elevators" }, { zh: "机械", en: "Machines" }, { zh: "安全", en: "Safety" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "machines", stage: "senior", status: "live", path: "engineering/machines/how-elevators-work/", created: "2026-12-24"
  },
  {
    slug: "why-bicycles-stay-upright",
    title: { zh: "自行车为什么骑起来不会倒：平衡、转弯、变速和刹车", en: "How Do Bicycles Stay Upright, and How Do Gears Work?" },
    desc: { zh: "自行车往哪边倒，前轮就往哪边拐，让轮子回到重心下面。不全靠陀螺效应，也不是未解之谜。这篇讲清没人骑的车为什么也能跑一段、右转为什么要先向左一点、变速怎么省力、力气花在哪里，以及刹前轮会不会翻。", en: "A bicycle stays up by steering into each fall, and it is not only the gyroscope. Why riderless bikes balance, how gears save effort, and will the front brake flip you?" },
    tags: [{ zh: "自行车", en: "Bicycles" }, { zh: "力学", en: "Mechanics" }, { zh: "机械", en: "Machines" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "machines", stage: "senior", status: "live", path: "engineering/machines/why-bicycles-stay-upright/", created: "2026-12-24"
  },
  {
    slug: "why-3d-prints-fail",
    title: { zh: "3D 打印是怎么打出来的，又为什么会失败", en: "How 3D Printing Works, and Why Prints Fail" },
    desc: { zh: "3D 打印件为什么会翘边、拉丝、从平台上脱落、沿着层断开？从塑料受热、冷却和收缩讲起，分清哪些有测量、哪些是经验，最后给出每种毛病该先改的一件事。", en: "Why do 3D prints warp, string, come loose or split between layers? The physics of heat, shrinkage and flow, and the one thing to change first for each fault." },
    tags: [{ zh: "3D 打印", en: "3D Printing" }, { zh: "制造", en: "Making" }, { zh: "材料", en: "Materials" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "making", stage: "senior", status: "live", path: "engineering/making/why-3d-prints-fail/", created: "2026-12-23"
  },
  {
    slug: "why-concrete-hardens",
    title: { zh: "混凝土为什么会变硬，为什么又会开裂？", en: "Why Does Concrete Harden, and Why Does It Crack?" },
    desc: { zh: "混凝土不是晾干的，是水泥和水反应长出了新的固体，所以在水下也能变硬。动手试水灰比、养护、钢筋、收缩和碳化，看懂它为什么开裂，古罗马混凝土又为什么留到今天。", en: "Concrete doesn't dry hard. Cement reacts with water and grows a new solid, even under water. Six labs on curing, steel and cracks, and why Roman concrete lasted." },
    tags: [{ zh: "混凝土", en: "Concrete" }, { zh: "材料", en: "Materials" }, { zh: "结构工程", en: "Structural Engineering" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "materials", stage: "senior", status: "live", path: "engineering/materials/why-concrete-hardens/", created: "2026-12-24"
  },
  {
    slug: "how-trains-stay-on-track",
    title: { zh: "火车为什么不会脱轨：车轮、弯道、无缝钢轨和磁悬浮", en: "How Do Trains Stay on the Track? Wheels, Curves, Rails and Maglev" },
    desc: { zh: "火车不是靠轮缘卡在铁轨上的。车轮有一点斜，两个轮子固定在一根轴上，偏了会自己滚回来。这篇讲清火车怎么转弯、为什么会晃、什么情况会脱轨、铁轨为什么有缝隙、下面为什么铺石子，以及磁悬浮的原理。", en: "Train wheels are slightly cone-shaped, so they steer themselves. How trains turn, why they sway or derail, why tracks have gaps and rocks, and how maglev works." },
    tags: [{ zh: "铁路", en: "Railways" }, { zh: "高铁", en: "High-speed Rail" }, { zh: "磁悬浮", en: "Maglev" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "rail", stage: "senior", status: "live", path: "engineering/rail/how-trains-stay-on-track/", created: "2026-12-24"
  },
  {
    slug: "how-canal-locks-work",
    title: { zh: "船闸是怎么把船\"抬\"上去的？", en: "How Do Canal Locks Work?" },
    desc: { zh: "船闸的原理：把船关进一个水箱，从高处放水进来，船就浮着升上去，一台水泵也不用。从人字门、省水池讲到三峡船闸、巴拿马运河船闸和升船机，五个可以动手的模型。", en: "How do canal locks work? Shut a ship in a box, let water in from above, and she floats up with no pump. Diagrams, Panama, Three Gorges and five models to try." },
    tags: [{ zh: "船闸", en: "Canal Locks" }, { zh: "水利工程", en: "Water Engineering" }, { zh: "船舶", en: "Ships" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "ships", stage: "senior", status: "live", path: "engineering/ships/how-canal-locks-work/", created: "2026-12-25"
  },
  {
    slug: "why-ships-float",
    title: { zh: "轮船为什么能浮在水面上，泰坦尼克号为什么会沉", en: "Why Do Ships Float, and Why Did the Titanic Sink?" },
    desc: { zh: "轮船为什么能浮在水面上又不翻？从排水量、载重线、重心和浮心讲到自由液面与水密隔舱，再用 1912 年的调查记录解释泰坦尼克号为什么沉没。带六个可以动手的模型。", en: "Why ships float and don't tip over: displacement, load lines, centre of gravity, free surface and watertight compartments, then why the Titanic sank." },
    tags: [{ zh: "船舶", en: "Ships" }, { zh: "稳性", en: "Stability" }, { zh: "泰坦尼克号", en: "Titanic" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "ships", stage: "senior", status: "live", path: "engineering/ships/why-ships-float/", created: "2026-12-24"
  },
  {
    slug: "how-buildings-survive-earthquakes",
    title: { zh: "高楼怎么抗震？", en: "How Do Buildings Withstand Earthquakes?" },
    desc: { zh: "地震推楼，靠的是楼自己的重量。高楼怕慢晃，矮楼怕快晃；规范先保人命，允许楼受损。用真实地震记录试反应谱、底层空旷、隔震垫和台北 101 的阻尼器，并列出官方避震建议。", en: "Shaking pushes a building through its own weight. See why height matters, why codes allow damage, and what base isolation and the Taipei 101 damper really do." },
    tags: [{ zh: "抗震", en: "Earthquake Engineering" }, { zh: "结构工程", en: "Structural Engineering" }, { zh: "振动", en: "Vibration" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "structures", stage: "senior", status: "live", path: "engineering/structures/how-buildings-survive-earthquakes/", created: "2026-12-24"
  },
  {
    slug: "why-bridges-stand",
    title: { zh: "桥为什么不塌", en: "Why Bridges Stand" },
    desc: { zh: "一根钢梁自己都会弯，几万吨的桥怎么把重量送到地上？这篇从节点上的力平衡讲起：桁架里每根杆是拉还是压，梁为什么做成工字形，细长的柱子为什么是被压弯而不是被压碎，拱和悬索怎样让材料只受压或只受拉，桥为什么不能简单放大一倍，人群和风怎样让桥晃起来，以及安全系数和金属疲劳。九个可以动手的模型，最后是最长跨度、健康监测和近年垮塌调查的前沿。", en: "A steel beam sags under its own weight, so how does a bridge of tens of thousands of tonnes carry its load down to the ground? This essay starts from the balance of forces at a single joint: which truss members pull and which push, why beams are I-shaped, why slender columns fail by bending rather than crushing, how arches and cables keep their material only in compression or only in tension, why a bridge cannot simply be scaled up, how crowds and wind set bridges swaying, and what safety factors and metal fatigue mean. Nine hands-on models, ending with the frontier: record spans, health monitoring and recent collapse investigations." },
    tags: [{ zh: "结构力学", en: "Structural Mechanics" }, { zh: "桥梁", en: "Bridges" }, { zh: "材料与强度", en: "Strength of Materials" }, { zh: "工程安全", en: "Engineering Safety" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "structures", stage: "senior", status: "live", path: "engineering/structures/why-bridges-stand/", created: "2026-12-02"
  },
  {
    slug: "why-the-tower-of-pisa-leans",
    title: { zh: "比萨斜塔为什么是斜的，却不倒？", en: "Why Does the Leaning Tower of Pisa Lean, and Why Hasn't It Fallen?" },
    desc: { zh: "比萨斜塔为什么会斜，又为什么没倒？软黏土、两次停工、差点出事的 1995 年，以及从高的一侧掏土的办法。哪些是量出来的，哪些是解释，哪些是传说。五个可以动手的模型。", en: "Why the Tower of Pisa leans and why it hasn't fallen: soft clay, two long pauses, a close call in 1995 and soil taken from under the high side." },
    tags: [{ zh: "建筑", en: "Architecture" }, { zh: "地基", en: "Foundations" }, { zh: "土力学", en: "Soil Mechanics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "structures", stage: "senior", status: "live", path: "engineering/structures/why-the-tower-of-pisa-leans/", created: "2026-12-24"
  },
  {
    slug: "how-tunnels-are-built-underwater",
    title: { zh: "海底隧道是怎么建的，水为什么不灌进来", en: "How Are Underwater Tunnels Built, and Why Don't They Flood?" },
    desc: { zh: "海底隧道大多不在水里，而在海床下面的岩石和泥土里。这篇讲清三种建法：钻爆、盾构机、沉管，盾构机的工作原理，管子在水下怎么接得不漏，隧道里的水怎么排，附五个可以动手的模型。", en: "Most underwater tunnels run through the ground below the sea. How they are blasted, bored or sunk, how joints are sealed, and where leaks go, with five models." },
    tags: [{ zh: "隧道", en: "Tunnels" }, { zh: "土木工程", en: "Civil Engineering" }, { zh: "盾构机", en: "Tunnel Boring Machines" }, { zh: "长文", en: "Long-form Essay" }],
    category: "engineering", subtopic: "tunnels", stage: "senior", status: "live", path: "engineering/tunnels/how-tunnels-are-built-underwater/", created: "2026-12-24"
  },
  {
    slug: "how-bread-rises",
    title: { zh: "面团是怎么变成面包和馒头的", en: "How Dough Becomes Bread" },
    desc: { zh: "面团为什么会发起来，又为什么有时发不起来？从面筋、含水量、酵母和温度讲到老面、进炉膨胀、蒸和烤的差别，最后给出一套查失败原因的办法。", en: "Yeast makes gas and gluten holds it. How bread rises, why dough sometimes won't, what hydration and sourdough do, and how to find out why a loaf failed." },
    tags: [{ zh: "烘焙", en: "Baking" }, { zh: "食品科学", en: "Food Science" }, { zh: "面包", en: "Bread" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "cooking", stage: "senior", status: "live", path: "food/cooking/how-bread-rises/", created: "2026-12-23"
  },
  {
    slug: "how-cheese-is-made",
    title: { zh: "奶酪是怎么做的，为什么有的会拉丝", en: "How Is Cheese Made, and Why Does It Melt?" },
    desc: { zh: "奶酪是怎么做的：用酸或凝乳酶让牛奶凝住，再排掉乳清。为什么马苏里拉会拉丝，印度奶豆腐和哈罗米煎不化，瑞士奶酪的洞从哪里来，附可动手的模型。", en: "Cheese is milk set by acid or rennet and drained of its whey. Why mozzarella stretches, why paneer and halloumi won't melt, and where Swiss holes come from." },
    tags: [{ zh: "食品科学", en: "Food Science" }, { zh: "奶酪", en: "Cheese" }, { zh: "蛋白质", en: "Proteins" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "cooking", stage: "senior", status: "live", path: "food/cooking/how-cheese-is-made/", created: "2026-12-24"
  },
  {
    slug: "why-browning-tastes-good",
    title: { zh: "为什么煎过烤过的更香", en: "Why Browned Food Tastes Better" },
    desc: { zh: "同一块肉，水煮和油煎为什么是两种味道？这篇从美拉德反应和焦糖化讲起：为什么有水的地方过不了 100 °C，表面必须先干才开始上色，温度每升十度快多少，小苏打为什么让洋葱更快变棕，香味分子从哪来、为什么火太大反而没那么香，“锁住肉汁”为什么是错的、先煎还是后煎，爆炒里的锅气怎么来的，丙烯酰胺和焦煳的风险，最后是前沿和让任何东西更香的四个旋钮。", en: "Why do boiled meat and seared meat taste like two completely different foods? Starting from Maillard browning and caramelisation: why liquid water pins the surface at 100 °C, why the surface must dry before it browns, how much faster browning runs for every ten degrees, why baking soda speeds up caramelising onions, where the aroma molecules come from and why too much heat makes them sparser, why \"searing seals in juices\" is wrong and whether to sear first or last, how wok hei happens in fractions of a second, acrylamide and charring risks, and finally the frontier and four knobs to brown anything better." },
    tags: [{ zh: "烹饪", en: "Cooking" }, { zh: "美拉德反应", en: "Maillard Reaction" }, { zh: "食品化学", en: "Food Chemistry" }, { zh: "物理", en: "Physics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "cooking", stage: "senior", status: "live", path: "food/cooking/why-browning-tastes-good/", created: "2026-12-10"
  },
  {
    slug: "why-chocolate-turns-white",
    title: { zh: "巧克力为什么会变白", en: "Why Does Chocolate Turn White?" },
    desc: { zh: "巧克力变白是发霉吗？常见的是油霜或糖霜，但光看外表不能排除发霉。从可可脂的六种晶型讲到调温、清脆的一声“啪”、水为什么让巧克力结块，以及怎么存放。配五个可以动手的模型。", en: "The white coating is often fat or sugar that has moved, but looks alone cannot rule out mould. How tempering works, why water ruins it, how to store it." },
    tags: [{ zh: "巧克力", en: "Chocolate" }, { zh: "结晶", en: "Crystallisation" }, { zh: "食品科学", en: "Food Science" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "cooking", stage: "senior", status: "live", path: "food/cooking/why-chocolate-turns-white/", created: "2026-12-24"
  },
  {
    slug: "why-cooking-times-vary",
    title: { zh: "一块肉要煮多久", en: "How Long Food Takes to Cook" },
    desc: { zh: "厚一倍的肉，为什么要煮四倍的时间？这篇从热怎样一层层传进食物讲起：水、蒸汽、烤箱和锅为什么快慢不同，扩散时间为什么和厚度的平方成正比，鸡蛋和肉里的蛋白质在几度凝固，胶原为什么要炖几个小时，低温慢煮怎样把温度和时间拆开，离火以后为什么还在熟，高原和高压锅改的是哪个数，微波是不是从里面加热，杀菌为什么是温度乘时间。六个可以动手的模型，最后是前沿和一套给新食材估时间的办法。", en: "Why does a piece of meat twice as thick take four times as long? Starting from how heat works its way into food layer by layer: why water, steam, an oven and a pan differ, why the diffusion time grows with the square of the thickness, at what temperatures the proteins in eggs and meat set, why collagen needs hours of braising, how sous vide separates temperature from time, why food keeps cooking off the heat, what altitude and a pressure cooker change, whether a microwave heats from the inside, and why killing bacteria is temperature times time; six hands-on models, ending at the frontier and a way to estimate the time for a food you have never cooked." },
    tags: [{ zh: "烹饪", en: "Cooking" }, { zh: "热传导", en: "Heat Conduction" }, { zh: "食品科学", en: "Food Science" }, { zh: "物理", en: "Physics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "cooking", stage: "senior", status: "live", path: "food/cooking/why-cooking-times-vary/", created: "2026-12-10"
  },
  {
    slug: "why-jam-sets",
    title: { zh: "果冻和果酱为什么会凝固？", en: "Why Does Jam Set?" },
    desc: { zh: "果酱凝固靠的不是煮干，是水果里的果胶连成一张网，把水兜住。糖和柠檬酸各起什么作用、煮到几度算够、果酱为什么不凝固、果冻为什么入口就化、鲜菠萝为什么让果冻变成水。配五个可以动手的模型。", en: "Jam sets because pectin links into a net that traps water. What sugar and lemon do, the setting temperature, why jam stays runny, and why jello melts." },
    tags: [{ zh: "食品科学", en: "Food Science" }, { zh: "果酱", en: "Jam" }, { zh: "凝胶", en: "Gels" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "cooking", stage: "senior", status: "live", path: "food/cooking/why-jam-sets/", created: "2026-12-25"
  },
  {
    slug: "why-oil-and-water-dont-mix",
    title: { zh: "油和水为什么不相溶", en: "Why Don't Oil and Water Mix?" },
    desc: { zh: "油和水并不互相排斥，只是水分子彼此拉得更紧。从这一点出发，讲清沙拉汁为什么分层、蛋黄酱怎么做和怎么救、肥皂怎么去油，以及溢油分散剂的得失，附可动手的模型。", en: "Oil and water don't repel each other; water holds on to water more tightly. What that explains about mayonnaise, soap, butter and oil spills, with labs." },
    tags: [{ zh: "食品科学", en: "Food Science" }, { zh: "乳化", en: "Emulsions" }, { zh: "分子间作用", en: "Molecular Forces" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "cooking", stage: "senior", status: "live", path: "food/cooking/why-oil-and-water-dont-mix/", created: "2026-12-24"
  },
  {
    slug: "why-onions-make-you-cry",
    title: { zh: "切洋葱为什么会流泪，苹果切开为什么会变黄", en: "Why Do Onions Make You Cry and Apples Turn Brown?" },
    desc: { zh: "切洋葱为什么会流泪，苹果切开为什么会变黄？因为刀切破细胞，让平时分开放的东西碰了面。切洋葱不流泪的方法逐条说明谁测过、结果怎样，再讲柠檬汁、盐水哪个管用。配五个可以动手的模型。", en: "Cutting opens cells and lets an enzyme meet its raw material. How to cut onions without crying, tip by tip, and what keeps a cut apple from browning." },
    tags: [{ zh: "洋葱", en: "Onions" }, { zh: "酶", en: "Enzymes" }, { zh: "食品科学", en: "Food Science" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "cooking", stage: "senior", status: "live", path: "food/cooking/why-onions-make-you-cry/", created: "2026-12-24"
  },
  {
    slug: "why-popcorn-pops",
    title: { zh: "爆米花为什么会爆开：一粒玉米里的高压锅", en: "Why Does Popcorn Pop? A Pressure Cooker in Every Kernel" },
    desc: { zh: "爆米花的原理不是热胀冷缩，而是关在硬壳里的水变成蒸汽，约 180 °C 时把壳撑破，软掉的淀粉胀成泡沫。讲清为什么有的爆不开、太干太湿为什么不行，附可动手的模型。", en: "Popcorn pops when water sealed inside the hull turns to steam and bursts it at about 180 °C. Why some kernels never pop, and what sets the shape, with labs." },
    tags: [{ zh: "食品科学", en: "Food Science" }, { zh: "蒸汽与压力", en: "Steam and Pressure" }, { zh: "淀粉", en: "Starch" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "cooking", stage: "senior", status: "live", path: "food/cooking/why-popcorn-pops/", created: "2026-12-24"
  },
  {
    slug: "how-coffee-and-tea-extract",
    title: { zh: "咖啡和茶是怎么泡出味道的", en: "How Coffee and Tea Give Up Their Flavour" },
    desc: { zh: "同一包豆子，为什么有时酸、有时苦、有时刚好？从萃取率和浓度讲到研磨、水温、意式和冷萃，再到六大茶类、茶的涩和咖啡因，最后告诉你一杯不好喝时先调哪个。", en: "Why is the same coffee sour one day and bitter the next? Extraction yield, strength, grind, water, espresso, cold brew, tea and caffeine, explained." },
    tags: [{ zh: "咖啡", en: "Coffee" }, { zh: "茶", en: "Tea" }, { zh: "食品科学", en: "Food Science" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "drinks", stage: "senior", status: "live", path: "food/drinks/how-coffee-and-tea-extract/", created: "2026-12-24"
  },
  {
    slug: "why-soda-fizzes",
    title: { zh: "可乐为什么会冒泡？摇了为什么会喷？", en: "Why Does Soda Fizz, and Why Does It Explode When You Shake It?" },
    desc: { zh: "汽水打开以后，溶着的气比它留得住的多，所以要冒泡。摇过的可乐为什么会喷、敲罐子有没有用、可乐加曼妥思为什么会喷出来、气为什么会跑光。配五个可以动手的模型。", en: "An open soda holds more gas than it can keep. Why bubbles need a starting point, why shaken cans spray, whether tapping helps, and what Mentos do." },
    tags: [{ zh: "汽水", en: "Soda" }, { zh: "气泡", en: "Bubbles" }, { zh: "溶解", en: "Dissolving" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "drinks", stage: "senior", status: "live", path: "food/drinks/why-soda-fizzes/", created: "2026-12-25"
  },
  {
    slug: "why-spicy-is-not-a-taste",
    title: { zh: "辣为什么不是一种味道", en: "Why Spicy Is Not a Taste" },
    desc: { zh: "辣不是味道，是辣椒素骗了嘴里感觉烫的神经。从辣椒素、史高维尔辣度单位讲到花椒的麻、喝牛奶管不管用、能不能越吃越能吃，以及吃辣对身体好不好。", en: "Spicy is not a taste: capsaicin tricks nerves that sense heat. What Scoville units measure, whether milk helps, and if tolerance can be built." },
    tags: [{ zh: "风味", en: "Flavor" }, { zh: "食品科学", en: "Food Science" }, { zh: "感觉", en: "Senses" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "flavor", stage: "senior", status: "live", path: "food/flavor/why-spicy-is-not-a-taste/", created: "2026-12-23"
  },
  {
    slug: "why-food-goes-bad",
    title: { zh: "食物为什么会变质，保质期说的又是什么", en: "Why Does Food Spoil? Best Before vs Use By, and What a Fridge Really Does" },
    desc: { zh: "冰箱没有杀菌，只是把细菌按了慢放。这篇讲清腐败和食物中毒是两件事、温度怎么决定细菌长多快、盐糖酸和干燥在拦什么、冷冻停住了什么，以及各国的保质期和「此日期前食用」分别是什么意思，带四个可以拖动的模型。", en: "A fridge kills nothing; it only slows microbes down. Spoilage versus food poisoning, how temperature sets growth rate, what salt, sugar, acid and drying take away, what freezing pauses, and what best before and use by mean in the UK, EU, US and China. Four models you can drag." },
    tags: [{ zh: "食品安全", en: "Food safety" }, { zh: "保存", en: "Food preservation" }, { zh: "微生物", en: "Microbes" }, { zh: "长文", en: "Long-form Essay" }],
    category: "food", subtopic: "keeping", stage: "senior", status: "live", path: "food/keeping/why-food-goes-bad/", created: "2026-12-24"
  },
  {
    slug: "how-cancer-starts",
    title: { zh: "癌症是怎么开始的", en: "How Cancer Starts" },
    desc: { zh: "癌症是怎么开始的？为什么老了才容易得？运气、遗传和环境各占多少，筛查的好处和坏处有多大，治疗为什么会复发——用五个可以动手的模型讲清楚，数字都注明来源和年份。", en: "How cancer starts, why it becomes commoner with age, how much is chance and how much is preventable, what screening gains and costs in absolute numbers, and why treatment relapses — with five hands-on models and dated sources." },
    tags: [{ zh: "健康", en: "Health" }, { zh: "身体", en: "The Body" }, { zh: "癌症", en: "Cancer" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "body", stage: "senior", status: "live", path: "health/body/how-cancer-starts/", created: "2026-12-24"
  },
  {
    slug: "how-digestion-works",
    title: { zh: "食物是怎么消化的：从一口饭到血里要走多久", en: "How Does Digestion Work? The Stages, and How Long Each One Takes" },
    desc: { zh: "一口饭在胃里停几小时，在小肠和大肠里各走多久？用图和四个模型讲清消化的全过程：胃酸、胆汁、小肠面积、吸收糖的泵、收回水分、肠道细菌，以及“宿便”“排毒”站不站得住。", en: "How digestion works, stage by stage: how long food stays in the stomach and gut, what acid, bile and enzymes do, and whether \"detox\" claims hold up. Four models." },
    tags: [{ zh: "消化系统", en: "Digestive System" }, { zh: "人体", en: "Human Body" }, { zh: "生理学", en: "Physiology" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "body", stage: "senior", status: "live", path: "health/body/how-digestion-works/", created: "2026-12-24"
  },
  {
    slug: "how-kidneys-clean-blood",
    title: { zh: "肾脏是怎么工作的：先全倒掉，再捡回来", en: "How Do Kidneys Work? The Nephron, Step by Step" },
    desc: { zh: "肾脏一天滤出约 180 升液体，再把 99% 捡回来。讲清肾单位怎样过滤、重吸收、省水、管血压，肾病为什么常常没感觉，透析替代了什么，哪些伤肾和养肾的说法有根据，带六个模型。", en: "Kidneys filter about 180 litres a day and take 99% back. How the nephron works, why kidney disease is often silent, and which kidney claims hold up. Six models." },
    tags: [{ zh: "肾脏", en: "Kidneys" }, { zh: "人体生理", en: "Physiology" }, { zh: "慢性肾病", en: "Chronic Kidney Disease" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "body", stage: "senior", status: "live", path: "health/body/how-kidneys-clean-blood/", created: "2026-12-24"
  },
  {
    slug: "how-the-immune-system-decides",
    title: { zh: "免疫系统怎么分清敌我", en: "How the Immune System Works: Telling Friend from Foe" },
    desc: { zh: "身体从没见过的病毒，免疫系统凭什么认得出来？从随机造受体、胸腺筛选、克隆扩增，讲到抗体越打越准、发炎发烧、过敏和自身免疫，最后读懂血常规里的白细胞。", en: "How does the immune system recognise a virus it has never met? Random receptors, clonal selection, fever, allergies, autoimmunity and blood counts explained." },
    tags: [{ zh: "免疫学", en: "Immunology" }, { zh: "过敏与自身免疫", en: "Allergy & Autoimmunity" }, { zh: "健康", en: "Health" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "body", stage: "senior", status: "live", path: "health/body/how-the-immune-system-decides/", created: "2026-12-23"
  },
  {
    slug: "what-blood-pressure-means",
    title: { zh: "高压和低压是什么意思：血压的两个数字", en: "What Do Blood Pressure Numbers Mean? Systolic and Diastolic Explained" },
    desc: { zh: "高压和低压是同一条压力波的顶和底。讲清血压为什么会高、血管怎么变硬和堵住、多少算高、降压的好处和坏处，以及什么会让家里的读数不准，带五个可以拖动的模型。", en: "What systolic and diastolic mean, what counts as high in the US, Europe and China, why arteries stiffen and clog, and what throws off a home reading. Five models." },
    tags: [{ zh: "血压", en: "Blood pressure" }, { zh: "血管", en: "Arteries" }, { zh: "临床试验", en: "Clinical trials" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "body", stage: "senior", status: "live", path: "health/body/what-blood-pressure-means/", created: "2026-12-24"
  },
  {
    slug: "what-exercise-changes",
    title: { zh: "运动到底改变了身体什么", en: "What Exercise Changes in the Body" },
    desc: { zh: "同样是累，为什么有的练法让人变强，有的只是累？从肌肉补充能量的三条路、最大摄氧量那条供氧链、训练后先来的疲劳和后到的适应讲起，再看耐力和力量各自改了身体的哪一部分、强度分区从哪来、停练后掉得多快、运动量和寿命的剂量曲线为什么要打折看、运动为什么减不了多少体重。六个可以动手的模型，一份哪些说法站住了的账本，最后是前沿和怎样读自己的训练计划。", en: "Why do some kinds of tiring training make you stronger while others only make you tired? Starting from the three ways muscle refuels, the oxygen chain behind VO2max, and the fatigue that comes first and the adaptation that comes later, then what endurance and strength training each change, where intensity zones come from, how fast fitness fades, why the dose curve of exercise and lifespan has to be discounted, and why exercise takes off so little weight. Six hands-on models, a ledger of which claims held up, then the frontier and how to read your own training plan." },
    tags: [{ zh: "运动生理", en: "Exercise Physiology" }, { zh: "训练", en: "Training" }, { zh: "健康", en: "Health" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "body", stage: "senior", status: "live", path: "health/body/what-exercise-changes/", created: "2026-12-10"
  },
  {
    slug: "what-sleep-does",
    title: { zh: "睡眠的几个阶段：深度睡眠和快速眼动睡眠各在做什么", en: "Stages of Sleep: What Deep Sleep and REM Do" },
    desc: { zh: "睡眠分哪几个阶段，深度睡眠和快速眼动睡眠各在做什么？用真实的整夜记录看周期是不是 90 分钟、手表准不准、少睡两周会怎样，以及哪些说法还在争论。", en: "Stages of sleep explained with real overnight recordings: what deep sleep and REM do, how long a cycle lasts, how accurate trackers are, what short nights cost." },
    tags: [{ zh: "睡眠", en: "Sleep" }, { zh: "健康", en: "Health" }, { zh: "脑电波", en: "Brain Waves" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "body", stage: "senior", status: "live", path: "health/body/what-sleep-does/", created: "2026-12-23"
  },
  {
    slug: "why-hair-turns-grey",
    title: { zh: "头发为什么会变白？能不能变回去", en: "Why Does Hair Turn Grey, and Can It Turn Back?" },
    desc: { zh: "白头发的原因是什么，为什么一根一根地白？白头发会越拔越多吗，压力大真的会白头吗，一夜白头是真的吗，头发变白还会变黑吗？从一根头发怎样上色讲起，分清哪些是在小鼠身上看到的，哪些在人身上量过。五个可以动手的模型。", en: "Why does hair turn gray with age, one strand at a time? Does stress do it, can it happen overnight, and can grey hair turn dark again? Mice, people, legends." },
    tags: [{ zh: "健康", en: "Health" }, { zh: "人体", en: "Human Body" }, { zh: "细胞", en: "Cells" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "body", stage: "senior", status: "live", path: "health/body/why-hair-turns-grey/", created: "2026-12-25"
  },
  {
    slug: "why-teeth-decay",
    title: { zh: "蛀牙是怎么形成的：糖、酸和一直在修补的牙", en: "What Causes Cavities? How Teeth Dissolve and Repair Themselves" },
    desc: { zh: "蛀牙是细菌把糖变成酸、酸把牙溶掉，唾液又来不及补回的结果。讲清吃糖后一小时发生什么、次数和总量哪个要紧、氟的好处和争议，以及各种防蛀办法的证据有多硬，带五个模型。", en: "Bacteria turn sugar into acid, acid dissolves the tooth, and saliva can't always keep up. How often or how much, what fluoride does, and how solid the evidence is." },
    tags: [{ zh: "牙齿", en: "Teeth" }, { zh: "糖", en: "Sugar" }, { zh: "氟", en: "Fluoride" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "body", stage: "senior", status: "live", path: "health/body/why-teeth-decay/", created: "2026-12-24"
  },
  {
    slug: "why-we-age",
    title: { zh: "人为什么会变老", en: "Why We Age" },
    desc: { zh: "身体每天都在修自己，为什么修着修着就修不动了？从成年后死亡率每八年翻一倍的冈珀茨曲线讲起，沿着演化上的“选择阴影”和拮抗多效性、把生物当成冗余机器的可靠性理论、端粒与细胞衰老、少吃能不能延寿、预期寿命和最长寿命为什么分开走，直到健康寿命与衰老前沿。", en: "The body repairs itself every day—so why does the repair eventually fall behind? Starting from the Gompertz curve where adult mortality doubles every eight years, through the evolutionary selection shadow and antagonistic pleiotropy, reliability theory of redundant machines, telomeres and cellular senescence, caloric restriction across species, why life expectancy rose while maximum lifespan barely moved, healthspan vs lifespan, and the frontier of ageing research." },
    tags: [{ zh: "衰老生物学", en: "Biology of Ageing" }, { zh: "演化生物学", en: "Evolutionary Biology" }, { zh: "健康", en: "Health" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "body", stage: "senior", status: "live", path: "health/body/why-we-age/", created: "2026-12-10"
  },
  {
    slug: "why-weight-is-hard-to-lose",
    title: { zh: "体重为什么难减", en: "Why Weight Is Hard to Lose" },
    desc: { zh: "少吃 500 大卡，为什么体重不会一直往下掉？从能量守恒在人身上怎么记账讲起，看“7700 大卡一公斤”错在哪、身体怎样省着用、食欲怎样反推、设定点和沉降点之争、低脂和低碳的随机试验、超加工食品的病房试验、运动对体重和对健康的不同分量，以及 GLP-1 类药物改的是哪个环节、停药以后会怎样。五个可以动手的模型，一份哪些说法站住了的账本，最后是前沿和怎样读一条减肥建议。", en: "Eat 500 kcal a day less and your weight does not keep falling. Why not? Starting from how energy balance is kept in a human body, the essay looks at what is wrong with \"7,700 kcal per kilogram\", how the body economises, how appetite pushes back, the set point and settling point debate, the low-fat versus low-carb trials, the ward trial of ultra-processed food, why exercise weighs less for weight than for health, and which part of the loop GLP-1 drugs change and what happens when they stop. Five hands-on models, a ledger of which claims held up, then the frontier and how to read a piece of weight-loss advice." },
    tags: [{ zh: "体重", en: "Body Weight" }, { zh: "营养", en: "Nutrition" }, { zh: "健康", en: "Health" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "body", stage: "senior", status: "live", path: "health/body/why-weight-is-hard-to-lose/", created: "2026-12-10"
  },
  {
    slug: "how-to-read-a-medical-study",
    title: { zh: "一条健康新闻该信几分", en: "How to Read a Medical Study" },
    desc: { zh: "“研究发现 X 降低 30% 风险”，这句话可能来自几个病例、几十万人的随访，或者一项随机试验；可能是从 5% 降到 3.5%，也可能是从千分之一降到千分之零点七；可能测的是死亡，也可能只是一个化验指标。这篇从研究设计讲起，看健康用户和反向因果怎样骗过观察研究，相对风险怎样变成需治人数，替代终点和五年生存率为什么会误导，置信区间、亚组和荟萃分析怎么读，抽屉里没发表的试验和新闻稿怎样放大结论，六个可以动手的模型，再看哪些医学结论被推翻了、前沿在哪，最后是读一条健康新闻时要问的七个问题。", en: "“Study finds X cuts the risk by 30%” may come from a few case reports, from hundreds of thousands of people followed for years, or from a randomised trial; it may mean a fall from 5% to 3.5% or from one in a thousand to 0.7 in a thousand; it may count deaths or only a lab value. Starting from study designs, this essay shows how healthy users and reverse causation fool observational studies, how a relative risk becomes a number needed to treat, why surrogate endpoints and five-year survival mislead, how to read confidence intervals, subgroups and meta-analyses, and how unpublished trials and press releases inflate a finding, with six hands-on models; then which medical findings were overturned, the frontier, and seven questions to ask of any health story." },
    tags: [{ zh: "循证医学", en: "Evidence-Based Medicine" }, { zh: "流行病学", en: "Epidemiology" }, { zh: "临床试验", en: "Clinical Trials" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "evidence", stage: "senior", status: "live", path: "health/evidence/how-to-read-a-medical-study/", created: "2026-12-10"
  },
  {
    slug: "why-people-are-taller-than-before",
    title: { zh: "现在的人为什么比以前高？", en: "Why Are People Taller Than in the Past?" },
    desc: { zh: "一百年里，很多国家的人平均高了十厘米上下，基因却来不及变这么多。身高是遗传的，这话为什么也没错？是吃得好还是病得少？荷兰人为什么高，古人的“八尺”是多高，为什么有的地方又变矮了？配六个可以动手的模型。", en: "Why are people taller now than 100 years ago if height is genetic? Food, childhood illness, why the Dutch are so tall, and why some places got shorter again." },
    tags: [{ zh: "身高", en: "Height" }, { zh: "遗传率", en: "Heritability" }, { zh: "生活水平", en: "Living Standards" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "evidence", stage: "senior", status: "live", path: "health/evidence/why-people-are-taller-than-before/", created: "2026-12-25"
  },
  {
    slug: "how-drugs-work",
    title: { zh: "药是怎么起作用的", en: "How Drugs Work" },
    desc: { zh: "一粒几毫克的药，怎么知道该去身体的哪里、做什么？从靶点、占位曲线、激动与拮抗、选择性与副作用，到口服吸收与首过效应、肝酶相互作用（西柚汁与前药）、抗生素为什么对病毒没用、安慰剂与回归均值、三期临床试验与淘汰率账本，最后是前沿和怎样读一张药品说明书。", en: "How does a pill weighing a few milligrams know where to go in the body and what to do? From targets, occupancy curves, agonism and antagonism, selectivity and side effects, to oral absorption and first-pass metabolism, liver enzyme interactions (grapefruit juice and prodrugs), why antibiotics do not touch viruses, placebo and regression to the mean, Phase I–III trials and the attrition ledger, the 2026 frontier, and how to read a drug label." },
    tags: [{ zh: "药理学", en: "Pharmacology" }, { zh: "医学", en: "Medicine" }, { zh: "健康", en: "Health" }, { zh: "长文", en: "Long-form Essay" }],
    category: "health", subtopic: "medicine", stage: "senior", status: "live", path: "health/medicine/how-drugs-work/", created: "2026-12-10"
  },
  {
    slug: "how-money-changed-shape",
    title: { zh: "货币的起源：从贝壳、金本位到今天的钱", en: "The History of Money: From Barter Myth to Gold Standard to Bank Money" },
    desc: { zh: "货币真是从以物易物来的吗？贝壳、铸币、交子、白银、金本位、银行存款，每换一次形态都是被什么逼的？用五个可以动手的模型，对照史料和检测数据讲清楚。", en: "Did barter really come first? How shells, coins, paper notes, silver, gold and bank records each became money, and what broke them, in five hands-on models." },
    tags: [{ zh: "货币史", en: "history of money" }, { zh: "铸币", en: "coins" }, { zh: "交子", en: "paper money" }, { zh: "白银", en: "silver" }, { zh: "金本位", en: "gold standard" }, { zh: "数字货币", en: "digital currency" }],
    category: "history", subtopic: "economy", stage: "senior", status: "live", path: "history/economy/how-money-changed-shape/", created: "2026-12-24"
  },
  {
    slug: "what-caused-the-great-depression",
    title: { zh: "1929 年大萧条的原因：银行、黄金和物价", en: "What Caused the Great Depression? Bank Runs, Gold and Falling Prices" },
    desc: { zh: "1929 年股市崩盘只是开头。银行成批倒闭、钱变少、物价下跌，金本位又把麻烦传到全世界，才把一次衰退变成十年的失业。六个可以动手的模型，逐个检验几种主要解释和它们的反对意见，并看中国的银本位和各国离开黄金的先后。", en: "The 1929 crash alone did not cause the Great Depression. How bank failures, falling prices and the gold standard deepened it, and who disagrees." },
    tags: [{ zh: "经济史", en: "Economic History" }, { zh: "大萧条", en: "Great Depression" }, { zh: "金融危机", en: "Financial Crises" }, { zh: "长文", en: "Long-form Essay" }],
    category: "history", subtopic: "economy", stage: "senior", status: "live", path: "history/economy/what-caused-the-great-depression/", created: "2026-12-23"
  },
  {
    slug: "what-the-black-death-changed",
    title: { zh: "黑死病是怎么传播、怎么结束的，改变了欧洲什么", en: "The Black Death: How It Spread, How It Ended and What It Changed" },
    desc: { zh: "黑死病死了多少人，怎么传开，怎么结束，是不是它终结了封建制度？用六个可以动手的模型，对照古 DNA、工资记录和各国档案，把定论和争论分开讲。", en: "How many people died in the Black Death, how it spread, how it ended, and whether it ended feudalism: six hands-on models set against DNA and wage records." },
    tags: [{ zh: "黑死病", en: "Black Death" }, { zh: "鼠疫", en: "plague" }, { zh: "中世纪", en: "Middle Ages" }, { zh: "劳工法", en: "Statute of Labourers" }, { zh: "农奴制", en: "serfdom" }, { zh: "古 DNA", en: "ancient DNA" }],
    category: "history", subtopic: "economy", stage: "senior", status: "live", path: "history/economy/what-the-black-death-changed/", created: "2026-12-23"
  },
  {
    slug: "what-the-columbian-exchange-changed",
    title: { zh: "哥伦布大交换：1492 年以后，作物和疾病怎样改变了世界", en: "What Was the Columbian Exchange? Crops, Diseases and People After 1492" },
    desc: { zh: "哥伦布大交换是什么，哪些作物、动物和疾病过了海？美洲原住民死了多少人，为什么数字差这么多，奴隶贸易、土豆和玉米又改变了什么？三个可以动手的模型。", en: "The Columbian Exchange explained: which foods, animals and diseases crossed the Atlantic after 1492, how many Indigenous people died, and what potatoes changed." },
    tags: [{ zh: "哥伦布大交换", en: "Columbian Exchange" }, { zh: "地理大发现", en: "Age of Exploration" }, { zh: "美洲原住民", en: "Indigenous Americas" }, { zh: "大西洋奴隶贸易", en: "Atlantic slave trade" }, { zh: "土豆", en: "potato" }, { zh: "玉米", en: "maize" }],
    category: "history", subtopic: "economy", stage: "senior", status: "live", path: "history/economy/what-the-columbian-exchange-changed/", created: "2026-12-24"
  },
  {
    slug: "why-farming-began",
    title: { zh: "新石器革命：人类为什么开始种地", en: "The Neolithic Revolution: Why Did Humans Start Farming?" },
    desc: { zh: "人类为什么开始种地，农业是怎么起源的，水稻起源于哪里？用五个可以动手的模型，把气候、人口、宴会等几种解释和谷粒、骨头、古 DNA 的证据放在一起看。", en: "Why did humans start farming, and was agriculture a mistake? Five hands-on models test the causes of the Neolithic Revolution against seeds, bones and DNA." },
    tags: [{ zh: "新石器革命", en: "Neolithic Revolution" }, { zh: "农业起源", en: "origins of agriculture" }, { zh: "驯化", en: "domestication" }, { zh: "水稻", en: "rice" }, { zh: "考古", en: "archaeology" }, { zh: "古 DNA", en: "ancient DNA" }],
    category: "history", subtopic: "economy", stage: "senior", status: "live", path: "history/economy/why-farming-began/", created: "2026-12-23"
  },
  {
    slug: "why-the-industrial-revolution-started-in-britain",
    title: { zh: "工业革命为什么先在英国发生", en: "Why the Industrial Revolution Began in Britain" },
    desc: { zh: "一千多年里，多出来的粮食几乎都变成了更多的人，普通人的收入原地不动；1760 年以后的英国第一次走出了这个循环。为什么是英国，为什么是那时？这篇文章从马尔萨斯陷阱和大分流的数据讲起，依次摆出几种主要解释：Allen 的高工资与廉价煤，North、Weingast 以及 Acemoglu、Robinson 的制度，Mokyr 的工业启蒙，Pomeranz 的煤与殖民地，Clark 的《告别施舍》，再拿江南做对照；然后看蒸汽机的效率怎样一点点磨出来、起步为什么那么慢、工人的日子是变好还是变坏，以及每种解释各自解释不了什么。四个可以动手的模型，七张示意图。", en: "For more than a thousand years, extra food mostly turned into extra people and ordinary incomes stayed where they were; after 1760 Britain became the first place to break out of that loop. Why Britain, and why then? Starting from the Malthusian trap and the data on the Great Divergence, this essay sets out the main explanations in turn: Allen's high wages and cheap coal, the institutions of North and Weingast and of Acemoglu and Robinson, Mokyr's Industrial Enlightenment, Pomeranz's coal and colonies, and Clark's A Farewell to Alms, with the Yangzi delta as the comparison. Then it looks at how the steam engine's efficiency was ground out step by step, why the take-off was so slow, whether workers' lives got better or worse, and what each explanation cannot explain. Four hands-on models and seven diagrams." },
    tags: [{ zh: "工业革命", en: "Industrial Revolution" }, { zh: "经济史", en: "Economic History" }, { zh: "大分流", en: "Great Divergence" }, { zh: "蒸汽机", en: "Steam Engine" }, { zh: "长文", en: "Long-form Essay" }],
    category: "history", subtopic: "economy", stage: "senior", status: "live", path: "history/economy/why-the-industrial-revolution-started-in-britain/", created: "2026-12-10"
  },
  {
    slug: "how-carbon-dating-works",
    title: { zh: "碳 14 测年法的原理：能测多老，误差有多大", en: "How Does Carbon Dating Work, and How Accurate Is It?" },
    desc: { zh: "碳 14 测年数的是死后还剩多少碳 14。最多测到约五万年，测不了恐龙、石头和金属；算出的年份要用树轮校准，常常给出好几段。配五个能动手的模型，讲清误差、污染、海鲜效应、裹尸布和夏商周断代。", en: "Carbon dating measures how much carbon-14 is left since something died. How far back it goes, how accurate it is, and why it cannot date dinosaurs or rocks." },
    tags: [{ zh: "碳 14", en: "Radiocarbon" }, { zh: "断代", en: "Dating methods" }, { zh: "考古", en: "Archaeology" }, { zh: "长文", en: "Long-form Essay" }],
    category: "history", subtopic: "evidence", stage: "senior", status: "live", path: "history/evidence/how-carbon-dating-works/", created: "2026-12-24"
  },
  {
    slug: "how-the-keju-selected-officials",
    title: { zh: "科举制度：考试流程、录取率和谁考得上", en: "The Chinese Imperial Examination (Keju): How It Worked and Who Passed" },
    desc: { zh: "科举一共要考几级？秀才、举人、贡士、进士各是什么？录取率到底是百分之几？讲清每个数字的分母，再看糊名誊录、分省名额、八股文、作弊、花费，以及寒门究竟上去了多少。五个可以动手的模型，十张示意图。", en: "How China's imperial examination worked, stage by stage: who could sit it, real pass rates and what they count, cheating, the eight-legged essay, and who rose." },
    tags: [{ zh: "中国历史", en: "Chinese History" }, { zh: "科举", en: "Imperial Examination" }, { zh: "社会流动", en: "Social Mobility" }, { zh: "长文", en: "Long-form Essay" }],
    category: "history", subtopic: "states", stage: "senior", status: "live", path: "history/states/how-the-keju-selected-officials/", created: "2026-12-23"
  },
  {
    slug: "what-caused-the-french-revolution",
    title: { zh: "法国大革命的原因：债务、面包和一张选票", en: "What Caused the French Revolution? Debt, Bread and How Votes Were Counted" },
    desc: { zh: "国王缺钱，加不了税，只好召开停了 175 年的三级会议；同一个春天，面包贵到顶点；而会议卡在怎么数票上。六个可以动手的模型，带你走过债务、面包账、投票规则和大恐慌，再听几派史学家各自怎么说。", en: "What caused the French Revolution of 1789? War debt, dear bread and a quarrel over how to count votes, with six hands-on models and what historians dispute." },
    tags: [{ zh: "法国大革命", en: "French Revolution" }, { zh: "国家兴衰", en: "Rise and Fall of States" }, { zh: "三级会议", en: "Estates-General" }, { zh: "长文", en: "Long-form Essay" }],
    category: "history", subtopic: "states", stage: "senior", status: "live", path: "history/states/what-caused-the-french-revolution/", created: "2026-12-24"
  },
  {
    slug: "why-dynasties-cycle",
    title: { zh: "王朝为什么兴衰：“周期”是真的吗", en: "Why Did Chinese Dynasties Rise and Fall? Testing the Dynastic Cycle" },
    desc: { zh: "一个运转了两百年的国家，是被外面打垮的，还是自己先空了？从 64 个政权的寿命讲起，逐个检验人口与财政、土地逃税、精英过剩、复杂性、团结消退、气候瘟疫和外敌这几种解释，再认真看一遍对“王朝周期”本身的反驳。六个可以动手的模型，九张示意图。", en: "Was a two-hundred-year-old state broken from outside, or already hollow? The dynastic cycle tested against 64 regimes, money, elites, climate and war." },
    tags: [{ zh: "中国历史", en: "Chinese History" }, { zh: "国家兴衰", en: "Rise and Fall of States" }, { zh: "王朝周期", en: "Dynastic Cycle" }, { zh: "长文", en: "Long-form Essay" }],
    category: "history", subtopic: "states", stage: "senior", status: "live", path: "history/states/why-dynasties-cycle/", created: "2026-12-23"
  },
  {
    slug: "how-roman-aqueducts-worked",
    title: { zh: "古罗马水渠是怎么把水引进城的？", en: "How Did Roman Aqueducts Work?" },
    desc: { zh: "没有水泵，古罗马水渠怎么让水走五十公里？靠一条几乎看不出的下坡，而且大部分埋在地下。从加尔桥、倒虹吸、水垢讲到铅管，五个可以动手的模型。", en: "How did Roman aqueducts move water 50 km without a pump? By a slope too small to see, mostly underground. Arches, siphons, limescale and lead pipes explained." },
    tags: [{ zh: "古罗马", en: "Ancient Rome" }, { zh: "水利工程", en: "Water Engineering" }, { zh: "考古", en: "Archaeology" }, { zh: "长文", en: "Long-form Essay" }],
    category: "history", subtopic: "technology", stage: "senior", status: "live", path: "history/technology/how-roman-aqueducts-worked/", created: "2026-12-24"
  },
  {
    slug: "how-sailors-found-longitude",
    title: { zh: "没有 GPS，古代水手怎么知道自己在哪里？纬度、经度和海上的钟", en: "How Did Sailors Find Longitude? Navigating Before GPS" },
    desc: { zh: "没有 GPS，古代水手靠什么知道船在哪里？纬度看星星和太阳，经度要比较两地的时间。讲清经度奖金到底付给了谁、哈里森的表和月亮测距法各起了什么作用、1707 年沉船的传说，还有太平洋、阿拉伯和中国的航海者怎样认路，配五个能动手的模型。", en: "How did sailors navigate before GPS? Latitude came from the sky, longitude from comparing two clocks. Harrison, the Moon method and who got the prize money." },
    tags: [{ zh: "航海", en: "Navigation" }, { zh: "经度", en: "Longitude" }, { zh: "计时", en: "Timekeeping" }, { zh: "长文", en: "Long-form Essay" }],
    category: "history", subtopic: "technology", stage: "senior", status: "live", path: "history/technology/how-sailors-found-longitude/", created: "2026-12-24"
  },
  {
    slug: "how-the-pyramids-were-built",
    title: { zh: "金字塔是怎么建成的：石头、坡道和人力的账", en: "How Were the Pyramids Built? Ramps, Sledges and the Arithmetic of Labour" },
    desc: { zh: "胡夫金字塔是怎么建成的？就近采石、尼罗河运石、雪橇和坡道，加上几千到几万名轮班的工人。讲清哪些有实物和日记作证，哪些还不知道，配五个能动手的模型，自己算坡道和人数。", en: "How were the pyramids built? What a foreman’s diary, a workers’ town and wet sand tell us, what is still unknown about the ramps, and five models to try." },
    tags: [{ zh: "古埃及", en: "Ancient Egypt" }, { zh: "金字塔", en: "Pyramids" }, { zh: "考古", en: "Archaeology" }, { zh: "长文", en: "Long-form Essay" }],
    category: "history", subtopic: "technology", stage: "senior", status: "live", path: "history/technology/how-the-pyramids-were-built/", created: "2026-12-24"
  },
  {
    slug: "why-an-hour-has-sixty-minutes",
    title: { zh: "为什么一小时有 60 分钟？六十进制、巴比伦和 0 的来历", en: "Why Are There 60 Minutes in an Hour? Babylon, Base 60 and Zero" },
    desc: { zh: "为什么一小时有 60 分钟、一天有 24 小时？60 来自两河流域的计数法，24 来自古埃及的 12 加 12。讲清哪些有文物作证、哪些只是猜测，还有十二时辰与百刻、法国的十进制时间、0 是谁发明的，配五个能动手的模型。", en: "Why are there 60 minutes in an hour and 24 hours in a day? Babylon’s sixties, Egypt’s twelves, who invented zero, and why decimal time failed in France." },
    tags: [{ zh: "计时", en: "Timekeeping" }, { zh: "六十进制", en: "Base 60" }, { zh: "数字史", en: "History of Numbers" }, { zh: "长文", en: "Long-form Essay" }],
    category: "history", subtopic: "technology", stage: "senior", status: "live", path: "history/technology/why-an-hour-has-sixty-minutes/", created: "2026-12-24"
  },
  {
    slug: "why-inventions-spread-slowly",
    title: { zh: "创新扩散曲线：好发明为什么要几十年才普及", en: "The Technology Adoption Curve: Why Good Inventions Spread Slowly" },
    desc: { zh: "好发明为什么普及得这么慢？从杂交玉米、工厂电动机、集装箱到活字印刷和手机支付，一条一条讲清原因，再看 S 形扩散曲线能说明什么、不能预测什么，附六个可以动手的模型。", en: "Why do good inventions spread so slowly? Hybrid corn, factory motors, containers and mobile money, and what the technology adoption S-curve cannot predict." },
    tags: [{ zh: "技术史", en: "History of Technology" }, { zh: "创新", en: "Innovation" }, { zh: "扩散", en: "Diffusion" }, { zh: "长文", en: "Long-form Essay" }],
    category: "history", subtopic: "technology", stage: "senior", status: "live", path: "history/technology/why-inventions-spread-slowly/", created: "2026-12-24"
  },
  {
    slug: "how-a-trade-gets-done",
    title: { zh: "股票是怎么成交的：订单簿和买卖价差", en: "How the Stock Market Works: Order Books and the Bid–Ask Spread" },
    desc: { zh: "按下“买入”以后，是谁把股票卖给了你，价格又是谁定的？从两个人和一个价格讲起，动手玩订单簿、集合竞价和做市商，再看订单送去哪里、T+1 交收、2010 年闪崩和一笔小额买卖的真实成本。只讲机制，不是投资建议。", en: "Who sells you the stock when you press Buy, and who sets the price? Order books, spreads, auctions, market makers, T+1 settlement and the flash crash." },
    tags: [{ zh: "订单簿", en: "Order Book" }, { zh: "买卖价差", en: "Bid–Ask Spread" }, { zh: "做市商", en: "Market Makers" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "basics", stage: "university", status: "live", path: "investment/basics/how-a-trade-gets-done/", created: "2026-12-24"
  },
  {
    slug: "how-to-read-financial-statements",
    title: { zh: "三张财务报表是怎么连在一起的", en: "How to Read Financial Statements" },
    desc: { zh: "利润表、资产负债表、现金流量表分别怎么看，三张表怎样连在一起，为什么一家赚钱的公司账上会没钱。用一家虚构小公司的十笔交易讲清楚。", en: "How to read an income statement, balance sheet and cash flow statement, how the three connect, and why a profitable company can run out of cash." },
    tags: [{ zh: "财务报表", en: "Financial Statements" }, { zh: "会计", en: "Accounting" }, { zh: "现金流", en: "Cash Flow" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "basics", stage: "university", status: "live", path: "investment/basics/how-to-read-financial-statements/", created: "2026-12-23"
  },
  {
    slug: "index-or-active",
    title: { zh: "指数基金还是主动基金：什么都不挑的基金为什么长期排在前面", en: "Index Funds vs. Active Management: Why Choosing Nothing Beats Most Managers" },
    desc: { zh: "一只什么都不研究、只按市值买进整个市场的指数基金，为什么二十年里能排在超过九成主动基金经理的前面？这篇从指数的编制和自动调样讲起，穿过夏普的算术、费率复利拖累、正偏斜分布与少数赢家、幸存者偏差、区分运气和本事所需的几十年、ETF 申购赎回套利带、格罗斯曼–斯蒂格利茨悖论、低效市场里的三方零和，直到 2026 年 12 月的市场集中度与被动占比之争，最后给出读基金说明书时的五个问题。六个可以动手的模型，七张示意图。只讲机制与证据，不构成投资建议。", en: "Why does an index fund that researches nothing and simply buys the market by market value rank ahead of more than ninety percent of active fund managers over twenty years? Starting from how an index is built and why market-cap weighting needs almost no trading, this essay walks through Sharpe's arithmetic, fee compounding drag, return skewness and the handful of winners, survivorship bias, how many decades it takes to separate skill from luck, the ETF creation–redemption arbitrage band, the Grossman–Stiglitz paradox, three-party zero-sum games in less-efficient markets, the December 2026 debate on concentration and passive share, and five questions to ask when reading a fund prospectus. Six interactive models, seven diagrams. Mechanisms and evidence only, not investment advice." },
    tags: [{ zh: "指数基金", en: "Index Funds" }, { zh: "主动管理", en: "Active Management" }, { zh: "ETF", en: "ETF" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "basics", stage: "university", status: "live", path: "investment/basics/index-or-active/", created: "2026-12-10"
  },
  {
    slug: "what-a-stock-is-worth",
    title: { zh: "一只股票值多少钱", en: "What a Stock Is Worth" },
    desc: { zh: "同一家公司，生意几乎没变，股价一年里却能上下差三成。这篇从“一股是对未来现金的一份索取权”讲起，经过折现、戈登增长模型、市盈率和席勒市盈率、股权风险溢价、CAPM 与因子、有效市场与过度波动、主动基金为什么大多跑不赢指数，再到泡沫和 2026 年 11 月的市场集中度与 AI 投资之争。十个可以动手的模型，八张示意图；只讲道理和证据，不是投资建议。", en: "The same company, its business barely changed, can see its share price swing thirty percent in a year. Starting from “a share is a claim on future cash”, the essay works through discounting, the Gordon growth model, P/E and Shiller's CAPE, the equity risk premium, CAPM and factors, efficient markets and excess volatility, why most active funds trail the index, bubbles, and the market concentration and AI-investment debate of November 2026. Ten models you can push, eight diagrams; mechanisms and evidence only, not investment advice." },
    tags: [{ zh: "股票估值", en: "Stock Valuation" }, { zh: "现金流折现", en: "DCF" }, { zh: "市盈率", en: "P/E Ratio" }, { zh: "有效市场", en: "Efficient Markets" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "basics", stage: "university", status: "live", path: "investment/basics/what-a-stock-is-worth/", created: "2026-11-25"
  },
  {
    slug: "why-markets-go-mad",
    title: { zh: "价格可以离谱多久", en: "How Long Can a Price Stay Wrong?" },
    desc: { zh: "如果很多聪明人都看得出价格不对，它为什么还能不对好几年？从“价格 = 价值 + 差距”出发，经过理性的人也会买的泡沫、套利者为什么会先被清出场、做空与逼空、信息瀑布式的羊群、前景理论与损失厌恶、处置效应与过度交易、实验室里人人知道价值却照样出现的泡沫、价格反过来改变基本面，再按证据强弱排一遍历史上的泡沫，走到 2026 年的研究前沿。八个可以拖动的模型，九张示意图；只讲机制和证据，不判断任何资产是不是泡沫，不是投资建议。", en: "If many smart people can see a price is wrong, why can it stay wrong for years? Starting from price = value + gap, through bubbles that rational people buy, why arbitrageurs get forced out first, short selling and squeezes, herding as an information cascade, prospect theory and loss aversion, the disposition effect and overtrading, laboratory bubbles where everyone knows the value, and prices that change the fundamentals, to historical bubbles sorted by the strength of the evidence and the research frontier in 2026. Eight models you can drag, nine diagrams; mechanisms and evidence only, no verdict on whether any asset is a bubble, not investment advice." },
    tags: [{ zh: "泡沫", en: "Bubbles" }, { zh: "行为金融", en: "Behavioural Finance" }, { zh: "前景理论", en: "Prospect Theory" }, { zh: "做空", en: "Short Selling" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "basics", stage: "university", status: "live", path: "investment/basics/why-markets-go-mad/", created: "2026-12-02"
  },
  {
    slug: "a-fair-price-for-a-bet",
    title: { zh: "对未来的一个赌注，怎么可能有“公道价”", en: "How Can a Bet on the Future Have a Fair Price?" },
    desc: { zh: "没人知道一年后的股价，期权却每天有成千上万笔按差不多的价格成交。这篇从“远期价不是预测”讲起，一步步走到二叉树、几何布朗运动、布莱克–斯科尔斯公式和它的偏微分方程、希腊字母与对冲，再看它在哪里失灵：波动率微笑、肥尾、保证金与清算，最后是 2026 年 11 月的市场现状。十三个可以动手的模型，只讲数学和市场结构，不是投资建议。", en: "Nobody knows next year's share price, yet options on it trade thousands of times a day at nearly the same price. This essay starts from \"a forward price is not a forecast\" and climbs through the binomial tree, geometric Brownian motion, the Black–Scholes formula and its partial differential equation, the Greeks and hedging, then shows where it fails: the volatility smile, fat tails, margin and clearing, and the state of the market in November 2026. Thirteen hands-on models. Mathematics and market structure only; not investment advice." },
    tags: [{ zh: "期权定价", en: "Option Pricing" }, { zh: "布莱克–斯科尔斯", en: "Black–Scholes" }, { zh: "衍生品", en: "Derivatives" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "derivatives", stage: "university", status: "live", path: "investment/derivatives/a-fair-price-for-a-bet/", created: "2026-11-18"
  },
  {
    slug: "how-option-strategies-pay",
    title: { zh: "期权策略各自在赌什么", en: "What Each Option Strategy Bets On" },
    desc: { zh: "价差、跨式、铁鹰、日历、领口，券商软件里几十个名字看起来像另一门外语。这篇从“四块积木和分段折线”讲起，用布莱克–斯科尔斯模型把常见策略拆开：哪些只是同一张损益图的不同写法（合成等价），垂直价差和领口如何用上限换成本，跨式和铁鹰怎样把方向换成波动率或区间，日历价差赌的为什么是近月和远月的时间差，高胜率为什么不等于正期望，保证金怎样改变资金效率，以及除息日前的提前行权陷阱。六个可以动手的模型，八张图。只讲机制，不构成投资建议。", en: "Spreads, straddles, iron condors, calendars, collars—dozens of names in a broker's app can read like a foreign language. This essay starts from four building blocks and piecewise-linear payoffs, using Black–Scholes to unpack what each strategy actually bets on: which names are the same payoff written differently (synthetic equivalence), how vertical spreads and collars trade upside for cost, how straddles and iron condors swap direction for movement or stillness, why calendars bet on time and term structure, why high win rates do not imply positive expected value, how margin changes return on capital, and the ex-dividend early-exercise trap. Six interactive models, eight diagrams. Mechanisms only, not investment advice." },
    tags: [{ zh: "期权策略", en: "Option Strategies" }, { zh: "衍生品", en: "Derivatives" }, { zh: "期权定价", en: "Option Pricing" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "derivatives", stage: "university", status: "live", path: "investment/derivatives/how-option-strategies-pay/", created: "2026-12-10"
  },
  {
    slug: "what-the-greeks-measure",
    title: { zh: "期权的希腊字母：一张期权的价格到底对什么敏感", en: "What the Option Greeks Measure" },
    desc: { zh: "券商软件里每张期权旁边都挂着一排 Delta、Gamma、Theta、Vega、Rho。这篇从“期权价格是五个量的函数”讲起，用布莱克–斯科尔斯模型的直觉（一团对数正态的云）解释每个字母量的是什么：Delta 既是对冲比率又有点像概率，Gamma 是曲率和临近到期的刺痛，Theta 是时间的租金、和 Gamma 是一枚硬币的两面，Vega 和财报后的 IV crush，平时可以忽略的 Rho 和股息；再把备兑看涨、现金担保看跌、The Wheel、价差、跨式和铁鹰的希腊字母加起来读，最后看模型和现实差在哪里。六个可以动手的模型，八张图。只讲机制，不构成投资建议。", en: "Every option in a broker's app comes with a row of numbers: delta, gamma, theta, vega, rho. This essay starts from the idea that an option's price is a function of five inputs and uses the intuition behind Black–Scholes (a log-normal cloud of future prices) to explain what each letter measures: delta as a hedge ratio that also looks a bit like a probability, gamma as curvature and the sting near expiry, theta as the rent on time and the other side of gamma's coin, vega and the IV crush after earnings, and rho and dividends, which you can usually ignore. It then adds up the Greeks of covered calls, cash-secured puts, the Wheel, spreads, straddles and iron condors, and ends with where the model and reality part ways. Six models you can work, eight diagrams. Mechanisms only, not investment advice." },
    tags: [{ zh: "期权希腊字母", en: "Option Greeks" }, { zh: "期权定价", en: "Option Pricing" }, { zh: "衍生品", en: "Derivatives" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "derivatives", stage: "university", status: "live", path: "investment/derivatives/what-the-greeks-measure/", created: "2026-12-10"
  },
  {
    slug: "what-the-wheel-earns",
    title: { zh: "卖期权收租：The Wheel 到底赚了多少", en: "Renting Out a Stock: What the Wheel Really Earns" },
    desc: { zh: "先卖看跌期权收一笔钱，被行权就接下股票，再卖看涨期权，股票被买走就回到现金：这个循环叫 The Wheel，常被说成“把股票租出去收租”。这篇用一份 2018–2025 年 SPY 的模型回测，从一张看跌期权的到期收益讲起，经过备兑看涨与看跌的平价、按 Delta 挑行权价、一轮循环的账本、净值和权利金的差别、和持股的公平比较、六段历史与定投、规则和波动率假设、回测方法与交易成本、美式期权的提前行权，走到关于卖权指数和波动率风险溢价的研究。十个可以动手的模型，九张示意图。期权价格是模型价，不是真实报价；只讲机制，不构成投资建议。", en: "Sell a put and collect the money; if it is exercised, take the shares; sell calls on them; when the shares are called away, you are back in cash. This loop is called the Wheel and is often sold as renting out a stock. Using a model backtest on SPY from 2018 to 2025, this essay starts from what one put pays at expiry and goes through the parity between covered calls and puts, picking strikes by delta, the ledger of one cycle, equity against premium, a fair comparison with holding the stock, six historical windows and regular investing, rules and volatility assumptions, backtest method and trading costs, and early exercise of American options, to the research on put-writing indices and the volatility risk premium. Ten models you can work, nine diagrams. Option prices are model prices, not market quotes; mechanisms only, not investment advice." },
    tags: [{ zh: "期权策略", en: "Option Strategies" }, { zh: "回测", en: "Backtesting" }, { zh: "衍生品", en: "Derivatives" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "derivatives", stage: "university", status: "live", path: "investment/derivatives/what-the-wheel-earns/", created: "2026-12-09"
  },
  {
    slug: "what-volatility-is",
    title: { zh: "波动率是什么，能不能拿来交易", en: "What Volatility Is, and Whether It Can Be Traded" },
    desc: { zh: "期权价格里那个“波动率”，和后来真正发生的波动，差出来的那一块是谁赚走了？这篇从怎么量波动讲起：收盘价和最高最低价两种估计、样本短了有多不可信、平方根法则和它的边界；再看波动为什么会扎堆、尾巴为什么会变肥（GARCH）；隐含波动率和 VIX 是怎么从一排期权算出来的；隐含为什么通常高于实现（方差风险溢价），卖方平时小赚、偶尔巨亏；期限结构、VIX 期货的展期损耗、偏斜和“波动率的波动”；2018 年 2 月、2020 年 3 月和 2024 年 8 月三次波动率事件；最后是杠杆和波动拖累怎样吃掉复利。六个可以动手的模型，八张图。只讲机制，不构成投资建议。", en: "An option's price contains a \"volatility\", and the stock's later swings are another number. Who earns the gap between them? This essay starts with measuring volatility: closing prices against daily highs and lows, how unreliable a short sample is, and the square-root-of-time rule and where it breaks. It then looks at why volatility clusters and why that fattens the tails (GARCH); how implied volatility and the VIX are computed from a strip of options; why implied volatility usually sits above the volatility that follows (the variance risk premium), so that sellers make small gains most months and occasionally lose big; the term structure, the roll cost of VIX futures, skew and the volatility of volatility; three volatility events, in February 2018, March 2020 and August 2024; and how leverage turns volatility into a drag on compounding. Six models you can work, eight diagrams. Mechanisms only, not investment advice." },
    tags: [{ zh: "波动率", en: "Volatility" }, { zh: "期权定价", en: "Option Pricing" }, { zh: "衍生品", en: "Derivatives" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "derivatives", stage: "university", status: "live", path: "investment/derivatives/what-volatility-is/", created: "2026-12-10"
  },
  {
    slug: "how-long-will-the-money-last",
    title: { zh: "存的钱够花多少年", en: "How Long Will the Money Last?" },
    desc: { zh: "工作四十年，退休三十年，中间那笔账最怕的是什么：收益低、活得长，还是坏年份来得早？这篇从一生只有一本账的现值等式讲起，经过储蓄率和收益率谁更要紧、实际与名义、取钱的耗尽公式、同一组回报换个顺序、生存曲线、年金把长寿风险凑在一起分摊、替代率和三支柱、应急金和定投，走到 2026 年关于安全提取率、寿命表和年金的证据。十个可以拖动的模型，七张示意图。只讲机制，不构成任何理财建议。", en: "Forty years of work, thirty of retirement: what does the arithmetic in between fear most, low returns, a long life, or bad years arriving early? From the lifetime budget as one present-value identity, through saving rate against return, real against nominal, the depletion formula, the same returns in a different order, survival curves, annuities as pooling, replacement rates and the three pillars, emergency funds and regular investing, to the 2026 evidence on safe withdrawal rates, life tables and annuities. Ten models you can drag, seven diagrams. Mechanisms only; not financial advice." },
    tags: [{ zh: "退休规划", en: "Retirement Planning" }, { zh: "安全提取率", en: "Safe Withdrawal Rate" }, { zh: "年金", en: "Annuities" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "planning", stage: "university", status: "live", path: "investment/planning/how-long-will-the-money-last/", created: "2026-12-02"
  },
  {
    slug: "how-leverage-cuts-both-ways",
    title: { zh: "杠杆和爆仓是什么意思：保证金、强制平仓和杠杆 ETF", en: "Leverage and Margin Calls Explained: How Traders Get Wiped Out" },
    desc: { zh: "杠杆就是用借来的钱放大自己那份钱的盈亏。从一套贷款买的房子讲起，推出保证金追缴价，说明为什么跌一下就可能出局、被迫卖出为什么会连锁、杠杆 ETF 为什么越放越偏，以及 1929 到 2021 年的五次爆仓。只讲机制，不是投资建议。", en: "What leverage is, how to work out the price of a margin call, why forced selling spreads, why leveraged ETFs drift, and five blow-ups from 1929 to 2021." },
    tags: [{ zh: "金融杠杆", en: "Leverage" }, { zh: "保证金", en: "Margin" }, { zh: "杠杆 ETF", en: "Leveraged ETFs" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "portfolio", stage: "university", status: "live", path: "investment/portfolio/how-leverage-cuts-both-ways/", created: "2026-12-24"
  },
  {
    slug: "how-much-risk-is-worth-taking",
    title: { zh: "多少风险值得冒", en: "How Much Risk Is Worth Taking" },
    desc: { zh: "分散能消掉一部分风险，剩下的那部分才有人付钱。这篇从 N 只资产的风险地板讲起，推出有效前沿、无风险资产加进来之后的资本市场线和夏普比率，再说明为什么测出来的夏普比率和“最优组合”都很不可靠；然后离开一期模型：波动拖累、杠杆 ETF 为什么长期会缩水、再平衡多出来的那一点回报，以及凯利公式告诉你下多大注、又为什么没人敢用满。九个可以动手的模型，只讲机制，不是投资建议。", en: "Diversification removes part of the risk; only what is left gets paid. Starting from the risk floor of N assets, this essay derives the efficient frontier, the capital market line and the Sharpe ratio once a risk-free asset is added, then shows why measured Sharpe ratios and “optimal” portfolios are so unreliable. It then leaves the one-period world: volatility drag, why leveraged ETFs shrink over time, the small extra return from rebalancing, and the Kelly criterion, which says how much to bet and why nobody bets the full amount. Nine hands-on models; mechanisms only, not investment advice." },
    tags: [{ zh: "投资组合", en: "Portfolios" }, { zh: "夏普比率", en: "Sharpe Ratio" }, { zh: "凯利公式", en: "Kelly Criterion" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "portfolio", stage: "university", status: "live", path: "investment/portfolio/how-much-risk-is-worth-taking/", created: "2026-11-25"
  },
  {
    slug: "what-the-yield-curve-says",
    title: { zh: "收益率曲线在说什么", en: "What the Yield Curve Says" },
    desc: { zh: "把同一个借款人一年、两年……十年的利率连成一条线，新闻说它“倒挂了”“陡峭了”“预示衰退”。这篇从零息债券讲起，一步步拆出远期利率、预期和期限溢价，再讲久期、凸性、曲线的三种动法和倒挂的成因，接着走到公司债：违约概率、回收率、信用利差和垃圾债的违约为什么扎堆，最后是 2022–2026 年这条曲线的真实经历。十二个可以动手的模型，只讲机制，不是投资建议。", en: "Line up one borrower's one-, two- … ten-year interest rates and you get a curve the news calls “inverted”, “steepening” or “a recession signal”. Starting from zero-coupon bonds, this essay separates forward rates, expectations and the term premium, then covers duration, convexity, the three ways a curve moves and why it inverts, and moves on to corporate bonds: default probability, recovery, credit spreads and why junk-bond defaults cluster, ending with what the curve actually did in 2022–2026. Twelve hands-on models; mechanisms only, not investment advice." },
    tags: [{ zh: "收益率曲线", en: "Yield Curve" }, { zh: "债券", en: "Bonds" }, { zh: "信用利差", en: "Credit Spreads" }, { zh: "利率", en: "Interest Rates" }, { zh: "长文", en: "Long-form Essay" }],
    category: "investment", subtopic: "rates", stage: "university", status: "live", path: "investment/rates/what-the-yield-curve-says/", created: "2026-11-25"
  },
  {
    slug: "how-a-home-language-gets-lost",
    title: { zh: "母语会忘吗：孩子为什么慢慢不说家里的语言了", en: "Can You Forget Your Native Language? How Families Lose or Keep a Home Language" },
    desc: { zh: "家里明明一直在说，孩子上学几年后却只肯用外面的语言回答。母语会不会忘光，要听多少才够，三代人之间丢掉多少，汉语方言怎么样，什么做法有证据。", en: "Can you forget your native language? Why children stop answering in it, how much exposure they need, what three generations lose, and what helps." },
    tags: [{ zh: "双语", en: "Bilingualism" }, { zh: "语言变化", en: "Language Change" }, { zh: "方言", en: "Chinese Dialects" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "change", stage: "senior", status: "live", path: "language/change/how-a-home-language-gets-lost/", created: "2026-12-23"
  },
  {
    slug: "how-languages-change",
    title: { zh: "语言为什么会变", en: "Why Languages Change" },
    desc: { zh: "没有人决定要改，为什么一千年前的话今天听不懂了？从不再押韵的唐诗和英诗讲起：音变为什么成规律、怎样倒推祖先语言、一个新说法怎样沿 S 形曲线普及、选择和漂变怎么分、实词怎样磨成虚词、声调从哪来、方言和语言的界线，以及用词汇算分家时间为什么不准。六个可以动手的模型。", en: "Why do languages change when nobody decides to change them? Lost rhymes, Grimm's law, how new words spread, where tones come from, and language vs dialect." },
    tags: [{ zh: "语言变化", en: "Language Change" }, { zh: "历史语言学", en: "Historical Linguistics" }, { zh: "方言", en: "Dialects" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "change", stage: "senior", status: "live", path: "language/change/how-languages-change/", created: "2026-12-23"
  },
  {
    slug: "how-many-languages-are-there",
    title: { zh: "世界上有多少种语言？为什么各家数字不一样", en: "How Many Languages Are There in the World? Why the Counts Differ" },
    desc: { zh: "世界上有多少种语言？大约 7000 种，可两本权威目录有八百多个条目对不上。语言和方言怎么分，最古老的语言是哪一种，语言消失得有多快。六个可以动手的模型。", en: "How many languages are there in the world? About 7,000, yet the two main catalogues disagree on over 800. Language or dialect, the oldest, how fast they go." },
    tags: [{ zh: "语言数量", en: "Counting Languages" }, { zh: "语言与方言", en: "Language or Dialect" }, { zh: "语言多样性", en: "Language Diversity" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "change", stage: "senior", status: "live", path: "language/change/how-many-languages-are-there/", created: "2026-12-24"
  },
  {
    slug: "is-sign-language-universal",
    title: { zh: "手语是世界通用的吗？", en: "Is Sign Language Universal?" },
    desc: { zh: "手语是世界通用的吗？不是。目录里列着两百多种手语，美国聋人看不懂英国手语。猜一猜真实的手语照片，看看手语像在哪里、又为什么猜不到，还有中国手语统不统一。", en: "Is sign language universal? No. Catalogues list more than 200, and American signers do not follow British ones. Guess real signs and see why." },
    tags: [{ zh: "手语", en: "Sign Language" }, { zh: "聋人历史", en: "Deaf History" }, { zh: "语言结构", en: "Structure of Language" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "change", stage: "senior", status: "live", path: "language/change/is-sign-language-universal/", created: "2026-12-25"
  },
  {
    slug: "why-learning-a-language-is-hard",
    title: { zh: "学会一门外语要多久，成年人为什么学得慢", en: "How Long Does It Take to Learn a Language, and Why Is It Hard for Adults?" },
    desc: { zh: "美国外交官学法语约 30 周，学汉语约 88 周，而且是全天学。时间花在哪里：听不出的音、背不完的词、说不出口的句子。有没有年龄的门槛，哪些学法有对照研究。", en: "How long does it take to learn a language? About 30 weeks full time for French, 88 for Chinese. Where the hours go, what age changes, and what helps." },
    tags: [{ zh: "外语学习", en: "Language Learning" }, { zh: "记忆", en: "Memory" }, { zh: "语音", en: "Speech Sounds" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "learning", stage: "senior", status: "live", path: "language/learning/why-learning-a-language-is-hard/", created: "2026-12-24"
  },
  {
    slug: "do-animals-have-language",
    title: { zh: "动物有语言吗：从蜜蜂的舞蹈说起", en: "Do Animals Have Language? What Bees, Birds and Whales Can Say" },
    desc: { zh: "动物有语言吗？动物会交流，有些叫声确实在说外面的事；算不算语言，要看怎么定义。蜜蜂跳舞、猴子报警、鲸的咔嗒声、学手语的猩猩，附六个可以动手的模型。", en: "Do animals have language? They communicate, and some calls carry news about the world. Whether that is language depends on the definition. Six models to try." },
    tags: [{ zh: "动物交流", en: "Animal Communication" }, { zh: "语言的定义", en: "What Counts as Language" }, { zh: "蜜蜂舞蹈", en: "Waggle Dance" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "origins", stage: "senior", status: "live", path: "language/origins/do-animals-have-language/", created: "2026-12-24"
  },
  {
    slug: "how-poems-keep-time",
    title: { zh: "平仄怎么分：格律诗和英文诗的节奏是怎么来的", en: "What Is Iambic Pentameter? How Poems Keep Time in English and Chinese" },
    desc: { zh: "平仄怎么分，入声字怎么办，“一三五不论”对不对，什么叫五步抑扬格。把唐诗和莎士比亚并排放，看两种诗各数什么。五个可以动手的模型。", en: "What iambic pentameter is, with examples, how to scan a poem for meter, and how Chinese verse does the same job with tones. Five models to try, from Shakespeare to Du Fu." },
    tags: [{ zh: "平仄", en: "Chinese Tonal Verse" }, { zh: "五步抑扬格", en: "Iambic Pentameter" }, { zh: "格律诗", en: "Poetic Metre" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "poetry", stage: "senior", status: "live", path: "language/poetry/how-poems-keep-time/", created: "2026-12-24"
  },
  {
    slug: "how-machine-translation-works",
    title: { zh: "机器翻译的原理：翻译软件为什么还会翻错", en: "How Does Google Translate Work, and How Accurate Is It?" },
    desc: { zh: "机器翻译的原理是从大量对照的句子里学，再逐词写出译文。它准不准，看语言、看文章。从规则、统计到神经网络三个阶段讲起，附五个可以动手的小模型。", en: "How does Google Translate work? It learns from human translations, then writes word by word. How accurate it is depends on the languages. Five models to try." },
    tags: [{ zh: "机器翻译", en: "Machine Translation" }, { zh: "神经网络", en: "Neural Networks" }, { zh: "翻译", en: "Translation" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "statistics", stage: "senior", status: "live", path: "language/statistics/how-machine-translation-works/", created: "2026-12-24"
  },
  {
    slug: "why-a-few-words-do-most-of-the-work",
    title: { zh: "为什么一百个词就占了一半的话", en: "Why a Few Words Do Most of the Work" },
    desc: { zh: "最常用的词又短又少，少得很有规律：第二名出现的次数约是第一名的一半，一百个词就占了一半的话。这篇从一本书里数词讲起：齐夫定律、读得越多新词越少的希普斯定律、常用词为什么短、一句话里有多少是多余的、猴子打字也有齐夫律时什么才算解释、大模型怎样把词切成词元，六个可以动手的模型，最后是各种语言的信息速率和语言模型的每字比特数。", en: "The most common words are short and few, and few in a regular way: the second most common word turns up about half as often as the first, and a hundred words make up half of what we say. Starting from counting the words in one book: Zipf's law, Heaps' law of ever-slower new words, why common words are short, how much of a sentence is redundant, what counts as an explanation when random typing also gives Zipf's law, and how language models cut words into tokens, with six hands-on models, ending with the information rate of languages and the bits per character of language models." },
    tags: [{ zh: "语言统计", en: "Language Statistics" }, { zh: "信息论", en: "Information Theory" }, { zh: "幂律", en: "Power Laws" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "statistics", stage: "senior", status: "live", path: "language/statistics/why-a-few-words-do-most-of-the-work/", created: "2026-12-02"
  },
  {
    slug: "how-braille-works",
    title: { zh: "盲文怎么读？盲文是全世界通用的吗？", en: "How Does Braille Work? Is It the Same in Every Language?" },
    desc: { zh: "盲文怎么读？每一方有六个点位，凸起的点不同，读音就不同。全世界共用这六个点，但各国读法不一样：中文盲文写的是拼音和声调，不是汉字。五个可以动手的模型，每个图形都注明点位。", en: "How does braille work? Six dot positions make 64 patterns, read by touch. Every language shares the dots, but not what they mean. Letters, numbers and Chinese." },
    tags: [{ zh: "盲文", en: "Braille" }, { zh: "文字系统", en: "Writing Systems" }, { zh: "触觉", en: "Touch" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "writing", stage: "senior", status: "live", path: "language/writing/how-braille-works/", created: "2026-12-24"
  },
  {
    slug: "how-chinese-characters-work",
    title: { zh: "汉字是怎么造出来、又怎么被认出来的", en: "How Chinese Characters Are Built and Read" },
    desc: { zh: "汉字不是图画，也不是直接表达意思的“表意文字”：它一个字记一个音节、通常也是一个语素，大多数字是“形旁加声旁”的形声字。这篇从世界上的三类文字讲起：六书和它的毛病、声旁还有多准、部首管什么、甲骨文到楷书的隶变、1950–60 年代的简化、几千个字怎样覆盖一本书、一个字带多少比特、拼音输入法怎样猜字、Unicode 怎样给汉字编号，六个可以动手的模型，最后核对流行说法，再教你认一个没见过的字。", en: "Chinese characters are not pictures, and they are not an \"ideographic\" script that writes ideas directly: each character writes one syllable, usually one morpheme, and most characters pair a meaning component with a sound component. Starting from the three kinds of writing in the world, this essay covers the six categories and their flaws, how well the sound component still works, what radicals do, the change from oracle bones to standard script, the simplification of the 1950s and 60s, how a few thousand characters cover a book, how many bits a character carries, how pinyin input guesses characters and how Unicode numbers them, with six hands-on models, ending with a check of popular claims and a method for reading a character you have never seen." },
    tags: [{ zh: "汉字", en: "Chinese Characters" }, { zh: "文字系统", en: "Writing Systems" }, { zh: "语言统计", en: "Language Statistics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "writing", stage: "senior", status: "live", path: "language/writing/how-chinese-characters-work/", created: "2026-12-10"
  },
  {
    slug: "how-lost-scripts-are-read",
    title: { zh: "古文字是怎么破译的：从罗塞塔石碑到还没读懂的文字", en: "How Were Hieroglyphs Deciphered? The Rosetta Stone, Linear B and Scripts We Still Can't Read" },
    desc: { zh: "没有人会读的文字，第一个字是怎么认出来的？罗塞塔石碑上写了什么，线形文字 B、玛雅文字和甲骨文怎样被读懂，哪些还没有，AI 能帮多少忙。五个可以动手的模型。", en: "How hieroglyphs were deciphered, what the Rosetta Stone says, how Linear B, Maya and Chinese oracle bones were read, and what AI can do with the rest." },
    tags: [{ zh: "古文字破译", en: "Decipherment" }, { zh: "圣书字", en: "Hieroglyphs" }, { zh: "甲骨文", en: "Oracle Bone Script" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "writing", stage: "senior", status: "live", path: "language/writing/how-lost-scripts-are-read/", created: "2026-12-24"
  },
  {
    slug: "why-english-spelling-is-strange",
    title: { zh: "英语单词为什么不按发音拼写", en: "Why Is English Spelling So Weird? Silent Letters and the Great Vowel Shift" },
    desc: { zh: "英语单词为什么不按发音拼写？多数字母记的是六百年前的读音，后来元音整排挪了位，拼法却定住了；还有些字母是照着拉丁文添的，从来没人读过。五个可以动手的模型，看规则到底管得住多少词。", en: "Why is English spelling so weird? Most of it records how words sounded 600 years ago. Silent letters, the Great Vowel Shift, and what the rules still cover." },
    tags: [{ zh: "英语拼写", en: "English Spelling" }, { zh: "不发音的字母", en: "Silent Letters" }, { zh: "元音大推移", en: "Great Vowel Shift" }, { zh: "长文", en: "Long-form Essay" }],
    category: "language", subtopic: "writing", stage: "senior", status: "live", path: "language/writing/why-english-spelling-is-strange/", created: "2026-12-24"
  },
  {
    slug: "is-the-golden-ratio-real",
    title: { zh: "黄金分割和斐波那契数列：哪些是真的，哪些是传说", en: "Golden Ratio and Fibonacci Sequence in Nature: What Is True, What Is Myth" },
    desc: { zh: "黄金分割比例约 1.618，怎么算出来的？它和斐波那契数列是什么关系？向日葵里真有它，鹦鹉螺、帕特农神庙和“完美脸型”多半没有。逐条看证据，自己动手量。", en: "The golden ratio, about 1.618: how to calculate it, how the Fibonacci sequence leads to it, and what holds up in sunflowers, shells, temples and faces." },
    tags: [{ zh: "黄金分割", en: "Golden Ratio" }, { zh: "斐波那契数列", en: "Fibonacci Sequence" }, { zh: "自然中的数学", en: "Mathematics in Nature" }, { zh: "长文", en: "Long-form Essay" }],
    category: "math", subtopic: "arithmetic", stage: "senior", status: "live", path: "math/arithmetic/is-the-golden-ratio-real/", created: "2026-12-23"
  },
  {
    slug: "why-you-cannot-divide-by-zero",
    title: { zh: "0 为什么不能做除数，0.999… 等于 1 吗", en: "Why Can’t You Divide by Zero, and Does 0.999… Equal 1?" },
    desc: { zh: "0 为什么不能做除数？6÷0 一个答案都没有，0÷0 每个数都是答案。动手试试把它定成无穷大或别的数会坏掉哪条规则，看电脑怎么除以 0，再弄清 0.999… 为什么等于 1。", en: "Why can’t you divide by zero? 6 ÷ 0 has no answer and 0 ÷ 0 has every answer. Try infinity, see what computers do, and find out why 0.999… equals 1." },
    tags: [{ zh: "除以 0", en: "Division by Zero" }, { zh: "无穷", en: "Infinity" }, { zh: "0.999…", en: "0.999…" }, { zh: "长文", en: "Long-form Essay" }],
    category: "math", subtopic: "arithmetic", stage: "junior", status: "live", path: "math/arithmetic/why-you-cannot-divide-by-zero/", created: "2026-12-24"
  },
  {
    slug: "the-best-under-constraints",
    title: { zh: "有限制的时候，怎么找到最好的", en: "The Best You Can Do Under Constraints" },
    desc: { zh: "预算、产能、时间都有上限，「最好」在哪里，放宽一点上限又值多少？这篇从碗和山地讲起：凸的问题只有一个谷底，所以好解；约束和等高线相切的地方就是最优，拉格朗日乘数是多一块钱能换来多少；不等式约束只有贴住的那几条才算数；线性规划的答案总在角上，每个问题都有一个给资源定价的影子问题，电力市场的出清价就是它的解；只看一小批数据也能下山，批量大到一定程度就不再省步数；整数一进来，问题就难得多。最后是求解器的规模、内点法和学习出来的启发式。八个可以动手的模型，其中一个是四台机组的电网。", en: "Budgets, capacity and time all have limits. Where is the best point, and what is it worth to loosen a limit a little? Starting from bowls and hills: convex problems have a single valley, which is why they are easy; the optimum sits where a constraint touches a contour, and the Lagrange multiplier says what one more yuan buys; with inequality constraints only the ones you press against count; a linear program's answer is always at a corner, and every such problem has a shadow problem that prices the resources, whose solution is the clearing price of an electricity market; a small batch of data is enough to walk downhill, until a larger batch stops saving steps; and once answers must be whole numbers, the problem gets much harder. Then the frontier: solver scale, interior-point methods and learned heuristics. Eight hands-on models, one of them a four-plant power grid." },
    tags: [{ zh: "微积分", en: "Calculus" }, { zh: "最优化", en: "Optimisation" }, { zh: "线性规划", en: "Linear Programming" }, { zh: "长文", en: "Long-form Essay" }],
    category: "math", subtopic: "calculus", stage: "university", status: "live", path: "math/calculus/the-best-under-constraints/", created: "2026-12-02"
  },
  {
    slug: "what-is-eulers-number",
    title: { zh: "自然常数 e 是怎么来的：从复利到欧拉公式", en: "What Is Euler's Number (e)? From Compound Interest to Euler's Identity" },
    desc: { zh: "自然常数 e 约等于 2.71828。从利息的极限、陡度等于高度的曲线到欧拉公式，一步步算给你看：它怎么来的，有什么用，自然对数为什么自然，还有哪些没弄清。", en: "Euler's number e is about 2.71828. See where it comes from, what it is used for in interest, decay and the bell curve, and what Euler's identity really says." },
    tags: [{ zh: "自然常数 e", en: "Euler's Number" }, { zh: "指数增长与衰减", en: "Exponential Growth and Decay" }, { zh: "欧拉公式", en: "Euler's Formula" }, { zh: "长文", en: "Long-form Essay" }],
    category: "math", subtopic: "calculus", stage: "senior", status: "live", path: "math/calculus/what-is-eulers-number/", created: "2026-12-24"
  },
  {
    slug: "how-much-is-in-a-table",
    title: { zh: "一张大表里到底有多少信息", en: "How Much Is Really in a Big Table?" },
    desc: { zh: "一千行一千列的表，为什么常常只用几十个数就能说清楚？这篇从奇异值分解讲起：任何矩阵都是旋转、拉伸、再旋转；砍掉小的拉伸就是最好的低秩近似；主成分分析、最小二乘和伪逆是同一把刀的不同用法；推荐系统用它给一张填不满的表补空；纯噪声自己也有奇异值，分不清的时候要先知道噪声的地板在哪。最后是随机化 SVD、LoRA 选多大的秩、嵌入到底用了几维。七个可以动手的模型，其中一个是蒙娜丽莎。", en: "A table with a thousand rows and a thousand columns can often be described with a few dozen numbers. Why? Starting from the singular value decomposition: every matrix is a rotation, a stretch and another rotation; dropping the small stretches gives the best low-rank approximation; principal components, least squares and the pseudoinverse are the same tool used three ways; recommender systems use it to fill in a table that is mostly blank; and pure noise has singular values of its own, so you need to know where the noise floor is. Then the frontier: randomised SVD, how large a rank LoRA needs, and how many dimensions embeddings really use. Seven hands-on models, one of them the Mona Lisa." },
    tags: [{ zh: "线性代数", en: "Linear Algebra" }, { zh: "奇异值分解", en: "SVD" }, { zh: "主成分分析", en: "PCA" }, { zh: "长文", en: "Long-form Essay" }],
    category: "math", subtopic: "linear-algebra", stage: "university", status: "live", path: "math/linear-algebra/how-much-is-in-a-table/", created: "2026-12-02"
  },
  {
    slug: "how-to-split-things-fairly",
    title: { zh: "怎样分才公平？分蛋糕、分房租和夏普利值", en: "How to Split Things Fairly: Cake, Rent and Shapley Values Explained" },
    desc: { zh: "分蛋糕怎样才公平？合租的房租、同路的车费怎么分？本文讲清“够分”“不眼红”“一样满意”“不浪费”四种公平的确切意思，它们什么时候打架，以及你切我选、夏普利值和塔木德的分法各守住了哪一条。", en: "How do you split a cake, the rent or a taxi fare fairly? Four exact meanings of fair, where they clash, and what cut and choose and the Shapley value guarantee." },
    tags: [{ zh: "公平分配", en: "Fair Division" }, { zh: "伦理学", en: "Ethics" }, { zh: "博弈论", en: "Game Theory" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "ethics", stage: "senior", status: "live", path: "philosophy/ethics/how-to-split-things-fairly/", created: "2026-12-25"
  },
  {
    slug: "is-pascals-wager-a-good-bet",
    title: { zh: "帕斯卡的赌注：赌上帝存在，划算吗？", en: "Pascal’s Wager Explained: Is It a Good Bet?" },
    desc: { zh: "帕斯卡的赌注是什么意思？他说，赌上帝存在，赢了得到一切，输了不失去什么。本文按他写下的顺序讲清几层论证，再看奖赏变成无穷大时哪一步出了问题、有很多种宗教时怎么办，以及人能不能决定自己信什么。", en: "Pascal’s Wager explained simply: his arguments in his own words and order, what infinity does to the table, the many-gods objection, and whether belief is a choice." },
    tags: [{ zh: "帕斯卡的赌注", en: "Pascal’s Wager" }, { zh: "决策理论", en: "Decision Theory" }, { zh: "宗教哲学", en: "Philosophy of Religion" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "ethics", stage: "senior", status: "live", path: "philosophy/ethics/is-pascals-wager-a-good-bet/", created: "2026-12-24"
  },
  {
    slug: "what-is-the-trolley-problem",
    title: { zh: "电车难题：为什么五比一还不够", en: "The Trolley Problem Explained: Utilitarianism, Rules and What People Choose" },
    desc: { zh: "电车难题问的是：牺牲一个人去救五个人，什么时候可以？从拉杆、推人到环形轨道，看功利主义、义务论等几种看法各自的理由，再看七万人的回答，以及自动驾驶汽车到底会不会遇到它。", en: "The trolley problem explained: when may you sacrifice one to save five? Compare utilitarianism and deontology, see 70,000 answers, and ask about driverless cars." },
    tags: [{ zh: "伦理学", en: "Ethics" }, { zh: "思想实验", en: "Thought Experiments" }, { zh: "道德心理学", en: "Moral Psychology" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "ethics", stage: "senior", status: "live", path: "philosophy/ethics/what-is-the-trolley-problem/", created: "2026-12-24"
  },
  {
    slug: "what-consciousness-is",
    title: { zh: "意识是什么：几种理论，以及人工智能会不会有意识", en: "What Is Consciousness? The Hard Problem, the Main Theories, and AI" },
    desc: { zh: "意识是什么，目前没有公认的答案。从难问题讲到全局工作空间和整合信息，看盲视、里贝特实验和对没有反应的病人的研究查明了什么，再看动物和人工智能该用什么标准判断。", en: "What is consciousness? Nobody has an agreed answer. Try the experiments, compare the main views fairly, and see how people judge patients, animals and AI." },
    tags: [{ zh: "心灵哲学", en: "Philosophy of Mind" }, { zh: "神经科学", en: "Neuroscience" }, { zh: "人工智能", en: "Artificial Intelligence" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "mind", stage: "senior", status: "live", path: "philosophy/mind/what-consciousness-is/", created: "2026-12-23"
  },
  {
    slug: "what-the-turing-test-shows",
    title: { zh: "图灵测试是什么？AI 通过了吗？", en: "Has Any AI Passed the Turing Test, and What Would That Show?" },
    desc: { zh: "图灵测试是什么，AI 通过了吗？看规则：2026 年两篇经同行评审的论文，结论正相反。这篇列出每次结果的时长、评判和对照，再讲 ELIZA、答案书和中文房间，附五个可以动手的实验。", en: "Has any AI passed the Turing test? Under some rules yes, under others no. Every result with its rules, then ELIZA, the Chinese room and five labs to try." },
    tags: [{ zh: "图灵测试", en: "Turing Test" }, { zh: "中文房间", en: "Chinese Room" }, { zh: "ELIZA", en: "ELIZA" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "mind", stage: "senior", status: "live", path: "philosophy/mind/what-the-turing-test-shows/", created: "2026-12-24"
  },
  {
    slug: "are-some-infinities-bigger",
    title: { zh: "无穷大有大小吗？希尔伯特旅馆讲清楚", en: "Are Some Infinities Bigger Than Others? Hilbert’s Hotel Explained" },
    desc: { zh: "无穷大有大小之分吗？有：偶数、分数都能和自然数一一配对，一条线上的点却配不上。动手安排希尔伯特旅馆，走遍所有分数，再看“把漏掉的加进去”为什么没用，连续统假设又为什么定不下来。", en: "Are some infinities bigger than others? Yes. Run Hilbert’s hotel, number every fraction, and see why no list can hold every decimal, even if you add what’s missing." },
    tags: [{ zh: "希尔伯特旅馆", en: "Hilbert’s Hotel" }, { zh: "哲学", en: "Philosophy" }, { zh: "数学", en: "Mathematics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "reasoning", stage: "senior", status: "live", path: "philosophy/reasoning/are-some-infinities-bigger/", created: "2026-12-25"
  },
  {
    slug: "are-we-living-in-a-simulation",
    title: { zh: "我们是不是活在模拟世界里：缸中之脑和睡美人", en: "Are We Living in a Simulation? What the Argument Really Says" },
    desc: { zh: "我们是不是活在模拟世界里？模拟世界理论目前没有证据，也没有人能否定。著名的模拟论证说的是三件事里至少有一件为真，不是“我们被模拟了”。讲清它的算式、前提、批评、检验方法，以及缸中之脑和睡美人问题。", en: "Are we living in a simulation? Nobody knows, and there is no evidence. What Bostrom’s argument claims, its critics, the tests, and the brain in a vat." },
    tags: [{ zh: "模拟假说", en: "Simulation Hypothesis" }, { zh: "思想实验", en: "Thought Experiments" }, { zh: "哲学", en: "Philosophy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "reasoning", stage: "senior", status: "live", path: "philosophy/reasoning/are-we-living-in-a-simulation/", created: "2026-12-24"
  },
  {
    slug: "how-arguments-work",
    title: { zh: "逻辑谬误有哪些：一个论证怎样才算成立", en: "Logical Fallacies and Valid vs Sound Arguments: Test an Argument Yourself" },
    desc: { zh: "结论是真的，论证也可能是错的。用真值表和三个圆圈亲手检查一个论证，分清有效与可靠、演绎与归纳，看懂稻草人、滑坡、诉诸权威等常见逻辑谬误，以及它们什么时候其实不算错。", en: "What makes an argument valid or sound? Test one with a truth table and circles, then see common logical fallacies and when they are not mistakes." },
    tags: [{ zh: "逻辑", en: "Logic" }, { zh: "哲学", en: "Philosophy" }, { zh: "谬误", en: "Fallacies" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "reasoning", stage: "senior", status: "live", path: "philosophy/reasoning/how-arguments-work/", created: "2026-12-23"
  },
  {
    slug: "how-science-decides",
    title: { zh: "可证伪性是什么意思：科学和伪科学怎么区分", en: "What Is Falsifiability? Science vs Pseudoscience" },
    desc: { zh: "可证伪性是说，一个说法得讲清什么结果会证明它错了。从波普尔讲到库恩和拉卡托斯，用水星、1919 年日食、大陆漂移的真实历史，看科学怎样在理论之间做选择，又怎样和伪科学分开。", en: "Falsifiability means a claim must say what would prove it wrong. From Popper to Kuhn, with real cases, see how science picks theories and how it differs from pseudoscience." },
    tags: [{ zh: "科学哲学", en: "Philosophy of Science" }, { zh: "科学史", en: "History of Science" }, { zh: "证据", en: "Evidence" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "reasoning", stage: "senior", status: "live", path: "philosophy/reasoning/how-science-decides/", created: "2026-12-23"
  },
  {
    slug: "is-math-invented-or-discovered",
    title: { zh: "数学是发明的还是发现的？", en: "Is Math Invented or Discovered?" },
    desc: { zh: "数学是发明还是发现？符号、定义和公理是人选的，选定之后的结果却由不得人。动手定几条规则，看它们逼出什么，再听柏拉图主义、形式主义等五种立场各自最强的理由。", en: "Is math invented or discovered? We choose the axioms, but not what follows from them. Set some rules, see what they force, and weigh five serious answers." },
    tags: [{ zh: "发明还是发现", en: "Invented or Discovered" }, { zh: "哲学", en: "Philosophy" }, { zh: "数学", en: "Mathematics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "reasoning", stage: "senior", status: "live", path: "philosophy/reasoning/is-math-invented-or-discovered/", created: "2026-12-24"
  },
  {
    slug: "what-is-common-knowledge",
    title: { zh: "公共知识是什么？从蓝眼睛谜题说起", en: "What Is Common Knowledge? The Blue Eyes Puzzle Explained" },
    desc: { zh: "公共知识和共有知识差在哪？蓝眼睛谜题里，大家早就知道的一句话，当众说出来为什么会改变一切？亲手划掉一个个可能的世界，看人人知道和人人知道人人知道的区别。", en: "The blue eyes puzzle explained step by step. Why does saying aloud what everybody already knows change what they do? Common vs mutual knowledge, with models." },
    tags: [{ zh: "公共知识", en: "Common Knowledge" }, { zh: "哲学", en: "Philosophy" }, { zh: "博弈论", en: "Game Theory" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "reasoning", stage: "senior", status: "live", path: "philosophy/reasoning/what-is-common-knowledge/", created: "2026-12-25"
  },
  {
    slug: "what-is-newcombs-paradox",
    title: { zh: "纽科姆悖论：拿一个盒子，还是两个都拿？", en: "Newcomb’s Paradox Explained: One Box or Two?" },
    desc: { zh: "纽科姆悖论是什么？一个很准的预测者先猜了你会怎么选，再往盒子里放钱。本文讲清只拿一个和两个都拿各自最有力的理由，预测要多准才算数，它和自由意志有什么关系，以及哲学家为什么到今天还没有谈拢。", en: "Newcomb’s paradox in plain words: why one box makes sense, why two boxes make sense, how accurate the predictor must be, and why philosophers still disagree." },
    tags: [{ zh: "纽科姆悖论", en: "Newcomb’s Paradox" }, { zh: "决策理论", en: "Decision Theory" }, { zh: "思想实验", en: "Thought Experiments" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "reasoning", stage: "senior", status: "live", path: "philosophy/reasoning/what-is-newcombs-paradox/", created: "2026-12-25"
  },
  {
    slug: "what-is-the-raven-paradox",
    title: { zh: "乌鸦悖论：看见一个绿苹果，能证明乌鸦是黑的吗？", en: "What Is the Raven Paradox? Meaning, Example and Solutions" },
    desc: { zh: "乌鸦悖论是什么？“乌鸦都是黑的”和“不黑的都不是乌鸦”说的是一回事，那绿苹果也算证据吗？本文一步步画给你看，讲清亨佩尔、古德、奎因各自的回答，以及为什么东西是怎么找来的最要紧。", en: "The raven paradox in plain words: why a green apple seems to support “all ravens are black”, what Hempel, Good and Quine answered, and what is still disputed." },
    tags: [{ zh: "乌鸦悖论", en: "Raven Paradox" }, { zh: "证据与归纳", en: "Evidence & Induction" }, { zh: "科学哲学", en: "Philosophy of Science" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "reasoning", stage: "senior", status: "live", path: "philosophy/reasoning/what-is-the-raven-paradox/", created: "2026-12-25"
  },
  {
    slug: "when-is-a-true-belief-knowledge",
    title: { zh: "停了的钟也有对的时候：什么才算“知道”", en: "When Is a True Belief Knowledge? The Gettier Problem Explained" },
    desc: { zh: "葛梯尔问题是什么？你相信一件事，理由充分，它也是真的，这就算“知道”吗？本文用停了的钟、口袋里的十枚硬币和假谷仓讲清楚，每个例子都演得出来，再看六十年来的补法各自卡在哪里，不同地方的人又怎么看。", en: "The Gettier problem explained simply: a stopped clock, ten coins and fake barns, why each fix meets a new counterexample, and what people around the world say." },
    tags: [{ zh: "葛梯尔问题", en: "Gettier Problem" }, { zh: "知识论", en: "Theory of Knowledge" }, { zh: "思想实验", en: "Thought Experiments" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "reasoning", stage: "senior", status: "live", path: "philosophy/reasoning/when-is-a-true-belief-knowledge/", created: "2026-12-25"
  },
  {
    slug: "which-came-first-chicken-or-egg",
    title: { zh: "先有鸡还是先有蛋？科学怎么回答", en: "Which Came First, the Chicken or the Egg? The Scientific Answer" },
    desc: { zh: "先有鸡还是先有蛋？蛋比鸡早几亿年。如果只问“鸡蛋”，答案要看这个词的意思。动手拨一拨定义、看一群鸟慢慢变成鸡，再看 2010 年的“蛋壳蛋白”新闻到底说明了什么。", en: "What came first, the chicken or the egg? Eggs are hundreds of millions of years older. For a “chicken egg” the answer turns on what the words mean. See both answers for yourself." },
    tags: [{ zh: "鸡与蛋", en: "Chicken or Egg" }, { zh: "哲学", en: "Philosophy" }, { zh: "进化", en: "Evolution" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "reasoning", stage: "senior", status: "live", path: "philosophy/reasoning/which-came-first-chicken-or-egg/", created: "2026-12-24"
  },
  {
    slug: "why-achilles-catches-the-tortoise",
    title: { zh: "芝诺悖论错在哪里，忒修斯之船还是原来那艘吗", en: "Zeno’s Paradox, the Ship of Theseus and the Heap: Famous Paradoxes Explained" },
    desc: { zh: "阿喀琉斯为什么追得上乌龟？飞矢为什么会动？一堆沙、忒修斯之船和“这句话是假的”又该怎么解？动手拆开五个著名悖论，看每种解法放弃了什么，也看哪些至今没有定论。", en: "Zeno’s paradox explained, with the Ship of Theseus, the sorites paradox and the liar: choose which claim to give up, and see what each solution costs." },
    tags: [{ zh: "悖论", en: "Paradoxes" }, { zh: "哲学", en: "Philosophy" }, { zh: "逻辑", en: "Logic" }, { zh: "长文", en: "Long-form Essay" }],
    category: "philosophy", subtopic: "reasoning", stage: "senior", status: "live", path: "philosophy/reasoning/why-achilles-catches-the-tortoise/", created: "2026-12-24"
  },
  {
    slug: "what-travels-through-empty-space",
    title: { zh: "信号穿过真空的时候，到底是什么在传", en: "What Is Actually Travelling When a Signal Crosses Empty Space" },
    desc: { zh: "旅行者 1 号离我们一光日，中间什么都没有，信号还是到了。这篇从电场和磁场讲起：麦克斯韦的四条定律怎么让波自己跑起来，光速从哪两个常数里算出来，波怎么被甩出来、带着什么、遇到物质和大气会怎样，再到调制、链路预算、光纤、衍射极限和相控阵，最后是 2026 年的前沿。十四个可以动手的模型，每个都是真方程的缩小版。", en: "Voyager 1 is one light-day away with nothing in between, and its signal still arrives. This essay starts from electric and magnetic fields: how Maxwell's four laws make a wave that carries itself, how the speed of light falls out of two bench-top constants, how waves are radiated, what they carry, and what matter and the atmosphere do to them; then modulation, link budgets, optical fibre, the diffraction limit and phased arrays, and the frontier as of 2026. Fourteen hands-on models, each the real equation at small scale." },
    tags: [{ zh: "电磁波", en: "Electromagnetic Waves" }, { zh: "麦克斯韦方程组", en: "Maxwell's Equations" }, { zh: "电磁波谱", en: "Electromagnetic Spectrum" }, { zh: "无线通信", en: "Wireless Communication" }, { zh: "长文", en: "Long-form Essay" }],
    category: "physics", subtopic: "electromagnetism", stage: "university", status: "live", path: "physics/electromagnetism/what-travels-through-empty-space/", created: "2026-11-18"
  },
  {
    slug: "how-fluids-flow",
    title: { zh: "伯努利原理、层流和湍流：水和空气是怎么流的", en: "Bernoulli's Principle, and Laminar vs Turbulent Flow" },
    desc: { zh: "从蜂蜜、水龙头和烟讲到黏度、连续性、伯努利原理的适用条件、雷诺数、层流和湍流、阻力与边界层。带六个可以拖动的模型，并讲清三个常见的伯努利误用。", en: "Bernoulli's principle and when it fails, laminar vs turbulent flow, the Reynolds number, viscosity, drag and the boundary layer, with six models to try." },
    tags: [{ zh: "流体", en: "Fluids" }, { zh: "伯努利原理", en: "Bernoulli's principle" }, { zh: "湍流", en: "Turbulence" }, { zh: "长文", en: "Long-form Essay" }],
    category: "physics", subtopic: "mechanics", stage: "senior", status: "live", path: "physics/mechanics/how-fluids-flow/", created: "2026-12-23"
  },
  {
    slug: "why-things-keep-spinning",
    title: { zh: "转动惯量、力矩和角动量：转起来的东西为什么停不下来", en: "Torque, Moment of Inertia and Angular Momentum Explained" },
    desc: { zh: "陀螺为什么不会倒？花样滑冰收手为什么越转越快？用六个可以动手的模型讲清转动惯量是什么意思、转动惯量与力矩的关系、角动量守恒，从落下的猫、自行车一直讲到脉冲星。", en: "Why does a spinning top not fall over? Why does a skater speed up? Torque, moment of inertia and angular momentum explained with six labs, from cats to pulsars." },
    tags: [{ zh: "力学", en: "Mechanics" }, { zh: "转动", en: "Rotation" }, { zh: "角动量", en: "Angular Momentum" }, { zh: "长文", en: "Long-form Essay" }],
    category: "physics", subtopic: "mechanics", stage: "senior", status: "live", path: "physics/mechanics/why-things-keep-spinning/", created: "2026-12-24"
  },
  {
    slug: "how-a-reactor-stays-critical",
    title: { zh: "核反应堆怎么做到既不灭也不炸", en: "How a Reactor Stays Critical" },
    desc: { zh: "链式反应每一代都在翻倍，反应堆凭什么能稳稳停在“正好一倍”？这篇从原子核的衰变与半衰期讲起：一个中子换两三个、中子为什么要先慢下来、不到百分之一的缓发中子怎样留出操作余地、温度系数为什么决定稳不稳、停堆后的衰变热和乏燃料的时间尺度，八个可以动手的模型，最后是小型堆、第四代堆和建设成本的前沿。", en: "A chain reaction can double every generation, so how does a reactor sit at exactly one for decades? Starting from radioactive decay and half-life: two or three neutrons per neutron, why neutrons must be slowed down, how delayed neutrons (under one per cent) give all the room for control, why the sign of the temperature coefficient decides stability, decay heat after shutdown and the time scales of spent fuel; eight hands-on models, ending at the frontier of small modular reactors, Generation IV designs and construction cost." },
    tags: [{ zh: "核裂变", en: "Nuclear Fission" }, { zh: "核反应堆", en: "Nuclear Reactors" }, { zh: "放射性衰变", en: "Radioactive Decay" }, { zh: "核电", en: "Nuclear Power" }, { zh: "长文", en: "Long-form Essay" }],
    category: "physics", subtopic: "modern", stage: "university", status: "live", path: "physics/modern/how-a-reactor-stays-critical/", created: "2026-12-02"
  },
  {
    slug: "how-gravity-bends-time",
    title: { zh: "广义相对论：质量怎么让时间变慢、让空间弯曲", en: "General Relativity Explained: How Mass Bends Space and Time" },
    desc: { zh: "广义相对论的通俗解释：高处的钟为什么走得快、快多少，为什么这一点点时间差就足以让苹果落地，时空弯曲是什么意思，爱因斯坦方程说了什么，以及水星、1919 年日食和原子钟怎样检验它。", en: "General relativity explained simply. How much faster clocks run higher up, why slow time makes an apple fall, what curved spacetime means, and how it was tested." },
    tags: [{ zh: "广义相对论", en: "General Relativity" }, { zh: "引力", en: "Gravity" }, { zh: "时间膨胀", en: "Time Dilation" }, { zh: "长文", en: "Long-form Essay" }],
    category: "physics", subtopic: "modern", stage: "senior", status: "live", path: "physics/modern/how-gravity-bends-time/", created: "2026-12-24"
  },
  {
    slug: "is-time-travel-possible",
    title: { zh: "时间旅行可能吗：祖父悖论怎么破解", en: "Is Time Travel Possible? The Grandfather Paradox Explained" },
    desc: { zh: "时间旅行可能吗？去未来可以，而且已经用钟量过；回到过去没有人知道办法。讲清楚虫洞、祖父悖论、平行宇宙各说了什么，以及“量子计算机让时间倒流”的新闻错在哪里。", en: "Is time travel possible? To the future, yes: clocks have measured it. To the past, nobody knows a way. Wormholes, paradoxes and parallel worlds explained." },
    tags: [{ zh: "悖论", en: "Paradoxes" }, { zh: "时间旅行", en: "Time Travel" }, { zh: "哲学", en: "Philosophy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "physics", subtopic: "modern", stage: "senior", status: "live", path: "physics/modern/is-time-travel-possible/", created: "2026-12-24"
  },
  {
    slug: "what-entanglement-is",
    title: { zh: "量子纠缠是什么意思：两个粒子是不是事先商量好的", en: "Quantum Entanglement Explained: Did the Two Particles Agree in Advance?" },
    desc: { zh: "量子纠缠的通俗解释：从一个可以自己玩的纸牌游戏开始，看事先商量为什么最多赢 75%，纠缠的粒子为什么能赢 85%，贝尔定理排除了什么，为什么仍然不能超光速传信，以及它现在有什么用。", en: "Quantum entanglement explained with a card game you can play. Why no agreed plan beats 75%, why entangled pairs win 85%, and why they still can’t send a message." },
    tags: [{ zh: "量子力学", en: "Quantum Mechanics" }, { zh: "贝尔定理", en: "Bell’s Theorem" }, { zh: "概率", en: "Probability" }, { zh: "长文", en: "Long-form Essay" }],
    category: "physics", subtopic: "modern", stage: "senior", status: "live", path: "physics/modern/what-entanglement-is/", created: "2026-12-24"
  },
  {
    slug: "why-fusion-is-hard",
    title: { zh: "核聚变为什么总是“还要三十年”", en: "Why Fusion Is Always “Thirty Years Away”" },
    desc: { zh: "从原子质量、库仑势垒、隧穿和劳森判据，一路走到托卡马克、惯性约束、氚与中子，再到截至 2026 年的实验记录和 1976 年的经费规划：聚变为什么这么难，又为什么总是“还要三十年”。", en: "From atomic masses, the Coulomb barrier, tunnelling and the Lawson criterion, through tokamaks, inertial confinement, tritium and neutrons, to the experimental record as of 2026 and the 1976 funding plans: why fusion is so hard, and why it is always “thirty years away”." },
    tags: [{ zh: "核聚变", en: "Nuclear Fusion" }, { zh: "等离子体", en: "Plasma" }, { zh: "劳森判据", en: "Lawson Criterion" }, { zh: "长文", en: "Long-form Essay" }],
    category: "physics", subtopic: "modern", stage: "university", status: "live", path: "physics/modern/why-fusion-is-hard/", created: "2026-11-18"
  },
  {
    slug: "why-probability-fools-us",
    title: { zh: "三门问题和生日悖论：概率为什么总骗人", en: "Monty Hall Problem and Birthday Paradox: Why Probability Fools Us" },
    desc: { zh: "三门问题为什么换门能赢 2/3？生日悖论为什么 23 个人就过半？亲手玩一遍，把主持人的规则改一改，再学一个五步法，拆开下一道概率题。", en: "The Monty Hall problem and birthday paradox explained with fractions: why switching wins 2/3, why 23 people are enough, and how to solve the next puzzle." },
    tags: [{ zh: "概率谜题", en: "Probability Puzzles" }, { zh: "条件概率", en: "Conditional Probability" }, { zh: "直觉与偏差", en: "Intuition and Bias" }, { zh: "长文", en: "Long-form Essay" }],
    category: "probability", subtopic: "basics", stage: "senior", status: "live", path: "probability/basics/why-probability-fools-us/", created: "2026-12-23"
  },
  {
    slug: "how-we-know-what-causes-what",
    title: { zh: "怎么知道是 A 导致了 B", en: "How Do We Know What Causes What?" },
    desc: { zh: "吃早饭的孩子成绩好，是早饭的功劳吗？两件事总是一起出现，怎么判断是一个引起了另一个？这篇从因果图讲起：混杂、反向因果和选择，随机对照试验，双重差分，工具变量，断点回归，统计功效和可重复性危机，六个可以动手的模型，最后是合成控制、因果森林和 2026 年大规模重复研究的前沿。", en: "Do children who eat breakfast do better at school because of the breakfast? When two things always appear together, how can we tell that one causes the other? Starting from causal diagrams: confounding, reverse causation and selection, randomised trials, difference in differences, instrumental variables, regression discontinuity, statistical power and the replication crisis, with six hands-on models, ending at the frontier of synthetic control, causal forests and the large replication projects of 2026." },
    tags: [{ zh: "因果推断", en: "Causal Inference" }, { zh: "计量经济学", en: "Econometrics" }, { zh: "实验设计", en: "Experimental Design" }, { zh: "长文", en: "Long-form Essay" }],
    category: "probability", subtopic: "inference", stage: "university", status: "live", path: "probability/inference/how-we-know-what-causes-what/", created: "2026-12-02"
  },
  {
    slug: "what-standard-deviation-means",
    title: { zh: "标准差和方差的区别：数据散得有多开", en: "Standard Deviation vs Variance: What Spread Really Tells You" },
    desc: { zh: "标准差是什么意思，怎么一步一步算出来，和方差有什么区别，为什么除以 n−1？可以输入自己的数，看每一步。还讲标准差和标准误、68–95–99.7 法则什么时候不成立。", en: "How to calculate standard deviation step by step, how it differs from variance, and why you divide by n − 1. Type in your own numbers and see every step." },
    tags: [{ zh: "标准差", en: "Standard Deviation" }, { zh: "方差", en: "Variance" }, { zh: "描述统计", en: "Descriptive Statistics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "probability", subtopic: "statistics", stage: "senior", status: "live", path: "probability/statistics/what-standard-deviation-means/", created: "2026-12-24"
  },
  {
    slug: "random-walks",
    title: { zh: "随机游走与布朗运动", en: "Random Walks and Brownian Motion" },
    desc: { zh: "抛硬币走路的人平均哪儿也不去，却离起点越来越远，距离按步数的平方根长。从这一条出发，讲方差为什么相加、爱因斯坦和佩兰怎样用花粉旁的小颗粒数出分子、股价的几何布朗运动和年化波动率 σ√T、真实指数在哪里不像随机游走，再到赌徒破产、期权定价和 AI 扩散模型。八个可以动手的模型，只讲数学和证据，不是投资建议。", en: "A walker who flips a coin for every step goes nowhere on average, yet drifts ever further from the start, by the square root of the number of steps. From that one fact: why variances add, how Einstein and Perrin counted molecules from jiggling grains, geometric Brownian motion and annualised volatility σ√T, where a real index stops looking like a random walk, and on to gambler's ruin, option pricing and AI diffusion models. Eight hands-on models; mathematics and evidence only, not investment advice." },
    tags: [{ zh: "概率与统计", en: "Probability & Statistics" }, { zh: "随机过程", en: "Stochastic Processes" }, { zh: "长文", en: "Long-form Essay" }],
    category: "probability", subtopic: "stochastic", stage: "university", status: "live", path: "probability/stochastic/random-walks/", created: "2026-11-25"
  },
  {
    slug: "how-habits-form",
    title: { zh: "习惯养成：习惯是怎么形成的，要多少天，为什么难改", en: "Habit Formation: How Habits Form, and How Long It Takes" },
    desc: { zh: "习惯养成（habit formation）是在同一情境里反复做一件事，直到情境本身就能引出动作。本文讲清要多少天、大脑里发生了什么、为什么难改，以及怎样改掉一个习惯，附六个可以动手的模型。", en: "Habit formation means repeating an action in one setting until the setting triggers it. How many days it takes, what the brain does, and how to break a habit." },
    tags: [{ zh: "习惯", en: "Habits" }, { zh: "行为改变", en: "Behaviour Change" }, { zh: "学习心理学", en: "Psychology of Learning" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "behaviour", stage: "senior", status: "live", path: "psychology/behaviour/how-habits-form/", created: "2026-12-10"
  },
  {
    slug: "how-the-brain-divides-its-work",
    title: { zh: "大脑是怎么分工的", en: "Parts of the Brain and What They Do" },
    desc: { zh: "大脑各个区域管什么，又是怎么查出来的？从额叶、顶叶、颞叶、枕叶讲起，说清脑损伤病例、身体地图、左脑右脑、裂脑实验和彩色脑图，再教你读“某区管某事”的新闻。", en: "What does each part of the brain do, and how do we know? The four lobes, left brain vs right brain, split-brain patients and what fMRI really measures." },
    tags: [{ zh: "脑科学", en: "Neuroscience" }, { zh: "左脑右脑", en: "Left & Right Brain" }, { zh: "脑成像", en: "Brain Imaging" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "cognition", stage: "senior", status: "live", path: "psychology/cognition/how-the-brain-divides-its-work/", created: "2026-12-23"
  },
  {
    slug: "what-switching-tasks-costs",
    title: { zh: "一心多用真的行吗：切换任务要付多少代价", en: "Is Multitasking a Myth? What Context Switching Costs Your Attention" },
    desc: { zh: "切换任务到底慢多少？“浪费40%”“23分钟才能专心”从哪来？自己测一次，再看注意力残留、多任务、开车用手机、番茄钟和关通知各有多少证据。", en: "How much does task switching slow you down? Test yourself, then trace the 40% and 23-minute claims, attention residue, phones at the wheel and Pomodoro." },
    tags: [{ zh: "注意力", en: "Attention" }, { zh: "多任务", en: "Multitasking" }, { zh: "证据", en: "Evidence" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "cognition", stage: "senior", status: "live", path: "psychology/cognition/what-switching-tasks-costs/", created: "2026-12-23"
  },
  {
    slug: "why-we-believe-wrong-things",
    title: { zh: "确认偏误和达克效应：聪明人为什么也会信错", en: "Confirmation Bias and the Dunning–Kruger Effect: Why Smart People Believe Wrong Things" },
    desc: { zh: "确认偏误是什么？达克效应是真的吗，还是统计造成的？纠正错误信息会适得其反吗？亲手玩 2-4-6 游戏，拆开那张著名的图，再看什么办法有用、有多大用。", en: "What confirmation bias is, whether the Dunning–Kruger effect is real or a statistical artifact, if corrections backfire, and what helps, by how much." },
    tags: [{ zh: "认知偏差", en: "Cognitive Bias" }, { zh: "信念与证据", en: "Beliefs and Evidence" }, { zh: "错误信息", en: "Misinformation" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "cognition", stage: "senior", status: "live", path: "psychology/cognition/why-we-believe-wrong-things/", created: "2026-12-23"
  },
  {
    slug: "why-we-forget",
    title: { zh: "背过的东西为什么会忘，怎样才记得住", en: "Why We Forget What We Studied, and What Makes It Stick" },
    desc: { zh: "遗忘曲线、间隔效应、复习的工作量、考自己和重读的差别、为什么“觉得会了”靠不住。每一章都用已发表的模型或实验数据，标明哪些是模型算的、哪些是实验测的，以及每条结论有多可靠。", en: "The forgetting curve, the spacing effect, the cost of a review schedule, testing versus rereading, and why feeling you know it misleads. Every chapter uses a published model or published data, marks what is modelled and what was measured, and says how well each finding holds up." },
    tags: [{ zh: "记忆", en: "Memory" }, { zh: "学习方法", en: "Learning" }, { zh: "间隔重复", en: "Spaced Repetition" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "cognition", stage: "senior", status: "live", path: "psychology/cognition/why-we-forget/", created: "2026-11-18"
  },
  {
    slug: "why-we-choose-badly",
    title: { zh: "明知道不划算，为什么还是这么选", en: "Why We Choose Badly, Predictably" },
    desc: { zh: "先看到的数字会拖住估计，今天的耐心和下个月的耐心不一样，不选也是一种选，钱在心里分了账户，自以为有九成把握时常常对不到一半，容易想起的就觉得常见。这篇从锚定、现时偏好、默认选项、心理账户、过度自信和可得性讲起，七个可以动手的模型，再看大规模重复实验之后哪些结论站住了，最后是助推真实效果有多大的前沿。", en: "The first number you see drags your estimate, your patience today differs from your patience next month, not choosing is a choice, money gets split into mental accounts, \"90% sure\" is often right less than half the time, and what comes to mind easily seems common. Anchoring, present bias, defaults, mental accounting, overconfidence and availability, with seven hands-on models; then which findings survived large replications, and the frontier: how big the effect of a nudge really is." },
    tags: [{ zh: "行为经济学", en: "Behavioural Economics" }, { zh: "判断与决策", en: "Judgement and Decision-Making" }, { zh: "认知偏差", en: "Cognitive Biases" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "decision", stage: "senior", status: "live", path: "psychology/decision/why-we-choose-badly/", created: "2026-12-02"
  },
  {
    slug: "what-makes-people-happy",
    title: { zh: "钱能买到多少快乐", en: "How Much Happiness Money Buys" },
    desc: { zh: "收入翻倍，人会快乐多少，能快乐多久？先分清“对生活的评价”和“当下的感受”两种量法，再看收入和快乐之间那条对数曲线、7.5 万美元封顶之争和它的和解、伊斯特林悖论、中奖者和事故幸存者的适应、适应不了的失业和通勤、和别人比、峰终规律，六个可以动手的模型，最后看哪些有名的结论站住了，以及钱和时间该往哪里花。", en: "If your income doubles, how much happier do you get, and for how long? Two ways of measuring happiness (how you rate your life and how you feel in the moment), the log curve between income and well-being, the $75,000 plateau dispute and how it was settled, the Easterlin paradox, adaptation in lottery winners and accident victims, what people never get used to (unemployment, commuting), comparison with others and the peak–end rule, with six hands-on models; then which famous findings held up, and where money and time are best spent." },
    tags: [{ zh: "幸福感", en: "Well-being" }, { zh: "行为经济学", en: "Behavioural Economics" }, { zh: "情绪", en: "Emotion" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "emotion", stage: "senior", status: "live", path: "psychology/emotion/what-makes-people-happy/", created: "2026-12-10"
  },
  {
    slug: "what-stress-does",
    title: { zh: "压力对身体和脑做了什么", en: "What Stress Does to Your Body and Brain" },
    desc: { zh: "压力对身体和脑有什么影响？肾上腺素几秒就到，皮质醇半小时才到顶；长期压力会改变什么，为什么能控制的压力没那么伤人，哪些著名说法没站住。", en: "What stress does to your body and brain: adrenaline in seconds, cortisol in half an hour, what chronic stress may change, and which famous claims failed." },
    tags: [{ zh: "压力", en: "Stress" }, { zh: "情绪", en: "Emotion" }, { zh: "健康", en: "Health" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "emotion", stage: "senior", status: "live", path: "psychology/emotion/what-stress-does/", created: "2026-12-22"
  },
  {
    slug: "do-job-interviews-predict-performance",
    title: { zh: "面试能看出一个人行不行吗？结构化面试改变了什么", en: "Do Job Interviews Predict Performance? What Structured Interviews Change" },
    desc: { zh: "面试到底准不准？结构化面试是什么，和随便聊有什么差别，2022 年为什么把它的准确度调低，几个面试官才够，面试里的偏见从哪里来。", en: "How well do job interviews predict performance? What a structured interview is, why its validity was revised in 2022, and where interviewer bias comes in." },
    tags: [{ zh: "面试", en: "Job Interviews" }, { zh: "测量", en: "Measurement" }, { zh: "统计", en: "Statistics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "individual", stage: "senior", status: "live", path: "psychology/individual/do-job-interviews-predict-performance/", created: "2026-12-25"
  },
  {
    slug: "what-tests-measure",
    title: { zh: "智商测试和 MBTI 准吗：它们量的到底是什么", en: "What Do IQ, Big Five and MBTI Tests Actually Measure?" },
    desc: { zh: "智商 100 是什么意思？同一个人重测会差多少？MBTI 准吗，和大五人格有什么区别？从分数怎么来讲起，看测验能预测什么、预测得多弱，以及怎么读一份测评报告。", en: "What an IQ of 100 means, how far a score moves on a retest, how accurate the MBTI is next to the Big Five, what tests predict, and how to read a report." },
    tags: [{ zh: "心理测量", en: "Psychometrics" }, { zh: "智力", en: "Intelligence" }, { zh: "人格", en: "Personality" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "individual", stage: "senior", status: "live", path: "psychology/individual/what-tests-measure/", created: "2026-12-24"
  },
  {
    slug: "what-keeps-us-going",
    title: { zh: "内在动机和外在动机：干劲是从哪来的", en: "Intrinsic vs Extrinsic Motivation: Where Motivation Comes From" },
    desc: { zh: "内在动机和外在动机有什么区别？为什么开头最难、中段最没劲，奖励会不会毁掉兴趣，目标和意志力到底管不管用：看证据有多大，再动手试模型。", en: "Intrinsic vs extrinsic motivation explained: why starting is hard, why effort sags midway, whether rewards kill interest, and what goals and willpower do." },
    tags: [{ zh: "动机", en: "Motivation" }, { zh: "拖延", en: "Procrastination" }, { zh: "工作与激励", en: "Work and Incentives" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "motivation", stage: "senior", status: "live", path: "psychology/motivation/what-keeps-us-going/", created: "2026-12-23"
  },
  {
    slug: "what-couples-arguments-predict",
    title: { zh: "夫妻吵架能预测离婚吗：研究到底发现了什么", en: "Can Arguments Predict Divorce? What Research on Couples Shows, Including Gottman's Four Horsemen" },
    desc: { zh: "看伴侣吵一刻钟，真能九成准确地预测离婚？拆开这个数字，再看四骑士、五比一、一个追一个躲、伴侣咨询的效果，以及研究说不了什么。", en: "Can 15 minutes of arguing predict divorce with 90% accuracy? A look at that claim, the four horsemen, the 5:1 ratio, and whether couples therapy works." },
    tags: [{ zh: "亲密关系", en: "Relationships" }, { zh: "心理学", en: "Psychology" }, { zh: "统计", en: "Statistics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "social", stage: "senior", status: "live", path: "psychology/social/what-couples-arguments-predict/", created: "2026-12-23"
  },
  {
    slug: "why-we-go-along",
    title: { zh: "明明看得出别人错了，为什么还是跟着说", en: "Why We Go Along with Others" },
    desc: { zh: "阿希的线段实验里，三分之一的回答跟了明显错的多数。这篇分清从众的两种理由——别人的选择里有信息，和不想显得不合群——用五个可以动手的模型看群体规模、旁观的人数和多数无知，再看米尔格拉姆实验的重读、斯坦福监狱实验为什么不算证据，以及坚定的少数怎样翻转多数。", en: "A third of the answers in Asch's line experiment followed an obviously wrong majority. This essay separates the two reasons people conform — information in other people's choices, and not wanting to stand out — with five hands-on models of group size, bystanders and pluralistic ignorance; then it rereads Milgram, explains why the Stanford Prison Experiment is not evidence, and shows how a committed minority flips a majority." },
    tags: [{ zh: "社会心理学", en: "Social Psychology" }, { zh: "从众与服从", en: "Conformity and Obedience" }, { zh: "重复危机", en: "Replication Crisis" }, { zh: "长文", en: "Long-form Essay" }],
    category: "psychology", subtopic: "social", stage: "senior", status: "live", path: "psychology/social/why-we-go-along/", created: "2026-12-10"
  },
  {
    slug: "how-radar-works",
    title: { zh: "雷达原理：一声回波怎么说出距离、速度和雨量", en: "How Does Radar Work? Echoes, Range, Speed and Rain" },
    desc: { zh: "雷达发出一小段无线电波，再听回波：回来得多晚说明多远，音调变了多少说明多快。从雨量雷达、汽车跟车到卫星测地面，六个能动手的模型讲清雷达工作原理和它会错在哪里。", en: "Radar sends a short burst of radio waves and listens. The delay gives distance, the change in pitch gives speed. Weather, car and satellite radar, with 6 labs." },
    tags: [{ zh: "雷达", en: "Radar" }, { zh: "信号处理", en: "Signal Processing" }, { zh: "天气", en: "Weather" }, { zh: "长文", en: "Long-form Essay" }],
    category: "signal", subtopic: "systems", stage: "senior", status: "live", path: "signal/systems/how-radar-works/", created: "2026-12-24"
  },
  {
    slug: "how-jpeg-shrinks-a-photo",
    title: { zh: "JPG 为什么这么小？图片为什么越传越模糊？", en: "How Does JPEG Compression Work, and Why Do Photos Lose Quality?" },
    desc: { zh: "一张照片原本有 36 MB，存成 JPG 只剩两三 MB，扔掉的是什么？亲手拆开一个 8×8 的小方块：换成花纹、除一除、四舍五入、收起一串零。再看图片为什么越传越模糊，JPG 和 PNG 有什么区别、该用哪个。", en: "Take one 8×8 block of a photo apart and see what JPEG throws away. Then see why photos lose quality when uploaded again and again, and when PNG is better." },
    tags: [{ zh: "JPEG", en: "JPEG" }, { zh: "图片压缩", en: "Image Compression" }, { zh: "离散余弦变换", en: "Discrete Cosine Transform" }, { zh: "图片格式", en: "Image Formats" }, { zh: "长文", en: "Long-form Essay" }],
    category: "signal", subtopic: "transforms", stage: "senior", status: "live", path: "signal/transforms/how-jpeg-shrinks-a-photo/", created: "2026-12-24"
  },
  {
    slug: "why-cities-grow",
    title: { zh: "城市为什么越来越大，为什么会莫名堵车", en: "Why Do Cities Grow, and Why Do Traffic Jams Happen for No Reason?" },
    desc: { zh: "大城市又贵又堵，人和公司为什么还往里挤？从共享、匹配、学习讲到城市规模的规律、修路为什么不解堵、拥堵费的实测效果，再亲手造一场没有原因的堵车。", en: "Why do cities keep growing when they are expensive and crowded? Zipf's law, induced demand, congestion pricing and phantom traffic jams, explained." },
    tags: [{ zh: "城市", en: "Cities" }, { zh: "堵车", en: "Traffic Jams" }, { zh: "城市经济学", en: "Urban Economics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "cities", stage: "senior", status: "live", path: "society/cities/why-cities-grow/", created: "2026-12-24"
  },
  {
    slug: "when-crowds-are-wise",
    title: { zh: "群体智慧什么时候可靠，什么时候一起错？", en: "The Wisdom of Crowds: When the Average Beats the Expert, and When It Fails" },
    desc: { zh: "为什么很多人猜错，平均起来却几乎猜对？从 1907 年高尔顿那头牛讲起：误差怎样抵消，人越多为什么不一定越准，先讨论再猜好不好，什么时候该听专家，预测市场的价格是什么意思，以及开会时怎样不浪费大家的判断。五个可以动手的模型。", en: "Why can the average of many wrong guesses be nearly right? The wisdom of crowds explained, from Galton's ox to prediction markets, with five models to try." },
    tags: [{ zh: "群体智慧", en: "Wisdom of Crowds" }, { zh: "合作", en: "Cooperation" }, { zh: "统计", en: "Statistics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "cooperation", stage: "senior", status: "live", path: "society/cooperation/when-crowds-are-wise/", created: "2026-12-25"
  },
  {
    slug: "why-some-countries-drive-on-the-left",
    title: { zh: "为什么有的国家靠左行驶，有的靠右？", en: "Why Do Some Countries Drive on the Left?" },
    desc: { zh: "为什么英国、日本靠左行驶，中国、美国靠右？拔剑和拿破仑的故事有没有证据，规矩怎样自己长出来，瑞典和中国为什么换过边，方向盘为什么有左有右，一篇讲清。", en: "Which countries drive on the left, whether the sword and Napoleon stories hold up, how a rule grows with nobody in charge, and why Sweden and China changed sides." },
    tags: [{ zh: "交通规则", en: "Rules of the Road" }, { zh: "博弈论", en: "Game Theory" }, { zh: "惯例", en: "Conventions" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "cooperation", stage: "senior", status: "live", path: "society/cooperation/why-some-countries-drive-on-the-left/", created: "2026-12-24"
  },
  {
    slug: "why-strangers-cooperate",
    title: { zh: "陌生人为什么能合作", en: "Why Strangers Cooperate" },
    desc: { zh: "占便宜明明更划算，为什么多数人多数时候不这么做？从囚徒困境、以牙还牙讲到名声、公共品实验、惩罚和公地悲剧，配六个可以动手的模型，也说清哪些实验没能重复出来。", en: "Why do strangers cooperate when cheating pays? Tit for tat, reputation, public goods games, punishment and the tragedy of the commons, with six models to try." },
    tags: [{ zh: "社会", en: "Society" }, { zh: "合作", en: "Cooperation" }, { zh: "博弈论", en: "Game Theory" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "cooperation", stage: "senior", status: "live", path: "society/cooperation/why-strangers-cooperate/", created: "2026-12-23"
  },
  {
    slug: "why-we-change-the-clocks",
    title: { zh: "为什么要实行夏令时？中国为什么取消了？", en: "Daylight Saving Time: Why Do We Change the Clocks?" },
    desc: { zh: "夏令时是什么意思，是不是富兰克林或农民想出来的，到底省不省电，中国 1986 年实行、1992 年停掉的原因，还有截至 2026 年 12 月各国改到哪一步，一篇讲清。", en: "Why we have daylight saving time, whether Franklin or farmers started it, if it saves electricity, why China stopped, and where each country stands in 2026." },
    tags: [{ zh: "夏令时", en: "Daylight Saving Time" }, { zh: "时间", en: "Time" }, { zh: "公共政策", en: "Public Policy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "cooperation", stage: "senior", status: "live", path: "society/cooperation/why-we-change-the-clocks/", created: "2026-12-24"
  },
  {
    slug: "why-the-rich-get-richer",
    title: { zh: "基尼系数是什么意思：贫富差距是怎么拉开的", en: "Wealth Inequality and the Gini Coefficient: Why the Rich Get Richer" },
    desc: { zh: "基尼系数是什么意思、怎么计算、各国是多少？先用五个人的收入手算一遍，再看贫富差距怎样被运气、资本回报、工资、婚姻、遗产和税收拉开或收窄。", en: "What the Gini coefficient means, how to calculate it and its value by country, then how luck, returns, pay, marriage, inheritance and tax move inequality." },
    tags: [{ zh: "基尼系数", en: "Gini Coefficient" }, { zh: "贫富差距", en: "Inequality" }, { zh: "财富分配", en: "Wealth Distribution" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "inequality", stage: "senior", status: "live", path: "society/inequality/why-the-rich-get-richer/", created: "2026-12-23"
  },
  {
    slug: "how-courts-decide",
    title: { zh: "法院怎么判案：疑罪从无，以及两大法系的区别", en: "Beyond a Reasonable Doubt: How Courts Decide, and Common Law vs Civil Law" },
    desc: { zh: "证据永远不完整，法院凭什么敢下判决？举证责任、证明标准、排除合理怀疑和高度盖然性是什么意思，陪审员怎么投票，两大法系差在哪里，错判有多少。配五个可以动手的模型。", en: "Evidence is never complete, so how can a court dare to decide? Burden and standards of proof, juries, common law and civil law, pleas and wrongful convictions." },
    tags: [{ zh: "法律", en: "Law" }, { zh: "证据", en: "Evidence" }, { zh: "概率", en: "Probability" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "law", stage: "senior", status: "live", path: "society/law/how-courts-decide/", created: "2026-12-24"
  },
  {
    slug: "how-small-choices-become-big-patterns",
    title: { zh: "每个人只动一小步，为什么结果这么极端", en: "How Small Choices Become Big Patterns" },
    desc: { zh: "没有人想要隔离、踩踏或一夜爆红，它们为什么还是发生？这篇从“每个人只看身边几个人”讲起：谢林隔离模型、格兰诺维特的阈值与雪崩、六度分隔的小世界、富者愈富长出的枢纽、你的朋友为什么比你朋友多、东西在网络上怎么传，八个可以动手的模型，最后是在几千万人身上做的社交网络实验。", en: "Nobody wants segregation, a stampede or an overnight hit, so why do they happen anyway? Starting from people who only look at the few people around them: Schelling's segregation model, Granovetter's thresholds and avalanches, the small world of six degrees, hubs grown by the rich getting richer, why your friends have more friends than you, and how things spread on a network, with eight hands-on models, ending with social-network experiments run on tens of millions of people." },
    tags: [{ zh: "社会网络", en: "Social Networks" }, { zh: "集体行为", en: "Collective Behaviour" }, { zh: "传播与扩散", en: "Contagion & Diffusion" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "networks", stage: "senior", status: "live", path: "society/networks/how-small-choices-become-big-patterns/", created: "2026-12-02"
  },
  {
    slug: "why-some-things-go-viral",
    title: { zh: "为什么有的东西会火，大多数不会", en: "Why Do Some Things Go Viral? Reproduction Numbers, Luck and Big Accounts" },
    desc: { zh: "火起来的东西有什么共同点，能不能提前看出来？从转发的再生数、大号和接力、音乐实验里的运气，讲到情绪、假消息、推荐系统和幸存者偏差，附六个可以动手的模型。", en: "Why do some things go viral and others don't? What studies of a billion posts show about sharing, luck, emotion, big accounts and algorithms, with six models." },
    tags: [{ zh: "传播", en: "Diffusion" }, { zh: "社交媒体", en: "Social Media" }, { zh: "社会网络", en: "Social Networks" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "networks", stage: "senior", status: "live", path: "society/networks/why-some-things-go-viral/", created: "2026-12-23"
  },
  {
    slug: "why-fewer-babies",
    title: { zh: "人口为什么会变少、变老", en: "Why Populations Shrink and Age" },
    desc: { zh: "生育率今天降下来，为什么人口要几十年后才开始减，而且很难再升回去？从人口金字塔和总和生育率讲起：2.1 为什么是更替水平，推迟生育怎样让数字暂时偏低，人口惯性怎样让已经出生的人决定未来三十年，人口转变的几个阶段和生育率下降的原因，东亚为什么低到 1 以下，鼓励生育的政策效果有多大，老龄化怎样改变养老金的账，联合国和 IHME 的预测为什么不同。六个可以动手的模型，最后是 2026 年的前沿和读人口新闻的五个问题。", en: "If fertility falls today, why does a population take decades to start shrinking, and why is it so hard to turn back? Starting from the population pyramid and the total fertility rate: why 2.1 is the replacement level, how postponing births pushes the numbers down for a while, how population momentum lets the people already born set the next thirty years, the stages of the demographic transition and why fertility falls, why East Asia has fallen to around one child per woman or below, how much pro-natal policies achieve, how ageing changes the arithmetic of pensions, and why the UN and IHME projections differ. Six hands-on models, ending with the 2026 frontier and five questions for reading population news." },
    tags: [{ zh: "人口学", en: "Demography" }, { zh: "生育率", en: "Fertility" }, { zh: "老龄化", en: "Population Ageing" }, { zh: "人口预测", en: "Population Projections" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "population", stage: "senior", status: "live", path: "society/population/why-fewer-babies/", created: "2026-12-10"
  },
  {
    slug: "why-so-many-people-share-a-surname",
    title: { zh: "为什么姓王的人那么多？姓氏会消失吗", en: "Why Do So Many People Share a Surname?" },
    desc: { zh: "为什么姓王的人那么多？不需要这些家族做对什么：新的姓几乎不再添，每一代又有小姓碰巧断掉，还有许多人改用了现成的大姓。姓氏是怎么来的、为什么会消失、同姓是不是一家，一篇讲清。", en: "What is the most common last name? Why do so many Chinese people share a few surnames, where do last names come from, and why do they die out by luck alone?" },
    tags: [{ zh: "姓氏", en: "Surnames" }, { zh: "人口学", en: "Demography" }, { zh: "随机过程", en: "Random Processes" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "population", stage: "senior", status: "live", path: "society/population/why-so-many-people-share-a-surname/", created: "2026-12-24"
  },
  {
    slug: "how-religions-spread",
    title: { zh: "世界主要宗教是怎么传开的，各有多少人", en: "Major World Religions: How They Spread, and How Many Follow Each" },
    desc: { zh: "世界主要宗教有哪些，各有多少人？佛教怎么传入中国，基督教怎么在罗马变多，伊斯兰教怎么沿商路传开？六个可以动手的模型，加上普查、史书和调查数据。", en: "The largest religions in the world by number of followers, and how each one spread: trade routes, rulers, translation, migration and births, in six models." },
    tags: [{ zh: "世界宗教", en: "world religions" }, { zh: "宗教人口", en: "religious demography" }, { zh: "佛教", en: "Buddhism" }, { zh: "基督教", en: "Christianity" }, { zh: "伊斯兰教", en: "Islam" }, { zh: "丝绸之路", en: "Silk Road" }],
    category: "society", subtopic: "religion", stage: "senior", status: "live", path: "society/religion/how-religions-spread/", created: "2026-12-24"
  },
  {
    slug: "how-negotiation-works",
    title: { zh: "谈判技巧背后的道理：底线、BATNA 和先开价", en: "How Negotiation Works: BATNA, First Offers and Fair Splits" },
    desc: { zh: "谈判最后落在哪里，由什么决定？BATNA 是什么，该不该先开价，几件事一起谈为什么能让两边都多得？哪些谈判技巧有证据，哪些只是流传？配五个可以动手的模型。", en: "What decides where a negotiation ends? What a BATNA is, whether to make the first offer, how both sides can gain, and which tactics have evidence behind them." },
    tags: [{ zh: "谈判", en: "Negotiation" }, { zh: "博弈", en: "Game Theory" }, { zh: "公平", en: "Fairness" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "work", stage: "senior", status: "live", path: "society/work/how-negotiation-works/", created: "2026-12-23"
  },
  {
    slug: "why-performance-ratings-go-wrong",
    title: { zh: "绩效考核为什么常常不准：评分者、强制分布和彼得原理", en: "Why Performance Reviews Go Wrong: Rater Bias, Forced Ranking and the Peter Principle" },
    desc: { zh: "同一个人换个主管，分数就变了。绩效评分里有多少是被评的人，有多少是打分的人？强制分布、末位淘汰和彼得原理有什么证据，哪些办法真能让评分准一点？", en: "How accurate are performance reviews? What studies say about rater bias, forced ranking, the bell curve and the Peter principle, and what makes ratings fairer." },
    tags: [{ zh: "绩效考核", en: "Performance Reviews" }, { zh: "测量", en: "Measurement" }, { zh: "统计", en: "Statistics" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "work", stage: "senior", status: "live", path: "society/work/why-performance-ratings-go-wrong/", created: "2026-12-23"
  },
  {
    slug: "why-projects-run-late",
    title: { zh: "项目为什么总是延期：规划谬误、关键路径和布鲁克斯定律", en: "Why Projects Run Late: The Planning Fallacy, Critical Path and Brooks's Law" },
    desc: { zh: "每一步的估计都不离谱，项目为什么还是晚？从偏斜的工期、互相等待和排队讲到规划谬误、关键路径、布鲁克斯定律，以及哪些办法真有证据。", en: "Why do projects run late even when every estimate is fair? Skewed tasks, waiting on other teams, the planning fallacy, Brooks's law, and what helps." },
    tags: [{ zh: "项目管理", en: "Project Management" }, { zh: "估时", en: "Estimation" }, { zh: "概率", en: "Probability" }, { zh: "长文", en: "Long-form Essay" }],
    category: "society", subtopic: "work", stage: "senior", status: "live", path: "society/work/why-projects-run-late/", created: "2026-12-23"
  },
  {
    slug: "how-qr-codes-work",
    title: { zh: "二维码原理：为什么脏了一块还能扫出来", en: "How Do QR Codes Work, and How Much Can Be Damaged?" },
    desc: { zh: "二维码靠三个大方框定位，把文字写成黑白格，再多写一些备用的格子，所以脏了一块还能读。六个能动手的模型：生成真的二维码、弄脏它、摆正它，讲清 L、M、Q、H 四个等级，以及扫码前看什么。", en: "How QR codes work: three corner squares to find it, text turned into dots, and spare dots that repair damage. Make a real code, dirty it, see when it fails." },
    tags: [{ zh: "二维码", en: "QR Codes" }, { zh: "纠错码", en: "Error Correction" }, { zh: "条码", en: "Barcodes" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "devices", stage: "senior", status: "live", path: "tech/devices/how-qr-codes-work/", created: "2026-12-24"
  },
  {
    slug: "what-a-smartwatch-can-measure",
    title: { zh: "智能手表准吗：心率、血压、睡眠和卡路里是怎么测的", en: "How Accurate Are Smartwatches? What They Measure and What They Guess" },
    desc: { zh: "手表上的数字，哪些是量出来的，哪些是猜出来的？从一束绿光讲起，看心率、心率变异性、血氧、卡路里、睡眠和血压各有多少证据，以及房颤提醒响了有几成是真的。", en: "How accurate are smartwatches for heart rate, HRV, blood oxygen, calories, sleep and blood pressure? What is measured, what is guessed, and what alerts mean." },
    tags: [{ zh: "智能手表", en: "Smartwatches" }, { zh: "心率", en: "Heart Rate" }, { zh: "心率变异性", en: "Heart Rate Variability" }, { zh: "测量误差", en: "Measurement Error" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "devices", stage: "senior", status: "live", path: "tech/devices/what-a-smartwatch-can-measure/", created: "2026-12-23"
  },
  {
    slug: "how-a-solar-cell-works",
    title: { zh: "一块硅片怎么把阳光变成电", en: "How a Solar Cell Turns Light into Current" },
    desc: { zh: "为什么单结硅电池的效率卡在三成上下，光伏电站的装机成本却十几年降了将近九成？这篇从光子把电子踢过带隙讲起：pn 结怎样把电子和空穴分开、I–V 曲线和最大功率点、带隙选大选小都亏的肖克利–奎伊瑟极限、从电池到组件到电站一层层扣掉的损失、一千瓦光伏板一年能发多少电，以及把两块电池叠起来越过极限。七个可以动手的模型，最后是效率纪录、钙钛矿寿命和产业现状的前沿。", en: "Why is a single-junction silicon cell stuck at around 30 per cent efficiency, while the installed cost of solar plants fell by almost 90 per cent in fourteen years? Starting from photons kicking electrons across the band gap: how a pn junction separates electrons and holes, the I–V curve and the maximum power point, the Shockley–Queisser limit that punishes both small and large gaps, the losses from cell to module to plant, how much a kilowatt of panels makes in a year, and stacking two cells to beat the limit; seven hands-on models, ending at the frontier of efficiency records, perovskite lifetime and the state of the industry." },
    tags: [{ zh: "太阳能电池", en: "Solar Cells" }, { zh: "光伏", en: "Photovoltaics" }, { zh: "半导体", en: "Semiconductors" }, { zh: "能源", en: "Energy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "energy", stage: "university", status: "live", path: "tech/energy/how-a-solar-cell-works/", created: "2026-12-02"
  },
  {
    slug: "how-electricity-reaches-you",
    title: { zh: "按下开关的那一刻，电是从哪儿来的", en: "Where the Power Comes From the Instant You Flip the Switch" },
    desc: { zh: "电网里不存电：每一秒发出来的电，必须等于这一秒用掉的电。九个可以拖动的模型，从转子的转动惯量与频率、调速器、调度排队，讲到为什么要升到几十万伏、变压器和三相电、傍晚的鸭子曲线、储能，以及一次大停电怎样一根线接一根线地扩散。", en: "The grid stores no electricity: every second, what is generated has to equal what is used. Nine models you can push, from rotor inertia and frequency, governors and the dispatch queue, to why lines run at hundreds of thousands of volts, transformers and three-phase power, the evening duck curve, storage, and how a blackout spreads line by line." },
    tags: [{ zh: "电网", en: "Power Grid" }, { zh: "电网频率", en: "Grid Frequency" }, { zh: "可再生能源", en: "Renewable Energy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "energy", stage: "senior", status: "live", path: "tech/energy/how-electricity-reaches-you/", created: "2026-11-18"
  },
  {
    slug: "how-a-heat-pump-moves-heat",
    title: { zh: "冰箱和空调是怎么把热「搬」走的", en: "How a Heat Pump Moves Heat" },
    desc: { zh: "一度电送出三四度电的热，并不违反能量守恒：热泵不造热，只把热从冷的一侧搬到热的一侧。七个可以动手的模型，讲蒸发吸热与凝结放热、压缩—冷凝—节流—蒸发转成一圈、能效比 COP 的卡诺上限、外面越冷越难搬和「平衡点」、一栋房子一年漏多少热、热泵和燃气锅炉谁更省，以及制冷剂自己的温室账。", en: "One unit of electricity delivering three or four units of heat breaks no conservation law: a heat pump does not make heat, it moves heat from the cold side to the warm side. Seven hands-on models cover evaporation and condensation, the compress–condense–throttle–evaporate loop, the Carnot ceiling on the coefficient of performance, why cold weather is harder and what the balance point is, how much heat a house loses in a year, a heat pump against a gas boiler, and the refrigerant's own climate bill." },
    tags: [{ zh: "热泵", en: "Heat Pumps" }, { zh: "制冷", en: "Refrigeration" }, { zh: "热力学", en: "Thermodynamics" }, { zh: "建筑节能", en: "Building Energy" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "home", stage: "senior", status: "live", path: "tech/home/how-a-heat-pump-moves-heat/", created: "2026-12-02"
  },
  {
    slug: "how-noise-cancelling-works",
    title: { zh: "降噪耳机原理：声音是怎么被抵消的", en: "How Does Noise Cancelling Work? Headphones That Subtract Sound" },
    desc: { zh: "降噪耳机为什么能让声音变小？从一列波加上它的反相讲起：为什么低沉稳定的声音最好消，人声和突然的响声难消，能量去了哪里，耳压感和通透模式是怎么回事，以及它能不能保护听力。五个可以动手的模型，数字对照公开的实测。", en: "How noise-cancelling headphones subtract sound, why low hums vanish but voices get through, where the energy goes, and what causes ear pressure." },
    tags: [{ zh: "主动降噪", en: "Noise Cancelling" }, { zh: "声学", en: "Acoustics" }, { zh: "反馈控制", en: "Feedback Control" }, { zh: "信号处理", en: "Signal Processing" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "home", stage: "senior", status: "live", path: "tech/home/how-noise-cancelling-works/", created: "2026-12-23"
  },
  {
    slug: "how-we-see-inside-the-body",
    title: { zh: "X 光、CT、B 超和核磁是怎么看见身体里面的", en: "How X-rays, CT, Ultrasound and MRI See Inside the Body" },
    desc: { zh: "不切开身体，四种机器各靠什么得到一张里面的图？这篇从一张 X 光片讲起：骨头为什么是白的，CT 怎样从几百张“影子”算回一个断面，B 超怎样靠回声的时间量深度、靠音高的变化看血流，核磁怎样让身体里的氢核一起转动再听它们的回音、又为什么要用一次傅里叶变换才能成像，PET 怎样让病灶自己发光，以及这些检查的辐射剂量怎么用本底和坐飞机来比。六个可以动手的模型，最后是光子计数 CT、全身 PET 和便携核磁这些前沿，和读一张检查单的几个词。", en: "Without cutting the body open, what does each of these machines rely on to get a picture of the inside? Starting from a single X-ray: why bone shows up white, how CT works a cross-section back out of hundreds of shadows, how ultrasound measures depth by the timing of echoes and sees blood flow by the change in pitch, how MRI sets the body's hydrogen nuclei spinning together and listens to them, and why it takes a Fourier transform to make the picture, how PET makes a lesion light itself up, and how the radiation doses of these scans compare with natural background and with flying; six hands-on models, ending at the frontier of photon-counting CT, total-body PET and portable MRI, and a few words for reading a scan request." },
    tags: [{ zh: "医学影像", en: "Medical Imaging" }, { zh: "X 光与 CT", en: "X-ray and CT" }, { zh: "超声", en: "Ultrasound" }, { zh: "核磁共振", en: "MRI" }, { zh: "辐射剂量", en: "Radiation Dose" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "medical", stage: "senior", status: "live", path: "tech/medical/how-we-see-inside-the-body/", created: "2026-12-10"
  },
  {
    slug: "how-gps-finds-you",
    title: { zh: "北斗和 GPS 的定位原理，为什么在高楼间会漂移", en: "How Does GPS Work, and Why Does It Fail Between Tall Buildings?" },
    desc: { zh: "手机只收不发，靠信号走了多久算出自己到几颗卫星的距离。这篇讲清为什么要四颗星、误差有多大、高楼间为什么漂移、相对论到底影响多少，以及室内和隧道靠什么定位。", en: "Your phone only listens. How GPS turns signal delays into a position, why it needs 4 satellites, how accurate it is, and why it drifts between tall buildings." },
    tags: [{ zh: "卫星导航", en: "Satellite Navigation" }, { zh: "北斗", en: "BeiDou" }, { zh: "定位", en: "Positioning" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "networks", stage: "senior", status: "live", path: "tech/networks/how-gps-finds-you/", created: "2026-12-23"
  },
  {
    slug: "how-much-a-wire-can-carry",
    title: { zh: "一根线到底能传多少信息", en: "How Much a Wire Can Carry" },
    desc: { zh: "香农算出了一根线、一段空气能传的比特上限，七十年后的编码已经离它不到一分贝。从熵、压缩、噪声信道到汉明码、里德–所罗门、LDPC、极化码、QAM 和多天线，每个算法都在页面里真跑。", en: "Shannon computed how many bits a wire or a stretch of air can carry; seventy years on, codes sit within a decibel of that limit. From entropy, compression and noisy channels to Hamming, Reed–Solomon, LDPC, polar codes, QAM and MIMO, every algorithm runs live in the page." },
    tags: [{ zh: "信息论", en: "Information Theory" }, { zh: "纠错码", en: "Error-Correcting Codes" }, { zh: "无线通信", en: "Wireless Communication" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "networks", stage: "university", status: "live", path: "tech/networks/how-much-a-wire-can-carry/", created: "2026-11-18"
  },
  {
    slug: "why-chips-are-hard",
    title: { zh: "芯片为什么越来越难做", en: "Why Chips Are Getting Harder to Make" },
    desc: { zh: "从硅里的电子讲到 2nm、高数值孔径 EUV 和背面供电：十个可以拖动的模型，看清晶体管密度、每瓦性能、每颗良品的成本和光刻分辨率分别被什么卡住。", en: "From electrons in silicon to 2 nm, high-NA EUV and backside power: ten draggable models that show what holds back transistor density, performance per watt, cost per good die and lithographic resolution." },
    tags: [{ zh: "半导体", en: "Semiconductors" }, { zh: "晶体管", en: "Transistors" }, { zh: "光刻", en: "Lithography" }, { zh: "前沿", en: "Frontier" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "semiconductors", stage: "university", status: "live", path: "tech/semiconductors/why-chips-are-hard/", created: "2026-11-18"
  },
  {
    slug: "how-an-engine-moves-a-car",
    title: { zh: "发动机和电动机的工作原理：油车和电车差在哪", en: "How Car Engines and Electric Motors Work: Gas vs Electric" },
    desc: { zh: "发动机先把汽油烧成热，电动机直接用磁场拧动轮子。这篇讲清两者怎么工作，油车为什么要变速箱，一百公里的能量去了哪，以及用煤电的电车还干不干净。", en: "How a gas (petrol) engine and an electric motor make torque, why only one needs a gearbox, where the energy goes over 100 km, and which is cleaner." },
    tags: [{ zh: "汽车", en: "Cars" }, { zh: "发动机", en: "Engines" }, { zh: "电动车", en: "Electric Vehicles" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "vehicles", stage: "senior", status: "live", path: "tech/vehicles/how-an-engine-moves-a-car/", created: "2026-12-23"
  },
  {
    slug: "how-tap-water-reaches-you",
    title: { zh: "自来水是怎么来的，能直接喝吗", en: "How Water Treatment and Water Towers Work: From River to Tap" },
    desc: { zh: "自来水是怎么来的？从河水到水龙头：混凝、沉淀、过滤、消毒，再靠水塔和水泵送上楼。水塔有什么用、为什么有氯味、能不能直接喝，配六个能动手的模型。", en: "How is drinking water treated, how do water towers work, and is tap water safe to drink? Follow it from river to tap, with six models you can try." },
    tags: [{ zh: "自来水", en: "Tap Water" }, { zh: "水处理", en: "Water Treatment" }, { zh: "水塔", en: "Water Towers" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "water", stage: "senior", status: "live", path: "tech/water/how-tap-water-reaches-you/", created: "2026-12-24"
  },
  {
    slug: "where-wastewater-goes",
    title: { zh: "污水处理的流程和化粪池原理：马桶冲下去的水去哪了", en: "How Sewage Treatment and Septic Tanks Work: Where the Water Goes After You Flush" },
    desc: { zh: "马桶冲下去的水去哪了？跟着它走一遍：存水弯、下水道、格栅、活性污泥、除氮除磷、再生水，再看化粪池原理和湿巾能不能冲马桶，配五个能动手的模型。", en: "Where does toilet water go? Follow it through the sewer, the bacteria of a sewage treatment plant or a septic tank, and back to the river, with five models." },
    tags: [{ zh: "污水处理", en: "Sewage Treatment" }, { zh: "化粪池", en: "Septic Tanks" }, { zh: "活性污泥", en: "Activated Sludge" }, { zh: "长文", en: "Long-form Essay" }],
    category: "tech", subtopic: "water", stage: "senior", status: "live", path: "tech/water/where-wastewater-goes/", created: "2026-12-24"
  }
];
/* ===== END GENERATED: KNOWLEDGE_PAGES ===== */
