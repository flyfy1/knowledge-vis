#!/usr/bin/env node
'use strict';
/* Migration tool (specs/site-template.md §3d): a lesson whose translation table sits inside app.js gets its plain
 * strings moved, unchanged, into i18n.js (`const STR = { zh, en }`), loaded before app.js. Entries that are functions
 * (sentences built from live values) are code and stay in app.js. Then convert-essay.cjs --framed applies.
 *
 *   node scripts/move-strings.cjs <page-dir>
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { isDeepStrictEqual } = require('util');

const dir = path.resolve(process.argv[2] || '');
const fail = m => { console.error(`move-strings ${path.basename(dir)}: ${m}`); process.exit(1); };
const V = '?v=20261223md';
const appFile = path.join(dir, 'app.js'), htmlFile = path.join(dir, 'index.html'), i18nFile = path.join(dir, 'i18n.js');
if (fs.existsSync(i18nFile)) fail('i18n.js already exists');
const app = fs.readFileSync(appFile, 'utf8');
const html = fs.readFileSync(htmlFile, 'utf8');

const decls = [...app.matchAll(/\b(const|let|var)\s+([A-Za-z_]\w*)\s*=\s*(?=\{\s*(?:['"]?zh['"]?|['"]?en['"]?)\s*:)/g)];
if (decls.length !== 1) fail(`${decls.length} translation tables in app.js`);
const [decl] = decls, name = decl[2], from = decl.index + decl[0].length;
let to = -1, table;
for (let i = app.indexOf('}', from); i > 0; i = app.indexOf('}', i + 1)) {
  let script;
  try { script = new vm.Script('(' + app.slice(from, i + 1) + ')'); } catch (e) { continue; }
  try { table = script.runInNewContext({}); } catch (e) { fail('the table uses names from the code: ' + e.message); }
  to = i + 1;
  break;
}
if (to < 0) fail('the table does not parse');
if (Object.keys(table).sort().join() !== 'en,zh') fail('the table holds ' + Object.keys(table));

const strings = {}, functions = {};
for (const l of ['zh', 'en']) {
  strings[l] = {}; functions[l] = [];
  for (const [k, v] of Object.entries(table[l])) {
    if (typeof v === 'string') strings[l][k] = v;
    else if (typeof v === 'function') functions[l].push([k, v.toString()]);
    else fail(`${l}.${k} is a ${typeof v}`);
  }
}
const lit = t => '{\n' + Object.entries(t).map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n  }';
const i18n = `'use strict';\n/* The lesson's strings; app.js reads them. */\nconst STR = {\n  zh: ${lit(strings.zh)},\n  en: ${lit(strings.en)}\n};\n`;

let next;
const rest = app.slice(to);
if (!functions.zh.length && !functions.en.length) {
  if (name === 'STR') {
    const tail = rest.match(/^[ \t]*;[ \t]*\n?/);
    if (!tail) fail('the STR declaration does not end with ";"');
    next = app.slice(0, decl.index) + rest.slice(tail[0].length);
  // the typeof guard keeps app.js loadable by the node tests, which do not load i18n.js
  } else next = app.slice(0, from) + "typeof STR!=='undefined'?STR:{zh:{},en:{}}" + rest;
} else {
  if (name === 'STR') fail('a STR table with functions');
  const entry = ([k, src]) => (new RegExp(`^(async\\s+)?${k}\\s*\\(`).test(src) ? src : `${k}:${src}`);
  // the typeof guard keeps app.js loadable by the node tests, which do not load i18n.js
  const side = l => `${l}:{...(typeof STR!=='undefined'&&STR.${l}),${functions[l].map(entry).join(',')}}`;
  next = app.slice(0, from) + `{${side('zh')},${side('en')}}` + rest;
}

const tags = [...html.matchAll(/<script src="app\.js(?:\?v=[\w.-]+)?"( defer)?><\/script>/g)];
if (tags.length !== 1) fail('index.html has no single app.js script tag');
const [tag, defer = ''] = tags[0];
const at = tags[0].index, lineStart = html.lastIndexOf('\n', at - 1) + 1, before = html.slice(lineStart, at);
const sep = /^[ \t]*$/.test(before) ? '\n' + before : '';
// defer scripts run in document order, so i18n.js still runs first
const page = html.replace(tag, () => `<script src="i18n.js${V}"${defer}></script>${sep}<script src="app.js${V}"${defer}></script>`);

/* proof: the table the new app.js builds equals the old one, functions by their source */
{
  const ctx = vm.createContext({});
  vm.runInContext(i18n, ctx);
  let got;
  if (name === 'STR' && !functions.zh.length && !functions.en.length) got = vm.runInContext('STR', ctx);
  else {
    const end = next.indexOf(rest, from);
    got = vm.runInContext('(' + next.slice(from, end) + ')', ctx);
  }
  const plain = t => JSON.stringify(['zh', 'en'].map(l => Object.entries(t[l]).map(([k, v]) => [k, typeof v === 'function' ? v.toString() : v]).sort((a, b) => a[0].localeCompare(b[0]))));
  if (!isDeepStrictEqual(plain(got), plain(table))) fail('the rebuilt table differs');
}
new vm.Script(next);

fs.writeFileSync(i18nFile, i18n);
fs.writeFileSync(appFile, next);
fs.writeFileSync(htmlFile, page);
console.log(`moved ${Object.keys(strings.zh).length} strings per language from ${name} in app.js to i18n.js; ${functions.zh.length} function entries stay`);
