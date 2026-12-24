/* Rania's portfolio: script.js
   Three small things: the mobile menu, the project galleries, and a gentle fade-in. */

// ---- language helpers (the Arabic texts are further down, in section 5) ----
let lang = 'en';
const tr = text => (lang === 'ar' && typeof AR !== 'undefined' && AR[text]) ? AR[text] : text;

// 1) glass menu (button + full-screen overlay)
const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menuBtn');
const menuLabel = document.getElementById('menuLabel');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', !open);
  menuBtn.setAttribute('aria-expanded', open);
  menuLabel.textContent = tr(open ? 'Close' : 'Menu');
  document.body.classList.toggle('menu-open', open);
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
menu.addEventListener('click', e => { if (e.target === menu) setMenu(false); });   // click outside the links to close
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// 2) project galleries (works with images and videos)
document.querySelectorAll('.project').forEach(project => {
  const track = project.querySelector('.track');
  const slides = project.querySelectorAll('.slide');
  const dotsBox = project.querySelector('.dots');
  let current = 0;

  // one dot per slide
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' on' : '');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsBox.appendChild(dot);
  });
  const dots = dotsBox.querySelectorAll('.dot');

  function goTo(i) {
    current = (i + slides.length) % slides.length;
    track.scrollTo({ left: track.clientWidth * current, behavior: 'smooth' });
  }
  function updateDots() {
    dots.forEach((d, i) => d.classList.toggle('on', i === current));
    project.querySelectorAll('video').forEach(v => v.pause());   // pause videos when you leave them
  }

  project.querySelector('.next').addEventListener('click', () => goTo(current + 1));
  project.querySelector('.prev').addEventListener('click', () => goTo(current - 1));
  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== current) { current = i; updateDots(); }
  });
});

// 3) case studies (open in a dialog, screenshots are copied from the project gallery)
function fillShots(dialog) {
  const shots = dialog.querySelector('.case-shots');
  shots.innerHTML = '';
  document.getElementById(shots.dataset.project).querySelectorAll('.slide img').forEach((img, i) => {
    if (i < 3) { const copy = img.cloneNode(); copy.loading = 'lazy'; shots.appendChild(copy); }
  });
}
document.querySelectorAll('dialog.case').forEach(dialog => {
  fillShots(dialog);
  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target.closest('.close')) dialog.close();   // close button or click outside
  });
});
document.querySelectorAll('.case-btn').forEach(btn => {
  btn.addEventListener('click', () => document.getElementById(btn.dataset.case).showModal());
});

// 4) fade-in on scroll
const items = document.querySelectorAll('.section > *, .hero-text, .hero-art');
items.forEach(el => el.classList.add('fade'));
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
items.forEach(el => observer.observe(el));

