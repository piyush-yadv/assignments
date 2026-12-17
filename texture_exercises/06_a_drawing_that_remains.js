const r = require("raylib");

function setup() {
  const world = { width: 400, height: 400, title: "Drawing that remains", FPS: 50, };
  world.point = { x: 10, y: 10 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, world.title);
  r.SetTargetFPS(world.FPS);

  return world;
}

function loop(world) {
  const point = world.point;

  const target = r.LoadRenderTexture(400, 400);

  while (!r.WindowShouldClose()) {

    r.BeginTextureMode(target);
    r.DrawCircleV(point, 7, r.RED);
    r.EndTextureMode();

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    r.DrawTexture(target.texture, 0, 0, r.WHITE);

    point.x += 5;
    point.y += 5;

    if (point.x === 400) point.x = 0;
    if (point.y === 400) point.y = 0;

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