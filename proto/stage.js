// Fits the phone to the window, moves between screens, and can play a prototype by itself (?play in the address, or the button).
// With ?embed it is only the phone: the homepage tells it when to play one short story, hold or go back to the start. With ?embed=full it plays the whole demo from setup instead.
window.Stage = (() => {
  const $ = (s, r = document) => r.querySelector(s), root = document.documentElement, glass = $('.glass');
  const wait = ms => new Promise(r => setTimeout(r, ms)), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const embed = new URLSearchParams(location.search).has('embed'); root.classList.toggle('embed', embed);
  const fit = () => {
    const real = !embed && innerWidth < 760; root.classList.toggle('real', real);
    const k = embed ? innerHeight / 876 : real ? innerWidth / 393 : Math.min(1, (innerHeight - 48) / 876);
    root.style.setProperty('--k', k); root.style.setProperty('--h', innerHeight / k + 'px');
  };
  let lastW = 0;
  addEventListener('resize', () => { if (innerWidth < 760 && innerWidth === lastW && document.activeElement.matches('input,textarea')) return; lastW = innerWidth; fit(); }); fit(); // a phone keyboard must not squash the app
  glass.insertAdjacentHTML('beforeend', '<div class="isl"></div><div class="sb" aria-hidden="true"><span>9:41</span><span><svg viewBox="0 0 18 12"><path d="M1 11h2V8H1zM5 11h2V6H5zM9 11h2V4H9zM13 11h2V1h-2z" fill="currentColor"/></svg><svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".35"/><rect x="2" y="2" width="18" height="8" rx="2" fill="currentColor"/><path d="M25.5 4.5v3" stroke="currentColor" stroke-linecap="round" opacity=".4"/></svg></span></div><div class="bar-home"></div><div class="fing"></div>');

  let now = '';
  const go = (name, how = '') => { // how: '' forward, 'back', 'pop' for opening another app
    const next = $(`.s[data-s="${name}"]`), old = $('.s.on'); if (!next || next === old) return;
    next.style.transition = 'none'; next.classList.remove('back', 'pop', 'out'); if (how) next.classList.add(how); void next.offsetWidth; next.style.transition = '';
    if (old) { old.classList.remove('on', 'back', 'pop', 'out'); old.classList.add(how === 'back' ? 'out' : 'back'); }
    next.classList.add('on'); now = name;
    document.querySelectorAll('.s').forEach(s => { s.inert = s !== next; });
    glass.style.setProperty('--sb', next.dataset.bar || ''); glass.style.setProperty('--hb', next.dataset.foot || ''); if (!next.dataset.bar) glass.style.removeProperty('--sb'); if (!next.dataset.foot) glass.style.removeProperty('--hb');
    const sc = $('.scroll', next); if (sc && how !== 'back') sc.scrollTop = 0;
    next.dispatchEvent(new CustomEvent('enter'));
  };
  // a number that rolls to its new value
  const rolls = new WeakMap(), money = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const roll = (el, to, ms = 700) => {
    const from = +(el.dataset.v || to); el.dataset.v = to; cancelAnimationFrame(rolls.get(el));
    if (calm || from === to) { el.textContent = money(to); return; }
    const t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 3; el.textContent = money(from + (to - from) * e); if (k < 1) rolls.set(el, requestAnimationFrame(f)); };
    rolls.set(el, requestAnimationFrame(f));
  };

  // playing by itself: a real touch or key always takes over
  let playing = false, mine = false, held = false, clean = false, turn = 0, script = null, reset = () => {}, prep = () => {}; const fing = $('.fing'), btn = $('[data-play]');
  const alive = id => { if (id !== turn) throw 0; };
  const stop = () => { turn++; playing = false; fing.classList.remove('on', 'down'); if (btn) btn.textContent = 'Watch it play'; };
  const fresh = () => { // back to the first picture in one soft step, without the screens in between sliding past
    root.classList.add('snap'); reset(); prep(); clean = true; void glass.offsetWidth;
    if (!calm) $('.s.on')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' });
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('snap')));
  };
  const play = async short => {
    stop(); const id = turn; playing = true; if (btn) btn.textContent = 'Stop';
    const api = {
      wait: async ms => { await wait(ms); while (held && id === turn) await wait(120); alive(id); },
      at: async sel => {
        const el = typeof sel === 'string' ? $('.s.on ' + sel) || $(sel, glass) : sel; if (!el) throw 0;
        const sc = el.closest('.scroll'); if (sc) { const a = el.getBoundingClientRect(), b = sc.getBoundingClientRect(); if (a.bottom > b.bottom - 90 || a.top < b.top) { sc.scrollBy({ top: a.top - b.top - 160, behavior: 'smooth' }); await api.wait(500); } }
        const r = el.getBoundingClientRect(), g = glass.getBoundingClientRect(), k = g.width / 393;
        fing.style.translate = `${(r.left + r.width / 2 - g.left) / k}px ${(r.top + r.height / 2 - g.top) / k}px`; fing.classList.add('on'); await api.wait(700); return el;
      },
      tap: async sel => { const el = await api.at(sel); fing.classList.add('down'); await api.wait(160); fing.classList.remove('down'); el.click(); await api.wait(200); },
      type: async (sel, text) => { const el = $(sel, glass); fing.classList.remove('on'); for (const c of text) { el.value += c; el.dispatchEvent(new Event('input', { bubbles: true })); await api.wait(48); } },
      slide: async (sel, to, ms = 1400) => { const el = await api.at(sel); const from = +el.value, n = 40; for (let i = 1; i <= n; i++) { const t = i / n, e = t * t * (3 - 2 * t); el.value = from + (to - from) * e; el.dispatchEvent(new Event('input', { bubbles: true })); const r = el.getBoundingClientRect(), g = glass.getBoundingClientRect(), k = g.width / 393; fing.style.transition = 'none'; fing.style.translate = `${(r.left + 14 * k + (r.width - 28 * k) * (el.value - el.min) / (el.max - el.min) - g.left) / k}px ${(r.top + r.height / 2 - g.top) / k}px`; await api.wait(ms / n); } fing.style.transition = ''; },
      // picks something up and carries it to an element or a point [x, y] in phone pixels
      drag: async (sel, to, ms = 900) => {
        const el = await api.at(sel), g = glass.getBoundingClientRect(), k = g.width / 393, mid = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, a = mid(el);
        const send = (type, x, y) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 77, isPrimary: true, button: 0, clientX: x, clientY: y }));
        fing.classList.add('down'); send('pointerdown', ...a); await api.wait(180); fing.style.transition = 'none'; let p = a;
        try { for (let i = 1; i <= 45; i++) { const q = i / 45, e = q * q * (3 - 2 * q), d = typeof to === 'string' ? $('.s.on ' + to) || $(to, glass) : null, b = d ? mid(d) : [g.left + to[0] * k, g.top + to[1] * k]; p = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e - Math.sin(q * Math.PI) * 24 * k]; send('pointermove', ...p); fing.style.translate = `${(p[0] - g.left) / k}px ${(p[1] - g.top) / k}px`; await api.wait(ms / 45); } }
        finally { send('pointerup', ...p); fing.style.transition = ''; fing.classList.remove('down'); }
        await api.wait(200);
      },
      rest: () => fing.classList.remove('on')
    };
    if (short) { try { if (!clean) fresh(); clean = false; await api.wait(900); await short(api); api.rest(); await api.wait(2400); playing = false; parent.postMessage({ proto: 'done' }, location.origin); } catch (e) { if (e) throw e; } return; }
    try { while (true) { reset(); await api.wait(1200); await script(api); api.rest(); await api.wait(2600); } } catch (e) { if (e) throw e; }
  };
  for (const n of ['pointerdown', 'keydown']) glass.addEventListener(n, e => { if (!e.isTrusted) return; if (playing) stop(); if (embed && !mine) { mine = true; clean = false; root.classList.add('mine'); parent.postMessage({ proto: 'taken' }, location.origin); } }, true); // inside a page, the first touch hands the phone over
  if (btn) btn.onclick = () => playing ? stop() : play();
  const again = $('[data-again]'); if (again) again.onclick = () => { stop(); reset(); };
  const embedded = o => {
    const full = new URLSearchParams(location.search).get('embed') === 'full'; if (!full) prep = o.prep; else if (calm) { mine = true; root.classList.add('mine'); } fresh(); if (calm && !full) o.still();
    addEventListener('message', e => {
      if (e.source !== parent || e.origin !== location.origin) return; const m = e.data?.proto;
      if (m === 'hold') held = true; else if (m === 'play') { held = false; if (!playing && !calm && !mine) play(full ? o.script : o.short); } else if (m === 'stop' && !calm) { held = mine = false; root.classList.remove('mine'); stop(); if (!clean) fresh(); }
      else if (m === 'again') { stop(); held = clean = false; mine = true; root.classList.add('mine'); root.classList.add('snap'); reset(); requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('snap'))); } // from setup, and in the visitor's hands
    });
    parent.postMessage({ proto: 'ready' }, location.origin);
  };
  return { $, wait, calm, go, roll, money, glass, get now() { return now; }, get quiet() { return playing || (embed && !mine); }, start(o) { script = o.script; reset = o.reset; if (embed) return embedded(o); reset(); if (new URLSearchParams(location.search).has('play')) play(); } };
})();
