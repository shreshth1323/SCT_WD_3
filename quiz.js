const quizData = [
    {
        question: "Which programming language is known as the 'backbone of the web'?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correct: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: "Cascading Style Sheets"
    },
    {
        question: "Which HTML element is used to link a JavaScript file?",
        options: ["<script>", "<javascript>", "<js>", "<link>"],
        correct: "<script>"
    },
    {
        question: "Which of the following is NOT a semantic HTML tag?",
        options: ["<article>", "<header>", "<div>", "<footer>"],
        correct: "<div>"
    },
    {
        question: "What is the correct way to write an arrow function in JavaScript?",
        options: [
            "() => {}",
            "function => {}",
            "arrow() {}",
            "() -> {}"
        ],
        correct: "() => {}"
    }
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOptionElement = null;


const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

const correctAnswersSpan = document.getElementById('correct-answers');
const totalQuestionsSpan = document.getElementById('total-questions');
const percentageElement = document.getElementById('percentage');
const performanceMessage = document.getElementById('performance-message');

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', handleNextButton);
restartBtn.addEventListener('click', startQuiz);



function startQuiz() {
    // Shuffle questions array (Bonus Feature)
    shuffledQuestions = [...quizData].sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    score = 0;
    
    // Switch screens
    switchScreen(homeScreen, quizScreen);
    progressContainer.style.display = 'block';
    
    // Load first question
    loadQuestion();
}


function switchScreen(fromScreen, toScreen) {
    fromScreen.classList.remove('active');
    setTimeout(() => {
        fromScreen.style.display = 'none';
        toScreen.style.display = 'block';
        // Small delay to trigger CSS transition smoothly
        setTimeout(() => {
            toScreen.classList.add('active');
        }, 50);
    }, 400); 
}

function loadQuestion() {
    resetQuestionState();
    
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    
    // Update question counter & progress bar
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
    const progressPercent = ((currentQuestionIndex) / shuffledQuestions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Render Question Text
    questionText.textContent = currentQuestion.question;

    // Render Options
    currentQuestion.options.forEach(optionText => {
        const button = document.createElement('button');
        button.textContent = optionText;
        button.classList.add('option');
        button.addEventListener('click', (e) => selectOption(e, button));
        optionsContainer.appendChild(button);
    });
}

function resetQuestionState() {
    selectedOptionElement = null;
    nextBtn.disabled = true;
    optionsContainer.innerHTML = '';
}


function selectOption(event, selectedButton) {
    // Prevent changing answer once submitted/clicked
    if (selectedOptionElement !== null) return;

    selectedOptionElement = selectedButton;
    const chosenAnswer = selectedButton.textContent;
    const correctAnswer = shuffledQuestions[currentQuestionIndex].correct;

    // Evaluate Answer & Provide Instant Feedback (Bonus Feature)
    const allOptions = optionsContainer.querySelectorAll('.option');
    
    allOptions.forEach(button => {
        button.disabled = true; // Disable further clicking
        
        if (button.textContent === correctAnswer) {
            button.classList.add('correct'); // Highlight true answer
        }
    });

    if (chosenAnswer === correctAnswer) {
        score++;
    } else {
        selectedButton.classList.add('incorrect'); // Highlight incorrect pick
    }

    // Enable navigation to next question
    nextBtn.disabled = false;
}


function handleNextButton() {
    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {
        // Trigger a fade out/in effect for content transition
        quizScreen.classList.remove('active');
        setTimeout(() => {
            loadQuestion();
            quizScreen.classList.add('active');
        }, 300);
    } else {
        showResults();
    }
}


function showResults() {
    progressBar.style.width = '100%';
    switchScreen(quizScreen, resultScreen);
    progressContainer.style.display = 'none';

    const totalQuestions = shuffledQuestions.length;
    const finalPercentage = Math.round((score / totalQuestions) * 100);

    // Update UI text values
    correctAnswersSpan.textContent = score;
    totalQuestionsSpan.textContent = totalQuestions;
    percentageElement.textContent = `${finalPercentage}%`;

    // Personalized Score Messaging
    if (finalPercentage === 100) {
        performanceMessage.textContent = "Perfect Score! You're a Master!";
    } else if (finalPercentage >= 75) {
        performanceMessage.textContent = "Great job! You have an amazing grasp of the material.";
    } else if (finalPercentage >= 50) {
        performanceMessage.textContent = "Not bad! Passing grade, but you can do better.";
    } else {
        performanceMessage.textContent = "Keep practicing! Review the material and try again.";
    }
}