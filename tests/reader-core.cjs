'use strict';
/* Reader accounts, the parts that need no browser (specs/reader-accounts.md "Checks"). Run by deploy-pi.py. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const REPO = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(REPO, f), 'utf8');

(async () => {
  const C = await import(path.join(REPO, 'reader/core.mjs'));

  // One essay, whatever the language or the form of the address.
  for (const p of ['/a/b/', '/en/a/b/', '/a/b', '/en/a/b/index.html', '/a/b/index.html']) assert.equal(C.pageKey(p), '/a/b/', p);
  assert.equal(C.pageKey('/en/'), '/'); assert.equal(C.pageKey('/energy/x/'), '/energy/x/'); assert.equal(C.pageKey('/investment/atlas/sources.html'), '/investment/atlas/sources.html');
  assert.equal(C.pageHref('/a/', 'en'), '/en/a/'); assert.equal(C.pageHref('/a/', 'zh'), '/a/');

  // Progress never goes back, in whatever order two devices meet.
  const ten = Array.from({length: 10}, (_, i) => 's' + i);
  const one = C.mergeProgress(null, {page: '/a/', all: ten, read: ['s0', 's1', 's2'], pos: {section: 's2', frac: 0.5, lang: 'zh', at: 100}}, 100);
  const two = C.mergeProgress(null, {page: '/a/', all: ten, read: ['s2', 's9'], pos: {section: 's9', frac: 0.1, lang: 'en', at: 90}}, 90);
  assert.equal(one.pct, 30); assert.equal(two.pct, 20);
  const ab = C.mergeProgress(one, two, 200), ba = C.mergeProgress(two, one, 200);
  for (const m of [ab, ba]) { assert.deepEqual([...m.read].sort(), ['s0', 's1', 's2', 's9']); assert.equal(m.pct, 40); assert.equal(m.pos.section, 's2'); assert.equal(m.finished, 0); }
  const done = C.mergeProgress(ab, {page: '/a/', all: ten, read: ten}, 300);
  assert.equal(done.pct, 100); assert.equal(done.finished, 300);
  // The essay grows by two sections: it stays finished, and the first finish is kept.
  const grown = C.mergeProgress(done, {page: '/a/', all: [...ten, 'n1', 'n2'], read: ['n1']}, 400);
  assert.equal(grown.pct, 100); assert.equal(grown.finished, 300); assert.equal(grown.total, 12);
  assert.equal(C.mergeProgress(grown, one, 500).pct, 100);
  // The other edition of a lesson counts for the same card.
  const best = C.bySlug([{page: '/variants/claude-code/ohms-law/', pct: 100, finished: 5}, {page: '/physics/circuits/ohms-law/', pct: 40, finished: 0}]);
  assert.equal(best.size, 1); assert.equal(best.get('ohms-law').finished, 5);

  // Read = stayed long enough and its end was seen. Scrolling past, or stopping half way, is not reading.
  const tick = (s, seconds) => { let out = []; for (let i = 0; i < seconds; i++) out = C.readingTick([s], 800, 1); return out; };
  assert.deepEqual(tick({id: 'x', top: 100, bottom: 700, need: 5}, 4), []);
  assert.deepEqual(tick({id: 'x', top: 100, bottom: 700, need: 5}, 5), ['x']);
  assert.deepEqual(tick({id: 'long', top: 0, bottom: 4000, need: 5}, 60), [], 'the end was never on screen');
  assert.deepEqual(tick({id: 'edge', top: 700, bottom: 1500, need: 3}, 60), [], 'only its first lines');
  assert.deepEqual(tick({id: 'hidden', top: 100, bottom: 100, need: 3}, 60), []);
  assert.equal(C.dwellSeconds('短'), 3); assert.equal(C.dwellSeconds('字'.repeat(5000)), 20);
  assert.ok(C.dwellSeconds('word '.repeat(120)) === 10);

  // Links in comments: web addresses only, never anything that runs.
  const hrefs = s => C.linkParts(s).filter(p => p.href).map(p => p.href);
  assert.deepEqual(hrefs('见 https://a.example/x?y=1。还有 http://b.example/z).'), ['https://a.example/x?y=1', 'http://b.example/z']);
  for (const s of ['javascript:alert(1)', 'data:text/html,<script>1</script>', '<a href="x">', 'ftp://a.example', 'https://']) assert.deepEqual(hrefs(s), [], s);
  for (const s of ['a https://a.example/<b>x</b>" onclick=1', 'https://a.example', '', '一\n二']) assert.equal(C.linkParts(s).map(p => p.text).join(''), s, 'no character lost');

  // User text can only enter the page as text.
  for (const f of fs.readdirSync(path.join(REPO, 'reader'))) {
    const code = read('reader/' + f);
    assert.ok(!/innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function/.test(code), f + ' never writes HTML');
    for (const m of code.matchAll(/(?:from |import\()'([^']+)'/g)) assert.ok(/^\.\/[\w-]+\.mjs$/.test(m[1]), f + ' loads ' + m[1]);
    for (const m of code.matchAll(/import\('\.\/[\w-]+\.mjs'([^)]*)\)/g)) assert.match(m[1], /^ \+ (v|q)$/, f + ': every module is loaded with the key');
  }

  // Keys, publication and search engines.
  execFileSync('node', [path.join(REPO, 'scripts/reader-key.cjs'), '--check']);
  for (const p of ['my-reading', 'reader-privacy']) {
    const html = read(p + '/index.html');
    assert.match(html, /<meta name="robots" content="noindex">/, p);
    for (const f of ['sitemap.xml', 'llms.txt', 'registry.js']) if (fs.existsSync(path.join(REPO, f))) assert.ok(!read(f).includes(p), f + ' does not list ' + p);
  }
  // Two languages, the same strings.
  for (const f of ['ui', 'my-reading']) {
    const names = part => [...part.matchAll(/(?:^|[{,]\s*)(\w+): (?=['(\w])/gm)].map(m => m[1]).filter(k => k !== 'zh' && k !== 'en').sort();
    const [, zh, en] = read('reader/' + f + '.mjs').match(/\bzh: \{\n([\s\S]*?)\n {2,4}\},\n\s*en: \{\n([\s\S]*?)\n {2,4}\}\n/);
    assert.deepEqual(names(zh), names(en), f + ': strings in both languages');
  }
  console.log('Reader accounts core: addresses, progress, reading time, links, no HTML from users, cache keys passed.');
})().catch(e => { console.error(e); process.exit(1); });
