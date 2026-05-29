@echo off
title Deploy E-commerce AI Chatbot SaaS to Cloudflare Pages
echo ==========================================================
echo    Deploying E-commerce AI Chatbot to Cloudflare Pages
echo ==========================================================
echo.
echo [1/3] Checking Wrangler Login...
call npx wrangler whoami > nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] You are not logged into Cloudflare.
    echo Logging in now...
    pause
    call npx wrangler login
) else (
    echo [SUCCESS] Wrangler is logged in.
)
echo.
echo [2/3] Deploying application...
set PROJ_NAME=ecom-chatbot-saas
call npx wrangler pages deploy . --project-name "%PROJ_NAME%" --branch main
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Deployment failed!
    pause
    exit /b %errorlevel%
)
echo.
echo ==========================================================
echo    SUCCESSFULLY DEPLOYED TO CLOUDFLARE PAGES!
echo ==========================================================
echo.
echo NEXT STEPS:
echo 1. Go to Cloudflare Dashboard (https://dash.cloudflare.com)
echo 2. Workers & Pages -> Click on "%PROJ_NAME%"
echo 3. Settings -> Environment Variables -> Add Variable
echo    Name: GEMINI_API_KEY
echo    Value: (Your Gemini API Key)
echo 4. Save and Redeploy.
echo ==========================================================
pause
