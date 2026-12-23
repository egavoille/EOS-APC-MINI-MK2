@echo off
REM Windows : double-clic pour lancer le relais et ouvrir l'interface
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js est requis : installe la version LTS depuis https://nodejs.org puis relance.
  start https://nodejs.org
  pause
  exit /b 1
)
node server.js
pause
