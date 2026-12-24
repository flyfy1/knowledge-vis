/* Integ Life family bar (@integ-life/ui 0.8.2, vendor/integ-ui-0.8.2/) on every published page (specs/family-bar.md).
   scripts/inject-family-bar.cjs puts <integ-family-bar product="knowledge"> at the start of <body> and loads this
   module; it is never added to source pages. Layout: [logo ▾ | Knowledge Graph] … [language] [Sign in or account]. No
   appearance control (the pages have one fixed look each).
   - Language goes through the page's own 中 | EN buttons ([data-lang], now hidden): on published pages the
     build-lang-pages.cjs head script turns that click into a move to the other URL (/<path> ↔ /en/<path>); on
     unpinned pages the page's own handler re-renders in place. The bar follows <html lang>.
   - The bar takes the dark palette on dark pages and the light one on light pages (from the body background). */
import { uiVersion } from '/vendor/integ-ui-0.8.2/static.js';

const bar = document.querySelector('integ-family-bar');
const root = document.documentElement;
const OPTIONS = [{ value: 'zh', label: '中文' }, { value: 'en', label: 'English' }];

function current() {
  const pinned = root.getAttribute('data-lang-url');
  if (pinned === 'zh' || pinned === 'en') return pinned;
  return /^zh/i.test(root.lang || '') ? 'zh' : 'en';
}
// The page's own language control: #langToggle on most pages, a few pages name it differently.
function pageButton(value) {
  return document.querySelector('#langToggle [data-lang="' + value + '"]') ||
    [...document.querySelectorAll('button[data-lang="' + value + '"], a[data-lang="' + value + '"]')].find(el => !bar.contains(el)) || null;
}
function setLanguage(value) {
  if (value === current()) return;
  const button = pageButton(value);
  if (button) { button.click(); return; }
  // No page control: published pages move to the other URL, unpinned ones store the choice and reload.
  const pinned = root.getAttribute('data-lang-url');
  if (pinned) {
    const path = location.pathname;
    location.href = (value === 'en' ? '/en' + path : path.replace(/^\/en(?=\/)/, '')) + location.search + location.hash;
    return;
  }
  try { localStorage.setItem('knowledge-lang', value); } catch (e) { /* private mode */ }
  location.reload();
}
function sync() {
  const value = current();
  if (bar.getAttribute('locale') !== value) bar.setAttribute('locale', value);
  bar.setAttribute('name', value === 'zh' ? '知识图谱' : 'Knowledge Graph');
  // Pages served under /en/ from one file for both languages (my-reading, reader-privacy, offline).
  if (/^\/en\//.test(location.pathname)) bar.setAttribute('home-href', '/en/');
  bar.language = { value, options: OPTIONS, onChange: setLanguage };
}
function dark() {
  // First non-transparent background of body or html; the pages are mostly dark, a few lessons are paper-light.
  const lum = value => {
    const m = value.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const [r, g, b, a = 1] = m[1].split(',').map(Number);
    return a === 0 ? null : 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  for (const el of [document.body, root]) {
    const l = lum(getComputedStyle(el).backgroundColor);
    if (l != null) return l < 128;
  }
  // No background colour (a gradient or image, or none): light body text means a dark page.
  const text = lum(getComputedStyle(document.body).color);
  return text != null && text > 160;
}

// The way to /offline/ from every page: a line in the site menu (behind the logo), which readers have with and without
// a login. The bar draws itself anew at every change, so the line is put back each time.
function offlineEntry() {
  const after = bar.querySelector('.il-current-product');
  if (!after || bar.querySelector('.kg-offline-link')) return;
  const a = document.createElement('a'), zh = current() === 'zh';
  a.className = 'il-current-product kg-offline-link';
  a.href = (zh ? '' : '/en') + '/offline/';
  a.textContent = zh ? '存到本机，没网也能看' : 'Save for offline';
  after.after(a);
}

// Reader accounts (specs/reader-accounts.md). For everybody else this is a button and nothing more: reader/ is loaded
// when somebody presses it, is logged in on this device, or has just come back from the login page.
const READER = 'rd-d9a5d6b2e2'; // bump with any change in reader/ (tests/reader-core.cjs checks it)
const readerModule = () => import('/reader/main.mjs?v=' + READER);
function setUpReader() {
  window.KG_READER_V = READER;
  const get = (area, key) => { try { return window[area].getItem(key); } catch (e) { return null; } };
  const who = get('localStorage', 'kg-reader');
  bar.signIn = { onClick: () => readerModule().then(m => m.prompt()) };
  if (who) { try { bar.account = { name: JSON.parse(who).name || '·', items: [], onSignOut: null }; } catch (e) { /* the module sorts it out */ } }
  if (who || get('localStorage', 'kg-reader-logout') || get('sessionStorage', 'kg-reader-login')) {
    readerModule().then(m => m.start(bar)).then(store => { if (!store) bar.account = null; }).catch(() => { /* offline before the first save */ });
  }
}

// Elements moved off the bar by clearBar(): element -> {top (px, as authored), fixed}.
const moved = new Map();

if (bar && window.top !== window.self) {
  bar.remove();
} else if (bar) {
  if (dark()) root.dataset.integTheme = 'dark';
  if (bar.getAttribute('variant') !== 'floating') {
    pull();
    // The chapter rail pads <body> on wide screens and toggles that with a class (collapse / expand).
    new MutationObserver(pull).observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] });
    addEventListener('resize', pull);
    document.body.addEventListener('transitionend', pull);
  }
  // Hide the page's own 中 | EN group (#langToggle, .lang-toggle, .lang or a bare pair): the bar is the one language
  // control. Only a container that holds nothing but language buttons is hidden; a lone pair inside a bigger block
  // is hidden button by button.
  for (const button of document.querySelectorAll('button[data-lang="en"]')) {
    if (bar.contains(button)) continue;
    const group = button.parentElement;
    const only = group && group !== document.body && [...group.children].every(el => el.matches('button[data-lang]'));
    if (only) group.classList.add('kg-lang-hidden');
    else document.querySelectorAll('button[data-lang]').forEach(el => { if (el.parentElement === group) el.classList.add('kg-lang-hidden'); });
  }
  sync();
  setUpReader();
  offlineEntry();
  new MutationObserver(offlineEntry).observe(bar, { childList: true });
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['lang'] });
  root.classList.add('kg-family-bar');
  root.dataset.familyBar = uiVersion;
  if (bar.getAttribute('variant') !== 'floating') {
    clearBar();
    addEventListener('load', () => { pull(); clearBar(); });
    setTimeout(() => { pull(); clearBar(); }, 1500);
  }
}

