const r = require("raylib");

function random(n) {
  const data = [];
  for (let i = 0; i < n; i++) {
    data.push(Math.random() * n);
  }
  return data;
}

function calcAverage(data) {
  let total = 0;
  for (const value of data) {
    total += value;
  }
  return total / data.length;
}

function calcMaxValue(data) {
  let maxValue = data[0];
  for (const value of data) {
    if (value > maxValue) maxValue = value;
  }
  return maxValue;
}

function calcScale(world) {
  const maxValue = calcMaxValue(world.data);
  return world.height * 0.9 / maxValue;
}

function setup() {
  const w = {
    width: 400, height: 400, title: "Average", FPS: 60,
    palette: { [0]: r.DARKBLUE, [1]: r.RED, bg: r.RAYWHITE },
    data: random(100),
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(w.width, w.height, w.title);
  r.SetTargetFPS(w.FPS);

  w.bar = { gap: 2, width: 5, height: w.height, color: w.palette[0], };
  w.scale = calcScale(w);
  w.average = calcAverage(w.data);
  return w;
}


function calcX(world, i) {
  return i * world.bar.width + world.bar.gap / 2;
}

function calcY(world, i) {
  return world.height - (world.data[i] * world.scale);
}

function calcWidth(world) {
  return world.bar.width - world.bar.gap;
}

function calcHeight(world, y) {
  return world.height - y;
}

function drawBars(world, i) {

  const x = calcX(world, i);
  const y = calcY(world, i);
  const actualWidth = calcWidth(world);
  const height = calcHeight(world, y);

  const currentBar = { x: x, y: y, width: actualWidth, height: height };
  r.DrawRectangleRec(currentBar, world.bar.color);
}


function drawAverageLine(world) {

  const y = world.height - (world.average * world.scale);

  r.DrawLine(0, y, world.width, y, world.palette[1]);
}

function draw(world) {

  for (let i = 0; i < world.data.length; i++) {
    drawBars(world, i);
  }
  drawAverageLine(world);
}

function loop(world) {
  while (!r.WindowShouldClose()) {
    r.BeginDrawing();
    r.ClearBackground(world.palette.bg);

    draw(world);

    r.EndDrawing();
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