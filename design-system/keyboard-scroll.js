/*
 * Keyboard chapter navigation for case studies: Down, Right, PageDown and Space go to the next
 * section; Up, Left, PageUp and Shift+Space go to the previous one. Mouse and touch scrolling
 * are unchanged. Form fields, controls, open dialogs and embedded prototypes keep their own keys.
 */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var SKIP = 'input, textarea, select, button, a[href], summary, [contenteditable], [role="slider"], [role="tablist"], [role="listbox"], [role="menu"], [role="radiogroup"], [role="textbox"]';

  // Chapters: the journey navigation's pill targets, else the outermost sections in the page, else its headings.
  function chapters() {
    var pills = Array.prototype.slice.call(document.querySelectorAll('.journey-pill[href^="#"]'));
    var els = pills.map(function (p) { return document.querySelector(p.getAttribute('href')); }).filter(Boolean);
    if (!els.length) {
      var root = document.querySelector('main') || document.body;
      els = Array.prototype.slice.call(root.querySelectorAll('section'));
      els = els.filter(function (el) { return !els.some(function (o) { return o !== el && o.contains(el); }); });
    }
    if (!els.length) els = Array.prototype.slice.call((document.querySelector('main') || document.body).querySelectorAll('h2'));
    return els.filter(function (el, i) { return els.indexOf(el) === i; });
  }

  // Where each press can land, top to bottom. Held parts report where they are held, so holding and moving are switched off while measuring.
  function stops() {
    var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
    var scenes = all('.is-live, .call, .solo-hold'), parts = chapters().concat(all('main .vz-st'));
    var held = [], ys = [];
    scenes.concat(parts).forEach(function (el) {
      for (var p = el; p && p !== document.body; p = p.parentElement) if (held.indexOf(p) < 0 && (p.style.transform || getComputedStyle(p).position === 'sticky')) held.push(p);
    });
    var was = held.map(function (el) { return [el.style.position, el.style.transform]; });
    held.forEach(function (el) { el.style.position = 'static'; el.style.transform = ''; });
    var top = function (el) { return el.getBoundingClientRect().top + window.pageYOffset; };
    // a scene that fills the window stops on its question, then on its answer
    scenes.forEach(function (el) {
      ys.push(top(el) - (el.matches('.solo-hold') ? parseFloat(el.firstElementChild.style.top) || 0 : -8));
      if (el.dataset.answer) ys.push(top(el) + +el.dataset.answer + 120);
    });
    parts.forEach(function (el) {
      var y = top(el) - offset();
      if (!ys.some(function (o) { return Math.abs(o - y) < 200; })) ys.push(y);
    });
    held.forEach(function (el, i) { el.style.position = was[i][0]; el.style.transform = was[i][1]; });
    return ys.sort(function (a, b) { return a - b; });
  }

  function busy(target) {
    var active = document.activeElement;
    if (active && active.tagName === 'IFRAME') return true;
    if (target && target.closest && target.closest(SKIP)) return true;
    return !!document.querySelector('dialog[open], [aria-modal="true"]');
  }

  function offset() {
    var bar = document.querySelector('.journey-top-bar, .journey-nav');
    return bar ? bar.offsetHeight + 18 : 70;
  }

  function go(dir) {
    var y = window.pageYOffset;
    var list = stops().filter(function (s) { return dir > 0 ? s > y + 40 : s < y - 40; });
    var top = dir > 0 ? list[0] : list[list.length - 1] || 0;
    if (top === undefined) return;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce.matches ? 'auto' : 'smooth' });
  }

  // Some embedded prototypes focus themselves as they start, which would swallow the page's keys.
  // Take focus back unless the person clicked into the prototype or tabbed to it.
  var tabbed = 0;
  window.addEventListener('blur', function () {
    setTimeout(function () {
      var el = document.activeElement;
      if (el && el.tagName === 'IFRAME' && !el.matches(':hover') && Date.now() - tabbed > 500) { el.blur(); window.focus(); }
    }, 0);
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') tabbed = Date.now();
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || busy(e.target)) return;
    var dir = 0;
    switch (e.key) {
      case 'ArrowDown': case 'ArrowRight': case 'PageDown': dir = 1; break;
      case 'ArrowUp': case 'ArrowLeft': case 'PageUp': dir = -1; break;
      case ' ': dir = e.shiftKey ? -1 : 1; break;
      default: return;
    }
    e.preventDefault();
    go(dir);
  });
})();
