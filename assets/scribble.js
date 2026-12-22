/* Scribble: a hand-drawn loop that runs along the header links, a pen cursor, and a
   the same loop around any link or button on hover. Plain JS port of the scribble-loop-nav component. */
(() => {
  const INK = '#C93400';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer: fine)');

  /* ---------- Styles ---------- */
  const css = document.createElement('style');
  css.textContent = `
    @media (pointer: fine) {
      html.sc-on, html.sc-on * { cursor: none !important; }
      html.sc-on input, html.sc-on textarea, html.sc-on [contenteditable], html.sc-on select { cursor: text !important; }
    }
    .sn-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
    .sn-svg path { fill: none; stroke: ${INK}; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }
    .sh-svg { position: fixed; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; z-index: 2147483000; }
    .sh-svg path { fill: none; stroke: ${INK}; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round;
      stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; transition: opacity .2s ease-out; }
    .sh-svg.on path { opacity: 1; stroke-dashoffset: 0; transition: stroke-dashoffset .55s cubic-bezier(.3,.7,.3,1), opacity 0s; }
    @media (prefers-reduced-motion: reduce) { .sh-svg.on path { transition: none; } }
    .sc-cur { position: fixed; left: 0; top: 0; z-index: 2147483647; pointer-events: none; width: 26px; height: 30px; opacity: 0;
      filter: drop-shadow(0 2px 3px rgba(0,0,0,.22)); transition: opacity .15s ease-out; will-change: transform; }
    html.sc-on .sc-cur.in { opacity: 1; }
    .sc-cur svg { display: block; transform-origin: 2px 2px; transition: scale .18s cubic-bezier(.3,.7,.3,1); }
    .sc-cur.hot svg { scale: 1.18; }
    .sc-cur.down svg { scale: .88; }
    html.sc-text .sc-cur { opacity: 0 !important; }
  `;
  document.head.append(css);

  /* ---------- Smooth cursor (after 21st.dev's Smooth Cursor) ---------- */
  if (matchMedia('(pointer: fine)').matches) {
    const root = document.documentElement;
    const cur = document.createElement('div');
    cur.className = 'sc-cur';
    cur.setAttribute('aria-hidden', 'true');
    // The arrow's tip is at (2,2): that point sits exactly on the pointer.
    cur.innerHTML = '<svg width="26" height="30" viewBox="0 0 26 30"><path d="M2 2l20 9.6-8.6 2.4L9 22.6z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    const svgEl = cur.firstChild;
    document.body.append(cur);
    root.classList.add('sc-on');
    let x = -100, y = -100, px = x, py = y, rot = 0, rv = 0, goal = 0, raf = 0;
    const HOT = 'a, button, [role="button"], summary, label';
    const TEXT = 'input, textarea, [contenteditable], select';
    const tick = () => {
      // Tilt toward the direction of travel with a soft spring; position is never delayed.
      const dx = x - px, dy = y - py; px = x; py = y;
      if (Math.hypot(dx, dy) > 1.5) goal = Math.max(-28, Math.min(28, dx * 1.6));
      else goal *= 0.85;
      rv = (rv + (goal - rot) * 0.18) * 0.7; rot += rv;
      cur.style.transform = `translate(${x - 2}px, ${y - 2}px)`;
      svgEl.style.rotate = `${rot.toFixed(2)}deg`;
      raf = Math.abs(rv) > 0.01 || Math.abs(goal) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      cur.classList.add('in');
      cur.style.transform = `translate(${x - 2}px, ${y - 2}px)`;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    addEventListener('pointerover', e => {
      const t = e.target;
      cur.classList.toggle('hot', !!(t.closest && t.closest(HOT)));
      root.classList.toggle('sc-text', !!(t.closest && t.closest(TEXT)));
    });
    addEventListener('pointerdown', () => cur.classList.add('down'));
    addEventListener('pointerup', () => cur.classList.remove('down'));
    document.addEventListener('mouseleave', () => cur.classList.remove('in'));
    addEventListener('blur', () => cur.classList.remove('in'));
  }

  /* ---------- Scribble loop nav ---------- */
  const nav = document.querySelector('.home-nav-links');
  const NS = 'http://www.w3.org/2000/svg';
  {
    // Shape, scaled by the link font size (values from the component's defaults, tightened for a header).
    const A = { padX: 55, height: 230, startAngle: 240, sweep: 310, spiral: 4, leadIn: 90, curl: 60, topFlatten: 8, bottomBulge: 6, tilt: -2, seed: 7, detail: 120, sag: 12, moveMs: 700, skip: 30, drawMs: 550, stretch: 0.35 };
    const TAU = Math.PI * 2, DEG = Math.PI / 180;
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
    const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
    const norm = (x, y) => { const l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l }; };
    const quad = (a, c, b, n) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push({ x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y }); } return o; };
    const cubic = (a, b, c, d, n) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push({ x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x, y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y }); } return o; };

    // One continuous stroke: a loop around each link, joined by sagging connectors.
    const build = (boxes, f) => {
      const pts = [], starts = [], sDir = [], ends = [], eDir = [];
      boxes.forEach((b, i) => {
        const r = rng(A.seed * 977 + i * 131 + 1), p1 = r() * TAU, p2 = r() * TAU, tj = r() - 0.5;
        const cx = b.x + b.w / 2, cy = b.y + b.h / 2, rx = b.w / 2 + f * A.padX / 100, ry = Math.max(f * A.height / 200, b.h / 2 + f * 0.3);
        const th0 = A.startAngle * DEG, th1 = th0 + A.sweep * DEG, tr = (A.tilt + tj * 4) * DEG, ct = Math.cos(tr), st = Math.sin(tr);
        const at = (th, t) => {
          const k = 1 + 0.035 * Math.sin(2 * th + p1) + 0.022 * Math.sin(3 * th + p2) + A.spiral / 100 * (t - 0.5);
          const s = Math.sin(th), c = Math.cos(th), dx = rx * k * c; let dy = ry * k * s;
          if (s < 0) dy *= 1 - A.topFlatten / 100 * -s;
          if (s > 0 && c > 0) dy += ry * A.bottomBulge / 100 * 2.6 * s * c * c;
          return { x: cx + dx * ct - dy * st, y: cy + dx * st + dy * ct };
        };
        const J = at(th0, 0), J2 = at(th0 + 0.01, 0), T0 = norm(J2.x - J.x, J2.y - J.y), li = f * A.leadIn / 100;
        const L0 = { x: J.x - 0.6 * li, y: J.y + 0.8 * li }, C0 = { x: J.x - T0.x * li * 0.45, y: J.y - T0.y * li * 0.45 };
        const body = []; for (let k = 1; k <= A.detail; k++) { const t = k / A.detail; body.push(at(th0 + (th1 - th0) * t, t)); }
        const E = at(th1, 1), E0 = at(th1 - 0.01, 1), T1 = norm(E.x - E0.x, E.y - E0.y), cl = f * A.curl / 100;
        const C2 = { x: E.x + T1.x * cl * 0.45, y: E.y + T1.y * cl * 0.45 }, TE = { x: E.x + cl * 0.95, y: E.y - cl * 0.45 };
        pts.push([...quad(L0, C0, J, 12), ...body, ...quad(E, C2, TE, 10).slice(1)]);
        starts.push(L0); sDir.push(norm(C0.x - L0.x, C0.y - L0.y)); ends.push(TE); eDir.push(norm(TE.x - C2.x, TE.y - C2.y));
      });
      const segs = [], sag = f * A.sag / 100;
      boxes.forEach((_, i) => {
        segs.push(pts[i]);
        if (i < boxes.length - 1) {
          const a = ends[i], b = starts[i + 1], D = Math.hypot(b.x - a.x, b.y - a.y);
          segs.push(cubic(a, { x: a.x + eDir[i].x * D * 0.35, y: a.y + eDir[i].y * D * 0.35 + sag }, { x: b.x - sDir[i + 1].x * D * 0.1, y: b.y - sDir[i + 1].y * D * 0.1 + sag }, b, 32));
        }
      });
      const all = [], idx = [];
      segs.forEach(s => { if (!all.length) { idx.push(0); all.push(...s); } else { idx.push(all.length - 1); for (let k = 1; k < s.length; k++) all.push(s[k]); } });
      idx.push(all.length - 1);
      const n = all.length, xs = new Float32Array(n), ys = new Float32Array(n), cum = new Float32Array(n);
      for (let i = 0; i < n; i++) { xs[i] = all[i].x; ys[i] = all[i].y; cum[i] = i ? cum[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]) : 0; }
      return { xs, ys, cum, bounds: idx.map(k => cum[k]) };
    };
    /* ---------- The same loop around any link or button on hover ---------- */
    const TARGETS = 'a, button, [role="button"], summary';
    if (fine.matches) {
      const hs = document.createElementNS(NS, 'svg');
      hs.setAttribute('class', 'sh-svg');
      hs.setAttribute('aria-hidden', 'true');
      const hp = document.createElementNS(NS, 'path');
      hp.setAttribute('pathLength', '1');
      hs.append(hp);
      document.body.append(hs);
      let el = null, timer = 0;
      const place = () => {
        if (!el) return;
        const r = el.getBoundingClientRect(), f = parseFloat(getComputedStyle(el).fontSize) || 14;
        const ch = build([{ x: r.left, y: r.top, w: r.width, h: r.height }], f);
        let d = `M${ch.xs[0].toFixed(1)} ${ch.ys[0].toFixed(1)}`;
        for (let i = 1; i < ch.xs.length; i++) d += `L${ch.xs[i].toFixed(1)} ${ch.ys[i].toFixed(1)}`;
        hp.setAttribute('d', d);
      };
      const show = (t) => {
        clearTimeout(timer);
        el = t; place();
        hs.classList.remove('on'); void hp.getBoundingClientRect(); // restart the draw
        hs.classList.add('on');
      };
      const off = () => { hs.classList.remove('on'); timer = setTimeout(() => { el = null; }, 250); };
      addEventListener('pointerover', e => {
        const t = e.target.closest && e.target.closest(TARGETS);
        if (!t || t === el || t.closest('.home-nav-links, .scr-btn')) return;
        const r = t.getBoundingClientRect();
        if (r.width > 420 || r.height > 72 || t.querySelector('img, video, picture, svg:not(:only-child)')) return; // cards and media stay clean
        show(t);
      });
      addEventListener('pointerout', e => { if (el && !el.contains(e.relatedTarget)) off(); });
      addEventListener('scroll', place, { passive: true });
      addEventListener('resize', place);
    }

    if (nav) {
    const links = [...nav.querySelectorAll('a')];
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'sn-svg');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(NS, 'path');
    svg.append(path);
    if (getComputedStyle(nav).position === 'static') nav.style.position = 'relative';
    nav.append(svg);

    const search = (cum, s) => { let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (cum[m] <= s) lo = m; else hi = m - 1; } return lo; };
    const pointAt = (ch, s) => { const n = ch.cum.length, i = search(ch.cum, s); if (i >= n - 1) return { x: ch.xs[n - 1], y: ch.ys[n - 1] }; const t = clamp((s - ch.cum[i]) / (ch.cum[i + 1] - ch.cum[i] || 1), 0, 1); return { x: ch.xs[i] + (ch.xs[i + 1] - ch.xs[i]) * t, y: ch.ys[i] + (ch.ys[i + 1] - ch.ys[i]) * t }; };
    const uToS = (ch, u) => { const last = ch.bounds.length - 1, uu = clamp(u, 0, last), m = Math.min(Math.floor(uu), last - 1); return ch.bounds[m] + (uu - m) * (ch.bounds[m + 1] - ch.bounds[m]); };
    const sToU = (ch, s) => { const b = ch.bounds; if (s <= b[0]) return 0; for (let m = 0; m < b.length - 1; m++) if (s < b[m + 1]) return m + (s - b[m]) / (b[m + 1] - b[m] || 1); return b.length - 1; };
    const fx = v => v.toFixed(2);
    const trace = (ch, a, b) => {
      const total = ch.cum[ch.cum.length - 1], lo = clamp(a, 0, total), hi = clamp(b, 0, total), p0 = pointAt(ch, lo), p1 = pointAt(ch, hi);
      let d = `M${fx(p0.x)} ${fx(p0.y)}`, j = search(ch.cum, lo) + 1;
      while (j < ch.cum.length && ch.cum[j] < hi) { const inn = j + 1 < ch.cum.length && ch.cum[j + 1] < hi, nx = inn ? ch.xs[j + 1] : p1.x, ny = inn ? ch.ys[j + 1] : p1.y; d += `Q${fx(ch.xs[j])} ${fx(ch.ys[j])} ${fx((ch.xs[j] + nx) / 2)} ${fx((ch.ys[j] + ny) / 2)}`; j++; }
      return `${d}L${fx(p1.x)} ${fx(p1.y)}`;
    };
    // Each end of the drawn stretch eases along the chain (Hermite, carrying its current speed).
    const endS = (ch, e, t) => { const to = uToS(ch, e.toU); if (e.dur <= 0 || t >= e.t0 + e.dur) return to; const from = uToS(ch, e.fromU); if (t <= e.t0) return from; const s = (t - e.t0) / e.dur, s2 = s * s, s3 = s2 * s; return from * (2 * s3 - 3 * s2 + 1) + to * (-2 * s3 + 3 * s2) + e.v0 * e.dur * (s3 - 2 * s2 + s); };

    const head = { fromU: 0, toU: 0, t0: 0, dur: 0, v0: 0 }, tail = { ...head };
    const current = links.findIndex(a => a.hasAttribute('aria-current'));
    let chain = null, sig = '', clock = 0, last = -1, raf = 0, target = -1, hidden = true, inside = false, drawn = '';
    const setEnd = (e, u) => { e.fromU = e.toU = u; e.dur = 0; e.v0 = 0; e.t0 = clock; };
    const aim = (e, u, dur, delay) => {
      const cur = endS(chain, e, clock), v = (cur - endS(chain, e, clock - 8)) / 8;
      e.fromU = sToU(chain, cur); e.toU = u; e.dur = Math.max(0, dur); e.v0 = e.dur > 0 ? v : 0; e.t0 = clock + (Math.abs(v) > 0.001 ? 0 : delay);
      if (e.dur <= 0) e.fromU = u;
    };
    const go = (k) => {
      const mv = reduce.matches ? 0 : A.moveMs, dr = reduce.matches ? 0 : A.drawMs;
      if (hidden) { setEnd(tail, 2 * k); setEnd(head, 2 * k); aim(head, 2 * k + 1, dr, 0); hidden = false; target = k; return; }
      if (k === target) return;
      const D = mv * (1 + A.skip / 100 * (Math.abs(k - target) - 1)), lag = D * A.stretch;
      if (2 * k > sToU(chain, endS(chain, tail, clock))) { aim(head, 2 * k + 1, D, 0); aim(tail, 2 * k, D, lag); }
      else { aim(tail, 2 * k, D, 0); aim(head, 2 * k + 1, D, lag); }
      target = k;
    };
    const hide = () => { if (hidden) return; hidden = true; aim(tail, head.toU, reduce.matches ? 0 : A.drawMs, 0); };

    const measure = () => {
      const boxes = links.map(a => ({ x: a.offsetLeft, y: a.offsetTop, w: a.offsetWidth, h: a.offsetHeight }));
      const f = parseFloat(getComputedStyle(links[0]).fontSize) || 14;
      const s = JSON.stringify(boxes.map(b => [b.x, b.y, b.w, b.h]).concat(f));
      if (s !== sig) { chain = build(boxes, f); sig = s; drawn = ''; }
    };
    const frame = (t) => {
      raf = requestAnimationFrame(frame);
      const dt = last < 0 ? 0 : Math.min(t - last, 50); last = t; clock += dt;
      measure();
      const sT = endS(chain, tail, clock), sH = endS(chain, head, clock), lo = Math.min(sT, sH), hi = Math.max(sT, sH);
      const d = hi - lo > 0.5 ? trace(chain, lo, hi) : '';
      if (d !== drawn) { path.setAttribute('d', d); drawn = d; }
      // Sleep once both ends have settled; any input wakes it again.
      if (clock > Math.max(head.t0 + head.dur, tail.t0 + tail.dur) + 50) { cancelAnimationFrame(raf); raf = 0; }
    };
    const wake = () => { if (!raf) { last = -1; raf = requestAnimationFrame(frame); } };

    measure();
    if (current >= 0) { target = current; hidden = false; setEnd(tail, 2 * current); setEnd(head, 2 * current + 1); }
    wake();
    const rest = () => { current >= 0 ? go(current) : hide(); wake(); };
    links.forEach((a, i) => {
      a.addEventListener('pointerenter', () => { inside = true; go(i); wake(); });
      a.addEventListener('focus', () => { go(i); wake(); });
      a.addEventListener('blur', () => { if (!inside) rest(); });
    });
    nav.addEventListener('pointerleave', () => { inside = false; rest(); });
    addEventListener('resize', wake);
    document.fonts && document.fonts.ready.then(wake);
    }
  }

})();
