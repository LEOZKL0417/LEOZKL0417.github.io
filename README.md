# LEOZKL0417.github.io

Leo Zhang 的个人网站：<https://leozkl0417.github.io/>

首页是一张可以点的书桌，桌上的东西通向不同的页面。纯 HTML / CSS / JS，没有构建步骤，也没有数据库，内容都在仓库里，改完推送就上线。

## 页面

| 页面 | 从书桌哪里进 | 内容放在 |
|---|---|---|
| 首页 `index.html` | | 关于我、项目、联系方式直接写在 `index.html` |
| 食谱 `recipes.html` | 咖啡杯 | `recipes.json` |
| 摄影 `portfolio.html` | 相机 | `portfolio-data.js` |
| 笔记 `interesting.html` | 书 | `interesting-data.js` |

点台灯切换白天和夜晚。耳机、猫头鹰、赛车、球衣和窗户会弹出小卡片，窗台上的三个手办分别是 LinkedIn、Email 和 GitHub。

## 加一道菜

1. 有照片的话，放进 `assets/recipes/`
2. 在 `recipes.json` 里加一项：

```json
{
  "id": "hunters-chicken",
  "name": "猎人炖鸡",
  "link": "https://v.douyin.com/m2r5bAbs2TU/",
  "photo": "assets/recipes/hunters-chicken.jpg",
  "notes": "第一条\n第二条"
}
```

- `id`：必填，不能重复，会出现在网址里（`recipes.html#hunters-chicken`）
- `name`：必填，菜名
- `link`：原版链接，页面上显示为「偷师」。可以直接粘贴 App 的整段分享文字，会自动取出网址；文字里有换行或英文双引号的话，只贴网址
- `photo`：可选
- `notes`：可选，页面上显示为「独门」，用 `\n` 换行

两道菜之间要有逗号，最后一道后面不能有。目录按文件里的顺序排，每 4 道一翻页。

## 加一个相册

1. 把照片放进 `assets/photos/` 下的新文件夹
2. 在 `portfolio-data.js` 的 `window.photoAlbums` 里加一项：

```js
{
  id: "cancun-trip",
  title: "坎昆旅行",
  date: "2026-03-09",
  dateRange: "2026.3.9 - 3.14", // 可选，有的话代替 date 显示
  location: "Cancun",
  coverSrc: "assets/photos/cancun/cover.jpg",
  coverAlt: "坎昆海边",
  text: "相册简介",
  photos: [
    { src: "assets/photos/cancun/01.jpg", alt: "坎昆海面", caption: "清晨" }
  ]
}
```

地点多的旅行，用 `sections` 代替 `photos` 按地点分组，照着「美西自驾之旅」那一项写就行。

3. 把 `portfolio.html` 和 `portfolio-album.html` 里 `portfolio-data.js?v=...` 的版本号改掉，不然看过的人可能还会看到旧内容

## 加一条笔记

在 `interesting-data.js` 的 `window.interestingItems` 里加一项：

```js
{
  id: "unique-id",
  type: "paper", // "paper" | "video" | "note" | "project"
  tag: "RAG",
  date: "2026-03-09",
  title: "标题",
  source: "arXiv",
  sourceUrl: "https://arxiv.org/",
  summary: "摘要",
  thoughts: "自己的想法"
}
```

持续更新的开发日志用 `type: "DailyLog"`，再加一个 `updates` 列表，每条有 `date`、`progress`、`blockers`、`next`，参考现有的 Memo。

## 改首页书桌

- 背景图：`assets/desk/desk-day.jpg` 和 `desk-night.jpg`，都是 1672 × 941，两张的物品位置要一致
- 可点区域：`desk.js` 里的 `HOTSPOTS`，`box` 是图上的像素位置 `[左, 上, 宽, 高]`。换图后如果物品移动了，这里也要改
- 弹出卡片的内容：`desk.js` 里的 `POPS`
- 笔记本屏幕和打开的本子：位置在 `desk.css`，文字在 `index.html`

## 文件

| 文件 | 用途 |
|---|---|
| `desk.css`、`desk.js` | 首页 |
| `recipes.css`、`recipes.js` | 食谱 |
| `portfolio.js`、`portfolio-album.html` | 相册列表和相册详情 |
| `interesting.js`、`interesting-detail.html` | 笔记列表和笔记详情 |
| `style.css` | 摄影和笔记页共用的样式 |

## 本地预览

```bash
python3 -m http.server 8000
```

打开 <http://localhost:8000>。不要直接双击打开 HTML，食谱页会读不到 `recipes.json`。

## 发布

推送到 `main`，GitHub Pages 大约一分钟后自动更新：

```bash
git add .
git commit -m "Add a new recipe"
git push origin main
```
