/* Quiz engine — الاختبار العشوائي (نسخة من محرك اختبارات المنصة + سحب عشوائي من بنك الصف) */
(function () {
  var D = null;
  var app = document.getElementById("app");
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }

  var state = { name: "", qi: 0, answers: [], qs: [] };

  function topicLabel(id) {
    for (var i = 0; i < D.topics.length; i++) if (D.topics[i].id === id) return D.topics[i].short || D.topics[i].label;
    return "";
  }

  /* سحب ٢٠ سؤال عشوائي: نصيب متساوي من كل وحدة، وبعدين ترتيب عشوائي */
  function sample() {
    var pick = D.pick || 20;
    var pool = D.pool || D.qs || [];
    var byTopic = {};
    pool.forEach(function (q) { (byTopic[q.t] = byTopic[q.t] || []).push(q); });
    var keys = Object.keys(byTopic);
    var per = Math.floor(pick / (keys.length || 1));
    var out = [];
    keys.forEach(function (k) { out = out.concat(shuffle(byTopic[k]).slice(0, per)); });
    var rest = shuffle(pool.filter(function (q) { return out.indexOf(q) < 0; }));
    while (out.length < pick && rest.length) out.push(rest.shift());
    return shuffle(out).slice(0, pick);
  }

  function prepare() {
    if (D.pool) D.qs = sample();
    state.qs = D.qs.map(function (q) {
      var c = JSON.parse(JSON.stringify(q));
      if (c.type === "match") {
        c._right = shuffle(c.right.map(function (r, i) { return { t: r, i: i }; }));
        c._key = c.key;
      } else {
        var order = shuffle(c.o.map(function (o, i) { return i; }));
        c._opts = order.map(function (i) { return { t: c.o[i], i: i }; });
      }
      return c;
    });
    state.qi = 0; state.answers = [];
  }

  function hero() {
    return '<div class="qz-hero-row">' +
      '<img class="qz-portrait" src="' + D.portrait + '" alt="صورة مصطفى رمضان" />' +
      '<div class="qz-hero-head"><h1 class="file-title">' + esc(D.title) + '</h1>' +
      '<p class="file-fact">' + esc(D.fact) + '</p></div></div>';
  }

  function start() {
    app.innerHTML = "";
    app.appendChild(el('<div class="file-card"></div>'));
    var card = app.firstElementChild;
    card.appendChild(el(hero()));
    card.appendChild(el('<p class="file-intro">' + esc(D.intro) + '</p>'));

    var g = el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">محتوى الاختبار</h2><span class="file-group-label">٤ وحدات</span></div><div class="file-rows"></div></section>');
    var rows = g.querySelector(".file-rows");
    D.topics.forEach(function (t) {
      rows.appendChild(el('<div class="file-row"><div class="file-row-key"><span class="file-row-name">' + esc(t.label) + '</span><span class="file-row-detail">' + esc(t.detail) + '</span></div><p class="file-row-value">' + ar(t.count) + ' أسئلة</p></div>'));
    });
    card.appendChild(g);

    var n = el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">قبل ما تبدأ</h2><span class="file-group-label">اسم الطالب</span></div>' +
      '<div class="qz-name"><label class="qz-name-label" for="qz-name">اكتب اسمك زي ما هو في الفصل</label>' +
      '<input class="qz-name-input" id="qz-name" type="text" autocomplete="name" placeholder="مثال: أحمد محمد" />' +
      '<div class="qz-actions"><button class="qz-btn qz-btn-primary" id="qz-start" type="button" disabled>ابدأ الاختبار</button>' +
      '<p class="qz-hint" id="qz-hint">اكتب اسمك الأول عشان تبدأ.</p></div></div></section>');
    card.appendChild(n);

    card.appendChild(el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">طريقة الاختبار</h2></div><ul class="file-bullets">' +
      '<li>عشرون سؤالًا: خمسة أسئلة من كل وحدة من وحدات المنهج الأربع.</li>' +
      '<li>سؤال واحد في كل مرة، وفيه اختيار من متعدد، وصح وخطأ، وأكمل، وتوصيل.</li>' +
      '<li>أول ما تجاوب، يظهر لك الصح وإيه سبب الإجابة الصح.</li>' +
      '<li>في الآخر تظهر نتيجتك من ٢٠، ونتيجتك في كل وحدة، والأسئلة اللي غلطت فيها.</li>' +
      '<li>تقدر تبعت نتيجتك للمستر من زرار واتساب في صفحة النتيجة.</li>' +
      '<li>تقدر تعيد الاختبار من الأول، وترتيب الاختيارات بيتغير كل مرة.</li></ul></section>'));

    card.appendChild(el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">مصادر المحتوى</h2></div><p class="file-paragraph">' + esc(D.sources) + '</p><p class="file-paragraph">' + esc(D.note) + '</p></section>'));
    card.appendChild(el('<p class="file-closing">' + esc(D.closing || "") + '</p>'));

    var input = card.querySelector("#qz-name");
    var btn = card.querySelector("#qz-start");
    input.addEventListener("input", function () {
      var v = input.value.trim();
      btn.disabled = v.length < 2;
      card.querySelector("#qz-hint").textContent = v.length < 2 ? "اكتب اسمك الأول عشان تبدأ." : "اضغط «ابدأ الاختبار».";
    });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !btn.disabled) { go(); } });
    btn.addEventListener("click", go);
    function go() { state.name = input.value.trim(); prepare(); question(); }
    window.scrollTo(0, 0);
  }

  function figure(q) {
    if (!q.fig) return null;
    var cap = q.figcap ? '<figcaption class="qz-figure-cap">' + q.figcap + '</figcaption>' : '';
    if (q.fig.charAt(0) === "#") {
      var svg = (D.figs && D.figs[q.fig.slice(1)]) || "";
      if (!svg) return null;
      return el('<figure class="qz-figure">' + svg + cap + '</figure>');
    }
    return el('<figure class="qz-figure"><img class="qz-photo" src="' + q.fig + '" alt="' + esc(q.figalt || "صورة توضيحية") + '" loading="lazy" />' + cap + '</figure>');
  }

  function question() {
    var q = state.qs[state.qi];
    var total = state.qs.length;
    var right = state.answers.filter(function (a) { return a.ok; }).length;
    app.innerHTML = "";
    app.appendChild(el('<div class="file-card"></div>'));
    var card = app.firstElementChild;
    card.appendChild(el(hero()));
    card.appendChild(el('<div class="qz-stage"></div>'));
    var stage = card.querySelector(".qz-stage");

    stage.appendChild(el('<div class="qz-progress"><div class="qz-progress-meta"><span>السؤال ' + ar(state.qi + 1) + ' من ' + ar(total) + '</span><span class="qz-progress-score">' + ar(right) + ' صح</span></div><div class="qz-bar"><div class="qz-bar-fill" style="width:' + Math.round((state.qi / total) * 100) + '%"></div></div></div>'));
    stage.appendChild(el('<p class="qz-topic">' + esc(topicLabel(q.t)) + '</p>'));
    stage.appendChild(el('<h2 class="qz-question">' + esc(q.q) + '</h2>'));
    var f = figure(q); if (f) stage.appendChild(f);

    var box = el('<div class="qz-options"></div>');
    var actionRow = el('<div class="qz-actions"></div>');
    var feedbackHost = el('<div></div>');

    if (q.type === "match") {
      var letters = ["أ", "ب", "ج", "د"];
      var wrap = el('<div class="qz-options qz-match"></div>');
      q.left.forEach(function (left, i) {
        var row = el('<div class="qz-option qz-match-row"><span class="qz-letter">' + letters[i] + '</span><span class="qz-option-text">' + esc(left) + '</span></div>');
        var sel = el('<select class="qz-select" data-i="' + i + '"><option value="">اختر…</option>' + q._right.map(function (r) { return '<option value="' + r.i + '">' + esc(r.t) + '</option>'; }).join("") + '</select>');
        row.appendChild(sel);
        wrap.appendChild(row);
      });
      stage.appendChild(wrap);
      var submit = el('<button class="qz-btn qz-btn-primary" type="button">تأكيد الإجابة</button>');
      actionRow.appendChild(submit);
      stage.appendChild(actionRow);
      stage.appendChild(feedbackHost);
      submit.addEventListener("click", function () {
        var sels = wrap.querySelectorAll("select");
        var picks = [];
        var allFilled = true;
        sels.forEach(function (s) { if (s.value === "") allFilled = false; picks.push(Number(s.value)); });
        if (!allFilled) { submit.textContent = "اختار كل الأزواج الأول"; return; }
        var ok = picks.every(function (v, i) { return v === q._key[i]; });
        sels.forEach(function (s, i) {
          s.disabled = true;
          var row = s.closest(".qz-match-row");
          row.classList.add(picks[i] === q._key[i] ? "is-correct" : "is-wrong");
        });
        actionRow.remove();
        finish(q, ok, picks, feedbackHost);
      });
    } else {
      q._opts.forEach(function (o, k) {
        var b = el('<button class="qz-option" type="button"><span class="qz-letter">' + ["أ", "ب", "ج", "د"][k] + '</span><span class="qz-option-text">' + esc(o.t) + '</span><span class="qz-mark"></span></button>');
        b.addEventListener("click", function () {
          if (b.disabled) return;
          var ok = o.i === q.a;
          box.querySelectorAll(".qz-option").forEach(function (x) { x.disabled = true; x.classList.add("is-muted"); });
          b.classList.remove("is-muted");
          b.classList.add(ok ? "is-correct" : "is-wrong");
          box.querySelectorAll(".qz-option").forEach(function (x) {
            var idx = Number(x.dataset.i);
            if (idx === q.a) { x.classList.add("is-correct"); x.classList.remove("is-muted"); }
            if (idx === o.i && !ok) { x.classList.add("is-wrong"); x.classList.remove("is-muted"); }
          });
          b.querySelector(".qz-mark").textContent = ok ? "صح" : "غلط";
          b.querySelector(".qz-mark").classList.toggle("is-wrong", !ok);
          finish(q, ok, o.i, feedbackHost);
        });
        b.dataset.i = o.i;
        box.appendChild(b);
      });
      stage.appendChild(box);
      stage.appendChild(feedbackHost);
    }

    function finish(qq, ok, pick, host) {
      state.answers.push({ ok: ok, q: qq, pick: pick });
      var correctText = qq.type === "match"
        ? qq.left.map(function (l, i) { return l + " ← " + qq.right[qq._key[i]]; }).join(" · ")
        : qq.o[qq.a];
      var fb = el('<div class="qz-feedback' + (ok ? "" : " is-wrong") + '">' +
        '<p class="qz-verdict">' + (ok ? "إجابة صحيحة" : "الإجابة مش صحيحة") + '</p>' +
        (ok ? "" : '<p class="qz-correct">الإجابة الصح: ' + esc(correctText) + '</p>') +
        '<p class="qz-why">' + esc(qq.w) + '</p></div>');
      host.appendChild(fb);
      var next = el('<div class="qz-actions"><button class="qz-btn qz-btn-primary" type="button">' + (state.qi + 1 < state.qs.length ? "السؤال التالي" : "شوف النتيجة") + '</button></div>');
      host.appendChild(next);
      next.querySelector("button").addEventListener("click", function () {
        if (state.qi + 1 < state.qs.length) { state.qi++; question(); } else { result(); }
      });
      fb.scrollIntoView({ block: "nearest" });
    }
    window.scrollTo(0, 0);
  }

  function result() {
    var total = state.qs.length;
    var score = state.answers.filter(function (a) { return a.ok; }).length;
    var pct = Math.round((score / total) * 100);
    var per = D.topics.map(function (t) {
      var qs = state.answers.filter(function (a) { return a.q.t === t.id; });
      return { label: t.short || t.label, right: qs.filter(function (a) { return a.ok; }).length, count: qs.length };
    });
    var msg = "نتيجة | " + state.name + " | " + D.title + " | " + score + " من " + total + " (" + pct + "%) | " +
      per.map(function (p) { return p.label + " " + p.right + "/" + p.count; }).join(" · ");
    var wa = "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(msg);

    app.innerHTML = "";
    app.appendChild(el('<div class="file-card"></div>'));
    var card = app.firstElementChild;
    card.appendChild(el(hero()));

    card.appendChild(el('<section class="qz-result"><p class="qz-result-label">نتيجة ' + esc(state.name) + ' في ' + esc(D.title) + '</p>' +
      '<p class="qz-result-score">' + ar(score) + ' <span class="qz-result-total">من ' + ar(total) + '</span></p>' +
      '<p class="qz-result-percent">' + ar(pct) + '٪</p>' +
      '<p class="qz-result-message">' + (pct >= 85 ? "ممتاز، مستوى عالٍ جدًا." : pct >= 70 ? "جيد جدًا، محتاج تراجع الأسئلة اللي غلطت فيها." : pct >= 50 ? "مقبول، راجع الوحدات اللي نتيجتك فيها أقل." : "محتاج مراجعة المنهج تاني قبل ما تعيد الاختبار.") + '</p></section>'));

    var g = el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">نتيجتك في كل وحدة</h2></div><div class="file-rows"></div></section>');
    var rows = g.querySelector(".file-rows");
    per.forEach(function (p) {
      rows.appendChild(el('<div class="file-row"><div class="file-row-key"><span class="file-row-name">' + esc(p.label) + '</span></div><p class="file-row-value">' + ar(p.right) + ' من ' + ar(p.count) + '</p></div>'));
    });
    card.appendChild(g);

    var wrong = state.answers.filter(function (a) { return !a.ok; });
    if (wrong.length) {
      var rv = el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">الأسئلة اللي غلطت فيها</h2><span class="file-group-label">' + ar(wrong.length) + ' سؤال</span></div><ul class="qz-review"></ul></section>');
      var ul = rv.querySelector("ul");
      wrong.forEach(function (a) {
        var correctText = a.q.type === "match" ? a.q.left.map(function (l, i) { return l + " ← " + a.q.right[a.q._key[i]]; }).join(" · ") : a.q.o[a.q.a];
        ul.appendChild(el('<li><span class="qz-review-topic">' + esc(topicLabel(a.q.t)) + '</span><p class="qz-review-question">' + esc(a.q.q) + '</p><p class="qz-review-answer">الإجابة الصح: ' + esc(correctText) + '</p></li>'));
      });
      card.appendChild(rv);
    }

    card.appendChild(el('<section class="file-group"><div class="qz-send"><a class="qz-btn qz-btn-primary qz-send-btn" href="' + wa + '" target="_blank" rel="noopener">ابعت نتيجتك للمستر على واتساب</a>' +
      '<p class="qz-hint">الزرار بيفتح واتساب برسالة فيها اسمك ودرجتك ونتيجتك في كل وحدة.</p>' +
      '<div class="qz-actions"><button class="qz-btn" id="qz-again" type="button">اعيد الاختبار من الأول</button></div></div></section>'));
    card.appendChild(el('<p class="file-closing">' + esc(D.closing || "") + '</p>'));
    card.querySelector("#qz-again").addEventListener("click", function () { prepare(); question(); });
    window.scrollTo(0, 0);
  }

  /* ---------- تشغيل: الصف من اللينك، والبنك من /q/bank/ ---------- */
  function boot() {
    var grade = "";
    try { grade = (new URLSearchParams(location.search).get("g") || "").toLowerCase(); } catch (e) {}
    if (!/^g[123]$/.test(grade)) {
      var m = (location.hash || "").match(/g[123]/);
      grade = m ? m[0] : "g1";
    }
    if (D) { start(); return; }
    fetch("/q/bank/" + grade + ".json", { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        D = data;
        document.title = D.title;
        start();
      })
      .catch(function () {
        app.innerHTML = '<div class="file-card"><h1 class="file-title">الاختبار العشوائي</h1>' +
          '<p class="file-intro">مش قادر أحمّل أسئلة الصف دلوقتي. اتأكد إن النت شغال وجرّب تحدّث الصفحة.</p>' +
          '<p class="file-intro"><a class="file-link" href="/">ارجع للصفحة الرئيسية</a></p></div>';
      });
  }
  boot();
})();

/* Instinct: عدّاد زيارات (GoatCounter) — أرقام فقط، من غير كوكيز ولا بيانات شخصية */
(function () {
  try {
    if (document.querySelector('script[data-goatcounter]')) return;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://abqara.goatcounter.com/count');
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();
