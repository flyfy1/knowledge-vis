/* Directories the publication steps never enter, shared by every step that walks the package (build-lang-pages,
   build-sitemap, inject-google-analytics, inject-site-meta, inject-family-bar, inject-offline). Which files are
   published at all is scripts/publish_filter.py; keep the health/evidence/ and history/evidence/ exemptions the same in both. */
'use strict';
const path = require('node:path');
const OMIT = new Set(['.git', '.github', '.agent', '.runs', '.claude', 'node_modules', 'specs', 'docs', 'worklog', 'tests', 'evidence', 'provenance', 'authorship', 'templates', 'scripts', 'deploy', 'platform-shots', 'platform-review-shots']);
// health/evidence/ and history/evidence/ (and their en/ twins) are public subtopics, not internal evidence/ notes.
const PUBLIC = new Set(['health/evidence', 'en/health/evidence', 'history/evidence', 'en/history/evidence']);
/* dir: the directory being read, name: an entry in it, extra: names only the calling step leaves out. */
function omitted(root, dir, name, extra = []) {
  if (name.startsWith('.') || extra.includes(name)) return true;
  return OMIT.has(name) && !PUBLIC.has(path.relative(root, path.join(dir, name)).split(path.sep).join('/'));
}
module.exports = {omitted};
