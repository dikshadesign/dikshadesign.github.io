/*
 * Phone-only short case study: share link, "read the full version here", and keeping the
 * hidden sections' live prototype iframes from loading on phones.
 */
(function () {
  'use strict';
  var html = document.documentElement;
  var mq = window.matchMedia('(max-width: 760px)');
  var HIDDEN = '#main-content > :not(.hero-compact-header):not(.hero-body):not(.m-brief):not(#contact) iframe';

  function frames() { return Array.prototype.slice.call(document.querySelectorAll(HIDDEN)); }
  function park() {
    if (!html.classList.contains('m-short') || !mq.matches) return;
    frames().forEach(function (f) {
      if (f.dataset.briefSrc) return;
      f.dataset.briefSrc = f.getAttribute('src') || '';
      f.setAttribute('src', 'about:blank');
    });
  }
  function unpark() {
    frames().forEach(function (f) {
      if (f.dataset.briefSrc === undefined) return;
      f.setAttribute('src', f.dataset.briefSrc);
      delete f.dataset.briefSrc;
    });
  }

  function showFull() {
    try { sessionStorage.setItem('cs-full', '1'); } catch (e) {}
    html.classList.remove('m-short');
    unpark();
    window.dispatchEvent(new Event('resize'));
    var next = document.querySelector('#main-content > .hero-body ~ :not(.m-brief)');
    if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function share(btn) {
    var url = location.href.split('#')[0];
    if (navigator.share) {
      navigator.share({ title: document.title, url: url }).catch(function () {});
      return;
    }
    var label = btn.textContent;
    var done = function () { btn.textContent = 'Link copied'; setTimeout(function () { btn.textContent = label; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () {});
  }

  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-brief-share]');
    if (s) { share(s); return; }
    if (e.target.closest('[data-brief-full]')) showFull();
  });

  // Rotating to a wide screen shows the full page, so its prototypes need to load.
  var onChange = function () { if (mq.matches) park(); else unpark(); };
  if (mq.addEventListener) mq.addEventListener('change', onChange); else mq.addListener(onChange);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', park);
  else park();
})();
