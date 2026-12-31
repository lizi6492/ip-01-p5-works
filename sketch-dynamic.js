// ============================================================
// 作品二：包豪斯几何构成（交互动态版）
// 技术：p5.js，draw() 持续运行
// 交互：① 移动鼠标 → 图形分层视差跟随；② 点击画布 → 切换三套配色
// 画布：380 × 570
// ============================================================

// 三套配色方案：每套均为米纸/墨黑/蓝/红/黄 五个主色相，外加反白字
const palettes = [
  {
    paper: '#F7F3EA',
    ink: '#141414',
    blue: '#1746A2',
    red: '#D7261E',
    yellow: '#F5C400',
    onBlue: '#FFFFFF'
  },
  {
    paper: '#111111',
    ink: '#F7F3EA',
    blue: '#4C7DFF',
    red: '#FF5A4D',
    yellow: '#FFD447',
    onBlue: '#FFFFFF'
  },
  {
    paper: '#F3E9DC',
    ink: '#201A14',
    blue: '#2457A6',
    red: '#C8402A',
    yellow: '#E8A93A',
    onBlue: '#FFFFFF'
  }
];

let paletteIndex = 0; // 当前配色方案序号
let followX = 0;      // 视差水平偏移（插值平滑后）
let followY = 0;      // 视差垂直偏移（插值平滑后）

function setup() {
  createCanvas(380, 570);
  textFont('Helvetica, Arial, sans-serif');
  cursor('pointer');
}

function draw() {
  const p = palettes[paletteIndex];
  background(p.paper);

  // 鼠标位置折算为 -1 ~ 1 的偏移量；鼠标在画布外时归零
  let targetX = 0;
  let targetY = 0;
  if (mouseX >= 0 && mouseX <= width &&
      mouseY >= 0 && mouseY <= height) {
    targetX = constrain((mouseX - width / 2) / (width / 2), -1, 1) * 18;
    targetY = constrain((mouseY - height / 2) / (height / 2), -1, 1) * 14;
  }

  // 线性插值平滑跟随，避免图形生硬跳动
  followX = lerp(followX, targetX, 0.08);
  followY = lerp(followY, targetY, 0.08);

  // ---------- 结构参考线 ----------
  noFill();
  stroke(red(p.ink), green(p.ink), blue(p.ink), 30);
  strokeWeight(1);
  line(72, 112, 72, 520);
  line(30, 96, 350, 96);
  noStroke();

  // ---------- 顶部标题 ----------
  fill(p.ink);
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  textSize(32);
  text('BAUHAUS', 30, 34);

  textStyle(NORMAL);
  textSize(11);
  text('GEOMETRIC INTERACTION', 32, 76);

  // 顶部节奏小圆点：for 循环等距生成，不逐个手写
  fill(p.ink);
  const dotCount = 7;
  for (let i = 0; i < dotCount; i++) {
    const dotX = map(i, 0, dotCount - 1, 60, 330);
    circle(dotX, 96, 6);
  }

  // ---------- 蓝色主矩形（弱视差） ----------
  push();
  translate(followX * 0.35, followY * 0.25);

  fill(p.blue);
  rect(34, 350, 132, 142);

  fill(p.onBlue);
  textSize(11);
  textAlign(CENTER, CENTER);
  text('FORM', 100, 404);
  text('COLOR', 100, 426);
  text('SPACE', 100, 448);

  pop();

  // ---------- 红色主圆形（强视差） ----------
  push();
  translate(followX * 0.75, followY * 0.55);

  fill(p.red);
  circle(286, 190, 92);

  fill(p.paper);
  circle(286, 190, 38);

  pop();

  // ---------- 黄色主三角形（视差 + 轻微旋转） ----------
  push();
  translate(184 + followX * 0.5, 292 + followY * 0.4);
  rotate(followX * 0.004);

  fill(p.yellow);
  triangle(-58, 42, 58, 42, 0, -58);

  pop();

  // ---------- 黑色小圆点 ----------
  push();
  translate(followX * 0.45, followY * 0.3);

  fill(p.ink);
  circle(92, 205, 22);

  pop();

  // ---------- 右侧节奏图形组 ----------
  push();
  translate(followX * 0.55, followY * 0.35);

  // 黄色横条矩形
  noStroke();
  fill(p.yellow);
  rect(252, 262, 82, 14);

  // 空心圆
  noFill();
  stroke(p.ink);
  strokeWeight(2);
  circle(300, 322, 44);

  // 蓝色小方块
  noStroke();
  fill(p.blue);
  rect(278, 382, 44, 44);

  // 红色小三角
  fill(p.red);
  triangle(278, 488, 322, 488, 300, 452);

  pop();

  // ---------- 底部操作提示 ----------
  fill(p.ink);
  textStyle(NORMAL);
  textSize(10);

  textAlign(LEFT, BOTTOM);
  text('移动鼠标 · 轻微跟随', 30, 548);

  textAlign(RIGHT, BOTTOM);
  text('点击画布 · 切换配色', 350, 548);
}

// 交互二：点击画布在三套配色之间循环切换
function mousePressed() {
  if (mouseX >= 0 && mouseX <= width &&
      mouseY >= 0 && mouseY <= height) {
    paletteIndex = (paletteIndex + 1) % palettes.length;
  }
}
