/* Reader accounts: what readers write, as page content (specs/reader-accounts.md "User text"). Text nodes only: nothing a
   reader writes is ever read as HTML. Web addresses become links that search engines do not follow. */
const v = new URL(import.meta.url).search;
const {linkParts} = await import('./core.mjs' + v);
const {h} = await import('./ui.mjs' + v);
export const bodyNodes = body => linkParts(body).map(p => p.href ? h('a', {href: p.href, rel: 'nofollow ugc noopener', target: '_blank'}, p.text) : p.text);
