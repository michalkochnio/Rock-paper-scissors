const options = document.querySelectorAll('.player-pick-picture');
const startGameBtn = document.getElementById('startGame');
const resetStatsBtn = document.getElementById('resetStats');
const gameResult = document.querySelector('.game-result');
const picks = document.querySelector('.picks');
const gameStatistics = document.querySelector('.game-stats');
const list = document.querySelector('ul');

// OBJ FOR STATISTICS
let gamesStats = loadStats('stats') || {
  wins: 0,
  losses: 0,
  ties: 0,
};
//LAST 5 ARRAY
let lastFiveGames =
  loadStats('lastFiveGames') || new Array(5).fill(' - ' + 'vs.' + ' -  (CPU)');

//STATISTICS onLoad
 document.addEventListener('DOMContentLoaded', () => {
  updateScore();
  renderList();
 })
//COMPUTER PICK
function computerPick() {
  const index = Math.floor(Math.random() * options.length);
  return options[index].id;
}
//PLAYER PICK
function playerPick() {
  for (const option of options) {
    if (option.classList.contains('active')) {
      return option.id;
    }
  }
}
//GAME RESULT
function checkResult(player, computer) {
  // if (player === computer) {
  //   gamesStats.ties++;
  //   saveStats('stats', gamesStats);
  //   return 'Tie!';
  // }
  // if (
  //   (player === 'rock' && computer === 'paper') ||
  //   (player === 'paper' && computer === 'scissors') ||
  //   (player === 'scissors' && computer === 'rock')
  // ) {
  //   gamesStats.losses++;
  //   saveStats('stats', gamesStats);
  //   return 'You lost!';
  // } else {
  //   gamesStats.wins++;
  //   saveStats('stats', gamesStats);
  //   return 'You won!';
  // }

  //MAP FOR LOST CONDITION
  const lostMap = {
    rock: 'paper',
    paper: 'scissors',
    scissors: 'rock',
  };

   if (player === computer) {
     gamesStats.ties++;
     saveStats('stats', gamesStats);
     return 'Tie!';
    }
   if(lostMap[player] === computer) {
    gamesStats.losses++;
    saveStats('stats', gamesStats);
    return 'You lost!';
    }

  gamesStats.wins++;
  saveStats('stats', gamesStats);
  return 'You won!';
}

//INIT GAME 
function playGame() {
  const player = playerPick();
  if (!player) return alert('You have to pick an option');
  const computer = computerPick();
  const result = checkResult(player, computer);
  updateInfo(player, computer, result);
  removeClassActive(options);
}
// UPDATE STATISTICS
function updateInfo(player, computer, result) {
  gameResult.textContent = result;

  gameResult.classList.remove('result-animate');
  void gameResult.offsetWidth;
  gameResult.classList.add('result-animate');
  picks.textContent = `${player.toUpperCase()} vs. ${computer.toUpperCase()} (CPU)`;

  addLastGame(
    `${player.toUpperCase()} vs. ${computer.toUpperCase()} (CPU) / ${result} - ${getCurrentDate()}`
  );
  renderList();
  updateScore();
}
//SAVE STATISTICS
function saveStats(name, data) {
  localStorage.setItem(name, JSON.stringify(data));
}
//LOAD STATISTICS
function loadStats(name) {
  return JSON.parse(localStorage.getItem(name));
}

function removeClassActive(pictures) {
  pictures.forEach((option) => option.classList.remove('active'));
}
//RESET STATISTICS
function resetStats() {
  gamesStats = {
    wins: 0,
    losses: 0,
    ties: 0,
  };
  lastFiveGames = new Array(5).fill(' - ' + 'vs.' + ' -  (CPU)');

  saveStats('stats', gamesStats);
  saveStats('lastFiveGames', lastFiveGames);

  updateScore();
  renderList();
  picks.textContent = ' - vs. - (CPU)';
  gameResult.textContent = 'Pick an option';
  removeClassActive(options);
}

function updateScore() {
  gameStatistics.textContent = `Wins: ${gamesStats.wins}, Losses: ${gamesStats.losses}, Ties: ${gamesStats.ties}`;
}

function addLastGame(result) {
  const lastGame = result;
  lastFiveGames.unshift(lastGame);
  lastFiveGames.pop();
  saveStats('lastFiveGames', lastFiveGames);
}

function renderList() {
  list.innerHTML = '';
  lastFiveGames.forEach((element) => {
    const li = document.createElement('li');
    li.textContent = element;
    list.appendChild(li);
  });
} 
function getCurrentDate() {
  const currentTime = new Date().toLocaleString();
  return currentTime;
}
//LISTENER FOR .active CLASS
options.forEach((option) => {
  option.addEventListener('click', () => {
    removeClassActive(options);
    option.classList.add('active');
  });
});

// BUTTONS EVENT LISTENERS
startGameBtn.addEventListener('click', playGame);
resetStatsBtn.addEventListener('click', resetStats);
