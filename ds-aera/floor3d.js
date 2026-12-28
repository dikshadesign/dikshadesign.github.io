// The office floor from the app, handled the way a hand would: turn it left and right, zoom in on the room whose filter is due, zoom out.
(() => {
  const el = document.querySelector('.fl canvas'); if (!el) return; const c = el.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = .16, TURN = Math.PI * 2, SE = .5774, CE = .8165; // floor units are the app's: 12 by 12, four rooms of 6 by 6
  const rows = (x, y, step) => [0, 1, 2].map(i => [x + i * step, y, .5, .46, .42]), table = [...rows(1.5, 1.31, 1.25), [1.2, 1.96, 3.6, 1.6, .5], ...rows(1.5, 3.76, 1.25)];
  const at = (X, Y, a) => a.map(([x, y, ...r]) => [x + X, y + Y, ...r]);
  const goods = [...at(0, 0, [.78, 3.12].flatMap(y => [[.8, y, 4, .95, .5], ...rows(1.1, y + 1.15, 1.45)])), ...at(6, 0, table), ...at(6, 6, table), ...at(0, 6, [[1, 1.8, 2.7, .95, .6], [1, 2.75, .95, 1.4, .6]])];
  const inner = [[1.5, 5.92, 4.42, T, .8], [7.5, 5.92, 4.5, T, .8], [5.92, 0, T, 4.4, .8], [5.92, 5.92, T, 4.48, .8]];
  const outer = [[-T, -T, 12 + 2 * T, T, 0, -1], [-T, 12, 12 + 2 * T, T, 0, 1], [-T, 0, T, 12, -1, 0], [12, 0, T, 12, 1, 0]];
  const lamps = [[2, 3], [4, 3], [9, 3], [3, 9], [8, 9, 'M5'], [10, 9]];
  let built = calm ? 1 : 0, held = 0, W = 0, H = 0, sn = 0, cs = 1, k = 1, tx = 6, ty = 6, cy = 0;
  const P = (x, y, z = 0) => [W / 2 + ((x - tx) * cs - (y - ty) * sn) * k, cy + (((x - tx) * sn + (y - ty) * cs) * SE - z * CE) * k];
  const poly = (a, fill, line, w) => { c.beginPath(); a.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = w; c.stroke(); } };
  const oval = (x, y, r, fill, line, w) => { c.beginPath(); c.ellipse(x, y, r, r * SE, 0, 0, TURN); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = w; c.stroke(); } };
  const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`;
  // a side is lit by where it faces on the screen: left is light, right is dark
  const side = (nx, ny, wall) => { const t = (nx * cs - ny * sn + 1) / 2; return wall ? mix([241, 244, 246], [200, 208, 216], t) : mix([233, 237, 240], [193, 201, 209], t); };
  const box = ([x, y, w, d, h, wall]) => {
    const X = x + w, Y = y + d, q = Math.max(.7, k * .034), line = wall ? '#6d7680' : '#98a1aa';
    if (cs > 0) poly([P(x, Y), P(X, Y), P(X, Y, h), P(x, Y, h)], side(0, 1, wall), line, q); else poly([P(x, y), P(X, y), P(X, y, h), P(x, y, h)], side(0, -1, wall), line, q);
    if (sn > 0) poly([P(X, y), P(X, Y), P(X, Y, h), P(X, y, h)], side(1, 0, wall), line, q); else poly([P(x, y), P(x, Y), P(x, Y, h), P(x, y, h)], side(-1, 0, wall), line, q);
    poly([P(x, y, h), P(X, y, h), P(X, Y, h), P(x, Y, h)], wall ? '#363c43' : '#fff', line, q);
  };
  // far to near: two boxes only have an order when a wall-straight line between them puts one of them behind
  const far = a => {
    const e = 1e-4, behind = (p, q) => { let v = 0; if (p[0] + p[2] <= q[0] + e) v |= sn > 0 ? 1 : 2; else if (q[0] + q[2] <= p[0] + e) v |= sn > 0 ? 2 : 1; if (p[1] + p[3] <= q[1] + e) v |= cs > 0 ? 1 : 2; else if (q[1] + q[3] <= p[1] + e) v |= cs > 0 ? 2 : 1; return v === 1; };
    const out = [], done = new Set(), go = b => { if (done.has(b)) return; done.add(b); for (const o of a) if (o !== b && !done.has(o) && behind(o, b)) go(o); out.push(b); };
    a.forEach(go); return out;
  };
  const lamp = ([x, y, name]) => {
    const [X, Y] = P(x, y), up = 1.9 * CE * k, r = .8 * k, ry = r * SE, r2 = r / 2, y2 = ry / 2, t = Y - up, b = t + .42 * k, ink = name ? '#17181a' : '#87909a', lw = Math.max(1, k * .05);
    if (name) { c.fillStyle = 'rgb(143 211 223/.42)'; c.beginPath(); c.moveTo(X - r2 * .8, b); c.lineTo(X - r * 1.2, Y); c.ellipse(X, Y, r * 1.2, ry * 1.2, 0, Math.PI, 0, true); c.lineTo(X + r2 * .8, b); c.closePath(); c.fill(); }
    c.strokeStyle = ink; c.lineWidth = lw * 1.2; c.beginPath(); c.moveTo(X, t - 1.6 * k); c.lineTo(X, t); c.stroke();
    c.beginPath(); c.moveTo(X - r, t); c.bezierCurveTo(X - r, t + ry * 1.3, X - r2 * 1.1, b - y2, X - r2, b); c.ellipse(X, b, r2, y2, 0, Math.PI, 0, true); c.bezierCurveTo(X + r2 * 1.1, b - y2, X + r, t + ry * 1.3, X + r, t); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.lineWidth = lw; c.stroke();
    oval(X, t, r, '#f5f7f9', ink, lw); oval(X, b + y2 * .2, r2 * .74, name ? '#4eb8c9' : ink);
    if (name) { const s = Math.min(22, Math.max(14, k * .62)); c.font = `600 ${s}px Inter,system-ui,sans-serif`; c.textAlign = 'right'; c.lineJoin = 'round'; c.lineWidth = 4; c.strokeStyle = '#fff'; c.strokeText(name, X - r - 6, t - ry * .4); c.fillStyle = '#17181a'; c.fillText(name, X - r - 6, t - ry * .4); }
  };
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * t * (t * (t * 6 - 15) + 10);
  // true isometric, and it only ever rests a whole quarter round, so every stop is isometric too: left, right, back to the middle, then in on the corner with the due room, which stays the one nearest to you
  // one round of it: how long, how far it turns, how close it ends. A move starts fast and settles, then rests
  const MOVES = [[450, 0, 0], [600, -1, 0], [350, 0, 0], [850, 2, 0], [350, 0, 0], [600, -1, 0], [200, 0, 0], [550, 0, 1], [1100, 0, 1], [550, 0, 0]], LOOP = MOVES.reduce((a, m) => a + m[0], 0), settle = t => 1 - (1 - t) ** 3.5;
  const pose = p => { let t = p * LOOP, q = 0, n = 0; for (const [ms, by, to] of MOVES) { const e = settle(Math.min(1, t / ms)); if (t < ms) return [n + (to - n) * e, q + by * e]; t -= ms; q += by; n = to; } return [n, q]; };
  const draw = p => { // p goes 0 to 1 over one loop
    const [a, b] = pose(p), h = ease(held), near = a + (1 - a) * h, quarters = b * (1 - h), up = settle(Math.min(1, built / .65)), turn = Math.PI / 4 + Math.PI / 2 * quarters;
    sn = Math.sin(turn); cs = Math.cos(turn); k = Math.min(W / 18.2, H / 12.6) * (1 + near * 1.05); tx = 6 + near * 2.6; ty = 6 + near * 3; cy = H * (.53 + near * .09);
    c.clearRect(0, 0, W, H);
    const lo = -T, hi = 12 + T, z = -.75, ring = z => [P(lo, lo, z), P(hi, lo, z), P(hi, hi, z), P(lo, hi, z)];
    poly(ring(-2), 'rgb(35 48 60/.08)');
    if (cs > 0) poly([P(lo, hi), P(hi, hi), P(hi, hi, z), P(lo, hi, z)], side(0, 1, 1)); else poly([P(lo, lo), P(hi, lo), P(hi, lo, z), P(lo, lo, z)], side(0, -1, 1));
    if (sn > 0) poly([P(hi, lo), P(hi, hi), P(hi, hi, z), P(hi, lo, z)], side(1, 0, 1)); else poly([P(lo, lo), P(lo, hi), P(lo, hi, z), P(lo, lo, z)], side(-1, 0, 1));
    poly(ring(0), '#fff', '#98a1aa', 1); poly([P(6, 6), P(12, 6), P(12, 12), P(6, 12)], '#dff1f4');
    for (const [a, b] of [[[6, 0], [6, 12]], [[0, 6], [12, 6]]]) poly([P(...a), P(...b)], 0, '#b1b8c0', 1);
    // the outside walls nearest to you sink, so every room stays open to look into
    const walls = [...inner, ...outer.map(([x, y, w, d, nx, ny]) => [x, y, w, d, .12 + .78 * ease(.5 - (nx * sn + ny * cs) * 2.2)])].map(b => [...b, 1]), all = [...walls, ...goods].map(([x, y, w, d, h, wall]) => [x, y, w, d, Math.max(.01, h * up), wall]);
    c.beginPath(); // one path, so shadows that meet don't get darker
    const lim = v => Math.min(12, v);
    for (const [x, y, w, d, h] of all) { const X = x + w, Y = y + d, a = lim(X + h * .8), b = lim(Y + h * .35), q = [P(x, y), P(X, y), P(a, Math.min(y + h * .35, b)), P(a, b), P(Math.min(x + h * .8, a), b), P(x, Y)]; const s = q.reduce((t, v, i) => { const n = q[(i + 1) % 6]; return t + v[0] * n[1] - n[0] * v[1]; }, 0); (s < 0 ? q.reverse() : q).forEach((v, i) => i ? c.lineTo(...v) : c.moveTo(...v)); c.closePath(); }
    c.fillStyle = 'rgb(35 48 60/.15)'; c.fill();
    for (const [x, y, name] of lamps) { const [X, Y] = P(x, y); c.globalAlpha = .13; oval(X, Y, 1.84 * k, name ? '#4eb8c9' : '#232325'); oval(X, Y, .92 * k, name ? '#4eb8c9' : '#232325'); c.globalAlpha = 1; }
    far(all).forEach(box);
    [...lamps].sort((a, b) => (a[0] - b[0]) * sn + (a[1] - b[1]) * cs).forEach((l, i) => { const t = settle(Math.min(1, Math.max(0, (built - .4 - i * .05) / .35))); if (!t) return; c.save(); c.globalAlpha = t; c.translate(0, (t - 1) * 2.5 * k); lamp(l); c.restore(); });
  };
  // it builds once, then loops. A pointer on any hero card brings it in on M5 and keeps it there until the pointer leaves
  let pos = 0, last = 0, run = 0, hold = 0;
  const frame = t => { if (!run) return; const d = Math.min(50, t - (last || t)); last = t; if (built < 1) built = Math.min(1, built + d / 1400); else if (!hold && !held) pos = (pos + d / LOOP) % 1; held = Math.min(1, Math.max(0, held + (hold ? d : -d) / 600)); draw(pos); requestAnimationFrame(frame); };
  new ResizeObserver(() => { const r = devicePixelRatio > 1 ? 2 : 1.5; W = el.clientWidth; H = el.clientHeight; el.width = W * r; el.height = H * r; c.setTransform(r, 0, 0, r, 0, 0); draw(pos); }).observe(el);
  if (!calm) new IntersectionObserver(([e]) => { const was = run; run = e.isIntersecting ? 1 : 0; if (run && !was) { last = 0; setTimeout(() => requestAnimationFrame(frame), built ? 0 : 650); } }).observe(el);
  if (!calm && matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.fl,.cuts>div').forEach(e => { e.addEventListener('pointerenter', () => hold = 1); e.addEventListener('pointerleave', () => hold = 0); });
  }
  el.at = (p, b = 1, h = 0) => { run = 0; built = b; held = h; pos = p; draw(p); }; // for checking one moment
})();
