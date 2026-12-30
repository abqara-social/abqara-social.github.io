/* «شريط التفاعل» + «تحدي اليوم» على المنصة.

   الشريط فيه تلات مداخل واضحة (تحدي اليوم / إنجازاتي / لعبة المطابقة) وبيظهر
   في أول الصفحة الرئيسية، وكذلك فوق أقسام كل صف من صفوف الإعدادي التلاتة.
   تحدي اليوم سؤال بيتغير كل يوم من بنك أسئلة المنصة، بإجابة فورية وستريك
   محفوظ على جهاز الطالب. مفيش حسابات ولا أسماء. */
(function () {
  if (window.__abqaraEngage) return;
  window.__abqaraEngage = true;

  var ST = window.AbqaraStore;
  var D = window.ABQ_CHALLENGE;
  if (!ST || !D || !D.items || !D.items.length) return;

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }

  /* ---------- اختيار سؤال اليوم ---------- */
  var params = new URLSearchParams(location.search);
  var override = params.get('day') || params.get('d') || '';
  var testMode = !!override;

  function dayNumber() {
    var d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }
  var dayNum = dayNumber();
  if (override) {
    if (/^-?\d+$/.test(override)) dayNum += parseInt(override, 10);
    else {
      var p = override.split('-');
      if (p.length === 3) dayNum = Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
    }
  }
  var item = D.items[((dayNum * 7) + 11) % D.items.length];
  if (!item) return;

  function seededShuffle(arr, seed) {
    var a = arr.slice(), s = Math.abs(seed) % 2147483647 || 7;
    for (var i = a.length - 1; i > 0; i--) {
      s = (s * 16807) % 2147483647;
      var j = s % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  var opts = seededShuffle(item.o.map(function (t, i) { return { t: t, i: i }; }), dayNum + 13);

  var state = ST.read();
  var today = ST.dayKey();
  var answeredToday = !testMode && state.challenge.last === today && state.challenge.todayOk !== '';
  var wasRight = answeredToday ? !!state.challenge.todayOk : false;
  var testAnswered = null;

  var gradeLabel = (D.labels && D.labels[item.g]) || '';
  var unitLabel = (D.units && D.units[item.t]) || '';

  /* ---------- شريط التفاعل ---------- */
  var PREP_GRADE = /^الصف\s+(الأول|الثاني|الثالث)\s+الإعدادي$/;

  function streakChipText(n) {
    if (n > 0) return 'سلسلتك: ' + ar(n) + (n === 1 ? ' يوم' : ' أيام');
    return 'سلسلتك: ابدأ النهارده';
  }

  function statsHtml() {
    var s = ST.read();
    var n = ST.liveStreak(s);
    var info = ST.levelInfo(s.points);
    return '<span class="eng-bar-chip' + (n > 0 ? ' is-on' : '') + '">' + ST.svg('flame', 15) +
        '<span class="eng-bar-chip-text">' + esc(streakChipText(n)) + '</span></span>' +
      '<span class="eng-bar-chip is-pts">' + ST.svg('star', 15) +
        '<span class="eng-bar-chip-text">نقاطك: ' + ar(info.pts) + ' · ' + esc(info.level.name) + '</span></span>';
  }

  function buildBar() {
    var bar = document.createElement('nav');
    bar.className = 'eng-bar';
    bar.id = 'eng-bar';
    bar.setAttribute('dir', 'rtl');
    bar.setAttribute('aria-label', 'تحدي اليوم وإنجازاتي ولعبة المطابقة');
    bar.innerHTML =
      '<div class="eng-bar-head"><span class="eng-bar-kicker">خلّيها عادة</span>' +
        '<span class="eng-bar-hint">العب كل يوم واجمع نقاط</span></div>' +
      '<div class="eng-bar-grid">' +
        '<a class="eng-bar-item is-daily" href="/?go=chal" data-eng="chal">' +
          '<span class="eng-bar-ico">' + ST.svg('target', 20) + '</span>' +
          '<span class="eng-bar-name">تحدي اليوم</span>' +
          '<span class="eng-bar-sub">سؤال جديد كل يوم</span>' +
        '</a>' +
        '<a class="eng-bar-item" href="/achievements/">' +
          '<span class="eng-bar-ico">' + ST.svg('medal', 20) + '</span>' +
          '<span class="eng-bar-name">إنجازاتي</span>' +
          '<span class="eng-bar-sub">شاراتك ونقاطك</span>' +
        '</a>' +
        '<a class="eng-bar-item" href="/games/">' +
          '<span class="eng-bar-ico">' + ST.svg('gamepad', 20) + '</span>' +
          '<span class="eng-bar-name">لعبة المطابقة</span>' +
          '<span class="eng-bar-sub">٦٠ ثانية</span>' +
        '</a>' +
      '</div>' +
      '<p class="eng-bar-stats">' + statsHtml() + '</p>';

    var daily = bar.querySelector('[data-eng="chal"]');
    if (daily) daily.addEventListener('click', function (e) {
      var card = document.getElementById('eng-chal');
      if (card && document.querySelector('.grade-pick')) {
        e.preventDefault();
        try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        catch (err) { card.scrollIntoView(); }
        card.classList.add('is-flash');
        setTimeout(function () { card.classList.remove('is-flash'); }, 1400);
      }
    });
    return bar;
  }

  function refreshStats() {
    var bar = document.getElementById('eng-bar');
    if (!bar) return;
    var stats = bar.querySelector('.eng-bar-stats');
    if (stats) stats.innerHTML = statsHtml();
  }

  /* مكان الشريط: أول الرئيسية، أو فوق أقسام الصف */
  function barTarget() {
    var lead = document.querySelector('.vid-lead');
    var gp = lead ? lead.querySelector('.grade-pick') : null;
    if (lead && gp) return { host: lead, before: gp, compact: false };

    var scr = document.querySelector('.scr');
    if (scr) {
      var t = scr.querySelector('.scr-title');
      var name = t ? (t.textContent || '').replace(/\s+/g, ' ').trim() : '';
      if (PREP_GRADE.test(name)) {
        var grid = scr.querySelector('.tile-grid');
        var head = scr.querySelector('.scr-head');
        var before = grid || (head ? head.nextElementSibling : null);
        return { host: scr, before: before, compact: true };
      }
    }
    return null;
  }

  function syncBar() {
    var tgt = barTarget();
    var bar = document.getElementById('eng-bar');
    if (!tgt) { if (bar) bar.style.display = 'none'; return; }
    if (!bar || !document.body.contains(bar)) bar = buildBar();
    bar.style.display = '';
    if (bar.classList.contains('is-compact') !== !!tgt.compact) bar.classList.toggle('is-compact', !!tgt.compact);
    if (bar.parentNode !== tgt.host) tgt.host.insertBefore(bar, tgt.before || null);
    else if (tgt.before && bar.nextElementSibling !== tgt.before) tgt.host.insertBefore(bar, tgt.before);
    else if (!tgt.before && bar !== tgt.host.lastElementChild) tgt.host.appendChild(bar);
    refreshStats();
  }

  /* ---------- بناء كارت تحدي اليوم ---------- */
  function streakChip() {
    var n = testMode ? 0 : ST.liveStreak(ST.read());
    if (n > 0) return '<span class="eng-streak">' + ST.svg('flame', 15) + ar(n) + (n === 1 ? ' يوم' : ' أيام') + ' ورا بعض</span>';
    return '<span class="eng-streak is-off">' + ST.svg('flame', 15) + 'لسه مفيش سلسلة</span>';
  }

  function build() {
    var card = document.createElement('div');
    card.className = 'eng-card';
    card.id = 'eng-chal';
    card.setAttribute('dir', 'rtl');
    card.innerHTML =
      '<div class="eng-top"><span class="eng-kicker">تحدي اليوم</span>' + streakChip() + '</div>' +
      '<p class="eng-meta">' + esc(gradeLabel) + (unitLabel ? ' · ' + esc(unitLabel) : '') + '</p>' +
      '<p class="eng-q">' + esc(item.q) + '</p>' +
      '<div class="eng-opts" role="group" aria-label="اختر الإجابة"></div>' +
      '<div class="eng-slot"></div>';

    var box = card.querySelector('.eng-opts');
    var letters = ['أ', 'ب', 'ج', 'د', 'هـ'];
    opts.forEach(function (o, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'eng-opt';
      b.setAttribute('data-i', String(o.i));
      b.innerHTML = '<span class="eng-opt-letter">' + letters[k] + '</span>' +
        '<span class="eng-opt-text">' + esc(o.t) + '</span><span class="eng-opt-mark"></span>';
      b.addEventListener('click', function () { pick(o.i, box, card); });
      box.appendChild(b);
    });

    if (answeredToday) { box.setAttribute('data-done', '1'); paintResult(card, box, wasRight, { count: false }); }
    else if (testAnswered !== null) { box.setAttribute('data-done', '1'); paintResult(card, box, testAnswered, { test: true, count: false }); }
    return card;
  }

  function paintResult(card, box, ok, o) {
    o = o || {};
    var test = !!o.test;
    var btns = box.querySelectorAll('.eng-opt');
    Array.prototype.forEach.call(btns, function (b) {
      b.disabled = true;
      var isRight = Number(b.getAttribute('data-i')) === item.a;
      if (isRight) {
        b.classList.add('is-right');
        b.querySelector('.eng-opt-mark').textContent = 'صح';
      } else if (Number(b.getAttribute('data-i')) === pickIdx) {
        b.classList.add('is-wrong');
        b.querySelector('.eng-opt-mark').textContent = 'غلط';
      } else {
        b.classList.add('is-dim');
      }
    });

    var slot = card.querySelector('.eng-slot');
    slot.innerHTML = '';
    var fb = document.createElement('div');
    fb.className = 'eng-fb' + (ok ? '' : ' is-wrong');
    fb.innerHTML = '<p class="eng-fb-title">' + (ok ? ST.svg('check', 15) + 'إجابة صحيحة' : 'الإجابة الصح: ' + esc(item.o[item.a])) + '</p>' +
      '<p class="eng-fb-text">' + esc(item.w || '') + '</p>';
    slot.appendChild(fb);

    var newOnes = [];
    var got = 0;
    if (!test && o.count !== false) {
      var res = ST.answerChallenge(ok);
      newOnes = res.newBadges;
      got = res.points || 0;
      var chip = card.querySelector('.eng-streak');
      if (chip) {
        var n = res.streak;
        chip.className = 'eng-streak' + (n > 0 ? '' : ' is-off');
        chip.innerHTML = ST.svg('flame', 15) + (n > 0 ? ar(n) + (n === 1 ? ' يوم' : ' أيام') + ' ورا بعض' : 'لسه مفيش سلسلة');
      }
      refreshStats();
    }
    if (got > 0) {
      var pts = document.createElement('p');
      pts.className = 'eng-gain';
      pts.innerHTML = ST.svg('star', 15) + 'خدت +' + ar(got) + ' نقطة';
      slot.appendChild(pts);
    }
    if (newOnes.length) {
      var row = document.createElement('div');
      row.className = 'eng-newbadges';
      newOnes.forEach(function (id) {
        var b = ST.badgeInfo(id);
        if (!b) return;
        row.innerHTML += '<span class="eng-chip">' + ST.svg(b.icon, 15) + esc(b.name) + '</span>';
      });
      slot.appendChild(row);
    }
    var note = document.createElement('p');
    note.className = 'eng-note';
    note.textContent = 'سؤال جديد بكرة الصبح. الشارات والسلسلة والنقاط محفوظين على جهازك انت بس.';
    slot.appendChild(note);
  }

  var pickIdx = null;
  function pick(i, box, card) {
    if (box.getAttribute('data-done') === '1') return;
    box.setAttribute('data-done', '1');
    pickIdx = i;
    var ok = i === item.a;
    if (testMode) testAnswered = ok;
    paintResult(card, box, ok, { test: testMode, count: true });
  }

  /* ---------- التركيب في الصفحة (الصفحة الرئيسية بتتبني بالجافاسكريبت) ---------- */
  function place() {
    var lead = document.querySelector('.vid-lead');
    if (!lead) return false;
    var card = document.getElementById('eng-chal');
    if (card && card.parentNode) return true;
    if (!card) card = build();
    var gp = lead.querySelector('.grade-pick');
    if (gp && gp.parentNode === lead && gp.nextSibling) lead.insertBefore(card, gp.nextSibling);
    else if (gp && gp.parentNode === lead) lead.appendChild(card);
    else lead.appendChild(card);
    return true;
  }

  function syncVisibility() {
    var card = document.getElementById('eng-chal');
    if (!card) return;
    var home = !!document.querySelector('.grade-pick');
    card.style.display = home ? '' : 'none';
  }

  /* لو الطالب جه من شريط الصف على /?go=chal، ننزّل الصفحة لحد الكارت */
  function jumpToCard() {
    var h = (location.hash || '').toLowerCase();
    var wants = h === '#chal' || h === '#eng-chal' || params.get('go') === 'chal';
    if (!wants) return;
    var card = document.getElementById('eng-chal');
    if (!card) return;
    try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    catch (e) { card.scrollIntoView(); }
    card.classList.add('is-flash');
    setTimeout(function () { card.classList.remove('is-flash'); }, 1400);
  }

  var tries = 0, mo = null, pending = false;
  function tick() {
    if (tries++ > 120) return;
    if (!document.getElementById('eng-chal')) {
      var done = place();
      if (!done && tries < 120) setTimeout(tick, 250);
    }
  }

  function settle() {
    if (pending) return;
    pending = true;
    setTimeout(function () {
      pending = false;
      try { syncBar(); } catch (e) {}
      try { syncVisibility(); } catch (e) {}
      if (!document.getElementById('eng-chal') && document.querySelector('.vid-lead') && tries < 120) {
        tries++;
        try { place(); } catch (e) {}
      }
      try { jumpToCard(); } catch (e) {}
    }, 90);
  }

  function start() {
    syncBar();
    place();
    syncVisibility();
    if (!document.getElementById('eng-chal')) setTimeout(tick, 250);
    if (window.MutationObserver) {
      mo = new MutationObserver(settle);
      mo.observe(document.body, { childList: true, subtree: true });
    }
    setTimeout(jumpToCard, 400);
    setTimeout(function () { syncBar(); syncVisibility(); jumpToCard(); }, 1200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
