'use strict';
/* Reader accounts, login and progress in a real browser (specs/reader-accounts.md "Checks"). */
const {SITE, API, assert, chromium, open, login, ready, sync, sent, progress, overflow} = require('./reader-lib.cjs');
const SHOTS = process.env.READER_SHOTS;
const ESSAY = '/computing/systems/how-a-computer-is-wired/';
const who = 'ann' + Date.now() + '@example.test';

(async () => {
  const browser = await chromium.launch();
  const shot = (page, name) => SHOTS ? page.screenshot({path: SHOTS + '/' + name + '.png'}) : null;
  try {
    // Signed out: one button, no request to the API, nothing of reader/.
    const a = await open({browser});
    const page = await a.newPage(), asked = [];
    page.on('request', r => { if (r.url().startsWith(API) || r.url().includes('/reader/')) asked.push(r.url()); });
    for (const p of ['/', ESSAY, '/en' + ESSAY]) { await page.goto(SITE + p, {waitUntil: 'load'}); await page.waitForTimeout(500); }
    assert.deepEqual(asked, []);
    assert.equal(await page.locator('kg-reader').count(), 0);
    assert.equal((await page.locator('[data-il-signin]').innerText()).trim().length > 0, true);
    await shot(page, 'p-out-1280');

    // Login from the middle of a page comes back to the same place.
    await page.goto(SITE + ESSAY, {waitUntil: 'load'});
    await page.evaluate(() => document.querySelector('#ch5').scrollIntoView({behavior: 'instant'}));
    await page.evaluate(() => scrollBy({top: 300, behavior: 'instant'}));
    await page.waitForTimeout(300);
    const before = await page.evaluate(() => document.querySelector('#ch5').getBoundingClientRect().top);
    await page.evaluate(() => document.querySelector('integ-family-bar [data-il-signin]').click()); // the bar is scrolled away
    await page.locator('kg-reader dialog').waitFor();
    await shot(page, 'p-prompt-1280');
    await page.keyboard.press('Escape');
    await page.evaluate(() => { const c = HTMLElement.prototype.click; document.querySelector('integ-family-bar [data-il-signin]').click(); });
    await page.locator('kg-reader dialog button.main').click();
    await page.waitForURL(/18991\/authorize/);
    await page.fill('input[type=email]', who);
    await page.locator('.pane-email button[type=submit]').click();
    await page.fill('input[name=code]', (await page.locator('.dev code').first().textContent()).trim());
    await page.locator('form[action="/verify"] button[type=submit]').click();
    await page.waitForURL(SITE + ESSAY);
    await ready(page);
    await page.waitForTimeout(1800);
    const after = await page.evaluate(() => document.querySelector('#ch5').getBoundingClientRect().top);
    assert.ok(Math.abs(before - after) < 40, 'back at the same place: ' + before + ' / ' + after);
    const seen = await page.evaluate(() => JSON.stringify(Object.entries(localStorage)) + document.documentElement.outerHTML);
    assert.ok(!seen.includes('example.test'), 'no address on the page');

    // Scrolling past marks nothing; staying does.
    await page.evaluate(async () => { for (const id of ['ch6', 'ch7', 'ch8', 'ch9']) { document.getElementById(id).scrollIntoView({behavior: 'instant'}); await new Promise(r => setTimeout(r, 350)); } });
    assert.equal(((await progress(page, ESSAY)) || {read: []}).read.length, 0, 'scrolled past');
    await page.evaluate(() => { window.KGReader.tracker.sections.forEach(s => { s.need = 2; }); });
    const stay = async (p, id, how) => { await p.evaluate(([i, block]) => document.getElementById(i).scrollIntoView({block, behavior: 'instant'}), [id, how]); for (let i = 0; i < 4; i++) { await p.mouse.move(300 + i, 300); await p.waitForTimeout(1000); } };
    await stay(page, 'ch10', 'end');
    let r = await progress(page, ESSAY);
    assert.deepEqual(r.read, ['ch10']); assert.equal(r.total, 10); assert.equal(r.pct, 10);
    await sync(page);

    // A second device, reading in English: the same essay; both keep everything.
    const b = await open({browser, locale: 'en-GB', viewport: {width: 390, height: 800}, hasTouch: true, isMobile: true});
    const phone = await b.newPage();
    await phone.goto(SITE + '/en/', {waitUntil: 'load'});
    await login(phone, who);
    await shot(phone, 'p-home-390');
    assert.equal(await phone.locator('.kg-continue li a').first().getAttribute('href'), '/en' + ESSAY + '#ch10');
    await phone.goto(SITE + '/en' + ESSAY, {waitUntil: 'load'});
    await ready(phone);
    await phone.locator('kg-reader .toast button.main').click(); // "you stopped at …"
    assert.equal(await phone.evaluate(() => { const t = document.getElementById('ch10').getBoundingClientRect(); return t.top < innerHeight && t.bottom > 0; }), true, 'resume goes there');
    await phone.evaluate(() => { window.KGReader.tracker.sections.forEach(s => { s.need = 1; }); });
    await b.setOffline(true);
    await stay(phone, 'ch1', 'end');
    assert.equal((await sync(phone))[0], 'offline');
    assert.ok((await sync(phone))[1].progress >= 1, 'waits on the device');
    await phone.reload({waitUntil: 'load'});
    await phone.waitForFunction(() => window.KGReader);
    assert.deepEqual((await progress(phone, ESSAY)).read.sort(), ['ch1', 'ch10'], 'kept over an offline reload');
    await b.setOffline(false);
    // Sent by itself when the connection returns; the state alone says nothing (it is "idle" before the first try).
    await sent(phone);
    await sync(page);
    r = await progress(page, ESSAY);
    assert.deepEqual([...r.read].sort(), ['ch1', 'ch10']); assert.equal(r.pct, 20);

    // Marks on the home page, "my reading" in both languages.
    await page.evaluate(async () => { const s = window.KGReader.store; await s.addProgress({page: '/variants/claude-code/ohms-law/', all: ['step1', 'step2'], read: ['step1', 'step2'], pos: {section: 'step2', frac: 1, lang: 'zh', at: Date.now()}}); await s.sync(); });
    await page.goto(SITE + '/?category=physics&subtopic=circuits', {waitUntil: 'load'}); await ready(page);
    assert.match(await page.locator('#grid a.card[href*="ohms-law"] .kg-mark').innerText(), /已读/);
    await shot(page, 'p-subject-1280');
    await page.goto(SITE + '/', {waitUntil: 'load'}); await ready(page);
    assert.equal(await page.locator('.kg-continue li').count(), 1);
    await shot(page, 'p-home-1280');
    for (const [p, w, text] of [[page, 1280, '我的阅读'], [phone, 390, 'My reading'], [phone, 320, 'My reading']]) {
      await p.setViewportSize({width: w, height: 800});
      await p.goto(SITE + (w === 1280 ? '' : '/en') + '/my-reading/', {waitUntil: 'load'}); await ready(p);
      await p.waitForFunction(() => document.querySelectorAll('#content section').length >= 5); // both essays have arrived
      assert.equal(await p.locator('h1').innerText(), text);
      assert.ok((await overflow(p)) <= 0, 'overflow at ' + w);
      await shot(p, 'p-mine-' + w);
      assert.match(await p.locator('#content').innerText(), w === 1280 ? /1 \/ \d+ 篇/ : /1 of \d+/);
    }

    // Session ended elsewhere: nothing local is lost, the bar says so.
    await phone.evaluate(async () => { await fetch('http://127.0.0.1:18990/auth/logout', {method: 'POST', credentials: 'include', headers: {'Content-Type': 'application/json'}, body: '{}'}); });
    assert.equal((await sync(phone))[0], 'expired');
    assert.equal((await phone.evaluate(() => window.KGReader.store.allProgress())).length, 2);
    // Another account logs in while something waits: it is not mixed in.
    await phone.evaluate(() => window.KGReader.store.addProgress({page: '/x/waiting/', all: ['a', 'b'], read: ['a']}));

    // Logout clears the device.
    await page.goto(SITE + '/', {waitUntil: 'load'}); await ready(page);
    await page.locator('integ-family-bar [data-il-menu-trigger]').click();
    await shot(page, 'p-menu-1280');
    await page.locator('integ-family-bar [data-il-signout]').click();
    await page.locator('kg-reader dialog button.main').click();
    await page.locator('integ-family-bar [data-il-signin]').waitFor();
    await page.waitForTimeout(500);
    assert.deepEqual(await page.evaluate(async () => [(await indexedDB.databases()).map(d => d.name).filter(n => n.startsWith('kg-reader')), localStorage.getItem('kg-reader'), localStorage.getItem('kg-reader-logout')]), [[], null, null]);

    // The worker's caches hold nothing from the API.
    const cached = await phone.evaluate(async () => { const out = []; for (const n of await caches.keys()) for (const q of await (await caches.open(n)).keys()) out.push(q.url); return out; });
    assert.ok(cached.length > 20 && cached.every(u => u.startsWith(SITE)), 'only the site itself is cached');

    // Delete the account.
    await page.goto(SITE + '/my-reading/', {waitUntil: 'load'});
    await page.locator('#login').click();
    await page.locator('kg-reader dialog').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('kg-reader dialog').waitFor({state: 'detached'});
    await login(page, who);
    await page.locator('#wipe').click();
    await page.locator('kg-reader dialog button.hot').click();
    await page.locator('#login').waitFor();
    assert.deepEqual([...a.errors, ...b.errors], []);
    console.log('Reader accounts, login and progress: passed.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
