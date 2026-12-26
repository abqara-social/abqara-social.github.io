/* اختبار تعجيزي — تطبيق صفحة الاختبار (فانيلا JS، نفس تصميم اختبارات المنصة) */
(function () {
  var DATA = {"slug": "g3-h2", "title": "اختبار تعجيزي — الوحدة الثانية", "unit": "الوحدة الثانية: مصر في عصر «محمد علي» وخلفائه", "shortUnit": "الوحدة الثانية", "intro": "٢٠ سؤالًا تعجيزيًا على الوحدة الثانية: محمد علي من توليه الحكم لتثبيت دعائمه، وإصلاحاته الداخلية، وسياسته الخارجية، ومصر في عصر خلفائه لحد أزمة الديون. الأسئلة كلها ربط أسباب بنتائج ومقارنة وترتيب زمني واستثناء.", "lessons": [{"k": "l1", "name": "الدرس الأول: تولية محمد علي حكم مصر وتثبيت دعائم حكمه", "ref": "ص ٣٨–٤٣"}, {"k": "l2", "name": "الدرس الثاني: محمد علي وبناء الدولة الحديثة في مصر", "ref": "ص ٤٤–٥١"}, {"k": "l3", "name": "الدرس الثالث: مصر في عصر خلفاء محمد علي", "ref": "ص ٥٢–٥٩"}], "questions": [{"lesson": "l1", "prompt": "بعد خروج الحملة الفرنسية من مصر، تنازعت على حكمها ثلاث قوى. أي ترتيب يبين هذه القوى؟", "options": ["إنجلترا والدولة العثمانية والمماليك", "فرنسا وإنجلترا والمماليك", "الدولة العثمانية وفرنسا وإنجلترا", "المماليك والعلماء والعثمانيين"], "answer": 0, "why": "تنازعت على حكم مصر إنجلترا التي بقيت قواتها في الإسكندرية، والدولة العثمانية التي عيّنت خسرو باشا واليًا، والمماليك الذين سيطر البرديسي على الحكم بعد ضعفهم."}, {"lesson": "l1", "prompt": "أي مما يأتي يفسر أن صلح أميان سنة ١٨٠٢م كان نقطة تحول في مسار محمد علي؟", "options": ["اعترف الصلح باستقلال مصر عن الدولة العثمانية", "انسحاب إنجلترا من الإسكندرية وتسليمها للعثمانيين، فانحصر الصراع بين العثمانيين والمماليك وظهر دور محمد علي", "منح الصلح محمد علي لقب خديو", "أوقف الصلح الضرائب عن الفلاحين"], "answer": 1, "why": "بصلح أميان ١٨٠٢م انسحبت إنجلترا وسلمت الإسكندرية للعثمانيين، فبقي الصراع على مصر بين العثمانيين والمماليك، وهو الفراغ الذي تحرك فيه محمد علي بزعامة شعبية حتى تولى الحكم."}, {"lesson": "l1", "prompt": "لماذا ثار المصريون على البرديسي، وكيف استفاد محمد علي من ذلك؟", "options": ["لأنه تحالف مع الفرنسيين؛ فطرده محمد علي", "لأنه أغلق الأزهر؛ فأعاد محمد علي فتحه", "لفرضه ضرائب باهظة؛ فوعد بإلغائها وحاصر داره حتى غادر القاهرة", "لأنه رفع أسعار القطن؛ فدعمه محمد علي"], "answer": 2, "why": "فرض البرديسي ضرائب باهظة فثار المصريون وتجمهروا في الأزهر، فتدخل محمد علي ووعد العلماء بإلغائها وحاصر دار البرديسي فغادر القاهرة، فزادت مكانته عند الناس."}, {"lesson": "l1", "prompt": "من قاد الزعامة الشعبية التي طلبت من محمد علي تولي حكم مصر بشروطها؟", "options": ["خورشيد باشا والبرديسي", "الشيخ السادات ومحمد سعيد", "إبراهيم باشا والبارودي", "السيد عمر مكرم والشيخ عبد الله الشرقاوي"], "answer": 3, "why": "اجتمع العلماء والمشايخ بزعامة السيد عمر مكرم نقيب الأشراف والشيخ عبد الله الشرقاوي، وطلبوا من محمد علي أن يتولى الحكم بشروطهم، فألبسوه قفطان الولاية."}, {"lesson": "l1", "prompt": "أي الترتيب الزمني التالي صحيح للتحديات التي واجهت محمد علي بعد توليه الحكم؟", "options": ["حملة فريزر (١٨٠٧م) ← نفي عمر مكرم (١٨٠٩م) ← مذبحة القلعة (١٨١١م)", "نفي عمر مكرم ← حملة فريزر ← مذبحة القلعة", "مذبحة القلعة ← حملة فريزر ← نفي عمر مكرم", "حملة فريزر ← مذبحة القلعة ← نفي عمر مكرم"], "answer": 0, "why": "حملة فريزر كانت سنة ١٨٠٧م وفشلت في رشيد والحماد، ثم نُفي عمر مكرم إلى دمياط سنة ١٨٠٩م، ثم جاءت مذبحة القلعة سنة ١٨١١م التي قضت على خطر المماليك."}, {"lesson": "l1", "prompt": "لماذا فشلت حملة فريزر الإنجليزية سنة ١٨٠٧م رغم استيلائها على الإسكندرية؟", "options": ["لأن محمد علي تحالف مع إنجلترا", "لفشلها في رشيد والحماد بسبب بسالة مقاومة الأهالي", "لأن الأسطول الفرنسي دمرها", "لأنها لم تصل إلى مصر"], "answer": 1, "why": "استولت حملة فريزر على الإسكندرية، لكنها فشلت في رشيد والحماد لبسالة الأهالي، فاضطرت إلى الانسحاب."}, {"lesson": "l2", "prompt": "قسّم محمد علي مصر إلى سبع مديريات يتبع كل منها عدد من المراكز. ما الهدف من هذا التقسيم؟", "options": ["إرضاء المماليك ومنحهم مناصب", "تحصيل الضرائب لصالح السلطان العثماني", "إحكام سيطرته على البلاد عبر حكومة مركزية في القاهرة", "زيادة عدد الولاة العثمانيين في مصر"], "answer": 2, "why": "قسم محمد علي مصر إلى سبع مديريات لتسهيل سيطرته الكاملة على شؤون البلاد، وعلى رأس النظام حكومة مركزية في القاهرة."}, {"lesson": "l2", "prompt": "أي مما يأتي يفسر أن مجلس المشورة في عهد محمد علي لم يكن مجلسًا نيابيًا حقيقيًا؟", "options": ["كان أعضاؤه منتخبين من الفلاحين", "كان يقرر الميزانية وحده", "كان يرأسه المعتمد البريطاني", "كان رأيه استشاريًا فقط والرأي النهائي لمحمد علي"], "answer": 3, "why": "تألف مجلس المشورة من كبار موظفي الحكومة والعلماء والأعيان، وكان رأيه استشاريًا فقط، والرأي النهائي لمحمد علي، أي أنه حكم مطلق."}, {"lesson": "l2", "prompt": "لماذا أنشأ محمد علي جيشًا نظاميًا من المصريين؟", "options": ["بعد تمرد الجنود الألبان وعدم تأقلم السودانيين مع المناخ", "لأن السلطان العثماني أمره بذلك", "لأن المصريين كانوا يقاتلون بلا مقابل", "لأن فرنسا رفضت تدريب الجنود الأتراك"], "answer": 0, "why": "فشل الاعتماد على الألبان لتمردهم وعلى السودانيين لعدم تأقلمهم مع المناخ، فأنشأ محمد علي جيشًا نظاميًا من المصريين دربه ضابط فرنسي نحو ثلاث سنوات، وأنشأ مدارس الفرسان والمشاة والمدفعية."}, {"lesson": "l2", "prompt": "ما وجه الشبه بين «ديوان الجهادية» والترسانة التي أنشأها محمد علي؟", "options": ["كلاهما لطبع الكتب ونشرها", "كلاهما يخدم بناء القوة العسكرية: الأول لإدارة شؤون الجيش والثانية لصنع الأسلحة والمدافع والسفن", "كلاهما لإدارة شؤون الري", "كلاهما لتنظيم التجارة الخارجية"], "answer": 1, "why": "ديوان الجهادية أنشئ لإدارة شؤون الجيش ويعد بمثابة وزارة الدفاع، والترسانة لصنع الأسلحة والمدافع والسفن، وكلاهما يخدم بناء القوة العسكرية."}, {"lesson": "l2", "prompt": "نظام الاحتكار في عهد محمد علي: أي العبارات التالية أدق؟", "options": ["ألغى زراعة القطن نهائيًا", "أفاد التجار الأجانب فقط", "زاد دخل الدولة ومول الجيش والمشروعات، لكنه أرهق الفلاحين وأضعف التجارة الحرة", "حقق حرية تجارة كاملة للفلاح"], "answer": 2, "why": "كان الاحتكار يفرض على الفلاحين زراعة محاصيل محددة كالقطن وتشتريها الحكومة بسعر محدد، فزاد دخل الدولة ومول الجيش والمشروعات، لكنه أرهق الفلاحين وأضعف التجارة الحرة."}, {"lesson": "l2", "prompt": "أي المشروعين التاليين يخدمان الزراعة ونقل المعرفة على الترتيب؟", "options": ["مدرسة الألسن وترسانة الإسكندرية", "ديوان الجهادية والقناطر الخيرية", "المطبعة الأميرية وحملة فريزر", "القناطر الخيرية ومدرسة الألسن"], "answer": 3, "why": "القناطر الخيرية أقامت نظام الري الدائم الذي يوفر المياه طوال العام فتخدم الزراعة، ومدرسة الألسن أنشئت لتنشيط الترجمة من اللغات الأوروبية إلى العربية فنقلت المعرفة."}, {"lesson": "l3", "prompt": "في أي معركة دُمّر الأسطولان المصري والعثماني سنة ١٨٢٧م، ولماذا؟", "options": ["نافارين، بسبب مساندة إنجلترا وفرنسا وروسيا للثوار اليونانيين", "التل الكبير، بسبب خيانة دليسبس", "رشيد، بسبب حملة فريزر", "عكا، بسبب خلاف محمد علي مع واليها"], "answer": 0, "why": "أرسل محمد علي أسطولًا بقيادة إبراهيم باشا لإخماد ثورة اليونان في المورة، لكن مساندة إنجلترا وفرنسا وروسيا للثوار أدت إلى تدمير الأسطولين المصري والعثماني في نافارين سنة ١٨٢٧م."}, {"lesson": "l3", "prompt": "ما الفرق بين السبب الظاهري والسبب الحقيقي لحرب محمد علي في الشام؟", "options": ["الظاهري: تحصيل الديون، والحقيقي: إرضاء السلطان العثماني", "الظاهري: خلافه مع عبد الله باشا والي عكا حول الأخشاب، والحقيقي: توسيع نفوذه وبناء دولة قوية مستقلة", "الظاهري: رغبته في حماية الحجاز، والحقيقي: مساندة فرنسا له", "الظاهري: ثورة اليونان، والحقيقي: السيطرة على قناة السويس"], "answer": 1, "why": "السبب الظاهري المعلن كان خلافه مع عبد الله باشا والي عكا بعد امتناعه عن إرسال الأخشاب لبناء الأسطول، أما السبب الحقيقي فتوسيع نفوذه وبناء دولة قوية مستقلة."}, {"lesson": "l3", "prompt": "أي مما يأتي لم يكن من شروط معاهدة لندن سنة ١٨٤٠م؟", "options": ["بقاء مصر ولاية عثمانية تدفع مبلغًا سنويًا", "احتفاظه بعكا مدة حياته", "استقلال مصر التام عن الدولة العثمانية", "احتفاظ محمد علي بحكم مصر وراثيًا في أسرته"], "answer": 2, "why": "نصت معاهدة لندن على احتفاظ محمد علي بحكم مصر وراثيًا في أسرته مع بقاء مصر ولاية عثمانية تدفع مبلغًا سنويًا، واحتفاظه بعكا مدة حياته، ولم تنص على استقلال مصر."}, {"lesson": "l3", "prompt": "أي مما يأتي يفسر قبول محمد علي شروط معاهدة لندن في النهاية بعد رفضها؟", "options": ["انسحاب فرنسا من مصر عسكريًا", "وفاة إبراهيم باشا", "ثورة داخلية في مصر", "إرسال بريطانيا أسطولها لقطع الاتصال بين مصر والشام"], "answer": 3, "why": "شجعت فرنسا محمد علي على رفض الشروط في البداية، فأرسلت بريطانيا أسطولها لقطع الاتصال بين مصر والشام، فقبل محمد علي في النهاية."}, {"lesson": "l3", "prompt": "أي مما يأتي ينسب خطأً إلى عباس حلمي الأول؟", "options": ["حفر ترعة الإبراهيمية", "إغلاق المدارس والمصانع التي أنشأها محمد علي", "استدعاء البعثات العلمية من فرنسا", "إهمال الجيش والبحرية"], "answer": 0, "why": "ترعة الإبراهيمية من أعمال الخديو إسماعيل، أما عباس حلمي الأول فأغلق المدارس والمصانع واستدعى البعثات وأهمل الجيش والبحرية، وإن كان قد أصلح الطريق البري بين القاهرة والسويس وبدأ أول خط سكة حديد."}, {"lesson": "l3", "prompt": "ما مضمون اللائحة السعيدية؟", "options": ["إنشاء مجلس شورى النواب", "حق الفلاح في توريث الأرض لأبنائه وحرية تصريف محصوله", "إلغاء الضرائب عن الفلاحين نهائيًا", "منح الأجانب حق تملك الأرض الزراعية"], "answer": 1, "why": "اللائحة السعيدية أعطت الفلاح حق توريث الأرض لأبنائه وحرية تصريف محصوله، وهي إصلاح اقتصادي واجتماعي في عهد محمد سعيد باشا."}, {"lesson": "l3", "prompt": "امتياز حفر قناة السويس: أي العبارات التالية صحيحة؟", "options": ["منحه إسماعيل لإنجلترا سنة ١٨٧٦م", "منحه عباس حلمي الأول لفرنسا سنة ١٨٥٩م", "منحه محمد سعيد باشا لدليسبس سنة ١٨٥٤م لمدة ٩٩ سنة من الافتتاح", "منحه محمد علي لماجلان سنة ١٨٤٠م"], "answer": 2, "why": "عرض دليسبس فكرة المشروع على محمد سعيد باشا فمنحه الامتياز الأول سنة ١٨٥٤م لمدة ٩٩ سنة من الافتتاح، ثم ألزم عقد ثانٍ مصر بأعباء فادحة."}, {"lesson": "l3", "prompt": "أي مما يأتي يبين الترتيب الصحيح لنتائج أزمة الديون في عهد الخديو إسماعيل؟", "options": ["إنشاء صندوق الدين ← بيع الأسهم لإنجلترا ← المراقبة الثنائية", "المراقبة الثنائية ← بيع الأسهم ← إنشاء صندوق الدين", "بيع الأسهم ← المراقبة الثنائية ← إنشاء صندوق الدين", "بيع حصة مصر في أسهم قناة السويس لإنجلترا ← إنشاء صندوق الدين ١٨٧٦م ← المراقبة الثنائية"], "answer": 3, "why": "من نتائج الأزمة بيع حصة مصر في شركة قناة السويس لإنجلترا، ثم إنشاء صندوق الدين سنة ١٨٧٦م من مندوبي الدول الدائنة، ثم فُرضت المراقبة الثنائية: مراقب إنجليزي للإيرادات وفرنسي للمصروفات."}]};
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
