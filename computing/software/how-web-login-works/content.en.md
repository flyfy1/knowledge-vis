---
lang: en
title: What Happens When You Click Sign In · A Hands-on Essay
desc: Open a website and the sign-in box might offer "Continue with Google", a code sent to your email, or a fingerprint prompt on your phone. How do those options appear on demand, and what passes between the browser, the site and the identity provider so that the site recognises you on every request after that? Starting from stateless HTTP, this essay covers cookies, sessions and their scope; storing passwords properly; how a sign-in page is assembled from configuration and browser capabilities; the OAuth 2.0 and OpenID Connect authorization-code flow (state, PKCE, the ID token and JWKS); several products sharing one sign-in service; email codes and passkeys; and sign-out, expiry and the common attacks. Six hands-on models run for real in the page.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.n: {v}
:::

# What Happens When You Click Sign In {#hero}

::: strings
kicker: Computing · How Software Works · A hands-on essay
:::

How do the buttons in a sign-in box appear on demand,<br>and how does the site know it is you on every request after you click one? {.sub}

One site offers a single "Continue with Google". Another asks for your email and sends you six digits. A third skips all that and your phone simply asks for your fingerprint. Switch computers or browsers and the same site may show you a different sign-in page. This essay answers one question: **between opening a sign-in page and the site recognising you, what actually happens?** In order: why HTTP forgets you by design (chapter 1); where a cookie gets sent (chapter 2); how passwords should be stored (chapter 3); how the buttons on a sign-in page are assembled (chapter 4); the OAuth 2.0 and OpenID Connect flow behind "Sign in with Google" (chapter 5); how the ID token that vouches for you is checked (chapter 6); how several products share one sign-in service (chapter 7); passwordless codes and passkeys (chapter 8); sign-out, expiry and four common attacks (chapter 9); which old rules still hold and where the frontier is (chapter 10); and finally what all this means for you as a user and as someone who builds websites (chapter 11). {.lead}

