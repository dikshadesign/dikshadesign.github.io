// "Before and now" is told by the scroll: a scene holds still, the problem shows first, the next scroll brings the answer.
// A scene that is too tall for the screen does not hold; it plays once when it is reached.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const bar = document.querySelector('.n-app');
  const scene = (el, { at, hold, show, seen = .55, fit }) => {
    const box = document.createElement('div');
    box.className = 'beat'; el.before(box); box.append(el);
    let top = 0, held = false, now = -1;
    const set = n => { if (n !== now) show(now = n, held); };
    const read = () => {
      const y = box.getBoundingClientRect().top;
      if (held) return set(at.filter(a => top - y >= a).length);
      if (y < innerHeight * seen) set(at.length); else if (now < 0) set(0);
    };
    const size = () => {
      const head = bar ? bar.offsetHeight : 0, room = innerHeight - head;
      if (fit) fit(room);
      const h = el.offsetHeight;
      held = h + 16 <= room; top = head + (room - h) / 2;
      box.classList.toggle('is-held', held);
      el.style.top = top + 'px'; box.style.height = held ? h + hold + 'px' : '';
      now = -1; read();
    };
    new ResizeObserver(size).observe(el); addEventListener('resize', size); addEventListener('scroll', read, { passive: true });
    // keyboard users never land on something hidden
    el.addEventListener('focusin', () => show(at.length, held));
    size();
  };

  // every setting in one pile -> sorted into what belongs to the machine and what belongs to the part
  const sort = document.querySelector('.sort'), split = sort && sort.querySelector('.x-split');
  if (!split) return;
  const chips = [...split.querySelectorAll('.x-chips span')];
  const lay = () => {
    const at = c => { let x = 0, y = 0, e = c; while (e && e !== split) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x, y]; };
    const gap = 10, wide = split.clientWidth - 40, rows = [[]]; let w = 0;
    [3, 0, 2, 1, 4].forEach(i => { const c = chips[i]; if (w + c.offsetWidth > Math.min(wide, 380)) { rows.push([]); w = 0; } rows.at(-1).push(c); w += c.offsetWidth + gap; });
    let y = (split.clientHeight - rows.length * 42 + gap) / 2 + 16;
    rows.forEach(r => {
      let x = (split.clientWidth - r.reduce((a, c) => a + c.offsetWidth + gap, -gap)) / 2;
      r.forEach(c => { const [cx, cy] = at(c); c.style.setProperty('--dx', x - cx + 'px'); c.style.setProperty('--dy', y - cy + 'px'); x += c.offsetWidth + gap; });
      y += 42;
    });
    chips.forEach((c, i) => c.style.setProperty('--r', [-5, 4, 3, -3, 5][i] + 'deg'));
  };
  scene(sort, { at: [200], hold: 520, seen: .3, show: n => { lay(); sort.classList.toggle('mixed', n === 0); } });
})();
