'use strict';
/* Publication step scripts/inject-site-meta.cjs (specs/site-meta.md): icons, canonical/OG/Twitter, footer. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {inject} = require('../scripts/inject-site-meta.cjs');
fs.mkdirSync('/tmp/agent-tasks', {recursive: true});
const root = fs.mkdtempSync('/tmp/agent-tasks/visual-site-meta-test-');
const write = (file, text) => { fs.mkdirSync(path.dirname(path.join(root, file)), {recursive: true}); fs.writeFileSync(path.join(root, file), text); };
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
try {
  for (const f of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'og-image.png']) write(f, 'x');
  write('site-registry.json', JSON.stringify({pages: {
    lesson: {path: 'physics/a/lesson/', href: 'variants/claude-code/lesson/', kind: 'lesson', status: 'live', desc: {zh: '中文 "简介" <b>', en: 'English summary'}, editions: {'claude-code': 'variants/claude-code/lesson/'}},
    app: {path: 'demos/app/', kind: 'demo', status: 'live', desc: {zh: '演示', en: 'Demo'}},
  }}));
  write('leetcode/problems.config.js', 'window.LEETCODE_PROBLEMS = [{"id": 7, "title": {"zh": "题", "en": "Problem"}, "desc": {"zh": "解", "en": "Solution"}, "path": "7/"}];');
  write('index.html', '<html lang="zh-CN"><head><title>知识索引</title><meta name="description" content="首页简介"><link rel="icon" href="data:,"></head><body>Home</body></html>');
  write('physics/a/lesson/index.html', '<html lang="zh-CN"><head><title>课 &amp; 题</title></head><body><main>x</main><script>"</body>"</script></body></html>');
  write('variants/claude-code/lesson/index.html', '<html lang="en"><head><title>Lesson</title><meta name="description" content="" id="metaDesc"></head><body>x</body></html>');
  write('demos/app/index.html', '<html><head><title>App</title></head><body>x</body></html>');
  write('leetcode/7/index.html', '<html lang="en"><head><title>LC</title></head><body>x</body></html>');
  write('leetcode/9/index.html', '<html><head><title>Own</title><link rel="icon" href="favicon.svg"></head><body>x</body></html>');
  write('physics/a/lesson/layout.html', '<html><head><title>{{title}}</title></head><body>{{body}}</body></html>');
  write('hidden/index.html', '<html><head><meta name="robots" content="noindex"><title>Hidden</title></head><body>x</body></html>');
  write('redirect.html', '<head><meta http-equiv="refresh" content="0;url=/"></head>');
  write('tests/fixture.html', '<head></head>');

  const stats = inject(root);
  assert.equal(stats.footers, 2); // the lesson and its edition, not the demo

  const home = read('index.html');
  assert.ok(!home.includes('href="data:,"'), 'placeholder icon replaced');
  assert.equal((home.match(/rel="icon"/g) || []).length, 2);
  assert.ok(home.includes('<link rel="canonical" href="https://knowledge.integ.life/">'));
  assert.ok(home.includes('<meta property="og:description" content="首页简介">'));
  assert.equal((home.match(/name="description"/g) || []).length, 1, 'existing description kept, not duplicated');
  assert.ok(home.includes('<meta property="og:type" content="website">'));
  assert.ok(home.includes('<meta name="twitter:card" content="summary_large_image">'));
  assert.ok(home.includes('<meta property="og:image" content="https://knowledge.integ.life/og-image.png?v=kg-261210">'));
  assert.ok(!home.includes('integ-sisters'), 'no footer on the index');

  const lesson = read('physics/a/lesson/index.html');
  assert.ok(lesson.includes('<meta name="description" content="中文 &quot;简介&quot; &lt;b&gt;">'), 'registry zh desc, escaped');
  assert.ok(lesson.includes('<meta property="og:title" content="课 &amp; 题">'), 'title unescaped once, escaped once');
  assert.ok(lesson.includes('<meta property="og:type" content="article">'));
  assert.ok(lesson.includes('https://lab.integ.life/?from=visual'));
  assert.ok(lesson.includes('href="https://elements.integ.life/"'));
  assert.ok(lesson.indexOf('integ-sisters') > lesson.indexOf('"</body>"'), 'footer before the last </body>');
  assert.ok(lesson.trimEnd().endsWith('</body></html>'));

  const edition = read('variants/claude-code/lesson/index.html');
  assert.ok(edition.includes('<link rel="canonical" href="https://knowledge.integ.life/physics/a/lesson/">'), 'edition canonical is the original');
  assert.ok(edition.includes('<meta name="description" content="English summary" id="metaDesc">'), 'empty description filled in place, en by html lang');
  assert.equal((edition.match(/name="description"/g) || []).length, 1);

  const app = read('demos/app/index.html');
  assert.ok(app.includes('rel="canonical"') && !app.includes('integ-sisters'), 'demo: meta yes, footer no');
  assert.ok(read('leetcode/7/index.html').includes('<meta name="description" content="LeetCode 7 Problem: Solution">'));
  const own = read('leetcode/9/index.html');
  assert.ok(own.includes('href="favicon.svg"') && !own.includes('/favicon.ico'), 'custom icon kept');
  assert.ok(!own.includes('name="description"'), 'no description invented');

  const layout = read('physics/a/lesson/layout.html');
  assert.ok(layout.includes('/favicon.svg') && !layout.includes('canonical'));
  const hidden = read('hidden/index.html');
  assert.ok(hidden.includes('/favicon.svg') && !hidden.includes('canonical') && !hidden.includes('og:'));
  assert.equal(read('redirect.html'), '<head><meta http-equiv="refresh" content="0;url=/"></head>');
  assert.equal(read('tests/fixture.html'), '<head></head>');

  const snapshot = ['index.html', 'physics/a/lesson/index.html', 'variants/claude-code/lesson/index.html'].map(read);
  inject(root);
  assert.deepEqual(['index.html', 'physics/a/lesson/index.html', 'variants/claude-code/lesson/index.html'].map(read), snapshot, 'idempotent');

  fs.writeFileSync(path.join(root, '.git'), 'gitdir: somewhere'); assert.throws(() => inject(root), /Git checkout/);
} finally { fs.rmSync(root, {recursive: true, force: true}); }
console.log('Site meta: icons, canonical/OG/Twitter, registry descriptions, edition canonicals, footer scope and idempotence passed.');
