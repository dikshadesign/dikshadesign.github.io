// Early Shuttle proposal, driver side: one trip, four stops. Same sample trip, bus and code as the rider app.
(() => {
  const $ = s => document.querySelector(s), app = $('#screen'), sheetEl = $('#sheet'), mapwrap = $('#mapwrap'), root = document.documentElement;
  const q = new URLSearchParams(location.search), embed = q.has('embed'); root.classList.toggle('embed', embed);
  const P = { mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm-7-4a7 7 0 0 0 14 0m-7 7v3', back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', call: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', tick: 'M5 12.5 10 17l9-10', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-14v5l3 2', bus: 'M5 5h14v12H5zM5 11h14M8 17v2m8-2v2M8 14h.01M16 14h.01', hurt: 'M12 5v14M5 12h14', del: 'M9 6h11v12H9l-5-6zM12 10l4 4m0-4-4 4', help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.300-1 .8-1 1.700M12 16.500h.01' };
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  const esc = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const btn = (a, t, c = '', x = '') => `<button type="button" data-a="${a}" class="${c}" ${x}>${t}</button>`;
  const row = (a, i, h, sub = '', x = '') => `<button type="button" class="row" data-a="${a}" ${x}>${i ? ic(i) : ''}<div><b>${h}</b>${sub ? `<span class="mute">${sub}</span>` : ''}</div>${ic('next')}</button>`;
  // times are minutes after midnight; "left" is how far off the stop is when the driving screen opens
  const SPOT = 'Sector 21 Metro'; // on the sample road, about three quarters of the way to Dwarka Sector 10
  const STOPS = [['Vatika Chowk', 1040], ['Cyber Hub', 1070, 12], ['Dwarka Sector 10', 1122, 30], ['Dwarka Mor Metro', 1140, 12]], LAST = 3;
  // [name, code, gets on, gets off]. All made up; 4826 is the code in the rider app.
  const RIDERS = [['Aman', '1935', 0, 2], ['Neha', '7302', 0, 3], ['Imran', '5518', 0, 3], ['Kavya', '6047', 0, 3], ['Diksha', '4826', 1, 2], ['Rohan', '2291', 1, 2], ['Meera', '8154', 1, 3], ['Arjun', '3760', 1, 3], ['Sana', '9408', 1, 2]];
  const tm = m => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'AM' : 'PM'}`, n = (k, one = 'rider') => `${k} ${one}${k === 1 ? '' : 's'}`;
  const fresh = () => ({ sc: 'before', plate: 'HR 55 AB 1234', mode: 'idle', i: 0, t: 1030, late: 0, pick: 10, st: RIDERS.map(() => ''), code: '', msg: '', ok: false, off: false, halt: false, called: false, found: '', v: null, lang: 'en', call: null, calls: 0, req: '', extra: null });
  let S = fresh();
  const due = i => STOPS[i][1] + S.late;
  const who = f => RIDERS.map((r, i) => i).filter(i => f(RIDERS[i], S.st[i]));
  const waiting = () => who((r, s) => r[2] === S.i && !s), here = () => who((r, s) => r[2] === S.i), leaving = i => who((r, s) => r[3] === i && s === 'on').filter(k => k !== S.extra?.i || (S.mode === 'stop' && !S.extra.done)), stillOn = a => a.filter(k => !(S.extra?.done && k === S.extra.i));
  const onBus = () => stillOn(who((r, s) => s === 'on' && (r[3] > S.i || (r[3] === S.i && S.mode === 'drive')))), toTell = () => stillOn(who((r, s) => (s === 'on' && r[3] >= S.i) || (!s && r[2] >= S.i)));
  // a request or message that hasn't been answered yet stays one tap away, on the road and at the stop
  const pending = () => S.req ? `<div class="sec">${row('req', S.req === 'office' ? 'call' : 'help', S.req === 'office' ? 'Message from the office' : 'Rohan asked for a different stop', 'Waiting for your answer')}</div>` : '';
  const list = a => a.map(i => RIDERS[i][0]).join(', ').replace(/, ([^,]*)$/, ' and $1');
  const offNote = () => S.off ? '<div class="note" role="status"><b>No internet</b>Codes still work. Updates to riders go out when you’re back online.</div>' : '';
  const helpBtn = () => btn('help', `${ic('help')}Help`, 'txt', 'style="margin-left:auto"');
  const bar = (title, back = true) => `<div class="bar">${back ? btn('home', ic('back'), 'icb', 'data-back aria-label="Back to today"') : ''}<h2 tabindex="-1">${title}</h2>${helpBtn()}</div>`;

  const V = {
    today() {
      const over = S.mode === 'done', going = S.mode !== 'idle' && !over;
      const line = `<ul class="stops all">${STOPS.map(([s], i) => { const on = who(r => r[2] === i).length, off = who(r => r[3] === i).length; return `<li class="${going && i < S.i ? 'past' : ''}"><div><b>${s}</b><span class="small mute">${on ? `${on} get on` : `${off} get off`}</span></div><span>${tm(due(i))}</span></li>`; }).join('')}</ul>`;
      const main = over ? `<section class="card"><div><h3>You’re done for today</h3><p class="mute">Next trip is Monday at 8:30 AM. No buses on Sunday.</p></div></section>`
        : `<section class="card"><div class="head"><span class="tag ${S.late && going ? 'late' : ''}">${going ? (S.halt ? 'Stopped' : S.late ? `${S.late} min late` : 'On the road') : 'Next trip'}</span><span class="small mute">Today</span></div><p class="clock">${tm(STOPS[0][1])}</p>${line}<div class="code"><div><b class="plate">${esc(S.plate)}</b><span class="mute">Your bus</span></div><div class="end"><b class="plate">${RIDERS.length}</b><span class="mute">Riders booked</span></div></div>${going ? btn('trip', 'Back to trip', 'cta') : btn('start', 'Start trip', 'cta')}</section>`;
      const item = (d, t, a, z, sub) => `<div class="row"><div><b>${d}, ${t}</b><span class="mute small">${a} to ${z}</span></div><span class="small mute">${sub}</span></div>`;
      return [`<div class="body day"><header class="top"><h2 class="vh" tabindex="-1">Today</h2><p class="word" translate="no">Early Shuttle</p>${btn('help', `${ic('help')}Help`, 'pillb')}</header>${offNote()}${main}<section class="card"><h3>Coming up</h3><div class="list">${item('Mon', '8:30 AM', 'Dwarka Mor Metro', 'Vatika Chowk', '7 booked')}${item('Mon', '5:20 PM', 'Vatika Chowk', 'Dwarka Mor Metro', '6 booked')}</div></section><section class="card"><h3>Done today</h3><div class="list">${over ? item('Today', '5:20 PM', 'Vatika Chowk', 'Dwarka Mor Metro', n(who((r, s) => s === 'on').length)) : ''}${item('Today', '8:30 AM', 'Dwarka Mor Metro', 'Vatika Chowk', '11 riders')}</div></section></div>`, 'lime'];
    },
    drive() {
      const [s] = STOPS[S.i], on = here().length, off = leaving(S.i).length, flat = S.off;
      if (S.halt) return [`${bar('Trip stopped')}<div class="body">${offNote()}<div class="sec"><p class="clock">Stay with the bus</p><p class="mute">${S.off ? `Early Shuttle and ${n(toTell().length)} will be told when you’re back online. Call now if you can.` : `Early Shuttle and ${n(toTell().length)} know the bus has stopped.`}</p></div><div class="sec"><h3>${n(onBus().length)} on the bus</h3><p class="mute">${list(onBus())}</p></div></div><div class="foot">${btn('ring', `${ic('call')}Call Early Shuttle`, 'cta', 'data-v="Early Shuttle"')}${btn('fixed', 'Bus is fixed, carry on', 'alt')}</div>`];
      return [`${flat ? bar('Next stop') : ''}<div class="body">${flat ? offNote() : '<i class="grab" aria-hidden="true"></i>'}<div class="head"><div><p class="mute">Next stop</p><h2 class="clock" tabindex="-1">${s}</h2></div><div class="eta"><b>${due(S.i) - S.t} min</b><span class="mute">${tm(due(S.i))}</span></div></div><p class="get">${[on && `${n(on)} get${on === 1 ? 's' : ''} on`, off && `${n(off)} get${off === 1 ? 's' : ''} off`].filter(Boolean).join(', ') || 'Nobody gets off here'}</p>${S.late ? `<p class="note late" role="status">${S.off ? 'Riders will be told' : 'Riders know'} you’re ${S.late} min late.</p>` : ''}${pending()}${S.extra && !S.extra.done ? `<div class="bus extra"><div><b>First, ${SPOT}</b><p class="mute">Rohan gets off</p></div>${btn('offnow', 'Done', 'mini', 'aria-label="Rohan is off"')}</div>` : ''}${btn('arrive', 'I’m at the stop', 'cta')}${flat ? '' : btn('voice', `${ic('mic')}Say how late you are`, 'alt')}<div class="two">${btn('late', `${ic('clock')}${S.late ? 'Change delay' : 'Running late'}`, 'alt')}${btn('help', `${ic('help')}Help`, 'alt')}</div></div>`, flat ? '' : 'track'];
    },
    stop() {
      const [s] = STOPS[S.i], all = here(), w = waiting(), off = leaving(S.i), end = S.i === LAST, c = S.called && w.includes(7);
      if (!all.length) return [`${bar(s)}<div class="body">${offNote()}<div class="sec"><p class="clock">${n(off.length)} get${off.length === 1 ? 's' : ''} off</p><ul class="names">${off.map(i => `<li>${RIDERS[i][0]}</li>`).join('')}</ul></div>${pending()}</div><div class="foot">${btn(end ? 'finish' : 'depart', end ? 'Finish trip' : 'Leave stop', 'cta')}</div>`];
      const pv = w.find(i => i === 4) ?? w[0];
      return [`${bar(s)}<div class="body board">${offNote()}<div class="head"><p class="clock">${all.filter(i => S.st[i] === 'on').length} of ${all.length} on board</p><div class="eta"><b>${tm(due(S.i))}</b><span class="mute">Leaves</span></div></div>${w.length ? `<div class="sec pad"><div class="boxes" role="img" aria-label="Code, ${S.code.length} of 4 digits">${[0, 1, 2, 3].map(i => `<span class="${i === S.code.length ? 'at' : ''}">${S.code[i] || ''}</span>`).join('')}</div><p class="say-it ${S.msg ? (S.ok ? 'good' : 'bad') : ''}" role="status">${S.msg || 'Type the rider’s code'}</p><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => btn('key', k, '', `data-v="${k}"`)).join('')}<span class="small mute">Preview: ${RIDERS[pv][0]}’s is ${RIDERS[pv][1]}</span>${btn('key', 0, '', 'data-v="0"')}${btn('del', ic('del'), '', 'aria-label="Delete last digit"')}</div></div><div class="sec">${row('riders', '', `${w.length} still to come`, c ? 'Arjun called. Copilot gave the bus time.' : list(w))}</div>` : `<div class="sec ready"><span class="okm">${ic('tick')}</span><div><h3 role="status">Everyone’s on board</h3><p class="mute">${list(all)}</p></div></div>`}</div><div class="foot">${btn('leave', 'Leave stop', w.length ? 'alt' : 'cta')}</div>`];
    },
    done() {
      const on = who((r, s) => s === 'on').length, miss = who((r, s) => s === 'missed');
      return [`${bar('Trip finished', false)}<div class="body"><div class="sec"><p class="clock">${n(on)} carried</p><p class="mute">${tm(STOPS[0][1])} to ${tm(S.t)}${S.late ? `, ${S.late} min late` : ', on time'}${miss.length ? `. ${list(miss)} didn’t board.` : '.'}${S.calls ? ` Copilot answered ${n(S.calls, 'call')}.` : ''}</p></div><div class="sec"><h3>Check the seats</h3><p class="mute">${S.found ? `Saved: ${S.found.toLowerCase()}, ${esc(S.plate)}, 5:20 PM trip. ${S.off ? 'It reaches' : 'Sent to'} Early Shuttle support${S.off ? ' when you’re back online' : ''}.` : 'If someone left something, log it now so support can match it to them.'}</p>${btn('found', S.found ? 'Log another item' : 'I found something', 'alt')}</div></div><div class="foot">${btn('home', 'Done', 'cta')}</div>`];
    }
  };
  const W = {
    today: ['One trip, its stops and how many riders get on or off. Start trip is the only thing to do.'], drive: ['The next stop, when to be there, and who gets on. Nothing to type while the bus moves. Riders call when the bus is late or they’ve missed it. While the bus moves, the copilot answers with the bus time or the next bus, and the driver does nothing.', 'A different stop or a message from the office needs the driver, so the copilot reads it out and waits for a yes or no. The rider keeps their booked stop unless the driver agrees.', 'Voice copilot: say the delay in Hindi or English, hear it back, say yes. This preview matches simple phrases about delays. The real one would need a speech and language service.'],
    stop: ['The rider says the code and you type it. A wrong code says why. If someone’s phone is dead, find them by name.'], done: ['A found item is logged with the bus and trip, so it can meet the rider’s “I left something on the bus”.']
  };

  let map, layer;
  const drawMap = () => {
    if (!window.L) { mapwrap.innerHTML = '<p style="padding:96px 24px">The map could not load. Your next stop is below.</p>'; return; }
    if (!map) { map = L.map('map', { zoomControl: false, scrollWheelZoom: false }); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors', maxZoom: 19, referrerPolicy: 'strict-origin-when-cross-origin' }).addTo(map); layer = L.layerGroup().addTo(map); mapwrap.insertAdjacentHTML('beforeend', btn('home', ic('back'), 'icb mapback', 'aria-label="Back to today"')); }
    layer.clearLayers(); map.invalidateSize();
    const leg = [, ROUTE.approach, ROUTE.ride, ROUTE.last][S.i], road = leg.slice(Math.floor((leg.length - 1) * [, S.late ? .12 : .35, .5, .3][S.i]));
    const pin = (p, label, c) => L.marker(p, { icon: L.divIcon({ className: `pin ${c}`, html: `<i></i><span>${label}</span>`, iconAnchor: [8, 16] }), keyboard: false }).addTo(layer);
    L.polyline(road, { color: '#1d6b3a', weight: 5 }).addTo(layer); pin(road.at(-1), STOPS[S.i][0], 'end'); if (S.i === 2 && S.extra && !S.extra.done) pin(ROUTE.ride[217], SPOT, ''); pin(road[0], 'You', 'bus');
    const h = map.getSize().y; map.fitBounds(L.latLngBounds(road), { paddingTopLeft: [48, Math.min(152, h * .36)], paddingBottomRight: [136, Math.min(72, h * .16)] }); // a short map on a small phone still shows the road
  };

  const view = () => location.hash === '#trip' && S.mode !== 'idle' ? S.mode : 'today';
  let last = '', opener = null;
  const keyOf = e => [e.dataset.a, e.dataset.v], find = k => k && [...document.querySelectorAll(`#screen [data-a="${k[0]}"]`)].find(e => String(keyOf(e)) === String(k));
  const draw = () => {
    const now = view(), a = document.activeElement, key = a?.closest?.('#app') ? keyOf(a) : null, y = now === last && app.querySelector('.body')?.scrollTop, [html, cls = ''] = V[now]();
    app.className = `${cls} v-${now}`; app.innerHTML = html; if (y) app.querySelector('.body').scrollTop = y;
    if (key && sheetEl.hidden) ((now === last && find(key)) || app.querySelector('h2'))?.focus({ preventScroll: true });
    mapwrap.hidden = cls !== 'track'; mapwrap.style.height = `${app.parentElement.offsetHeight - app.offsetHeight + 24}px`; if (!mapwrap.hidden) drawMap();
    showCall(); $('#clock').textContent = tm(S.t).replace(/ .M/, ''); last = now;
    $('#why').innerHTML = W[now].map(t => `<p>${t}</p>`).join('');
    document.querySelectorAll('[data-sc]').forEach(e => e.setAttribute('aria-pressed', e.dataset.sc === S.sc));
  };
  const go = h => { location.hash === h ? draw() : location.hash = h; };
  // A rider calls while the bus is moving: the copilot picks up, the driver only sees what was said.
  let ringing = 0;
  const showCall = () => {
    const c = S.call, el = $('#callb'); el.hidden = !c || view() !== 'drive' || S.off || S.halt; if (el.hidden) return;
    const who = RIDERS[c.i][0]; el.innerHTML = `${ic(c.done ? 'tick' : 'call')}<div><b>${!c.done ? `${who} is calling` : c.missed ? `${who} missed the bus` : `${who} asked where you are`}</b><span>${!c.done ? 'Copilot is answering' : c.missed ? 'Told: next bus is 6:30 PM' : `Told: ${tm(due(S.i))}${S.late ? `, ${S.late} min late` : ''}`}</span></div>`;
  };
  const incoming = (i, missed) => {
    clearTimeout(ringing); S.call = null; if (S.off) return; const s = S;
    const step = (ms, f) => ringing = setTimeout(() => { if (S === s && S.mode === 'drive') { f(); showCall(); } }, ms);
    step(1500, () => { S.call = { i, missed }; step(2500, () => { S.call.done = true; S.calls++; if (!missed) S.called = true; }); });
  };

  // Voice copilot, delays only. It repeats what it understood and sends nothing until the driver says yes.
  // shortcut: matches number words and yes/no, no language model; swap understand() for a real service if drivers want it
  const WORDS = {}; // spoken numbers: English, Hindi in Latin letters, Hindi
  [[1, 'one ek एक'], [2, 'two do दो'], [3, 'three teen तीन'], [4, 'four char chaar चार'], [5, 'five paanch panch पांच पाँच'], [6, 'six chhe छह छः'], [7, 'seven saat सात'], [8, 'eight aath आठ'], [9, 'nine nau नौ'], [10, 'ten das दस'], [12, 'twelve barah बारह'], [15, 'fifteen pandrah pandra पंद्रह पन्द्रह'], [20, 'twenty bees बीस'], [25, 'pachees pachis पच्चीस'], [30, 'thirty tees तीस'], [35, 'paintees पैंतीस'], [40, 'forty chalis chaalis चालीस'], [45, 'paintalis पैंतालीस'], [50, 'fifty pachaas pachas पचास'], [60, 'sixty saath साठ']].forEach(([v, w]) => w.split(' ').forEach(x => WORDS[x] = v));
  const any = (w, l) => l.split(' ').some(x => w.includes(x));
  const understand = text => {
    const w = text.toLowerCase().replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)).replace(/(\d)([^\d\s])/g, '$1 $2').split(/[\s,.!?।’'-]+/).filter(Boolean), num = x => /^\d+$/.test(x) ? +x : WORDS[x];
    const no = any(w, 'no nahi nahin mat cancel don नहीं नही मत'), yes = any(w, 'yes yeah ok okay haan haa han ha ji theek send हाँ हां जी ठीक भेजो');
    const unit = w.findIndex(x => /^(min|mins|minute|minutes|minat|मिनट|मिनिट)$/.test(x)); let min = null;
    if (/half an? hour|aadh[ae] ghant|आधा घंटा|आधे घंटे/i.test(text)) min = 30;
    else if (any(w, 'hour hours ghanta ghante घंटा घंटे')) min = 99;
    else { const i = unit > 0 ? unit - 1 : w.findLastIndex(x => num(x) !== undefined), n1 = num(w[i]), n2 = num(w[i - 1]); // the number next to "minutes" wins, so "Sector 29, ten minutes" is 10
      if (n1 !== undefined && (unit > 0 || w.length < 4 || any(w, 'late let delay लेट देर देरी'))) min = n1 < 10 && [20, 30, 40, 50].includes(n2) && !/^\d/.test(w[i]) ? n1 + n2 : n1; }
    if (min === null && !no && /on time|time p[ae]r|टाइम पर|समय पर/i.test(text)) min = 0;
    return { min, yes: yes && !no, no };
  };
  const SAY = {
    en: { ask: 'How many minutes late are you?', again: 'I didn’t catch that. How many minutes late?', yesno: m => m ? `Tell ${n(toTell().length)} you’re ${m} min late?` : `Tell ${n(toTell().length)} you’re back on time?`, sent: () => `Done. ${n(toTell().length)} told.`, none: 'Okay, nothing sent.', long: 'That’s over an hour. Call Early Shuttle instead.', quit: 'Let’s leave it until the next stop. Nothing was sent.', mic: 'The microphone isn’t available here. Try a phrase below.', you: 'You said', yes: 'Yes, tell them', no: 'No', stop: `Rohan wants to get off at ${SPOT} instead. Can you stop there?`, office: 'The road near Sector 8 is closed. Go by Sector 9.', from: { stop: 'Rohan, on the bus', office: 'Early Shuttle office' }, can: 'Yes, I can stop', got: 'Got it', rep: 'Say it again', wait: 'Answer at the stop', agreed: 'Okay. Rohan knows you’ll stop.', refused: 'Okay. Rohan knows it’s the usual stop.', seen: 'Okay. The office knows.', on: 'Listening…', off: 'Tap to talk', or: 'Or try a phrase', tries: ['Traffic at IFFCO Chowk, ten minutes late', 'I’ll be 25 minutes late', 'I’m back on time'] },
    hi: { ask: 'आप कितने मिनट लेट हैं?', again: 'समझ नहीं आया। कितने मिनट लेट हैं?', yesno: m => m ? `${toTell().length} राइडर्स को बता दूँ कि आप ${m} मिनट लेट हैं?` : `${toTell().length} राइडर्स को बता दूँ कि बस टाइम पर है?`, sent: () => `हो गया। ${toTell().length} राइडर्स को बता दिया।`, none: 'ठीक है, कुछ नहीं भेजा।', long: 'एक घंटे से ज़्यादा है। Early Shuttle को कॉल करें।', quit: 'अगले स्टॉप पर देखते हैं। कुछ नहीं भेजा।', mic: 'यहाँ माइक नहीं चल रहा। नीचे से एक वाक्य चुनें।', you: 'आपने कहा', yes: 'हाँ, बता दो', no: 'नहीं', stop: 'रोहन को Sector 21 Metro पर उतरना है। वहाँ रोक सकते हैं?', office: 'Sector 8 के पास सड़क बंद है। Sector 9 से जाएँ।', from: { stop: 'रोहन, बस में', office: 'Early Shuttle ऑफ़िस' }, can: 'हाँ, रोक दूँगा', got: 'समझ गया', rep: 'फिर से बोलो', wait: 'स्टॉप पर बताऊँगा', agreed: 'ठीक है। रोहन को बता दिया।', refused: 'ठीक है। रोहन को बता दिया, पुराना स्टॉप ही है।', seen: 'ठीक है। ऑफ़िस को बता दिया।', on: 'सुन रहा है…', off: 'बोलने के लिए दबाएँ', or: 'या एक वाक्य चुनें', tries: ['ट्रैफ़िक है, दस मिनट लेट', 'पच्चीस मिनट लग जाएँगे', 'अब टाइम पर हूँ'] }
  };
  let rec = null, wait = 0;
  const hush = () => { clearTimeout(wait); if (rec) { const r = rec; rec = null; r.abort(); } window.speechSynthesis?.cancel(); };
  const speak = (text, then) => { // some browsers never say when they finish, so a timer backs it up
    let did = false; const end = () => { if (did) return; did = true; clearTimeout(wait); then?.(); };
    if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(text); u.lang = S.lang === 'hi' ? 'hi-IN' : 'en-IN'; u.onend = () => S.v?.id === id && end(); speechSynthesis.speak(u); }
    const id = S.v?.id; clearTimeout(wait); if (then) wait = setTimeout(end, 1500 + text.length * 90);
  };
  const listen = () => {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition, v = S.v; if (!v) return;
    const fail = () => { v.on = false; v.line = SAY[S.lang].mic; paint(); }; if (!R) return fail();
    const r = rec = new R(); r.lang = S.lang === 'hi' ? 'hi-IN' : 'en-IN'; let got = false;
    r.onresult = e => { got = true; if (rec === r) { rec = null; hear(e.results[0][0].transcript); } };
    r.onerror = e => { if (rec !== r) return; rec = null; got = true; e.error === 'no-speech' ? hear('') : fail(); };
    r.onend = () => { if (rec === r && !got) { rec = null; hear(''); } };
    v.on = true; paint(); try { r.start(); } catch { rec = null; fail(); }
  };
  const reply = (line, then) => { const v = S.v; v.on = false; v.line = line; v.id = (v.id || 0) + 1; paint(); speak(line, v.mic && then ? listen : null); };
  const hear = text => {
    const v = S.v, L = SAY[S.lang], u = understand(text); hush(); v.heard = text;
    if (v.q) { if (u.yes) return A.qyes(); if (u.no) return A.qno(); return v.miss++ ? reply(L[v.q]) : reply(L[v.q], true); }
    if (u.min > 60) { v.min = null; return reply(L.long); }
    if (u.min !== null) { v.min = u.min; v.miss = 0; return reply(L.yesno(u.min), true); }
    if (v.min !== null && u.yes) return A.vyes();
    if (u.no) return A.vno();
    if (v.miss++) { v.min = null; return reply(L.quit); } // asks once more, then lets it go
    reply(v.min === null ? L.again : L.yesno(v.min), true);
  };
  const paint = () => {
    const v = S.v, L = SAY[S.lang], ok = v.min !== null;
    if (v.q) { // someone needs an answer: who, what, and two big choices
      const stop = v.q === 'stop';
      sheet(`<div class="vo" lang="${S.lang}">${chips('lang', [['en', 'English'], ['hi', '<span lang="hi">हिन्दी</span>']], S.lang, 'Language')}<div class="said ask"><p class="mute">${L.from[v.q]}</p><h2 id="sh" role="status">${v.line}</h2>${v.heard ? `<p class="mute">${L.you}: “${esc(v.heard)}”</p>` : ''}</div>${btn('qyes', stop ? L.can : L.got, 'cta')}${btn('qno', stop ? L.no : L.rep, 'alt')}${v.on ? `<p class="live">${ic('mic')}${L.on}</p>` : btn('mic', `${ic('mic')}${L.off}`, 'alt')}${btn('close', L.wait, 'txt')}</div>`, true);
      return sheetEl.querySelector('[data-a=qyes]').focus();
    }
    sheet(`<div class="vo" lang="${S.lang}">${chips('lang', [['en', 'English'], ['hi', '<span lang="hi">हिन्दी</span>']], S.lang, 'Language')}<div class="said"><p class="mute">${v.heard ? `${L.you}: “${esc(v.heard)}”` : ''}</p><h2 id="sh" role="status">${v.line}</h2></div>${v.on ? `<p class="live">${ic('mic')}${L.on}</p>` : btn('mic', `${ic('mic')}${L.off}`, 'alt')}${ok ? `<div class="two">${btn('vno', L.no, 'alt')}${btn('vyes', L.yes, 'cta')}</div>` : `<div class="sec"><h3>${L.or}</h3><div class="list">${L.tries.map((t, i) => `<button type="button" class="row" data-a="phrase" data-v="${i}"><div><b>“${t}”</b></div></button>`).join('')}</div></div>`}</div>${btn('close', 'Close', 'txt')}<p class="small mute">Preview. Chrome sends your voice to Google to turn it into text.</p>`, true);
    sheetEl.querySelector(ok ? '[data-a=vyes]' : v.on ? '[data-a=close]' : '[data-a=mic]').focus();
  };
  const sheet = (html, voice) => { if (!voice) { hush(); S.v = null; } const shut = !html && !sheetEl.hidden; sheetEl.hidden = !html; sheetEl.innerHTML = html ? `<div role="dialog" aria-modal="true" aria-labelledby="sh">${html}</div>` : ''; app.inert = mapwrap.inert = !!html; if (html) sheetEl.querySelector('input,button').focus(); else if (shut) (find(opener) || app.querySelector('h2'))?.focus({ preventScroll: true }); };
  const H = (t, p = '') => `<h2 id="sh">${t}</h2>${p ? `<p class="mute">${p}</p>` : ''}`;
  const chips = (a, l, on, label) => `<div class="chips time" role="group" aria-label="${label}">${l.map(([v, t]) => btn(a, t, '', `data-v="${v}" aria-pressed="${String(v) === String(on)}"`)).join('')}</div>`;

  const A = {
    home() { go('#today'); }, trip() { go('#trip'); }, close() { sheet(); },
    start() { sheet(`${H('Is this your bus?', 'Riders look for this number when you pull in.')}<p class="clock">${esc(S.plate)}</p>${btn('begin', 'Yes, start trip', 'cta')}${btn('swap', 'I’m in a different bus', 'txt')}`); },
    swap() { sheet(`${H('Which bus are you in?', `${n(RIDERS.length)} will see the new number.`)}<label class="field"><span>Number</span><input id="plate" name="bus" autocomplete="off" autocapitalize="characters" maxlength="14" placeholder="HR 55 AB 1234…" aria-describedby="perr"></label><p id="perr" class="err" role="alert"></p>${btn('plate', 'Save bus number', 'cta')}`); },
    plate() { const v = $('#plate').value.trim().toUpperCase().replace(/\s+/g, ' '); if (!/^[A-Z0-9]{6,11}$/.test(v.replace(/[ -]/g, '')) || !/\d/.test(v) || !/[A-Z]/.test(v)) { $('#perr').textContent = 'Enter the full number on the plate, like HR 55 AB 1234.'; $('#plate').focus(); return; } S.plate = v; draw(); A.start(); },
    begin() { Object.assign(S, { mode: 'stop', i: 0, t: STOPS[0][1] }); sheet(); go('#trip'); },
    arrive() { Object.assign(S, { mode: 'stop', t: due(S.i), code: '', msg: '', call: null }); clearTimeout(ringing); draw(); },
    key(e) { if (S.code.length === 4) S.code = ''; S.code += e.dataset.v; S.msg = ''; if (S.code.length === 4) A.check(); draw(); },
    del() { S.code = S.code.slice(0, -1); S.msg = ''; draw(); },
    check() {
      const i = RIDERS.findIndex(r => r[1] === S.code), r = RIDERS[i]; S.ok = false;
      if (!r) S.msg = `No booking with ${S.code}. Ask for it again.`;
      else if (S.st[i] === 'on') S.msg = `${r[0]} is already on board.`;
      else if (r[2] > S.i) S.msg = `${r[0]} is booked from ${STOPS[r[2]][0]}.`;
      else { S.st[i] = 'on'; S.ok = true; S.msg = `${r[0]} is on board`; } // someone who missed an earlier stop can still get on here
      S.code = '';
    },
    riders() { sheet(`${H('Still to come')}<div class="list">${waiting().map(i => row('rider', '', RIDERS[i][0], S.called && i === 7 ? 'Called. Copilot gave the bus time.' : `To ${STOPS[RIDERS[i][3]][0]}`, `data-v="${i}"`)).join('')}</div>${btn('close', 'Back to codes', 'cta')}`); },
    rider(e) { const i = +e.dataset.v, r = RIDERS[i]; sheet(`${H(r[0], `${STOPS[r[2]][0]} to ${STOPS[r[3]][0]}`)}${btn('ring', `${ic('call')}Call ${r[0]}`, 'cta', `data-v="${r[0]}"`)}${btn('name', 'No code, mark on board', 'alt', `data-v="${i}"`)}${btn('riders', 'Back', 'txt')}`); },
    name(e) { const i = +e.dataset.v; S.st[i] = 'on'; S.ok = true; S.msg = `${RIDERS[i][0]} is on board`; sheet(); draw(); },
    ring(e) { if (e.dataset.v === 'Arjun') S.called = false; draw(); sheet(`<h2 id="sh" role="status">Calling ${e.dataset.v}…</h2><p class="mute">Preview only, no call is made.${RIDERS.some(r => r[0] === e.dataset.v) ? ' Neither of you sees the other’s number.' : ''}</p>${btn('close', 'End call', 'cta')}`); },
    leave() { const w = waiting(); if (!w.length) return A.depart(); sheet(`${H(`Leave without ${w.length > 2 ? n(w.length) : list(w)}?`, `${w.length > 2 ? `${list(w)}. ` : ''}They’ll be told the bus has left, and shown the next one.`)}${btn('close', 'Wait for them', 'cta')}${btn('depart', 'Leave now', 'txt red')}`); },
    depart() { const w = waiting(); w.forEach(i => S.st[i] = 'missed'); S.i++; Object.assign(S, { mode: 'drive', t: due(S.i) - STOPS[S.i][2], code: '', msg: '' }); if (w.length && S.i === 2) incoming(w[0], true); else if (S.i === 1) incoming(7); sheet(); draw(); },
    late() { S.pick = S.late || 10; A.lateBy(); },
    lateBy(e) {
      if (e) S.pick = +e.dataset.v; const i = S.mode === 'stop' ? Math.min(S.i + 1, LAST) : S.i;
      sheet(`${H('How late are you?', `Riders will see ${STOPS[i][0]} at ${tm(STOPS[i][1] + S.pick)}.`)}${chips('lateBy', [[5, '5 min'], [10, '10 min'], [15, '15 min'], [20, '20 min']], S.pick, 'Minutes late')}${btn('tell', `Tell ${n(toTell().length)}`, 'cta')}${S.late ? btn('ontime', 'I’m back on time', 'txt') : btn('close', 'Not now', 'txt')}`);
      if (e) sheetEl.querySelector('[aria-pressed=true]').focus();
    },
    tell() { S.late = S.pick; sheet(); draw(); }, ontime() { S.late = 0; sheet(); draw(); },
    voice(e) { S.v = { line: SAY[S.lang].ask, heard: '', min: null, miss: 0, on: false, mic: !!e }; paint(); if (e) listen(); },
    mic() { hush(); S.v.mic = true; listen(); },
    lang(e) { const was = S.v.on; hush(); S.lang = e.dataset.v; Object.assign(S.v, { line: SAY[S.lang][S.v.q || 'ask'], heard: '', min: null, miss: 0, on: false }); paint(); if (was) listen(); },
    req(e) { S.v = { q: S.req, heard: '', min: null, miss: 0, on: false, mic: !!e }; reply(SAY[S.lang][S.req], true); },
    qyes() { const q = S.req; S.req = ''; if (q === 'stop') S.extra = { i: 5, done: false }; sheet(); draw(); speak(SAY[S.lang][q === 'stop' ? 'agreed' : 'seen']); },
    qno() { if (S.req === 'office') { hush(); return reply(SAY[S.lang].office, true); } S.req = ''; sheet(); draw(); speak(SAY[S.lang].refused); },
    offnow() { S.extra.done = true; draw(); },
    phrase(e) { hear(SAY[S.lang].tries[e.dataset.v]); },
    vyes() { const m = S.v.min; S.late = m; sheet(); draw(); speak(SAY[S.lang].sent()); },
    vno() { sheet(); speak(SAY[S.lang].none); },
    help() { const on = S.mode === 'drive' || S.mode === 'stop'; sheet(`${H('What do you need?')}<div class="list">${row('hurt', 'hurt', 'Someone is hurt or unwell')}${S.mode === 'drive' && !S.halt ? row('broke', 'bus', 'The bus can’t go on', 'Tells riders and Early Shuttle') : ''}${on && !S.halt && S.i < LAST ? row('late', 'clock', 'Running late') : ''}${row('ring', 'call', 'Call Early Shuttle', '', 'data-v="Early Shuttle"')}</div>${btn('close', 'Close', 'alt')}`); },
    hurt() { sheet(`${H('Call 112 first', 'Police, ambulance and fire. Then tell Early Shuttle.')}${btn('ring', `${ic('call')}Call 112`, 'cta', 'data-v="112"')}${btn('ring', 'Call Early Shuttle', 'alt', 'data-v="Early Shuttle"')}${btn('close', 'Not now', 'txt')}`); },
    broke() { sheet(`${H('Stop the trip here?', `${n(toTell().length)} and Early Shuttle will be told the bus can’t go on.`)}${btn('halt', 'Yes, stop the trip', 'cta')}${btn('close', 'Go back', 'txt')}`); },
    halt() { S.halt = true; sheet(); draw(); }, fixed() { S.halt = false; draw(); A.late(); },
    finish() { S.mode = 'done'; draw(); },
    found() { sheet(`${H('What did you find?')}<div class="list">${['A bag', 'A phone', 'Keys', 'Something else'].map(x => row('log', '', x, '', `data-v="${x}"`)).join('')}</div>${btn('close', 'Not now', 'txt')}`); },
    log(e) { S.found = e.dataset.v; sheet(); draw(); }
  };
  $('#app').addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (t) { if (app.contains(t)) opener = keyOf(t); A[t.dataset.a](t); } else if (e.target === sheetEl) sheet(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !sheetEl.hidden) return sheet();
    if (e.key === 'Enter' && e.target.id === 'plate') return A.plate();
    if (sheetEl.hidden && view() === 'stop' && waiting().length && !e.ctrlKey && !e.metaKey && !e.altKey) { if (/^\d$/.test(e.key)) A.key({ dataset: { v: e.key } }); else if (e.key === 'Backspace') A.del(); }
  });
  addEventListener('hashchange', () => { sheet(); draw(); });
  addEventListener('offline', () => { S.off = true; draw(); }); addEventListener('online', () => { S.off = false; draw(); });

  const scene = k => {
    sheet(); clearTimeout(ringing); S = fresh(); S.sc = k;
    const on = f => RIDERS.forEach((r, i) => { if (f(r, i)) S.st[i] = 'on'; }), at = (mode, i) => Object.assign(S, { mode, i, t: mode === 'drive' ? due(i) - STOPS[i][2] : due(i) });
    if (k !== 'before') on(r => r[2] === 0);
    if (['drive', 'late', 'voice', 'call', 'offline'].includes(k)) at('drive', 1);
    if (k === 'late' || k === 'call') S.late = 10; // told riders at 5:38, as in the rider app
    if (k === 'stop' || k === 'offline') { at('stop', 1); S.called = true; on((r, i) => i === 6); }
    if (k === 'offline') S.off = true;
    if (['drop', 'broke', 'done', 'missed', 'askstop', 'office'].includes(k)) on((r, i) => i !== 8), S.st[8] = 'missed';
    if (k === 'drop') at('stop', 2); if (k === 'broke') { at('drive', 2); S.halt = true; } if (k === 'done') { at('done', 3); S.calls = 2; } if (['missed', 'askstop', 'office'].includes(k)) at('drive', 2); S.req = { askstop: 'stop', office: 'office' }[k] || '';
    if (k === 'call') incoming(7); if (k === 'missed') incoming(8, true);
    go(k === 'before' ? '#today' : '#trip');
    if (S.req) setTimeout(() => S.req && A.req());
    if (k === 'voice') setTimeout(() => A.voice()); // after the screen is in place; the mic waits for a tap
  };
  document.querySelectorAll('[data-sc]').forEach(e => e.onclick = () => scene(e.dataset.sc));
  const fit = () => { const real = !embed && innerWidth < 760; root.classList.toggle('real', real); if (real) { root.style.setProperty('--k', innerWidth / 393); root.style.setProperty('--h', `${innerHeight * 393 / innerWidth}px`); } else root.style.setProperty('--k', embed ? Math.min(innerWidth / 423, innerHeight / 876) : Math.max(.5, Math.min(1, (innerHeight - 32) / 876))); map?.invalidateSize(); };
  addEventListener('resize', fit); fit();
  if (!navigator.onLine) S.off = true;
  q.get('at') ? scene(q.get('at')) : location.hash === '#trip' && location.replace('#today'); draw();
})();
