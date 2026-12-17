let cow;
let spaceship;
let bomb;
let gamestate="start";
let b=255;
let timer=30;
let cow1;
let cow2;
let bbomb;
let snow= [];
snow.length=50;

function setup() {
  createCanvas(400, 400);
  imageMode(CENTER);
  cow1= new Cow(50,350);
  cow2= new Cow(200,350);
  bbomb= new Bomb(75,350);
  for (let s = 0; s < snow.length; s++) {
    snow[s]= new Snow(random(width), random(height), 20);}
}

function preload() {
  spaceship=loadImage("images/flying_saucer_icon_126367.png");
  cow=loadImage("images/458cow_100744.png");
  bomb=loadImage("images/fire-bomb_38322.png");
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
  //snow//
for (let s = 0; s < snow.length; s++) {
  fill(255,255,255);
  strokeWeight(0);
  snow[s].display();
  snow[s].fall();
 }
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
 // image(cow,50,350,cow.height/10,cow.width/10);
  //classes//
  cow1.display();
  cow1.move();
  cow2.display();
  cow2.move();
  bbomb.display();
  bbomb.move();
}
 ``
}
//screens//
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

function endscreen(){
  background(0);
fill(255,0,0);
    textSize(25);
    text('press 2 to restart',height/3,width/3)
    text('thanks for playing',height/4,width/4)
  if (keyIsPressed) {
    if(key==='2') {
      gamestate="start"
    }
  }
}



//classes//
class Cow{

  constructor(tempX,tempY){
    this.x=tempX
    this.y=tempY
    this.movingLeft = true;
    this.speed = 4;
  }

  display(){
    image(cow,this.x,this.y,cow.height/10,cow.width/10);
  }

  move(){ 

    if (this.movingLeft) {
      
      this.x += this.speed 
    }else {
      this.x -= this.speed;
    }
    if (this.x > width) {
      
      this.movingLeft = false;
    } 
    if (this.x <= 0) {
      
      this.movingLeft = true;
    }
  }
}

class Bomb{
  constructor(tempX,tempY){
    this.x=tempX
    this.y=tempY
    this.movingLeft = true;
    this.speed = 3;
  }

  display(){
    image(bomb,this.x,this.y,bomb.height/10,bomb.width/10);
  }

  move(){
   if (this.movingLeft) {
      
      this.x += this.speed 
    }else {
      this.x -= this.speed;
    }
    if (this.x > width) {
      
      this.movingLeft = false;
    } 
    if (this.x <= 0) {
      
      this.movingLeft = true;
    }
  }
}

class Snow{

  constructor(tempX,tempY,tempDiameter){
    this.x=tempX
    this.y=tempY
    this.diameter=tempDiameter
    this.move=1;
  }

  display(){
    //draw the snow
    circle(this.x,this.y,this.diameter)
  }
   fall(){
if (this.y > height + 1) 
		{
			this.y = -1;
		} 
		else 
		{
			this.y+= this.move;
		}
  }
}
//beam//
function mousePressed(){
fill(0,255,0);
triangle(0,400,400,400,mouseX,mouseY);
}
