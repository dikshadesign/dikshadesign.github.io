// Nordic Visitor: the visit record fills in as the reader scrolls through its five stages.
(() => {
  const root = document.documentElement, $ = (s, p = document) => [...p.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still) root.classList.add('vz-anim');

  const hold = (v, a, b) => Math.min(b, Math.max(a, v));
  // her car follows the reading: one fifth of the road per stage
  const stops = $('.vz-st'), strip = $('.vz-strip li'), track = document.querySelector('.vz-track');
  let aim = 0, at0 = -1, rolling = false;
  const glide = () => { at0 += Math.max(-.0032, Math.min(.0032, (aim - at0) * .06)); if (Math.abs(aim - at0) < .0005) at0 = aim; track.style.setProperty('--p', at0); if (at0 !== aim) requestAnimationFrame(glide); else rolling = false; };
  const update = () => {
    const line = innerHeight * .6, rs = stops.map(e => e.getBoundingClientRect());
    // a stage is also done once the next one has slid over it
    const at = rs.reduce((n, r, i) => n + hold(Math.max((line - r.top) / r.height, rs[i + 1] ? 1 - (rs[i + 1].top - line) / (innerHeight * .4) : 0), 0, 1), 0);
    aim = at / stops.length; if (still || at0 < 0) { at0 = aim; track.style.setProperty('--p', at0); } else if (!rolling) { rolling = true; requestAnimationFrame(glide); }
    const now = Math.min(strip.length - 1, Math.floor(at)); strip.forEach((e, i) => { e.classList.toggle('on', i <= now); e.classList.toggle('now', i === now); });
  };

  // the back button never sits on top of what is being read
  const back = document.querySelector('.vz-back'); let lastY = scrollY;
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - lastY) < 6) return; back.classList.toggle('away', y > lastY && y > 120); lastY = y; }, { passive: true });

  // runs once when a diagram is properly on screen
  // a chapter still hidden behind the last one waits until it has arrived
  const seen = (el, fn, threshold = .5) => new IntersectionObserver((es, o) => { if (!es.some(e => e.isIntersecting)) return; o.disconnect(); const c = el.closest('.vz-ch.wait'); c ? c.addEventListener('arrive', fn, { once: true }) : fn(); }, { threshold }).observe(el);

  // the sections that matter most stand still for a while before the page moves on; one taller than the window waits once its end is in view
  const roomyWin = matchMedia('(min-width: 900px)');
  if (!still) $('#screen,#impact,.vz-eight,#why,#shift,#wrong,.vz-reflect').forEach(sec => { const w = sec.querySelector('.vz-wrap'); sec.classList.add('vz-hold'); new ResizeObserver(() => sec.style.setProperty('--h', w.offsetHeight + 'px')).observe(w); });

  // the problem and the reflection fill in word by word as they are read
  const fills = $('.vz-fill').map(e => ({ e, words: $('span', e), held: e.closest('.vz-hold') }));
  const read = () => fills.forEach(({ e, words, held }) => {
    const H = innerHeight; let t = (H * .85 - e.getBoundingClientRect().top) / (H * .45);
    // a held sentence finishes about two thirds into its pause, so the last words can be read before it moves on
    if (held && roomyWin.matches) { const b = held.getBoundingClientRect(), s = getComputedStyle(held), start = H * .6, stop = (H - e.offsetHeight) / 2 - parseFloat(s.paddingTop) - H * .5; t = (start - b.top) / (start - stop); }
    words.forEach((w, i) => w.classList.toggle('lit', t > i / words.length));
  });
  if (!still) { addEventListener('scroll', read, { passive: true }); addEventListener('resize', read); read(); }

  // once the impact card is in view its marks draw; each stage of the visit brings its own screen up into its panel
  if (!still) {
    const imp = document.querySelector('.vz-imp'); seen(imp, () => setTimeout(() => imp.classList.add('draw'), 250), .7);
    $('.vz-st:not(.vz-drawer)').forEach(e => $('.vz-st-head,.dm', e).forEach(part => seen(part, () => e.classList.add('in'), .1)));
  }

  // night: her car pulls out once, the laptop stays
  const lot = document.getElementById('night'), lotArt = lot.querySelector('svg'), lotWide = lotArt.getAttribute('viewBox'), small = matchMedia('(max-width: 899px)');
  const lotCrop = () => lotArt.setAttribute('viewBox', small.matches ? lotArt.dataset.phone : lotWide);
  lotCrop(); small.addEventListener('change', lotCrop);
  if (!still) seen(lot, () => lot.classList.add('go'), .5);

  // the drive: scroll position is the only clock; the car and the record follow it
  const drive = document.getElementById('drive'), D = s => drive.querySelector(s), roomy = matchMedia('(min-height: 560px)');
  const world = D('.d-world'), near = D('.d-near'), roadBed = D('.d-road'), car = D('.d-carpos'), arm = D('.d-arm'), beats = $('.d-beat', drive), wheels = $('.d-wh', drive);
  const ramp = (p, a, b) => { const t = Math.min(1, Math.max(0, (p - a) / (b - a))); return t * t * (3 - 2 * t); };
  let tall = 700, wide = 1204, now = 0, goal = 0, ticking = false, entry = still ? 0 : 1;
  // on wide screens the page can't scroll past the drive until the car is through the gate; Contents links and the back button still can. A phone is never held
  const page = drive.closest('main'); let limit = 0, pass = false;
  const gate = () => { const inside = scrollY <= limit - innerHeight + 2; root.classList.toggle('vz-driving', !small.matches && !pass && !drive.classList.contains('d-still') && inside && (now < .578 || entry > .02)); };
  const letGo = () => { pass = true; gate(); setTimeout(() => { pass = false; gate(); }, 2500); };
  const paint = p => {
    const phone = wide < 700, k = phone ? .86 : 1.32, stop = 1096 - 170 * k - 24;
    const at = ramp(p, .02, .24) * stop + ramp(p, .44, .8) * (2700 - stop), 
      // the car eases back on screen at the gate, so the barrier and the sign stay in view
      spot = wide * (phone ? .5 - .12 * ramp(p, .06, .24) + .12 * ramp(p, .5, .66) : .6 - .25 * ramp(p, .06, .24) + .15 * ramp(p, .5, .7)), x = spot - entry * wide;
    near.setAttribute('transform', `translate(${spot - at} 0)`); car.setAttribute('transform', `translate(${x} 550) scale(${k})`);
    wheels.forEach(w => w.setAttribute('transform', `rotate(${(at - entry * wide) / (25 * k) * 57.3})`));
    arm.style.rotate = ramp(p, .37, .44) * 76 + 'deg'; D('.d-sig').classList.toggle('go', p > .37);
    D('.d-tab').classList.toggle('on', p > .2); D('.d-tab').classList.toggle('ok', p > .37);
    const b = p < .14 ? 0 : 1;
    beats.forEach((e, i) => e.classList.toggle('on', i === b)); gate();
  };
  // the drive ends as the car passes the barrier, so the product screen comes next
  const where = () => .58 * Math.min(1, Math.max(0, scrollY / (limit - innerHeight)));
  const size = () => {
    const calm = still || !roomy.matches; drive.classList.toggle('d-still', calm);
    const box = world.getBoundingClientRect();
    tall = calm ? 300 : small.matches ? 860 : 700; wide = tall * box.width / box.height;
    world.setAttribute('viewBox', `0 ${calm ? 320 : 700 - tall} ${wide} ${tall}`); roadBed.setAttribute('width', wide + 40);
    drive.style.setProperty('--strip', 152 / tall * 100 + '%');
    limit = drive.getBoundingClientRect().bottom - page.getBoundingClientRect().top; page.style.setProperty('--drive', limit + 'px'); limit += page.offsetTop;
    if (calm) { entry = 0; paint(.4); } else { now = goal = where(); paint(now); }
  };
  // a short ease behind the scroll wheel, so the car rolls instead of jumping
  // it also has a top speed, so a quick flick of the wheel never throws it across the screen
  let before = 0;
  const roll = t => { const dt = Math.min(50, t - before) || 16; before = t; const most = (small.matches ? .0009 : .00014) * dt; now += Math.max(-most, Math.min(most, (goal - now) * .06)); if (Math.abs(goal - now) < .0004) now = goal; paint(now); if (now !== goal) requestAnimationFrame(roll); else ticking = false; };
  addEventListener('scroll', () => { if (drive.classList.contains('d-still')) return; goal = where(); if (!ticking && goal !== now) { ticking = true; before = performance.now(); requestAnimationFrame(roll); } }, { passive: true });
  if (location.hash || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') letGo();
  document.addEventListener('click', e => { if (e.target.closest('.toc a')) letGo(); }, true);
  document.addEventListener('focusin', e => { if (!drive.contains(e.target) && e.target.closest('main,.ft')) letGo(); });
  addEventListener('scroll', gate, { passive: true }); addEventListener('resize', size); size();
  // the road is empty until the headings have appeared; then the car drives in, or sooner if the reader scrolls
  if (entry) {
    let t0, begun = false;
    const enter = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 4200); entry = (1 - k) ** 2; paint(now); if (k < 1) requestAnimationFrame(enter); };
    const begin = () => { if (begun) return; begun = true; requestAnimationFrame(enter); };
    setTimeout(begin, now > 0 ? 0 : 2300); addEventListener('scroll', begin, { once: true, passive: true });
  }

  // why it matters: the three gaps in the register are circled
  if (!still) seen(document.querySelector('.vz-book'), () => document.querySelector('.vz-reason-grid').classList.add('in'), .4);

  // follow the visit: the same day twice, first kept by the guard, then by the visit
  if (!still) $('.vz-keep').forEach((k, i) => seen(k.querySelector('.vz-day'), () => setTimeout(() => k.classList.add('play'), innerWidth < 900 ? 0 : i * 600)));

  // the green tick, then what it was hiding, then the fix
  if (!still) seen(document.querySelector('.vz-ba'), () => document.querySelector('.vz-ba').classList.add('in'), .3);

  // options: three equals appear, then the chosen one is marked
  if (!still) $('.vz-opt').forEach(o => seen(o, () => o.classList.add('in'), .35));

  if (!still) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $('.vz-rise').forEach(e => io.observe(e));
  }
  addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
})();