**Before you start.** This essay was written by an AI (Claude) from public specifications and common practice; where it was unsure it either hedged or left the point out, and an independent reviewer checks it before it goes live. The six models are toys. They follow the rules in the specifications for real (the cookie matching, the SHA-256 and the ES256 signatures are all computed), but they leave out a great deal, and each chapter ends by saying what. No programming is needed. Hashing itself is covered in [[hashing]], public-key signatures in [[a-secret-in-public#ch4|RSA signatures and padding]] and [[rsa-encryption]], HTTPS certificate chains in [[a-secret-in-public#ch6|signatures, certificate chains and the TLS handshake]], and how a browser draws a page in [[how-chromium-renders-a-web-page]]; here they get at most three sentences of recap. {.note}

## HTTP Forgets You: A Stateless Protocol and the Session {#ch1}

::: strings
toc: HTTP forgets you
:::

Every HTTP request stands alone and the server does not remember who sent the last one; "being signed in" is something each site builds on top, most often with a small token that the server hands out and the browser hands back on every request. {.law}

Suppose you type your email and password into a shopping site and click "Sign in". The browser sends a `POST /login` request, the server checks the password and replies "Welcome back". A second later you click "My orders" and the browser sends a second request, `GET /orders`. How does the server know the second request is also you?

As far as HTTP itself is concerned, it doesn't. HTTP is **stateless**: each request carries everything it needs, and the server forgets it once it has answered. That is what lets one server handle thousands of unrelated visitors at once and lets any machine pick up any request. The price is that "signed in" does not exist at the protocol level; two consecutive requests may even land on different servers. (How the bytes of a page cross the network to reach you is the subject of another essay, not yet published, How a Web Page Reaches Your Phone.)

In 1994 Lou Montulli, an engineer at Netscape, needed a shopping cart and added a small mechanism to the browser: a server can attach a `Set-Cookie` line to a response, the browser stores it, and from then on it automatically adds a `Cookie` line to every request to that site. That is the cookie. It later became an IETF standard; the version in use today is RFC 6265 from 2011, together with its revision, RFC 6265bis, which is where SameSite is written down.

With cookies, sign-in can be built like this. Once the password checks out, the server generates a long, random, unguessable string such as `sid=Qm9…`, records "this string belongs to the user mei and expires at such a time" in its own database or memory, and hands the string itself to the browser with `Set-Cookie`. Every later request carries it, and one lookup tells the server who you are. The string is the **session ID**; the record on the server is the **session**.

::: diagram dg-session keys=dg.session
cap: Figure 1. A session cookie's round trip: at sign-in the server issues a random ID, the browser returns it on every later request, and the server looks it up. Schematic, not to scale.
aria: Diagram: four arrows between browser and server: the sign-in request, the response with Set-Cookie, the next request carrying the cookie, and the orders returned for that session
browser: Browser
server: Web server
q1: ① Sign in: email + password
q1s: POST /login
a1: ② Password OK, issue a token
a1s: Set-Cookie: sid=Qm9…
q2: ③ Next request carries it back
q2s: Cookie: sid=Qm9…
a2: ④ It's mei, return the orders
a2s: 200 OK
store: Session record
:::

Two points about this design come back in every chapter. First, **the token means nothing by itself**; it is only a key for a lookup, and the real information lives on the server. So to sign you out, the server deletes the record and the token is dead at once. Second, **whoever holds the token is you**. The server cannot tell whether `sid=Qm9…` arrived from your browser or from a stolen copy. A large part of sign-in security is therefore about guarding this one token: keeping it from being read, from travelling where it shouldn't, and from being planted in your browser in advance.

The other way to build it is for the server to keep no record and write "this is mei, valid until such a time" into the token itself, signed so it cannot be altered. That is what people usually mean by a **token** in the narrower sense, and the common format is the JWT. The server needs no lookup, but once issued the token is hard to take back before it expires. Chapter 6 takes a JWT apart, and chapter 9 compares the two kinds when you sign out.

The figure leaves a lot out: real sites usually set several cookies, session records often live in a dedicated cache service, and large sites keep one record per device so that you can sign devices out one by one under "Manage devices". {.take}

## Where a Cookie Goes: Domain, Path, Secure, HttpOnly and SameSite {#ch2}

::: strings
toc: Where a cookie goes
:::

On every request the browser decides for you whether to attach a given cookie, based on the cookie's own attributes and on where the request came from; those rules are the first wall around the session token. {.law}

The last chapter said that whoever holds the token is you. So where will the browser take it? The answer is in the attributes after the value in `Set-Cookie`. A careful sign-in cookie looks roughly like this:

`Set-Cookie: sid=Qm9…; Path=/; Secure; HttpOnly; SameSite=Lax`

One at a time:

- **Domain**: when it is left out, the cookie goes back only to the exact host that set it, say `app.example.com`; this is called "host-only". With `Domain=example.com` it goes to every subdomain under `example.com`: `shop.`, `blog.`, and any `xxx.example.com` you might one day hand to an outside agency. Many people think adding Domain narrows a cookie; it widens it. {#a1}
- **Path**: the cookie is sent only when the URL path starts with this value. It is mainly for tidiness and is not a security boundary, because scripts under other paths on the same origin can get around it. {#a2}
- **Secure**: sent only over HTTPS. Without it, a single plain `http://` request on a fake café Wi-Fi could carry the token in the clear. {#a3}
- **HttpOnly**: JavaScript on the page cannot read it (it is missing from `document.cookie`). Even if malicious script gets injected into the page, it cannot copy the token and send it away (it can still make requests as you from inside that page; more in chapter 9). {#a4}
- **SameSite**: whether requests started from other websites carry it. `Strict` means never. `Lax` means only when you follow a link from another site and the whole page navigates with an ordinary GET; another site quietly posting a form, or loading an image or script in the background, gets nothing. `None` means always (and the browser then requires Secure too). {#a5}

One pair of words is easy to mix up: a **site** is not an **origin**. An origin is scheme + host name + port, so `https://app.example.com` and `https://shop.example.com` are two origins. A site is, roughly, scheme + registrable domain, and both of those belong to the one site `example.com`. SameSite looks at sites, so it **does not stand between sibling subdomains**. How does the browser know that `example.com` is a registrable domain, while each user's subdomain under `github.io` counts as its own site? From a publicly maintained Public Suffix List.

Starting with Chrome 80, released in February 2020, Chrome rolled out a big change in stages: a cookie with no SameSite attribute is treated as `Lax`, and one marked `None` without Secure is refused outright. A great many old sites gained a layer of cross-site protection without changing a line of code. That is Chromium's behaviour; Firefox and Safari have their own cross-site restrictions and their defaults differ. The model below follows Chromium's rules.

::: diagram dg-cookie keys=dg.cookie
cap: Figure 2. How far one cookie travels. A host-only cookie returns only to app; a cookie with Domain reaches every subdomain; and as far as SameSite is concerned, all those subdomains are the same site. Schematic, not to scale.
aria: Diagram: example.com with three subdomains, app, shop and blog, and three notes below explaining host-only scope, the Domain attribute and the extent of a site
host: No Domain: only app.example.com
hosts: Narrowest; the default for sign-in
dom: Domain=example.com: every subdomain
doms: One weak subdomain can leak it
site: SameSite's "same site": example.com
sites: Sibling subdomains aren't cross-site
:::

::: lab ch2-model
model.title: Cookie scope: one token, ten requests
model.how: This cookie is set by https://app.example.com/account/login. Change the attributes and watch which of the ten requests carry it, and why the others don't. Start by switching Domain to example.com, then set SameSite to None and untick HttpOnly.
dom.host: Left out (host-only)
ss.unset: Left out
hdr.aria: The Set-Cookie header for the current attributes
tbl.aria: Ten requests and whether each carries the cookie
th.req: Request
th.res: Sent?
req.r1: Open the home page on app.example.com
req.r2: Open "My orders" on app.example.com
req.r3: The same company's shop.example.com
req.r4: blog.example.com, run by an outside agency
req.r5: Open app.example.com/account/ over http://
req.r6: Look-alike address app.example.com.evil.test
req.r7: You follow a link on another site to app's account page
req.r8: Another site quietly posts a form to app's transfer endpoint
req.r9: Another site requests app in the background (image or script)
req.r10: JavaScript on an app page reads document.cookie
why.ok: ✓ Sent
why.script: ✓ Script can read it
why.rejected: ✗ Refused: SameSite=None needs Secure
why.domain: ✗ Host doesn't match
why.path: ✗ Path doesn't match
why.secure: ✗ Not HTTPS
why.httponly: ✗ HttpOnly, hidden from script
why.samesite: ✗ Cross-site, blocked by SameSite
read.sent: Requests that carry it
read.sib: Sibling subdomains get it
read.csrf: Cross-site form carries it
read.js: Script can read it
yes: Yes
no: No
say.tight: This token is "narrow": only <em>{n}</em> requests carry it; sibling subdomains, plain HTTP, the look-alike address and cross-site background requests get nothing, and scripts can't read it.
say.mid: <em>{n}</em> requests carry it now. Every "✓" in the table is somewhere the token will go; check that it should.
say.wide: This token is "wide": <em>{n}</em> requests carry it, including sibling subdomains and a form posted in the background by another site.
say.rejected: SameSite=None without Secure: Chromium refuses to store the cookie, none of the ten requests carries it, and sign-in won't work.
:::

The default combination (no Domain, Path=/, Secure, HttpOnly, SameSite=Lax) lets {=ch2.tightSent} of the {=ch2.total} requests carry the token: the two on app's own pages, plus the one where you follow a link from another site. That last one should carry it, because you really do want to open your account page; if it didn't, users would have to sign in again every time they arrived from a link elsewhere, which is why Lax is far more common than Strict. Loosen the cookie to `Domain=example.com; SameSite=None` and drop HttpOnly, and {=ch2.wideSent} requests carry it, including the transfer form another site posts behind your back. That is cross-site request forgery, which comes up in chapter 9.

The look-alike row never gets the cookie, whatever you choose. `app.example.com.evil.test` appears to begin with `app.example.com`, but the browser compares labels from the right, and the address belongs to `evil.test`. Human eyes are easily fooled; the browser's rule is not.

Two names will come up again. **Least scope**: a sign-in cookie leaves Domain out. **Site versus origin**: SameSite does not separate sibling subdomains within one site. Chapter 7, on a central sign-in service, comes back to this lab.

Left out of the model: the `__Host-` name prefix (it forces Secure and Path=/ and forbids Domain, a good way to lock a sign-in cookie); Chromium's short transition window in which a new cookie without SameSite still goes out on a cross-site POST; the blocking and partitioning of third-party cookies; and expiry (`Expires` / `Max-Age`). For what third-party cookies are worth to a site’s ad income, see [[how-online-ads-pay-a-page#ch9|How Ad Auctions Work, chapter 9]]. {.take}

## Storing Passwords Properly: Hashes, Salts and Slow Hashes {#ch3}

::: strings
toc: Storing passwords properly
:::

A site should not know your password, only be able to check it; the way to do that is to store only a salted slow hash, so that even if the whole database is stolen the attacker pays real computing cost for every user and every guess. {.law}

Before it hands out a token, the site has to establish that you are you. The oldest way is a password, and the problem is that to check a password the site has to store something, and databases get stolen. In 2009 the social-games company RockYou was breached and about 32 million passwords leaked in plain text; the list is still a standard dictionary for cracking tools. In 2012 the passwords leaked from LinkedIn were hashed with SHA-1, but without salt, and most of them were recovered within days.

Start with **hashing**: a hash squeezes an input of any length into a fixed-length fingerprint; the same input always gives the same fingerprint, but working backwards from the fingerprint is practically impossible (see [[hashing]]). The site stores `hash(password)` instead of the password, hashes whatever you type at sign-in, and compares fingerprints. Not even the database administrator sees your password.

Hashing alone isn't enough. First, **attackers can guess**: hash common passwords one by one and see which fingerprint matches. General-purpose hashes such as SHA-256 are built for speed, and a single high-end graphics card can compute tens of billions of them per second. Second, **the same password gives the same fingerprint**: tens of thousands of users with `123456` all fall to one computation, and an attacker can precompute the fingerprints of common passwords into a table (a **rainbow table** is a space-saving form of such a precomputed table) and simply look them up.

The fix has two layers. **Salt**: generate a random "salt" for each user and store `hash(salt + password)`, with the salt in the same row as the result. The salt is not secret; its job is to make every user's fingerprint different, so that a million users who all chose `123456` now have a million different fingerprints. The attacker has to work through users one at a time, and every precomputed table is useless. **Slow hashing**: switch to functions designed for passwords and deliberately slow, such as bcrypt (1999), scrypt (2009), and Argon2, which won the Password Hashing Competition in 2015. They can be tuned to take tens or hundreds of milliseconds per computation and to need a large block of memory. A user won't notice an extra fraction of a second at sign-in; an attacker's guesses per second fall from the tens of billions to the thousands, and the memory requirement blunts the advantage of graphics cards and custom chips. OWASP's Password Storage Cheat Sheet currently recommends Argon2id first, with bcrypt and scrypt as alternatives.

::: diagram dg-hash keys=dg.hash
cap: Figure 3. A salted slow hash: each user gets a random salt, salt and password go into a deliberately slow function, and the database keeps only the salt and the result. Schematic, not to scale.
aria: Diagram: the password and a random salt go into a slow hash function; the result and the salt are stored as one database row; at sign-in the same salt is used to recompute and compare
pw: The password you type
salt: Random salt, one per user
kdf: Slow hash function
kdfs: Argon2id / scrypt / bcrypt
row: One database row: user | salt | result
login: At sign-in
logins: Fetch the salt, recompute, compare
never: The password itself is never stored
:::

::: lab ch3-model
model.title: After the database is stolen: how long cracking takes
model.how: Pick a kind of password and a way of storing it, and see how long cracking one account takes, and cracking all one million accounts in the database. The slider is how many guesses per second the attacker can make (as a power of 10); it is an assumption, not a measurement, and it resets to this essay's default assumption when you change the storage.
ctl.kind: Password
kind.common: Common (top 1,000)
kind.lower8: 8 random lowercase
kind.rand8: 8 random characters
kind.words4: 4 random words
kind.rand12: 12 random characters
ctl.store: Stored as
store.plain: Plain text
store.fast: Fast hash
store.fastSalt: Fast hash + salt
store.slowSalt: Slow hash + salt
ctl.rate: Guesses per second (assumed)
read.bits: Strength (bits)
read.guesses: Average guesses for one
read.one: Crack one account
read.all: Crack all one million
say.plain: Plain text: the moment the database is stolen, every password is in the attacker's hands, however strong it was.
say.common: A password from the top 1,000 of a leaked list is among the first tried: even with a slow hash, one account falls in <em>{one}</em>.
say.fast: Fast hash, no salt: one account takes <em>{one}</em>; equal passwords share a fingerprint, so sweeping the whole database takes only <em>{all}</em>.
say.salt: Salted: one account still takes <em>{one}</em>, but a million accounts must each be searched, <em>{all}</em> in all. Salt makes bulk cracking expensive.
say.slow: Slow hash with salt: one account takes <em>{one}</em>, all of them <em>{all}</em>. Every guess is expensive; the rest depends on the password.
:::

Take the default first. Eight random lowercase letters allow {=ch3.lower8Space} possibilities, about {=ch3.lower8Bits} bits of strength. If the site uses a fast hash and the attacker manages {=ch3.fastRate} guesses a second, one account falls in about {=ch3.lower8FastSec} seconds on average; with a salted slow hash at {=ch3.slowRate} guesses a second, the same account takes about {=ch3.lower8SlowDays} days. The "fast hash + salt" cell is the interesting one: a single account is still ten seconds, but searching each of {=ch3.users} users separately takes {=ch3.lower8SaltAllDays} days for the lot, exactly as long as one account under the slow hash. Salt and slow hashing do two different jobs: one makes bulk cracking expensive, the other makes every guess expensive.

Now the two extremes. The common-password cell takes about {=ch3.commonSlowSec} seconds however it is stored, because the frequent passwords from leaked lists are what attackers try first. At the other end, four words drawn at random from a 7,776-word list (about {=ch3.words4Bits} bits) are about as strong as eight random characters (about {=ch3.rand8Bits} bits) and take about {=ch3.words4SlowYears} years on average under the slow hash, and they are far easier to remember. The key word is **random**: the bit count holds only for passwords chosen truly at random. A password a person "thinks up", however complicated it looks, is much weaker than its length suggests.

The names in this lab: **salting** defeats precomputation and bulk cracking; **slow hashing**, properly a **password hashing function** or **key derivation function** (KDF), defeats guessing one at a time; **bits of strength** are log₂ of the number of possible passwords. That is as far as storage can go: a password the user also used elsewhere can simply be tried as is, which is called **credential stuffing** (chapter 9).

Limits of the model: the guesses-per-second figures are order-of-magnitude assumptions set by this essay, and real numbers vary by several orders of magnitude with hardware, algorithm settings and the attacker's budget, which is why you can drag them. "Common password" is simplified to "within the top 1,000 of a list". The model leaves out the site's limits on sign-in attempts (which defend against online guessing, not offline cracking of a stolen database), and the practice of keeping an extra secret, a "pepper", outside the database. {.take}

## How a Sign-in Page Is Assembled: Configuration, Loading on Demand, Feature Detection {#ch4}

::: strings
toc: How a sign-in page is assembled
:::

Which buttons a sign-in page shows, and in what order, is not hard-coded; each time the page opens it is put together from configuration ("which methods has this site switched on") and detection ("what can this browser do"). {.law}

This chapter answers the question that started the essay: how do sign-in options load dynamically? Split it into three things. Which methods the site supports is **configuration**. Which ones your browser and device can use is **capability**. Which one you used last time is **memory**. The sign-in page combines the three to decide what to show.

**Where configuration comes from.** There are two common approaches. In **server-side rendering**, the server reads its own configuration (say, "Google sign-in has its keys set up") and fills a template, so a method that isn't configured never appears in the page; each button is really an ordinary link or form, and no JavaScript is needed. In **client-side rendering**, the sign-in page starts as an empty shell, and a script asks a configuration endpoint for a list along the lines of "google, email and passkey are on", then draws the buttons. The embeddable sign-in widgets of many off-the-shelf identity services work this way: tick a new method in the admin console, and every site that embeds the widget shows an extra button the next time its sign-in page opens, without a line of the site's code changing.

**Third-party code, loaded on demand.** Some methods need the provider's own script, such as Google's Identity Services library, which draws the Google-styled button and the "Continue as …" One Tap prompt in the corner. Good practice is to load it only when the One Tap prompt will actually be shown: every third-party script you load hands part of your page to someone else. The plain "Continue with Google" button needs no Google script at all; it is a link to your own server, which redirects you onwards (next chapter).

**Capabilities are detected, not guessed.** Passkeys (chapter 8) need WebAuthn. The page first checks that `window.PublicKeyCredential` exists, then asks the browser whether it can list passkeys directly in the autofill menu of the username field (**conditional UI**, `mediation: "conditional"`). If so, the option appears; if not, it is hidden. Another example is the **embedded browser**: a link opened inside some chat apps opens in the app's own web view, and Google, to limit phishing, does not allow its sign-in to complete there, so careful sites suggest "Open in your browser".

**Memory puts the usual choice first.** Sign-in pages often remember on your device which method you used last and put it first next time. This is only a display hint and has nothing to do with identity.

::: diagram dg-assemble keys=dg.assemble
cap: Figure 4. Assembling the sign-in page: the server's configuration list and the browser's detected capabilities feed a few simple rules, which produce the buttons the user sees. Schematic, not to scale.
aria: Diagram: a configuration list on the left and browser capabilities on the right flow into rules, which output three sign-in buttons
cfg: Configuration (server)
env: Capabilities (browser)
envs: In a web view?
rules: Rules: on? usable?
b1: Sign in with a passkey
b2: Continue with Google
b3: Sign in with an email code
:::

::: lab ch4-model
model.title: Sign-in page assembler
model.how: In order: the site's configuration, the rendering approach, this browser's capabilities and the method used last time. Change anything and watch which buttons the mock sign-in page shows, which it hides and which third-party scripts it has to load. Try turning JavaScript off under each rendering approach.
ctl.cfg: Switched on
p.passkey: Passkey
p.email: Email code
p.password: Password
ctl.onetap: Google One Tap
ctl.render: Rendering
render.server: Server-side
render.client: Client-side
ctl.env: This browser
env.js: JavaScript on
env.webauthn: Supports WebAuthn
env.autofill: Passkey autofill
env.webview: Inside an app's web view
ctl.last: Used last
last.none: None
mock.aria: A mock sign-in page
mock.title: Sign in
item.passkey: Sign in with a passkey
item.google: Continue with Google
item.apple: Sign in with Apple
item.email: Sign in with an email code
item.password: Username and password
how.webauthn: Done in the browser
how.redirect: Redirect to provider
how.openbrowser: Open in your browser
how.form: Form submission
lastTag: Last used
hide.nojs: needs JavaScript
hide.nowebauthn: not supported
hide.nojs-shell: empty shell, script didn't run
note.onetap: A Google One Tap prompt appears in the corner.
note.autofill: Passkeys are listed in the username field's autofill.
note.blank: The page is blank: the buttons are drawn only after a script fetches the configuration.
none: None
read.shown: Buttons shown
read.hidden: Hidden
read.scripts: Third-party scripts
read.fetch: Extra requests
say.normal: {on} methods are switched on and this browser shows <em>{shown}</em> buttons. {scripts}
say.blank: Client-side rendering with scripts disabled: the server sent an empty shell and <em>not a single button</em> appears. A server-rendered page would still sign you in with links and forms.
say.webview: Inside a web view the Google button turns into "Open in your browser" and One Tap never appears: the provider won't let its sign-in complete there.
say.nojs: No JavaScript: passkeys and One Tap need script, so they are hidden; redirect-based providers and forms still work, because underneath they are just links and forms.
scripts.yes: Google's script has to load to show One Tap.
scripts.no: No third-party script needs to load.
:::

With the default settings the page shows three buttons and loads Google's script for One Tap. Turn JavaScript off and the result depends on rendering: the server-rendered page still has two buttons, the Google redirect and the email form, while the client-rendered page has none, because the script that draws them never ran. The sign-in page is the entrance to the whole site and should depend least on everything loading properly, which is why many sign-in services stick to server-side rendering.

Each rule is simple on its own, yet together they are all that "sign-in options appear dynamically" means: **the list comes from configuration, the filtering from capability detection, the order from memory**. The first is **provider configuration**; the second is **feature detection**: ask the browser whether it can do something rather than guessing its brand.

Limits of the model: real sign-in pages also adapt by region, by enterprise customer (type a work email and you are sent to your company's own sign-in system, called **home-realm discovery**) and by risk score (an extra step on a new device). In Chromium, One Tap now runs through the browser's FedCM interface (chapter 10), which the model does not distinguish. The flow behind each button is the subject of the next few chapters. {.take}

## "Continue with Google": OAuth 2.0 and OpenID Connect, Step by Step {#ch5}

::: strings
toc: OAuth 2.0 and OpenID Connect
:::

Third-party sign-in is a chain of redirects: the site sends you to the identity provider, gets back a one-time authorization code, and swaps it server-to-server for tokens that say who you are; two parameters, state and PKCE, make sure the answer belongs to the sign-in you started and that only the site that started it can redeem the code. {.law}

Click "Continue with Google" and two or three addresses flash past in the address bar before you are signed in. Those few seconds have a name: the **OAuth 2.0 authorization-code flow**, plus an identity layer called **OpenID Connect** (OIDC). OAuth 2.0 became RFC 6749 in 2012 to solve a problem of *authorization*: letting an app read your calendar without knowing your Google password. OIDC, published in 2014, added one thing on top: an **ID token** stating who the person is. "Sign in with Google", "Sign in with Apple" and their many cousins are almost all this scheme or a variant of it.

There are three parties: your **browser**; the **site** you are signing in to (the specification calls it the client or relying party); and the **identity provider**, an authorization server such as Google. The site has registered with the provider in advance, receiving a client ID and registering one or more **redirect URIs**. The flow has {=ch5.steps} steps, and the lab below walks through them:

1. You click the button and the browser requests the site's `/login/google`. {#s1}
2. The site generates two random values: **state**, and a **PKCE code verifier**. It keeps both in a short-lived temporary cookie and redirects you to the provider, with the client ID, the redirect URI, `scope=openid email`, the state, a nonce, and the SHA-256 digest of the verifier (the code challenge) in the address. {#s2}
3. The browser opens the provider's authorization page. The provider checks that the redirect URI **exactly** matches a registered one, then has you sign in (if you are already signed in to Google this may be a single "Continue") and asks whether you agree to share your email with the site. {#s3}
4. Once you agree, the provider redirects the browser back to the site's redirect URI, with an **authorization code** and the state returned unchanged. The code is single-use and valid for a few minutes. {#s4}
5. The browser opens the redirect URI and sends along the temporary cookie from step 2. {#s5}
6. The site compares the state in the address with the state in the cookie and continues only if they match. {#s6}
7. The site's server sends a request straight to the provider's token endpoint, not through the browser: the code, the redirect URI and the original code verifier from step 2. {#s7}
8. The provider checks that the code is unused and unexpired, that the redirect URI matches, and that the SHA-256 of the verifier equals the challenge it received in step 2. Only then does it return tokens, including the ID token. {#s8}
9. The site validates the ID token (next chapter), finds or creates the matching local user, issues its own session cookie (chapter 1) and sends you to the page you were heading for. {#s9}

::: diagram dg-oauth keys=dg.oauth
cap: Figure 5. Three lanes of the authorization-code flow. Solid lines pass through the browser (the front channel, where the user and browser extensions may see what is in the address); gold dashed lines are direct requests between the site and the provider (the back channel), the only place codes are redeemed and tokens travel. Schematic, not to scale.
aria: Sequence diagram: eight messages between three vertical lines for the browser, the site and the identity provider; messages six and seven go directly between the site and the provider
lb: Browser
ls: Site
la: Provider
m1: Click "Continue with Google"
m2: 302 to authorize (state, challenge)
m3: Open; sign in and agree
m4: 302 to callback (code, state)
m5: Open callback with temp cookie
m6: Redeem code + verifier
m7: Return ID token
m8: Session cookie; you're in
back: Dashed: server to server
:::

Why not have the provider simply put "this is mei" in the callback address? Because **addresses leak**: into browser history, server logs and Referer headers, and on phones they can be intercepted by another app. So the front channel carries only a short-lived, single-use code that is useless by itself, and the tokens travel over the back channel. The early "implicit flow" put tokens straight into the address; RFC 9700, the 2025 security best practice, no longer recommends it.

So what do state and PKCE each defend against? In the lab below you can play the attacker and switch the defences off one by one.

::: lab ch5-model
model.title: Authorization-code stepper: three attacks, three defences
model.how: Start with "No attack" to see all nine steps, then choose an attack and see at which step, and by what, it is stopped. Switch off the relevant defence and see whether the attack succeeds. The bottom-right tile counts the three attacks across all eight on/off combinations.
ctl.attack: Attack
atk.none: No attack
atk.forged: Forged callback
atk.stolen: Stolen code
atk.redirect: Tampered redirect URI
ctl.def: Defences
def.exact: Exact redirect match
def.state: state check
def.pkce: PKCE
step.s1: Browser → site: click "Continue with Google"
step.s2: Site → browser: make state and verifier, keep them in a temp cookie, 302 to authorize (with challenge)
step.s3: Browser → provider: redirect URI checked; you sign in and agree
step.s4: Provider → browser: 302 back to the redirect URI with code and state
step.s5: Browser → site: open the callback with the temp cookie
step.s6: Site: compare state in the address with state in the cookie
step.s7: Site → provider (server to server): code + original verifier
step.s8: Provider: check the code, the redirect URI, and SHA-256(verifier) against the challenge
step.s9: Site: validate the ID token, create the session, you're in
st.ok: OK
st.skip: Victim didn't do this
st.attacker: Attacker tampered
st.leak: Code reaches attacker
st.blocked: Stopped here
st.never: Never happened
st.bad: Attack succeeds
out.login: Normal sign-in
out.blocked: Attack stopped
out.loginAsAttacker: Victim is in the attacker's account
out.accountTaken: Attacker is in the victim's account
read.out: Result
read.at: Stopped at step
read.by: Stopped by
read.mx: Attacks that succeed overall
dash: —
say.none: All nine steps, and your Google password never passed through this site; what it ends up with is a signed ID token.
say.blocked: The attack is stopped at step <em>{at}</em> (defence: <em>{by}</em>); none of the later steps happens.
say.loginAsAttacker: All defences off: the victim signs in with the attacker's code and lands in <em>the attacker's account</em>, where anything they save is visible to the attacker. This is login CSRF.
say.accountTaken: Nothing stopped it: the attacker redeemed a code that belonged to the victim and is <em>signed in as the victim</em>.
:::

In a **forged callback**, the attacker slips a callback address carrying their own code into your browser. The state check stops it at step 6, because your browser holds no matching state; if the site forgot to check state, PKCE still stops it at step 8, because that code was issued against the attacker's own challenge. A **stolen code** typically comes from another app on the phone that registered the same callback pattern, or from a log: whoever holds it cannot produce the original verifier, and PKCE stops it. A **tampered redirect URI** runs into the exact match at step 3; if the provider only did loose prefix matching, the code would be delivered to the attacker, and since the attacker wrote the authorization link, the challenge in it is theirs too, so PKCE cannot help.

The model's tally: three attacks times eight on/off combinations make {=ch5.combos} cases, and the attack succeeds in {=ch5.wins} of them, all in cells where the relevant defences are switched off. PKCE is a fallback against two of the three attacks; it was designed for mobile apps (RFC 7636, 2015), and RFC 9700 now recommends it for every client. The idea fits on one line: `code_challenge = BASE64URL(SHA256(code_verifier))`. In the specification's appendix example, the verifier `{=ch5.rfcVerifier}` has the challenge `{=ch5.rfcChallenge}`, and this page's own SHA-256 gets the same result. The challenge can sit openly in an address because the verifier can't be worked out from it; the verifier itself appears exactly once, in the last step, between servers.

The names in this lab: the **front channel and back channel**; **state**; **PKCE** (Proof Key for Code Exchange, pronounced "pixy"); and **exact redirect URI matching**. Layered together they are defence in depth: when one gives way, another is still standing.

Limits of the model: the site in the model is a "public client" with no client secret; a site whose back end has a secret also proves its own identity at step 7, which adds another defence. Real flows also include consent screens, refresh tokens, scopes and error callbacks, and OIDC's nonce, which guards against a replayed ID token, appears in the next chapter's lab. {.take}

## The Paper That Says Who You Are: ID Tokens, JWTs and JWKS {#ch6}

::: strings
toc: ID tokens, JWTs and JWKS
:::

An ID token is a signed JWT: anyone can read what it says, but only the provider's private key can produce a valid signature; the site checks the signature against the provider's published public keys and then checks who issued it, who it was issued to, and when it expires, and none of those checks can be skipped. {.law}

At step 8 of the last chapter the site received an ID token. It looks like a long jumble of characters but is really three parts joined by two dots: `header.payload.signature`. The first two are just JSON in base64url encoding, so **anyone can decode them**; nothing is encrypted. The third is a digital signature over the first two. The format is the **JWT** (JSON Web Token, RFC 7519, 2015).

The header gives the signature algorithm (for example `ES256`, ECDSA on the P-256 elliptic curve) and a key ID, `kid`. The payload is a set of "claims": `iss` (the issuer, such as Google), `sub` (this person's permanent identifier at that issuer), `aud` (the site the token was issued to), `exp` (expiry), `iat` (time of issue), `nonce` (a random value the site generated at step 2 and sent with the request), and others such as `email` and `email_verified`. What the site should hold on to is the pair `iss` + `sub`, not the email address: an email can change, or even be recycled to someone else; `sub` does not.

The signature rests on public-key cryptography (see [[a-secret-in-public#ch4|RSA signatures and padding]]): the provider signs with a private key only it knows, anyone can verify with the matching public key, and without the private key no one can produce a signature that verifies. Where does the site get the public key? The provider publishes a **JWKS** (JSON Web Key Set) at a fixed address, each key labelled with a `kid`. Providers rotate keys regularly, so the site looks up the key named in the token's header and fetches the set again if it can't find it. That address in turn comes from the provider's discovery document (`/.well-known/openid-configuration`), and the whole chain of trust starts from your HTTPS connection to the real provider (certificate chains: [[a-secret-in-public#ch6|signatures, certificate chains and the TLS handshake]]).

::: diagram dg-jwt keys=dg.jwt
cap: Figure 6. The three parts of a JWT and the key set needed to check it. Schematic, not to scale.
aria: Diagram: a JWT's header, payload and signature joined by dots, with a JWKS key set looked up by kid and the verification steps below
h: Header
p: Payload
s: Signature
hs: Header: algorithm ES256, key ID kid
ps: Payload: iss, sub, aud, exp, nonce, email
ss: Signature: private key over header.payload
jwks: JWKS key set
verify: Verify
verifys: Signature, then claims
then: Both halves decode; only the signature proves
:::

::: lab ch6-model
model.title: Decode and verify a JWT with a toy key made in this page
model.how: The page used your browser's built-in WebCrypto to generate two P-256 key pairs, one playing the identity provider and one the attacker. Pick a case and see the token's three parts, the decoded contents, the provider's public key and the site's checks one by one.
ctl.kind: Case
kind.valid: A valid token
kind.editSub: sub edited, not re-signed
kind.wrongAud: Issued to another site
kind.expired: Expired
kind.otherKey: Attacker's own key
ctl.newkey: New keys
lbl.token: Token (red: header, violet: payload, cyan: signature)
tok.aria: The JWT for the current case
lbl.decoded: Decoded header and payload
dec.aria: Decoded JSON
lbl.jwks: The provider's published key (one JWKS entry)
jwks.aria: The identity provider's public key
chk.sig: Signature
chk.alg: Algorithm
chk.iss: Issuer
chk.aud: Audience
chk.exp: Not expired
chk.nonce: Nonce
read.sig: Signature check
read.claims: Claim checks
read.verdict: The site decides
pass: Pass
fail: Fail
accept: Accept, start a session
reject: Reject
gen: Generating keys…
say.valid: The signature and all five claims pass: the token came from the provider, was issued to this site, hasn't expired, and answers this site's own sign-in request.
say.editSub: The attacker changed sub to someone else's ID but has no private key to re-sign. Change the contents and the signature no longer fits: <em>signature fails</em>.
say.algNone: The header says alg: none and the signature is empty. Some early libraries really did accept this (disclosed publicly in 2015). The site should decide which algorithm it accepts, not take the token's word for it.
say.wrongAud: The signature is genuine and so is the issuer, but the token was issued to a different site. Without an audience check, any site that uses the same provider could replay a user's token to sign in to yours as that user.
say.expired: The signature is genuine but the token has expired. The site allows {leeway} seconds of clock skew and rejects anything beyond.
say.otherKey: The attacker signed a perfect-looking token with their own private key and copied the kid. Looking up that kid gives the provider's public key, and verification fails: <em>being able to sign is not being able to sign as the provider</em>.
:::

Of the six cases only the first is accepted. The reasons the others fail line up with the {=ch6.checks} checks a site must make: the signature (proving the provider signed it and nothing was changed), the algorithm (chosen by the site, not by the token), the issuer `iss`, the audience `aud`, expiry `exp` (with about {=ch6.leeway} seconds of allowance for clock skew), and the `nonce` (proving the token answers this site's own sign-in request, so an old one can't be replayed).

The most common misconception is that a JWT is encrypted. It isn't: anyone can decode the contents, and the signature provides **integrity and origin**, not secrecy. The second most common mistake is decoding without verifying, or verifying without checking `aud`; the latter lets another app that uses the same provider impersonate users at your site.

One detail: when the site's server receives the ID token directly from the provider's token endpoint over HTTPS in steps 7 and 8, the OIDC specification allows TLS's validation of the server to stand in for checking the signature; the signature becomes essential once the token passes through a browser, changes hands, or is stored for later. Most libraries verify it anyway.

The names in this lab: the **JWT** and its three parts; **claims**; the **JWKS** and `kid`-driven **key rotation**; and **algorithm-confusion attacks**, which get a site to verify with whatever algorithm the token claims. `alg: none` is one; another changes the header from RS256 to HS256 and signs with the provider's public key used as a shared secret, and a library that follows the header accepts it. The defence is the same for both: the site accepts only the algorithms it has fixed in advance. Chapter 9 shows the other side of the JWT: once issued, a signed token is hard to recall before it expires.

Limits of the model: this page makes fresh keys each time it opens, and they live only in your browser. Real providers mostly use RS256 (RSA signatures), some ES256. The model fixes "now" so results are reproducible, and does not show other claims such as `at_hash` and `azp`. {.take}

## One Sign-in Service, Many Products: Single Sign-on {#ch7}

::: strings
toc: Single sign-on
:::

When several products share one sign-in service, the service answers only "who are you", and each product still issues its own session; what ties them together is the authorization-code flow from chapter 5 and a precisely registered list of return addresses. {.law}

A company has mail, documents and video, and you want to sign in once: that is **single sign-on** (SSO). The obvious idea is to set the session cookie with `Domain=example.com` so every subdomain shares it; the lab in chapter 2 showed the cost: if any one subdomain goes wrong, every product's session is exposed, and the trick only works when everything lives under one registrable domain.

The more common and safer design is a **central authentication domain**, say `auth.example.com`. Every product hands sign-in to it, and they are linked by the authorization-code flow of chapter 5: the centre plays the identity provider and each product is a client. Here is a small real example of how that runs: a few of this site's author's own products (a chat tool, a small games site and others) share exactly such a sign-in service. Only the architecture is described, and every name has been made generic.

**The flow.** You click "Sign in" in the chat product. Its back end generates state and a PKCE verifier and keeps them in a temporary cookie on the chat product's own domain (HttpOnly, SameSite=Lax, Secure), then redirects you to the centre's authorization page with its client ID, its exact redirect URI, the challenge, and **the language the interface is currently in**, so that the centre's sign-in page speaks the same language as the product. Once the centre has recognised you, it sends a code back to the chat product's redirect URI; the chat product swaps it server-to-server for an access token and uses that to ask the centre's user-info endpoint who you are: a permanent user ID (`sub`) and a verified email address. Finally the chat product maps that central ID to its own local user and issues **a session cookie on its own domain**.

**Some deliberate choices.** First, **no cookie shared across subdomains**: the centre's session cookie and each product's session cookie live only on their own domains, and none of them sets `Domain=` to cover the whole registrable domain. Second, **the centre's tokens stay out of the browser**: the access token is used only between a product's back end and the centre. Third, **the centre remembers you but doesn't decide for you**: if you already have a session there, it doesn't silently issue a code but first asks "Continue as …?", so nobody gets signed in to the previous person's account on a shared computer. Fourth, **the sign-in page is rendered on the server**: "Continue with Google" appears in the template only if the server has Google configured, with two tabs below it for "Email code" and "Username and password", and the page needs no JavaScript at all, which is exactly the "server-side" column in chapter 4's lab. Fifth, **the centre is itself somebody else's client**: when it signs in with Google it runs the same authorization-code flow, redeems the code and fetches the identity server-to-server over HTTPS, and accepts no identity data from the browser's hands; it refuses a Google email that isn't verified, and it recognises people by Google's permanent ID, not by the email address.

**A small real failure.** Once, a user stayed on the centre's sign-in page for a long time. By the time they came back to the product, the temporary cookie the product had set for this sign-in had expired, and they were dropped on a plain-text page with a one-line error. The fix had two halves: line up the lifetimes of the "sign-in transaction" all along the chain so that they allow for how long people really linger, while keeping single-use credentials such as codes short-lived and leaving those alone. And a failed callback no longer shows a bare line of text; it goes back to the product's sign-in page with a message a human can understand. Every "valid for a few minutes" in a sign-in flow is a trade-off between safety and usability.

::: diagram dg-sso keys=dg.sso
cap: Figure 7. One sign-in service, three products. Dashed lines are the authorization-code flow (chapter 5); each product keeps its own session cookie on its own domain, and no cookie covers the whole registrable domain. Schematic, not to scale.
aria: Diagram: a sign-in service at the top and three products below, each with its own session cookie; dashed arrows show each product signing in to the service with the authorization-code flow
auth: Sign-in service
auths: Only "who are you"
pa: Chat
pb: Games
pc: Docs
n1: Each product: own callback, own session
n2: The centre's session stays on its domain
n3: Return URLs: registered, matched exactly
:::

**Return addresses and open redirects.** A sign-in flow has two "go back" steps: from the centre to the product (the redirect URI) and, once signed in, from the product to the page you originally wanted (often `?next=/orders` or `returnTo`). Both must be tightly restricted. Redirect URIs are registered with the centre in advance and matched character for character; chapter 5's lab showed what loosening that does. The `next` parameter should accept only relative paths on the same site: if the product is willing to send users to `next=https://evil.test`, an attacker can send out a link that starts with the real site but delivers you, after sign-in, to a look-alike page. That is an **open redirect**. The look-alike then says "Your session has expired, please enter your password again", and few users suspect a thing. Watch out for variants such as `//evil.test` (browsers treat it as an absolute address); the safest rule is to accept only paths that start with a single `/`, or a pre-registered list.

Two earlier models are at work here: chapter 2's cookie lab explains why not to share a session with `Domain=`, and chapter 5's stepper explains why the link between products and the centre is safe. Single sign-on brings in no new cryptography; it reuses the same flow across several products.

Limits of the model and the example: enterprise single sign-on also often uses an older protocol, SAML, which works on the same principle (the centre issues a signed assertion) in XML. "If you sign out of one product, should the others sign you out too?" is the hardest part of single sign-on to get right; chapter 9 touches on it. {.take}

## No Password: Email Codes, Magic Links and Passkeys {#ch8}

::: strings
toc: Email codes and passkeys
:::

An email code swaps "something you know" for "something you can receive", so its security is capped by your inbox; a passkey swaps it for "a private key on your device that works for this one site", which at the protocol level leaves a look-alike site with nothing usable. {.law}

**Email codes and magic links.** More and more sites drop passwords altogether: you enter your email, they send six digits or a link, and one click signs you in. On the server it works much like the password in chapter 3: generate a random code, **store only its hash** and an expiry time, email the original, hash whatever you submit and compare, and delete it once used. With only a million possible six-digit codes, the site must also limit attempts (a few wrong guesses and the code is void) and sending rate (so nobody can flood your inbox), and compare in **constant time** so that response timing doesn't reveal "the first few digits were right".

A magic link replaces the code with a longer random token in an address and saves typing, but corporate email security gateways may "open" it in advance to scan it and use up the single-use link, and if you start on a computer and open the email on your phone, the sign-in lands on the phone. A code can be typed by hand on any device. Either way, the ceiling is your email account.

**Passkeys.** This is currently the most promising direction. The standards underneath are **WebAuthn** (a W3C standard, Level 1 in 2019 and Level 2 in 2021) and FIDO2. The principle is a public-key signature, the same family as chapter 6, except that this time you hold the private key:

- **Registration**: the site asks the browser to create a passkey. Your device (a phone, a computer's security chip, or a hardware security key) generates a new key pair, **keeps the private key**, and gives the site the public key and a credential ID. The pair is bound to the site's domain, which the specification calls the **RP ID** (relying-party ID), for example `example.com`. {#k1}
- **Sign-in**: the site sends a random **challenge**. The browser packs the challenge, the current page's **origin** and a few other fields into `clientDataJSON`; once you unlock the device with a fingerprint, face or PIN, it signs "authenticator data (including a hash of the RP ID, flags and a counter) + the hash of clientDataJSON" with the private key. {#k2}
- **Checking**: the site verifies the signature with the stored public key and checks that the challenge is the one it just issued, that the origin is its own, that the RP ID hash matches, and that the "user verified" flag is set. {#k3}

::: diagram dg-passkey keys=dg.passkey
cap: Figure 8. Registering and signing in with a passkey. The private key never leaves the device and the site keeps only the public key; every sign-in signs a fresh random challenge. Schematic, not to scale.
aria: Diagram: the device and the site at the top, the registration and sign-in steps in the middle, and a note at the bottom that keys are bound to the domain
dev: Your device
site: Website
reg: Registration
reg1: Make a key pair; public key to site
reg2: Private key stays; valid for example.com
sign: Sign-in
sign1: The site sends a random challenge
sign2: Unlock; device signs challenge + origin
sign3: Site verifies with the stored public key
bind: Pages may only use their own domain's keys
:::

Why does this resist phishing? Because **the domain binding is enforced by the browser, not by human eyes**. However convincing a look-alike page `app-example.login-help.test` is, when it asks the browser for an `example.com` passkey the browser refuses: a page may only use an RP ID that matches its own domain. Even if the look-alike relays the real site's challenge, the origin inside what gets signed is the look-alike's, and the real site sees that at once. Compare passwords and SMS codes: both are things you read and type in, so a look-alike site can collect them and pass them straight on to the real one (**real-time relay phishing**). A passkey has nothing to type in.

::: lab ch8-model
model.title: Passkey challenge and response, really signed with WebCrypto
model.how: The page has "registered" a passkey for example.com (a P-256 key pair). Pick a case and see the browser's domain check, what gets signed, the signature and the site's six checks; "New challenge" simulates a fresh sign-in.
ctl.scene: Case
scene.normal: Normal sign-in
scene.phish: Look-alike site
scene.replay: Replayed signature
scene.dbleak: Site database stolen
ctl.newch: New challenge
trace.aria: The data produced by the browser and device for this sign-in
read.page: The page you're on
read.gate: Browser's domain check
read.sig: Signature check
read.verdict: The site decides
chk.type: Type
chk.challenge: Fresh challenge
chk.origin: Own origin
chk.rpid: RP ID hash
chk.uv: User verified
chk.count: Counter went up
gate.ok: example.com key allowed
gate.no: Refused: wrong domain
gate.na: Not involved
sig.ok: Pass
sig.no: Fail
sig.na: No signature
v.accept: Accept, signed in
v.reject: Reject
v.nothing: Got nothing
t.page: Page
t.rp: RP ID requested
t.none: The browser refused; the device signed nothing.
t.db: Stored in the database: credential ID + public key
t.chal: Challenge from the site
t.cd: clientDataJSON
t.ad: Authenticator data
t.sig: Signature
gen: Generating keys…
say.normal: The challenge is fresh, the origin is the site's own and the signature verifies with the stored public key: <em>signed in</em>, without any secret that could be read or repeated crossing the network.
say.phish: The look-alike page asks the browser for an example.com passkey and the browser <em>refuses outright</em> under the domain rule. The look-alike gets nothing, and the user didn't even need to notice it was fake.
say.replay: The attacker replays a signature captured last time. It is genuine, but it signs the previous challenge: <em>challenge mismatch</em>, and the counter hasn't gone up.
say.dbleak: The database is stolen and the attacker gets only public keys: they verify, they can't sign, and there is nothing to crack offline (compare chapter 3).
:::

The look-alike case deserves the closest look: the attack ends at the **browser**, and the user's vigilance is no longer part of the defence. In the stolen-database case, the attacker gets something chapter 3's cracking lab has no way to attack.

The names here: **challenge-response**; **RP ID and origin binding**, the root of phishing resistance; **user verification** (UV: the fingerprint or PIN check happens on the device, and biometrics never leave it); and **synced passkeys**: from 2022 Apple and then Google let passkeys sync across your devices through their accounts, with Microsoft and the password managers following, which solves "lost my phone, can't sign in" at the cost of widening the trust boundary to your cloud account.

Limits of the model: real authenticator data is a compact binary format, shown here as readable text. The model leaves out attestation at registration, cross-device sign-in (scanning a QR code on a computer with your phone, with Bluetooth confirming the two are near each other), the fact that synced passkeys often keep the counter at zero, and account recovery: when every device is lost, the site eventually falls back to email or a manual process, and that is often the new weak spot. For what to check before you scan a code, see [[how-qr-codes-work#ch11|How Do QR Codes Work?, chapter 11]]. {.take}

## Sign-out, Expiry and Four Common Attacks {#ch9}

::: strings
toc: Sign-out, expiry and attacks
:::

Most of the risk after sign-in sits on the session token: how long it lasts, whether it can be revoked, whether it can be stolen, whether it can be borrowed; each common attack targets one of those weaknesses, and each matches a switch in one of the earlier models. {.law}

**Sign-out and expiry.** When you click "Sign out", the right thing is for the server to delete the session record and for the browser to delete the cookie. As chapter 1 said, that is the advantage of server-side sessions: delete the record and the token is dead at once, even if it was copied. If the token is a self-contained signed token (a JWT), the server has nothing to delete, and the token stays valid until `exp`. The usual compromise is to give access tokens a life of only minutes and issue a separate **refresh token** that the server can revoke, or simply to keep a list of revoked tokens, which brings back the lookup. So "JWTs free the server from keeping state" loses some of its force wherever sign-out has to take effect immediately.

Expiry comes as **idle timeout** and **absolute timeout**. Banks keep both short; social sites keep you signed in for weeks and then require **recent authentication** for actions such as changing a password or paying. Sign-out under single sign-on is harder still: if you sign out of one product, should the centre and the other products follow? OIDC defines front-channel and back-channel logout notifications, but few deployments implement them fully.

::: diagram dg-attacks keys=dg.attacks
cap: Figure 9. Which weakness of the session each of four common attacks targets, and the main defences. Schematic, not to scale.
aria: Diagram: four boxes, cross-site request forgery, cross-site scripting, session fixation and credential stuffing, each with its main defences written below
a1: CSRF: borrowing the token
d1: SameSite, CSRF tokens, Origin check
a2: XSS: running inside your page
d2: Escape output, CSP, HttpOnly
a3: Session fixation: planting a token
d3: New session ID at sign-in
a4: Credential stuffing: leaked passwords
d4: Rate limits, breach checks, MFA
:::

**1. Cross-site request forgery (CSRF): borrowing the token.** The attacker doesn't need to steal the token, only to get your browser to send a request for them: you are signed in to your bank, you open a malicious page, and it quietly submits a form to the bank's transfer endpoint. That is the "another site quietly posts a form" row in chapter 2's lab, and `SameSite=Lax` keeps the token off it. The two traditional defences are a random **CSRF token** tied to the session in every form, and a server-side check of the `Origin` header. Chapter 5's forged callback is the same attack inside a sign-in flow, and state is the CSRF token there.

**2. Cross-site scripting (XSS): running inside your page.** If a site puts user input into a page without escaping it, an attacker's JavaScript can run in your page, read its contents and send requests as you. HttpOnly stops it copying the cookie itself; a site that keeps its token in `localStorage` has no such protection, and one line of code sends the token away. That is the heart of the old argument over where to keep tokens: in an HttpOnly cookie you must defend against CSRF; anywhere scripts can read, you are exposed to XSS. The real defence is to prevent XSS: escape output, restrict which scripts can run with a Content Security Policy (CSP), and load fewer third-party scripts (chapter 4).

**3. Session fixation: planting a token.** If a site issues a session ID before you sign in and keeps using it afterwards, an attacker can obtain an ID, find a way to make your browser use it (for instance through a sibling subdomain that can write cookies; recall the Domain attribute in chapter 2), and once you sign in, the ID they hold is "signed in". The defence is one line: **issue a brand-new session ID at sign-in and whenever privileges change**. Cookies with the `__Host-` prefix cannot be overwritten from subdomains, which closes the injection route as well.

**4. Credential stuffing: trying passwords leaked elsewhere.** Chapter 3's lab assumed the attacker stole your site's database. Credential stuffing doesn't: the attacker takes "email + password" lists leaked from other sites and tries them on yours automatically. If a user reused a password, perfect storage doesn't help. The defences sit at the sign-in endpoint: rate limits per account and per source, with extra verification when things look unusual; checking at sign-up and password change whether the password appears in known breach lists (Have I Been Pwned's Pwned Passwords service, for example, needs only the first five hexadecimal characters of the password's SHA-1 digest and returns every digest with that prefix for you to compare locally, a design called k-anonymity); and multi-factor authentication. Passkeys are immune at the root: one key per site means there is nothing to reuse.

This chapter adds no new model; it strings the earlier switches together: SameSite and HttpOnly from chapter 2, the credential stuffing chapter 3 can't reach, state from chapter 5, passkeys from chapter 8. Left out here: clickjacking (tricking clicks through a transparent frame, defended with `frame-ancestors`), man-in-the-middle attacks (defended with HTTPS and HSTS), malware on the device stealing session tokens straight out of browser storage (the target of chapter 10's device-bound sessions), and social engineering: talking a support agent into resetting your account is often easier than any technical attack. {.take}

## Which Old Rules Still Hold, and Where the Frontier Is (2026) {#ch10}

::: strings
toc: Old rules and the frontier
:::

Over twenty years of sign-in advice, some has proved right again and again and some has done harm; the frontier is turning the session "token" from a string that can be copied into a cryptographic proof bound to a device and a domain. {.law}

### The ledger of old rules {#h.ledger .sub3}

- <span class="tag h">Held up</span> **Salted slow hashes for passwords**, **Secure + HttpOnly + SameSite for sign-in cookies**, **state and PKCE with exact redirect matching in the authorization-code flow**, **a new session ID at sign-in**. All are written into OWASP's cheat sheets and the IETF's best practices. {#l1}
- <span class="tag h">Held up</span> **Multi-factor authentication greatly reduces account takeover.** The direction isn't disputed; widely quoted percentages such as "blocks 99.9% of automated attacks" come from vendors' own statistics with varying definitions, so read them as "a lot" rather than as precise figures. {#l2}
- <span class="tag m">Narrowed or conditional</span> **SMS codes**: far better than a password alone, but they can be relayed by real-time phishing or hijacked through SIM swapping (talking a carrier into moving your number to the attacker's SIM). The US National Institute of Standards and Technology (NIST) digital identity guidelines list them as a restricted method. {#l3}
- <span class="tag m">Narrowed or conditional</span> **"The padlock means it's safe"**: HTTPS proves only that you are connected to the domain in the address bar, not that the domain is the site you think it is. Most phishing sites have a padlock too. {#l4}
- <span class="tag m">Narrowed or conditional</span> **"JWTs beat sessions"**: convenient for passing identity between services; as sign-in state in a browser, sign-out and revocation are harder. It depends on the setting. {#l5}
- <span class="tag l">No longer recommended</span> **Forced periodic password changes** and **complexity rules demanding capitals, digits and symbols**: NIST's SP 800-63B already advised against them in 2017, because they push users towards guessable choices (`Password1!`, then `Password2!`). Current advice: length first, allow pasting and password managers, check breach lists, and require a change only when there are signs of compromise. {#l6}
- <span class="tag l">No longer recommended</span> **Security questions** and **password hints**: the answers can often be found on social media. {#l7}
- <span class="tag l">No longer recommended</span> **The OAuth implicit flow** and the **"password grant" that hands your password to a third-party app**: the OAuth security best practice published in 2025 (RFC 9700) advises against them, and the OAuth 2.1 draft removes them altogether. {#l8}

### Established {#h.est .sub3}

- <span class="tag h">Established</span> **Passkeys are a standard feature of the major platforms**: in May 2022 Apple, Google and Microsoft jointly announced support for FIDO passkeys, and all three have since built them into their operating systems and browsers, with syncing through each company's account. The specification is still being updated too: after Level 2 comes WebAuthn Level 3. {#e1}
- <span class="tag h">Established</span> **Limits on third-party cookies are now normal, but Chrome stopped short**: Safari and Firefox restrict or isolate third-party cookies by default. Google had planned to phase them out of Chrome but said in July 2024 that it would no longer force that, and later dropped a separate prompt asking users to choose as well. Embedded sign-in widgets that depended on third-party cookies need replacements all the same. {#e2}

### Already built {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **FedCM** (Federated Credential Management): an interface that lets the browser itself show the "Sign in with your … account" dialog without relying on third-party cookies. Chrome began offering it in late 2022 and Google's One Tap later moved onto it; support in other browsers is still in progress, and this essay has not checked the exact state for each. {#d1}
- <span class="tag m">Demonstrated</span> **Device Bound Session Credentials** (DBSC): a scheme proposed by Google, trialled in Chrome and then rolled out step by step (this essay has not checked how far on each platform), that ties a session to a non-exportable key on the device, with the browser periodically using that key to prove it is still the same device. A session cookie stolen by malware then soon stops working on another machine. It targets exactly the attack mentioned at the end of chapter 9. {#d2}
- <span class="tag m">Demonstrated</span> **Sender-constrained tokens**: OAuth's DPoP (RFC 9449, 2023) attaches to each request a small proof signed with the client's private key, so a stolen token can't be used on its own. The idea is the same as DBSC: turn "holding the token" into "holding the key". {#d3}

### Specifications, plans and claims {#h.claim .sub3}

- <span class="tag l">Claimed</span> **Passkey adoption figures**: the FIDO Alliance and the big platforms have repeatedly announced figures such as "billions of accounts can use passkeys", but "can use", "have created" and "regularly use" differ widely, so this essay quotes no specific number. {#c1}
- <span class="tag l">Claimed</span> **"Passwords are going away"**: Microsoft announced in 2025 that new personal accounts would no longer get a password by default, which is one company's product decision. For the web as a whole, account recovery, old devices, shared devices and users who don't want to be tied to one platform all mean that passwords and email codes will be around for a long time yet. {#c2}

The dates and events in this chapter reflect public information as of 2026, written by an AI from what it already knew, without rechecking each original announcement; the status of specifications (drafts, candidate recommendations) changes quickly, so check the official pages before citing. {.take}

## What It Means for You: As a User, and as Someone Who Builds Websites {#ch11}

::: strings
toc: What it means for you
:::

You don't need to remember every parameter: as a user, guard your email and make good use of a password manager and passkeys; as a builder, invent less, lean on mature libraries and identity services, and treat the points below as the floor. {.law}

**As a user.**

{.qs}
- **Guard your email: it is the master key to every account.** Almost every site's "forgot password" and email codes end up in your inbox (chapter 8). Give it the strongest protection: a passkey or security key, or at least an authenticator app. {#u1}
- **A different password for every site, remembered by a password manager.** Credential stuffing (chapter 9) works only on reused passwords, and a password manager has a bonus: it fills in by domain, so on a look-alike site it stays silent, which is itself a phishing alarm. {#u2}
- **Use passkeys wherever you can.** They don't care if a database leaks or a site is fake (the look-alike case in chapter 8's lab). Keep at least one recovery method, and know what it is. {#u3}
- **Be suspicious of "please sign in again".** A page reached from a link in an email or message that suddenly wants your password: check the address bar, or open the site yourself. Open redirects (chapter 7) let such links begin with the real site. {#u4}

**As someone who builds websites.**

{.qs}
- **Session cookie: no Domain, Path=/, Secure, HttpOnly, SameSite=Lax, ideally with the `__Host-` prefix; a new session ID at sign-in.** That one line blocks most of the red rows in chapter 2's lab and the session fixation of chapter 9. {#b1}
- **Store passwords salted with Argon2id (or bcrypt or scrypt), add rate limits and breach-list checks; better still, store no password at all.** Chapter 3's lab shows the ceiling of what storage can do, and the credential stuffing it can't touch. {#b2}
- **Use a mature OIDC library for third-party sign-in: authorization code + state + PKCE + nonce, redirect URIs registered exactly, `next` limited to your own paths.** Every switch in chapters 5 to 7 is the easiest thing to miss when you write it yourself. {#b3}
- **Render the sign-in page on the server where you can, assemble buttons from configuration and feature detection, and load third-party scripts on demand** (chapter 4). {#b4}
- **Treat passkeys as first-class, and design account recovery as carefully as sign-in.** Attackers always look for the weakest path. {#b5}

In one sentence: signing in on the web is not a button but a **token** (the session) plus a set of **rules for handing it out** (passwords, the authorization-code flow, codes, passkeys); however varied the options look, underneath *the list comes from configuration, the filtering from capabilities, the identity from one signed proof, and the state from a cookie the browser guards carefully*. {#sum .sum}

Further reading: [[hashing]] (why hashes are one-way), [[a-secret-in-public]] (signatures, certificates and HTTPS), [[rsa-encryption]] (one concrete public-key algorithm), [[how-chromium-renders-a-web-page]] (how the browser runs the scripts on a sign-in page); for the network side, the forthcoming How a Web Page Reaches Your Phone. {#links}

::: footer
**Sources.** RFC 6265 and the RFC 6265bis draft (cookies, SameSite); RFC 6749 (OAuth 2.0), RFC 7636 (PKCE; the Appendix B example is recomputed by this page) and RFC 9700 (OAuth security best current practice); OpenID Connect Core 1.0 §3.1.3.7 and RFC 7519 (ID tokens, JWTs); W3C WebAuthn Level 2 (passkeys); OWASP's Password Storage, Session Management, Authentication and CSRF Prevention cheat sheets; NIST SP 800-63B. Chapter 7's example comes from the design notes and source code of this site's author's own sign-in service and describes only its architecture. What was not checked claim by claim is listed in this page's BRIEF.md.

**Models.** All six models are implemented in this page's `models.js` with no external dependencies: cookie matching follows RFC 6265's rules; cracking times are the exact keyspace divided by an assumed rate you can change; SHA-256 is implemented here and cross-checked against the RFC 7636 example; the JWT and passkey signatures are really made and verified with the browser's built-in WebCrypto (P-256 ECDSA), with keys that exist only in your browser. This essay was written by Claude (an AI).
:::
