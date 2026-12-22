/* Aura: a soft glow with one crisp curved edge, slowly drifting behind a section.
   One WebGL fragment shader on a canvas. Add one script tag per section that should glow.

   Per section, set on the script tag:
     data-host   CSS selector of the section to sit behind   (default .hero-section)
     data-color  main colour, hex                              (default #6b85ff)
     data-pos    centre as "x y", 0..1: x across the window, y down the host (default "0.6 0.35"; y from the top)
     data-size   glow size multiplier                          (default 1)
     data-alpha  overall strength 0..1                         (default 0.75)
     data-tone   "dark" for a section with a dark background    (default light)
     data-bleed  px the glow may spill above/below the section (default 80; 0 keeps it inside)
   To remove a glow, delete its <script src="assets/aura.js"> line. */
(() => {
  const me = document.currentScript || document.querySelector('script[src*="aura.js"]');
  const cfg = (k, d) => (me && me.dataset[k]) || d;
  const host = document.querySelector(cfg('host', '.hero-section'));
  if (!host) return;
  const cv = document.createElement('canvas');
  cv.className = 'aura-canvas';
  cv.setAttribute('aria-hidden', 'true');
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return; // no WebGL: the page simply stays as it was

  const hex = cfg('color', '#6b85ff').replace('#', '');
  const full = hex.length === 3 ? hex.split('').map(c => c + c).join('') : hex;
  const rgb = [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16) / 255);
  const [px, py] = cfg('pos', '0.6 0.35').split(/\s+/).map(Number);
  const size = +cfg('size', 1), alpha = +cfg('alpha', 0.75);
  const dark = cfg('tone', 'light') === 'dark', bleed = parseFloat(cfg('bleed', 80)) || 0;

  if (!document.getElementById('aura-css')) {
  const css = document.createElement('style');
  css.id = 'aura-css';
  css.textContent = `
    .aura-host { position: relative; isolation: isolate; }
    .aura-canvas { position: absolute; top: -80px; bottom: -80px; left: calc(50% - 50vw); width: 100vw; max-width: none; height: auto; max-height: none; z-index: -1; pointer-events: none;
      opacity: 0; transition: opacity 1.4s ease-out; }
    .aura-canvas.on { opacity: 1; }
    html, body { overflow-x: clip; } /* the canvas spans the full window; never let it add sideways scroll */
  `;
  document.head.append(css);
  }
  if (getComputedStyle(host).position === 'static') host.classList.add('aura-host');
  else host.style.isolation = 'isolate';
  // Inline and important, so page rules like canvas { width: 100% } can't shrink it.
  for (const [k, v] of Object.entries({ position: 'absolute', top: -bleed + 'px', bottom: -bleed + 'px', left: 'calc(50% - 50vw)', width: '100vw', 'max-width': 'none', height: 'auto', 'max-height': 'none', margin: '0', padding: '0' })) cv.style.setProperty(k, v, 'important');
  if (!bleed) host.style.overflow = 'hidden'; // keep the glow inside this section
  host.prepend(cv);

  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `
    precision mediump float;
    uniform vec2 res; uniform float t; uniform vec3 col; uniform vec2 pos; uniform float sz, amt, unit, dk;
    // A large circle whose rim is the crisp edge; light falls off softly inward from it.
    float lobe(vec2 p, vec2 c, float r, float soft, float cut) {
      float s = length(p - c) - r;               // < 0 inside the circle
      return exp(s * soft) * (1. - smoothstep(0., cut, s));
    }
    void main() {
      vec2 uv = gl_FragCoord.xy / res;
      // Work in fixed screen units (1 = 560 CSS px), so the glow is the same size on every page.
      vec2 p = gl_FragCoord.xy / unit;
      // Gentle drift: warp space a little so the shape breathes and its edge bends.
      p += .045 * sz * vec2(sin(p.y * 2.6 / sz + t * .55), cos(p.x * 2.1 / sz - t * .45));
      vec2 C = pos * res / unit;
      float g1 = lobe(p, C + sz * vec2(-.3 + .05 * sin(t * .3), .33 + .04 * cos(t * .27)), .62 * sz, 3.2 / sz, .018);
      float g2 = lobe(p, C + sz * vec2(-.55 + .06 * cos(t * .23), -.42 + .05 * sin(t * .31)), .5 * sz, 3.5 / sz, .22); // haze, no hard edge
      vec2 m = (p - C) / (vec2(.8, .5) * sz);
      float mask = exp(-dot(m, m) * 2.4);
      float i = clamp((g1 * .85 + g2 * .35) * mask, 0., 1.);
      vec3 soft = mix(mix(col, vec3(1.), .75), col * .35, dk); // light: pale tint; dark: deep tint
      vec3 c = mix(soft, col, smoothstep(.35, 1., i));
      float al = smoothstep(0., 1., i) * amt;
      gl_FragColor = vec4(c * al, al);
    }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { cv.remove(); return; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(prog, n);
  const uRes = U('res'), uT = U('t'), uUnit = U('unit');
  gl.uniform3f(U('col'), rgb[0], rgb[1], rgb[2]);
  gl.uniform2f(U('pos'), px, 1 - py);
  gl.uniform1f(U('sz'), size);
  gl.uniform1f(U('amt'), alpha);
  gl.uniform1f(U('dk'), dark ? 1 : 0);

  // The sheet is soft, so render at reduced resolution: cheaper, and looks the same.
  const SCALE = 0.5;
  const resize = () => {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2) * SCALE;
    cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d));
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(uRes, cv.width, cv.height);
    gl.uniform1f(uUnit, 560 * d);
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  // Each page starts at a different moment, so no two pages show the same shape.
  const seed = [...location.pathname].reduce((s, c) => s + c.charCodeAt(0), 0) % 97;
  let raf = 0, visible = true; const t0 = performance.now();
  const render = (now) => { gl.uniform1f(uT, (now - t0) / 1000 + 20 + seed * 3.1); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const loop = (now) => { render(now); raf = requestAnimationFrame(loop); };
  const play = () => {
    cancelAnimationFrame(raf); raf = 0;
    if (reduce.matches) { render(performance.now()); return; } // still frame
    if (visible && !document.hidden) raf = requestAnimationFrame(loop);
  };
  resize(); render(performance.now()); requestAnimationFrame(() => cv.classList.add('on'));
  new ResizeObserver(() => { resize(); render(performance.now()); }).observe(cv);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; play(); }).observe(cv);
  document.addEventListener('visibilitychange', play);
  reduce.addEventListener('change', play);
  play();
})();
