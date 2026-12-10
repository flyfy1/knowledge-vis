#!/usr/bin/env node
/* Publication step (specs/site-meta.md): add favicon links, canonical / description / Open Graph /
   Twitter tags and the cross-site footer to a disposable publication package, never to source pages.
   Run by deploy-pi.py and the Pages workflow after inject-google-analytics.cjs, before build-sitemap.cjs. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const ORIGIN = 'https://knowledge.integ.life';
const OMIT = new Set(['.git', '.github', '.agent', '.runs', '.claude', 'node_modules', 'specs', 'docs', 'worklog', 'tests', 'evidence', 'provenance', 'authorship', 'templates', 'scripts', 'deploy', 'platform-shots', 'platform-review-shots']);
// ?v= busts Cloudflare's 4 h cache of the card and social scrapers' caches; bump it whenever og-image.png changes.
const OG_IMAGE = {url: ORIGIN + '/og-image.png?v=kg-261210', width: 1200, height: 630};
const HEAD_START = '<!-- site-meta -->', HEAD_END = '<!-- /site-meta -->';
const FOOT_START = '<!-- site-sisters -->', FOOT_END = '<!-- /site-sisters -->';
const ICONS = '<link rel="icon" href="/favicon.ico" sizes="32x32">\n<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n';
// Cross-site footer on explainer pages. Only the lab link carries ?from=visual (common brief).
// Both languages are in the markup; CSS shows the one matching <html lang>, which the pages' own toggles update.
const SISTERS = [
  {url: 'https://lab.integ.life/?from=visual', en: 'Lab: new experiments', zh: '实验室：新玩意儿'},
  {url: 'https://elements.integ.life/', en: 'Elements: hear the periodic table', zh: '元素周期表：点一下听读音'},
  {url: 'https://tools.integ.life/', en: 'Tools: quick browser utilities', zh: '在线小工具'},
  {url: 'https://games.integ.life/', en: 'Games & tiny toys', zh: '小游戏和解压玩具'},
];
const FOOTER = FOOT_START + '\n<footer class="integ-sisters" aria-label="Integ Life">' +
  '<style>.integ-sisters{box-sizing:border-box;max-width:960px;margin:48px auto 0;padding:14px 16px calc(84px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(128,128,128,.3);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;text-align:center;opacity:.85;clear:both}' +
  '.integ-sisters p{margin:0 0 4px;font-size:13px;opacity:.8}.integ-sisters ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:0 8px}' +
  '.integ-sisters a{display:inline-flex;align-items:center;min-height:44px;padding:0 8px;color:inherit;text-decoration:underline;text-underline-offset:3px}' +
  'html[lang^="zh"] .integ-sisters [lang="en"],html:not([lang^="zh"]) .integ-sisters [lang="zh-CN"]{display:none}</style>' +
  '<p><span lang="en">More from Integ Life</span><span lang="zh-CN">Integ Life 的其他作品</span></p><ul>' +
  SISTERS.map(s => '<li><a href="' + s.url + '"><span lang="en">' + s.en + '</span><span lang="zh-CN">' + s.zh + '</span></a></li>').join('') +
  '</ul></footer>\n' + FOOT_END + '\n';
// A page with one URL per language (build-lang-pages.cjs, <html data-lang-url>) gets the footer in its language only.
const footerFor = only => !only ? FOOTER : FOOTER
  .replace(only === 'en' ? /<span lang="zh-CN">[^<]*<\/span>/g : /<span lang="en">[^<]*<\/span>/g, '')
  .replace(/html\[lang\^="zh"\] \.integ-sisters \[lang="en"\],html:not\(\[lang\^="zh"\]\) \.integ-sisters \[lang="zh-CN"\]\{display:none\}/, '');
const EN = '/en/';

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function unesc(s) { return String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'); }
function stripBlock(html, start, end) {
  const i = html.indexOf(start); if (i < 0) return html;
  const j = html.indexOf(end, i); if (j < 0) throw new Error('Unterminated ' + start);
  return html.slice(0, i) + html.slice(j + end.length).replace(/^\n/, '');
}
// Registered pages: dir route -> {canonical route, description}. Alternate editions point at the original
// path, as build-sitemap.cjs lists only originals.
function registryRoutes(root) {
  const file = path.join(root, 'site-registry.json');
  const routes = new Map();
  if (!fs.existsSync(file)) return routes;
  for (const pg of Object.values(JSON.parse(fs.readFileSync(file, 'utf8')).pages || {})) {
    if (pg.status !== 'live' || !pg.path) continue;
    const canonical = '/' + pg.path.replace(/^\/+/, '');
    // Footer only on scrolling explainers; demos and tools (atlas, leetcode index) are full-screen apps.
    const entry = {canonical, desc: pg.desc || {}, footer: pg.kind === 'lesson' || pg.kind === 'essay'};
    routes.set(canonical, entry);
    for (const rel of [pg.href, ...Object.values(pg.editions || {})]) if (rel && /\/$/.test(rel)) routes.set('/' + rel.replace(/^\/+/, ''), entry);
  }
  return routes;
}
// LeetCode lessons are registered in leetcode/problems.config.js; used only for missing descriptions.
function leetcodeDescriptions(root) {
  const file = path.join(root, 'leetcode', 'problems.config.js');
  const out = new Map();
  if (!fs.existsSync(file)) return out;
  const sandbox = {window: {}};
  require('node:vm').runInNewContext(fs.readFileSync(file, 'utf8'), sandbox);
  for (const p of sandbox.window.LEETCODE_PROBLEMS || []) {
    if (!p || !p.path || !p.title || !p.desc) continue;
    const one = l => (p.title[l] && p.desc[l]) ? 'LeetCode ' + p.id + ' ' + p.title[l] + (l === 'zh' ? '：' : ': ') + p.desc[l] : '';
    out.set('/leetcode/' + p.path.replace(/^\/+/, ''), {zh: one('zh'), en: one('en')});
  }
  return out;
}
function inject(root) {
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, '.git'))) throw new Error('Refusing to mutate a Git checkout; use an exported publication package.');
  for (const f of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'og-image.png']) if (!fs.existsSync(path.join(root, f))) throw new Error('Missing ' + f);
  const registry = registryRoutes(root);
  const realRoot = fs.realpathSync(root);
  const leetcode = leetcodeDescriptions(root);
  const stats = {pages: 0, meta: 0, described: 0, undescribed: [], footers: 0};
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      if (entry.name.startsWith('.') || OMIT.has(entry.name)) continue;
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { walk(file); continue; }
      if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
      let html = fs.readFileSync(file, 'utf8');
      if (!/<head\b/i.test(html) || /<meta\b[^>]*http-equiv=["']refresh["']/i.test(html)) continue;
      const relative = path.relative(root, file).split(path.sep).join('/');
      if (!/^[a-zA-Z0-9/_\.\-]+$/.test(relative)) throw new Error('Unsupported public path: ' + relative);
      const route = '/' + relative.replace(/index\.html$/, '');
      html = stripBlock(stripBlock(html, HEAD_START, HEAD_END), FOOT_START, FOOT_END);
      // Placeholder icons (href="data:...") only silenced the /favicon.ico request; replace them.
      html = html.replace(/<link\b[^>]*\brel=["'](?:shortcut )?icon["'][^>]*\bhref=["']data:[^"']*["'][^>]*>\s*/gi, '');
      const hasIcon = /<link\b[^>]*\brel=["'](?:shortcut )?icon["']/i.test(html);
      let head = hasIcon ? '' : ICONS;
      const template = entry.name === 'layout.html' || entry.name === '404.html' || html.includes('{{title}}');
      const noindex = /<meta\b[^>]*name=["']robots["'][^>]*noindex/i.test(html);
      // English tree (build-lang-pages.cjs): /en/<path> is registered as <path>; its canonical stays inside /en/
      // when the canonical page has an English version of its own.
      const inEn = route.startsWith(EN), site = inEn ? route.slice(EN.length - 1) : route;
      const reg = registry.get(site);
      const isPage = r => { try { const f = path.join(realRoot, r.slice(1) + (r.endsWith('/') ? 'index.html' : '')); return fs.realpathSync(f) === f; } catch (_) { return false; } };
      const only = (html.match(/<html\b[^>]*\bdata-lang-url="(zh|en)"/i) || [])[1] || '';
      if (!template && !noindex) {
        const lang = ((html.match(/<html\b[^>]*\blang=["']([^"']+)/i) || [])[1] || 'en');
        const title = unesc(((html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || '').trim()) || (/^zh/i.test(lang) ? '知识图谱' : 'Knowledge Graph');
        const descTag = html.match(/<meta\b[^>]*\bname=["']description["'][^>]*>/i);
        let desc = descTag ? unesc(((descTag[0].match(/\bcontent=["']([^"']*)["']/i) || [])[1] || '').trim()) : '';
        const source = reg ? reg.desc : leetcode.get(site);
        if (!desc && source) {
          desc = (/^zh/i.test(lang) ? source.zh || source.en : source.en || source.zh) || '';
          if (desc && descTag) html = html.replace(descTag[0], descTag[0].replace(/\bcontent=["'][^"']*["']/i, 'content="' + esc(desc) + '"'));
          else if (desc) head += '<meta name="description" content="' + esc(desc) + '">\n';
        }
        if (desc) stats.described++; else stats.undescribed.push(route);
        const target = reg ? reg.canonical : site;
        const url = ORIGIN + (inEn && isPage('/en' + target) ? '/en' + target : target);
        if (!/<link\b[^>]*\brel=["']canonical["']/i.test(html)) head += '<link rel="canonical" href="' + esc(url) + '">\n';
        if (!/<meta\b[^>]*property=["']og:/i.test(html)) {
          const tags = [['og:type', reg ? 'article' : 'website'], ['og:site_name', /^zh/i.test(lang) ? '知识图谱 · Knowledge Graph' : 'Knowledge Graph'], ['og:title', title], ['og:url', url]];
          if (desc) tags.push(['og:description', desc]);
          tags.push(['og:image', OG_IMAGE.url], ['og:image:width', OG_IMAGE.width], ['og:image:height', OG_IMAGE.height]);
          head += tags.map(([k, v]) => '<meta property="' + k + '" content="' + esc(v) + '">\n').join('');
          const tw = [['twitter:card', 'summary_large_image'], ['twitter:title', title]];
          if (desc) tw.push(['twitter:description', desc]);
          tw.push(['twitter:image', OG_IMAGE.url]);
          head += tw.map(([k, v]) => '<meta name="' + k + '" content="' + esc(v) + '">\n').join('');
        }
        stats.meta++;
      }
      if (head) {
        html = html.replace(/<\/head\s*>/i, HEAD_START + '\n' + head + HEAD_END + '\n</head>');
        if (!html.includes(HEAD_START)) throw new Error('Missing head end: ' + relative);
      }
      if (reg && reg.footer && !template && !noindex && /<\/body\s*>/i.test(html)) {
        const at = html.search(/<\/body\s*>(?![\s\S]*<\/body\s*>)/i);
        html = html.slice(0, at) + footerFor(only) + html.slice(at);
        stats.footers++;
      }
      fs.writeFileSync(file, html);
      stats.pages++;
    }
  }
  walk(root);
  return stats;
}
module.exports = {inject, FOOTER};
if (require.main === module) {
  if (process.argv.length !== 3) throw new Error('Usage: node scripts/inject-site-meta.cjs <exported-site-directory>');
  const s = inject(process.argv[2]);
  console.log(JSON.stringify({pages: s.pages, meta: s.meta, described: s.described, undescribed: s.undescribed.length, footers: s.footers}));
}
