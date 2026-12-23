const $ = (s) => document.querySelector(s);
const initial = {
  name: "عضو تجريبي",
  plan: null,
  expires: null,
  frozen: false,
  workouts: [],
  weights: [],
  meals: [],
  water: 0,
  visits: [],
  bookings: [],
  goal: "لياقة عامة",
  days: 3,
  level: "مبتدئ",
};
let state;
try {
  state = {
    ...initial,
    ...JSON.parse(localStorage.getItem("lion-gym-v1") || "{}"),
  };
} catch {
  state = { ...initial };
}
const save = () => localStorage.setItem("lion-gym-v1", JSON.stringify(state));
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const date = (v) =>
  new Date(v).toLocaleDateString("ar-SA", { calendar: "gregory" });
const today = () => new Date().toLocaleDateString("en-CA");
const money = (v) => Number(v).toLocaleString("ar-SA");
const active = () =>
  state.plan && !state.frozen && new Date(state.expires) > new Date();
function toast(message) {
  $("#toast").textContent = message;
  $("#toast").style.display = "block";
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(
    () => ($("#toast").style.display = "none"),
    3500,
  );
}
const plans = [
  { name: "ثلاثة أشهر", months: 3, price: 550 },
  { name: "ستة أشهر", months: 6, price: 800 },
  { name: "اشتراك سنة", months: 12, price: 1200 },
  { name: "الدفاع عن النفس", months: 3, price: 550 },
  { name: "الفنون القتالية", months: 3, price: 550 },
];
const exercises = [
  {
    name: "القرفصاء",
    part: "الأرجل",
    sets: 3,
    reps: 12,
    tip: "حافظ على ثبات القدمين وتحكم بالنزول.",
    url: "https://www.youtube.com/watch?v=hBWlcfAqJvw",
  },
  {
    name: "السحب العلوي",
    part: "الظهر",
    sets: 3,
    reps: 10,
    tip: "اسحب المرفقين لأسفل باتجاه الجذع دون تأرجح.",
    url: "https://www.youtube.com/watch?v=JGeRYIZdojU",
  },
  {
    name: "الضغط الأرضي",
    part: "الصدر",
    sets: 3,
    reps: 10,
    tip: "حافظ على استقامة الجسم وابدأ بمدى مريح.",
    url: "https://www.youtube.com/watch?v=hBWlcfAqJvw",
  },
  {
    name: "الاندفاع",
    part: "الأرجل",
    sets: 3,
    reps: 10,
    tip: "خطوة ثابتة ونزول متحكم فيه.",
    url: "https://www.youtube.com/watch?v=hBWlcfAqJvw",
  },
  {
    name: "البلانك",
    part: "الجذع",
    sets: 3,
    reps: "30 ثانية",
    tip: "تنفس وحافظ على وضع مريح للظهر.",
    url: "https://www.youtube.com/watch?v=hBWlcfAqJvw",
  },
];
const links = [
  ["dashboard", "نظرة عامة", "◫"],
  ["membership", "اشتراكي", "▣"],
  ["card", "بطاقتي الرقمية", "▧"],
  ["training", "جدول تماريني", "⌁"],
  ["library", "مكتبة التمارين", "▶"],
  ["nutrition", "التغذية والسعرات", "◉"],
  ["progress", "تقدمي الرياضي", "↗"],
  ["classes", "الحصص والحجوزات", "▦"],
  ["coach", "مرشد التدريب", "✦"],
  ["admin", "الإدارة", "⚙"],
];
const shell = (title, subtitle, content) =>
  `<div class="app-shell"><aside class="sidebar" aria-label="بوابة المشترك">${links.map(([id, label, icon]) => `<a href="#${id}" class="${route() === id ? "active" : ""}">${icon} &nbsp; ${label}</a>`).join("")}</aside><section class="workspace"><div class="heading"><div><h2>${title}</h2><p>${subtitle}</p></div></div><div class="notice">بيئة تجريبية — البيانات تحفظ في متصفحك، دون اتصال بأنظمة النادي.</div>${content}</section></div>`;
const route = () => location.hash.slice(1) || "home";
const field = (label, name, type = "text", extra = "") =>
  `<label class="field">${label}<input name="${name}" type="${type}" required ${extra}></label>`;
