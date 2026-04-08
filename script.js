'use strict';

let rn = Math.floor(Math.random() * 20 + 1);
let score = 20;
let highscore = 0;

function displayMessage(message) {
  document.querySelector('.message').textContent = message;
}

function clearGuess() {
  document.querySelector('.guess').value = '';
}

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  if (!guess) {
    displayMessage('⚠️ No number!!');
  } else if (guess !== rn) {
    if (score > 0) {
      displayMessage(guess > rn ? 'Too high!' : 'Too low!');
      document.querySelector('.score').textContent = score--;
      clearGuess();
    } else {
      displayMessage('Game Over 🤣');
      document.querySelector('.score').textContent = 0;
    }
  } else {
    displayMessage('Correct number');
    clearGuess();
    document.querySelector('.number').style.width = '30rem';
    document.querySelector('.number').textContent = rn;
    document.querySelector('body').style.backgroundColor = '#60b347';
    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  }
});

document.querySelector('.again').addEventListener('click', function () {
  rn = Math.floor(Math.random() * 20);
  score = 20;
  document.querySelector('body').style.backgroundColor = '#000000';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.number').textContent = '?';
  displayMessage('Start guessing...');
  clearGuess();
  document.querySelector('.score').textContent = score;
});
