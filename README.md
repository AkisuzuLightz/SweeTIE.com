# SweeTIE.com

个人主页与项目集站点，含首页、Reclarify 与 Color Delta 项目页。像素风视觉来自
[Pixelium Design](https://shika-works.github.io/pixelium-design/) 组件库。

## 技术栈

- Vue 3 + TypeScript + Vite
- vue-router（hash 模式，静态托管/双击均可）
- 直接 alias 到 Pixelium 组件库源码（`../pixelium-design-0.2.3-alpha`，需与本项目同级）
- `unplugin-vue-markdown`：把 `.md` 编译为 Vue 组件（博客文章用）

## 运行

需要 Node.js ≥ 20.19 和 pnpm。

```bash
pnpm install
pnpm dev          # http://127.0.0.1:5180，热更新
pnpm build        # 产物在 dist/
pnpm preview      # 预览构建结果
pnpm build:single # 生成可双击的单文件 dist-single/index.html
```

Windows 上也可直接双击 `start-dev.cmd` / `start-preview.cmd`。

## 部署

两个目标都在本地构建（Pixelium 组件库在仓库外），产物分别推送到各自的分支：

- GitHub Pages：`pnpm deploy` → `vite build`（base `/SweeTIE.com/`）→ 推送到 `gh-pages` 分支
- Cloudflare Pages：`pnpm deploy:cloudflare` → `vite build --base=/` → 推送到 `cloudflare` 分支
  （Git 集成：Production branch 选 `cloudflare`，Build command 留空，Build output directory 填 `/`）
- 两个一起：`pnpm deploy:both`

## 结构

```
├── index.html
├── vite.config.ts          # 别名指向组件库源码；本地化 svg-loader
├── plugin/svg-loader.ts
├── src/
│   ├── main.ts             # 入口 + 路由
│   ├── App.vue             # 外壳：NavBar + RouterView + 页脚
│   ├── components/NavBar.vue
│   ├── blog/
│   │   ├── hello-world.md  # 示例文章
│   │   └── posts.ts        # 自动收集文章与元数据
│   ├── pages/
│   │   ├── Home.vue        # 首页（欢迎 / 项目 / 关于）
│   │   ├── Reclarify.vue   # Reclarify 项目页
│   │   ├── ColorDelta.vue  # Color Delta 项目页
│   │   └── blog/
│   │       ├── BlogIndex.vue # /Blog 目录页
│   │       └── BlogPost.vue  # /Blog/:slug 文章页
│   ├── styles.css
│   ├── style-md.css        # Markdown 排版（.markdown-body）
│   └── style-blog.css      # Blog 目录 / 文章页样式
├── public/
│   ├── icons/              # 像素图标（含 Color Delta 步骤图标 pipette/calculator/paint-bucket）
│   ├── reclarify/          # Reclarify 项目页用图
│   ├── color-delta/        # Color Delta 项目页用图（hero.png、logo.svg、illustrator.svg）
│   └── blog/covers/        # Blog 无封面回退照片（CREDITS.md）
├── script/build-single.mjs
├── start-dev.cmd
└── start-preview.cmd
```

## 组件与主题

用到的组件：`Button`、`Card`、`Tag`、`Space`、`Switch`、`CountTo` 等；
主题切换使用库的 `useThemeMode`，跟随系统偏好。
访问 `?theme=dark` / `?theme=light` 可强制初始主题。

## Markdown

`.md` 文件由 `unplugin-vue-markdown` 编译为 Vue 组件，可直接 `import` 使用
（文中也能写 Vue 组件）。默认外层是 `<div class="markdown-body">`，排版样式见 `src/style-md.css`。

## Blog

- `#/Blog`：文章目录（按日期倒序，数据来自 `src/blog/posts.ts` 的 `import.meta.glob('./*.md')`）
- `#/Blog/:slug`：文章页（如 `#/Blog/hello-world`）；`#/Blog/About` 渲染根目录 `README.md`
- 新文章：在 `src/blog/` 新建 `.md`，frontmatter 只写 `date`（如 `date: "2026-12-22"`）
- **写作规范**：第一处 `# 一级标题` 是文章标题；紧跟 H1 的第一段正文是引言（列表摘要）；H1 之前的第一张图片是头图（列表封面 + 文章页顶部全宽头图）
- 头图图片用 public 路径（如 `![金色小猫](/blog/covers/cat-golden.jpg)`）；没有头图时自动轮换 `public/blog/covers/` 的预设照片（见 `CREDITS.md`）
- 文章页头图横跨整个页面、顶端到导航栏顶端（半透明导航叠在图上），高度 `clamp(360px, 30vw, 480px)`；标题、引言、「← Blog」叠在头图底部（白字），正文里重复的 H1 和第一段会自动隐藏
- 文章列表页顶部也有全宽头图轮播：每 4 秒淡入淡出切换到下一张（0.7s opacity transition），轮播所有文章的头图，悬停不暂停；「Blog」标题和副标题同样叠在轮播图上
- 头图叠加字号：标题 `clamp(2.4rem, 4.2vw, 3.25rem)`（1280 实测 52px），引言 `clamp(1.05rem, 1.5vw, 1.35rem)`（1280 实测 18.96px），白字 + 底部渐变遮罩
- **版心规范**：全站内容区最大宽度统一为 `--page-content-width: 1080px`（`src/styles.css` 的 `:root`），`.section`、`.blog-page`、`.blog-post-content` 都用它（含左右各 24px padding）
