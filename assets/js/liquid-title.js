/*
 * 首頁主標題：液態鉻金屬（Liquid Chrome）
 * ------------------------------------------------------------
 * - 原始 H1 文字保留在頁面上（SEO、讀屏、選取都不變），只是視覺上由 WebGL 畫布蓋過去。
 * - 作法：1) 用 DOM 量出每個字的實際位置，畫成遮罩；2) 在 CPU 把遮罩模糊成「膨脹的高度圖」，
 *   得到圓潤的金屬倒角；3) fragment shader 用高度圖算法線，加上緩慢流動的雜訊擾動法線，
 *   再拿反射向量去查一個程序產生的攝影棚環境（石墨暗部、銀白亮部、少量冰藍），
 *   所以反光會像水銀一樣在字內部不規則流動，文字外輪廓維持不變。
 * - 滑鼠移動會改變視角與光源；靜止時仍有緩慢流動。
 * - 不支援 WebGL → 靜態金屬漸層（.is-metal）；減少動態效果 → 只畫一張靜態；
 *   離開畫面或分頁隱藏 → 停止繪製。
 * - 概念參考 vercel-labs/vgpu「Chrome Logo」（MIT）：遮罩膨脹成厚板再反射環境光。
 *   這裡沒有複製其程式碼，也不需要 WebGPU 或任何套件。
 */
