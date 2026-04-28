// State variables
let currentQuestionIndex = 0;
let userAnswers = new Array(questions.length).fill(null);
let studentName = "";
let timerInterval;
let timeLeft = 50 * 60; // 50 minutes in seconds
let isReviewMode = false;

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const nameInput = document.getElementById('student-name');
const startBtn = document.getElementById('start-btn');
const nameError = document.getElementById('name-error');
const displayName = document.getElementById('display-name');
const timerDisplay = document.getElementById('timer');

const questionNumberDisplay = document.getElementById('question-number');
const questionTopicDisplay = document.getElementById('question-topic');
const questionDifficultyDisplay = document.getElementById('question-difficulty');
const questionTextDisplay = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress-bar');
const questionGrid = document.getElementById('question-grid');

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');

// Telegram Bot Config (Obfuscated to prevent bot scraping)
const _p = ["ODM0MTcxMj", "kwMDpBQUd3", "b0Q3YjNPYW", "kwX1BfNmtD", "MkRrcER1Z2", "lPd1djTXhCSQ=="];
const _c = ["MjA4ODE", "4OTkzOA=="];

function getBotToken() { return atob(_p.join('')); }
function getChatId() { return atob(_c.join('')); }

function sendTelegramMessage(message) {
    const token = getBotToken();
    const chatId = getChatId();
    
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    
    const params = new URLSearchParams({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML'
    });

    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString()
    }).catch(err => console.error("Lỗi gửi Telegram:", err));
}

// Initialize
function init() {
    startBtn.addEventListener('click', startQuiz);
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') startQuiz();
    });
    
    prevBtn.addEventListener('click', () => navigate(-1));
    nextBtn.addEventListener('click', () => navigate(1));
    submitBtn.addEventListener('click', submitQuizConfirm);
    
    document.getElementById('review-btn').addEventListener('click', reviewQuiz);
    document.getElementById('restart-btn').addEventListener('click', () => location.reload());

    generateQuestionGrid();
}

function startQuiz() {
    const name = nameInput.value.trim();
    if (name.length < 2) {
        nameError.style.display = 'block';
        nameInput.classList.add('error');
        return;
    }
    
    studentName = name;
    displayName.textContent = studentName;
    
    welcomeScreen.classList.remove('active');
    setTimeout(() => {
        welcomeScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');
        quizScreen.classList.add('active');
        
        loadQuestion(0);
        startTimer();
        
        // Gửi thông báo Telegram
        const loginTime = new Date().toLocaleString('vi-VN');
        const msg = `🚀 <b>BẮT ĐẦU LÀM BÀI</b>\n👤 Thí sinh: <b>${studentName}</b>\n🕒 Thời gian: ${loginTime}`;
        sendTelegramMessage(msg);
    }, 500);
}

function startTimer() {
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("Đã hết thời gian làm bài! Hệ thống sẽ tự động nộp bài.");
            submitQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    if (timeLeft <= 300) { // last 5 minutes
        timerDisplay.style.color = '#ef4444';
        timerDisplay.style.animation = 'pulse 1s infinite alternate';
    }
}

function generateQuestionGrid() {
    questionGrid.innerHTML = '';
    questions.forEach((q, index) => {
        const btn = document.createElement('button');
        btn.classList.add('q-btn');
        btn.textContent = index + 1;
        btn.id = `q-btn-${index}`;
        btn.addEventListener('click', () => loadQuestion(index));
        questionGrid.appendChild(btn);
    });
}

function updateGridStatus() {
    document.querySelectorAll('.q-btn').forEach((btn, idx) => {
        btn.classList.remove('active-q');
        if (idx === currentQuestionIndex) {
            btn.classList.add('active-q');
        }
        
        if (userAnswers[idx] !== null) {
            btn.classList.add('answered');
        }
        
        if (isReviewMode) {
            if (userAnswers[idx] === questions[idx].correctAnswer) {
                btn.style.background = 'var(--success-color)';
                btn.style.color = 'white';
                btn.style.borderColor = 'var(--success-color)';
            } else if (userAnswers[idx] !== null) {
                btn.style.background = 'var(--error-color)';
                btn.style.color = 'white';
                btn.style.borderColor = 'var(--error-color)';
            } else {
                btn.style.background = '#e5e7eb';
                btn.style.color = '#9ca3af';
            }
        }
    });
}

