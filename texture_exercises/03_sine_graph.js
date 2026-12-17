const r = require("raylib");

function setup() {

  const world = { width: 500, height: 300, title: "Sine Graph Texture", FPS: 10 };
  world.graphCenter = { x: 0, y: 150 };
  world.graphAmplitude = 70;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, world.title);
  r.SetTargetFPS(world.FPS);

  world.target = r.LoadRenderTexture(400, 300);

  return world;
}

function calcGraphRadian(angle) {
  return angle * Math.PI / 180;
}

function calcPositionX(centerX, angle) {
  return centerX + angle;
}

function calcPositionY(centerY, radian, amplitude) {
  return centerY + (Math.sin(radian) * amplitude);
}

function calcCirclePosition(world) {
  const center = world.graphCenter;
  const amplitude = world.graphAmplitude;
  const radian = calcGraphRadian(world.angle);

  const x = calcPositionX(center.x, world.angle);
  const y = calcPositionY(center.y, radian, amplitude);

  return { x, y };
}

function drawOnTexture(target, position) {
  r.BeginTextureMode(target);
  r.DrawCircle(position.x, position.y, 4, r.WHITE);
  r.EndTextureMode();
}

function drawTextureOnWindow(target) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawTexture(target.texture, 50, 0, r.WHITE);
  r.EndDrawing();
}

function updateTexture(world) {
  world.angle += 10;
  if (world.angle >= world.width) world.angle = 0;
}

function loop(world) {
  world.angle = 0;
  while (!r.WindowShouldClose()) {
    const position = calcCirclePosition(world);
    drawOnTexture(world.target, position);
    drawTextureOnWindow(world.target);
    updateTexture(world);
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