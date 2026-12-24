'use strict';
// Checks the models against calculations that do not use them and against published values, pins the prose numbers,
// and verifies copy parity, REGISTRY.json and HTML hygiene. Run: node language/writing/why-english-spelling-is-strange/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), D = M.D, B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const by = w => D.find(e => e.w === w);

/* data */
ok('966 different words', D.length === 966 && new Set(D.map(e => e.w)).size === 966);
ok('one vowel in every American reading', D.every(e => e.us.every(p => p.filter(x => M.VOWELS.includes(x)).length === 1 && p.every(x => M.IPA[x]))));
ok('every word has a British reading with one vowel', D.every(e => e.gb.length && e.gb.filter(x => /[iɪɛæɒɑɔʊuʌɜea]/.test(x)).length === 1));
{ // British readings typed by hand; r is written only before a vowel, and only there
  const hand = { car: 'k ɑː', ask: 'ɑː s k', new: 'n j uː', grant: 'ɡ r ɑː n t', hand: 'h æ n d', dog: 'd ɒ ɡ', law: 'l ɔː', word: 'w ɜː d', near: 'n ɪə', there: 'ð ɛə', pure: 'p j ʊə', sure: 'ʃ ɔː', what: 'w ɒ t', of: 'ɒ v', go: 'ɡ əʊ', out: 'aʊ t', tune: 't j uː n', cough: 'k ɒ f', calm: 'k ɑː m', want: 'w ɒ n t', weird: 'w ɪə d', love: 'l ʌ v' };
  for (const [w, p] of Object.entries(hand)) ok(`British ${w}`, by(w).gb.join(' ') === p, by(w).gb.join(' '));
  ok('no r at the end or before a consonant', D.every(e => e.gb.every((x, i) => x !== 'r' || /[iɪɛæɒɑɔʊuʌɜea]/.test(e.gb[i + 1] || ''))) && D.every(e => e.gb.includes('r') === e.us[0].some((x, i, p) => x === 'R' && M.VOWELS.includes(p[i + 1])))); }
{ const flat = s => s.replace(/\s+/g, ' ').trim(), served = flat(fs.readFileSync(path.join(DIR, 'data.js'), 'utf8')); ok('CMUdict notice served in full', served.includes(flat(fs.readFileSync(path.join(DIR, 'tools/CMUDICT-LICENSE.txt'), 'utf8')))); ok('share-alike is stated and limited to the file', /CC BY-SA 4\.0/.test(served) && /applies to data\.js only/.test(served) && ['zh', 'en'].every(l => /licenses\/by-sa\/4\.0/.test(Object.values(l === 'zh' ? Z : E).join(' ')) && Object.values(l === 'zh' ? Z : E).join(' ').includes(l === 'zh' ? '就是 data.js 这个文件' : 'is the file data.js, and that file'))); }
ok('licences travel with the data', /Carnegie Mellon University/.test(fs.readFileSync(path.join(DIR, 'tools/CMUDICT-LICENSE.txt'), 'utf8')) && !['data.js', 'models.js', 'tools/build-data.py', 'content.zh.md', 'content.en.md'].some(f => /britfone/i.test(fs.readFileSync(path.join(DIR, f), 'utf8'))) && /CC BY-SA 4\.0/.test(fs.readFileSync(path.join(DIR, 'data.js'), 'utf8')));

/* ch1: recount with plain loops; spellings of a sample typed by hand */
{ const want = { great: 'ea', make: 'a–e', through: 'ough', high: 'igh', know: 'ow', who: 'o', view: 'iew', whole: 'o–e', quite: 'i–e', year: 'ea', eye: 'eye', house: 'ou–e', want: 'a', knee: 'ee', type: 'y–e', yes: 'e', build: 'ui', guess: 'ue', queen: undefined, laugh: 'augh', one: 'o–e', you: 'ou', owe: 'owe' };
  for (const [w, v] of Object.entries(want)) if (v && by(w) && w !== 'owe') ok(`vowel letters of ${w}`, M.vowelSpelling(w) === v, M.vowelSpelling(w));
  let s = 0, r = 0; for (const [a, b] of [['s', 'v'], ['v', 's']]) { const c = {}; for (const e of M.TAB) { c[e[a]] = c[e[a]] || {}; c[e[a]][e[b]] = (c[e[a]][e[b]] || 0) + 1; } const t = Object.values(c).reduce((x, y) => x + Math.max(...Object.values(y)), 0); if (a === 's') s = t; else r = t; }
  ok('guess spelling', s === M.guess('s', 'v') && s === 551, s); ok('guess sound', r === M.guess('v', 's') && r === 691, r);
  ok('groups add up', M.VOWELS.reduce((a, v) => a + M.spellingsOf(v).reduce((x, y) => x + y.n, 0), 0) === 966); }

