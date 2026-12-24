/* Aura: soft bands of flowing, silky colour behind sections, after 21st.dev's background:
   a cosine flow field coloured through a 4-stop palette, faded by an oval mask. One WebGL shader.

   One glow behind one section (set on the script tag):
     data-host   CSS selector of the section to sit behind   (default .hero-section)
     data-color  main colour, hex                              (default #6b85ff)
     data-pos    centre as "x y", 0..1: x across the window, y down the host (default "0.6 0.35")
     data-size   glow size multiplier                          (default 1)
     data-alpha  overall strength 0..1                         (default 0.85)
     data-tone   "dark" for a section with a dark background    (default light)
     data-bleed  px the glow may spill above/below the section (default 120; 0 keeps it inside)

   Or one continuous background for the whole page (how 21st.dev does it): a fixed layer the page
   scrolls over. The flow drifts slowly and shifts a little with scroll, so shapes keep changing:
     data-page   "1"  (with data-color, and optionally data-alpha; data-frost="0" drops the frosted look)

   Or quiet bands down a long page, like 21st.dev's section seams:
     data-seams  CSS selector of the page's sections; a band sits at the top of every Nth one,
                 alternating right and left (with data-color, and optionally data-size / data-alpha)
     data-every  use every Nth section (default 2)    data-skip  skip the first N (default 0)
     data-max    at most this many bands (default 5)
   To remove glows, delete the <script src="assets/aura.js"> line. */
