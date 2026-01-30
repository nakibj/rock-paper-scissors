const play = document.getElementById("play");
const optionList = document.querySelector('.options');
const winOrLose = document.querySelector('.winOrLose');
const endOfGame = document.querySelector('.endOfGame');

let rockButton;
let paperButton;
let scissorButton;
let opponent;

const rps = ["rock", "paper", "scissor"];



play.addEventListener("click", ()=>{
    
    setUpButtons();
    setTimeout(playGame, 200);
});

//bring options buttons onto screen
function playGame(){
    play.remove();


    optionList.appendChild(rockButton);
    optionList.appendChild(paperButton);
    optionList.appendChild(scissorButton);
    




}

//Has opponent decide between RPS
function startGame(userMove){
    opponent = rps[Math.floor(Math.random() * 3)];
    
    console.log(`opponent: ${opponent} vs User: ${userMove}`);

    if(userMove == "ROCK"){
        if(opponent == "rock"){
            animatingRPS(opponent, "draw");
            setTimeout(gameOver, 3500,opponent, userMove, "DREW!");
        }
        else if(opponent == "paper"){
            animatingRPS(opponent, "lose");
            setTimeout(gameOver, 3500,opponent, userMove, "LOST!");
            console.log("lose");
        }
        else{
            animatingRPS(opponent, "win");
            setTimeout(gameOver, 3500,opponent, userMove, "WIN!");
            console.log("win");
        }
    }
    else if(userMove == "PAPER"){
        if(opponent == "paper"){
            animatingRPS(opponent, "draw");
            setTimeout(gameOver, 3500,opponent, userMove, "DREW!");
        }
        else if(opponent == "scissor"){
            animatingRPS(opponent, "lose");
            setTimeout(gameOver, 3500,opponent, userMove, "LOST!");
            console.log("lose");
        }
        else{
            animatingRPS(opponent, "win");
            setTimeout(gameOver, 3500,opponent, userMove, "WIN!");
            console.log("win");
        }
    }
    else{
        if(opponent == "scissor"){
            animatingRPS(opponent, "draw");
            setTimeout(gameOver, 3500,opponent, userMove, "DREW!");
        }
        else if(opponent == "rock"){
            animatingRPS(opponent, "lose");
            setTimeout(gameOver, 3500,opponent, userMove, "LOST!");
            console.log("lose");
        }
        else{
            animatingRPS(opponent, "win");
            setTimeout(gameOver, 3500,opponent, userMove, "WIN!");
            console.log("win");
        }
    }
}

const oppImg = document.createElement("img");
const userImg = document.createElement("img");
const vs = document.createElement("span");
const resultofGame = document.createElement("div");
const playAgainBtn = document.createElement("button");
//End of Game
function gameOver(opp, user, gameRes){
    waitingImg.remove();

    if(opp == "rock"){
        oppImg.src = "img/rock.png";
    }
    else if(opp == "paper"){
        oppImg.src = "img/paper.png";
    }
    else{
        oppImg.src = "img/scissor.png";
    }


    if(user == "ROCK"){
        userImg.src = "img/rock.png";
    }
    else if(user == "PAPER"){
        userImg.src = "img/paper.png";
    }
    else{
        userImg.src = "img/scissor.png";
    }
    

    vs.className = "vs";
    vs.textContent = "VS";


    resultofGame.className = "result";
    resultofGame.textContent = "YOU " + gameRes;



    playAgainBtn.id = "playAgain";
    playAgainBtn.textContent = "Play Again?";
    playAgainBtn.addEventListener("click", reset);


    endOfGame.appendChild(oppImg);
    endOfGame.appendChild(vs);
    endOfGame.appendChild(userImg);

    winOrLose.appendChild(resultofGame);
    winOrLose.appendChild(playAgainBtn);



}

const waitingImg = document.createElement("img");
waitingImg.src = "img/rock.png";
waitingImg.classList.toggle("floatShake");

//animating in between frames
function animatingRPS(opp, gameRes){
    rockButton.remove();
    paperButton.remove();
    scissorButton.remove();

    setTimeout(()=>{
        winOrLose.appendChild(waitingImg);
    }, 500);
}







//create the buttons for options
function setUpButtons(){
    
    rockButton = document.createElement("Button");
    rockButton.className = "rockButton";
    rockButton.textContent = "ROCK";
    rockButton.addEventListener("click", ()=>{
        startGame(rockButton.textContent);
    });

    paperButton = document.createElement("Button");
    paperButton.className = "paperButton";
    paperButton.textContent = "PAPER";
    paperButton.addEventListener("click", ()=>{
        startGame(paperButton.textContent);
    });


    scissorButton = document.createElement("Button");
    scissorButton.className = "scissorButton";
    scissorButton.textContent = "SCISSORS";
    scissorButton.addEventListener("click", ()=>{
        startGame(scissorButton.textContent);
    });
}

function reset(){
    oppImg.remove();
    vs.remove();
    userImg.remove();
    resultofGame.remove();
    playAgainBtn.remove();

    playGame();
}
