/* شارات الطالب بعد الاختبار — بتتحفظ على جهازه وبتظهر في صفحة «إنجازاتي».
   مفيش أسماء ولا درجات بتطلع على النت، ومفيش أي تعديل في الاختبار نفسه:
   السكريبت بيقرا شاشة النتيجة اللي ظاهرة ويضيف لوحة الشارات تحتها. */
(function () {
  if (window.__abqaraBadges) return;
  window.__abqaraBadges = true;

  var ST = window.AbqaraStore;
  if (!ST) return;

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function toLatin(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return String(AR.indexOf(d)); }); }
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function num(s) { var m = toLatin(s).match(/-?\d+/); return m ? parseInt(m[0], 10) : null; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  var startTs = null, qSeen = 0, figTotal = 0, figRight = 0;
  var lastQ = null, curFig = false, recorded = false, shown = false, lastSig = '';

  function reset() {
    startTs = null; qSeen = 0; figTotal = 0; figRight = 0;
    lastQ = null; curFig = false; recorded = false; shown = false;
  }

  function readScore(res) {
    var scoreEl = res.querySelector('.qz-result-score, .qz-score');
    var totalEl = res.querySelector('.qz-result-total');
    var score = scoreEl ? num(scoreEl.textContent) : null;
    var total = totalEl ? num(totalEl.textContent) : null;
    if (score === null || total === null) {
      var m = toLatin(res.textContent).match(/(\d+)\s*(?:من|\/)\s*(\d+)/);
      if (m) { score = parseInt(m[1], 10); total = parseInt(m[2], 10); }
    }
    if (score === null || total === null) {
      var wa = document.querySelector('a[href*="wa.me"]');
      if (wa) {
        var href = wa.getAttribute('href') || '';
        var i = href.indexOf('?text=');
        if (i > -1) {
          var txt = '';
          try { txt = decodeURIComponent(href.slice(i + 6).replace(/\+/g, ' ')); } catch (e) { txt = href.slice(i + 6); }
          var m2 = toLatin(txt).match(/(\d+)\s*من\s*(\d+)/);
          if (m2) { score = parseInt(m2[1], 10); total = parseInt(m2[2], 10); }
        }
      }
    }
    var pct = null;
    var pEl = res.querySelector('.qz-result-percent');
    if (pEl) pct = num(pEl.textContent);
    if (pct === null && score !== null && total) pct = Math.round((score / total) * 100);
    return { score: score, total: total, pct: pct };
  }

  function panelHtml(r) {
    var s = ST.read();
    var earned = Object.keys(s.badges || {});
    var html = '<div class="bg-head"><p class="bg-title">شاراتك</p>' +
      '<span class="bg-count">' + ar(earned.length) + ' من ' + ar(ST.BADGES.length) + '</span></div>';

    if (r.newOnes && r.newOnes.length) {
      html += '<div class="bg-row">';
      r.newOnes.forEach(function (id) {
        var b = ST.badgeInfo(id);
        if (!b) return;
        html += '<span class="bg-item is-new">' + ST.svg(b.icon, 16) + esc(b.name) + '</span>';
      });
      html += '</div>';
    } else {
      var missing = ST.BADGES.filter(function (b) { return !s.badges[b.id]; });
      var hints = missing.slice(0, 2).map(function (b) { return '«' + b.name + '» ' + b.desc; });
      html += '<p class="bg-empty">' + (hints.length ? 'فاضل لك شارة: ' + esc(hints.join(' — ')) : 'جبت كل الشارات!') + '</p>';
    }

    if (r.points) {
      var lvl = r.level ? r.level.name : '';
      html += '<p class="eng-gain" style="margin-top:10px">' + ST.svg('star', 15) + 'خدت +' + ar(r.points) + ' نقطة' +
        (typeof r.total === 'number' ? ' · رصيدك ' + ar(r.total) + (lvl ? ' (' + esc(lvl) + ')' : '') : '') + '</p>';
    }

    var streak = ST.liveStreak(s);
    if (streak > 0) {
      html += '<p class="bg-empty" style="margin-top:8px">' + ST.svg('flame', 14) + ' سلسلتك: ' + ar(streak) + (streak === 1 ? ' يوم' : ' أيام') + ' ورا بعض.</p>';
    }
    html += '<div class="eng-foot">' +
      '<a class="eng-btn is-primary" href="/achievements/">' + ST.svg('medal', 16) + 'إنجازاتي</a>' +
      '<a class="eng-btn" href="/games/">' + ST.svg('gamepad', 16) + 'لعبة المطابقة</a>' +
      '</div>';
    return html;
  }

  function showPanel(res) {
    var p = readScore(res);
    if (p.pct === null || !p.total) return;
    var sig = p.pct + '|' + p.total;
    if (sig === lastSig) return;
    lastSig = sig;

    var slug = location.pathname.replace(/\/+$/, '') || '/';
    var res2 = ST.addQuiz({
      pct: p.pct,
      secs: startTs ? Math.round((Date.now() - startTs) / 1000) : null,
      count: qSeen || p.total || 0,
      correct: typeof p.score === 'number' ? p.score : null,
      maps: { total: figTotal, right: figRight },
      slug: slug
    });

    var box = document.createElement('div');
    box.className = 'bg-panel';
    box.setAttribute('dir', 'rtl');
    box.innerHTML = panelHtml({ newOnes: res2.newBadges, points: res2.points, total: res2.total, level: res2.level, streak: res2.streak });
    if (res.nextSibling) res.parentNode.insertBefore(box, res.nextSibling);
    else res.parentNode.appendChild(box);
  }

  /* لو ظهر زرار الشهادة، لوحة الشارات بتتقفل بعده عشان الشهادة تفضل الأول */
  function keepAfterCert() {
    var box = document.querySelector('.bg-panel');
    var cert = document.querySelector('.qz-cert');
    if (box && cert && box.previousElementSibling !== cert && cert.parentNode) {
      cert.parentNode.insertBefore(box, cert.nextSibling);
    }
  }

  /* جدول «نتيجتك في كل وحدة» بياخد حجم خط أكبر عشان الأرقام العربية تبان
     واضحة (٥ مش شبه ٠) من غير ما نلمس كود الاختبار نفسه. */
  function markUnits() {
    var titles = document.querySelectorAll('.file-group-title');
    for (var i = 0; i < titles.length; i++) {
      var t = titles[i].textContent || '';
      if (/نتيجتك في كل وحدة|النتيجة حسب الدرس/.test(t)) {
        var sec = titles[i].closest ? titles[i].closest('.file-group') : null;
        if (!sec) continue;
        sec.classList.add('bg-units');
        var rows = sec.querySelectorAll('.file-row');
        for (var r = 0; r < rows.length; r++) {
          var v = rows[r].querySelector('.file-row-value');
          if (!v || v.getAttribute('data-bgfull') !== null) continue;
          var nums = (v.textContent || '').match(/[\u0660-\u0669]+/g) || [];
          var full = nums.length >= 2 && nums[0] === nums[1] && nums[0] !== '\u0660';
          v.setAttribute('data-bgfull', full ? '1' : '0');
        }
      }
    }
  }

  function scan() {
    keepAfterCert();
    markUnits();
    var res = document.querySelector('.qz-result');
    var qEl = document.querySelector('.qz-question');

    if (!res && shown) reset();

    if (qEl) {
      if (startTs === null) startTs = Date.now();
      if (qEl !== lastQ) {
        lastQ = qEl;
        qSeen += 1;
        curFig = !!document.querySelector('.qz-stage .qz-figure, .qz-figure');
        if (curFig) figTotal += 1;
        recorded = false;
      }
      var fb = document.querySelector('.qz-feedback');
      if (fb && !recorded) {
        recorded = true;
        if (curFig && !fb.classList.contains('is-wrong')) figRight += 1;
      }
    }

    if (res && !shown) {
      shown = true;
      showPanel(res);
    }
  }

  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    setTimeout(function () { pending = false; try { scan(); } catch (e) {} }, 120);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  else schedule();
  if (window.MutationObserver) {
    var mo = new MutationObserver(schedule);
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
