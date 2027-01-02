// Impact card: slides up from the bottom once scrolled to.
(() => {
  const card = document.querySelector('.lift');
  if (!card || document.documentElement.classList.contains('ph') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const spot = document.createElement('div'); spot.className = 'hold';
  card.before(spot); spot.append(card);
  card.classList.add('below');
  const read = () => {
    if (spot.getBoundingClientRect().top > innerHeight * .94) return;
    card.classList.remove('below'); removeEventListener('scroll', read); removeEventListener('resize', read);
  };
  addEventListener('scroll', read, { passive: true }); addEventListener('resize', read);
  read();
})();
