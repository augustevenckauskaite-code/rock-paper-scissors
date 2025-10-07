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
    return choice;
}

console.log(getComputerChoice());
console.log(getHumanChoice());