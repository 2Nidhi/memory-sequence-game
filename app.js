// keypress -> game start
//btn flash + level 1

//gameSequence[]
// userSequence[] 

// btn press (apply event listeners) ->check -> user and game sequence match
// if match then level up else game over

let gameSeq =[];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

// we want that if any key is pressed on the document then it is detected
document.addEventListener("keypress", function(){
    if(started == false) {
        console.log("Game Started.");
        started = true;

        levelUp();
    } //hence game will only start once 1 step completed 
});

//make a function to flash the button
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout( function(){
        btn.classList.remove("flash");
    }, 300);
};

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout( function(){
        btn.classList.remove("userflash");
    }, 300);
};

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    //to make the button value+update the value
    //choose any random btn from the btns and choose color
    let randIdx= Math.floor(Math.random() * 3); //we got the random index
    let randColor = btns[randIdx]; //choose any random color
    let randBtn= document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    
    gameFlash(randBtn);
};

// so to check whether the color user clicked match the game sequesnce
function checkAns(idx){

    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    }else{
        h2.innerHTML = `Game Over! Your score was<b>${level}</b>
                        <br> Press any key to Start.`;
        reset();
    }
}


function btnPress(){

   let btn = this;
   userFlash(btn);

   userColor = btn.getAttribute("id");
   userSeq.push(userColor);

   checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

