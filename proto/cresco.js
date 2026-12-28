(() => {
  const { $, wait, go, roll, money, glass, start } = Stage;
  const P = { add: 'M12 5v14M5 12h14', x: 'M18 6 6 18M6 6l12 12', back: 'm12 19-7-7 7-7M19 12H5' };
  const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;

  // ---------- the money. Setup happens on 1 December; then the days run on to the 17th with sample spending,
  // scaled to whatever budget was typed in, so any salary gives a believable month.
  const DAYS = 31, TODAY = 17, REST = 'Everything else', sum = a => a.reduce((x, y) => x + y, 0), ten = n => Math.round(n / 10) * 10;
  const FREE0 = 25600, FIX0 = [['Rent', 18000], ['Monthly investment', 10000], ['Bills and loan', 8400]], BUD0 = { 'Eating out': 6000, Groceries: 6000, Travel: 4000, Shopping: 4500, Fun: 2500 };
  const PAST0 = [420, 980, 310, 1240, 650, 560, 300, 880, 1390, 740, 260, 610, 1120, 480, 830, 430], BASE0 = { 'Eating out': 4200, Groceries: 2600, Travel: 1900, Shopping: 1500, Fun: 1000 }, CATS = [...Object.keys(BUD0), 'Health', 'Other'];
  const WORDS = { 'Eating out': 'lunch dinner breakfast coffee chai tea snack snacks pizza biryani burger restaurant cafe swiggy zomato food drinks', Groceries: 'grocery groceries vegetables veggies milk fruit fruits blinkit zepto bigbasket', Travel: 'auto cab uber ola metro bus train petrol fuel flight rickshaw ticket tickets rapido', Shopping: 'shoes shoe sneakers shirt clothes dress jeans bag headphones phone watch book books amazon myntra flipkart gift', Fun: 'movie movies cinema netflix spotify concert game games party', Health: 'medicine medicines doctor gym pharmacy yoga' };
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November'], MLEN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30];
  let S, draft, shown = 0;
  const out = () => sum(S.fix.map(f => f[1])), free = () => S.inc - out(), days = () => DAYS - S.day + 1, aside = () => sum(S.plans.map(p => p.day)) * days();
  const spent = () => sum(S.past.slice(0, S.day - 1)) + sum(S.log.map(e => e.amt)), left = () => free() - spent() - aside(), rate = (less = 0) => Math.max(0, Math.round((left() - less) / days()));
  const usual = () => S.day > 1 ? sum(S.past) / S.past.length : free() / DAYS, rest = () => free() - sum(Object.values(S.bud)), top = () => Math.max(1500 * S.f, rate() * 1.15, 1);
  const until = m => days() + sum(MLEN.slice(0, m - 1)); // days from today to the 1st of a month; 1 is January
  const byCat = () => { const c = { ...S.base, [REST]: 0 }; S.log.forEach(e => { const k = e.cat in S.bud ? e.cat : REST; c[k] += e.amt; }); return c; }, budget = c => c in S.bud ? S.bud[c] : rest();

  // ---------- reading a sentence. A few rules stand in for the model.
  const WHEN = /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?)\b|\b(?:in|by|next|for|this) (may)\b|\b(next month)\b|\bin (\d+) months?\b/;
  const read = text => {
    const low = text.toLowerCase(), w = low.match(WHEN), mon = !w ? 0 : w[3] ? 1 : w[4] ? Math.min(11, Math.max(1, +w[4])) : MON.findIndex(m => m.toLowerCase().startsWith((w[1] || w[2]).slice(0, 3))) + 1;
    const bare = text.replace(/\bin \d+ months?\b/gi, s => ' '.repeat(s.length)).replace(/\b\d{1,2}(?:st|nd|rd|th)?(?= (?:of )?(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov))/gi, s => ' '.repeat(s.length)); // dates are not prices
    const m = [...bare.matchAll(/(?:₹|rs\.?|inr)?\s*(\d[\d,]*(?:\.\d+)?)\s*(k\b)?/gi)].map(x => ({ raw: x[0].trim(), at: x.index + x[0].indexOf(x[0].trim()), v: Math.min(9999999, Math.round(parseFloat(x[1].replace(/,/g, '')) * (x[2] ? 1000 : 1))), money: /₹|rs|inr|k$/i.test(x[0].trim()) }));
    const a = m.find(x => x.money) || m.sort((x, y) => y.v - x.v)[0], amt = a && a.v > 0 ? a.v : 0, words = low.match(/[a-z]+/g) || [];
    let cat = 'Other', word = ''; for (const w of words) { const c = Object.keys(WORDS).find(c => WORDS[c].split(' ').includes(w)); if (c) { cat = c; word = w; break; } }
    const ask = /\b(can|could|should) i\b|afford|worth it|\?\s*$/.test(low), where = !a && /where|how much|went|spending|this month|budget/.test(low), plan = !/\b(spent|paid|bought|got|had)\b/.test(low) && (mon || /\b(save|saving|put aside|plan for|planning)\b/.test(low));
    if (!word) { const s = words.filter(w => !/^(i|a|an|the|on|for|at|in|to|of|my|me|and|some|new|spent|spend|paid|pay|bought|buy|get|got|gave|can|could|should|afford|rs|inr|k|is|it|worth|today|yesterday|rupees|this|that|with|about)$/.test(w)); word = s[s.length - 1] || ''; }
    const name = plan ? bare.replace(new RegExp(WHEN.source, 'gi'), ' ').replace(/(?:₹|rs\.?|inr)?\s*\d[\d,.]*\s*(?:k\b)?/gi, ' ').replace(/[?!.,]/g, ' ').replace(/\b(can|could|should|i|we|afford|save|saving|put|aside|plan|planning|up|for|a|an|the|in|by|next|this|of|my|to|on|need|want|is|cost|costs|will|around|about)\b/gi, ' ').replace(/\s+/g, ' ').trim() : '';
    return { text, amt, raw: a && a.raw, at: a ? a.at : -1, cat, word, name, mon, kind: where ? 'where' : plan ? 'plan' : ask ? 'ask' : amt ? 'add' : 'none' };
  };
  const cap = w => w ? w[0].toUpperCase() + w.slice(1) : '', things = w => /s$/.test(w) && !/ss$/.test(w), esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // ---------- the month as bars
  const month = (el, r, was, t = top()) => {
    if (!el.children.length) el.innerHTML = Array.from({ length: DAYS }, () => '<i></i>').join('');
    const low = S.day > 1 && r < usual() * .7;
    [...el.querySelectorAll('i')].forEach((b, k) => {
      const past = k < S.day - 1; b.className = past ? 'past' : low ? 'over' : ''; b.style.setProperty('--v', Math.min(1, (past ? S.past[k] : r) / t)); b.style.setProperty('--d', past ? 0 : k - S.day + 1);
      if (!past) b.style.setProperty('--gh', `calc(${Math.min(1, (was || r) / t)}*var(--mh,132px))`);
    });
    el.classList.toggle('ghost', !!was && was !== r); el.setAttribute('aria-label', `December. ${money(r)} a day for ${days()} days`);
    const x = el.closest('.scroll').querySelector('.mo-x'); x.style.setProperty('--tx', (S.day - 1) / DAYS * 100 + '%'); x.children[1].hidden = S.day < 5;
  };
  const axis = '<p class="mo-x" aria-hidden="true"><span>1 Dec</span><span>Today</span><span>31</span></p>';

  $('#app').insertAdjacentHTML('afterbegin', `
  <section class="s hm" data-s="home" data-bar="#fff" aria-label="Home"><div class="scroll hm-in" style="margin-top:calc(var(--safe,54px)*-1);padding-top:var(--safe,54px)"><div class="top"><div class="top-hd"><span class="logo">cresco</span><span class="stp" id="stp"></span><button type="button" id="mine" data-go="where">My budget</button></div>
      <button type="button" class="big" id="big" aria-expanded="false" aria-controls="why"><b class="num" id="rate"></b><span>a day</span></button><p class="till" id="till"></p>
      <div class="why" id="why"><ul></ul></div><div class="mo" id="mo" role="img"></div>${axis}</div>
      <div class="scroll pn" id="pn"></div><div class="list" id="list"></div></div>
    <div class="ft" id="sft"><button type="button" class="btn soft" id="prev">Back</button><button type="button" class="btn" id="next">Next</button></div>
    <div class="undo" id="undo" role="status"><span></span><button type="button">Undo</button></div><button type="button" class="dock" id="dock">Add, ask or plan<span>${ic('add')}</span></button></section>
  <section class="s" data-s="say" aria-label="Add, ask or plan"><div class="hd"><button type="button" class="ib" data-go="home" aria-label="Close">${ic('x')}</button></div><div class="scroll say"><textarea id="txt" rows="2" maxlength="90" enterkeyhint="send" placeholder="Spent 450 on lunch" aria-label="Say what you spent, ask a question, or plan for something"></textarea><p class="hint" id="hint" aria-live="polite"></p><div class="mo" id="smo" role="img"></div>${axis}
      <ul class="try" id="try">${['Spent 450 on lunch', 'Can I afford shoes for 3000?', 'Goa trip in March, 12000', 'Where did my money go?'].map(t => `<li><button type="button" data-try="${t}">${t}</button></li>`).join('')}</ul></div><div class="ft"><button type="button" class="btn" id="send" disabled>Add</button></div></section>
  <section class="s" data-s="added" aria-label="Expense understood"><div class="hd"><button type="button" class="ib" data-go="say" aria-label="Back">${ic('back')}</button></div><div class="scroll say"><p class="said" id="said"></p><div class="got"><dl><div><dt>Amount</dt><dd class="num" id="gamt"></dd></div><div><dt>Goes under</dt><dd id="gcat"></dd></div></dl><div class="cats" id="gcats" role="group" aria-label="Change category"></div><p class="eff" id="eff"></p><div class="mo" id="gmo" role="img"></div>${axis}</div></div><div class="ft"><button type="button" class="btn" id="save">Add it</button></div></section>
  <section class="s" data-s="afford" aria-label="What it does to your month"><div class="hd"><button type="button" class="ib" data-go="say" aria-label="Back">${ic('back')}</button></div><div class="scroll ans"><p class="q" id="aq"></p><h1 id="av" aria-live="polite"></h1><p class="exp" id="ae"></p><div style="position:relative"><div class="mo" id="amo" role="img"></div><div class="use" style="--u:0"><span>usual day</span></div></div>${axis}
      <div class="price"><p><label for="pr" id="pl"></label><b class="num" id="pv"></b></p><input type="range" id="pr"></div></div><div class="ft two"><button type="button" class="btn soft" id="later"></button><button type="button" class="btn" id="buy"></button></div></section>
  <section class="s" data-s="where" aria-label="My budget"><div class="hd"><button type="button" class="ib" data-go="home" aria-label="Back">${ic('back')}</button></div><div class="scroll wh" id="wh"></div></section>`);

  // ---------- setting up: three questions under the same number and bars you will use every day
  const number = r => { const el = $('#rate'); if (!shown) { el.dataset.v = r; el.textContent = money(r); } else if (+el.dataset.v !== r) roll(el, r, 700); shown = 1; };
  const digits = v => +String(v).replace(/\D/g, '').slice(0, 7), fill = s => s.style.setProperty('--p', `calc(14px + (100% - 28px)*${(s.value - s.min) / (s.max - s.min || 1)})`);
  const split = () => { // a sensible first split; kept once the person has moved something and it still fits
    if (S.touched && rest() >= 0) return; const f = free() / FREE0; for (const c in BUD0) S.bud[c] = Math.floor(BUD0[c] * f / 100) * 100;
  };
  const preview = was => { // the header follows every keystroke
    const n = S.step, inc = Math.round(S.inc / DAYS), r = n === 1 ? inc : Math.max(0, Math.round(free() / DAYS)), mo = $('#mo'); number(r);
    $('#till').textContent = n === 1 ? 'if nothing had to be paid first' : n === 2 ? 'left once these are paid' : S.cat ? `${money(budget(S.cat) / DAYS)} of it goes to ${S.cat.toLowerCase()}` : 'to split between these';
    month(mo, r, was || (n === 2 ? inc : 0), n === 3 ? r * 1.05 || 1 : inc * 1.05 || 1);
    mo.classList.toggle('cut', n === 3 && !!S.cat); if (S.cat) { const k = Object.keys(S.bud), at = S.cat === REST ? free() - rest() : sum(k.slice(0, k.indexOf(S.cat)).map(c => S.bud[c])), f = free() || 1; mo.style.setProperty('--a', at / f * 100 + '%'); mo.style.setProperty('--b', (at + budget(S.cat)) / f * 100 + '%'); }
    const bad = n > 1 && free() < 1000, msg = $('#msg'); $('#next').disabled = n === 1 ? S.inc < 1000 : bad; if (msg) msg.textContent = !bad ? '' : free() < 0 ? `That is ${money(-free())} more than you earn.` : 'That leaves almost nothing to live on.';
  };
  const setup = move => {
    const n = S.step, pn = $('#pn'), hm = $('.hm'); hm.classList.add('set'); hm.dataset.step = n; S.cat = n === 3 ? 'Eating out' : ''; if (n === 3) split();
    $('#stp').textContent = `${n} of 3`; $('#big').disabled = true; $('#prev').hidden = n === 1 && !S.old; $('#prev').textContent = n === 1 ? 'Cancel' : 'Back'; $('#sft').classList.toggle('two', !$('#prev').hidden); $('#next').textContent = n < 3 ? 'Next' : S.old ? 'Save' : 'Start December';
    const show = v => v ? money(v) : '';
    pn.innerHTML = `<div class="stepin" style="--from:${move === 'back' ? -40 : move ? 40 : 0}px">` + (n === 1 ? `<h2 tabindex="-1" id="sq">What do you earn in a month?</h2><input class="sal num" id="sal" inputmode="numeric" autocomplete="off" enterkeyhint="next" placeholder="₹0" value="${show(S.inc)}" aria-labelledby="sq"><p class="sub">After tax, the amount that reaches your account.</p>`
      : n === 2 ? `<h2 tabindex="-1">What do you pay every month?</h2><ul class="fx">${S.fix.map(([a, v], i) => `<li><label for="fx${i}">${a}</label><input class="num" id="fx${i}" data-fx="${i}" inputmode="numeric" autocomplete="off" enterkeyhint="next" placeholder="₹0" value="${show(v)}"></li>`).join('')}</ul><p class="sub" id="msg" role="status"></p>`
      : `<h2 tabindex="-1">How will you split the rest?</h2><ul class="sp">${Object.entries(S.bud).map(([c, v], i) => `<li><p><label for="sp${i}">${c}</label><b class="num">${money(v)}</b></p><input type="range" id="sp${i}" data-sp="${c}" min="0" max="${Math.max(1000, Math.ceil(free() * .6 / 100) * 100)}" step="100" value="${v}"></li>`).join('')}<li class="rs"><p><span>${REST}</span><b class="num" id="rs">${money(rest())}</b></p></li></ul>`) + '</div>';
    pn.scrollTop = 0; pn.querySelectorAll('[type=range]').forEach(s => { fill(s); s.setAttribute('aria-valuetext', money(s.value)); }); preview(); if (move && !Stage.quiet) $('h2', pn).focus({ preventScroll: true });
  };
  const lived = () => { // what the first half of December already cost
    S.f = free() / FREE0; S.past = PAST0.map(v => ten(v * S.f)); const all = sum(S.past); S.base = {}; for (const c in BASE0) S.base[c] = ten(BASE0[c] * S.f); S.base.Fun += all - sum(Object.values(S.base)); return all;
  };
  const live = async () => { // the header grows into the home screen, then the days run on to today
    const hm = $('.hm'), me = S; S.step = 4; S.cat = ''; hm.classList.remove('set'); $('#mo').classList.remove('cut'); $('.hm-in').scrollTop = 0;
    if (S.old) { S.old = null; S.day = TODAY; $('#big').disabled = false; return home(); }
    const all = lived();
    hm.classList.add('run'); const fillUp = () => { const t = sum(S.past.slice(0, S.day - 1)) / (all || 1); $('#list').innerHTML || ($('#list').innerHTML = '<h2>Your budget in use</h2><ul class="ct"></ul>'); const u = $('#list .ct'), L = Object.keys(S.bud).map(n => ({ n, v: ten(S.base[n] * t), b: S.bud[n] })); if (!u.children.length) u.innerHTML = bars(L); L.forEach((x, i) => { $('b', u.children[i]).textContent = money(x.v); $('.tr i', u.children[i]).style.setProperty('--w', Math.min(1, x.v / (x.b || 1))); }); }; $('#list').innerHTML = ''; fillUp(); $('#till').textContent = '1 December'; month($('#mo'), rate()); await wait(Stage.calm ? 0 : 900);
    for (let d = 2; d <= TODAY; d++) { if (S !== me) return; S.day = d; $('#till').textContent = `${d} December`; $('#rate').dataset.v = rate(); $('#rate').textContent = money(rate()); month($('#mo'), rate()); fillUp(); if (!Stage.calm) await wait(130); }
    await wait(Stage.calm ? 0 : 700); if (S !== me) return; hm.classList.remove('run'); $('#big').disabled = false; home();
  };
  const step = by => {
    if (by > 0 && $('#next').disabled) return; if (document.activeElement.matches('#pn input')) document.activeElement.blur();
    if (by < 0 && S.step === 1) { Object.assign(S, S.old); return live(); } S.step += by; S.step > 3 ? live() : setup(by > 0 ? 'on' : 'back');
  };
  $('#pn').addEventListener('input', e => {
    const t = e.target, d = t.dataset;
    if (d.sp) { const v = Math.min(+t.value, S.bud[d.sp] + rest()); S.touched = true; S.bud[d.sp] = v; t.value = v; S.cat = d.sp; fill(t); t.setAttribute('aria-valuetext', money(v)); $('b', t.parentElement).textContent = money(v); $('#rs').textContent = money(rest()); return preview(); }
    const v = digits(t.value), end = t.value.length - t.selectionStart; t.value = v ? money(v) : ''; const at = Math.max(0, t.value.length - end); t.setSelectionRange(at, at); if (d.fx) S.fix[d.fx][1] = v; else S.inc = v; preview();
  });
  $('#pn').addEventListener('focusin', e => { if (e.target.dataset.sp) { S.cat = e.target.dataset.sp; preview(); } else if (e.target.matches('input')) e.target.select(); });
  $('#pn').addEventListener('keydown', e => { if (e.key !== 'Enter' || !e.target.matches('input')) return; e.preventDefault(); const n = e.target.dataset.fx && $(`#fx${+e.target.dataset.fx + 1}`); n ? n.focus() : step(1); });

  // ---------- every day
  const row = (n, c, a, k = '') => `<li class="row ${k}"><span><b>${esc(n)}</b>${c ? `<small>${c}</small>` : ''}</span><span class="num">${money(a)}</span></li>`, coming = () => S.plans.length ? `<h2>Coming up</h2><ul>${S.plans.map(p => row(p.name, `${money(p.day)} a day until ${MON[p.mon - 1]}`, p.amt)).join('')}</ul>` : '';
  const bars = L => L.map((x, i) => `<li><p><span>${x.n}</span><span class="num"><b>${money(x.v)}</b> of ${money(x.b)}</span></p><div class="tr"><i class="${x.ahead > .1 ? 'care' : ''}" style="--w:${Math.min(1, x.b > 0 ? x.v / x.b : x.v ? 1 : 0)};--n:${i}"></i></div></li>`).join('');
  const home = () => {
    if (S.step < 4) return setup(); const r = rate(), l = left(); number(r); requestAnimationFrame(() => month($('#mo'), r)); $('#till').textContent = l < 0 ? `You’re ${money(-l)} over for December` : 'is yours to spend until 31 December';
    $('#why ul').innerHTML = [['Comes in', S.inc], ['Rent, investment, bills', -out()], ['Spent so far', -spent()], ...(aside() ? [['Put aside for plans', -aside()]] : []), [`Left for ${days()} days`, l]].map(([a, b]) => `<li><span>${a}</span><span class="num">${b < 0 ? '−' : ''}${money(Math.abs(b))}</span></li>`).join('');
    const metro = ten(120 * S.f), y = S.past[TODAY - 2], y2 = S.past[TODAY - 3], auto = ten(180 * S.f), day = (n, v) => `<h2>${n}<span class="num">${money(v)}</span></h2>`;
    $('#list').innerHTML = (S.log.length ? day('Today', sum(S.log.map(e => e.amt))) + `<ul>${[...S.log].reverse().map((e, i) => row(e.name, e.cat, e.amt, !i && S.fresh === 'log' ? 'new' : '')).join('')}</ul>` : '') + coming() + (S.later.length ? `<h2>Waiting for January</h2><ul>${S.later.map(e => row(e.name, 'Nothing changes this month', e.amt)).join('')}</ul>` : '') + `${day('Yesterday', y)}<ul>${row('Dinner with Meera', 'Eating out', y - metro)}${row('Metro card', 'Travel', metro)}</ul>${day(`${TODAY - 2} December`, y2)}<ul>${row('Vegetables and milk', 'Groceries', y2 - auto)}${row('Auto to work', 'Travel', auto)}</ul>`;
    S.fresh = '';
  };
  let hide = 0; const note = (t, undo) => { const u = $('#undo'); u.firstElementChild.textContent = t; u.onundo = undo; u.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => u.classList.remove('on'), 4500); };
  const put = (list, x, t) => { const me = S; S[list].push(x); S.fresh = list; go('home', 'back'); setTimeout(() => { if (S === me) note(t, () => { S[list].splice(S[list].indexOf(x), 1); home(); }); }, 500); };

  const typing = () => {
    const t = $('#txt').value, r = read(t), b = $('#send'), h = $('#hint'), now = rate(), to = !r.amt || r.kind === 'where' ? now : r.kind === 'plan' ? Math.max(0, now - Math.ceil(r.amt / until(r.mon || 3))) : rate(r.amt), then = `, leaves <b>${money(to)}</b> a day`; $('#try').hidden = !!t.trim(); $('.s[data-s="say"] .say').classList.toggle('busy', !!t.trim()); month($('#smo'), to, now); b.disabled = r.kind === 'none' || (r.kind === 'plan' && !r.amt);
    h.innerHTML = !t.trim() ? '' : r.kind === 'plan' ? (r.amt ? `Planning <b>${money(r.amt)}</b>${r.mon ? ` for <b>${MON[r.mon - 1]}</b>${then}` : ', you can pick the month next'}` : 'Roughly how much will it cost?') : r.kind === 'add' ? `<b>${money(r.amt)}</b> under <b>${r.cat}</b>${then}` : r.kind === 'ask' ? (r.amt ? `<b>${money(r.amt)}</b>${then}` : 'You can set the price next') : r.kind === 'where' ? 'I’ll show your month by category' : t.length > 5 ? 'How much was it?' : '';
    b.textContent = r.kind === 'plan' ? 'Plan it' : r.kind === 'ask' ? 'Ask' : r.kind === 'where' ? 'Show me' : r.kind === 'add' ? `Add ${money(r.amt)}` : 'Add';
  };
  const send = () => {
    typing(); if ($('#send').disabled) return; const r = draft = read($('#txt').value.trim()); $('#txt').blur();
    if (r.kind === 'where') return go('where'); if (r.kind === 'add') return go('added'); S.price = r.amt || 2000; S.mon = r.mon || 3; go('afford');
  };
  const added = () => {
    const d = draft, spots = [[d.at, d.raw]]; if (d.word) { const i = d.text.toLowerCase().search(new RegExp('\\b' + d.word + '\\b')); if (i >= 0) spots.push([i, d.text.substr(i, d.word.length)]); }
    let o = '', p = 0; spots.sort((a, b) => a[0] - b[0]).forEach(([i, w], n) => { if (i < p) return; o += esc(d.text.slice(p, i)) + `<mark style="--m:${n}">${esc(w)}</mark>`; p = i + w.length; }); $('#said').innerHTML = o + esc(d.text.slice(p));
    $('#gamt').textContent = money(d.amt); pick(); const now = rate(), me = d; month($('#gmo'), now); setTimeout(() => { if (Stage.now === 'added' && draft === me) month($('#gmo'), rate(d.amt), now); }, 900);
  };
  const pick = () => {
    const d = draft, c = d.cat in S.bud ? d.cat : REST, bl = budget(c) - byCat()[c] - d.amt, now = rate(), next = rate(d.amt), l = Math.max(0, left()); $('#gcat').textContent = d.cat; $('#gcats').innerHTML = CATS.map(c => `<button type="button" aria-pressed="${c === d.cat}" data-cat="${c}">${c}</button>`).join('');
    $('#eff').textContent = (d.amt > l ? `That is ${money(d.amt - l)} more than you have left this month.` : now === next ? 'Your daily amount stays the same.' : `The rest of December goes from ${money(now)} to ${money(next)} a day.`) + (bl < 0 ? ` It goes ${money(-bl)} over what you set for ${c.toLowerCase()}.` : ` You still have ${money(bl)} for ${c.toLowerCase()}.`);
  };

  // one screen for "can I afford it" and "put aside for it": both show the days ahead before you decide
  const afford = first => {
    const plan = draft.kind === 'plan', s = $('#pr'), now = rate(), u = usual(); $('#aq').textContent = draft.text; $('.use').style.setProperty('--u', Math.min(1, u / top())); let r;
    if (first) { s.min = plan ? 1 : 100; s.max = plan ? 11 : Math.max(6000, Math.ceil(S.price * 1.5 / 500) * 500); s.step = plan ? 1 : 50; s.value = plan ? S.mon : S.price; $('#pl').textContent = plan ? 'Drag to change the month' : 'Drag to change the price'; }
    if (plan) {
      const m = S.mon, day = Math.ceil(S.price / until(m)), gone = day > now; r = Math.max(0, now - day); S.per = day;
      $('#av').textContent = `${money(day)} a day`; $('#ae').textContent = gone ? `That is more than the ${money(now)} a day you have. Try a later month.` : `Put aside from today, the ${money(S.price)} is ready by 1 ${MON[m - 1]}. You’d have ${money(r)} a day left, and a usual day costs you ${money(u)}.`;
      $('#pv').textContent = MON[m - 1]; $('#later').textContent = 'Not now'; $('#buy').textContent = 'Put it aside'; $('#buy').disabled = gone; s.setAttribute('aria-valuetext', MON[m - 1]);
    } else {
      const c = S.price, l = left(), gone = c > l, it = things(draft.word || 'it') ? 'them' : 'it', k = draft.cat === 'Other' ? 'Shopping' : draft.cat in S.bud ? draft.cat : REST, over = c + byCat()[k] - budget(k); r = rate(c);
      $('#av').textContent = gone ? 'Not this month' : r >= u * 1.15 ? 'Yes, easily' : r >= u ? 'Yes, just about' : r >= u * .7 ? 'It would be tight' : 'Not this month';
      $('#ae').textContent = gone ? `You have ${money(Math.max(0, l))} left until 31 December.` : `You’d have ${money(r)} a day instead of ${money(now)}. ` + (over > 0 ? `It also goes ${money(over)} over your ${k.toLowerCase()} budget.` : `A usual day costs you ${money(u)}.`);
      $('#pv').textContent = money(c); $('#later').textContent = 'Wait for January'; $('#buy').textContent = `Buy ${it}`; $('#buy').disabled = gone; s.setAttribute('aria-valuetext', money(c));
    }
    fill(s); if (first) { month($('#amo'), now); setTimeout(() => { if (Stage.now === 'afford') afford(); }, 550); } else month($('#amo'), r, now);
  };

  // ---------- my budget
  const where = () => {
    const c = byCat(), L = Object.keys(c).map(n => ({ n, v: c[n], b: budget(n) })), pace = S.day / DAYS, l = left(), held = out() + aside(), all = Math.max(S.inc, held + spent());
    L.forEach(x => { x.ahead = x.b > 0 ? x.v / x.b - pace : x.v ? 9 : -1; }); const w = [...L].sort((a, b) => b.ahead - a.ahead).filter(x => x.ahead > .1).slice(0, 2).map((x, i) => (i ? x.n.toLowerCase() : x.n) + (x.v > x.b ? ` is ${money(x.v - x.b)} over` : x.v === x.b ? ' is used up' : ' is going faster than the month'));
    $('#wh').innerHTML = `<h1>${l < 0 ? `${money(-l)} over for December` : `${money(l)} left for December`}</h1><div class="all" aria-hidden="true"><i style="--w:${held / all}"></i><i style="--w:${spent() / all}"></i><i style="--w:${Math.max(0, l) / all}"></i></div>
      <ul class="key">${[['Set aside', held], ['Spent', spent()], ['Left', Math.max(0, l)], ['You earn', S.inc]].map(([a, b]) => `<li><span>${a}</span><span class="num">${money(b)}</span></li>`).join('')}</ul>
      <h2>By category</h2><p class="ins">${w.length ? w.join(', and ') + '.' : 'All of it is on track.'} The line marks today.</p>
      <ul class="ct now" style="--pace:${pace}">${bars(L)}</ul>
      ${coming()}<h2>Paid every month</h2><ul>${S.fix.map(([n, v]) => row(n, '', v)).join('')}</ul><button type="button" class="btn soft" id="edit">Change my budget</button>`;
  };

  const enter = (n, f) => $(`.s[data-s="${n}"]`).addEventListener('enter', f);
  enter('home', home); enter('where', where); enter('added', added); enter('afford', () => afford(true)); enter('say', () => { typing(); if (!Stage.quiet) setTimeout(() => $('#txt').focus({ preventScroll: true }), 60); });
  $('#txt').addEventListener('input', typing); $('#txt').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
  $('#pr').addEventListener('input', e => { S[draft.kind === 'plan' ? 'mon' : 'price'] = +e.target.value; afford(); });
  glass.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset, name = cap(draft && draft.word) || 'Something new';
    if (d.go) go(d.go, d.go === 'where' ? '' : 'back');
    else if (d.try) { $('#txt').value = d.try; typing(); send(); }
    else if (d.cat) { draft.cat = d.cat; pick(); $(`[data-cat="${d.cat}"]`).focus({ preventScroll: true }); }
    else if (b.parentElement.id === 'undo') { b.parentElement.classList.remove('on'); b.parentElement.onundo?.(); }
    else ({
      next: () => step(1), prev: () => step(-1), edit: () => { S.old = { inc: S.inc, fix: S.fix.map(f => [...f]), bud: { ...S.bud }, touched: S.touched }; S.touched = true; S.step = 1; S.day = 1; $('#undo').classList.remove('on'); $('#why').classList.remove('on'); $('#big').setAttribute('aria-expanded', false); go('home', 'back'); },
      dock: () => { $('#txt').value = ''; $('#undo').classList.remove('on'); go('say'); }, send, save: () => put('log', { name: cap(draft.word) || 'Expense', cat: draft.cat, amt: draft.amt }, `${money(draft.amt)} added to ${draft.cat}`),
      buy: () => { if (draft.kind === 'plan') { const n = cap(draft.name) || 'Something new'; return put('plans', { name: n, amt: S.price, mon: S.mon, day: S.per }, `${n}: ${money(S.per)} a day put aside`); } const cat = draft.cat === 'Other' ? 'Shopping' : draft.cat; put('log', { name, cat, amt: S.price }, `${money(S.price)} added to ${cat}`); },
      later: () => draft.kind === 'plan' ? go('home', 'back') : put('later', { name, amt: S.price }, `${name} moved to January`),
      big: () => { const on = $('#why').classList.toggle('on'); b.setAttribute('aria-expanded', on); }
    })[b.id]?.();
  });

  start({
    reset() {
      S = { step: 1, day: 1, inc: Stage.quiet ? 0 : 62000, fix: FIX0.map(f => [...f]), bud: { ...BUD0 }, touched: false, old: null, cat: '', f: 1, past: [], base: {}, log: [], later: [], plans: [], price: 0, mon: 3, fresh: '' }; shown = 0;
      $('.hm').classList.remove('run'); $('#undo').classList.remove('on'); $('#why').classList.remove('on'); $('#big').setAttribute('aria-expanded', false); $('#txt').value = ''; if (Stage.now === 'home') home(); else go('home', 'back'); $('.hm-in').scrollTop = 0;
    },
    // the homepage version: mid-December, one question, and what it does to the days ahead
    prep() { S.inc = 62000; S.step = 4; S.day = TODAY; S.cat = ''; lived(); $('.hm').classList.remove('set'); $('#mo').classList.remove('cut'); $('#big').disabled = false; home(); },
    still() { $('#txt').value = 'Can I afford shoes for 3000?'; send(); },
    async short(p) { await p.wait(500); await p.tap('#dock'); await p.wait(300); await p.type('#txt', 'Can I afford shoes for 3000?'); await p.wait(700); await p.tap('#send'); p.rest(); await p.wait(3200); await p.slide('#pr', 1500); p.rest(); await p.wait(1500); await p.tap('#buy'); p.rest(); await p.wait(1400); },
    async script(p) {
      const say = async t => { await p.tap('#dock'); await p.wait(400); await p.type('#txt', t); await p.wait(700); await p.tap('#send'); p.rest(); };
      await p.type('#sal', '62000'); await p.wait(1100); await p.tap('#next'); p.rest(); await p.wait(2600); await p.tap('#next'); p.rest(); await p.wait(1000); await p.slide('#sp0', 8000); await p.wait(500); await p.slide('#sp0', 6000, 900); await p.wait(500); await p.tap('#next'); p.rest(); await p.wait(5200);
      await say('Spent 450 on lunch'); await p.wait(2600); await p.tap('#save'); p.rest(); await p.wait(2800);
      await say('Goa trip in March, 12000'); await p.wait(3200); await p.slide('#pr', 5); await p.wait(1200); await p.tap('#buy'); p.rest(); await p.wait(2800);
      await say('Can I afford shoes for 3000?'); await p.wait(3000); await p.slide('#pr', 1500); await p.wait(1400); await p.tap('#buy'); p.rest(); await p.wait(2800);
      await p.tap('#mine'); p.rest(); await p.wait(3600); $('#wh').scrollTo({ top: 330, behavior: 'smooth' }); await p.wait(3200);
    }
  });
})();
