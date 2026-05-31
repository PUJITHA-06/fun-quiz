document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('start-screen');
    const quizContainer = document.getElementById('quiz');
    const resultsContainer = document.getElementById('results');
    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');
    const questionElement = document.getElementById('question');
    const answerButtons = document.getElementById('answer-buttons');
    const progressElement = document.getElementById('progress');
    const scoreElement = document.getElementById('score');
    const totalQuestionsElement = document.getElementById('total-questions');

    let currentQuestionIndex = 0;
    let score = 0;
    let shuffledQuestions = [];

    // Quiz questions
    const questions = [
        {
            question: "What is the capital of France?",
            answers: [
                { text: "London", correct: false },
                { text: "Paris", correct: true },
                { text: "Berlin", correct: false },
                { text: "Madrid", correct: false }
            ]
        },
        {
            question: "Which planet is known as the Red Planet?",
            answers: [
                { text: "Venus", correct: false },
                { text: "Mars", correct: true },
                { text: "Jupiter", correct: false },
                { text: "Saturn", correct: false }
            ]
        },
        {
            question: "What is the largest mammal?",
            answers: [
                { text: "Elephant", correct: false },
                { text: "Blue Whale", correct: true },
                { text: "Giraffe", correct: false },
                { text: "Polar Bear", correct: false }
            ]
        },
        {
            question: "Which language runs in a web browser?",
            answers: [
                { text: "Java", correct: false },
                { text: "C", correct: false },
                { text: "Python", correct: false },
                { text: "JavaScript", correct: true }
            ]
        },
        {
            question: "What year was JavaScript launched?",
            answers: [
                { text: "1996", correct: false },
                { text: "1995", correct: true },
                { text: "1994", correct: false },
                { text: "None of the above", correct: false }
            ]
        }
    ];

    // Start the quiz
    startBtn.addEventListener('click', startQuiz);
    restartBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        setNextQuestion();
    });

    function startQuiz() {
        startScreen.classList.add('hide');
        quizContainer.classList.remove('hide');
        resultsContainer.classList.add('hide');
        
        // Shuffle questions for variety
        shuffledQuestions = questions.sort(() => Math.random() - 0.5);
        currentQuestionIndex = 0;
        score = 0;
        setNextQuestion();
    }

    function setNextQuestion() {
        resetState();
        if (currentQuestionIndex < shuffledQuestions.length) {
            showQuestion(shuffledQuestions[currentQuestionIndex]);
            updateProgress();
        } else {
            showResults();
        }
    }

    function showQuestion(question) {
        questionElement.innerText = question.question;
        question.answers.forEach(answer => {
            const button = document.createElement('button');
            button.innerText = answer.text;
            button.classList.add('answer-btn');
            if (answer.correct) {
                button.dataset.correct = answer.correct;
            }
            button.addEventListener('click', selectAnswer);
            answerButtons.appendChild(button);
        });
    }

    function resetState() {
        nextBtn.classList.add('hide');
        while (answerButtons.firstChild) {
            answerButtons.removeChild(answerButtons.firstChild);
        }
    }

    function selectAnswer(e) {
        const selectedButton = e.target;
        const correct = selectedButton.dataset.correct === 'true';
        
        if (correct) {
            selectedButton.classList.add('correct');
            score++;
        } else {
            selectedButton.classList.add('incorrect');
            Array.from(answerButtons.children).forEach(button => {
                if (button.dataset.correct === 'true') {
                    button.classList.add('correct');
                }
            });
        }
        Array.from(answerButtons.children).forEach(button => {
            button.disabled = true;
        });
        
        nextBtn.classList.remove('hide');
    }

    function updateProgress() {
        progressElement.innerText = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
    }

    function showResults() {
        quizContainer.classList.add('hide');
        resultsContainer.classList.remove('hide');
        scoreElement.innerText = score;
        totalQuestionsElement.innerText = shuffledQuestions.length;
    }
});