/* ch3: every one of the 128 combinations against a second calculation by position */
{ const lab = ['bite', 'beet', 'beat', 'abate', 'foul', 'fool', 'foal']; ok('seven words', M.V7.map(v => v.w).join() === lab.join());
  const front = ['i', 'e', 'ea', 'a'], back = ['u', 'o', 'oa'], pos = (id, on, late) => { const L = front.includes(id) ? front : back, i = L.indexOf(id), m = on.includes(id); let p = m ? i - 1 : i; if (late && id === 'ea' && m) p = 0; return (L === front ? 'f' : 'b') + p; };
  for (let k = 0; k < 128; k++) for (const late of [false, true]) { const on = M.V7.filter((v, i) => k >> i & 1).map(v => v.id); let c = 0; for (const [, ws] of M.SETS) { const p = Object.keys(ws).map(id => pos(id, on, late)); p.forEach((x, i) => p.slice(i + 1).forEach(y => { if (x === y) c++; })); } ok(`moves ${k} ${late}`, M.collisions(on, late).length === c, `${M.collisions(on, late).length} vs ${c}`); }
  const all = M.V7.map(v => v.id); ok('in step: none', M.collisions(all, false).length === 0); ok('later: the four printed pairs', M.collisions(all, true).map(p => p[0] + p[1]).join() === 'beetbeat,peelpeal,heelheal,meetmeat');
  ok('dots meet exactly when sounds do', M.V7.every(a => M.V7.every(b => a === b || (a.to === b.from) === (a.b.join() === b.a.join())))); }

/* ch5: the marked letters are the silent ones */
{ const mark = { knight: 'kgh', knife: 'k', gnaw: 'g', write: 'w', comb: 'b', hour: 'h', debt: 'b', doubt: 'b', island: 's', delight: 'gh', ghost: 'h', fault: 'l' };
  for (const e of M.WORDS) { const last = e.forms[e.forms.length - 1][1]; ok(`${e.w} spelled as today`, last === e.w); ok(`${e.w} letters`, e.x.map(x => last.slice(x.i, x.i + x.n)).join('') === mark[e.w]); ok(`${e.w} in order`, e.forms.every((f, i) => !i || f[0] > e.forms[i - 1][0]));
    for (let y = 1000; y <= 2000; y += 10) { const a = M.atYear(e, y); ok(`${e.w} ${y}`, a ? a.L.map(l => l.c).join('') === a.form && a.silent === a.L.filter(l => l.s !== 'on').length : y < e.forms[0][0]); } }
  const q = y => { const S = M.WORDS.map(e => M.atYear(e, y)).filter(Boolean), h = k => S.filter(a => a.L.some(l => l.s === k)).length; return [h('lost'), h('never')].join(); };
  ok('counts by year', q(1000) === '0,0' && q(1350) === '0,1' && q(1650) === '2,7' && q(1700) === '5,7' && q(2000) === '5,6', [1000, 1350, 1650, 1700, 2000].map(q).join(' ')); }

