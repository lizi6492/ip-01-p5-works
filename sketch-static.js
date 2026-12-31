// ============================================================
// 作品一：包豪斯几何构成（静态版）
// 技术：p5.js，setup 中 noLoop()，draw() 只绘制一帧，不写循环动画
// 说明：只用形状、颜色、位置构图；重复标签由 for 循环生成，不逐行手写
// 画布：380 × 570
// ============================================================

// 配色（5 个主色相）：米白底求统一，墨黑做骨架与文字，
// 蓝色为冷主色，红、黄为暖色强调，冷暖对比明确
const palette = {
  paper: [248, 246, 240],
  ink: [15, 15, 15],
  blue: [15, 55, 130],
  red: [185, 10, 10],
  yellow: [255, 192, 0]
};

function setup() {
  createCanvas(380, 570);
  noLoop(); // 静态作品：只画一帧，不进入动画循环
}

function draw() {
  background(palette.paper);

  // ---------- 结构网格线 ----------
  stroke(palette.ink);
  strokeWeight(3);
  line(0, 140, 380, 140);
  strokeWeight(1.5);
  line(70, 0, 70, 570);
  line(250, 200, 250, 570);
  noStroke();

  // ---------- 矩形组 ----------
  fill(palette.blue);
  rect(10, 340, 165, 220);

  fill(palette.red);
  rect(260, 280, 100, 100);

  fill(palette.yellow);
  rect(85, 60, 225, 28);

  // 浅灰矩形：墨黑淡化所得，不另起新色相
  fill(palette.ink[0], palette.ink[1], palette.ink[2], 55);
  rect(270, 440, 85, 60);

  // ---------- 圆形组 ----------
  fill(palette.ink);
  circle(310, 110, 75);
  fill(palette.paper);
  circle(310, 110, 38);

  fill(palette.yellow);
  circle(140, 240, 52);

  noFill();
  stroke(palette.ink);
  strokeWeight(2.5);
  circle(55, 470, 68);
  noStroke();

  // ---------- 三角形组 ----------
  fill(palette.red);
  triangle(20, 170, 100, 170, 60, 100);

  fill(palette.blue);
  triangle(280, 160, 350, 220, 270, 240);

  fill(palette.ink);
  triangle(170, 420, 230, 480, 150, 490);

  // ---------- 小装饰形 ----------
  fill(palette.yellow);
  rect(275, 510, 70, 18);

  fill(palette.ink);
  circle(190, 95, 22);

  // ---------- 文字排版（包豪斯无衬线风格） ----------
  noStroke();
  textFont('Helvetica, Arial, sans-serif');

  // 主标题
  fill(palette.ink);
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  textSize(42);
  text('BAUHAUS', 85, 150);

  // 副标题与中文说明
  textStyle(NORMAL);
  textSize(14);
  text('GEOMETRIC COMPOSITION', 85, 200);

  textSize(11);
  fill(palette.ink[0], palette.ink[1], palette.ink[2], 160);
  text('几何构成 / 红黄蓝 / 黑白秩序', 85, 225);

  // 蓝色矩形上的三行白字：for 循环按固定行距生成，避免逐行手写
  const blueLabels = ['FORM', 'COLOR', 'SPACE'];
  fill(255, 255, 255);
  textSize(12);
  textAlign(CENTER, CENTER);
  for (let i = 0; i < blueLabels.length; i++) {
    text(blueLabels[i], 92, 440 + i * 22);
  }

  // 红色矩形上的黑字
  fill(palette.ink);
  textSize(16);
  text('RED', 310, 330);

  // 黄色横条上的小字
  fill(palette.ink);
  textSize(10);
  textAlign(LEFT, CENTER);
  text('GRID · LINE · SHAPE', 90, 74);

  // 右下角尺寸标签
  fill(palette.ink);
  textSize(10);
  textAlign(RIGHT, BOTTOM);
  text('380 × 570', 365, 555);
}
