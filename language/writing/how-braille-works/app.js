/* How braille works: i18n runtime and lab wiring. No canvas: every cell is drawn as SVG with its dot numbers as text beside it. */
(() => {
'use strict';
const M = window.BrailleModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ───────── language ───────── */
const LS = 'knowledge-lang';
let memLang = null;
function readLang() { try { return localStorage.getItem(LS); } catch (e) { return memLang; } }
function writeLang(v) { memLang = v; try { localStorage.setItem(LS, v); } catch (e) { /* in-memory fallback */ } }
let lang = readLang();
if (lang !== 'zh' && lang !== 'en') lang = /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
const enStub = !COPY.en || document.documentElement.dataset.langEn === 'stub';
const hasLang = l => !!COPY[l] && !(l === 'en' && enStub);
const effLang = () => (hasLang(lang) ? lang : 'zh');
function t(key, vars) {
  const L = effLang();
  let s = (COPY[L] && COPY[L][key] != null) ? COPY[L][key] : (COPY.zh && COPY.zh[key] != null ? COPY.zh[key] : key);
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
  return s;
}
const u = (k, v) => t('u.' + k, { v });
const langHooks = [];
let quiet = 0;
function applyLang() {
  document.documentElement.lang = effLang() === 'zh' ? 'zh-CN' : 'en';
  document.title = t('doc.title');
  const md = $('meta[name=description]');
  if (md) md.content = t('doc.desc');
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  $$('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
  $$('#langToggle button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  // the first rendering and a change of language are not news: the result sentences speak only after a reader's own action
  $$('.say').forEach(e => e.setAttribute('aria-live', 'off')); clearTimeout(quiet);
  langHooks.forEach(f => f());
  name(document);
  quiet = setTimeout(() => $$('.say').forEach(e => e.setAttribute('aria-live', 'polite')), 800);
}
$$('#langToggle button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; writeLang(lang); applyLang(); }));

const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const box = id => document.getElementById(id);
const radio = nm => { const e = $(`input[name="${nm}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => box(id).addEventListener('input', fn));
const onRadio = (nm, fn) => $$(`input[name="${nm}"]`).forEach(e => e.addEventListener('change', fn));
const click = (id, fn) => box(id).addEventListener('click', fn);

/* ───────── cells ───────── */
const list = a => a.join(t('d.sep'));
const dots = c => (!c ? t('d.none') : c.length === 1 ? t('d.one', { v: c }) : t('d.many', { v: list([...c]) }));
const W3 = 'fill="none" stroke="#5b6579" stroke-width="1.2"';
const cell = c => `<span class="cell${c ? '' : ' sp'}" data-cell="${c}"><svg viewBox="0 0 20 30" aria-hidden="true" focusable="false">${[1, 2, 3, 4, 5, 6].map(d => `<circle cx="${d > 3 ? 15 : 5}" cy="${5 + (d - 1) % 3 * 10}" r="${c.includes(d) ? 3.6 : 1.6}" ${c.includes(d) ? 'fill="#e9b949"' : W3}/>`).join('')}</svg><span class="dn">${c ? [...c].join(' ') : t('d.space')}</span></span>`;
// the spoken name of a cell: "dots 1, 2, 4". The visible digits below the picture say the same.
function name(root) { root.querySelectorAll('[data-cell]').forEach(e => { e.setAttribute('role', 'img'); e.setAttribute('aria-label', dots(e.dataset.cell)); }); }
const cells = (sel, L) => { putHTML(sel, L.map(cell).join('')); name($(sel)); };

/* ───────── ch2: six dots, 64 patterns ───────── */
{
  const B = [1, 2, 3, 4, 5, 6].map(d => box('c2d' + d)), get = () => B.map((b, i) => (b.getAttribute('aria-pressed') === 'true' ? i + 1 : '')).join('');
  const set = c => { B.forEach((b, i) => b.setAttribute('aria-pressed', String(c.includes(i + 1)))); text(); };
  const both = c => {
    const e = M.english(c), z = M.chinese(c), E = [], Z = [];
    if (e.letter) E.push(t('ch2.is.letter', { v: e.letter }));
    if (e.digit) E.push(t('ch2.is.digit', { v: e.digit }));
    if (e.alone) E.push(t('ch2.is.alone', { v: e.alone }));
    if (e.group) E.push(t('ch2.is.group', { v: e.group }));
    if (e.sign) E.push(t('ch2.sg.' + e.sign));
    if (z.ini.length) Z.push(t('ch2.is.ini', { v: z.ini.join(' / ') }));
    if (z.fin.length) Z.push(t('ch2.is.fin', { v: z.fin.join(' / ') }));
    if (z.tone.length) Z.push(t('ch2.is.tone', { v: t('ch8.tone.t' + z.tone[0]) }));
    return [E, Z].map(L => (L.length ? L.join(t('d.semi')) : t(c ? 'ch2.is.other' : 'd.space')));
  };
  function text() {
    const c = get(), [e, z] = both(c);
    put('#c2A', t('ch2.val.no', { v: M.mask(c) + 1 })); put('#c2B', t('ch2.val.same', { n: M.choose(6, c.length), k: c.length })); put('#c2C', e); put('#c2D', z);
    putHTML('#c2Say', t(c ? 'ch2.say.cell' : 'ch2.say.blank', { d: dots(c), e, z }));
  }
  B.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); text(); }));
  click('c2Clear', () => set('')); click('c2All', () => set('123456')); click('c2Next', () => set(M.fromMask((M.mask(get()) + 1) % 64))); langHooks.push(text);
}

/* ───────── ch3: ten shapes and two extra dots ───────── */
{
  function text() {
    const l = radio('c3l'), x = (box('c3d3').checked ? '3' : '') + (box('c3d6').checked ? '6' : ''), i = M.TOP.indexOf(l), R = M.ROWS[x], c = M.add(l, x);
    cells('#c3Cells', [M.LET[l], c]); put('#c3A', R.en[i]); put('#c3B', R.fr[i]);
    putHTML('#c3Say', t('ch3.say.' + (x ? 'x' + x : 'x0'), { l, a: dots(M.LET[l]), c: dots(c), e: R.en[i], f: R.fr[i] }));
  }
  onRadio('c3l', text); ['c3d3', 'c3d6'].forEach(i => box(i).addEventListener('change', text)); langHooks.push(text);
}

/* ───────── ch6: how many braille pages ───────── */
{
  let wait = 0;
  function text(ev) {
    const p = num('c6P'), c = num('c6C'), w = Number(radio('c6w')), s = box('c6S').checked, r = M.book(p, c, w, s), top = Math.max(p, r.pages);
    put('#c6Po', u('pages', M.fmt(p))); put('#c6Co', u('chars', M.fmt(c))); put('#c6A', u('pages', M.fmt(r.pages))); put('#c6B', u('times', M.fmt(r.ratio, 1))); put('#c6D', u('pct', M.fmt(100 * r.fill)));
    box('c6B0').style.width = 100 * p / top + '%'; box('c6B1').style.width = 100 * r.pages / top + '%';
    box('c6P').setAttribute('aria-valuetext', u('pages', M.fmt(p))); box('c6C').setAttribute('aria-valuetext', u('chars', M.fmt(c)));
    const say = () => putHTML('#c6Say', t('ch6.say.' + (r.pages > p ? 'more' : r.pages < p ? 'fewer' : 'same'), { p: M.fmt(p), n: M.fmt(r.pages), w, k: M.fmt(25 * w), x: M.fmt(r.ratio, 1) }));
    clearTimeout(wait); if (ev && ev.type === 'input' && ev.target.type === 'range') wait = setTimeout(say, 500); else say(); // a slider speaks its own value; the sentence follows when it rests
  }
  onIn(['c6P', 'c6C'], text); onRadio('c6w', text); box('c6S').addEventListener('change', text); langHooks.push(text);
}

/* ───────── ch7: contractions ───────── */
{
  function text() {
    const it = M.ITEMS.find(x => x.id === radio('c7i')), on = ['w', 'g', 's'].filter(k => box('c7' + k).checked), S = M.contract(it, on), a = M.plain(M.textOf(it)).length, b = M.count(S), k = S.filter(x => x.k).length;
    putHTML('#c7L', S.map(x => `<li class="${x.k ? 'on' : ''}"><span class="pr"><span lang="en">${x.p.trim()}</span>${x.k ? ` <small>${t('ch7.kind.' + x.k)}</small>` : ''}</span><span class="cells">${x.cells.map(cell).join('')}</span></li>`).join('')); name($('#c7L'));
    put('#c7A', u('cells', a)); put('#c7B', u('cells', b)); put('#c7C', u('pct', M.fmt(100 * (a - b) / a)));
    putHTML('#c7Say', t('ch7.say.' + (k ? 'some' : 'none'), { a, b, k: t(k === 1 ? 'ch7.say.one' : 'ch7.say.n', { v: k }) }));
  }
  onRadio('c7i', text); ['w', 'g', 's'].forEach(k => box('c7' + k).addEventListener('change', text)); langHooks.push(text);
}

/* ───────── ch8: Chinese, with and without tone signs ───────── */
{
  function text() {
    const s = radio('c8s'), T = M.tonesOf(s), m = radio('c8m');
    $$('input[name="c8t"]').forEach(e => { e.disabled = !T.includes(Number(e.value)); });
    if ($('input[name="c8t"]:checked').disabled) $(`input[name="c8t"][value="${T[0]}"]`).checked = true;
    const tone = Number(radio('c8t')), key = s + tone, c = M.syllable(key, m), A = M.alike(key, m), ord = A.keys.slice().sort((a, b) => (Number(a.slice(-1)) || 9) - (Number(b.slice(-1)) || 9)), full = M.syllable(key, 'full').length, tn = k => t('ch8.tone.t' + k.slice(-1));
    cells('#c8Cells', c); put('#c8H', A.chars.join(' '));
    put('#c8A', list(ord.map(tn))); put('#c8B', u('chars2', A.chars.length)); put('#c8C', u('forms', M.fmt(M.GROUPS[m].size))); put('#c8D', u('chars2', M.MOST[m]));
    const why = !tone ? 'neutral' : m === 'none' ? 'none' : c.length === full ? (m === 'rule' ? 'kept' : 'full') : 'left';
    putHTML('#c8Say', t('ch8.say.' + why, { s: `<em>${s}</em>`, t: tn(key), c: c.map(dots).join(t('d.semi')) }) + ' ' + t(A.keys.length > 1 ? 'ch8.say.many' : 'ch8.say.one', { n: A.chars.length, k: A.keys.length }));
  }
  ['c8s', 'c8t', 'c8m'].forEach(n => onRadio(n, text)); langHooks.push(text);
}

applyLang(); window.__essayReady = true;
})();
