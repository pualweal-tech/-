# 屿间

「屿间」是一个中文旅行产品官网。前半段由一台手机串联计划、足迹、重温与旅行书，后半段展示隐私、离线、耗电、用户评价与常见问题。

## 预览与构建

使用 Node.js 22。首次拉取工程时在本目录运行 `npm ci`。本机已经装好依赖时，可直接运行 `预览PC官网.cmd` 或 `npm run dev`，访问 <http://127.0.0.1:4180/>。

| 命令 | 结果 |
| --- | --- |
| `npm run build` | TypeScript 检查和生产构建，结果在 `dist/` |
| `npm run preview` | 本地浏览上一次的 `dist/` 构建，先关闭占用 4180 的开发服务 |
| `npm run build:offline` | 重新构建并生成 `dist/屿间-离线预览.html`，可单独复制、双击演示 |
| `npm run build:pages` | 按仓库现有发布方式生成 `docs/`，支持 GitHub Pages 的仓库子路径 |

普通构建会更新 `dist/`。如需保留离线演示文件，请在构建后复制到其他目录。网页使用相对地址按需加载图片，单文件版内嵌图片和字体，体积较大。仅在本地构建不会发布到线上。

## 滚动与交互

前半段使用原生滚动，步长为一个小视口高度。鼠标、触控板、键盘、触屏和滚动条均可驱动。屏幕位置连续变化，手机内容在阶段交接时交叉淡入，停下后局部动画可以继续。启用系统减少动态效果后，主要场景按阶段切换，跳过照片聚拢的中间状态。

| 进度 | 地址片段 | 内容 |
| --- | --- | --- |
| 0 | `#top` | 雪山湖泊、评分、倾斜的地图手机 |
| 1 至 3 | `#datong-route`、`#plan-stay`、`#plan-notes` | 行程与住宿、照片便签、收藏灵感 |
| 4 至 6 | `#cultural-track`、`#share`、`#stats` | 轨迹、照片分享、与住宿和收藏联动的统计 |
| 7 | `#multi-devices` | 中央照片短片与六张可查看的旅行照 |
| 8 至 10 | `#gather`、`#album`、`#travel-book` | 照片汇入书后，三张印刷照片依次出现，书本上移展示介绍 |
| 后半页 | `#details`、`#reviews`、`#download` | 产品功能、评价、获取 App 及常见问题 |

点击照片可查看原图。使用左右键、上一张和下一张换图，按 Esc 或点击遮罩关闭。底部章节导航能跳到计划、足迹及重温，顶部菜单还可以直达旅行书和后半页。

## 后续修改

- `src/App.tsx` 与 `src/components/Navbar.tsx` 管理页面入口、登录与体验弹窗、菜单和锚点。
- `src/useSectionProgress.ts` 将文档滚动转换为进度。位置测量只在布局变化时更新。
- `src/components/UnifiedScrollytelling.tsx` 管理首屏、章节文字、背景、手机位置与角度。调整运动轨迹时查看 `PhoneCarrier`。
- `src/components/Phone.tsx` 与 `phone.css` 管理手机屏幕。行程在 `stops`，短片在 `scenes`，提前解码的图片在 `screenAssets`。
- `src/components/SevenPhonesAndAlbum.tsx` 与 `album.css` 管理六张浮动照片与三张书页照片。两个图库分别由 `memories`、`prints` 控制。
- `src/components/BentoGrid.tsx`、`Footer.tsx` 与 `Details.css` 管理功能卡、隐私预览、充电、挥手、评价和页尾。
- `src/components/Brand.tsx` 和 `src/index.css` 管理品牌路径、获取 App 按钮、手写字效、通用样式与响应式布局。
- `src/photos.ts` 统一提供网页和离线演示的图像地址。素材位置见 [素材使用说明](./素材使用说明.md)，单文件打包逻辑在 `tools/offline.mjs`。

## 演示边界

当前为毕业设计前端演示。调整住宿、收藏、选择旅程可见范围只影响本次页面体验。路线为示例，重温使用四张照片组成的 12 秒短片。登录、获取 App 和获得一本分别提供访客体验、功能入口和书页照片预览，暂未连接账号、应用商店、打印下单或分享服务。

上线前需核实设计稿中的奖项、评分与评价、媒体名称、覆盖国家、隐私安全及耗电等表述。仓库中保留了旧素材与未挂载组件，实际入口为 `src/main.tsx` 和 `src/App.tsx`。
