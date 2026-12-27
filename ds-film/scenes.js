// Two ideas acted out. Each loops through its states on its own.
(() => {
  const make = html => { const d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loop = (root, states, show) => {
    let i = still ? states.length - 1 : 0;
    const step = () => { show(states[i]); const wait = states[i][1]; i = (i + 1) % states.length; if (!still) setTimeout(step, wait); };
    step();
    return root;
  };

  // plug a camera in and the workspaces it unlocks rise into the bar
  const nav = () => {
    const root = make(`<div class="sc sc-nav" role="img" aria-label="Plugging in Cam 1 adds Metrology. Another camera adds Model Trainer. Live Inspection and Quality show the results.">
      <div class="sc-cams"><div class="sc-cam c1"><i></i><b>Cam 1</b><small>one only</small></div><div class="sc-cam c2"><i></i><b>Other camera</b><small>one or more</small></div></div>
      <div class="sc-tabs"><span class="t-base">Hardware</span><span class="t-base">Part Setup</span><span class="t-c1">Metrology</span><span class="t-c2">Model Trainer</span><span class="t-any">Live Inspection</span><span class="t-any">Quality</span></div>
      <p class="sc-say"></p></div>`);
    const say = root.querySelector('.sc-say');
    return loop(root, [['', 1400, 'No camera: set up the machine and the part'], ['c1', 2200, 'Cam 1 plugged in: Metrology appears'], ['c2', 2200, 'Another camera instead: Model Trainer appears'], ['c1 c2', 2600, 'Both: the whole workflow']], s => {
      root.dataset.on = s[0]; say.textContent = s[2];
    });
  };

  // a tolerance that moves freely while calibrating, then refuses to once approved
  const lock = () => {
    const root = make(`<div class="sc sc-lock" role="img" aria-label="Tolerances are editable during calibration and locked during live inspection.">
      <p class="sc-mode"></p>
      <div class="sc-vault"><svg viewBox="0 0 120 120" aria-hidden="true"><path class="shackle" d="M36 56V36a24 24 0 0 1 48 0v20"/><rect x="24" y="54" width="72" height="54" rx="12"/><path d="M60 74v14"/></svg>
      <div class="sc-val">±<span>0.020</span><small>mm</small></div><i class="sc-hand"></i></div>
      <p class="sc-say"></p></div>`);
    const val = root.querySelector('.sc-val span'), mode = root.querySelector('.sc-mode'), say = root.querySelector('.sc-say');
    const edit = ['edit', 650, 'Configuration mode · editable', 'Engineers adjust tolerances freely'];
    const live = ['locked', 1500, 'Live inspection · locked', 'Approved. The revision is protected'];
    return loop(root, [[...edit, '0.020'], [...edit, '0.035'], [...edit, '0.028'], [...edit, '0.020'], [...live, '0.020'], ['locked try', 700, live[2], 'Someone tries to change it', '0.020'], ['locked', 1700, live[2], 'Nothing moves', '0.020']], s => {
      root.dataset.state = s[0]; mode.textContent = s[2]; say.textContent = s[3]; val.textContent = s[4];
    });
  };

  window.Scenes = { nav, lock };
  document.querySelectorAll('[data-scene]').forEach(slot => slot.replaceWith(window.Scenes[slot.dataset.scene]()));
})();
