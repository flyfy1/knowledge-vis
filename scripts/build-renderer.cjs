#!/usr/bin/env node
'use strict';
/* The page renderer as one file for a browser (specs/page-renderer.md): scripts/lib/render.cjs and every file it needs,
   unchanged, each in its own function. Node's own modules are not there: `path` is the small part below, and any use of
   fs, vm, crypto, child_process … inside a render throws, so a file read can't slip in unnoticed.
     node scripts/build-renderer.cjs [--out FILE]     prints the module, or writes it
     require('./build-renderer.cjs').bundle()         { script, module, version }: a classic script that sets KGRender, the
                                                      same as an ES module, and the version (hash of the script) */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const ENTRY = path.join(__dirname, 'lib', 'render.cjs');

/* The parts of node:path that a render uses, on "/" paths. */
const PATH = `(function () {
  const normalize = p => {
    const abs = p[0] === '/', out = [];
    for (const s of p.split('/')) { if (!s || s === '.') continue; if (s === '..' && out.length && out[out.length - 1] !== '..') out.pop(); else if (s !== '..' || !abs) out.push(s); }
    const s = out.join('/');
    return (abs ? '/' : '') + (s || (abs ? '' : '.')) + (s && p.endsWith('/') ? '/' : '');
  };
  const join = (...a) => normalize(a.filter(Boolean).join('/') || '.');
  const resolve = (...a) => { let r = ''; for (const p of a) r = p[0] === '/' ? p : r + '/' + p; const n = normalize(r[0] === '/' ? r : '/' + r); return n.length > 1 ? n.replace(/\\/$/, '') : n; };
  const relative = (from, to) => {
    const a = resolve(from).split('/').filter(Boolean), b = resolve(to).split('/').filter(Boolean);
    let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
    return [...a.slice(i).map(() => '..'), ...b.slice(i)].join('/');
  };
  const path = { sep: '/', normalize, join, resolve, relative };
  path.posix = path;
  return path;
})()`;

function bundle() {
  const files = new Map();
  (function add(file) {
    if (files.has(file)) return;
    const text = fs.readFileSync(file, 'utf8'), needs = {};
    files.set(file, { id: files.size, text, needs });
    for (const m of text.matchAll(/\brequire\('(\.{1,2}\/[^']+)'\)/g)) {
      const at = path.resolve(path.dirname(file), m[1]);
      // the converters need parts of scripts/ that a render never touches: they stay out, and calling them throws
      if (!/[\\/](lib|search)[\\/][^\\/]+$/.test(at)) continue;
      add(at); needs[m[1]] = files.get(at).id;
    }
  })(ENTRY);
  const mods = [...files.values()].sort((a, b) => a.id - b.id).map(f => `[${JSON.stringify(f.needs)}, function (module, exports, require, __dirname) {\n${f.text}\n}]`);
  const script = `var KGRender = (function () {
'use strict';
const absent = name => new Proxy({}, { get: (o, k) => typeof k === 'symbol' ? undefined : () => { throw new Error('the page renderer has no ' + name + '.' + k); } });
const path = ${PATH};
const loaded = [], mods = [
${mods.join(',\n')}
];
function load(id) {
  if (loaded[id]) return loaded[id].exports;
  const module = loaded[id] = { exports: {} }, [needs, run] = mods[id];
  run(module, module.exports, name => name === 'path' ? path : name in needs ? load(needs[name]) : absent(name), '/scripts/lib');
  return module.exports;
}
return load(0);
})();
`;
  const version = crypto.createHash('sha256').update(script).digest('hex').slice(0, 12);
  return { script, version, module: script + `export const {render, build} = KGRender;\nexport const VERSION = '${version}';\n` };
}
module.exports = { bundle };
if (require.main === module) {
  const b = bundle(), i = process.argv.indexOf('--out');
  if (i > 0) { fs.writeFileSync(process.argv[i + 1], b.module); console.log(`page renderer ${b.version}: ${b.module.length} characters`); } else process.stdout.write(b.module);
}
