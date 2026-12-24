const ACADEMY_SECTIONS = [
{ id: "quran", title: "القرءان الكريم", tag: "اختبارات", desc: "اختبارات الأحزاب والسور (البقرة، آل عمران وغيرها)." },
{ id: "asbab-elnzol", title: "أسباب النزول", tag: "تفسير", desc: "موسوعة أسباب النزول مع الشرح والفيديوهات." },
{ id: "prophets", title: "قصص الأنبياء", tag: "قصص", desc: "سير وقصص الأنبياء عليهم السلام مقسمة إلى فصول." },
{ id: "sahaba", title: "قصص الصحابة", tag: "قصص", desc: "مواقف وسير الصحابة رضوان الله عليهم." },
{ id: "animals", title: "قصص الحيوان", tag: "قصص", desc: "قصص القرآن المرتبطة بالحيوان والعبر منها." },
{ id: "tajweed", title: "أحكام التجويد", tag: "علوم", desc: "دروس وتطبيقات أحكام التلاوة." },
{ id: "aqeedah", title: "العقيدة", tag: "علوم", desc: "أصول الإيمان والمسائل العقدية." },
{ id: "fiqh", title: "الفقه", tag: "علوم", desc: "أحكام العبادات والمعاملات." },
{ id: "hadith", title: "الحديث الشريف", tag: "علوم", desc: "شروح وأحاديث مختارة." }
];

const STORIES_INDEX = [
{
key: "prophets/yusuf",
category: "prophets",
title: "قصة سيدنا يوسف عليه السلام",
versesLabel: "الآيات (4–100)",
tag: "قصص الأنبياء",
summary: "من الرؤيا والابتلاء في البئر والسجن إلى التمكين في مصر والعفو واجتماع الشمل."
},
{
key: "prophets/musa",
category: "prophets",
title: "قصة سيدنا موسى عليه السلام",
versesLabel: "الآيات المختارة",
tag: "قصص الأنبياء",
summary: "من التوكل في اليم والرسالة إلى المواجهة والنجاة."
},
{
key: "animals/baqarah",
category: "animals",
title: "قصة بقرة بني إسرائيل",
versesLabel: "الآيات (67–73)",
tag: "قصص الحيوان",
summary: "الجريمة والغموض، والتشدد في السؤال، والعبرة من الامتثال."
}
];

const QURAN_EXAMS_INDEX_AL_IMRAN = [
{
id: "hizb6",
surah: "al-imran",
path: "exams/quraan/al-imran/hizb6.json",
title: "اختبار الحزب السادس",
tag: "سورة آل عمران",
desc: "اختبار تفاعلي لأسئلة الحزب السادس."
},
{
id: "hizb7",
surah: "al-imran",
path: "exams/quraan/al-imran/hizb7.json",
title: "اختبار الحزب السابع",
tag: "سورة آل عمران",
desc: "اختبار تفاعلي لأسئلة الحزب السابع."
},

];

const QURAN_EXAMS_INDEX_FOSELAT = [

{
id: "hizb48",
surah: "foselat",
path: "exams/quraan/foselat/hizb48-model1.json",
title: "اختبار الحزب الثامن والاربعون نموذج 1",
tag: "سورة فصلت",
desc: "اختبار تفاعلي لأسئلة الحزب الثامن والاربعون ."
},

{
id: "hizb48",
surah: "foselat",
path: "exams/quraan/foselat/hizb48-model2.json",
title: "اختبار الحزب الثامن والاربعون نموذج 2",
tag: "سورة فصلت",
desc: "اختبار تفاعلي لأسئلة الحزب الثامن والاربعون ."
},

{
id: "hizb48",
surah: "foselat",
path: "exams/quraan/foselat/hizb48-model3.json",
title: " اختبار الحزب الثامن والاربعون نموذج 3",
tag: "سورة فصلت",
desc: "اختبار تفاعلي لأسئلة الحزب الثامن والاربعون ."
}
];

const QURAN_SURAHS_INDEX = [
{
id: "baqarah",
title: "سورة البقرة",
tag: "سورة قرآنية",
desc: "اختبارات الأحزاب والاختبار الشامل لسورة البقرة.",
dataPath: "baqarah-data.json",
exams: [
    {
    id: "baqarah-comprehensive",
    surah: "baqarah",
    path: "exams/quraan/baqarah/comprehensive.json",
    title: "الاختبار الشامل لسورة البقرة",
    tag: "شامل",
    desc: "اختبار شامل على سورة البقرة كاملة."
    }
]
},
{
id: "al-imran",
title: "سورة آل عمران",
tag: "اختبارات الأحزاب",
desc: "اختبارات الحزب السادس، الحزب السابع، والاختبار الشامل.",
exams: [
    ...QURAN_EXAMS_INDEX_AL_IMRAN,
    {
    id: "al-imran-comprehensive",
    surah: "al-imran",
    path: "exams/quraan/al-imran/comprehensive.json",
    title: "الاختبار الشامل لسورة آل عمران",
    tag: "شامل",
    desc: "اختبار شامل على سورة آل عمران."
    }
]
},

{
id: "foselat",
title: "سورة فصلت",
tag: "اختبارات الأحزاب",
desc: "اختبارات الأحزاب، والاختبار الشامل.",
exams: [
    ...QURAN_EXAMS_INDEX_FOSELAT,
    // {
    // id: "foselat-comprehensive",
    // surah: "foselat",
    // path: "exams/quraan/foselat/comprehensive.json",
    // title:"الاختبار الشامل لسورة فصلت",
    // tag: "شامل",
    // desc: "اختبار شامل على سورة فصلت."
    // }
]
},
];

const ASBAB_ELNZOL_INDEX = [
{
id: "baqarah",
surahTitle: "سورة البقرة",
tag: "سورة قرآنية",
desc: "أسباب نزول آيات مختارة من سورة البقرة.",
path: "asbab-elnzol/baqarah/items.json",
items: []
},
{
id: "al-imran",
surahTitle: "سورة آل عمران",
tag: "سورة قرآنية",
desc: "أسباب نزول آيات مختارة من سورة آل عمران.",
path: "asbab-elnzol/al-imran/items.json",
items: []
}
];

