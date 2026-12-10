---
lang: en
title: How tmux Keeps Your Session Alive · A Hands-on Essay
desc: Why does a dropped SSH connection take your shell and everything it was running down with it, and how does tmux keep them alive? Starting from pseudo-terminals, the line discipline, sessions and SIGHUP, this essay takes tmux 3.8a apart from its source: a server with no terminal, clients that hand their terminal over, the session, window and pane object tree, a parser that turns a byte stream into a grid, redrawing for clients of different sizes, and an event loop that copes with slow clients. Six hands-on models, then the limits, the frontier and practical advice.
---

::: strings
nav.back: ← Knowledge Map
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.bytes: {v} bytes
u.kbs: {v} kB/s
u.ms: {v} ms
u.s: {v} s
u.cols: {v} cols
u.n: {v}
u.times: {v}
u.step: step {v}
u.stepOf: {v} / {n}
na: —
g.est: established
g.demo: demonstrated
g.claim: claimed
:::

# How tmux Keeps Your Session Alive {#hero}

::: strings
kicker: Computing · How Software Works · A hands-on essay
:::

Drop the SSH connection and the job you started two hours ago dies with it;<br>start it inside tmux and it is still running when you log back in the next day. What makes the difference? {.sub}

Most people meet tmux right after losing a long job: a training run, a database migration, a slow build, started over SSH; then the train goes into a tunnel or the laptop lid closes, and when you come back the program has stopped halfway. Someone tells you to "run it in tmux", and it never happens again. But tmux does not make the network any more reliable; it changes something else. Here are the three answers up front. **How it works:** the <code>tmux</code> you type is only a short-lived client; the real work is done by a server process that stays in the background, and the two talk over a Unix socket. The server opens a pseudo-terminal for each pane, keeps its master end, and plays the program's output into a grid held in memory. **Why there is a structure of server, sessions, windows and panes:** they are nested objects in the server's memory. A session holds windows, a window is divided into panes, and each pane is one pseudo-terminal plus one shell; a client is just a pointer to a session, and attaching or detaching moves only that pointer. **Why it survives a dropped connection:** the server cuts itself loose from every terminal when it starts, so the hangup signal sent when SSH drops reaches your login shell and the tmux client but never the server; the master end of each pane's terminal stays in the server's hands, nobody closes it, and the program inside keeps running. When you reattach, the server redraws your screen from the grid. The chapters unpack those three sentences: chapters 1 to 3 cover the moment the connection drops and what a terminal is underneath (pseudo-terminals, the line discipline, sessions, the hangup signal); chapters 4 to 6 answer the three questions head-on (server and clients, the object tree, why it survives); chapters 7 to 9 cover the grid, redrawing and the event loop; chapters 10 and 11 cover what tmux cannot protect you from, the frontier and daily use. {.lead}

