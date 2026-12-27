const STORAGE_KEY = "qalban_khashian_v2";
const today = new Date();
const todayKey = today.toISOString().slice(0, 10);
const monthKey = todayKey.slice(0, 7);

const FARDS = [
  ["fajr", "الفجر"], ["dhuhr", "الظهر"], ["asr", "العصر"], ["maghrib", "المغرب"], ["isha", "العشاء"]
];
const SUNNAHS = [
  ["s_fajr", "سنة الفجر"], ["s_dhuhr_a", "قبل الظهر"], ["s_dhuhr_b", "بعد الظهر"],
  ["s_maghrib", "بعد المغرب"], ["s_isha", "بعد العشاء"], ["duha", "الضحى"], ["witr", "الوتر"]
];
const QUOTES = [
  ["أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", "الرعد · 28", "السكينة لا تُشترى بكثرة؛ تبدأ من لحظة صدق تعود فيها إلى الله."],
  ["فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", "الشرح · 5", "الضيق مؤقت، واللطف يمشي بمحاذاته حتى لو لم يظهر فوراً."],
  ["أحب الأعمال إلى الله أدومها وإن قل", "حديث شريف", "صفحتان بثبات خير من حماس عابر."],
  ["وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ", "البقرة · 143", "ما خفي من نية أو دعاء لم يغب عن علم الله."]
];
const AZKAR = {
  morning: [
    ["آية الكرسي: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...", 1],
    ["سورة الإخلاص (قُلْ هُوَ اللَّهُ أَحَدٌ).", 3],
    ["سورة الفلق (قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ).", 3],
    ["سورة الناس (قُلْ أَعُوذُ بِرَبِّ النَّاسِ).", 3],
    ["أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.", 1],
    ["اللهم بك أصبحنا، وبك أمسينا، وبك نحيا، وبك نموت، وإليك النشور.", 1],
    ["سيد الاستغفار: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك عليّ وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت.", 1],
    ["اللهم إني أصبحت أشهدك وأشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت وحدك لا شريك لك وأن محمداً عبدك ورسولك.", 4],
    ["اللهم ما أصبح بي من نعمة أو بأحد من خلقك فمنك وحدك لا شريك لك، فلك الحمد ولك الشكر.", 1],
    ["اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت.", 3],
    ["حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم.", 7],
    ["بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم.", 3],
    ["رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً.", 3],
    ["يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين.", 3],
    ["أصبحنا على فطرة الإسلام، وعلى كلمة الإخلاص، وعلى دين نبينا محمد صلى الله عليه وسلم.", 1],
    ["سبحان الله وبحمده، عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته.", 3],
    ["اللهم إني أسألك علماً نافعاً، ورزقاً طيباً، وعملاً متقبلاً.", 1],
    ["سبحان الله وبحمده.", 100],
    ["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.", 100],
    ["أستغفر الله وأتوب إليه.", 100]
  ],
  evening: [
    ["آية الكرسي: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...", 1],
    ["سورة الإخلاص (قُلْ هُوَ اللَّهُ أَحَدٌ).", 3],
    ["سورة الفلق (قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ).", 3],
    ["سورة الناس (قُلْ أَعُوذُ بِرَبِّ النَّاسِ).", 3],
    ["أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.", 1],
    ["اللهم بك أمسينا، وبك أصبحنا، وبك نحيا، وبك نموت، وإليك المصير.", 1],
    ["سيد الاستغفار: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك... فاغفر لي فإنه لا يغفر الذنوب إلا أنت.", 1],
    ["اللهم إني أمسيت أشهدك وأشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت وحدك لا شريك لك وأن محمداً عبدك ورسولك.", 4],
    ["اللهم ما أمسى بي من نعمة أو بأحد من خلقك فمنك وحدك لا شريك لك، فلك الحمد ولك الشكر.", 1],
    ["أعوذ بكلمات الله التامات من شر ما خلق.", 3],
    ["حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم.", 7],
    ["بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم.", 3],
    ["رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً.", 3],
    ["يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين.", 3],
    ["اللهم إني أعوذ بك من الهم والحزن، والعجز والكسل، والبخل والجبن، وضلع الدين وغلبة الرجال.", 3],
    ["سبحان الله وبحمده.", 100],
    ["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.", 10],
    ["اللهم صلّ وسلّم على نبينا محمد.", 10]
  ],
  sleep: [
    ["باسمك ربي وضعت جنبي، وبك أرفعه، فإن أمسكت نفسي فارحمها، وإن أرسلتها فاحفظها بما تحفظ به عبادك الصالحين.", 1],
    ["باسمك اللهم أموت وأحيا.", 1],
    ["اللهم قني عذابك يوم تبعث عبادك.", 3],
    ["اللهم أسلمت نفسي إليك، وفوضت أمري إليك، ووجهت وجهي إليك، وألجأت ظهري إليك.", 1],
    ["سبحان الله.", 33],
    ["الحمد لله.", 33],
    ["الله أكبر.", 34],
    ["قراءة آية الكرسي وسورة الإخلاص والمعوذتين والنفث في الكفين والمسح بهما على الجسد.", 3]
  ],
  wakeup: [
    ["الحمد لله الذي أحيانا بعدما أماتنا وإليه النشور.", 1],
    ["الحمد لله الذي عافاني في جسدي، وردّ عليّ روحي، وأذن لي بذكره.", 1],
    ["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر.", 1]
  ],
  afterPrayer: [
    ["أستغفر الله.", 3],
    ["اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام.", 1],
    ["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، اللهم لا مانع لما أعطيت، ولا معطي لما منعت.", 1],
    ["اللهم أعنّي على ذكرك، وشكرك، وحسن عبادتك.", 1],
    ["سبحان الله.", 33],
    ["الحمد لله.", 33],
    ["الله أكبر.", 33],
    ["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير (تمام المئة).", 1],
    ["آية الكرسي.", 1],
    ["سورة الإخلاص والمعوذتين (مرة بعد كل صلاة، وثلاثاً بعد الفجر والمغرب).", 1]
  ]
};
const BUILTIN_DUAS = [
  "اللهم اغفر له وارحمه وعافه واعف عنه وأكرم نزله ووسع مدخله واغسله بالماء والثلج والبرد ونقّه من الخطايا كما ينقّى الثوب الأبيض من الدنس.",
  "اللهم أبدله داراً خيراً من داره وأهلاً خيراً من أهله وزوجاً خيراً من زوجه وأدخله الجنة وأعذه من عذاب القبر ومن عذاب النار.",
  "اللهم اجعل قبره روضة من رياض الجنة ولا تجعلها حفرة من حفر النار.",
  "اللهم آنس وحشته وارحم غربته وآمن روعته واجعل قبره نوراً وضياءً.",
  "اللهم يمن كتابه ويسر حسابه وثقّل بالحسنات ميزانه وثبّت على الصراط أقدامه.",
  "اللهم أسكنه فسيح الجنان واجمعنا به في جنات النعيم برحمتك يا أرحم الراحمين.",
  "اللهم إن كان محسناً فزد في إحسانه وإن كان مسيئاً فتجاوز عن سيئاته.",
  "اللهم اجعل عمله الصالح شفيعاً له وارفعه في عليين مع النبيين والصديقين والشهداء.",
  "اللهم ارحم ضعفه وقلة حيلته واجبر كسر قلوبنا على فراقه بالصبر والرضا.",
  "اللهم اجعل دعاءنا له يصعد إليك فيُفرّج عنه ويُنوّر قبره ويُقرّ عينه برؤيتك."
];
const TITLES = {
  home: ["الرئيسية", "مساحة هادئة للثبات والقرب"],
  prayers: ["الصلوات والصيام", "فروضك، سننك، وصيام الإثنين والخميس"],
  azkar: ["الأذكار", "أذكار يومية بعدّاد هادئ"],
  special: ["دعاء لشخص خاص", "وفاءً وذكراً في صلاة العشاء"],
  tasbih: ["المسبحة", "هدف يومي مئة تسبيحة"],
  quran: ["ورد القرآن", "صفحتان وتدبّر كل يوم"],
  podcast: ["بودكاست ديني", "حلقة وفائدة من يوتيوب"],
  journal: ["دفتر المناجاة", "رسائل لا يقرؤها أحد سواك"]
};

