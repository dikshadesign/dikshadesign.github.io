// Contents links travel through the page instead of jumping: a gentle start, a steady quick run, a gentle stop.
// `where` is asked again on every frame, so the landing is right even if something above changes height on the way.
(() => {
  const root = document.documentElement; let run = 0;
  const stop = () => { cancelAnimationFrame(run); run = 0; root.classList.remove('gliding'); };
  const RAMP = .3, V = 1 / (1 - RAMP); // share of the time spent speeding up, and the same again slowing down
  const ease = t => t < RAMP ? V * t * t / (2 * RAMP) : t > 1 - RAMP ? 1 - V * (1 - t) ** 2 / (2 * RAMP) : V * (t - RAMP / 2);
  window.glide = where => {
    stop();
    const go = y => scrollTo({ top: y, behavior: 'instant' }), from = scrollY, far = Math.abs(where() - from) / innerHeight;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return go(where());
    const time = Math.min(3000, 500 + far * 160); let start = 0;
    const step = now => {
      start = start || now; const t = Math.min(1, (now - start) / time);
      go(from + (where() - from) * ease(t));
      if (t < 1) run = requestAnimationFrame(step); else stop();
    };
    root.classList.add('gliding'); run = requestAnimationFrame(step);
  };
  // pictures further down are fetched as soon as someone reaches for the list, so none of them pass by empty
  const toc = document.querySelector('.toc');
  if (toc) toc.addEventListener('pointerenter', () => document.querySelectorAll('main img[loading=lazy]').forEach(i => { i.loading = 'eager'; }), { once: true });
  // the reader always wins
  for (const n of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(n, stop, { passive: true, capture: true });
})();
