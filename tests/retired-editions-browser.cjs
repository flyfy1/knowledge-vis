#!/usr/bin/env node
'use strict';
// Forwarding pages of retired editions, in a real browser: every old #step goes to its step on the page now, an unknown
// step to the top, the query string stays, a slow target does not lose the anchor, and without scripts the plain
// redirect still works. With a server for a publication package or the live site it also checks the /en/ addresses.
//   EDITION_BASE_URL=http://127.0.0.1:18952/ [ENGINES=chromium,firefox,webkit] [LANGS=zh,en] [SLUGS=a,b] \
//   NODE_PATH=... node tests/retired-editions-browser.cjs
const assert = require('node:assert/strict');
const pw = require('playwright');
const { RETIRED, SAME } = require('../scripts/lib/retired-editions.cjs');
const { livePages } = require('../scripts/retire-edition.cjs');
const base = process.env.EDITION_BASE_URL.replace(/\/?$/, '/');
const list = (v, d) => (process.env[v] || d).split(',');
const pages = livePages(), slugs = list('SLUGS', Object.keys(RETIRED).join(','));

(async () => {
  let n = 0;
  for (const engine of list('ENGINES', 'chromium')) {
    const browser = await pw[engine].launch();
    for (const js of [true, false]) {
      const page = await (await browser.newContext({ javaScriptEnabled: js })).newPage();
      // Only the documents matter here; the target is slow, so a second redirect would have time to win.
      await page.route('**/*', async r => {
        const q = r.request();
        if (q.resourceType() !== 'document') return r.abort();
        if (/\/variants\//.test(q.url())) return r.continue();
        const path = new URL(q.url()).pathname;
        await new Promise(f => setTimeout(f, 150));
        return r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>target</title>' + path });
      });
      for (const lang of list('LANGS', 'zh')) for (const s of slugs) {
        const pre = lang === 'en' ? 'en/' : '', to = base + pre + pages[s].path, map = RETIRED[s];
        const cases = !js ? [['', '']] : [['', ''], ['?a=1', '?a=1'], ['#step77', map === SAME ? '#step77' : ''], ['#other', '#other'],
          ...(map === SAME ? [['#step2', '#step2']] : Object.entries(map).map(([a, b]) => ['#step' + a, '#step' + b]))];
        for (const [from, want] of cases) {
          await page.goto('about:blank');
          await page.goto(base + pre + 'variants/claude-code/' + s + '/' + from, { waitUntil: 'commit' }).catch(() => {});
          await page.waitForFunction(() => document.title === 'target', null, { timeout: 8000 }).catch(() => {});
          await page.waitForTimeout(js && from === '#step2' ? 400 : 0);
          assert.equal(page.url(), to + want, `${engine} ${js ? '' : 'no scripts '}${lang} ${s}${from}`);
          n++;
        }
      }
    }
    await browser.close();
  }
  console.log(`PASS: forwarding pages of retired editions (${n} addresses)`);
})().catch(e => { console.error(e.message); process.exit(1); });