/* ch8: a second reader, written as one ordered table of patterns, for all 128 sets of rules and all 966 words */
{ const S = { a: 'AE', e: 'EH', i: 'IH', o: 'AA', u: 'AH', y: 'IH' }, G = { a: 'EY', e: 'IY', i: 'AY', o: 'OW', u: 'UW', y: 'AY' };
  const teams = 'ee:IY ea:IY oo:UW ai:EY ay:EY oa:OW ou:AW ow:AW oi:OY oy:OY au:AO aw:AO ew:UW ie:IY ue:UW ey:EY ei:IY ui:UW oe:OW', rs = 'ear:IH_R eer:IH_R ere:IH_R air:EH_R are:EH_R ore:AO_R oor:AO_R our:AO_R oar:AO_R ure:UH_R ire:AY_R ar:AA_R or:AO_R er:ER ir:ER ur:ER';
  const two = 'tch:CH sch:S_K ch:CH sh:SH th:TH ph:F ck:K wh:W qu:K_W dge:JH ng:NG ss:S ll:L ff:F zz:Z dd:D gg:G bb:B tt:T', one = 'b:B c:K d:D f:F g:G h:HH j:JH k:K l:L m:M n:N p:P q:K r:R s:S t:T v:V w:W x:K_S y:Y z:Z';
  const tab = s => s.split(' ').map(x => x.split(':')), P = (rule, when, re, out) => ({ rule, when, re: new RegExp('^(?:' + re + ')'), out });
  const T = [ // when: b = before the vowel, a = after it, 0 = first letter, * = anywhere
    P('gone', '0', 'kn|gn', 'N'), P('gone', '0', 'wr', 'R'), P('gone', 'b', 'igh', 'AY!'), P('gone', 'a', 'gh', ''), P('gone', 'a', 'mb$', 'M'), P('gone', 'b', 'al(?=k)', 'AO!'), P('gone', 'b', 'al(?=f)', 'AE!'), P('gone', 'b', 'al(?=m)', 'AA!'),
    P('family', 'b', 'a(?=l[ltds])', 'AO!'), P('family', 'b', 'i(?=(nd|ld)$)', 'AY!'), P('family', 'b', 'o(?=(ld|ll|st)$)', 'OW!'), P('family', 'b', 'wor', 'W_ER!'), P('family', 'b', 'war', 'W_AO_R!'), P('family', 'b', 'wa(?=tch|sh|nt|s$)', 'W_AA!'), P('family', 'b', 'oo(?=k)', 'UH!'), P('r', 'b', 'ear(?=[a-z])', 'ER!'),
    ...tab(rs).map(([k, v]) => P('r', 'b', k, v + '!')), ...tab(teams).map(([k, v]) => P('team', 'b', k, v + '!'))];
  const T2 = [...tab(two).map(([k, v]) => (k === 'ng' ? P('pair', 'a', 'ng(?!e$)', v) : P('pair', '*', k, v))), P('pair', '*', 'c(?=[eiy])', 'S'), P('pair', '*', 'g(?=e$)', 'JH'), P('', '*', 'n(?=[kx])', 'NG')];
  const C1 = Object.fromEntries(tab(one));
  function second(w, on) {
    const has = r => !r || on.includes(r), mag = has('magic') && w.length > 2 && /[aeiouy].*[^aeiouy]e$/.test(w), end = mag ? w.length - 1 : w.length; let i = 0, v = false; const out = [];
    const fits = p => has(p.rule) && (p.when === '*' || (p.when === '0' && i === 0) || (p.when === 'b' && !v) || (p.when === 'a' && v));
    while (i < end) { const r = w.slice(i); let hit = null;
      for (const p of T) { const m = fits(p) && r.match(p.re); if (!m) continue; const len = m[0].length; if (p.rule === 'r' && len === 2 && mag && i + 2 >= end) continue; if (p.rule === 'team' && i === 0 && r[0] === 'u') continue;
        let o = p.out; if (p.rule === 'team') { if (m[0] === 'ie' && i + 2 === w.length) o = 'AY!'; if (/^(ew|ue)$/.test(m[0]) && /[fvmbph]$/.test(w.slice(0, i))) o = 'Y_UW!'; } hit = [len, o]; break; }
      if (!hit) for (const p of T2) { const m = fits(p) && r.match(p.re); if (m) { hit = [m[0].length, p.out]; break; } }
      if (!hit && (/[aeiou]/.test(r[0]) || (r[0] === 'y' && !(i === 0 && w.length > 1)))) { const c = r[0], rest = w.slice(i + 1, end); let o = S[c]; if (!v && has('open') && i === w.length - 1) o = G[c]; else if (!v && mag && /^(.|th|st)$/.test(rest)) o = (c === 'u' && (i === 0 || /[fvmbphc]$/.test(w.slice(0, i))) ? 'Y_' : '') + G[c]; hit = [1, o + '!']; }
      if (!hit) hit = [1, r[0] === 's' && mag && i === end - 1 && i > 0 && /[aeiou]/.test(w[i - 1]) ? 'Z' : C1[r[0]]];
      if (hit[1].endsWith('!')) v = true; const o = hit[1].replace('!', ''); if (o) out.push(...o.split('_')); i += hit[0]; }
    return out.join(' ');
  }
  let bad = 0, eg = ''; for (let k = 0; k < 128; k++) { const on = M.RULES.filter((r, i) => k >> i & 1); for (const e of D) { const a = M.read(e.w, on).join(' '), b = second(e.w, on); if (a !== b) { bad++; eg = eg || `${e.w} [${on}] ${a} / ${b}`; } } }
  ok('two readers agree, 128 × 966', bad === 0, `${bad} differ, first ${eg}`);
  for (const [w, r] of Object.entries({ make: 'M EY K', knee: 'N IY', right: 'R AY T', learn: 'L ER N', church: 'CH ER CH', old: 'OW L D', change: 'CH AE N JH', one: 'OW N', use: 'Y UW Z' })) ok(`reads ${w}`, M.read(w).join(' ') === r, M.read(w).join(' '));
  ok('/ɑ/ and /ɔ/ count as one, except before r', M.right(by('long')) && M.right(by('off')) && !M.right(by('one')) && !M.right(by('this')));
  const cnt = on => M.LIST.filter(e => M.right(e, on)).length; ok('all, none', cnt(M.RULES) === 151 && cnt([]) === 32, cnt(M.RULES) + ' ' + cnt([])); ok('each rule earns its place', M.RULES.every(r => cnt(M.RULES.filter(x => x !== r)) < 151 && cnt([r]) > 32)); ok('sixty by heart always fills the rest', 200 - 151 <= 60); }