const SAHABA_INDEX = [
{
id: "abu-bakr",
name: "أبو بكر الصديق رضي الله عنه",
tag: "العشرة المبشرون",
desc: "سيرته ومواقفه مع النبي ﷺ.",
path: "sahaba/abu-bakr/story.json",
data: null
},
{
id: "umar-ibn-al-khattab",
name: "عمر بن الخطاب رضي الله عنه",
tag: "الفاروق",
desc: "عدله وفتوحاته وتأسيسه للدواوين.",
path: "sahaba/umar-ibn-al-alkhattab/story.json",
data: null
}, 
{
id: "hamza-ibn-abd-al-muttalib",
name: "حمزة بن عبد المطلب رضي الله عنه",
tag: "عم النبي ﷺ",
desc: "عمّ النبي ﷺ وأخوه من الرضاعة، وأسد الله وأسد رسوله، وسيد الشهداء يوم أُحد",
path: "sahaba/hamza-ibn-abd-al-muttalib/story.json",
data: null
}, 
{
id: "suhaib-elromy",
name: "صهيب بن سنان الرومي رضي الله عنه",
tag: "الصحابة",
desc: "الصحابي الجليل الذي افتدى دينه بماله فبشّره النبي ﷺ بربح البيع.",
path: "sahaba/suhaib-elromy/story.json",
data: null
},
{
id: "julaybib",
name: "جُليبيب رضي الله عنه",
tag: "الصحابة",
desc: "الصحابي الذي زوّجه النبي ﷺ بنفسه، واستشهد مقبلاً غير مدبر",
path: "sahaba/julbaib/story.json",
data: null
},
{
id: "al-bara-ibn-malik",
name: "البراء بن مالك الأنصاري رضي الله عنه",
tag: "الصحابة",
desc: "الفارس المغوار الذي أقسم على الله فأبرّ قسمه، وفاتح باب حديقة الموت يوم اليمامة.",
path: "sahaba/albaraa-ibn-malek/story.json",
data: null
},
{
id: "salim-mawla-abi-hudhayfa",
name: "سالم مولى أبي حذيفة رضي الله عنه",
tag: "الصحابة",
desc: "أحد الأربعة الذين أمر النبي ﷺ بأخذ القرآن عنهم، وحامل راية المهاجرين يوم اليمامة",
path: "sahaba/salem/story.json",
data: null
},
{
id: "al-tufayl-ibn-amr",
name: "الطفيل بن عمرو الدوسي رضي الله عنه",
tag: "الصحابة",
desc: "سيد قبيلة دوس، وصاحب النور المضيء في الدعوة، وداعية الإسلام الأول في قومه.",
path: "sahaba/al-tofail/story.json",
data: null
},
{
id: "aabdullah-ibn-salam",
name: "عبد الله بن سلام رضي الله عنه",
tag: "الصحابة",
desc: "حَبْر اليهود الذي أسلم حين رأى وجه النبي ﷺ، وشهد له رسول الله ﷺ بالجنة وهو يمشي على الأرض",
path: "sahaba/adullah-ibn-salam/story.json",
data: null
},
{
id: "amuadh-ibn-jabal",
name: "معاذ بن جبل الأنصاري رضي الله عنه",
tag: "الصحابة",
desc: "أعلم الأمة بالحلال والحرام، ومبعوث النبي ﷺ وداعيته إلى اليمن، وصاحب البشارة النبوية بالمحبة",
path: "sahaba/moaaz-ibn-gabal/story.json",
data: null
},
{
id: "aukkasha-ibn-mihsan",
name: "عُكّاشة بن مِحْصن الأسدي رضي الله عنه",
tag: "الصحابة",
desc: " الفارس البدري الذي بشّره النبي ﷺ بدخول الجنة بغير حساب ولا عذاب",
path: "sahaba/ukkasha-ibn-mihsan/story.json",
data: null
},
{
id: "kab-ibn-malik",
name: "كعب بن مالك الأنصاري رضي الله عنه",
tag: "الصحابة",
desc: "شاعر الرسول ﷺ وأحد الثلاثة الذين خُلّفوا",
path: "sahaba/kab-ibn-malik/story.json",
data: null
},
{
id: "khubayb-ibn-adi",
name: "خُبيب بن عدي الأنصاري رضي الله عنه",
tag: "الصحابة",
desc: " أسير مكة الذي رزقه الله فاكهة الجنة في أسره",
path: "sahaba/khubayb-ibn-adi/story.json",
data: null
},
{
id: "abu-lubabah-al-ansari",
name: "أبو لُبابة الأنصاري رضي الله عنه",
tag: "الصحابة",
desc: " الصحابي الذي ربط نفسه بسارية المسجد النبوي توبةً وندماً",
path: "sahaba/abu-lubabah-al-ansari/story.json",
data: null
},
{
id: "thabit-ibn-qays",
name: "ثابت بن قيس بن شماس الأنصاري رضي الله عنه",
tag: "الصحابة",
desc: " خطيب رسول الله ﷺ وخطيب الأنصار",
path: "sahaba/thabit-ibn-qays/story.json",
data: null
},
{
id: "abu-dujanah-al-ansari",
name: "أبو دُجانة الأنصاري رضي الله عنه",
tag: "الصحابة",
desc: "فارس العصابة الحمراء، الذي أخذ سيف رسول الله ﷺ",
path: "sahaba/abu-dujanah-al-ansari/story.json",
data: null
},
{
id: "al-numan-ibn-muqarrin",
name: "النُّعمان بن مُقَرِّن المُزَني رضي الله عنه",
tag: "الصحابة",
desc: " قائد معركة نهاوند (فتح الفتوح)",
path: "sahaba/al-numan-ibn-muqarrin/story.json",
data: null
},

{
id: "sad-ibn-al-rabi",
name: "سَعْد بن الرَّبِيع الأنصاري رضي الله عنه",
tag: "الصحابة",
desc: "نقيب الأنصار وصاحب الإيثار الخالد مع عبد الرحمن بن عوف",
path: "sahaba/sad-ibn-al-rabi/story.json",
data: null
},
];

const ASSET_VERSION = "v5";
const BEST_SCORE_PREFIX = "amal_best_score_";

const state = {
currentView: "surahsView",
currentSectionId: null,
currentQuranSurahId: null,
currentAsbabSurahId: null,
currentAsbabItemId: null,
currentSahabiId: null,
currentExam: null,
userAnswers: {},
submitted: false,
errorsOnly: false,
lastScoreText: "",
navigationStack: []
};
window.ACADEMY_STORIES = window.ACADEMY_STORIES || {};

let isHandlingPopState = false;

function normalizeArabic(text = "") {
return String(text)
.toLowerCase()
.replace(/[ًٌٍَُِّْـ]/g, "")
.replace(/[أإآ]/g, "ا")
.replace(/ى/g, "ي")
.replace(/ة/g, "ه")
.trim();
}

function buildSearchIndex() {
const results = [];

ACADEMY_SECTIONS.forEach((sec) => {
results.push({
    type: "قسم",
    title: sec.title,
    desc: sec.desc,
    sectionId: sec.id,
    action: () => openSection(sec.id)
});
});

SAHABA_INDEX.forEach((s) => {
results.push({
    type: "صحابي",
    title: s.name,
    desc: s.desc || "",
    sectionId: "sahaba",
    action: () => openSahabiStory(s.id)
});
});

STORIES_INDEX.forEach((st) => {
results.push({
    type: st.tag || "قصة",
    title: st.title,
    desc: st.summary || "",
    sectionId: st.category,
    action: () => openStoryBook(st.key)
});
});

QURAN_SURAHS_INDEX.forEach((surah) => {
results.push({
    type: "سورة",
    title: surah.title,
    desc: surah.desc || "",
    sectionId: "quran",
    action: () => openQuranSurah(surah.id)
});

(surah.exams || []).forEach((ex) => {
    results.push({
    type: "اختبار",
    title: ex.title,
    desc: `${surah.title} — ${ex.desc || ""}`,
    sectionId: "quran",
    action: () => startExamFromPath(ex.id, ex.path)
    });
});
});

ASBAB_ELNZOL_INDEX.forEach((surah) => {
results.push({
    type: "أسباب النزول",
    title: surah.surahTitle,
    desc: surah.desc || "",
    sectionId: "asbab-elnzol",
    action: () => openAsbabSurah(surah.id)
});

(surah.items || []).forEach((item) => {
    results.push({
    type: "آية",
    title: item.ayahTitle,
    desc: item.reason || surah.surahTitle,
    sectionId: "asbab-elnzol",
    action: () => openAsbabItem(surah.id, item.id)
    });
});
});

return results;
}