function loadQuestion(index) {
    currentQuestionIndex = index;
    const q = questions[index];
    
    // Update header
    questionNumberDisplay.textContent = `Câu ${index + 1}/${questions.length}`;
    questionTopicDisplay.textContent = q.topic;
    questionDifficultyDisplay.textContent = q.difficulty;
    
    if (q.difficulty === 'Khó') {
        questionDifficultyDisplay.classList.add('hard');
    } else {
        questionDifficultyDisplay.classList.remove('hard');
    }
    
    // Update progress
    progressBar.style.width = `${((index + 1) / questions.length) * 100}%`;
    
    // Update question
    questionTextDisplay.textContent = q.question;
    
    // Update options
    optionsContainer.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    
    q.options.forEach((optText, optIdx) => {
        const optDiv = document.createElement('div');
        optDiv.classList.add('option');
        
        const letterSpan = document.createElement('span');
        letterSpan.classList.add('option-letter');
        letterSpan.textContent = letters[optIdx] || '';
        
        const textSpan = document.createElement('span');
        textSpan.textContent = optText;
        
        optDiv.appendChild(letterSpan);
        optDiv.appendChild(textSpan);
        
        // State recovery
        if (userAnswers[index] === optIdx) {
            optDiv.classList.add('selected');
        }
        
        // Review mode classes
        if (isReviewMode) {
            optDiv.style.cursor = 'default';
            if (optIdx === q.correctAnswer) {
                optDiv.classList.add('correct-ans');
            } else if (userAnswers[index] === optIdx && optIdx !== q.correctAnswer) {
                optDiv.classList.add('wrong-ans');
            }
        } else {
            optDiv.addEventListener('click', () => selectOption(optIdx, optDiv));
        }
        
        optionsContainer.appendChild(optDiv);
    });
    
    // Update buttons
    prevBtn.disabled = index === 0;
    
    if (index === questions.length - 1) {
        nextBtn.classList.add('hidden');
        if (!isReviewMode) submitBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        submitBtn.classList.add('hidden');
    }
    
    updateGridStatus();
}

function selectOption(optIdx, optDiv) {
    userAnswers[currentQuestionIndex] = optIdx;
    
    // Remove selected class from all
    document.querySelectorAll('.option').forEach(el => el.classList.remove('selected'));
    
    // Add to current
    optDiv.classList.add('selected');
    
    updateGridStatus();
}

function navigate(step) {
    const newIdx = currentQuestionIndex + step;
    if (newIdx >= 0 && newIdx < questions.length) {
        loadQuestion(newIdx);
    }
}

function submitQuizConfirm() {
    const unattempted = userAnswers.filter(a => a === null).length;
    let msg = unattempted > 0 
        ? `Bạn còn ${unattempted} câu chưa làm. Bạn có chắc chắn muốn nộp bài?` 
        : `Bạn đã làm xong toàn bộ câu hỏi. Xác nhận nộp bài?`;
        
    if (confirm(msg)) {
        submitQuiz();
    }
}

function submitQuiz() {
    clearInterval(timerInterval);
    
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;
    
    userAnswers.forEach((ans, idx) => {
        if (ans === null) {
            unattempted++;
        } else if (ans === questions[idx].correctAnswer) {
            correct++;
        } else {
            incorrect++;
        }
    });
    
    const percentage = Math.round((correct / questions.length) * 100);
    
    // Show results
    document.getElementById('correct-count').textContent = correct;
    document.getElementById('incorrect-count').textContent = incorrect;
    document.getElementById('unattempted-count').textContent = unattempted;
    
    document.getElementById('score-percentage').textContent = `${percentage}%`;
    document.getElementById('score-circle-path').style.strokeDasharray = `${percentage}, 100`;
    
    // Color code circle based on score
    const circlePath = document.getElementById('score-circle-path');
    let feedback = "";
    if (percentage >= 80) {
        circlePath.style.stroke = "var(--success-color)";
        feedback = "Xuất sắc! Bạn có kiến thức C# & Git rất vững.";
    } else if (percentage >= 50) {
        circlePath.style.stroke = "var(--warning-color)";
        feedback = "Khá tốt! Bạn đã nắm được những khái niệm cơ bản.";
    } else {
        circlePath.style.stroke = "var(--error-color)";
        feedback = "Cần cố gắng hơn! Hãy ôn tập lại các kiến thức cơ bản nhé.";
    }
    
    document.getElementById('feedback-message').textContent = feedback;
    
    // Gửi thông báo Telegram
    const submitTime = new Date().toLocaleString('vi-VN');
    const msg = `✅ <b>NỘP BÀI THI</b>\n👤 Thí sinh: <b>${studentName}</b>\n🕒 Thời gian nộp: ${submitTime}\n📊 Điểm số: ${percentage}%\n✅ Đúng: ${correct}/${questions.length}\n❌ Sai: ${incorrect}\n⚠️ Chưa làm: ${unattempted}`;
    sendTelegramMessage(msg);
    
    quizScreen.classList.remove('active');
    setTimeout(() => {
        quizScreen.classList.add('hidden');
        resultScreen.classList.remove('hidden');
        resultScreen.classList.add('active');
    }, 500);
}

function reviewQuiz() {
    isReviewMode = true;
    
    resultScreen.classList.remove('active');
    setTimeout(() => {
        resultScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');
        quizScreen.classList.add('active');
        
        submitBtn.classList.add('hidden');
        loadQuestion(0);
        
        // Hide timer in review mode
        document.querySelector('.timer-box').innerHTML = '<span class="icon">🔍</span> <span>Chế độ xem lại</span>';
    }, 500);
}

// Add CSS animation for timer pulse
const style = document.createElement('style');
style.innerHTML = `
@keyframes pulse {
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0.8; transform: scale(1.05); }
}
`;
document.head.appendChild(style);

// Start app
document.addEventListener('DOMContentLoaded', init);
