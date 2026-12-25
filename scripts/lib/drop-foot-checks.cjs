'use strict';
/* An edition's core test asks its footer to name the model and the lesson it is a parallel of. A lesson that moved
   to its original address has no such footer: the label at the foot of the page says who wrote it. This drops the
   footer and comparison-link assertions and checks the label instead. */
const STATEMENT = /ok\((?:[^;'"`]|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`)*\);[ \t]*/g;
const FOOT = /STRINGS(?:\.\w+|\[\w+\])\.(?:foot|compare)\b|'comparison link target exists'|'header links to the original edition'/;
// a shared stylesheet is linked with a cache key, which is not part of the file's name
const QUERY = "const [rel, anchor] = h.split('#');";
const LABEL = "ok(/data-developer=\"Claude Code\"/.test(require('fs').readFileSync(__dirname + '/../index.html', 'utf8')), 'the page label names Claude Code');";

module.exports = function dropFootChecks(source) {
  let labelled = source.includes(LABEL);
  return source.split('\n').flatMap(line => {
    // and a link within the page has no path
    if (line.includes(QUERY)) return [line.replace(QUERY, () => "const [to, anchor] = h.replace(/\\?[^#]*/, '').split('#'), rel = to || './';")];
    if (!FOOT.test(line)) return [line];
    const rest = line.replace(STATEMENT, s => (FOOT.test(s) ? '' : s));
    const empty = /^\s*(?:for \([^)]*\))?\s*(?:\{\s*\})?\s*$/.test(rest);
    const out = empty ? [] : [rest];
    if (!labelled) out.unshift(LABEL);
    labelled = true;
    return out;
  }).join('\n');
};

if (require.main === module) {
  const fs = require('fs');
  for (const f of process.argv.slice(2)) fs.writeFileSync(f, module.exports(fs.readFileSync(f, 'utf8')));
}
