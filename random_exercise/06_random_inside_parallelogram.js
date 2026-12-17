const r = require("raylib");

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(800, 800, "Random");
r.SetTargetFPS(50);

const parallelogram = {
  center: { x: 200, y: 100 },
  pointA: { x: 50, y: 100 },
  pointB: { x: 200, y: 0 },
}
const fakeParallelogram = {
  center: parallelogram.center,
  pointA: {
    x: parallelogram.pointA.x - parallelogram.center.x,
    y: parallelogram.pointA.y - parallelogram.center.y,
  },
  pointB: {
    x: parallelogram.pointB.x - parallelogram.center.x,
    y: parallelogram.pointB.y - parallelogram.center.y,
  },

}

function calcVector(v1, v2, f1, f2) {
  return v1 * f1 + v2 * f2;
}

function getRandomPoints(parallelogram, number) {
  const center = parallelogram.center;
  const pointA = parallelogram.pointA;
  const pointB = parallelogram.pointB;

  const points = [];

  for (let i = 0; i < number; i++) {
    const factor1 = Math.random();
    const factor2 = Math.random();

    const X = center.x + calcVector(pointA.x, pointB.x, factor1, factor2);
    const Y = center.y + calcVector(pointA.y, pointB.y, factor1, factor2);

    points.push({ x: X, y: Y });
  }

  return points;
}

const points = getRandomPoints(fakeParallelogram, 100000);
const fakePoints = getRandomPoints(parallelogram, 100000);


while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawCircleV(parallelogram.center, 3, r.BLUE);
  r.DrawCircleV(parallelogram.pointA, 3, r.YELLOW);
  r.DrawCircleV(parallelogram.pointB, 3, r.WHITE);

  for (const point of points) {
    r.DrawCircleV(point, 0.1, r.RED);
  }
  for (const point of fakePoints) {
    r.DrawCircleV(point, 0.1, r.RED);
  }

  r.EndDrawing();
}

r.CloseWindow();