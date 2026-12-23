'use strict';
/* Family bar publication step (specs/family-bar.md): scripts/inject-family-bar.cjs on a fixture package, the pinned
   @integ-life/ui version, and the vendored files the bar loads. Browser check: the shell-check in the spec. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {inject, transform, FLOATING, UI} = require('../scripts/inject-family-bar.cjs');
const REPO = path.join(__dirname, '..');

// Vendored package matches the version the step and the module load.
const version = UI.match(/integ-ui-([\d.]+)\//)[1];
const pkg = JSON.parse(fs.readFileSync(path.join(REPO, UI.slice(1), 'package.json'), 'utf8'));
assert.equal(pkg.version, version, 'vendored package version');
for (const f of ['static.js', 'labels.js', 'logos.js', 'icons.js', 'styles.css']) assert.ok(fs.existsSync(path.join(REPO, UI.slice(1), f)), f);
assert.ok(fs.readFileSync(path.join(REPO, UI.slice(1), 'static.js'), 'utf8').includes("uiVersion = '" + version + "'"));
assert.ok(fs.readFileSync(path.join(REPO, 'family-bar.js'), 'utf8').includes("from '" + UI + "static.js'"), 'family-bar.js imports the vendored version');
assert.ok(fs.readFileSync(path.join(REPO, 'scripts/inject-offline.cjs'), 'utf8').includes(UI + 'static.js'), 'offline shell lists the bar modules');
for (const f of ['scripts/deploy-pi.py', '.github/workflows/pages.yml']) assert.ok(fs.readFileSync(path.join(REPO, f), 'utf8').includes('inject-family-bar.cjs'), f + ' runs the step');

// transform(): placement, attributes, idempotence, skips.
const page = '<!doctype html><html lang="zh-CN"><head><title>t</title></head><body class="x"><main>m</main></body></html>';
const zh = transform(page, 'physics/a/b/index.html');
assert.ok(/<body class="x"><!-- family-bar-el --><integ-family-bar product="knowledge" name="知识图谱" home-href="\/" locale="zh" appearance="none"><\/integ-family-bar>/.test(zh));
assert.ok(zh.includes('<script type="module" src="/family-bar.js?v=') && zh.includes(UI + 'styles.css') && zh.indexOf('<!-- family-bar -->') < zh.indexOf('</head>'));
assert.equal(transform(zh, 'physics/a/b/index.html'), zh, 'second run replaces the blocks');
const en = transform(page, 'en/physics/a/b/index.html');
assert.ok(en.includes('name="Knowledge Graph" home-href="/en/" locale="en"') && !en.includes('variant='));
for (const route of FLOATING) assert.ok(transform(page, route.slice(1) + 'index.html').includes('variant="floating"'), route);
assert.ok(!transform(page, 'atlas/index.html').includes('variant='), 'the atlas scrolls: normal bar');
assert.equal(transform(page, 'biology/x/figures/step0-1.html'), null, 'figure fragments');
assert.equal(transform(page, 'biology/x/layout.html'), null, 'layout templates');
assert.equal(transform(page.replace('<title>t</title>', '<meta http-equiv="refresh" content="0;url=/">'), 'economics/index.html'), null, 'redirects');
assert.equal(transform('<p>no head</p>', 'x.html'), null);

// inject(): walks a package, refuses a checkout, needs the runtime files.
const dir = fs.mkdtempSync(path.join(fs.mkdirSync('/tmp/agent-tasks', {recursive: true}) || '/tmp/agent-tasks', 'family-bar-test-'));
process.on('exit', () => fs.rmSync(dir, {recursive: true, force: true})); // also when an assertion below fails
const write = (rel, text) => { fs.mkdirSync(path.dirname(path.join(dir, rel)), {recursive: true}); fs.writeFileSync(path.join(dir, rel), text); };
assert.throws(() => inject(dir), /Missing family-bar\.js/);
for (const f of ['family-bar.js', 'family-bar.css', UI.slice(1) + 'static.js', UI.slice(1) + 'styles.css']) write(f, '');
write('index.html', page); write('en/index.html', page); write('a/b/figures/f.html', page); write('demos/fable-flight/index.html', page);
assert.deepEqual(inject(dir), {pages: 3, floating: 1});
assert.ok(fs.readFileSync(path.join(dir, 'en/index.html'), 'utf8').includes('home-href="/en/"'));
assert.ok(!fs.readFileSync(path.join(dir, 'a/b/figures/f.html'), 'utf8').includes('integ-family-bar'));
fs.mkdirSync(path.join(dir, '.git'));
assert.throws(() => inject(dir), /Refusing/);
console.log('Family bar: vendored @integ-life/ui ' + version + ', publication step (placement, floating, skips, idempotence) passed.');
