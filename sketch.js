let gameState = "title"
let music;
let bubbles;
let isPlaying = false;
let aquariumArt;
let tankArt;
let fishOneName
let fish;
let pearlArt;
let pearlTank;
let finleyArt;
let finleyTank;
let catchBar;
let barSpeed = 7;
let barDirection = 1;
let targetY = 340;
let targetHeight = 50;
let barY = 450;
let barHeight = 10;
let diameter = 150;
let messageWin = "";
let messageLose = "";
const tankLeft = 250;
const tankRight = 600;
let pearlWin = false;
let pearlLose = false;
let finleyWin = false;
let finleyLose = false;
let fishies = [];
let lastInput = 0;
const inputCooldown = 250;
let mainFont;
let titleFont;
let curtainLeft;
let curtainRight;
let ocean;
let curtainsOpening = false
let curtainRightX = 300;
let curtainLeftX = 500;
let curtainSpeed = 8;
let titleArt;
let frameText;
let linkStart;

async function setup() {
  createCanvas(800, 600);
  aquariumArt = await loadImage("assets/aquariumroom.jpg");
  aquariumArt.resize(width, height);
  tankArt = await loadImage('assets/fishtank.png');
  tankArt.resize (700, 0);
  fishOneName = await loadImage("assets/fish1name.png")
  fishTwoName = await loadImage("assets/frame2.png")
  catchBar = await loadImage("assets/catchbar.png")
  catchBar.resize (0,500);
  pearlArt = await loadImage("assets/pearlfish.png")
  pearlArt.resize (500,0);
  pearlTank = await loadImage("assets/pearltank.png")
  pearlTank.resize (100,0);
  finleyArt = await loadImage("assets/finleyport.png")
  finleyTank = await loadImage("assets/finleyart.png")
  finleyTank.resize (100,0);
  music = createAudio("assets/carnival.mp3")
  mainFont = await loadFont("assets/mermaid.ttf")
  curtainLeft = await loadImage("assets/curtainleft (2).png")
  curtainLeft.resize (1000,0)
  curtainRight = await loadImage("assets/curtainright (1).png")
  curtainRight.resize (1000,0)
  ocean = await loadImage("assets/ocean.jpg")
  ocean.resize (2000,0)
  titleArt = await loadImage("assets/finaltitle.png")
  frameText = await loadImage("assets/frametext.png")
  bubbles = await loadSound("assets/bubbles.mp3")
  linkStart = createA("https://dansfish.com/collections/all","Click here for more single fish in your area!","_blank")
linkStart.position(220,550);
linkStart.style("font-size","20px")
linkStart.style("color","teal")
  

  fishies = [
    {
      name: "Pearl",
      x: 250,
      y: 230,
      speed: 0.5,
      img: pearlTank,
    startState: "pearl1"
    },
    {
      name: "Finley",
      x:500,
      y:350,
      speed: -0.9,
      img: finleyTank,
      startState: "finley1"
    }
  ]
  
}

function draw() {
  background(220);
  if(gameState === "home"){
    linkStart.show();
  } else{
    linkStart.hide();
  }
  if (gameState === "home"){
    drawHome();
  } else if (gameState === "pearl1"){
    drawPearlOne();
  } else if (gameState === "pearl2neg"){
    drawPearlTwoNeg();
  } else if (gameState === "pearl2pos"){
    drawPearlTwoPos();
  } else if (gameState === "pearl3pos"){
    drawPearlThreePos();
  } else if (gameState === "pearl3neg"){
    drawPearlThreeNeg();
  } else if (gameState === "pearl4pos"){
    drawPearlFourPos();
  } else if (gameState === "pearl4neg"){
    drawPearlFourNeg();
  } else if (gameState === "pearlCatch"|| gameState === "pearlWin" || gameState === "pearlLose"){
    drawPearlCatch();
  } else if (gameState === "finley1"){
    drawFinleyOne();
  } else if (gameState === "finley2pos"){
    drawFinleyTwoPos();
  } else if (gameState === "finley3pos"){
    drawFinleyThreePos();
  } else if(gameState === "finley4pos"){
    drawFinleyFourPos();
  } else if(gameState === "finley2neg"){
    drawFinleyTwoNeg();
  } else if(gameState === "finley3neg"){
    drawFinleyThreeNeg();
  } else if(gameState === "finley4neg"){
    drawFinleyFourNeg();
  } else if (gameState === "finleyCatch" || gameState === "finleyWin"|| gameState === "finleyLose")
  {
    drawFinleyCatch();
  } else if(gameState === "title"){
    drawTitle();
  }
}

