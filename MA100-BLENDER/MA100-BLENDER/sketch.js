// sketch.js
// Global variables
// ------------------------------

// Images
// ------------------------------
let img;
let popupImg;
// ------------------------------


// Popup control variables
// ------------------------------
let showCookies = false;
let showLocation = false;
let showMarketing = false;
let showMilk = false;
let showStrawberry = false;

// Animation control variables
// ------------------------------
let cookieSpam = false;
let locationSpam = false;
let spamPopup = false;

// Milk animation variables
//  ----------------------------
let milkYesAnim = false;
let milkFade = 255;

// Strawberry animation variables
//  ----------------------------
let strawberryYesAnim = false;
let strawberryFade = 255;

// No screens
// ------------------------------
let milkNoScreen = false;
let strawberryNoScreen = false;

// Images
//  ------------------------------
let milkImg;
let sadCat;
let strawberryImg;

// Milk and strawberry positions
//  ------------------------------
let milkY = -300;
let strawberryY = -300;

//  Popup spam animation variables
//  ------------------------------
let dvdX = 200;
let dvdY = 200;
let dvdDX = 3;
let dvdDY = 3;

// Trail of popups
//  ------------------------------
let popupTrail = [];

// Location spam variables
//  ------------------------------
let locImgs = [];
let flashIndex = 1;
let flashTimer = 0;
let watchingTimer = 0;

// Sounds
//  ------------------------------
let errorSound;
let panicSound;
let yumSound;
let cheerSound;

// Blender shake variables
//  ------------------------------
let blenderShake = false;
let shakeTimer = 0;


// Final smoothie screen control
// let finalSmoothie = false; // NEW
// let smoothieImg; // NEW

// Preload function
// ------------------------------
// Load images and sounds before setup
// ------------------------------

function preload() {
  img = loadImage("blender.jpg");
  popupImg = loadImage("virus.jpeg");

  // Location images
  locImgs.push(loadImage("1.jpeg"));
  locImgs.push(loadImage("3.jpeg"));
  locImgs.push(loadImage("9.jpeg"));

  // Milk and strawberry images
  milkImg = loadImage("milk.jpeg");
  strawberryImg = loadImage("strawberry.jpeg");
  sadCat = loadImage("sad cat.jpeg");

  // Sounds
  soundFormats('mp3');
  errorSound = loadSound("error.mp3");
  panicSound = loadSound("panic.mp3");
  yumSound = loadSound("yum.mp3");
  cheerSound = loadSound("cheer.mp3"); // NEW
}

// Setup function
// ------------------------------
// section 0
// Initialize canvas and start with cookie popup after 1 second
// ------------------------------

function setup() {
  createCanvas(800, 800);
  setTimeout(() => showCookies = true, 1000);
  textAlign(CENTER, CENTER);
}

// Draw function
// ------------------------------
// Main draw loop handling all animations and screens
// ------------------------------

