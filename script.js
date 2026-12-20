// ضعي هنا رابط Web App URL الذي نسختيه من Google Apps Script
const GOOGLE_SHEET_URL = "ضع_رابط_جوجل_شيت_هنا";

let TRACKS_DATA = [];
let SURAHS_DATA = [];
let currentTrack = null;
let currentStory = null;
let currentSurah = null;
let currentSurahMode = null; // null = البطاقتان، "exams" = اختبارات، "asbab" = أسباب نزول
let currentExam = null;
let userAnswers = {};
let isSubmitted = false;
let filterErrorsOnly = false;
let activeViewId = "surahsView";
const LETTERS = ["أ", "ب", "ج", "د"];

async function safeFetchJson(url) {
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`HTTP ${res.status} while fetching ${url}`);
    }
    return await res.json();
}

function getYoutubeEmbedUrl(url) {
    if (!url || typeof url !== "string") return "";
    const trimmed = url.trim();
    if (!trimmed) return "";

    let videoId = "";
    const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
    const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
    const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{6,})/);
    const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{6,})/);

    if (watchMatch) videoId = watchMatch[1];
    else if (shortMatch) videoId = shortMatch[1];
    else if (embedMatch) videoId = embedMatch[1];
    else if (shortsMatch) videoId = shortsMatch[1];

    return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : "";
}

async function loadPlatformData() {
    const grid = document.getElementById("surahsGrid");
    grid.innerHTML = `<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;">جاري تحميل الأقسام والسور والاختبارات...</p>`;

    try {
        TRACKS_DATA = await safeFetchJson("tracks-data.json");

        const surahsConfig = await safeFetchJson("exams-list.json");
        const loadedSurahs = [];

        for (const surah of surahsConfig) {
            let asbabCards = [];
            let extraExams = [];
            const loadedCategories = [];
            let surahExamsCount = 0;

            if (surah.dataFile) {
                try {
                    const extraData = await safeFetchJson(surah.dataFile);
                    asbabCards = Array.isArray(extraData.asbabCards) ? extraData.asbabCards : [];

                    const groupedSpecs = [
                        { categoryName: "اختبارات الأرباع", items: extraData.rubuExams || [] },
                        { categoryName: "اختبارات الأحزاب", items: extraData.ahzabExams || [] },
                        { categoryName: "الاختبارات الشاملة", items: extraData.shamelExams || [] },
                        { categoryName: "اختبارات أسباب النزول", items: extraData.asbabExams || [] }
                    ];

                    for (const grp of groupedSpecs) {
                        const examsInGrp = [];
                        for (const entry of grp.items) {
                            try {
                                if (typeof entry === "string") {
                                    const obj = await safeFetchJson(entry);
                                    obj._categoryName = grp.categoryName;
                                    obj._surahName = surah.surahName;
                                    examsInGrp.push(obj);
                                    extraExams.push(obj);
                                    surahExamsCount++;
                                } else if (entry && typeof entry === "object") {
                                    entry._categoryName = grp.categoryName;
                                    entry._surahName = surah.surahName;
                                    examsInGrp.push(entry);
                                    extraExams.push(entry);
                                    surahExamsCount++;
                                }
                            } catch (itemErr) {
                                console.error("Failed loading exam entry:", entry, itemErr);
                            }
                        }
                        loadedCategories.push({
                            categoryName: grp.categoryName,
                            exams: examsInGrp
                        });
                    }
                } catch (dataErr) {
                    console.error("Failed loading dataFile:", surah.dataFile, dataErr);
                }
            }

            for (const cat of (surah.categories || [])) {
                const examsInCat = [];
                for (const file of (cat.files || [])) {
                    try {
                        const examObj = await safeFetchJson(file);
                        examObj._categoryName = cat.categoryName;
                        examObj._surahName = surah.surahName;
                        examsInCat.push(examObj);
                        surahExamsCount++;
                    } catch (fileErr) {
                        console.error("Failed loading exam file:", file, fileErr);
                    }
                }
                loadedCategories.push({
                    categoryName: cat.categoryName,
                    exams: examsInCat
                });
            }

            loadedSurahs.push({
                surahId: surah.surahId,
                surahName: surah.surahName,
                tag: surah.tag || surah.surahName,
                description: surah.description || "",
                asbabCards,
                extraExams,
                comingSoonExams: surah.comingSoonExams || [],
                examsCount: surahExamsCount,
                categories: loadedCategories
            });
        }

        SURAHS_DATA = loadedSurahs;
        renderTracksHome();
    } catch (err) {
        grid.innerHTML = `<p style="text-align:center;color:var(--error);grid-column:1/-1;">تعذر تحميل بيانات الأقسام والاختبارات. تأكد من تشغيل المشروع عبر خادم محلي (Live Server) أو الاستضافة وسلامة ملفات JSON.</p>`;
        console.error(err);
    }
}

