(() => {
  // no generic fade-ups: only motion that explains something
  document.querySelectorAll('.rise').forEach(e => e.classList.remove('rise'));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const make = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  const n = k => Array.from({ length: k }, (_, i) => '<i style="--i:' + i + '"></i>').join('');
  const scenes = [];

  const kpis = document.querySelectorAll('.kpis > div');
  let count;
  if (kpis.length === 3) {
    const big = kpis[0].querySelector('.big'), small = big.querySelector('small');
    big.firstChild.textContent = '~';
    const num = document.createElement('b'); num.style.font = 'inherit'; num.textContent = '35';
    big.insertBefore(num, small);
    // the clock beside the number: one ring per hour, unwinding in step with the count
    const dial = kpis[0].querySelector('.dial'), arcs = dial ? dial.querySelectorAll('.a') : [];
    const wind = m => { arcs.forEach((a, i) => { const v = Math.max(0, Math.min(60, m - 60 * i)); a.setAttribute('stroke-dasharray', v + ' 60'); a.setAttribute('opacity', v ? 1 : 0); }); if (dial) dial.classList.toggle('is-done', m < 35.5); };
    count = () => {
      const t0 = performance.now();
      const tick = now => { const k = Math.min(1, Math.max(0, (now - t0 - 500) / 1800)); const m = 210 - 175 * (1 - Math.pow(1 - k, 3)); num.textContent = Math.round(m); wind(m); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    kpis[1].appendChild(make('<div class="x-steps" aria-hidden="true">' + n(8) + '</div>'));
    kpis[2].appendChild(make('<div class="x-apps" aria-hidden="true">' + n(3) + '</div>'));
    scenes.push([document.querySelector('.kpis'), count]);
  }

  const insight = document.querySelector('.insight');
  if (insight) {
    const chips = a => '<div class="x-chips">' + a.map(x => '<span>' + x + '</span>').join('') + '</div>';
    const split = make('<div class="n-card x-split"><div><b>Machine</b><small>Set up once, then protected</small>' + chips(['Cameras', 'Lighting']) + '</div><div><b>Part</b><small>New for <span class="x-part">Part A</span></small>' + chips(['Measurements', 'Tolerances', 'Defect examples']) + '</div></div>');
    insight.lastElementChild.append(split);
    scenes.push([split]);
    // the machine stays put while parts keep changing
    const part = split.querySelector('.x-part'), box = split.lastElementChild.querySelector('.x-chips');
    let i = 0;
    if (!still) setInterval(() => {
      if (!split.classList.contains('play') || split.closest('.mixed')) return;
      i = (i + 1) % 3; part.textContent = 'Part ' + 'ABC'[i];
      box.animate([{ opacity: 0, translate: '24px 0' }, { opacity: 1, translate: '0 0' }], { duration: 450, easing: 'ease-out' });
    }, 2600);
  }

  const demos = [
    '<div class="x-demo x-next" aria-hidden="true"><span style="--i:0">Part info</span><span style="--i:1">Contacts</span><span style="--i:2">Files</span></div>',
    '<div class="x-demo x-lock" aria-hidden="true"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>±0.020 mm</span><em>Locked in live inspection</em></div>',
    '<div class="x-demo x-adapt" aria-hidden="true"><span>Hardware</span><span>Cam 1 → Metrology</span><span>Other cam → Model Trainer</span></div>'
  ];
  document.querySelectorAll('.princ > article').forEach((a, i) => { a.querySelector('svg').replaceWith(make(demos[i])); scenes.push([a]); });

  // play when seen, rewind when gone, so it runs again on the way back
  const io = new IntersectionObserver(es => es.forEach(e => {
    const scene = scenes.find(s => s[0] === e.target);
    if (e.isIntersecting && e.intersectionRatio >= (e.target.matches('.kpis') && innerWidth < 760 ? .25 : .6)) { if (!e.target.classList.contains('play')) { e.target.classList.add('play'); if (scene[1] && !still) scene[1](); } }
    else if (!e.isIntersecting) e.target.classList.remove('play');
  }), { threshold: [0, .25, .6] });
  scenes.forEach(s => io.observe(s[0]));
})();
