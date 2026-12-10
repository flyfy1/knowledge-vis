/* Pure models for "What Happens When You Click Sign In".
   UMD: window.LoginModels in the browser, require('./models.js') in Node. No dependencies.
   Everything here is synchronous and deterministic except the small WebCrypto helpers at the end,
   which take a SubtleCrypto object as an argument so the Node tests run the same code. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LoginModels = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ── formatting ── */
  function fmt(x, d, locale) {
    if (!isFinite(x)) return '∞';
    const dec = d == null ? 0 : d;
    return Number(x).toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  /* ═════════ SHA-256 (FIPS 180-4), synchronous, for PKCE and for the toy authenticator ═════════ */
  const K256 = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  function utf8(s) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(s);
    const out = []; const e = unescape(encodeURIComponent(s));
    for (let i = 0; i < e.length; i++) out.push(e.charCodeAt(i));
    return new Uint8Array(out);
  }
  function utf8Decode(b) {
    if (typeof TextDecoder !== 'undefined') return new TextDecoder().decode(b);
    let s = ''; for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return decodeURIComponent(escape(s));
  }
  function sha256(input) {
    const msg = typeof input === 'string' ? utf8(input) : input;
    const l = msg.length, bitLenHi = Math.floor(l / 0x20000000), bitLenLo = (l * 8) >>> 0;
    const n = ((l + 9 + 63) >> 6) << 6;
    const buf = new Uint8Array(n); buf.set(msg); buf[l] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(n - 8, bitLenHi); dv.setUint32(n - 4, bitLenLo);
    const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const W = new Uint32Array(64);
    const rotr = (x, k) => (x >>> k) | (x << (32 - k));
    for (let off = 0; off < n; off += 64) {
      for (let i = 0; i < 16; i++) W[i] = dv.getUint32(off + i * 4);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K256[i] + W[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const mj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + mj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    const out = new Uint8Array(32), odv = new DataView(out.buffer);
    H.forEach((v, i) => odv.setUint32(i * 4, v));
    return out;
  }
  const hex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join('');

  /* ── base64url (RFC 4648 §5, no padding), as JWT and PKCE use it ── */
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  function b64url(input) {
    const b = typeof input === 'string' ? utf8(input) : input;
    let s = '';
    for (let i = 0; i < b.length; i += 3) {
      const n = (b[i] << 16) | ((b[i + 1] || 0) << 8) | (b[i + 2] || 0);
      s += B64[(n >> 18) & 63] + B64[(n >> 12) & 63];
      if (i + 1 < b.length) s += B64[(n >> 6) & 63];
      if (i + 2 < b.length) s += B64[n & 63];
    }
    return s;
  }
  function b64urlBytes(s) {
    if (!/^[A-Za-z0-9_-]*$/.test(s) || s.length % 4 === 1) throw new Error('bad base64url');
    const out = [];
    for (let i = 0; i < s.length; i += 4) {
      const c = [0, 1, 2, 3].map(k => (i + k < s.length ? B64.indexOf(s[i + k]) : -1));
      const n = (c[0] << 18) | (c[1] << 12) | ((c[2] < 0 ? 0 : c[2]) << 6) | (c[3] < 0 ? 0 : c[3]);
      out.push((n >> 16) & 255);
      if (c[2] >= 0) out.push((n >> 8) & 255);
      if (c[3] >= 0) out.push(n & 255);
    }
    return new Uint8Array(out);
  }
  const b64urlText = s => utf8Decode(b64urlBytes(s));

  /* PKCE (RFC 7636 §4.2): code_challenge = BASE64URL(SHA256(ASCII(code_verifier))) */
  const pkceChallenge = verifier => b64url(sha256(verifier));
  const RFC7636_VERIFIER = 'dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk';

  /* ═════════ ch2: cookie scope ═════════
     One cookie, set by https://app.example.com/account/login, tested against ten requests.
     Rules follow RFC 6265 (domain and path matching, Secure, HttpOnly) and the SameSite draft
     (RFC 6265bis): "site" = scheme + registrable domain. Cookies without SameSite are treated as Lax,
     which is Chromium's behaviour; other browsers differ (the prose says so). */
  const COOKIE_SETTER = { scheme: 'https', host: 'app.example.com', path: '/account/login', site: 'example.com' };
  const COOKIE_REQUESTS = [
    { id: 'r1', scheme: 'https', host: 'app.example.com', path: '/', ctx: 'same' },
    { id: 'r2', scheme: 'https', host: 'app.example.com', path: '/account/orders', ctx: 'same' },
    { id: 'r3', scheme: 'https', host: 'shop.example.com', path: '/', ctx: 'same' },
    { id: 'r4', scheme: 'https', host: 'blog.example.com', path: '/', ctx: 'same' },
    { id: 'r5', scheme: 'http', host: 'app.example.com', path: '/account/', ctx: 'same' },
    { id: 'r6', scheme: 'https', host: 'app.example.com.evil.test', path: '/account/', ctx: 'cross-get' },
    { id: 'r7', scheme: 'https', host: 'app.example.com', path: '/account/', ctx: 'cross-get' },
    { id: 'r8', scheme: 'https', host: 'app.example.com', path: '/account/transfer', ctx: 'cross-post' },
    { id: 'r9', scheme: 'https', host: 'app.example.com', path: '/account/avatar', ctx: 'cross-sub' },
    { id: 'r10', scheme: 'https', host: 'app.example.com', path: '/account/', ctx: 'script' }
  ];
  function domainMatch(host, cookieDomain, hostOnly) {
    if (hostOnly) return host === cookieDomain;
    return host === cookieDomain || host.endsWith('.' + cookieDomain);
  }
  function pathMatch(reqPath, cookiePath) {
    if (reqPath === cookiePath) return true;
    if (!reqPath.startsWith(cookiePath)) return false;
    return cookiePath.endsWith('/') || reqPath[cookiePath.length] === '/';
  }
  /* opts: { domain: 'host' | 'parent', path: '/' | '/account', secure, httpOnly, sameSite: 'Strict'|'Lax'|'None'|'unset' } */
  function cookieScope(opts) {
    const o = Object.assign({ domain: 'host', path: '/', secure: true, httpOnly: true, sameSite: 'Lax' }, opts || {});
    const effSameSite = o.sameSite === 'unset' ? 'Lax' : o.sameSite;
    // Chromium refuses to store SameSite=None without Secure.
    const rejected = o.sameSite === 'None' && !o.secure;
    const cDomain = o.domain === 'host' ? COOKIE_SETTER.host : COOKIE_SETTER.site;
    const rows = COOKIE_REQUESTS.map(r => {
      if (rejected) return { id: r.id, sent: false, why: 'rejected' };
      if (!domainMatch(r.host, cDomain, o.domain === 'host')) return { id: r.id, sent: false, why: 'domain' };
      if (!pathMatch(r.path, o.path)) return { id: r.id, sent: false, why: 'path' };
      if (o.secure && r.scheme !== 'https') return { id: r.id, sent: false, why: 'secure' };
      if (r.ctx === 'script') return o.httpOnly ? { id: r.id, sent: false, why: 'httponly' } : { id: r.id, sent: true, why: 'script' };
      if (r.ctx !== 'same') {
        if (effSameSite === 'Strict') return { id: r.id, sent: false, why: 'samesite' };
        if (effSameSite === 'Lax' && r.ctx !== 'cross-get') return { id: r.id, sent: false, why: 'samesite' };
      }
      return { id: r.id, sent: true, why: 'ok' };
    });
    const sent = rows.filter(r => r.sent).length;
    const scriptRead = rows.find(r => r.id === 'r10').sent;
    const csrfPost = rows.find(r => r.id === 'r8').sent;
    const siblings = ['r3', 'r4'].filter(id => rows.find(r => r.id === id).sent).length;
    return { opts: o, effSameSite, rejected, cDomain, rows, sent, total: rows.length, scriptRead, csrfPost, siblings };
  }

  /* ═════════ ch3: what a leaked password table costs the attacker ═════════
     Keyspaces are exact. Guess rates are assumptions the reader owns (log10 of guesses per second).
     Expected work for a random secret is half the keyspace; a password from a leaked list falls at its rank. */
  const PW_KINDS = {
    common: { space: 1000, listRank: true },          // somewhere in the top 1,000 of a leaked-password list
    lower8: { space: Math.pow(26, 8) },               // 8 random lowercase letters
    rand8: { space: Math.pow(94, 8) },                // 8 random printable ASCII characters
    words4: { space: Math.pow(7776, 4) },             // 4 words drawn at random from a 7,776-word list
    rand12: { space: Math.pow(94, 12) }               // 12 random printable ASCII characters
  };
  const PW_DEFAULT_RATE = { fast: 10, slow: 4 };      // log10 guesses/s: assumed, one well-equipped attacker
  /* opts: { kind, store: 'plain'|'fast'|'fastSalt'|'slowSalt', logRate, users } */
  function crackCost(opts) {
    const o = Object.assign({ kind: 'lower8', store: 'slowSalt', logRate: null, users: 1e6 }, opts || {});
    const k = PW_KINDS[o.kind];
    const slow = o.store === 'slowSalt';
    const logRate = o.logRate == null ? (slow ? PW_DEFAULT_RATE.slow : PW_DEFAULT_RATE.fast) : o.logRate;
    const rate = Math.pow(10, logRate);
    const bits = Math.log2(k.space);
    const guessesOne = k.listRank ? k.space : k.space / 2;
    if (o.store === 'plain') return { o, rate, bits, guessesOne, secOne: 0, secAll: 0, salted: false, plain: true };
    const salted = o.store !== 'fast';
    const secOne = guessesOne / rate;
    // Unsalted: each guess is hashed once and compared with every row at once (or looked up in a precomputed table).
    // Salted: every user's salt makes a separate search, so cracking all of them costs users x one.
    const secAll = salted ? secOne * o.users : k.space / rate;
    return { o, rate, logRate, bits, guessesOne, secOne, secAll, salted, plain: false };
  }
  /* seconds -> readable text. zh groups years by 万 / 亿, en by thousand / million / billion. */
  const YEAR = 365.25 * 86400;
  function humanTime(sec, lang) {
    const zh = lang === 'zh';
    const n = (x, d) => fmt(x, d, lang);
    const sig = x => (x >= 100 ? n(x, 0) : x >= 10 ? n(x, 0) : n(x, 1));
    if (sec === 0) return zh ? '立刻' : 'instantly';
    if (sec < 1) return zh ? '不到 1 秒' : 'under a second';
    if (sec < 120) return zh ? sig(sec) + ' 秒' : sig(sec) + ' seconds';
    if (sec < 7200) return zh ? sig(sec / 60) + ' 分钟' : sig(sec / 60) + ' minutes';
    if (sec < 172800) return zh ? sig(sec / 3600) + ' 小时' : sig(sec / 3600) + ' hours';
    if (sec < 2 * YEAR) return zh ? sig(sec / 86400) + ' 天' : sig(sec / 86400) + ' days';
    const y = sec / YEAR;
    if (zh) {
      if (y < 1e4) return sig(y) + ' 年';
      if (y < 1e8) return sig(y / 1e4) + ' 万年';
      if (y < 1e12) return sig(y / 1e8) + ' 亿年';
      return '超过 1 万亿年';
    }
    if (y < 1e4) return sig(y) + ' years';
    if (y < 1e6) return sig(y / 1e3) + ' thousand years';
    if (y < 1e9) return sig(y / 1e6) + ' million years';
    if (y < 1e12) return sig(y / 1e9) + ' billion years';
    return 'over a trillion years';
  }

  /* ═════════ ch4: assembling the login page ═════════
     A provider list from configuration, plus what the browser can do, yields what the user sees. */
  const PROVIDERS = ['passkey', 'google', 'apple', 'email', 'password'];
  /* cfg: { enabled: {passkey,google,apple,email,password}, oneTap, render: 'server'|'client' }
     env: { js, webauthn, autofill, webview, last: 'none'|'google'|'passkey'|'email'|'password' } */
  function assembleLogin(cfg, env) {
    const c = Object.assign({ enabled: {}, oneTap: true, render: 'server' }, cfg || {});
    const e = Object.assign({ js: true, webauthn: true, autofill: true, webview: false, last: 'none' }, env || {});
    const items = [], hidden = [], scripts = [], fetches = [];
    if (c.render === 'client') {
      fetches.push('config');
      if (!e.js) {
        // The page is an empty shell until its script runs.
        return { items: [], hidden: PROVIDERS.filter(p => c.enabled[p]).map(p => ({ id: p, why: 'nojs-shell' })), scripts, fetches: [], oneTap: false, autofill: false, blank: true };
      }
    }
    for (const id of PROVIDERS) {
      if (!c.enabled[id]) continue;
      if (id === 'passkey') {
        if (!e.js) { hidden.push({ id, why: 'nojs' }); continue; }
        if (!e.webauthn) { hidden.push({ id, why: 'nowebauthn' }); continue; }
        items.push({ id, how: 'webauthn' });
      } else if (id === 'google' || id === 'apple') {
        if (e.webview && id === 'google') { items.push({ id, how: 'openbrowser' }); continue; }
        items.push({ id, how: 'redirect' });
      } else if (id === 'email') {
        items.push({ id, how: 'form' });
      } else {
        items.push({ id, how: 'form' });
      }
    }
    if (e.last !== 'none') {
      const i = items.findIndex(x => x.id === e.last);
      if (i > 0) items.unshift(items.splice(i, 1)[0]);
      if (i >= 0) items[0].last = true;
    }
    const autofill = !!(c.enabled.passkey && e.js && e.webauthn && e.autofill && (c.enabled.password || c.enabled.email));
    const oneTap = !!(c.enabled.google && c.oneTap && e.js && !e.webview);
    if (oneTap) scripts.push('google-identity');
    return { items, hidden, scripts, fetches, oneTap, autofill, blank: false };
  }

  /* ═════════ ch5: the authorization-code flow with state, PKCE and exact redirect matching ═════════
     Nine steps. One attack at a time; each defence can be switched off. The model returns, step by step,
     what happened and where (if anywhere) the attack was stopped. Public client (no client secret). */
  const OAUTH_STEPS = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'];
  const ATTACKS = ['none', 'forged', 'stolen', 'redirect'];
  /* def: { state, pkce, exact } booleans */
  function oauthRun(attack, def) {
    const d = Object.assign({ state: true, pkce: true, exact: true }, def || {});
    const st = OAUTH_STEPS.map(id => ({ id, status: 'ok' }));
    const mark = (from, status) => { for (let i = from; i < st.length; i++) st[i].status = status; };
    let blockedAt = null, by = null, outcome = 'login';
    if (attack === 'none') {
      // honest run
    } else if (attack === 'forged') {
      // Attacker starts a login with their own account, stops at step 4, and gets the victim's browser
      // to open the callback URL carrying the attacker's code. The victim never started a login.
      st[0].status = 'skip'; st[1].status = 'skip'; st[2].status = 'skip'; st[3].status = 'attacker';
      if (d.state) { blockedAt = 's6'; by = 'state'; }
      else if (d.pkce) { blockedAt = 's8'; by = 'pkce'; }
      else outcome = 'loginAsAttacker';
    } else if (attack === 'stolen') {
      // A real login; the code leaks at step 4 (a log, a malicious app on the same device) and the
      // attacker redeems it first, at the token endpoint, without the verifier.
      st[3].status = 'leak';
      if (d.pkce) { blockedAt = 's8'; by = 'pkce'; }
      else outcome = 'accountTaken';
    } else if (attack === 'redirect') {
      // The attacker sends the victim an authorize link whose redirect_uri points at the attacker's site.
      // The attacker wrote that link, so the code_challenge in it is the attacker's own and they hold the
      // verifier: PKCE cannot help here, only exact redirect matching can (RFC 9700 §4.1).
      st[1].status = 'attacker';
      if (d.exact) { blockedAt = 's3'; by = 'exact'; }
      else { st[3].status = 'leak'; outcome = 'accountTaken'; }
    }
    if (blockedAt) {
      const i = OAUTH_STEPS.indexOf(blockedAt);
      st[i].status = 'blocked'; mark(i + 1, 'never'); outcome = 'blocked';
    } else if (outcome !== 'login') {
      st[8].status = 'bad';
    }
    return { attack, def: d, steps: st, blockedAt, by, outcome };
  }
  function oauthMatrix() {
    let combos = 0, wins = 0;
    const byAttack = {};
    for (const a of ATTACKS.slice(1)) {
      byAttack[a] = 0;
      for (let m = 0; m < 8; m++) {
        const r = oauthRun(a, { state: !!(m & 1), pkce: !!(m & 2), exact: !!(m & 4) });
        combos++; if (r.outcome !== 'blocked') { wins++; byAttack[a]++; }
      }
    }
    return { combos, wins, byAttack };
  }

  /* ═════════ ch6: ID token claims ═════════ */
  const JWT_EXPECT = { iss: 'https://accounts.example-idp.test', aud: 'app.example.com', nonce: 'n-7Qx2', leeway: 60 };
  const JWT_NOW = 1765360800; // fixed clock for the lab: 2025-12-10T10:00:00Z
  function jwtParts(token) {
    const p = String(token).split('.');
    if (p.length !== 3) return { ok: false, err: 'parts' };
    try {
      return { ok: true, header: JSON.parse(b64urlText(p[0])), payload: JSON.parse(b64urlText(p[1])), sig: p[2], signingInput: p[0] + '.' + p[1] };
    } catch (e) { return { ok: false, err: 'decode' }; }
  }
  function jwtEncodeUnsigned(header, payload) { return b64url(JSON.stringify(header)) + '.' + b64url(JSON.stringify(payload)); }
  /* checks every rule a relying party applies (OIDC Core §3.1.3.7), except the signature itself */
  function jwtClaimChecks(header, payload, expect, now) {
    const x = Object.assign({}, JWT_EXPECT, expect || {});
    const t = now == null ? JWT_NOW : now;
    return [
      { id: 'alg', ok: header.alg === 'ES256' },
      { id: 'iss', ok: payload.iss === x.iss },
      { id: 'aud', ok: payload.aud === x.aud || (Array.isArray(payload.aud) && payload.aud.includes(x.aud)) },
      { id: 'exp', ok: typeof payload.exp === 'number' && t < payload.exp + x.leeway },
      { id: 'nonce', ok: payload.nonce === x.nonce }
    ];
  }
  function jwtVerdict(sigOk, checks) {
    const failed = checks.filter(c => !c.ok).map(c => c.id);
    if (!sigOk) failed.unshift('sig');
    return { accept: failed.length === 0, failed };
  }
  const JWT_BASE_PAYLOAD = { iss: JWT_EXPECT.iss, sub: '1048576', aud: JWT_EXPECT.aud, email: 'mei@example.com', email_verified: true, nonce: JWT_EXPECT.nonce, iat: JWT_NOW - 30, exp: JWT_NOW + 3570 };
  /* tamper scenarios: what the attacker sends and with which key it is signed */
  function jwtScenario(kind) {
    const header = { alg: 'ES256', typ: 'JWT', kid: 'k1' };
    const payload = Object.assign({}, JWT_BASE_PAYLOAD);
    let signer = 'idp', resign = true;
    if (kind === 'editSub') { resign = false; }
    else if (kind === 'algNone') { header.alg = 'none'; signer = 'none'; }
    else if (kind === 'wrongAud') { payload.aud = 'other-app.example.net'; }
    else if (kind === 'expired') { payload.iat = JWT_NOW - 7200; payload.exp = JWT_NOW - 3600; }
    else if (kind === 'otherKey') { signer = 'attacker'; payload.sub = '1'; }
    return { header, payload, signer, resign, editAfter: kind === 'editSub' ? { sub: '1' } : null };
  }
  const JWT_KINDS = ['valid', 'editSub', 'algNone', 'wrongAud', 'expired', 'otherKey'];

  /* ═════════ ch8: passkeys (WebAuthn) ═════════
     The browser decides which relying-party id a page may use: the rpId must equal the page's host
     or be a registrable suffix of it, and the page must be a secure context. The authenticator only
     holds keys per rpId. The server checks challenge, origin, rpIdHash, flags and the signature. */
  const RP = { id: 'example.com', origin: 'https://app.example.com' };
  function rpIdAllowed(origin, rpId) {
    const m = /^(https?):\/\/([^/:]+)/.exec(origin);
    if (!m) return false;
    const secure = m[1] === 'https' || m[2] === 'localhost';
    const host = m[2];
    return secure && (host === rpId || host.endsWith('.' + rpId));
  }
  const PK_SCENES = ['normal', 'phish', 'replay', 'dbleak'];
  const PK_PAGES = { normal: 'https://app.example.com', phish: 'https://app-example.login-help.test', replay: 'https://app.example.com', dbleak: 'https://app.example.com' };
  /* builds what the browser and the authenticator would produce for one scene (signature added by the async helper) */
  function passkeyCeremony(scene, challenge, oldChallenge) {
    const page = PK_PAGES[scene];
    const wanted = RP.id;
    const gate = rpIdAllowed(page, wanted);
    if (scene === 'dbleak') return { scene, page, gate: true, sent: false, dbleak: true };
    if (!gate) {
      // The page may only ask for credentials of its own site; the authenticator has none for that site.
      return { scene, page, gate: false, sent: false, credentialsForPage: 0 };
    }
    const usedChallenge = scene === 'replay' ? oldChallenge : challenge;
    const clientData = JSON.stringify({ type: 'webauthn.get', challenge: usedChallenge, origin: page, crossOrigin: false });
    const authData = { rpIdHash: hex(sha256(wanted)).slice(0, 16), flags: { up: true, uv: true }, signCount: scene === 'replay' ? 6 : 7 };
    return { scene, page, gate: true, sent: true, clientData, authData };
  }
  function passkeyServerChecks(c, issuedChallenge, lastCount) {
    if (!c.sent) return [];
    const cd = JSON.parse(c.clientData);
    return [
      { id: 'type', ok: cd.type === 'webauthn.get' },
      { id: 'challenge', ok: cd.challenge === issuedChallenge },
      { id: 'origin', ok: cd.origin === RP.origin },
      { id: 'rpid', ok: c.authData.rpIdHash === hex(sha256(RP.id)).slice(0, 16) },
      { id: 'uv', ok: !!c.authData.flags.uv },
      { id: 'count', ok: c.authData.signCount > lastCount }
    ];
  }
  /* the bytes the authenticator signs: authenticatorData || SHA-256(clientDataJSON) (WebAuthn §6.3.3) */
  function passkeySignedBytes(c) {
    const ad = utf8(JSON.stringify(c.authData));
    const h = sha256(c.clientData);
    const out = new Uint8Array(ad.length + h.length); out.set(ad); out.set(h, ad.length);
    return out;
  }

  /* ═════════ async WebCrypto helpers (browser: crypto.subtle; Node: require('crypto').webcrypto.subtle) ═════════ */
  const EC = { name: 'ECDSA', namedCurve: 'P-256' };
  const SIG = { name: 'ECDSA', hash: 'SHA-256' };
  const newKeyPair = subtle => subtle.generateKey(EC, true, ['sign', 'verify']);
  async function jwtSign(subtle, privateKey, header, payload) {
    const input = jwtEncodeUnsigned(header, payload);
    if (header.alg === 'none') return input + '.';
    const sig = new Uint8Array(await subtle.sign(SIG, privateKey, utf8(input)));
    return input + '.' + b64url(sig);
  }
  async function jwtVerifySig(subtle, publicKey, token) {
    const p = jwtParts(token);
    if (!p.ok || p.header.alg !== 'ES256' || !p.sig) return false;
    try { return await subtle.verify(SIG, publicKey, b64urlBytes(p.sig), utf8(p.signingInput)); } catch (e) { return false; }
  }
  /* builds a scenario token: header.payload signed by the named key; editSub changes the payload after signing */
  async function jwtBuild(subtle, keys, kind) {
    const s = jwtScenario(kind);
    const key = s.signer === 'attacker' ? keys.attacker.privateKey : keys.idp.privateKey;
    let token = await jwtSign(subtle, key, s.header, s.payload);
    if (s.editAfter) {
      const [h, , sig] = token.split('.');
      token = h + '.' + b64url(JSON.stringify(Object.assign({}, s.payload, s.editAfter))) + '.' + sig;
    }
    return token;
  }
  async function jwtEvaluate(subtle, idpPublicKey, token) {
    const p = jwtParts(token);
    if (!p.ok) return { parts: p, sigOk: false, checks: [], verdict: { accept: false, failed: ['decode'] } };
    const sigOk = await jwtVerifySig(subtle, idpPublicKey, token);
    const checks = jwtClaimChecks(p.header, p.payload);
    return { parts: p, sigOk, checks, verdict: jwtVerdict(sigOk, checks) };
  }
  async function passkeySign(subtle, privateKey, c) { return new Uint8Array(await subtle.sign(SIG, privateKey, passkeySignedBytes(c))); }
  async function passkeyVerify(subtle, publicKey, c, sig) {
    try { return await subtle.verify(SIG, publicKey, sig, passkeySignedBytes(c)); } catch (e) { return false; }
  }

  return {
    fmt, sha256, hex, utf8, b64url, b64urlBytes, b64urlText, pkceChallenge, RFC7636_VERIFIER,
    COOKIE_SETTER, COOKIE_REQUESTS, domainMatch, pathMatch, cookieScope,
    PW_KINDS, PW_DEFAULT_RATE, crackCost, humanTime, YEAR,
    PROVIDERS, assembleLogin,
    OAUTH_STEPS, ATTACKS, oauthRun, oauthMatrix,
    JWT_EXPECT, JWT_NOW, JWT_KINDS, JWT_BASE_PAYLOAD, jwtParts, jwtEncodeUnsigned, jwtClaimChecks, jwtVerdict, jwtScenario,
    RP, rpIdAllowed, PK_SCENES, PK_PAGES, passkeyCeremony, passkeyServerChecks, passkeySignedBytes,
    newKeyPair, jwtSign, jwtVerifySig, jwtBuild, jwtEvaluate, passkeySign, passkeyVerify
  };
}));