function setActiveView(viewId) {
    activeViewId = viewId;
    document.querySelectorAll(".view-section").forEach(v => v.classList.remove("active"));
    const target = document.getElementById(viewId);
    if (target) target.classList.add("active");

    const headerActions = document.getElementById("headerActions");
    const backBtn = document.getElementById("headerBackBtn");

    if (!headerActions || !backBtn) return;

    if (viewId === "surahsView") {
        headerActions.style.display = "none";
    } else if (viewId === "surahExamsView") {
        headerActions.style.display = "block";
        if (currentSurah && currentSurahMode) {
            backBtn.textContent = `← ${currentSurah.surahName}`;
        } else if (currentSurah && currentTrack && currentTrack.useSurahHub) {
            backBtn.textContent = "← القرءان الكريم";
        } else if (currentStory && currentTrack) {
            backBtn.textContent = `← ${currentTrack.title}`;
        } else {
            backBtn.textContent = "← كل الأقسام";
        }
    } else if (viewId === "examView") {
        headerActions.style.display = "block";
        backBtn.textContent = `← ${currentSurah ? currentSurah.surahName : (currentTrack ? currentTrack.title : "العودة")}`;
    }
}

function handleHeaderBack() {
    if (activeViewId === "examView") {
        backToSelectedSurah();
    } else if (activeViewId === "surahExamsView") {
        if (currentSurah && currentSurahMode) {
            openSurah(currentSurah.surahId, null);
        } else if (currentSurah && currentTrack && currentTrack.useSurahHub) {
            openTrack(currentTrack.id);
        } else if (currentStory && currentTrack) {
            openTrack(currentTrack.id);
        } else {
            goSurahsHome();
        }
    }
}

function getTrackStories(track) {
    if (Array.isArray(track.stories) && track.stories.length > 0) {
        return track.stories;
    }
    if (Array.isArray(track.cards) && track.cards.length > 0) {
        return [{
            id: `${track.id}-main`,
            title: track.title,
            tag: track.tag || track.title,
            subtitle: "",
            summary: track.description || "",
            imageUrl: track.cards[0].imageUrl || "",
            youtubeUrl: track.cards[0].youtubeUrl || "",
            chapters: track.cards
        }];
    }
    return [];
}

