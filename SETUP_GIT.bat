@echo off
title Initialize and Push to GitHub - KAYCHEM Pvt Ltd
echo ========================================================
echo   KAYCHEM Pvt Ltd - GitHub Setup for @Mostemp
echo ========================================================
echo.
cd /d "%~dp0"

echo [1/5] Checking Git installation...
git --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Git is not installed or not in your system PATH.
    pause
    exit /b 1
)

echo.
echo [2/5] Checking Git user configuration...
for /f "tokens=*" %%i in ('git config user.name') do set GIT_NAME=%%i
for /f "tokens=*" %%i in ('git config user.email') do set GIT_EMAIL=%%i

if "%GIT_NAME%"=="" (
    echo Setting default Git username to 'Mostemp'...
    git config --global user.name "Mostemp"
)
if "%GIT_EMAIL%"=="" (
    echo Setting default Git email to 'Mostemp@users.noreply.github.com'...
    git config --global user.email "Mostemp@users.noreply.github.com"
)

echo Git user is: %GIT_NAME% ^(%GIT_EMAIL%^)

echo.
echo [3/5] Initializing local repository...
if not exist ".git" (
    git init
)
git branch -M main

echo.
echo [4/5] Staging files and creating commit...
git add -A
git commit -m "Initial commit: KAYCHEM Pvt Ltd Website - Gold Elution & Industrial Boilers"

echo.
echo Current branch status:
git branch
git status --short

echo.
echo [5/5] Remote GitHub Repository
echo --------------------------------------------------------
set REPO_URL=https://github.com/Mostemp/kaychem-website.git
set /p USER_INPUT="Repository URL [%REPO_URL%]: "
if not "%USER_INPUT%"=="" set REPO_URL=%USER_INPUT%

echo.
echo Setting remote origin to: %REPO_URL%
git remote remove origin >nul 2>&1
git remote add origin %REPO_URL%

echo.
echo Pushing code to GitHub (main branch)...
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================================
    echo   SUCCESS! Your website is live at:
    echo   https://github.com/Mostemp/kaychem-website
    echo ========================================================
) else (
    echo.
    echo ========================================================
    echo   If GitHub asked for login, complete the browser sign-in.
    echo   Make sure the repo 'kaychem-website' is created at:
    echo   https://github.com/new
    echo ========================================================
)

echo.
pause