function drawTitle(){
  drawHome();
  imageMode (CENTER)
  if(!curtainsOpening){
     image(ocean,400,400)
    ellipseMode(CENTER)
   
  }

  if(curtainsOpening){
    curtainRightX += curtainSpeed;
    curtainLeftX -= curtainSpeed;
    if(curtainRightX > width +200 && curtainLeftX< -200){
      gameState = "home";
      curtainsOpening = false;
      bubbles.play();
      return;
    }
  }
  
  
  image(curtainLeft,curtainLeftX,550)
  image(curtainRight,curtainRightX, 550)

  if(!curtainsOpening){
     fill(255,255,255)
  noStroke();
    ellipse(400,300,500,400)
    image(titleArt,400,300,780,780 *(titleArt.height/titleArt.width))
    textAlign(CENTER,CENTER)
    fill(255,255,255)
    textSize(30)
    text("Click the Screen to Start!",400,550)
  }
}
function drawHome(){
  textFont(mainFont);
  textSize(20)
  textAlign(CENTER,CENTER)
  imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  rectMode(CENTER);
  noFill();
fill("teal");
  text("Click on a fish to romance them!", 400,50)
  
  imageMode(CENTER)
  image(tankArt, width/2, (height/2))
  //rect((width /2)+50, (height /2)-20, 420,200)
  for (let fish of fishies){
     fish.x += fish.speed;

  if (fish.x >= tankRight || fish.x <= tankLeft ){
    fish.speed *= -1;
    
  }
  push();
  translate(fish.x,fish.y)
  if(fish.speed>0){
    scale(-1,1);
  }
  image(fish.img,0,0);
  pop()


  }
 


}
function drawPearlOne(){
  textFont(mainFont);
  textSize(20)
  imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  fill(250, 249, 201);
  image(pearlArt,300,400,0,0)
  rect(width/2,(height/2)+200, 800, 200);
  fill(250, 249, 201);
  image(frameText,395,530,1065,410)
  rect(150,400,200,50);
  image(fishOneName,150,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Pearl",150,400);
  textAlign(LEFT)
  textSize(20)
  if(pearlWin === true){
     text("Oh, um you're rather dashing!\nSay, what are your thoughts on worms? Do you think they're delicious?",50, 470);
  } else if(pearlLose === true){
     text("Oh, um you're rather dashing!\nSay, what are your thoughts on worms? Do you think they're delicious?",50, 470);
  } else {
  text("Oh, um you're rather dashing!\nSay, what are your thoughts on worms? Do you think they're delicious?",50, 470);
  textSize(16)
  text("[Y] My tastebuds yearn for them!",50, 550)
  text("[N] I'm sorry, did you say you EAT worms?", 460, 550)
  }
  
}

function drawPearlTwoPos(){
  textFont(mainFont);
  textSize(20)
 imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  image(pearlArt,300,400,0,0)
  fill(250, 249, 201);
  rect(width/2,(height/2)+200, 800, 200);
  fill(250, 249, 201);
  image(frameText,395,530,1065,410)
  rect(150,400,200,50);
  image(fishOneName,150,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Pearl",150,400);
  textAlign(LEFT)
  textSize(19)
  text("Thank Cod!\nIt's so hard to find those with an affinity for fine worms. So, what do you like to do for fun?\nHow do you feel about swimming in a straight line?",40, 490);
  textSize(16)
  text("[Y] It's my favorite pastime!",50, 550)
  text("[N] Eh, I find it to be quite the bore.", 460, 550)
  
}

function drawPearlTwoNeg(){
  textFont(mainFont);
  textSize(20)
   imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  image(pearlArt,300,400,0,0)
  fill(250, 249, 201);
  rect(width/2,(height/2)+200, 800, 200);
  fill(250, 249, 201);
  image(frameText,395,530,1065,410)
  rect(150,400,200,50);
  image(fishOneName,150,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Pearl",150,400);
  textAlign(LEFT)
  textSize(20)
  text("Codswallop!\nPerhaps our taste buds may be incompatible. So, what do you like to do for fun?\nHow do you feel about swimming in a straight line?",50, 490);
  textSize(16)
  text("[Y] It's my favorite pastime!",50, 550)
  text("[N] Eh, I find it to be quite the bore.", 460, 550)
  
}
function drawPearlThreePos(){
  textFont(mainFont);
  textSize(20)
   imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  image(pearlArt,300,400,0,0)
  fill(250, 249, 201);
  rect(width/2,(height/2)+200, 800, 200);
  fill(250, 249, 201);
  image(frameText,395,530,1065,410)
  rect(150,400,200,50);
  image(fishOneName,150,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Pearl",150,400);
  textAlign(LEFT)
  textSize(19)
  text("Exactly!\nSwimming in a slight upward angle is just so much more thrilling!\nThis may be a bit forward, but how do you feel about hookup culture?",40, 490);
  textSize(16)
  text("[Y] Hooks are scary!",50, 550)
  text("[N] Just don't fall for the bait?", 460, 550)
  
}
function drawPearlThreeNeg(){
  textFont(mainFont);
  textSize(20)
   imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  image(pearlArt,300,400,0,0)
  fill(250, 249, 201);
  rect(width/2,(height/2)+200, 800, 200);
  fill(250, 249, 201);
  image(frameText,395,530,1065,410)
  rect(150,400,200,50);
  image(fishOneName,150,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Pearl",150,400);
  textAlign(LEFT)
  textSize(19)
  text("*sigh*\nI personally find it a bit dull. I prefer to swim slightly upward.\nThis may be a bit forward, but how do you feel about hookup culture?",40, 490);
  textSize(16)
  text("[Y] Hooks are scary!",50, 550)
  text("[N] Just don't fall for the bait?", 460, 550)
  
}
function drawPearlFourPos(){
  textFont(mainFont);
  textSize(20)
   imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  image(pearlArt,300,400,0,0)
  fill(250, 249, 201);
  rect(width/2,(height/2)+200, 800, 200);
  fill(250, 249, 201);
  image(frameText,395,530,1065,410)
  rect(150,400,200,50);
  image(fishOneName,150,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Pearl",150,400);
  textSize(19)
  text("I'm not squidding around when I say that you have your priorities straight!",400, 490);
  textAlign(CENTER)
  text("CLICK TO TRY AND CATCH PEARL'S HEART!",400,550)
}
function drawPearlFourNeg(){
  textFont(mainFont);
  textSize(20)
  imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  image(pearlArt,300,400,0,0)
  fill(250, 249, 201);
  rect(width/2,(height/2)+200, 800, 200);
  fill(250, 249, 201);
  image(frameText,395,530,1065,410)
  rect(150,400,200,50);
  image(fishOneName,150,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Pearl",150,400);
  textSize(19)
  text("I mean, you don't have to be so crabby about it..",400, 490);
  text("CLICK TO TRY AND CATCH PEARL'S HEART!",400,550)
}

function drawPearlCatch(){
  textFont(mainFont);
  textSize(20)
  rectMode(CORNER);
   imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  image(pearlArt,300,400,0,0)
  image(catchBar, 600,290,250,600);
  fill(66, 194, 245)
  rect(545,190,110,300,5)
  fill(245, 206, 66)
  rect(545,targetY,110,targetHeight,5)
  fill(255,255,255)
  if (gameState === "pearlCatch" || gameState === "finleyCatch"){
    barY += barSpeed * barDirection;
    if(barY > 475 || barY < 207 ){
    barDirection *= -1
  }
  }
  rect(545,barY,110,barHeight,5)
  
 if(pearlWin === true){
    fill("teal")
   textSize(24)
   text("You won Pearl's heart!\n Click to Restart!",394,200)
 } else if(pearlLose === true){
  textAlign(CENTER)
   fill("teal")
   textSize(24)
   text("You lost Pearl's heart!\n Click to Restart!",394,200)
 } else{
   textAlign(CENTER)
   fill("teal")
   textSize(24)
   text("Press the SPACE bar\nwhen the white bar\n is in the yellow!",400,200)
 }
}

function drawFinleyCatch(){
  textFont(mainFont);
  textSize(20)
  rectMode(CORNER);
   imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  image(finleyArt,300,400,0,0)
  image(catchBar, 600,290,250,600);
  fill(66, 194, 245)
  rect(545,190,110,300,5)
  fill(245, 206, 66)
  rect(545,targetY,110,targetHeight,5)
  fill(255,255,255)
  if (gameState === "pearlCatch" || gameState === "finleyCatch"){
    barY += barSpeed * barDirection;
    if(barY > 475 || barY < 207 ){
    barDirection *= -1
  }
  }
  rect(545,barY,110,barHeight,5)
  
 if(finleyWin === true){
   textAlign(CENTER)
   fill("teal")
   textSize(24)
   text("You won Finley's heart!\n Click to Restart!",140,460)
 } else if(finleyLose === true){
   textAlign(CENTER)
   fill("teal")
   textSize(24)
   text("You lost Finley's heart!\n Click to Restart!",140,460)
 } else{
   textAlign(CENTER)
   fill("teal")
   textSize(24)
   text("Press the SPACE bar\nwhen the white bar\n is in the yellow!",130,460)
 }
}

function drawFinleyOne(){
  textFont(mainFont);
  textSize(20)
  imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  fill(201, 249, 250);
  image(finleyArt,300,400,0,0)
  rect(width/2,(height/2)+200, 800, 200);
  fill(201, 249, 250);
  image(frameText,395,530,1065,410)
  rect(150,400,190,50);
  image(fishTwoName,162,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Finley IV",150,405);
  textAlign(LEFT)
  textSize(20)
  text("*Sigh* You look rather drab!\n Let's get this over with, shall we?",50, 470);
  textSize(16)
  text("[Y] I look drab? Your outfit's a little bait and tacky \nfor my taste.",50, 550)
  text("[N] Y-you look rather fetching!", 450, 550)
  
}

function drawFinleyTwoPos(){
  textFont(mainFont);
  textSize(20)
  imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  fill(201, 249, 250);
  image(finleyArt,300,400,0,0)
  rect(width/2,(height/2)+200, 800, 200);
  fill(201, 249, 250);
  image(frameText,395,530,1065,410)
  rect(150,400,190,50);
  image(fishTwoName,162,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Finley IV",150,405);
  textAlign(LEFT)
  textSize(20)
  text("I-I'll have you know this outfit is hand-tailored \n from Crabercrombie and Fish!",50, 470);
  textSize(16)
  text("[Y] I'm sorry, I didn't mean to offend!",50, 550)
  text("[N] Tsk, I've seen turtles dress better than you,\n and their clothes are their house!", 450, 550)
  
}

function drawFinleyTwoNeg(){
  textFont(mainFont);
  textSize(20)
  imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  fill(201, 249, 250);
  image(finleyArt,300,400,0,0)
  rect(width/2,(height/2)+200, 800, 200);
  fill(201, 249, 250);
  image(frameText,395,530,1065,410)
  rect(150,400,190,50);
  image(fishTwoName,162,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Finley IV",150,405);
  textAlign(LEFT)
  textSize(20)
  text("I'll have you know this outfit is hand-tailored \n from Crabercrombie and Fish! \n But you wouldn't know it if it flopped in your face",50, 480);
  textSize(16)
  text("[Y] I know ALL about fashion!",50, 550)
  text("[N] Tsk, I've seen turtles dress better than you,\n and their clothes are their house!", 450, 550)
  
}
function drawFinleyThreePos(){
  textFont(mainFont);
  textSize(20)
  imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  fill(201, 249, 250);
  image(finleyArt,300,400,0,0)
  rect(width/2,(height/2)+200, 800, 200);
  fill(201, 249, 250);
  image(frameText,395,530,1065,410)
  rect(150,400,190,50);
  image(fishTwoName,162,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Finley IV",150,405);
  textAlign(LEFT)
  textSize(20)
  text("Unbe-reef-able! Well, if you really know fashion,\n then what do you think about fishnet leggings?",50, 470);
  textSize(16)
  text("[Y] They're kitsch, but they have their charm.",50, 550)
  text("[N] They're a bit garish, don't you think?", 450, 550)
  
}
function drawFinleyThreeNeg(){
  textFont(mainFont);
  textSize(20)
  imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  fill(201, 249, 250);
  image(finleyArt,300,400,0,0)
  rect(width/2,(height/2)+200, 800, 200);
  fill(201, 249, 250);
  image(frameText,395,530,1065,410)
  rect(150,400,190,50);
  image(fishTwoName,162,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Finley IV",150,405);
  textAlign(LEFT)
  textSize(20)
  text("I don't believe you! Well, if you really know fashion,\n then what do you think about fishnet leggings?",50, 470);
  textSize(16)
  text("[Y] They're kitsch, but they have their charm.",50, 550)
  text("[N] They're a bit garish, don't you think?", 450, 550)
  
}
function drawFinleyFourPos(){
  textFont(mainFont);
  textSize(20)
  imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  fill(201, 249, 250);
  image(finleyArt,300,400,0,0)
  rect(width/2,(height/2)+200, 800, 200);
  fill(201, 249, 250);
  image(frameText,395,530,1065,410)
  rect(150,400,190,50);
  image(fishTwoName,162,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Finley IV",150,405);
  textAlign(LEFT)
  textSize(20)
  text("*Gasp* You DO know fashion!\n I simply must be yours!",50, 470);
  textSize(20)
   textAlign(CENTER)
  text("CLICK TO TRY AND CATCH FINLEY IV'S HEART!",400,550)
  
}
function drawFinleyFourNeg(){
  textFont(mainFont);
  textSize(20)
  imageMode(CORNER)
  image(aquariumArt,0,0,800,600)
  imageMode(CENTER)
  noStroke();
  textAlign(CENTER,CENTER)
  fill(201, 249, 250);
  image(finleyArt,300,400,0,0)
  rect(width/2,(height/2)+200, 800, 200);
  fill(201, 249, 250);
  image(frameText,395,530,1065,410)
  rect(150,400,190,50);
  image(fishTwoName,162,400,300,100);
  fill(0,0,0);
  textSize(20)
  text("Finley IV",150,405);
  textAlign(LEFT)
  textSize(20)
  text("*Tsk tsk* I knew you were behind on the trends!\nClearly your palate is unrefined!",50, 470);
  textSize(20)
   textAlign(CENTER)
  text("CLICK TO TRY AND CATCH FINLEY IV'S HEART!",400,550)
  
}

function keyPressed (){
  if (millis()- lastInput < inputCooldown){
    return;
  }
  if (gameState === "pearl1" && !pearlWin && !pearlLose){
    if(keyCode === 89){
      gameState = "pearl2pos"
      lastInput = millis();
      return;
    } else if (keyCode === 78){
      gameState = "pearl2neg"
      barSpeed += 4;
      lastInput = millis();
      return;
    }
  }
  if (gameState === "pearl2neg"){
    if(keyCode === 78 ){
      gameState = "pearl3pos"
      lastInput = millis();
      return;
    } else if (keyCode === 89){
      gameState = "pearl3neg"
      lastInput = millis();
      return;
    }
  }
  if (gameState === "pearl2pos"){
    if(keyCode === 78 ){
      gameState = "pearl3pos"
      lastInput = millis();
      return;
    } else if (keyCode === 89){
      gameState = "pearl3neg"
      barSpeed += 4;
      lastInput = millis();
      return;
    }
  }
  if (gameState === "pearl3pos"){
    if(keyCode === 78 ){
      gameState = "pearl4neg"
      barSpeed += 4;
      lastInput = millis();
      return;
    } else if (keyCode === 89){
      gameState = "pearl4pos"
      lastInput = millis();
      return;
    }
  }
   if (gameState === "pearl3neg"){
    if(keyCode === 78 ){
      gameState = "pearl4neg"
      barSpeed += 4;
      lastInput = millis();
      return;
    } else if (keyCode === 89){
      gameState = "pearl4pos"
      lastInput = millis();
      return;
    }
  }
  if (gameState === "pearlCatch" || gameState === "finleyCatch"){
    if(keyCode === 32){
      checkOverlap();
      lastInput = millis();
      return;
    }
  }   if (gameState === "finley1"){
    if(keyCode === 89){
      gameState = "finley2pos"
      lastInput = millis();
      return;
    } else if (keyCode === 78){
      gameState = "finley2neg"
      barSpeed += 4;
      lastInput = millis();
      return;
    }
  }
   if (gameState === "finley2pos"){
    if(keyCode === 78 ){
      gameState = "finley3pos"
      lastInput = millis();
      return;
    } else if (keyCode === 89){
      gameState = "finley3neg"
      barSpeed += 4;
      lastInput = millis();
      return;
    }
  }  if (gameState === "finley3pos"){
    if(keyCode === 89){
      gameState = "finley4pos"
      lastInput = millis();
      return;
    } else if (keyCode === 78){
      gameState = "finley4neg"
      barSpeed += 4;
      lastInput = millis();
      return;
    }
  }if (gameState === "finley2neg"){
    if(keyCode === 78 ){
      gameState = "finley3pos"
      lastInput = millis();
      return;
    } else if (keyCode === 89){
      gameState = "finley3neg"
      lastInput = millis();
      return;
    }
  } if (gameState === "finley3neg"){
    if(keyCode === 78 ){
      gameState = "finley4neg"
      barSpeed += 4;
      lastInput = millis();
      return;
    } else if (keyCode === 89){
      gameState = "finley4pos"
      lastInput = millis();
      return;
    }
  }
}


 function checkOverlap(){
    let barUp = barY;
    let barDown = barY + barHeight;
    let targetUp = targetY
    let targetDown = targetY + targetHeight;
    let isTarget = (barDown >= targetUp && barUp <= targetDown)
     if(gameState === "pearlCatch"){
       if(isTarget){
         pearlWin = true;
         gameState = "pearlWin"  
       } else {
         pearlLose = true;
         gameState = "pearlLose"
       }
     } else if (gameState === "finleyCatch"){
       if(isTarget){
         finleyWin = true;
         gameState = "finleyWin"
       } else {
         finleyLose = true;
         gameState = "finleyLose"
       }
     }
  }

function mousePressed(){
   if (millis()- lastInput < inputCooldown){
    return;
  }
  if (gameState === "home"){
  let radius = 55;
    for (let fish of fishies) {
      let d = dist(mouseX, mouseY, fish.x, fish.y);
       if (d< radius) {
    barSpeed = 7;
    barY = 450;
    gameState = fish.startState
    lastInput = millis();
    return;
  }
 }
}
  
  if (gameState === "pearl4pos" || gameState === "pearl4neg"){
    gameState = "pearlCatch"
    lastInput = millis();
    return;
  }
 if (gameState === "pearlWin"|| gameState === "pearlLose"||gameState === "finleyWin"||gameState === "finleyLose"){
   titleReset();
   lastInput = millis();
   return;
 }

  if (gameState === "finley4pos" || gameState === "finley4neg"){
    gameState = "finleyCatch"
    lastInput = millis();
    return;
  }
  
  if (!isPlaying) {
    music.loop();
    isPlaying = true;
  }
  if (gameState === "title"){
    curtainsOpening = true;
  }
}
function titleReset(){
  gameState = "title";
  barSpeed = 7;
  pearlWin = false;
  pearlLose = false;
  finleyWin = false;
  finleyLose = false;
  curtainsOpening = false;
  curtainRightX = 300;
  curtainLeftX = 500;
}
