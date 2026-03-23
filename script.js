const questions = [
  {
    text: "Which CSS property is used to create rounded corners?",
    choices: ["border-style", "border-radius", "box-shadow", "outline-radius"],
    answer: "border-radius"
  },
  {
    text: "What does DOM stand for in JavaScript?",
    choices: ["Document Object Model", "Data Object Management", "Design Output Method", "Document Output Model"],
    answer: "Document Object Model"
  },
  {
    text: "Which tag is used to connect JavaScript file in HTML?",
    choices: ["<javascript>", "<script>", "<js>", "<link>"],
    answer: "<script>"
  },
  {
    text: "Which method converts JSON text into a JavaScript object?",
    choices: ["JSON.toObject()", "JSON.parse()", "JSON.stringify()", "JSON.decode()"],
    answer: "JSON.parse()"
  },
  {
    text: "Which CSS layout system is one-dimensional?",
    choices: ["Grid", "Flexbox", "Float", "Table"],
    answer: "Flexbox"
  }
];

const questionText = document.getElementById("questionText");
const answersEl = document.getElementById("answers");
const currentQuestionEl = document.getElementById("currentQuestion");
const totalQuestionsEl = document.getElementById("totalQuestions");
const timerEl = document.getElementById("timer");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const scoreText = document.getElementById("scoreText");
const restartBtn = document.getElementById("restartBtn");

let index = 0;
let score = 0;
let selected = false;
let timeLeft = 15;
let timerId = null;

totalQuestionsEl.textContent = String(questions.length);

function startQuiz() {
  index = 0;
  score = 0;
  selected = false;
  resultEl.classList.add("hidden");
  nextBtn.disabled = true;
  renderQuestion();
}

function renderQuestion() {
  clearInterval(timerId);
  timeLeft = 15;
  timerEl.textContent = String(timeLeft);
  startTimer();

  selected = false;
  nextBtn.disabled = true;

  const question = questions[index];
  currentQuestionEl.textContent = String(index + 1);
  questionText.textContent = question.text;
  answersEl.innerHTML = "";

  question.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = choice;
    button.addEventListener("click", () => selectAnswer(button, choice, question.answer));
    answersEl.appendChild(button);
  });
}

function startTimer() {
  timerId = setInterval(() => {
    timeLeft -= 1;
    timerEl.textContent = String(timeLeft);

    if (timeLeft <= 0) {
      clearInterval(timerId);
      if (!selected) {
        lockQuestion();
      }
    }
  }, 1000);
}

function selectAnswer(button, choice, correctAnswer) {
  if (selected) return;

  selected = true;
  clearInterval(timerId);
  const buttons = Array.from(document.querySelectorAll(".answer"));

  buttons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer) {
      btn.classList.add("correct");
    }
  });

  if (choice === correctAnswer) {
    score += 1;
  } else {
    button.classList.add("wrong");
  }

  nextBtn.disabled = false;
}

function lockQuestion() {
  selected = true;
  const question = questions[index];
  const buttons = Array.from(document.querySelectorAll(".answer"));

  buttons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === question.answer) {
      btn.classList.add("correct");
    }
  });

  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  index += 1;

  if (index >= questions.length) {
    finishQuiz();
    return;
  }

  renderQuestion();
});

restartBtn.addEventListener("click", startQuiz);

function finishQuiz() {
  clearInterval(timerId);
  questionText.textContent = "All questions completed.";
  answersEl.innerHTML = "";
  nextBtn.disabled = true;
  resultEl.classList.remove("hidden");
  scoreText.textContent = `Your Score: ${score}/${questions.length}`;
}

startQuiz();
