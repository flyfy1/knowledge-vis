'use strict';
/* Publication step scripts/inject-seo.cjs and build-sitemap.cjs lastmod (specs/site-meta.md "Crawlable content"). */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {inject} = require('../scripts/inject-seo.cjs');
const {build} = require('../scripts/build-sitemap.cjs');
fs.mkdirSync('/tmp/agent-tasks', {recursive: true});
const root = fs.mkdtempSync('/tmp/agent-tasks/visual-seo-test-');
const write = (file, text) => { fs.mkdirSync(path.dirname(path.join(root, file)), {recursive: true}); fs.writeFileSync(path.join(root, file), text); };
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const lds = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
try {
  write('pages.config.js', 'window.KNOWLEDGE_CATEGORIES = [{id: "physics", name: {zh: "物理", en: "Physics"}}, {id: "demos", name: {zh: "演示", en: "Demos"}}];\n' +
    'window.KNOWLEDGE_PAGES = [' +
    '{slug: "lesson", title: {zh: "课 <一>", en: "Lesson $1"}, desc: {zh: "简介", en: "Summary"}, category: "physics", status: "live", path: "physics/a/lesson/"},' +
    '{slug: "essay", title: {zh: "长文", en: "Essay"}, desc: {zh: "文", en: "An essay"}, category: "demos", status: "live", path: "demos/essay/"},' +
    '{slug: "soon", title: {zh: "筹备", en: "Soon"}, category: "physics", status: "planned"}];');
  write('site-registry.json', JSON.stringify({pages: {
    lesson: {path: 'physics/a/lesson/', kind: 'lesson', category: 'physics', status: 'live', title: {zh: '课 <一>', en: 'Lesson $1'}, desc: {zh: '简介', en: 'Summary'}},
    essay: {path: 'demos/essay/', kind: 'essay', status: 'live', created: '2026-11-01', title: {zh: '长文', en: 'Essay'}, desc: {zh: '文', en: 'An essay: $1 or $& or $10,000'}},
  }}));
  write('leetcode/problems.config.js', 'window.LEETCODE_PROBLEMS = [{"id": 7, "title": {"zh": "题目", "en": "Problem"}, "desc": {"zh": "解", "en": "Solution"}, "path": "7/"}];');
  const home = '<html lang="zh-CN"><head><title>知识图谱 · 难懂的知识，做成能上手玩的图</title></head><body><main id="grid" class="grid"></main>\n  <footer id="footer"></footer></body></html>';
  write('index.html', home);
  write('leetcode/index.html', '<html lang="zh-CN"><head><title>LeetCode</title></head><body><div class="problem-list" id="problemList"></div></body></html>');
  write('leetcode/7/index.html', '<html lang="en"><head><title>#7</title></head><body><h1 data-i18n="title"></h1><p class="tagline" data-i18n="intro"></p><p data-i18n="kept">Own text</p><p id="live" data-i18n="progress"></p><div data-i18n-html="rich"></div></body></html>');
  write('leetcode/7/copy.js', "'use strict';\nconst COPY={title:['#7 题目','#7 Problem'],intro:['简介 <一>','Intro <one>'],kept:['别的','Other'],progress:['第 {k} 步','Step {k}'],rich:['<b>粗</b>','<b>Bold</b>']};");
  write('physics/a/lesson/index.html', '<html lang="zh-CN"><head><title>课</title></head><body><h1 data-i18n="t">\n</h1></body></html>');
  write('demos/essay/index.html', '<html lang="en"><head><title>Essay</title></head><body><h1 data-i18n="hero.title"><span data-i18n="x"></span></h1></body></html>');
  write('demos/unregistered/index.html', '<html lang="en"><head><title>Draft</title></head><body><h1></h1></body></html>');
  const dates = {'index.html': '2026-12-08T10:00:00+08:00', 'pages.config.js': '2026-12-07T10:00:00+08:00',
    'demos/essay/index.html': '2026-11-20T10:00:00+08:00', 'demos/essay/app.js': '2026-11-25T10:00:00+08:00',
    'demos/essay/sub/x.js': '2026-12-01T10:00:00+08:00'};

  const stats = inject(root, {dates});
  assert.equal(stats.home, 2, 'only live entries with a path');
  assert.equal(stats.h1Filled, 2, 'the leetcode lesson and the empty lesson h1');
  assert.deepEqual(stats.h1Markup, ['/demos/essay/'], 'an h1 with child markup is reported, not filled');
  assert.equal(stats.articles, 1);

  const out = read('index.html');
  assert.ok(out.includes('<a href="/physics/a/lesson/">课 &lt;一&gt;</a> <span lang="en">· Lesson $1</span>'), 'escaped static link to the canonical path');
  assert.ok(out.includes('<a href="/demos/essay/">'));
  assert.ok(!out.includes('unregistered') && !out.includes('筹备'), 'unregistered and planned pages are not linked');
  assert.ok(/<details class="static-index">[\s\S]*<\/details>\n<!-- \/static-index -->\n\s*<footer id="footer">/.test(out), 'collapsed list right before the footer, outside #grid');
  assert.ok(out.includes('<main id="grid" class="grid"></main>'), 'runtime grid untouched');
  assert.equal(lds(out)[0]['@type'], 'WebSite');
  inject(root, {dates});
  const again = read('index.html');
  assert.equal(again.split('<!-- static-index -->').length, 2, 'a second run replaces the list');
  assert.equal(again.split('<!-- seo-ld -->').length, 2, 'a second run replaces the JSON-LD');

  const hub = read('leetcode/index.html');
  assert.ok(hub.includes('<div class="problem-list" id="problemList">\n<ul class="static-problems">\n<li><a href="7/">#7 · 题目</a></li>\n</ul>\n</div>'), 'hub links inside #problemList');
  const lc = read('leetcode/7/index.html');
  assert.ok(lc.includes('<title>LeetCode 7 · Problem · 题目</title>'), 'full problem name in the title');
  assert.ok(lc.includes('<h1 data-i18n="title">#7 · Problem</h1>'));
  assert.ok(lc.includes('<p class="tagline" data-i18n="intro">Intro &lt;one&gt;</p>'), 'empty data-i18n element filled from copy.js in the static language, escaped');
  assert.ok(lc.includes('<p data-i18n="kept">Own text</p>'), 'an element with its own text is left alone');
  assert.ok(lc.includes('<p id="live" data-i18n="progress"></p>'), 'texts with {placeholders} are left to the runtime');
  assert.ok(lc.includes('<div data-i18n-html="rich"><b>Bold</b></div>'), 'data-i18n-html keeps its markup');
  const [lcLd, lcCrumbs] = lds(lc);
  assert.deepEqual(lcLd['@type'], ['LearningResource', 'TechArticle']);
  assert.equal(lcLd.url, 'https://knowledge.integ.life/leetcode/7/');
  assert.equal(lcCrumbs['@type'], 'BreadcrumbList');
  assert.equal(lcCrumbs.itemListElement.length, 3);
  const lessonLd = lds(read('physics/a/lesson/index.html'));
  assert.deepEqual(lessonLd[0]['@type'], ['Article', 'LearningResource'], 'lessons get Article + LearningResource');
  assert.equal(lessonLd[1].itemListElement[1].item, 'https://knowledge.integ.life/?category=physics');
  assert.ok(read('physics/a/lesson/index.html').includes('<h1 data-i18n="t">课 &lt;一&gt;</h1>'));
  assert.ok(read('demos/unregistered/index.html').includes('<h1></h1>'), 'unregistered pages untouched');

  const essay = read('demos/essay/index.html');
  const [article] = lds(essay);
  assert.equal(article['@type'], 'Article');
  assert.equal(article.headline, 'Essay');
  assert.equal(article.description, 'An essay: $1 or $& or $10,000', '$ patterns kept literally');
  assert.equal(article.url, 'https://knowledge.integ.life/demos/essay/');
  assert.equal(article.datePublished, '2026-11-01');
  assert.equal(article.dateModified, '2026-11-25', 'latest commit of a file directly in the page directory');
  assert.equal(article.inLanguage, 'en');
  assert.equal((essay.match(/<h1\b/g) || []).length, 1);
  assert.ok(!/"author":\{"@type":"Person"/.test(essay), 'no invented person');

  const llms = read('llms.txt');
  assert.ok(llms.startsWith('# Knowledge Graph · 知识图谱 (knowledge.integ.life)\n\n> '));
  assert.ok(llms.includes('- [Essay / 长文](https://knowledge.integ.life/demos/essay/): An essay'));
  assert.ok(llms.includes('- [LeetCode 7 · Problem / 题目](https://knowledge.integ.life/leetcode/7/)'));
  assert.ok(!llms.includes('unregistered') && !llms.includes('Soon'));
  const key = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'indexnow.key'), 'utf8').trim();
  assert.equal(read(key + '.txt'), key, 'IndexNow key file at the root');

  build(root, dates);
  const sitemap = read('sitemap.xml');
  assert.ok(sitemap.includes('<url><loc>https://knowledge.integ.life/</loc><lastmod>2026-12-08</lastmod></url>'));
  assert.ok(sitemap.includes('<url><loc>https://knowledge.integ.life/demos/essay/</loc><lastmod>2026-11-25</lastmod></url>'));
  assert.ok(sitemap.includes('<url><loc>https://knowledge.integ.life/leetcode/7/</loc></url>'), 'no lastmod when unknown');
  build(root);
  assert.ok(!read('sitemap.xml').includes('<lastmod>'), 'no dates, no lastmod');

  fs.mkdirSync(path.join(root, '.git'));
  assert.throws(() => inject(root), /Refusing to mutate a Git checkout/);
  console.log('PASS: inject-seo + sitemap lastmod');
} finally {
  fs.rmSync(root, {recursive: true, force: true});
}
