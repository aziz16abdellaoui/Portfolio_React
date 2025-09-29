@echo off
REM Heroku Deployment Script for Portfolio (Windows)
echo 🚀 Starting Heroku deployment process...

REM Check if Heroku CLI is installed
heroku --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Heroku CLI is not installed. Please install it first.
    echo 📥 Download from: https://devcenter.heroku.com/articles/heroku-cli
    pause
    exit /b 1
)

REM Login to Heroku
echo 🔐 Logging into Heroku...
heroku login

REM Get app name from user
set /p app_name=Enter your desired Heroku app name: 

REM Create Heroku app
echo 📱 Creating Heroku app: %app_name%
heroku create %app_name%

REM Set environment variables for production optimization
echo ⚙️ Setting environment variables...
heroku config:set GENERATE_SOURCEMAP=false --app %app_name%
heroku config:set CI=false --app %app_name%

REM Add Heroku git remote
heroku git:remote -a %app_name%

REM Deploy to Heroku
echo 🚀 Deploying to Heroku...
git add .
git commit -m "Deploy optimized portfolio to Heroku - %date% %time%"
git push heroku main

REM Open the deployed app
echo 🎉 Deployment complete! Opening your portfolio...
heroku open --app %app_name%

echo ✅ Portfolio successfully deployed to Heroku!
echo 🌐 Your portfolio is now live at: https://%app_name%.herokuapp.com
pause