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
  // where a link lands, measured from the top of the window. Sections that build up while they hold still are entered finished,
  // just before they let go; Decisions is a story, so it starts at its first question; Outcome ends on the reflection.
  const built = { '#process': '.bolt' };
  const land = (hash, sec) => {
    const top = e => e.getBoundingClientRect().top, held = e => parseFloat(e.firstElementChild.style.top) || 0;
    const start = top(sec) - (hash === '#overview' ? 0 : 24), hold = built[hash] && sec.querySelector(built[hash]);
    if (hash === '#outcome') {
      const end = sec.querySelector('.out-hold'), y = sec.querySelector('.refl').getBoundingClientRect().bottom + 40 - innerHeight;
      return end ? Math.max(y, top(end) + end.offsetHeight - end.firstElementChild.offsetHeight) : y;
    }
    if (hash === '#impact') { const e = sec.querySelector('.hold'); return e ? top(e) - Math.max(24, (innerHeight - e.offsetHeight) / 2) : start; }
    if (hash === '#decisions') { const e = sec.querySelector('.pb.is-live'); return e ? top(e) - held(e) + 8 : start; }
    if (!hold) return start;
    const box = hold.firstElementChild, stay = hold.offsetHeight - box.offsetHeight, title = box.querySelector('h2');
    // too tall for this window, so its end would push its own title off the screen
    if (stay < 1 || title && held(hold) + top(title) - top(box) < 16) return start;
    return top(hold) - held(hold) + stay * .92;
  };
  toc.addEventListener('click', e => {
    const a = e.target.closest('a'), sec = a && document.querySelector(a.hash); if (!sec) return; e.preventDefault();
    glide(() => scrollY + land(a.hash, sec)); history.replaceState(null, '', a.hash);
    if (e.detail) a.blur();
  });
  read();
})();
