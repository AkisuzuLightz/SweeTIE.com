@echo off
chcp 65001 >nul
setlocal
rem 预览已构建的页面（dist），不会随源码改动自动更新。
cd /d "%~dp0"

start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process 'http://127.0.0.1:5180/'"
call pnpm preview --host 127.0.0.1 --port 5180

echo.
echo Preview server stopped. Press any key to close.
pause >nul
