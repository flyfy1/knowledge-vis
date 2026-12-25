'use strict';
/* search/text-search.mjs: words of a query, order of the pages, excerpts. node tests/text-search.cjs */
const assert = require('node:assert/strict'), path = require('node:path'), {pathToFileURL} = require('node:url');
(async () => {
  const T = await import(pathToFileURL(path.join(__dirname, '../search/text-search.mjs')).href);
  const words = q => T.terms(q).filter(x => x.w === 1).map(x => x.t);
  assert.deepEqual(words('方差和标准差的区别'), ['方差', '标准差']);
  assert.ok(!T.terms('标准差').some(x => x.t === '差'), 'no lone character');
  assert.deepEqual(words('What is a Carnot cycle?'), ['carnot', 'cycle']);
  assert.deepEqual(words('what is this'), ['what', 'is', 'this'], 'only empty words: kept');
  assert.equal(T.plain('a<sup>2</sup> &lt;b&gt;<br>c'), 'a2 <b> c');
  const page = (url, title, ...s) => ({url, title, sections: s.map(([id, t, text]) => ({id, title: t, text}))});
  const index = T.prepare([
    page('/a/', '游走', ['', '', '开头'], ['ch2', '标准差', '标准差是方差的平方根。']), page('/b/', '杂谈', ['', '', '一个标准，两个差别。']),
    page('/en/c/', 'Carnot cycle', ['', '', 'Heat engines.'], ['s1', 'Steps', 'The <b> Carnot cycle has four steps.']), page('/en/d/', 'Cars', ['', '', 'The engine cycles. Scarnot.'])]);
  const urls = q => T.search(index, q).results.map(r => r.id);
  assert.equal(urls('标准差')[0], '/a/');
  assert.deepEqual(urls('carnot'), ['/en/c/'], 'only at the start of a word');
  assert.equal(urls('carnot cycle')[0], '/en/c/');
  assert.deepEqual(urls(''), []); assert.deepEqual(urls('zebra'), []);
  const d = await T.search(index, 'carnot cycle').results[0].data();
  assert.equal(d.sub_results[0].url, '/en/c/#s1');
  assert.ok(d.sub_results[0].excerpt.includes('&lt;b&gt;') && /<mark>Carnot cycle<\/mark>/.test(d.sub_results[0].excerpt), d.sub_results[0].excerpt);
  console.log('text-search: ok');
})().catch(e => { console.error(e); process.exit(1); });
