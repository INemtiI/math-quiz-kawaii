let currentQuestionIndex = 0;
let totalAnswered = 0;
let currentQuestion = null;
let usedQuestions = [];

const questionEl = document.getElementById('question');
const solutionBtn = document.getElementById('solutionBtn');
const nextBtn = document.getElementById('nextBtn');
const skipBtn = document.getElementById('skipBtn');
const hintBtn = document.getElementById('hintBtn');
const solutionEl = document.getElementById('solution');
const hintBox = document.getElementById('hintBox');
const totalEl = document.getElementById('total');
const questionNumEl = document.getElementById('questionNum');
const difficultyEl = document.getElementById('difficulty');

const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicInfo = document.getElementById('musicInfo');
let isMusicPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isMusicPlaying) {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.classList.add('muted');
        musicToggle.textContent = '🔇';
        musicInfo.classList.remove('show');
        isMusicPlaying = false;
    } else {
        bgMusic.play().catch(err => {
            console.log('Music play failed:', err);
        });
        musicToggle.classList.add('playing');
        musicToggle.classList.remove('muted');
        musicToggle.textContent = '🎵';
        musicInfo.classList.add('show');
        isMusicPlaying = true;
    }
});

document.addEventListener('click', () => {
    if (!isMusicPlaying) {
        bgMusic.play().catch(err => {
            console.log('Music autoplay failed:', err);
        });
        musicToggle.classList.add('playing');
        musicToggle.textContent = '🎵';
        musicInfo.classList.add('show');
        isMusicPlaying = true;
    }
}, { once: true });

bgMusic.volume = 0.3;

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function loadQuestion() {
    if (usedQuestions.length === questions.length) {
        usedQuestions = [];
    }

    const availableQuestions = questions.filter(q => !usedQuestions.includes(q.id));
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[randomIndex];
    usedQuestions.push(currentQuestion.id);

    updateQuestionDisplay();

    solutionBtn.style.display = 'inline-block';
    solutionEl.style.display = 'none';
    nextBtn.style.display = 'none';
    hintBox.style.display = 'none';

    questionNumEl.textContent = totalAnswered + 1;
}

function updateQuestionDisplay() {
    if (!currentQuestion) return;

    const questionText = currentLang === 'ru' && currentQuestion.question_ru
        ? currentQuestion.question_ru
        : currentQuestion.question;
    questionEl.textContent = questionText;

    difficultyEl.textContent = t(currentQuestion.difficulty);
    difficultyEl.className = `difficulty-badge ${currentQuestion.difficulty}`;
}

function normalizeAnswer(answer) {
    return answer.toString().trim().toLowerCase().replace(/\s+/g, '');
}

function showSolution() {
    totalAnswered++;

    const solutionText = currentLang === 'ru' && currentQuestion.solution_ru
        ? currentQuestion.solution_ru
        : currentQuestion.solution;
    solutionEl.innerHTML = `<strong>${t('answerLabel')}</strong> ${currentQuestion.answer}<br><br><strong>${t('solutionLabel')}</strong><br>${solutionText}`;
    solutionEl.style.display = 'block';

    solutionBtn.style.display = 'none';
    nextBtn.style.display = 'block';

    updateStats();
}

function updateStats() {
    totalEl.textContent = totalAnswered;
}

function showHint() {
    if (currentQuestion) {
        const hintText = currentLang === 'ru' && currentQuestion.hint_ru
            ? currentQuestion.hint_ru
            : currentQuestion.hint;
        hintBox.innerHTML = `<strong>${t('hintLabel')}</strong> ${hintText}`;
        hintBox.style.display = 'block';
    }
}

function skipQuestion() {
    totalAnswered++;

    const solutionText = currentLang === 'ru' && currentQuestion.solution_ru
        ? currentQuestion.solution_ru
        : currentQuestion.solution;
    solutionEl.innerHTML = `<strong>${t('answerLabel')}</strong> ${currentQuestion.answer}<br><br><strong>${t('solutionLabel')}</strong><br>${solutionText}`;
    solutionEl.style.display = 'block';

    solutionBtn.style.display = 'none';
    nextBtn.style.display = 'block';

    updateStats();
}

solutionBtn.addEventListener('click', showSolution);

nextBtn.addEventListener('click', () => {
    loadQuestion();
});

skipBtn.addEventListener('click', skipQuestion);

hintBtn.addEventListener('click', showHint);

loadQuestion();
