'use strict';
/* Every registered lesson and essay keeps its page text in content.zh.md and content.en.md (specs/site-template.md);
 * HTML is build output. A new page without them fails here. The pages that do not have them yet are listed by name;
 * once a listed page gains them (or leaves the registry) its line must go. */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const EXCEPTIONS = {
  'demos/scarcity-moves/': 'a demo',
  'biology/cells/membrane-transport/': 'no string table: its text sits in data-zh/data-en attributes and inside the inline script',
  'probability/basics/genetics-probability/': 'not converted yet: waiting for a fix from another branch',
  'probability/everyday/numbers-lie/': 'not converted yet: waiting for release 11, which edits its strings'
};

const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')).pages;
const pages = Object.values(registry).filter(p => p.kind === 'lesson' || p.kind === 'essay');
const has = p => ['zh', 'en'].every(l => fs.existsSync(path.join(ROOT, p.path, `content.${l}.md`)));
const failures = [];
for (const p of pages) if (!has(p) && !EXCEPTIONS[p.path]) failures.push(`${p.path}: a registered ${p.kind} without content.zh.md and content.en.md`);
for (const e of Object.keys(EXCEPTIONS)) {
  const p = pages.find(x => x.path === e);
  if (!p) failures.push(`${e}: listed as an exception but is not a registered lesson or essay`);
  else if (has(p)) failures.push(`${e}: has Markdown sources now; remove it from the exceptions`);
}
if (failures.length) {
  console.error('FAIL: ' + failures.length + ' problem(s)\n' + failures.join('\n'));
  process.exit(1);
}
console.log(`PASS: ${pages.length - Object.keys(EXCEPTIONS).length} lessons and essays have Markdown sources; ${Object.keys(EXCEPTIONS).length} listed exceptions`);
