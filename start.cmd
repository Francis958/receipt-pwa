@echo off
cd /d "%~dp0"

echo 正在启动食谱网站...
start "" cmd /k "npm.cmd start"

timeout /t 3 /nobreak >nul
start http://localhost:5173

echo 浏览器已打开，若未打开请手动访问 http://localhost:5173
pause
