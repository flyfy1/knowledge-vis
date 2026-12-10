'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {inject} = require('../scripts/inject-google-analytics.cjs');
const code = fs.readFileSync(path.join(__dirname, '../google-analytics.js'), 'utf8');
function browser(host = 'knowledge.integ.life', route = '/computing/systems/example/', embedded = false, search = '?s=PRIVATE', referrer = 'PRIVATE', cookie = '') {
  const scripts = [];
  const window = {location: {hostname: host, search, hash: '#PRIVATE'}, dataLayer: []};
  window.self = window; window.top = embedded ? {} : window;
  const cookieWrites = [];
  const document = {currentScript: {getAttribute: k => (k === 'src' ? '/google-analytics.js?v=abc123def456' : route)}, title: 'PRIVATE', referrer, createElement: () => ({}), head: {appendChild: s => scripts.push(s)}};
  Object.defineProperty(document, 'cookie', {
    get: () => cookie,
    set: v => { cookieWrites.push(v); cookie = /^integ_internal=1;/.test(v) ? 'integ_internal=1' : (/^integ_internal=;/.test(v) ? '' : cookie); },
  });
  const ctx = vm.createContext({window, document, URL, URLSearchParams});
  vm.runInContext(code, ctx); vm.runInContext(code, ctx);
  return {commands: window.dataLayer.map(c => Array.from(c)), scripts, window, cookieWrites, cookie: () => cookie};
}
const production = browser();
assert.equal(production.scripts.length, 2);
// Second script: the family GTM loader, same cache key as google-analytics.js; started with the page_view's fields.
assert.equal(production.scripts[1].src, '/integ-gtm.js?v=abc123def456');
const started = [];
production.window.integGtm = {start: s => started.push(s)};
production.scripts[1].onload();
const productionView = production.commands.find(c => c[1] === 'page_view')[2];
assert.deepEqual(JSON.parse(JSON.stringify(started)), [{ga_id: 'G-LPRZ9XLGWX', kind: 'content', page_location: productionView.page_location, page_title: productionView.page_title, page_referrer: productionView.page_referrer}]);
// Internal visits (?internal=1 sets the family cookie; the cookie alone keeps it silent; ?internal=0 clears it).
const internalOn = browser('knowledge.integ.life', '/', false, '?internal=1');
assert.equal(internalOn.scripts.length, 0);
assert.equal(internalOn.window.dataLayer.length, 0);
assert.equal(internalOn.cookieWrites[0], 'integ_internal=1; Domain=.integ.life; Path=/; Max-Age=63072000; SameSite=Lax; Secure');
const internalCookie = browser('knowledge.integ.life', '/', false, '', '', 'other=1; integ_internal=1');
assert.equal(internalCookie.scripts.length, 0);
assert.equal(internalCookie.window.dataLayer.length, 0);
const internalOff = browser('knowledge.integ.life', '/', false, '?internal=0', '', 'integ_internal=1');
assert.equal(internalOff.cookieWrites[0], 'integ_internal=; Domain=.integ.life; Path=/; Max-Age=0; SameSite=Lax; Secure');
assert.equal(internalOff.scripts.length, 2);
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
assert.equal(defaults.page_title, 'Knowledge Graph');
assert.equal(defaults.page_referrer, '');
assert.deepEqual(defaults, production.commands.find(c => c[0] === 'config')[2]);
// Simulate remote destination initialization at the js command, before local config.
// It must already see the safe global page fields and must not emit an automatic view.
let globalSettings = {}, autoViews = 0;
for (const command of production.commands) {
  if (command[0] === 'set') Object.assign(globalSettings, command[1]);
  if (command[0] === 'js') {
    if (globalSettings.send_page_view !== false) autoViews++;
    assert.equal(globalSettings.page_location, 'https://knowledge.integ.life/computing/systems/example/');
    assert.equal(globalSettings.allow_enhanced_conversions, false);
  }
}
assert.equal(autoViews, 0);
assert.equal(production.commands.filter(c => c[1] === 'page_view').length, 1);
assert.equal(production.commands.find(c => c[0] === 'config')[2].send_page_view, false);
assert.equal(production.commands.find(c => c[0] === 'config')[2].allow_google_signals, false);
assert.equal(production.commands.find(c => c[1] === 'page_view')[2].page_location, 'https://knowledge.integ.life/computing/systems/example/');
assert.ok(!JSON.stringify({commands: production.commands, scripts: production.scripts, started}).includes('PRIVATE'));
for (const host of ['localhost', 'preview.integ.life', 'knowledge.integ.life.evil.example']) assert.equal(browser(host).scripts.length, 0);
assert.equal(browser('knowledge.integ.life', '/', true).scripts.length, 0);
assert.equal(browser('knowledge.integ.life', '/?secret=x').scripts.length, 0);
// Traffic-source attribution (2026-12-08): external referrer origin, utm tags kept, other parameters dropped.
const sourced = browser('knowledge.integ.life', '/', false, '?utm_source=sitecheck&utm_medium=test&foo=bar', 'https://www.google.com/search?q=x');
const sourcedView = sourced.commands.find(c => c[1] === 'page_view')[2];
assert.equal(sourcedView.page_referrer, 'https://www.google.com/');
assert.equal(sourcedView.page_location, 'https://knowledge.integ.life/?utm_source=sitecheck&utm_medium=test');
assert.ok(!JSON.stringify(sourced.commands).includes('foo'));
assert.equal(browser('knowledge.integ.life', '/', false, '', 'https://knowledge.integ.life/atlas/').commands.find(c => c[1] === 'page_view')[2].page_referrer, '');
fs.mkdirSync('/tmp/agent-tasks', {recursive: true});
const root = fs.mkdtempSync('/tmp/agent-tasks/visual-ga-test-');
try {
  fs.writeFileSync(path.join(root, 'google-analytics.js'), code);
  assert.throws(() => inject(root), /integ-gtm\.js/);
  fs.writeFileSync(path.join(root, 'integ-gtm.js'), fs.readFileSync(path.join(__dirname, '../integ-gtm.js')));
  const pages = ['index.html', 'lesson/index.html', 'variants/claude-code/lesson/index.html', 'atlas/galaxy.html'];
  for (const file of pages) { fs.mkdirSync(path.dirname(path.join(root, file)), {recursive: true}); fs.writeFileSync(path.join(root, file), '<html><head><title>Test</title></head><body>Same</body></html>'); }
  fs.writeFileSync(path.join(root, 'redirect.html'), '<head><meta http-equiv="refresh" content="0;url=/"></head>');
  fs.mkdirSync(path.join(root, 'tests')); fs.writeFileSync(path.join(root, 'tests/fixture.html'), '<head></head>');
  const first = inject(root); assert.equal(first.count, pages.length);
  // The cache key covers the family GTM loader too: changing only integ-gtm.js gives a new ?v=.
  const loaderPath = path.join(root, 'integ-gtm.js');
  const loaderBytes = fs.readFileSync(loaderPath);
  fs.writeFileSync(loaderPath, loaderBytes + '\n// changed');
  const changedKey = inject(root).version;
  assert.notEqual(changedKey, first.version);
  fs.writeFileSync(loaderPath, loaderBytes);
  assert.equal(inject(root).version, first.version);
  const html = fs.readFileSync(path.join(root, 'lesson/index.html'), 'utf8');
  assert.ok(html.includes('data-page="/lesson/"'));
  inject(root); assert.equal(fs.readFileSync(path.join(root, 'lesson/index.html'), 'utf8'), html);
  assert.ok(!fs.readFileSync(path.join(root, 'redirect.html'), 'utf8').includes('google-analytics'));
  assert.ok(!fs.readFileSync(path.join(root, 'tests/fixture.html'), 'utf8').includes('google-analytics'));
  fs.writeFileSync(path.join(root, '.git'), 'gitdir: somewhere'); assert.throws(() => inject(root), /Git checkout/);
} finally { fs.rmSync(root, {recursive: true, force: true}); }
console.log('GA privacy, host/frame guards, deduplication and publication coverage passed.');
