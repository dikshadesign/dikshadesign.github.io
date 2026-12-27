// The one transition on this page: everything on the map fades except its last line, which settles at the bottom as the road.
(() => {
  const $ = s => document.querySelector(s), chs = [...document.querySelectorAll('.vz-ch')], ways = $('#ways'), map = $('.vz-map'), gate = map.querySelector('.gt'), lane = $('.vz-lane2'), car = lane.querySelector('.vz-track svg');
  const from = $('#ch-arrivals'), to = $('#ch-visit'), wide = matchMedia('(min-width: 900px)'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const part = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a))), soft = t => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
  // where each chapter would be if nothing were held in place
  window.vzTops = () => { let y = chs[0].parentElement.offsetTop - scrollY; return chs.map(c => { const t = y + (parseFloat(getComputedStyle(c).marginTop) || 0); y = t + c.offsetHeight; return t; }); };
  const line = from.appendChild(Object.assign(document.createElement('div'), { className: 'vz-line' })); line.setAttribute('aria-hidden', 'true');

  let on = false, spot;
  const arrive = () => { if (to.classList.contains('wait')) { to.classList.remove('wait'); to.dispatchEvent(new Event('arrive')); } };
  const draw = () => {
    if (!on) return;
    const H = innerHeight, W = from.clientWidth, top = vzTops()[chs.indexOf(to)], p = part(H - top, 0, H), go = p > 0 && p < 1;
    // it stays a thin line: first it stretches across, then it sinks, and only at the bottom does it widen into the road
    const across = soft(part(p, .12, .28)), down = soft(part(p, .15, .34)), broad = soft(part(p, .3, .41)), h = mix(spot.h, 72, broad), floor = Math.max(H, from.offsetHeight) - h;
    line.style.visibility = p > 0 ? 'visible' : '';
    line.style.transform = `translate(${mix(spot.x, 0, across)}px,${mix(spot.y, floor, down)}px) scale(${mix(spot.w / W, 1, across)},${h / 72})`;
    ways.style.setProperty('--fade', 1 - part(p, .02, .15));
    to.style.transform = go ? `translateY(${-top}px)` : ''; to.style.opacity = p < 1 ? part(p, .36, .5) : ''; to.style.visibility = go && p < .36 ? 'hidden' : '';
    lane.style.transform = go ? `translateY(${Math.min(top, H - 72)}px)` : '';
    // the car comes in from the left once there is a road to drive on
    const c = soft(part(p, .46, .96)); car.style.transform = go ? `translateX(${(c - 1) * (spot.edge + 120)}px)` : '';
    if (p > .38) arrive();
  };
  const measure = () => {
    on = !calm && wide.matches; document.documentElement.classList.toggle('vz-road', on); from.style.setProperty('--ch', from.offsetHeight + 'px');
    [to, lane, car, line].forEach(e => { e.style.transform = e.style.opacity = e.style.visibility = ''; });
    if (!on) { ways.style.removeProperty('--fade'); arrive(); return; }
    const m = map.getBoundingClientRect(), g = gate.getBoundingClientRect(), c = from.getBoundingClientRect(), k = m.width / 1052;
    spot = { x: g.right - c.left, y: m.top - c.top + 148 * k, w: m.left + 1036 * k - g.right, h: 4 * k, edge: m.left }; draw();
  };
  if (!calm && wide.matches) to.classList.add('wait');
  let q = 0; addEventListener('scroll', () => { q = q || requestAnimationFrame(() => { q = 0; draw(); }); }, { passive: true });
  addEventListener('resize', measure); new ResizeObserver(measure).observe(chs[0].parentElement); document.fonts.ready.then(measure);
})();
