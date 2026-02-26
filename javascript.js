let playerScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return 'tie';
    }

    if (
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'human';
    }

    return 'computer';
}

function updateUI(humanChoice, computerChoice, winner) {
    const resultText = document.getElementById('resultText');
    const playerScoreEl = document.getElementById('playerScore');
    const computerScoreEl = document.getElementById('computerScore');

    let message = `You chose ${humanChoice}, computer chose ${computerChoice}. `;

    if (winner === 'human') {
        playerScore += 1;
        message += 'You win!';
    } else if (winner === 'computer') {
        computerScore += 1;
        message += 'Computer wins!';
    } else {
        message += "It's a tie!";
    }

    resultText.textContent = message;
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;

   if (playerScore === 5 || computerScore === 5) {

    let finalMessage;

    if (winner === 'human') {
        finalMessage = "You win the game!";
    } else {
        finalMessage = "Computer wins the game!";
    }

    alert("Game over! " + finalMessage);

    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    }
}


function setupGame() {
    const buttons = document.querySelectorAll('.choice');

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const humanChoice = button.getAttribute('data-choice');
            const computerChoice = getComputerChoice();
            const winner = playRound(humanChoice, computerChoice);

            updateUI(humanChoice, computerChoice, winner);
        });
    });
}


setupGame();

