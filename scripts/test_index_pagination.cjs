#!/usr/bin/env node
/* Source contract for the root homepage (index.html), see specs/index-pagination.md.
 * The file name is historical: pagination and topic chips were removed on 2026-11-11.
 * Browser behaviour is covered by tests/leetcode-home-section.cjs. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const config = fs.readFileSync(path.join(root, 'pages.config.js'), 'utf8');
const fail = (msg) => { throw new Error(msg); };

// Registry: featured array exists, is ordered as decided, and every slug resolves.
const sandbox = { window: {} };
vm.runInNewContext(config, sandbox);
const w = sandbox.window;
for (const key of ['KNOWLEDGE_CATEGORIES', 'KNOWLEDGE_STAGES', 'KNOWLEDGE_SUBTOPICS', 'KNOWLEDGE_PAGES', 'KNOWLEDGE_FEATURED']) {
  if (!w[key]) fail(`pages.config.js does not define window.${key}`);
}
const expectedFeatured = ['fractions', 'day-night-rotation', 'pinhole-camera', 'pythagoras', 'lens',
  'complex-numbers', 'interference', 'fourier', 'sampling', 'gradient-descent', 'bayes-updating', 'mandelbrot'];
if (JSON.stringify(Array.from(w.KNOWLEDGE_FEATURED)) !== JSON.stringify(expectedFeatured)) {
  fail('KNOWLEDGE_FEATURED differs from the decided list: ' + JSON.stringify(w.KNOWLEDGE_FEATURED));
}
const slugs = new Set(w.KNOWLEDGE_PAGES.map((p) => p.slug));
for (const s of w.KNOWLEDGE_FEATURED) if (!slugs.has(s)) fail(`featured slug not registered: ${s}`);

// Long reads. Membership is derived, not pinned (2026-11-15: the pinned list had gone stale after 2026-11-13 and failed every
// registration since): an essay is a live page whose directory carries a REGISTRY.json (specs/essays.md § Files), and every such
// page is an essay. Order: the batches decided up to 2026-11-13 keep their relative order, the rows of the table in specs/essays.md
// § The essays appear in table order, and scarcity-moves, which set their standard, comes last.
const essayList = Array.from(w.KNOWLEDGE_ESSAYS || []);
if (!essayList.length) fail('KNOWLEDGE_ESSAYS is empty');
if (new Set(essayList).size !== essayList.length) fail('KNOWLEDGE_ESSAYS has duplicates: ' + JSON.stringify(essayList));
if (essayList[essayList.length - 1] !== 'scarcity-moves') fail('scarcity-moves must close KNOWLEDGE_ESSAYS');
const isSubsequence = (sub, list) => { let i = 0; for (const x of list) if (x === sub[i]) i++; return i === sub.length; };
const decidedOrder = ['numbers-lie', 'body-in-balance', 'inside-a-phone', 'where-money-comes-from',
  'same-votes-different-winner', 'switches-that-compute',
  'what-is-a-black-hole', 'how-vaccines-work', 'why-the-planet-warms', 'why-the-sky-is-blue',
  'where-a-mortgage-payment-goes', 'why-fermented-tofu-tastes-good', 'how-soy-sauce-gets-its-flavor',
  'how-hybrid-attention-remembers', 'why-compute-waits-for-memory', 'how-an-economy-is-measured', 'scarcity-moves'];
if (!isSubsequence(decidedOrder, essayList)) fail('KNOWLEDGE_ESSAYS lost the decided batch order: ' + JSON.stringify(essayList));
const withRegistry = w.KNOWLEDGE_PAGES.filter((p) => p.status === 'live' && p.category !== 'leetcode'
  && fs.existsSync(path.join(root, p.path, 'REGISTRY.json'))).map((p) => p.slug);
for (const s of withRegistry) if (!essayList.includes(s)) fail(`live page with a REGISTRY.json is missing from KNOWLEDGE_ESSAYS: ${s}`);
for (const s of essayList) {
  const pg = w.KNOWLEDGE_PAGES.find((p) => p.slug === s);
  if (!pg) continue;   // reported below
  const regFile = path.join(root, pg.path, 'REGISTRY.json');
  if (!fs.existsSync(regFile)) fail(`essay has no REGISTRY.json: ${s} (${pg.path})`);
  const reg = JSON.parse(fs.readFileSync(regFile, 'utf8'));
  if (reg.slug !== s || reg.path.replace(/\/?$/, '/') !== pg.path.replace(/\/?$/, '/')) fail(`REGISTRY.json of ${s} names ${reg.slug} at ${reg.path}`);
}
const essaysSpec = fs.readFileSync(path.join(root, 'specs/essays.md'), 'utf8');
const table = essaysSpec.slice(essaysSpec.indexOf('## The essays'));
const tableSlugs = [...table.matchAll(/^\| ([a-z0-9-]+) \| [^|]+\/ \|/gm)].map((m) => m[1]).filter((s) => s !== 'scarcity-moves');
if (tableSlugs.length < 30) fail('could not read the essay table in specs/essays.md (' + tableSlugs.length + ' rows)');
for (const s of tableSlugs) if (!essayList.includes(s)) fail(`specs/essays.md lists ${s}, KNOWLEDGE_ESSAYS does not`);
if (!isSubsequence(tableSlugs, essayList)) fail('KNOWLEDGE_ESSAYS is not in the order of the table in specs/essays.md');
for (const s of w.KNOWLEDGE_ESSAYS) {
  const pg = w.KNOWLEDGE_PAGES.find((p) => p.slug === s);
  if (!pg) fail(`essay slug not registered: ${s}`);
  if (pg.status !== 'live') fail(`essay is not live: ${s}`);
}
for (const pg of w.KNOWLEDGE_PAGES) {
  if (pg.status === 'live' && !/^\d{4}-\d{2}-\d{2}$/.test(pg.created || '')) {
    fail(`live page missing valid YYYY-MM-DD created date: ${pg.slug} (${pg.created})`);
  }
}
// scarcity-moves has had an English edition since 8c6cff39, so no essay is single-language now.
if (!fs.existsSync(path.join(__dirname, '..', 'demos/scarcity-moves/copy.en.js'))) fail('scarcity-moves has no copy.en.js');
if (w.KNOWLEDGE_PAGES.find((p) => p.slug === 'scarcity-moves').languages) {
  fail('scarcity-moves has an English edition and must not be marked languages: ["zh"]');
}

// The homepage reads the featured list and groups category views by registered subtopic.
const required = [
  ['featured list is read from the registry', 'window.KNOWLEDGE_FEATURED'],
  ['unknown featured slugs are skipped', '.filter(Boolean)'],
  ['category view groups by registered subtopic', 'window.KNOWLEDGE_SUBTOPICS'],
  ['unregistered subtopics fall into Other', "t('otherSubtopic')"],
  ['site search persists in ?s=', "url.searchParams.set('s'"],
  ['site search is IME-safe', "siteInput.addEventListener('compositionstart'"],
  ['site search uses NFKC lowercase', "normalize('NFKC').toLowerCase()"],
  ['legacy topic param dropped on write', "url.searchParams.delete('topic')"],
  ['legacy page param dropped on write', "url.searchParams.delete('page')"],
  ['LeetCode query stays LeetCode-only', "if (activeCat === 'leetcode' && query) url.searchParams.set('q', query);"],
  ['LeetCode build rewrite target', 'problems.config.js'],
  // Home redesign 2026-12-09 (specs/home.md): the hero map links to the atlas; the link row keeps the other entrances.
  ['atlas entrance (hero map)', '<a class="hero-map" href="atlas/">'],
  ['hero map picture', '<img src="home-map.svg?v='],
  ['hero map link has a name (alt="" on the picture)', '<span class="sr-only" data-i18n="mapLabel">'],
  ['hero map has intrinsic size (no layout shift)', 'width="1600" height="900" alt="" fetchpriority="high"'],
  ['home data loaded next to the registry', '<script src="home-data.js?v='],
  ['Claude Code editions entrance', "href: 'variants/claude-code/'"],
  ['offline entrance', "href: 'offline/'"],
  ['LeetCode entrance', "cat: 'leetcode'"],
  ['Demos entrance', "cat: 'demos'"],
  ['featured list view', "{ key: 'starters', list: 'featured'"],
  ['view param read only without a category', "activeList = activeCat === 'all' && (view === 'featured' || view === 'essays') ? view : null;"],
  ['view param written', "url.searchParams.set('view', activeList)"],
  ['domain tiles hook', "node('ul', 'domain-tiles')"],
  ['latest hook', "node('ul', 'latest')"],
  ['small-domain line hook', "node('p', 'more-domains')"],
  ['link row hook', "node('nav', 'home-links')"],
  // Long reads: a list view (?view=essays) with the same row component as every list.
  ['essay list is read from the registry', 'window.KNOWLEDGE_ESSAYS'],
  ['essay section', "var reads = node('section', 'essays');"],
  ['essay section is labelled', "reads.setAttribute('aria-labelledby', 'essaysTitle');"],
  ['essay cards use the page card', "readsList.appendChild(makeCard(pg, { cat: true, stage: true }));"],
  ['row creation date (localised text, ISO datetime)', "node('time', 'date-badge', fmtDate(pg.created))"],
  ['row date keeps the ISO datetime', "dt.setAttribute('datetime', pg.created);"],
  ['essay sort toggle', "sortBox.id = 'essaySort'"],
  ['Chinese-only badge in English mode', "if (lang === 'en' && pg.languages && pg.languages.indexOf('en') === -1)"],
  ['home chip keeps data-cat=all', "var defs = [{ id: 'all' }];"],
  ['site search input', 'id="siteSearch"'],
  // Concept search (2026-11-11, decoupled into search/ 2026-11-13): the sharded concept index is loaded lazily and merged into the results.
  ['concept matcher loaded lazily', "'search/concept-search.js?v="],
  ['concept manifest loaded lazily', "'search/manifest.js?v="],
  ['index loads on first focus', "siteInput.addEventListener('focus', loadConcepts);"],
  ['index loads on first typing', "siteInput.addEventListener('input',function(event) { loadConcepts();"],
  ['index loads for a ?s= URL', 'if (siteInput.value) loadConcepts();'],
  ['concept result card', 'function makeConceptCard(c)'],
  ['concept card names its page', "fill(t('conceptIn'), { page: pick(c.page.title) })"],
  ['concept without anchor or with the page name is folded into its page', 'var keep = c.anchored && !names(c.title)'],
  ['folded concept lends its score to the page', 'seen[c.page.path].score = Math.max(seen[c.page.path].score, c.score);'],
  // On equal scores: lesson pages, then concepts (an essay chapter is a concept), then whole essays,
  // so a word that names both an essay and one of its chapters lands on the chapter (2026-11-11).
  ['pages and concepts ranked together', 'return b.score - a.score || tieRank(a) - tieRank(b) || a.order - b.order;'],
  ['essays rank after concepts on a tie', 'function tieRank(x) { return x.page ? (essaySlugs[x.page.slug] ? 2 : 0) : 1; }'],
  ['concept results capped', 'var MAX_CONCEPTS = 8;'],
  ['failure keeps page search', "conceptState = 'error'; return;"],
];
for (const [label, needle] of required) if (!html.includes(needle)) fail(`missing ${label}: ${needle}`);

// Removed on purpose; their return would bring back the 293-chip header or the pager.
const forbidden = [
  ['topic chip row', 'topicChips'],
  ['topic chip renderer', 'renderTopicChips'],
  ['pagination', 'id="pagination"'],
  ['page size', 'pageSize'],
  ['live badge', 'badgeLive'],
  ['per-card open line', 'goOpen'],
  ['maintainer footer', '<b>pages.config.js</b>'],
  ['provenance label (root page has no provenance entry)', 'page-provenance'],
  // The first paint must not pay for the concept index.
  ['concept index as a blocking script', '<script src="search/manifest.js'],
  ['concept matcher as a blocking script', '<script src="search/concept-search.js'],
];
for (const [label, needle] of forbidden) if (html.includes(needle)) fail(`${label} is back: ${needle}`);

// Legacy params must be ignored on read, never restored into state.
if (/searchParams\.get\('(topic|page)'\)/.test(html)) fail('legacy topic/page params are read');
// A bare q outside LeetCode is ignored: q is only read inside the LeetCode branch.
if (!html.includes("if (activeCat === 'leetcode') searchInput.value = url.searchParams.get('q') || '';")) {
  fail('q must only be read for the LeetCode view');
}
if ((html.match(/<a class="card"/g) || []).length) fail('index contains a hard-coded card list');
// Both lazily loaded files exist and the strings the concept cards use are in both languages.
for (const f of ['search/concept-search.js', 'search/manifest.js']) if (!fs.existsSync(path.join(root, f))) fail(`missing ${f}`);
// Order inside renderHome (2026-12-09, specs/home.md): domain tiles, then Latest, then the link row. Featured and
// Long Reads are list views of their own and never render on home.
const home = html.slice(html.indexOf('function renderHome(frag)'), html.indexOf('function renderFeatured('));
const at = (needle) => { const i = home.indexOf(needle); if (i < 0) fail(`renderHome lacks ${needle}`); return i; };
if (!(at("node('ul', 'domain-tiles')") < at("node('ul', 'latest')") && at("node('ul', 'latest')") < at("node('nav', 'home-links')"))) {
  fail('home bands must be domains, then Latest, then the link row');
}
for (const needle of ['featured.forEach', 'makeCard(', "node('section', 'essays')"]) if (home.includes(needle)) fail(`renderHome must not render page cards (${needle})`);
if (!html.includes('function renderFeatured(frag)') || !html.includes('function renderEssays(frag)')) fail('featured and essays list views are missing');
if (!/renderFeatured[\s\S]*featured\.filter\(inView\)/.test(html.slice(html.indexOf('function renderFeatured(')))) fail('featured view must list KNOWLEDGE_FEATURED in order');
// No Chinese in static markup outside the dictionary, except the noscript note (build-lang-pages: /en/ ≤ 40 Han).
const body = html.slice(html.indexOf('<body>'), html.indexOf('<script'));
const stray = body.replace(/<noscript>[\s\S]*?<\/noscript>/, '').replace(/<[^>]*\bdata-i18n(?:-html)?="[^"]+"[^>]*>[^<]*</g, '<').replace(/aria-label="[^"]*"/g, '').replace(/<button type="button" data-lang="zh">中</g, '');
if (/[\u4e00-\u9fff]/.test(stray)) fail('Chinese text in static markup outside data-i18n: ' + (stray.match(/.{0,40}[\u4e00-\u9fff].{0,40}/) || [''])[0]);
for (const key of ['tagline', 'mapLabel', 'mapOpen', 'mapStats', 'domainsHead', 'totalPages', 'moreDomains', 'latestHead', 'allEssays', 'starters', 'linkLeetcode', 'linkDemos', 'linkEditions', 'offlineLink', 'homeChip',
                   'siteSearchBoth', 'conceptBadge', 'conceptIn', 'conceptInAtlas', 'essaysTitle', 'essaysSub', 'essaySortLabel', 'essaySortDefault', 'essaySortNewest', 'onlyZh']) {
  if ((html.match(new RegExp(key + ':', 'g')) || []).length < 2) fail(`string ${key} must exist in zh and en`);
}
console.log('index homepage contract: ok');
