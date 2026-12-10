/* Pure deterministic models for "How tmux Keeps Your Session Alive" (tmux 3.8a).
   UMD module: window.TmuxModels in the browser, require('./models.js') in Node. No dependencies.
   Every constant below cites the file it was read from at tag 3.8a (github.com/tmux/tmux). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TmuxModels = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const CONST = {
    RELEASE: '3.8a',
    RELEASE_DATE: '2026-12-09',
    HISTORY_LIMIT: 2000,        // options-table.c "history-limit" default_num
    ESCAPE_TIME_MS: 10,         // options-table.c "escape-time" default_num (500 before 3.5, CHANGES)
    STATUS_INTERVAL_S: 15,      // options-table.c "status-interval"
    DEFAULT_SIZE: [80, 24],     // options-table.c "default-size" "80x24"
    STATUS_LINES: 1,            // one status line by default ("status" on)
    TTY_BLOCK_INTERVAL_MS: 100, // tty.c TTY_BLOCK_INTERVAL 100000 us
    SOCK_DIR_MODE: 0o700,       // tmux.c make_label: mkdir(base, S_IRWXU)
  };
  // tty.c: #define TTY_BLOCK_START(tty) (1 + ((tty)->sx * (tty)->sy) * 8)
  const blockStart = (sx, sy) => 1 + sx * sy * 8;
  // tty.c: #define TTY_BLOCK_STOP(tty) (1 + ((tty)->sx * (tty)->sy) / 8)   (integer division in C)
  const blockStop = (sx, sy) => 1 + Math.floor(sx * sy / 8);

  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    const s = Number(x).toFixed(d == null ? 0 : d);
    const [i, f] = s.split('.');
    const neg = i.startsWith('-');
    const body = (neg ? i.slice(1) : i).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + body + (f ? '.' + f : '');
  }

  /* ───────────── ch1/ch3/ch6: what a hangup kills ─────────────
     A small process table and the rules that matter:
     - the kernel, when a terminal is hung up, clears it as the controlling terminal of every process in its session
       and sends SIGHUP (then SIGCONT) to the session leader (Linux drivers/tty/tty_jobctrl.c, tty_signal_session_leader);
     - an interactive bash that receives SIGHUP resends SIGHUP to every job still in its job table, then exits (bash manual,
       "Signals"); a disowned job is no longer in the table;
     - nohup sets SIGHUP to "ignore" and sends output that was going to the terminal to nohup.out;
     - a tmux client that gets SIGHUP exits with "lost tty" (client.c, client_signal); the server's read on that terminal
       returns 0 or an error and it drops the client (tty.c, tty_read_callback -> server_client_lost);
     - writes to a hung-up terminal fail (EIO), so a process that survives but still writes there loses its output. */
  const SCENARIOS = ['plain', 'bg', 'disown', 'nohup', 'tmux'];

  function hangupSetup(scenario) {
    const P = [];
    const add = p => { P.push(Object.assign({ hup: 'default', alive: true, jobs: [], out: null, ctty: null, kind: 'proc' }, p)); };
    add({ id: 'sshd', name: 'sshd', sid: 'sshd', pgid: 'sshd', holds: ['pts/0'], kind: 'sshd' });
    add({ id: 'bash', name: 'bash', sid: 'S0', pgid: 'bash', ctty: 'pts/0', leader: true, kind: 'shell', out: 'pts/0' });
    if (scenario === 'tmux') {
      add({ id: 'client', name: 'tmux (client)', sid: 'S0', pgid: 'client', ctty: 'pts/0', kind: 'tmuxclient', out: 'pts/0' });
      P[1].jobs = ['client'];
      add({ id: 'server', name: 'tmux (server)', sid: 'T', pgid: 'server', holds: ['pts/1'], kind: 'tmuxserver', clientFd: 'pts/0' });
      add({ id: 'pshell', name: 'bash (pane)', sid: 'S1', pgid: 'pshell', ctty: 'pts/1', leader: true, kind: 'shell', out: 'pts/1' });
      add({ id: 'job', name: 'python train.py', sid: 'S1', pgid: 'job', ctty: 'pts/1', kind: 'job', out: 'pts/1' });
      P[4].jobs = ['job'];
    } else {
      const job = { id: 'job', name: 'python train.py', sid: 'S0', pgid: 'job', ctty: 'pts/0', kind: 'job', out: 'pts/0' };
      if (scenario === 'nohup') { job.hup = 'ignore'; job.out = 'nohup.out'; }
      add(job);
      if (scenario !== 'disown') P[1].jobs = ['job'];
    }
    return P;
  }

  function hangupModel(scenario) {
    if (!SCENARIOS.includes(scenario)) scenario = 'plain';
    const P = hangupSetup(scenario);
    const by = id => P.find(p => p.id === id);
    const steps = [];
    const hungUp = new Set();
    let signals = 0;
    const log = (key, vars) => steps.push({ key, vars: vars || {} });

    function deliver(p, sig, from) {
      if (!p.alive) return;
      signals++;
      log('sig', { sig, to: p.name, from });
      if (p.hup === 'ignore') { log('ignore', { who: p.name }); return; }
      if (p.kind === 'shell') {
        for (const j of p.jobs) deliver(by(j), 'SIGHUP', p.name);
        die(p, 'hup');
        return;
      }
      if (p.kind === 'tmuxclient') { die(p, 'losttty'); return; }
      die(p, 'hup');
    }
    function die(p, why) {
      if (!p.alive) return;
      p.alive = false; p.why = why;
      log('die', { who: p.name });
      // closing what it held: a PTY master closing hangs up the terminal
      for (const t of p.holds || []) hangup(t);
    }
    function hangup(tty) {
      if (hungUp.has(tty)) return;
      hungUp.add(tty);
      log('hangup', { tty });
      // tmux server reading a client's terminal sees end-of-file and drops that client
      for (const s of P) if (s.alive && s.kind === 'tmuxserver' && s.clientFd === tty) { s.clientFd = null; log('drop', {}); }
      const inSession = P.filter(p => p.alive && p.ctty === tty);
      inSession.forEach(p => { p.ctty = null; });
      const leader = inSession.find(p => p.leader);
      if (leader) deliver(leader, 'SIGHUP', 'kernel');
    }

    log('net', {});
    die(by('sshd'), 'net');

    const user = P.filter(p => p.kind !== 'sshd');
    const job = by('job');
    let jobFate;
    if (!job.alive) jobFate = 'dead';
    else if (hungUp.has(job.out)) jobFate = 'orphan';   // alive, but its output goes to a dead terminal (EIO)
    else jobFate = 'alive';
    return {
      scenario, procs: P, steps, signals,
      alive: user.filter(p => p.alive).length,
      dead: P.filter(p => !p.alive).length,
      jobFate,
      jobOut: job.out,
      hungUp: [...hungUp],
    };
  }

  /* ───────────── ch2: the line discipline ─────────────
     A subset of Linux N_TTY input processing (drivers/tty/n_tty.c), with ICRNL and ECHOCTL/ECHOE held on:
     ISIG: VINTR (^C, 0x03) -> SIGINT to the foreground group and the pending line is flushed;
     ICANON: VERASE (DEL, 0x7f) removes a character, VKILL (^U) clears the line, '\n' (after ICRNL maps '\r') ends it and
     only then does read() return; without ICANON every byte is handed over at once (VMIN = 1, VTIME = 0);
     ECHO: what the line discipline writes back towards the screen (with ONLCR '\n' -> '\r\n'). */
  const LDISC_PRESETS = {
    typo: [...'ls -lx'].map(c => c.charCodeAt(0)).concat([0x7f, 0x0d]),
    intr: [...'sleep 9'].map(c => c.charCodeAt(0)).concat([0x03]),
    vim: [...'jjdd:wq'].map(c => c.charCodeAt(0)).concat([0x0d]),
  };
  function byteLabel(b) {
    if (b === 0x7f) return 'DEL';
    if (b === 0x0d) return 'CR';
    if (b === 0x0a) return 'LF';
    if (b === 0x1b) return 'ESC';
    if (b === 0x20) return '␠';
    if (b < 0x20) return '^' + String.fromCharCode(b + 64);
    return String.fromCharCode(b);
  }
  function ldisc(opts) {
    const o = Object.assign({ icanon: true, echo: true, isig: true, preset: 'typo' }, opts || {});
    const input = (LDISC_PRESETS[o.preset] || LDISC_PRESETS.typo).slice();
    let line = [];
    const reads = [], signals = [];
    let echo = '';
    const show = b => (b < 0x20 && b !== 0x0a ? '^' + String.fromCharCode(b + 64) : b === 0x0a ? '\r\n' : String.fromCharCode(b));
    for (let b of input) {
      if (b === 0x0d) b = 0x0a;                         // ICRNL
      if (o.isig && b === 0x03) {                        // VINTR
        signals.push('SIGINT');
        line = [];
        if (o.echo) echo += '^C';
        continue;
      }
      if (o.icanon) {
        if (b === 0x7f) {                                // VERASE
          if (line.length) { line.pop(); if (o.echo) echo += '\b \b'; }
          continue;
        }
        if (b === 0x15) {                                // VKILL
          if (o.echo) echo += '\b \b'.repeat(line.length);
          line = []; continue;
        }
        line.push(b);
        if (o.echo) echo += show(b);
        if (b === 0x0a) { reads.push(line); line = []; }
      } else {
        reads.push([b]);
        if (o.echo) echo += b === 0x7f ? '^?' : show(b);
      }
    }
    // what the screen shows after applying \b moves (a terminal draws "\b \b" as erase)
    let screen = '';
    for (let i = 0; i < echo.length; i++) {
      const ch = echo[i];
      if (ch === '\b') { screen = screen.slice(0, -1); continue; }
      if (ch === '\r') continue;
      screen += ch;
    }
    screen = screen.replace(/ $/, m => m);
    return {
      input, inputLabels: input.map(byteLabel),
      reads: reads.map(r => r.map(byteLabel)), readCount: reads.length,
      readBytes: reads.reduce((s, r) => s + r.length, 0),
      pending: line.map(byteLabel),
      echo, screen: screen.replace(/\n/g, '⏎'), signals,
    };
  }

  /* ───────────── ch5: the session / window / pane tree ─────────────
     Sessions hold winlinks (session.c, struct winlink: idx + session + window); a window counts its references and is
     destroyed when the last link goes (window.c, window_remove_ref); each pane owns one PTY master and one child
     (spawn.c, spawn_pane -> fdforkpty). A session with no windows is destroyed; the server exits when no sessions remain
     (server.c, server_loop with exit-empty on). */
  function treeScript(opts) {
    const o = Object.assign({ link: true }, opts || {});
    const cmds = [
      { cmd: 'tmux new -s work', op: s => newSession(s, 'work', 'zsh', 'A') },
      { cmd: 'tmux new-window -t work -n logs', op: s => newWindow(s, 'work', 'logs') },
      { cmd: 'tmux split-window -h -t work:0', op: s => split(s, '@0') },
      { cmd: 'tmux new -d -s ops', op: s => newSession(s, 'ops', 'htop', null) },
      { cmd: o.link ? 'tmux link-window -s work:logs -t ops:1' : '# (no link-window)', op: s => { if (o.link) link(s, '@1', 'ops', 1); } },
      { cmd: 'tmux attach -t ops   # client B', op: s => attach(s, 'B', 'ops') },
      { cmd: 'tmux detach   # client A', op: s => detach(s, 'A') },
      { cmd: 'tmux kill-session -t work', op: s => killSession(s, 'work') },
    ];
    return cmds;
  }
  function emptyTree() { return { sessions: [], windows: {}, panes: {}, clients: [], nextW: 0, nextP: 0, pty: 0, closed: [], serverUp: false }; }
  function newPane(s, w) {
    const id = '%' + s.nextP++; s.pty++;
    s.panes[id] = { id, win: w, tty: 'pts/' + s.pty };
    s.windows[w].panes.push(id);
    return id;
  }
  function newWindowObj(s, name) {
    const id = '@' + s.nextW++;
    s.windows[id] = { id, name, panes: [], refs: 0 };
    newPane(s, id);
    return id;
  }
  function newSession(s, name, wname, client) {
    s.serverUp = true;
    const w = newWindowObj(s, wname);
    s.sessions.push({ name, links: [{ idx: 0, win: w }] });
    s.windows[w].refs++;
    if (client) attach(s, client, name);
  }
  function newWindow(s, sess, wname) {
    const S = s.sessions.find(x => x.name === sess);
    const w = newWindowObj(s, wname);
    const idx = Math.max(-1, ...S.links.map(l => l.idx)) + 1;
    S.links.push({ idx, win: w }); s.windows[w].refs++;
  }
  function split(s, w) { newPane(s, w); }
  function link(s, w, sess, idx) {
    const S = s.sessions.find(x => x.name === sess);
    S.links.push({ idx, win: w }); s.windows[w].refs++;
  }
  function attach(s, client, sess) {
    let c = s.clients.find(x => x.name === client);
    if (!c) { c = { name: client, session: null }; s.clients.push(c); }
    c.session = sess;
  }
  function detach(s, client) { const c = s.clients.find(x => x.name === client); if (c) c.session = null; }
  function killSession(s, sess) {
    const S = s.sessions.find(x => x.name === sess);
    if (!S) return;
    for (const l of S.links) {
      const W = s.windows[l.win];
      W.refs--;
      if (W.refs === 0) {
        for (const p of W.panes) { s.closed.push(p); delete s.panes[p]; }
        delete s.windows[l.win];
      }
    }
    s.sessions = s.sessions.filter(x => x !== S);
    s.clients.forEach(c => { if (c.session === sess) c.session = null; });
    if (!s.sessions.length) s.serverUp = false;
  }
  function treeAt(step, opts) {
    const cmds = treeScript(opts);
    const s = emptyTree();
    const n = Math.max(0, Math.min(cmds.length - 1, step));
    for (let i = 0; i <= n; i++) cmds[i].op(s);
    const counts = {
      sessions: s.sessions.length,
      windows: Object.keys(s.windows).length,
      panes: Object.keys(s.panes).length,
      winlinks: s.sessions.reduce((a, x) => a + x.links.length, 0),
      attached: s.clients.filter(c => c.session).length,
      closed: s.closed.length,
    };
    return { state: s, cmd: cmds[n].cmd, cmds: cmds.map(c => c.cmd), step: n, last: cmds.length - 1, counts };
  }

  /* ───────────── ch7: the escape-sequence parser ─────────────
     A subset of the DEC ANSI parser state machine that input.c follows (Paul Williams, vt100.net/emu/dec_ansi_parser):
     ground, escape, csi entry/param/intermediate/ignore and OSC string. Dispatches CUP H, CUU/CUD/CUF/CUB A–D, ED J,
     EL K, SGR m (0, 1, 30–37, 39, 90–97), OSC 0/2 (title) and the C0 controls CR, LF, BS, HT, BEL.
     Simplifications: ASCII only, immediate wrap at the right margin (tmux defers it by one character). */
  const PARSER_PRESETS = {
    ls: ['$ ls\r\n\x1b[1;34mdocs\x1b[0m  \x1b[32mrun.sh\x1b[0m\r\n$ '],
    progress: ['get [##    ] 20%\r', 'get [######] 60%\r', 'get [########] OK\r\n$ '],
    top: ['\x1b[2J\x1b[H\x1b]2;top\x07CPU  12%\r\nMEM  40%', '\x1b[1;6H\x1b[31m97%\x1b[0m\x1b[2;1H\x1b[K\x1b[1mMEM  41%\x1b[0m'],
    split: ['abc \x1b[3', '1mred\x1b[0m done'],
    scroll: ['line 1\r\nline 2\r\nline 3\r\nline 4\r\nline 5\r\nline 6\r\nline 7\r\nline 8\r\nline 9'],
  };
  const GRID_W = 20, GRID_H = 6;
  function newScreen(w, h) {
    const blank = () => Array.from({ length: w }, () => ({ ch: ' ', fg: 0, bold: false }));
    return { w, h, rows: Array.from({ length: h }, blank), blank, x: 0, y: 0, fg: 0, bold: false, history: [], title: '' };
  }
  function parseBytes(presetOrBytes, opts) {
    const o = Object.assign({ upto: Infinity, w: GRID_W, h: GRID_H, historyLimit: CONST.HISTORY_LIMIT }, opts || {});
    const chunks = Array.isArray(presetOrBytes) ? presetOrBytes : (PARSER_PRESETS[presetOrBytes] || PARSER_PRESETS.ls);
    const bytes = [], chunkEnds = [];
    for (const c of chunks) { for (const ch of c) bytes.push(ch.charCodeAt(0)); chunkEnds.push(bytes.length); }
    const S = newScreen(o.w, o.h);
    let state = 'ground', params = '', inter = '', osc = '';
    let printed = 0, controls = 0, sequences = 0;
    const n = Math.min(bytes.length, o.upto);
    const lf = () => {
      if (S.y === S.h - 1) {
        S.history.push(S.rows.shift().map(c => c.ch).join('').replace(/\s+$/, ''));
        if (S.history.length > o.historyLimit) S.history.shift();
        S.rows.push(S.blank());
      } else S.y++;
    };
    const put = ch => {
      if (S.x >= S.w) { S.x = 0; lf(); }
      S.rows[S.y][S.x] = { ch, fg: S.fg, bold: S.bold }; S.x++; printed++;
    };
    const execute = b => {
      controls++;
      if (b === 0x0d) S.x = 0;
      else if (b === 0x0a) lf();
      else if (b === 0x08) S.x = Math.max(0, S.x - 1);
      else if (b === 0x09) S.x = Math.min(S.w - 1, (Math.floor(S.x / 8) + 1) * 8);
    };
    const nums = () => params.split(';').map(v => (v === '' ? NaN : parseInt(v, 10)));
    const csi = f => {
      sequences++;
      const p = nums(), p1 = isNaN(p[0]) ? 0 : p[0], d1 = Math.max(1, p1);
      const clearRow = (r, a, b) => { for (let i = a; i < b; i++) S.rows[r][i] = { ch: ' ', fg: 0, bold: false }; };
      switch (f) {
        case 'H': case 'f': S.y = Math.min(S.h - 1, Math.max(1, isNaN(p[0]) ? 1 : p[0]) - 1); S.x = Math.min(S.w - 1, Math.max(1, isNaN(p[1]) ? 1 : p[1]) - 1); break;
        case 'A': S.y = Math.max(0, S.y - d1); break;
        case 'B': S.y = Math.min(S.h - 1, S.y + d1); break;
        case 'C': S.x = Math.min(S.w - 1, S.x + d1); break;
        case 'D': S.x = Math.max(0, S.x - d1); break;
        case 'J':
          if (p1 === 2 || p1 === 3) for (let r = 0; r < S.h; r++) clearRow(r, 0, S.w);
          else if (p1 === 0) { clearRow(S.y, S.x, S.w); for (let r = S.y + 1; r < S.h; r++) clearRow(r, 0, S.w); }
          break;
        case 'K':
          if (p1 === 0) clearRow(S.y, S.x, S.w); else if (p1 === 1) clearRow(S.y, 0, S.x + 1); else clearRow(S.y, 0, S.w);
          break;
        case 'm':
          for (const v of (params === '' ? [0] : p)) {
            const k = isNaN(v) ? 0 : v;
            if (k === 0) { S.fg = 0; S.bold = false; }
            else if (k === 1) S.bold = true;
            else if (k === 22) S.bold = false;
            else if (k >= 30 && k <= 37) S.fg = k - 29;
            else if (k === 39) S.fg = 0;
            else if (k >= 90 && k <= 97) S.fg = k - 89 + 8;
          }
          break;
        default: break;
      }
    };
    for (let i = 0; i < n; i++) {
      const b = bytes[i];
      if (state === 'osc') {
        if (b === 0x07) { endOsc(); state = 'ground'; }
        else if (b === 0x1b) { state = 'osc_esc'; }
        else osc += String.fromCharCode(b);
        continue;
      }
      if (state === 'osc_esc') { endOsc(); state = b === 0x5c ? 'ground' : 'escape'; continue; }
      if (b === 0x1b) { state = 'escape'; params = ''; inter = ''; continue; }
      if (b === 0x18 || b === 0x1a) { state = 'ground'; continue; }
      if (b < 0x20) { execute(b); continue; }       // C0 controls run in every state (except strings)
      switch (state) {
        case 'ground': put(String.fromCharCode(b)); break;
        case 'escape':
          if (b === 0x5b) { state = 'csi_entry'; params = ''; inter = ''; }
          else if (b === 0x5d) { state = 'osc'; osc = ''; }
          else if (b >= 0x20 && b <= 0x2f) { inter += String.fromCharCode(b); state = 'esc_inter'; }
          else { sequences++; state = 'ground'; }
          break;
        case 'esc_inter':
          if (b >= 0x20 && b <= 0x2f) inter += String.fromCharCode(b); else { sequences++; state = 'ground'; }
          break;
        case 'csi_entry': case 'csi_param':
          if ((b >= 0x30 && b <= 0x39) || b === 0x3b) { params += String.fromCharCode(b); state = 'csi_param'; }
          else if (b >= 0x3c && b <= 0x3f) { if (state === 'csi_entry') { inter += String.fromCharCode(b); state = 'csi_param'; } else state = 'csi_ignore'; }
          else if (b >= 0x20 && b <= 0x2f) { inter += String.fromCharCode(b); state = 'csi_inter'; }
          else if (b >= 0x40 && b <= 0x7e) { if (!inter) csi(String.fromCharCode(b)); else sequences++; state = 'ground'; }
          else state = 'csi_ignore';
          break;
        case 'csi_inter':
          if (b >= 0x20 && b <= 0x2f) inter += String.fromCharCode(b);
          else if (b >= 0x40 && b <= 0x7e) { sequences++; state = 'ground'; }
          else state = 'csi_ignore';
          break;
        case 'csi_ignore':
          if (b >= 0x40 && b <= 0x7e) state = 'ground';
          break;
        default: state = 'ground';
      }
    }
    function endOsc() {
      sequences++;
      const m = /^([02]);(.*)$/.exec(osc);
      if (m) S.title = m[2];
    }
    // which read() chunk the cursor is in
    let chunk = 0; while (chunk < chunkEnds.length - 1 && n > chunkEnds[chunk]) chunk++;
    const midChunk = chunkEnds.slice(0, -1).includes(n);
    return {
      bytes, labels: bytes.map(byteLabel), chunkEnds, total: bytes.length, fed: n,
      state, params, rows: S.rows, cursor: { x: S.x, y: S.y }, history: S.history, title: S.title,
      printed, controls, sequences, chunk, atChunkEnd: midChunk,
      text: S.rows.map(r => r.map(c => c.ch).join('').replace(/\s+$/, '')),
    };
  }

  /* ───────────── ch8: one window, clients of different sizes ─────────────
     resize.c clients_calculate_size: each client offers (tty.sx, tty.sy - status lines); "largest" takes the maximum
     per dimension, "smallest" the minimum, "latest" only the most recently active client when more than one shares the
     window, "manual" keeps the window's own size (default-size 80x24). layout.c layout_split_sizes: a left/right split
     of width ss gives the new (right) pane ((ss + 1) / 2) - 1 columns and the left one ss - 1 - that, one column for
     the border. */
  function windowSize(opts) {
    const o = Object.assign({ policy: 'latest', a: [200, 50], b: [80, 24], latest: 'A', status: CONST.STATUS_LINES }, opts || {});
    const cl = [{ id: 'A', sx: o.a[0], sy: o.a[1] }, { id: 'B', sx: o.b[0], sy: o.b[1] }];
    let sx, sy;
    if (o.policy === 'manual') { [sx, sy] = CONST.DEFAULT_SIZE; }
    else if (o.policy === 'largest') {
      sx = 0; sy = 0; for (const c of cl) { sx = Math.max(sx, c.sx); sy = Math.max(sy, c.sy - o.status); }
    } else {
      sx = Infinity; sy = Infinity;
      for (const c of cl) {
        if (o.policy === 'latest' && c.id !== o.latest) continue;
        sx = Math.min(sx, c.sx); sy = Math.min(sy, c.sy - o.status);
      }
    }
    const split = splitSizes(sx);
    const view = cl.map(c => {
      const ch = c.sy - o.status;
      return { id: c.id, sx: c.sx, sy: c.sy, fillCols: Math.max(0, c.sx - sx), fillRows: Math.max(0, ch - sy),
        hiddenCols: Math.max(0, sx - c.sx), hiddenRows: Math.max(0, sy - ch) };
    });
    return { policy: o.policy, sx, sy, left: split.left, right: split.right, view };
  }
  function splitSizes(ss) {
    let s2 = Math.floor((ss + 1) / 2) - 1;
    const PANE_MINIMUM = 1;
    if (s2 < PANE_MINIMUM) s2 = PANE_MINIMUM; else if (s2 > ss - 2) s2 = ss - 2;
    return { left: ss - 1 - s2, right: s2 };
  }

  /* ───────────── ch9: one loop, a slow client ─────────────
     tty.c: tty_add appends to the client's output buffer, or only counts the bytes as discarded while TTY_BLOCK is set;
     tty_write_callback writes what the socket accepts, then tty_block_maybe: once the buffer holds TTY_BLOCK_START bytes
     it is dropped whole, TTY_BLOCK is set and a 100 ms timer starts; tty_timer_callback lifts the block (and redraws the
     whole screen) only when fewer than TTY_BLOCK_STOP bytes were discarded in the last interval, else it waits again.
     Model assumptions (not tmux's): output to the client is the same size as the pane's output; a full redraw costs
     sx × sy bytes; the link drains a fixed number of bytes per millisecond. */
  function slowClient(opts) {
    const o = Object.assign({ rate: 400, bw: 50, sx: 80, sy: 24, stopAt: 1000, total: 2000 }, opts || {});
    const START = blockStart(o.sx, o.sy), STOP = blockStop(o.sx, o.sy), REDRAW = o.sx * o.sy;
    let out = 0, block = false, disc = 0, timerAt = -1, redrawLeft = 0;
    let written = 0, dropped = 0, redraws = 0, blocks = 0, maxOut = 0, naive = 0, naiveMax = 0, lastScreenAt = null;
    let produced = 0;
    const series = [];
    const blockSpans = []; let spanStart = null;
    for (let t = 0; t < o.total; t++) {
      // 1. the pane produced output this millisecond; the server parsed it and queues the change for the client
      const p = t < o.stopAt ? o.rate : 0;
      produced += p;
      if (p > 0) { if (block) { disc += p; dropped += p; } else out += p; }
      naive += p;
      // 2. the socket to the client accepts up to bw bytes
      if (out > 0) {
        const nw = Math.min(out, o.bw);
        out -= nw; written += nw;
        if (redrawLeft > 0) { redrawLeft = Math.max(0, redrawLeft - nw); if (redrawLeft === 0 && t >= o.stopAt) lastScreenAt = t; }
        else if (out >= START) {
          dropped += out; out = 0; block = true; blocks++; disc = 0; timerAt = t + CONST.TTY_BLOCK_INTERVAL_MS; spanStart = t;
        }
      }
      if (naive > 0) naive -= Math.min(naive, o.bw);
      // 3. the 100 ms timer
      if (block && t === timerAt) {
        if (disc < STOP) {
          block = false; redraws++; out += REDRAW; redrawLeft = REDRAW;
          blockSpans.push([spanStart, t]); spanStart = null;
        } else { disc = 0; timerAt = t + CONST.TTY_BLOCK_INTERVAL_MS; }
      }
      if (!block && out === 0 && redrawLeft === 0 && t >= o.stopAt && lastScreenAt == null) lastScreenAt = t;
      maxOut = Math.max(maxOut, out); naiveMax = Math.max(naiveMax, naive);
      if (t % 10 === 0) series.push({ t, out, naive, block });
    }
    if (spanStart != null) blockSpans.push([spanStart, o.total]);
    const naiveLagS = (o.rate > o.bw ? (o.rate - o.bw) * o.stopAt / o.bw : 0) / 1000;
    return {
      START, STOP, REDRAW, produced, written, dropped, redraws, blocks, maxOut, naiveMax,
      maxLagMs: maxOut / o.bw, naiveLagS, lastScreenAt, series, blockSpans, opts: o,
    };
  }

  return {
    CONST, blockStart, blockStop, fmt,
    SCENARIOS, hangupModel,
    LDISC_PRESETS, ldisc, byteLabel,
    treeScript, treeAt,
    PARSER_PRESETS, GRID_W, GRID_H, parseBytes,
    windowSize, splitSizes,
    slowClient,
  };
}));