const defaultState = {
  theme: "dark",
  prayers: {},
  fasting: [],
  person: "",
  customDuas: [],
  zikrList: ["سبحان الله", "الحمد لله", "الله أكبر", "أستغفر الله", "لا إله إلا الله", "اللهم صل على محمد"],
  selectedZikr: "سبحان الله",
  tasbihCount: 0,
  quranPage: 1,
  quranDone: [],
  quranNotes: [],
  podcastDone: [],
  podcastLinks: [],
  podcastBenefits: [],
  journal: [],
  azkarProgress: {}
};

let state = { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
let currentAzkar = "morning";

const save = () => { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); renderMeter(); };
const todayPrayers = () => (state.prayers[todayKey] ||= {});

function renderAll() {
  document.documentElement.dataset.theme = state.theme;
  document.getElementById("themeBtn").textContent = state.theme === "dark" ? "تبديل إلى الفاتح" : "تبديل إلى الداكن";
  document.getElementById("hijriOrDate").textContent = today.toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" });

  const q = QUOTES[Math.floor(today.getTime() / 864e5) % QUOTES.length];
  document.getElementById("dailyQuote").textContent = q[0];
  document.getElementById("dailySource").textContent = q[1];
  document.getElementById("dailyMeaning").textContent = q[2];

  renderBanners();
  renderTiles("fardTiles", FARDS);
  renderTiles("sunnahTiles", SUNNAHS);
  renderFasting();
  renderAzkar();
  renderSpecial();
  renderTasbih();
  renderQuran();
  renderPodcast();
  renderJournal();
  renderMeter();
}

