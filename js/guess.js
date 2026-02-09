// --- Инициализация ---
let secretNumber;
let attemptsLeft;
let maxAttempts = 10;
let record = JSON.parse(localStorage.getItem("guessNumberRecord")) || 0;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");
const attemptsDiv = document.getElementById("attempts");
const recordDiv = document.getElementById("record");

// --- Функции ---
function startGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attemptsLeft = maxAttempts;
    message.textContent = "";
    attemptsDiv.textContent = `Осталось попыток: ${attemptsLeft}`;
    guessInput.disabled = false;
    guessBtn.disabled = false;
    guessInput.value = "";
    recordDiv.textContent = `Рекорд: ${record} очков`;
}

function endGame(win = false) {
    guessInput.disabled = true;
    guessBtn.disabled = true;
    if(win) {
        message.innerHTML = `<span class="highlight">🎉 Вы угадали число ${secretNumber}!</span>`;
        if(attemptsLeft > record) {
            record = attemptsLeft;
            localStorage.setItem("guessNumberRecord", record);
            recordDiv.textContent = `Рекорд: ${record} очков`;
        }
    } else {
        message.innerHTML = `<span class="highlight">💥 Вы проиграли! Загаданное число было ${secretNumber}.</span>`;
    }
}

// --- Основная логика ---
guessBtn.addEventListener("click", () => {
    const guess = parseInt(guessInput.value);
    if(isNaN(guess) || guess < 1 || guess > 100) {
        message.innerHTML = `<span class="highlight">Введите число от 1 до 100!</span>`;
        return;
    }

    attemptsLeft--;
    attemptsDiv.textContent = `Осталось попыток: ${attemptsLeft}`;

    if(guess === secretNumber) {
        endGame(true);
    } else if(guess < secretNumber) {
        message.textContent = "Загаданное число больше!";
        animateMessage();
    } else {
        message.textContent = "Загаданное число меньше!";
        animateMessage();
    }

    if(attemptsLeft <= 0 && guess !== secretNumber) {
        endGame(false);
    }

    guessInput.value = "";
    guessInput.focus();
});

// --- Перезапуск игры ---
restartBtn.addEventListener("click", startGame);

// --- Анимация подсказки ---
function animateMessage() {
    message.classList.add("highlight");
    setTimeout(() => {
        message.classList.remove("highlight");
    }, 500);
}

// --- Старт игры при загрузке ---
startGame();
