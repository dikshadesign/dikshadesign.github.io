// The automation decision: first every point that could be measured, then the two an engineer would choose.
(() => {
  const hold = document.querySelector('.call'), box = hold && hold.firstElementChild;
  if (!box) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { hold.classList.add('is-chosen'); return; }
  const FIRST = 280; // px of scrolling on the question
  hold.classList.add('is-moving');
  let w = 0, vh = 0;
  const read = () => {
    const d = -hold.getBoundingClientRect().top;
    hold.classList.toggle('is-near', d > -innerHeight * .6); hold.classList.toggle('is-chosen', d >= FIRST);
  };
  const size = () => {
    if (innerWidth === w && Math.abs(innerHeight - vh) < 120 && innerWidth < 760) return;
    w = innerWidth; vh = innerHeight;
    box.style.minHeight = innerHeight + 'px'; box.style.top = Math.min(0, innerHeight - box.offsetHeight) + 'px';
    hold.style.height = box.offsetHeight + FIRST + Math.max(500, innerHeight * .6) + 'px'; read();
  };
  addEventListener('scroll', read, { passive: true }); addEventListener('resize', size); size();
})();
