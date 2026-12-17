const r = require("raylib");

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(400, 400, "Angle");
r.SetTargetFPS(50);

const pointA = { x: 410, y: 100 };
const pointB = { x: 300, y: 150 };

function square(x) {
  return x * x;
}

function calcDistance(pointA, pointB) {
  return Math.sqrt(square(pointA.x - pointB.x) + square(pointA.y - pointB.y))
}

const base = pointB.x - pointA.x;
const hypontenuse = calcDistance(pointA, pointB);
const angleInRadian = Math.acos(base / hypontenuse);
const angleInDegrees = angleInRadian / Math.PI * 180

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawCircleV(pointA, 5, r.RED);
  r.DrawCircleV(pointB, 5, r.RED);
  r.DrawLineV(pointA, pointB, r.WHITE);
  r.DrawText(`${angleInDegrees}`, 200, 20, 18, r.RED);

  r.EndDrawing();
}

r.CloseWindow();