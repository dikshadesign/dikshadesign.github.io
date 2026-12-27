// Part Setup: only the side panel moves, step 1 to 8. The form beside it stays as it is on purpose.
(() => {
  const fit = document.getElementById('ps-fit'), ul = document.getElementById('ps-steps');
  if (!fit || !ul || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lis = [...ul.children], glide = document.createElement('span');
  glide.className = 'ps-glide'; ul.append(glide); ul.classList.add('ps-live');
  lis.forEach(li => li.querySelector('i').insertAdjacentHTML('beforeend', '<svg class="ps-ok" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>'));
  // step 1 is saved in front of the visitor: the pointer comes over, clicks, and the button answers
  const app = fit.firstElementChild, btn = app.querySelector('.ps-btn');
  btn.innerHTML = `<span>${btn.textContent}</span><span class="ps-done"><svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>SAVED</span>`;
  btn.insertAdjacentHTML('beforeend', '<i class="ps-cur"></i>');
  const saving = [[800, 'ps-go'], [750, 'ps-press'], [170, 'ps-saved']], clear = () => saving.forEach(s => app.classList.remove(s[1]));
  let n = 0, timer = 0, k = 0;
  const show = () => {
    lis.forEach((li, i) => { li.classList.toggle('done', i < n); li.classList.toggle('is-on', i === Math.min(n, lis.length - 1)); });
    app.classList.toggle('ps-soft', n > 0);
    const li = lis[Math.min(n, lis.length - 1)];
    glide.style.height = li.offsetHeight + 'px'; glide.style.transform = `translateY(${li.offsetTop}px)`;
  };
  // the scene fades this screen in after it is already in the window: wait on step 1 until it can be seen
  const seen = () => { for (let p = fit; p && p !== document.body; p = p.parentElement) if (+getComputedStyle(p).opacity < .6) return false; return true; };
  // n = 8 means every step is ticked; it rests there, then starts again
  const next = () => {
    if (!seen()) { if (n || k) { n = k = 0; clear(); show(); } timer = setTimeout(next, 150); return; }
    if (n === 0 && k < saving.length) { timer = setTimeout(() => { if (seen()) app.classList.add(saving[k++][1]); next(); }, saving[k][0]); return; }
    timer = setTimeout(() => { if (seen()) { n = n >= lis.length ? 0 : n + 1; k = 0; clear(); show(); } next(); }, n >= lis.length ? 1800 : n === 0 ? 900 : 750);
  };
  new IntersectionObserver(([e]) => { clearTimeout(timer); n = k = 0; clear(); show(); if (e.isIntersecting) next(); }, { threshold: .3 }).observe(fit);
  document.fonts && document.fonts.ready.then(show);
  show();
})();
