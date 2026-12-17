const r = require("raylib");

function getRandomPoints(screen, number) {
  const points = [];

  for (let i = 0; i < number; i++) {
    const x = Math.random() * screen.width;
    const y = Math.random() * screen.height;
    points.push({ x, y });
  }

  return points;
}

function sqr(x) {
  return x * x;
}

function calcDistance(x1, y1, x2, y2) {
  return Math.sqrt(sqr(x2 - x1) + sqr(y2 - y1))
}

function countPointsInsideCircle(points, circle) {
  const center = circle.center;
  let pointsInsideCircle = 0;

  for (const point of points) {
    const distance = calcDistance(point.x, point.y, center.x, center.y);
    if (distance <= circle.radius) pointsInsideCircle++;
  }

  return pointsInsideCircle;
}

const screen = { width: 400, height: 400, title: "Random" };
const circle = { center: { x: 200, y: 200, }, radius: 200 };

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(screen.width, screen.height, screen.title);
r.SetTargetFPS(50);

const areaOfSquare = screen.width * screen.height;
const actualAreaOfCircle = Math.round(Math.PI * sqr(circle.radius));

const points = getRandomPoints(screen, 10);
const pointsInsideCircle = countPointsInsideCircle(points, circle);

const ratio = pointsInsideCircle / points.length;
const areaOfCircle = ratio * areaOfSquare;

console.log(`Total Points : ${points.length}`);
console.log(`Area of Circle : ${actualAreaOfCircle}`);
console.log(`Estimated Area of Circle : ${areaOfCircle}`);

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawCircleLines(200, 200, 100, r.BLUE);

  for (const point of points) {
    r.DrawCircleV(point, 1, r.RED);
  }

  r.EndDrawing();
}

r.CloseWindow();