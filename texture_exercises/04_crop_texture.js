const r = require("raylib");

function setup() {
  const world = { width: 600, height: 300, title: "Crop Texture", FPS: 60 };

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

    const source1 = { x: 55, y: 55, width: 90, height: 90, };
    const position1 = { x: 100, y: 100, };

    const source2 = { x: 55, y: 55, width: 90, height: -90, };
    const position2 = { x: 200, y: 100, };

    const source3 = { x: 55, y: 55, width: -90, height: -90, };
    const position3 = { x: 300, y: 100, };

    const source4 = { x: 55, y: 55, width: -90, height: 90, };
    const position4 = { x: 400, y: 100, };

    r.DrawTextureRec(target.texture, source1, position1, r.WHITE);
    r.DrawTextureRec(target.texture, source2, position2, r.WHITE);
    r.DrawTextureRec(target.texture, source3, position3, r.WHITE);
    r.DrawTextureRec(target.texture, source4, position4, r.WHITE);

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