function renderBanners() {
  const banners = document.getElementById("banners");
  const list = document.getElementById("homeReminders");
  const msgs = [];
  const dow = today.getDay();
  if (dow === 0 || dow === 3) msgs.push(`تذكير: غداً صيام ${dow === 0 ? "الإثنين" : "الخميس"}.`);
  if (todayPrayers().isha || today.getHours() >= 19) {
    msgs.push(`صلاة العشاء: لا تنسي الدعاء ${state.person ? "لـ " + state.person : "للشخص الخاص"}.`);
  }
  banners.innerHTML = msgs.map(m => `<div class="banner">${m}</div>`).join("");
  list.innerHTML = (msgs.length ? msgs : ["لا توجد تنبيهات عاجلة الآن؛ خذي نفساً وابدئي بوردك."]).map(m => `<li>${m}</li>`).join("");
}

function renderTiles(elId, items) {
  const p = todayPrayers();
  const el = document.getElementById(elId);
  el.innerHTML = items.map(([id, label]) => `
    <button class="tile ${p[id] ? "done" : ""}" data-pid="${id}" type="button">
      <span>${label}</span><span class="dot"></span>
    </button>
  `).join("");
  el.querySelectorAll(".tile").forEach(btn => btn.onclick = () => {
    const id = btn.dataset.pid;
    p[id] = !p[id];
    if (id === "isha" && p[id] && Notification.permission === "granted") {
      new Notification("قلباً خاشعاً", { body: `تذكير بالدعاء ${state.person ? "لـ " + state.person : "للشخص الخاص"} في العشاء.` });
    }
    save(); renderAll();
  });
}

function renderFasting() {
  const count = state.fasting.filter(d => d.startsWith(monthKey)).length;
  document.getElementById("fastingMonthBadge").textContent = `${count} أيام هذا الشهر`;
  document.getElementById("fastingChips").innerHTML = state.fasting.slice(-8).reverse().map(d => `<span class="chip">${d}</span>`).join("");
}

function getTodayAzkarMap() {
  state.azkarProgress ||= {};
  state.azkarProgress[todayKey] ||= {};
  state.azkarProgress[todayKey][currentAzkar] ||= {};
  return state.azkarProgress[todayKey][currentAzkar];
}

function renderAzkar() {
  const savedMap = getTodayAzkarMap();
  const items = AZKAR[currentAzkar];

  document.getElementById("azkarList").innerHTML = items.map(([text, target], idx) => {
    const rem = savedMap[idx] !== undefined ? savedMap[idx] : target;
    const isDone = rem === 0;
    return `
      <div class="entry">
        <p>${text}</p>
        <button class="counter-btn ${isDone ? "done" : ""}" type="button" data-idx="${idx}">${rem}</button>
      </div>
    `;
  }).join("");

  document.querySelectorAll("#azkarList .counter-btn").forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.idx);
      const current = savedMap[idx] !== undefined ? savedMap[idx] : items[idx][1];
      if (current > 0) {
        savedMap[idx] = current - 1;
        save();
        renderAzkar();
      }
    };
  });
}

function renderSpecial() {
  document.getElementById("personInput").value = state.person;
  document.getElementById("builtinDuas").innerHTML = BUILTIN_DUAS.map(d => `<div class="entry"><p>${d}</p></div>`).join("");
  renderEntries("customDuas", state.customDuas.map(t => ({ text: t })), i => { state.customDuas.splice(i, 1); save(); renderSpecial(); });
}

function renderTasbih() {
  const sel = document.getElementById("tasbihSelect");
  sel.innerHTML = state.zikrList.map(z => `<option ${z === state.selectedZikr ? "selected" : ""}>${z}</option>`).join("");
  document.getElementById("tasbihCount").textContent = state.tasbihCount;
  document.getElementById("tasbihPhrase").textContent = state.selectedZikr;
}

