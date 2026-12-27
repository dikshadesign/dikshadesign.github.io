// Contents, on the right: marks the chapter in view.
(() => {
  const chs = [...document.querySelectorAll('.vz-ch')], toc = document.querySelector('.toc'), links = [...toc.querySelectorAll('a')], lines = [...toc.querySelectorAll('p,li')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dark = [...document.querySelectorAll('.vz-drawer,.vz-lot,.vz-wrong,.vz-reflect,.ft')], foot = document.querySelector('.ft');
  const things = [...document.querySelectorAll('.d-world,.vz-screen,.vz-imp,.vz-say,.vz-reason-grid,.vz-keeps,.vz-keep-why,.vz-opt,.vz-map,.vz-paths,.dm,.vz-lot,.vz-ba,.vz-quote')].map(e => ({ e, i: chs.indexOf(e.closest('.vz-ch')) }));
  let size = null, q = 0;
  const read = () => {
    const H = innerHeight, tops = vzTops();
    const over = y => dark.some(e => { const r = e.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }) ? 'dark' : 'light';
    const open = toc.classList.contains('mini') && toc.matches(':hover,:focus-within'), mid = over(H / 2);
    toc.dataset.theme = mid; lines.forEach(l => { const r = l.getBoundingClientRect(); l.dataset.theme = open ? mid : over(r.top + r.height / 2); });
    let c = 0; tops.forEach((t, i) => { if (t < H * .5) c = i; });
    links.forEach((a, i) => i === c ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    if (!size) { toc.classList.remove('mini'); size = { w: toc.offsetWidth, h: toc.offsetHeight }; }
    const L = innerWidth - 40 - size.w, T = (H - size.h) / 2, B = (H + size.h) / 2;
    // the list folds into marks when a picture or card needs the space; what a newer chapter has covered no longer counts
    // on the first screen it stays open until the reader scrolls
    toc.classList.toggle('mini', scrollY > 24 && things.some(({ e, i }) => { const r = e.getBoundingClientRect(); return r.width && r.right > L && r.top < B && Math.min(r.bottom, tops[i + 1] ?? 1e6) > T; }));
    toc.classList.toggle('off', foot.getBoundingClientRect().top < B);
  };
  function ask() { q = q || requestAnimationFrame(() => { q = 0; read(); }); }
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', () => { size = null; ask(); });
  document.fonts.ready.then(() => { size = null; ask(); });
  for (const n of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) toc.addEventListener(n, ask);
  toc.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return; e.preventDefault();
    // chapters that are holding still report where they are held, so use where they would be
    const i = links.indexOf(a), y = scrollY + vzTops()[i];
    scrollTo({ top: y, behavior: !still && Math.abs(y - scrollY) < innerHeight * 2.5 ? 'smooth' : 'instant' });
    history.replaceState(null, '', a.hash); if (e.detail) a.blur();
  });
})();