let SEARCH_INDEX = buildSearchIndex();

function appendAsbabItemsToSearchIndex(surah, items) {
if (!surah || !Array.isArray(items) || !items.length) return;
const existingKeys = new Set(
SEARCH_INDEX.filter((x) => x.type === "آية").map((x) => `${x.surahId}::${x.itemId}`)
);

items.forEach((item) => {
const key = `${surah.id}::${item.id}`;
if (existingKeys.has(key)) return;
existingKeys.add(key);
SEARCH_INDEX.push({
    type: "آية",
    surahId: surah.id,
    itemId: item.id,
    title: item.ayahTitle,
    desc: item.reason || surah.surahTitle,
    sectionId: "asbab-elnzol",
    action: () => openAsbabItem(surah.id, item.id)
});
});
}

async function preloadAsbabForSearch() {
if (window.location.protocol === "file:") return;
await Promise.allSettled(
ASBAB_ELNZOL_INDEX.map(async (surah) => {
    const items = await loadAsbabSurahItems(surah);
    appendAsbabItemsToSearchIndex(surah, items);
})
);
}

function handleGlobalSearch(query) {
const box = document.getElementById("globalSearchResults");
const q = normalizeArabic(query);
if (!box) return;

if (!q) {
box.hidden = true;
box.innerHTML = "";
return;
}

const matches = SEARCH_INDEX.filter((item) =>
normalizeArabic(`${item.title} ${item.desc} ${item.type}`).includes(q)
).slice(0, 12);

if (!matches.length) {
box.innerHTML = `<div class="search-empty">لا توجد نتائج مطابقة.</div>`;
box.hidden = false;
return;
}

box.innerHTML = matches
.map(
    (item, idx) => `
    <button type="button" class="search-result-item" data-idx="${idx}">
    <span class="card-tag">${item.type}</span>
    <strong>${item.title}</strong>
    <small>${item.desc}</small>
    </button>
`
)
.join("");

box.querySelectorAll(".search-result-item").forEach((btn) => {
btn.addEventListener("click", () => {
    const chosen = matches[Number(btn.dataset.idx)];
    box.hidden = true;
    const input = document.getElementById("globalSearchInput");
    if (input) input.value = "";
    if (chosen && typeof chosen.action === "function") chosen.action();
});
});

box.hidden = false;
}

function handleSectionSearch(query) {
const q = normalizeArabic(query);
const container = document.getElementById("surahCategoriesContainer");
if (!container) return;

const cards = container.querySelectorAll(".models-grid > .model-card, .model-card");
cards.forEach((card) => {
const text = normalizeArabic(card.textContent || "");
card.style.display = !q || text.includes(q) ? "" : "none";
});
}

function handleSectionSearch(query) {
const q = normalizeArabic(query);
const container = document.getElementById("surahCategoriesContainer");
if (!container) return;

const cards = container.querySelectorAll(".models-grid > .model-card, .model-card");
cards.forEach((card) => {
const text = normalizeArabic(card.textContent || "");
card.style.display = !q || text.includes(q) ? "" : "none";
});
}

function resetSectionSearch() {
const input = document.getElementById("sectionSearchInput");
if (input) input.value = "";
handleSectionSearch("");
}

function applySectionSearch() {
const input = document.getElementById("sectionSearchInput");
handleSectionSearch(input ? input.value : "");
}

document.addEventListener("click", (e) => {
const wrap = document.getElementById("globalSearchWrap");
const box = document.getElementById("globalSearchResults");
if (wrap && box && !wrap.contains(e.target)) {
box.hidden = true;
}
});

function getNavSnapshot() {
return {
view: state.currentView || null,
sectionId: state.currentSectionId || null,
quranSurahId: state.currentQuranSurahId || null,
asbabSurahId: state.currentAsbabSurahId || null,
asbabItemId: state.currentAsbabItemId || null,
sahabiId: state.currentSahabiId || null,
examId: state.currentExam ? (state.currentExam.id || state.currentExam.title || true) : null
};
}

function isSameNav(a, b) {
if (!a || !b) return false;
return (
a.view === b.view &&
a.sectionId === b.sectionId &&
a.quranSurahId === b.quranSurahId &&
a.asbabSurahId === b.asbabSurahId &&
a.asbabItemId === b.asbabItemId &&
a.sahabiId === b.sahabiId &&
a.examId === b.examId
);
}

function syncHistoryState(mode = "push") {
if (isHandlingPopState || !window.history || window.location.protocol === "file:") return;
const snap = getNavSnapshot();
if (mode === "push" && isSameNav(window.history.state, snap)) return;

try {
if (mode === "replace") {
    window.history.replaceState(snap, "");
} else {
    window.history.pushState(snap, "");
}
} catch (_) {}
}

function showView(viewId, pushHistory = true) {
const activeView = document.querySelector(".view-section.active");
state.currentView = viewId;

if (pushHistory && activeView && activeView.id !== viewId) {
const last = state.navigationStack[state.navigationStack.length - 1];
if (last !== activeView.id && activeView.id !== "examView") {
    state.navigationStack.push(activeView.id);
}
}

document.querySelectorAll(".view-section").forEach((sec) => {
sec.classList.toggle("active", sec.id === viewId);
});

const headerActions = document.getElementById("headerActions");
if (headerActions) {
headerActions.style.display = viewId === "surahsView" ? "none" : "flex";
}

const sectionSearchWrap = document.getElementById("sectionSearchWrap");
const sectionSearchInput = document.getElementById("sectionSearchInput");
if (sectionSearchWrap) {
const showSectionSearch =
    viewId === "surahExamsView" &&
    !state.currentAsbabItemId &&
    !state.currentSahabiId;
sectionSearchWrap.style.display = showSectionSearch ? "block" : "none";
if (!showSectionSearch) {
    resetSectionSearch();
}
}

const globalResults = document.getElementById("globalSearchResults");
if (globalResults) globalResults.hidden = true;

window.scrollTo({ top: 0, behavior: "smooth" });

if (pushHistory) {
syncHistoryState("push");
}
}

window.addEventListener("popstate", (event) => {
const nav = event.state;
isHandlingPopState = true;

try {
if (nav && nav.view) {
    state.currentSectionId = nav.sectionId || null;
    state.currentQuranSurahId = nav.quranSurahId || null;
    state.currentAsbabSurahId = nav.asbabSurahId || null;
    state.currentAsbabItemId = nav.asbabItemId || null;
    state.currentSahabiId = nav.sahabiId || null;

    if (nav.sectionId === "sahaba" && nav.sahabiId && typeof openSahabiStory === "function") {
    openSahabiStory(nav.sahabiId);
    return;
    }
    if (nav.sectionId === "sahaba" && typeof renderSahabaListView === "function") {
    renderSahabaListView();
    return;
    }
    if (nav.sectionId === "asbab-elnzol" && nav.asbabSurahId && nav.asbabItemId) {
    openAsbabItem(nav.asbabSurahId, nav.asbabItemId);
    return;
    }
    if (nav.sectionId === "asbab-elnzol" && nav.asbabSurahId) {
    openAsbabSurah(nav.asbabSurahId);
    return;
    }
    if (nav.sectionId === "asbab-elnzol") {
    renderAsbabSurahsView();
    return;
    }
    if (nav.view === "surahsView") {
    state.currentSectionId = null;
    showView("surahsView", false);
    return;
    }
    showView(nav.view, false);
    return;
}

if (state.currentSectionId === "sahaba" && state.currentSahabiId) {
    state.currentSahabiId = null;
    renderSahabaListView();
    return;
}

if (typeof handleHeaderBack === "function" && state.currentView !== "surahsView") {
    handleHeaderBack();
    return;
}

showView("surahsView", false);
} finally {
setTimeout(() => {
    isHandlingPopState = false;
}, 60);
}
});

