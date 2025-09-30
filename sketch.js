// Group members walking using a class

var walkers = [];
var numWalkers = 50;

// Time variables to use to generate initial values
var xT = 0;
var yT = 54364;
var hT = 123;
var bT = 1245;


// Variables to control the chance of each direction
// being picked
var chanceA = 0.25;
var chanceB = 0.5;
var chanceC = 0.75

function setup() {
  createCanvas(600, 600);
  colorMode(HSB, 360, 100, 100);
  background(color('#fffae0'));

  rectMode(CENTER);

  // Loop through the number of walkers and create objects

  for (let i = 0; i < numWalkers; i++){

    // We generate these initial values outside the class so that
    // we can use noise. This gives each value some relation to the
    // last one, so we can create nice effects.
    let x = map(noise(xT), 0, 1, 0, width);
    let y = map(noise(yT), 0, 1, 0, height);
    let h = map(noise(hT), 0, 1, 0, 360);
    //let b = random(100);
    let b = map(noise(bT), 0, 1, 0, 100);

    walkers[i] = new RandomWalker(x, y, h, 0, b);

    xT += 0.03;
    yT += 0.03;
    hT += 0.01;
    bT += 0.02;
  }
}

function draw(){
  //background(255, 250, 224);

  noStroke();

  // Go through the array and apply methods to the walkers
  for (let i = 0; i < walkers.length; i++){

    walkers[i].display();
    walkers[i].move();
    walkers[i].edges();
    walkers[i].animateColor();

    // See below.
    // We "could" do all this stuff outside the class, 
    // by accessing properties using dot notation.
    // But this should be avoided.
    // Wherever possible, when we use or change
    // properties of objects, we should use a method
    // that belongs to the class.

    //fill(walkers[i].h, walkers[i].s, walkers[i].b);
    //square(walkers[i].x, walkers[i].y, 2);
  }
}
