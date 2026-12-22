---
date: "2026-12-22"
---

![桃子](/blog/covers/fruit-peaches.jpg)

# Windows 11 的最佳实践

Windows 11 装好以后，我想先解决几件每天都会遇到的小事。写代码时，编辑器和浏览器怎么摆才顺手？博客写到一半，怎么快速扫一眼排版？换台电脑以后，项目又要怎么跑起来？这篇就从我电脑上已经装着的开源软件说起。

## 用 PowerToys 给窗口留好位置

一边改页面，一边看浏览器里的效果，还要留个地方看终端。用 PowerToys 的 **FancyZones** 可以预先划好区域。比如给编辑器留左边六成，右上放浏览器，右下放终端。选好布局后，按默认设置按住 Shift 拖动窗口，松手就能把窗口放进对应的区域。[PowerToys](https://github.com/microsoft/PowerToys)

同一套工具里还有两个适合按需打开的功能。**PowerRename** 可以批量替换文件名，整理博客配图时可以先看预览再确认。**Text Extractor** 可以把屏幕上框选区域里的文字复制出来，遇到截图里的报错就省得手打一遍。

## 用 MarkText 写 Markdown，回到网站看成品

写文章时，MarkText 可以边写边看标题、列表和引用的层级。比如先把小标题排一遍，看看读者只扫标题能不能找到自己关心的工具。文章放在 `src/blog/` 下，开头填好标题、日期和摘要，博客列表就能读取这些信息。[MarkText](https://github.com/marktext/marktext)

文章写完，再到本站的预览页检查一遍，尤其是窄屏上的长链接、代码块和表格。读者看到的行宽、留白和样式由站点的组件和样式表决定。

## 让开发环境跟着项目走

- **Git for Windows**。提交一篇新文章前，先用 `git status --short` 看这次动了哪些文件。把文章加入暂存区，再用 `git diff --cached` 检查正文、摘要和配图链接，把文章和它需要的素材一起提交。[Git for Windows](https://gitforwindows.org/)
- **Node.js**。这个博客用 Vite 构建。换电脑时，先准备项目所需的 Node.js 和 pnpm，再在项目目录运行 `pnpm install --frozen-lockfile`。依赖声明和锁文件对不上时，安装会直接报错，避免顺手改掉仓库里已经记录的依赖版本。[Node.js](https://nodejs.org/)
- **Python**。批量整理配图文件名、统计文章字数或处理 CSV 时，可以把重复的操作写成脚本。需要第三方库时，用 `py -m venv .venv` 在项目目录创建虚拟环境，再用其中的 Python 运行脚本，让各个项目各自管理依赖。[Python](https://www.python.org/)

如果重装 Windows，我会先把网站仓库拉下来，确认能构建和预览，再装回 MarkText 和 PowerToys，恢复顺手的写作和窗口布局。软件清单可以慢慢补，先把下一篇文章写起来。
