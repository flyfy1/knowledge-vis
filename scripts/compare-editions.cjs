#!/usr/bin/env node
'use strict';
/* Proof that moving a parallel edition to Markdown changed nothing a reader sees. It uses git, the files and a
 * browser only, never the page generator.
 *
 *   node scripts/compare-editions.cjs --base <rev> --scratch <empty dir> [--port N] <slug>...
 *
 * The old page is taken from <rev>, the new one from the working tree; everything else is served from the working
 * tree to both. An argument with a "/" is the directory of another
 * page (its tables are copy.zh.js and copy.en.js); any other is a slug under variants/claude-code/. For every page:
 *   files    index.html equal once the GENERATED comment and ?v= cache keys are removed (the no-JS view);
 *            the string tables that i18n.js defines equal key for key, in the same order
 *   browser  zh and en, each loaded in a fresh context and then switched to the other language and back:
 *            visible text, the DOM, headings with ids, links with targets, meta tags and title, readouts
 *   pixels   full-page screenshots at 1280 and 390 px, zh and en: number of differing pixels
 * Needs playwright (NODE_PATH). Exit code 1 on any difference. KEEP_SHOTS=1 leaves the new screenshots in <scratch>.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const http = require('http');
const assert = require('assert');
const { execFileSync, spawnSync } = require('child_process');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); if (i < 0) return null; return args.splice(i, 2)[1]; };
const base = opt('--base'), scratch = opt('--scratch'), port = +(opt('--port') || 19111), slugs = args;
if (!base || !scratch || !slugs.length) { console.error('usage: compare-editions.cjs --base <rev> --scratch <dir> [--port N] <slug>...'); process.exit(2); }
const root = path.resolve(__dirname, '..');
const dirOf = s => (s.includes('/') ? s.replace(/\/$/, '') : `variants/claude-code/${s}`);
const oldRoot = path.join(path.resolve(scratch), 'old-' + process.pid);
fs.mkdirSync(oldRoot, { recursive: true });
const tar = execFileSync('git', ['-C', root, 'archive', base, ...slugs.map(dirOf)], { maxBuffer: 1 << 29 });
assert.strictEqual(spawnSync('tar', ['-x', '-C', oldRoot], { input: tar }).status, 0);

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp' };
const server = http.createServer((req, res) => {
  const m = decodeURIComponent(req.url.split('?')[0]).match(/^\/(old|new)(\/.*)$/);
  const rel = m && path.normalize(m[2]).replace(/\/$/, '/index.html');
  let file = m && path.join(root, rel);
  if (m && m[1] === 'old' && fs.existsSync(path.join(oldRoot, rel))) file = path.join(oldRoot, rel);
  if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
});

const plain = html => html.replace(/<!-- GENERATED [^\n]*-->\n/, '').replace(/((?:src|href)="[^"?#]+\.(?:js|css))\?v=[^"&]*/g, '$1');
function tables(dir) {
  if (fs.existsSync(path.join(dir, 'copy.zh.js'))) {
    const sandbox = { window: {} };
    for (const l of ['zh', 'en']) vm.runInNewContext(fs.readFileSync(path.join(dir, `copy.${l}.js`), 'utf8'), sandbox);
    return JSON.parse(JSON.stringify(sandbox.window));
  }
  if (fs.existsSync(path.join(dir, 'copy.js'))) { // LeetCode lessons
    const sandbox = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.js'), 'utf8'), sandbox);
    return JSON.parse(JSON.stringify(sandbox.window));
  }
  const file = path.join(dir, 'i18n.js');
  const sandbox = { module: { exports: {} } };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox);
  const t = JSON.parse(JSON.stringify(sandbox.module.exports.STRINGS || null));
  assert(t && t.zh && t.en, file + ': no STRINGS export');
  return t;
}

// the same "random" numbers and the same clock on both sides
const STILL = lang => {
  if (!sessionStorage.getItem('cmp')) { localStorage.setItem('knowledge-lang', lang); sessionStorage.setItem('cmp', '1'); }
  let seed = 7;
  Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  Date.now = () => 1800000000000;
  performance.now = () => 1000;
};
const snapshot = () => {
  const text = e => e.innerText;
  const clone = document.documentElement.cloneNode(true);
  const walk = document.createTreeWalker(clone, NodeFilter.SHOW_COMMENT), comments = [];
  while (walk.nextNode()) comments.push(walk.currentNode);
  comments.filter(c => c.data.startsWith(' GENERATED ')).forEach(c => c.remove());
  return {
    text: document.body.innerText,
    dom: clone.outerHTML.replace(/\?v=[0-9a-f]+/g, '').split(location.origin + '/' + location.pathname.split('/')[1] + '/').join('/'),
    title: document.title,
    lang: document.documentElement.lang,
    meta: [...document.querySelectorAll('meta')].map(m => m.outerHTML),
    headings: [...document.querySelectorAll('h1,h2,h3,h4,section[id]')].map(h => `${h.tagName}#${h.id}|${h.tagName === 'SECTION' ? '' : text(h)}`),
    ids: [...document.querySelectorAll('[id]')].map(e => e.id),
    links: [...document.querySelectorAll('a')].map(a => `${a.getAttribute('href')}|${text(a)}`),
    readouts: [...document.querySelectorAll('.readout,output,[aria-live]')].map(e => `${e.id}|${text(e)}`),
    aria: [...document.querySelectorAll('[aria-label]')].map(e => e.getAttribute('aria-label')),
  };
};

