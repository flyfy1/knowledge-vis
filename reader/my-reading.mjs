/* "My reading" (/my-reading/ and /en/my-reading/): in progress, finished, by subject, account. Everything is read
   from the copy on this device, so the page also works without a network. The page's own HTML is the same for all. */
const v = new URL(import.meta.url).search;
const q = await version();
const {hint, api} = await import('./store.mjs' + q);
const {t, h, lang, dialog, toast, addStrings} = await import('./ui.mjs' + q);
const {bySlug, slugOf, pageHref} = await import('./core.mjs' + q);
const {bodyNodes} = await import('./text.mjs' + q);
const {openAt, unfinished} = await import('./marks.mjs' + q);

// The page loads this file without a key; the modules must be the very ones the top bar loads.
async function version() {
  if (v) return v;
  for (let i = 0; i < 100 && !window.KG_READER_V; i++) await new Promise(r => setTimeout(r, 20));
  return window.KG_READER_V ? '?v=' + window.KG_READER_V : '';
}

addStrings({
  zh: {
    title: '我的阅读', out1: '登录后，这里会显示你在读什么、读完了什么。', none: '还没有记录。打开一篇读几分钟，回来就能看到。', toHome: '去首页挑一篇',
    going: '在读', done: '读完了', subjects: '按学科', of: (a, b) => a + ' / ' + b + ' 篇', account: '账户', finishedOn: d => d + ' 读完',
    nameLabel: '显示的名字', nameHelp: '别的读者看到的名字，40 个字以内。不要用邮箱。', nameSaved: '名字已保存。', bad_name: '名字要有 1 到 40 个字。', name_is_email: '这看起来是邮箱地址，请换一个名字。',
    wipe: '删除我的账户和数据', wipeTitle: '删除账户和数据？', wipeText: '服务器和这台设备上的阅读进度和笔记会全部删除，不能恢复。你在 auth.integ.life 的登录账户不受影响。', wipeGo: '全部删除', wiped: '已经删除。', wipeOffline: '删除需要网络。现在没有连接，或服务器没有回应。',
    synced: d => '已同步（' + d + '）', never: '还没有同步过', syncing: '正在同步…', idle: '', failed: '没有成功，请稍后再试。', someTitle: '这个页面', myNotes: '我的笔记', noNotes: '还没有笔记。在文章里选中一段文字，就能高亮或写批注。', aReply: '一条回复', reports: '被举报的笔记', ratings: '读者的评价', ratingsWho: '只有管理员看得到这一部分。', ratingLine: (a, b) => a + ' 有帮助 · ' + b + ' 没帮助', reportedBy: n => n + ' 人举报', hideIt: '隐藏', keepIt: '没问题，保留', nobody: '读者', seenByReaders: '登录的读者都能看到', seenByMe: '只有我能看到', waitingOne: '等待发送', logoutNow: '退出登录在右上角的菜单里。'
  },
  en: {
    title: 'My reading', out1: 'Log in to see here what you are reading and what you have finished.', none: 'Nothing recorded yet. Open a page, read for a few minutes, and come back.', toHome: 'Pick something on the home page',
    going: 'In progress', done: 'Finished', subjects: 'By subject', of: (a, b) => a + ' of ' + b, account: 'Account', finishedOn: d => 'finished ' + d,
    nameLabel: 'Display name', nameHelp: 'The name other readers see, up to 40 characters. Please do not use your email address.', nameSaved: 'Name saved.', bad_name: 'A name needs 1 to 40 characters.', name_is_email: 'That looks like an email address. Please choose another name.',
    wipe: 'Delete my account and data', wipeTitle: 'Delete account and data?', wipeText: 'All your reading progress and notes are deleted from the server and from this device, and cannot be brought back. Your login account at auth.integ.life is not affected.', wipeGo: 'Delete everything', wiped: 'Deleted.', wipeOffline: 'Deleting needs a connection. There is none, or the server did not answer.',
    synced: d => 'Synced (' + d + ')', never: 'Not synced yet', syncing: 'Syncing…', idle: '', failed: 'That did not work. Please try again later.', someTitle: 'This page', myNotes: 'My notes', noNotes: 'No notes yet. Select some text in an essay to highlight it or to comment.', aReply: 'A reply', reports: 'Reported notes', ratings: 'Readers’ ratings', ratingsWho: 'Only administrators see this part.', ratingLine: (a, b) => a + ' helpful · ' + b + ' not helpful', reportedBy: n => n + (n === 1 ? ' report' : ' reports'), hideIt: 'Hide', keepIt: 'Fine, keep it', nobody: 'Reader', seenByReaders: 'Logged-in readers can see this', seenByMe: 'Only I can see this', waitingOne: 'waiting to be sent', logoutNow: 'You log out in the menu at the top right.'
  }
});

