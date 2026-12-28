// The five inspection steps: the section holds still and each scroll brings in the next step.
(() => {
  const box = document.querySelector('.bolt'), inner = box && box.firstElementChild;
  if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const steps = [...box.querySelectorAll('.flow li')], bar = document.querySelector('.n-app');
  const STEP = 160; // px of scrolling per step: about one flick, a couple of wheel notches
  let top = 0, pinned = false, now = -1;
  const show = n => {
    if (n === now) return; now = n;
    steps.forEach((li, i) => { li.classList.toggle('wait', i > n); li.classList.toggle('on', i === n); });
  };
  const read = () => {
    if (pinned) return show(Math.max(0, Math.min(steps.length - 1, Math.floor((top - box.getBoundingClientRect().top) / STEP))));
    // too tall to hold still: bring each step in as it is reached
    let n = 0; steps.forEach((li, i) => { if (li.getBoundingClientRect().top < innerHeight * .72) n = i; }); show(n);
  };
  const size = () => {
    const h = inner.offsetHeight, head = bar ? bar.offsetHeight : 0, room = innerHeight - head;
    pinned = h + 24 <= room && !document.documentElement.classList.contains('ph'); top = head + Math.max(12, (room - h) / 2);
    box.classList.toggle('is-pinned', pinned);
    inner.style.top = top + 'px'; box.parentElement.style.setProperty('--edge', (pinned ? Math.max(72, top - head) : 72) + 'px'); // dark fills the screen while held
    box.style.height = pinned ? h + STEP * steps.length + 'px' : '';
    read();
  };
  new ResizeObserver(size).observe(inner); addEventListener('resize', size); addEventListener('scroll', read, { passive: true });
  size();
})();
