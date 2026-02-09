let score = 0;
let timeLeft = 30;
let combo = 1;
let lastClick = 0;
let timer = null;
let started = false;

const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const comboEl = document.getElementById("combo");
const recordEl = document.getElementById("record");
const bar = document.getElementById("timeBar");
const btn = document.getElementById("clickBtn");
const result = document.getElementById("result");

let record = localStorage.getItem("clickerRecord") || 0;
recordEl.textContent = record;

btn.addEventListener("click", (e) => {
  if (!started) startGame();
  if (timeLeft <= 0) return;

  const now = Date.now();
  combo = now - lastClick < 400 ? combo + 1 : 1;
  lastClick = now;

  score += combo;
  scoreEl.textContent = score;
  comboEl.textContent = combo;

  btn.style.transform = "scale(1.15)";
  setTimeout(() => btn.style.transform = "scale(1)", 80);

  spawnParticles(e.offsetX, e.offsetY);
});

document.getElementById("resetBtn").addEventListener("click", resetGame);

function startGame() {
  started = true;
  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    bar.style.width = (timeLeft / 30) * 100 + "%";

    if (timeLeft === 0) endGame();
  }, 1000);
}

function endGame() {
  clearInterval(timer);
  result.textContent = `⛔ Конец! Очки: ${score}`;

  if (score > record) {
    record = score;
    localStorage.setItem("clickerRecord", record);
    recordEl.textContent = record;
    result.textContent += " 🎉 НОВЫЙ РЕКОРД!";
  }
}

function resetGame() {
  clearInterval(timer);
  score = 0;
  timeLeft = 30;
  combo = 1;
  started = false;

  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  comboEl.textContent = combo;
  bar.style.width = "100%";
  result.textContent = "";
}

function spawnParticles(x, y) {
  for (let i = 0; i < 6; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.background = `hsl(${Math.random() * 360}, 80%, 60%)`;
    p.style.left = x + "px";
    p.style.top = y + "px";
    p.style.setProperty("--x", `${Math.random() * 80 - 40}px`);
    p.style.setProperty("--y", `${Math.random() * 80 - 40}px`);

    btn.appendChild(p);
    setTimeout(() => p.remove(), 600);
  }
}

