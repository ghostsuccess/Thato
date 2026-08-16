// ================================
// QUIZ STATE
// ================================

let currentQuestion = 0;
let score = 0;
let answered = false;

// Store all answers for Firebase later
const quizResults = [];

// ================================
// CATEGORY SETTINGS
// ================================

const categoryColors = {

    Word: "#185ABD",

    Excel: "#107C41",

    PowerPoint: "#D24726",

    PDF: "#E81123"

};

const categoryLabels = {

    Word: "🟦 Microsoft Word",

    Excel: "🟩 Microsoft Excel",

    PowerPoint: "🟧 Microsoft PowerPoint",

    PDF: "🟥 PDF"

};

// ================================
// ELEMENTS
// ================================

const questionCounter = document.getElementById("questionCounter");
const questionCategory = document.getElementById("questionCategory");
const questionText = document.getElementById("questionText");

const progressFill = document.querySelector(".progress-fill");

const answerButtons = document.querySelectorAll(".answer-btn");

const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const percentageScore = document.getElementById("percentageScore");
const finalScore = document.getElementById("finalScore");
const pointsEarned = document.getElementById("pointsEarned");
const performanceMessage = document.getElementById("performanceMessage");
const resultMessage = document.querySelector(".result-message");

const scoreCircle = document.querySelector(".score-circle");

// ================================
// LOAD QUESTION
// ================================

function loadQuestion() {

    if (currentQuestion >= questions.length) {

        finishQuiz();

        return;

    }

    answered = false;

    const q = questions[currentQuestion];

    questionCounter.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionCategory.textContent =
        categoryLabels[q.category];

    questionText.textContent =
        q.question;

    // Theme Colour

    const colour = categoryColors[q.category];

    questionCategory.style.backgroundColor = colour;

    progressFill.style.backgroundColor = colour;

    progressFill.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    // Load answers

    answerButtons.forEach((button, index) => {

        button.textContent = q.options[index];

        button.classList.remove("correct");
        button.classList.remove("wrong");

        button.disabled = false;

    });

}

// ================================
// ANSWER EVENTS
// ================================

answerButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        if (answered) return;

        answered = true;

        const q = questions[currentQuestion];

        answerButtons.forEach(btn => btn.disabled = true);

        const isCorrect = index === q.answer;

        // Save answer for Firebase later

        quizResults.push({

            question: q.question,

            category: q.category,

            selected: q.options[index],

            correctAnswer: q.options[q.answer],

            isCorrect: isCorrect

        });

        if (isCorrect) {

            score++;

            button.classList.add("correct");

        }

        else {

            button.classList.add("wrong");

            answerButtons[q.answer].classList.add("correct");

        }

        setTimeout(() => {

            currentQuestion++;

            loadQuestion();

        }, 1000);

    });

});

// ================================
// FINISH QUIZ
// ================================

function finishQuiz() {

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    const percentage =
        Math.round((score / questions.length) * 100);

    percentageScore.textContent =
        percentage + "%";

    finalScore.textContent =
        `${score} / ${questions.length} Correct`;

    pointsEarned.textContent =
        `${score} Points Earned`;

    // Performance Message

    if (percentage >= 90) {

        performanceMessage.textContent =
            "🌟 Outstanding!";

        resultMessage.textContent =
            "Exceptional work! You demonstrated an excellent understanding of Microsoft Office applications.";

    }

    else if (percentage >= 75) {

        performanceMessage.textContent =
            "🎉 Excellent!";

        resultMessage.textContent =
            "Great job! You have a strong understanding of Microsoft Office skills.";

    }

    else if (percentage >= 50) {

        performanceMessage.textContent =
            "👍 Good Job!";

        resultMessage.textContent =
            "Good effort! With a little more practice you'll master these Microsoft Office tools.";

    }

    else {

        performanceMessage.textContent =
            "📚 Keep Practicing!";

        resultMessage.textContent =
            "Don't be discouraged. Review the Microsoft Office applications and try again.";

    }

    // Match result colours to the last category

    const lastCategory = questions[questions.length - 1].category;

    const colour = categoryColors[lastCategory];

    scoreCircle.style.borderColor = colour;

    percentageScore.style.color = colour;

    performanceMessage.style.color = colour;

    // Ready for Firebase

    console.table(quizResults);

}