// 5) language switch: English (left-to-right) <-> Arabic (right-to-left)
const AR = {"Open to freelance work": "متاحة للعمل الحر", "Rania": "رانيا", "Menu": "القائمة", "Close": "إغلاق", "Projects": "المشاريع", "About": "نبذة", "Skills": "المهارات", "Services": "الخدمات", "Contact": "التواصل", "Creative Technologist": "تقنية إبداعية", "Web Developer & UI/UX Designer": "مطوّرة ويب ومصمّمة واجهات UI/UX", "I turn ideas into functional, engaging websites with thoughtful design, responsive layouts, and clean code.": "أحوّل الأفكار إلى مواقع عملية وجذابة بتصميم مدروس وتخطيطات متجاوبة وكود نظيف.", "View projects": "عرض المشاريع", "Get in touch": "تواصل معي", "01 / Selected work": "01 / أعمال مختارة", "A few websites and apps I designed and built while learning.": "مجموعة من المواقع والتطبيقات التي صممتها وبنيتها أثناء تعلّمي.", "Cleaning Company (NOVA)": "شركة تنظيف (NOVA)", "Pilot project · UI/UX · Front-End · Arabic + English": "مشروع تجريبي · UI/UX · واجهات أمامية · عربي + إنجليزي", "A bilingual (Arabic / English) website for a fictional cleaning company, with a price calculator by rooms or area, a services section, a before/after slider, customer reviews, an FAQ and a contact form.": "موقع ثنائي اللغة (عربي / إنجليزي) لشركة تنظيف افتراضية، يضم حاسبة أسعار بالغرف أو بالمساحة، وقسم خدمات، وشريط قبل/بعد، وآراء العملاء، وأسئلة شائعة، ونموذج تواصل.", "Brand & UI design": "هوية وتصميم واجهات", "Read case study →": "اقرأ دراسة الحالة ←", "Live demo ↗": "العرض المباشر ↗", "Web App · UI/UX · Flask Back-End": "تطبيق ويب · UI/UX · خلفية Flask", "A calm study-cafe web app: tasks, a Pomodoro focus timer, habit tracking, progress, and music from Spotify, with accounts and privacy settings.": "تطبيق ويب هادئ بأجواء مقهى للمذاكرة: مهام، ومؤقّت تركيز Pomodoro، وتتبّع العادات، والتقدّم، وموسيقى من Spotify، مع حسابات وإعدادات خصوصية.", "Personal Project · UI/UX · Front-End": "مشروع شخصي · UI/UX · واجهات أمامية", "SKZ Fan Website": "موقع معجبين SKZ", "A fan-made interactive website exploring music, members, albums, and playful interactive elements.": "موقع تفاعلي من صنع معجبة يستكشف الموسيقى والأعضاء والألبومات مع عناصر تفاعلية ممتعة.", "Live site ↗": "الموقع المباشر ↗", "02 / About": "02 / نبذة عني", "About me": "نبذة عني", "I'm a self-taught web developer and UI/UX designer interested in turning ideas into clear, responsive, and purposeful digital experiences.": "أنا مطوّرة ويب ومصمّمة واجهات تعلّمت ذاتياً، يهمّني تحويل الأفكار إلى تجارب رقمية واضحة ومتجاوبة وهادفة.", "I enjoy working across both sides of a project, from shaping the interface and user experience to building and refining the final website.": "أستمتع بالعمل على جانبي المشروع معاً، من تصميم الواجهة وتجربة المستخدم إلى بناء الموقع النهائي وتحسينه.", "I'm still early in my journey. I learn by building real projects, and each one teaches me something new.": "ما زلت في بداية الطريق. أتعلّم ببناء مشاريع حقيقية، وكل مشروع يعلّمني شيئاً جديداً.", "Based in": "المقر", "Saudi Arabia": "المملكة العربية السعودية", "Focus": "التركيز", "Web development · UI/UX": "تطوير الويب · UI/UX", "Learning": "قيد التعلّم", "Back-end · Cybersecurity fundamentals": "تطوير الخلفية · أساسيات الأمن السيبراني", "03 / Skills": "03 / المهارات", "Skills & tools": "المهارات والأدوات", "Web development": "تطوير الويب", "Layout and content design, building and testing.": "تصميم التخطيط والمحتوى، والبناء والاختبار.", "Design": "التصميم", "Interfaces with a focus on clarity, usability and visual identity.": "واجهات تركّز على الوضوح وسهولة الاستخدام والهوية البصرية.", "UI design": "تصميم الواجهات", "UX": "تجربة المستخدم", "Responsive design": "التصميم المتجاوب", "Illustration": "الرسم التوضيحي", "Workflow": "سير العمل", "Tools I use to build, manage and publish projects.": "أدوات أستخدمها لبناء المشاريع وإدارتها ونشرها.", "Deployment": "النشر", "Hosting": "الاستضافة", "What I'm exploring right now.": "ما أستكشفه حالياً.", "Back-end": "الخلفية البرمجية", "Cybersecurity": "الأمن السيبراني", "Advanced UI/UX": "UI/UX متقدم", "04 / Services": "04 / الخدمات", "What I offer": "ما أقدّمه", "Clear starting prices in Saudi riyals (SAR). Each project is priced by its scope, features, content and timeline, and custom requests can be quoted separately.": "أسعار بداية واضحة بالريال السعودي. يُسعَّر كل مشروع حسب نطاقه ومزاياه ومحتواه وجدوله الزمني، ويمكن تقديم عروض مخصصة للطلبات الخاصة.", "Design & build": "التصميم والبناء", "Business website": "موقع أعمال", "Most popular": "الأكثر طلباً", "A professional, responsive website that gives your business a clear online presence.": "موقع احترافي متجاوب يمنح عملك حضوراً واضحاً على الإنترنت.", "Best for:": "مناسب لـ:", "Businesses that need several pages": "الأعمال التي تحتاج عدة صفحات", "Custom responsive design": "تصميم متجاوب مخصص", "Up to 5 pages": "حتى 5 صفحات", "Mobile optimization": "تحسين للجوال", "Contact / WhatsApp integration": "ربط التواصل / واتساب", "Deployment assistance": "مساعدة في النشر", "from": "ابتداءً من", "SAR": "ر.س", "Start this project →": "ابدأ هذا المشروع ←", "Landing page": "صفحة هبوط", "A focused one-page website built around one goal, product, service or campaign.": "موقع من صفحة واحدة يركّز على هدف أو منتج أو خدمة أو حملة واحدة.", "One offer or campaign": "عرض أو حملة واحدة", "Custom one-page design": "تصميم مخصص لصفحة واحدة", "Responsive layout": "تخطيط متجاوب", "Clear call-to-action": "دعوة واضحة لاتخاذ إجراء", "Contact section": "قسم تواصل", "Website redesign": "إعادة تصميم موقع", "A fresh look and better structure for a website you already have.": "مظهر جديد وبنية أفضل لموقع تملكه بالفعل.", "Sites that feel outdated or hard to use": "المواقع القديمة أو صعبة الاستخدام", "Design audit": "مراجعة التصميم", "Visual redesign": "إعادة تصميم مرئي", "Navigation improvements": "تحسين التنقل", "Responsive improvements": "تحسينات التجاوب", "Existing content restructuring": "إعادة ترتيب المحتوى الحالي", "UI/UX design": "تصميم UI/UX", "Screen and interface design focused on clarity, usability and visual consistency.": "تصميم شاشات وواجهات يركّز على الوضوح وسهولة الاستخدام وتناسق المظهر.", "Ideas that need a design first": "أفكار تحتاج إلى تصميم أولاً", "Page / screen design": "تصميم الصفحات والشاشات", "Layout planning": "تخطيط التنسيق", "Visual hierarchy": "التسلسل البصري", "Responsive considerations": "اعتبارات التجاوب", "Design direction": "التوجيه التصميمي", "Launch & support": "الإطلاق والدعم", "Deployment & setup": "النشر والإعداد", "Connect your finished website to hosting and a domain so it can go live.": "ربط موقعك الجاهز باستضافة ونطاق ليصبح متاحاً للجميع.", "Ask about this →": "اسأل عن هذا ←", "Website maintenance": "صيانة الموقع", "Small updates, content changes, fixes and ongoing support.": "تحديثات صغيرة، وتعديل المحتوى، وإصلاحات، ودعم مستمر.", "SAR / month": "ر.س / شهرياً", "Tell me your idea": "أخبرني بفكرتك", "Send a short message about your goal.": "أرسل رسالة قصيرة عن هدفك.", "Get a clear quote": "احصل على عرض سعر واضح", "I reply with scope, timeline and price.": "أرد عليك بالنطاق والمدة والسعر.", "Build and launch": "البناء والإطلاق", "I design, build and help you go live.": "أصمّم وأبني وأساعدك على الإطلاق.", "05 / Contact": "05 / التواصل", "Let's build something.": "لنبنِ شيئاً معاً.", "Have a project in mind, need a redesign, or just want to talk about an idea? I'd love to hear from you.": "هل لديك مشروع في ذهنك، أو تحتاج إلى إعادة تصميم، أو تريد فقط مناقشة فكرة؟ يسعدني أن أسمع منك.", "© 2026 Rania": "© 2026 رانيا", "Back to top ↑": "العودة للأعلى ↑", "Main": "التنقل الرئيسي", "Illustration of Rania peeking over a laptop with a small wolf on the screen": "رسم لرانيا تطلّ من فوق لابتوب وعلى شاشته ذئب صغير", "NOVA homepage with the price calculator": "الصفحة الرئيسية لـ NOVA مع حاسبة الأسعار", "Services section": "قسم الخدمات", "About section with the before and after slider": "قسم نبذة مع شريط قبل وبعد", "Customer reviews": "آراء العملاء", "Frequently asked questions": "الأسئلة الشائعة", "NOVA on a phone": "NOVA على الجوال", "Previous": "السابق", "Next": "التالي", "Focus timer and task list": "مؤقّت التركيز وقائمة المهام", "Habit tracker with weekly and monthly views": "متتبّع العادات بعرض أسبوعي وشهري", "Dark mode": "الوضع الداكن", "Profile, accent colours and privacy settings": "الملف الشخصي وألوان التمييز وإعدادات الخصوصية", "Mobile layout with bottom navigation": "تصميم الجوال مع شريط تنقّل سفلي", "Homepage": "الصفحة الرئيسية", "Members page": "صفحة الأعضاء", "Member profile page": "صفحة ملف عضو", "STAY Memory matching game": "لعبة STAY Memory للمطابقة", "Albums carousel": "شريط الألبومات", "Mobile layout": "تصميم الجوال", "Illustrated portrait of Rania with dark wavy hair and purple eyes": "بورتريه مرسوم لرانيا بشعر داكن مموّج وعينين بنفسجيتين"};
const AR_CASES = {"case-nova": "<button class=\"close\" type=\"button\" aria-label=\"إغلاق دراسة الحالة\">إغلاق ✕</button>\n  <p class=\"label\">دراسة حالة · 01</p>\n  <h2 id=\"case-nova-t\">شركة تنظيف (NOVA)</h2>\n  <p class=\"lead\">موقع ثنائي اللغة لشركة تنظيف افتراضية، مصمَّم بحيث تستطيع العائلة معرفة السعر وطلب زيارة دون الحاجة إلى تفاصيل تقنية.</p>\n  <dl class=\"meta\"><div><dt>الدور</dt><dd>الفكرة والتوجيه الفني والتصميم والمحتوى والاختبار</dd></div><div><dt>النوع</dt><dd>موقع واجهات أمامية · عربي + إنجليزي</dd></div><div><dt>الأدوات</dt><dd>HTML · CSS · JavaScript</dd></div><div><dt>الحالة</dt><dd>مشروع تجريبي (محتوى وأسعار تجريبية)</dd></div></dl>\n  <p class=\"case-link\"><a class=\"link\" href=\"https://raandev7-run-it.github.io/NOVA-CLEANING-COMPANY-pilot-project/\" target=\"_blank\" rel=\"noopener\">زيارة الموقع المباشر ↗</a></p>\n  <div class=\"case-shots\" data-project=\"p-nova\"></div>\n  <section class=\"case-block\"><h3>الفكرة</h3><p>أردت موقعاً لشركة تنظيف يبدو ودوداً وواضحاً بدلاً من الطابع الرسمي الجامد. يحتاج العميل أساساً إلى ثلاثة أشياء: سعر، وسبب للثقة بالشركة، وطريقة سهلة للتواصل.</p></section>\n  <section class=\"case-block\"><h3>ماذا بنيت</h3><ul><li><b>شاشة ترحيب</b> قصيرة بالشعار عند فتح الصفحة.</li><li><b>حاسبة أسعار</b> بطريقتين: بحسب <b>الغرف</b> (بعدّادات + / −) أو بحسب <b>المساحة</b> (أحجام جاهزة وشريط)، مع نوع التنظيف. تعرض نطاق السعر، وزر <b>احجز بهذا السعر</b> يعبّي رسالة التواصل تلقائياً.</li><li>قسم <b>خدمات</b> بست خدمات، لكل منها تفاصيل وقائمة بما تشمله وسعر مبدئي وزر يرسلها إلى الحاسبة.</li><li>مخطط <b>كيف نعمل</b> يمتلئ أثناء التمرير.</li><li>شريط <b>قبل / بعد</b> يعرض نفسه مرة واحدة، و<b>أرقام تعدّ تصاعدياً</b> في قسم نبذة.</li><li>شريط <b>آراء العملاء</b> (آراء تجريبية) مع ملخص للتقييم، ويمكن سحبه أو تمريره باللمس أو استخدام لوحة المفاتيح أو تركه يتحرك تلقائياً.</li><li><b>أسئلة شائعة</b> بحركة فتح ناعمة وزر عائم للوصول إليها بسرعة.</li><li><b>نموذج تواصل</b> بخيارات للخدمة، وتحقق من البيانات مع اهتزاز عند الخطأ، ورسالة نجاح متحركة، ونسخ رقم الجوال والبريد بنقرة.</li><li><b>شريط تقدّم</b> للتمرير، وتمييز رابط القسم الحالي في القائمة، وخلفية يتغير لونها من قسم لآخر.</li><li><b>بطاقات زجاجية</b> بتأثيرات عند المرور: توهج ناعم يتبع المؤشر وميلان خفيف.</li><li>نسخة <b>عربية (من اليمين لليسار)</b> وأخرى <b>إنجليزية (من اليسار لليمين)</b> بزر واحد.</li><li>تخطيط متجاوب يحترم أيضاً إعداد \"تقليل الحركة\".</li></ul></section>\n  <section class=\"case-block\"><h3>قرارات التصميم</h3><ul><li>الهوية تنطلق من الشعار: كحلي داكن مع كريمي، والذهبي للأزرار والتمييز فقط.</li><li>بطاقات بأسلوب الزجاج فوق خلفية ناعمة يتغير لونها قليلاً من قسم لآخر.</li><li>الصور تعمل كعناوين للأقسام ليسهل التعرّف على كل جزء من الصفحة.</li><li>أبقيت الصفحة مركّزة على رحلة العميل وتركت التأثيرات الإضافية التي لا تفيدها.</li></ul></section>\n  <section class=\"case-block\"><h3>كيف يعمل</h3><p>HTML وCSS وجافاسكربت عادية بدون أطر عمل. تحدّث الحاسبة السعر مع تغيير الأرقام. ويعتمد تبديل اللغة على قائمة بالنصوص المترجمة ويقلب اتجاه الصفحة بين اليمين لليسار والعكس. أما الآراء والأسئلة الشائعة والشريط فهي مكوّنات جافاسكربت صغيرة.</p></section>\n  <section class=\"case-block\"><h3>ماذا تعلّمت</h3><ul><li>تصميم تخطيط واحد يعمل في اتجاهي قراءة.</li><li>منح المستخدم طريقتين للإجابة عن السؤال نفسه (الغرف أو المساحة) يقلل الاحتكاك.</li><li>البساطة تجعل الصفحة أسهل في البناء والاختبار والتحسين.</li></ul></section>\n  <section class=\"case-block\"><h3>الخطوات القادمة</h3><ul><li>ربط نموذج التواصل بواتساب أو البريد.</li><li>استبدال الآراء والأسعار التجريبية ببيانات حقيقية.</li><li>الاختبار على أجهزة أكثر وفحص إمكانية الوصول.</li></ul></section>\n", "case-todo": "<button class=\"close\" type=\"button\" aria-label=\"إغلاق دراسة الحالة\">إغلاق ✕</button>\n  <p class=\"label\">دراسة حالة · 02</p>\n  <h2 id=\"case-todo-t\">Cozy Sanctuary & Cafe</h2>\n  <p class=\"lead\">تطبيق ويب هادئ بأجواء مقهى للمذاكرة يجمع مؤقّت التركيز وقائمة مهام صغيرة والعادات والتقدّم في مكان واحد.</p>\n  <dl class=\"meta\"><div><dt>الدور</dt><dd>الفكرة والتوجيه التصميمي والاختبار</dd></div><div><dt>النوع</dt><dd>تطبيق ويب · واجهة أمامية + خلفية Flask</dd></div><div><dt>الأدوات</dt><dd>HTML · CSS · JavaScript · Python · Flask · SQLite</dd></div><div><dt>الحالة</dt><dd>مشروع شخصي</dd></div></dl>\n  <div class=\"case-shots\" data-project=\"p-todo\"></div>\n  <section class=\"case-block\"><h3>الفكرة</h3><p>معظم تطبيقات الإنتاجية تبدو صاخبة. أردت شيئاً يجعل البدء سهلاً: مهمة واحدة، وفترة تركيز واحدة، ورسالة لطيفة بدل الضغط.</p></section>\n  <section class=\"case-block\"><h3>ماذا يقدّم</h3><ul><li><b>التركيز</b>: مؤقّت Pomodoro بفترات تركيز واستراحة قصيرة وطويلة، وساعة مباشرة بعدة أشكال، ونصيحة لطيفة \"أرح عينيك\" عند انتهاء الفترة.</li><li><b>المهام</b>: إضافة مهام بلون وملاحظة اختيارية وقائمة تحقق، مع إظهار المنجزة أو إخفائها.</li><li><b>الموسيقى</b>: حفظ روابط قوائم أو ألبومات أو أغاني Spotify باسم ومشغّلتها داخل مشغّل مدمج.</li><li><b>العادات</b>: إيقاع أسبوعي وتقويم شهري وتسجيل يومي وسلاسل التزام.</li><li><b>التقدّم</b>: خريطة نشاط لآخر 12 أسبوعاً، ودقائق التركيز اليومية، ومجاميع المهام والعادات، وألوان المهام المنجزة.</li><li><b>مستوى ونقاط خبرة (XP)</b> تكافئ الإنجازات الصغيرة.</li><li><b>المجتمع</b>: صفحة اختيارية، ويمكن جعل الملف الشخصي وقائمة المهام ومتتبع العادات عامة أو خاصة كلٌّ على حدة.</li><li><b>الملف الشخصي</b>: نبذة قصيرة وصورة ولون تمييز من عدة عائلات لونية.</li><li><b>الإعدادات</b>: مدة الجلسات، وصوت نهاية الفترة، والحركة، والوضع الداكن، وستة أجواء لونية (Cozy neutral وSpace وForest وChristmas وOcean وCotton candy).</li><li>تخطيط متجاوب: يتحوّل الشريط الجانبي إلى شريط تنقّل سفلي على الجوال.</li></ul></section>\n  <section class=\"case-block\"><h3>قرارات التصميم</h3><ul><li>ألوان خوخية وكريمية ناعمة، وبطاقات مستديرة، وعبارات لطيفة للحفاظ على أجواء هادئة.</li><li>لون تمييز واحد يمكن للمستخدم تغييره، وستة أجواء لونية ووضع داكن للمذاكرة الليلية.</li><li>خصوصية افتراضية: الملف الشخصي والمهام والعادات خاصة حتى يختار المستخدم مشاركتها.</li><li>إعدادات افتراضية صغيرة ورسائل لطيفة بدل ضغط السلاسل (\"اليوم الفائت مجرد يوم\").</li></ul></section>\n  <section class=\"case-block\"><h3>كيف يعمل</h3><p>خلفية Flask مع قاعدة بيانات SQLite. تستخدم الحسابات كلمات مرور مشفّرة (bcrypt) ورموز جلسات وحماية CSRF. تُحفظ حالة التطبيق عبر واجهة JSON صغيرة، وهناك اختبارات آلية للتسجيل وتسجيل الدخول والحالة الخاصة وتسجيل الخروج.</p></section>\n  <section class=\"case-block\"><h3>ماذا تعلّمت</h3><ul><li>كيف تتواصل الواجهة الأمامية مع الخلفية عبر المسارات وبيانات JSON.</li><li>لماذا تُشفَّر كلمات المرور وما فائدة حماية CSRF.</li><li>كيف تغيّر النبرة الهادئة والإعدادات الافتراضية الصغيرة إحساس الأداة.</li></ul></section>\n  <section class=\"case-block\"><h3>الخطوات القادمة</h3><ul><li>إضافة تذكيرات وملخص أسبوعي.</li><li>السماح باختيار وقت اليوم لفترات التركيز.</li><li>اختبارات أكثر لميزات العادات والتقدّم.</li></ul></section>\n", "case-skz": "<button class=\"close\" type=\"button\" aria-label=\"إغلاق دراسة الحالة\">إغلاق ✕</button>\n  <p class=\"label\">دراسة حالة · 03</p>\n  <h2 id=\"case-skz-t\">موقع معجبين SKZ</h2>\n  <p class=\"lead\">موقع تفاعلي من صنع معجبة عن فرقة مفضلة، يضم قسم الأعضاء وشريط الألبومات ولعبة ذاكرة.</p>\n  <dl class=\"meta\"><div><dt>الدور</dt><dd>الفكرة والتوجيه التصميمي والاختبار</dd></div><div><dt>النوع</dt><dd>مشروع شخصي · موقع ثابت</dd></div><div><dt>الأدوات</dt><dd>HTML · CSS · JavaScript</dd></div><div><dt>الحالة</dt><dd>مشروع شخصي</dd></div></dl>\n  <p class=\"case-link\"><a class=\"link\" href=\"https://raandev7-run-it.github.io/Skz/\" target=\"_blank\" rel=\"noopener\">زيارة الموقع المباشر ↗</a></p>\n  <div class=\"case-shots\" data-project=\"p-skz\"></div>\n  <section class=\"case-block\"><h3>الفكرة</h3><p>أردت التدرّب على بناء موقع متعدد الصفحات حول شيء أحبه: بنية واضحة، وأجواء بصرية قوية، وبعض التفاعلات الممتعة.</p></section>\n  <section class=\"case-block\"><h3>ماذا بنيت</h3><ul><li>قسم رئيسي يعرض أحدث ألبوم وحقائق سريعة (سنة الظهور، الأعضاء، ترتيب الشارت، الجمهور).</li><li>شريط <b>أعضاء</b> يمكن سحبه أو تمريره أو النقر عليه، مع صفحة لكل عضو من الأعضاء الثمانية: بطاقات معلومات شخصية، و<b>حقائق طريفة</b> مع اقتباسات، وأعمال منفردة بأزرار Spotify وYouTube، ورابط للرجوع.</li><li>صفحة أعضاء مقسّمة حسب الوحدات (3RACHA وDance Racha وVocal Racha)، مع وصف قصير لكل وحدة.</li><li>شريط <b>ألبومات</b> يدور باستمرار، مع <b>سجل الإصدارات الكامل</b> من 2026 إلى 2017 مصنّفاً حسب النوع (أغنية منفردة، ميني ألبوم، EP ياباني وغيرها)، وكل غلاف يقود إلى الاستماع.</li><li><b>STAY Memory</b>، لعبة مطابقة بطاقات بثمانية أزواج وعدّاد حركات وزر لإعادة الخلط.</li><li>زر لتبديل المظهر وقائمة كاملة للجوال.</li></ul></section>\n  <section class=\"case-block\"><h3>قرارات التصميم</h3><ul><li>خلفية داكنة مع لون تمييز أحمر وردي ليتناسب مع طاقة الفرقة.</li><li>خط عرض عريض للعناوين وخط أحادي المسافات للتفاصيل الصغيرة.</li><li>صور كبيرة ومساحات واسعة ليتصدّر المحتوى.</li><li>تنقّل موحّد في كل الصفحات ليسهل الانتقال بين الأعضاء.</li></ul></section>\n  <section class=\"case-block\"><h3>كيف يعمل</h3><p>HTML وCSS وجافاسكربت عادية. تعتمد الأشرطة على أحداث المؤشر والعجلة واللمس وحلقة حركة صغيرة، وتُكرَّر بطاقات الألبومات بالجافاسكربت ليدور الشريط بلا نهاية دون تضخيم ملف HTML. يغيّر زر المظهر متغيّرات CSS من جافاسكربت. وتبني لعبة الذاكرة بطاقاتها من قائمة ثم تخلطها وتقارن الأزواج.</p></section>\n  <section class=\"case-block\"><h3>ماذا تعلّمت</h3><ul><li>بناء تخطيطات متعددة الصفحات تبقى متناسقة بفضل ملف CSS مشترك.</li><li>التعامل مع مدخلات المؤشر واللمس في الأشرطة.</li><li>التخطيط للصور حتى يبقى الموقع سريعاً.</li></ul></section>\n  <section class=\"case-block\"><h3>الخطوات القادمة</h3><ul><li>تصغير الصور وضغطها لتسريع التحميل.</li><li>دمج الكود المتكرر لصفحات الأعضاء في قالب واحد.</li><li>إضافة تحكم بلوحة المفاتيح للأشرطة.</li></ul></section>\n"};

