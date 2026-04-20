//board
let board;
let boardWidth=360;
let boardHeight=640;
let context;


// bird display on page
let birdWidth=34;
let birdHeight=24;

let birdX=boardWidth/8;  //x-axis
let birdY=boardHeight/2; //y-axis
let birdImg;


let bird={
  x:birdX,
  y:birdY,
  width : birdWidth,
  height : birdHeight
}
//pipe
let pipeArray=[];
let pipeWidth=64; //width/heigth=384/3072=1/8
let pipeHeight=512;
let pipeX=boardWidth;
let pipeY=0;

let topPipeImg;
let bottomPipeImg;

//Game physics
let velocityX=-2;// pipes moving left speed
let velocityY=0;//bird jump speed
let gravity=0.4;//bird move down 


let gameOver=false;
let score=0;


window.onload=function(){
  board=document.getElementById("board");
  board.height=boardHeight
  board.width=boardWidth;
  context=board.getContext("2d");// used for drawing on the board


  // draw bird(left-middle)
  // context.fillStyle = "green";
  //context.fillRect(bird.x, bird.y, bird.width, bird.height);

  //load the bird image
  birdImg=new Image();
  birdImg.src="./images/flappybird.png";
  birdImg.onload=function(){
    context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height)
  }
  topPipeImg=new Image();
  topPipeImg.src="./images/toppipe.png";

  bottomPipeImg= new Image();
  bottomPipeImg.src="./images/bottompipe.png"
  
  requestAnimationFrame(update);
  setInterval(placePipes,1500);
  document.addEventListener("keydown",moveBird);
   board.addEventListener("mousedown", moveBird); //add mouse click support
}



function update(){
  requestAnimationFrame(update);
  if(gameOver){
    return;
  }
  context.clearRect(0,0,board.width, board.height);

  //bird moving up and down
  velocityY+=gravity;
  // bird.y+=velocityY;
  bird.y=Math.max(bird.y + velocityY,0);// limit heigth for bird
  context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height)
  
  //bird fall down and game is over
  if(bird.y>board.height){
    gameOver=true;
  }
  //pipes
  for(let i=0;i<pipeArray.length;i++){
    let pipe=pipeArray[i];
    pipe.x+=velocityX;
    context.drawImage(pipe.img, pipe.x, pipe.y, pipe.width, pipe.height)
    
    if(!pipe.passed && bird.x>pipe.x + pipe.width){
      score+=0.5;//0.5 beacuse of two pipes 0.5 x2=1
      pipe.passed=true; 
    }

    if(collision(bird,pipe)){
      gameOver=true;
    }
  }

  // clear pipes
  while(pipeArray.length>0 &&pipeArray[0].x<-pipeWidth){
    pipeArray.shift();
  }
  //score
  context.fillStyle="white";
  context.font="45px sans-serif";
  context.fillText(score,5,45);

  if(gameOver){
    context.fillText("GAME OVER",5,90)
  }
}
function placePipes(){
  if(gameOver){
    return;
  }
  //Math.random()--- (0,1)
  //0-->-128(pipeHeight/4)
  //1-->-128-256(pipeHeight/4-(pipeHeight/2))=-3/4pipeHeight;
  let randompipeY=pipeY-pipeHeight/4-Math.random()*(pipeHeight/2);
  let openingSpace=board.height/4;

  let topPipe={
    img:topPipeImg,
    x:pipeX,
    y:randompipeY,
    width:pipeWidth,
    height:pipeHeight,
    passed:false
  }
  pipeArray.push(topPipe);


  let bottomPipe={
    img:bottomPipeImg,
    x:pipeX,
    y:randompipeY + pipeHeight + openingSpace,
    width:pipeWidth,
    height:pipeHeight,
    passed:false
  }
  pipeArray.push(bottomPipe);
}

function moveBird(e){
   if(e.code=="Space"||e.code=="ArrowUp"||e.type=="mousedown"){
    //jump
    velocityY=-6;

    //reset game
    if(gameOver){
      bird.y=birdY;
      pipeArray=[];
      score=0;
      gameOver=false;
    }
   }
}
function collision(a,b){
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}