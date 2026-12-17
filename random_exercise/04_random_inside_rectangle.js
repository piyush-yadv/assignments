const r = require("raylib");

r.SetTraceLogLevel(r.LOG_NONE);
const width = 400;
const height = 400;
r.InitWindow(width, height, "Random");
r.SetTargetFPS(50);

const rectangle = { x: 100, y: 100, width: 200, height: 200 };

function getRandomPoints(rect, number) {
  const points = [];

  for (let i = 0; i < number; i++) {
    const randomX = Math.round(Math.random() * rect.width + rect.x);
    const randomY = Math.round(Math.random() * rect.height + rect.y);
    points.push({ x: randomX, y: randomY });
  }

  return points;
}

const points = getRandomPoints(rectangle, 1000);

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (const point of points) {
    r.DrawCircleV(point, 3, r.RED);
  }

  r.EndDrawing();
}

r.CloseWindow();