/* ch9: two words share a new spelling only when they sound alike; respelling is a function of sound */
{ for (const acc of ['us', 'gb']) { const snd = e => (acc === 'gb' ? e.gb.join(' ') : e.us[0].join(' ')), m = new Map(); let bad = ''; for (const e of D) { const k = M.respell(e, acc); if (m.has(k) && snd(m.get(k)) !== snd(e)) bad = bad || `${m.get(k).w}/${e.w}`; m.set(k, m.get(k) || e); } ok(`${acc}: no false merger`, !bad, bad);
    const R = M.reform(D, acc), groups = {}; D.forEach(e => { (groups[snd(e)] = groups[snd(e)] || []).push(e.w); }); ok(`${acc}: merged groups`, Object.values(groups).filter(g => g.length > 1).length === R.clash.length); }
  ok('the text\'s three examples differ', ['car', 'ask', 'new'].every(w => M.respell(by(w), 'us') !== M.respell(by(w), 'gb'))); }

/* published numbers */
ok('Hanna adds up', M.HANNA.right + M.HANNA.one + M.HANNA.two + M.HANNA.more === M.HANNA.words);
{ const F = k => fs.readFileSync(path.join(DIR, `figures/dg-${k}.html`), 'utf8'), has = (k, xs) => ok(`figure ${k}`, xs.every(x => F(k).includes(`>${x}</text>`))); has('hanna', ['8,483', '6,195', '1,941', '390']); has('trans', ['31.1', '36.1', '79.6', '28.0', '78.7', '19.9', '92.3', '97.7']); has('shift', ['biːtə', 'beːt', 'faul']); }

const want = { 'n.all': '966', 'n.spell': '57', 'n.read': '72', 'ee.ways': '10', 'ea.ways': '7', 'ea.n': '66', 'ea.top': '35', 'r.n': '151', 'r.miss': '49', 'r.miss1': '29', 'r.first': '71', 'r.last': '90', 'r.all': '86', 'v.pairs': '65', 'v.late': '4', 'f.chg': '155', 'f.diff9': '121', 'h.n': '17,009', 'h.right': '50', 'h.near': '86' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/\bt\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout', PJ.layout === 'essay');
  ok('no link to a held page', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(raw));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const SLUG = PJ.slug, sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8'), ctx);
  const own = new Set(REG.concepts.map(c => c.id));
  for (const x of (ctx.window.ATLAS.nodes || [])) if (!own.has(x.id)) for (const l of ['zh', 'en']) for (const a of [...((x.aliases || {})[l] || []), (x.title || {})[l] || '']) if (a) taken.set(sq(a), x.id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
