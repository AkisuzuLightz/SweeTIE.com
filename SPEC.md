# SweeTIE.com 项目规格说明（SPEC）

> 供后续会话快速了解项目背景、技术决策与环境约定。
> 原对话记录已删除，关键信息沉淀于此。

## ⚠️ 最重要的环境约定（务必记住）

1. **组件库在工作区的「上级目录」。**
   - 项目根目录：`D:\Develop\SweeTIE.com`
   - Pixelium 组件库源码：`D:\Develop\pixelium-design-0.2.3-alpha`（**与项目根同级，即 `../pixelium-design-0.2.3-alpha`**，不在项目内部，也不在工作区里）。
   - `vite.config.ts` 与 `src/main.ts` 里都用相对路径 `../pixelium-design-0.2.3-alpha/...` 引用它。**移动项目或库的位置时必须同步修正这些相对路径。**
   - 该目录是外部库，**只读引用，不要修改它**。

2. **项目文件直接位于工作区根目录 `D:\Develop\SweeTIE.com`**（不再有 `main/` 或 `landing/` 子目录）。

## 1. 项目概述

- 用 Pixelium Design 组件库（像素风 Vue 3 组件库）搭建的网站，含：
  - 主页（像素风组件库 Landing 展示）
  - `Reclarify` 子页面（介绍作者自己的项目 Reclarify）
- 技术栈：Vue 3 + TypeScript + Vite，`vue-router`（hash 模式），原生 CSS。

## 2. 技术栈与构建方式

- 非常规但已验证可行的做法：**直接 alias 到组件库源码**，靠库自带的 `svg-loader` / `defineRender` / JSX 插件运行，无需预先构建库。
  - `vite.config.ts` 里有一批 alias（如 `overlayscrollbars/overlayscrollbars.css` 等隐藏依赖，缺了会构建失败）。
  - 只适合本项目；正式项目建议从 npm 安装 `@pixelium/web-vue`。
- 路由：`createWebHashHistory()`（hash 模式）。**静态托管 / 双击打开都无需服务器重写，最稳。**
- 暗色模式：库的 `useThemeMode()`，支持 `?theme=dark` / `?theme=light`，否则跟随系统；`html` 的 light/dark class 在 `NavBar.vue` 的 `onMounted` 应用。

## 3. 目录与关键文件（均在根目录 `D:\Develop\SweeTIE.com` 下）

| 路径 | 说明 |
|---|---|
| `src/main.ts` | 入口；创建 router（`/` → Home，`/reclarify` → Reclarify），`app.use(router)` |
| `src/App.vue` | 应用外壳：`<NavBar>` + `<RouterView>` + 页脚 |
| `src/components/NavBar.vue` | 导航栏（含品牌、链接、折叠菜单、主题开关） |
| `src/pages/Home.vue` | 主页内容（Hero、FEATURES、COMPONENTS、CTA） |
| `src/pages/Reclarify.vue` | Reclarify 项目介绍子页面 |
| `src/styles.css` | 全局样式 + 响应式 + Reclarify 页面样式 |
| `public/reclarify/` | Reclarify 页用到的图片（`app_editor.png`、`app_done.png`、`logo.svg`，从 `D:\Develop\Reclarify` 复制而来） |
| `vite.config.ts` | 插件、alias（指向 `../pixelium-design-0.2.3-alpha/...`）、端口 5180 `strictPort` |
| `index.html` | HTML 壳（`<div id="app">`） |
| `script/build-single.mjs` | 单文件构建（内联 JS/CSS/字体，产出 `dist-single/index.html`，双击可开） |
| `start-dev.cmd` / `start-preview.cmd` | 双击启动脚本（用全局 pnpm） |
| `.gitignore` | 忽略 `node_modules/`、`dist/`、`dist-single/`、`preview/`、日志、编辑器/系统文件 |
| `README.md` | 运行说明 |

## 4. 环境与命令约定

- 全局工具链（2026/12）：Node.js v26.14.0、pnpm 12.26.0（系统已装，`C:\Program Files\nodejs` 在 PATH）。
- `pnpm dev` —— 开发服务器（`http://127.0.0.1:5180`，HMR）
- `pnpm build` —— 构建到 `dist/`
- `pnpm preview` —— 预览构建产物
- `pnpm build:single` —— 生成可双击的 `dist-single/index.html`
- 端口 5180 写死且 `strictPort: true`；`preview` 服务的是 `dist/`，改源码后需重新 `build`。

## 5. 站点文案与导航约定（当前）

- 品牌标题：`SweeTIE.com`。
- 导航链接（桌面端横排，窄屏折叠进下拉菜单）：
  - `主页` → `#/`（本站首页）
  - `Reclarify` → `#/reclarify`（本站子页面，介绍 Reclarify 项目）
  - `Pixelium` → `https://shika-works.github.io/pixelium-design/`（组件库文档站，新窗口）
  - `GitHub` → `https://github.com/AkisuzuLightz`（新窗口）
  - 右侧还有个主题切换开关（`Switch`）。
- **窄屏（≤720px）行为**：横排链接隐藏，右上角出现汉堡按钮（`.nav-toggle`），点击展开下拉菜单（`.nav-menu`，含全部链接 + 主题开关），**不是让按钮消失**。

## 6. Reclarify 子页面信息（素材来源：`D:\Develop\Reclarify`，只读）

- 项目：Reclarify —— 把 PDF 逐页渲染成图片、调亮度色阶、再合并回新 PDF 的 Windows 桌面工具（Python + PySide6）。口号「让每一页重新变得清晰」。
- GitHub：`https://github.com/AkisuzuLightz/Reclarify`；发布版：`.../releases`。
- 核心卖点：只调亮度不改颜色、全局+单页、所见即所得（空格对比原图）、拖入/拖出、300dpi + JPEG 4:4:4、自动色阶。
- 仅支持 Windows 10/11 64 位，解压即用。

## 7. Git 版本控制

- 已 `git init`，本地仓库，初始提交在分支 `master`。
- 全局身份：`AkisuzuLightz` / `AkisuzuLightz@Gmail.com`（项目本地亦同步为同值）。
- 尚未关联远程；如需推送：`git remote add origin <repo-url>` 后 `git push`。

## 8. 验证注意

- **无头 Chrome 截图有「最小窗口宽度 ~500px」限制**，直接用 `--window-size=400` 截窄屏会得到「布局仍按宽屏渲染、右侧被裁切」的假象，**不是真实响应式问题**。
- 要真实验证窄屏，用 CDP `Emulation.setDeviceMetricsOverride` 设置视口再截图（参考 `_shots/cdp-shot.mjs` 的做法）。

## 9. 备注

- 依赖不全局共享，必须留在根目录 `node_modules`；pnpm 用全局 store 硬链接，重装很快。
- 之前遗留的对话导出调试文件（`export-session.mjs`、`inspect.js`、`turns.js`、`session-raw.jsonl`）与 `_shots/` 临时产物均属临时/调试，不应进版本库（`_shots` 已随 `.gitignore` 之外的目录，注意别提交）。
