/* القالب الصوتي المشترك — العباقرة في الدراسات الاجتماعية
   كل اختبار صوتي = صفحة صغيرة + data.json + فولدر audio.
   السؤال والاختيارات بيتقروا بصوت عربي من متصفح الطالب (Web Speech API).
   لو الجهاز مفيهوش صوت عربي، الاختبار شغال عادي من غير قراءة،
   ومؤثرات الصوت (صح/غلط/تشجيع) شغالة دايمًا لأنها متولدة في الصفحة نفسها. */
(function () {
  var D = null;
  var app = document.getElementById("app");
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }

  /* ---------------- الصوت ---------------- */
  var Sound = {
    ctx: null,
    muted: false,
    get: function () {
      if (!this.ctx) {
        var C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        try { this.ctx = new C(); } catch (e) { return null; }
      }
      if (this.ctx && this.ctx.state === "suspended") { try { this.ctx.resume(); } catch (e) {} }
      return this.ctx;
    },
    note: function (freq, at, dur, gain, type) {
      var ctx = this.get();
      if (!ctx || this.muted) return;
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = type || "triangle";
      o.frequency.value = freq;
      var t0 = ctx.currentTime + at;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    },
    right: function () {
      this.note(523.25, 0, 0.22, 0.16);
      this.note(659.25, 0.09, 0.22, 0.14);
      this.note(783.99, 0.18, 0.30, 0.13);
    },
    soft: function () {
      /* صوت هادي محايد للمحاولة الأولى الغلط — من غير أي نغمة سلبية */
      this.note(196, 0, 0.26, 0.07, "sine");
    },
    win: function () {
      this.note(523.25, 0, 0.20, 0.14);
      this.note(659.25, 0.10, 0.20, 0.13);
      this.note(783.99, 0.20, 0.20, 0.13);
      this.note(1046.5, 0.30, 0.42, 0.13);
    }
  };

  /* مشغّل واحد لكل الصفحة: ملفات mp3 مسجّلة بصوت مدرّس.
     لو ملف فشل يتحمّل، بنرجع للتوليد من المتصفح (TTS) كخطة بديلة. */
  var Voice = {
    el: null,
    muted: false,
    praiseIdx: 0,
    init: function () {
      if (this.el) return;
      try {
        this.el = new Audio();
        this.el.preload = "auto";
        this.el.setAttribute("playsinline", "");
      } catch (e) { this.el = null; }
    },
    genericBase: null,
    base: function () { return (D && D.audio ? D.audio : "./audio/"); },
    resolveGeneric: function () {
      var self = this, base = this.base(), shared = this.shared();
      this.genericBase = shared;
      try {
        fetch(base + "intro.mp3", { cache: "force-cache" })
          .then(function (r) { self.genericBase = r.ok ? base : shared; })
          .catch(function () { self.genericBase = shared; });
      } catch (e) { this.genericBase = shared; }
    },
    shared: function () { return (D && D.audioShared ? D.audioShared : "/q/voice/audio/"); },
    warm: function (names, base) {
      base = base || this.base();
      for (var i = 0; i < names.length; i++) {
        try { fetch(base + names[i] + ".mp3", { cache: "force-cache" }).catch(function () {}); } catch (e) {}
      }
    },
    stop: function () {
      if (this.el) { try { this.el.pause(); } catch (e) {} }
      Speech.cancel();
    },
    play: function (name, fallbackParts, then) {
      if (this.muted) { if (then) then(); return; }
      this.init();
      if (!this.el) { if (fallbackParts) Speech.say(fallbackParts); if (then) then(); return; }
      var el = this.el, stage = 0;
      var generic = /^(intro|praise1|praise2|praise3|again|finish)$/.test(name);
      var src = (generic ? (this.genericBase || this.shared()) : this.base()) + name + ".mp3";
      function fail() {
        if (stage >= 2) return;
        stage = 2;
        var st = document.getElementById("qz-audio-state");
        if (st) st.textContent = "الصوت المسجّل مش متاح للاختبار ده لسه — الصفحة بتحاول تقرا بصوت الجهاز، والاختبار شغال عادي.";
        if (fallbackParts) Speech.say(fallbackParts);
        if (then) then();
      }
      function start(src) {
        try { el.pause(); } catch (e) {}
        el.onerror = fail;
        el.onended = function () { if (then) then(); };
        el.src = src;
        try { el.currentTime = 0; } catch (e) {}
        var p = el.play();
        if (p && p.catch) p.catch(fail);
      }
      start(src);
    },
    nextPraise: function () {
      this.praiseIdx = (this.praiseIdx % 3) + 1;
      return "praise" + this.praiseIdx;
    }
  };
  window.__abqaraVoice = Voice;

  var Speech = {
    ok: false,
    voice: null,
    muted: false,
    ready: false,
    init: function () {
      if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") { this.ok = false; this.ready = true; return; }
      var self = this;
      this.pick();
      this.ready = this.ok;
      if (!this.ok) {
        window.speechSynthesis.onvoiceschanged = function () { self.pick(); self.ready = self.ok; if (self.onready) self.onready(); };
      }
    },
    pick: function () {
      if (!("speechSynthesis" in window)) return;
      var vs = [];
      try { vs = window.speechSynthesis.getVoices() || []; } catch (e) { vs = []; }
      var ars = vs.filter(function (v) { return /^ar\b|^ar[-_]/i.test(v.lang || "") || /arabic|عربي/i.test(v.name || ""); });
      if (!ars.length) { this.ok = false; this.voice = null; return; }
      var eg = ars.filter(function (v) { return /^ar[-_]?EG/i.test(v.lang || ""); });
      this.voice = eg[0] || ars[0];
      this.ok = true;
    },
    cancel: function () {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    },
    say: function (parts, onend) {
      if (!this.ok || this.muted || !parts || !parts.length) { if (onend) setTimeout(onend, 0); return; }
      var self = this;
      this.cancel();
      var i = 0;
      function next() {
        if (i >= parts.length || self.muted) { if (onend) onend(); return; }
        var u = new SpeechSynthesisUtterance(parts[i++]);
        u.lang = (self.voice && self.voice.lang) || "ar-EG";
        if (self.voice) u.voice = self.voice;
        u.rate = 0.95;
        u.pitch = 1;
        u.onend = next;
        u.onerror = function () { setTimeout(next, 60); };
        try { window.speechSynthesis.speak(u); } catch (e) { if (onend) onend(); }
      }
      next();
    }
  };

  Speech.init();

  var PRAISE = ["برافو يا بطل!", "عاش يا وحش!", "إجابة صح!", "ممتاز!", "عبقري!", "تمام كده!", "شاطر!", "جبتها صح!"];
  var TRY_AGAIN = ["قربت خالص… جرّب تاني", "مش دقيق أوي، فكر تاني وجرّب", "محاولة تانية، إنت قادر", "شوف الاختيارات تاني وجرّب"];
  var AFTER_WRONG = ["المهم إنك حاولت، وشوف السبب ده كويس", "خيرها في غيرها، اقرا السبب وكمّل", "دي نقطة تذاكرها، بص على السبب"];

  function pick(list, seed) { return list[seed % list.length]; }

  var state = { name: "", qi: 0, answers: [], qs: [], muted: false, tries: 0, triedIdx: [] };

  function topicLabel(id) {
    for (var i = 0; i < D.topics.length; i++) if (D.topics[i].id === id) return D.topics[i].short || D.topics[i].label;
    return "";
  }

  function prepare() {
    state.qs = D.qs.map(function (q) {
      var c = JSON.parse(JSON.stringify(q));
      var order = shuffle(c.o.map(function (o, i) { return i; }));
      c._opts = order.map(function (i) { return { t: c.o[i], i: i }; });
      return c;
    });
    state.qi = 0; state.answers = [];
  }

  function hero() {
    return '<div class="qz-hero-row"><img class="qz-portrait" src="' + D.portrait + '" alt="صورة مصطفى رمضان" />' +
      '<div class="qz-hero-head"><h1 class="file-title">' + esc(D.title) + '</h1>' +
      '<p class="file-fact">' + esc(D.fact) + '</p></div></div>';
  }

  function audioStateText() {
    if (state.muted) return "الصوت مكتوم. اضغط «تشغيل الصوت» عشان تسمع الأسئلة.";
    return "الصوت مسجّل وبيشتغل على أي جهاز، والسؤال بيتقرأ لوحده مع كل سؤال جديد.";
  }

  function audioBar() {
    var speakDisabled = state.muted ? " disabled" : "";
    var muteLabel = state.muted ? "تشغيل الصوت" : "كتم الصوت";
    return '<div class="qz-audio-bar">' +
      '<button class="qz-audio-btn" id="qz-replay" type="button"' + speakDisabled + '>' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>' +
      '<span>اسمع السؤال تاني</span></button>' +
      '<button class="qz-audio-btn' + (state.muted ? "" : " is-on") + '" id="qz-mute" type="button" aria-pressed="' + (state.muted ? "true" : "false") + '">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M16 9l5 6M21 9l-5 6"/></svg>' +
      '<span>' + muteLabel + '</span></button>' +
      '<p class="qz-audio-state" id="qz-audio-state">' + esc(audioStateText()) + '</p>' +
      '</div>';
  }

  function wireAudio(questionText, options) {
    var replay = app.querySelector("#qz-replay");
    var mute = app.querySelector("#qz-mute");
    if (replay) replay.addEventListener("click", function () { readAloud(questionText, options); });
    if (mute) mute.addEventListener("click", function () {
      state.muted = !state.muted;
      Speech.muted = state.muted;
      Voice.muted = state.muted;
      if (state.muted) Voice.stop();
      mute.className = "qz-audio-btn" + (state.muted ? "" : " is-on");
      mute.setAttribute("aria-pressed", state.muted ? "true" : "false");
      mute.querySelector("span").textContent = state.muted ? "تشغيل الصوت" : "كتم الصوت";
      var st = app.querySelector("#qz-audio-state");
      if (st) st.textContent = audioStateText();
      var rp = app.querySelector("#qz-replay");
      if (rp) rp.disabled = state.muted;
      if (!state.muted) readAloud(questionText, options);
    });
  }

  function readAloud(qText, options) {
    if (state.muted) return;
    var letters = ["أ", "ب", "ج", "د"];
    var parts = [qText];
    options.forEach(function (o, k) { parts.push("الاختيار " + letters[k] + ": " + o.t); });
    Voice.play("q" + (state.qi + 1), parts);
  }

  /* ---------------- البداية ---------------- */
  function start() {
    app.innerHTML = "";
    app.appendChild(el('<div class="file-card"></div>'));
    var card = app.firstElementChild;
    card.appendChild(el(hero()));
    card.appendChild(el('<p class="file-intro">' + esc(D.intro) + '</p>'));

    var g = el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">محتوى الاختبار</h2><span class="file-group-label">' + ar(D.qs.length) + ' أسئلة</span></div><div class="file-rows"></div></section>');
    var rows = g.querySelector(".file-rows");
    D.topics.forEach(function (t) {
      rows.appendChild(el('<div class="file-row"><div class="file-row-key"><span class="file-row-name">' + esc(t.label) + '</span><span class="file-row-detail">' + esc(t.detail) + '</span></div><p class="file-row-value">' + ar(t.count) + ' أسئلة</p></div>'));
    });
    card.appendChild(g);

    card.appendChild(el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">الصوت</h2><span class="file-group-label">اقرا قبل ما تبدأ</span></div>' +
      '<div class="file-callout"><p class="file-callout-title" id="qz-start-audio-title">الأسئلة بصوت مسجّل — بيشتغل على أي جهاز</p>' +
      '<p class="file-paragraph" id="qz-start-audio">كل سؤال بيتقرأ من ملف صوت جاهز بمجرد ما يظهر، وفيه زرار «اسمع السؤال تاني» وزرار «كتم الصوت». ملفات الصوت بتتحمّل أول ما تبدأ، فمحتاجة نت شغال أول مرة بس.</p></div>' +
      '<p class="qz-hint">لو ملف صوت مش اتحمّل، الصفحة بترجع تقرا السؤال بصوت الجهاز لو متاح، وإلا الاختبار بيكمل عادي.</p></section>'));

    var n = el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">قبل ما تبدأ</h2><span class="file-group-label">اسم الطالب</span></div>' +
      '<div class="qz-name"><label class="qz-name-label" for="qz-name">اكتب اسمك زي ما هو في الفصل</label>' +
      '<input class="qz-name-input" id="qz-name" type="text" autocomplete="name" placeholder="مثال: أحمد محمد" />' +
      '<div class="qz-actions"><button class="qz-btn qz-btn-primary" id="qz-start" type="button" disabled>ابدأ الاختبار</button>' +
      '<p class="qz-hint" id="qz-hint">اكتب اسمك الأول عشان تبدأ.</p></div></div></section>');
    card.appendChild(n);

    card.appendChild(el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">طريقة الاختبار</h2></div><ul class="file-bullets">' +
      '<li>عشرة أسئلة على الوحدة الثالثة: النظم البيئية في قارات العالم الجديد.</li>' +
      '<li>السؤال بيتقرأ بصوت عربي، وتقدر تسمعه تاني براحتك أو تكتم الصوت خالص.</li>' +
      '<li>لو إجابتك غلط أول مرة، الصفحة بتشجعك تجرب تاني من غير أي صوت سلبي.</li>' +
      '<li>أول ما تجاوب صح، تطلع لك كلمة تشجيع وتسمعها، ويظهر سبب الإجابة الصح.</li>' +
      '<li>في الآخر نتيجتك من ١٠، ونتيجتك في كل موضوع، وزرار تبعت النتيجة للمستر.</li></ul></section>'));

    card.appendChild(el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">مصادر المحتوى</h2></div><p class="file-paragraph">' + esc(D.sources) + '</p><p class="file-paragraph">' + esc(D.note) + '</p></section>'));
    card.appendChild(el('<p class="file-closing">' + esc(D.closing || "") + '</p>'));

    var input = card.querySelector("#qz-name");
    var btn = card.querySelector("#qz-start");
    input.addEventListener("input", function () {
      var v = input.value.trim();
      btn.disabled = v.length < 2;
      card.querySelector("#qz-hint").textContent = v.length < 2 ? "اكتب اسمك الأول عشان تبدأ." : "اضغط «ابدأ الاختبار».";
    });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !btn.disabled) go(); });
    btn.addEventListener("click", go);
    function go() {
      state.name = input.value.trim();
      Sound.get();
      Voice.init();
      Voice.resolveGeneric();
      Voice.warm(["intro", "again", "finish", "praise1", "praise2", "praise3"], Voice.shared());
      Voice.warm(["intro", "again", "finish", "praise1", "praise2", "praise3"], Voice.base());
      Voice.warm(["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9", "q10"], Voice.base());
      prepare();
      question(true);
    }
    window.scrollTo(0, 0);
  }

  /* ---------------- السؤال ---------------- */
  function question(first) {
    var q = state.qs[state.qi];
    var total = state.qs.length;
    var right = state.answers.filter(function (a) { return a.ok; }).length;
    state.tries = 0; state.triedIdx = [];
    app.innerHTML = "";
    app.appendChild(el('<div class="file-card"></div>'));
    var card = app.firstElementChild;
    card.appendChild(el(hero()));
    card.appendChild(el('<div class="qz-stage"></div>'));
    var stage = card.querySelector(".qz-stage");

    stage.appendChild(el('<div class="qz-progress"><div class="qz-progress-meta"><span>السؤال ' + ar(state.qi + 1) + ' من ' + ar(total) + '</span><span class="qz-progress-score">' + ar(right) + ' صح</span></div><div class="qz-bar"><div class="qz-bar-fill" style="width:' + Math.round((state.qi / total) * 100) + '%"></div></div></div>'));
    stage.appendChild(el('<p class="qz-topic">' + esc(topicLabel(q.t)) + '</p>'));
    stage.appendChild(el('<h2 class="qz-question">' + esc(q.q) + '</h2>'));
    stage.appendChild(el(audioBar()));

    var box = el('<div class="qz-options"></div>');
    var feedbackHost = el('<div></div>');
    var actionRow = el('<div class="qz-actions"></div>');
    actionRow.style.display = "none";
    stage.appendChild(box);
    stage.appendChild(feedbackHost);
    stage.appendChild(actionRow);

    q._opts.forEach(function (o, k) {
      var b = el('<button class="qz-option" type="button"><span class="qz-option-text">' + esc(o.t) + '</span><span class="qz-mark"></span></button>');
      b.dataset.i = o.i;
      b.addEventListener("click", function () { answer(q, o, b, box, feedbackHost, actionRow); });
      box.appendChild(b);
    });

    wireAudio(q.q, q._opts);
    if (first) {
      var started = false;
      function startQuestion() { if (started || state.muted) return; started = true; readAloud(q.q, q._opts); }
      Voice.play("intro", null, startQuestion);
      setTimeout(startQuestion, 11000);
    } else {
      readAloud(q.q, q._opts);
    }
    window.scrollTo(0, 0);
  }

  function answer(q, o, btn, box, host, actionRow) {
    if (btn.disabled) return;
    var ok = o.i === q.a;
    state.tries++;

    if (ok) {
      box.querySelectorAll(".qz-option").forEach(function (x) { x.disabled = true; x.classList.add("is-muted"); });
      btn.classList.remove("is-muted");
      btn.classList.add("is-correct");
      btn.querySelector(".qz-mark").textContent = "صح";
      Voice.play(Voice.nextPraise());
      var word = pick(PRAISE, state.qi + state.tries);
      var first = state.tries === 1;
      state.answers.push({ ok: true, q: q, pick: o.i, firstTry: first });
      reveal(host, actionRow, {
        praise: word,
        verdict: "إجابة صحيحة" + (first ? "" : " — من المحاولة التانية"),
        correct: null,
        why: q.w
      });
      return;
    }

    /* غلط أول مرة: تشجيع على المحاولة التانية من غير صوت سلبي */
    if (state.tries === 1) {
      Voice.play("again", null);
      btn.disabled = true;
      btn.classList.add("is-tried", "is-wrong");
      btn.querySelector(".qz-mark").textContent = "جرّب غيرها";
      btn.querySelector(".qz-mark").classList.add("is-wrong");
      host.innerHTML = "";
      host.appendChild(el('<div class="qz-feedback is-soft">' +
        '<p class="qz-verdict">' + esc(pick(TRY_AGAIN, state.qi)) + '</p>' +
        '<p class="qz-tryagain">لسه فيه محاولة تانية. بص على الاختيارات اللي فاضلة واختار.</p></div>'));
      host.scrollIntoView({ block: "nearest" });
      return;
    }

    /* غلط تاني مرة: نطلع الإجابة الصح والسبب */
    box.querySelectorAll(".qz-option").forEach(function (x) {
      x.disabled = true;
      if (Number(x.dataset.i) === q.a) { x.classList.add("is-correct"); x.classList.remove("is-muted"); }
    });
    btn.classList.add("is-wrong");
    btn.querySelector(".qz-mark").textContent = "غلط";
    btn.querySelector(".qz-mark").classList.add("is-wrong");
    Sound.soft();
    state.answers.push({ ok: false, q: q, pick: o.i, firstTry: false });
    var soft = pick(AFTER_WRONG, state.qi);
    reveal(host, actionRow, {
      praise: null,
      verdict: soft,
      correct: q.o[q.a],
      why: q.w
    });
  }

  function reveal(host, actionRow, info) {
    host.innerHTML = "";
    var fb = el('<div class="qz-feedback' + (info.praise ? "" : " is-soft") + '">' +
      (info.praise ? '<p class="qz-praise"><span class="qz-praise-star" aria-hidden="true">★</span><span>' + esc(info.praise) + '</span></p>' : "") +
      '<p class="qz-verdict">' + esc(info.verdict) + '</p>' +
      (info.correct ? '<p class="qz-correct">الإجابة الصح: ' + esc(info.correct) + '</p>' : "") +
      '<p class="qz-why">' + esc(info.why) + '</p></div>');
    host.appendChild(fb);
    var last = state.qi + 1 >= state.qs.length;
    actionRow.style.display = "";
    actionRow.innerHTML = "";
    var next = el('<button class="qz-btn qz-btn-primary" type="button">' + (last ? "شوف النتيجة" : "السؤال التالي") + '</button>');
    actionRow.appendChild(next);
    next.addEventListener("click", function () {
      if (last) { result(); } else { state.qi++; question(); }
    });
    fb.scrollIntoView({ block: "nearest" });
  }

  /* ---------------- النتيجة ---------------- */
  function result() {
    var total = state.qs.length;
    var score = state.answers.filter(function (a) { return a.ok; }).length;
    var firstTry = state.answers.filter(function (a) { return a.ok && a.firstTry; }).length;
    var pct = Math.round((score / total) * 100);
    var per = D.topics.map(function (t) {
      var qs = state.answers.filter(function (a) { return a.q.t === t.id; });
      return { label: t.short || t.label, right: qs.filter(function (a) { return a.ok; }).length, count: qs.length };
    });
    var msg = "نتيجة | " + state.name + " | " + D.title + " | " + score + " من " + total + " (" + pct + "%) | " +
      per.map(function (p) { return p.label + " " + p.right + "/" + p.count; }).join(" · ") +
      " · من أول محاولة " + firstTry + "/" + total;
    var wa = "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(msg);

    app.innerHTML = "";
    app.appendChild(el('<div class="file-card"></div>'));
    var card = app.firstElementChild;
    card.appendChild(el(hero()));
    card.appendChild(el('<section class="qz-result"><p class="qz-result-label">نتيجة ' + esc(state.name) + ' في ' + esc(D.title) + '</p>' +
      '<p class="qz-result-score">' + ar(score) + ' <span class="qz-result-total">من ' + ar(total) + '</span></p>' +
      '<p class="qz-result-percent">' + ar(pct) + '٪</p>' +
      '<p class="qz-result-message">' + (pct >= 85 ? "ممتاز، مستوى عالٍ جدًا." : pct >= 70 ? "جيد جدًا، محتاج تراجع الأسئلة اللي غلطت فيها." : pct >= 50 ? "مقبول، راجع المواضيع اللي نتيجتك فيها أقل." : "محتاج مراجعة الوحدة تاني قبل ما تعيد الاختبار.") + '</p>' +
      '<p class="qz-result-message">جاوبت صح من أول محاولة: ' + ar(firstTry) + ' من ' + ar(total) + '.</p></section>'));

    var g = el('<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">نتيجتك في كل موضوع</h2></div><div class="file-rows"></div></section>');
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
        ul.appendChild(el('<li><span class="qz-review-topic">' + esc(topicLabel(a.q.t)) + '</span><p class="qz-review-question">' + esc(a.q.q) + '</p><p class="qz-review-answer">الإجابة الصح: ' + esc(a.q.o[a.q.a]) + '</p></li>'));
      });
      card.appendChild(rv);
    }

    card.appendChild(el('<section class="file-group"><div class="qz-send"><a class="qz-btn qz-btn-primary qz-send-btn" href="' + wa + '" target="_blank" rel="noopener">ابعت نتيجتك للمستر على واتساب</a>' +
      '<p class="qz-hint">الزرار بيفتح واتساب برسالة فيها اسمك ودرجتك ونتيجتك في كل موضوع.</p>' +
      '<div class="qz-actions"><button class="qz-btn" id="qz-again" type="button">اعيد الاختبار من الأول</button></div></div></section>'));
    card.appendChild(el('<p class="file-closing">' + esc(D.closing || "") + '</p>'));
    card.querySelector("#qz-again").addEventListener("click", function () { prepare(); question(); });
    Voice.play("finish");
    window.scrollTo(0, 0);
  }

  function loadData(done, fail) {
    var src = (window.__VOICE_DATA__ || "./data.json");
    fetch(src, { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (d) { D = d; done(); })
      .catch(fail);
  }

  loadData(start, function () {
    app.innerHTML = '<div class="qz-loading qz-loading-error">مش قادر أحمّل أسئلة الاختبار. اتأكد من الاتصال وجرّب تحديث الصفحة.</div>';
  });
})();
