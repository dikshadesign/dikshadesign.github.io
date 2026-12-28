(() => {
  const { $, wait, go, roll, money, glass, start, calm } = Stage;
  const P = { x: 'M18 6 6 18M6 6l12 12', back: 'm12 19-7-7 7-7M19 12H5', check: 'M20 6 9 17l-5-5', torch: 'M8 3h8v3l-2 4v11h-4V10L8 6zM8 6h8M12 13v2', cam: 'M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 10a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z', info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8v.01', share: 'M18 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8.2 10.8l7.6-4M8.2 13.2l7.6 4', dots: 'M12 5v.01M12 12v.01M12 19v.01', up: 'm6 15 6-6 6 6', out: 'M11 5H5v14h14v-6M14 4h6v6M20 4l-9 9', heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z', bag: 'M16 10a4 4 0 0 1-8 0M3.1 6h17.8M3.4 5.5a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.700a2 2 0 0 0-.4-1.2l-2-2.700A2 2 0 0 0 17 2H7a2 2 0 0 0-1.600.800z' };
  const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`, SHOE = '<img src="assets/projects/less/sneaker.svg" alt="White PUMA casual sneaker" draggable="false">';
  const G = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>';
  const lg = n => `<span class="lg">${n === 'gpay' ? G : n === 'ajio' || n === 'hdfc' ? `<em>${n.toUpperCase()}</em>` : `<img src="assets/projects/less/logos/${n}.png" alt="" draggable="false">`}</span>`;

  // the rewards. Each keeps the colour of the place it belongs to
  const TK = {
    myntra: { off: 500, at: 'Myntra', rule: 'Not on PUMA', days: 9 }, swiggy: { off: 100, at: 'Swiggy', rule: 'From ₹399', days: 12 },
    hdfc: { off: 250, at: 'HDFC card', rule: 'Shop decides', days: 21 }, puma: { off: 700, at: 'PUMA', rule: 'From ₹2,500', days: 90, code: 'PUMA700' } };
  const tk = (id, attr = '') => { const t = TK[id]; return `<button type="button" class="tk" data-tk="${id}" ${attr} aria-label="${money(t.off)} off, ${t.at}. ${t.rule}">${lg(id)}<b class="n">${money(t.off)}</b><span>${id === 'hdfc' ? 'off with card' : 'off at ' + t.at}</span><small>${t.rule}</small></button>`; };
  const SHOPS = [['myntra', 'Myntra', 2699], ['ajio', 'AJIO', 2648], ['puma', 'PUMA', 2899]], FOOD = [['roll', 'Paneer tikka roll', 189], ['soda', 'Sweet lime soda', 90], ['jamun', 'Gulab jamun', 60]], NEED = 399;
  let S, run = 0;

  const row = (a, b, id = '', c = '') => `<div class="${c}"${c ? ` id="${id}c"` : ''}><dt>${a}</dt><dd class="n" id="${id}">${b}</dd></div>`;
  $('#app').insertAdjacentHTML('afterbegin', `
  <section class="s su" data-s="setup" data-bar="#fff" aria-label="Setting up Less"><div class="top1"><div class="hd1"><span class="wm">less</span><span id="sun"></span></div><div class="big"><b class="n" id="sut">₹0</b><span id="sus"></span></div><div class="mix" id="mix" aria-hidden="true"></div><ul class="leg" id="leg"></ul><ul class="bars" id="bars" hidden></ul><p class="bye" id="bye" hidden></p></div><div class="ask" id="ask"></div><div class="ft1" id="suf"></div></section>
  <section class="s lk" data-s="home" data-bar="#fff" data-foot="#fff" aria-label="Phone"><div class="ck"><p>Thursday, 17 December</p><h1>9:41</h1></div><button type="button" class="wid" id="wid"><span class="mi"></span><span id="widt"></span></button><ul class="nt" id="nt"></ul><div class="tl" aria-hidden="true"><span>${ic('torch')}</span><span>${ic('cam')}</span></div></section>
  <section class="s gp" data-s="gpay" data-bar="#e3e3e3" data-foot="#e3e3e3" aria-label="Google Pay"><div class="hd"><button type="button" class="ib" id="gdone" data-home aria-label="Close">${ic('x')}</button>${lg('puma')}<span><b>PUMA</b><small>Sponsored ${ic('info')}</small></span>${ic('share')}${ic('dots')}</div><div class="scroll"><div class="car"><div id="bay"></div><div class="nx" aria-hidden="true">${SHOE.replace('White PUMA casual sneaker', '')}</div></div><h2>₹700 off</h2><p class="on">on orders above ₹2,500 from PUMA</p><div class="gc"><span id="gcode"></span><button type="button" id="gget"></button></div><div class="dt"><h3>Details</h3>${ic('up')}</div><ul><li>Expires on March 17, 2027</li><li>You earned this by paying your Airtel broadband bill.</li><li>Minimum spend of ₹2,500.</li><li>One use per customer, on puma.com and in the PUMA app.</li><li>May not combine with bank card offers.</li><li>Free delivery on all orders.</li></ul></div><div class="ft"><button type="button" class="hb" id="gred">${ic('out')}Redeem now</button></div></section>
  <section class="s ea" data-s="eats" aria-label="Swiggy"><div class="hd"><button type="button" class="ib" data-home aria-label="Close">${ic('back')}</button>${lg('swiggy')}<span><b>Rolls &amp; Co</b><small>25 minutes to Home</small></span></div><div class="scroll"><ul class="bx" id="food"></ul><dl class="bx">${row('Item total', '', 'esum')}${row('Delivery fee', 'Free')}${row('Coupon', '−₹100', 'ecut', 'cp')}<div class="tt"><dt>To pay</dt><dd class="n" id="etot"></dd></div></dl><dl class="bx">${row('Deliver to', 'Home, Lake View Road')}${row('Pay with', 'Google Pay')}</dl></div><div class="ft"><button type="button" class="hb" id="epay" style="--hc:#d14600">Place order</button></div></section>
  <section class="s my" data-s="shop" aria-label="Myntra"><div class="hd"><button type="button" class="ib" data-home aria-label="Close">${ic('back')}</button><span>Sneakers</span>${ic('bag')}</div><div class="scroll"><div class="pic">${SHOE}<p>4.3 <i>from 2,140 ratings</i></p></div><div class="in"><h2><b>PUMA</b>Casual sneakers, white</h2><p class="pr"><span id="mp" class="n">₹2,699</span></p><p class="rt">MRP <s>₹2,999</s> <b>10% off</b></p><p class="l" style="margin-top:16px">Select size <span>UK</span></p><div class="sz">${[3, 4, 5, 6, 7].map(n => `<button type="button" aria-pressed="false" data-size="${n}" aria-label="UK ${n}">${n}</button>`).join('')}</div><p class="dl">Delivery by Sunday, 20 December. 14 day returns.</p></div></div><div class="ft"><span class="hb ol" aria-hidden="true">${ic('heart')}</span><button type="button" class="hb" id="bag" style="--hc:#cf2a63">Add to bag</button></div></section>
  <section class="s py" data-s="pay" aria-label="PUMA checkout"><div class="hd"><button type="button" class="ib" id="pback" aria-label="Back to Myntra">${ic('back')}</button>Checkout${lg('puma')}</div><div class="pd">${SHOE}<span><b>Casual sneakers</b><small id="psz"></small></span><span class="n" style="flex:none">₹2,899</span></div><div class="scroll"><p>Discount code</p><div class="cd" id="cd"><span id="code"></span><em>Applied</em></div><dl>${row('Subtotal', '₹2,899')}${row('Delivery', 'Free')}${row('PUMA700', '−₹700', 'pcut', 'cp')}<div class="tt"><dt>Total</dt><dd class="n" id="ptot"></dd></div></dl><p class="no" id="pno"></p></div><div class="ft"><button type="button" class="hb" id="place" style="--hc:#111">Place order</button></div></section>
  <div class="ov" id="ov"><button type="button" class="veil" id="veil" aria-label="Close Less" tabindex="-1"></button><div class="und" id="und" role="status"><span></span><button type="button" id="undo">Undo</button></div>
    <div class="bl gone" id="bl"><i class="fl"></i><div class="gl"><i class="mi"></i></div><i class="sl"></i><span id="blt" aria-hidden="true"></span><span id="bla" aria-hidden="true"></span><button type="button" id="blb"></button><div class="pn" id="pn"></div></div></div>`);

  // ---------- the body of the minus: one shape on springs, so it can be grabbed, thrown or reshaped at any moment
  const bl = $('#bl'), pn = $('#pn'), ov = $('#ov'), KEYS = ['x', 'y', 'w', 'h'], B = { x: 196, y: 300, w: 40, h: 40 }, V = { x: 0, y: 0, w: 0, h: 0 }, T = { ...B };
  let mode = 'gone', ph = 0, tw = 0, ticking = 0, held = false, last = 0, later = 0, small = '', mini = false;
  const H = () => glass.offsetHeight, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), scale = () => glass.getBoundingClientRect().width / 393;
  const at = el => { const r = el.getBoundingClientRect(), g = glass.getBoundingClientRect(), k = g.width / 393; return { x: (r.left - g.left) / k, y: (r.top - g.top) / k, w: r.width / k, h: r.height / k }; };
  const paint = () => {
    const w = Math.max(20, B.w), h = Math.max(20, B.h);
    bl.style.width = w + 'px'; bl.style.height = h + 'px'; bl.style.borderRadius = Math.min(h / 2, mode === 'panel' ? 24 : mode === 'gone' ? 22 : 14) + 'px';
    bl.style.transform = `translate(${B.x - w / 2}px,${B.y - h / 2}px)`;
  };
  const tick = t => {
    const dt = Math.min(.032, (t - last) / 1000 || .016) / 2, wide = mode === 'panel', K = wide ? 240 : 300, C = wide ? 31 : 34; last = t; let live = held;
    for (let n = 0; n < 2; n++) for (const k of KEYS) { if (held && (k === 'x' || k === 'y')) continue; V[k] += (K * (T[k] - B[k]) - C * V[k]) * dt; B[k] += V[k] * dt; if (Math.abs(V[k]) > 4 || Math.abs(T[k] - B[k]) > .2) live = true; }
    paint(); if (live) ticking = requestAnimationFrame(tick); else { ticking = 0; for (const k of KEYS) { V[k] = 0; B[k] = T[k]; } paint(); }
  };
  const move = () => { if (calm) { Object.assign(B, T); paint(); } else if (!ticking) { last = performance.now(); ticking = requestAnimationFrame(tick); } };
  const seat = () => { // one place for everything: the bottom, right above the shop's own button
    if (mode === 'panel') Object.assign(T, { x: 196.5, w: 361, h: ph, y: H() - 16 - ph / 2 });
    else if (mode === 'gone') { const w = S.home && Stage.now === 'home' ? at($('#wid')) : null; Object.assign(T, w ? { x: w.x + w.w / 2, y: w.y + w.h / 2, w: w.w, h: w.h } : { y: T.y + 16 }); }
    else {
      const wide = bl.classList.contains('wide') || mode === 'cta', f = $('.s.on .ft'), low = wide || !f ? H() - 60 : f.offsetTop - (Stage.now === 'gpay' ? 0 : 10);
      T.h = mode === 'slot' ? 60 : mode === 'cta' ? 50 : 48; T.w = wide ? (mode === 'cta' ? 305 : 341) : mini ? 40 + tw : 361; T.x = mini ? 377 - T.w / 2 : 196.5; T.y = low - T.h / 2;
    } move();
  };
  const wear = m => { // it never sits around: it slides up when it can help, and back down when it is done
    const was = mode, c = m.split(' '); if (c[0] !== 'tip' && c[0] !== 'gone') mini = false; m = mode = c[0]; bl.classList.remove('tip', 'slot', 'panel', 'gone', 'cta', 'wide'); bl.classList.add(...c); pn.inert = m !== 'panel'; $('#blb').inert = m === 'gone' || m === 'slot'; seat();
    if (was === 'gone' && m !== 'gone') { const w = m === 'panel' && Stage.now === 'home' ? at($('#wid')) : null; Object.assign(B, w ? { x: w.x + w.w / 2, y: w.y + w.h / 2, w: w.w, h: w.h } : { ...T, y: T.y + 24 }); for (const k of KEYS) V[k] = 0; if (calm) Object.assign(B, T); paint(); move(); }
  };
  const label = t => { $('#blb').setAttribute('aria-label', t); };
  const leave = () => { clearTimeout(later); wear('gone'); };
  const tip = (text, short, ms = 0, act = '') => { // says one short thing; with a time it then shrinks to the short form, or goes
    clearTimeout(later); if (S.hide.has(Stage.now)) return; const t = $('#blt'); t.innerHTML = text.replace(/^₹[\d,]+/, '<b>$&</b>'); tw = t.offsetWidth; mini = /^₹[\d,]+$/.test(text); $('#bla').textContent = act; wear('tip'); label('Less: ' + text + (act ? '. ' + act : '')); if (ms) later = setTimeout(() => { if (mode !== 'tip' || held) return; short ? tip(short) : leave(); }, ms);
  };
  const offer = () => tip('₹700 off at PUMA', '', 0, 'Keep');

  // ---------- tickets in and out of the slot
  const anim = (el, f, ms, easing = 'cubic-bezier(.65,0,.35,1)') => el.animate(f, { duration: calm ? 1 : ms, easing, fill: 'forwards' }).finished.catch(() => {});
  const lift = el => { const a = at(el), c = el.cloneNode(true); c.removeAttribute('id'); c.classList.remove('up'); c.classList.add('fly'); c.style.cssText += `;transform:none;transition:none;left:${a.x}px;top:${a.y}px;width:${a.w}px;height:${a.h}px;font-size:${getComputedStyle(el).fontSize}`; c.inert = true; ov.append(c); return [c, a]; };
  const swallow = async (el, held2) => {
    const [c, a] = held2 || lift(el), from = c.style.transform || 'none'; el.style.visibility = 'hidden'; wear('slot'); const s = 66 / a.w, dx = T.x - a.x - a.w / 2, dy = T.y - a.h * s / 2 - a.y - a.h / 2, f = y => `translate(${dx}px,${dy + y}px) scale(${s})`;
    await anim(c, [{ transform: from }, { transform: f(0) }], held2 ? 300 : 440); await anim(c, [{ transform: f(0), clipPath: 'inset(0 0 0 0)' }, { transform: f(a.h * s), clipPath: 'inset(0 0 100% 0)' }], 300, 'cubic-bezier(.4,0,.6,1)'); c.remove(); gulp();
  };
  const gulp = () => { V.w += 90; V.h -= 60; move(); };
  const spit = async (id, target) => {
    wear('slot'); await wait(calm ? 0 : 380); const d = document.createElement('div'); d.innerHTML = tk(id); const c = d.firstChild; c.classList.add('fly', 'own'); c.inert = true; c.style.cssText += `;font-size:12px;left:${T.x - 60}px;top:${T.y - 144}px`; ov.append(c);
    const s = 66 / 120, h = 144 * s, base = y => `translate(0,${144 / 2 - h / 2 + y}px) scale(${s})`; await anim(c, [{ transform: base(h), clipPath: 'inset(0 0 100% 0)' }, { transform: base(0), clipPath: 'inset(0 0 0 0)' }], 320, 'cubic-bezier(.22,1,.36,1)'); gulp();
    const b = at(target), dx = b.x + b.w / 2 - T.x, dy = b.y + b.h / 2 - (T.y - 76.8); await anim(c, [{ transform: base(0), opacity: 1 }, { transform: `translate(${dx * .6}px,${dy * .6 - 30}px) scale(.62)`, opacity: 1, offset: .55 }, { transform: `translate(${dx}px,${dy}px) scale(.24)`, opacity: 0 }], 560); c.remove();
  };

  // ---------- what opens out of it
  const open = (html, h, kind = 'panel') => { clearTimeout(later); pn.innerHTML = html; ph = Math.min(pn.offsetHeight, H() - 84); $('#veil').classList.toggle('on', kind === 'panel'); wear(kind); const s = $('.s.on'); if (s) s.inert = true; if (!Stage.quiet) setTimeout(() => { if (mode === kind) $('.top button', pn)?.focus({ preventScroll: true }); }, 60); };
  const shut = () => { $('#veil').classList.remove('on'); const s = $('.s.on'); if (s) s.inert = false; const n = Stage.now; n === 'shop' && S.found ? tip('₹500') : n === 'eats' && !S.off ? cart() : leave(); if (!Stage.quiet) $(n === 'home' ? '#wid' : '#blb').focus({ preventScroll: true }); };
  const TOP = `<div class="top"><span class="wm">less</span><button type="button" class="ib" data-shut aria-label="Close">${ic('x')}</button></div>`;
  const many = n => n === 1 ? '1 reward' : n + ' rewards';
  const mine = () => Object.keys(TK).filter(k => S.has.has(k)).sort((a, b) => TK[a].days - TK[b].days), worth = () => mine().reduce((n, k) => n + TK[k].off, 0);
  const pocket = () => { // every reward you hold, the one that runs out first on top
    const L = mine(); S.look = 0; open(`${TOP}<div class="big"><b class="n">${money(worth())}</b><span>${L.length ? 'waiting in ' + many(L.length) : 'Nothing yet. Rewards you earn will wait here.'}</span></div><div class="wal">${L.map((k, i) => { const t = TK[k]; return `<button type="button" class="wt" data-wt="${i}"><span class="r">${lg(k)}<span>${t.at}<small>${t.days} days left</small></span><b class="n">${money(t.off)}</b></span><dl><div><dt>Works</dt><dd>${{ myntra: 'above ₹1,999, not on PUMA', swiggy: 'from ₹399', hdfc: 'if the shop allows it', puma: 'from ₹2,500' }[k]}</dd></div><div><dt>From</dt><dd>${{ myntra: 'your Myntra account', swiggy: 'your Swiggy account', hdfc: 'HDFC Bank offers', puma: 'Google Pay' }[k]}</dd></div></dl></button>`; }).join('')}</div>`, 640); stack();
  };
  const stack = () => { const n = pn.querySelectorAll('.wt').length; $('.wal', pn).style.height = n ? n * 68 + 80 + 'px' : 0; ph = Math.min(H() - 84, pn.offsetHeight); seat(); pn.querySelectorAll('.wt').forEach((w, i) => { w.style.setProperty('--y0', i * 68 + (i > S.look ? 80 : 0) + 'px'); w.setAttribute('aria-expanded', i === S.look); }); };

  const cost = id => SHOPS.find(s => s[0] === id)[2] - (id === 'puma' && S.on.has('puma') ? 700 : 0); // each bar is as long as the price
  const prices = () => {
    S.has.add('puma'); S.on = new Set(); open(`${TOP}<div class="big" id="bg"><b class="n" id="bn">₹2,699</b><span id="bw">on Myntra, where you are</span></div>
      <div class="lanes">${SHOPS.map(([k, name]) => `<div class="ln" id="ln-${k}"><div class="t">${lg(k)}<span>${name}</span>${k === 'puma' ? '<span class="cut">−₹700</span>' : ''}<span class="n"></span></div><div class="br"><i></i>${k === 'puma' ? '<div class="g"></div>' : ''}</div></div>`).join('')}</div>
      <p class="msg" id="msg" role="status"></p><div class="tray">${['myntra', 'puma', 'hdfc'].filter(k => S.has.has(k)).map(k => tk(k, 'data-drag="price" aria-pressed="false"')).join('')}</div><button type="button" class="btn" id="pgo"></button>`, 624); weigh('Same sneakers, three shops. Drag a reward onto the prices.');
  };
  const weigh = msg => {
    const best = cost('puma') < 2699, n = best ? cost('puma') : 2699, g = $('.g', pn), maybe = cost('puma') - 250;
    SHOPS.forEach(([k]) => { const l = $('#ln-' + k), c = cost(k); $('.br i', l).style.transform = `scaleX(${c / 2899})`; $('.t .n', l).textContent = money(c); l.classList.toggle('lo', k === 'puma' && best); });
    g.classList.toggle('on', S.on.has('hdfc')); g.style.transform = `translateX(${maybe / 2899 * 273}px)`; $('#bg').classList.toggle('win', best); const b = $('#bn'); if (!b.dataset.v) b.dataset.v = 2699; if (+b.dataset.v !== n) roll(b, n, 900); $('#bw').textContent = best ? 'at PUMA, delivery included' : 'on Myntra, where you are';
    const c = $('#pgo'); c.textContent = best ? 'Buy at PUMA' : 'Stay on Myntra'; c.classList.toggle('lt', !best); $('#msg').textContent = msg;
  };
  const use = async (el, h) => { // a ticket is dropped on the prices, or tapped
    const k = el.dataset.tk, id = run, maybe = () => S.on.has('hdfc') ? ` Maybe ${money(cost('puma') - 250)}, if PUMA takes the card offer too.` : ''; if (el.dataset.busy) return;
    if (S.on.has(k)) { S.on.delete(k); el.setAttribute('aria-pressed', false); return weigh('Taken off.' + maybe()); }
    if (k === 'myntra') { if (h) { await anim(h[0], [{ transform: h[0].style.transform }, { transform: 'none' }], 320, 'cubic-bezier(.22,1,.36,1)'); h[0].remove(); el.style.opacity = ''; if (id !== run || mode !== 'panel') return; } el.classList.remove('no-no'); void el.offsetWidth; el.classList.add('no-no'); return weigh('Myntra doesn’t allow this one on PUMA shoes.'); }
    el.dataset.busy = 1; const [c, a] = h || lift(el), b = at($('#ln-puma .lg')); el.style.opacity = ''; S.on.add(k); el.setAttribute('aria-pressed', true);
    await anim(c, [{ transform: c.style.transform || 'none', opacity: 1 }, { transform: `translate(${b.x + b.w / 2 - a.x - a.w / 2}px,${b.y + b.h / 2 - a.y - a.h / 2}px) scale(.3)`, opacity: .2 }], 360); c.remove(); delete el.dataset.busy; if (id !== run || mode !== 'panel') return;
    weigh(k === 'puma' ? 'The reward you kept from Google Pay. ₹500 less than here.' + maybe() : `Could be ${money(cost('puma') - 250)}. PUMA decides at checkout, so it isn’t counted yet.`);
  };

  // ---------- the apps underneath
  const lock = () => {
    const c = (k, l, a, b, w) => `<li><button type="button" data-open="${k}">${lg(l)}<b>${a}</b><time>${S.done[k] ? 'now' : w}</time><small>${S.done[k] || b}</small></button></li>`; $('#widt').textContent = mine().length ? `${money(worth())} in ${many(mine().length)}` : 'No rewards yet';
    $('#nt').innerHTML = c('gpay', 'gpay', 'Google Pay', 'Broadband paid. You earned a reward', '9 min ago') + c('eats', 'swiggy', 'Swiggy', 'Your dinner is still in the cart', '26 min ago') + c('shop', 'myntra', 'Myntra', 'The PUMA sneakers you liked are back', '1 h ago');
  };
  const reward = () => { // the offer as Google Pay shows it. The picture is the thing you hand to Less
    const kept = S.has.has('puma'), open = kept || S.code; $('#bay').innerHTML = `<button type="button" class="ofr" ${kept ? 'disabled' : 'id="gtk" data-drag="slot"'} aria-label="${kept ? '₹700 off at PUMA, kept in Less' : '₹700 off at PUMA. Keep it in Less'}"><i class="n">1/5</i>${SHOE}</button>`;
    $('#gcode').textContent = open ? 'PUMA700' : '••••••••••••'; $('#gcode').setAttribute('aria-label', open ? 'PUMA700' : 'Hidden code'); $('#gget').textContent = kept ? 'Kept in Less' : open ? 'Copy' : 'Get code'; $('#gget').disabled = kept;
  };
  const keep = async (el, h) => {
    if (el.dataset.busy) return; el.dataset.busy = 1; const id = run; clearTimeout(later); await swallow(el, h); if (id !== run) return; S.has.add('puma'); S.done.gpay = '₹700 off at PUMA, kept in Less'; if (Stage.now === 'home') lock(); await wait(260); if (id !== run || Stage.now !== 'gpay') return;
    reward(); $('.ofr').animate([{ opacity: 0 }, { opacity: 1 }], calm ? 1 : 400); tip('You’ll see it at PUMA', '', 2600);
  };
  const cart = () => {
    const sum = FOOD.reduce((n, f) => n + f[2] * S.q[f[0]], 0), need = NEED - sum, d = NEED - 100 - sum; $('#esum').textContent = money(sum); $('#epay').disabled = !sum;
    FOOD.forEach(([k]) => { const e = $(`[data-food="${k}"]`); $('span', e).textContent = S.q[k]; e.classList.toggle('zero', !S.q[k]); });
    bl.style.setProperty('--p', Math.min(100, sum / NEED * 100)); const say = () => sum < 200 ? leave() : tip(d > 0 ? `${money(need)} more food for ${money(d)}` : `Add ${money(need)}, pay ${money(-d)} less`), tot = () => { const t = $('#etot'), v = sum - (S.off ? 100 : 0); if (t.dataset.v) roll(t, v, 500); else { t.dataset.v = v; t.textContent = money(v); } };
    if (need <= 0 && !S.off) { S.off = true; const id = run; tot0(sum); (async () => { await wait(calm ? 0 : 420); if (id !== run || !S.off || Stage.now !== 'eats') return; if (!S.hide.has('eats')) { bl.classList.remove('ring'); await spit('swiggy', $('#etot')); } if (id !== run || !S.off || Stage.now !== 'eats') return; $('#ecutc').classList.add('on'); tot2(); tip('₹100 off, done', '', 2600); })(); }
    else if (need > 0) { S.off = false; $('#ecutc').classList.remove('on'); bl.classList.add('ring'); tot(); if (!S.wait) say(); } else if ($('#ecutc').classList.contains('on')) tot();
  };
  const tot0 = v => roll($('#etot'), v, 400), tot2 = () => roll($('#etot'), FOOD.reduce((n, f) => n + f[2] * S.q[f[0]], 0) - 100, 700);
  const check = async n => { // a size makes it an exact match, so now it can look
    const id = run; S.size = n; S.found = false; glass.querySelectorAll('[data-size]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.size === n)); leave(); await wait(900); if (id !== run || S.size !== n || Stage.now !== 'shop' || mode === 'panel') return;
    S.found = true; tip('₹500 less at PUMA', '₹500', 4200, 'Compare');
  };
  const checkout = async () => {
    const id = run, ok = () => id === run && Stage.now === 'pay', hid = S.on.has('hdfc'); $('#psz').textContent = `White, UK ${S.size}`; $('#cd').classList.remove('on'); $('#code').textContent = ''; $('#pcutc').classList.remove('on'); $('#pno').textContent = ''; $('#place').innerHTML = 'Place order'; $('#place').disabled = true; const t = $('#ptot'); t.dataset.v = 2899; t.textContent = '₹2,899';
    await wait(620); if (!ok()) return; await spit('puma', $('#cd')); if (!ok()) return; for (const c of 'PUMA700') { $('#code').textContent += c; await wait(calm ? 0 : 55); if (!ok()) return; }
    $('#cd').classList.add('on'); $('#pcutc').classList.add('on'); roll(t, 2199, 900); $('#pno').textContent = hid ? 'PUMA didn’t take the HDFC offer with this code.' : ''; $('#place').disabled = false; await wait(500); if (ok()) tip('₹500 less than on Myntra', '', 3400);
  };
  const finish = async () => {
    const id = run, ok = () => id === run && Stage.now === 'pay'; $('#place').disabled = true; $('#place').innerHTML = 'Order placed'; leave(); await wait(600); if (!ok()) return; S.has.delete('puma'); S.done.shop = 'Sneakers ordered from PUMA for ₹2,199';
    $('#veil').classList.add('on', 'paper'); glass.style.setProperty('--sb', '#fff'); glass.style.setProperty('--hb', '#fff'); $('.s.on').inert = true; wear('slot wide'); await wait(calm ? 0 : 480); if (!ok()) return;
    const r = document.createElement('div'); r.className = 'rc'; r.innerHTML = `<p><span class="wm">less</span><span>17 December</span></p>${SHOE}<p><span>On Myntra</span><span class="n">₹2,699</span></p><p><span>At PUMA, with your reward</span><span class="n">₹2,199</span></p><div class="ln2"><b class="n">₹500</b><p><span>less, for the same shoes</span></p></div>`; ov.append(r); const h = r.offsetHeight; r.style.top = T.y - h + 'px';
    await anim(r, [{ transform: `translateY(${h}px)`, clipPath: 'inset(0 0 100% 0)' }, { transform: 'none', clipPath: 'inset(0 0 0 0)' }], 1300, 'cubic-bezier(.45,.05,.25,1)'); if (!ok()) return; gulp(); await wait(260); if (!ok()) return;
    const up = Math.max(48, (T.y - 40 + 48 - h) / 2) - (T.y - h); anim(r, [{ transform: 'none' }, { transform: `translateY(${up}px)` }], 700, 'cubic-bezier(.22,1,.36,1)'); $('#blt').textContent = 'Done'; label('Done'); wear('cta'); if (!Stage.quiet) $('#blb').focus({ preventScroll: true });
  };

  // ---------- setting it up, once. Every answer that finds a reward adds a strip as long as the reward is worth
  const APPS = [['myntra', 'Myntra'], ['swiggy', 'Swiggy'], ['gpay', 'Google Pay'], ['amazon', 'Amazon'], ['flipkart', 'Flipkart'], ['nykaa', 'Nykaa'], ['zomato', 'Zomato'], ['ajio', 'AJIO'], ['meesho', 'Meesho']], BANKS = [['hdfc', 'HDFC Bank', '#1c3f7c'], ['sbi', 'State Bank of India', '#2a6f9e'], ['axis', 'Axis Bank', '#7d2447'], ['icici', 'ICICI Bank', '#9a4a26']], FULL = 850;
  const pick = (k, body, c = '') => `<button type="button" data-pick="${k}" aria-pressed="${S.pick.has(k)}"${c}>${body}<span class="tick">${ic('check')}</span></button>`;
  const step = n => {
    S.step = n; const su = $('.su'); su.classList.toggle('end', n > 3); glass.style.setProperty('--hb', n > 3 ? '#fff' : 'var(--ink)'); $('#sun').textContent = n > 3 ? '' : n + ' of 3'; $('#bars').hidden = $('#bye').hidden = n < 4;
    $('#ask').innerHTML = [, `<h2 tabindex="-1">Where do you shop?</h2><p class="sub">Less will only appear in the apps you pick.</p><div class="apps">${APPS.map(([k, name]) => pick(k, `${lg(k)}<span>${name}</span>`)).join('')}</div>`,
      `<h2 tabindex="-1">Which cards do you have?</h2><p class="sub">Just the bank, for its offers. Less never asks for a card number.</p><div class="bank">${BANKS.map(([k, name, c]) => pick(k, name, ` style="--c:${c}"`)).join('')}</div>`,
      `<h2 tabindex="-1">Let Less appear over these apps?</h2><div class="demo" aria-hidden="true">${SHOE}<p>₹2,699</p><i>₹500 less at PUMA<span>Compare</span></i></div><ul><li>${ic('check')}It reads the price and size on the page</li><li>${ic('x')}It never pays or sees a card number</li></ul>`][n] || '';
    $('#suf').innerHTML = [, '<button type="button" class="btn" data-step="2">Next</button>', '<button type="button" class="btn lt" data-step="1">Back</button><button type="button" class="btn" data-step="3">Next</button>', '<button type="button" class="btn lt" id="deny">Not now</button><button type="button" class="btn" id="allow">Allow</button>', '<button type="button" class="btn" id="bye1">Close Less</button>'][n];
    if (n === 4) { const L = mine().sort((a, b) => TK[b].off - TK[a].off); $('#bars').innerHTML = L.map((k, i) => `<li style="--d:${i}">${lg(k)}<span>${TK[k].at}<small>${TK[k].days} days left</small></span><b class="n">${money(TK[k].off)}</b></li>`).join(''); $('#bye').textContent = S.allow ? 'That was the setup. Less now stays out of sight until one of these can lower a price.' : 'Less will keep your rewards, but won’t appear over other apps until you turn it on.'; }
    tally(); if (!Stage.quiet && S.moved) $('.su h2, #bye1')?.focus({ preventScroll: true }); S.moved = true;
  };
  const tally = () => { // what has been found so far
    const L = ['myntra', 'swiggy', 'hdfc'].filter(k => S.pick.has(k)); for (const k of ['myntra', 'swiggy', 'hdfc']) S.has[S.pick.has(k) ? 'add' : 'delete'](k); let x = 0; const m = $('#mix'), u = 346 / FULL;
    for (const box of [m, $('#leg')]) box.querySelectorAll('[data-k]').forEach(e => { if (!L.includes(e.dataset.k)) e.remove(); });
    L.forEach(k => { let e = $(`[data-k="${k}"]`, m); const w = TK[k].off * u - 2; if (!e) { m.insertAdjacentHTML('beforeend', `<span class="sg" data-k="${k}" style="width:${w}px;transform:translateX(${x - w}px)"></span>`); e = m.lastChild; void e.offsetWidth; $('#leg').insertAdjacentHTML('beforeend', `<li data-k="${k}">${lg(k)}<span class="n">${money(TK[k].off)}</span></li>`); } e.style.transform = `translateX(${x}px)`; x += w + 3; });
    const t = $('#sut'); if (!t.dataset.v) t.dataset.v = 0; roll(t, worth(), 600); $('#sus').textContent = L.length ? (S.step > 3 ? 'waiting in ' : 'found in ') + many(L.length) : S.pick.size ? 'no rewards in these yet' : 'found so far'; const b = $('#suf [data-step="2"]'); if (b) b.disabled = !APPS.some(([k]) => S.pick.has(k));
  };
  const NAMES = { gpay: 'Google Pay', eats: 'Swiggy', shop: 'Myntra' };
  const sweep = () => ov.querySelectorAll('.fly,.rc').forEach(f => f.remove());
  const enter = (n, f) => $(`.s[data-s="${n}"]`).addEventListener('enter', () => { glass.dataset.now = n; const id = run; sweep(); bl.classList.remove('ring'); $('#und').classList.remove('on'); $('#veil').classList.remove('on', 'paper'); S.home = false; leave(); if (NAMES[n] && S.never.has(n)) note(`Less is off in ${NAMES[n]}`, 'Turn on'); f(id, () => id === run && Stage.now === n); });
  enter('setup', () => { delete $('#sut').dataset.v; $('#mix').innerHTML = $('#leg').innerHTML = ''; step(S.step); });
  enter('home', () => { S.home = true; lock(); });
  enter('gpay', async (id, ok) => { reward(); await wait(900); if (!ok() || S.has.has('puma')) return; offer(); });
  enter('eats', async (id, ok) => { delete $('#etot').dataset.v; $('#ecutc').classList.toggle('on', S.off); S.wait = true; cart(); await wait(1000); S.wait = false; if (ok() && !S.off) cart(); });
  enter('shop', async (id, ok) => { if (!S.size) $('.my .scroll').scrollTop = 0; await wait(500); if (ok() && S.size) check(S.size); });
  enter('pay', checkout);
  $('#food').innerHTML = FOOD.map(([k, n, p]) => `<li><i class="vg"></i><span><b>${n}</b><small class="n">${money(p)}</small></span><div class="stp" data-food="${k}"><button type="button" data-g="−" data-q="${k},-1" aria-label="One less ${n}"></button><span class="n" aria-live="polite"></span><button type="button" data-g="+" data-q="${k},1" aria-label="Add ${n}"></button></div></li>`).join('');
  addEventListener('resize', () => { if (S) seat(); });

  // ---------- fingers: everything that can be dragged can also be tapped
  let dragged = false;
  const drag = (el, e, h) => {
    if (e.button || held) return; const k = scale(), x0 = e.clientX, y0 = e.clientY; let on = false, px = x0, py = y0, pt = performance.now(), vx = 0, vy = 0; dragged = false; try { el.setPointerCapture(e.pointerId); } catch { /* a played finger has no pointer to capture */ }
    const mv = q => { if (q.pointerId !== e.pointerId) return; const n = performance.now(), dt = Math.max(1, n - pt) / 1000, dx = (q.clientX - x0) / k, dy = (q.clientY - y0) / k; if (!on) { if (Math.hypot(dx, dy) < 6) return; on = dragged = true; h.start?.(); } vx = vx * .6 + (q.clientX - px) / k / dt * .4; vy = vy * .6 + (q.clientY - py) / k / dt * .4; px = q.clientX; py = q.clientY; pt = n; h.move(dx, dy, vx, vy); };
    const up = q => { if (q.pointerId !== e.pointerId) return; for (const n of ['pointermove', 'pointerup', 'pointercancel']) el.removeEventListener(n, n === 'pointermove' ? mv : up); if (on) { if (performance.now() - pt > 90) vx = vy = 0; h.end(vx, vy, q.type === 'pointercancel'); setTimeout(() => { dragged = false; }, 0); } };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  };
  ov.addEventListener('pointerdown', e => {
    if (e.target.closest('.top') && !e.target.closest('button')) return drag(e.target.closest('.top'), e, { move: (x, y) => { T.y = H() - 16 - ph / 2 + (y > 0 ? y : y * .15); move(); }, end: (x, y) => { const far = T.y - (H() - 16 - ph / 2); far > 110 || y > 500 ? shut() : seat(); } });
    if (!e.target.closest('#blb') || mode !== 'tip') return; let x0; const s = $('#blb'); // a flick sideways sends it away
    drag(s, e, { start: () => { clearTimeout(later); held = true; x0 = B.x; move(); }, move: (x, y, vx) => { B.x = T.x = x0 + x; V.x = vx; if (calm) paint(); }, end: (vx, vy, off) => { held = false; if (!off && (Math.abs(B.x - x0) > 70 || Math.abs(vx) > 500)) return hide(Math.sign(B.x - x0)); seat(); } });
  });
  const hide = to => { const n = Stage.now; if (!NAMES[n]) return leave(); S.hide.add(n); wear('gone'); T.x = B.x + to * 260; move(); note(`Hidden in ${NAMES[n]} today`, 'Undo'); };
  let gone = 0; const note = (text, act) => { $('#und span').textContent = text; $('#undo').textContent = act; $('#und').classList.add('on'); clearTimeout(gone); gone = setTimeout(() => $('#und').classList.remove('on'), 6000); };
  glass.addEventListener('pointerdown', e => {
    const el = e.target.closest('[data-drag]'); if (!el || el.dataset.busy || el.getAttribute('aria-pressed') === 'true') return; const slot = el.dataset.drag === 'slot';
    let h; const id = run; drag(el, e, {
      start: () => { h = lift(el); el.style.opacity = 0; if (slot && !S.hide.has('gpay')) { clearTimeout(later); wear('slot'); } },
      move: (x, y) => { const a = h[1], d = slot ? Math.abs(a.y + a.h / 2 + y - T.y) : 1e3; h[0].style.transform = `translate(${x}px,${y}px) rotate(${clamp(x * .02, -3, 3)}deg) scale(${clamp(d / 420, .3, 1)})`; },
      end: (vx, vy, off) => {
        const a = at(h[0]), hit = slot ? (a.y + a.h / 2 > T.y - 170 || vy > 700) && !S.hide.has('gpay') : a.y + a.h / 2 < at($('.tray')).y - 6 || vy < -700; if (id !== run) return h[0].remove();
        if (hit && !off) return slot ? keep(el, h) : use(el, h);
        anim(h[0], [{ transform: h[0].style.transform }, { transform: 'none' }], 320, 'cubic-bezier(.22,1,.36,1)').then(() => { h[0].remove(); el.style.opacity = ''; }); if (slot && !S.hide.has('gpay')) offer();
      }
    });
  });
  glass.addEventListener('keydown', e => { if (e.key === 'Escape' && mode === 'panel') shut(); });
  glass.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || dragged) return; const d = b.dataset;
    if (d.open) go(d.open, 'pop'); else if ('home' in d) go('home', 'back'); else if ('shut' in d || b.id === 'veil') shut();
    else if (d.q) { const [k, n] = d.q.split(','); S.q[k] = clamp(S.q[k] + +n, 0, 9); cart(); } else if (d.size) check(+d.size); else if (d.wt) { S.look = +d.wt; stack(); }
    else if (d.pick) { const on = !S.pick.has(d.pick); S.pick[on ? 'add' : 'delete'](d.pick); b.setAttribute('aria-pressed', on); tally(); } else if (d.step) step(+d.step);
    else if (d.drag === 'slot') { if (!S.hide.has('gpay')) { keep(b); } } else if (d.drag === 'price') use(b);
    else ({
      allow: () => { S.allow = true; for (const [k, n] of [['gpay', 'gpay'], ['swiggy', 'eats'], ['myntra', 'shop']]) if (!S.pick.has(k)) { S.hide.add(n); S.never.add(n); } step(4); }, deny: () => { for (const n in NAMES) { S.hide.add(n); S.never.add(n); } step(4); }, bye1: () => go('home', 'pop'),
      gget: () => { if (!S.code) { S.code = true; reward(); $('#gget').focus({ preventScroll: true }); } else { navigator.clipboard?.writeText('PUMA700').catch(() => {}); b.textContent = 'Copied'; } }, gred: () => { S.code = true; reward(); },
      wid: pocket, blb: () => { if (mode === 'cta') return go('home', 'back'); const n = Stage.now; n === 'shop' && S.found ? prices() : n === 'gpay' && $('#gtk') ? keep($('#gtk')) : n === 'eats' && !S.off && pocket(); }, pgo: () => { if (!S.on.has('puma')) return shut(); go('pay', 'pop'); }, pback: () => go('shop', 'back'), place: finish,
      epay: () => { const s = $('#etot').textContent; S.done.eats = S.off ? `Dinner ordered for ${s}, ₹100 less` : `Dinner ordered for ${s}`; if (S.off) S.has.delete('swiggy'); go('home', 'back'); }, bag: () => { b.textContent = 'Added to bag'; },
      undo: () => { S.hide.delete(Stage.now); if (S.never.delete(Stage.now) && Stage.now !== 'gpay') S.has.add(Stage.now === 'eats' ? 'swiggy' : 'myntra'); $('#und').classList.remove('on'); if (Stage.now === 'eats' && !S.off) cart(); else if (Stage.now === 'shop' && S.size) check(S.size); else if (Stage.now === 'gpay' && !S.has.has('puma')) offer(); }
    })[b.id]?.();
  });

  start({
    reset() {
      run++; clearTimeout(later); held = false; sweep(); S = { step: 1, moved: false, allow: false, pick: new Set(), never: new Set(), has: new Set(), on: new Set(), hide: new Set(), done: {}, code: false, q: { roll: 1, soda: 1, jamun: 0 }, size: 0, found: false, off: false, home: false, wait: false, look: 0 };
      glass.querySelectorAll('[data-size]').forEach(b => b.setAttribute('aria-pressed', false)); $('#bag').textContent = 'Add to bag'; if (Stage.now === 'setup') $('.s[data-s="setup"]').dispatchEvent(new CustomEvent('enter')); else go('setup', Stage.now ? 'back' : '');
    },
    // the homepage version: Myntra, one size, one reward, a lower price
    prep() { S.has = new Set(['myntra', 'swiggy', 'hdfc', 'puma']); S.allow = true; go('shop'); },
    async still() { S.size = 5; S.found = true; prices(); await use($('.tray [data-tk=puma]')); },
    async short(p) { await p.tap('[data-size="5"]'); p.rest(); await p.wait(2700); await p.tap('#blb'); p.rest(); await p.wait(1700); await p.drag('.tray [data-tk=puma]', '#ln-puma', 1000); p.rest(); await p.wait(3000); },
    async script(p) {
      await p.wait(700); for (const k of ['myntra', 'swiggy', 'gpay', 'nykaa']) await p.tap(`[data-pick=${k}]`); p.rest(); await p.wait(700); await p.tap('[data-step="2"]'); p.rest(); await p.wait(800); await p.tap('[data-pick=hdfc]'); p.rest(); await p.wait(900); await p.tap('[data-step="3"]'); p.rest(); await p.wait(2400); await p.tap('#allow'); p.rest(); await p.wait(3200); await p.tap('#bye1'); p.rest();
      await p.wait(1600); await p.tap('[data-open=gpay]'); p.rest(); await p.wait(2000); await p.drag('#gtk', '#bl', 1000); p.rest(); await p.wait(2600); await p.tap('#gdone'); p.rest(); await p.wait(900);
      await p.tap('[data-open=eats]'); p.rest(); await p.wait(1900); await p.tap('[data-q="jamun,1"]'); await p.wait(700); await p.tap('[data-q="jamun,1"]'); p.rest(); await p.wait(3200); await p.tap('#epay'); p.rest(); await p.wait(900);
      await p.tap('[data-open=shop]'); p.rest(); await p.wait(1500); await p.tap('[data-size="5"]'); p.rest(); await p.wait(2900); await p.tap('#blb'); p.rest(); await p.wait(1600);
      await p.drag('.tray [data-tk=myntra]', '#ln-puma', 700); p.rest(); await p.wait(1500); await p.drag('.tray [data-tk=puma]', '#ln-puma', 900); p.rest(); await p.wait(2800); await p.tap('#pgo'); p.rest(); await p.wait(4600); await p.tap('#place'); p.rest(); await p.wait(5600); await p.tap('#blb'); p.rest(); await p.wait(1400);
    }
  });
})();
