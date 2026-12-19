// Decorative blue "smoke" behind the page: a small WebGL fluid simulation that only reacts to the mouse.
// Ported from the approved design reference (docs/design-reference/Main.dc.html). How it works and how
// to switch it off: README.md, "Smoke effect".
//
// - main.js adds this file only after the page has loaded, and only for mouse users without "reduce motion".
// - Nothing happens until the page has loaded AND the mouse has moved: no WebGL work for anyone else.
// - Off on touch / coarse pointers, prefers-reduced-motion, and browsers without half-float render targets.
// - The animation loop stops completely once the smoke has faded, and while the tab is hidden.
// - Any error switches the effect off quietly. It never logs and never throws.
(() => {
  'use strict';

  /* ---------- Tuning: edit these values, then reload the page ---------- */
  const SMOKE = {
    color: '#3B8CFF',          // the only hue (the reference default). Each puff varies in brightness only.
    intensity: 1,              // how much smoke one mouse move adds (the reference "smokeIntensity")
    jitter: 0.3,               // brightness variation per puff: 0.3 means 70 % to 130 %
    peakAlpha: 0.25,           // hard opacity cap at the densest point; keeps all text WCAG AA. Do not raise.
    radiusPx: 64,              // puff radius in CSS pixels
    curl: 22,                  // swirl strength
    pressure: 0.8,
    pressureIterations: 20,
    velocityDissipation: 0.25, // how fast the motion calms down
    dyeDissipation: 1.4,       // how fast the smoke fades (higher = faster; reference 1.15)
    simResolution: 128,        // velocity grid (short side, in cells)
    dyeResolution: 640,        // smoke texture (short side, in texels)
    maxDpr: 1.5,               // device-pixel-ratio cap for the canvas
    maxTexture: 4096,          // canvas and texture size cap, in pixels
    idleStopMs: 4000,          // stop the loop this long after the last mouse move
  };
  /* ---------------------------------------------------------------------- */

  const canvas = document.getElementById('smoke-canvas');
  const mq = (query) => window.matchMedia && window.matchMedia(query);
  const reducedMotion = mq('(prefers-reduced-motion: reduce)');
  const noHover = mq('(hover: none)');
  const coarse = mq('(pointer: coarse)');
  if (!canvas || !window.matchMedia || !window.WebGLRenderingContext) return;
  if (reducedMotion.matches || noHover.matches || coarse.matches) return;

  const hexToRgb = (hex) => {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex));
    const n = parseInt(m ? m[1] : '3B8CFF', 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  };

  let sim = null;          // the WebGL simulation, created on the first mouse move
  let off = false;         // permanently disabled for this page view
  let initPending = false;
  let raf = 0;
  let lastFrame = 0;
  let lastMove = -Infinity;
  let needsResize = false;
  let contextLost = false;
  let prev = null;         // previous pointer position, normalized 0..1 (y up)
  const queue = [];

  /* ---------- WebGL simulation ---------- */
  function createSim() {
    const attrs = {
      alpha: true, depth: false, stencil: false, antialias: false,
      premultipliedAlpha: true, preserveDrawingBuffer: false,
      powerPreference: 'low-power', failIfMajorPerformanceCaveat: true,
    };
    let gl = canvas.getContext('webgl2', attrs);
    const isGL2 = !!gl;
    if (!gl) gl = canvas.getContext('webgl', attrs);
    if (!gl || gl.isContextLost()) return null;

    let internal, type, filter;
    if (isGL2) {
      if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;
      internal = gl.RGBA16F;
      type = gl.HALF_FLOAT;
      filter = gl.LINEAR;
    } else {
      const hf = gl.getExtension('OES_texture_half_float');
      if (!hf) return null;
      gl.getExtension('EXT_color_buffer_half_float');
      internal = gl.RGBA;
      type = hf.HALF_FLOAT_OES;
      filter = gl.getExtension('OES_texture_half_float_linear') ? gl.LINEAR : gl.NEAREST;
    }
    const maxTex = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), SMOKE.maxTexture);

    const VS = 'precision highp float; attribute vec2 aPosition; uniform vec2 texelSize;' +
      'varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;' +
      'void main(){ vUv = aPosition * 0.5 + 0.5; vL = vUv - vec2(texelSize.x, 0.0); vR = vUv + vec2(texelSize.x, 0.0);' +
      'vT = vUv + vec2(0.0, texelSize.y); vB = vUv - vec2(0.0, texelSize.y); gl_Position = vec4(aPosition, 0.0, 1.0); }';
    const H = 'precision highp float; precision highp sampler2D;' +
      'varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;\n';
    const FS = {
      clear: H + 'uniform sampler2D uTexture; uniform float value; void main(){ gl_FragColor = value * texture2D(uTexture, vUv); }',
      splat: H + 'uniform sampler2D uTarget; uniform float aspectRatio; uniform vec3 color; uniform vec2 point; uniform float radius;' +
        'void main(){ vec2 p = vUv - point; p.x *= aspectRatio; vec3 s = exp(-dot(p, p) / radius) * color;' +
        'gl_FragColor = vec4(texture2D(uTarget, vUv).xyz + s, 1.0); }',
      advect: H + 'uniform sampler2D uVelocity; uniform sampler2D uSource; uniform vec2 texelSize; uniform float dt; uniform float dissipation;' +
        'void main(){ vec2 c = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize; gl_FragColor = texture2D(uSource, c) / (1.0 + dissipation * dt); }',
      divergence: H + 'uniform sampler2D uVelocity;' +
        'void main(){ float L = texture2D(uVelocity, vL).x; float R = texture2D(uVelocity, vR).x; float T = texture2D(uVelocity, vT).y;' +
        'float B = texture2D(uVelocity, vB).y; vec2 C = texture2D(uVelocity, vUv).xy;' +
        'if (vL.x < 0.0) L = -C.x; if (vR.x > 1.0) R = -C.x; if (vT.y > 1.0) T = -C.y; if (vB.y < 0.0) B = -C.y;' +
        'gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0); }',
      curl: H + 'uniform sampler2D uVelocity;' +
        'void main(){ float L = texture2D(uVelocity, vL).y; float R = texture2D(uVelocity, vR).y; float T = texture2D(uVelocity, vT).x;' +
        'float B = texture2D(uVelocity, vB).x; gl_FragColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0); }',
      vorticity: H + 'uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;' +
        'void main(){ float L = texture2D(uCurl, vL).x; float R = texture2D(uCurl, vR).x; float T = texture2D(uCurl, vT).x;' +
        'float B = texture2D(uCurl, vB).x; float C = texture2D(uCurl, vUv).x;' +
        'vec2 f = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L)); f /= length(f) + 0.0001; f *= curl * C; f.y *= -1.0;' +
        'vec2 v = clamp(texture2D(uVelocity, vUv).xy + f * dt, -1000.0, 1000.0); gl_FragColor = vec4(v, 0.0, 1.0); }',
      pressure: H + 'uniform sampler2D uPressure; uniform sampler2D uDivergence;' +
        'void main(){ float L = texture2D(uPressure, vL).x; float R = texture2D(uPressure, vR).x; float T = texture2D(uPressure, vT).x;' +
        'float B = texture2D(uPressure, vB).x; float d = texture2D(uDivergence, vUv).x; gl_FragColor = vec4((L + R + B + T - d) * 0.25, 0.0, 0.0, 1.0); }',
      gradient: H + 'uniform sampler2D uPressure; uniform sampler2D uVelocity;' +
        'void main(){ float L = texture2D(uPressure, vL).x; float R = texture2D(uPressure, vR).x; float T = texture2D(uPressure, vT).x;' +
        'float B = texture2D(uPressure, vB).x; gl_FragColor = vec4(texture2D(uVelocity, vUv).xy - vec2(R - L, T - B), 0.0, 1.0); }',
      // The smoke is one density value (red channel). It is drawn in a single colour, and its opacity
      // can never exceed peakAlpha, so no frame can push text contrast below the measured worst case.
      display: H + 'uniform sampler2D uTexture; uniform vec3 color; uniform float peakAlpha;' +
        'void main(){ float a = peakAlpha * clamp(texture2D(uTexture, vUv).r, 0.0, 1.0); gl_FragColor = vec4(color * a, a); }',
    };

    const shaders = [];
    const compile = (kind, src) => {
      const sh = gl.createShader(kind);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error('shader');
      shaders.push(sh);
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, VS);
    const P = {};
    Object.keys(FS).forEach((key) => {
      const p = gl.createProgram();
      gl.attachShader(p, vs);
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, FS[key]));
      gl.bindAttribLocation(p, 0, 'aPosition');
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('program');
      const u = {};
      const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const name = gl.getActiveUniform(p, i).name;
        u[name] = gl.getUniformLocation(p, name);
      }
      P[key] = { u, use: () => gl.useProgram(p) };
    });

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    const blit = (target) => {
      if (target) {
        gl.viewport(0, 0, target.w, target.h);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      } else {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };

    const clearTarget = (fb, w, h) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    };

    const makeFbo = (w, h) => {
      gl.activeTexture(gl.TEXTURE0);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, gl.RGBA, type, null);
      const fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        gl.deleteFramebuffer(fb);
        gl.deleteTexture(tex);
        throw new Error('fbo');
      }
      clearTarget(fb, w, h);
      return {
        fbo: fb, w, h,
        attach: (id) => { gl.activeTexture(gl.TEXTURE0 + id); gl.bindTexture(gl.TEXTURE_2D, tex); return id; },
        clear: () => clearTarget(fb, w, h),
        dispose: () => { gl.deleteFramebuffer(fb); gl.deleteTexture(tex); },
      };
    };
    const makeDouble = (w, h) => {
      let a = makeFbo(w, h);
      let b = makeFbo(w, h);
      return {
        w, h,
        read: () => a,
        write: () => b,
        swap: () => { const t = a; a = b; b = t; },
        clear: () => { a.clear(); b.clear(); },
        dispose: () => { a.dispose(); b.dispose(); },
      };
    };

    const gridSize = (res) => {
      let aspect = gl.drawingBufferWidth / gl.drawingBufferHeight;
      const tall = aspect < 1;
      if (tall) aspect = 1 / aspect;
      const long = Math.min(Math.round(res * aspect), maxTex);
      return tall ? { w: res, h: long } : { w: long, h: res };
    };

    const sizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, SMOKE.maxDpr);
      let w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      let h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      const scale = Math.min(1, maxTex / Math.max(w, h));
      w = Math.max(1, Math.floor(w * scale));
      h = Math.max(1, Math.floor(h * scale));
      if (canvas.width === w && canvas.height === h) return false;
      canvas.width = w;
      canvas.height = h;
      return true;
    };

    let velocity, pressure, divergence, curlT, dye;
    const targets = () => [velocity, pressure, divergence, curlT, dye].filter(Boolean);
    const allocate = () => {
      targets().forEach((t) => t.dispose()); // free the old textures before making new ones
      const s = gridSize(SMOKE.simResolution);
      const d = gridSize(SMOKE.dyeResolution);
      velocity = makeDouble(s.w, s.h);
      pressure = makeDouble(s.w, s.h);
      divergence = makeFbo(s.w, s.h);
      curlT = makeFbo(s.w, s.h);
      dye = makeDouble(d.w, d.h);
    };

    const color = hexToRgb(SMOKE.color);

    const api = {
      resize: () => { if (sizeCanvas()) allocate(); },

      splat: (x, y, dx, dy, amount) => {
        const rad = Math.pow(SMOKE.radiusPx / Math.max(canvas.clientHeight, 1), 2);
        P.splat.use();
        gl.uniform1f(P.splat.u.aspectRatio, canvas.width / canvas.height);
        gl.uniform2f(P.splat.u.point, x, y);
        gl.uniform1f(P.splat.u.radius, rad);
        gl.uniform1i(P.splat.u.uTarget, velocity.read().attach(0));
        gl.uniform3f(P.splat.u.color, dx * velocity.w * 30, dy * velocity.h * 30, 0);
        blit(velocity.write());
        velocity.swap();
        gl.uniform1i(P.splat.u.uTarget, dye.read().attach(0));
        gl.uniform3f(P.splat.u.color, amount, 0, 0);
        blit(dye.write());
        dye.swap();
      },

      step: (dt) => {
        gl.disable(gl.BLEND);
        const tx = 1 / velocity.w;
        const ty = 1 / velocity.h;

        P.curl.use();
        gl.uniform2f(P.curl.u.texelSize, tx, ty);
        gl.uniform1i(P.curl.u.uVelocity, velocity.read().attach(0));
        blit(curlT);

        P.vorticity.use();
        gl.uniform2f(P.vorticity.u.texelSize, tx, ty);
        gl.uniform1i(P.vorticity.u.uVelocity, velocity.read().attach(0));
        gl.uniform1i(P.vorticity.u.uCurl, curlT.attach(1));
        gl.uniform1f(P.vorticity.u.curl, SMOKE.curl);
        gl.uniform1f(P.vorticity.u.dt, dt);
        blit(velocity.write());
        velocity.swap();

        P.divergence.use();
        gl.uniform2f(P.divergence.u.texelSize, tx, ty);
        gl.uniform1i(P.divergence.u.uVelocity, velocity.read().attach(0));
        blit(divergence);

        P.clear.use();
        gl.uniform1i(P.clear.u.uTexture, pressure.read().attach(0));
        gl.uniform1f(P.clear.u.value, SMOKE.pressure);
        blit(pressure.write());
        pressure.swap();

        P.pressure.use();
        gl.uniform2f(P.pressure.u.texelSize, tx, ty);
        gl.uniform1i(P.pressure.u.uDivergence, divergence.attach(0));
        for (let i = 0; i < SMOKE.pressureIterations; i++) {
          gl.uniform1i(P.pressure.u.uPressure, pressure.read().attach(1));
          blit(pressure.write());
          pressure.swap();
        }

        P.gradient.use();
        gl.uniform2f(P.gradient.u.texelSize, tx, ty);
        gl.uniform1i(P.gradient.u.uPressure, pressure.read().attach(0));
        gl.uniform1i(P.gradient.u.uVelocity, velocity.read().attach(1));
        blit(velocity.write());
        velocity.swap();

        P.advect.use();
        gl.uniform2f(P.advect.u.texelSize, tx, ty);
        gl.uniform1f(P.advect.u.dt, dt);
        const vId = velocity.read().attach(0);
        gl.uniform1i(P.advect.u.uVelocity, vId);
        gl.uniform1i(P.advect.u.uSource, vId);
        gl.uniform1f(P.advect.u.dissipation, SMOKE.velocityDissipation);
        blit(velocity.write());
        velocity.swap();

        gl.uniform1i(P.advect.u.uVelocity, velocity.read().attach(0));
        gl.uniform1i(P.advect.u.uSource, dye.read().attach(1));
        gl.uniform1f(P.advect.u.dissipation, SMOKE.dyeDissipation);
        blit(dye.write());
        dye.swap();
      },

      render: () => {
        clearTarget(null, gl.drawingBufferWidth, gl.drawingBufferHeight);
        P.display.use();
        gl.uniform1i(P.display.u.uTexture, dye.read().attach(0));
        gl.uniform3f(P.display.u.color, color[0], color[1], color[2]);
        gl.uniform1f(P.display.u.peakAlpha, SMOKE.peakAlpha);
        blit(null);
      },

      // Empty canvas and empty simulation: used when the loop stops, so no faint frame is left behind.
      clear: () => {
        targets().forEach((t) => t.clear());
        clearTarget(null, gl.drawingBufferWidth, gl.drawingBufferHeight);
      },
    };

    sizeCanvas();
    allocate();
    return api;
  }

  /* ---------- Loop ---------- */
  const stopLoop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  const startLoop = () => {
    if (raf || !sim || off || document.hidden) return;
    lastFrame = performance.now();
    raf = requestAnimationFrame(frame);
  };

  function frame(now) {
    raf = 0;
    if (!sim) return;
    try {
      const dt = Math.min(Math.max((now - lastFrame) / 1000, 0), 1 / 60) || 1 / 60;
      lastFrame = now;
      if (needsResize) {
        needsResize = false;
        sim.resize();
      }
      const moves = queue.splice(0).slice(-16);
      for (let i = 0; i < moves.length; i++) {
        const m = moves[i];
        const amount = SMOKE.intensity * 0.2 * (1 - SMOKE.jitter + Math.random() * 2 * SMOKE.jitter);
        sim.splat(m[0], m[1], m[2], m[3], amount);
      }
      sim.step(dt);
      sim.render();
      if (performance.now() - lastMove > SMOKE.idleStopMs) {
        sim.clear(); // faded out: leave a clean canvas and stop for real
        return;
      }
      raf = requestAnimationFrame(frame);
    } catch (err) {
      disable();
    }
  }

  /* ---------- Setup and teardown ---------- */
  function disable() {
    off = true;
    stopLoop();
    sim = null;
    queue.length = 0;
    window.removeEventListener('pointermove', onMove);
  }

  function init() {
    initPending = false;
    if (off || sim) return;
    try {
      sim = createSim();
    } catch (err) {
      sim = null;
    }
    if (!sim) {
      disable();
      return;
    }
    if (queue.length) startLoop();
  }

  function onMove(event) {
    if (off || contextLost || event.pointerType === 'touch') return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const x = event.clientX / w;
    const y = 1 - event.clientY / h;
    if (x < 0 || x > 1 || y < 0 || y > 1) {
      prev = null;
      return;
    }
    if (prev && (x !== prev.x || y !== prev.y)) {
      queue.push([x, y, x - prev.x, y - prev.y]);
      if (queue.length > 64) queue.splice(0, queue.length - 64);
    }
    prev = { x, y };
    lastMove = performance.now();

    if (sim) {
      startLoop();
    } else if (!initPending) {
      // First move: build the simulation when the browser is idle, so it never delays this event.
      initPending = true;
      if (window.requestIdleCallback) window.requestIdleCallback(init, { timeout: 300 });
      else setTimeout(init, 50);
    }
  }

  function arm() {
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { prev = null; });
    window.addEventListener('blur', () => { prev = null; });
    window.addEventListener('resize', () => { needsResize = true; });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopLoop();
        return;
      }
      if (!sim) return;
      if (performance.now() - lastMove <= SMOKE.idleStopMs) {
        startLoop();
      } else {
        try { sim.clear(); } catch (err) { disable(); }
      }
    });

    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault(); // allows the browser to restore the context
      contextLost = true;
      stopLoop();
      sim = null;
      queue.length = 0;
    });
    canvas.addEventListener('webglcontextrestored', () => {
      contextLost = false;
      sim = null; // rebuilt from scratch on the next mouse move
    });

    // The visitor turns on "reduce motion" or switches to touch: stop and clear for good.
    const turnOff = (event) => {
      if (!event.matches) return;
      try { if (sim) sim.clear(); } catch (err) { /* context may be gone; nothing to clean */ }
      disable();
    };
    [reducedMotion, noHover, coarse].forEach((q) => {
      if (q.addEventListener) q.addEventListener('change', turnOff);
    });
  }

  if (document.readyState === 'complete') arm();
  else window.addEventListener('load', arm, { once: true });
})();