function handleHeaderBack() {
const activeView = document.querySelector(".view-section.active");
const currentId = activeView ? activeView.id : "";

if (
state.currentSectionId === "asbab-elnzol" &&
state.currentAsbabSurahId &&
state.currentAsbabItemId
) {
const surahId = state.currentAsbabSurahId;
state.currentAsbabItemId = null;
openAsbabSurah(surahId);
return;
}

if (state.currentSectionId === "asbab-elnzol" && state.currentAsbabSurahId) {
state.currentAsbabSurahId = null;
state.currentAsbabItemId = null;
renderAsbabSurahsView();
return;
}

if (state.currentSectionId === "sahaba" && state.currentSahabiId) {
state.currentSahabiId = null;
renderSahabaListView();
return;
}

if (currentId === "examView") {
backToSelectedSurah();
return;
}

if (currentId === "surahExamsView" && state.currentSectionId === "quran" && state.currentQuranSurahId) {
state.currentQuranSurahId = null;
state.navigationStack = ["surahsView"];
openSection("quran");
return;
}

if (currentId === "surahExamsView") {
state.currentSectionId = null;
state.currentQuranSurahId = null;
state.navigationStack = [];
showView("surahsView", false);
return;
}

while (state.navigationStack.length && state.navigationStack[state.navigationStack.length - 1] === "examView") {
state.navigationStack.pop();
}

const prev = state.navigationStack.pop();
showView(prev || "surahsView", false);
}

function backToSelectedSurah() {
state.navigationStack = state.navigationStack.filter((v) => v !== "examView");

if (state.currentSectionId === "quran" && state.currentQuranSurahId) {
openQuranSurah(state.currentQuranSurahId);
return;
}
if (state.currentSectionId) {
openSection(state.currentSectionId);
return;
}
showView("surahsView", false);
}

function renderSectionsGrid() {
const grid = document.getElementById("surahsGrid");
if (!grid) return;

grid.innerHTML = ACADEMY_SECTIONS.map((sec) => `
<article class="model-card">
    <div>
    <span class="card-tag">${sec.tag}</span>
    <h3>${sec.title}</h3>
    <p class="card-desc">${sec.desc}</p>
    </div>
    <div class="card-bottom">
    <button type="button" class="btn btn-primary" style="width:100%" onclick="openSection('${sec.id}')">فتح القسم</button>
    </div>
</article>
`).join("");
}

function openSection(sectionId) {
state.currentSectionId = sectionId;
if (sectionId !== "quran") {
state.currentQuranSurahId = null;
}

const sec = ACADEMY_SECTIONS.find((s) => s.id === sectionId);
const titleEl = document.getElementById("selectedSurahTitle");
const descEl = document.getElementById("selectedSurahDesc");
const container = document.getElementById("surahCategoriesContainer");

titleEl.textContent = sec ? sec.title : "القسم";
descEl.textContent = sec ? sec.desc : "";

if (sectionId === "quran") {
container.innerHTML = `
    <div class="models-grid">
    ${QURAN_SURAHS_INDEX.map((surah) => `
        <article class="model-card">
        <div>
            <span class="card-tag">${surah.tag}</span>
            <h3>${surah.title}</h3>
            <p class="card-desc">${surah.desc}</p>
        </div>
        <div class="card-bottom">
            <button type="button" class="btn btn-primary" style="width:100%" onclick="openQuranSurah('${surah.id}')">فتح السورة</button>
        </div>
        </article>
    `).join("")}
    </div>
`;
showView("surahExamsView");
return;
}

if (sectionId === "asbab-elnzol") {
renderAsbabSurahsView();
return;
}

if (sectionId === "sahaba") {
renderSahabaListView();
return;
}

const stories = STORIES_INDEX.filter((st) => st.category === sectionId);
if (!stories.length) {
container.innerHTML = `
    <div class="asbab-detail-card">
    <p class="asbab-reason">المحتوى الخاص بهذا القسم قيد الإضافة.</p>
    </div>
`;
showView("surahExamsView");
return;
}

container.innerHTML = `
<div class="models-grid">
    ${stories.map((st) => `
    <article class="model-card">
        <div>
        <span class="card-tag">${st.tag}</span>
        <h3>${st.title}</h3>
        <p class="card-desc">${st.summary}</p>
        </div>
        <div class="card-bottom">
        <div class="card-stats">
            <span>النطاق</span>
            <strong>${st.versesLabel}</strong>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%" onclick="openStoryBook('${st.key}')">قراءة القصة</button>
        </div>
    </article>
    `).join("")}
</div>
`;
showView("surahExamsView");
}

function openQuranSurah(surahId) {
const surah = QURAN_SURAHS_INDEX.find((s) => s.id === surahId);
const titleEl = document.getElementById("selectedSurahTitle");
const descEl = document.getElementById("selectedSurahDesc");
const container = document.getElementById("surahCategoriesContainer");

if (!surah) return;
state.currentSectionId = "quran";
state.currentQuranSurahId = surahId;

titleEl.textContent = surah.title;
descEl.textContent = surah.desc;

if (!surah.exams || !surah.exams.length) {
container.innerHTML = `
    <div class="asbab-detail-card">
    <p class="asbab-reason">لا توجد اختبارات مضافة لهذه السورة بعد.</p>
    </div>
`;
showView("surahExamsView");
return;
}

container.innerHTML = `
<div class="models-grid">
    ${surah.exams.map((ex) => {
    const best = localStorage.getItem(BEST_SCORE_PREFIX + ex.id);
    return `
        <article class="model-card">
        <div>
            <span class="card-tag">${ex.tag}</span>
            <h3>${ex.title}</h3>
            <p class="card-desc">${ex.desc}</p>
        </div>
        <div class="card-bottom">
            ${best ? `<div class="best-score-badge">أفضل نتيجة: ${best}</div>` : ""}
            <button type="button" class="btn btn-primary" style="width:100%" onclick="startExamFromPath('${ex.id}', '${ex.path}')">بدء الاختبار</button>
        </div>
        </article>
    `;
    }).join("")}
</div>
`;
showView("surahExamsView");
}

function renderAsbabSurahsView() {
const container = document.getElementById("surahCategoriesContainer");
const titleEl = document.getElementById("selectedSurahTitle");
const descEl = document.getElementById("selectedSurahDesc");

state.currentSectionId = "asbab-elnzol";
state.currentQuranSurahId = null;
state.currentAsbabSurahId = null;

titleEl.textContent = "أسباب النزول";
descEl.textContent = "اختر السورة لعرض الآيات وأسباب نزولها.";

container.innerHTML = `
<div class="models-grid">
    ${ASBAB_ELNZOL_INDEX.map((surah) => {
    const count = (surah.items || []).length;
    return `
        <article class="model-card">
        <div>
            <span class="card-tag">${surah.tag || "سورة قرآنية"}</span>
            <h3>${surah.surahTitle}</h3>
            <p class="card-desc">${surah.desc}</p>
        </div>
        <div class="card-bottom">
            <div class="card-stats">
            <span>عدد الآيات</span>
            <strong>${count}</strong>
            </div>
            <button type="button" class="btn btn-primary" style="width:100%" onclick="openAsbabSurah('${surah.id}')">فتح السورة</button>
        </div>
        </article>
    `;
    }).join("")}
</div>
`;
showView("surahExamsView");
}

