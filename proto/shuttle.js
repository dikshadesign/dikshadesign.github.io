// Early Shuttle proposal: a rider app built around the rider's own two stops. Screens are plain routes (#home, #times ...) so Back works.
(() => {
  const $ = s => document.querySelector(s), app = $('#screen'), sheetEl = $('#sheet'), mapwrap = $('#mapwrap'), root = document.documentElement;
  const q = new URLSearchParams(location.search), embed = q.has('embed'); root.classList.toggle('embed', embed);
  const P = { close: 'M6 6l12 12M18 6L6 18', back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', home: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z', rides: 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm12-10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7', pass: 'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM15 7v10', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8c1-4 4-5 7-5s6 1 7 5', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm5-2 4 4', call: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', tick: 'M5 12.5 10 17l9-10', swap: 'M7 4v16m0 0-3-3m3 3 3-3M17 20V4m0 0-3 3m3-3 3 3', work: 'M4 8h16v11H4zM9 8V5h6v3', chat: 'M4 5h16v11H9l-5 4z', send: 'M12 20V5m-6 6 6-6 6 6', bag: 'M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-14v5l3 2', bell: 'M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zm4 4h4' };
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  const WORK = 'Cyber Hub', HOME = 'Dwarka Sector 10', LINE = 'Dwarka Mor Metro ↔ Vatika Chowk', PLATE = 'HR 55 AB 1234', OTP = '4826';
  const DAYS = [['Today', 'Sat', 2], ['Tomorrow', 'Sun', 3], ['Mon', 'Mon', 4], ['Tue', 'Tue', 5], ['Wed', 'Wed', 6]], dayName = i => i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : `${DAYS[i][1]}, ${DAYS[i][2]} Jan`;
  // [departs, minutes, arrives]. Stops, route and every time are samples.
  const BUS = { home: [['5:10 PM', 48, '5:58 PM'], ['5:50 PM', 52, '6:42 PM'], ['6:30 PM', 49, '7:19 PM']], work: [['8:10 AM', 48, '8:58 AM'], ['8:50 AM', 55, '9:45 AM'], ['9:30 AM', 46, '10:16 AM']], other: [['9:00 AM', 60, '10:00 AM'], ['5:30 PM', 60, '6:30 PM'], ['7:15 PM', 60, '8:15 PM']] };
  const STOPS = [WORK, HOME, 'Dwarka Mor Metro', 'Vatika Chowk'];
  // the two saved stops decide everything: work to home is the ride back, home to work the ride in
  const kind = t => t.from === S.work && t.to === S.home ? 'home' : t.from === S.home && t.to === S.work ? 'work' : 'other';
  const busOf = t => BUS[kind(t)], names = t => [t.from, t.to], usual = () => ({ home: { from: S.work, to: S.home }, work: { from: S.home, to: S.work } }), usualBus = k => k === 'home' ? S.uh : k === 'work' ? S.uw : -1;
  const dur = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`;
  let S;
  const fresh = () => ({ home: HOME, work: WORK, uh: 1, uw: 1, isNew: false, free: false, off: false, failed: false, toReview: false, phone: '', sent: false, err: '', setup: false, slot: -1, chats: [], chat: -1, draft: '', from: WORK, to: HOME, day: 0, bus: 1, rides: [], sel: 0, done: false, phase: 'before', asked: false, left: 1, total: 14, carried: 4, renewed: false, extra: [], pay: 'pass', method: 'upi', wake: true, alerts: true, clock: '3:00', sc: 'before', field: 'from', forPass: false });
  const mins = t => { const [, h, mm, ap] = t.match(/(\d+):(\d+) (\w+)/); return (+h % 12 + (ap === 'PM' ? 12 : 0)) * 60 + +mm; };
  const addMin = (t, m) => { const v = mins(t) + m; return `${Math.floor(v / 60) % 12 || 12}:${String(v % 60).padStart(2, '0')} ${v % 1440 < 720 ? 'AM' : 'PM'}`; };
  const late = x => S.phase === 'late' && x === S.rides[0] ? 10 : 0;
  // the pass covers the rider's own two stops, and only until it ends on Sunday unless renewed
  const passFor = (t, day) => S.left > 0 && kind(t) !== 'other' && (S.renewed || day <= 1);
  const left = (t, day = S.day) => busOf(t).map((b, i) => [b, i]).filter(([[d]]) => day > 0 || mins(d) > mins(S.clock + ' PM'));
  // what home offers: the ride back today while there is one, otherwise Monday morning
  const next = () => S.done || !left(usual().home, 0).length ? { t: usual().work, day: 2 } : { t: usual().home, day: 0 };
  const fare = () => S.free ? '₹0' : '₹185', noPass = () => S.free ? 'Your first ride is free' : '₹185 a ride without a pass';
  const offNote = () => S.off ? '<div class="note" role="status"><b>No internet</b>Your ticket is saved on this phone. Times update when you’re back online.</div>' : '';
  const noMap = () => S.off || (S.phase === 'missed' && S.sel === 0) || S.home !== HOME || S.work !== WORK || kind(S.rides[S.sel] || {}) === 'other';
  const card = (h, c = '') => `<section class="card ${c}">${h}</section>`;
  const trip = (t, sub = '', t1 = '', t2 = '') => `<div class="trip">${stops(t, t1, t2)}${sub}</div>`;
  const btn = (a, t, c = '', x = '') => `<button type="button" data-a="${a}" class="${c}" ${x}>${t}</button>`;
  const bar = (title, back = true, extra = '') => `<div class="bar">${back ? btn('back', ic('back'), 'icb', 'aria-label="Back"') : ''}<h2 tabindex="-1">${title}</h2>${extra}</div>`;
  const tabs = on => `<nav class="tabs" aria-label="Main">${[['home', 'home', 'Home'], ['rides', 'rides', 'My Rides'], ['pass', 'pass', 'Pass'], ['support', 'chat', 'Support'], ['profile', 'user', 'Profile']].map(([r, i, t]) => btn('go', ic(i) + t, '', `data-to="${r}"${r === on ? ' aria-current="page"' : ''}`)).join('')}</nav>`;
  const stops = (x, t1 = '', t2 = '') => { const [a, z] = names(x); return `<ul class="stops"><li><span>${a}</span><span>${t1}</span></li><li><span>${z}</span><span>${t2}</span></li></ul>`; };
  const passLine = () => S.left ? `${S.left} pass ${S.left > 1 ? 'rides' : 'ride'} left` : 'No pass rides left';
  const rideRow = (x, i) => `<button type="button" class="row" data-a="open" data-i="${i}"><div><b>${i === 0 && S.phase === 'missed' ? 'Missed: ' : ''}${dayName(x.day)}, ${busOf(x)[x.bus][0]}</b><span class="mute">${names(x).join(' to ')}</span></div>${ic('next')}</button>`;
  const codeRow = () => `<div class="code"><div><b class="plate">${PLATE}</b><span class="mute">Force shuttle</span></div><div class="end"><span class="small mute">Code</span><b class="otp" aria-label="${[...OTP].join(' ')}">${OTP}</b></div></div>`;
  const holes = (total, n) => `<div class="holes" role="img" aria-label="${n} of ${total} rides left" style="--n:${Math.ceil(total / 2)}">${Array.from({ length: total }, (_, i) => `<i class="${i < total - n ? 'out' : ''}"></i>`).join('')}</div>`;
  const status = () => ({ before: '', booked: '', coming: 'Bus reaches you in 12 min', late: 'Running 10 min late', here: 'Your bus is at the stop', missed: 'You missed this bus', board: 'On board', done: '' })[S.phase] || '';

  const STEP = n => `<div class="step" role="img" aria-label="Step ${n} of 3">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>`;

  const pickSlot = (t, list, i) => list.some(([, n]) => n === i) ? i : list.some(([, n]) => n === usualBus(kind(t))) ? usualBus(kind(t)) : list[0][1];
  const rideCard = (head, t, day, list, i, act) => {
    const [d, m, e] = busOf(t)[i], pass = passFor(t, day);
    return card(`${head}${stops(t, d, e)}<div class="slots" role="group" aria-label="Choose a bus">${list.map(([[a, , z], n]) => btn('slot', `<b>${a}</b><span>${z}</span>`, '', `data-i="${n}" aria-pressed="${n === i}" aria-label="${a}, reaches ${z}"`)).join('')}</div><div class="buy"><p><b>${pass ? '₹0' : fare()}</b><span class="small mute">${pass ? 'Uses 1 pass ride' : S.free ? 'Your first ride is free' : 'Single ride'} · ${dur(m)}</span></p>${btn(act, 'Book', 'cta', `data-i="${i}" aria-label="Book ${d}"`)}</div>`, 'ride');
  };

  const V = {
    home() {
      const x = S.rides[0], { t, day } = next(), k = kind(t), coming = BUS.work[S.uw][0];
      const top = `<header class="top"><h2 class="vh" tabindex="-1">Home</h2><p class="word" translate="no">Early Shuttle</p><div class="acts">${btn('go', ic('search'), 'icb od', 'data-to="search" aria-label="Search another trip"')}${btn('go', ic('bell'), 'icb', 'data-to="profile" aria-label="Alerts"')}</div></header>`;
      let main;
      if (x) main = card(`<div class="head"><span class="tag ${['late', 'missed'].includes(S.phase) ? 'late' : ''}">${status() || 'Booked'}</span><span class="small mute">${dayName(x.day)}</span></div><p class="clock">${addMin(busOf(x)[x.bus][0], late(x))}</p>${stops(x, addMin(busOf(x)[x.bus][0], late(x)), addMin(busOf(x)[x.bus][2], late(x)))}<div class="tear"></div>${codeRow()}${S.phase === 'missed' ? btn('open', 'See the next bus', 'cta', 'data-i="0"') : `<div class="two">${btn('open', 'Track bus', 'cta', 'data-i="0"')}${btn('call', `${ic('call')}Call driver`, 'alt')}</div>`}`, 'float')
        + (S.rides.length > 1 ? card(`<h3>After that</h3><div class="list">${S.rides.slice(1).map((y, i) => rideRow(y, i + 1)).join('')}</div>`) : '');
      else { const list = left(t, day), i = pickSlot(t, list, S.slot); main = rideCard(`<div class="head"><div><h3>${k === 'work' ? 'Back to work' : 'Next buses home'}</h3><p class="small mute">${dayName(day)}${i === usualBus(k) ? ' · your usual bus' : ''}</p></div>${btn('go', 'Change', 'txt', 'data-to="search"')}</div>`, t, day, list, i, 'review'); }
      const pass = card(`<div class="head"><h3>Your pass</h3>${btn('go', S.left ? 'View' : S.isNew ? 'See pass' : 'Renew', 'txt', `data-to="${S.left ? 'pass' : 'buy'}"`)}</div>${S.left ? `<p><b>${S.left} of ${S.total}</b> rides left<span class="mute"> · ${S.renewed ? 'till 2 Feb' : 'ends tomorrow'}</span></p><div class="meter" aria-hidden="true"><i style="width:${S.left / S.total * 100}%"></i></div>` : `<p class="mute">${S.isNew ? '10 rides for ₹1,250, between your two stops.' : 'Used up. Renew for your two stops.'}</p>`}`);
      const back = x && !S.rides.some(y => kind(y) === 'work') ? card(`<h3>Coming back</h3><div class="bus"><div><p class="at">${coming}</p><p class="small mute">Mon, 4 Jan · to ${S.work}</p></div>${btn('ret', 'Book', 'mini on', `aria-label="Book Monday ${coming}"`)}</div>`) : '';
      const recent = S.isNew ? '' : card(`<h3>Recent</h3><div class="list">${['home', 'work'].map(d => `<button type="button" class="row" data-a="pick" data-d="${d}"><span class="dot">${ic('rides')}</span><div><b>${names(usual()[d])[1]}</b><span class="mute small">from ${names(usual()[d])[0]}</span></div>${ic('next')}</button>`).join('')}</div>`);
      // banners are the operator's to change; no auto-rotation, the rider swipes
      const offer = `<div class="promos" role="group" aria-label="Offers">${btn('offer', '<span class="txtc"><b>1 free ride</b><span>for new customers</span></span><img src="assets/projects/shuttle/banner-ride.jpg" width="504" height="308" alt="">', 'promo art')}${btn('go', '<b>₹125 a ride</b><span>with a 10 ride pass, ₹60 less than a single ride</span><em>Get a pass</em>', 'promo own', 'data-to="buy"')}</div><div class="pips">${[0, 1].map(i => btn('slide', '', i ? '' : 'on', `data-i="${i}" aria-label="Show offer ${i + 1} of 2"`)).join('')}</div>`;
      return [`<div class="body home">${top}${offNote()}${main}${back}${offer}${pass}${recent}</div>${tabs('home')}`];
    },
    search() {
      const field = (k, label) => `<button type="button" class="field" data-a="field" data-k="${k}"><span>${label}</span><b>${S[k]}</b></button>`;
      return [`${bar(S.forPass ? 'Pass for which stops?' : 'Where to?')}<div class="body"><div class="sec"><div class="od-box">${field('from', 'From')}${field('to', 'To')}</div>${btn('swap', `${ic('swap')}Swap`, 'txt')}${btn('go', S.forPass ? 'See the pass' : 'Show buses', 'cta', `data-to="${S.forPass ? 'buy' : 'times'}"${S.from === S.to ? ' disabled' : ''}`)}</div><div class="sec"><h3>Your trips</h3><div class="list">${['home', 'work'].map(d => `<button type="button" class="row" data-a="pick" data-d="${d}"><div><b>${names(usual()[d]).join(' to ')}</b><span class="mute">${d === 'home' ? `Evenings, usually ${BUS.home[S.uh][0]}` : `Mornings, usually ${BUS.work[S.uw][0]}`}</span></div>${ic('next')}</button>`).join('')}</div></div></div>`];
    },
    stop() {
      return [`${bar({ from: 'Pick up from', to: 'Drop at', home: 'Your home stop', work: 'Your work stop' }[S.field])}<div class="body"><label class="field"><span aria-hidden="true">${ic('search')}</span><input id="filter" type="search" name="stop" autocomplete="off" aria-label="Find a stop" placeholder="Find a stop…"></label><div class="list">${STOPS.map(n => `<button type="button" class="row" data-a="stop" data-n="${n}"><div><b>${n}</b></div></button>`).join('')}</div><p class="mute" id="none" hidden>No stop matches. Check the spelling.</p></div>`];
    },
    times() {
      const t = { from: S.from, to: S.to }, list = left(t), none = S.day === 1 || !list.length;
      return [`${bar(`${S.from} to ${S.to}`)}<div class="body"><div class="chips" role="group" aria-label="Day">${DAYS.map(([n, w, d], i) => btn('day', `${i === 0 ? 'Today' : w}<b>${d} Jan</b>`, '', `data-i="${i}" aria-pressed="${i === S.day}"`)).join('')}</div>${none ? `<div class="note"><b>${S.day === 1 ? 'No buses on Sunday, 3 Jan' : 'No more buses today'}</b>The next ones run on Monday. ${btn('day', 'Show Monday', 'txt', 'data-i="2"')}</div>` : rideCard('', t, S.day, list, pickSlot(t, list, S.slot), 'time')}</div>`];
    },
    review() {
      const t = { from: S.from, to: S.to }, [d, , e] = busOf(t)[S.bus], ok = passFor(t, S.day);
      if (!ok) S.pay = S.free ? 'free' : 'one';
      return [`${bar('Check and book')}<div class="body">${S.off ? '<div class="note" role="alert"><b>No internet</b>Connect to book this ride.</div>' : S.failed ? '<div class="note late" role="alert"><b>Payment didn’t go through</b>You haven’t been charged and this seat isn’t booked yet. Try again.</div>' : ''}<div class="sec"><p class="big">${dayName(S.day)}, ${d}</p>${stops(t, d.replace(/ .M/, ''), e.replace(/ .M/, ''))}</div><div class="sec" role="radiogroup" aria-label="Pay with"><h3>Pay with</h3>${ok ? `<label class="pick"><input type="radio" name="p" data-a="pay" data-v="pass" ${S.pay === 'pass' ? 'checked' : ''}><div><b>Your pass</b><span class="mute">Uses 1 of ${S.left} left</span></div><b>₹0</b></label>` : ''}<label class="pick"><input type="radio" name="p" data-a="pay" data-v="${S.free ? 'free' : 'one'}" ${S.pay !== 'pass' ? 'checked' : ''}><div><b>${S.free ? 'First ride free' : 'Single ride'}</b><span class="mute">${S.free ? 'Applied for you' : 'UPI or card'}</span></div><b>${fare()}</b></label></div>${!ok && !S.free && kind(t) !== 'other' ? `<div class="note"><b>${S.left ? 'Your pass ends Sunday' : 'No pass rides left'}</b>Renew and this ride costs ₹125. ${btn('go', 'Renew pass', 'txt', 'data-to="buy"')}</div>` : ''}<p class="small mute">Cancel before the bus leaves and ${S.pay === 'pass' ? 'the pass ride comes back to you' : S.pay === 'free' ? 'you keep your free ride' : 'you get your money back'}.</p></div><div class="foot">${btn('confirm', S.pay === 'pass' ? 'Book with pass' : S.pay === 'free' ? 'Book free ride' : S.failed ? 'Try payment again' : 'Pay ₹185 and book', 'cta', S.off ? 'disabled' : '')}</div>`];
    },
    booked() {
      const x = S.rides[S.sel]; if (!x) return V.home();
      const [t, , e] = busOf(x)[x.bus];
      return [`${bar('Booking confirmed', false, btn('back', 'Done', 'txt', 'style="margin-left:auto;padding:0 16px"'))}<div class="body">${card(`<p class="clock">${t}</p><p class="mute">${dayName(x.day)} · be at ${x.from} by ${addMin(t, -5)}</p><div class="tear"></div>${trip(x, `<p class="small mute">Reaches ${e}</p>`)}<div class="tear"></div>${codeRow()}`)}<details><summary>Receipt</summary><dl><div class="pair"><dt>Paid with</dt><dd>${{ pass: '1 pass ride', free: 'Free first ride' }[x.pay] || '₹185'}</dd></div><div class="pair"><dt>Booked</dt><dd>2 Jan, ${S.clock} PM</dd></div><div class="pair"><dt>Booking ID</dt><dd>000000</dd></div></dl></details></div><div class="foot">${btn('open', 'Track bus', 'cta', `data-i="${S.sel}"`)}${kind(x) === 'home' && !S.rides.some(y => kind(y) === 'work') ? btn('ret', 'Also book Monday morning back', 'alt') : ''}</div>`];
    },
    track() {
      const x = S.rides[S.sel]; if (!x) return V.home();
      const [t, , e] = busOf(x)[x.bus], ph = S.sel === 0 ? S.phase : 'booked';
      const head = { coming: ['12 min', `until the bus reaches ${x.from}`], late: [addMin(t, 10), 'New time, 10 min late. No need to leave yet.'], here: ['Bus is here', 'Tell the driver your code'], board: [e, `Arriving at ${x.to}`] }[ph] || [t, `${dayName(x.day)} from ${x.from}. Tracking starts when the bus sets off.`];
      if (ph === 'missed') {
        const n = left(x, 0)[0];
        return [`${bar('Your ride')}<div class="body">${offNote()}<div><p class="clock">The ${t} has left</p><p class="mute">You weren’t on board at ${x.from}.</p></div>${n ? card(`<h3>Next bus, ${n[0][0]}</h3>${stops(x, n[0][0], n[0][2])}${btn('later', `Book ${n[0][0]}`, 'cta', `data-i="${n[1]}"`)}`) : card('<h3>No more buses today</h3><p class="mute">The next ones run on Monday.</p>')}${btn('ask', 'I was at the stop, tell support', 'txt', 'data-v="missed"')}</div>`];
      }
      const flat = noMap();
      return [`${flat ? bar('Your ride') : ''}<div class="body">${flat ? offNote() : '<i class="grab" aria-hidden="true"></i>'}<div><p class="clock">${head[0]}</p><p class="${ph === 'late' ? 'note late' : 'mute'}">${head[1]}</p></div>${ph === 'board' ? `<button type="button" class="row" role="switch" aria-checked="${S.wake}" data-a="wake"><div><b>Wake me before my stop</b><span class="mute">An alarm 5 minutes before</span></div><span class="sw"></span></button>` : codeRow()}${trip(x, '', addMin(t, late(x)), addMin(e, late(x)))}<div class="two">${btn('call', `${ic('call')}Call driver`, 'alt')}${btn('share', 'Share my ride', 'alt')}</div>${ph === 'board' && kind(x) === 'home' ? (S.asked ? '<p class="note" role="status"><b>Asked to stop at Sector 21 Metro</b>Your stop stays the same until the driver says yes.</p>' : btn('askstop', 'Ask to get off somewhere else', 'txt')) : ''}${ph === 'here' || ph === 'board' ? '' : `<div class="two">${btn('move', 'Change time', 'txt')}${btn('cancel', 'Cancel ride', 'txt red')}</div>`}</div>`, flat ? '' : 'track'];
    },
    rides() {
      const past = [['Thu, 31 Dec', 'home', '5:50 PM'], ['Thu, 31 Dec', 'work', '8:50 AM'], ['Wed, 30 Dec', 'home', '5:50 PM']];
      return [`${bar('My Rides', false)}<div class="body"><div class="sec"><h3>Upcoming</h3>${S.rides.length ? `<div class="list">${S.rides.map(rideRow).join('')}</div>` : `<p class="mute">Nothing booked. ${btn('go', 'Book your ride home', 'txt', 'data-to="home"')}</p>`}</div><div class="sec"><h3>Past</h3><div class="list">${(S.isNew ? [] : S.done ? [['Today', 'home', '5:50 PM'], ...past] : past).map(([d, dir, t]) => `<div class="row"><div><b>${d}, ${t}</b><span class="mute small">${names(usual()[dir]).join(' to ')}</span></div>${btn('pick', 'Book again', 'txt', `data-d="${dir}" data-go="times"`)}</div>`).join('')}</div>${S.isNew ? '<p class="mute">Rides you take show up here, ready to book again.</p>' : ''}</div></div>${tabs('rides')}`];
    },
    pass() {
      const active = S.left ? `<div class="passcard"><div class="plast"><div class="head"><b>Ride pass</b><span>Diksha</span></div><p class="count"><b>${S.left}</b>of ${S.total} rides left</p><div class="head end"><h3>${S.work} ⇄<br>${S.home}</h3><b>₹125/ride</b></div></div>${holes(S.total, S.left)}<p class="small">${S.renewed ? 'Valid till 2 Feb' : 'Ends tomorrow, Sun 3 Jan'}${S.carried ? `. Includes ${S.carried} ${S.carried > 1 ? 'rides' : 'ride'} carried over from your last pass.` : ''}<br>Works on the ${LINE} line.</p>${S.renewed ? '' : btn('go', 'Renew for ₹1,250', 'cta', 'data-to="buy"')}</div>` : `<div class="panel"><div><h3>No active pass</h3><p class="mute">10 rides between ${S.work} and ${S.home}.</p></div>${btn('go', `${S.isNew ? 'Buy' : 'Renew'} for ₹1,250`, 'cta', 'data-to="buy"')}</div>`;
      return [`${bar('Pass', false)}<div class="body">${active}${S.extra.map(x => `<div class="panel"><div><h3>${x.from} ⇄ ${x.to}</h3><p class="mute">10 of 10 rides left</p></div></div>`).join('')}${S.isNew ? '' : `<details><summary>Past passes (1)</summary><div class="row"><div><b>Vatika Chowk ↔ Dwarka Mor Metro</b><span class="mute small">Ended 6 Dec 2026</span></div></div></details>`}${btn('other', 'Buy a pass for other stops', 'txt')}</div>${tabs('pass')}`];
    },
    buy() {
      const t = S.forPass ? { from: S.from, to: S.to } : usual().home;
      return [`${bar(S.forPass || S.isNew ? 'Buy pass' : 'Renew pass')}<div class="body">${stops(t)}<div class="panel"><div class="pair"><b>10 rides</b><b class="sum">₹1,250</b></div><div class="pair"><span class="mute">Either direction, ₹125 a ride</span><span class="tag">Save ₹60 a ride</span></div></div><div class="sec" role="radiogroup" aria-label="Pay with"><h3>Pay with</h3>${[['upi', 'UPI'], ['card', 'Card']].map(([v, n]) => `<label class="pick"><input type="radio" name="m" data-a="method" data-v="${v}" ${S.method === v ? 'checked' : ''}><div><b>${n}</b></div></label>`).join('')}</div></div><div class="foot">${btn('paypass', 'Pay ₹1,250', 'cta', S.off ? 'disabled' : '')}</div>`];
    },
    profile() {
      const row = (a, x, i, h, sub) => `<button type="button" class="row" data-a="${a}" ${x}>${ic(i)}<div><b>${h}</b><span class="mute">${sub}</span></div>${ic('next')}</button>`;
      return [`${bar('Profile', false)}<div class="body"><div class="sec me"><span class="av" aria-hidden="true">D</span><div><h3>Diksha</h3><p class="mute">${S.left ? `${S.left} pass ${S.left > 1 ? 'rides' : 'ride'} left` : 'No active pass'}</p></div></div><div class="sec"><div class="list">${row('field', 'data-k="home"', 'home', S.home, 'Home stop')}${row('field', 'data-k="work"', 'work', S.work, 'Work stop')}${row('go', 'data-to="usuals"', 'clock', 'Usual buses', `${BUS.work[S.uw][0]} and ${BUS.home[S.uh][0]}`)}</div></div><div class="sec"><div class="list">${row('go', 'data-to="pass"', 'pass', 'Passes', 'Renew, or buy for other stops')}<button type="button" class="row" role="switch" aria-checked="${S.alerts}" data-a="alerts">${ic('bell')}<div><b>Bus alerts</b><span class="mute">When it leaves, and if it’s late</span></div><span class="sw"></span></button></div></div></div>${tabs('profile')}`];
    },
    support() {
      const x = helpRide(), t = x && busOf(x)[x.bus][0];
      const row = (v, i, h, sub) => `<button type="button" class="row" data-a="help" data-v="${v}">${ic(i)}<div><b>${h}</b>${sub ? `<span class="mute">${sub}</span>` : ''}</div>${ic('next')}</button>`;
      const faq = (h, p) => `<details><summary>${h}</summary><p class="mute">${p}</p></details>`;
      return [`${bar('Support', false)}<div class="body">${offNote()}${x ? card(`<div class="head"><div><h3>Your ${t} ride</h3><p class="small mute">${dayName(x.day)} · ${names(x).join(' to ')}</p></div><b>${PLATE}</b></div>${x.past ? '' : `<div class="two">${btn('open', 'Track bus', 'cta', 'data-i="0"')}${btn('call', `${ic('call')}Call driver`, 'alt')}</div>`}`) : ''}
        ${S.chats.length ? `<div class="sec"><h3>Your chats</h3><div class="list">${S.chats.map((c, i) => `<button type="button" class="row" data-a="chat" data-i="${i}">${ic('chat')}<div><b>${c.topic}</b><span class="mute">${c.ride || 'Open'}</span></div>${ic('next')}</button>`).join('')}</div></div>` : ''}
        <div class="sec"><h3>${x ? 'What’s wrong?' : 'How can we help?'}</h3><div class="list">${x && !x.past ? row('missed', 'clock', 'I missed my bus', 'See the next one') : ''}${row('lost', 'bag', 'I left something on the bus')}${row('pay', 'pass', 'A payment or refund')}${row('other', 'chat', 'Something else')}</div></div>
        <div class="sec faq"><h3>Common questions</h3>${faq('What happens to unused pass rides?', 'Renew before your pass ends and the rides you have left are added to the new one.')}${faq('Can I cancel a ride?', 'Yes, until the bus leaves. A pass ride goes back to your pass. A single ride is refunded.')}${faq('Can I use my pass both ways?', `Yes. It covers ${S.work} and ${S.home} in either direction.`)}</div></div>${tabs('support')}`];
    },
    chat() {
      const c = S.chats[S.chat];
      return [`${bar(c.topic)}<div class="body thread">${c.ride ? `<p class="small mute about">Shared with support: ${c.ride}</p>` : ''}<div class="msgs" role="log" aria-label="Messages">${c.msgs.map(([who, m]) => `<p class="${who}"><span class="vh">${who === 'me' ? 'You' : 'Support'}: </span>${esc(m)}</p>`).join('')}</div></div><div class="foot say"><input id="say" name="message" autocomplete="off" enterkeyhint="send" aria-label="Message" placeholder="Write a message…" value="${esc(S.draft)}">${btn('say', ic('send'), 'icb', `aria-label="Send"${S.off ? ' disabled' : ''}`)}</div>`];
    },
    welcome() {
      return [`<div class="body hello"><p class="word" translate="no">Early Shuttle</p><div class="card" role="img" aria-label="Example: your next bus home, 5:50 PM, Cyber Hub to Dwarka Sector 10"><div class="head"><b>Next bus home</b><span class="tag">Your usual</span></div><p class="clock">5:50 PM</p>${stops({ from: WORK, to: HOME })}</div><div><h2 class="huge" tabindex="-1">Your next bus, already found</h2><p class="lede">Save home and work once. The app opens on your ride from then on.</p></div></div><div class="foot bare">${btn('start', 'Get started', 'cta')}${btn('start', 'I have an account', 'txt', 'data-v="old"')}</div>`, 'lime'];
    },
    phone() {
      return [`${bar(S.sent ? 'Enter the code' : 'Your mobile number')}<div class="body">${S.old ? '' : STEP(1)}<p class="mute">${S.sent ? `Sent to +91 ${S.phone}` : 'We text you a 4 digit code to sign in.'}</p>${S.sent
        ? '<label class="field"><span>Code</span><input id="otp" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="4" aria-describedby="err"></label>'
        : `<label class="field"><span>+91</span><input id="tel" type="tel" name="phone" inputmode="numeric" autocomplete="tel-national" maxlength="11" aria-label="Mobile number, 10 digits" aria-describedby="err" value="${S.phone}"></label>`}<p id="err" class="err" role="alert">${S.err}</p><p class="small mute">Preview: nothing is sent. Any ${S.sent ? '4' : '10'} digits work.</p></div><div class="foot">${S.sent ? btn('verify', 'Continue', 'cta') : btn('send', 'Send code', 'cta')}</div>`];
    },
    setup() {
      const f = (k, label) => `<button type="button" class="field" data-a="field" data-k="${k}"><span>${label}</span><b class="${S[k] ? '' : 'mute'}">${S[k] || 'Choose a stop'}</b></button>`;
      return [`${bar('Your two stops')}<div class="body">${STEP(2)}<p class="mute">The stop near home, and the one near work. You can change these in Profile.</p><div class="od-box">${f('home', 'Home')}${f('work', 'Work')}</div></div><div class="foot">${btn('go', 'Continue', 'cta', `data-to="usuals"${S.home && S.work ? '' : ' disabled'}`)}</div>`];
    },
    usuals() {
      const row = (k, v, label) => `<div class="sec"><h3>${label}</h3><div class="chips time" role="group" aria-label="${label}">${BUS[k].map(([d], i) => btn('usual', d, '', `data-v="${v}" data-i="${i}" aria-pressed="${S[v] === i}"`)).join('')}</div></div>`;
      return [`${bar('Your usual buses')}<div class="body">${S.setup ? STEP(3) : ''}${row('work', 'uw', `To ${S.work || WORK}`)}${row('home', 'uh', `Back to ${S.home || HOME}`)}<div class="sec"><button type="button" class="row" role="switch" aria-checked="${S.alerts}" data-a="alerts"><div><b>Tell me if it’s late</b><span class="mute">Only for buses you’ve booked</span></div><span class="sw"></span></button></div></div><div class="foot">${S.setup ? btn('finish', 'Show my next bus', 'cta') : btn('back', 'Save', 'cta')}</div>`];
    }
  };
  // help always knows which ride you mean: the booked one, or the one you just got off
  const helpRide = () => S.rides[0] || (S.done ? { from: S.work, to: S.home, day: 0, bus: 1, past: true } : null);
  const esc = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const SETUP = ['welcome', 'phone', 'setup', 'usuals'];

  // what each screen changes, for whoever is being pitched
  const W = {
    home: [['Today', 'Opens on an empty search and ads. The last ride comes first.'], ['Here', 'Your stops, the next buses and one Book button. Once booked, the same card holds the bus number, code and call.']],
    search: [['Today', 'Two blank fields every time.'], ['Here', 'Your two trips are one tap. This screen is a proposal, not compared with yours.']],
    times: [['Today', 'Times sit below price and passes. Dates have no weekday.'], ['Here', 'Times first, with arrival. Weekdays on dates, and an empty day says what to do.']],
    review: [['Today', 'The only pass still has to be selected, and is confirmed in three places.'], ['Here', 'The pass is already applied. One price, one button.']],
    booked: [['Today', 'Shows when you booked. Cancel is as big as Download.'], ['Here', 'Shows when and where the bus leaves. Booking time is inside the receipt.']],
    track: [['Today', 'The code shows, but the bus number and call are on another screen. Reschedule lists the bus you’re already on.'], ['Here', 'Time, code, bus number and call together, with labelled stops.']],
    rides: [['Here', 'Book the same ride again from any past trip.']],
    pass: [['Today', 'Expired passes stay in the list. Passes are named after the line, not your stops.'], ['Here', 'Only the live pass shows, named by your stops. Carried-over rides are explained.']],
    buy: [['Today', 'You scroll to find the line you ride, then buy.'], ['Here', 'Your stops are filled in. One payment.']],
    stop: [['Here', 'Type to find a stop. This screen is a proposal, not compared with yours.']],
    profile: [['Here', 'Your two stops drive every shortcut in the app.']],
    support: [['Here', 'Starts from your ride, with the bus number already attached. This screen is a proposal, not compared with yours.']], chat: [['Here', 'Your ride details go with the first message, so you don’t have to explain which bus.']],
    welcome: [['Here', 'Shows what the app does with an example ride, then asks for three things.']], phone: [['Here', 'One number, one code. Mistakes are explained under the field.']],
    setup: [['Here', 'The one thing worth asking first. Every later screen uses these two stops.']], usuals: [['Here', 'Your usual bus is marked from the first visit, instead of after many rides.']]
  };

  let map, layer, mapOK = !!window.L;
  const drawMap = () => {
    if (!mapOK) { mapwrap.innerHTML = '<p style="padding:96px 24px">The map could not load. Your bus time is below.</p>'; return; }
    const R = { ride: window.ROUTE.ride, approach: window.ROUTE.approach }, x = S.rides[S.sel], home = kind(x) === 'home', ride = home ? R.ride : [...R.ride].reverse(), ph = S.sel === 0 ? S.phase : 'booked';
    if (!map) { map = L.map('map', { zoomControl: false, scrollWheelZoom: false }); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors', maxZoom: 19, referrerPolicy: 'strict-origin-when-cross-origin' }).addTo(map); layer = L.layerGroup().addTo(map); mapwrap.insertAdjacentHTML('beforeend', btn('back', ic('back'), 'icb mapback', 'aria-label="Back"')); }
    layer.clearLayers(); map.invalidateSize();
    const pin = (p, label, c = '') => L.marker(p, { icon: L.divIcon({ className: `pin ${c}`, html: `<i></i><span>${label}</span>`, iconAnchor: [8, 16] }), keyboard: false }).addTo(layer);
    const coming = home && (ph === 'coming' || ph === 'late'), path = coming ? R.approach : ride;
    const live = ph === 'coming' || ph === 'late', road = live ? path.slice(Math.floor((path.length - 1) * { coming: .35, late: .12 }[ph])) : ride; // while it's coming, only the road between the bus and the stop matters
    L.polyline(road, { color: '#1d6b3a', weight: 5 }).addTo(layer);
    if (ph !== 'here') pin(ride[0], 'Your stop'); if (!live) pin(ride.at(-1), x.to, 'end');
    const at = { coming: .35, late: .12, here: 1, board: .5 }[ph]; if (at !== undefined) { const p = ph === 'board' ? ride[Math.floor((ride.length - 1) * at)] : ph === 'here' ? ride[0] : path[Math.floor((path.length - 1) * at)]; pin(p, ph === 'here' ? 'Bus at your stop' : 'Bus', 'bus'); }
    map.fitBounds(L.latLngBounds(live ? road : ph === 'here' ? ride.slice(0, 8) : ride), { paddingTopLeft: [48, 120], paddingBottomRight: [136, 72] });
  };

  const route = () => (location.hash.slice(1).split('?')[0] in V) ? location.hash.slice(1) : 'home';
  // quick decisions open as a popup over whatever screen you were on; Back or a tap outside closes it
  const POP = ['review', 'booked', 'buy'];
  let last = '', base = 'home', lastPop = false, opener = null;
  const keyOf = e => [e.dataset.a, e.dataset.i, e.dataset.v, e.dataset.to], refocus = k => k && [...app.querySelectorAll(`[data-a="${k[0]}"]`)].find(e => String(keyOf(e)) === String(k));
  const draw = () => {
    const now = route();
    if (['booked', 'track'].includes(now) && !S.rides[S.sel]) { location.replace('#home'); return; }
    if (now === 'chat' && !S.chats[S.chat]) { location.replace('#support'); return; }
    if (!SETUP.includes(now) && now !== 'stop') { S.home ||= HOME; S.work ||= WORK; }
    const pop = POP.includes(now), wasPop = lastPop; lastPop = pop; if (!pop) base = now;
    const r = base, [html, cls = ''] = V[r](), same = r === last, y = app.querySelector('.body')?.scrollTop, a = document.activeElement, key = a?.closest?.('#app') ? keyOf(a) : null;
    app.className = cls; app.innerHTML = html; if (same && y) app.querySelector('.body').scrollTop = y;
    if (!pop && (key || wasPop)) (refocus(wasPop ? opener : key) || app.querySelector('h2'))?.focus({ preventScroll: true });
    mapwrap.hidden = cls !== 'track'; mapwrap.style.height = `${app.parentElement.offsetHeight - app.offsetHeight + 24}px`; if (!mapwrap.hidden) drawMap();
    app.inert = pop;
    if (pop) { const open = !sheetEl.hidden; sheetEl.hidden = false; sheetEl.innerHTML = `<div class="pop ${open ? '' : 'in'}" role="dialog" aria-modal="true" aria-labelledby="ph">${V[now]()[0].replace('<h2', '<h2 id="ph"').replace(ic('back'), ic('close')).replace('aria-label="Back"', 'aria-label="Close"')}</div>`; ((key && sheetEl.querySelector(`[data-a="${key[0]}"]:is([data-v="${key[2]}"], :not([data-v]))`)) || sheetEl.querySelector('button')).focus({ preventScroll: true }); }
    $('#clock').textContent = S.clock; last = r;
    $('#why').innerHTML = (W[now] || W.home).map(([h, t]) => `<p><b>${h}</b>${t}</p>`).join('');
    document.querySelectorAll('[data-sc]').forEach(e => e.setAttribute('aria-pressed', e.dataset.sc === S.sc));
  };
  app.addEventListener('scroll', e => { if (!e.target.classList?.contains('promos')) return; const n = Math.round(e.target.scrollLeft / e.target.clientWidth); app.querySelectorAll('.pips button').forEach((d, i) => d.classList.toggle('on', i === n)); }, true);
  app.addEventListener('input', e => { if (e.target.id !== 'filter') return; const v = e.target.value.trim().toLowerCase(); let n = 0; app.querySelectorAll('[data-n]').forEach(x => { x.hidden = !x.dataset.n.toLowerCase().includes(v); n += !x.hidden; }); $('#none').hidden = n > 0; });
  const go = to => { if (route() === to && location.hash) draw(); else if (POP.includes(route())) location.replace('#' + to); else location.hash = to; };
  const sheet = (html) => { const shut = !html && !sheetEl.hidden && !POP.includes(route()); sheetEl.hidden = !html; sheetEl.innerHTML = html ? `<div role="dialog" aria-modal="true" aria-labelledby="sh">${html}</div>` : ''; app.inert = mapwrap.inert = !!html; if (html) sheetEl.querySelector('button').focus(); else if (shut) refocus(opener)?.focus({ preventScroll: true }); };

  const dismiss = () => POP.includes(route()) ? A.back() : sheet();
  const A = {
    back() { if (route() === 'phone' && S.sent) { S.sent = false; S.err = ''; return draw(); } history.length > 1 && location.hash ? history.back() : go('home'); },
    go(e) { const to = e.dataset.to; if (to === 'home' || to === 'pass' || (to === 'buy' && route() !== 'search') || to === 'search') S.forPass = false; if (to === 'search' && route() === 'home') Object.assign(S, (({ from, to }) => ({ from, to }))(S.rides[0] || next().t)); S.toReview = to === 'buy' && route() === 'review'; S.failed = false; go(to); },
    day(e) { S.day = +e.dataset.i; draw(); },
    slot(e) { S.slot = +e.dataset.i; draw(); },
    time(e) { S.bus = +e.dataset.i; S.pay = passFor(S, S.day) ? 'pass' : 'one'; go('review'); },
    review(e) { const n = next(); Object.assign(S, n.t, { day: n.day, bus: +e.dataset.i, failed: false }); S.pay = passFor(S, S.day) ? 'pass' : 'one'; go('review'); },
    field(e) { S.field = e.dataset.k; go('stop'); },
    stop(e) { const other = { from: 'to', to: 'from', home: 'work', work: 'home' }[S.field]; if (S[other] === e.dataset.n) S[other] = S[S.field]; S[S.field] = e.dataset.n; history.back(); },
    swap() { S.slot = -1; [S.from, S.to] = [S.to, S.from]; draw(); },
    other() { S.forPass = true; S.from = 'Dwarka Mor Metro'; S.to = 'Vatika Chowk'; go('search'); },
    pick(e) { Object.assign(S, usual()[e.dataset.d], { bus: usualBus(e.dataset.d) }); S.day = e.dataset.d === 'work' || next().day ? 2 : 0; S.slot = -1; go(S.forPass ? 'buy' : e.dataset.go || 'times'); },
    ret() { Object.assign(S, usual().work, { bus: S.uw, day: 2, failed: false }); S.pay = passFor(S, 2) ? 'pass' : 'one'; go('review'); },
    pay(e) { S.pay = e.dataset.v; draw(); }, method(e) { S.method = e.dataset.v; draw(); },
    confirm() {
      const x = { from: S.from, to: S.to, day: S.day, bus: S.bus, pay: S.pay }, at = y => y.day * 1440 + mins(busOf(y)[y.bus][0]);
      if (S.phase === 'missed') { S.rides.shift(); S.phase = 'before'; } // the new booking replaces the bus that left
      if (x.pay === 'pass') S.left--; if (x.pay === 'free') S.free = false; S.failed = false;
      S.rides = [...S.rides, x].sort((a, b) => at(a) - at(b)); S.sel = S.rides.indexOf(x);
      if (S.phase === 'before') S.phase = 'booked'; location.replace('#booked');
    },
    open(e) { S.sel = +e.dataset.i; go('track'); },
    wake() { S.wake = !S.wake; draw(); }, alerts() { S.alerts = !S.alerts; draw(); },
    call() {
      // most calls ask one thing, so answer it before the phone rings
      const x = S.rides[0], t = busOf(x)[x.bus][0], h = { coming: ['Your bus is 12 min away', `It reaches ${x.from} at ${t}.`], late: ['Your bus is 10 min late', `It reaches ${x.from} at ${addMin(t, 10)}. Your seat is still booked.`] }[S.phase];
      if (h && !S.off) return sheet(`<h2 id="sh">${h[0]}</h2><p class="mute">${h[1]}</p>${btn('close', 'Okay', 'cta')}${btn('calling', `${ic('call')}Call anyway`, 'alt')}<p class="small mute">While the bus is moving, a copilot answers for the driver.</p>`);
      sheet(`<h2 id="sh">Call your driver</h2><p class="mute">The call goes through Early Shuttle, so neither of you sees the other’s number. While the bus is moving, a copilot answers for the driver.</p>${btn('calling', `${ic('call')}Start call`, 'cta')}${btn('close', 'Not now', 'txt')}`); },
    calling() { sheet(`<h2 id="sh" role="status">Calling your driver…</h2><p class="mute">Preview only, no call is made.</p>${btn('close', 'End call', 'cta')}`); },
    share() { sheet(`<h2 id="sh">Share my ride</h2><p class="mute">Sends a live link with the bus number and your arrival time.</p>${btn('shared', 'Copy link', 'cta')}${btn('close', 'Not now', 'txt')}`); },
    shared() { sheet(`<h2 id="sh" role="status">Link copied</h2><p class="mute">Preview only, nothing was shared.</p>${btn('close', 'Done', 'cta')}`); },
    // only buses you could actually move to: not the one you're on, not one that has left, not one you already hold
    move(e) {
      const x = S.rides[S.sel], all = busOf(x), t = all[x.bus][0], opts = left(x, x.day).filter(([, i]) => !S.rides.some(y => y.day === x.day && y.bus === i && y.from === x.from && y.to === x.to));
      if (S.off) return sheet(`<h2 id="sh">No internet</h2><p class="mute">Connect to change the time. You’re still on the ${t}.</p>${btn('close', 'Okay', 'cta')}`);
      if (!opts.length) return sheet(`<h2 id="sh">No other buses ${x.day ? 'that day' : 'today'}</h2><p class="mute">You’re on the ${t}${x.bus === all.length - 1 ? ', the last one' : ''}. Your booking hasn’t changed.</p>${btn('close', 'Keep my ride', 'cta')}`);
      const n = e.dataset.n ? +e.dataset.n : (opts.find(([, i]) => i > x.bus) || opts[0])[1];
      sheet(`<h2 id="sh">Move to another bus</h2><p class="mute">You’re on the ${t}, ${dayName(x.day).toLowerCase() === 'today' ? 'today' : dayName(x.day)}.</p><div class="slots" role="group" aria-label="Choose a new time">${opts.map(([[a, , z], i]) => `<button type="button" data-a="move" data-n="${i}" aria-pressed="${i === n}" aria-label="${a}, reaches ${z}"><b>${a}</b><span>${z}</span></button>`).join('')}</div>${btn('moved', `Move to ${all[n][0]}`, 'cta', `data-i="${n}"`)}${btn('close', `Keep ${t}`, 'txt')}<p class="small mute">${x.pay === 'pass' ? 'Your pass ride moves with it.' : x.pay === 'free' ? 'Your free ride moves with it.' : 'Your ₹185 moves with it.'} Nothing more to pay.</p>`);
      if (e.dataset.n) sheetEl.querySelector('[aria-pressed=true]').focus();
    },
    moved(e) {
      const x = S.rides[S.sel], at = y => y.day * 1440 + mins(busOf(y)[y.bus][0]); x.bus = +e.dataset.i;
      if (S.sel === 0) S.phase = 'booked'; S.rides.sort((a, b) => at(a) - at(b)); S.sel = S.rides.indexOf(x);
      draw(); sheet(`<h2 id="sh" role="status">You’re on the ${busOf(x)[x.bus][0]}</h2><p class="mute">Be at ${x.from} by ${addMin(busOf(x)[x.bus][0], -5)}. It reaches ${x.to} at ${busOf(x)[x.bus][2]}.</p>${btn('close', 'Done', 'cta')}`);
    },
    cancel() { sheet(`<h2 id="sh">Cancel this ride?</h2><p class="mute">${S.rides[S.sel].pay === 'pass' ? 'The ride goes back to your pass.' : S.rides[S.sel].pay === 'free' ? 'You keep your free ride.' : '₹185 is refunded.'}</p>${btn('close', 'Keep my ride', 'cta')}${btn('drop', 'Cancel ride', 'txt red')}`); },
    drop() { const [x] = S.rides.splice(S.sel, 1); if (x.pay === 'pass') S.left++; if (x.pay === 'free') S.free = true; if (S.sel === 0) S.phase = S.rides.length ? 'booked' : 'before'; S.sel = 0; sheet(); go('home'); },
    offer() { sheet(`<h2 id="sh">1 free ride for new customers</h2><p class="mute">Applied to your first booking. Early Shuttle sets who qualifies and until when.</p>${btn('close', 'Got it', 'cta')}`); },
    askstop() { const x = S.rides[S.sel]; sheet(`<h2 id="sh">Get off at Sector 21 Metro?</h2><p class="mute">It’s on the way. The driver is asked when it’s safe and can say no. Until then you’re booked to ${x.to}.</p>${btn('asked', 'Ask the driver', 'cta')}${btn('close', `Keep ${x.to}`, 'txt')}<p class="small mute">Preview: one sample stop, no request is sent.</p>`); },
    asked() { S.asked = true; sheet(); draw(); },
    close() { sheet(); },
    help(e) {
      const v = e.dataset.v, x = helpRide(), t = x && busOf(x)[x.bus][0];
      const later = v === 'missed' && x.day === 0 && kind(x) !== 'other' ? left(x, 0).find(([, i]) => i > x.bus) : null;
      if (later) return sheet(`<h2 id="sh">The next bus is ${later[0][0]}</h2><p class="mute">It reaches ${x.to} at ${later[0][2]}. ${S.phase === 'missed' ? '' : `Your ${t} booking stays until you cancel it.`}</p>${btn('later', `Book ${later[0][0]}`, 'cta', `data-i="${later[1]}"`)}${btn('ask', 'Chat with support', 'txt', 'data-v="missed"')}`);
      A.ask(e);
    },
    later(e) { const { from, to } = S.rides[0]; Object.assign(S, { from, to, day: 0, bus: +e.dataset.i, failed: false }); S.pay = passFor(S, 0) ? 'pass' : 'one'; sheet(); go('review'); },
    ask(e) {
      const [topic, q] = { missed: ['I missed my bus', 'What happened? If the bus came early or didn’t stop, tell us.'], lost: ['I left something on the bus', 'What did you leave, and where were you sitting?'], pay: ['A payment or refund', 'Which payment is this about, and what went wrong?'], other: ['Something else', 'How can we help?'] }[e.dataset.v], x = helpRide();
      let i = S.chats.findIndex(c => c.topic === topic);
      if (i < 0) i = S.chats.push({ topic, ride: x ? `${dayName(x.day)}, ${busOf(x)[x.bus][0]} · ${PLATE}` : '', msgs: [['them', q]] }) - 1;
      S.chat = i; S.draft = ''; sheet(); go('chat');
    },
    chat(e) { S.chat = +e.dataset.i; S.draft = ''; go('chat'); },
    say() { const m = S.draft.trim(); if (m && !S.off) { const c = S.chats[S.chat], first = c.msgs.length === 1; c.msgs.push(['me', m]); if (first) c.msgs.push(['them', 'Got it. Preview only: in the real app, a person at Early Shuttle would reply here.']); S.draft = ''; draw(); const b = app.querySelector('.body'); b.scrollTop = b.scrollHeight; } $('#say').focus(); },
    slide(e) { const p = app.querySelector('.promos'); p.scrollTo({ left: e.dataset.i * p.clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); },
    start(e) { Object.assign(S, { old: e.dataset.v === 'old', sent: false, err: '', setup: true }); go('phone'); },
    send() { const n = S.phone.replace(/\D/g, ''); if (n.length !== 10) { S.err = 'Enter all 10 digits of your mobile number.'; draw(); $('#tel').focus(); return; } Object.assign(S, { phone: n, sent: true, err: '' }); draw(); $('#otp').focus(); },
    verify() { if (!/^\d{4}$/.test($('#otp').value)) { S.err = 'Enter the 4 digits from the text.'; draw(); $('#otp').focus(); return; } S.err = ''; if (S.old) { Object.assign(S, fresh()); go('home'); } else go('setup'); },
    usual(e) { S[e.dataset.v] = +e.dataset.i; draw(); },
    finish() { Object.assign(S, next().t, { setup: false }); location.replace('#home'); },
    paypass() {
      if (S.forPass && kind(S) === 'other') S.extra.push({ from: S.from, to: S.to });
      else { S.total = 10 + S.left; S.carried = S.left; S.left = S.total; S.renewed = true; }
      S.forPass = false; S.pay = 'pass'; sheet(); location.replace(S.toReview ? '#review' : '#pass'); S.toReview = false;
    }
  };
  $('#app').addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (t) { if (app.contains(t)) opener = keyOf(t); A[t.dataset.a](t); } else if (e.target === sheetEl) dismiss(); });
  app.addEventListener('input', e => { if (e.target.id === 'tel') S.phone = e.target.value; if (e.target.id === 'say') S.draft = e.target.value; });
  addEventListener('offline', () => { S.off = true; draw(); }); addEventListener('online', () => { S.off = false; draw(); });
  addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('#tel,#otp')) app.querySelector('.foot .cta').click(); if (e.key === 'Enter' && e.target.id === 'say') A.say(); if (e.key === 'Escape' && !sheetEl.hidden) dismiss(); });
  addEventListener('hashchange', () => { sheet(); draw(); });

  // the loader: covers the app until fonts, map and times are in, never longer than 4 seconds
  const splash = () => { const el = $('#splash'), t0 = performance.now(); el.hidden = false; el.style.animation = 'none'; el.offsetWidth; el.style.animation = ''; clearTimeout(splash.t);
    const end = () => { clearTimeout(splash.t); splash.t = setTimeout(() => el.hidden = true, Math.max(0, 1200 - (performance.now() - t0))); };
    splash.t = setTimeout(() => el.hidden = true, 4000); document.readyState === 'complete' ? end() : addEventListener('load', end, { once: true }); };

  // jump to a moment of the day: sets the state and the screen together
  const scene = n => {
    sheet(); S = fresh(); S.sc = n;
    const booked = { from: WORK, to: HOME, day: 0, bus: 1, pay: 'pass' };
    if (['coming', 'late', 'here', 'board'].includes(n)) Object.assign(S, { rides: [booked], left: 0, phase: n, clock: { coming: '5:38', late: '5:38', here: '5:50', board: '6:12' }[n] });
    if (n === 'missed') Object.assign(S, { rides: [booked], left: 0, phase: n, clock: '5:54' });
    if (n === 'move' || n === 'last') Object.assign(S, { rides: [{ ...booked, bus: n === 'last' ? 2 : 1 }], left: 0, phase: 'booked', clock: n === 'last' ? '5:55' : '5:03' });
    if (n === 'done') Object.assign(S, { done: true, left: 0, from: HOME, to: WORK, day: 2, clock: '6:42' });
    if (n === 'empty') Object.assign(S, { left: 0 });
    if (n === 'new') { Object.assign(S, { isNew: true, free: true, left: 0, total: 0, carried: 0, home: '', work: '' }); splash(); }
    if (n === 'offline') Object.assign(S, { off: true, rides: [booked], left: 0, phase: 'booked' });
    if (n === 'failed') Object.assign(S, { failed: true, left: 0, pay: 'one' });
    go(n === 'new' ? 'welcome' : n === 'failed' ? 'review' : n === 'empty' ? 'pass' : ['coming', 'late', 'here', 'board', 'missed', 'move', 'last'].includes(n) ? 'track' : 'home');
    if (n === 'move' || n === 'last') setTimeout(() => A.move({ dataset: {} }), 30);
  };
  document.querySelectorAll('[data-sc]').forEach(e => e.onclick = () => scene(e.dataset.sc));

  const fit = () => { const real = !embed && innerWidth < 760; root.classList.toggle('real', real); if (real) { root.style.setProperty('--k', innerWidth / 393); root.style.setProperty('--h', `${innerHeight * 393 / innerWidth}px`); } else root.style.setProperty('--k', embed ? Math.min(innerWidth / 423, innerHeight / 876) : Math.max(.5, Math.min(1, (innerHeight - 32) / 876))); map?.invalidateSize(); };
  addEventListener('resize', fit); fit();
  S = fresh(); const sc = q.get('at'); if (!sc) splash(); if (sc) { const h = location.hash; scene(sc); if (h) location.replace(h); } draw();
})();