function renderQuran() {
  document.getElementById("quranPage").value = state.quranPage;
  document.getElementById("quranBadge").textContent = state.quranDone.includes(todayKey) ? "أُنجز اليوم" : "بانتظار الورد";
  renderEntries("quranNotesList", state.quranNotes);
}

function renderPodcast() {
  document.getElementById("podcastDone").checked = state.podcastDone.includes(todayKey);
  document.getElementById("podLinks").innerHTML = state.podcastLinks.map((l, i) => `
    <div class="entry"><a href="${l.url}" target="_blank" rel="noopener">${l.title}</a><button class="icon-del" data-i="${i}">حذف</button></div>
  `).join("");
  document.querySelectorAll("#podLinks .icon-del").forEach(b => b.onclick = () => { state.podcastLinks.splice(b.dataset.i, 1); save(); renderPodcast(); });
  renderEntries("podBenefits", state.podcastBenefits);
}

function renderJournal() { renderEntries("journalEntries", state.journal); }

function renderEntries(id, arr, onDel) {
  const el = document.getElementById(id);
  el.innerHTML = arr.slice().reverse().map((item, revIdx) => {
    const idx = arr.length - 1 - revIdx;
    return `<div class="entry"><div><p>${item.text}</p>${item.date ? `<small>${item.date}</small>` : ""}</div>${onDel ? `<button class="icon-del" data-i="${idx}">حذف</button>` : ""}</div>`;
  }).join("");
  if (onDel) el.querySelectorAll(".icon-del").forEach(b => b.onclick = () => onDel(Number(b.dataset.i)));
}

function renderMeter() {
  const p = todayPrayers();
  const fardDone = FARDS.filter(([id]) => p[id]).length;
  const total = FARDS.length + SUNNAHS.length + 2;
  const done = fardDone + SUNNAHS.filter(([id]) => p[id]).length
    + (state.quranDone.includes(todayKey) ? 1 : 0)
    + (state.podcastDone.includes(todayKey) ? 1 : 0);
  const pct = Math.round((done / total) * 100);

  document.getElementById("ringLabel").textContent = `${pct}%`;
  document.getElementById("ringFill").style.strokeDashoffset = 113.1 * (1 - pct / 100);
  document.getElementById("meterFill").style.width = `${pct}%`;
  document.getElementById("prayerRatio").textContent = `${fardDone} / 5 فروض`;
  document.getElementById("meterCaption").textContent = `${done} من ${total} عناصر مكتملة اليوم.`;
}

// الأحداث
document.querySelectorAll(".nav-item").forEach(btn => btn.onclick = () => {
  document.querySelectorAll(".nav-item, .panel").forEach(n => n.classList.remove("active"));
  btn.classList.add("active");
  const tab = btn.dataset.tab;
  document.getElementById(`tab-${tab}`).classList.add("active");
  [document.getElementById("pageTitle").textContent, document.getElementById("pageSubtitle").textContent] = TITLES[tab];
});

document.getElementById("themeBtn").onclick = () => { state.theme = state.theme === "dark" ? "light" : "dark"; save(); renderAll(); };
document.getElementById("logFastBtn").onclick = () => { if (!state.fasting.includes(todayKey)) { state.fasting.push(todayKey); save(); renderFasting(); } };

document.querySelectorAll("#azkarTabs .seg").forEach(b => b.onclick = () => {
  document.querySelectorAll("#azkarTabs .seg").forEach(x => x.classList.remove("active"));
  b.classList.add("active"); currentAzkar = b.dataset.azkar; renderAzkar();
});

document.getElementById("savePersonBtn").onclick = () => { state.person = document.getElementById("personInput").value.trim(); save(); renderBanners(); };
document.getElementById("notifBtn").onclick = async () => {
  if (!("Notification" in window)) return;
  const perm = await Notification.requestPermission();
  document.getElementById("notifStatus").textContent = perm === "granted" ? "مفعّل" : "غير مفعّل";
};
document.getElementById("addDuaBtn").onclick = () => {
  const v = document.getElementById("customDuaInput").value.trim();
  if (!v) return; state.customDuas.push(v); document.getElementById("customDuaInput").value = ""; save(); renderSpecial();
};

