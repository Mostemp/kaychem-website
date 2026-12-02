@echo off
title KAYCHEM Pvt Ltd Website Runner
echo ========================================================
echo   Starting KAYCHEM Pvt Ltd Website...
echo   Facility: 26 Whites Way, Msasa, Harare (Mutare Rd)
echo   Contact: +263 78 637 7804
echo ========================================================
echo.
cd /d "%~dp0"

REM Sync latest uploaded flyer image
if exist "C:\Users\hp\.gemini\antigravity\brain\71351f71-7961-4a5c-9360-49373e9df5e4\.user_uploaded\media_1795690409063_66ffe780.png" (
    copy /y "C:\Users\hp\.gemini\antigravity\brain\71351f71-7961-4a5c-9360-49373e9df5e4\.user_uploaded\media_1795690409063_66ffe780.png" "%~dp0public\kaychem-flyer.png" >nul
    copy /y "C:\Users\hp\.gemini\antigravity\brain\71351f71-7961-4a5c-9360-49373e9df5e4\.user_uploaded\media_1795690409063_66ffe780.png" "%~dp0src\assets\kaychem-flyer.png" >nul
    echo Updated flyer image to newest upload.
)

echo Opening browser and launching Vite dev server...
start http://localhost:5173
call npm run dev -- --host
pause
