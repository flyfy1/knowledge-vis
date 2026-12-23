'use strict';
/* Reader accounts, other readers' notes (specs/reader-accounts.md "Checks"). The local API must run with
   KAPI_NOTES=shared and the local central login with admin@example.test as administrator. Three invented users. */
const {SITE, API, assert, chromium, open, login, ready, sync, sent, until, overflow} = require('./reader-lib.cjs');
const SHOTS = process.env.READER_SHOTS, PAGE = '/physics/circuits/ohms-law/', stamp = Date.now();
const ANNA = 'anna' + stamp + '@example.test', BEN = 'ben' + stamp + '@example.test', ADMIN = 'admin@example.test';
const shot = async (p, name) => { if (SHOTS) { await p.waitForTimeout(350); await p.screenshot({path: SHOTS + '/' + name + '.png'}); } };
const notes = p => p.evaluate(() => window.KGReader.store.notes());
// Selects the words of the n-th list item or paragraph with enough text.
const pick = async (p, i, from = 0, to = 12) => {
  await p.evaluate(([k, a, b]) => {
    const nodes = [...document.querySelectorAll('main p, main li, .step p')].filter(e => !e.closest('[aria-live],[role=status],output') && e.getClientRects().length).map(e => [...e.childNodes].find(c => c.nodeType === 3 && c.data.trim().length > 24)).filter(Boolean);
    const n = nodes[k], skip = n.data.search(/\S/), r = document.createRange();
    n.parentElement.scrollIntoView({block: 'center', behavior: 'instant'});
    r.setStart(n, skip + a); r.setEnd(n, skip + b); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }, [i, from, to]);
  await p.locator('kg-reader .tools').waitFor();
};
const go = async (p, path = PAGE) => { await p.goto(SITE + path, {waitUntil: 'load'}); await ready(p); await p.waitForFunction(() => window.KGReader.notes); await p.waitForTimeout(700); };

