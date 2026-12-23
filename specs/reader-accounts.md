# Reader accounts

Added 2026-12-23. A reader who logs in sees how far they have read; highlights, comments and a fully offline installed
app follow in later steps. Reading never needs an account.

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

## User text

Untrusted: it enters the page only through text nodes. `tests/reader-core.cjs` refuses `innerHTML` and the like anywhere
in `reader/`. A web address becomes a link with `rel="nofollow ugc noopener"`.

## Checks

- `node tests/reader-core.cjs` (run by `deploy-pi.py`).
- Browser, on this machine only, with invented users: integ-auth in demo mode on 18991, the API on 18990, a built package
  on 18951, then `node tests/reader-progress-browser.cjs`. `READER_SHOTS=<dir>` keeps screenshots.
