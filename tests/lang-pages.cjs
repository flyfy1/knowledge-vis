'use strict';
/* Publication step scripts/build-lang-pages.cjs and the /en/ tree in inject-seo.cjs, inject-site-meta.cjs,
   build-sitemap.cjs and inject-offline.cjs (specs/site-meta.md "One URL per language"). */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {build, languageCheck} = require('../scripts/build-lang-pages.cjs');
const seo = require('../scripts/inject-seo.cjs');
const meta = require('../scripts/inject-site-meta.cjs');
const sitemap = require('../scripts/build-sitemap.cjs');
fs.mkdirSync('/tmp/agent-tasks', {recursive: true});
const root = fs.mkdtempSync('/tmp/agent-tasks/visual-lang-test-');
const write = (file, text) => { fs.mkdirSync(path.dirname(path.join(root, file)), {recursive: true}); fs.writeFileSync(path.join(root, file), text); };
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const isLink = file => fs.lstatSync(path.join(root, file)).isSymbolicLink();
const lds = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const zhText = '这一步要回答：血液在体内走的是一条怎样的路线？人的血液循环是两个环，体循环和肺循环接在同一颗心脏上。'.repeat(3);
const enText = 'This step answers one question: what route does blood take through the body? Two loops share one heart. '.repeat(3);
try {
  for (const f of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'og-image.png']) write(f, 'x');
  write('pages.config.js', 'window.KNOWLEDGE_CATEGORIES = [{id: "bio", name: {zh: "生物", en: "Biology"}}];\n' +
    'window.KNOWLEDGE_PAGES = [{slug: "blood", title: {zh: "血液循环", en: "Blood Circulation"}, desc: {zh: "一滴血的路线", en: "The route of a drop of blood"}, category: "bio", status: "live", path: "bio/blood/"},' +
    '{slug: "draft", title: {zh: "半成品", en: "Half done"}, desc: {zh: "只有中文的页面简介", en: "A page with Chinese only"}, category: "bio", status: "live", path: "bio/draft/"}];');
  write('site-registry.json', JSON.stringify({pages: {
    blood: {path: 'bio/blood/', kind: 'lesson', category: 'bio', status: 'live', title: {zh: '血液循环', en: 'Blood Circulation'}, desc: {zh: '一滴血的路线', en: 'The route of a drop of blood'}, editions: {alt: 'variants/alt/blood/'}},
    draft: {path: 'bio/draft/', kind: 'lesson', category: 'bio', status: 'live', title: {zh: '半成品', en: 'Half done'}, desc: {zh: '只有中文的页面简介', en: 'A page with Chinese only'}},
  }}));
  write('leetcode/problems.config.js', 'window.LEETCODE_PROBLEMS = [{"id": 7, "title": {"zh": "整数反转", "en": "Reverse Integer"}, "desc": {"zh": "逐位取出再拼回去", "en": "Peel digits off and rebuild"}, "path": "7/"}];');
  // Home: dictionary as a literal inside an inline script; description only in Chinese.
  write('index.html', '<!doctype html>\n<html lang="zh-CN"><head><meta charset="utf-8"><title>知识图谱 · 难懂的知识</title>\n<meta name="description" content="把难懂的知识点做成可以上手玩的交互页，中文简介。">\n</head><body>' +
    '<div id="langToggle"><button type="button" data-lang="zh">中</button><button type="button" data-lang="en">EN</button></div>' +
    '<h1 data-i18n="h1">知识图谱</h1><p data-i18n-html="intro"></p><main id="grid" class="grid"></main>\n  <footer id="footer"></footer>' +
    '<script>(function(){ var STR = { zh: { docTitle: "知识图谱 · 难懂的知识", h1: "知识图谱", intro: "把难懂的知识点，做成<b>可以上手玩的交互页</b>。一页一个主题，一步一个交互，全部免费阅读，适合自学和课堂。", count: "共 {n} 页", a: "一", b: "二" },' +
    ' en: { docTitle: "Knowledge Graph · Hard ideas", h1: "Knowledge Graph", intro: "Turn hard ideas into <b>interactive pages you can try for yourself</b>. One topic per page, one interaction per step.", count: "{n} pages", a: "one", b: "two" } };' +
    ' var lang = "zh"; try { lang = localStorage.getItem("knowledge-lang") || lang; } catch (e) {} document.title = STR[lang].docTitle; })();</script></body></html>');
  // Template lesson: i18n.js with STR and a module.exports guard; static text is Chinese, aria-label pre-filled.
  write('bio/blood/i18n.js', "'use strict';\nconst STR = {zh: {docTitle: '血液循环 · 双环路线', pageTitle: '血液循环', s0e: '" + zhText + "<strong>两个环</strong>', nav: '步骤导航', live: '心率 {v} 次'},\n" +
    " en: {docTitle: 'Blood Circulation · Two Loops', pageTitle: 'Blood Circulation', s0e: '" + enText + "<strong>two loops</strong>', nav: 'Step navigation', live: 'Heart rate {v}'}};\n" +
    "function getLang(){ try { return localStorage.getItem('knowledge-lang'); } catch (e) {} return (navigator.language || 'en').startsWith('zh') ? 'zh' : 'en'; }\ngetLang();\nif (typeof module !== 'undefined') module.exports = {STR};\n");
  const lesson = '<!doctype html>\n<html lang="zh-CN" data-template="lesson"><head><meta charset="utf-8"><title>血液循环 · 双环路线</title><script src="i18n.js"></script><script defer src="/google-analytics.js?v=1" data-page="/bio/blood/"></script></head><body>' +
    '<nav data-i18n-aria="nav" aria-label="步骤导航"><a href="../../">home</a><a class="top" href="/">index</a></nav><h1 data-i18n="pageTitle">血液循环</h1>' +
    '<div class="explain" data-i18n-html="s0e">' + zhText + '<strong>两个环</strong></div><p id="ro" data-i18n="live"></p><script src="app.js"></script></body></html>';
  write('bio/blood/index.html', lesson);
  write('bio/blood/app.js', '// app');
  write('bio/blood/figures/a.svg', '<svg/>');
  // Alternate edition of the same lesson: English static text, canonical is the original.
  write('variants/alt/gone/index.html', '<html><head><meta http-equiv="refresh" content="0; url=../../../bio/blood/"></head></html>');
  write('variants/alt/blood/i18n.js', read('bio/blood/i18n.js'));
  write('variants/alt/blood/index.html', lesson.replace('lang="zh-CN"', 'lang="en"').replace('<title>血液循环 · 双环路线', '<title>Blood Circulation · Two Loops')
    .replace('aria-label="步骤导航"', 'aria-label="Step navigation"').replace('>血液循环</h1>', '>Blood Circulation</h1>').replace(zhText + '<strong>两个环</strong>', enText + '<strong>two loops</strong>'));
  // LeetCode lesson: copy.js pairs, empty elements, English static shell.
  write('leetcode/7/copy.js', "'use strict';\nconst COPY={title:['#7 · 整数反转','#7 · Reverse Integer'],intro:['" + zhText + "','" + enText + "'],step:['第 {k} 步','Step {k}']};");
  write('leetcode/common.js', "let lang = 'en'; try { lang = localStorage.getItem('knowledge-lang') || lang; } catch (_) {}");
  write('leetcode/7/index.html', '<!doctype html>\n<html lang="en"><head><title>#7</title><script src="../common.js?v=1"></script></head><body><h1 data-i18n="title"></h1><p data-i18n="intro"></p><p data-i18n="step"></p></body></html>');
  // Has a dictionary, but nothing on the page reads knowledge-lang: the URL could not pin its language.
  write('bio/own/copy.js', "window.COPY = {zh: {a: '" + zhText + "', b: '二', c: '三'}, en: {a: '" + enText + "', b: 'two', c: 'three'}};");
  write('bio/own/index.html', '<!doctype html>\n<html lang="zh-CN"><head><title>自管语言</title><script src="copy.js"></script></head><body><p data-i18n="a">' + zhText + '</p></body></html>');
  write('leetcode/index.html', '<!doctype html>\n<html lang="zh-CN"><head><title>LeetCode</title></head><body><div class="problem-list" id="problemList"></div></body></html>');
  // Stays one URL: the English dictionary lacks most keys.
  write('bio/draft/i18n.js', "const STR = {zh: {a: '" + zhText + "', b: '第二段中文', c: '第三段中文', d: '第四段'}, en: {a: 'Only this one is translated'}}; // reads knowledge-lang");
  const draft = '<!doctype html>\n<html lang="zh-CN"><head><title>半成品</title><script src="i18n.js"></script></head><body><h1>半成品</h1><p data-i18n="a">' + zhText + '</p><p data-i18n="b">第二段中文</p><p data-i18n="c">第三段中文</p><p data-i18n="d">第四段</p></body></html>';
  write('bio/draft/index.html', draft);
  // Stays one URL: no dictionary. Redirects and templates are not pages.
  write('bio/plain/index.html', '<!doctype html>\n<html lang="zh-CN"><head><title>手写页</title></head><body><h1>手写页</h1><p>没有字典的页面。</p></body></html>');
  write('old/index.html', '<html><head><meta http-equiv="refresh" content="0; url=/"></head></html>');

  const result = build(root);
  assert.deepEqual(result.paired, ['/', '/bio/blood/', '/leetcode/7/', '/variants/alt/blood/']);
  assert.deepEqual(result.single.map(s => s.route + ' ' + s.reason.replace(/ \(.*$/, '')), ['/bio/draft/ en: 3 of 4 elements have no en text',
    '/bio/own/ its scripts do not read knowledge-lang', '/bio/plain/ no dictionary found', '/leetcode/ no dictionary found']);
  assert.throws(() => build(root), /already exists/, 'the step runs once per package');

  // Root = Chinese, /en/ = English: lang, title, body text, aria-label; live readouts left to the runtime.
  let zh = read('bio/blood/index.html'), en = read('en/bio/blood/index.html');
  assert.match(zh, /<html lang="zh-CN" data-template="lesson" data-lang-url="zh">/);
  assert.match(en, /<html lang="en" data-template="lesson" data-lang-url="en">/);
  assert.match(en, /<title>Blood Circulation · Two Loops<\/title>/);
  assert.ok(en.includes('src="/google-analytics.js?v=1" data-page="/en/bio/blood/"') && zh.includes('data-page="/bio/blood/"'), 'each URL reports its own path to GA');
  assert.match(en, /<h1 data-i18n="pageTitle">Blood Circulation<\/h1>/);
  assert.ok(en.includes(enText + '<strong>two loops</strong></div>') && !en.includes('两个环'), 'data-i18n-html content replaced, markup kept');
  assert.match(en, /data-i18n-aria="nav" aria-label="Step navigation"/);
  assert.ok(en.includes('<a class="top" href="/en/">') && zh.includes('<a class="top" href="/">'), 'a root-absolute home link stays in the language of the page');
  assert.match(en, /<p id="ro" data-i18n="live"><\/p>/, 'a value with {placeholders} is left empty for the runtime');
  assert.ok(zh.includes(zhText + '<strong>两个环</strong></div>') && zh.includes('aria-label="步骤导航"'));
  assert.ok(languageCheck(en, 'en').ok && languageCheck(zh, 'zh').ok && !languageCheck(zh, 'en').ok && !languageCheck(en, 'zh').ok);
  // English static source becomes Chinese at the root.
  const altZh = read('variants/alt/blood/index.html');
  assert.match(altZh, /<html lang="zh-CN"[^>]* data-lang-url="zh">/);
  assert.ok(altZh.includes('<h1 data-i18n="pageTitle">血液循环</h1>') && altZh.includes('<title>血液循环 · 双环路线</title>') && !altZh.includes('two loops'));
  // LeetCode: empty elements filled per language.
  assert.match(read('leetcode/7/index.html'), /<html lang="zh-CN" data-lang-url="zh">[\s\S]*<h1 data-i18n="title">#7 · 整数反转<\/h1>[\s\S]*<p data-i18n="step"><\/p>/);
  assert.match(read('en/leetcode/7/index.html'), /<h1 data-i18n="title">#7 · Reverse Integer<\/h1>/);

  // The URL pins the language before any page script; the buttons go to the other URL; one plain link.
  for (const [html, lang, alt, back] of [[zh, 'zh', '/en/bio/blood/', 'en'], [en, 'en', '/bio/blood/', 'zh-Hans']]) {
    const head = html.slice(html.indexOf('<head>'), html.indexOf('<script src="i18n.js">'));
    assert.ok(head.includes("var L='" + lang + "',A='" + alt + "'") && head.includes("localStorage.setItem('knowledge-lang',L)"), 'pin comes before the page scripts');
    assert.doesNotMatch(html, /location\.replace|http-equiv="refresh"/, 'no redirect');
    assert.ok(html.includes('<a href="' + alt + '" hreflang="' + back + '"'), 'plain link to the other language');
    assert.deepEqual([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map(m => m[1] + ' ' + m[2]),
      ['zh-Hans https://knowledge.integ.life/bio/blood/', 'en https://knowledge.integ.life/en/bio/blood/', 'x-default https://knowledge.integ.life/en/bio/blood/']);
  }
  assert.doesNotMatch(read('en/variants/alt/blood/index.html'), /hreflang="x-default"/, 'an alternate edition is not canonical: no hreflang');
  // Home: description in each language (the English one from the intro line), dictionary read from the inline script.
  assert.match(read('index.html'), /<meta name="description" content="把难懂的知识点做成可以上手玩的交互页，中文简介。">/);
  assert.match(read('en/index.html'), /<meta name="description" content="Turn hard ideas into interactive pages you can try for yourself\. One topic per page, one interaction per step\.">/);
  assert.match(read('en/index.html'), /<title>Knowledge Graph · Hard ideas<\/title>[\s\S]*<h1 data-i18n="h1">Knowledge Graph<\/h1><p data-i18n-html="intro">Turn hard ideas into <b>/);

  // /en/ holds the generated pages; every other file is a relative symlink; unpaired pages are untouched.
  assert.ok(!isLink('en/bio/blood/index.html') && isLink('en/bio/blood/app.js') && isLink('en/bio/blood/figures') && isLink('en/pages.config.js'));
  assert.equal(fs.readlinkSync(path.join(root, 'en/bio/blood/app.js')), '../../../bio/blood/app.js');
  assert.equal(read('en/bio/blood/app.js'), '// app');
  assert.ok(isLink('en/bio/draft') && isLink('en/bio/plain') && isLink('en/leetcode/index.html'), 'pages without an English URL are reachable under /en/ as the same file');
  assert.equal(read('bio/draft/index.html'), draft);
  // A page that became a redirect: a real directory under /en/ (rsync cannot turn the old one into a symlink) with the same file.
  assert.ok(!isLink('en/variants/alt/gone') && isLink('en/variants/alt/gone/index.html') && read('en/variants/alt/gone/index.html') === read('variants/alt/gone/index.html'));

  // Later steps on both trees.
  seo.inject(root, {dates: {'bio/blood/app.js': '2026-12-01T10:00:00+08:00'}});
  meta.inject(root);
  const count = sitemap.build(root, {'bio/blood/app.js': '2026-12-01T10:00:00+08:00'}).count;
  zh = read('bio/blood/index.html'); en = read('en/bio/blood/index.html');
  assert.match(en, /<link rel="canonical" href="https:\/\/knowledge\.integ\.life\/en\/bio\/blood\/">/);
  assert.match(zh, /<link rel="canonical" href="https:\/\/knowledge\.integ\.life\/bio\/blood\/">/);
  assert.match(en, /<meta name="description" content="The route of a drop of blood">/);
  assert.match(zh, /<meta name="description" content="一滴血的路线">/);
  assert.match(read('en/variants/alt/blood/index.html'), /<link rel="canonical" href="https:\/\/knowledge\.integ\.life\/en\/bio\/blood\/">/);
  assert.match(read('variants/alt/blood/index.html'), /<link rel="canonical" href="https:\/\/knowledge\.integ\.life\/bio\/blood\/">/);
  const [article, crumbs] = lds(en);
  assert.equal(article.inLanguage, 'en'); assert.equal(article.url, 'https://knowledge.integ.life/en/bio/blood/'); assert.equal(article.headline, 'Blood Circulation');
  assert.deepEqual(crumbs.itemListElement.map(i => i.item), ['https://knowledge.integ.life/en/', 'https://knowledge.integ.life/en/?category=bio', 'https://knowledge.integ.life/en/bio/blood/']);
  assert.equal(lds(zh)[0].inLanguage, 'zh-CN');
  assert.ok(en.includes('More from Integ Life') && !en.includes('的其他作品') && zh.includes('的其他作品') && !zh.includes('More from Integ Life'), 'footer in the page language only');
  const lcEn = read('en/leetcode/7/index.html'), lcZh = read('leetcode/7/index.html');
  assert.match(lcEn, /<title>LeetCode 7 · Reverse Integer<\/title>/);
  assert.match(lcZh, /<title>LeetCode 7 · 整数反转<\/title>/);
  assert.equal(lds(lcEn)[0].inLanguage, 'en'); assert.equal(lds(lcEn)[0].alternateName, undefined);
  assert.match(lcEn, /<meta name="description" content="LeetCode 7 Reverse Integer: Peel digits off and rebuild">/);
  // Home list: one language per tree; a page without an English URL is linked at its only URL.
  const homeEn = read('en/index.html'), homeZh = read('index.html');
  assert.ok(homeEn.includes('<summary>All pages (2)</summary>') && homeEn.includes('<li><a href="/en/bio/blood/">Blood Circulation</a></li>') && homeEn.includes('<li><a href="/bio/draft/">Half done</a></li>'));
  assert.ok(homeZh.includes('<summary>全部页面 (2)</summary>') && homeZh.includes('<li><a href="/bio/blood/">血液循环</a></li>') && !homeZh.includes('Blood Circulation'));
  assert.equal(lds(homeEn)[0].url, 'https://knowledge.integ.life/en/'); assert.equal(lds(homeEn)[0].inLanguage, 'en');
  // The page that stayed one URL keeps both languages in its footer and has no hreflang.
  assert.ok(read('bio/draft/index.html').includes('More from Integ Life') && read('bio/draft/index.html').includes('的其他作品'));
  assert.doesNotMatch(read('bio/draft/index.html'), /hreflang=|data-lang-url/);

  // Sitemap: both URLs of a pair, each with the pair's alternates; alternate editions and symlinks are not listed.
  const xml = read('sitemap.xml');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace('https://knowledge.integ.life', ''));
  assert.deepEqual(locs, ['/', '/bio/blood/', '/bio/draft/', '/bio/own/', '/bio/plain/', '/en/', '/en/bio/blood/', '/en/leetcode/7/', '/leetcode/', '/leetcode/7/']);
  assert.equal(count, 10);
  assert.match(xml, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  const links = '<xhtml:link rel="alternate" hreflang="zh-Hans" href="https://knowledge.integ.life/bio/blood/"/><xhtml:link rel="alternate" hreflang="en" href="https://knowledge.integ.life/en/bio/blood/"/><xhtml:link rel="alternate" hreflang="x-default" href="https://knowledge.integ.life/en/bio/blood/"/>';
  assert.ok(xml.includes('<url><loc>https://knowledge.integ.life/bio/blood/</loc><lastmod>2026-12-01</lastmod>' + links + '</url>'));
  assert.ok(xml.includes('<url><loc>https://knowledge.integ.life/en/bio/blood/</loc><lastmod>2026-12-01</lastmod>' + links + '</url>'), 'the English URL shares the lesson date');
  assert.ok(xml.includes('<url><loc>https://knowledge.integ.life/bio/draft/</loc></url>'));
  console.log('PASS: one URL per language (build-lang-pages + seo, site-meta, sitemap on both trees)');
} finally {
  fs.rmSync(root, {recursive: true, force: true});
}
