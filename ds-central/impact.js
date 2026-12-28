// Impact card: slides up from the bottom once scrolled to, then holds still for a moment before the page moves on.
(() => {
  const card = document.querySelector('.lift'), bar = document.querySelector('.n-app');
  if (!card || document.documentElement.classList.contains('ph') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const spot = document.createElement('div'); spot.className = 'hold';
  card.before(spot); spot.append(card);
  const size = () => {
    const h = card.offsetHeight, head = bar ? bar.offsetHeight : 0;
    // centred if it fits; if taller than the screen, hold once its end has been reached
    card.style.top = Math.min(head + (innerHeight - head - h) / 2, innerHeight - h - 16) + 'px';
    spot.style.height = h + Math.max(600, innerHeight * .75) + 'px'; // how long the card stays put: about seven wheel notches
  };
  new ResizeObserver(size).observe(card); addEventListener('resize', size); size();
  card.classList.add('below');
  const read = () => {
    if (spot.getBoundingClientRect().top > innerHeight * .94) return;
    card.classList.remove('below'); removeEventListener('scroll', read); removeEventListener('resize', read);
  };
  addEventListener('scroll', read, { passive: true }); addEventListener('resize', read);
  read();
})();
