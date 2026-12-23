'use strict';
/* Reader accounts, "was this helpful?" (specs/reader-accounts.md "Ratings"). Local API with KAPI_RATINGS=on and
   admin@example.test as administrator. Invented users. */
const {SITE, assert, chromium, open, login, ready, sync, sent, until, overflow} = require('./reader-lib.cjs');
const SHOTS = process.env.READER_SHOTS, stamp = Date.now(), PAGE = '/physics/circuits/simple-circuits/';
const rating = (p, page = PAGE) => p.evaluate(async k => (await window.KGReader.store.ratings())[k] || null, page);
const count = p => p.evaluate(async k => (await window.KGReader.store.helpful())[k] || 0, PAGE);
const go = async (p, path = PAGE) => { await p.goto(SITE + path, {waitUntil: 'load'}); await ready(p); };

(async () => {
  const browser = await chromium.launch();
  try {
    // Signed out: nothing of it is there, and no request for it.
    const out = await open({browser}), op = await out.newPage(), asked = [];
    op.on('request', r => asked.push(r.url())); await op.goto(SITE + PAGE, {waitUntil: 'load'}); await op.waitForTimeout(800);
    assert.equal(await op.locator('kg-rate').count(), 0); assert.ok(!asked.some(u => /\/reader\//.test(u)));

    const ctx = await open({browser, viewport: {width: 320, height: 700}, hasTouch: true, isMobile: true}), p = await ctx.newPage(), who = 'rita' + stamp + '@example.test';
    await p.goto(SITE + '/', {waitUntil: 'load'}); await login(p, who);
    assert.equal(await p.locator('kg-rate').count(), 0, 'not on the home page');
    await go(p);
    const box = p.locator('kg-rate'); await box.scrollIntoViewIfNeeded();
    assert.equal(await box.locator('input').count(), 0, 'one question first');
    const before = await count(p);
    await box.locator('[data-key=v1]').tap(); await until('rated', async () => (await rating(p) || {}).value === 1);
    await box.locator('input').fill('step 2 <b>unclear</b>'); await box.locator('[data-key=send]').tap();
    await until('line', async () => (await rating(p)).text === 'step 2 <b>unclear</b>'); await sent(p);
    if (SHOTS) await p.screenshot({path: SHOTS + '/r-rated-320.png'});
    assert.ok((await overflow(p)) <= 0);
    // The English page is the same essay; without a network the choice changes and is sent later.
    await go(p, '/en' + PAGE); assert.equal(await box.locator('[data-key=v1]').getAttribute('aria-pressed'), 'true');
    assert.match(await box.locator('.rate').innerText(), /Was this helpful\?/);
    await ctx.setOffline(true); await box.locator('[data-key="v-1"]').tap(); await until('changed', async () => (await rating(p)).value === -1);
    await until('waits', async () => /waiting to be sent/.test(await box.locator('.rate').innerText())); await ctx.setOffline(false); await sent(p);

    // A second device of the same reader; taking it back.
    const c2 = await open({browser}), p2 = await c2.newPage(); await p2.goto(SITE + '/', {waitUntil: 'load'}); await login(p2, who); await go(p2);
    assert.deepEqual([(await rating(p2)).value, (await rating(p2)).text], [-1, 'step 2 <b>unclear</b>']);
    await p2.locator('kg-rate').locator('[data-key=undo]').click(); await until('back', async () => !((await rating(p2)) || {}).value); await sent(p2);
    await sync(p); assert.ok(!((await rating(p)) || {}).value);

    // Shown from three upwards; the line never reaches another reader.
    const all = [[p, ctx]];
    await p.evaluate(k => window.KGReader.store.rate(k, {value: 1, text: 'line for the admin ' + 1}), PAGE); await sent(p);
    for (const n of [2, 3]) {
      const c = await open({browser}), q = await c.newPage(); await q.goto(SITE + '/', {waitUntil: 'load'}); await login(q, 'r' + n + stamp + '@example.test'); await go(q);
      if (n === 2 && before === 0) assert.equal(await count(q), 0, 'one is not shown');
      await q.evaluate(k => window.KGReader.store.rate(k, {value: 1, text: ''}), PAGE); await sent(q); all.push([q, c]);
    }
    const last = all[2][0]; await sync(last); assert.ok((await count(last)) >= 3);
    await last.locator('kg-rate').getByText(/位读者觉得有帮助/).waitFor();
    assert.ok(!(await last.evaluate(async () => JSON.stringify([await window.KGReader.store.ratings(), await window.KGReader.store.helpful(), await window.KGReader.store.notes()]))).includes('line for the admin'));

    const ca = await open({browser}), a = await ca.newPage(); await a.goto(SITE + '/', {waitUntil: 'load'}); await login(a, 'admin@example.test');
    await a.goto(SITE + '/my-reading/', {waitUntil: 'load'}); const row = a.locator('[data-rated="' + PAGE + '"]', {hasText: 'line for the admin 1'}); await row.waitFor();
    assert.ok(!/@example/.test(await row.innerText())); assert.equal(await row.locator('b').count(), 0);
    await last.goto(SITE + '/my-reading/', {waitUntil: 'load'}); await ready(last); await last.waitForTimeout(500); assert.equal(await last.locator('[data-rated]').count(), 0, 'readers never see it');
    for (const [, c] of [...all, [0, c2], [0, ca], [0, out]]) assert.deepEqual(c.errors, []);
    console.log('Reader accounts, ratings: passed.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
