let panela;

let img_x, img_y;

let paddle_width = 110;
let paddle_height = 20;

let object_width = 100;
let object_height = 251;

let x = 10;
let y = 10;

let ball_x = 100;
let ball_y = 100;
let diameter = 30;
let directionX = 1.5;
let directionY = 1;

let speed = 1; //constant (but more fun to change)

let bounce = true;

let ySpeed = 0.2;
let xSpeed = 0.2;

let gravityAcceleration = 0.1;

let pincharR = false;
let novoX;

let land = false

function preload() {
  babi = loadImage("china babi.jpg")
}

function setup() {
  createCanvas(400, 400);

  img_x = width / 2
  img_y = height / 2

  resetGame("Start");
}

function resetGame(input) {
  score = 0;
  promptText = input;
}

function draw() {
  background(220);




  objectLand();
  if (land == false) {
    ballBounce();
  }
  ballDisplay()
  paddle();
}

function paddle() {
  //draw paddle

  if (keyIsPressed == true) {
    if (key == "a") {
      rotate(0.07);

    } else if (key == "d") {
      rotate(-0.07);

    } else if (key == "r") {
      ball_y = -50
      ball_x = 100
      ySpeed = 0.1;
      xSpeed = 0.1;
      land = false
    }
  }

  fill(0);
  rectMode(CENTER);
  push();
  //translate(width / 2, height / 2)

  rotate(0);
  rect(mouseX, mouseY, paddle_width, paddle_height, 0, 0, 20);
  pop();
}

function ballBounce() {

  // xSpeed = xSpeed + gravityAcceleration;
  ySpeed = ySpeed + gravityAcceleration;

  //speed is an addition to distance over time:
  ball_y = ball_y + ySpeed;

  //Air friction is the reduction of speed by a small percentage over time
  ySpeed = ySpeed * 0.995;

  //código que faz pinchar
  if (ball_y + diameter > mouseY && pincharR == false) {
    let d = dist(ball_x, ball_y, mouseX, mouseY);
    if (d < paddle_width / 2 + diameter / 2) {
      ySpeed = -ySpeed; //a bola pincha com este pedacinho de código
      ball_y = ball_y - diameter;



      if (keyIsPressed == true && pincharR == false) {
        if (key == "a") {
          pincharR = true;
          novoX = ball_x + 50
        } else if (key == "d") {
          pincharR = true;
          novoX = ball_x - 50
        }
      }
    }
  }

  if (ball_x < novoX && pincharR == true) {
    ball_x = ball_x + 1
  } else if (ball_x > novoX && pincharR == true) {
    ball_x = ball_x - 1
  } else {
    pincharR = false;
  }

  // reinicia a bola
  if (ball_y > height) {
    ball_y = -50;
    ySpeed = 0.1;
    xSpeed = 0.1;
  }
}

function ballDisplay() {
  fill(255, 184, 51);
  ellipse(ball_x, ball_y, diameter, diameter);
}

function objectLand() {

  rectMode(CORNER);
  fill(49, 74, 47);
  image(babi, img_x, img_y, object_width, object_height);


  //parte de aterrar
  if (ball_x > width / 2 && ball_x < width / 2 + object_width) {
    if (ball_y > height / 2 && ball_y < height / 2 + object_height) {
      land = true
    }

  }
}
