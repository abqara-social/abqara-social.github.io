/* إحصائيات منصة العباقرة في الدراسات الاجتماعية
   الأرقام بتتقرأ من عدّاد GoatCounter مباشرة وقت فتح الصفحة.
   التوكن اللي تحت صلاحيته الوحيدة: قراءة إحصائيات موقع abqara.goatcounter.com
   (مفيش كتابة، مفيش تعديل، مفيش أي بيانات عن الطلاب). لو احتاج تغييره،
   اعمله من GoatCounter → API وبدّله هنا في السطر اللي بعده. */
(function () {
  'use strict';

  var SITE = 'https://abqara.goatcounter.com';
  var TOKEN = '1l7wd6o1qq9ryy2qffq994892el1spd8ldq90hl41q852895u';
  var TZ = 'Africa/Cairo';
  var CACHE_KEY = 'abqara-stats-v1';

  var VIDEO_TITLES = {
    'old-kingdom-16x9-B8K4N2QT.mp4': { t: 'ملوك الدولة القديمة وأعمالهم', g: 'أولى إعدادي' },
    'middle-kingdom-16x9-T4BQ7M2K.mp4': { t: 'عصر الدولة الوسطى', g: 'أولى إعدادي' },
    'ecosystems-africa-16x9-R7K3M9QZ.mp4': { t: 'النظم البيئية في قارة إفريقيا', g: 'أولى إعدادي' },
    'unit1-world-16x9-Y5LN2D9S.mp4': { t: 'الملامح الطبيعية والحضارية لقارات العالم الجديد', g: 'تالتة إعدادي' },
    'mustafa-kamel-2GMD6GX7.mp4': { t: 'كفاح مصطفى كامل', g: 'تالتة إعدادي' },
    'mohamed-farid-16x9-R3TK8W6Q.mp4': { t: 'محمد فريد: كفاحه داخل مصر وخارجها', g: 'تالتة إعدادي' },
    'lesson-mali-16x9-H6YN5V2C.mp4': { t: 'سياسات محمد علي الداخلية والخارجية', g: 'تالتة إعدادي' },
    'orabi-film-16x9-D9JM4B7F.mp4': { t: 'فيلم كرتون: أحمد عرابي والثورة العرابية', g: 'تالتة إعدادي' },
    'khalifa-film-16x9-P2XR9T4N.mp4': { t: 'فيلم كرتون: خلفاء محمد علي', g: 'تالتة إعدادي' },
    'kashf-film-16x9-K7QW3Z8M.mp4': { t: 'فيلم كرتون: الكشوف الجغرافية', g: 'تالتة إعدادي' }
  };

  var DAY_NAMES = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

  var el = {
    today: document.getElementById('v-today'),
    week: document.getElementById('v-week'),
    month: document.getElementById('v-month'),
    chart: document.getElementById('chart'),
    pages: document.getElementById('pages'),
    videos: document.getElementById('videos'),
    foot: document.getElementById('foot'),
    note: document.getElementById('note'),
    reload: document.getElementById('reload')
  };

  /* ---------- أدوات ---------- */

  function ar(n) {
    var s = String(Math.round(Number(n) || 0));
    s = s.replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
    return s.replace(/[0-9]/g, function (c) { return AR_DIGITS[+c]; });
  }

  function arText(t) {
    return String(t || '').replace(/[0-9]/g, function (c) { return AR_DIGITS[+c]; });
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function localYMD(d) {
    var p = new Intl.DateTimeFormat('en-CA', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(d).reduce(function (a, x) { a[x.type] = x.value; return a; }, {});
    return p.year + '-' + p.month + '-' + p.day;
  }

  function tzOffsetMs(date) {
    var p = new Intl.DateTimeFormat('en-US', {
      timeZone: TZ, hour12: false,
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    }).formatToParts(date).reduce(function (a, x) { a[x.type] = x.value; return a; }, {});
    var asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second);
    return asUTC - date.getTime();
  }

  function localMidnightUTC(ymd) {
    var p = ymd.split('-');
    var guess = Date.UTC(+p[0], +p[1] - 1, +p[2], 0, 0, 0);
    return new Date(guess - tzOffsetMs(new Date(guess)));
  }

  function addDays(ymd, delta) {
    var p = ymd.split('-');
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    d.setUTCDate(d.getUTCDate() + delta);
    return d.toISOString().slice(0, 10);
  }

  function weekdayIndex(ymd) {
    var p = ymd.split('-');
    return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay();
  }

  function isoZ(d) {
    return d.toISOString().replace(/\.\d{3}Z$/, 'Z');
  }

  function timeLabel(d) {
    try {
      return new Intl.DateTimeFormat('ar-EG', {
        timeZone: TZ, hour: 'numeric', minute: '2-digit'
      }).format(d);
    } catch (e) { return ''; }
  }

  function sleep(ms) {
    return new Promise(function (res) { setTimeout(res, ms); });
  }

  function api(path, params, tries) {
    tries = tries || 0;
    var qs = Object.keys(params).map(function (k) {
      return k + '=' + encodeURIComponent(params[k]);
    }).join('&');
    return fetch(SITE + path + '?' + qs, {
      headers: { 'Authorization': 'Bearer ' + TOKEN }
    }).then(function (r) {
      // العدّاد بيحدد عدد الطلبات في الثانية، فبنستنى ونعيد لو رجّع 429
      if (r.status === 429 && tries < 4) {
        return sleep(700 * (tries + 1)).then(function () { return api(path, params, tries + 1); });
      }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  /* ---------- قراءة الأرقام ---------- */

  function load() {
    var now = new Date();
    var today = localYMD(now);
    var end = isoZ(now);
    var start7 = isoZ(localMidnightUTC(addDays(today, -6)));
    var start30 = isoZ(localMidnightUTC(addDays(today, -29)));
    var dates = [];
    for (var i = 6; i >= 0; i--) dates.push(addDays(today, -i));

    var out = { at: now.getTime(), todayYMD: today, dates: dates };

    // واحد ورا التاني وبفاصل بسيط، عشان حد الطلبات في العدّاد
    return api('/api/v0/stats/total', { start: start7, end: end })
      .then(function (r) {
        out.week = Number(r.total) || 0;
        out.weekStats = r.stats || [];
        return sleep(450).then(function () {
          return api('/api/v0/stats/total', { start: start30, end: end });
        });
      })
      .then(function (r) {
        out.month = Number(r.total) || 0;
        return sleep(450).then(function () {
          return api('/api/v0/stats/hits', { start: start30, end: end, limit: 100 });
        });
      })
      .then(function (r) { out.hits = r.hits || []; return out; });
  }

  function buildModel(raw) {
    var byDay = {};
    (raw.weekStats || []).forEach(function (d) {
      var n = (d.hourly || []).reduce(function (a, b) { return a + (Number(b) || 0); }, 0);
      byDay[d.day] = (byDay[d.day] || 0) + n;
    });

    var days = raw.dates.map(function (ymd) {
      return { ymd: ymd, name: DAY_NAMES[weekdayIndex(ymd)], n: byDay[ymd] || 0 };
    });

    var todayN = byDay[raw.todayYMD] || 0;

    var home = 0;
    var quizzes = {};
    var videos = {};
    var others = {};

    (raw.hits || []).forEach(function (h) {
      var path = String(h.path || '');
      var clean = path.split('?')[0];
      var count = Number(h.count) || 0;
      var title = arText(String(h.title || '').trim());

      // صفحات تجربة داخلية بتاعتنا مش جزء من المنصة
      if (/^\/(test-verify|verify-test)$/.test(clean)) return;

      if (clean === '' || clean === '/' || clean === '/index.html') {
        home += count;
      } else if (clean.indexOf('/q/') === 0) {
        if (!quizzes[clean]) quizzes[clean] = { title: title || clean, n: 0 };
        if (title && quizzes[clean].title === clean) quizzes[clean].title = title;
        quizzes[clean].n += count;
      } else if (clean.indexOf('video/') === 0) {
        var file = clean.slice(6);
        if (!videos[file]) videos[file] = { file: file, n: 0 };
        videos[file].n += count;
      } else {
        if (!others[clean]) others[clean] = { title: title || clean, path: clean, n: 0 };
        others[clean].n += count;
      }
    });

    function top(obj, n) {
      return Object.keys(obj).map(function (k) { return obj[k]; })
        .sort(function (a, b) { return b.n - a.n; })
        .slice(0, n);
    }

    return {
      at: raw.at,
      today: todayN,
      week: raw.week,
      month: raw.month,
      days: days,
      home: home,
      quizzes: top(quizzes, 8),
      videos: top(videos, 8).map(function (v) {
        var meta = VIDEO_TITLES[v.file];
        return {
          n: v.n,
          title: meta ? meta.t : v.file.replace(/-\d{2}x\d{2}-[A-Z0-9]+\.mp4$/, '').replace(/-/g, ' '),
          sub: meta ? meta.g : ''
        };
      }),
      others: top(others, 5)
    };
  }

  /* ---------- العرض ---------- */

  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  function row(title, count, sub, cls) {
    var d = document.createElement('div');
    d.className = 'row' + (cls ? ' ' + cls : '');
    var t = document.createElement('div');
    t.className = 'row-t';
    t.appendChild(document.createTextNode(title));
    if (sub) {
      var s = document.createElement('span');
      s.className = 'row-sub';
      s.textContent = sub;
      t.appendChild(s);
    }
    var n = document.createElement('div');
    n.className = 'row-n';
    n.textContent = ar(count);
    d.appendChild(t);
    d.appendChild(n);
    return d;
  }

  function groupLabel(text) {
    var p = document.createElement('p');
    p.className = 'group-k';
    p.textContent = text;
    return p;
  }

  function renderChart(m) {
    clear(el.chart);
    var max = 1;
    m.days.forEach(function (d) { if (d.n > max) max = d.n; });

    m.days.forEach(function (d) {
      var col = document.createElement('div');
      col.className = 'col' + (d.n === 0 ? ' is-zero' : '') + (d.ymd === m.todayYMD ? ' is-today' : '');

      var v = document.createElement('span');
      v.className = 'col-v';
      v.textContent = ar(d.n);

      var bar = document.createElement('div');
      bar.className = 'col-bar';
      var h = d.n === 0 ? 3 : Math.max(6, Math.round((d.n / max) * 100));
      bar.style.height = h + '%';

      var label = document.createElement('span');
      label.className = 'col-d';
      label.textContent = d.ymd === m.todayYMD ? 'النهاردة' : d.name;

      col.appendChild(v);
      col.appendChild(bar);
      col.appendChild(label);
      el.chart.appendChild(col);
    });
  }

  function renderPages(m) {
    clear(el.pages);
    var any = m.home || m.quizzes.length || m.others.length;
    if (!any) {
      var e = document.createElement('p');
      e.className = 'empty';
      e.textContent = 'لسه مفيش زيارات مسجلة.';
      el.pages.appendChild(e);
      return;
    }

    el.pages.appendChild(row('الرئيسية', m.home, 'صفحة المنصة', 'is-home'));

    if (m.quizzes.length) {
      el.pages.appendChild(groupLabel('الاختبارات'));
      m.quizzes.forEach(function (q) { el.pages.appendChild(row(q.title, q.n)); });
    }

    if (m.others.length) {
      el.pages.appendChild(groupLabel('صفحات تانية'));
      m.others.forEach(function (o) { el.pages.appendChild(row(o.title, o.n)); });
    }
  }

  function renderVideos(m) {
    clear(el.videos);
    if (!m.videos.length) {
      var e = document.createElement('p');
      e.className = 'empty';
      e.textContent = 'لسه محدش فتح فيديو من ساعة ما ركّبنا العدّاد.';
      el.videos.appendChild(e);
      return;
    }
    m.videos.forEach(function (v) {
      el.videos.appendChild(row(v.title, v.n, v.sub ? 'فتح الفيديو — ' + v.sub : 'فتح الفيديو'));
    });
  }

  function render(m, stale) {
    el.today.textContent = ar(m.today);
    el.week.textContent = ar(m.week);
    el.month.textContent = ar(m.month);
    renderChart(m);
    renderPages(m);
    renderVideos(m);

    var when = timeLabel(new Date(m.at));
    el.foot.textContent = (stale ? 'دي آخر أرقام محفوظة من ' : 'آخر تحديث: ') + when +
      ' — الأرقام من عدّاد الزيارات، ومفيش أي بيانات عن الطلاب.';

    if (stale) {
      el.note.hidden = false;
      el.note.textContent = 'العدّاد مش راضي يرد دلوقتي، فالصفحة بتعرض آخر أرقام اتقرت. جرّب زرار «حدّث الأرقام».';
    } else {
      el.note.hidden = true;
    }
  }

  function saveCache(m) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(m)); } catch (e) {}
  }

  function readCache() {
    try {
      var s = localStorage.getItem(CACHE_KEY);
      return s ? JSON.parse(s) : null;
    } catch (e) { return null; }
  }

  function fail() {
    var cached = readCache();
    if (cached) {
      cached.todayYMD = localYMD(new Date());
      render(cached, true);
    } else {
      el.note.hidden = false;
      el.note.textContent = 'مش قادر أجيب الأرقام دلوقتي. اتأكد من النت وجرّب تاني.';
      el.foot.textContent = '';
    }
  }

  function refresh() {
    el.reload.disabled = true;
    load().then(function (raw) {
      var m = buildModel(raw);
      m.todayYMD = raw.todayYMD;
      render(m, false);
      saveCache(m);
    }).catch(fail).then(function () {
      el.reload.disabled = false;
    });
  }

  el.reload.addEventListener('click', refresh);
  refresh();
})();
