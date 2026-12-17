const r = require("raylib");

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(400, 400, "Ellipse");
r.SetTargetFPS(50);

const ellipse = {
  center: { x: 200, y: 200 },
  radiusVertical: 70,
  radiusHorizontal: 140,
}

while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  for (let i = 0; i < 360; i++) {
    const angle = i * Math.PI / 180;

    const x = ellipse.center.x + ellipse.radiusHorizontal * Math.cos(angle);
    const y = ellipse.center.y + ellipse.radiusVertical * Math.sin(angle);

    r.DrawCircle(x, y, 2, r.RED);
  }

  r.EndDrawing();
}

r.CloseWindow();