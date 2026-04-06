let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userscorePara = document.querySelector("#user-score");
const compscorePara = document.querySelector("#comp-score");

const gencompChoice =() => {
    const options = ["rock", "paper","scissor"];
   const randIdx =Math.floor( Math.random() * 3);
   return options[randIdx];
};
const drawgame =() => {
    
    msg.innerText = "Game was draw. Play Again";
    msg.style.backgroundColor = "black";
};

const showWinner =(userWin, userchoice, compChoice) => {
    if (userWin) {
        userscore++;
        userscorePara.innerText = userscore;
        msg.innerText = `you win! your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compscore++;
        compscorePara.innerText = compscore;
        
        msg.innerText = `you lose! ${compChoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
};

const playgame = (userchoice) => {

//generate computer choice
const compChoice = gencompChoice();


if (userchoice === compChoice){
    //draw game
    drawgame();
}else{
    let userWin = true;
    if(userchoice ==="rock"){
        //scissors, paper
        userWin = compChoice === "paper" ? false: true;
    } else if(userchoice === "paper"){
        //rock, scissors
        userWin = compChoice === "scissors" ? false : true;
    }else{
        //rock,paper
        userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userchoice, compChoice);
}
};

choices.forEach((choice) => { 
    choice.addEventListener("click", () => {
    const userchoice = choice.getAttribute("id");
    playgame(userchoice);
});
});