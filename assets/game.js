/* لعبة المطابقة — ٥ أزواج في ٦٠ ثانية، لكل صف من صفوف الإعدادي.
   الأسئلة والأجوبة كلها من منهج الصف ومن بنك أسئلة المنصة. */
(function () {
  var ST = window.AbqaraStore, root = document.getElementById('gm-root');
  if (!ST || !root) return;
  var ar = ST.ar;

  var DATA = {
    g1: {
      label: 'أولى إعدادي', icon: 'map', theme: 'إفريقيا ومصر القديمة',
      pairs: [
        { l: 'أعلى هضاب قارة إفريقيا', r: 'هضبة الحبشة' },
        { l: 'أعلى قمة جبلية في إفريقيا', r: 'كلمنجارو' },
        { l: 'أكبر جزر قارة إفريقيا', r: 'مدغشقر' },
        { l: 'أكبر دول إفريقيا مساحةً', r: 'الجزائر' },
        { l: 'المضيق اللي بتقترب عنده إفريقيا من أوروبا', r: 'مضيق جبل طارق' },
        { l: 'حضارة قامت على التجارة ومش مرتبطة بنهر النيل', r: 'قرطاج' },
        { l: 'مؤسس الأسرة الثالثة وصاحب الهرم المدرج', r: 'زوسر' },
        { l: 'أكبر أهرامات هضبة الجيزة بناه الملك', r: 'خوفو' },
        { l: 'الملك اللي عمله تمثال بجسم أسد ورأس إنسان', r: 'خفرع' },
        { l: 'العاصمة اللي اتخذها الهكسوس', r: 'أواريس' },
        { l: 'الملك اللي نقل العاصمة لـ إثيت تاوي', r: 'أمنمحات الأول' },
        { l: 'مؤسس الدولة الحديثة', r: 'أحمس الأول' },
        { l: 'المدينة اللي بقت مقر لجامعة سنكوري', r: 'تمبكتو' },
        { l: 'الأمير البرتغالي اللي بدأ اكتشاف إفريقيا', r: 'هنري الملاح' },
        { l: 'الرحالة المصري اللي عمل أربع رحلات نحو الجنوب', r: 'حرخوف' },
        { l: 'الملك اللي أرسل بعثة دارت حول إفريقيا في ثلاث سنوات', r: 'نخاو الثاني' },
        { l: 'اسم تجمع دول حوض النيل بالسواحلية ومعناه «الإخاء»', r: 'الأندوجو' },
        { l: 'المنابع الدائمة لنهر النيل', r: 'هضبة البحيرات الاستوائية' },
        { l: 'ثاني أكبر بحيرة طبيعية عذبة في العالم', r: 'بحيرة فيكتوريا' },
        { l: 'أول مدينة تمركزت فيها حضارة كوش قبل ما تنتقل لمروي', r: 'نبتة' },
        { l: 'الوزير اللي شيد هرم زوسر المدرج بسقارة', r: 'إيمحوتب' },
        { l: 'أول ملك كتب نصوص الأهرام على جدران حجرة الدفن', r: 'أوناس' },
        { l: 'الملك اللي بنى سد اللاهون عند مدخل بحيرة موريس', r: 'أمنمحات الثالث' },
        { l: 'الملك اللي بنى حصني سمنة وقمنة عند الجندل الثاني', r: 'سنوسرت الثالث' },
        { l: 'القناة اللي ربطت البحر الأحمر بالمتوسط عن طريق النيل', r: 'قناة سيزوستريس' },
        { l: 'الملك اللي قطع الإمدادات عن الهكسوس بحملة على كوش', r: 'كامس' },
        { l: 'الملك اللي اختار له إنيني وادي الملوك ليدفن فيه', r: 'تحتمس الأول' },
        { l: 'المعركة اللي أظهرت براعة تحتمس الثالث', r: 'مجدو' },
        { l: 'الملك اللي عقد أول معاهدة سلام دولية مسجلة في التاريخ', r: 'رمسيس الثاني' },
        { l: 'الغابة اللي بتمتد بين ١٠° شمالًا وجنوبًا في إفريقيا', r: 'الغابات المدارية المطيرة' },
        { l: 'الشجرة اللي بتتخلل حشائش السافانا', r: 'السنط' },
        { l: 'أول محطة وصلها الإسلام خارج شبه الجزيرة العربية', r: 'بلاد الحبشة' },
        { l: 'الرواق المخصص في الأزهر لطلاب الحبشة', r: 'رواق الجبرتية' },
        { l: 'القائد اللي فتح مصر وبنى أول جامع فيها', r: 'عمرو بن العاص' },
        { l: 'القائدان اللي كمّلوا فتح بلاد المغرب في العصر الأموي', r: 'عقبة بن نافع وموسى بن نصير' }
      ]
    },
    g2: {
      label: 'تانية إعدادي', icon: 'target', theme: 'آسيا وأوروبا',
      pairs: [
        { l: 'هضبة التبت معروفة باسم', r: 'سقف العالم' },
        { l: 'المضيق اللي بتقترب عنده آسيا من إفريقيا', r: 'باب المندب' },
        { l: 'أطول أنهار آسيا والثالث عالميًا', r: 'اليانجتسي' },
        { l: 'أول حضارة قامت في بلاد العراق القديم', r: 'السومرية' },
        { l: 'المدينة اللي اتخذها الأكاديون عاصمة', r: 'أكاد' },
        { l: 'المدينة اللي اتخذها الآشوريون عاصمة', r: 'آشور' },
        { l: 'المدينة السومرية المشهورة بزقورتها', r: 'أور' },
        { l: 'الكتابة المسمارية كانت بتتكتب على', r: 'ألواح طينية' },
        { l: 'الحشائش الطبيعية في أوراسيا اسمها', r: 'الاستبس' },
        { l: 'الصحراء اللي بتمتد في منغوليا وشمال الصين', r: 'صحراء الجوبي' },
        { l: 'القرية اللي أسس عندها الإسكندر مدينة الإسكندرية', r: 'راقودة' },
        { l: 'معبد أثينا المشهور بأعمدته الضخمة', r: 'البارثينون' },
        { l: 'أول إمبراطور روماني', r: 'أوكتافيوس' },
        { l: 'اللي دخل المسيحية مصر في القرن الأول', r: 'القديس مرقس' },
        { l: 'الشجرة اللي بتستخدم في صناعة الورق ليونة خشبها', r: 'الصنوبر' }
      ]
    },
    g3: {
      label: 'تالتة إعدادي', icon: 'medal', theme: 'العالم الجديد ومحمد علي والحركة الوطنية',
      pairs: [
        { l: 'أطول سلسلة جبلية في العالم', r: 'غرب أمريكا الجنوبية' },
        { l: 'الهضبة اللي بتشغل ثلثي مساحة أستراليا', r: 'هضبة غرب أستراليا' },
        { l: 'أكبر هضاب أمريكا الجنوبية', r: 'هضبة البرازيل' },
        { l: 'أشهر آثار حضارة المايا في المكسيك', r: 'هرم كوكولكان' },
        { l: 'اللي وصل جزر البهاما وهو فاكر إنه وصل آسيا', r: 'كريستوفر كولومبوس' },
        { l: 'اللي أعلن تبعية الساحل الشرقي لأستراليا لبريطانيا', r: 'جيمس كوك' },
        { l: 'المعركة اللي دُمّر فيها الأسطول المصري سنة ١٨٢٧م', r: 'نافارين' },
        { l: 'اللي منح امتياز حفر قناة السويس', r: 'محمد سعيد باشا' },
        { l: 'أهم محصول نقدي اتوسع محمد علي في زراعته', r: 'القطن طويل التيلة' },
        { l: 'أكبر غابة مطيرة في العالم «رئة العالم»', r: 'غابات الأمازون' },
        { l: 'أكبر بحيرة عذبة في العالم مساحةً', r: 'سوبيريور' },
        { l: 'أكثر الصحاري جفافًا في العالم', r: 'أتاكاما' },
        { l: 'جريدة مصطفى كامل سنة ١٩٠٠م', r: 'اللواء' },
        { l: 'اللي رأس الحزب الوطني بعد مصطفى كامل', r: 'محمد فريد' },
        { l: 'مكان نفي أحمد عرابي وزملاؤه', r: 'السيلان' },
        { l: 'ديوان الجهادية بقى اسمه اليوم', r: 'وزارة الدفاع' },
        { l: 'المستكشف اللي قال إن الأرض الجديدة عالم جديد', r: 'أميريجو فسبوتشي' },
        { l: 'المضيق اللي عبره ماجلان عند جنوب أمريكا الجنوبية', r: 'مضيق ماجلان' },
        { l: 'السهول اللي بين الأبلاش وروكي وبيسير بيها المسيسيبي', r: 'السهول الوسطى' },
        { l: 'أكبر جزيرة في قارة أمريكا الشمالية', r: 'جرينلاند' },
        { l: 'أطول أنهار أمريكا الشمالية واللي بيصب في خليج المكسيك', r: 'نهر المسيسيبي' },
        { l: 'اللغة اللي استخدمها الإنكا وانتقلت شفهيًا لحد اليوم', r: 'الكيتشوا' },
        { l: 'الحيوان اللي استخدمه الإنكا في النقل', r: 'اللاما' },
        { l: 'نظام رياضي استخدمه الإنكا لتوثيق المعلومات', r: 'الكيبو' },
        { l: 'الحضارة اللي بنت مدينة ماتشو بيتشو في بيرو', r: 'الإنكا' },
        { l: 'طريقة الكتابة اللي استخدمها المايا على جدران معابدهم', r: 'الكتابة التصويرية' },
        { l: 'سنة الفرمان العثماني بتولية محمد علي حكم مصر', r: '١٨٠٥م' },
        { l: 'الزعيمان اللي قادا الزعامة الشعبية لمحمد علي', r: 'عمر مكرم والشيخ عبد الله الشرقاوي' },
        { l: 'الترعة اللي حفرها محمد علي', r: 'ترعة المحمودية' },
        { l: 'اللي درّب الجيش المصري الجديد في عهد محمد علي', r: 'ضباط فرنسيون' },
        { l: 'الخديو اللي باع نصيب مصر من أسهم قناة السويس لإنجلترا', r: 'الخديو إسماعيل' },
        { l: 'التاريخ اللي ضرب فيه الأسطول البريطاني مدينة الإسكندرية', r: '١١ يوليو ١٨٨٢م' },
        { l: 'المعركة اللي اتُهزم فيها الجيش المصري ١٣ سبتمبر ١٨٨٢', r: 'التل الكبير' },
        { l: 'الوزارة اللي جت بعد استقالة شريف باشا', r: 'وزارة البارودي' },
        { l: 'الوسيلة اللي علّم بيها محمد فريد الفقراء مجانًا', r: 'المدارس الليلية' }
      ]
    }
  };

  var ROUND_SECONDS = 60, PAIRS = 5, PER_MATCH = 20, PER_WRONG = 5;
  var st = { grade: null, pairs: [], left: [], right: [], selL: -1, selR: -1, matched: 0, score: 0, mistakes: 0, time: ROUND_SECONDS, timer: null, done: false };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* التايمر بأرقام لاتينية: الرقم ٥ العربي في الخط ده بيتقري زي ٠،
     فكان الطالب يشوف ٠:٥٩ ويحسبها ٩ ثواني. الباقي كله بيفضل عربي. */
  function clock(s) {
    s = Math.max(0, Math.ceil(s));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ':' + (r < 10 ? '0' + r : r);
  }

  function gradesScreen() {
    stopTimer();
    var s = ST.read();
    var html = '<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">اختار صفك</h2>' +
      '<span class="file-group-label">٥ أزواج في ٦٠ ثانية</span></div><div class="gm-grades">';
    Object.keys(DATA).forEach(function (g) {
      var best = (s.game.best || {})[g] || 0;
      html += '<button class="gm-grade" type="button" data-grade="' + g + '">' +
        '<span class="gm-ico">' + ST.svg(DATA[g].icon, 21) + '</span>' +
        '<span>' + esc(DATA[g].label) + '<br><span class="gm-best" style="margin:0">' + esc(DATA[g].theme) + '</span></span>' +
        '<span class="gm-best">' + (best ? 'أحسن: ' + ar(best) : 'لسه ما لعبتش') + '</span>' +
        '</button>';
    });
    html += '</div></section>' +
      '<section class="file-group"><div class="file-group-head"><h2 class="file-group-title">طريقة اللعب</h2></div>' +
      '<ul class="file-bullets">' +
      '<li>دوس على السؤال اللي في العمود اليمين، وبعدها الإجابة اللي بيطابقها من العمود الشمال.</li>' +
      '<li>كل مطابقة صح = ٢٠ نقطة. كل غلطة تنقّص ٥ نقط.</li>' +
      '<li>لما تخلّص الخمسة، الثواني اللي فاضلة بتتضاف على نقطك.</li>' +
      '<li>لو جبت ١٠٠ نقطة أو أكتر بتاخد شارة «بطل المطابقة».</li>' +
      '</ul></section>';
    root.innerHTML = html;
  }

  function startRound(g) {
    stopTimer();
    var pairs = shuffle(DATA[g].pairs).slice(0, PAIRS);
    st = {
      grade: g, pairs: pairs,
      left: pairs.map(function (p, i) { return { i: i, t: p.l }; }),
      right: shuffle(pairs.map(function (p, i) { return { i: i, t: p.r }; })),
      selL: -1, selR: -1, matched: 0, score: 0, mistakes: 0,
      time: ROUND_SECONDS, timer: null, done: false
    };
    renderRound();
    st.timer = setInterval(function () {
      st.time -= 0.1;
      if (st.time <= 0) { st.time = 0; endRound(); return; }
      var t = root.querySelector('.gm-time');
      if (t) {
        t.innerHTML = clock(st.time);
        t.classList.toggle('is-low', st.time <= 15);
      }
    }, 100);
  }

  function stopTimer() { if (st.timer) { clearInterval(st.timer); st.timer = null; } }

  function renderRound() {
    var html = '<section class="gm-panel">' +
      '<div class="gm-bar"><span class="gm-score">النقط: ' + ar(st.score) + '</span>' +
      '<span class="gm-time">' + clock(st.time) + '</span></div>' +
      '<div class="gm-progress"><span style="width:' + Math.round((st.matched / PAIRS) * 100) + '%"></span></div>' +
      '<div class="gm-cols">' +
      '<div class="gm-col" data-side="l">' + st.left.map(function (o) {
        return '<button class="gm-item" type="button" data-side="l" data-i="' + o.i + '">' + esc(o.t) + '</button>';
      }).join('') + '</div>' +
      '<div class="gm-col" data-side="r">' + st.right.map(function (o) {
        return '<button class="gm-item" type="button" data-side="r" data-i="' + o.i + '">' + esc(o.t) + '</button>';
      }).join('') + '</div>' +
      '</div>' +
      '<p class="gm-hint">دوس على السؤال اللي على اليمين، وبعدها الإجابة اللي بيطابقها من الشمال. الصف: ' + esc(DATA[st.grade].label) + '.</p>' +
      '</section>';
    root.innerHTML = html;
  }

  function updateScoreLine() {
    var s = root.querySelector('.gm-score');
    if (s) s.textContent = 'النقط: ' + ar(st.score);
    var p = root.querySelector('.gm-progress > span');
    if (p) p.style.width = Math.round((st.matched / PAIRS) * 100) + '%';
  }

  function btn(side, i) {
    return root.querySelector('.gm-item[data-side="' + side + '"][data-i="' + i + '"]');
  }

  function onItem(el) {
    if (st.done) return;
    if (el.classList.contains('is-done')) return;
    var side = el.getAttribute('data-side'), i = Number(el.getAttribute('data-i'));

    if (side === 'l') {
      if (st.selL === i) { el.classList.remove('is-pick'); st.selL = -1; return; }
      var prevL = btn('l', st.selL);
      if (prevL) prevL.classList.remove('is-pick');
      st.selL = i; el.classList.add('is-pick');
    } else {
      if (st.selR === i) { el.classList.remove('is-pick'); st.selR = -1; return; }
      var prevR = btn('r', st.selR);
      if (prevR) prevR.classList.remove('is-pick');
      st.selR = i; el.classList.add('is-pick');
    }
    if (st.selL > -1 && st.selR > -1) check();
  }

  function check() {
    var l = btn('l', st.selL), r = btn('r', st.selR);
    var ok = st.selL === st.selR;
    if (ok) {
      l.classList.remove('is-pick'); r.classList.remove('is-pick');
      l.classList.add('is-done'); r.classList.add('is-done');
      st.matched += 1;
      st.score += PER_MATCH;
      st.selL = -1; st.selR = -1;
      updateScoreLine();
      if (st.matched === PAIRS) setTimeout(endRound, 420);
    } else {
      st.mistakes += 1;
      st.score = Math.max(0, st.score - PER_WRONG);
      updateScoreLine();
      l.classList.remove('is-pick'); r.classList.remove('is-pick');
      l.classList.add('is-wrong'); r.classList.add('is-wrong');
      var a = l, b = r;
      st.selL = -1; st.selR = -1;
      setTimeout(function () {
        if (a) a.classList.remove('is-wrong');
        if (b) b.classList.remove('is-wrong');
      }, 360);
    }
  }

  function endRound() {
    if (st.done) return;
    st.done = true;
    stopTimer();
    var bonus = st.matched === PAIRS ? Math.max(0, Math.floor(st.time)) : 0;
    var total = st.score + bonus;
    var res = ST.addGame(st.grade, total);
    var allDone = st.matched === PAIRS;
    var html = '<section class="gm-panel">' +
      '<div class="gm-end">' +
      '<p class="gm-end-title">' + (allDone ? 'خلّصتها كلها' : 'خلص الوقت') + '</p>' +
      '<p class="gm-end-line">مطابقات صح: ' + ar(st.matched) + ' من ' + ar(PAIRS) +
      ' · غلطات: ' + ar(st.mistakes) +
      (bonus ? ' · بونص وقت: +' + ar(bonus) : '') + '</p>' +
      '<p class="gm-end-title" style="margin-top:8px">نقطك: ' + ar(total) + '</p>' +
      '<p class="gm-end-line">أحسن نتيجة ليك في ' + esc(DATA[st.grade].label) + ': ' + ar(res.best) + ' نقطة.</p>' +
      (res.points ? '<p class="gm-end-line">' + ST.svg('star', 15) + ' خدت +' + ar(res.points) + ' نقطة · رصيدك ' + ar(res.total) + (res.level ? ' (' + esc(res.level.name) + ')' : '') + '</p>' : '') +
      (res.newBadges.length ? '<p class="gm-end-line">' + ST.svg('gamepad', 15) + ' خدت شارة «بطل المطابقة»!</p>' : '') +
      '<div class="gm-actions">' +
      '<button class="eng-btn is-primary" type="button" data-act="again">العب تاني</button>' +
      '<button class="eng-btn" type="button" data-act="grades">غيّر الصف</button>' +
      '<a class="eng-btn" href="/achievements/">إنجازاتي</a>' +
      '</div></div></section>';
    root.innerHTML = html;
  }

  root.addEventListener('click', function (e) {
    var g = e.target.closest('[data-grade]');
    if (g) { startRound(g.getAttribute('data-grade')); return; }
    var act = e.target.closest('[data-act]');
    if (act) {
      if (act.getAttribute('data-act') === 'again') startRound(st.grade);
      else gradesScreen();
      return;
    }
    var item = e.target.closest('.gm-item');
    if (item) onItem(item);
  });

  gradesScreen();
})();
