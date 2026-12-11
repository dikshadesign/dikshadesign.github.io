/*
 * Confidential product screens: blur every UI screenshot and embedded app screen,
 * overlay a lock + "Let's connect" invite. Text stays readable; there is no reveal.
 * shortcut: blur is visual only (files are still public), upgrade by removing/replacing the image files.
 */
(function () {
  'use strict';

  var SELECTOR = 'img[src*="assets/projects/nordic/"], iframe[src*="nordic-visitor-manager"]';
  // Scaled embed wrappers: the overlay must sit outside them or it gets scaled too.
  var SCALED = '.home-screen-viewport, .vms-screen-viewport, .vms-screen-iframe, .home-screen-iframe';
  // Hand-built HTML product mockups (VMS + Nordic tolerance panel): lock the whole block, keep the surrounding text.
  var MOCKS = '.vms-live-widget, .vms-gate-scope-unified, .vms-sys-safety-card, .vms-shift-panel, .nx-live .nx-ui';
  var MAIL = 'mailto:dikshashinde1104@gmail.com?subject=Portfolio%20%E2%80%94%20screen%20walkthrough';

  var BADGE =
    '<a class="sl-badge" href="' + MAIL + '" aria-label="Confidential screen. Get in touch for a walkthrough">' +
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' +
    '<span class="sl-full">Confidential · Let’s connect for a walkthrough</span>' +
    '<span class="sl-short">Let’s connect</span></a>';

  function host(el) {
    var p = el.parentElement;
    while (p && p.matches && p.matches(SCALED)) p = p.parentElement;
    return p;
  }

  function overlay(h) {
    if (h.querySelector(':scope > .sl-overlay')) return;
    if (getComputedStyle(h).position === 'static') h.style.position = 'relative';
    h.classList.add('sl-host');
    var o = document.createElement('div');
    o.className = 'sl-overlay';
    o.innerHTML = BADGE;
    h.appendChild(o);
  }

  function lock() {
    document.querySelectorAll(MOCKS).forEach(function (m) {
      m.classList.add('sl-mock');
      overlay(m);
      Array.prototype.forEach.call(m.children, function (c) { if (!c.classList.contains('sl-overlay')) c.setAttribute('inert', ''); });
    });
    document.querySelectorAll(SELECTOR).forEach(function (el) {
      el.classList.add('sl-blur');
      el.setAttribute('aria-hidden', 'true');
      if (el.tagName === 'IFRAME') el.setAttribute('tabindex', '-1');
      var h = host(el);
      if (h) overlay(h);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lock);
  else lock();
})();
