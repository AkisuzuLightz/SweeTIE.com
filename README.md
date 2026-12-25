<div align="center">

# SweeTIE.com

SweeTIE.com 是我的个人主页与项目集：收藏我做过的项目、设计，以及偶尔写下的 Blogs 文章。

[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
[![Pixelium Design](https://img.shields.io/badge/Pixelium%20Design-0.2.3--alpha-00a891?style=flat-square)](https://shika-works.github.io/pixelium-design/)
[![License: MIT](https://img.shields.io/badge/License-MIT-4c1?style=flat-square)](LICENSE)

**[Github Pages 线路：](https://akisuzulightz.github.io/SweeTIE.com/)**
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-online-222222?style=flat-square&logo=githubpages&logoColor=white)](https://akisuzulightz.github.io/SweeTIE.com/)  | 
**[Cloudflare 线路：](https://sweetie-com.pages.dev/)**[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare%20Pages-online-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)](https://sweetie-com.pages.dev/)

</div>

## 站点内容

- **首页** —— 整个站点的入口：欢迎语、项目一览、最新 Blogs 与关于。
- **Reclarify** —— 把 PDF 逐页渲染成图片、调亮度色阶，再合并回新 PDF 的 Windows 桌面工具，让扫描件更清晰、更适合打印。
- **Color Delta** —— Adobe Illustrator 的色差取样与偏移面板：取两个对象的色差 Δ，再原样叠加到其他对象上。
- **Blogs** —— 关于设计、代码与日常折腾的文章；`#/Blogs/About` 是本站的介绍。
- **关于** —— 关于我和我的朋友们。

## 站点特色

### Pixelium 像素风视觉语言

界面采用 [Pixelium Design](https://shika-works.github.io/pixelium-design/) 的像素风组件库。

Pixelium Design 是基于 Vue 的像素风 UI 组件库，使用 TypeScript 与 Vite 构建。怀旧像素美学、可树摇组件、深浅主题、开箱即用、类型安全。

### Markdown Blog 系统

在 `src/blog/` 新建 `.md` 文件，开头写上 `date`（如 `date: "2026-12-22"`）：

- 第一处 `# 标题` 是文章标题；
- 紧跟标题的第一段是摘要；
- 标题前的第一张图是封面（没有时自动使用预设封面）。

## 本地运行

需要 Node.js ≥ 20.19 和 pnpm；界面组件来自 npm 包 `@pixelium/web-vue`，`pnpm install` 会自动装好。

```bash
pnpm install
pnpm dev          # 本地开发：http://127.0.0.1:5180/SweeTIE.com/
pnpm build        # 构建到 dist/
pnpm preview      # 预览构建结果
pnpm build:single # 生成单文件版 dist-single/index.html
```

## 部署

- GitHub Pages：`pnpm deploy`
- Cloudflare Pages：`pnpm deploy:cloudflare`
- 两个一起：`pnpm deploy:both`
