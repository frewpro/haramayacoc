let db = JSON.parse(localStorage.getItem('hvd_exam_db')) || INITIAL_EXAM_DATA;
let currentExam = null;
let currentIdx = 0;
let answers = [];
let flags = [];
let time = 0;
let isReviewMode = false;
let timerInterval;

// Helper function to manage overlay visibility with transitions
function toggleOverlay(overlayId, show) {
    const overlay = document.getElementById(overlayId);
    if (show) {
        overlay.style.display = 'flex'; // Make it visible for layout
        overlay.offsetWidth; // Force reflow to ensure transition applies
        overlay.classList.add('show');
    } else {
        overlay.classList.remove('show');
        overlay.addEventListener('transitionend', function handler() {
            overlay.style.display = 'none';
            overlay.removeEventListener('transitionend', handler);
        }, { once: true });
    }
}

function validatePortalAccess() {
    const input = document.getElementById('hub-input').value.trim();
    const error = document.getElementById('hub-error');

    // Admin Bypass: Redirect to admin panel
    if (input.toUpperCase() === 'ADMINFAFI') {
        // Clear any half-finished student session before going to admin
        localStorage.removeItem('hvd_active_session');
        window.location.href = 'admin.html';
        return;
    }

    if (input === db.portal.hubCode) {
        toggleOverlay('portal-gate', false); // Hide portal gate with transition
        document.getElementById('exam-portal').style.display = 'grid';
        document.getElementById('logout-btn').style.display = 'block';
        initPortal();
    } else {
        error.style.display = 'block';
    }
}

function goBackToGate() {
    document.getElementById('exam-portal').style.display = 'none';
    toggleOverlay('portal-gate', true); // Show portal gate with transition
    document.getElementById('logout-btn').style.display = 'none';
}

function initPortal() {
    document.getElementById('portal-title').innerText = db.portal.welcomeTitle;
    document.getElementById('portal-msg').innerText = db.portal.welcomeMsg;
    const grid = document.getElementById('portal-grid');
    grid.innerHTML = '';

    db.exams.forEach(exam => {
        const card = document.createElement('div');
        card.className = 'stat-card';
        card.onclick = () => openGate(exam.id);
        card.innerHTML = `
            <div class="card-accent-bar"></div>
            <div class="card-inner">
                <h3>${exam.title}</h3>
                <div class="portal-meta">
                    <div class="portal-meta-item">
                        <i class="fas fa-question-circle"></i>
                        <span>${exam.questions.length} Questions</span>
                    </div>
                    <div class="portal-meta-item">
                        <i class="fas fa-clock"></i>
                        <span>${Math.floor(exam.timer / 60)} Minutes Duration</span>
                    </div>
                </div>
            </div>
            <button class="btn btn-primary portal-btn">
                <span>Start Assessment</span>
                <i class="fas fa-chevron-right"></i>
            </button>
        `;
        grid.appendChild(card);
    });
}

function openGate(examId) {
    currentExam = db.exams.find(e => e.id === examId);
    document.getElementById('selected-exam-name').innerText = currentExam.title;
    toggleOverlay('access-gate', true); // Show access gate with transition
}

function closeGate() {
    toggleOverlay('access-gate', false); // Hide access gate with transition
    document.getElementById('access-error').style.display = 'none';
}

function validateAccess() {
    const input = document.getElementById('access-input').value.toUpperCase().trim();
    const error = document.getElementById('access-error');
    const used = JSON.parse(localStorage.getItem('hvd_used_codes') || "[]");
    error.style.display = 'none'; // Hide previous error on new attempt

    if (input === 'ADMINFAFI' || (currentExam.codes.includes(input) && !used.includes(input))) {
        localStorage.setItem('hvd_active_session', input);
        startExam();
    } else {
        error.style.display = 'block';
    }
}

function startExam() {
    toggleOverlay('access-gate', false); // Hide access gate with transition
    document.getElementById('exam-portal').style.display = 'none';
    document.getElementById('main-ui').style.display = 'grid';
    document.getElementById('timer').style.display = 'block';

    time = currentExam.timer;
    answers = new Array(currentExam.questions.length).fill(null);
    flags = new Array(currentExam.questions.length).fill(false);
    init();
}

function init() {
    const grid = document.getElementById('nav-grid');
    grid.innerHTML = '';
    currentExam.questions.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'nav-dot';
        dot.id = `nav-${i}`;
        dot.innerText = i + 1;
        dot.onclick = () => renderQuestion(i);
        grid.appendChild(dot);
    });
    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
    renderQuestion(0);
}

function updateTimer() {
    const m = Math.floor(time / 60);
    const s = time % 60;
    document.getElementById('timer').innerText = `Time Remaining: ${m}:${s < 10 ? '0' : ''}${s}`;
    if (time <= 0) {
        clearInterval(timerInterval);
        finishExam();
    }
    time--;
}