const langBtn = document.getElementById('langBtn');
const originalText = new Map();       // remembers the English text of every text node
const EN_CASES = {};                  // and the English version of every case study
document.querySelectorAll('dialog.case').forEach(d => EN_CASES[d.id] = d.innerHTML);

// the name in the hero: each letter gets its own size, tilt and height (English only, Arabic letters must stay joined)
const LETTER = { size: [1.08, .86, .96, 1.1, .9], tilt: [-6, 4, -3, 5, -7], lift: [0, .05, -.03, -.07, .04] };
function funkyName(l) {
  const h1 = document.querySelector('.hero h1');
  if (!h1) return;
  if (l === 'ar') { h1.textContent = 'رانيا'; h1.setAttribute('aria-label', 'رانيا'); return; }
  h1.setAttribute('aria-label', 'Rania');
  h1.innerHTML = [...'RANIA'].map((ch, i) =>
    `<span aria-hidden="true" style="--s:${LETTER.size[i]};--r:${LETTER.tilt[i]}deg;--y:${LETTER.lift[i]}em">${ch}</span>`).join('');
}

function applyLang(next) {
  lang = next;
  const root = document.documentElement;
  root.lang = next;
  root.dir = next === 'ar' ? 'rtl' : 'ltr';

  // text on the page (case studies are swapped as a whole, below)
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentElement.closest('script, style, dialog') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    if (next === 'ar') {
      const t = n.nodeValue.trim();
      if (AR[t] && !originalText.has(n)) { originalText.set(n, n.nodeValue); n.nodeValue = n.nodeValue.replace(t, AR[t]); }
    } else if (originalText.has(n)) { n.nodeValue = originalText.get(n); originalText.delete(n); }
  });

  funkyName(next);

  // image descriptions and aria labels
  document.querySelectorAll('[alt], [aria-label]').forEach(el => {
    [['alt', 'enAlt'], ['aria-label', 'enAria']].forEach(([attr, key]) => {
      const v = el.getAttribute(attr);
      if (v === null) return;
      if (next === 'ar') { if (AR[v]) { el.dataset[key] = v; el.setAttribute(attr, AR[v]); } }
      else if (el.dataset[key]) { el.setAttribute(attr, el.dataset[key]); delete el.dataset[key]; }
    });
  });

  // menu label, page title, language button, gallery dots
  menuLabel.textContent = tr(menu.classList.contains('open') ? 'Close' : 'Menu');
  document.title = next === 'ar' ? 'رانيا | مطوّرة ويب ومصمّمة واجهات UI/UX' : 'Rania | Web Developer & UI/UX Designer';
  langBtn.textContent = next === 'ar' ? 'EN' : 'عربي';
  langBtn.setAttribute('aria-label', next === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  document.querySelectorAll('.dots').forEach(box => [...box.children].forEach((dot, i) => {
    dot.setAttribute('aria-label', (next === 'ar' ? 'الشريحة ' : 'Slide ') + (i + 1));
  }));

  // case studies
  document.querySelectorAll('dialog.case').forEach(d => {
    d.innerHTML = next === 'ar' ? AR_CASES[d.id] : EN_CASES[d.id];
    fillShots(d);
  });
  try { localStorage.setItem('lang', next); } catch (e) {}
}
langBtn.addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));
funkyName('en');
try { if (localStorage.getItem('lang') === 'ar') applyLang('ar'); } catch (e) {}
