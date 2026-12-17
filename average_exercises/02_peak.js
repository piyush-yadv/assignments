const r = require("raylib");

function random(n) {
  const data = [];

  for (let i = 0; i < n; i++) {
    data.push(Math.random() * 100);
  }

  return data;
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
  const w = { width: 800, height: 400, title: "Peaks", FPS: 60, };
  w.palette = { [0]: r.BLACK, [1]: r.RED, bg: r.RAYWHITE };
  w.data = random(200);
  w.scale = calcScale(w);
  w.gap = 5;
  w.peakRadius = 2;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(w.width, w.height, w.title);
  r.SetTargetFPS(w.FPS);

  return w;
}


function calcX(world, i) {
  return world.gap * i;
}

function calcY(world, i) {
  return world.height - (world.data[i] * world.scale);
}

function isPeak(data, index) {
  const isFirst = index === 0;
  const isLast = index === data.length - 1;
  const current = data[index];
  const previous = data[index - 1];
  const next = data[index + 1];

  if (isFirst) return current > next;
  if (isLast) return current > previous;
  return (previous < current && current > next);
}


function drawLine(w, i, x, y) {

  const nextX = calcX(w, i + 1);
  const nextY = calcY(w, i + 1);

  r.DrawLine(x, y, nextX, nextY, w.palette[0]);
}

function drawPeak(w, x, y) {
  r.DrawCircle(x, y, w.peakRadius, w.palette[1]);
}

function draw(w) {
  for (let i = 0; i < w.data.length - 1; i++) {
    const x = calcX(w, i);
    const y = calcY(w, i);

    drawLine(w, i, x, y);

    if (isPeak(w.data, i)) {
      drawPeak(w, x, y);
    }
  }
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