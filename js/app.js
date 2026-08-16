// ================================
// APP ELEMENTS
// ================================

console.log("App.js Loaded");

const startButton = document.getElementById("startButton");
const beginButton = document.getElementById("beginButton");

const landingScreen = document.getElementById("landingScreen");
const instructionModal = document.getElementById("instructionModal");

// ================================
// START ASSESSMENT
// ================================

startButton.addEventListener("click", () => {

    instructionModal.classList.remove("hidden");

});

// ================================
// BEGIN QUIZ
// ================================

beginButton.addEventListener("click", () => {

    instructionModal.classList.add("hidden");

    landingScreen.classList.add("hidden");

    resultScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    currentQuestion = 0;
    score = 0;
    answered = false;

    quizResults.length = 0;

    loadQuestion();

});