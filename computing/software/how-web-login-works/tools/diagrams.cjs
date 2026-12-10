#!/usr/bin/env node
'use strict';
/* Writes the static diagrams figures/dg-*.html (site-template §9a shape (b)).
   Edit the drawings here, run `node tools/diagrams.cjs`, then `node scripts/build-pages.cjs <page-dir>`.
   Do not hand-edit figures/dg-*.html. Every <text> has x, y and font-size >= 14 and no transform.
   Labels come from the content files (dg.<name>.<key>); literal text here is language-neutral only. */
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'figures');

const C = { ink: '#ebe8e0', mute: '#a3aab8', line: '#2b3242', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dim: '#3a4254', bg: '#0f1219' };
const tint = (col, a) => { const n = parseInt(col.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const FS = 14;
const r1 = x => Math.round(x * 10) / 10;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function drawing(name) {
  const parts = [], used = new Set();
  const g = {
    box(x, y, w, h, col, o = {}) { parts.push(`<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${o.rx == null ? 6 : o.rx}" fill="${o.fill || tint(col, o.a == null ? 0.14 : o.a)}" stroke="${o.nostroke ? 'none' : col}" stroke-width="${o.sw || 1.3}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`); },
    line(x1, y1, x2, y2, col = C.mute, o = {}) { if (o.arrow) used.add(col); parts.push(`<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${col}" stroke-width="${o.sw || 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.arrow ? ` marker-end="url(#ar-${name}-${col.slice(1)})"` : ''}/>`); },
    path(d, col = C.mute, o = {}) { if (o.arrow) used.add(col); parts.push(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${o.sw || 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.arrow ? ` marker-end="url(#ar-${name}-${col.slice(1)})"` : ''}/>`); },
    circle(cx, cy, r, col) { parts.push(`<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r}" fill="${tint(col, 0.2)}" stroke="${col}" stroke-width="1.3"/>`); },
    t(x, y, key, o = {}) {
      const cls = [o.c || '', o.mono ? 'mono' : ''].filter(Boolean).join(' ');
      const attrs = `x="${r1(x)}" y="${r1(y)}" font-size="${o.fs || FS}" text-anchor="${o.a || 'start'}" dominant-baseline="central"${cls ? ` class="${cls}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}`;
      parts.push(typeof key === 'object' ? `<text ${attrs}>${esc(key.raw)}</text>` : `<text ${attrs} data-i18n="dg.${name}.${key}"></text>`);
    }
  };
  g.finish = (W, H) => {
    const defs = used.size ? '<defs>' + [...used].map(col => `<marker id="ar-${name}-${col.slice(1)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker>`).join('') + '</defs>' : '';
    return `<svg viewBox="0 0 ${W} ${H}" role="img" data-i18n-aria="dg.${name}.aria">${defs}${parts.join('')}</svg>`;
  };
  return g;
}
const D = {};
function figure(name, draw) {
  const g = drawing(name), [W, H] = draw(g);
  D[name] = `<figure class="dia" id="dg-${name}" data-dg="${name}">${g.finish(W, H)}<figcaption data-i18n-html="dg.${name}.cap"></figcaption></figure>`;
}
const raw = s => ({ raw: s });

/* ── ch1: a session cookie carries the "who" across stateless requests ── */
figure('session', g => {
  g.box(14, 12, 120, 40, C.cyan); g.t(74, 32, 'browser', { a: 'middle', weight: 600 });
  g.box(226, 12, 120, 40, C.gold); g.t(286, 32, 'server', { a: 'middle', weight: 600 });
  g.line(74, 52, 74, 372, C.line, { sw: 1 }); g.line(286, 52, 286, 372, C.line, { sw: 1 });
  const rows = [
    [78, 'r', 'q1', 'q1s', C.cyan],
    [138, 'l', 'a1', 'a1s', C.gold],
    [214, 'r', 'q2', 'q2s', C.cyan],
    [290, 'l', 'a2', 'a2s', C.gold]
  ];
  for (const [y, dir, k, ks, col] of rows) {
    if (dir === 'r') g.line(78, y + 22, 282, y + 22, col, { arrow: true }); else g.line(282, y + 22, 78, y + 22, col, { arrow: true });
    g.t(180, y, k, { a: 'middle', weight: 600 });
    g.t(180, y + 40, ks, { a: 'middle', c: 'm', mono: true });
  }
  g.box(226, 344, 120, 40, C.green, { dash: '4 3' }); g.t(286, 364, 'store', { a: 'middle', c: 'n' });
  return [360, 396];
});

/* ── ch2: which hosts a cookie reaches ── */
figure('cookie', g => {
  g.box(110, 12, 140, 40, C.gold); g.t(180, 32, raw('example.com'), { a: 'middle', mono: true, weight: 600 });
  const kids = [['app.', 20, C.cyan], ['shop.', 130, C.violet], ['blog.', 240, C.violet]];
  for (const [s, x, col] of kids) {
    g.line(180, 52, x + 50, 96, C.mute);
    g.box(x, 98, 100, 40, col); g.t(x + 50, 118, raw(s + '…'), { a: 'middle', mono: true });
  }
  g.box(14, 168, 332, 56, C.cyan, { a: 0.08 });
  g.t(28, 184, 'host', { weight: 600, c: 'c' }); g.t(28, 207, 'hosts', { c: 'm' });
  g.box(14, 234, 332, 56, C.gold, { a: 0.08 });
  g.t(28, 250, 'dom', { weight: 600, c: 'g' }); g.t(28, 273, 'doms', { c: 'm' });
  g.box(14, 300, 332, 56, C.red, { a: 0.08 });
  g.t(28, 316, 'site', { weight: 600, c: 'r' }); g.t(28, 339, 'sites', { c: 'm' });
  return [360, 368];
});

/* ── ch3: salt + slow hash ── */
figure('hash', g => {
  g.box(14, 12, 150, 40, C.cyan); g.t(89, 32, 'pw', { a: 'middle' });
  g.box(196, 12, 150, 40, C.violet); g.t(271, 32, 'salt', { a: 'middle' });
  g.line(89, 52, 160, 86, C.mute, { arrow: true }); g.line(271, 52, 200, 86, C.mute, { arrow: true });
  g.box(60, 88, 240, 52, C.gold); g.t(180, 106, 'kdf', { a: 'middle', weight: 600 }); g.t(180, 126, 'kdfs', { a: 'middle', c: 'm' });
  g.line(180, 140, 180, 164, C.mute, { arrow: true });
  g.box(14, 166, 332, 64, C.green);
  g.t(28, 184, 'row', { weight: 600, c: 'n' });
  g.t(28, 210, raw('mei | 8f1c…e2 | 3b9a…71'), { mono: true, c: 'm' });
  g.t(14, 254, 'login', { weight: 600 });
  g.t(14, 278, 'logins', { c: 'm' });
  g.t(14, 302, 'never', { c: 'r' });
  return [360, 316];
});

/* ── ch4: config + capabilities -> buttons ── */
figure('assemble', g => {
  g.box(14, 12, 156, 104, C.gold); g.t(26, 30, 'cfg', { weight: 600, c: 'g' });
  g.t(26, 56, raw('google  on'), { mono: true, c: 'm' }); g.t(26, 78, raw('email   on'), { mono: true, c: 'm' }); g.t(26, 100, raw('passkey on'), { mono: true, c: 'm' });
  g.box(190, 12, 156, 104, C.cyan); g.t(202, 30, 'env', { weight: 600, c: 'c' });
  g.t(202, 56, raw('JS'), { mono: true, c: 'm' }); g.t(202, 78, raw('WebAuthn'), { mono: true, c: 'm' }); g.t(202, 100, 'envs', { c: 'm' });
  g.line(92, 116, 160, 146, C.mute, { arrow: true }); g.line(268, 116, 200, 146, C.mute, { arrow: true });
  g.box(70, 148, 220, 44, C.violet); g.t(180, 170, 'rules', { a: 'middle', weight: 600 });
  g.line(180, 192, 180, 214, C.mute, { arrow: true });
  g.box(60, 216, 240, 128, C.line, { a: 0.5 });
  const btn = [['b1', C.green], ['b2', C.cyan], ['b3', C.gold]];
  btn.forEach(([k, col], i) => { g.box(76, 228 + i * 38, 208, 30, col, { a: 0.2 }); g.t(180, 243 + i * 38, k, { a: 'middle' }); });
  return [360, 356];
});

/* ── ch5: authorization code flow, three lanes ── */
figure('oauth', g => {
  const X = [52, 180, 308];
  ['lb', 'ls', 'la'].forEach((k, i) => { g.box(X[i] - 48, 10, 96, 36, [C.cyan, C.gold, C.violet][i]); g.t(X[i], 28, k, { a: 'middle', weight: 600 }); });
  X.forEach(x => g.line(x, 46, x, 540, C.line, { sw: 1 }));
  const steps = [
    [0, 1, 'm1', C.cyan], [1, 0, 'm2', C.gold], [0, 2, 'm3', C.cyan], [2, 0, 'm4', C.violet],
    [0, 1, 'm5', C.cyan], [1, 2, 'm6', C.gold], [2, 1, 'm7', C.violet], [1, 0, 'm8', C.gold]
  ];
  let y = 70;
  steps.forEach(([a, b, k, col], i) => {
    const back = i === 5 || i === 6;
    g.t(14, y, raw(String(i + 1)), { c: 'm', mono: true });
    g.t(Math.min(X[a], X[b]) + 6, y, k, { c: back ? 'g' : '' });
    g.line(X[a] + (b > a ? 4 : -4), y + 22, X[b] + (b > a ? -4 : 4), y + 22, col, { arrow: true, dash: back ? '5 3' : '' });
    y += 58;
  });
  g.t(14, y + 8, 'back', { c: 'g' });
  return [360, y + 24];
});

/* ── ch6: a JWT and the key set that checks it ── */
figure('jwt', g => {
  const seg = [['h', C.red, 14, 96], ['p', C.violet, 114, 132], ['s', C.cyan, 250, 96]];
  for (const [k, col, x, w] of seg) { g.box(x, 12, w, 40, col); g.t(x + w / 2, 32, k, { a: 'middle', weight: 600 }); }
  g.t(108, 32, raw('.'), { a: 'middle', fs: 18 }); g.t(248, 32, raw('.'), { a: 'middle', fs: 18 });
  g.t(14, 74, 'hs', { c: 'm' }); g.t(14, 98, 'ps', { c: 'm' }); g.t(14, 122, 'ss', { c: 'm' });
  g.box(14, 146, 160, 64, C.gold); g.t(94, 166, 'jwks', { a: 'middle', weight: 600 }); g.t(94, 190, raw('kid → x, y'), { a: 'middle', mono: true, c: 'm' });
  g.box(186, 146, 160, 64, C.green); g.t(266, 166, 'verify', { a: 'middle', weight: 600 }); g.t(266, 190, 'verifys', { a: 'middle', c: 'm' });
  g.line(174, 178, 184, 178, C.mute, { arrow: true });
  g.t(14, 236, 'then', { c: 'm' });
  return [360, 252];
});

/* ── ch7: one sign-in service, several products ── */
figure('sso', g => {
  g.box(110, 12, 140, 52, C.violet); g.t(180, 30, 'auth', { a: 'middle', weight: 600 }); g.t(180, 50, 'auths', { a: 'middle', c: 'm' });
  const P = [[14, 'pa', C.cyan], [130, 'pb', C.gold], [246, 'pc', C.green]];
  for (const [x, k, col] of P) {
    g.line(x + 50, 110, 170 + (x - 130) / 6, 66, col, { arrow: true, dash: '4 3' });
    g.box(x, 112, 100, 52, col); g.t(x + 50, 130, k, { a: 'middle', weight: 600 }); g.t(x + 50, 150, raw('sid'), { a: 'middle', mono: true, c: 'm' });
  }
  g.t(14, 190, 'n1', { c: 'm' });
  g.t(14, 214, 'n2', { c: 'm' });
  g.t(14, 238, 'n3', { c: 'm' });
  return [360, 254];
});

/* ── ch8: passkey registration and sign-in ── */
figure('passkey', g => {
  g.box(14, 12, 150, 40, C.cyan); g.t(89, 32, 'dev', { a: 'middle', weight: 600 });
  g.box(196, 12, 150, 40, C.gold); g.t(271, 32, 'site', { a: 'middle', weight: 600 });
  g.t(14, 76, 'reg', { weight: 600, c: 'n' });
  g.line(164, 104, 194, 104, C.green, { arrow: true }); g.t(14, 104, 'reg1', { c: 'm' });
  g.t(14, 128, 'reg2', { c: 'm' });
  g.t(14, 164, 'sign', { weight: 600, c: 'g' });
  g.t(14, 190, 'sign1', { c: 'm' });
  g.t(14, 214, 'sign2', { c: 'm' });
  g.t(14, 238, 'sign3', { c: 'm' });
  g.box(14, 260, 332, 48, C.red, { a: 0.08 }); g.t(28, 284, 'bind', { c: 'r' });
  return [360, 320];
});

/* ── ch9: four attacks and what stops them ── */
figure('attacks', g => {
  const rows = [['a1', 'd1', C.red], ['a2', 'd2', C.gold], ['a3', 'd3', C.violet], ['a4', 'd4', C.cyan]];
  rows.forEach(([a, d, col], i) => {
    const y = 12 + i * 70;
    g.box(14, y, 332, 60, col, { a: 0.1 });
    g.t(28, y + 18, a, { weight: 600 });
    g.t(28, y + 42, d, { c: 'm' });
  });
  return [360, 12 + rows.length * 70];
});

const HEADER = '<!-- GENERATED by tools/diagrams.cjs (page.json generators); edit tools/diagrams.cjs and rerun, do not edit this file. -->\n';
for (const [name, html] of Object.entries(D)) fs.writeFileSync(path.join(OUT, `dg-${name}.html`), HEADER + html + '\n');
console.log(Object.keys(D).length + ' diagrams written');
