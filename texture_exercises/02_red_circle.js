const r = require("raylib");

function setup() {
  const world = { width: 800, height: 300, title: "Red Circle Texture", FPS: 60 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, world.title);
  r.SetTargetFPS(world.FPS);

  world.target = r.LoadRenderTexture(200, 200);

  return world;
}

function createTexture(target) {

  r.BeginTextureMode(target);
  r.ClearBackground(r.BLACK);

  r.DrawCircle(100, 100, 50, r.RED);
  r.DrawCircle(80, 80, 10, r.WHITE);

  r.EndTextureMode();

  return target;
}

function loop(world) {
  const target = createTexture(world.target);

  while (!r.WindowShouldClose()) {

    r.BeginDrawing();
    r.ClearBackground(r.GRAY);

    r.DrawTexture(target.texture, 50, 50, r.WHITE);
    r.DrawTexture(target.texture, 300, 50, r.WHITE);
    r.DrawTexture(target.texture, 550, 50, r.WHITE);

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