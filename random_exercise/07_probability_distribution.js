const r = require("raylib");

const screen = { width: 500, height: 500 };

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(screen.width, screen.height, "Random");
r.SetTargetFPS(50);


function calcAverage(array) {
  let sum = 0;

  for (const element of array) {
    sum += element;
  }

  return sum / array.length;
}

function getAveragePoints(points, number) {
  const pointsWithAverage = [];

  for (let i = 0; i < points.length - number; i++) {
    const array_x = [];
    const array_y = [];

    for (let j = i; j < i + number; j++) {
      array_x.push(points[j].x);
      array_y.push(points[j].y);
    }

    const x = Math.round(calcAverage(array_x) + 0);
    const y = Math.round(calcAverage(array_y) + 0);

    pointsWithAverage.push({ x, y })
  }

  return pointsWithAverage;
}

function getRandomPoints(screen, number) {
  const points = [];

  for (let i = 0; i < number; i++) {
    const x = Math.random() * screen.width;
    const y = Math.random() * screen.height;
    points.push({ x, y });
  }

  return points;
}

const points = getRandomPoints(screen, 1000);
const pointsWithAverage = getAveragePoints(points, 50);

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (const point of pointsWithAverage) {
    r.DrawCircleV(point, 2, r.RED);
  }

  r.EndDrawing();
}

r.CloseWindow();