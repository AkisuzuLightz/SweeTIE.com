# SweeTIE.com

个人主页与项目集站点，含首页、Reclarify 与 Color Delta 项目页。像素风视觉来自
[Pixelium Design](https://shika-works.github.io/pixelium-design/) 组件库。

## 技术栈

- Vue 3 + TypeScript + Vite
- vue-router（hash 模式，静态托管/双击均可）
- 直接 alias 到 Pixelium 组件库源码（`../pixelium-design-0.2.3-alpha`，需与本项目同级）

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

## 结构

```
├── index.html
├── vite.config.ts          # 别名指向组件库源码；本地化 svg-loader
├── plugin/svg-loader.ts
├── src/
│   ├── main.ts             # 入口 + 路由
│   ├── App.vue             # 外壳：NavBar + RouterView + 页脚
│   ├── components/NavBar.vue
│   ├── pages/
│   │   ├── Home.vue        # 首页（欢迎 / 项目 / 关于）
│   │   ├── Reclarify.vue   # Reclarify 项目页
│   │   └── ColorDelta.vue  # Color Delta 项目页
│   └── styles.css
├── public/
│   ├── icons/              # 像素图标（含 Color Delta 步骤图标 pipette/calculator/paint-bucket）
│   ├── reclarify/          # Reclarify 项目页用图
│   └── color-delta/        # Color Delta 项目页用图（hero.png、logo.svg、illustrator.svg）
├── script/build-single.mjs
├── start-dev.cmd
└── start-preview.cmd
```

## 组件与主题

用到的组件：`Button`、`Card`、`Tag`、`Space`、`Switch`、`CountTo` 等；
主题切换使用库的 `useThemeMode`，跟随系统偏好。
访问 `?theme=dark` / `?theme=light` 可强制初始主题。
