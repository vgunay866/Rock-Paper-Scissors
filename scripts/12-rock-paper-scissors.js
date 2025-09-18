let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};

let isAutoPlaying = false;
let intervalId;
let autoPlayRounds = 0;

updateScoreElement();

function autoPlay() {
  if (!isAutoPlaying) {
    intervalId = setInterval(() => {
      const playerMove = pickComputerMove();
      playGame(playerMove);
      autoPlayRounds++;
      document.querySelector('.js-extra-info').innerHTML = `Auto Play Rounds: ${autoPlayRounds}`;
    }, 1000);
    isAutoPlaying = true;
  } else {
    clearInterval(intervalId);
    isAutoPlaying = false;
  }
}

function resetScore() {
  score = { wins: 0, losses: 0, ties: 0 };
  localStorage.removeItem('score');
  autoPlayRounds = 0;
  updateScoreElement();
  document.querySelector('.js-result').innerHTML = "Score Reset!";
  document.querySelector('.js-extra-info').innerHTML = "";
}

document.querySelector('.js-rock-button').addEventListener('click', () => playGame('rock'));
document.querySelector('.js-paper-button').addEventListener('click', () => playGame('paper'));
document.querySelector('.js-scissors-button').addEventListener('click', () => playGame('scissors'));

document.body.addEventListener('keydown', (event) => {
  if (event.key === 'r') playGame('rock');
  else if (event.key === 'p') playGame('paper');
  else if (event.key === 's') playGame('scissors');
});

function playGame(playerMove) {
  const computerMove = pickComputerMove();
  let result = '';

  if (playerMove === 'scissors') {
    result = (computerMove === 'rock') ? 'You lose.' :
             (computerMove === 'paper') ? 'You win.' : 'Tie.';
  } else if (playerMove === 'paper') {
    result = (computerMove === 'rock') ? 'You win.' :
             (computerMove === 'paper') ? 'Tie.' : 'You lose.';
  } else if (playerMove === 'rock') {
    result = (computerMove === 'rock') ? 'Tie.' :
             (computerMove === 'paper') ? 'You lose.' : 'You win.';
  }

  if (result === 'You win.') score.wins++;
  else if (result === 'You lose.') score.losses++;
  else score.ties++;

  localStorage.setItem('score', JSON.stringify(score));
  updateScoreElement();

  document.querySelector('.js-result').innerHTML = result;
  document.querySelector('.js-moves').innerHTML = `
    You <img src="images/${playerMove}-emoji.png" class="move-icon"> 
    <img src="images/${computerMove}-emoji.png" class="move-icon"> Computer
  `;
}

function updateScoreElement() {
  const totalGames = score.wins + score.losses + score.ties;
  const winRate = totalGames > 0 ? ((score.wins / totalGames) * 100).toFixed(1) : 0;
  document.querySelector('.js-score').innerHTML = 
    `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties} <br>Win Rate: ${winRate}%`;
}

function pickComputerMove() {
  const randomNumber = Math.random();
  if (randomNumber < 1/3) return 'rock';
  else if (randomNumber < 2/3) return 'paper';
  else return 'scissors';
}
