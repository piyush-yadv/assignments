const r = require("raylib");

function setup() {

  const w = {
    width: 400, height: 400, title: "Polygon", FPS: 60,
    center: { x: 200, y: 200 },
    radius: 150, totalVertices: 7,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(w.width, w.height, w.title);
  r.SetTargetFPS(w.FPS);

  w.angleGapBetweenPoints = 2 * Math.PI / w.totalVertices;

  return w;
}

function calcX(w, angle) {
  return w.center.x + w.radius * Math.cos(angle);
}

function calcY(w, angle) {
  return w.center.x - w.radius * Math.sin(angle);
}

function drawPoint(x, y) {
  r.DrawCircle(x, y, 2, r.RED);
}

function drawVertex(w, i) {

  const angle = i * w.angleGapBetweenPoints;
  const x = calcX(w, angle);
  const y = calcY(w, angle);

  const nextAngle = (i + 1) * w.angleGapBetweenPoints;
  const nextX = calcX(w, nextAngle);
  const nextY = calcY(w, nextAngle);

  drawPoint(x, y);
  r.DrawLine(x, y, nextX, nextY, r.WHITE);
}

function draw(w) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (let i = 0; i < w.totalVertices; i++) {
    drawVertex(w, i);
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