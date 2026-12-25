'use strict';
// Unit tests for the models, the prose bindings, copy parity and language hygiene.
// Run: node computing/software/how-tmux-keeps-sessions-alive/tests/models.cjs
// Every number the prose states is re-derived here from the model or from the rule it implements, not copied.
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); } }
function ok(name, cond, info) { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info ? ': ' + info : ''}`); } }

/* ── constants: the C macros re-evaluated (tty.c TTY_BLOCK_START / STOP, integer division) ── */
check('TTY_BLOCK_START 80x24', M.blockStart(80, 24), 1 + 80 * 24 * 8);
check('TTY_BLOCK_STOP 80x24', M.blockStop(80, 24), 1 + Math.trunc(80 * 24 / 8));
check('TTY_BLOCK_STOP 81x25 truncates', M.blockStop(81, 25), 1 + Math.trunc(2025 / 8));
check('socket dir mode is owner-only', M.CONST.SOCK_DIR_MODE & 0o077, 0);

/* ── ch1: hangup ── */
{
  const R = Object.fromEntries(M.SCENARIOS.map(s => [s, M.hangupModel(s)]));
  const aliveIds = r => r.procs.filter(p => p.alive && p.kind !== 'sshd').map(p => p.id).sort().join();
  check('plain: nothing of yours survives', aliveIds(R.plain), '');
  check('bg: same as plain (still in the job table)', aliveIds(R.bg), '');
  check('disown: job alive', aliveIds(R.disown), 'job');
  check('disown: job orphaned on a hung-up tty', R.disown.jobFate, 'orphan');
  check('disown: only the kernel SIGHUP to bash', R.disown.signals, 1);
  check('nohup: job alive, output in a file', [aliveIds(R.nohup), R.nohup.jobFate, R.nohup.jobOut].join('|'), 'job|alive|nohup.out');
  check('tmux: server, pane shell and job survive', aliveIds(R.tmux), 'job,pshell,server');
  check('tmux: sshd, bash and client die', R.tmux.procs.filter(p => !p.alive).map(p => p.id).sort().join(), 'bash,client,sshd');
  ok('tmux: pts/1 is never hung up', !R.tmux.hungUp.includes('pts/1'));
  ok('tmux: server drops the client', R.tmux.steps.some(s => s.key === 'drop'));
  ok('every scenario starts with the network event', M.SCENARIOS.every(s => R[s].steps[0].key === 'net'));
  check('binding ch1.plainAlive', B['ch1.plainAlive'], String(aliveIds(R.plain).split(',').filter(Boolean).length));
  check('binding ch1.plainUser', B['ch1.plainUser'], String(R.plain.procs.filter(p => p.kind !== 'sshd').length));
  check('binding ch1.tmuxAlive', B['ch1.tmuxAlive'], String(aliveIds(R.tmux).split(',').length));
  check('binding ch1.tmuxDead', B['ch1.tmuxDead'], String(R.tmux.procs.filter(p => !p.alive).length));
  check('binding ch1.tmuxProcs = dead + alive', B['ch1.tmuxProcs'], String(+B['ch1.tmuxDead'] + +B['ch1.tmuxAlive']));
  check('binding ch1.disownSig', B['ch1.disownSig'], String(R.disown.steps.filter(s => s.key === 'sig').length));
}

/* ── ch2: line discipline ── */
{
  const cooked = M.ldisc({ preset: 'typo' });
  check('typo cooked: one line without the typo', cooked.reads.map(r => r.join('')).join('|'), 'ls␠-lLF');
  const typed = 'ls -lx'.length + 2;
  check('typo: keys = 6 characters + DEL + CR', cooked.input.length, typed);
  check('typo cooked bytes = typed - x - DEL - CR + LF', cooked.readBytes, typed - 3 + 1);
  check('typo screen shows the corrected line', cooked.screen, 'ls -l⏎');
  const raw = M.ldisc({ preset: 'typo', icanon: false, echo: false, isig: false });
  check('raw: one read per key', raw.readCount, typed);
  ok('raw: DEL arrives as a byte', raw.reads.some(r => r[0] === 'DEL'));
  const intr = M.ldisc({ preset: 'intr' });
  check('^C with ISIG: SIGINT, nothing read', [intr.signals.join(), intr.readCount, intr.pending.length].join('|'), 'SIGINT|0|0');
  const intrNoSig = M.ldisc({ preset: 'intr', isig: false });
  check('^C without ISIG stays in the line buffer', intrNoSig.pending[intrNoSig.pending.length - 1], '^C');
  const noecho = M.ldisc({ preset: 'typo', echo: false });
  check('no echo: nothing on screen, same read', [noecho.screen, noecho.readBytes].join('|'), '|' + cooked.readBytes);
  check('binding ch2.typoKeys', B['ch2.typoKeys'], String(typed));
  check('binding ch2.cookedReads', B['ch2.cookedReads'], String(cooked.readCount));
  check('binding ch2.cookedBytes', B['ch2.cookedBytes'], String(cooked.readBytes));
  check('binding ch2.rawReads', B['ch2.rawReads'], String(raw.readCount));
}

/* ── ch5: the tree ── */
{
  const t4 = M.treeAt(4), t5 = M.treeAt(5), t6 = M.treeAt(6), tEnd = M.treeAt(7), tNo = M.treeAt(7, { link: false });
  check('one pane per new-session/new-window/split', t4.counts.panes, 4);
  check('link-window adds a winlink, not a window', [t4.counts.winlinks - M.treeAt(3).counts.winlinks, t4.counts.windows - M.treeAt(3).counts.windows].join(), '1,0');
  check('@1 refcount 2 after link', t4.state.windows['@1'].refs, 2);
  check('detach changes only the client pointer', JSON.stringify({ ...t6.counts, attached: 0 }), JSON.stringify({ ...t5.counts, attached: 0 }));
  check('detach: one client fewer', t5.counts.attached - t6.counts.attached, 1);
  const panesOfWork = ['@0', '@1'].map(w => t4.state.windows[w].panes.length);
  check('kill-session with link closes only @0 panes', tEnd.counts.closed, panesOfWork[0]);
  check('kill-session without link closes both windows', tNo.counts.closed, panesOfWork[0] + panesOfWork[1]);
  ok('@1 survives with link', !!tEnd.state.windows['@1'] && !tNo.state.windows['@1']);
  check('pane ttys are distinct', new Set(Object.values(t4.state.panes).map(p => p.tty)).size, 4);
  check('binding ch5.panes', B['ch5.panes'], String(t4.counts.panes));
  check('binding ch5.winlinks', B['ch5.winlinks'], String(t4.counts.winlinks));
  check('binding ch5.windows', B['ch5.windows'], String(t4.counts.windows));
  check('binding ch5.closed', B['ch5.closed'], String(panesOfWork[0]));
  check('binding ch5.closedNo', B['ch5.closedNo'], String(panesOfWork[0] + panesOfWork[1]));
  check('binding ch5.leftWin', B['ch5.leftWin'], String(Object.keys(tEnd.state.windows).length));
}

/* ── ch7: parser ── */
{
  const strip = s => s.replace(/\x1b\[[0-9;?]*[ -\/]*[@-~]/g, '').replace(/\x1b\][^\x07\x1b]*(\x07|\x1b\\)/g, '').replace(/[\x00-\x1f]/g, '');
  const raw = M.PARSER_PRESETS.ls.join('');
  const ls = M.parseBytes('ls');
  check('ls: total bytes', ls.total, raw.length);
  check('ls: printed = visible characters', ls.printed, strip(raw).length);
  check('ls: escape sequences counted', ls.sequences, (raw.match(/\x1b\[/g) || []).length);
  check('ls: grid text', ls.text.slice(0, 3).join('|'), '$ ls|docs  run.sh|$');
  // colour index = SGR code - 29 (0 = default), so blue 34 -> 5, green 32 -> 3, red 31 -> 2
  check('ls: docs is bold blue', [ls.rows[1][0].fg, ls.rows[1][0].bold].join(), `${34 - 29},true`);
  check('ls: run.sh is green, not bold', [ls.rows[1][6].fg, ls.rows[1][6].bold].join(), `${32 - 29},false`);
  const sp = M.PARSER_PRESETS.split;
  const half = M.parseBytes('split', { upto: sp[0].length });
  check('split: state kept across read()', [half.state, half.params].join('|'), 'csi_param|3');
  const whole = M.parseBytes('split');
  check('split: result', whole.text[0], 'abc red done');
  check('split: red is red', whole.rows[0][4].fg, 31 - 29);
  const pg = M.parseBytes('progress');
  check('progress: CR overwrites one line', pg.text.filter(Boolean).length, 2);
  check('progress: nothing scrolled', pg.history.length, 0);
  const top = M.parseBytes('top');
  check('top: title from OSC 2', top.title, 'top');
  check('top: positioned updates', top.text.slice(0, 2).join('|'), 'CPU  97%|MEM  41%');
  const scLines = M.PARSER_PRESETS.scroll.join('').split('\r\n').length;
  const sc = M.parseBytes('scroll');
  check('scroll: lines beyond the grid go to history', sc.history.length, scLines - M.GRID_H);
  check('scroll: history-limit caps history', M.parseBytes('scroll', { historyLimit: 1 }).history.join(), 'line 3');
  check('binding ch7.lsBytes', B['ch7.lsBytes'], String(raw.length));
  check('binding ch7.lsPrinted', B['ch7.lsPrinted'], String(strip(raw).length));
  check('binding ch7.lsSeq', B['ch7.lsSeq'], String((raw.match(/\x1b\[/g) || []).length));
  check('binding ch7.scrollLines', B['ch7.scrollLines'], String(scLines));
  check('binding ch7.scrollHist', B['ch7.scrollHist'], String(scLines - M.GRID_H));
  check('binding ch7.w/h', [B['ch7.w'], B['ch7.h']].join('x'), `${M.GRID_W}x${M.GRID_H}`);
}

/* ── ch8: window size and split ── */
{
  const A = [200, 50], Bc = [80, 24], st = M.CONST.STATUS_LINES;
  const sm = M.windowSize({ policy: 'smallest', a: A, b: Bc });
  const lg = M.windowSize({ policy: 'largest', a: A, b: Bc });
  const laB = M.windowSize({ policy: 'latest', latest: 'B', a: A, b: Bc });
  const man = M.windowSize({ policy: 'manual', a: A, b: Bc });
  check('smallest = min per dimension minus status', `${sm.sx}x${sm.sy}`, `${Math.min(A[0], Bc[0])}x${Math.min(A[1], Bc[1]) - st}`);
  check('largest = max per dimension minus status', `${lg.sx}x${lg.sy}`, `${Math.max(A[0], Bc[0])}x${Math.max(A[1], Bc[1]) - st}`);
  check('latest follows the latest client', `${laB.sx}x${laB.sy}`, `${Bc[0]}x${Bc[1] - st}`);
  check('manual = default-size', `${man.sx}x${man.sy}`, M.CONST.DEFAULT_SIZE.join('x'));
  for (const w of [80, 81, 200, 3]) {
    const s = M.splitSizes(w), right = Math.max(1, Math.min(w - 2, Math.trunc((w + 1) / 2) - 1));
    check(`split ${w}: right = ((w+1)/2)-1`, s.right, right);
    check(`split ${w}: left + border + right = w`, s.left + 1 + s.right, w);
  }
  check('binding ch8.small', B['ch8.small'], `${sm.sx}×${sm.sy}`);
  check('binding ch8.large', B['ch8.large'], `${lg.sx}×${lg.sy}`);
  check('binding ch8.smallSplit', B['ch8.smallSplit'], `${M.splitSizes(sm.sx).left} + 1 + ${M.splitSizes(sm.sx).right}`);
  check('binding ch8.hidden', B['ch8.hidden'], String(lg.sx - Bc[0]));
  check('binding ch8.fill', B['ch8.fill'], String(A[0] - sm.sx));
}

/* ── ch9: slow client ── */
{
  const s = M.slowClient();
  const o = s.opts, START = 1 + o.sx * o.sy * 8, STOP = 1 + Math.trunc(o.sx * o.sy / 8);
  check('START/STOP used', [s.START, s.STOP].join(), [START, STOP].join());
  check('first block when (rate - bw)·(t+1) reaches START', s.blockSpans[0][0], Math.ceil(START / (o.rate - o.bw)) - 1);
  ok('tmux never holds START bytes after a write', s.maxOut < START);
  check('naive queue peak = (rate - bw)·stopAt', s.naiveMax, (o.rate - o.bw) * o.stopAt);
  check('naive lag', s.naiveLagS, (o.rate - o.bw) * o.stopAt / o.bw / 1000);
  // unblock: the first 100 ms timer whose interval saw no output; the redraw is queued at that tick and drains at bw from the next ms
  const first = s.blockSpans[0][0];
  let tm = first + 100; while (tm - 100 < o.stopAt) tm += 100;
  check('unblocks at the first quiet 100 ms tick', s.blockSpans[0][1], tm);
  check('last screen = unblock + redraw time', s.lastScreenAt, tm + Math.ceil(o.sx * o.sy / o.bw));
  const fast = M.slowClient({ rate: 50, bw: 100 });
  check('a link that keeps up never blocks', [fast.blocks, fast.dropped].join(), '0,0');
  check('binding ch9.start', B['ch9.start'], M.fmt(START, 0));
  check('binding ch9.stop', B['ch9.stop'], String(STOP));
  check('binding ch9.blockAt', B['ch9.blockAt'], String(Math.ceil(START / (o.rate - o.bw)) - 1));
  check('binding ch9.naiveLag', B['ch9.naiveLag'], M.fmt((o.rate - o.bw) * o.stopAt / o.bw / 1000, 0));
  check('binding ch9.naiveMax', B['ch9.naiveMax'], M.fmt((o.rate - o.bw) * o.stopAt, 0));
  check('binding ch9.maxLag', B['ch9.maxLag'], M.fmt(s.maxOut / o.bw / 1000, 1));
  check('binding ch9.lastScreen', B['ch9.lastScreen'], M.fmt(tm + Math.ceil(o.sx * o.sy / o.bw), 0));
  check('binding ch9.escape', B['ch9.escape'], '10');
  check('binding ch6.hist', B['ch6.hist'], '2,000');
}

/* ── copy parity and language hygiene ── */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  check('same copy keys in zh and en', zk.join('|'), ek.join('|'));
  const CJK = /[　-〿㐀-鿿＀-￯]/;
  const bad = ek.filter(k => CJK.test(String(E[k])));
  check('no CJK in English copy', bad.join(','), '');
  const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('no unresolved bindings in the page', !/\{=[\w.]+\}/.test(html));
  const page = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json status is live (registered)', page.status === 'live');
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('at most 6 concepts + frontier', reg.concepts.length <= 7 && reg.concepts.filter(c => /frontier/.test(c.id)).length === 1);
  ok('aliases ≤ 8 per language', reg.concepts.every(c => c.aliases.zh.length <= 8 && c.aliases.en.length <= 8));
  for (const c of reg.concepts) ok(`anchor ${c.anchor} exists`, html.includes(`id="${c.anchor.slice(1)}"`));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
