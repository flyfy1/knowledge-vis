// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral: identical strings inserted into zh and en; tests/models.cjs re-derives every value.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d, 'en');
  const Y = M.YEAR;

  /* ch2: cookie scope */
  const tight = M.cookieScope({ domain: 'host', path: '/', secure: true, httpOnly: true, sameSite: 'Lax' });
  const wide = M.cookieScope({ domain: 'parent', path: '/', secure: true, httpOnly: false, sameSite: 'None' });
  b['ch2.total'] = String(tight.total);
  b['ch2.tightSent'] = String(tight.sent);
  b['ch2.wideSent'] = String(wide.sent);

  /* ch3: cracking cost (keyspaces exact; rates are the stated assumptions) */
  b['ch3.fastRate'] = '10^' + M.PW_DEFAULT_RATE.fast;
  b['ch3.slowRate'] = '10^' + M.PW_DEFAULT_RATE.slow;
  b['ch3.lower8Space'] = f(M.PW_KINDS.lower8.space, 0);
  b['ch3.lower8Bits'] = f(M.crackCost({ kind: 'lower8', store: 'fast' }).bits, 1);
  b['ch3.lower8FastSec'] = f(M.crackCost({ kind: 'lower8', store: 'fast' }).secOne, 0);
  b['ch3.lower8SlowDays'] = f(M.crackCost({ kind: 'lower8', store: 'slowSalt' }).secOne / 86400, 0);
  b['ch3.lower8SaltAllDays'] = f(M.crackCost({ kind: 'lower8', store: 'fastSalt' }).secAll / 86400, 0);
  b['ch3.words4Bits'] = f(M.crackCost({ kind: 'words4', store: 'fast' }).bits, 1);
  b['ch3.words4SlowYears'] = f(M.crackCost({ kind: 'words4', store: 'slowSalt' }).secOne / Y, 0);
  b['ch3.rand8Bits'] = f(M.crackCost({ kind: 'rand8', store: 'fast' }).bits, 1);
  b['ch3.commonSlowSec'] = f(M.crackCost({ kind: 'common', store: 'slowSalt' }).secOne, 1);
  b['ch3.users'] = f(1e6, 0);

  /* ch5: OAuth attack matrix */
  const mx = M.oauthMatrix();
  b['ch5.combos'] = String(mx.combos);
  b['ch5.wins'] = String(mx.wins);
  b['ch5.steps'] = String(M.OAUTH_STEPS.length);
  b['ch5.rfcVerifier'] = M.RFC7636_VERIFIER;
  b['ch5.rfcChallenge'] = M.pkceChallenge(M.RFC7636_VERIFIER);

  /* ch6: claim checks */
  b['ch6.checks'] = String(M.jwtClaimChecks({ alg: 'ES256' }, M.JWT_BASE_PAYLOAD).length + 1);
  b['ch6.leeway'] = String(M.JWT_EXPECT.leeway);

  return b;
};
