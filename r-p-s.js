function getComputerChoice(){
    let choice;
    switch(Math.floor(Math.random()*100)%3){
        case 0:
            choice = "rock"
            break;
        case 1:
            choice = "paper"
            break;
        case 2:
            choice = "scissors"
            break;
    }
    return choice;
}

function getHumanChoice(){
    let choice = prompt("Enter rock, paper or scissors: ");
    return choice.toLowerCase();
}

function playRound(humanChoice, computerChoice){
    let winner;

    if(humanChoice==computerChoice){
        console.log("It's a draw! You both played " + humanChoice + ".");
        winner = 0;
    }
    else if(humanChoice=="rock"){
        if(computerChoice=="paper"){
            console.log("You lose! Paper beats rock.");
            winner = 1;
        }
        else{
            console.log("You win! Rock beats scissors.");
            winner = -1;
        }
    }
    else if(humanChoice=="paper"){
        if(computerChoice=="scissors"){
            console.log("You lose! Scissors beat paper.");
            winner = 1;
        }
        else{
            console.log("You win! Paper beats rock.");
            winner = -1;
        }
    }
    else if(humanChoice=="scissors"){
        if(computerChoice=="rock"){
            console.log("You lose! Rock beats scissors.");
            winner = 1;
        }
        else{
            console.log("You win! Scissors beat paper.");
            winner = -1;
        }
    }

    return winner;
}

function playGame(){
    let humanScore = 0, computerScore = 0;

    for(let i=0; i<5; ++i){
        let score = playRound(getHumanChoice(), getComputerChoice());
        if(score<0)
            humanScore++;
        else
            computerScore += score;
    }

    if(humanScore==computerScore)
        console.log("It's a draw.");
    else if(humanScore>computerScore)
        console.log("You won!");
    else
        console.log("You lost!");

    console.log(`Final Score: you - ${humanScore} +  vs computer - ${computerScore}`);
}

playGame();


