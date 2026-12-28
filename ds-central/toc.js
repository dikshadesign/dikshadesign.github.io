// Contents: marks the section in view, takes the colours of what is behind it, and folds away when a picture or card needs the space.
(() => {
  const toc = document.querySelector('.toc'), back = document.querySelector('.cc-back');
  if (!toc || !back) return;
  const links = [...toc.querySelectorAll('a')], secs = links.map(a => document.querySelector(a.hash));
  const dark = [...document.querySelectorAll('[data-theme=dark],.ft')].filter(e => !toc.contains(e) && e !== back), foot = document.querySelector('.ft');
  const things = [...document.querySelectorAll('main .n-card,main .onsite,main .mine,main .old-trio,main .old,main .flow,main .rl-op,main .out figure,main .deal__two,main .bits,main .mon-wrap .who span,main .princ,main .refl,main .call__pic')];
  const lines = [...toc.querySelectorAll('p,li')];
  let size = null;
  // the grey panels behind the product screens count as dark while they are showing; the panel is drawn a little larger or smaller than its element
  const plates = [...document.querySelectorAll('#problem :is(.ans,.solo)')]; let shown = [];
  const look = () => { shown = plates.filter(seen).map(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e, '::before'); return [r.top + (parseFloat(s.top) || 0), r.bottom - (parseFloat(s.bottom) || 0)]; }); };
  const plate = y => shown.some(([a, b]) => a <= y && b >= y);
  const over = y => plate(y) || dark.some(e => { const r = e.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }) ? 'dark' : 'light';
  const seen = e => { for (let p = e; p && p !== document.body; p = p.parentElement) if (+getComputedStyle(p).opacity < .05 || getComputedStyle(p).visibility === 'hidden') return false; return true; };
  const read = () => {
    const H = innerHeight; look();
    back.dataset.theme = over(back.getBoundingClientRect().top + 20); toc.dataset.theme = over(H / 2);
    // every line follows what is behind it, except when the folded list is open on its own surface
    const open = toc.classList.contains('mini') && toc.matches(':hover,:focus-within');
    lines.forEach(l => { if (open) { l.dataset.theme = toc.dataset.theme; l.classList.remove('on-plate'); } else { const r = l.getBoundingClientRect(), y = r.top + r.height / 2; l.dataset.theme = over(y); l.classList.toggle('on-plate', plate(y)); } });
    let c = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < H * .5) c = i; });
    links.forEach((a, i) => i === c ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    if (!size) { toc.classList.remove('mini'); size = { w: toc.offsetWidth, h: toc.offsetHeight }; }
    const L = innerWidth - 24 - size.w - 16, T = H / 2 - size.h / 2, B = H / 2 + size.h / 2;
    toc.classList.toggle('mini', things.some(e => { const r = e.getBoundingClientRect(); return r.width && r.right > L && r.bottom > T && r.top < B && seen(e); }));
    toc.classList.toggle('off', !!foot && foot.getBoundingClientRect().top < B);
  };
  let q = 0; const ask = () => { q = q || requestAnimationFrame(() => { q = 0; read(); }); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', () => { size = null; ask(); }); addEventListener('load', ask);
  document.fonts && document.fonts.ready.then(() => { size = null; ask(); });
  // scenes fade in after the scrolling has stopped, so look again once they have
  document.addEventListener('transitionend', e => { if (!toc.contains(e.target)) ask(); }, true);
  for (const n of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) toc.addEventListener(n, ask);
  toc.addEventListener('click', e => {
    const a = e.target.closest('a'), sec = a && document.querySelector(a.hash); if (!sec) return; e.preventDefault();
    // sections that hold still are entered where they hold
    const pin = { '#impact': '.hold', '#contribution': '.mine-hold', '#problem': '.intro-hold', '#decisions': '.pb', '#principles': '.princ-hold', '#outcome': '.out-hold' }[a.hash], s = pin && sec.querySelector(pin) || sec;
    const y = s === sec ? sec.getBoundingClientRect().top - (sec.id === 'overview' ? 0 : 24) : s.getBoundingClientRect().top - (parseFloat(s.firstElementChild.style.top) || 0) + 8;
    // near sections glide; far ones jump, so the held scenes in between don't flash past
    const near = Math.abs(y) < innerHeight * 2 && !matchMedia('(prefers-reduced-motion:reduce)').matches;
    scrollTo({ top: scrollY + y, behavior: near ? 'smooth' : 'instant' }); history.replaceState(null, '', a.hash);
    if (e.detail) a.blur();
  });
  read();
})();
