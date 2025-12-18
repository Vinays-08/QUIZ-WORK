let questions = [];
let currentIdx = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;

// Fetch questions from Flask API
fetch('/api/questions')
    .then(res => res.json())
    .then(data => {
        questions = data;
        showQuestion();
        startTimer();
    });

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    document.getElementById('timer').innerText = `Time: ${timeLeft}s`;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').innerText = `Time: ${timeLeft}s`;
        if (timeLeft <= 0) {
            nextQuestion(); // Auto-skip if time runs out
        }
    }, 1000);
}

function showQuestion() {
    const q = questions[currentIdx];
    document.getElementById('question-text').innerText = q.question;
    const container = document.getElementById('options-container');
    container.innerHTML = '';

    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.className = 'option';
        btn.onclick = () => checkAnswer(i);
        container.appendChild(btn);
    });
}

function checkAnswer(selectedIdx) {
    if (selectedIdx === questions[currentIdx].answer) {
        score++;
    }
    nextQuestion();
}

function nextQuestion() {
    currentIdx++;
    if (currentIdx < questions.length) {
        showQuestion();
        startTimer();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timerInterval);
    document.getElementById('quiz-content').style.display = 'none';
    document.getElementById('timer').style.display = 'none';
    document.getElementById('result').style.display = 'block';
    document.getElementById('score-text').innerText = `You scored ${score} out of ${questions.length}`;
}