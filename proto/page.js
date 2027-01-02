// The phone on the Less and Cresco pages: it plays the whole demo by itself while on screen, and becomes yours the moment you touch it.
(() => {
  const f = document.querySelector('.stage iframe'), b = document.querySelector('[data-pause]'), hint = document.querySelector('[data-hint]'), again = document.querySelector('[data-again]'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ready = false, seen = true, paused = false, taken = false;
  const send = proto => ready && f.contentWindow.postMessage({ proto }, location.origin), run = () => { if (!taken) send(seen && !paused ? 'play' : 'hold'); };
  if (calm) b.hidden = true;
  addEventListener('message', e => {
    if (e.source !== f.contentWindow || e.origin !== location.origin) return; const m = e.data?.proto;
    if (m === 'ready') ready = true; else if (m === 'taken') { taken = true; b.textContent = 'Watch it play'; hint.textContent = 'You’re using it now'; } run();
  });
  new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; run(); }, { threshold: .25 }).observe(f);
  b.onclick = () => { if (taken) { taken = paused = false; hint.textContent = 'Tap the phone to try it yourself'; send('stop'); } else paused = !paused; b.textContent = paused ? 'Play' : 'Pause'; run(); };
  again.onclick = () => { taken = true; paused = false; b.textContent = 'Watch it play'; hint.textContent = 'You’re using it now'; send('again'); };
  f.src = f.dataset.src; // after the listener, so "ready" is never missed
})();