document.getElementById("tasbihOrb").onclick = () => {
  state.tasbihCount = state.tasbihCount >= 100 ? 1 : state.tasbihCount + 1;
  if (document.getElementById("vibOpt").checked && navigator.vibrate) navigator.vibrate(20);
  if (document.getElementById("soundOpt").checked) {
    const ctx = new (AudioContext || webkitAudioContext)();
    const osc = ctx.createOscillator(); const g = ctx.createGain();
    osc.frequency.value = 540; g.gain.value = 0.04; osc.connect(g); g.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.03);
  }
  save(); renderTasbih();
};
document.getElementById("tasbihSelect").onchange = e => { state.selectedZikr = e.target.value; state.tasbihCount = 0; save(); renderTasbih(); };
document.getElementById("resetTasbihBtn").onclick = () => { state.tasbihCount = 0; save(); renderTasbih(); };
document.getElementById("addZikrBtn").onclick = () => {
  const v = document.getElementById("newZikrInput").value.trim();
  if (!v) return; state.zikrList.push(v); state.selectedZikr = v; state.tasbihCount = 0; document.getElementById("newZikrInput").value = ""; save(); renderTasbih();
};

document.getElementById("completeWirdBtn").onclick = () => {
  state.quranPage = Math.min(604, (Number(document.getElementById("quranPage").value) || 1) + 2);
  if (!state.quranDone.includes(todayKey)) state.quranDone.push(todayKey);
  save(); renderQuran();
};
document.getElementById("saveQuranNoteBtn").onclick = () => {
  const v = document.getElementById("quranNote").value.trim();
  if (!v) return; state.quranNotes.push({ date: todayKey, text: v }); document.getElementById("quranNote").value = ""; save(); renderQuran();
};

document.getElementById("podcastDone").onchange = e => {
  state.podcastDone = e.target.checked ? [...new Set([...state.podcastDone, todayKey])] : state.podcastDone.filter(d => d !== todayKey);
  save();
};
document.getElementById("addPodBtn").onclick = () => {
  const title = document.getElementById("podTitle").value.trim(), url = document.getElementById("podUrl").value.trim();
  if (!title || !url) return; state.podcastLinks.push({ title, url }); document.getElementById("podTitle").value = document.getElementById("podUrl").value = ""; save(); renderPodcast();
};
document.getElementById("savePodBenefitBtn").onclick = () => {
  const v = document.getElementById("podBenefit").value.trim();
  if (!v) return; state.podcastBenefits.push({ date: todayKey, text: v }); document.getElementById("podBenefit").value = ""; save(); renderPodcast();
};

document.getElementById("saveJournalBtn").onclick = () => {
  const v = document.getElementById("journalInput").value.trim();
  if (!v) return; state.journal.push({ date: todayKey, text: v }); document.getElementById("journalInput").value = ""; save(); renderJournal();
};

document.getElementById("exportBtn").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
  a.download = `qalban-khashian-${todayKey}.json`; a.click();
};
document.getElementById("importInput").onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => { state = { ...defaultState, ...JSON.parse(r.result) }; save(); renderAll(); };
  r.readAsText(f);
};
const PRAYER_NAMES_AR = {
  Fajr: "الفجر",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء"
};

let prayerTimerInterval = null;

async function initPrayerTimer() {
  try {
    const res = await fetch(
      "https://api.aladhan.com/v1/timingsByCity?city=Deir+al-Balah&country=Palestine&method=5"
    );
    const data = await res.json();
    const timings = data.data.timings;
    startCountdown(timings);
  } catch {
    document.getElementById("nextPrayerName").textContent = "تعذر جلب المواقيت";
  }
}

function startCountdown(timings) {
  const order = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

  const update = () => {
    const now = new Date();
    let nextName = "";
    let target = null;

    for (const key of order) {
      const [h, m] = timings[key].split(":").map(Number);
      const t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
      if (t > now) {
        nextName = key;
        target = t;
        break;
      }
    }

    // إذا انتهت صلوات اليوم، فالصلاة القادمة هي فجر الغد
    if (!target) {
      nextName = "Fajr";
      const [h, m] = timings.Fajr.split(":").map(Number);
      target = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, h, m, 0);
    }

    const diff = Math.max(0, Math.floor((target - now) / 1000));
    const hrs = String(Math.floor(diff / 3600)).padStart(2, "0");
    const mins = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const secs = String(diff % 60).padStart(2, "0");

    document.getElementById("nextPrayerName").textContent = PRAYER_NAMES_AR[nextName];
    document.getElementById("nextPrayerTime").textContent = timings[nextName];
    document.getElementById("prayerCountdown").textContent = `${hrs}:${mins}:${secs}`;
  };

  if (prayerTimerInterval) clearInterval(prayerTimerInterval);
  update();
  prayerTimerInterval = setInterval(update, 1000);
}
document.getElementById("resetAzkarBtn").onclick = () => {
  state.azkarProgress ||= {};
  state.azkarProgress[todayKey] ||= {};
  state.azkarProgress[todayKey][currentAzkar] = {};
  save();
  renderAzkar();
};
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
initPrayerTimer();
renderAll();