function draw() {
  background(255);
  imageMode(CENTER);

  // NORMAL BLENDER BACKGROUND
  // ------------------------------ --
  // Show blender image only if no other animations/screens are active
  // ------------------------------ --
  // keep this as he main image
  if (!cookieSpam && !locationSpam && !spamPopup && !milkYesAnim && !milkNoScreen &&
      !strawberryYesAnim && !strawberryNoScreen && !blenderShake) {
    image(img, width/2, height/2, 800, 800);
  }

  // ---------------- COOKIE SPAM ----------------
  // Show cookie spam screen
  // ------------------------------
  // section 1
  if (cookieSpam) {
    background(0);
    for (let i = 0; i < 40; i++) {
      fill(random() < 0.5 ? "red" : "white");
      textSize(random(20, 60));
      text("FILE ACCESSED", random(width), random(height));
    }
    return;
  }

  // ---------------- LOCATION SPAM ----------------
  // Show location spam screen
  // ------------------------------
  // section 2
  if (locationSpam) {
    background(0);

    image(locImgs[0], width/2, height/2, 800, 800);

// Flash location images
// every 4 frames
// alternate between locImgs[1] and locImgs[2]
// Increase flash timer
// ------------------------------

    flashTimer++;
    if (flashTimer % 4 === 0) {
      flashIndex = flashIndex === 1 ? 2 : 1;
    }
    image(locImgs[flashIndex], width/2, height/2, 800, 800);
// Flash "LOCATION ACCESSED" text

    fill(frameCount % 40 < 20 ? "red" : "white");
    textSize(45);
    text("LOCATION ACCESSED", width/2, 100);
// Increase watching timer

    watchingTimer++;
    if (watchingTimer > 160) {
      textSize(65);
      fill(frameCount % 50 < 25 ? "red" : "white");
      text("I CAN SEE YOU", width/2, height - 120);
    }
    return;
  }

  // ---------------- MARKETING SPAM ----------------
  // Show marketing popup spam animation
  // ------------------------------
  // section 3
  if (spamPopup) {
    background(0);

    for (let p of popupTrail) {
      image(popupImg, p.x, p.y, 350, 220);
    }
// Move main popup

    dvdX += dvdDX;
    dvdY += dvdDY;
// Bounce off edges

    if (dvdX < 175 || dvdX > width - 175) dvdDX *= -1;
    if (dvdY < 110 || dvdY > height - 110) dvdDY *= -1;
// Draw main popup

    image(popupImg, dvdX, dvdY, 350, 220);
// Add to trail every 12 frames

    if (frameCount % 12 === 0) {
      popupTrail.push({ x: dvdX, y: dvdY });
    }
    return;
  }

  // ---------------- MILK YES ACTION ----------------
  // Show milk addition animation
  // ------------------------------
  // section 4
  if (milkYesAnim) {
    background(255);
    image(img, width/2, height/2, 800, 800);
// Fade in milk

    tint(255, milkFade);
    image(milkImg, width/2, milkY, 300, 300);
    noTint();
// Move

    milkY += 10;
    if (milkY > 500) milkFade -= 10;
// When faded out, stop animation and play yum sound

    if (milkFade <= 0) {
      milkYesAnim = false;
      if (yumSound.isLoaded()) yumSound.play();
      showStrawberry = true;
    }
    return;
  }

  // ---------------- MILK NO ACTION ----------------
  // Show milk no screen
  // ------------------------------
  // section 5
  if (milkNoScreen) {
    background(0);
    image(sadCat, width/2, height/2, 600, 600);
    fill("white");
    textSize(40);
    text("You need milk for the smoothie", width/2, 100);
    return;
  }

  // ---------------- STRAWBERRY YES ----------------
  // Show strawberry addition animation
  // ------------------------------
  // section 6

  if (strawberryYesAnim) {
    background(255);
    image(img, width/2, height/2, 800, 800);
// Fade in strawberry
    tint(255, strawberryFade);
    image(strawberryImg, width/2, strawberryY, 200, 200);
    noTint();
// Move
    strawberryY += 10;
    if (strawberryY > 500) strawberryFade -= 10;
// When faded out, stop animation and play yum sound
    if (strawberryFade <= 0) {
      strawberryYesAnim = false;
      if (yumSound.isLoaded()) yumSound.play();

      // START BLENDER SHAKE
      blenderShake = true;
      shakeTimer = 0;
    }
    return;
  }

  // ---------------- STRAWBERRY NO ----------------
  // Show strawberry no screen
  // ------------------------------
  // section 7

  if (strawberryNoScreen) {
    background(0);
    image(sadCat, width/2, height/2, 600, 600);
    fill("white");
    textSize(40);
    text("You need strawberries for the smoothie", width/2, 100);
    return;
  }

  // ---------------- BLENDER SHAKE + FINAL SCREEN ----------------
  // Show blender shaking and final smoothie screen
  // ------------------------------
  // section 8

  if (blenderShake) {
    shakeTimer++;

    let shakeX = random(-10, 10);
    let shakeY = random(-10, 10);
// Shake blender image

    image(img, width/2 + shakeX, height/2 + shakeY, 800, 800);
// Shake for 5 seconds

    if (shakeTimer > 300) {  
      blenderShake = false;

      if (cheerSound.isLoaded()) cheerSound.play();

      // FINAL SCREEN = strawberry.jpeg
      image(strawberryImg, width/2, height/2, 800, 800);
    }
    return;
  }

  // ---------------- POPUPS ----------------
  // Show pop-up question boxes
  // ------------------------------
  // section 9

  if (showCookies) drawBox("Do you want to add cookies?", "YES", "NO");
  if (showLocation) drawBox("Share precise location services?", "YES", "NO");
  if (showMarketing) drawBox("Allow marketing alerts?", "YES", "NO");
  if (showMilk) drawBox("Do you want to add milk?", "YES", "NO");
  if (showStrawberry) drawBox("Do you want to add strawberries?", "YES", "NO");
}

