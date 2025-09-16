let userScore= 0;
let compScore= 0;

const choices= document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const gencompChoice= () => {
    const options = ["rock", "paper", "scissors"];
    //rock, paper, scissors
    const randomIdx= Math.floor(Math.random() * 3);
    return options[randomIdx];
};

const drawGame= () => {
    console.log("game was draw.");
    msg.innerText = "Game Draw! Play again.";
    msg.style.backgroundColor = "#ffff00";
};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        console.log ("You Won!");
        msg.innerText = `You Won! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "#2cff05";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        console.log ("You Lost!");
        msg.innerText = `You Lost! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "#ff0037ff";
    }
};

const playGame= (userChoice)=> {
    console.log("user choice= ", userChoice);
    //Generate computer choice
    const compChoice = gencompChoice();
    console.log("comp choice= ", compChoice);

    if (userChoice === compChoice) {
        //Draw game
        drawGame();

    } else {
        let userWin= true;
        if (userChoice === "rock") {
            //scissors, paper
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            //rock, scissors
            userWin = compChoice === "scissors" ? false : true;
        } else {
            //rock, paper
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
     }
};

choices.forEach((choice) => {
        choice.addEventListener("click", () =>{
            const userChoice= choice.getAttribute("id");
        playGame(userChoice);
    });
});

