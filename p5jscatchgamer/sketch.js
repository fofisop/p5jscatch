//Move the catcher with the left and right arrow keys to catch the falling objects. 

/* VARIABLES */
let catcher, fallingObject;
let score = 0;


/* PRELOAD LOADS FILES */
function preload(){
  
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(400,400);
  
  
  //Create catcher 
  catcher = new Sprite(200,380,100,20,"kinematic");
  catcher.color = color(95,158,160);
  
  //Create falling object
  fallingObject = new Sprite(100,0,10);
  fallingObject.color = color(0,128,128);
  fallingObject.vel.y = 2;



}

/* DRAW LOOP REPEATS */
function draw() {
  background(224,224,224);
  // Draw directions to screen
  fill(0);
  textSize(12);
  text("Move the \ncatcher with the \nleft and right \narrow keys to \ncatch the falling \nobjects.", width-100, 20);

  

//if fallingObject reaches the bottom, move back to random position at top
if (fallingObject.y >= height){
  fallingObject.y = 0;
  fallingObject.x = random(width);
  fallingObject.vel.y = random(1,5);
  score = score - 1;


}
//Move catcher
if(kb.pressing("left")){
catcher.vel.x = -3;
}
  else if (kb.pressing("right")){
catcher.vel.x = 3;
  }
  else{
    catcher.vel.x = 0;
  }
  //Stop catcher at edges of screen
  if(catcher.x<50){
    catcher.x=50;
  }
  else if (catcher.x > 350){
    catcher.x=350;
  }
  //If falling object collides with catcher, move back to random position on top.
  if (fallingObject.collides(catcher)){
 fallingObject.y = 0; 
    fallingObject.x = random(20, width - 20); 
    fallingObject.vel.x = 0;    
     fallingObject.vel.y = random(1,5);
     score=score + 1;


  }
  fill(0,128,128);
  textSize(20);
  text(score,26,37);

  if (score<0){
     catcher.x = -700;
    fallingObject.y = -700;
     
    text("You Lose", 160, 200);
    text("Feel free to try again!",120,220);
  }
}

