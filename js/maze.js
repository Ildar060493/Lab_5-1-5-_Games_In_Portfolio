// Лабиринт с 5 уровнями
const levels = [
  [
    "########",
    "#P  #  #",
    "# ##   #",
    "#    #E#",
    "########"
  ],
  [
    "#########",
    "#P #    #",
    "#  ## # #",
    "# ##    #",
    "#    # E#",
    "#########"
  ],
  [
    "##########",
    "#P  #    #",
    "# ## ### #",
    "#    #   #",
    "# ##   #E#",
    "##########"
  ],
  [
    "###########",
    "#P    ##  #",
    "# ## ## # #",
    "#    #    #",  // путь к выходу свободен
    "# ##   # #",
    "#     # E#",
    "###########"
  ],
  [
    "############",
    "#P   ###   #",
    "# ##  ## # #",
    "#    #     #",  // убрал стену, блокирующую выход
    "# ##   #   #",
    "#   #     #E#",
    "############"
  ]
];

let currentLevel = 0;
let playerPos = {x:0, y:0};
let timerInterval;
let seconds = 0;

// Преобразуем строки в массивы для удобного редактирования
function getLevelArray(level) {
  return level.map(row => row.split(''));
}

let currentMaze = getLevelArray(levels[currentLevel]);

const mazeContainer = document.getElementById("maze");
const levelSpan = document.getElementById("level");
const timerSpan = document.getElementById("timer");
const messageDiv = document.getElementById("message");
const resetBtn = document.getElementById("resetLabyrinth");

// Построение карты
function renderMaze() {
  mazeContainer.innerHTML = "";
  for(let y=0; y<currentMaze.length; y++){
    for(let x=0; x<currentMaze[y].length; x++){
      const cell = document.createElement("div");
      cell.classList.add("cell");
      const val = currentMaze[y][x];
      if(val === "#") cell.classList.add("wall");
      else if(val === "P") cell.classList.add("player");
      else if(val === "E") cell.classList.add("exit");
      mazeContainer.appendChild(cell);
    }
  }
  mazeContainer.style.gridTemplateRows = `repeat(${currentMaze.length}, 50px)`;
  mazeContainer.style.gridTemplateColumns = `repeat(${currentMaze[0].length}, 50px)`;
}

// Находим стартовую позицию игрока
function findPlayer() {
  for(let y=0;y<currentMaze.length;y++){
    for(let x=0;x<currentMaze[y].length;x++){
      if(currentMaze[y][x]==='P') return {x,y};
    }
  }
}

// Двигаем игрока
function movePlayer(dx, dy){
  const newX = playerPos.x + dx;
  const newY = playerPos.y + dy;

  if(newY <0 || newY >= currentMaze.length || newX <0 || newX >= currentMaze[0].length) return;
  const targetCell = currentMaze[newY][newX];

  if(targetCell === "#") return; // стена
  if(targetCell === "E") { // достигли выхода
    clearInterval(timerInterval);
    if(currentLevel < levels.length -1){
      messageDiv.textContent = `Уровень ${currentLevel+1} пройден! Переходим к следующему уровню.`;
      setTimeout(() => {
        currentLevel++;
        seconds = 0;
        messageDiv.textContent = "";
        currentMaze = getLevelArray(levels[currentLevel]);
        playerPos = findPlayer();
        renderMaze();
        startTimer();
        updateLevel();
      }, 1000);
    } else {
      messageDiv.textContent = `Поздравляем! Все уровни пройдены за ${seconds} секунд!`;
    }
    return;
  }

  // Перемещаем
  currentMaze[playerPos.y][playerPos.x] = " ";
  currentMaze[newY][newX] = "P";
  playerPos = {x:newX, y:newY};
  renderMaze();
}

// Управление клавишами
document.addEventListener("keydown", e => {
  switch(e.key){
    case "ArrowUp": movePlayer(0,-1); break;
    case "ArrowDown": movePlayer(0,1); break;
    case "ArrowLeft": movePlayer(-1,0); break;
    case "ArrowRight": movePlayer(1,0); break;
  }
});

// Таймер
function startTimer(){
  clearInterval(timerInterval);
  timerInterval = setInterval(()=>{
    seconds++;
    timerSpan.textContent = `Время: ${seconds} с`;
  },1000);
}

// Сброс уровня
resetBtn.addEventListener("click", ()=>{
  seconds = 0;
  messageDiv.textContent = "";
  currentMaze = getLevelArray(levels[currentLevel]);
  playerPos = findPlayer();
  renderMaze();
  startTimer();
});

// Обновление уровня
function updateLevel(){
  levelSpan.textContent = `Уровень: ${currentLevel+1}`;
}

// Старт игры
playerPos = findPlayer();
renderMaze();
updateLevel();
startTimer();
