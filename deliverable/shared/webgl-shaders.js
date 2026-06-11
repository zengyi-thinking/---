/* ============================================================
   v12 WebGL fragment shader — LIGHT-THEME 万镜 mandala
   极坐标 8 段 kaleidoscope · scroll-driven fold · mouse drift
   — adapted from Fable v11 + tuned for cream background
   ============================================================ */

(function () {
  "use strict";

  const VERT_SRC = `
    attribute vec2 p;
    void main(){
      gl_Position = vec4(p, 0., 1.);
    }
  `;

  // 万镜 mandala on light cream background.
  // fold = 1 at HERO (mandala 8-fold), 0 past 2-3 (free amber flow).
  // jade signal rises toward final screen.
  const AMBER_GRADIENT_FRAG = `
    precision mediump float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform float uScroll;   // 0..1 across the 5-screen deck
    uniform vec2 uMouse;

    // amber ramp
    const vec3 A0 = vec3(0.980, 0.953, 0.906); // FAF3E7 cream
    const vec3 A1 = vec3(0.922, 0.824, 0.643); // EBD2A4 pale
    const vec3 A2 = vec3(0.831, 0.647, 0.455); // D4A574 mid
    const vec3 A3 = vec3(0.722, 0.522, 0.306); // B8854E deep
    const vec3 A4 = vec3(0.420, 0.271, 0.125); // 6B4520 umber
    const vec3 INK = vec3(0.070, 0.043, 0.016); // burnt umber
    const vec3 JADE = vec3(0.184, 0.541, 0.388); // 2F8A63

    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      vec2 u = f*f*(3.-2.*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), u.x),
                 mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
    }
    float fbm(vec2 p){
      float v=0., a=.55;
      mat2 r = mat2(0.8,-0.6, 0.6,0.8);
      for(int i=0;i<5;i++){ v += a*noise(p); p = r*p*2.03 + 11.7; a*=.5; }
      return v;
    }

    void main(){
      vec2 uv = (gl_FragCoord.xy - .5*uRes) / min(uRes.x, uRes.y);
      float t = uTime * 0.05;

      // 万镜 fold: 8-segment polar kaleidoscope, strongest on hero
      float fold = smoothstep(1.0, 0.0, uScroll * 2.2);
      float segs = 8.0;
      float ang = atan(uv.y, uv.x);
      float rad = length(uv);
      float k = 3.14159265 * 2.0 / segs;
      float angF = abs(mod(ang, k) - k * 0.5);
      vec2 kuv = vec2(cos(angF), sin(angF)) * rad;
      vec2 q = mix(uv, kuv, fold * 0.85);

      // gentle mouse drift
      q += (uMouse - 0.5) * 0.12;

      // domain-warped fluid
      vec2 w1 = vec2(fbm(q*2.1 + t), fbm(q*2.1 - t*1.3 + 5.2));
      vec2 w2 = vec2(fbm(q*3.4 + 4.0*w1 + t*0.7), fbm(q*3.4 + 4.0*w1 - t*0.5 + 2.7));
      float f = fbm(q*2.6 + 3.5*w2 - t*0.4);

      // LIGHT theme base: cream + amber currents
      // start at warm cream, layer in amber, keep thin for legibility
      vec3 col = A0;
      col = mix(col, A1, smoothstep(0.25, 0.60, f) * 0.70);
      col = mix(col, A2, smoothstep(0.45, 0.80, f) * 0.62);
      col = mix(col, A3, smoothstep(0.65, 0.95, f) * 0.45);
      col = mix(col, A4, smoothstep(0.85, 1.05, f) * 0.22);

      // mandala ring glow on hero
      float ring = exp(-abs(rad - 0.42) * 9.0) * fold * 0.30;
      col += A2 * ring * (0.6 + 0.4 * sin(t * 6.0));

      // jade signal: rises toward the final screen
      float jadeMix = smoothstep(0.78, 1.0, uScroll) * smoothstep(0.55, 0.9, f) * 0.22;
      col = mix(col, JADE, jadeMix);

      // very gentle vignette for depth
      col *= 1.0 - rad * 0.18;

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function mk(gl, type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn("Shader compile error:", gl.getShaderInfoLog(s));
    }
    return s;
  }

  function makeRunner(canvas, fragSrc, opts) {
    opts = opts || {};
    if (!canvas) return null;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) {
      const ctx2d = canvas.getContext("2d");
      if (ctx2d) { ctx2d.fillStyle = opts.fallback || "#FAF3E7"; ctx2d.fillRect(0, 0, canvas.width, canvas.height); }
      return null;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, mk(gl, gl.VERTEX_SHADER, VERT_SRC));
    gl.attachShader(prog, mk(gl, gl.FRAGMENT_SHADER, fragSrc));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uScroll = gl.getUniformLocation(prog, "uScroll");
    const uMouse = gl.getUniformLocation(prog, "uMouse");

    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    const QUALITY = 0.66;

    function resize() {
      canvas.width = (canvas.clientWidth || window.innerWidth) * DPR * QUALITY;
      canvas.height = (canvas.clientHeight || window.innerHeight) * DPR * QUALITY;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    }
    resize();
    window.addEventListener("resize", resize);

    // Smooth eased scroll → shader uniform
    let scrollN = 0, targetN = 0;
    const deck = document.querySelector(".showcase") || window;
    const updateScroll = () => {
      if (deck === window) {
        targetN = window.scrollY / Math.max(1, (document.documentElement.scrollHeight - window.innerHeight));
      } else {
        targetN = deck.scrollTop / Math.max(1, (deck.scrollHeight - deck.clientHeight));
      }
    };
    deck.addEventListener && deck.addEventListener("scroll", updateScroll, { passive: true });
    if (deck === window) window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    // mouse drift
    let mx = 0.5, my = 0.5, tmx = 0.5, tmy = 0.5;
    window.addEventListener("pointermove", (e) => {
      tmx = e.clientX / window.innerWidth;
      tmy = 1 - e.clientY / window.innerHeight;
    }, { passive: true });

    const t0 = performance.now();
    function frame(now) {
      const t = (now - t0) / 1000;
      scrollN += (targetN - scrollN) * 0.06;
      mx += (tmx - mx) * 0.04;
      my += (tmy - my) * 0.04;
      gl.uniform1f(uTime, t);
      gl.uniform1f(uScroll, scrollN);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    return { stop: () => {}, start: () => {} };
  }

  window.QwenShaders = {
    amberGradient: function (canvas, opts) {
      return makeRunner(canvas, AMBER_GRADIENT_FRAG, Object.assign({ fallback: "#FAF3E7" }, opts));
    },
  };
})();
