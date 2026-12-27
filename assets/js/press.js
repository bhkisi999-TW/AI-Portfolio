/*
 * 1. 按壓回饋：按下按鈕會微微內縮、變亮，並從按下的位置散出一圈光；放開後彈回。
 *    - 滑鼠、觸控、鍵盤（Enter／空白鍵）都有效；大張卡片只有光圈與變亮，不內縮。
 *    - 手機滑動頁面時不會誤觸發；開啟「減少動態效果」時只變亮，不縮放、不散光。
 * 2. 導覽列標示目前所在的區塊（aria-current）；捲過首頁的按鈕後導覽列才浮現。
 */
(function () {
  "use strict";
  var SMALL = ".topbar__nav a, .logo, .btn, .chip, .evidence, .modal__close";
  var LARGE = ".card, .pick, .cap-btn";
  var MIN_SHOW = 150;        // 快速點一下也至少顯示這麼久（毫秒）
  var TOUCH_DELAY = 70;      // 觸控稍等一下，確定不是要滑動頁面
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var cur = null;

  function press(p) {
    if (p.on) return;
    p.on = true; p.t = performance.now();
    var el = p.el;
    el.classList.add("is-pressed");
    if (reduce.matches || !el.animate) return;
    var small = el.matches(SMALL);
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    // 外層比按鈕大一圈：按鈕內縮時，游標在邊緣放開也算點到
    var box = document.createElement("span"), clip = document.createElement("span"), wave = document.createElement("span");
    box.className = "press-fx" + (small ? " press-fx--hit" : "");
    clip.className = "press-fx__clip"; wave.className = "press-fx__wave";
    box.setAttribute("aria-hidden", "true");
    var r = el.getBoundingClientRect();
    var x = p.x === null ? r.width / 2 : p.x - r.left, y = p.y === null ? r.height / 2 : p.y - r.top;
    var d = 2 * Math.max(Math.hypot(x, y), Math.hypot(r.width - x, y), Math.hypot(x, r.height - y), Math.hypot(r.width - x, r.height - y));
    wave.style.cssText = "width:" + d + "px;height:" + d + "px;left:" + (x - d / 2) + "px;top:" + (y - d / 2) + "px";
    clip.appendChild(wave); box.appendChild(clip); el.appendChild(box);
    wave.animate([{ transform: "scale(.05)", opacity: .9 }, { transform: "scale(1)", opacity: 0 }],
      { duration: small ? 480 : 620, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" }).onfinish = function () { box.remove(); };
    if (small) p.anim = el.animate([{ scale: 1 }, { scale: .94 }], { duration: 90, easing: "ease-out", fill: "forwards" });
  }
  function release(p) {
    setTimeout(function () {
      p.el.classList.remove("is-pressed");
      if (!p.anim) return;
      p.el.animate([{ scale: .94 }, { scale: 1.03, offset: .55 }, { scale: 1 }], { duration: 240, easing: "ease-out" });
      p.anim.cancel();
    }, Math.max(0, MIN_SHOW - (performance.now() - p.t)));
  }
  function end(cancelled) {
    var p = cur; cur = null;
    if (!p) return;
    clearTimeout(p.timer);
    if (!p.on && !cancelled) press(p);
    if (p.on) release(p);
  }
  function find(t) { return t && t.closest ? t.closest(SMALL + ", " + LARGE) : null; }

  document.addEventListener("pointerdown", function (e) {
    if (e.button || !e.isPrimary) return;
    var el = find(e.target);
    if (!el) return;
    end(true);
    var p = cur = { el: el, x: e.clientX, y: e.clientY, on: false, t: 0 };
    if (e.pointerType === "touch") p.timer = setTimeout(function () { press(p); }, TOUCH_DELAY);
    else press(p);
  }, { passive: true });
  document.addEventListener("pointerup", function () { end(false); }, { passive: true });
  document.addEventListener("pointercancel", function () { end(true); }, { passive: true });
  window.addEventListener("blur", function () { end(true); });
  document.addEventListener("keydown", function (e) {
    if (e.repeat || (e.key !== "Enter" && e.key !== " ")) return;
    var el = find(e.target);
    if (!el || (e.key === " " && el.tagName === "A")) return;
    end(true);
    var p = { el: el, x: null, y: null, on: false, t: 0 };
    press(p); release(p);
  });

  // ---------- 導覽列：目前所在區塊 ----------
  var links = [].slice.call(document.querySelectorAll(".topbar__nav a[href^='#']"));
  var raf = 0;
  var bar = document.querySelector(".topbar"), heroBtns = document.querySelector(".hero__actions");
  function spy() {
    raf = 0;
    if (bar) {
      var hb = heroBtns && heroBtns.getBoundingClientRect();
      bar.classList.toggle("is-visible", hb ? (hb.bottom < 0 || (hb.height === 0 && scrollY > 0)) : scrollY > 400);
    }
    var line = innerHeight * .4, now = null;
    var bottom = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute("href"));
      if (s && !s.hidden && (bottom || s.getBoundingClientRect().top <= line)) now = a;
    });
    links.forEach(function (a) { if (a === now) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }
  function queue() { if (!raf) raf = requestAnimationFrame(spy); }
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  addEventListener("load", queue);
  queue();
})();
