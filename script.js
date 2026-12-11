// ضعي هنا رابط Web App URL الذي نسختيه من Google Apps Script
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbw56Kqcam7NFmT8dFcDpg5h4C1pOalwwl_fgE4zOzN1zbJGuZ9E3jcxtXSdW1sbGKbm/exec";

let EXAMS_DATA = [];
let currentExam = null;
let userAnswers = {};
let isSubmitted = false;
let filterErrorsOnly = false;
const LETTERS = ["أ", "ب", "ج", "د"];

// تحميل قائمة الاختبارات وملفات الـ JSON تلقائياً
async function loadAllExams() {
    const grid = document.getElementById("modelsGrid");
    grid.innerHTML = `<p style="text-align:center;color:var(--text-muted);">جاري تحميل الاختبارات...</p>`;

    try {
        const listRes = await fetch("exams-list.json");
        const files = await listRes.json();

        const loaded = [];
        for (const file of files) {
            const res = await fetch(file);
            const examObj = await res.json();
            loaded.push(examObj);
        }

        // بطاقة الحزب الثامن القادمة تلقائياً
        loaded.push({
            id: "model-hizb-8",
            tag: "الحزب الثامن (قريباً)",
            title: "نموذج الحزب الثامن — سورة آل عمران والنساء",
            description: "سيتم تفعيل هذا الاختبار فور نزول نموذج الأسئلة الخاص بالحزب الثامن بإذن الله.",
            totalPoints: 0,
            questionsCount: 0,
            upcoming: true,
            sections: []
        });

        EXAMS_DATA = loaded;
        renderHome();
    } catch (err) {
        grid.innerHTML = `<p style="text-align:center;color:var(--error);">تعذر تحميل ملفات الاختبارات. تأكد من رفع الملفات على الاستضافة أو تشغيل Live Server.</p>`;
        console.error(err);
    }
}

function renderHome() {
    const grid = document.getElementById("modelsGrid");
    grid.innerHTML = "";

    EXAMS_DATA.forEach(exam => {
        const bestScore = localStorage.getItem("best_" + exam.id);
        const card = document.createElement("div");
        card.className = "model-card" + (exam.upcoming ? " upcoming" : "");

        let bestHtml = "";
        if (bestScore !== null && !exam.upcoming) {
            bestHtml = `<div class="best-score-badge">أعلى درجة محققة: ${bestScore} / ${exam.totalPoints}</div>`;
        }

        card.innerHTML = `
            <div>
                <span class="card-tag">${exam.tag}</span>
                <h3>${exam.title}</h3>
                <p style="color: var(--text-muted); font-size: 0.92rem;">${exam.description}</p>
            </div>
            <div>
                ${!exam.upcoming ? `
                    <div class="card-stats">
                        <span>عدد الأسئلة: <strong>${exam.questionsCount}</strong></span>
                        <span>الدرجة الكلية: <strong>${exam.totalPoints}</strong></span>
                    </div>
                    ${bestHtml}
                    <button class="btn btn-primary" style="width: 100%;" onclick="startExam('${exam.id}')">
                        ابدأ الاختبار الآن
                    </button>
                ` : `
                    <div class="card-stats">
                        <span>قيد الإعداد والإضافة</span>
                    </div>
                    <button class="btn" style="width: 100%;" disabled>قريباً بإذن الله</button>
                `}
            </div>
        `;
        grid.appendChild(card);
    });
}

