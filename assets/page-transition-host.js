/* Host layer for assets/page-transition.js. Load it in <head>, before any other script.
   The pages were written as separate documents that scroll the window, so this file:
   1. tracks what page scripts leave running, so it can be stopped when the page is replaced;
   2. maps window scrolling to the [data-fade-page] scroller;
   3. loads the next page's styles, scripts, fonts and first images before the fade;
   4. swaps styles and runs scripts when the next page is inserted (initPage). */
const fadeHost = (() => {
  const root = document.documentElement;
  const scroller = () => document.querySelector('[data-fade-page]');
  let tracking = true;

  /* ---------- 1. Track listeners, timers and observers ---------- */
  const listeners = new Set(), timers = new Set(), intervals = new Set(), frames = new Set(), observers = new Set();
  let lateLoad = null; // load/DOMContentLoaded handlers of a page inserted after those events fired

  for (const target of [window, document]) {
    const add = target.addEventListener.bind(target), remove = target.removeEventListener.bind(target);
    target.addEventListener = (type, fn, options) => {
      if (!tracking || !fn) return add(type, fn, options);
      if (lateLoad && (type === 'load' || type === 'DOMContentLoaded')) { lateLoad.push(fn); return; }
      const capture = typeof options === 'object' ? !!(options && options.capture) : !!options;
      let entry = { target, type, fn, call: fn, options, capture, remove };
      if (type === 'scroll') {
        // Scroll events of the nested scroller don't bubble, but they can be captured.
        entry.call = e => { if (e.target === scroller() || e.target === document) (fn.handleEvent || fn).call(fn.handleEvent ? fn : target, e); };
        entry.options = { ...(typeof options === 'object' ? options : {}), capture: true };
        entry.capture = true;
      }
      for (const l of listeners) if (l.target === target && l.type === type && l.fn === fn && l.capture === entry.capture) return;
      listeners.add(entry);
      add(type, entry.call, entry.options);
    };
    target.removeEventListener = (type, fn, options) => {
      const capture = type === 'scroll' || (typeof options === 'object' ? !!(options && options.capture) : !!options);
      for (const l of listeners) if (l.target === target && l.type === type && l.fn === fn && l.capture === capture) {
        remove(type, l.call, l.capture); listeners.delete(l); return;
      }
      remove(type, fn, options);
    };
  }

  const once = (name, clearName, ids) => {
    const start = window[name].bind(window), clear = window[clearName].bind(window);
    window[name] = (fn, ...rest) => {
      if (typeof fn !== 'function') return start(fn, ...rest);
      const id = start((...args) => { ids.delete(id); fn(...args); }, ...rest);
      ids.add(id);
      return id;
    };
    window[clearName] = id => { ids.delete(id); clear(id); };
  };
  once('setTimeout', 'clearTimeout', timers);
  once('requestAnimationFrame', 'cancelAnimationFrame', frames);
  const startInterval = window.setInterval.bind(window);
  window.setInterval = (...args) => { const id = startInterval(...args); intervals.add(id); return id; };

  for (const name of ['IntersectionObserver', 'ResizeObserver', 'MutationObserver']) {
    const Native = window[name];
    if (Native) window[name] = class extends Native { constructor(...args) { super(...args); observers.add(this); } };
  }

  function cleanup() {
    listeners.forEach(l => l.remove(l.type, l.call, l.capture)); listeners.clear();
    [...timers].forEach(id => clearTimeout(id));
    [...frames].forEach(id => cancelAnimationFrame(id));
    intervals.forEach(id => clearInterval(id)); intervals.clear();
    observers.forEach(o => o.disconnect()); observers.clear();
    document.querySelectorAll('.aura-canvas').forEach(cv => {
      const gl = cv.getContext('webgl'), ext = gl && gl.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
    });
    // Anything page scripts added beside the page container (cursor, overlays).
    const page = scroller();
    [...document.body.children].forEach(el => { if (el !== page) el.remove(); });
  }

  /* ---------- 2. Window scrolling -> the page container ---------- */
  const getter = (object, name, get) => Object.defineProperty(object, name, { configurable: true, get });
  const top = () => { const p = scroller(); return p ? p.scrollTop : 0; };
  getter(window, 'scrollY', top);
  getter(window, 'pageYOffset', top);
  Object.defineProperty(root, 'scrollTop', { configurable: true, get: top, set(v) { const p = scroller(); if (p) p.scrollTop = v; } });
  getter(root, 'scrollHeight', () => { const p = scroller(); return p ? p.scrollHeight : 0; });
  window.scrollTo = window.scroll = (...args) => { const p = scroller(); if (p) p.scrollTo(...args); };
  window.scrollBy = (...args) => { const p = scroller(); if (p) p.scrollBy(...args); };

  // Pages set smooth scrolling and anchor offsets on <html>; the container needs the same values.
  function copyScrollSettings(page) {
    page.style.scrollBehavior = page.style.scrollPaddingTop = '';
    const from = getComputedStyle(root);
    page.style.scrollBehavior = from.scrollBehavior;
    page.style.scrollPaddingTop = from.scrollPaddingTop;
    page.style.setProperty('--scrollbar', page.offsetWidth - page.clientWidth + 'px');
  }

  /* ---------- 3. Load what the next page needs ---------- */
  const texts = new Map(), pageAssets = new WeakMap(), images = new Map();
  const sameOrigin = url => new URL(url, location.href).origin === location.origin;
  const within = (promise, ms) => Promise.race([Promise.resolve(promise).catch(() => {}), new Promise(r => startTimeout(r, ms))]);
  const startTimeout = (fn, ms) => { const id = setTimeout(fn, ms); timers.delete(id); };

  function text(url) {
    if (!texts.has(url)) {
      const pending = fetch(url).then(r => { if (!r.ok) throw new Error('Missing ' + url); return r.text(); });
      pending.catch(() => texts.delete(url));
      texts.set(url, pending);
    }
    return texts.get(url);
  }

  // A stylesheet as text: local @imports inlined, url()s made absolute. Web fonts load separately.
  async function css(url) {
    let source = (await text(url)).replace(/\/\*[\s\S]*?\*\//g, '');
    const imports = [];
    source = source.replace(/@import\s+url\(\s*(['"]?)(.*?)\1\s*\)\s*;/g, (_, q, href) => {
      const target = new URL(href, url).href;
      if (sameOrigin(target)) imports.push(css(target)); else addFont(target);
      return '';
    });
    source = source.replace(/url\(\s*(['"]?)(?!data:|#|https?:|\/)([^'")]+)\1\s*\)/g, (_, q, href) => `url("${new URL(href, url).href}")`);
    return (await Promise.all(imports)).join('\n') + source;
  }

  // Web-font stylesheets only define fonts, so they stay in <head> once added.
  const fonts = new Map();
  function addFont(href) {
    if (!fonts.has(href)) {
      const present = [...document.head.querySelectorAll('link[rel="stylesheet"]')].some(l => l.href === href);
      fonts.set(href, (present ? Promise.resolve() : new Promise(done => {
        const link = document.createElement('link');
        link.rel = 'stylesheet'; link.href = href; link.onload = link.onerror = done;
        document.head.append(link);
      })).then(() => Promise.all(new URL(href).searchParams.getAll('family').map(f => document.fonts.load(`16px "${f.split(':')[0]}"`)))));
    }
    return fonts.get(href);
  }

  function image(img) {
    const key = img.getAttribute('srcset') || img.getAttribute('src');
    if (!images.has(key)) {
      const copy = new Image();
      for (const name of ['sizes', 'srcset', 'src']) if (img.hasAttribute(name)) copy.setAttribute(name, img.getAttribute(name));
      images.set(key, copy.decode().catch(() => {}));
    }
    return images.get(key);
  }

  const isCode = s => !s.type || s.type === 'text/javascript';
  const isShell = el => /\/page-transition[^/]*\.(css|js)/.test(el.getAttribute('href') || el.getAttribute('src') || '');

  function collect(doc) {
    const styles = [], extras = [];
    doc.head.querySelectorAll('style, link[rel="stylesheet"]').forEach(el => {
      if (isShell(el)) return;
      if (el.localName === 'style') { styles.push(Promise.resolve(el.textContent)); return; }
      const url = new URL(el.getAttribute('href'), location.href).href;
      if (sameOrigin(url)) styles.push(css(url)); else extras.push(addFont(url));
    });
    const scripts = [...doc.querySelectorAll('script')].filter(s => isCode(s) && !isShell(s));
    const sources = scripts.map(s => s.hasAttribute('src') ? text(new URL(s.getAttribute('src'), location.href).href) : s.textContent);
    [...doc.querySelectorAll('[data-fade-page] img[src]:not([loading="lazy"])')].slice(0, 3).forEach(img => extras.push(image(img)));
    return { styles, scripts, sources, extras };
  }

  // Runs when a link is hovered: start loading, ignore failures (the click retries).
  function warm(html) {
    const { styles, sources } = collect(new DOMParser().parseFromString(html, 'text/html'));
    Promise.all([...styles, ...sources]).catch(() => {});
    return html;
  }

  // Runs after the click, before the outgoing page is captured.
  async function prepare(next, doc) {
    const { styles, scripts, sources, extras } = collect(doc);
    const [cssTexts, codes] = await Promise.all([Promise.all(styles), Promise.all(sources), within(Promise.all(extras), 700)]);
    const inPage = [...next.querySelectorAll('script')];
    const pageScripts = [...doc.querySelectorAll('[data-fade-page] script')];
    pageAssets.set(next, {
      css: cssTexts,
      bodyClass: doc.body.className,
      scripts: scripts.map((s, i) => ({ code: codes[i], from: s, at: inPage[pageScripts.indexOf(s)], defer: s.hasAttribute('src') && s.defer })),
    });
  }

  /* ---------- 4. Page setup ---------- */
  let pointer = null;
  tracking = false;
  window.addEventListener('pointermove', e => { if (e.isTrusted && e.pointerType === 'mouse') pointer = { clientX: e.clientX, clientY: e.clientY }; }, { passive: true, capture: true });
  tracking = true;

  // Each script gets its own function scope, so top-level const/let can run again on a later visit.
  function run({ code, from, at }) {
    const script = document.createElement('script');
    for (const { name, value } of from.attributes) if (!['src', 'defer', 'async'].includes(name)) script.setAttribute(name, value);
    const src = from.getAttribute('src');
    script.textContent = `(function () {${code}\n}).call(window);${src ? `\n//# sourceURL=${new URL(src, location.href).href}` : ''}`;
    if (at) at.replaceWith(script); else document.body.append(script);
  }

  function initPage(page, initial) {
    if (initial) {
      copyScrollSettings(page);
      if (document.activeElement === document.body) page.focus({ preventScroll: true }); // keyboard scrolling
      return cleanup;
    }
    const assets = pageAssets.get(page);
    root.removeAttribute('class'); root.removeAttribute('style');
    document.body.className = assets.bodyClass; document.body.removeAttribute('style');
    document.head.querySelectorAll('style, link[rel="stylesheet"]').forEach(el => {
      if (!isShell(el) && (el.localName === 'style' || sameOrigin(el.href))) el.remove();
    });
    assets.css.forEach(source => { const style = document.createElement('style'); style.textContent = source; document.head.append(style); });
    copyScrollSettings(page);

    try { sessionStorage.setItem('pl-seen', '1'); } catch {} // the homepage loader is for first visits only
    lateLoad = [];
    assets.scripts.filter(s => !s.defer).forEach(run);
    assets.scripts.filter(s => s.defer).forEach(run);
    const late = lateLoad; lateLoad = null;
    late.forEach(fn => { try { fn.call(window, new Event('load')); } catch (e) { console.error(e); } });

    // The core positions the page before its styles are in place, so apply the #fragment again.
    let target = null;
    try { target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch {}
    if (target && page.contains(target)) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    // Put the new page's custom cursor where the mouse already is.
    if (pointer) window.dispatchEvent(new PointerEvent('pointermove', { ...pointer, pointerType: 'mouse' }));
    return cleanup;
  }

  // The navigator's own listeners must survive page changes.
  const untracked = fn => { tracking = false; try { return fn(); } finally { tracking = true; } };
  return { initPage, prepare, warm, untracked };
})();
