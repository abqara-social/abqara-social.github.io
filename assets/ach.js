/* صفحة «إنجازاتي» — بتقرا من ذاكرة الجهاز بس (window.AbqaraStore). */
(function () {
  var ST = window.AbqaraStore, root = document.getElementById('ach');
  if (!ST || !root) return;
  var ar = ST.ar;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  function stat(label, value) {
    return '<div class="ach-stat"><dt>' + esc(label) + '</dt><dd>' + value + '</dd></div>';
  }

  function levelBlock(info) {
    var nextLine = info.next
      ? 'فاضل ' + ar(info.toNext) + ' نقطة وتوصل لمستوى «' + esc(info.next.name) + '».'
      : 'أنت في أعلى مستوى على المنصة. كمّل وخلّي غيرك يوصل.';
    return '<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">مستواك</h2>' +
      '<span class="file-group-label">النقاط بتزيد مع كل نشاط</span></div>' +
      '<div class="ach-level">' +
        '<div class="ach-level-top"><p class="ach-level-name">' + esc(info.level.name) + '</p>' +
        '<span class="ach-level-pts">' + ar(info.pts) + ' نقطة</span></div>' +
        '<div class="ach-level-bar" role="img" aria-label="تقدمك للمستوى اللي بعده"><span style="width:' + info.pct + '%"></span></div>' +
        '<p class="ach-level-next">' + nextLine + '</p>' +
      '</div>' +
      '<p class="file-caption" style="margin-top:10px">إزاي بتكسب نقاط: ' + ar(ST.POINTS.perCorrect) + ' نقطة لكل إجابة صح في أي اختبار، ' +
        ar(ST.POINTS.challengeOk) + ' نقطة لو جاوبت تحدي اليوم صح (' + ar(ST.POINTS.challengeTry) + ' حتى لو غلط)، ونص نتيجة لعبة المطابقة. ' +
        'وسلسلتك بتزيد يوم كل ما تعمل نشاط (اختبار أو تحدي اليوم أو اللعبة)، ولو غبت يوم ترجع من الأول.</p>' +
      '</section>';
  }

  function render() {
    var s = ST.read();
    var earned = Object.keys(s.badges || {});
    var streak = ST.liveStreak(s);
    var info = ST.levelInfo(s.points);
    var bestGame = 0;
    Object.keys(s.game.best || {}).forEach(function (g) { if (s.game.best[g] > bestGame) bestGame = s.game.best[g]; });

    var html = '';
    html += '<div class="ach-hero">' +
      stat('نقاطي', ar(info.pts)) +
      stat('مستواي', esc(info.level.name)) +
      stat('سلسلتك', streak ? ar(streak) + (streak === 1 ? ' يوم' : ' أيام') : 'لسه ما بدأتش') +
      stat('الشارات', ar(earned.length) + ' من ' + ar(ST.BADGES.length)) +
      stat('اختبارات خلّصتها', ar(s.quizzes)) +
      stat('أحسن نتيجة في المطابقة', bestGame ? ar(bestGame) + ' نقطة' : '—') +
      '</div>';

    html += levelBlock(info);

    if (s.challenge.answered) {
      html += '<p class="file-caption" style="margin-top:12px">تحدي اليوم: جاوبت ' + ar(s.challenge.answered) +
        ' سؤال، صح منهم ' + ar(s.challenge.correct) + '. أحسن سلسلة: ' + ar(s.streak.best) + ' يوم.</p>';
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