function goHome() {
    document.getElementById("examView").classList.remove("active");
    document.getElementById("homeView").classList.add("active");
    document.getElementById("headerActions").style.display = "none";
    renderHome();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function startExam(examId) {
    currentExam = EXAMS_DATA.find(e => e.id === examId);
    if (!currentExam || currentExam.upcoming) return;

    userAnswers = {};
    isSubmitted = false;
    filterErrorsOnly = false;

    document.getElementById("homeView").classList.remove("active");
    document.getElementById("examView").classList.add("active");
    document.getElementById("headerActions").style.display = "block";
    document.getElementById("resultPanel").style.display = "none";
    document.getElementById("submitArea").style.display = "block";
    document.getElementById("copyFeedback").textContent = "";

    document.getElementById("examTitle").textContent = currentExam.title;
    document.getElementById("examMeta").textContent = `${currentExam.tag} • ${currentExam.questionsCount} سؤالاً • الدرجة الكلية: ${currentExam.totalPoints}`;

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
    let totalQ = currentExam.questionsCount;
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

    const pct = Math.round((answered / totalQ) * 100);
    document.getElementById("progressText").textContent = `تمت الإجابة على ${answered} من ${totalQ} (${pct}%)`;
    document.getElementById("progressFill").style.width = pct + "%";
}

function submitExam() {
    // 1. التحقق من اسم الطالب
    const nameInput = document.getElementById("studentName");
    const sName = nameInput.value.trim();
    if (!sName) {
        alert("من فضلك اكتب اسم الطالب / المتسابق أولاً قبل اعتماد الإجابات.");
        nameInput.focus();
        nameInput.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
    }

    // 2. التحقق من إجابة جميع الأسئلة وكل صفوف الجداول
    let firstMissingElement = null;

    // إزالة أي تمييز قديم لأسئلة ناقصة
    document.querySelectorAll(".unanswered-alert").forEach(el => el.classList.remove("unanswered-alert"));

    currentExam.sections.forEach(sec => {
        sec.questions.forEach(q => {
            const card = document.getElementById("card_" + q.id);
            let questionComplete = true;

            if (q.type === "mcq") {
                if (userAnswers[q.id] === undefined) {
                    questionComplete = false;
                }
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
                card.classList.add("unanswered-alert");
                if (!firstMissingElement) {
                    firstMissingElement = card;
                }
            }
        });
    });

    if (firstMissingElement) {
        alert("لا يمكن اعتماد الإجابات قبل الإجابة على جميع الأسئلة وجميع صفوف الجداول.");
        firstMissingElement.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
    }

    // 3. بدء التصحيح بعد التأكد من اكتمال كل الخانات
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
                        rowEl.classList.add("row-correct");
                    } else {
                        rowEl.classList.add("row-wrong");
                        const corrInput = document.getElementById(`radio_${q.id}_${rIdx}_${r.correct}`);
                        if (corrInput && corrInput.parentElement) {
                            corrInput.parentElement.innerHTML += ` <span style="color:var(--success);font-weight:800;">✓</span>`;
                        }
                    }
                });

                const rowPts = (correctRows / q.rows.length) * q.pts;
                earnedScore += rowPts;
                isQuestionFullyCorrect = (correctRows === q.rows.length);
            }

            card.classList.add(isQuestionFullyCorrect ? "correct-card" : "wrong-card");
            fb.classList.add("show", isQuestionFullyCorrect ? "ok" : "err");
            fb.textContent = (isQuestionFullyCorrect ? "✓ إجابة صحيحة — " : "✗ راجع الموضع الصحيح — ") + q.ref;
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
    document.getElementById("resultSummary").textContent = `الاختبار: ${currentExam.title} — ${currentExam.tag}`;

    document.getElementById("resultPanel").style.display = "block";
    document.getElementById("submitArea").style.display = "none";
    window.scrollTo({ top: 0, behavior: "smooth" });

    sendResultToGoogleSheet({
        studentName: sName,
        examTitle: `${currentExam.title} (${currentExam.tag})`,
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
    const sName = document.getElementById("studentName").value.trim() || "غير محدد";
    const score = document.getElementById("scoreValue").textContent;
    const total = currentExam.totalPoints;
    const pct = Math.round((parseFloat(score) / total) * 100);

    const msg = `أكاديمية الأمل لتحفيظ القرءان وعلوم القرءان\n` +
                `منصة اختبارات القرأن الكريم\n` +
                `--------------------------\n` +
                `الاسم: ${sName}\n` +
                `الاختبار: ${currentExam.title} (${currentExam.tag})\n` +
                `الدرجة: ${score} من ${total} (${pct}%)`;

    navigator.clipboard.writeText(msg).then(() => {
        document.getElementById("copyFeedback").textContent = "✓ تم نسخ النتيجة بنجاح! يمكنك لصقها وإرسالها للمشرف الآن.";
    });
}

function retryExam() {
    startExam(currentExam.id);
}

// تشغيل تحميل الاختبارات عند فتح الصفحة
loadAllExams();
