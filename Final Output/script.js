const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const gameBoard = document.getElementById("gameBoard");
const stageText = document.getElementById("stage");
const movesText = document.getElementById("moves");
const timerText = document.getElementById("timer");
const restartBtn = document.getElementById("restartBtn");
const winScreen = document.getElementById("winScreen");

// AUDIO
const bgMusic = document.getElementById("bgMusic");
const stageClearSound = document.getElementById("stageClearSound");
const yaayySound = document.getElementById("yaayySound");

const icons = [
  "🗡️","💀","🛡️","🔥","👹","🧪","🕯️","⚔️","👁️","💎","🔮","🧱"
];

const stages = [
  { pairs: 4, cols: 4 },
  { pairs: 6, cols: 4 },
  { pairs: 8, cols: 4 },
  { pairs: 12, cols: 6 }
];

let currentStage = 0;
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval;

startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  loadStage(currentStage);
});

function startGame() {

  bgMusic.volume = 0.4;
  bgMusic.play();

  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  currentStage = 0;
  loadStage(currentStage);
}

function loadStage(stageIndex) {

  clearInterval(timerInterval);

  const stage = stages[stageIndex];

  stageText.textContent = stageIndex + 1;

  moves = 0;
  timer = 0;
  matchedPairs = 0;

  movesText.textContent = moves;
  timerText.textContent = timer;

  timerInterval = setInterval(() => {
    timer++;
    timerText.textContent = timer;
  }, 1000);

  gameBoard.innerHTML = "";
  gameBoard.style.gridTemplateColumns = `repeat(${stage.cols}, 1fr)`;

  let cards = [...icons.slice(0, stage.pairs), ...icons.slice(0, stage.pairs)];
  shuffle(cards);

  cards.forEach(icon => {

    const card = document.createElement("div");

    card.className =
      "card relative w-20 h-20 md:w-24 md:h-24 cursor-pointer";

    card.dataset.icon = icon;

    card.innerHTML = `
      <div class="front absolute inset-0 bg-gray-800 border-4 border-gray-600 rounded-lg flex items-center justify-center">
        🧱
      </div>

      <div class="back absolute inset-0 bg-yellow-700 border-4 border-yellow-500 rounded-lg flex items-center justify-center text-2xl">
        ${icon}
      </div>
    `;

    card.addEventListener("click", () => flipCard(card));

    gameBoard.appendChild(card);
  });
}

function flipCard(card) {

  if (flippedCards.length === 2 || card.classList.contains("flipped"))
    return;

  card.classList.add("flipped");
  flippedCards.push(card);

  if (flippedCards.length === 2) {

    moves++;
    movesText.textContent = moves;

    const [a, b] = flippedCards;

    if (a.dataset.icon === b.dataset.icon) {

      matchedPairs++;
      flippedCards = [];

      const stage = stages[currentStage];

      if (matchedPairs === stage.pairs) {

        stageClearSound.currentTime = 0;
        stageClearSound.play();

        setTimeout(() => {
          nextStage();
        }, 1000);
      }

    } else {

      setTimeout(() => {
        a.classList.remove("flipped");
        b.classList.remove("flipped");
        flippedCards = [];
      }, 800);
    }
  }
}

function nextStage() {

  currentStage++;

  if (currentStage >= stages.length) {

    bgMusic.pause();

    yaayySound.currentTime = 0;
    yaayySound.play();

    setTimeout(() => {
      gameScreen.classList.add("hidden");
      winScreen.classList.remove("hidden");
    }, 1200);

  } else {
    loadStage(currentStage);
  }
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}