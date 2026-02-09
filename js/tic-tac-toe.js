// --- DOM ---
const cells = document.querySelectorAll(".cell");
const messageEl = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");
const scoreXEl = document.getElementById("scoreX");
const scoreOEl = document.getElementById("scoreO");

// --- СОСТОЯНИЕ ИГРЫ ---
let board;
let currentPlayer;
let gameActive;
let scoreX = 0;
let scoreO = 0;

// --- ПОБЕДНЫЕ КОМБИНАЦИИ ---
const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// --- СТАРТ / СБРОС ---
function startGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  messageEl.textContent = "Ход игрока X";

  cells.forEach(cell => {
    cell.textContent = "";
    cell.className = "cell";
  });
}

// --- КЛИК ПО КЛЕТКЕ ---
function handleCellClick(e) {
  const index = e.target.dataset.index;

  if (!gameActive || board[index] !== "") return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add("show", currentPlayer.toLowerCase());

  if (checkWin()) return;

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  messageEl.textContent =
    currentPlayer === "X" ? "Ход игрока X" : "Ход компьютера O";

  if (currentPlayer === "O") {
    setTimeout(computerMove, 500);
  }
}

// --- ХОД КОМПЬЮТЕРА ---
function computerMove() {
  if (!gameActive) return;

  const emptyCells = board
    .map((v, i) => v === "" ? i : null)
    .filter(v => v !== null);

  const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  board[randomIndex] = "O";

  const cell = cells[randomIndex];
  cell.textContent = "O";
  cell.classList.add("show", "o");

  if (!checkWin()) {
    currentPlayer = "X";
    messageEl.textContent = "Ход игрока X";
  }
}

// --- ПРОВЕРКА ПОБЕДЫ ---
function checkWin() {
  for (let pattern of winPatterns) {
    if (pattern.every(i => board[i] === currentPlayer)) {
      gameActive = false;
      messageEl.textContent = `Победил ${currentPlayer}!`;

      if (currentPlayer === "X") {
        scoreX++;
        scoreXEl.textContent = scoreX;
      } else {
        scoreO++;
        scoreOEl.textContent = scoreO;
      }
      return true;
    }
  }

  if (!board.includes("")) {
    gameActive = false;
    messageEl.textContent = "Ничья!";
    return true;
  }
  return false;
}

// --- СОБЫТИЯ ---
cells.forEach(cell =>
  cell.addEventListener("click", handleCellClick)
);

resetBtn.addEventListener("click", startGame);

// --- ЗАПУСК ---
startGame();
