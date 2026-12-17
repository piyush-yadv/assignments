const r = require("raylib");

function setup() {
  const world = { width: 400, height: 400, title: "Texture", FPS: 60 };

  r.SetTraceLogLevel(r.LOG_NONE)
  r.InitWindow(world.width, world.height, world.title);
  r.SetTargetFPS(world.FPS);

  world.target = r.LoadRenderTexture(200, 200);

  return world;
}

function createTexture(target) {

  r.BeginTextureMode(target);
  r.ClearBackground(r.BLUE);

  r.DrawRectangle(50, 50, 100, 100, r.WHITE);

  r.EndTextureMode();

  return target;
}

function loop(world) {

  const target = createTexture(world.target);

  while (!r.WindowShouldClose()) {

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    r.DrawTexture(target.texture, 0, 0, r.RED);
    r.DrawTexture(target.texture, 200, 0, r.RED);
    r.DrawTexture(target.texture, 0, 200, r.RED);
    r.DrawTexture(target.texture, 200, 200, r.RED);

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