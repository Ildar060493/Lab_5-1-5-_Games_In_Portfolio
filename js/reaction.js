const target = document.getElementById("targetBtn");
const gameArea = document.getElementById("reactionGame");
const hitsEl = document.getElementById("hits");
const avgEl = document.getElementById("avg");
const timeEl = document.getElementById("time");
const resetBtn = document.getElementById("resetBtn");

let timeLeft = 30;
let hits = 0;
let reactionTimes = [];
let timer = null;
let appearTimeout = null;
let startTime = 0;

// --- Старт таймера ---
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;
        if(timeLeft <= 0) endGame();
    }, 1000);
}

// --- Появление кнопки в случайной позиции ---
function showTarget() {
    const x = Math.random() * (gameArea.clientWidth - target.offsetWidth);
    const y = Math.random() * (gameArea.clientHeight - target.offsetHeight);

    target.style.left = x + "px";
    target.style.top = y + "px";
    target.style.display = "block";

    startTime = Date.now();
}

// --- Обработка клика ---
target.addEventListener("click", () => {
    const reaction = Date.now() - startTime;
    reactionTimes.push(reaction);
    hits++;
    hitsEl.textContent = hits;

    const avg = reactionTimes.reduce((a,b)=>a+b,0)/reactionTimes.length;
    avgEl.textContent = avg.toFixed(0);

    target.style.display = "none";

    // Появление новой кнопки через 1-5 секунд
    const delay = Math.random() * 4000 + 1000;
    appearTimeout = setTimeout(showTarget, delay);
});

// --- Конец игры ---
function endGame() {
    clearInterval(timer);
    clearTimeout(appearTimeout);
    target.style.display = "none";
    alert(`⏱ Игра окончена!\nУспешные нажатия: ${hits}\nСредняя реакция: ${avgEl.textContent} мс`);
}

// --- Сброс ---
resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    clearTimeout(appearTimeout);
    timeLeft = 30;
    hits = 0;
    reactionTimes = [];
    hitsEl.textContent = 0;
    avgEl.textContent = 0;
    timeEl.textContent = 30;
    target.style.display = "none";
    startTimer();
    const delay = Math.random() * 4000 + 1000;
    appearTimeout = setTimeout(showTarget, delay);
});

// --- Автозапуск ---
startTimer();
const delay = Math.random() * 4000 + 1000;
appearTimeout = setTimeout(showTarget, delay);
