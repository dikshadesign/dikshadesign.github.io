/* Aura: a soft periwinkle glow with one crisp curved edge, slowly drifting behind the home hero.
   One WebGL fragment shader on a canvas. To remove it, delete the <script src="assets/aura.js"> line. */
(() => {
  const host = document.querySelector('.hero-section');
  if (!host) return;
  const cv = document.createElement('canvas');
  cv.className = 'aura-canvas';
  cv.setAttribute('aria-hidden', 'true');
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return; // no WebGL: the page simply stays as it was

  const css = document.createElement('style');
  css.textContent = `
    .hero-section { position: relative; isolation: isolate; }
    .aura-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1; pointer-events: none;
      opacity: 0; transition: opacity 1.2s ease-out; }
    .aura-canvas.on { opacity: 1; }
  `;
  document.head.append(css);
  host.prepend(cv);

  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `
    precision mediump float;
    uniform vec2 res; uniform float t;
    // The glow: a large circle whose rim is the crisp edge; light falls off softly inward from it.
    float lobe(vec2 p, vec2 c, float r, float soft, float cut) {
      float s = length(p - c) - r;              // < 0 inside the circle
      float inside = exp(s * soft);             // brightest at the rim, fading inward
      float edge = 1. - smoothstep(0., cut, s); // crisp cut on the outside
      return inside * edge;
    }
    void main() {
      vec2 uv = gl_FragCoord.xy / res;
      vec2 p = vec2(uv.x * res.x / res.y, uv.y);
      float a = res.x / res.y;
      // Gentle drift: warp space a little so the shape breathes and its edge bends.
      p += .045 * vec2(sin(p.y * 2.6 + t * .55), cos(p.x * 2.1 - t * .45));
      float g1 = lobe(p, vec2(a * .42 + .05 * sin(t * .3), 1.05 + .04 * cos(t * .27)), .62, 3.2, .018);
      float g2 = lobe(p, vec2(a * .30 + .06 * cos(t * .23), .30 + .05 * sin(t * .31)), .50, 3.5, .22);   // second lobe: no hard edge, just haze
      // Keep it to one region, top-centre to the right, fading out toward the edges.
      vec2 m = (p - vec2(a * .56, .72)) / vec2(a * .48, .5);
      float mask = exp(-dot(m, m) * 2.4);
      float i = clamp((g1 * .85 + g2 * .35) * mask, 0., 1.);
      vec3 deep = vec3(.42, .52, 1.);   // #6b85ff
      vec3 soft = vec3(.80, .84, 1.);   // #ccd6ff
      vec3 col = mix(soft, deep, smoothstep(.35, 1., i));
      float alpha = smoothstep(0., 1., i) * .7;
      gl_FragColor = vec4(col * alpha, alpha);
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
  const uRes = gl.getUniformLocation(prog, 'res'), uT = gl.getUniformLocation(prog, 't');

  // The glow is soft, so render at reduced resolution: cheaper, and looks identical.
  const SCALE = 0.5;
  const size = () => {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2) * SCALE;
    cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d));
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(uRes, cv.width, cv.height);
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0, visible = true, t0 = performance.now();
  const render = (now) => { gl.uniform1f(uT, (now - t0) / 1000 + 12); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const loop = (now) => { render(now); raf = requestAnimationFrame(loop); };
  const play = () => {
    cancelAnimationFrame(raf); raf = 0;
    if (reduce.matches) { render(performance.now()); return; } // still frame
    if (visible && !document.hidden) raf = requestAnimationFrame(loop);
  };
  size(); render(performance.now()); requestAnimationFrame(() => cv.classList.add('on'));
  new ResizeObserver(() => { size(); render(performance.now()); }).observe(cv);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; play(); }).observe(cv);
  document.addEventListener('visibilitychange', play);
  reduce.addEventListener('change', play);
  play();
})();