(async () => {
  await new Promise((ok, no) => server.once('error', no).listen(port, '127.0.0.1', ok));
  const browser = await chromium.launch();
  const problems = [], totals = { states: 0, shots: 0, pixels: 0 };

  // some labs keep computing after load (a curve filled in bit by bit): wait until text and canvases stop changing
  async function settle(page) {
    const state = () => page.evaluate(() => document.body.innerText + [...document.querySelectorAll('canvas')].map(c => c.toDataURL()).join());
    let last = await state();
    for (let quiet = 0, n = 0; quiet < 3 && n < 300; n++) {
      await page.waitForTimeout(200);
      const now = await state();
      quiet = now === last ? quiet + 1 : 0;
      last = now;
    }
  }
  async function open(side, slug, lang, width, errors) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
    await ctx.addInitScript(STILL, lang);
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(`http://127.0.0.1:${port}/${side}/${dirOf(slug)}/`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await settle(page);
    return { ctx, page };
  }
  async function states(side, slug, lang) {
    const errors = [], { ctx, page } = await open(side, slug, lang, 1280, errors);
    const out = { loaded: await page.evaluate(snapshot) };
    for (const l of [lang === 'zh' ? 'en' : 'zh', lang]) {
      await page.click(`[data-lang="${l}"]`);
      await settle(page);
      out['switched to ' + l] = await page.evaluate(snapshot);
    }
    out.errors = errors;
    await ctx.close();
    return out;
  }
  async function shot(side, slug, lang, width) {
    const { ctx, page } = await open(side, slug, lang, width, []);
    const png = await page.screenshot({ fullPage: true, animations: 'disabled' });
    await ctx.close();
    return png;
  }
  const differ = await browser.newPage();
  const pixelDiff = (a, b) => differ.evaluate(async ([x, y]) => {
    const load = async s => createImageBitmap(await (await fetch('data:image/png;base64,' + s)).blob());
    const [p, q] = [await load(x), await load(y)];
    if (p.width !== q.width || p.height !== q.height) return `size ${p.width}x${p.height} -> ${q.width}x${q.height}`;
    const data = img => { const c = new OffscreenCanvas(img.width, img.height), g = c.getContext('2d'); g.drawImage(img, 0, 0); return g.getImageData(0, 0, img.width, img.height).data; };
    const m = data(p), n = data(q);
    let count = 0;
    for (let i = 0; i < m.length; i += 4) if (m[i] !== n[i] || m[i + 1] !== n[i + 1] || m[i + 2] !== n[i + 2]) count++;
    return count;
  }, [a.toString('base64'), b.toString('base64')]);

  for (const slug of slugs) {
    const before = problems.length;
    const rel = dirOf(slug);
    if (plain(fs.readFileSync(path.join(oldRoot, rel, 'index.html'), 'utf8')) !== plain(fs.readFileSync(path.join(root, rel, 'index.html'), 'utf8'))) problems.push(`${slug}: index.html differs`);
    try {
      const a = tables(path.join(root, rel)), b = tables(path.join(oldRoot, rel));
      assert.deepStrictEqual(a, b);
      assert.strictEqual(JSON.stringify(a), JSON.stringify(b), 'keys are in another order');
    } catch (e) { problems.push(`${slug}: string tables differ: ${e.message.slice(0, 200)}`); }
    for (const lang of ['zh', 'en']) {
      const a = await states('old', slug, lang), b = await states('new', slug, lang);
      for (const state of Object.keys(a)) {
        for (const k of state === 'errors' ? [null] : Object.keys(a[state])) {
          const x = k ? a[state][k] : a[state], y = k ? b[state][k] : b[state];
          if (JSON.stringify(x) !== JSON.stringify(y)) {
            const p = JSON.stringify(x), q = JSON.stringify(y);
            let i = 0;
            while (p[i] === q[i]) i++;
            problems.push(`${slug} ${lang} ${state} ${k || ''}: differs: ${p.slice(Math.max(0, i - 60), i + 90)} -> ${q.slice(Math.max(0, i - 60), i + 90)}`);
          }
        }
        if (state !== 'errors') totals.states++;
      }
      if (b.errors.length) problems.push(`${slug} ${lang}: script errors (old too: ${a.errors.length}): ${b.errors[0]}`);
      for (const width of [1280, 390]) {
        const p = await shot('old', slug, lang, width), q = await shot('new', slug, lang, width);
        const d = p.equals(q) ? 0 : await pixelDiff(p, q);
        totals.shots++;
        if (process.env.KEEP_SHOTS) fs.writeFileSync(path.join(scratch, `${slug.replace(/\//g, '_')}-${lang}-${width}.png`), q);
        if (d !== 0) {
          // the old page against itself tells apart a change from a page that never draws the same twice
          const self = await pixelDiff(p, await shot('old', slug, lang, width));
          totals.pixels += typeof d === 'number' ? d : 1;
          problems.push(`${slug} ${lang} ${width}px: screenshot differs (${d} pixels; old against old: ${self})`);
          fs.writeFileSync(path.join(scratch, `${slug.replace(/\//g, '_')}-${lang}-${width}-old.png`), p);
          fs.writeFileSync(path.join(scratch, `${slug.replace(/\//g, '_')}-${lang}-${width}-new.png`), q);
        }
      }
    }
    console.log(`${problems.length === before ? 'SAME' : 'DIFF'} ${slug}`);
  }
  await browser.close();
  server.close();
  fs.rmSync(oldRoot, { recursive: true, force: true });
  for (const p of problems) console.log(p);
  console.log(`${slugs.length} pages, ${totals.states} page states, ${totals.shots} screenshot pairs, ${totals.pixels} differing pixels, ${problems.length} differences`);
  process.exit(problems.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
