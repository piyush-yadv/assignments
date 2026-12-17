const r = require("raylib");

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(800, 800, "Chaos Game");
r.SetTargetFPS(50);

const triangle = [
  { x: 400, y: 100 },
  { x: 100, y: 700 },
  { x: 700, y: 700 },
];

function calcMidPoint(x1, x2) {
  return (x1 + x2) / 2;
}

function getTrianglePoints(triangle, number) {
  let startPoint = triangle[0];
  const points = [];

  for (let i = 0; i < number; i++) {
    const random = Math.round(Math.random() * (triangle.length - 1));

    const x = calcMidPoint(startPoint.x, triangle[random].x);
    const y = calcMidPoint(startPoint.y, triangle[random].y);

    points.push({ x, y });
    startPoint = { x, y };
  }

  return points;
}

const points = getTrianglePoints(triangle, 1000000);



while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (const point of points) {
    r.DrawCircleV(point, 0.5, r.RED);
  }

  r.EndDrawing();
}

r.CloseWindow();