(() => {
  const me = document.currentScript || document.querySelector('script[src*="aura.js"]');
  const cfg = (k, d) => (me && me.dataset[k]) || d;
  const hex = cfg('color', '#6b85ff').replace('#', '');
  const full = hex.length === 3 ? hex.split('').map(c => c + c).join('') : hex;
  const rgb = [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16) / 255);

  if (!document.getElementById('aura-css')) {
    const css = document.createElement('style');
    css.id = 'aura-css';
    css.textContent = `
      .aura-host { position: relative; isolation: isolate; }
      .aura-canvas { z-index: -1; pointer-events: none; opacity: 0; transition: opacity 1.6s ease-out; }
      .aura-canvas.on { opacity: 1; }
      html, body { overflow-x: clip; } /* the canvas spans the full window; never let it add sideways scroll */
    `;
    document.head.append(css);
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  // Each page starts at a different moment, so no two pages show the same shape.
  const seed = [...location.pathname].reduce((s, c) => s + c.charCodeAt(0), 0) % 97;

  // o: { x, y (0..1 of host) or topPx (px from the host's top), size, alpha, dark, bleed, n, page }
  const make = (host, o) => {
    if (!host || (!o.page && host.querySelector(':scope > .aura-canvas'))) return;
    const cv = document.createElement('canvas');
    cv.className = 'aura-canvas';
    cv.setAttribute('aria-hidden', 'true');
    const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return; // no WebGL: the page simply stays as it was
    if (o.page) {
      // One fixed layer behind everything; the page scrolls over it. If both <html> and <body>
      // paint a background, <body>'s would hide the layer, so let <html>'s show instead.
      const bg = el => getComputedStyle(el).backgroundColor, clear = c => c === 'transparent' || c === 'rgba(0, 0, 0, 0)';
      if (!clear(bg(document.documentElement)) && !clear(bg(document.body))) document.body.style.backgroundColor = 'transparent';
      // Frosted (default; data-frost="0" turns it off): the layer is blurred like colour seen through
      // etched glass.
      // Speed: the canvas is laid out at 1/K size and scaled up by K, so both the shader and the blur
      // run on 1/K^2 of the pixels. Visually identical (it is soft anyway), far cheaper to animate.
      const K = 4, frost = o.frost ? 24 : 0;
      for (const [k, v] of Object.entries({ position: 'fixed', top: -frost + 'px', left: -frost + 'px', width: `calc((100vw + ${2 * frost}px) / ${K})`, height: `calc((100vh + ${2 * frost}px) / ${K})`, 'max-width': 'none', 'max-height': 'none', margin: '0', padding: '0', 'z-index': '-1', 'transform-origin': '0 0', transform: `scale(${K})`, 'will-change': 'transform', filter: frost ? `blur(${22 / K}px) saturate(1.15)` : 'none' })) cv.style.setProperty(k, v, 'important');
      (document.querySelector('[data-fade-page]') || document.body).prepend(cv); // the page container is opaque, so the layer goes inside it
      // Floating elements become frosted glass, so they sit on the colour instead of looking pasted on.
      if (!document.getElementById('aura-glass')) {
        const gs = document.createElement('style');
        gs.id = 'aura-glass';
        const G = '.home-nav, .cs-back, .pg-back, .cs-bar, .cs-bar-back, .cs-bar-toggle, .cs-bar-menu, .hero-edu, .hero-down, .cs-toc';
        const Gh = '.cs-back:hover, .pg-back:hover, .cs-bar-back:hover, .cs-bar-toggle:hover, .hero-down:hover';
        gs.textContent = `
          html body :is(${G}) { background: rgba(255,255,255,.45) !important; -webkit-backdrop-filter: blur(12px) saturate(150%) !important; backdrop-filter: blur(12px) saturate(150%) !important; border-color: rgba(255,255,255,.7) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.75), 0 6px 20px rgba(20,30,80,.06) !important; }
          html body :is(${Gh}) { background: rgba(255,255,255,.7) !important; }
          html body .home-nav { border: 0 !important; border-bottom: 1px solid rgba(255,255,255,.6) !important; box-shadow: none !important; }
          html body .cs-bar { border: 0 !important; border-bottom: 1px solid rgba(255,255,255,.6) !important; box-shadow: none !important; }
          html body .hero-edu { border: 1px solid rgba(255,255,255,.7) !important; }
          @media (min-width: 1200px) { html body .cs-toc { padding: 18px 20px; margin: -18px -20px 0 0; border: 1px solid rgba(255,255,255,.7); border-radius: 18px; } }`;
        document.head.appendChild(gs);
      }
    } else {
      if (getComputedStyle(host).position === 'static') host.classList.add('aura-host');
      else host.style.isolation = 'isolate';
      // Inline and important, so page rules like canvas { width: 100% } can't shrink it.
      for (const [k, v] of Object.entries({ position: 'absolute', top: -o.bleed + 'px', bottom: -o.bleed + 'px', left: 'calc(50% - 50vw)', width: '100vw', 'max-width': 'none', height: 'auto', 'max-height': 'none', margin: '0', padding: '0' })) cv.style.setProperty(k, v, 'important');
      host.prepend(cv);
    }

    const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const fsPage = `
      precision highp float;
      uniform vec2 res; uniform float t, unit, amt, scr; uniform vec3 col;
      float hash(vec2 p) { p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }
      float grain(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() {
        float px = unit / 560.;
        vec2 css = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / px;   // CSS px, y from the top
        vec2 w = vec2(css.x, css.y + scr * .3);                          // the field moves slower than the page
        // Flow field: layered cosines fold stripes into silky bands.
        vec2 q = w / 320. * .8;
        for (float i = 1.; i < 5.; i += 1.) {
          q.x += .675 / i * cos(i * 2.4 * q.y + t * .8 + 1.);
          q.y += .675 / i * cos(i * 1.7 * q.x + t * .6);
        }
        float f = (.5 + .5 * sin(q.x + q.y)) * 3.;
        vec3 pale = mix(col, vec3(1.), .82), mid = mix(col, vec3(1.), .45);
        vec4 c = vec4(0.);
        c = mix(c, vec4(pale, 1.), smoothstep(0., 1., clamp(f, 0., 1.)));
        c = mix(c, vec4(col, 1.),  smoothstep(0., 1., clamp(f - 1., 0., 1.)));
        c = mix(c, vec4(mid, 1.),  smoothstep(0., 1., clamp(f - 2., 0., 1.)));
        // Mostly white: colour gathers into one or two big shapes per screen, white everywhere else.
        float pr = smoothstep(.4, .7, noise(w / 950. + vec2(t * .02, 3.1)) * .75 + noise(w / 420. - t * .015) * .25);
        // Shows across the whole width, a touch lighter through the centre.
        float cx = css.x / (res.x / px);
        float edge = mix(.75, 1., smoothstep(.1, .42, abs(cx - .5)));
        c *= pr * edge * amt;
        c.rgb += (grain(gl_FragCoord.xy) - .5) * .021 * c.a;
        gl_FragColor = c;
      }`;
    const fs = `
      precision highp float;
      uniform vec2 res; uniform float t; uniform vec3 col; uniform vec2 pos; uniform float sz, amt, unit, dk;
      float grain(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() {
        vec2 fc = gl_FragCoord.xy, C = pos * res;
        float px = unit / 560.;                       // device pixels per CSS px
        // Flow field (same idea as 21st.dev's background): bend the plane with layered cosines,
        // x bending y and y bending x, so plain stripes fold into silky, 3D-looking bands.
        vec2 q = -(fc - C) / (320. * px * sz) * .8;
        for (float i = 1.; i < 5.; i += 1.) {
          q.x += .675 / i * cos(i * 2.4 * q.y + t * .8 + 1.);
          q.y += .675 / i * cos(i * 1.7 * q.x + t * .6);
        }
        float f = (.5 + .5 * sin(q.x + q.y)) * 3.;
        // Palette: page background (transparent) -> pale -> deep -> mid, mixed premultiplied.
        vec3 pale = mix(mix(col, vec3(1.), .82), col * .3, dk);
        vec3 mid  = mix(mix(col, vec3(1.), .45), col * .65, dk);
        vec4 c = vec4(0.);
        c = mix(c, vec4(pale, 1.), smoothstep(0., 1., clamp(f, 0., 1.)));
        c = mix(c, vec4(col, 1.),  smoothstep(0., 1., clamp(f - 1., 0., 1.)));
        c = mix(c, vec4(mid, 1.),  smoothstep(0., 1., clamp(f - 2., 0., 1.)));
        // Soft oval mask, like their radial-gradient: 1 -> .55 at 42% -> .15 at 72% -> 0.
        float d = length((fc - C) / (vec2(630., 170.) * px * sz));
        float m = d < .42 ? mix(1., .55, d / .42) : d < .72 ? mix(.55, .15, (d - .42) / .3) : mix(.15, 0., clamp((d - .72) / .28, 0., 1.));
        c *= m * amt;
        c.rgb += (grain(fc) - .5) * .021 * c.a;        // faint film grain so gradients don't band
        gl_FragColor = c;
      }`;
    const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); return x; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, o.page ? fsPage : fs));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { cv.remove(); return; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(prog, n);
    const uRes = U('res'), uT = U('t'), uUnit = U('unit'), uPos = U('pos'), uScr = U('scr');
    gl.uniform3f(U('col'), rgb[0], rgb[1], rgb[2]);
    gl.uniform1f(U('sz'), o.size);
    gl.uniform1f(U('amt'), o.alpha);
    gl.uniform1f(U('dk'), o.dark ? 1 : 0);

    // The bands are soft, so render below full resolution: cheaper, and looks the same.
    const SCALE = o.page ? 0.5 : 0.75; // the full-screen layer renders at half resolution
    const resize = () => {
      const r = cv.getBoundingClientRect(), d = o.page ? 1 / 4 : Math.min(devicePixelRatio || 1, 2) * SCALE;
      cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d));
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uRes, cv.width, cv.height);
      gl.uniform1f(uUnit, 560 * d);
      const y = o.topPx != null ? (o.bleed + Math.min(o.topPx, r.height / 2)) / Math.max(1, r.height) : o.y;
      if (uPos) gl.uniform2f(uPos, o.x, 1 - y);
    };
    let raf = 0, visible = true; const t0 = performance.now();
    // Slow on purpose: about a quarter of real time, so it never pulls focus from the content.
    const render = (now) => { if (uScr) gl.uniform1f(uScr, scrollY); gl.uniform1f(uT, (now - t0) / 4000 + 3 + seed * 1.7 + o.n * 2.3); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    let lastDraw = 0;
    const loop = (now) => { raf = requestAnimationFrame(loop); if (o.page && now - lastDraw < 33) return; lastDraw = now; render(now); };
    const play = () => {
      cancelAnimationFrame(raf); raf = 0;
      if (reduce.matches) { render(performance.now()); return; } // still frame
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    resize(); render(performance.now()); requestAnimationFrame(() => cv.classList.add('on'));
    new ResizeObserver(() => { resize(); render(performance.now()); }).observe(cv);
    if (!o.page) new IntersectionObserver(([e]) => { visible = e.isIntersecting; play(); }).observe(cv);
    else if (reduce.matches) addEventListener('scroll', () => render(performance.now()), { passive: true });
    document.addEventListener('visibilitychange', play);
    reduce.addEventListener('change', play);
    play();
  };

  const seams = cfg('seams', '');
  if (cfg('page', '')) {
    make(document.body, { x: 0, y: 0, size: 1, alpha: +cfg('alpha', 0.45), dark: false, bleed: 0, n: 0, page: true, frost: cfg('frost', '1') !== '0' });
  } else if (seams) {
    const size = +cfg('size', 0.85), alpha = +cfg('alpha', 0.45);
    const every = Math.max(1, +cfg('every', 2)), skip = +cfg('skip', 0), max = +cfg('max', 5);
    const picks = [...document.querySelectorAll(seams)].slice(skip)
      .filter(el => el.offsetHeight > 280) // too short a section can't hold a band gracefully
      .filter((_, i) => i % every === 0).slice(0, max);
    // Centred 170px below the section's top, the oval fades to nothing exactly at the edge,
    // so it never spills into the section above.
    picks.forEach((el, i) => make(el, { x: i % 2 ? 0.2 : 0.8, topPx: 170 * size, size, alpha, dark: false, bleed: 0, n: i + 1 }));
  } else {
    const [x, y] = cfg('pos', '0.6 0.35').split(/\s+/).map(Number);
    make(document.querySelector(cfg('host', '.hero-section')), {
      x, y, size: +cfg('size', 1), alpha: +cfg('alpha', 0.85), dark: cfg('tone', 'light') === 'dark',
      bleed: parseFloat(cfg('bleed', 120)) || 0, n: 0,
    });
  }
})();