(async () => {
  const browser = await chromium.launch();
  try {
    const [ca, cb, cc] = [await open({browser}), await open({browser, viewport: {width: 390, height: 780}, hasTouch: true, isMobile: true}), await open({browser})];
    const [anna, ben, admin] = [await ca.newPage(), await cb.newPage(), await cc.newPage()];
    for (const [p, who] of [[anna, ANNA], [ben, BEN], [admin, ADMIN]]) { await p.goto(SITE + '/', {waitUntil: 'load'}); await login(p, who); }

    // First public comment: the page says who will see it and asks for a name; an email address is refused.
    await go(anna); await pick(anna, 0); await anna.keyboard.press('c');
    const form = anna.locator('kg-reader form.write');
    assert.match(await form.innerText(), /登录的读者都能看到/);
    await form.locator('textarea').fill('public from Anna');
    await shot(anna, 's-first-1280');
    await form.locator('#kg-name').fill(ANNA); await form.locator('button[type=submit]').click();
    await anna.locator('kg-reader .toast').first().waitFor(); assert.equal((await notes(anna)).filter(n => n.mine).length, 0);
    await form.locator('#kg-name').fill('Anna <b>'); await form.locator('button[type=submit]').click();
    await anna.locator('kg-reader .note', {hasText: 'public from Anna'}).waitFor();
    // A private one; the choice is remembered for the next.
    await anna.keyboard.press('Escape'); await pick(anna, 1); await anna.keyboard.press('c');
    await form.locator('label', {hasText: '只有我'}).click(); assert.match(await form.innerText(), /只有你自己能看到/);
    await form.locator('textarea').fill('secret of Anna'); await form.locator('button[type=submit]').click();
    await anna.locator('kg-reader .note', {hasText: 'secret of Anna'}).waitFor();
    await anna.keyboard.press('Escape'); await pick(anna, 2); await anna.keyboard.press('c');
    assert.equal(await form.locator('input[value=private]').isChecked(), true, 'the choice is remembered');
    await form.locator('label', {hasText: '登录的读者'}).click(); await form.locator('textarea').fill('second public'); await form.locator('button[type=submit]').click();
    await anna.evaluate(() => window.KGReader.store.addProgress({page: '/anna/only/', all: ['a', 'b'], read: ['a']}));
    await sent(anna);

    // Ben sees the public ones with name and time, never the private one, the progress or an email address.
    await go(ben);
    const raw = await ben.evaluate(async api => { const s = window.KGReader.store; const r = await fetch(api + '/v1/sync', {method: 'POST', credentials: 'include', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({reader: s.uid, device: 'x'.repeat(22), epoch: '', since: 0, progress: [], notes: []})}); return r.text(); }, API);
    const local = JSON.stringify([await notes(ben), await ben.evaluate(() => window.KGReader.store.allProgress())]);
    for (const text of [raw, local]) {
      assert.ok(text.includes('public from Anna'));
      for (const no of ['secret of Anna', '/anna/only/', '@example.test']) assert.ok(!text.includes(no), 'leaks ' + no);
    }
    await ben.locator('kg-reader .open').tap();
    const annas = ben.locator('kg-reader .note', {hasText: 'public from Anna'}).first();
    assert.match(await annas.locator('.meta').innerText(), /Anna <b>/); assert.equal(await annas.locator('.meta b b').count(), 0);
    assert.equal(await annas.locator('[data-key^="edit"],[data-key^="del"],[data-key^="hide"]').count(), 0);
    await shot(ben, 's-others-390');

    // Ben overlaps Anna's highlight; both stay readable and can be reached.
    await ben.locator('kg-reader [data-key=close]').tap();
    await pick(ben, 0, 6, 20); await ben.locator('kg-reader .tools button').first().tap(); // no name yet: opens the form
    await ben.locator('kg-reader #kg-name').fill('Ben'); await ben.locator('kg-reader form button[type=submit]').tap();
    await until('Ben\'s highlight', async () => (await notes(ben)).some(n => n.mine));
    const looks = await ben.evaluate(() => [...CSS.highlights.keys()].filter(k => k.startsWith('kg-')).sort());
    assert.ok(looks.includes('kg-other-1') && looks.includes('kg-mine-2'), looks.join());
    // Reply, offline, then sent.
    await cb.setOffline(true);
    await annas.locator('[data-key^="reply"]').tap(); await ben.locator('kg-reader textarea').fill('Ben answers'); await ben.locator('kg-reader form button[type=submit]').tap();
    await ben.locator('kg-reader .replies', {hasText: 'Ben answers'}).waitFor();
    assert.match(await ben.locator('kg-reader .replies').innerText(), /等待发送/);
    await cb.setOffline(false); await sent(ben);
    // Report.
    await ben.locator('kg-reader .note', {hasText: 'second public'}).locator('[data-key^="report"]').tap();
    await ben.locator('kg-reader dialog textarea').fill('does not belong here'); await ben.locator('kg-reader dialog button.main').tap();
    await ben.locator('kg-reader .toast', {hasText: '已经举报'}).waitFor();
    // The switch: everyone, only mine, off.
    await ben.locator('kg-reader .seg label', {hasText: '只看我的'}).tap(); assert.equal(await annas.count(), 0);
    await ben.locator('kg-reader .seg label', {hasText: '关闭'}).tap();
    assert.equal(await ben.evaluate(() => [...CSS.highlights.keys()].filter(k => k.startsWith('kg-')).length), 0);
    await go(ben); assert.equal(await ben.evaluate(() => [...CSS.highlights.keys()].filter(k => k.startsWith('kg-')).length), 0, 'the switch is remembered');
    await ben.locator('kg-reader .open').tap(); await ben.locator('kg-reader .seg label', {hasText: '所有人'}).tap(); await annas.waitFor();
    assert.ok((await overflow(ben)) <= 0);

    // Anna refreshes the panel and finds the reply under her note.
    await go(anna); await anna.locator('kg-reader .open').click(); await anna.locator('kg-reader [data-key=refresh]').click();
    await anna.locator('kg-reader .replies', {hasText: 'Ben answers'}).waitFor();
    await shot(anna, 's-replies-1280');

    // The admin finds the report, hides the note, and never sees the private one.
    await admin.goto(SITE + '/my-reading/', {waitUntil: 'load'}); await ready(admin);
    const rep = admin.locator('[data-report]', {hasText: 'second public'}).filter({hasText: 'does not belong here'}).last();
    await rep.waitFor(); await shot(admin, 's-reports-1280');
    assert.ok(!JSON.stringify(await notes(admin)).includes('secret of Anna'));
    await rep.locator('button.hot').click(); await rep.waitFor({state: 'detached'});
    await sync(ben); assert.ok(!(await notes(ben)).some(n => n.body === 'second public'), 'hidden from Ben');
    await sync(anna); assert.equal((await notes(anna)).find(n => n.body === 'second public').hidden, true);
    await anna.locator('kg-reader .warn', {hasText: '已被管理员隐藏'}).waitFor();
    // And shows it again from the page.
    await go(admin); await admin.locator('kg-reader .open').click();
    await admin.locator('kg-reader .note', {hasText: 'second public'}).filter({hasText: '取消隐藏'}).last().locator('[data-key^="hide"]').click();
    await until('visible again', async () => { await sync(ben); return (await notes(ben)).some(n => n.body === 'second public'); });

    // Public turned private: gone for Ben, with the reply; deleting it all: nothing of Anna is left with Ben.
    await anna.evaluate(async () => { const s = window.KGReader.store, n = (await s.notes()).find(x => x.body === 'public from Anna'); await s.editNote(n.id, {visibility: 'private'}); });
    await sent(anna); await sync(ben);
    assert.ok(!(await notes(ben)).some(n => n.body === 'public from Anna'), 'private again');
    await anna.goto(SITE + '/my-reading/', {waitUntil: 'load'}); await ready(anna);
    await anna.locator('#wipe').click(); await Promise.all([anna.waitForEvent('load'), anna.locator('kg-reader dialog button.hot').click()]);
    await sync(ben); assert.ok(!(await notes(ben)).some(n => n.author === 'Anna <b>'), 'account deleted');
    assert.deepEqual([...ca.errors, ...cb.errors, ...cc.errors], []);
    console.log('Reader accounts, shared notes: two readers and an administrator, passed.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