const select = (label, name, options) =>
  `<label class="field">${label}<select name="${name}">${options.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>`;
const planCards = () =>
  plans
    .map(
      (p, i) =>
        `<article class="card"><span class="tag">${i < 3 ? "حديد ولياقة" : "فنون قتالية"}</span><h3>${p.name}</h3><div class="price">${money(p.price)} <small>ر.س.</small></div><p>مدة العضوية ${p.months} أشهر · سعر افتراضي للعرض</p><a class="btn" href="#join-${i}">جرّب تسجيل الاشتراك</a><a class="video-link" href="#contact">استفسر عن السعر الفعلي</a></article>`,
    )
    .join("");
const home = () =>
  `<section class="hero"><div class="content"><div class="location">تبوك · حي العليا</div><span class="tag">تصور مستقل للنادي</span><h1>القوة تبدأ<span>من هنا.</span></h1><p>تمارين حديد ولياقة وفنون قتالية. اختر اشتراكك، نظم تمارينك، وتابع تقدمك مع تجربة نادي الأسد الرقمية.</p><div class="actions"><a class="btn" href="#plans">استعرض الاشتراكات</a><a class="btn secondary" href="#dashboard">استكشف بوابة المشترك</a></div></div><span class="image-note">صورة توضيحية لصالة رياضية</span></section><div class="strip"><span>حديد وكمال أجسام</span><span>حصص لياقة</span><span>الفنون القتالية</span><span>عضوية رقمية</span></div><section class="wrap"><div class="heading"><div><h2>كل تمرين له هدف</h2><p>تعرف على برامج النادي، واختر ما يناسبك.</p></div><a class="btn secondary" href="#library">مكتبة التمارين</a></div><div class="grid"><article class="card photo"><img src="assets/strength.jpg" alt="تدريب الأوزان"><div class="inner"><h3>الحديد وبناء العضلات</h3><p>برامج مقاومة وتمارين مقسمة حسب المجموعة العضلية.</p><a class="video-link" href="#training">استعرض جدول التدريب</a></div></article><article class="card photo"><img src="assets/cardio.jpg" alt="أجهزة اللياقة"><div class="inner"><h3>اللياقة البدنية</h3><p>تمارين التحمل واللياقة وتسجيل النشاط.</p><a class="video-link" href="#classes">الحصص الجماعية</a></div></article><article class="card photo"><img src="assets/tabuk-club.jpg" alt="صورة منشورة لصالة نادي الأسد بتبوك"><div class="inner"><h3>الفنون القتالية</h3><p>استفسر من النادي عن برامج الفنون القتالية المتاحة.</p><a class="video-link" href="#plans">استكشف الباقات</a></div></article></div><p class="muted">صور الحديد واللياقة توضيحية، وصورة الصالة منشورة في دليل النادي.</p></section><section class="wrap"><div class="heading"><div><h2>اشتراكك على طريقتك</h2><p>باقات وأسعار افتراضية لتجربة النظام.</p></div></div><div class="grid">${plans
    .slice(0, 3)
    .map(
      (p, i) =>
        `<div class="card"><h3>${p.name}</h3><div class="price">${p.price} <small>ريال</small></div><p>حديد ولياقة</p><a class="btn" href="#join-${i}">اختيار الباقة</a></div>`,
    )
    .join(
      "",
    )}</div></section><section class="wrap"><div class="grid two"><img class="banner" src="assets/tabuk-logo.jpg" alt="واجهة نادي الأسد الرياضي في تبوك"><div class="card"><h2>داخل نادي الأسد</h2><p>صورة منشورة لصالة النادي في حي العليا.</p><img class="banner" src="assets/tabuk-club.jpg" alt="صالة نادي الأسد الرياضية بتبوك"></div></div></section><section class="wrap"><div class="grid two"><div><h2>ناديك أقرب لك.</h2><p>بطاقة دخول رقمية، متابعة الاشتراك، جداول تدريب وتغذية، وسجل تقدمك في مكان واحد.</p><br><a class="btn" href="#dashboard">دخول البوابة التجريبية</a></div><div class="card"><h3>زيارة النادي</h3><p>حي العليا، تبوك 47911</p><a class="btn secondary" href="https://www.google.com/maps/place/?q=place_id:ChIJX6u48OGtqRURQu5g5sMsSYU" target="_blank" rel="noopener">الاتجاهات على الخريطة ↗</a></div></div></section>`;
