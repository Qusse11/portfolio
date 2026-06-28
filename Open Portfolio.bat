@echo off
cd /d "%~dp0"
echo ===============================================
echo   Starting your portfolio...
echo   It will open at: http://localhost:5173/
echo.
echo   Keep this window OPEN while viewing the site.
echo   Close this window to stop the site.
echo ===============================================
echo.

REM Install dependencies the first time if they're missing
if not exist "node_modules" (
  echo First-time setup: installing dependencies, please wait...
  call npm install
)

REM Open the browser a few seconds after the server starts
start "" cmd /c "timeout /t 4 >nul & start """" http://localhost:5173/"

REM Start the dev server (this keeps running in this window)
call npm run dev
