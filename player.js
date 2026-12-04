// 플레이어 담당
let playerX = 300;
let playerY = 350;

function updatePlayer() {
  if (keyIsDown(LEFT_ARROW)) playerX -= 6;
  if (keyIsDown(RIGHT_ARROW)) playerX += 6;
}

function drawPlayer() {
  fill(255, 219, 245);
  circle(playerX, playerY, 30);
}
