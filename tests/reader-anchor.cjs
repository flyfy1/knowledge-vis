'use strict';
/* Where notes attach (specs/reader-accounts.md "Anchors"): changed text, repeated phrases, Chinese, white space, text
   across elements. Run by deploy-pi.py. */
const assert = require('node:assert/strict');
const path = require('node:path');

(async () => {
  const A = await import(path.join(__dirname, '../reader/anchor.mjs'));
  const nodes = (...texts) => texts.map(data => ({data}));
  // Makes a note on the n-th occurrence of a phrase and looks for it in another text. Returns the found text with marks.
  const note = (texts, phrase, n = 0) => {
    const index = A.buildIndex(nodes(...texts)), q = A.squash(phrase);
    let at = -1;
    for (let i = 0; i <= n; i++) at = index.text.indexOf(q, at + 1);
    assert.ok(at >= 0, 'the phrase is in the text');
    return A.describe(index, at, at + q.length, phrase, 'ch1');
  };
  const find = (texts, sel) => {
    const index = A.buildIndex(nodes(...texts)), hit = A.locate(index, sel);
    return hit && {...hit, text: index.text.slice(hit.start, hit.end), before: index.text.slice(Math.max(0, hit.start - 6), hit.start)};
  };

  // Unchanged text, across elements and paragraphs, and with other line breaks.
  const zh = ['电阻', '阻碍电流。', '\n  ', '电压越高，', '电流越大；电阻越大，电流越小。', '这就是欧姆定律。'];
  const across = note(zh, '电流。 电压越高，电流越大');
  assert.equal(find(zh, across).text, '电流。电压越高，电流越大');
  assert.equal(find(['电阻阻碍 电流。\n\n电压越高，\u200b电流越大；电阻越大，电流越小。这就是欧姆定律。'], across).text, '电流。电压越高，电流越大');

  // Text put in before it, or changed elsewhere: it moves along.
  const s1 = note(zh, '电阻越大');
  assert.equal(find(['新加的一整段话，放在最前面。', ...zh], s1).text, '电阻越大');
  assert.equal(find([...zh.slice(0, 4), '电流越大；电阻越大，电流越小。', '这一句整个换掉了，和原来不一样。'], s1).text, '电阻越大');

  // The words themselves changed, if only by one character: unattached, never on the nearest similar words.
  assert.equal(find(zh.map(s => s.replace('电阻越大', '电阻愈大')), s1), null);
  assert.equal(find(['完全不同的文字。'], s1), null);
  assert.equal(find([], s1), null);

  // A repeated phrase: the right one, also when it moves, and none when the right one is gone.
  const rep = ['First, the current flows through the lamp and heats it. ', 'Then the current flows through the coil and turns the motor. ', 'At last the current flows through the wire and returns home.'];
  const second = note(rep, 'the current flows', 1);
  assert.equal(find(rep, second).before.slice(-5), '.Then');
  assert.equal(find(['Something new at the start. ', ...rep], second).before.slice(-5), '.Then');
  assert.equal(find([rep[0], rep[2]], second), null, 'its sentence was deleted: not on one of the others');
  assert.equal(find([rep[2], rep[1], rep[0]], second).before.slice(-4), 'Then', 'sentences in another order');

  // A short word, everywhere, with its surroundings rewritten: unattached.
  const short = note(['The heat goes from hot to cold because it can.'], 'heat');
  assert.equal(find(['Nothing here is alike. Some heat remains anyway, somewhere else entirely, for other reasons.'], short), null);
  // A long phrase that occurs once survives a rewrite around it; the same phrase twice does not.
  const long = note(['Before this. Energy is neither created nor destroyed. After that.'], 'Energy is neither created nor destroyed');
  assert.equal(find(['In other words entirely: Energy is neither created nor destroyed, as every engineer knows.'], long).text, 'Energyisneithercreatednordestroyed');
  assert.equal(find(['One: Energy is neither created nor destroyed, he said. Two: Energy is neither created nor destroyed, she said.'], long), null);

  // Tables: the same number in many cells with the same cells around it.
  const table = ['10', '20', '30', '10', '20', '30', '10', '20', '30', '10', '20', '30', '10', '20', '30', '10', '20', '30', '10', '20', '30', '10', '20', '30', '10', '20', '30', '10', '20', '30', '10', '20', '30', '10', '20', '30'];
  const cell = note(table, '20', 5);
  assert.equal(find(table, cell).start, cell.start, 'unmoved: the very cell');
  assert.equal(find(['7', ...table], cell), null, 'moved among identical rows: unattached');

  // Positions and places agree, and never sit on a boundary's wrong side.
  const list = nodes('  a b ', '\n', 'c  d', '', ' e'), index = A.buildIndex(list);
  assert.equal(index.text, 'abcde');
  assert.deepEqual(A.toPlace(index, 2), {node: list[2], offset: 0}); assert.deepEqual(A.toPlace(index, 2, true), {node: list[0], offset: 5});
  assert.equal(A.toPlace(index, 5), null); assert.deepEqual(A.toPlace(index, 5, true), {node: list[4], offset: 2});
  for (let i = 0; i < 5; i++) { const p = A.toPlace(index, i); assert.equal(A.toPosition(index, p.node, p.offset), i); }
  assert.equal(A.toPosition(index, {data: 'x'}, 0), -1);

  // Overlaps: every stretch once, with everything that lies on it.
  assert.deepEqual(A.pieces([{id: 'a', start: 0, end: 10}, {id: 'b', start: 5, end: 15}, {id: 'c', start: 20, end: 22}]),
    [{start: 0, end: 5, ids: ['a']}, {start: 5, end: 10, ids: ['a', 'b']}, {start: 10, end: 15, ids: ['b']}, {start: 20, end: 22, ids: ['c']}]);

  // Fast enough for a long page with many notes.
  const big = nodes(...Array.from({length: 4000}, (_, i) => '第' + i + '段讲的是热从高温的地方流向低温的地方，中间隔着一层材料。')), bigIndex = A.buildIndex(big), t = Date.now();
  for (let i = 0; i < 200; i++) { const q = '第' + i * 19 + '段讲的是'; const at = bigIndex.text.indexOf(q); assert.equal(A.locate(bigIndex, A.describe(bigIndex, at, at + q.length, q)).start, at); }
  assert.ok(Date.now() - t < 1500, '200 notes in ' + (Date.now() - t) + ' ms');
  console.log('Reader accounts anchors: changed and moved text, repeated phrases, Chinese, tables, overlaps passed.');
})().catch(e => { console.error(e); process.exit(1); });
