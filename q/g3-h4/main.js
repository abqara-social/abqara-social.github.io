/* اختبار تعجيزي — تطبيق صفحة الاختبار (فانيلا JS، نفس تصميم اختبارات المنصة) */
(function () {
  var DATA = {"slug": "g3-h4", "title": "اختبار تعجيزي — الوحدة الرابعة", "unit": "الوحدة الرابعة: الحركة الوطنية في مواجهة الاحتلال البريطاني", "shortUnit": "الوحدة الرابعة", "intro": "٢٠ سؤالًا تعجيزيًا على الوحدة الرابعة: الثورة العرابية وبداية الاحتلال، وكفاح مصطفى كامل ومحمد فريد. الأسئلة كلها ترتيب زمني وتصنيف أسباب وربط نتائج واستثناء، مع تواريخ وأسماء لازم تتأكد منها.", "lessons": [{"k": "l1", "name": "الدرس الأول: الثورة العرابية وبداية الاحتلال البريطاني لمصر", "ref": "ص ٩٢–٩٩"}, {"k": "l2", "name": "الدرس الثاني: كفاح الحركة الوطنية وبناء الوعي الوطني (مصطفى كامل ومحمد فريد)", "ref": "ص ١٠٠–١٠٥"}], "questions": [{"lesson": "l1", "prompt": "في أي سنة تولى الخديو توفيق حكم مصر، وبعد أي حدث؟", "options": ["١٨٧٦م، بعد إنشاء صندوق الدين", "١٨٨٢م، بعد الاحتلال البريطاني", "١٨٧٩م، بعد عزل والده الخديو إسماعيل", "١٨٦٦م، بعد إنشاء مجلس شورى النواب"], "answer": 2, "why": "تولى الخديو توفيق الحكم سنة ١٨٧٩م بعد عزل والده الخديو إسماعيل، وبدأ حكمه وسط أزمة مالية ومطالب دستورية."}, {"lesson": "l1", "prompt": "ما خطورة إعادة نظام المراقبة المالية الثنائية في عهد توفيق؟", "options": ["كان يمنع الاقتراض من الخارج", "كان من حق الرقيبين الأجنبيين الاطلاع على ميزانية الدولة وحضور جلسات مجلس الوزراء", "كان يمنح الفلاحين إعفاءً من الضرائب", "كان يلغي مجلس شورى النواب نهائيًا"], "answer": 1, "why": "المراقبة المالية الثنائية نظام مالي أعاده توفيق، وكان من حق الرقيبين الأجنبيين فيه الاطلاع على ميزانية الدولة وحضور جلسات مجلس الوزراء، وهو تدخل أجنبي في شؤون البلاد."}, {"lesson": "l1", "prompt": "تفضيل وزير الحربية عثمان رفقي للأتراك على المصريين في الترقيات يُعد سببًا للثورة العرابية من النوع...", "options": ["الاجتماعي", "الديني", "العسكري", "الاقتصادي"], "answer": 2, "why": "السبب العسكري للثورة هو اضطهاد عثمان رفقي وزير الحربية للضباط المصريين وتفضيله الأتراك عليهم في الترقيات."}, {"lesson": "l1", "prompt": "ما الذي حرّك الضباط والجنود في حادثة قصر النيل في فبراير ١٨٨١م؟", "options": ["قرار بزيادة رواتب الجيش", "إعلان اتفاقية الحكم الثنائي للسودان", "قصف الإسكندرية", "أمر الخديو بالقبض على أحمد عرابي وزملائه ومحاكمتهم عسكريًا"], "answer": 3, "why": "غضب الضباط من تهديد عثمان رفقي بعزل كبار الضباط، ولما لم يستجب الخديو لمطالبهم أمر بالقبض على عرابي وزملائه ومحاكمتهم عسكريًا، فتحرك الجنود وأخرجوهم من قصر النيل."}, {"lesson": "l1", "prompt": "أي المطالب التالية لم يكن من مطالب مظاهرة عابدين في ٩ سبتمبر ١٨٨١م؟", "options": ["إلغاء اتفاقية الحكم الثنائي للسودان", "عزل وزارة رياض باشا", "زيادة عدد الجيش", "تشكيل مجلس نواب"], "answer": 0, "why": "مطالب المظاهرة كانت عزل وزارة رياض باشا وزيادة عدد الجيش وتشكيل مجلس نواب، أما اتفاقية الحكم الثنائي للسودان فجاءت سنة ١٨٩٩م أي بعد المظاهرة."}, {"lesson": "l1", "prompt": "أي ترتيب زمني صحيح للأحداث التالية؟", "options": ["المذكرة الأولى ← حادثة قصر النيل ← مظاهرة عابدين ← قصف الإسكندرية", "مظاهرة عابدين ← حادثة قصر النيل ← قصف الإسكندرية ← المذكرة الأولى", "قصف الإسكندرية ← المذكرة الأولى ← مظاهرة عابدين ← حادثة قصر النيل", "حادثة قصر النيل ← مظاهرة عابدين ← المذكرة المشتركة الأولى ← قصف الإسكندرية"], "answer": 3, "why": "قصر النيل في فبراير ١٨٨١م، ثم مظاهرة عابدين في ٩ سبتمبر ١٨٨١م، ثم المذكرة المشتركة الأولى في يناير ١٨٨٢م، ثم قصف الإسكندرية في ١١ يوليو ١٨٨٢م."}, {"lesson": "l1", "prompt": "المذكرة المشتركة الأولى في يناير ١٨٨٢م أرسلتها بريطانيا وفرنسا بهدف...", "options": ["المطالبة بجلاء القوات البريطانية", "الاعتراف باستقلال مصر", "تأييد الخديو توفيق في مواجهة الحركة الوطنية", "إعلان دعم مطالب الجيش المصري"], "answer": 2, "why": "أرسلت بريطانيا وفرنسا المذكرة المشتركة الأولى في يناير ١٨٨٢م خوفًا من تصاعد الحركة الوطنية، وتأييدًا للخديو توفيق."}, {"lesson": "l1", "prompt": "ما الذي طالبت به المذكرة المشتركة الثانية في مايو ١٨٨٢م؟", "options": ["زيادة عدد الجيش المصري", "إقالة وزارة البارودي وإبعاد أحمد عرابي وتقليص نفوذ الجيش", "عزل الخديو توفيق", "إلغاء الديون المصرية"], "answer": 1, "why": "طالبت المذكرة الثانية بإقالة وزارة البارودي وإبعاد عرابي وتقليص نفوذ الجيش، وهو ما رفضه الوطنيون."}, {"lesson": "l1", "prompt": "ما الذريعة التي اتخذتها بريطانيا لضرب الإسكندرية ثم احتلال مصر؟", "options": ["مشاجرة الإسكندرية والادعاء بأن أرواح الأجانب في خطر", "رفض مصر مد امتياز قناة السويس", "ثورة في السودان", "طلب الخديو توفيق التدخل"], "answer": 0, "why": "اتخذت بريطانيا مشاجرة الإسكندرية ذريعة، وادّعت أن أرواح الأجانب في خطر، فضربت الإسكندرية في ١١ يوليو ١٨٨٢م ثم احتلت مصر."}, {"lesson": "l1", "prompt": "أي مما يأتي يفسر هزيمة الجيش المصري في معركة التل الكبير؟", "options": ["تخلي الخديو توفيق عن السلطة", "سماح دليسبس للإنجليز بالمرور في قناة السويس رغم تعهده لعرابي، مع نقص الجنود والعتاد", "انخفاض عدد الجنود الإنجليز عن المصريين", "انسحاب عرابي من المعركة قبل بدئها"], "answer": 1, "why": "خان دليسبس تعهده لعرابي بعدم استخدام قناة السويس في الحرب فمرّ الإنجليز منها، وزاد الأمر نقص الجنود والعتاد، فانهزم الجيش في سبتمبر ١٨٨٢م، ثم نُفي عرابي وزملاؤه إلى سيلان."}, {"lesson": "l1", "prompt": "بعد الاحتلال البريطاني لمصر، من كان صاحب السلطة الفعلية في إدارة شؤون البلاد؟", "options": ["مجلس شورى النواب", "الحزب الوطني", "المعتمد البريطاني", "الخديو"], "answer": 2, "why": "بعد الاحتلال سيطر المعتمد البريطاني على السلطة الفعلية في إدارة شؤون مصر، وبقي الحكام المصريون صوريين في كثير من الأمور."}, {"lesson": "l1", "prompt": "أي مما يأتي يعبر عن أثر سياسة الاحتلال في التعليم؟", "options": ["إلغاء مجانية التعليم وخفض ميزانيته وتغيير المناهج فانتشرت الأمية", "زيادة ميزانية التعليم وبناء المدارس", "إجبار الطلاب على تعلم اللغات الشرقية", "منع تدريس التاريخ المصري فقط"], "answer": 0, "why": "في عهد الاحتلال أُلغيت مجانية التعليم وخُفّضت ميزانيته وغُيّرت المناهج، فانتشرت الأمية وتراجع دور المدرسة في بناء الوعي."}, {"lesson": "l1", "prompt": "التوسع في زراعة القطن في عهد الاحتلال كان يخدم في المقام الأول...", "options": ["مصانع النسيج المصرية", "مصانع بريطانيا وحاجاتها من القطن", "تصدير القطن إلى اليابان", "تنويع المحاصيل الزراعية"], "answer": 1, "why": "وجّه الاحتلال الاقتصاد المصري للتوسع في زراعة القطن لخدمة المصانع البريطانية، مع ضرائب باهظة لسداد الديون."}, {"lesson": "l2", "prompt": "ما موقف الخديو عباس حلمي الثاني من الحركة الوطنية؟", "options": ["أسس الحزب الوطني", "دعم الحركة الوطنية حتى وفاته", "رفض تولي الحكم من البداية", "بدأ بمقاومة التدخل البريطاني ثم تخلى عن الحركة الوطنية وتقرب من الاحتلال"], "answer": 3, "why": "تولى عباس حلمي الثاني الحكم سنة ١٨٩٢م بعد وفاة والده توفيق، وبدأ عهده بمقاومة التدخل البريطاني، لكنه لما زاد ضغط الاحتلال ضعف أمله في الجلاء فتخلى عن الحركة الوطنية."}, {"lesson": "l2", "prompt": "لماذا يُلقّب مصطفى كامل بأنه باعث الحركة الوطنية الحديثة؟", "options": ["لأنه أنشأ صحافة وطنية وحزبًا سياسيًا ونظّم الكفاح بأساليب جديدة بعد فشل الثورة العرابية", "لأنه وقّع معاهدة الجلاء", "لأنه أول من طالب بمد امتياز قناة السويس", "لأنه قاد الجيش في التل الكبير"], "answer": 0, "why": "بعد فشل الثورة العرابية أدرك الجيل الجديد أن السلاح وحده لا يكفي، فقاد مصطفى كامل الكفاح بالصحافة والحزب والتعليم وبناء الوعي، ولذلك يُعد باعث الحركة الوطنية الحديثة."}, {"lesson": "l2", "prompt": "أي ترتيب زمني صحيح لإنجازات مصطفى كامل؟", "options": ["تأسيس الحزب الوطني ← إصدار اللواء ← إنشاء الجامعة المصرية", "إصدار جريدة اللواء ١٩٠٠م ← تأسيس الحزب الوطني ١٩٠٧م ← إنشاء الجامعة المصرية ١٩٠٨م", "إنشاء الجامعة المصرية ← إصدار اللواء ← تأسيس الحزب الوطني", "إصدار اللواء ← إنشاء الجامعة المصرية ← تأسيس الحزب الوطني"], "answer": 1, "why": "أنشأ مصطفى كامل جريدة اللواء سنة ١٩٠٠م، وأسس الحزب الوطني سنة ١٩٠٧م واتخذ «الجلاء» مطلبًا أساسيًا، ودعا إلى تأسيس أول جامعة مصرية التي أُنشئت سنة ١٩٠٨م بتبرعات المصريين."}, {"lesson": "l2", "prompt": "كيف استفاد مصطفى كامل من حادثة دنشواي سنة ١٩٠٦م؟", "options": ["استغلها لتجنيد الفلاحين في الجيش", "استغلها للمطالبة بمد امتياز قناة السويس", "استغلها لكسب تأييد الرأي العام الأوروبي ببيان تعارض ممارسات الاحتلال مع مبادئ الحرية والعدالة", "استغلها للتحالف مع الخديو"], "answer": 2, "why": "في دنشواي قُتل ضابط إنجليزي، فأقامت السلطات محاكمات عسكرية وأعدمت أربعة فلاحين، فاستغل مصطفى كامل الحادثة لفضح وحشية الاحتلال أمام الرأي العام الأوروبي، مبينًا تعارض ممارساته مع مبادئ الحرية والعدالة والإنسانية."}, {"lesson": "l2", "prompt": "ما أثر الاتفاق الودي سنة ١٩٠٤م على الحركة الوطنية المصرية؟", "options": ["منح الاتفاق مصر استقلالًا داخليًا", "انضمت فرنسا إلى جانب مصر ضد بريطانيا", "أوقف الاتفاق الاحتلال البريطاني", "تخلت فرنسا عن مساندة الحركة الوطنية بعد اعترافها بالنفوذ البريطاني في مصر"], "answer": 3, "why": "في الاتفاق الودي ١٩٠٤م اعترفت فرنسا بالنفوذ البريطاني في مصر مقابل اعتراف بريطانيا بنفوذها في المغرب، فتخلت فرنسا عن مساندة الحركة الوطنية، وهو ما أضعف موقف مصطفى كامل في أوروبا."}, {"lesson": "l2", "prompt": "أي مما يأتي يوضح الفرق بين اهتمام مصطفى كامل ومحمد فريد في مجال التعليم؟", "options": ["مصطفى كامل دعا إلى الجامعة المصرية، ومحمد فريد أنشأ المدارس الليلية لتعليم الفقراء والعمال", "كلاهما رفض التعليم الحديث", "محمد فريد ألغى البعثات العلمية", "مصطفى كامل أنشأ المدارس الليلية، ومحمد فريد أنشأ الجامعة"], "answer": 0, "why": "مصطفى كامل اهتم بالدعوة إلى إنشاء الجامعة المصرية، أما محمد فريد فأنشأ المدارس الليلية لتعليم الفقراء والعمال مجانًا، وأنشأ نقابات للعمال والصناع."}, {"lesson": "l2", "prompt": "لماذا كانت ظروف محمد فريد أصعب من ظروف مصطفى كامل؟", "options": ["لأنه لم يكن عضوًا في الحزب الوطني", "لأنه رفض الدعوة إلى الدستور", "لأنه كان يعيش خارج مصر", "لأنه واجه جبهة موحدة من الاحتلال البريطاني والخديو معًا"], "answer": 3, "why": "تولى محمد فريد رئاسة الحزب الوطني سنة ١٩٠٨م في ظروف صعبة أمام جبهة موحدة من الاحتلال والخديو، بعد أن تخلى الخديو عن الحركة الوطنية."}]};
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
