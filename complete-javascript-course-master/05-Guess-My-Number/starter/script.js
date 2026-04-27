'use strict';

//1. selecting and manipulating elements:

/*

// get
console.log(document.querySelector('.message'));
console.log(document.querySelector('.message').textContent);

// set
document.querySelector('.message').textContent = 'It is a guess game';

// set
document.querySelector('.number').textContent = 12;
document.querySelector('.score').textContent = 10;

// setter for input
document.querySelector('.guess').value = 24;
console.log((document.querySelector('.guess').value = 24));

*/

let secretNumber = Math.trunc(Math.random() * 20) + 1;
// document.querySelector('.number').textContent = secretNumber;
let score = 20;
let highscore = 0;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

// 2. Handling click events
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess, typeof guess);

  //Implementing Game logic
  // when there is no input
  if (!guess) {
    //clicked button without giving any input, it will give 0 , then 0=false, !false= true
    // document.querySelector('.message').textContent = 'No Number!!';
    displayMessage('No Number!!');
  } else if (guess === secretNumber) {
    // document.querySelector('.message').textContent = 'Congratulations!!!Correct Number';
    displayMessage('Congratulations!!!Correct Number');
    document.querySelector('.number').textContent = secretNumber;
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  } else if (guess !== secretNumber) {
    if (score > 1) {
      // document.querySelector('.message').textContent = guess > secretNumber ? 'Too High!' : 'Too Low!';
      displayMessage(guess > secretNumber ? 'Too High!' : 'Too Low!');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      // document.querySelector('.message').textContent = 'Looser! You lost the game';
      displayMessage('Looser! You lost the game');
      document.querySelector('.score').textContent = 0;
    }
  }
  // else if (guess > secretNumber) {
  // if (score > 1) {
  //   document.querySelector('.message').textContent = 'Too High!';
  //   score--;
  //   document.querySelector('.score').textContent = score;
  // } else {
  //   document.querySelector('.message').textContent =
  //     'Looser! You lost the game';
  //   document.querySelector('.score').textContent = 0;
  // }
  // } else if (guess < secretNumber) {
  //   if (score > 1) {
  //     document.querySelector('.message').textContent = 'Too Low!';
  //     score--;
  //     document.querySelector('.score').textContent = score;
  //   } else {
  //     document.querySelector('.message').textContent =
  //       'Looser! You lost the game';
  //     document.querySelector('.score').textContent = 0;
  //   }
  // }
});

document.querySelector('.again').addEventListener('click', function () {
  // document.querySelector('.message').textContent = 'Start guessing...';
  displayMessage('Start guessing...');
  score = 20;
  document.querySelector('.score').textContent = score;
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
});
