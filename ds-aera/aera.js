// AERA: held scenes move with the page; the lamp's light, the filter and the phone follow the reader's scrolling.
(() => {
  const $ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = $('.hero')[0];

  // scenes: each step can be given more or less scrolling room with data-w
  const pins = $('.pin').map(e => { const w = (e.dataset.w || Array(+e.dataset.steps).fill(1).join()).split(',').map(Number); return { e, w, sum: w.reduce((a, b) => a + b), says: $('.says>div', e), at: -1 }; });
  const visit = pins.find(p => p.e.id === 'visit'), frame = $('.visit iframe')[0], SCREENS = [['module'], ['find', 1], ['swap', 0, 1], ['swap', 0, 2], ['swap', 0, 3], ['fit'], ['ok']];
  let ready = false; const tell = () => { const [s, pulse, at] = SCREENS[visit.at] || SCREENS[0]; if (ready) frame.contentWindow.postMessage({ aera: s, pulse: !!pulse, at }, location.origin); };
  addEventListener('message', e => { if (e.source === frame.contentWindow && e.data?.aeraReady) { ready = true; tell(); } });
  const step = (p, i) => { if (i === p.at) return; p.at = i; p.e.dataset.step = i; p.says.forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', k !== i); }); if (p === visit) tell(); };
  // the filter change is held by the reader's own scrolling: turn, drop a little, slide out, and the same back in
  const part = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  const filter = (i, p) => {
    const [a, d, s] = i === 2 ? [part(p, .1, .55), part(p, .68, .92), 0] : i === 3 ? [1, 1, part(p, .06, .72)] : i === 4 ? [1 - part(p, .76, .96), 1 - part(p, .54, .72), 1 - part(p, .05, .54)] : [0, 0, 0], st = visit.e.style;
    visit.e.classList.toggle('open', i > 1 && i < 5); st.setProperty('--a', a.toFixed(4)); st.setProperty('--d', d.toFixed(4)); st.setProperty('--s', s.toFixed(4));
  };

  // contents: marks where the reader is, folds into marks when a picture needs the space
  const toc = $('.toc')[0], links = $('a', toc), spots = links.map(a => $(a.getAttribute('href'))[0]), dark = $('[data-dark],.ft'), foot = $('.ft')[0], back = $('.back')[0], wide = $('.ab,.three,.ba,.who,.plan,.under,.row6,.split,.hang,.sketch img,.tests,.visit .phone,.hero .fl,.runs iframe,.cuts img');
  const wall = $('.hero,.shape,.six,.visit,.split'), mid = (e, H) => { const r = e.getBoundingClientRect(); return r.top < H / 2 && r.bottom > H / 2; }, shade = () => false;
  const names = [...$('p', toc), ...links]; let last = 0, q = 0;
  const read = () => {
    q = 0; const H = innerHeight, y = scrollY;
    pins.forEach(p => { const r = p.e.getBoundingClientRect(); let t = Math.max(0, Math.min(.99999, -r.top / (r.height - H))) * p.sum, i = 0; while (t >= p.w[i]) t -= p.w[i++]; step(p, i); if (p === visit) filter(i, t / p.w[i]); });
    let c = 0; spots.forEach((s, i) => { if (s.getBoundingClientRect().top < H * .5) c = i; }); links.forEach((a, i) => i === c ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    // each name reads against what is behind it, so none vanish where white meets black; the opened card has one colour
    const open = toc.matches('.mini:is(:hover,:focus-within)'), bands = dark.map(e => e.getBoundingClientRect()); toc.dataset.theme = open && dark.some(e => mid(e, H)) ? 'dark' : 'light';
    names.map(e => { const r = e.getBoundingClientRect(), y = r.top + r.height / 2; return !open && bands.some(b => b.top < y && b.bottom > y); }).forEach((d, i) => { if (d) names[i].dataset.theme = 'dark'; else delete names[i].dataset.theme; });
    toc.classList.toggle('over', !shade(H) && wall.some(e => mid(e, H)));
    const L = innerWidth - 170; toc.classList.toggle('mini', wide.some(e => { const r = e.getBoundingClientRect(); return r.right > L && r.top < H * .72 && r.bottom > H * .28; })); toc.classList.toggle('off', foot.getBoundingClientRect().top < H * .7);
    if (Math.abs(y - last) > 6) { back.classList.toggle('away', y > last && y > 120); last = y; }
  };
  const ask = () => { q = q || requestAnimationFrame(read); }; addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ['pointerenter', 'pointerleave', 'focusin', 'focusout'].forEach(n => toc.addEventListener(n, ask)); read();
  // a link lands on the step of a scene that shows what the link is named after
  const spot = s => { const b = s.getBoundingClientRect(), p = pins.find(p => p.e === s), k = +s.dataset.land; return scrollY + b.top + (p && s.dataset.land ? (b.height - innerHeight) * (p.w.slice(0, k).reduce((a, c) => a + c, 0) + p.w[k] * (+s.dataset.landAt || .5)) / p.sum : 0); };
  toc.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const s = spots[links.indexOf(a)]; glide(() => spot(s)); history.replaceState(null, '', a.hash); if (e.detail) a.blur(); });
})();

