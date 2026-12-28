// Phones: a product screen keeps its desktop proportions in the page; a tap turns it sideways and fills the phone with it.
// The real element is lifted above the page and put back, so a screen that is playing keeps playing.
window.enlarge = (el, host) => {
  if (!el || !el.showPopover) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'xl-btn';
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4h5v5M20 4l-6 6M9 20H4v-5M4 20l6-6"/></svg>Enlarge';
  host ? host.append(btn) : el.after(btn);
  let gap = null, old = '';
  const open = () => {
    if (gap) return;
    const r = el.getBoundingClientRect(), W = innerWidth, H = innerHeight, turn = W < H && r.width > r.height;
    const k = turn ? Math.min((H - 32) / r.width, (W - 16) / r.height) : Math.min((W - 16) / r.width, (H - 32) / r.height), s = getComputedStyle(el);
    gap = document.createElement('div');
    gap.style.cssText = `width:${r.width}px;height:${r.height}px;margin:${s.margin};flex:none`;
    old = el.getAttribute('style');
    el.before(gap); el.setAttribute('popover', 'auto');
    for (const [p, v] of Object.entries({ position: 'fixed', inset: '0', margin: 'auto', width: r.width + 'px', height: r.height + 'px', 'max-width': 'none', transform: `rotate(${turn ? 90 : 0}deg) scale(${k})`, translate: 'none', scale: 'none', opacity: '1' })) el.style.setProperty(p, v, 'important');
    el.showPopover(); root.classList.add('xl-open');
    if (!calm) el.animate([{ transform: `translate(${r.left + r.width / 2 - W / 2}px,${r.top + r.height / 2 - H / 2}px)` }, { transform: `rotate(${turn ? 90 : 0}deg) scale(${k})` }], { duration: 360, easing: 'cubic-bezier(.22,1,.36,1)' });
  };
  el.addEventListener('toggle', e => {
    if (e.newState !== 'closed' || !gap) return;
    el.removeAttribute('popover'); old === null ? el.removeAttribute('style') : el.setAttribute('style', old);
    gap.remove(); gap = null; root.classList.remove('xl-open');
  });
  btn.addEventListener('click', open);
  el.addEventListener('click', () => gap ? el.hidePopover() : open());
  // turning the phone while it is open: close it, the page underneath has a new shape
  let wide = innerWidth; addEventListener('resize', () => { if (innerWidth === wide) return; wide = innerWidth; if (gap) el.hidePopover(); });
  el.classList.add('xl');
};