const $ = id => document.getElementById(id);
const nav = window.SITE_NAV_DATA || {pages: [], cats: {}};
const rows = new Map(nav.pages.map(p => [p[0] || p[1].split('/').filter(Boolean).pop(), {title: {zh: p[2], en: p[3]}, cat: p[4]}]));
const name = x => x ? x[lang()] || x.zh || x.en : '';
export const titleOf = page => name((rows.get(slugOf(page)) || {}).title) || (/^\/(variants\/[^/]+\/)?leetcode\/\d+\/$/.test(page) ? 'LeetCode ' + slugOf(page) : page === '/' ? t('someTitle') : slugOf(page).replace(/\.html$/, '').replace(/-/g, ' '));
const day = (ms, time) => new Intl.DateTimeFormat(lang() === 'zh' ? 'zh-CN' : 'en-GB', time ? {dateStyle: 'medium', timeStyle: 'short'} : {dateStyle: 'medium'}).format(ms);

let store = null;

function frame() {
  document.title = t('title') + ' · ' + (lang() === 'zh' ? '知识图谱' : 'Knowledge Graph');
  $('title').textContent = t('title');
  $('privacy').textContent = t('privacy');
  $('privacy').href = pageHref('/reader-privacy/', lang());
}
function status() {
  const s = store.state;
  $('status').textContent = s === 'syncing' ? t('syncing') : s === 'offline' ? t('offlineNow') : s === 'expired' || s === 'other' ? t(s) : store.lastSync ? t('synced', day(store.lastSync, true)) : t('never');
}
function section(title, ...body) { return h("section", null, h("h2", null, title), ...body); }
function progressItem(r, note) {
  return h('li', null, h('a', {class: 'item', href: r.finished ? pageHref(r.page, lang()) : openAt(r)}, h('span', null, titleOf(r.page), r.finished ? null : bar(r.pct)), h('span', {class: 'num'}, note)));
}
function bar(pct) { const i = h('i'); i.style.width = pct + '%'; return h('span', {class: 'bar', 'aria-hidden': 'true'}, i); }

function accountPart() {
  const input = h('input', {id: 'readerName', maxlength: 40, autocomplete: 'off', value: store.reader.name || ''});
  const save = async e => {
    e.preventDefault();
    try { await store.updateReader({name: input.value}); store.soon(50); toast(t('nameSaved')); } catch (err) { toast(err.code === 'bad_name' || err.code === 'name_is_email' ? t(err.code) : err.status === 401 ? t('expired') : t('failed')); }
  };
  const wipe = async () => {
    const go = await dialog(t('wipeTitle'), close => [h('p', null, t('wipeText')), h('div', {class: 'row'}, h('button', {type: 'button', class: 'hot', onclick: () => close(true)}, t('wipeGo')), h('button', {type: 'button', autofocus: true, onclick: () => close()}, t('cancel')))]);
    if (!go) return;
    try { await api('DELETE', '/v1/me', {confirm: store.uid}); } catch (e) { toast(e.status === 401 ? t('expired') : t('wipeOffline')); return; }
    await store.forget();
    location.reload();
  };
  // A name is only of use once others see notes.
  return section(t('account'), store.mode !== 'shared' ? null : h('form', {class: 'panel', onsubmit: save}, h('label', {for: 'readerName'}, t('nameLabel')), h('p', {class: 'dim', id: 'nameHelp'}, t('nameHelp')),
    h('div', {class: 'row'}, input, h('button', {type: 'submit'}, t('save')))),
  h('p', {class: 'dim'}, t('logoutNow')), h('button', {type: 'button', class: 'hot', id: 'wipe', onclick: wipe}, t('wipe')));
}

async function notesPart() {
  if (store.mode === 'off') return [];
  const mine = (await store.notes()).filter(n => n.mine && n.dirty !== 'del').sort((a, b) => b.edited - a.edited), pages = new Map();
  for (const n of mine) { if (!pages.has(n.page)) pages.set(n.page, []); pages.get(n.page).push(n); }
  const item = n => h('li', {class: 'mynote'}, h('a', {href: pageHref(n.page, n.lang) + '#kg-note=' + (n.parent || n.id)}, n.sel ? n.sel.quote : t('aReply')), n.body ? h('p', null, bodyNodes(n.body)) : null,
    h('span', {class: 'num'}, day(n.edited) + (store.mode === 'shared' && !n.parent ? ' · ' + (n.visibility === 'public' ? t('seenByReaders') : t('seenByMe')) : '') + (n.dirty ? ' · ⏳ ' + t('waitingOne') : '')));
  return [section(t('myNotes'), mine.length ? [...pages].map(([page, list], i) => h('details', {open: i < 3}, h('summary', null, titleOf(page) + ' (' + list.length + ')'), h('ul', {class: 'list'}, list.map(item)))) : h('p', {class: 'dim'}, t('noNotes')))];
}

