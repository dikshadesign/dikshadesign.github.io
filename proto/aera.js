// AERA prototype. S is everything the app knows; each screen is drawn from it. The purifiers and readings are simulated.
(() => {
  const glass = document.getElementById('app'), KEY = 'aera-prototype', IMG = 'assets/projects/aera/story/lamp-';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const N = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'], num = n => N[n] || n, low = n => num(n).toLowerCase(), many = (n, w) => `${low(n)} ${w}${n === 1 ? '' : 's'}`, cap = t => t[0].toUpperCase() + t.slice(1);
  const IDEAS = ['Open office', 'Meeting room A', 'Reception', 'Meeting room B', 'Kitchen', 'Focus room'], MAX = 6;
  const SLOTS = [['Today, after 16:00', 'The room is free then'], ['Tomorrow, before 09:00', 'Before the first meeting'], ['Wednesday, after 18:00', 'When the office is empty']];
  const DAYS = [['Monday, 21 December', 'Mon'], ['Tuesday, 22 December', 'Tue'], ['Wednesday, 23 December', 'Wed']], TIMES = ['16:04', '08:04', '18:04'];
  const STEPS = ['Turn the knob a quarter to free the filter', 'Lower the filter through the ring', 'Push the new one up and turn until it locks'];
  const blank = () => ({ site: '', floor: '', rooms: [], mods: [], me: true, who: '', ops: true, at: 'welcome', job: null, log: [], sel: 0, demo: false, day: 0, clock: '09:41', boost: false, hours: true, spare: 1, coming: 0, want: 2 });
  const ready = () => {
    const s = blank(); Object.assign(s, { site: 'Riverside', floor: 'Level 03', at: 'home' });
    s.rooms = IDEAS.slice(0, 4).map((n, i) => ({ id: i + 1, n })); s.mods = [1, 1, 2, 3, 4, 4].map((r, i) => ({ id: 'M' + (i + 1), room: r, life: 100, fan: 'Automatic' })); return december(s);
  };
  // time passes: filters wear, one runs low
  const december = s => {
    const life = [58, 63, 81, 70, 12, 26], k = s.mods.length > 4 ? 4 : s.mods.length - 1; s.demo = true;
    s.mods.forEach((m, i) => { m.life = i === k ? 12 : i === 4 ? 66 : life[i]; });
    const m = s.mods[k], r = s.rooms.find(r => r.id === m.room), other = s.rooms.find(r => r !== s.rooms.find(x => x.id === m.room) && s.mods.some(x => x.room === r.id));
    s.dusty = r.id; s.stale = other ? other.id : 0; s.job = { id: m.id, state: 'due', step: 1, tried: false, also: '' };
    s.log = [['09:30', `${m.id} asked for a new filter`, '12% left'], ['09:12', `${m.id} raised its own fan`, `Dust in ${r.n}`]].concat(other ? [['08:50', s.ops ? 'Building operations told' : 'Fresh air needed', `CO₂ is high in ${other.n}`]] : []); return s;
  };
  let S; try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} if (!S || !S.at) S = blank();
  const q = new URLSearchParams(location.search).get('s'); if (q === 'home') S = ready();
  const DEMO = new URLSearchParams(location.search).get('play'), save = () => { if (DEMO) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const room = id => S.rooms.find(r => r.id === +id), mod = id => S.mods.find(m => m.id === id), inRoom = id => S.mods.filter(m => m.room === +id), used = () => S.rooms.filter(r => inRoom(r.id).length), place = m => (room(m.room) || {}).n || 'No room', worker = () => S.me ? 'You' : S.who;
  const air = r => r.id === S.dusty ? [35, 780] : r.id === S.stale ? [11, 1180] : [[8, 640], [7, 610], [6, 560], [9, 650], [7, 600], [5, 580]][S.rooms.indexOf(r) % 6];
  const mood = r => { const [p, c] = air(r), ms = inRoom(r.id); return !ms.length ? ['No purifier here yet', 'Empty'] : ms.every(m => m.fan === 'Off') ? ['The purifiers here are off', 'Off'] : ms.every(m => m.fan === 'Boost') ? ['Fans on high for 30 minutes', 'Fans on high'] : c > 1000 ? ['This room needs fresh air', 'Needs fresh air'] : p > 30 ? [ms.length > 2 ? 'Dusty, but clearing' : ms.length > 1 ? 'Dusty, with both fans at full speed' : 'Dusty, with the fan at full speed', 'Dusty'] : ['The air is good', 'Good']; };

  const mean = () => { const u = used(); return u.length ? Math.round(u.reduce((t, r) => t + air(r)[0], 0) / u.length) : 0; };
  // another filter in the same room that will need changing soon: one ladder, one visit
  const mate = () => { const m = S.job && mod(S.job.id); return m && S.mods.find(x => x !== m && x.room === m.room && x.life < 35); };
  const WEEK = [['Tue', 12], ['Wed', 14], ['Thu', 22], ['Fri', 13], ['Sat', 5], ['Sun', 4], ['Mon', 0]];

  // one line for the whole floor: it never says the air is good while a room is dusty
  const airSays = () => { const m = used().map(r => mood(r)[1]), n = k => m.filter(x => x === k).length; return m.length && n('Fans on high') === m.length ? 'Fans are on high in every room' : n('Needs fresh air') ? 'One room needs fresh air' : n('Dusty') ? `${room(S.dusty).n} is dusty` : n('Good') === m.length ? 'The air is good in every room' : 'Some fans are not on automatic'; };

  /* pieces */
  // icons: Lucide 0.468, ISC licence
  const D = { back: '<path d="m15 18-6-6 6-6"/>', go: '<path d="m9 18 6-6-6-6"/>', close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>', spaces: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>', service: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>', activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>', set: '<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>', less: '<path d="M5 12h14"/>', more: '<path d="M5 12h14"/><path d="M12 5v14"/>' };
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${D[n]}</svg>`;
  const act = (a, v = '') => `type="button" data-a="${a}" data-v="${esc(v)}"`;
  // one purifier and its filter change open as a sheet over the screen they came from: back is one step, the cross closes all of it
  const isSheet = at => ['mod', 'move', 'book', 'job', 'swap', 'check', 'loose', 'fixed'].includes(at) || (at === 'people' && !!S.set && isSheet(S.set));
  const nav = (t, to) => `<div class="nav">${to ? `<button ${act('back', to)}>${ic('back')}<span class="vh">${esc(t)}</span></button>` : ''}${isSheet(S.at) ? `<button class="x" ${act('close')}>${ic('close')}<span class="vh">Close</span></button>` : ''}</div>`;
  const light = () => `<button role="switch" aria-checked="${S.lit}" ${act('lit')}><span>Its light</span></button>`;
  const say = (p, h) => `<div class="say"><p>${esc(p)}</p><h1 tabindex="-1">${esc(h)}</h1></div>`;
  const lamp = lit => `<div class="lamp${lit ? ' lit' : ''}" aria-hidden="true"><img src="${IMG}off-a.webp" alt=""><img src="${IMG}on-a.webp" alt=""></div>`;
  const btn = (t, a, v, c = '', x = '') => `<button class="btn ${c}" ${act(a, v)} ${x}>${esc(t)}</button>`;
  const foot = (...b) => `<div class="foot">${b.join('')}</div>`;
  const steps = (i, n) => `<div class="steps" role="img" aria-label="Step ${i} of ${n}">${Array.from({ length: n }, (_, k) => `<i${k < i ? ' class="on"' : ''}></i>`).join('')}</div>`;
  const row = (t, d, a, v, x = '') => `<li><button ${act(a, v)}><div><b>${esc(t)}</b><span>${esc(d)}</span>${x}</div>${ic('go')}</button></li>`;
  const bar = (m, c = '') => `<i class="bar ${c}${m.life < 20 ? ' low' : ''}" style="--v:${m.life}%"></i>`;
  const tabs = on => `<nav class="tabs" aria-label="Main">${[['home', 'Home'], ['spaces', 'Spaces'], ['service', 'Service'], ['activity', 'Activity']].map(([k, t]) => `<button ${act('tab', k)}${k === on ? ' aria-current="page"' : ''}>${ic(k)}${t}</button>`).join('')}</nav>`;
  const radio = (t, d, a, v, on) => `<li role="none"><button role="radio" aria-checked="${on}" ${act(a, v)}><div><b>${esc(t)}</b><span>${esc(d)}</span></div></button></li>`;

  const pick = on => `<div class="seg" role="radiogroup" aria-label="View">${[['activity', 'Log'], ['report', 'Report']].map(([k, t]) => `<button role="radio" aria-checked="${k === on}" ${act('tab', k)}>${t}</button>`).join('')}</div>`;

  // what stands in a room follows from its name; listed back to front, as [x, y, width, depth, height] in the room
  const furnish = (n, w, d) => {
    const cx = w / 2, cy = d * .46, seats = (x, y, k, step) => Array.from({ length: k }, (_, i) => [x + i * step, y, .5, .46, .42]);
    if (/meeting|board|conference/i.test(n)) return [...seats(cx - 1.5, cy - 1.45, 3, 1.25), [cx - 1.8, cy - .8, 3.6, 1.6, .5], ...seats(cx - 1.5, cy + 1, 3, 1.25)];
    if (/office|desk|work/i.test(n)) return [d * .13, d * .52].flatMap(y => [[.8, y, 4, .95, .5], ...seats(1.1, y + 1.15, 3, 1.45)]);
    if (/reception|lobby/i.test(n)) return [[1, d * .3, 2.7, .95, .6], [1, d * .3 + .95, .95, 1.4, .6]];
    if (/kitchen|caf|pantry|lunch/i.test(n)) return [1.2, 3.6].flatMap(x => [[x + .3, cy - .9, .5, .46, .4], [x, cy - .3, 1.1, 1.1, .6], [x + .3, cy + .95, .5, .46, .4]]);
    return [[cx - 1, cy - .4, 2, .9, .6], [cx - .25, cy + .7, .5, .46, .42]];
  };
  // the floor, drawn from the rooms: two to a row, a last odd one takes the whole row
  const map = ({ tap, names, fresh, hot } = {}) => {
    const R = S.rooms, n = R.length; if (!n) return '<svg class="map" viewBox="0 0 369 200" aria-hidden="true"><polygon points="184,40 334,115 184,190 34,115" fill="none" stroke="#b6bdc4" stroke-dasharray="4 6"/></svg>';
    const rows = Math.ceil(n / 2), W = 12, H = [0, 7, 12, 14][rows], C = .866, s = 349 / ((W + H) * C), ox = 10 + H * C * s, oy = 58, P = (x, y, z = 0) => [ox + (x - y) * C * s, oy + (x + y) * .5 * s - z], f = a => a.map(p => p.map(v => v.toFixed(1)).join()).join(' ');
    let shade = '', back = `<polygon points="${f([P(0, H, -1.9 * s), P(0, 0, -1.9 * s), P(W, 0, -1.9 * s), P(W, H, -1.9 * s)])}" fill="#edf0f3"/><polygon points="${f([P(0, H), P(W, H), P(W, H, -.75 * s), P(0, H, -.75 * s)])}" fill="#d5dbe1"/><polygon points="${f([P(W, 0), P(W, H), P(W, H, -.75 * s), P(W, 0, -.75 * s)])}" fill="#b4bdc6"/>`, pu = [], tags = '', solid = '';
    const box = (x, y, w, d, h, wall) => { const X = x + w, Y = y + d, z = h * s, a = Math.min(W, X + h * .8), b = Math.min(H, Y + h * .35); shade += `<polygon points="${f([P(x, y), P(X, y), P(a, y + b - Y), P(a, b), P(x + a - X, b), P(x, Y)])}"/>`; const g = (p, c) => `<polygon points="${f(p)}" fill="${c}"/>`; solid += `<g stroke="${wall ? '#6d7680' : '#98a1aa'}" stroke-width="${wall ? .6 : .75}" stroke-linejoin="round">` + g([P(x, Y), P(X, Y), P(X, Y, z), P(x, Y, z)], wall ? '#eef1f4' : '#e6eaee') + g([P(X, y), P(X, Y), P(X, Y, z), P(X, y, z)], wall ? '#cdd4db' : '#c8cfd6') + g([P(x, y, z), P(X, y, z), P(X, Y, z), P(x, Y, z)], wall ? '#363c43' : '#fff') + '</g>'; };
    R.forEach((r, i) => {
      const lone = i === n - 1 && n % 2, w = lone ? W : W / 2, d = H / rows, x = i % 2 * W / 2, y = (i >> 1) * d, ms = inRoom(r.id), [st] = mood(r);
      back += `<g class="rm${tap ? ' tap' : ''}${!names && ms.some(m => m.life < 20 || m.id === hot) ? ' due' : ''}"${tap ? ` role="button" tabindex="0" data-a="${tap}" data-v="${r.id}" aria-label="${esc(r.n)}, ${tap === 'put' ? many(ms.length, 'purifier') : esc(st)}"` : ''}><polygon points="${f([P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)])}"/></g>`;
      // its back and side wall, lower inside the floor and open at a door, then the furniture
      const T = .16, low = .8, high = .9;
      if (y) box(x + 1.5, y - T / 2, w - 1.5, T, low, 1); else box(x - T, -T, w + T, T, high, 1);
      if (x) box(x - T / 2, y, T, d - 1.6, low, 1); else box(-T, y, T, d, high, 1);
      if (!names) furnish(r.n, w, d).forEach(([a, b, c, e, h]) => box(x + (lone ? W / 4 : 0) + a, y + b, c, e, h));
      ms.forEach((m, k) => pu.push([P(x + w * (k + 1) / (ms.length + 1), y + d * (names ? .34 : .5)), m, k]));
      if (tap === 'room' && ms.length) { const a = air(r)[0], c = P(x + w - .82, y + d - (a > 30 ? 1.2 : 1.6)); tags += (a > 30 ? `<rect x="${c[0] - 12}" y="${c[1] - 8.5}" width="24" height="17" rx="8.5" fill="#4eb8c9"/>` : '') + `<text class="no${a > 30 ? ' hi' : ''}" x="${c[0]}" y="${c[1] + 3.8}">${a}</text>`; }
      if (names) { const c = P(x + w * .62, y + d * .78); tags += `<text x="${c[0]}" y="${c[1] + 4}">${esc(r.n.length > 15 ? r.n.slice(0, 14) + '…' : r.n)}</text>`; }
    });
    pu.sort((a, b) => a[0][1] - b[0][1]);
    // the purifier, its two rings on the floor and its light, in the proportions of the meeting room drawing
    const due = m => m.life < 20 || m.id === hot, any = pu.some(q => due(q[1])), r = .66 * s, rx = 1.2247 * r, ry = .7071 * r, rx2 = rx / 2, ry2 = ry / 2, up = 1.9 * s, n1 = v => v.toFixed(1);
    const pools = pu.map(([[x, y], m]) => { const c = due(m) ? '#4eb8c9' : '#232325'; return `<g class="pu" fill="${c}"><ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(1.84 * s)}" ry="${n1(1.06 * s)}" opacity=".12"/><ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(.92 * s)}" ry="${n1(.53 * s)}" opacity=".14"/></g>`; }).join('');
    const one = pu.map(([[x, y], m]) => {
      const lit = due(m), t = y - up, b = t + .62 * r, k = v => v.map(n1).join(' ');
      const cone = lit ? `<path d="M${k([x - rx2 * .8, b])}L${k([x - rx * 1.2, y])}A${k([rx * 1.2, ry * 1.2])} 0 0 0 ${k([x + rx * 1.2, y])}L${k([x + rx2 * .8, b])}Z" fill="#8fd3df" opacity=".35"/>` : '';
      const ink = any && !lit ? '#87909a' : '#17181a'; const body = `<path d="M${k([x, t - 1.6 * s])}V${n1(t)}" stroke="${ink}" stroke-width="1.2"/><path d="M${k([x - rx, t])}C${k([x - rx, t + ry * 1.6, x - rx2 * 1.25, b - ry2, x - rx2, b])}A${k([rx2, ry2])} 0 0 0 ${k([x + rx2, b])}C${k([x + rx2 * 1.25, b - ry2, x + rx, t + ry * 1.6, x + rx, t])}Z" fill="#fff" stroke="${ink}"/><ellipse cx="${n1(x)}" cy="${n1(t)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="#f5f7f9" stroke="${ink}"/><ellipse cx="${n1(x)}" cy="${n1(b)}" rx="${n1(rx2 * .78)}" ry="${n1(ry2 * .78)}" fill="${lit ? '#4eb8c9' : ink}"/>`;
      return `<g class="pu${m.id === fresh ? ' new' : ''}">${cone}${body}${lit && !names ? `<text class="tag" x="${n1(x - rx - 4)}" y="${n1(t - ry - 1)}">${m.id}</text>` : ''}</g>`;
    }).join('');
    // the home map comes closer, so only the tips of the floor run past the phone
    const hh = Math.ceil(oy + (W + H) * .5 * s + 1.9 * s), z = names ? 1 : 1.38, vw = 369 / z;
    return `<svg class="map${names ? '' : ' near'}" viewBox="${n1((369 - vw) / 2)} 0 ${n1(vw)} ${hh}" role="group" aria-label="Floor map">${back}<g class="pu" fill="#23303c" opacity=".15">${shade}</g>${pools}<g class="pu">${solid}</g>${one}${tags}</svg>`;
  };

  /* screens: each returns [inside, tab, has a purifier hanging] */
  let fresh = '', finding = false, err = '';
  const V = {
    welcome: () => [lamp(true) + say('AERA', 'Every purifier in the office, in one place') + foot(btn('Set up a floor', 'to', 'place'), btn('Look around a finished one', 'ready', '', 'sec')), 0, 1],
    place: () => [nav('Back', 'welcome') + say('Step 1 of 5', 'Where do the purifiers hang?') + steps(1, 5)
      + `<label class="field">Building<input data-f="site" value="${esc(S.site)}" placeholder="Riverside" maxlength="24" autocomplete="off" enterkeyhint="next"></label><label class="field">Floor<input data-f="floor" value="${esc(S.floor)}" placeholder="Level 03" maxlength="16" autocomplete="off" enterkeyhint="done"></label>` + foot(btn('Continue', 'to', 'rooms', '', S.site.trim() && S.floor.trim() ? '' : 'disabled'))],
    rooms: () => [nav('Back', 'place') + say('Step 2 of 5', 'Which rooms are they in?') + steps(2, 5) + map({ names: true })
      + `<div class="chips">${IDEAS.concat(S.rooms.map(r => r.n).filter(n => !IDEAS.includes(n))).map(n => `<button ${act('idea', n)} aria-pressed="${S.rooms.some(r => r.n === n)}">${esc(n)}</button>`).join('')}</div>`
      + `<form class="add" data-form="room"><input name="n" aria-label="Another room" placeholder="Another room" maxlength="22" autocomplete="off" enterkeyhint="done"><button class="btn sec">Add</button></form><p class="err" role="alert">${err}</p>` + foot(btn(S.rooms.length ? 'Continue' : 'Pick a room first', 'to', 'find', '', S.rooms.length ? '' : 'disabled'))],
    find: () => { const got = S.found; return [lamp(got) + nav('Back', 'rooms') + say('Step 3 of 5', finding ? 'Looking for purifiers' : got ? 'Six purifiers found' : 'Switch the purifiers on') + steps(3, 5)
      + `<div class="facts" aria-live="polite"><p>${finding ? 'Stay on this floor. This takes a few seconds.' : got ? 'Next, they light up one at a time so you can say where each one is.' : 'The app looks for every one it can reach on this floor.'}</p></div>` + foot(got ? btn('Place them', 'to', 'pair') : btn(finding ? 'Looking…' : 'Look for purifiers', 'look', '', '', finding ? 'disabled' : '')), 0, 1]; },
    pair: () => { const k = S.mods.length, done = k >= 6; return [nav('Back', 'find') + say(done ? 'Step 4 of 5' : `Purifier ${k + 1} of 6`, done ? 'All six are placed' : 'Look up. Which room has the one that is lit?') + steps(4, 5) + map({ names: true, tap: done ? '' : 'put', fresh, hot: fresh })
      + (done ? '' : `<div class="chips" role="group" aria-label="Rooms">${S.rooms.map(r => `<button ${act('put', r.id)}>${esc(r.n)}${inRoom(r.id).length ? `<small>${inRoom(r.id).length}</small>` : ''}</button>`).join('')}</div>`)
      + foot(done ? btn('Continue', 'to', 'people') : '', k ? `<button class="quiet" ${act('unput')}>Undo the last one</button>` : '')]; },
    people: () => [nav('Back', S.set || 'pair') + say(isSheet(S.set) ? 'Filter change' : S.set ? 'Settings' : 'Step 5 of 5', 'Who changes the filters?') + (S.set ? '' : steps(5, 5))
      + `<ul class="list" role="radiogroup" aria-label="Who changes the filters">${radio('I do', 'The app tells me when one runs low', 'me', 1, S.me)}${radio('Someone else', 'They get the job and the steps', 'me', '', !S.me)}</ul>`
      + (S.me ? '' : `<label class="field">Their name<input data-f="who" value="${esc(S.who)}" placeholder="Name" maxlength="24" autocomplete="off" enterkeyhint="done"></label>`)
      + `<ul class="list"><li><button role="switch" aria-checked="${S.ops}" ${act('ops')}><div><b>Tell building operations</b><span>When a room needs fresh air, which a filter can’t give</span></div></button></li></ul>`
      + foot(btn(S.set ? 'Save' : 'Finish setup', S.set ? 'saved' : 'finish', '', '', S.me || S.who.trim() ? '' : 'disabled'))],
    done: () => [lamp(true) + say(`${S.site}, ${S.floor}`, 'Six purifiers are working') + `<div class="facts"><div><span>Rooms</span>${used().length}</div><div><span>Filters changed by</span>${esc(worker())}</div><div><span>Dust</span>Handled on their own</div></div>` + foot(btn('Go to the floor', 'home0')), 0, 1],

    home: () => {
      const j = S.job, m = j && mod(j.id), sub = `${num(S.mods.length)} purifiers online, ${many(used().length, 'room')}`, a = mean();
      return [`<div class="nav"><b>${esc(S.site)}, ${esc(S.floor)}</b><button ${act('to', 'settings')} aria-label="Settings">${ic('set')}</button></div>`
        + say(sub, !j ? 'Nothing needs you today' : j.state === 'due' ? 'One filter to change by Thursday' : `${j.also ? `${m.id} and ${j.also} get new filters` : `${m.id} gets its new filter`} ${S.job.when.split(',')[0].toLowerCase()}`) + map({ tap: 'room' })
        + `<div class="now"><div><b>${S.boost ? 'All fans on high' : S.dusty ? `${esc(room(S.dusty).n)} is dusty` : 'The air is good'}</b><span>${S.boost ? '30 minutes, then automatic' : S.dusty ? `${air(room(S.dusty))[0]} µg/m³, floor average ${a}` : `Floor average ${a} µg/m³`}</span></div><button ${act('boost')} aria-pressed="${S.boost}">${S.boost ? 'Stop' : 'Boost all'}</button></div>`
        + `<ul class="list">${j ? row(`${m.id}, ${place(m)}`, j.state === 'due' ? '12% left. Room free after 16:00' : `${j.when}, ${worker() === 'You' ? 'by you' : 'by ' + worker()}`, j.state === 'due' ? 'mod' : 'job', m.id) : ''}</ul>`
        + (S.demo ? '' : `<button class="quiet" ${act('skip')}>Demo: skip to when a filter runs low</button>`), 'home'];
    },
    spaces: () => [`<div class="nav"></div>` + say('Dust in each room, PM2.5 in µg/m³', airSays()) + `<ul class="list">${S.rooms.map(r => { const n = inRoom(r.id).length; return `<li><button ${act('room', r.id)}><div><b>${esc(r.n)}</b><span>${cap(many(n, 'purifier'))}</span></div><div class="val"><b${n && air(r)[0] > 30 ? ' class="hi"' : ''}>${n ? air(r)[0] : '–'}</b><span>${mood(r)[1]}</span></div>${ic('go')}</button></li>`; }).join('')}</ul>`
      + (S.rooms.length < MAX ? `<form class="add" data-form="room"><input name="n" aria-label="Add a room" placeholder="Add a room" maxlength="22" autocomplete="off" enterkeyhint="done"><button class="btn sec">Add</button></form><p class="err" role="alert">${err}</p>` : ''), 'spaces'],
    room: () => {
      const r = room(S.cur), ms = inRoom(r.id), [a, c] = air(r), [h, short] = mood(r), fan = ms[0] && ms[0].fan;
      return [nav(S.from === 'home' ? 'Home' : 'Spaces', S.from || 'spaces') + say(r.n, h) + (ms.length ? `<div class="read"><div><span>Dust, PM2.5</span><b>${a}<small>µg/m³</small></b></div><div><span>CO₂</span><b>${c}<small>ppm</small></b></div></div>`
        + (short === 'Needs fresh air' ? `<div class="facts"><p>${S.ops ? 'A filter can’t lower CO₂. Building operations was told at 08:50.' : 'A filter can’t lower CO₂. Open a window, or turn on messages to building operations in Settings.'}</p></div>` : '')
        + (short === 'Dusty' && ms.length < 3 ? `<div class="facts"><p>One more purifier here would clear it sooner.</p></div><button class="btn sec" style="margin-top:12px" ${act('to', 'adopt')}>Move one here</button>` : '')
        + `<h2 class="h" id="fan">Fan</h2><div class="seg" role="radiogroup" aria-labelledby="fan">${['Automatic', 'Boost', 'Quiet', 'Off'].map(f => `<button role="radio" aria-checked="${f === fan}" ${act('fan', f)}>${f}</button>`).join('')}</div>`
        + `<h2 class="h">Purifiers</h2><ul class="list" style="margin-top:12px!important">${ms.map(m => row(m.id, `${m.life}% of the filter left`, 'mod', m.id, bar(m))).join('')}</ul>` : `<div class="facts"><p>Move one in from another room, or hang a new one.</p></div><button class="btn sec" style="margin-top:12px" ${act('to', 'adopt')}>Move one here</button>`) + '<div class="foot"></div>'];
    },
    mod: () => {
      const m = mod(S.m), j = S.job && S.job.id === m.id ? S.job : null, due = m.life < 20;
      return [lamp(S.lit) + nav() + say(`${m.id}, online 2 min ago`, `${m.life}% of the filter is left`) + bar(m, 'big ')
        + `<div class="facts">${j && j.when ? `<div><span>Booked</span><span>${esc(j.when)}</span></div>` : due ? `<div><span>Change by</span><span>Thu, 24 Dec</span></div>` : ''}<button ${act('to', 'move')}><span>Room</span><span>${esc(place(m))}${ic('go')}</span></button>${light()}</div>`
        + foot(due ? btn(j && j.when ? 'Open the job' : 'Book the change', j && j.when ? 'job' : 'to', j && j.when ? m.id : 'book') : ''), 0, 1];
    },
    adopt: () => { const r = room(S.cur), ms = S.mods.filter(m => m.room !== r.id); return [nav(r.n, 'room0') + say(r.n, 'Which one should move here?') + `<ul class="list">${ms.map(m => row(`${m.id}, ${place(m)}`, inRoom(m.room).length > 1 ? 'Its room keeps another one' : 'Its room would have none', 'adopted', m.id)).join('')}</ul><div class="foot"></div>`]; },
    move: () => { const m = mod(S.m); return [nav(m.id, 'mod') + say(m.id, 'Which room is it in now?') + `<ul class="list" role="radiogroup" aria-label="Room">${S.rooms.map(r => radio(r.n, cap(many(inRoom(r.id).length, 'purifier')), 'moved', r.id, r.id === m.room)).join('')}</ul><div class="foot"></div>`]; },
    book: () => { const m = mod(S.job.id), x = mate(); return [nav(m.id, 'mod') + say(`${m.id}, ${place(m)}`, 'When can someone climb up?') + `<ul class="list" role="radiogroup" aria-label="Time">${SLOTS.map((s, i) => radio(s[0], s[1], 'slot', i, S.sel === i)).join('')}</ul>${x ? `<ul class="list" style="margin-top:8px!important"><li><button role="switch" aria-checked="${!!S.job.also}" ${act('also')}><div><b>Change ${x.id} as well</b><span>${x.life}% left, same room, one visit</span></div></button></li></ul>` : ''}<div class="facts"><button ${act('who')}><span>Done by</span><span>${esc(worker())}${ic('go')}</span></button><div><span>Bring</span><span>${S.job.also ? 'Two filters' : 'One filter'}, a ladder</span></div>${S.spare < (S.job.also ? 2 : 1) ? `<div role="status"><span>Spare filters</span><span>${S.spare} here, ${S.coming ? `${S.coming} coming` : 'one short'}</span></div>` : ''}</div>` + foot(btn('Book it', 'booked'))]; },
    job: () => { const m = mod(S.job.id); return [lamp(S.lit) + nav() + say(`${m.id}, ${place(m)}`, S.lit ? 'It is the one that is lit' : 'Find it by its light') + `<div class="facts"><div><span>When</span><span>${esc(S.job.when)}</span></div><button ${act('to', 'book')}><span>Done by</span><span>${esc(worker())}${ic('go')}</span></button>${light()}</div>` + foot(btn(S.job.step > 1 ? 'Go on with the change' : 'I found it, stop the fan', 'start')), 0, 1]; },
    swap: () => { const k = S.job.step; return [lamp(false) + nav(k > 1 ? 'Last step' : S.job.id, 'unstep') + say('Fan stopped, safe to open', STEPS[k - 1]) + steps(k, 3) + foot(btn(k < 3 ? 'Done, next step' : 'I’m back on the ground', 'step')), 0, 1]; },
    check: () => [lamp(false) + say(S.job.id, 'Checking its own airflow') + '<div class="facts"><p aria-live="polite">The fan is running for a moment.</p></div>', 0, 1],
    loose: () => [lamp(false) + nav('Steps', 'swap') + say('Airflow is low', 'The filter may not be fully locked') + '<div class="facts"><div><span>Job</span><span>Still open</span></div></div>' + foot(btn('I turned it again, check', 'check')), 0, 1],
    fixed: () => [lamp(true) + nav() + say('Airflow is normal', `${S.last} is back to work`) + `<div class="facts"><div><span>Job</span><span>${S.job ? `${S.job.id} is next` : 'Closed'}</span></div><div><span>Service log</span><span>Updated</span></div></div>` + foot(S.job ? btn(`Go to ${S.job.id}`, 'job', S.job.id) : btn('Back to the floor', 'home0')), 0, 1],
    service: () => { const j = S.job, ms = [...S.mods].sort((a, b) => a.life - b.life); return ['<div class="nav"></div>' + say('Filters, lowest first', !j ? 'No filter to change' : j.when ? 'One change is booked' : 'One filter to change') + `<div class="facts stock"><button ${act('to', 'order')}><span>Spare filters</span><span>${S.spare} here${S.coming ? `, ${S.coming} coming` : ''}${ic('go')}</span></button></div><ul class="list">${ms.map(m => row(`${m.id}, ${place(m)}`, j && j.id === m.id && j.when ? j.when : `${m.life}% left${m.life < 20 ? ', due Thu, 24 Dec' : ''}`, j && j.id === m.id && j.when ? 'job' : 'mod', m.id, bar(m))).join('')}</ul>`, 'service']; },
    order: () => { const soon = S.mods.filter(m => m.life < 35).length; return [nav('Service', 'service') + say(`${num(S.spare)} spare filter${S.spare === 1 ? '' : 's'} here`, 'How many should we order?') + `<div class="count"><button ${act('want', -1)} aria-label="One fewer"${S.want < 2 ? ' disabled' : ''}>${ic('less')}</button><b aria-live="polite">${S.want}</b><button ${act('want', 1)} aria-label="One more"${S.want > 11 ? ' disabled' : ''}>${ic('more')}</button></div><div class="facts"><div><span>Running low</span><span>${soon ? cap(many(soon, 'filter')) : 'None'}</span></div><div><span>Fits</span><span>All six purifiers</span></div><div><span>Arrives</span><span>In 2 days</span></div></div>` + foot(btn(`Order ${S.want}`, 'ordered'))]; },
    report: () => { const w = WEEK.map(([d, v]) => [d, v || mean()]), top = Math.max(24, ...w.map(x => x[1])), over = w.filter(x => x[1] > 15).length; return ['<div class="nav"></div>' + say('Last seven days', over ? `Dust passed the guideline on ${many(over, 'day')}` : 'Dust stayed under the guideline') + pick('report')
      + `<div class="week" role="img" aria-label="PM2.5 by day: ${w.map(x => x.join(' ')).join(', ')}. Guideline 15"><i style="bottom:${24 + 15 / top * 160}px"></i>${w.map(([d, v]) => `<div><b>${v}</b><u class="${v > 15 ? 'hi' : ''}" style="height:${v / top * 160}px"></u><span>${d}</span></div>`).join('')}</div><div class="facts"><div><span>Dashed line</span><span>WHO daily guideline, 15</span></div><div><span>Filters changed</span><span>${S.log.filter(l => /new filter$/.test(l[1]) && /has/.test(l[1])).length}</span></div><div><span>Fresh air requests</span><span>${S.stale ? 1 : 0}</span></div></div>` + foot(btn(S.sent ? 'Report sent to you' : 'Email this report', 'send', '', 'sec', S.sent ? 'disabled' : '')), 'activity']; },
    activity: () => ['<div class="nav"></div>' + say(DAYS[S.day][0], !S.log.length ? 'Nothing has happened yet' : S.day ? 'What happened this week' : 'What happened today') + pick('activity') + `<ul class="log">${S.log.map(l => `<li><time>${l[0]}${(l[3] || 0) !== S.day ? `<small>${DAYS[l[3] || 0][1]}</small>` : ''}</time><div>${esc(l[1])}<span>${esc(l[2])}</span></div></li>`).join('')}</ul>`, 'activity'],
    settings: () => [nav('Home', 'home') + say('Settings', `${S.site}, ${S.floor}`) + `<label class="field">Building<input data-f="site" value="${esc(S.site)}" maxlength="24" autocomplete="off"></label><label class="field">Floor<input data-f="floor" value="${esc(S.floor)}" maxlength="16" autocomplete="off"></label><div class="facts"><button ${act('who')}><span>Filters changed by</span><span>${esc(worker())}${ic('go')}</span></button><div><span>Fresh air messages</span><span>${S.ops ? 'Building operations' : 'Off'}</span></div></div><ul class="list" style="margin-top:12px!important"><li><button role="switch" aria-checked="${S.hours}" ${act('hours')}><div><b>Rest outside office hours</b><span>Slower fans, 19:00 to 08:00</span></div></button></li></ul>` + foot(btn(S.sure ? 'Erase this floor and start again' : 'Set up a different floor', S.sure ? 'new' : 'sure', '', 'sec'))]
  };

  /* drawing and moving */
  const draw = () => {
    const [html, tab, hang] = V[S.at](); let el = glass.querySelector(`.s[data-s="${S.at}"]`);
    if (!el) { el = document.createElement('section'); el.className = 's'; el.dataset.s = S.at; glass.prepend(el); }
    const a = document.activeElement, on = el.contains(a) && a.dataset ? a.dataset : 0, was = el.querySelector('.scroll'), top = was ? was.scrollTop : 0;
    el.classList.toggle('sheet', isSheet(S.at)); el.classList.toggle('has-lamp', !!hang); el.classList.toggle('with-tabs', !!tab); el.innerHTML = `<div class="scroll">${html}</div>${tab ? tabs(tab) : ''}`;
    el.querySelector('.scroll').scrollTop = top;
    if (on && on.a) { const b = [...el.querySelectorAll('[data-a]')].find(b => b.dataset.a === on.a && b.dataset.v === on.v); if (b) b.focus({ preventScroll: true }); }
    glass.querySelector('.sb span').textContent = S.clock; save(); return el;
  };
  const to = (at, how = '') => {
    if (at === S.at && glass.querySelector('.s.on')) return draw(); const old = glass.querySelector('.s.on'); if (isSheet(at) && old && !old.classList.contains('sheet') && S.at !== 'people') S.open = S.at; S.at = at; err = ''; S.sure = false; if (!['mod', 'job'].includes(at)) S.lit = false;
    const el = draw(), up = isSheet(at), down = !!old && old.classList.contains('sheet') && !up, open = up && !!old && !old.classList.contains('sheet');
    // what the sheet lies on stays where it is, underneath
    glass.querySelectorAll('.under').forEach(e => e.classList.remove('under')); el.classList.remove('up');
    if (up) { if (!S.open || isSheet(S.open)) S.open = 'home'; if (!glass.querySelector(`.s[data-s="${S.open}"]`)) { S.at = S.open; draw(); S.at = at; } glass.querySelector(`.s[data-s="${S.open}"]`).classList.add('under'); }
    if (down) { old.classList.add('up'); el.classList.add('under'); }
    Stage.go(at, open ? 'up' : how); el.querySelector('.scroll').scrollTop = 0; const h = el.querySelector('h1'); if (h && document.hasFocus()) h.focus({ preventScroll: true });
  };
  const addRoom = n => { n = n.trim().replace(/\s+/g, ' '); err = !n ? 'Type a room name first' : S.rooms.some(r => r.n.toLowerCase() === n.toLowerCase()) ? 'That room is already there' : S.rooms.length >= MAX ? 'Six rooms is the most this prototype can draw' : ''; if (!err) S.rooms.push({ id: Math.max(0, ...S.rooms.map(r => r.id)) + 1, n }); return !err; };
  const note = (t, d) => S.log.unshift([S.clock, t, d, S.day]);
  let timer; const later = (ms, f) => { clearTimeout(timer); const at = S.at; timer = setTimeout(() => { if (S.at === at) f(); }, ms); };

  const A = {
    to: v => { if (v === 'find' && S.mods.length) S.found = true; to(v); },
    back: v => { if (v === 'unstep') { if (S.job.step > 1) { S.job.step--; return draw(); } return to('job', 'back'); } if (v === 'room0') v = 'room'; else if (v === 'room') { S.cur = mod(S.m).room; } finding = false; to(v, 'back'); },
    close: () => to(S.open || 'home', 'back'),
    tab: v => { S.from = v; if (v === S.at) return; S.at = v; err = ''; draw(); const e = glass.querySelector('.s.on'); document.documentElement.classList.add('snap'); if (e) Stage.go(v); requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove('snap'))); },
    ready: () => { S = { ...ready(), at: S.at }; to('home'); }, new: () => { S = { ...blank(), at: S.at }; to('place'); },
    idea: n => { const r = S.rooms.find(r => r.n === n); err = ''; if (r) { S.rooms = S.rooms.filter(x => x !== r); S.mods = []; } else addRoom(n); draw(); },
    look: () => { finding = true; draw(); later(1800, () => { finding = false; S.found = true; S.mods = []; draw(); }); },
    put: v => { if (S.mods.length >= 6) return; fresh = 'M' + (S.mods.length + 1); S.mods.push({ id: fresh, room: +v, life: 100, fan: 'Automatic' }); draw(); fresh = ''; },
    unput: () => { S.mods.pop(); draw(); },
    me: v => { S.me = !!v; draw(); if (!v) glass.querySelector('.s.on [data-f=who]').focus(); }, ops: () => { S.ops = !S.ops; draw(); }, who: () => { S.set = S.at; to('people'); },
    saved: () => { const b = S.set; S.set = ''; to(b, 'back'); },
    finish: () => { S.set = ''; S.log = [['09:41', 'Setup finished', `Six purifiers in ${many(used().length, 'room')}`]]; to('done'); }, sure: () => { S.sure = true; draw(); }, home0: () => { S.from = 'home'; to('home', 'back'); }, skip: () => { december(S); draw(); },
    boost: () => { S.boost = !S.boost; S.mods.forEach(m => { if (m.fan !== 'Off') m.fan = S.boost ? 'Boost' : 'Automatic'; }); note(S.boost ? 'All fans on high' : 'Fans back to automatic', S.boost ? 'For 30 minutes' : 'On every purifier'); draw(); },
    room0: () => to('room', 'back'), adopted: v => { const m = mod(v); m.room = +S.cur; note(`${m.id} moved`, `Now in ${place(m)}`); to('room', 'back'); },
    also: () => { S.job.also = S.job.also ? '' : mate().id; draw(); }, hours: () => { S.hours = !S.hours; draw(); },
    want: v => { S.want = Math.min(12, Math.max(1, S.want + +v)); draw(); }, ordered: () => { S.coming += S.want; note(`${cap(many(S.want, 'filter'))} ordered`, 'Arrives in 2 days'); S.want = 2; to('service', 'back'); }, send: () => { S.sent = true; draw(); },
    room: v => { S.cur = +v; S.from = S.at === 'home' ? 'home' : 'spaces'; to('room'); }, fan: v => { inRoom(S.cur).forEach(m => { m.fan = v; }); S.boost = S.mods.every(m => m.fan === 'Boost'); note(`Fan set to ${v.toLowerCase()}`, room(S.cur).n); draw(); },
    mod: v => { S.m = v; S.lit = false; to('mod'); }, lit: () => { S.lit = !S.lit; const l = glass.querySelector('.s.on .lamp'); l.classList.toggle('lit', S.lit); const e = draw().querySelector('.lamp'); e.classList.toggle('lit', !S.lit); void e.lastChild.offsetWidth && getComputedStyle(e.lastChild).opacity; e.classList.toggle('lit', S.lit); },
    moved: v => { const m = mod(S.m); if (m.room !== +v) { m.room = +v; note(`${m.id} moved`, `Now in ${place(m)}`); } to('mod', 'back'); },
    slot: v => { S.sel = +v; draw(); }, booked: () => { const j = S.job; j.when = SLOTS[S.sel][0]; j.state = 'booked'; note(`Filter change booked for ${j.id}`, `${j.when}, ${worker() === 'You' ? 'by you' : 'by ' + worker()}`); to('home', 'back'); },
    job: v => { S.m = v; S.lit = false; to('job'); }, start: () => { S.job.step = S.job.step || 1; S.day = S.sel; S.clock = TIMES[S.sel]; to('swap'); },
    step: () => { if (S.job.step < 3) { S.job.step++; draw(); } else A.check(); },
    check: () => { to('check'); later(1800, checked); }
  };
  // the first check finds a filter that isn't locked, so the way back is part of the demo
  const checked = () => { const j = S.job; if (!j.tried) { j.tried = true; return to('loose'); } const m = mod(j.id); m.life = 100; S.last = m.id; S.spare = Math.max(0, S.spare - 1); if (S.dusty === m.room) S.dusty = 0; note(`${m.id} has a new filter`, 'Airflow checked, job closed'); S.job = j.also ? { ...j, id: j.also, also: '', step: 1 } : null; to('fixed'); };

  glass.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v); });
  glass.addEventListener('keydown', e => {
    const b = e.target; if ((e.key === 'Enter' || e.key === ' ') && b.matches('g[data-a]')) { e.preventDefault(); A[b.dataset.a](b.dataset.v); }
    if (e.key === 'Enter' && b.matches('[data-f]')) { const f = [...glass.querySelectorAll('.s.on [data-f]')], n = f[f.indexOf(b) + 1], go = glass.querySelector('.s.on .btn:not(.sec)'); if (n) n.focus(); else if (go && !go.disabled) go.click(); }
    if (/^Arrow/.test(e.key) && b.matches('[role=radio]')) { const g = [...b.closest('[role=radiogroup]').querySelectorAll('[role=radio]')], n = g[(g.indexOf(b) + (/Down|Right/.test(e.key) ? 1 : -1) + g.length) % g.length]; e.preventDefault(); n.focus(); }
  });
  glass.addEventListener('input', e => { const k = e.target.dataset.f; if (!k) return; S[k] = e.target.value; const b = glass.querySelector('.s.on .btn:not(.sec)'); if (b && S.at !== 'settings') b.disabled = S.at === 'place' ? !(S.site.trim() && S.floor.trim()) : !S.who.trim(); save(); });
  glass.addEventListener('submit', e => { e.preventDefault(); const ok = addRoom(e.target.n.value); const t = e.target.n.value; draw(); const i = glass.querySelector('.s.on [name=n]'); if (i) { if (!ok) i.value = t; i.focus({ preventScroll: true }); } });
  document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { S = b.dataset.go === 'ready' ? { ...ready(), at: S.at } : { ...blank(), at: S.at }; to(b.dataset.go === 'ready' ? 'home' : 'welcome'); }));
  if (S.at === 'check') S.at = 'swap'; // a reload in the middle of the check goes back one step
  // inside the case study: three short stories that play by themselves (stage.js moves the finger, the page says when)
  const press = t => [...glass.querySelectorAll('.s.on button')].find(b => b.textContent.trim().startsWith(t));
  const STORY = {
    setup: [blank, 'welcome', async p => {
      const tap = async (t, ms = 700) => { await p.tap(press(t)); await p.wait(ms); };
      await tap('Set up a floor'); await p.type('.s.on [data-f=site]', 'Riverside'); await p.type('.s.on [data-f=floor]', 'Level 03'); await p.wait(300); await tap('Continue');
      for (const r of IDEAS.slice(0, 4)) await tap(r, 150); await p.wait(500); await tap('Continue'); await tap('Look for', 3000); await tap('Place them', 900);
      for (const r of [0, 0, 1, 2, 3, 3]) await tap(IDEAS[r], 500); await p.wait(500); await tap('Continue', 1200); await tap('Finish setup', 1800); await tap('Go to the floor'); p.rest();
    }],
    floor: [ready, 'home', async p => {
      const tap = async (t, ms = 1900) => { await p.tap(press(t)); await p.wait(ms); };
      await p.wait(900); await tap('Boost all'); await tap('Stop', 900); await tap('Spaces'); await tap('Meeting room A', 2600); await tap('Spaces', 900); await tap('Service', 2200); await tap('Activity', 1800); await tap('Report', 2600); await tap('Home', 600); p.rest();
    }],
    one: [ready, 'mod', async p => {
      const tap = async (t, ms = 1500) => { await p.tap(press(t)); await p.wait(ms); };
      await p.wait(900); await tap('Its light', 1800); await tap('Its light', 700); await tap('Book the change'); await tap('Tomorrow', 700); await tap('Today', 700); await tap('Change M6', 1200); await tap('Book it', 2000); await tap('M5, Meeting', 1600); p.rest();
    }]
  }[DEMO];
  if (STORY) { const [make, first, short] = STORY; S = make(); S.m = 'M5'; S.at = ''; to(first); return Stage.start({ reset() { clearTimeout(timer); finding = false; const now = S.at; S = make(); S.m = 'M5'; S.at = now; to(first); }, prep() {}, still() {}, short, script: short }); }
  const at = S.at; S.at = ''; to(at);
})();
