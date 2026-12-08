# Pixelium Landing

Pixelium Design 组件库的 Landing page（第一页，纯静态、无路由）。

页面直接消费工作区里 `pixelium-design-0.2.3-alpha/packages/web-vue` 的 **源码**，
通过 Vite alias 引入，没有依赖预先构建好的 `dist/`。

## 运行

需要 Node.js ≥ 20.19（本机为 v26）和 pnpm（已全局安装）。

```bash
pnpm install
pnpm dev      # http://127.0.0.1:5180，改代码自动热更新
pnpm build    # 产物在 dist/
pnpm preview  # 预览构建结果（不会随源码改动自动更新）
pnpm build:single   # 生成可双击打开的单文件 dist-single/index.html
```

Windows 上也可以直接双击 `start-dev.cmd` / `start-preview.cmd`。

## 结构

```
landing/
├── index.html
├── vite.config.ts          # 别名指向组件库源码；本地化 svg-loader
├── plugin/svg-loader.ts    # 源自组件库，改为按配置读取 icons.txt
├── src/
│   ├── main.ts
│   ├── App.vue             # 整个 Landing page
│   └── styles.css          # 页面自身样式（像素网格、暗色变量等）
├── script/build-single.mjs # 单文件构建脚本
├── preview/                # 效果截图
├── start-dev.cmd           # 双击启动开发服务器
└── start-preview.cmd       # 双击预览构建产物
```

## 用到的组件

`Button`、`Card`、`Tag`、`Space`、`Divider`、`Link`、`Switch`、`CountTo`，
主题切换使用库提供的 `useThemeMode`，跟随系统偏好。

访问 `?theme=dark` 或 `?theme=light` 可强制初始主题（便于截图/分享）。
