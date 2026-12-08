# SweeTIE.com 项目规格说明（SPEC）

> 本文件由工作区对话记录整理而来，供后续会话快速了解项目背景、技术决策与环境约定。
> 原对话记录覆盖时间：2026/12/01 – 2026/12/06。

## 1. 项目概述

- 目标：用工作区里的 **Pixelium Design** 组件库（`pixelium-design-0.2.3-alpha`，像素风 Vue 3 组件库）做一个测试用的 Landing Page（第一页）。
- 当前站点目录：`main`（原 `landing`，已完成更名）。这是应用主体；`pixelium-design-0.2.3-alpha` 是组件库源码，通常不改。
- 页面为单文件组件：`main/src/App.vue`，包含导航、Hero、特性卡片、组件一览、CTA 与页脚。

## 2. 技术栈与构建方式

- Vue 3 + TypeScript + Vite，样式为原生 CSS（`main/src/styles.css`）。
- 非常规但已验证可行的做法：**直接 alias 到组件库源码**，靠库自带的 `svg-loader` / `defineRender` / JSX 插件跑起来，不需要先构建库本身。
  - 因此 `vite.config.ts` 里有一批 alias（如 `overlayscrollbars/overlayscrollbars.css` 等隐藏依赖，缺了会构建失败）。
  - 这种方式只适合这个测试项目；正式项目建议从 npm 安装 `@pixelium/web-vue`。
- 用到的组件：`Button`、`Card`、`Tag`、`Space`、`Divider`、`Link`、`Switch`、`CountTo`；暗色模式用库的 `useThemeMode()`，支持 `?theme=dark` / `?theme=light` 强制指定，否则跟随系统偏好。

## 3. 目录与关键文件

| 路径 | 说明 |
|---|---|
| `main/src/App.vue` | 页面全部结构与数据（features / components 数组在 `<script setup>` 里） |
| `main/src/styles.css` | 页面样式，含响应式断点（720px 隐藏部分导航项）、主题变量 |
| `main/src/main.ts` | 应用入口 |
| `main/vite.config.ts` | Vite 配置（插件、alias、端口 `strictPort: true`） |
| `main/index.html` | HTML 壳（`<div id="app">`） |
| `main/dist/` | 生产构建产物 |
| `main/preview/` | 效果截图 |
| `main/script/build-single.mjs` | 单文件构建（JS/CSS/字体内联，产出 `dist-single/index.html`，双击可开） |
| `main/start-dev.cmd` / `main/start-preview.cmd` | 双击启动脚本（已改为使用全局 pnpm） |
| `main/README.md` | 运行说明 |
| `main/pnpm-workspace.yaml` | 已设置 `allowBuilds: esbuild: true`，避免安装时拦截 esbuild |

## 4. 环境与命令约定

- 全局工具链已装好（2026/12/04）：Node.js v26.14.0、npm 11.21.3、pnpm 12.26.0；PowerShell 执行策略已设为 `RemoteSigned`。
- 注意：Node.js 安装包曾附带 Python 与 Visual Studio 生成工具（"Tools for Native Modules"），本项目用不到，可留可删。
- Vue/Vite 是**项目本地依赖**（装在 `main/node_modules`），全局只有 Node/npm/pnpm 工具；pnpm 用全局 store 硬链接，重装很快。
- 常用命令（在 `main` 目录执行）：
  - `pnpm install` —— 安装依赖
  - `pnpm dev` —— 开发服务器（HMR，`http://127.0.0.1:5180`）
  - `pnpm build` —— 构建到 `dist/`
  - `pnpm preview` —— 预览已构建产物
  - `pnpm build:single` —— 生成可双击的单文件 `dist-single/index.html`
- 端口 5180 被写死且 `strictPort: true`，同时开多个项目会冲突；如需并存可改为 `strictPort: false` 自动递增端口。
- `preview` 服务的是构建好的 `dist/`：改源码后必须重新 `pnpm build` 刷新才会更新；`dev` 则保存即热更新。

## 5. 已验证事项

- 亮色/暗色模式、像素边框与字体、主题开关（点击后 `html` class 在 light/dark 间切换）均正常。
- 390px 移动端无横向溢出（早期"溢出"是无头 Chrome 最小宽度造成的假象）。
- 生产构建通过；`pnpm install` / `build` / `dev` 在全局环境下均跑通。
- 页面里的数字（如 99999+）是用户随手改的占位内容，不必纠结其准确性。

## 6. 站点文案约定（本次编辑）

- 导航栏左侧品牌标题：`SweeTIE.com`。
- 导航栏右侧按钮顺序与文案：`主页`（本页）、`Clarify`（以后备用）、`Pixelium`（以后备用）、`GitHub`。
- `GitHub` 链接指向：`https://github.com/AkisuzuLightz`。
- `Clarify` 与 `Pixelium` 为备用占位按钮，暂用 `#` 链接，后续再接实际页面。
- 括号内文字（本页 / 以后备用）为说明性备注，不作为按钮可见文案。

## 7. 从组件库正常开始项目的标准步骤（备查）

1. `npm create vue@latest my-app`（TypeScript 选 Yes）；
2. `npm install @pixelium/web-vue vue-router`（vue-router 是 peer 依赖，必须装）；
3. `main.ts` 中 `app.use(Pixelium)` 并引入 `dist/pixelium-vue.css`、`dist/font.css`；
4. 模板中用 `<px-button>`、`<px-card>` 等标签；
5. 注意 Vue ≥ 3.5.17、按需导入需 TS ≥ 4.7、canvas 边框需真实浏览器环境。

## 8. 备注

- `dist/` 只是 npm 包的主体内容，不等于包本身；包 = `package.json`（入口映射）+ `dist`/`es`。
- 工作区根目录曾有的 `.pnpm-store/`、调试脚本 `shoot.mjs` 等已清理；项目依赖不能全局共享，必须留在各项目 `node_modules`。
