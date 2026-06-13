let db = JSON.parse(localStorage.getItem('hvd_exam_db')) || INITIAL_EXAM_DATA;
let activeTab = 'dash';
let logs = JSON.parse(localStorage.getItem('hvd_admin_logs')) || [];

function saveDB() {
    localStorage.setItem('hvd_exam_db', JSON.stringify(db));
    addLog("Database updated.");
    setTab(activeTab);
}

function addLog(msg) {
    logs.unshift(`<i class="fas fa-info-circle"></i> [${new Date().toLocaleTimeString()}] ${msg}`);
    localStorage.setItem('hvd_admin_logs', JSON.stringify(logs.slice(0, 50)));
}

function setTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.admin-nav .btn').forEach(b => b.classList.remove('active'));
    document.getElementById(`btn-${tab}`).classList.add('active');
    const main = document.getElementById('admin-main');
    
    if (tab === 'dash') {
        const used = JSON.parse(localStorage.getItem('hvd_used_codes') || "[]");
        main.innerHTML = `<h2><i class="fas fa-tachometer-alt"></i> Overview Statistics</h2><div class="stats-grid">
            <div class="stat-card"><h3><i class="fas fa-book"></i> ${db.exams.length}</h3><p>Total Exams</p></div>
            <div class="stat-card"><h3><i class="fas fa-question-circle"></i> ${db.exams.reduce((a,b)=>a+b.questions.length,0)}</h3><p>Global Questions</p></div>
            <div class="stat-card"><h3><i class="fas fa-ticket-alt"></i> ${used.length}</h3><p>Redeemed Codes</p></div>
        </div>
        <div style="margin-top:30px; text-align:center;"><button class="btn btn-secondary" style="color:var(--brand-dark)" onclick="restoreSystemDefaults()"><i class="fas fa-sync"></i> Restore System Defaults</button></div>`;
    } else if (tab === 'exams') {
        main.innerHTML = `<h2><i class="fas fa-file-alt"></i> Exam Management</h2><button class="btn btn-primary" onclick="addExam()"><i class="fas fa-plus"></i> Create Exam</button>
            <div class="admin-table-container"><table class="admin-table">
            <thead><tr><th>Title</th><th>Questions</th><th>Time (Sec)</th><th>Codes</th><th>Action</th></tr></thead>
            <tbody>${db.exams.map((e,i)=>`<tr>
                <td><input class="q-edit-input" value="${e.title}" onchange="updateExam(${i},'title',this.value)"></td>
                <td>${e.questions.length} <button class="btn btn-secondary" style="padding:5px" onclick="manageQ(${i})"><i class="fas fa-edit"></i> Edit</button></td>
                <td><input type="number" class="q-edit-input" value="${e.timer}" onchange="updateExam(${i},'timer',parseInt(this.value))"></td>
                <td>${e.codes.length} <button class="btn btn-secondary" style="padding:5px" onclick="manageC(${i})"><i class="fas fa-key"></i> Codes</button></td>
                <td><button class="btn btn-secondary" onclick="delExam(${i})" style="color:var(--error)"><i class="fas fa-trash-alt"></i></button></td>
            </tr>`).join('')}</tbody></table></div>`;
    } else if (tab === 'portal') {
        main.innerHTML = `<h2><i class="fas fa-cogs"></i> Portal Customization</h2>
            <label>Portal Title</label><input class="q-edit-input" value="${db.portal.welcomeTitle}" onchange="db.portal.welcomeTitle=this.value;saveDB()"><br><br>
            <label>Hub Entry Password (Reusable)</label><input class="q-edit-input" value="${db.portal.hubCode || ''}" onchange="db.portal.hubCode=this.value;saveDB()"><br><br>
            <label>Welcome Message</label><textarea class="q-edit-input" style="height:100px" onchange="db.portal.welcomeMsg=this.value;saveDB()">${db.portal.welcomeMsg}</textarea>`;
    } else if (tab === 'logs') {
        main.innerHTML = `<h2><i class="fas fa-history"></i> Admin Activity</h2><div class="code-list">${logs.map(l=>`<div class="code-item">${l}</div>`).join('')}</div>`;
    }
}