(function () {
  "use strict";

  var SPEED = 0.22;     // 流動速度（相當於 5/10）
  // r1／r2：倒角模糊半徑（字高的倍數，越小邊緣越細）；bump：倒角強度；flow：液態紋理強度；rim：邊緣亮邊
  var LOOKS = {
    silver:  { dark: [0.22, 0.24, 0.28], light: [0.95, 0.97, 1.0], blue: 0.22, con: 1.0, r1: 0.045, r2: 0.11, bump: 2.2, flow: 0.7, rim: 0.3 },
    clear:   { dark: [0.46, 0.49, 0.55], light: [0.97, 0.98, 1.0], blue: 0.18, con: 1.0, r1: 0.02,  r2: 0.05, bump: 1.5, flow: 0.5, rim: 0.3 },
    bright:  { dark: [0.60, 0.63, 0.68], light: [1.0, 1.0, 1.0],   blue: 0.12, con: 0.9, r1: 0.02,  r2: 0.05, bump: 1.3, flow: 0.45, rim: 0.2 },
    teal:    { dark: [0.30, 0.55, 0.57], light: [0.90, 1.0, 0.98],  band: [0.51, 0.85, 0.82], blue: 0.55, con: 1.0, r1: 0.02, r2: 0.05, bump: 1.5, flow: 0.5, rim: 0.3 },
    gold:    { dark: [0.50, 0.38, 0.20], light: [1.0, 0.93, 0.74],  band: [1.0, 0.80, 0.45],  blue: 0.4,  con: 1.0, r1: 0.02, r2: 0.05, bump: 1.5, flow: 0.5, rim: 0.3 },
    steel:   { dark: [0.34, 0.45, 0.62], light: [0.92, 0.97, 1.0],  band: [0.45, 0.72, 1.0],  blue: 0.6,  con: 1.0, r1: 0.02, r2: 0.05, bump: 1.5, flow: 0.5, rim: 0.3 },
    outline: { dark: [0.36, 0.39, 0.45], light: [0.95, 0.97, 1.0], blue: 0.2,  con: 1.0, r1: 0.028, r2: 0.07, bump: 1.8, flow: 0.6, rim: 0.7 }
  };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var VS = "attribute vec2 p;varying vec2 vUv;void main(){gl_Position=vec4(p,0.,1.);vUv=vec2(p.x*.5+.5,.5-p.y*.5);}";
  var FS = [
    "#ifdef GL_FRAGMENT_PRECISION_HIGH", "precision highp float;", "#else", "precision mediump float;", "#endif",
    "varying vec2 vUv;",
    "uniform sampler2D uTex;uniform vec2 uPx;uniform vec2 uSize;uniform float uT,uFlow,uBump,uBlue,uCon,uRim;uniform vec2 uM;uniform vec3 uDark,uLight,uBand;",
    "float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}",
    "float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);",
    " return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}",
    "float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}",
    "float hgt(vec2 uv){vec4 c=texture2D(uTex,uv);return (c.g*65280.+c.b*255.)/65535.;}",
    "void main(){",
    " vec4 m=texture2D(uTex,vUv);float a=m.r;",
    " if(a<.004){gl_FragColor=vec4(0.);return;}",
    " vec2 d=uPx*1.2;",
    " float hx=hgt(vUv+vec2(d.x,0.))-hgt(vUv-vec2(d.x,0.));",
    " float hy=hgt(vUv+vec2(0.,d.y))-hgt(vUv-vec2(0.,d.y));",
    " vec3 n=normalize(vec3(-hx*uBump,-hy*uBump,1.));",
    " vec2 p=vUv*uSize;float t=uT;",
    " vec2 fl=vec2(fbm(p*.7+vec2(t*.9,0.)),fbm(p*.7+vec2(4.7,t*.8+2.1)))-.5;",
    " n.xy+=fl*uFlow;n=normalize(n);",
    " vec2 tilt=(uM-.5)*.9;",
    " vec3 r=reflect(vec3(tilt,-1.),n);",
    " vec2 q=r.xy*2.0+p*.55+tilt*.6+fl*1.4;",
    " float s=fbm(q*1.2+vec2(t*.35,-t*.25));",
    " s+=.35*sin(q.x*2.2+q.y*1.4+t*.6+fbm(q*2.)*3.);",
    " float c=smoothstep(.1,.68,s);",
    " c=clamp((c-.5)*uCon+.5,0.,1.);",
    " vec3 col=mix(uDark,uLight,c);",
    " float band=smoothstep(.2,0.,abs(c-.5));",
    " col=mix(col,uBand,band*uBlue*.6);",
    " vec3 L=normalize(vec3(-.4+tilt.x*.8,-.6+tilt.y*.8,.7));",
    " col+=vec3(.9,.95,1.)*pow(max(dot(n,L),0.),48.)*.7;",
    " float edge=clamp(length(vec2(hx,hy))*uBump*.6,0.,1.);",
    " col+=uLight*.85*pow(edge,1.5)*uRim;",
    " col=max(col,uDark*.92);",
    " gl_FragColor=vec4(col*a,a);",
    "}"
  ].join("\n");

  function blur1d(src, dst, w, h, r, horiz) {
    var len = horiz ? w : h, lines = horiz ? h : w, stride = horiz ? 1 : w, ls = horiz ? w : 1, inv = 1 / (2 * r + 1);
    for (var l = 0; l < lines; l++) {
      var base = l * ls, acc = 0, i;
      for (i = -r; i <= r; i++) acc += src[base + Math.min(len - 1, Math.max(0, i)) * stride];
      for (i = 0; i < len; i++) {
        dst[base + i * stride] = acc * inv;
        acc += src[base + Math.min(len - 1, i + r + 1) * stride] - src[base + Math.max(0, i - r) * stride];
      }
    }
  }
  function blur(a, w, h, r) {            // 三次方框模糊 ≈ 高斯模糊
    var x = new Float32Array(a), y = new Float32Array(a.length);
    for (var k = 0; k < 3; k++) { blur1d(x, y, w, h, r, true); blur1d(y, x, w, h, r, false); }
    return x;
  }

  function Liquid(el) {
    var look = LOOKS[el.getAttribute("data-look")] || LOOKS.teal;   // 預設：蒂芬妮藍鉻（和網站主色一致）
    var cv = document.createElement("canvas"), gl, prog, tex, U = {};
    var tw = 0, th = 0, bw = 1, bh = 1, em = 64;
    var t = 7.3, mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5, last = 0, raf = 0, visible = true, ok = false, built = false;

    cv.className = "liquid-canvas"; cv.setAttribute("aria-hidden", "true");
    gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }) ||
         cv.getContext("experimental-webgl", { alpha: true, premultipliedAlpha: true });
    if (!gl) { el.classList.add("is-metal"); return; }

    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
    var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS);
    if (!v || !f) { el.classList.add("is-metal"); return; }
    prog = gl.createProgram(); gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { el.classList.add("is-metal"); return; }
    gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ["uTex", "uPx", "uSize", "uT", "uFlow", "uBump", "uBlue", "uCon", "uRim", "uM", "uDark", "uLight", "uBand"].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    tex = gl.createTexture();
    ok = true;

    cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); stop(); ok = false; el.classList.remove("is-liquid"); el.classList.add("is-metal"); });

    function build() { doBuild(); mo.takeRecords(); }   // 丟掉自己（量測元素、畫布）造成的變動，避免無限重建
    function doBuild() {
      var text = el.firstChild;
      if (!ok || !text || text.nodeType !== 3 || !text.nodeValue.trim()) return;
      var cs = getComputedStyle(el), dpr = Math.min(window.devicePixelRatio || 1, 2);
      em = parseFloat(cs.fontSize) || 64;
      var lh = parseFloat(cs.lineHeight) || em * 1.2;
      var er = el.getBoundingClientRect(), s = text.nodeValue, rng = document.createRange(), chars = [], i;
      var probe = document.createElement("span");
      probe.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
      el.insertBefore(probe, text);
      var base0 = probe.getBoundingClientRect().bottom - er.top;
      el.removeChild(probe);
      var c0 = null, minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
      for (i = 0; i < s.length; i++) {
        if (s[i] === " " || s[i] === "\n") continue;
        rng.setStart(text, i); rng.setEnd(text, i + 1);
        var rc = rng.getClientRects()[0]; if (!rc || !rc.width) continue;
        var cy = (rc.top + rc.bottom) / 2 - er.top; if (c0 === null) c0 = cy;
        chars.push({ ch: s[i], x: rc.left - er.left, line: Math.round((cy - c0) / lh) });
        minx = Math.min(minx, rc.left - er.left); maxx = Math.max(maxx, rc.right - er.left);
        miny = Math.min(miny, rc.top - er.top); maxy = Math.max(maxy, rc.bottom - er.top);
      }
      if (!chars.length) return;
      var pad = Math.ceil(em * 0.14);
      bw = Math.ceil(maxx - minx + pad * 2); bh = Math.ceil(maxy - miny + pad * 2);
      var ox = minx - pad, oy = miny - pad;
      tw = Math.round(bw * dpr); th = Math.round(bh * dpr);
      var m = document.createElement("canvas"); m.width = tw; m.height = th;
      var cx = m.getContext("2d"); cx.scale(dpr, dpr);
      cx.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
      cx.textBaseline = "alphabetic"; cx.fillStyle = "#fff";
      chars.forEach(function (c) { cx.fillText(c.ch, c.x - ox, base0 + c.line * lh - oy); });
      var px = cx.getImageData(0, 0, tw, th).data, n = tw * th, a = new Float32Array(n);
      for (i = 0; i < n; i++) a[i] = px[i * 4 + 3] / 255;
      var r1 = Math.max(1, Math.round(em * look.r1 * dpr)), r2 = Math.max(2, Math.round(em * look.r2 * dpr));
      var b1 = blur(a, tw, th, r1), b2 = blur(a, tw, th, r2), out = new Uint8Array(n * 4);
      for (i = 0; i < n; i++) {
        var hv = Math.round((0.55 * b1[i] + 0.45 * b2[i]) * 65535);
        out[i * 4] = Math.round(a[i] * 255); out[i * 4 + 1] = hv >> 8; out[i * 4 + 2] = hv & 255; out[i * 4 + 3] = 255;
      }
      cv.width = tw; cv.height = th;
      cv.style.cssText = "left:" + ox + "px;top:" + oy + "px;width:" + bw + "px;height:" + bh + "px";
      if (!cv.parentNode) el.appendChild(cv);
      gl.viewport(0, 0, tw, th);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, out);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(U.uTex, 0); gl.uniform2f(U.uPx, 1 / tw, 1 / th); gl.uniform2f(U.uSize, bw / em, bh / em);
      gl.uniform1f(U.uFlow, look.flow); gl.uniform1f(U.uBump, look.bump); gl.uniform1f(U.uRim, look.rim); gl.uniform1f(U.uBlue, look.blue); gl.uniform1f(U.uCon, look.con);
      gl.uniform3fv(U.uDark, look.dark); gl.uniform3fv(U.uLight, look.light); gl.uniform3fv(U.uBand, look.band || [0.45, 0.72, 1.0]);
      el.classList.remove("is-metal"); el.classList.add("is-liquid");
      built = true; draw(0); sync();
    }

    function draw(now) {
      if (!built) return;
      var dt = last ? Math.min(now - last, 50) : 16; last = now;
      if (!reduce.matches) { t += dt * 0.001 * SPEED; mx += (tx - mx) * 0.06; my += (ty - my) * 0.06; }
      gl.uniform1f(U.uT, t); gl.uniform2f(U.uM, mx, my);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    function frame(now) { raf = 0; if (!running()) return; draw(now); raf = requestAnimationFrame(frame); }
    function running() { return ok && built && visible && !document.hidden && !reduce.matches; }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; }
    function sync() { if (running()) { if (!raf) raf = requestAnimationFrame(frame); } else stop(); }

    document.addEventListener("pointermove", function (e) { tx = e.clientX / window.innerWidth; ty = e.clientY / window.innerHeight; }, { passive: true });
    document.addEventListener("visibilitychange", sync);
    if (reduce.addEventListener) reduce.addEventListener("change", function () { draw(performance.now()); sync(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; sync(); }).observe(el);
    var timer = 0;
    function rebuild() { clearTimeout(timer); timer = setTimeout(function () { built = false; build(); }, 120); }
    if ("ResizeObserver" in window) new ResizeObserver(rebuild).observe(el); else addEventListener("resize", rebuild);
    var mo = new MutationObserver(function (ms) { if (ms.some(function (m) { return m.target === el && m.type !== "attributes"; })) rebuild(); });
    mo.observe(el, { childList: true, characterData: true, subtree: false });
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { requestAnimationFrame(build); });
  }

  var els = document.querySelectorAll(".hero__title, [data-liquid]");
  for (var k = 0; k < els.length; k++) Liquid(els[k]);
})();
