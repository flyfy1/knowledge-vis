# BRIEF: how tmux keeps sessions alive

User question (2026-12-10): tmux 的运行原理是什么？为什么它可以保持 server、window、panel 等这样的结构？为什么它可以一直持续地不断线？

Category computing / software, stage university. Draft (no `status` in page.json). Written from the writer's own knowledge plus a reading of the tmux 3.8a source. No deep research.

## Sources
- tmux 3.8a (tag `3.8a`, github.com/tmux/tmux, released 2026-12-09). Files read:
  - `tmux.c`: `make_label`, socket dir 0700, the unsafe-permissions check
  - `tmux.h`: `TMUX_SOCK_PERM`, `TMUX_TERM`, the structs
  - `proc.c`: `proc_fork_and_daemon`, `proc_loop`
  - `client.c`: `client_send_identify`, SIGHUP leads to "lost tty"
  - `server.c`: `server_loop` and exit-empty, `server_update_socket`, SIGUSR1
  - `server-client.c`: `server_client_dispatch_identify`, `server_client_check_pane_buffer` (`attached_clients == 0`)
  - `spawn.c`: `fdforkpty`
  - `window.c`
  - `input.c`: Williams state machine comment
  - `grid.c`
  - `tty.c`: `TTY_BLOCK_START`/`STOP`/`INTERVAL`, `tty_add`, `tty_block_maybe`, `tty_timer_callback`, `tty_read_callback`, `tty_start_tty`
  - `resize.c`: `clients_calculate_size`
  - `layout.c`: `layout_split_sizes`
  - `options-table.c`
  - `cmd.c`: 92 commands
  - `tty-keys.c`
  - `CHANGES`
- Also: the tmux(1) man page; GitHub releases page for dates.
- Stevens and Rago, APUE 3rd ed., ch. 9, 10, 18, 19; the bash manual, "Signals"; Linux `drivers/tty/n_tty.c`, `tty_jobctrl.c` (from memory, not re-read).

## Claims: verified vs from memory
- Verified in 3.8a source:
  - socket path and permissions
  - daemon(1,0) + setsid
  - the identify sequence and fd passing
  - the server drives the client tty directly
  - pane = fdforkpty
  - window refcount
  - read continues with zero attached clients
  - thresholds (1+sx·sy·8, 1+sx·sy/8, 100 ms)
  - escape-time 10, history-limit 2000, window-size latest, default-size 80x24, status-interval 15
  - default TERM screen / tmux-256color via configure
  - split formula
  - 92 commands
- Verified in CHANGES and release dates: the 3.3 / 3.5 / 3.7 / 3.8 / 3.8a items in ch10.
- From memory, softened in the text:
  - GNU Screen 1987 and tmux 2007 origins
  - systemd-logind `KillUserProcesses` default history
  - the mosh paper (no figures quoted)
  - Zellij claims
  - tmux-resurrect/continuum behaviour
  - Linux hangup delivery details
  - bash forwarding SIGHUP to jobs (bash manual)
  - VT100 1978

## Models (models.js, tests/models.cjs: 117 checks)
1. Hangup process table, five scenarios.
2. Line-discipline subset.
3. Session/winlink/window/pane graph with refcounts.
4. vt100.net parser subset on a 20×6 grid (ASCII only; the wrap is not deferred).
5. `clients_calculate_size` plus `layout_split_sizes`.
6. Slow-client blocking. The thresholds and timer come from the source. These are assumptions: constant link speed, client bytes = pane bytes, and a redraw costs sx·sy bytes.

## Proposed concepts (REGISTRY.json)
- `pseudo-terminal` (generic; no existing owner in specs/atlas)
- `tmux-client-server`, `tmux-session-window-pane`, `tmux-detach-survival`, `tmux-terminal-emulation-grid`, `tmux-redraw-resize`, `tmux-frontier`
- Suggested edges:
  - pseudo-terminal → tmux-detach-survival
  - tmux-client-server → tmux-detach-survival
  - tmux-session-window-pane → tmux-detach-survival
  - tmux-terminal-emulation-grid → tmux-redraw-resize
  - event-loop concepts on the nginx and redis pages → tmux-redraw-resize (ch9)

## Convert at registration
- Add `"status": "live"` to page.json and register in site-registry.json; check that the backlinks and related pages appear.
- Every `[[…]]` link points at an already-live page: how-the-os-talks-to-hardware, how-virtual-memory-works, how-nginx-handles-ten-thousand-connections, how-redis-answers-in-microseconds, how-containers-isolate-a-process. No unregistered sibling drafts are referenced.
- Recheck alias collisions against the registry at that time, especially `pseudo-terminal` / 伪终端 / pty.

## Status 2026-12-10 (writer)
- zh and en complete: 11 chapters, 6 labs, 10 diagrams.
- Passing:
  - build and `--check` OK
  - tests/models.cjs 117/117
  - tests/browser.cjs 52/52 (self-serving on port 18907; zh 1280 and 390, en 1280)
  - tests/google-analytics.cjs
- Screenshots looked at: desktop ch5 lab, phone ch1/ch8 labs and the tree diagram. Not yet reviewed by Fable.

## Status 2026-12-10 (reviewer, Fable)
Verdict: sound; checked from the reviewer's own knowledge, no outside research. The 3.7 / 3.8 / 3.8a items are later than the reviewer's knowledge and were left as the writer cited them from CHANGES.
- Hero lead (zh, en): now gives the three answers first (how it runs; why server / session / window / pane; why it survives a drop), then a four-line roadmap.
- Inline code: all 310 backtick spans per language in prose, lists and footer were showing as literal backticks (the template does not convert them); changed to `<code>` with `<`, `>`, `&` escaped. Other essays with backticks in their sources likely have the same defect (not touched).
- ch1: Screen history softened ("around 1987", Laumann and colleagues, later GNU Screen; "around 2007"); limit note adds `huponexit` (bash does not signal background jobs on a normal `exit` by default).
- ch3 limit (en): fixed the PID 1 sentence ("a signal that the process has not installed a handler for").
- ch5: detach wording (the client stops pointing at the session and its process exits; not "a pointer is cleared").
- ch7 diagram n1: C0 controls act inside escape and CSI sequences, not "in any state" (not inside OSC strings).
- ch10 lim2: `loginctl enable-linger` alone does not protect tmux from `KillUserProcesses`; name `systemd-run --scope --user tmux`.
- ch10 lim4, ch11 q7: since 3.3 sharing needs both a reachable socket and `server-access`; socket permissions alone are refused.
- No bound number changed. After the edits: build and `--check` OK, tests/models.cjs 117/117, tests/browser.cjs 52/52 (ESSAY_PORT=18918).
- Left: the tmux 3.8a source claims (92 commands, `attached_clients == 0`, split formula, `default-terminal` since 3.3) were not re-verified against the source by the reviewer.