function renderTracksHome() {
    const grid = document.getElementById("surahsGrid");
    grid.innerHTML = "";

    TRACKS_DATA.forEach(track => {
        const card = document.createElement("div");
        card.className = "model-card";

        const storiesCount = getTrackStories(track).length;
        const metaText = track.useSurahHub
            ? `<span>السور المتاحة: <strong>${SURAHS_DATA.length}</strong></span>`
            : `<span>القصص والبطاقات: <strong>${storiesCount}</strong> • الاختبارات: <strong>${(track.exams || []).length}</strong></span>`;

        card.innerHTML = `
            <div>
                <span class="card-tag">${track.tag || track.title}</span>
                <h3>${track.title}</h3>
                <p class="card-desc">${track.description || ""}</p>
            </div>
            <div class="card-bottom">
                <div class="card-stats">${metaText}</div>
                <button type="button" class="btn btn-primary" style="width: 100%;" onclick="openTrack('${track.id}')">
                    دخول القسم
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}
function openTrack(trackId, storyId = null) {
    currentTrack = TRACKS_DATA.find(t => t.id === trackId);
    if (!currentTrack) return;

    currentSurah = null;
    currentSurahMode = null;
    currentStory = null;

    const toolbar = document.querySelector("#surahExamsView .surah-toolbar");
    const container = document.getElementById("surahCategoriesContainer");

    if (currentTrack.useSurahHub) {
        toolbar.innerHTML = `<button type="button" class="btn btn-outline" onclick="goSurahsHome()">← كل الأقسام</button>`;
        document.getElementById("selectedSurahTitle").textContent = "القرءان الكريم";
        document.getElementById("selectedSurahDesc").textContent = "اختر السورة لعرض الاختبارات وأسباب النزول";

        container.innerHTML = `<div class="models-grid" id="trackSurahsGrid"></div>`;
        const subGrid = document.getElementById("trackSurahsGrid");

        SURAHS_DATA.forEach(surah => {
            const card = document.createElement("div");
            card.className = "model-card";
            card.innerHTML = `
                <div>
                    <span class="card-tag">${surah.tag}</span>
                    <h3>${surah.surahName}</h3>
                    <p class="card-desc">${surah.description}</p>
                </div>
                <div class="card-bottom">
                    <div class="card-stats">
                        <span>الاختبارات: <strong>${surah.examsCount}</strong></span>
                        <span>أسباب النزول: <strong>${surah.asbabCards.length}</strong></span>
                    </div>
                    <button type="button" class="btn btn-primary" style="width: 100%;" onclick="openSurah('${surah.surahId}')">
                        دخول السورة
                    </button>
                </div>
            `;
            subGrid.appendChild(card);
        });

        setActiveView("surahExamsView");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    const stories = getTrackStories(currentTrack);

    // لو تم اختيار قصة معينة: اعرضها كصفحة كتاب متصلة وصورة لكل فقرة
    if (storyId) {
        const story = stories.find(s => String(s.id) === String(storyId));
        if (!story) {
            console.warn("Story not found:", storyId, "in track:", currentTrack.id);
        }
        if (story) {
            currentStory = story;
            toolbar.innerHTML = `
                <button type="button" class="btn btn-outline" id="backToTrackBtn">← ${currentTrack.title}</button>
                <button type="button" class="btn btn-outline" onclick="goSurahsHome()">← كل الأقسام</button>
            `;
            const backToTrackBtn = document.getElementById("backToTrackBtn");
            if (backToTrackBtn) {
                backToTrackBtn.addEventListener("click", () => openTrack(currentTrack.id));
            }

            document.getElementById("selectedSurahTitle").textContent = story.title;
            document.getElementById("selectedSurahDesc").textContent = story.subtitle || currentTrack.description || "";

            const embedUrl = getYoutubeEmbedUrl(story.youtubeUrl);
const rawVideoUrl = (story.youtubeUrl || "").trim();
const isEmbedBlocked = Boolean(story.embedBlocked);

let videoHtml = "";
if (rawVideoUrl) {
    if (embedUrl && !isEmbedBlocked) {
        videoHtml = `
            <div class="video-box">
                <iframe
                    src="${embedUrl}"
                    title="${story.title}"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen>
                </iframe>
            </div>
            <div style="text-align:center;margin-top:10px;">
                <a href="${rawVideoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                    مشاهدة الفيديو على يوتيوب ↗
                </a>
            </div>
        `;
    } else {
        videoHtml = `
            <div class="asbab-detail-card" style="text-align:center;margin-top:16px;">
                <p class="card-desc" style="margin-bottom:12px;">هذا الفيديو متاح للمشاهدة المباشرة على يوتيوب.</p>
                <a href="${rawVideoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    مشاهدة الفيديو على يوتيوب ↗
                </a>
            </div>
        `;
    }
}

            const chaptersHtml = (story.chapters || []).map(ch => {
                const chImgSrc = (ch.imageUrl || "").trim();
                const chImageHtml = chImgSrc
                    ? `<div class="chapter-image-box"><img src="${chImgSrc}" alt="${ch.title || "صورة توضيحية"}" onerror="this.parentElement.style.display='none'" /></div>`
                    : "";

                return `
                    <article class="book-chapter">
                        <div class="asbab-top">
                            <span class="card-tag" style="margin-bottom:0;">${story.title}</span>
                            <strong style="font-size:0.92rem;color:var(--primary);">${ch.subtitle || ""}</strong>
                        </div>
                        <h3>${ch.title || ""}</h3>
                        ${chImageHtml}
                        <div class="book-body quran-text">${ch.body || ""}</div>
                        ${ch.source ? `<div class="asbab-source">المصدر: ${ch.source}</div>` : ""}
                    </article>
                `;
            }).join("");

            container.innerHTML = `
                <section class="book-page">
                    ${chaptersHtml}
                    ${videoHtml}
                </section>
            `;

            setActiveView("surahExamsView");
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
    }

    // وإلا: اعرض كروت القصص داخل القسم
    toolbar.innerHTML = `<button type="button" class="btn btn-outline" onclick="goSurahsHome()">← كل الأقسام</button>`;
    document.getElementById("selectedSurahTitle").textContent = currentTrack.title;
    document.getElementById("selectedSurahDesc").textContent = currentTrack.description || "";

    if (stories.length === 0) {
        container.innerHTML = `
            <div class="model-card coming-soon" style="max-width:540px;margin:0 auto;min-height:auto;">
                <span class="card-tag">قريباً بإذن الله</span>
                <h3>محتوى قسم ${currentTrack.title}</h3>
                <p class="card-desc">جاري إعداد القصص والبطاقات الخاصة بهذا القسم وإضافتها قريباً.</p>
            </div>
        `;
    } else {
        container.innerHTML = `<div class="models-grid" id="trackStoriesGrid"></div>`;
        const storiesGrid = document.getElementById("trackStoriesGrid");

        stories.forEach(story => {
            const card = document.createElement("div");
            card.className = "model-card";
            const chaptersCount = (story.chapters || []).length;
            card.innerHTML = `
                <div>
                    <span class="card-tag">${story.tag || currentTrack.title}</span>
                    <h3>${story.title}</h3>
                    <p class="card-desc">${story.summary || story.subtitle || ""}</p>
                </div>
                <div class="card-bottom">
                    <div class="card-stats">
                        <span>الأجزاء: <strong>${chaptersCount}</strong></span>
                        <span>${story.subtitle || ""}</span>
                    </div>
                    <button type="button" class="btn btn-primary open-story-btn" style="width: 100%;" data-story-id="${story.id}">
                        اقرأ القصة
                    </button>
                </div>
            `;
            const btn = card.querySelector(".open-story-btn");
            if (btn) {
                btn.addEventListener("click", () => openTrack(currentTrack.id, story.id));
            }
            storiesGrid.appendChild(card);
        });
    }

    setActiveView("surahExamsView");
    window.scrollTo({ top: 0, behavior: "smooth" });
}
function goSurahsHome() {
    currentTrack = null;
    currentStory = null;
    currentSurah = null;
    currentSurahMode = null;
    currentExam = null;
    setActiveView("surahsView");
    renderTracksHome();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderAsbabVersePicker(cards) {
    const container = document.getElementById("surahCategoriesContainer");
    if (!cards || cards.length === 0) {
        container.innerHTML = `<p style="text-align:center;color:var(--text-muted);">لا توجد آيات مسجلة في أسباب النزول لهذه السورة حالياً.</p>`;
        return;
    }

    container.innerHTML = `
        <div class="verse-selector-box">
            <label for="asbabVerseSelect" class="verse-selector-label">اختر الآية التي تريد معرفة سبب نزولها:</label>
            <select id="asbabVerseSelect" class="verse-select" onchange="renderSelectedAsbabVerse()">
                ${cards.map((c, idx) => `
                    <option value="${idx}">${c.verseRef || ""} — ${c.topic || ""}</option>
                `).join("")}
            </select>
        </div>
        <div id="selectedAsbabDetail"></div>
    `;

    renderSelectedAsbabVerse();
}

function renderSelectedAsbabVerse() {
    const selectEl = document.getElementById("asbabVerseSelect");
    const detailEl = document.getElementById("selectedAsbabDetail");
    if (!selectEl || !detailEl || !currentSurah) return;

    const idx = parseInt(selectEl.value, 10) || 0;
    const item = currentSurah.asbabCards[idx];
    if (!item) return;

    const embedUrl = getYoutubeEmbedUrl(item.youtubeUrl);
    const videoHtml = embedUrl
        ? `
            <div class="video-box">
                <iframe src="${embedUrl}" title="شرح سبب نزول ${item.verseRef || "الآية"}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
        `
        : "";

    detailEl.innerHTML = `
        <div class="asbab-detail-card">
            <div class="asbab-top">
                <span class="card-tag" style="margin-bottom:0;">${item.verseRef || ""}</span>
                <strong style="font-size:0.95rem;color:var(--primary);">${item.topic || ""}</strong>
            </div>
            <div class="asbab-verse quran-text">${item.verseText || ""}</div>
            <div class="asbab-reason">${item.reason || ""}</div>
            <div class="asbab-source">المرجع: ${item.source || ""}</div>
            ${videoHtml}
        </div>
    `;
}

function renderSurahExamsSections() {
    const container = document.getElementById("surahCategoriesContainer");
    container.innerHTML = "";

    const orderedCategories = ["اختبارات الأرباع", "اختبارات الأحزاب", "الاختبارات الشاملة", "اختبارات أسباب النزول"];
    const shownNames = new Set();

    orderedCategories.forEach(catName => {
        const foundCat = currentSurah.categories.find(c => c.categoryName === catName);
        if (!foundCat || !foundCat.exams || foundCat.exams.length === 0) return;
        shownNames.add(catName);
        appendExamCategoryBlock(container, foundCat);
    });

    currentSurah.categories.forEach(cat => {
        if (shownNames.has(cat.categoryName) || !cat.exams || cat.exams.length === 0) return;
        appendExamCategoryBlock(container, cat);
    });

    if (currentSurah.comingSoonExams && currentSurah.comingSoonExams.length > 0) {
        const soonBanner = document.createElement("div");
        soonBanner.className = "section-banner";
        soonBanner.textContent = "نماذج قيد الإعداد";
        container.appendChild(soonBanner);

        const soonGrid = document.createElement("div");
        soonGrid.className = "models-grid";

        currentSurah.comingSoonExams.forEach(item => {
            const card = document.createElement("div");
            card.className = "model-card coming-soon";
            card.innerHTML = `
                <div>
                    <span class="card-tag">${item.tag || "قريباً بإذن الله"}</span>
                    <h3>${item.title}</h3>
                    <p class="card-desc">${item.description || ""}</p>
                </div>
                <div class="card-bottom">
                    <div class="card-stats">
                        <span>${item.statusLabel || "قيد الإعداد والإضافة"}</span>
                    </div>
                    <button type="button" class="btn btn-disabled" style="width: 100%;" disabled>
                        ${item.btnLabel || "قريباً بإذن الله"}
                    </button>
                </div>
            `;
            soonGrid.appendChild(card);
        });

        container.appendChild(soonGrid);
    }

    if (!container.innerHTML.trim()) {
        container.innerHTML = `<p style="text-align:center;color:var(--text-muted);">لا توجد اختبارات مضافة لهذه السورة بعد.</p>`;
    }
}

function appendExamCategoryBlock(container, cat) {
    const banner = document.createElement("div");
    banner.className = "section-banner";
    banner.textContent = cat.categoryName;
    container.appendChild(banner);

    const catGrid = document.createElement("div");
    catGrid.className = "models-grid";

    cat.exams.forEach(exam => {
        const bestScore = localStorage.getItem("best_" + exam.id);
        const card = document.createElement("div");
        card.className = "model-card";

        let bestHtml = "";
        if (bestScore !== null) {
            bestHtml = `<div class="best-score-badge">أعلى درجة محققة: ${bestScore} / ${exam.totalPoints}</div>`;
        }

        card.innerHTML = `
            <div>
                <span class="card-tag">${exam.tag || cat.categoryName}</span>
                <h3>${exam.title}</h3>
                <p class="card-desc">${exam.description || ""}</p>
            </div>
            <div class="card-bottom">
                <div class="card-stats">
                    <span>عدد الأسئلة: <strong>${exam.questionsCount}</strong></span>
                    <span>الدرجة الكلية: <strong>${exam.totalPoints}</strong></span>
                </div>
                ${bestHtml}
                <button type="button" class="btn btn-primary" style="width: 100%;" onclick="startExam('${exam.id}')">
                    ابدأ الاختبار الآن
                </button>
            </div>
        `;
        catGrid.appendChild(card);
    });

    container.appendChild(catGrid);
}

function openSurah(surahId, mode = null) {
    currentSurah = SURAHS_DATA.find(s => s.surahId === surahId);
    if (!currentSurah) return;

    currentStory = null;
    currentSurahMode = mode;
    document.getElementById("selectedSurahTitle").textContent = currentSurah.surahName;

    const toolbar = document.querySelector("#surahExamsView .surah-toolbar");
    const container = document.getElementById("surahCategoriesContainer");

    const hasAsbabCards = currentSurah.asbabCards && currentSurah.asbabCards.length > 0;

    if (!mode && hasAsbabCards) {
        document.getElementById("selectedSurahDesc").textContent = "اختر القسم المطلوب داخل السورة";
        toolbar.innerHTML = `
            <button type="button" class="btn btn-outline" onclick="openTrack('quran')">← القرءان الكريم</button>
            <button type="button" class="btn btn-outline" onclick="goSurahsHome()">← كل الأقسام</button>
        `;
        container.innerHTML = `
            <div class="hub-grid">
                <div class="hub-card">
                    <div>
                        <span class="card-tag">الاختبارات</span>
                        <h3>اختبارات</h3>
                        <p class="card-desc">اختبارات الأرباع والأحزاب والاختبارات الشاملة الخاصة بـ ${currentSurah.surahName}.</p>
                    </div>
                    <button type="button" class="btn btn-primary" style="width:100%;" onclick="openSurah('${currentSurah.surahId}', 'exams')">
                        دخول الاختبارات
                    </button>
                </div>
                <div class="hub-card">
                    <div>
                        <span class="card-tag">أسباب النزول</span>
                        <h3>أسباب النزول</h3>
                        <p class="card-desc">اختر الآية لمعرفة سبب نزولها والمرجع والفيديو التوضيحي إن وُجد.</p>
                    </div>
                    <button type="button" class="btn btn-primary" style="width:100%;" onclick="openSurah('${currentSurah.surahId}', 'asbab')">
                        دخول أسباب النزول
                    </button>
                </div>
            </div>
        `;
    } else if (mode === "asbab") {
        document.getElementById("selectedSurahDesc").textContent = "أسباب نزول آيات السورة";
        toolbar.innerHTML = `
            <button type="button" class="btn btn-outline" onclick="openSurah('${currentSurah.surahId}', null)">← العودة لاختيار القسم</button>
            <button type="button" class="btn btn-outline" onclick="goSurahsHome()">← كل الأقسام</button>
        `;
        renderAsbabVersePicker(currentSurah.asbabCards);
    } else {
        document.getElementById("selectedSurahDesc").textContent = "اختر النموذج المطلوب لبدء الاختبار التفاعلي";
        toolbar.innerHTML = hasAsbabCards
            ? `
                <button type="button" class="btn btn-outline" onclick="openSurah('${currentSurah.surahId}', null)">← العودة لاختيار القسم</button>
                <button type="button" class="btn btn-outline" onclick="goSurahsHome()">← كل الأقسام</button>
            `
            : `
                <button type="button" class="btn btn-outline" onclick="openTrack('quran')">← القرءان الكريم</button>
                <button type="button" class="btn btn-outline" onclick="goSurahsHome()">← كل الأقسام</button>
            `;
        renderSurahExamsSections();
    }

    setActiveView("surahExamsView");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function backToSelectedSurah() {
    if (currentSurah) {
        openSurah(currentSurah.surahId, currentSurahMode);
    } else if (currentStory && currentTrack) {
        openTrack(currentTrack.id, currentStory.id);
    } else if (currentTrack) {
        openTrack(currentTrack.id);
    } else {
        goSurahsHome();
    }
}

function findExamById(examId) {
    for (const s of SURAHS_DATA) {
        for (const c of (s.categories || [])) {
            const found = (c.exams || []).find(e => e.id === examId);
            if (found) return found;
        }
        for (const ex of (s.extraExams || [])) {
            if (ex.id === examId) return ex;
        }
    }
    return null;
}

function startExam(examId) {
    currentExam = findExamById(examId);
    if (!currentExam) return;

    userAnswers = {};
    isSubmitted = false;
    filterErrorsOnly = false;

    const nameInput = document.getElementById("studentName");
    if (nameInput) {
        nameInput.value = "";
        nameInput.classList.remove("unanswered-alert");
    }

    setActiveView("examView");
    document.getElementById("resultPanel").style.display = "none";
    document.getElementById("submitArea").style.display = "block";
    document.getElementById("copyFeedback").textContent = "";

    document.getElementById("examTitle").textContent = currentExam.title;
    document.getElementById("examMeta").textContent = `${currentExam._surahName || ""} • ${currentExam.tag || ""} • ${currentExam.questionsCount} سؤالاً • الدرجة الكلية: ${currentExam.totalPoints}`;

    renderQuestions();
    updateProgress();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestions() {
    const container = document.getElementById("questionsContainer");
    container.innerHTML = "";

    currentExam.sections.forEach(sec => {
        const banner = document.createElement("div");
        banner.className = "section-banner";
        banner.textContent = sec.title;
        container.appendChild(banner);

        sec.questions.forEach((q, idx) => {
            const card = document.createElement("div");
            card.className = "question-card";
            card.id = "card_" + q.id;

            let noteHtml = q.note ? `<div class="q-note">${q.note}</div>` : "";
            let bodyHtml = "";

            if (q.type === "mcq") {
                bodyHtml = `<div class="options-list">`;
                q.options.forEach((opt, oIdx) => {
                    bodyHtml += `
                        <label class="option-item" id="opt_${q.id}_${oIdx}" onclick="selectMcq('${q.id}', ${oIdx})">
                            <input type="radio" name="${q.id}" value="${oIdx}">
                            <span class="option-letter">(${LETTERS[oIdx]})</span>
                            <span class="quran-text">${opt}</span>
                        </label>
                    `;
                });
                bodyHtml += `</div>`;
            } else if (q.type === "grid") {
                bodyHtml = `<div class="grid-wrapper"><table class="grid-table"><thead><tr><th>${q.corner}</th>`;
                q.cols.forEach(c => {
                    bodyHtml += `<th class="quran-text" style="font-size:1.05rem;">${c}</th>`;
                });
                bodyHtml += `</tr></thead><tbody>`;

                q.rows.forEach((r, rIdx) => {
                    bodyHtml += `<tr id="row_${q.id}_${rIdx}"><td class="quran-text" style="font-size:1.12rem;">${r.text}</td>`;
                    q.cols.forEach((_, cIdx) => {
                        bodyHtml += `
                            <td class="radio-cell" onclick="selectGrid('${q.id}', ${rIdx}, ${cIdx})">
                                <input type="radio" name="${q.id}_r${rIdx}" id="radio_${q.id}_${rIdx}_${cIdx}" value="${cIdx}">
                            </td>
                        `;
                    });
                    bodyHtml += `</tr>`;
                });
                bodyHtml += `</tbody></table></div>`;
            }

            card.innerHTML = `
                <div class="q-header">
                    <div class="q-title"><span class="q-num">${idx + 1}- </span><span class="quran-text">${q.text}</span></div>
                    <span class="q-pts">${q.pts} ${q.pts === 1 ? "درجة" : q.pts === 2 ? "درجتان" : "درجات"}</span>
                </div>
                ${noteHtml}
                ${bodyHtml}
                <div class="feedback-box" id="fb_${q.id}"></div>
            `;
            container.appendChild(card);
        });
    });
}

function selectMcq(qId, optIdx) {
    if (isSubmitted) return;
    userAnswers[qId] = optIdx;

    const q = findQuestion(qId);
    q.options.forEach((_, idx) => {
        const el = document.getElementById(`opt_${qId}_${idx}`);
        if (el) {
            el.classList.toggle("selected", idx === optIdx);
            const inp = el.querySelector("input");
            if (inp) inp.checked = (idx === optIdx);
        }
    });
    updateProgress();
}

function selectGrid(qId, rIdx, cIdx) {
    if (isSubmitted) return;
    if (!userAnswers[qId]) userAnswers[qId] = {};
    userAnswers[qId][rIdx] = cIdx;

    const radio = document.getElementById(`radio_${qId}_${rIdx}_${cIdx}`);
    if (radio) radio.checked = true;
    updateProgress();
}

function findQuestion(qId) {
    for (const sec of currentExam.sections) {
        const found = sec.questions.find(q => q.id === qId);
        if (found) return found;
    }
    return null;
}

function updateProgress() {
    const totalQ = currentExam.questionsCount;
    let answered = 0;

    currentExam.sections.forEach(sec => {
        sec.questions.forEach(q => {
            if (q.type === "mcq") {
                if (userAnswers[q.id] !== undefined) answered++;
            } else if (q.type === "grid") {
                const ansObj = userAnswers[q.id] || {};
                if (Object.keys(ansObj).length === q.rows.length) answered++;
            }
        });
    });

    const pct = totalQ > 0 ? Math.round((answered / totalQ) * 100) : 0;
    document.getElementById("progressText").textContent = `تمت الإجابة على ${answered} من ${totalQ} (${pct}%)`;
    document.getElementById("progressFill").style.width = pct + "%";
}

function submitExam() {
    const nameInput = document.getElementById("studentName");
    const sName = nameInput ? nameInput.value.trim() : "";
    if (!sName) {
        alert("من فضلك اكتب اسم الطالب / المتسابق أولاً قبل اعتماد الإجابات.");
        if (nameInput) {
            nameInput.focus();
            nameInput.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
    }

    let firstMissingElement = null;
    document.querySelectorAll(".unanswered-alert").forEach(el => el.classList.remove("unanswered-alert"));

    currentExam.sections.forEach(sec => {
        sec.questions.forEach(q => {
            const card = document.getElementById("card_" + q.id);
            let questionComplete = true;

            if (q.type === "mcq") {
                if (userAnswers[q.id] === undefined) questionComplete = false;
            } else if (q.type === "grid") {
                const ansObj = userAnswers[q.id] || {};
                for (let rIdx = 0; rIdx < q.rows.length; rIdx++) {
                    if (ansObj[rIdx] === undefined) {
                        questionComplete = false;
                        break;
                    }
                }
            }

            if (!questionComplete) {
                if (card) card.classList.add("unanswered-alert");
                if (!firstMissingElement) firstMissingElement = card;
            }
        });
    });

    if (firstMissingElement) {
        alert("لا يمكن اعتماد الإجابات قبل الإجابة على جميع الأسئلة وجميع صفوف الجداول.");
        firstMissingElement.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
    }

    isSubmitted = true;
    let earnedScore = 0;

    currentExam.sections.forEach(sec => {
        sec.questions.forEach(q => {
            const card = document.getElementById("card_" + q.id);
            const fb = document.getElementById("fb_" + q.id);
            let isQuestionFullyCorrect = false;

            if (q.type === "mcq") {
                const userAns = userAnswers[q.id];
                isQuestionFullyCorrect = (userAns === q.correct);
                if (isQuestionFullyCorrect) earnedScore += q.pts;

                q.options.forEach((_, idx) => {
                    const el = document.getElementById(`opt_${q.id}_${idx}`);
                    if (!el) return;
                    if (idx === q.correct) el.classList.add("is-correct");
                    else if (idx === userAns && userAns !== q.correct) el.classList.add("is-wrong");
                });
            } else if (q.type === "grid") {
                const ansObj = userAnswers[q.id] || {};
                let correctRows = 0;
                q.rows.forEach((r, rIdx) => {
                    const rowEl = document.getElementById(`row_${q.id}_${rIdx}`);
                    const uCol = ansObj[rIdx];
                    if (uCol === r.correct) {
                        correctRows++;
                        if (rowEl) rowEl.classList.add("row-correct");
                    } else {
                        if (rowEl) rowEl.classList.add("row-wrong");
                        const corrInput = document.getElementById(`radio_${q.id}_${rIdx}_${r.correct}`);
                        if (corrInput && corrInput.parentElement && !corrInput.parentElement.querySelector(".corr-mark")) {
                            corrInput.parentElement.innerHTML += ` <span class="corr-mark" style="color:var(--success);font-weight:800;">✓</span>`;
                        }
                    }
                });

                const rowPts = (correctRows / q.rows.length) * q.pts;
                earnedScore += rowPts;
                isQuestionFullyCorrect = (correctRows === q.rows.length);
            }

            if (card) card.classList.add(isQuestionFullyCorrect ? "correct-card" : "wrong-card");
            if (fb) {
                fb.classList.add("show", isQuestionFullyCorrect ? "ok" : "err");
                fb.textContent = (isQuestionFullyCorrect ? "✓ إجابة صحيحة — " : "✗ راجع الموضع الصحيح — ") + q.ref;
            }
        });
    });

    earnedScore = Math.round(earnedScore * 10) / 10;
    const prevBest = parseFloat(localStorage.getItem("best_" + currentExam.id) || "0");
    if (earnedScore > prevBest) {
        localStorage.setItem("best_" + currentExam.id, earnedScore);
    }

    const pct = Math.round((earnedScore / currentExam.totalPoints) * 100);
    let gradeMsg = "تحتاج إلى مزيد من المراجعة والتثبيت، واصل الاجتهاد!";
    if (pct >= 90) gradeMsg = "ممتاز! حفظ متقن ومبارك، ثبته الله في صدرك.";
    else if (pct >= 75) gradeMsg = "جيد جداً! مستوى متميز مع القليل من المراجعة.";
    else if (pct >= 60) gradeMsg = "جيد! راجع مواضع المتشابهات لرفع الإتقان.";

    document.getElementById("scoreValue").textContent = earnedScore;
    document.getElementById("scoreTotal").textContent = `/ ${currentExam.totalPoints}`;
    document.getElementById("resultGrade").textContent = `${gradeMsg} (${pct}%)`;
    document.getElementById("resultStudentName").textContent = `اسم الطالب: ${sName}`;
    document.getElementById("resultSummary").textContent = `${currentExam._surahName || ""} — ${currentExam.title} (${currentExam.tag || ""})`;

    document.getElementById("resultPanel").style.display = "block";
    document.getElementById("submitArea").style.display = "none";
    window.scrollTo({ top: 0, behavior: "smooth" });

    sendResultToGoogleSheet({
        studentName: sName,
        examTitle: `${currentExam._surahName || ""} - ${currentExam.title} (${currentExam.tag || ""})`,
        score: earnedScore,
        totalPoints: currentExam.totalPoints,
        percentage: pct
    });
}

function sendResultToGoogleSheet(payload) {
    if (!GOOGLE_SHEET_URL || GOOGLE_SHEET_URL === "ضع_رابط_جوجل_شيت_هنا") return;

    fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    }).catch(err => console.error("Sheet sync error:", err));
}

function toggleErrorFilter() {
    filterErrorsOnly = !filterErrorsOnly;
    const btn = document.getElementById("filterErrorsBtn");
    btn.textContent = filterErrorsOnly ? "عرض جميع الأسئلة" : "عرض الأخطاء فقط للمراجعة";

    document.querySelectorAll(".question-card").forEach(card => {
        if (filterErrorsOnly && card.classList.contains("correct-card")) {
            card.classList.add("hidden-by-filter");
        } else {
            card.classList.remove("hidden-by-filter");
        }
    });
}

function copyResultForSupervisor() {
    const nameInput = document.getElementById("studentName");
    const sName = (nameInput ? nameInput.value.trim() : "") || "غير محدد";
    const score = document.getElementById("scoreValue").textContent;
    const total = currentExam.totalPoints;
    const pct = Math.round((parseFloat(score) / total) * 100);

    const msg = `أكاديمية الأمل لتحفيظ القرءان وعلوم القرءان\n` +
                `منصة اختبارات القرءان الكريم\n` +
                `--------------------------\n` +
                `الاسم: ${sName}\n` +
                `السورة: ${currentExam._surahName || ""}\n` +
                `الاختبار: ${currentExam.title} (${currentExam.tag || ""})\n` +
                `الدرجة: ${score} من ${total} (${pct}%)`;

    navigator.clipboard.writeText(msg).then(() => {
        document.getElementById("copyFeedback").textContent = "✓ تم نسخ النتيجة بنجاح! يمكنك لصقها وإرسالها للمشرف الآن.";
    });
}

function retryExam() {
    startExam(currentExam.id);
}

loadPlatformData();