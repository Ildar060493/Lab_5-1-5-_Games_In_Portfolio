const icons = ["🍎","🍌","🍒","🍇","🍓","🍍","🥝","🍑"];
let cards = [...icons, ...icons];
let firstCard = null;
let secondCard = null;
let lock = false;
let matchedPairs = 0;
let seconds = 0;
let timer = null;

const game = document.getElementById("game");
const timeEl = document.getElementById("time");
const pairsEl = document.getElementById("pairs");
const restartBtn = document.getElementById("restartBtn");

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startGame() {
    game.innerHTML = "";
    cards = shuffle(cards);
    firstCard = secondCard = null;
    lock = false;
    matchedPairs = 0;
    seconds = 0;
    pairsEl.textContent = "0";
    timeEl.textContent = "0";
    clearInterval(timer);

    timer = setInterval(() => {
        seconds++;
        timeEl.textContent = seconds;
    }, 1000);

    cards.forEach(icon => {
        const card = document.createElement("div");
        card.className = "card";
        card.dataset.icon = icon;
        card.addEventListener("click", () => openCard(card));
        game.appendChild(card);
    });
}

function openCard(card) {
    if (lock || card.classList.contains("open") || card.classList.contains("matched")) return;

    card.classList.add("open");
    card.textContent = card.dataset.icon;

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    lock = true;

    if (firstCard.dataset.icon === secondCard.dataset.icon) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        matchedPairs++;
        pairsEl.textContent = matchedPairs;
        resetTurn();

        if (matchedPairs === icons.length) {
            clearInterval(timer);
            setTimeout(() => {
                alert(`🎉 Победа! Время: ${seconds} сек`);
            }, 300);
        }
    } else {
        setTimeout(() => {
            firstCard.textContent = "";
            secondCard.textContent = "";
            firstCard.classList.remove("open");
            secondCard.classList.remove("open");
            resetTurn();
        }, 800);
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lock = false;
}

restartBtn.addEventListener("click", startGame);

startGame();
