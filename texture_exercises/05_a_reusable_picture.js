const r = require("raylib");

function setup() {
  const world = { width: 550, height: 200, title: "Crop Texture", FPS: 60 };
  world.points = {
    A: { x: 125, y: 180 },
    B: { x: 60, y: 125 },
    C: { x: 190, y: 125 },
    D: { x: 80, y: 50 },
    E: { x: 170, y: 50 },
  }

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, world.title);
  r.SetTargetFPS(world.FPS);

  world.target = r.LoadRenderTexture(250, 220);

  return world;
}

function drawLine(pointStart, PointEnd) {
  r.DrawLineV(pointStart, PointEnd, r.RED);
}

function drawStar(points) {

  drawLine(points.A, points.E);
  drawLine(points.E, points.B);
  drawLine(points.B, points.C);
  drawLine(points.C, points.D);
  drawLine(points.D, points.A);
}

function createTexture(target, points) {

  r.BeginTextureMode(target);
  r.ClearBackground(r.BLACK);

  drawStar(points);

  r.EndTextureMode();

  return target;
}

function loop(world) {
  const target = createTexture(world.target, world.points);

  while (!r.WindowShouldClose()) {

    r.BeginDrawing();
    r.ClearBackground(r.GRAY);

    const source = { x: 50, y: 30, width: 150, height: 150 };
    const position1 = { x: 25, y: 25 };
    const position2 = { x: 200, y: 25 };
    const position3 = { x: 375, y: 25 };

    r.DrawTextureRec(target.texture, source, position1, r.WHITE);
    r.DrawTextureRec(target.texture, source, position2, r.WHITE);
    r.DrawTextureRec(target.texture, source, position3, r.WHITE);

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