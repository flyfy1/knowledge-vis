'use strict';
// Model, binding, copy and registry tests for "What Happens When You Click Sign In".
// Run: node computing/software/how-web-login-works/tests/models.cjs
// Every prose number is re-derived here from first principles (not copied from bindings.cjs).
const path = require('path'), fs = require('fs'), vm = require('vm'), crypto = require('crypto');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');

let n = 0, fails = 0;
const check = (name, got, want) => { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${got}, expected ${want}`); } };
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info ? ': ' + info : ''}`); } };
const en = x => x.toLocaleString('en-US');

/* 1. SHA-256 and base64url against Node's own implementations */
{
  const inputs = ['', 'abc', 'a'.repeat(55), 'a'.repeat(56), 'a'.repeat(64), 'a'.repeat(1000), '登录 sign-in ✓'];
  for (let i = 0; i < 40; i++) inputs.push(crypto.randomBytes(i * 7).toString('latin1'));
  for (const s of inputs) check('sha256 ' + s.length, M.hex(M.sha256(s)), crypto.createHash('sha256').update(s, 'utf8').digest('hex'));
  for (let i = 0; i < 20; i++) { const b = crypto.randomBytes(i); check('b64url ' + i, M.b64url(new Uint8Array(b)), b.toString('base64url')); check('b64url back ' + i, Buffer.from(M.b64urlBytes(b.toString('base64url'))).toString('hex'), b.toString('hex')); }
  // RFC 7636 Appendix B: the published verifier and challenge (an external anchor, not our own output)
  check('PKCE RFC 7636 appendix B', M.pkceChallenge('dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk'), 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM');
  check('binding ch5.rfcChallenge', B['ch5.rfcChallenge'], crypto.createHash('sha256').update(B['ch5.rfcVerifier']).digest('base64url'));
}

/* 2. Cookie scope: an independent matcher written from RFC 6265 §5.1.3 / §5.1.4 and the SameSite rules */
{
  const reqs = M.COOKIE_REQUESTS;
  function sent(o, r) {
    const ss = o.sameSite === 'unset' ? 'Lax' : o.sameSite;
    if (ss === 'None' && !o.secure) return false;
    const host = o.domain === 'host' ? 'app.example.com' : 'example.com';
    const dm = o.domain === 'host' ? r.host === host : (r.host === host || r.host.slice(-host.length - 1) === '.' + host);
    if (!dm) return false;
    const pm = r.path === o.path || (r.path.indexOf(o.path) === 0 && (o.path.slice(-1) === '/' || r.path[o.path.length] === '/'));
    if (!pm) return false;
    if (o.secure && r.scheme === 'http') return false;
    if (r.ctx === 'script') return !o.httpOnly;
    if (r.ctx === 'same') return true;
    return ss === 'None' || (ss === 'Lax' && r.ctx === 'cross-get');
  }
  let combos = 0;
  for (const domain of ['host', 'parent']) for (const p of ['/', '/account']) for (const secure of [true, false]) for (const httpOnly of [true, false]) for (const sameSite of ['Strict', 'Lax', 'None', 'unset']) {
    const o = { domain, path: p, secure, httpOnly, sameSite }, S = M.cookieScope(o);
    const mine = reqs.map(r => sent(o, r));
    check('cookie ' + JSON.stringify(o), S.rows.map(r => r.sent).join(), mine.join()); combos++;
  }
  check('cookie combos tested', combos, 64);
  const tight = reqs.filter(r => sent({ domain: 'host', path: '/', secure: true, httpOnly: true, sameSite: 'Lax' }, r)).length;
  const wide = reqs.filter(r => sent({ domain: 'parent', path: '/', secure: true, httpOnly: false, sameSite: 'None' }, r)).length;
  check('binding ch2.tightSent', B['ch2.tightSent'], String(tight));
  check('binding ch2.wideSent', B['ch2.wideSent'], String(wide));
  check('binding ch2.total', B['ch2.total'], String(reqs.length));
  ok('look-alike host never matches', [true, false].every(s => !M.domainMatch('app.example.com.evil.test', 'example.com', false)));
  check('lax rows: own pages + top-level link', M.cookieScope({}).rows.filter(r => r.sent).map(r => r.id).join(), 'r1,r2,r7');
}

/* 3. Cracking cost: keyspaces and times recomputed by hand */
{
  const lower8 = Math.pow(26, 8), rand8 = Math.pow(94, 8), words4 = Math.pow(7776, 4);
  check('binding ch3.lower8Space', B['ch3.lower8Space'], en(lower8));
  check('binding ch3.lower8Bits', B['ch3.lower8Bits'], (8 * Math.log2(26)).toFixed(1));
  check('binding ch3.rand8Bits', B['ch3.rand8Bits'], (8 * Math.log2(94)).toFixed(1));
  check('binding ch3.words4Bits', B['ch3.words4Bits'], (4 * Math.log2(7776)).toFixed(1));
  check('binding ch3.lower8FastSec', B['ch3.lower8FastSec'], en(Math.round(lower8 / 2 / 1e10)));
  check('binding ch3.lower8SlowDays', B['ch3.lower8SlowDays'], en(Math.round(lower8 / 2 / 1e4 / 86400)));
  check('binding ch3.lower8SaltAllDays', B['ch3.lower8SaltAllDays'], en(Math.round(lower8 / 2 / 1e10 * 1e6 / 86400)));
  check('binding ch3.words4SlowYears', B['ch3.words4SlowYears'], en(Math.round(words4 / 2 / 1e4 / (365.25 * 86400))));
  check('binding ch3.commonSlowSec', B['ch3.commonSlowSec'], (1000 / 1e4).toFixed(1));
  check('binding ch3.fastRate / slowRate', B['ch3.fastRate'] + ' ' + B['ch3.slowRate'], '10^10 10^4');
  ok('salted fast = slow single (both x 10^6)', Math.abs(M.crackCost({ kind: 'lower8', store: 'fastSalt' }).secAll - M.crackCost({ kind: 'lower8', store: 'slowSalt' }).secOne) < 1e-6);
  ok('unsalted sweep = whole keyspace / rate', M.crackCost({ kind: 'rand8', store: 'fast' }).secAll === rand8 / 1e10);
  check('plain is instant', M.crackCost({ kind: 'rand12', store: 'plain' }).secOne, 0);
  ok('rate slider changes time 10x per step', Math.abs(M.crackCost({ kind: 'lower8', store: 'fast', logRate: 9 }).secOne / M.crackCost({ kind: 'lower8', store: 'fast', logRate: 10 }).secOne - 10) < 1e-9);
  check('humanTime zh days', M.humanTime(121 * 86400, 'zh'), '121 天');
  check('humanTime en thousand years', M.humanTime(5793 * 365.25 * 86400, 'en'), '5,793 years');
  check('humanTime zh 万年', M.humanTime(3.3e5 * 365.25 * 86400, 'zh'), '33 万年');
}

/* 4. Sign-in page assembler */
{
  const all = { passkey: true, google: true, apple: false, email: true, password: false };
  const d = M.assembleLogin({ enabled: all }, {});
  check('default buttons', d.items.map(i => i.id).join(), 'passkey,google,email');
  check('default loads GIS for One Tap', d.scripts.join(), 'google-identity');
  const nojsServer = M.assembleLogin({ enabled: all, render: 'server' }, { js: false });
  check('no JS, server-rendered: links and forms survive', nojsServer.items.map(i => i.id).join(), 'google,email');
  const nojsClient = M.assembleLogin({ enabled: all, render: 'client' }, { js: false });
  ok('no JS, client-rendered: blank page', nojsClient.blank && nojsClient.items.length === 0);
  const wv = M.assembleLogin({ enabled: all }, { webview: true });
  check('web view: Google becomes open-in-browser, no One Tap', wv.items.find(i => i.id === 'google').how + ',' + wv.oneTap, 'openbrowser,false');
  check('last used moves to the top', M.assembleLogin({ enabled: all }, { last: 'email' }).items[0].id, 'email');
  check('no WebAuthn hides passkey', M.assembleLogin({ enabled: all }, { webauthn: false }).hidden.map(h => h.why).join(), 'nowebauthn');
}

/* 5. OAuth attack matrix: recount by an independent rule table */
{
  // forged: stopped by state, else by PKCE (the code carries the attacker's challenge);
  // stolen: stopped only by PKCE; redirect: stopped only by exact matching (the attacker wrote the
  // authorize link, so the challenge is theirs and PKCE cannot help; RFC 9700 §4.1)
  const stops = { forged: d => d.state || d.pkce, stolen: d => d.pkce, redirect: d => d.exact };
  let combos = 0, wins = 0;
  for (const a of Object.keys(stops)) for (let m = 0; m < 8; m++) {
    const d = { state: !!(m & 1), pkce: !!(m & 2), exact: !!(m & 4) };
    combos++; if (!stops[a](d)) wins++;
    const r = M.oauthRun(a, d);
    check(`oauth ${a} ${m}`, r.outcome === 'blocked', stops[a](d));
  }
  check('binding ch5.combos', B['ch5.combos'], String(combos));
  check('binding ch5.wins', B['ch5.wins'], String(wins));
  check('binding ch5.steps', B['ch5.steps'], '9');
  check('forged stopped at step 6 by state', M.oauthRun('forged', {}).blockedAt + M.oauthRun('forged', {}).by, 's6state');
  check('forged without state: PKCE at step 8', M.oauthRun('forged', { state: false }).blockedAt, 's8');
  check('redirect stopped at step 3', M.oauthRun('redirect', {}).blockedAt, 's3');
  check('loose redirect matching: PKCE does not save it', M.oauthRun('redirect', { exact: false, pkce: true }).outcome, 'accountTaken');
  check('attack successes 2 + 4 + 4', wins, 10);
  check('honest run signs in', M.oauthRun('none', {}).outcome, 'login');
}

/* 6. JWT and 7. passkeys with Node's WebCrypto (async) */
(async () => {
  const subtle = crypto.webcrypto.subtle;
  const keys = { idp: await M.newKeyPair(subtle), attacker: await M.newKeyPair(subtle) };
  const want = { valid: '', editSub: 'sig', algNone: 'sig,alg', wrongAud: 'aud', expired: 'exp', otherKey: 'sig' };
  for (const k of M.JWT_KINDS) {
    const tok = await M.jwtBuild(subtle, keys, k), ev = await M.jwtEvaluate(subtle, keys.idp.publicKey, tok);
    check('jwt ' + k, ev.verdict.failed.join(), want[k]);
  }
  // cross-check: Node's own verifier agrees with ours on the valid token (ES256 = P-256 + SHA-256, raw r||s)
  {
    const tok = await M.jwtBuild(subtle, keys, 'valid'), [h, p, s] = tok.split('.');
    const pub = crypto.KeyObject.from(keys.idp.publicKey);
    ok('node verifies ES256 JWT', crypto.verify('sha256', Buffer.from(h + '.' + p), { key: pub, dsaEncoding: 'ieee-p1363' }, Buffer.from(s, 'base64url')));
  }
  check('binding ch6.checks', B['ch6.checks'], String(1 + M.jwtClaimChecks({ alg: 'ES256' }, M.JWT_BASE_PAYLOAD).length));
  check('binding ch6.leeway', B['ch6.leeway'], String(M.JWT_EXPECT.leeway));
  ok('exp leeway edge', M.jwtClaimChecks({ alg: 'ES256' }, Object.assign({}, M.JWT_BASE_PAYLOAD, { exp: M.JWT_NOW - 59 })).find(c => c.id === 'exp').ok && !M.jwtClaimChecks({ alg: 'ES256' }, Object.assign({}, M.JWT_BASE_PAYLOAD, { exp: M.JWT_NOW - 61 })).find(c => c.id === 'exp').ok);

  ok('rpId: subdomain may use parent', M.rpIdAllowed('https://app.example.com', 'example.com'));
  ok('rpId: look-alike refused', !M.rpIdAllowed('https://app-example.login-help.test', 'example.com'));
  ok('rpId: suffix trick refused', !M.rpIdAllowed('https://evilexample.com', 'example.com'));
  ok('rpId: plain http refused', !M.rpIdAllowed('http://app.example.com', 'example.com'));
  const pk = await M.newKeyPair(subtle), ch = 'c-new', old = 'c-old';
  const res = {};
  for (const sc of M.PK_SCENES) {
    const c = M.passkeyCeremony(sc, ch, old);
    if (!c.sent) { res[sc] = 'nothing'; continue; }
    const sig = await M.passkeySign(subtle, pk.privateKey, c);
    const v = await M.passkeyVerify(subtle, pk.publicKey, c, sig);
    const chk = M.passkeyServerChecks(c, ch, 6);
    res[sc] = (v && chk.every(x => x.ok)) ? 'accept' : 'reject:' + chk.filter(x => !x.ok).map(x => x.id).join('+');
  }
  check('passkey scenes', JSON.stringify(res), JSON.stringify({ normal: 'accept', phish: 'nothing', replay: 'reject:challenge+count', dbleak: 'nothing' }));
  {
    const c = M.passkeyCeremony('normal', ch, old), sig = await M.passkeySign(subtle, pk.privateKey, c);
    const c2 = Object.assign({}, c, { clientData: c.clientData.replace('app.example.com', 'app.example.org') });
    ok('passkey signature covers the origin', !(await M.passkeyVerify(subtle, pk.publicKey, c2, sig)));
  }

  /* 8. copy parity, bindings in prose, language hygiene */
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  check('copy key parity', kz.join('|') === ke.join('|'), true);
  const CJK = /[　-〿㐀-鿿＀-￯]/;
  const cjkEn = ke.filter(k => CJK.test(E[k]));
  check('no CJK in English copy', cjkEn.join(), '');
  for (const [k, v] of Object.entries(B)) {
    ok('binding used in zh: ' + k, Object.values(Z).some(s => String(s).includes(v)));
    ok('binding used in en: ' + k, Object.values(E).some(s => String(s).includes(v)));
  }
  const appSrc = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('app sets __essayReady only after async labs', /Promise\.all\(\[ch6\.ready\(\), ch8\.ready\(\)\]\)/.test(appSrc));
  ok('no CDN or remote script', !/https?:\/\/[^'"\s]*\.(js|css)/.test(appSrc));

  /* 9. REGISTRY: at most 6 concepts + frontier; ids and aliases unused elsewhere */
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('concept count <= 7', R.concepts.length <= 7);
  const taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) {
    if (c.page === R.slug) continue;
    taken.set('id:' + id, c.page);
    for (const l of ['zh', 'en']) for (const a of ((c.aliases || {})[l] || [])) taken.set(l + ':' + a.toLowerCase(), c.page);
  }
  const mine = new Set();
  for (const c of R.concepts) {
    ok('concept id free: ' + c.id, !taken.has('id:' + c.id), taken.get('id:' + c.id));
    for (const l of ['zh', 'en']) for (const a of c.aliases[l]) {
      const key = l + ':' + a.toLowerCase();
      ok(`alias free: ${a}`, !taken.has(key), taken.get(key));
      ok(`alias unique in page: ${a}`, !mine.has(key)); mine.add(key);
    }
  }

  console.log(`${n - fails}/${n} checks passed`);
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