// Only for administrators: what readers have reported. Asked from the server each time, never kept on the device.
let reports = [], ratings = [];
async function loadReports() {
  if (!store.reader.admin) return;
  try {
    if (store.mode === 'shared') reports = (await api('GET', '/v1/admin/reports')).reports;
    if (store.rating) ratings = (await api('GET', '/v1/admin/ratings')).pages;
  } catch (e) { return; }
  draw();
}
function ratingsPart() {
  if (!store.reader.admin || !ratings.length) return [];
  return [section(t('ratings'), h('p', {class: 'dim'}, t('ratingsWho')), h('ul', {class: 'list'}, ratings.map(r => h('li', {class: 'mynote', 'data-rated': r.page},
    h('a', {href: pageHref(r.page, lang())}, titleOf(r.page)), h('p', {class: 'dim'}, t('ratingLine', r.helpful, r.not)),
    r.texts.map(x => h('p', null, (x.value > 0 ? '👍 ' : '👎 ') + x.text + ' ', h('span', {class: 'num'}, day(x.edited))))))))];
}
function reportsPart() {
  if (!store.reader.admin || !reports.length) return [];
  const decide = (n, hidden) => async () => { try { await api('POST', '/v1/admin/notes/' + n.id, {hidden}); await loadReports(); store.sync(); } catch (e) { toast(t('failed')); } };
  return [section(t('reports'), h('ul', {class: 'list'}, reports.map(({note: n, reasons, count}) => h('li', {class: 'mynote', 'data-report': n.id},
    h('a', {href: pageHref(n.page, n.lang) + '#kg-note=' + (n.parent || n.id)}, titleOf(n.page)), h('p', null, (n.author || t('nobody')) + ': ', n.body ? bodyNodes(n.body) : n.sel ? n.sel.quote : ''),
    h('p', {class: 'dim'}, t('reportedBy', count) + reasons.filter(Boolean).map(r => ' · ' + r).join('')),
    h('div', {class: 'row'}, h('button', {type: 'button', class: 'hot', onclick: decide(n, true)}, t('hideIt')), h('button', {type: 'button', onclick: decide(n, false)}, t('keepIt')))))))];
}

let drawing = 0;
async function draw() {
  frame();
  const turn = ++drawing, box = $('content');
  if (!store) {
    $('status').textContent = '';
    box.replaceChildren(h('div', {class: 'panel'}, h('p', null, t('out1')), h('button', {type: 'button', class: 'main', id: 'login', onclick: async () => (await import('./main.mjs' + q)).prompt()}, t('login'))));
    return;
  }
  status();
  const all = await store.allProgress(), best = bySlug(all), going = unfinished([...best.values()]);
  const finished = [...best.values()].filter(r => r.finished).sort((a, b) => b.finished - a.finished);
  const parts = [...reportsPart(), ...ratingsPart(), ...await notesPart()];
  if (turn !== drawing) return;
  if (box.contains(document.activeElement) && document.activeElement.matches('input,textarea')) return; // do not take a field away from under the typing
  const totals = new Map();
  for (const [slug, row] of rows) {
    const c = totals.get(row.cat) || {n: 0, done: 0, going: 0}; c.n++;
    const r = best.get(slug); if (r && r.finished) c.done++; else if (r && r.pct) c.going++;
    totals.set(row.cat, c);
  }
  const touched = [...totals].filter(([, c]) => c.done || c.going).sort((a, b) => b[1].done - a[1].done || b[1].going - a[1].going);
  const list = (items, max) => { const rest = items.slice(max); return [h('ul', {class: 'list'}, items.slice(0, max)), rest.length ? h('details', null, h('summary', null, '+ ' + rest.length), h('ul', {class: 'list'}, rest)) : null]; };
  const open = [...box.querySelectorAll('details')].map(d => d.open);
  box.replaceChildren(...[
    !going.length && !finished.length ? h('div', {class: 'panel'}, h('p', null, t('none')), h('a', {href: pageHref('/', lang())}, t('toHome'))) : null,
    going.length ? section(t('going'), ...list(going.map(r => progressItem(r, r.pct + '%')), 12)) : null,
    finished.length ? section(t('done'), ...list(finished.map(r => progressItem(r, day(r.finished))), 12)) : null,
    touched.length ? section(t('subjects'), h('ul', {class: 'list'}, touched.map(([cat, c]) => h('li', null, h('a', {class: 'item', href: pageHref('/', lang()) + '?category=' + encodeURIComponent(cat)}, h('span', null, name(nav.cats[cat]) || cat, bar(100 * c.done / c.n)), h('span', {class: 'num'}, t('of', c.done, c.n))))))) : null,
    ...parts, accountPart()].filter(Boolean));
  [...box.querySelectorAll('details')].forEach((d, i) => { if (open[i]) d.open = true; });
}

function use(s) {
  store = s;
  store.addEventListener('change', draw);
  store.addEventListener('state', status);
  draw();
  loadReports();
}
frame();
if (window.KGReader) use(window.KGReader.store);
else {
  addEventListener('kg-reader', () => use(window.KGReader.store), {once: true});
  if (!hint()) draw();
}
