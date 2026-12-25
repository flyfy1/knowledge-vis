'use strict';
// A string that the page sets through textContent (data-i18n) must hold no markup:
// readers would see "<a href=..." or "<sub>" as text. Use data-i18n-html, or drop "i18n=text" in the Markdown.
const fs = require('node:fs'), path = require('node:path'), root = path.resolve(__dirname, '..');
const dirs = d => fs.readdirSync(d, { withFileTypes: true }).filter(e => e.isDirectory() && !/^(\.|node_modules$|variants$)/.test(e.name)).map(e => path.join(d, e.name));
const RAW = [/\[\[[a-z0-9-]+(#[a-z0-9-]+)?\|/, /<(a|b|strong|em|i|sub|sup|code|br)\b[^>]*>/, /\*\*[^*]+\*\*/], bad = []; let pages = 0;
for (const c of dirs(root)) for (const s of dirs(c)) for (const d of dirs(s)) {
  if (!['index.html', 'content.en.md', 'content.zh.md'].every(f => fs.existsSync(path.join(d, f)))) continue;
  pages++; const html = fs.readFileSync(path.join(d, 'index.html'), 'utf8'), keys = new Set([...html.matchAll(/\bdata-i18n="([^"]+)"/g)].map(m => m[1]));
  // one key for a paragraph and for a control: the slider would be labelled with the whole paragraph
  const tags = {}; for (const m of html.matchAll(/<(\w+)[^>]*?data-i18n(?:-html)?="([^"]+)"/g)) (tags[m[2]] ??= []).push(m[1]);
  for (const k in tags) if (tags[k].includes('p') && tags[k].some(x => /^(span|button|option|label)$/.test(x))) bad.push(`${path.relative(root, d)} ${k}: used for ${tags[k].join(' and ')}`);
  for (const l of ['en', 'zh']) for (const line of fs.readFileSync(path.join(d, `content.${l}.md`), 'utf8').split('\n')) {
    const k = (line.match(/\{#([\w.-]+)[^}]*\}\s*$/) || line.match(/^([\w.-]+): /) || [])[1];
    // the build turns only [[slug|text]] into a link; [text](https://...) reaches the reader as it is
    if (/\]\(https?:\/\//.test(line)) bad.push(`${path.relative(root, d)} ${l}: Markdown link, write <a href="..." rel="noopener">: ${line.slice(0, 90)}`);
    if (k && keys.has(k) && RAW.some(r => r.test(line))) bad.push(`${path.relative(root, d)} ${l} ${k}: ${line.slice(0, 90)}`);
  }
}
// Bold with a star inside (**a *b* c**) is not turned into <strong>: the reader sees the stars. Checked in the built text; code may hold ** (void **p).
for (const c of dirs(root)) for (const s of dirs(c)) for (const d of dirs(s)) for (const l of ['en', 'zh']) {
  const f = path.join(d, `copy.${l}.js`); if (!fs.existsSync(f) || !fs.existsSync(path.join(d, 'index.html'))) continue;
  const html = fs.readFileSync(path.join(d, 'index.html'), 'utf8'), ctx = { window: {} }; require('node:vm').runInNewContext(fs.readFileSync(f, 'utf8'), ctx);
  for (const [k, v] of Object.entries((ctx.window.ESSAY_COPY || {})[l] || {})) {
    if (new RegExp('<(pre|code)\\b[^>]*data-i18n(-html)?="' + k.replace(/\./g, '\\.') + '"').test(html)) continue;
    if (new RegExp('data-i18n="' + k.replace(/\./g, '\\.') + '"').test(html) && RAW[1].test(String(v))) bad.push(`${path.relative(root, d)} ${l} ${k}: a tag in a string set as plain text, use data-i18n-html: ${String(v).match(RAW[1])[0]}`);
    const t = String(v).replace(/<(code|pre)\b[\s\S]*?<\/\1>/g, ''), i = t.indexOf('**');
    if (i >= 0) bad.push(`${path.relative(root, d)} ${l} ${k}: raw ** in the built text, write <strong>…</strong>: ${t.slice(i, i + 80)}`);
  }
}
if (bad.length) { console.error('FAIL markup shown as text:\n' + bad.join('\n')); process.exit(1); }
console.log(`PASS no markup in plain-text strings on ${pages} pages`);
