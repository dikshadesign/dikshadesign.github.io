// The three roles in the intro light up their label on the monitor; a click goes to that role's screen.
(() => {
  const links = [...document.querySelectorAll('.role-link')], tags = [...document.querySelectorAll('.who span')], who = document.querySelector('.who');
  if (links.length !== 3 || tags.length !== 3) return;
  const tag = { '#defect-demo': tags[1], '#qa-demo': tags[0], '#qd-demo': tags[2] };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tour = 0;
  const light = a => {
    links.forEach(l => { l.classList.toggle('lit', l === a); tag[l.hash].classList.toggle('lit', l === a); });
    who.classList.toggle('has-lit', !!a);
  };
  const stop = () => { clearTimeout(tour); tour = 0; };
  links.forEach(a => {
    a.addEventListener('pointerenter', () => { stop(); light(a); });
    a.addEventListener('pointerleave', () => light(null));
    a.addEventListener('focus', () => { stop(); light(a); });
    a.addEventListener('blur', () => light(null));
    a.addEventListener('click', e => {
      const demo = document.querySelector(a.hash), flat = demo && document.documentElement.classList.contains('ph') && demo.closest('.ans,.solo');
      if (flat) { e.preventDefault(); stop(); light(null); scrollTo({ top: flat.getBoundingClientRect().top + scrollY - 16, behavior: 'instant' }); return; }
      const hold = demo && demo.closest('.pb.is-live,.solo-hold'); if (!hold) return;
      e.preventDefault(); stop(); light(null);
      // land where that role's screen is already on show; it is far away, so jump instead of flying past everything
      const y = hold.getBoundingClientRect().top + scrollY;
      scrollTo({ top: hold.matches('.pb') ? y + +hold.dataset.answer + 120 : y - parseFloat(hold.firstElementChild.style.top), behavior: 'instant' });
      a.blur();
    });
  });
  // shown once, one after another, so people notice that the words and the labels belong together
  if (!still) {
    let i = 0;
    const next = () => { if (scrollY > innerHeight * .5 || i > 2) { light(null); return; } light(links[i++]); tour = setTimeout(next, 1000); };
    tour = setTimeout(next, 3900); // after the opening text has arrived
  }
})();
