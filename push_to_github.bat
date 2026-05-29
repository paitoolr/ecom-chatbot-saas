@echo off
title Push E-commerce AI Chatbot SaaS to GitHub
echo ==========================================================
echo    Pushing E-commerce AI Chatbot to GitHub
echo ==========================================================
echo.
echo [1/3] Preparing Local Git Repository...
git init
git add .
git commit -m "Initial commit for E-commerce AI Chatbot SaaS"
git branch -M main
echo.
echo [2/3] Setting Remote Origin...
git remote remove origin > nul 2>&1
set /p REPO_URL="Please enter your GitHub Repository URL (e.g., https://github.com/username/repo.git): "
if "%REPO_URL%"=="" (
    echo.
    echo [ERROR] No URL provided! Operation cancelled.
    pause
    exit /b 1
)
git remote add origin %REPO_URL%
echo.
echo [3/3] Pushing code to GitHub...
git push -u origin main
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to push code to GitHub!
    pause
    exit /b %errorlevel%
)
echo.
echo ==========================================================
echo    SUCCESSFULLY PUSHED TO GITHUB!
echo ==========================================================
pause
