document.addEventListener('DOMContentLoaded', function() {
    const timerCircle = document.querySelector('.timer-circle');
    const progressFill = document.querySelector('.progress-fill');
    const questionNumberLeft = document.querySelector('.question-number');
    const questionNumberRight = document.querySelector('.question-number-right');
    const category = document.querySelector('.category');
    const questionText = document.querySelector('.question');
    const optionsContainer = document.querySelector('.options');
    const nextBtn = document.querySelector('.next-btn');
    const hintBtn = document.querySelector('.hint-btn');

    const questions = [
        { question: "Who is known as the \"Father of the Indian Constitution\"?", options: ["Mahatma Gandhi", "B. R. Ambedkar", "Jawaharlal Nehru", "Sardar Patel"], answer: "B. R. Ambedkar" },
        { question: "Which planet is known as the \"Red Planet\"?", options: ["Venus", "Mars", "Jupiter", "Mercury"], answer: "Mars" },
        { question: "What is the capital of Japan?", options: ["Osaka", "Kyoto", "Tokyo", "Nagasaki"], answer: "Tokyo" },
        { question: "Who was the first President of India?", options: ["Rajendra Prasad", "S. Radhakrishnan", "Jawaharlal Nehru", "Zakir Hussain"], answer: "Rajendra Prasad" },
        { question: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Nitrogen" },
        { question: "In which year did India gain independence?", options: ["1945", "1946", "1947", "1950"], answer: "1947" },
        { question: "Who invented the telephone?", options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Isaac Newton"], answer: "Alexander Graham Bell" },
        { question: "What is the national flower of India?", options: ["Sunflower", "Lotus", "Rose", "Jasmine"], answer: "Lotus" },
        { question: "Which river is known as the “Ganga of the South”?", options: ["Godavari", "Krishna", "Kaveri", "Tungabhadra"], answer: "Tungabhadra" },
        { question: "What is the chemical symbol for gold?", options: ["Ag", "Au", "Pt", "Go"], answer: "Au" },
        { question: "Who was the first woman Prime Minister of India?", options: ["Sarojini Naidu", "Indira Gandhi", "Pratibha Patil", "Sonia Gandhi"], answer: "Indira Gandhi" },
        { question: "Which country is known as the \"Land of the Rising Sun\"?", options: ["China", "Japan", "South Korea", "Thailand"], answer: "Japan" },
        { question: "Who discovered gravity?", options: ["Galileo Galilei", "Isaac Newton", "Albert Einstein", "Johannes Kepler"], answer: "Isaac Newton" },
        { question: "What is the largest ocean in the world?", options: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"], answer: "Pacific Ocean" },
        { question: "Which city is called the \"Silicon Valley of India\"?", options: ["Mumbai", "Chennai", "Hyderabad", "Bengaluru"], answer: "Bengaluru" },
        { question: "Who wrote the national anthem of India?", options: ["Rabindranath Tagore", "Mahatma Gandhi", "Bankim Chandra Chatterjee", "Subhas Chandra Bose"], answer: "Rabindranath Tagore" },
        { question: "How many players are there in a cricket team?", options: ["10", "11", "12", "9"], answer: "11" },
        { question: "Which is the smallest continent in the world?", options: ["Europe", "Antarctica", "Australia", "South America"], answer: "Australia" },
        { question: "What is the currency of the United Kingdom?", options: ["Dollar", "Pound Sterling", "Euro", "Franc"], answer: "Pound Sterling" },
        { question: "Who is known as the \"Missile Man of India\"?", options: ["Vikram Sarabhai", "A. P. J. Abdul Kalam", "Homi J. Bhabha", "Rakesh Sharma"], answer: "A. P. J. Abdul Kalam" }
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let wrong = 0;
    let timer;
    let timeLeft = 10;
    let selectedAnswer = null;

    function showQuestion() {
        if (currentQuestionIndex >= questions.length) {
            showResults();
            return;
        }
        selectedAnswer = null;
        const q = questions[currentQuestionIndex];
        questionNumberLeft.textContent = `${currentQuestionIndex + 1} of ${questions.length}`;
        questionNumberRight.textContent = `${currentQuestionIndex + 1} of ${questions.length}`;
        progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
        category.textContent = "General Knowledge Quiz";
        questionText.textContent = q.question;

        optionsContainer.innerHTML = q.options.map(option => 
            `<button class="option">${option}</button>`
        ).join('');

        timeLeft = 10;
        timerCircle.textContent = timeLeft;
        nextBtn.style.display = 'none';

        timer = setInterval(() => {
            timeLeft--;
            timerCircle.textContent = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timer);
                submitAnswer();
            }
        }, 1000);

        // Add event listeners to options
        document.querySelectorAll('.option').forEach(btn => {
            btn.addEventListener('click', () => selectOption(btn, q.options));
        });
    }

    function selectOption(selectedBtn, options) {
        // Remove selected class from all
        document.querySelectorAll('.option').forEach(btn => btn.classList.remove('selected'));
        // Add to selected
        selectedBtn.classList.add('selected');
        selectedAnswer = selectedBtn.textContent;
        // Show next button if not already
        if (nextBtn.style.display === 'none') {
            nextBtn.style.display = 'block';
        }
    }

    function submitAnswer() {
        clearInterval(timer);
        if (selectedAnswer) {
            const isCorrect = selectedAnswer === questions[currentQuestionIndex].answer;
            if (isCorrect) {
                score++;
            } else {
                wrong++;
            }
        } else {
            wrong++; // No answer selected
        }
        currentQuestionIndex++;
        showQuestion();
    }

    function nextQuestion() {
        submitAnswer();
    }

    nextBtn.addEventListener('click', nextQuestion);

    hintBtn.addEventListener('click', () => {
        alert('Hint: Think about basic facts!');
    });

    showQuestion();

    function showResults() {
        const quizContainer = document.querySelector('.quiz-container');
        quizContainer.innerHTML = `
            <h1>Quiz Complete!</h1>
            <p>Total Questions: ${questions.length}</p>
            <p>Correct Answers: ${score}</p>
            <p>Wrong Answers: ${wrong}</p>
            <p>${score >= questions.length / 2 ? 'Good job!' : 'Try again!'}</p>
        `;
    }
});
