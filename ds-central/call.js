// The automation decision: first every point that could be measured, then the two an engineer would choose.
(() => {
  const hold = document.querySelector('.call'), box = hold && hold.firstElementChild;
  if (!box) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { hold.classList.add('is-chosen'); return; }
  const FIRST = 200; // px of scrolling on the question
  const ph = document.documentElement.classList.contains('ph'); // phones: as tall as its content, held in the middle of the screen
  hold.classList.add('is-moving'); hold.dataset.answer = FIRST;
  let w = 0, vh = 0;
  const read = () => {
    const d = (ph ? parseFloat(box.style.top) - 72 : 0) - hold.getBoundingClientRect().top;
    hold.classList.toggle('is-near', d > -innerHeight * .6); hold.classList.toggle('is-chosen', d >= FIRST);
  };
  const size = () => {
    if (innerWidth === w && Math.abs(innerHeight - vh) < 120 && innerWidth < 760) return;
    w = innerWidth; vh = innerHeight;
    if (ph) { box.style.top = Math.max(12, (innerHeight - box.offsetHeight) / 2) + 'px'; hold.style.height = box.offsetHeight + 144 + FIRST + 240 + 'px'; return read(); }
    box.style.minHeight = innerHeight + 'px'; box.style.top = Math.min(0, innerHeight - box.offsetHeight) + 'px';
    hold.style.height = box.offsetHeight + FIRST + 220 + 'px'; read();
  };
  addEventListener('scroll', read, { passive: true }); addEventListener('resize', size); size();
})();
