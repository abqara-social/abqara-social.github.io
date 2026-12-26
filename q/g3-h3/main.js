/* اختبار تعجيزي — تطبيق صفحة الاختبار (فانيلا JS، نفس تصميم اختبارات المنصة) */
(function () {
  var DATA = {"slug": "g3-h3", "title": "اختبار تعجيزي — الوحدة الثالثة", "unit": "الوحدة الثالثة: النُّظم البيئية في قارات العالم الجديد", "shortUnit": "الوحدة الثالثة", "intro": "٢٠ سؤالًا تعجيزيًا على الوحدة الثالثة: الغابات والحشائش، والصحاري والنظم المائية، والتغير المناخي. الأسئلة كلها تطبيق قاعدة على حالة جديدة، واستنتاج من وصف، واستثناء عبارة غلط.", "lessons": [{"k": "l1", "name": "الدرس الأول: نظم الغابات والحشائش", "ref": "ص ٦٤–٧١"}, {"k": "l2", "name": "الدرس الثاني: النُّظم البيئية الصحراوية والمائية", "ref": "ص ٧٢–٧٩"}, {"k": "l3", "name": "الدرس الثالث: التغير المناخي وتأثيره على النُّظم البيئية", "ref": "ص ٨٠–٨٧"}], "questions": [{"lesson": "l1", "prompt": "منطقة أمطارها صيفية غزيرة وفيها فصل جفاف طويل، وتتعرض أشجارها للحرائق في موسم الجفاف. أي نظام بيئي ينطبق عليه هذا الوصف؟", "options": ["الغابات الموسمية", "الغابات الصنوبرية", "غابات البحر المتوسط", "الغابات المدارية المطيرة"], "answer": 0, "why": "الغابات الموسمية توجد في العروض المدارية ذات الأمطار الصيفية الغزيرة وفصل الجفاف الطويل، وتتعرض أشجارها للحرائق في موسم الجفاف، مثل أقصى جنوب أمريكا الشمالية وشرق البرازيل وشمال أستراليا."}, {"lesson": "l1", "prompt": "نظام حشائش يقع في مناطق انتقالية بين الغابات المدارية المطيرة والصحاري الحارة، ويعيش فيه النمر الأمريكي (الجاكوار) وتمساح المياه المالحة. هو...", "options": ["البراري", "السافانا (الحشائش الحارة)", "التندرا", "الإستبس"], "answer": 1, "why": "السافانا حشائش حارة تقع في مناطق انتقالية بين الغابات المطيرة والصحاري الحارة، في جنوب أمريكا الشمالية وشمال أمريكا الجنوبية وهضبة البرازيل وشمال أستراليا، ومن حيواناتها الجاكوار وتمساح المياه المالحة."}, {"lesson": "l1", "prompt": "ما الفرق بين الإستبس والبراري؟", "options": ["الإستبس حشائش حارة والبراري حشائش جليدية", "لا فرق بينهما في المناخ أو الغطاء النباتي", "الإستبس حشائش خشنة يتخللها قليل من الأشجار، والبراري أكثف وأطول ومعها أشجار", "الإستبس في أمريكا الجنوبية والبراري في أستراليا"], "answer": 2, "why": "الإستبس حشائش خشنة يتخللها قليل من الأشجار، والبراري أكثف وأطول ومعها أشجار، وكلاهما من الحشائش المعتدلة."}, {"lesson": "l1", "prompt": "أي نظام غابات يكاد يخلو من قارة أستراليا؟", "options": ["غابات البحر المتوسط", "الغابات المدارية المطيرة", "الغابات الموسمية", "الغابات الصنوبرية"], "answer": 3, "why": "الغابات الصنوبرية تنتشر في شمال وشمال غرب أمريكا الشمالية وعلى منحدرات جبال روكي وفي أقصى جنوب أمريكا الجنوبية، وتكاد تخلو منها أستراليا."}, {"lesson": "l1", "prompt": "لماذا توجد غابات البحر المتوسط في غرب كاليفورنيا ووسط شيلي وجنوب وجنوب غرب أستراليا؟", "options": ["لتشابه المناخ في هذه المناطق: صيف جاف حار وشتاء ممطر", "لأن هذه المناطق كلها على خط الاستواء", "لأن أشجارها نقلها الإنسان من حوض المتوسط", "لأنها كلها مناطق جبلية عالية"], "answer": 0, "why": "غابات البحر المتوسط تمتد في المناطق ذات المناخ المتوسطي: صيف جاف حار وشتاء ممطر، ولذلك توجد في غرب كاليفورنيا ووسط شيلي وجنوب وجنوب غرب أستراليا."}, {"lesson": "l1", "prompt": "لماذا يقل أثر الإنسان في نظام التندرا؟", "options": ["لأن تربتها بركانية", "لقسوة المناخ وقصر فصل النمو", "لأن التندرا محمية بقوانين دولية", "لأنها تقع في مناطق حضرية"], "answer": 1, "why": "قسوة المناخ وقصر فصل النمو يقللان أثر الإنسان في التندرا، وهي الحشائش الباردة في شمال كندا وألاسكا والمرتفعات الشاهقة مثل جبال الإنديز."}, {"lesson": "l1", "prompt": "أي نظام حشائش يُعد أوضح مثال على التدخل البشري بتحويله إلى مراعٍ وأراضٍ زراعية؟", "options": ["التندرا", "السافانا", "الحشائش المعتدلة (الإستبس والبراري)", "الحشائش الجبلية"], "answer": 2, "why": "الحشائش المعتدلة (الإستبس والبراري) أوضح مثال على التدخل البشري، إذ حُوّلت مساحات واسعة منها إلى مراعٍ وأراضٍ زراعية."}, {"lesson": "l1", "prompt": "أي العبارات التالية غير صحيحة عن الغابات المطيرة في العالم الجديد؟", "options": ["غابات الأمازون تتركز في شمال أمريكا الجنوبية", "غابات حوض الأمازون أكبر غابة مطيرة في العالم", "غابات الأمازون تُعرف بـ«رئة العالم»", "غابات الكاريبي أكثف وأوسع من غابات الأمازون"], "answer": 3, "why": "غابات الكاريبي أقل كثافة من الأمازون، والأمازون هي أوسع غابات مطيرة في العالم وتُعرف بـ«رئة العالم» وتتركز في شمال أمريكا الجنوبية."}, {"lesson": "l2", "prompt": "أي الصحاري التالية تُعد أكثر مناطق العالم جفافًا؟", "options": ["أتاكاما في أمريكا الجنوبية", "الصحراء الكبرى في أفريقيا", "صحراء غرب أستراليا", "صحراء الربع الخالي"], "answer": 0, "why": "أتاكاما في أمريكا الجنوبية تُعد أكثر مناطق العالم جفافًا."}, {"lesson": "l2", "prompt": "أي أنواع الصحاري لا توجد في قارة أستراليا؟", "options": ["الصحاري المعتدلة", "الصحاري الباردة (الجليدية)", "كل أنواع الصحاري موجودة فيها", "الصحاري الحارة"], "answer": 1, "why": "الصحاري الباردة (الجليدية) توجد في شمال أمريكا الشمالية وجرينلاند ونطاقات محدودة بأمريكا الجنوبية، ولا توجد في أستراليا."}, {"lesson": "l2", "prompt": "لماذا تتركز الصحاري الحارة والمعتدلة في غرب أمريكا الشمالية؟", "options": ["لأنها منخفضة عن سطح البحر", "لأنها محاطة بالبحيرات العظمى", "لأنها تقع خلف المرتفعات الجبلية التي تحجب الرطوبة", "لأنها قريبة من خط الاستواء"], "answer": 2, "why": "تقع الصحاري الحارة والمعتدلة في غرب أمريكا الشمالية خلف المرتفعات الجبلية، التي تمنع وصول الرطوبة إليها."}, {"lesson": "l2", "prompt": "أكبر بحيرة عذبة في العالم من حيث المساحة، وتقع ضمن البحيرات العظمى، هي...", "options": ["ميتشجن", "تيتيكاكا", "بحيرة فيكتوريا", "سوبيريور"], "answer": 3, "why": "بحيرة سوبيريور أكبر بحيرة عذبة في العالم من حيث المساحة، وتقع ضمن البحيرات العظمى في أمريكا الشمالية."}, {"lesson": "l2", "prompt": "بحيرة تيتيكاكا: أي وصف تالٍ صحيح؟", "options": ["أعلى بحيرة صالحة للملاحة في العالم وتقع بين بيرو وبوليفيا", "أكبر بحيرة عذبة مساحة في العالم", "بحيرة مالحة في وسط أستراليا", "أعمق بحيرة في العالم وتقع في كندا"], "answer": 0, "why": "تيتيكاكا أعلى بحيرة صالحة للملاحة في العالم، وتقع بين بيرو وبوليفيا في أمريكا الجنوبية."}, {"lesson": "l2", "prompt": "أي الأنهار التالية أكبر أنهار العالم تصريفًا وثاني أطولها بعد النيل؟", "options": ["المسيسبي", "الأمازون", "سانت لورانس", "بارانا"], "answer": 1, "why": "نهر الأمازون أكبر أنهار العالم تصريفًا وثاني أطولها بعد النيل، ويصب في المحيط الأطلنطي."}, {"lesson": "l2", "prompt": "أين يوجد أكبر امتداد لنظام المانجروف في العالم؟", "options": ["خليج المكسيك", "ساحل وسط شيلي", "أمريكا الجنوبية عند مصب نهر الأمازون", "شمال أستراليا"], "answer": 2, "why": "أكبر امتداد لنظام المانجروف في العالم يوجد في أمريكا الجنوبية عند مصب نهر الأمازون."}, {"lesson": "l2", "prompt": "أي العبارات التالية غير صحيحة عن النُّظم المائية في العالم الجديد؟", "options": ["البحيرات العظمى من النُّظم المائية العذبة في أمريكا الشمالية", "نهر الأمازون يصب في المحيط الأطلنطي", "الحاجز المرجاني العظيم أكبر نظام مرجاني في العالم ويقع شرق أستراليا", "خليج المكسيك وخليج هدسن من النُّظم المائية العذبة"], "answer": 3, "why": "خليج المكسيك وخليج هدسن من النُّظم المائية المالحة (الخلجان) في أمريكا الشمالية، وليستا من النُّظم العذبة."}, {"lesson": "l3", "prompt": "لو لم توجد الغازات الدفيئة في الغلاف الجوي، فماذا كان سيحدث لدرجة حرارة الأرض؟", "options": ["لانخفضت إلى ما تحت الصفر المئوي", "لارتفعت إلى أعلى من معدلها الحالي", "ما كانش هيحصل تغيير", "لاختفت الحياة البحرية فقط"], "answer": 0, "why": "الغازات الدفيئة تحتفظ بجزء من حرارة الأرض؛ ولو لم توجد لانخفضت حرارة الأرض إلى ما تحت الصفر المئوي."}, {"lesson": "l3", "prompt": "أي العوامل الطبيعية التالية إسهامه في التغير المناخي محدود جدًا مقارنة بالأنشطة البشرية؟", "options": ["الإشعاع الشمسي", "النشاط البركاني", "دورات الأرض حول الشمس", "تغيرات المحيطات"], "answer": 1, "why": "النشاط البركاني عامل طبيعي، لكن إسهامه في التغير المناخي محدود جدًا مقارنة بالأنشطة البشرية مثل حرق الوقود وإزالة الغابات."}, {"lesson": "l3", "prompt": "أي مما يأتي يربط بين إزالة الغابات والتغير المناخي؟", "options": ["إزالة الغابات تبرد الغلاف الجوي", "إزالة الغابات تمنع هطول الأمطار نهائيًا", "إزالة الغابات تزيد نسبة ثاني أكسيد الكربون في الغلاف الجوي", "إزالة الغابات تقلل نسبة الأكسجين فقط"], "answer": 2, "why": "إزالة الغابات تسهم في التغير المناخي لأنها تزيد نسبة ثاني أكسيد الكربون في الغلاف الجوي، فتفقد الأرض جزءًا من قدرتها على امتصاص الكربون."}, {"lesson": "l3", "prompt": "أي مؤتمر للمناخ اهتم بشكل خاص بقضية «الخسائر والأضرار» للدول المتضررة من التغير المناخي؟", "options": ["مؤتمر كيوتو", "مؤتمر باريس", "مؤتمر ريو", "مؤتمر شرم الشيخ COP27"], "answer": 3, "why": "مؤتمر شرم الشيخ للمناخ COP27 اهتم بشكل خاص بقضية الخسائر والأضرار للدول المتضررة من التغير المناخي، أما كيوتو وباريس فاهتما بتقليل الانبعاثات وضبط ارتفاع الحرارة."}]};
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var WHATSAPP = '201067962744';

  function n(x) { return String(x).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  var LETTERS = ['أ', 'ب', 'ج', 'د'];

  var state = { screen: 'intro', name: '', idx: 0, picks: [], orders: [] };

  function lessonOf(key) {
    for (var i = 0; i < DATA.lessons.length; i++) if (DATA.lessons[i].k === key) return DATA.lessons[i];
    return { k: key, name: key, ref: '' };
  }
  function lessonCount(k) {
    var c = 0;
    for (var i = 0; i < DATA.questions.length; i++) if (DATA.questions[i].lesson === k) c++;
    return c;
  }
  function startQuiz() {
    state.orders = DATA.questions.map(function (q) {
      var idx = q.options.map(function (_, i) { return i; });
      shuffle(idx);
      return { order: idx, answer: idx.indexOf(q.answer) };
    });
    state.picks = DATA.questions.map(function () { return null; });
    state.idx = 0;
    state.screen = 'quiz';
    render();
  }
  function score() {
    var s = 0;
    for (var i = 0; i < state.picks.length; i++) if (state.picks[i] !== null && state.picks[i] === state.orders[i].answer) s++;
    return s;
  }

  function hero() {
    var row = el('div', 'qz-hero-row');
    var img = el('img', 'qz-portrait');
    img.src = './assets/portrait.jpg';
    img.alt = 'المستر مصطفى رمضان';
    var head = el('div', 'qz-hero-head');
    head.appendChild(el('h1', 'file-title', DATA.title));
    head.appendChild(el('p', 'file-fact', '٢٠ سؤالًا تعجيزيًا · تالتة إعدادي · الترم الأول'));
    row.appendChild(img); row.appendChild(head);
    return row;
  }

  function group(label, head, child) {
    var g = el('section', 'file-group');
    var h = el('div', 'file-group-head');
    h.appendChild(el('h2', 'file-group-title', head));
    if (label) h.appendChild(el('span', 'file-group-label', label));
    g.appendChild(h);
    if (child) g.appendChild(child);
    return g;
  }
  function rows(list) {
    var box = el('div', 'file-rows');
    list.forEach(function (r) {
      var row = el('div', 'file-row');
      var key = el('div', 'file-row-key');
      key.appendChild(el('span', 'file-row-name', r.name));
      if (r.detail) key.appendChild(el('span', 'file-row-detail', r.detail));
      row.appendChild(key);
      var v = el('p', 'file-row-value' + (r.known ? ' is-known' : ''), r.value);
      row.appendChild(v);
      box.appendChild(row);
    });
    return box;
  }

  function intro() {
    var card = el('div', 'file-card');
    var header = el('header', 'file-header');
    header.appendChild(hero());
    header.appendChild(el('p', 'file-intro', DATA.intro));
    card.appendChild(header);

    card.appendChild(group(null, 'طريقة الاختبار', (function () {
      var ul = el('ul', 'file-bullets');
      ['سؤال واحد في كل مرة، وأمامك أربع إجابات.',
       'أول ما تختار، يظهر لك الصح وإيه سبب الإجابة الصح.',
       'في الآخر تظهر نتيجتك من ٢٠، ونتيجتك في كل درس، والأسئلة اللي غلطت فيها.',
       'تقدر تعيد الاختبار، وترتيب الإجابات بيتغير كل مرة.'].forEach(function (t) {
        ul.appendChild(el('li', null, t));
      });
      return ul;
    })()));

    card.appendChild(group('الوحدة', 'الأسئلة على دروس الوحدة', rows(DATA.lessons.map(function (l) {
      return { name: l.name, detail: 'كتاب الوزارة — ' + l.ref, value: n(lessonCount(l.k)) + ' أسئلة', known: true };
    }))));

    var nameWrap = el('div', 'qz-name');
    nameWrap.appendChild(el('span', 'qz-name-label', 'الاسم'));
    var input = el('input', 'qz-name-input');
    input.type = 'text';
    input.placeholder = 'اكتب اسمك الأول';
    input.value = state.name;
    input.autocomplete = 'off';
    var btn = el('button', 'qz-btn qz-btn-primary');
    btn.type = 'button';
    btn.textContent = 'ابدأ الاختبار';
    btn.disabled = !state.name.trim();
    btn.addEventListener('click', function () {
      state.name = input.value.trim();
      if (state.name) startQuiz();
    });
    input.addEventListener('input', function () { btn.disabled = !input.value.trim(); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && input.value.trim()) { state.name = input.value.trim(); startQuiz(); } });
    nameWrap.appendChild(input);
    var g = group('اكتب اسمك', 'قبل ما تبدأ', null);
    g.appendChild(el('p', 'file-intro', 'اكتب اسمك زي ما هو في الفصل، عشان يظهر في نتيجتك في آخر الاختبار.'));
    var actions = el('div', 'qz-actions');
    actions.appendChild(btn);
    actions.appendChild(el('p', 'qz-hint', 'اكتب اسمك الأول عشان تبدأ.'));
    g.appendChild(nameWrap);
    g.appendChild(actions);
    card.appendChild(g);

    var src = group('المصدر', 'مصادر المحتوى', null);
    src.appendChild(el('p', 'file-paragraph', 'الأسئلة كلها من كتاب الدراسات الاجتماعية الرسمي للصف الثالث الإعدادي، الفصل الدراسي الأول، طبعة ٢٠٢٦/٢٠٢٧ — بدون أي سؤال بره المنهج.'));
    var a = el('a', 'file-link', 'كتاب الوزارة — الدراسات الاجتماعية، تالتة إعدادي، الترم الأول (PDF)');
    a.href = 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Social_studies_prep3_t1.pdf';
    a.target = '_blank'; a.rel = 'noopener noreferrer';
    src.appendChild(a);
    card.appendChild(src);

    card.appendChild(el('p', 'file-closing', 'اختبارات تعجيزية — العباقرة في الدراسات الاجتماعية — المستر مصطفى رمضان'));
    var ch = el('p', 'file-channel');
    var ca = el('a', null, 'قناة العباقرة على واتساب');
    ca.href = 'https://whatsapp.com/channel/0029Vb7Hy8uAu3aIeozLGg45';
    ca.target = '_blank'; ca.rel = 'noopener noreferrer';
    ch.appendChild(ca);
    card.appendChild(ch);
    return card;
  }

  function quiz() {
    var card = el('div', 'file-card');
    var top = el('div', 'file-header');
    top.appendChild(el('p', 'file-fact', DATA.title + ' · تالتة إعدادي · الترم الأول'));
    card.appendChild(top);
    var stage = el('div', 'qz-stage');

    var prog = el('div', 'qz-progress');
    var meta = el('div', 'qz-progress-meta');
    meta.appendChild(el('span', null, 'سؤال ' + n(state.idx + 1) + ' من ' + n(DATA.questions.length)));
    meta.appendChild(el('span', 'qz-progress-score', 'صح: ' + n(score())));
    prog.appendChild(meta);
    var bar = el('div', 'qz-bar');
    var fill = el('div', 'qz-bar-fill');
    fill.style.width = Math.round(((state.idx) / DATA.questions.length) * 100) + '%';
    bar.appendChild(fill);
    prog.appendChild(bar);
    stage.appendChild(prog);

    var q = DATA.questions[state.idx];
    var order = state.orders[state.idx];
    stage.appendChild(el('p', 'qz-topic', lessonOf(q.lesson).name));
    stage.appendChild(el('h2', 'qz-question', q.prompt));

    var opts = el('div', 'qz-options');
    var picked = state.picks[state.idx];
    var answered = picked !== null;
    order.order.forEach(function (origIdx, pos) {
      var text = q.options[origIdx];
      var b = el('button', 'qz-option');
      b.type = 'button';
      b.appendChild(el('span', 'qz-letter', LETTERS[pos]));
      b.appendChild(el('span', 'qz-option-text', text));
      if (answered) {
        b.disabled = true;
        if (pos === order.answer) { b.classList.add('is-correct'); b.appendChild(el('span', 'qz-mark', 'الصح')); }
        else if (pos === picked) { b.classList.add('is-wrong'); b.appendChild(el('span', 'qz-mark is-wrong', 'إجابتك')); }
        else b.classList.add('is-muted');
      } else {
        b.addEventListener('click', function () {
          state.picks[state.idx] = pos;
          render();
        });
      }
      opts.appendChild(b);
    });
    stage.appendChild(opts);

    if (answered) {
      var ok = picked === order.answer;
      var fb = el('div', 'qz-feedback' + (ok ? '' : ' is-wrong'));
      fb.appendChild(el('p', 'qz-verdict', ok ? 'إجابة صحيحة' : 'الإجابة غلط'));
      if (!ok) fb.appendChild(el('p', 'qz-correct', 'الإجابة الصح: (' + LETTERS[order.answer] + ') ' + q.options[q.answer]));
      fb.appendChild(el('p', 'qz-why', q.why));
      stage.appendChild(fb);
    }

    var actions = el('div', 'qz-actions');
    if (answered) {
      var next = el('button', 'qz-btn qz-btn-primary');
      next.type = 'button';
      next.textContent = state.idx === DATA.questions.length - 1 ? 'اعرض النتيجة' : 'السؤال اللي بعده';
      next.addEventListener('click', function () {
        if (state.idx === DATA.questions.length - 1) { state.screen = 'result'; }
        else state.idx++;
        render();
      });
      actions.appendChild(next);
    } else {
      actions.appendChild(el('p', 'qz-hint', 'اختر إجابة من الأربعة.'));
    }
    stage.appendChild(actions);
    card.appendChild(stage);
    return card;
  }

  function waText(s, total, pct, perLesson) {
    var lines = [];
    lines.push('نتيجة اختبار تعجيزي — ' + DATA.shortUnit + ' — تالتة إعدادي');
    lines.push('الاسم: ' + state.name);
    lines.push('الدرجة: ' + n(s) + ' من ' + n(total) + ' (' + n(pct) + '٪)');
    lines.push('النتيجة حسب الدرس:');
    perLesson.forEach(function (r) { lines.push('• ' + r.name + ': ' + n(r.right) + ' من ' + n(r.count)); });
    lines.push('العباقرة في الدراسات الاجتماعية — المستر مصطفى رمضان');
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function result() {
    var card = el('div', 'file-card');
    card.appendChild(hero());
    var stage = el('div', 'qz-stage');
    var total = DATA.questions.length;
    var s = score();
    var pct = Math.round((s / total) * 100);

    var box = el('section', 'qz-result');
    box.appendChild(el('p', 'qz-result-label', 'نتيجة ' + state.name + ' — ' + DATA.shortUnit + ' · تالتة إعدادي'));
    var sc = el('p', 'qz-result-score', n(s));
    var tot = el('span', 'qz-result-total', ' من ' + n(total));
    sc.appendChild(tot);
    box.appendChild(sc);
    box.appendChild(el('p', 'qz-result-percent', n(pct) + ' في المية'));
    var msg = pct >= 90 ? 'ممتاز يا ' + state.name + '. الأسئلة دي مش سهلة، والنتيجة دي معناها إنك فاهم الوحدة كويس.'
      : pct >= 75 ? 'نتيجة كويسة. راجع الأجزاء اللي تحت، وحاول تعيد الاختبار بعد يومين.'
      : pct >= 50 ? 'نص الطريق. الأجزاء اللي تحت محتاجة مراجعة من الكتاب قبل ما تعيد.'
      : 'راجع دروس الوحدة من الكتاب الأول، وبعدين أعِد الاختبار.';
    box.appendChild(el('p', 'qz-result-message', msg));
    stage.appendChild(box);

    var perLesson = DATA.lessons.map(function (l) {
      var right = 0, count = 0;
      DATA.questions.forEach(function (q, i) {
        if (q.lesson !== l.k) return;
        count++;
        if (state.picks[i] === state.orders[i].answer) right++;
      });
      return { name: l.name.replace(/^الدرس [^:]+: /, ''), right: right, count: count };
    });

    var send = group('ابعت نتيجتك', 'ابعت نتيجتك', null);
    var wrap = el('div', 'qz-send');
    var a = el('a', 'qz-btn qz-btn-primary qz-send-btn', 'ابعت نتيجتك للمستر');
    a.href = waText(s, total, pct, perLesson);
    a.target = '_blank'; a.rel = 'noopener noreferrer';
    wrap.appendChild(a);
    wrap.appendChild(el('p', 'qz-hint', 'الزرار بيفتح واتساب برسالة جاهزة فيها اسمك ودرجتك، وأنت بس تدوس «إرسال».'));
    send.appendChild(wrap);
    stage.appendChild(send);

    stage.appendChild(group('النتيجة حسب الدرس', 'النتيجة حسب الدرس', rows(perLesson.map(function (r) {
      return { name: r.name, value: n(r.right) + ' من ' + n(r.count), known: r.right === r.count };
    }))));

    var wrong = [];
    DATA.questions.forEach(function (q, i) {
      if (state.picks[i] !== state.orders[i].answer) wrong.push({ q: q, i: i });
    });
    var revGroup = group('المراجعة', 'الأسئلة اللي غلطت فيها', null);
    if (!wrong.length) {
      revGroup.appendChild(el('p', 'file-paragraph', 'مفيش سؤال غلط. جرّب الاختبار تاني بعد يومين تتأكد إن المعلومة ثابتة.'));
    } else {
      var revList = el('ul', 'qz-review');
      wrong.forEach(function (w) {
        var li = el('li', null);
        li.appendChild(el('span', 'qz-review-topic', lessonOf(w.q.lesson).name));
        li.appendChild(el('p', 'qz-review-question', w.q.prompt));
        li.appendChild(el('p', 'qz-review-answer', 'الإجابة الصح: ' + w.q.options[w.q.answer]));
        li.appendChild(el('p', 'qz-why', w.q.why));
        revList.appendChild(li);
      });
      revGroup.appendChild(revList);
    }
    stage.appendChild(revGroup);

    var acts = el('div', 'qz-actions');
    var again = el('button', 'qz-btn qz-btn-primary');
    again.type = 'button';
    again.textContent = 'أعد الاختبار';
    again.addEventListener('click', startQuiz);
    acts.appendChild(again);
    stage.appendChild(acts);

    card.appendChild(stage);
    card.appendChild(el('p', 'file-closing', 'اختبارات تعجيزية — العباقرة في الدراسات الاجتماعية — المستر مصطفى رمضان'));
    return card;
  }

  function render() {
    var root = document.getElementById('root');
    root.innerHTML = '';
    var scr = state.screen === 'intro' ? intro() : state.screen === 'quiz' ? quiz() : result();
    root.appendChild(scr);
    window.scrollTo(0, 0);
  }

  render();
})();
