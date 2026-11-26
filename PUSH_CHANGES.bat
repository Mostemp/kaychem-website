@echo off
title Push Updates to GitHub - Mostemp/kaychem-website
echo ========================================================
echo   Pushing Updates to https://github.com/Mostemp/kaychem-website
echo ========================================================
echo.
cd /d "%~dp0"

set /p COMMIT_MSG="Enter commit message (or press ENTER for 'Update Kaychem website'): "
if "%COMMIT_MSG%"=="" set COMMIT_MSG=Update Kaychem website

git add .
git commit -m "%COMMIT_MSG%"
git push -u origin main

echo.
echo ========================================================
echo   Done! Latest code is live on GitHub.
echo ========================================================
pause
