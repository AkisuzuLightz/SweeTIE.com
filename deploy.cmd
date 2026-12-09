@echo off
chcp 65001 >nul
setlocal
rem 一键部署：构建并把 dist 推送到 gh-pages 分支（GitHub Pages 托管）。
cd /d "%~dp0"

where pnpm >nul 2>nul
if errorlevel 1 (
  echo 未找到 pnpm，请先安装 Node.js 并执行 ^"npm i -g pnpm^"。
  pause
  exit /b 1
)

call pnpm deploy

echo.
echo 部署脚本已结束。按任意键关闭。
pause >nul
