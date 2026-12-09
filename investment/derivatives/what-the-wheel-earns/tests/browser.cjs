'use strict';
// Browser smoke test. Needs a static server on the repo root (BASE_URL, default http://127.0.0.1:18893/), e.g.
//   python3 -m http.server 18893 --bind 127.0.0.1
// Loads the page in zh at 1280, 390 and 320 wide under reduced motion; fails on console/page errors, horizontal
// overflow, empty readouts or live sentences, untouched labs that disagree with the prose, small targets, controls
// whose children leave the control, and diagram labels that leave their SVG, overlap or render below 11 px. Drives the
// step buttons and radios and writes screenshots to SHOT_DIR.
// Run: NODE_PATH=/Users/songyy/fast/integ-life/integ-games/node_modules node investment/derivatives/what-the-wheel-earns/tests/browser.cjs
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const BASE = (process.env.BASE_URL || 'http://127.0.0.1:18893/').replace(/\/?$/, '/'), rel = 'investment/derivatives/what-the-wheel-earns/';
const shots = process.env.SHOT_DIR || '/Users/songyy/fast/knowledge-vis/.agent/investment-move/writer/shots';
let fails = 0; const fail = m => { fails++; console.error('FAIL ' + m); };
(async () => {
  fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch();
  try {
    for (const width of [1280, 390, 320]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, locale: 'zh-CN', reducedMotion: 'reduce' });
      const page = await ctx.newPage(); const errs = [];
      page.on('console', m => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
      page.on('pageerror', e => errs.push(String(e)));
      await page.addInitScript(() => { try { localStorage.setItem('knowledge-lang', 'zh'); } catch (e) {} });
      await page.goto(BASE + rel, { waitUntil: 'load' });
      await page.waitForFunction(() => window.__essayReady === true);
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (ov > 1) fail(`${width}: horizontal overflow ${ov}px`);
      const text = id => page.$eval('#' + id, e => e.textContent.trim());
      const ids = ['w1K', 'w1Say', 'w2CP', 'w2Say', 'w3K', 'w3Say', 'w4Cyc', 'w4Ev', 'w4Say', 'w5Eq', 'w5Say', 'w6Say', 'w7Say', 'w8Tot', 'w8Say', 'w9Final', 'w9Say', 'w10Dec', 'w10Say'];
      for (const id of ids) if (!(await text(id))) fail(`${width}: #${id} empty`);
      const want = { w1K: '487', w1Pl: '−143', w1Stk: '−2,000', w3K: '487', w5Eq: '98,865', w8Tot: '29.1%', w9Tot: '29.1%', w10Tv: '4.75', w2Pv: '−8.74' };
      for (const [id, v] of Object.entries(want)) { const got = await text(id); if (!got.includes(v)) fail(`${width}: #${id} should show ${v}, got ${got}`); }
      const tbl = await page.$$eval('#w6Tbl tbody tr', trs => trs.map(tr => [...tr.querySelectorAll('td')].map(td => td.textContent)));
      if (tbl[0][0] !== '29.1%' || tbl[1][0] !== '46.3%' || tbl[2][0] !== '172.1%') fail(`${width}: ch6 table ${JSON.stringify(tbl)}`);
      const t7 = await page.$$eval('#w7Tbl tbody tr', trs => trs.map(tr => [...tr.querySelectorAll('td')].map(td => td.textContent)));
      if (!t7[0][0].includes('29,117') || !t7[2][0].includes('165,594')) fail(`${width}: ch7 table ${JSON.stringify(t7)}`);
      // drive: cycle 5 to its end, the 2020 window, the floor rule, early exercise branch
      for (let i = 0; i < 4; i++) await page.click('#w4NextC');
      await page.click('#w4All');
      if (!/−3,933/.test(await text('w4Say'))) fail('ch4 cycle 5 should end at −3,933: ' + await text('w4Say'));
      await page.click('input[name=w7Win][value=crash_2020]', { force: true });
      const t7c = await page.$$eval('#w7Tbl tbody tr', trs => trs.map(tr => tr.querySelector('td').textContent));
      if (!t7c[0].includes('20,667') || !t7c[1].includes('19,494')) fail('ch7 crash window ' + JSON.stringify(t7c));
      await page.click('input[name=w7Win][value=rally_2023]', { force: true });
      if (!/没有恢复/.test(await page.$eval('#w7Tbl tbody tr td:nth-child(5)', e => e.textContent))) fail('ch7 rally: wheel should not recover');
      await page.evaluate(() => { const e = document.getElementById('w10Tau'); e.value = 3; e.dispatchEvent(new Event('input')); });
      if (!/会在除息前行权/.test(await text('w10Say'))) fail('ch10 3 days left should exercise: ' + await text('w10Say'));
      await page.click('input[name=w3Side][value=C]', { force: true });
      if (!/看涨/.test(await text('w3Say'))) fail('ch3 call branch');
      for (const id of ['ch1', 'ch4', 'ch5', 'ch6', 'ch7', 'ch10']) {
        await page.evaluate(id => document.querySelector(`#lab-${id}-model`).scrollIntoView({ block: 'center' }), id);
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(shots, `${id}-${width}.png`) });
      }
      const dgs = await page.$$eval('figure.dia', fs => fs.map(f => f.id));
      if (dgs.length < 6) fail(`${width}: only ${dgs.length} diagrams`);
      for (const dg of dgs) {
        await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), dg);
        await page.screenshot({ path: path.join(shots, `${dg}-${width}.png`) });
        const bad = await page.evaluate(id => {
          const svg = document.querySelector('#' + id + ' svg'), sb = svg.getBoundingClientRect(), o = [];
          const ts = [...svg.querySelectorAll('text')].filter(t => !t.closest('defs'));
          const bs = ts.map(t => t.getBoundingClientRect());
          ts.forEach((t, i) => {
            if (!t.textContent.trim()) o.push('empty ' + (t.dataset.i18n || i));
            const b = bs[i]; if (b.left < sb.left - 1 || b.right > sb.right + 1 || b.top < sb.top - 1 || b.bottom > sb.bottom + 1) o.push('outside ' + t.textContent);
            if (parseFloat(getComputedStyle(t).fontSize) * sb.width / svg.viewBox.baseVal.width < 10.5) o.push('small ' + t.textContent);
            for (let j = 0; j < i; j++) { const c = bs[j]; if (b.left < c.right - 1 && c.left < b.right - 1 && b.top < c.bottom - 1 && c.top < b.bottom - 1) o.push('overlap ' + t.textContent + ' / ' + ts[j].textContent); }
          });
          return o;
        }, dg);
        if (bad.length) fail(`${width}: ${dg}: ${bad.slice(0, 4).join(' | ')}`);
      }
      const small = await page.evaluate(() => [...document.querySelectorAll('.lab input, .lab button, #langToggle button')].map(e => { const r = (e.closest('label') || e).getBoundingClientRect(); return [e.id || e.value || e.tagName, Math.round(r.width), Math.round(r.height)]; }).filter(([, w, h]) => w > 0 && (h < 44 || w < 44)));
      if (small.length) fail(`${width}: small targets ${JSON.stringify(small.slice(0, 6))}`);
      const spill = await page.evaluate(() => [...document.querySelectorAll('.ctl label.rng, .read > div, .seg label')].filter(l => { const r = l.getBoundingClientRect(); return [...l.children].some(ch => { const c = ch.getBoundingClientRect(); return c.width && (c.right > r.right + 1 || c.left < r.left - 1); }); }).map(l => l.textContent.slice(0, 20)));
      if (spill.length) fail(`${width}: control children overflow ${JSON.stringify(spill.slice(0, 5))}`);
      if (errs.length) fail(`${width}: console errors ${errs.join(' | ')}`);
      await ctx.close();
    }
  } finally { await browser.close(); }
  console.log(fails ? `${fails} failure(s)` : 'browser smoke OK');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
