"use strict";

const questions = [
  { expr: "int arr[5]; sizeof(arr) / sizeof(arr[0])", correct: "5" },
  { expr: "int arr[3] = {1,2,3}; arr[0]", correct: "1" },
  { expr: "int arr[3] = {1,2,3}; arr[2]", correct: "3" },
  { expr: "int arr[4] = {10,20,30,40}; arr[1] + arr[3]", correct: "60" },
  { expr: "int arr[5] = {1,2,3,4,5}; arr[4] - arr[0]", correct: "4" },
  { expr: "int arr[5] = {1,2,3,4,5}; sizeof(arr)", correct: "20" },
  { expr: "char a[4] = {'a','b','c','d'}; sizeof(a)", correct: "4" },
  { expr: "int arr[10]; sizeof(arr)", correct: "40" },
  { expr: "int arr[5] = {10,20,30,40,50}; arr[1] * arr[3]", correct: "800" },
  { expr: "int arr[3] = {5,6,7}; arr[0] + arr[1] + arr[2]", correct: "18" },
  { expr: "int arr[4] = {2,4,6,8}; arr[3] / 2", correct: "4" },
  { expr: "int arr[4] = {2,4,6,8}; arr[2] % 5", correct: "1" },
  { expr: "int arr[3] = {1,2,3}; arr[5]", correct: "undefined" },
  { expr: "int arr[3] = {1,2,3}; sizeof(arr) / sizeof(int)", correct: "3" },
  { expr: 'char arr[6] = "Hello"; arr[0]', correct: "H" },
  { expr: 'char arr[6] = "Hello"; arr[4]', correct: "o" },
  { expr: 'char arr[6] = "Hello"; arr[5]', correct: "0" },
  { expr: "int arr[5] = {1,2,3}; arr[3]", correct: "0" },
  { expr: "int arr[5] = {1,2,3}; arr[4]", correct: "0" },
  { expr: "int arr[5] = {0}; arr[2]", correct: "0" },
  { expr: "int arr[5] = {1,2,3,4,5}; *(arr + 2)", correct: "3" },
  { expr: "int arr[5] = {1,2,3,4,5}; *(arr + 4)", correct: "5" },
  { expr: "int arr[5] = {1,2,3,4,5}; *(arr + 0)", correct: "1" },
  { expr: "int arr[4] = {4,3,2,1}; arr[0] > arr[3]", correct: "true" },
  { expr: "int arr[4] = {4,3,2,1}; arr[1] < arr[2]", correct: "false" },
  { expr: "int arr[4] = {4,3,2,1}; arr[1] == 3", correct: "true" },
  { expr: "int arr[3] = {9,8,7}; arr[0] - arr[2]", correct: "2" },
  { expr: "int arr[3] = {9,8,7}; arr[2] * arr[1]", correct: "56" },
  { expr: "int arr[3] = {2,4,8}; arr[2] / arr[0]", correct: "4" },
  { expr: "int arr[3] = {2,4,8}; arr[1] % arr[0]", correct: "0" },
  {
    expr: "int arr[4] = {1,1,1,1}; arr[0] + arr[1] + arr[2] + arr[3]",
    correct: "4",
  },
  { expr: "int arr[5] = {1,2,3,4,5}; sizeof(arr[2])", correct: "4" },
  { expr: "char arr[10]; sizeof(arr)", correct: "10" },
  { expr: "double arr[4]; sizeof(arr)", correct: "32" },
  { expr: "double arr[4]; sizeof(arr) / sizeof(double)", correct: "4" },
  { expr: "int arr[2] = {10,20}; (arr[0] + arr[1]) / 2", correct: "15" },
  { expr: "int arr[5] = {1,3,5,7,9}; arr[1] + arr[3]", correct: "10" },
  { expr: "int arr[5] = {1,3,5,7,9}; arr[4] - arr[2]", correct: "4" },
  { expr: "int arr[5] = {5,4,3,2,1}; arr[0] > arr[4]", correct: "true" },
  { expr: "int arr[5] = {5,4,3,2,1}; arr[2] == 3", correct: "true" },
];

let current = 0;
let correctCount = 0;
let wrongCount = 0;
let timeLeft = 300; // 5 хвилин
let timerId;

// Функція перемішування
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("timer").textContent = timeLeft;
});

function startTimer() {
  timerId = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      endGame();
    }
  }, 1000);
}

function showQuestion() {
  if (current >= questions.length) {
    endGame();
    return;
  }
  const q = questions[current];
  document.getElementById("expr").textContent = `Вираз: ${q.expr}`;
  document.getElementById("answer").value = "";
  document.getElementById("result").textContent = "";
}

function checkAnswer() {
  const user = document.getElementById("answer").value.trim();
  const correct = questions[current].correct;

  if (user === correct) {
    correctCount++;
    document.getElementById("result").textContent = "✅ Правильно!";
  } else {
    wrongCount++;
    document.getElementById(
      "result"
    ).textContent = `❌ Неправильно! Правильна: ${correct}`;
  }

  document.getElementById("correctCount").textContent = correctCount;
  document.getElementById("wrongCount").textContent = wrongCount;

  current++;
  if (current < questions.length) {
    setTimeout(showQuestion, 1200);
  } else {
    endGame();
  }
}

function endGame() {
  clearInterval(timerId);
  document.getElementById("expr").textContent = "Гру завершено!";
  document.getElementById(
    "result"
  ).innerHTML = `🏁 Результат:<br>✅ Правильних: ${correctCount}<br>❌ Помилок: ${wrongCount}`;
  document.querySelector("input").style.display = "none";
  document.querySelector("button").style.display = "none";
}

// ✨ Старт гри
shuffle(questions); // перемішуємо — повторів нема
showQuestion();
startTimer();
