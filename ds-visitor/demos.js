// The product plays itself: a pointer works each real screen while it is in view, then starts over.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = (s, p = document) => [...p.querySelectorAll(s)];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const tomorrow = new Date(Date.now() + 864e5);

  // screens keep the product's own layout; a card pins one of its panels to the corner and shows only that
  // a screen with data-full shows the whole product, in the same proportions on every device
  const full = s => s.dataset.full;
  const fit = s => {
    const whole = full(s), sheet = s.querySelector('iframe').contentDocument?.getElementById('dm-pin'); if (sheet) sheet.disabled = !!whole;
    const f = s.querySelector('iframe'), [vw, vh] = (whole || s.dataset.size).split(' ').map(Number), [w, hh] = (whole || s.dataset.card || s.dataset.size).split(' ').map(Number), k = s.clientWidth / w;
    f.style.width = vw + 'px'; f.style.height = vh + 'px'; f.style.transform = `scale(${k})`; s.style.height = Math.round(hh * k) + 'px';
  };
  // every card shows the same 500 by 524 piece of the product, so all of them sit equally large; rows the story doesn't need are left out
  const inviteCss = `#modal .bar h2{font-size:22px!important;line-height:28px!important}
#inviteform{display:grid!important;grid-template-columns:1fr 1fr!important;gap:14px 16px!important;margin:0!important;padding:0!important}
#inviteform .invite-grid-2{display:contents!important}
#inviteform .field{margin:0!important}
#inviteform .field :is(input,select){height:42px!important}
#inviteform :is(details,.invite-grid-2>div:has(.check)){display:none!important}
#inviteform :is(.crm-req-chips,.u-actions){grid-column:1/-1!important;margin:4px 0 0!important}
#inviteform .u-actions button{height:46px!important}`;
  const opsCss = `.split-col-right :is(details,.info-row:nth-child(n+3)){display:none!important}
.split-col-right .ops-decision-actions button{height:46px!important}
.split-col-right .ops-decision-actions>:only-child,.split-col-right .ops-decision>button:last-child{width:100%!important;max-width:none!important;flex:1!important;justify-content:center!important;text-align:center!important}`;
  const gateCss = `.gate-record :is(.crm-kv-list~*,div:has(.checkin-form)~*,.gate-system-check,.visit-fold,.crm-kv-list .info-row:nth-child(n+3),.item-row legend,.item-row .fields .field:first-child,#items-panel>button,#items-panel~.field){display:none!important}
.gate-record .item-row{display:grid!important;grid-template-columns:1fr 1fr!important;gap:16px!important}.gate-record .item-row .fields{display:contents!important}.gate-record .item-row .field{margin:0!important}
.gate-record .checkin-form{height:auto!important;padding:0!important}.gate-record .checkin-form .checkin-actions{position:static!important;margin:16px 0 0!important;padding:0!important}
.gate-record .checkin-submit{height:46px!important}`;
  // the phone without its status bar: one 16px margin on every side, in all three of its screens
  const phoneCss = `:is(#toast,.ios-dynamic-island,.ios-status-bar,.ios-mail-toolbar,.ios-home-bar,.arr-hint){display:none!important}
:is(.mail-nav-bar,.pc-bar){height:auto!important;padding:16px 16px 12px!important}
.pc-sp{width:68px!important}
.mail-envelope-head{padding:4px 16px 20px!important}.mail-subject{margin:8px 0 0!important}
.mail-canvas{padding:20px 16px 16px!important;display:flex!important;flex-direction:column!important;gap:24px!important}
.mail-canvas>*{margin:0!important;flex:none!important}
.pc-canvas{padding:16px!important;gap:16px!important;background:#f0f1f2!important}.pc-head{padding:0!important}
.pc-page:has(.wallet-pass) :is(.pc-bar,.pc-brand,.pc-head p){display:none!important}
.pc-page:has(.wallet-pass) .pc-canvas{padding:28px 16px 16px!important;gap:20px!important}.pc-page:has(.wallet-pass) .pc-head h1{margin:0!important}`;
  const cardCss = { 'dm-host': inviteCss, 'dm-ops': opsCss, 'dm-gate': gateCss };
  const close = `R{padding:28px!important}
R h2{font-size:24px!important;line-height:32px!important}
R :is(.profile p,.status-chip,.cap,legend span,.xr-note){font-size:14px!important;line-height:20px!important}
R legend strong{font-size:17px!important}
R .xr-opt{min-height:76px!important}
R .xr-opt b{font-size:16px!important}
R:has(form.xr) .crm-kv-list,R .ops-banner{display:none!important}
R form.xr{display:flex!important;flex-direction:column!important;height:368px!important}
R form.xr>.xr-submit{margin-top:auto!important;flex:none!important;height:48px!important;font-size:16px!important}
R .xr-opts{margin-top:4px!important}
R .xr-note{margin-top:16px!important}
R .xr-note input{height:48px!important;font-size:15px!important}
R .xr-un-add{align-self:flex-start!important;margin-top:4px!important}
R .inline-exit-summary{padding:16px 20px!important;font-size:15px!important;line-height:24px!important}
.workspace-sheet *{visibility:hidden}
R,R :not(.xr-un *):not([hidden]){visibility:visible}`;
  // dark mode is colour only
  const dark = `html,body,.app-window{background:#18191b!important}
:is(.workspace-sheet,.sheet-split):not(#a):not(#b):not(#c){background:#18191b!important;border:0!important;box-shadow:none!important}
R{background:#18191b!important}
R,R :is(h2,strong,b,legend,li,p,label,span,.xr-un-add){color:#f4f4f3!important}
R :is(small,.cap,.profile p,legend span,.status-chip,.icon){color:#a3a7ac!important}
R :is(.crm-kv-list,.xr-opt){background:#1f2123!important;border-color:#2f3235!important}
R .info-row,R .info-row>div{border-color:#2f3235!important}
R .xr-opt .xr-ic{color:transparent!important}
R .xr-opt.is-warn:has(:checked){background:#2a1d0c!important;border-color:#ff9500!important;box-shadow:none!important}
R .xr-opt.is-warn:has(:checked) b{color:#ff9500!important}
R .xr-opt.is-warn:has(:checked) .xr-ic{background:#ff9500!important;color:#0d0d0e!important}
R .xr-note input{background:#1f2123!important;border-color:#3f4246!important;color:#f4f4f3!important}
R .xr-note input::placeholder{color:#8b9096!important}
R .xr-submit{background:#f4f4f3!important;border-color:#f4f4f3!important;color:#0d0d0e!important}
R .xr-submit.is-warn{background:#ff9500!important;border-color:#ff9500!important;color:#0d0d0e!important}
R .inline-exit-summary{background:#2a1d0c!important;border-color:#ff9500!important}`;
  const exitCss = (close + '\n' + dark).replace(/\bR(?=[ ,{:])/g, '.gate-record:not(#a):not(#b):not(#c)');

  // one orange, one blue and one green in every screen: blue expected, green on site or approved, orange waiting or picked, grey checked out
  const statusCss = `:root:root:root,body:not(#a):not(#b){--signal:#ff9500!important;--sys-orange-ink:#1d1d1f!important;--sys-blue-ink:#1d1d1f!important;--sys-orange:#ff9500!important;--sys-blue:#007aff!important;--sys-green:#34c759!important;--sub:#4a4e52!important}
input:not(#a):not(#b),select:not(#a):not(#b){accent-color:#1d1d1f!important}
.nav-item:not(#a):not(#b) .icon,.nav-item:not(#a):not(#b) .icon *{color:#63686d!important;stroke:#63686d!important}
.nav-item:is(.active,.is-active,[aria-current]):not(#a):not(#b) .icon,.nav-item:is(.active,.is-active,[aria-current]):not(#a):not(#b) .icon *{color:#1d1d1f!important;stroke:#1d1d1f!important}
.row-time:not(#a):not(#b),.rtl-ev-label:not(#a):not(#b){color:#1d1d1f!important}
.status-chip:not(#a):not(#b){color:#4a4e52!important}
.status-chip:is(.st-0,.st-warn):not(#a):not(#b)::before{background:#ff9500!important}.status-chip.st-1:not(#a):not(#b)::before{background:#007aff!important}.status-chip.st-2:not(#a):not(#b)::before{background:#34c759!important}
.initials:not(#a):not(#b){background:#8e8e93!important}
.rtl-ev:not(#a):not(#b)::before{--signal:#1d1d1f!important}
.crm-tl-node:not(#a):not(#b)::after{background:#ff9500!important}
button:not(#a):not(#b),button:not(#a):not(#b) span{text-decoration-color:currentColor!important}
:is(.crm-comp-pill,.gate-system-check,div).is-ok:not(#a):not(#b){background:#e6f8ea!important;border-color:transparent!important;color:#1d1d1f!important}
.ops-kpi-lbl .dot.blue.blue,.day-bar .day-bar-seg.is-exp{background:#007aff!important}.ops-kpi-lbl .dot.green.green,.day-bar .day-bar-seg.is-site,.rtl-ev.is-approved.is-approved::before,.rtl-swatch.is-approved.is-approved{background:#34c759!important}.ops-kpi-lbl .dot.slate.slate,.day-bar .day-bar-seg.is-out{background:#8e8e93!important;box-shadow:none!important}`;
  const exitFrame = document.querySelector('#dm-exit iframe');
  const pin = f => {
    const { pin, card } = f.parentNode.dataset, d = f.contentDocument; 
    // without a phone frame around it, the camera notch has no reason to be there
    if (f.closest('#dm-phone') && d?.head) d.head.appendChild(Object.assign(d.createElement('style'), { textContent: phoneCss }));
    if (d?.head && !d.getElementById('dm-status')) d.head.appendChild(Object.assign(d.createElement('style'), { id: 'dm-status', textContent: statusCss }));
    if (!pin || !d?.head || !f.contentWindow.render || d.getElementById('dm-pin')) return;
    const [w, hh] = card.split(' ');
    d.head.appendChild(Object.assign(d.createElement('style'), { id: 'dm-pin', textContent: `${pin}:not(#a):not(#b):not(#c){position:fixed!important;inset:0 auto auto 0!important;width:${w}px!important;height:${hh}px!important;max-width:none!important;max-height:none!important;margin:0!important;padding:24px!important;box-sizing:border-box!important;border-radius:0!important;background:#fff!important;box-shadow:0 0 0 40px ${f === exitFrame ? '#18191b' : '#fff'}!important;overflow:hidden!important;z-index:999!important;animation:none!important}*:focus,*:focus-visible{outline:none!important}[aria-label^=Close]{display:grid!important;place-items:center!important;padding:0!important;line-height:0!important}[aria-label^=Close]>*{display:block!important;margin:0!important}#toast,.item-row>button,${f.closest('#dm-exit') ? '.visit-fold' : '#none'}{display:none!important}${f === exitFrame ? exitCss : cardCss[f.closest('.dm-card').id] || ''}` }));
    if (pin === '#modal') f.contentWindow.invite();
    if (f === exitFrame) setExit(f.contentWindow);
    if (f.closest('#dm-ops')) setOps(f.contentWindow);
    if (f.parentNode.dataset.full) d.head.appendChild(Object.assign(d.createElement('style'), { textContent: '*:focus,*:focus-visible{outline:none!important}#toast{display:none!important}' }));
    fit(f.parentNode); f.classList.add('is-pinned');
  };
  $('.dm-screen iframe').forEach(f => { f.addEventListener('load', () => pin(f)); if (f.contentDocument?.readyState === 'complete') pin(f); });
  const ro = new ResizeObserver(es => es.forEach(e => fit(e.target)));
  $('.dm-screen').forEach(s => { fit(s); ro.observe(s); });
  // screens load one at a time, always the one nearest to the reader first; one that is still far off waits for a moment without scrolling
  let moved = 0; addEventListener('scroll', () => { moved = performance.now(); }, { passive: true });
  const queue = $('.dm-screen iframe'), next = () => {
    const far = f => { const b = f.getBoundingClientRect(); return Math.abs((b.top + b.bottom - innerHeight) / 2); };
    const f = queue.sort((a, b) => far(a) - far(b))[0]; if (!f) return;
    if (performance.now() - moved < 200 && far(f) > innerHeight * 3) return setTimeout(next, 120);
    queue.shift();
    if (f.contentWindow?.render) return next();
    let done = false; const on = () => { if (!done) { done = true; next(); } };
    f.addEventListener('load', on, { once: true }); setTimeout(on, 4000); f.loading = 'eager';
  };
  // start loading the screens once the reader leaves the opening drive or uses Contents, so none arrives empty
  let begun = false; const begin = () => { if (!begun) { begun = true; next(); } };
  const start = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { start.disconnect(); begin(); } });
  $('#screen,#impact,#why,#shift,#options,#ways,#visit').forEach(e => start.observe(e));
  document.querySelector('.toc').addEventListener('click', () => setTimeout(begin, 60));
  const ready = async (f, test) => { for (;;) { try { if (f.contentDocument.readyState === 'complete' && test(f.contentWindow)) return f.contentWindow; } catch {} await wait(200); } };
  // focusing a field inside a screen must never scroll this page
  const calm = w => w.eval('if(!window.__calm){__calm=1;const f=HTMLElement.prototype.focus;HTMLElement.prototype.focus=function(){f.call(this,{preventScroll:true})};Element.prototype.scrollIntoView=function(){}}');

  // the product's own clock, so times on screen match the story
  const clock = (w, hh, mm) => w.eval(`if(!window.__clock){__clock=1;const D=Date,n=new D();n.setHours(${hh},${mm},0,0);const d=n-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+d)}static now(){return D.now()+d}}}`);

  // the day before: Anika's request for the Metrology lab is waiting
  const setOps = w => {
    calm(w);
    w.eval(`(()=>{window.__start??=JSON.stringify(visits);visits=JSON.parse(__start);
      visits.forEach(v=>{if(v.tenant!==activeTenantId)return;v.date='${iso(tomorrow)}';if(v.opsApproval==='approved'){v.state=1;delete v.entries}});
      const a=visits.find(v=>v.id==='NV-2403');a.opsApproval='pending';a.state=0;openOpsQueue(a.id);opsTabFilter='all';opsSelectedId=a.id;render()})()`);
  };
  // 17:15: Anika is on site with one laptop logged at entry
  const setExit = w => {
    const d = w.document; calm(w); clock(w, 17, 15); w.eval('isOverstay=()=>false');
    w.eval(`(()=>{window.__start??=JSON.stringify(visits);visits=JSON.parse(__start);const a=visits.find(v=>v.id==='NV-2403'),i=new Date();i.setHours(10,40,0,0);
      a.state=2;a.entries=[{day:today,in:i.toISOString(),idType:'Driving License',itemsStatus:'items',items:[{name:'Calibration laptop',qty:1,serial:'SN-4482'}]}];selected=a.id;render()})()`);
    const tab = $('button', d).find(b => /Active on site/.test(b.textContent)); tab?.click(); w.eval(`selected='NV-2403';render()`);
  };

  const stage = (root, steps) => {
    const dot = root.appendChild(Object.assign(document.createElement('span'), { className: 'dm-dot' })), frame = root.querySelector('iframe');
    dot.setAttribute('aria-hidden', 'true');
    let seen = false, on = false;
    const spot = (el, fx = .5) => {
      const a = root.getBoundingClientRect(), r = el.getBoundingClientRect();
      if (el.ownerDocument === document) return [r.left - a.left + r.width * fx, r.top - a.top + r.height / 2, 1];
      const f = frame.getBoundingClientRect(), k = f.width / frame.offsetWidth;
      return [f.left - a.left + (r.left + r.width * fx) * k, f.top - a.top + (r.top + r.height / 2) * k, k];
    };
    const go = (x, y, now) => { if (now) dot.style.transition = 'none'; dot.style.transform = `translate(${x}px,${y}px)`; if (now) { void dot.offsetWidth; dot.style.transition = ''; } };
    const h = {
      root, frame, wait, spot, go, hide: () => dot.classList.remove('on'), alive: async () => { while (!seen) await wait(250); },
      press: async (el, fx) => {
        await h.alive();
        const p = spot(el, fx); if (!dot.classList.contains('on')) go(p[0] + 40, p[1] + 60, true);
        dot.classList.add('on'); go(p[0], p[1]); await wait(740);
        dot.classList.remove('click'); void dot.offsetWidth; dot.classList.add('click');
        el.classList.add('is-pressed'); await wait(150); el.classList.remove('is-pressed'); return p;
      }
    };
    new IntersectionObserver(es => {
      seen = es.at(-1).isIntersecting;
      if (seen && !on) { on = true; (async () => { for (let n = 0; ; n++) {
        await h.alive();
        // each replay starts with a short fade, so the finished card never jumps back to the first state
        if (n) { frame.style.opacity = 0; await wait(260); setTimeout(() => { frame.style.opacity = 1; }, 120); }
        await steps(h); if (still) break;
      } })(); }
    }, { threshold: .4 }).observe(root);
  };

  const put = (w, el, v) => { el.value = v; el.dispatchEvent(new w.Event('input', { bubbles: true })); el.dispatchEvent(new w.Event('change', { bubbles: true })); };
  const type = async (w, el, text) => { let v = ''; for (const c of text) { put(w, el, v += c); await wait(38); } };

  // host: Diksha invites Anika for tomorrow and asks for the room
  stage(document.getElementById('dm-host'), async h => {
    const w = await ready(h.frame, w => w.invite), d = w.document; calm(w);
    w.eval(`(()=>{window.__start??=JSON.stringify(visits.filter(v=>v.id!=='NV-2403'));visits=JSON.parse(__start);if(modal.open)modal.close();render()})()`);
    w.invite();
    const f = d.getElementById('inviteform').elements;
    put(w, f.date, iso(tomorrow)); await wait(still ? 0 : 1200);
    if (still) { put(w, f.email, 'anika@kernprecision.com'); put(w, f.name, 'Anika Rao'); put(w, f.org, 'Kern Precision'); put(w, f.purpose, 'Calibration review'); put(w, f.time, '10:30'); put(w, f.zone, 'Metrology lab'); return; }
    await h.press(f.email, .3); await type(w, f.email, 'anika@kernprecision.com');
    await h.press(f.name, .3); await type(w, f.name, 'Anika Rao');
    await h.press(f.org, .3); await type(w, f.org, 'Kern Precision'); put(w, f.purpose, 'Calibration review'); put(w, f.time, '10:30');
    await h.press(f.zone, .3); put(w, f.zone, 'Metrology lab'); await wait(400);
    const send = d.querySelector('#inviteform [type=submit]') || $('#inviteform button', d).at(-1); await h.press(send); send.click(); await wait(500); h.hide(); await wait(4200);
  });

  // Space Ops: the day before, Anika's room is waiting; one approval releases her pass
  stage(document.getElementById('dm-ops'), async h => {
    const w = await ready(h.frame, w => w.opsDecision); setOps(w);
    if (still) return;
    await wait(1800);
    const yes = $('button', w.document).find(b => /Approve booking/.test(b.textContent)); await h.press(yes); yes.click(); await wait(500); h.hide(); await wait(4200);
  });

  // gate: ID in person, then check in
  stage(document.getElementById('dm-gate'), async h => {
    const w = await ready(h.frame, w => w.document.querySelector('.checkin-form') || w.__start); calm(w);
    clock(w, 10, 40); w.eval('isOverstay=()=>false');
    w.eval(`(()=>{if(window.__start){visits=JSON.parse(__start);selected='NV-2403';gateFilter='Arrivals';render()}else window.__start=JSON.stringify(visits)})()`);
    if (still) return;
    await wait(1600);
    const form = w.document.querySelector('.checkin-form'), tell = e => e.dispatchEvent(new w.Event('change', { bubbles: true }));
    if (!form) { h.frame.contentWindow.location.reload(); await wait(1500); return; }
    const id = form.elements.idType, ok = form.elements.idmatch, serial = form.querySelector('[name=itemSerial]');
    if (serial && !serial.value) serial.value = 'SN-4482';
    await h.press(id, .4); id.selectedIndex = 2; tell(id); await wait(400);
    await h.press(ok.closest('label'), .08); ok.click(); await wait(500);
    const go = form.querySelector('.checkin-submit'); await h.press(go); go.click(); await wait(500); h.hide(); await wait(4200);
  });

  // visitor: from the invitation email to the pass
  stage(document.getElementById('dm-phone'), async h => {
    const w = await ready(h.frame, w => w.document.getElementById('pc-open') && w.completeArrival), d = w.document; calm(w);
    w.eval(`visits.find(v=>v.id==='NV-2403').date='${iso(tomorrow)}';render()`);
    await wait(still ? 0 : 1400);
    const link = d.getElementById('pc-open'); if (!still) await h.press(link); link.click(); h.hide(); await wait(still ? 100 : 900);
    const plate = d.getElementById('arr-vehicle'), checks = $('.arr-check', d); if (!plate) return;
    if (!still) await h.press(plate, .3);
    plate.value = ''; for (const c of 'MH 12 AB 4821') { plate.value += c; if (!still) await wait(60); }
    for (const c of checks) { if (!still) await h.press(c.querySelector('.arr-box')); const b = c.querySelector('input'); b.checked = true; b.dispatchEvent(new w.Event('change', { bubbles: true })); }
    if (still) { w.completeArrival(); return; }
    const bar = d.getElementById('arr-swipe'), knob = bar.querySelector('.arr-knob'), p = await h.press(knob), max = bar.clientWidth - knob.offsetWidth - 8;
    bar.classList.add('is-drag');
    for (let i = 0; i <= 26; i++) { const e = i / 26, x = max * e * e * (3 - 2 * e); bar.style.setProperty('--x', x + 'px'); bar.style.setProperty('--p', (x / max).toFixed(3)); h.go(p[0] + x * p[2], p[1], true); await wait(26); }
    bar.classList.remove('is-drag'); await wait(250); h.hide(); w.completeArrival(); await wait(4600);
    await new Promise(r => { h.frame.addEventListener('load', r, { once: true }); w.location.reload(); });
  });

  // next shift: 17:15, and the laptop has to be answered for before Anika is checked out
  stage(document.getElementById('dm-exit'), async h => {
    const w = await ready(h.frame, w => w.exitGate), d = w.document; setExit(w);
    const f = d.querySelector('form.xr'), keep = f.querySelector('[value=exception]'), note = f.elements.note;
    if (still) { keep.click(); put(w, note, 'Metrology lab, overnight test'); return; }
    await wait(1600); await h.press(keep.closest('label'), .4); keep.click(); await wait(600);
    await h.press(note, .3); await type(w, note, 'Metrology lab, overnight test'); await wait(300);
    const go = f.querySelector('[type=submit]') || $('button', f).at(-1); await h.press(go); go.click();
    // stay with Anika: the record now shows the exit and what was left behind
    $('button', d).find(b => b.textContent.trim() === 'Checked out')?.click(); w.eval(`selected='NV-2403';render()`);
    await wait(500); h.hide(); await wait(4200);
  });

  // phones: whole screens open sideways at twice the size
  if (window.enlarge && innerWidth < 900) {
    ['dm-ops', 'dm-gate'].forEach(id => { const e = document.getElementById(id); enlarge(e, e.parentElement); });
    enlarge(document.querySelector('.vz-screen img'), document.querySelector('.vz-screen'));
  }
})();
