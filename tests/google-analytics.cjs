'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {inject} = require('../scripts/inject-google-analytics.cjs');
const code = fs.readFileSync(path.join(__dirname, '../google-analytics.js'), 'utf8');
function browser(host = 'visual.integ.life', route = '/computing/systems/example/', embedded = false, search = '?s=PRIVATE', referrer = 'PRIVATE') {
  const scripts = [];
  const window = {location: {hostname: host, search, hash: '#PRIVATE'}, dataLayer: []};
  window.self = window; window.top = embedded ? {} : window;
  const document = {currentScript: {getAttribute: () => route}, title: 'PRIVATE', referrer, createElement: () => ({}), head: {appendChild: s => scripts.push(s)}};
  const ctx = vm.createContext({window, document, URL, URLSearchParams});
  vm.runInContext(code, ctx); vm.runInContext(code, ctx);
  return {commands: window.dataLayer.map(c => Array.from(c)), scripts};
}
const production = browser();
assert.equal(production.scripts.length, 1);
assert.deepEqual(production.commands.map(c => c[0]), ['consent', 'set', 'js', 'config', 'config', 'event']);
// Also reports to the shared integ.life rollup property with the same safe settings.
assert.deepEqual(production.commands.filter(c => c[0] === 'config').map(c => c[1]), ['G-LPRZ9XLGWX', 'G-S3SWEL5RC8']);
assert.deepEqual(production.commands[4][2], production.commands[3][2]);
assert.deepEqual(Array.from(production.commands.find(c => c[1] === 'page_view')[2].send_to), ['G-LPRZ9XLGWX', 'G-S3SWEL5RC8']);
assert.equal(production.commands[0][1], 'default');
for (const key of ['ad_storage', 'ad_user_data', 'ad_personalization']) assert.equal(production.commands[0][2][key], 'denied');
assert.equal(production.commands[0][2].analytics_storage, 'granted');
const defaults = production.commands[1][1];
for (const key of ['send_page_view', 'allow_google_signals', 'allow_ad_personalization_signals', 'allow_enhanced_conversions']) assert.equal(defaults[key], false);
assert.equal(defaults.page_title, 'Integ Visual');
assert.equal(defaults.page_referrer, '');
assert.deepEqual(defaults, production.commands.find(c => c[0] === 'config')[2]);
// Simulate remote destination initialization at the js command, before local config.
// It must already see the safe global page fields and must not emit an automatic view.
let globalSettings = {}, autoViews = 0;
for (const command of production.commands) {
  if (command[0] === 'set') Object.assign(globalSettings, command[1]);
  if (command[0] === 'js') {
    if (globalSettings.send_page_view !== false) autoViews++;
    assert.equal(globalSettings.page_location, 'https://visual.integ.life/computing/systems/example/');
    assert.equal(globalSettings.allow_enhanced_conversions, false);
  }
}
assert.equal(autoViews, 0);
assert.equal(production.commands.filter(c => c[1] === 'page_view').length, 1);
assert.equal(production.commands.find(c => c[0] === 'config')[2].send_page_view, false);
assert.equal(production.commands.find(c => c[0] === 'config')[2].allow_google_signals, false);
assert.equal(production.commands.find(c => c[1] === 'page_view')[2].page_location, 'https://visual.integ.life/computing/systems/example/');
assert.ok(!JSON.stringify(production).includes('PRIVATE'));
for (const host of ['localhost', 'preview.integ.life', 'visual.integ.life.evil.example']) assert.equal(browser(host).scripts.length, 0);
assert.equal(browser('visual.integ.life', '/', true).scripts.length, 0);
assert.equal(browser('visual.integ.life', '/?secret=x').scripts.length, 0);
// Traffic-source attribution (2026-12-08): external referrer origin, utm tags kept, other parameters dropped.
const sourced = browser('visual.integ.life', '/', false, '?utm_source=sitecheck&utm_medium=test&foo=bar', 'https://www.google.com/search?q=x');
const sourcedView = sourced.commands.find(c => c[1] === 'page_view')[2];
assert.equal(sourcedView.page_referrer, 'https://www.google.com/');
assert.equal(sourcedView.page_location, 'https://visual.integ.life/?utm_source=sitecheck&utm_medium=test');
assert.ok(!JSON.stringify(sourced.commands).includes('foo'));
assert.equal(browser('visual.integ.life', '/', false, '', 'https://visual.integ.life/atlas/').commands.find(c => c[1] === 'page_view')[2].page_referrer, '');
fs.mkdirSync('/tmp/agent-tasks', {recursive: true});
const root = fs.mkdtempSync('/tmp/agent-tasks/visual-ga-test-');
try {
  fs.writeFileSync(path.join(root, 'google-analytics.js'), code);
  const pages = ['index.html', 'lesson/index.html', 'variants/claude-code/lesson/index.html', 'atlas/galaxy.html'];
  for (const file of pages) { fs.mkdirSync(path.dirname(path.join(root, file)), {recursive: true}); fs.writeFileSync(path.join(root, file), '<html><head><title>Test</title></head><body>Same</body></html>'); }
  fs.writeFileSync(path.join(root, 'redirect.html'), '<head><meta http-equiv="refresh" content="0;url=/"></head>');
  fs.mkdirSync(path.join(root, 'tests')); fs.writeFileSync(path.join(root, 'tests/fixture.html'), '<head></head>');
  const first = inject(root); assert.equal(first.count, pages.length);
  const html = fs.readFileSync(path.join(root, 'lesson/index.html'), 'utf8');
  assert.ok(html.includes('data-page="/lesson/"'));
  inject(root); assert.equal(fs.readFileSync(path.join(root, 'lesson/index.html'), 'utf8'), html);
  assert.ok(!fs.readFileSync(path.join(root, 'redirect.html'), 'utf8').includes('google-analytics'));
  assert.ok(!fs.readFileSync(path.join(root, 'tests/fixture.html'), 'utf8').includes('google-analytics'));
  fs.writeFileSync(path.join(root, '.git'), 'gitdir: somewhere'); assert.throws(() => inject(root), /Git checkout/);
} finally { fs.rmSync(root, {recursive: true, force: true}); }
console.log('GA privacy, host/frame guards, deduplication and publication coverage passed.');
