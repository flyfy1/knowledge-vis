#!/usr/bin/env node
'use strict';
/* Opens every address in a sitemap in a browser and compares the language the page declares after its scripts
 * have run, and on English addresses the text it shows, with the language of its address. The static checks cannot see a page script that ignores the address
 * (11 English pages showed Chinese this way until 2026-12-23).
 * Needs playwright (NODE_PATH). Usage: node tests/lang-runtime.cjs [base, default https://knowledge.integ.life]
 * SINGLE lists the addresses without a counterpart in the other language: one English-only page and two that follow
 * the browser's language. */
const { chromium } = require('playwright');
const base = (process.argv[2] || 'https://knowledge.integ.life').replace(/\/$/, '');
const SINGLE = ['/biology/cells/membrane-transport/', '/atlas/galaxy.html', '/investment/atlas/'];
(async () => {
  const xml = await (await fetch(base + '/sitemap.xml')).text();
  const paths = [...new Set([...xml.matchAll(/<loc>([^<]+)/g)].map(m => new URL(m[1]).pathname))];
  if (paths.length < 100) throw new Error('only ' + paths.length + ' addresses in the sitemap');
  const browser = await chromium.launch(), todo = paths.slice(), bad = [];
  const worker = async () => {
    while (todo.length) {
      const p = todo.shift(), want = /^\/en(\/|$)/.test(p) ? 'en' : 'zh';
      if (SINGLE.includes(p)) continue;
      // a new context each time: pages store the last language they showed
      const context = await browser.newContext({ locale: want === 'en' ? 'zh-CN' : 'en-US' });
      try {
        const page = await context.newPage();
        await page.goto(base + p, { waitUntil: 'load', timeout: 30000 });
        await page.waitForTimeout(200);
        const [lang, share] = await page.evaluate(() => {
          const text = (document.querySelector('main') || document.body).innerText;
          return [document.documentElement.lang, (text.match(/[\u4e00-\u9fff]/g) || []).length / Math.max(1, text.length)];
        });
        if (!lang.toLowerCase().startsWith(want)) bad.push(p + ' declares ' + lang);
        else if (want === 'en' ? share > 0.1 : share < 0.1) bad.push(p + ' shows ' + Math.round(share * 100) + '% Chinese characters');
      } catch (e) { bad.push(p + ' ' + String(e).slice(0, 80)); }
      await context.close();
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  await browser.close();
  bad.forEach(b => console.error(b));
  console.log((bad.length ? 'FAIL: ' + bad.length + ' of ' : 'PASS: ') + paths.length + ' addresses');
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
