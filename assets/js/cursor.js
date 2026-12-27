/*
 * 自訂滑鼠指標：雙尖水晶＋魔法火花
 * ------------------------------------------------------------
 * - 指標是一顆細長的雙尖水晶，長的尖端朝左上，「尖端就是點擊位置」，手感跟一般箭頭一樣。
 * - 內部是純色填滿，只有外圍有光暈（光不會影響寶石內部的顏色）。
 * - 滑鼠移動時，從尖端撒出魔法火花（星形的小亮點，慢慢飄落、淡出）。
 * - 移到可點擊的東西上：水晶放大、光變亮，尖端出現閃光。按下滑鼠：水晶縮一下。
 * - 只在「有滑鼠」的裝置啟用；手機、平板、開啟「減少動態效果」時維持系統預設指標。
 * - 打字欄位（input／textarea）保留系統的文字游標。
 * - 作品詳情視窗（dialog）在最上層，所以指標畫布用 popover 放到最上層，才不會被蓋住。
 * 調整顏色、大小、發光、火花請改下方 CONFIG。
 */
(function () {
  "use strict";

  var CONFIG = {
    color: "#22e0ff",         // 寶石顏色（青色）
    glow: 18,                 // 外圍光暈強度，0 = 不發光
    glowColor: "",            // 光暈顏色；空白 = 跟寶石同色，也可填 "#ffffff"
    facet: 5,                 // 切面明暗，0 = 完全平面，10 = 最立體
    size: 11,                 // 大小（10 = 約 40px 長）
    hoverGrow: 0.25,          // 碰到可點擊物件時放大多少（0.25 = 25%）
    hoverGlow: 0.5,           // 碰到可點擊物件時光暈增加多少
    sparks: true,             // 滑鼠移動時是否撒魔法火花
    sparkPerMove: 2,          // 每次移動撒幾顆
    sparkMax: 90,             // 同時最多幾顆
    sparkMs: 650,             // 火花停留多久（毫秒）
    sparkWhite: 0.3,          // 白色火花比例
    clickable: ".btn, .feature, .feature__media, .feature__info, .cap-btn, .evidence, .chip, .card, .pick," +
               " .modal__close, .preview__frame-img, a[href], button, summary, label, [role='button']",
    typing: "input:not([type='range']):not([type='checkbox']):not([type='radio']):not([type='button']), textarea, [contenteditable='true']"
  };

  // 水晶形狀（以尖端為原點，身體往下延伸；hw 半寬、ty 前尖長度、by 身體結束、bk 後尖長度）
  var P = { hw: 4.2, ty: 16, by: 35, bk: 7 };
  var OUT = "rgba(3, 8, 14, .88)";

  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!fine.matches || reduce.matches) return;

  var root = document.documentElement;
  var cv = document.createElement("canvas");
  cv.id = "cursorfx";
  cv.setAttribute("aria-hidden", "true");
  var usePopover = typeof cv.showPopover === "function";
  if (usePopover) cv.setAttribute("popover", "manual");
  document.body.appendChild(cv);
  var ctx = cv.getContext("2d");
  if (!ctx) { cv.remove(); return; }

  var dpr = 1, W = 0, H = 0;
  function fit() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  fit();
  window.addEventListener("resize", fit);

  // 作品詳情視窗開啟時，把指標畫布重新放到最上層
  function toTop() {
    if (!usePopover) return;
    try { cv.hidePopover(); } catch (e) {}
    try { cv.showPopover(); } catch (e) {}
  }
  toTop();
  ["modal", "lightbox"].forEach(function (id) {
    var dlg = document.getElementById(id);
    if (dlg && window.MutationObserver) {
      new MutationObserver(function () { toTop(); }).observe(dlg, { attributes: true, attributeFilter: ["open"] });
    }
  });

  var mx = 0, my = 0, inside = false, hov = 0, hovTarget = 0, pressed = 0, pressTarget = 0;
  var typing = false, parts = [], running = false, last = 0;

  function onMove(e) {
    if (e.pointerType && e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
    if (!inside) { inside = true; parts.length = 0; root.classList.add("cursor-on"); }
    var t = e.target && e.target.closest ? e.target : null;
    typing = !!(t && t.closest(CONFIG.typing));
    root.classList.toggle("cursor-typing", typing);
    hovTarget = (!typing && t && t.closest(CONFIG.clickable)) ? 1 : 0;
    if (CONFIG.sparks && !typing) {
      var now = performance.now();
      for (var i = 0; i < CONFIG.sparkPerMove && parts.length < CONFIG.sparkMax; i++) {
        parts.push({
          x: mx + (Math.random() - 0.5) * 4, y: my + (Math.random() - 0.5) * 4,
          vx: (Math.random() - 0.5) * 0.7, vy: 0.15 + Math.random() * 0.5,
          t: now, s: 2 + Math.random() * 3.2, w: Math.random() < CONFIG.sparkWhite
        });
      }
    }
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
  }
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", function (e) {
    if (e.pointerType && e.pointerType !== "mouse") return;
    pressTarget = 1;
  }, { passive: true });
  window.addEventListener("pointerup", function () { pressTarget = 0; }, { passive: true });
  root.addEventListener("mouseleave", function () { inside = false; root.classList.remove("cursor-on"); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) inside = false; });

  function path() {
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(P.hw, P.ty); ctx.lineTo(P.hw, P.by); ctx.lineTo(0, P.by + P.bk);
    ctx.lineTo(-P.hw, P.by); ctx.lineTo(-P.hw, P.ty); ctx.closePath();
  }
  function poly(pts, fill) {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  }

  function crystal(glow) {
    var hw = P.hw, ty = P.ty, by = P.by, bk = P.bk, xs = [-hw, -hw / 3, hw / 3, hw];
    var C = CONFIG.color, G = CONFIG.glowColor || C, fc = CONFIG.facet / 5;
    // 光暈：先在底下畫兩次帶陰影的外形，再把乾淨的寶石蓋上去，光只會出現在外圍
    if (glow > 0) {
      for (var k = 0; k < 2; k++) {
        ctx.save(); ctx.shadowColor = G; ctx.shadowBlur = glow; path(); ctx.fillStyle = C; ctx.fill(); ctx.restore();
      }
    }
    path(); ctx.lineJoin = "round"; ctx.strokeStyle = OUT; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.fillStyle = C; ctx.fill();
    var S = ["rgba(3,8,14," + (0.28 * fc) + ")", "rgba(255,255,255," + (0.1 * fc) + ")", "rgba(255,255,255," + (0.4 * fc) + ")"];
    for (var i = 0; i < 3; i++) {
      poly([[0, 0], [xs[i], ty], [xs[i + 1], ty]], S[i]);
      poly([[xs[i], ty], [xs[i + 1], ty], [xs[i + 1], by], [xs[i], by]], S[i]);
      poly([[xs[i], by], [xs[i + 1], by], [0, by + bk]], S[i]);
    }
    ctx.beginPath();
    [[0, 0, -hw, ty], [0, 0, -hw / 3, ty], [0, 0, hw / 3, ty], [0, 0, hw, ty], [-hw / 3, ty, -hw / 3, by], [hw / 3, ty, hw / 3, by],
     [-hw, ty, hw, ty], [-hw, by, 0, by + bk], [-hw / 3, by, 0, by + bk], [hw / 3, by, 0, by + bk], [hw, by, 0, by + bk], [-hw, by, hw, by]
    ].forEach(function (l) { ctx.moveTo(l[0], l[1]); ctx.lineTo(l[2], l[3]); });
    ctx.strokeStyle = "rgba(3,8,14," + (0.4 * Math.max(fc, 0.4)) + ")"; ctx.lineWidth = 0.9; ctx.stroke();
  }

  function sparkStar(x, y, r, col, a) {
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a;
    ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(0, 0, r, 0); ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0); ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.fillStyle = col; ctx.fill(); ctx.restore();
  }

  function frame(now) {
    var dt = Math.min(48, now - last) / 16.7; last = now;
    ctx.clearRect(0, 0, W, H);

    // 魔法火花
    parts = parts.filter(function (p) { return now - p.t < CONFIG.sparkMs; });
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], k = 1 - (now - p.t) / CONFIG.sparkMs;
      p.x += p.vx * dt; p.y += p.vy * dt;
      sparkStar(p.x, p.y, p.s * (0.5 + k * 0.7), p.w ? "#ffffff" : CONFIG.color, k);
    }
    ctx.globalAlpha = 1;

    hov += (hovTarget - hov) * 0.15;
    pressed += (pressTarget - pressed) * 0.3;

    if (inside && !typing) {
      var s = (CONFIG.size / 10) * (1 + hov * CONFIG.hoverGrow) * (1 - 0.15 * pressed);
      ctx.save();
      ctx.translate(mx, my); ctx.rotate(-Math.PI / 4); ctx.scale(s, s);
      crystal(CONFIG.glow * (1 + hov * CONFIG.hoverGlow));
      ctx.restore();
      if (hov > 0.4) {
        var tw = 0.6 + 0.4 * Math.sin(now / 200);
        sparkStar(mx, my, (3 + hov * 4) * tw + 1, "#ffffff", 0.9);
      }
    }

    if (inside || parts.length || Math.abs(hovTarget - hov) > 0.01) requestAnimationFrame(frame);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  }
})();