function updateExam(i,k,v) { db.exams[i][k] = v; saveDB(); }
function addExam() { db.exams.push({ id:Date.now().toString(), title:"New Exam", timer:1800, passMark:70, allowReview:true, codes:[], questions:[] }); saveDB(); }
function delExam(i) { if(confirm("Delete entire exam?")) { db.exams.splice(i,1); saveDB(); } }

function manageQ(exIdx) {
    const exam = db.exams[exIdx];
    showModal(`Manage Exam: ${exam.title}`, `
        <div class="question-editor-container" style="max-height: 550px; overflow-y: auto; padding-right: 10px;">
            ${exam.questions.length === 0 ? '<p style="text-align:center; color:#888;">No questions added yet.</p>' : ''}
            ${exam.questions.map((q, qi) => `
                <div class="question-edit-card">
                    <div class="q-card-header">
                        <strong>Question ${qi + 1}</strong>
                        <button class="btn btn-secondary" style="padding:5px 10px; color:var(--error)" onclick="deleteQuestion(${exIdx}, ${qi})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                    <textarea class="q-edit-input" placeholder="Enter Question text..." onchange="db.exams[${exIdx}].questions[${qi}].q=this.value">${q.q}</textarea>
                    
                    <div class="options-edit-grid">
                        ${q.options.map((opt, oi) => `
                            <div class="opt-edit-row">
                                <input type="radio" name="correct_${qi}" ${q.c === oi ? 'checked' : ''} onchange="db.exams[${exIdx}].questions[${qi}].c=${oi}">
                                <input class="q-edit-input" value="${opt}" placeholder="Choice ${String.fromCharCode(65+oi)}" onchange="db.exams[${exIdx}].questions[${qi}].options[${oi}]=this.value">
                            </div>
                        `).join('')}
                    </div>
                    
                    <textarea class="q-edit-input" style="font-size:0.8rem" placeholder="Explanation for correct answer (shown during review)" onchange="db.exams[${exIdx}].questions[${qi}].exp=this.value">${q.exp || ''}</textarea>
                </div>
            `).join('')}
            <div class="add-q-footer">
                <button class="btn btn-primary" onclick="addQuestionToExam(${exIdx})">
                    <i class="fas fa-plus"></i> Add New Question Card
                </button>
            </div>
        </div>
    `);
}

function addQuestionToExam(exIdx) {
    db.exams[exIdx].questions.push({
        q: "", 
        options: ["", "", "", ""], 
        c: 0, 
        exp: ""
    });
    saveDB();
    manageQ(exIdx);
}

function deleteQuestion(exIdx, qi) {
    if(confirm("Delete this question card?")) {
        db.exams[exIdx].questions.splice(qi, 1);
        saveDB();
        manageQ(exIdx);
    }
}

function manageC(exIdx) {
    const exam = db.exams[exIdx];
    showModal(`<i class="fas fa-key"></i> Manage Codes: ${exam.title}`, `
        <div class="question-editor-container" style="max-height: 450px; overflow-y: auto; padding-right: 10px;">
            <p style="margin-bottom:15px; font-size:0.9rem; color:#666;">Each code below allows one-time entry for a student.</p>
            <div class="options-edit-grid" id="codes-grid">
                ${exam.codes.map((code, ci) => `
                    <div class="opt-edit-row">
                        <input class="q-edit-input" style="font-family:monospace; font-weight:bold;" 
                               value="${code}" 
                               onchange="db.exams[${exIdx}].codes[${ci}]=this.value.toUpperCase(); saveDB();">
                        <button class="btn btn-secondary" style="color:var(--error); padding:5px 10px;" 
                                onclick="deleteCode(${exIdx}, ${ci})">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `).join('')}
            </div>
            <div class="add-q-footer" style="display:flex; gap:10px; justify-content:center;">
                <button class="btn btn-primary" onclick="addCodeToExam(${exIdx})">
                    <i class="fas fa-plus"></i> Add Single Code
                </button>
                <button class="btn btn-secondary" onclick="bulkGenerateCodes(${exIdx})">
                    <i class="fas fa-magic"></i> Bulk Generate (10)
                </button>
            </div>
        </div>
    `);
}

