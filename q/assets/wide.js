/* وضع العرض العرضي للشاشات الكبيرة — منصة العباقرة
   1) زرار «ملء الشاشة» بيظهر على الشاشات الكبيرة بس (١٠٢٤ بكسل وفوق).
   2) الاختيارات الأربعة القصيرة بتتعرض في عمودين على الشاشات الكبيرة بس.
   الموبايل زي ما هو: القواعد كلها في wide.css جوه media query، والكلاسات
   اللي بتتضاف هنا مش مؤثرة تحت ١٠٢٤ بكسل. */
(function () {
  if (window.__abqaraWide) return;
  window.__abqaraWide = true;

  var docEl = document.documentElement;
  var canFs = !!(docEl.requestFullscreen || docEl.webkitRequestFullscreen);
  var bar = null, btn = null, txt = null;

  function fsEl() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function sync() {
    if (!btn) return;
    var on = !!fsEl();
    txt.textContent = on ? "خروج من ملء الشاشة" : "ملء الشاشة";
    btn.classList.toggle("is-on", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  }

  function toggle() {
    try {
      if (fsEl()) {
        var exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) exit.call(document);
      } else {
        var req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
        if (req) {
          var p = req.call(docEl);
          if (p && p.catch) p.catch(function () {});
        }
      }
    } catch (e) {}
  }

  function buildBar() {
    if (bar || !canFs || !document.body) return;
    bar = document.createElement("div");
    bar.className = "qz-fs-bar";
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "qz-fs-btn";
    btn.setAttribute("aria-pressed", "false");
    var ico = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    ico.setAttribute("class", "qz-fs-ico");
    ico.setAttribute("viewBox", "0 0 24 24");
    ico.setAttribute("width", "15");
    ico.setAttribute("height", "15");
    ico.setAttribute("fill", "none");
    ico.setAttribute("stroke", "currentColor");
    ico.setAttribute("stroke-width", "2");
    ico.setAttribute("stroke-linecap", "round");
    ico.setAttribute("stroke-linejoin", "round");
    ico.setAttribute("aria-hidden", "true");
    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5");
    ico.appendChild(path);
    txt = document.createElement("span");
    txt.className = "qz-fs-txt";
    txt.textContent = "ملء الشاشة";
    btn.appendChild(ico);
    btn.appendChild(txt);
    btn.addEventListener("click", toggle);
    bar.appendChild(btn);
    document.body.insertBefore(bar, document.body.firstChild);
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("webkitfullscreenchange", sync);
  }

  /* الاختيارات الأربعة القصيرة → عمودين (الكلاس بيأثر على الشاشات الكبيرة بس) */
  var SHORT_LIMIT = 26;

  function scan() {
    var lists = document.querySelectorAll(".qz-options");
    for (var i = 0; i < lists.length; i++) {
      var el = lists[i];
      if (el.getAttribute("data-wide-scanned")) continue;
      el.setAttribute("data-wide-scanned", "1");
      if (el.classList.contains("qz-match")) continue;
      var opts = el.children;
      if (opts.length !== 4) continue;
      var allShort = true;
      for (var j = 0; j < opts.length; j++) {
        var t = opts[j].querySelector(".qz-option-text");
        var s = (t ? t.textContent : opts[j].textContent) || "";
        if (s.replace(/\s+/g, " ").trim().length > SHORT_LIMIT) { allShort = false; break; }
      }
      if (allShort) el.classList.add("qz-options--two-col");
    }
    /* صندوق التصحيح في بعض الأجيال <div> من غير كلاس — بنسميه عشان نعرف نحطه
       في العمود الشمال في وضع العمودين على الشاشات الكبيرة. */
    var stages = document.querySelectorAll(".qz-stage");
    for (var k = 0; k < stages.length; k++) {
      var kids = stages[k].children;
      for (var m = 0; m < kids.length; m++) {
        var kid = kids[m];
        if (kid.tagName === "DIV" && !kid.className && !kid.hasAttribute("data-wide-host")) {
          kid.setAttribute("data-wide-host", "1");
          kid.classList.add("qz-feedback-host");
        }
      }
    }
  }

  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    setTimeout(function () { pending = false; scan(); }, 50);
  }

  function init() {
    buildBar();
    scan();
    var mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.body) init();
  else document.addEventListener("DOMContentLoaded", init);
})();