function renderQuestion(idx) {
    currentIdx = idx;
    const q = currentExam.questions[idx];
    
    const questionContentArea = document.getElementById('question-content-area');
    if (questionContentArea) {
        questionContentArea.classList.remove('show'); // Start fade out
        setTimeout(() => { // Small delay to allow fade-out before new content renders
            document.getElementById('q-label').innerText = `QUESTION ${idx + 1} OF ${currentExam.questions.length}`;
            document.getElementById('q-text').innerText = q.q;
            
            const list = document.getElementById('options-list');
            list.innerHTML = '';
            q.options.forEach((opt, i) => {
                const li = document.createElement('li');
                li.className = `option-item ${answers[idx] === i ? 'selected' : ''}`;
                if (!isReviewMode) li.onclick = () => selectOption(i);
                li.innerHTML = `<input type="radio" name="opt" ${answers[idx] === i ? 'checked' : ''} ${isReviewMode ? 'disabled' : ''}><span>${opt}</span>`;
                if (isReviewMode) {
                    if (i === q.c) li.style.borderColor = 'var(--success)';
                    if (answers[idx] === i && i !== q.c) li.style.borderColor = 'var(--error)';
                }
                list.appendChild(li);
            });

            const flagBtn = document.getElementById('flag-btn');
            if (isReviewMode) flagBtn.style.display = 'none';
            else {
                flagBtn.style.display = 'inline-block'; 
                flagBtn.className = `btn btn-flag ${flags[idx] ? 'active' : ''}`;
                flagBtn.innerHTML = flags[idx] ? '<i class="fas fa-flag"></i> Flagged' : '<i class="far fa-flag"></i> Flag for Review';
            }
            document.querySelectorAll('.nav-dot').forEach(d => d.classList.remove('active'));
            document.getElementById(`nav-${idx}`).classList.add('active');
            const fb = document.getElementById('feedback-box');
            if (isReviewMode) {
                fb.style.display = 'block';
                const isCorrect = answers[idx] === q.c;
                fb.className = `feedback ${isCorrect ? 'correct' : 'wrong'}`;
                fb.innerHTML = `<strong>${isCorrect ? "Correct!" : "Incorrect."}</strong><br>
                                <div class="explanation-text">${q.exp || "Explanation provided."}</div>`;
            } else fb.style.display = 'none';

            updateProgress();
            document.getElementById('prev-btn').style.visibility = (idx === 0) ? 'hidden' : 'visible';
            document.getElementById('next-btn').style.visibility = (idx === currentExam.questions.length - 1) ? 'hidden' : 'visible';

            questionContentArea.classList.add('show'); // Fade in new content
        }, 100); // Short delay to allow the fade-out to be visible
    }
}

function selectOption(optIdx) {
    answers[currentIdx] = optIdx;
    document.getElementById(`nav-${currentIdx}`).classList.add('answered');
    renderQuestion(currentIdx);
}

function toggleFlag() {
    flags[currentIdx] = !flags[currentIdx];
    const dot = document.getElementById(`nav-${currentIdx}`);
    if (flags[currentIdx]) dot.classList.add('flagged');
    else dot.classList.remove('flagged');
    renderQuestion(currentIdx);
}

function changeQ(dir) {
    const newIdx = currentIdx + dir;
    if (newIdx >= 0 && newIdx < currentExam.questions.length) renderQuestion(newIdx);
}

function updateProgress() {
    const answeredCount = answers.filter(a => a !== null).length;
    const percent = Math.round((answeredCount / currentExam.questions.length) * 100);
    document.getElementById('progress-fill').style.width = percent + '%';
    document.getElementById('progress-text').innerText = `${percent}% Completed`;
}

function finishExam() {
    if (!isReviewMode && !confirm("Confirm final submission?")) return;
    clearInterval(timerInterval);
    const activeCode = localStorage.getItem('hvd_active_session');
    if (activeCode && activeCode !== 'ADMINFAFI') {
        const used = JSON.parse(localStorage.getItem('hvd_used_codes') || "[]");
        used.push(activeCode);
        localStorage.setItem('hvd_used_codes', JSON.stringify(used));
    }
    let correct = 0;
    currentExam.questions.forEach((q, i) => {
        if (answers[i] === q.c) correct++;
        document.getElementById(`nav-${i}`).className = `nav-dot ${answers[i] === q.c ? 'correct' : 'wrong'}`;
    });
    document.getElementById('score-text').innerText = `Result: ${correct}/${currentExam.questions.length} (${((correct/currentExam.questions.length)*100).toFixed(1)}%)`;
    toggleOverlay('result-screen', true); // Show result screen with transition
}

function startReview() { isReviewMode = true; toggleOverlay('result-screen', false); document.getElementById('timer').innerText = "REVIEW MODE"; renderQuestion(0); }

function logoutStudent() {
    if (confirm("Are you sure you want to exit the hub? If an exam is in progress, your progress will be lost.")) {
        localStorage.removeItem('hvd_active_session');
        location.reload();
    }
}

// New: Back to Hub button during Exam/Review
function backToHub() {
    if (isReviewMode || confirm("Return to Hub? Your current progress will be lost.")) {
        clearInterval(timerInterval);
        isReviewMode = false;
        document.getElementById('main-ui').style.display = 'none';
        toggleOverlay('result-screen', false); // Hide result screen with transition
        document.getElementById('timer').style.display = 'none';
        document.getElementById('exam-portal').style.display = 'grid';
    }
}

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('hvd_theme', isDark ? 'dark' : 'light');
    updateThemeUI();
}

function updateThemeUI() {
    const icon = document.querySelector('#theme-toggle i');
    if (icon) {
        icon.className = document.body.classList.contains('dark-mode') ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Initialize theme before DOM load to prevent flicker
(function() {
    if (localStorage.getItem('hvd_theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }
})();

window.onload = () => {
    updateThemeUI();
    /* Portal logic handled by hub gate */
};