// A body margin or padding would inset the full-width bar; pull it back out to the viewport edges.
function pull() {
  const s = getComputedStyle(document.body);
  const px = k => parseFloat(s[k]) || 0;
  const top = px('marginTop') + px('paddingTop'), left = px('marginLeft') + px('paddingLeft'), right = px('marginRight') + px('paddingRight');
  const value = top || left || right ? `-${top}px -${right}px 0 -${left}px` : '';
  if (bar.style.getPropertyValue('--kg-bar-pull') !== value) {
    if (value) bar.style.setProperty('--kg-bar-pull', value); else bar.style.removeProperty('--kg-bar-pull');
  }
}

// Many pages pin their own top row (back link + 中 | EN) with position:absolute/fixed at top:0 against the viewport,
// which would sit on the bar. Move such elements down by the bar's height: absolute ones once (they scroll with
// the page, as the bar does), fixed ones by the part of the bar still on screen (so they reach top:0 once the bar
// has scrolled away). Backgrounds (negative z-index, or as tall as the viewport) and anything inside a positioned
// container are left alone.
function clearBar() {
  const box = bar.querySelector('.il-family-bar');
  if (!box) return;
  // In document coordinates, so a page opened scrolled (an #anchor) is measured the same way.
  const r0 = box.getBoundingClientRect();
  const b = { top: r0.top + scrollY, bottom: r0.bottom + scrollY };
  const fresh = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (moved.has(el) || bar.contains(el)) continue;
    const s = getComputedStyle(el);
    if (s.position !== 'absolute' && s.position !== 'fixed') continue;
    if ([...moved.keys()].some(m => m.contains(el))) continue;
    const rv = el.getBoundingClientRect();
    // A fixed element is compared where it sits with the page at the top; an absolute one where it is in the page.
    const dy = s.position === 'fixed' ? 0 : scrollY;
    const r = { top: rv.top + dy, bottom: rv.bottom + dy, width: rv.width, height: rv.height };
    // Fixed elements that start just below the bar's place (the chapter rail at top:68px, laid out for a page
    // without a bar) move too, so the page's own top row, now under the bar, does not run into them.
    const reach = s.position === 'fixed' ? 40 : 0;
    if (!r.width || !r.height || r.top >= b.bottom + reach || r.bottom <= b.top || r.height >= innerHeight * 0.9) continue;
    if ((parseInt(s.zIndex, 10) || 0) < 0 || s.display === 'none' || s.visibility === 'hidden') continue;
    if (s.position === 'absolute') {
      // Only against the initial containing block: no positioned ancestor.
      let p = el.parentElement, positioned = false;
      for (; p && p !== root; p = p.parentElement) if (getComputedStyle(p).position !== 'static' || getComputedStyle(p).transform !== 'none') { positioned = true; break; }
      if (positioned) continue;
    }
    const top = parseFloat(s.top);
    if (!Number.isFinite(top)) continue;
    moved.set(el, { top, fixed: s.position === 'fixed' });
    fresh.push(el);
  }
  for (const el of fresh) { const m = moved.get(el); if (!m.fixed) el.style.top = (m.top + b.bottom) + 'px'; }
  if (fresh.some(el => moved.get(el).fixed)) { if (!clearBar.listening) { clearBar.listening = true; addEventListener('scroll', follow, { passive: true }); addEventListener('resize', follow); } }
  follow();
}
function follow() {
  const box = bar.querySelector('.il-family-bar');
  const under = box ? Math.max(0, box.getBoundingClientRect().bottom) : 0;
  for (const [el, m] of moved) if (m.fixed) el.style.top = (m.top + under) + 'px';
}
