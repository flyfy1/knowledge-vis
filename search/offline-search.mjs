/* The full-text search of a device that holds the sources (specs/offline.md "Search without an index"). With the source
   pack saved, the worker answers /pagefind/pagefind.js with this file: same calls, same shape of results, no index. The text
   comes from the stored content files of the page's language (or of the language that is stored). */
import {plain, prepare, search as find} from '/search/text-search.mjs';

const PACK = 'visual-pack-v1', AT = '/__pack/';
const open = async (h, gz) => { // gz: the file itself is one, as published
  const r = (await caches.match(AT + h, {cacheName: PACK})) || await caches.match(AT + h, {cacheName: 'visual-pack-gz-v1'});
  if (!r) throw new Error('missing in the pack: ' + h);
  return gz || r.headers.get('X-Gz') ? new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json() : r.json();
};

/* The running text of a content file, by section. Directives, attributes and marks go; names of pages in [[…]] stay. */
export function sections(md, titles) {
  const out = [{id: '', title: '', text: ''}], chrome = /^(?:site\.|nav|toc|back|foot|lang|doc\.|meta\.|u\.)/i;
  const clean = s => plain(s.replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (m, to, text) => text || titles.get(to.split('#')[0]) || '')
    .replace(/\s\{[#.\w][^{}]*\}\s*$/, '').replace(/^\s*(?:[-+>]|\d+\.)\s+/, '').replace(/\*\*|\\(?=\W)|`/g, '').replace(/\{\w+\}/g, ' '));
  let block = '';
  for (const line of md.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n')) {
    const d = line.match(/^:::\s*(\w+)?/);
    if (d) { block = d[1] || ''; continue; }
    const h = line.match(/^#{1,2}\s+(.*?)\s*(?:\{#([\w-]+)[^}]*\})?\s*$/);
    if (h) { if (h[2] === 'hero') out[0].title = clean(h[1]); else out.push({id: h[2] || '', title: clean(h[1]), text: ''}); continue; }
    let text = line;
    const kv = /^(?:strings|html|lab|diagram|footer)$/.test(block) && line.match(/^([\w.:-]+):\s+(.*)$/);
    if (kv) { if (chrome.test(kv[1]) || kv[2].length < 9) continue; text = kv[2].replace(/^"(.*)"$/, '$1'); }
    text = clean(text);
    if (text) out[out.length - 1].text += (out[out.length - 1].text ? ' ' : '') + text;
  }
  return out;
}

let indexP = null;
async function load() {
  const active = await (await caches.match(AT + 'active', {cacheName: PACK})).json(), files = active.files;
  const page = globalThis.document && /^en/i.test(document.documentElement.lang) ? 'en' : 'zh';
  const lang = active.langs.includes(page) ? page : active.langs[0], site = await open(files['/offline-src/site.json']);
  const titles = new Map(site.rows.map(r => [r.slug, r.title[lang] || r.title.zh || ''])), start = '/offline-src/' + lang + '/', pages = [];
  const todo = Object.keys(files).filter(f => f.startsWith(start)), byPath = new Map(site.rows.map(r => [r.path, r]));
  // A few at a time, so that typing stays smooth on a phone.
  for (let i = 0; i < todo.length; i += 12) {
    pages.push(...await Promise.all(todo.slice(i, i + 12).map(async f => {
      const path = decodeURIComponent(f.slice(start.length).replace(/\.json\.gz$/, '')) + '/', row = byPath.get(path);
      return row && {url: (lang === 'en' ? '/en/' : '/') + path, title: row.title[lang] || row.title.zh, sections: sections((await open(files[f], true))['content.' + lang + '.md'], titles)};
    })));
    await new Promise(r => setTimeout(r));
  }
  return prepare(pages.filter(Boolean));
}
export const init = () => (indexP = indexP || load().catch(e => { indexP = null; throw e; }));
export const options = async () => { init().catch(() => {}); };
export const mergeIndex = async () => {}; // one language at a time
export const search = async query => find(await init(), String(query || ''));
export const preload = async () => {};
