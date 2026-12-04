let gamestate="start";
let b=255;
let timer=30;

function setup() {
  createCanvas(400, 400);
  imageMode(CENTER);
}

function preload() {
  spaceship=loadImage("images/flying_saucer_icon_126367.png");
  cow=loadImage("images/458cow_100744.png");
}

function draw() {
if ("start"===gamestate) {
  startscreen();
} else if ("go"===gamestate) {
  background(0,0,b);
  //timer//
  fill(255,0,0);
  textSize(20);
  text('time',0,50);
  text(timer,50,50);
  if (frameCount % 60 == 0 && timer > 0) {
    timer--;
  }
//mountains//
  strokeWeight(0);
  fill(200,100,50);
  triangle(0,350,200,100,400,350);

  //horizon//
  fill(0,255,0);
  rect(0,350,400,400);
//clouds//
  fill(100,100,100);
  ellipse(50,0,100,40,);
  ellipse(350,0,100,40);
  ellipse(80,0,100,40);
  ellipse(320,0,100,40);
  ellipse(200,0,100,40);
  ellipse(180,0,100,40);
  ellipse(220,0,100,40);
  //images//
  image(spaceship,mouseX,mouseY,spaceship.height/10,spaceship.width/10);
  image(cow,50,350,cow.height/10,cow.width/10);
}
 
}

function startscreen(){
background(0);
fill(255,0,0);
    textSize(25);
    text('CATCH THE COWS',height/3,width/3)
    text('press 1 to start',height/4,width/4)
    if (keyIsPressed) {
      if (key==='1') {
        print("start");
        gamestate="go";
      } 
    }
}