let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');

const playGame = (userChoice) => {
    const computerChoices = ['rock', 'paper', 'scissors'];
    const computerChoice = computerChoices[Math.floor(Math.random() * 3)];
    console.log(`User choice: ${userChoice}, Computer choice: ${computerChoice}`);
    // alert(`User choice: ${userChoice}, Computer choice: ${computerChoice}`);

    if (userChoice === computerChoice) {
        document.getElementById('result-message').innerText = `It's a tie! computer also chose ${computerChoice}`;
        document.getElementById('result-message').style.backgroundColor = "gray";
    } else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') || 
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        document.getElementById('result-message').innerText = `You win! your ${userChoice} beats computer's ${computerChoice}`;
        document.getElementById('result-message').style.backgroundColor = "green";
        userScore++;
        document.getElementById('user-score').innerText = userScore;
    } else {
        document.getElementById('result-message').innerText = `Computer wins! computer's ${computerChoice} beats your ${userChoice}`;
        document.getElementById('result-message').style.backgroundColor = "red";
        computerScore++;
        document.getElementById('computer-score').innerText = computerScore;
    }
}; 

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener('click', () => {

        playGame(choice.id);
        // console.log(`Clicked on: ${choice.id}`);
    
    });
});