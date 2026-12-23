# Reader accounts

Added 2026-12-23. A reader who logs in sees how far they have read, and can highlight and comment on any text. Reading never needs an account.

## Parts

- **Login**: the central login at auth.integ.life. This site never sees an email address or a password.
- **API**: `https://knowledge-api.integ.life` (private repo integ-life/knowledge-api, Go and SQLite). It holds the
  session cookie and the data.
- **Pages**: `family-bar.js` puts "Log in" or the account menu into the top bar. Everything else is in `reader/`,
  loaded with `import()` only when somebody presses the button, is logged in on this device (`localStorage`
  `kg-reader`), or has just come back from the login page. Other visitors make no extra request and never contact the
  API. The HTML of a page is the same for everybody.

| File | What |
|---|---|
| `reader/core.mjs` | rules without a browser: page keys, merging progress, reading time, links in text |
| `reader/store.mjs` | the copy on this device, sync, login and logout |
| `reader/ui.mjs` | strings (zh, en), styles, dialogs, short messages; all in one shadow root |
| `reader/progress.mjs` | sections of a page, the reading clock, the last place |
| `reader/marks.mjs` | marks on the home and subject lists, "continue reading" |
| `reader/anchor.mjs` | where a note belongs in a text; no DOM |
| `reader/paint.mjs` | from the page to the text index, from a selection to a note's place, painting |
| `reader/notes.mjs` | toolbar, panel, writing, replies, reports |
| `reader/rating.mjs` | "was this helpful?" at the end of an essay |
| `reader/text.mjs` | what readers write, as text nodes and safe links |
| `reader/my-reading.mjs` | `/my-reading/` and `/en/my-reading/` |
| `reader/main.mjs` | entry, account menu, login prompt |

`/my-reading/` and `/reader-privacy/` are one file each for both languages (`/en/<dir>` is a link to the same
directory, as for `/offline/`), `noindex`, and in no list. **A new essay needs nothing**: no script tag, no registration,
no key. It gets the feature with the top bar.

After any change in `reader/`, `family-bar.js` or `family-bar.css`: `node scripts/reader-key.cjs`. It derives both cache
keys from the content; `tests/reader-core.cjs` fails when they are stale.

## Device first

Every change is written to IndexedDB first (`kg-reader-<account>`, one database per account) and then sent with
`POST /v1/sync`, which also returns everything new since the last cursor. A record that waits is `dirty`; `seq` keeps a
late answer from clearing a newer change. Sending the same thing twice changes nothing. Sync runs at start, after a
change, when the connection returns, when the page comes to the front, and after a failure; Background Sync is not needed.

- Expired session: nothing on the device is hidden or deleted; the account menu offers to log in again.
- Another account logs in: databases are never mixed. If the old one has unsent changes it stays, and a message offers
  to log in to that account or to discard them.
- Logout: sends what waits, warns if something could not be sent, deletes the device's copy. Offline, the server is told
  at the next start (`kg-reader-logout`).
- The service worker does not touch requests to other origins, so API answers are never in its caches.

## What counts as read

- A page's sections are, in this order: the contents list, the step bar, `.step[id]`, `main section[id]`, or the `h2`
  headings by number. They are element ids, so Chinese and English share them. The page key is the path without `/en`.
- A section gains time while it fills a third of the window or is nearly all visible, the tab is in front and the reader
  has moved within two minutes. It is read after a third of an ordinary reading time (3 to 20 seconds) and once its end
  has been on screen.
- Percentage = sections read / sections. All read = finished, and it stays finished when the page grows.
- Two devices: sections are joined, the higher percentage and the later place win. Nothing goes back.
- The place is written after about five seconds at one spot; opening a page at its top does not overwrite it.
- The other edition of a lesson (`/variants/<edition>/<slug>/`) counts for the same card and the same total.

## Notes

The API decides (`KAPI_NOTES`): `off` = no notes and `notes.mjs` is not loaded; `own` = readers see only their own notes,
and all are saved as private; `shared` = notes can be public, with replies, reports and hiding by the administrator.
Notes work on every page except the home page, the atlas and the account pages (`notesHere` in `core.mjs`).

- Selecting text shows a toolbar: highlight (`H`) or comment (`C`). On touch screens it sits below the selection, because
  the system's own menu is above it.
- The panel (a sheet on phones) lists the page's notes in reading order. A press on a quote goes to the text; a press on a
  highlight opens its note, and again the next one below it when several overlap. `Esc` closes.
- A page in the other language has its own text, so its notes are counted and linked, not mixed in.
- Others' notes (`shared`): readers who are logged in see public notes with the chosen name and time; the switch in the
  panel says everyone, only mine or off. The form says who will see a note before it is saved, asks once for a name (not
  an email address), and remembers the choice. A reply is never more visible than its note. Anyone can report; the
  administrator finds reports on "my reading" and can hide a note, whose author is told. Notes from the time of `own`
  stay private. New notes arrive when a page opens or the panel is refreshed.
- A note edited on two devices: the later edit stays, the other text is shown in the note until its author drops it.

## Ratings

Owner, 2026-12-23. At the end of an essay (a page with parts to read), before the related pages, a logged-in reader says
whether it was helpful and may add one line of up to 300 characters. The API switches it with `KAPI_RATINGS`.

- One per reader and essay, zh and en together; it can be changed and taken back, also offline. The later edit stays.
- The number of helpful ratings is shown from three upwards, to logged-in readers.
- The line goes to the administrator only (on "my reading", without a name). Public discussion belongs in comments.
- No rating markup for search engines.

## Anchors

A note keeps the quoted text, 32 characters before and after it, its position, its section and its language. White space
is ignored everywhere.

- The words must be there exactly. There is no fuzzy matching.
- Among several places the surroundings decide: one side unchanged, or half of both. If two places look alike, only the
  unmoved one is taken.
- If the surroundings were rewritten, a phrase of 24 letters or 8 Chinese characters that occurs once is still taken.
- Otherwise the note is listed as unattached.

Not text for notes: buttons, fields, sliders, live read-outs (`output`, `aria-live`), canvases and SVG labels, because
labs rewrite them. Formulas are ordinary HTML on this site and can be highlighted.

The page's text nodes are never changed. A `MutationObserver` looks again when text changes, at most every 1.5 seconds.

## Painting

CSS Custom Highlight API; without it, boxes over the text that let the pointer through. Overlaps are cut into stretches,
each painted once, stronger with every further note. Own notes are amber with a solid line, others' blue with a dotted
line. Nothing is printed.

## User text

Untrusted: it enters the page only through text nodes. `tests/reader-core.cjs` refuses `innerHTML` and the like anywhere
in `reader/`. A web address becomes a link with `rel="nofollow ugc noopener"`.

## Checks

- `node tests/reader-core.cjs` and `node tests/reader-anchor.cjs` (run by `deploy-pi.py`).
- Browser, on this machine only, with invented users: integ-auth in demo mode on 18991, the API on 18990, a built package
  on 18951, then `node tests/reader-progress-browser.cjs`
  and `node tests/reader-notes-browser.cjs` (API with `KAPI_NOTES=own`),
  `node tests/reader-shared-browser.cjs` (`shared`) and `node tests/reader-rating-browser.cjs` (`KAPI_RATINGS=on`), both
  with `admin@example.test` as administrator of the local login. `READER_SHOTS=<dir>` keeps screenshots.