async function openAsbabSurah(surahId) {
const surah = ASBAB_ELNZOL_INDEX.find((s) => s.id === surahId);
const container = document.getElementById("surahCategoriesContainer");
const titleEl = document.getElementById("selectedSurahTitle");
const descEl = document.getElementById("selectedSurahDesc");
if (!surah) return;

state.currentSectionId = "asbab-elnzol";
state.currentAsbabSurahId = surahId;
state.currentAsbabItemId = null;

titleEl.textContent = `أسباب النزول — ${surah.surahTitle}`;
descEl.textContent = surah.desc;
container.innerHTML = `<p class="card-desc">جاري تحميل الآيات...</p>`;
showView("surahExamsView");

try {
const items = await loadAsbabSurahItems(surah);
appendAsbabItemsToSearchIndex(surah, items);
if (!items.length) {
    container.innerHTML = `<div class="asbab-detail-card"><p class="asbab-reason">لا توجد آيات مضافة لهذه السورة بعد.</p></div>`;
    return;
}

container.innerHTML = `
    <div class="models-grid">
    ${items.map((item) => `
        <article class="model-card">
        <div>
            <span class="card-tag">${surah.surahTitle}</span>
            <h3 class="quran-text">${item.ayahTitle}</h3>
        </div>
        <div class="card-bottom">
            <button type="button" class="btn btn-primary" style="width:100%" onclick="openAsbabItem('${surah.id}', '${item.id}')">
            عرض سبب النزول
            </button>
        </div>
        </article>
    `).join("")}
    </div>
`;
} catch (err) {
container.innerHTML = `<div class="asbab-detail-card"><p class="asbab-reason">تعذر تحميل ملف آيات السورة.</p></div>`;
}
}

async function openAsbabItem(surahId, itemId) {
const surah = ASBAB_ELNZOL_INDEX.find((s) => String(s.id) === String(surahId));
const container = document.getElementById("surahCategoriesContainer");
const titleEl = document.getElementById("selectedSurahTitle");
const descEl = document.getElementById("selectedSurahDesc");

if (!surah || !container) return;

const items = await loadAsbabSurahItems(surah);
const item = items.find((x) => String(x.id) === String(itemId));

if (!item) {
console.warn("لم يتم العثور على الآية:", { surahId, itemId, items });
return;
}

state.currentSectionId = "asbab-elnzol";
state.currentAsbabSurahId = surah.id;
state.currentAsbabItemId = item.id;

if (titleEl) titleEl.textContent = item.ayahTitle;
if (descEl) descEl.textContent = surah.surahTitle;

const rawImg = item.image || item.imageUrl || item.img || item.photo || "";
const imgSrc = resolveAsbabAssetUrl(String(rawImg).trim());

const imageHtml = imgSrc
? `
    <div class="asbab-image-wrap" data-debug-src="${imgSrc}">
    <img
        src="${encodeURI(imgSrc)}"
        alt="${item.imageAlt || item.ayahTitle || "صورة الآية"}"
        class="asbab-ayah-image"
        loading="lazy"
        onerror="this.closest('.asbab-image-wrap').remove()"
    />
    </div>
`
: "";

container.innerHTML = `
<article class="model-card asbab-detail-card">
    <div>
    <span class="card-tag">سبب النزول</span>
    ${imageHtml}
    <p class="asbab-reason" style="margin-top:12px;line-height:1.9">${item.reason}</p>
    </div>
    <div class="card-bottom" style="margin-top:18px">
    ${item.source ? `<div class="card-stats"><span>المصدر</span><strong>${item.source}</strong></div>` : ""}
    ${item.youtubeUrl ? `<a class="btn btn-outline" style="width:100%" href="${item.youtubeUrl}" target="_blank" rel="noopener">مشاهدة الشرح</a>` : ""}
    </div>
</article>
`;

showView("surahExamsView");
}

