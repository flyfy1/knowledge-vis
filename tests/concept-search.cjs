'use strict';
// Shared matcher (search/concept-search.js) and the sharded concept index (search/manifest.js + search/chunks/*.js).
// Contract: specs/atlas-search-index.md. Ranks pages + concepts the way the homepage does
// (one list, score first, a page before a concept on ties, an essay's chapters before the essay)
// and pins where ten everyday
// terms land, in both languages: the first result must open a visualization of that idea.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const CS = require(path.join(root, 'search/concept-search.js'));
let checks = 0; const ok = (v, m) => { assert.ok(v, m); checks++; };

// Matcher rules.
const rec = (titles, aliases = [], texts = []) => CS.prepare({ titles, aliases, texts });
ok(CS.score(rec(['Eigenvectors']), 'eigen vector') > 0 && CS.score(rec(['Eigenvectors']), 'Eigen-Vector') > 0, 'spaces and hyphens ignored');
ok(CS.score(rec(['eigenvector']), 'eigenvectors') > 0, 'plural falls back to singular');
ok(CS.score(rec(['ＦＯＵＲＩＥＲ']), 'fourier') > 0, 'NFKC + lowercase');
const t = rec(['Resonance']), a = rec(['Driven oscillator'], ['resonance']), d = rec(['Bandpass'], [], ['peaks near resonance']);
ok(CS.score(t, 'resonance') > CS.score(a, 'resonance') && CS.score(a, 'resonance') > CS.score(d, 'resonance'), 'title > alias > description');
ok(CS.score(rec(['共振', 'Resonance']), 'resonance') === CS.score(rec(['共振', 'Resonance']), '共振'), 'both languages searched');
ok(CS.score(rec(['Normal distribution'], [], ['the bell curve']), 'normal bell') > 0, 'every word may match a different field');
ok(CS.score(rec(['Normal distribution']), 'normal zebra') === 0, 'every word must match');
ok(CS.score(rec(['鸡兔同笼 · 先假设，差额会说话']), '鸡兔同笼') >= 95, 'title head before " · " counts as exact');
// Question phrasing (2026-11-11): tried only when the query as typed matches nothing.
for (const [q, rest] of [['什么是熵', '熵'], ['熵是什么', '熵'], ['为什么会共振', '共振'], ['光合作用是怎么回事', '光合作用'], ['能量是什么', '能量'],
  ['房贷怎么还', '房贷'], ['what is entropy', 'entropy'], ["what's inflation", 'inflation'], ['how does photosynthesis work', 'photosynthesis'],
  ['why does resonance happen', 'resonance'], ['what does entropy mean', 'entropy']]) {
  ok(CS.unquestion(q) === rest, `question words dropped: "${q}" -> "${rest}" (got "${CS.unquestion(q)}")`);
}
ok(CS.unquestion('entropy') === '' && CS.unquestion('共振') === '', 'a plain query has no question form');
ok(CS.unquestion('为什么') === '' && CS.unquestion('what is it') === '', 'a query of question words only stays empty');
ok(CS.unquestion('work done by a force') === '' || CS.unquestion('work done by a force').includes('work'), '"work" is kept unless it ends a how-question');
const ent = rec(['熵', 'Entropy']);
ok(CS.score(ent, '什么是熵') === CS.score(ent, '熵') - 5 && CS.score(ent, 'what is entropy') === CS.score(ent, 'entropy') - 5, 'a question ranks 5 below the plain words');
ok(CS.score(rec(['能量守恒']), '能量是什么') > 0 && CS.score(rec(['数量']), '能量是什么') === 0, '能量是什么 keeps 能量, does not become 量');
ok(CS.score(rec(['What is life']), 'what is life') === 100, 'a title that is itself a question still matches literally first');

// Question scaffolding (2026-11-11 gap audit): leftover predicates after the question words.
for (const [q, rest] of [['导数是什么意思', '导数'], ['四季是怎么形成的', '四季'], ['催化剂是怎么起作用的', '催化剂'],
  ['利率上升有什么影响', '利率上升'], ['质数有什么用', '质数'], ['电池是怎么工作的', '电池'], ['为什么有白天黑夜', '白天黑夜'],
  ['元素周期表怎么看', '元素周期表'], ['酒精对身体的影响', '酒精'], ['what causes earthquakes', 'earthquakes'],
  ['why do we get a fever', 'fever'], ['how to calculate probability', 'probability'], ['how to read the periodic table', 'periodic table'],
  ['what is an atom made of', 'atom'], ['how are proteins made', 'proteins'], ['what are prime numbers used for', 'prime numbers'],
  ['what happens when interest rates rise', 'interest rates rise'], ['how does alcohol affect the body', 'alcohol'],
  ['where do musical scales come from', 'musical scales']]) {
  ok(CS.unscaffold(q) === rest, `scaffolding dropped: "${q}" -> "${rest}" (got "${CS.unscaffold(q)}")`);
}
for (const q of ['work and energy', '功', '杠杆原理', '有机化学', 'loss function', 'wave function', 'entropy'])
  ok(CS.unscaffold(q) === '', `content word kept: "${q}" has no scaffolding form (got "${CS.unscaffold(q)}")`);
ok(CS.score(rec(['导数']), '导数是什么意思') === 95, 'scaffolding ranks 5 below the plain word');
ok(CS.score(rec(['Work and energy changes']), 'work and energy') > 0, '"work" as content still matches literally');
ok(CS.score(rec(['Voltage, current & power']), 'what causes rent') === 0, 'fallbacks are strict: "rent" does not match inside "current"');
ok(CS.score(rec(['Plate'], ['plate motion']), 'where do emotions come from') === 0, 'fallbacks are strict: no match across a word break');
ok(CS.score(rec(['Battery']), 'batteries') > 0 && CS.score(rec(['Process']), 'processes') > 0, '-ies and -es plurals');
// Comparison queries (2026-11-11).
for (const [q, pair] of [['mean vs median', ['mean', 'median']], ['molecule vs atom', ['molecule', 'atom']],
  ['difference between mitosis and meiosis', ['mitosis', 'meiosis']], ['平均数和中位数有什么区别', ['平均数', '中位数']],
  ['分子和原子的区别', ['分子', '原子']], ['均值vs中位数', ['均值', '中位数']]]) {
  assert.deepEqual(CS.compare(q), pair, q); checks++;
}
for (const q of ['canvas', '酸和碱', '和弦', 'rock and roll', '排列组合怎么区分', 'entropy']) ok(CS.compare(q) === null, `not a comparison: "${q}"`);
{
  const both = rec(['Mean, median, mode']), onlyA = rec(['Mean']), onlyB = rec(['Median household income']);
  const items = [{ n: 'A', record: onlyA }, { n: 'B', record: onlyB }, { n: 'both', record: both }];
  ok(CS.rank(items, 'mean vs median')[0].n === 'both', 'a record covering both sides comes first');
  ok(CS.rank([items[0], items[1]], 'mean vs median').map(x => x.n).join() === 'A,B', 'otherwise the best of each side');
  ok(CS.rank(items, 'mean').map(x => x.n)[0] === 'A', 'a plain query is not rearranged');
}

// Generated sharded index shape.
const box = { window: {} };
const manifestPath = path.join(root, 'search/manifest.js');
ok(Buffer.byteLength(fs.readFileSync(manifestPath)) <= 30000, 'search manifest within its limit');
vm.runInNewContext(fs.readFileSync(manifestPath, 'utf8'), box);
const K = box.window.KNOWLEDGE_CONCEPTS;
ok(Array.isArray(K.chunks) && K.chunks.length > 0, 'search manifest lists chunks');
for (const ref of K.chunks) {
  const chunkFile = path.join(root, ref.split('?')[0]);
  const bytes = Buffer.byteLength(fs.readFileSync(chunkFile));
  ok(bytes <= 60000, `search chunk ${ref} within limit (${bytes} bytes)`);
  vm.runInNewContext(fs.readFileSync(chunkFile, 'utf8'), box);
}
vm.runInNewContext(fs.readFileSync(path.join(root, 'pages.config.js'), 'utf8'), box);
assert.deepEqual([...K.fields], ['id', 'region', 'href', 'titleZh', 'titleEn', 'aliasesZh', 'aliasesEn', 'summaryZh', 'summaryEn']); checks++;
const pages = box.window.KNOWLEDGE_PAGES.filter(p => p.status === 'live' && p.category !== 'leetcode');
const paths = new Set(pages.map(p => p.path));
for (const r of K.concepts) {
  const where = r[2].split('#')[0];
  ok(paths.has(where) || where.startsWith(K.atlas), `concept ${r[0]} links to a live page or the atlas: ${r[2]}`);
}

