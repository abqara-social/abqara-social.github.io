/* اختبار تعجيزي — تطبيق صفحة الاختبار (فانيلا JS، نفس تصميم اختبارات المنصة) */
(function () {
  var DATA = {"slug": "g3-h1", "title": "اختبار تعجيزي — الوحدة الأولى", "unit": "الوحدة الأولى: الملاحم الطبيعية والحضارية لقارات العالم الجديد", "shortUnit": "الوحدة الأولى", "intro": "٢٠ سؤالًا تعجيزيًا على الوحدة الأولى: الموقع ومظاهر السطح، وحضارتي المايا والإنكا، والكشوف الجغرافية ونتائجها. كل سؤال محتاج ربط بين معلومتين أو أكتر من الكتاب، أو استثناء عبارة غلط، أو ترتيب زمني — مش سؤال حفظ.", "lessons": [{"k": "l1", "name": "الدرس الأول: موقع ومظاهر سطح قارات العالم الجديد", "ref": "ص ١٠–١٩"}, {"k": "l2", "name": "الدرس الثاني: الحضارات القديمة في الأمريكيتين", "ref": "ص ٢٠–٢٥"}, {"k": "l3", "name": "الدرس الثالث: الكشوف الجغرافية لقارات العالم الجديد", "ref": "ص ٢٦–٣٣"}], "questions": [{"lesson": "l1", "prompt": "قارتان من قارات العالم الجديد تقعان بالكامل في نصف الكرة الجنوبي، وإحداهما أكبر مساحة من الأخرى. أي العبارات التالية صحيحة؟", "options": ["أستراليا والقارة القطبية الجنوبية، والقارة القطبية الجنوبية أكبر مساحة", "أستراليا والقارة القطبية الجنوبية، وأستراليا أكبر مساحة", "أمريكا الجنوبية وأستراليا، وأمريكا الجنوبية أكبر مساحة", "أمريكا الشمالية والقارة القطبية الجنوبية، وأمريكا الشمالية أكبر مساحة"], "answer": 0, "why": "أستراليا والقارة القطبية الجنوبية تقعان بالكامل في نصف الكرة الجنوبي، والقطبية الجنوبية أكبر مساحة من أستراليا. أما أمريكا الجنوبية فيمر بها خط الاستواء، وأمريكا الشمالية في نصف الكرة الشمالي."}, {"lesson": "l1", "prompt": "لماذا تضيق السهول الساحلية المطلة على المحيط الهادي في أمريكا الجنوبية، بينما تتسع السهول المطلة على المحيط الأطلنطي؟", "options": ["لأن الأمطار أغزر على الساحل الأطلنطي", "لأن جبال الإنديز تقترب من الساحل الغربي وتترك مساحة أوسع شرقًا", "لأن الساحل الغربي أكثر تعرضًا للزلازل", "لأن الأنهار الغربية أعمق وأوسع"], "answer": 1, "why": "السهول الساحلية تضيق في الغرب لأن جبال الإنديز تسير قريبة من خط الساحل، فتقل المساحة بين الجبال والبحر، وتتسع في الشرق لابتعاد الجبال عن الساحل."}, {"lesson": "l1", "prompt": "هضبتان في العالم الجديد: الأولى تصلح لتوليد الطاقة الكهرومائية لكثرة الشلالات والمساقط المائية، والثانية تُعد من أغنى الهضاب بالثروات المعدنية. أي الترتيبات التالية صحيح؟", "options": ["البرازيل — لبرادور", "غرب أستراليا — البرازيل", "لبرادور — البرازيل", "غرب أستراليا — لبرادور"], "answer": 2, "why": "هضبة لبرادور في أمريكا الشمالية تصلح للطاقة الكهرومائية لكثرة الشلالات والمساقط المائية بها، وهضبة البرازيل في شرق أمريكا الجنوبية من أكبر هضابها وتضم ثروات معدنية."}, {"lesson": "l1", "prompt": "أي العبارات التالية غير صحيحة عن قارات العالم الجديد؟", "options": ["هضبة غرب أستراليا تشغل نحو ثلثي مساحة القارة ويغلب عليها الطابع الصحراوي", "أستراليا تقع في النصفين الجنوبي والشرقي، ووصف موقعها بهذا الشكل وصف فلكي", "أستراليا أصغر قارات العالم الجديد مساحة", "قناة بنما تربط المحيط الأطلنطي بالمحيط الهندي"], "answer": 3, "why": "قناة بنما تربط المحيط الأطلنطي بالمحيط الهادي وليس الهندي، وتختصر آلاف الكيلومترات في التجارة العالمية. أما باقي العبارات فصحيحة."}, {"lesson": "l1", "prompt": "طالب كتب: «كل قارات العالم الجديد تقع في نصف الكرة الغربي». أي قارة تجعل هذه العبارة غير دقيقة؟", "options": ["أستراليا", "أمريكا الشمالية", "أمريكا الجنوبية", "القارة القطبية الجنوبية"], "answer": 0, "why": "أستراليا تقع في النصفين الجنوبي والشرقي، فهي خارج نصف الكرة الغربي، أما قارات الأمريكتين فتقعه في النصف الغربي."}, {"lesson": "l1", "prompt": "قارة مساحتها أكبر من أستراليا وأقل من أمريكا الجنوبية، وتقع بالكامل جنوب خط الاستواء. هي...", "options": ["أوروبا", "القارة القطبية الجنوبية", "أمريكا الشمالية", "جرينلاند"], "answer": 1, "why": "ترتيب المساحة: أمريكا الشمالية ثم أمريكا الجنوبية ثم القارة القطبية الجنوبية ثم أستراليا. والقطبية الجنوبية تقع بالكامل في نصف الكرة الجنوبي، أما جرينلاند فهي جزيرة وليست قارة."}, {"lesson": "l1", "prompt": "أي الجزر التالية تُعد أكبر جزر قارة أمريكا الشمالية؟", "options": ["تسمانيا", "مدغشقر", "جرينلاند", "كوبا"], "answer": 2, "why": "جرينلاند أكبر جزر قارة أمريكا الشمالية، أما تسمانيا فجزيرة تابعة لأستراليا ومدغشقر تابعة لأفريقيا."}, {"lesson": "l2", "prompt": "أي مما يأتي يوضح أن حضارة المايا لم تكن دولة موحدة؟", "options": ["دوّنت أحداثها بالكتابة التصويرية على جدران المعابد", "قسّمت السنة إلى ٣٦٥ يومًا", "بنَت هرم كوكولكان", "بنَت مدنًا مستقلة لكل منها ملك وجيش، ولم تعرف حكومة مركزية موحدة"], "answer": 3, "why": "المايا قامت على مدن مستقلة لكل منها ملك وجيش، ولم تعرف حكومة مركزية موحدة، وهذا هو الدليل على أنها لم تكن دولة موحدة."}, {"lesson": "l2", "prompt": "شعب بنى هرم كوكولكان، وقسّم السنة إلى ٣٦٥ يومًا، ودوّن أحداثه بالكتابة التصويرية على جدران المعابد. هذا الشعب هو...", "options": ["المايا", "المصريون القدماء", "سكان أستراليا الأصليون", "الإنكا"], "answer": 0, "why": "هذه السمات الثلاث للمايا: هرم كوكولكان في المكسيك، والسنة ٣٦٥ يومًا تدل على تقدمهم في الفلك، والكتابة التصويرية على جدران المعابد."}, {"lesson": "l2", "prompt": "أي العبارات التالية غير صحيحة عن حضارة الإنكا؟", "options": ["زرعت المدرجات على سفوح الجبال وشقت القنوات", "استخدمت الكتابة التصويرية على جدران المعابد", "قامت في غرب أمريكا الجنوبية في منطقة جبال الإنديز", "استخدمت الكيبو لتوثيق المعلومات"], "answer": 1, "why": "الكتابة التصويرية على جدران المعابد من سمات المايا، أما الإنكا فاستخدمت الكيبو، وهو نظام رياضي لتوثيق المعلومات."}, {"lesson": "l2", "prompt": "لماذا يُعد استخدام الإنكا للكيبو دليلًا على تقدمهم في الرياضيات؟", "options": ["لأنه كان بديلًا عن العمارة", "لأنه كان وسيلة للكتابة التصويرية", "لأنه نظام لتسجيل المعلومات والأعداد بالعقد والحبال", "لأنه استُخدم في قياس الزمن فقط"], "answer": 2, "why": "الكيبو نظام رياضي استخدمه الإنكا لتوثيق المعلومات وتسجيل الأعداد بالعقد، ويدل على تقدمهم في الرياضيات."}, {"lesson": "l2", "prompt": "أي مما يأتي يعد فرقًا جوهريًا بين حضارتي المايا والإنكا؟", "options": ["المايا عرفت العمارة الضخمة، والإنكا لم تعرفها", "المايا عبدت الشمس، والإنكا لم تعبدها", "المايا لم تعرف الزراعة، والإنكا عرفتها", "المايا في أقصى جنوب أمريكا الشمالية، والإنكا في غرب أمريكا الجنوبية"], "answer": 3, "why": "المايا قامت في أقصى جنوب أمريكا الشمالية (المكسيك ويوكاتان)، والإنكا في غرب أمريكا الجنوبية في منطقة الإنديز، وكلتاهما عرفت العمارة الضخمة والزراعة."}, {"lesson": "l2", "prompt": "أي مما يأتي ليس وجه تشابه بين حضارات الأمريكتين القديمة والحضارة المصرية القديمة؟", "options": ["عبادة نفس الآلهة", "العمارة الضخمة", "الكتابة بالرموز", "الإيمان بالحياة بعد الموت"], "answer": 0, "why": "أوجه التشابه هي العمارة الضخمة والكتابة بالرموز والاهتمام بعلم الفلك والإيمان بالحياة بعد الموت، أما عبادة نفس الآلهة فغير صحيحة."}, {"lesson": "l3", "prompt": "أي الدوافع التالية كان الأكثر ارتباطًا بالبحث عن طريق بحري جديد للهند وشرق آسيا؟", "options": ["الدافع الديني", "الدافع الاقتصادي", "الدافع العلمي", "الدافع العسكري"], "answer": 1, "why": "الدافع الاقتصادي هو البحث عن طرق تجارية جديدة للهند وشرق آسيا دون المرور بطريق الحرير، والرغبة في الذهب والفضة والتوابل."}, {"lesson": "l3", "prompt": "رتّب الأحداث التالية زمنيًا: (١) رحلة ماجلان حول العالم (٢) وصول كولومبوس إلى جزر البهاما (٣) وصول جيمس كوك إلى الساحل الشرقي لأستراليا.", "options": ["٢ ← ٣ ← ١", "٣ ← ١ ← ٢", "٢ ← ١ ← ٣", "١ ← ٢ ← ٣"], "answer": 2, "why": "كولومبوس وصل إلى جزر البهاما أولًا، ثم جاءت رحلة ماجلان التي أثبت رفاقه بها كروية الأرض، ثم وصل جيمس كوك إلى الساحل الشرقي لأستراليا وأعلن تبعيتها لبريطانيا."}, {"lesson": "l3", "prompt": "أي العبارات التالية غير صحيحة عن نتائج الكشوف الجغرافية؟", "options": ["أثبتت رحلة ماجلان كروية الأرض", "تحوّل المحيط الأطلنطي إلى طريق تجاري رئيسي", "تدفق الذهب والفضة من العالم الجديد إلى أوروبا", "انتهت تجارة الرقيق في العالم بعد الكشوف"], "answer": 3, "why": "تجارة الرقيق لم تنتهِ بالكشوف، بل ازدهرت بعدها لاستغلال البشر في العمل الإجباري بالمزارع والمناجم في العالم الجديد."}, {"lesson": "l3", "prompt": "لماذا مات أعداد كبيرة من السكان الأصليين في الأمريكتين بعد الكشوف، رغم أن الأوروبيين لم يقضوا عليهم بالحرب في كل مكان؟", "options": ["لأنه لم تكن لديهم مناعة ضد أوبئة وافدة كالجدري والإنفلونزا", "لأنهم رفضوا الزراعة", "لأن مناخ القارة تغير فجأة", "لأنهم هاجروا إلى أوروبا"], "answer": 0, "why": "انتشرت بين السكان الأصليين أوبئة وافدة مثل الجدري والإنفلونزا لم تكن لديهم مناعة ضدها، فماتت أعداد كبيرة منهم."}, {"lesson": "l3", "prompt": "ما العلاقة بين موت أعداد كبيرة من السكان الأصليين وانتشار تجارة الرقيق من أفريقيا؟", "options": ["زيادة عدد سكان أوروبا", "الحاجة إلى أيدٍ عاملة في المزارع والمناجم بعد نقص السكان الأصليين", "رغبة الأفارقة في الهجرة إلى العالم الجديد", "اتفاق ثقافي بين الملوك الأفارقة والأوروبيين"], "answer": 1, "why": "بنقص السكان الأصليين احتاج المستعمرون إلى أيدٍ عاملة في المزارع والمناجم، فاتجهوا إلى استيراد الأفارقة وبيعهم وشراءهم، وهي تجارة الرقيق."}, {"lesson": "l3", "prompt": "قضية «مابو» في أستراليا ترتبط بـ...", "options": ["اكتشاف الساحل الشرقي للقارة", "إنشاء قناة بنما", "حقوق السكان الأصليين في أراضيهم", "تقسيم القارة إلى مستعمرات"], "answer": 2, "why": "قضية مابو تتعلق بحقوق السكان الأصليين التاريخية في أراضيهم في أستراليا."}, {"lesson": "l3", "prompt": "أي العبارات التالية تعبر بدقة عن أثر الكشوف الجغرافية على خريطة التجارة العالمية؟", "options": ["توقف التجارة بين أوروبا وآسيا تمامًا", "أصبحت أستراليا أكبر مركز تجاري في العالم", "تحوّل البحر المتوسط إلى الطريق التجاري الأول", "انتقال مركز التجارة إلى المحيط الأطلنطي بعد أن كان البحر المتوسط مركزًا للتجارة"], "answer": 3, "why": "من النتائج الاقتصادية للكشوف أن المحيط الأطلنطي تحول إلى طريق تجاري رئيسي، وانتقل ثقل التجارة إليه بعد أن كان البحر المتوسط مركزها."}]};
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
