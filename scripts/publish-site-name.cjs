#!/usr/bin/env node
/* Temporary (2026-12-10): the site was renamed from Integ Visual / 知识索引 to Knowledge Graph / 知识图谱.
   About 1,200 source pages still carry the old name in their back link ("← 知识索引", "← Knowledge index", ...)
   and an essay round with hundreds of uncommitted pages was in flight, so the sources were not swept. This step
   rewrites the old name in the disposable publication package only (.html and .js files), before every other
   publish step. "LeetCode 知识索引" / "LeetCode Knowledge Index" names the LeetCode collection and is kept.
   Remove this step once the sources have been swept (rg "知识索引|Knowledge [Ii]ndex" finds only LeetCode uses).

   Usage: node scripts/publish-site-name.cjs <publication directory> */
'use strict';
const fs = require('fs');
const path = require('path');

const RULES = [
  [/(?<!LeetCode )知识索引/g, '知识图谱'],
  [/(?<!LeetCode )Knowledge [Ii]ndex/g, 'Knowledge Graph'],
];

function rename(text) {
  let out = text;
  for (const [re, to] of RULES) out = out.replace(re, to);
  return out;
}

function run(root) {
  const stats = {files: 0, changed: 0};
  const walk = dir => {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { walk(file); continue; }
      if (!entry.isFile() || !/\.(html|js)$/.test(entry.name)) continue;
      stats.files++;
      const text = fs.readFileSync(file, 'utf8');
      if (!/知识索引|Knowledge [Ii]ndex/.test(text)) continue;
      const out = rename(text);
      if (out !== text) { fs.writeFileSync(file, out); stats.changed++; }
    }
  };
  walk(root);
  return stats;
}

module.exports = {rename, run};

if (require.main === module) {
  const root = process.argv[2];
  if (!root || !fs.statSync(root).isDirectory()) throw new Error('usage: node scripts/publish-site-name.cjs <dir>');
  const s = run(root);
  console.log('site name: ' + s.changed + ' of ' + s.files + ' .html/.js files rewritten to Knowledge Graph / 知识图谱');
}
