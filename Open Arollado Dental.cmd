@echo off
cd /d "%~dp0"
start "Arollado Dental local server" /min cmd /c "node server.cjs"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:4411"
