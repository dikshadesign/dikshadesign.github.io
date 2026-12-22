/* Scribble: a hand-drawn loop that runs along the header links, a pen cursor, and a
   layer visitors can draw on. Plain JS port of the scribble-loop-nav component. */
(() => {
  const INK = '#C93400';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer: fine)');

  /* ---------- Styles ---------- */
  const pen = (fill) => `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'><path d='M3 21l1.6-5.2L16.4 4a2 2 0 0 1 2.8 0l.8.8a2 2 0 0 1 0 2.8L8.2 19.4z' fill='${fill}' stroke='%23fff' stroke-width='1.4' stroke-linejoin='round'/><path d='M3 21l1.6-5.2 3.6 3.6z' fill='${INK}'/></svg>`
  ).replace(/%2523/g, '%23')}") 3 21`;
  const css = document.createElement('style');
  css.textContent = `
    @media (pointer: fine) {
      html, body { cursor: ${pen('#1d1d1f')}, auto; }
      a, button, [role="button"], summary, label, select { cursor: pointer; }
      input, textarea, [contenteditable] { cursor: text; }
      html.scribbling, html.scribbling * { cursor: ${pen(INK)}, crosshair !important; }
    }
    .sn-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
    .sn-svg path { fill: none; stroke: ${INK}; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }
    .scr-canvas { position: fixed; inset: 0; z-index: 2147483000; touch-action: none; display: none; }
    html.scribbling .scr-canvas { display: block; }
    html.scr-free .scr-canvas { display: block; pointer-events: none; }
    html.scr-free .scr-btn, html.scr-free .scr-tip { display: none; }
    html.scr-drawing, html.scr-drawing * { user-select: none !important; -webkit-user-select: none !important; }
    .scr-btn { position: fixed; right: 20px; bottom: 20px; z-index: 2147483001; width: 44px; height: 44px; display: grid; place-items: center;
      border: 1px solid rgba(0,0,0,.08); border-radius: 50%; background: rgba(255,255,255,.92); color: #1d1d1f;
      box-shadow: 0 2px 10px rgba(0,0,0,.1); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
      transition: background-color .16s ease-out, color .16s ease-out, scale .16s ease-out; }
    .scr-btn:hover { background: #fff; }
    .scr-btn:active { scale: .94; }
    .scr-btn:focus-visible { outline: 2px solid #1d1d1f; outline-offset: 3px; }
    .scr-btn[aria-pressed="true"] { background: ${INK}; color: #fff; border-color: transparent; }
    .scr-tip { position: fixed; right: 72px; bottom: 30px; z-index: 2147483001; padding: 6px 10px; border-radius: 8px; background: #1d1d1f; color: #fff;
      font: 500 13px/1.3 inherit; white-space: nowrap; pointer-events: none; opacity: 0; translate: 4px 0; transition: opacity .16s ease-out, translate .16s ease-out; }
    html.scribbling .scr-tip { opacity: 1; translate: 0 0; }
    @media (max-width: 760px) { .scr-btn { right: 16px; bottom: 16px; } .scr-tip { right: 68px; bottom: 26px; } }
    @media (prefers-reduced-motion: reduce) { .scr-btn, .scr-tip { transition: none; } }
  `;
  document.head.append(css);

  /* ---------- Scribble loop nav ---------- */
  const nav = document.querySelector('.home-nav-links');
  if (nav) {
    const links = [...nav.querySelectorAll('a')];
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'sn-svg');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(NS, 'path');
    svg.append(path);
    if (getComputedStyle(nav).position === 'static') nav.style.position = 'relative';
    nav.append(svg);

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
        const cx = b.x + b.w / 2, cy = b.y + b.h / 2, rx = b.w / 2 + f * A.padX / 100, ry = f * A.height / 200;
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

  /* ---------- Scribble on the page ---------- */
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'scr-btn';
  btn.setAttribute('aria-pressed', 'false');
  btn.setAttribute('aria-label', 'Scribble on the page');
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.6-5.2L16.4 4a2 2 0 0 1 2.8 0l.8.8a2 2 0 0 1 0 2.8L8.2 19.4z"/><path d="M14.5 6l3.5 3.5"/></svg>';
  const tip = document.createElement('span');
  tip.className = 'scr-tip';
  tip.setAttribute('aria-hidden', 'true');
  tip.textContent = 'Draw anywhere · Esc to stop';
  const cv = document.createElement('canvas');
  cv.className = 'scr-canvas';
  cv.setAttribute('aria-hidden', 'true');
  document.body.append(cv, tip, btn);

  const ctx = cv.getContext('2d');
  const LIFE = 650; // each bit of line erases itself this long after it is drawn, so the tail chases the pen
  const W = 3.4;     // full ink width at the pen tip
  let strokes = [], live = null, dpr = 1, loop = 0;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
  // The trail is one filled ribbon: full width at the pen, tapering to nothing at the tail.
  // A single shape has no overlapping caps, so it stays one clean, even colour.
  const ribbon = (p, now) => {
    const n = p.length, L = [], R = [];
    for (let i = 0; i < n; i++) {
      const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)];
      let tx = b.x - a.x, ty = b.y - a.y; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const age = Math.min(1, (now - p[i].t) / LIFE), k = 1 - age * age * (3 - 2 * age); // smoothstep fade-out
      const h = W * p[i].w * k * Math.min(1, (i + 1) / 3) / 2; // round in from the very tail end
      L.push({ x: p[i].x - ty * h, y: p[i].y + tx * h }); R.push({ x: p[i].x + ty * h, y: p[i].y - tx * h });
    }
    const side = (q, first) => {
      if (first) ctx.moveTo(q[0].x, q[0].y); else ctx.lineTo(q[0].x, q[0].y);
      for (let i = 1; i < q.length - 1; i++) ctx.quadraticCurveTo(q[i].x, q[i].y, (q[i].x + q[i + 1].x) / 2, (q[i].y + q[i + 1].y) / 2);
      ctx.lineTo(q[q.length - 1].x, q[q.length - 1].y);
    };
    ctx.beginPath(); side(L, true); side(R.reverse(), false); ctx.closePath(); ctx.fill();
    const tip = p[n - 1], r = W * tip.w * (1 - Math.min(1, (now - tip.t) / LIFE)) / 2; // rounded pen tip
    if (r > 0.2) { ctx.beginPath(); ctx.arc(tip.x, tip.y, r, 0, TAU2); ctx.fill(); }
  };
  const TAU2 = Math.PI * 2;
  const draw = (now) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = INK;
    for (const s of strokes) {
      const p = s.pts;
      while (p.length > 2 && now - p[1].t > LIFE) p.shift();
      if (s !== live && now - p[p.length - 1].t > LIFE) p.length = 0;
      if (p.length > 1) ribbon(p, now);
    }
    strokes = strokes.filter(s => s === live || s.pts.length);
    loop = strokes.length ? requestAnimationFrame(draw) : 0;
  };
  // Smooth the pointer before it becomes ink: ease toward each sample and skip sub-pixel jitter.
  const add = (x, y) => {
    const p = live.pts, last = p[p.length - 1], now = performance.now();
    const sx = last.x + (x - last.x) * 0.55, sy = last.y + (y - last.y) * 0.55, d = Math.hypot(sx - last.x, sy - last.y);
    if (d < 1.2) return;
    const v = d / Math.max(1, now - last.t); // px per ms
    p.push({ x: sx, y: sy, t: now, w: last.w + (Math.max(0.55, Math.min(1, 1.15 - v * 0.18)) - last.w) * 0.3 });
  };
  const kick = () => { if (!loop) loop = requestAnimationFrame(draw); };
  const start = (x, y) => { live = { pts: [{ x, y, t: performance.now(), w: 1 }] }; strokes.push(live); kick(); };
  const extend = e => { if (live) (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).forEach(c => add(c.clientX, c.clientY)); };
  const lift = () => { live = null; document.documentElement.classList.remove('scr-drawing'); };

  // Touch and pen: the button switches on a layer that takes the finger, since a plain drag has to scroll.
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); start(e.clientX, e.clientY); });
  cv.addEventListener('pointermove', extend);
  cv.addEventListener('pointerup', lift);
  cv.addEventListener('pointercancel', lift);
  cv.addEventListener('wheel', e => scrollBy(e.deltaX, e.deltaY), { passive: true });

  // Mouse: drag anywhere to draw, no switch needed. A click still clicks, and controls keep their own drags.
  const SKIP = 'a, button, input, textarea, select, label, summary, video, iframe, dialog, [contenteditable], [role="button"], [role="slider"], .scr-btn';
  if (fine.matches) {
    document.documentElement.classList.add('scr-free');
    let down = null;
    addEventListener('mousedown', e => {
      if (e.button !== 0 || e.target.closest(SKIP)) return;
      e.preventDefault(); // keeps the drag from selecting text
      down = { x: e.clientX, y: e.clientY };
    });
    addEventListener('pointermove', e => {
      if (!down || e.pointerType !== 'mouse') return;
      if (!live) {
        if (Math.hypot(e.clientX - down.x, e.clientY - down.y) < 4) return; // still a click
        document.documentElement.classList.add('scr-drawing');
        start(down.x, down.y);
      }
      extend(e);
    });
    addEventListener('mouseup', () => { down = null; lift(); });
    addEventListener('blur', () => { down = null; lift(); });
    size();
    addEventListener('resize', size);
  }

  const set = (on) => {
    document.documentElement.classList.toggle('scribbling', on);
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Stop scribbling' : 'Scribble on the page');
    if (on) size(); else { lift(); }
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-pressed') !== 'true'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && btn.getAttribute('aria-pressed') === 'true') { set(false); btn.focus(); } });
  addEventListener('resize', () => { if (document.documentElement.classList.contains('scribbling')) size(); });
})();
