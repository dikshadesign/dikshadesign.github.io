/* Fade Page Transition 2: reference navigator, with this site's hooks marked "site hook". */
function pageTransition02(scope = document, initPage = () => {}) {
  pageTransition02.cleanup?.();
  const selector = "[data-fade-page]";
  const pages = scope.querySelectorAll(selector);
  if (pages.length !== 1 ||
      !scope.documentElement.hasAttribute("data-fade-transition")) return;
  const page = pages[0];

  let cleanPage = initPage(page, true);
  const controller = new AbortController();
  const cache = new Map();
  let activeTransition;
  let queued;
  let visit = 0;
  let renderedURL = new URL(location.href);
  const previousRestoration = history.scrollRestoration;

  pageTransition02.cleanup = () => {
    visit += 1;
    queued = undefined;
    activeTransition?.skipTransition();
    controller.abort();
    cleanPage?.();
    history.scrollRestoration = previousRestoration;
  };

  if (!scope.startViewTransition || scope.querySelector("base")) {
    return pageTransition02.cleanup;
  }
  history.scrollRestoration = "manual";

  const samePage = (a, b) => a.pathname === b.pathname && a.search === b.search;
  const metadataSelector = 'meta[name], meta[property], link[rel="canonical"], link[rel="alternate"]';

  function positionPage(page, url) {
    page.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (!url.hash) return;
    let id;
    try {
      id = decodeURIComponent(url.hash.slice(1));
    } catch {
      return;
    }
    const target = scope.getElementById(id);
    if (target && page.contains(target)) {
      target.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }

  // Every page is fetched once and kept in memory for later visits.
  function load(url) {
    const key = url.origin + (url.pathname === "/work" ? "/" : url.pathname) + url.search; // site hook: /work is the homepage at its projects
    if (!cache.has(key)) {
      const pending = fetch(key, {
        credentials: "same-origin",
        headers: { Accept: "text/html" },
      }).then((response) => {
        if (!response.ok || response.redirected ||
            !response.headers.get("content-type")?.includes("text/html")) {
          throw new Error("Use a full page load for this response.");
        }
        return response.text();
      }).then(fadeHost.warm); // site hook: preload the page's assets
      pending.catch(() => cache.delete(key));
      cache.set(key, pending);
    }
    return cache.get(key);
  }

  // Returns the destination's page container, ready to insert.
  async function prepare(url) {
    const html = await load(url);
    const nextDocument = new DOMParser().parseFromString(html, "text/html");
    const nextPages = nextDocument.querySelectorAll(selector);
    if (!nextDocument.documentElement.hasAttribute("data-fade-transition") ||
        nextPages.length !== 1 || nextDocument.querySelector("base")) {
      throw new Error("The destination needs a full page load.");
    }
    const next = scope.importNode(nextPages[0], true);
    await fadeHost.prepare(next, nextDocument); // site hook: styles and scripts ready before the capture
    return { next, nextDocument };
  }

  // Replaces the page and brings the document in line with the new URL.
  function commit(next, nextDocument, url, push) {
    const current = scope.querySelector(selector);
    if (!current) throw new Error("Missing page container.");
    cleanPage?.();
    if (push) history.pushState(null, "", url.href);
    current.replaceWith(next);
    scope.title = nextDocument.title;
    for (const attribute of ["lang", "dir"]) {
      const value = nextDocument.documentElement.getAttribute(attribute);
      if (value === null) scope.documentElement.removeAttribute(attribute);
      else scope.documentElement.setAttribute(attribute, value);
    }
    scope.head.querySelectorAll(metadataSelector).forEach((node) => node.remove());
    nextDocument.head.querySelectorAll(metadataSelector).forEach((node) => {
      scope.head.append(scope.importNode(node, true));
    });
    renderedURL = new URL(url.href);
    next.focus({ preventScroll: true });
    positionPage(next, url);
    // Apply any entrance starting states before the new capture.
    cleanPage = initPage(next, false);
  }

  // Starts the visit that was requested while a transition was on screen.
  function follow() {
    const waiting = queued;
    queued = undefined;
    if (!waiting || activeTransition) return;
    const url = waiting.push ? waiting.url : new URL(location.href);
    if (!samePage(url, renderedURL)) void navigate(url, waiting.push);
  }

  async function navigate(url, push = true) {
    if (activeTransition) {
      // A transition is on screen: this visit follows it. The latest request wins.
      queued = { url, push };
      return;
    }
    visit += 1;
    const currentVisit = visit;
    let transition;

    try {
      // Load the next HTML before freezing the outgoing view.
      const { next, nextDocument } = await prepare(url);
      if (currentVisit !== visit) return;

      transition = scope.startViewTransition(() => {
        // skipTransition() alone does not cancel this callback.
        if (currentVisit !== visit) return;
        commit(next, nextDocument, url, push);
      });
      activeTransition = transition;
      transition.ready.catch(() => {});
      await Promise.all([transition.updateCallbackDone, transition.finished]);
    } catch {
      if (currentVisit !== visit) return;
      // If the URL already changed, don't add another history entry.
      if (!push || location.href === url.href) location.replace(url.href);
      else location.assign(url.href);
      return;
    }
    if (activeTransition === transition) activeTransition = undefined;
    follow();
  }

  // A marked link on this site that leads to another page, or undefined.
  function linkTarget(event) {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("a[data-fade-link][href]");
    if (!link || link.hasAttribute("download") ||
        (link.target && link.target !== "_self") ||
        link.relList.contains("external")) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
    return url;
  }

  // The marked link whose box contains a point. Shared UI outside the page wins.
  function linkAt(x, y) {
    let found;
    scope.querySelectorAll("a[data-fade-link][href]").forEach((link) => {
      const box = link.getBoundingClientRect();
      if (x < box.left || x > box.right || y < box.top || y > box.bottom) return;
      if (!found || !link.closest(selector)) found = link;
    });
    return found;
  }

  scope.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = linkTarget(event);
    if (!url) {
      // While a transition runs, the browser's layers receive the clicks instead of
      // the page. Pass the click on to the marked link under the pointer.
      if (activeTransition && event.isTrusted) linkAt(event.clientX, event.clientY)?.click();
      return;
    }
    if (samePage(url, renderedURL) && samePage(url, new URL(location.href))) {
      if (url.hash) return; // Leave anchors within the current page to the browser.
      // A link to the page that is already shown: stay here, without a reload.
      event.preventDefault();
      queued = undefined;
      if (!activeTransition) visit += 1;
      return;
    }
    event.preventDefault();
    void navigate(url);
  }, { signal: controller.signal });

  // Fetch a page as soon as its link is hovered, focused or touched, so the click starts at once.
  for (const type of ["mouseover", "focusin", "touchstart"]) {
    scope.addEventListener(type, (event) => {
      const url = linkTarget(event);
      if (url && !samePage(url, renderedURL)) load(url).catch(() => {});
    }, { signal: controller.signal, passive: true });
  }

  window.addEventListener("popstate", () => {
    const url = new URL(location.href);
    if (samePage(url, renderedURL)) {
      queued = undefined;
      if (!activeTransition) visit += 1;
      const current = scope.querySelector(selector);
      if (current) positionPage(current, url);
      renderedURL = url;
    } else {
      void navigate(url, false);
    }
  }, { signal: controller.signal });

  window.addEventListener("hashchange", () => {
    const url = new URL(location.href);
    if (samePage(url, renderedURL)) {
      if (!activeTransition) visit += 1;
      renderedURL = url;
    }
  }, { signal: controller.signal });

  return pageTransition02.cleanup;
}

// Site hook: page setup comes from page-transition-host.js.
const startFade = () => fadeHost.untracked(() => pageTransition02(document, fadeHost.initPage));
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startFade, { once: true });
} else {
  startFade();
}
