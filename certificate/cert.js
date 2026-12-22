/* شهادة تقدير — بتقرا بيانات الطالب من اللينك وتملا الشهادة */
(function () {
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  function toAr(v) {
    return String(v == null ? '' : v).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }
  function clean(v, max) {
    var s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
    if (max && s.length > max) s = s.slice(0, max).trim() + '…';
    return s;
  }
  function cleanNumber(v, max) {
    var s = clean(v, 16);
    if (!/^\d{1,6}$/.test(s)) return '';
    var n = Number(s);
    if (!Number.isSafeInteger(n) || n < 0 || n > max) return '';
    return String(n);
  }

  /* بيانات الشهادة في الـ fragment، فتفضل داخل المتصفح ولا تُرسل مع الطلب. */
  var q = new URLSearchParams((location.hash || '').replace(/^#/, ''));
  var name = clean(q.get('name'), 70);
  var quiz = clean(q.get('quiz'), 150);
  var grade = clean(q.get('grade'), 70);
  var score = cleanNumber(q.get('score'), 100000);
  var total = cleanNumber(q.get('total'), 100000);
  var pct = cleanNumber(q.get('pct'), 100);
  var dateParam = q.get('date');

  /* امسح البيانات من شريط العنوان ومن مدخل الهيستوري بعد قراءتها. */
  if (location.search || location.hash) {
    try { history.replaceState(history.state, '', location.pathname); }
    catch (e) { location.replace(location.pathname); }
  }
  if (!total || Number(total) === 0 || (score && Number(score) > Number(total))) {
    score = '';
    total = '';
  }

  /* الاسم */
  var elStudent = document.getElementById('student');
  if (name) elStudent.textContent = name;
  else elStudent.classList.add('is-empty');

  /* الصف والاختبار */
  document.getElementById('grade').textContent = grade || '—';
  document.getElementById('quiz').textContent = quiz || '—';

  /* الدرجة */
  var scoreText = '—';
  if (score && total && pct) scoreText = toAr(score) + ' من ' + toAr(total) + '  —  ' + toAr(pct) + '٪';
  else if (score && total) scoreText = toAr(score) + ' من ' + toAr(total);
  else if (pct) scoreText = toAr(pct) + '٪';
  document.getElementById('score').textContent = scoreText;

  /* التاريخ */
  var d = new Date();
  if (dateParam) {
    var parsed = new Date(dateParam);
    if (!isNaN(parsed.getTime())) d = parsed;
  }
  document.getElementById('date').textContent = toAr(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ' ' + toAr(d.getFullYear());


  /* ---------- تصغير تلقائي لو المحتوى أطول من صفحة A4 ---------- */
  function autoFit() {
    var content = document.querySelector('.content');
    var classes = ['', 'compact', 'compact2'];
    for (var i = 0; i < classes.length; i++) {
      document.body.classList.remove('compact', 'compact2');
      if (classes[i]) document.body.classList.add(classes[i]);
      content.style.transform = '';
      if (content.scrollHeight <= content.clientHeight + 1) return;
    }
    var s = content.clientHeight / content.scrollHeight;
    content.style.transformOrigin = 'top center';
    content.style.transform = 'scale(' + Math.max(0.8, s).toFixed(4) + ')';
  }
  autoFit();
  window.addEventListener('load', autoFit);
  window.addEventListener('resize', function () { autoFit(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(autoFit);

  if (!name) { var pn = document.getElementById('preview-note'); if (pn) pn.hidden = false; }

  /* ---------- المعاينة على مقاس الشاشة ---------- */
  var frame = document.getElementById('frame');
  var sheet = document.getElementById('sheet');
  var A4W = 210 * 96 / 25.4; /* ٧٩٣٫٧ بكسل */

  function fit() {
    if (document.body.classList.contains('exporting')) return;
    var avail = document.documentElement.clientWidth - 16;
    var s = Math.min(1, avail / A4W);
    frame.style.setProperty('--s', s);
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', fit);
  fit();

  /* ---------- الطباعة / حفظ PDF ---------- */
  document.getElementById('btn-pdf').addEventListener('click', function () {
    window.print();
  });

  /* ---------- حفظ صورة PNG ---------- */
  var btnPng = document.getElementById('btn-png');
  btnPng.addEventListener('click', function () {
    if (!window.html2canvas) { window.print(); return; }
    var old = btnPng.textContent;
    btnPng.disabled = true;
    btnPng.textContent = 'بنجهز الصورة…';

    document.body.classList.add('exporting');
    frame.style.setProperty('--s', 1);
    sheet.style.transform = 'none';
    var scrollY = window.scrollY;
    window.scrollTo(0, 0);

    var done = function () {
      document.body.classList.remove('exporting');
      sheet.style.transform = '';
      btnPng.disabled = false;
      btnPng.textContent = old;
      fit();
      window.scrollTo(0, scrollY);
    };

    var go = function () {
      window.html2canvas(sheet, {
        scale: 3,
        backgroundColor: '#FDFAF1',
        useCORS: true,
        logging: false,
        width: sheet.offsetWidth,
        height: sheet.offsetHeight,
        windowWidth: sheet.offsetWidth,
        windowHeight: sheet.offsetHeight
      }).then(function (canvas) {
        canvas.toBlob(function (blob) {
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = 'شهادة-' + (name || 'طالب') + '.png';
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
          done();
        }, 'image/png');
      }).catch(function () {
        done();
        window.print();
      });
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { setTimeout(go, 60); });
    } else {
      setTimeout(go, 120);
    }
  });
})();
