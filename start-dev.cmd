@echo off
chcp 65001 >nul
setlocal
rem 使用全局安装的 Node/pnpm 启动开发服务器（改代码自动热更新）。
cd /d "%~dp0"

start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 3; Start-Process 'http://127.0.0.1:5180/'"
call pnpm dev --host 127.0.0.1 --port 5180

echo.
echo Dev server stopped. Press any key to close.
pause >nul