This essay was written by an AI. Every model is a scaled-down toy: the numbers are computed by the code on this page, and every tmux constant and rule was checked against the source of **tmux 3.8a** (released 9 December 2026), with the file and function named in the text. Kernel and shell behaviour is described for Linux and bash; details differ on other systems. It helps to know what a system call and a file descriptor are ([[how-the-os-talks-to-hardware#ch2|the system call]]) and how <code>fork</code> copies a process ([[how-virtual-memory-works#ch9|fork and copy-on-write]]). Event loops and epoll are covered elsewhere on this site ([[how-the-os-talks-to-hardware#ch11|epoll]], [[how-nginx-handles-ten-thousand-connections#ch3|Nginx's event loop]]); here we only use the conclusions. Every fact in the frontier chapter is dated and labelled: <span class="g g1">established</span> means written in the release notes or the source, <span class="g g2">demonstrated</span> means shipped but early or still changing, <span class="g g3">claimed</span> means the statement of a particular project or author. {.note}

## The Moment the Connection Drops {#ch1}

::: strings
toc: The moment it drops
:::

When SSH drops, your program is not killed by the network. It is told to quit by a chain of notices: sshd, which held the terminal, exits; the terminal is "hung up"; the kernel tells the shell; the shell tells every job it started; and each of them quits, as the default rules say they should. {.law}

Slow the scene down. You <code>ssh</code> into a server, get a bash prompt and type <code>python train.py</code>, which will run for six hours. At least three processes on the server now belong to you: the **sshd** that serves this connection, your **bash**, and the **python** that bash started. Between them sits a "terminal": sshd holds one end, bash and python use the other. Every line of output you see was written into that terminal by python, read from the other end by sshd, encrypted and sent to you.

Then you close the laptop. The server may take a long time to notice the other side has gone: either TCP keepalive probes time out, or sshd's own probes do (<code>ClientAliveInterval</code>, off by default). Once it notices, sshd ends the connection and closes its end of the terminal. The kernel calls this a **hangup**, a word from the days of phone lines and modems: when the other party hangs up, whoever is on the line should stop. So the kernel sends the terminal's "session leader", your bash, a signal: **SIGHUP**.

What bash does next is written in its manual: before it exits, an interactive bash sends SIGHUP on to every job in its job table, running or stopped. Python has not arranged to handle that signal, and the default action is to terminate. Within milliseconds all three processes are gone.

::: diagram dg-hangup keys=dg.hangup
cap: Figure 1. The chain one SSH login leaves on the server. sshd holds one end of the terminal; bash and its job use the other. When the network drops, sshd exits, the terminal is hung up and SIGHUP travels down the chain. Schematic, not to scale.
aria: Diagram: five boxes from top to bottom, ssh on the laptop, the network connection (red dashed, broken), sshd, bash and python train.py; arrows show the hangup notice passing downwards
laptop: Your laptop: the ssh client
laptops: The keyboard and screen are here
net: One TCP connection over the network
nets: Close the lid or switch Wi-Fi: it breaks
sshd: sshd (serves this connection)
sshds: Holds one end of the terminal (master)
bash: bash: the session leader
bashs: Its controlling terminal is /dev/pts/0
job: python train.py: a job of bash
jobs: Writes into the same terminal
foot: Hangup: sshd exits → kernel → bash → job
foot2: Every step is "quit by default"
:::

People found ways around this chain long before tmux. The oldest is <code>nohup</code>: it sets the program to ignore SIGHUP and sends output that would have gone to the terminal into a file called <code>nohup.out</code>. Bash and zsh also have <code>disown</code>, which takes a job out of the job table so the shell no longer passes the hangup on. Both solve only half of the problem: the program survives, but you can never get back to its terminal. Around 1987 Oliver Laumann and colleagues wrote Screen (later GNU Screen), which put the terminal itself inside a process that does not hang up; it was the first widely used tool of this kind. Around 2007 Nicholas Marriott started tmux, and in 2009 it became part of OpenBSD's base system.

::: lab ch1-model
model.title: Pull the cable: who dies, who survives
model.how: Pick a way of running the job, then drag "time" from step 0 to the last step and read what the kernel or the shell does at each step. A struck-through card has exited; a gold-edged card is alive but has nowhere to send its output.
ctl.s: How it ran
s.plain: Just run it
s.bg: Background with &
s.disown: & then disown
s.nohup: nohup
s.tmux: Inside tmux
ctl.step: Time
viz.aria: Cards for the processes on the server under the chosen way of running, each with its name, session and controlling terminal; exited processes are struck through
read.alive: Your processes alive
read.sig: SIGHUPs sent
read.job: What happened to python
read.out: Where its output goes
fate.dead: exited
fate.orphan: alive, can't write
fate.alive: alive
ev.net: The network drops; sshd finally notices and ends the connection
ev.die: {who} exits
ev.hangup: The master of {tty} is closed: the kernel hangs the terminal up
ev.sig: {from} sends {sig} to {to}
ev.ignore: {who} ignores SIGHUP; the signal is discarded
ev.drop: The tmux server reads end-of-file from the client's terminal and drops that client
k.kernel: the kernel
k.none: no controlling terminal
k.sess: session {v}
n.sshd: sshd
n.bash: bash
n.client: tmux client
n.server: tmux server
n.pshell: bash in the pane
n.job: python train.py
say.plain: Just run it: bash gets the hangup and passes SIGHUP to python in the foreground; <em>{alive}</em> of your processes are left.
say.bg: The background doesn't help: bash passes SIGHUP to foreground and background jobs alike, leaving <em>{alive}</em>.
say.disown: After disown bash no longer tells python, so it survives; but its output still points at the terminal that was hung up, so its next write fails (EIO), and many programs quit on that.
say.nohup: nohup made python ignore SIGHUP and its output went to nohup.out: the program is alive, but you will never see its screen again.
say.tmux: Inside tmux: sshd, bash and the tmux client die, and <em>{alive}</em> processes live on: the server, the shell in the pane and python. Their terminal is /dev/pts/1, its master is in the server's hands, and nobody closes it.
say.early: Time isn't over yet: drag the slider all the way right to see who is left.
:::

With the default "just run it", by the last step {=ch1.plainAlive} of your {=ch1.plainUser} processes are left. "Background with &" ends the same way: a background job is still in bash's job table. The "disown" row is the interesting one: only {=ch1.disownSig} SIGHUP is sent in the whole sequence and python never receives a signal, yet its output is still wired to the terminal that was hung up, so it is "alive but unable to write". "nohup" keeps it alive with its output in a file. Only "inside tmux" ends differently: of {=ch1.tmuxProcs} processes on the server, {=ch1.tmuxDead} die, and the {=ch1.tmuxAlive} that survive are exactly the ones you care about: python, the shell it runs in, and the tmux server that holds their terminal.

What you just watched has a name: the **hangup** and **SIGHUP**. It shows that "the connection dropped, so my program died" is not a physical consequence of the network but a deliberate clean-up rule: when the terminal goes, everything that lives on it should stop. tmux does not fight that rule. It simply makes your program **stop depending on the terminal that disappears**. The rest of the essay unpacks that sentence.

The model leaves a lot out: a real sshd usually runs more than one process per connection (OpenSSH separates the privileged and unprivileged parts); the kernel also sends a SIGCONT on hangup; bash forwards SIGHUP only when it receives one itself, so when you log out normally with <code>exit</code> it does not signal background jobs by default (unless <code>huponexit</code> is set), which is why "background it and log out" sometimes survives, though not reliably; zsh's behaviour depends on its <code>HUP</code> option; and on some systems systemd-logind ends all your processes when you log out (chapter 10). Nor does the model compute how long sshd takes to notice the drop, which depends on keepalive settings and ranges from seconds to hours. {.take}

## What a Terminal Is: Two Pipes and a Gatekeeper {#ch2}

::: strings
toc: What a terminal is
:::

A "terminal" today is a pair of devices in the kernel: the master end goes to whatever draws the screen, the slave end goes to the shell, and between them sits a "line discipline" that echoes, handles your typing corrections and turns Ctrl+C into a signal. {.law}

The letters "TTY" come from the teletypewriter: in the 1960s and 70s a machine with a keyboard and a roll of paper, wired to a computer by a serial line, sent your keystrokes one by one and printed the computer's answers line by line. Paper gave way to screens, such as DEC's VT100 in 1978; then the screen became software. The terminal app on your Mac and the terminal window on a Linux desktop **emulate** such a machine. Shells and other programs still talk as if a real terminal were at the other end, so the kernel has to build them a fake one.

The fake is called a **pseudo-terminal** (PTY). A program calls <code>posix_openpt</code> (underneath, it opens <code>/dev/ptmx</code>) and the kernel creates a connected pair of devices. One end, the **master**, is just a file descriptor. The other, the **slave**, has a name in the file system such as <code>/dev/pts/0</code>. Whoever holds the master plays "screen and keyboard": it writes your keystrokes into the master and reads the program's output from it to paint the screen. The slave goes to the shell, and the shell and the programs it starts use it as their standard input, output and error. Terminal emulators hold masters, sshd holds masters, and, as we will see, so does the tmux server.

Between master and slave there is not a straight pipe but a layer of kernel code called the **line discipline** (the default one on Linux is N_TTY). You use what it does every day without noticing:

- **Echo**: you press <code>l</code> and an <code>l</code> appears. The shell did not print it; the line discipline sent it back to the master. {#ld1}
- **Line editing**: in "canonical mode" characters collect in the line discipline's buffer; Backspace removes one, Ctrl+U clears the line; only when you press Enter does the program's <code>read()</code> get the whole line. {#ld2}
- **Signals**: Ctrl+C is translated into SIGINT for the program in the foreground, and Ctrl+Z into SIGTSTP. {#ld3}
- **Newlines**: Enter sends <code>\r</code>; the line discipline turns it into the <code>\n</code> programs expect, and on output turns <code>\n</code> back into the <code>\r\n</code> a screen needs. {#ld4}

All of these are switches, together called **termios**, and <code>stty -a</code> lists them. Full-screen programs such as vim turn most of them off and enter **raw mode**: every key goes to the program as it is, and Ctrl+C is just the byte <code>0x03</code>.

::: diagram dg-pty keys=dg.pty
cap: Figure 2. The two ends of a pseudo-terminal. Cyan arrows are your keystrokes going down, gold arrows are the program's output going up; the line discipline sits in the middle and echoes, collects lines and turns Ctrl+C into a signal for the program. Schematic, not to scale.
aria: Diagram: from top to bottom, the terminal program or sshd, the PTY master, the line discipline, the PTY slave, and the shell and programs; downward arrows are keyboard input, upward arrows are output, and a dashed line on the right marks the part inside the kernel
term: Terminal emulator / sshd / tmux
terms: Paints the screen, takes the keys
master: PTY master (/dev/ptmx)
masters: Just a file descriptor
ldisc: Line discipline (N_TTY)
ldiscs: Echo, line buffer, ^C → SIGINT
slave: PTY slave (/dev/pts/0)
slaves: Has a name; can be a controlling tty
prog: Shell and programs
progs: read() from here, write() to here
kern: kernel
down: Cyan: keyboard input goes down
up: Gold: program output goes up
:::

::: lab ch2-model
model.title: The line discipline: what the program actually receives
model.how: Pick a sequence of keys, then switch off "canonical mode", "echo" and "signals" one at a time and watch what the program's read() receives and what appears on the screen. DEL is Backspace, CR is Enter, ^C is Ctrl+C.
ctl.p: Keys
p.typo: Typo, then Backspace
p.intr: Press Ctrl+C
p.vim: Commands in vim
ctl.can: Canonical ICANON
ctl.echo: Echo ECHO
ctl.sig: Signals ISIG
viz.in: Keys you press
viz.reads: What read() returns
viz.screen: On the screen
viz.none: (nothing read yet)
read.n: Calls to read()
read.bytes: Bytes the program got
read.sig: Signals raised
read.pend: Still in the line buffer
say.cooked: In canonical mode you pressed {keys} keys, yet the program made only <em>{n}</em> read() and got {bytes} bytes: the line discipline did the correcting for it.
say.raw: With canonical mode off, every key is handed over on its own: <em>{n}</em> calls to read(), and Backspace and Enter arrive as raw bytes the program must interpret itself.
say.sig: The line discipline turned Ctrl+C into <em>SIGINT</em> and threw away the pending line; the program received not a single byte.
say.noecho: Echo is off, so nothing appears on the screen, yet the program still gets the input: this is how password prompts work.
:::

With the default "typo, then Backspace" you pressed {=ch2.typoKeys} keys, one of them a stray <code>x</code>, one Backspace and one Enter; the program made {=ch2.cookedReads} <code>read()</code> and got {=ch2.cookedBytes} bytes, <code>ls -l\n</code>. It never saw the <code>x</code> or the Backspace. Turn canonical mode off and the same keys become {=ch2.rawReads} calls to <code>read()</code>, one byte each, with Backspace arriving as byte <code>0x7f</code>. That is why full-screen programs go into raw mode: they want to decide what every key means.

The names for this chapter: **pseudo-terminal**, **line discipline**, **canonical and raw mode**, **termios**. Keep one idea: **a terminal is not a screen but a pair of kernel devices plus a set of rules**, and whoever holds the master is the "screen". tmux takes the master for itself.

The real line discipline is far more involved: flow control (Ctrl+S and Ctrl+Q), combinations of <code>VMIN</code> and <code>VTIME</code>, erasing by character rather than by byte under UTF-8 (<code>IUTF8</code>), <code>ECHOK</code> and a dozen more switches. In the model "Enter becomes newline" is always on, while true raw mode turns that off too. {.take}

## Sessions, Process Groups, the Controlling Terminal: Who Gets the Signal {#ch3}

::: strings
toc: Sessions, groups and signals
:::

The kernel uses three levels of grouping to decide where signals go: a session is one login, a process group is one job, and the controlling terminal is the session's one terminal. Ctrl+C and window resizes go to the foreground process group; a hangup goes first to the session leader. {.law}

The line discipline from chapter 2 knows to turn Ctrl+C into SIGINT, but SIGINT for whom? A terminal may have a shell, a <code>vim</code> in the foreground and a <code>make &amp;</code> in the background all at once, and Ctrl+C clearly should not interrupt all three. The answer Unix gave when it added job control in the 1980s is three levels of grouping:

- **Session**: a process that calls <code>setsid()</code> creates a new session and becomes its **session leader**. A new session starts without a terminal; when the leader opens a terminal slave nobody owns yet (or asks explicitly with <code>ioctl(TIOCSCTTY)</code>), that terminal becomes the session's **controlling terminal**. At login, sshd does this for your bash. {#sg1}
- **Process group**: the shell puts each command (including every process of a pipeline) in its own process group. That is a "job". {#sg2}
- **Foreground process group**: a controlling terminal recognises exactly one foreground process group at a time, set by the shell with <code>tcsetpgrp()</code>. A background job that tries to read from the terminal gets SIGTTIN and stops. {#sg3}

With these levels every signal has an address. Ctrl+C and Ctrl+Z go to every process in the **foreground process group**. When you resize a window, the terminal emulator tells the kernel the new rows and columns with an <code>ioctl(TIOCSWINSZ)</code> on the master, and the kernel sends **SIGWINCH** to the **foreground process group**; vim reads the new size and redraws (chapter 8 uses this again). On a hangup, the Linux kernel detaches the terminal from every process in the session and sends SIGHUP to the **session leader**; POSIX also says that when the controlling process exits the foreground process group gets SIGHUP, and that an "orphaned process group" containing stopped processes gets SIGHUP followed by SIGCONT. The rest of the forwarding is what bash did in chapter 1.

::: diagram dg-session keys=dg.session
cap: Figure 3. Three process groups in one session. The controlling terminal belongs to the whole session, but only one process group is in the foreground at a time; the four lines below say where each kind of event sends its signal. Schematic, not to scale.
aria: Diagram: a large dashed box is one session with controlling terminal pts/0; inside it three process groups: bash (session leader), vim in the foreground and make in the background; four lines of text below explain Ctrl+C, a window resize, a hangup and setsid
sess: A session: one login
ctty: Controlling terminal: /dev/pts/0
g1: Group 1: bash
g1s: Session leader (controlling process)
g2: Group 2: vim (foreground)
g2s: The terminal's one foreground group
g3: Group 3: make & (background)
g3s: Reading the terminal → SIGTTIN
r1: Ctrl+C / Ctrl+Z → foreground group
r2: Window resized → SIGWINCH → foreground
r3: Hangup → SIGHUP → session leader
r4: setsid() starts a new session: none apply
:::

Now reread the five rows of the chapter 1 model in these terms. With "just run it" and "background with &", python is in bash's session and job table, so the forwarded SIGHUP is certain to reach it. "disown" takes it out of the job table but not out of the session, and its output is still wired to the dead terminal. "nohup" changes how it handles the signal but does not take it off that terminal either. To survive the loss of a terminal **completely**, a process has to do two things at once: **not be in that terminal's session**, and **not write to that terminal**.

<code>setsid python train.py &gt; log.txt 2&gt;&amp;1 &amp;</code> very nearly does: a new session with no controlling terminal, output in a file. Yet you still have no screen to come back to. tmux does both things and adds a third: it gives each program **a terminal of its own**, keeps that terminal's master, and is itself a process with no controlling terminal.

Process 1 inside a container follows special signal rules (the kernel does not deliver a signal that the process has not installed a handler for); that is a separate question, covered in [[how-containers-isolate-a-process#ch9|PID 1 in a container]]. {.take}

## tmux in Two Halves: Server and Client {#ch4}

::: strings
toc: Server and client
:::

Each time you type <code>tmux</code> you start a short-lived client; the real work is done by a server that was forked off the first time and cut loose from every terminal. The two talk over a Unix socket that only you can reach, and what the client hands over is not keystrokes but its terminal itself. {.law}

Open a terminal and type <code>tmux</code>. The process first works out an address: <code>/tmp/tmux-&lt;your user id&gt;/default</code>. The rule is in <code>make_label</code> in <code>tmux.c</code>: the directory prefix comes from the <code>TMUX_TMPDIR</code> environment variable, or <code>/tmp</code>; the directory is created with mode 0700 so only you can enter it; and if it is not owned by you, or any of the three "other users" permission bits is set, tmux refuses to use it with "directory has unsafe permissions". <code>-L name</code> replaces the final <code>default</code>; <code>-S path</code> gives a full path. The address is a **Unix domain socket**: it looks like a file but is really a channel between two processes on the same machine.

The client tries to connect. If nothing answers (no file, or a file nobody is listening on) and the command needs a server, the client starts one. So that two clients starting at once do not create two servers, it first takes a lock on a <code>.lock</code> file next to the socket. Then comes the key step, <code>proc_fork_and_daemon</code> in <code>proc.c</code>: it makes a connected pair of sockets with <code>socketpair</code>, then <code>fork</code>s; the child calls <code>daemon(1, 0)</code>, a library function that forks once more, calls <code>setsid()</code> to start a new session and points standard input and output at <code>/dev/null</code>. The result is a process with **no controlling terminal**: none of the terminal signals from chapter 3 can ever reach it. That process is the **tmux server**. In <code>server.c</code> it starts listening on the socket, while the client that launched it becomes its first client through the other end of the socketpair.

Next the client introduces itself. <code>client_send_identify</code> in <code>client.c</code> sends, in order: a few flag words, the terminal's <code>TERM</code> name and features, the terminal device name (such as <code>/dev/pts/0</code>), the current directory, the capabilities of this terminal as read from the terminfo database, and then the two most unusual messages: <code>MSG_IDENTIFY_STDIN</code> and <code>MSG_IDENTIFY_STDOUT</code>. They carry no data but a **file descriptor**: the client duplicates its standard input and output and hands them to the server using the Unix-socket feature for passing file descriptors (<code>SCM_RIGHTS</code>). Last come its process id, its whole environment and "done". The message format is called imsg, a small library borrowed from OpenBSD: each message has a type, some data and optionally one file descriptor.

When "done" arrives (<code>server_client_dispatch_identify</code> in <code>server-client.c</code>) the server calls <code>tty_init</code> with that file descriptor, and from then on **the server reads and writes your terminal directly**. It puts the terminal into raw mode (<code>tty_start_tty</code> in <code>tty.c</code> clears ICANON, ECHO, ISIG and others), so every key you press reaches the server unchanged, and the screens it computes are written straight into that terminal. The client process has almost nothing left to do: when the window is resized it gets SIGWINCH and sends a <code>MSG_RESIZE</code> to nudge the server; when it gets SIGHUP it exits with "lost tty"; when the server says "detach" or "exit" it prints <code>[detached (from session work)]</code> and ends.

::: diagram dg-split keys=dg.split
cap: Figure 4. Client, socket and server. While introducing itself the client hands over its terminal's file descriptors, and from then on the server reads and writes that terminal directly; the server itself has no controlling terminal, and each pane is a pseudo-terminal whose master the server holds. Schematic, not to scale.
aria: Diagram: at the top the tmux client, in the middle the Unix socket /tmp/tmux-UID/default, below it the tmux server, and below that two panes, each with its own pseudo-terminal; arrows on the left label the identify messages and file descriptors the client sends
client: tmux client (in your terminal)
clients: Short-lived; there can be many
m1: ① TERM, tty name, cwd, environment
m2: ② The terminal's terminfo capabilities
m3: ③ File descriptors for stdin and stdout
sock: Unix socket
socks: /tmp/tmux-501/default, directory 0700
server: tmux server (daemon)
servers: No controlling terminal; holds the panes
pane1: Pane %0
pane1s: master → pts/1
pane2: Pane %1
pane2s: master → pts/2
f1: After identify, the server drives the client's tty
f2: The client only passes on SIGWINCH and waits
f3: tmux typed inside tmux: one more client
:::

Why split it this way? The server has to outlive every terminal, so it **must not have** one; yet people always look at it through some terminal, so a stand-in has to "borrow" one. The thinner the stand-in the better: losing it costs nothing. Each time you type <code>tmux ls</code> or call <code>tmux send-keys</code> from a script, a new client connects, sends one command (<code>MSG_COMMAND</code>), takes the result and leaves. Inside a pane the environment variable <code>TMUX</code> holds the socket path, the server's process id and the session number, so a <code>tmux</code> typed inside tmux knows which server to talk to, and warns you that "sessions should be nested with care".

A small curiosity: the server uses the "executable" permission bits of the socket file to say whether any client is attached (<code>server_update_socket</code> in <code>server.c</code>), and some people show a marker in their shell prompt from it.

The names for this chapter: **daemon**, **Unix domain socket**, **file-descriptor passing**. Two cases do not follow the steps above exactly: a client in control mode (<code>tmux -C</code>, or <code>-CC</code> as used by iTerm2) relays a text protocol itself; and some distributions start the server through systemd socket activation (<code>systemd_create_socket</code>), a build-time option. {.take}

## The Object Tree: Sessions, Windows, Panes {#ch5}

::: strings
toc: Sessions, windows, panes
:::

The server holds only a few kinds of thing: sessions, windows, panes, and the "links" that attach windows to sessions; a client is just a pointer to one session. Attaching and detaching change that pointer and nothing else. {.law}

The tmux manual describes the structure plainly: one server manages several **sessions**; a session has several **windows**, like browser tabs, one shown at a time; a window is divided into **panes**, each a rectangle. In <code>tmux.h</code> they are a handful of structs:

- <code>struct session</code>: a name, a number (<code>$0</code>…), a set of <code>winlink</code>s, the current window, its own options and environment. {#st1}
- <code>struct winlink</code>: an index <code>idx</code>, the session it belongs to, and the window it points to. The number on the left of <code>0:zsh 1:logs</code> in the status line is that index. {#st2}
- <code>struct window</code>: a number (<code>@0</code>…), a name, the list of panes, the layout tree, a size, and a **reference count**: how many winlinks point at it. {#st3}
- <code>struct window_pane</code>: a number (<code>%0</code>…), a file descriptor <code>fd</code> (the pseudo-terminal's **master**), the child's process id, and the screen and parser of chapter 7. {#st4}
- <code>struct client</code>: the client's terminal and a pointer to a session. {#st5}

Why the extra winlink? Because one window can appear in several sessions at once. <code>tmux link-window -s work:logs -t ops:1</code> copies nothing; it adds a winlink in ops pointing at the same window and bumps the reference count. Deletion follows the count too: killing a session only removes its winlinks; a window is destroyed only when its count reaches zero (<code>window_remove_ref</code> in <code>window.c</code>), its panes are closed, and once a master closes the shell inside gets a hangup exactly as in chapter 1. Strictly, then, this is a graph rather than a tree: a window can have several parents, and the reference count keeps deletion safe.

To create a pane, <code>spawn_pane</code> in <code>spawn.c</code> calls <code>fdforkpty</code>: open a pseudo-terminal pair, then <code>fork</code>; the child calls <code>setsid()</code> for a new session, makes the slave its controlling terminal and its standard input and output, and runs your shell with <code>TMUX</code>, <code>TMUX_PANE</code> and <code>TERM</code> (chapter 8) in its environment. The server keeps the master. **Every pane = one pseudo-terminal = one shell in a session of its own.**

::: diagram dg-tree keys=dg.tree
cap: Figure 5. Two sessions, three windows, four panes. The dashed violet line is link-window: the logs window hangs in both work and ops, so its reference count is 2. Each small green box is one pseudo-terminal with its shell. Schematic, not to scale.
aria: Diagram: the server at the top; below it the sessions work and ops; below them the windows @0, @1 and @2, with @1 linked from both sessions; at the bottom four panes, each with its own pseudo-terminal
srv: tmux server
srvs: sessions tree, windows tree, clients list
s1: Session work
s1s: winlinks 0, 1
s2: Session ops
s2s: winlinks 0, 1
lnk: link
w0: @0 zsh
w0s: refs 1
w1: @1 logs
w1s: refs 2
w2: @2 htop
w2s: refs 1
p0: %0
p0s: pts/1
p2: %2
p2s: pts/3
p1: %1
p1s: pts/2
p3: %3
p3s: pts/4
l1: Session → winlink (index) → window
l2: Window → panes (the layout tree arranges them)
l3: Pane → pseudo-terminal master + one child
l4: A window's refs = the winlinks pointing at it
l5: Client → session: attach/detach change only this
:::

::: lab ch5-model
model.title: Build a tree, then take a session away
model.how: Drag the "command" slider to run the tmux commands one at a time and watch the object graph grow; at the last step, kill-session, see which panes are closed. Then untick "run link-window" and step through again.
ctl.step: Command
ctl.link: Run link-window
viz.aria: The current graph of sessions, windows, panes and clients; panes that have been closed are marked red
v.server: server
v.clients: clients
v.sessions: sessions
v.windows: windows
v.panes: panes
v.detached: (detached)
v.none: the server has exited
read.s: Sessions
read.w: Windows
read.p: Panes = PTYs = shells
read.closed: Panes closed
say.build: There are now <em>{p}</em> panes, which means {p} pseudo-terminals and {p} shells; {l} winlinks point at {w} windows.
say.detached: Client A has detached: the object graph has not changed at all; A simply no longer points at a session. The programs in the panes have no idea anything happened.
say.killed: kill-session removed work's two winlinks: @0 dropped to 0 references and was destroyed, closing <em>{c}</em> panes; @1 is still referenced by ops and survives.
say.killedNoLink: Without link-window both of work's windows drop to 0 references, all <em>{c}</em> panes close, and logs is gone too.
:::

At step 4 the server holds {=ch5.panes} panes (so {=ch5.panes} pseudo-terminals and {=ch5.panes} shells) and {=ch5.winlinks} winlinks but only {=ch5.windows} windows: the extra winlink is the link-window. At step 6 client A detaches and nothing in the graph changes; that is all "detach" means: the client no longer points at the session (and the client process then exits), and everything else stays. At the last step, kill-session closes {=ch5.closed} panes and leaves {=ch5.leftWin} windows with the link, and closes {=ch5.closedNo} panes without it.

So "the session is still there" means, concretely: inside the server process those structs still exist, and every pane's master file descriptor is still open. Once the last session goes, the server exits by itself: <code>server_loop</code> in <code>server.c</code> ends the loop when the <code>exit-empty</code> option is on (the default) and no sessions remain.

The model has no session groups (<code>new-session -t</code> makes several sessions share one set of windows), no option inheritance (server, session, window and pane each have a layer of options, and a missing one is looked up in the layer above), no layout-tree detail, and none of the floating panes added in 3.7 (chapter 10). {.take}

## Why It Survives the Dropped Connection {#ch6}

::: strings
toc: Why it survives
:::

When the connection drops, only the borrowed side dies: sshd's terminal, your shell, the tmux client. The server holds every pane's master and keeps reading and recording when nobody is watching, so the programs in the panes notice nothing at all. {.law}

Now the "inside tmux" row of the chapter 1 model can be matched to the source step by step. Go back to that model, pick it and start from step 0.

The first step is the same as without tmux: sshd notices the connection has gone, exits and closes the master of <code>/dev/pts/0</code>; the kernel hangs pts/0 up and sends SIGHUP to its session leader, bash. Bash forwards SIGHUP to its jobs, and this time its job is the **tmux client**. In its signal handler in <code>client.c</code> the client records "lost tty" as its reason and exits. Meanwhile the server, which is reading the terminal the client handed over (the file descriptor passed in chapter 4), reads end-of-file or an error, so <code>tty_read_callback</code> in <code>tty.c</code> calls <code>server_client_lost</code> and removes the client from its list. The session's count of attached clients drops by one, and that is all.

Then there is what does not happen. Python is running in pane <code>%0</code>, and its controlling terminal is <code>/dev/pts/1</code>: a different pseudo-terminal in a different session, untouched by the hangup of pts/0. The master of pts/1 is in the server's hands, the server has not exited, so nobody closes it. Python keeps writing to pts/1, the kernel queues the bytes on the master side, and when the server's event loop (chapter 9) sees the master is readable it calls <code>window_pane_read_callback</code> in <code>window.c</code> to read them and hand them to the parser, which plays them into the grid (chapter 7).

One detail is what makes "keeps reading when nobody watches" true. On every pass of its loop the server decides in <code>server_client_check_pane_buffer</code> (<code>server-client.c</code>) whether to pause reading a pane, and the only case in which it pauses is when the attached clients are **all** control-mode clients that have not yet taken their data. The source says it in so many words: with no clients attached at all (<code>attached_clients == 0</code>) reading stays on. So python can never get stuck in <code>write()</code> because "nobody is looking at the screen". What is read stays on the current screen; lines scrolled off the top go into history, by default up to {=ch6.hist} lines per pane (<code>history-limit</code>), and older lines are dropped.

::: diagram dg-alive keys=dg.alive
cap: Figure 6. When the connection drops, the red top half disappears: the pts/0 that sshd held, your bash and the tmux client. Nothing in the bottom half moves: the server holds the master of pts/1, python writes to pts/1 and the server goes on reading. Schematic, not to scale.
aria: Diagram: in the top half, red dashed boxes for sshd with pts/0 and for bash with the tmux client, marked as gone; in the bottom half the tmux server, the pts/1 master and slave, and the bash and python in the pane, marked as still running
gone: Gone when the line drops
a1: sshd and /dev/pts/0
a1s: Master closed, terminal hung up
a2: bash and the tmux client
a2s: Get SIGHUP and exit
cut: server drops that client
stay: Untouched
b1: tmux server
b1s: No controlling terminal; holds pts/1 master
b2: /dev/pts/1 (pane %0's terminal)
b2s: Nobody closes the master: no hangup
b3: bash and python in the pane
b3s: Keep writing; the server keeps parsing
:::

Hours later you log back in and type <code>tmux attach</code>. This is a brand-new client: a new sshd, a new pts/0, a new bash and a fresh introduction. The server attaches it to the session and then **redraws the whole screen from the current grid**. It does not replay every byte python wrote in those hours; it shows what the screen looks like now. What scrolled away is in the history, which you browse in copy mode (chapter 9). That is why it looks as if the program "kept running" rather than "is being replayed".

When does the server itself die? A hangup cannot touch it; it ends only when the last session is closed (<code>exit-empty</code>); on <code>tmux kill-server</code> or SIGTERM; if it crashes; when the machine reboots; or when the system clears out all your processes as you log out (chapter 10). When the server dies all its masters close at once, and every pane gets a hangup exactly as in chapter 1. What tmux protects is precisely "as long as the server process lives".

In the model the server reads end-of-file, as in reality, though a real server may read an error (EIO) instead of zero bytes; both go through the same <code>server_client_lost</code>. If the pane runs a full-screen program such as vim, which draws on the "alternate screen", reattaching restores that alternate screen too. {.take}

## A Terminal Inside a Terminal: Playing a Byte Stream into a Grid {#ch7}

::: strings
toc: From bytes to a grid
:::

Programs do not write pictures; they write a stream of bytes with control characters and escape sequences mixed in. tmux runs every pane's stream through a state machine, and the result is a grid of cells. That grid is what the pane really is: it stays in the server while you are away, and it is what tmux redraws from when you come back. {.law}

Chapter 6 said the server "plays the bytes into a grid". That step deserves a closer look, because it is the root of "reattach and everything is as you left it". What a program writes to a terminal falls into three kinds:

- **Printable characters**: placed in the cell under the cursor, which then moves one cell right. {#bk1}
- **Control characters**: bytes below 32. <code>\r</code> returns to the start of the line, <code>\n</code> moves down a line (scrolling the screen at the bottom), <code>\b</code> moves left one cell, <code>\t</code> jumps to the next tab stop. {#bk2}
- **Escape sequences**: short runs of bytes starting with ESC (<code>0x1b</code>). The most common are CSI sequences: <code>ESC [</code>, then numeric parameters separated by semicolons, then a final letter that says what to do. <code>ESC[1;34m</code> makes the following text bold blue, <code>ESC[2J</code> clears the screen, <code>ESC[5;10H</code> moves the cursor to row 5, column 10, <code>ESC[K</code> erases to the end of the line. OSC sequences start with <code>ESC ]</code>; for instance <code>ESC]2;title BEL</code> sets the window title. {#bk3}

Most of this language comes from the ECMA-48 / ANSI X3.64 standard and DEC's VT100 family. Your terminal emulator speaks it; tmux keeps one parser per **pane** inside the server. The comment at the top of <code>input.c</code> says the parser follows the DEC ANSI parser state machine described by Paul Williams on vt100.net, with a few states added for tmux (such as screen's <code>ESC k</code> for renaming a window).

::: diagram dg-parser keys=dg.parser
cap: Figure 7. The parser's main states. Ordinary characters go straight into the grid from the "ground" state; ESC moves to the escape state, a following [ to CSI, which collects parameters until a final byte between 0x40 and 0x7E triggers an action and returns to ground. An OSC string is collected until BEL or ESC \. Schematic, not to scale.
aria: Diagram: five state boxes from top to bottom, ground, escape, CSI parameters, dispatch and OSC string; arrows labelled ESC, left bracket and final byte, and dashed lines on the left returning to ground after an action
ground: Ground
grounds: Printable character → into the grid
eESC: ESC
esc: Escape
escs: The next byte picks the kind
eBr: [
csi: CSI: collect parameters
csis: Digits and semicolons, e.g. 1;34
eFin: final byte m H J K…
disp: Dispatch: colour, move, clear
disps: Changes the grid, not a screen
osc: OSC string: ESC ]
oscs: Collected until BEL or ESC \
n1: Controls (\r \n \b) act even mid-escape or CSI
n2: State survives read(): a sequence can split
n3: The result: a grid plus the scrolled history
:::

A key property of the state machine is that **its state survives from one <code>read()</code> to the next**. How many bytes the server gets from the master at a time depends on when the program wrote and when the kernel woke the server, so an <code>ESC[31m</code> may well arrive as <code>ESC[3</code> and then <code>1m</code>. The parser only has to remember "I'm in CSI parameters and have a 3 so far" and carry on next time.

What the parser produces lives in the grid managed by <code>grid.c</code>: each line is a row of cells, and each cell records a character (possibly multi-byte UTF-8; wide characters such as Chinese take two cells), its attributes (bold, underline, reverse…) and its foreground and background colours. Where the cursor is and what the current colour is are kept in the pane's screen state too. Lines that scroll off the top move into the history part of the same grid, and beyond <code>history-limit</code> the oldest are dropped. Programs such as vim and less switch to the "alternate screen" (<code>ESC[?1049h</code>), a separate grid with no history; when they switch back, the original content is still there.

::: lab ch7-model
model.title: A tiny parser: bytes in, grid out
model.how: Pick a piece of program output, then drag "bytes read" to feed the parser one byte at a time. Above is the byte stream (grey not yet read, violet escape sequences, gold control characters, a dashed red line where one read() ends); below is a {=ch7.w}×{=ch7.h} grid with the cursor cell in gold.
ctl.p: Program output
p.ls: Coloured ls
p.progress: Progress bar
p.top: top refreshing
p.split: A split sequence
p.scroll: Scrolling
ctl.upto: Bytes read
viz.aria: The current grid, one character per cell, with colour and weight as parsed and the cursor cell highlighted
st.ground: ground
st.escape: escape
st.esc_inter: escape intermediate
st.csi_entry: CSI entry
st.csi_param: CSI parameters
st.csi_inter: CSI intermediate
st.csi_ignore: CSI ignore
st.osc: OSC string
st.osc_esc: OSC end
read.state: Parser state
read.cur: Cursor (row, col)
read.hist: Lines in history
read.title: Window title
say.ls: Of {total} bytes only <em>{printed}</em> are visible characters; the rest are {seq} escape sequences and a few controls. Colour does not live outside the grid; it is stored on each cell.
say.progress: Each update of the progress bar writes \r to go back to the start and overwrites the same line: the grid only ever holds one line and nothing goes into history.
say.top: Clear, position, change one number: programs like top almost never rewrite the screen, they send small orders such as "put 97% at row 1, column 6".
say.split: The boundary between two read() calls falls inside an escape sequence; the parser stops in the <em>{state}</em> state, remembering the parameter "{params}", and picks up where it left off with the next chunk.
say.scroll: {lines} lines in all, but the grid is only {h} rows tall, so the first <em>{hist}</em> lines have rolled into history.
say.mid: At this point the parser is in the <em>{state}</em> state; keep dragging right to see where the next byte takes it.
:::

The default "coloured ls" is {=ch7.lsBytes} bytes, of which only {=ch7.lsPrinted} are visible characters, plus {=ch7.lsSeq} escape sequences. "Scrolling" writes {=ch7.scrollLines} lines into a {=ch7.w}×{=ch7.h} grid, so the first {=ch7.scrollHist} end up in history. "A split sequence" stops in the CSI-parameter state at the boundary, which is exactly why the parser has to be a state machine **with memory**.

So tmux is a complete terminal emulator in its own right, except that the screen it emulates is not shown anywhere: it lives in the server's memory. The programs in a pane believe they are talking to a terminal; they are talking to tmux.

The model knows only ASCII, implements about a dozen sequences, and wraps as soon as the cursor reaches the right edge (real terminals and tmux defer the wrap by one character). It has no scroll regions, tab-stop setting, mouse modes, bracketed paste, DCS passthrough, OSC 52 clipboard or image protocols. <code>input.c</code> handles an order of magnitude more sequences. {.take}

## Drawing for Every Client: Size, terminfo and Colour {#ch8}

::: strings
toc: Size, terminfo, colour
:::

There is one grid per pane, but several clients may be looking at it, each with a different size and different abilities. tmux first settles how large the window should be by a fixed rule, then uses each terminal's own capability table to translate changes in the grid into bytes that terminal understands. {.law}

There are **two TERMs** here, and many colour and key problems come from mixing them up. The outer one is your terminal emulator's type, such as <code>xterm-256color</code>: the client passes it, together with the terminfo capabilities it looked up, to the server when it introduces itself (chapter 4), and the <code>terminal-features</code> and <code>terminal-overrides</code> options can add to or correct it. The inner one is the <code>TERM</code> that programs in a pane see, set by the <code>default-terminal</code> option: its default in the source is <code>screen</code>, and since 3.3 the build uses <code>tmux-256color</code> instead if the system has that terminfo entry (<code>configure.ac</code>). Vim sends sequences to tmux according to the inner TERM; tmux parses them into the grid and re-encodes them for the outer terminal's abilities. If the outer terminal lacks 24-bit colour, tmux maps colours to the nearest of 256 (<code>colour_find_rgb</code>, called from <code>tty.c</code>). So "the colours are wrong" splits into two questions: is the inner TERM one tmux understands, and has tmux recognised that the outer terminal supports true colour (<code>tmux info</code> shows the capability table it ended up with)?

There are two kinds of redraw. On attach, on switching windows and on resize, <code>screen-redraw.c</code> draws the whole window; the rest of the time drawing is incremental: for each change the parser makes to the grid, the matching <code>tty_cmd_*</code> function in <code>tty.c</code> translates it for every client watching that pane, as "insert a line here", "clear to the end of the line" or "write these characters". If a terminal lacks a capability (for example <code>tty_cmd_insertline</code> finds it cannot insert lines), tmux falls back to redrawing the affected region.

Size needs settling too: a window can have only one. The rule is <code>clients_calculate_size</code> in <code>resize.c</code>: each client offers its columns and its "rows minus the status line", and the window's <code>window-size</code> option decides: <code>largest</code> takes the maximum in each direction, <code>smallest</code> the minimum, <code>latest</code> (the default since 3.1) only the client that was active most recently, and <code>manual</code> ignores clients and keeps the window's own size (<code>default-size</code>, 80×24 by default). A client larger than the window sees the spare area filled with dots; a smaller one sees only part of it, and tmux pans to follow the cursor.

Once the window size is fixed, the layout tree shares it out among the panes. For a left-right split, <code>layout_split_sizes</code> in <code>layout.c</code> keeps one column for the border, gives the new right-hand pane <code>(width+1)/2−1</code> columns and the left-hand one the rest. The server then does <code>ioctl(TIOCSWINSZ)</code> on each pane's master and the kernel sends SIGWINCH to the pane's foreground process group (chapter 3). Between you dragging the terminal window and vim reflowing, the signal makes a round trip: tmux client (SIGWINCH) → server (<code>MSG_RESIZE</code>) → the pane's pts → vim (SIGWINCH).

::: diagram dg-redraw keys=dg.redraw
cap: Figure 8. One grid, drawn for two different terminals. The server fixes the window size by the window-size rule, then encodes for each terminal with that terminal's own capability table: the bigger terminal gets dots in the spare area, the one without true colour gets 256 colours. Schematic, not to scale.
aria: Diagram: the pane's grid at the top, the tmux server in the middle, and two client boxes at the bottom, each labelled with its terminal size, TERM and capabilities, and what it ends up showing
grid: The pane's grid (only one)
grids: Characters + attributes + colours + history
srv: Server: sizes the window, encodes per client
srvs: window-size; one capability table per client
ca: Client A
cas: 200×50
cat: xterm-256color
cau: Dots fill the rest
cb: Client B
cbs: 80×24
cbt: screen
cbu: Truecolour → 256
f1: Inner TERM: default-terminal
f2: Outer TERM: each client's own
f3: Size: largest, smallest, latest or manual
f4: Size changed → TIOCSWINSZ → SIGWINCH
f5: Colours wrong: check the two TERMs apart
:::

::: lab ch8-model
model.title: Two clients, one window
model.how: Pick a window-size rule, then drag the column counts of the two terminals (A is 50 rows tall, B 24, each with one status line). Watch how big the window ends up, how many columns each of the two panes gets, and whether each terminal shows it "exactly", "with dots" or "only in part". With latest, also switch "last key from".
ctl.w: window-size
ctl.l: Last key from
ctl.a: A's columns
ctl.b: B's columns
viz.aria: Sketch of the two client terminals; green is the two panes of the window, the gold bar is the border between them, grey dots fill the area outside the window
v.term: Client {id}: {sx}×{sy}
read.win: Window size
read.panes: Left + border + right
read.a: A sees
read.b: B sees
v.fit: exact fit
v.fill: dots on {c} cols, {r} rows
v.crop: misses {c} cols, {r} rows
say.latest: latest: the window follows the client that last pressed a key, {who}, and is <em>{size}</em>; the other one either shows dots or sees only a corner.
say.smallest: smallest: the window takes the smaller of the two, <em>{size}</em>; everyone sees all of it, and the big screen has dots in the spare area.
say.largest: largest: the window takes the larger, <em>{size}</em>; the big screen is used fully and the small one sees only part.
say.manual: manual: the window ignores the clients and stays <em>{size}</em> (default-size).
:::

With the default latest rule and A the last to press a key, the window is A's {=ch8.large} (50 rows minus a status line); B is only 80 columns wide and misses {=ch8.hidden} of them. Switch to smallest and the window becomes {=ch8.small}, the two panes split {=ch8.smallSplit} columns, and A's screen has {=ch8.fill} columns of dots on the right. That is where "two people on one session and the screen is full of dots" comes from; the cures are to change <code>window-size</code>, to turn on <code>aggressive-resize</code> for the window (count only the clients currently looking at it), or to kick the other clients off with <code>tmux attach -d</code>.

The model ignores pixel sizes (needed for image protocols), the per-window sizes control-mode clients can report, multi-line status bars, zoomed panes and <code>aggressive-resize</code>. {.take}

## One Event Loop, a Prefix Key and Commands {#ch9}

::: strings
toc: Event loop, keys, commands
:::

The whole server is one event loop on one thread: it watches the listening socket, every client's terminal, every pane's master, timers and signals, and handles whichever is ready. A slow client must not hold up everyone else, so tmux would rather throw away the output meant for it and redraw its whole screen later. {.law}

Event loops come up elsewhere on this site: one thread waits on a large set of file descriptors, the kernel says through epoll or kqueue which are ready, and the thread handles them in turn and waits again; no locks are needed, and the price is that nothing may hold the thread for long ([[how-nginx-handles-ten-thousand-connections#ch3|Nginx's event loop]], [[how-redis-answers-in-microseconds#ch1|Redis's single-threaded event loop]]). tmux uses the libevent library: <code>proc_loop</code> in <code>proc.c</code> calls <code>event_loop(EVLOOP_ONCE)</code> again and again to handle the events ready in this round, then calls <code>server_loop</code> in <code>server.c</code>, which first runs whatever commands in the command queue can run, then enters <code>server_client_loop</code> to check window sizes, check pane buffers (chapter 6's "should reading pause?") and redraw the clients that need it.

::: diagram dg-loop keys=dg.loop
cap: Figure 9. One turn of the tmux server's event loop. libevent waits on every file descriptor, timer and signal; each ready event runs its callback; then the command queue runs, and finally sizes are checked and clients redrawn together. Schematic, not to scale.
aria: Diagram: four stages from top to bottom, wait for events, callbacks, run the command queue, check sizes and redraw, with a dashed arrow on the right back to the first stage
wait: event_loop: wait on all of it
waits: libevent, over epoll or kqueue
src1: · Listening socket: a new client
src2: · Client ttys: keys; pane masters: output
src3: · Timers (status line, slow clients), signals
cb: Callbacks: read keys, read panes, parse
cbs: Pane output → parser → grid
cmdq: server_loop: run the command queue
cmdqs: Key bindings, config file, tmux commands
draw: server_client_loop: size and redraw
draws: Write only what changed to each client
f1: One thread, no locks; nothing may take long
f2: A client that can't keep up must not stall others
:::

"A client that can't keep up" is a real problem. You are attached to tmux over a very slow link and someone runs <code>cat</code> on a huge log in a pane: the server parses hundreds of kilobytes a second, but only tens of kilobytes a second can flow out to you. Queue it all faithfully and the queue keeps growing, so Ctrl+C takes many seconds to show any effect. <code>tty.c</code> sets two thresholds, both tied to the number of cells on that terminal:

- when the output buffer reaches <code>TTY_BLOCK_START</code> = 1 + columns×rows×8 bytes ({=ch9.start} bytes for an 80×24 terminal), the whole buffer is **simply discarded**, the client is marked "blocked", and from then on output for it is only counted, not queued; {#tb1}
- every 100 ms it checks: if fewer than <code>TTY_BLOCK_STOP</code> = 1 + columns×rows÷8 bytes ({=ch9.stop}) were discarded in that interval, things have calmed down, so the block is lifted and **the whole screen is redrawn once**; otherwise it waits another 100 ms. {#tb2}

Discarding loses nothing, because the real state is in the grid, and one redraw catches up.

::: lab ch9-model
model.title: A slow client: queue it, or drop it and redraw
model.how: Drag "pane output" and "link speed" and watch the output buffer for the slow client. The pane produces output for the first second, then stops. The gold line is what tmux does, the red line is what an honest queue would do, and violet marks the time the client is blocked.
ctl.r: Pane output
ctl.bw: Link speed
cv.aria: Horizontal axis time from 0 to 2 seconds, vertical axis bytes waiting to be sent to the slow client; the gold line is tmux's buffer, the red line the queue if nothing were discarded, violet areas the blocked periods
cv.x: time (ms)
cv.y: bytes waiting
cv.start: TTY_BLOCK_START
cv.stop: output stops
lg.tmux: tmux: discard at the threshold, redraw later
lg.naive: An honest queue
lg.block: Blocked
read.max: Largest backlog
read.lag: Worst lag
read.drop: Bytes discarded
read.naive: An honest queue lags
say.block: At <em>{at}</em> ms the buffer passes {start} bytes, so tmux discards it and blocks the client; after the output stops, the last screen arrives at <em>{last}</em> ms. An honest queue would be {naive} behind.
say.keep: The link keeps up: the buffer never reaches {start} bytes and nothing needs discarding.
:::

By default the pane produces {=ch9.rate} kB a second and the link carries only {=ch9.bw} kB: at {=ch9.blockAt} ms the buffer passes the threshold, tmux discards it and blocks the client, the backlog never exceeds {=ch9.maxOut} bytes, so you are never more than about {=ch9.maxLag} s behind, and after the output stops the last screen arrives at {=ch9.lastScreen} ms. An honest queue would grow to {=ch9.naiveMax} bytes and leave you {=ch9.naiveLag} s behind. That is why, when you <code>cat</code> a huge file in tmux over a slow link, the screen jumps instead of scrolling on and on.

Keys travel through the same loop. The server reads raw bytes from the client's terminal and <code>tty-keys.c</code> recognises them as keys: the up arrow is three bytes, <code>ESC [ A</code>, but a lone press of Escape is also <code>ESC</code>, so the server has to wait a moment to see whether more bytes follow. That wait is <code>escape-time</code>, {=ch9.escape} ms by default since 3.5 and 500 ms before, once the reason vim users found Escape "half a beat slow" inside tmux.

A recognised key is looked up in a **key table**. By default the <code>root</code> table applies, and most keys are written straight into the current pane's master; the prefix key (Ctrl+B by default) switches to the <code>prefix</code> table for the next key: <code>%</code> splits left and right, <code>d</code> detaches, <code>[</code> enters copy mode. Copy mode has key tables of its own for moving over the grid and history, selecting text, and putting it into a paste buffer or, through OSC 52, onto the outer terminal's clipboard.

::: diagram dg-keys keys=dg.keys
cap: Figure 10. Keys move between key tables. Without a prefix the root table applies; the prefix key sends the next key to the prefix table and then returns to root; in copy mode keys go to copy mode's table until it is left. Schematic, not to scale.
aria: Diagram: three boxes from top to bottom, the root key table, the prefix key table and the copy-mode key table, with arrows labelled with the prefix key Ctrl+B and a left bracket, and a dashed line on the left back to root
root: root table
roots: Most keys go straight into the pane
pfx: Ctrl+B
prefix: prefix table
prefixs: % split · d detach · c new window
lb: [
copy: copy-mode(-vi) table
copys: Move over grid and history, select
f1: Every binding ends in a command
f2: bind-key -T table key command
f3: Config file = commands run at start-up
f4: Keys, scripts, tmux commands: one language
:::

At the other end of every key is a **command**: <code>split-window</code>, <code>send-keys</code>, <code>set-option</code>… the command table in 3.8a (<code>cmd.c</code>) has 92. <code>~/.tmux.conf</code> is just a list of commands the server runs for its first client; type <code>tmux split-window</code> in a shell and the same command lands in the same queue. So "scripting tmux" and "driving tmux from the keyboard" are the same thing.

The model assumes a constant link speed, that the bytes sent to the client equal the pane's output, and that a full redraw costs columns×rows bytes; all three are made up for the demonstration and are not tmux's numbers. The thresholds and the 100 ms timer come from the source. A real event loop also refreshes the status line on a timer (<code>status-interval</code>, 15 seconds by default) and fires all kinds of hooks and notifications. {.take}

## What It Cannot Protect, and the Frontier {#ch10}

::: strings
toc: Limits and frontier
:::

tmux keeps a session alive on one condition: that the server process is alive. Reboots, kills, a deleted socket and loosened permissions all lie outside that condition, and so do a slow or broken network. What is new in recent years is mostly interface; the skeleton of server, sessions, windows and panes has not changed. {.law}

First the limits, each of which follows from the earlier chapters.

- **A reboot leaves nothing.** The grids, the history and the programs in the panes are all in memory; when the server dies every master closes at once and every pane gets a hangup (chapter 6). The third-party plugins tmux-resurrect and tmux-continuum periodically save the layout, working directories and the command lines of some programs, and reopen them after a reboot; what they restore is the "look", not the memory of the processes. {#lim1}
- **The system may "tidy up" for you.** On some Linux systems systemd-logind can be configured to end all of a user's processes when their last login ends (<code>KillUserProcesses</code>), the tmux server included. The default has changed during systemd's history and differs between distributions; I am writing this from memory without checking versions. If you hit it, <code>loginctl enable-linger</code> alone is usually not enough (processes in the login session are still cleared); the usual fix is to start the server outside the login session with <code>systemd-run --scope --user tmux</code>, or to have the administrator turn the option off. {#lim2}
- **The socket is gone, the server is not.** Some systems clean <code>/tmp</code> periodically and delete the socket file. The server keeps running but new clients cannot find it, and <code>tmux ls</code> says there is no server. <code>server.c</code> leaves a way back: send the server process SIGUSR1 and it recreates the socket. {#lim3}
- **Reach the socket and you can do anything as that user.** Any process that can connect to the socket can <code>send-keys</code> commands into your shell. That is why tmux insists on a 0700 directory and refuses one that "other users" can enter (chapter 4). To share a session with another user, first use <code>-S</code> to put the socket where they can reach it and set its permissions; since 3.3 that alone is not enough, because the server refuses connections from other users by default, so you also add them to the allowed list with the <code>server-access</code> command, optionally read-only. {#lim4}
- **tmux inside tmux.** Both layers answer Ctrl+B and the outer one catches it first. Press the prefix twice (<code>send-prefix</code> passes one to the inner layer), or give the two layers different prefixes. {#lim5}
- **A slow or broken network is not its business.** After a drop you still have to ssh and attach again, and on a high-latency link every keystroke waits for a round trip. mosh handles that half: it uses UDP, keeps a copy of the screen state at each end and syncs only the differences, carries on when your IP address changes, and echoes your typing locally by "guessing" ahead. mosh keeps the connection, tmux keeps the session, and many people use both. {#lim6}

### Established {#h.est .sub3}

- **<code>escape-time</code> default cut from 500 ms to 10 ms**: version 3.5 (released 27 September 2024), per CHANGES. The number in chapter 9 is from <code>options-table.c</code> in 3.8a. {#e1}
- **<code>server-access</code> and finer multi-user permissions**: version 3.3 (released 1 June 2022). From the same version the build prefers <code>tmux-256color</code> as <code>default-terminal</code>. {#e2}
- **The skeleton is unchanged**: the client–server split, imsg messages, the session–winlink–window–pane structure and one pseudo-terminal per pane described here are still what the 3.8a source does; <code>latest</code> has been the default <code>window-size</code> rule since 3.1. {#e3}

### Demonstrated {#h.demo .sub3}

- **Floating panes**: version 3.7 (released 26 June 2026) added panes that float above the layout yet run programs like ordinary panes; the release notes themselves call it "an early release" and "relatively limited". Version 3.8 (9 September 2026) added moving and resizing them by command, modal panes and conversion between floating and tiled, and layout strings switched to a JSON subset that can describe floating panes. 3.8a (9 December 2026) fixed a batch of related crashes and redraw problems. {#d1}
- **Themes and terminal theme detection**: 3.8 has built-in light and dark colour schemes, asks the outer terminal whether it uses a light or dark theme, and reports that to programs in the panes. {#d2}
- **Events and shell integration**: 3.8 turned hooks into internal events, and <code>OSC 133</code> sequences (which shells use to mark "the prompt is here, the command starts here, ends here") now fire events such as <code>pane-command-started</code>, so tmux can know when a command in a pane has finished. {#d3}

### Claimed {#h.claim .sub3}

- **mosh's authors** (Winstein and Balakrishnan, USENIX Annual Technical Conference 2012) say that local predictive echo makes typing over high-latency links feel close to local. That is the authors' evaluation of their own system; I have not reread the paper to check its figures, so none are quoted. {#c1}
- **Some newer multiplexers and terminals**, such as Zellij, and terminal emulators with built-in splits and sessions, say they can replace tmux in some settings. They do overlap with tmux for "splitting the screen on my own machine"; "surviving a dropped connection on a server" still depends on there being a process that does not depend on any terminal, so check that first when reading any such claim. {#c2}

The dates in this chapter come from the CHANGES file in the tmux repository and its GitHub releases page (checked 10 December 2026); the statements about systemd, mosh and other projects are from memory and were not checked one by one. {.take}

## What This Means When You Use tmux {#ch11}

::: strings
toc: In daily use
:::

Ten chapters boil down to a few habits: run long jobs inside tmux; when a session seems lost, look for the server and the socket; when colours or keys misbehave, check the inner and outer TERM separately; and remember tmux lives only as long as its server. {.law}

{.qs}
- **Start long jobs in tmux, always.** <code>tmux new -s train</code> and run it there; to leave, press Ctrl+B then d, or just close the lid, since a drop only kills the client (chapter 6). Come back with <code>tmux attach -t train</code>. {#q1}
- **"My session is gone": first ask whether the server is there, then whether the socket is the right one.** <code>pgrep -u $USER tmux</code> shows the server process; if you used <code>-L</code>, <code>-S</code>, a different <code>TMUX_TMPDIR</code>, or switched user with <code>sudo</code>, you are talking to another server (chapter 4). If the process is there and <code>tmux ls</code> says there is no server, <code>/tmp</code> was probably cleaned; send SIGUSR1 to recreate the socket (chapter 10). {#q2}
- **Colours, italics or keys wrong: check the two TERMs apart.** Inside a pane <code>echo $TERM</code> should be something like <code>tmux-256color</code> or <code>screen-256color</code>; whether the outer terminal was recognised as supporting true colour shows in <code>tmux info</code>; if Escape feels slow in vim, look at <code>escape-time</code> (chapters 8 and 9). {#q3}
- **A screen full of dots is the size rule at work.** Another, smaller terminal is attached to the same session; kick it off with <code>tmux attach -d</code>, or change <code>window-size</code> or turn on <code>aggressive-resize</code> (chapter 8). {#q4}
- **Don't panic when output floods.** Ctrl+C still takes effect quickly; a slow link will not trap you behind a long tail of old output (chapter 9). To scroll back, enter copy mode; how far back you can go is set by <code>history-limit</code>, and raising it costs memory in every pane. {#q5}
- **For jobs that must survive a reboot, don't rely on tmux alone.** Hand them to a service manager, or have the program save its progress regularly (chapters 6 and 10). {#q6}
- **Think about permissions before sharing a session.** Whoever can reach the socket can type commands into your shell; to let a colleague watch, put the socket where they can reach it and give read-only access with <code>server-access</code> (chapter 10). {#q7}

In one sentence: tmux does not make the network more reliable; it moves your program into a terminal that tmux itself holds, while tmux belongs to no terminal that can disappear. When the connection drops, all that dies is a borrowed window. {#sum .sum}

Further reading: [[how-the-os-talks-to-hardware]] (system calls, file descriptors and epoll), [[how-virtual-memory-works]] (why <code>fork</code> is cheap), [[how-nginx-handles-ten-thousand-connections]] (another single-threaded event loop), [[how-containers-isolate-a-process]] (processes, sessions and signals inside a container). {#links}

::: footer
**Sources.** tmux 3.8a (released 9 December 2026, tag <code>3.8a</code> at github.com/tmux/tmux): <code>tmux.c</code> (<code>make_label</code>: <code>/tmp/tmux-UID</code>, 0700, the permission check), <code>tmux.h</code> (<code>TMUX_SOCK</code>, <code>TMUX_SOCK_PERM</code>, <code>TMUX_TERM</code>, and <code>struct session</code>, <code>winlink</code>, <code>window</code>, <code>window_pane</code>), <code>proc.c</code> (<code>proc_fork_and_daemon</code>, <code>proc_loop</code>), <code>client.c</code> (<code>client_send_identify</code>, <code>client_signal</code>), <code>server.c</code> (<code>server_loop</code>, <code>server_update_socket</code>, SIGUSR1), <code>server-client.c</code> (<code>server_client_dispatch_identify</code>, <code>server_client_check_pane_buffer</code>), <code>spawn.c</code> (<code>spawn_pane</code>, <code>fdforkpty</code>), <code>window.c</code> (<code>window_pane_read_callback</code>), <code>input.c</code> (the parser; its opening comment cites Paul Williams's DEC ANSI parser on vt100.net), <code>grid.c</code>, <code>tty.c</code> (<code>tty_start_tty</code>, <code>tty_read_callback</code>, <code>TTY_BLOCK_START</code>, <code>TTY_BLOCK_STOP</code>, <code>TTY_BLOCK_INTERVAL</code>, <code>tty_add</code>, <code>tty_block_maybe</code>, <code>tty_timer_callback</code>, <code>tty_cmd_insertline</code>), <code>resize.c</code> (<code>clients_calculate_size</code>), <code>layout.c</code> (<code>layout_split_sizes</code>), <code>options-table.c</code> (<code>history-limit</code> 2000, <code>escape-time</code> 10, <code>window-size</code> latest, <code>exit-empty</code> 1, <code>default-size</code> 80x24, <code>status-interval</code> 15, <code>prefix</code> C-b), <code>cmd.c</code> (the command table), <code>configure.ac</code> (<code>DEFAULT_TERM</code>), <code>CHANGES</code>; the tmux(1) manual page. Terminals, sessions, process groups and signals: W. R. Stevens and S. Rago, Advanced Programming in the UNIX Environment, 3rd edition, chapters 9 (process relationships), 10 (signals), 18 (terminal I/O) and 19 (pseudo terminals); the bash manual, section "Signals"; Linux <code>drivers/tty/n_tty.c</code> and <code>tty_jobctrl.c</code>. The start years of GNU Screen and tmux, the mosh paper and the systemd-logind statement are from memory and were not checked one by one.

**Models.** Chapter 1: a process table plus four rules (on hangup the kernel sends SIGHUP to the session leader; an interactive bash forwards it to its jobs before exiting; nohup ignores SIGHUP; the tmux client exits on SIGHUP and the server drops a client whose terminal reads end-of-file). Chapter 2: a subset of Linux line-discipline input processing. Chapter 5: sessions, winlinks, windows and panes added and removed by reference count. Chapter 7: a subset of the vt100.net state machine, ASCII only. Chapter 8: the rules of <code>clients_calculate_size</code> and <code>layout_split_sizes</code>. Chapter 9: the blocking thresholds and the 100 ms timer are from the source; the output rate, the constant link speed, the bytes sent to the client and the size of a full redraw are the model's assumptions. This essay was written by Claude, an AI made by Anthropic, and has not yet been reviewed by a person.
:::
