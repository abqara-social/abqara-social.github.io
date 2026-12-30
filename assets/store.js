/* ذاكرة الجهاز — شارات وإنجازات وتحدي اليوم ولعبة المطابقة وسلسلة الأيام والنقاط.
   كل حاجة بتتحفظ على جهاز الطالب نفسه (localStorage). مفيش حسابات،
   ومفيش أسماء ولا درجات بتطلع على النت.

   الترقية: البيانات القديمة (v1) بتتقرا زي ما هي وبيتضاف عليها النقاط،
   فمفيش طالب بيخسر شاراته أو سلسلته أو نتايجه. */
(function () {
  if (window.AbqaraStore) return;

  var KEY = 'abqara_engage_v1';
  var VERSION = 2;
  var AR = '٠١٢٣٤٥٦٧٨٩';

  /* نقاط كل نشاط */
  var PTS = {
    perCorrect: 10,      /* كل إجابة صح في أي اختبار */
    challengeOk: 30,     /* تحدي اليوم صح */
    challengeTry: 10,    /* تحدي اليوم حتى لو غلط */
    gameDiv: 2           /* نقاط المطابقة = نتيجتك ÷ ٢ */
  };

  /* المستويات: مبتدئ / متقدم / عبقري */
  var LEVELS = [
    { id: 'beginner', name: 'مبتدئ', min: 0 },
    { id: 'advanced', name: 'متقدم', min: 500 },
    { id: 'genius', name: 'عبقري', min: 1500 }
  ];

  /* أيقونات SVG صغيرة بدل الإيموجي، عشان تطلع زي ما هي على كل موبايل */
  var ICONS = {
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 5H5v1.5A3.5 3.5 0 0 0 8.5 10"/><path d="M16 5h3v1.5A3.5 3.5 0 0 1 15.5 10"/><path d="M12 13v4"/><path d="M9 20h6"/><path d="M10 20v-3h4v3"/>',
    bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/>',
    map: '<path d="M9 3 3 5v16l6-2 6 2 6-2V3l-6 2-6-2Z"/><path d="M9 3v16"/><path d="M15 5v16"/>',
    repeat: '<path d="M17 2l3 3-3 3"/><path d="M20 5H8a5 5 0 0 0-5 5v1"/><path d="M7 22l-3-3 3-3"/><path d="M4 19h12a5 5 0 0 0 5-5v-1"/>',
    flame: '<path d="M12 3c3 2.5 5 5 5 8a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.4 1 1 1.6 2 2 0-2 .4-3.8 1-5.5Z"/>',
    gamepad: '<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4"/><path d="M5 12h4"/><circle cx="16" cy="11" r="1"/><circle cx="18.5" cy="13.5" r="1"/>',
    medal: '<circle cx="12" cy="15" r="6"/><path d="M9 9.5 7 2"/><path d="M15 9.5 17 2"/>',
    lock: '<rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    check: '<path d="m5 13 4 4 10-10"/>',
    star: '<path d="m12 3.6 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z"/>'
  };

  var BADGES = [
    { id: 'precise', name: 'دقيق', icon: 'target', desc: 'تجيب ٩٠٪ أو أكتر في اختبار.' },
    { id: 'perfect', name: 'متفوّق', icon: 'trophy', desc: 'تجيب الدرجة كاملة في اختبار.' },
    { id: 'fast', name: 'سريع', icon: 'bolt', desc: 'تخلّص اختبار في أقل من ٢٠ ثانية للسؤال.' },
    { id: 'maps', name: 'خبير الخرائط والصور', icon: 'map', desc: 'تجاوب كل أسئلة الخريطة والصور صح في اختبار واحد.' },
    { id: 'persist', name: 'مثابر', icon: 'repeat', desc: 'تخلّص ٥ اختبارات على المنصة.' },
    { id: 'streak3', name: 'مستمر', icon: 'flame', desc: 'تعمل نشاط ٣ أيام ورا بعض.' },
    { id: 'game', name: 'بطل المطابقة', icon: 'gamepad', desc: 'تجيب ١٠٠ نقطة أو أكتر في لعبة المطابقة.' }
  ];

  function svg(name, size) {
    var body = ICONS[name] || ICONS.target;
    var s = size || 16;
    return '<svg class="eng-svg" viewBox="0 0 24 24" width="' + s + '" height="' + s +
      '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      body + '</svg>';
  }

  function fresh() {
    return {
      v: VERSION, badges: {}, quizzes: 0, quizDays: [], best: {},
      streak: { cur: 0, best: 0, last: '' },
      challenge: { answered: 0, correct: 0, last: '', todayOk: '' },
      game: { plays: 0, best: {} },
      points: 0
    };
  }

  function read() {
    var s;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
    var d = fresh();
    if (!s || typeof s !== 'object') return d;
    d.badges = s.badges || {};
    d.quizzes = s.quizzes || 0;
    d.quizDays = s.quizDays || [];
    d.best = s.best || {};
    d.streak = s.streak || d.streak;
    d.challenge = s.challenge || d.challenge;
    d.game = s.game || d.game;
    /* الترقية من غير ما نضيّع تقدّم حد: النقاط بتظهر من النسخة دي وبتبدأ من صفر،
       وكل حاجة تانية (شارات، ستريك، نتايج) زي ما هي */
    d.points = typeof s.points === 'number' && s.points >= 0 ? s.points : 0;
    d.v = VERSION;
    return d;
  }

  function write(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    return s;
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function addDays(key, n) {
    var p = String(key).split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dayKey(d);
  }

  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }

  function award(s, id) {
    if (s.badges[id]) return false;
    s.badges[id] = { date: dayKey(), n: 1 };
    return true;
  }

  function badgeInfo(id) {
    for (var i = 0; i < BADGES.length; i++) if (BADGES[i].id === id) return BADGES[i];
    return null;
  }

  /* الستريك الحالي: بيتحسب صفر لو آخر يوم بعيد عن النهارده أو إمبارح */
  function liveStreak(s) {
    var today = dayKey();
    if (!s.streak.last) return 0;
    if (s.streak.last === today || s.streak.last === addDays(today, -1)) return s.streak.cur;
    return 0;
  }

  /* أي نشاط (اختبار أو تحدي اليوم أو اللعبة) بيزوّد السلسلة مرة واحدة في اليوم */
  function touchToday(s) {
    var today = dayKey();
    if (s.streak.last === today) return false;
    s.streak.cur = (s.streak.last === addDays(today, -1)) ? (s.streak.cur + 1) : 1;
    if (s.streak.cur > s.streak.best) s.streak.best = s.streak.cur;
    s.streak.last = today;
    return true;
  }

  function addPoints(s, n) {
    n = Math.max(0, Math.round(n || 0));
    s.points = (s.points || 0) + n;
    return n;
  }

  function levelOf(pts) {
    var lv = LEVELS[0];
    for (var i = 0; i < LEVELS.length; i++) if (pts >= LEVELS[i].min) lv = LEVELS[i];
    return lv;
  }

  function levelInfo(pts) {
    pts = Math.max(0, Math.round(pts || 0));
    var lv = levelOf(pts), next = null;
    for (var i = 0; i < LEVELS.length; i++) {
      if (LEVELS[i].min > pts) { next = LEVELS[i]; break; }
    }
    var span = next ? (next.min - lv.min) : 0;
    var done = next ? (pts - lv.min) : 1;
    return {
      pts: pts,
      level: lv,
      next: next,
      toNext: next ? (next.min - pts) : 0,
      pct: next ? Math.max(0, Math.min(100, Math.round((done / span) * 100))) : 100
    };
  }

  window.AbqaraStore = {
    BADGES: BADGES,
    LEVELS: LEVELS,
    POINTS: PTS,
    badgeInfo: badgeInfo,
    svg: svg,
    read: read,
    write: write,
    dayKey: dayKey,
    addDays: addDays,
    ar: ar,
    liveStreak: liveStreak,
    levelOf: levelOf,
    levelInfo: levelInfo,

    /* معلومات النقاط والمستوى للطالب الحالي */
    points: function () { return levelInfo(read().points); },

    award: function (id) {
      var s = read();
      var isNew = award(s, id);
      write(s);
      return isNew;
    },

    /* إجابة تحدي اليوم: ok = صح ولا غلط */
    answerChallenge: function (ok) {
      var s = read(), today = dayKey();
      var out = { newBadges: [], streak: 0, first: false, points: 0 };
      var firstToday = s.challenge.last !== today;
      var skipped = !firstToday && (s.challenge.todayOk === '' || s.challenge.todayOk === null || typeof s.challenge.todayOk === 'undefined');

      if (firstToday || skipped) {
        if (firstToday) touchToday(s);
        s.challenge.last = today;
        s.challenge.todayOk = ok ? 1 : 0;
        s.challenge.answered += 1;
        if (ok) s.challenge.correct += 1;
        out.first = true;
        out.points = addPoints(s, ok ? PTS.challengeOk : PTS.challengeTry);
        if (s.streak.cur >= 3 && award(s, 'streak3')) out.newBadges.push('streak3');
      }
      out.streak = liveStreak(s);
      out.total = s.points;
      out.level = levelInfo(s.points).level;
      write(s);
      return out;
    },

    /* نتيجة اختبار: pct, secs, count, correct, maps{total,right}, slug, title */
    addQuiz: function (r) {
      var s = read(), out = { newBadges: [], points: 0 };
      var today = dayKey();
      s.quizzes += 1;
      if (s.quizDays.indexOf(today) < 0) s.quizDays.push(today);
      touchToday(s);
      var slug = r.slug || 'quiz';
      if (!s.best[slug] || r.pct > s.best[slug].pct) s.best[slug] = { pct: r.pct, date: today };

      var correct = typeof r.correct === 'number' && r.correct >= 0
        ? r.correct
        : Math.round(((r.pct || 0) / 100) * (r.count || 0));
      out.points = addPoints(s, correct * PTS.perCorrect);

      if (r.pct >= 90 && award(s, 'precise')) out.newBadges.push('precise');
      if (r.pct >= 100 && award(s, 'perfect')) out.newBadges.push('perfect');
      if (r.count >= 10 && r.secs && (r.secs / r.count) <= 20 && award(s, 'fast')) out.newBadges.push('fast');
      if (r.maps && r.maps.total >= 2 && r.maps.right === r.maps.total && award(s, 'maps')) out.newBadges.push('maps');
      if (s.quizzes >= 5 && award(s, 'persist')) out.newBadges.push('persist');
      if (s.streak.cur >= 3 && award(s, 'streak3')) out.newBadges.push('streak3');

      write(s);
      out.state = s;
      out.total = s.points;
      out.level = levelInfo(s.points).level;
      out.streak = liveStreak(s);
      return out;
    },

    addGame: function (grade, score) {
      var s = read(), out = { newBadges: [], best: 0, points: 0 };
      s.game.plays += 1;
      if (!s.game.best[grade] || score > s.game.best[grade]) s.game.best[grade] = score;
      out.best = s.game.best[grade];
      touchToday(s);
      out.points = addPoints(s, Math.round((score || 0) / PTS.gameDiv));
      if (score >= 100 && award(s, 'game')) out.newBadges.push('game');
      if (s.streak.cur >= 3 && award(s, 'streak3')) out.newBadges.push('streak3');
      write(s);
      out.state = s;
      out.total = s.points;
      out.level = levelInfo(s.points).level;
      out.streak = liveStreak(s);
      return out;
    },

    reset: function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
    }
  };
})();
