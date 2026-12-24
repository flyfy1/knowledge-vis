/* While an urgent sign ("call the emergency number if…") is on screen, the floating buttons step aside, so that none
   covers a word of it (specs/site-navigation.md "Urgent signs"). Loaded only by pages that have such signs: the build
   writes data-urgent on the blocks page.json lists under "urgent" and adds this script before site-nav.js.
   The signal is the class urgent-in-view on <body>. The notes button lives in a shadow root, where page rules do not
   reach, but custom properties do. A button reached with the keyboard shows itself. At every width: beside the chapter
   rail (from 1180 px) the text reaches under the search button too. */
(function () {
  var signs = [].slice.call(document.querySelectorAll('[data-urgent]')), body = document.body, seen = new Set(), later = 0;
  if (!signs.length || !window.IntersectionObserver) return;
  var style = document.createElement('style');
  style.textContent = 'body.urgent-in-view{--urgent-opacity:0;--urgent-press:none}' +
    '.site-chapter-fab:not(:focus-visible),.site-search-fab:not(:focus-visible){opacity:var(--urgent-opacity,1);pointer-events:var(--urgent-press,auto)}' +
    'body.urgent-in-view .kg-offline-pill{opacity:0!important}';
  document.head.appendChild(style);
  function here(on) {
    clearTimeout(later);
    // Aside at once, back only after a moment without a sign: no flicker at the edge of the screen.
    if (on) body.classList.add('urgent-in-view'); else later = setTimeout(function () { body.classList.remove('urgent-in-view'); }, 350);
  }
  var watch = new IntersectionObserver(function (list) {
    list.forEach(function (e) { seen[e.isIntersecting ? 'add' : 'delete'](e.target); });
    here(seen.size > 0);
  }, {rootMargin: '32px 0px'});
  signs.forEach(function (el) {
    watch.observe(el);
    var r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) here(true); // before the first paint
  });
  function notes() {
    var root = (document.querySelector('kg-reader') || {}).shadowRoot;
    if (!root) return false;
    var css = document.createElement('style');
    css.textContent = '.open:not(:focus-visible){opacity:var(--urgent-opacity,1);pointer-events:var(--urgent-press,auto)}';
    root.appendChild(css);
    return true;
  }
  if (!notes()) new MutationObserver(function (list, o) { if (notes()) o.disconnect(); }).observe(body, {childList: true});
})();
