# MEC451 · Technical Systems and Installations 🌡️🏢

موقع تعليمي تفاعلي كامل (Backend + Frontend) لمادة **MEC 451 الأنظمة والتركيبات الفنية**، جامعة سفنكس، قسم هندسة الميكاترونكس.
بيشرح المحاضرات العشرة بنماذج **3D** تفاعلية (Three.js)، وحاسبات هندسية بتحل المسائل خطوة بخطوة على السيرفر، و**ملخص قوانين لكل محاضرة**، و**اختبارات عشوائية من بنك 372 سؤال**، ومتابعة لتقدّم كل طالب محفوظة على جهازه في المتصفح.
الموقع كله **بالعربي والإنجليزي** (زرار «عربي / English» فوق)، والألوان: Midnight Blue و Champagne و Moss Green و Onyx و Umber و Burgundy، والصفحة الرئيسية عرض متحرك بمجسمات 3D لكل محاضرة.

---

## ⚡ التشغيل في VS Code (بالعربي)

**المطلوب:** تثبيت [Node.js](https://nodejs.org) إصدار 18 أو أحدث (يفضّل LTS).

1. فك ضغط ملف `mec451-website.zip` في فولدر جديد (مثلاً `mec451`). الملفات بتطلع على طول جوه الفولدر ده، وأول حاجة هتلاقيها `package.json`.
2. افتح VS Code، ومن **File → Open Folder** اختار نفس الفولدر اللي فيه `package.json` (مهم: لو `npm install` قال إنه مش لاقي `package.json` يبقى إنت فاتح فولدر غلط).
3. افتح الترمينال من **Terminal → New Terminal** واكتب:

   ```bash
   npm install
   npm start
   ```

4. افتح المتصفح على: **http://localhost:3000**

أوامر إضافية:

| الأمر | وظيفته |
|---|---|
| `npm run dev` | تشغيل السيرفر مع إعادة تشغيل تلقائية عند أي تعديل في ملفات السيرفر |
| `npm test` | يختبر كل الحاسبات ويقارن نتايجها بالإجابات المكتوبة في المحاضرات |
| `F5` في VS Code | تشغيل السيرفر بالـ Debugger (الإعداد موجود في `.vscode/launch.json`) |

> لو البورت 3000 مستخدم: شغّل `PORT=4000 npm start` (على Windows PowerShell: `$env:PORT=4000; npm start`).
> ملحوظة: `npm install` محتاج إنترنت أول مرة بس. بعد كده الموقع بيشتغل من غير إنترنت (ما عدا الخط Cairo/Inter من Google Fonts، ولو مفيش نت هيستخدم خط النظام).

---

## 🧭 محتوى الموقع

| الصفحة | الوصف |
|---|---|
| **Home** | عرض متحرك: مجسم 3D هندسي لكل محاضرة (حائط وانتقال حرارة، مبنى بعزل وشباك، مجمع قطع مكافئ، طلمبة، سخان شمسي، آلة حاسبة، خريطة سيكرومترية، وحدة مناولة هواء، دكت ومخرج هواء، غرفة بتكييف)، والخلفية بتغير لونها مع كل محاضرة. اسحب أو استخدم الأسهم، واضغط على المجسم اللي في النص يفتح المحاضرة |
| **Lectures** | 10 محاضرات: ملخص القوانين، الشرح، المعادلات (KaTeX)، أمثلة محلولة بخطوات مخفية، أسئلة مراجعة، ومشهد 3D لكل محاضرة |
| **Calculators** | 27 حاسبة هندسية على الـ Backend، قيمها الافتراضية هي أرقام أمثلة المحاضرات |
| **Formula sheet (ملخص القوانين)** | أهم قوانين كل محاضرة مع معنى كل رمز ونصائح للمذاكرة، وزرار طباعة / حفظ PDF |
| **Quizzes** | بنك 372 سؤال: 255 من بنوك أسئلة المادة (جزء 1 و2، بالإنجليزي زي الامتحان)، 67 من المحاضرات، و50 من مراجع (Çengel، ASHRAE، Arora، Stein). كل محاولة بتسحب أسئلة عشوائية وبتلخبط الاختيارات، وتقدر تختار العدد والمستوى (سهل / متوسط / صعب)، وفيه امتحان شامل لكل المحاضرات. التصحيح على السيرفر مع الشرح والمصدر |
| **My progress** | الموضوعات اللي خلصتها ونتايج الاختبارات وآخر المحاولات (محفوظة في متصفح الطالب) |
| **Search** | بحث في كل محتوى المادة |

### مشاهد الـ 3D (كلها تفاعلية بسلايدرز)

| المحاضرة | المشهد |
|---|---|
| 1 Heat transfer | حائط بتدرج حراري (توصيل)، لوح ساخن وهوا طالع (حمل طبيعي/قسري)، شمس بتشع (إشعاع) |
| 2 Building science | غلاف مبنى وقطاع حائط بطبقات عزل تتحكم في سُمكها + أنواع الزجاج وحساب U و q |
| 3 Acoustics & solar | موجات صوت على سطح، انعكاس من حائط، وإلغاء ضوضاء نشط ANC + مجمع حوضي PTC بيتتبع الشمس |
| 4 Water supply | شبكة مياه مبنى 5 أدوار والضغط عند كل دور + طلمبة طرد مركزي ورفاصها والتكهف |
| 5 Solar water heating | سخان Thermosyphon والفرق في الكثافة وضغط الدفع |
| 6 Solved examples | مدار المعادلات الأساسية |
| 7 Psychrometry | خريطة سيكرومترية حقيقية محسوبة، نقطة حالة تتحكم فيها + العمليات |
| 8 AC processes | خلط تيارين هواء وملف تبريد بيكثّف لما حرارته تقل عن نقطة الندى |
| 9 & 10 Loads | غرفة بحمل تبريد كامل (أشخاص، إضاءة، شمس، تسرّب، تهوية) بتتحسب من الـ API + حائط طريقة Heat Balance |

---

## 🔗 إزاي تبعتي الموقع للطلبة بلينك ثابت

وإنتي بتشغلي `npm start` على جهازك، الموقع بيفتح عندك إنتي بس (`localhost`)، وبيقفل لما تقفلي الجهاز. عشان الطلبة يفتحوه في أي وقت، لازم ترفعيه على استضافة (Hosting) تديكي لينك ثابت زي `https://mec451.up.railway.app`، وبعدها تبعتي اللينك ده بس.

### الطريقة المقترحة: Vercel (مجاني ومن غير فيزا)

الموقع مش محتاج قاعدة بيانات على السيرفر (تقدم كل طالب بيتحفظ في متصفحه)، فخطة **Hobby** المجانية في Vercel كفاية.

1. ارفعي المشروع على GitHub (من غير فولدر `node_modules`).
2. ادخلي [vercel.com/signup](https://vercel.com/signup) واختاري **Hobby** وسجلي بـ **Continue with GitHub**.
3. **Add New… ← Project** ← اختاري الـ Repository ← **Import**.
4. سيبي الإعدادات زي ما هي (Vercel بيعرف إنه Express من ملف `index.js`) واضغطي **Deploy**.
5. بعد دقيقة هيطلعلك لينك زي `https://mec451-website.vercel.app`. ده اللينك اللي تبعتيه للطلبة.
6. أي تعديل ترفعيه على GitHub بعد كده (`git push`)، Vercel بينزله على الموقع أوتوماتيك.

> ملفات Three.js وKaTeX موجودة جوه `public/vendor` عشان Vercel يقدمها كملفات ثابتة. لو حدّثتي المكتبتين شغلي `npm run vendor`.

بدائل: [Render](https://render.com) أو [Railway](https://railway.com) (ممكن يطلبوا كارت).

> السيرفر بيقرا البورت من متغير `PORT` اللي الاستضافة بتديهوله، فمش محتاجة تعدلي أي كود.

---

## 💾 حفظ تقدم الطلبة

* تقدم كل طالب (الموضوعات اللي علّم عليها، ونتايج الاختبارات وآخر 20 محاولة) بيتحفظ في **متصفحه هو** (localStorage)، فمش محتاج تسجيل دخول ولا قاعدة بيانات، وبيفضل موجود حتى لو السيرفر نام أو اتعمله تحديث.
* لو الطالب غيّر المتصفح أو الجهاز أو مسح بيانات المتصفح هيبدأ من الأول. وفيه زرار «مسح تقدمي» في صفحة «تقدمي».
* الاختبارات بتتصحح على السيرفر، والإجابات الصح مش بتتبعت للمتصفح قبل التسليم.

## 🌐 عربي / English

* زرار اللغة في الشريط العلوي بيحوّل الصفحة كلها، وبيقلب الاتجاه لليمين (RTL) في العربي، وبيحفظ اختيارك في المتصفح وفي قاعدة البيانات.
* المحتوى العربي في `server/data/ar.js`، ونصوص الواجهة في `public/js/i18n.js`.
* اللغة اللي الطالب يختارها بتتحفظ في متصفحه.
* المعادلات والخطوات بنفس الرموز في اللغتين. أسئلة بنك المادة بتظهر بالإنجليزي زي الامتحان، وباقي الأسئلة مترجمة.

---

## 🏗️ Project structure

```
mec451-website/
├── package.json              # scripts: start, dev, test, vendor
├── index.js                  # entry point for Vercel (exports the Express app)
├── scripts/vendor.mjs        # copies Three.js + KaTeX into public/vendor
├── server/
│   ├── app.js                # Express app: API + static files
│   ├── server.js             # local server (npm start)
│   ├── routes/api.js         # REST endpoints
│   ├── data/
│   │   ├── modules.js        # ALL course content (10 lectures) – edit here
│   │   ├── ar.js             # Arabic translation of the content
│   │   ├── summaries.js      # formula summary per lecture (EN + AR)
│   │   ├── quizzes.js        # lecture questions (67)
│   │   ├── questionBank.js   # course question banks part 1 & 2 (255)
│   │   └── extraQuestions.js # questions from reference books (50, EN + AR)
│   ├── lib/
│   │   ├── calculators.js    # 27 engineering calculators
│   │   ├── psychro.js        # psychrometric relations (ASHRAE)
│   │   └── quizPool.js       # question pool, random draw, option shuffle, grading
│   └── tests/calculators.test.js
└── public/                   # frontend (no build step)
    ├── index.html            # import map for three & katex
    ├── vendor/               # Three.js and KaTeX browser files
    ├── css/style.css         # theme (cream / buttercream / powder blue / walnut), RTL support
    └── js/
        ├── main.js           # hash router + language switch + animated background
        ├── i18n.js           # interface texts in English and Arabic
        ├── api.js            # API client (adds ?lang=)
        ├── progress-store.js # student progress saved in the browser (localStorage)
        ├── util.js           # KaTeX, helpers
        ├── lib/psychro.js    # same psychrometrics for live 3D scenes
        ├── pages/*.js        # home, modules, module, calculators, formulas, quiz, progress, search
        └── three/
            ├── kit.js        # mounts a scene: renderer, OrbitControls, labels, control panel
            ├── carousel.js   # animated home page: one floating 3D engineering model per lecture
            ├── helpers.js    # particles, flows, arrows, pipes, sun…
            ├── scenesA.js    # hero, heatTransfer, envelope, soundWave, parabolicTrough, formulaOrbit
            └── scenesB.js    # waterSupply, pump, thermosyphon, psychroChart, mixingDuct, coolingRoom, heatBalanceWall
```

## 🔌 REST API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/course` | Course info + module list (add `?lang=ar` to any GET for Arabic) |
| GET | `/api/modules/:id` | One lecture (sections, formulas, examples, questions, formula summary) |
| GET | `/api/formulas` | Formula summary of every lecture |
| GET | `/api/summaries/:id` | Formula summary of one lecture |
| GET | `/api/search?q=` | Full-text search |
| GET | `/api/calculators` | Calculator definitions (inputs, units, defaults) |
| POST | `/api/calculators/:id` | Run a calculator, body = `{ inputKey: value }` |
| GET | `/api/quiz` | Question pool per lecture (counts by level and source) |
| GET | `/api/quiz/:moduleId?count=10&level=all` | New random attempt (`moduleId` can be `all`); returns `attemptId` and questions without answers |
| POST | `/api/quiz/:moduleId` | Grade `{ attemptId, answers: { "0": 1, ... } }` |

Example:

```bash
curl -X POST http://localhost:3000/api/calculators/wallNetwork \
  -H "content-type: application/json" -d '{"A":12,"L":0.25,"k":0.72}'
```

## ✏️ Editing the content

* Lecture text, formulas (LaTeX) and examples: `server/data/modules.js`
* Arabic text: `server/data/ar.js` (same order as `modules.js`)
* Formula summaries: `server/data/summaries.js`
* Quiz questions: `server/data/quizzes.js`, `questionBank.js`, `extraQuestions.js` (they join the pool automatically)
* A new calculator: add an object to `server/lib/calculators.js` (it appears automatically in the UI)
* Colours: CSS variables at the top of `public/css/style.css`; each lecture has its own `color` in `modules.js`

Student progress is stored in each browser (`localStorage` key `mec451-progress`), so the server keeps no state and runs on any free Node host.

## 🎨 Colours

Midnight Blue `#19212C` pages, Champagne `#AD8F6B` for buttons and highlights, Moss Green `#253022`, Umber `#2C1F16`, Burgundy `#541717` and Onyx `#0C0C0C` for the home slides, and ivory `#D6CCA8` text. These hex values were sampled from the palette image itself. Every lecture has its own accent colour.

---

Course content: Dr. Islam M. Mesallam, Sphinx University. Built with Node.js, Express, Three.js and KaTeX.