function resolveAsbabAssetUrl(assetPath) {
if (!assetPath) return "";
if (/^https?:\/\//i.test(assetPath)) return assetPath;
if (typeof ASSET_VERSION === "undefined" || !ASSET_VERSION) return assetPath;

const cleanVer = String(ASSET_VERSION).replace(/^[?&]/, "");
return assetPath + (assetPath.includes("?") ? "&" : "?") + cleanVer;
}

async function loadAsbabSurahItems(surah) {
if (Array.isArray(surah.items) && surah.items.length) {
return surah.items;
}
if (!surah.path) return [];

const versionSuffix = typeof ASSET_VERSION !== "undefined" ? `?${ASSET_VERSION}` : "";
const res = await fetch(`${surah.path}${versionSuffix}`);
if (!res.ok) {
throw new Error(`تعذر تحميل ${surah.path}`);
}

const data = await res.json();
const items = Array.isArray(data) ? data : (data.items || []);
surah.items = items;
return items;
}

function toggleAsbabReason(btn) {
const panel = btn.nextElementSibling;
const icon = btn.querySelector(".asbab-toggle-icon");
const isOpen = btn.getAttribute("aria-expanded") === "true";

btn.setAttribute("aria-expanded", String(!isOpen));
if (panel) panel.hidden = isOpen;
if (icon) icon.textContent = isOpen ? "+" : "−";
}

async function loadSahabiStory(sahabi) {
if (sahabi.data) return sahabi.data;
if (!sahabi.path) return null;

if (window.location.protocol === "file:") {
throw new Error("افتحي الموقع عبر Live Server لتحميل قصص الصحابة.");
}

let url = sahabi.path;
if (typeof ASSET_VERSION !== "undefined" && ASSET_VERSION) {
const cleanVer = String(ASSET_VERSION).replace(/^[?&]/, "");
url += (url.includes("?") ? "&" : "?") + cleanVer;
}

const res = await fetch(url);
if (!res.ok) {
throw new Error(`HTTP ${res.status} for ${url}`);
}

const data = await res.json();
sahabi.data = data;
return data;
}

function renderSahabaListView() {
const container = document.getElementById("surahCategoriesContainer");
const titleEl = document.getElementById("selectedSurahTitle");
const descEl = document.getElementById("selectedSurahDesc");

state.currentSectionId = "sahaba";
state.currentSahabiId = null;

titleEl.textContent = "الصحابة";
descEl.textContent = "اختر صحابياً لقراءة قصته.";

container.innerHTML = `
<div class="models-grid">
    ${SAHABA_INDEX.map((s) => `
    <article class="model-card">
        <div>
        <span class="card-tag">${s.tag || "صحابي جليل"}</span>
        <h3>${s.name}</h3>
        <p class="card-desc">${s.desc || ""}</p>
        </div>
        <div class="card-bottom">
        <button
            type="button"
            class="btn btn-primary sahabi-open-btn"
            style="width:100%"
            data-sahabi-id="${s.id}"
        >
            قراءة القصة
        </button>
        </div>
    </article>
    `).join("")}
</div>
`;

container.querySelectorAll(".sahabi-open-btn").forEach((btn) => {
btn.addEventListener("click", () => {
    openSahabiStory(btn.dataset.sahabiId);
});
});

showView("surahExamsView");
}

function extractYouTubeId(url) {
if (!url) return "";
const str = String(url).trim();
const match = str.match(
/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
);
return match ? match[1] : "";
}

function normalizeSahabiSections(storyData, sahabiName) {
if (Array.isArray(storyData.sections) && storyData.sections.length) {
return storyData.sections.map((sec, idx) => ({
    heading: sec.heading || sec.title || "",
    image: sec.image || sec.imageUrl || sec.img || "",
    imageAlt: sec.imageAlt || sec.caption || `${sahabiName} — فقرة ${idx + 1}`,
    caption: sec.caption || "",
    text: sec.text || sec.paragraph || sec.content || ""
}));
}

const paragraphs = Array.isArray(storyData.story)
? storyData.story
: [storyData.story || ""].filter(Boolean);

const legacyImages = Array.isArray(storyData.images)
? storyData.images.map((img) =>
    typeof img === "string" ? img : (img.src || img.image || img.url || "")
    )
: [];

if (!legacyImages.length && (storyData.image || storyData.imageUrl)) {
legacyImages.push(storyData.image || storyData.imageUrl);
}

return paragraphs.map((text, idx) => ({
heading: "",
image: legacyImages[idx] || "",
imageAlt: `${sahabiName} — فقرة ${idx + 1}`,
caption: "",
text
}));
}

async function openSahabiStory(sahabiId) {
const sahabi = SAHABA_INDEX.find((s) => String(s.id) === String(sahabiId));
const container = document.getElementById("surahCategoriesContainer");
const titleEl = document.getElementById("selectedSurahTitle");
const descEl = document.getElementById("selectedSurahDesc");

if (!sahabi || !container) return;

state.currentSectionId = "sahaba";
state.currentSahabiId = sahabi.id;

titleEl.textContent = sahabi.name;
descEl.textContent = sahabi.desc || "";
container.innerHTML = `<p class="card-desc">جاري تحميل القصة...</p>`;
showView("surahExamsView");

try {
const storyData = await loadSahabiStory(sahabi);
if (!storyData) {
    throw new Error("ملف قصة الصحابي فارغ.");
}

const sections = normalizeSahabiSections(storyData, sahabi.name);

const sectionsHtml = sections.map((sec) => {
    let imgSrc = sec.image ? String(sec.image).trim() : "";
    if (imgSrc) {
    imgSrc = encodeURI(imgSrc.replace(/^\.?\//, ""));
    if (!/^https?:\/\//i.test(imgSrc) && typeof ASSET_VERSION !== "undefined" && ASSET_VERSION) {
        const cleanVer = String(ASSET_VERSION).replace(/^[?&]/, "");
        imgSrc += (imgSrc.includes("?") ? "&" : "?") + cleanVer;
    }
    }

    const imageBlock = imgSrc
    ? `
        <figure class="sahaba-step-media">
        ${sec.caption ? `<figcaption class="sahaba-caption sahaba-caption-top">${sec.caption}</figcaption>` : ""}
        <img
            src="${imgSrc}"
            alt="${sec.imageAlt}"
            class="asbab-ayah-image"
            loading="lazy"
            onerror="this.closest('.sahaba-step-media').remove()"
        />
        </figure>
    `
    : "";

    return `
    <section class="sahaba-story-step">
        ${sec.heading ? `<h4 class="sahaba-step-heading">${sec.heading}</h4>` : ""}
        ${imageBlock}
        ${sec.text ? `<p class="asbab-reason sahaba-step-text">${sec.text}</p>` : ""}
    </section>
    `;
}).join("");

const sourceText = Array.isArray(storyData.source)
    ? storyData.source.join(" — ")
    : (storyData.source || "");

const youtubeUrl = String(storyData.youtubeUrl || "").trim();
const videoId = extractYouTubeId(youtubeUrl);

const videoBlockHtml = videoId
    ? `
    <div class="sahaba-video-section">
        <div class="sahaba-video-frame-wrap">
        <iframe
            src="https://www.youtube.com/embed/${videoId}?rel=0"
            title="${storyData.name || sahabi.name} — فيديو القصة"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            loading="lazy"
        ></iframe>
        </div>
        <div class="sahaba-video-actions">
        <a
            class="btn btn-outline sahaba-youtube-btn"
            href="${youtubeUrl}"
            target="_blank"
            rel="noopener noreferrer"
        >
            فتح الفيديو على يوتيوب
        </a>
        </div>
    </div>
    `
    : youtubeUrl
    ? `
        <div class="sahaba-video-actions">
        <a
            class="btn btn-outline sahaba-youtube-btn"
            href="${youtubeUrl}"
            target="_blank"
            rel="noopener noreferrer"
        >
            فتح الفيديو على يوتيوب
        </a>
        </div>
    `
    : "";

container.innerHTML = `
    <article class="model-card asbab-detail-card">
    <div>
        <span class="card-tag">${storyData.title || sahabi.tag || "قصة صحابي"}</span>
        <div class="sahaba-story-flow">
        ${sectionsHtml}
        </div>
        ${videoBlockHtml}
    </div>
    <div class="card-bottom" style="margin-top:18px">
        ${sourceText ? `<div class="card-stats"><span>المصدر</span><strong>${sourceText}</strong></div>` : ""}
    </div>
    </article>
`;
} catch (err) {
console.error("Sahaba load error:", err);
container.innerHTML = `
    <div class="asbab-detail-card">
    <p class="asbab-reason">تعذر تحميل قصة الصحابي.</p>
    <small style="opacity:0.75">${err.message}</small>
    </div>
`;
}
}

function loadStoryModule(storyKey) {
if (window.ACADEMY_STORIES[storyKey]) {
return Promise.resolve(window.ACADEMY_STORIES[storyKey]);
}

const existing = document.querySelector(`script[data-story-key="${storyKey}"]`);
if (existing) {
return new Promise((resolve, reject) => {
    existing.addEventListener("load", () => resolve(window.ACADEMY_STORIES[storyKey]), { once: true });
    existing.addEventListener("error", () => reject(new Error(`تعذر تحميل القصة: ${storyKey}`)), { once: true });
});
}

return new Promise((resolve, reject) => {
const script = document.createElement("script");
script.src = `stories/${storyKey}.js?${ASSET_VERSION}`;
script.async = true;
script.dataset.storyKey = storyKey;

script.onload = () => {
    const story = window.ACADEMY_STORIES[storyKey];
    if (!story) {
    reject(new Error(`الملف stories/${storyKey}.js لا يحتوي على بيانات القصة.`));
    return;
    }
    resolve(story);
};

script.onerror = () => reject(new Error(`تعذر الوصول إلى stories/${storyKey}.js`));
document.body.appendChild(script);
});
}

async function openStoryBook(storyKey) {
const container = document.getElementById("surahCategoriesContainer");
const titleEl = document.getElementById("selectedSurahTitle");
const descEl = document.getElementById("selectedSurahDesc");

const meta = STORIES_INDEX.find((item) => item.key === storyKey);
if (meta) {
titleEl.textContent = meta.title;
descEl.textContent = meta.versesLabel;
}

container.innerHTML = `<div class="book-sheet"><p class="book-text">جاري تحميل القصة...</p></div>`;
showView("surahExamsView");

try {
const story = await loadStoryModule(storyKey);
renderStoryChapters(story, container);
} catch (err) {
container.innerHTML = `<div class="book-sheet"><p class="book-text">${err.message}</p></div>`;
}
}

function getYouTubeEmbedUrl(url) {
if (!url) return "";
try {
const u = new URL(url);
if (u.hostname.includes("youtu.be")) {
    const id = u.pathname.replace("/", "").trim();
    return id ? `https://www.youtube.com/embed/${id}` : "";
}
const v = u.searchParams.get("v");
if (v) return `https://www.youtube.com/embed/${v}`;
if (u.pathname.includes("/embed/")) return url;
} catch (_) {}
return "";
}

function renderStoryChapters(story, container) {
if (!story.chapters || !story.chapters.length) {
container.innerHTML = `<div class="book-sheet"><p class="book-text">فصول هذه القصة قيد الإضافة.</p></div>`;
return;
}

const embedUrl = getYouTubeEmbedUrl(story.youtubeUrl);
const videoHtml = story.youtubeUrl
? `
    <div class="story-video-block">
    ${
        embedUrl
        ? `
            <div class="video-frame-box">
            <iframe
                src="${embedUrl}"
                title="شرح ${story.title}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                loading="lazy"
            ></iframe>
            </div>
        `
        : ""
    }
    <a class="btn btn-outline" href="${story.youtubeUrl}" target="_blank" rel="noopener">فتح الفيديو على يوتيوب</a>
    </div>
`
: "";

const chaptersHtml = story.chapters.map((ch, idx) => {
const imgSrc = ch.imageUrl || ch.image || "";
const bodyText = (ch.body || ch.text || "").replace(/\n/g, "<br>");
const heading = ch.title || `الفصل ${idx + 1}`;
const meta = [ch.subtitle, ch.source].filter(Boolean).join(" — ");

return `
    <section class="book-section">
    <h3 class="book-section-title">${heading}</h3>
    ${meta ? `<div class="book-section-meta">${meta}</div>` : ""}
    ${imgSrc ? `<div class="chapter-image-box"><img src="${imgSrc}" alt="${heading}" loading="lazy" /></div>` : ""}
    <div class="book-text quran-text">${bodyText}</div>
    </section>
`;
}).join("");

container.innerHTML = `
<article class="book-sheet">
    ${chaptersHtml}
    ${videoHtml}
</article>
`;
}

function getFlattenedQuestions(examData) {
const list = [];

if (Array.isArray(examData.sections)) {
examData.sections.forEach((sec, sIdx) => {
    (sec.questions || []).forEach((q, qIdx) => {
    list.push({
        ...q,
        sectionTitle: sec.title || "",
        id: q.id || `s${sIdx}_q${qIdx}`
    });
    });
});
} else if (Array.isArray(examData.questions)) {
examData.questions.forEach((q, qIdx) => {
    list.push({ ...q, id: q.id || `q_${qIdx}` });
});
}

return list;
}

async function startExamFromPath(examId, path) {
const res = await fetch(`${path}?${ASSET_VERSION}`);
if (!res.ok) {
alert(`تعذر تحميل ملف الاختبار أو أنه قيد الإضافة: ${path}`);
return;
}

const examData = await res.json();
const flatQuestions = getFlattenedQuestions(examData);

state.currentExam = {
id: examId,
path,
...examData,
flatQuestions
};
state.userAnswers = {};
state.submitted = false;
state.errorsOnly = false;
state.lastScoreText = "";

const totalCount = examData.questionsCount || flatQuestions.length;
document.getElementById("examTitle").textContent = examData.title || "اختبار";
document.getElementById("examMeta").textContent =
`${examData.description ? `${examData.description} — ` : ""}عدد الأسئلة: ${totalCount}`;
document.getElementById("resultPanel").style.display = "none";
document.getElementById("copyFeedback").textContent = "";
document.getElementById("submitArea").style.display = "block";

renderExamSections(examData, flatQuestions);
updateProgress();
showView("examView", false);
}

function renderExamSections(examData, flatQuestions) {
const container = document.getElementById("questionsContainer");

if (!flatQuestions.length) {
container.innerHTML = `<div class="asbab-detail-card"><p class="asbab-reason">لا توجد أسئلة في هذا الملف.</p></div>`;
return;
}

const renderMcqCard = (q, globalIdx) => {
const pts = q.pts || q.points || 1;
const noteHtml = q.note ? `<div class="q-note">${q.note}</div>` : "";
const optionsHtml = (q.options || []).map((opt, oIdx) => {
    const val = String(oIdx);
    const label = typeof opt === "string" ? opt : opt.label;
    return `
    <label class="option-item" data-qid="${q.id}" data-val="${val}">
        <input type="radio" name="${q.id}" value="${val}" onchange="onAnswerChange('${q.id}', '${val}', this)" />
        <span class="option-letter">${oIdx + 1}.</span>
        <span class="quran-text">${label}</span>
    </label>
    `;
}).join("");

return `
    <article class="question-card" id="card_${q.id}" data-qid="${q.id}">
    <div class="q-header">
        <div class="q-title"><span class="q-num">${globalIdx + 1}.</span> <span class="quran-text">${q.text || q.question || ""}</span></div>
        <span class="q-pts">${pts} درجة</span>
    </div>
    ${noteHtml}
    <div class="options-list">${optionsHtml}</div>
    <div class="feedback-box" id="fb_${q.id}"></div>
    </article>
`;
};

const renderGridCard = (q, globalIdx) => {
const pts = q.pts || q.points || 1;
const cols = q.cols || [];
const rows = q.rows || [];
const noteHtml = q.note ? `<div class="q-note">${q.note}</div>` : "";

const headerCells = `
    <th>${q.corner || ""}</th>
    ${cols.map((c) => `<th class="quran-text">${c}</th>`).join("")}
`;

const bodyRows = rows.map((row, rIdx) => {
    const rowKey = `${q.id}__r${rIdx}`;
    const cells = cols.map((_, cIdx) => `
    <td class="radio-cell" onclick="selectGridCell('${rowKey}', '${cIdx}', this)">
        <input type="radio" name="${rowKey}" value="${cIdx}" onchange="onAnswerChange('${rowKey}', '${cIdx}', this)" />
    </td>
    `).join("");

    return `
    <tr data-rowkey="${rowKey}">
        <td class="quran-text">${row.text || ""}</td>
        ${cells}
    </tr>
    `;
}).join("");

return `
    <article class="question-card" id="card_${q.id}" data-qid="${q.id}" data-type="grid">
    <div class="q-header">
        <div class="q-title"><span class="q-num">${globalIdx + 1}.</span> ${q.text || ""}</div>
        <span class="q-pts">${pts} درجة</span>
    </div>
    ${noteHtml}
    <div class="grid-wrapper">
        <table class="grid-table">
        <thead><tr>${headerCells}</tr></thead>
        <tbody>${bodyRows}</tbody>
        </table>
    </div>
    <div class="feedback-box" id="fb_${q.id}"></div>
    </article>
`;
};

let globalIdx = 0;
let html = "";

if (Array.isArray(examData.sections)) {
examData.sections.forEach((sec) => {
    html += `<div class="section-banner">${sec.title || ""}</div>`;
    (sec.questions || []).forEach((q) => {
    const qId = q.id || `q_${globalIdx}`;
    const item = { ...q, id: qId };
    html += item.type === "grid" ? renderGridCard(item, globalIdx) : renderMcqCard(item, globalIdx);
    globalIdx += 1;
    });
});
} else {
flatQuestions.forEach((q, idx) => {
    html += q.type === "grid" ? renderGridCard(q, idx) : renderMcqCard(q, idx);
});
}

container.innerHTML = html;
}

function selectGridCell(rowKey, val, cellEl) {
if (state.submitted) return;
const input = cellEl.querySelector('input[type="radio"]');
if (input) {
input.checked = true;
onAnswerChange(rowKey, String(val), input);
}
}

function onAnswerChange(key, val, inputEl) {
if (state.submitted) return;
state.userAnswers[key] = String(val);

const qId = key.includes("__r") ? key.split("__r")[0] : key;
const card = document.getElementById(`card_${qId}`);
if (card) card.classList.remove("unanswered-alert");

if (inputEl) {
const row = inputEl.closest("tr");
if (row) {
    row.querySelectorAll("input[type='radio']").forEach((r) => {
    r.closest("td")?.classList.remove("selected");
    });
    inputEl.closest("td")?.classList.add("selected");
} else {
    card?.querySelectorAll(".option-item").forEach((item) => item.classList.remove("selected"));
    inputEl.closest(".option-item")?.classList.add("selected");
}
}

updateProgress();
}

function getExpectedAnswerKeys(questions) {
const keys = [];
questions.forEach((q, idx) => {
const qId = q.id || `q_${idx}`;
if (q.type === "grid" && Array.isArray(q.rows)) {
    q.rows.forEach((_, rIdx) => keys.push(`${qId}__r${rIdx}`));
} else {
    keys.push(qId);
}
});
return keys;
}

function updateProgress() {
const questions = (state.currentExam && state.currentExam.flatQuestions) || [];
const keys = getExpectedAnswerKeys(questions);
const total = keys.length;
const answered = keys.filter((k) => state.userAnswers[k] !== undefined).length;
const pct = total ? Math.round((answered / total) * 100) : 0;

document.getElementById("progressText").textContent = `تمت الإجابة على ${answered} من ${total} (${pct}%)`;
document.getElementById("progressFill").style.width = `${pct}%`;
}

function submitExam() {
const exam = state.currentExam;
if (!exam) return;

const questions = exam.flatQuestions || [];
let earnedPoints = 0;
let totalPoints = 0;
let fullyCorrectQuestions = 0;
const refs = [];

questions.forEach((q, idx) => {
const qId = q.id || `q_${idx}`;
const pts = Number(q.pts || q.points || 1);
totalPoints += pts;

const card = document.getElementById(`card_${qId}`);
const fb = document.getElementById(`fb_${qId}`);
card.classList.remove("unanswered-alert", "correct-card", "wrong-card");
fb.className = "feedback-box show";

if (q.type === "grid" && Array.isArray(q.rows)) {
    let rowCorrect = 0;
    q.rows.forEach((row, rIdx) => {
    const key = `${qId}__r${rIdx}`;
    const tr = card.querySelector(`tr[data-rowkey="${key}"]`);
    tr?.classList.remove("row-correct", "row-wrong");

    const chosen = state.userAnswers[key];
    if (chosen !== undefined && Number(chosen) === Number(row.correct)) {
        rowCorrect += 1;
        tr?.classList.add("row-correct");
    } else {
        tr?.classList.add("row-wrong");
    }
    });

    const ratio = q.rows.length ? rowCorrect / q.rows.length : 0;
    earnedPoints += Math.round(pts * ratio * 100) / 100;

    if (rowCorrect === q.rows.length) {
    fullyCorrectQuestions += 1;
    card.classList.add("correct-card");
    fb.classList.add("ok");
    fb.textContent = `إجابة صحيحة (${rowCorrect}/${q.rows.length})${q.ref ? ` — ${q.ref}` : ""}`;
    } else {
    card.classList.add("wrong-card");
    fb.classList.add("err");
    fb.textContent = `صحيح ${rowCorrect} من ${q.rows.length}${q.ref ? ` — المرجع: ${q.ref}` : ""}`;
    if (q.ref) refs.push(q.ref);
    }
} else {
    const chosen = state.userAnswers[qId];
    const correctIdx = Number(q.correct);
    const isRight = chosen !== undefined && Number(chosen) === correctIdx;

    card.querySelectorAll(".option-item").forEach((item) => {
    const val = Number(item.dataset.val);
    item.classList.remove("is-correct", "is-wrong");
    if (val === correctIdx) item.classList.add("is-correct");
    else if (chosen !== undefined && val === Number(chosen)) item.classList.add("is-wrong");
    });

    if (isRight) {
    earnedPoints += pts;
    fullyCorrectQuestions += 1;
    card.classList.add("correct-card");
    fb.classList.add("ok");
    fb.textContent = `إجابة صحيحة${q.ref ? ` — ${q.ref}` : ""}`;
    } else {
    card.classList.add("wrong-card");
    fb.classList.add("err");
    const correctText = (q.options && q.options[correctIdx]) || "";
    fb.textContent = `إجابة غير صحيحة — الصحيح: ${correctText}${q.ref ? ` (${q.ref})` : ""}`;
    if (q.ref) refs.push(q.ref);
    }
}
});

earnedPoints = Math.round(earnedPoints * 10) / 10;
const maxPoints = exam.totalPoints || totalPoints;

state.submitted = true;
const studentName = (document.getElementById("studentName").value || "").trim() || "غير مسجل";
const resultText = `${exam.title} — الطالب: ${studentName} — النتيجة: ${earnedPoints}/${maxPoints}`;
state.lastScoreText = resultText;

localStorage.setItem(BEST_SCORE_PREFIX + exam.id, `${earnedPoints}/${maxPoints}`);

document.getElementById("scoreValue").textContent = earnedPoints;
document.getElementById("scoreTotal").textContent = `/ ${maxPoints}`;
document.getElementById("resultGrade").textContent = earnedPoints >= maxPoints * 0.5 ? "ناجح" : "يحتاج مراجعة";
document.getElementById("resultStudentName").textContent = `الاسم: ${studentName}`;
document.getElementById("resultSummary").textContent =
`الأسئلة المكتملة الصحة: ${fullyCorrectQuestions} من ${questions.length}` +
(refs.length ? ` | مواضع للمراجعة: ${refs.join("، ")}` : "");
document.getElementById("resultPanel").style.display = "block";
document.getElementById("submitArea").style.display = "none";
}

function toggleErrorFilter() {
state.errorsOnly = !state.errorsOnly;
const btn = document.getElementById("filterErrorsBtn");
btn.textContent = state.errorsOnly ? "عرض كل الأسئلة" : "عرض الأخطاء فقط للمراجعة";

document.querySelectorAll(".question-card").forEach((card) => {
const isWrong = card.classList.contains("wrong-card");
card.classList.toggle("hidden-by-filter", state.errorsOnly && !isWrong);
});
}

async function copyResultForSupervisor() {
if (!state.lastScoreText) return;
try {
await navigator.clipboard?.writeText(state.lastScoreText);
document.getElementById("copyFeedback").textContent = "تم نسخ النتيجة";
} catch (_) {
document.getElementById("copyFeedback").textContent = "تعذر النسخ تلقائياً";
}
}

function retryExam() {
if (!state.currentExam) return;
const retryPath =
state.currentExam.path ||
`exams/quraan/${state.currentExam.surah || "al-imran"}/${state.currentExam.id}.json`;
startExamFromPath(state.currentExam.id, retryPath);
}

renderSectionsGrid();
syncHistoryState("replace");
preloadAsbabForSearch();