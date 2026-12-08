/* Production-only, page-level GA4. See specs/google-analytics.md. */
(function () {
  'use strict';
  if (window.location.hostname !== 'visual.integ.life' || window.top !== window.self || window.__visualGA) return;
  var source = document.currentScript;
  var path = source && source.getAttribute('data-page');
  // The publisher supplies a public file path; never send search text or URL fragments.
  if (!path || !/^\/[a-zA-Z0-9/_\.\-]*$/.test(path)) return;
  window.__visualGA = true;
  var id = 'G-LPRZ9XLGWX';
  var rollupId = 'G-S3SWEL5RC8'; // shared integ.life rollup property (all sites, split by hostname)
  // Traffic source: of the query only the utm tags (fixed order); the external referrer's origin only.
  var search = new URLSearchParams(window.location.search);
  var utm = new URLSearchParams();
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(function (key) {
    if (search.get(key)) utm.set(key, search.get(key));
  });
  var referrer = '';
  try {
    var from = document.referrer ? new URL(document.referrer) : null;
    if (from && from.hostname !== window.location.hostname) referrer = from.origin + '/';
  } catch (e) {
    referrer = '';
  }
  var page = {page_location: 'https://visual.integ.life' + path + (utm.toString() ? '?' + utm.toString() : ''), page_title: 'Integ Visual', page_referrer: referrer};
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'granted'
  });
  var settings = Object.assign({}, page, {
    send_page_view: false, allow_google_signals: false,
    allow_ad_personalization_signals: false, allow_enhanced_conversions: false
  });
  // Remote Google tag configuration can initialize its destination on gtm.js.
  // Seed global defaults first so that initialization cannot use the raw document.
  gtag('set', settings);
  gtag('js', new Date());
  gtag('config', id, settings);
  gtag('config', rollupId, settings);
  gtag('event', 'page_view', Object.assign({}, page, {send_to: [id, rollupId]}));
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(script);
}());
