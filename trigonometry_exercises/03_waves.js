const r = require("raylib");

function setup() {
  const world = { width: 450, height: 400, title: "Waves", FPS: 120, };
  world.origin = { x: 40, y: world.height / 2 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, world.title);
  r.SetTargetFPS(world.FPS);

  return world;
}

function drawQuardinates(w) {

  // vertical line
  r.DrawLine(w.origin.x, 0, w.origin.x, w.height, r.WHITE);

  // horizontal lines
  r.DrawLine(w.origin.x, w.origin.y - 100, w.width, w.origin.y - 100, r.WHITE);
  r.DrawLine(w.origin.x, w.origin.y, w.width, w.origin.y, r.WHITE);
  r.DrawLine(w.origin.x, w.origin.y + 100, w.width, w.origin.y + 100, r.WHITE);
}

function calcSine(i) {
  const radian = (i / 180) * Math.PI;
  return Math.sin(radian);
}

function calcCos(i) {
  const radian = (i / 180) * Math.PI;
  return Math.cos(radian);
}

function calcX(world, i) {
  return world.origin.x + i;
}

function calcY(world, sine) {
  return world.origin.y - (100 * sine);
}

function drawLine(world, i, nextI, ratio, nextRatio, color) {
  const x = calcX(world, i);
  const y = calcY(world, ratio);
  const nextX = calcX(world, nextI);
  const nextY = calcY(world, nextRatio);

  r.DrawLine(x, y, nextX, nextY, color);
}

function drawSineWave(world, i, nextI) {
  const sine = calcSine(i);
  const nextSine = calcSine(nextI);

  drawLine(world, i, nextI, sine, nextSine, r.GREEN);
}

function drawCosineWave(world, i, nextI) {
  const Cos = calcCos(i);
  const nextCos = calcCos(nextI);

  drawLine(world, i, nextI, Cos, nextCos, r.BLUE);
}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawQuardinates(world);

  for (let i = 0; i <= 360; i++) {
    const nextI = i + 1;
    drawSineWave(world, i, nextI);
    drawCosineWave(world, i, nextI);
  }

  r.EndDrawing();
}

function loop(world) {
  while (!r.WindowShouldClose()) {
    draw(world);
  }
}

function teardown() {
  r.CloseWindow();
}

function main() {
  const world = setup();
  loop(world);
  teardown();
}

main();