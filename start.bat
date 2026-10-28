@echo off
title Bhatkhande Dataset - Dev Launcher

echo Starting BaseX Server...
start "BaseX Server" cmd /k "basexserver"

timeout /t 3 /nobreak >nul

echo Starting Backend...
start "Backend" cmd /k "cd /d "%~dp0backend" && npm run dev"

echo Starting Frontend...
start "Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo.
echo All startup commands launched!