// Ten everyday terms, both languages: first result's destination.
const tx = v => v == null ? [] : typeof v === 'string' ? [v] : [v.zh, v.en].filter(Boolean);
const items = [
  ...pages.map(p => ({ kind: 'page', href: p.path, record: CS.prepare({ titles: tx(p.title), aliases: [...(p.tags || []).flatMap(tx), ...(K.asks[p.path] || [])], texts: tx(p.desc) }) })),
  ...K.concepts.map(r => ({ kind: 'concept', href: r[2], record: CS.prepare({ titles: [r[3], r[4]], aliases: [...r[5], ...r[6]], texts: [r[7], r[8]] }) })),
];
// Ties as on the homepage: a page before a concept, except an essay page (KNOWLEDGE_ESSAYS), whose chapters go first.
const essays = new Set(box.window.KNOWLEDGE_ESSAYS || []);
const essayPaths = new Set(pages.filter(p => essays.has(p.slug)).map(p => p.path));
const tie = x => x.kind === 'page' ? (essayPaths.has(x.href) ? 2 : 0) : 1;
const first = q => CS.arrange(CS.rank(items, q).sort((x, y) => y.score - x.score || tie(x) - tie(y)), q, x => x.record)[0];
// A question must find what its content words find: a description that happens to contain them no longer comes first (2026-12-24).
for (const [q, href] of [['what is leverage', 'investment/portfolio/how-leverage-cuts-both-ways/'], ['标准差是什么意思', 'probability/statistics/what-standard-deviation-means/'],
  ['what does standard deviation mean', 'probability/statistics/what-standard-deviation-means/'], ['what is half-life', 'physics/modern/how-a-reactor-stays-critical/#ch1'],
  ['what is Gibbs free energy', 'chemistry/reactions/which-way-reactions-go/#ch4'], ['what is USB Power Delivery', 'computing/systems/how-thunderbolt-works/#ch7'],
  ['what is Sharpe ratio', 'investment/portfolio/how-much-risk-is-worth-taking/#ch3'], ['what is machine learning', 'computing/ml/what-a-neural-network-is/#ch1']]) {
  const hit = first(q);
  ok(hit && hit.href === href, `"${q}" opens ${href} (got ${hit && hit.href})`);
}
ok(CS.score(rec(['Leverage'], [], ['what leverage is']), 'what is leverage') === 95, 'a description hit does not hide the title');
// Hidden page phrases (search/page-phrases.json, 2026-12-24). Each opens its page, is needed (without the entry another result
// comes first), and stays out of the page: hidden keywords in HTML, meta tags or structured data would hurt us with search engines.
{
  const bare = (path, q) => items.map(x => x.kind === 'page' && x.href === path ? { ...x, record: (p => CS.prepare({ titles: tx(p.title), aliases: [...(p.tags || []).flatMap(tx), ...K.asks[path].filter(a => a !== q)], texts: tx(p.desc) }))(pages.find(p => p.path === path)) } : x);
  const without = (path, q) => CS.arrange(CS.rank(bare(path, q), q).sort((x, y) => y.score - x.score || tie(x) - tie(y)), q, x => x.record)[0];
  const read = f => fs.existsSync(path.join(root, f)) ? fs.readFileSync(path.join(root, f), 'utf8') : '';
  const flat = s => s.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ');
  for (const [p, list] of Object.entries(K.asks)) {
    // What a visitor can read: the page's text, without head, scripts, attributes and comments.
    const seen = html => flat(html.replace(/<head[\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ' ').replace(/<[^>]*>/g, ' '));
    const html = read(p + 'index.html'), text = seen(html) + flat(read(p + 'content.zh.md') + read(p + 'content.en.md'));
    ok(html, `${p} is built`);
    for (const q of list) {
      const hit = first(q), other = without(p, q), used = text.includes(flat(q));
      ok(hit && hit.kind === 'page' && hit.href === p, `"${q}" opens the page ${p} itself (got ${hit && hit.href})`);
      ok(!other || other.kind !== 'page' || other.href !== p, `"${q}" opens ${p} without search/page-phrases.json: remove it there`);
      for (const f of ['index.html', 'page.json', 'copy.zh.js', 'copy.en.js', 'i18n.js', 'layout.html']) ok(used || !flat(read(p + f)).includes(flat(q)), `"${q}" is in ${p}${f} although the text does not use it`);
      ok(used || !flat(read('index.html') + read('pages.config.js') + read('home-data.js')).includes(flat(q)), `"${q}" is on the home page or in pages.config.js`);
    }
  }
  const users = fs.readdirSync(path.join(root, 'scripts'), { recursive: true }).filter(f => /\.(cjs|js|mjs|py)$/.test(f) && !f.includes('node_modules') && read('scripts/' + f).includes('page-phrases'));
  assert.deepEqual(users, ['build-search-index.cjs'], 'only the search index build reads search/page-phrases.json'); checks++;
}
const expected = [
  ['傅里叶', 'Fourier', 'signal/transforms/fourier/'],
  ['利息', 'interest', 'investment/rates/'],
  // The mortgage essay has the tag 复利 / Compound interest; the lesson owns the words (2026-12-23).
  ['复利', 'compound interest', 'investment/rates/compound-interest/'],
  ['概率', 'probability', 'probability/'],
  ['熵', 'entropy', 'probability/stochastic/entropy/'],
  ['特征向量', 'eigenvector', 'math/linear-algebra/eigenvectors/'],
  ['光合作用', 'photosynthesis', 'biology/cells/photosynthesis/'],
  ['共振', 'resonance', 'physics/waves/resonance/'],
  ['正态分布', 'bell curve', 'probability/'],
  ['导数', 'derivative', 'math/calculus/derivative/'],
  // The entry page of computing/ml, live since 2026-12-23. The words are in its title and tags, not in a concept alias.
  ['神经网络', 'neural network', 'computing/ml/what-a-neural-network-is/'],
];
const landed = {};
for (const [zh, en, prefix] of expected) for (const q of [zh, en]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(prefix), `"${q}" opens ${prefix} (got ${hit && hit.href})`);
  landed[q] = `${hit.kind} ${hit.href}`;
}
// Essay chapters (2026-11-11): a confused person's words reach the chapter, not just the essay.
// "half-life", "inflation" and "herd immunity" were topics with no page before these essays.
const chapters = [
  ['辛普森悖论', "Simpson's paradox", 'probability/everyday/numbers-lie/#c5'],
  ['为什么平均数会骗人', 'why is the average misleading', 'probability/everyday/numbers-lie/#c8'],
  ['幸存者偏差', 'survivorship bias', 'probability/everyday/numbers-lie/#c3'],
  // The bare 半衰期 / half-life moved to how-a-reactor-stays-critical #ch1 (graph round 3, wave 2); the drug terms stay.
  ['药物半衰期', 'drug half-life', 'biology/body/body-in-balance/#ch2'],
  ['吃药为什么要按时', 'why take medicine at regular times', 'biology/body/body-in-balance/#ch2'],
  ['发烧', 'fever', 'biology/body/body-in-balance/#ch5'],
  ['群体免疫', 'herd immunity', 'biology/body/body-in-balance/#ch9'],
  // 疫苗 / vaccines moved to the vaccine essay (2026-11-11 second batch); herd immunity stays on body-in-balance.
  ['疫苗', 'vaccines', 'biology/body/how-vaccines-work/#ch2'],
  ['GPS 怎么定位', 'how does GPS work', 'tech/devices/inside-a-phone/#gps'],
  ['电池为什么冬天掉电快', 'why does my phone die in the cold', 'tech/devices/inside-a-phone/#battery'],
  ['屏幕为什么只有三种颜色', 'why do screens use only three colours', 'tech/devices/inside-a-phone/#screen'],
  ['钱是怎么来的', 'where does money come from', 'economics/money/where-money-comes-from/#ch1'],
  ['银行挤兑', 'bank run', 'economics/money/where-money-comes-from/#ch3'],
  ['通货膨胀', 'inflation', 'economics/money/where-money-comes-from/#ch4'],
  // Mortgage words moved to the mortgage essay (2026-11-11 second batch); its page top answers the broad question.
  ['房贷怎么还', 'how does a mortgage work', 'economics/money/where-a-mortgage-payment-goes/'],
  ['为什么投票结果不一样', 'why do voting methods give different winners', 'society/civics/same-votes-different-winner/#ch1'],
  ['阿罗不可能定理', "Arrow's impossibility theorem", 'society/civics/same-votes-different-winner/#ch6'],
  ['选区划分', 'gerrymandering', 'society/civics/same-votes-different-winner/#ch8'],
  ['逻辑门', 'logic gates', 'computing/systems/switches-that-compute/#ch1'],
  ['补码', "two's complement", 'computing/systems/switches-that-compute/#ch5'],
  ['0.1+0.2', '0.1 + 0.2', 'computing/systems/switches-that-compute/#ch10'],
];
// Gap audit 2026-11-11: a natural phrasing reaches the page or chapter that answers it
// (aliases, scaffolding, comparisons, scarcity-moves concepts, and the corrected landings).
chapters.push(
  ['导数是什么意思', 'what is a derivative', 'math/calculus/derivative/'],
  ['圆周率', 'pi', 'math/geometry/circle-intro/'],
  ['虚数', 'imaginary number', 'math/algebra/complex-numbers/'],
  ['期望值', 'expected value', 'probability/basics/expected-value/'],
  ['食物链', 'food chain', 'biology/ecology/food-web/'],
  ['水循环', 'how does rain form', 'earth/climate/water-cycle/'],
  ['线性回归', 'linear regression', 'probability/statistics/regression-correlation/'],
  ['哈希表', 'hash function', 'computing/algorithms/hashing/'],
  ['量子力学是什么', 'what is quantum mechanics', 'physics/modern/quantum-basics/'],
  ['蛋白质是怎么合成的', 'how are proteins made', 'biology/cells/dna-replication/'],
  ['电池是怎么工作的', 'how do batteries work', 'chemistry/reactions/electrochemistry/'],
  ['地震是怎么发生的', 'what causes earthquakes', 'earth/geo/plate-tectonics/'],
  ['平均数和中位数有什么区别', 'mean vs median', 'probability/'],
  ['分子和原子的区别', 'molecule vs atom', 'chemistry/matter/molecules-atoms/'],
  ['排列组合怎么区分', 'permutations vs combinations', 'probability/basics/counting-permutations/'],
  ['机会成本', 'opportunity cost', 'demos/scarcity-moves/#c1'],
  ['边际成本', 'marginal cost', 'demos/scarcity-moves/#c2'],
  ['沉没成本', 'sunk cost', 'demos/scarcity-moves/#c2'],
  ['比较优势', 'comparative advantage', 'demos/scarcity-moves/#c3'],
  ['经济衰退', 'recession', 'economics/macro/why-recessions-happen/'], // ruling 1 (2026-12-02): recession aliases moved off scarcity-moves #c8
  ['正态分布', 'normal distribution', 'probability/basics/binomial-normal/#step3'],
  ['算法', 'what is an algorithm', 'computing/algorithms/sorting/'],
  ['手机是怎么工作的', 'how do cell phones work', 'tech/devices/inside-a-phone/'],
  ['心脏是怎么工作的', 'how does the heart work', 'biology/body/blood-circulation/'],
  ['音阶', 'where do scales come from', 'math/applied/music-theory/#step0'],
  ['酸和碱', 'acids and bases', 'chemistry/solutions/ph-scale/'],
);
// Second essay batch (2026-11-11): black hole, vaccines, climate, sky, mortgage.
chapters.push(
  ['黑洞', 'black hole', 'earth/astronomy/what-is-a-black-hole/#ch1'],
  ['史瓦西半径', 'Schwarzschild radius', 'earth/astronomy/what-is-a-black-hole/#ch1'],
  ['天为什么是蓝的', 'why is the sky blue', 'physics/optics/why-the-sky-is-blue/'],
  ['瑞利散射', 'Rayleigh scattering', 'physics/optics/why-the-sky-is-blue/#ch1'],
  ['打疫苗', 'vaccination', 'biology/body/how-vaccines-work/#ch2'],
  ['疫苗有效率', 'vaccine efficacy', 'biology/body/how-vaccines-work/#ch4'],
  ['温室效应', 'greenhouse effect', 'earth/climate/why-the-planet-warms/#ch2'],
  ['气候敏感度', 'climate sensitivity', 'earth/climate/why-the-planet-warms/#ch5'],
  ['二氧化碳饱和', 'CO2 saturation', 'earth/climate/why-the-planet-warms/#ch4'],
  ['房贷', 'mortgage', 'economics/money/where-a-mortgage-payment-goes/'],
  ['等额本息', 'equal payment repayment', 'economics/money/where-a-mortgage-payment-goes/#ch4'],
  ['等额本金', 'equal principal repayment', 'economics/money/where-a-mortgage-payment-goes/#ch4'],
  ['提前还款', 'mortgage prepayment', 'economics/money/where-a-mortgage-payment-goes/#ch5'],
  ['还款计划表', 'amortization', 'economics/money/where-a-mortgage-payment-goes/#ch3'],
  ['年化利率', 'APR', 'economics/money/where-a-mortgage-payment-goes/#ch7'],
);
// Food section (2026-11-12): fermented tofu and century egg.
const TOFU = 'food/flavor/why-fermented-tofu-tastes-good/';
chapters.push(
  ['酱豆腐', 'fermented tofu', TOFU],
  ['腐乳为什么好吃', 'why does fermented tofu taste good', TOFU],
  ['豆腐乳', 'sufu', TOFU + '#ch1'],
  ['鲜味', 'umami', TOFU + '#ch3'],
  ['味精', 'MSG', TOFU + '#ch3'],
  ['水分活度', 'water activity', TOFU + '#ch4'],
  ['松花蛋', 'century egg', TOFU + '#ch6'],
  ['皮蛋为什么是黑的', 'why is century egg black', TOFU + '#ch6'],
  ['臭豆腐为什么臭', 'why does stinky tofu smell', TOFU + '#ch8'],
  ['皮蛋有铅吗', 'does century egg contain lead', TOFU + '#ch9'],
);
const SOY = 'food/flavor/how-soy-sauce-gets-its-flavor/';
chapters.push(
  ['酱油', 'soy sauce', SOY],
  ['酱油是怎么做的', 'how is soy sauce made', SOY],
  ['米曲霉', 'what is koji', SOY + '#ch2'],
  ['酱油为什么加小麦', 'tamari vs soy sauce', SOY + '#ch3'],
  ['酱油为什么是黑的', 'why is soy sauce brown', SOY + '#ch5'],
  ['生抽和老抽的区别', 'light vs dark soy sauce', SOY + '#ch5'],
  ['氨基酸态氮是什么', 'soy sauce grade', SOY + '#ch7'],
  ['配制酱油', 'naturally brewed soy sauce', SOY + '#ch8'],
  ['酱油为什么那么咸', 'sodium in soy sauce', SOY + '#ch9'],
);
// Storage series (2026-11-14): what a drive is made of (S1) and SATA (S2). 固态硬盘为什么比机械硬盘快 moved
// here from why-nvme-is-fast #ch1; the seek-time words belong to S1 #ch2, not S2's NCQ chapter.
const DRIVE = 'computing/systems/what-a-drive-is-made-of/', SATA = 'computing/systems/how-sata-works/';
chapters.push(
  ['4K 对齐', 'what is LBA', DRIVE + '#ch1'],
  ['机械硬盘为什么慢', 'seek time', DRIVE + '#ch2'],
  ['硬盘寻道时间', 'hard drive seek time', DRIVE + '#ch2'],
  ['叠瓦盘', 'SMR drive', DRIVE + '#ch3'],
  ['HAMR 是什么', 'HAMR', DRIVE + '#ch3'],
  ['QLC 是什么', 'what is QLC', DRIVE + '#ch4'],
  ['QLC 寿命', 'SSD lifespan', DRIVE + '#ch5'],
  ['硬盘为什么会坏', 'how long does an SSD last', DRIVE + '#ch5'],
  ['磨损均衡', 'flash translation layer', DRIVE + '#ch6'],
  ['M.2 接口是不是都是 NVMe', 'is M.2 always NVMe', DRIVE + '#ch7'],
  ['机械硬盘和固态硬盘区别', 'SSD vs HDD', DRIVE + '#ch8'],
  ['固态硬盘为什么比机械硬盘快', 'why is an SSD faster than a hard drive', DRIVE + '#ch8'],
  ['最大的硬盘有多大', 'largest hard drive', DRIVE + '#ch9'],
  ['SATA 是什么', 'what is SATA', SATA + '#ch1'],
  ['IDE 和 SATA 区别', 'IDE vs SATA', SATA + '#ch2'],
  ['8b/10b', '8b10b', SATA + '#ch3'],
  ['FIS 是什么', 'what is a FIS', SATA + '#ch4'],
  ['NCQ', 'native command queuing', SATA + '#ch5'],
  ['DevSleep', 'SATA hot plug', SATA + '#ch6'],
  ['eSATA', 'port multiplier', SATA + '#ch7'],
  ['SATA 为什么只有 6Gb/s', 'why is SATA only 6 Gb/s', SATA + '#ch8'],
  ['SATA 会被淘汰吗', 'is SATA dead', SATA + '#ch9'],
  ['硬盘规格怎么看', 'how to read a hard drive spec sheet', SATA + '#ch10'],
);
// Storage series S3 (2026-11-14): SAS. SAS 和 SATA 能混用吗 and SAS 盘能插 SATA 口吗 moved here from S1 #ch7 on 2026-11-15:
// S3 #ch7 (why a SAS bay takes a SATA drive) answers them directly.
const SAS = 'computing/systems/how-sas-works/';
chapters.push(
  ['SAS 和 SATA 区别', 'SAS vs SATA', SAS + '#ch1'],
  ['SAS 硬盘是什么', 'what is SAS', SAS + '#ch1'],
  ['SCSI 命令', 'SCSI command', SAS + '#ch2'],
  ['CDB', 'what is a LUN', SAS + '#ch2'],
  ['SSP 帧', 'SAS frame structure', SAS + '#ch3'],
  ['双端口硬盘', 'dual-port SSD', SAS + '#ch4'],
  ['SAS 扩展器', 'SAS expander', SAS + '#ch5'],
  ['宽端口', 'SAS wide port', SAS + '#ch6'],
  ['STP 是什么', 'SATA drive in SAS backplane', SAS + '#ch7'],
  ['T10 PI', 'silent data corruption', SAS + '#ch8'],
  ['数据完整性校验', 'T10 DIF', SAS + '#ch8'],
  ['24G SAS', '24G SAS speed', SAS + '#ch9'],
  ['SAS 会被淘汰吗', 'is SAS dead', SAS + '#ch10'],
  ['SAS 规格怎么看', 'how to read SAS specs', SAS + '#ch11'],
  ['SAS 和 SATA 能混用吗', 'can SAS and SATA mix', SAS + '#ch7'],
  ['SAS 盘能插 SATA 口吗', 'SAS drive in SATA port', SAS + '#ch7'],
);
// Storage series S4 (2026-11-15): USB drives. 移动硬盘盒怎么工作 stays on S1 #ch7, which owns it.
const USB = 'computing/systems/how-usb-drives-talk/';
chapters.push(
  ['移动硬盘是怎么工作的', 'how does a USB external drive work', USB + '#ch1'],
  ['硬盘盒', 'SSD enclosure', USB + '#ch1'],
  ['USB 2.0 为什么这么慢', 'USB 2.0 max speed', USB + '#ch2'],
  ['USB 3.2 Gen 2x2 是什么', 'USB 3.2 Gen 2x2', USB + '#ch3'],
  ['40Gbps', 'USB 3.0 vs 3.1 vs 3.2', USB + '#ch3'],
  ['Bulk-Only 是什么', 'USB bulk-only transport', USB + '#ch4'],
  ['什么是 UASP', 'what is UASP', USB + '#ch5'],
  ['移动硬盘为什么这么慢', 'why is my external SSD slow', USB + '#ch6'],
  ['移动固态为什么跑不满', 'USB enclosure bottleneck', USB + '#ch6'],
  ['硬盘盒发热降速', 'external SSD thermal throttling', USB + '#ch7'],
  ['U 盘为什么慢', 'why is my USB flash drive slow', USB + '#ch9'],
  ['SD 卡速度', 'SD card speed', USB + '#ch9'],
  ['USB4 v2 是什么', 'fastest USB in 2026', USB + '#ch10'],
  ['移动硬盘参数怎么看', 'how to read USB speed labels', USB + '#ch11'],
);
// Storage series S5 (2026-11-15): network storage. 多路径是什么 / multipath storage stay on S3 #ch4; replication, consensus and
// latency words stay on distributed-systems and tcp-congestion.
const NET = 'computing/systems/storage-over-a-network/';
chapters.push(
  ['NAS 和 SAN 区别', 'NAS vs SAN', NET + '#ch1'],
  ['什么是 SAN', 'what is a SAN', NET + '#ch1'],
  ['块存储 文件存储 对象存储 区别', 'block vs file vs object storage', NET + '#ch1'],
  ['NAS 用什么协议', 'what is a NAS', NET + '#ch2'],
  ['iSCSI 是什么', 'iSCSI', NET + '#ch3'],
  ['光纤通道', 'Fibre Channel', NET + '#ch4'],
  ['网络存储延迟', 'network storage latency', NET + '#ch5'],
  ['RDMA 是什么', 'RDMA', NET + '#ch6'],
  ['RoCE', 'what is RoCE', NET + '#ch6'],
  ['什么是 NVMe-oF', 'NVMe over Fabrics', NET + '#ch7'],
  ['NVMe over TCP', 'what is NVMe over TCP', NET + '#ch7'],
  ['多路径', 'multipath', NET + '#ch8'],
  ['三副本', 'erasure coding vs replication', NET + '#ch9'],
  ['纠删码', 'erasure coding', NET + '#ch9'],
  ['Ultra Ethernet 是什么', 'Ultra Ethernet', NET + '#ch10'],
  ['网络存储参数怎么看', 'how to read network storage specs', NET + '#ch11'],
);
// Bus series B1, B2, B6 (2026-11-15). B1 owns the generic PCIe words; why-nvme-is-fast keeps the storage-specific ones
// (PCIe 4.0 5.0 6.0 SSD 速度, MSI-X 中断). USB4 和雷电区别 / Thunderbolt vs USB4 moved from S4 #ch8 to B6 #ch9.
// 芯粒 / chiplets reach B2 #ch7 through its title only: the unregistered draft why-chips-are-hard lists them as aliases.
const PCIE = 'computing/systems/how-pcie-works/', WIRED = 'computing/systems/how-a-computer-is-wired/', TB = 'computing/systems/how-thunderbolt-works/';
chapters.push(
  ['PCIe 是什么', 'what is PCIe', PCIE + '#ch1'],
  ['PCIe', 'PCI Express', PCIE + '#ch1'],
  ['PCIe 通道', 'PCIe lanes', PCIE + '#ch2'],
  ['显卡插 x8 会慢吗', 'x16 vs x8', PCIE + '#ch2'],
  ['PCIe 4.0 和 5.0 区别', 'PCIe 4.0 vs 5.0', PCIE + '#ch2'],
  ['TLP 是什么', 'what is a TLP', PCIE + '#ch3'],
  ['PCIe 流控', 'PCIe flow control', PCIE + '#ch4'],
  ['PCIe 重传', 'PCIe replay', PCIE + '#ch5'],
  ['PCIe 枚举', 'what is a BAR', PCIE + '#ch6'],
  ['MSI 中断', 'what is MSI', PCIE + '#ch7'],
  ['重定时器', 'what is a retimer', PCIE + '#ch8'],
  ['PAM4 是什么', 'what is PAM4', PCIE + '#ch9'],
  ['FLIT 是什么', 'what is a FLIT', PCIE + '#ch10'],
  ['PCIe 8.0', 'PCIe 7.0', PCIE + '#ch11'],
  ['PCIe 为什么每代翻倍', 'why PCIe doubles every generation', PCIE + '#ch12'],
  ['共享总线', 'shared bus', WIRED + '#ch1'],
  ['总线', 'computer bus', WIRED + '#ch1'],
  ['反射波', 'reflected wave switching', WIRED + '#ch2'],
  ['南桥 北桥', 'northbridge southbridge', WIRED + '#ch3'],
  ['NUMA 是什么', 'what is NUMA', WIRED + '#ch4'],
  ['主板 芯片组', 'chipset', WIRED + '#ch5'],
  ['主板上的 PCIe 是从哪来的', 'what is DMI', WIRED + '#ch5'],
  ['环形总线 网格', 'ring bus', WIRED + '#ch6'],
  ['芯粒 die-to-die', 'chiplets', WIRED + '#ch7'],
  ['UCIe 是什么', 'UCIe', WIRED + '#ch7'],
  ['I2C 是什么', 'I2C pull-up', WIRED + '#ch8'],
  ['上拉电阻', 'what is I2C', WIRED + '#ch8'],
  ['UCIe 4.0', 'hybrid bonding', WIRED + '#ch9'],
  ['电脑内部结构', 'how are computer parts connected', WIRED + '#ch10'],
  ['USB-C 引脚定义', 'USB-C pinout', TB + '#ch1'],
  ['USB4 隧道是什么', 'USB4 tunneling', TB + '#ch2'],
  ['扩展坞带宽怎么分', 'dock bandwidth sharing', TB + '#ch3'],
  ['雷电串联', 'Thunderbolt daisy chain', TB + '#ch4'],
  ['PAM3 是什么', 'what is PAM3', TB + '#ch5'],
  ['USB-C 接显示器', 'DP Alt Mode', TB + '#ch6'],
  ['PD 快充协议', 'USB Power Delivery', TB + '#ch7'],
  ['DMA 攻击', 'Thunderbolt DMA attack', TB + '#ch8'],
  ['雷电 4 和雷电 5 区别', 'Thunderbolt 5', TB + '#ch9'],
  ['USB4 和雷电区别', 'Thunderbolt vs USB4', TB + '#ch9'],
  ['雷电 5 普及了吗', 'Thunderbolt 5 adoption', TB + '#ch10'],
  ['雷电接口是什么', 'what is Thunderbolt', TB + '#ch11'],
  ['USB-C 能干什么', 'what can USB-C do', TB + '#ch11'],
);
// Architecture series A2 (2026-11-15). L1 L2 L3 缓存, 缓存行, 组相联缓存, cache line and set associative cache moved from
// why-compute-waits-for-memory #ch2 (TASK-arch-series.md "One word, one owner"); that chapter keeps 缓存命中率, cache hierarchy
// and the locality words. Plain 缓存 / cache stay with switches-that-compute #ch11. 缓存一致性 / cache coherence / MESI 协议 /
// MOESI are left for A5 (no result until it is registered).
const CACHE = 'computing/systems/how-cpu-caches-work/', MEMW = 'computing/systems/why-compute-waits-for-memory/';
chapters.push(
  ['L1 L2 L3 缓存', 'L1 L2 L3 cache', CACHE + '#ch1'],
  ['CPU 缓存是什么', 'what is CPU cache', CACHE + '#ch1'],
  ['缓存行', 'cache line', CACHE + '#ch2'],
  ['直接映射', 'direct mapped cache', CACHE + '#ch2'],
  ['组相联', 'set associative cache', CACHE + '#ch3'],
  ['缓存未命中 三种', 'cache miss types', CACHE + '#ch3'],
  ['LRU 替换', 'pseudo LRU', CACHE + '#ch4'],
  ['伪 LRU', 'LRU', CACHE + '#ch4'],
  ['写回 写直达', 'write-back vs write-through', CACHE + '#ch5'],
  ['包含式 独占式 L3', 'inclusive vs exclusive cache', CACHE + '#ch6'],
  ['为什么 L1 这么小', 'why is L1 cache so small', CACHE + '#ch7'],
  ['VIPT', 'virtually indexed physically tagged', CACHE + '#ch7'],
  ['硬件预取', 'cache prefetching', CACHE + '#ch8'],
  ['伪共享', 'false sharing', CACHE + '#ch9'],
  ['MESI 状态', 'MESI states', CACHE + '#ch9'],
  ['追指针测试', 'pointer chasing benchmark', CACHE + '#ch10'],
  ['3D V-Cache', 'stacked cache', CACHE + '#ch11'],
  ['怎么看 CPU 缓存参数', 'how to read CPU cache specs', CACHE + '#ch12'],
  ['缓存命中率', 'cache hierarchy', MEMW + '#ch2'],
  ['空间局部性', 'spatial locality', MEMW + '#ch2'],
);
// Architecture series A1 and A3 (2026-11-15). 指令集 / ISA / instruction set, CPU 怎么执行程序 / how a CPU runs a program, 机器码 /
// machine code moved from switches-that-compute #ch9 to A1 #ch1 / #ch3, 流水线 / pipelining from switches #ch11 to A1 #ch6; switches
// #ch9 keeps the program counter, fetch-decode-execute and von Neumann words, #ch4 keeps 电路关键路径 / critical path in digital circuits (the bare name went to why-projects-run-late, 2026-12-23). The exact English
// title "how a CPU runs a program" opens the A1 page top. A3 owns Belady 异常 / Belady's anomaly; A2 #ch4 keeps Belady 最优替换 / LRU.
const A1 = 'computing/systems/how-a-cpu-runs-a-program/', A3 = 'computing/systems/how-virtual-memory-works/', SW = 'computing/systems/switches-that-compute/';
chapters.push(
  ['指令集', 'instruction set', A1 + '#ch1'],
  ['指令集是什么', 'what is an ISA', A1 + '#ch1'],
  ['CPU 怎么执行程序', 'ISA', A1 + '#ch1'],
  ['RISC-V 指令格式', 'RISC-V instruction formats', A1 + '#ch2'],
  ['RISC-V 是什么', 'what is RISC-V', A1 + '#ch2'],
  ['机器码', 'machine code', A1 + '#ch3'],
  ['数据通路', 'datapath', A1 + '#ch4'],
  ['单周期 CPU', 'single cycle CPU', A1 + '#ch4'],
  ['单周期为什么慢', 'what sets the clock period', A1 + '#ch5'],
  ['五级流水线', 'five-stage pipeline', A1 + '#ch6'],
  ['流水线', 'pipelining', A1 + '#ch6'],
  ['数据冒险', 'data hazard', A1 + '#ch7'],
  ['控制冒险', 'control hazard', A1 + '#ch8'],
  ['分支为什么慢', 'branch penalty', A1 + '#ch8'],
  ['CPU 性能公式', 'iron law of performance', A1 + '#ch9'],
  ['CISC 和 RISC 区别', 'CISC vs RISC', A1 + '#ch10'],
  ['微操作 µop', 'micro-ops', A1 + '#ch10'],
  ['RVA23', 'Intel APX', A1 + '#ch11'],
  ['比较 CPU 性能看什么', 'how to compare CPU performance', A1 + '#ch12'],
  ['程序计数器', 'fetch decode execute', SW + '#ch9'],
  ['冯·诺依曼结构', 'von Neumann architecture', SW + '#ch9'],
  ['电路关键路径', 'critical path in digital circuits', SW + '#ch4'],
  ['虚拟内存是什么', 'what is virtual memory', A3 + '#ch1'],
  ['为什么需要虚拟内存', 'virtual memory', A3 + '#ch1'],
  ['页表', 'page table', A3 + '#ch2'],
  ['多级页表', 'multi-level page table', A3 + '#ch2'],
  ['四级页表', 'four-level paging', A3 + '#ch3'],
  ['TLB 是什么', 'what is a TLB', A3 + '#ch4'],
  ['TLB 缺失代价', 'page walk cache', A3 + '#ch5'],
  ['大页', 'huge pages', A3 + '#ch6'],
  ['缺页', 'page fault', A3 + '#ch7'],
  ['页面置换', "Belady's anomaly", A3 + '#ch8'],
  ['Belady 异常', 'page replacement', A3 + '#ch8'],
  ['写时复制', 'copy-on-write', A3 + '#ch9'],
  ['fork 为什么快', 'why is fork fast', A3 + '#ch9'],
  ['上下文切换 TLB', 'KPTI', A3 + '#ch10'],
  ['嵌套页表 虚拟化', 'nested paging', A3 + '#ch11'],
  ['安卓 16 KB 页', '16 KB page size', A3 + '#ch12'],
  ['怎么看缺页次数', 'how to measure TLB misses', A3 + '#ch13'],
  ['Belady 最优替换', 'Belady optimal replacement', CACHE + '#ch4'],
);
// Architecture series A4 and A5 (2026-11-15). A4 owns the branch-prediction, out-of-order and speculation words (推测执行 /
// speculative execution on #ch8; A3 never carried them); plain 分支预测 / branch prediction sit on #ch1 so the chapter beats the
// page tag. A5 takes 缓存一致性 / cache coherence (#ch1) and MESI 协议 / MOESI / MSI 协议 / 总线窥探 (#ch3), unowned until now; A2 keeps
// 伪共享 / false sharing / MESI 状态 (#ch9), how-pcie-works #ch7 keeps plain MSI. 取指 译码 执行 left why-compute-waits-for-memory #ch1
// (Antigravity edition, specs/reviews/why-compute-waits-for-memory-fetch-decode-alias-20261115.md), so switches #ch9 owns it.
const A4 = 'computing/systems/how-a-cpu-guesses-ahead/', A5 = 'computing/systems/how-cores-share-memory/';
chapters.push(
  ['分支预测', 'branch prediction', A4 + '#ch1'],
  ['分支预测器', 'branch predictor', A4 + '#ch1'],
  ['为什么猜错越来越贵', 'branch misprediction cost', A4 + '#ch1'],
  ['为什么排序后的数组处理更快', 'why is a sorted array faster', A4 + '#ch2'],
  ['2 位饱和计数器', 'two-bit saturating counter', A4 + '#ch2'],
  ['gshare', 'global history', A4 + '#ch3'],
  ['TAGE', 'TAGE predictor', A4 + '#ch4'],
  ['返回地址栈', 'return address stack', A4 + '#ch5'],
  ['超标量', 'superscalar', A4 + '#ch6'],
  ['乱序执行', 'out-of-order execution', A4 + '#ch7'],
  ['寄存器重命名', 'register renaming', A4 + '#ch7'],
  ['Tomasulo', 'Tomasulo algorithm', A4 + '#ch7'],
  ['重排序缓冲 ROB', 'reorder buffer', A4 + '#ch8'],
  ['推测执行', 'speculative execution', A4 + '#ch8'],
  ['乱序窗口', 'out-of-order window', A4 + '#ch9'],
  ['幽灵漏洞 Spectre', 'Spectre', A4 + '#ch10'],
  ['Retbleed', 'Branch Privilege Injection', A4 + '#ch11'],
  ['怎么减少分支预测失败', 'how to reduce branch mispredictions', A4 + '#ch12'],
  ['缓存一致性', 'cache coherence', A5 + '#ch1'],
  ['单写多读', 'SWMR', A5 + '#ch2'],
  ['MESI 协议', 'MESI protocol', A5 + '#ch3'],
  ['MOESI', 'MSI 协议', A5 + '#ch3'],
  ['总线窥探', 'bus snooping', A5 + '#ch3'],
  ['目录协议', 'snooping vs directory', A5 + '#ch4'],
  ['为什么多线程加法结果不对', 'race condition', A5 + '#ch5'],
  ['竞态条件', 'is i++ thread safe', A5 + '#ch5'],
  ['原子操作', 'atomic operations', A5 + '#ch6'],
  ['CAS 比较并交换', 'compare and swap', A5 + '#ch6'],
  ['LL/SC', 'load-linked store-conditional', A5 + '#ch6'],
  ['核间延迟', 'core-to-core latency', A5 + '#ch7'],
  ['内存模型', 'memory model', A5 + '#ch8'],
  ['顺序一致性', 'sequential consistency', A5 + '#ch8'],
  ['内存屏障', 'memory barrier', A5 + '#ch9'],
  ['x86 和 ARM 内存序', 'TSO vs weak ordering', A5 + '#ch9'],
  ['TSO', 'acquire release', A5 + '#ch9'],
  ['自旋锁', 'MCS lock', A5 + '#ch10'],
  ['MCS 锁', 'spinlock', A5 + '#ch10'],
  ['一致性域', 'how many cores share coherent memory', A5 + '#ch11'],
  ['多线程共享变量怎么写', 'how to write shared data in multithreaded code', A5 + '#ch12'],
  ['取指 译码 执行', 'fetch decode execute', SW + '#ch9'],
  ['伪共享', 'MESI states', CACHE + '#ch9'],
);
// Bus series B3 and B4 (2026-11-15). B3 owns the DDR words (DDR5, CL 值, 内存频率, row hammer, LPDDR5X, GDDR7, CAMM2, MRDIMM, 片上 ECC;
// its page tags 内存 / 内存条 / DRAM open its page top); B4 owns the CXL, NVLink / NVSwitch / UALink and all-reduce words, with plain
// CXL on #ch3 and plain NVLink on #ch8 so the chapter beats the page tag. CXL 内存池 / CXL memory pooling moved from
// why-compute-waits-for-memory #ch10 to B4 #ch6, NVLink 带宽 / NVLink vs PCIe from its #ch9 to B4 #ch8 (Antigravity edition, note in
// specs/reviews/why-compute-waits-for-memory-cxl-nvlink-alias-move-20261115.md).
const B3 = 'computing/systems/how-memory-talks/', B4 = 'computing/systems/coherent-interconnects/';
chapters.push(
  ['内存条是怎么工作的', 'how does DRAM work', B3],
  ['DRAM 为什么要刷新', 'DRAM refresh', B3 + '#ch1'],
  ['内存 bank 是什么', 'row buffer', B3 + '#ch2'],
  ['行缓冲', 'DRAM address mapping', B3 + '#ch2'],
  ['内存时序 CL tRCD tRP', 'row hit row miss row conflict', B3 + '#ch3'],
  ['CL 值越高越慢吗', 'CAS latency', B3 + '#ch4'],
  ['DDR5 和 DDR4 区别', 'DDR5 vs DDR4', B3 + '#ch4'],
  ['DDR5 子通道', 'DDR5 subchannels', B3 + '#ch5'],
  ['bank 组', 'bank group', B3 + '#ch6'],
  ['插四根内存为什么降频', 'why four DIMMs run slower', B3 + '#ch7'],
  ['内存训练', 'memory training', B3 + '#ch7'],
  ['DDR5 自带 ECC 吗', 'on-die ECC', B3 + '#ch8'],
  ['ECC 内存', 'is DDR5 ECC memory', B3 + '#ch8'],
  ['LPDDR5X', 'CAMM2', B3 + '#ch9'],
  ['MRDIMM', 'GDDR7 PAM3', B3 + '#ch9'],
  ['行锤 row hammer', 'row hammer', B3 + '#ch10'],
  ['DDR6', 'LPDDR6', B3 + '#ch11'],
  ['怎么看内存条参数', 'how to read memory module specs', B3 + '#ch12'],
  ['零拷贝', 'zero-copy', B4 + '#ch1'],
  ['家代理', 'home agent', B4 + '#ch2'],
  ['CXL 是什么', 'what is CXL', B4 + '#ch3'],
  ['CXL', 'CXL flit', B4 + '#ch3'],
  ['CXL Type 3', 'CXL device types', B4 + '#ch4'],
  ['CXL 内存扩展', 'CXL memory expansion', B4 + '#ch5'],
  ['CXL 内存池', 'memory pooling', B4 + '#ch6'],
  ['内存池化', 'CXL memory pooling', B4 + '#ch6'],
  ['背向作废', 'back-invalidate', B4 + '#ch7'],
  ['NVLink 是什么', 'NVLink', B4 + '#ch8'],
  ['NVSwitch', 'NVL72', B4 + '#ch8'],
  ['NVLink 带宽', 'NVLink vs PCIe', B4 + '#ch8'],
  ['环形 all-reduce', 'ring all-reduce', B4 + '#ch9'],
  ['all-reduce', 'all-reduce 是什么', B4 + '#ch9'],
  ['scale-up scale-out', 'scale-up vs scale-out', B4 + '#ch10'],
  ['UALink', 'hierarchical all-reduce', B4 + '#ch10'],
  ['Grace Hopper', 'MI300A', B4 + '#ch11'],
  ['CXL 4.0', 'UALink 2.0', B4 + '#ch12'],
  ['怎么看懂一套互连', 'how to judge an interconnect', B4 + '#ch13'],
);
// Architecture series A6 and the boot essay (2026-11-15). A6 owns the CUDA / SIMT words (warp, occupancy, divergence, coalescing, bank
// conflicts, MMA formats, quad shading, GPU memory hierarchy); its page tags GPU and CUDA open its page top. Near-ties kept after the
// one-click check: "GPU cache coherence" (#ch10) while plain cache coherence / 缓存一致性 stay on how-cores-share-memory, and "GPU shared
// memory" (#ch6) while "shared memory bus bottleneck" stays on why-compute-waits-for-memory #ch5 and "coherent shared memory" on
// coherent-interconnects #ch1. The memory essay keeps 张量核 / tensor core and GPU vs CPU. The boot essay owns the firmware words; #ch8 takes
// "Secure Boot chain of trust" / 安全启动信任链, never the bare "chain of trust" (reserved for a-secret-in-public #ch6); #ch3 keeps SPI flash /
// quad SPI read while plain SPI / SPI bus stay on how-a-computer-is-wired #ch8; 内存训练 stays on how-memory-talks #ch7, PCIe 枚举 on how-pcie-works #ch6.
const A6 = 'computing/systems/how-a-gpu-computes/', BOOT = 'computing/systems/how-a-computer-boots/';
chapters.push(
  ['GPU', 'CUDA', A6],
  ['GPU 是怎么工作的', 'how does a GPU work', A6 + '#ch1'],
  ['显卡是怎么工作的', 'why are GPUs fast', A6 + '#ch1'],
  ['线程束', 'warp', A6 + '#ch2'],
  ['SIMT', 'CUDA thread block', A6 + '#ch2'],
  ['占用率', 'occupancy', A6 + '#ch3'],
  ['分支发散', 'warp divergence', A6 + '#ch4'],
  ['合并访存', 'memory coalescing', A6 + '#ch5'],
  ['bank 冲突', 'shared memory bank conflict', A6 + '#ch6'],
  ['GPU 共享内存', 'GPU shared memory', A6 + '#ch6'],
  ['GEMM 怎么写快', 'fast GEMM kernel', A6 + '#ch7'],
  ['FP8 E4M3 E5M2', 'm16n8k16', A6 + '#ch8'],
  ['2×2 像素组', 'quad shading', A6 + '#ch9'],
  ['GPU 为什么不做缓存一致性', 'GPU cache coherence', A6 + '#ch10'],
  ['B300', 'AMD MI455X', A6 + '#ch11'],
  ['GPU 代码为什么慢', 'why is my GPU code slow', A6 + '#ch12'],
  ['缓存一致性', 'cache coherence', A5 + '#ch1'],
  ['张量核', 'tensor core', 'computing/systems/why-compute-waits-for-memory/#ch6'],
  ['开机', 'firmware', BOOT],
  ['电脑开机过程', 'how does a computer boot', BOOT + '#ch1'],
  ['上电时序', 'PWR_OK', BOOT + '#ch1'],
  ['复位向量', 'reset vector', BOOT + '#ch2'],
  ['SPI 闪存', 'quad SPI read', BOOT + '#ch3'],
  ['BIOS 芯片', 'SPI flash', BOOT + '#ch3'],
  ['SPI', 'SPI bus', 'computing/systems/how-a-computer-is-wired/#ch8'],
  ['硬件信任根', 'Boot Guard', BOOT + '#ch4'],
  ['用缓存当内存', 'sleep vs hibernate', BOOT + '#ch5'],
  ['内存训练', 'memory training', 'computing/systems/how-memory-talks/#ch7'],
  ['BIOS', 'legacy BIOS vs UEFI', BOOT + '#ch6'],
  ['UEFI', 'ACPI tables', BOOT + '#ch6'],
  ['PCIe 枚举', 'PCIe enumeration', 'computing/systems/how-pcie-works/#ch6'],
  ['GPT 分区表', 'GPT vs MBR', BOOT + '#ch7'],
  ['安全启动信任链', 'Secure Boot chain of trust', BOOT + '#ch8'],
  ['安全启动', 'shim bootloader', BOOT + '#ch8'],
  ['BlackLotus', 'dbx revocation', BOOT + '#ch9'],
  ['度量启动', 'TPM PCR', BOOT + '#ch10'],
  ['多核启动', 'INIT-SIPI-SIPI', BOOT + '#ch11'],
  ['可信固件 TF-A', 'TF-A', BOOT + '#ch12'],
  ['安全启动证书过期', 'Pluton', BOOT + '#ch13'],
  ['电脑开不了机', 'computer will not boot', BOOT + '#ch14'],
);
// OS and pixels essays (2026-11-15, OS/pixels registrar). The OS essay leaves RDMA to storage-over-a-network #ch6 and keeps only
// DMA 是什么 / what is DMA (bare DMA is unowned: it ties at 80 between the OS essay #ch7 and how-pcie-works #ch7, not pinned); its
// "kernel bypass" (#ch12) and storage-over-a-network's "kernel bypass zero copy" (#ch6) each land on their own chapter. Plain 中断 /
// interrupt and io_uring were unowned and now open #ch5 and #ch11; 操作系统 / operating system open #ch1 (they tied between two page tags).
// The pixels essay leaves the DSC definitions to how-thunderbolt-works #ch6, which now also takes bare DSC, 显示流压缩 and Display Stream
// Compression (they had no owner and returned nothing); it keeps DSC 有损吗 / is DSC lossy / 视觉无损 / visually lossless on #ch7. Its page
// tag 显卡 / Graphics Cards would take bare 显卡, so 显卡 / graphics card are aliases of how-a-gpu-computes #ch1.
const OSP = 'computing/systems/how-the-os-talks-to-hardware/', PIX = 'computing/systems/how-pixels-reach-a-screen/';
chapters.push(
  ['操作系统', 'operating system', OSP + '#ch1'],
  ['操作系统怎么和硬件通信', 'how does the OS talk to hardware', OSP + '#ch1'],
  ['用户态和内核态', 'user mode vs kernel mode', OSP + '#ch1'],
  ['系统调用', 'what is a syscall', OSP + '#ch2'],
  ['系统调用开销', 'syscall cost', OSP + '#ch3'],
  ['MMIO 是什么', 'memory-mapped I/O', OSP + '#ch4'],
  ['中断', 'interrupt', OSP + '#ch5'],
  ['软中断', 'what is an APIC', OSP + '#ch5'],
  ['NAPI', 'interrupt coalescing', OSP + '#ch6'],
  ['DMA 是什么', 'what is DMA', OSP + '#ch7'],
  ['描述符环', 'descriptor ring', OSP + '#ch7'],
  ['DMA 重映射', 'IOVA', OSP + '#ch8'],
  ['IOMMU 是什么', 'IOMMU', 'computing/systems/how-thunderbolt-works/#ch8'],
  ['驱动模型', 'driver probe', OSP + '#ch9'],
  ['页缓存', 'page cache', OSP + '#ch10'],
  ['io_uring', 'epoll', OSP + '#ch11'],
  ['内核旁路', 'kernel bypass', OSP + '#ch12'],
  ['DPDK', 'SR-IOV', OSP + '#ch12'],
  ['RDMA 是什么', 'RDMA', 'computing/systems/storage-over-a-network/#ch6'],
  ['RoCE', 'kernel bypass zero copy', 'computing/systems/storage-over-a-network/#ch6'],
  ['Rust 写驱动', 'Rust in the Linux kernel', OSP + '#ch13'],
  ['程序卡在 I/O 上', 'I/O performance troubleshooting', OSP + '#ch14'],
  ['显示器是怎么工作的', 'how does a monitor work', PIX + '#ch1'],
  ['帧缓冲', 'framebuffer', PIX + '#ch1'],
  ['像素时钟', 'pixel clock', PIX + '#ch2'],
  ['刷新率', 'refresh rate', PIX + '#ch2'],
  ['画面撕裂', 'screen tearing', PIX + '#ch3'],
  ['垂直同步', 'vsync', PIX + '#ch3'],
  ['可变刷新率', 'FreeSync', PIX + '#ch4'],
  ['桌面合成器', 'color management', PIX + '#ch5'],
  ['HDMI 和 DP 区别', 'HDMI vs DisplayPort', PIX + '#ch6'],
  ['DP', 'HDMI', PIX + '#ch6'],
  ['4K 120Hz 要什么线', 'which cable for 4K 120Hz', PIX + '#ch6'],
  ['DSC 有损吗', 'is DSC lossy', PIX + '#ch7'],
  ['视觉无损', 'visually lossless', PIX + '#ch7'],
  ['4:2:0', 'chroma subsampling', PIX + '#ch7'],
  ['DSC', 'Display Stream Compression', 'computing/systems/how-thunderbolt-works/#ch6'],
  ['显示流压缩', 'what is DSC', 'computing/systems/how-thunderbolt-works/#ch6'],
  ['TCON', 'timing controller', PIX + '#ch8'],
  ['OLED 和 LCD 区别', 'motion blur', PIX + '#ch9'],
  ['HDR 是什么', 'what is HDR', PIX + '#ch10'],
  ['PQ 曲线', 'nits', PIX + '#ch10'],
  ['输入延迟', 'input lag', PIX + '#ch11'],
  ['HDMI 2.2', '720 Hz OLED', PIX + '#ch12'],
  ['为什么显示器跑不到 144Hz', 'how to read monitor specs', PIX + '#ch13'],
  ['显卡', 'graphics card', A6 + '#ch1'],
);
// Power and NIC essays (2026-11-15, power/NIC registrar). The power essay takes 防掉压 for Load-Line Calibration (bare LLC reads as last-level
// cache and is not taken); 电源怎么选 / PSU wattage join #ch3; the USB PD words stay on how-thunderbolt-works #ch7, power sequencing on
// how-a-computer-boots #ch1, buck on power-converters, Dennard scaling on why-compute-waits-for-memory #ch5. The NIC essay's #ch1 takes 网卡 /
// network card / NIC (its page tag 网卡 would otherwise open the page top); its page tag is 网络硬件 / Network Hardware, not 网络, so bare 网络
// stays on tcp-congestion. Bare RDMA tied at 80 between storage-over-a-network #ch6 and NIC #ch11 (whose title names RDMA), so S5 #ch6 gains
// the alias RDMA; PCIe 开销 / PCIe overhead / PCIe bandwidth are aliases of how-pcie-works #ch3 (the NIC's per-packet phrases contain them);
// packet is an alias of tcp-congestion (NIC #ch8's title says packets); CPO is an alias of why-compute-waits-for-memory #ch10 (it matched
// "CPU power formula" by one letter). Bare TSO stays on how-cores-share-memory (total store order); NAPI, DPDK, SR-IOV, kernel bypass on the OS essay.
const PWR = 'computing/systems/how-power-reaches-the-cpu/', NIC = 'computing/systems/how-a-nic-moves-packets/';
chapters.push(
  ['CPU 供电', 'how does power reach the CPU', PWR + '#ch1'],
  ['主板供电', 'CPU power delivery', PWR + '#ch1'],
  ['动态功耗', 'dynamic power', PWR + '#ch2'],
  ['CPU 为什么电压这么低', 'V/f curve', PWR + '#ch2'],
  ['电源怎么选', 'PSU wattage', PWR + '#ch3'],
  ['电源瓦数怎么选', '80 PLUS', PWR + '#ch3'],
  ['电源效率', 'PSU', PWR + '#ch3'],
  ['供电相数', 'VRM', PWR + '#ch4'],
  ['多相供电', 'power phases', PWR + '#ch4'],
  ['防掉压', 'load line', PWR + '#ch5'],
  ['去耦电容', 'voltage droop', PWR + '#ch5'],
  ['电迁移', 'FIVR', PWR + '#ch6'],
  ['动态调频调压', 'DVFS', PWR + '#ch7'],
  ['冲刺再睡', 'race to idle', PWR + '#ch7'],
  ['C-state', 'C-states', PWR + '#ch8'],
  ['CPU 空闲状态', 'menu governor', PWR + '#ch8'],
  ['CPU 降频', 'CPU throttling', PWR + '#ch9'],
  ['CPU 为什么降频', 'why does my CPU throttle', PWR + '#ch9'],
  ['温度墙', 'PL1 PL2', PWR + '#ch9'],
  ['48 伏供电', '800 V DC', PWR + '#ch10'],
  ['垂直供电', 'PowerVia', PWR + '#ch11'],
  ['降频排查', 'CPU not reaching boost', PWR + '#ch12'],
  ['PD 快充协议', 'USB PD', 'computing/systems/how-thunderbolt-works/#ch7'],
  ['上电时序', 'PWR_OK', BOOT + '#ch1'],
  ['登纳德缩放', 'Dennard scaling', 'computing/systems/why-compute-waits-for-memory/#ch5'],
  ['共封装光学 CPO', 'CPO', 'computing/systems/why-compute-waits-for-memory/#ch10'],
  ['网卡', 'network card', NIC + '#ch1'],
  ['网卡是怎么工作的', 'NIC', NIC + '#ch1'],
  ['以太网帧', 'Ethernet frame', NIC + '#ch2'],
  ['巨型帧', 'jumbo frame', NIC + '#ch2'],
  ['网卡怎么收包', 'descriptor prefetch', NIC + '#ch3'],
  ['400G 网卡 PCIe 够不够', 'PCIe overhead per packet', NIC + '#ch4'],
  ['PCIe 开销', 'PCIe overhead', 'computing/systems/how-pcie-works/#ch3'],
  ['RSS', 'receive side scaling', NIC + '#ch5'],
  ['托普利茨哈希', 'Toeplitz hash', NIC + '#ch5'],
  ['aRFS', 'receive flow steering', NIC + '#ch6'],
  ['TSO 分段卸载', 'TCP segmentation offload', NIC + '#ch7'],
  ['GRO', 'checksum offload', NIC + '#ch7'],
  ['DDIO', 'leaky DMA', NIC + '#ch8'],
  ['BQL', 'byte queue limits', NIC + '#ch9'],
  ['XDP', 'AF_XDP', NIC + '#ch10'],
  ['队列对', 'RDMA verbs', NIC + '#ch11'],
  ['SmartNIC', 'DPU', NIC + '#ch11'],
  ['RDMA', 'RDMA', 'computing/systems/storage-over-a-network/#ch6'],
  ['包喷洒', 'ECMP', NIC + '#ch12'],
  ['UEC 1.1', '800G NIC', NIC + '#ch13'],
  ['网卡选型', 'how to read a NIC spec sheet', NIC + '#ch14'],
  ['网络', 'packet', 'computing/systems/tcp-congestion/'],
  ['TSO', 'TSO', 'computing/systems/how-cores-share-memory/#ch9'],
);
// SIMD / floating-point essay (2026-11-16, first native template page). Bare 浮点数 / floating point / IEEE 754 moved from
// switches-that-compute #ch10 to #ch1 (switches keeps 0.1 + 0.2, 浮点误差, rounding error, double vs float); bare FP8 / E4M3 / FP4
// land on #ch7 / #ch8, while how-a-gpu-computes #ch8 keeps "FP8 E4M3 E5M2", "FP4 格式" and "FP8 formats".
const SIMD = 'computing/systems/how-a-cpu-does-math/';
chapters.push(
  ['浮点数', 'floating point', SIMD + '#ch1'],
  ['IEEE 754', 'single precision', SIMD + '#ch1'],
  ['0.1 在计算机里怎么存', 'how is 0.1 stored', SIMD + '#ch1'],
  ['机器精度', 'machine epsilon', SIMD + '#ch2'],
  ['四舍五入', 'round half to even', SIMD + '#ch3'],
  ['随机舍入', 'stochastic rounding', SIMD + '#ch3'],
  ['次正规数', 'subnormal numbers', SIMD + '#ch4'],
  ['NaN 不等于自己', 'flush to zero', SIMD + '#ch4'],
  ['Kahan 求和', 'catastrophic cancellation', SIMD + '#ch5'],
  ['融合乘加', 'fused multiply-add', SIMD + '#ch6'],
  ['BF16', 'bf16 vs fp16', SIMD + '#ch7'],
  ['半精度', 'FP8', SIMD + '#ch7'],
  ['MXFP4', 'NVFP4', SIMD + '#ch8'],
  ['INT8 量化', 'FP4', SIMD + '#ch8'],
  ['SIMD', 'single instruction multiple data', SIMD + '#ch9'],
  ['AVX-512', 'mask registers', SIMD + '#ch9'],
  ['自动向量化', 'auto-vectorization', SIMD + '#ch10'],
  ['AVX-512 降频', 'multiple accumulators', SIMD + '#ch11'],
  ['CPU 算力', 'CPU peak FLOPS', SIMD + '#ch11'],
  ['SVE', 'Intel AMX', SIMD + '#ch12'],
  ['AVX10.2', 'IEEE P3109', SIMD + '#ch13'],
  ['0.1 + 0.2', 'rounding error', 'computing/systems/switches-that-compute/#ch10'],
  ['FP8 E4M3 E5M2', 'FP8 formats', A6 + '#ch8'],
);
// Nine essays registered 2026-11-18 (specs/essays-status-20261119.md). ChatGPT-type questions open the chatbot essay;
// "reasoning model" opens the frontier essay's post-training chapter. Existing owners keep their words: chiplet words stay
// on how-a-computer-is-wired #ch7; ECC on how-memory-talks; chain of trust on how-a-computer-boots; DMA on the OS essay;
// 模运算 / 费马小定理 on rsa-encryption; Dennard scaling on why-compute-waits-for-memory; qubit on quantum-basics;
// KV cache, duration, electrode potential, threshold voltage, CoWoS and internal resistance where they were.
const BOT = 'computing/ml/how-a-chatbot-writes/', FM = 'computing/ml/what-a-frontier-model-takes/';
const SEC = 'computing/systems/a-secret-in-public/', QC = 'computing/quantum/what-quantum-computers-do/';
const CHIP = 'tech/semiconductors/why-chips-are-hard/', FUS = 'physics/modern/why-fusion-is-hard/';
const BAT = 'chemistry/reactions/why-batteries-hold-so-little/', RATE = 'economics/money/why-one-rate-moves-everything/';
const BOND = 'chemistry/matter/why-atoms-stick-together/';
chapters.push(
  ['ChatGPT', 'ChatGPT', BOT + '#ch8'],
  ['ChatGPT是怎么工作的', 'how does ChatGPT work', BOT + '#ch8'],
  ['什么是token', 'what is a token', BOT + '#ch1'],
  ['为什么AI回答每次不一样', 'why does AI give different answers', BOT + '#ch6'],
  ['AI 幻觉', 'hallucination', BOT + '#ch9'],
  ['推理模型是什么', 'what is a reasoning model', FM + '#ch7'],
  ['RLHF是什么', 'what is RLHF', FM + '#ch7'],
  ['困惑度', 'perplexity', FM + '#ch4'],
  ['缩放定律', 'scaling laws', FM + '#ch5'],
  ['混合专家', 'mixture of experts', FM + '#ch10'],
  ['Diffie-Hellman', 'Diffie-Hellman key exchange', SEC + '#ch3'],
  ['椭圆曲线', 'elliptic curve cryptography', SEC + '#ch5'],
  ['HTTPS', 'TLS handshake', SEC + '#ch6'],
  ['量子计算', 'quantum computer', QC],
  ['Shor 算法', "Shor's algorithm", QC + '#ch7'],
  ['表面码', 'surface code', QC + '#ch10'],
  ['核聚变', 'nuclear fusion', FUS],
  ['劳森判据', 'Lawson criterion', FUS + '#ch4'],
  ['托卡马克', 'tokamak', FUS + '#ch5'],
  ['热失控', 'thermal runaway', BAT + '#ch6'],
  ['能量密度', 'energy density', BAT + '#ch2'],
  ['固态电池', 'solid-state battery', BAT + '#ch9'],
  ['收益率曲线', 'yield curve', RATE + '#ch3'],
  ['泰勒规则', 'Taylor rule', RATE + '#ch6'],
  // Since 2026-12-24 the lesson on molecular shapes carries VSEPR in its title, so it answers the bare word.
  ['VSEPR', 'VSEPR', 'chemistry/matter/molecular-shapes/'],
  ['光刻机', 'EUV lithography', CHIP + '#ch6'],
  ['暗硅', 'dark silicon', CHIP + '#ch4'],
  ['pn 结', 'pn junction', CHIP + '#ch2'],
  ['芯粒', 'chiplets', 'computing/systems/how-a-computer-is-wired/#ch7'],
  ['ECC 内存', 'ECC', 'computing/systems/how-memory-talks/#ch8'],
  ['信任链', 'chain of trust', BOOT + '#ch8'],
  ['DMA', 'DMA', 'computing/systems/how-the-os-talks-to-hardware/#ch7'],
  ['模运算', 'modular arithmetic', 'computing/systems/rsa-encryption/#step3'],
  ['费马小定理', "Fermat's little theorem", 'computing/systems/rsa-encryption/#step3'],
  ['量子比特', 'qubit', 'physics/modern/quantum-basics/#step0'],
  ['KV 缓存', 'prefill vs decode', 'computing/systems/why-compute-waits-for-memory/#ch8'],
  ['KV Cache', 'KV cache', 'computing/ml/how-hybrid-attention-remembers/#ch1'],
  ['久期', 'duration', 'investment/rates/interest-rates-bonds/#step3'],
  ['电极电势', 'electrode potential', 'chemistry/reactions/electrochemistry/#step2'],
  ['阈值电压', 'threshold voltage', 'computing/systems/what-a-drive-is-made-of/#ch4'],
  ['CoWoS', 'CoWoS', 'computing/systems/why-compute-waits-for-memory/#ch9'],
  ['登纳德缩放', 'Dennard scaling', 'computing/systems/why-compute-waits-for-memory/#ch5'],
  ['内阻', 'internal resistance', 'tech/devices/inside-a-phone/#battery'],
);
// how-threejs-draws-a-scene (2026-11-20, software series W1). Bare "three.js" stays with demos/fable-flight (its page tag
// wins the tie on the homepage); "光栅化" / "rasterization" stay with computer-graphics, "sRGB" with how-pixels-reach-a-screen.
const TJS = 'computing/software/how-threejs-draws-a-scene/';
chapters.push(
  ['three.js 是什么', 'what is three.js', TJS + '#ch1'],
  ['场景图', 'scene graph', TJS + '#ch2'],
  ['BufferGeometry', 'index buffer', TJS + '#ch3'],
  ['模型为什么闪', 'z-fighting', TJS + '#ch4'],
  ['视锥体剔除', 'frustum culling', TJS + '#ch5'],
  ['着色器编译卡顿', 'shader recompile', TJS + '#ch6'],
  ['PBR', 'BRDF', TJS + '#ch7'],
  ['透明物体显示不对', 'depth test', TJS + '#ch8'],
  ['贴图模糊', 'mipmap', TJS + '#ch9'],
  ['阴影有条纹', 'shadow acne', TJS + '#ch10'],
  ['three.js 为什么卡', 'what is a draw call', TJS + '#ch11'],
  ['draw call 是什么', 'three.js instancing', TJS + '#ch11'],
  ['射线拾取', 'raycaster', TJS + '#ch12'],
  ['四元数', 'gimbal lock', TJS + '#ch12'],
  ['WebGPU', 'TSL', TJS + '#ch13'],
);
// Software core principles series W2–W10 (2026-11-21)
chapters.push(
  ['git blob 对象', 'git blob object', 'computing/software/how-git-stores-history/#ch2'],
  ['React Fiber', 'Fiber double buffering', 'computing/software/how-react-updates-the-dom/#ch3'],
  ['Redis 跳表', 'Redis skiplist', 'computing/software/how-redis-answers-in-microseconds/#ch5'],
  ['V8 隐藏类', 'V8 hidden class', 'computing/software/how-v8-runs-javascript/#ch3'],
  ['PostgreSQL MVCC', 'PostgreSQL MVCC', 'computing/software/how-postgresql-runs-a-query/#ch4'],
  ['nginx epoll 原理', 'nginx epoll event loop', 'computing/software/how-nginx-handles-ten-thousand-connections/#ch3'],
  ['强制同步布局', 'forced synchronous layout', 'computing/software/how-chromium-renders-a-web-page/#ch4'],
  ['OverlayFS Copy-Up', 'OverlayFS copy-up', 'computing/software/how-containers-isolate-a-process/#ch3'],
  ['SSA mem2reg', 'LLVM mem2reg', 'computing/software/how-llvm-compiles-your-code/#ch3'],
);
// a-fair-price-for-a-bet (2026-11-25, investment/derivatives). 杠杆 stays with physics lever-pulley, 波动率 / volatility with
// risk-return #step3, gamma with how-pixels-reach-a-screen #ch5, "what is a derivative" with math/calculus/derivative.
const BET = 'investment/derivatives/a-fair-price-for-a-bet/';
chapters.push(
  ['期货价格是不是对未来的预测', 'futures vs options', BET + '#ch1'],
  ['看涨期权', 'put-call parity', BET + '#ch2'],
  ['期权怎么定价', 'how are options priced', BET + '#ch3'],
  ['二叉树', 'binomial tree', BET + '#ch4'],
  ['几何布朗运动', 'geometric brownian motion', BET + '#ch5'],
  ['BS 公式', 'Black-Scholes', BET + '#ch6'],
  ['期权会归零吗', 'delta hedging', BET + '#ch7'],
  ['VIX', 'implied volatility', BET + '#ch8'],
  ['赫斯顿模型', 'Heston model', BET + '#ch9'],
  ['爆仓', 'margin call', BET + '#ch9'],
  ['套期保值', 'notional', BET + '#ch10'],
  ['永续合约', '0DTE', BET + '#ch11'],
);
// what-the-yield-curve-says (2026-11-25, investment/rates). 收益率曲线 / 久期 / 期限溢价 stay with why-one-rate and
// interest-rates-bonds (TASK-econ-series §4.B); DV01 sits on bond-duration-convexity (atlas/graph/aliases.json).
const YC = 'investment/rates/what-the-yield-curve-says/';
chapters.push(
  ['骑乘收益', 'roll down', YC + '#ch4'],
  ['期限溢价怎么估计', 'ACM term premium', YC + '#ch5'],
  ['哑铃和子弹', 'barbell vs bullet', YC + '#ch7'],
  ['曲线变陡', 'level slope curvature', YC + '#ch8'],
  ['倒挂一定衰退吗', 'does an inverted yield curve mean recession', YC + '#ch9'],
  ['信用利差', 'credit spread', YC + '#ch10'],
  ['垃圾债', 'junk bonds', YC + '#ch11'],
  ['盈亏平衡通胀', 'breakeven inflation', YC + '#ch12'],
);
// when-buyers-cant-see-quality (2026-11-25, economics/markets). Reviewer's alias moves: 风险厌恶 / risk aversion from
// risk-pooling to #ch1, 信息不对称 / 柠檬市场 from market-failure to #ch3; 保险 / insurance stay with risk-pooling.
const LEM = 'economics/markets/when-buyers-cant-see-quality/';
chapters.push(
  ['风险厌恶', 'risk aversion', LEM + '#ch1'],
  ['信息不对称', 'asymmetric information', LEM + '#ch3'],
  ['柠檬市场', 'adverse selection', LEM + '#ch3'],
  ['死亡螺旋', 'death spiral', LEM + '#ch4'],
  ['免赔额', 'deductible', LEM + '#ch5'],
  ['文凭有什么用', 'signaling', LEM + '#ch6'],
  ['道德风险', 'moral hazard', LEM + '#ch7'],
  ['信贷配给', 'credit rationing', LEM + '#ch8'],
  ['信用分', 'credit score', LEM + '#ch9'],
  ['大数据杀熟', 'genetic testing and insurance', LEM + '#ch10'],
);
for (const [q, href] of [['保险', 'probability/stochastic/risk-pooling/'], ['insurance', 'probability/stochastic/risk-pooling/'], ['市场失灵', 'demos/scarcity-moves/#c6'], ['违约概率', 'investment/rates/what-the-yield-curve-says/#ch10']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
for (const [q, href] of [['收益率曲线', 'economics/money/why-one-rate-moves-everything/#ch3'], ['期限溢价', 'economics/money/why-one-rate-moves-everything/#ch4'], ['DV01', 'economics/money/why-one-rate-moves-everything/#ch2']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
for (const [q, href] of [['杠杆', 'physics/mechanics/lever-pulley/'], ['volatility', 'investment/basics/risk-return/#step3'], ['what is a derivative', 'math/calculus/derivative/']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
for (const [q, href] of [['three.js', 'demos/fable-flight/'], ['光栅化', 'computing/graphics/computer-graphics/'], ['sRGB', 'computing/systems/how-pixels-reach-a-screen/#ch1']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
// Econ graph round 2 (2026-12-02): random-walks, can-a-country-go-bankrupt, what-sets-an-exchange-rate.
// Alias ruling 5 (.agent/econ-graph-r2/alias-rulings.md): 随机游走 / 布朗运动 / 肥尾 / 黑天鹅 / 波动率聚集 left
// a-fair-price-for-a-bet #ch5 and #ch8; 几何布朗运动 stays there. 原罪 / 外币债 go to the exchange-rate #ch9 (registrar's
// call, unruled); bare 汇率 / exchange rate moved from where-money-comes-from #ch9 (PPP) to exchange-rate #ch1.
const RWK = 'probability/stochastic/random-walks/', BKR = 'economics/public-finance/can-a-country-go-bankrupt/',
  FXR = 'economics/money/what-sets-an-exchange-rate/';
chapters.push(
  ['随机游走', 'random walk', RWK + '#ch2'],
  ['布朗运动', 'brownian motion', RWK + '#ch3'],
  ['肥尾', 'black swan', RWK + '#ch5'],
  ['赌徒破产', "gambler's ruin", RWK + '#ch6'],
  ['扩散模型', 'denoising diffusion', RWK + '#ch7'],
  ['财政赤字', 'primary deficit', BKR + '#ch2'],
  ['国家破产', 'sovereign default', BKR + '#ch5'],
  ['养老金会不会发完', 'dependency ratio', BKR + '#ch6'],
  ['延迟退休', 'raising the retirement age', BKR + '#ch7'],
  ['财政乘数', 'fiscal multiplier', BKR + '#ch8'],
  ['汇率', 'exchange rate', FXR + '#ch1'],
  ['汇率超调', 'Dornbusch model', FXR + '#ch5'],
  ['不可能三角', 'impossible trinity', FXR + '#ch7'],
  ['货币危机', 'speculative attack', FXR + '#ch8'],
  ['原罪', 'original sin', FXR + '#ch9'],
  ['人民币中间价', 'CNY vs CNH', FXR + '#ch10'],
  ['美元霸权', 'dollar dominance', FXR + '#ch11'],
  ['去美元化', 'de-dollarisation', FXR + '#ch12'],
);
// Econ graph round 2, second batch (2026-12-02): six more essays. Ruling 3: the tariff page holds only tariff-prefixed
// aliases; ruling 4: 影子银行 / shadow banking go to how-a-crisis-spreads #ch9; ruling 5: the stock essay drops 随机游走.
// DCF moved off compound-interest (atlas/graph/aliases.json) to the stock essay; 菲利普斯曲线 stays with why-one-rate #ch7.
const STK = 'investment/basics/what-a-stock-is-worth/', GRW = 'economics/growth/why-some-countries-got-rich/',
  PRC = 'economics/macro/what-makes-prices-rise/', TRF = 'economics/trade/who-pays-a-tariff/',
  PFL = 'investment/portfolio/how-much-risk-is-worth-taking/', CRS = 'economics/money/how-a-crisis-spreads/';
chapters.push(
  ['DCF', 'discounted cash flow', STK + '#ch3'],
  ['席勒市盈率', 'CAPE', STK + '#ch5'],
  ['股权风险溢价', 'equity risk premium', STK + '#ch6'],
  ['有效市场', 'efficient market hypothesis', STK + '#ch8'],
  ['索洛模型', 'solow model', GRW + '#ch3'],
  ['赖特定律', "wright's law", GRW + '#ch7'],
  ['通胀预期', 'inflation expectations', PRC + '#ch4'],
  ['债务通缩', 'debt deflation', PRC + '#ch7'],
  ['恶性通胀', 'hyperinflation', PRC + '#ch9'],
  ['出口管制', 'export controls', TRF + '#ch7'],
  ['有效前沿', 'efficient frontier', PFL + '#ch2'],
  ['夏普比率', 'sharpe ratio', PFL + '#ch3'],
  ['波动拖累', 'volatility drag', PFL + '#ch7'],
  ['凯利公式', 'kelly criterion', PFL + '#ch9'],
  ['回购', 'repo', CRS + '#ch2'],
  ['甩卖', 'fire sale', CRS + '#ch3'],
  ['影子银行', 'shadow banking', CRS + '#ch9'],
  ['明斯基', 'minsky moment', CRS + '#ch8'],
);
for (const [q, href] of [['几何布朗运动', 'investment/derivatives/a-fair-price-for-a-bet/#ch5'], ['购买力平价', 'economics/money/where-money-comes-from/#ch9'], ['VIX', 'investment/derivatives/a-fair-price-for-a-bet/#ch8']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
// Graph round 3, wave 1 (2026-12-02): what-travels-through-empty-space, what-magnitude-means, why-notes-sound-good-together
// (TASK-graph-r3 §3.B1, §3.B8, §3.B9). 瑞利判据 / 数值孔径 moved off optical-lithography-resolution to the empty-space #ch11;
// 十二平均律 (music-theory.json) and consonance / 为什么有些音放在一起好听 (aliases.json) moved off musical-intervals.
// Registrar's call: bare 全反射 / total internal reflection stays with snell (its title), not the fibre chapter.
const EMS = 'physics/electromagnetism/what-travels-through-empty-space/', MAG = 'earth/geo/what-magnitude-means/',
  MUS = 'arts/music/why-notes-sound-good-together/';
chapters.push(
  ['麦克斯韦方程组', "Maxwell's equations", EMS + '#ch2'],
  ['电磁波谱', 'electromagnetic spectrum', EMS + '#ch7'],
  ['链路预算', 'link budget', EMS + '#ch9'],
  ['瑞利判据', 'Rayleigh criterion', EMS + '#ch11'],
  ['数值孔径', 'numerical aperture', EMS + '#ch11'],
  ['弹性回跳', 'elastic rebound', MAG + '#ch1'],
  ['矩震级', 'Richter scale', MAG + '#ch2'],
  ['烈度', 'magnitude vs intensity', MAG + '#ch3'],
  ['地震预警', 'earthquake early warning', MAG + '#ch4'],
  ['余震', 'aftershocks', MAG + '#ch7'],
  ['地震能预测吗', 'can earthquakes be predicted', MAG + '#ch8'],
  ['泛音', 'overtones', MUS + '#ch1'],
  ['拍频', 'beat frequency', MUS + '#ch3'],
  ['不协和曲线', 'consonance', MUS + '#ch4'],
  ['五度相生律', 'Pythagorean comma', MUS + '#ch6'],
  ['十二平均律', 'equal temperament', MUS + '#ch8'],
);
for (const [q, href] of [['全反射', 'physics/optics/reflection-refraction/'], ['total internal reflection', 'physics/optics/reflection-refraction/'], ['协和音程', 'math/applied/music-theory/#step0'], ['光刻', 'tech/semiconductors/why-chips-are-hard/#ch5']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
// Graph round 3, wave 1b (2026-12-02): which-way-reactions-go, how-electricity-reaches-you, why-we-forget,
// noise-into-pictures, how-much-a-wire-can-carry (TASK-graph-r3 §3.B2, B5, B6, B7, B4). Moved aliases: 玻尔兹曼分布 off
// kinetic-theory; 遗忘曲线 off working-memory-attention; DDPM off diffusion-models-forward-process; 信道容量 / 香农公式 /
// 信噪比 off path-loss-shannon-capacity; 重复码 off quantum-error-correction. 哈夫曼编码 / Huffman coding also moved off
// information-entropy, but the entropy page's own tag 哈夫曼编码 still wins the homepage query (left for the lead).
const RXN = 'chemistry/reactions/which-way-reactions-go/', GRID = 'tech/energy/how-electricity-reaches-you/',
  FGT = 'psychology/cognition/why-we-forget/', NIP = 'computing/ml/noise-into-pictures/', WIRE = 'tech/networks/how-much-a-wire-can-carry/';
chapters.push(
  ['玻尔兹曼分布', 'Boltzmann distribution', RXN + '#ch3'],
  ['吉布斯自由能', 'Gibbs free energy', RXN + '#ch4'],
  ['化学势', 'chemical potential', RXN + '#ch5'],
  ['埃林厄姆图', 'Ellingham diagram', RXN + '#ch8'],
  ['合成氨为什么要高温高压', 'Haber-Bosch', RXN + '#ch9'],
  ['电网频率', 'swing equation', GRID + '#ch1'],
  ['高压输电', 'line loss', GRID + '#ch4'],
  ['三相电', 'three-phase power', GRID + '#ch6'],
  ['鸭子曲线', 'duck curve', GRID + '#ch8'],
  ['大停电', 'blackout', GRID + '#ch10'],
  ['遗忘曲线', 'forgetting curve', FGT + '#ch1'],
  ['间隔效应', 'spacing effect', FGT + '#ch3'],
  ['间隔重复', 'spaced repetition', FGT + '#ch5'],
  ['测试效应', 'testing effect', FGT + '#ch7'],
  ['DDPM', 'DDIM', NIP + '#ch5'],
  ['流匹配', 'flow matching', NIP + '#ch6'],
  ['无分类器引导', 'classifier-free guidance', NIP + '#ch7'],
  ['潜扩散', 'latent diffusion', NIP + '#ch9'],
  ['算术编码', 'arithmetic coding', WIRE + '#ch2'],
  ['信道容量', 'channel capacity', WIRE + '#ch4'],
  ['香农公式', 'signal to noise ratio', WIRE + '#ch5'],
  ['重复码', 'repetition code', WIRE + '#ch6'],
  ['里德所罗门码', 'reed-solomon code', WIRE + '#ch8'],
  ['极化码', 'polar codes', WIRE + '#ch10'],
  ['QAM', 'quadrature amplitude modulation', WIRE + '#ch11'],
  ['MIMO', 'multiple antennas', WIRE + '#ch12'],
);
// Graph round 3, wave 2 (2026-12-02): how-we-know-what-causes-what, how-much-is-in-a-table, how-a-reactor-stays-critical,
// how-a-solar-cell-works, why-housing-costs-so-much, how-small-choices-become-big-patterns (TASK-graph-r3 §4.C1, C2, C5,
// C7, C9, C11). Moved aliases: RCT / 随机对照试验 / randomized controlled trial off simpsons-paradox and
// vaccine-efficacy-relative-risk; 混杂因素 / confounder off simpsons-paradox; 双重差分 / difference in differences off
// measuring-tariff-pass-through; the bare 半衰期 / half-life off drug-half-life-plateau.
const CAUSE = 'probability/inference/how-we-know-what-causes-what/', TABLE = 'math/linear-algebra/how-much-is-in-a-table/',
  REACT = 'physics/modern/how-a-reactor-stays-critical/', SOLAR = 'tech/energy/how-a-solar-cell-works/',
  HOUSE = 'economics/markets/why-housing-costs-so-much/', NETS = 'society/networks/how-small-choices-become-big-patterns/';
chapters.push(
  ['混杂因素', 'confounder', CAUSE + '#ch1'],
  ['因果推断', 'causal inference', CAUSE + '#ch1'],
  ['随机对照试验', 'RCT', CAUSE + '#ch2'],
  ['双重差分', 'difference in differences', CAUSE + '#ch3'],
  ['工具变量', 'instrumental variable', CAUSE + '#ch4'],
  ['断点回归', 'regression discontinuity', CAUSE + '#ch5'],
  ['统计功效', 'replication crisis', CAUSE + '#ch6'],
  ['合成控制', 'synthetic control', CAUSE + '#ch7'],
  ['奇异值分解', 'singular value decomposition', TABLE + '#ch1'],
  ['低秩近似', 'low-rank approximation', TABLE + '#ch2'],
  ['主成分分析', 'PCA', TABLE + '#ch3'],
  ['伪逆', 'pseudoinverse', TABLE + '#ch4'],
  ['矩阵分解', 'matrix factorisation', TABLE + '#ch5'],
  ['随机矩阵', 'Marchenko-Pastur distribution', TABLE + '#ch6'],
  ['半衰期', 'half-life', REACT + '#ch1'],
  ['核裂变', 'chain reaction', REACT + '#ch2'],
  ['慢化剂', 'moderator', REACT + '#ch3'],
  ['缓发中子', 'delayed neutrons', REACT + '#ch4'],
  ['衰变热', 'decay heat', REACT + '#ch6'],
  ['核废料', 'nuclear waste', REACT + '#ch7'],
  ['小型模块化反应堆', 'SMR', REACT + '#ch8'],
  ['太阳能电池', 'solar cell', SOLAR + '#ch1'],
  ['肖克利–奎伊瑟极限', 'Shockley–Queisser limit', SOLAR + '#ch3'],
  ['容量因子', 'capacity factor', SOLAR + '#ch5'],
  ['叠层电池', 'perovskite solar cell', SOLAR + '#ch6'],
  ['房价收入比', 'price-to-income ratio', HOUSE + '#ch1'],
  ['住房供给弹性', 'housing supply elasticity', HOUSE + '#ch2'],
  ['租售比', 'price-to-rent ratio', HOUSE + '#ch3'],
  ['谢林隔离模型', 'Schelling segregation model', NETS + '#ch1'],
  ['阈值模型', 'threshold model', NETS + '#ch2'],
  ['六度分隔', 'small-world network', NETS + '#ch3'],
  ['无标度网络', 'scale-free network', NETS + '#ch4'],
  ['友谊悖论', 'friendship paradox', NETS + '#ch5'],
);
for (const [q, href] of [['相关不等于因果', 'probability/everyday/numbers-lie/#c5'], ['随机分配', 'probability/everyday/numbers-lie/#c5'], ['最小二乘', 'probability/statistics/regression-correlation/'], ['光伏为什么便宜', 'economics/growth/why-some-countries-got-rich/#ch7'], ['羊群效应', 'investment/basics/why-markets-go-mad/'], ['网络效应', 'economics/markets/why-a-few-firms-win/']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
for (const [q, href] of [['麦克斯韦分布', 'physics/thermal/kinetic-theory/'], ['汉明码', 'tech/devices/inside-a-phone/#ecc'], ['transformer', 'computing/ml/attention-mechanism/'], ['变压器', GRID + '#ch5']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
// Graph round 3, wave 3 (2026-12-02): the-best-under-constraints, why-we-choose-badly, what-carbon-should-cost,
// why-bridges-stand (TASK-graph-r3 §4.C3, C6, C10, C13). Moved alias: the bare 过度自信 off disposition-effect-overtrading
// (过度交易 / overconfidence in trading stay there).
const OPTIM = 'math/calculus/the-best-under-constraints/', CHOOSE = 'psychology/decision/why-we-choose-badly/',
  CARBON = 'economics/public-finance/what-carbon-should-cost/', BRIDGE = 'engineering/structures/why-bridges-stand/';
chapters.push(
  ['最优化', 'convex optimisation', OPTIM + '#ch1'],
  ['拉格朗日乘数', 'Lagrange multiplier', OPTIM + '#ch2'],
  ['互补松弛', 'KKT conditions', OPTIM + '#ch3'],
  ['线性规划', 'linear programming', OPTIM + '#ch4'],
  ['对偶', 'duality', OPTIM + '#ch5'],
  ['临界批量', 'critical batch size', OPTIM + '#ch6'],
  ['整数规划', 'integer programming', OPTIM + '#ch7'],
  ['内点法', 'interior point method', OPTIM + '#ch8'],
  ['锚定效应', 'anchoring', CHOOSE + '#ch1'],
  ['现时偏好', 'present bias', CHOOSE + '#ch2'],
  ['助推', 'nudge', CHOOSE + '#ch3'],
  ['心理账户', 'mental accounting', CHOOSE + '#ch4'],
  ['过度自信', 'overconfidence', CHOOSE + '#ch5'],
  ['琳达问题', 'availability heuristic', CHOOSE + '#ch6'],
  ['自我损耗', 'ego depletion', CHOOSE + '#ch7'],
  ['碳税', 'carbon tax', CARBON + '#ch1'],
  ['碳交易', 'cap and trade', CARBON + '#ch2'],
  ['边际减排成本', 'marginal abatement cost', CARBON + '#ch3'],
  ['碳的社会成本', 'social cost of carbon', CARBON + '#ch4'],
  ['沮丧定理', 'dismal theorem', CARBON + '#ch5'],
  ['碳泄漏', 'CBAM', CARBON + '#ch6'],
  ['欧盟碳市场', 'EU ETS', CARBON + '#ch7'],
  ['桁架', 'truss', BRIDGE + '#ch1'],
  ['弯矩', 'bending moment', BRIDGE + '#ch2'],
  ['屈曲', 'buckling', BRIDGE + '#ch3'],
  ['悬索桥', 'suspension bridge', BRIDGE + '#ch4'],
  ['断裂长度', 'breaking length', BRIDGE + '#ch5'],
  ['调谐质量阻尼器', 'tuned mass damper', BRIDGE + '#ch6'],
  ['金属疲劳', 'metal fatigue', BRIDGE + '#ch7'],
  ['桥梁健康监测', 'structural health monitoring', BRIDGE + '#ch8'],
);
for (const [q, href] of [['过度交易', 'investment/basics/why-markets-go-mad/#ch7'], ['overconfidence in trading', 'investment/basics/why-markets-go-mad/#ch7'], ['损失厌恶', 'investment/basics/why-markets-go-mad/#ch6'], ['影子价格', 'economics/public-finance/where-taxes-fall/#ch8'], ['SGD', 'computing/ml/gradient-descent/'], ['外部性', 'math/applied/externalities/'], ['庇古税', 'math/applied/externalities/'], ['共振', 'physics/waves/resonance/'], ['应力应变', 'physics/matter/materials-science/'], ['阻尼比', 'engineering/control/step-response/']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
// Graph round 3, wave 4 (2026-12-09): how-a-heat-pump-moves-heat, why-a-few-words-do-most-of-the-work,
// how-a-blockchain-agrees, how-weather-is-forecast, what-colour-is (TASK-graph-r3 §4.C12, C14, C15, C17, C18).
// Moved alias: 潜热 / latent heat off frozen-bubble (C17 ruling). Added so the old owner keeps the bare word:
// 蝴蝶效应 / butterfly effect on chaos-threebody (C14 must-not-take), sRGB on how-pixels-reach-a-screen #ch1.
const HEAT = 'tech/home/how-a-heat-pump-moves-heat/', ZIPF = 'language/statistics/why-a-few-words-do-most-of-the-work/',
  CHAIN = 'computing/systems/how-a-blockchain-agrees/', WX = 'earth/climate/how-weather-is-forecast/',
  COLOUR = 'arts/colour/what-colour-is/';
chapters.push(
  ['潜热', 'latent heat', HEAT + '#ch1'],
  ['制冷剂', 'refrigerant', HEAT + '#ch1'],
  ['空调原理', 'how an air conditioner works', HEAT + '#ch2'],
  ['能效比', 'heat pump', HEAT + '#ch3'],
  ['齐夫定律', "Zipf's law", ZIPF + '#ch1'],
  ['希普斯定律', "Heaps' law", ZIPF + '#ch2'],
  ['区块链', 'blockchain', CHAIN + '#ch1'],
  ['默克尔证明', 'Merkle proof', CHAIN + '#ch2'],
  ['工作量证明', 'proof of work', CHAIN + '#ch3'],
  ['双花', 'double spend', CHAIN + '#ch4'],
  ['权益证明', 'proof of stake', CHAIN + '#ch5'],
  ['智能合约', 'smart contract', CHAIN + '#ch7'],
  ['科里奥利力', 'Coriolis force', WX + '#ch1'],
  ['数值天气预报', 'numerical weather prediction', WX + '#ch3'],
  ['资料同化', 'data assimilation', WX + '#ch4'],
  ['集合预报', 'ensemble forecast', WX + '#ch6'],
  ['颜色是什么', 'what is colour', COLOUR + '#ch1'],
  ['色彩空间', 'colour space', COLOUR + '#ch2'],
  ['减色混合', 'subtractive mixing', COLOUR + '#ch3'],
  ['伽马校正', 'gamma correction', COLOUR + '#ch5'],
  ['色彩恒常性', 'colour constancy', COLOUR + '#ch6'],
  ['结构色', 'structural colour', COLOUR + '#ch7'],
);
for (const [q, href] of [['蝴蝶效应', 'physics/mechanics/chaos-threebody/'], ['butterfly effect', 'physics/mechanics/chaos-threebody/'], ['混沌', 'physics/mechanics/chaos-threebody/'], ['季风', 'earth/climate/atmospheric-circulation/'], ['卡诺循环', 'physics/thermal/carnot-cycle/'], ['信息熵', 'probability/stochastic/entropy/'], ['n-gram', 'computing/ml/how-a-chatbot-writes/'], ['色域', 'tech/devices/inside-a-phone/#screen'], ['git merkle tree', 'computing/software/how-git-stores-history/'], ['稳定币', 'economics/money/what-makes-a-stablecoin-stable/'], ['结晶', 'physics/thermal/frozen-bubble/']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
// what-the-wheel-earns (2026-12-09, investment/derivatives; the retired integ.life/investment Wheel research). It owns
// wheel / 车轮策略 / 卖 put 收租 / cash-secured put / covered calls as an income strategy; option basics (bare covered call,
// 备兑开仓, 看跌期权, parity, Greeks, implied volatility, American early exercise) stay with a-fair-price-for-a-bet.
const WHEEL = 'investment/derivatives/what-the-wheel-earns/', FAIR = 'investment/derivatives/a-fair-price-for-a-bet/';
chapters.push(
  ['车轮策略', 'wheel strategy', WHEEL + '#ch1'],
  ['卖 put 收租', 'covered call income', WHEEL + '#ch1'],
  ['现金担保看跌', 'cash-secured put', WHEEL + '#ch1'],
  ['备兑开仓等于卖认沽', 'covered call vs cash secured put', WHEEL + '#ch2'],
  ['怎么选期权行权价', '30 delta put', WHEEL + '#ch3'],
  ['权利金是利润吗', 'short option liability', WHEEL + '#ch5'],
  ['卖期权和持股比哪个好', 'wheel strategy vs buy and hold', WHEEL + '#ch6'],
  ['剔除入金的回撤', 'drawdown excluding deposits', WHEEL + '#ch7'],
  ['期权回测用什么数据', 'option backtest without historical quotes', WHEEL + '#ch8'],
  ['前视偏差', 'look-ahead bias in backtests', WHEEL + '#ch9'],
  ['除息前提前行权', 'early assignment covered call', WHEEL + '#ch10'],
  ['卖权指数', 'PUT index', WHEEL + '#ch11'],
);
// Child development series wave 1 (2026-12-10, new category childhood; specs/child-development-series.md §3.13 rulings).
// Bare 强化学习, 表扬了就变差 and 激励 stay with their older owners.
const MELT = 'childhood/mind/why-children-melt-down/', DISC = 'childhood/parenting/discipline-that-works/', TALK = 'childhood/learning/how-children-learn-to-talk/';
chapters.push(
  ['发脾气怎么办', 'tantrum', MELT + '#ch1'],
  ['崩溃大哭', 'meltdown', MELT + '#ch1'],
  ['情绪调节', 'emotion regulation', MELT + '#ch3'],
  ['静止脸实验', 'still-face', MELT + '#ch4'],
  ['高需求宝宝', 'temperament', MELT + '#ch6'],
  ['情绪引导', 'emotion coaching', MELT + '#ch7'],
  ['匹配律', 'positive reinforcement', DISC + '#ch2'],
  ['强制循环', 'coercion cycle', DISC + '#ch3'],
  ['消退爆发', 'extinction burst', DISC + '#ch4'],
  ['效应量', 'effect size', DISC + '#ch5'],
  ['该不该打孩子', 'spanking', DISC + '#ch6'],
  ['权威型教养', 'authoritative parenting', DISC + '#ch7'],
  ['切词', 'word segmentation', TALK + '#ch1'],
  ['知觉窄化', 'perceptual narrowing', TALK + '#ch2'],
  ['词汇爆发', 'vocabulary spurt', TALK + '#ch3'],
  ['孩子说话晚', 'late talker', TALK + '#ch4'],
  ['三千万词差距', 'word gap', TALK + '#ch5'],
  ['双语', 'bilingual', TALK + '#ch6'],
);
// how-pretraining-works (2026-12-10, computing/ml). RAG, 幻觉, 规模定律 stay with the frontier-model and chatbot essays.
const PRE = 'computing/ml/how-pretraining-works/';
chapters.push(
  ['大模型预训练', 'how is an LLM pretrained', PRE + '#ch1'],
  ['预测就是压缩', 'prediction is compression', PRE + '#ch3'],
  ['模型并行', 'data parallelism', PRE + '#ch4'],
  ['大模型的知识存在哪里', 'where does an LLM store facts', PRE + '#ch6'],
  ['知识截止', 'knowledge cutoff', PRE + '#ch7'],
  ['怎么给大模型加知识', 'can fine-tuning add knowledge', PRE + '#ch9'],
);
for (const [q, href] of [['RAG', 'computing/ml/what-a-frontier-model-takes/#ch10'], ['幻觉', 'computing/ml/how-a-chatbot-writes/#ch9'], ['规模定律', 'computing/ml/what-a-frontier-model-takes/#ch5']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
// what-caused-the-great-depression (2026-12-23, history/economy).
const SLUMP = 'history/economy/what-caused-the-great-depression/';
chapters.push(
  ['1929年股市崩盘', 'stock market crash of 1929', SLUMP + '#ch2'],
  ['大萧条银行倒闭', 'bank failures 1930s', SLUMP + '#ch3'],
  ['金本位', 'gold standard', SLUMP + '#ch5'],
  ['银本位', 'silver purchase act', SLUMP + '#ch8'],
  ['斯穆特霍利关税法', 'smoot-hawley', SLUMP + '#ch9'],
  ['新政有没有结束大萧条', 'what ended the great depression', SLUMP + '#ch10'],
);
// why-the-rich-get-richer (2026-12-23, society/inequality). It owns the Gini names since registration; "inequality" stays with the older pages.
const RICH = 'society/inequality/why-the-rich-get-richer/';
chapters.push(
  ['基尼系数', 'gini coefficient', RICH + '#ch1'],
  ['洛伦兹曲线', 'lorenz curve', RICH + '#ch1'],
  ['各国基尼系数', 'gini coefficient by country', RICH + '#ch3'],
  ['庭院旧货模型', 'yard-sale model', RICH + '#ch5'],
  ['皮凯蒂', 'piketty', RICH + '#ch6'],
  ['代际收入流动', 'intergenerational income mobility', RICH + '#ch8'],
);
// what-causes-tides (2026-12-23, earth/astronomy).
const TIDES = 'earth/astronomy/what-causes-tides/';
chapters.push(
  ['潮汐是怎么形成的', 'what causes tides', TIDES + '#ch1'],
  ['为什么一天涨两次潮', 'why are there two high tides a day', TIDES + '#ch2'],
  ['大潮和小潮', 'spring tide', TIDES + '#ch4'],
  ['无潮点', 'amphidromic point', TIDES + '#ch5'],
  ['钱塘江大潮', 'bay of fundy', TIDES + '#ch7'],
  ['潮汐能', 'tidal energy', TIDES + '#ch10'],
);
// how-bread-rises (2026-12-23, food/cooking).
const BREAD = 'food/cooking/how-bread-rises/';
chapters.push(
  ['面筋是什么', 'what is gluten', BREAD + '#ch2'],
  ['面团含水量', 'dough hydration', BREAD + '#ch3'],
  ['为什么面团发不起来', 'why is my dough not rising', BREAD + '#ch4'],
  ['老面馒头', 'sourdough starter temperature', BREAD + '#ch6'],
  ['炉内膨胀', 'oven spring', BREAD + '#ch7'],
  ['面包为什么会变硬', 'why does bread go stale', BREAD + '#ch8'],
);
// how-arguments-work (2026-12-23, philosophy/reasoning, the first page of its category).
const ARGS = 'philosophy/reasoning/how-arguments-work/';
chapters.push(
  ['什么是有效论证', 'valid vs sound argument', ARGS + '#ch2'],
  ['肯定后件', 'affirming the consequent', ARGS + '#ch3'],
  ['三段论', 'syllogism', ARGS + '#ch4'],
  ['逻辑谬误', 'logical fallacies', ARGS + '#ch6'],
  ['稻草人谬误', 'straw man fallacy', ARGS + '#ch7'],
  ['滑坡谬误', 'slippery slope fallacy', ARGS + '#ch8'],
);
// why-probability-fools-us (2026-12-23, probability/basics).
const FOOLS = 'probability/basics/why-probability-fools-us/';
chapters.push(
  ['三门问题', 'monty hall problem', FOOLS + '#ch1'],
  ['伯特兰箱子悖论', "bertrand's box paradox", FOOLS + '#ch4'],
  ['男孩女孩悖论', 'boy or girl paradox', FOOLS + '#ch5'],
  ['生日悖论', 'birthday paradox', FOOLS + '#ch6'],
  ['极大数定律', 'law of truly large numbers', FOOLS + '#ch8'],
);
// what-sleep-does (2026-12-23, health/body).
const SLEEP = 'health/body/what-sleep-does/';
chapters.push(
  ['睡眠周期', 'sleep cycle', SLEEP + '#ch1'],
  ['快速眼动睡眠', 'REM sleep', SLEEP + '#ch3'],
  ['睡眠和记忆', 'sleep and memory', SLEEP + '#ch5'],
  ['长期睡眠不足', 'chronic sleep restriction', SLEEP + '#ch7'],
  ['人为什么要睡觉', 'why do we sleep', SLEEP + '#ch10'],
  ['失眠', 'insomnia', SLEEP + '#ch11'],
);
// why-spicy-is-not-a-taste (2026-12-23, food/flavor).
const SPICY = 'food/flavor/why-spicy-is-not-a-taste/';
chapters.push(
  ['辣椒素是什么', 'what is capsaicin', SPICY + '#ch2'],
  ['花椒为什么麻', 'why Sichuan pepper tingles', SPICY + '#ch3'],
  ['史高维尔指数', 'scoville scale', SPICY + '#ch4'],
  ['为什么越吃越能吃辣', 'how to build spice tolerance', SPICY + '#ch7'],
  ['吃辣会得胃溃疡吗', 'does spicy food cause ulcers', SPICY + '#ch9'],
);
// why-farming-began (2026-12-23, history/economy).
const FARM = 'history/economy/why-farming-began/';
chapters.push(
  ['最优觅食', 'optimal foraging theory', FARM + '#ch2'],
  ['作物驯化', 'crop domestication', FARM + '#ch4'],
  ['水稻起源于哪里', 'where did farming begin', FARM + '#ch6'],
  ['骨学悖论', 'osteological paradox', FARM + '#ch7'],
  ['农业陷阱', 'neolithic demographic transition', FARM + '#ch8'],
  ['农业的传播', 'demic diffusion', FARM + '#ch9'],
);
// why-we-believe-wrong-things (2026-12-23, psychology/cognition).
const WRONG = 'psychology/cognition/why-we-believe-wrong-things/';
chapters.push(
  ['证实偏差', 'confirmation bias examples', WRONG + '#ch1'],
  ['动机性推理', 'motivated reasoning', WRONG + '#ch3'],
  ['真相错觉效应', 'illusory truth effect', WRONG + '#ch5'],
  ['事后诸葛亮', 'hindsight bias', WRONG + '#ch6'],
  ['愚昧之山', 'is the Dunning-Kruger effect real', WRONG + '#ch7'],
  ['逆火效应', 'backfire effect', WRONG + '#ch9'],
);
// how-science-decides (2026-12-23, philosophy/reasoning).
const SCI = 'philosophy/reasoning/how-science-decides/';
chapters.push(
  ['波普尔 证伪', 'what is falsifiability', SCI + '#ch1'],
  ['休谟问题', 'problem of induction', SCI + '#ch2'],
  ['火神星', 'Duhem-Quine thesis', SCI + '#ch3'],
  ['奥卡姆剃刀', "Occam's razor", SCI + '#ch5'],
  ['范式转移', 'paradigm shift', SCI + '#ch6'],
  ['什么是伪科学', 'pseudoscience examples', SCI + '#ch7'],
);
// how-noise-cancelling-works (2026-12-23, tech/home).
const QUIET = 'tech/home/how-noise-cancelling-works/';
chapters.push(
  ['降噪耳机', 'noise cancelling', QUIET + '#ch1'],
  ['为什么降噪只对低频有效', 'cancellation depth', QUIET + '#ch3'],
  ['啸叫', 'waterbed effect', QUIET + '#ch6'],
  ['自适应滤波', 'LMS algorithm', QUIET + '#ch7'],
  ['被动隔音', 'passive noise isolation', QUIET + '#ch8'],
  ['通透模式', 'transparency mode', QUIET + '#ch9'],
);
// how-calendars-keep-time (2026-12-23, earth/astronomy).
const CAL = 'earth/astronomy/how-calendars-keep-time/';
chapters.push(
  ['闰年怎么算', 'why do we have leap years', CAL + '#ch1'],
  ['阴历和阳历的区别', 'lunisolar calendar', CAL + '#ch2'],
  ['格里高利历', 'Gregorian calendar', CAL + '#ch4'],
  ['伊斯兰历', 'Islamic calendar', CAL + '#ch5'],
  ['二十四节气', '24 solar terms', CAL + '#ch8'],
  ['为什么有闰月', 'Chinese leap month', CAL + '#ch9'],
);
// how-ocean-currents-work (2026-12-23, earth/climate).
const SEA = 'earth/climate/how-ocean-currents-work/';
chapters.push(
  ['洋流是怎么形成的', 'what causes ocean currents', SEA + '#ch1'],
  ['黑潮', 'Gulf Stream', SEA + '#ch3'],
  ['温盐环流', 'ocean conveyor belt', SEA + '#ch4'],
  ['上升流', 'upwelling', SEA + '#ch6'],
  ['厄尔尼诺和拉尼娜的区别', 'El Niño vs La Niña', SEA + '#ch8'],
  ['大西洋环流崩溃', 'AMOC collapse', SEA + '#ch9'],
);
// how-rockets-reach-orbit (2026-12-23, engineering/flight).
const ROCKET = 'engineering/flight/how-rockets-reach-orbit/';
chapters.push(
  ['火箭方程', 'rocket equation', ROCKET + '#ch2'],
  ['火箭为什么要分级', 'why do rockets have stages', ROCKET + '#ch4'],
  ['重力转弯', 'gravity turn', ROCKET + '#ch5'],
  ['比冲', 'specific impulse', ROCKET + '#ch6'],
  ['再入大气层', 'heat shield', ROCKET + '#ch8'],
  ['火箭回收原理', 'reusable rockets', ROCKET + '#ch9'],
);
// why-strangers-cooperate (2026-12-23, society/cooperation) owns the tragedy of the commons and the evolution of cooperation; externalities keeps external cost and the Pigouvian tax.
const COOP = 'society/cooperation/why-strangers-cooperate/';
chapters.push(
  ['公地悲剧', 'tragedy of the commons', COOP + '#ch8'],
  ['以牙还牙', 'tit for tat', COOP + '#ch3'],
  ['合作的演化', 'evolution of cooperation', COOP + '#ch3'],
  ['公共品博弈', 'public goods game', COOP + '#ch6'],
  ['利他惩罚', 'altruistic punishment', COOP + '#ch7'],
);
// how-the-keju-selected-officials (2026-12-23, history/states).
const KEJU = 'history/states/how-the-keju-selected-officials/';
chapters.push(
  ['科举', 'imperial examination', KEJU + '#ch1'],
  ['糊名', 'anonymous marking', KEJU + '#ch4'],
  ['南北卷', 'regional exam quotas', KEJU + '#ch6'],
  ['八股文', 'eight-legged essay', KEJU + '#ch7'],
);
// how-search-engines-rank-pages (2026-12-23, computing/software).
const SEEK = 'computing/software/how-search-engines-rank-pages/';
chapters.push(
  ['搜索引擎', 'how does google search work', SEEK + '#ch1'],
  ['网络爬虫', 'crawled currently not indexed', SEEK + '#ch2'],
  ['倒排索引', 'inverted index', SEEK + '#ch4'],
  ['BM25', 'TF-IDF', SEEK + '#ch5'],
  ['语义搜索', 'semantic search', SEEK + '#ch6'],
  ['零点击搜索', 'AI Overviews', SEEK + '#ch10'],
);
// is-the-golden-ratio-real (2026-12-23, math/arithmetic).
const PHI = 'math/arithmetic/is-the-golden-ratio-real/';
chapters.push(
  ['黄金分割', 'golden section', PHI + '#ch1'],
  ['斐波那契数列', 'Fibonacci sequence', PHI + '#ch3'],
  ['黄金角', 'golden angle', PHI + '#ch5'],
  ['鹦鹉螺', 'golden spiral', PHI + '#ch7'],
  ['帕特农神庙黄金分割', 'golden ratio in architecture', PHI + '#ch8'],
);
// why-children-draw-that-way (2026-12-23, childhood/learning).
const DRAW = 'childhood/learning/why-children-draw-that-way/';
chapters.push(
  ['涂鸦期', 'stages of drawing', DRAW + '#ch1'],
  ['蝌蚪人', 'tadpole person', DRAW + '#ch2'],
  ['视觉写实', 'intellectual realism', DRAW + '#ch3'],
  ['绘人测验', 'draw-a-person test', DRAW + '#ch7'],
);
// can-children-wait (2026-12-23, childhood/mind).
const WAIT = 'childhood/mind/can-children-wait/';
chapters.push(
  ['棉花糖实验', 'marshmallow test', WAIT + '#ch1'],
  ['棉花糖实验重复', 'marshmallow test replication', WAIT + '#ch3'],
  ['执行功能', 'executive function', WAIT + '#ch6'],
  ['专注力训练', 'brain training for children', WAIT + '#ch8'],
);
// what-keeps-us-going (2026-12-23, psychology/motivation).
const MOTIV = 'psychology/motivation/what-keeps-us-going/';
chapters.push(
  ['内在动机', 'intrinsic motivation', MOTIV + '#ch1'],
  ['为什么会拖延', 'why do we procrastinate', MOTIV + '#ch3'],
  ['目标梯度效应', 'goal gradient effect', MOTIV + '#ch4'],
  ['过度理由效应', 'overjustification effect', MOTIV + '#ch6'],
  ['目标设定理论', 'goal setting theory', MOTIV + '#ch7'],
);
// what-a-smartwatch-can-measure (2026-12-23, tech/devices).
const WATCH = 'tech/devices/what-a-smartwatch-can-measure/';
chapters.push(
  ['智能手表', 'how accurate are smartwatches', WATCH + '#ch2'],
  ['运动伪影', 'cadence lock', WATCH + '#ch3'],
  ['心率变异性', 'heart rate variability', WATCH + '#ch4'],
  ['血氧仪原理', 'pulse oximeter', WATCH + '#ch5'],
  ['手表房颤提醒', 'smartwatch AFib alert', WATCH + '#ch9'],
);
// why-projects-run-late (2026-12-23, society/work).
const LATE = 'society/work/why-projects-run-late/';
chapters.push(
  ['关键路径', 'critical path', LATE + '#ch3'],
  ['规划谬误', 'planning fallacy', LATE + '#ch4'],
  ['等待其他团队', 'waiting for other teams', LATE + '#ch5'],
  ['项目失败率', 'project failure rate', LATE + '#ch6'],
  ['布鲁克斯定律', 'Brooks\'s law', LATE + '#ch8'],
  ['参考类预测', 'reference class forecasting', LATE + '#ch9'],
);
// how-online-ads-pay-a-page (2026-12-23, economics/markets).
const ADS = 'economics/markets/how-online-ads-pay-a-page/';
chapters.push(
  ['实时竞价', 'programmatic advertising', ADS + '#ch1'],
  ['第一价格广告拍卖', 'bid shading', ADS + '#ch4'],
  ['广义第二价格拍卖', 'generalized second-price auction', ADS + '#ch5'],
  ['网站广告收入', 'how does AdSense work', ADS + '#ch7'],
  ['第三方 Cookie', 'third-party cookies', ADS + '#ch9'],
);
// what-couples-arguments-predict (2026-12-23, psychology/social).
const COUPLE = 'psychology/social/what-couples-arguments-predict/';
chapters.push(
  ['四骑士', 'Gottman four horsemen', COUPLE + '#ch2'],
  ['离婚预测', 'divorce prediction', COUPLE + '#ch3'],
  ['夫妻吵架原因', 'why do couples fight', COUPLE + '#ch6'],
  ['要求退缩模式', 'demand withdraw pattern', COUPLE + '#ch7'],
  ['重建信任', 'how to rebuild trust', COUPLE + '#ch10'],
);
// why-3d-prints-fail (2026-12-23, engineering/making).
const PRINT3D = 'engineering/making/why-3d-prints-fail/';
chapters.push(
  ['3D 打印切片', 'how does 3D printing work', PRINT3D + '#ch1'],
  ['层间附着力', 'layer adhesion', PRINT3D + '#ch2'],
  ['3D 打印各向异性', '3D prints breaking along layers', PRINT3D + '#ch3'],
  ['3D 打印翘边', 'why do 3D prints warp', PRINT3D + '#ch4'],
  ['最大挤出流量', 'why does 3D printing take so long', PRINT3D + '#ch7'],
  ['光固化打印', 'resin 3D printing', PRINT3D + '#ch9'],
);
// why-performance-ratings-go-wrong (2026-12-23, society/work).
const RATING = 'society/work/why-performance-ratings-go-wrong/';
chapters.push(
  ['绩效评分不公平', 'performance review bias', RATING + '#ch1'],
  ['光环效应', 'halo effect', RATING + '#ch2'],
  ['评分者间信度', 'inter-rater reliability', RATING + '#ch3'],
  ['绩效正态分布', 'performance review bell curve', RATING + '#ch5'],
  ['末位淘汰', 'stack ranking', RATING + '#ch6'],
  ['彼得原理', 'Peter principle', RATING + '#ch9'],
);
// what-switching-tasks-costs (2026-12-23, psychology/cognition).
const SWITCHING = 'psychology/cognition/what-switching-tasks-costs/';
chapters.push(
  ['切换成本', 'is multitasking a myth', SWITCHING + '#ch2'],
  ['一心二用', 'can you do two things at once', SWITCHING + '#ch3'],
  ['工作被打断', 'interruptions cause errors', SWITCHING + '#ch4'],
  ['注意力残留', 'attention residue', SWITCHING + '#ch5'],
  ['在制品限制', 'WIP limit', SWITCHING + '#ch7'],
  ['媒体多任务', 'media multitasking', SWITCHING + '#ch8'],
);
// how-genes-become-traits (2026-12-23, biology/cells).
const GENES = 'biology/cells/how-genes-become-traits/';
chapters.push(
  ['基因表达', 'gene expression', GENES + '#ch2'],
  ['乳糖操纵子', 'how are genes turned on and off', GENES + '#ch3'],
  ['上位效应', 'is eye color controlled by one gene', GENES + '#ch4'],
  ['多基因遗传', 'polygenic inheritance', GENES + '#ch5'],
  ['GWAS 是什么', 'genome-wide association study', GENES + '#ch6'],
  ['遗传率', 'heritability', GENES + '#ch7'],
  ['基因检测准不准', 'are genetic tests accurate', GENES + '#ch9'],
);
// how-negotiation-works (2026-12-23, society/work).
const DEAL = 'society/work/how-negotiation-works/';
chapters.push(
  ['谈判底线', 'BATNA meaning', DEAL + '#ch1'],
  ['可能成交区间', 'ZOPA negotiation', DEAL + '#ch2'],
  ['纳什讨价还价解', 'Nash bargaining', DEAL + '#ch3'],
  ['要不要先报价', 'should you make the first offer', DEAL + '#ch5'],
  ['双赢谈判', 'integrative negotiation', DEAL + '#ch6'],
  ['谈判破裂原因', 'why negotiations fail', DEAL + '#ch7'],
);
// how-gps-finds-you (2026-12-23, tech/networks).
const GPS = 'tech/networks/how-gps-finds-you/';
chapters.push(
  ['扩频通信', 'how GPS signals are received below noise', GPS + '#ch3'],
  ['手机海拔为什么不准', 'why is GPS altitude inaccurate', GPS + '#ch4'],
  ['GPS 精度', 'how accurate is GPS', GPS + '#ch5'],
  ['城市峡谷', 'urban canyon', GPS + '#ch6'],
  ['室内定位', 'indoor positioning', GPS + '#ch8'],
  ['载波相位', 'carrier phase', GPS + '#ch10'],
);
// how-a-home-language-gets-lost (2026-12-23, language/change).
const HOMELANG = 'language/change/how-a-home-language-gets-lost/';
chapters.push(
  ['母语会忘吗', 'can you forget your native language', HOMELANG + '#ch1'],
  ['听得懂不会说', 'receptive bilingual', HOMELANG + '#ch2'],
  ['传承语', 'heritage language loss', HOMELANG + '#ch3'],
  ['语言转用', 'language shift', HOMELANG + '#ch7'],
  ['语言竞争模型', 'why do languages die', HOMELANG + '#ch9'],
  ['怎样让孩子保住母语', 'heritage language maintenance', HOMELANG + '#ch10'],
);
// what-consciousness-is (2026-12-23, philosophy/mind).
const CONSCIOUS = 'philosophy/mind/what-consciousness-is/';
chapters.push(
  ['意识的难问题', 'hard problem of consciousness', CONSCIOUS + '#ch2'],
  ['盲视', 'blindsight', CONSCIOUS + '#ch3'],
  ['全局工作空间理论', 'global workspace theory', CONSCIOUS + '#ch6'],
  ['整合信息理论', 'integrated information theory', CONSCIOUS + '#ch7'],
  ['对抗式合作', 'Cogitate consortium', CONSCIOUS + '#ch8'],
  ['身心问题', 'mind-body problem', CONSCIOUS + '#ch9'],
  ['AI 有意识吗', 'can AI be conscious', CONSCIOUS + '#ch11'],
);
// how-prices-are-chosen (2026-12-23, economics/markets).
const PRICES = 'economics/markets/how-prices-are-chosen/';
chapters.push(
  ['支付意愿', 'willingness to pay', PRICES + '#ch1'],
  ['三档套餐', 'three-tier pricing', PRICES + '#ch3'],
  ['打包定价', 'bundle pricing', PRICES + '#ch5'],
  ['动态定价', 'dynamic pricing', PRICES + '#ch7'],
  ['9.9 元定价', 'charm pricing', PRICES + '#ch8'],
  ['自动续费', 'subscription trap', PRICES + '#ch9'],
  ['千人千价', 'surveillance pricing', PRICES + '#ch10'],
);
// why-some-things-go-viral (2026-12-23, society/networks).
const VIRAL = 'society/networks/why-some-things-go-viral/';
chapters.push(
  ['分支过程', 'viral coefficient', VIRAL + '#ch3'],
  ['病毒式传播', 'structural virality', VIRAL + '#ch4'],
  ['走红靠运气吗', 'is going viral luck', VIRAL + '#ch5'],
  ['标题党', 'clickbait', VIRAL + '#ch6'],
  ['谣言为什么传得快', 'does false news spread faster than truth', VIRAL + '#ch7'],
  ['爆款能预测吗', 'can you predict what will go viral', VIRAL + '#ch9'],
  ['推荐页', 'how social media algorithms decide what you see', VIRAL + '#ch10'],
);
// will-anyone-want-it (2026-12-24, economics/markets).
const WANT = 'economics/markets/will-anyone-want-it/';
chapters.push(
  ['假想偏差', 'hypothetical bias', WANT + '#ch1'],
  ['三分法则', 'how many user interviews are enough', WANT + '#ch3'],
  ['假门测试', 'fake door test', WANT + '#ch4'],
  ['提前停止实验', 'when to stop an A/B test', WANT + '#ch6'],
  ['厚尾创新', 'how many ideas to test', WANT + '#ch7'],
  ['精益创业有用吗', 'does lean startup work', WANT + '#ch10'],
);
// how-attachment-works (2026-12-24, childhood/mind).
const ATTACH = 'childhood/mind/how-attachment-works/';
chapters.push(
  ['分离焦虑', 'separation anxiety', ATTACH + '#ch1'],
  ['陌生情境', 'Strange Situation', ATTACH + '#ch3'],
  ['依恋对孩子将来的影响', 'effects of insecure attachment', ATTACH + '#ch6'],
  ['依恋类型测试', 'attachment style quiz', ATTACH + '#ch7'],
  ['依恋研究前沿', 'attachment research frontier', ATTACH + '#ch10'],
);
// what-tests-measure (2026-12-24, psychology/individual).
const TESTS = 'psychology/individual/what-tests-measure/';
chapters.push(
  ['智商测试准吗', 'what does IQ measure', TESTS + '#ch1'],
  ['重测信度', 'test-retest reliability', TESTS + '#ch2'],
  ['一般智力', 'positive manifold', TESTS + '#ch4'],
  ['弗林效应', 'reverse Flynn effect', TESTS + '#ch5'],
  ['大五人格', 'Big Five personality traits', TESTS + '#ch8'],
  ['MBTI 准吗', 'is the MBTI accurate', TESTS + '#ch9'],
  ['AI 智商测试', 'can AI take an IQ test', TESTS + '#ch11'],
);
// how-money-changed-shape (2026-12-24, history/economy).
const MONEYHIST = 'history/economy/how-money-changed-shape/';
chapters.push(
  ['以物易物存在过吗', 'barter myth', MONEYHIST + '#ch1'],
  ['最早的硬币', 'oldest coins in the world', MONEYHIST + '#ch3'],
  ['罗马货币贬值', 'roman debasement', MONEYHIST + '#ch4'],
  ['格雷欣法则', 'bad money drives out good', MONEYHIST + '#ch5'],
  ['世界上最早的纸币', 'who invented paper money', MONEYHIST + '#ch6'],
  ['古典金本位', 'how did the gold standard work', MONEYHIST + '#ch9'],
  ['现金会消失吗', 'what backs money today', MONEYHIST + '#ch10'],
);
// how-tap-water-reaches-you (2026-12-24, tech/water).
const WATER = 'tech/water/how-tap-water-reaches-you/';
chapters.push(
  ['絮凝', 'water treatment process', WATER + '#ch2'],
  ['余氯', 'why does tap water smell like chlorine', WATER + '#ch5'],
  ['水塔原理', 'how do water towers work', WATER + '#ch6'],
  ['水锤', 'water hammer', WATER + '#ch7'],
  ['铅水管', 'PFAS in drinking water', WATER + '#ch10'],
);
// how-courts-decide (2026-12-24, society/law).
const COURTS = 'society/law/how-courts-decide/';
chapters.push(
  ['举证责任', 'presumption of innocence', COURTS + '#ch2'],
  ['排除合理怀疑', 'balance of probabilities', COURTS + '#ch3'],
  ['检察官谬误', 'prosecutor\'s fallacy', COURTS + '#ch5'],
  ['英美法系', 'stare decisis', COURTS + '#ch6'],
  ['辩诉交易', 'plea bargaining', COURTS + '#ch9'],
  ['饥饿法官效应', 'hungry judge effect', COURTS + '#ch10'],
  ['冤案率', 'wrongful conviction rate', COURTS + '#ch11'],
);
// how-religions-spread (2026-12-24, society/religion).
const FAITH = 'society/religion/how-religions-spread/';
chapters.push(
  ['世界宗教人口', 'largest religions in the world', FAITH + '#ch1'],
  ['早期基督教的增长', 'rise of christianity in the roman empire', FAITH + '#ch3'],
  ['丝绸之路与佛教', 'buddhism on the silk road', FAITH + '#ch5'],
  ['佛教是怎么传入中国的', 'how did buddhism spread to china', FAITH + '#ch6'],
  ['宗教为什么会消失', 'leaving a religion', FAITH + '#ch10'],
  ['世俗化', 'secularization', FAITH + '#ch11'],
);
// how-bacteria-beat-antibiotics (2026-12-24, biology/cells).
const BACTERIA = 'biology/cells/how-bacteria-beat-antibiotics/';
chapters.push(
  ['细菌和病毒有什么不同', 'bacteria vs virus', BACTERIA + '#ch1'],
  ['彷徨实验', 'fluctuation test', BACTERIA + '#ch3'],
  ['外排泵', 'efflux pump', BACTERIA + '#ch4'],
  ['质粒', 'plasmid', BACTERIA + '#ch5'],
  ['抗生素要吃完一个疗程吗', 'do you have to finish antibiotics', BACTERIA + '#ch7'],
  ['新抗生素研发', 'new antibiotics pipeline', BACTERIA + '#ch9'],
  ['噬菌体疗法', 'phage therapy', BACTERIA + '#ch10'],
);
// how-the-solar-system-formed (2026-12-24, earth/astronomy).
const SOLSYS = 'earth/astronomy/how-the-solar-system-formed/';
chapters.push(
  ['星云假说', 'nebular hypothesis', SOLSYS + '#ch2'],
  ['冰线', 'frost line', SOLSYS + '#ch3'],
  ['星子', 'planetesimal', SOLSYS + '#ch4'],
  ['行星迁移', 'Grand Tack', SOLSYS + '#ch6'],
  ['大碰撞假说', 'giant impact hypothesis', SOLSYS + '#ch7'],
  ['太阳系的年龄', 'how old is the solar system', SOLSYS + '#ch8'],
  ['第九行星', 'Planet Nine', SOLSYS + '#ch10'],
);
// how-rocks-form (2026-12-24, earth/geo).
const ROCKS = 'earth/geo/how-rocks-form/';
chapters.push(
  ['三大类岩石', 'types of rocks', ROCKS + '#ch1'],
  ['花岗岩和玄武岩的区别', 'granite vs basalt', ROCKS + '#ch3'],
  ['岩石循环', 'rock cycle diagram', ROCKS + '#ch6'],
  ['地层层序律', 'law of superposition', ROCKS + '#ch7'],
  ['同位素测年', 'radiometric dating', ROCKS + '#ch8'],
  ['地质年代表', 'geologic time scale', ROCKS + '#ch9'],
  ['最古老的岩石', 'oldest rock on Earth', ROCKS + '#ch10'],
);
// how-fluids-flow (2026-12-24, physics/mechanics).
const FLUIDS = 'physics/mechanics/how-fluids-flow/';
chapters.push(
  ['蜂蜜为什么流得慢', 'why is honey so thick', FLUIDS + '#ch1'],
  ['伯努利方程', 'Bernoulli equation', FLUIDS + '#ch3'],
  ['泊肃叶定律', 'Poiseuille\'s law', FLUIDS + '#ch5'],
  ['雷诺数', 'laminar vs turbulent flow', FLUIDS + '#ch6'],
  ['卡门涡街', 'vortex shedding', FLUIDS + '#ch7'],
  ['高尔夫球为什么有小坑', 'what is a boundary layer', FLUIDS + '#ch9'],
  ['纳维斯托克斯方程', 'Navier-Stokes Millennium Prize', FLUIDS + '#ch10'],
);
// why-cities-grow (2026-12-24, society/cities).
const CITIES = 'society/cities/why-cities-grow/';
chapters.push(
  ['集聚经济', 'urban wage premium', CITIES + '#ch3'],
  ['城市标度律', 'urban scaling', CITIES + '#ch4'],
  ['位序规模法则', 'rank-size rule', CITIES + '#ch5'],
  ['诱导需求', 'induced demand', CITIES + '#ch7'],
  ['拥堵费', 'congestion pricing', CITIES + '#ch8'],
  ['幽灵堵车', 'phantom traffic jam', CITIES + '#ch9'],
  ['甜甜圈效应', 'donut effect', CITIES + '#ch10'],
);
// where-wastewater-goes (2026-12-24, tech/water).
const SEWAGE = 'tech/water/where-wastewater-goes/';
chapters.push(
  ['存水弯', 'why do drains smell', SEWAGE + '#ch2'],
  ['活性污泥法', 'sewage treatment process', SEWAGE + '#ch5'],
  ['富营养化', 'eutrophication', SEWAGE + '#ch6'],
  ['氧垂曲线', 'biochemical oxygen demand', SEWAGE + '#ch7'],
  ['化粪池原理', 'how does a septic tank work', SEWAGE + '#ch9'],
  ['湿巾能冲马桶吗', 'can you flush wet wipes', SEWAGE + '#ch11'],
  ['污水监测疫情', 'wastewater surveillance', SEWAGE + '#ch10'],
);
// why-learning-a-language-is-hard (2026-12-24, language/learning).
const L2 = 'language/learning/why-learning-a-language-is-hard/';
chapters.push(
  ['学会一门外语要多少小时', 'how long does it take to learn a language', L2 + '#ch1'],
  ['听不出外语的音', 'high variability phonetic training', L2 + '#ch2'],
  ['第二语言关键期', 'best age to learn a language', L2 + '#ch4'],
  ['词汇覆盖率', 'vocabulary coverage', L2 + '#ch5'],
  ['外语语法要不要学', 'should you study grammar', L2 + '#ch7'],
  ['可理解输入', 'comprehensible input', L2 + '#ch8'],
  ['用App学外语有用吗', 'can you learn a language with an app', L2 + '#ch10'],
);
// why-inventions-spread-slowly (2026-12-24, history/technology).
const SPREAD = 'history/technology/why-inventions-spread-slowly/';
chapters.push(
  ['巴斯模型', 'technology adoption curve', SPREAD + '#ch2'],
  ['杂交玉米的扩散', 'hybrid corn diffusion', SPREAD + '#ch3'],
  ['活字印刷', 'movable type in China', SPREAD + '#ch4'],
  ['工厂电气化', 'factory electrification', SPREAD + '#ch7'],
  ['S 曲线预测', 'S-curve forecasting', SPREAD + '#ch9'],
  ['技术普及越来越快吗', 'adoption lag', SPREAD + '#ch10'],
  ['生产率悖论', 'productivity paradox', SPREAD + '#ch11'],
);
// why-rhythm-moves-us (2026-12-24, arts/music).
const RHYTHM = 'arts/music/why-rhythm-moves-us/';
chapters.push(
  ['拍号', 'difference between rhythm and beat', RHYTHM + '#ch3'],
  ['切分音', 'syncopation', RHYTHM + '#ch4'],
  ['复节奏', 'polyrhythm', RHYTHM + '#ch5'],
  ['摇摆比', 'swing ratio', RHYTHM + '#ch6'],
  ['跟拍子', 'sensorimotor synchronization', RHYTHM + '#ch7'],
  ['板眼', 'odd time signatures', RHYTHM + '#ch10'],
  ['怎么数拍子', 'how to count beats in a song', RHYTHM + '#ch11'],
);
// how-coffee-and-tea-extract (2026-12-24, food/drinks).
const COFFEE = 'food/drinks/how-coffee-and-tea-extract/';
chapters.push(
  ['咖啡萃取率', 'coffee to water ratio', COFFEE + '#ch1'],
  ['研磨度和萃取', 'coffee grind size', COFFEE + '#ch2'],
  ['通道效应', 'espresso channeling', COFFEE + '#ch5'],
  ['六大茶类', 'types of tea', COFFEE + '#ch7'],
  ['茶为什么会涩', 'why is tea bitter', COFFEE + '#ch8'],
  ['咖啡因半衰期', 'caffeine half-life', COFFEE + '#ch9'],
  ['冷萃咖啡酸不酸', 'is cold brew less acidic', COFFEE + '#ch10'],
);
// how-a-camera-makes-a-picture (2026-12-24, arts/visual).
const CAMERA = 'arts/visual/how-a-camera-makes-a-picture/';
chapters.push(
  ['背景虚化', 'depth of field', CAMERA + '#ch3'],
  ['安全快门', 'rolling shutter', CAMERA + '#ch4'],
  ['感光度', 'what is ISO in photography', CAMERA + '#ch6'],
  ['曝光三要素', 'exposure triangle', CAMERA + '#ch7'],
  ['拜耳滤镜', 'demosaicing', CAMERA + '#ch8'],
  ['计算摄影', 'portrait mode', CAMERA + '#ch9'],
  ['内容凭证', 'content credentials', CAMERA + '#ch10'],
);
// what-plastic-is (2026-12-24, chemistry/matter).
const PLASTIC = 'chemistry/matter/what-plastic-is/';
chapters.push(
  ['聚合反应', 'how is plastic made', PLASTIC + '#ch2'],
  ['玻璃化转变温度', 'glass transition temperature', PLASTIC + '#ch4'],
  ['塑料瓶底的数字是什么意思', 'resin identification code', PLASTIC + '#ch6'],
  ['塑料多久能降解', 'how long does plastic take to break down', PLASTIC + '#ch7'],
  ['微塑料对人体有害吗', 'are microplastics harmful', PLASTIC + '#ch9'],
  ['塑料能回收几次', 'downcycling', PLASTIC + '#ch10'],
  ['可堆肥塑料', 'biodegradable vs compostable', PLASTIC + '#ch11'],
);
// what-standard-deviation-means (2026-12-24, probability/statistics).
const STDEV = 'probability/statistics/what-standard-deviation-means/';
chapters.push(
  ['标准差怎么算', 'how to calculate standard deviation', STDEV + '#ch2'],
  ['方差', 'variance', STDEV + '#ch4'],
  ['方差和标准差的区别', 'variance vs standard deviation', STDEV + '#ch4'],
  ['为什么除以n-1', 'why divide by n-1', STDEV + '#ch5'],
  ['68-95-99.7法则', 'empirical rule', STDEV + '#ch6'],
  ['标准差和标准误的区别', 'standard deviation vs standard error', STDEV + '#ch8'],
  ['误差传递', 'combining uncertainties', STDEV + '#ch9'],
  ['离群值', 'median absolute deviation', STDEV + '#ch10'],
);
// what-causes-the-northern-lights (2026-12-24, earth/astronomy).
const AURORA = 'earth/astronomy/what-causes-the-northern-lights/';
chapters.push(
  ['极光为什么有不同颜色', 'why are the northern lights green', AURORA + '#ch2'],
  ['磁镜', 'magnetosphere', AURORA + '#ch4'],
  ['磁重联', 'auroral substorm', AURORA + '#ch5'],
  ['Kp 指数', 'where can you see the northern lights', AURORA + '#ch6'],
  ['日冕物质抛射', 'solar wind', AURORA + '#ch7'],
  ['卡林顿事件', 'geomagnetic storm', AURORA + '#ch8'],
  ['木星极光', 'do other planets have auroras', AURORA + '#ch10'],
);
// how-film-editing-works (2026-12-24, arts/film).
const FILMCUT = 'arts/film/how-film-editing-works/';
chapters.push(
  ['似动现象', 'why is film 24 fps', FILMCUT + '#ch1'],
  ['剪辑的种类', 'types of cuts in film', FILMCUT + '#ch3'],
  ['180度规则', '180 degree rule', FILMCUT + '#ch4'],
  ['变化盲', 'change blindness', FILMCUT + '#ch7'],
  ['库里肖夫效应', 'kuleshov effect', FILMCUT + '#ch8'],
  ['平均镜头长度', 'average shot length', FILMCUT + '#ch9'],
  ['竖屏短视频的镜头长度', 'short video shot length', FILMCUT + '#ch10'],
);
// what-killed-the-dinosaurs (2026-12-24, biology/ecology).
const DINO = 'biology/ecology/what-killed-the-dinosaurs/';
chapters.push(
  ['化石记录不完整', 'incomplete fossil record', DINO + '#ch2'],
  ['铱层', 'iridium layer', DINO + '#ch3'],
  ['希克苏鲁伯', 'Chicxulub', DINO + '#ch4'],
  ['撞击冬季', 'asteroid winter', DINO + '#ch6'],
  ['五次大灭绝', 'mass extinctions', DINO + '#ch9'],
  ['第六次大灭绝', 'sixth mass extinction', DINO + '#ch10'],
  ['德干火山', 'Deccan Traps', DINO + '#ch11'],
);
// what-is-eulers-number (2026-12-24, math/calculus).
const EULER = 'math/calculus/what-is-eulers-number/';
chapters.push(
  ['连续复利的极限', 'value of e', EULER + '#ch2'],
  ['e 是什么', 'number e', EULER + '#ch2'],
  ['e的x次方的导数', 'derivative of e^x', EULER + '#ch3'],
  ['自然对数', 'natural logarithm', EULER + '#ch4'],
  ['37%法则', 'secretary problem', EULER + '#ch6'],
  ['牛顿冷却定律', 'newton\'s law of cooling', EULER + '#ch7'],
  ['欧拉恒等式', 'euler\'s identity', EULER + '#ch8'],
  ['超越数', 'is e irrational', EULER + '#ch10'],
);
// how-gravity-bends-time (2026-12-24, physics/modern).
const GRAVT = 'physics/modern/how-gravity-bends-time/';
chapters.push(
  ['爱因斯坦电梯', 'why are you weightless in free fall', GRAVT + '#ch2'],
  ['测地线', 'geodesic', GRAVT + '#ch5'],
  ['时空弯曲', 'rubber sheet analogy', GRAVT + '#ch6'],
  ['爱因斯坦场方程', 'Einstein field equations', GRAVT + '#ch7'],
  ['光线偏折', 'why does gravity bend light', GRAVT + '#ch8'],
  ['量子引力', 'quantum gravity', GRAVT + '#ch11'],
);
// how-leverage-cuts-both-ways (2026-12-24, investment/portfolio).
const LEVER = 'investment/portfolio/how-leverage-cuts-both-ways/';
chapters.push(
  ['杠杆倍数怎么算', 'leverage ratio explained', LEVER + '#ch1'],
  ['爆仓是什么意思', 'what is a margin call', LEVER + '#ch3'],
  ['爆仓概率', 'probability of a margin call', LEVER + '#ch4'],
  ['连环爆仓', 'liquidation cascade', LEVER + '#ch5'],
  ['每日重置', 'inverse etf', LEVER + '#ch6'],
  ['隐含杠杆', 'total return swap', LEVER + '#ch8'],
);
// how-a-trade-gets-done (2026-12-24, investment/basics).
const TRADE = 'investment/basics/how-a-trade-gets-done/';
chapters.push(
  ['订单簿是什么', 'market order vs limit order', TRADE + '#ch2'],
  ['价格冲击', 'market impact cost', TRADE + '#ch4'],
  ['集合竞价是什么', 'closing auction', TRADE + '#ch5'],
  ['做市商靠什么赚钱', 'what is the bid-ask spread', TRADE + '#ch6'],
  ['暗池是什么', 'payment for order flow', TRADE + '#ch7'],
  ['T+1是什么意思', 'what does t+1 mean', TRADE + '#ch8'],
);
// what-dark-matter-is (2026-12-24, earth/astronomy).
const DARKM = 'earth/astronomy/what-dark-matter-is/';
chapters.push(
  ['旋转曲线', 'why do galaxies spin so fast', DARKM + '#ch2'],
  ['子弹星系团', 'Bullet Cluster', DARKM + '#ch5'],
  ['宇宙微波背景', 'cosmic microwave background', DARKM + '#ch6'],
  ['轴子', 'what is dark matter made of', DARKM + '#ch8'],
  ['找到暗物质了吗', 'has dark matter been found', DARKM + '#ch9'],
  ['修正引力', 'MOND', DARKM + '#ch10'],
  ['暗能量', 'dark matter vs dark energy', DARKM + '#ch11'],
);
// how-lost-scripts-are-read (2026-12-24, language/writing).
const SCRIPTS = 'language/writing/how-lost-scripts-are-read/';
chapters.push(
  ['音节文字', 'alphabet vs syllabary', SCRIPTS + '#ch2'],
  ['罗塞塔石碑上写了什么', 'what does the rosetta stone say', SCRIPTS + '#ch3'],
  ['圣书字', 'are hieroglyphs letters or pictures', SCRIPTS + '#ch4'],
  ['线形文字B', 'linear b', SCRIPTS + '#ch5'],
  ['唯一解距离', 'unicity distance', SCRIPTS + '#ch6'],
  ['还没破译的文字', 'undeciphered scripts', SCRIPTS + '#ch9'],
  ['AI能破译古文字吗', 'can AI decipher ancient scripts', SCRIPTS + '#ch10'],
);
// why-ships-float (2026-12-24, engineering/ships).
const SHIPS = 'engineering/ships/why-ships-float/';
chapters.push(
  ['自由液面', 'free surface effect', SHIPS + '#ch6'],
);
// why-achilles-catches-the-tortoise (2026-12-24, philosophy/reasoning).
const ZENO = 'philosophy/reasoning/why-achilles-catches-the-tortoise/';
chapters.push(
  ['芝诺悖论', 'zeno\'s paradox', ZENO + '#ch2'],
  ['超任务', 'supertask', ZENO + '#ch4'],
  ['沙堆悖论', 'sorites paradox', ZENO + '#ch6'],
  ['忒修斯之船', 'ship of theseus', ZENO + '#ch7'],
  ['说谎者悖论', 'liar paradox', ZENO + '#ch8'],
);
// how-qr-codes-work (2026-12-24, tech/devices).
const QRCODE = 'tech/devices/how-qr-codes-work/';
chapters.push(
  ['二维码为什么有三个大方块', 'what are the three squares in a QR code', QRCODE + '#ch2'],
  ['透视校正', 'homography', QRCODE + '#ch3'],
  ['二维码容错率', 'QR code error correction level', QRCODE + '#ch6'],
  ['扫二维码安全吗', 'are QR codes safe', QRCODE + '#ch11'],
);
// what-caused-the-french-revolution (2026-12-24, history/states).
const FRENCHREV = 'history/states/what-caused-the-french-revolution/';
chapters.push(
  ['路易十六的债务', 'why was france in debt in 1789', FRENCHREV + '#ch2'],
  ['让他们吃蛋糕', 'let them eat cake', FRENCHREV + '#ch4'],
  ['三级会议', 'estates general', FRENCHREV + '#ch6'],
  ['攻占巴士底狱', 'storming of the bastille', FRENCHREV + '#ch7'],
);
// how-hurricanes-form (2026-12-24, earth/climate).
const STORM = 'earth/climate/how-hurricanes-form/';
chapters.push(
  ['台风形成的条件', 'what conditions does a hurricane need', STORM + '#ch2'],
  ['台风眼', 'eye of a hurricane', STORM + '#ch4'],
  ['台风强度上限', 'maximum potential intensity', STORM + '#ch6'],
  ['台风路径图怎么看', 'cone of uncertainty', STORM + '#ch8'],
  ['风暴潮', 'storm surge', STORM + '#ch9'],
);
// how-carbon-dating-works (2026-12-24, history/evidence).
const CARBON14 = 'history/evidence/how-carbon-dating-works/';
chapters.push(
  ['树轮校准', 'radiocarbon calibration curve', CARBON14 + '#ch4'],
  ['海洋储库效应', 'marine reservoir effect', CARBON14 + '#ch7'],
  ['都灵裹尸布碳 14', 'Shroud of Turin carbon dating', CARBON14 + '#ch8'],
  ['核弹碳 14', 'bomb pulse dating', CARBON14 + '#ch10'],
);
// where-is-everybody (2026-12-24, earth/astronomy).
const FERMI = 'earth/astronomy/where-is-everybody/';
chapters.push(
  ['德雷克方程', 'drake equation explained', FERMI + '#ch2'],
  ['银河系殖民', 'galactic colonization', FERMI + '#ch5'],
  ['大过滤器理论', 'great filter theory', FERMI + '#ch7'],
  ['人择原理', 'anthropic principle', FERMI + '#ch8'],
);
// how-poems-keep-time (2026-12-24, language/poetry).
const POEM = 'language/poetry/how-poems-keep-time/';
chapters.push(
  ['平仄是什么意思', 'level and oblique tones', POEM + '#ch2'],
  ['五步抑扬格', 'iambic pentameter examples', POEM + '#ch3'],
  ['五律平仄', 'chinese regulated verse', POEM + '#ch4'],
  ['入声字怎么判断', 'entering tone', POEM + '#ch6'],
);
// what-causes-ice-ages (2026-12-24, earth/climate).
const ICEAGE = 'earth/climate/what-causes-ice-ages/';
chapters.push(
  ['冰芯', 'ice core records', ICEAGE + '#ch2'],
  ['米兰科维奇循环', 'Milankovitch cycles', ICEAGE + '#ch3'],
  ['二氧化碳滞后于温度', 'does CO2 lead or lag temperature', ICEAGE + '#ch6'],
  ['冰期是怎么结束的', 'what ended the last ice age', ICEAGE + '#ch7'],
  ['中更新世转型', 'mid-Pleistocene transition', ICEAGE + '#ch8'],
);
// why-oil-and-water-dont-mix (2026-12-24, food/cooking).
const OILWATER = 'food/cooking/why-oil-and-water-dont-mix/';
chapters.push(
  ['疏水效应', 'hydrophobic effect', OILWATER + '#ch2'],
  ['乳化剂的作用', 'how do emulsifiers work', OILWATER + '#ch4'],
  ['蛋黄酱油水分离怎么救', 'how to fix broken mayonnaise', OILWATER + '#ch6'],
  ['肥皂去污原理', 'how does soap work', OILWATER + '#ch7'],
);
// why-volcanoes-erupt (2026-12-24, earth/geo).
const VOLCANO = 'earth/geo/why-volcanoes-erupt/';
chapters.push(
  ['岩浆房', 'magma chamber', VOLCANO + '#ch1'],
  ['盾状火山', 'types of volcanoes', VOLCANO + '#ch5'],
  ['火山碎屑流', 'pyroclastic flow', VOLCANO + '#ch7'],
  ['火山爆发指数', 'volcanic explosivity index', VOLCANO + '#ch8'],
);
// why-things-keep-spinning (2026-12-24, physics/mechanics).
const SPIN = 'physics/mechanics/why-things-keep-spinning/';
chapters.push(
  ['转动惯量', 'moment of inertia formula', SPIN + '#ch2'],
  ['角动量守恒', 'angular momentum', SPIN + '#ch3'],
  ['陀螺为什么不会倒', 'why do gyroscopes stay upright', SPIN + '#ch6'],
  ['猫为什么能翻身', 'falling cat problem', SPIN + '#ch8'],
);
// how-buildings-survive-earthquakes (2026-12-24, engineering/structures).
const QUAKE = 'engineering/structures/how-buildings-survive-earthquakes/';
chapters.push(
  ['反应谱', 'response spectrum', QUAKE + '#ch3'],
  ['软弱层', 'soft story building', QUAKE + '#ch5'],
  ['砂土液化', 'soil liquefaction', QUAKE + '#ch6'],
  ['基础隔震', 'base isolation', QUAKE + '#ch8'],
  ['台北101阻尼器', 'Taipei 101 damper', QUAKE + '#ch9'],
);
// what-entanglement-is (2026-12-24, physics/modern).
const ENTANGLE = 'physics/modern/what-entanglement-is/';
chapters.push(
  ['隐变量', 'hidden variables', ENTANGLE + '#ch4'],
  ['贝尔不等式', 'Bell inequality', ENTANGLE + '#ch5'],
  ['贝尔实验', 'loophole-free Bell test', ENTANGLE + '#ch7'],
  ['量子隐形传态', 'quantum teleportation', ENTANGLE + '#ch10'],
);
// how-the-pyramids-were-built (2026-12-24, history/technology).
const PYRAMID = 'history/technology/how-the-pyramids-were-built/';
chapters.push(
  ['梅勒日记', 'diary of Merer', PYRAMID + '#ch4'],
  ['金字塔坡道', 'pyramid ramps', PYRAMID + '#ch6'],
  ['金字塔是奴隶建的吗', 'did slaves build the pyramids', PYRAMID + '#ch9'],
  ['金字塔大空腔', 'ScanPyramids', PYRAMID + '#ch11'],
);
// what-the-columbian-exchange-changed (2026-12-24, history/economy).
const COLUMBUS = 'history/economy/what-the-columbian-exchange-changed/';
chapters.push(
  ['大西洋奴隶贸易', 'atlantic slave trade', COLUMBUS + '#ch6'],
  ['红薯什么时候传入中国', 'when did sweet potato reach china', COLUMBUS + '#ch8'],
  ['爱尔兰大饥荒', 'irish potato famine causes', COLUMBUS + '#ch9'],
  ['梅毒起源', 'origin of syphilis', COLUMBUS + '#ch10'],
);
// how-radar-works (2026-12-24, signal/systems).
const RADAR = 'signal/systems/how-radar-works/';
chapters.push(
  ['雷达方程', 'radar equation', RADAR + '#ch2'],
  ['脉冲压缩', 'pulse compression', RADAR + '#ch4'],
  ['多普勒雷达', 'Doppler radar', RADAR + '#ch5'],
  ['天气雷达', 'weather radar', RADAR + '#ch6'],
  ['合成孔径雷达', 'synthetic aperture radar', RADAR + '#ch8'],
);
// how-cells-divide (2026-12-24, biology/cells).
const DIVIDE = 'biology/cells/how-cells-divide/';
chapters.push(
  ['细胞周期', 'cell cycle', DIVIDE + '#ch2'],
  ['细胞周期分为哪几个时期', 'cell cycle phases', DIVIDE + '#ch2'],
  ['纺锤体', 'mitotic spindle', DIVIDE + '#ch4'],
  ['有丝分裂各时期特点', 'mitosis stages in order', DIVIDE + '#ch6'],
  ['周期蛋白', 'cyclin', DIVIDE + '#ch8'],
);
// how-cells-make-energy (2026-12-24, biology/cells).
const RESPIRE = 'biology/cells/how-cells-make-energy/';
chapters.push(
  ['糖酵解', 'glycolysis', RESPIRE + '#ch3'],
  ['电子传递链', 'electron transport chain', RESPIRE + '#ch5'],
  ['ATP 合酶', 'ATP synthase', RESPIRE + '#ch6'],
  ['一个葡萄糖产生多少 ATP', 'how many ATP per glucose', RESPIRE + '#ch7'],
  ['内共生学说', 'endosymbiotic theory', RESPIRE + '#ch10'],
);
// which-shapes-tile-a-floor (2026-12-24, arts/visual).
const TILES = 'arts/visual/which-shapes-tile-a-floor/';
chapters.push(
  ['五边形密铺', 'pentagon tiling', TILES + '#ch3'],
  ['墙纸群', 'wallpaper group', TILES + '#ch5'],
  ['彭罗斯密铺', 'penrose tiling', TILES + '#ch7'],
  ['准晶体', 'quasicrystal', TILES + '#ch8'],
  ['帽子瓷砖', 'einstein tile', TILES + '#ch9'],
);
// how-trains-stay-on-track (2026-12-24, engineering/rail).
const RAIL = 'engineering/rail/how-trains-stay-on-track/';
chapters.push(
  ['火车没有差速器', 'how do trains turn', RAIL + '#ch2'],
  ['蛇行运动', 'why do trains sway', RAIL + '#ch5'],
  ['火车脱轨的原因', 'why do trains derail', RAIL + '#ch6'],
  ['铁轨下面为什么铺石子', 'why are there rocks on train tracks', RAIL + '#ch8'],
  ['磁浮', 'maglev', RAIL + '#ch9'],
);
// why-chocolate-turns-white (2026-12-24, food/cooking).
const CHOCO = 'food/cooking/why-chocolate-turns-white/';
chapters.push(
  ['可可脂熔点', 'cocoa butter melting point', CHOCO + '#ch3'],
  ['巧克力怎么调温', 'how to temper chocolate', CHOCO + '#ch4'],
  ['油霜', 'fat bloom', CHOCO + '#ch7'],
  ['巧克力进水', 'seized chocolate', CHOCO + '#ch9'],
  ['糖霜', 'sugar bloom', CHOCO + '#ch11'],
);
// why-concrete-hardens (2026-12-24, engineering/materials).
const CONCRETE = 'engineering/materials/why-concrete-hardens/';
chapters.push(
  ['水灰比', 'water-cement ratio', CONCRETE + '#ch4'],
  ['混凝土养护', 'concrete curing', CONCRETE + '#ch5'],
  ['钢筋混凝土', 'reinforced concrete', CONCRETE + '#ch6'],
  ['混凝土碳化', 'concrete spalling', CONCRETE + '#ch8'],
  ['古罗马混凝土', 'roman concrete', CONCRETE + '#ch9'],
);
// how-instruments-make-sound (2026-12-24, arts/music).
const INSTR = 'arts/music/how-instruments-make-sound/';
chapters.push(
  ['吉他发声原理', 'how does a guitar make sound', INSTR + '#ch2'],
  ['钢琴发声原理', 'how does a piano work', INSTR + '#ch4'],
  ['笛子的发声原理', 'how does a flute make sound', INSTR + '#ch5'],
  ['单簧管为什么比长笛低', 'why is a clarinet lower than a flute', INSTR + '#ch6'],
  ['鼓为什么没有音高', 'why drums have no pitch', INSTR + '#ch8'],
);
// how-elevators-work (2026-12-24, engineering/machines).
const LIFT = 'engineering/machines/how-elevators-work/';
chapters.push(
  ['电梯配重', 'elevator counterweight', LIFT + '#ch2'],
  ['曳引轮', 'traction sheave', LIFT + '#ch3'],
  ['电梯安全钳', 'overspeed governor', LIFT + '#ch5'],
  ['高楼电梯', 'how do elevators work in tall buildings', LIFT + '#ch8'],
  ['电梯调度', 'elevator dispatching', LIFT + '#ch9'],
);
// how-many-languages-are-there (2026-12-24, language/change).
const LANGCOUNT = 'language/change/how-many-languages-are-there/';
chapters.push(
  ['语言目录', 'number of living languages', LANGCOUNT + '#ch2'],
  ['宏语言', 'macrolanguage', LANGCOUNT + '#ch3'],
  ['巴布亚新几内亚有多少种语言', 'why are there so many languages', LANGCOUNT + '#ch4'],
  ['说的人最多的语言', 'most spoken languages', LANGCOUNT + '#ch6'],
  ['最古老的语言', 'oldest language in the world', LANGCOUNT + '#ch7'],
  ['每两周消失一种语言', 'a language dies every two weeks', LANGCOUNT + '#ch8'],
);
// why-bicycles-stay-upright (2026-12-24, engineering/machines).
const BIKE = 'engineering/machines/why-bicycles-stay-upright/';
chapters.push(
  ['自行车前叉为什么是斜的', 'why is a bicycle fork angled', BIKE + '#ch3'],
  ['反向转向', 'countersteering', BIKE + '#ch4'],
  ['自行车变速原理', 'how do bike gears work', BIKE + '#ch7'],
  ['骑车风阻', 'cycling power', BIKE + '#ch8'],
  ['刹前轮会翻车吗', 'will front brake flip bike', BIKE + '#ch9'],
);
// how-lightning-forms (2026-12-24, earth/climate).
const BOLT = 'earth/climate/how-lightning-forms/';
chapters.push(
  ['雷雨云', 'how do clouds become charged', BOLT + '#ch1'],
  ['梯级先导', 'does lightning go up or down', BOLT + '#ch3'],
  ['闪电为什么总打高的东西', 'why does lightning strike tall objects', BOLT + '#ch4'],
  ['雷声是怎么产生的', 'what causes thunder', BOLT + '#ch5'],
  ['闪电距离怎么算', 'how far away is lightning', BOLT + '#ch6'],
  ['闪电能发电吗', 'how much energy is in a lightning bolt', BOLT + '#ch7'],
  ['避雷针原理', 'how do lightning rods work', BOLT + '#ch8'],
);
// do-animals-have-language (2026-12-24, language/origins).
const ANIMAL = 'language/origins/do-animals-have-language/';
chapters.push(
  ['蜜蜂怎么交流', 'waggle dance', ANIMAL + '#ch2'],
  ['动物报警声', 'vervet monkey alarm calls', ANIMAL + '#ch4'],
  ['鸟类句法', 'bird syntax', ANIMAL + '#ch5'],
  ['中心嵌套', 'recursion in human language', ANIMAL + '#ch9'],
  ['AI 翻译动物语言', 'can AI decode animal language', ANIMAL + '#ch10'],
);
// is-time-travel-possible (2026-12-24, physics/modern).
const TIMETRAVEL = 'physics/modern/is-time-travel-possible/';
chapters.push(
  ['闭合类时曲线', 'wormhole time machine', TIMETRAVEL + '#ch3'],
  ['霍金的时间旅行者派对', 'chronology protection', TIMETRAVEL + '#ch5'],
  ['祖父悖论', 'grandfather paradox explained', TIMETRAVEL + '#ch6'],
  ['自洽性原理', 'Novikov self-consistency principle', TIMETRAVEL + '#ch7'],
  ['平行宇宙时间旅行', 'parallel worlds time travel', TIMETRAVEL + '#ch8'],
  ['因果循环', 'bootstrap paradox', TIMETRAVEL + '#ch10'],
);
// what-is-the-trolley-problem (2026-12-24, philosophy/ethics).
const TROLLEY = 'philosophy/ethics/what-is-the-trolley-problem/';
chapters.push(
  ['功利主义', 'utilitarianism', TROLLEY + '#ch2'],
  ['义务论', 'deontology', TROLLEY + '#ch3'],
  ['天桥难题', 'trolley problem variations', TROLLEY + '#ch4'],
  ['道德机器实验', 'moral intuitions', TROLLEY + '#ch5'],
  ['思想实验', 'thought experiment', TROLLEY + '#ch9'],
  ['自动驾驶伦理', 'self-driving car ethics', TROLLEY + '#ch10'],
);
// how-paint-colours-mix (2026-12-24, arts/colour).
const PAINT = 'arts/colour/how-paint-colours-mix/';
chapters.push(
  ['黄色加蓝色为什么等于绿色', 'Kubelka-Munk theory', PAINT + '#ch2'],
  ['紫色怎么调', 'what colors make purple', PAINT + '#ch3'],
  ['棕色怎么调', 'what colors make brown', PAINT + '#ch4'],
  ['着色力', 'tinting strength', PAINT + '#ch6'],
  ['颜料三原色', 'are red yellow and blue the primary colors', PAINT + '#ch8'],
  ['遮盖力', 'glazing in painting', PAINT + '#ch9'],
);
// why-popcorn-pops (2026-12-24, food/cooking).
const POPCORN = 'food/cooking/why-popcorn-pops/';
chapters.push(
  ['爆米花多少度爆开', 'what temperature does popcorn pop', POPCORN + '#ch3'],
  ['淀粉膨化', 'puffed starch', POPCORN + '#ch4'],
  ['玉米粒爆不开', 'why do some popcorn kernels not pop', POPCORN + '#ch6'],
  ['爆米花玉米含水量', 'popcorn moisture content', POPCORN + '#ch7'],
  ['最早的爆米花', 'popcorn in space', POPCORN + '#ch10'],
);
// why-onions-make-you-cry (2026-12-24, food/cooking).
const ONION = 'food/cooking/why-onions-make-you-cry/';
chapters.push(
  ['大蒜为什么拍碎才香', 'why crush garlic', ONION + '#ch2'],
  ['洋葱催泪因子', 'lachrymatory factor', ONION + '#ch3'],
  ['切洋葱用快刀', 'sharp knife onions', ONION + '#ch5'],
  ['切洋葱不流泪的方法', 'how to cut onions without crying', ONION + '#ch6'],
  ['酶促褐变', 'enzymatic browning', ONION + '#ch7'],
  ['苹果怎么不变黄', 'how to keep apples from turning brown', ONION + '#ch8'],
  ['不流泪的洋葱', 'tearless onion', ONION + '#ch10'],
);
// how-cheese-is-made (2026-12-24, food/cooking).
const CHEESE = 'food/cooking/how-cheese-is-made/';
chapters.push(
  ['酪蛋白胶束', 'what is casein', CHEESE + '#ch1'],
  ['凝乳酶', 'what is rennet', CHEESE + '#ch2'],
  ['奶酪出品率', 'how much milk to make cheese', CHEESE + '#ch4'],
  ['马苏里拉为什么会拉丝', 'why does mozzarella stretch', CHEESE + '#ch5'],
  ['奶酪为什么有洞', 'why does cheese have holes', CHEESE + '#ch7'],
  ['植物奶酪为什么不拉丝', 'animal-free cheese', CHEESE + '#ch10'],
);
// how-paper-folds (2026-12-24, arts/visual).
const PAPER = 'arts/visual/how-paper-folds/';
chapters.push(
  ['对折极限公式', 'paper folding theorem', PAPER + '#ch2'],
  ['纸为什么会有折痕', 'why paper creases', PAPER + '#ch4'],
  ['川崎定理', 'maekawa’s theorem', PAPER + '#ch6'],
  ['三浦折叠', 'miura fold', PAPER + '#ch7'],
  ['折纸公理', 'doubling the cube', PAPER + '#ch8'],
  ['地图折叠问题', 'map folding problem', PAPER + '#ch10'],
);
// how-machine-translation-works (2026-12-24, language/statistics).
const TRANSLATE = 'language/statistics/how-machine-translation-works/';
chapters.push(
  ['神经机器翻译', 'rule-based machine translation', TRANSLATE + '#ch2'],
  ['词对齐', 'word alignment', TRANSLATE + '#ch3'],
  ['统计机器翻译', 'statistical machine translation', TRANSLATE + '#ch4'],
  ['BLEU值', 'what is a good BLEU score', TRANSLATE + '#ch6'],
  ['机器翻译的性别偏见', 'gender bias in machine translation', TRANSLATE + '#ch7'],
  ['小语种翻译', 'low-resource languages', TRANSLATE + '#ch8'],
  ['谷歌翻译准确吗', 'is google translate accurate for japanese', TRANSLATE + '#ch10'],
);
// why-english-spelling-is-strange (2026-12-24, language/writing).
const SPELLING = 'language/writing/why-english-spelling-is-strange/';
chapters.push(
  ['哑字母', 'why are there silent letters in English', SPELLING + '#ch2'],
  ['元音大推移', 'great vowel shift explained', SPELLING + '#ch3'],
  ['debt 为什么有 b', 'why is there a b in debt', SPELLING + '#ch5'],
  ['正字法深度', 'is English phonetic', SPELLING + '#ch8'],
  ['英语拼写改革', 'English spelling reform', SPELLING + '#ch9'],
);
// how-animation-works (2026-12-24, arts/film).
const ANIMATION = 'arts/film/how-animation-works/';
chapters.push(
  ['动画十二法则', '12 principles of animation', ANIMATION + '#ch2'],
  ['动画间距', 'animation timing', ANIMATION + '#ch3'],
  ['压扁与拉长', 'squash and stretch', ANIMATION + '#ch4'],
  ['重叠动作', 'follow through animation', ANIMATION + '#ch6'],
  ['中间画', 'keyframe animation', ANIMATION + '#ch7'],
  ['定格动画', 'what is stop motion', ANIMATION + '#ch9'],
  ['AI 动画', 'AI animation', ANIMATION + '#ch10'],
);
// are-we-living-in-a-simulation (2026-12-24, philosophy/reasoning).
const SIMULATION = 'philosophy/reasoning/are-we-living-in-a-simulation/';
chapters.push(
  ['模拟论证', 'simulation argument', SIMULATION + '#ch1'],
  ['无差别原则', 'probability we live in a simulation', SIMULATION + '#ch3'],
  ['睡美人悖论', 'sleeping beauty paradox', SIMULATION + '#ch4'],
  ['缸中之脑', 'brain in a vat', SIMULATION + '#ch7'],
  ['语义外在论', 'semantic externalism', SIMULATION + '#ch8'],
);
// why-salt-melts-ice (2026-12-24, chemistry/solutions).
const SALT = 'chemistry/solutions/why-salt-melts-ice/';
chapters.push(
  ['盐水几度结冰', 'freezing point of salt water', SALT + '#ch3'],
  ['共晶点', 'eutectic temperature of salt', SALT + '#ch4'],
  ['冰加盐为什么更冷', 'why does salt make ice colder', SALT + '#ch5'],
  ['冰淇淋为什么不硬', 'why is ice cream soft', SALT + '#ch7'],
  ['甜菜汁融雪', 'road salt alternatives', SALT + '#ch10'],
  ['融雪盐最低温度', 'at what temperature does salt stop working', SALT + '#ch11'],
);
// how-tunnels-are-built-underwater (2026-12-24, engineering/tunnels).
const TUNNEL = 'engineering/tunnels/how-tunnels-are-built-underwater/';
chapters.push(
  ['盾构机工作原理', 'how does a tunnel boring machine work', TUNNEL + '#ch3'],
  ['掌子面压力', 'tunnel face pressure', TUNNEL + '#ch4'],
  ['沉管隧道', 'immersed tube tunnel', TUNNEL + '#ch6'],
  ['海底隧道里的水怎么排', 'how do undersea tunnels keep water out', TUNNEL + '#ch7'],
  ['地铁施工地面沉降', 'does tunnelling damage houses', TUNNEL + '#ch8'],
  ['世界最长海底隧道', 'longest undersea tunnel', TUNNEL + '#ch10'],
);
// why-an-hour-has-sixty-minutes (2026-12-24, history/technology).
const SIXTY = 'history/technology/why-an-hour-has-sixty-minutes/';
chapters.push(
  ['巴比伦六十进制', 'why did the Sumerians use base 60', SIXTY + '#ch1'],
  ['巴比伦数字', 'Babylonian numerals', SIXTY + '#ch3'],
  ['古埃及的小时', 'unequal hours', SIXTY + '#ch5'],
  ['十二时辰', 'ancient Chinese timekeeping', SIXTY + '#ch6'],
  ['法国十进制时间', 'French Revolutionary time', SIXTY + '#ch8'],
  ['零的发明', 'origin of Arabic numerals', SIXTY + '#ch9'],
  ['秒的重新定义', 'redefinition of the second', SIXTY + '#ch10'],
);
// why-you-cannot-divide-by-zero (2026-12-24, math/arithmetic).
const DIVZERO = 'math/arithmetic/why-you-cannot-divide-by-zero/';
chapters.push(
  ['0 除以 0', '0 divided by 0', DIVZERO + '#ch2'],
  ['黎曼球面', 'Riemann sphere', DIVZERO + '#ch6'],
  ['除零错误', 'ZeroDivisionError', DIVZERO + '#ch7'],
  ['约克敦号除以0', 'USS Yorktown divide by zero', DIVZERO + '#ch8'],
  ['0.999循环等于1吗', 'is 0.9 repeating equal to 1', DIVZERO + '#ch9'],
  ['负负得正', 'why is a negative times a negative a positive', DIVZERO + '#ch10'],
);
// is-pascals-wager-a-good-bet (2026-12-24, philosophy/ethics).
const PASCAL = 'philosophy/ethics/is-pascals-wager-a-good-bet/';
chapters.push(
  ['混合策略反驳', 'mixed strategies objection', PASCAL + '#ch5'],
  ['多神反驳', 'many gods objection', PASCAL + '#ch6'],
  ['信念的伦理', 'doxastic voluntarism', PASCAL + '#ch7'],
  ['帕斯卡打劫', 'pascal\'s mugging', PASCAL + '#ch8'],
  ['极小概率 极大价值', 'fanaticism decision theory', PASCAL + '#ch10'],
);
// what-the-turing-test-shows (2026-12-24, philosophy/mind).
const TURING = 'philosophy/mind/what-the-turing-test-shows/';
chapters.push(
  ['图灵测试的规则', 'can machines think', TURING + '#ch1'],
  ['图灵测试30%', 'Turing test pass rate', TURING + '#ch4'],
  ['第一个聊天机器人', 'ELIZA chatbot', TURING + '#ch6'],
  ['布洛克脑袋', 'Blockhead', TURING + '#ch7'],
  ['中文房间论证', 'Chinese room argument', TURING + '#ch8'],
  ['系统反驳', 'systems reply', TURING + '#ch9'],
  ['图灵测试的争议', 'Turing test criticism', TURING + '#ch10'],
);
// which-came-first-chicken-or-egg (2026-12-24, philosophy/reasoning).
const EGG = 'philosophy/reasoning/which-came-first-chicken-or-egg/';
chapters.push(
  ['鸡蛋的定义', 'what is a chicken egg', EGG + '#ch3'],
  ['第一只鸡是怎么来的', 'was there a first chicken', EGG + '#ch4'],
  ['红原鸡', 'red junglefowl', EGG + '#ch6'],
  ['互相依赖', 'circular dependency', EGG + '#ch8'],
  ['蛋壳蛋白证明先有鸡', 'ovocleidin-17', EGG + '#ch10'],
);
// how-vinyl-records-work (2026-12-24, arts/music).
const VINYL = 'arts/music/how-vinyl-records-work/';
chapters.push(
  ['唱片怎么分左右声道', 'how do records play stereo', VINYL + '#ch3'],
  ['内圈失真', 'inner groove distortion', VINYL + '#ch5'],
  ['RIAA 曲线', 'why do turntables need a preamp', VINYL + '#ch6'],
  ['黑胶唱片怎么做的', 'how are vinyl records made', VINYL + '#ch8'],
  ['黑胶和CD哪个音质好', 'does vinyl sound better', VINYL + '#ch9'],
  ['黑胶复兴', 'vinyl revival', VINYL + '#ch10'],
);
// why-we-cannot-remember-being-babies (2026-12-24, childhood/mind).
const BABY = 'childhood/mind/why-we-cannot-remember-being-babies/';
chapters.push(
  ['人几岁开始记事', 'age of first memory', BABY + '#ch1'],
  ['婴儿有记忆吗', 'do babies have memories', BABY + '#ch2'],
  ['童年失忆', 'infantile amnesia', BABY + '#ch3'],
  ['记忆什么时候丢的', 'when do we lose our baby memories', BABY + '#ch4'],
  ['新生神经元与遗忘', 'new neurons and forgetting', BABY + '#ch5'],
  ['真的记得还是听来的', 'remembering or being told', BABY + '#ch8'],
);
// how-fake-paintings-are-caught (2026-12-24, arts/visual).
const FAKES = 'arts/visual/how-fake-paintings-are-caught/';
chapters.push(
  ['范梅赫伦', 'Han van Meegeren', FAKES + '#ch2'],
  ['铅白测年', 'lead white dating', FAKES + '#ch3'],
  ['旧画布', 'tree-ring dating of panels', FAKES + '#ch6'],
  ['颜料断代', 'pigment dating', FAKES + '#ch6'],
  ['归属鉴定', 'art attribution', FAKES + '#ch8'],
  ['书画鉴定', 'Chinese painting connoisseurship', FAKES + '#ch9'],
  ['AI 鉴定名画', 'can AI detect fake art', FAKES + '#ch10'],
);
// does-birth-order-shape-personality (2026-12-24, childhood/mind).
const BIRTHORDER = 'childhood/mind/does-birth-order-shape-personality/';
chapters.push(
  ['年龄和排行混淆', 'are firstborns more responsible', BIRTHORDER + '#ch3'],
  ['兄弟姐妹对照', 'sibling comparison design', BIRTHORDER + '#ch4'],
  ['排行和性格', 'firstborn personality', BIRTHORDER + '#ch5'],
  ['出生顺序和智商', 'are firstborns smarter', BIRTHORDER + '#ch6'],
  ['独生子女自私吗', 'only child syndrome', BIRTHORDER + '#ch8'],
  ['出生顺序 最新研究', 'birth order research 2026', BIRTHORDER + '#ch10'],
);
// how-porcelain-is-made (2026-12-24, arts/craft).
const PORCELAIN = 'arts/craft/how-porcelain-is-made/';
chapters.push(
  ['泥烧了为什么变硬', 'what happens to clay in the kiln', PORCELAIN + '#ch4'],
  ['长石的作用', 'what does feldspar do in porcelain', PORCELAIN + '#ch5'],
  ['陶瓷收缩率', 'why does clay shrink when fired', PORCELAIN + '#ch6'],
  ['瓷器为什么透光', 'why is porcelain translucent', PORCELAIN + '#ch7'],
  ['开片', 'why does glaze crack', PORCELAIN + '#ch8'],
  ['青瓷为什么是青色', 'why is celadon green', PORCELAIN + '#ch9'],
  ['瓷器起源之争', 'origin of porcelain debate', PORCELAIN + '#ch12'],
);
// how-children-learn-to-count (2026-12-24, childhood/learning).
const COUNTING = 'childhood/learning/how-children-learn-to-count/';
chapters.push(
  ['一眼看出几个', 'subitising', COUNTING + '#ch2'],
  ['婴儿有数感吗', 'can babies count', COUNTING + '#ch3'],
  ['给我几个任务', 'knower levels', COUNTING + '#ch4'],
  ['基数原则', 'counting principles', COUNTING + '#ch5'],
  ['中文数字好学吗', 'why is eleven not oneteen', COUNTING + '#ch6'],
  ['孩子算数数手指', 'should kids count on their fingers', COUNTING + '#ch7'],
  ['儿童数概念研究前沿', 'early number research', COUNTING + '#ch10'],
);
// how-brunelleschis-dome-was-built (2026-12-24, arts/architecture).
const FLORENCEDOME = 'arts/architecture/how-brunelleschis-dome-was-built/';
chapters.push(
  ['无拱架施工', 'dome without centering', FLORENCEDOME + '#ch3'],
  ['人字形砌砖', 'spinapesce', FLORENCEDOME + '#ch5'],
  ['双层壳穹顶', 'double dome', FLORENCEDOME + '#ch6'],
  ['穹顶推力', 'hoop tension', FLORENCEDOME + '#ch7'],
  ['穹顶裂缝监测', 'florence dome cracks', FLORENCEDOME + '#ch10'],
);
// is-math-invented-or-discovered (2026-12-24, philosophy/reasoning).
const MATHREAL = 'philosophy/reasoning/is-math-invented-or-discovered/';
chapters.push(
  ['公理和定理的区别', 'what is an axiom', MATHREAL + '#ch3'],
  ['球面三角形内角和', 'triangle with angles more than 180 degrees', MATHREAL + '#ch4'],
  ['数存在吗', 'do numbers exist', MATHREAL + '#ch7'],
  ['不可或缺论证', 'Benacerraf problem', MATHREAL + '#ch8'],
  ['数学为什么有用', 'why does math work', MATHREAL + '#ch9'],
  ['机器证明算不算证明', 'computer-checked proof', MATHREAL + '#ch11'],
);
// why-so-many-people-share-a-surname (2026-12-24, society/population).
const SURNAMES = 'society/population/why-so-many-people-share-a-surname/';
chapters.push(
  ['中国最多的姓', 'most common last name', SURNAMES + '#ch1'],
  ['姓和氏的区别', 'when did surnames start', SURNAMES + '#ch2'],
  ['姓氏会消失吗', 'last name dying out', SURNAMES + '#ch3'],
  ['同姓是不是亲戚', 'same last name are we related', SURNAMES + '#ch7'],
  ['孩子随母姓', 'double-barrelled surname', SURNAMES + '#ch8'],
  ['佐藤 2531', 'everyone in Japan Sato 2531', SURNAMES + '#ch10'],
);
// how-children-learn-to-read (2026-12-24, childhood/learning).
const READING = 'childhood/learning/how-children-learn-to-read/';
chapters.push(
  ['音素意识', 'phonemic awareness', READING + '#ch1'],
  ['自然拼读是什么意思', 'what is phonics', READING + '#ch3'],
  ['英语阅读为什么难学', 'learning to read in different languages', READING + '#ch4'],
  ['自我教学假说', 'self-teaching hypothesis', READING + '#ch5'],
  ['孩子怎么学认字', 'how children learn Chinese characters', READING + '#ch6'],
  ['会读不等于读懂', 'simple view of reading', READING + '#ch8'],
  ['阅读研究前沿', 'reading wars', READING + '#ch10'],
);
// why-some-countries-drive-on-the-left (2026-12-24, society/cooperation).
const DRIVELEFT = 'society/cooperation/why-some-countries-drive-on-the-left/';
chapters.push(
  ['哪些国家靠左行驶', 'which countries drive on the left', DRIVELEFT + '#ch1'],
  ['规矩怎样形成', 'how conventions form', DRIVELEFT + '#ch4'],
  ['协调博弈和囚徒困境的区别', 'pure coordination game', DRIVELEFT + '#ch5'],
  ['瑞典改靠右', 'Dagen H', DRIVELEFT + '#ch6'],
  ['方向盘在左还是在右', 'why is the steering wheel on the left', DRIVELEFT + '#ch9'],
  ['卢旺达换边', 'Rwanda driving side', DRIVELEFT + '#ch10'],
);
// how-jpeg-shrinks-a-photo (2026-12-24, signal/transforms).
const JPEGPHOTO = 'signal/transforms/how-jpeg-shrinks-a-photo/';
chapters.push(
  ['离散余弦变换', 'discrete cosine transform', JPEGPHOTO + '#ch3'],
  ['JPEG 质量', 'what does JPEG quality mean', JPEGPHOTO + '#ch4'],
  ['图片颜色减半', 'JPEG chroma', JPEGPHOTO + '#ch5'],
  ['之字形扫描', 'run-length encoding', JPEGPHOTO + '#ch6'],
  ['图片越传越糊', 'generation loss', JPEGPHOTO + '#ch8'],
  ['jpg和png的区别', 'jpeg vs png', JPEGPHOTO + '#ch9'],
  ['HEIC 是什么', 'WebP vs JPEG', JPEGPHOTO + '#ch10'],
);
// why-the-tower-of-pisa-leans (2026-12-24, engineering/structures).
const PISATOWER = 'engineering/structures/why-the-tower-of-pisa-leans/';
chapters.push(
  ['不均匀沉降', 'differential settlement', PISATOWER + '#ch2'],
  ['黏土固结', 'soil consolidation', PISATOWER + '#ch3'],
  ['倾斜失稳', 'leaning instability', PISATOWER + '#ch6'],
  ['掏土纠偏', 'underexcavation', PISATOWER + '#ch8'],
  ['斜塔监测', 'is the tower of pisa still moving', PISATOWER + '#ch10'],
);
// why-soda-fizzes (2026-12-24, food/drinks).
const SODA = 'food/drinks/why-soda-fizzes/';
chapters.push(
  ['亨利定律', 'Henry\'s law', SODA + '#ch2'],
  ['气泡成核', 'bubble nucleation', SODA + '#ch4'],
  ['曼妥思可乐', 'why do Mentos make Coke explode', SODA + '#ch8'],
  ['健怡可乐为什么喷得更高', 'why does Diet Coke work better with Mentos', SODA + '#ch10'],
  ['可乐没气了', 'how to keep soda from going flat', SODA + '#ch11'],
);
// how-braille-works (2026-12-24, language/writing).
const BRAILLE = 'language/writing/how-braille-works/';
chapters.push(
  ['盲文有多少种符号', 'how many braille characters are there', BRAILLE + '#ch2'],
  ['盲文字母表', 'braille alphabet', BRAILLE + '#ch3'],
  ['盲文尺寸', 'braille dot spacing', BRAILLE + '#ch5'],
  ['二级盲文', 'grade 2 braille', BRAILLE + '#ch7'],
  ['汉语盲文', 'how does Chinese braille work', BRAILLE + '#ch8'],
  ['盲文点显器', 'refreshable braille display', BRAILLE + '#ch10'],
);
// why-food-goes-bad (2026-12-24, food/keeping).
const SPOILAGE = 'food/keeping/why-food-goes-bad/';
chapters.push(
  ['腐败菌和致病菌', 'spoilage bacteria vs pathogens', SPOILAGE + '#ch1'],
  ['冰箱杀菌吗', 'does a fridge kill bacteria', SPOILAGE + '#ch3'],
  ['腌制为什么能保存食物', 'how does salting preserve food', SPOILAGE + '#ch5'],
  ['冷冻能杀死细菌吗', 'does freezing kill bacteria', SPOILAGE + '#ch6'],
  ['保质期是什么意思', 'best before vs use by', SPOILAGE + '#ch8'],
  ['预测微生物学', 'time temperature indicator label', SPOILAGE + '#ch10'],
);
// what-blood-pressure-means (2026-12-24, health/body).
const BLOODNUMBERS = 'health/body/what-blood-pressure-means/';
chapters.push(
  ['收缩压', 'systolic vs diastolic', BLOODNUMBERS + '#ch1'],
  ['脉压', 'pulse pressure', BLOODNUMBERS + '#ch2'],
  ['高血压是怎么引起的', 'what causes high blood pressure', BLOODNUMBERS + '#ch3'],
  ['动脉斑块', 'how do arteries get clogged', BLOODNUMBERS + '#ch5'],
  ['白大衣高血压', 'white coat hypertension', BLOODNUMBERS + '#ch6'],
  ['高血压标准', 'what is high blood pressure', BLOODNUMBERS + '#ch7'],
  ['去肾神经术', 'renal denervation', BLOODNUMBERS + '#ch10'],
);
// why-teeth-decay (2026-12-24, health/body).
const TEETHDECAY = 'health/body/why-teeth-decay/';
chapters.push(
  ['羟基磷灰石', 'critical pH', TEETHDECAY + '#ch1'],
  ['牙菌斑 pH', 'Stephan curve', TEETHDECAY + '#ch2'],
  ['维佩霍尔姆实验', 'Vipeholm experiment', TEETHDECAY + '#ch3'],
  ['再矿化', 'remineralisation', TEETHDECAY + '#ch4'],
  ['氟磷灰石', 'fluorapatite', TEETHDECAY + '#ch5'],
  ['牙酸蚀', 'dental erosion', TEETHDECAY + '#ch8'],
  ['牙釉质再生', 'enamel regeneration', TEETHDECAY + '#ch10'],
);
// why-we-change-the-clocks (2026-12-24, society/cooperation).
const DST = 'society/cooperation/why-we-change-the-clocks/';
chapters.push(
  ['夏令时是什么意思', 'spring forward fall back', DST + '#ch1'],
  ['夏令时是谁发明的', 'who invented daylight saving time', DST + '#ch2'],
  ['夏令时省电吗', 'does daylight saving time save energy', DST + '#ch4'],
  ['夏令时 心脏病', 'daylight saving time heart attacks', DST + '#ch6'],
  ['中国为什么取消夏令时', 'why doesn’t China use daylight saving time', DST + '#ch7'],
  ['哪些国家实行夏令时', 'which countries use daylight saving time', DST + '#ch10'],
);
// how-sailors-found-longitude (2026-12-24, history/technology).
const SAILORS = 'history/technology/how-sailors-found-longitude/';
chapters.push(
  ['经度为什么难测', 'why was longitude hard to find', SAILORS + '#ch2'],
  ['牵星术', 'Polynesian wayfinding', SAILORS + '#ch4'],
  ['经度法案', 'longitude prize', SAILORS + '#ch5'],
  ['航海钟', 'Harrison H4', SAILORS + '#ch7'],
  ['月亮测距法', 'lunar distances', SAILORS + '#ch8'],
  ['天文导航', 'celestial navigation today', SAILORS + '#ch10'],
);
// how-to-split-things-fairly (2026-12-24, philosophy/ethics).
const SPLITTING = 'philosophy/ethics/how-to-split-things-fairly/';
chapters.push(
  ['一人切一人选', 'I cut you choose', SPLITTING + '#ch1'],
  ['三个人分蛋糕', 'how to divide a cake among three people', SPLITTING + '#ch2'],
  ['无嫉妒分配', 'envy-free division', SPLITTING + '#ch3'],
  ['合租怎么分房租', 'how to split rent', SPLITTING + '#ch5'],
  ['夏普利值', 'Shapley value', SPLITTING + '#ch7'],
  ['塔木德破产问题', 'contested garment', SPLITTING + '#ch8'],
  ['EFX 分配', 'EFX allocation', SPLITTING + '#ch10'],
);
// what-is-newcombs-paradox (2026-12-24, philosophy/reasoning).
const NEWCOMB = 'philosophy/reasoning/what-is-newcombs-paradox/';
chapters.push(
  ['纽康姆难题', 'one-boxing', NEWCOMB + '#ch1'],
  ['占优推理', 'dominance principle', NEWCOMB + '#ch3'],
  ['因果决策理论', 'evidential decision theory', NEWCOMB + '#ch5'],
  ['痒感辩护', 'smoking lesion problem', NEWCOMB + '#ch6'],
  ['死神在大马士革', 'death in damascus', NEWCOMB + '#ch9'],
  ['纽科姆悖论 答案', 'newcomb\'s paradox correct answer', NEWCOMB + '#ch10'],
);
// why-jam-sets (2026-12-24, food/cooking).
const JAMSETS = 'food/cooking/why-jam-sets/';
chapters.push(
  ['凝胶是什么', 'what is a gel', JAMSETS + '#ch1'],
  ['哪些水果果胶多', 'fruits high in pectin', JAMSETS + '#ch2'],
  ['果胶是怎么起作用的', 'how does pectin work', JAMSETS + '#ch2'],
  ['果酱为什么要放很多糖', 'why does jam need sugar', JAMSETS + '#ch3'],
  ['果冻为什么会凝固', 'why does jello set', JAMSETS + '#ch7'],
  ['明胶和琼脂的区别', 'agar vs gelatin', JAMSETS + '#ch7'],
  ['菠萝蛋白酶', 'why can\'t you put pineapple in jello', JAMSETS + '#ch8'],
  ['果胶研究前沿', 'pectin gelation research', JAMSETS + '#ch10'],
);
// when-crowds-are-wise (2026-12-24, society/cooperation).
const CROWDS = 'society/cooperation/when-crowds-are-wise/';
chapters.push(
  ['群体智慧', 'wisdom of crowds', CROWDS + '#ch2'],
  ['高尔顿猜牛', 'Galton\'s ox', CROWDS + '#ch2'],
  ['人越多越准吗', 'is a bigger crowd more accurate', CROWDS + '#ch4'],
  ['讨论会让估计更准吗', 'does discussion improve accuracy', CROWDS + '#ch5'],
  ['多数人都错了怎么办', 'surprisingly popular', CROWDS + '#ch7'],
  ['什么是预测市场', 'how do prediction markets work', CROWDS + '#ch8'],
  ['AI 的群体智慧', 'wisdom of the silicon crowd', CROWDS + '#ch10'],
);
// are-some-infinities-bigger (2026-12-24, philosophy/reasoning).
const INFINITIES = 'philosophy/reasoning/are-some-infinities-bigger/';
chapters.push(
  ['希尔伯特旅馆', 'Hilbert\'s hotel', INFINITIES + '#ch2'],
  ['偶数和自然数一样多吗', 'Galileo\'s paradox', INFINITIES + '#ch3'],
  ['分数比整数多吗', 'countably infinite', INFINITIES + '#ch4'],
  ['实数不可数', 'uncountably infinite', INFINITIES + '#ch5'],
  ['最大的无穷', 'is there a biggest infinity', INFINITIES + '#ch7'],
  ['连续统假设', 'continuum hypothesis', INFINITIES + '#ch9'],
  ['真实世界有没有无穷', 'does infinity exist in the real world', INFINITIES + '#ch10'],
);
// what-is-common-knowledge (2026-12-24, philosophy/reasoning).
const COMMONKNOW = 'philosophy/reasoning/what-is-common-knowledge/';
chapters.push(
  ['蓝眼睛谜题', 'blue eyes puzzle', COMMONKNOW + '#ch2'],
  ['长老说了什么新信息', 'what did the guru tell them', COMMONKNOW + '#ch3'],
  ['公共知识和共有知识的区别', 'common knowledge vs mutual knowledge', COMMONKNOW + '#ch4'],
  ['奥曼一致定理', 'agree to disagree theorem', COMMONKNOW + '#ch7'],
  ['脏脸博弈', 'dirty faces game', COMMONKNOW + '#ch8'],
  ['公共知识能否达到', 'is common knowledge possible', COMMONKNOW + '#ch10'],
);
// how-kidneys-clean-blood (2026-12-24, health/body).
const KIDNEYS = 'health/body/how-kidneys-clean-blood/';
chapters.push(
  ['肾小球', 'glomerulus', KIDNEYS + '#ch2'],
  ['肾小管重吸收', 'how is urine formed', KIDNEYS + '#ch3'],
  ['逆流倍增机制', 'countercurrent multiplication', KIDNEYS + '#ch5'],
  ['抗利尿激素', 'antidiuretic hormone', KIDNEYS + '#ch6'],
  ['肾脏代偿', 'hyperfiltration', KIDNEYS + '#ch9'],
  ['透析的原理', 'how does dialysis work', KIDNEYS + '#ch10'],
  ['猪肾移植', 'pig kidney transplant', KIDNEYS + '#ch10'],
);
// how-digestion-works (2026-12-24, health/body).
const DIGESTION = 'health/body/how-digestion-works/';
chapters.push(
  ['消化道', 'stages of digestion', DIGESTION + '#ch1'],
  ['胃酸的作用', 'what does stomach acid do', DIGESTION + '#ch3'],
  ['胃排空时间', 'gastric emptying time', DIGESTION + '#ch5'],
  ['小肠绒毛', 'intestinal villi', DIGESTION + '#ch8'],
  ['口服补液的历史', 'history of oral rehydration therapy', DIGESTION + '#ch9'],
  ['大肠的作用', 'what does the large intestine do', DIGESTION + '#ch10'],
  ['肠脑轴', 'gut-brain axis', DIGESTION + '#ch10'],
);
// what-newborns-can-see (2026-12-24, childhood/mind).
const NEWBORNSEE = 'childhood/mind/what-newborns-can-see/';
chapters.push(
  ['优先注视', 'preferential looking', NEWBORNSEE + '#ch1'],
  ['新生儿视力多少', 'newborn visual acuity', NEWBORNSEE + '#ch2'],
  ['婴儿对比敏感度', 'contrast sensitivity in infants', NEWBORNSEE + '#ch3'],
  ['新生儿看得见颜色吗', 'can newborns see color', NEWBORNSEE + '#ch4'],
  ['新生儿认识人脸吗', 'can newborns see faces', NEWBORNSEE + '#ch5'],
  ['黑白卡', 'high contrast cards', NEWBORNSEE + '#ch8'],
  ['视力什么时候发育完全', 'when is baby vision fully developed', NEWBORNSEE + '#ch9'],
  ['婴儿 脑成像', 'infant fMRI vision', NEWBORNSEE + '#ch10'],
);
// why-babies-love-peekaboo (2026-12-24, childhood/mind).
const PEEKABOO = 'childhood/mind/why-babies-love-peekaboo/';
chapters.push(
  ['躲猫猫', 'why babies laugh at peekaboo', PEEKABOO + '#ch1'],
  ['物体恒存', 'object permanence examples', PEEKABOO + '#ch2'],
  ['A非B任务', 'A-not-B task', PEEKABOO + '#ch3'],
  ['吊桥实验', 'violation-of-expectation method', PEEKABOO + '#ch5'],
  ['注视时间', 'looking time', PEEKABOO + '#ch6'],
  ['许多婴儿计划', 'ManyBabies', PEEKABOO + '#ch10'],
);
// how-babies-learn-to-walk (2026-12-24, childhood/learning).
const BABYWALK = 'childhood/learning/how-babies-learn-to-walk/';
chapters.push(
  ['宝宝一天走多少步', 'how many steps does a toddler take', BABYWALK + '#ch1'],
  ['宝宝学走路摔跤', 'why do toddlers fall so much', BABYWALK + '#ch2'],
  ['宝宝怕高吗', 'are babies afraid of heights', BABYWALK + '#ch4'],
  ['长个子和平衡', 'growth and balance', BABYWALK + '#ch5'],
  ['踏步反射', 'stepping reflex', BABYWALK + '#ch6'],
  ['绑摇篮', 'gahvora cradle', BABYWALK + '#ch7'],
  ['婴儿动作发展研究前沿', 'infant motor development research 2026', BABYWALK + '#ch10'],
);
// how-children-read-minds (2026-12-24, childhood/mind).
const READMINDS = 'childhood/mind/how-children-read-minds/';
chapters.push(
  ['心理理论', 'false belief task', READMINDS + '#ch1'],
  ['错误信念任务', 'Sally-Anne test', READMINDS + '#ch1'],
  ['心理理论的发展顺序', 'stages of theory of mind', READMINDS + '#ch3'],
  ['内隐错误信念', 'infant theory of mind', READMINDS + '#ch4'],
  ['理论论', 'child as scientist', READMINDS + '#ch5'],
  ['小孩撒谎', 'why do children lie', READMINDS + '#ch6'],
  ['机器有没有心理理论', 'theory of mind in language models', READMINDS + '#ch10'],
);
// why-people-are-taller-than-before (2026-12-24, health/evidence).
const TALLER = 'health/evidence/why-people-are-taller-than-before/';
chapters.push(
  ['身高的长期趋势', 'secular trend in height', TALLER + '#ch1'],
  ['身高与生活水平', 'height and living standards', TALLER + '#ch3'],
  ['股骨推算身高', 'stature estimation from femur', TALLER + '#ch7'],
  ['征兵身高选择偏差', 'antebellum puzzle', TALLER + '#ch8'],
  ['人类身高有极限吗', 'is there a limit to human height', TALLER + '#ch10'],
);
// is-sign-language-universal (2026-12-24, language/change).
const SIGNLANG = 'language/change/is-sign-language-universal/';
chapters.push(
  ['手语象似性', 'are signs pictures', SIGNLANG + '#ch4'],
  ['手语音系学', 'sign language phonology', SIGNLANG + '#ch5'],
  ['美国手语和英国手语', 'ASL and BSL difference', SIGNLANG + '#ch6'],
  ['手语语法', 'does sign language have grammar', SIGNLANG + '#ch7'],
  ['尼加拉瓜手语', 'Nicaraguan Sign Language', SIGNLANG + '#ch8'],
  ['国际手语', 'International Sign', SIGNLANG + '#ch10'],
  ['手语识别', 'sign language recognition', SIGNLANG + '#ch11'],
);
// how-cancer-starts (2026-12-24, health/body).
const CANCERSTART = 'health/body/how-cancer-starts/';
chapters.push(
  ['抑癌基因', 'what is an oncogene', CANCERSTART + '#ch2'],
  ['多阶段模型', 'why does cancer risk increase with age', CANCERSTART + '#ch3'],
  ['克隆演化', 'clonal evolution', CANCERSTART + '#ch4'],
  ['肿瘤倍增时间', 'tumour doubling time', CANCERSTART + '#ch5'],
  ['癌症是运气吗', 'is cancer just bad luck', CANCERSTART + '#ch6'],
  ['癌症为什么会复发', 'why does cancer come back', CANCERSTART + '#ch10'],
  ['癌症疫苗', 'cancer vaccine', CANCERSTART + '#ch11'],
);
// how-green-screen-works (2026-12-24, arts/film).
const GREENSCREEN = 'arts/film/how-green-screen-works/';
chapters.push(
  ['alpha通道', 'alpha channel', GREENSCREEN + '#ch2'],
  ['为什么绿幕是绿色', 'why is green screen green', GREENSCREEN + '#ch3'],
  ['溢色', 'green spill', GREENSCREEN + '#ch5'],
  ['活动遮罩', 'travelling matte', GREENSCREEN + '#ch7'],
  ['双背景抠图', 'triangulation matting', GREENSCREEN + '#ch8'],
  ['视频抠图', 'video matting', GREENSCREEN + '#ch10'],
);
// what-makes-a-story-suspenseful (2026-12-24, arts/story).
const SUSPENSE = 'arts/story/what-makes-a-story-suspenseful/';
chapters.push(
  ['悬念的定义', 'suspense definition', SUSPENSE + '#ch2'],
  ['悬念和惊讶的区别', 'suspense vs surprise', SUSPENSE + '#ch1'],
  ['反转放在哪里', 'plot twist', SUSPENSE + '#ch5'],
  ['剧透', 'spoilers', SUSPENSE + '#ch6'],
  ['戏剧性反讽', 'dramatic irony', SUSPENSE + '#ch7'],
  ['悬念研究前沿', 'suspense research 2026', SUSPENSE + '#ch10'],
);
// what-is-the-raven-paradox (2026-12-24, philosophy/reasoning).
const RAVEN = 'philosophy/reasoning/what-is-the-raven-paradox/';
chapters.push(
  ['逆否命题', 'contrapositive', RAVEN + '#ch1'],
  ['尼科德条件', 'equivalence condition', RAVEN + '#ch2'],
  ['确证度', 'bayesian confirmation theory', RAVEN + '#ch4'],
  ['抽样方式', 'sampling protocol', RAVEN + '#ch5'],
  ['白乌鸦', 'white raven', RAVEN + '#ch8'],
  ['绿蓝悖论', 'grue paradox', RAVEN + '#ch9'],
  ['乌鸦悖论 解决', 'raven paradox solution', RAVEN + '#ch10'],
);
// does-praise-help-children (2026-12-24, childhood/parenting).
const PRAISE = 'childhood/parenting/does-praise-help-children/';
chapters.push(
  ['夸孩子聪明', 'praise experiment', PRAISE + '#ch2'],
  ['成长型思维', 'growth mindset', PRAISE + '#ch3'],
  ['教育干预的效果有多大', 'small effects in education', PRAISE + '#ch5'],
  ['效果因人而异', 'treatment effect heterogeneity', PRAISE + '#ch6'],
  ['过程表扬', 'process praise', PRAISE + '#ch7'],
  ['预测区间', 'prediction interval', PRAISE + '#ch8'],
  ['成长型思维的争议', 'growth mindset controversy', PRAISE + '#ch10'],
);
// why-concert-halls-sound-good (2026-12-24, arts/architecture).
const CONCERTHALL = 'arts/architecture/why-concert-halls-sound-good/';
chapters.push(
  ['早期反射', 'early reflections', CONCERTHALL + '#ch1'],
  ['混响时间', 'reverberation time', CONCERTHALL + '#ch3'],
  ['艾林公式', 'Eyring reverberation formula', CONCERTHALL + '#ch3'],
  ['侧向反射', 'lateral reflections', CONCERTHALL + '#ch6'],
  ['音乐厅盲听', 'concert hall listening test', CONCERTHALL + '#ch7'],
  ['吸声系数', 'absorption coefficient', CONCERTHALL + '#ch8'],
  ['葡萄园形之争', 'vineyard versus shoebox debate', CONCERTHALL + '#ch10'],
);
// why-hair-turns-grey (2026-12-24, health/body).
const GREYHAIR = 'health/body/why-hair-turns-grey/';
chapters.push(
  ['头发的颜色怎么来的', 'where does hair colour come from', GREYHAIR + '#ch1'],
  ['毛发周期', 'hair cycle', GREYHAIR + '#ch3'],
  ['黑素干细胞', 'melanocyte stem cells', GREYHAIR + '#ch3'],
  ['压力白发', 'does stress cause grey hair', GREYHAIR + '#ch5'],
  ['一夜白头', 'hair turn white overnight', GREYHAIR + '#ch6'],
  ['双色头发', 'two-coloured hair', GREYHAIR + '#ch7'],
  ['白发研究前沿', 'grey hair research 2026', GREYHAIR + '#ch10'],
);
// how-knitting-and-weaving-work (2026-12-24, arts/craft).
const KNITTING = 'arts/craft/how-knitting-and-weaving-work/';
chapters.push(
  ['平纹和斜纹的区别', 'twill vs satin weave', KNITTING + '#ch3'],
  ['斜裁是什么意思', 'bias cut', KNITTING + '#ch4'],
  ['针织面料为什么有弹性', 'why do knits stretch', KNITTING + '#ch6'],
  ['丝袜抽丝', 'run in stockings', KNITTING + '#ch7'],
  ['针织布卷边', 'why does knitting curl', KNITTING + '#ch8'],
  ['提花机原理', 'was the Jacquard loom a computer', KNITTING + '#ch9'],
  ['织物逆向设计', 'inverse design of knitted fabric', KNITTING + '#ch11'],
);
// do-job-interviews-predict-performance (2026-12-24, psychology/individual).
const INTERVIEW = 'psychology/individual/do-job-interviews-predict-performance/';
chapters.push(
  ['结构化面试', 'structured interview', INTERVIEW + '#ch3'],
  ['面试效度', 'interview validity', INTERVIEW + '#ch5'],
  ['全距限制', 'range restriction', INTERVIEW + '#ch6'],
  ['小组面试', 'panel interview', INTERVIEW + '#ch7'],
  ['面试偏见', 'interview bias', INTERVIEW + '#ch8'],
  ['机械合并 临床判断', 'mechanical versus clinical', INTERVIEW + '#ch9'],
  ['AI 面试', 'AI job interview', INTERVIEW + '#ch10'],
);
// how-canal-locks-work (2026-12-24, engineering/ships).
const LOCKS = 'engineering/ships/how-canal-locks-work/';
chapters.push(
  ['船闸', 'canal lock', LOCKS + '#ch1'],
  ['船闸用水量', 'panama canal water per transit', LOCKS + '#ch2'],
  ['人字门', 'mitre gate', LOCKS + '#ch4'],
  ['三峡船闸', 'panama canal locks', LOCKS + '#ch6'],
  ['省水船闸', 'water saving basin', LOCKS + '#ch7'],
  ['三峡升船机', 'falkirk wheel', LOCKS + '#ch9'],
  ['平陆运河', 'pinglu canal', LOCKS + '#ch10'],
);
// how-roman-aqueducts-worked (2026-12-24, history/technology).
const AQUEDUCT = 'history/technology/how-roman-aqueducts-worked/';
chapters.push(
  ['水渠坡度', 'aqueduct gradient', AQUEDUCT + '#ch2'],
  ['罗马水准仪', 'chorobates', AQUEDUCT + '#ch3'],
  ['加尔桥', 'pont du gard', AQUEDUCT + '#ch5'],
  ['倒虹吸管', 'roman siphon', AQUEDUCT + '#ch6'],
  ['奎纳里亚', 'quinaria', AQUEDUCT + '#ch7'],
  ['水渠结垢', 'aqueduct sinter', AQUEDUCT + '#ch8'],
  ['罗马 铅中毒', 'roman lead poisoning', AQUEDUCT + '#ch9'],
);
// when-is-a-true-belief-knowledge (2026-12-24, philosophy/reasoning).
const GETTIER = 'philosophy/reasoning/when-is-a-true-belief-knowledge/';
chapters.push(
  ['JTB', 'justified true belief', GETTIER + '#ch1'],
  ['盖梯尔反例', 'gettier case', GETTIER + '#ch3'],
  ['无假前提条件', 'no false lemmas', GETTIER + '#ch4'],
  ['假谷仓', 'fake barn case', GETTIER + '#ch5'],
  ['知识的安全性条件', 'safety condition epistemology', GETTIER + '#ch6'],
  ['知识与赌注', 'pragmatic encroachment', GETTIER + '#ch10'],
);
// how-a-young-brain-grows (2026-12-24, childhood/mind).
const YOUNGBRAIN = 'childhood/mind/how-a-young-brain-grows/';
chapters.push(
  ['突触修剪', 'synaptic pruning', YOUNGBRAIN + '#ch2'],
  ['大脑发育到几岁', 'when is the brain fully developed', YOUNGBRAIN + '#ch3'],
  ['关键期和敏感期的区别', 'critical period vs sensitive period', YOUNGBRAIN + '#ch4'],
  ['单眼剥夺实验', 'ocular dominance', YOUNGBRAIN + '#ch5'],
  ['赫克曼曲线', 'heckman curve', YOUNGBRAIN + '#ch7'],
  ['莫扎特效应', 'mozart effect', YOUNGBRAIN + '#ch8'],
  ['青春期大脑', 'teenage brain', YOUNGBRAIN + '#ch9'],
);
// why-play-is-learning (2026-12-24, childhood/learning).
const PLAY = 'childhood/learning/why-play-is-learning/';
chapters.push(
  ['孩子像科学家', 'children as scientists', PLAY + '#ch2'],
  ['教学的双刃剑', 'double-edged sword of pedagogy', PLAY + '#ch3'],
  ['布利克特实验', 'blicket detector', PLAY + '#ch4'],
  ['学习陷阱', 'learning trap', PLAY + '#ch5'],
  ['过家家', 'pretend play', PLAY + '#ch7'],
  ['引导式游戏', 'guided play', PLAY + '#ch8'],
);
// how-evolution-works (2026-12-23, biology/ecology). Drift belongs to its chapter 4; the peppered-moth lesson keeps selection.
const EVO = 'biology/ecology/how-evolution-works/';
chapters.push(
  ['突变是随机的吗', 'are mutations random', EVO + '#ch2'],
  ['选择系数', 'fixation probability', EVO + '#ch3'],
  ['遗传漂变', 'genetic drift', EVO + '#ch4'],
  ['新物种是怎么产生的', 'what is speciation', EVO + '#ch5'],
  ['人是猴子变的吗', 'did humans evolve from monkeys', EVO + '#ch6'],
  ['眼睛是怎么进化来的', 'how did the eye evolve', EVO + '#ch7'],
);
for (const q of ['自然选择', 'natural selection', '适者生存', 'peppered moth']) {
  const hit = first(q);
  ok(hit && hit.href.startsWith('biology/ecology/natural-selection/'), `"${q}" opens natural-selection (got ${hit && hit.href})`);
}
// what-the-black-death-changed (2026-12-23, history/economy).
const PLAGUE = 'history/economy/what-the-black-death-changed/';
chapters.push(
  ['鼠疫是怎么传播的', 'bubonic vs pneumonic plague', PLAGUE + '#ch2'],
  ['黑死病死了多少人', 'black death mortality rate', PLAGUE + '#ch4'],
  ['劳动力短缺为什么涨工资', 'effects of the black death on europe', PLAGUE + '#ch6'],
  ['劳工条例', 'statute of labourers 1351', PLAGUE + '#ch7'],
  ['黑死病终结了封建制度吗', 'second serfdom', PLAGUE + '#ch8'],
  ['瘟疫与替罪羊', 'why were jews blamed for the black death', PLAGUE + '#ch9'],
  ['黑死病起源', 'erap2 black death', PLAGUE + '#ch11'],
);
// how-an-engine-moves-a-car (2026-12-23, tech/vehicles).
const CAR = 'tech/vehicles/how-an-engine-moves-a-car/';
chapters.push(
  ['压缩比', 'four-stroke engine', CAR + '#ch2'],
  ['扭矩和马力的区别', 'torque vs horsepower', CAR + '#ch4'],
  ['电动机的工作原理', 'how does an electric motor work', CAR + '#ch5'],
  ['为什么市区油耗高', 'gas vs electric cars', CAR + '#ch6'],
  ['动能回收', 'regenerative braking', CAR + '#ch7'],
  ['电车碳排放', 'well-to-wheel', CAR + '#ch8'],
);
// how-the-brain-divides-its-work (2026-12-23, psychology/cognition).
const BRAIN = 'psychology/cognition/how-the-brain-divides-its-work/';
chapters.push(
  ['小脑的作用', 'lobes of the brain', BRAIN + '#ch1'],
  ['双重分离', 'double dissociation', BRAIN + '#ch3'],
  ['神经可塑性', 'neuroplasticity', BRAIN + '#ch5'],
  ['左脑右脑', 'left brain vs right brain', BRAIN + '#ch6'],
  ['功能核磁共振', 'fMRI', BRAIN + '#ch8'],
  ['默认模式网络', 'default mode network', BRAIN + '#ch9'],
);
// how-stars-live-and-die (2026-12-23, earth/astronomy).
const STARS = 'earth/astronomy/how-stars-live-and-die/';
chapters.push(
  ['流体静力平衡', 'hydrostatic equilibrium', STARS + '#ch2'],
  ['主序星', 'main sequence star', STARS + '#ch3'],
  ['赫罗图', 'HR diagram', STARS + '#ch4'],
  ['白矮星', 'white dwarf', STARS + '#ch6'],
  ['中子星', 'neutron star', STARS + '#ch8'],
  ['元素是怎么来的', 'where do elements come from', STARS + '#ch9'],
);
// how-languages-change (2026-12-23, language/change).
const LC = 'language/change/how-languages-change/';
chapters.push(
  ['格林定律', 'sound change', LC + '#ch2'],
  ['历史比较法', 'comparative method', LC + '#ch3'],
  ['语言漂变', 'linguistic drift', LC + '#ch4'],
  ['声调起源', 'origin of tones', LC + '#ch7'],
  ['方言连续体', 'mutual intelligibility', LC + '#ch8'],
  ['语言年代学', 'Swadesh list', LC + '#ch9'],
);
// why-dynasties-cycle (2026-12-23, history/states).
const DY = 'history/states/why-dynasties-cycle/';
chapters.push(
  ['王朝周期', 'dynastic cycle', DY + '#ch9'],
  ['结构人口理论', 'structural-demographic theory', DY + '#ch2'],
  ['土地兼并', 'tax base erosion', DY + '#ch3'],
  ['精英过剩', 'elite overproduction', DY + '#ch4'],
  ['泰恩特', 'tainter', DY + '#ch5'],
);
// how-perspective-works (2026-12-23, arts/visual).
const PV = 'arts/visual/how-perspective-works/';
chapters.push(
  ['线性透视', 'linear perspective', PV + '#ch1'],
  ['消失点', 'vanishing point', PV + '#ch2'],
  ['两点透视', 'two-point perspective', PV + '#ch3'],
  ['散点透视', 'parallel projection', PV + '#ch5'],
  ['滑动变焦', 'dolly zoom', PV + '#ch6'],
  ['蓬佐错觉', 'Ponzo illusion', PV + '#ch9'],
);
// how-data-is-found-on-disk (2026-12-23, computing/systems).
const DI = 'computing/systems/how-data-is-found-on-disk/';
chapters.push(
  ['数据库索引', 'database index', DI + '#ch2'],
  ['联合索引', 'composite index', DI + '#ch4'],
  ['LSM 树', 'LSM tree', DI + '#ch5'],
  ['布隆过滤器', 'Bloom filter', DI + '#ch6'],
  ['写放大', 'write amplification', DI + '#ch7'],
  ['向量索引', 'vector index', DI + '#ch10'],
);
// why-concurrent-programs-break (2026-12-23, computing/systems).
const CP = 'computing/systems/why-concurrent-programs-break/';
chapters.push(
  ['线程交错', 'thread interleaving', CP + '#ch1'],
  ['互斥锁', 'mutex', CP + '#ch2'],
  ['信号量', 'semaphore', CP + '#ch3'],
  ['死锁', 'deadlock', CP + '#ch4'],
  ['ABA 问题', 'ABA problem', CP + '#ch5'],
  ['协程', 'coroutine', CP + '#ch7'],
);
// what-stress-does (2026-12-23, psychology/emotion).
const ST = 'psychology/emotion/what-stress-does/';
chapters.push(
  ['皮质醇', 'cortisol', ST + '#ch2'],
  ['耶基斯多德森定律', 'Yerkes-Dodson law', ST + '#ch3'],
  ['慢性压力', 'chronic stress effects', ST + '#ch4'],
  ['习得性无助', 'learned helplessness', ST + '#ch6'],
  ['白厅研究', 'Whitehall study', ST + '#ch8'],
);
// how-to-read-financial-statements (2026-12-23, investment/basics).
const FS = 'investment/basics/how-to-read-financial-statements/';
chapters.push(
  ['应计制', 'accrual accounting', FS + '#ch5'],
  ['现金转换周期', 'cash conversion cycle', FS + '#ch6'],
  ['杜邦分析', 'DuPont analysis', FS + '#ch7'],
  ['利润质量', 'earnings quality', FS + '#ch9'],
);
// how-the-immune-system-decides (2026-12-23, health/body).
const IM = 'health/body/how-the-immune-system-decides/';
chapters.push(
  ['免疫系统怎么工作', 'how does the immune system work', IM + '#ch1'],
  ['抗体多样性', 'antibody diversity', IM + '#ch3'],
  ['克隆选择', 'clonal selection', IM + '#ch5'],
  ['亲和力成熟', 'affinity maturation', IM + '#ch6'],
  ['为什么会过敏', 'what causes allergies', IM + '#ch8'],
  ['自身免疫病', 'what causes autoimmune disease', IM + '#ch9'],
);
// from-truth-tables-to-an-alu (2026-12-23, computing/foundations).
const TT = 'computing/foundations/from-truth-tables-to-an-alu/';
chapters.push(
  ['德摩根律', "De Morgan's laws", TT + '#ch1'],
  ['真值表怎么变成电路', 'sum of products', TT + '#ch2'],
  ['卡诺图', 'Karnaugh map', TT + '#ch3'],
  ['查找表', 'FPGA', TT + '#ch4'],
  ['超前进位加法器', 'carry-lookahead adder', TT + '#ch5'],
  ['乘法器', 'binary multiplier', TT + '#ch6'],
  ['逻辑综合', 'logic synthesis', TT + '#ch9'],
);
// what-a-neural-network-is (2026-12-23, computing/ml).
const NN = 'computing/ml/what-a-neural-network-is/';
chapters.push(
  ['机器学习', 'machine learning', NN + '#ch1'],
  ['感知机', 'perceptron', NN + '#ch2'],
  ['激活函数', 'hidden layer', NN + '#ch3'],
  ['万能近似定理', 'universal approximation theorem', NN + '#ch4'],
  ['softmax 是什么', 'what is softmax', NN + '#ch5'],
  ['深度学习', 'deep learning', NN + '#ch7'],
  ['双重下降', 'adversarial examples', NN + '#ch10'],
);
// why-planes-fly (2026-12-22, engineering/flight). The whole question opens the page, each part its chapter.
const FLY = 'engineering/flight/why-planes-fly/';
chapters.push(
  ['飞机为什么能飞', 'how do planes fly', FLY],
  ['升力是怎么产生的', 'how do wings generate lift', FLY + '#ch2'],
  ['等时说', 'Kutta condition', FLY + '#ch3'],
  ['飞机为什么会失速', 'why do planes stall', FLY + '#ch4'],
  ['升阻比', 'how far can a plane glide', FLY + '#ch5'],
  ['机翼为什么细长', 'winglets', FLY + '#ch6'],
  ['飞机能飞多远', 'how far can a plane fly', FLY + '#ch9'],
);
for (const [q, href] of [['强化学习', 'probability/stochastic/bandit-arms/'], ['表扬了就变差', 'probability/everyday/numbers-lie/#c1'], ['激励', 'demos/scarcity-moves/']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
for (const [q, href] of [['covered call', FAIR + '#ch2'], ['备兑开仓', FAIR + '#ch2'], ['看跌期权', FAIR + '#ch2'], ['put-call parity', FAIR + '#ch2'], ['提前行权', FAIR + '#ch4'], ['american option early exercise', FAIR + '#ch4'], ['Delta 是什么', FAIR + '#ch7'], ['隐含波动率', FAIR + '#ch8'], ['定投', 'investment/planning/how-long-will-the-money-last/#ch10'], ['幸存者偏差', 'probability/everyday/numbers-lie/#c3']]) {
  const hit = first(q);
  ok(hit && hit.href.startsWith(href), `"${q}" stays with ${href} (got ${hit && hit.href})`);
}
// The bare words open the essay itself: its first screen has the meaning and the formula (2026-12-24).
for (const [q, href] of [['标准差', STDEV], ['standard deviation', STDEV], ['Standard Deviation', STDEV], ['what does standard deviation mean', STDEV]]) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === href, `"${q}" opens the page ${href} itself (got ${hit && hit.href})`);
}
// what-causes-the-northern-lights: the question of the whole page opens the page itself.
for (const q of ['极光', 'aurora', '极光是怎么形成的', 'what causes the northern lights']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === AURORA, `"${q}" opens the page ${AURORA} itself (got ${hit && hit.href})`);
}
// how-film-editing-works: the question of the whole page opens the page itself.
for (const q of ['蒙太奇是什么', 'film editing']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === FILMCUT, `"${q}" opens the page ${FILMCUT} itself (got ${hit && hit.href})`);
}
// what-killed-the-dinosaurs: the question of the whole page opens the page itself.
for (const q of ['恐龙是怎么灭绝的', 'what killed the dinosaurs']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === DINO, `"${q}" opens the page ${DINO} itself (got ${hit && hit.href})`);
}
// what-is-eulers-number: the question of the whole page opens the page itself.
for (const q of ['自然常数', '自然常数 e', 'euler\'s number', '自然常数 e 是怎么来的', 'what is euler\'s number']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === EULER, `"${q}" opens the page ${EULER} itself (got ${hit && hit.href})`);
}
// how-gravity-bends-time: the question of the whole page opens the page itself.
for (const q of ['广义相对论', 'general relativity', '广义相对论是什么', 'what is general relativity']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === GRAVT, `"${q}" opens the page ${GRAVT} itself (got ${hit && hit.href})`);
}
// how-leverage-cuts-both-ways: the question of the whole page opens the page itself.
for (const q of ['leverage', 'how does leverage work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === LEVER, `"${q}" opens the page ${LEVER} itself (got ${hit && hit.href})`);
}
// how-a-trade-gets-done: the question of the whole page opens the page itself.
for (const q of ['股票是怎么成交的', 'how the stock market works']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === TRADE, `"${q}" opens the page ${TRADE} itself (got ${hit && hit.href})`);
}
// what-dark-matter-is: the question of the whole page opens the page itself.
for (const q of ['暗物质', 'dark matter', '暗物质是什么', 'what is dark matter']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === DARKM, `"${q}" opens the page ${DARKM} itself (got ${hit && hit.href})`);
}
// how-lost-scripts-are-read: the question of the whole page opens the page itself.
for (const q of ['古文字是怎么破译的', 'how were hieroglyphs deciphered']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SCRIPTS, `"${q}" opens the page ${SCRIPTS} itself (got ${hit && hit.href})`);
}
// why-ships-float: the question of the whole page opens the page itself.
for (const q of ['船为什么不会沉', 'why do ships float', '船为什么能浮起来']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SHIPS, `"${q}" opens the page ${SHIPS} itself (got ${hit && hit.href})`);
}
// why-achilles-catches-the-tortoise: the question of the whole page opens the page itself.
for (const q of ['什么是悖论', 'what is a paradox', '一尺之棰', 'famous paradoxes explained']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === ZENO, `"${q}" opens the page ${ZENO} itself (got ${hit && hit.href})`);
}
// how-qr-codes-work: the question of the whole page opens the page itself.
for (const q of ['二维码原理', 'how do qr codes work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === QRCODE, `"${q}" opens the page ${QRCODE} itself (got ${hit && hit.href})`);
}
// what-caused-the-french-revolution: the question of the whole page opens the page itself.
for (const q of ['法国大革命的原因', 'what caused the french revolution']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === FRENCHREV, `"${q}" opens the page ${FRENCHREV} itself (got ${hit && hit.href})`);
}
// how-hurricanes-form: the question of the whole page opens the page itself.
for (const q of ['台风怎么形成', 'how hurricanes form', '飓风怎么形成', 'how typhoons form', '台风和飓风的区别', 'hurricane vs typhoon']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === STORM, `"${q}" opens the page ${STORM} itself (got ${hit && hit.href})`);
}
// how-carbon-dating-works: the question of the whole page opens the page itself.
for (const q of ['碳 14 测年法的原理', 'how does carbon dating work', '碳 14 测年准吗', 'how accurate is carbon dating']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === CARBON14, `"${q}" opens the page ${CARBON14} itself (got ${hit && hit.href})`);
}
// where-is-everybody: the question of the whole page opens the page itself.
for (const q of ['费米悖论', 'fermi paradox', '外星人在哪里', 'where is everybody']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === FERMI, `"${q}" opens the page ${FERMI} itself (got ${hit && hit.href})`);
}
// how-poems-keep-time: the question of the whole page opens the page itself.
for (const q of ['平仄怎么分', 'what is iambic pentameter']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === POEM, `"${q}" opens the page ${POEM} itself (got ${hit && hit.href})`);
}
// what-causes-ice-ages: the question of the whole page opens the page itself.
for (const q of ['冰河时期是怎么来的', 'what caused the ice ages']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === ICEAGE, `"${q}" opens the page ${ICEAGE} itself (got ${hit && hit.href})`);
}
// why-oil-and-water-dont-mix: the question of the whole page opens the page itself.
for (const q of ['油和水为什么不相溶', 'why don\'t oil and water mix']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === OILWATER, `"${q}" opens the page ${OILWATER} itself (got ${hit && hit.href})`);
}
// why-volcanoes-erupt: the question of the whole page opens the page itself.
for (const q of ['火山为什么会喷发', 'why do volcanoes erupt']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === VOLCANO, `"${q}" opens the page ${VOLCANO} itself (got ${hit && hit.href})`);
}
// why-things-keep-spinning: the question of the whole page opens the page itself.
for (const q of ['转起来的东西为什么停不下来', 'why do spinning things keep spinning']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SPIN, `"${q}" opens the page ${SPIN} itself (got ${hit && hit.href})`);
}
// how-buildings-survive-earthquakes: the question of the whole page opens the page itself.
for (const q of ['高楼怎么抗震', 'how do buildings withstand earthquakes']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === QUAKE, `"${q}" opens the page ${QUAKE} itself (got ${hit && hit.href})`);
}
// what-entanglement-is: the question of the whole page opens the page itself.
for (const q of ['量子纠缠是什么意思', 'quantum entanglement explained', '量子纠缠', 'entanglement', '鬼魅般的超距作用', 'spooky action at a distance']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === ENTANGLE, `"${q}" opens the page ${ENTANGLE} itself (got ${hit && hit.href})`);
}
// how-the-pyramids-were-built: the question of the whole page opens the page itself.
for (const q of ['金字塔是怎么建成的', 'how were the pyramids built']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === PYRAMID, `"${q}" opens the page ${PYRAMID} itself (got ${hit && hit.href})`);
}
// what-the-columbian-exchange-changed: the question of the whole page opens the page itself.
for (const q of ['哥伦布大交换', 'columbian exchange', '哥伦布大交换是什么', 'what was the columbian exchange']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === COLUMBUS, `"${q}" opens the page ${COLUMBUS} itself (got ${hit && hit.href})`);
}
// how-radar-works: the question of the whole page opens the page itself.
for (const q of ['雷达原理', 'how does radar work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === RADAR, `"${q}" opens the page ${RADAR} itself (got ${hit && hit.href})`);
}
// how-cells-divide: the question of the whole page opens the page itself.
for (const q of ['有丝分裂', 'mitosis', '细胞为什么要分裂', 'what is mitosis']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === DIVIDE, `"${q}" opens the page ${DIVIDE} itself (got ${hit && hit.href})`);
}
// how-cells-make-energy: the question of the whole page opens the page itself.
for (const q of ['细胞呼吸', 'cellular respiration']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === RESPIRE, `"${q}" opens the page ${RESPIRE} itself (got ${hit && hit.href})`);
}
// which-shapes-tile-a-floor: the question of the whole page opens the page itself.
for (const q of ['密铺', 'what is a tessellation', '密铺是什么意思', 'tessellation']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === TILES, `"${q}" opens the page ${TILES} itself (got ${hit && hit.href})`);
}
// how-trains-stay-on-track: the question of the whole page opens the page itself.
for (const q of ['火车为什么不会脱轨', 'how do trains stay on the track']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === RAIL, `"${q}" opens the page ${RAIL} itself (got ${hit && hit.href})`);
}
// why-chocolate-turns-white: the question of the whole page opens the page itself.
for (const q of ['巧克力为什么会变白', 'why does chocolate turn white']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === CHOCO, `"${q}" opens the page ${CHOCO} itself (got ${hit && hit.href})`);
}
// why-concrete-hardens: the question of the whole page opens the page itself.
for (const q of ['混凝土为什么会变硬', 'why does concrete harden']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === CONCRETE, `"${q}" opens the page ${CONCRETE} itself (got ${hit && hit.href})`);
}
// how-instruments-make-sound: the question of the whole page opens the page itself.
for (const q of ['乐器发声原理', 'how do instruments make sound']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === INSTR, `"${q}" opens the page ${INSTR} itself (got ${hit && hit.href})`);
}
// how-elevators-work: the question of the whole page opens the page itself.
for (const q of ['电梯会掉下来吗', 'can an elevator fall']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === LIFT, `"${q}" opens the page ${LIFT} itself (got ${hit && hit.href})`);
}
// how-many-languages-are-there: the question of the whole page opens the page itself.
for (const q of ['世界上有多少种语言', 'how many languages are there in the world']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === LANGCOUNT, `"${q}" opens the page ${LANGCOUNT} itself (got ${hit && hit.href})`);
}
// why-bicycles-stay-upright: the question of the whole page opens the page itself.
for (const q of ['自行车为什么不会倒', 'how do bicycles stay upright']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === BIKE, `"${q}" opens the page ${BIKE} itself (got ${hit && hit.href})`);
}
// how-lightning-forms: the question of the whole page opens the page itself.
for (const q of ['闪电是怎么形成的', 'how does lightning form', '雷电', 'how does lightning form in clouds']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === BOLT, `"${q}" opens the page ${BOLT} itself (got ${hit && hit.href})`);
}
// do-animals-have-language: the question of the whole page opens the page itself.
for (const q of ['动物有语言吗', 'do animals have language']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === ANIMAL, `"${q}" opens the page ${ANIMAL} itself (got ${hit && hit.href})`);
}
// is-time-travel-possible: the question of the whole page opens the page itself.
for (const q of ['时间旅行可能吗', 'is time travel possible', '时间旅行在物理学上可能吗', 'time travel paradoxes']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === TIMETRAVEL, `"${q}" opens the page ${TIMETRAVEL} itself (got ${hit && hit.href})`);
}
// what-is-the-trolley-problem: the question of the whole page opens the page itself.
for (const q of ['电车难题', 'trolley problem', '电车难题是什么', 'what is the trolley problem']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === TROLLEY, `"${q}" opens the page ${TROLLEY} itself (got ${hit && hit.href})`);
}
// how-paint-colours-mix: the question of the whole page opens the page itself.
for (const q of ['颜料混合的原理', 'how paint colours mix']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === PAINT, `"${q}" opens the page ${PAINT} itself (got ${hit && hit.href})`);
}
// why-popcorn-pops: the question of the whole page opens the page itself.
for (const q of ['爆米花为什么会爆', 'why does popcorn pop', 'how does popcorn work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === POPCORN, `"${q}" opens the page ${POPCORN} itself (got ${hit && hit.href})`);
}
// why-onions-make-you-cry: the question of the whole page opens the page itself.
for (const q of ['切洋葱为什么会流泪', 'why do onions make you cry']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === ONION, `"${q}" opens the page ${ONION} itself (got ${hit && hit.href})`);
}
// how-cheese-is-made: the question of the whole page opens the page itself.
for (const q of ['奶酪是怎么做的', 'how is cheese made']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === CHEESE, `"${q}" opens the page ${CHEESE} itself (got ${hit && hit.href})`);
}
// how-paper-folds: the question of the whole page opens the page itself.
for (const q of ['一张纸能对折几次', 'how many times can you fold paper', '一张纸最多能对折几次', 'how many times can you fold a piece of paper']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === PAPER, `"${q}" opens the page ${PAPER} itself (got ${hit && hit.href})`);
}
// how-machine-translation-works: the question of the whole page opens the page itself.
for (const q of ['机器翻译的原理', 'how does google translate work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === TRANSLATE, `"${q}" opens the page ${TRANSLATE} itself (got ${hit && hit.href})`);
}
// why-english-spelling-is-strange: the question of the whole page opens the page itself.
for (const q of ['英语拼写为什么不规则', 'why is english spelling so weird']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SPELLING, `"${q}" opens the page ${SPELLING} itself (got ${hit && hit.href})`);
}
// how-animation-works: the question of the whole page opens the page itself.
for (const q of ['动画的原理', 'how does animation work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === ANIMATION, `"${q}" opens the page ${ANIMATION} itself (got ${hit && hit.href})`);
}
// are-we-living-in-a-simulation: the question of the whole page opens the page itself.
for (const q of ['我们活在模拟世界里吗', 'are we living in a simulation']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SIMULATION, `"${q}" opens the page ${SIMULATION} itself (got ${hit && hit.href})`);
}
// why-salt-melts-ice: the question of the whole page opens the page itself.
for (const q of ['撒盐为什么能化冰', 'why does salt melt ice', '盐为什么能融化冰', 'why does salt melt ice and make it colder']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SALT, `"${q}" opens the page ${SALT} itself (got ${hit && hit.href})`);
}
// how-tunnels-are-built-underwater: the question of the whole page opens the page itself.
for (const q of ['海底隧道是怎么建的', 'how are underwater tunnels built']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === TUNNEL, `"${q}" opens the page ${TUNNEL} itself (got ${hit && hit.href})`);
}
// why-an-hour-has-sixty-minutes: the question of the whole page opens the page itself.
for (const q of ['为什么一小时有60分钟', 'why are there 60 minutes in an hour']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SIXTY, `"${q}" opens the page ${SIXTY} itself (got ${hit && hit.href})`);
}
// why-you-cannot-divide-by-zero: the question of the whole page opens the page itself.
for (const q of ['为什么0不能做除数', 'why can\'t you divide by zero']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === DIVZERO, `"${q}" opens the page ${DIVZERO} itself (got ${hit && hit.href})`);
}
// is-pascals-wager-a-good-bet: the question of the whole page opens the page itself.
for (const q of ['帕斯卡的赌注是什么', 'what is pascal\'s wager', '帕斯卡的赌注', 'pascal\'s wager']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === PASCAL, `"${q}" opens the page ${PASCAL} itself (got ${hit && hit.href})`);
}
// what-the-turing-test-shows: the question of the whole page opens the page itself.
for (const q of ['图灵测试是什么', 'what is the turing test', 'AI通过图灵测试了吗', 'has any AI passed the Turing test']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === TURING, `"${q}" opens the page ${TURING} itself (got ${hit && hit.href})`);
}
// which-came-first-chicken-or-egg: the question of the whole page opens the page itself.
for (const q of ['先有鸡还是先有蛋', 'which came first the chicken or the egg']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === EGG, `"${q}" opens the page ${EGG} itself (got ${hit && hit.href})`);
}
// how-vinyl-records-work: the question of the whole page opens the page itself.
for (const q of ['黑胶唱片是怎么发声的', 'how do vinyl records work', '黑胶唱片原理', 'how does a vinyl record work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === VINYL, `"${q}" opens the page ${VINYL} itself (got ${hit && hit.href})`);
}
// why-we-cannot-remember-being-babies: the question of the whole page opens the page itself.
for (const q of ['为什么记不得小时候的事', 'why can\'t we remember being babies', '为什么不记得三岁以前的事', 'why don\'t we remember being babies']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === BABY, `"${q}" opens the page ${BABY} itself (got ${hit && hit.href})`);
}
// how-fake-paintings-are-caught: the question of the whole page opens the page itself.
for (const q of ['假画是怎么鉴定出来的', 'how are art forgeries detected', '假画', 'how are fake paintings caught']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === FAKES, `"${q}" opens the page ${FAKES} itself (got ${hit && hit.href})`);
}
// does-birth-order-shape-personality: the question of the whole page opens the page itself.
for (const q of ['出生顺序影响性格吗', 'does birth order affect personality', '老大老二性格真的不一样吗', 'does birth order matter']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === BIRTHORDER, `"${q}" opens the page ${BIRTHORDER} itself (got ${hit && hit.href})`);
}
// how-porcelain-is-made: the question of the whole page opens the page itself.
for (const q of ['瓷器是怎么做的', 'how is porcelain made', '陶和瓷的区别', 'difference between pottery and porcelain']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === PORCELAIN, `"${q}" opens the page ${PORCELAIN} itself (got ${hit && hit.href})`);
}
// how-children-learn-to-count: the question of the whole page opens the page itself.
for (const q of ['孩子怎么学会数数', 'how do children learn to count', '怎么教孩子数数', 'how to teach a child to count']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === COUNTING, `"${q}" opens the page ${COUNTING} itself (got ${hit && hit.href})`);
}
// how-brunelleschis-dome-was-built: the question of the whole page opens the page itself.
for (const q of ['佛罗伦萨大教堂穹顶是怎么建的', 'how was Brunelleschi\'s dome built', '圣母百花大教堂穹顶怎么建成的', 'how was the florence dome built']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === FLORENCEDOME, `"${q}" opens the page ${FLORENCEDOME} itself (got ${hit && hit.href})`);
}
// is-math-invented-or-discovered: the question of the whole page opens the page itself.
for (const q of ['数学是发明的还是发现的', 'is math invented or discovered', '数学是发现还是发明', 'was math invented or discovered']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === MATHREAL, `"${q}" opens the page ${MATHREAL} itself (got ${hit && hit.href})`);
}
// why-so-many-people-share-a-surname: the question of the whole page opens the page itself.
for (const q of ['为什么那么多人同姓', 'why do so many people share a surname', '日本人都姓佐藤', 'why do so many people have the same last name']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SURNAMES, `"${q}" opens the page ${SURNAMES} itself (got ${hit && hit.href})`);
}
// how-children-learn-to-read: the question of the whole page opens the page itself.
for (const q of ['孩子怎么学会阅读', 'how do children learn to read', '孩子怎么学会认字', 'how do kids learn to read', '先认字还是先学拼音', 'pinyin or characters first', '孩子认字和拼音先学哪个']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === READING, `"${q}" opens the page ${READING} itself (got ${hit && hit.href})`);
}
// why-some-countries-drive-on-the-left: the question of the whole page opens the page itself.
for (const q of ['为什么有的国家靠左行驶', 'why do some countries drive on the left', '为什么英国靠左行驶', 'why does the UK drive on the left', '为什么日本靠左行驶', 'why does Japan drive on the left', 'countries that changed driving side']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === DRIVELEFT, `"${q}" opens the page ${DRIVELEFT} itself (got ${hit && hit.href})`);
}
// how-jpeg-shrinks-a-photo: the question of the whole page opens the page itself.
for (const q of ['JPEG 是怎么压缩照片的', 'how does JPEG compression work', '8×8 分块', 'why JPEG uses 8x8 blocks']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === JPEGPHOTO, `"${q}" opens the page ${JPEGPHOTO} itself (got ${hit && hit.href})`);
}
// why-the-tower-of-pisa-leans: the question of the whole page opens the page itself.
for (const q of ['比萨斜塔为什么是斜的', 'why does the tower of Pisa lean', '比萨斜塔为什么不倒', 'why hasn’t the leaning tower of Pisa fallen']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === PISATOWER, `"${q}" opens the page ${PISATOWER} itself (got ${hit && hit.href})`);
}
// why-soda-fizzes: the question of the whole page opens the page itself.
for (const q of ['可乐为什么会冒泡', 'why does soda fizz', '汽水为什么冒泡', 'why is soda fizzy', '敲可乐罐有用吗', 'does tapping a can work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SODA, `"${q}" opens the page ${SODA} itself (got ${hit && hit.href})`);
}
// how-braille-works: the question of the whole page opens the page itself.
for (const q of ['盲文怎么读', 'how does braille work', '盲文是怎么回事', 'is braille the same in every language', '盲文是全世界通用的吗', 'why does braille have six dots', '盲文为什么是六个点']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === BRAILLE, `"${q}" opens the page ${BRAILLE} itself (got ${hit && hit.href})`);
}
// why-food-goes-bad: the question of the whole page opens the page itself.
for (const q of ['食物为什么会变质', 'why does food spoil']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SPOILAGE, `"${q}" opens the page ${SPOILAGE} itself (got ${hit && hit.href})`);
}
// what-blood-pressure-means: the question of the whole page opens the page itself.
for (const q of ['高压和低压是什么意思', 'what do blood pressure numbers mean', '高压低压是什么意思']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === BLOODNUMBERS, `"${q}" opens the page ${BLOODNUMBERS} itself (got ${hit && hit.href})`);
}
// why-teeth-decay: the question of the whole page opens the page itself.
for (const q of ['蛀牙是怎么形成的', 'what causes cavities']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === TEETHDECAY, `"${q}" opens the page ${TEETHDECAY} itself (got ${hit && hit.href})`);
}
// why-we-change-the-clocks: the question of the whole page opens the page itself.
for (const q of ['为什么要调夏令时', 'why do we change the clocks', 'daylight saving time', '为什么要实行夏令时', 'why do we have daylight saving time', '永久夏令时', 'permanent daylight saving time']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === DST, `"${q}" opens the page ${DST} itself (got ${hit && hit.href})`);
}
// how-sailors-found-longitude: the question of the whole page opens the page itself.
for (const q of ['经度是怎么测出来的', 'how did sailors find longitude', '古代航海怎么确定经度', 'how was longitude discovered', '古代航海如何确定自己位置', 'how did sailors navigate before GPS']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SAILORS, `"${q}" opens the page ${SAILORS} itself (got ${hit && hit.href})`);
}
// how-to-split-things-fairly: the question of the whole page opens the page itself.
for (const q of ['怎样分才公平', 'how to split things fairly', '怎么分蛋糕最公平', 'how to divide a cake fairly', '车费分摊', 'how to split a taxi fare']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SPLITTING, `"${q}" opens the page ${SPLITTING} itself (got ${hit && hit.href})`);
}
// what-is-newcombs-paradox: the question of the whole page opens the page itself.
for (const q of ['纽康悖论是什么', 'what is Newcomb\'s paradox', '纽科姆悖论', 'Newcomb\'s problem explained', '一盒还是两盒', 'one box or two boxes']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === NEWCOMB, `"${q}" opens the page ${NEWCOMB} itself (got ${hit && hit.href})`);
}
// why-jam-sets: the question of the whole page opens the page itself.
for (const q of ['果酱为什么会凝固', 'why does jam set', '果冻和果酱为什么会凝固']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === JAMSETS, `"${q}" opens the page ${JAMSETS} itself (got ${hit && hit.href})`);
}
// when-crowds-are-wise: the question of the whole page opens the page itself.
for (const q of ['群体智慧是什么', 'what is the wisdom of crowds', '为什么很多人一起猜会更准', 'when are crowds wise']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === CROWDS, `"${q}" opens the page ${CROWDS} itself (got ${hit && hit.href})`);
}
// are-some-infinities-bigger: the question of the whole page opens the page itself.
for (const q of ['无穷也有大小吗', 'are some infinities bigger than others', '无穷大可以比较大小吗', '无穷大有大小吗']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === INFINITIES, `"${q}" opens the page ${INFINITIES} itself (got ${hit && hit.href})`);
}
// what-is-common-knowledge: the question of the whole page opens the page itself.
for (const q of ['公共知识是什么', 'what is common knowledge in game theory', '共同知识是什么', 'what is common knowledge', '公共知识和共同知识']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === COMMONKNOW, `"${q}" opens the page ${COMMONKNOW} itself (got ${hit && hit.href})`);
}
// how-kidneys-clean-blood: the question of the whole page opens the page itself.
for (const q of ['肾脏是怎么工作的', 'how do kidneys work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === KIDNEYS, `"${q}" opens the page ${KIDNEYS} itself (got ${hit && hit.href})`);
}
// how-digestion-works: the question of the whole page opens the page itself.
for (const q of ['食物是怎么消化的', 'how does digestion work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === DIGESTION, `"${q}" opens the page ${DIGESTION} itself (got ${hit && hit.href})`);
}
// what-newborns-can-see: the question of the whole page opens the page itself.
for (const q of ['新生儿能看见什么', 'how far can newborns see', '新生儿看得见什么', 'what do babies see']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === NEWBORNSEE, `"${q}" opens the page ${NEWBORNSEE} itself (got ${hit && hit.href})`);
}
// why-babies-love-peekaboo: the question of the whole page opens the page itself.
for (const q of ['宝宝为什么喜欢躲猫猫', 'why do babies love peekaboo', '宝宝为什么爱玩躲猫猫', 'why do babies like peekaboo']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === PEEKABOO, `"${q}" opens the page ${PEEKABOO} itself (got ${hit && hit.href})`);
}
// how-babies-learn-to-walk: the question of the whole page opens the page itself.
for (const q of ['宝宝是怎么学会走路的', 'how do babies learn to walk', '宝宝怎么学会走路', 'how do toddlers learn to walk']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === BABYWALK, `"${q}" opens the page ${BABYWALK} itself (got ${hit && hit.href})`);
}
// how-children-read-minds: the question of the whole page opens the page itself.
for (const q of ['孩子什么时候懂得别人在想什么', 'when do children understand what others think', 'theory of mind']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === READMINDS, `"${q}" opens the page ${READMINDS} itself (got ${hit && hit.href})`);
}
// why-people-are-taller-than-before: the question of the whole page opens the page itself.
for (const q of ['现在的人为什么比以前高', 'why are people taller now', '为什么现在的人比以前高', 'why are people taller than before', '荷兰人为什么那么高', 'why are Dutch people so tall', '古人身高一般多少', 'how tall were people in ancient times', '人会一直长高吗', 'will humans keep getting taller']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === TALLER, `"${q}" opens the page ${TALLER} itself (got ${hit && hit.href})`);
}
// is-sign-language-universal: the question of the whole page opens the page itself.
for (const q of ['手语是世界通用的吗', 'is sign language universal', '手语', 'sign language']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SIGNLANG, `"${q}" opens the page ${SIGNLANG} itself (got ${hit && hit.href})`);
}
// how-cancer-starts: the question of the whole page opens the page itself.
for (const q of ['癌症是怎么开始的', 'how does cancer start']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === CANCERSTART, `"${q}" opens the page ${CANCERSTART} itself (got ${hit && hit.href})`);
}
// how-green-screen-works: the question of the whole page opens the page itself.
for (const q of ['绿幕', 'green screen', '抠像', 'chroma key', '蓝幕', 'blue screen', '绿幕抠图的原理', 'how does green screen work', '钠黄光', 'sodium vapor process', 'LED虚拟拍摄', 'virtual production LED wall']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === GREENSCREEN, `"${q}" opens the page ${GREENSCREEN} itself (got ${hit && hit.href})`);
}
// what-makes-a-story-suspenseful: the question of the whole page opens the page itself.
for (const q of ['悬念', 'suspense', '悬念是怎么造出来的', 'what makes a story suspenseful', '悬念的悖论', 'paradox of suspense']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === SUSPENSE, `"${q}" opens the page ${SUSPENSE} itself (got ${hit && hit.href})`);
}
// what-is-the-raven-paradox: the question of the whole page opens the page itself.
for (const q of ['乌鸦悖论', 'raven paradox', '亨佩尔悖论', 'paradox of confirmation']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === RAVEN, `"${q}" opens the page ${RAVEN} itself (got ${hit && hit.href})`);
}
// does-praise-help-children: the question of the whole page opens the page itself.
for (const q of ['夸孩子', 'praise', '夸孩子有用吗', 'does praise help children']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === PRAISE, `"${q}" opens the page ${PRAISE} itself (got ${hit && hit.href})`);
}
// why-concert-halls-sound-good: the question of the whole page opens the page itself.
for (const q of ['混响', 'reverb', '音乐厅声学', 'concert hall acoustics', '混响和回声的区别', 'echo vs reverberation', '鞋盒式音乐厅', 'shoebox concert hall', '葡萄园式音乐厅', 'vineyard concert hall', '音乐厅的声音为什么好听', 'why do concert halls sound good']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === CONCERTHALL, `"${q}" opens the page ${CONCERTHALL} itself (got ${hit && hit.href})`);
}
// why-hair-turns-grey: the question of the whole page opens the page itself.
for (const q of ['白头发', 'grey hair', 'gray hair', '头发为什么会变白', 'why does hair turn grey']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === GREYHAIR, `"${q}" opens the page ${GREYHAIR} itself (got ${hit && hit.href})`);
}
// how-knitting-and-weaving-work: the question of the whole page opens the page itself.
for (const q of ['针织和梭织的区别', 'knitting vs weaving', '编织', '针织起源', 'origin of knitting']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === KNITTING, `"${q}" opens the page ${KNITTING} itself (got ${hit && hit.href})`);
}
// do-job-interviews-predict-performance: the question of the whole page opens the page itself.
for (const q of ['面试准不准', 'do interviews predict job performance', '面试靠谱吗']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === INTERVIEW, `"${q}" opens the page ${INTERVIEW} itself (got ${hit && hit.href})`);
}
// how-canal-locks-work: the question of the whole page opens the page itself.
for (const q of ['船闸是怎么工作的', 'how do canal locks work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === LOCKS, `"${q}" opens the page ${LOCKS} itself (got ${hit && hit.href})`);
}
// how-roman-aqueducts-worked: the question of the whole page opens the page itself.
for (const q of ['罗马水道', 'roman aqueduct', '罗马引水渠', 'how did roman aqueducts work']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === AQUEDUCT, `"${q}" opens the page ${AQUEDUCT} itself (got ${hit && hit.href})`);
}
// when-is-a-true-belief-knowledge: the question of the whole page opens the page itself.
for (const q of ['盖梯尔问题', 'gettier problem', '葛梯尔问题', '什么是知识', 'what is knowledge', '知识论', 'epistemology']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === GETTIER, `"${q}" opens the page ${GETTIER} itself (got ${hit && hit.href})`);
}
// how-a-young-brain-grows: the question of the whole page opens the page itself.
for (const q of ['大脑发育', 'brain development']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === YOUNGBRAIN, `"${q}" opens the page ${YOUNGBRAIN} itself (got ${hit && hit.href})`);
}
// why-play-is-learning: the question of the whole page opens the page itself.
for (const q of ['玩中学', 'learning through play', '玩是学习吗', 'is play learning']) {
  const hit = first(q);
  ok(hit && hit.kind === 'page' && hit.href === PLAY, `"${q}" opens the page ${PLAY} itself (got ${hit && hit.href})`);
}
for (const [zh, en, href] of chapters) for (const q of [zh, en]) {
  const hit = first(q);
  ok(hit && (hit.href === href || (href.endsWith('/') && hit.href.startsWith(href))), `"${q}" opens ${href} (got ${hit && hit.href})`);
  landed[q] = `${hit.kind} ${hit.href}`;
}
console.log(JSON.stringify({ pass: true, checks, concepts: K.concepts.length, landed }));