/* everything that changes is a function of how far the page has been scrolled: nothing runs on a clock */
(() => {
  const $ = (s, r = document) => [...r.querySelectorAll(s)], q = s => document.querySelector(s), cl = v => Math.max(0, Math.min(1, v)), part = (p, a, b) => cl((p - a) / (b - a));
  const pins = $('.pin').map(e => { const w = (e.dataset.w || Array(+e.dataset.steps).fill(1).join()).split(',').map(Number); return { e, w, sum: w.reduce((a, b) => a + b), says: $('.says>div', e) }; });
  const show = (els, v) => els.forEach(e => { e.style.opacity = v.toFixed(3); });
  // the room: where the floor purifier stands at each step, read once from the drawing
  const room = q('#problem'), unit = room && room.querySelector('.unit');
  const at = unit ? [0, 1, 2, 3, 4].map(i => (getComputedStyle(unit).getPropertyValue('--p' + i).match(/-?[\d.]+/g) || [0, 0, 1]).map(Number)) : [];
  const scene = (p, i, f) => {
    const k = i ? part(f, 0, .4) : 1, w = n => n === i ? k : n === i - 1 ? 1 - k : 0, set = s => $(s, p.e);
    if (p.e === room && unit) {
      const a = at[Math.max(0, i - 1)], b = at[i], v = a.map((x, j) => x + (b[j] - x) * k);
      unit.style.transform = `translate(${v[0]}px,${v[1]}px) scale(${v[2]})`; unit.style.opacity = 1 - w(4);
      show(set('.marks'), w(1)); show(set('.ajar'), w(2)); show(set('.shut'), 1 - w(2)); show(set('.small'), w(3)); show(set('.cable-end'), w(3)); show(set('.big'), w(4));
      set('.cable').forEach(c => { c.style.opacity = w(3) ? 1 : 0; c.style.strokeDashoffset = 1 - w(3); });
      set('.hangs').forEach(h => { h.style.opacity = w(4); h.style.transform = `translateY(${-24 * (1 - w(4))}px)`; });
    }
    if (p.e.id === 'visit') show(set('.under .lit'), Math.max(w(1), w(6)));
  };
  const head = q('.hero'), shape = q('#impact'), door = q('#impact .stick'), glow = q('#impact .lit'), parts = q('.parts'), labels = $('.parts li'), holds = $('.hold');
  let wait = 0;
  const read = () => {
    wait = 0; const H = innerHeight;
    head.style.top = Math.min(0, H - head.offsetHeight) + 'px';
    pins.forEach(p => {
      const r = p.e.getBoundingClientRect(), t = Math.max(0, Math.min(.99999, -r.top / (r.height - H))) * p.sum;
      let i = 0, rest = t; while (rest >= p.w[i]) rest -= p.w[i++]; const f = rest / p.w[i];
      p.says.forEach((s, n) => { const o = n !== i ? 0 : Math.min(n ? part(f, 0, .18) : 1, n < p.says.length - 1 ? 1 - part(f, .84, 1) : 1); s.style.opacity = o; s.style.visibility = o > .01 ? 'visible' : 'hidden'; s.style.translate = `0 ${(1 - o) * 16}px`; });
      scene(p, i, f);
    });
    // the next section opens through a soft square, the shape of the filter
    const b = cl(1 - shape.getBoundingClientRect().top / H), k = (1 - b) * (1 - b);
    glow.style.opacity = part(b, .55, .95).toFixed(3); // and its light comes on as it arrives
    door.style.clipPath = k > .0005 ? `inset(${k * 34}% ${k * 38}% round ${k * 26}vmin)` : '';
    const n = parts ? cl((H * .85 - parts.getBoundingClientRect().top) / (H * .65)) : 0;
    labels.forEach((l, i) => { const o = part(n, i * .16, i * .16 + .4); l.style.opacity = o; l.style.translate = `0 ${(1 - o) * 12}px`; });
    holds.forEach(h => {
      const r = h.getBoundingClientRect(), v = part(-r.top / (r.height - H), .25, .7), card = h.querySelector('.swap');
      card.style.setProperty('--v', v.toFixed(4)); card.dataset.on = v > .5 ? 1 : 0;
    });
  };
  const ask = () => { wait = wait || requestAnimationFrame(read); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', ask); read();
})();

/* the three app demos: each plays while most of it is on screen, starts again when it ends, and stops when it leaves */
(() => {
  const all = [...document.querySelectorAll('.runs iframe')].map(f => ({ f, seen: false, up: false }));
  if (!all.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const say = (d, m) => d.up && d.f.contentWindow.postMessage({ proto: m }, location.origin);
  addEventListener('message', e => { const d = all.find(d => d.f.contentWindow === e.source); if (!d || e.origin !== location.origin) return; const m = e.data && e.data.proto; if (m === 'ready') d.up = true; if (m && d.seen) say(d, 'play'); });
  const io = new IntersectionObserver(es => es.forEach(e => { const d = all.find(d => d.f === e.target); d.seen = e.intersectionRatio >= .45; if (!d.seen) say(d, 'stop'); else say(d, 'play'); }), { threshold: [0, .45] });
  all.forEach(d => io.observe(d.f));
})();
