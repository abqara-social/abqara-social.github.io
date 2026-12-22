/* زرار «استلم شهادتك» في صفحة نتيجة الاختبار — العباقرة في الدراسات الاجتماعية
   بيشتغل مع كل أجيال صفحات الاختبار على المنصة (كلها بتحوّل الطالب على واتساب المستر). */
(function () {
  if (window.__abqaraCertCTA) return;
  window.__abqaraCertCTA = true;

  var THRESHOLD = 90;
  var AR = '٠١٢٣٤٥٦٧٨٩';

  function toLatin(s) {
    return String(s || '').replace(/[٠-٩]/g, function (d) { return String(AR.indexOf(d)); });
  }
  function firstNum(re, s) {
    var m = toLatin(s).match(re);
    return m ? parseInt(m[1], 10) : null;
  }

  /* ---------- قراءة البيانات من رابط واتساب (أدق حاجة في كل الصفحات) ---------- */
  function readWaText() {
    var a = document.querySelector('a[href*="wa.me"]');
    if (!a) return null;
    var href = a.getAttribute('href') || '';
    var i = href.indexOf('?text=');
    if (i < 0) return { text: '', anchor: a };
    var raw = href.slice(i + 6);
    try { return { text: decodeURIComponent(raw.replace(/\+/g, ' ')), anchor: a }; }
    catch (e) { return { text: raw, anchor: a }; }
  }

  function nameFromText(text) {
    var lines = text.split(/[\n|]/).map(function (s) { return s.trim(); }).filter(Boolean);
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^(?:الاسم|اسم الطالب|اسم الطالبة|اسم)\s*[:：]\s*(.+)$/);
      if (m) return m[1].trim();
    }
    if (lines[0] === 'نتيجة' && lines[1]) return lines[1];
    if (lines[0] && lines[0].indexOf('نتيجة ') === 0 && lines[0].length > 8) return lines[0].slice(6).trim();
    return '';
  }

  function nameFromDom() {
    var el = document.querySelector('.qz-result-label, .mal-score-label, .qz-result-name');
    if (el) {
      var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      t = t.replace(/^نتيجة\s*/, '');
      var cut = t.indexOf(' في ');
      if (cut > 0) t = t.slice(0, cut);
      return t.trim();
    }
    var lead = document.querySelector('.qz-lead');
    if (lead) {
      var t2 = (lead.textContent || '').replace(/\s+/g, ' ').trim();
      t2 = t2.replace(/^انتهى الاختبار يا\s*/, '').replace(/[.،]\s*$/, '').trim();
      if (t2 && t2 !== 'صديقي') return t2;
    }
    return '';
  }

  var GRADES = [
    [/أولى|الأول|اولى/, 'أولى'],
    [/تانية|الثانية|ثانية|الثاني/, 'تانية'],
    [/تالتة|الثالثة|ثالثة|الثالث/, 'تالتة']
  ];

  function gradeFrom(text) {
    var t = toLatin(text || '');
    var stage = /ثانوي/.test(t) ? 'ثانوي' : (/إعدادي|اعدادي/.test(t) ? 'إعدادي' : '');
    if (!stage) return '';
    for (var i = 0; i < GRADES.length; i++) {
      if (GRADES[i][0].test(t)) return GRADES[i][1] + ' ' + stage;
    }
    return '';
  }

  function findResult() {
    var i, box;
    var boxes = document.querySelectorAll('.qz-result, .mal-result');
    for (i = 0; i < boxes.length; i++) {
      box = boxes[i];
      if (box.querySelector('.qz-result-percent, .qz-result-score, .qz-score, .mal-result-percent, .mal-result-score') ||
          box.querySelector('a[href*="wa.me"]')) return box;
    }
    var panels = document.querySelectorAll('.qz-panel');
    for (i = 0; i < panels.length; i++) {
      if (panels[i].querySelector('.qz-score-percent')) return panels[i];
    }
    return null;
  }

  function buildInfo() {
    var wa = readWaText();
    if (!wa) return null;
    var text = wa.text || '';

    /* لازم تكون صفحة النتيجة نفسها ظاهرة، مش صفحة الأسئلة */
    var root = findResult();
    if (!root) return null;

    var score = firstNum(/(\d+)\s*من\s*(\d+)/, text);
    var total = null;
    var m = toLatin(text).match(/(\d+)\s*من\s*(\d+)/);
    if (m) { score = parseInt(m[1], 10); total = parseInt(m[2], 10); }

    if (score === null) {
      var scoreEl = document.querySelector('.qz-result-score, .qz-score, .mal-result-score');
      if (scoreEl) {
        var mm = toLatin(scoreEl.textContent).match(/(\d+)\s*من\s*(\d+)/);
        if (mm) { score = parseInt(mm[1], 10); total = parseInt(mm[2], 10); }
      }
    }
    if (score === null || !total) return null;

    /* النسبة بتتحسب من الدرجة نفسها عشان متتعارضش معاها */
    var pct = Math.round((score / total) * 100);
    if (isNaN(pct)) {
      pct = firstNum(/(\d+)\s*%/, text);
      if (pct === null) {
        var pctEl = document.querySelector('.qz-result-percent, .qz-score-percent, .mal-result-percent');
        if (pctEl) pct = firstNum(/(\d+)/, pctEl.textContent);
      }
    }

    var name = nameFromText(text) || nameFromDom();

    var title = (document.title || '').replace(/\s+/g, ' ').trim();
    var grade = gradeFrom(title) || gradeFrom(text);
    var quiz = title;
    var dash = quiz.lastIndexOf('—');
    if (dash > 0 && gradeFrom(quiz.slice(dash + 1))) quiz = quiz.slice(0, dash).trim();
    quiz = quiz.replace(/\s*—\s*$/, '').trim();

    return { name: name, quiz: quiz, grade: grade, score: score, total: total, pct: pct, root: root };
  }

  /* ---------- الشكل ---------- */
  function ensureStyle() {
    if (document.getElementById('qz-cert-style')) return;
    var css = '' +
      '.qz-cert{margin:16px 0 4px;padding:14px 14px 16px;border-radius:16px;text-align:center;' +
      'background:linear-gradient(180deg,#FFF9E8,#FCF0CF);border:1px solid #E3C888;' +
      'box-shadow:0 2px 10px rgba(184,137,43,.10)}' +
      '.qz-cert-title{margin:0 0 10px;font-size:1rem;font-weight:700;color:#16233D}' +
      '.qz-cert-btn{display:inline-block;padding:13px 22px;border-radius:14px;text-decoration:none;' +
      'background:linear-gradient(135deg,#E7CE86,#B8892B 55%,#E7CE86);color:#16233D;' +
      'font-weight:700;font-size:1.02rem;line-height:1.2;box-shadow:0 6px 16px rgba(184,137,43,.28)}' +
      '.qz-cert-btn:active{transform:translateY(1px)}' +
      '.qz-cert-note{margin:10px 0 0;font-size:.85rem;line-height:1.6;color:#6C7A90}' +
      '.qz-cert.is-low{background:#F6F4EF;border-color:#DDD6C6}' +
      '.qz-cert.is-low .qz-cert-note{color:#5B6478;font-size:.9rem}' +
      '@media print{.qz-cert{display:none!important}}';
    var st = document.createElement('style');
    st.id = 'qz-cert-style';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function render(info, root) {
    ensureStyle();
    var old = document.querySelector('.qz-cert');
    if (old) old.remove();

    var box = document.createElement('div');
    box.className = 'qz-cert' + (info.pct >= THRESHOLD ? '' : ' is-low');
    box.setAttribute('dir', 'rtl');

    if (info.pct >= THRESHOLD) {
      var h = document.createElement('p');
      h.className = 'qz-cert-title';
      h.textContent = 'مبروك يا ' + (info.name || 'بطل') + '، جبت ' + toLatin(info.pct).replace(/[0-9]/g, function (d) { return AR[+d]; }) + '٪';
      box.appendChild(h);

      var a = document.createElement('a');
      a.className = 'qz-cert-btn';
      a.href = '/certificate/?' + [
        'name=' + encodeURIComponent(info.name || ''),
        'quiz=' + encodeURIComponent(info.quiz || ''),
        'grade=' + encodeURIComponent(info.grade || ''),
        'score=' + encodeURIComponent(info.score),
        'total=' + encodeURIComponent(info.total),
        'pct=' + encodeURIComponent(info.pct)
      ].join('&');
      a.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="vertical-align:-3px;margin-left:6px">' +
        '<circle cx="12" cy="9.5" r="6.2" stroke="#16233D" stroke-width="1.8"/>' +
        '<path d="M8.4 14.4 L7 22 L12 19.3 L17 22 L15.6 14.4" stroke="#16233D" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M12 6.4 L13.1 8.7 L15.6 9.05 L13.8 10.8 L14.2 13.3 L12 12.1 L9.8 13.3 L10.2 10.8 L8.4 9.05 L10.9 8.7 Z" fill="#16233D"/></svg>' +
        '<span>استلم شهادتك</span>';
      box.appendChild(a);

      var p = document.createElement('p');
      p.className = 'qz-cert-note';
      p.textContent = 'شهادة تقدير باسمك ودرجتك — تقدر تنزلها PDF أو صورة وتحتفظ بيها.';
      box.appendChild(p);
    } else {
      var p2 = document.createElement('p');
      p2.className = 'qz-cert-note';
      var need = THRESHOLD - info.pct;
      p2.textContent = 'الشهادة بتبدأ من ٩٠٪. إنت جبت ' + String(info.pct).replace(/[0-9]/g, function (d) { return AR[+d]; }) +
        '٪، فاضل ' + String(need).replace(/[0-9]/g, function (d) { return AR[+d]; }) +
        '٪ بس — راجع الأجزاء اللي تحت وعيد الاختبار، إنت قريب.';
      box.appendChild(p2);
    }

    var host = (info && info.root) || root || document.querySelector('.qz-result, .mal-result');
    if (host && host.parentNode) host.parentNode.insertBefore(box, host.nextSibling);
    else if (host) host.appendChild(box);
  }

  var timer = null;
  function check() {
    var info = buildInfo();
    if (!info) return;
    var existing = document.querySelector('.qz-cert');
    if (existing && existing.dataset.key === [info.name, info.score, info.total, info.pct].join('|')) return;
    render(info);
    var made = document.querySelector('.qz-cert');
    if (made) made.dataset.key = [info.name, info.score, info.total, info.pct].join('|');
  }

  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; try { check(); } catch (e) {} }, 120);
  }

  var obs = new MutationObserver(schedule);
  function start() {
    obs.observe(document.body, { childList: true, subtree: true });
    schedule();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
