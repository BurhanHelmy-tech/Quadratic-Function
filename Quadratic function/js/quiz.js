// js/quiz.js
const questions = [
    {
        question: "What is the formula for the axis of symmetry of a parabola?",
        options: [
            "x = -b / 2a",
            "x = b / 2a",
            "y = ax² + bx + c",
            "x = -b ± √(b² - 4ac) / 2a"
        ],
        correctIndex: 0
    },
    {
        question: "If the coefficient 'a' is positive, the parabola opens:",
        options: [
            "Upwards (U-shape)",
            "Downwards (n-shape)",
            "To the right",
            "To the left"
        ],
        correctIndex: 0
    },
    {
        question: "The y-intercept of the quadratic function f(x) = ax² + bx + c is determined by:",
        options: [
            "The value of a",
            "The value of b",
            "The value of c",
            "The discriminant"
        ],
        correctIndex: 2
    },
    {
        question: "Where does the vertex of a parabola lie?",
        options: [
            "Always on the x-axis",
            "Always on the y-axis",
            "On the axis of symmetry",
            "At the origin (0,0)"
        ],
        correctIndex: 2
    },
    {
        question: "If the discriminant (b² - 4ac) is exactly 0, how many real roots does the equation have?",
        options: [
            "Two distinct real roots",
            "One repeated real root",
            "No real roots",
            "Infinite real roots"
        ],
        correctIndex: 1
    }
];

export function initQuiz() {
    const startBtn = document.getElementById('start-quiz-btn');
    const nextBtn = document.getElementById('next-question-btn');
    const restartBtn = document.getElementById('restart-quiz-btn');

    if (!startBtn) return;

    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', startQuiz);
}

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;

    document.getElementById('quiz-intro').classList.remove('active-panel');
    document.getElementById('quiz-result').classList.remove('active-panel');
    document.getElementById('quiz-active').classList.add('active-panel');

    loadQuestion();
}

function loadQuestion() {
    answered = false;
    const q = questions[currentQuestionIndex];

    document.getElementById('question-counter').textContent = `Question ${currentQuestionIndex + 1}/${questions.length}`;
    document.getElementById('score-display').textContent = `Score: ${score}`;

    document.getElementById('question-text').textContent = q.question;

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = ''; // clear old

    q.options.forEach((optText, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = optText;
        btn.addEventListener('click', () => handleOptionClick(index, btn));
        optionsContainer.appendChild(btn);
    });

    const feedback = document.getElementById('quiz-feedback');
    feedback.textContent = '';
    feedback.className = 'feedback-msg'; // reset classes

    document.getElementById('next-question-btn').classList.add('hidden');
}

function handleOptionClick(selectedIndex, btnElement) {
    if (answered) return;
    answered = true;

    const q = questions[currentQuestionIndex];
    const isCorrect = (selectedIndex === q.correctIndex);

    const buttons = document.querySelectorAll('.option-btn');

    // Disable all and highlight correct/wrong
    buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.correctIndex) {
            btn.classList.add('correct');
        } else if (idx === selectedIndex && !isCorrect) {
            btn.classList.add('wrong');
        }
    });

    const feedback = document.getElementById('quiz-feedback');
    if (isCorrect) {
        score++;
        feedback.textContent = 'Correct! Great job.';
        feedback.classList.add('success');
    } else {
        feedback.textContent = 'Incorrect. Review the concept and try again!';
        feedback.classList.add('error');
    }

    document.getElementById('score-display').textContent = `Score: ${score}`;

    const nextBtn = document.getElementById('next-question-btn');
    nextBtn.classList.remove('hidden');

    // Change next button to "Finish" if last question
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.innerHTML = 'See Results &rarr;';
    } else {
        nextBtn.innerHTML = 'Next Question &rarr;';
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('quiz-active').classList.remove('active-panel');
    document.getElementById('quiz-result').classList.add('active-panel');

    document.getElementById('final-score').textContent = `${score} / ${questions.length}`;

    const message = document.getElementById('final-message');
    if (score === questions.length) {
        message.textContent = "Perfect! You're a Quadratic Master!";
    } else if (score >= questions.length / 2) {
        message.textContent = "Good job! You've grasped the basics well.";
    } else {
        message.textContent = "Keep practicing! Quadratic functions get easier with time.";
    }
}
