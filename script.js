// ضعي هنا رابط Web App URL الذي نسختيه من Google Apps Script
const GOOGLE_SHEET_URL = "ضع_رابط_جوجل_شيت_هنا";

let SURAHS_DATA = [];
let currentSurah = null;
let currentExam = null;
let userAnswers = {};
let isSubmitted = false;
let filterErrorsOnly = false;
let activeViewId = "surahsView";
const LETTERS = ["أ", "ب", "ج", "د"];

async function loadPlatformData() {
    const grid = document.getElementById("surahsGrid");
    grid.innerHTML = `<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;">جاري تحميل السور والاختبارات...</p>`;

    try {
        const listRes = await fetch("exams-list.json");
        const surahsConfig = await listRes.json();

        const loadedSurahs = [];

        for (const surah of surahsConfig) {
            const loadedCategories = [];
            let surahExamsCount = 0;

            for (const cat of (surah.categories || [])) {
                const examsInCat = [];
                for (const file of (cat.files || [])) {
                    const res = await fetch(file);
                    const examObj = await res.json();
                    examObj._categoryName = cat.categoryName;
                    examObj._surahName = surah.surahName;
                    examsInCat.push(examObj);
                    surahExamsCount++;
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
                comingSoonExams: surah.comingSoonExams || [],
                examsCount: surahExamsCount,
                categories: loadedCategories
            });
        }

        SURAHS_DATA = loadedSurahs;
        renderSurahsHome();
    } catch (err) {
        grid.innerHTML = `<p style="text-align:center;color:var(--error);grid-column:1/-1;">تعذر تحميل بيانات السور والاختبارات. تأكد من رفع الملفات على الاستضافة.</p>`;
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
        backBtn.textContent = "← كل السور";
    } else if (viewId === "examView") {
        headerActions.style.display = "block";
        backBtn.textContent = `← ${currentSurah ? currentSurah.surahName : "اختبارات السورة"}`;
    }
}

function handleHeaderBack() {
    if (activeViewId === "examView") {
        backToSelectedSurah();
    } else if (activeViewId === "surahExamsView") {
        goSurahsHome();
    }
}

function renderSurahsHome() {
    const grid = document.getElementById("surahsGrid");
    grid.innerHTML = "";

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
                    <span>الاختبارات المتاحة: <strong>${surah.examsCount}</strong></span>
                    <span>الأقسام: <strong>${surah.categories.length}</strong></span>
                </div>
                <button type="button" class="btn btn-primary" style="width: 100%;" onclick="openSurah('${surah.surahId}')">
                    عرض اختبارات السورة
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function goSurahsHome() {
    currentSurah = null;
    currentExam = null;
    setActiveView("surahsView");
    renderSurahsHome();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSurah(surahId) {
    currentSurah = SURAHS_DATA.find(s => s.surahId === surahId);
    if (!currentSurah) return;

    document.getElementById("selectedSurahTitle").textContent = currentSurah.surahName;
    document.getElementById("selectedSurahDesc").textContent = "اختر النموذج المطلوب لبدء الاختبار التفاعلي";

    const container = document.getElementById("surahCategoriesContainer");
    container.innerHTML = "";

    currentSurah.categories.forEach(cat => {
        if (!cat.exams || cat.exams.length === 0) return;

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

    setActiveView("surahExamsView");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function backToSelectedSurah() {
    if (currentSurah) {
        openSurah(currentSurah.surahId);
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
