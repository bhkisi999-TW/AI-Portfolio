/*
 * 全息光彩卡片（.skill--holo）的光影位置控制
 * ------------------------------------------------------------
 * 只做一件事：把滑鼠／手指在卡片上的位置寫進 CSS 變數 --hx、--hy（0～1），
 * 以及 --ho（0 = 靜止、1 = 作用中）。顏色、紋理、強度都在 style.css 的 CSS 變數調整。
 * - 滑鼠與觸控都支援；卡片 CSS 設 touch-action: pan-y，直向捲動頁面不受影響。
 * - 沒有持續動畫：只有指標移動時才更新（requestAnimationFrame 節流）。
 * - 開啟「減少動態效果」時不掛事件，卡片維持靜態的固定光位。
 */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var active = null, raf = 0, pt = null;

  function paint() {
    raf = 0;
    if (!active || !pt) return;
    var r = active.getBoundingClientRect();
    var x = Math.min(1, Math.max(0, (pt.x - r.left) / r.width));
    var y = Math.min(1, Math.max(0, (pt.y - r.top) / r.height));
    active.style.setProperty("--hx", x.toFixed(3));
    active.style.setProperty("--hy", y.toFixed(3));
  }

  function on(card, e) {
    if (card !== active) { off(); active = card; card.style.setProperty("--ho", "1"); }
    pt = { x: e.clientX, y: e.clientY };
    if (!raf) raf = requestAnimationFrame(paint);
  }
  function off() {
    if (!active) return;
    active.style.setProperty("--ho", "0");
    active.style.removeProperty("--hx");
    active.style.removeProperty("--hy");
    active = null;
  }
  function cardOf(e) { return e.target && e.target.closest ? e.target.closest(".skill--holo") : null; }

  document.addEventListener("pointerdown", function (e) { var c = cardOf(e); if (c) on(c, e); }, { passive: true });
  document.addEventListener("pointermove", function (e) {
    var c = cardOf(e);
    if (c) on(c, e); else if (active && e.pointerType === "mouse") off();
  }, { passive: true });
  ["pointerup", "pointercancel"].forEach(function (t) {
    document.addEventListener(t, function (e) { if (e.pointerType !== "mouse") off(); }, { passive: true });
  });
  document.documentElement.addEventListener("mouseleave", off);
  window.addEventListener("scroll", function () { if (active) off(); }, { passive: true });
})();
