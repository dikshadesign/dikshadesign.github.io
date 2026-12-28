// Three problems, each told with its own real pieces. The stage holds still; the scroll moves the story from question to answer.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const bar = document.querySelector('.n-app');
  const ph = document.documentElement.classList.contains('ph'); // phones read top to bottom; only what needs the scroll to make sense holds still
  const put = (e, x, y, r = 0, s = 1, o = 1) => { e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`; e.style.opacity = o; };
  const wob = i => ((i * 7919) % 13) / 6.5 - 1; // same small scatter every time

  // fill the space above and below the question, row by row
  const crowd = (bits, W, H, ask, gap) => {
    const top = ask.offsetTop, low = top + ask.offsetHeight, rowH = Math.max(...bits.map(b => b.offsetHeight)) + gap;
    const lines = Math.max(1, Math.floor((top - 12) / rowH)), under = Math.max(1, Math.floor((H - low - 12) / rowH));
    const all = bits.reduce((a, b) => a + b.offsetWidth + gap, 0), wide = Math.min(W, Math.max(all / 4 * 1.2, W * .5)); // at least two rows on each side of the question
    const rows = []; let row = [], w = 0;
    bits.forEach(b => { if (row.length && w + b.offsetWidth + gap > wide) { rows.push(row); row = []; w = 0; } row.push(b); w += b.offsetWidth + gap; });
    if (row.length) rows.push(row);
    const up = Math.min(lines, Math.max(1, Math.floor(rows.length / 2))), spots = [];
    rows.forEach((r, k) => {
      const above = k < up, n = above ? k : k - up, count = above ? up : Math.min(under, rows.length - up);
      const free = (W - r.reduce((a, b) => a + b.offsetWidth, 0)) / r.length, room = above ? top : H - low;
      const y = (above ? 0 : low) + (room - count * rowH) / 2 + n * rowH + gap / 2; let x = free / 2;
      r.forEach(b => { const i = bits.indexOf(b); spots[i] = { x: x + wob(i) * Math.min(free / 2.4, 26), y: y + wob(i + 5) * gap * .35, r: wob(i + 2) * 3.5, o: n < count ? 1 : 0 }; x += b.offsetWidth + free; });
    });
    return spots;
  };

  // the reader's own scroll drags the panel: down for one part, further for the next, all the way back for the third
  const hunter = (long, need) => {
    const inner = long.firstElementChild, ease = k => k * k * (3 - 2 * k), el = 'ABC'.split('').map(c => inner.querySelector(`[data-n="${c}"]`));
    return p => {
      const view = long.clientHeight, max = inner.offsetHeight - view;
      const stop = [0, ...el.map(e => Math.max(0, Math.min(max, e.offsetTop + e.offsetHeight / 2 - view / 2)))];
      const from = [.02, .36, .68], to = [.26, .58, .92], i = p < from[1] ? 0 : p < from[2] ? 1 : 2, k = Math.max(0, Math.min(1, (p - from[i]) / (to[i] - from[i])));
      const y = stop[i] + (stop[i + 1] - stop[i]) * ease(k);
      inner.style.transform = `translateY(${-y}px)`;
      long.style.setProperty('--b', y / max);
      // the instruction passing through the middle is the one being read
      const eye = y + view * (y > max - 4 ? .72 : .45); inner.querySelectorAll('p').forEach(q => q.classList.toggle('read', Math.abs(q.offsetTop + q.offsetHeight / 2 - eye) < view * .24));
      el.forEach((e, n) => e.classList.toggle('hit', n === i && k > .97));
      need.firstElementChild.textContent = 'Part ' + 'ABC'[i]; need.lastElementChild.textContent = el[i].textContent; need.classList.toggle('found', k > .97);
    };
  };

  // phones: question, its picture, what it cost, then the answer, one under the other
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('here', 'on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px', threshold: .15 });
  const flow = sc => {
    const st = sc.firstElementChild, asks = [...st.querySelectorAll('.ask')], long = st.querySelector('.long'), fail = st.querySelector('.tiles img');
    sc.classList.add('is-flow');
    if (fail) { fail.className = 'fail step'; asks[1].after(fail); io.observe(fail); }
    st.querySelectorAll('.col').forEach((c, k) => { c.style.setProperty('--k', k); io.observe(c); });
    st.querySelectorAll('.steps li').forEach((li, k) => {
      const box = document.createElement('span'); box.className = 'tools';
      box.append(...st.querySelectorAll(`.bit[data-s="${k + 1}"]`)); if (box.childElementCount) li.append(box);
      li.classList.add('step'); io.observe(li);
    });
    if (!long) return;
    const HUNT = 600, hold = document.createElement('div'), box = document.createElement('div'), hunt = hunter(long, st.querySelector('.need'));
    hold.className = 'hunt'; box.className = 'hunt__in'; asks[1].before(hold); hold.append(box); box.append(asks[1], long); long.classList.add('on');
    hold.style.setProperty('--hunt', HUNT + 'px');
    const read = () => { const y = hold.getBoundingClientRect(); if (y.top < innerHeight && y.bottom > 0) hunt(Math.max(0, Math.min(1, -y.top / HUNT))); };
    addEventListener('scroll', read, { passive: true }); addEventListener('resize', read); hunt(0);
  };

  document.querySelectorAll('.pb').forEach(sc => {
    if (ph) return flow(sc);
    const st = sc.firstElementChild, asks = [...st.querySelectorAll('.ask')], ans = st.querySelector('.ans'), panel = ans.firstElementChild, demo = panel.querySelector('.rl-op');
    const bits = [...st.querySelectorAll('.bit')], cols = [...st.querySelectorAll('.col')], steps = [...st.querySelectorAll('.steps li')], tiles = [...st.querySelectorAll('.tiles img')], long = st.querySelector('.long');
    const olds = [...st.querySelectorAll('.old')], LAST = tiles.length ? 2 : 3; // screen -> pieces -> (rebuilt or sorted) -> answer
    const HUNT = 600; // px of page scroll spent hunting through the long panel
    const AT = long ? [-innerHeight * .62, 260, 260 + HUNT, 520 + HUNT] : [-innerHeight * .62, 260, 520, 780].slice(0, LAST + 1), HOLD = AT[LAST] + Math.max(650, innerHeight * .8); // the solution stays put for a few scrolls
    let shot = { x: 0, y: 0, w: 0, h: 0 };
    let W = 0, H = 0, now = -2, spots = [];
    sc.classList.add('is-live'); sc.dataset.answer = AT[LAST]; // where the solution appears, for links that go straight to it

    const scene = {
      crowd: n => bits.forEach((b, i) => {
        const p = spots[i]; b.style.transitionDelay = n === 1 ? i * 16 + 'ms' : i * 6 + 'ms';
        if (n < 1) { // still inside the old screen
          b.style.transitionDelay = '0ms'; const s = steps.length ? .14 : .9;
          put(b, shot.x + shot.w * (.03 + s * ((i * 37) % 100) / 100) - b.offsetWidth * .2, shot.y + shot.h * (.1 + .75 * ((i * 61) % 100) / 100), 0, .45, 0);
        } else if (n === 1) put(b, p.x, p.y, p.r, 1, p.o);
        else put(b, p.x + (p.x + b.offsetWidth / 2 - W / 2) * .35, p.y + (p.y < H / 2 ? -90 : 90), p.r * 3, .9, 0);
      }),
      // the tools wait inside the long panel until they are sorted
      wait: () => { const r = long, x = r.offsetLeft, y = r.offsetTop; bits.forEach((b, i) => { b.style.transitionDelay = '0ms'; put(b, x + r.offsetWidth * (i % 2 ? .52 : .12), y + r.offsetHeight * (.1 + i * .08), 0, .9, 0); }); },
      cols: n => cols.forEach((c, k) => { c.classList.toggle('on', n === 2); c.style.setProperty('--k', k); }),
      sort: n => {
        const narrow = W < 960, a = asks[2], y0 = a.offsetTop + a.offsetHeight + (narrow ? 20 : 36), cw = W / 5; let tall = 0;
        steps.forEach(li => { li.style.width = (narrow ? W : cw - 12) + 'px'; tall = Math.max(tall, li.offsetHeight); });
        let y = y0;
        steps.forEach((li, k) => {
          const own = bits.filter(b => +b.dataset.s === k + 1);
          li.style.width = (narrow ? W : cw - 12) + 'px';
          put(li, narrow ? 0 : k * cw + 6, narrow ? y : y0, 0, 1, n === 2 ? 1 : 0); li.style.transitionDelay = n === 2 ? k * 70 + 'ms' : '0ms';
          if (n !== 2) return;
          let x = narrow ? 34 : 0, yy = (narrow ? y + li.offsetHeight : y0 + tall) + 8; const max = narrow ? W : cw - 12, left = narrow ? 0 : k * cw + 6;
          own.forEach((b, i) => {
            if (x + b.offsetWidth > max && x > (narrow ? 34 : 0)) { x = narrow ? 34 : 0; yy += b.offsetHeight + 8; }
            b.style.transitionDelay = 120 + bits.indexOf(b) * 35 + 'ms'; put(b, left + x, yy, 0, 1, 1); x += b.offsetWidth + 8;
          });
          y = own.length ? yy + 50 : y + li.offsetHeight + 12;
        });
        if (n === 3) bits.forEach((b, i) => { b.style.transitionDelay = i * 12 + 'ms'; put(b, W / 2 - b.offsetWidth / 2, H * .6, 0, .3, 0); });
      },
      // the six stations lie exactly on the old screen, then the failed one steps out of it
      tiles: n => {
        const k = shot.w / 1592, w = 521 * k, h = 245 * k, a = asks[1], yb = a.offsetTop + a.offsetHeight + 32, big = Math.min(420, W, (H - yb - 24) * 521 / 245);
        tiles.forEach((t, i) => {
          t.style.width = w + 'px'; t.style.height = h + 'px';
          const x = shot.x + [7, 536, 1064][i % 3] * k, y = shot.y + [160, 476][Math.floor(i / 3)] * k;
          if (n === 1 && !i) put(t, (W - w) / 2, yb + (big / w - 1) * h / 2, 0, big / w, 1);
          else if (n > 1 && !i) put(t, (W - w) / 2, H / 2, 0, .5, 0);
          else put(t, x, y, 0, 1, n === 0 && !i ? 1 : 0);
        });
      },
      olds: n => olds.forEach((o, i) => o.classList.toggle('on', n === (i ? 2 : 0)))
    };
    const show = n => {
      if (n === now) return; now = n;
      asks.forEach(a => { a.classList.toggle('on', a.dataset.b.split(' ').includes(String(n))); a.classList.toggle('up', n < 1 && cols.length > 0); }); scene.olds(n);
      ans.classList.toggle('on', n >= LAST);
      if (cols.length) { scene.crowd(n); scene.cols(n); }
      if (steps.length) { if (n < 2) scene.wait(); scene.sort(n); }
      if (tiles.length) scene.tiles(n);
      if (long) long.classList.toggle('on', n === 1);
    };
    const hunt = long && hunter(long, st.querySelector('.need'));
    const read = () => {
      const y = sc.getBoundingClientRect().top, head = bar ? bar.offsetHeight : 0, d = head - y;
      if (long) hunt(Math.max(0, Math.min(1, (d - AT[1]) / HUNT)));
      show(AT.filter(a => d >= a).length - 1);
    };
    const size = () => {
      const head = bar ? bar.offsetHeight : 0, w = sc.clientWidth;
      W = w; H = Math.max(480, innerHeight - head);
      st.style.top = head + 'px'; st.style.height = H + 'px'; sc.style.height = H + HOLD + 'px';
      // the new screen: as large as the window allows
      const wide = W >= 760, A = Math.min(ans.clientWidth - (wide ? 56 : 20), 1100), room = H - 60;
      panel.classList.toggle('tight', wide && H < 880);
      panel.style.width = A + 'px';
      for (let i = 0; i < 3; i++) { const d = demo.offsetHeight, text = panel.offsetHeight - d; if (d + text > room) panel.style.width = Math.floor(panel.offsetWidth * Math.max(.4, (room - text) / d)) + 'px'; }
      // question and its picture sit together in the middle of the stage
      const mid = (a, h) => { const y = Math.max(20, (H - a.offsetHeight - 32 - h) / 2); a.style.top = y + 'px'; return y + a.offsetHeight + 32; };
      // the old screen, as large as fits under its question
      const a0 = asks[0], o = olds[0], R = o.getAttribute('width') / o.getAttribute('height');
      const w0 = Math.min(W, 740, (H - a0.offsetHeight - 80) * R), h0 = w0 / R, y0 = mid(a0, h0);
      shot = { x: (W - w0) / 2, y: y0, w: w0, h: h0 };
      Object.assign(o.style, { left: shot.x + 'px', top: y0 + 'px', width: w0 + 'px', height: h0 + 'px' });
      if (cols.length) { const up = a0.offsetTop, c = (H - a0.offsetHeight) / 2; a0.style.top = c + 'px'; a0.style.setProperty('--up', up - c + 'px'); }
      else if (tiles.length) mid(asks[1], Math.min(198, W * 245 / 521));
      if (cols.length) { // pipeline: its old screen beside (or above) the blocks it made people rebuild
        const box = cols[0].parentElement, p = olds[1], r = p.getAttribute('width') / p.getAttribute('height'), side = W >= 960;
        const wp = side ? W * .47 : Math.min(W, (H - asks[1].offsetHeight - box.offsetHeight - 110) * r), hp = wp / r, hb = box.offsetHeight, y = mid(asks[1], side ? Math.max(hp, hb) : hp + 24 + hb);
        Object.assign(p.style, { left: (side ? 0 : (W - wp) / 2) + 'px', top: y + (side ? Math.max(0, hb - hp) / 2 : 0) + 'px', width: wp + 'px', height: hp + 'px' });
        Object.assign(box.style, { left: side ? W * .47 + 36 + 'px' : 0, top: y + (side ? Math.max(0, hp - hb) / 2 : hp + 24) + 'px' });
      }
      if (long) {
        const a = asks[1], wide = W >= 900; mid(asks[2], W < 960 ? 500 : 330);
        if (wide) { a.style.top = (H - a.offsetHeight) / 2 + 'px'; Object.assign(long.style, { left: W - 460 - W * .04 + 'px', width: '460px', top: 0, height: H + 'px' }); }
        else { a.style.top = '24px'; const y = 24 + a.offsetHeight + 20, w = Math.min(W, 460); Object.assign(long.style, { left: (W - w) / 2 + 'px', width: w + 'px', top: y + 'px', height: H - y + 'px' }); }
      }
      if (bits.length) spots = crowd(bits, W, H, asks[0], W < 760 ? 10 : 18);
      now = -2; read();
    };
    let lastW = 0, lastH = 0;
    const resize = () => { if (innerWidth === lastW && Math.abs(innerHeight - lastH) < 120 && innerWidth < 760) return; lastW = innerWidth; lastH = innerHeight; size(); };
    resize(); addEventListener('resize', resize); addEventListener('load', size); document.fonts && document.fonts.ready.then(size);
    addEventListener('scroll', read, { passive: true });
  });

  // one list of five, rebuilt for every part; the next scroll deals it out to the machine and the part
  const split = document.querySelector('#problem .deal');
  if (split) {
    const st = split.firstElementChild, asks = [...st.querySelectorAll('.ask')], two = st.querySelector('.deal__two'), rows = [...two.querySelectorAll('li')], name = two.querySelector('em');
    split.classList.add('is-live');
    let now = -2;
    const show = n => {
      if (n === now) return; now = n;
      split.classList.toggle('one', n < 1); asks.forEach((a, i) => a.classList.toggle('on', i === n));
    };
    const read = () => { const d = (parseFloat(st.style.top) || 0) - split.getBoundingClientRect().top; show(d >= 280 ? 1 : d >= -innerHeight * .62 ? 0 : -1); };
    const size = () => {
      const head = bar ? bar.offsetHeight : 0, h = two.offsetHeight, tall = Math.max(...asks.map(a => a.offsetHeight)), air = ph ? 28 : 40;
      // on phones the stage is only as tall as what is in it, and holds in the middle of the screen
      const H = ph ? tall + air + h : Math.max(480, innerHeight - head), y = ph ? tall + air : Math.max(16, (H - tall - air - h) / 2) + tall + air;
      Object.assign(st.style, { top: (ph ? Math.max(12, (innerHeight - H) / 2) : head) + 'px', height: H + 'px' }); split.style.height = H + 280 + (ph ? 240 : Math.max(450, innerHeight * .55)) + 'px';
      two.style.top = y + 'px'; asks.forEach(a => { a.style.top = y - air - a.offsetHeight + 'px'; });
      // the single list stands in the middle, in this order: measurements, cameras, tolerances, lighting, defect examples
      const at = e => { let x = 0, t = 0; while (e !== two) { x += e.offsetLeft; t += e.offsetTop; e = e.offsetParent; } return [x, t]; };
      const rh = rows[0].offsetHeight, gap = Math.min(10, (h - rh * 5) / 4), y0 = Math.max(0, (h - rh * 5 - gap * 4) / 2);
      [2, 0, 3, 1, 4].forEach((i, k) => {
        const r = rows[i], [x, t] = at(r);
        r.style.setProperty('--dx', (two.offsetWidth - r.offsetWidth) / 2 - x + 'px'); r.style.setProperty('--dy', y0 + k * (rh + gap) - t + 'px'); r.style.setProperty('--r', [-1.4, 1, -.6, 1.5, -1][k] + 'deg');
      });
      now = -2; read();
    };
    let w = 0, vh = 0;
    const resize = () => { if (innerWidth === w && Math.abs(innerHeight - vh) < 120 && innerWidth < 760) return; w = innerWidth; vh = innerHeight; size(); };
    resize(); addEventListener('resize', resize); addEventListener('load', size); document.fonts && document.fonts.ready.then(size);
    addEventListener('scroll', read, { passive: true });
    // the machine stays as it is while parts keep changing
    let i = 0;
    setInterval(() => {
      if (now !== 1) return;
      name.textContent = 'Part ' + 'ABC'[i = (i + 1) % 3];
      rows.slice(2).forEach((r, k) => r.animate([{ opacity: .15 }, { opacity: 1 }], { duration: 500, delay: k * 90, easing: 'ease-out' }));
    }, 2400);
  }

  // things that arrive one after another while their screen is held; if the screen doesn't fit, each arrives as it scrolls in
  const steps = (hold, box, items) => {
    items.forEach(e => e.classList.add('step'));
    const go = () => {
      const top = parseFloat(getComputedStyle(box).top) || 0, fits = !ph && top >= 0;
      const p = ph ? 0 : (top - hold.getBoundingClientRect().top) / Math.max(1, hold.offsetHeight - box.offsetHeight);
      let last = -1;
      items.forEach((e, i) => { const on = fits ? p >= i * .72 / items.length - .06 : e.getBoundingClientRect().top < innerHeight * .88; e.classList.toggle('here', on); if (on) last = i; });
      items.forEach((e, i) => e.classList.toggle('now', i === last && p < .9));
    };
    addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); go();
  };

  // my contribution: title, photos and cards stay put together, as long as the impact card does
  const mine = document.querySelector('#contribution');
  if (mine && ph) steps(mine, mine, [...mine.querySelectorAll('.mine .n-card')]);
  else if (mine) {
    const hold = document.createElement('div'), box = document.createElement('div'); hold.className = 'mine-hold';
    box.append(...mine.childNodes); hold.append(box); mine.append(hold); box.style.position = 'sticky';
    const fit = () => { // centred if it fits; if taller than the window, it holds once its end has been reached
      const h = box.offsetHeight;
      box.style.top = Math.min((innerHeight - h) / 2, innerHeight - h - 16) + 'px';
      hold.style.height = h + Math.max(450, innerHeight * .55) + 'px';
    };
    new ResizeObserver(fit).observe(box); addEventListener('resize', fit); fit();
    steps(hold, box, [...box.querySelectorAll('.mine .n-card')]);
  }

  // the section's opening line gets a stop of its own before the first question
  const intro = document.querySelector('#problem .intro');
  if (intro && ph) steps(intro, intro, [...intro.querySelectorAll('.old-trio figure')]);
  else if (intro) {
    const hold = document.createElement('div'); hold.className = 'intro-hold'; intro.before(hold); hold.append(intro);
    let w = 0;
    const fit = () => { if (innerWidth === w && innerWidth < 760) return; w = innerWidth; const h = Math.max(480, innerHeight); intro.style.height = h + 'px'; hold.style.height = h + Math.max(320, innerHeight * .4) + 'px'; };
    fit(); addEventListener('resize', fit);
    steps(hold, intro, [...intro.querySelectorAll('.old-trio figure')]);
  }

  // the last two sections get a screen of their own that stays put, like the ones before
  const own = (name, parts, stay) => {
    const hold = document.createElement('div'), box = document.createElement('div'); hold.className = name + ' own-hold'; box.className = 'own';
    parts[0].before(hold); box.append(...parts); hold.append(box);
    let w = 0;
    const fit = () => {
      if (innerWidth !== w || innerWidth >= 760) { w = innerWidth; box.style.minHeight = innerHeight + 'px'; }
      const h = box.offsetHeight; box.style.top = Math.min(0, innerHeight - h) + 'px'; hold.style.height = h + Math.max(stay * 800, innerHeight * stay) + 'px';
    };
    new ResizeObserver(fit).observe(box); addEventListener('resize', fit); fit();
    return [hold, box];
  };
  const rules = document.querySelector('#principles');
  if (rules && ph) steps(rules, rules, [...rules.querySelectorAll('.princ .n-card')]);
  else if (rules) { const [hold, box] = own('princ-hold', [...rules.children], .55); steps(hold, box, [...box.querySelectorAll('.princ .n-card')]); }

  // outcome: the banner is three pictures; they start apart and grey, and the scroll joins them into one
  const fig = document.querySelector('#outcome figure');
  if (fig) {
    const title = document.querySelector('#outcome .h2'), [hold, box] = ph ? [] : own('out-hold', [title, fig], .7);
    const words = title.textContent.split(', '), after = document.querySelector('#outcome .refl');
    // the reflection comes up into the empty space under the pictures, so nobody takes them for the end of the page
    if (box && after) {
      after.style.position = 'relative'; after.style.zIndex = 1;
      const near = new ResizeObserver(() => { after.style.marginTop = Math.min(12, 24 - (box.getBoundingClientRect().bottom - fig.getBoundingClientRect().bottom)) + 'px'; });
      near.observe(box); near.observe(fig); // the pictures get their height once they have loaded
    }
    if (words.length === 2) title.innerHTML = `${words[0]}, <span class="joined">${words[1]}</span>`;
    const img = fig.querySelector('img'), two = [img.cloneNode(), img.cloneNode()], all = [img, ...two];
    two.forEach(e => { e.alt = ''; e.setAttribute('aria-hidden', 'true'); }); fig.append(...two); fig.classList.add('trio');
    const go = () => {
      const W = fig.clientWidth, H = img.offsetHeight; if (!W || !H) return;
      const p = ph ? (innerHeight * .92 - fig.getBoundingClientRect().top) / (innerHeight * .8) : -(hold.getBoundingClientRect().top - (parseFloat(box.style.top) || 0)) / Math.max(1, hold.offsetHeight - box.offsetHeight);
      const k = Math.min(1, Math.max(0, (p - .08) / .5)), j = k * k * (3 - 2 * k), far = 1 - j;
      // where the banner's own seams fall once it is cropped to the frame
      const seen = Math.min(1, W / H / (1900 / 746)), at = x => (x - (1 - seen) / 2) / seen, cut = [0, at(.374), at(.6218), 1];
      all.forEach((e, i) => {
        const l = cut[i] * 100, r = (1 - cut[i + 1]) * 100, round = q => 16 * (q ? 1 : far);
        // half a pixel of overlap once joined, so no seam shows
        const o = j === 1 ? .1 : 0;
        e.style.clipPath = `inset(0 ${Math.max(0, r - o)}% 0 ${Math.max(0, l - o)}% round ${round(!i)}px ${round(i === 2)}px ${round(i === 2)}px ${round(!i)}px)`;
        e.style.transformOrigin = `${(cut[i] + cut[i + 1]) * 50}% 50%`;
        e.style.transform = far ? `translateY(${[-.07, .07, -.03][i] * H * far}px) scale(${1 - .14 * far})` : 'none';
        e.style.filter = far ? `grayscale(${far}) brightness(${1 - .35 * far})` : 'none';
      });
      title.classList.toggle('is-one', j > .75);
    };
    addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); new ResizeObserver(go).observe(fig); go();
  }

  // the plant manager's screen has no problem scene, but it is a solution too: it stays put just as long
  const solo = document.querySelector('#problem .solo');
  if (solo && !ph) {
    const hold = document.createElement('div'); hold.className = 'solo-hold'; solo.before(hold); hold.append(solo);
    const fit = () => {
      const head = bar ? bar.offsetHeight : 0, H = innerHeight - head, wide = innerWidth >= 760, room = H - 60;
      solo.classList.toggle('tight', wide && H < 880); solo.style.removeProperty('--w');
      if (wide) solo.style.setProperty('--w', Math.min(1100, innerWidth - 104) + 'px');
      for (let k = 0; k < 4 && wide && solo.offsetHeight > room; k++) { // only the screen shrinks, the text above it keeps its size
        const d = solo.querySelector('.rl-op').offsetHeight, text = solo.offsetHeight - d;
        solo.style.setProperty('--w', Math.floor(solo.offsetWidth * Math.max(.4, (room - text) / d)) + 'px');
      }
      const h = solo.offsetHeight, gap = Math.max(20, (H - h) / 2);
      solo.style.top = head + gap + 'px'; solo.style.setProperty('--gap', gap - 8 + 'px'); // the panel fills the window, 8px in from its edges
      hold.style.margin = gap + 64 + 'px 0'; hold.style.height = h + Math.max(650, innerHeight * .8) + 'px';
    };
    let w = 0, vh = 0;
    const resize = () => { if (innerWidth === w && Math.abs(innerHeight - vh) < 120 && innerWidth < 760) return; w = innerWidth; vh = innerHeight; fit(); };
    resize(); addEventListener('resize', resize); addEventListener('load', fit); document.fonts && document.fonts.ready.then(fit);
  }

  // phones: every screen is shown whole, and opens sideways at twice the size
  if (ph && window.enlarge) {
    document.querySelectorAll('#problem :is(.ans,.solo) .dd-stage').forEach(e => enlarge(e, e.closest('.role-panel')));
    document.querySelectorAll('#problem .old').forEach(e => enlarge(e));
  }
})();
