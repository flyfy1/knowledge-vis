'use strict';
/* The two include lines of site-nav (the version is VERSION in scripts/build-site-nav.cjs). Depth follows the page path, so
   the files resolve from the site root. */
function navLines(pagePath, version) {
  const up = '../'.repeat(pagePath.split('/').filter(Boolean).length);
  return {
    link: '<link rel="stylesheet" href="' + up + 'site-nav.css?v=' + version + '">',
    script: '<script defer src="' + up + 'site-nav.js?v=' + version + '"></script>',
  };
}
module.exports = { navLines };
