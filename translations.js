const translations = {
    en: {
        title: "Math Quiz Kawaii",
        subtitle: "Cute math problems to make you smile~",
        score: "Score",
        streak: "Streak",
        total: "Total",
        question: "Question",
        showSolution: "Show Solution",
        next: "Next Question",
        skip: "Skip Question",
        hint: "Show Hint",
        skipped: "⏭️ Question skipped",
        hintLabel: "💡 Hint:",
        solutionLabel: "Solution:",
        answerLabel: "Answer:",
        easy: "Easy",
        medium: "Medium",
        hard: "Hard"
    },
    ru: {
        title: "Математическая Викторина Кавай",
        subtitle: "Милые математические задачки для улыбки~",
        score: "Очки",
        streak: "Серия",
        total: "Всего",
        question: "Вопрос",
        showSolution: "Показать решение",
        next: "Следующий вопрос",
        skip: "Пропустить",
        hint: "Показать подсказку",
        skipped: "⏭️ Вопрос пропущен",
        hintLabel: "💡 Подсказка:",
        solutionLabel: "Решение:",
        answerLabel: "Ответ:",
        easy: "Легко",
        medium: "Средне",
        hard: "Сложно"
    }
};

let currentLang = 'en';

function setLanguage(lang) {
    currentLang = lang;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });

    localStorage.setItem('preferredLanguage', lang);

    if (typeof updateQuestionDisplay === 'function') {
        updateQuestionDisplay();
    }
}

function t(key) {
    return translations[currentLang][key] || key;
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    setLanguage(savedLang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
            if (typeof loadQuestion === 'function') {
                updateUILanguage();
            }
        });
    });
});

function updateUILanguage() {
    const difficultyEl = document.getElementById('difficulty');
    if (difficultyEl && currentQuestion) {
        const difficultyText = currentQuestion.difficulty;
        difficultyEl.textContent = t(difficultyText);
    }
}
