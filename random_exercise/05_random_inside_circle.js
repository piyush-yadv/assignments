const r = require("raylib");

r.SetTraceLogLevel(r.LOG_NONE);
const width = 800;
const height = 800;
r.InitWindow(width, height, "Random");
r.SetTargetFPS(50);

const circle = {
  center: { x: 400, y: 400 },
  radius: 200,
};

function getRandomPoints(circle, number) {
  const points = [];

  for (let i = 0; i < number; i++) {
    const angle = Math.random() * (Math.PI * 2);
    const radius = Math.random() * circle.radius;

    const randomX = radius * Math.cos(angle) + circle.center.x;
    const randomY = radius * Math.sin(angle) + circle.center.y;
    points.push({ x: randomX, y: randomY });
  }

  return points;
}

const points = getRandomPoints(circle, 500000);

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawCircleV(circle.center, circle.radius, r.WHITE);

  for (const point of points) {
    r.DrawCircleV(point, 0.5, r.RED);
  }

  r.EndDrawing();
}

r.CloseWindow();