// Language switch (English / Arabic) for the whole interface.
// The choice is kept in localStorage.
const KEY = 'mec451-lang';

export let lang = localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en';
export const isAr = () => lang === 'ar';

export function setLang(next) {
  lang = next === 'ar' ? 'ar' : 'en';
  localStorage.setItem(KEY, lang);
  applyDocumentLang();
}

export function applyDocumentLang() {
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  const btn = document.getElementById('lang-btn');
  if (btn) { btn.textContent = lang === 'ar' ? 'English' : 'عربي'; btn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التحويل للعربية'); }
}

// t('key', {n: 3}) → text with {n} replaced
export function t(key, vars) {
  const entry = dict[key];
  let s = entry ? (entry[lang] ?? entry.en) : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}

// numbers stay in Latin digits so they match the formulas
export const num = (n, d = 0) => Number(n).toLocaleString('en-US', { maximumFractionDigits: d });

const dict = {
  // nav & shell
  'nav.home': { en: 'Home', ar: 'الرئيسية' },
  'nav.lectures': { en: 'Lectures', ar: 'المحاضرات' },
  'nav.calculators': { en: 'Calculators', ar: 'الحاسبات' },
  'nav.formulas': { en: 'Formula sheet', ar: 'ملخص القوانين' },
  'nav.quiz': { en: 'Quizzes', ar: 'الاختبارات' },
  'nav.progress': { en: 'My progress', ar: 'تقدمي' },
  'search.placeholder': { en: 'Search the course…', ar: 'ابحث في المادة…' },
  'brand.sub': { en: 'Technical Systems', ar: 'الأنظمة الفنية' },
  'footer.1': { en: 'MEC 451 · Technical Systems and Installations · Sphinx University, Mechatronics Engineering', ar: 'MEC 451 · الأنظمة والتركيبات الفنية · جامعة سفنكس، هندسة الميكاترونكس' },
  'footer.2': { en: 'Course content: Dr. Islam M. Mesallam', ar: 'محتوى المادة: د. إسلام م. مسلم' },
  loading: { en: 'Loading…', ar: 'جارِ التحميل…' },
  'error.generic': { en: 'Something went wrong: {msg}.', ar: 'حدث خطأ: {msg}.' },
  'error.server': { en: 'Is the server running? Start it with', ar: 'هل السيرفر شغال؟ شغّله بالأمر' },
  'notfound': { en: 'Page not found', ar: 'الصفحة غير موجودة' },
  'back.home': { en: 'Back to home', ar: 'العودة للرئيسية' },
  'lecture': { en: 'Lecture', ar: 'المحاضرة' },

  // home
  'home.lead': { en: 'Learn heat transfer, building science, acoustics, water supply, solar water heating, psychrometry and HVAC cooling loads with interactive 3D models, live engineering calculators and self-graded quizzes.', ar: 'ذاكر انتقال الحرارة وعلوم المباني والصوتيات وإمداد المياه والتسخين الشمسي والسيكرومترية وأحمال التكييف بنماذج ثلاثية الأبعاد تتحكم فيها، وحاسبات هندسية بتحل خطوة بخطوة، واختبارات بتتصحح أوتوماتيك.' },
  'home.start': { en: 'Start lecture 1 →', ar: 'ابدأ المحاضرة الأولى ←' },
  'home.openCalcs': { en: 'Open the calculators', ar: 'افتح الحاسبات' },
  'stat.lectures': { en: 'lectures', ar: 'محاضرات' },
  'stat.topics': { en: 'topics', ar: 'موضوع' },
  'stat.examples': { en: 'solved examples', ar: 'مثال محلول' },
  'stat.calcs': { en: 'calculators', ar: 'حاسبة' },
  'stat.questions': { en: 'quiz questions', ar: 'سؤال اختبار' },
  'home.open': { en: 'Open the lecture →', ar: 'افتح المحاضرة ←' },
  'home.prev': { en: 'Previous lecture', ar: 'المحاضرة السابقة' },
  'home.next': { en: 'Next lecture', ar: 'المحاضرة التالية' },
  'home.dragHint': { en: 'Drag, or click the side models to browse. Click the middle one to open it.', ar: 'اسحب أو اضغط على المجسمات الجانبية للتنقل، واضغط على اللي في النص لفتح المحاضرة.' },
  'home.viewAll': { en: 'View all →', ar: 'عرض الكل ←' },
  'home.built': { en: 'What you get', ar: 'محتويات الموقع' },
  'home.c1.t': { en: 'Interactive 3D models', ar: 'نماذج ثلاثية الأبعاد تفاعلية' },
  'home.c1.p': { en: 'Three.js scenes for every lecture: a heated wall, a building envelope, sound waves, a parabolic trough, a centrifugal pump, a thermosyphon heater, the psychrometric chart and a room cooling load.', ar: 'مشاهد Three.js لكل محاضرة: حائط ساخن، غلاف مبنى، موجات صوت، مجمع قطع مكافئ، طلمبة طاردة مركزية، سخان ثرموسيفون، الخريطة السيكرومترية، وحمل تبريد غرفة.' },
  'home.c2.t': { en: 'Node.js API', ar: 'Node.js API' },
  'home.c2.p': { en: 'The course content, {n} engineering calculators and quiz grading are served by a REST API.', ar: 'المحتوى و{n} حاسبة هندسية وتصحيح الاختبارات كلها من REST API.' },
  'home.c3.t': { en: 'Study and practise', ar: 'ذاكر وتدرّب' },
  'home.c3.p': { en: 'A formula summary for each lecture, {q} quiz questions from the course question banks and reference books, and a new random quiz on every attempt.', ar: 'ملخص قوانين لكل محاضرة، و{q} سؤال من بنوك أسئلة المادة والمراجع، واختبار عشوائي جديد في كل محاولة.' },

  // modules
  'mods.title': { en: 'All lectures', ar: 'كل المحاضرات' },
  'mods.by': { en: 'Prepared by', ar: 'إعداد' },
  'pill.topics': { en: '{n} topics', ar: '{n} موضوع' },
  'pill.examples': { en: '{n} examples', ar: '{n} مثال' },
  'pill.questions': { en: '{n} quiz Qs', ar: '{n} سؤال' },
  'read.pct': { en: '{n}% read', ar: 'تمت قراءة {n}%' },

  // module page
  'mod.topics': { en: 'Topics', ar: 'الموضوعات' },
  'mod.summary': { en: 'Formula summary', ar: 'ملخص القوانين' },
  'mod.practice': { en: 'Practice', ar: 'تدريب' },
  'mod.examples': { en: 'Solved examples', ar: 'أمثلة محلولة' },
  'mod.examplesHint': { en: 'Try it first, then reveal the solution', ar: 'حاول الأول وبعدين اعرض الحل' },
  'mod.showSolution': { en: 'Show solution', ar: 'عرض الحل' },
  'mod.openCalc': { en: 'Open calculator ⚙', ar: 'افتح الحاسبة ⚙' },
  'mod.questions': { en: 'Study questions', ar: 'أسئلة للمذاكرة' },
  'mod.download': { en: 'Lecture file', ar: 'ملف المحاضرة' },
  'footer.admin': { en: 'Doctor login', ar: 'دخول الدكتور' },
  'mod.takeQuiz': { en: 'Take the quiz →', ar: 'ادخل الاختبار ←' },
  'mod.takeQuizN': { en: 'Take the lecture {n} quiz →', ar: 'اختبار المحاضرة {n} ←' },
  'mod.markDone': { en: 'mark as done', ar: 'تمت المذاكرة' },
  'mod.prev': { en: '← Previous lecture', ar: '→ المحاضرة السابقة' },
  'mod.next': { en: 'Next lecture →', ar: 'المحاضرة التالية ←' },
  'mod.seeProgress': { en: 'See my progress →', ar: 'شوف تقدمك ←' },
  'mod.saved': { en: 'Saved: topic marked as done ✓', ar: 'تم الحفظ: الموضوع اتعلّم عليه ✓' },
  'mod.unsaved': { en: 'Topic unmarked', ar: 'اتشال التعليم من الموضوع' },
  'mod.saveFail': { en: 'Could not save: ', ar: 'تعذر الحفظ: ' },
  'mod.summaryHint': { en: 'The key equations of this lecture with their symbols. Revise these before the exam.', ar: 'أهم قوانين المحاضرة مع معنى الرموز. راجعها قبل الامتحان.' },
  'mod.tips': { en: 'Study tips', ar: 'نصائح للمذاكرة' },
  'mod.formulasNote': { en: 'Equations are the same in both languages.', ar: 'القوانين مكتوبة بنفس الرموز في اللغتين.' },

  // calculators
  'calc.title': { en: 'Engineering calculators', ar: 'الحاسبات الهندسية' },
  'calc.lead': { en: 'Each calculator runs on the backend and shows the steps. The default values are the lecture examples, so you can check every answer and then try your own numbers.', ar: 'كل حاسبة بتشتغل على السيرفر وبتعرض الخطوات. القيم الافتراضية هي أمثلة المحاضرات، فتقدر تتأكد من كل إجابة وبعدين تجرب أرقامك.' },
  'calc.run': { en: 'Calculate', ar: 'احسب' },
  'calc.reset': { en: 'Reset to lecture values', ar: 'رجوع لقيم المحاضرة' },
  'calc.breakdown': { en: 'Load breakdown (kW)', ar: 'توزيع الأحمال (kW)' },
  'calc.steps': { en: 'Steps', ar: 'الخطوات' },

  // formula sheet
  'fs.title': { en: 'Formula summary for every lecture', ar: 'ملخص القوانين لكل محاضرة' },
  'fs.lead': { en: 'The key equations of each lecture with the meaning of every symbol and short study tips. Use Print to save it as a PDF for revision.', ar: 'أهم قوانين كل محاضرة مع معنى كل رمز ونصائح سريعة للمذاكرة. استخدم زرار الطباعة لحفظه PDF للمراجعة.' },
  'fs.print': { en: 'Print / save as PDF', ar: 'طباعة / حفظ PDF' },
  'fs.jump': { en: 'Jump to', ar: 'انتقل إلى' },

  // quiz
  'quiz.title': { en: 'Quizzes', ar: 'الاختبارات' },
  'quiz.lead': { en: 'Every attempt draws new random questions from the pool of each lecture: the course question banks, the lecture questions and questions from reference books. The options are shuffled too, and the answers are graded on the server.', ar: 'كل محاولة بتسحب أسئلة عشوائية جديدة من بنك كل محاضرة: بنوك أسئلة المادة وأسئلة المحاضرات وأسئلة من المراجع. والاختيارات بتتلخبط كمان، والتصحيح بيتم على السيرفر.' },
  'quiz.pool': { en: '{n} questions in the pool', ar: '{n} سؤال في البنك' },
  'quiz.best': { en: 'Best {n}%', ar: 'أفضل نتيجة {n}%' },
  'quiz.attempts': { en: '{n} attempt(s)', ar: '{n} محاولة' },
  'quiz.notTaken': { en: 'Not taken yet', ar: 'لم يُختبر بعد' },
  'quiz.mixed': { en: 'Mixed exam', ar: 'امتحان شامل' },
  'quiz.count': { en: 'Questions', ar: 'عدد الأسئلة' },
  'quiz.level': { en: 'Difficulty', ar: 'المستوى' },
  'level.all': { en: 'All levels', ar: 'كل المستويات' },
  'level.easy': { en: 'Easy', ar: 'سهل' },
  'level.medium': { en: 'Medium', ar: 'متوسط' },
  'level.hard': { en: 'Hard', ar: 'صعب' },
  'quiz.new': { en: 'New random quiz ↻', ar: 'اختبار عشوائي جديد ↻' },
  'quiz.info': { en: '{n} questions drawn at random from {pool} · choose one answer for each.', ar: 'تم سحب {n} سؤال عشوائيًا من {pool} سؤال · اختر إجابة واحدة لكل سؤال.' },
  'quiz.sources': { en: 'Pool: {b} from the question banks · {c} from the lectures · {r} from reference books', ar: 'البنك: {b} من بنوك الأسئلة · {c} من المحاضرات · {r} من المراجع' },
  'quiz.submit': { en: 'Submit answers', ar: 'تسليم الإجابات' },
  'quiz.back': { en: 'Back to the lecture', ar: 'رجوع للمحاضرة' },
  'quiz.correct': { en: '{s} / {t} correct', ar: '{s} من {t} إجابة صحيحة' },
  'quiz.excellent': { en: 'Excellent work!', ar: 'ممتاز!' },
  'quiz.good': { en: 'Good, review the explanations above.', ar: 'كويس، راجع الشرح اللي فوق.' },
  'quiz.retry': { en: 'Read the lecture again and retry.', ar: 'ذاكر المحاضرة تاني وجرب مرة كمان.' },
  'quiz.again': { en: 'Try a new set ↻', ar: 'جرب أسئلة جديدة ↻' },
  'quiz.saved': { en: 'Score saved to your progress', ar: 'النتيجة اتحفظت في تقدمك' },
  'quiz.unanswered': { en: '{n} question(s) left unanswered. They count as wrong.', ar: '{n} سؤال بدون إجابة وهيتحسبوا غلط.' },
  'quiz.englishNote': { en: '', ar: 'بالإنجليزي كما في بنك الأسئلة' },
  'quiz.source': { en: 'Source', ar: 'المصدر' },
  'quiz.bankNote': { en: '', ar: 'أسئلة بنك المادة معروضة بالإنجليزي زي الامتحان بالظبط، وباقي الأسئلة مترجمة.' },
  'kind.bank': { en: 'Question bank', ar: 'بنك الأسئلة' },
  'kind.course': { en: 'Lecture', ar: 'المحاضرة' },
  'kind.reference': { en: 'Reference', ar: 'مرجع' },

  // progress
  'prog.title': { en: 'My progress', ar: 'تقدمي' },
  'prog.lead': { en: 'Your progress is saved on this device, in this browser. It stays when you close the site.', ar: 'تقدمك محفوظ على جهازك في المتصفح ده، وبيفضل موجود لما تقفل الموقع.' },
  'prog.quizSummary': { en: '{n} quiz attempt(s)', ar: '{n} محاولة اختبار' },
  'prog.localNote': { en: 'If you change browser or device, or clear the browser data, you start from zero.', ar: 'لو غيّرت المتصفح أو الجهاز أو مسحت بيانات المتصفح، هتبدأ من الأول.' },
  'prog.reset': { en: 'Reset my progress', ar: 'مسح تقدمي' },
  'prog.resetConfirm': { en: 'Click again to confirm', ar: 'اضغط تاني للتأكيد' },
  'prog.resetDone': { en: 'Progress cleared', ar: 'تم مسح التقدم' },
  'prog.overall': { en: 'Overall: {n}% of topics read', ar: 'الإجمالي: قرأت {n}% من الموضوعات' },
  'prog.count': { en: '{d} of {t} topics marked as done.', ar: '{d} من {t} موضوع متعلّم عليه.' },
  'prog.name': { en: 'Your name for the leaderboard', ar: 'اسمك في لوحة الشرف' },
  'prog.save': { en: 'Save', ar: 'حفظ' },
  'prog.board': { en: 'Leaderboard', ar: 'لوحة الشرف' },
  'prog.noBoard': { en: 'No quiz results yet. Take a quiz to appear here.', ar: 'لا توجد نتائج بعد. ادخل اختبار عشان تظهر هنا.' },
  'prog.name.col': { en: 'Name', ar: 'الاسم' },
  'prog.quizzes': { en: 'Quizzes', ar: 'الاختبارات' },
  'prog.totalBest': { en: 'Total best %', ar: 'مجموع أفضل %' },
  'prog.topicsRead': { en: 'Topics read', ar: 'الموضوعات المقروءة' },
  'prog.quizBest': { en: 'Quiz best', ar: 'أفضل نتيجة' },
  'prog.attempts': { en: 'Attempts', ar: 'المحاولات' },
  'prog.open': { en: 'Open', ar: 'فتح' },
  'prog.quiz': { en: 'Quiz', ar: 'اختبار' },
  'prog.nameSaved': { en: 'Name saved', ar: 'تم حفظ الاسم' },
  'prog.db': { en: 'Database', ar: 'قاعدة البيانات' },
  'prog.dbText': { en: '{l} learners · {s} topics done · {q} quiz attempts · {c} calculator runs', ar: '{l} طالب · {s} موضوع منتهي · {q} محاولة اختبار · {c} استخدام للحاسبات' },
  'prog.history': { en: 'Recent attempts', ar: 'آخر المحاولات' },

  // search
  'search.title': { en: 'Search: “{q}”', ar: 'بحث: «{q}»' },
  'search.count': { en: '{n} result(s)', ar: '{n} نتيجة' },
  'search.example': { en: 'solved example', ar: 'مثال محلول' },
  'search.none': { en: 'No matches. Try “cavitation”, “Low-E”, “wet bulb” or “thermosyphon”.', ar: 'لا توجد نتائج. جرّب «التكهف» أو «Low-E» أو «الرطوبة» أو «ثرموسيفون».' },
  'search.page': { en: 'Search', ar: 'بحث' },

  // 3D scenes
  'scene.hint': { en: 'Drag to rotate · scroll to zoom · right-drag to pan', ar: 'اسحب للتدوير · العجلة للتكبير · زر يمين للتحريك' },
  'scene.hide': { en: 'hide ▲', ar: 'إخفاء ▲' },
  'scene.controls': { en: 'controls ▼', ar: 'التحكم ▼' },
  'scene.noWebgl': { en: '3D needs WebGL. Please open the site in a recent Chrome, Edge or Firefox.', ar: 'المشهد ثلاثي الأبعاد يحتاج WebGL. افتح الموقع على نسخة حديثة من Chrome أو Edge أو Firefox.' }
};

export const sceneTitlesAr = {
  hero: 'الأنظمة الفنية في المبنى',
  heatTransfer: 'التوصيل · الحمل · الإشعاع',
  envelope: 'غلاف المبنى والعزل',
  soundWave: 'موجات الصوت والانعكاس وإلغاء الضوضاء',
  parabolicTrough: 'مجمع القطع المكافئ الحوضي',
  formulaOrbit: 'أهم القوانين',
  waterSupply: 'إمداد المياه في المبنى والضغط',
  pump: 'الطلمبة الطاردة المركزية',
  thermosyphon: 'سخان شمسي بالثرموسيفون',
  psychroChart: 'الخريطة السيكرومترية التفاعلية',
  mixingDuct: 'خلط الهواء وملف التبريد',
  coolingRoom: 'حمل التبريد للغرفة',
  heatBalanceWall: 'طريقة الاتزان الحراري (حائط مشمس)'
};

// labels and controls inside the 3D scenes
const sceneAr = {
  'ANC speaker (antinoise)': 'سماعة إلغاء الضوضاء', 'Absorber plate + tubes': 'لوح الامتصاص + المواسير', 'Absorptivity α': 'الامتصاصية α',
  'Active noise control (ANC)': 'إلغاء الضوضاء النشط (ANC)', 'Air temperature': 'حرارة الهواء', 'Aluminum · 237': 'ألومنيوم · 237', 'Arrangement': 'طريقة التوصيل',
  'Brick 250 mm': 'طوب 250 mm', 'Brick · 0.72': 'طوب · 0.72', 'Building envelope': 'غلاف المبنى', 'Building supply → building main': 'تغذية المبنى ← الخط الرئيسي',
  'Coil surface temperature': 'حرارة سطح الملف', 'Cold riser': 'صاعد الماء البارد', 'Conduction · Fourier': 'التوصيل · فورييه', 'Convection · Newton': 'الحمل · نيوتن',
  'Cooling & dehumidifying': 'تبريد وإزالة رطوبة', 'Cooling coil': 'ملف التبريد', 'Copper · 401': 'نحاس · 401', 'Discharge (pressure head)': 'الطرد (ضاغط الضغط)',
  'Dry-bulb temperature (°C)': 'درجة الحرارة الجافة (°C)', 'Dry-bulb temperature': 'درجة الحرارة الجافة', 'Fiberglass · 0.04': 'صوف زجاجي · 0.04', 'Fixture branch': 'فرع الجهاز',
  'Forced convection (fan)': 'حمل جبري (مروحة)', 'Frequency f': 'التردد f', 'Fresh air (ventilation)': 'هواء نقي (تهوية)', 'Friction losses (top floor)': 'فواقد الاحتكاك (آخر دور)',
  'Glass gain': 'كسب الزجاج', 'Glazing': 'الغطاء الزجاجي', 'Gypsum (inside)': 'جبس (داخلي)', 'HVAC unit': 'وحدة التكييف', 'Heat loss through envelope': 'فقد الحرارة خلال الغلاف',
  'Heating & humidifying': 'تسخين وترطيب', 'Hot riser (≥150 mm apart)': 'صاعد الماء الساخن (≥150 mm)', 'Impeller speed': 'سرعة الدفاعة', 'Impeller': 'الدفاعة', 'Infiltration': 'التسرب',
  'Inside − outside ΔT': 'فرق الحرارة داخل − خارج', 'Insulated double (typical) · U 2.8': 'زجاج مزدوج معزول · U 2.8', 'Insulation thickness (k = 0.04)': 'سُمك العزل (k = 0.04)',
  'Insulation': 'العزل', 'Lighting': 'الإضاءة', 'Lights (sensible)': 'الإضاءة (محسوسة)', 'Load breakdown (kW) from the API': 'توزيع الأحمال (kW) من الـ API', 'Low-E double · U 1.6': 'مزدوج Low-E · U 1.6',
  'Minimum at fixture': 'الحد الأدنى عند الجهاز', 'Mixing (state 3)': 'الخلط (الحالة 3)', 'Noise source': 'مصدر الضوضاء', 'None': 'لا شيء', 'Outdoor DBT': 'الحرارة الجافة الخارجية',
  'Outdoor air to': 'الهواء الخارجي to', 'Outside air': 'الهواء الخارجي', 'Parabolic mirror': 'مرآة القطع المكافئ', 'People: sensible + latent': 'الأشخاص: محسوسة + كامنة',
  'Persons (office work)': 'عدد الأشخاص (عمل مكتبي)', 'RH of both streams': 'الرطوبة النسبية للتيارين', 'Radiating surface Ts': 'حرارة السطح المشع Ts', 'Radiation · Stefan-Boltzmann': 'الإشعاع · ستيفان-بولتزمان',
  'Receiver diameter': 'قطر المستقبِل', 'Receiver tube (HTF: oil / molten salt)': 'أنبوب المستقبِل (زيت / ملح منصهر)', 'Reflecting wall': 'حائط عاكس', 'Relative humidity': 'الرطوبة النسبية',
  'Riser (water supply)': 'صاعد (إمداد المياه)', 'Room air': 'هواء الغرفة', 'Saturation line (100% RH)': 'خط التشبع (100%)', 'Sensible cooling': 'تبريد محسوس', 'Sensible heating': 'تسخين محسوس',
  'Show a process': 'اعرض عملية', 'Show cavitation': 'اعرض التكهف', 'Single pane · U 5.9': 'زجاج مفرد · U 5.9', 'Single pump': 'طلمبة واحدة', 'Single-axis sun tracking': 'تتبع الشمس بمحور واحد',
  'Solar + transmission gain (glass)': 'كسب شمسي + انتقال (زجاج)', 'Solar collector': 'المجمع الشمسي', 'Solar radiation G': 'الإشعاع الشمسي G', 'Solar radiation I': 'الإشعاع الشمسي I',
  'Storage tank (above collector)': 'خزان التخزين (أعلى المجمع)', 'Storage tank': 'خزان التخزين', 'Stream 1 DBT': 'حرارة التيار 1', 'Stream 1 flow': 'تصرف التيار 1', 'Stream 1': 'التيار 1',
  'Stream 2 DBT': 'حرارة التيار 2', 'Stream 2 flow': 'تصرف التيار 2', 'Stream 2': 'التيار 2', 'Street (city) main': 'خط المدينة الرئيسي', 'Street pressure': 'ضغط الشارع',
  'Suction (eye of impeller)': 'السحب (عين الدفاعة)', 'Sun angle from zenith': 'زاوية الشمس من السمت', 'Supply air': 'هواء الإمداد', 'Tank height above collector H': 'ارتفاع الخزان فوق المجمع H',
  'Thickness L': 'السُمك L', 'Two pumps in parallel': 'طلمبتان على التوازي', 'Two pumps in series': 'طلمبتان على التوالي', 'Volute': 'الحلزون (Volute)', 'Wall material (k, W/m·K)': 'مادة الحائط (k, W/m·K)',
  'Water meter': 'عداد المياه', 'Window glazing': 'زجاج الشباك', 'Wood · 0.12': 'خشب · 0.12', 'no medium needed': 'لا يحتاج وسط', 'ΔT across wall': 'فرق الحرارة على الحائط',
  '— — wet-bulb lines': '— — خطوط الحرارة الرطبة', 'No insulation': 'بدون عزل'
};

export const trScene = s => (lang === 'ar' && sceneAr[s]) || s;