function addCodeToExam(exIdx) {
    db.exams[exIdx].codes.push("NEW-CODE-" + Math.floor(1000 + Math.random() * 9000));
    saveDB();
    manageC(exIdx);
}

function deleteCode(exIdx, ci) {
    db.exams[exIdx].codes.splice(ci, 1);
    saveDB();
    manageC(exIdx);
}

function bulkGenerateCodes(exIdx) {
    for(let i=0; i<10; i++) {
        const random = Math.random().toString(36).substr(2, 4).toUpperCase();
        const random2 = Math.random().toString(36).substr(2, 4).toUpperCase();
        db.exams[exIdx].codes.push(`HVD-${random}-${random2}`);
    }
    saveDB();
    manageC(exIdx);
}

let modalSaveCallback = null;
function showModal(title, body, cb) {
    const modalContainer = document.getElementById('admin-modal');
    const draggableModal = document.getElementById('draggable-modal');
    
    document.getElementById('modal-title').innerHTML = title;
    document.getElementById('modal-body').innerHTML = body;
    
    // Show modal with transition
    modalContainer.style.display = 'flex'; // Make it visible for layout
    // Force reflow to ensure transition applies
    modalContainer.offsetWidth; 
    modalContainer.classList.add('show');
    
    // Reset position to default centered state on every open
    draggableModal.style.position = 'relative';
    draggableModal.style.left = 'auto';
    draggableModal.style.top = 'auto';
    draggableModal.style.margin = '0';

    modalSaveCallback = cb || closeModal;
    initModalDragging();
}

function initModalDragging() {
    const modal = document.getElementById('draggable-modal'); // The draggable content
    const modalContainer = document.getElementById('admin-modal'); // The overlay container

    // Ensure modal is positioned relative to the viewport for dragging
    modal.style.position = 'fixed';
    modal.style.left = (window.innerWidth - modal.offsetWidth) / 2 + 'px';
    modal.style.top = (window.innerHeight - modal.offsetHeight) / 2 + 'px';

    const handle = document.getElementById('modal-handle');
    let isDragging = false;
    let startX, startY, initialLeft, initialTop;

    handle.onmousedown = function(e) {
        // Don't start dragging if clicking the close icon
        if (e.target.classList.contains('fa-times')) return;
        
        isDragging = true;
        const rect = modal.getBoundingClientRect();
        
        initialLeft = rect.left;
        initialTop = rect.top;
        startX = e.clientX;
        startY = e.clientY;

        document.onmousemove = function(e) {
            if (!isDragging) return;
            modal.style.left = (initialLeft + (e.clientX - startX)) + 'px';
            modal.style.top = (initialTop + (e.clientY - startY)) + 'px';
        };

        document.onmouseup = function() {
            isDragging = false;
            document.onmousemove = null;
        };
    };
}

function saveModal() { modalSaveCallback(); }
function closeModal() { 
    const modalContainer = document.getElementById('admin-modal');
    modalContainer.classList.remove('show');
    modalContainer.addEventListener('transitionend', function handler() {
        modalContainer.style.display = 'none';
        modalContainer.removeEventListener('transitionend', handler);
    }, { once: true });
}

function exportDB() {
    const blob = new Blob([JSON.stringify(db)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'harvard_exam_backup.json'; a.click();
}

function importDB(e) {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (re) => {
        db = JSON.parse(re.target.result);
        saveDB();
        alert("Import successful.");
    };
    reader.readAsText(file);
}

function clearUsedCodes() {
    if(confirm("Clear usage history for all codes?")) {
        localStorage.removeItem('hvd_used_codes');
        addLog("Purged redemption logs.");
        setTab(activeTab);
    }
}

function restoreSystemDefaults() {
    if(confirm("This will erase all your custom changes and restore the original 30 questions from the file. Proceed?")) {
        localStorage.removeItem('hvd_exam_db');
        location.reload();
    }
}

function logoutAdmin() {
    if (confirm("Are you sure you want to log out of the Admin Panel?")) {
        window.location.href = 'harvard_exam.html';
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
    setTab('dash');
    updateThemeUI();
};