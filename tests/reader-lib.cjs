'use strict';
/* Shared by the reader-accounts browser checks. Needs a built package on READER_SITE (default 127.0.0.1:18951), the API
   (integ-life/knowledge-api) on 127.0.0.1:18990 and integ-auth in demo mode on 127.0.0.1:18991. Invented users only:
   the helper refuses to log in anywhere but on this machine. */
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const SITE = (process.env.READER_SITE || 'http://127.0.0.1:18951').replace(/\/$/, '');
const API = 'http://127.0.0.1:18990', AUTH = 'http://127.0.0.1:18991';
if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(SITE)) throw new Error('local servers only');

async function open(options = {}) {
  const {browser, engine = chromium, ...context} = options;
  const b = browser || await engine.launch();
  const ctx = await b.newContext({viewport: {width: 1280, height: 800}, locale: 'zh-CN', ...context});
  await prepare(ctx);
  return ctx;
}
async function prepare(ctx) {
  await ctx.route(/google-analytics\.com|googletagmanager\.com|cloudflareinsights\.com/, r => r.fulfill({status: 204, body: ''}));
  ctx.errors = [];
  ctx.on('page', p => { p.on('pageerror', e => ctx.errors.push(p.url() + ' ' + e.message)); });
}
async function login(page, email) {
  await page.locator('integ-family-bar [data-il-signin]').click();
  await page.locator('kg-reader dialog button.main').click();
  await page.waitForURL(AUTH + '/**');
  assert.ok(page.url().startsWith(AUTH + '/authorize'), page.url());
  // The central login still knows this browser: one button, naming the account.
  const again = page.locator('form[action="/confirm"] button[type=submit]');
  if (await again.count()) {
    assert.ok((await again.innerText()).includes(email));
    await Promise.all([page.waitForURL(SITE + '/**'), again.click()]);
    return ready(page);
  }
  await page.fill('.pane-email input[name=email], input[type=email]', email);
  await page.locator('.pane-email button[type=submit], form[action="/otp"] button').first().click();
  const code = (await page.locator('.dev code').first().textContent()).trim();
  await page.fill('input[name=code]', code);
  await Promise.all([page.waitForURL(SITE + '/**'), page.locator('form[action="/verify"] button[type=submit]').click()]);
  await ready(page);
}
const ready = page => page.waitForFunction(() => window.KGReader && window.KGReader.store.state === 'idle' && window.KGReader.store.lastSync, null, {timeout: 15000});
const sync = page => page.evaluate(async () => { const s = window.KGReader.store; await s.sync(); if (s.running) await s.running; return [s.state, await s.waiting()]; });
// Waits, without asking for a sync, until nothing on this device is waiting. (An async waitForFunction would not do:
// its promise already counts as true.)
async function sent(page, ms = 10000) {
  let w;
  for (const end = Date.now() + ms; Date.now() < end; await page.waitForTimeout(150)) {
    w = await page.evaluate(() => window.KGReader.store.waiting());
    if (!w.progress && !w.notes) return;
  }
  throw new Error('still waiting: ' + JSON.stringify(w) + ' ' + await page.evaluate(() => window.KGReader.store.state));
}
// Asks again until the answer is true. For anything asynchronous in the page.
async function until(what, ask, ms = 8000) {
  for (const end = Date.now() + ms; Date.now() < end; await new Promise(r => setTimeout(r, 100))) { const out = await ask(); if (out) return out; }
  throw new Error('waited in vain: ' + what);
}
const progress = (page, key) => page.evaluate(k => window.KGReader.store.progress(k), key);
const overflow = page => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
module.exports = {SITE, API, AUTH, assert, chromium, open, prepare, login, ready, sync, sent, until, progress, overflow};
