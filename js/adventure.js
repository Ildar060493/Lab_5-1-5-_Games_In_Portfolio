// --- Массивы с элементами игры ---
const heroes = ["Маг", "Рыцарь", "Вор", "Эльф", "Орк"];
const races = ["человек", "гном", "эльф", "орк"];
const places = ["заброшенном замке", "тёмном лесу", "подводном царстве", "огненном вулкане"];
const enemies = ["дракон", "колдун", "демон", "гоблин"];
const rewards = ["легендарный меч", "волшебный амулет", "древний артефакт", "сундук с золотом"];
const events = [
  "вы слышите странный звук вдалеке, который заставляет ваше сердце биться чаще.",
  "туман скрывает дорогу, и каждый шаг кажется опасным.",
  "неожиданно земля дрожит под вашими ногами.",
  "волшебный свет освещает путь перед вами, открывая тайные проходы."
];

// --- Элементы DOM ---
const gameContainer = document.getElementById("gameContainer");
const storiesBlock = document.getElementById("stories");

// --- Вспомогательные функции ---
function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function saveStory(html) {
  let saved = JSON.parse(localStorage.getItem("adventureStories") || "[]");
  saved.unshift(html);
  localStorage.setItem("adventureStories", JSON.stringify(saved));
}

function loadStories() {
  storiesBlock.innerHTML = "";
  let saved = JSON.parse(localStorage.getItem("adventureStories") || "[]");
  saved.forEach(html => {
    const div = document.createElement("div");
    div.classList.add("story-card");
    div.innerHTML = html;
    storiesBlock.appendChild(div);
  });
}

// --- Игровой прогресс ---
let adventure = {
  hero: null,
  race: null,
  place: null,
  enemy: null,
  reward: null
};

// --- Старт игры ---
function startGame() {
  adventure = { hero: null, race: null, place: null, enemy: null, reward: null };
  gameContainer.innerHTML = "";
  stageHero();
}

// --- Выбор героя ---
function stageHero() {
  const div = document.createElement("div");
  div.classList.add("stage");
  div.innerHTML = "<h2>Выберите героя:</h2>";
  heroes.forEach(hero => {
    const btn = document.createElement("button");
    btn.classList.add("choice-btn");
    btn.textContent = hero;
    btn.onclick = () => {
      adventure.hero = hero;
      adventure.race = rand(races);
      showEvent(`Вы выбрали героя ${hero} (${adventure.race}). ${rand(events)}`, stagePlace);
    };
    div.appendChild(btn);
  });
  gameContainer.appendChild(div);
}

// --- Выбор локации ---
function stagePlace() {
  gameContainer.innerHTML = "";
  const div = document.createElement("div");
  div.classList.add("stage");
  div.innerHTML = "<h2>Выберите локацию:</h2>";
  places.forEach(place => {
    const btn = document.createElement("button");
    btn.classList.add("choice-btn");
    btn.textContent = place;
    btn.onclick = () => {
      adventure.place = place;
      showEvent(`Вы отправились в ${place}. ${rand(events)}`, stageEnemy);
    };
    div.appendChild(btn);
  });
  gameContainer.appendChild(div);
}

// --- Выбор врага ---
function stageEnemy() {
  gameContainer.innerHTML = "";
  const div = document.createElement("div");
  div.classList.add("stage");
  div.innerHTML = "<h2>Выберите врага:</h2>";
  enemies.forEach(enemy => {
    const btn = document.createElement("button");
    btn.classList.add("choice-btn");
    btn.textContent = enemy;
    btn.onclick = () => {
      adventure.enemy = enemy;
      adventure.reward = rand(rewards);
      showEvent(`Вы столкнулись с ${enemy}! ${rand(events)}`, endGame);
    };
    div.appendChild(btn);
  });
  gameContainer.appendChild(div);
}

// --- Показываем промежуточные события с задержкой ---
function showEvent(text, callback) {
  gameContainer.innerHTML = "";
  const div = document.createElement("div");
  div.classList.add("story-card");
  div.innerHTML = `<p>${text}</p>`;
  gameContainer.appendChild(div);
  // Анимация
  div.animate([
    { transform: 'scale(0.9)', opacity: 0 },
    { transform: 'scale(1.05)', opacity: 1 },
    { transform: 'scale(1)', opacity: 1 }
  ], { duration: 600, easing: 'ease-out' });
  // Переход к следующему этапу через 2.5 сек
  setTimeout(callback, 2500);
}

// --- Конец игры ---
function endGame() {
  gameContainer.innerHTML = "";
  const div = document.createElement("div");
  div.classList.add("story-card");
  div.innerHTML = `
    <p>⚔ <strong>${adventure.hero}</strong> (${adventure.race}) оказался в <strong>${adventure.place}</strong> и вступил в бой с <strong>${adventure.enemy}</strong>, получив <strong>${adventure.reward}</strong>!</p>
    <button id="restartBtn" class="choice-btn">Сыграть снова</button>
  `;
  gameContainer.appendChild(div);
  saveStory(div.innerHTML);

  document.getElementById("restartBtn").onclick = startGame;

  div.animate([
    { transform: 'scale(0.8)', opacity: 0 },
    { transform: 'scale(1.05)', opacity: 1 },
    { transform: 'scale(1)', opacity: 1 }
  ], { duration: 500, easing: 'ease-out' });
}

// --- Загрузка истории и старт игры ---
loadStories();
startGame();
