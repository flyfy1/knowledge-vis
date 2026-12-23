/* Reader accounts, entry (specs/reader-accounts.md). family-bar.js imports this module only when somebody is or was
   just logged in on this device, or presses "Log in"; nothing here runs for other visitors. */
const v = new URL(import.meta.url).search;
const S = await import('./store.mjs' + v);
const {t, h, lang, dialog, toast} = await import('./ui.mjs' + v);
const {pageHref, notesHere} = await import('./core.mjs' + v);

let bar = null, store = null, waiting = {progress: 0, notes: 0, stuck: 0};

function place() {
  const line = innerHeight * 0.35;
  let anchor = null;
  for (const el of document.querySelectorAll('[id]')) { const r = el.getBoundingClientRect(); if (r.height && r.top <= line && r.bottom > line && !el.closest('integ-family-bar')) anchor = {id: el.id, dy: Math.round(r.top)}; }
  return {anchor};
}
const login = () => S.startLogin(lang(), place());

export async function prompt() {
  if (store && store.state !== 'expired' && store.state !== 'other') return;
  const online = navigator.onLine !== false;
  const go = await dialog(t('loginTitle'), close => [
    h('p', null, t('login1')),
    t('loginNotes') && h('p', null, t('loginNotes')),
    h('p', null, t('login2')),
    h('p', {class: 'dim'}, online ? t('loginHow') : t('offlineLogin')),
    h('p', {class: 'dim'}, h('a', {href: pageHref('/reader-privacy/', lang())}, t('privacy'))),
    h('div', {class: 'row'}, h('button', {type: 'button', class: 'main', disabled: !online, autofocus: online, onclick: () => close(true)}, t('login')),
      h('button', {type: 'button', onclick: () => close()}, t('loginLater')))].filter(Boolean));
  if (go) login();
}

async function signOut() {
  if (navigator.onLine !== false) await store.sync();
  const w = await store.waiting(), n = w.progress + w.notes;
  const go = await dialog(t('outTitle'), close => [
    h('p', null, t('outText')), n ? h('p', {role: 'alert'}, h('strong', null, t('outWaiting', n))) : null,
    h('div', {class: 'row'}, h('button', {type: 'button', class: n ? 'hot' : 'main', onclick: () => close(true)}, n ? t('outAnyway') : t('out')),
      h('button', {type: 'button', onclick: () => close()}, t('cancel')))].filter(Boolean));
  if (!go) return;
  await S.logout(store);
  location.reload();
}

function paintBar() {
  if (!bar || !store) return;
  const n = waiting.progress + waiting.notes, items = [{label: t('myReading'), href: pageHref('/my-reading/', lang())}, {label: t('offline'), href: pageHref('/offline/', lang())}];
  if (store.state === 'expired' || store.state === 'other') items.push({label: t(store.state), onSelect: login});
  else if (n && store.state === 'offline') items.push({label: t('waiting', n), onSelect: () => store.sync()});
  items.push({label: t('manage'), href: 'https://auth.integ.life/account'});
  bar.account = {name: store.reader.name || t('reader'), items, onSignOut: signOut};
}
let painted = '';
async function refresh() {
  if (store.closed) return;
  waiting = await store.waiting();
  const state = store.state === 'syncing' ? painted.split('|')[0] : store.state;
  const key = [state, state === 'offline' ? waiting.progress + waiting.notes : 0, store.reader.name, lang()].join('|'); // only what the menu shows
  if (key !== painted) { painted = key; paintBar(); }
}

function returnToPlace(p) {
  if (!p || p.path !== location.pathname) return;
  // Pages fill in their text after loading, so the place is taken again until it holds still.
  const set = () => {
    const el = p.anchor && document.getElementById(p.anchor.id);
    scrollTo({top: el ? scrollY + el.getBoundingClientRect().top - p.anchor.dy : p.y, behavior: 'instant'});
  };
  let left = true;
  for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(type, () => { left = false; }, {once: true, passive: true});
  for (const ms of [0, 200, 700, 1500]) setTimeout(() => { if (left) set(); }, ms);
}

export async function start(theBar) {
  bar = theBar;
  const back = S.loginPending();
  if (S.logoutDue() && !back) { await S.finishLogout(); if (!S.hint()) return null; }
  let who = S.hint(), leftover = null;
  if (back) {
    returnToPlace(back);
    try { ({reader: who, leftover} = await S.whoAmI()); } catch (e) {
      toast(t(e.status === 401 ? 'loginFailed' : 'offlineLogin'), {label: t('login'), go: login}, 15000);
      if (!who) return null;
    }
  }
  if (!who) return null;
  try { store = await S.ReaderStore.open(who); } catch (e) { toast(t('noStore'), null, 15000); return null; }
  if (back && !leftover && who) toast(t('welcome'));
  leftover = leftover || S.leftBehind(who.id);
  if (leftover) toast(t('left', leftover.progress + leftover.notes), {label: t('leftDrop'), go: S.dropLeftover}, 30000);
  store.addEventListener('change', refresh);
  store.addEventListener('state', refresh);
  store.addEventListener('signout', () => location.reload());
  new MutationObserver(() => { painted = ''; refresh(); }).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  await refresh();
  const {listMarks} = await import('./marks.mjs' + v);
  const {track} = await import('./progress.mjs' + v);
  listMarks(store);
  const tracker = await track(store);
  window.KGReader = {store, tracker}; // tests, and the "my reading" page
  // The server says whether notes are on; until it has answered once there are none to show.
  let asked = false;
  const notes = async () => {
    if (asked || store.mode === 'off' || !notesHere(location.pathname)) return;
    asked = true;
    const {startNotes} = await import('./notes.mjs' + v);
    window.KGReader.notes = await startNotes(store);
  };
  store.addEventListener('state', notes);
  await notes();
  let rated = false;
  const rating = async () => {
    if (rated || !store.rating || !tracker || !notesHere(location.pathname)) return; // essays: pages with parts to read
    rated = true;
    await (await import('./rating.mjs' + v)).startRating(store);
  };
  store.addEventListener('state', rating);
  await rating();
  store.watch();
  dispatchEvent(new Event('kg-reader'));
  return store;
}
