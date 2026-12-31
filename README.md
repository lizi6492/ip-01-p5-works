# ip-01-p5-works

IP-01 p5.js 课程作业：两件包豪斯风格几何构成作品，一件静态、一件可交互。

## 作品一览

> 下面「在线预览」为 GitHub Pages 渲染后的画面地址，点开即可看到成品；仓库里的 `.html`/`.js` 文件是源代码。

| 作品 | 在线预览 | 技术 | 创作说明 |
| --- | --- | --- | --- |
| 包豪斯几何构成（静态版） | [static.html](https://lizi6492.github.io/ip-01-p5-works/static.html) | p5.js，`noLoop()` 单帧绘制 | 用矩形、圆形、三角形与文字排版构成画面；重复标签由 for 循环生成，不逐行手写 |
| 包豪斯几何构成（交互动态版） | [dynamic.html](https://lizi6492.github.io/ip-01-p5-works/dynamic.html) | p5.js，`draw()` 循环 | 两种交互：移动鼠标产生分层视差跟随；点击画布在三套配色间切换 |

索引导航页：https://lizi6492.github.io/ip-01-p5-works/

## 目录结构

```
├── index.html        # 索引导航页，两个作品各一个入口
├── static.html       # 作品一入口（静态几何构成）
├── sketch-static.js  # 作品一代码
├── dynamic.html      # 作品二入口（交互动态）
├── sketch-dynamic.js # 作品二代码
├── style.css         # 共享样式
├── vendor/p5.min.js  # 内置 p5.js v2.4.0 压缩版（离线可用）
└── README.md
```

## 创作说明

- **灵感来源**：包豪斯（Bauhaus）几何构成与红黄蓝经典配色，以基础几何形、网格线和无衬线排版建立秩序与节奏。
- **配色意图**：每件作品控制在 5 个主色相以内——米白为底求统一，墨黑做骨架与文字，蓝色作为冷主色，红、黄作为暖色强调，冷暖对比明确，不是随手取色。
- **静态版**：不使用动画循环，所有形状位置固定；FORM / COLOR / SPACE 三行文字由 for 循环按固定行距生成。
- **动态版**：图形按不同系数分层跟随鼠标，插值平滑避免跳动；点击在明亮、深色、暖纸三套配色间循环切换；顶部节奏圆点由 for 循环等距生成。
- **代码规范**：变量名表意（如 `paletteIndex`、`followX`、`followY`），关键步骤均有注释，缩进统一，无大段复制粘贴的冗余代码。

## 本地运行

直接用浏览器打开 `index.html` 即可预览；p5.js 已内置在 `vendor` 目录，不依赖外部 CDN，离线也能运行。

## GitHub Pages

仓库开启 GitHub Pages（main 分支根目录）后，访问地址：

https://lizi6492.github.io/ip-01-p5-works/

- 索引页：`/index.html`
- 静态作品：`/static.html`
- 交互作品：`/dynamic.html`
