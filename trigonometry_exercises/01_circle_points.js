const r = require("raylib");

function setup() {

  const w = {
    width: 400, height: 400, title: "Circle Points", FPS: 60,
    totalPoints: 12,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(w.width, w.height, w.title);
  r.SetTargetFPS(w.FPS);

  w.circle = { x: 200, y: 200, radius: 150, color: r.WHITE, }
  w.angleGapBetweenPoints = 360 / w.totalPoints;
  return w;
}

function calcRadian(angle) {
  const PI = 3.14;
  return (angle / 180) * PI;
}

function calcX(w, radian) {
  return w.circle.x + w.circle.radius * Math.cos(radian);
}

function calcY(w, radian) {
  return w.circle.x - w.circle.radius * Math.sin(radian);
}

function drawPoint(world, i) {

  const angle = i * world.angleGapBetweenPoints;

  const radian = calcRadian(angle);
  const x = calcX(world, radian)
  const y = calcY(world, radian)

  r.DrawCircle(x, y, 5, r.RED);

}

function draw(w) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawCircleLines(w.circle.x, w.circle.y, w.circle.radius, w.circle.color);

  for (let i = 0; i < w.totalPoints; i++) {
    drawPoint(w, i);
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