function drawBox(q, left, right) {
  fill(255);
  stroke(0);
  strokeWeight(2);
  rect(200, 250, 400, 300, 20);
// Question text

  noStroke();
  fill(0);
  textSize(22);
  text(q, width/2, 310);
// YES button

  fill(0, 180, 0);
  rect(240, 430, 150, 60, 10);
  fill(255);
  textSize(28);
  text(left, 315, 460);
// NO button

  fill(200, 0, 0);
  rect(410, 430, 150, 60, 10);
  fill(255);
  text(right, 485, 460);
}

function mousePressed() {
  // COOKIES
  // Show cookie pop-up question box
  // ------------------------------
  // section 10

  if (showCookies) {
    if (inside(240,430,150,60)) {
      errorSound.play();
      showCookies = false;
      cookieSpam = true;
      return;
    }
    // NO button
    // ------------------------------

    if (inside(410,430,150,60)) {
      showCookies = false;
      showLocation = true;
      return;
    }
  }

  // LOCATION
  // Show location pop-up question box
  // ------------------------------
  // section 11

  if (showLocation) {
    if (inside(240,430,150,60)) {
      errorSound.play();
      showLocation = false;
      locationSpam = true;
      return;
    }
    // NO button
    // ------------------------------
// section 12

    if (inside(410,430,150,60)) {
      showLocation = false;
      showMarketing = true;
      return;
    }
  }

  // MARKETING
  // Show marketing pop-up question box
  // ------------------------------
  // section 13

  if (showMarketing) {
    if (inside(240,430,150,60)) {
      panicSound.play();
      showMarketing = false;
      spamPopup = false;
      showMilk = true;
      return;
    }
    // NO button
    // ------------------------------

    if (inside(410,430,150,60)) {
      showMarketing = false;
      showMilk = true;
      return;
    }
  }

  // MILK
  // Show milk pop-up question box
  // ------------------------------
  // section 14

  if (showMilk) {
    if (inside(240,430,150,60)) {
      showMilk = false;
      milkYesAnim = true;
      milkY = -300;
      milkFade = 255;
      return;
    }
    // NO button
    // ------------------------------
    // section 15

    if (inside(410,430,150,60)) {
      showMilk = false;
      milkNoScreen = true;
      return;
    }
  }

  // STRAWBERRY
  // Show strawberry pop-up question box
  // ------------------------------
  // section 16

  if (showStrawberry) {
    if (inside(240,430,150,60)) {
      showStrawberry = false;
      strawberryYesAnim = true;
      strawberryY = -300;
      strawberryFade = 255;
      return;
    }

    // NO button
    // ------------------------------
    // section 17

    if (inside(410,430,150,60)) {
      showStrawberry = false;
      strawberryNoScreen = true;
      return;
    }
  }
}


// Helper function to check if mouse is inside a rectangle
// defined by (x, y, width, height)
// ----------------------------------------------


function inside(x,y,w,h) {
  return mouseX > x && mouseX < x+w && mouseY > y && mouseY < y+h;
}
// ----------------------------------------------
// End of sketch.js
// Final smoothie image preload and display
// ----------------------------------------------
// Add these lines at the top with other global variables
// let finalSmoothie = false; // NEW
// let smoothieImg; // NEW