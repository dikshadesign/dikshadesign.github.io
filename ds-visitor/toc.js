// Contents, on the right: marks the chapter in view.
(() => {
  const chs = [...document.querySelectorAll('.vz-ch')], toc = document.querySelector('.toc'), links = [...toc.querySelectorAll('a')], lines = [...toc.querySelectorAll('p,li')];
  const dark = [...document.querySelectorAll('.vz-drawer,.vz-lot,.vz-wrong,.vz-reflect,.ft')], foot = document.querySelector('.ft');
  const things = [...document.querySelectorAll('.d-world,.vz-screen,.vz-imp,.vz-say,.vz-reason-grid,.vz-keeps,.vz-keep-why,.vz-opt,.vz-map,.vz-paths,.dm,.vz-lot,.vz-ba,.vz-quote')].map(e => ({ e, i: chs.indexOf(e.closest('.vz-ch')) }));
  // a link points at a chapter or at a part inside one. Some parts are held while the page moves, so their place in the chapter is measured with holding off.
  const spots = links.map(a => { const e = document.querySelector(a.hash), ch = e.closest('.vz-ch'); return { e, i: chs.indexOf(ch), ch, sub: a.parentElement.classList.contains('sub'), in: 0 }; });
  const design = links.findIndex(a => a.hash === '#ch-visit');
  const place = () => {
    const parts = spots.filter(s => s.e !== s.ch); parts.forEach(s => { s.e.style.position = 'static'; });
    parts.forEach(s => { s.in = s.e.getBoundingClientRect().top - s.ch.getBoundingClientRect().top; }); parts.forEach(s => { s.e.style.position = ''; });
  };
  let size = null, q = 0;
  const read = () => {
    const H = innerHeight, tops = vzTops();
    const over = y => dark.some(e => { const r = e.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }) ? 'dark' : 'light';
    const open = toc.classList.contains('mini') && toc.matches(':hover,:focus-within'), mid = over(H / 2);
    toc.dataset.theme = mid; lines.forEach(l => { const r = l.getBoundingClientRect(); l.dataset.theme = open ? mid : over(r.top + r.height / 2); });
    if (!size) place();
    let c = 0; spots.forEach((s, i) => { if (tops[s.i] + s.in < H * .5) c = i; });
    links[design].classList.toggle('within', spots[c].sub);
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
  document.fonts.ready.then(() => { size = null; ask(); }); new ResizeObserver(() => { size = null; ask(); }).observe(chs[0].parentElement);
  for (const n of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) toc.addEventListener(n, ask);
  toc.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return; e.preventDefault();
    // chapters that are holding still report where they are held, so use where they would be
    const s = spots[links.indexOf(a)]; place();
    // a sentence that fills in word by word is entered once all of it can be read
    const hold = a.hash === '#ch-problem' ? s.ch.querySelector('.vz-eight.vz-hold') : a.hash === '#reflection' && s.e.matches('.vz-hold') ? s.e : null;
    const read = hold && matchMedia('(min-width: 900px)').matches ? innerHeight * .62 : 0;
    glide(() => scrollY + vzTops()[s.i] + (s.sub ? s.in - (a.hash === '#st-exit' ? 0 : 56) : s.in) + read);
    history.replaceState(null, '', a.hash); if (e.detail) a.blur();
  });
})();
