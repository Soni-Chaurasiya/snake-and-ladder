const board = document.querySelector(".board");
const button = document.querySelector("button");
const keys = document.querySelectorAll(".key");
let foodX;
let foodY;
let snakeX = 4;
let snakeY = 3;
let velocityX = 0;
let velocityY = 0;
let gameOver = false;
let setIntervalId;

let snakeBody = [];
let gameOverSound = new Audio("gameOver.mp3");
let turnSound = new Audio("turn.mp3");
let eatingSound = new Audio("eating.mp3");




function randomPosition(){
    foodX = Math.floor(Math.random()*14) + 1;
    foodY = Math.floor(Math.random()*14) + 1;

}

function movesnake(e){
    if(e.key === "ArrowUp" && velocityY!=1){
        velocityX = 0;
        velocityY = -1;
        turnSound.play();
    }else if(e.key === "ArrowDown" && velocityY!=-1){
        velocityX = 0;
        velocityY = 1;
        turnSound.play();

    }else if(e.key === "ArrowLeft" && velocityX!=1){
        velocityX = -1;
        velocityY = 0; 
        turnSound.play();

    }else if(e.key === "ArrowRight" && velocityX!=-1){
        velocityX = 1;
        velocityY = 0;
        turnSound.play();

    }
    main();
}

keys.forEach((key) => {
    key.addEventListener("click", () => movesnake({key : key.dataset.key}))
})

function showGameOrver(){
    if(gameOver){
        clearInterval(setIntervalId);
        gameOverSound.play();
        document.removeEventListener("keydown",movesnake);
        turnSound.pause();
    }
}


function main(){

    if(gameOver) return showGameOrver();

    if(snakeX == foodX && snakeY == foodY){
        randomPosition();
        eatingSound.play();
        snakeBody.push([foodX,foodY])

    }
    for(let i=snakeBody.length-1; i>0; i--){
        snakeBody[i] = snakeBody[i-1];
    }

     let setHtml = `<div class="food" style="grid-area: ${foodY}/${foodX};"></div>`;   


    snakeBody[0] = [snakeX,snakeY]
    snakeX += velocityX;
    snakeY +=velocityY;
    

    for(let i=0; i<snakeBody.length; i++){
        setHtml +=`<div class="food snake-head" id= "div${i}" style="grid-area: ${snakeBody[i][1]}/${snakeBody[i][0]};"></div>`   

        if(i != 0 && snakeBody[0][1]===snakeBody[i][1] && snakeBody[0][0]===snakeBody[i][0]){
            gameOver = true;
        }
    }

    if(snakeX <= 0 || snakeX > 14 || snakeY <= 0 || snakeY > 14){
        gameOver = true;
    }

    board.innerHTML = setHtml;
}



randomPosition();
main();
setIntervalId = setInterval(main,200);

document.addEventListener("keydown",movesnake);


button.addEventListener("click", ()=> {
    location.reload();
})