function dashboard() {
  return shell(
    "أهلًا، " + esc(state.name),
    "تابع نشاطك وعضويتك من مكان واحد.",
    `<div class="grid four"><div class="card"><p>حالة الاشتراك</p><div class="stat">${active() ? "نشط" : state.frozen ? "مجمد" : "غير نشط"}</div><a href="#membership">إدارة الاشتراك</a></div><div class="card"><p>التمارين المسجلة</p><div class="stat">${state.workouts.length}</div><a href="#training">جدول التدريب</a></div><div class="card"><p>الزيارات التجريبية</p><div class="stat">${state.visits.length}</div><a href="#card">بطاقة الدخول</a></div><div class="card"><p>آخر وزن</p><div class="stat">${state.weights.at(-1)?.weight || "—"}</div><a href="#progress">تسجيل القياس</a></div></div><div class="spacer"></div><div class="grid two"><div class="card"><h3>خطتك الرياضية</h3><p>${esc(state.goal)} · ${state.days} أيام أسبوعيًا · ${esc(state.level)}</p><a class="btn" href="#coach">تخصيص خطة التدريب</a></div><div class="card"><h3>بطاقتك الرقمية</h3><p>عرض رمز الدخول واختبار التحقق في بيئة العرض.</p><a class="btn" href="#card">عرض البطاقة</a></div></div>`,
  );
}
function membership() {
  return shell(
    "اشتراكي",
    "تفاصيل عضويتك ومدتها.",
    state.plan
      ? `<div class="card"><h3>${esc(state.plan.name)}</h3><p>تاريخ الانتهاء ${date(state.expires)}</p><p>الحالة: ${active() ? "نشط" : state.frozen ? "مجمد" : "منتهي"}</p><div class="actions"><a class="btn" href="#plans">اختيار تجديد العضوية</a><button class="secondary" data-action="freeze">${state.frozen ? "استئناف" : "تجميد"} تجريبي</button></div></div>`
      : `<div class="card"><h3>لم تسجل عضوية بعد</h3><a class="btn" href="#plans">اختر اشتراكك</a></div>`,
  );
}
function join(i) {
  const p = plans[i];
  if (!p) return home();
  return shell(
    "تسجيل عضوية تجريبية",
    p.name + " · " + p.price + " ريال",
    `<div class="grid two"><form class="card" id="join" data-plan="${i}"><h3>بيانات العرض</h3>${field("اسم مستعار للتجربة", "name", "text", 'maxlength="50" autocomplete="off"')}<button class="primary">إنشاء عضوية تجريبية</button><p>لا يتم تحصيل أي مبلغ أو إرسال بيانات للنادي.</p></form><div class="card"><h3>الاشتراك الفعلي</h3><p>تواصل مع النادي لمعرفة الأسعار الحالية وشروط الاشتراك.</p><a class="btn" href="#contact">التواصل مع النادي</a></div></div>`,
  );
}
const token = () => "LION-DEMO-" + Math.floor(Date.now() / 30000);
function card() {
  return shell(
    "بطاقتي الرقمية",
    "الرمز التجريبي يتغير كل 30 ثانية.",
    active()
      ? `<div class="grid two"><div class="member-card"><img class="logo" src="assets/tabuk-logo.jpg" alt="نادي الأسد"><span class="tag">عرض تجريبي</span><h3>${esc(state.name)}</h3><p>${esc(state.plan.name)} · ${date(state.expires)}</p><div class="qr" id="qr"></div><p id="countdown" style="text-align:center"></p></div><div class="card"><h3>اختبار بوابة الدخول</h3><p>انسخ الرمز المؤقت وأدخله في قارئ البوابة التجريبي.</p><button class="primary" data-action="copytoken">نسخ رمز الاختبار</button><form id="gate" style="margin-top:15px">${field("رمز الدخول", "code", "text")}<button class="primary">تحقق وسجل زيارة</button></form><p class="muted">محاكاة محلية بلا اتصال ببوابة فعلية.</p></div></div>`
      : `<div class="card"><h3>البطاقة غير متاحة</h3><p>تحتاج إلى عضوية تجريبية نشطة.</p><a class="btn" href="#plans">اختر عضوية</a></div>`,
  );
}
function training() {
  const days = [
    "الأحد",
    "الاثنين",
    "الثلاثاء",
    "الأربعاء",
    "الخميس",
    "الجمعة",
    "السبت",
  ];
  const recommendedSets = state.level === "متوسط" ? 3 : 2;
  const recommendedReps =
    state.goal === "تحسين التحمل"
      ? 15
      : state.goal === "بناء العضلات"
        ? 10
        : 12;
  const schedule = Array.from(
    { length: Number(state.days) },
    (_, i) => days[Math.floor((i * 7) / state.days)],
  );
  return shell(
    "جدول تماريني",
    "سجل المجموعات والأوزان بعد إتمام التمرين.",
    `<div class="card"><h3>الأسبوع المقترح</h3><p>${esc(state.goal)} · ${esc(state.level)} · ${state.days} أيام</p><div class="tabs">${days.map((d) => `<span class="tag">${d} · ${schedule.includes(d) ? "تدريب" : "راحة"}</span>`).join("")}</div><p>ابدأ بإحماء مناسب واختر أوزانًا تستطيع التحكم بها. عدّل الخطة مع مدربك.</p></div><div class="spacer"></div><div class="grid two">${exercises.map((e, i) => `<form class="card workout" data-index="${i}"><span class="tag">${e.part}</span><h3>${e.name}</h3><p>${recommendedSets} مجموعات × ${typeof e.reps === "number" ? recommendedReps : e.reps} · ${e.tip}</p><div class="fields">${field("المجموعات المنجزة", "sets", "number", `min="1" max="20" value="${recommendedSets}"`)}${field("الوزن بالكيلو (صفر لوزن الجسم)", "kg", "number", 'min="0" max="500" step="0.5" value="0"')}</div><button class="primary">سجل التمرين</button><a class="video-link" href="${e.url}" target="_blank" rel="noopener">شاهد شرح التمرين ↗</a></form>`).join("")}</div><div class="spacer"></div><div class="card"><h3>سجل التمارين</h3>${
      state.workouts
        .map(
          (w) =>
            `<div class="row"><span>${esc(w.name)} · ${w.sets} مجموعات · ${w.kg} كجم</span><small>${esc(w.date)}</small></div>`,
        )
        .reverse()
        .join("") || "<p>لم تسجل تمارين بعد.</p>"
    }</div>`,
  );
}
let filter = "الكل";
function library() {
  return shell(
    "مكتبة التمارين",
    "شروحات مرئية من مصادر تدريب خارجية.",
    `<div class="tabs">${["الكل", "الأرجل", "الظهر", "الصدر", "الجذع"].map((f) => `<button data-filter="${f}" class="${filter === f ? "selected" : ""}">${f}</button>`).join("")}</div><div class="grid">${exercises
      .filter((e) => filter === "الكل" || e.part === filter)
      .map(
        (e) =>
          `<div class="card"><span class="tag">${e.part}</span><h3>${e.name}</h3><p>${e.tip}</p><iframe loading="lazy" title="شرح ${e.name}" src="https://www.youtube-nocookie.com/embed/${e.url.split("v=")[1]}" allowfullscreen></iframe><a class="video-link" href="${e.url}" target="_blank" rel="noopener">فتح الفيديو على يوتيوب ↗</a></div>`,
      )
      .join("")}</div>`,
  );
}
function nutrition() {
  const calories = state.calories || 0;
  const meals = state.meals.filter((m) => m.date === today());
  const eaten = meals.reduce((s, m) => s + m.kcal, 0);
  return shell(
    "التغذية والسعرات",
    "تقدير الاحتياج اليومي وسجل الوجبات.",
    `<div class="grid two"><form class="card" id="calculate"><h3>حاسبة الاحتياج اليومي</h3><div class="fields">${field("العمر", "age", "number", 'min="19" max="78" value="30"')}${select(
      "الجنس",
      "sex",
      [
        ["5", "ذكر"],
        ["-161", "أنثى"],
      ],
    )}${field("الطول (سم)", "height", "number", 'min="100" max="230" value="175"')}${field("الوزن (كجم)", "weight", "number", 'min="35" max="250" step=".1" value="75"')}</div>${select(
      "مستوى النشاط",
      "activity",
      [
        ["1.2", "قليل الحركة"],
        ["1.375", "نشاط خفيف"],
        ["1.55", "نشاط متوسط"],
        ["1.725", "نشاط مرتفع"],
      ],
    )}<button class="primary">احسب السعرات</button><p>تقدير للبالغين الأصحاء بمعادلة Mifflin-St Jeor. راجع أخصائي التغذية للتخصيص.</p><a class="muted" href="https://pubmed.ncbi.nlm.nih.gov/2305711/" target="_blank" rel="noopener">مرجع المعادلة</a></form><div class="card"><h3>استهلاك اليوم</h3><div class="stat">${eaten} / ${calories || "—"}</div><p>سعرة حرارية · ${calories ? "المتبقي " + Math.max(calories - eaten, 0) : "احسب احتياجك أولًا"}</p><div class="progress"><span style="width:${calories ? Math.min((eaten / calories) * 100, 100) : 0}%"></span></div>${calories ? `<p>توزيع تقريبي: بروتين ${Math.round((calories * 0.25) / 4)}غ · كربوهيدرات ${Math.round((calories * 0.45) / 4)}غ · دهون ${Math.round((calories * 0.3) / 9)}غ</p>` : ""}<div class="row"><span>أكواب الماء اليوم · ${state.waterDate === today() ? state.water : 0}</span><button class="primary" data-action="water">+ كوب</button></div><form id="meal">${field("اسم الوجبة", "name", "text", 'maxlength="80"')}${field("السعرات من ملصق الغذاء أو تقديرك", "kcal", "number", 'min="0" max="5000"')}<button class="primary">إضافة وجبة</button></form>${meals.map((m) => `<div class="row"><span>${esc(m.name)}</span><b>${m.kcal} سعرة</b></div>`).join("")}</div></div><div class="spacer"></div><div class="card"><h3>جدول غذائي مقترح</h3>${[
      ["الفطور", "بيض أو لبن · خبز حبوب كاملة · فاكهة"],
      ["الغداء", "دجاج أو بقوليات · أرز · سلطة"],
      ["وجبة خفيفة", "زبادي أو مكسرات · فاكهة"],
      ["العشاء", "سمك أو حمص · خضروات · خبز كامل"],
    ]
      .map(([t, d]) => `<div class="row"><b>${t}</b><span>${d}</span></div>`)
      .join(
        "",
      )}<p>أمثلة عامة، تحدد الكميات حسب احتياجك وحالتك الصحية مع المختص.</p></div>`,
  );
}
function progress() {
  return shell(
    "تقدمي الرياضي",
    "سجل قياساتك وقارنها بمرور الوقت.",
    `<div class="grid two"><form id="measure" class="card"><h3>قياس جديد</h3>${field("الوزن (كجم)", "weight", "number", 'min="25" max="300" step=".1"')}${field("نسبة الدهون (%)", "fat", "number", 'min="2" max="70" step=".1"')}${field("كتلة العضلات (كجم)", "muscle", "number", 'min="1" max="150" step=".1"')}<button class="primary">حفظ القياس</button></form><div class="card"><h3>تغير الوزن</h3>${
      state.weights.length
        ? `<div class="chart">${state.weights
            .slice(-10)
            .map(
              (w) =>
                `<div title="${w.weight} كجم" style="height:${(w.weight / Math.max(...state.weights.map((x) => x.weight))) * 100}%"></div>`,
            )
            .join(
              "",
            )}</div><p>الوزن الأول ${state.weights[0].weight} ← الأخير ${state.weights.at(-1).weight} كجم</p>`
        : "<p>أضف قياسًا لعرض تغير الوزن.</p>"
    }</div></div><div class="spacer"></div><div class="card table"><h3>سجل القياسات</h3><table><thead><tr><th>التاريخ</th><th>الوزن</th><th>الدهون %</th><th>العضلات</th></tr></thead><tbody>${state.weights.map((w) => `<tr><td>${esc(w.date)}</td><td>${w.weight}</td><td>${w.fat}</td><td>${w.muscle}</td></tr>`).join("")}</tbody></table></div>`,
  );
}
function classes() {
  return shell(
    "الحصص والحجوزات",
    "مواعيد توضيحية لتجربة الحجز.",
    `<div class="grid">${["لياقة جماعية", "لياقة وظيفية", "دفاع عن النفس"].map((c, i) => `<div class="card"><span class="tag">موعد تجريبي</span><h3>${c}</h3><p>الساعة ${17 + i}:00 · حجز محلي</p><button class="primary" data-book="${i}">${state.bookings.includes(i) ? "إلغاء الحجز" : "احجز تجربة"}</button></div>`).join("")}</div>`,
  );
}
function coach() {
  return shell(
    "مرشد التدريب",
    "إنشاء جدول مبني على الاختيارات وقواعد التدريب العامة.",
    `<form class="card" id="coach"><h3>اختر هدفك</h3>${select("الهدف", "goal", [
      ["لياقة عامة", "لياقة عامة"],
      ["بناء العضلات", "بناء العضلات"],
      ["تحسين التحمل", "تحسين التحمل"],
    ])}${select("المستوى", "level", [
      ["مبتدئ", "مبتدئ"],
      ["متوسط", "متوسط"],
    ])}${select("أيام التدريب أسبوعيًا", "days", [
      [2, "يومان"],
      [3, "3 أيام"],
      [4, "4 أيام"],
    ])}<button class="primary">تحديث جدولي</button><p>اقتراح آلي مبسط يحتاج مراجعة مدرب. لا يوجد اتصال بنموذج ذكاء اصطناعي خارجي.</p></form>`,
  );
}
function admin() {
  return shell(
    "لوحة الإدارة",
    "إدارة نموذج العضوية واختبار سجل الدخول.",
    `<div class="grid four"><div class="card"><p>عضويات تجريبية</p><div class="stat">${state.plan ? 1 : 0}</div></div><div class="card"><p>نشطة الآن</p><div class="stat">${active() ? 1 : 0}</div></div><div class="card"><p>الزيارات</p><div class="stat">${state.visits.length}</div></div><div class="card"><p>الحجوزات</p><div class="stat">${state.bookings.length}</div></div></div><div class="spacer"></div><div class="card table"><h3>العضويات</h3><table><tr><th>المشترك</th><th>الباقة</th><th>الانتهاء</th><th>الحالة</th></tr>${state.plan ? `<tr><td>${esc(state.name)}</td><td>${esc(state.plan.name)}</td><td>${date(state.expires)}</td><td>${active() ? "نشط" : "غير نشط"}</td></tr>` : ""}</table></div><div class="spacer"></div><div class="card"><h3>سجل الدخول التجريبي</h3>${
      state.visits
        .map(
          (v) =>
            `<div class="row"><span>${esc(v.name)}</span><span>${new Date(v.time).toLocaleString("ar-SA")}</span></div>`,
        )
        .reverse()
        .join("") || "<p>لا توجد زيارات مسجلة.</p>"
    }</div>`,
  );
}
function contact() {
  return `<section class="wrap"><div class="heading"><h2>زورونا في تبوك</h2></div><div class="grid two"><div class="card"><h3>نادي الأسد الرياضي</h3><p>حي العليا، 4219 · تبوك</p><p>هاتف منشور في أدلة الأعمال <bdi>056 877 9554</bdi></p><a class="btn" href="tel:+966568779554">اتصال</a><a class="btn secondary" href="https://www.google.com/maps/place/?q=place_id:ChIJX6u48OGtqRURQu5g5sMsSYU" target="_blank" rel="noopener">فتح Google Maps</a><p class="muted">تأكد من ساعات العمل والأسعار مباشرة من النادي قبل الزيارة.</p></div><div class="card"><img style="width:100%;max-height:350px;object-fit:contain" src="assets/tabuk-logo.jpg" alt="واجهة النادي"></div></div></section>`;
}
const pages = {
  home,
  plans: () =>
    `<section class="wrap"><div class="heading"><div><h2>باقات الاشتراك</h2><p>باقات وأسعار افتراضية لتجربة النظام. للاستفسار عن الاشتراك الفعلي تواصل مع النادي.</p></div></div><div class="grid">${planCards()}</div></section>`,
  dashboard,
  membership,
  card,
  training,
  library,
  nutrition,
  progress,
  classes,
  coach,
  admin,
  contact,
};
function render() {
  let r = route();
  $("#app").innerHTML = r.startsWith("join-")
    ? join(Number(r.slice(5)))
    : (pages[r] || home)();
  document
    .querySelectorAll(".top nav a")
    .forEach((a) => a.classList.toggle("active", a.hash === "#" + r));
  updateQR();
}
let lastToken = "";
function updateQR() {
  let el = $("#qr");
  if (!el) return;
  const t = token();
  if (t !== lastToken || !el.children.length) {
    el.replaceChildren();
    new QRCode(el, { text: t, width: 155, height: 155 });
    lastToken = t;
  }
  $("#countdown").textContent =
    "يتجدد خلال " + (30 - (Math.floor(Date.now() / 1000) % 30)) + " ثانية";
}
setInterval(updateQR, 1000);
window.addEventListener("hashchange", () => {
  render();
  window.scrollTo(0, 0);
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  let f = e.target;
  let d = Object.fromEntries(new FormData(f));
  if (f.id === "join") {
    let p = plans[+f.dataset.plan];
    let expiration = new Date();
    expiration.setMonth(expiration.getMonth() + p.months);
    state.name = d.name.trim() || "عضو تجريبي";
    state.plan = p;
    state.expires = expiration.toISOString();
    state.frozen = false;
    save();
    location.hash = "card";
    toast("تم إنشاء العضوية التجريبية");
    return;
  }
  if (f.id === "gate") {
    if (!active() || d.code !== token()) {
      toast("الرمز غير صالح أو انتهت صلاحيته");
      return;
    }
    if (state.visits.some((v) => v.token === d.code)) {
      toast("تم استخدام هذا الرمز مسبقًا");
      return;
    }
    state.visits.push({
      name: state.name,
      time: new Date().toISOString(),
      token: d.code,
    });
    toast("تم تسجيل الدخول التجريبي");
  } else if (f.classList.contains("workout")) {
    state.workouts.push({
      name: exercises[+f.dataset.index].name,
      sets: +d.sets,
      kg: +d.kg,
      date: today(),
    });
    toast("تم تسجيل التمرين");
  } else if (f.id === "calculate") {
    state.calories = Math.round(
      (10 * d.weight + 6.25 * d.height - 5 * d.age + Number(d.sex)) *
        d.activity,
    );
    toast("حُسب الاحتياج اليومي");
  } else if (f.id === "meal") {
    state.meals.push({ name: d.name, kcal: +d.kcal, date: today() });
    toast("تم تسجيل الوجبة");
  } else if (f.id === "measure") {
    if (+d.muscle > +d.weight) {
      toast("كتلة العضلات يجب ألا تتجاوز الوزن");
      return;
    }
    state.weights.push({
      weight: +d.weight,
      fat: +d.fat,
      muscle: +d.muscle,
      date: today(),
    });
    toast("تم حفظ القياس");
  } else if (f.id === "coach") {
    Object.assign(state, { goal: d.goal, level: d.level, days: +d.days });
    save();
    location.hash = "training";
    toast("تم تحديث الجدول");
    return;
  }
  save();
  render();
});
document.addEventListener("click", async (e) => {
  let b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.filter) {
    filter = b.dataset.filter;
    render();
  } else if (b.dataset.book !== undefined) {
    const i = +b.dataset.book;
    state.bookings = state.bookings.includes(i)
      ? state.bookings.filter((x) => x !== i)
      : [...state.bookings, i];
    save();
    render();
    toast("تم تحديث الحجز التجريبي");
  } else if (b.dataset.action === "freeze") {
    state.frozen = !state.frozen;
    save();
    render();
  } else if (b.dataset.action === "water") {
    state.water = state.waterDate === today() ? state.water + 1 : 1;
    state.waterDate = today();
    save();
    render();
  } else if (b.dataset.action === "copytoken") {
    const input = $("#gate input");
    input.value = token();
    try {
      await navigator.clipboard.writeText(input.value);
      toast("تم نسخ الرمز وتعبئته");
    } catch {
      toast("تمت تعبئة رمز الاختبار");
    }
  }
});
render();
