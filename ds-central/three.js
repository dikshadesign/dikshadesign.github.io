// Three rows: an old tool beside what one user sees now. When a row is seen, the new screen opens beside the old one, once.
(() => {
  const rows = [...document.querySelectorAll('.pair')];
  rows.forEach((row, i) => {
    const tag = document.createElement('span');
    tag.className = 'pair__n';
    tag.textContent = i + 1;
    row.querySelector('.pair__was .n-card__body').prepend(tag);
  });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.closest('.pair').classList.add('on');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -30% 0px' });
  rows.forEach(row => { row.classList.add('wait'); if (innerWidth >= 960) return; // wide screens: beats.js plays them by scroll
    io.observe(row.querySelector('.pair__was')); });
})();
