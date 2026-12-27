/* صفحة «إنجازاتي» — بتقرا من ذاكرة الجهاز بس (window.AbqaraStore). */
(function () {
  var ST = window.AbqaraStore, root = document.getElementById('ach');
  if (!ST || !root) return;
  var ar = ST.ar;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  function stat(label, value) {
    return '<div class="ach-stat"><dt>' + esc(label) + '</dt><dd>' + value + '</dd></div>';
  }

  function render() {
    var s = ST.read();
    var earned = Object.keys(s.badges || {});
    var streak = ST.liveStreak(s);
    var bestGame = 0;
    Object.keys(s.game.best || {}).forEach(function (g) { if (s.game.best[g] > bestGame) bestGame = s.game.best[g]; });

    var html = '';
    html += '<div class="ach-hero">' +
      stat('الشارات', ar(earned.length) + ' من ' + ar(ST.BADGES.length)) +
      stat('اختبارات خلّصتها', ar(s.quizzes)) +
      stat('ستريك تحدي اليوم', ar(streak) + (streak === 1 ? ' يوم' : ' أيام')) +
      stat('أحسن نتيجة في المطابقة', bestGame ? ar(bestGame) + ' نقطة' : '—') +
      '</div>';

    if (s.challenge.answered) {
      html += '<p class="file-caption" style="margin-top:12px">تحدي اليوم: جاوبت ' + ar(s.challenge.answered) +
        ' سؤال، صح منهم ' + ar(s.challenge.correct) + '. أحسن ستريك: ' + ar(s.streak.best) + ' يوم.</p>';
    }

    html += '<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">الشارات</h2><span class="file-group-label">' +
      (earned.length ? ar(earned.length) + ' شارة مفتوحة' : 'لسه مفتحتش ولا شارة') + '</span></div><div class="ach-grid">';

    ST.BADGES.forEach(function (b) {
      var got = s.badges[b.id];
      html += '<div class="ach-card ' + (got ? 'is-on' : 'is-locked') + '">' +
        '<span class="ach-ico">' + ST.svg(got ? b.icon : 'lock', 22) + '</span>' +
        '<div class="ach-body"><p class="ach-name">' + esc(b.name) + '</p>' +
        '<p class="ach-desc">' + esc(b.desc) + '</p>' +
        (got ? '<p class="ach-when">اتفتحت في ' + esc(got.date) + '</p>' : '') +
        '</div></div>';
    });
    html += '</div></section>';

    if (s.quizzes === 0 && s.challenge.answered === 0 && s.game.plays === 0) {
      html += '<section class="file-group"><div class="file-group-body"><p class="file-paragraph">لسه مبدأناش. افتح أي اختبار من المنصة، أو جاوب تحدي اليوم اللي على أول الصفحة، وهتلاقي شاراتك بتتفتح هنا.</p>' +
        '<p><a class="file-button compact" href="/">اختار صفك وابدأ</a></p></div></section>';
    }

    if (s.quizDays && s.quizDays.length) {
      html += '<p class="file-caption">آخر يوم خلّصت فيه اختبار: ' + esc(s.quizDays[s.quizDays.length - 1]) + '.</p>';
    }

    root.innerHTML = html;
  }

  render();

  var btn = document.getElementById('ach-reset');
  if (btn) btn.addEventListener('click', function () {
    if (window.confirm('هل تمسح كل الشارات والنتايج من الجهاز ده؟ مش هينفع ترجعها تاني.')) {
      ST.reset();
      render();
    }
  });
})();
