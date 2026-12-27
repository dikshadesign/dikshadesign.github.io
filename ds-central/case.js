(() => {
  const icons = () => window.lucide && lucide.createIcons({ attrs: { 'aria-hidden': 'true' } });
  icons(); addEventListener('load', icons);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // tab-style pickers
  document.querySelectorAll('[role=tablist]').forEach(list => {
    const tabs = [...list.querySelectorAll('[role=tab]')];
    const show = (t, focus) => {
      tabs.forEach(b => {
        const on = b === t, p = document.getElementById(b.getAttribute('aria-controls'));
        b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; p.hidden = !on;
      });
      if (focus) t.focus();
    };
    tabs.forEach((b, i) => {
      const p = document.getElementById(b.getAttribute('aria-controls'));
      p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id);
      b.onclick = () => show(b);
      b.onkeydown = e => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length], true); }
      };
    });
    show(tabs[0]);
  });
  // entrance
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rise,.race').forEach(el => io.observe(el));
  // zoom
  const dlg = document.querySelector('.zoom'), big = dlg.querySelector('img');
  document.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => { const i = b.querySelector('img'); big.src = i.currentSrc || i.src; big.alt = i.alt; dlg.showModal(); });
  dlg.onclick = () => dlg.close();
})();
