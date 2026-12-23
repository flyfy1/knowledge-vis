'use strict';
/* Reader accounts, highlights and comments in a real browser (specs/reader-accounts.md "Checks"). The local API must run
   with KAPI_NOTES=own. Eight varied pages at 1280, 390 and 320 px. READER_ENGINE=firefox|webkit for the other engines. */
const playwright = require('playwright');
const {SITE, assert, open, login, ready, sync, sent, until, overflow} = require('./reader-lib.cjs');
const SHOTS = process.env.READER_SHOTS, ENGINE = process.env.READER_ENGINE || 'chromium';
const PAGES = ['/computing/systems/switches-that-compute/', '/computing/ml/what-a-frontier-model-takes/', '/en/computing/systems/how-a-cpu-does-math/', '/physics/circuits/ohms-law/', '/leetcode/1127/', '/en/arts/visual/how-perspective-works/', '/health/body/what-sleep-does/', '/en/economics/money/what-sets-an-exchange-rate/'];
const who = 'bea' + Date.now() + '@example.test';
const squash = s => s.replace(/[\s\u200b-\u200d\ufeff\u00ad]+/g, '');

// Selects something of one kind and returns its text; null when the page has none.
const select = (page, kind) => page.evaluate(k => {
  const SKIP = 'button,input,select,textarea,output,svg,canvas,[aria-live],[role=status],[role=button],nav,integ-family-bar,.site-search-modal,.site-chapter-rail,footer,.kg-lang-hidden';
  const good = el => !el.closest(SKIP) && !el.querySelector(SKIP) && el.getClientRects().length && el.textContent.trim().length > 5 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('details:not([open])');
  const all = sel => [...document.querySelectorAll(sel)].filter(good);
  const texts = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), out = []; while (w.nextNode()) if (w.currentNode.data.trim()) out.push(w.currentNode); return out; };
  const range = document.createRange();
  let el;
  if (k === 'heading') { el = all('h2')[1] || all('h2,h3')[0]; if (!el) return null; range.selectNodeContents(el); }
  else if (k === 'list') { el = all('main li, li')[2]; if (!el) return null; range.selectNodeContents(el); }
  else if (k === 'table') { el = all('td')[4]; if (!el) return null; range.selectNodeContents(el); }
  else if (k === 'caption') { el = all('figcaption')[0]; if (!el) return null; range.selectNodeContents(el); }
  else if (k === 'inline') { // from the middle of plain text into the middle of an inline element
    el = all('p').find(p => { const t = texts(p); return t.length > 1 && t[0].data.trim().length > 6 && t[1].data.length > 2 && !p.querySelector('a'); }); // a press on a link follows it
    if (!el) return null;
    const t = texts(el); range.setStart(t[0], Math.floor(t[0].data.length / 2)); range.setEnd(t[1], Math.ceil(t[1].data.length / 2));
  } else { // from one paragraph into the next
    el = all('p').find(p => p.nextElementSibling && p.nextElementSibling.matches('p') && good(p.nextElementSibling) && p.textContent.length > 30 && p.nextElementSibling.textContent.length > 30);
    if (!el) return null;
    const a = texts(el), b = texts(el.nextElementSibling);
    range.setStart(a[a.length - 1], Math.floor(a[a.length - 1].data.length / 2)); range.setEnd(b[0], Math.ceil(b[0].data.length / 2));
  }
  el.scrollIntoView({block: 'center', behavior: 'instant'});
  const s = getSelection(); s.removeAllRanges(); s.addRange(range);
  return range.toString();
}, kind);
// Records every write to the page's own tree that comes from reader/ (our own element at the end of <body> is fine).
function watchWrites() {
  window.__writes = [];
  const note = (node, what) => { if (node && node.isConnected && node.getRootNode() === document && node !== document.body && !node.closest?.('kg-reader,integ-family-bar') && /\/reader\//.test(new Error().stack)) window.__writes.push(what + ' ' + node.nodeName); };
  for (const [proto, names] of [[Node.prototype, ['appendChild', 'insertBefore', 'removeChild', 'replaceChild', 'normalize']], [Element.prototype, ['append', 'prepend', 'before', 'after', 'remove', 'replaceWith', 'replaceChildren', 'insertAdjacentElement', 'insertAdjacentText']], [CharacterData.prototype, ['remove', 'replaceWith', 'before', 'after', 'replaceData', 'insertData', 'deleteData']], [Text.prototype, ['splitText']], [Range.prototype, ['surroundContents', 'insertNode', 'extractContents', 'deleteContents']]]) {
    for (const k of names) { const real = proto[k]; proto[k] = function (...a) { note(this instanceof Range ? this.startContainer : this, k); return real.apply(this, a); }; }
  }
  for (const [proto, k] of [[Node.prototype, 'textContent'], [Node.prototype, 'nodeValue'], [CharacterData.prototype, 'data'], [Element.prototype, 'innerHTML']]) {
    const d = Object.getOwnPropertyDescriptor(proto, k);
    Object.defineProperty(proto, k, {...d, set(v) { note(this, k); d.set.call(this, v); }});
  }
}
const painted = page => page.evaluate(() => {
  if (!window.KGReader.notes.native) return document.querySelector('kg-reader').shadowRoot.querySelectorAll('.boxes i').length;
  let n = 0; for (const [k, h] of CSS.highlights) if (k.startsWith('kg-')) n += h.size; return n;
});
const list = page => page.evaluate(async () => { const s = window.KGReader.store, at = window.KGReader.notes.placed(), text = window.KGReader.notes.text(); return (await s.notes()).map(n => ({...n, found: at.has(n.id) ? text.slice(at.get(n.id).start, at.get(n.id).end) : null})); });

(async () => {
  const browser = await playwright[ENGINE].launch();
  const shot = async (page, name) => SHOTS ? (await page.waitForTimeout(350), page.screenshot({path: SHOTS + '/' + name + '-' + ENGINE + '.png'})) : null;
  const phoneLike = ENGINE === 'firefox' ? {} : {isMobile: true};
  try {
    const desk = await open({browser}), page = await desk.newPage();
    await desk.addInitScript(watchWrites);
    await page.goto(SITE + '/', {waitUntil: 'load'});
    await login(page, who);
    const made = new Map(), kinds = new Set();

    for (const [i, p] of PAGES.entries()) {
      await page.goto(SITE + p, {waitUntil: 'load'}); await ready(page);
      await page.waitForFunction(() => window.KGReader.notes); await page.waitForTimeout(1200);
      for (const kind of ['heading', 'list', 'table', 'caption', 'inline', 'across']) {
        const text = await select(page, kind);
        if (text === null) continue;
        await page.locator('kg-reader .tools').waitFor({timeout: 4000}).catch(() => { throw new Error('no toolbar: ' + p + ' ' + kind + ' "' + text.slice(0, 40) + '"'); });
        const before = (await list(page)).length;
        await page.keyboard.press('h');
        await page.locator('kg-reader .tools').waitFor({state: 'detached'});
        const now = await until(p + ' ' + kind + ' painted', async () => { const all = await list(page); return all.length === before + 1 && all.filter(n => n.page === p.replace(/^\/en/, '') && n.found).sort((a, b) => b.created - a.created).find(n => !made.has(n.id)); });
        assert.equal(squash(now.sel.quote), squash(text), p + ' ' + kind);
        if (kind === 'inline') assert.equal(now.sel.quote, text.replace(/\s+/g, ' ').trim(), 'spaces between inline words stay'); assert.equal(now.found, squash(text), p + ' ' + kind + ' is painted on its words');
        assert.equal(now.visibility, 'private', 'own mode saves as private');
        made.set(now.id, squash(text)); kinds.add(kind);
      }
      assert.ok(await painted(page) > 0, p + ' painted');
      // Labs write into the page all the time; what counts is that nothing of ours does.
      assert.deepEqual(await page.evaluate(() => window.__writes), [], p + ': our code changed the page');
      if (i < 2) await shot(page, 'n-page' + i + '-1280');
    }
    assert.equal(kinds.size, 6, 'every kind of text: ' + [...kinds]);
    await sent(page);

    // Labs keep their controls: arrows move a slider, letters go into fields, no toolbar appears.
    await page.goto(SITE + '/computing/ml/what-a-frontier-model-takes/', {waitUntil: 'load'}); await ready(page); await page.waitForTimeout(800);
    const slider = page.locator('input[type=range]:visible').first();
    await slider.scrollIntoViewIfNeeded(); await slider.focus();
    const v0 = await slider.inputValue(); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
    assert.notEqual(await slider.inputValue(), v0, 'the slider moves'); await page.keyboard.press('h');
    assert.equal(await page.locator('kg-reader .tools').count(), 0);

    // A second device at 390 and 320 px: everything arrives, on the same words; comments, editing, deleting, by touch.
    const mob = await open({browser, viewport: {width: 390, height: 780}, hasTouch: true, ...phoneLike}), phone = await mob.newPage();
    await phone.goto(SITE + '/', {waitUntil: 'load'});
    await login(phone, who);
    for (const [i, p] of PAGES.entries()) {
      await phone.setViewportSize({width: i % 2 ? 320 : 390, height: 780});
      await phone.goto(SITE + p, {waitUntil: 'load'}); await ready(phone);
      await phone.waitForFunction(() => window.KGReader.notes); await phone.waitForTimeout(1500);
      const here = (await list(phone)).filter(n => n.page === p.replace(/^\/en/, ''));
      assert.ok(here.length >= 2, p + ' notes arrived');
      for (const n of here) assert.equal(n.found, made.get(n.id), p + ' attached on the second device');
      const o = await overflow(phone), shown = await phone.locator('kg-reader .open').isVisible();
      await phone.evaluate(() => { document.querySelector('kg-reader').style.display = 'none'; });
      const own = await overflow(phone); // some pages are too wide by themselves in one engine
      await phone.evaluate(() => { document.querySelector('kg-reader').style.display = ''; });
      assert.ok(shown, p + ' notes button'); assert.ok(o <= Math.max(0, own), p + ' overflow ' + o + ', without us ' + own);
    }
    await phone.setViewportSize({width: 320, height: 700});
    await phone.goto(SITE + PAGES[3], {waitUntil: 'load'}); await ready(phone); await phone.waitForTimeout(800);
    await select(phone, 'inline');
    await phone.locator('kg-reader .tools').waitFor();
    await shot(phone, 'n-tools-320');
    const box = await phone.locator('kg-reader .tools').boundingBox();
    assert.ok(box.x >= 0 && box.x + box.width <= 320 && box.y >= 0 && box.y + box.height <= 700, 'toolbar on screen');
    await phone.locator('kg-reader .tools button').nth(1).tap();
    await phone.locator('kg-reader textarea').waitFor();
    const nasty = '<img src=x onerror="window.__hit=1"><script>window.__hit=1</script> 见 https://example.test/a?b=1。 javascript:alert(1)';
    await phone.fill('kg-reader textarea', nasty);
    await shot(phone, 'n-write-320');
    await phone.locator('kg-reader button[type=submit]').tap();
    const card = phone.locator('kg-reader .note', {hasText: 'onerror'});
    await card.waitFor();
    assert.equal((await card.locator('.body').innerText()).trim(), nasty, 'shown as the very text');
    assert.equal(await card.locator('.body img, .body script').count(), 0);
    assert.deepEqual(await card.locator('.body a').evaluateAll(a => a.map(x => [x.getAttribute('href'), x.rel])), [['https://example.test/a?b=1', 'nofollow ugc noopener']]);
    assert.equal(await phone.evaluate(() => window.__hit), undefined);
    await shot(phone, 'n-panel-320');
    assert.ok((await overflow(phone)) <= 0);
    await sent(phone);

    // Back on the first device: refresh shows it; a press on the highlight opens it; the quote leads to the text.
    await page.goto(SITE + PAGES[3], {waitUntil: 'load'}); await ready(page); await page.waitForTimeout(800);
    const spot = await page.evaluate(async () => {
      const n = (await window.KGReader.store.notes()).find(x => (x.body || '').includes('onerror'));
      const top = window.KGReader.notes.rects(n.id)[0].top; scrollBy({top: top - 300, behavior: 'instant'});
      const r = window.KGReader.notes.rects(n.id)[0]; return [r.left + Math.min(8, r.width / 2), r.top + r.height / 2];
    });
    await page.mouse.click(...spot);
    await page.locator('kg-reader .panel').waitFor();
    assert.equal(await page.locator('kg-reader .note[aria-current=true]').count(), 1);
    await shot(page, 'n-panel-1280');
    // Edit with the keyboard only.
    const mineCard = page.locator('kg-reader .note', {hasText: 'onerror'});
    await mineCard.locator('[data-key^="edit"]').focus(); await page.keyboard.press('Enter');
    await page.locator('kg-reader textarea').fill('A calmer comment'); await page.keyboard.press('Control+Enter');
    await page.locator('kg-reader .note', {hasText: 'A calmer comment'}).waitFor();
    // Escape with something half written asks once; Escape in the question keeps the text; then really close.
    await page.locator('kg-reader .note', {hasText: 'A calmer comment'}).locator('[data-key^="edit"]').click();
    await page.locator('kg-reader textarea').fill('half');
    await page.keyboard.press('Escape'); await page.locator('kg-reader dialog').waitFor();
    assert.equal(await page.locator('kg-reader dialog').count(), 1);
    await page.keyboard.press('Escape'); await page.locator('kg-reader dialog').waitFor({state: 'detached'});
    assert.equal(await page.locator('kg-reader textarea').inputValue(), 'half');
    await page.locator('kg-reader textarea').fill('A calmer comment');
    await page.keyboard.press('Escape'); await page.locator('kg-reader .panel').waitFor({state: 'detached'});
    await sent(page);

    // Edited on both devices while apart: the later text stays, the other one is offered.
    await sync(phone);
    await desk.setOffline(true); await mob.setOffline(true);
    const edit = (pg, text) => pg.evaluate(async x => { const s = window.KGReader.store, n = (await s.notes()).find(y => /calmer|desk|phone/.test(y.body || '')); await s.editNote(n.id, {body: x}); }, text);
    await edit(page, 'from the desk'); await page.waitForTimeout(30); await edit(phone, 'from the phone');
    await mob.setOffline(false); await sent(phone); await desk.setOffline(false); await sent(page); await sync(phone);
    for (const pg of [page, phone]) { const n = (await list(pg)).find(x => /from the/.test(x.body || '')); assert.equal(n.body, 'from the phone'); assert.deepEqual(n.other.map(o => o.body), ['from the desk']); }

    // Offline: highlight, delete, restart the page, still there; then once on the server.
    await desk.setOffline(true);
    const count = (await list(page)).length;
    await select(page, 'list'); await page.locator('kg-reader .tools').waitFor(); await page.keyboard.press('h');
    await page.waitForTimeout(300);
    assert.equal((await list(page)).length, count + 1);
    // Firefox under Playwright does not let the service worker answer while "offline": there only the API is cut off.
    if (ENGINE === 'firefox') { await desk.route(/\/v1\//, r => r.abort()); await desk.setOffline(false); }
    await page.reload({waitUntil: 'load'}); await page.waitForFunction(() => window.KGReader && window.KGReader.notes);
    assert.equal((await list(page)).length, count + 1, 'kept over an offline restart');
    await page.locator('kg-reader .open').click();
    assert.match(await page.locator('kg-reader .panel').innerText(), /等待发送/);
    if (ENGINE === 'firefox') await desk.unroute(/\/v1\//);
    await desk.setOffline(false); await sent(page); await sync(page); await sync(phone);
    assert.equal((await list(phone)).length, count + 1, 'once on the other device');

    // Changed text: the note is listed as unattached, not put elsewhere.
    await phone.goto(SITE + PAGES[3], {waitUntil: 'load'}); await ready(phone); await phone.waitForTimeout(800);
    const victim = (await list(phone)).find(n => n.page === PAGES[3] && n.found && /from the/.test(n.body || ''));
    await phone.evaluate(q => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), hits = []; while (w.nextNode()) if (w.currentNode.data.includes(q)) hits.push(w.currentNode); hits.forEach(n => { n.data = n.data.replaceAll(q, '□□□'); }); }, victim.sel.quote.slice(-3));
    await phone.waitForTimeout(2200);
    assert.equal((await list(phone)).find(n => n.id === victim.id).found, null);
    await phone.locator('kg-reader .open').tap();
    assert.match(await phone.locator('kg-reader .scroll').innerText(), /原文改过/);

    // Printing shows neither panel nor highlight buttons.
    await page.emulateMedia({media: 'print'});
    assert.equal(await page.locator('kg-reader').evaluate(e => getComputedStyle(e).display), 'none');
    await page.emulateMedia({media: 'screen'});

    // My notes on the reading page lead back to the text.
    await page.goto(SITE + '/my-reading/', {waitUntil: 'load'}); await ready(page);
    const link = page.locator('.mynote a', {hasText: /./}).first(); await link.waitFor();
    await shot(page, 'n-mine-1280');
    await link.click(); await page.waitForFunction(() => window.KGReader && window.KGReader.notes);
    await page.locator('kg-reader .note[aria-current=true]').waitFor();
    assert.equal(new URL(page.url()).hash, '');

    // Without the Custom Highlight API: boxes, on the same words, and the text can still be pressed.
    if (ENGINE === 'chromium') {
      const old = await browser.newContext({viewport: {width: 1280, height: 800}, locale: 'zh-CN', storageState: await desk.storageState()});
      await old.addInitScript(() => { delete window.Highlight; });
      const op = await old.newPage(); await op.goto(SITE + PAGES[0], {waitUntil: 'load'}); await ready(op); await op.waitForTimeout(1200);
      assert.equal(await op.evaluate(() => window.KGReader.notes.native), false);
      assert.ok(await painted(op) > 2, 'boxes');
      const off = await op.evaluate(() => { const b = document.querySelector('kg-reader').shadowRoot.querySelector('.boxes i').getBoundingClientRect(); const el = document.elementFromPoint(b.left + 3, b.top + 3); const h = [...document.querySelectorAll('h2,li,td,figcaption,p')].filter(x => { const r = x.getBoundingClientRect(); return b.left >= r.left - 2 && b.right <= r.right + 2 && b.top >= r.top - 4 && b.bottom <= r.bottom + 6; }); return [h.length, el && el.tagName]; });
      assert.ok(off[0] > 0, 'a box lies on its text'); assert.notEqual(off[1], 'KG-READER');
      await shot(op, 'n-boxes-1280'); await old.close();
    }
    // WebKit words a request that was cancelled by leaving the page as an access error.
    const cancelled = e => ENGINE === 'webkit' && /\/v1\/sync due to access control checks/.test(e);
    assert.deepEqual([...desk.errors, ...mob.errors].filter(e => !cancelled(e)), []);
    console.log('Reader accounts, notes (' + ENGINE + '): ' + made.size + ' highlights on ' + PAGES.length + ' pages, passed.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
