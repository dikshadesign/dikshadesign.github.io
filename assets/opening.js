/* First visit: a switch reads "physical"; flip it (or wait a moment) and it reads "digital", then the switch shrinks up into
   the header and becomes the little mark beside her name as the words arrive. A key or a scroll skips it. Decorative, so hidden from screen readers. */
(() => {
  try { if (location.hash || sessionStorage.getItem('open-work') || sessionStorage.getItem('pl-seen')) return; sessionStorage.setItem('pl-seen', '1'); } catch { return; }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = document.createElement('div'); el.className = 'op'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="op-bg"></div><div class="op-t"><span class="op-a">physical</span><span class="op-b">digital</span><i></i></div>';
  document.body.append(el); const off = new AbortController(), at = (ms, f) => setTimeout(f, ms), bg = el.firstChild, sw = el.lastChild; let step = 0;
  let nav = null; const end = () => { if (step === 3) return; step = 3; off.abort(); if (nav) nav.style.visibility = ''; el.remove(); };
  const SOFT = 'cubic-bezier(.16,1,.3,1)', MOVE = 'cubic-bezier(.7,0,.15,1)';
  const open = () => {
    if (step !== 1) return; step = 2; nav = document.querySelector('.home-mark'); const copy = document.querySelector('.hero-copy-block'); if (!nav || !copy) return end();
    const px = r => ({ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }), bar = document.createElement('div'), o = { fill: 'both' }, wait = 200;
    bar.className = 'op-bar'; bar.innerHTML = '<i></i>'; el.append(bar); nav.style.visibility = 'hidden'; el.classList.add('is-clear');
    bar.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
    bar.animate([{ ...px(sw.getBoundingClientRect()), background: '#e9e9ec' }, { ...px(nav.getBoundingClientRect()), background: '#a48df0' }], { ...o, duration: 900, delay: wait, easing: MOVE }).finished.then(end, end);
    bg.animate([{ opacity: 1 }, { opacity: 0 }], { ...o, duration: 350, delay: wait + 380, easing: 'ease-out' });
    [...copy.children].forEach((n, i) => n.animate([{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 750, delay: wait + 640 + i * 90, easing: SOFT, fill: 'backwards' }));
  };
  const flip = () => { if (step) return; step = 1; el.classList.add('is-on'); at(760, open); };
  el.addEventListener('pointerdown', flip, { signal: off.signal });
  for (const n of ['keydown', 'wheel', 'touchmove', 'resize']) addEventListener(n, end, { signal: off.signal, passive: true });
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in'))); at(1900, flip); at(6000, end); // never outstays, whatever happens
})();
