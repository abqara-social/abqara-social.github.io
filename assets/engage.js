/* «تحدي اليوم» على أول صفحة المنصة — سؤال بيتغير كل يوم من بنك أسئلة المنصة،
   إجابة فورية، وستريك محفوظ على جهاز الطالب. مفيش حسابات ولا أسماء. */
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

  /* ---------- بناء الكارت ---------- */
  function streakChip() {
    var n = testMode ? 0 : ST.liveStreak(ST.read());
    if (n > 0) return '<span class="eng-streak">' + ST.svg('flame', 15) + ar(n) + (n === 1 ? ' يوم' : ' أيام') + ' ورا بعض</span>';
    return '<span class="eng-streak is-off">' + ST.svg('flame', 15) + 'لسه مفيش ستريك</span>';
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
      '<div class="eng-slot"></div>' +
      '<div class="eng-foot">' +
        '<a class="eng-btn is-primary" href="/achievements/">' + ST.svg('medal', 16) + 'إنجازاتي<span class="eng-badge-count"></span></a>' +
        '<a class="eng-btn" href="/games/">' + ST.svg('gamepad', 16) + 'لعبة المطابقة</a>' +
      '</div>';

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
    else updateCount(card);
    return card;
  }

  function updateCount(card) {
    var span = card.querySelector('.eng-badge-count');
    if (!span) return;
    var n = Object.keys(ST.read().badges || {}).length;
    span.textContent = n ? ' (' + ar(n) + ')' : '';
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
    if (!test && o.count !== false) {
      var res = ST.answerChallenge(ok);
      newOnes = res.newBadges;
      var chip = card.querySelector('.eng-streak');
      if (chip) {
        var n = res.streak;
        chip.className = 'eng-streak' + (n > 0 ? '' : ' is-off');
        chip.innerHTML = ST.svg('flame', 15) + (n > 0 ? ar(n) + (n === 1 ? ' يوم' : ' أيام') + ' ورا بعض' : 'لسه مفيش ستريك');
      }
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
    note.textContent = 'سؤال جديد بكرة الصبح. الشارات والستريك محفوظين على جهازك انت بس.';
    slot.appendChild(note);
    updateCount(card);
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

  var tries = 0;
  function tick() {
    if (tries++ > 120) return;
    if (!document.getElementById('eng-chal')) {
      var done = place();
      if (!done && tries < 120) setTimeout(tick, 250);
    }
  }

  function start() {
    place();
    syncVisibility();
    if (!document.getElementById('eng-chal')) setTimeout(tick, 250);
    if (window.MutationObserver) {
      var mo = new MutationObserver(function () {
        if (tries > 120) { mo.disconnect(); return; }
        syncVisibility();
        if (!document.getElementById('eng-chal') && document.querySelector('.vid-lead')) {
          tries++;
          setTimeout(function () { if (!document.getElementById('eng-chal')) place(); syncVisibility(); }, 120);
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
