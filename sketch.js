// Live-Uhren mit Ortsnamen

const clocks = [
  { city: "Pöchlarn", timeZone: "Europe/Vienna" },
  { city: "Astana", timeZone: "Asia/Almaty" },
  { city: "Borovany", timeZone: "Europe/Prague" },
  { city: "Budapest", timeZone: "Europe/Budapest" },
  { city: "Durdevac", timeZone: "Europe/Zagreb" },
  { city: "Foshan City", timeZone: "Asia/Shanghai" },
  { city: "Horni Briza", timeZone: "Europe/Prague" },
  { city: "Perth", timeZone: "Australia/Perth" },
  { city: "Pilzen", timeZone: "Europe/Prague" },
  { city: "Sandulesti", timeZone: "Europe/Bucharest" },
  { city: "Samarkand", timeZone: "Asia/Samarkand" },
  { city: "Stramberk", timeZone: "Europe/Prague" },
  { city: "Ufa", timeZone: "Asia/Yekaterinburg" },
  { city: "Veľké Levare", timeZone: "Europe/Bratislava" },
  { city: "Veszprem", timeZone: "Europe/Budapest" }
];

const cols = 3;
const rows = 5;
const margin = 40;
const cellW = 320;
const cellH = 270;      // FIX: mehr Platz pro Uhr
const clockRadius = 90;
const labelGap = 22;    // FIX: näher an Uhr
const titleHeight = 170;

// Farben
const borderGray = 140;
const fillGray = 150;

function setup() {
  const w = margin * 2 + cols * cellW;
  const h = margin * 2 + rows * cellH + titleHeight;
  createCanvas(w, h);
  textFont("Helvetica");
}

function draw() {
  background(255);
  drawTitle();

  const gridWidth = cols * cellW;
  const startX = (width - gridWidth) / 2;

  for (let i = 0; i < clocks.length; i++) {
    const r = floor(i / cols);
    const c = i % cols;

    const cx = startX + c * cellW + cellW / 2;
    const cy = titleHeight + margin + r * cellH + cellH / 2 - 10;

    drawClockCell(cx, cy, clocks[i]);
  }
}

function drawTitle() {
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(44);
  textStyle(BOLD);
  text("Our International Office Zones", width / 2, titleHeight / 2 + 10);
  textStyle(NORMAL);
}

function drawClockCell(cx, cy, clockData) {
  drawClockFace(cx, cy, clockRadius);
  drawTicks(cx, cy, clockRadius);
  drawNumbers(cx, cy, clockRadius);

  const now = new Date();
  const t = now.toLocaleTimeString("en-US", {
    timeZone: clockData.timeZone,
    hour12: false
  }).split(":").map(n => int(n));

  drawHands(cx, cy, clockRadius, t[0], t[1], t[2]);
  drawLabel(cx, cy + clockRadius + labelGap, clockData.city);
}

function drawLabel(x, y, city) {
  const isPoechlarn = city === "Pöchlarn";

  textSize(18);
  textAlign(CENTER, CENTER);
  rectMode(CENTER);

  const boxH = 34;
  const boxW = textWidth(city) + 36;

  stroke(borderGray);
  strokeWeight(2);
  fill(isPoechlarn ? fillGray : 255);
  rect(x, y + boxH / 2, boxW, boxH, 8);

  noStroke();
  fill(isPoechlarn ? 255 : 0);
  text(city, x, y + boxH / 2);
}

function drawClockFace(cx, cy, r) {
  noStroke();
  fill(255);
  circle(cx, cy, r * 2);

  stroke(0);
  strokeWeight(2);
  noFill();
  circle(cx, cy, r * 2);
}

function drawTicks(cx, cy, r) {
  stroke(0);
  for (let i = 0; i < 60; i++) {
    strokeWeight(i % 5 === 0 ? 2 : 1);
    const a = -HALF_PI + TWO_PI * i / 60;
    const inner = r - (i % 5 === 0 ? 14 : 8);
    line(
      cx + inner * cos(a),
      cy + inner * sin(a),
      cx + (r - 2) * cos(a),
      cy + (r - 2) * sin(a)
    );
  }
}

function drawNumbers(cx, cy, r) {
  fill(0);
  textSize(12);
  textAlign(CENTER, CENTER);
  for (let n = 1; n <= 12; n++) {
    const a = -HALF_PI + TWO_PI * n / 12;
    text(n, cx + (r - 20) * cos(a), cy + (r - 20) * sin(a));
  }
}

function drawHands(cx, cy, r, h, m, s) {
  stroke(0);

  strokeWeight(5); // Stunde
  line(cx, cy, cx + (r - 38) * cos(-HALF_PI + TWO_PI * ((h % 12) / 12 + m / 720)),
       cy + (r - 38) * sin(-HALF_PI + TWO_PI * ((h % 12) / 12 + m / 720)));

  strokeWeight(3); // Minute
  line(cx, cy, cx + (r - 22) * cos(-HALF_PI + TWO_PI * m / 60),
       cy + (r - 22) * sin(-HALF_PI + TWO_PI * m / 60));

  strokeWeight(1); // Sekunde
  line(cx, cy, cx + (r - 28) * cos(-HALF_PI + TWO_PI * s / 60),
       cy + (r - 28) * sin(-HALF_PI + TWO_PI * s / 60));

  noStroke();
  fill(0);
  circle(cx, cy, 6);
}
